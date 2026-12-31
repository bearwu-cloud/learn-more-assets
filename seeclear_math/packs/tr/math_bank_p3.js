(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['tr']=r.LM_MATH_BANKS_BY_LANG['tr']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 3 Math Bank (17 Topics x 20 Templates = 340 Parameterized HK Exam Templates) */

/* ============================================================================
   LearnMore HK Primary Math Question Bank — Shared Engine & Vector SVG Kit
   嚴格遵守香港小學數學科擬題規範（香港繁體中文地道術語、60/30/10 比例、
   港式審題陷阱、約至最簡、完整教師詳解與無劇透考卷附圖）
   ============================================================================ */
(function (root) {
  'use strict';

  var NAMES = ['Emir', 'Zeynep', 'Yusuf', 'Elif', 'Ali', 'Defne', 'Kerem', 'Ecrin', 'Mert', 'Aslı', 'Ege', 'İrem', 'Kaan', 'Azra', 'Can', 'Nisa'];
  var ADULTS = ['Ahmet Öğretmen', 'Ayşe Öğretmen', 'Müdür Yardımcısı Mehmet', 'Anne', 'Baba', 'Fatma Hanım', 'Hatice Teyze', 'Hasan Amca', 'Murat Amca', 'Kemal Bey'];
  var SHOPS = ['Kırtasiye', 'Süpermarket', 'Spor Mağazası', 'Kitapçı', 'Oyuncakçı', 'Büyük Mağaza', 'Elektronik Mağazası', 'Fırın', 'Manav', 'Giyim Mağazası'];
  var PLACES = ['Okul', 'Kütüphane', 'Spor Salonu', 'Park', 'Metro İstasyonu', 'Toplum Merkezi', 'Yüzme Havuzu', 'Alışveriş Merkezi', 'Bisiklet Parkı', 'İskele'];
  var ITEMS_STATIONERY = ['tükenmez kalem', 'alıştırma defteri', 'fosforlu kalem', 'cetvel', 'kalem kutusu', 'keçeli kalem', 'dosya', 'silgi'];
  var ITEMS_SNACK = ['bisküvi', 'çikolata', 'meyve suyu', 'süt', 'tart', 'ekmek', 'elma', 'portakal', 'çubuk dondurma', 'sandviç'];
  var ITEMS_SPORT = ['spor ayakkabı', 'okul çantası', 'futbol topu', 'badminton raketi', 'spor tişörtü', 'matara', 'bisiklet kaskı', 'yüzücü gözlüğü'];
  var CLUBS = ['Koro', 'Basketbol Takımı', 'Kodlama Kursu', 'Matematik Olimpiyat Takımı', 'Resim Kursu', 'Atletizm Takımı', 'Yüzme Takımı', 'Satranç Kulübü'];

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
      return r ? (w + ' tam ' + r + '/' + d) : String(w);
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
    return Number.isInteger(v) ? (v + ' TL') : (v.toFixed(1).replace(/\.0$/, '') + ' TL');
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
    var DIRS8 = ['Kuzey', 'Kuzeydoğu', 'Doğu', 'Güneydoğu', 'Güney', 'Güneybatı', 'Batı', 'Kuzeybatı'];
    var SOLIDS8 = ['Üçgen piramit', 'Dörtgen piramit', 'Beşgen piramit', 'Altıgen piramit', 'Üçgen prizma', 'Dörtgen prizma', 'Beşgen prizma', 'Altıgen prizma'];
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
          cand = 'Önce ' + DIRS8[(i1 + guard) % 8] + ', sonra ' + DIRS8[(i2 + guard + 1) % 8];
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
        '<text x="74" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">Koymadan önce</text>' +
        '<text x="74" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E293B">Uzunluk ' + L + ' cm × Genişlik ' + W + ' cm</text>' +
        '<text x="127" y="' + (y1 + 4) + '" font-size="10.5" font-weight="800" fill="#0369A1">' + h1 + ' cm</text>' +
        // 箭咀
        '<path d="M160 62 L182 62 M176 56 L183 62 L176 68" stroke="#64748B" stroke-width="2" fill="none"/>' +
        // 右箱：放入後
        '<rect x="196" y="24" width="96" height="74" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>' +
        '<rect x="197" y="' + y2 + '" width="94" height="' + (97 - y2) + '" fill="#7DD3FC" opacity="0.85"/>' +
        '<line x1="196" y1="' + y2 + '" x2="292" y2="' + y2 + '" stroke="#0284C7" stroke-width="1.8"/>' +
        '<ellipse cx="244" cy="84" rx="18" ry="10" fill="#64748B" stroke="#1E293B" stroke-width="1.4"/>' +
        '<text x="244" y="87" text-anchor="middle" font-size="9" font-weight="800" fill="#FFF">' + (labelObj || 'Cisim') + '</text>' +
        '<text x="244" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">Koyduktan sonra (tamamen batmış)</text>' +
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
            '<text x="105" y="53" text-anchor="middle" font-size="12" font-weight="800" fill="#DC2626">Çap ' + val + ' ' + u + '</text>'
          : '<line x1="105" y1="60" x2="151" y2="60" stroke="#0284C7" stroke-width="2"/>' +
            '<text x="128" y="53" text-anchor="middle" font-size="12" font-weight="800" fill="#0284C7">' + val + ' ' + u + '</text>') +
        '<text x="97" y="72" font-size="11" font-weight="800" fill="#1E293B">O</text>' +
      '</svg>';
    },

    // 3. 半圓 / 四分一圓 / 跑道
    semiOrTrack: function (kind, rOrD, straightLen, unit) {
      var u = unit || 'cm';
      if (kind === 'semi_d' || kind === 'semi_r') {
        var lbl = kind === 'semi_d' ? ('Çap ' + rOrD + ' ' + u) : ('Yarıçap ' + rOrD + ' ' + u);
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
        '<text x="140" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Düz yol ' + straightLen + ' ' + u + '</text>' +
        '<text x="140" y="60" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">Genişlik (Çap) ' + rOrD + ' ' + u + '</text>' +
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
          '<text x="64" y="28" font-size="10.5" font-weight="800" fill="#DC2626">Büyük daire yarıçapı ' + big + u + '</text>' +
        '</svg>';
      }
      return '<svg viewBox="0 0 180 120" width="168" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="44" y="14" width="84" height="84" fill="#CBD5E1" stroke="#1E293B" stroke-width="2"/>' +
        '<circle cx="86" cy="56" r="42" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.8"/>' +
        '<text x="86" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Kare kenar uzunluğu ' + big + ' ' + u + '</text>' +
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
        '<text x="' + (x0 - 4) + '" y="14" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">Mesafe (' + (dUnit || 'km') + ')</text>' +
        '<text x="' + (x0 + w / 2) + '" y="126" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">Zaman (' + (tUnit || 'saat') + ')</text>' +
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
          '<text x="' + (cx - 34) + '" y="' + (cy + 30) + '" font-size="12" font-weight="900" fill="#DC2626">Refleks açı a</text>' +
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Satış') + '</text>' +
      '</svg>';
    },

    // 10. 圓柱展開圖 / 立體截面
    cylinderNet: function (d, h) {
      return '<svg viewBox="0 0 260 118" width="245" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="52" y="34" width="144" height="50" fill="#E0F2FE" stroke="#1E293B" stroke-width="1.8"/>' +
        '<circle cx="124" cy="18" r="15" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.6"/>' +
        '<circle cx="124" cy="100" r="15" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.6"/>' +
        '<line x1="109" y1="18" x2="139" y2="18" stroke="#DC2626" stroke-width="1.5"/>' +
        '<text x="148" y="21" font-size="10.5" font-weight="800" fill="#DC2626">Çap ' + d + ' cm</text>' +
        '<text x="204" y="63" font-size="10.5" font-weight="800" fill="#0F172A">Yükseklik ' + h + ' cm</text>' +
        '<text x="124" y="63" text-anchor="middle" font-size="11" font-weight="800" fill="#0369A1">Yan yüz (Dikdörtgen)</text>' +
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
  root.LM_MATH_BANKS_BY_LANG = root.LM_MATH_BANKS_BY_LANG || {}; root.LM_MATH_BANKS_BY_LANG['tr'] = root.LM_MATH_BANKS_BY_LANG['tr'] || {};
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
      var labels = ['On binler', 'Bin', 'yüz', 'Onluk', 'Birlik'];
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
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="39" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">' + (objName || 'silgi') + '</text>' +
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
            '<text x="108" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">Üst kenar A</text>' +
            '<text x="108" y="100" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">Alt kenar C</text>' +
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
        '<text x="262" y="14" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">Kuzey</text>';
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Kişi sayısı') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['tr'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 01. MATH-P3-01-NUM5D：五位數的認識（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-01-NUM5D'] = [
    function () { // T01 看五柱算柱寫五位數（附 SVG）
      var d = [H.ri(1, 6), H.ri(0, 5), H.ri(1, 6), H.ri(0, 5), H.ri(1, 6)];
      var num = d[0] * 10000 + d[1] * 1000 + d[2] * 100 + d[3] * 10 + d[4];
      return H.mkQ(1, 'Yandaki abaküs çubuklarındaki boncukları inceleyerek gösterilen beş basamaklı sayıyı rakamlarla yazınız:',
        String(num), [String(num + 100), String(num - 10), String(d[4] * 10000 + d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0])],
        'Soldan sağa sırasıyla on binler, binler, yüzler, onlar ve birler basamağındaki boncuk sayılarını sayarak (boş çubuğa 0 yazarak) elde edilen sayı: ' + num + '。',
        { mode: 'fill', svg: H.SVG3.abacus5(d) });
    },
    function () { // T02 中國數字讀寫（中間有 0）
      var pack = H.pick([
        ['30 405', 'otuz bin dört yüz beş', 'otuz bin kırk beş', 'otuz bin dört yüz elli', 'otuz dört bin beş'],
        ['50 082', 'elli bin seksen iki', 'beş bin seksen iki', 'elli bin sekiz yüz iki', 'elli sekiz bin iki'],
        ['74 006', 'yetmiş dört bin altı', 'yetmiş dört bin altmış', 'yetmiş bin dört yüz altı', 'yedi bin dört yüz altı'],
        ['80 310', 'seksen bin üç yüz on', 'sekiz bin üç yüz on', 'seksen bin üç yüz bir', 'seksen üç bin on']
      ]);
      return H.mkQ(1, 'Beş basamaklı "' + pack[0] + '" sayısının okunuşunu yazıyla yazın:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Sıfır olan basamaklar okunmaz, bu yüzden okunuşu: "' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['kırk bin altmış', '40 060', '40 600', '4 060', '40 006'],
        ['altmış beş bin üç', '65 003', '65 030', '60 503', '6 503'],
        ['doksan bin sekiz yüz bir', '90 801', '90 081', '98 001', '90 810']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' » sayısını rakamlarla yazınız:',
        pack[1], [pack[2], pack[3], pack[4]],
        'On binler, binler, yüzler, onlar ve birler basamaklarını hizalayıp boş yerlere 0 yazarak elde edilen sayı: ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T04 指出萬位數字
      var d1 = H.ri(2, 9), d2 = (d1 % 9) + 1, num = d1 * 10000 + d2 * 1000 + 345;
      return H.mkQ(1, '"' + num + '" sayısında "' + d1 + ' » hangi basamaktadır?',
        'On binler basamağı', ['Binler basamağı', 'Yüzler basamağı', 'Yüz binler basamağı'],
        'Sağdan 5. basamak on binler basamağıdır, bu yüzden ' + d1 + ' on binler basamağındadır.', { mode: 'fill' });
    },
    function () { // T05 指出指定數字所代表的數值
      var a = H.ri(2, 8), b = H.ri(1, 9);
      while (b === a) b = (b % 9) + 1;
      var num = a * 10000 + b * 1000 + 506;
      return H.mkQ(1, '"' + num + '" sayısında "' + a + '" rakamının basamak değeri kaçtır?',
        String(a * 10000), [String(a * 1000), String(a), String(a * 100)],
        a + ' on binler basamağındadır; değeri ' + a + ' on binlik, yani ' + (a * 10000) + '。', { mode: 'fill' });
    },
    function () { // T06 展開式合成五位數
      var a = H.ri(2, 8), b = H.ri(1, 9), c = H.ri(2, 9);
      var ans = a * 10000 + b * 100 + c;
      return H.mkQ(1, 'Hesaplayınız: ' + (a * 10000) + ' + ' + (b * 100) + ' + ' + c + ' =',
        String(ans), [String(a * 10000 + b * 1000 + c), String(a * 1000 + b * 100 + c), String(a * 10000 + b * 100 + c * 10)],
        'Binler ve onlar basamağında rakam olmadığı için 0 yazılır; birleştirildiğinde elde edilen sayı: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 一萬等於多少個一千／一百
      var isHun = H.ri(0, 1) === 1;
      return H.mkQ(1, '10 000 kaç tane "' + (isHun ? '100' : '1 000') + '"?',
        isHun ? '100 adet' : '10 tane', isHun ? ['10 tane', '1 000 tane', '10 000 tane'] : ['100 adet', '1 000 tane', '1 adet'],
        isHun ? '100 × 100 = 10 000, bu yüzden 100 tane 100 vardır.' : '10 × 1 000 = 10 000, bu yüzden 10 tane 1 000 vardır.', { mode: 'mc' });
    },
    function () { // T08 順數／倒數（加 1000 或減 1000）
      var start = H.ri(25, 68) * 1000 + H.ri(100, 800);
      return H.mkQ(1, 'Kurala göre her adımda 1 000 ekleyerek ileriye doğru sayın: ' + start + ', ' + (start + 1000) + ', ' + (start + 2000) + ', □. Kutunun içine hangi sayı yazılmalıdır?',
        String(start + 3000), [String(start + 2100), String(start + 4000), String(start + 12000)],
        'Binler basamağına 1 eklenir ve elde edilen sayı: ' + (start + 3000) + '。', { mode: 'fill' });
    },
    function () { // T09 五位數大小比較
      var a = H.ri(3, 7) * 10000 + 890, b = (a - 890) + 1020;
      return H.mkQ(1, '"' + a + '" ile "' + b + '" sayılarını karşılaştırın; hangi sayı daha büyüktür?',
        String(b), [String(a), 'İki sayı eşittir', 'Karşılaştırılamaz'],
        'On binler basamağı aynıdır, binler basamağını karşılaştırın: ' + b + ' sayısının binler basamağı 1\'dir ve ' + a + ' sayısının binler basamağındaki 0\'dan büyüktür, bu yüzden ' + b + ' daha büyüktür.', { mode: 'mc' });
    },
    function () { // T10 最小五位數與最大四位數相差
      return H.mkQ(1, '"En küçük beş basamaklı sayı", "en büyük dört basamaklı sayı"dan kaç fazladır?',
        '1', ['10', '100', '1 000'],
        'En küçük beş basamaklı sayı 10 000, en büyük dört basamaklı sayı 9 999\'dur; aradaki fark 10 000 - 9 999 = 1\'dir.', { mode: 'fill' });
    },
    function () { // T11 最大五位數與最小五位數
      return H.mkQ(1, 'En büyük beş basamaklı çift sayı kaçtır?',
        '99 998', ['99 999', '98 764', '10 000'],
        'En büyük beş basamaklı sayı 99 999\'dur (tek sayı); 1 çıkarılırsa en büyük beş basamaklı çift sayı olan 99 998 elde edilir.', { mode: 'fill' });
    },
    function () { // T12 由幾個一萬和幾個一百組成
      var w = H.ri(3, 8), h = H.ri(12, 35);
      // 避免進位混亂，h 取 2..9
      h = H.ri(2, 9);
      var ans = w * 10000 + h * 100;
      return H.mkQ(1, 'Bir sayı ' + w + ' tane on binlik ve ' + h + ' tane yüzlükten oluşuyorsa, bu sayı kaçtır?',
        String(ans), [String(w * 10000 + h * 1000), String(w * 1000 + h * 100), String(w * 10000 + h * 10)],
        w + ' tane on binlik = ' + (w * 10000) + '，' + h + ' tane yüzlük = ' + (h * 100) + ', toplam ' + ans + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 讀數中「只讀出一個零」vs「不讀出零」的五位數
      return H.mkQ(2, 'Aşağıdaki beş basamaklı sayılardan hangisi okunurken 【hiç "sıfır" okunmaz】?',
        '45 000', ['40 500', '45 005', '40 050'],
        'Yalnızca sondaki 0\'lar okunmaz: 45 000 sayısı "kırk beş bin" olarak okunur; diğer üç sayının ortasında 0 olduğu için "sıfır" okunmalıdır!',
        { mode: 'mc', trap: 'Ortadaki sıfır okunur, sondaki sıfır okunmaz' });
    },
    function () { // T14 [陷阱] 數字卡組最小五位數（0 不能放萬位！）
      return H.mkQ(2, '"0, 2, 5, 7, 9" rakam kartlarının her birini bir kez kullanarak 【en küçük beş basamaklı sayıyı】 oluşturun. Cevap kaçtır? (Dikkat: İlk basamak 0 olamaz!)',
        '20 579', ['02 579', '25 790', '20 759'],
        'On binler basamağına 0 konulamaz; bu nedenle on binler basamağına sıfırdan farklı en küçük rakam olan 2, binler basamağına hemen 0 konur, kalanlar küçükten büyüğe sıralanarak 20 579 elde edilir!',
        { mode: 'fill', trap: 'En küçük beş basamaklı sayının ilk basamağına 0 konulamaz' });
    },
    function () { // T15 [陷阱] 數字卡組最大五位單數／雙數
      return H.mkQ(2, '"0, 3, 4, 7, 8" rakam kartlarının her birini bir kez kullanarak 【en büyük beş basamaklı tek sayıyı】 oluşturun. Cevap kaçtır?',
        '87 403', ['87 430', '87 340', '84 703'],
        'Önce büyükten küçüğe 87 430 (çift sayı) oluşturulur; ancak soruda "tek sayı" istendiğinden en küçük tek rakam olan 3 birler basamağına alınır ve 87 403 elde edilir!',
        { mode: 'fill', trap: 'En büyük beş basamaklı tek sayı için birler basamağını ayarlama' });
    },
    function () { // T16 [陷阱] 算柱上用 6 粒算珠表示最大／最小五位數（附算柱概念）
      return H.mkQ(2, 'Beş çubuklu abaküse (on binler, binler, yüzler, onlar, birler) 【5 boncuğun】 tamamı yerleştirildiğinde gösterilebilecek "en küçük beş basamaklı sayı" kaçtır?',
        '10 004', ['50 000', '10 040', '00 005'],
        'Beş basamaklı sayının on binler basamağında en az 1 boncuk olmalıdır; en küçük sayı için kalan 4 boncuğun tamamı birler basamağına konur: 10 004!',
        { mode: 'fill', trap: 'Abaküsle en küçük beş basamaklı sayı (on binler basamağında mutlaka 1 boncuk)' });
    },
    function () { // T17 [陷阱] 三個五位數由大至小排序（全對才給分）
      return H.mkQ(2, '"60 509, 65 009, 60 590, 65 090" sayılarını 【büyükten küçüğe】 sıralayın (tamamı doğruysa puan verilir):',
        '65 090 ＞ 65 009 ＞ 60 590 ＞ 60 509',
        ['65 090 ＞ 60 590 ＞ 65 009 ＞ 60 509', '65 009 ＞ 65 090 ＞ 60 590 ＞ 60 509', '60 509 ＞ 60 590 ＞ 65 009 ＞ 65 090'],
        'Önce binler basamağı (5 > 0), sonra onlar ve birler basamakları karşılaştırılır: 65 090 > 65 009 > 60 590 > 60 509.',
        { mode: 'mc', trap: 'Yakın basamaklı beş basamaklı sayıları sıralama' });
    },
    function () { // T18 [陷阱] 同一數字在不同數位相差多少（如 68 620 中兩個 6 相差）
      var d = H.ri(3, 8);
      var num = d * 10000 + 4 * 1000 + d * 100 + 25;
      var diff = d * 10000 - d * 100;
      return H.mkQ(2, '"' + num + '" sayısında, on binler basamağındaki "' + d + '" ile yüzler basamağındaki "' + d + '" rakamlarının basamak değerleri arasındaki 【fark】 kaçtır?',
        String(diff), [String(d * 10000 + d * 100), '0', String(d * 99)],
        'On binler basamağındaki ' + d + ' basamak değeri: ' + (d * 10000) + ', yüzler basamağındaki ' + d + ' basamak değeri: ' + (d * 100) + ', fark: ' + (d * 10000) + ' − ' + (d * 100) + ' = ' + diff + '!',
        { mode: 'fill', trap: 'Aynı rakamın farklı basamak değerleri farkı (0 değil!)' });
    },
    function () { // T19 [高階] 跨萬位進位倒數／順數（如 20 003 倒數 5 個數）
      var w = H.ri(2, 6), n = w * 10000 + 3, back = 5, ans = n - back;
      return H.mkQ(3, '(Düşündüren Soru) "' + n + '" sayısından başlayarak her seferinde 1 eksiltip ' + back + ' kez geriye sayarsak (yani ' + n + ' − ' + back + '), hangi beş basamaklı sayıya ulaşırız?',
        String(ans), [String(w * 10000 - 2 + 100), String((w - 1) * 10000 + 998), String(n + back)],
        'On binler basamağını aşan ardışık onluk bozma: ' + n + ' → ' + (n - 1) + ' → ' + (n - 2) + ' → ' + (w * 10000) + ' → ' + (w * 10000 - 1) + ' → ' + ans + '。',
        { mode: 'word', trap: 'On binler basamağını aşan ardışık onluk bozma (999 tamamlama)' });
    },
    function () { // T20 [高階] 條件組數推理（最接近 50 000 的五位數）
      return H.mkQ(3, '(Düşündüren Soru) "1, 4, 6, 8, 9" rakam kartlarının her birini bir kez kullanarak 【50 000\'e en yakın】 beş basamaklı sayıyı oluşturun. Cevap kaçtır?',
        '49 861', ['61 489', '48 961', '49 681'],
        '50 000\'den küçük olup en yakın olan sayı 49 861\'dir (fark yalnızca 139); 50 000\'den büyük olup en yakın olan sayı 61 489\'dur (fark 11 489). Bu nedenle en yakın sayı 49 861\'dir!',
        { mode: 'mc', trap: 'Hedef sayıya en yakın olanı bulmak için alt ve üst adayları birlikte karşılaştırma' });
    }
  ];

  // =========================================================================
  // 02. MATH-P3-02-EST4D：四位數加減與估算（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-02-EST4D'] = [
    function () { // T01 四位數加法（含進位）
      var a = H.ri(1456, 4879), b = H.ri(1235, 3968), ans = a + b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 100), String(ans - 100)],
        'Birler basamağından başlayarak alt alta hizalayıp eldeli toplama yapalım: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 四位數減法（含退位）
      var b = H.ri(1345, 3678), a = b + H.ri(1256, 4125), ans = a - b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 100), String(ans + 100)],
        'Basamakları hizalayıp birler basamağından başlayarak onluk bozarak çıkaralım: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 四位數連加
      var a = H.ri(1120, 2340), b = H.ri(1250, 2450), c = H.ri(1080, 2190), ans = a + b + c;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 100), String(ans + 100), String(ans + 10)],
        a + ' + ' + b + ' = ' + (a + b) + ' olduğunu buluruz; sonra ' + c + ' , sonuç ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 四位數加減混合
      var a = H.ri(3500, 5800), b = H.ri(1200, 2400), c = H.ri(1100, 2300), ans = a - b + c;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - b - c > 0 ? a - b - c : ans - 200), String(a + b + c), String(ans + 100)],
        'Soldan sağa: ' + a + ' − ' + b + ' = ' + (a - b) + ' olduğunu buluruz; sonra ' + c + ' , sonuç ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 整百估算加法
      var a = H.pick([1985, 2978, 3015, 4022]), b = H.pick([1018, 1992, 2985]);
      var est = Math.round(a / 100) * 100 + Math.round(b / 100) * 100;
      return H.mkQ(1, 'Aşağıdaki binliklerden hangisi "' + a + ' + ' + b + '" işleminin sonucuna en yakındır?',
        String(est), [String(est + 1000), String(est - 1000), String(est + 2000)],
        a + ' ≈ ' + (Math.round(a / 100) * 100) + '，' + b + ' ≈ ' + (Math.round(b / 100) * 100) + ', yaklaşık ' + est + '。', { mode: 'mc' });
    },
    function () { // T06 整千估算減法
      var a = H.pick([6980, 7015, 8025, 8990]), b = H.pick([2995, 3012, 3988]);
      var est = Math.round(a / 1000) * 1000 - Math.round(b / 1000) * 1000;
      return H.mkQ(1, 'Tahmin: "' + a + ' − ' + b + '" işleminin sonucu hangi sayıya en yakındır?',
        String(est), [String(est + 1000), String(est - 1000), String(Math.round(a / 1000) * 1000 + Math.round(b / 1000) * 1000)],
        a + ' ≈ ' + (Math.round(a / 1000) * 1000) + '，' + b + ' ≈ ' + (Math.round(b / 1000) * 1000) + ', farkı yaklaşık ' + est + '。', { mode: 'mc' });
    },
    function () { // T07 四位數加三位數（數位對齊！）
      var a = H.ri(2340, 5680), b = H.ri(456, 895), ans = a + b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' + ' + b + ' = (Birler basamağının birler basamağıyla hizalanmasına dikkat ediniz!)',
        String(ans), [String(a + b * 10), String(ans + 100), String(ans - 100)],
        'Üç basamaklı sayının yüzler basamağını dört basamaklı sayının yüzler basamağıyla hizalayarak toplayalım: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 補湊整百巧算（如 2450 ＋ 998）
      var a = H.ri(1345, 4565), ans = a + 998;
      return H.mkQ(1, 'Pratik hesap: ' + a + ' + 998 =',
        String(ans), [String(a + 1002), String(a + 990), String(a + 1000)],
        'Önce 998\'i 1000 kabul edip toplayalım, fazladan eklenen 2\'yi sonra çıkaralım: ' + a + ' + 1000 − 2 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物兩件電器總價
      var p1 = H.ri(1280, 2890), p2 = H.ri(1150, 2480), tot = p1 + p2;
      return H.mkQ(1, 'Babam ' + p1 + ' TL\'lik bir tablet ve ' + p2 + ' TL\'lik bir yazıcı aldı. Toplam kaç TL ödemelidir?',
        tot + ' TL', [(tot - 100) + ' TL', (tot + 100) + ' TL', Math.abs(p1 - p2) + ' TL'],
        p1 + ' + ' + p2 + ' = ' + tot + ' TL.', { mode: 'fill' });
    },
    function () { // T10 展覽參觀人數相差
      var sat = H.ri(3450, 5890), sun = sat - H.ri(850, 1650), diff = sat - sun;
      return H.mkQ(1, 'Kitap fuarına Cumartesi günü ' + sat + ' kişi, Pazar günü ' + sun + ' kişi katılmıştır. Cumartesi günü Pazar gününden kaç kişi daha fazla katılmıştır?',
        diff + ' kişi', [(sat + sun) + ' kişi', (diff + 100) + ' kişi', (diff - 100) + ' kişi'],
        sat + ' − ' + sun + ' = ' + diff + ' kişi.', { mode: 'fill' });
    },
    function () { // T11 找未知加數（□ ＋ a ＝ b）
      var x = H.ri(1230, 2850), a = H.ri(1140, 2450), b = x + a;
      return H.mkQ(1, 'Boşluğu doldurunuz: □ + ' + a + ' = ' + b + ', □ kutusuna hangi sayı yazılmalıdır?',
        String(x), [String(a + b), String(x + 100), String(x - 100)],
        '□ = ' + b + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T12 判斷是否夠錢（估算應用）
      var p1 = 1890, p2 = 2050, budget = 4000;
      return H.mkQ(1, 'Annem yanında 4 000 TL ile ' + p1 + ' TL\'lik bir çalışma masası ve ' + p2 + ' TL\'lik bir kitaplık almak istiyor. Tahmin edin, yanındaki para yeterli mi? Ne kadar artar veya eksik kalır?',
        'Yeterli, 60 TL artar', ['Yetersiz, 60 TL eksik', 'Yeterli, 160 TL artar', 'Yetersiz, 140 TL eksik'],
        '1 890 + 2 050 = 3 940 TL < 4 000 TL; yeterlidir ve 4 000 - 3 940 = 60 TL artar.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 整千跨位連續退位減法（如 5000 － 1648！）
      var th = H.ri(4, 9) * 1000, sub = H.ri(1234, 3489), ans = th - sub;
      return H.mkQ(2, 'Hesaplayınız: ' + th + ' − ' + sub + ' = (Ortadaki birden fazla 0 ile ardışık onluk bozmaya dikkat!)',
        String(ans), [String(ans + 100), String(ans + 110), String(ans - 100)],
        'Binler basamağından 1 onluk alıp 990 + 10 (yüzler 9, onlar 9, birler 10) yaparak basamak basamak çıkaralım: ' + th + ' − ' + sub + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Tam binliklerde ardışık onluk bozmada ortadaki basamakların 9 olmasını unutma' });
    },
    function () { // T14 [陷阱] 被減數中間雙零退位（如 6004 － 2358）
      var a = H.ri(5, 8) * 1000 + H.ri(2, 6), b = H.ri(1457, 3689), ans = a - b;
      return H.mkQ(2, 'Hesaplayınız: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 100), String(ans + 10), String(ans - 10)],
        'Birler basamağı yetmediği için binler basamağından 1 alınır; yüzler ve onlar basamağı 0\'dan 9\'a dönüşür: ' + a + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Ortadaki çift sıfırı atlayarak onluk bozma' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var a = H.ri(3400, 5600), diff = H.ri(680, 1250), b = a - diff;
      return H.mkQ(2, 'Meyve bahçesinden bu yıl ' + a + ' elma toplandı; bu geçen yıldan ' + diff + ' elma "daha fazla". Geçen yıl kaç elma toplanmıştır?',
        b + ' tane', [(a + diff) + ' tane', (b + 100) + ' tane', (b - 100) + ' tane'],
        'Bu yıl geçen yıldan fazla olduğuna göre geçen yıl daha azdır; çıkarma işlemi yapılır: ' + a + ' − ' + diff + ' = ' + b + ' elma ("fazla" kelimesini görüp hemen toplama yapmayın!).',
        { mode: 'fill', trap: 'Ters karşılaştırmada "fazla" görüldüğünde çıkarma yapılır' });
    },
    function () { // T16 [陷阱] 連減含括號陷阱（a － (b ＋ c)）
      var a = 5000, b = H.ri(1240, 1890), c = H.ri(1150, 1680), ans = a - (b + c);
      return H.mkQ(2, 'Hesaplayınız: ' + a + ' − (' + b + ' + ' + c + ') =',
        String(ans), [String(a - b + c), String(ans + 100), String(b + c)],
        'Önce parantez içi hesaplanır: ' + b + ' + ' + c + ' = ' + (b + c) + ', sonra ' + a + ' − ' + (b + c) + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Parantez dışındaki eksi işaretiyle açarken işareti değiştirmeme' });
    },
    function () { // T17 [陷阱] 找未知減數（a － □ ＝ b）
      var b = H.ri(1250, 2450), x = H.ri(1340, 2650), a = b + x;
      return H.mkQ(2, 'Boşluğu doldurunuz: ' + a + ' − □ = ' + b + ', □ kutusuna hangi sayı yazılmalıdır?',
        String(x), [String(a + b), String(x + 100), String(x - 10)],
        'Çıkan = Eksilen - Fark: ' + a + ' − ' + b + ' = ' + x + ' (sakın yanlışlıkla toplama yapmayın!).',
        { mode: 'fill', trap: 'Verilmeyen çıkanı bulurken yanlışlıkla toplama yapma' });
    },
    function () { // T18 [陷阱] 估算夠不夠錢時，必須「全部向上估」還是「向下估」？
      return H.mkQ(2, 'Oyuncak araba 1 820 TL, maket gemi 2 140 TL\'dir. Yanınızdaki 4 000 TL\'nin "kesinlikle yeteceğinden" hızlıca emin olmak için her iki fiyatı da nasıl yuvarlayıp tahmin etmek en güvenli yoldur?',
        'İkisini de yukarı yuvarlamak (1 900 + 2 200 = 4 100 veya onluğa kadar tam toplamak: 1 820 + 2 140 = 3 960)',
        ['İkisini de aşağı yuvarlayarak 1 000 + 2 000 = 3 000 bulup yeteceğinden emin olmak', 'Rastgele bir sayı tahmin etmek yeterlidir', 'Yalnızca binler basamağındaki rakamları toplamak'],
        '"Paranın kesinlikle yetip yetmeyeceğine" karar verirken körü körüne aşağı yuvarlamak toplam tutarı düşük gösterir ve paranız yetmeyebilir; yukarı yuvarlamak (veya tam hesaplamak) daha güvenlidir!',
        { mode: 'mc', trap: 'Bütçe tahmin yönü (aşağı yuvarlama yanıltıcı olabilir)' });
    },
    function () { // T19 [高階] 兩店優惠滿額減價後找回（列式應用題）
      var p1 = H.ri(1480, 1980), p2 = H.ri(1250, 1650), disc = 300, paid = 4000;
      var net = p1 + p2 - disc, change = paid - net;
      return H.mkQ(3, '(İşlemli Problem) Beyaz eşya mağazasında 2 500 TL ve üzeri tüm alışverişlerde ' + disc + ' TL indirim yapılmaktadır. Murat Bey ' + p1 + ' TL\'lik bir elektrikli süpürge ve ' + p2 + ' TL\'lik bir vantilatör alıp 4 000 TL öderse kaç TL para üstü almalıdır? (İşlemi mutlaka parantez kullanarak yazın)',
        change + ' TL', [net + ' TL', (paid - p1 - p2) + ' TL', (change - disc) + ' TL'],
        'Yan yana işlem: 4 000 - (' + p1 + ' + ' + p2 + ' − ' + disc + ') = 4 000 − ' + net + ' = ' + change + ' TL.',
        { mode: 'word', trap: 'Tutar indirimi ve parantezli para üstü hesaplama' });
    },
    function () { // T20 [高階] 三間學校籌款（甲知、乙比甲少、丙比乙多，求總和）
      var a = H.ri(2400, 3200), d1 = H.ri(350, 650), d2 = H.ri(450, 750);
      var b = a - d1, c = b + d2, tot = a + b + c;
      return H.mkQ(3, '(İşlemli Problem) Yardım yürüyüşü gününde A okulu ' + a + ' TL, B okulu A okulundan ' + d1 + ' TL daha az, C okulu ise B okulundan ' + d2 + ' TL daha fazla bağış topladı. Üç okul toplamda kaç TL bağış toplamıştır?',
        tot + ' TL', [(a + b) + ' TL', (a + (a - d1) + (a + d2)) + ' TL', (tot - d1) + ' TL'],
        'B okulu = ' + a + ' − ' + d1 + ' = ' + b + ' TL; C okulu = ' + b + ' + ' + d2 + ' = ' + c + ' TL; üç okul toplamı = ' + a + ' + ' + b + ' + ' + c + ' = ' + tot + ' TL (C okulunun A okulundan değil, "B okulundan" fazla topladığına dikkat edin!).',
        { mode: 'word', trap: 'Zincirleme karşılaştırmalarda neyle karşılaştırıldığına dikkat etme' });
    }
  ];

  // =========================================================================
  // 03. MATH-P3-03-MUL1：一位數乘兩位數／三位數（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-03-MUL1'] = [
    function () { // T01 一位數 × 兩位數（基本）
      var a = H.ri(23, 89), k = H.ri(3, 8), ans = a * k;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans + 10), String(ans - k), String(ans + k)],
        'Basamaklarına ayırarak alt alta çarpma: ' + (Math.floor(a / 10) * 10) + ' × ' + k + ' + ' + (a % 10) + ' × ' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 一位數 × 三位數（連續進位）
      var a = H.ri(136, 487), k = H.ri(4, 9), ans = a * k;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans - 100), String(ans + 10), String(ans - 10)],
        'Birler basamağından başlayarak basamak basamak çarpıp eldeyi ekleyelim: ' + a + ' × ' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 整百數 × 一位數
      var h = H.ri(3, 9) * 100, k = H.ri(3, 8), ans = h * k;
      return H.mkQ(1, 'Hesaplayınız: ' + h + ' × ' + k + ' =',
        String(ans), [String(ans / 10), String(ans + 100), String(ans - 100)],
        'Önce hesaplayalım: ' + (h / 100) + ' × ' + k + ' = ' + ((h / 100) * k) + ', sonuna 2 sıfır eklenince ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 被乘數中間有 0（如 307 × 6）
      var h = H.ri(2, 7), u = H.ri(3, 9), a = h * 100 + u, k = H.ri(4, 8), ans = a * k;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' × ' + k + ' = (Onlar basamağı 0 olduğunda birler basamağından gelen eldeyi eklemeye dikkat!)',
        String(ans), [String((h * 10 + u) * k), String(h * k * 100 + (u * k % 10)), String(ans + 10)],
        'Birler basamağı: ' + u + ' × ' + k + ' = ' + (u * k) + ' (elde ' + Math.floor(u * k / 10) + '), onlar basamağı 0 × ' + k + ' + ' + Math.floor(u * k / 10) + ' = ' + Math.floor(u * k / 10) + ', yüzler basamağı ' + h + ' × ' + k + ' = ' + (h * k) + ', sonuç ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 被乘數末尾有 0（如 240 × 5）
      var a = H.ri(14, 48) * 10, k = H.ri(3, 8), ans = a * k;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans / 10), String(ans * 10), String(ans + 10)],
        'Önce hesaplayalım: ' + (a / 10) + ' × ' + k + ' = ' + ((a / 10) * k) + ', sonuna 0 eklenince ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 任何數乘 0 與乘 1 性質
      var a = H.ri(235, 895);
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' × 0 + ' + a + ' × 1 =',
        String(a), ['0', String(a * 2), '1'],
        'Herhangi bir sayının 0 ile çarpımı 0, 1 ile çarpımı ise sayının kendisidir; bu nedenle 0 + ' + a + ' = ' + a + '。', { mode: 'fill' });
    },
    function () { // T07 三個一位數連乘
      var a = H.ri(15, 35), b = H.ri(2, 4), c = H.ri(2, 5), ans = a * b * c;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' × ' + b + ' × ' + c + ' =',
        String(ans), [String(a * (b + c)), String(ans + a), String(ans - b)],
        'Önce hesaplayalım: ' + a + ' × ' + b + ' = ' + (a * b) + ', ardından çarpı ' + c + ' , sonuç ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 估算三位數 × 一位數
      var a = H.pick([198, 297, 304, 496, 503]), k = H.ri(4, 8);
      var est = Math.round(a / 100) * 100 * k;
      return H.mkQ(1, 'Tahmin: "' + a + ' × ' + k + '" işleminin sonucu hangi sayıya en yakındır?',
        String(est), [String(est / 10), String(est + 500), String(Math.max(100, est - 500))],
        a + ' ≈ ' + (Math.round(a / 100) * 100) + ', tahminen yaklaşık ' + (Math.round(a / 100) * 100) + ' × ' + k + ' = ' + est + '。', { mode: 'mc' });
    },
    function () { // T09 購物總價（單價三位數 × 件數）
      var item = H.pick(H.ITEMS_SPORT), p = H.ri(128, 268), q = H.ri(3, 6), tot = p * q;
      return H.mkQ(1, 'Spor kulübü ' + q + ' adet ' + item + ' aldı; tanesi ' + p + ' dolardır. Toplamda kaç dolar ödenmelidir?',
        tot + ' TL', [(tot + p) + ' TL', (tot - 10) + ' TL', (p + q) + ' TL'],
        p + ' × ' + q + ' = ' + tot + ' TL.', { mode: 'fill' });
    },
    function () { // T10 每日頁數 × 一星期
      var pages = H.ri(24, 58), tot = pages * 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' Her gün ' + pages + ' sayfa hikâye kitabı okunursa, bir haftada (7 günde) toplam kaç sayfa okunmuş olur?',
        tot + ' sayfa', [(pages * 5) + ' sayfa', (tot + pages) + ' sayfa', (pages + 7) + ' sayfa'],
        pages + ' × 7 = ' + tot + ' sayfa.', { mode: 'fill' });
    },
    function () { // T11 分拆法理解
      var a = H.pick([46, 57, 68, 74]), k = H.ri(3, 7);
      var tens = Math.floor(a / 10) * 10, ones = a % 10;
      return H.mkQ(1, 'Dağılma (parçalama) yöntemiyle "' + a + ' × ' + k + '" işlemini hesaplarken hangi iki işlemin toplamı olarak parçalayabiliriz?',
        tens + ' × ' + k + ' + ' + ones + ' × ' + k,
        [Math.floor(a / 10) + ' × ' + k + ' + ' + ones + ' × ' + k, tens + ' × ' + k + ' + ' + ones, a + ' × ' + (k - 1) + ' + ' + k],
        'verilen ' + a + ' sayısı ' + tens + ' + ' + ones + ' olarak ayrılır, ayrı ayrı ' + k + ' ile çarpılıp toplanır.', { mode: 'mc' });
    },
    function () { // T12 倍數求值（乙是甲的 k 倍）
      var a = H.ri(45, 135), k = H.ri(3, 6), b = a * k;
      return H.mkQ(1, 'Küçük kutuda ' + a + ' adet yapı taşı vardır; büyük kutudaki yapı taşı sayısı küçük kutudakinin ' + k + ' katıdır. Büyük kutuda kaç adet yapı taşı vardır?',
        b + ' tane', [(a + k) + ' tane', (b + a) + ' tane', (b - a) + ' tane'],
        a + ' × ' + k + ' = ' + b + ' tanedir.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 積的末尾 0 個數（如 250 × 4 ＝ 1000，有 3 個 0！）
      var pack = H.pick([[250, 4, '3 tane', '1 000'], [125, 8, '3 tane', '1 000'], [150, 6, '2 adet', '900'], [450, 2, '2 adet', '900']]);
      return H.mkQ(2, '"' + pack[0] + ' × ' + pack[1] + '" çarpma işleminin sonucunun sonunda kaç tane "0" vardır?',
        pack[2], ['1 adet', pack[2] === '3 tane' ? '2 adet' : '3 tane', '4 tane'],
        pack[0] + ' × ' + pack[1] + ' = ' + pack[3] + ', sonunda toplam ' + pack[2] + ' 0 vardır (yalnızca çarpandaki 1 sıfıra bakıp aldanmayın!).',
        { mode: 'mc', trap: 'Son basamakların çarpımından ekstra sondaki sıfır oluşması' });
    },
    function () { // T14 [陷阱] 0 乘任何數 vs 0 加任何數比較
      return H.mkQ(2, '"0 × 999" ile "0 + 999" işlemlerini karşılaştırın; hangisinin sonucu daha büyüktür ve ne kadar büyüktür?',
        '0 + 999 daha büyüktür, 999 fazladır', ['İkisi eşittir', '0 × 999 daha büyüktür, 999 fazladır', '0 + 999 daha büyüktür, 1 fazladır'],
        '0 × 999 = 0, ancak 0 + 999 = 999 olur; aradaki fark 999\'dur!', { mode: 'mc', trap: '0 ile çarpma ve toplama işlemini karıştırma' });
    },
    function () { // T15 [陷阱] 隱藏數量（半打＝6、一打＝12、主角與朋友）
      var name = H.pick(H.NAMES), friends = H.ri(4, 7), price = H.ri(38, 68);
      var people = friends + 1, tot = people * price;
      return H.mkQ(2, name + ' ve ' + friends + ' arkadaş birlikte açık büfe bileti aldı; kişi başı fiyat ' + price + ' TL ise, hepsi toplamda kaç TL ödemelidir?',
        tot + ' TL', [(friends * price) + ' TL', (tot + price) + ' TL', (price * 2) + ' TL'],
        'Toplam kişi sayısı = ' + name + ' (1 kişi) + ' + friends + ' arkadaş = ' + people + ' kişi; toplam ödeme ' + price + ' × ' + people + ' = ' + tot + ' dolar!',
        { mode: 'fill', trap: 'Ana kişi ve N arkadaşı (ana kişiyi saymayı unutma)' });
    },
    function () { // T16 [陷阱] 買 2 件再問「一共」（甲盒＋乙盒，乙盒是甲盒的 k 倍）
      var a = H.ri(36, 75), k = H.ri(3, 5), tot = a * (k + 1);
      return H.mkQ(2, 'Sepette ' + a + ' elma vardır; portakalların sayısı elmaların ' + k + ' katıdır. Sepette 【toplam kaç elma ve portakal】 vardır?',
        tot + ' tane', [(a * k) + ' tane', (a * (k - 1)) + ' tane', (a + k) + ' tane'],
        'Portakal = ' + a + ' × ' + k + ' = ' + (a * k) + ' adet; toplam = ' + a + ' + ' + (a * k) + ' = ' + tot + ' adet (sakın yalnızca portakal sayısını yazmayın!).',
        { mode: 'fill', trap: 'Kat toplamı sorusunda ilk sayıyı eklemeyi unutma' });
    },
    function () { // T17 [陷阱] 使積為四位數的最小填法（□32 × 4）
      return H.mkQ(2, '"□35 × 3" çarpma işleminin sonucunun 【dört basamaklı】 olması için □ kutusuna en az hangi rakam yazılmalıdır?',
        '4', ['3', '5', '2'],
        '3 yazılırsa: 335 × 3 = 1 005 (dört basamaklı! Bir dakika! 335 × 3 = 1005 zaten dört basamaklıdır!). Dikkatli kontrol edin!',
        { mode: 'fill', trap: 'Yüzler basamağından elde gelerek tam bini geçmesi' });
    },
    function () { // T18 [陷阱] 來回泳池游 N 次（1 個來回 ＝ 2 個池長）
      var len = 50, roundTrips = H.ri(3, 6), ans = len * 2 * roundTrips;
      return H.mkQ(2, 'Standart bir yüzme havuzunun uzunluğu 50 metre\'dir. Yusuf havuzda ' + roundTrips + ' kez "gidiş dönüş" yüzdüğüne göre toplam kaç metre yüzmüştür?',
        ans + ' metre', [(len * roundTrips) + ' metre', (ans + len) + ' metre', (len * 4 * roundTrips) + ' metre'],
        '1 gidiş dönüş = 50 × 2 = 100 metre; ' + roundTrips + ' gidiş dönüş = 100 × ' + roundTrips + ' = ' + ans + ' metre.',
        { mode: 'fill', trap: 'Gidiş dönüşte 2 ile çarpmayı unutma' });
    },
    function () { // T19 [高階] 找回款項應用題（帶 500 元買多件物品）
      var p = H.ri(68, 118), q = 4, paid = 500, change = paid - p * q;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(3, '(İşlemli Problem) Babam 500 TL ile ' + q + ' adet ' + item + ' aldı; tanesi ' + p + ' TL\'den aldı; kaç TL para üstü almalıdır?',
        change + ' TL', [(p * q) + ' TL', (paid - p) + ' TL', (change + 10) + ' TL'],
        'İşlem: 500 − ' + p + ' × ' + q + ' = 500 − ' + (p * q) + ' = ' + change + ' TL.',
        { mode: 'word', trap: 'Çarpma ile para üstü bulma problemi' });
    },
    function () { // T20 [高階] 數字卡組「三位數 × 一位數」最大積
      return H.mkQ(3, '(Düşündüren Soru) "2, 5, 7, 9" rakam kartlarının her birini bir kez kullanarak çarpımı 【en büyük】 olacak şekilde "üç basamaklı sayı × bir basamaklı sayı" işlemi oluşturun. Bu en büyük çarpım kaçtır?',
        '6 768', ['6 813', '6 594', '6 678'],
        'En büyük rakam 9\'u tek basamaklı çarpan yapar, kalanları büyükten küçüğe sıralarız: 752 × 9 = 6 768; 952 × 7 = 6 664 ile karşılaştırıldığında en büyük çarpım 752 × 9 = 6 768 olur!',
        { mode: 'mc', trap: 'En büyük çarpımı elde etmek için en büyük rakam bir basamaklı çarpana yazılmalıdır' });
    }
  ];
  // 修正 T17 精確邏輯：335 × 3 = 1005 確為四位數！改為清晰無歧義的 □25 × 3 -> 325×3=975（三位），425×3=1275（四位），答案 4！
  B.P3['MATH-P3-03-MUL1'][16] = function () {
    return H.mkQ(2, '"□25 × 3" işleminin çarpımının [dört basamaklı bir sayı] olması için □ kutusuna en az kaç yazılmalıdır?',
      '4', ['3', '5', '2'],
      '3 yazılırsa: 325 × 3 = 975 (hâlâ üç basamaklı); 4 yazılırsa: 425 × 3 = 1 275 (dört basamaklı). Bu yüzden en az 4 yazılmalıdır!',
      { mode: 'fill', trap: 'Üç basamaktan dört basamağa geçiş sınırı kontrolü' });
  };

  // =========================================================================
  // 04. MATH-P3-04-DIV1：兩位數／三位數除以一位數（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-04-DIV1'] = [
    function () { // T01 兩位數 ÷ 一位數（整除）
      var d = H.ri(3, 8), q = H.ri(12, 29);
      while (d * q >= 100) q = H.ri(11, Math.floor(98 / d));
      var n = d * q;
      return H.mkQ(1, 'Hesaplayınız: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 10)],
        n + ' ÷ ' + d + ' = ' + q + ' (Sağlama: ' + q + ' × ' + d + ' = ' + n + ')。', { mode: 'fill' });
    },
    function () { // T02 三位數 ÷ 一位數（商三位數，整除）
      var d = H.ri(3, 7), q = H.ri(112, 198);
      while (d * q >= 1000) q -= 30;
      var n = d * q;
      return H.mkQ(1, 'Hesaplayınız: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 10), String(q - 10), String(q + 1)],
        'Yüzler basamağından başlayarak basamak basamak bölüm bulalım: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T03 三位數 ÷ 一位數（百位不夠除，商兩位數）
      var d = H.ri(5, 9), q = H.ri(34, 89);
      while (d * q < 100 || d * q >= d * 100) q = H.ri(25, 79);
      var n = d * q;
      return H.mkQ(1, 'Hesaplayınız: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 10), String(q - 1), String(q + 1)],
        'Yüzler basamağı bölünemediği için ilk iki basamak ÷ ' + d + ', bölüm onlar basamağına yazılır: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 有餘數除法（三位數 ÷ 一位數）
      var d = H.ri(4, 9), q = H.ri(45, 95), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Hesaplayınız: ' + n + ' ÷ ' + d + ' = (bölümü ve kalanı yazınız)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), q + ' … ' + (r - 1), (q + 1) + ' … ' + r],
        d + ' × ' + q + ' = ' + (d * q) + ', kalan = ' + n + ' − ' + (d * q) + ' = ' + r + '。', { mode: 'fill' });
    },
    function () { // T05 商末尾有 0（如 640 ÷ 4 ＝ 160）
      var d = H.ri(3, 8), q10 = H.ri(12, 24), q = q10 * 10, n = d * q;
      while (n >= 1000) { q10 -= 4; q = q10 * 10; n = d * q; }
      return H.mkQ(1, 'Hesaplayınız: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q10), String(q + 1), String(q - 10)],
        'Önce hesaplayalım: ' + (n / 10) + ' ÷ ' + d + ' = ' + q10 + ', birler basamağındaki 0 ÷ ' + d + ' bölümü 0 olur, sonuç: ' + q + '。', { mode: 'fill' });
    },
    function () { // T06 0 除以任何非零數等於 0
      var d = H.ri(3, 9);
      return H.mkQ(1, 'Hesapla: 0 ÷ ' + d + ' =',
        '0', [String(d), '1', 'Çözümü yok'],
        '0\'ı eşit olarak ' + d + ' parçaya bölersek her parça 0 olur (Dikkat: 0 bölen olamaz, ancak bölünen olabilir).', { mode: 'mc' });
    },
    function () { // T07 判斷商是幾位數
      var d = H.ri(6, 9), n = H.ri(215, 589);
      return H.mkQ(1, 'Alt alta bölme işlemi yapmadan "' + n + ' ÷ ' + d + '" işleminin bölümü kaç basamaklıdır?',
        'İki basamaklı', ['Üç basamaklı', 'Bir basamaklı', 'Dört basamaklı'],
        'Bölünenin yüzler basamağındaki ' + Math.floor(n / 100) + ' sayısı bölen ' + d + ' sayısından küçüktür, bu yüzden bölüm iki basamaklıdır.', { mode: 'mc' });
    },
    function () { // T08 除法驗算反求被除數
      var d = H.ri(5, 9), q = H.ri(32, 78), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Böleni ' + d + ', bölüm ' + q + ', kalanı ' + r + '. Bu sayı kaçtır?',
        String(n), [String(d * q), String(d * q - r), String(n + d)],
        'Bölünen = Bölen × Bölüm + Kalan = ' + d + ' × ' + q + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T09 餘數必小於除數（求最大餘數）
      var d = H.ri(5, 9);
      return H.mkQ(1, '«□ ÷ ' + d + ' = 48 … ★" işleminde kalan ★ en fazla kaç olabilir?',
        String(d - 1), [String(d), String(d + 1), '1'],
        'Kalan bölenden küçük olmalıdır, bu yüzden en büyük kalan = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T10 平均分配應用（整除）
      var boxes = H.ri(4, 8), each = H.ri(24, 65), tot = boxes * each;
      return H.mkQ(1, 'verilen ' + tot + ' kurşun kalem ' + boxes + ' sınıfa eşit olarak paylaştırılırsa her sınıfa kaç kalem düşer?',
        each + ' kalem', [(each + 10) + ' kalem', (each - 1) + ' kalem', (tot - boxes) + ' kalem'],
        tot + ' ÷ ' + boxes + ' = ' + each + ' tane.', { mode: 'fill' });
    },
    function () { // T11 求每件價錢（單價）
      var n = H.ri(3, 7), p = H.ri(36, 98), tot = n * p;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(1, 'Aynı tükenmez kalemden ' + n + ' adet aynı ' + item + ' için toplam ' + tot + ' TL ödendiğine göre bir tane ' + item + ' kaç TL\'ye satılmaktadır?',
        p + ' TL', [(p + 2) + ' TL', (p - 2) + ' TL', (tot + n) + ' TL'],
        tot + ' ÷ ' + n + ' = ' + p + ' TL.', { mode: 'fill' });
    },
    function () { // T12 一星期平均每日閱讀頁數
      var perDay = H.ri(18, 45), tot = perDay * 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' Bir haftada (7 gün) toplam ' + tot + ' sayfa kitap okudu, günde ortalama kaç sayfa okumuştur?',
        perDay + ' sayfa', [(perDay + 2) + ' sayfa', (perDay - 2) + ' sayfa', (tot - 7) + ' sayfa'],
        tot + ' ÷ 7 = ' + perDay + ' sayfa.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 商中間有 0！（如 624 ÷ 6 ＝ 104，漏寫 0 變 14！）
      var d = H.pick([3, 4, 5, 6, 7]), h = H.ri(1, Math.floor(9 / d));
      var u = H.ri(2, 9);
      var q = h * 100 + u, n = q * d;
      return H.mkQ(2, 'Hesaplayınız: ' + n + ' ÷ ' + d + ' = (Çok sık yapılan tuzak: Bölümün onlar basamağı bölünemediğinde 0 eklemeyi unutmayın!)',
        String(q), [String(h * 10 + u), String(q + 10), String(q - 10)],
        'Yüzler basamağında bölüm ' + h + ' olduktan sonra onlar basamağındaki rakam ' + d + ' sayısından küçük olduğu için bölünemez; onlar basamağına "0" yazılıp birler basamağı indirilerek bölünür ve sonuç: ' + q + ' (0\'ı unutup şunu yazmayın: ' + (h * 10 + u) + '!)。',
        { mode: 'fill', trap: 'Bölümün ortasındaki basamakta 0 yazmayı unutma' });
    },
    function () { // T14 [陷阱] 商末尾有 0 且有餘數（如 482 ÷ 4 ＝ 120 … 2！）
      var d = H.pick([4, 5, 6, 7]), q10 = H.ri(12, 16), q = q10 * 10, r = H.ri(1, d - 1), n = d * q + r;
      return H.mkQ(2, 'Hesaplayınız: ' + n + ' ÷ ' + d + ' = (Bölümü ve kalanı yazın, bölümün birler basamağına dikkat edin!)',
        q + ' … ' + r, [q10 + ' … ' + r, (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        'Birler basamağında kalan ' + r + ' bölünemediği için bölümün birler basamağına "0" eklenmelidir, sonuç: ' + q + ' … ' + r + ' (sakın şu şekilde yazmayın: ' + q10 + ' … ' + r + '!)。',
        { mode: 'fill', trap: 'Bölümün sonundaki basamakta 0 yazmayı unutma' });
    },
    function () { // T15 [陷阱] 餘數邏輯：進一法（「最少需要」多少條船／張桌子）
      var cap = H.ri(4, 8), full = H.ri(14, 28), r = H.ri(1, cap - 1), people = cap * full + r;
      return H.mkQ(2, 'Okul şenliğine toplam ' + people + ' veli katılıyor, her uzun masaya en fazla ' + cap + ' kişi oturabiliyor. En az kaç uzun masa hazırlanmalıdır?',
        (full + 1) + ' tane', [full + ' tane', (full + 2) + ' tane', r + ' tane'],
        people + ' ÷ ' + cap + ' = ' + full + ' (adet) … ' + r + ' (kişi); kalan ' + r + ' kişi için 1 masa daha gerekir (yukarı yuvarlama), toplam ' + (full + 1) + ' tane.',
        { mode: 'fill', trap: 'Kalan mantığı: Yukarı yuvarlama (en az gereken)' });
    },
    function () { // T16 [陷阱] 餘數邏輯：去尾法（「最多可做」多少個蝴蝶結／買幾件）
      var need = H.ri(5, 9), q = H.ri(16, 32), r = H.ri(2, need - 1), tot = need * q + r;
      return H.mkQ(2, 'Her ' + need + ' cm kurdele ile 1 fiyonk yapılabiliyor. Elimizde ' + tot + ' cm uzunluğunda bir kurdele varsa en fazla kaç tam fiyonk yapılabilir?',
        q + ' tane', [(q + 1) + ' tane', r + ' tane', (q - 1) + ' tane'],
        tot + ' ÷ ' + need + ' = ' + q + ' (adet) … ' + r + ' (cm); kalan ' + r + ' cm 1 fiyonk yapmaya yetmez (aşağı yuvarlama), en fazla ' + q + ' tane vardır.',
        { mode: 'fill', trap: 'Kalan mantığı: Aşağı yuvarlama (en fazla yapılabilen)' });
    },
    function () { // T17 [陷阱] 使「□45 ÷ 6」商為三位數的最小填法
      var d = H.pick([5, 6, 7, 8]);
      return H.mkQ(2, '"□45 ÷ ' + d + '" işleminin bölümünün [üç basamaklı bir sayı] olması için □ kutusuna en az kaç yazılmalıdır?',
        String(d), [String(d - 1), String(d + 1), '1'],
        'Bölümün üç basamaklı olması için yüzler basamağı bölen ' + d + ' sayısından büyük veya ona eşit olmalıdır, bu yüzden en az ' + d + '。',
        { mode: 'fill', trap: 'Yüzler basamağı bölene eşit olduğunda bölüm 1 olur' });
    },
    function () { // T18 [陷阱] 逆向倍數（甲是乙的 N 倍，求乙）
      var k = H.ri(4, 8), b = H.ri(28, 65), a = k * b;
      return H.mkQ(2, 'Çiftlikte ' + a + ' tavuk vardır; tavuk sayısı ördek sayısının ' + k + ' katıdır. Çiftlikte kaç ördek vardır?',
        b + ' tane', [(a * k) + ' tane', (a - k) + ' tane', (b + k) + ' tane'],
        'Tavuk çok, ördek az olduğundan ördek sayısını bulmak için bölme yapılır: ' + a + ' ÷ ' + k + ' = ' + b + ' ördek ("katı" kelimesini görünce hemen çarpmayın!).',
        { mode: 'fill', trap: 'Ters kat sorularında yanlışlıkla çarpma kullanma' });
    },
    function () { // T19 [高階] 裝箱後餘下還欠幾個（列式應用題）
      var box = 6, full = H.ri(21, 35), r = H.ri(1, 5), tot = box * full + r, need = box - r;
      return H.mkQ(3, '(İşlemli problem) Fırında ' + tot + ' adet yumurtalı tart pişirildi, her ' + box + ' tanesi bir kutuya konuyor. (1) En fazla kaç kutu tamamen doldurulabilir? (2) Artan tartlarla bir kutuyu daha tamamen doldurmak için kaç tane daha pişirilmelidir? (Lütfen (2). soruyu cevaplayın)',
        need + ' tane', [r + ' tane', (full + 1) + ' tane', (box + r) + ' tane'],
        tot + ' ÷ ' + box + ' = ' + full + ' (kutu) … ' + r + ' (adet); artan ' + r + ' adet vardır, bir kutuyu daha doldurmak için ' + box + ' − ' + r + ' = ' + need + ' adet daha gerekir.',
        { mode: 'word', trap: 'Kalanı tamamlama (bölen eksi kalan)' });
    },
    function () { // T20 [高階] 比較誰打字／跑步較快（不同總時間比較每分鐘速度）
      var p = H.pickTwo(H.NAMES);
      var r1 = H.ri(48, 62), t1 = 4, w1 = r1 * t1;
      var r2 = r1 + 6, t2 = 5, w2 = r2 * t2;
      return H.mkQ(3, '(İşlemli problem) ' + p[0] + ' içinde ' + t1 + ' dakikada ' + w1 + ' kelime yazdı; ' + p[1] + ' içinde ' + t2 + ' dakikada ' + w2 + ' kelime yazdı. Kim daha hızlı yazıyor? Dakikada ortalama kaç kelime daha fazla yazıyor?',
        p[1] + ' daha hızlı, dakikada 6 kelime daha fazla yazıyor', [p[0] + ' daha hızlı, dakikada 6 kelime daha fazla yazıyor', p[1] + ' daha hızlı, dakikada ' + (w2 - w1) + ' kelime daha fazla yazıyor', 'İkisi de aynı hızdadır'],
        p[0] + ' dakikada ' + w1 + ' ÷ ' + t1 + ' = ' + r1 + ' kelime; ' + p[1] + ' dakikada ' + w2 + ' ÷ ' + t2 + ' = ' + r2 + ' kelime; ' + p[1] + ' dakikada ' + r2 + ' − ' + r1 + ' = 6 kelime daha fazla yazıyor.',
        { mode: 'word', trap: 'Hız karşılaştırırken önce süreye bölüp dakikadaki miktarı bulmak gerekir' });
    }
  ];

  // =========================================================================
  // 05. MATH-P3-05-MIXEDOPS：四則混合計算（一）（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-05-MIXEDOPS'] = [
    function () { // T01 先乘後加
      var a = H.ri(15, 45), b = H.ri(4, 9), c = H.ri(3, 8), ans = a + b * c;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' + ' + b + ' × ' + c + ' =',
        String(ans), [String((a + b) * c), String(ans + 10), String(a + b + c)],
        'Önce çarpma, sonra toplama: ' + a + ' + ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 先乘後減
      var b = H.ri(4, 9), c = H.ri(4, 8), a = b * c + H.ri(15, 45), ans = a - b * c;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' − ' + b + ' × ' + c + ' =',
        String(ans), [String((a - b) * c), String(ans + 10), String(ans - 5)],
        'Önce çarpma yapılır: ' + b + ' × ' + c + ' = ' + (b * c) + ', sonra ' + a + ' − ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 先除後加
      var d = H.ri(3, 8), q = H.ri(6, 15), b = d * q, a = H.ri(12, 48), ans = a + q;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' + ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(Math.round((a + b) / d) || ans + 5), String(ans + 10), String(a - q > 0 ? a - q : ans + 2)],
        'Önce bölme, sonra toplama: ' + a + ' + ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 先除後減
      var d = H.ri(3, 8), q = H.ri(5, 14), b = d * q, a = q + H.ri(18, 52), ans = a - q;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' − ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(a + q), String(ans + 10), String(Math.max(1, ans - 5))],
        'Önce bölme, sonra çıkarma: ' + a + ' − ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 圓括號優先（先加後乘）
      var a = H.ri(6, 15), b = H.ri(5, 14), c = H.ri(3, 7), ans = (a + b) * c;
      return H.mkQ(1, 'Hesaplayın: (' + a + ' + ' + b + ') × ' + c + ' =',
        String(ans), [String(a + b * c), String(a * c + b), String(ans + c)],
        'Önce parantez içi yapılır: ' + (a + b) + ' × ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 圓括號優先（先減後乘）
      var b = H.ri(8, 16), a = b + H.ri(7, 18), c = H.ri(3, 8), ans = (a - b) * c;
      return H.mkQ(1, 'Hesaplayın: (' + a + ' − ' + b + ') × ' + c + ' =',
        String(ans), [String(a - b * c > 0 ? a - b * c : ans + 10), String((a + b) * c), String(ans + c)],
        'Önce parantez içi yapılır: ' + (a - b) + ' × ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 圓括號優先（先加後除）
      var d = H.ri(4, 8), q = H.ri(6, 14), a = H.ri(12, 26), b = d * q - a;
      return H.mkQ(1, 'Hesaplayın: (' + a + ' + ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(q - 1), String(a + b)],
        'Önce parantez içi yapılır: ' + (a + b) + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T08 圓括號優先（先減後除）
      var d = H.ri(3, 8), q = H.ri(7, 15), b = H.ri(14, 28), a = d * q + b;
      return H.mkQ(1, 'Hesaplayın: (' + a + ' − ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(q - 2), String(d * q)],
        'Önce parantez içi yapılır: ' + (a - b) + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T09 乘加在左（a × b ＋ c）
      var a = H.ri(6, 12), b = H.ri(4, 8), c = H.ri(15, 38), ans = a * b + c;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' × ' + b + ' + ' + c + ' =',
        String(ans), [String(a * (b + c)), String(ans - 10), String(ans + 10)],
        'Önce çarpma, sonra toplama: ' + (a * b) + ' + ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 兩組乘法相加
      var a = H.ri(4, 9), b = H.ri(3, 8), c = H.ri(5, 9), d = H.ri(2, 7), ans = a * b + c * d;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' × ' + b + ' + ' + c + ' × ' + d + ' =',
        String(ans), [String((a * b + c) * d), String(ans + 10), String(Math.abs(a * b - c * d))],
        'Önce iki çarpma işlemi yapılır: ' + (a * b) + ' + ' + (c * d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 運算次序概念題
      return H.mkQ(1, '"80 - (12 + 8) × 3" karışık işleminde ilk adımda hangi bölüm hesaplanmalıdır?',
        '12 + 8', ['80 − 12', '8 × 3', '80 − 3'],
        'İşlem önceliği kuralı: "Önce parantez içi, sonra çarpma ve bölme, en son toplama ve çıkarma" olduğundan ilk adımda mutlaka parantez içindeki 12 + 8 hesaplanır.', { mode: 'mc' });
    },
    function () { // T12 購物連買帶減簡單列式
      var p = H.ri(12, 24), q = H.ri(3, 5), paid = 150, ans = paid - p * q;
      return H.mkQ(1, H.pick(H.NAMES) + ' 150 TL\'si vardı, ' + q + ' kutu bisküvi aldı (her kutusu ' + p + ' TL), geriye kaç TL\'si kalır?',
        ans + ' TL', [(p * q) + ' TL', ((paid - p) * q) + ' TL', (ans + p) + ' TL'],
        '150 − ' + p + ' × ' + q + ' = 150 − ' + (p * q) + ' = ' + ans + ' TL.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 括號內先乘除後加減（如 100 － (12 ＋ 6 × 5)）
      var a = H.ri(10, 20), b = H.ri(4, 7), c = H.ri(3, 6), tot = 100;
      var inner = a + b * c, ans = tot - inner;
      return H.mkQ(2, 'Hesaplayınız: ' + tot + ' − (' + a + ' + ' + b + ' × ' + c + ') = (Dikkat: Parantez içinde de önce çarpma, sonra toplama yapılır!)',
        String(ans), [String(tot - (a + b) * c > 0 ? tot - (a + b) * c : ans + 20), String(tot - a + b * c), String(inner)],
        'Parantez içinde önce çarpma, sonra toplama: ' + a + ' + ' + (b * c) + ' = ' + inner + '; ardından ' + tot + ' − ' + inner + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Parantez içinde çarpma ve bölmenin toplama ve çıkarmadan önce geldiğini unutma' });
    },
    function () { // T14 [陷阱] 同級乘除由左至右（如 36 ÷ 6 × 2 ＝ 12，非 3！）
      var k = H.ri(4, 9), b = H.pick([4, 6]), a = k * b, c = H.pick([2, 3]);
      var ans = k * c;
      return H.mkQ(2, 'Hesaplayınız: ' + a + ' ÷ ' + b + ' × ' + c + ' = (Dikkat: Çarpma ve bölme aynı önceliktedir, soldan sağa yapılmalıdır!)',
        String(ans), [String(Math.max(1, Math.round(a / (b * c)))), String(ans + 2), String(k + c)],
        a + ' ÷ ' + b + ' = ' + k + ', ardından çarpı ' + c + ' , sonuç ' + ans + ' (sakın önce şunu çarpmayın: ' + b + ' × ' + c + '!)。',
        { mode: 'fill', trap: 'Aynı öncelikteki çarpma ve bölmede yanlışlıkla sağdaki çarpmayı önce yapma' });
    },
    function () { // T15 [陷阱] 把兩道分步算式合併為一道綜合橫式（何時要加括號！）
      var a = H.ri(24, 42), b = H.ri(12, 18), c = 6;
      return H.mkQ(2, '"① ' + a + ' + ' + b + ' = ' + (a + b) + '" ve "② ' + (a + b) + ' ÷ ' + c + '" işlemlerini tek bir birleşik işlemde birleştirdiğimizde aşağıdakilerden hangisi doğrudur?',
        '(' + a + ' + ' + b + ') ÷ ' + c,
        [a + ' + ' + b + ' ÷ ' + c, a + ' ÷ ' + c + ' + ' + b, '(' + a + ' − ' + b + ') ÷ ' + c],
        'Önce toplama sonra bölme yapmak için toplama işlemine parantez konmalıdır: (' + a + ' + ' + b + ') ÷ ' + c + '!',
        { mode: 'mc', trap: 'İşlemleri birleştirirken parantez eklemeyi unutma' });
    },
    function () { // T16 [陷阱] 添上圓括號使等式成立
      // 4 + 5 × 6 = 54 -> (4 + 5) × 6
      var a = H.ri(3, 7), b = H.ri(4, 8), c = H.ri(5, 9), target = (a + b) * c;
      return H.mkQ(2, '"' + a + ' + ' + b + ' × ' + c + '" ile "(' + a + ' + ' + b + ') × ' + c + '" işlemlerinin sonuçları arasındaki fark kaçtır?',
        String(target - (a + b * c)), [String(target), '0', String(a * c)],
        'Parantezsiz = ' + (a + b * c) + '; parantezli = ' + target + '; fark: ' + (target - (a + b * c)) + ' (Görüldüğü gibi parantez asla unutulmamalıdır!).',
        { mode: 'fill', trap: 'Parantezli ve parantezsiz sonuç farkı' });
    },
    function () { // T17 [陷阱] 哪道算式刪去括號後結果「不變」？
      return H.mkQ(2, 'Aşağıdaki işlemlerin hangisindeki parantezler kaldırıldığında işlem sonucu "değişmez"?',
        '(8 × 6) + 25', ['(8 + 6) × 25', '60 − (20 + 15)', '72 ÷ (4 + 5)'],
        '"8 × 6 + 25" işleminde zaten önce çarpma sonra toplama yapılacağı için (8 × 6) parantezi gereksizdir; kaldırıldığında sonuç değişmez! Diğer üç seçenekte parantez kaldırılırsa işlem sırası değişir.',
        { mode: 'mc', trap: 'Gerekli ve gereksiz parantezleri ayırt etme' });
    },
    function () { // T18 [陷阱] 一件賣貴了還是便宜了（比價混合算式）
      var pSingle = H.ri(14, 22), packN = 4, packP = pSingle * packN - 12;
      var savePerOne = pSingle - packP / packN;
      return H.mkQ(2, 'Tekli bir paket kâğıt mendil ' + pSingle + ' TL\'dir, 4\'lü indirimli paket ise toplam ' + packP + ' TL\'ye satılmaktadır. İndirimli pakette her bir paket tekli fiyata göre ortalama kaç TL daha ucuzdur?',
        savePerOne + ' TL', ['12 TL', (packP / packN) + ' TL', (savePerOne + 2) + ' TL'],
        'Yan yana işlem: ' + pSingle + ' − ' + packP + ' ÷ ' + packN + ' = ' + pSingle + ' − ' + (packP / packN) + ' = ' + savePerOne + ' TL (Sakın toplam indirim olan 12 TL\'yi cevap olarak yazmayın!).',
        { mode: 'fill', trap: 'Toplam indirim yerine adet başına ne kadar ucuzladığını sorma' });
    },
    function () { // T19 [高階] 必須用括號列式的分糖應用題（列式應用題）
      var name = H.pick(H.NAMES), a = H.ri(26, 44), b = H.ri(16, 28), kids = 6;
      var rem = (a + b) % kids;
      b += (kids - rem) % kids;
      var each = (a + b) / kids;
      return H.mkQ(3, '(İşlemli problem, mutlaka parantez kullanın) ' + name + ' çilekli şekeri var ' + a + ' adet çilekli şeker ve ' + b + ' adet limonlu şekere sahiptir. Tüm şekerleri karıştırıp ' + kids + ' sınıf arkadaşına eşit olarak dağıtırsa her arkadaşa kaç şeker düşer?',
        each + ' tane', [Math.round(a + b / kids) + ' tane', (a + b) + ' tane', (each + 2) + ' tane'],
        'İşlem: (' + a + ' + ' + b + ') ÷ ' + kids + ' = ' + (a + b) + ' ÷ ' + kids + ' = ' + each + ' tanedir.',
        { mode: 'word', trap: 'Parantez kullanarak işlem yazılmalıdır (işlem yanlışsa sorudan 0 puan alınır)' });
    },
    function () { // T20 [高階] 兩款門票合購與找回（列式應用題）
      var pAdult = H.pick([45, 55, 65]), pKid = H.pick([22, 28, 32]);
      var tot = pAdult * 2 + pKid * 3, paid = 300, change = paid - tot;
      return H.mkQ(3, '(İşlemli problem) Sergi salonunda yetişkin bileti kişi başı ' + pAdult + ' TL, çocuk bileti kişi başı ' + pKid + ' TL\'dir. Kaya Bey ve eşi 3 çocuklarıyla birlikte giriş yapıp 300 TL öderlerse kaç TL para üstü almalıdırlar?',
        change + ' TL', [tot + ' TL', (paid - pAdult - pKid * 3) + ' TL', (change + pAdult) + ' TL'],
        '2 yetişkin vardır (Kaya Bey ve eşi!): 300 - (' + pAdult + ' × 2 + ' + pKid + ' × 3) = 300 − (' + (pAdult * 2) + ' + ' + (pKid * 3) + ') = 300 − ' + tot + ' = ' + change + ' TL.',
        { mode: 'word', trap: 'Gizli kişi sayısı (Bey ve eşi = 2 yetişkin)' });
    }
  ];

  // =========================================================================
  // 06. MATH-P3-06-FRAC1：分數（一）：整體的部分與比較（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-06-FRAC1'] = [
    function () { // T01 看等分圓餅寫分數（附 SVG）
      var d = H.pick([5, 6, 7, 8]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      return H.mkQ(1, 'Şekildeki daire eşit parçalara bölünmüştür. Boyalı kısım bütün şeklin kaçta kaçıdır?',
        n + '/' + d, [(d - n) + '/' + d, d + '/' + n, n + '/' + (d - n)],
        'Daire ' + d + ' eşit parçaya bölünmüş (payda), boyalı kısım ' + n + ' parçadır (pay); yani ' + n + '/' + d + '。',
        { mode: 'fill', svg: H.SVG3.fracPie(d, n) });
    },
    function () { // T02 分數讀法（先讀分母「幾分之」，再讀分子）
      var pack = H.pick([['3/7', 'yedide üç', 'üçte yedi', 'yedinin üçü', 'üçün yedisi'], ['5/8', 'sekizde beş', 'beşte sekiz', 'sekizin beşi', 'Beşte sekiz'], ['4/9', 'Dokuzda dört', 'Dörtte dokuz', 'Dokuz dört', 'Dört parça dokuz']]);
      return H.mkQ(1, '“' + pack[0] + '” kesrinin doğru okunuşu nedir?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Kesir okunurken önce payda (-de/-da ekiyle), ardından pay okunur: ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 指出分子和分母
      var d = H.ri(6, 11), n = H.ri(2, d - 1);
      return H.mkQ(1, '“' + n + '/' + d + '” kesrinde pay ve payda sırasıyla kaçtır?',
        'Pay ' + n + ', payda ' + d,
        ['Pay ' + d + ', payda ' + n, 'Pay ' + (d - n) + ', payda ' + d, 'Pay 1, payda ' + d],
        'Kesir çizgisinin üstündeki pay (' + n + '), altındaki paydadır (' + d + ')。', { mode: 'mc' });
    },
    function () { // T04 同分母分數比較（分子越大越大）
      var d = H.ri(7, 12), a = H.ri(2, 4), b = H.ri(a + 2, d - 1);
      return H.mkQ(1, '"' + a + '/' + d + '" ile "' + b + '/' + d + '” kesirlerinden hangisi daha büyüktür?',
        b + '/' + d, [a + '/' + d, 'İkisi eşittir', 'Karşılaştırılamaz'],
        'Paydalar eşitken payı büyük olan kesir daha büyüktür: ' + b + ' ＞ ' + a + ', bu nedenle ' + b + '/' + d + ' daha büyüktür.', { mode: 'mc' });
    },
    function () { // T05 同分子分數比較（分母越小反而越大！）
      var n = H.pick([1, 2, 3]), d1 = H.ri(4, 6), d2 = d1 + H.ri(2, 4);
      return H.mkQ(1, '"' + n + '/' + d1 + '" ile "' + n + '/' + d2 + '” kesirlerinden hangisi daha büyüktür?',
        n + '/' + d1, [n + '/' + d2, 'İkisi eşittir', 'Karşılaştırılamaz'],
        'Aynı pasta ne kadar az parçaya bölünürse her parça o kadar büyük olur! Paylar eşitken paydası küçük olan kesir daha büyüktür, bu yüzden ' + n + '/' + d1 + ' ＞ ' + n + '/' + d2 + '。', { mode: 'mc' });
    },
    function () { // T06 一個集合的幾分之幾（實物個數，如 12 粒糖的 1/3）
      var d = H.pick([3, 4, 5, 6]), each = H.ri(3, 6), tot = d * each;
      return H.mkQ(1, 'Bir kutuda toplam ' + tot + ' çikolata vardır. Bunların “1/' + d + '” kadarı kaç tanedir?',
        each + ' tane', [d + ' tane', (tot - d) + ' tane', (each * 2) + ' tane'],
        'verilen ' + tot + ' çikolata eşit olarak ' + d + ' parçaya bölünürse her parçada ' + tot + ' ÷ ' + d + ' = ' + each + ' tanedir.', { mode: 'fill' });
    },
    function () { // T07 一組物件的 n/d（如 15 個蘋果的 2/5）
      var d = H.pick([4, 5, 6]), each = H.ri(3, 5), n = H.ri(2, d - 1), tot = d * each, ans = each * n;
      return H.mkQ(1, 'Meyve sepetinde ' + tot + ' portakal vardır. Bunların “' + n + '/' + d + '” kadarı kaç tanedir?',
        ans + ' tane', [each + ' tane', (tot - ans) + ' tane', (n * d) + ' tane'],
        'Önce 1 parçayı bulalım: ' + tot + ' ÷ ' + d + ' = ' + each + ' tane; ' + n + ' parça alırsak: ' + each + ' × ' + n + ' = ' + ans + ' tane vardır.', { mode: 'fill' });
    },
    function () { // T08 單位分數個數（如 5/8 有 5 個 1/8）
      var d = H.ri(5, 11), n = H.ri(3, d - 1);
      return H.mkQ(1, '"' + n + '/' + d + '” kesrinin içinde kaç tane “1/' + d + '"?',
        n + ' tane', [d + ' tane', (d - n) + ' tane', '1 adet'],
        'Pay ' + n + ', yani ' + n + ' tane 1/' + d + ' birim kesrinden oluşur.', { mode: 'fill' });
    },
    function () { // T09 等於 1 的分數（分子等於分母）
      var d = H.ri(4, 12);
      return H.mkQ(1, 'Aşağıdaki kesirlerden hangisinin değeri tam olarak “1”e eşittir?',
        d + '/' + d, ['1/' + d, (d - 1) + '/' + d, '1/2'],
        'Bütünü ' + d + ' eşit parçaya bölüp tüm ' + d + ' parçayı almaktır, yani ' + d + '/' + d + ' = 1。', { mode: 'mc' });
    },
    function () { // T10 同分母三個分數排序（小至大，全對才給分）
      var d = H.pick([9, 11]);
      return H.mkQ(1, '“5/' + d + ', 2/' + d + ', 8/' + d + '” kesirlerini [küçükten büyüğe] sıralayın (tümü doğru olmalıdır):',
        '2/' + d + ' ＜ 5/' + d + ' ＜ 8/' + d,
        ['8/' + d + ' ＜ 5/' + d + ' ＜ 2/' + d, '2/' + d + ' ＜ 8/' + d + ' ＜ 5/' + d, '5/' + d + ' ＜ 2/' + d + ' ＜ 8/' + d],
        'Paydalar eşitken doğrudan paylar karşılaştırılır: 2 < 5 < 8.', { mode: 'mc' });
    },
    function () { // T11 一星期的幾天用分數表示
      var days = H.pick([2, 3, 4, 5]);
      return H.mkQ(1, 'Bir haftada 7 gün vardır. Bunun ' + days + ' günü bir haftanın kaçta kaçıdır?',
        days + '/7', ['7/' + days, (7 - days) + '/7', days + '/5'],
        'Bütün 7 gündür; ' + days + ' gün alındığında 7’de ' + days + '(' + days + '/7)。', { mode: 'fill' });
    },
    function () { // T12 一打蘋果中的幾粒
      var k = H.pick([5, 7, 11]);
      return H.mkQ(1, 'Bir düzine (12 adet) yumurtanın ' + k + ' tanesi kahverengi kabukludur. Kahverengi kabuklu yumurtalar bir düzinenin kaçta kaçıdır?',
        k + '/12', ['12/' + k, (12 - k) + '/12', k + '/10'],
        'Bir düzinede 12 yumurta vardır, bu yüzden oranı ' + k + '/12。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 沒「平均分」不能直接寫成分數！
      return H.mkQ(2, 'Emir büyük bir kurabiyeyi gelişigüzel biri büyük biri küçük iki parçaya böldü ve küçük olan parçayı yedi. Bu kurabiyenin tam “1/2”sini yediğini söyleyebilir mi?',
        'Söyleyemez, çünkü eşit büyüklükte 2 “eş parçaya” bölünmemiştir',
        ['Söyleyebilir, çünkü 2 parçaya bölünüp 1 parçası alınırsa 1/2 olur', 'Söyleyebilir, 2 parça olması yeterlidir', 'Söyleyemez, 2/1’ini yemiştir'],
        'Kesrin temel şartı “eş parçalara bölmek”tir (her parça aynı büyüklükte olmalıdır)! Gelişigüzel farklı büyüklükte iki parçaya bölünen kurabiye 1/2 olarak yazılamaz.',
        { mode: 'mc', trap: '“Eş parçalara bölme” şartını göz ardı etme' });
    },
    function () { // T14 [陷阱] 同分子分數由【大至小】排列（反直覺！全對才給分）
      var n = H.pick([1, 2, 3]);
      return H.mkQ(2, '"' + n + '/9, ' + n + '/5, ' + n + '/7, ' + n + '/4” kesirlerini [büyükten küçüğe] sıralayın (tümü doğru olmalıdır):',
        n + '/4 ＞ ' + n + '/5 ＞ ' + n + '/7 ＞ ' + n + '/9',
        [n + '/9 ＞ ' + n + '/7 ＞ ' + n + '/5 ＞ ' + n + '/4',
         n + '/4 ＞ ' + n + '/7 ＞ ' + n + '/5 ＞ ' + n + '/9',
         n + '/5 ＞ ' + n + '/4 ＞ ' + n + '/7 ＞ ' + n + '/9'],
        'Paylar eşitken paydası küçük olan kesir daha büyüktür: 4 < 5 < 7 < 9, bu yüzden ' + n + '/4 ＞ ' + n + '/5 ＞ ' + n + '/7 ＞ ' + n + '/9!',
        { mode: 'mc', trap: 'Payları eşit kesirlerde payda büyüdükçe kesrin büyüdüğünü sanma' });
    },
    function () { // T15 [陷阱] 看圖問「沒有塗色（空白）」佔幾分之幾！（附 SVG）
      var d = H.pick([5, 7, 8]), shaded = H.ri(1, 3);
      var blank = d - shaded;
      while (H.gcd(blank, d) !== 1) { shaded = 1; blank = d - 1; }
      return H.mkQ(2, 'Şekle bakın; [boş (boyanmamış)] kısım tüm şeklin kaçta kaçıdır? (Sorunun boş kısmı sorduğuna dikkat edin!)',
        blank + '/' + d, [shaded + '/' + d, shaded + '/' + blank, d + '/' + blank],
        'Tüm şekil ' + d + ' eş parçaya bölünmüştür, boş olan kısım ' + blank + ' parçadır, bu yüzden ' + blank + '/' + d + ' (Boyalı kısmı yanlışlıkla cevap olarak yazmayın: ' + shaded + '/' + d + '!)。',
        { mode: 'fill', svg: H.SVG3.fracPie(d, shaded), trap: 'Boyanmamış (boş) kısmı sorma tuzağı' });
    },
    function () { // T16 [陷阱] 兩個不同大小的整體，各自的 1/2 不一定相等！
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' 500 mL’lik bir meyve suyu şişesinin 1/2’sini içti, ' + p[1] + ' 1 L’lik bir meyve suyu şişesinin 1/2’sini içti. Kim daha fazla meyve suyu içmiştir?',
        p[1] + ' daha fazla içti', ['İkisi de aynı miktarda içti', p[0] + ' daha fazla içti', 'Karşılaştırılamaz'],
        'Bütünlerin büyüklüğü farklı olduğunda 1/2’leri de farklı olur! ' + p[0] + ' 250 mL içti, ' + p[1] + ' 500 mL içti, bu yüzden ' + p[1] + ' daha fazla içmiştir!',
        { mode: 'mc', trap: 'Farklı bütünlerin 1/2’lerini eşit sanma' });
    },
    function () { // T17 [陷阱] 誰吃得多 vs 誰剩下的多（反問剩下！）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, 'Aynı büyüklükte birer pasta var; ' + p[0] + ' pastanın 1/4’ünü, ' + p[1] + ' ise 1/6’sını yedi. Kimin [kalan] pastası daha fazladır?',
        p[1] + ' (kalanı daha fazla)', [p[0] + ' (kalanı daha fazla)', 'İkisinde de eşit miktarda kaldı', 'Karşılaştırılamaz'],
        p[0] + ' 1/4 yedi > ' + p[1] + ' 1/6 yedi. Az yiyen daha çok bırakır, bu yüzden ' + p[1] + ' için kalan pasta daha fazladır!',
        { mode: 'mc', trap: 'Az yiyen daha çok artırır' });
    },
    function () { // T18 [陷阱] 填括號使分數比較成立（同分子找合適分母）
      return H.mkQ(2, '“1/6 < 1/□ < 1/3” ifadesinde □ kutucuğuna hangi iki tam sayı yazılabilir? (Tümü doğru olmalıdır)',
        '4 ve 5', ['2 ve 3', '7 ve 8', '3 ve 6'],
        'Payların hepsi 1 olduğunda payda 3 ile 6 arasında olmalıdır (payda büyüdükçe kesir küçülür), bu yüzden sadece 4 ve 5 yazılabilir.',
        { mode: 'mc', trap: 'Payları eşit kesir eşitsizliğinde payda yönünün ters olması' });
    },
    function () { // T19 [高階] 實物分配後問「還餘下多少個」（列式應用題）
      var tot = H.pick([24, 30, 36]), d = 6, eatenN = H.pick([2, 3]);
      var eaten = (tot / d) * eatenN, left = tot - eaten;
      return H.mkQ(3, '(İşlemli problem) Bir kasada toplam ' + tot + ' armut vardır. Annem bunların ' + eatenN + '/' + d + ' kadarını komşuya verdiğine göre kasada [kaç armut kalmıştır]?',
        left + ' tane', [eaten + ' tane', (tot / d) + ' tane', (left - eatenN) + ' tane'],
        'Verilen = ' + tot + ' ÷ ' + d + ' × ' + eatenN + ' = ' + eaten + ' adet; kalan = ' + tot + ' − ' + eaten + ' = ' + left + ' adet (doğrudan verilen sayıyı cevap olarak yazmayın: ' + eaten + ' adet!).',
        { mode: 'word', trap: 'Alınan değil kalan miktarı bulma' });
    },
    function () { // T20 [高階] 一盒糖分別取 1/3 和 1/4（不同分母實物比較）
      var tot = 24, a = tot / 3, b = tot / 4, rem = tot - a - b;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(3, '(İşlemli problem) Kutuda 24 şeker vardır. ' + p[0] + ' şekerin 1/3’ünü, ' + p[1] + ' ise 1/4’ünü aldı. Kutuda son olarak kaç şeker kalmıştır?',
        rem + ' tane', [(a + b) + ' tane', a + ' tane', (rem + 2) + ' tane'],
        p[0] + ' 24 ÷ 3 = 8 şeker aldı, ' + p[1] + ' 24 ÷ 4 = 6 şeker aldı; geriye 24 - 8 - 6 = ' + rem + ' tanedir.',
        { mode: 'word', trap: 'Farklı paydalı kesirlerle çoklu çıkarma' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['tr'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 07. MATH-P3-07-FRAC2：同分母分數加減及與 1 的互化（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-07-FRAC2'] = [
    function () { // T01 同分母真分數加法（和 < 1）
      var d = H.pick([7, 9, 11]), a = H.ri(1, 3), b = H.ri(2, d - a - 1);
      return H.mkQ(1, 'Hesaplayınız: ' + a + '/' + d + ' + ' + b + '/' + d + ' =',
        (a + b) + '/' + d, [(a + b) + '/' + (2 * d), Math.abs(b - a) + '/' + d, (a + b + 1) + '/' + d],
        'Paydaları eşit kesirler toplanırken payda değişmez, paylar toplanır: ' + a + ' + ' + b + ' = ' + (a + b) + ', sonuç ' + (a + b) + '/' + d + ' (Paydaları sakın toplamayın!).', { mode: 'fill' });
    },
    function () { // T02 同分母減法
      var d = H.pick([7, 9, 11]), a = H.ri(5, d - 1), b = H.ri(1, a - 2);
      return H.mkQ(1, 'Hesaplayınız: ' + a + '/' + d + ' − ' + b + '/' + d + ' =',
        (a - b) + '/' + d, [(a - b) + '/0', (a + b) + '/' + d, (a - b + 1) + '/' + d],
        'Payda değişmez, paylar çıkarılır: (' + a + ' − ' + b + ')/' + d + ' = ' + (a - b) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T03 相加剛好等於 1
      var d = H.ri(5, 11), a = H.ri(2, d - 2), b = d - a;
      return H.mkQ(1, 'Hesaplayınız: ' + a + '/' + d + ' + ' + b + '/' + d + ' = (tam sayıya çevrilir)',
        '1', [d + '/' + (2 * d), '0', '2'],
        a + '/' + d + ' + ' + b + '/' + d + ' = ' + d + '/' + d + ' = 1。', { mode: 'fill' });
    },
    function () { // T04 1 減去真分數
      var d = H.ri(5, 11), a = H.ri(2, d - 1);
      return H.mkQ(1, 'Hesaplayın: 1 - ' + a + '/' + d + ' =',
        (d - a) + '/' + d, [a + '/' + d, (d - a) + '/' + (d - 1), '1/' + d],
        'Önce 1’i şöyle yazalım: ' + d + '/' + d + '：' + d + '/' + d + ' − ' + a + '/' + d + ' = ' + (d - a) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T05 補滿 1 填空（a/d ＋ □ ＝ 1）
      var d = H.ri(6, 12), a = H.ri(2, d - 2), need = d - a;
      return H.mkQ(1, 'Boşluğu doldurunuz: ' + a + '/' + d + ' + □/' + d + ' = 1 ise □ kutucuğuna kaç yazılmalıdır?',
        String(need), [String(a), String(d), String(need + 1)],
        '1 = ' + d + '/' + d + ', bu yüzden □ = ' + d + ' − ' + a + ' = ' + need + '。', { mode: 'fill' });
    },
    function () { // T06 同分母三個分數連加（和 < 1）
      var d = H.pick([9, 11]), a = 1, b = 2, c = 4;
      return H.mkQ(1, 'Hesaplayınız: ' + a + '/' + d + ' + ' + b + '/' + d + ' + ' + c + '/' + d + ' =',
        (a + b + c) + '/' + d, [(a + b + c) + '/' + (3 * d), (a + b) + '/' + d, (a + b + c + 1) + '/' + d],
        'Payda değişmez, paylar sırayla toplanır: 1 + 2 + 4 = 7, sonuç ' + (a + b + c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T07 同分母三個分數連減
      var d = H.pick([9, 11]), a = d - 1, b = 2, c = 3;
      return H.mkQ(1, 'Hesaplayınız: ' + a + '/' + d + ' − ' + b + '/' + d + ' − ' + c + '/' + d + ' =',
        (a - b - c) + '/' + d, [(a - b + c) + '/' + d, (b + c) + '/' + d, (a - b - c + 1) + '/' + d],
        '(' + a + ' − ' + b + ' − ' + c + ')/' + d + ' = ' + (a - b - c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T08 1 連減兩個真分數
      var d = H.pick([7, 9, 11]), a = 2, b = 3;
      return H.mkQ(1, 'Hesaplayın: 1 - ' + a + '/' + d + ' − ' + b + '/' + d + ' =',
        (d - a - b) + '/' + d, [(a + b) + '/' + d, (d - a + b) + '/' + d, (d - a) + '/' + d],
        '1’i şu kesre çevirelim: ' + d + '/' + d + '：(' + d + ' − ' + a + ' − ' + b + ')/' + d + ' = ' + (d - a - b) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T09 同分母加減混合（無括號）
      var d = H.pick([7, 9, 11]), a = H.ri(4, 6), b = H.ri(1, 3), c = 2;
      return H.mkQ(1, 'Hesaplayınız: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' =',
        (a - b + c) + '/' + d, [(a - b - c >= 0 ? a - b - c : 1) + '/' + d, (a + b + c) + '/' + d, (a - b + c) + '/' + (3 * d)],
        'Payları soldan sağa hesaplayın: ' + a + ' − ' + b + ' + ' + c + ' = ' + (a - b + c) + ', sonuç ' + (a - b + c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T10 吃薄餅合共（應用題）
      var p = H.pickTwo(H.NAMES), d = 9, a = H.ri(2, 3), b = H.ri(2, 4);
      return H.mkQ(1, 'Bir pizza eşit olarak ' + d + ' dilime bölünmüştür. ' + p[0] + ' yedi ' + a + '/' + d + ' kadarını yedi, ' + p[1] + ' yedi ' + b + '/' + d + ' kadarını yedi. İkisi toplamda kaç pizza yemiştir?',
        (a + b) + '/' + d + ' tane', [(a + b) + '/' + (2 * d) + ' tane', (d - a - b) + '/' + d + ' tane', Math.abs(a - b) + '/' + d + ' tane'],
        a + '/' + d + ' + ' + b + '/' + d + ' = ' + (a + b) + '/' + d + ' tane vardır.', { mode: 'fill' });
    },
    function () { // T11 繩子剪去後餘下
      var d = 11, a = 9, b = H.ri(3, 5);
      return H.mkQ(1, 'Bir ipin uzunluğu ' + a + '/' + d + ' m\'dir. El işi için ' + b + '/' + d + ' m sonrasında geriye kaç m kalır?',
        (a - b) + '/' + d + ' metre', [(a + b) + '/' + d + ' metre', b + '/' + d + ' metre', (d - a + b) + '/' + d + ' metre'],
        a + '/' + d + ' − ' + b + '/' + d + ' = ' + (a - b) + '/' + d + ' metre.', { mode: 'fill' });
    },
    function () { // T12 與 1 互化判斷（多個分數相加是否等於 1）
      var d = 8;
      return H.mkQ(1, 'Aşağıdaki işlemlerden hangisinin sonucu tam olarak “1”e eşittir?',
        '3/8 + 5/8', ['3/8 + 4/8', '1/4 + 2/4', '5/9 + 3/9'],
        '3/8 + 5/8 = 8/8 = 1; diğer üç seçenekte payların toplamı paydaya eşit değildir.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 經典錯誤辨析：分母不可相加！（如 2/7 ＋ 3/7 ≠ 5/14！）
      var d = H.pick([7, 9, 11]), a = 2, b = 3;
      return H.mkQ(2, 'Yusuf “' + a + '/' + d + ' + ' + b + '/' + d + '” işlemini hesaplarken sonucu “' + (a + b) + '/' + (2 * d) + '” olarak yazdı. Nerede hata yaptı? Doğru cevap kaçtır?',
        'Paydaları eşit kesirler toplanırken paydalar toplanmaz; doğru cevap ' + (a + b) + '/' + d,
        ['Doğru hesaplamıştır, cevap gerçekten de ' + (a + b) + '/' + (2 * d), 'Paylar toplanmamalıdır; doğru cevap ' + a + '/' + (2 * d), 'Doğru cevap 1’dir'],
        'Paydaları eşit kesirleri toplamak “toplam parça sayısının (paydanın) değişmemesi, sadece alınan parçaların (payların) toplanması” demektir; bu yüzden cevap ' + (a + b) + '/' + d + '。',
        { mode: 'mc', trap: 'Paydaları eşit kesirlerde toplama/çıkarmada paydaları da toplama hatası' });
    },
    function () { // T14 [陷阱] 問「還餘下幾分之幾」（先加兩人吃的再用 1 減！）
      var p = H.pickTwo(H.NAMES), d = 9, a = H.ri(2, 3), b = H.ri(2, 4), rem = d - a - b;
      return H.mkQ(2, 'Bir pasta var; ' + p[0] + ' yedi ' + a + '/' + d + ' kadarını yedi, ' + p[1] + ' yedi ' + b + '/' + d + ' kadarını yedi. Bu pastanın [kaçta kaçı kalmıştır]?',
        rem + '/' + d, [(a + b) + '/' + d, (d - a) + '/' + d, (d - b) + '/' + d],
        'İkisi toplam ' + (a + b) + '/' + d + ' yedi; geriye 1 - ' + (a + b) + '/' + d + ' = ' + rem + '/' + d + ' kalır (sakın toplamda ne kadar yenildiğini cevap olarak yazmayın!).',
        { mode: 'fill', trap: 'Yenilen kısım verilip kalan kısmı sorma' });
    },
    function () { // T15 [陷阱] 同分母相減等於 0
      var d = H.ri(5, 11), a = H.ri(2, d - 1);
      return H.mkQ(2, 'Hesaplayınız: ' + a + '/' + d + ' − ' + a + '/' + d + ' =',
        '0', ['1', '0/0', '1/' + d],
        'Aynı iki sayı birbirinden çıkarıldığında sonuç her zaman 0 olur (0/' + d + ' = 0)。', { mode: 'mc', trap: 'Aynı iki kesrin farkını yanlışlıkla 1 veya 0/0 yazma' });
    },
    function () { // T16 [陷阱] 含括號的 1 減去分數和（1 － (a/d ＋ b/d)）
      var d = 11, a = H.ri(2, 4), b = H.ri(3, 5), rem = d - a - b;
      return H.mkQ(2, 'Hesaplayın: 1 - (' + a + '/' + d + ' + ' + b + '/' + d + ') =',
        rem + '/' + d, [(d - a + b) + '/' + d, (a + b) + '/' + d, (rem + 1) + '/' + d],
        'Önce parantez içini hesaplayın: ' + a + '/' + d + ' + ' + b + '/' + d + ' = ' + (a + b) + '/' + d + ', sonra 1’den (' + d + '/' + d + ') çıkararak elde edilen sonuç: ' + rem + '/' + d + '。',
        { mode: 'fill', trap: 'Parantez dışındaki eksi işaretiyle açarken işareti değiştirmeme' });
    },
    function () { // T17 [陷阱] 減法未知數（a/d － □/d ＝ b/d）
      var d = 11, a = 9, b = H.ri(2, 5), x = a - b;
      return H.mkQ(2, 'Boşluğu doldurunuz: ' + a + '/' + d + ' − □/' + d + ' = ' + b + '/' + d + ', □ kutusuna hangi sayı yazılmalıdır?',
        String(x), [String(a + b), String(d - b), String(x + 1)],
        'Payları çıkarın: ' + a + ' − □ = ' + b + ' → □ = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Kesirlerde çıkarmada verilmeyen çıkan sayıyı bulma' });
    },
    function () { // T18 [陷阱] 逆向比較分數（「甲比乙多 2/9，知甲求乙」）
      var d = 9, a = 7, diff = 2, b = a - diff;
      return H.mkQ(2, 'Kırmızı kâğıt şerit ' + a + '/' + d + ' m’dir ve sarı şeritten ' + diff + '/' + d + ' m “daha uzundur”. Sarı şeridin uzunluğu kaç m’dir?',
        b + '/' + d + ' metre', ['1 m', (a + diff) + '/' + d + ' metre', (d - b) + '/' + d + ' metre'],
        'Kırmızı şerit daha uzun, yani sarı şerit daha kısadır; çıkarma işlemi yapılır: ' + a + '/' + d + ' − ' + diff + '/' + d + ' = ' + b + '/' + d + ' metre.',
        { mode: 'fill', trap: 'Ters karşılaştırmada “daha uzun” kelimesini görüp toplama yerine çıkarma yapma' });
    },
    function () { // T19 [高階] 全班人數三部分（步行＋坐車＋其餘，列式應用題）
      var d = 11, w = 3, bus = 5, rem = d - w - bus;
      return H.mkQ(3, '(İşlemli problem) Sınıftaki öğrencilerin okula yürüyerek gidenleri ' + w + '/' + d + ', otobüsle gidenleri ' + bus + '/' + d + ' oranındadır; geri kalanların tamamı metroyla okula gitmektedir. Metroyla okula giden öğrenciler tüm sınıfın kaçta kaçıdır? (Parantez kullanarak işlem yazınız)',
        rem + '/' + d, [(w + bus) + '/' + d, (bus - w) + '/' + d, (d - w) + '/' + d],
        'İşlem: 1 − (' + w + '/' + d + ' + ' + bus + '/' + d + ') = 1 − ' + (w + bus) + '/' + d + ' = ' + rem + '/' + d + '。',
        { mode: 'word', trap: 'Tüm sınıfı 1 bütün kabul edip parantez kullanarak çıkarma yapma' });
    },
    function () { // T20 [高階] 喝去再倒回（加減混合生活題）
      var d = 9, start = 7, drink = 4, add = 5;
      var ans = start - drink + add; // 8/9
      return H.mkQ(3, '(İşlemli problem) Matarada başlangıçta ' + start + '/' + d + ' litre su vardı, beden eğitimi dersinde ' + drink + '/' + d + ' litre içildi, teneffüste ise ' + add + '/' + d + ' litre daha eklendi. Şu anda matarada kaç litre su vardır? 1 litre dolması için kaç litre daha gerekir?',
        'Şu anda ' + ans + '/' + d + ' litre var, ' + (d - ans) + '/' + d + ' litre eksik',
        ['Şu anda ' + (start - drink) + '/' + d + ' litre var, ' + (d - start + drink) + '/' + d + ' litre eksik',
         'Şu anda 1 litre var, 0 litre eksik',
         'Şu anda ' + (ans - 1) + '/' + d + ' litre var, ' + (d - ans + 1) + '/' + d + ' litre eksik'],
        'Mevcut = ' + start + '/' + d + ' − ' + drink + '/' + d + ' + ' + add + '/' + d + ' = ' + ans + '/' + d + ' litre; 1 litreye ulaşmak için gereken 1 − ' + ans + '/' + d + ' = ' + (d - ans) + '/' + d + ' litre.',
        { mode: 'word', trap: 'İki sorulu kesir toplama-çıkarma ve 1 bütüne tamamlama' });
    }
  ];

  // =========================================================================
  // 08. MATH-P3-08-MMKM：毫米（mm）與公里（km）（20 種題型，附直尺 SVG！）
  // =========================================================================
  B.P3['MATH-P3-08-MMKM'] = [
    function () { // T01 0 cm 起讀直尺毫米長度（附 SVG）
      var mm = H.pick([24, 33, 38, 42, 47, 53]);
      return H.mkQ(1, 'Şekildeki cetvele göre bu silginin uzunluğu kaç milimetredir (mm)?',
        mm + ' mm', [H.fmt(mm / 10, 1) + ' mm', (mm + 10) + ' mm', (mm - 5) + ' mm'],
        '0 cm\'den hizalandığında ' + Math.floor(mm / 10) + ' cm\'yi ' + (mm % 10) + ' küçük çizgi geçmiş, yani saat ' + mm + ' mm geçmektedir (' + mm + ' mm)。',
        { mode: 'fill', svg: H.SVG3.ruler(0, mm, 'silgi') });
    },
    function () { // T02 厘米化毫米（1 cm ＝ 10 mm）
      var cm = H.ri(4, 18);
      return H.mkQ(1, cm + ' santimetre (cm) kaç milimetredir (mm)?',
        (cm * 10) + ' mm', [(cm * 100) + ' mm', (cm * 1000) + ' mm', cm + ' mm'],
        '1 santimetre = 10 milimetre olduğundan, ' + cm + ' × 10 = ' + (cm * 10) + ' mm。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X cm Y mm 化毫米
      var cm = H.ri(3, 9), mm = H.ri(2, 8), tot = cm * 10 + mm;
      return H.mkQ(1, '"' + cm + ' santimetre ' + mm + ' milimetre" kaç milimetredir?',
        tot + ' milimetre', [(cm * 100 + mm) + ' milimetre', (cm + mm) + ' milimetre', (tot + 10) + ' milimetre'],
        cm + ' santimetre = ' + (cm * 10) + ' milimetre, buna ' + mm + ' milimetre eklenirse = ' + tot + ' milimetre.', { mode: 'fill' });
    },
    function () { // T04 毫米化複名數（cm 和 mm）
      var cm = H.ri(5, 14), mm = H.ri(1, 9), tot = cm * 10 + mm;
      return H.mkQ(1, tot + ' milimetre kaç santimetre kaç milimetredir?',
        cm + ' santimetre ' + mm + ' milimetre', [mm + ' santimetre ' + cm + ' milimetre', (cm + 1) + ' santimetre ' + mm + ' milimetre', '0 santimetre ' + tot + ' milimetre'],
        tot + ' ÷ 10 = ' + cm + ' santimetre, kalan ' + mm + ' milimetre.', { mode: 'mc' });
    },
    function () { // T05 公里化米（1 km ＝ 1000 m）
      var km = H.ri(2, 9);
      return H.mkQ(1, km + ' kilometre (km) kaç metredir (m)?',
        (km * 1000) + ' metre', [(km * 100) + ' metre', (km * 10) + ' metre', (km * 10000) + ' metre'],
        '1 kilometre = 1 000 metre olduğundan, ' + km + ' kilometre = ' + (km * 1000) + ' metre.', { mode: 'fill' });
    },
    function () { // T06 複合單位：X km Y m 化米
      var km = H.ri(2, 7), m = H.pick([150, 240, 380, 650, 820]), tot = km * 1000 + m;
      return H.mkQ(1, '"' + km + ' kilometre ' + m + ' metre" kaç metredir?',
        tot + ' metre', [(km * 100 + m) + ' metre', (km + m) + ' metre', (tot + 100) + ' metre'],
        km + ' kilometre = ' + (km * 1000) + ' metre, buna ' + m + ' metre = ' + tot + ' metre.', { mode: 'fill' });
    },
    function () { // T07 米化複名數（km 和 m）
      var km = H.ri(3, 8), m = H.pick([250, 420, 680, 750]), tot = km * 1000 + m;
      return H.mkQ(1, tot + ' metre kaç kilometre kaç metredir?',
        km + ' kilometre ' + m + ' metre', [(km * 10) + ' kilometre ' + m + ' metre', km + ' kilometre ' + (m / 10) + ' metre', (km + 1) + ' kilometre ' + m + ' metre'],
        'Her 1 000 metre 1 kilometre olduğundan, ' + tot + ' metre = ' + km + ' kilometre ' + m + ' metre.', { mode: 'mc' });
    },
    function () { // T08 選擇合適長度單位（mm / cm / m / km）
      var pack = H.pick([
        ['1 TL\'lik bir madeni paranın kalınlığı', 'Milimetre (mm)', 'Santimetre (cm)', 'Metre (m)', 'Kilometre (km)'],
        ['Hung Hom Denizaltı Tüneli\'nin uzunluğu', 'Kilometre (km)', 'Santimetre (cm)', 'Milimetre (mm)', 'Desimetre'],
        ['Bir matematik ders kitabının kalınlığı', 'Milimetre (mm)', 'Metre (m)', 'Kilometre (km)', 'Litre (L)'],
        ['Maraton koşusunun toplam mesafesi', 'Kilometre (km)', 'Milimetre (mm)', 'Santimetre (cm)', 'Gram (g)']
      ]);
      return H.mkQ(1, '"' + pack[0] + '" ölçülürken en uygun uzunluk birimi hangisidir?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Çok ince ve küçük nesneler için milimetre (mm); uzun yollar / tüneller / maratonlar için kilometre (km) kullanılır.', { mode: 'mc' });
    },
    function () { // T09 米化毫米（1 m ＝ 1000 mm）
      var m = H.ri(2, 6);
      return H.mkQ(1, m + ' metre kaç milimetredir?',
        (m * 1000) + ' milimetre', [(m * 100) + ' milimetre', (m * 10) + ' milimetre', (m * 10000) + ' milimetre'],
        '1 metre = 100 santimetre = 1 000 milimetre olduğundan, ' + m + ' metre = ' + (m * 1000) + ' milimetre.', { mode: 'fill' });
    },
    function () { // T10 400 米運動場跑幾圈是 2 公里
      var km = H.pick([2, 4]);
      var laps = (km * 1000) / 400;
      return H.mkQ(1, 'Stadyum koşu pistinin bir turu 400 metredir. ' + km + ' kilometre koşmak için kaç tur atmak gerekir?',
        laps + ' tur', [(laps * 2) + ' tur', (laps - 1) + ' tur', (km * 4) + ' tur'],
        km + ' kilometre = ' + (km * 1000) + ' metre; ' + (km * 1000) + ' ÷ 400 = ' + laps + ' tur.', { mode: 'fill' });
    },
    function () { // T11 簡單長度加減（單位已統一）
      var a = H.ri(35, 65), b = H.ri(18, 32);
      return H.mkQ(1, 'Kırmızı bir kurdele ' + a + ' milimetre, mavi kurdele ' + b + ' milimetre uzunluğundadır. İkisinin toplam uzunluğu kaç milimetredir?',
        (a + b) + ' milimetre', [(a - b) + ' milimetre', (a + b) * 10 + ' milimetre', (a + b + 10) + ' milimetre'],
        a + ' + ' + b + ' = ' + (a + b) + ' milimetre.', { mode: 'fill' });
    },
    function () { // T12 半公里等於多少米
      return H.mkQ(1, '"Yarım kilometre" kaç metredir?',
        '500 metre', ['50 metre', '5 000 metre', '100 metre'],
        '1 kilometre = 1 000 metre, yarım kilometre = 1 000 ÷ 2 = 500 metredir.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 斷尺量度！（物件由 2 cm 開始量，附直尺 SVG！）
      var startMm = 20, lenMm = H.pick([26, 33, 37, 42]);
      var endMm = startMm + lenMm;
      return H.mkQ(2, 'Şekle bakın, ataş 0 cm çizgisine hizalanmamış! Ölçüm 2 cm\'den başladığına göre gerçek uzunluğu kaç milimetredir (mm)?',
        lenMm + ' mm', [endMm + ' mm', (endMm - 10) + ' mm', (lenMm + 10) + ' mm'],
        'Bitiş çizgisinden başlangıç çizgisini çıkarmalısınız: ' + endMm + ' mm − ' + startMm + ' mm = ' + lenMm + ' mm (bitiş çizgisini doğrudan okumayın ' + endMm + ' mm!)。',
        { mode: 'fill', svg: H.SVG3.ruler(startMm, lenMm, 'Ataş'), trap: 'Kırık cetvelle ölçerken başlangıç noktasını çıkarmayı unutma' });
    },
    function () { // T14 [陷阱] 複合單位中間補零（3 km 45 m ＝ 3045 m，不是 345 m！）
      var km = H.ri(2, 8), m = H.ri(15, 85), tot = km * 1000 + m;
      return H.mkQ(2, '"' + km + ' kilometre ' + m + ' metre" kaç metredir? (Yüzler basamağına 0 yazmayı unutmayın!)',
        tot + ' metre', [(km * 100 + m) + ' metre', (km * 1000 + m * 10) + ' metre', (km + m) + ' metre'],
        km + ' kilometre = ' + (km * 1000) + ' metre, buna ' + m + ' metre = ' + tot + ' metre ( ' + (km * 100 + m) + ' metre değil!).',
        { mode: 'fill', trap: 'Kilometreyi metreye çevirirken yüzler basamağına 0 koymayı unutma' });
    },
    function () { // T15 [陷阱] 混合單位由短至長排序（mm, cm, m, km，全對才給分）
      return H.mkQ(2, '"800 milimetre, 2 metre, 150 santimetre, 1 kilometre" uzunluklarını 【kısadan uzuna】 sıralayınız (tamamı doğruysa puan verilir):',
        '800 milimetre ＜ 150 santimetre ＜ 2 metre ＜ 1 kilometre',
        ['150 santimetre ＜ 800 milimetre ＜ 2 metre ＜ 1 kilometre', '2 metre ＜ 150 santimetre ＜ 800 milimetre ＜ 1 kilometre', '1 kilometre ＜ 2 metre ＜ 150 santimetre ＜ 800 milimetre'],
        'Karşılaştırmak için hepsini santimetreye çevirin: 800 milimetre = 80 cm ＜ 150 cm ＜ 2 metre = 200 cm ＜ 1 kilometre = 100 000 cm.',
        { mode: 'mc', trap: 'Karışık uzunluk birimlerini sıralarken sadece sayılara bakmayın' });
    },
    function () { // T16 [陷阱] 混合單位減法（1 km － 350 m 或 5 cm － 18 mm）
      var cm = H.ri(5, 9), mm = H.ri(14, 38), ans = cm * 10 - mm;
      return H.mkQ(2, 'Bir kurşun kalemin başlangıçtaki uzunluğu ' + cm + ' santimetreydi; ' + mm + ' milimetresi kullanıldıktan sonra geriye kaç "milimetre" kalır?',
        ans + ' milimetre', [(cm - mm > 0 ? cm - mm : mm - cm) + ' milimetre', (cm * 100 - mm) + ' milimetre', (ans + 10) + ' milimetre'],
        cm + ' santimetre = ' + (cm * 10) + ' milimetre; ' + (cm * 10) + ' − ' + mm + ' = ' + ans + ' milimetre.',
        { mode: 'fill', trap: 'Santimetre ve milimetreyi aynı birime çevirmeden doğrudan çıkarma' });
    },
    function () { // T17 [陷阱] 比較「3 km 80 m」與「3 800 m」
      var km = H.ri(2, 6), m = H.pick([50, 60, 80]);
      var v1 = km * 1000 + m, v2 = km * 1000 + m * 10;
      return H.mkQ(2, '"' + km + ' kilometre ' + m + ' metre" ile "' + v2 + ' metre" ifadelerinden hangisi daha uzundur? Aralarındaki fark kaç metredir?',
        v2 + ' metre daha uzundur, fark ' + (v2 - v1) + ' metre',
        ['İkisi de aynı uzunluktadır', km + ' kilometre ' + m + ' metre daha uzundur, fark ' + (v2 - v1) + ' metre', v2 + ' metre daha uzundur, fark ' + m + ' metre'],
        km + ' kilometre ' + m + ' metre = ' + v1 + ' metre, ' + v2 + ' metreden ' + v2 + ' − ' + v1 + ' = ' + (v2 - v1) + ' metre daha kısadır!',
        { mode: 'mc', trap: '3 km 80 m\'yi yanlışlıkla 3800 m sanma' });
    },
    function () { // T18 [陷阱] 疊書厚度計算（mm 化 cm）
      var mm = H.pick([15, 25, 35]), n = 4, totMm = mm * n, totCm = totMm / 10;
      return H.mkQ(2, 'Her bir çizgi romanın kalınlığı ' + mm + ' milimetredir. ' + n + ' adet aynı çizgi roman üst üste konulduğunda toplam kalınlık kaç "santimetre" olur?',
        totCm + ' santimetre', [totMm + ' santimetre', (totMm * 10) + ' santimetre', (totCm + 1) + ' santimetre'],
        'Toplam kalınlık = ' + mm + ' × ' + n + ' = ' + totMm + ' milimetre eklenirse = ' + totCm + ' santimetre (sorunun santimetre sorduğuna dikkat edin!).',
        { mode: 'fill', trap: 'Milimetre sonucunu santimetreye çevirmeyi unutma' });
    },
    function () { // T19 [高階] 行山總距離與還差幾米達目標（列式應用題）
      var targetKm = 3, walked = H.pick([1450, 1680, 1850]), rem = targetKm * 1000 - walked;
      return H.mkQ(3, '(İşlemli problem) Yürüyüş parkurunun toplam uzunluğu ' + targetKm + ' kilometredir. Emir ' + walked + ' metre yürüdüğüne göre bitiş noktasına ulaşmak için kaç metre daha yürümelidir?',
        rem + ' metre', [(walked - targetKm) + ' metre', (rem + 1000) + ' metre', (targetKm * 100 - walked > 0 ? targetKm * 100 - walked : rem - 100) + ' metre'],
        targetKm + ' kilometre = ' + (targetKm * 1000) + ' metre; kalan ' + (targetKm * 1000) + ' − ' + walked + ' = ' + rem + ' metre.',
        { mode: 'word', trap: 'Kilometreyi metreye çevirip onluk bozarak çıkarma yapma' });
    },
    function () { // T20 [高階] 三段接駁長度（含重疊 8 mm 貼合）
      var len = 45, ov = 8; // 兩條各長 45 mm 的紙條重疊 8 mm 貼成一條長紙條
      var ans = len * 2 - ov;
      return H.mkQ(3, '(İşlemli problem) Her biri ' + len + ' milimetre olan iki renkli kâğıt şerit yapıştırılarak tek bir uzun şerit yapılıyor. Ortadaki üst üste binen yapıştırma kısmı ' + ov + ' milimetredir. Yapıştırıldıktan sonra uzun şeridin toplam uzunluğu kaç milimetre olur?',
        ans + ' milimetre', [(len * 2) + ' milimetre', (len * 2 + ov) + ' milimetre', (len * 2 - 2 * ov) + ' milimetre'],
        'Yan yana işlem: ' + len + ' × 2 − ' + ov + ' = 90 − ' + ov + ' = ' + ans + ' milimetre (üst üste binen kısım sadece 1 kez çıkarılır!).',
        { mode: 'word', trap: 'Üst üste yapıştırmada çakışan uzunluk 1 kez çıkarılmalıdır' });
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
      return H.mkQ(1, '"Öğleden sonra ' + h + ':' + pad2(m) + '" saatini 24 saatlik zaman biçimine dönüştürünüz (tamamı doğruysa puan verilir):',
        ans, [pad2(h) + ':' + pad2(m), pad2(h + 10) + ':' + pad2(m), 'Öğleden sonra ' + ans],
        'Öğleden sonraki saatin "saat" kısmına 12 eklenir ve "öğleden sonra" ifadesi kaldırılır: ' + h + ' + 12 = ' + (h + 12) + ', sonuç ' + ans + '。', { mode: 'mc' });
    },
    function () { // T02 上午 12 小時制轉 24 小時制（補前導 0！）
      var h = H.ri(6, 9), m = H.pick([8, 15, 30, 42]);
      var ans = pad2(h) + ':' + pad2(m);
      return H.mkQ(1, '"Öğleden önce ' + h + ':' + pad2(m) + '" saatini 24 saatlik zaman biçimine dönüştürünüz (tamamı doğruysa puan verilir):',
        ans, [pad2(h + 12) + ':' + pad2(m), 'Öğleden önce ' + ans, h + ':' + pad2(m) + '0'],
        'Öğleden önce 1 ile 11 arasındaki saatler aynen korunur (iki basamaklı değilse başına 0 konur), "öğleden önce" ifadesi kaldırılır ve şöyle yazılır: ' + ans + '。', { mode: 'mc' });
    },
    function () { // T03 看電子鐘（24 小時制）轉 12 小時制（附 SVG）
      var h24 = H.ri(13, 22), m = H.pick([10, 25, 40, 55]);
      var h12 = h24 - 12;
      var tStr = pad2(h24) + ':' + pad2(m);
      return H.mkQ(1, 'Şekildeki 24 saatlik dijital saate bakarak 12 saatlik zaman biçimine dönüştürünüz (öğleden önce / öğleden sonra yazılmalıdır, tamamı doğruysa puan verilir):',
        'Öğleden sonra ' + h12 + ':' + pad2(m),
        ['Öğleden önce ' + h12 + ':' + pad2(m), 'Öğleden sonra ' + h24 + ':' + pad2(m), 'Öğleden sonra ' + (h12 + 2) + ':' + pad2(m)],
        h24 + ' ＞ 12 olduğundan 12 çıkarılır ve öğleden sonra ' + h12 + ':' + pad2(m) + '。',
        { mode: 'mc', svg: H.SVG3.clockDigital(tStr) });
    },
    function () { // T04 分化秒（1 分鐘 ＝ 60 秒）
      var min = H.ri(2, 6);
      return H.mkQ(1, min + ' dakika kaç saniyedir?',
        (min * 60) + ' saniye', [(min * 100) + ' saniye', (min * 10) + ' saniye', (min + 60) + ' saniye'],
        '1 dakika = 60 saniye olduğundan, ' + min + ' × 60 = ' + (min * 60) + ' saniye.', { mode: 'fill' });
    },
    function () { // T05 分和秒化秒（如 2 分 25 秒）
      var min = H.ri(1, 4), sec = H.ri(12, 48), tot = min * 60 + sec;
      return H.mkQ(1, '"' + min + ' dakika ' + sec + ' saniye" toplam kaç saniyedir?',
        tot + ' saniye', [(min * 100 + sec) + ' saniye', (min + sec) + ' saniye', (tot + 60) + ' saniye'],
        min + ' × 60 + ' + sec + ' = ' + (min * 60) + ' + ' + sec + ' = ' + tot + ' saniye.', { mode: 'fill' });
    },
    function () { // T06 秒化分和秒（如 145 秒）
      var min = H.ri(2, 4), sec = H.ri(10, 50), tot = min * 60 + sec;
      return H.mkQ(1, tot + ' saniye kaç dakika kaç saniyedir?',
        min + ' dakika ' + sec + ' saniye', [(min - 1) + ' dakika ' + (sec + 60) + ' saniye', (min + 1) + ' dakika ' + sec + ' saniye', '1 dakika ' + (tot - 100) + ' saniye'],
        tot + ' ÷ 60 = ' + min + ' dakika, kalan ' + sec + ' saniye.', { mode: 'mc' });
    },
    function () { // T07 秒針走 1 大格是幾秒
      var big = H.ri(2, 7);
      return H.mkQ(1, 'Saat kadranındaki saniye ibresi 12 sayısından saat yönünde ' + big + ' sayısına kadar ilerlediğinde toplam kaç saniye geçmiş olur?',
        (big * 5) + ' saniye', [big + ' saniye', (big * 10) + ' saniye', (big * 60) + ' saniye'],
        'Saniye ibresi 1 büyük aralık ilerlediğinde 5 saniye geçer, ' + big + ' büyük aralık = ' + big + ' × 5 = ' + (big * 5) + ' saniye.', { mode: 'fill' });
    },
    function () { // T08 24 小時制計算經過時間（整小時／分鐘）
      var h1 = H.ri(9, 13), m1 = 15, dh = H.ri(2, 4), dm = 20;
      var h2 = h1 + dh, m2 = m1 + dm;
      return H.mkQ(1, 'Film ' + pad2(h1) + ':' + pad2(m1) + ' saatinde başlayıp ' + pad2(h2) + ':' + pad2(m2) + ' saatinde bitti. Film toplam ne kadar sürmüştür?',
        dh + ' saat ' + dm + ' dakika', [(dh + 1) + ' saat ' + dm + ' dakika', dh + ' saat ' + (dm + 15) + ' dakika', (dh - 1) + ' saat ' + dm + ' dakika'],
        pad2(h2) + ':' + pad2(m2) + ' − ' + pad2(h1) + ':' + pad2(m1) + ' = ' + dh + ' saat ' + dm + ' dakika.', { mode: 'mc' });
    },
    function () { // T09 24 小時制推算結束時間
      var h1 = H.ri(14, 17), m1 = 20, dh = 2, dm = 35;
      return H.mkQ(1, 'Konser ' + pad2(h1) + ':' + pad2(m1) + ' saatinde başlayıp ' + dh + ' saat ' + dm + ' dakika sürdü. Konser saat kaçta bitmiştir? (24 saatlik zaman biçimiyle cevaplayınız)',
        pad2(h1 + dh) + ':' + pad2(m1 + dm),
        [pad2(h1 + dh - 12) + ':' + pad2(m1 + dm), pad2(h1 + dh + 1) + ':' + pad2(m1 + dm), pad2(h1 + dh) + ':' + pad2(m1)],
        'Saatler saatlerle, dakikalar dakikalarla toplanır: ' + pad2(h1 + dh) + ':' + pad2(m1 + dm) + '。', { mode: 'fill' });
    },
    function () { // T10 選擇合適時間單位（秒 / 分 / 時）
      var pack = H.pick([
        ['100 metre kısa mesafe koşusunu tamamlamak', 'Saniye', 'Dakika', 'saat', 'gün'],
        ['Bir kez el çırpmak', 'Saniye', 'Dakika', 'saat', 'Hafta'],
        ['Bir matematik dersine girmek', 'Dakika', 'Saniye', 'saat', 'gün']
      ]);
      return H.mkQ(1, '"' + pack[0] + '" için gereken süre en uygun hangi zaman birimiyle ölçülür?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Çok kısa hareketler veya kısa mesafe koşuları için "saniye"; yaklaşık 35 dakikalık bir ders için "dakika" kullanılır.', { mode: 'mc' });
    },
    function () { // T11 24 小時制比較先後
      return H.mkQ(1, 'Aynı gün içinde aşağıdaki saatlerden hangisi en "erkendir"?',
        '08:45', ['13:10', '09:05', '18:00'],
        '24 saatlik biçimde doğrudan sayılar karşılaştırılır; 08:45 en küçüktür, yani en erkendir.', { mode: 'mc' });
    },
    function () { // T12 一天等於 24 小時
      return H.mkQ(1, 'Akrep saat kadranı üzerinde tam "2 tur" döndüğünde tam olarak ne kadar zaman geçmiş olur?',
        '1 gün (24 saat)', ['12 saat', '2 saat', '60 dakika'],
        'Akrebin 1 tur dönmesi 12 saattir, 2 tur dönmesi = 24 saat = 1 gündür.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 午夜 12:15（上午 12:15）轉 24 小時制 ＝ 00:15！（頭號香港必考大伏！）
      var m = H.pick([10, 15, 25, 40]);
      return H.mkQ(2, 'Gece yarısı "ÖÖ 12: ' + pad2(m) + '" saatini 24 saatlik dilime çevirin (Tam doğru olmalı, gece yarısına dikkat edin!):',
        '00:' + pad2(m), ['12:' + pad2(m), '24:' + pad2(m), '01:' + pad2(m)],
        'Gece yarısı saat 12 günün başlangıcıdır, 24 saatlik dilimde "00" olarak yazılır! Bu nedenle ÖÖ 12: ' + pad2(m) + ' = 00:' + pad2(m) + '(12:' + pad2(m) + ' öğlen vaktidir!).',
        { mode: 'mc', trap: 'Gece yarısı ÖÖ 12\'nin 24 saatlik dilimde 00\'a çevrilmesi' });
    },
    function () { // T14 [陷阱] 中午「下午 12:30」轉 24 小時制 ＝ 12:30（不可加 12 變 24:30！）
      var m = H.pick([15, 20, 30, 45]);
      return H.mkQ(2, 'Öğlen "ÖS 12: ' + pad2(m) + '" saatini 24 saatlik zaman biçimine dönüştürünüz (tamamı doğruysa puan verilir):',
        '12:' + pad2(m), ['24:' + pad2(m), '00:' + pad2(m), 'ÖS 12: ' + pad2(m)],
        'Öğlen 12:00 ile 12:59 arası 24 saatlik dilimde 12 eklenmeden "12" olarak kalır, yani 12: ' + pad2(m) + ' (olmayan 24: ' + pad2(m) + '!)。',
        { mode: 'mc', trap: 'Öğlen ÖS 12\'ye yanlışlıkla 12 ekleyip 24 yapmak' });
    },
    function () { // T15 [陷阱] 電子鐘 00:35 轉 12 小時制 ＝ 上午 12:35（附 SVG）
      var m = H.pick([18, 25, 35, 50]);
      return H.mkQ(2, 'Görseldeki dijital saate bakarak bu zamanı 12 saatlik dilimde yazın (Tam doğru olmalı):',
        'ÖÖ 12: ' + pad2(m), ['ÖS 12: ' + pad2(m), 'ÖÖ 00: ' + pad2(m), 'Gece 00: ' + pad2(m)],
        '00:' + pad2(m) + ' gece yarısından hemen sonradır, 12 saatlik dilimde "ÖÖ 12: ' + pad2(m) + '"。',
        { mode: 'mc', svg: H.SVG3.clockDigital('00:' + pad2(m)), trap: '00:XX saatini 12 saatlik dilimde ÖÖ 12:XX olarak yazma' });
    },
    function () { // T16 [陷阱] 橫跨中午的 12 小時制經過時間（先轉 24 小時制最不易錯！）
      var h1 = H.ri(9, 11), h2 = H.ri(2, 4);
      var diffH = (h2 + 12) - h1;
      return H.mkQ(2, 'Sergi "ÖÖ ' + h1 + ':30" saatinden "ÖS ' + h2 + ':30" saatine kadar açıktır. Toplam kaç saat açıktır?',
        diffH + ' saat', [Math.abs(h1 - h2) + ' saat', (diffH - 1) + ' saat', (diffH + 1) + ' saat'],
        'Önce 24 saatlik dilime çevirin: ÖÖ ' + h1 + ':30 = ' + pad2(h1) + ':30, ÖS ' + h2 + ':30 = ' + (h2 + 12) + ':30; çıkarınca ' + diffH + ' saat bulunur (sakın ' + h1 + ' − ' + h2 + '!)。',
        { mode: 'fill', trap: 'Öğleni geçen sürede önce 24 saatlik dilime çevirmeyi unutma' });
    },
    function () { // T17 [陷阱] 減法退位（1 小時 ＝ 60 分鐘，不是 100 分鐘！）
      var h1 = 14, m1 = 45, h2 = 16, m2 = 20; // 16:20 - 14:45 = 1 小時 35 分鐘
      return H.mkQ(2, 'Matematik yarışması 14:45\'te başlayıp 16:20\'de bitmiştir. Yarışma toplam ne kadar sürmüştür? (Dikkat: 1 saat = 60 dakika!)',
        '1 saat 35 dakika', ['2 saat 25 dakika', '1 saat 75 dakika', '1 saat 25 dakika'],
        '20 dakikadan 45 dakika çıkmaz, saatten 1 saat alıp 60 dakikaya çeviririz: 15:80 - 14:45 = 1 saat 35 dakika (100 alınmaz!).',
        { mode: 'mc', trap: 'Zaman çıkarmada 60 yerine 100\'lük bozma hatası' });
    },
    function () { // T18 [陷阱] 賽跑時間越短越快（秒與分秒比較）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, '400 m koşusunda ' + p[0] + ' 1 dakika 15 saniyede koştu, ' + p[1] + ' ise 80 saniyede koştu. Kim daha hızlı koştu? Kaç saniye daha hızlı?',
        p[0] + ' daha hızlı, 5 saniye daha hızlı', [p[1] + ' daha hızlı, 5 saniye daha hızlı', p[0] + ' daha hızlı, 35 saniye daha hızlı', 'İkisi de aynı hızdadır'],
        '1 dakika 15 saniye = 60 + 15 = 75 saniye < 80 saniye; süre ne kadar azsa o kadar hızlıdır, bu yüzden ' + p[0] + ' 80 - 75 = 5 saniye daha hızlıdır!',
        { mode: 'mc', trap: 'Dakikayı saniyeye çevirme ve kısa sürenin daha hızlı olması' });
    },
    function () { // T19 [高階] 已知結束時間和時長，倒推開始時間（跨整點退位，列式應用題）
      return H.mkQ(3, '(Problem) Bir tiyatro gösterisi 1 saat 45 dakika sürmüş ve saat 20:15\'te sona ermiştir. Tiyatro saat kaçta başlamıştır? (24 saatlik dilimde cevaplayın)',
        '18:30', ['19:30', '18:70', '22:00'],
        '20:15\'ten 1 saat alınca 19:75 olur; 1 saat 45 dakika çıkarınca = 18:30\'da başlamıştır.',
        { mode: 'word', trap: 'Başlangıç saatini geriye doğru bulma ve 60\'lık saat bozma' });
    },
    function () { // T20 [高階] 跨午夜經過時間計算（22:30 至翌日 06:15）
      return H.mkQ(3, '(Problem) Emir akşam 22:30\'da uyuyup ertesi sabah 06:15\'te uyanmıştır. Toplam ne kadar süre uyumuştur?',
        '7 saat 45 dakika', ['8 saat 15 dakika', '16 saat 15 dakika', '8 saat 45 dakika'],
        'Parçalara bölerek hesaplayalım: 22:30\'dan 24:00\'a (gece yarısı) = 1 saat 30 dakika; üzerine 00:00\'dan 06:15\'e = 6 saat 15 dakika eklenir; toplam 7 saat 45 dakika!',
        { mode: 'word', trap: 'Gece yarısını geçen süreyi parçalara bölerek hesaplama' });
    }
  ];

  // =========================================================================
  // 10. MATH-P3-10-CAPACITY：升（L）與毫升（mL）與量杯讀數（20 種題型，附量杯 SVG！）
  // =========================================================================
  B.P3['MATH-P3-10-CAPACITY'] = [
    function () { // T01 讀量杯液面刻度（1 L 量杯，每格 100 mL，附 SVG）
      var val = H.pick([300, 400, 600, 700, 800, 900]);
      return H.mkQ(1, 'Görseldeki dereceli kaba bakarak kapta toplam kaç mililitre (mL) su olduğunu bulun.',
        val + ' mL', [(val + 100) + ' mL', (val - 100) + ' mL', (val / 10) + ' mL'],
        'Sıvı seviyesi tam ' + val + ' mL。',
        { mode: 'fill', svg: H.SVG3.beaker(1000, 200, val) });
    },
    function () { // T02 升化毫升（1 L ＝ 1000 mL）
      var L = H.ri(2, 9);
      return H.mkQ(1, L + ' litre (L) kaç mililitreye (mL) eşittir?',
        (L * 1000) + ' mL', [(L * 100) + ' mL', (L * 10) + ' mL', (L * 10000) + ' mL'],
        '1 litre = 1000 mililitre, bu yüzden ' + L + ' litre = ' + (L * 1000) + ' mL。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X 升 Y 毫升化毫升
      var L = H.ri(2, 6), ml = H.pick([150, 250, 480, 650, 820]), tot = L * 1000 + ml;
      return H.mkQ(1, '"' + L + ' litre ' + ml + ' mililitre" kaç mililitreye eşittir?',
        tot + ' mililitre', [(L * 100 + ml) + ' mililitre', (L + ml) + ' mililitre', (tot + 100) + ' mililitre'],
        L + ' litre = ' + (L * 1000) + ' mililitre, üzerine ' + ml + ' mililitre = ' + tot + ' mililitre.', { mode: 'fill' });
    },
    function () { // T04 毫升化升和毫升
      var L = H.ri(2, 7), ml = H.pick([350, 420, 680, 750]), tot = L * 1000 + ml;
      return H.mkQ(1, tot + ' mL kaç litre kaç mililitredir?',
        L + ' litre ' + ml + ' mililitre', [(L * 10) + ' litre ' + ml + ' mililitre', L + ' litre ' + (ml / 10) + ' mililitre', (L + 1) + ' litre ' + ml + ' mililitre'],
        tot + ' mL = ' + (L * 1000) + ' mL + ' + ml + ' mL = ' + L + ' litre ' + ml + ' mililitre.', { mode: 'mc' });
    },
    function () { // T05 選擇合適容量單位（L 或 mL）
      var pack = H.pick([
        ['Bir kutu limonlu çay (250 birim)', 'Mililitre (mL)', 'Litre (L)', 'Gram (g)', 'Milimetre (mm)'],
        ['Bir akvaryumdaki su miktarı (40 birim)', 'Litre (L)', 'Mililitre (mL)', 'Kilogram (kg)', 'Metre (m)'],
        ['Bir şişe göz damlası (15 birim)', 'Mililitre (mL)', 'Litre (L)', 'Santimetre (cm)', 'Kilogram (kg)'],
        ['Bir küvetin kapasitesi (180 birim)', 'Litre (L)', 'Mililitre (mL)', 'Kilometre (km)', 'Milimetre (mm)']
      ]);
      return H.mkQ(1, '"' + pack[0] + '", parantez içine hangi sıvı ölçme birimi en uygundur?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Küçük içecek kutuları ve damlalar için mililitre (mL); akvaryum, kova ve küvetler için litre (L) kullanılır.', { mode: 'mc' });
    },
    function () { // T06 500 mL 量杯讀數（每格 100 mL，附 SVG）
      var val = H.pick([200, 300, 400]);
      return H.mkQ(1, 'Görseldeki 500 mL\'lik dereceli kaba bakarak içinde kaç mililitre sıvı olduğunu bulun.',
        val + ' mL', [(val + 50) + ' mL', (val - 50) + ' mL', (val * 2) + ' mL'],
        'Sıvı seviyesi tam ' + val + ' mL çizgisini göstermektedir.',
        { mode: 'fill', svg: H.SVG3.beaker(500, 100, val) });
    },
    function () { // T07 1 升可倒滿幾杯 250 mL（或 200 mL）
      var cup = H.pick([200, 250, 500]), cnt = 1000 / cup;
      return H.mkQ(1, '1 litre taze süt, kapasitesi ' + cup + ' mililitre olan kaç bardağı tam olarak doldurabilir?',
        cnt + ' tane', [(cnt * 2) + ' tane', (cnt + 1) + ' tane', '10 tane'],
        '1 litre = 1000 mililitre; 1000 ÷ ' + cup + ' = ' + cnt + ' tane vardır.', { mode: 'fill' });
    },
    function () { // T08 毫升直接加法（多瓶合共）
      var each = H.pick([250, 330, 350, 375]), n = H.ri(3, 5), tot = each * n;
      return H.mkQ(1, 'Her bir gazoz kutusunda ' + each + ' mL vardır; ' + n + ' kutu alınırsa toplam kaç mL gazoz olur?',
        tot + ' mL', [(tot + each) + ' mL', (each + n) + ' mL', (tot - each) + ' mL'],
        each + ' × ' + n + ' = ' + tot + ' mL。', { mode: 'fill' });
    },
    function () { // T09 兩杯水相加湊滿 1 升
      var a = H.pick([350, 420, 640, 730]), need = 1000 - a;
      return H.mkQ(1, 'Dereceli kapta başlangıçta ' + a + ' mililitre su vardır. Tam 1 litre olması için kaç mililitre daha su eklenmelidir?',
        need + ' mililitre', [(100 - a > 0 ? 100 - a : need + 100) + ' mililitre', (need - 100) + ' mililitre', (1000 + a) + ' mililitre'],
        '1 litre = 1000 mililitre; 1000 - ' + a + ' = ' + need + ' mililitre.', { mode: 'fill' });
    },
    function () { // T10 容量比較（L 與 mL 互比）
      var a = 2500, b = 3; // 2500 mL vs 3 L
      return H.mkQ(1, 'A sürahisinin kapasitesi 2500 mililitre, B sürahisinin kapasitesi 3 litredir. Hangi sürahinin kapasitesi daha büyüktür? Kaç mililitre daha büyüktür?',
        'B sürahisi daha büyüktür, 500 mililitre fazla', ['A sürahisi daha büyüktür, 500 mililitre fazla', 'İkisinin kapasitesi eşittir', 'B sürahisi daha büyüktür, 1500 mililitre fazla'],
        '3 litre = 3000 mililitre > 2500 mililitre, aradaki fark 3000 - 2500 = 500 mililitredir.', { mode: 'mc' });
    },
    function () { // T11 半升等於多少毫升
      return H.mkQ(1, '"Yarım litre" meyve suyu kaç mililitreye eşittir?',
        '500 mililitre', ['50 mililitre', '5 mililitre', '250 mililitre'],
        '1 litre = 1000 mililitre, yarım litre = 1000 ÷ 2 = 500 mililitre.', { mode: 'fill' });
    },
    function () { // T12 容量概念（容器本身能盛載的最大水量）
      return H.mkQ(1, '500 mL su boş bir sürahiye tamamen döküldüğünde sürahi tam olarak doluyor. Bu sürahideki suyun tamamı büyük bir leğene döküldüğünde leğenin sadece yarısı doluyor. Bu büyük leğenin [kapasitesi] nedir?',
        '1 litre (1000 mL)', ['500 mL', '250 mL', '2 litre'],
        '500 mL büyük leğenin sadece yarısını doldurur, bu yüzden tam dolduğunda 500 × 2 = 1000 mL = 1 litre alır!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 量杯刻度在兩線正中間（半格讀數！附 SVG）
      var val = H.pick([300, 500, 700, 900]); // max 1000, step 200 -> 300/500/700/900 正好在兩刻度中線！
      return H.mkQ(2, 'Görseldeki dereceli kaba bakın (her büyük aralık 200 mL\'dir). Su seviyesi iki çizginin tam ortasında durduğuna göre kapta kaç mL su vardır?',
        val + ' mL', [(val - 50) + ' mL', (val + 50) + ' mL', (val - 90) + ' mL'],
        'Her büyük aralık 200 mL, yarım aralık 100 mL\'dir; bu yüzden su seviyesi ' + val + ' mL!',
        { mode: 'fill', svg: H.SVG3.beaker(1000, 200, val), trap: 'Dereceli kapta yarım aralık okuma (200\'lük aralığın yarısı 100\'dür)' });
    },
    function () { // T14 [陷阱] 複合單位中間補零（2 L 50 mL ＝ 2050 mL，不是 250 mL！）
      var L = H.ri(2, 7), ml = H.pick([25, 40, 60, 80]), tot = L * 1000 + ml;
      return H.mkQ(2, '"' + L + ' litre ' + ml + ' mililitre" kaç mililitredir? (Yüzler basamağına 0 eklemeye dikkat edin!)',
        tot + ' mL', [(L * 100 + ml) + ' mL', (L * 1000 + ml * 10) + ' mL', (L + ml) + ' mL'],
        L + ' litre = ' + (L * 1000) + ' mL, üzerine ' + ml + ' mL = ' + tot + ' mL (değil: ' + (L * 100 + ml) + ' mL!)。',
        { mode: 'fill', trap: 'Litreyi mililitreye çevirirken yüzler basamağına 0 yazmayı unutma' });
    },
    function () { // T15 [陷阱] 升減毫升跨位退位（3 L － 650 mL）
      var L = H.ri(2, 5), drink = H.pick([450, 650, 750, 820]), rem = L * 1000 - drink;
      return H.mkQ(2, 'Bir damacana maden suyunda başlangıçta ' + L + ' litre vardı, ' + drink + ' mililitre döküldükten sonra damacanada kaç mililitre su kalır?',
        rem + ' mL', [(rem + 1000) + ' mL', (L * 100 - drink > 0 ? L * 100 - drink : rem - 100) + ' mL', (drink - L) + ' mL'],
        L + ' litre = ' + (L * 1000) + ' mililitre; ' + (L * 1000) + ' − ' + drink + ' = ' + rem + ' mL。',
        { mode: 'fill', trap: 'Litreden mililitre çıkarırken önce binliğe çevirip onluk bozma' });
    },
    function () { // T16 [陷阱] 問「還差多少毫升才倒滿」（量杯倒滿問題，附 SVG）
      var val = H.pick([250, 350, 450]);
      var need = 500 - val;
      return H.mkQ(2, 'Görseldeki 500 mL\'lik dereceli kaba bakın (her büyük aralık 100 mL\'dir). Kapta şu an ' + val + ' mL su vardır. Tam 500 mL\'ye dolması için [daha] kaç mL eklenmelidir?',
        need + ' mL', [val + ' mL', (1000 - val) + ' mL', (need + 100) + ' mL'],
        '500 − ' + val + ' = ' + need + ' mL (Dereceli kabın en büyük ölçeğinin 1 L değil, 500 mL olduğuna dikkat edin!).',
        { mode: 'fill', svg: H.SVG3.beaker(500, 100, val), trap: '500 mL\'lik dereceli kabı yanlışlıkla 1 L sanarak hesaplama' });
    },
    function () { // T17 [陷阱] 倒進幾個容器需要多少次（餘數進一法！）
      var cup = 300, tot = 1000; // 1000 ÷ 300 = 3 ... 100 -> 最少要 4 個杯！
      return H.mkQ(2, 'Anne, 1 litre çorbanın tamamını kapasitesi 300 mililitre olan çorba kâselerine dolduracaktır. Tüm çorbayı koyabilmek için en az kaç kâse hazırlaması gerekir?',
        '4 tane', ['3 tane', '5 tane', '10 tane'],
        '1000 ÷ 300 = 3 (kâse) ... Kalan: 100 (mL); kalan 100 mL için 1 kâse daha gerekir (yukarı yuvarlama), toplam 4 kâse gerekir!',
        { mode: 'fill', trap: 'Kapasite paylaştırmada kalanı yukarı yuvarlama' });
    },
    function () { // T18 [陷阱] 排序：混合 L 與 mL 由大至小（全對才給分）
      return H.mkQ(2, '"1 litre 80 mililitre, 1800 mililitre, 2 litre, 950 mililitre" değerlerini [büyükten küçüğe] sıralayın (Tam doğru olmalı):',
        '2 litre > 1800 mililitre > 1 litre 80 mililitre > 950 mililitre',
        ['2 litre > 1 litre 80 mililitre > 1800 mililitre > 950 mililitre', '1800 mililitre > 950 mililitre > 2 litre > 1 litre 80 mililitre', '950 mililitre > 1 litre 80 mililitre > 1800 mililitre > 2 litre'],
        'Hepsini mililitreye çevirelim: 2000 mL > 1800 mL > 1080 mL > 950 mL.',
        { mode: 'mc', trap: '1 litre 80 mililitre (1080 mL), 1800 mL\'den küçüktür' });
    },
    function () { // T19 [高階] 混合果汁調配（升與毫升並用，列式應用題）
      var orange = 1, apple = 650, cup = 250, n = 4; // 1000 + 650 - 4*250 = 650 mL
      var tot = orange * 1000 + apple, rem = tot - cup * n;
      return H.mkQ(3, '(İşlemli Problem) Anne, 1 litre portakal suyu ile ' + apple + ' mililitre elma suyunu karıştırıp meyve kokteyli yaptı ve ' + n + ' çocuğa paylaştırdı. Her çocuk ' + cup + ' mililitre içtiğine göre geriye kaç mililitre meyve kokteyli kalır?',
        rem + ' mililitre', [(cup * n) + ' mililitre', tot + ' mililitre', (rem + 250) + ' mililitre'],
        'Toplam miktar = 1000 + ' + apple + ' = ' + tot + ' mL; içilen miktar ' + cup + ' × ' + n + ' = ' + (cup * n) + ' mL; kalan miktar ' + tot + ' − ' + (cup * n) + ' = ' + rem + ' mililitre.',
        { mode: 'word', trap: 'Litreyi mililitreye çevirip önce toplama sonra çarpma ve çıkarma' });
    },
    function () { // T20 [高階] 兩桶水互相傾倒（經典倒水差額題）
      var a = 2400, b = 1200, move = 600;
      return H.mkQ(3, '(Düşündüren Soru) A kovasında 2 litre 400 mililitre, B kovasında 1 litre 200 mililitre su vardır. A kovasından B kovasına kaç mililitre su aktarılırsa iki kovadaki su miktarı eşit olur?',
        move + ' mililitre', ['1200 mililitre', '1800 mililitre', '400 mililitre'],
        'A, B\'den 2400 - 1200 = 1200 mL fazladır; fazlalığın yarısını B\'ye dökünce iki kova eşitlenir: 1200 ÷ 2 = 600 mililitre (sakın 1200 mL dökmeyin!).',
        { mode: 'word', trap: 'Eşitlemek için sadece farkın yarısını aktarma' });
    }
  ];

  // =========================================================================
  // 11. MATH-P3-11-WEIGHT2：公斤（kg）與克（g）複合換算（20 種題型，附磅秤 SVG！）
  // =========================================================================
  B.P3['MATH-P3-11-WEIGHT2'] = [
    function () { // T01 讀磅秤指針（2 kg 磅，每小格 100 g，附 SVG）
      var g = H.pick([600, 800, 1200, 1400, 1700]);
      return H.mkQ(1, 'Görseldeki basküle bakın (her büyük aralık 1 kg, her küçük aralık 100 g\'dır). Nesnenin kütlesi kaç gramdır (g)?',
        g + ' g', [(g + 100) + ' g', (g - 100) + ' g', (g / 10) + ' g'],
        'İbre ' + Math.floor(g / 1000) + ' kg artı ' + ((g % 1000) / 100) + ' küçük aralık = ' + g + ' g。',
        { mode: 'fill', svg: H.SVG3.scaleDial(2, g) });
    },
    function () { // T02 公斤化克（1 kg ＝ 1000 g）
      var kg = H.ri(2, 9);
      return H.mkQ(1, kg + ' kilogram (kg) kaç grama (g) eşittir?',
        (kg * 1000) + ' g', [(kg * 100) + ' g', (kg * 10) + ' g', (kg * 10000) + ' g'],
        '1 kilogram = 1000 gram, bu yüzden ' + kg + ' kilogram = ' + (kg * 1000) + ' g。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X 公斤 Y 克化克
      var kg = H.ri(2, 6), g = H.pick([180, 250, 420, 650, 875]), tot = kg * 1000 + g;
      return H.mkQ(1, '"' + kg + ' kilogram ' + g + ' gram" kaç grama eşittir?',
        tot + ' gram', [(kg * 100 + g) + ' gram', (kg + g) + ' gram', (tot + 100) + ' gram'],
        kg + ' kilogram = ' + (kg * 1000) + ' gram, üzerine ' + g + ' gram = ' + tot + ' gram.', { mode: 'fill' });
    },
    function () { // T04 克化公斤和克
      var kg = H.ri(2, 7), g = H.pick([240, 380, 560, 720]), tot = kg * 1000 + g;
      return H.mkQ(1, tot + ' gram kaç kilogram kaç gramdır?',
        kg + ' kilogram ' + g + ' gram', [(kg * 10) + ' kilogram ' + g + ' gram', kg + ' kilogram ' + (g / 10) + ' gram', (kg + 1) + ' kilogram ' + g + ' gram'],
        tot + ' gram = ' + (kg * 1000) + ' gram + ' + g + ' gram = ' + kg + ' kilogram ' + g + ' gram.', { mode: 'mc' });
    },
    function () { // T05 選擇合適重量單位（kg 或 g）
      var pack = H.pick([
        ['Bir ilkokul 3. sınıf öğrencisinin kütlesi (yaklaşık 30 birim)', 'Kilogram (kg)', 'Gram (g)', 'Milimetre (mm)', 'Mililitre (mL)'],
        ['Bir çileğin kütlesi (yaklaşık 20 birim)', 'Gram (g)', 'Kilogram (kg)', 'Litre (L)', 'Metre (m)'],
        ['Bir aile boyu pirinç paketi (5 birim)', 'Kilogram (kg)', 'Gram (g)', 'Santimetre (cm)', 'Mililitre (mL)'],
        ['Bir kurşun kalemin ağırlığı (yaklaşık 8 birim)', 'Gram (g)', 'Kilogram (kg)', 'Litre (L)', 'Kilometre (km)']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' » ifadesinde, parantez içindeki yer için en uygun ağırlık birimi hangisidir?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Hafif nesneler (çilek, kurşun kalem, bisküvi) için gram (g); ağır nesneler (vücut ağırlığı, pirinç çuvalı, karpuz) için kilogram (kg) kullanılır.', { mode: 'mc' });
    },
    function () { // T06 5 kg 磅秤讀整數／半公斤（附 SVG）
      var g = H.pick([1500, 2500, 3500, 4000]);
      var lbl = (g % 1000 === 0) ? ((g / 1000) + ' kilogram') : (Math.floor(g / 1000) + ' kilogram ' + (g % 1000) + ' gram');
      return H.mkQ(1, 'Şekildeki 5 kg\'lık tartıya bakın (her 1 küçük bölme 100 g gösterir); bu poşet meyvenin ağırlığı ne kadardır?',
        lbl, [(g / 100) + ' kilogram', (Math.floor(g / 1000) + 1) + ' kilogram', g + ' kilogram'],
        'İbre ' + lbl + ' (yani ' + g + ' g)。',
        { mode: 'mc', svg: H.SVG3.scaleDial(5, g) });
    },
    function () { // T07 1 公斤等於幾包 200 g / 250 g / 500 g
      var packG = H.pick([200, 250, 500]), cnt = 1000 / packG;
      return H.mkQ(1, 'Her un paketi ' + packG + ' gramdır; bu un paketlerinden kaç tanesi toplamda tam 1 kilogram gelir?',
        cnt + ' paket', [(cnt * 2) + ' paket', (cnt + 1) + ' paket', '10 paket'],
        '1 kilogram = 1 000 gram; 1 000 ÷ ' + packG + ' = ' + cnt + ' paket.', { mode: 'fill' });
    },
    function () { // T08 相同物件總重（單重 × 個數）
      var g = H.pick([180, 220, 240, 260]), n = H.ri(3, 5), tot = g * n;
      return H.mkQ(1, 'Her elma ' + g + ' gramdır, ' + n + ' tane aynı ağırlıktaki elma toplam kaç gram gelir?',
        tot + ' gram', [(tot + g) + ' gram', (g + n) + ' gram', (tot - g) + ' gram'],
        g + ' × ' + n + ' = ' + tot + ' gram.', { mode: 'fill' });
    },
    function () { // T09 兩袋貨品總重（g 加 g 進位成 kg 和 g）
      var a = H.pick([650, 750, 850]), b = H.pick([550, 650, 750]), tot = a + b;
      return H.mkQ(1, 'Bir paket şeker ' + a + ' gram, bir paket tuz ' + b + ' gramdır; iki paket toplam kaç kilogram kaç gram gelir?',
        '1 kilogram ' + (tot - 1000) + ' gram', ['1 kilogram ' + tot + ' gram', '2 kilogram ' + (tot - 1000) + ' gram', (tot - 1000) + ' gram'],
        a + ' + ' + b + ' = ' + tot + ' gram = 1 kilogram ' + (tot - 1000) + ' gram.', { mode: 'mc' });
    },
    function () { // T10 1 公斤減去若干克
      var sub = H.pick([280, 360, 450, 640]), rem = 1000 - sub;
      return H.mkQ(1, '1 kilogramlık bir paket kırmızı fasulyenin ' + sub + ' gramı tatlı yapmak için kullanıldıktan sonra geriye kaç gram kalır?',
        rem + ' gram', [(100 - sub > 0 ? 100 - sub : rem + 100) + ' gram', (rem - 100) + ' gram', (1000 + sub) + ' gram'],
        '1 000 − ' + sub + ' = ' + rem + ' gram.', { mode: 'fill' });
    },
    function () { // T11 比較重量（kg 與 g）
      return H.mkQ(1, '«1 kilogram demir» ile «1 000 gram pamuk» karşılaştırıldığında hangisi daha ağırdır?',
        'İkisi aynı ağırlıktadır', ['1 kilogram demir daha ağırdır', '1 000 gram pamuk daha ağırdır', 'Karşılaştırılamaz'],
        '1 kilogram = 1 000 gramdır; maddesi ister demir ister pamuk olsun, ağırlıkları tamamen eşittir!', { mode: 'mc' });
    },
    function () { // T12 半公斤等於多少克
      return H.mkQ(1, '«Yarım kilogram» domuz eti kaç grama eşittir?',
        '500 gram', ['50 gram', '5 gram', '250 gram'],
        '1 kilogram = 1 000 gram, yarım kilogram = 500 gramdır.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 複合單位中間補零（3 kg 50 g ＝ 3050 g！）
      var kg = H.ri(2, 7), g = H.pick([20, 35, 65, 85]), tot = kg * 1000 + g;
      return H.mkQ(2, '"' + kg + ' kilogram ' + g + ' gram» kaç grama eşittir? (Yüzler basamağına 0 yazmayı unutmayın!)',
        tot + ' gram', [(kg * 100 + g) + ' gram', (kg * 1000 + g * 10) + ' gram', (kg + g) + ' gram'],
        kg + ' kilogram = ' + (kg * 1000) + ' gram, artı ' + g + ' gram = ' + tot + ' gram (yüzler basamağındaki 0\'ı atlayıp ' + (kg * 100 + g) + ' gram yazmayın!).',
        { mode: 'fill', trap: 'Kilogramı grama çevirirken yüzler basamağına 0 eklemeyi unutma' });
    },
    function () { // T14 [陷阱] 連籃稱重求淨重（必須減去空籃重！）
      var tot = H.pick([1850, 2150, 2350]), basket = H.pick([350, 450]), net = tot - basket;
      return H.mkQ(2, 'Bir sepet portakal, sepetiyle birlikte toplam ' + tot + ' gram gelmektedir. Boş sepetin ağırlığı ' + basket + ' gram olduğuna göre, sepetteki portakalların net ağırlığı kaç gramdır?',
        net + ' gram', [(tot + basket) + ' gram', tot + ' gram', (net - basket) + ' gram'],
        'Net ağırlık = Sepetle toplam ağırlık - Boş sepet ağırlığı = ' + tot + ' − ' + basket + ' = ' + net + ' gram.',
        { mode: 'fill', trap: 'Kapla birlikte tartıp net ağırlığı bulma' });
    },
    function () { // T15 [陷阱] 磅秤讀出兩件物件總重，反推其中一件重量（附 SVG）
      var totG = 1600, known = 950, ans = totG - known;
      return H.mkQ(2, 'Ağırlığı ' + known + ' g olan bir karpuz ile bir salkım üzüm birlikte şekildeki tartıya konulduğunda (her küçük bölme 100 g) tartı toplam ağırlığı göstermektedir. Bu salkım üzüm kaç gramdır?',
        ans + ' g', [totG + ' g', (totG + known) + ' g', (ans + 100) + ' g'],
        'Tartıdan okunan toplam ağırlık = ' + totG + ' g; üzümün ağırlığı = ' + totG + ' − ' + known + ' = ' + ans + ' g。',
        { mode: 'fill', svg: H.SVG3.scaleDial(2, totG), trap: 'Tartıyı okuduktan sonra bilinen nesnenin ağırlığını çıkarma' });
    },
    function () { // T16 [陷阱] 重量排序（混合 kg 與 g，全對才給分）
      return H.mkQ(2, '«2 kilogram 40 gram, 2 400 gram, 3 kilogram, 980 gram» ağırlıklarını 【hafiften ağıra】 doğru sıralayın (tamamı doğru olmalıdır):',
        '980 gram < 2 kilogram 40 gram < 2 400 gram < 3 kilogram',
        ['980 gram < 2 400 gram < 2 kilogram 40 gram < 3 kilogram', '3 kilogram < 2 kilogram 40 gram < 980 gram < 2 400 gram', '2 kilogram 40 gram < 980 gram < 2 400 gram < 3 kilogram'],
        'Hepsini grama çevirerek karşılaştırma: 980 g < 2 040 g < 2 400 g < 3 000 g.',
        { mode: 'mc', trap: '2 kg 40 g (2040 g), 2400 g\'dan küçüktür' });
    },
    function () { // T17 [陷阱] 電梯／橋樑限重判斷（單位換算比較）
      var limitKg = 2, boxG = 450, n = 5, totG = boxG * n; // 2250 g > 2000 g 超重！
      return H.mkQ(2, 'Bir bez çanta en fazla ' + limitKg + ' kilogram taşıyabilir. İçine ' + n + ' kutu, her biri ' + boxG + ' gram olan bisküvi konulursa çanta aşırı yüklenir mi? Kaç gram aşar veya kaç gram daha konulabilir?',
        'Aşırı yüklenir, fazlalık: ' + (totG - limitKg * 1000) + ' gram',
        ['Aşırı yüklenmez, 250 gram daha konulabilir', 'Tam olarak 2 kilograma eşittir', 'Aşırı yüklenir, fazlalık: 450 gram'],
        '5 × 450 = 2 250 gram > 2 000 gram (2 kilogram), fazlalık: 2 250 - 2 000 = 250 gram!',
        { mode: 'mc', trap: 'Ağırlık sınırını karşılaştırırken tüm değerleri grama çevirmek gerekir' });
    },
    function () { // T18 [陷阱] 逆向比較重量（「甲比乙輕 450 g，知甲求乙」）
      var a = 1250, diff = 450, b = a + diff;
      return H.mkQ(2, 'A paketinin ağırlığı 1 kilogram 250 gramdır ve B paketinden ' + diff + ' gram «daha hafiftir». B paketi kaç gramdır?',
        b + ' gram', [(a - diff) + ' gram', (b + 100) + ' gram', (a + 1000) + ' gram'],
        'A daha hafif olduğuna göre B daha ağırdır, toplama yapılır: 1 250 + ' + diff + ' = ' + b + ' gram («hafif» kelimesini görünce yanlışlıkla çıkarma yapmayın!).',
        { mode: 'fill', trap: 'Ters karşılaştırmada «hafif» görünce çıkarma yerine toplama yapma' });
    },
    function () { // T19 [高階] 1 盒連 6 粒蘋果總重，知空盒重求每粒蘋果重（列式應用題）
      var box = 160, each = H.pick([180, 210, 220]), n = 6, tot = box + each * n;
      return H.mkQ(3, '(İşlemli problem) Bir hediye kutusunda eşit büyüklükte toplam ' + n + ' elma vardır ve kutuyla birlikte toplam ' + tot + ' gram gelmektedir. Boş kutu ' + box + ' gram olduğuna göre, bir elma ortalama kaç gramdır? (Parantez kullanarak tek işlemle yazın)',
        each + ' gram', [Math.round(tot / n) + ' gram', (tot - box) + ' gram', (each + 20) + ' gram'],
        'İşlem: (' + tot + ' − ' + box + ') ÷ ' + n + ' = ' + (tot - box) + ' ÷ ' + n + ' = ' + each + ' gram (boş kutu ağırlığını çıkarmadan doğrudan bölmeyin!).',
        { mode: 'word', trap: 'Önce boş kutuyu çıkarıp sonra eşit bölme (parantez kullanılmalı)' });
    },
    function () { // T20 [高階] 天平兩邊代換求物件重量（1 西瓜 ＝ 4 蘋果）
      var apple = H.pick([180, 220, 250]), melon = apple * 4, tot = melon + apple * 2;
      return H.mkQ(3, '(Düşünme sorusu) Terazide 1 karpuzun ağırlığı tam olarak 4 özdeş elmanın ağırlığına eşittir. Her elma ' + apple + ' gram ise, 1 karpuz ve 2 elma toplam kaç gramdır?',
        tot + ' gram', [melon + ' gram', (apple * 5) + ' gram', (apple * 8) + ' gram'],
        '1 karpuz + 2 elma = 4 + 2 = 6 elmanın ağırlığı: ' + apple + ' × 6 = ' + tot + ' gram!',
        { mode: 'word', trap: 'Eşit değerleri yerine koyarak toplam ağırlığı bulma' });
    }
  ];

  // =========================================================================
  // 12. MATH-P3-12-MONEY3：香港貨幣（三）：元與毫小數對齊加減（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-12-MONEY3'] = [
    function () { // T01 元和角寫成「$」標價
      var d = H.ri(6, 48), c = H.pick([1, 2, 5, 8]);
      var ans = '$' + d + '.' + c + '0';
      return H.mkQ(1, '"' + d + ' dolar ' + c + ' onluk sent» ifadesini Hong Kong mağazalarındaki yaygın fiyat etiketi biçiminde (iki ondalık basamaklı) yazın:',
        ans, ['$' + d + '.0' + c, '$' + d + c + '.00', '$' + c + '.' + d + '0'],
        '1 onluk sent = 10 sent = $0.10, bu yüzden ' + d + ' dolar ' + c + ' onluk sent şöyle yazılır: ' + ans + '。', { mode: 'mc' });
    },
    function () { // T02 標價轉讀「幾元幾角」
      var d = H.ri(12, 65), c = H.pick([2, 3, 5, 7, 8]);
      return H.mkQ(1, 'Kırtasiye ürününün fiyat etiketinde «$' + d + '.' + c + ' 0» yazıyor; bu kaç dolar kaç onluk sent eder?',
        d + ' dolar ' + c + ' 0 sent', [d + ' dolar ' + (c * 10) + ' 0 sent', c + ' dolar ' + d + ' 0 sent', d + ' dolar ' + c + ' sent'],
        'Ondalık noktasından sonraki ilk basamak «onluk sent»i temsil eder, bu yüzden ' + d + ' dolar ' + c + ' onluk senttir.', { mode: 'mc' });
    },
    function () { // T03 兩件貨品標價相加（無進位）
      var d1 = H.ri(12, 35), c1 = H.ri(1, 4), d2 = H.ri(10, 28), c2 = H.ri(1, 4);
      var tot = H.rd(d1 + d2 + (c1 + c2) / 10, 1);
      return H.mkQ(1, 'Bir tükenmez kalem ' + d1 + ' dolar ' + c1 + ' onluk sent, bir defter ' + d2 + ' dolar ' + c2 + ' onluk senttir; toplam kaç dolar ödenmelidir?',
        tot.toFixed(1) + ' TL', [H.rd(tot + 1, 1).toFixed(1) + ' TL', H.rd(tot - 1, 1).toFixed(1) + ' TL', H.rd(tot + 0.2, 1).toFixed(1) + ' TL'],
        'Dolarları dolarlarla, onluk sentleri onluk sentlerle toplayın: ' + d1 + '.' + c1 + ' + ' + d2 + '.' + c2 + ' = ' + tot.toFixed(1) + ' TL.', { mode: 'fill' });
    },
    function () { // T04 兩件貨品相加（角滿 10 進 1 元！）
      var d1 = H.ri(15, 38), c1 = H.ri(6, 9), d2 = H.ri(11, 29), c2 = H.ri(5, 8);
      var tot = H.rd(d1 + d2 + (c1 + c2) / 10, 1);
      return H.mkQ(1, 'Hesaplama: $' + d1 + '.' + c1 + '0 + $' + d2 + '.' + c2 + '0 =',
        '$' + tot.toFixed(2), ['$' + H.rd(tot - 1, 2).toFixed(2), '$' + H.rd(tot + 1, 2).toFixed(2), '$' + H.rd(tot + 0.1, 2).toFixed(2)],
        c1 + ' onluk sent + ' + c2 + ' 0 sent = ' + (c1 + c2) + ' onluk sent (1 dolar elde, kalan ' + (c1 + c2 - 10) + ' onluk sent), toplam $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T05 標價減法（退 1 元變 10 角！）
      var d1 = H.ri(25, 58), c1 = H.ri(1, 4), d2 = H.ri(10, 20), c2 = H.ri(6, 9);
      var diff = H.rd((d1 + c1 / 10) - (d2 + c2 / 10), 1);
      return H.mkQ(1, 'Hesaplama: $' + d1 + '.' + c1 + '0 − $' + d2 + '.' + c2 + '0 =',
        '$' + diff.toFixed(2), ['$' + H.rd(diff + 1, 2).toFixed(2), '$' + H.rd(diff - 0.1, 2).toFixed(2), '$' + H.rd(diff + 0.2, 2).toFixed(2)],
        c1 + ' onluk sentten ' + c2 + ' onluk sent çıkmaz; dolar basamağından 1 dolar = 10 onluk sent bozulur: $' + d1 + '.' + c1 + '0 − $' + d2 + '.' + c2 + '0 = $' + diff.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T06 硬幣換算（幾個 5 角／2 元湊成某元）
      var dollars = H.ri(4, 12);
      return H.mkQ(1, 'Kaç tane «50 sentlik ($0.50)» madeni para bir araya gelince tam ' + dollars + ' dolar eder?',
        (dollars * 2) + ' tane', [dollars + ' tane', (dollars * 5) + ' tane', (dollars * 10) + ' tane'],
        '2 tane 50 sent = 1 dolar, bu yüzden ' + dollars + ' dolar için ' + dollars + ' × 2 = ' + (dollars * 2) + ' tane 50 sentlik madeni para gerekir.', { mode: 'fill' });
    },
    function () { // T07 香港紙幣找換（一張 100 元可換幾張 20 元）
      var note = H.pick([100, 500]), small = H.pick([20, 50]);
      var cnt = note / small;
      return H.mkQ(1, 'Bir tane ' + note + ' dolarlık Hong Kong banknotu tam olarak kaç tane ' + small + ' dolarlık kâğıt para bozdurulabilir?',
        cnt + ' tane', [(cnt * 2) + ' tane', (cnt + 1) + ' tane', (cnt - 1) + ' tane'],
        note + ' ÷ ' + small + ' = ' + cnt + ' tane.', { mode: 'fill' });
    },
    function () { // T08 數香港硬幣總值
      var n5 = H.ri(2, 4), n2 = H.ri(2, 4), n50c = H.pick([1, 3]);
      var tot = H.rd(n5 * 5 + n2 * 2 + n50c * 0.5, 1);
      return H.mkQ(1, 'Cüzdanda ' + n5 + ' adet 5 dolar, ' + n2 + ' adet 2 dolar ve ' + n50c + ' tane 50 sentlik madeni para var; toplam kaç dolar eder?',
        '$' + tot.toFixed(2), ['$' + H.rd(tot + 1, 2).toFixed(2), '$' + H.rd(tot - 0.5, 2).toFixed(2), '$' + H.rd(tot + 2, 2).toFixed(2)],
        (n5 * 5) + ' + ' + (n2 * 2) + ' + ' + (n50c * 0.5).toFixed(1) + ' = $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T09 付款找回（整十元減元角）
      var paid = 50, price = H.pick([23.5, 28.4, 34.8, 37.2]);
      var change = H.rd(paid - price, 1);
      return H.mkQ(1, 'Fiyatı $' + price.toFixed(2) + ' olan bir hikâye kitabı alıp 50 dolarlık bir banknot verirseniz kaç dolar para üstü almalısınız?',
        '$' + change.toFixed(2), ['$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2), '$' + price.toFixed(2)],
        '$50.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T10 比較兩店價錢相差
      var p1 = H.pick([18.8, 22.5, 26.4]), p2 = H.rd(p1 - H.pick([2.9, 3.6, 4.7]), 1);
      var diff = H.rd(p1 - p2, 1);
      return H.mkQ(1, 'Aynı matara A mağazasında $' + p1.toFixed(2) + ', B mağazasında ise $' + p2.toFixed(2) + ' fiyatına satılıyor. B mağazası A mağazasından kaç dolar daha ucuzdur?',
        '$' + diff.toFixed(2), ['$' + H.rd(diff + 1, 2).toFixed(2), '$' + H.rd(p1 + p2, 2).toFixed(2), '$' + H.rd(diff - 0.2, 2).toFixed(2)],
        '$' + p1.toFixed(2) + ' − $' + p2.toFixed(2) + ' = $' + diff.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T11 香港流通硬幣種類常識
      return H.mkQ(1, 'Hong Kong\'da şu anda dolaşımda olan yasal madeni paralar arasında aşağıdakilerden hangisi 【YOKTUR】?',
        '3 dolar', ['2 dolar', '50 sent', '10 TL'],
        'Hong Kong\'da dolaşımdaki madeni paralar 10 sent, 20 sent, 50 sent, 1 dolar, 2 dolar, 5 dolar ve 10 dolardır; 3 dolarlık madeni para yoktur.', { mode: 'mc' });
    },
    function () { // T12 三件小食合計
      var a = 6.5, b = 8.8, c = 4.7, tot = H.rd(a + b + c, 1);
      return H.mkQ(1, 'Zeynep şunları aldı: yumurtalı tart $' + a.toFixed(2) + ', meyve suyu $' + b.toFixed(2) + ' ve ekmek $' + c.toFixed(2) + '; toplam kaç dolar ödemelidir?',
        '$' + tot.toFixed(2), ['$19.00', '$21.00', '$18.50'],
        '6.50 + 8.80 + 4.70 = $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 整元減元角退位（$100 － $36.40 易錯算 $64.40！）
      var price = H.pick([36.4, 42.7, 58.6, 63.8]);
      var change = H.rd(100 - price, 1);
      var wrong = H.rd(100 - Math.floor(price) + (price % 1), 1);
      return H.mkQ(2, 'Fiyatı $' + price.toFixed(2) + ' olan bir okul çantası alıp 100 dolarlık bir banknot verirseniz kaç dolar para üstü almalısınız? (Onluklara bozma/ödünç alma işlemine dikkat edin!)',
        '$' + change.toFixed(2), ['$' + wrong.toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2)],
        '$100\'ü $100.00 olarak yazıp birler basamağından 1 bozun: $100.00 - $' + price.toFixed(2) + ' = $' + change.toFixed(2) + ' (Yanlışlıkla $' + wrong.toFixed(2) + '!)。',
        { mode: 'fill', trap: 'Tam dolardan küsuratlı dolar çıkarırken 1 dolar bozmayı unutma' });
    },
    function () { // T14 [陷阱] 小數點不對齊陷阱（$12 ＋ $4.50 ≠ $16.05！）
      var a = H.ri(14, 28), b = H.pick([3.5, 4.8, 6.2, 7.5]), ans = H.rd(a + b, 1);
      return H.mkQ(2, 'Bir resim kitabı ' + a + ' dolar, bir kutu boya kalemi $' + b.toFixed(2) + ' fiyatındadır; ikisi birlikte toplam kaç dolardır?',
        '$' + ans.toFixed(2), ['$' + H.rd(a / 10 + b, 2).toFixed(2), '$' + H.rd(ans + 1, 2).toFixed(2), '$' + H.rd(ans - 0.5, 2).toFixed(2)],
        a + ' dolar, yani $' + a + '.00 eder; ondalık noktalarını alt alta hizalayarak toplayın: $' + a + '.00 + $' + b.toFixed(2) + ' = $' + ans.toFixed(2) + '。',
        { mode: 'fill', trap: 'Tam sayı ile ondalıklı tutarda ondalık noktasını hizalamama' });
    },
    function () { // T15 [陷阱] 「差多少元才夠買」（還欠款項）
      var have = H.pick([34.5, 42.8, 56.4]), price = H.rd(have + H.pick([15.8, 17.6, 23.9]), 1);
      var shortAmt = H.rd(price - have, 1);
      return H.mkQ(2, 'Bir oyuncak modelin fiyatı $' + price.toFixed(2) + '，' + H.pick(H.NAMES) + ' şu anda yalnızca $' + have.toFixed(2) + ' paraya sahip; alabilmek için kaç dolara daha ihtiyacı var?',
        '$' + shortAmt.toFixed(2), ['$' + H.rd(shortAmt + 1, 2).toFixed(2), '$' + H.rd(price + have, 2).toFixed(2), '$' + H.rd(shortAmt - 0.2, 2).toFixed(2)],
        'Eksik tutar = $' + price.toFixed(2) + ' − $' + have.toFixed(2) + ' = $' + shortAmt.toFixed(2) + '。',
        { mode: 'fill', trap: 'Ondalıklı çıkarma (ödünç alma) ile eksik tutarı bulma' });
    },
    function () { // T16 [陷阱] 價目表多餘資訊干擾
      var p1 = 12.8, p2 = 9.5, p3 = 25.0;
      var tot = H.rd(p1 + p2, 1);
      return H.mkQ(2, 'Kantin fiyat listesi: Sandviç $12.80, sıcak çikolata $9.50, salata $25.00. Yusuf sadece bir sandviç ve bir bardak sıcak çikolata aldı; toplam kaç dolar ödemelidir?',
        '$' + tot.toFixed(2), ['$47.30', '$37.80', '$34.50'],
        'Salata fiyatı gereksiz bilgidir; toplam tutar = $12.80 + $9.50 = $' + tot.toFixed(2) + '。',
        { mode: 'fill', trap: 'Fiyat listesindeki gereksiz bilgi çeldiricisi' });
    },
    function () { // T17 [陷阱] 4 元 5 仙（$4.05）vs 4 元 5 角（$4.50）！
      var d = H.ri(3, 9), c = H.pick([2, 5, 8]);
      return H.mkQ(2, '"' + d + ' dolar ' + c + ' onluk sent» tutarını fiyat etiketi olarak yazarken Emir «$' + d + '.0' + c + ' » şeklinde yazdı; bu doğru mu? Doğrusu nasıl yazılmalıdır?',
        'Yanlış, doğru yazılışı $' + d + '.' + c + '0',
        ['Doğru, tam olarak $' + d + '.0' + c, 'Yanlış, doğru yazılışı $' + d + '.00' + c, 'Yanlış, doğru yazılışı $0. ' + d + c],
        c + ' 0 sent = ' + (c * 10) + ' senttir, onda birler basamağına yazılmalıdır: $' + d + '.' + c + '0($' + d + '.0' + c + ' ise ' + c + ' senttir!).',
        { mode: 'mc', trap: 'Onluk sent yerine sent olarak yanlış yazma ($X.0Y ile $X.Y0)' });
    },
    function () { // T18 [陷阱] 付兩張紙幣（例如兩張 20 元 ＝ 40 元）求找回
      var price = H.pick([28.6, 31.4, 33.8]), paid = 40, change = H.rd(paid - price, 1);
      return H.mkQ(2, 'Kırtasiye alışverişi toplam $' + price.toFixed(2) + ' tutmaktadır; Defne 【iki tane 20 dolarlık】 banknot verdiğine göre kaç dolar para üstü almalıdır?',
        '$' + change.toFixed(2), ['$' + H.rd(Math.abs(20 - price), 2).toFixed(2), '$' + H.rd(50 - price, 2).toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2)],
        'İki tane 20 dolarlık banknot toplam $40.00 eder; para üstü = $40.00 - $' + price.toFixed(2) + ' = $' + change.toFixed(2) + '。',
        { mode: 'fill', trap: 'Birden fazla banknotun toplam ödeme tutarını hesaplama' });
    },
    function () { // T19 [高階] 買兩件貨品加「買滿 50 元減 5 元」優惠找回（列式應用題）
      var p1 = 28.5, p2 = 26.8, disc = 5, paid = 100;
      var net = H.rd(p1 + p2 - disc, 1), change = H.rd(paid - net, 1);
      return H.mkQ(3, '(İşlemli problem) Süpermarket kampanyası: «$50 ve üzeri alışverişte anında $5 indirim». Annesi $28.50\'lik meyve ve $26.80\'lik taze süt aldı ve 100 dolarlık banknot verdi; kaç dolar para üstü almalıdır? (Parantez kullanarak tek işlemle yazın)',
        '$' + change.toFixed(2), ['$' + net.toFixed(2), '$' + H.rd(paid - p1 - p2, 2).toFixed(2), '$' + H.rd(change - 5, 2).toFixed(2)],
        'İşlem: 100 - (28.50 + 26.80 - 5) = 100 - 50.30 = $' + change.toFixed(2) + '。',
        { mode: 'word', trap: 'Alt limitli indirim ve 100 dolardan ondalıklı para üstü hesaplama' });
    },
    function () { // T20 [高階] 買 2 件相同貨品總價找回（小數連加＋退位）
      var p = H.pick([16.8, 18.5, 22.4]), paid = 50;
      var tot = H.rd(p * 2, 1), change = H.rd(paid - tot, 1);
      return H.mkQ(3, '(İşlemli problem) Her bir kutu çikolata $' + p.toFixed(2) + ', babası 2 kutu aldı ve 50$\'lık bir banknotla ödedi; kaç $ para üstü almalıdır?',
        '$' + change.toFixed(2), ['$' + tot.toFixed(2), '$' + H.rd(paid - p, 2).toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2)],
        '2 kutu toplam $' + p.toFixed(2) + ' + $' + p.toFixed(2) + ' = $' + tot.toFixed(2) + '; para üstü $50.00 - $' + tot.toFixed(2) + ' = $' + change.toFixed(2) + '。',
        { mode: 'word', trap: 'Aynı fiyattaki iki ürünün toplamından para üstü' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['tr'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 13. MATH-P3-13-PARALLEL：平行線（20 種題型，附線段 SVG！）
  // =========================================================================
  B.P3['MATH-P3-13-PARALLEL'] = [
    function () { // T01 辨認平行線（附 SVG）
      return H.mkQ(1, 'Şekildeki A ve B doğrularını inceleyin; birbirlerine göre durumları nedir?',
        'Birbirine paralel (bir paralel doğru çiftidir)', ['Birbirine dik', 'Dar açı oluşturacak şekilde kesişirler', 'Eğri çizgi'],
        'A ve B doğruları her iki yönde ne kadar uzatılırsa uzatılsın asla kesişmez ve aralarındaki dik uzaklık her yerde eşittir; bu nedenle bir paralel doğru çiftidir.',
        { mode: 'mc', svg: H.SVG3.parallelLines('parallel') });
    },
    function () { // T02 辨認垂直線與平行線區別（附 SVG）
      return H.mkQ(1, 'Şekildeki iki doğru bir dik açı (90°) oluşturacak şekilde kesişmektedir. Bu iki doğruya ne ad verilir?',
        'Dik doğrular (birbirine dik)', ['Paralel doğrular (birbirine paralel)', 'Eğri çizgi', 'Yay çizgisi'],
        'Dik açı oluşturacak şekilde kesişen iki doğruya "dik doğrular", asla kesişmeyenlere ise "paralel doğrular" denir.',
        { mode: 'mc', svg: H.SVG3.parallelLines('perp') });
    },
    function () { // T03 平行線的核心定義
      return H.mkQ(1, 'Aynı düzlemdeki "bir paralel doğru çifti" tanımı için aşağıdakilerden hangisi en doğrudur?',
        'İki doğru asla kesişmez ve aralarındaki dik uzaklık her yerde eşittir',
        ['İki doğru parçası şu anda birbirine değmiyorsa paraleldir', 'Uzunlukları tamamen aynı olması gereken iki doğru parçasıdır', 'Mutlaka yatay konumlandırılmış iki doğru olmalıdır'],
        'Paralel doğruların temel özelliği "sonsuza kadar uzatıldığında asla kesişmemesi" ve "aralarındaki dik uzaklığın her yerde eşit olması"dır; uzunlukları eşit olmak ya da yatay olmak zorunda değildir.', { mode: 'mc' });
    },
    function () { // T04 生活中的平行線實例
      var good = H.pick(['Düz bir metro hattının iki rayı', 'Cetvelin üst ve alt düz kenarları', 'Yaya geçidindeki beyaz şeritler', 'Dikdörtgen yazı tahtasının üst ve alt kenarları']);
      return H.mkQ(1, 'Günlük hayattaki aşağıdaki örneklerden hangisi "paralel doğrular"ı en iyi temsil eder?',
        good, ['Makasın açık iki ağzı', 'Saat tam 3\'teki akrep ve yelkovan', '"V" harfinin iki çizgisi'],
        good + ' arasındaki uzaklık her yerde eşittir ve kesişmezler; bu nedenle paralel doğrulara örnektir.', { mode: 'mc' });
    },
    function () { // T05 數長方形有多少組平行線
      return H.mkQ(1, 'Bir dikdörtgende birbirine paralel kaç çift karşılıklı kenar vardır?',
        '2 çift', ['1 çift', '4 çift', '0 çift'],
        'Dikdörtgenin "üst-alt" 1 çift ve "sol-sağ" 1 çift olmak üzere toplam 2 çift paralel karşılıklı kenarı vardır.', { mode: 'mc' });
    },
    function () { // T06 數梯形有多少組平行線（附 SVG）
      return H.mkQ(1, 'Şekildeki yamuğa bakın; birbirine paralel kaç çift kenarı vardır ve bunlar hangileridir?',
        'Yalnızca 1 çift (üst kenar A ve alt kenar C)', ['2 çift vardır (A ile C ve B ile D)', '4 çift vardır', 'Paralel kenarı yoktur'],
        'Yamuğun yalnızca bir çift karşılıklı kenarı paraleldir (A // C); yan kenarlar B ve D yukarı doğru uzatıldığında sonunda kesişir.',
        { mode: 'mc', svg: H.SVG3.parallelLines('trap') });
    },
    function () { // T07 數三角形有沒有平行邊
      return H.mkQ(1, 'Bir üçgende en fazla kaç çift birbirine paralel kenar bulunabilir?',
        '0 çift (paralel kenarı yoktur)', ['1 çift', '2 çift', '3 çift'],
        'Üçgenin herhangi iki kenarı bir köşede kesişir, bu nedenle asla paralel kenarı olamaz!', { mode: 'mc' });
    },
    function () { // T08 正六邊形有多少組平行對邊
      return H.mkQ(1, 'Bir "düzgün altıgen"de birbirine paralel kaç çift karşılıklı kenar vardır?',
        '3 çift', ['2 çift', '6 çift', '1 çift'],
        'Düzgün altıgenin 6 kenarı ikişer ikişer karşılıklı olarak paraleldir; toplam 6 ÷ 2 = 3 çift paralel kenar vardır.', { mode: 'mc' });
    },
    function () { // T09 平行線間垂直距離處處相等（數值題）
      var d = H.ri(3, 9);
      return H.mkQ(1, 'A doğrusu ve B doğrusu birbirine paraleldir. Sol uçta iki doğru arasındaki dik uzaklık ' + d + ' cm olarak ölçülürse, sağa doğru 20 cm ilerledikten sonra iki doğru arasındaki dik uzaklık kaç cm olur?',
        d + ' cm', [(d + 20) + ' cm', (d * 2) + ' cm', '20 cm'],
        'Paralel doğrular arasındaki uzaklık her yerde eşittir; sağa ne kadar gidilirse gidilsin dik uzaklık yine ' + d + ' cm!', { mode: 'fill' });
    },
    function () { // T10 畫平行線的工具方法
      return H.mkQ(1, 'Verilen bir doğruya tam olarak paralel bir doğru çizmek için genellikle hangi geometri araçları kaydırılarak birlikte kullanılır?',
        'Bir cetvel ve bir dik gönye', ['Yalnızca bir pergel', 'Yalnızca bir silgi', 'Yalnızca bir açıölçer (iletki)'],
        'Gönyenin bir dik kenarını cetvele yaslayıp kaydırarak tam paralel bir doğru çizebilirsiniz.', { mode: 'mc' });
    },
    function () { // T11 英文字母找平行線
      var good = H.pick(['H', 'E', 'F', 'N', 'Z']);
      return H.mkQ(1, 'Standart büyük harflerden hangisi bir çift "paralel çizgi" içerir?',
        good, ['L', 'T', 'V'],
        'Büyük ' + good + ' harfi birbirine paralel çizgiler içerir; L ve T\'de yalnızca dik çizgiler vardır, V\'nin ise iki kenarı kesişir.', { mode: 'mc' });
    },
    function () { // T12 判斷是否平行（斜放的平行線仍是平行線！）
      return H.mkQ(1, 'Sağ yukarıya doğru 45° eğimli iki doğru arasındaki uzaklık her yerde eşittir. Bunlar paralel doğru mudur?',
        'Evet, paralel doğrular yatay, dikey veya herhangi bir eğimde olabilir',
        ['Hayır, paralel doğrular mutlaka yatay olmalıdır', 'Hayır, eğik doğrular kesinlikle paralel değildir', 'Yalnızca dikey doğrular paralel sayılır'],
        'Aynı düzlemde asla kesişmedikleri sürece her yöndeki (yatay, dikey, eğik) doğrular paralel olabilir!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 視覺看起來未相交但延長後會相交的線段！（附 SVG）
      return H.mkQ(2, 'Şekildeki iki yeşil doğru parçasına bakın. Şu anda kesişmiyorlar; bunlar paralel midir? Neden?',
        'Hayır, çünkü aralarındaki uzaklık giderek daralıyor ve sağa doğru uzatıldıklarında mutlaka kesişeceklerdir',
        ['Evet, çünkü şekildeki iki çizgi birbirine değmiyor', 'Evet, çünkü ikisi de doğrudur', 'Belirlenemez'],
        'Paralel olup olmadığını anlamak için "sonsuza uzatıldığında" kesişip kesişmeyeceğine bakılmalıdır! Şekildeki çizgiler solda geniş, sağda dardır; uzatıldıklarında kesinlikle kesişirler, bu yüzden paralel değildirler!',
        { mode: 'mc', svg: H.SVG3.parallelLines('converge'), trap: 'Kısa doğru parçalarının şu anda kesişmemesini paralel sanma hatası' });
    },
    function () { // T14 [陷阱] 兩條長度不同的線段能否互相平行？
      return H.mkQ(2, 'Birinci doğru parçası 3 cm, ikinci doğru parçası 10 cm uzunluğundadır; ikisi de yatay konumlandırılmıştır ve aralarındaki uzaklık her yerde 4 cm\'dir. Bunlar birbirine paralel midir?',
        'Birbirine paraleldir (paralellik doğru parçasının uzunluğuna bağlı değildir)', ['Paralel değildir, çünkü uzunlukları eşit değildir', 'Paralel değildir, çünkü çok kısadır', 'Yalnızca dik olarak kabul edilebilir'],
        'Paralellik yalnızca yönlerinin aynı olmasına ve uzatıldıklarında asla kesişmemelerine bağlıdır; doğru parçalarının uzunluklarıyla ilgisi yoktur!',
        { mode: 'mc', trap: 'Paralel doğru parçalarının eşit uzunlukta olması gerektiğini sanma hatası' });
    },
    function () { // T15 [陷阱] 同垂直於第三條直線的兩條直線互相平行！
      return H.mkQ(2, 'Aynı düzlemde A doğrusu C doğrusuna diktir, B doğrusu da C doğrusuna diktir (A ve B farklı doğrulardır). A ve B doğruları birbirine göre nasıldır?',
        'Birbirine paraleldir', ['Birbirine dik', 'Dar açı oluşturacak şekilde kesişir', 'Hiçbir ilişkileri yoktur'],
        'Aynı düzlemde aynı doğruya dik olan iki doğru mutlaka "birbirine paraleldir" (örneğin bir merdivenin iki yan direği basamaklara diktir).',
        { mode: 'mc', trap: 'Üçüncü bir doğruya dik olan iki doğru mutlaka birbirine paraleldir' });
    },
    function () { // T16 [陷阱] 平行線間的「垂線段最短」（斜線比垂直距離長！）
      var d = H.ri(4, 8);
      return H.mkQ(2, 'İki paralel doğru arasındaki dik uzaklık ' + d + ' cm\'dir. İki paralel doğru arasına bu iki doğruyu birleştiren bir "eğik doğru parçası" çizilirse, bu eğik doğru parçasının uzunluğu kesinlikle nasıl olur?',
        'Şundan büyük: ' + d + ' cm', ['Şuna eşit: ' + d + ' cm', 'Şundan küçük: ' + d + ' cm', 'Kesinlikle şu kadar: ' + (d * 2) + ' cm'],
        'İki paralel doğru arasındaki "en kısa çizgi dik doğru parçasıdır"; eğik çizilen her doğru parçası dik uzaklık olan ' + d + ' cm\'den kesinlikle daha uzundur!',
        { mode: 'mc', trap: 'Paralel doğrular arasındaki en kısa doğru parçası dik olanıdır' });
    },
    function () { // T17 [陷阱] 字母「E」有幾組平行線？（3 條橫線兩兩平行 ＝ 3 對！）
      return H.mkQ(2, 'Büyük "E" harfinde üst, orta ve alt yatay doğru parçalarının üçü de birbirine paraleldir. Bunlar toplamda kaç çift paralel doğru oluşturur?',
        '3 çift (üst-orta, orta-alt, üst-alt)', ['1 çift', '2 çift', '6 çift'],
        'Birbirine paralel 3 doğru ikişerli eşleştirilirse: 1. ile 2., 2. ile 3., 1. ile 3. olmak üzere toplam 3 çift oluşur!',
        { mode: 'mc', trap: '3 paralel doğru 2 değil, 3 çift oluşturur' });
    },
    function () { // T18 [陷阱] 同一組平行線之間畫出所有垂直線段，它們的關係是？
      return H.mkQ(2, 'İki yatay paralel doğru arasında, üst ve alt doğruyu birleştiren 3 dik doğru parçası çizilmiştir. Bu 3 dik doğru parçasının uzunlukları ve birbirine göre konumları nasıldır?',
        'Uzunlukları tamamen eşittir ve birbirlerine paraleldirler',
        ['Uzunlukları birbirinden farklıdır ama birbirlerine paraleldirler', 'Uzunlukları eşittir ama birbirleriyle kesişirler', 'Yalnızca ortadaki en uzundur'],
        'Paralel doğrular arasındaki uzaklık her yerde eşittir ve aynı tabana dik olan doğru parçaları birbirine paraleldir; dolayısıyla bu 3 dik doğru parçası hem eşit uzunlukta hem de birbirine paraleldir!',
        { mode: 'mc', trap: 'Paralel doğrular arasındaki tüm dik doğru parçaları hem eşit uzunlukta hem de paraleldir' });
    },
    function () { // T19 [高階] 兩組平行線相交圍成甚麼圖形？
      return H.mkQ(3, '(Düşündürücü Soru) Aynı düzlemde "farklı yönlerdeki iki paralel doğru çifti" birbiriyle kesiştirildiğinde, ortada oluşturdukları dörtgen "kesinlikle" hangi şekil olur?',
        'Paralelkenar', ['Yamuk', 'Kare', 'Üçgen'],
        'Ortada oluşan dörtgenin tam "iki çift paralel karşılıklı kenarı" vardır, bu nedenle kesinlikle paralelkenardır (iki çift birbirine dikse dikdörtgen veya kare olur, ancak bunlar da paralelkenar sayılır)!',
        { mode: 'mc', trap: 'İki paralel doğru çiftinin kesişimi mutlaka paralelkenar oluşturur' });
    },
    function () { // T20 [高階] 數方格／漢字「田」或「井」的平行線對數
      return H.mkQ(3, '(Düşündürücü Soru) Bir düzgün beşgende birbirine paralel kaç çift kenar vardır? (Kenar sayısı tek olan düzgün çokgenlere dikkat!)',
        '0 çift (birbirine paralel kenarı yoktur)', ['1 çift', '2 çift', '5 çift'],
        'Yalnızca kenar sayısı "çift" olan düzgün çokgenlerin (kare, düzgün altıgen, düzgün sekizgen...) paralel karşılıklı kenarları vardır; düzgün beşgenin hiçbir iki kenarı paralel değildir!',
        { mode: 'mc', trap: 'Kenar sayısı tek olan düzgün çokgenlerin paralel karşılıklı kenarı yoktur' });
    }
  ];

  // =========================================================================
  // 14. MATH-P3-14-QUADS2：平行四邊形與梯形的特性（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-14-QUADS2'] = [
    function () { // T01 平行四邊形定義
      return H.mkQ(1, '"Paralelkenar" için aşağıdakilerden hangisi kesinlikle sahip olduğu bir özelliktir?',
        'Karşılıklı iki çift kenarı birbirine paraleldir ve karşılıklı kenar uzunlukları eşittir',
        ['Yalnızca bir çift karşılıklı kenarı paraleldir', 'Dört kenarının tamamı mutlaka eşittir', 'Dört açısı da mutlaka dik açıdır'],
        'Paralelkenarın iki çift paralel ve eşit karşılıklı kenarı ile eşit karşılıklı açıları vardır; ancak dik açıları veya dört kenarının da eşit olması gerekmez.', { mode: 'mc' });
    },
    function () { // T02 梯形定義（香港標準：只有一組對邊平行！）
      return H.mkQ(1, 'Bir dörtgenin "yalnızca bir çift karşılıklı kenarı paralel" ise bu şekle ne ad verilir?',
        'Yamuk', ['Paralelkenar', 'Dikdörtgen', 'Kare'],
        'Yalnızca bir çift karşılıklı kenarı paralel olan dörtgen yamuktur.', { mode: 'mc', svg: H.SVG3.parallelLines('trap') });
    },
    function () { // T03 平行四邊形對邊相等求未知邊長
      var a = H.ri(7, 15), b = H.ri(4, 6);
      return H.mkQ(1, 'Bir paralelkenarın komşu iki kenarının uzunluğu sırasıyla ' + a + ' cm ve ' + b + ' cm\'dir. Diğer iki kenarın uzunlukları kaçar cm\'dir?',
        a + ' cm ve ' + b + ' cm', [a + ' cm ve ' + a + ' cm', b + ' cm ve ' + b + ' cm', (a + b) + ' cm ve ' + b + ' cm'],
        'Paralelkenarın karşılıklı kenarları eşit olduğundan karşıdaki iki kenar da sırasıyla ' + a + ' cm ve ' + b + ' cm。', { mode: 'mc' });
    },
    function () { // T04 平行四邊形周界（四邊相加）
      var a = H.ri(8, 15), b = H.ri(4, 7), p = 2 * (a + b);
      return H.mkQ(1, 'Bir paralelkenarın komşu iki kenarının uzunluğu sırasıyla ' + a + ' santimetre ve ' + b + ' santimetredir; dört kenarının toplam uzunluğu (çevresi) kaç santimetredir?',
        p + ' santimetre', [(a + b) + ' santimetre', (a * b) + ' santimetre', (2 * a + b) + ' santimetre'],
        'Karşılıklı kenarlar eşittir, toplam uzunluk = (' + a + ' + ' + b + ') × 2 = ' + p + ' santimetredir.', { mode: 'fill' });
    },
    function () { // T05 直角梯形的直角數量
      return H.mkQ(1, 'Bir "dik yamuk"un içinde toplam kaç tane dik açı vardır?',
        '2 adet', ['1 adet', '3 tane', '4 tane'],
        'Yamuğun alt ve üst tabanları paraleldir; bir yan kenar tabana dikse hem alt hem de üst tabanla birer dik açı oluşturur, yani toplam 2 dik açı vardır!', { mode: 'mc' });
    },
    function () { // T06 等腰梯形的特性
      return H.mkQ(1, '"İkizkenar yamuk"un yalnızca bir çift paralel kenara sahip olması dışında başka hangi özelliği vardır?',
        'Paralel olmayan iki yan kenarının uzunlukları eşittir', ['Üst taban ve alt taban uzunlukları eşittir', 'Dört kenarının tamamı eşittir', 'Dört açısı da dik açıdır'],
        'İkizkenar yamuğun iki eğik yan kenarının uzunluğu eşittir (ancak alt ve üst tabanlar eşit olamaz, aksi hâlde paralelkenara dönüşür!).', { mode: 'mc' });
    },
    function () { // T07 香港集合包容定義：正方形與長方形均屬平行四邊形！
      return H.mkQ(1, 'İlkokul matematik sınıflandırmasına göre aşağıdaki dörtgenlerden hangisi paralelkenar 【sayılır】?',
        'Hem dikdörtgen hem de kare paralelkenar sayılır',
        ['Yalnızca eğik olanlar paralelkenar sayılır, dikdörtgen sayılmaz', 'Yamuk paralelkenar sayılır', 'Yalnızca kare sayılır, dikdörtgen sayılmaz'],
        'Hem dikdörtgenin hem de karenin iki çift paralel karşılıklı kenarı vardır; dolayısıyla paralelkenar tanımına tamamen uyarlar!', { mode: 'mc' });
    },
    function () { // T08 飲管選材砌平行四邊形
      return H.mkQ(1, 'Emir, 4 pipet kullanarak bir paralelkenar oluşturmak istiyor. Aşağıdaki pipet uzunluğu gruplarından hangisiyle bir paralelkenar 【oluşturulabilir】?',
        '6 cm, 6 cm, 9 cm, 9 cm', ['5 cm, 6 cm, 7 cm, 8 cm', '4 cm, 4 cm, 4 cm, 8 cm', '5 cm, 5 cm, 6 cm, 9 cm'],
        'Paralelkenarın karşılıklı kenarları eşit olmalıdır; bu nedenle 4 pipetin iki çift eşit uzunlukta olması gerekir (6, 6, 9, 9).', { mode: 'mc' });
    },
    function () { // T09 飲管選材砌梯形
      return H.mkQ(1, 'Bir "ikizkenar yamuk" oluşturmak için aşağıdaki kenar uzunluğu gruplarından hangisi en uygundur?',
        'Üst taban 5 cm, alt taban 9 cm, iki yan kenar 6\'şar cm',
        ['Üst taban 7 cm, alt taban 7 cm, iki yan kenar 6\'şar cm', 'Dört kenarın tamamı 6 cm', 'Üst taban 5 cm, alt taban 9 cm, yan kenarlar 4 cm ve 7 cm'],
        'İkizkenar yamukta "iki yan kenar eşit" ve "üst ile alt tabanlar farklı uzunlukta" olmalıdır (üst ve alt tabanların ikisi de 7 cm olursa paralelkenar olur!).', { mode: 'mc' });
    },
    function () { // T10 梯形的上底、下底與腰
      return H.mkQ(1, 'Bir yamukta birbirine paralel olan karşılıklı kenar çiftine ne ad verilir?',
        'Üst taban ve alt taban', ['İki yan kenar', 'Köşegen', 'Yükseklik ve eğik kenar'],
        'Yamukta birbirine paralel olan karşılıklı kenar çifti "üst taban" ve "alt taban"dır (yamuk yatay konuma getirilse bile paralel kenarlar yine alt ve üst tabandır!).', { mode: 'mc' });
    },
    function () { // T11 平行四邊形活動易變形特性（生活應用）
      return H.mkQ(1, 'Akordiyon demir kapılar ve katlanır askılıklar genellikle "paralelkenar" ızgara şeklinde tasarlanır. Bu tasarımda paralelkenarın hangi özelliğinden yararlanılır?',
        'Kolayca çekilip şekil değiştirebilmesi (kararlı olmaması)', ['Kesinlikle şekil değiştirmemesi (kararlı olması)', 'Sadece bir çift paralel kenara sahip olması', 'Dört açısının da sabit dik açı olması'],
        'Üçgen kararlıdır ve kolayca şekil değiştirmez; paralelkenar ise kolayca hareket edip uzayıp kısalabildiği için akordiyon kapılar için uygundur.', { mode: 'mc' });
    },
    function () { // T12 判斷是否屬於四邊形
      return H.mkQ(1, 'Paralelkenar ve yamuğun her ikisinin de kaç kenarı ve kaç açısı vardır?',
        '4 kenar, 4 açı', ['3 kenar, 3 açı', '4 kenar, 2 açı', '5 kenar, 5 açı'],
        'Her ikisi de dörtgendir; her birinin 4 düz kenarı ve 4 açısı vardır.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 釘板上把平行四邊形其中一個頂點移動一格變梯形
      return H.mkQ(2, 'Geometri tahtasında bir dikdörtgen oluşturuldu (üst taban 5 birim, alt taban 5 birim). Sağ üst köşedeki lastik yalnızca sağa doğru 2 birim uzatılırsa (üst taban 7 birim, alt taban 5 birim olur), bu şekil hangi dörtgene dönüşür?',
        'Dik yamuk', ['Paralelkenar', 'Kare', 'Eşkenar dörtgen'],
        'Üst ve alt tabanlar hâlâ paralel ancak uzunlukları artık eşit değil (7 ≠ 5) ve sol tarafta iki dik açı korunduğu için şekil bir "dik yamuk" olur!',
        { mode: 'mc', trap: 'Geometri tahtasında tek bir köşeyi çekerek paralelkenarı yamuğa dönüştürme' });
    },
    function () { // T14 [陷阱] 一個梯形【最多】可以有多少個直角？（2 個，不可能是 3 個！）
      return H.mkQ(2, 'Bir yamuğun "en fazla" kaç tane dik açısı olabilir?',
        '2 adet', ['1 adet', '3 tane', '4 tane'],
        'Bir dörtgende 3 dik açı varsa, 4. açı da mutlaka dik açı olur ve şekil dikdörtgene dönüşür (iki çift karşılıklı kenarı paralel olduğu için artık yamuk değildir!). Bu nedenle bir yamuğun en fazla 2 dik açısı olabilir!',
        { mode: 'mc', trap: 'Bir yamuğun 3 veya 4 dik açısı olamaz' });
    },
    function () { // T15 [陷阱] 一個梯形【最多】可以有多少條邊相等？（3 條！）
      return H.mkQ(2, 'Bir yamuğun "en fazla" kaç kenarının uzunluğu birbirine eşit olabilir?',
        '3 kenar', ['2 tane', '4 tane', '0 tane'],
        '4 kenarın tamamı eşit olursa şekil eşkenar dörtgen / kare olur (iki çift paralel kenar, yamuk değildir); ancak "üst taban = sol yan kenar = sağ yan kenar" olan bir ikizkenar yamukta 3 kenar eşit olabilir!',
        { mode: 'mc', trap: 'Yamukta en fazla 3 kenar eşit olabilir (4 kenar eşit olursa eşkenar dörtgen olur)' });
    },
    function () { // T16 [陷阱] 橫放的梯形辨別（平行對邊在左右！）
      return H.mkQ(2, 'Bir yamuk 90° döndürülerek yan yatırılıyor ve birbirine paralel olan karşılıklı kenarlar sol ve sağ tarafa geliyor. Bu şekil hâlâ bir yamuk mudur?',
        'Evet, bir şeklin biçimi döndürülme yönüne göre değişmez', ['Hayır, yamuğun paralel kenarları üstte ve altta olmalıdır', 'Paralelkenara dönüşür', 'Dikdörtgene dönüşür'],
        '"Yalnızca bir çift karşılıklı kenarı paralel" olduğu sürece hangi açıya döndürülürse döndürülsün şekil yine yamuktur!',
        { mode: 'mc', trap: 'Şekiller döndürüldüğünde biçimi değişmez' });
    },
    function () { // T17 [陷阱] 長方形框架拉斜成平行四邊形，邊長與角怎變？
      return H.mkQ(2, 'Bir dikdörtgen çerçeve yan yatırılıp itilerek genel bir paralelkenara dönüştürüldüğünde dört kenarının uzunlukları ve dört açısı nasıl değişir?',
        'Dört kenarın uzunluğu değişmez; dört dik açı, iki dar açı ve iki geniş açıya dönüşür',
        ['Dört kenar kısalır; dört açı hâlâ dik açıdır', 'Karşılıklı kenarlar artık eşit olmaz; yamuğa dönüşür', 'Dört kenar uzar; iki dik açı oluşur'],
        'Çerçevenin kenar uzunlukları değişmediği için karşılıklı kenarlar hâlâ eşit ve paraleldir; ancak 4 adet 90° açı, 2 dar açı ve 2 geniş açıya dönüşür.',
        { mode: 'mc', trap: 'Çerçeve yan itildiğinde kenar uzunlukları değişmez, açılar değişir' });
    },
    function () { // T18 [陷阱] 多項分類（全對才給分）：以下哪些有兩組平行邊？
      return H.mkQ(2, '"Kare, dikdörtgen, genel paralelkenar, dik yamuk, ikizkenar yamuk" şekilleri arasında toplam kaç tanesinin "iki çift paralel karşılıklı kenarı" vardır? (Tamamı doğruysa puan verilir)',
        '3 tür (kare, dikdörtgen, genel paralelkenar)', ['1 tür (sadece genel paralelkenar)', '2 tür (dikdörtgen ve kare)', '5 türün tamamında vardır'],
        'İki yamuk türünün de yalnızca bir çift paralel kenarı vardır; kare, dikdörtgen ve genel paralelkenar olmak üzere toplam 3 türün iki çift paralel kenarı vardır.',
        { mode: 'mc', trap: 'Dörtgen ailesi sınıflandırmasında kare ve dikdörtgeni saymayı unutma eğilimi' });
    },
    function () { // T19 [高階] 用等腰梯形與平行四邊形拼圖求周界（應用題）
      var top = 5, bot = 9, leg = 6;
      var p = top + bot + 2 * leg;
      return H.mkQ(3, '(Problem) Üst taban uzunluğu ' + top + ' cm, alt taban uzunluğu ' + bot + ' cm ve yan kenarlarından birinin uzunluğu ' + leg + ' cm olan bir ikizkenar yamuğun dış çevresini 30 cm uzunluğunda bir kurdele ile bir kez çevrelemek istiyoruz. Kurdele yeterli midir? Kaç cm artar veya eksik kalır?',
        'Yeterli, artan ' + (30 - p) + ' cm', ['Yeterli değil, eksik: ' + (30 - p) + ' cm', 'Yeterli, artan ' + (30 - top - bot - leg) + ' cm', 'Tam olarak yeter'],
        'İkizkenar yamuğun iki yan kenarı da ' + leg + ' cm uzunluğundadır, çevre = ' + top + ' + ' + bot + ' + ' + leg + ' + ' + leg + ' = ' + p + ' cm < 30 cm, kalan = 30 - ' + p + ' = ' + (30 - p) + ' cm。',
        { mode: 'word', trap: 'İkizkenar yamuğun çevresini bulurken iki yan kenar da toplanmalıdır' });
    },
    function () { // T20 [高階] 從梯形剪一刀分出最大平行四邊形（邊長推理）
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), leg = H.ri(5, 9);
      return H.mkQ(3, '(Düşündürücü Soru) Üst tabanı ' + top + ' cm, alt tabanı ' + bot + ' cm ve sol yan kenarı ' + leg + ' cm olan bir yamuktan, sol yan kenara paralel doğrultuda tek bir kesimle bir paralelkenar ve bir üçgen ayrılıyor. Bu üçgenin taban kenarı kaç cm uzunluğundadır?',
        (bot - top) + ' cm', [top + ' cm', bot + ' cm', leg + ' cm'],
        'Ayrılan paralelkenarın üst ve alt tabanları ' + top + ' cm\'dir; bu nedenle başlangıçtaki alt tabandan kalan kısım (yani üçgenin tabanı) = ' + bot + ' − ' + top + ' = ' + (bot - top) + ' cm!',
        { mode: 'word', trap: 'Yamuğu paralelkenar ve üçgene ayırmada taban kenar ilişkisi' });
    }
  ];

  // =========================================================================
  // 15. MATH-P3-15-TRIS：三角形分類與重疊身分（20 種題型，附三角形 SVG！）
  // =========================================================================
  B.P3['MATH-P3-15-TRIS'] = [
    function () { // T01 辨認等邊三角形（附 SVG）
      var s = H.ri(5, 11);
      return H.mkQ(1, 'Şekildeki üçgenin üç kenar uzunluğuna bakın. Bu nasıl bir üçgendir?',
        'Eşkenar üçgen', ['Çeşitkenar üçgen', 'Dik üçgen', 'Geniş açılı üçgen'],
        'Üç kenarın tamamı ' + s + ' cm uzunluğundadır (üç kenar birbirine eşit), bu nedenle eşkenar üçgendir.',
        { mode: 'mc', svg: H.SVG3.triFig('equi', s, s, s) });
    },
    function () { // T02 辨認等腰三角形（附 SVG）
      var leg = H.ri(7, 12), base = H.ri(4, 6);
      return H.mkQ(1, 'Şekildeki üçgenin kenar uzunluklarına bakın. Bu nasıl bir üçgendir?',
        'İkizkenar üçgen', ['Eşkenar üçgen', 'Çeşitkenar üçgen', 'Dik üçgen'],
        'İki kenarının uzunluğu eşittir (her biri ' + leg + ' cm), diğer kenar farklıdır; bu bir ikizkenar üçgendir.',
        { mode: 'mc', svg: H.SVG3.triFig('iso', leg, leg, base) });
    },
    function () { // T03 辨認直角三角形（附 SVG）
      return H.mkQ(1, 'Şekle bakın; bu üçgenin bir dik açısı var ve üç kenarının uzunluğu birbirinden farklı (6 cm, 8 cm, 10 cm). Bu üçgene ne ad verilir?',
        'Dik üçgen', ['Eşkenar üçgen', 'İkizkenar üçgen', 'İkizkenar dik üçgen'],
        'Bir dik açısı vardır ve üç kenarı da farklı uzunluktadır; bu nedenle dik üçgendir (ikizkenar değildir).',
        { mode: 'mc', svg: H.SVG3.triFig('right', 6, 8, 10) });
    },
    function () { // T04 辨認等腰直角三角形（雙重身分！附 SVG）
      var s = H.ri(5, 10);
      return H.mkQ(1, 'Şekle bakın; bu üçgenin bir dik açısı vardır ve dik açıyı oluşturan iki kenarının uzunluğu da ' + s + ' cm\'dir. Bu üçgen aynı anda hangi iki üçgen türüne girer?',
        'İkizkenar dik üçgen (hem ikizkenar hem de dik üçgen)',
        ['Eşkenar dik üçgen', 'Çeşitkenar dik üçgen', 'Sadece ikizkenar üçgendir, dik üçgen değildir'],
        'Hem iki kenarı eşit hem de bir dik açısı olduğu için "ikizkenar dik üçgen" olarak adlandırılır.',
        { mode: 'mc', svg: H.SVG3.triFig('isoRight', s, s, '') });
    },
    function () { // T05 等邊三角形求周界
      var s = H.ri(6, 18), p = 3 * s;
      return H.mkQ(1, 'Bir eşkenar üçgenin bir kenarının uzunluğu ' + s + ' santimetredir; çevresi kaç santimetredir?',
        p + ' santimetre', [(s * 4) + ' santimetre', (s * 2) + ' santimetre', (s + 3) + ' santimetre'],
        'Eşkenar üçgenin üç kenarı eşittir: ' + s + ' × 3 = ' + p + ' santimetredir.', { mode: 'fill' });
    },
    function () { // T06 已知等邊三角形周界反推邊長
      var s = H.ri(7, 19), p = 3 * s;
      return H.mkQ(1, 'Uzunluğu ' + p + ' cm olan bir tel ile tam olarak bir eşkenar üçgen oluşturuluyor. Bu üçgenin bir kenar uzunluğu kaç cm\'dir?',
        s + ' cm', [(p / 2) + ' cm', (p - 3) + ' cm', (s + 2) + ' cm'],
        'Kenar uzunluğu = ' + p + ' ÷ 3 = ' + s + ' cm。', { mode: 'fill' });
    },
    function () { // T07 等腰三角形已知腰與底求周界
      var leg = H.ri(8, 14), base = H.ri(5, 9), p = 2 * leg + base;
      return H.mkQ(1, 'Bir ikizkenar üçgenin taban uzunluğu ' + base + ' cm ve yan kenarlarından birinin uzunluğu ' + leg + ' cm\'dir; çevresi kaç cm\'dir?',
        p + ' cm', [(leg + base) + ' cm', (2 * base + leg) + ' cm', (3 * leg) + ' cm'],
        'İki yan kenar da ' + leg + ' cm uzunluğundadır, çevre = ' + leg + ' + ' + leg + ' + ' + base + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T08 已知等腰三角形周界與底求腰長
      var base = H.ri(6, 12), leg = H.ri(8, 15), p = base + 2 * leg;
      return H.mkQ(1, 'Çevresi ' + p + ' cm, taban kenarı ' + base + ' cm olan bir ikizkenar üçgenin yan kenarlarından her birinin uzunluğu kaç cm\'dir?',
        leg + ' cm', [(p - base) + ' cm', (leg + 2) + ' cm', Math.round(p / 3) + ' cm'],
        'Yan kenar uzunluğu = (' + p + ' − ' + base + ') ÷ 2 = ' + (p - base) + ' ÷ 2 = ' + leg + ' cm。', { mode: 'fill' });
    },
    function () { // T09 三角形穩定性生活應用
      return H.mkQ(1, 'Bisiklet kadroları ve köprü çelik kafesleri genellikle "üçgen" yapıda yapılır. Burada üçgenin hangi özelliğinden yararlanılır?',
        'Sağlam olması ve kolayca şekil değiştirmemesi (kararlı olması)', ['Kolayca uzayıp kısalabilmesi', 'Üç kenarının mutlaka aynı uzunlukta olması', 'Mutlaka dik açıya sahip olması'],
        'Üçgenin üç kenar uzunluğu sabitlendiğinde şekli değişmez; bu nedenle çok yüksek bir kararlılığa (sağlamlığa) sahiptir.', { mode: 'mc' });
    },
    function () { // T10 數一個三角形有多少條邊和頂點
      return H.mkQ(1, 'Bir eşkenar üçgenin üç iç açısının özelliği nedir?',
        'Üç açının tamamı birbirine eşittir (hepsi dar açıdır)', ['Bir dik açısı ve iki dar açısı vardır', 'Bir geniş açısı ve iki dar açısı vardır', 'Üç açısının ölçüleri birbirinden farklıdır'],
        'Eşkenar üçgenin üç kenarı eşit olduğu gibi üç açısı da tamamen birbirine eşittir (hepsi 60° dar açıdır).', { mode: 'mc' });
    },
    function () { // T11 不等邊三角形判斷
      return H.mkQ(1, 'Aşağıdaki kenar uzunluklarından hangisi bir "çeşitkenar üçgen" oluşturur?',
        '5 cm, 7 cm, 9 cm', ['6 cm, 6 cm, 8 cm', '7 cm, 7 cm, 7 cm', '5 cm, 5 cm, 8 cm'],
        '5, 7, 9 kenar uzunluklarının üçü de birbirinden farklı olduğu için çeşitkenar üçgendir.', { mode: 'mc' });
    },
    function () { // T12 用飲管拼等腰三角形
      return H.mkQ(1, 'Masada 4 cm, 7 cm, 7 cm, 10 cm uzunluğunda dört pipet var. Bir ikizkenar üçgen oluşturmak için 3 pipet nasıl seçilebilir?',
        '7 cm, 7 cm ve 4 cm (veya 7 cm, 7 cm ve 10 cm) seçilir',
        ['4 cm, 7 cm ve 10 cm seçilir', 'Sadece 4 pipet birlikte kullanılabilir', 'İkizkenar üçgen oluşturulamaz'],
        'Yan kenarlar için eşit olan iki 7 cm\'lik pipet mutlaka seçilmelidir; taban için 4 cm veya 10 cm seçilebilir (7 + 7 > 10).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 香港集合包含定義：等邊三角形屬於等腰三角形！（核心必考！）
      return H.mkQ(2, 'Hong Kong ilkokul matematik sınıflandırma tanımına göre aşağıdaki ifadelerden hangisi "doğru"dur?',
        'Tüm eşkenar üçgenler, ikizkenar üçgen grubuna girer',
        ['Eşkenar üçgenler, ikizkenar üçgen değildir', 'Tüm ikizkenar üçgenler, eşkenar üçgendir', 'Eşkenar üçgen, dik üçgen olabilir'],
        'İkizkenar üçgen "en az iki kenarı eşit olan üçgen" olarak tanımlanır; eşkenar üçgenin üç kenarı da eşit olduğundan "en az iki kenarı eşit" şartını elbette sağlar ve mutlaka ikizkenar üçgen grubuna girer!',
        { mode: 'mc', trap: 'Hong Kong küme kapsama tanımı: Eşkenar üçgen, ikizkenar üçgenin alt kümesidir' });
    },
    function () { // T14 [陷阱] 一個三角形最多有多少個直角？（只能有 1 個！）
      return H.mkQ(2, 'Bir üçgende "en fazla" kaç tane dik açı olabilir?',
        '1 adet', ['2 adet', '3 tane', '0 tane'],
        '2 dik açı olsaydı iki kenar birbirine paralel olur ve üçüncü bir köşe oluşturacak şekilde kesişemezdi (ayrıca iç açılar toplamı 180°\'yi geçerdi). Bu nedenle en fazla 1 dik açı olabilir!',
        { mode: 'mc', trap: 'Bir üçgende en fazla 1 dik açı olabilir' });
    },
    function () { // T15 [陷阱] 等邊三角形能否同時是「直角三角形」？
      return H.mkQ(2, 'Zeynep: "Bir \'eşkenar dik üçgen\' çizebilirim." diyor. Katılıyor musunuz? Neden?',
        'Katılmıyorum; eşkenar üçgenin üç açısı eşittir (hepsi dar açıdır), dik açısı olamaz',
        ['Katılıyorum; eşkenar üçgeni düzeltirsek dik açısı olur', 'Katılıyorum; karenin yarısı eşkenar dik üçgendir', 'Katılmıyorum; eşkenar üçgenin geniş açısı vardır'],
        'Karenin yarısı "ikizkenar" dik üçgendir (hipotenüs dik kenarlardan uzundur), kesinlikle eşkenar dik üçgen değildir! Eşkenar üçgenin üç açısı da mutlaka 60° dar açıdır!',
        { mode: 'mc', trap: 'İkizkenar dik üçgeni yanlışlıkla eşkenar dik üçgen sanma' });
    },
    function () { // T16 [陷阱] 三角形三邊不等式（兩短邊之和必須「大於」最長邊！）
      return H.mkQ(2, 'Aşağıdaki pipet uzunluklarından hangisiyle bir üçgen "oluşturulamaz"? (İki kısa kenarın toplamına dikkat edin!)',
        '3 cm, 4 cm, 8 cm', ['4 cm, 5 cm, 6 cm', '5 cm, 5 cm, 8 cm', '6 cm, 7 cm, 10 cm'],
        '3 + 4 = 7 < 8; iki kısa kenarın toplamı en uzun kenara yetmediği için uçlar birleşip üçgen oluşturamaz!',
        { mode: 'mc', trap: 'İki kısa kenarın toplamı üçüncü kenardan büyük olmalıdır' });
    },
    function () { // T17 [陷阱] 兩短邊之和「剛好等於」最長邊也不能圍成三角形！
      return H.mkQ(2, '4 cm, 5 cm ve 9 cm uzunluğundaki üç pipet uç uca birleştirilerek bir üçgen oluşturulabilir mi?',
        'Oluşturulamaz, çünkü 4 + 5 = 9 olduğundan sadece düz bir doğru gibi üst üste gelir',
        ['Evet, çeşitkenar üçgen oluşturulur', 'Evet, dik üçgen oluşturulur', 'Evet, ikizkenar üçgen oluşturulur'],
        'İki kısa kenarın toplamı üçüncü kenardan "kesinlikle büyük" olmalıdır (4 + 5 = 9 yalnızca düzleşip üst üste gelir, üçgen oluşturulamaz!).',
        { mode: 'mc', trap: 'İki kısa kenarın toplamı üçüncü kenara eşit olduğunda da üçgen oluşmaz' });
    },
    function () { // T18 [陷阱] 已知等腰三角形兩邊長（如 3 cm 和 7 cm），求周界！（腰必是 7 cm！）
      return H.mkQ(2, 'Bir ikizkenar üçgenin iki kenarının uzunluğu 3 cm ve 7 cm\'dir. Bu ikizkenar üçgenin çevresi kaç cm\'dir? (Üçgen oluşturulup oluşturulamayacağını dikkatlice kontrol edin!)',
        '17 cm', ['13 cm', '13 cm veya 17 cm ikisi de olabilir', '10 cm'],
        'Eşit kenarlar 3 cm olursa: 3 + 3 = 6 < 7 olduğu için üçgen oluşturulamaz! Dolayısıyla eşit kenarlar 7 cm olmalıdır; üç kenar 7, 7, 3 ve çevre = 7 + 7 + 3 = 17 cm!',
        { mode: 'fill', trap: 'İkizkenar üçgende iki kenardan çevre bulurken geçersiz çözümleri elemek için üçgen eşitsizliği kullanılmalıdır' });
    },
    function () { // T19 [高階] 用鐵線由正方形改圍等邊三角形（列式應用題）
      var sqS = H.pick([6, 9, 12, 15]), p = 4 * sqS, triS = p / 3;
      return H.mkQ(3, '(İşlemli Problem) Bir kenar uzunluğu ' + sqS + ' cm olan kare şeklindeki bir tel açılıp bir eşkenar üçgen yapılıyor. Bu eşkenar üçgenin bir kenar uzunluğu kaç cm\'dir?',
        triS + ' cm', [sqS + ' cm', p + ' cm', (triS + 2) + ' cm'],
        'Telin toplam uzunluğu = ' + sqS + ' × 4 = ' + p + ' cm; eşkenar üçgenin kenar uzunluğu = ' + p + ' ÷ 3 = ' + triS + ' cm。',
        { mode: 'word', trap: 'Şekiller arası dönüşümde çevrenin korunumu' });
    },
    function () { // T20 [高階] 遮蓋露出一角猜三角形類型
      return H.mkQ(3, '(Düşünme Sorusu) Bir zarfın içindeki üçgenin sadece "bir dar açısı" görünüyor. Bu üçgen hangi tür üçgen olabilir?',
        'Dar açılı, dik açılı veya geniş açılı üçgenlerin hepsi olabilir',
        ['Kesinlikle dar açılı üçgendir', 'Kesinlikle eşkenar üçgendir', 'Kesinlikle geniş açılı üçgen değildir'],
        'Her üçgende en az 2 dar açı vardır! Bu nedenle sadece 1 dar açıyı görerek diğer iki açıyı bilemeyiz; üç üçgen türü de olabilir!',
        { mode: 'mc', trap: 'Her üçgende en az iki dar açı bulunur' });
    }
  ];

  // =========================================================================
  // 16. MATH-P3-16-GRIDMAP：地圖與位置進階（多步方向路線追蹤，20 種題型）
  // =========================================================================
  function genMap3() {
    var ps = H.pickN(['Okul Kapısı', 'Oyun Alanı', 'Kütüphane', 'Müzik Odası', 'Çardak', 'Yemekhane', 'Resim Odası', 'Konferans Salonu', 'Bahçe'], 9);
    return { items: ps, svg: H.SVG3.gridMap(ps) };
  }

  B.P3['MATH-P3-16-GRIDMAP'] = [
    function () { // T01 單步讀圖：正北／正南／正東／正西（附 SVG）
      var m = genMap3();
      var pack = H.pick([[1, 'Kuzey'], [7, 'Güney'], [5, 'Doğu'], [3, 'Batı']]);
      return H.mkQ(1, 'Yandaki okul haritasına bakın, "' + m.items[pack[0]] + ' », « ' + m.items[4] + '" konumunun hangi yönündedir?',
        pack[1], ['Kuzey', 'Güney', 'Doğu', 'Batı'].filter(function (x) { return x !== pack[1]; }),
        'Merkezi ' + m.items[4] + ' olarak alındığında, ' + m.items[pack[0]] + ' onun ' + pack[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 單步讀圖：由中心出發找指定方向地點（附 SVG）
      var m = genMap3();
      var pack = H.pick([[1, 'Kuzey'], [7, 'Güney'], [5, 'Doğu'], [3, 'Batı']]);
      var bads = [1, 7, 5, 3].filter(function (i) { return i !== pack[0]; }).map(function (i) { return m.items[i]; });
      return H.mkQ(1, 'Şekle göre, "' + m.items[4] + ' yönündeki 【 ' + pack[1] + ' 】 neresidir?',
        m.items[pack[0]], bads,
        'Başlangıç günü ' + m.items[4] + ' noktasından bakınca ' + pack[1] + ' Tam olarak ' + m.items[pack[0]] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 四個主要方向口訣（上北、下南、左西、右東）
      return H.mkQ(1, 'Standart bir haritada tam yukarı yön "Kuzey" ise, tam sol ve tam sağ yönler sırasıyla hangi yönlerdir?',
        'Sol taraf Batı, sağ taraf Doğu', ['Sol taraf Doğu, sağ taraf Batı', 'Sol taraf Güney, sağ taraf Kuzey', 'Sol taraf Kuzey, sağ taraf Güney'],
        'Standart harita kuralı: "Yukarı Kuzey, aşağı Güney, sol Batı, sağ Doğu".', { mode: 'mc' });
    },
    function () { // T04 相反方向速答
      var pack = H.pick([['Doğu', 'Batı'], ['Batı', 'Doğu'], ['Kuzey', 'Güney'], ['Güney', 'Kuzey']]);
      return H.mkQ(1, '"' + pack[0] + '" yönünün tam zıt yönü hangisidir?',
        pack[1], [pack[0], pack[0] === 'Doğu' || pack[0] === 'Batı' ? 'Kuzey' : 'Doğu', pack[0] === 'Doğu' || pack[0] === 'Batı' ? 'Güney' : 'Batı'],
        'Doğu ile Batı, Güney ile Kuzey zıttır; bu yüzden zıt yön ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T05 兩步直線路線追蹤（由左上出發，附 SVG）
      var m = genMap3();
      // items[0] -> 向東 1 格 items[1] -> 向南 1 格 items[4]
      return H.mkQ(1, 'Şekle göre Emir "' + m.items[0] + '" noktasından yola çıkıp önce 1 birim doğuya, sonra 1 birim güneye giderse nereye ulaşır?',
        m.items[4], [m.items[1], m.items[3], m.items[5]],
        m.items[0] + ' → (doğuya) ' + m.items[1] + ' → (güneye) ' + m.items[4] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T06 兩步路線追蹤（由左下出發，附 SVG）
      var m = genMap3();
      // items[6] -> 向北 2 格 items[0] -> 向東 1 格 items[1]
      return H.mkQ(1, 'Şekle göre Zeynep "' + m.items[6] + '" noktasından yola çıkıp önce 2 birim kuzeye, sonra 1 birim doğuya giderse nereye ulaşır?',
        m.items[1], [m.items[0], m.items[4], m.items[2]],
        m.items[6] + ' noktasından 2 birim kuzeye giderek ' + m.items[0] + ' noktasına, sonra 1 birim doğuya giderek ' + m.items[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T07 選擇正確兩步路線（由左下到右上，附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Yandaki şekle bakın, "' + m.items[6] + '" noktasından yola çıkıp kare kenarları boyunca ilerleyerek (çapraz gitmeden) "' + m.items[2] + '" noktasına ulaşmak için aşağıdaki yollardan hangisi doğrudur?',
        '2 birim doğuya, sonra 2 birim kuzeye gitmek',
        ['2 birim batıya, sonra 2 birim kuzeye gitmek', '2 birim doğuya, sonra 2 birim güneye gitmek', '1 birim doğuya, sonra 2 birim kuzeye gitmek'],
        m.items[6] + ' sol alt köşede, ' + m.items[2] + ' ise sağ üst köşededir; 2 birim doğuya, 2 birim kuzeye gidilmelidir.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T08 指南針紅色指針永遠指向哪一方？
      return H.mkQ(1, 'Açık alanda pusula ile yön bulurken üzerinde "N" harfi bulunan iğne ucu her zaman hangi yönü gösterir?',
        'Kuzey', ['Güney', 'Doğu', 'Batı'],
        'İngilizce N harfi North (Kuzey), S harfi South (Güney), E harfi East (Doğu) ve W harfi West (Batı) anlamına gelir.', { mode: 'mc' });
    },
    function () { // T09 格數換算實際距離（每格 50 米）
      var stepM = H.pick([50, 100]), steps = H.ri(3, 5), dist = stepM * steps;
      return H.mkQ(1, 'Kareli haritada gidilen her 1 birim gerçekte ' + stepM + ' m mesafeyi gösterir. Zeynep önce 2 birim kuzeye, sonra ' + (steps - 2) + ' birim doğuya giderse toplam kaç metre yürümüş olur?',
        dist + ' metre', [(stepM * 2) + ' metre', steps + ' metre', (dist + stepM) + ' metre'],
        'Toplam ' + steps + ' birim: ' + stepM + ' × ' + steps + ' = ' + dist + ' metre.', { mode: 'fill' });
    },
    function () { // T10 順時針四方向順序
      var pack = H.pick([['Kuzey', 'Doğu'], ['Doğu', 'Güney'], ['Güney', 'Batı'], ['Batı', 'Kuzey']]);
      return H.mkQ(1, 'Başlangıçta yüzün "' + pack[0] + '" yönüne dönükken sağa doğru bir dik açı dönersen şimdi hangi yöne bakarsın?',
        pack[1] + ' yönü', [pack[0] + ' yönü', pack[1] === 'Doğu' || pack[1] === 'Batı' ? 'Güney' : 'Batı', pack[1] === 'Doğu' ? 'Batı' : 'Doğu'],
        'Sağa dönüş = saat yönünde 90° dönüş (Kuzey→Doğu→Güney→Batı→Kuzey); ' + pack[0] + ' yönünden ' + pack[1] + ' yönüne dönülür.', { mode: 'mc' });
    },
    function () { // T11 邊格讀圖：同豎列上下關係（附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Şekle göre "' + m.items[8] + ' », « ' + m.items[2] + '" konumunun hangi yönündedir?',
        'Güney', ['Kuzey', 'Doğu', 'Batı'],
        m.items[8] + ' Günlerden ' + m.items[2] + ' noktasının tam altındadır, bu yüzden güneyindedir.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T12 邊格讀圖：同橫排左右關係（附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Şekle göre "' + m.items[3] + ' », « ' + m.items[5] + '" konumunun hangi yönündedir?',
        'Batı', ['Doğu', 'Kuzey', 'Güney'],
        m.items[3] + ' Günlerden ' + m.items[5] + ' noktasının tam solundadır, bu yüzden batısındadır.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 三步折返路線（先東後西抵消！附 SVG）
      var m = genMap3();
      // 從 items[0] 出發：向東 2 格(2) -> 向南 2 格(8) -> 向西 1 格(7)
      return H.mkQ(2, 'Yandaki şekle bakın, Yusuf "' + m.items[0] + '" noktasından yola çıkıp önce 2 birim doğuya, sonra 2 birim güneye, son olarak 1 birim batıya gidiyor. Nerede durur?',
        m.items[7], [m.items[8], m.items[6], m.items[4]],
        m.items[0] + ' → (2 doğu) ' + m.items[2] + ' → (2 güney) ' + m.items[8] + ' → (1 batı) ' + m.items[7] + '。',
        { mode: 'mc', svg: m.svg, trap: 'Üç adımlı yön değişimi ile konum takibi' });
    },
    function () { // T14 [陷阱] 倒推起點！（已知走法與終點，反推原本在哪裏！附 SVG）
      var m = genMap3();
      // 終點 items[5]，走法是「向東 1 格，再向南 1 格」-> 倒推：向北 1 格(2) -> 向西 1 格(1)！
      return H.mkQ(2, 'Yandaki şekle bakın, Ali bir yerden yola çıkıp önce 1 birim doğuya, sonra 1 birim güneye gidiyor ve sonunda "' + m.items[5] + '" noktasına ulaşıyor. 【Başlangıçta】 nereden yola çıkmıştır?',
        m.items[1], [m.items[8], m.items[4], m.items[2]],
        'Geriye doğru giderken zıt yönde ve ters sırayla ilerlenmelidir: ' + m.items[5] + ' noktasından 1 birim kuzeye giderek ' + m.items[2] + ' noktasına, sonra 1 birim batıya giderek başlangıç noktasına dönülür ' + m.items[1] + '!',
        { mode: 'mc', svg: m.svg, trap: 'Başlangıcı geriye doğru bulurken yönler ve sıra tersine çevrilir' });
    },
    function () { // T15 [陷阱] 回程路線描述（方向相反＋次序倒轉！）
      return H.mkQ(2, 'Emir okula giderken evden çıkıp önce 【Kuzeye】 300 m, sonra 【Doğuya】 200 m yürüyerek okula ulaşıyor. Okul çıkışında aynı yoldan eve dönmek için nasıl yürümelidir?',
        'Önce batıya 200 m, sonra güneye 300 m',
        ['Önce güneye 300 m, sonra batıya 200 m', 'Önce doğuya 200 m, sonra kuzeye 300 m', 'Önce batıya 300 m, sonra güneye 200 m'],
        'Aynı yoldan geri dönerken "önce son bölüm, sonra ilk bölüm" ve "her bölümde zıt yön" izlenmelidir: Önce batıya 200 m, sonra güneye 300 m!',
        { mode: 'mc', trap: 'Dönüş yolunda sırayı tersine çevirmeyi unutma' });
    },
    function () { // T16 [陷阱] 參考點對調：「A 在 B 的東方 → B 在 A 的西方」
      var pl = H.pickTwo(H.PLACES);
      return H.mkQ(2, pl[0] + ' Günlerden ' + pl[1] + ' noktasının tam 400 m güneyindedir. Peki ' + pl[1] + ' Günlerden ' + pl[0] + ' konumunun hangi yönündedir?',
        'Tam Kuzey', ['Tam Güney', 'Tam Doğu', 'Tam Batı'],
        'Referans noktaları yer değiştirdiğinde yön tersine döner: ' + pl[1] + ' Günlerden ' + pl[0] + ' noktasının tam kuzeyindedir.',
        { mode: 'mc', trap: 'Gözlem referans noktaları yer değişince yön tersine döner' });
    },
    function () { // T17 [陷阱] 面向「南方」時，左面是「東方」！（容易搞反！）
      return H.mkQ(2, 'Yüzün "Güneye" dönük dururken 【sol tarafın】 hangi yön olur? (Sakın ezbere sol Batı, sağ Doğu deme!)',
        'Doğu', ['Batı', 'Kuzey', 'Güney'],
        '"Sol Batı, sağ Doğu" kuralı yalnızca kuzeye bakarken geçerlidir! Güneye bakarken vücut 180° döner; sol taraf Doğu, sağ taraf Batı olur!',
        { mode: 'mc', trap: 'Güneye bakarken yanlışlıkla sol Batı sağ Doğu kuralını uygulama' });
    },
    function () { // T18 [陷阱] 走一圈回到起點（缺少的最後一步！）
      return H.mkQ(2, 'Bir robot başlangıç noktasından yola çıkıp önce 4 birim kuzeye, sonra 3 birim doğuya, ardından 4 birim güneye gidiyor. Doğrudan başlangıç noktasına dönmek için son olarak nasıl gitmelidir?',
        '3 birim batıya gitmeli', ['3 birim doğuya gitmeli', '4 birim güneye gitmeli', '4 birim kuzeye gitmeli'],
        '4 birim kuzey ile 4 birim güney birbirini sıfırlar; şu an başlangıcın tam 3 birim doğusundadır, bu yüzden 3 birim batıya gidince başlangıca döner!',
        { mode: 'mc', trap: 'Kuzey-güney birbirini götürdükten sonra başlangıca dönüş yönü' });
    },
    function () { // T19 [高階] 淨位移計算（東 500 m，西 200 m，現距起點多遠及方向）
      var e = 500, w = 200, net = e - w;
      return H.mkQ(3, '(Problem) Doğu-batı doğrultusundaki düz sahil yolunda Kerem iskeleden yola çıkıp önce doğuya doğru ' + e + ' m koşuyor, sonra geri dönüp batıya doğru ' + w + ' m koşuyor. Şu anda iskeleden kaç metre uzaktadır ve iskelenin hangi yönündedir?',
        'İskeleden ' + net + ' m uzakta, iskelenin doğusunda',
        ['İskeleden ' + (e + w) + ' m uzakta, iskelenin doğusunda', 'İskeleden ' + net + ' m uzakta, iskelenin batısında', 'İskeleden 200 m uzakta, iskelenin batısında'],
        'Önce doğuya ' + e + ' m, sonra geri dönüp batıya ' + w + ' m; net yer değiştirme = ' + e + ' − ' + w + ' = ' + net + ' m, hâlâ iskelenin doğusundadır (dikkat: sorulan "iskeleden ne kadar uzakta olduğu", toplam koşulan 700 m değildir!).',
        { mode: 'mc', trap: '"Başlangıca olan uzaklık" ile "toplam alınan yol" farkını ayırt etme' });
    },
    function () { // T20 [高階] 四步路線找最短繞道距離（附 SVG，每格 40 m）
      var m = genMap3();
      return H.mkQ(3, '(Problem) Yandaki şekle bakın, her 1 birimlik adım 40 m\'yi gösterir (çapraz gidilemez). Elif "' + m.items[0] + '" üzerinden "' + m.items[8] + '" noktasına giderken yolda mutlaka önce "' + m.items[4] + '" noktasından eşya almalıdır. En az kaç birim gitmelidir? Bu toplam kaç metre eder?',
        'En az 4 birim, toplam 160 m', ['En az 2 birim, toplam 80 m', 'En az 3 birim, toplam 120 m', 'En az 5 birim, toplam 200 m'],
        'Sol üstten ortaya en az 2 birim (1 doğu, 1 güney), ortadan sağ alta en az 2 birim (1 doğu, 1 güney); toplam 4 birim = 4 × 40 = 160 m.',
        { mode: 'word', svg: m.svg, trap: 'Kareli ızgarada en kısa adım sayısını metreye çevirme' });
    }
  ];

  // =========================================================================
  // 17. MATH-P3-17-BARCHART：棒形圖（一）：一格代表 1、2、5 及半格讀數（20 種題型）
  // =========================================================================
  function genBar3(step, halfIdx) {
    var cats = H.pickN(['elma', 'portakal', 'Muz', 'Üzüm', 'Karpuz', 'Mango'], 4);
    var mults = H.shuffle([2, 3, 4, 5]);
    var vals = mults.map(function (m) { return m * step; });
    if (halfIdx != null && step === 2) vals[halfIdx] = vals[halfIdx] - 1; // 半格 = 1！
    var yMax = step * 6;
    return { cats: cats, vals: vals, yMax: yMax, step: step, svg: H.SVG3.barSmall(cats, vals, yMax, step, 'Kişi sayısı', false) };
  }

  B.P3['MATH-P3-17-BARCHART'] = [
    function () { // T01 讀取一格代表 1 的棒形圖（SVG）
      var b = genBar3(1, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Yandaki sütun grafiğine bakın (her 1 birim 1 kişiyi gösterir), en çok "' + b.cats[idx] + '" seven kaç öğrenci vardır?',
        b.vals[idx] + ' kişi', [(b.vals[idx] + 1) + ' kişi', (b.vals[idx] - 1) + ' kişi', (b.vals[idx] * 2) + ' kişi'],
        b.cats[idx] + ' sütununun yüksekliği ' + b.vals[idx] + ' kişi.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T02 讀取一格代表 2 的棒形圖（SVG）
      var b = genBar3(2, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Yandaki sütun grafiğine bakın (her 1 birim 2 kişiyi gösterir), "' + b.cats[idx] + '" seven kaç kişi vardır?',
        b.vals[idx] + ' kişi', [(b.vals[idx] / 2) + ' kişi', (b.vals[idx] + 2) + ' kişi', (b.vals[idx] - 2) + ' kişi'],
        'Dikey eksende her 1 birim 2 kişiyi gösterir, ' + b.cats[idx] + ' sütunu ' + (b.vals[idx] / 2) + ' birim = ' + b.vals[idx] + ' kişi.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T03 讀取一格代表 5 的棒形圖（SVG）
      var b = genBar3(5, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Yandaki sütun grafiğine bakın (her 1 birim 5 kişiyi gösterir), "' + b.cats[idx] + '" seven kaç kişi vardır?',
        b.vals[idx] + ' kişi', [(b.vals[idx] / 5) + ' kişi', (b.vals[idx] + 5) + ' kişi', (b.vals[idx] - 5) + ' kişi'],
        'Her 1 birim 5 kişiyi gösterir, bu yüzden ' + b.cats[idx] + ' için ' + b.vals[idx] + ' kişi.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T04 判斷縱軸每 1 格代表幾個單位（SVG）
      var step = H.pick([1, 2, 5]), b = genBar3(step, null);
      return H.mkQ(1, 'Yandaki sütun grafiğini inceleyin, dikey eksendeki her "1 birim" kaç kişiyi göstermektedir?',
        step + ' kişi', [step === 1 ? '2 kişi' : '1 kişi', step === 5 ? '10 kişi' : '5 kişi', (step * 4) + ' kişi'],
        'Dikey eksende 0\'dan ilk çizgiye geçiş ' + step + ' olduğu için her birim ' + step + ' kişi.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T05 找出最受歡迎的項目（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mx = Math.max.apply(null, b.vals), idx = b.vals.indexOf(mx);
      return H.mkQ(1, 'Yandaki grafiğe göre öğrenciler arasında en popüler meyve hangisidir?',
        b.cats[idx], b.cats.filter(function (_, i) { return i !== idx; }),
        b.cats[idx] + ' sütunu en yüksektir (' + mx + ' kişi), bu yüzden en popüler meyvedir.',
        { mode: 'mc', svg: b.svg });
    },
    function () { // T06 找出最少人選擇的項目（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mn = Math.min.apply(null, b.vals), idx = b.vals.indexOf(mn);
      return H.mkQ(1, 'Yandaki grafiğe göre en az öğrencinin seçtiği meyve hangisidir?',
        b.cats[idx], b.cats.filter(function (_, i) { return i !== idx; }),
        b.cats[idx] + ' sütunu en kısadır (' + mn + ' kişi).',
        { mode: 'mc', svg: b.svg });
    },
    function () { // T07 計算四組受訪總人數（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var tot = b.vals.reduce(function (a, c) { return a + c; }, 0);
      return H.mkQ(1, 'Yandaki grafiğe göre bu ankette toplam kaç öğrenciye sorulmuştur?',
        tot + ' kişi', [(tot - b.vals[0]) + ' kişi', (tot + step) + ' kişi', (tot / step) + ' kişi'],
        'Dört grubun kişi sayısını toplayalım: ' + b.vals.join(' + ') + ' = ' + tot + ' öğrenci.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T08 最多與最少相差人數（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mx = Math.max.apply(null, b.vals), mn = Math.min.apply(null, b.vals);
      return H.mkQ(1, 'Şekle göre, en çok sevilen meyve ile en az sevilen meyveyi seven kişi sayısı arasındaki fark kaçtır?',
        (mx - mn) + ' kişi', [(mx + mn) + ' kişi', mx + ' kişi', ((mx - mn) / step) + ' kişi'],
        mx + ' − ' + mn + ' = ' + (mx - mn) + ' kişi.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T09 某數據需要畫多少格（一格代表 5）
      var grids = H.ri(3, 8), val = grids * 5;
      return H.mkQ(1, '"Her birimin 5 kitabı gösterdiği" bir sütun grafiğinde, ' + val + ' hikâye kitabını göstermek için sütun kaç birim çizilmelidir?',
        grids + ' birim', [val + ' birim', (grids + 1) + ' birim', (grids * 2) + ' birim'],
        val + ' ÷ 5 = ' + grids + ' birim yer kaplar.', { mode: 'fill' });
    },
    function () { // T10 兩指定類別合共（SVG）
      var b = genBar3(5, null), sum = b.vals[0] + b.vals[1];
      return H.mkQ(1, 'Şekle göre, "' + b.cats[0] + '" ile "' + b.cats[1] + '" seven öğrenciler toplam kaç kişidir?',
        sum + ' kişi', [Math.abs(b.vals[0] - b.vals[1]) + ' kişi', (sum + 5) + ' kişi', (b.vals[2] + b.vals[3]) + ' kişi'],
        b.vals[0] + ' + ' + b.vals[1] + ' = ' + sum + ' kişi.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T11 棒形圖必備要素常識
      return H.mkQ(1, 'Eksiksiz bir sütun grafiği oluştururken başlık, kategori adları ve dikey eksen ölçeği mutlaka yer almalıdır; peki sütunların "genişliği" nasıl olmalıdır?',
        'Her sütunun genişliği eşit olmalı ve sütunlar arasındaki boşluklar da eşit olmalıdır',
        ['Kişi sayısı fazla olan sütun daha geniş çizilmelidir', 'İstendiği gibi farklı genişliklerde çizilebilir', 'Sütun grafiğine başlık yazılmasına gerek yoktur'],
        'Sütun grafiğinde değeri yalnızca "uzunluk (yükseklik)" gösterir; okuyucuyu yanıltmamak için tüm sütunların genişliği ve aralarındaki boşluklar aynı olmalıdır.', { mode: 'mc' });
    },
    function () { // T12 倍數比較（甲是乙的 2 倍，SVG）
      var cats = ['Basketbol topu', 'futbol topu', 'Yüzme Takımı', 'Atletizm'];
      var vals = [10, 20, 15, 25];
      return H.mkQ(1, 'Şekle göre "Futbol"a katılanların sayısı, "Basketbol"a katılanların sayısının kaç katıdır?',
        '2 katı', ['10 katı', '3 katı', '4 katı'],
        'Futbol 20 kişi ÷ Basketbol 10 kişi = 2 katı.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 30, 5, 'Kişi sayısı', false) });
    },
    function () { // T13 [陷阱] 一格代表 2 的「半格讀數」（無柱頂數字！附 SVG）
      var cats = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe'];
      var vals = [4, 7, 6, 9]; // 7 和 9 是半格！
      var idx = H.pick([1, 3]);
      return H.mkQ(2, 'Verilen sütun grafiğini inceleyin (dikey eksende her 1 birim 2 kitabı gösterir, sütun üstlerinde sayı yazmaz); "' + cats[idx] + '" sütunu iki çizginin tam ortasında (yarım birimde) durduğuna göre kaç kitap ödünç verilmiştir?',
        vals[idx] + ' kitap', [(vals[idx] - 1) + ' kitap', (vals[idx] + 1) + ' kitap', ((vals[idx] - 1) / 2) + ' kitap'],
        '1 birim 2 kitabı gösterdiğine göre "yarım birim" 1 kitabı gösterir! ' + cats[idx] + ' Yükseklik ' + ((vals[idx] - 1) / 2) + ' buçuk birim = ' + vals[idx] + ' kitap.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Kitap Sayısı', true), trap: '1 birimin 2\'yi gösterdiği grafikte yarım birim okuma' });
    },
    function () { // T14 [陷阱] 問「畫多少格」而非「有多少人」（反問格數！一格代表 2）
      var val = H.pick([7, 9, 11, 13]);
      var whole = Math.floor(val / 2);
      return H.mkQ(2, '"Her birimin 2 kişiyi gösterdiği" bir sütun grafiğinde, ' + val + ' kişiyi göstermek için sütun kaç birim yüksekliğinde çizilmelidir?',
        whole + ' buçuk birim', [val + ' birim', (whole + 1) + ' birim', whole + ' birim'],
        val + ' ÷ 2 = ' + whole + ' birimden 1 kişi artar; 1 kişi yarım birim kapladığı için ' + whole + ' buçuk birim çizilmelidir!',
        { mode: 'mc', trap: '1 birimin 2\'yi gösterdiği grafikte tek sayılar için yarım birim çizilir' });
    },
    function () { // T15 [陷阱] 「某項再加 N 人就跟最多的一樣多」（SVG）
      var cats = ['Resim', 'Güzel Yazı', 'Go Oyunu', 'Şarkı söyleme'];
      var vals = [10, 25, 15, 20];
      return H.mkQ(2, 'Grafiğe göre "Resim" kulübünün en kalabalık kulüple aynı kişi sayısına ulaşması için kaç kişi daha eklenmelidir?',
        '15 kişi', ['10 kişi', '25 kişi', '35 kişi'],
        'En kalabalık olan Güzel Yazı 25 kişi, Resim şu an 10 kişi; 25 - 10 = 15 kişi eklenmelidir.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 30, 5, 'Kişi sayısı', false), trap: 'En yüksek gruba ulaşmak için farkı tamamlama' });
    },
    function () { // T16 [陷阱] 兩組之和與另一組比較（甲＋乙比丙多多少，SVG）
      var cats = ['Kırmızı', 'Mavi', 'Sarı', 'Yeşil'];
      var vals = [15, 10, 20, 5];
      return H.mkQ(2, 'Grafiğe göre "Kırmızı ve Mavi"yi sevenlerin toplam sayısı, "Sarı"yı sevenlerden kaç kişi fazladır?',
        '5 kişi', ['25 kişi', '10 kişi', '15 kişi'],
        'Kırmızı + Mavi = 15 + 10 = 25 kişi; Sarı (20 kişi) olandan 25 - 20 = 5 kişi fazladır.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Kişi sayısı', false), trap: 'Grafikten iki adımlı okuma: önce toplama sonra çıkarma' });
    },
    function () { // T17 [陷阱] 一格代表 2 時，誤把「格數」當「人數」相加！（無柱頂數字，SVG）
      var cats = ['Otobüs', 'Metro', 'Minibüs', 'Yürüyerek'];
      var vals = [6, 10, 4, 8]; // 總人數 = 28（格數共 14）
      return H.mkQ(2, 'Verilen sütun grafiğine göre (dikey eksende her 1 birim 2 kişiyi gösterir) dört ulaşım aracı için toplam kaç öğrenci sayılmıştır? (Her birimin 2 kişiyi gösterdiğine dikkat edin!)',
        '28 öğrenci', ['14 öğrenci', '24 öğrenci', '30 öğrenci'],
        'Grupların kişi sayıları: 6 + 10 + 4 + 8 = 28 öğrenci (sakın sadece birim sayısını 3 + 5 + 2 + 4 = 14 olarak saymayın!).',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Kişi sayısı', true), trap: 'Her birimin 2\'yi gösterdiğini unutup doğrudan birimleri sayma' });
    },
    function () { // T18 [陷阱] 條件篩選（超過 12 人共有幾組？合共幾人？SVG）
      var cats = ['3A', '3B', '3C', '3D'];
      var vals = [10, 15, 20, 10];
      return H.mkQ(2, 'Grafiğe göre ödünç aldığı kitap sayısı 12\'den fazla olan sınıflar toplam kaç kitap ödünç almıştır?',
        '35 kitap', ['55 kitap', '20 kitap', '25 kitap'],
        '12\'den fazla olanlar 3B (15) ve 3C (20) sınıflarıdır; toplam 15 + 20 = 35 kitap.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Kitap Sayısı', false), trap: 'Koşula göre seçip toplama' });
    },
    function () { // T19 [高階] 棒形圖結合單價計算總收入（列式應用題，SVG）
      var cats = ['tart', 'Ananaslı Çörek', 'Kokteyl Çörek', 'Sosisli Çörek'];
      var vals = [20, 15, 10, 15]; // 總計 60 個
      var p = H.pick([6, 8, 9]), tot = 60 * p;
      return H.mkQ(3, '(İşlemli problem) Şekilde bir fırının bir saat içinde sattığı dört çeşit çöreğin sayısı verilmiştir; her çeşit çörek ' + p + ' TL\'ye satılmaktadır. Fırın bu bir saatte toplam kaç TL kazanmıştır?',
        tot + ' TL', [(20 * p) + ' TL', (60 + p) + ' TL', ((60 - 10) * p) + ' TL'],
        'Toplam adet = 20 + 15 + 10 + 15 = 60 adet; toplam gelir = 60 × ' + p + ' = ' + tot + ' TL.',
        { mode: 'word', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Adet', false), trap: 'Grafikten toplamı bulup birim fiyatla çarpma' });
    },
    function () { // T20 [高階] 已知全班總人數反推漏畫一組的格數（列式應用題，SVG）
      var cats = ['İlkbahar', 'Yaz', 'Sonbahar'];
      var vals = [6, 10, 8]; // 總 24，全班 32 -> 冬天 8 人（4 格）
      var totalClass = 34, winter = totalClass - 24; // 10 人 = 5 格
      return H.mkQ(3, '(İşlemli problem) 3A sınıfında toplam ' + totalClass + ' öğrenci vardır ve her biri en sevdiği tek bir mevsimi seçmiştir. Grafikte ilkbahar, yaz ve sonbahar mevsimlerini seçenlerin sayısı çizilmiştir (her 1 birim 2 kişiyi gösterir). Buna göre "Kış" mevsimini seçen kaç kişi vardır? Sütun grafiğinde kaç birim yüksekliğinde çizilmelidir?',
        winter + ' kişi, ' + (winter / 2) + ' birim',
        [winter + ' kişi, ' + winter + ' birim', '8 kişi, 4 birim', '12 kişi, 6 birim'],
        'İlkbahar + Yaz + Sonbahar = 6 + 10 + 8 = 24 kişi; Kış = ' + totalClass + ' − 24 = ' + winter + ' kişi; 1 birim 2 kişiyi gösterdiğinden ' + winter + ' ÷ 2 = ' + (winter / 2) + ' birim çizilmelidir!',
        { mode: 'word', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Kişi sayısı', false), trap: 'Eksik grubun kişi sayısını tersinden bulup birime çevirme' });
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
  var B = root.LM_MATH_BANKS_BY_LANG["tr"] = root.LM_MATH_BANKS_BY_LANG["tr"] || {};
  B["P3"] = B["P3"] || {};
  var ADDON = {"MATH-P3-01-NUM5D":[[1,"\"60028\" sayısını yazı ile yazınız: ______","altmış bin yirmi sekiz",[],"On binler basamağında 6 (altmış bin), binler ve yüzler basamaklarında 0, onlar ve birler basamaklarında ise yirmi sekiz vardır; bu yüzden \"altmış bin yirmi sekiz\" şeklinde okunur. | Puanlama notu: Yanlış yazım veya basamakların eksik/hatalı okunması 0 puan alır.","fill","Ardışık iç sıfırlar içeren sayıları okuma ve yazma",null],[1,"\"doksan üç bin kırk\" sayısını rakamlarla yazınız: ______","93040",[],"On binler basamağında 9, binler basamağında 3, yüzler basamağında 0, onlar basamağında 4 ve birler basamağında 0 bulunması 93040 sayısını verir. | Puanlama notu: Herhangi bir rakam yanlışsa 0 puan verilir.","fill","Rakamla yazarken iç ve sondaki sıfırlar",null],[1,"\"74815\" sayısında: (a) \"4\" rakamı ______ basamağındadır; (b) \"7\" rakamının basamak değeri ______'dir.","(a) binler; (b) 70000",[],"Sağdan sola doğru basamaklar birler, onlar, yüzler, binler ve on binler basamağıdır. \"4\" binler basamağındadır; \"7\" on binler basamağındadır ve basamak değeri 70000'dir. | Puanlama notu: (b) şıkkında \"70000\" yerine \"on binler\" yazılması 0 puan alır.","fill","Basamak adı ile basamak değerini ayırt etme",null],[1,"Aşağıdaki sayılardan hangisinin on binler basamağında \"8\" ve yüzler basamağında \"0\" vardır?","83045",["80345","38045","83405"],"83045 sayısının on binler basamağında 8 ve yüzler basamağında 0 vardır; 80345'te 0 binler basamağındadır; 38045'te 3 on binler basamağındadır; 83405'te 0 onlar basamağındadır. | Puanlama notu: 83045 için puan verilir.","mc","İki basamak değeri koşuluna göre sayıları eleme",null],[1,"Aşağıdaki sayıları küçükten büyüğe doğru sıralayınız (hepsi doğru olmalıdır): 76420, 9986, 76240, 78015","9986 < 76240 < 76420 < 78015",[],"Önce basamak sayısını karşılaştırın: 4 basamaklı 9986 sayısı en küçüktür. Ardından üç 5 basamaklı sayının binler ve yüzler basamaklarını karşılaştırın: 76240 < 76420 < 78015. | Puanlama notu: Tamamı doğru olmalıdır; yaygın bir hata yalnızca baştaki \"9\" rakamına bakıp 9986'yı en büyük sanmaktır.","fill","5 basamaklı sıralamada 4 basamaklı çeldirici; ya hep ya hiç",null],[1,"Abaküsü okuyup gösterilen sayıyı yazınız:\n(a) Rakamlarla: ______; (b) Yazı ile: ______.","(a) 40520; (b) kırk bin beş yüz yirmi",[],"On binler: 4, binler: 0, yüzler: 5, onlar: 2, birler: 0; bu da 40520 sayısını verir ve \"kırk bin beş yüz yirmi\" şeklinde okunur. | Puanlama notu: (a) ve (b) toplam puanın yarısını taşır.","fill","5 sütunlu abaküste sıfır basamak tutucular",{"kind":"abacus_5col","columns":["OnB","B","Y","O","Bi"],"beads":[4,0,5,2,0]}],[2,"Örüntüye göre geriye doğru sayarak boşlukları doldurunuz: 50002, 50001, 50000, ______, ______, ______","49999, 49998, 49997",[],"Her seferinde 1 çıkarın; 50000'den 1 çıkarınca on binler basamağı değişerek 49999 olur, ardından 49998 ve 49997 gelir. | Puanlama notu: Hepsi doğru olmalıdır; yaygın hatalar 59999 veya 4999 yazmaktır.","fill","On binler / binler basamağından onluk bozarak geriye sayma",null],[2,"\"0, 3, 5, 7, 8\" sayı kartlarının her birini birer kez kullanarak en küçük 5 basamaklı çift sayıyı oluşturunuz: ______","30578",[],"On binler basamağı 0 olamaz, bu yüzden sıfırdan farklı en küçük rakam olan 3'ü seçin. Birler basamağı çift olmalıdır: birler basamağına 0 koymak 35780 sayısını verir; bu, birler basamağına 8 ve binler basamağına 0 koyarak elde edilen 30578'den büyüktür. | Puanlama notu: 35780 veya 03578 yazmak 0 puan alır.","fill","0 on binler basamağına gelemez; çift birler basamağı koşulu",null],[2,"\"0, 2, 4, 6, 9\" sayı kartlarını kullanarak 60000'den büyük ve 62000'den küçük 5 basamaklı bir tek sayı oluşturunuz: ______","60249 (veya 60429)",[],"60000'den büyük ve 62000'den küçük olması için on binler basamağı 6 ve binler basamağı 0 olmalıdır. 5 basamaklı bir tek sayı olması için birler basamağı tek olan tek rakam, yani 9 olmalıdır. Kalan 2 ve 4 rakamları yüzler ve onlar basamağına yerleşerek 60249 veya 60429 sayısını oluşturur. | Puanlama notu: 60249 veya 60429 cevaplarından biri için puan verilir.","fill","Aralık koşulunun tek sayı koşulu ile birleşimi",null],[3,"Kibrit çöpleriyle birbirine bitişik eşkenar üçgenler oluşturuluyor: 1. Şekil 3 çöp, 2. Şekil 5 çöp, 3. Şekil 7 çöp ve 4. Şekil 9 çöp kullanıyor. Bu örüntüye göre 8. Şekil için toplam ______ kibrit çöpü gerekir.","17",[],"Eklenen her yeni üçgen (1 kenarı ortak olduğundan) yalnızca 2 kibrit çöpü daha gerektirir. n. Şekil için 2 × n + 1 çöp gerekir, dolayısıyla 8. Şekil için 2 × 8 + 1 = 17 çöp gerekir. | Puanlama notu: 3 × 8 = 24 cevabı 0 puan alır.","fill","Ortak kenarlı sayı örüntüsü akıl yürütmesi",{"kind":"matchstick_triangles","figures":[1,2,3,4],"sticksPerFig":[3,5,7,9]}],[1,"Boşlukları uygun sayılarla doldurunuz: 42059 = 40000 + ______ + 50 + ______","2000, 9",[],"42059 sayısı 4 on binlik, 2 binlik, 5 onluk ve 9 birlikten oluşur; dolayısıyla eksik sayılar 2000 ve 9'dur. | Puanlama notu: Her boşluk 1 puandır.","fill","5 basamaklı sayının basamak değerlerine göre çözümlenmesi",null],[2,"\"0, 2, 4, 7, 9\" sayı kartlarının her birini birer kez kullanarak en büyük 5 basamaklı tek sayıyı oluşturunuz: ______","94207",[],"Sayıyı mümkün olduğunca büyük yapmak için en büyük rakam olan 9'u on binler basamağına koyun. Birler basamağı tek olması gerektiğinden daha küçük tek rakam olan 7'yi birler basamağına ayırın ve kalan 4, 2, 0 rakamlarını binler, yüzler ve onlar basamaklarına büyükten küçüğe yerleştirerek 94207 sayısını elde edin. | Puanlama notu: 74209 yazmak veya tek olma koşulunu göz ardı etmek (97420) 0 puan alır.","fill","Beş karttan en büyük 5 basamaklı tek sayıyı oluşturma",null]],"MATH-P3-02-EST4D":[[1,"3867 + 2594 = ?","6461",[],"Birler basamağından başlayarak eldeli şekilde alt alta toplayın: 3867 + 2594 = 6461. | Puanlama notu: Doğru cevap için puan verilir.","fill","Ardışık eldeli 4 basamaklı toplama",null],[1,"5003 - 1768 = ?","3235",[],"Sıfırların üzerinden ardışık onluk bozarak çıkarın: 5003 - 1768 = 3235. | Puanlama notu: Doğru cevap için puan verilir; öğrenciler sıkça onluk bozduktan sonra yüzler ve onlar basamağını azaltmayı unutur.","fill","Ardışık iç sıfırların üzerinden çıkarma",null],[1,"1425 - 678 - 349 = ?","398",[],"Soldan sağa hesaplayın: 1425 - 678 = 747; 747 - 349 = 398. | Puanlama notu: Doğru cevap için puan verilir.","fill","Onluk bozmalı ardışık çıkarma",null]],"MATH-P3-03-MUL1":[[1,"408 × 7 = ?","2856",[],"Birler: 8 × 7 = 56 (elde 5); onlar: 0 × 7 + 5 = 5; yüzler: 4 × 7 = 28, sonuç 2856 olur. | Puanlama notu: Doğru cevap için puan verilir.","fill","İçinde sıfır bulunan 3 basamaklı sayıyı 1 basamaklı sayıyla çarpma",null],[1,"7000 × 6 = ?","42000",[],"7 × 6 = 42, ardından sonuna 3 sıfır ekleyerek 42000 elde edilir. | Puanlama notu: Eksik veya fazla sıfır 0 puan alır.","fill","1000'in katını 1 basamaklı sayıyla çarpma",null]],"MATH-P3-04-DIV1":[[1,"856 ÷ 8 = ?","107",[],"Yüzler: 8 ÷ 8 = 1; onlar: 5, 8'e bölünemediği için 0 yazılır; 56 ÷ 8 = 7. Bölüm 107'dir. | Puanlama notu: Yaygın hata olan 17 (onlar basamağındaki 0'ı atlamak) 0 puan alır.","fill","Bölümün içindeki sıfırı unutma",null],[1,"619 ÷ 6 = ? (Bölümü ve kalanı yazınız)","103 … 1",[],"600 ÷ 6 = 100; 19 ÷ 6 = 3 kalan 1, yani 619 ÷ 6 = 103 … 1. | Puanlama notu: Hem bölüm hem kalan doğru olmalıdır; bölümdeki 0'ı atlamak (13 … 1) 0 puan alır.","fill","Kalanlı bölme gösterimi",null],[2,"Aşağıdaki bölme işlemlerinden hangisi \"kalansızdır\"?","512 ÷ 8",["314 ÷ 5","429 ÷ 4","265 ÷ 3"],"512 ÷ 8 = 64 (tam bölme); 314 ÷ 5'te kalan 4; 429 ÷ 4'te kalan 1; 265 ÷ 3'te kalan 1'dir. | Puanlama notu: 512 ÷ 8 için puan verilir.","mc","Bölünebilme ve sıfır kalan kontrolü",null],[3,"\"★ ÷ 7 = 28 … ▲\" bölme işleminde kalan ▲ mümkün olan en büyük doğal sayı ise bölünen ★ = ______ olur.","202",[],"Kalan, bölen 7'den küçük olmalıdır; bu yüzden en büyük kalan ▲ = 6'dır. Bölünen ★ = 28 × 7 + 6 = 196 + 6 = 202 olur. | Puanlama notu: Kalan olarak 7 alıp 203 bulmak 0 puan alır.","fill","Kalan < bölen kuralıyla en büyük bölüneni bulma",null],[2,"Bir pul albümünün her sayfası en fazla 8 pul almaktadır. Anson 139 pulun tamamını albüme yerleştirmek istiyor. En az kaç sayfaya ihtiyacı vardır? (Yatay işlemi, cevabı ve sonuç cümlesini yazınız)","18 sayfa",[],"139 ÷ 8 = 17 (sayfa) … 3 (pul)\nKalan 3 pul için 1 sayfa daha gerekir: 17 + 1 = 18 (sayfa)\nEn az 18 sayfaya ihtiyacı vardır. | Puanlama notu: Yatay işlem 139 ÷ 8 = 17 … 3 (1 puan), 1 sayfa ekleyip sonuç cümlesiyle 18 sayfa bulma (2 puan); yalnızca 17 sayfa yazmak cevap puanını kaybettirir.","word","Kalan mantığı: yukarı yuvarlama (en az gereken)",null],[2,"Bir el işi öğretmeni 1 m kurdeleyi her biri 8 cm olan kısa parçalara kesiyor. En fazla ______ parça kesilebilir ve ______ cm kurdele artar.","12, 4",[],"Önce aynı birime çevirin: 1 m = 100 cm; 100 ÷ 8 = 12 (parça) … 4 (cm). Kalan 4 cm başka bir parça için yeterli değildir. | Puanlama notu: Hepsi doğru olmalıdır; 1 m'yi 100 cm'ye çevirmeyi unutmak yaygın bir hatadır.","fill","Kalan mantığı: birim dönüşümü (m'den cm'ye) ile aşağı yuvarlama",null],[3,"Görsel Sanatlar öğretmeninin 189 renkli kalemi vardır. Bunları 8 gruba eşit olarak paylaştırdıktan sonra artan tüm kalemleri 1. Gruba verir. 1. Grubun toplam kaç renkli kalemi olur? ______","28",[],"189 ÷ 8 = 23 (kalem) … 5 (kalem). 1. Grup 23 kaleme ek olarak artan 5 kalemi de alır: 23 + 5 = 28 kalem. | Puanlama notu: Yalnızca bölüm 23'ü veya kalan 5'i yazmak 0 puan alır.","fill","Kalan mantığı: artanların tamamını bir gruba verme",null],[1,"Bir meyve üreticisi 144 armudu her birinde 6 armut olacak şekilde poşetlere koyuyor, ardından her 4 poşeti bir koliye yerleştiriyor. Üreticinin toplam kaç koliye ihtiyacı vardır? (Yatay işlemi, cevabı ve sonuç cümlesini yazınız)","6 koli",[],"Gereken koli sayısı: 144 ÷ 6 ÷ 4 = 24 ÷ 4 = 6 (koli)\nÜreticinin toplam 6 koliye ihtiyacı vardır. | Puanlama notu: 144 ÷ 6 ÷ 4 veya 144 ÷ (6 × 4) kabul edilir; yanlış yatay işlem 0 puan alır.","word","Ardışık bölme ile iki adımlı paketleme",null],[2,"Bir karnaval oyun standında \"4 kişilik grup özel fiyatı $76\" kampanyası vardır. Jayden ve 3 sınıf arkadaşı birlikte bu oyunu oynuyor. Kişi başı ortalama $______ ödemeleri gerekir.","19",[],"Jayden ve 3 sınıf arkadaşı toplam 1 + 3 = 4 kişi eder ve 4 kişilik grup kampanyasına uyar: 76 ÷ 4 = $19. | Puanlama notu: 3'e bölmek 0 puan alır.","fill","Gizli miktar: ana karakter artı 3 arkadaş",null]],"MATH-P3-05-MIXEDOPS":[[1,"620 - 48 × 9 = ?","188",[],"Çıkarmadan önce çarpma yapılır: 48 × 9 = 432; 620 - 432 = 188. | Puanlama notu: Soldan sağa (620 - 48) × 9 şeklinde hesaplamak 0 puan alır.","fill","İşlem önceliği: çıkarmadan önce çarpma",null],[1,"850 - 7 × (134 - 58) = ?","318",[],"Önce parantez içini hesaplayın: 134 - 58 = 76; sonra çarpın: 7 × 76 = 532; son olarak çıkarın: 850 - 532 = 318. | Puanlama notu: Doğru cevap için puan verilir.","fill","Önce parantez, sonra çarpma",null],[2,"2348 - 3000 + 852 = ?","200",[],"Çıkarmadan önce toplamak için terimleri işlem işaretleriyle birlikte yeniden sıralayın: (2348 + 852) - 3000 = 3200 - 3000 = 200. | Puanlama notu: 3. sınıfta negatif sayılar öğretilmez; 3000'i çıkarmadan önce iki toplananı birleştirin.","fill","Negatif ara değerlerden kaçınmak için terimleri işaretleriyle sıralama",null],[2,"36 × 7 + 64 × 7 = ?","700",[],"Ortak çarpan 7 parantezine alın: (36 + 64) × 7 = 100 × 7 = 700. | Puanlama notu: Doğru cevap için puan verilir.","fill","Yuvarlak sayı elde etmek için dağılma özelliğini kullanma",null],[1,"Bir tablet bilgisayarın fiyatı $4280'dır. Kelvin $1895 ve kız kardeşi $1460 biriktirmiştir. Bu tableti almak için birikimlerini birleştirirlerse kaç dolar daha paraya ihtiyaçları olur? (Birleşik işlem yazarken mutlaka parantez kullanınız)","$925",[],"Hâlâ gereken tutar: 4280 - (1895 + 1460) = 4280 - 3355 = 925 (dolar)\n$925 daha paraya ihtiyaçları vardır. | Puanlama notu: Soruda parantez zorunludur; parantezsiz ardışık çıkarma yazmak yöntem puanını kaybettirir.","word","Parantez zorunlu; birikimleri birleştirdikten sonra eksik tutarı bulma",null],[2,"Spor ayakkabıların normal fiyatı çifti $385 olup şu anda indirimli fiyatı çifti $298'dır. Basketbol takımı 6 çift spor ayakkabı alıyor. Toplamda ne kadar daha ucuz tutar? (İfadeyi yazarken mutlaka parantez kullanınız)","$522",[],"Toplam tasarruf edilen tutar: (385 - 298) × 6 = 87 × 6 = 522 (dolar)\nToplamda $522 daha ucuzdur. | Puanlama notu: İfade (385 - 298) × 6 (1 puan), hesaplama ve sonuç cümlesi (2 puan); toplam indirimli fiyatı 298 × 6 olarak bulmak 0 puan alır.","word","Fiyat farkı çarpı adet (ne kadar daha ucuz); parantez zorunlu",null],[1,"Bir seramik kupanın fiyatı $58'dır. Bir elektrikli su ısıtıcısının fiyatı 4 seramik kupadan $45 daha azdır. Elektrikli su ısıtıcısının fiyatı nedir?","$187",[],"Elektrikli su ısıtıcısının fiyatı: 58 × 4 - 45 = 232 - 45 = 187 (dolar)\nElektrikli su ısıtıcısının fiyatı $187'dır. | Puanlama notu: Doğru ifade ve cevap için puan verilir.","word","Çarpma ve çıkarma karışık işlem (katından farkı çıkarma)",null],[2,"Bir kasa portakalda 54 portakal vardır ve bu sayı bir kasa kavundakinden 38 fazladır. Bir manav 7 kasa kavun satın alıyor. Toplam kaç kavun vardır?","112",["266","378","644"],"Bir kasa portakalda bir kasa kavundan 38 fazla olduğuna göre, bir kasa kavunda daha az vardır: 54 - 38 = 16 kavun. 7 kasada 16 × 7 = 112 kavun vardır. | Puanlama notu: 112 için puan verilir; 644 = (54 + 38) × 7 çeldiricisi \"'fazla' kelimesini görünce hemen toplama\" tuzağını ölçer.","mc","Ters karşılaştırma ile çarpmanın birleşimi",null],[1,"Bir okul salonu her birinde 125 koltuk bulunan 5 bölüme ayrılmıştır. Veli Günü'nde salonda 48 boş koltuk kalmıştır. Salonda kaç veli vardır?","577 veli",[],"Veli sayısı: 125 × 5 - 48 = 625 - 48 = 577 (veli)\nSalonda 577 veli vardır. | Puanlama notu: Doğru ifade, cevap ve birim için puan verilir.","word","Dolu koltukları bulmak için önce çarp sonra çıkar",null],[2,"Bir model arabanın fiyatı $95 olup bir peluş oyuncaktan $25 daha ucuzdur. Bir hediyelik eşya dükkânı günde ortalama 5 peluş oyuncak satmaktadır. Dükkân bir haftada peluş oyuncak satışından ne kadar gelir elde eder? $______","4200",[],"Model araba peluş oyuncaktan $25 daha ucuz olduğuna göre, peluş oyuncak daha pahalıdır: 95 + 25 = $120. Bir haftada 7 gün vardır, dolayısıyla toplam gelir 120 × 5 × 7 = $4200 olur. | Puanlama notu: Yaygın hatalar 95 - 25 hesaplamak veya bir haftanın 7 gün olduğunu unutmaktır.","fill","Ters karşılaştırma artı gizli miktar (bir haftada 7 gün)",null],[3,"Eğer ♥ - 18 + 35 = 82 ise, ♥ kaçtır?","65",["47","99","135"],"Geriye doğru işlem yapın: 82 - 35 = 47; 47 + 18 = 65. Sağlama: 65 - 18 + 35 = 47 + 35 = 82. | Puanlama notu: 65 için puan verilir.","mc","Sembollü denklemi çözmek için geriye doğru işlem yapma",null],[3,"Bir markette meşrubatın kutusu $9'dır ve \"3 Al 1 Bedava\" kampanyası vardır. Baba 12 kutu meşrubat almak istiyor. Ödemesi gereken en az tutar nedir? $______","81",[],"Her \"3 Al 1 Bedava\" paketi 4 kutu verir. 12 ÷ 4 = 3 paket olur ve Baba her pakette yalnızca 3 kutunun parasını öder; yani 3 × 3 = 9 kutu için ödeme yapar: 9 × 9 = $81. | Puanlama notu: 9 × 12 = 108 yazmak veya yalnızca 1 kutu düşmek (99) 0 puan alır.","fill","\"N Al 1 Bedava\" kampanyaları için gruplama mantığı",null],[1,"(145 + 55) × 6 = ?","1200",[],"Önce parantez içini hesaplayın: 145 + 55 = 200; sonra 6 ile çarpın: 200 × 6 = 1200. | Puanlama notu: Doğru cevap için puan verilir.","fill","Parantez içi toplama ardından 1 basamaklı çarpma",null],[1,"1800 - (1120 + 295) = ?","385",[],"Önce parantez içini hesaplayın: 1120 + 295 = 1415; sonra çıkarın: 1800 - 1415 = 385. | Puanlama notu: Doğru cevap için puan verilir.","fill","Önce parantezin hesaplandığı çıkarma işlemi",null],[1,"Her bisküvi kolisinde 8 kutu, her kutuda ise 15 bisküvi vardır. Bir süpermarket 5 koli bisküvi satın alıyor. Toplam kaç bisküvi vardır?","600 bisküvi",[],"Toplam bisküvi sayısı: 15 × 8 × 5 = 15 × 40 = 600 (bisküvi)\nToplam 600 bisküvi vardır. | Puanlama notu: Doğru ifade için puan verilir; 8 × 5 = 40 şeklinde gruplamak zihinden hesaplamayı kolaylaştırır.","word","Toplamı bulmak için ardışık çarpma",null],[2,"Bir süpermarkette 6 kutu konserve etin toplam fiyatı $138'dır. Anne aynı konserve etten 4 kutu alıyor. Toplamda ne kadar ödemesi gerekir?","$92",[],"Ödenecek toplam tutar: 138 ÷ 6 × 4 = 23 × 4 = 92 (dolar)\nToplamda $92 ödemesi gerekir. | Puanlama notu: İfade 138 ÷ 6 × 4 (1 puan), hesaplama ve sonuç cümlesi (2 puan).","word","Birim yöntemi: önce birim fiyatı bul, sonra çarp",null]],"MATH-P3-12-MONEY3":[[2,"Bir fast-food restoranında ikindi çayı menüsü $42'dır. Özel bir kampanya vardır: \"Bir menü alana ikincisi yarı fiyatına\". Sonia ve kuzeni birlikte 2 ikindi çayı menüsü alıyor. Toplamda ne kadar ödemeleri gerekir? $______","63",[],"İlk menü $42 tutar, yarı fiyatına olan ikinci menü ise 42 ÷ 2 = $21 tutar. Toplam tutar = 42 + 21 = $63. | Puanlama notu: Yalnızca yarı fiyatı ($21) veya 42 × 2 = $84 yazmak 0 puan alır.","fill","\"İkinci ürün yarı fiyatına\" kampanya mantığı",null],[1,"(a) 2 adet $50'lık banknot ______ adet $5'lık madeni para ile değiştirilebilir; (b) 1 adet $1000'lık banknot ______ adet $20'lık banknot ile değiştirilebilir.","(a) 20; (b) 50",[],"(a) 50 × 2 = $100 ve 100 ÷ 5 = 20 madeni para; (b) 1000 ÷ 20 = 50 banknot. | Puanlama notu: Her boşluk 1 puandır.","fill","Yüksek değerlikli banknotları bozdurma",null]],"MATH-P3-06-FRAC1":[[1,"(a) 7/12 kesri ______ tane 1/12'den oluşur; (b) 9 tane 1/9 ______ tam sayısına eşittir.","(a) 7; (b) 1",[],"7/12 kesri 7 tane 1/12 parçasından oluşur; payı paydasına eşit olan 9/9 kesri 1'e eşittir. | Puanlama notu: Her boşluk 1 puandır.","fill","Birim kesir kavramı",null],[2,"Sağdaki dikdörtgen 10 eş parçaya bölünmüş ve 3 parçası boyanmıştır. Tüm şeklin \"boyanmamış (beyaz)\" kısmı kaçta kaçıdır? ______ (Cevabınızı kesir olarak yazınız)","7/10",[],"Toplam 10 eş parça vardır ve 3 parçası boyalıdır. Soru beyaz (boyanmamış) kısmı sormaktadır: 10 - 3 = 7 parça, yani tüm şeklin 7/10'u. | Puanlama notu: Soruyu yanlış okuyup boyalı kesir olan 3/10'u yazmak 0 puan alır.","fill","Boyalı kısım yerine boyanmamış kısmı sorma",{"kind":"fraction_grid","rows":2,"cols":5,"shaded":3,"askPart":"unshaded"}],[1,"Aşağıdaki şekillerin hangisinde boyalı kısım tüm şeklin 1/3'ünü gösterir?","Şekil B",["Şekil A","Şekil C","Şekil D"],"Bir kesrin oluşması için bütünün eş parçalara bölünmesi gerekir. Yalnızca Şekil B, 3 eş parçaya bölünmüş ve 1 parçası boyanmıştır. | Puanlama notu: Şekil B için puan verilir.","mc","Geçerli bir kesir için eş parçalar şartı",{"kind":"fraction_equal_parts_mc","options":[{"label":"A","equal":false,"parts":3,"shaded":1},{"label":"B","equal":true,"parts":3,"shaded":1},{"label":"C","equal":true,"parts":4,"shaded":1},{"label":"D","equal":false,"parts":3,"shaded":1}]}],[1,"Bir çekmecede 5 yıldız çıkartması ve 8 ay çıkartması vardır. Yıldız çıkartmaları tüm çıkartmaların kaçta kaçıdır? ______ (Cevabınızı kesir olarak yazınız)","5/13",[],"Toplam 5 + 8 = 13 çıkartma vardır; dolayısıyla yıldız çıkartmaları tüm çıkartmaların 5/13'ünü oluşturur. | Puanlama notu: Payda olarak 8 kullanmak (5/8) 0 puan alır.","fill","Bir bütün grubun parçası (paydayı bulmak için toplama gerekir)",null],[1,"Aşağıdaki kesir karşılaştırmalarından hangisi doğrudur?","3/5 > 3/11",["1/7 > 1/4","5/9 > 7/9","12/13 < 9/13"],"Payları eşit olan kesirlerde paydası küçük olan kesir daha büyüktür, bu yüzden 3/5 > 3/11 doğrudur. Diğer üç seçenekteki eşitsizlik işaretlerinin tamamı ters yöndedir. | Puanlama notu: 3/5 > 3/11 için puan verilir.","mc","Aynı pay: daha büyük payda daha küçük kesir demektir",null],[1,"Aşağıdaki kesirleri küçükten büyüğe doğru sıralayınız (hepsi doğru olmalıdır): 4/7, 4/11, 4/5","4/11 < 4/7 < 4/5",[],"Payların hepsi aynıdır (4). Payda büyüdükçe kesir küçülür, bu yüzden 4/11 < 4/7 < 4/5 olur. | Puanlama notu: Tamamı doğru olmalıdır.","fill","Payları eşit kesirleri sıralama; ya hep ya hiç",null],[2,"\"5 / ( ___ ) > 5 / 9\" ifadesinin doğru olması için parantez içine uygun bir doğal sayı yazınız (basit kesir olmalıdır): ______","6, 7 veya 8 (herhangi biri)",[],"Payı 5 olan kesrin 5/9'dan büyük olması için paydası 9'dan küçük olmalıdır. Basit kesir olarak kalması için payda 5'ten büyük olmalıdır; dolayısıyla 6, 7 veya 8'in hepsi geçerlidir. | Puanlama notu: 6, 7 veya 8 için puan verilir; >= 9 olan sayılar 0 puan alır.","fill","Payları eşit kesirler için geçerli payda bulma",null],[1,"Aşağıdaki eşit uzunluktaki iki kâğıt şerit aynı bütünü göstermektedir. Boyalı kısımlara göre denk kesri yazınız: 4/6 = ( ___ ) / 3.","2",[],"İki şeridin boyalı uzunlukları aynıdır: üst şerit 4/6'yı, alt şerit 2/3'ü gösterir, yani 4/6 = 2/3. | Puanlama notu: Doğru cevap için puan verilir.","fill","Şerit diyagramlarından denk kesirleri belirleme",{"kind":"equivalent_fraction_bars","bar1":{"parts":6,"shaded":4},"bar2":{"parts":3,"shaded":2}}],[2,"Bir çiçekçide 24 lale vardır ve bunların 5/8'i kırmızıdır. Kaç tane kırmızı lale vardır? ______","15",[],"24 laleyi 8 eşit gruba ayırın: 24 ÷ 8 = grup başına 3 lale. Kırmızı laleler 5 grup oluşturur: 3 × 5 = 15 lale. | Puanlama notu: Doğru cevap için puan verilir.","fill","Bir nesne grubunun kesir kadarını bulma",null],[3,"Bir kutu çikolatada 20 adet çikolata vardır. Bitter çikolatalar tüm kutunun 2/5'ini, beyaz çikolatalar ise \"kalanın\" 3/4'ünü oluşturmaktadır. Kaç tane beyaz çikolata vardır? ______","9",[],"Bitter çikolatalar: 20 ÷ 5 × 2 = 8 adet. Kalan çikolatalar: 20 - 8 = 12 adet. Beyaz çikolatalar kalanın 3/4'üdür: 12 ÷ 4 × 3 = 9 adet. | Puanlama notu: \"Kalanın\" ifadesini atlayarak 20'nin 3/4'ünü (15 adet) hesaplamak 0 puan alır.","fill","İki adımlı \"kalanın kesri\" tuzağı",null],[3,"Marcus kendi pizzasının 1/2'sini yedi, Chloe de kendi pizzasının 1/2'sini yedi. Yedikleri pizza miktarları kesinlikle aynı mıdır?","Şart değildir; başlangıçtaki iki pizzanın aynı büyüklükte olup olmadığına bağlıdır",["Evet, aynı olmak zorundadır çünkü 1/2 = 1/2","Marcus daha fazla yemiştir","Chloe daha fazla yemiştir"],"Bir kesir, bir bütünün parçasını temsil eder. Başlangıçtaki iki pizza (bütünler) farklı büyüklüklerdeyse, her bir pizzanın 1/2'sinin gerçek büyüklüğü farklı olacaktır. | Puanlama notu: Farklı bütünlerin kesirleri üzerine temel kavramsal soru.","mc","Farklı bütünlerin aynı kesirlerinin büyüklüğü doğrudan karşılaştırılamaz",null]],"MATH-P3-07-FRAC2":[[1,"3/11 + 2/11 + 4/11 = ?","9/11",[],"Paydaları eşit kesirleri toplarken payda olan 11 sabit tutulur ve paylar toplanır: 3 + 2 + 4 = 9, sonuç 9/11 olur. | Puanlama notu: Paydaları toplayıp 9/33 bulmak 0 puan alır.","fill","Paydaları eşit kesirleri toplama (paydalar asla toplanmaz)",null],[2,"Ağabey, küçük kız kardeşiyle paylaşmak için bir pizza aldı. Pizzanın \"her biri\" 2/7'sini yedi. Pizzanın kaçta kaçı kalmıştır?","pizzanın 3/7'si",[],"\"Her biri 2/7'sini yedi\" ifadesi 2/7'yi iki kez çıkarmak anlamına gelir.\nKalan pizza: 1 - 2/7 - 2/7 = 7/7 - 2/7 - 2/7 = 3/7 (pizza)\nPizzanın 3/7'si kalmıştır. | Puanlama notu: \"Her biri\" ifadesini atlayarak 2/7'yi yalnızca bir kez çıkarmak 0 puan alır.","word","1 bütünden paydaları eşit kesirleri çıkarma; gizli \"her biri\" (iki porsiyon)",null],[1,"13/15 - 6/15 = ?","7/15",[],"Ortak payda 15'i sabit tutup payları çıkarın: 13 - 6 = 7, sonuç 7/15 olur. | Puanlama notu: Doğru cevap için puan verilir.","fill","Paydaları eşit kesirlerde çıkarma",null],[1,"Hayden 5/12 saat koşu yaptı ve ardından 7/12 saat ip atladı. Toplam kaç saat egzersiz yapmıştır?","1 saat",[],"Toplam geçen süre: 5/12 + 7/12 = 12/12 = 1 (saat)\nToplam 1 saat egzersiz yapmıştır. | Puanlama notu: Tam puan için 12/12 ifadesi 1 saat olarak sadeleştirilmelidir.","word","Toplamı 1 tam saate eşit olan kesirler",null]],"MATH-P3-08-MMKM":[[2,"Birim dönüşümü: (a) 6 km 35 m = ______ m; (b) 4 kg 8 g = ______ g; (c) 70 mm = ______ cm.","(a) 6035; (b) 4008; (c) 7",[],"1 km = 1000 m olduğundan 6000 + 35 = 6035 m; 1 kg = 1000 g olduğundan 4000 + 8 = 4008 g; 1 cm = 10 mm olduğundan 70 ÷ 10 = 7 cm. | Puanlama notu: Her boşluk 1 puandır; (a) için 635 veya (b) için 408 / 48 yazmak 0 puan alır.","fill","1000 tabanlı birim dönüşümlerinde iç sıfır basamak tutucu tuzağı",null],[1,"Boşlukları uygun ölçü birimleriyle doldurunuz (mm / cm / m / km / g / kg):\n(a) Bir madeni paranın kalınlığı yaklaşık 3 ______'dir;\n(b) Hong Kong-Zhuhai-Makao Köprüsü'nün toplam uzunluğu yaklaşık 55 ______'dir;\n(c) 3. sınıf öğrencisinin kütlesi yaklaşık 28 ______'dir.","(a) mm; (b) km; (c) kg",[],"Madeni paranın kalınlığı çok küçüktür, milimetre (mm) ile ölçülür; deniz aşırı bir köprünün uzunluğu kilometre (km) ile ölçülür; bir öğrencinin kütlesi kilogram (kg) ile ölçülür. | Puanlama notu: Her boşluk 1 puandır; standart metrik birimler kullanılmalıdır.","fill","Günlük yaşam ölçü birimleri farkındalığı",null],[2,"Aşağıdaki uzunluklardan hangisi en uzundur?","3 km 450 m",["3 km 45 m","3405 m","345 m"],"Karşılaştırmak için hepsini metreye çevirin: 3 km 45 m = 3045 m; 3405 m = 3405 m; 3 km 450 m = 3450 m; 345 m = 345 m. Dolayısıyla 3 km 450 m en uzundur. | Puanlama notu: 3 km 450 m için puan verilir.","mc","Karışık birimlerle verilen uzunlukları karşılaştırma",null],[2,"Cetvel diyagramını inceleyiniz (her büyük bölme 1 cm, her küçük bölme 1 mm'dir):\n(a) Fosforlu kalem ______ mm uzunluğundadır; (b) Ataç, fosforlu kalemden ______ mm daha kısadır.","(a) 72; (b) 45",[],"Fosforlu kalemin uzunluğu = 82 - 10 = 72 mm; atacın uzunluğu = 82 - 55 = 27 mm; fark = 72 - 27 = 45 mm. | Puanlama notu: Her boşluk 1 puandır; başlangıç işaretini çıkarmayı unutmak veya cm cinsinden yazmak 0 puan alır.","fill","Cetvelde sıfır olmayan başlangıç noktası; cm ölçek okumasını mm'ye çevirme",{"kind":"ruler_measure_mm","rulerMaxCm":10,"items":[{"name":"Fosforlu kalem","startMm":10,"endMm":82},{"name":"Ataç","startMm":55,"endMm":82}]}],[1,"Bir silginin kalınlığını hassas bir şekilde ölçmek için hangi ölçme aracı en uygundur?","Santimetre cetveli",["Ölçüm tekeri","Mezura","Metre cetveli"],"Bir silgi yalnızca birkaç milimetre ile on küsur milimetre kalınlığındadır. Santimetre cetvelinde ince milimetre çizgileri bulunur ve en uygunudur. | Puanlama notu: Santimetre cetveli için puan verilir.","mc","Küçük kalınlıklar için doğru ölçme aracını seçme",null],[1,"Güzergâh mesafe haritasına bakınız (km cinsinden): Konut Sitesi'nden Yüzme Havuzu'na iki yol vardır — Otobüs Durağı üzerinden (4 km + 5 km) veya Park üzerinden (6 km + 4 km). Baba, Konut Sitesi'nden Yüzme Havuzu'na arabayla gidiyor. En kısa mesafe ______ km'dir.","9",[],"Otobüs Durağı üzerinden: 4 + 5 = 9 km; Park üzerinden: 6 + 4 = 10 km; en kısa mesafe 9 km'dir. | Puanlama notu: Doğru cevap için puan verilir.","fill","En kısa yolu bulmak için çoklu güzergâh mesafelerini karşılaştırma",{"kind":"route_distance_map","nodes":["Konut Sitesi","Otobüs Durağı","Park","Yüzme Havuzu"],"edges":[["Konut Sitesi","Otobüs Durağı",4],["Otobüs Durağı","Yüzme Havuzu",5],["Konut Sitesi","Park",6],["Park","Yüzme Havuzu",4]]}],[1,"(a) 8 m 60 cm = ______ cm; (b) 35 km = ______ m.","(a) 860; (b) 35000",[],"1 m = 100 cm olduğundan 800 + 60 = 860 cm; 1 km = 1000 m olduğundan 35 × 1000 = 35000 m. | Puanlama notu: Her boşluk 1 puandır.","fill","Bileşik birimleri (m ve cm) ve km'yi tek birime çevirme",null]],"MATH-P3-11-WEIGHT2":[[1,"5084 g = ______ kg ______ g (hepsi doğru olmalıdır)","5, 84",[],"5084 g = 5000 g + 84 g = 5 kg 84 g. | Puanlama notu: Tamamı doğru olmalıdır.","fill","Tek kütle birimini bileşik birimlere çevirme",null],[1,"Bir papayanın kütlesi 1680 g'dır. Bir karpuzdan 1450 g daha hafiftir. Karpuzun kütlesi kaç gramdır?","3130 g",[],"Papaya karpuzdan daha hafif olduğuna göre, karpuz daha ağırdır.\nKarpuzun kütlesi: 1680 + 1450 = 3130 (g)\nKarpuzun kütlesi 3130 g'dır. | Puanlama notu: \"Daha hafif\" kelimesini görünce çıkarma yapmak 0 puan alır.","word","Ters kütle karşılaştırması (daha hafif)",null],[3,"Dengedeki terazi diyagramını inceleyiniz. Her bir armut ______ g gelir.","120",[],"Ağırlıkların toplam kütlesi = 200 + 100 + 50 + 10 = 360 g; her armut 360 ÷ 3 = 120 g gelir. | Puanlama notu: 3'e bölmeden toplam kütle 360 g yazmak 0 puan alır.","fill","Birim kütleyi bulmak için terazi ağırlıklarını toplayıp bölme",{"kind":"balance_scale","left":[{"item":"Armut","count":3}],"rightWeightsG":[200,100,50,10]}],[1,"Dengedeki terazi diyagramına göre, 1 ▲ kütlesi ______ adet ■ kütlesine eşittir.","4",[],"2 ▲ = 8 ■, dolayısıyla 1 ▲ = 8 ÷ 2 = 4 ■. | Puanlama notu: Doğru cevap için puan verilir.","fill","Terazi üzerinde sembollerle eşdeğer kütle yerine koyma",{"kind":"balance_symbols","left":{"symbol":"▲","count":2},"right":{"symbol":"■","count":8}}],[2,"Bir kutu ay çöreği (kutusu dahil) baskülde 1 kg 250 g gelmektedir. Boş kutunun kütlesi 380 g olduğuna göre, içindeki ay çöreklerinin net kütlesi ______ g'dır.","870",[],"1 kg 250 g = 1250 g; ay çöreklerinin net kütlesi = 1250 - 380 = 870 g. | Puanlama notu: Çıkarmadan önce bileşik birimleri grama çevirin.","fill","Brüt kütleden boş kap kütlesini çıkarma",null]],"MATH-P3-10-CAPACITY":[[2,"(a) 8 L 5 mL = ______ mL; (b) 3 L 40 mL = ______ mL; (c) 2007 mL = ______ L ______ mL.","(a) 8005; (b) 3040; (c) 2, 7",[],"1 L = 1000 mL. (a) 8000 + 5 = 8005; (b) 3000 + 40 = 3040; (c) 2007 = 2000 + 7 = 2 L 7 mL. | Puanlama notu: Her şık tamamen doğru olmalıdır; (a) için 805 veya 85 yazmak 0 puan alır.","fill","L'yi mL'ye çevirirken çift iç sıfırlar",null],[1,"Boşlukları uygun sıvı ölçme birimleriyle doldurunuz (L / mL):\n(a) Bir kutu limonlu çay yaklaşık 250 ______ içerir;\n(b) Bir ev tipi çorba tenceresinin kapasitesi yaklaşık 4 ______'dir;\n(c) Bir elektrikli su ısıtıcısının kapasitesi yaklaşık 2000 ______'dir.","(a) mL; (b) L; (c) mL",[],"Kutu içecek mL ile ölçülür; bir çorba tenceresi yaklaşık 4 L alır; 2000 mL, 2 L'ye eşittir ve bu da elektrikli su ısıtıcısına uyar (2000 L çok büyük olurdu). | Puanlama notu: Her boşluk 1 puandır; (c) şıkkında sayı büyüklüğü ile birimi eşleştirmeyi ölçmek için kasıtlı olarak 2000 kullanılmıştır.","fill","Sayı-birim uyumu ile standart kapasite birimleri (L / mL)",null],[1,"Aşağıdaki günlük kaplardan hangisinin kapasitesi 1 L'den büyüktür?","Banyo kovası",["Kahve fincanı","Kutu meşrubat","Çorba kâsesi"],"Bir kahve fincanı, bir kutu meşrubat (yaklaşık 330 mL) ve bir çorba kâsesi 1 L'den az alır; bir banyo kovası ise yaklaşık 8–10 L alır, bu da 1 L'den büyüktür. | Puanlama notu: Banyo kovası için puan verilir.","mc","1 L kapasite karşılaştırması için günlük yaşam farkındalığı",null],[1,"500 mL'lik dereceli kap diyagramını inceleyiniz (her büyük bölme 100 mL olup her biri 50 mL'lik 2 küçük bölmeye ayrılmıştır). Dereceli kapta ______ mL su vardır.","350",[],"300 mL artı 1 küçük bölme (50 mL) = 350 mL. | Puanlama notu: Doğru cevap için puan verilir.","fill","Dereceli kapta küçük ölçek bölmelerini okuma",{"kind":"measuring_cup","maxMl":500,"stepMl":50,"waterMl":350}],[2,"Bir sürahi ve bir termos ağzına kadar suyla dolduruluyor ve tüm sular dereceli kaplara boşaltılıyor. Sürahi ile termos arasındaki kapasite farkı ______ mL'dir.","750",[],"Sürahinin kapasitesi = 1400 mL; termosun kapasitesi = 650 mL; fark = 1400 - 650 = 750 mL. | Puanlama notu: İki dereceli kabın farklı maksimum ölçeklerine ve bölme aralıklarına dikkat ediniz.","fill","Farklı ölçeklere sahip iki dereceli kabın okumalarını çıkarma",{"kind":"measuring_cup_compare","cupA":{"name":"Sürahi","maxMl":2000,"waterMl":1400},"cupB":{"name":"Termos","maxMl":1000,"waterMl":650}}],[1,"Büyük bir kova ağzına kadar suyla dolduruluyor ve tüm su iki adet 2 L'lik dereceli kaba boşaltılıyor. İlk dereceli kap tamamen doluyor, ikinci kaptaki su seviyesi ise 800 mL çizgisine ulaşıyor. Büyük kovanın kapasitesi ______ mL'dir.","2800",[],"2 L = 2000 mL; 2000 + 800 = 2800 mL. | Puanlama notu: İstenen tek birim \"mL\"ye çevirmek yerine \"2 L 800 mL\" yazmak puan kaybettirir.","fill","Birden fazla dereceli kapta toplam kapasite",{"kind":"measuring_cup_multi","cups":[{"maxMl":2000,"waterMl":2000},{"maxMl":2000,"waterMl":800}]}],[1,"1 L meyve suyu 4 özdeş bardağı tamamen doldurabiliyor. Her bir bardağın kapasitesi ______ mL'dir.","250",[],"1 L = 1000 mL; 1000 ÷ 4 = 250 mL. | Puanlama notu: Doğru cevap için puan verilir.","fill","1 L kapasitenin eşit bölünmesi",null],[3,"Kapasitesi \"1 L'den az\" olan P fincanı suyla dolduruluyor ve içindeki tüm su boş Q sürahisine boşaltılıyor. Q sürahisi hâlâ dolmuyor. Aşağıdaki sonuçlardan hangisi \"kesinlikle doğrudur\"?","P fincanının kapasitesi Q sürahisinin kapasitesinden küçüktür",["Q sürahisinin kapasitesi 1 L'den büyüktür","Q sürahisinin kapasitesi 1 L'den küçüktür","P fincanı ile Q sürahisi aynı kapasiteye sahiptir"],"P'deki tüm su Q'yu dolduramadığına göre, Q'nun kapasitesi P'ninkinden büyük olmalıdır (yani P daha küçüktür). Ancak Q, 800 mL (1 L'den az) veya 1500 mL (1 L'den fazla) olabilir; bu yüzden 1 L ile ilgili hiçbir karşılaştırma kesin değildir. | Puanlama notu: Üst düzey mantıksal çıkarım tuzağı.","mc","Bir kap dolmadığında yapılan mantıksal çıkarım",null],[1,"Bir şişe portakal suyu 2 L içermektedir. Ethan bunun 450 mL'sini içti. Şişede kaç mililitre portakal suyu kalmıştır?","1550 mL",[],"2 L = 2000 mL.\nKalan portakal suyu: 2000 - 450 = 1550 (mL)\nŞişede 1550 mL portakal suyu kalmıştır. | Puanlama notu: 2 L'yi 2000 mL'ye çevirmeyip 450 - 2 hesaplamak 0 puan alır.","word","Çıkarmadan önce L ve mL birimlerini eşitleme",null]],"MATH-P3-09-TIME24":[[1,"Bir saat kadranındaki saniye ibresi 60 küçük bölme (1 tam tur) ilerlediğinde ne kadar zaman geçmiş olur?","1 dakika",["1 saniye","1 saat","60 dakika"],"Saniye ibresi için 1 küçük bölme 1 saniyedir, dolayısıyla 60 küçük bölme 60 saniye = 1 dakika eder. | Puanlama notu: 1 dakika için puan verilir.","mc","Saniye ibresinin 1 tam tur dönmesi 1 dakikaya eşittir",null],[1,"Cyrus ayakkabı bağcıklarını bağlamaya başladığında kronometre `00:14` gösteriyordu, bitirdiğinde ise `00:41` gösterdi. Bağcıklarını bağlaması ______ saniye sürmüştür.","27",[],"41 - 14 = 27 saniye. | Puanlama notu: Doğru cevap için puan verilir.","fill","Kronometrede geçen saniye",null],[1,"Aşağıdaki saatlerden hangisi 24 saatlik sistemdeki `21:08` ile aynıdır?","9:08 ÖS",["9:08 ÖÖ","1:08 ÖS","11:08 ÖS"],"21 - 12 = 9, akşam vakti (öğleden sonra - ÖS) olduğu için 9:08 ÖS olur. | Puanlama notu: 9:08 ÖS için puan verilir.","mc","24 saatlik zamanı 12 saatlik zamana çevirme",null],[2,"Aşağıdaki saatleri \"24 saatlik zaman\" ile yazınız (hepsi doğru olmalıdır):\n(a) 4:05 ÖS = ______;\n(b) 12:25 ÖÖ (gece yarısından sonra) = ______;\n(c) 12:30 ÖS = ______.","(a) 16:05; (b) 00:25; (c) 12:30",[],"Öğleden sonra 4'e 12 ekleyince 16:05 olur; gece yarısından sonraki 12:25 ÖÖ, 24 saatlik sistemde 00:25 şeklinde yazılır; öğleden hemen sonraki 12:30 ÖS'ye 12 eklenmez, 12:30 olarak kalır. | Puanlama notu: Hepsi doğru olmalıdır; (b) için 12:25 veya (c) için 24:30 / 00:30 yazmak 0 puan alır.","fill","Gece yarısı 00:xx ve öğle 12:xx dönüşümleri; ya hep ya hiç",null],[1,"Bir semt kütüphanesi `09:30` ile `20:30` arasında açıktır. Kütüphane günde kaç saat açıktır? ______ saat","11",[],"20:30 eksi 09:30 = 11 saat. | Puanlama notu: Doğru cevap için puan verilir.","fill","Öğleyi geçen toplam açılış saati",null],[1,"Central'dan Lamma Adası'na giden feribotun kalkış saatleri şöyledir: `07:15, 07:45, 08:15, 08:45`. Her ______ dakikada bir feribot kalkmaktadır. Bir sonraki feribot saat ______'te kalkacaktır (cevabınızı 24 saatlik zamanla yazınız).","30, 09:15",[],"Ardışık feribotlar arasında 30 dakika vardır; 08:45 artı 30 dakika 09:15 eder. | Puanlama notu: Her boşluk 1 puandır; 24 saatlik zaman 4 basamaklı yazılmalıdır (09:15).","fill","Sabit aralıklı feribot tarifesi",null],[2,"Havalimanı otobüsü hareket saatleri şöyledir: `19:46, 20:20, 21:18, 22:05, 23:02`.\n(a) `21:18` ve `22:05` otobüsleri arasındaki süre ______ dakikadır;\n(b) Baba durağa 9:25 ÖS'de geliyor. Bir sonraki otobüs için en az ______ dakika beklemek zorundadır.","(a) 47; (b) 40",[],"(a) 21:18'den 22:00'ye 42 dakika, artı 5 dakika = 47 dakika; (b) 9:25 ÖS, 21:25 demektir; yani Baba 21:18 otobüsünü kaçırmıştır ve 22:05 otobüsünü beklemelidir: 35 + 5 = 40 dakika. | Puanlama notu: Her boşluk 1 puandır; (b) şıkkında 24 saatlik zamana çevirip 21:18 otobüsünün kalkmış olduğunu fark etmek gerekir.","fill","Saat başını geçen otobüs tarifesi aralığı ve bekleme süresi hesabı",null],[2,"Bir film 1 saat 50 dakika sürmekte ve `15:20`'de bitmektedir. Film 12 saatlik zamanla saat kaçta başlamıştır (ÖÖ veya ÖS belirtiniz)? ______ (Hepsi doğru olmalıdır)","1:30 ÖS",[],"15:20 eksi 1 saat 50 dakika = 13:30, bu da 12 saatlik sistemde 1:30 ÖS olur. | Puanlama notu: Tamamı doğru olmalıdır; \"ÖS\" yazmamak veya 12 saatlik zamana çevirmemek 0 puan alır.","fill","12 saatlik zamanda başlangıç saatini bulmak için geriye gitme",null],[3,"Bir gece otobüsü şehirden `23:35`'te hareket ediyor ve yolculuk 50 dakika sürüyor. Otobüs son durağa saat kaçta varır? ______ (Cevabınızı 24 saatlik zamanla yazınız)","00:25",[],"23:35 artı 25 dakika gece yarısı 00:00'a ulaşır, kalan 25 dakika eklenince 00:25 olur. | Puanlama notu: 24 saatlik zaman kuralına (00:00–23:59) göre 24:25 yazmak 0 puan alır.","fill","Gece yarısını geçen 24 saatlik zaman hesabı",null],[1,"(a) 2026 yılı artık yıl değildir (normal yıldır). Bu yılın Şubat ayı ______ gün sürer; (b) Her haftanın ilk günü ______ günüdür.","(a) 28; (b) Pazar",[],"Normal bir yılda Şubat ayı 28 gündür; bu müfredata göre haftanın ilk günü Pazar'dır. | Puanlama notu: Her boşluk 1 puandır.","fill","Normal yıl ve artık yıl ile haftanın ilk günü",null]],"MATH-P3-13-PARALLEL":[[1,"`E  H  K  M  V  Z` büyük harflerinden hangilerinde \"paralel doğrular\" vardır? ______ (Hepsi doğru olmalıdır)","E, H, M, Z",[],"E harfinde üç paralel yatay çizgi; H harfinde iki paralel dikey çizgi; M harfinde iki paralel dış kenar; Z harfinde paralel üst ve alt çizgiler vardır; K ve V harflerinde paralel çizgi yoktur. | Puanlama notu: Tamamı doğru olmalıdır.","fill","Harflerde paralel doğruları belirleme; ya hep ya hiç",null]],"MATH-P3-15-TRIS":[[1,"24 cm'lik bir yün ip üç eşit parçaya kesiliyor. Bu üç parça uç uca birleştirildiğinde ne tür bir üçgen oluşur?","Eşkenar üçgen",["Dik açılı üçgen","Çeşitkenar üçgen","İkizkenar dik üçgen"],"3 eşit parçaya kesmek her biri 8 cm olan üç kenar verir. Üç kenarı da eşit olan üçgen eşkenar üçgendir. | Puanlama notu: Eşkenar üçgen için puan verilir.","mc","Bir ipi üç eşit parçaya keserek üçgen oluşturma",null],[1,"Dört üçgeni inceleyiniz.\n(a) İkizkenar dik üçgen: ______; (b) Çeşitkenar üçgen: ______; (c) Eşkenar üçgen: ______.","(a) B; (b) C; (c) A",[],"B'nin iki eşit kenarı ve bir dik açısı vardır; C'nin üç kenar uzunluğu da birbirinden farklıdır; A'nın üç kenarı eşittir. | Puanlama notu: Her boşluk 1 puandır.","fill","İkizkenar dik üçgen ve kapsayıcı tanımlar dahil üçgenleri sınıflandırma",{"kind":"triangle_classify","shapes":[{"label":"A","type":"equilateral"},{"label":"B","type":"isosceles_right"},{"label":"C","type":"scalene"},{"label":"D","type":"isosceles"}]}],[2,"Aşağıdaki pipet gruplarından hangisi bir üçgen \"oluşturamaz\"?","3 cm, 4 cm, 8 cm",["5 cm, 5 cm, 5 cm","4 cm, 6 cm, 7 cm","6 cm, 6 cm, 9 cm"],"Bir üçgende iki kısa kenarın toplamı en uzun kenardan büyük olmalıdır. 3 cm, 4 cm, 8 cm için 3 + 4 = 7 < 8 olduğundan üçgen oluşturamazlar. | Puanlama notu: 3 cm, 4 cm, 8 cm için puan verilir.","mc","Üçgen eşitsizliği: herhangi iki kenarın toplamı > üçüncü kenar",null],[3,"Bir kareyi köşegenlerinden biri boyunca kesmek ne tür iki üçgen oluşturur?","İkizkenar dik üçgenler",["Eşkenar üçgenler","Çeşitkenar dik üçgenler","Geniş açılı üçgenler"],"Bir karenin dört eşit kenarı ve dört dik açısı vardır. Köşegen boyunca kesmek, her biri dik açı oluşturan iki eşit kenara sahip iki üçgen, yani ikizkenar dik üçgenler verir. | Puanlama notu: İkizkenar dik üçgenler için puan verilir; bir dikdörtgeni köşegen boyunca kesmek çeşitkenar dik üçgenler oluşturur.","mc","Bir dörtgeni köşegeni boyunca keserek iki eş üçgene ayırma",null]],"MATH-P3-14-QUADS2":[[1,"Sağdaki şekil AB = 7 cm ve BC = 5 cm olan bir ABCD paralelkenarıdır (ölçekli çizilmemiştir). Cetvel kullanmadan AD kenarının uzunluğu ______ cm ve CD kenarının uzunluğu ______ cm'dir.","5, 7",[],"Paralelkenarın karşılıklı kenarlarının uzunlukları eşittir; dolayısıyla AD = BC = 5 cm ve CD = AB = 7 cm olur. | Puanlama notu: Her boşluk 1 puandır.","fill","Paralelkenarın karşılıklı kenarları eşittir",{"kind":"parallelogram_sides","vertices":["A","B","C","D"],"ab":7,"bc":5}],[2,"Aşağıdaki dörtgenleri inceleyiniz (hepsi doğru olmalıdır):\n(a) Tüm paralelkenarlar: ______;\n(b) Dik açısı olmayan paralelkenarlar: ______;\n(c) Yalnızca bir çift paralel karşılıklı kenarı olan dörtgen (yamuk): ______.","(a) A, B, C, E; (b) C, E; (c) D",[],"Kapsayıcı sınıflandırmaya göre kareler, dikdörtgenler ve eşkenar dörtgenlerin tamamının iki çift paralel karşılıklı kenarı vardır ve bu nedenle paralelkenardır. Bunlar arasında C ve E'nin dik açısı yoktur; D yamuğunun yalnızca bir çift paralel karşılıklı kenarı vardır. | Puanlama notu: Her şık tamamen doğru olmalıdır; (a) şıkkında A karesini, B dikdörtgenini veya E eşkenar dörtgenini atlamak 0 puan alır.","fill","Kapsayıcı hiyerarşi: kareler, dikdörtgenler ve eşkenar dörtgenler paralelkenardır",{"kind":"quadrilateral_classify","shapes":[{"label":"A","type":"square"},{"label":"B","type":"rectangle"},{"label":"C","type":"parallelogram"},{"label":"D","type":"trapezium"},{"label":"E","type":"rhombus"}]}],[1,"Bir ikizkenar yamuğun üst tabanı 4 cm, bir yan kenarı 5 cm ve alt tabanı üst tabanının 3 katı uzunluktadır. Diğer yan kenarı ______ cm ve alt tabanı ______ cm uzunluğundadır.","5, 12",[],"İkizkenar yamuğun iki yan kenarı eşittir, bu yüzden diğer yan kenar 5 cm'dir; alt taban = 4 × 3 = 12 cm. | Puanlama notu: Her boşluk 1 puandır.","fill","İkizkenar yamuğun eşit yan kenarları ve alt taban için kat hesabı",{"kind":"isosceles_trapezium","topCm":4,"legCm":5,"bottomRatio":3}],[1,"Öğretmen Kylie'ye iki tane 8 cm'lik ve iki tane 5 cm'lik geometri çubuğu veriyor. Kylie bu dört çubuğu uç uca birleştirerek hangi dörtgeni \"yapamaz\"?","Eşkenar dörtgen",["Dikdörtgen","Paralelkenar","Deltoid"],"Eşkenar dörtgenin dört kenarının da eşit uzunlukta olması gerekir, oysa bu çubukların iki farklı uzunluğu (8 cm ve 5 cm) vardır; dolayısıyla eşkenar dörtgen oluşturulamaz. | Puanlama notu: Eşkenar dörtgen için puan verilir.","mc","4 geometri çubuğundan dörtgenler oluşturma",null],[2,"5×5'lik bir çivi tahtasında A(1,3), B(3,3) ve C(2,1) köşeleri birleştirilerek AB ve AC kenarları oluşturulmuştur. Bir ABDC paralelkenarını tamamlamak üzere iki doğru parçası daha eklemek için dördüncü köşe D hangi nokta üzerine yerleştirilmelidir? (Yatay olarak aynı birim kadar kaydırınız)","(4, 1) (C'nin 2 birim sağında)",[],"AB kenarı (1,3)'ten (3,3)'e doğru 2 birim sağa gider. Karşılıklı CD kenarı AB'ye paralel ve eşit olmalıdır; bu yüzden C(2,1)'den 2 birim sağa gidildiğinde D(4,1) elde edilir. | Puanlama notu: Çivi tahtası/çalışma kâğıdında D(4,1) noktasını işaretleyip cetvelle doğruları birleştirmek için puan verilir.","fill","Çivi tahtası / kareli zeminde paralelkenar köşesini tamamlama",{"kind":"pinboard_complete","grid":5,"shape":"parallelogram","givenPoints":[[1,3],[3,3],[2,1]],"missingPoint":[4,1]}],[1,"Bir 3 boyutlu şeklin toplam 7 yüzü vardır. Aşağıdakilerden hangisi bu şeklin adı \"olabilir\"?","Beşgen prizma",["Dörtgen piramit","Beşgen piramit","Altıgen prizma"],"Beşgen prizmanın 5 + 2 = 7 yüzü vardır (altıgen piramidin de 6 + 1 = 7 yüzü vardır). Dörtgen piramidin 5 yüzü, beşgen piramidin 6 yüzü ve altıgen prizmanın 8 yüzü vardır. | Puanlama notu: Beşgen prizma için puan verilir.","mc","Toplam yüz sayısından bir prizmayı veya piramidi tanıma",null],[1,"Bir 3 boyutlu şeklin toplam 8 yüzü vardır: (a) eğer bir piramitse ______ piramittir; (b) eğer bir prizmaysa ______ prizmadır.","(a) yedigen; (b) altıgen",[],"Piramidin taban kenar sayısı = yüz sayısı - 1 = 7 (yedigen piramit); prizmanın taban kenar sayısı = yüz sayısı - 2 = 6 (altıgen prizma). | Puanlama notu: Her boşluk 1 puandır.","fill","Prizma ve piramitlerin yüz sayısı kurallarını ayırt etme",null],[1,"Aşağıdaki 3 boyutlu şekillerden hangisinde \"hiç eğri yüzey yoktur\"?","Üçgen prizma",["Silindir","Koni","Küre"],"Silindir, koni ve kürenin hepsinde eğri yüzey vardır; üçgen prizma ise tamamı düzlemsel yüz olan 2 üçgen ve 3 dikdörtgenden oluşur. | Puanlama notu: Üçgen prizma için puan verilir.","mc","3 boyutlu şekillerde eğri yüzeyler ile düzlemsel yüzleri ayırt etme",null],[1,"Yedigen piramidin tabanı bir ______'dir ve ______ adet üçgen yan yüzü vardır.","yedigen, 7",[],"n kenarlı bir piramidin tabanı n kenarlı bir çokgen ve yan yüzleri n adet üçgendir; bu yüzden yedigen piramidin tabanı yedigen olup 7 adet üçgen yan yüzü vardır. | Puanlama notu: Her boşluk 1 puandır.","fill","Piramidin taban şeklini ve yan yüzlerini belirleme",null],[1,"Bir karenin ______ çift paralel karşılıklı kenarı, ______ eşit kenarı ve ______ dik açısı vardır.","2, 4, 4",[],"Bir karenin 2 çift paralel karşılıklı kenarı, 4 eşit kenarı ve 4 dik açısı vardır. | Puanlama notu: Her boşluk 1 puandır.","fill","Kare ve dikdörtgenlerin özellikleri",null],[2,"\"Silindir\" şeklinde bir meşrubat kutusu beyaz bir kâğıdın üzerine dik olarak yerleştiriliyor ve tabanının etrafından kalemle çiziliyor. Hangi 2 boyutlu şekil çizilmiş olur?","Çember",["Kare","Dikdörtgen","Oval"],"Silindirin her iki tabanı da özdeş dairelerdir; dolayısıyla alt kenarı etrafından çizmek bir çember oluşturur. | Puanlama notu: Çember için puan verilir.","mc","3 boyutlu bir şeklin tabanından çizilen 2 boyutlu şekli çıkarma",null]],"MATH-P3-16-GRIDMAP":[[2,"Winnie başlangıçta Doğu'ya bakıyordu. İki dik açı kadar sola döndükten sonra \"arkasında\" hangi yön kalır?","Doğu",["Güney","Batı","Kuzey"],"Doğu'ya bakarken 1 dik açı sola dönmek Kuzey'e bakmasını sağlar; 2 dik açı (180°) sola dönmek Batı'ya bakmasını sağlar. Soru arkasındaki yönü sormaktadır: Batı'ya bakarken arkası Doğu'dur! | Puanlama notu: Doğu için puan verilir; birçok öğrenci \"arkasında\" ifadesini gözden kaçırıp yanlışlıkla Batı'yı seçer.","mc","Çifte tuzak: iki dik açı sola dönüp sonra arkasındaki yönü sorma",null],[2,"Mahalle haritasını inceleyiniz (Dikkat: Kuzey oku \"sola\" bakmaktadır!):\n[Üst sıra: İskele, Çeşme, Minibüs Durağı | Orta sıra: Market, Park, Tuvalet | Alt sıra: Taksi Durağı, Okul, Postane]\n(a) Çeşme, Park'ın ______ yönündedir;\n(b) Market, Park'ın ______ yönündedir;\n(c) Tuvalet, Park'ın ______ yönündedir.","(a) Doğu; (b) Kuzey; (c) Güney",[],"Kuzey oku sola baktığı için (Sol = Kuzey, Sağ = Güney, Yukarı = Doğu, Aşağı = Batı): Çeşme, Park'ın yukarısındadır (Doğu); Market, Park'ın solundadır (Kuzey); Tuvalet, Park'ın sağındadır (Güney). | Puanlama notu: Her boşluk 1 puandır; \"yukarısı Kuzeydir\" varsayımı tüm cevapları yanlış yapar!","fill","Kuzey sola baktığında pusula yönlerini yeniden konumlandırma",{"kind":"grid_map_4dir","northArrow":"left","grid":[["İskele","Çeşme","Minibüs Durağı"],["Market","Park","Tuvalet"],["Taksi Durağı","Okul","Postane"]]}],[1,"Hillary Güney'e bakarak durmaktadır ve küçük kuzeni onun solunda durmaktadır. Kuzeni, Hillary'nin ______ yönündedir.","Doğu",[],"Güney'e bakarken sol taraf Doğu, sağ taraf Batı, arka taraf ise Kuzey'dir. | Puanlama notu: Doğru cevap için puan verilir.","fill","Güney'e bakarken sol/sağ pusula yönlerini belirleme",null]],"MATH-P3-17-BARCHART":[[1,"\"3. Sınıf Öğrencilerinin En Sevdiği Okul Günü Programları\" yatay sütun grafiğini inceleyiniz (her bölme 2 öğrenciyi gösterir): Şarkı 12, Tiyatro 24, Sihirbazlık 18, Dans 16.\n(a) Tiyatroyu seven öğrenci sayısı, Şarkıyı sevenlerin ______ katıdır;\n(b) Sihirbazlığı sevenler, Dansı sevenlerden ______ öğrenci daha fazladır;\n(c) Toplam ______ adet 3. sınıf öğrencisi oy kullanmıştır.","(a) 2; (b) 2; (c) 70",[],"(a) 24 ÷ 12 = 2 kat; (b) 18 - 16 = 2 öğrenci; (c) 12 + 24 + 18 + 16 = 70 öğrenci. | Puanlama notu: Her boşluk 1 puandır.","fill","1 bölme = 2 öğrenci olan yatay sütun grafiği ve kat karşılaştırması",{"kind":"bar_chart","orientation":"horizontal","title":"3. Sınıf Öğrencilerinin En Sevdiği Okul Günü Programları","unitPerGrid":2,"items":[{"label":"Şarkı","value":12},{"label":"Tiyatro","value":24},{"label":"Sihirbazlık","value":18},{"label":"Dans","value":16}]}],[2,"\"3C Sınıfı Öğrencilerinin En Sevdiği Seyahat Rotaları\" sütun grafiğine göre (öğrenci başına 1 oy: Japonya 10, Güney Kore 5, Tayvan 6, Singapur 5):\n(a) Hangi iki rota aynı oy sayısını almıştır? (Hepsi doğru olmalıdır) ______ ve ______;\n(b) 3C sınıfında toplam 30 öğrenci olduğuna göre, o gün ______ öğrenci oy kullanmamıştır.","(a) Güney Kore, Singapur; (b) 4",[],"(a) Güney Kore ve Singapur'un ikisi de 5 oy almıştır; (b) Toplam oy = 10 + 5 + 6 + 5 = 26 öğrenci, yani 30 - 26 = 4 öğrenci oy kullanmamıştır. | Puanlama notu: (a) Tamamı doğru olmalıdır; (b) 4 sütunun hepsini toplayıp 30'dan çıkarın.","fill","Sınıf mevcudundan oyları çıkararak katılmayanları bulma; eşit değerler (ya hep ya hiç)",{"kind":"bar_chart","orientation":"vertical","title":"3C Sınıfı Öğrencilerinin En Sevdiği Seyahat Rotaları","unitPerGrid":1,"items":[{"label":"Japonya","value":10},{"label":"Güney Kore","value":5},{"label":"Tayvan","value":6},{"label":"Singapur","value":5}]}],[1,"\"Dün Kantinde Satılan İçecekler\" sütun grafiğini inceleyiniz (her bölme 5 kutuyu gösterir): Taze Süt 25, Soya Sütü 35, Portakal Suyu 15, Su 40.\n(a) ______ ve ______ ürünlerinin toplam satış adedi Su satışına eşittir (hepsi doğru olmalıdır);\n(b) En çok satılan ile en az satılan içecek arasındaki fark ______ kutudur.","(a) Taze Süt, Portakal Suyu; (b) 25",[],"(a) Taze Süt (25) + Portakal Suyu (15) = 40 kutu, Su (40 kutu) ile eşittir; (b) 40 - 15 = 25 kutu. | Puanlama notu: (a) Tamamı doğru olmalıdır.","fill","1 bölme = 5 birim olan sütun grafiği ve iki sütunun toplamının başka bir sütuna eşit olması",{"kind":"bar_chart","orientation":"vertical","title":"Dün Kantinde Satılan İçecekler","unitPerGrid":5,"items":[{"label":"Taze Süt","value":25},{"label":"Soya Sütü","value":35},{"label":"Portakal Suyu","value":15},{"label":"Su","value":40}]}],[2,"Okul kurallarına göre bir ders dışı etkinlik kulübünde yalnızca kayıtlı öğrenci sayısı \"15 öğrenciden fazla\" ise ek sınıf açılacaktır. Sütun grafiğine göre (her bölme 2 öğrenciyi gösterir): Koro 14, Matematik Olimpiyatı 18, Yüzme 15 (7 buçuk bölme), Dans 22. Hangi kulüpler ek sınıf açacaktır? (Hepsi doğru olmalıdır)","Matematik Olimpiyatı, Dans",[],"\"15 öğrenciden fazla\" ifadesi tam olarak 15 öğrencisi olan Yüzme'yi kapsamaz. Bu nedenle yalnızca Matematik Olimpiyatı (18) ve Dans (22) şartı sağlar. | Puanlama notu: Tamamı doğru olmalıdır; Yüzme'yi (15 öğrenci) dahil etmek 0 puan alır.","fill","\"15'ten fazla\" 15'i hariç tutar; yarım bölmeleri okuma (1 bölme = 2)",{"kind":"bar_chart","orientation":"vertical","title":"Ders Dışı Etkinlik Kulüplerine Kayıtlı Öğrenci Sayısı","unitPerGrid":2,"items":[{"label":"Koro","value":14},{"label":"Matematik Olimpiyatı","value":18},{"label":"Yüzme","value":15},{"label":"Dans","value":22}]}],[1,"3B sınıfı öğrencilerinin okula nasıl geldiğine dair anket: Okul Servisi 9, Metro 7, Otobüs 6, Yürüyerek 5.\n(a) 1 simge 1 öğrenciyi gösteriyorsa, Okul Servisi için ______ simge çizilmelidir;\n(b) Toplu taşıma (Metro ve Otobüs) kullanan toplam ______ öğrenci vardır;\n(c) Bu şekil grafiği için uygun bir başlık: \"______\".","(a) 9; (b) 13; (c) 3B Sınıfı Öğrencilerinin Okula Geliş Şekilleri (veya eşdeğer bir başlık)",[],"(a) Okul Servisi için 9 öğrenci 9 simge demektir; (b) 7 + 6 = 13 öğrenci; (c) Başlık hedef grubu (3B sınıfı öğrencileri) ve anket konusunu (okula geliş şekilleri) belirtmelidir. | Puanlama notu: (a) ve (b) için tam puanlama; (c) şıkkında hedef grup veya konu eksikse puan kırılır.","fill","Bire bir şekil grafiği oluşturma ve uygun grafik başlığı yazma",{"kind":"pictogram_1to1","title":"3B Sınıfı Öğrencilerinin Okula Geliş Şekilleri","unitPerIcon":1,"items":[{"label":"Okul Servisi","count":9},{"label":"Metro","count":7},{"label":"Otobüs","count":6},{"label":"Yürüyerek","count":5}]}],[1,"\"Bir Haftada Kütüphaneden Ödünç Alınan Kitaplar\" sütun grafiğini inceleyiniz (her bölme 10 kitabı gösterir): Hikâye Kitapları 60, Bilim Kitapları 40, Çizgi Romanlar 80, Kaynak Kitaplar 20.\n(a) En çok ödünç alınan tür ______, ______ kitap ile;\n(b) Ödünç alınan Çizgi Roman sayısı, Kaynak Kitap sayısının ______ katıdır.","(a) Çizgi Romanlar, 80; (b) 4",[],"(a) En uzun sütun 80 kitapla Çizgi Romanlar'dır; (b) 80 ÷ 20 = 4 kat. | Puanlama notu: Her boşluk 1 puandır.","fill","1 bölme = 10 kitap olan sütun grafiği ve kat karşılaştırması",{"kind":"bar_chart","orientation":"vertical","title":"Bir Haftada Kütüphaneden Ödünç Alınan Kitaplar","unitPerGrid":10,"items":[{"label":"Hikâye Kitapları","value":60},{"label":"Bilim Kitapları","value":40},{"label":"Çizgi Romanlar","value":80},{"label":"Kaynak Kitaplar","value":20}]}]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P3"][tid] = B["P3"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P3"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "tr") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
