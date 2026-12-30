(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['pl']=r.LM_MATH_BANKS_BY_LANG['pl']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 1 Math Bank (15 Topics x 20 Templates = 300 Parameterized HK Exam Templates) */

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
      var vals = [tens, ones], lbls = ['D', 'J'];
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
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="37" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">' + (objName || 'kredki') + '</text>' +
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
        '<text x="14" y="14" font-size="10" font-weight="800" fill="#0284C7">← Lewo</text>' +
        '<text x="270" y="14" text-anchor="end" font-size="10" font-weight="800" fill="#DC2626">Prawo →</text>' +
        cells +
      '</svg>';
    },

    // 9. 精簡月曆表（3 星期顯示 1–14 日，清晰易讀）
    miniCal: function (title, startDow) {
      var dows = ['Nd', 'Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'Sb'];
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
  var B = root.LM_MATH_BANKS_BY_LANG['pl'];
  B.P1 = B.P1 || {};

  // =========================================================================
  // 01. MATH-P1-01-NUM20：1 至 20 的認識（順倒數與單雙數，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-01-NUM20'] = [
    function () { // T01 看十格盒點數（11–19，附 SVG）
      var n = H.ri(11, 19);
      return H.mkQ(1, 'Spójrz na ramki dziesiątkowe na rysunku. Ile kropek jest łącznie?',
        n + ' kropek', [(n + 1) + ' kropek', (n - 1) + ' kropek', (n - 10) + ' kropek'],
        'Lewa ramka ma 10 kropek, prawa ramka: ' + (n - 10) + ' , razem: ' + n + ' kropek.',
        { mode: 'fill', svg: H.SVG1.tenFrame(n) });
    },
    function () { // T02 順數填漏空（1–20）
      var start = H.ri(8, 16);
      return H.mkQ(1, 'Uzupełnij liczby po kolei rosnąco: ' + start + ', ' + (start + 1) + ', □, ' + (start + 3) + '. Jaką liczbę należy wpisać w □?',
        String(start + 2), [String(start + 1), String(start + 3), String(start + 4)],
        'Liczymy w przód co 1: ' + (start + 1) + ' , a po niej jest ' + (start + 2) + '。', { mode: 'fill' });
    },
    function () { // T03 倒數填漏空
      var start = H.ri(12, 20);
      return H.mkQ(1, 'Uzupełnij liczby po kolei malejąco: ' + start + ', ' + (start - 1) + ', ' + (start - 2) + ', □. Jaką liczbę należy wpisać w □?',
        String(start - 3), [String(start - 1), String(start - 4), String(start + 1)],
        'Liczymy wstecz co 1 i otrzymujemy ' + (start - 3) + '。', { mode: 'fill' });
    },
    function () { // T04 辨認單數（附十格盒概念）
      var odd = H.pick([7, 9, 11, 13, 15, 17, 19]);
      return H.mkQ(1, 'Która z poniższych liczb jest nieparzysta?',
        String(odd), [String(odd + 1), String(odd - 1), String(odd === 19 ? 14 : odd + 3)],
        'Liczba nieparzysta przy łączeniu w pary zostawia 1 bez pary (cyfra jedności to 1, 3, 5, 7, 9), więc ' + odd + ' jest liczbą nieparzystą.', { mode: 'mc' });
    },
    function () { // T05 辨認雙數
      var even = H.pick([6, 8, 10, 12, 14, 16, 18, 20]);
      return H.mkQ(1, 'Która z poniższych liczb jest parzysta?',
        String(even), [String(even - 1), String(even === 20 ? 17 : even + 1), String(even === 6 ? 9 : even - 3)],
        'Liczba parzysta dzieli się równo na pary bez reszty (cyfra jedności to 0, 2, 4, 6, 8), więc ' + even + ' jest liczbą parzystą.', { mode: 'mc' });
    },
    function () { // T06 兩個兩個順數（雙數跳數）
      var start = H.pick([4, 6, 8, 10, 12]);
      return H.mkQ(1, 'Liczymy co 2 w przód: ' + start + ', ' + (start + 2) + ', ' + (start + 4) + ', □. Jaką liczbę należy wpisać w □?',
        String(start + 6), [String(start + 5), String(start + 8), String(start + 7)],
        'Dodajemy po 2: ' + (start + 4) + ' + 2 = ' + (start + 6) + '。', { mode: 'fill' });
    },
    function () { // T07 兩個兩個順數（單數跳數）
      var start = H.pick([3, 5, 7, 9, 11]);
      return H.mkQ(1, 'Uzupełnij luki zgodnie z regułą liczb nieparzystych: ' + start + ', ' + (start + 2) + ', ' + (start + 4) + ', □. Jaką liczbę należy wpisać w □?',
        String(start + 6), [String(start + 5), String(start + 7), String(start + 8)],
        'Kolejne liczby nieparzyste rosną o 2: ' + (start + 4) + ' + 2 = ' + (start + 6) + '。', { mode: 'fill' });
    },
    function () { // T08 比較兩數大小（20 以內）
      var a = H.ri(11, 16), b = a + H.ri(2, 4);
      return H.mkQ(1, 'Spośród czterech liczb: „ ' + a + ', ' + b + ', 9, ' + (a - 2) + '”, która jest 【największa】?',
        String(b), [String(a), '9', String(a - 2)],
        'Im dalej liczba występuje podczas liczenia kolejno, tym jest większa – liczba ' + b + ' jest największa.', { mode: 'mc' });
    },
    function () { // T09 找相鄰的「前面一個數」和「後面一個數」
      var n = H.ri(11, 19);
      return H.mkQ(1, 'Jakie dwie sąsiednie liczby znajdują się tuż przed i tuż po liczbie „ ' + n + '”?',
        (n - 1) + ' i ' + (n + 1), [(n - 2) + ' i ' + (n + 2), n + ' i ' + (n + 1), (n - 1) + ' i ' + (n + 2)],
        'Poprzednia liczba to ' + n + ' − 1 = ' + (n - 1) + ', a następna to ' + n + ' + 1 = ' + (n + 1) + '。', { mode: 'mc' });
    },
    function () { // T10 1 個十和幾個一組成 11–19
      var u = H.ri(2, 9);
      return H.mkQ(1, '1 dziesiątka i ' + u + ' jedności — ile to razem?',
        String(10 + u), [String(u * 10 + 1), String(1 + u), String(20 - u)],
        '10 + ' + u + ' = ' + (10 + u) + '。', { mode: 'fill' });
    },
    function () { // T11 20 裏面有幾個十
      return H.mkQ(1, 'Z ilu „dziesiątek” składa się liczba „20”?',
        '2 dziesiątki', ['20 dziesiątek', '1 dziesiątka', '10 dziesiątek'],
        '10 + 10 = 20, więc 20 składa się z 2 dziesiątek.', { mode: 'mc' });
    },
    function () { // T12 中國數字讀寫 11–19
      var pack = H.pick([['14', 'czternaście', 'czterdzieści', 'dziesięć cztery', 'jedenaście'], ['17', 'siedemnaście', 'siedemdziesiąt', 'jeden siedem', 'jedenaście'], ['19', 'dziewiętnaście', 'dziewięćdziesiąt', 'jeden dziewięć', 'dwanaście']]);
      return H.mkQ(1, 'Zapisz słownie liczbę „ ' + pack[0] + '”:',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[0] + ' czytamy jako „ ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 數一數介乎 A 與 B 之間有幾個單數／雙數
      return H.mkQ(2, 'Ile jest „liczb parzystych” od 1 do 10 (włącznie z 1 i 10)?',
        '5 liczb', ['4 liczby', '6 liczb', '10 liczb'],
        'Liczby parzyste to 2, 4, 6, 8, 10 — dokładnie 5 liczb!',
        { mode: 'fill', trap: 'Pominięcie końcowej liczby 10 wśród liczb parzystych w przedziale' });
    },
    function () { // T14 [陷阱] 「比 15 大、比 19 小」的單數是哪一個？
      return H.mkQ(2, 'Pewna liczba jest większa niż 15, ale mniejsza niż 19, i jest to „liczba nieparzysta”. Jaka to liczba?',
        '17', ['16', '18', '15'],
        'Między 15 a 19 są liczby 16, 17, 18 — spośród nich tylko 17 jest liczbą nieparzystą!',
        { mode: 'fill', trap: 'Wybór liczby parzystej lub nieparzystej z przedziału według wielu warunków' });
    },
    function () { // T15 [陷阱] 區分「基數（共有幾個）」與「序數（第幾個）」！（附十格盒／排隊概念）
      return H.mkQ(2, '8 dzieci stoi w kolejce po lody. Janek stoi jako „5.” w kolejce. Ile dzieci stoi 【przed】 Jankiem?',
        '4 dzieci', ['5 dzieci', '3 dzieci', '8 dzieci'],
        '5. miejsce oznacza, że przed nim stoi 5 - 1 = 4 dzieci (1., 2., 3. i 4.)!',
        { mode: 'fill', trap: 'Przed osobą na N-tym miejscu stoi N - 1 osób' });
    },
    function () { // T16 [陷阱] 排隊後面有幾人（共 12 人排第 5，後面有 12－5 ＝ 7 人！）
      var tot = H.ri(11, 15), pos = H.ri(4, 7), behind = tot - pos;
      return H.mkQ(2, tot + ' dzieci stoi w kolejce. Licząc od początku, Zosia stoi na ' + pos + ' . miejscu. Ile dzieci stoi 【za】 Zosią?',
        behind + ' dzieci', [(behind + 1) + ' dzieci', (pos - 1) + ' dzieci', pos + ' dzieci'],
        'Odejmij Zosię i ' + pos + ' dzieci przed nią: ' + tot + ' − ' + pos + ' = ' + behind + ' dzieci!',
        { mode: 'fill', trap: 'Liczba osób za kimś w kolejce = suma wszystkich minus miejsce' });
    },
    function () { // T17 [陷阱] 兩個兩個倒數（如 18、16、14、□）
      var start = H.pick([16, 18, 20]);
      return H.mkQ(2, '【Licz wstecz】 co 2: ' + start + ', ' + (start - 2) + ', ' + (start - 4) + ', □. Jaką liczbę należy wpisać w □?',
        String(start - 6), [String(start - 5), String(start - 2 + 4), String(start - 8)],
        'Liczenie wstecz zmniejsza liczbę o 2 za każdym razem: ' + (start - 4) + ' − 2 = ' + (start - 6) + ' (uważaj, żeby nie liczyć w przód, dodając 2!).',
        { mode: 'fill', trap: 'Pomylenie liczenia wstecz co kilka z liczeniem w przód' });
    },
    function () { // T18 [陷阱] 排序：四個數由【大至小】排（全對才給分）
      return H.mkQ(2, 'Uporządkuj liczby „13, 9, 20, 16” od 【największej do najmniejszej】 (punktowane tylko w całości poprawne):',
        '20 ＞ 16 ＞ 13 ＞ 9', ['9 ＜ 13 ＜ 16 ＜ 20', '20 ＞ 13 ＞ 16 ＞ 9', '16 ＞ 20 ＞ 13 ＞ 9'],
        'Od największej do najmniejszej: 20 > 16 > 13 > 9 (uważaj na kolejność malejącą w poleceniu!).',
        { mode: 'mc', trap: 'Niezwrócenie uwagi na kierunek od największej do najmniejszej' });
    },
    function () { // T19 [高階] 排隊求總人數（前面有 a 人、後面有 b 人，勿忘加主角自己 1 人！）
      var front = H.ri(4, 7), back = H.ri(5, 8), tot = front + back + 1;
      return H.mkQ(3, '(Zadanie na myślenie) Dzieci stoją w kolejce po nagrody. Przed Kacprem stoi ' + front + ' uczniów, a za nim stoi ' + back + ' uczniów. Ilu uczniów jest 【razem】 w tej kolejce? (Nie zapomnij policzyć samego Kacpra!)',
        tot + ' dzieci', [(front + back) + ' dzieci', (front + back - 1) + ' dzieci', (tot + 1) + ' dzieci'],
        front + ' + ' + back + ' + 1 (sam Kacper) = ' + tot + ' dzieci!',
        { mode: 'word', trap: 'Pominięcie samego bohatera przy liczeniu wszystkich osób w kolejce' });
    },
    function () { // T20 [高階] 從左數排第 a、從右數排第 b 求總人數（減去重複算的主角 1 次！）
      var L = H.ri(5, 8), R = H.ri(4, 7), tot = L + R - 1;
      return H.mkQ(3, '(Zadanie na myślenie) Uczniowie ustawili się w szeregu do zdjęcia. Licząc od lewej, Maja stoi na ' + L + ' . miejscu, a licząc od prawej, Maja stoi na ' + R + ' . miejscu. Ilu uczniów stoi w tym szeregu razem? (Uważaj, Maja została policzona dwa razy!)',
        tot + ' dzieci', [(L + R) + ' dzieci', (L + R + 1) + ' dzieci', (tot - 1) + ' dzieci'],
        L + ' + ' + R + ' − 1 = ' + tot + ' uczniów (Maja została policzona podwójnie, więc trzeba odjąć 1!).',
        { mode: 'word', trap: 'Po dodaniu miejsc od lewej i prawej należy odjąć powtórzoną osobę' });
    }
  ];

  // =========================================================================
  // 02. MATH-P1-02-BONDS：數的組合與分解（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-02-BONDS'] = [
    function () { // T01 10 的分與合（湊十好朋友！）
      var a = H.ri(2, 8), b = 10 - a;
      return H.mkQ(1, 'Rozłóż 10 na dwie części: 10 można rozłożyć na ' + a + ' i □. Ile wynosi □?',
        String(b), [String(b + 1), String(b - 1), String(a)],
        a + ' i ' + b + ' tworzą 10.', { mode: 'fill' });
    },
    function () { // T02 10 以內合成（a 和 b 合成幾）
      var a = H.ri(3, 6), b = H.ri(2, 4), tot = a + b;
      return H.mkQ(1, a + ' i ' + b + ' — ile to razem?',
        String(tot), [String(tot + 1), String(tot - 1), String(Math.abs(a - b) || 2)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T03 10 以內分解（tot 分成 a 和 □）
      var tot = H.ri(7, 9), a = H.ri(2, tot - 2), b = tot - a;
      return H.mkQ(1, tot + ' można rozłożyć na ' + a + ' i ile?',
        String(b), [String(b + 1), String(b - 1), String(tot + a)],
        tot + ' − ' + a + ' = ' + b + '。', { mode: 'fill' });
    },
    function () { // T04 11 至 18 的分解
      var tot = H.ri(11, 17), a = H.ri(4, 9), b = tot - a;
      return H.mkQ(1, tot + ' można rozłożyć na ' + a + ' i ile?',
        String(b), [String(b + 1), String(b - 1), String(b + 2)],
        a + ' + ' + b + ' = ' + tot + ', więc rozkłada się na ' + a + ' i ' + b + '。', { mode: 'fill' });
    },
    function () { // T05 雙數拆成兩個相同的數（如 14 ＝ 7 和 7）
      var half = H.ri(4, 9), tot = half * 2;
      return H.mkQ(1, tot + ' można podzielić równo na dwie takie same liczby: ' + tot + ' = □ + □. Ile wynosi □?',
        String(half), [String(half + 1), String(half - 1), String(tot - 2)],
        half + ' + ' + half + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T06 10 加上個位數的組合
      var u = H.ri(3, 8);
      return H.mkQ(1, '10 i ' + u + ' — ile to razem?',
        String(10 + u), [String(10 - u), String(u * 10), String(11 + u)],
        '10 + ' + u + ' = ' + (10 + u) + '。', { mode: 'fill' });
    },
    function () { // T07 蘋果分裝兩個籃子
      var tot = H.ri(9, 14), a = H.ri(3, 6), b = tot - a;
      return H.mkQ(1, 'Mamy ' + tot + ' jabłek rozłożonych do czerwonego i żółtego koszyka. W czerwonym koszyku jest ' + a + ' jabłek. Ile jabłek jest w żółtym koszyku?',
        b + ' szt.', [(b + 1) + ' szt.', (b - 1) + ' szt.', (tot + a) + ' szt.'],
        tot + ' rozkłada się na ' + a + ' i ' + b + ', więc w żółtym koszyku jest ' + b + ' jabłek.', { mode: 'fill' });
    },
    function () { // T08 辨認哪一組合成指定數
      var tot = H.pick([12, 13, 15, 16]), a = H.ri(5, 8), b = tot - a;
      return H.mkQ(1, 'Która z poniższych par liczb daje razem dokładnie „ ' + tot + '"?',
        a + ' i ' + b, [a + ' i ' + (b + 1), (a - 1) + ' i ' + b, (a + 1) + ' i ' + (b + 1)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'mc' });
    },
    function () { // T09 看十格盒找還差多少粒才湊滿 10（附 SVG）
      var n = H.ri(3, 8), need = 10 - n;
      return H.mkQ(1, 'Spójrz na ramkę dziesiątkową na rysunku. Jest już ' + n + ' kropek. Ile jeszcze trzeba dorysować, aby było dokładnie 10 kropek?',
        need + ' kropek', [n + ' kropek', (need + 1) + ' kropek', (need - 1) + ' kropek'],
        'Policz puste pola (lub oblicz 10 - ' + n + ')= ' + need + ' kropek.',
        { mode: 'fill', svg: H.SVG1.tenFrame(n) });
    },
    function () { // T10 18 拆成 9 和 9
      var a = H.ri(6, 9), b = H.ri(6, 9), tot = a + b;
      return H.mkQ(1, a + ' i ' + b + ' — ile to razem?',
        String(tot), [String(tot - 1), String(tot + 1), String(tot - 2)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T11 連續拆兩份中的其中一份
      var tot = 15, a = H.ri(6, 9), b = tot - a;
      return H.mkQ(1, 'Rozdzielono 15 cukierków między brata i siostrę. Brat dostał ' + a + ' cukierków. Ile cukierków dostała siostra?',
        b + ' kropek', [(b + 1) + ' kropek', (b - 1) + ' kropek', (tot + a) + ' kropek'],
        '15 rozkłada się na ' + a + ' i ' + b + ', więc siostra dostała ' + b + ' kropek.', { mode: 'fill' });
    },
    function () { // T12 判斷哪一組不能合成 10
      return H.mkQ(1, 'Która para liczb 【nie może】 utworzyć 10?',
        '4 i 7', ['3 i 7', '2 i 8', '4 i 6'],
        '4 + 7 = 11 ≠ 10, pozostałe trzy pary tworzą 10.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 把數分成 3 份（12 ＝ 3 ＋ 4 ＋ □）
      var tot = H.ri(12, 16), a = H.ri(3, 5), b = H.ri(3, 5), c = tot - a - b;
      return H.mkQ(2, 'Rozłóż ' + tot + ' na trzy części: ' + a + ', ' + b + ' i □. Jaką liczbę należy wpisać w □?',
        String(c), [String(tot - a), String(a + b), String(c + 1)],
        'Najpierw dodaj dwie znane części: ' + a + ' + ' + b + ' = ' + (a + b) + '; trzecia część = ' + tot + ' − ' + (a + b) + ' = ' + c + '。',
        { mode: 'fill', trap: 'Pominięcie odjęcia drugiej części przy rozkładzie na trzy liczby' });
    },
    function () { // T14 [陷阱] 「5 分成兩份（每份至少 1）」共有幾種分法（計次序 vs 不計次序清楚說明）
      return H.mkQ(2, 'Na ile różnych sposobów można podzielić 6 cukierków między starszego i młodszego brata (każdy musi dostać co najmniej 1 cukierek)?',
        '5 sposobów (1 i 5, 2 i 4, 3 i 3, 4 i 2, 5 i 1)', ['3 sposoby', '6 sposobów', '4 sposoby'],
        'Starszy brat może dostać 1, 2, 3, 4 lub 5 cukierków — łącznie 5 sposobów!',
        { mode: 'mc', trap: 'Wszystkie uporządkowane podziały między dwie osoby' });
    },
    function () { // T15 [陷阱] 單數能不能平均分成兩個相等的整數？
      var odd = H.pick([9, 11, 13, 15]);
      return H.mkQ(2, 'Czy można podzielić po równo ' + odd + ' kulek między dwie osoby (bez dzielenia kulek na części), tak aby obie miały dokładnie tyle samo?',
        'Nie, ponieważ ' + odd + ' jest liczbą nieparzystą i po podziale zawsze zostanie 1 kulka',
        ['Tak, każda osoba dostanie po ' + Math.floor(odd / 2) + ' kulek i nic nie zostanie', 'Tak, bo każdą liczbę większą niż 10 można podzielić po równo', 'Tak, każda osoba dostanie po 5 kulek'],
        'Tylko liczby parzyste można podzielić po równo na dwie takie same liczby całkowite; dla liczby nieparzystej zawsze zostanie reszta 1!',
        { mode: 'mc', trap: 'Liczby nieparzystej nie można podzielić po równo na dwie całkowite części' });
    },
    function () { // T16 [陷阱] 拆數橋接：從 16 倒扣求原來拆前的數
      var a = H.ri(6, 9), b = H.ri(5, 8), tot = a + b;
      return H.mkQ(2, 'Pewną liczbę można rozłożyć na ' + a + ' i ' + b + '. Jeśli rozłożymy ją inaczej na 10 i □, ile wynosi □?',
        String(tot - 10), [String(tot), String(a), String(b)],
        'Ta liczba to ' + a + ' + ' + b + ' = ' + tot + ', a po zmianie rozkłada się na 10 i ' + (tot - 10) + '!',
        { mode: 'fill', trap: 'Najpierw znajdź pierwotną liczbę, a potem rozłóż ją na nowo' });
    },
    function () { // T17 [陷阱] 0 參與的組合（8 可以分成 8 和 0）
      var n = H.ri(6, 12);
      return H.mkQ(2, 'W pudełku jest ' + n + ' ołówków, wszystkie włożone do czerwonego i niebieskiego woreczka. Jeśli w czerwonym woreczku jest ' + n + ' ołówków, to ile jest w niebieskim woreczku?',
        '0 ołówków', ['1 ołówek', n + ' szt.', (n - 1) + ' szt.'],
        n + ' można rozłożyć na ' + n + ' i 0 — niebieski woreczek jest pusty (0 szt.).',
        { mode: 'fill', trap: 'Rozkład liczby zawierający 0' });
    },
    function () { // T18 [陷阱] 兩盒蘋果一盒多 2 個（和差初步：10 拆成 6 和 4！）
      return H.mkQ(2, 'Podzielono 10 cukierków między Janka i Zosię tak, aby Janek dostał „o 2 cukierki więcej” niż Zosia. Po ile cukierków dostało każde z nich?',
        'Janek 6 cukierków, Zosia 4 cukierki', ['Janek 7 cukierków, Zosia 3 cukierki', 'Janek 5 cukierków, Zosia 5 cukierków', 'Janek 8 cukierków, Zosia 2 cukierki'],
        '6 + 4 = 10 oraz 6 - 4 = 2 — warunki są w pełni spełnione!',
        { mode: 'mc', trap: 'Rozkład z warunkiem (suma dwóch liczb to 10, a różnica to 2)' });
    },
    function () { // T19 [高階] 12 拆成三個連續整數（3＋4＋5 ＝ 12！）
      var pack = H.pick([[9, '2, 3, 4', '1, 3, 5', '2, 2, 5', '3, 3, 3'], [12, '3, 4, 5', '2, 4, 6', '4, 4, 4', '2, 5, 5'], [15, '4, 5, 6', '3, 5, 7', '5, 5, 5', '3, 4, 8']]);
      return H.mkQ(3, '(Zadanie na myślenie) „ ' + pack[0] + '” na sumę trzech „kolejnych liczb całkowitych” (różniących się o 1). Jakie to trzy liczby?',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[1] + ' różnią się kolejno o 1, a ich suma wynosi dokładnie ' + pack[0] + '!',
        { mode: 'mc', trap: 'Rozkład na trzy kolejne liczby całkowite' });
    },
    function () { // T20 [高階] 雙重數字樹填數（A＋B＝13，B＋C＝11，知 B＝6 求 A＋C）
      var b = H.ri(4, 7), a = H.ri(4, 8), c = H.ri(3, 7);
      return H.mkQ(3, '(Zagadka) Wiadomo, że ☆ + ● = ' + (a + b) + '，● + ▲ = ' + (b + c) + ', a ● = ' + b + '. Ile wynosi ☆ + ▲?',
        String(a + c), [String(a), String(c), String(a + b + c)],
        '☆ = ' + (a + b) + ' − ' + b + ' = ' + a + '；▲ = ' + (b + c) + ' − ' + b + ' = ' + c + '；☆ + ▲ = ' + a + ' + ' + c + ' = ' + (a + c) + '!',
        { mode: 'word', trap: 'Dwukrokowe podstawianie symboli' });
    }
  ];

  // =========================================================================
  // 03. MATH-P1-03-ADD20：18 以內的加減法（湊十法與破十法，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-03-ADD20'] = [
    function () { // T01 9 加幾（湊十法）
      var b = H.ri(3, 9), ans = 9 + b;
      return H.mkQ(1, 'Oblicz: 9 + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Dopełnianie do 10: rozłóż ' + b + ' na 1 i ' + (b - 1) + '，9 + 1 = 10，10 + ' + (b - 1) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 8 加幾或 7 加幾（進位加）
      var a = H.pick([7, 8]), b = H.ri(5, 9), ans = a + b;
      return H.mkQ(1, 'Oblicz: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Dopełnianie do 10: ' + a + ' + ' + (10 - a) + ' = 10, potem dodaj ' + (b - (10 - a)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 十幾減 9（破十法）
      var a = H.ri(11, 18), ans = a - 9;
      return H.mkQ(1, 'Oblicz: ' + a + ' − 9 =',
        String(ans), [String(ans + 1), String(ans - 1), String(ans + 2)],
        'Rozbijanie dziesiątki: rozłóż ' + a + ' na 10 i ' + (a - 10) + '，10 − 9 = 1，1 + ' + (a - 10) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 十幾減 8 或減 7（破十法）
      var b = H.pick([7, 8]), a = H.ri(11, 16), ans = a - b;
      return H.mkQ(1, 'Oblicz: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(ans + 2)],
        'Rozbijanie dziesiątki: 10 - ' + b + ' = ' + (10 - b) + ', potem dodaj jedności ' + (a - 10) + ' daje ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 十幾減 6 或減 5（退位減）
      var b = H.pick([5, 6]), a = H.ri(11, 14), ans = a - b;
      return H.mkQ(1, 'Oblicz: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(a + b)],
        a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 不進位加法（如 12 ＋ 5）
      var a = H.ri(11, 15), b = H.ri(2, 18 - a), ans = a + b;
      return H.mkQ(1, 'Oblicz: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(a - b)],
        'Dodawanie jedności: ' + (a - 10) + ' + ' + b + ' = ' + (ans - 10) + ', po dodaniu 10 otrzymujemy ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 不退位減法（如 17 － 4）
      var a = H.ri(14, 18), b = H.ri(2, a - 11), ans = a - b;
      return H.mkQ(1, 'Oblicz: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(a - 10 - b)],
        'Odejmowanie jedności, dziesiątka (1) pozostaje: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 連加（先湊 10 再加第三數）
      var a = H.ri(3, 8), c = 10 - a, b = H.ri(4, 8), ans = 10 + b;
      return H.mkQ(1, 'Oblicz: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Najpierw oblicz ' + a + ' + ' + c + ' = 10, potem dodaj ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 連減（先減至 10 再減）
      var a = H.ri(13, 18), b = a - 10, c = H.ri(3, 7), ans = 10 - c;
      return H.mkQ(1, 'Oblicz: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 1), String(ans + 2), String(10 + c)],
        'Najpierw oblicz ' + a + ' − ' + b + ' = 10, potem oblicz 10 - ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 湊十法步驟填空
      var b = H.ri(4, 8);
      return H.mkQ(1, 'Aby obliczyć metodą dopełniania do 10 działanie 8 + ' + b + ' , na jakie dwie liczby trzeba najpierw rozłożyć ' + b + ' , aby z 8 utworzyć 10?',
        '2 i ' + (b - 2), ['1 i ' + (b - 1), '3 i ' + (b - 3), '8 i ' + b],
        'Do 8 trzeba dodać 2, aby uzyskać 10, więc rozkładamy ' + b + ' na 2 i ' + (b - 2) + '。', { mode: 'mc' });
    },
    function () { // T11 購物合共（生活應用）
      var a = H.ri(6, 9), b = H.ri(5, 8), tot = a + b;
      return H.mkQ(1, H.pick(H.NAMES) + ' miała na początku ' + a + ' cukierków, a mama dała jej jeszcze ' + b + ' cukierków. Ile cukierków ma teraz?',
        tot + ' kropek', [(tot - 1) + ' kropek', (tot + 1) + ' kropek', Math.abs(a - b) + ' kropek'],
        a + ' + ' + b + ' = ' + tot + ' kropek.', { mode: 'fill' });
    },
    function () { // T12 吃去後剩下（生活應用）
      var a = H.ri(13, 17), b = H.ri(6, 9), rem = a - b;
      return H.mkQ(1, 'Na talerzu było ' + a + ' ciastek, a piesek zjadł po kryjomu ' + b + ' ciastek. Ile ciastek zostało na talerzu?',
        rem + ' ciastek', [(rem + 1) + ' ciastek', (rem - 1) + ' ciastek', (a + b) + ' ciastek'],
        a + ' − ' + b + ' = ' + rem + ' ciastek.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 求未知加數（8 ＋ □ ＝ 15）
      var a = H.ri(6, 9), x = H.ri(5, 9), tot = a + x;
      return H.mkQ(2, 'Uzupełnij: ' + a + ' + □ = ' + tot + ', jaką liczbę należy wpisać w okienko □?',
        String(x), [String(x + 1), String(x - 1), String(tot + a)],
        '□ = ' + tot + ' − ' + a + ' = ' + x + '。', { mode: 'fill', trap: 'Obliczanie nieznanego składnika przez odejmowanie' });
    },
    function () { // T14 [陷阱] 求未知減數（15 － □ ＝ 7）
      var x = H.ri(5, 9), b = H.ri(4, 8), a = x + b;
      return H.mkQ(2, 'Uzupełnij: ' + a + ' − □ = ' + b + ', jaką liczbę należy wpisać w okienko □? (Uważaj, nie dodawaj!)',
        String(x), [String(a + b), String(x + 1), String(x - 1)],
        'Odjemnik = ' + a + ' − ' + b + ' = ' + x + '。', { mode: 'fill', trap: 'Błędne dodawanie przy szukaniu odjemnika' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 5，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(13, 17), diff = H.ri(5, 8), b = a - diff;
      return H.mkQ(2, p[0] + ' Mamy ' + a + ' naklejek — to w porównaniu z tym, co ma ' + p[1] + ', „więcej” o ' + diff + ' szt. ' + p[1] + ' — ile ma naklejek?',
        b + ' naklejek', [(a + diff) + ' naklejek', (b + 1) + ' naklejek', (b - 1) + ' naklejek'],
        p[0] + ' ma więcej, czyli ' + p[1] + ' ma mniej: ' + a + ' − ' + diff + ' = ' + b + ' naklejek (widząc „więcej”, nie dodawaj!).',
        { mode: 'fill', trap: 'Odwrócone porównanie: „więcej” oznacza odejmowanie' });
    },
    function () { // T16 [陷阱] 逆向比較（「甲比乙少 6，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(6, 9), diff = H.ri(5, 8), b = a + diff;
      return H.mkQ(2, p[0] + ' Mamy ' + a + ' kredek — to w porównaniu z tym, co ma ' + p[1] + ', „mniej” o ' + diff + ' szt. ' + p[1] + ' — ile ma kredek?',
        b + ' szt.', [Math.abs(a - diff) + ' szt.', (b - 1) + ' szt.', (b + 1) + ' szt.'],
        p[0] + ' ma mniej, czyli ' + p[1] + ' ma więcej: ' + a + ' + ' + diff + ' = ' + b + ' kredek (widząc „mniej”, nie odejmuj!).',
        { mode: 'fill', trap: 'Odwrócone porównanie: „mniej” oznacza dodawanie' });
    },
    function () { // T17 [陷阱] 多餘資訊干擾（水果混入玩具）
      var a = H.ri(6, 9), b = H.ri(5, 8), c = H.ri(4, 7), tot = a + b;
      return H.mkQ(2, 'Na stole jest ' + a + ' jabłek, ' + b + ' pomarańczy i ' + c + ' samochodzików. Ile【OWOCÓW】jest razem na stole?',
        tot + ' szt.', [(tot + c) + ' szt.', (a + c) + ' szt.', (b + c) + ' szt.'],
        'Samochodzik to nie owoc! Owoców jest razem ' + a + ' + ' + b + ' = ' + tot + ' jabłek.',
        { mode: 'fill', trap: 'Zbędna informacja w treści zadania' });
    },
    function () { // T18 [陷阱] 兩邊等式平衡（8 ＋ 7 ＝ 9 ＋ □）
      var a = 8, b = H.ri(5, 8), sum = a + b, c = 9, x = sum - c;
      return H.mkQ(2, 'Wyrównaj obie strony równania: ' + a + ' + ' + b + ' = ' + c + ' + □. Jaką liczbę należy wpisać w okienko □?',
        String(x), [String(sum), String(x + 1), String(x - 1)],
        'Lewa strona = ' + sum + ', prawa strona ' + c + ' + □ = ' + sum + ' → □ = ' + x + ' (nie wpisuj samej sumy ' + sum + ' bezpośrednio w miejsce □!).',
        { mode: 'fill', trap: 'Równowaga równania: błędne wpisanie sumy lewej strony w okienko' });
    },
    function () { // T19 [高階] 巴士上落客加減混合（列式應用題）
      var start = H.ri(12, 16), off = H.ri(5, 8), on = H.ri(4, 7), ans = start - off + on;
      return H.mkQ(3, '(Zadanie tekstowe) W autobusie szkolnym było na początku ' + start + ' uczniów. Na przystanku ' + off + ' z nich wysiadło, a ' + on + ' wsiadło. Ilu uczniów jest teraz w autobusie szkolnym?',
        ans + ' dzieci', [(start - off) + ' dzieci', (start + off + on) + ' dzieci', (ans + 1) + ' dzieci'],
        start + ' − ' + off + ' + ' + on + ' = ' + (start - off) + ' + ' + on + ' = ' + ans + ' uczniów.',
        { mode: 'word', trap: 'Dwukrokowe zadanie tekstowe: najpierw odejmowanie, potem dodawanie' });
    },
    function () { // T20 [高階] 倒推原來有多少顆糖
      var eaten = H.ri(6, 9), left = H.ri(5, 8), orig = eaten + left;
      return H.mkQ(3, '(Zagadka) Janek zjadł ' + eaten + ' truskawek i na talerzu zostało jeszcze ' + left + ' truskawek. Ile truskawek było na talerzu【na początku】?',
        orig + ' kropek', [Math.abs(eaten - left) + ' kropek', (orig - 1) + ' kropek', (orig + 1) + ' kropek'],
        'Dodaj zjedzone i pozostałe: ' + eaten + ' + ' + left + ' = ' + orig + ' truskawek (widząc „zjadł”, nie odejmuj bez zastanowienia!).',
        { mode: 'word', trap: 'Liczenie wstecz początkowej liczby (dodawanie mimo słowa „zjadł”)' });
    }
  ];

  // =========================================================================
  // 04. MATH-P1-04-ZERO：0 的認識（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-04-ZERO'] = [
    function () { // T01 0 表示「沒有」
      return H.mkQ(1, 'Na talerzu było na początku 5 ciastek. Wszystkie zostały zjedzone. Ile ciastek jest teraz na talerzu?',
        '0 ciastek', ['1 ciastko', '5 ciastek', '10 ciastek'],
        'Gdy wszystko zjedzono, nie zostało „nic” — oznaczamy to cyfrą 0.', { mode: 'fill' });
    },
    function () { // T02 任何數加 0 不變
      var a = H.ri(6, 18);
      return H.mkQ(1, 'Oblicz: ' + a + ' + 0 =',
        String(a), ['0', String(a + 1), String(a * 10)],
        'Dowolna liczba powiększona o 0 jest równa tej samej liczbie ' + a + '。', { mode: 'fill' });
    },
    function () { // T03 0 加任何數不變
      var a = H.ri(5, 17);
      return H.mkQ(1, 'Oblicz: 0 + ' + a + ' =',
        String(a), ['0', '1', String(a - 1)],
        '0 + ' + a + ' = ' + a + '。', { mode: 'fill' });
    },
    function () { // T04 任何數減 0 不變
      var a = H.ri(6, 18);
      return H.mkQ(1, 'Oblicz: ' + a + ' − 0 =',
        String(a), ['0', String(a - 1), String(a + 1)],
        'Odjęcie 0 oznacza, że nic nie zabieramy, więc wynik to nadal ' + a + '。', { mode: 'fill' });
    },
    function () { // T05 相同兩數相減得 0
      var a = H.ri(5, 19);
      return H.mkQ(1, 'Oblicz: ' + a + ' − ' + a + ' =',
        '0', ['1', String(a), String(a + a)],
        'Różnica dwóch takich samych liczb zawsze wynosi 0.', { mode: 'fill' });
    },
    function () { // T06 0 在直尺上的意義（起點）
      return H.mkQ(1, 'Co oznacza kreska „0” na samym początku linijki (po lewej stronie)?',
        '„Punkt startowy” mierzenia długości', ['Ta linijka jest zepsuta', 'Długość wynosi 10 cm', 'Miejsce, do którego nie trzeba przykładać'],
        '0 nie tylko oznacza „brak”, ale na linijce wyznacza także „początek” pomiaru.', { mode: 'mc' });
    },
    function () { // T07 0 比所有正整數小
      return H.mkQ(1, 'Która z czterech liczb „0, 3, 1, 5” jest【najmniejsza】?',
        '0', ['1', '3', '5'],
        '0 jest mniejsze od 1, więc 0 jest najmniejsze.', { mode: 'mc' });
    },
    function () { // T08 0 ＋ 0 與 0 － 0
      return H.mkQ(1, 'Oblicz: 0 + 0 - 0 =',
        '0', ['1', '2', '3'],
        '0 plus 0 minus 0 to nadal 0.', { mode: 'fill' });
    },
    function () { // T09 數線上 0 的後一個整數是 1
      return H.mkQ(1, 'Uzupełnij ciąg rosnący: 0, □, 2, 3, 4. Jaką liczbę należy wpisać w okienko □?',
        '1', ['0', '5', '10'],
        'Kolejną liczbą po 0 jest 1.', { mode: 'fill' });
    },
    function () { // T10 10 與 20 中「0」的作用（佔位！）
      return H.mkQ(1, 'Jaką rolę pełni „0” na miejscu jedności w liczbie „20”?',
        'Oznacza brak jedności i zajmuje miejsce jedności (gdyby je usunąć, powstałoby 2!)',
        ['Nie pełni żadnej roli, można je usunąć', 'Oznacza 20 jedności', 'Oznacza, że brakuje 1'],
        'Zero na miejscu jedności pełni rolę „wypełniacza miejsca”, dzięki czemu cyfra 2 stoi w rzędzie dziesiątek i oznacza 20.', { mode: 'mc' });
    },
    function () { // T11 0 是雙數！
      return H.mkQ(1, 'Czy w matematyce liczba „0” jest nieparzysta czy parzysta?',
        'Parzysta', ['Nieparzysta', 'Zarówno parzysta, jak i nieparzysta', 'Liczba większa od 1'],
        '0 dzieli się przez 2 bez reszty i leży w odstępie 2 od 2, 4, 6 — dlatego 0 jest liczbą parzystą!', { mode: 'mc' });
    },
    function () { // T12 兩個相同數相減情境（付剛剛好錢，找回 0 元）
      var p = H.ri(8, 18);
      return H.mkQ(1, 'Długopis kosztuje ' + p + ' zł. Janek zapłacił dokładnie ' + p + ' zł. Ile reszty powinien wydać sprzedawca?',
        '0 zł', ['1 zł', p + ' zł', '10 zł'],
        p + ' − ' + p + ' = 0 zł.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 填括號使等式得 0（a － □ ＝ 0）
      var a = H.ri(7, 16);
      return H.mkQ(2, 'Uzupełnij: ' + a + ' - □ = 0. Jaką liczbę należy wpisać w okienko □?',
        String(a), ['0', '1', String(a - 1)],
        'Odjęcie liczby od samej siebie daje 0: ' + a + ' − ' + a + ' = 0 (nie wpisuj błędnie 0!).',
        { mode: 'fill', trap: 'Błędne wpisanie 0 w równaniu a - □ = 0' });
    },
    function () { // T14 [陷阱] 填括號（a － □ ＝ a）
      var a = H.ri(6, 15);
      return H.mkQ(2, 'Uzupełnij: ' + a + ' − □ = ' + a + ', jaką liczbę należy wpisać w okienko □?',
        '0', [String(a), '1', String(a - 1)],
        'Odjęcie 0 nie zmienia wartości: ' + a + ' − 0 = ' + a + '。',
        { mode: 'fill', trap: 'Błędne wpisanie a w równaniu a - □ = a' });
    },
    function () { // T15 [陷阱] 「0」的溫度計意義（0°C 是冰點，不是沒有溫度！）
      return H.mkQ(2, 'Zimą na ośnieżonej górze termometr wskazuje „0°C”. Co to oznacza?',
        'Temperatura osiągnęła dokładnie zero stopni, czyli punkt zamarzania wody (jest bardzo zimno)',
        ['W ogóle nie ma temperatury', 'Pogoda jest bardzo upalna', 'Termometr jest zepsuty'],
        '0°C na termometrze to temperatura zamarzania wody (punkt odniesienia), a nie „brak temperatury”!',
        { mode: 'mc', trap: '0 na termometrze jako punkt odniesienia, a nie „nic”' });
    },
    function () { // T16 [陷阱] 比較「9 － 9」與「0 ＋ 1」
      return H.mkQ(2, 'Porównaj „9 - 9” oraz „0 + 1”. Które działanie daje większy wynik?',
        '0 + 1 jest większe', ['9 - 9 jest większe', 'Oba są równe', 'Oba wynoszą 0'],
        '9 - 9 = 0, a 0 + 1 = 1, więc 0 + 1 jest większe.',
        { mode: 'mc', trap: 'Porównywanie wyników działań z zerem' });
    },
    function () { // T17 [陷阱] 連減至 0（12 － 5 － □ ＝ 0）
      var a = H.ri(11, 16), b = H.ri(4, 7), c = a - b;
      return H.mkQ(2, 'Uzupełnij: ' + a + ' − ' + b + ' - □ = 0. Jaką liczbę należy wpisać w okienko □?',
        String(c), ['0', String(b), String(a)],
        a + ' − ' + b + ' = ' + c + ', a potem odejmij ' + c + ' , aby wyszło dokładnie 0!',
        { mode: 'fill', trap: 'Błędne wpisanie 0 przy wielokrotnym odejmowaniu do zera' });
    },
    function () { // T18 [陷阱] 0 至 10 之間共有幾個數？（包含 0 和 10 是 11 個數！）
      return H.mkQ(2, 'Licząc od „0” do „10” (włącznie z 0 i 10), ile łącznie liczb całkowitych policzymy?',
        '11 liczb', ['10 liczb', '9 liczb', '12 liczb'],
        '0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 – dochodzi jeszcze 0, więc jest razem 11 liczb!',
        { mode: 'fill', trap: 'Pominięcie samego 0 przy liczeniu od 0 do 10' });
    },
    function () { // T19 [高階] 數字卡 0、3、5 組兩位數（0 不能放十位！）
      return H.mkQ(3, '(Zagadka) Z kartoników z cyframi „0” i „6” układamy liczbę dwucyfrową. Jaką jedyną liczbę dwucyfrową można ułożyć? Dlaczego nie można zapisać „06”?',
        'Można ułożyć tylko 60, ponieważ cyfra dziesiątek (pierwsza cyfra) liczby dwucyfrowej nie może być równa 0',
        ['Można ułożyć dwie liczby dwucyfrowe: 60 i 06', 'Można ułożyć tylko 06', 'Nie można ułożyć żadnej liczby dwucyfrowej'],
        'Zapis „06” z 0 na początku to tak naprawdę liczba jednocyfrowa 6, a nie dwucyfrowa, więc można ułożyć tylko 60!',
        { mode: 'mc', trap: 'Cyfra dziesiątek liczby dwucyfrowej nie może wynosić 0' });
    },
    function () { // T20 [高階] 三籃球全部移走餘 0 計算
      var a = 7, b = 8, tot = a + b;
      return H.mkQ(3, '(Zadanie tekstowe) W pudle było początkowo ' + a + ' czerwonych piłek i ' + b + ' żółtych piłek. Nauczyciel WF zabrał wszystkie piłki na lekcję i włożył z powrotem 0 piłek. Ile piłek zostało na końcu w pudle? Ile łącznie piłek zabrał nauczyciel?',
        'Zostało 0, zabrał ' + tot + ' szt.', ['Zostało ' + tot + ' , zabrał 0', 'Zostało 0, zabrał ' + a + ' szt.', 'Została 1, zabrał ' + (tot - 1) + ' szt.'],
        'Łączna liczba piłek = ' + a + ' + ' + b + ' = ' + tot + ' – wszystkie zabrano, zostało 0.',
        { mode: 'mc', trap: 'Podwójne pytanie: ile zostało i ile łącznie zabrano' });
    }
  ];

  // =========================================================================
  // 05. MATH-P1-05-NUM100：100 以內的數（20 種題型，附 2 柱算柱 SVG！）
  // =========================================================================
  B.P1['MATH-P1-05-NUM100'] = [
    function () { // T01 看兩柱算柱寫兩位數（附 SVG）
      var t = H.ri(2, 8), u = H.ri(0, 7), num = t * 10 + u;
      return H.mkQ(1, 'Spójrz na koraliki na liczydle na rysunku i zapisz liczbę dwucyfrową, którą przedstawiają:',
        String(num), [String(u * 10 + t), String(num + 10), String(num - 1)],
        'W rzędzie dziesiątek jest ' + t + ' kor., a w rzędzie jedności ' + u + ' kor., co oznacza ' + num + '。',
        { mode: 'fill', svg: H.SVG1.abacus2(t, u) });
    },
    function () { // T02 幾個十和幾個一合成兩位數
      var t = H.ri(3, 9), u = H.ri(1, 9), num = t * 10 + u;
      return H.mkQ(1, t + ' dziesiątek i ' + u + ' jedności — ile to razem?',
        String(num), [String(u * 10 + t), String(t + u), String(num + 10)],
        (t * 10) + ' + ' + u + ' = ' + num + '。', { mode: 'fill' });
    },
    function () { // T03 指出十位和個位數字
      var t = H.ri(2, 9), u = (t % 9) + 1, num = t * 10 + u;
      return H.mkQ(1, 'W liczbie dwucyfrowej „ ' + num + '” ile wynoszą odpowiednio cyfra dziesiątek i cyfra jedności?',
        'Dziesiątki: ' + t + ', jedności: ' + u, ['Dziesiątki: ' + u + ', jedności: ' + t, 'Dziesiątki: ' + (t * 10) + ', jedności: ' + u, 'Dziesiątki: 1, jedności: ' + u],
        'Po lewej są dziesiątki (' + t + '), po prawej jedności (' + u + ')。', { mode: 'mc' });
    },
    function () { // T04 指出十位數字所代表的數值
      var t = H.ri(3, 9), u = (t % 9) + 1, num = t * 10 + u;
      return H.mkQ(1, 'Spośród czterech liczb: „ ' + num + '” jaką wartość ma cyfra „ ' + t + '”?',
        String(t * 10), [String(t), String(u), String(t * 100)],
        t + ' jest na miejscu dziesiątek i oznacza ' + t + ' dziesiątek, czyli ' + (t * 10) + '。', { mode: 'fill' });
    },
    function () { // T05 十個十個順數（每 10 一數）
      var start = H.pick([20, 30, 40, 50]);
      return H.mkQ(1, 'Liczenie dziesiątkami: ' + start + ', ' + (start + 10) + ', ' + (start + 20) + ', □. Jaką liczbę należy wpisać w □?',
        String(start + 30), [String(start + 21), String(start + 25), String(start + 40)],
        'Dodawaj po 10: ' + (start + 20) + ' + 10 = ' + (start + 30) + '。', { mode: 'fill' });
    },
    function () { // T06 五個五個順數（每 5 一數）
      var start = H.pick([25, 35, 45, 55, 65]);
      return H.mkQ(1, 'Liczenie piątkami: ' + start + ', ' + (start + 5) + ', ' + (start + 10) + ', □. Jaką liczbę należy wpisać w □?',
        String(start + 15), [String(start + 11), String(start + 20), String(start + 12)],
        'Dodawaj po 5: ' + (start + 10) + ' + 5 = ' + (start + 15) + '。', { mode: 'fill' });
    },
    function () { // T07 10 個十等於 100
      return H.mkQ(1, 'Ile to razem 10 dziesiątek?',
        '100', ['10', '20', '1 000'],
        '10 dziesiątek = 100.', { mode: 'fill' });
    },
    function () { // T08 比較兩位數大小
      var a = H.ri(3, 7) * 10 + 9, b = a + 2; // 如 49 vs 51
      return H.mkQ(1, 'Porównaj „ ' + a + '” i „ ' + b + '” – która liczba jest większa?',
        String(b), [String(a), 'Są równe', 'Nie można porównać'],
        'Najpierw porównaj dziesiątki: ' + Math.floor(b / 10) + ' ＞ ' + Math.floor(a / 10) + ', więc ' + b + ' jest większa (nie patrz tylko na 9 na miejscu jedności!).', { mode: 'mc' });
    },
    function () { // T09 99 加 1 等於 100
      return H.mkQ(1, 'Jaka liczba stoi bezpośrednio po „99”?',
        '100', ['98', '90', '101'],
        '99 + 1 = 100 (najmniejsza liczba trzycyfrowa).', { mode: 'fill' });
    },
    function () { // T10 100 以內辨認單雙數
      var odd = H.ri(21, 48) * 2 + 1;
      return H.mkQ(1, 'Która z poniższych liczb jest nieparzysta?',
        String(odd), [String(odd - 1), String(odd + 1), String(odd + 3)],
        'Liczby zakończone na 1, 3, 5, 7 lub 9 są nieparzyste, więc ' + odd + ' jest liczbą nieparzystą.', { mode: 'mc' });
    },
    function () { // T11 中國數字讀寫（如 68 → 六十八）
      var pack = H.pick([['47', 'czterdzieści siedem', 'siedemdziesiąt cztery', 'cztery siedem', 'czterysta siedem'], ['80', 'osiemdziesiąt', 'zero osiem', 'osiem zero', 'osiemset'], ['93', 'dziewięćdziesiąt trzy', 'trzydzieści dziewięć', 'dziewięć trzy', 'dziewięćset trzy']]);
      return H.mkQ(1, 'Zapisz słownie liczbę „ ' + pack[0] + '” zapisana słownie to:',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[0] + ' czytamy jako „ ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T12 最大兩位數與最小兩位數
      return H.mkQ(1, 'Ile wynoszą odpowiednio „największa liczba dwucyfrowa” i „najmniejsza liczba dwucyfrowa”?',
        '99 i 10', ['100 i 10', '99 i 11', '98 i 10'],
        'Najmniejsza liczba dwucyfrowa to 10, a największa to 99.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 倒數跨十位（如 60 前面一個數是 59，不是 50！）
      var tens = H.ri(4, 9) * 10;
      return H.mkQ(2, 'Jakie dwie sąsiednie liczby znajdują się tuż przed i tuż po liczbie „ ' + tens + '” — jaka liczba całkowita stoi bezpośrednio [przed] nią? (Uważaj na zmianę dziesiątki!)',
        String(tens - 1), [String(tens - 10), String(tens + 1), String(tens - 2)],
        tens + ' − 1 = ' + (tens - 1) + ' (Nie pomyl się i nie odpowiadaj ' + (tens - 10) + '!)。',
        { mode: 'fill', trap: 'Błędne odjęcie 10 przy szukaniu liczby przed pełną dziesiątką' });
    },
    function () { // T14 [陷阱] 兩個數字交換位置（如 37 和 73 比較）
      var a = H.ri(2, 5), b = H.ri(6, 9);
      return H.mkQ(2, 'Z kartoników z cyframi „ ' + a + '” i „ ' + b + '” ułożono liczby dwucyfrowe. O ile „największa liczba dwucyfrowa” jest większa od „najmniejszej liczby dwucyfrowej”?',
        String((b * 10 + a) - (a * 10 + b)),
        [String(b * 10 + a), String(a * 10 + b), String(b - a)],
        'Największa to ' + (b * 10 + a) + ', najmniejsza to ' + (a * 10 + b) + ', różnica wynosi ' + ((b * 10 + a) - (a * 10 + b)) + '。',
        { mode: 'fill', trap: 'Ułożenie największej i najmniejszej liczby dwucyfrowej oraz obliczenie różnicy' });
    },
    function () { // T15 [陷阱] 數字 66 中兩個 6 代表的意思完全不同！
      var d = H.ri(3, 8);
      return H.mkQ(2, 'W liczbie dwucyfrowej „ ' + d + '' + d + '” o ile większą wartość ma lewa cyfra „ ' + d + '” od prawej cyfry „ ' + d + '”?',
        String(d * 10 - d), ['0', String(d * 10), String(d)],
        'Lewa cyfra ' + d + ' na miejscu dziesiątek oznacza ' + (d * 10) + ', a prawa cyfra ' + d + ' na miejscu jedności oznacza ' + d + ', jest większa o ' + (d * 10) + ' − ' + d + ' = ' + (d * 10 - d) + '!',
        { mode: 'fill', trap: 'Ta sama cyfra ma inną wartość w rzędzie dziesiątek i jedności' });
    },
    function () { // T16 [陷阱] 算柱用 5 粒算珠表示兩位數（附算柱思考）
      return H.mkQ(2, 'Na dwóch prętach liczydła (dziesiątek i jedności) umieszczono wszystkie [5 koralików]. Jaką „najmniejszą liczbę dwucyfrową” można w ten sposób przedstawić?',
        '14', ['50', '05', '23'],
        'W liczbie dwucyfrowej na pręcie dziesiątek musi być co najmniej 1 koralik, a pozostałe 4 na jednościach, co daje najmniejszą liczbę dwucyfrową 14 (05 nie jest liczbą dwucyfrową!).',
        { mode: 'fill', trap: 'Układając najmniejszą liczbę dwucyfrową na liczydle, zostaw co najmniej 1 koralik na dziesiątkach' });
    },
    function () { // T17 [陷阱] 估計整十數（最接近 70 的數是哪一個？）
      return H.mkQ(2, 'Która z poniższych liczb jest [najbliżej 70]?',
        '68', ['62', '75', '80'],
        '68 różni się od 70 tylko o 2 (bliżej niż 75 o 5 i 62 o 8!).',
        { mode: 'mc', trap: 'Aby znaleźć najbliższą liczbę, oblicz różnicę (odległość)' });
    },
    function () { // T18 [陷阱] 四個數由小至大排列（全對才給分）
      return H.mkQ(2, 'Uporządkuj liczby „58, 85, 50, 80” [od najmniejszej do największej] (punktowane tylko w całości poprawne):',
        '50 ＜ 58 ＜ 80 ＜ 85', ['50 ＜ 80 ＜ 58 ＜ 85', '85 ＞ 80 ＞ 58 ＞ 50', '58 ＜ 50 ＜ 80 ＜ 85'],
        'Najpierw porównaj dziesiątki, potem jedności: 50 < 58 < 80 < 85.',
        { mode: 'mc', trap: 'Porządkowanie liczb dwucyfrowych o przestawionych cyfrach' });
    },
    function () { // T19 [高階] 百數表規律（正下方一格加 10、正右方加 1！）
      var n = H.ri(23, 66);
      return H.mkQ(3, '(Zagadka) Na tablicy liczb „od 1 do 100” (po 10 liczb w wierszu) bezpośrednio pod liczbą ' + n + ' znajduje się pole z liczbą ' + (n + 10) + '. Jaka liczba znajduje się na polu „po skosie w dół w prawo” od liczby ' + n + ' ?',
        String(n + 11), [String(n + 10), String(n + 1), String(n + 9)],
        'Przesunięcie o 1 pole w dół to + 10 (' + (n + 10) + '), a o 1 pole w prawo to + 1, co daje ' + (n + 11) + '!',
        { mode: 'fill', trap: 'Tablica do 100: w dół +10, w prawo +1' });
    },
    function () { // T20 [高階] 個位比十位大 3 的最大兩位數
      return H.mkQ(3, '(Zagadka) W pewnej liczbie dwucyfrowej „cyfra jedności jest o 3 większa od cyfry dziesiątek”. Jaka jest [największa] liczba dwucyfrowa spełniająca ten warunek?',
        '69', ['96', '58', '79'],
        'Cyfra jedności może wynosić maksymalnie 9, wtedy dziesiątki = 9 - 3 = 6, więc największa liczba to 69 (96 ma cyfrę dziesiątek o 3 większą od jedności – odwrotnie!).',
        { mode: 'mc', trap: 'Cyfra jedności większa o 3 od dziesiątek – nie zamieniaj na 96' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['pl'];
  B.P1 = B.P1 || {};

  // =========================================================================
  // 06. MATH-P1-06-ADD2D：兩位數加法（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-06-ADD2D'] = [
    function () { // T01 兩位數加兩位數（不進位）
      var t1 = H.ri(2, 5), u1 = H.ri(1, 4), t2 = H.ri(1, 3), u2 = H.ri(1, 4);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Oblicz: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 1), String(ans + 1)],
        'Jedności do jedności, dziesiątki do dziesiątek: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數加一位數（不進位）
      var t = H.ri(3, 8), u = H.ri(1, 4), b = H.ri(2, 5), a = t * 10 + u, ans = a + b;
      return H.mkQ(1, 'Oblicz: ' + a + ' + ' + b + ' =',
        String(ans), [String(a + b * 10), String(ans + 1), String(ans - 1)],
        'Dodaj jedności do jedności: ' + a + ' + ' + b + ' = ' + ans + ' (nie dodawaj do dziesiątek!).', { mode: 'fill' });
    },
    function () { // T03 兩位數加整十數
      var a = H.ri(23, 58), b = H.ri(2, 4) * 10, ans = a + b;
      return H.mkQ(1, 'Oblicz: ' + a + ' + ' + b + ' =',
        String(ans), [String(a + b / 10), String(ans + 10), String(ans - 10)],
        'Dodaj tylko dziesiątki, jedności bez zmian: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數加一位數（滿十進一）
      var t = H.ri(2, 7), u = H.ri(5, 9), b = H.ri(6, 9), a = t * 10 + u, ans = a + b;
      return H.mkQ(1, 'Oblicz: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 1), String(ans - 1)],
        'Jedności: ' + u + ' + ' + b + ' = ' + (u + b) + ' (przekroczenie dziesiątki – przeniesienie 1 do dziesiątek), co daje ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 兩位數加兩位數（滿十進一）
      var t1 = H.ri(2, 5), u1 = H.ri(6, 9), t2 = H.ri(1, 3), u2 = H.ri(5, 8);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Oblicz: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Gdy suma jedności wynosi 10 lub więcej, przenieś 1 do dziesiątek: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 相加剛好等於整十（如 36 ＋ 24 ＝ 60）
      var u1 = H.ri(2, 8), u2 = 10 - u1, t1 = H.ri(2, 5), t2 = H.ri(1, 3);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Oblicz: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Jedności: ' + u1 + ' + ' + u2 + ' = 10, zapisz 0 w jednościach i przenieś 1 do dziesiątek, co daje ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 加法交換律（a ＋ b ＝ b ＋ a）
      var a = H.ri(24, 48), b = H.ri(15, 39);
      return H.mkQ(1, 'Bez obliczania, wynik działania „ ' + a + ' + ' + b + '” jest równy wynikowi którego z poniższych działań?',
        b + ' + ' + a, [a + ' − ' + b, (a + 1) + ' + ' + (b + 1), b + ' − ' + a],
        'Przemienność dodawania: zamiana kolejności składników nie zmienia sumy.', { mode: 'mc' });
    },
    function () { // T08 三個數連加（兩個先湊整十）
      var a = H.ri(14, 28), c = 40 - a, b = H.ri(15, 35), ans = 40 + b;
      return H.mkQ(1, 'Oblicz: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Najpierw dopełnij do dziesiątki: ' + a + ' + ' + c + ' = 40, a potem dodaj ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物合計生活題
      var p1 = H.ri(26, 48), p2 = H.ri(18, 37), tot = p1 + p2;
      return H.mkQ(1, 'Książka kosztuje ' + p1 + ' zł, a piórnik ' + p2 + ' zł. Ile kosztują razem?',
        tot + ' zł', [(tot - 10) + ' zł', Math.abs(p1 - p2) + ' zł', (tot + 10) + ' zł'],
        p1 + ' + ' + p2 + ' = ' + tot + ' zł.', { mode: 'fill' });
    },
    function () { // T10 兩班合共人數
      var c1 = H.ri(26, 35), c2 = H.ri(26, 35), tot = c1 + c2;
      return H.mkQ(1, 'W klasie 1a jest ' + c1 + ' uczniów, a w klasie 1b jest ' + c2 + ' uczniów. Ilu uczniów jest łącznie w obu klasach?',
        tot + ' dzieci', [(tot - 10) + ' dzieci', (tot + 10) + ' dzieci', (tot - 1) + ' dzieci'],
        c1 + ' + ' + c2 + ' = ' + tot + ' uczniów.', { mode: 'fill' });
    },
    function () { // T11 兩個相同兩位數相加
      var a = H.ri(16, 44), ans = a + a;
      return H.mkQ(1, 'W pudełku jest ' + a + ' ciastek. Ile ciastek będzie w 2 pudełkach?',
        ans + ' ciastek', [(a + 2) + ' ciastek', (ans - 10) + ' ciastek', (ans + 2) + ' ciastek'],
        a + ' + ' + a + ' = ' + ans + ' ciastek.', { mode: 'fill' });
    },
    function () { // T12 相加滿 100
      var a = H.ri(34, 68), b = 100 - a;
      return H.mkQ(1, 'Oblicz: ' + a + ' + ' + b + ' =',
        '100', ['90', '99', '110'],
        'Przeniesienie w jednościach i dziesiątkach daje dokładnie 100.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 直式數位沒對齊錯誤辨析（45 ＋ 3 ≠ 75！）
      var a = H.ri(32, 65), b = H.ri(2, 4), ans = a + b, wrong = a + b * 10;
      return H.mkQ(2, 'Janek obliczając „ ' + a + ' + ' + b + '” pomylił się i policzył „ ' + wrong + '”, ponieważ dodał ' + b + ' błędnie do rzędu dziesiątek! Jaki jest poprawny wynik?',
        String(ans), [String(wrong), String(ans + 10), String(ans - 1)],
        b + ' to liczba jednocyfrowa w rzędzie jedności, ' + a + ' + ' + b + ' = ' + ans + '!',
        { mode: 'fill', trap: 'Błędne dopisanie liczby jednocyfrowej do rzędu dziesiątek' });
    },
    function () { // T14 [陷阱] 進位加法漏加進上來的 1！
      var t1 = H.ri(2, 5), u1 = H.ri(7, 9), t2 = H.ri(1, 3), u2 = H.ri(6, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(2, 'Oblicz: ' + a + ' + ' + b + ' = (pamiętaj dodać do dziesiątek 1 przeniesioną z jedności!)',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Jedności: ' + u1 + ' + ' + u2 + ' = ' + (u1 + u2) + ' (1 dalej); dziesiątki: ' + t1 + ' + ' + t2 + ' + 1 = ' + (t1 + t2 + 1) + ', co daje ' + ans + '。',
        { mode: 'fill', trap: 'Pominięcie przeniesienia 1 w rzędzie dziesiątek' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙少 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(28, 46), diff = H.ri(15, 28), b = a + diff;
      return H.mkQ(2, p[0] + ' Mamy ' + a + ' naklejek w gwiazdki, a w porównaniu z ' + p[1] + ', „mniej” o ' + diff + ' kropek. ' + p[1] + ', ile ma naklejek?',
        b + ' kropek', [(a - diff) + ' kropek', (b - 10) + ' kropek', (b + 10) + ' kropek'],
        p[0] + ' ma mniej, czyli ' + p[1] + ' ma więcej, więc dodajemy: ' + a + ' + ' + diff + ' = ' + b + ' szt. (nie odejmuj automatycznie tylko dlatego, że widzisz słowo „mniej”!).',
        { mode: 'fill', trap: 'Odwrócone porównanie: „mniej” oznacza dodawanie' });
    },
    function () { // T16 [陷阱] 倒推原有數（用去／送出後剩下，問原來！）
      var out = H.ri(18, 36), left = H.ri(25, 48), orig = out + left;
      return H.mkQ(2, 'Kwiaciarnia sprzedała ' + out + ' słoneczników, a zostało jej jeszcze ' + left + ' szt. Ile słoneczników miała kwiaciarnia【na początku】?',
        orig + ' szt.', [Math.abs(left - out) + ' szt.', (orig - 10) + ' szt.', (orig + 10) + ' szt.'],
        'Dodaj liczbę sprzedanych i pozostałych: ' + out + ' + ' + left + ' = ' + orig + ' szt.!',
        { mode: 'fill', trap: 'Błędne odejmowanie po słowie „sprzedano” (aby znaleźć liczbę początkową, trzeba dodać)' });
    },
    function () { // T17 [陷阱] 找未知被減數（□ － a ＝ b）
      var a = H.ri(18, 35), b = H.ri(26, 48), x = a + b;
      return H.mkQ(2, 'Uzupełnij: □ - ' + a + ' = ' + b + ', jaką liczbę należy wpisać w okienko □?',
        String(x), [String(Math.abs(b - a)), String(x - 10), String(x + 10)],
        'Odjemna = różnica + odjemnik = ' + b + ' + ' + a + ' = ' + x + '。',
        { mode: 'fill', trap: 'Aby obliczyć odjemną, należy użyć dodawania' });
    },
    function () { // T18 [陷阱] 隱藏數量「一打＝12」＋ 兩位數
      var a = H.ri(19, 45), tot = a + 12;
      return H.mkQ(2, 'Mama miała na początku ' + a + ' jajek, a dziś dokupiła jeszcze „tuzin” jajek. Ile jajek ma teraz razem?',
        tot + ' szt.', [(a + 6) + ' szt.', (a + 10) + ' szt.', (tot - 10) + ' szt.'],
        '1 tuzin = 12 szt.; ' + a + ' + 12 = ' + tot + ' szt.!',
        { mode: 'fill', trap: 'Ukryta liczba (tuzin = 12)' });
    },
    function () { // T19 [高階] 三樣物件連加購物（應用題）
      var a = H.ri(16, 28), b = H.ri(18, 29), c = H.ri(15, 26), tot = a + b + c;
      return H.mkQ(3, '(Zadanie tekstowe) Kacper kupił pudełko kredek za ' + a + ' zł, blok rysunkowy za ' + b + ' zł i gumkę za ' + c + ' zł. Ile złotych musi zapłacić razem?',
        tot + ' zł', [(a + b) + ' zł', (tot - 10) + ' zł', (tot + 10) + ' zł'],
        a + ' + ' + b + ' + ' + c + ' = ' + (a + b) + ' + ' + c + ' = ' + tot + ' zł.',
        { mode: 'word', trap: 'Dodawanie trzech liczb dwucyfrowych z wielokrotnym przeniesieniem' });
    },
    function () { // T20 [高階] 直式字謎填方格（3□ ＋ □7 ＝ 85）
      return H.mkQ(3, '(Zadanie na myślenie) W działaniu „3★ + ▲7 = 85” (gdzie ★ i ▲ oznaczają po jednej cyfrze), jakie cyfry kryją się pod ★ i ▲?',
        '★ = 8，▲ = 4', ['★ = 8，▲ = 5', '★ = 2，▲ = 5', '★ = 8，▲ = 3'],
        'Spójrz na jedności: ostatnia cyfra sumy ★ + 7 to 5, więc ★ = 8 (8 + 7 = 15, 1 dalej); spójrz na dziesiątki: 3 + ▲ + 1 = 8 → ▲ = 4 (sprawdzenie: 38 + 47 = 85)!',
        { mode: 'mc', trap: 'Pominięcie przeniesienia 1 w rzędzie dziesiątek w zagadce pisemnej' });
    }
  ];

  // =========================================================================
  // 07. MATH-P1-07-SUB2D：兩位數減法（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-07-SUB2D'] = [
    function () { // T01 兩位數減兩位數（不退位）
      var t1 = H.ri(5, 9), u1 = H.ri(5, 9), t2 = H.ri(1, t1 - 2), u2 = H.ri(1, u1 - 1);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      return H.mkQ(1, 'Oblicz: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 1)],
        'Odejmij jedności od jedności i dziesiątki od dziesiątek: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數減一位數（不退位）
      var t = H.ri(3, 9), u = H.ri(6, 9), b = H.ri(2, u - 1), a = t * 10 + u, ans = a - b;
      return H.mkQ(1, 'Oblicz: ' + a + ' − ' + b + ' =',
        String(ans), [String(a - b * 10 > 0 ? a - b * 10 : ans + 10), String(ans + 1), String(ans - 1)],
        'Odejmij jedności od jedności, dziesiątki pozostają bez zmian: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 兩位數減整十數
      var a = H.ri(54, 98), b = H.ri(2, 4) * 10, ans = a - b;
      return H.mkQ(1, 'Oblicz: ' + a + ' − ' + b + ' =',
        String(ans), [String(a - b / 10), String(ans + 10), String(ans - 10)],
        'Odejmij tylko dziesiątki, jedności pozostają bez zmian: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數減一位數（退位拆十！）
      var t = H.ri(3, 8), u = H.ri(1, 4), b = H.ri(6, 9), a = t * 10 + u, ans = a - b;
      return H.mkQ(1, 'Oblicz: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(t * 10 + (b - u)), String(ans - 1)],
        'W jednościach nie da się odjąć, więc pożyczamy 1 dziesiątkę jako 10 jedności: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 兩位數減兩位數（退位拆十！）
      var t1 = H.ri(5, 9), u1 = H.ri(1, 4), t2 = H.ri(1, t1 - 2), u2 = H.ri(6, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      return H.mkQ(1, 'Oblicz: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String((t1 - t2) * 10 + (u2 - u1)), String(ans - 1)],
        'jedności po pożyczeniu 1 stają się ' + (u1 + 10) + ' − ' + u2 + ' = ' + (u1 + 10 - u2) + ', a dziesiątki po odjęciu 1 stają się ' + (t1 - 1) + ' − ' + t2 + ' = ' + (t1 - 1 - t2) + ', co daje ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 整十減一位數（如 50 － 7 ＝ 43）
      var t = H.ri(4, 9) * 10, b = H.ri(3, 9), ans = t - b;
      return H.mkQ(1, 'Oblicz: ' + t + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(t - 10 + b), String(ans - 1)],
        'pożyczamy 1 dziesiątkę: 10 - ' + b + ' = ' + (10 - b) + ', dziesiątki zmniejszamy o 1, otrzymujemy ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 整十減兩位數（如 70 － 28 ＝ 42）
      var t = H.ri(6, 9) * 10, b = H.ri(14, 48);
      if (b % 10 === 0) b += 4;
      var ans = t - b;
      return H.mkQ(1, 'Oblicz: ' + t + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 2)],
        t + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 比較相差多少（誰比誰多幾）
      var a = H.ri(52, 84), b = H.ri(26, 48), diff = a - b;
      return H.mkQ(1, 'Czerwonych balonów jest ' + a + ' , a niebieskich balonów jest ' + b + ' . O ile więcej jest czerwonych balonów niż niebieskich?',
        diff + ' szt.', [(a + b) + ' szt.', (diff + 10) + ' szt.', (diff - 10) + ' szt.'],
        a + ' − ' + b + ' = ' + diff + ' jabłek.', { mode: 'fill' });
    },
    function () { // T09 購物找回（50 元買物）
      var p = H.ri(16, 38), change = 50 - p;
      return H.mkQ(1, 'Książeczka z obrazkami kosztuje ' + p + ' zł. Jeśli zapłacisz 50 zł, ile reszty otrzymasz?',
        change + ' zł', [(change + 10) + ' zł', p + ' zł', (change - 1) + ' zł'],
        '50 − ' + p + ' = ' + change + ' zł.', { mode: 'fill' });
    },
    function () { // T10 兩位數減兩位數得一位數（十位變 0 不寫！）
      var t = H.ri(4, 8), a = t * 10 + 3, b = (t - 1) * 10 + 8, ans = a - b;
      return H.mkQ(1, 'Oblicz: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans + 2), String(ans - 1)],
        'Po zmniejszeniu dziesiątek o 1 różnica wynosi 0, więc nie trzeba jej zapisywać; wynik to liczba jednocyfrowa ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 連減兩數
      var a = H.ri(65, 89), b = H.ri(15, 28), c = H.ri(14, 26), ans = a - b - c;
      return H.mkQ(1, 'Oblicz: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        a + ' − ' + b + ' = ' + (a - b) + ', a następnie odejmij ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 還差多少頁看完一本書
      var tot = H.ri(62, 90), read = H.ri(26, 48), rem = tot - read;
      return H.mkQ(1, 'Książka z opowiadaniami ma razem ' + tot + ' stron. Janek przeczytał już ' + read + ' stron. Ile stron zostało jeszcze do przeczytania?',
        rem + ' str.', [(rem + 10) + ' str.', (tot + read) + ' str.', (rem - 1) + ' str.'],
        tot + ' − ' + read + ' = ' + rem + ' str.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 經典退位錯誤辨析（62 － 28 切勿倒轉用 8 － 2 ＝ 6 算出 46！）
      var t1 = H.ri(6, 9), u1 = H.ri(1, 3), t2 = H.ri(2, 4), u2 = H.ri(7, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      var wrong = (t1 - t2) * 10 + (u2 - u1);
      return H.mkQ(2, 'Oblicz: ' + a + ' − ' + b + ' = (częsta pułapka: gdy nie można odjąć jedności, trzeba pożyczyć dziesiątkę — nie odwracaj kolejności i nie licz ' + u2 + ' − ' + u1 + '!)',
        String(ans), [String(wrong), String(ans + 10), String(ans - 10)],
        'Jedności: ' + u1 + ' jest mniejsze niż ' + u2 + ', trzeba pożyczyć 1 z dziesiątek: ' + a + ' − ' + b + ' = ' + ans + ' (odwrócenie odejmowania dałoby błędny wynik ' + wrong + '!)。',
        { mode: 'fill', trap: 'Odwrócenie kolejności (większa minus mniejsza) przy odejmowaniu z pożyczaniem' });
    },
    function () { // T14 [陷阱] 100 減兩位數（連續退位！）
      var b = H.ri(24, 78);
      if (b % 10 === 0) b += 6;
      var ans = 100 - b;
      return H.mkQ(2, 'Oblicz: 100 - ' + b + ' = (uważaj: po pożyczeniu dziesiątki stają się 9!)',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 1)],
        'Rozbijamy 100 na 90 + 10; jedności: 10 - ' + (b % 10) + ', dziesiątki: 9 - ' + Math.floor(b / 10) + ', co daje ' + ans + '。',
        { mode: 'fill', trap: 'Zapomnienie o zamianie dziesiątek na 9 przy odejmowaniu liczby dwucyfrowej od 100' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(52, 74), diff = H.ri(18, 29), b = a - diff;
      return H.mkQ(2, p[0] + ' Mamy ' + a + ' zł, w porównaniu z ' + p[1] + ', „więcej” o ' + diff + ' zł. ' + p[1] + ' ile ma złotych?',
        b + ' zł', [(a + diff) + ' zł', (b + 10) + ' zł', (b - 10) + ' zł'],
        p[0] + ' ma więcej, czyli ' + p[1] + ' ma mniej: ' + a + ' − ' + diff + ' = ' + b + ' zł (nie dodawaj automatycznie tylko dlatego, że widzisz słowo „więcej”!).',
        { mode: 'fill', trap: 'Odwrócone porównanie: „więcej” oznacza odejmowanie' });
    },
    function () { // T16 [陷阱] 求未知減數（a － □ ＝ b）
      var x = H.ri(18, 36), b = H.ri(24, 45), a = x + b;
      return H.mkQ(2, 'Uzupełnij: ' + a + ' − □ = ' + b + ', jaką liczbę należy wpisać w okienko □?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '□ = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Błędne użycie dodawania przy szukaniu nieznanego odjemnika' });
    },
    function () { // T17 [陷阱] 年齡差永遠不變（5 年後仍相差一樣！）
      var mom = H.ri(34, 42), kid = H.ri(6, 8), diff = mom - kid;
      return H.mkQ(2, 'Mama ma w tym roku ' + mom + ' lat, a Zosia ma ' + kid + ' lat. O ile lat mama będzie starsza od Zosi【za 5 lat】?',
        diff + ' lat', [(diff + 5) + ' lat', (diff - 5) + ' lat', (diff + 10) + ' lat'],
        'Obie osoby starzeją się o 5 lat jednocześnie, więc różnica wieku nigdy się nie zmienia! ' + mom + ' − ' + kid + ' = ' + diff + ' lat (nie dodawaj już 5!).',
        { mode: 'fill', trap: 'Różnica wieku nie zmienia się z upływem lat' });
    },
    function () { // T18 [陷阱] 付 50 元買兩件東西還餘幾元（兩步連減）
      var p1 = H.ri(14, 22), p2 = H.ri(15, 23), rem = 50 - p1 - p2;
      return H.mkQ(2, 'Tata zapłacił 50 zł za kawę za ' + p1 + ' zł i kanapkę za ' + p2 + ' zł. Ile reszty powinien otrzymać?',
        rem + ' zł', [(p1 + p2) + ' zł', (50 - p1) + ' zł', (rem + 10) + ' zł'],
        '50 − ' + p1 + ' − ' + p2 + ' = ' + rem + ' zł.',
        { mode: 'fill', trap: 'Kolejne odejmowanie cen dwóch przedmiotów, aby obliczyć resztę' });
    },
    function () { // T19 [高階] 100 減兩樣物品應用題（列式應用題）
      var p1 = H.ri(34, 46), p2 = H.ri(26, 38), rem = 100 - p1 - p2;
      return H.mkQ(3, '(Zadanie tekstowe) W sklepie papierniczym plecak kosztuje ' + p1 + ' zł, a bidon kosztuje ' + p2 + ' zł. Mama ma 100 zł i kupuje oba te przedmioty. Ile reszty powinna otrzymać?',
        rem + ' zł', [(p1 + p2) + ' zł', (100 - p1) + ' zł', (rem + 10) + ' zł'],
        '100 − ' + p1 + ' − ' + p2 + ' = ' + (100 - p1) + ' − ' + p2 + ' = ' + rem + ' zł.',
        { mode: 'word', trap: 'Odejmowanie cen dwóch przedmiotów od 100 zł' });
    },
    function () { // T20 [高階] 減法直式字謎（7★ － 28 ＝ ▲5）
      return H.mkQ(3, '(Zadanie na myślenie) W działaniu „7★ - 28 = ▲5” jakie cyfry oznaczają ★ i ▲?',
        '★ = 3，▲ = 4', ['★ = 3，▲ = 5', '★ = 2，▲ = 4', '★ = 3，▲ = 6'],
        'Spójrz na jedności: ★ - 8 daje 5, więc trzeba pożyczyć 1 z dziesiątek: 13 - 8 = 5, czyli ★ = 3; w dziesiątkach 7 zmniejsza się o 1 do 6, 6 - 2 = 4, czyli ▲ = 4 (sprawdzenie: 73 - 28 = 45)!',
        { mode: 'mc', trap: 'Zapomnienie o odjęciu pożyczonej 1 w dziesiątkach w zagadce z odejmowaniem' });
    }
  ];

  // =========================================================================
  // 08. MATH-P1-08-LENGTH：厘米（cm）與斷尺量度（20 種題型，附直尺 SVG！）
  // =========================================================================
  B.P1['MATH-P1-08-LENGTH'] = [
    function () { // T01 由 0 cm 起讀直尺長度（附 SVG）
      var len = H.ri(3, 8);
      return H.mkQ(1, 'Spójrz na linijkę na rysunku. Ile centymetrów (cm) długości ma ta kredka?',
        len + ' cm', [(len + 1) + ' cm', (len - 1) + ' cm', (len + 2) + ' cm'],
        'Lewy koniec wskazuje 0 cm, a prawy koniec wskazuje ' + len + ' cm, więc długość wynosi ' + len + ' cm。',
        { mode: 'fill', svg: H.SVG1.rulerCm(0, len, 'kredki') });
    },
    function () { // T02 認識厘米英文縮寫
      return H.mkQ(1, 'Jaki jest skrót jednostki długości „centymetr”?',
        'cm', ['kg', 'mL', 'km'],
        'Skrót od centymetra to cm (centymetr).', { mode: 'mc' });
    },
    function () { // T03 選擇合適物件約長（常識估量）
      return H.mkQ(1, 'Długość którego z poniższych przedmiotów jest najbardziej zbliżona do „1 centymetra (1 cm)”?',
        'Szerokość paznokcia ucznia', ['Długość autobusu', 'Długość tablicy szkolnej', 'Wysokość biurka'],
        'Szerokość paznokcia wynosi około 1 centymetra — to świetny sposób na zapamiętanie, ile to 1 cm!', { mode: 'mc' });
    },
    function () { // T04 量度鉛筆長（0 起，附 SVG）
      var len = H.ri(4, 7);
      return H.mkQ(1, 'Spójrz na linijkę na rysunku. Ile centymetrów długości ma ten ołówek?',
        len + ' cm', [(len + 1) + ' cm', (len - 1) + ' cm', '9 centymetrów'],
        'Mierzymy od 0 cm do ' + len + ' cm, czyli ' + len + ' cm.',
        { mode: 'fill', svg: H.SVG1.rulerCm(0, len, 'ołówek') });
    },
    function () { // T05 兩條紙條合共長度
      var a = H.ri(6, 14), b = H.ri(5, 12), tot = a + b;
      return H.mkQ(1, 'Czerwony pasek papieru ma ' + a + ' cm długości, a żółty pasek ma ' + b + ' cm długości. Ile cm mają razem po połączeniu (bez nakładania się)?',
        tot + ' cm', [Math.abs(a - b) + ' cm', (tot + 1) + ' cm', (tot - 1) + ' cm'],
        a + ' + ' + b + ' = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T06 兩條絲帶相差長度
      var a = H.ri(14, 25), b = H.ri(6, 12), diff = a - b;
      return H.mkQ(1, 'Wstążka A ma ' + a + ' cm długości, a wstążka B ma ' + b + ' cm długości. O ile centymetrów wstążka A jest dłuższa od wstążki B?',
        diff + ' cm', [(a + b) + ' cm', (diff + 1) + ' cm', (diff - 1) + ' cm'],
        a + ' − ' + b + ' = ' + diff + ' cm.', { mode: 'fill' });
    },
    function () { // T07 剪去一段後剩餘長度
      var a = H.ri(15, 28), cut = H.ri(6, 12), rem = a - cut;
      return H.mkQ(1, 'Wstążka miała na początku ' + a + ' cm długości. Po odcięciu ' + cut + ' cm ile cm zostało?',
        rem + ' cm', [(a + cut) + ' cm', cut + ' cm', (rem + 2) + ' cm'],
        a + ' − ' + cut + ' = ' + rem + ' cm。', { mode: 'fill' });
    },
    function () { // T08 正確用直尺量度方法
      return H.mkQ(1, 'Do czego najlepiej przyłożyć jeden koniec ołówka podczas mierzenia go linijką, aby od razu odczytać długość?',
        'Do kreski „0” (trzymając linijkę prosto przy ołówku)',
        ['Do kreski „1” i bezpośrednio odczytać liczbę na prawym końcu', 'Położyć linijkę ukośnie', 'Do samej krawędzi linijki bez podziałki'],
        'Zazwyczaj podczas mierzenia przykładamy jeden koniec przedmiotu do kreski „0” i układamy linijkę prosto!', { mode: 'mc' });
    },
    function () { // T09 直接比較三枝筆長短
      return H.mkQ(1, 'Czerwony długopis ma 12 cm, niebieski 9 cm, a zielony 15 cm. Który długopis jest najdłuższy, a który najkrótszy?',
        'Zielony jest najdłuższy, niebieski jest najkrótszy', ['Zielony jest najdłuższy, czerwony jest najkrótszy', 'Czerwony jest najdłuższy, niebieski jest najkrótszy', 'Niebieski jest najdłuższy, zielony jest najkrótszy'],
        '15 cm ＞ 12 cm ＞ 9 cm。', { mode: 'mc' });
    },
    function () { // T10 永距（步距／拃）與標準單位概念
      return H.mkQ(1, 'Janek zmierzył biurko „piędzią” (rozstawem dłoni) i wyszło 5 piędzi, a tata zmierzył to samo biurko swoją dłonią i wyszło 3 piędzi. Dlaczego wyniki są różne?',
        'Ponieważ dłonie różnych osób mają różną wielkość — potrzebna jest jednolita, standardowa jednostka miary (np. centymetr)',
        ['Ponieważ biurko się skurczyło', 'Ponieważ tata źle policzył', 'Ponieważ Janek źle zmierzył'],
        'Własne jednostki miary różnią się u każdego człowieka, dlatego trzeba używać standardowych jednostek, takich jak „centymetr (cm)”!', { mode: 'mc' });
    },
    function () { // T11 用萬字夾（每個 3 cm）量度物件
      var n = H.ri(3, 6), tot = n * 3;
      return H.mkQ(1, 'Każdy spinacz biurowy ma długość 3 cm. Ułożone w rzędzie ' + n + ' szt. spinaczy ma dokładnie taką samą długość jak szczoteczka do zębów. Ile cm długości ma ta szczoteczka?',
        tot + ' cm', [n + ' cm', (n + 3) + ' cm', (tot + 3) + ' cm'],
        n + ' razy po 3 cm = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T12 估計文具長度（選擇合理數值）
      return H.mkQ(1, 'Około ile centymetrów długości ma zwykła mała gumka do mazania?',
        '4 centymetry', ['40 centymetrów', '100 centymetrów', '0 centymetrów'],
        'Zwykła gumka do mazania ma około 3 do 5 centymetrów długości.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 斷尺量度！（物件由 2 cm 開始量！附 SVG）
      var start = H.pick([2, 3]), len = H.ri(3, 5), end = start + len;
      return H.mkQ(2, 'Spójrz na rysunek — ta linijka ma ułamany lewy koniec! Gumka zaczyna się na „ ' + start + ' cm”, a jej prawy koniec wskazuje „ ' + end + ' cm”. Jaka jest rzeczywista długość gumki w cm?',
        len + ' cm', [end + ' cm', (end + start) + ' cm', (len + 1) + ' cm'],
        'Przy mierzeniu ułamaną linijką zawsze odejmuj „koniec minus początek”: ' + end + ' − ' + start + ' = ' + len + ' cm (nie odczytuj po prostu liczby na prawym końcu ' + end + ' cm!)。',
        { mode: 'fill', svg: H.SVG1.rulerCm(start, len, 'gumka'), trap: 'Błędny odczyt skali końcowej przy mierzeniu ułamaną linijką' });
    },
    function () { // T14 [陷阱] 從「1 cm」開始量也必須減 1！（附 SVG）
      var len = H.ri(4, 6), end = 1 + len;
      return H.mkQ(2, 'Spójrz na rysunek. Kacper przyłożył kreskę „1 cm” na linijce do lewego końca ołówka, a prawy koniec zatrzymał się na „ ' + end + ' cm”. Jaka jest rzeczywista długość tego ołówka w cm?',
        len + ' cm', [end + ' cm', (end + 1) + ' cm', (len - 1) + ' cm'],
        'Mierzono od 1 cm, a nie od 0! Rzeczywista długość = ' + end + ' − 1 = ' + len + ' cm!',
        { mode: 'fill', svg: H.SVG1.rulerCm(1, len, 'ołówek'), trap: 'Zapomnienie o odjęciu 1 przy mierzeniu od 1 cm' });
    },
    function () { // T15 [陷阱] 彎曲繩子 vs 拉直繩子比較長短
      return H.mkQ(2, 'Oba sznurki mają końce wyrównane na 0 cm i 8 cm, ale sznurek A jest „wyprostowany”, a sznurek B jest „pofalowany”. Który sznurek jest w rzeczywistości dłuższy?',
        'Sznurek B (pofalowany) jest dłuższy', ['Oba są tej samej długości', 'Sznurek A (wyprostowany) jest dłuższy', 'Nie można tego stwierdzić'],
        'Gdyby pofalowany sznurek B wyprostować, na pewno miałby ponad 8 cm, więc sznurek B jest w rzeczywistości dłuższy!',
        { mode: 'mc', trap: 'Sznurek o wyrównanych końcach, który jest pofalowany, jest dłuższy' });
    },
    function () { // T16 [陷阱] 兩點之間直線距離最短
      return H.mkQ(2, 'Ze szkoły do parku prowadzą 3 drogi: droga A jest prosta, a drogi B i C są kręte. Która droga jest najkrótsza?',
        'Droga A (prosta droga)', ['Droga B', 'Droga C', 'Wszystkie trzy są równie krótkie'],
        'Najkrótsza odległość między dwoma punktami to „linia prosta”!',
        { mode: 'mc', trap: 'Najkrótsza odległość — linia prosta' });
    },
    function () { // T17 [陷阱] 逆向比較長短（「紅繩比藍繩短 4 cm，知紅繩求藍繩」）
      var a = H.ri(9, 15), diff = H.ri(4, 7), b = a + diff;
      return H.mkQ(2, 'Czerwony sznurek ma długość ' + a + ' cm i jest „krótszy” od niebieskiego sznurka o ' + diff + ' cm. Jaką długość w cm ma niebieski sznurek?',
        b + ' cm', [(a - diff) + ' cm', (b + 1) + ' cm', (a + 1) + ' cm'],
        'Skoro czerwony jest krótszy, to niebieski jest dłuższy: ' + a + ' + ' + diff + ' = ' + b + ' cm (widząc słowo „krótszy”, nie odejmuj!).',
        { mode: 'fill', trap: 'Odwrotne porównanie: słowo „krótszy” oznacza dodawanie' });
    },
    function () { // T18 [陷阱] 三物傳遞比較長短
      return H.mkQ(2, 'Ołówek jest dłuższy od gumki, a linijka jest dłuższa od ołówka. Który z tych trzech przyborów jest 【najkrótszy】?',
        'gumka', ['ołówek', 'linijka', 'Są tej samej długości'],
        'Linijka > ołówek > gumka, więc gumka jest najkrótsza.',
        { mode: 'mc', trap: 'Porównanie trzech przedmiotów z pytaniem o najkrótszy' });
    },
    function () { // T19 [高階] 斷尺兩件物品長度比較（應用題）
      var lenA = 6, lenB = 4, diff = lenA - lenB;
      return H.mkQ(3, '(Zadanie tekstowe) Spinacz mierzono od 2 cm do 6 cm, a kredkę od 3 cm do 9 cm. O ile cm kredka jest dłuższa od spinacza?',
        diff + ' cm', ['3 cm', '5 cm', '1 cm'],
        'Spinacz ma długość 6 - 2 = 4 cm; kredka ma długość 9 - 3 = 6 cm; kredka jest dłuższa o 6 - 4 = 2 cm!',
        { mode: 'word', trap: 'Pomiar od różnych liczb na linijce: najpierw odejmij, potem porównaj' });
    },
    function () { // T20 [高階] 繩子對摺後量長還原原長
      var half = H.ri(7, 12), full = half + half;
      return H.mkQ(3, '(Zadanie na myślenie) Wstążkę złożono na pół na dwie równe części, a następnie zmierzono linijką — długość wyniosła ' + half + ' cm. Ile centymetrów miała ta wstążka przed złożeniem?',
        full + ' cm', [half + ' cm', (half + 2) + ' cm', (half - 2) + ' cm'],
        'Po złożeniu na pół każda połowa ma ' + half + ' cm, więc pierwotna długość = ' + half + ' + ' + half + ' = ' + full + ' cm!',
        { mode: 'word', trap: 'Złożona wstążka: długość początkowa jest dwa razy większa' });
    }
  ];

  // =========================================================================
  // 09. MATH-P1-09-COINS：香港貨幣（硬幣辨識、兌換與付款，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-09-COINS'] = [
    function () { // T01 1 元 ＝ 10 角
      return H.mkQ(1, 'Na ile monet „1 jiao” (10 centów) można wymienić 1 monetę „1 dolar”?',
        '10 liczb', ['2 monety', '5 liczb', '100 monet'],
        '1 dolar = 10 jiao, więc można ją wymienić na 10 monet 1 jiao.', { mode: 'fill' });
    },
    function () { // T02 1 元換 5 角（2 個）與換 2 角（5 個）
      var is5 = H.ri(0, 1) === 1;
      return H.mkQ(1, '1 monetę „1 dolar” można wymienić dokładnie na ile monet „ ' + (is5 ? '5 jiao' : '2 jiao') + '”?',
        is5 ? '2 monety' : '5 liczb', is5 ? ['5 liczb', '10 liczb', '1 moneta'] : ['2 monety', '10 liczb', '4 liczby'],
        is5 ? '5 jiao + 5 jiao = 10 jiao = 1 dolar (2 monety).' : '5 monet po 2 jiao = 10 jiao = 1 dolar.', { mode: 'fill' });
    },
    function () { // T03 辨認香港硬幣外形特徵（波浪邊＝2 元！）
      return H.mkQ(1, 'Która z monet obiegowych w Hongkongu ma wyjątkowy „falisty brzeg (dwunastokątny falisty brzeg)”?',
        '2 dolary', ['1 zł', '5 dolarów', '10 zł'],
        'Moneta 2-dolarowa w Hongkongu (oraz moneta 2 jiao, czyli 20-centowa) ma falisty brzeg, aby łatwo ją odróżnić!', { mode: 'mc' });
    },
    function () { // T04 辨認金銀雙色硬幣（10 元！）
      return H.mkQ(1, 'Która moneta w Hongkongu jest „monetą dwukolorową” ze srebrnym pierścieniem i złotym środkiem oraz ma największy nominał?',
        '10 zł', ['5 dolarów', '2 dolary', '1 zł'],
        'Moneta 10-dolarowa to dwukolorowa złoto-srebrna moneta o największym nominale w Hongkongu.', { mode: 'mc' });
    },
    function () { // T05 10 元硬幣兌換 2 元或 5 元
      var is5 = H.ri(0, 1) === 1;
      return H.mkQ(1, '1 monetę „10 dolarów” można wymienić na ile monet „ ' + (is5 ? '5 dolarów' : '2 dolary') + '”?',
        is5 ? '2 monety' : '5 liczb', is5 ? ['5 liczb', '10 liczb', '4 liczby'] : ['2 monety', '10 liczb', '4 liczby'],
        is5 ? '5 + 5 = 10 dolarów, czyli 2 monety.' : '5 monet po 2 dolary = 10 dolarów, czyli 5 monet.', { mode: 'fill' });
    },
    function () { // T06 數元硬幣總值（5 元、2 元、1 元）
      var n5 = H.ri(1, 2), n2 = H.ri(1, 3), n1 = H.ri(1, 3), tot = n5 * 5 + n2 * 2 + n1;
      return H.mkQ(1, 'W skarbonce są monety: ' + n5 + ' po 5 dolarów, ' + n2 + ' po 2 dolary oraz ' + n1 + ' po 1 dolarze. Ile to razem dolarów?',
        tot + ' zł', [(n5 + n2 + n1) + ' zł', (tot + 2) + ' zł', (tot - 1) + ' zł'],
        (n5 * 5) + ' + ' + (n2 * 2) + ' + ' + n1 + ' = ' + tot + ' zł.', { mode: 'fill' });
    },
    function () { // T07 數角硬幣總值（5 角、2 角、1 角）
      var totC = 5 + 2 + 1;
      return H.mkQ(1, 'Na stole leżą: 1 moneta 5 jiao, 1 moneta 2 jiao i 1 moneta 1 jiao. Ile to razem jiao?',
        totC + ' jiao', ['3 jiao', '10 jiao', '7 jiao'],
        '5 + 2 + 1 = 8 jiao.', { mode: 'fill' });
    },
    function () { // T08 付 10 元買文具找回
      var p = H.ri(3, 8), change = 10 - p;
      return H.mkQ(1, 'Gumka kosztuje ' + p + ' dol. Janek zapłacił 1 monetą 10-dolarową. Ile dolarów reszty powinien dostać?',
        change + ' zł', [p + ' zł', (change + 1) + ' zł', (10 + p) + ' zł'],
        '10 − ' + p + ' = ' + change + ' zł.', { mode: 'fill' });
    },
    function () { // T09 買兩樣小食合計（元）
      var p1 = H.ri(4, 9), p2 = H.ri(3, 8), tot = p1 + p2;
      return H.mkQ(1, 'Bułka kosztuje ' + p1 + ' dol., a kartonik mleka kosztuje ' + p2 + ' dol. Ile dolarów trzeba zapłacić razem?',
        tot + ' zł', [Math.abs(p1 - p2) + ' zł', (tot + 1) + ' zł', (tot - 1) + ' zł'],
        p1 + ' + ' + p2 + ' = ' + tot + ' zł.', { mode: 'fill' });
    },
    function () { // T10 認識香港沒有「3 元」或「5 仙」硬幣
      return H.mkQ(1, 'Którego z poniższych nominałów monet 【nie ma】 w Hongkongu?',
        '3 dolary', ['2 dolary', '5 jiao', '2 jiao'],
        'Monety w Hongkongu to: 1 jiao, 2 jiao, 5 jiao, 1 dolar, 2 dolary, 5 dolarów, 10 dolarów — nie ma monety 3 dolary.', { mode: 'mc' });
    },
    function () { // T11 幾元幾角合併（如 1 個 2 元 ＋ 1 個 5 角）
      var d = H.pick([2, 5, 10]), c = H.pick([2, 5]);
      return H.mkQ(1, '1 moneta ' + d + ' dol. i 1 moneta ' + c + ' jiao — ile to razem?',
        d + ' dol. ' + c + ' jiao', [(d + c) + ' zł', (d + c) + ' jiao', c + ' dol. ' + d + ' jiao'],
        'Dolary i jiao czytamy i zapisujemy osobno, razem ' + d + ' dol. ' + c + ' jiao (nie dodawaj ' + d + ' + ' + c + ' bezpośrednio!).', { mode: 'mc' });
    },
    function () { // T12 2 個 5 元換 1 個 10 元
      var n = H.pick([4, 6]);
      return H.mkQ(1, n + ' szt. monet „5 dolarów” to razem ile dolarów?',
        (n * 5) + ' zł', [(n + 5) + ' zł', (n * 2) + ' zł', (n * 10) + ' zł'],
        n + ' razy po 5 = ' + (n * 5) + ' zł.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 硬幣「個數多」不代表「錢多」！（4 個 1 角 vs 1 個 1 元！）
      return H.mkQ(2, 'Janek ma „5 monet 1 jiao”, a Zosia ma „1 monetę 1 dolar”. Kto ma więcej pieniędzy? O ile więcej jiao?',
        'Zosia ma więcej o 5 jiao', ['Janek ma więcej, ponieważ ma 5 monet', 'Oboje mają tyle samo', 'Zosia ma więcej o 1 jiao'],
        'Janek ma 5 jiao, a Zosia ma 1 dolar = 10 jiao. Zosia ma więcej od Janka o 10 - 5 = 5 jiao (nie wolno liczyć tylko liczby monet!).',
        { mode: 'mc', trap: 'Błędna ocena kwoty na podstawie liczby monet' });
    },
    function () { // T14 [陷阱] 3 個 5 角合共 ＝ 1 元 5 角（滿 10 角進 1 元！）
      return H.mkQ(2, 'Ile dolarów i ile jiao to razem 3 monety „5 jiao”?',
        '1 dolar 5 jiao', ['15 dolarów', '3 dolary 5 jiao', '8 jiao'],
        '5 jiao + 5 jiao + 5 jiao = 15 jiao = 1 dolar 5 jiao!',
        { mode: 'mc', trap: '15 jiao zamieniamy na 1 dolar 5 jiao' });
    },
    function () { // T15 [陷阱] 付 1 元買 6 角糖，應找回多少角？
      var c = H.pick([3, 4, 6, 7, 8]), ch = 10 - c;
      return H.mkQ(2, 'Cukierek kosztuje ' + c + ' jiao. Maja zapłaciła 1 monetą „1 dolar”. Ile jiao reszty powinna dostać?',
        ch + ' jiao', [(c - 1) + ' jiao', '1 dolar ' + c + ' jiao', (10 + c) + ' jiao'],
        'Zamień 1 dolara na 10 jiao: 10 jiao - ' + c + ' jiao = ' + ch + ' jiao!',
        { mode: 'fill', trap: 'Odejmowanie jiao od dolara: zamień 1 dolara na 10 jiao' });
    },
    function () { // T16 [陷阱] 付 2 個 5 元（共 10 元）買物找回
      var p = H.ri(6, 9), ch = 10 - p;
      return H.mkQ(2, 'Zeszyt kosztuje ' + p + ' dol. Kacper zapłacił 【2 monetami 5-dolarowymi】. Ile dolarów reszty powinien dostać?',
        ch + ' zł', [(p - 5) + ' zł', (ch + 5) + ' zł', p + ' zł'],
        '2 monety po 5 dolarów = 10 dolarów; reszta: 10 - ' + p + ' = ' + ch + ' zł.',
        { mode: 'fill', trap: 'Kilka monet: najpierw oblicz całą zapłaconą kwotę' });
    },
    function () { // T17 [陷阱] 剛好湊出 8 元（最少需要幾個硬幣？5＋2＋1 ＝ 3 個！）
      return H.mkQ(2, 'Ile 【najmniej】 monet Hongkongu potrzeba, aby odliczyć dokładnie „8 dolarów”?',
        '3 monety (po jednej: 5 dolarów, 2 dolary, 1 dolar)', ['4 monety (4 monety po 2 dolary)', '8 monet (8 monet po 1 dolarze)', '2 monety (5 dolarów i 3 dolary)'],
        'W Hongkongu nie ma monety 3 dolary, więc najmniej to 5 dol. + 2 dol. + 1 dol. = 3 monety!',
        { mode: 'mc', trap: 'Najmniejsza liczba monet (brak monety 3 dolary)' });
    },
    function () { // T18 [陷阱] 夠不夠錢買兩件文具？還差幾元？
      var have = 15, p1 = 9, p2 = 8, need = p1 + p2 - have;
      return H.mkQ(2, 'Filip ma 15 dolarów i chce kupić długopis za ' + p1 + ' dol. oraz pudełko gumek za ' + p2 + ' dol. Czy ma wystarczająco pieniędzy? Ilu dolarów mu brakuje?',
        'Nie wystarczy, brakuje ' + need + ' zł', ['Wystarczy, zostanie ' + need + ' zł', 'Nie wystarczy, brakuje 3 dol.', 'Akurat wystarczy'],
        '9 + 8 = 17 dolarów > 15 dolarów, brakuje 17 - 15 = ' + need + ' zł.',
        { mode: 'mc', trap: 'Suma dwóch cen i porównanie z posiadaną kwotą' });
    },
    function () { // T19 [高階] 用 1 個 5 元、2 個 2 元、1 個 1 元湊出不同付法
      return H.mkQ(3, '(Zadanie na myślenie) W portfelu jest 1 moneta 5-dolarowa, 3 monety 2-dolarowe i 4 monety 1-dolarowe. Aby zapłacić dokładnie „7 dolarów” bez reszty, który sposób zapłaty jest 【niepoprawny】?',
        '1 moneta 5 dol. + 2 monety 2 dol.',
        ['1 moneta 5 dol. + 1 moneta 2 dol.', '3 monety 2 dol. + 1 moneta 1 dol.', '1 moneta 5 dol. + 2 monety 1 dol.'],
        '1 moneta 5 dol. + 2 monety 2 dol. = 9 dolarów (nie 7 dolarów!), pozostałe trzy sposoby dają dokładnie 7 dolarów!',
        { mode: 'mc', trap: 'Różne kombinacje monet dające tę samą kwotę' });
    },
    function () { // T20 [高階] 買 2 件相同 4 元物品付 10 元找回（應用題）
      var p = 4, paid = 10, change = paid - p - p;
      return H.mkQ(3, '(Zadanie tekstowe) Jeden szaszłyk z kulek rybnych kosztuje ' + p + ' dol. Zosia kupiła 2 szaszłyki i zapłaciła 1 monetą 10-dolarową. Ile dolarów reszty powinna dostać?',
        change + ' zł', ['6 dolarów', '8 dolarów', '4 dolary'],
        '2 szaszłyki kosztują razem 4 + 4 = 8 dolarów; reszta: 10 - 8 = ' + change + ' zł.',
        { mode: 'word', trap: 'Zakup dwóch takich samych rzeczy i obliczenie reszty' });
    }
  ];

  // =========================================================================
  // 10. MATH-P1-10-CLOCK：幾時正與幾時半（20 種題型，附鐘面 SVG！）
  // =========================================================================
  B.P1['MATH-P1-10-CLOCK'] = [
    function () { // T01 讀「幾時正」（附鐘面 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Spójrz na tarczę zegara na rysunku. Która jest godzina?',
        h + ' :00', [h + ' :30', '12:00', (h === 11 ? 10 : h + 1) + ' :00'],
        'Długa wskazówka (minutowa) wskazuje 12, a krótka wskazówka (godzinowa) wskazuje ' + h + ', więc jest godzina ' + h + ' :00.',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, false) });
    },
    function () { // T02 讀「幾時半」（附鐘面 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Spójrz na tarczę zegara na rysunku. Która jest godzina?',
        h + ' :30', [h + ' :00', (h + 1) + ' :30', '6:00'],
        'Długa wskazówka wskazuje 6, a krótka znajduje się dokładnie między liczbami ' + h + ' i ' + (h + 1) + ' , więc jest godzina ' + h + ' :30!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true) });
    },
    function () { // T03 認識時針與分針（短針 vs 長針）
      return H.mkQ(1, 'Jak na tradycyjnym zegarze wskazówkowym nazywają się kolejno „krótsza” i „dłuższa” wskazówka?',
        'Krótsza to wskazówka godzinowa, a dłuższa to wskazówka minutowa', ['Krótsza to wskazówka minutowa, a dłuższa to wskazówka godzinowa', 'Obie nazywają się wskazówkami godzinowymi', 'Krótsza to wskazówka sekundowa, a dłuższa to wskazówka godzinowa'],
        'Zapamiętaj zasadę: „Krótka i grubsza to godzinowa, długa i cieńsza to minutowa”.', { mode: 'mc' });
    },
    function () { // T04 幾時正時分針指著哪個數字
      return H.mkQ(1, 'Którą liczbę zawsze wskazuje wskazówka minutowa, gdy na zegarze jest „pełna godzina”?',
        '12', ['6', '3', '9'],
        'O pełnej godzinie wskazówka minutowa zawsze wskazuje 12 na samej górze tarczy.', { mode: 'fill' });
    },
    function () { // T05 幾時半時分針指著哪個數字
      return H.mkQ(1, 'Którą liczbę zawsze wskazuje wskazówka minutowa, gdy na zegarze jest połowa godziny (np. 3:30)?',
        '6', ['12', '3', '9'],
        'W połowie godziny wskazówka minutowa przechodzi dokładnie pół obrotu i wskazuje 6 na samym dole tarczy.', { mode: 'fill' });
    },
    function () { // T06 12 時正兩針完全重合！（附 SVG）
      return H.mkQ(1, 'Spójrz na rysunek: wskazówka godzinowa i minutowa całkowicie się pokrywają i obie wskazują „12”. Która jest godzina?',
        '12:00', ['12:30', '6:00', '1:00'],
        'Gdy wskazówka godzinowa i minutowa wskazują razem 12, jest godzina 12:00!',
        { mode: 'mc', svg: H.SVG1.clockHalf(12, false) });
    },
    function () { // T07 6 時正兩針成一直線（附 SVG）
      return H.mkQ(1, 'Spójrz na rysunek: wskazówka minutowa wskazuje 12, godzinowa 6, a obie tworzą linię pionową. Która jest godzina?',
        '6:00', ['12:30', '6:30', '12:00'],
        'Wskazówka minutowa na 12 oznacza pełną godzinę, a godzinowa wskazuje 6, więc jest 6:00.',
        { mode: 'mc', svg: H.SVG1.clockHalf(6, false) });
    },
    function () { // T08 過 1 小時後是幾時（整點）
      var h = H.ri(2, 10);
      return H.mkQ(1, 'Jest godzina ' + h + ' :00. Która będzie godzina za 1 godzinę?',
        (h + 1) + ' :00', [h + ' :30', (h + 2) + ' :00', (h - 1) + ' :00'],
        h + ' + 1 = ' + (h + 1) + ' :00.', { mode: 'mc' });
    },
    function () { // T09 過 2 小時後是幾時（半點）
      var h = H.ri(1, 9);
      return H.mkQ(1, 'Czas na bajkę zaczyna się o ' + h + ' :30, a kończy 2 godziny później. O której godzinie się kończy?',
        (h + 2) + ' :30', [(h + 2) + ' :00', (h + 1) + ' :30', (h + 3) + ' :30'],
        'Po 2 godzinach wskazówka minutowa się nie zmienia, a do godzinowej dodajemy 2: ' + (h + 2) + ' :30.', { mode: 'mc' });
    },
    function () { // T10 整點經過幾小時（如 3 時正至 6 時正）
      var h1 = H.ri(2, 6), dur = H.ri(2, 4), h2 = h1 + dur;
      return H.mkQ(1, 'Biblioteka jest otwarta od ' + h1 + ' :00 do ' + h2 + ' :00. Przez ile godzin jest otwarta?',
        dur + ' godz.', [(dur + 1) + ' godz.', (dur - 1) + ' godz.', h2 + ' godz.'],
        h2 + ' − ' + h1 + ' = ' + dur + ' godz.', { mode: 'fill' });
    },
    function () { // T11 過半小時由整點變半點
      var h = H.ri(2, 10);
      return H.mkQ(1, 'Jest godzina ' + h + ' :00. Która będzie godzina za „pół godziny”?',
        h + ' :30', [(h + 1) + ' :00', (h + 1) + ' :30', (h - 1) + ' :30'],
        h + ' :00 plus pół godziny to ' + h + ' :30.', { mode: 'mc' });
    },
    function () { // T12 讀鐘面作息配對（早上 8 時正上學，附 SVG）
      return H.mkQ(1, 'Rysunek pokazuje godzinę, o której Janek przyszedł rano punktualnie do szkoły na lekcje. Która to godzina?',
        '8:00', ['8:30', '12:00', '9:00'],
        'Wskazówka minutowa wskazuje 12, a godzinowa 8, więc jest 8:00.',
        { mode: 'mc', svg: H.SVG1.clockHalf(8, false) });
    },
    function () { // T13 [陷阱] 幾時半時針在兩數中間——讀「較小」那個數！（附 SVG）
      var h = H.ri(4, 10);
      return H.mkQ(2, 'Spójrz na rysunek: krótka wskazówka znajduje się dokładnie pomiędzy „ ' + h + '” i „ ' + (h + 1) + '”, a długa wskazuje 6. Która jest godzina? (Uważaj, żeby nie odczytać ' + (h + 1) + ' :30!)',
        h + ' :30', [(h + 1) + ' :30', h + ' :00', (h + 1) + ' :00'],
        'Wskazówka godzinowa właśnie minęła ' + h + ' i jeszcze nie doszła do ' + (h + 1) + ', więc należy odczytać liczbę, którą właśnie minęła — ' + h + ' :30!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true), trap: 'Odczytanie większej liczby przy połówce godziny' });
    },
    function () { // T14 [陷阱] 12 時半的鐘面！（短針在 12 和 1 中間，易錯讀成 1 時半！附 SVG）
      return H.mkQ(2, 'Spójrz na rysunek: krótka wskazówka jest między „12” a „1”, a długa wskazuje 6. Która jest godzina? (Bardzo częsta pułapka!)',
        '12:30', ['1:30', '6:00', '12:00'],
        'Wskazówka godzinowa właśnie minęła 12, a nie doszła do 1, więc jest „12:30” (nie odczytuj 1:30 tylko dlatego, że 1 jest mniejsze!).',
        { mode: 'mc', svg: H.SVG1.clockHalf(12, true), trap: 'Pomylenie 12:30 z 1:30' });
    },
    function () { // T15 [陷阱] 幾時半再過半小時 ＝ 下一個「幾時正」！
      var h = H.ri(3, 10);
      return H.mkQ(2, 'Jest godzina ' + h + ' :30. Która będzie godzina za „pół godziny”?',
        (h + 1) + ' :00', [h + ' :00', (h + 1) + ' :30', (h + 2) + ' :00'],
        'Pół godziny + pół godziny = 1 godzina, wskazówka minutowa przechodzi z 6 na 12 i daje pełną godzinę: ' + (h + 1) + ' :00!',
        { mode: 'mc', trap: 'Dodanie pół godziny do połówki daje następną pełną godzinę' });
    },
    function () { // T16 [陷阱] 6 時半兩針都在 6 附近（時針已過 6！附 SVG）
      return H.mkQ(2, 'Spójrz na tarczę zegara: długa wskazówka wskazuje 6, a krótka jest między 6 a 7. Która jest godzina?',
        '6:30', ['7:30', '6:00', '12:30'],
        'Wskazówka godzinowa właśnie minęła 6, a minutowa wskazuje 6, więc jest 6:30.',
        { mode: 'mc', svg: H.SVG1.clockHalf(6, true), trap: 'Pomylenie 6:30 z 6:00' });
    },
    function () { // T17 [陷阱] 倒推 1 小時前（如 1 時正的 1 小時前 ＝ 12 時正！）
      return H.mkQ(2, 'Jest teraz „1:00”. Która godzina była【1 godzinę temu】?',
        '12:00', ['0:00', '2:00', '11:00'],
        'Na tarczy zegara przed 1 jest 12, więc 1 godzinę temu była 12:00!',
        { mode: 'mc', trap: 'Godzina przed 1:00 przechodzi przez 12 na tarczy' });
    },
    function () { // T18 [陷阱] 誰最快到達（用時越少越快／越早到越快）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' i ' + p[1] + ' wyruszają jednocześnie do parku o 2:00, ' + p[0] + ' dociera o 2:30, a ' + p[1] + ' dociera o 3:00. Kto idzie szybciej?',
        p[0] + ' idzie szybciej', [p[1] + ' idzie szybciej', 'Oboje idą tak samo szybko', 'Nie można porównać'],
        p[0] + ' potrzebuje tylko pół godziny na dotarcie, a ' + p[1] + ' potrzebuje 1 godziny — wcześniejsze przybycie / krótszy czas oznacza większą prędkość!',
        { mode: 'mc', trap: 'Wcześniejsze przybycie oznacza większą prędkość' });
    },
    function () { // T19 [高階] 跨 12 時推算（11 時半過 2 小時 ＝ 1 時半！）
      return H.mkQ(3, '(Zadanie tekstowe) Popołudniowe przyjęcie zaczyna się o „11:30” i trwa 2 godziny. O której godzinie się skończy?',
        '1:30', ['13:00', '12:30', '2:30'],
        '11:30 → 12:30 (po 1 godzinie) → 1:30 (po 2 godzinach)!',
        { mode: 'mc', trap: 'Przejście przez 12 na tarczy zegara' });
    },
    function () { // T20 [高階] 鐘面快慢調整（慢了半小時求正確時間，附 SVG）
      var h = H.ri(3, 8);
      return H.mkQ(3, '(Zadanie na myślenie) Zegar na rysunku【spóźnia się o pół godziny】. Jaki powinien być teraz prawidłowy czas?',
        (h + 1) + ' :00', [h + ' :00', (h + 1) + ' :30', (h - 1) + ' :30'],
        'Tarcza pokazuje ' + h + ' :30. Ponieważ zegar spóźnia się o pół godziny, należy przesunąć go do przodu o pół godziny → ' + (h + 1) + ' :00!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true), trap: 'Gdy zegar się spóźnia, prawidłowy czas uzyskujemy, przesuwając wskazówki do przodu' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['pl'];
  B.P1 = B.P1 || {};

  var DOWS = ['niedziela', 'poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota'];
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
      return H.mkQ(1, 'Ile dni ma tydzień?',
        '7 dni', ['5 dni', '6 dni', '10 dni'],
        'Tydzień trwa od niedzieli do soboty i ma łącznie 7 dni.', { mode: 'fill' });
    },
    function () { // T02 一年有多少個月
      return H.mkQ(1, 'Ile miesięcy ma rok?',
        '12 miesięcy', ['10 miesięcy', '7 miesięcy', '14 miesięcy'],
        'Rok trwa od stycznia do grudnia i ma łącznie 12 miesięcy.', { mode: 'fill' });
    },
    function () { // T03 明天是星期幾
      var d = H.ri(0, 6), nxt = (d + 1) % 7;
      var wr = [(d + 2) % 7, (d + 6) % 7, d];
      return H.mkQ(1, 'Dziś jest ' + DOWS[d] + '. Jaki dzień tygodnia będzie jutro?',
        DOWS[nxt], [DOWS[wr[0]], DOWS[wr[1]], DOWS[wr[2]]],
        DOWS[d] + ' — następny dzień to ' + DOWS[nxt] + '。', { mode: 'mc' });
    },
    function () { // T04 昨天是星期幾
      var d = H.ri(0, 6), prev = (d + 6) % 7;
      var wr = [(d + 1) % 7, (d + 5) % 7, d];
      return H.mkQ(1, 'Dziś jest ' + DOWS[d] + '. Jaki dzień tygodnia był wczoraj?',
        DOWS[prev], [DOWS[wr[0]], DOWS[wr[1]], DOWS[wr[2]]],
        DOWS[d] + ' — poprzedni dzień to ' + DOWS[prev] + '。', { mode: 'mc' });
    },
    function () { // T05 星期順序（某日之前／之後）
      var d = H.ri(1, 5), before = (d + 6) % 7, after = (d + 1) % 7;
      return H.mkQ(1, 'Jaki dzień wypada między: ' + DOWS[before] + ' i ' + DOWS[after] + '?',
        DOWS[d], [DOWS[before], DOWS[after], DOWS[(d + 2) % 7]],
        'Kolejność to: ' + DOWS[before] + ', ' + DOWS[d] + ', ' + DOWS[after] + '。', { mode: 'mc' });
    },
    function () { // T06 月份順序（下個月／上個月）
      var m = H.ri(2, 11), askNext = H.ri(0, 1) === 1;
      var ans = askNext ? (m + 1) : (m - 1);
      var w1 = askNext ? (m - 1) : (m + 1);
      var w2 = askNext ? (m === 11 ? 1 : m + 2) : (m === 2 ? 12 : m - 2);
      return H.mkQ(1, m + ' . miesiąc: jaki jest ' + (askNext ? 'następny miesiąc' : 'poprzedni miesiąc') + '?',
        ans + ' . miesiąc', [w1 + ' . miesiąc', w2 + ' . miesiąc', m + ' . miesiąc'],
        m + ' . miesiąc ' + (askNext ? '— po nim jest ' : '— przed nim jest ') + ans + ' . miesiąc.', { mode: 'fill' });
    },
    function () { // T07 認識大月（31 天）
      var bigM = H.pick([1, 3, 5, 7, 8, 10, 12]);
      return H.mkQ(1, bigM + ' . miesiąc jest długim miesiącem. Ile dni ma ten miesiąc?',
        '31 dni', ['30 dni', '28 dni', '29 dni'],
        'Styczeń, marzec, maj, lipiec, sierpień, październik i grudzień to długie miesiące — każdy ma 31 dni.', { mode: 'mc' });
    },
    function () { // T08 認識小月（30 天）
      var smM = H.pick([4, 6, 9, 11]);
      return H.mkQ(1, smM + ' . miesiąc jest krótkim miesiącem. Ile dni ma ten miesiąc?',
        '30 dni', ['31 dni', '28 dni', '29 dni'],
        'Kwiecień, czerwiec, wrzesień i listopad to krótkie miesiące — każdy ma 30 dni.', { mode: 'mc' });
    },
    function () { // T09 [SVG] 讀月曆：1 日是星期幾
      var m = H.ri(3, 11), sd = H.ri(0, 6);
      var wr = pickOtherDows(sd, 3);
      return H.mkQ(1, 'Spójrz na poniższy kalendarz ( ' + m + ' . miesiąc): ' + m + ' . miesiąc, 1. dzień — jaki to dzień tygodnia?',
        DOWS[sd], wr,
        'Znajdź w kalendarzu kolumnę z liczbą „1” i spójrz na górę — to ' + DOWS[sd] + '。',
        { mode: 'mc', svg: H.SVG1.miniCal(m + ' . miesiąc', sd) });
    },
    function () { // T10 [SVG] 讀月曆：指定日期是星期幾
      var m = H.ri(3, 11), sd = H.ri(0, 6), day = H.ri(5, 14);
      var ansDow = (sd + day - 1) % 7;
      var wr = pickOtherDows(ansDow, 3);
      return H.mkQ(1, 'Spójrz na poniższy kalendarz ( ' + m + ' . miesiąc): ' + m + ' . miesiąc, ' + day + ' . dzień — jaki to dzień tygodnia?',
        DOWS[ansDow], wr,
        'Znajdź kolumnę, w której jest ' + day + ' . dzień, a na górze kolumny zobaczysz: ' + DOWS[ansDow] + '。',
        { mode: 'mc', svg: H.SVG1.miniCal(m + ' . miesiąc', sd) });
    },
    function () { // T11 [SVG] 讀月曆：第一個星期 X 是幾日
      var m = H.ri(3, 11), sd = H.ri(0, 6), targetDow = H.ri(0, 6);
      var firstDay = 1 + ((targetDow - sd + 7) % 7);
      return H.mkQ(1, 'Spójrz na poniższy kalendarz ( ' + m + ' . miesiąc): którego dnia miesiąca wypada pierwszy raz ' + DOWS[targetDow] + '?',
        firstDay + ' . dzień', [(firstDay + 7) + ' . dzień', (firstDay + 1) + ' . dzień', (firstDay === 1 ? 2 : firstDay - 1) + ' . dzień'],
        'Spójrz na pierwszą datę od góry w kolumnie ' + DOWS[targetDow] + ' — to ' + firstDay + ' . dzień.',
        { mode: 'fill', svg: H.SVG1.miniCal(m + ' . miesiąc', sd) });
    },
    function () { // T12 兩星期／一星期零幾天共多少天
      var extra = H.ri(1, 5), tot = 7 + extra;
      return H.mkQ(1, 'Wystawa podczas przerw trwa 1 tydzień i jeszcze ' + extra + ' dni. Ile dni trwa łącznie?',
        tot + ' dni', [(extra + 5) + ' dni', (tot + 1) + ' dni', (tot - 1) + ' dni'],
        '1 tydzień = 7 dni, 7 + ' + extra + ' = ' + tot + ' dni.', { mode: 'fill' });
    },
    function () { // T13 [SVG][陷阱] 下星期同一天加 7 天（非加 6 或 10！）
      var m = H.ri(3, 10), sd = H.ri(0, 6), d1 = H.ri(2, 7);
      var dow = (sd + d1 - 1) % 7, d2 = d1 + 7;
      return H.mkQ(2, 'Spójrz na poniższy kalendarz: ' + m + ' . miesiąc, ' + d1 + ' . dzień to ' + DOWS[dow] + ', więc następny ' + DOWS[dow] + ' to ' + m + ' . miesiąc — który to dzień?',
        d2 + ' . dzień', [(d1 + 6) + ' . dzień', (d1 + 8) + ' . dzień', (d1 + 10) + ' . dzień'],
        'Co tydzień dodajemy 7 dni: ' + d1 + ' + 7 = ' + d2 + ' . dzień (nie dodawaj błędnie 6 ani 10!).',
        { mode: 'fill', trap: 'Błędne dodanie 6 lub 10 dni dla następnego tygodnia', svg: H.SVG1.miniCal(m + ' . miesiąc', sd) });
    },
    function () { // T14 [陷阱] 昨天是星期 X，問明天是星期幾（跨過今天！）
      var yest = H.ri(0, 6), today = (yest + 1) % 7, tom = (yest + 2) % 7;
      return H.mkQ(2, '【Wczoraj】to ' + DOWS[yest] + '. Jaki dzień tygodnia będzie【jutro】?',
        DOWS[tom], [DOWS[today], DOWS[(yest + 3) % 7], DOWS[(yest + 6) % 7]],
        'Wczoraj to ' + DOWS[yest] + ' → dziś to ' + DOWS[today] + ' → jutro to ' + DOWS[tom] + ' (nie dodawaj tylko 1 dnia, odpowiadając na dziś!).',
        { mode: 'mc', trap: 'Pominięcie dnia dzisiejszego przy pytaniu o jutro na podstawie wczoraj' });
    },
    function () { // T15 [陷阱] 明天是星期 X，問昨天是星期幾
      var tom = H.ri(0, 6), today = (tom + 6) % 7, yest = (tom + 5) % 7;
      return H.mkQ(2, '【Jutro】to ' + DOWS[tom] + '. Jaki dzień tygodnia był【wczoraj】?',
        DOWS[yest], [DOWS[today], DOWS[(tom + 1) % 7], DOWS[(tom + 4) % 7]],
        'Jutro to ' + DOWS[tom] + ' → dziś to ' + DOWS[today] + ' → wczoraj to ' + DOWS[yest] + ' (trzeba cofnąć się o 2 dni!).',
        { mode: 'mc', trap: 'Cofnięcie tylko o 1 dzień przy pytaniu o wczoraj na podstawie jutra' });
    },
    function () { // T16 [陷阱] 二月天數特別少（平年 28 天／閏年 29 天）
      var isLeap = H.ri(0, 1) === 1;
      return H.mkQ(2, (isLeap ? 'Rok przestępny' : 'Rok zwykły') + ' — ile dni ma w nim luty?',
        (isLeap ? '29 dni' : '28 dni'), [(isLeap ? '28 dni' : '29 dni'), '30 dni', '31 dni'],
        'Luty jest najkrótszym miesiącem: w roku zwykłym ma 28 dni, a w roku przestępnym 29 dni (nigdy nie ma 30 dni!).',
        { mode: 'mc', trap: 'Błędne przekonanie, że luty ma 30 dni, lub mylenie roku zwykłego z przestępnym' });
    },
    function () { // T17 [陷阱] 連續活動日數包含第一天（植樹／頭尾計算）
      var sd = H.ri(1, 3), dur = H.ri(3, 4), endDow = (sd + dur - 1) % 7;
      var name = H.pick(H.NAMES);
      return H.mkQ(2, name + ' Zaczynając od dnia: ' + DOWS[sd] + ' (wliczając ' + DOWS[sd] + '), chodzisz na basen codziennie przez ' + dur + ' dni. Jaki dzień tygodnia wypada ostatniego dnia?',
        DOWS[endDow], [DOWS[(sd + dur) % 7], DOWS[(sd + dur - 2 + 7) % 7], DOWS[(sd + dur + 1) % 7]],
        'Zaczynając od dnia: ' + DOWS[sd] + ' – traktując ten dzień jako 1. dzień i licząc kolejno przez ' + dur + ' dni, ostatni dzień to ' + DOWS[endDow] + ' (uważaj, aby nie dodać od razu ' + dur + '!)。',
        { mode: 'mc', trap: 'Brak wliczenia pierwszego dnia przy liczeniu kolejnych dni' });
    },
    function () { // T18 [陷阱] 跨年月份（12 月的下個月是 1 月；1 月的上個月是 12 月）
      var askDec = H.ri(0, 1) === 1;
      if (askDec) {
        return H.mkQ(2, 'Jaki miesiąc następuje po grudniu (12. miesiącu)?',
          'styczeń (1. miesiąc)', ['13. miesiąc', 'listopad (11. miesiąc)', 'luty (2. miesiąc)'],
          'Rok ma tylko 12 miesięcy, więc po grudniu (12. miesiącu) zaczyna się styczeń (1. miesiąc) nowego roku — nie ma 13. miesiąca!',
          { mode: 'mc', trap: 'Błędna odpowiedź, że po 12. miesiącu jest 13. miesiąc' });
      }
      return H.mkQ(2, 'Jaki miesiąc jest przed styczniem (1. miesiącem)?',
        'grudzień (12. miesiąc)', ['0. miesiąc', 'luty (2. miesiąc)', 'listopad (11. miesiąc)'],
        'Przed styczniem (1. miesiącem) jest grudzień (12. miesiąc) poprzedniego roku — nie ma 0. miesiąca!',
        { mode: 'mc', trap: 'Błędna odpowiedź, że przed 1. miesiącem jest 0. miesiąc' });
    },
    function () { // T19 [高階][SVG] 一個 31 天的月份最多有幾個某星期？
      var m = H.pick([1, 3, 5, 7, 8, 10]), sd = H.ri(0, 6);
      var askFive = H.ri(0, 1) === 1;
      var target = askFive ? sd : (sd + 4) % 7;
      var ans = askFive ? '5 liczb' : '4 liczby';
      return H.mkQ(3, m + ' . miesiąc ma 31 dni, a 1. dzień to ' + DOWS[sd] + ' (patrz rysunek poniżej). Ile razy w całym miesiącu ( ' + m + ' .) wypada ' + DOWS[target] + '?',
        ans, [askFive ? '4 liczby' : '5 liczb', '3 razy', '6 liczb'],
        'Od 1. dnia dodajemy po 7 dni: 1., 8., 15., 22. i 29. dzień to ' + DOWS[sd] + ' (łącznie 5 razy), natomiast ' + DOWS[(sd + 4) % 7] + ' wypada 5., 12., 19. i 26. dnia (łącznie 4 razy).',
        { mode: 'mc', trap: 'Zaawansowane obliczenia w kalendarzu dla całego miesiąca (29./30./31. dzień daje 5. wystąpienie)', svg: H.SVG1.miniCal(m + ' . miesiąc', sd) });
    },
    function () { // T20 [高階] 後天／大前天兩步星期推算
      var d = H.ri(0, 6), k = H.ri(3, 4);
      var today = (d + 5) % 7; // 後天是 d → 今天是 d-2
      var ans = (today + k) % 7;
      var wr = pickOtherDows(ans, 3);
      return H.mkQ(3, 'Pojutrze jest ' + DOWS[d] + '. Jaki dzień tygodnia będzie za ' + k + ' dni od dzisiaj?',
        DOWS[ans], wr,
        'Pojutrze jest ' + DOWS[d] + ' → cofamy się o 2 dni, więc dzisiaj jest ' + DOWS[today] + ', a po dodaniu ' + k + ' dni będzie ' + DOWS[ans] + '!',
        { mode: 'mc', trap: 'Liczenie od pojutrza zamiast wcześniejszego wyznaczenia dnia dzisiejszego' });
    }
  ];

  // =========================================================================
  // 12. MATH-P1-12-SOLIDS：立體圖形（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-12-SOLIDS'] = [
    function () { // T01 [SVG] 辨認角柱
      return H.mkQ(1, 'Jaka bryła jest na rysunku poniżej?',
        'graniastosłup', ['walec', 'ostrosłup', 'kula'],
        'Ma dwie równoległe, jednakowe podstawy i płaskie ściany boczne będące czworokątami — to graniastosłup.',
        { mode: 'mc', svg: H.SVG1.solidFig('prism') });
    },
    function () { // T02 [SVG] 辨認圓柱
      return H.mkQ(1, 'Jaka bryła jest na rysunku poniżej?',
        'walec', ['graniastosłup', 'stożek', 'kula'],
        'Ma dwie okrągłe, jednakowe podstawy na górze i na dole oraz powierzchnię zakrzywioną między nimi — to walec.',
        { mode: 'mc', svg: H.SVG1.solidFig('cylinder') });
    },
    function () { // T03 [SVG] 辨認角錐
      return H.mkQ(1, 'Jaka bryła jest na rysunku poniżej?',
        'ostrosłup', ['graniastosłup', 'stożek', 'walec'],
        'Ma jeden ostry czubek, a wszystkie jego ściany są płaskie (ściany boczne to trójkąty) — to ostrosłup.',
        { mode: 'mc', svg: H.SVG1.solidFig('pyramid') });
    },
    function () { // T04 [SVG] 辨認圓錐
      return H.mkQ(1, 'Jaka bryła jest na rysunku poniżej?',
        'stożek', ['ostrosłup', 'walec', 'kula'],
        'Ma jeden ostry czubek, jedną okrągłą podstawę i zakrzywioną powierzchnię boczną — to stożek.',
        { mode: 'mc', svg: H.SVG1.solidFig('cone') });
    },
    function () { // T05 [SVG] 辨認球體
      return H.mkQ(1, 'Jaka bryła jest na rysunku poniżej?',
        'kula', ['walec', 'stożek', 'graniastosłup'],
        'Cała jej powierzchnia jest gładka i zakrzywiona, nie ma żadnej powierzchni płaskiej ani czubka — to kula.',
        { mode: 'mc', svg: H.SVG1.solidFig('sphere') });
    },
    function () { // T06 生活實物：球體
      var obj = H.pick(['piłka do koszykówki', 'piłeczka do ping-ponga', 'piłka nożna', 'szklana kulka']);
      return H.mkQ(1, '"' + obj + '” ma kształt najbardziej zbliżony do jakiej bryły?',
        'kula', ['walec', 'stożek', 'graniastosłup'],
        obj + ' jest okrągła ze wszystkich stron, więc to kula.', { mode: 'mc' });
    },
    function () { // T07 生活實物：圓柱
      var obj = H.pick(['puszka po napoju', 'rolka papieru toaletowego', 'okrągła tuba po chipsach', 'bateria walcowa']);
      return H.mkQ(1, '"' + obj + '” ma kształt najbardziej zbliżony do jakiej bryły?',
        'walec', ['graniastosłup', 'stożek', 'kula'],
        obj + ' ma na górze i na dole płaskie koła, a pośrodku powierzchnię zakrzywioną, więc to walec.', { mode: 'mc' });
    },
    function () { // T08 生活實物：角柱
      var obj = H.pick(['pudełko chusteczek', 'pudełko po butach', 'kostka Rubika', 'prostopadłościenna cegła']);
      return H.mkQ(1, '"' + obj + '” ma kształt najbardziej zbliżony do jakiej bryły?',
        'graniastosłup', ['walec', 'ostrosłup', 'stożek'],
        obj + ' ma wyłącznie powierzchnie płaskie oraz dwie jednakowe podstawy, więc to graniastosłup.', { mode: 'mc' });
    },
    function () { // T09 生活實物：圓錐
      var obj = H.pick(['wafelek od lodów', 'urodzinowa czapeczka', 'drogowy pachołek', 'stożkowa czapka świąteczna']);
      return H.mkQ(1, '"' + obj + '” ma kształt najbardziej zbliżony do jakiej bryły?',
        'stożek', ['ostrosłup', 'walec', 'kula'],
        obj + ' ma okrągłą podstawę i ostry czubek, więc to stożek.', { mode: 'mc' });
    },
    function () { // T10 最容易向任意方向滾動的立體
      return H.mkQ(1, 'Po lekkim popchnięciu na płaskim stole, która bryła najłatwiej potoczy się w dowolnym kierunku?',
        'kula', ['graniastosłup', 'ostrosłup', 'sześcian'],
        'Cała powierzchnia kuli jest zakrzywiona i nie ma żadnych powierzchni płaskich, dlatego najłatwiej toczy się we wszystkich kierunkach.', { mode: 'mc' });
    },
    function () { // T11 全都是平面的立體
      var pickPrism = H.ri(0, 1) === 1;
      var ans = pickPrism ? 'graniastosłup' : 'ostrosłup';
      return H.mkQ(1, 'Która z poniższych brył składa się wyłącznie z powierzchni płaskich i nie ma żadnej powierzchni zakrzywionej?',
        ans, ['walec', 'stożek', 'kula'],
        ans + ' Wszystkie jego powierzchnie są płaskie; walec, stożek i kula mają powierzchnię zakrzywioną.', { mode: 'mc' });
    },
    function () { // T12 圓柱有多少個平面
      return H.mkQ(1, 'Ile powierzchni płaskich ma jeden walec?',
        '2 monety', ['1 moneta', '0 powierzchni', '3 razy'],
        'Walec ma tylko 2 okrągłe powierzchnie płaskie (górną i dolną) oraz 1 powierzchnię zakrzywioną pośrodku.', { mode: 'fill' });
    },
    function () { // T13 [SVG][陷阱] 圓柱既可疊起又可滾動
      return H.mkQ(2, 'Które zdanie o przedstawionym poniżej walcu jest prawdziwe?',
        'Postawiony na płaskiej podstawie stoi stabilnie i można układać na nim kolejne klocki, a położony na powierzchni zakrzywionej może się toczyć',
        ['W ogóle nie może się toczyć, można go tylko ustawiać jeden na drugim', 'Może się tylko toczyć i w żadnym wypadku nie ustoi stabilnie', 'Ma jeden ostry czubek'],
        'Walec ma 2 powierzchnie płaskie i 1 powierzchnię zakrzywioną: gdy stoi, można go ustawiać w stos, a gdy leży na boku, może się toczyć!',
        { mode: 'mc', trap: 'Przekonanie, że walec może się tylko toczyć albo tylko stać w stosie', svg: H.SVG1.solidFig('cylinder') });
    },
    function () { // T14 [SVG][陷阱] 角錐 vs 圓錐分別
      return H.mkQ(2, 'Zarówno ostrosłup, jak i stożek mają jeden ostry czubek, ale która z tych brył nie ma żadnej powierzchni zakrzywionej?',
        'ostrosłup', ['stożek', 'Żadna z nich nie ma powierzchni zakrzywionej', 'Obie mają powierzchnię zakrzywioną'],
        'Ściany boczne i podstawa ostrosłupa są w całości płaskie, natomiast powierzchnia boczna stożka jest zakrzywiona!',
        { mode: 'mc', trap: 'Mylenie tego, czy ostrosłup i stożek mają powierzchnię zakrzywioną', svg: H.SVG1.solidFig('pyramid') });
    },
    function () { // T15 [SVG][陷阱] 立體斜放／倒轉仍是原來的立體
      var pair = H.pick([
        ['stożek', 'cone', 'Trzymamy wafelek od lodów (stożek) czubkiem w dół'],
        ['walec', 'cylinder', 'Kładziemy puszkę po napoju (walec) poziomo na stole'],
        ['graniastosłup', 'prism', 'Stawiamy pudełko chusteczek (graniastosłup) pionowo']
      ]);
      var others = ['graniastosłup', 'walec', 'stożek', 'kula'].filter(function (x) { return x !== pair[0]; });
      return H.mkQ(2, pair[2] + '. Jaką bryłą jest teraz ten przedmiot?',
        pair[0], others,
        'Zmiana ułożenia nie zmienia kształtu bryły — to nadal ' + pair[0] + '!',
        { mode: 'mc', trap: 'Błędne przekonanie, że zmiana ułożenia bryły zmienia jej rodzaj', svg: H.SVG1.solidFig(pair[1]) });
    },
    function () { // T16 [陷阱] 球體有多少個平面？（0 個！）
      return H.mkQ(2, 'Ile powierzchni płaskich ma jedna kula?',
        '0 powierzchni', ['1 moneta', '2 monety', '4 liczby'],
        'Cała powierzchnia kuli jest zakrzywiona i nie ma żadnej powierzchni płaskiej, więc liczba powierzchni płaskich wynosi 0!',
        { mode: 'mc', trap: 'Błędne uznanie 1 zakrzywionej powierzchni kuli za 1 powierzchnię płaską' });
    },
    function () { // T17 [陷阱] 疊高塔最底層哪一種不能穩穩承托？
      return H.mkQ(2, 'Dzieci chcą zbudować wysoką wieżę z klocków. Która z poniższych brył najmniej nadaje się na sam dół, aby położyć na niej inne klocki?',
        'kula', ['sześcian (graniastosłup)', 'prostopadłościan (graniastosłup)', 'walec ustawiony pionowo'],
        'Kula nie ma powierzchni płaskiej, więc położona na samym dole odtoczy się i nie utrzyma stabilnie klocków ułożonych na górze!',
        { mode: 'mc', trap: 'Nieuwzględnienie, że powierzchnia podpierająca musi być płaska' });
    },
    function () { // T18 [陷阱] 圓柱和圓錐的共同特徵
      return H.mkQ(2, 'Co wspólnego mają „walec” i „stożek”?',
        'Oba mają okrągłą podstawę i powierzchnię zakrzywioną',
        ['Oba mają ostry czubek', 'Oba mają 2 powierzchnie płaskie', 'Oba składają się wyłącznie z powierzchni płaskich'],
        'Zarówno walec, jak i stożek mają powierzchnię zakrzywioną oraz płaską okrągłą podstawę (walec ma 2 okrągłe podstawy bez czubka, a stożek 1 okrągłą podstawę i 1 ostry czubek).',
        { mode: 'mc', trap: 'Mylenie wspólnych cech graniastosłupów/walców i ostrosłupów/stożków' });
    },
    function () { // T19 [高階] 組合模型中點數「有曲面」的立體（過濾干擾項！）
      var nPrism = H.ri(3, 6), nPyr = H.ri(1, 3), nCyl = H.ri(2, 5), nCone = H.ri(1, 4), nSph = H.ri(1, 3);
      var curved = nCyl + nCone + nSph;
      var tot = nPrism + nPyr + curved;
      var name = H.pick(H.NAMES);
      return H.mkQ(3, name + ' używa do budowy zamku: ' + nPrism + ' szt. graniastosłupa, ' + nPyr + ' szt. ostrosłupa, ' + nCyl + ' szt. walca, ' + nCone + ' szt. stożka i ' + nSph + ' szt. kuli. Ile łącznie brył ma powierzchnię zakrzywioną?',
        curved + ' szt.', [tot + ' szt.', (nCyl + nSph) + ' szt.', (nPrism + nPyr) + ' szt.'],
        'Powierzchnię zakrzywioną mają walce, stożki i kule: ' + nCyl + ' + ' + nCone + ' + ' + nSph + ' = ' + curved + ' szt. (graniastosłupy i ostrosłupy mają wyłącznie powierzchnie płaskie, więc ich nie liczymy!).',
        { mode: 'fill', trap: 'Zaawansowana klasyfikacja: pominięcie stożka lub błędne doliczenie graniastosłupów i ostrosłupów' });
    },
    function () { // T20 [高階] 蒙眼摸立體推理（三維特徵配對）
      var riddles = [
        { clue: 'Ma 1 ostry czubek, płaską okrągłą podstawę i zakrzywioną powierzchnię boczną', ans: 'stożek', wr: ['ostrosłup', 'walec', 'kula'] },
        { clue: 'Nie ma czubka, ma 2 jednakowe okrągłe powierzchnie płaskie, a położona na boku toczy się', ans: 'walec', wr: ['stożek', 'graniastosłup', 'kula'] },
        { clue: 'Ma 1 ostry czubek, w dotyku wszystkie jej ściany są płaskie i nie ma żadnej powierzchni zakrzywionej', ans: 'ostrosłup', wr: ['stożek', 'graniastosłup', 'walec'] }
      ];
      var r = H.pick(riddles);
      return H.mkQ(3, 'W tajemniczym pudełku jest pewna bryła. Janek włożył rękę do środka, pomacał ją i powiedział: „ ' + r.clue + '”. Co to za bryła?',
        r.ans, r.wr,
        'Na podstawie wskazówki: „ ' + r.clue + '” można wywnioskować, że to na pewno ' + r.ans + '!',
        { mode: 'mc', trap: 'Zaawansowane wnioskowanie na podstawie wielu cech' });
    }
  ];

  // =========================================================================
  // 13. MATH-P1-13-SHAPES2D：平面圖形（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-13-SHAPES2D'] = [
    function () { // T01 [SVG] 辨認三角形
      return H.mkQ(1, 'Jaka figura płaska jest na rysunku poniżej?',
        'trójkąt', ['czworokąt', 'pięciokąt', 'koło'],
        'Figura jest ograniczona przez 3 proste boki i ma 3 kąty, więc to trójkąt.',
        { mode: 'mc', svg: H.SVG1.shape2D('tri') });
    },
    function () { // T02 [SVG] 辨認四邊形
      return H.mkQ(1, 'Jaka figura płaska jest na rysunku poniżej?',
        'czworokąt', ['trójkąt', 'pięciokąt', 'sześciokąt'],
        'Figura jest ograniczona przez 4 proste boki, więc to czworokąt.',
        { mode: 'mc', svg: H.SVG1.shape2D('quad') });
    },
    function () { // T03 [SVG] 辨認五邊形
      return H.mkQ(1, 'Policz proste boki. Jaka figura płaska jest na rysunku poniżej?',
        'pięciokąt', ['czworokąt', 'sześciokąt', 'trójkąt'],
        'Po policzeniu jest 5 prostych boków, więc to pięciokąt.',
        { mode: 'mc', svg: H.SVG1.shape2D('pent') });
    },
    function () { // T04 [SVG] 辨認六邊形
      return H.mkQ(1, 'Policz proste boki. Jaka figura płaska jest na rysunku poniżej?',
        'sześciokąt', ['pięciokąt', 'czworokąt', 'trójkąt'],
        'Po policzeniu jest 6 prostych boków, więc to sześciokąt.',
        { mode: 'mc', svg: H.SVG1.shape2D('hex') });
    },
    function () { // T05 [SVG] 辨認圓形
      return H.mkQ(1, 'Jaka figura płaska jest na rysunku poniżej?',
        'koło', ['kula', 'trójkąt', 'czworokąt'],
        'To płaskie koło (uwaga: kula to bryła, a figura płaska nazywa się kołem).',
        { mode: 'mc', svg: H.SVG1.shape2D('circle') });
    },
    function () { // T06 多邊形有幾條直邊
      var p = H.pick([['trójkąt', 3], ['czworokąt', 4], ['pięciokąt', 5], ['sześciokąt', 6]]);
      var wr = [3, 4, 5, 6].filter(function (n) { return n !== p[1]; }).map(function (n) { return n + ' (boki)'; });
      return H.mkQ(1, 'Ile prostych boków ma figura: ' + p[0] + '?',
        p[1] + ' (boki)', wr,
        p[0] + ' ma dokładnie tyle prostych boków: ' + p[1] + ' .', { mode: 'fill' });
    },
    function () { // T07 由邊數定形狀名稱
      var p = H.pick([['trójkąt', 3], ['czworokąt', 4], ['pięciokąt', 5], ['sześciokąt', 6]]);
      var wr = ['trójkąt', 'czworokąt', 'pięciokąt', 'sześciokąt'].filter(function (s) { return s !== p[0]; });
      return H.mkQ(1, 'Zamknięta figura płaska jest ograniczona dokładnie przez tyle prostych linii: ' + p[1] + ' . Co to za figura?',
        p[0], wr,
        'ma dokładnie tyle prostych boków: ' + p[1] + ' – zamknięta figura utworzona przez tyle prostych linii to ' + p[0] + '。', { mode: 'mc' });
    },
    function () { // T08 圓形有多少條直邊
      return H.mkQ(1, 'Ile prostych boków ma koło?',
        '0 boków', ['1', '2', '4'],
        'Koło jest ograniczone tylko 1 zamkniętą linią krzywą i nie ma prostych boków (0).', { mode: 'fill' });
    },
    function () { // T09 生活物件平面形狀配對
      var items = [
        ['Powierzchnia karty miejskiej', 'czworokąt', ['trójkąt', 'koło', 'pięciokąt']],
        ['Powierzchnia monety jednozłotowej', 'koło', ['czworokąt', 'trójkąt', 'sześciokąt']],
        ['Powierzchnia ekierki', 'trójkąt', ['czworokąt', 'koło', 'pięciokąt']],
        ['Pojedyncza komórka plastra miodu', 'sześciokąt', ['czworokąt', 'trójkąt', 'koło']]
      ];
      var it = H.pick(items);
      return H.mkQ(1, '"' + it[0] + '” – jaki ma kształt?',
        it[1], it[2],
        it[0] + ' ma kształt: ' + it[1] + '。', { mode: 'mc' });
    },
    function () { // T10 飲管圍多邊形
      var n = H.pick([3, 4, 5, 6]);
      var map = { 3: 'trójkąt', 4: 'czworokąt', 5: 'pięciokąt', 6: 'sześciokąt' };
      var wr = ['trójkąt', 'czworokąt', 'pięciokąt', 'sześciokąt'].filter(function (s) { return s !== map[n]; });
      return H.mkQ(1, 'Jeśli z ' + n + ' prostych słomek ułożysz zamkniętą figurę (łącząc je końcami), jaki kształt powstanie?',
        map[n], wr,
        n + ' szt. prostych słomek to ' + n + ' szt. prostych boków – powstaje: ' + map[n] + '。', { mode: 'mc' });
    },
    function () { // T11 釘板橡筋數頂點（角）
      var p = H.pick([['trójkąt', 3], ['pięciokąt', 5], ['sześciokąt', 6]]);
      var wr = [3, 4, 5, 6].filter(function (x) { return x !== p[1]; }).map(function (x) { return x + ' szt.'; });
      return H.mkQ(1, 'Na geoplanie (tablicy z kołeczkami) ułożono gumką figurę: ' + p[0] + '. Ile ma łącznie kątów?',
        p[1] + ' szt.', wr,
        p[0] + ' Mamy ' + p[1] + ' (liczba boków) oraz ' + p[1] + ' (liczba kątów).', { mode: 'fill' });
    },
    function () { // T12 區分平面圖形與立體圖形
      var ans = H.pick(['pięciokąt', 'sześciokąt', 'trójkąt', 'koło']);
      return H.mkQ(1, 'Która z poniższych figur jest FIGURĄ PŁASKĄ (a nie bryłą)?',
        ans, ['kula', 'walec', 'ostrosłup'],
        ans + ' jest figurą płaską; kula, walec i ostrosłup to bryły.', { mode: 'mc' });
    },
    function () { // T13 [SVG][陷阱] 用立體底面印出平面圖形
      var cases = [
        ['walec', 'cylinder', 'koło', ['trójkąt', 'czworokąt', 'pięciokąt']],
        ['stożek', 'cone', 'koło', ['trójkąt', 'czworokąt', 'sześciokąt']],
        ['Prostopadłościan (graniastosłup czworokątny)', 'prism', 'czworokąt', ['koło', 'trójkąt', 'pięciokąt']]
      ];
      var c = H.pick(cases);
      return H.mkQ(2, 'Jeśli płaską podstawę bryły „ ' + c[0] + '” umoczymy w tuszu i odbijemy na białej kartce, jaką figurę płaską otrzymamy?',
        c[2], c[3],
        c[0] + ' ma podstawę w kształcie figury: ' + c[2] + ', więc odbity kształt to ' + c[2] + '!',
        { mode: 'mc', trap: 'Mylenie nazwy bryły z kształtem jej płaskiej podstawy', svg: H.SVG1.solidFig(c[1]) });
    },
    function () { // T14 [陷阱] 旋轉圖形形狀不變
      return H.mkQ(2, 'Jeśli obrócimy kwadrat ukośnie (rogiem do góry), czy nadal będzie czworokątem?',
        'Tak, to nadal kwadrat (i czworokąt)',
        ['Nie, zamienił się w trójkąt', 'Nie, zamienił się w pięciokąt', 'Nie, zamienił się w koło'],
        'Obrócenie figury nie zmienia liczby jej boków ani kształtu – to nadal kwadrat / czworokąt!',
        { mode: 'mc', trap: 'Błędne przekonanie, że obrócony ukośnie kwadrat nie jest już kwadratem ani czworokątem' });
    },
    function () { // T15 [陷阱] 沒有封閉（有缺口）不算多邊形
      return H.mkQ(2, 'Zosia narysowała 4 linie proste, ale dwie z nich się nie stykają (została przerwa). Czy ta figura to czworokąt?',
        'Nie, ponieważ nie jest zamknięta',
        ['Tak, ponieważ ma 4 linie proste', 'Tak, ponieważ ma proste boki', 'Tak, to pięciokąt'],
        'Wielokąt musi być ograniczony liniami prostymi połączonymi końcami i CAŁKOWICIE ZAMKNIĘTY – jeśli ma przerwę, nie jest czworokątem!',
        { mode: 'mc', trap: 'Pominięcie warunku, że wielokąt musi być figurą zamkniętą' });
    },
    function () { // T16 [陷阱] 含曲線邊不算三角形／多邊形
      return H.mkQ(2, 'Kształt kawałka pizzy jest ograniczony przez „2 linie proste i 1 linię krzywą” (wycinek koła). Czy to trójkąt?',
        'Nie, ponieważ trójkąt musi być ograniczony wyłącznie liniami prostymi',
        ['Tak, ponieważ ma dokładnie 3 boki', 'Tak, to czworokąt', 'Tak, ponieważ ma ostry róg'],
        'Wszystkie 3 boki trójkąta MUSZĄ być liniami prostymi – jeśli jest choć jedna linia krzywa, to nie jest trójkąt!',
        { mode: 'mc', trap: 'Pominięcie warunku, że wszystkie boki wielokąta muszą być liniami prostymi' });
    },
    function () { // T17 [陷阱] 兩個正方形拼在一起變什麼形？
      return H.mkQ(2, 'Gdy złożymy obok siebie 2 jednakowe kwadraty tak, aby przylegały bokami, jaką figurę utworzy ich zewnętrzny brzeg?',
        'Prostokąt (czworokąt)', ['Ośmiokąt', 'sześciokąt', 'trójkąt'],
        'Po złożeniu dwóch kwadratów razem zewnętrzny obwód ma nadal tylko 4 proste boki – powstaje prostokąt (czworokąt), na pewno nie ośmiokąt!',
        { mode: 'mc', trap: 'Błędne dodanie liczby boków i odpowiedź, że to ośmiokąt' });
    },
    function () { // T18 [陷阱] 香港集合包容概念：正方形與長方形均屬四邊形
      return H.mkQ(2, 'Zgodnie z zasadami matematyki w szkole podstawowej, które z poniższych stwierdzeń jest POPRAWNE?',
        'Zarówno kwadrat, jak i prostokąt są czworokątami',
        ['Tylko prostokąt jest czworokątem, kwadrat nie', 'Tylko kwadrat jest czworokątem, prostokąt nie', 'Kwadrat, prostokąt i koło są czworokątami'],
        'Każda zamknięta figura płaska ograniczona 4 liniami prostymi jest czworokątem, więc zarówno kwadrat, jak i prostokąt są czworokątami!',
        { mode: 'mc', trap: 'Pominięcie faktu, że zarówno kwadrat, jak i prostokąt są czworokątami' });
    },
    function () { // T19 [高階] 長方形紙剪去 1 隻角變成五邊形！
      return H.mkQ(3, 'Prostokątna kartka papieru ma początkowo 4 rogi. Jeśli wzdłuż linii prostej ODETNIEMY 1 MAŁY RÓG, jaką figurą stanie się pozostała większa część kartki?',
        'pięciokąt', ['trójkąt', 'czworokąt', 'sześciokąt'],
        'Odcięcie 1 małego rogu tworzy 1 nowy ukośny bok – z początkowych 4 boków robi się 5 boków, więc powstaje pięciokąt!',
        { mode: 'mc', trap: 'Zaawansowana wyobraźnia przestrzenna: błędne przekonanie, że po odcięciu 1 rogu zostają 3 rogi i powstaje trójkąt' });
    },
    function () { // T20 [高階] 數組合隱藏圖形（2 小拼 1 大 ＝ 3 個）
      var isSq = H.ri(0, 1) === 1;
      if (isSq) {
        return H.mkQ(3, 'Narysowano obok siebie 2 jednakowe małe kwadraty przylegające do siebie (po jednym z lewej i prawej strony). Ile ŁĄCZNIE czworokątów można policzyć na tym rysunku?',
          '3 razy', ['2 monety', '4 liczby', '1 moneta'],
          '1 mały kwadrat po lewej + 1 mały kwadrat po prawej + 1 duży prostokąt utworzony z całości = razem 3 czworokąty!',
          { mode: 'fill', trap: 'Zaawansowane liczenie figur złożonych: pominięcie dużego czworokąta obejmującego całość' });
      }
      return H.mkQ(3, 'W dużym trójkącie poprowadzono z wierzchołka linię prostą do podstawy, dzieląc go na 2 małe trójkąty (lewy i prawy). Ile ŁĄCZNIE trójkątów można policzyć na tym rysunku?',
        '3 razy', ['2 monety', '4 liczby', '1 moneta'],
        '1 mały trójkąt po lewej + 1 mały trójkąt po prawej + 1 cały duży trójkąt = razem 3 trójkąty!',
        { mode: 'fill', trap: 'Zaawansowane liczenie figur złożonych: pominięcie dużego trójkąta zewnętrznego' });
    }
  ];

  // =========================================================================
  // 14. MATH-P1-14-LINES：直線與曲線（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-14-LINES'] = [
    function () { // T01 [SVG] 辨認直線
      return H.mkQ(1, 'Jaka linia jest narysowana poniżej?',
        'Linia prosta', ['Linia krzywa', 'koło', 'ostrosłup'],
        'Ta linia jest prosta i się nie wygina – to linia prosta.',
        { mode: 'mc', svg: H.SVG1.lineFig('straight') });
    },
    function () { // T02 [SVG] 辨認曲線
      return H.mkQ(1, 'Jaka linia jest narysowana poniżej?',
        'Linia krzywa', ['Linia prosta', 'Kwadrat', 'trójkąt'],
        'Ta linia jest wygięta i zakręca – to linia krzywa.',
        { mode: 'mc', svg: H.SVG1.lineFig('curve') });
    },
    function () { // T03 [SVG] 同時有直線和曲線的圖形
      return H.mkQ(1, 'Przyjrzyj się brzegowi poniższego półkola. Z jakich linii się składa?',
        'Zarówno z linii prostej, jak i krzywej', ['Tylko z linii prostych', 'Tylko z linii krzywych', 'Nie ma żadnych linii'],
        'Dolna część półkola to linia prosta, a górny łuk to linia krzywa, więc ma ono zarówno linię prostą, jak i krzywą.',
        { mode: 'mc', svg: H.SVG1.lineFig('both') });
    },
    function () { // T04 畫直線的文具
      return H.mkQ(1, 'Którego z poniższych przyborów szkolnych należy użyć, aby narysować równą linię prostą w zeszycie?',
        'Linijka', ['Okrągła moneta', 'Gumka do mazania', 'Temperówka'],
        'Wzdłuż prostego brzegu linijki można narysować równą linię prostą.', { mode: 'mc' });
    },
    function () { // T05 生活物件找直線
      var straightObj = H.pick(['Prosty brzeg książki', 'Prosty brzeg tablicy', 'Naciągnięta prosto sznurówka', 'Krawędź futryny drzwi']);
      return H.mkQ(1, 'Który z poniższych przykładów z życia codziennego najbardziej przypomina LINIĘ PROSTĄ?',
        straightObj, ['Tęcza na niebie', 'Okrągłe hula-hoop', 'Wygięty kształt banana'],
        straightObj + ' – ma prosty, niewygięty kształt i jest przykładem linii prostej.', { mode: 'mc' });
    },
    function () { // T06 生活物件找曲線
      var curveObj = H.pick(['Tęcza na niebie', 'Okrągłe hula-hoop', 'Falująca wstążka', 'Krawędź banana']);
      return H.mkQ(1, 'Który z poniższych przykładów z życia codziennego najbardziej przypomina LINIĘ KRZYWĄ?',
        curveObj, ['Krawędź linijki', 'Brzeg podręcznika do matematyki', 'Mocno naciągnięta gumka'],
        curveObj + ' – ma kształt wygięty, więc jest linią krzywą.', { mode: 'mc' });
    },
    function () { // T07 圓形只有曲線
      return H.mkQ(1, 'Z jakich linii składa się brzeg „koła”?',
        'Tylko z linii krzywych', ['Tylko z linii prostych', 'Zarówno z linii prostej, jak i krzywej', 'Tylko z 4 linii prostych'],
        'Koło jest ograniczone 1 gładką linią krzywą i nie ma linii prostych.', { mode: 'mc' });
    },
    function () { // T08 三角形／正方形／長方形只有直線
      var shape = H.pick(['trójkąt', 'Kwadrat', 'Prostokąt', 'pięciokąt']);
      return H.mkQ(1, '"' + shape + '” – z jakich linii składa się brzeg tej figury?',
        'Tylko z linii prostych', ['Tylko z linii krzywych', 'Zarówno z linii prostej, jak i krzywej', 'Nie ma linii prostych'],
        shape + ' ma wszystkie boki będące liniami prostymi.', { mode: 'mc' });
    },
    function () { // T09 大楷字母只有直線
      var ch = H.pick(['A', 'E', 'F', 'H', 'L', 'T', 'Z']);
      return H.mkQ(1, 'Standardowa drukowana wielka litera „ ' + ch + '” – z jakich linii się składa?',
        'Tylko z linii prostych', ['Tylko z linii krzywych', 'Zarówno z linii prostej, jak i krzywej', 'Tylko z koła'],
        'Litera ' + ch + ' składa się wyłącznie z prostych kresek (linii prostych).', { mode: 'mc' });
    },
    function () { // T10 大楷字母只有曲線
      var ch = H.pick(['C', 'O', 'S']);
      return H.mkQ(1, 'Standardowa drukowana wielka litera „ ' + ch + '” – z jakich linii się składa?',
        'Tylko z linii krzywych', ['Tylko z linii prostych', 'Zarówno z linii prostej, jak i krzywej', 'Tylko z 2 linii prostych'],
        'Litera ' + ch + ' jest w całości wygięta – ma tylko linie krzywe.', { mode: 'mc' });
    },
    function () { // T11 阿拉伯數字線條分類
      var isCur = H.ri(0, 1) === 1;
      var num = isCur ? H.pick(['0', '3', '8']) : H.pick(['1', '4', '7']);
      return H.mkQ(1, 'Standardowa cyfra „ ' + num + '” – z jakich linii się składa?',
        isCur ? 'Tylko z linii krzywych' : 'Tylko z linii prostych',
        [isCur ? 'Tylko z linii prostych' : 'Tylko z linii krzywych', 'Zarówno z linii prostej, jak i krzywej', 'Nie ma w ogóle żadnych linii'],
        'Cyfra ' + num + (isCur ? ' składa się wyłącznie z wygiętych linii krzywych.' : ' składa się wyłącznie z prostych linii.'), { mode: 'mc' });
    },
    function () { // T12 兩點間直線最短
      var name = H.pick(H.NAMES);
      return H.mkQ(1, name + ' Idąc z domu do szkoły, można wybrać dwie drogi: droga A to LINIA PROSTA, a droga B to kręta LINIA KRZYWA. Która droga jest krótsza?',
        'Droga A (linia prosta jest krótsza)', ['Droga B (linia krzywa jest krótsza)', 'Obie drogi mają taką samą długość', 'Nie można porównać'],
        'Między dwoma punktami najkrótsza jest linia prosta!', { mode: 'mc' });
    },
    function () { // T13 [SVG][陷阱] 斜放的線仍是直線！
      return H.mkQ(2, 'Linia na poniższym rysunku jest ułożona ukośnie (nie jest ani pozioma, ani pionowa). Jakiego jest rodzaju?',
        'Linia prosta', ['Linia krzywa', 'W połowie prosta, w połowie krzywa', 'Łuk okręgu'],
        'Dopóki sama linia jest prosta i się nie wygina, niezależnie od tego, czy leży poziomo, pionowo czy ukośnie, jest LINIĄ PROSTĄ!',
        { mode: 'mc', trap: 'Błędne przekonanie, że linia ukośna nie jest linią prostą', svg: H.SVG1.lineFig('straight') });
    },
    function () { // T14 [陷阱] 同時有直線和曲線的大楷字母
      var ch = H.pick(['B', 'D', 'P', 'R']);
      return H.mkQ(2, 'Standardowa drukowana wielka litera „ ' + ch + '” – z jakich linii się składa?',
        'Zarówno z linii prostej, jak i krzywej', ['Tylko z linii krzywych', 'Tylko z linii prostych', 'Tylko z 1 linii prostej'],
        'Litera ' + ch + ' ma po lewej stronie linię prostą, a po prawej wygiętą linię krzywą – czyli ma obie!',
        { mode: 'mc', trap: 'Przeoczenie części prostej i błędna odpowiedź, że są tylko linie krzywe' });
    },
    function () { // T15 [陷阱] 折線（Z 字形／閃電形）全部都是直線！
      return H.mkQ(2, 'Hania narysowała za pomocą linijki łamaną przypominającą błyskawicę w kształcie litery „Z”. Czy ta figura zawiera linie krzywe?',
        'Nie, składa się wyłącznie z linii prostych', ['Tak, ponieważ ma załamania (zakręty)', 'Wszystkie są liniami krzywymi', 'Ma 2 linie krzywe i 1 linię prostą'],
        'Łamana z ostrymi kątami składa się z kilku połączonych linii prostych i W OGÓLE NIE MA LINII KRZYWYCH!',
        { mode: 'mc', trap: 'Błędne uznanie łamanej z załamaniami za linię krzywą' });
    },
    function () { // T16 [陷阱] 繩子放鬆 vs 拉緊的變化
      return H.mkQ(2, 'Na stole leży włóczka wygięta w fale (linia krzywa). Gdy mocno naciągniemy oba końce włóczki, jaką linią się teraz stanie?',
        'Linia prosta', ['Nadal będzie linią krzywą', 'koło', 'Zarówno z linii prostej, jak i krzywej'],
        'Gdy miękką nitkę mocno naciągniemy tak, aby była prosta, z linii krzywej zamienia się w linię prostą!',
        { mode: 'mc', trap: 'Niezauważenie zmiany rodzaju linii po wyprostowaniu przedmiotu' });
    },
    function () { // T17 [SVG][陷阱] 數半圓有幾條直線和幾條曲線
      return H.mkQ(2, 'Przyjrzyj się poniższemu półkolu. Ile łącznie linii prostych i ile linii krzywych tworzy jego brzeg?',
        '1 linia prosta i 1 linia krzywa', ['0 linii prostych i 1 linia krzywa', '2 linie proste i 1 linia krzywa', '1 linia prosta i 2 linie krzywe'],
        'Podstawa półkola to 1 linia prosta, a górny łuk to 1 linia krzywa!',
        { mode: 'mc', trap: 'Pominięcie 1 linii prostej u podstawy półkola', svg: H.SVG1.lineFig('both') });
    },
    function () { // T18 [陷阱] 操場跑道形（兩直道＋兩彎道）
      return H.mkQ(2, 'Bieżnia na szkolnym boisku ma dwie długie proste i dwa zaokrąglone zakręty na końcach. Z jakich linii składa się obrys bieżni?',
        '2 linie proste i 2 linie krzywe', ['Tylko 1 linia krzywa', '4 linie proste', '1 linia prosta i 1 linia krzywa'],
        'Po lewej i prawej stronie bieżni są 2 linie proste, a na obu końcach 2 linie krzywe — razem ma więc i linie proste, i krzywe!',
        { mode: 'mc', trap: 'Błędne uznanie całej bieżni za koło złożone wyłącznie z linii krzywej' });
    },
    function () { // T19 [高階] 漢字筆畫純直線辨別
      var straightChar = H.pick(['D', '工', '王', '土']);
      return H.mkQ(3, 'Który z poniższych znaków chińskich w druku składa się [wyłącznie z linii prostych] i nie ma żadnych zakrzywionych kresek?',
        '"' + straightChar + '"', ['„九”', '„心”', '„乙”'],
        '"' + straightChar + '” składa się wyłącznie z prostych kresek poziomych i pionowych; natomiast „九”, „心” i „乙” mają zakrzywione kreski!',
        { mode: 'mc', trap: 'Zaawansowana obserwacja geometryczna znaków' });
    },
    function () { // T20 [高階] 拱門外框（長方形上方接半圓，不計內部重疊邊！）
      return H.mkQ(3, 'Zewnętrzny [obrys] okna tworzy łuk złożony bez szwu z „1 prostokąta na dole” i „1 półkola na górze” (na łączeniu w środku nie ma linii). Ile linii prostych i ile linii krzywych ma łącznie ten [obrys] łuku?',
        '3 linie proste i 1 linia krzywa', ['4 linie proste i 1 linia krzywa', '2 linie proste i 2 linie krzywe', '3 linie proste i 2 linie krzywe'],
        'Obrys łuku ma tylko 3 linie proste: lewą, prawą i dolną (górny bok prostokąta jest wewnątrz i nie należy do obrysu), plus 1 linię krzywą półkola na górze!',
        { mode: 'mc', trap: 'Złożony obrys: błędne policzenie ukrytej krawędzi wewnętrznej jako 4. linii prostej' });
    }
  ];

  // =========================================================================
  // 15. MATH-P1-15-POSITION：基本方向與相對位置（20 種題型）
  // =========================================================================
  var ROW_SETS = [
    ['jabłko', 'banan', 'pomarańcza', 'gruszka', 'winogrona'],
    ['kotek', 'piesek', 'króliczek', 'miś', 'kaczuszka'],
    ['ołówek', 'Gumka do mazania', 'Linijka', 'nożyczki', 'plecak'],
    ['autobus', 'taksówka', 'tramwaj', 'minibus', 'rower']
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
      return H.mkQ(1, 'Spójrz na poniższy obrazek. Który element stoi [najbardziej po lewej]?',
        items[0], [items[4], items[1], items[2]],
        'Najbliżej strzałki „← Lewo” znajduje się „ ' + items[0] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T02 [SVG] 最右邊是哪一個
      var items = pickRow();
      return H.mkQ(1, 'Spójrz na poniższy obrazek. Który element stoi [najbardziej po prawej]?',
        items[4], [items[0], items[3], items[2]],
        'Najbliżej strzałki „Prawo →” znajduje się „ ' + items[4] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T03 [SVG] 某物品的左邊是哪一個
      var items = pickRow(), k = H.ri(1, 4);
      var wr = otherItems(items, k - 1);
      return H.mkQ(1, 'Spójrz na poniższy obrazek. Co znajduje się tuż przy elemencie „ ' + items[k] + '” po jego [lewej stronie]?',
        items[k - 1], wr,
        'Spośród czterech liczb: „ ' + items[k] + '” — jedno pole w lewo to „ ' + items[k - 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T04 [SVG] 某物品的右邊是哪一個
      var items = pickRow(), k = H.ri(0, 3);
      var wr = otherItems(items, k + 1);
      return H.mkQ(1, 'Spójrz na poniższy obrazek. Co znajduje się tuż przy elemencie „ ' + items[k] + '” po jego [prawej stronie]?',
        items[k + 1], wr,
        'Spośród czterech liczb: „ ' + items[k] + '” — jedno pole w prawo to „ ' + items[k + 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T05 [SVG] 在 A 和 B 之間的是哪一個
      var items = pickRow(), k = H.ri(1, 3);
      var wr = otherItems(items, k);
      return H.mkQ(1, 'Spójrz na poniższy obrazek. Patrząc na „ ' + items[k - 1] + '” i „ ' + items[k + 1] + '”, co stoi [pomiędzy] nimi?',
        items[k], wr,
        'Między „ ' + items[k - 1] + '” i „ ' + items[k + 1] + '” w środku znajduje się „ ' + items[k] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T06 [SVG] 正中間的是哪一個
      var items = pickRow();
      return H.mkQ(1, 'Spójrz na poniższy obrazek. Który z 5 przedmiotów znajduje się [dokładnie pośrodku]?',
        items[2], [items[1], items[3], items[0]],
        'Dokładnie pośrodku 5 przedmiotów jest 3. element, czyli „ ' + items[2] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T07 [SVG] 由左數起第 N 個
      var items = pickRow(), n = H.ri(2, 4);
      var wr = otherItems(items, n - 1);
      return H.mkQ(1, 'Spójrz na poniższy obrazek. Licząc od [lewej], co jest na miejscu nr ' + n + ' ?',
        items[n - 1], wr,
        'Licząc po kolei od lewej do prawej do miejsca nr ' + n + ' , jest tam „ ' + items[n - 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T08 [SVG] 由右數起第 N 個
      var items = pickRow(), n = H.ri(2, 4);
      var idx = 5 - n;
      var wr = otherItems(items, idx);
      return H.mkQ(1, 'Spójrz na poniższy obrazek. Licząc od [prawej], co jest na miejscu nr ' + n + ' ?',
        items[idx], wr,
        'Licząc od prawej strony w lewo do miejsca nr ' + n + ' , jest tam „ ' + items[idx] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T09 上、中、下三層書架位置
      var books = H.pick([['książka z bajkami', 'podręcznik do matematyki', 'książka z obrazkami'], ['maskotka', 'klocki', 'piłka nożna']]);
      var askTop = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Regał na zabawki ma trzy półki: „ ' + books[0] + '” stoi nad „ ' + books[1] + '”, a pod „ ' + books[2] + '” stoi nad „ ' + books[1] + '”. Co stoi [' + (askTop ? 'najwyżej' : 'najniżej') + ']?',
        askTop ? books[0] : books[2],
        [books[1], askTop ? books[2] : books[0], 'Tak samo wysoko'],
        'Kolejność od góry do dołu to: ' + books[0] + ', ' + books[1] + ', ' + books[2] + '。', { mode: 'mc' });
    },
    function () { // T10 前後排隊順序
      var ps = [H.NAMES[0], H.NAMES[1], H.NAMES[2]];
      var askFront = H.ri(0, 1) === 1;
      return H.mkQ(1, 'W kolejce po bilety: ' + ps[0] + ' stoi bliżej przodu niż ' + ps[1] + ', a bliżej końca niż ' + ps[2] + ' stoi bliżej przodu niż ' + ps[1] + '. Kto stoi [' + (askFront ? 'najbardziej z przodu' : 'najbardziej z tyłu') + '】?',
        askFront ? ps[0] : ps[2], [ps[1], askFront ? ps[2] : ps[0], 'Nie można ustalić'],
        'Kolejność od przodu do tyłu to: ' + ps[0] + ' → ' + ps[1] + ' → ' + ps[2] + '。', { mode: 'mc' });
    },
    function () { // T11 [SVG] 某物品的左邊共有多少個
      var items = pickRow(), k = H.ri(1, 4);
      var wr = [0, 1, 2, 3, 4].filter(function (x) { return x !== k; }).slice(0, 3).map(function (x) { return x + ' szt.'; });
      return H.mkQ(1, 'Spójrz na poniższy obrazek. Ile przedmiotów stoi przy elemencie „ ' + items[k] + '” po jego [lewej stronie]?',
        k + ' szt.', wr,
        'Policz przy elemencie „ ' + items[k] + '” wszystkie pola po jego lewej stronie (bez niego samego) — razem jest ich ' + k + ' jabłek.',
        { mode: 'fill', svg: H.SVG1.posRow(items) });
    },
    function () { // T12 [SVG] 某物品的右邊共有多少個
      var items = pickRow(), k = H.ri(0, 3), ans = 4 - k;
      var wr = [0, 1, 2, 3, 4].filter(function (x) { return x !== ans; }).slice(0, 3).map(function (x) { return x + ' szt.'; });
      return H.mkQ(1, 'Spójrz na poniższy obrazek. Ile przedmiotów stoi przy elemencie „ ' + items[k] + '” po jego [prawej stronie]?',
        ans + ' szt.', wr,
        'Policz przy elemencie „ ' + items[k] + '” wszystkie pola po jego prawej stronie (bez niego samego) — razem jest ich ' + ans + ' jabłek.',
        { mode: 'fill', svg: H.SVG1.posRow(items) });
    },
    function () { // T13 [SVG][陷阱] 「由右數起」方向混淆陷阱
      var items = pickRow(), n = H.pick([2, 4]);
      var rightIdx = 5 - n, leftTrap = n - 1;
      var rest = items.filter(function (_, i) { return i !== rightIdx && i !== leftTrap; });
      return H.mkQ(2, 'Uważnie sprawdź kierunek: spójrz na poniższy obrazek. Licząc od [prawej strony], co jest na miejscu nr ' + n + ' ?',
        items[rightIdx], [items[leftTrap], rest[0], rest[1]],
        'Trzeba zacząć liczyć od prawego końca, czyli od „ ' + items[4] + '” jako 1. elementu w lewo — miejsce nr ' + n + ' to „ ' + items[rightIdx] + '” (nie pomyl i nie policz od lewej, wybierając „ ' + items[leftTrap] + '"!)。',
        { mode: 'mc', trap: 'Przeoczenie słowa „od prawej” i odruchowe liczenie od lewej', svg: H.SVG1.posRow(items) });
    },
    function () { // T14 [SVG][陷阱] 逆向問句：「A 在誰的左邊？」
      var items = pickRow(), k = H.ri(1, 3);
      var ansIdx = k + 1, trapIdx = k - 1;
      var rest = items.filter(function (_, i) { return i !== ansIdx && i !== trapIdx && i !== k; });
      return H.mkQ(2, 'Przeczytaj uważnie polecenie! Spójrz na poniższy obrazek. Przedmiot „ ' + items[k] + '” — tuż po [lewej stronie] którego elementu się znajduje?',
        items[ansIdx], [items[trapIdx], items[k], rest[0]],
        '"' + items[k] + '” stoi przy „ ' + items[ansIdx] + '” po jego lewej stronie (uwaga: pytanie nie brzmi, co stoi na lewo od „ ' + items[k] + '”!).',
        { mode: 'mc', trap: 'Odwrócone zdanie: pomylenie „po czyjej lewej stronie jest A” z „co jest po lewej stronie A”', svg: H.SVG1.posRow(items) });
    },
    function () { // T15 [SVG][陷阱] 逆向問句：「A 在誰的右邊？」
      var items = pickRow(), k = H.ri(1, 3);
      var ansIdx = k - 1, trapIdx = k + 1;
      var rest = items.filter(function (_, i) { return i !== ansIdx && i !== trapIdx && i !== k; });
      return H.mkQ(2, 'Przeczytaj uważnie polecenie! Spójrz na poniższy obrazek. Przedmiot „ ' + items[k] + '” — tuż po [prawej stronie] którego elementu się znajduje?',
        items[ansIdx], [items[trapIdx], items[k], rest[0]],
        '"' + items[k] + '” stoi przy „ ' + items[ansIdx] + '” po jego prawej stronie (uwaga: pytanie nie brzmi, co stoi na prawo od „ ' + items[k] + '”!).',
        { mode: 'mc', trap: 'Odwrócone zdanie: pomylenie „po czyjej prawej stronie jest A” z „co jest po prawej stronie A”', svg: H.SVG1.posRow(items) });
    },
    function () { // T16 [陷阱] 排隊總人數（前面 a 人、後面 b 人 → 記得加上自己！）
      var name = H.pick(H.NAMES), a = H.ri(3, 7), b = H.ri(3, 7), tot = a + b + 1;
      return H.mkQ(2, 'Uczniowie stoją w kolejce do autobusu szkolnego. ' + name + ' ma przed sobą ' + a + ' os., a za sobą ' + b + ' os. Ile osób jest [łącznie] w tej kolejce?',
        tot + ' os.', [(a + b) + ' os.', (tot + 1) + ' os.', (a + b - 1) + ' os.'],
        'Z przodu ' + a + ' os. + ' + name + ' 1 (sama/sam) + z tyłu ' + b + ' os. = ' + tot + ' os. (nie zapomnij doliczyć siebie!).',
        { mode: 'fill', trap: 'Pominięcie głównej osoby przy liczeniu wszystkich w kolejce' });
    },
    function () { // T17 [陷阱] 排第 N 個 → 前面有 N－1 人！
      var name = H.pick(H.NAMES), n = H.ri(4, 9), ans = n - 1;
      return H.mkQ(2, 'Uczniowie stoją w kolejce po nagrody. Licząc od początku, ' + name + ' zajmuje miejsce nr ' + n + ' jabłek. ' + name + ' — ile uczniów stoi [przed] tą osobą?',
        ans + ' dzieci', [n + ' dzieci', (n + 1) + ' dzieci', (ans - 1) + ' dzieci'],
        'zajmuje miejsce nr ' + n + ' . miejsce oznacza, że łącznie z tą osobą jest ' + n + ' os., więc z przodu jest ' + n + ' − 1 = ' + ans + ' os.!',
        { mode: 'fill', trap: 'Pomylenie „który z kolei” z „ilu stoi z przodu”' });
    },
    function () { // T18 [陷阱] 樓層上下移動（由 1 樓或 2 樓往上走 k 層）
      var startF = H.ri(2, 4), up = H.ri(2, 4), endF = startF + up;
      var name = H.pick(H.NAMES);
      return H.mkQ(2, name + ' Początkowo na ' + startF + ' . piętrze, po wjechaniu windą w górę (liczba pięter: ' + up + ' ), na którym piętrze się teraz znajduje?',
        endF + ' . piętro', [(endF - 1) + ' . piętro', (endF + 1) + ' . piętro', Math.abs(startF - up) + ' . piętro'],
        'ma dokładnie tyle prostych boków: ' + startF + ' . piętro w górę (liczba pięter: ' + up + ' ): ' + startF + ' + ' + up + ' = ' + endF + ' . piętro.',
        { mode: 'fill', trap: 'Pomylenie dodawania/odejmowania pięter lub pominięcie liczby pięter' });
    },
    function () { // T19 [高階] 排隊兩端重複計算（由左第 a、由右第 b → a ＋ b － 1！）
      var name = H.pick(H.NAMES), a = H.ri(4, 7), b = H.ri(3, 6), tot = a + b - 1;
      return H.mkQ(3, 'Dzieci stoją w jednym rzędzie do zdjęcia. Licząc od lewej, ' + name + ' zajmuje miejsce nr ' + a + ' , a licząc od prawej ' + name + ' zajmuje miejsce nr ' + b + ' . Ile dzieci stoi [łącznie] w tym rzędzie?',
        tot + ' dzieci', [(a + b) + ' dzieci', (a + b + 1) + ' dzieci', (tot - 1) + ' dzieci'],
        name + ' — ta osoba została policzona dwukrotnie (z lewej i z prawej), więc trzeba odjąć 1 powtórzenie: ' + a + ' + ' + b + ' − 1 = ' + tot + ' dzieci!',
        { mode: 'fill', trap: 'Zadanie z kolejką: dwukrotne policzenie tej samej osoby bez odjęcia 1' });
    },
    function () { // T20 [高階] 面對面左右相反！
      var hand = H.ri(0, 1) === 1 ? 'prawa ręka' : 'lewa ręka';
      var opp = hand === 'prawa ręka' ? 'lewa strona' : 'prawa strona';
      var same = hand === 'prawa ręka' ? 'prawa strona' : 'lewa strona';
      return H.mkQ(3, 'Pan Nowak stoi [przodem] do całej klasy podczas porannej gimnastyki. W górę unosi się jego [' + hand + ']. Patrząc oczami siedzących uczniów, po której stronie uczniów znajduje się podniesiona ręka nauczyciela?',
        opp, [same, 'z przodu', 'z tyłu'],
        'Gdy dwie osoby stoją [naprzeciwko siebie], kierunki lewy i prawy są zupełnie odwrotne: po stronie nauczyciela to ' + hand + ', więc dla uczniów będzie to ' + opp + '!',
        { mode: 'mc', trap: 'Orientacja przestrzenna: zapomnienie, że twarzą w twarz lewa i prawa strona są odwrotne' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
