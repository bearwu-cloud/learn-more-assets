(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['tr']=r.LM_MATH_BANKS_BY_LANG['tr']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 2 Math Bank (17 Topics x 20 Templates = 340 Parameterized HK Exam Templates) */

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
        '<text x="' + cx + '" y="' + (cy + 14) + '" text-anchor="middle" font-size="9" font-weight="800" fill="#475569">g (en fazla 1kg)</text>' +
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
        '<line x1="248" y1="50" x2="248" y2="22" stroke="#DC2626" stroke-width="2.2"/><polygon points="248,16 243,26 253,26" fill="#DC2626"/><text x="248" y="13" text-anchor="middle" font-size="10.5" font-weight="900" fill="#DC2626">Kuzey</text>' +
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
        '<text x="144" y="119" text-anchor="middle" font-size="10" font-weight="800" fill="#334155">Her ● 1 ' + (legendTxt || 'kişi') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['tr'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 01. MATH-P2-01-NUM3D：三位數的認識（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-01-NUM3D'] = [
    function () { // T01 看三柱算柱寫三位數（附 SVG）
      var d = [H.ri(1, 7), H.ri(0, 6), H.ri(1, 7)];
      var num = d[0] * 100 + d[1] * 10 + d[2];
      return H.mkQ(1, 'Şekildeki abaküs çubuklarındaki boncuklara bakarak bunun gösterdiği üç basamaklı sayıyı yazınız:',
        String(num), [String(d[2] * 100 + d[1] * 10 + d[0]), String(num + 10), String(num - 1)],
        'Yüzler basamağı ' + d[0] + ' boncuk, onlar basamağında ' + d[1] + ' boncuk, birler basamağında ' + d[2] + ' boncuk vardır, toplamı ' + num + '。',
        { mode: 'fill', svg: H.SVG2.abacus(d, ['yüz', 'Onluk', 'Birlik']) });
    },
    function () { // T02 讀出中間有 0 的三位數
      var pack = H.pick([
        ['305', 'üç yüz beş', 'üç sıfır beş', 'üç yüz elli', 'otuz beş'],
        ['608', 'altı yüz sekiz', 'altı sıfır sekiz', 'altı yüz seksen', 'altmış sekiz'],
        ['409', 'dört yüz dokuz', 'dört sıfır dokuz', 'dört yüz doksan', 'kırk dokuz'],
        ['702', 'yedi yüz iki', 'yedi sıfır iki', 'yedi yüz yirmi', 'yetmiş iki']
      ]);
      return H.mkQ(1, 'Üç basamaklı « ' + pack[0] + '" sayısının okunuşunu yazıyla yazın:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Onlar basamağındaki 0 söylenmez, bu yüzden şöyle okunur: « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['beş yüz yedi', '507', '570', '57', '5007'],
        ['sekiz yüz kırk', '840', '804', '84', '480'],
        ['dokuz yüz on iki', '912', '921', '902', '9102']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' » sayısını rakamlarla yazınız:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Yüzler, onlar ve birler basamağını hizalayıp boş basamağa 0 yazarsak sonuç: ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T04 指出百位數字
      var a = H.ri(2, 9), b = (a % 9) + 1, c = ((a + 2) % 9) + 1;
      var num = a * 100 + b * 10 + c;
      return H.mkQ(1, '"' + num + '" sayısında "' + a + ' » hangi basamaktadır?',
        'Yüzler basamağı', ['Onlar basamağı', 'Birler basamağı', 'Binler basamağı'],
        'Sağdan 3. basamak yüzler basamağıdır, ' + a + ' basamak değeri: ' + (a * 100) + '。', { mode: 'fill' });
    },
    function () { // T05 指出指定數字所代表的數值
      var a = H.ri(2, 8), b = (a % 8) + 1, c = ((a + 3) % 8) + 1;
      var num = a * 100 + b * 10 + c;
      return H.mkQ(1, '"' + num + '" sayısında "' + b + ' » rakamının basamak değeri kaçtır?',
        String(b * 10), [String(b), String(b * 100), String(a * 100)],
        b + ' onlar basamağındadır ve ' + b + ' onluktur, yani değeri ' + (b * 10) + '。', { mode: 'fill' });
    },
    function () { // T06 展開式合成三位數
      var h = H.ri(2, 9), t = H.ri(1, 8), u = H.ri(1, 9), ans = h * 100 + t * 10 + u;
      return H.mkQ(1, 'toplam ' + h + ' yüzlük, ' + t + ' onluk ve ' + u + ' birlikten oluşan sayı kaçtır?',
        String(ans), [String(t * 100 + h * 10 + u), String(h * 100 + u * 10 + t), String(h + t + u)],
        (h * 100) + ' + ' + (t * 10) + ' + ' + u + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 三位數比較大小
      var h = H.ri(3, 8), a = h * 100 + 49, b = h * 100 + 51;
      return H.mkQ(1, '"' + a + '" ile "' + b + '" sayılarını karşılaştırın; hangi sayı daha büyüktür?',
        String(b), [String(a), 'Eşittir', 'Karşılaştırılamaz'],
        'Yüzler basamağı aynı ve ' + h + '; onlar basamağını karşılaştıralım: 5 ＞ 4, bu yüzden ' + b + ' daha büyüktür.', { mode: 'mc' });
    },
    function () { // T08 每 50 一數（順數規律）
      var start = H.pick([200, 350, 450, 600]);
      return H.mkQ(1, 'Örüntüye göre boşluğu doldurunuz: ' + start + ', ' + (start + 50) + ', ' + (start + 100) + ', □. □ yerine kaç yazılmalıdır?',
        String(start + 150), [String(start + 110), String(start + 200), String(start + 120)],
        'Her seferinde 50 ekleyelim: ' + (start + 100) + ' + 50 = ' + (start + 150) + '。', { mode: 'fill' });
    },
    function () { // T09 每 100 一數（倒數規律）
      var start = H.pick([840, 760, 920, 680]);
      return H.mkQ(1, 'Örüntüye göre geriye doğru sayınız: ' + start + ', ' + (start - 100) + ', ' + (start - 200) + ', □. □ yerine kaç yazılmalıdır?',
        String(start - 300), [String(start - 210), String(start - 400), String(start - 250)],
        'Her seferinde 100 çıkarılır, yüzler basamağı 1 azalır ve sonuç: ' + (start - 300) + '。', { mode: 'fill' });
    },
    function () { // T10 10 個一百等於 1000
      return H.mkQ(1, '10 tane «100» bir araya gelirse kaç olur?',
        '1 000', ['100', '110', '10 000'],
        '10 tane yüzlük tam bin (1 000) eder.', { mode: 'fill' });
    },
    function () { // T11 辨認三位單數與雙數
      var even = H.ri(120, 480) * 2;
      return H.mkQ(1, 'Aşağıdaki üç basamaklı sayılardan hangisi «çift sayı»dır?',
        String(even), [String(even + 1), String(even + 3), String(even - 1)],
        'Birler basamağına bakalım: Birler basamağı 0, 2, 4, 6, 8 olanlar çift sayıdır; yalnızca ' + even + ' uygundur.', { mode: 'mc' });
    },
    function () { // T12 最大三位數與最小三位數
      return H.mkQ(1, '«En büyük üç basamaklı sayı» ve «en küçük üç basamaklı sayı» sırasıyla kaçtır?',
        '999 ve 100', ['999 ve 101', '998 ve 100', '1000 ve 100'],
        'En küçük üç basamaklı sayı 100, en büyük üç basamaklı sayı 999\'dur.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 數字卡含 0 組最小三位數（0 不能放百位！）
      return H.mkQ(2, '«0, 4, 7» rakam kartlarının her birini birer kez kullanarak oluşturulabilecek 【en küçük üç basamaklı sayı】 kaçtır? (Dikkat: Yüzler basamağına 0 gelemez!)',
        '407', ['047', '470', '704'],
        'Yüzler basamağı 0 olamaz, sıfır dışındaki en küçük rakam 4 konur, onlar basamağına hemen 0 konur; cevap 407!',
        { mode: 'fill', trap: 'En küçük üç basamaklı sayıda yüzler basamağı 0 olamaz' });
    },
    function () { // T14 [陷阱] 數字卡組最大三位單數／雙數
      return H.mkQ(2, '«2, 5, 8» rakam kartlarının her birini birer kez kullanarak oluşturulabilecek 【en büyük üç basamaklı tek sayı】 kaçtır?',
        '825', ['852', '582', '285'],
        'Tek sayı olması için birler basamağına tek rakam 5 gelmelidir; kalan 8 ve 2 büyükten küçüğe yüksek basamaklara yerleştirilir ve 825 elde edilir (852 çift sayıdır, koşula uymaz!).',
        { mode: 'fill', trap: 'En büyük tek sayı için birler basamağı tek rakam olmalıdır' });
    },
    function () { // T15 [陷阱] 跨百位倒數／順數（如 402 倒數 4 個數 ＝ 398！）
      var h = H.ri(3, 8), start = h * 100 + 2, ans = start - 4;
      return H.mkQ(2, '« ' + start + ' » sayısından başlayarak birer birer 4 kez geriye sayarsak hangi sayıya ulaşırız?',
        String(ans), [String(h * 100 - 2 + 10), String(start + 4), String((h - 1) * 100 + 89)],
        start + ' → ' + (start - 1) + ' → ' + (h * 100) + ' → ' + (h * 100 - 1) + ' → ' + ans + '。',
        { mode: 'fill', trap: 'Yüzlük geçişinde geriye sayarken onlar basamağında hata yapılabilir' });
    },
    function () { // T16 [陷阱] 算柱放 4 粒珠能表示的最大／最小三位數
      return H.mkQ(2, 'Yüzler, onlar ve birler çubuklu abaküste 【4 boncuğun】 tamamını yerleştirerek gösterilebilecek «en küçük üç basamaklı sayı» kaçtır?',
        '103', ['400', '130', '004'],
        'Üç basamaklı sayıda yüzler basamağında en az 1 boncuk olmalıdır; sayının en küçük olması için kalan 3 boncuğun hepsi birler basamağına konur: 103!',
        { mode: 'fill', trap: 'Abaküste en küçük üç basamaklı sayı için yüzler basamağına 1 boncuk konur' });
    },
    function () { // T17 [陷阱] 三位數由大至小排序（全對才給分）
      return H.mkQ(2, '«508, 580, 805, 850» sayılarını 【büyükten küçüğe】 sıralayınız (tamamı doğruysa puan verilir):',
        '850 ＞ 805 ＞ 580 ＞ 508',
        ['850 ＞ 580 ＞ 805 ＞ 508', '805 ＞ 850 ＞ 580 ＞ 508', '508 ＜ 580 ＜ 805 ＜ 850'],
        'Sorunun «büyükten küçüğe» sıralama istediğine dikkat ediniz: 850 ＞ 805 ＞ 580 ＞ 508.',
        { mode: 'mc', trap: 'Büyükten küçüğe sıralama yerine küçükten büyüğe sıralamayın' });
    },
    function () { // T18 [陷阱] 某數裏面共有多少個「10」（如 430 有 43 個 10！）
      var tens = H.ri(24, 68), num = tens * 10;
      return H.mkQ(2, '« ' + num + ' » sayısının içinde 【toplam】 kaç tane «10» vardır? (Yüzler basamağını da 10\'luklara ayırmayı unutmayın!)',
        tens + ' tane', [(tens % 10) + ' tane', Math.floor(tens / 10) + ' tane', num + ' tane'],
        'Her 100\'de 10 tane 10 vardır, bu yüzden ' + num + ' sayısında toplam ' + tens + ' tane 10 vardır (yalnızca onlar basamağındaki rakama bakmayın: ' + (tens % 10) + '!)。',
        { mode: 'fill', trap: 'Yalnızca onlar basamağına bakıp yüzler basamağındaki onlukları unutma' });
    },
    function () { // T19 [高階] 50 個一包買滿 320 個最少買幾包（每 50 一數）
      return H.mkQ(3, '(Problem) Elişi kâğıtları 50\'şer yapraklık paketler hâlinde satılmaktadır. Öğretmenin öğrencilere dağıtmak için 320 yaprağa ihtiyacı vardır. En az kaç paket almalıdır? Aldıktan sonra kaç yaprak artar?',
        'En az 7 paket alınır, 30 yaprak artar', ['En az 6 paket alınır, 20 yaprak artar', 'En az 7 paket alınır, 20 yaprak artar', 'En az 8 paket alınır, 80 yaprak artar'],
        '6 paket yalnızca 300 yaprak eder, yetmez; 7 paket 350 yaprak eder ve yeterlidir, 350 − 320 = 30 yaprak artar!',
        { mode: 'mc', trap: 'Tam paket alımında yetmediğinde 1 paket fazla alınmalıdır' });
    },
    function () { // T20 [高階] 數字謎題推理三位數
      return H.mkQ(3, '(Zekâ Sorusu) Bir üç basamaklı sayıyı tahmin ediniz: ① Çift sayıdır; ② Yüzler basamağındaki rakam en büyük tek basamaklı rakamdır; ③ Onlar basamağındaki rakam birler basamağındaki rakamdan 2 büyüktür; ④ Rakamları toplamı 15\'e eşittir. Bu üç basamaklı sayı kaçtır?',
        '942', ['924', '951', '960'],
        'Yüzler basamağı 9\'dur, onlar + birler = 15 − 9 = 6; onlar basamağı birler basamağından 2 büyük olduğundan onlar 4, birler 2 (çift) olur; cevap 942!',
        { mode: 'mc', trap: 'Çoklu koşullarla basamak rakamlarını bulma' });
    }
  ];

  // =========================================================================
  // 02. MATH-P2-02-ADDSUB3D：三位數加減法（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-02-ADDSUB3D'] = [
    function () { // T01 三位數加法（單次進位）
      var a = H.ri(125, 458), b = H.ri(134, 389), ans = a + b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 100)],
        'Birler basamağından başlayarak alt alta hizalayıp eldeli toplayalım: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 三位數加法（兩次連續進位）
      var a = H.ri(268, 489), b = H.ri(256, 378), ans = a + b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 100), String(ans - 10), String(ans + 10)],
        'Birler basamağı 10 olunca onlar basamağına, onlar basamağı 10 olunca yüzler basamağına elde aktarılır; sonuç: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 三位數減法（單次退位）
      var b = H.ri(124, 348), a = b + H.ri(135, 396), ans = a - b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 100)],
        'Basamakları hizalayıp onluk bozarak çıkaralım: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 三位數減兩位數（數位對齊！）
      var a = H.ri(215, 585), b = H.ri(38, 89), ans = a - b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' − ' + b + ' = (Birler basamağının birler basamağıyla hizalanmasına dikkat ediniz!)',
        String(ans), [String(ans + 10), String(ans - 10), String(a - b * 10 > 0 ? a - b * 10 : ans + 100)],
        'Birler birlerle, onlar onlarla hizalanır: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 整百加減口算
      var a = H.ri(3, 6) * 100, b = H.ri(2, 3) * 100;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' + ' + b + ' =',
        String(a + b), [String(a - b), String((a + b) / 10), String(a + b + 100)],
        (a / 100) + ' yüzlük artı ' + (b / 100) + ' yüzlük = ' + ((a + b) / 100) + ' yüzlük = ' + (a + b) + '。', { mode: 'fill' });
    },
    function () { // T06 兩位數加三位數進位
      var a = H.ri(46, 98), b = H.ri(245, 578), ans = a + b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 100), String(a * 10 + b)],
        a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 加減互逆驗算
      var a = H.ri(148, 365), b = H.ri(126, 284), sum = a + b;
      return H.mkQ(1, 'Bilinen: ' + a + ' + ' + b + ' = ' + sum + ', öyleyse ' + sum + ' − ' + b + ' kaçtır?',
        String(a), [String(b), String(sum), String(a + 10)],
        'Toplama ve çıkarma birbirinin ters işlemidir; toplamdan toplananlardan biri çıkarılınca diğer toplanan bulunur: ' + a + '。', { mode: 'fill' });
    },
    function () { // T08 購物合計（兩件玩具／書本）
      var p1 = H.ri(128, 285), p2 = H.ri(115, 248), tot = p1 + p2;
      return H.mkQ(1, 'Oyuncak araba ' + p1 + ' TL, yapı blokları kutusu ' + p2 + ' TL\'dir. Bu iki oyuncağı almak için toplam kaç TL ödenmelidir?',
        tot + ' TL', [Math.abs(p1 - p2) + ' TL', (tot - 10) + ' TL', (tot + 100) + ' TL'],
        p1 + ' + ' + p2 + ' = ' + tot + ' TL.', { mode: 'fill' });
    },
    function () { // T09 求相差數量（比多少）
      var a = H.ri(345, 580), b = H.ri(168, 289), diff = a - b;
      return H.mkQ(1, 'Kitaplığın üst rafında ' + a + ' hikâye kitabı, alt rafında ' + b + ' kitap vardır. Üst rafta alt raftan kaç kitap fazladır?',
        diff + ' kitap', [(a + b) + ' kitap', (diff + 10) + ' kitap', (diff - 10) + ' kitap'],
        a + ' − ' + b + ' = ' + diff + ' kitap.', { mode: 'fill' });
    },
    function () { // T10 找未知加數（□ ＋ a ＝ b）
      var x = H.ri(125, 295), a = H.ri(140, 280), b = x + a;
      return H.mkQ(1, 'Boşluğu doldurunuz: □ + ' + a + ' = ' + b + ', □ kutusuna hangi sayı yazılmalıdır?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '□ = ' + b + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T11 滿百進位加法（如 365 ＋ 135 ＝ 500）
      var a = H.ri(145, 385), b = 500 - a;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' + ' + b + ' =',
        '500', ['400', '490', '510'],
        'Birler ve onlar basamağı art arda 10\'u tamamlayıp elde aktarır, tam 500 olur.', { mode: 'fill' });
    },
    function () { // T12 三位數減三位數得兩位數（百位相減為 0 不寫！）
      var b = H.ri(325, 465), a = b + H.ri(45, 88), ans = a - b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 100), String(ans + 10), String(ans - 10)],
        'Yüzler basamağı çıkarılınca 0 olur ve yazılmaz; cevap iki basamaklı sayıdır: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 整百跨位連續退位減法（如 500 － 168！小二必考！）
      var h = H.ri(4, 9) * 100, b = H.ri(124, h - 135), ans = h - b;
      return H.mkQ(2, 'Hesaplayınız: ' + h + ' − ' + b + ' = (Dikkat: Onlar basamağı 0 olduğu için yüzler basamağından 1 yüzlük alınıp 9 olur!)',
        String(ans), [String(ans + 10), String(ans + 100), String(ans - 10)],
        h + ' sayısının birler basamağı çıkarmaya yetmez; yüzler basamağından 1 alınınca onlar 9, birler 10 olur: ' + h + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Tam yüzlükten çıkarma yaparken onlar basamağının 9 olduğunu unutma' });
    },
    function () { // T14 [陷阱] 被減數十位是 0 的跨位退位（如 603 － 248！）
      var a = H.ri(5, 8) * 100 + H.ri(2, 6), b = H.ri(157, 389), ans = a - b;
      return H.mkQ(2, 'Hesaplayınız: ' + a + ' − ' + b + ' = (Onlar basamağındaki 0\'dan onluk bozmaya dikkat!)',
        String(ans), [String(ans + 10), String(ans + 100), String(ans - 10)],
        'Birler basamağı yetmeyince onlar basamağından 1 alınır (onlar basamağı 0 ise yüzler basamağından 1 alıp 9 olur): ' + a + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Ortadaki sıfır üzerinden basamak atlayarak onluk alma' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(310, 480), diff = H.ri(65, 135), b = a - diff;
      return H.mkQ(2, p[0] + ' birikimi: ' + a + ' TL\'si var; ' + p[1] + ' adlı arkadaşınınkinden tam şu kadar "fazla": ' + diff + ' TL. ' + p[1] + ' kaç TL birikime sahiptir?',
        b + ' TL', [(a + diff) + ' TL', (b + 10) + ' TL', (b - 10) + ' TL'],
        p[0] + ' daha fazladır, yani ' + p[1] + ' daha azdır, çıkarma işlemi yapılır: ' + a + ' − ' + diff + ' = ' + b + ' TL (Sakın «fazla» kelimesini görüp hemen toplama yapmayın!).',
        { mode: 'fill', trap: 'Ters karşılaştırmada "fazla" görüldüğünde çıkarma yapılır' });
    },
    function () { // T16 [陷阱] 逆向比較（「甲比乙少 X，知甲求乙」）
      var a = H.ri(185, 325), diff = H.ri(78, 145), b = a + diff;
      return H.mkQ(2, 'Erkek öğrenciler ' + a + ' kişidir ve kız öğrencilerden ' + diff + ' kişi «azdır». Kız öğrenciler kaç kişidir?',
        b + ' kişi', [(a - diff) + ' kişi', (b - 10) + ' kişi', (a + b) + ' kişi'],
        'Erkekler daha az, yani kızlar daha fazladır; toplama işlemi yapılır: ' + a + ' + ' + diff + ' = ' + b + ' kişi (Sakın «az» kelimesini görüp hemen çıkarma yapmayın!).',
        { mode: 'fill', trap: 'Ters karşılaştırmada "az" görüldüğünde toplama yapılır' });
    },
    function () { // T17 [陷阱] 找未知減數（a － □ ＝ b）
      var b = H.ri(135, 265), x = H.ri(128, 245), a = b + x;
      return H.mkQ(2, 'Boşluğu doldurunuz: ' + a + ' − □ = ' + b + ', □ kutusuna hangi sayı yazılmalıdır?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        'Çıkan = Eksilen − Fark = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Bilinmeyen çıkanda yanlışlıkla toplama yapma' });
    },
    function () { // T18 [陷阱] 多餘資訊干擾（只問水果總數卻混入朱古力）
      var apples = H.ri(135, 225), oranges = H.ri(118, 195), chocs = H.ri(80, 140);
      var tot = apples + oranges;
      return H.mkQ(2, 'Dükkânda ' + apples + ' elma, ' + oranges + ' portakal ve ' + chocs + ' kutu çikolata vardır. Dükkânda toplam kaç tane 【meyve】 vardır?',
        tot + ' tane', [(tot + chocs) + ' tane', (apples + chocs) + ' tane', (oranges + chocs) + ' tane'],
        'Çikolata meyve değildir (gereksiz bilgi), toplam meyve sayısı = ' + apples + ' + ' + oranges + ' = ' + tot + ' tanedir!',
        { mode: 'fill', trap: 'Gereksiz bilgi çeldiricisi (çikolata meyve değildir)' });
    },
    function () { // T19 [高階] 付 500 元買兩件物品找回（列式應用題）
      var p1 = H.ri(165, 215), p2 = H.ri(138, 185), tot = p1 + p2, change = 500 - tot;
      return H.mkQ(3, '(İşlem Kurmalı Problem) Babam yanına 500 TL aldı; ' + p1 + ' TL\'ye bir çift spor ayakkabı ve ' + p2 + ' TL\'ye bir sırt çantası aldı. Kaç TL para üstü almalıdır?',
        change + ' TL', [tot + ' TL', (500 - p1) + ' TL', (change + 10) + ' TL'],
        'İşlem: 500 − ' + p1 + ' − ' + p2 + ' = ' + (500 - p1) + ' − ' + p2 + ' = ' + change + ' TL.',
        { mode: 'word', trap: 'İki adımlı alışverişte art arda çıkarma ile para üstü bulma' });
    },
    function () { // T20 [高階] 兩數之和與其中一數變化（看錯十位求正確答案）
      var a = 246, b = 158, ans = a + b; // 404
      return H.mkQ(3, '(Zekâ Sorusu) Emir « ' + a + ' + ' + b + ' » işlemini yaparken yanlışlıkla ' + b + ' sayısının onlar basamağındaki «5» rakamını «8» olarak okumuştur. Bulduğu hatalı sonuç doğru cevaptan kaç fazladır?',
        '30', ['3', '300', '80'],
        'Onlar basamağını 8 − 5 = 3 onluk fazla görmüştür, bu yüzden sonuç 30 fazla çıkmıştır!',
        { mode: 'mc', trap: 'Onlar basamağı yanlış okunduğunda fark birler değil onlar basamağı kadar olur' });
    }
  ];

  // =========================================================================
  // 03. MATH-P2-03-MIXEDAS：加減混合計算（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-03-MIXEDAS'] = [
    function () { // T01 三個數連加
      var a = H.ri(115, 245), b = H.ri(108, 225), c = H.ri(105, 195), ans = a + b + c;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 100)],
        a + ' + ' + b + ' = ' + (a + b) + ' olduğunu buluruz; sonra ' + c + ' , sonuç ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 三個數連減
      var a = H.ri(520, 780), b = H.ri(135, 225), c = H.ri(115, 195), ans = a - b - c;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        'Soldan sağa doğru çıkaralım: ' + a + ' − ' + b + ' = ' + (a - b) + ', ardından eksi ' + c + ' , sonuç ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 先加後減
      var a = H.ri(235, 395), b = H.ri(125, 245), c = H.ri(140, 260), ans = a + b - c;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' + ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 10), String(a + b + c), String(ans - 10)],
        'Soldan sağa: ' + a + ' + ' + b + ' = ' + (a + b) + ', ardından eksi ' + c + ' , sonuç ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 先減後加
      var a = H.ri(360, 580), b = H.ri(145, 265), c = H.ri(120, 240), ans = a - b + c;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - b - c > 0 ? a - b - c : ans - 50), String(ans + 10), String(a + b + c)],
        'Soldan sağa: ' + a + ' − ' + b + ' = ' + (a - b) + ' olduğunu buluruz; sonra ' + c + ' , sonuç ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 巴士上落客加減混合
      var start = H.ri(32, 58), off = H.ri(12, 24), on = H.ri(15, 28), ans = start - off + on;
      return H.mkQ(1, 'Otobüste başlangıçta ' + start + ' yolcu vardı; durakta ' + off + ' yolcu indi, ardından ' + on + ' yolcu bindi. Şimdi otobüste kaç yolcu vardır?',
        ans + ' kişi', [(start - off - on > 0 ? start - off - on : start) + ' kişi', (start + off + on) + ' kişi', (ans + 2) + ' kişi'],
        start + ' − ' + off + ' + ' + on + ' = ' + ans + ' öğrenci.', { mode: 'fill' });
    },
    function () { // T06 兩位數湊整連加（先湊 100）
      var a = H.ri(26, 68), c = 100 - a, b = H.ri(35, 85), ans = 100 + b;
      return H.mkQ(1, 'Pratik hesap: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans + 100)],
        'Önce onluğa tamamlayın: ' + a + ' + ' + c + ' = 100, üzerine ekleyelim: ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 圖書借出再歸還
      var orig = H.ri(240, 420), out = H.ri(65, 125), ret = H.ri(45, 95), ans = orig - out + ret;
      return H.mkQ(1, 'Kütüphanede başlangıçta çocuk hikâye kitaplarından ' + orig + ' kitap; sabah ' + out + ' kitap ödünç verildi, öğleden sonra öğrenciler ' + ret + ' kitap iade etti. Şimdi toplam kaç kitap var?',
        ans + ' kitap', [(orig - out - ret) + ' kitap', (orig + out + ret) + ' kitap', (ans + 10) + ' kitap'],
        orig + ' − ' + out + ' + ' + ret + ' = ' + ans + ' kitap.', { mode: 'fill' });
    },
    function () { // T08 連減兩次購物餘額
      var tot = 300, p1 = H.ri(68, 128), p2 = H.ri(55, 115), ans = tot - p1 - p2;
      return H.mkQ(1, 'Annem yanına 300 TL aldı, sebze almak için ' + p1 + ' TL, meyve almak için ' + p2 + ' TL harcadı. Geriye kaç TL kaldı?',
        ans + ' TL', [(p1 + p2) + ' TL', (tot - p1 + p2) + ' TL', (ans + 10) + ' TL'],
        '300 − ' + p1 + ' − ' + p2 + ' = ' + ans + ' TL.', { mode: 'fill' });
    },
    function () { // T09 連加求三個班總人數
      var c1 = H.ri(26, 34), c2 = H.ri(26, 34), c3 = H.ri(26, 34), ans = c1 + c2 + c3;
      return H.mkQ(1, '2A sınıfında ' + c1 + ' öğrenci, 2B sınıfında ' + c2 + ' öğrenci, 2C sınıfında ' + c3 + ' öğrenci vardır. 2. sınıftaki bu üç şubede toplam kaç öğrenci vardır?',
        ans + ' kişi', [(c1 + c2) + ' kişi', (ans + 10) + ' kişi', (ans - 10) + ' kişi'],
        c1 + ' + ' + c2 + ' + ' + c3 + ' = ' + ans + ' kişi.', { mode: 'fill' });
    },
    function () { // T10 由左至右順序概念
      return H.mkQ(1, '\'120 - 40 + 30\' işlemi yapılırken doğru işlem sırası nedir?',
        'Soldan sağa: önce 120 - 40 = 80, sonra 80 + 30 = 110',
        ['Önce 40 + 30 = 70, sonra 120 - 70 = 50', 'Önce 120 + 30 = 150 hesaplanır, sonra 40 çıkarmak yerine 70 çıkarılmalıdır', 'Hangisi kolaysa önce sondaki hesaplanır'],
        'Parantezsiz toplama ve çıkarma işlemlerinde mutlaka \'soldan sağa\' sırayla işlem yapılmalıdır! Önce sondaki 40 + 30 işlemini yapmak 50 gibi yanlış bir sonuca götürür.', { mode: 'mc' });
    },
    function () { // T11 賣出再補貨（整百計算）
      var start = 400, sold = H.ri(145, 235), restock = H.ri(120, 210), ans = start - sold + restock;
      return H.mkQ(1, 'Bir çiçekçide başlangıçta 400 gül vardı. Sabah ' + sold + ' gül satıldı, öğlen ' + restock + ' gül daha getirildi. Şimdi çiçekçide kaç gül var?',
        ans + ' kalem', [(start - sold) + ' kalem', (start + sold - restock) + ' kalem', (ans + 10) + ' kalem'],
        '400 − ' + sold + ' + ' + restock + ' = ' + ans + ' tane.', { mode: 'fill' });
    },
    function () { // T12 兩個小朋友合買後剩餘
      var a = H.ri(65, 95), b = H.ri(55, 85), price = H.ri(85, 115), ans = a + b - price;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' Toplam ' + a + ' TL\'si, ' + p[1] + ' Toplam ' + b + ' TL\'si vardır. İkisi birlikte fiyatı ' + price + ' TL olan bir doğum günü hediyesi aldıktan sonra geriye kaç TL\'leri kalır?',
        ans + ' TL', [(a + b) + ' TL', (a + b + price) + ' TL', (ans + 10) + ' TL'],
        a + ' + ' + b + ' − ' + price + ' = ' + ans + ' TL.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 同級加減湊整誤區（a － b ＋ c ≠ a － (b ＋ c)！）
      var a = H.ri(240, 360), b = H.ri(55, 75), c = 100 - b;
      var ans = a - b + c;
      return H.mkQ(2, 'Hesaplayınız: ' + a + ' − ' + b + ' + ' + c + ' = (Çok sık yapılan hata: kesinlikle önce ' + b + ' + ' + c + ' = 100!)',
        String(ans), [String(a - 100), String(a + 100), String(ans + 10)],
        'Soldan sağa hesaplama: ' + a + ' − ' + b + ' = ' + (a - b) + ' olduğunu buluruz; sonra ' + c + ' , sonuç ' + ans + ' (Yanlışlıkla önce ' + b + '+' + c + ' toplanırsa yanlış sonuç ' + (a - 100) + '!)。',
        { mode: 'fill', trap: 'a - b + c işleminde yanlışlıkla önce b + c\'yi tamamlama' });
    },
    function () { // T14 [陷阱] 不夠減需先加再減（交換帶符號搬家！）
      var a = H.ri(45, 78), b = H.ri(110, 145), c = H.ri(135, 185);
      var ans = a + c - b;
      return H.mkQ(2, 'Hesaplayınız: ' + a + ' − ' + b + ' + ' + c + ' = (İpucu: \'+ ' + c + '\' ifadesini artı işaretiyle başa alıp önce hesaplayabilirsiniz!)',
        String(ans), [String(a + b + c), String(Math.abs(a - b) + c), String(ans + 10)],
        'İşaretiyle birlikte yer değiştirme: ' + a + ' + ' + c + ' − ' + b + ' = ' + (a + c) + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'İşaretiyle birlikte yer değiştirerek sırayı düzenleme' });
    },
    function () { // T15 [陷阱] 倒推原來有多少（先減後加反推！）
      var off = H.ri(14, 24), on = H.ri(18, 28), now = H.ri(38, 56);
      var orig = now - on + off;
      return H.mkQ(2, 'Durakta araçtan ' + off + ' kişi indi, ' + on + ' kişi bindi. Şimdi araçta toplam ' + now + ' kişi var. Otobüste [başlangıçta] kaç yolcu vardı?',
        orig + ' kişi', [(now - off + on) + ' kişi', (now + off + on) + ' kişi', (orig + 2) + ' kişi'],
        'Geriye doğru hesaplama: binenleri çıkar, inenleri geri ekle: ' + now + ' − ' + on + ' + ' + off + ' = ' + orig + ' kişi!',
        { mode: 'fill', trap: 'Başlangıçtaki kişi sayısını bulmak için geriye doğru ters işlem yapma' });
    },
    function () { // T16 [陷阱] 連減兩數剛好湊整百（500 － 136 － 64）
      var b = H.ri(124, 168), c = 200 - b, a = 500, ans = 300;
      return H.mkQ(2, 'Pratik hesap: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(310), String(290)],
        'İki sayıyı art arda çıkarmak = iki sayının toplamını çıkarmak: 500 - (' + b + ' + ' + c + ') = 500 − 200 = 300!',
        { mode: 'fill', trap: 'Art arda çıkarmada gruplama ile a - b + c arasındaki fark' });
    },
    function () { // T17 [陷阱] 連環比較（甲比乙多、丙比甲少）
      var b = H.ri(120, 180), d1 = H.ri(35, 65), d2 = H.ri(25, 55);
      var a = b + d1, c = a - d2;
      return H.mkQ(2, 'B kutusunda ' + b + ' bilye var. A kutusunda B kutusundan ' + d1 + ' bilye fazla, C kutusunda ise A kutusundan ' + d2 + ' bilye azdır. C kutusunda kaç bilye vardır?',
        c + ' tane', [(b - d2) + ' tane', (b + d1 + d2) + ' tane', a + ' tane'],
        'Önce A kutusunu bulalım = ' + b + ' + ' + d1 + ' = ' + a + ' bilye; sonra C kutusunu bulalım = ' + a + ' − ' + d2 + ' = ' + c + ' tanedir.',
        { mode: 'fill', trap: 'İki adımlı zincirleme karşılaştırmada referans alınan nesneye dikkat etme' });
    },
    function () { // T18 [陷阱] 賣掉一半／連減跨百位（400 － 158 － 96）
      var b = H.ri(135, 178), c = H.ri(85, 118), ans = 400 - b - c;
      return H.mkQ(2, 'Hesaplayınız: 400 - ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 10), String(ans + 100), String(400 - b + c)],
        '400 − ' + b + ' = ' + (400 - b) + ', ardından eksi ' + c + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Tam yüzlükten onluk bozarak art arda çıkarma' });
    },
    function () { // T19 [高階] 比較兩盒合共與第三盒相差（列式應用題）
      var a = H.ri(135, 185), b = H.ri(125, 175), c = H.ri(190, 230), diff = a + b - c;
      return H.mkQ(3, '(İşlem kurmalı problem) 1. sınıflarda ' + a + ' öğrenci, 2. sınıflarda ' + b + ' öğrenci, 3. sınıflarda ' + c + ' öğrenci vardır. 1. ve 2. sınıfların toplam öğrenci sayısı 3. sınıflardan kaç fazladır?',
        diff + ' kişi', [(a + b) + ' kişi', (a + b + c) + ' kişi', (diff + 10) + ' kişi'],
        'Yan yana işlem: ' + a + ' + ' + b + ' − ' + c + ' = ' + (a + b) + ' − ' + c + ' = ' + diff + ' kişi.',
        { mode: 'word', trap: 'İki grubun toplamının üçüncü grupla farkını bulma' });
    },
    function () { // T20 [高階] 兩箱互相移動物品求原來相差（經典思維題）
      var move = H.ri(12, 25), diff = move * 2;
      return H.mkQ(3, '(Düşünme sorusu) A sepetinde başlangıçta B sepetinden biraz daha fazla elma vardı. Annem A sepetinden ' + move + ' elma alıp B sepetine koyduktan sonra iki sepetteki elma sayısı tam olarak eşitlendi. A sepetinde [başlangıçta] B sepetinden kaç elma fazlaydı?',
        diff + ' tane', [move + ' tane', (move + 10) + ' tane', (move * 4) + ' tane'],
        'A\'da ' + move + ' elma azalırken B\'de ' + move + ' elma arttı; iki sepet arasındaki fark ' + move + ' + ' + move + ' = ' + diff + ' elma kapandı, bu yüzden başlangıçta fazla olan: ' + diff + ' tanedir!',
        { mode: 'mc', trap: 'Çoktan aza aktarımda ilk fark, aktarılan miktarın 2 katıdır' });
    }
  ];

  // =========================================================================
  // 04. MATH-P2-04-MULT：基本乘法與乘法表（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-04-MULT'] = [
    function () { // T01 連加改寫成乘法算式
      var n = H.ri(4, 9), times = H.ri(3, 7);
      var expr = Array(times + 1).join(n + ' + ').slice(0, -3);
      return H.mkQ(1, 'Tekrarlı toplama işlemini \'' + expr + '\' çarpma işlemi olarak yazıp sonucunu bulunuz:',
        n + ' × ' + times + ' = ' + (n * times),
        [n + ' + ' + times + ' = ' + (n + times), n + ' × ' + (times - 1) + ' = ' + (n * (times - 1)), n + ' × ' + (times + 1) + ' = ' + (n * (times + 1))],
        'Toplam ' + times + ' tane ' + n + ' toplanır, şöyle yazılır: ' + n + ' × ' + times + ' = ' + (n * times) + '。', { mode: 'mc' });
    },
    function () { // T02 乘數表基本口算（6 至 9 段）
      var a = H.ri(6, 9), b = H.ri(4, 9), ans = a * b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' × ' + b + ' =',
        String(ans), [String(a + b), String(ans + a), String(ans - b)],
        a + ' × ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 乘數表反推未知因數（□ × a ＝ prod）
      var a = H.ri(4, 9), x = H.ri(3, 9), prod = a * x;
      return H.mkQ(1, 'Boşluğu doldurunuz: □ × ' + a + ' = ' + prod + ', □ kutusuna hangi sayı yazılmalıdır?',
        String(x), [String(x + 1), String(x - 1), String(prod - a)],
        'Çarpım tablosu: ' + a + ' ile çarpma: ' + x + ' × ' + a + ' = ' + prod + '。', { mode: 'fill' });
    },
    function () { // T04 乘法交換律（a × b ＝ b × a）
      var a = H.ri(4, 9), b = H.ri(3, 8);
      while (a === b) b = (b % 8) + 2;
      return H.mkQ(1, 'Aşağıdaki işlemlerden hangisinin sonucu \'' + a + ' × ' + b + '\' ile eşittir?',
        b + ' × ' + a, [a + ' + ' + b, (a + 1) + ' × ' + (b - 1), a + ' × ' + (b + 1)],
        'Çarpmanın değişme özelliği: çarpanların yeri değişse de çarpım değişmez (' + a + ' × ' + b + ' = ' + b + ' × ' + a + ')。', { mode: 'mc' });
    },
    function () { // T05 任何數乘 0 都等於 0
      var a = H.ri(5, 9);
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' × 0 =',
        '0', [String(a), '1', String(a * 10)],
        '0 tane ' + a + ' sayısının toplamı 0\'dır; herhangi bir sayının 0 ile çarpımı 0\'dır.', { mode: 'fill' });
    },
    function () { // T06 任何數乘 1 都等於原數
      var a = H.ri(4, 9);
      return H.mkQ(1, 'Hesaplayınız: 1 × ' + a + ' =',
        String(a), ['1', '0', String(a + 1)],
        '1 adet ' + a + ' aslında ' + a + '。', { mode: 'fill' });
    },
    function () { // T07 每盒數量 × 盒數（基本生活題）
      var per = H.ri(4, 9), boxes = H.ri(3, 8), tot = per * boxes;
      return H.mkQ(1, 'Her kutuda ' + per + ' adet yumurtalı tart vardır. Annem ' + boxes + ' kutu aldı. Toplam kaç yumurtalı tart vardır?',
        tot + ' tane', [(per + boxes) + ' tane', (tot + per) + ' tane', (tot - boxes) + ' tane'],
        per + ' × ' + boxes + ' = ' + tot + ' tane vardır.', { mode: 'fill' });
    },
    function () { // T08 動物腳數計算（每隻 4 條腿／每隻昆蟲 6 條腿）
      var isBug = H.ri(0, 1) === 1, legs = isBug ? 6 : 4, n = H.ri(5, 9);
      var ani = isBug ? 'karınca (her birinde 6 bacak)' : 'köpek (her birinde 4 bacak)';
      return H.mkQ(1, 'Çimenlikte ' + n + ' tane ' + ani + ', hepsinin toplam kaç bacağı vardır?',
        (legs * n) + ' tane', [(legs + n) + ' tane', (legs * (n + 1)) + ' tane', (legs * (n - 1)) + ' tane'],
        legs + ' × ' + n + ' = ' + (legs * n) + ' tane.', { mode: 'fill' });
    },
    function () { // T09 一星期 7 天乘法
      var weeks = H.ri(3, 8), days = weeks * 7;
      return H.mkQ(1, weeks + ' hafta toplam kaç gündür?',
        days + ' gün', [(weeks * 5) + ' gün', (weeks + 7) + ' gün', (days + 7) + ' gün'],
        '1 hafta = 7 gündür, ' + weeks + ' × 7 = ' + days + ' gün.', { mode: 'fill' });
    },
    function () { // T10 10 的乘法
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Her çıkartma defterine 10 çıkartma yapıştırılabilir. ' + n + ' çıkartma defterine toplam kaç çıkartma yapıştırılabilir?',
        (n * 10) + ' tane', [(n + 10) + ' tane', (n * 5) + ' tane', (n * 10 + 10) + ' tane'],
        '10 × ' + n + ' = ' + (n * 10) + ' tane.', { mode: 'fill' });
    },
    function () { // T11 求某數的幾倍
      var base = H.ri(4, 9), k = H.ri(3, 8), ans = base * k;
      return H.mkQ(1, 'Kırmızı boncuk sayısı ' + base + ' tanedir. Mavi boncukların sayısı kırmızı boncukların ' + k + ' katıdır. Kaç mavi boncuk vardır?',
        ans + ' tane', [(base + k) + ' tane', (ans + base) + ' tane', (ans - k) + ' tane'],
        base + ' × ' + k + ' = ' + ans + ' tanedir.', { mode: 'fill' });
    },
    function () { // T12 排隊陣列（行 × 列）
      var r = H.ri(4, 8), c = H.ri(5, 9), tot = r * c;
      return H.mkQ(1, 'Sabah töreninde öğrenciler ' + r + ' sıra oluşturdu ve her sırada ' + c + ' öğrenci vardır. Toplam kaç öğrenci vardır?',
        tot + ' kişi', [(r + c) + ' kişi', (tot + r) + ' kişi', (tot - c) + ' kişi'],
        c + ' × ' + r + ' = ' + tot + ' kişi.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 7 × 5 ＋ 7 ＝ 7 × □（乘數表拆併概念！）
      var a = H.ri(6, 9), b = H.ri(4, 7);
      return H.mkQ(2, '"' + a + ' × ' + b + ' + ' + a + '\' işlemi \'' + a + ' × □\' işlemine eşittir. □ kutusuna hangi sayı yazılmalıdır?',
        String(b + 1), [String(b), String(a + b), String(b + 2)],
        b + ' tane ' + a + ' üzerine 1 tane daha ' + a + ' eklenirse toplam ' + (b + 1) + ' tane ' + a + ', yani ' + a + ' × ' + (b + 1) + '!',
        { mode: 'fill', trap: 'Çarpmanın anlamı: 1 tane daha eklemek çarpanı 1 artırmaktır' });
    },
    function () { // T14 [陷阱] 比較 0 × 8 與 0 ＋ 8！
      var n = H.ri(5, 9);
      return H.mkQ(2, '\'0 × ' + n + '\' ile \'0 + ' + n + '\' işlemlerini karşılaştırınız; hangisinin sonucu daha büyüktür?',
        '0 + ' + n + ' daha büyüktür', ['0 × ' + n + ' daha büyüktür', 'İkisi eşittir', 'İkisi de 0\'dır'],
        '0 × ' + n + ' = 0 olur, ancak 0 + ' + n + ' = ' + n + ' olur, bu nedenle 0 + ' + n + ' daha büyüktür!',
        { mode: 'mc', trap: '0 ile çarpılan her sayı 0 olur, 0 ile toplanan sayı değişmez' });
    },
    function () { // T15 [陷阱] 隱藏數量「主角和 N 位朋友」（漏加主角 1 人！）
      var name = H.pick(H.NAMES), friends = H.ri(3, 6), each = H.ri(4, 8);
      var people = friends + 1, tot = people * each;
      return H.mkQ(2, name + ' ve ' + friends + ' arkadaşı, her biri ' + each + ' adet balık köftesi aldı. Toplam kaç adet balık köftesi aldılar?',
        tot + ' tane', [(friends * each) + ' tane', (each + friends) + ' tane', (tot + each) + ' tane'],
        'Toplam kişi sayısı = ' + name + ' (1 kişi) + ' + friends + ' arkadaş = ' + people + ' kişi! Toplam alınan: ' + each + ' × ' + people + ' = ' + tot + ' tanedir.',
        { mode: 'fill', trap: 'Ana kişi ve N arkadaşı (ana kişiyi saymayı unutma)' });
    },
    function () { // T16 [陷阱] 「一對／一雙」＝ 2 隻（如 7 對波鞋共有幾隻）
      var pairs = H.ri(5, 9), tot = pairs * 2;
      return H.mkQ(2, 'Ayakkabılıkta ' + pairs + ' çift spor ayakkabı vardır. Ayakkabılıkta toplam kaç [tek] spor ayakkabı vardır?',
        tot + ' tane', [pairs + ' tane', (pairs + 2) + ' tane', (pairs * 4) + ' tane'],
        '1 çift = 2 tektir, ' + pairs + ' çift = 2 × ' + pairs + ' = ' + tot + ' tane!',
        { mode: 'fill', trap: 'Gizli miktar (1 çift = 2 tek)' });
    },
    function () { // T17 [陷阱] 乘加混合（買幾件再多 1 件／付 50 元找回）
      var p = H.ri(6, 9), q = H.ri(4, 6), paid = 60, change = paid - p * q;
      return H.mkQ(2, 'Her kalemin fiyatı ' + p + ' TL\'dir. Yusuf ' + q + ' kalem alıp 60 TL ödedi. Kaç TL para üstü almalıdır?',
        change + ' TL', [(p * q) + ' TL', (paid - p) + ' TL', (change + p) + ' TL'],
        'Toplam tutar = ' + p + ' × ' + q + ' = ' + (p * q) + ' TL; para üstü = 60 - ' + (p * q) + ' = ' + change + ' TL (doğrudan toplam tutarı cevap olarak yazmayınız!).',
        { mode: 'fill', trap: 'Çarpmadan sonra ödenen paradan çıkararak para üstünü bulmayı unutma' });
    },
    function () { // T18 [陷阱] 隱藏數量「半打＝6」
      var p = H.ri(4, 9), tot = p * 6;
      return H.mkQ(2, 'Her ananaslı çörek ' + p + ' TL\'dir. Babam \'yarım düzine\' ananaslı çörek aldı. Toplam kaç TL ödemelidir?',
        tot + ' TL', [(p * 12) + ' TL', (p * 5) + ' TL', (p + 6) + ' TL'],
        'Yarım düzine = 6 adettir, toplam ödenecek tutar: ' + p + ' × 6 = ' + tot + ' TL.',
        { mode: 'fill', trap: 'Gizli miktar (yarım düzine = 6)' });
    },
    function () { // T19 [高階] 植樹間隔問題（排成一行 6 棵樹，只有 5 個間隔！）
      var trees = H.ri(5, 8), gap = H.ri(4, 7), dist = (trees - 1) * gap;
      return H.mkQ(3, '(Düşünme sorusu) Okul kapısının önündeki düz yola ' + trees + ' ağaç dikilmiştir. Yan yana her iki ağaç arasındaki mesafe ' + gap + ' metredir. 1. ağaçtan son ağaca ( ' + trees + ' . ağaç) kadar olan mesafe kaç metredir? (Aralıkları dikkatli sayınız!)',
        dist + ' metre', [(trees * gap) + ' metre', ((trees + 1) * gap) + ' metre', (trees + gap) + ' metre'],
        trees + ' ağaç arasında yalnızca (' + trees + ' − 1) = ' + (trees - 1) + ' aralık vardır! Mesafe = ' + gap + ' × ' + (trees - 1) + ' = ' + dist + ' metre (kesinlikle doğrudan şu sayıyla çarpmayınız: ' + trees + '!)。',
        { mode: 'word', trap: 'Ağaç dikmede aralık sayısı = ağaç sayısı eksi 1' });
    },
    function () { // T20 [高階] 乘積相等的兩組不同口訣（如 2×6 ＝ 3×4 ＝ 12）
      var pack = H.pick([
        [12, '2 × 6 ve 3 × 4', '2 × 5 ve 3 × 4', '2 × 6 ve 3 × 5', '2 × 7 ve 3 × 4'],
        [18, '2 × 9 ve 3 × 6', '2 × 8 ve 3 × 6', '2 × 9 ve 4 × 5', '3 × 5 ve 2 × 9'],
        [24, '3 × 8 ve 4 × 6', '3 × 7 ve 4 × 6', '3 × 8 ve 4 × 5', '4 × 7 ve 3 × 8']
      ]);
      return H.mkQ(3, '(Düşündürücü Soru) Aşağıdaki çarpma işlem çiftlerinden hangilerinin çarpımı tam olarak "' + pack[0] + '"?',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[1] + ' çarpımlarının ikisi de eşittir: ' + pack[0] + '。',
        { mode: 'mc', trap: 'Aynı Çarpımlı Farklı Çarpım Tablosu Eşleştirmesi' });
    }
  ];

  // =========================================================================
  // 05. MATH-P2-05-DIV1：基本除法（一）：整除與乘除互逆（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-05-DIV1'] = [
    function () { // T01 基本整除口算
      var d = H.ri(3, 9), q = H.ri(3, 9), n = d * q;
      return H.mkQ(1, 'Hesaplayınız: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(n - d)],
        'Çarpım tablosunu düşün: ' + d + ' × ' + q + ' = ' + n + ', bu yüzden bölüm ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 均分概念（把 N 個平均分給 k 人）
      var d = H.ri(3, 8), q = H.ri(4, 9), n = d * q;
      return H.mkQ(1, 'verilen ' + n + ' şeker ' + d + ' çocuğa eşit olarak paylaştırılırsa her birine kaç şeker düşer?',
        q + ' tane', [(q + 1) + ' tane', (n - d) + ' tane', (q - 1) + ' tane'],
        n + ' ÷ ' + d + ' = ' + q + ' tanedir.', { mode: 'fill' });
    },
    function () { // T03 包含概念（每 k 個裝一袋，可裝幾袋）
      var per = H.ri(4, 9), bags = H.ri(3, 8), tot = per * bags;
      return H.mkQ(1, 'Toplam ' + tot + ' elma, her ' + per + ' tanesi bir poşete konursa tam olarak kaç poşet olur?',
        bags + ' poşet', [per + ' poşet', (bags + 1) + ' poşet', (tot - per) + ' poşet'],
        tot + ' ÷ ' + per + ' = ' + bags + ' poşet.', { mode: 'fill' });
    },
    function () { // T04 乘除互逆寫出對應除法
      var a = H.ri(4, 9), b = H.ri(3, 8);
      while (a === b) b = (b % 8) + 2;
      var prod = a * b;
      return H.mkQ(1, 'Şu çarpma işlemine göre: "' + a + ' × ' + b + ' = ' + prod + '", hangi bölme işlemi yazılabilir?',
        prod + ' ÷ ' + a + ' = ' + b,
        [a + ' ÷ ' + b + ' = ' + prod, prod + ' ÷ ' + a + ' = ' + a, b + ' ÷ ' + a + ' = ' + prod],
        'Çarpım çarpanlardan birine bölünürse diğer çarpanı verir: ' + prod + ' ÷ ' + a + ' = ' + b + '。', { mode: 'mc' });
    },
    function () { // T05 辨認被除數、除數與商
      var d = H.ri(4, 8), q = H.ri(3, 7), n = d * q;
      return H.mkQ(1, 'Şu bölme işleminde: "' + n + ' ÷ ' + d + ' = ' + q + '", bölen ve bölüm sırasıyla kaçtır?',
        'Bölen ' + d + ', bölüm ' + q,
        ['Bölen ' + n + ', bölüm ' + d, 'Bölen ' + q + ', bölüm ' + d, 'Bölen ' + d + ', bölüm ' + n],
        n + ' bölünen, ' + d + ' bölen, ' + q + ' bölümdür.', { mode: 'mc' });
    },
    function () { // T06 任何非零數除以自己等於 1
      var a = H.ri(4, 9);
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' ÷ ' + a + ' =',
        '1', ['0', String(a), String(a * a)],
        'verilen ' + a + ' eşya ' + a + ' kişiye eşit paylaştırılırsa herkese 1 eşya düşer!', { mode: 'fill' });
    },
    function () { // T07 任何數除以 1 等於自己
      var a = H.ri(5, 9);
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' ÷ 1 =',
        String(a), ['1', '0', String(a - 1)],
        'Herhangi bir sayı 1\'e bölünürse kendisini verir ' + a + '。', { mode: 'fill' });
    },
    function () { // T08 0 除以非零數等於 0
      var d = H.ri(3, 9);
      return H.mkQ(1, 'Hesapla: 0 ÷ ' + d + ' =',
        '0', [String(d), '1', String(d - 1)],
        'Boş tabakta 0 şeker var, ' + d + ' kişiye paylaştırılırsa herkese 0 şeker düşer.', { mode: 'fill' });
    },
    function () { // T09 求單價（總價 ÷ 件數）
      var q = H.ri(3, 8), p = H.ri(4, 9), tot = q * p;
      return H.mkQ(1, 'Aynı tükenmez kalemden ' + q + ' adet alıp toplam ' + tot + ' TL öderseniz, bir tükenmez kalemin fiyatı kaç TL olur?',
        p + ' TL', [(p + 1) + ' TL', (tot - q) + ' TL', (p - 1) + ' TL'],
        tot + ' ÷ ' + q + ' = ' + p + ' TL.', { mode: 'fill' });
    },
    function () { // T10 連減幾次剛好減完變 0
      var d = H.ri(4, 9), q = H.ri(4, 8), n = d * q;
      return H.mkQ(1, 'Elimizdeki ' + n + ' sayısından art arda ' + d + ' çıkarırsak tam 0\'a ulaşmak için kaç kez çıkarma yapmalıyız?',
        q + ' kez', [d + ' kez', (q + 1) + ' kez', (n - d) + ' kez'],
        'Bölme işlemi, ardışık çıkarmanın kısa yoludur: ' + n + ' ÷ ' + d + ' = ' + q + ' kez.', { mode: 'fill' });
    },
    function () { // T11 求倍數（甲是乙的幾倍）
      var b = H.ri(3, 8), k = H.ri(3, 8), a = b * k;
      return H.mkQ(1, 'Sepette ' + a + ' portakal ve ' + b + ' elma var; portakalların sayısı elmaların kaç katıdır?',
        k + ' katı', [(a - b) + ' katı', (k + 1) + ' katı', b + ' katı'],
        a + ' ÷ ' + b + ' = ' + k + ' katıdır.', { mode: 'fill' });
    },
    function () { // T12 每星期 7 天求幾星期
      var w = H.ri(3, 9), days = w * 7;
      return H.mkQ(1, days + ' gün kaç haftaya eşittir?',
        w + ' hafta', [(w + 1) + ' hafta', (days - 7) + ' hafta', (w - 1) + ' hafta'],
        days + ' ÷ 7 = ' + w + ' haftadır.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 未知被除數（□ ÷ a ＝ b）
      var a = H.ri(4, 9), b = H.ri(4, 9), x = a * b;
      return H.mkQ(2, 'Boşluğu doldur: □ ÷ ' + a + ' = ' + b + ', kutucuğa (□) kaç yazılmalıdır? (Dikkat: Bölme işlemi yapma!)',
        String(x), [String(a + b), String(Math.abs(a - b) || 2), String(x + a)],
        'Bölünen = Bölen × Bölüm = ' + a + ' × ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Bölüneni bulmak için çarpma kullanılır' });
    },
    function () { // T14 [陷阱] 未知除數（a ÷ □ ＝ b）
      var x = H.ri(3, 9), b = H.ri(4, 9), a = x * b;
      return H.mkQ(2, 'Boşluğu doldurunuz: ' + a + ' ÷ □ = ' + b + ', □ kutusuna hangi sayı yazılmalıdır?',
        String(x), [String(a - b), String(x + 1), String(b)],
        'Bölen = Bölünen ÷ Bölüm = ' + a + ' ÷ ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Bilinmeyen böleni bulurken yanlışlıkla çıkarma veya çarpma kullanma' });
    },
    function () { // T15 [陷阱] 隱藏人數「主角和 N 位朋友平分」！（漏計主角 1 人！）
      var name = H.pick(H.NAMES), friends = H.ri(3, 6), people = friends + 1, each = H.ri(4, 9), tot = people * each;
      return H.mkQ(2, name + ' ve ' + friends + ' arkadaşı ' + tot + ' çıkartmayı eşit olarak paylaşırsa her birine kaç çıkartma düşer?',
        each + ' tane', [Math.round(tot / friends) + ' tane', (each + 1) + ' tane', (tot - friends) + ' tane'],
        'Toplam ' + name + ' (1 kişi) + ' + friends + ' arkadaş = ' + people + ' kişi var! Her birine düşen: ' + tot + ' ÷ ' + people + ' = ' + each + ' tane.',
        { mode: 'fill', trap: 'Ana karakter ve N arkadaş eşit paylaşıyor (bölen N + 1)' });
    },
    function () { // T16 [陷阱] 逆向倍數（甲是乙的 k 倍，知甲求乙）
      var k = H.ri(3, 8), b = H.ri(4, 9), a = k * b;
      return H.mkQ(2, 'Hikâye kitabı sayısı ' + a + ' adettir ve bu sayı çizgi romanların ' + k + ' katıdır. Kaç adet çizgi roman vardır?',
        b + ' kitap', [(a - k) + ' kitap', (a + k) + ' kitap', (b + 1) + ' kitap'],
        'Hikâye kitapları fazla, çizgi romanlar azdır; çizgi romanları bulmak için bölme yapılır: ' + a + ' ÷ ' + k + ' = ' + b + ' adet ("kat" kelimesini görünce yanlışlıkla çarpma!).',
        { mode: 'fill', trap: 'Ters kat sorularında yanlışlıkla çarpma kullanma' });
    },
    function () { // T17 [陷阱] 0 不能作除數概念
      return H.mkQ(2, 'Aşağıdaki işlemlerden hangisi "anlamlıdır ve sonucu 0\'a eşittir"?',
        '0 ÷ 6', ['6 ÷ 0', '6 ÷ 6', '6 − 0'],
        '0 bölünen olabilir (0 ÷ 6 = 0), ancak 0 kesinlikle bölen olamaz (6 ÷ 0 tanımsızdır)!',
        { mode: 'mc', trap: '0 bölen olamaz' });
    },
    function () { // T18 [陷阱] 繩子對摺兩次變成 4 等份！
      var len = H.pick([20, 24, 28, 32, 36]), ans = len / 4;
      return H.mkQ(2, 'Uzunluğu ' + len + ' cm olan bir kurdele ortadan ikiye katlanıp bir kez daha ortadan ikiye katlanıyor (toplam iki kez katlanıyor); kat yerlerinden kesildiğinde her bir parça kaç cm uzunluğunda olur?',
        ans + ' santimetre', [(len / 2) + ' santimetre', (len - 2) + ' santimetre', (ans + 2) + ' santimetre'],
        '1 kez katlanınca 2 parça, 2 kez katlanınca 2 × 2 = 4 parça olur! Her parçanın uzunluğu ' + len + ' ÷ 4 = ' + ans + ' cm\'dir (2\'ye bölünmez!).',
        { mode: 'fill', trap: 'İki kez katlamak 2 değil 4 parça yapar' });
    },
    function () { // T19 [高階] 先加總再平分（列式應用題）
      var d = H.ri(4, 7), each = H.ri(5, 9), tot = d * each;
      var a = H.ri(10, tot - 10), b = tot - a;
      return H.mkQ(3, '(İşlemli Problem) Öğretmenin ' + a + ' kırmızı elması ve ' + b + ' yeşil elması var. Tüm elmaları ' + d + ' tabağa eşit olarak paylaştırırsa her tabakta kaç elma olur?',
        each + ' tane', [tot + ' tane', (each + 1) + ' tane', (each - 1) + ' tane'],
        'Toplam = ' + a + ' + ' + b + ' = ' + tot + ' adet; her tabakta = ' + tot + ' ÷ ' + d + ' = ' + each + ' tane vardır.',
        { mode: 'word', trap: 'İki adımlı problem: önce topla, sonra eşit paylaştır' });
    },
    function () { // T20 [高階] 剪繩子刀數 vs 段數（剪 3 刀變 4 段！）
      var cuts = 3, segs = cuts + 1, each = H.ri(4, 9), tot = segs * each;
      return H.mkQ(3, '(Düşündürücü Soru) Uzunluğu ' + tot + ' cm olan bir tahta çubuk eşit aralıklarla " ' + cuts + ' kez kesilirse", her küçük parça kaç cm uzunluğunda olur? (Dikkat: ' + cuts + ' kesim kaç parça oluşturur?)',
        each + ' santimetre', [Math.round(tot / cuts) + ' santimetre', (each + 1) + ' santimetre', (tot - cuts) + ' santimetre'],
        'Tahtayı ' + cuts + ' kez kesmek ' + cuts + ' + 1 = ' + segs + ' parça oluşturur! Her parçanın uzunluğu ' + tot + ' ÷ ' + segs + ' = ' + each + ' cm\'dir (sakın doğrudan şu sayıya bölme: ' + cuts + '!)。',
        { mode: 'word', trap: 'Parça sayısı = kesim sayısı + 1' });
    }
  ];

  // =========================================================================
  // 06. MATH-P2-06-DIV2：有餘數的除法（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-06-DIV2'] = [
    function () { // T01 基本有餘數除法
      var d = H.ri(4, 9), q = H.ri(3, 8), r = H.ri(1, d - 1), n = d * q + r;
      return H.mkQ(1, 'Hesaplayınız: ' + n + ' ÷ ' + d + ' = (bölümü ve kalanı yazınız)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), (q + 1) + ' … ' + r, q + ' … ' + (r === 1 ? 2 : r - 1)],
        d + ' × ' + q + ' = ' + (d * q) + ', kalan ' + n + ' − ' + (d * q) + ' = ' + r + '(' + r + ' ＜ ' + d + ')。', { mode: 'fill' });
    },
    function () { // T02 餘數必小於除數（求最大餘數）
      var d = H.ri(4, 9);
      return H.mkQ(1, 'Kalanlı bölme işleminde "□ ÷ ' + d + ' = 6 … ★", kalan ★ en fazla kaç olabilir?',
        String(d - 1), [String(d), String(d + 1), '1'],
        'Kalan bölenden küçük olmalıdır, bu yüzden en büyük kalan = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T03 辨別哪道有餘數除法算錯了（餘數大於或等於除數！）
      var d = 6;
      return H.mkQ(1, 'Aşağıdaki kalanlı bölme işlemlerinden hangisi [YANLIŞ]tır?',
        '31 ÷ 6 = 4 … 7', ['31 ÷ 6 = 5 … 1', '29 ÷ 6 = 4 … 5', '25 ÷ 6 = 4 … 1'],
        '31 ÷ 6 = 4 … 7 işleminde, kalan 7 bölen 6\'dan büyüktür; bu da bölümün yeterince büyük olmadığını gösterir (bölüm 5, kalan 1 olmalıdır)!', { mode: 'mc' });
    },
    function () { // T04 均分問餘下幾個
      var d = H.ri(4, 8), q = H.ri(4, 8), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'verilen ' + n + ' bilye ' + d + ' çocuğa eşit olarak paylaştırılıp her birine ' + q + ' bilye verildikten sonra geriye kaç bilye kalır?',
        r + ' tane', [q + ' tane', (d - r) + ' tane', (r + 1) + ' tane'],
        n + ' ÷ ' + d + ' = ' + q + ' … ' + r + ', geriye kalan ' + r + ' tanedir.', { mode: 'fill' });
    },
    function () { // T05 裝袋問可裝滿幾袋、餘幾個
      var per = H.ri(5, 9), q = H.ri(4, 8), r = H.ri(1, per - 1), n = per * q + r;
      return H.mkQ(1, 'Toplam ' + n + ' portakal, her ' + per + ' tanesi bir poşete konursa en fazla kaç poşet dolar ve kaç portakal artar?',
        q + ' poşet, kalan ' + r + ' tane', [r + ' poşet, kalan ' + q + ' tane', (q + 1) + ' poşet, kalan 0', (q - 1) + ' poşet, kalan ' + (r + per) + ' tane'],
        n + ' ÷ ' + per + ' = ' + q + ' (poşet) … ' + r + ' (adet).', { mode: 'mc' });
    },
    function () { // T06 驗算求被除數（除數 × 商 ＋ 餘數）
      var d = H.ri(4, 9), q = H.ri(4, 8), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Böleni ' + d + ', bölüm ' + q + ', kalanı ' + r + '. Bu sayı kaçtır?',
        String(n), [String(d * q), String(d * q - r), String(d * (q + 1))],
        'Bölünen = ' + d + ' × ' + q + ' + ' + r + ' = ' + (d * q) + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T07 一星期 7 天換算幾星期餘幾天
      var w = H.ri(3, 6), r = H.ri(2, 6), days = w * 7 + r;
      return H.mkQ(1, days + ' gün kaç hafta ve kaç gün eder?',
        w + ' hafta ' + r + ' gün', [(w + 1) + ' hafta ' + r + ' gün', r + ' hafta ' + w + ' gün', w + ' hafta ' + (7 - r) + ' gün'],
        days + ' ÷ 7 = ' + w + ' … ' + r + '。', { mode: 'mc' });
    },
    function () { // T08 判斷哪個數除以某數沒有餘數
      var d = H.pick([6, 7, 8, 9]), good = d * H.ri(4, 8);
      return H.mkQ(1, 'Aşağıdaki sayılardan hangisi ' + d + ' sayısına bölündüğünde "kalansız" olur?',
        String(good), [String(good + 1), String(good + 3), String(good - 2)],
        good + ' ÷ ' + d + ' = ' + (good / d) + ', tam bölünür ve kalan 0 olur.', { mode: 'mc' });
    },
    function () { // T09 除數的最小值（已知餘數是 r，除數最少是 r ＋ 1）
      var r = H.ri(4, 7);
      return H.mkQ(1, '"□ ÷ ▲ = 5 … ' + r + '" işleminde bölen ▲ [en az] kaç olabilir?',
        String(r + 1), [String(r), String(r - 1), '1'],
        'Bölen, kalan olan ' + r + ' sayısından büyük olmalıdır; bu yüzden bölen en az ' + r + ' + 1 = ' + (r + 1) + '!', { mode: 'fill' });
    },
    function () { // T10 雙數與單數除以 2 的餘數
      var odd = H.ri(11, 39) * 2 + 1;
      return H.mkQ(1, 'Herhangi bir "tek sayıyı" (örneğin ' + odd + ') 2\'ye böldüğümüzde kalan kesinlikle kaç olur?',
        '1', ['0', '2', '3'],
        'Çift sayılar 2\'ye bölündüğünde kalan 0, tek sayılar 2\'ye bölündüğünde kalan mutlaka 1 olur.', { mode: 'mc' });
    },
    function () { // T11 括號最大填幾（□ × d ＜ n）
      var d = H.ri(5, 9), q = H.ri(4, 8), n = d * q + H.ri(1, d - 1);
      return H.mkQ(1, 'Kutucuk □ içine en büyük hangi tam sayı yazılırsa "□ × ' + d + ' ＜ ' + n + '" ifadesi doğru olur?',
        String(q), [String(q + 1), String(q - 1), String(d)],
        q + ' × ' + d + ' = ' + (d * q) + ' ＜ ' + n + ', oysa ' + (q + 1) + ' × ' + d + ' = ' + (d * (q + 1)) + ' ＞ ' + n + ', bu yüzden en büyük yazılacak sayı ' + q + '。', { mode: 'fill' });
    },
    function () { // T12 買貼紙最多買幾張、餘幾元
      var p = H.ri(6, 9), q = H.ri(4, 7), r = H.ri(2, p - 1), money = p * q + r;
      return H.mkQ(1, 'Her çıkartma ' + p + ' TL\'dir. Zeynep\'in ' + money + ' TL\'si varsa en fazla kaç çıkartma alabilir ve kaç TL\'si artar?',
        q + ' adet, kalan ' + r + ' TL', [(q + 1) + ' adet, kalan 0 TL', r + ' adet, kalan ' + q + ' TL', q + ' adet, kalan ' + (p - r) + ' TL'],
        money + ' ÷ ' + p + ' = ' + q + ' (adet) … ' + r + ' (TL).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 進一法（「最少需要」多少架車／張枱！）
      var cap = H.ri(4, 7), full = H.ri(4, 8), r = H.ri(1, cap - 1), people = cap * full + r;
      return H.mkQ(2, 'Toplam ' + people + ' çocuk parka gitmek için taksiye biniyor. Her taksiye en fazla ' + cap + ' kişi binebiliyor. En az kaç taksi gerekir?',
        (full + 1) + ' taksi', [full + ' taksi', (full + 2) + ' taksi', r + ' taksi'],
        people + ' ÷ ' + cap + ' = ' + full + ' (taksi) … ' + r + ' (kişi); kalan ' + r + ' kişi için de 1 taksi daha gerekir (yukarı yuvarlama), en az gereken: ' + (full + 1) + ' taksi!',
        { mode: 'fill', trap: 'Kalanı yukarı yuvarlama (en az gereken)' });
    },
    function () { // T14 [陷阱] 去尾法（「最多可買／可紮」）
      var need = H.ri(5, 8), q = H.ri(4, 8), r = H.ri(2, need - 1), tot = need * q + r;
      return H.mkQ(2, 'Her ' + need + ' çiçekle bir buket yapılıyor. Çiçekçide ' + tot + ' çiçek varsa en fazla kaç tam buket yapılabilir?',
        q + ' buket', [(q + 1) + ' buket', r + ' buket', (q - 1) + ' buket'],
        tot + ' ÷ ' + need + ' = ' + q + ' (buket) … ' + r + ' (çiçek); kalan ' + r + ' çiçek 1 buket yapmaya yetmez (aşağı yuvarlama), en fazla yapılabilecek: ' + q + ' buket!',
        { mode: 'fill', trap: 'Kalanı ihmal etme (en fazla yapılabilen)' });
    },
    function () { // T15 [陷阱] 最少加多少個才剛好分完沒有餘數（除數 － 餘數！）
      var d = H.ri(5, 8), q = H.ri(4, 7), r = H.ri(1, d - 2), tot = d * q + r, add = d - r;
      return H.mkQ(2, 'Öğretmenin ' + tot + ' şekeri var, eşit olarak paylaştırmak istiyor: ' + d + ' öğrenciye hiç artmadan paylaştırmak için öğretmen en az kaç tane daha şeker almalıdır?',
        add + ' tane', [r + ' tane', d + ' tane', (add + d) + ' tane'],
        tot + ' ÷ ' + d + ' = ' + q + ' … ' + r + '; kalan zaten ' + r + ' tane; ' + d + ' − ' + r + ' = ' + add + ' tane daha alınırsa bir tur daha dağıtmaya tam yeter!',
        { mode: 'fill', trap: 'Kalanı tamamlama (bölen eksi kalan)' });
    },
    function () { // T16 [陷阱] 最少拿走多少個才剛好分完（等於餘數 r！）
      var d = H.ri(5, 9), q = H.ri(4, 8), r = H.ri(2, d - 1), tot = d * q + r;
      return H.mkQ(2, 'Kutunun içinde ' + tot + ' bisküvi, her ' + d + ' tanesi bir pakete konuyor. Kalanların tam paketlere dolması için en az kaç tane «çıkarılmalıdır»?',
        r + ' tane', [(d - r) + ' tane', q + ' tane', d + ' tane'],
        tot + ' ÷ ' + d + ' = ' + q + ' … ' + r + '; fazla olan kalan ' + r + ' tane çıkarılırsa tam bölünür!',
        { mode: 'fill', trap: 'Çıkarma (kalan) ile ekleme (bölen eksi kalan) arasındaki fark' });
    },
    function () { // T17 [陷阱] 同時求「最大被除數」（餘數取 d－1！）
      var d = H.ri(5, 8), q = H.ri(4, 7), maxR = d - 1, maxN = d * q + maxR;
      return H.mkQ(2, '«□ ÷ ' + d + ' = ' + q + ' … ★» işleminde bölünen □ 【en fazla】 kaç olabilir?',
        String(maxN), [String(d * q), String(d * q + 1), String(d * q + d)],
        'Bölünenin en büyük olması için kalan en büyük değerini almalıdır (' + d + ' − 1) = ' + maxR + ': □ = ' + d + ' × ' + q + ' + ' + maxR + ' = ' + maxN + '!',
        { mode: 'fill', trap: 'En büyük bölünen için en büyük kalan d − 1 alınmalıdır' });
    },
    function () { // T18 [陷阱] 週期規律彩旗（紅、黃、藍、綠 4 色循環，第 N 面是甚麼色！）
      var colors = ['Kırmızı', 'Sarı', 'Mavi', 'Yeşil'];
      var n = H.pick([17, 18, 19, 22, 23, 25, 26]);
      var r = n % 4;
      var ans = colors[r === 0 ? 3 : r - 1];
      return H.mkQ(2, 'Konferans salonundaki flamalar «Kırmızı, Sarı, Mavi, Yeşil, Kırmızı, Sarı, Mavi, Yeşil…» şeklinde 4 renkte sırayla tekrarlanarak dizilmiştir. ' + n + ' . flama hangi renktedir?',
        ans, colors.filter(function (c) { return c !== ans; }),
        'Her 4 flama bir grup oluşturur: ' + n + ' ÷ 4 = ' + Math.floor(n / 4) + ' grup, kalan ' + r + ' flama; kalan ' + r + ' , her gruptaki ' + (r || 4) + ' . renge karşılık gelir — ' + ans + '!',
        { mode: 'mc', trap: 'Periyot problemlerinde kalan ile sıradaki konumu bulma' });
    },
    function () { // T19 [高階] 週期剛好整除（餘數為 0 代表該組最後一個！）
      var colors = ['Kırmızı boncuk', 'Sarı boncuk', 'Mavi boncuk', 'Beyaz boncuk', 'Yeşil boncuk'];
      var n = H.pick([20, 25, 30, 35]);
      return H.mkQ(3, '(Düşünme Sorusu) Bir bileklik «Kırmızı, Sarı, Mavi, Beyaz, Yeşil» şeklinde 5 boncukluk gruplar hâlinde tekrarlanarak dizilmiştir. ' + n + ' . boncuk hangi renktedir? (Kalanın sıfır olmasına dikkat!)',
        'Yeşil boncuk', ['Kırmızı boncuk', 'Sarı boncuk', 'Beyaz boncuk'],
        n + ' ÷ 5 = ' + (n / 5) + ' grup oluşturur ve hiç kalan yoktur; bu da bu boncuğun ' + (n / 5) + ' . grubun 【son boncuğu】 yani Yeşil boncuk olduğu anlamına gelir (sakın 1. boncuk olan Kırmızı boncuk demeyin!).',
        { mode: 'mc', trap: 'Periyotta tam bölünme (kalan 0) grubun son elemanına karşılık gelir' });
    },
    function () { // T20 [高階] 兩步除法進一法（先算總人數再租船，列式應用題）
      var boys = H.ri(14, 19), girls = H.ri(13, 18), tot = boys + girls, cap = 6;
      if (tot % cap === 0) girls += 1;
      tot = boys + girls;
      var boats = Math.ceil(tot / cap);
      return H.mkQ(3, '(İşlemli Problem) 2A sınıfından ' + boys + ' erkek ve ' + girls + ' kız öğrenci tekne turuna gidiyor. Her tekne en fazla ' + cap + ' kişi alabiliyor. Tüm sınıf için en az kaç tekne kiralanmalıdır?',
        boats + ' tekne', [Math.floor(tot / cap) + ' tekne', (boats + 1) + ' tekne', (tot % cap) + ' tekne'],
        'Toplam kişi sayısı = ' + boys + ' + ' + girls + ' = ' + tot + ' kişi; ' + tot + ' ÷ ' + cap + ' = ' + Math.floor(tot / cap) + ' (tekne) … ' + (tot % cap) + ' (kişi); yukarı yuvarlayınca en az ' + boats + ' tekne gerekir.',
        { mode: 'word', trap: 'Önce toplam kişi sayısını bulup sonra tekne sayısını yukarı yuvarlama' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['tr'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 07. MATH-P2-07-NUM4D：四位數的認識（20 種題型，附 4 柱算柱 SVG！）
  // =========================================================================
  B.P2['MATH-P2-07-NUM4D'] = [
    function () { // T01 看四柱算柱寫四位數（附 SVG）
      var d = [H.ri(1, 6), H.ri(0, 5), H.ri(1, 6), H.ri(0, 6)];
      var num = d[0] * 1000 + d[1] * 100 + d[2] * 10 + d[3];
      return H.mkQ(1, 'Şekildeki abaküs çubuklarındaki boncuklara bakarak gösterdiği dört basamaklı sayıyı yazın:',
        String(num), [String(num + 100), String(num - 10), String(d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0])],
        'Binler basamağı ' + d[0] + ', yüzler basamağı ' + d[1] + ', onlar basamağı ' + d[2] + ', birler basamağı ' + d[3] + ', yazılışı: ' + num + '。',
        { mode: 'fill', svg: H.SVG2.abacus(d, ['Bin', 'yüz', 'Onluk', 'Birlik']) });
    },
    function () { // T02 中間有一個零的讀法
      var pack = H.pick([
        ['3 045', 'Üç bin kırk beş', 'Üç bin sıfır kırk beş', 'Üç bin dört beş', 'Üç yüz kırk beş'],
        ['5 208', 'Beş bin iki yüz sekiz', 'Beş bin iki sekiz', 'Beş bin sıfır iki yüz sekiz', 'Beş bin iki yüz seksen'],
        ['7 060', 'Yedi bin altmış', 'Yedi bin sıfır altmış', 'Yedi bin altı', 'Yedi bin altı yüz']
      ]);
      return H.mkQ(1, 'Dört basamaklı « ' + pack[0] + '" sayısının okunuşunu yazıyla yazın:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Ortadaki 0 «sıfır» olarak okunur, sondaki 0 okunmaz; okunuşu: « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中間連續兩個零（只讀一個「零」！）
      var pack = H.pick([
        ['4 006', 'Dört bin altı', 'Dört bin sıfır sıfır altı', 'Dört bin altmış', 'Dört bin altı yüz'],
        ['6 009', 'Altı bin dokuz', 'Altı bin sıfır sıfır dokuz', 'Altı bin doksan', 'Altı yüz dokuz'],
        ['8 003', 'Sekiz bin üç', 'Sekiz bin sıfır sıfır üç', 'Sekiz bin otuz', 'Sekiz bin üç yüz']
      ]);
      return H.mkQ(1, 'Dört basamaklı « ' + pack[0] + '" sayısının okunuşunu yazıyla yazın:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Ortadaki art arda iki 0 yalnızca bir «sıfır» olarak okunur; okunuşu: « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T04 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['İki bin elli', '2 050', '2 500', '2 005', '250'],
        ['Beş bin üç yüz dört', '5 304', '5 340', '5 034', '534'],
        ['Dokuz bin sekiz', '9 008', '9 080', '9 800', '908']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' » sayısını rakamlarla yazınız:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Binler, yüzler, onlar ve birler basamaklarını hizalayıp 0 ile doldurursak elde edilen sayı: ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T05 指出千位數字
      var a = H.ri(2, 9), b = (a % 9) + 1;
      var num = a * 1000 + b * 100 + 35;
      return H.mkQ(1, '"' + num + '" sayısında "' + a + ' » hangi basamaktadır?',
        'Binler basamağı', ['Yüzler basamağı', 'Onlar basamağı', 'On binler basamağı'],
        'Sağdan 4. basamak binler basamağıdır, ' + a + ' basamak değeri: ' + (a * 1000) + '。', { mode: 'fill' });
    },
    function () { // T06 指出百位數字的數值
      var a = H.ri(2, 8), b = (a % 8) + 1;
      var num = a * 1000 + b * 100 + 42;
      return H.mkQ(1, '"' + num + '" sayısında "' + b + ' » rakamının basamak değeri kaçtır?',
        String(b * 100), [String(b), String(b * 10), String(b * 1000)],
        b + ' yüzler basamağındadır ve değeri ' + (b * 100) + '。', { mode: 'fill' });
    },
    function () { // T07 展開式合成四位數
      var th = H.ri(2, 8), t = H.ri(2, 9), u = H.ri(1, 9), ans = th * 1000 + t * 10 + u;
      return H.mkQ(1, 'Hesaplayınız: ' + (th * 1000) + ' + ' + (t * 10) + ' + ' + u + ' =',
        String(ans), [String(th * 1000 + t * 100 + u), String(th * 100 + t * 10 + u), String(ans + 100)],
        'Yüzler basamağı boş olduğu için 0 yazılır; birleştirilince ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 四位數大小比較
      var th = H.ri(3, 8), a = th * 1000 + 890, b = th * 1000 + 901;
      return H.mkQ(1, '"' + a + '" ile "' + b + ' » sayılarından hangisi daha büyüktür?',
        String(b), [String(a), 'Eşittir', 'Karşılaştırılamaz'],
        'Binler basamakları aynıdır; yüzler basamağında 9 ＞ 8 olduğundan ' + b + ' daha büyüktür.', { mode: 'mc' });
    },
    function () { // T09 每 500 一數
      var start = H.pick([1500, 2000, 3500, 4000]);
      return H.mkQ(1, 'Kurala göre ileriye doğru sayın: ' + start + ', ' + (start + 500) + ', ' + (start + 1000) + ', □. □ yerine kaç yazılmalıdır?',
        String(start + 1500), [String(start + 1050), String(start + 2000), String(start + 1100)],
        'Her seferinde 500 ekleyin: ' + (start + 1000) + ' + 500 = ' + (start + 1500) + '。', { mode: 'fill' });
    },
    function () { // T10 1000 等於多少個 100／200／500
      var unit = H.pick([100, 200, 250, 500]), cnt = 1000 / unit;
      return H.mkQ(1, 'Kaç tane « ' + unit + ' » bir araya gelirse tam 1 000 eder?',
        cnt + ' tane', [(cnt * 2) + ' tane', (cnt + 1) + ' tane', (cnt === 10 ? 100 : 10) + ' tane'],
        unit + ' × ' + cnt + ' = 1 000。', { mode: 'fill' });
    },
    function () { // T11 最大四位數與最小四位數
      return H.mkQ(1, '«En küçük dört basamaklı sayı», «en büyük üç basamaklı sayıdan» kaç fazladır?',
        '1', ['10', '100', '1 000'],
        '1 000 − 999 = 1。', { mode: 'fill' });
    },
    function () { // T12 由幾個一千和幾個十組成
      var th = H.ri(3, 8), t = H.ri(2, 9), ans = th * 1000 + t * 10;
      return H.mkQ(1, 'toplam ' + th + ' binlik ve ' + t + ' onluktan oluşan sayı kaçtır?',
        String(ans), [String(th * 1000 + t * 100), String(th * 1000 + t), String(th * 100 + t * 10)],
        (th * 1000) + ' + ' + (t * 10) + ' = ' + ans + ' (yüzler ve birler basamağına 0 yazılır).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 哪個四位數「一個零都不用讀」？
      return H.mkQ(2, 'Aşağıdaki dört basamaklı sayılardan hangisi Çince sayılarla okunurken 【hiç «sıfır» okunmaz】?',
        '3 400', ['3 040', '3 404', '3 004'],
        '3 400 sayısındaki iki 0 da sondadır ve okunmaz («üç bin dört yüz» diye okunur); diğer üç sayının ortasında 0 olduğu için «sıfır» okunur!',
        { mode: 'mc', trap: 'Sondaki sıfırlar okunmaz, ortadaki sıfırlar okunur' });
    },
    function () { // T14 [陷阱] 數字卡含 0 組最小四位數（0 不可放千位！）
      return H.mkQ(2, '«0, 3, 6, 8» rakam kartlarının her birini birer kez kullanarak oluşturulabilecek 【en küçük dört basamaklı sayı】 kaçtır?',
        '3 068', ['0 368', '3 608', '3 680'],
        'Binler basamağına 0 gelemez; önce sıfır dışındaki en küçük rakam olan 3 konur, hemen ardından yüzler basamağına 0 yazılır, kalanlar küçükten büyüğe sıralanarak 3 068 elde edilir!',
        { mode: 'fill', trap: 'En küçük dört basamaklı sayıyı oluştururken binler basamağı 0 olamaz' });
    },
    function () { // T15 [陷阱] 數字卡組最大四位雙數
      return H.mkQ(2, '«1, 4, 7, 9» rakam kartlarının her birini birer kez kullanarak oluşturulabilecek 【en büyük dört basamaklı çift sayı】 kaçtır?',
        '9 714', ['9 741', '9 471', '7 914'],
        'Çift sayının birler basamağına çift rakam olan 4 gelmelidir; kalan 9, 7, 1 büyükten küçüğe üst basamaklara yerleştirilince 9 714 elde edilir (9 741 tek sayıdır!).',
        { mode: 'fill', trap: 'En büyük çift sayıda birler basamağı çift rakam olmalıdır' });
    },
    function () { // T16 [陷阱] 跨千位倒數（如 5002 倒數 4 個數 ＝ 4998！）
      var th = H.ri(3, 8), start = th * 1000 + 2, ans = start - 4;
      return H.mkQ(2, '« ' + start + ' » sayısından başlayarak her seferinde 1 çıkarıp 4 kez geriye sayarsak hangi sayıya ulaşırız?',
        String(ans), [String((th - 1) * 1000 + 989), String(th * 1000 - 2 + 100), String(start + 4)],
        start + ' → ' + (start - 1) + ' → ' + (th * 1000) + ' → ' + (th * 1000 - 1) + ' → ' + ans + '。',
        { mode: 'fill', trap: 'Binlik basamağı geçerek ardışık onluk bozmalı geriye sayma' });
    },
    function () { // T17 [陷阱] 四位數排序（由小至大，全對才給分）
      return H.mkQ(2, '«4 080, 4 008, 4 800, 4 088» sayılarını 【küçükten büyüğe】 sıralayın (tamamı doğru olmalıdır):',
        '4 008 ＜ 4 080 ＜ 4 088 ＜ 4 800',
        ['4 080 ＜ 4 008 ＜ 4 088 ＜ 4 800', '4 008 ＜ 4 088 ＜ 4 080 ＜ 4 800', '4 800 ＞ 4 088 ＞ 4 080 ＞ 4 008'],
        'Önce yüzler, sonra onlar ve birler basamağını karşılaştırın: 4 008 ＜ 4 080 ＜ 4 088 ＜ 4 800.',
        { mode: 'mc', trap: 'Çok sıfırlı dört basamaklı sayıları büyüklüğe göre sıralama' });
    },
    function () { // T18 [陷阱] 某數裏面共有多少個「100」（如 3 400 有 34 個 100！）
      var h = H.ri(23, 68), num = h * 100;
      return H.mkQ(2, '« ' + num + ' » sayısının içinde 【toplam】 kaç tane «100» vardır?',
        h + ' tane', [(h % 10) + ' tane', Math.floor(h / 10) + ' tane', (h * 10) + ' tane'],
        'Her 1 000 içinde 10 tane 100 vardır; bu nedenle ' + num + ' sayısında toplam ' + h + ' tane 100 bulunur (yalnızca yüzler basamağındaki rakama bakmayın!).',
        { mode: 'fill', trap: 'Yalnızca yüzler basamağına bakıp binler basamağındaki yüzlükleri unutma' });
    },
    function () { // T19 [高階] 算柱放 5 粒珠表示最大與最小四位數之差
      return H.mkQ(3, '(Düşünme Sorusu) Binler, yüzler, onlar ve birler olmak üzere dört çubuklu abaküse 【5 boncuğun】 tamamını yerleştirerek oluşturulabilecek «en büyük dört basamaklı sayı» ve «en küçük dört basamaklı sayı» sırasıyla nedir?',
        'En büyük 5 000, en küçük 1 004', ['En büyük 5 000, en küçük 1 040', 'En büyük 5 555, en küçük 1 004', 'En büyük 4 100, en küçük 1 004'],
        'Hepsini binler çubuğuna koyarak en büyük 5 000 elde edilir; binler çubuğuna 1, kalan 4 boncuğu da birler çubuğuna koyarak en küçük 1 004 elde edilir!',
        { mode: 'mc', trap: 'Abaküste sınırlı sayıda boncukla en büyük ve en küçük dört basamaklı sayıyı oluşturma' });
    },
    function () { // T20 [高階] 四張數字卡組最接近 6000 的數
      return H.mkQ(3, '(Düşünme Sorusu) «1, 5, 8, 9» rakam kartlarının her birini birer kez kullanarak 【6 000\'e en yakın】 dört basamaklı sayıyı oluşturun; cevap nedir?',
        '5 981', ['5 891', '8 159', '5 918'],
        '5 981 ile 6 000 arasındaki fark yalnızca 19\'dur; tüm sıralamalar arasında 6 000\'e en yakın olan budur!',
        { mode: 'mc', trap: '6 000\'e en yakın olmak için 59XX biçiminde olabildiğince büyütme' });
    }
  ];

  // =========================================================================
  // 08. MATH-P2-08-METER：米（m）與厘米（cm）換算（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-08-METER'] = [
    function () { // T01 米化厘米（1 m ＝ 100 cm）
      var m = H.ri(2, 9);
      return H.mkQ(1, m + ' metre (m) kaç santimetre (cm) eder?',
        (m * 100) + ' cm', [(m * 10) + ' cm', (m * 1000) + ' cm', m + ' cm'],
        '1 metre = 100 santimetre olduğundan ' + m + ' metre = ' + (m * 100) + ' cm。', { mode: 'fill' });
    },
    function () { // T02 厘米化米（整百）
      var m = H.ri(3, 9);
      return H.mkQ(1, (m * 100) + ' santimetre kaç metre eder?',
        m + ' metre', [(m * 10) + ' metre', (m * 100) + ' metre', (m + 1) + ' metre'],
        'Her 100 santimetre 1 metreye eşittir, bu nedenle ' + (m * 100) + ' santimetre = ' + m + ' metre.', { mode: 'fill' });
    },
    function () { // T03 複名數化厘米（X m Y cm）
      var m = H.ri(1, 5), cm = H.ri(15, 85), tot = m * 100 + cm;
      return H.mkQ(1, '"' + m + ' metre ' + cm + ' santimetre» kaç santimetre eder?',
        tot + ' santimetre', [(m * 10 + cm) + ' santimetre', (m + cm) + ' santimetre', (tot + 10) + ' santimetre'],
        m + ' metre = ' + (m * 100) + ' santimetre, artı ' + cm + ' santimetre = ' + tot + ' santimetredir.', { mode: 'fill' });
    },
    function () { // T04 厘米化複名數（m 和 cm）
      var m = H.ri(2, 6), cm = H.ri(12, 88), tot = m * 100 + cm;
      return H.mkQ(1, tot + ' santimetre kaç metre kaç santimetre eder?',
        m + ' metre ' + cm + ' santimetre', [cm + ' metre ' + m + ' santimetre', (m * 10) + ' metre ' + cm + ' santimetre', (m + 1) + ' metre ' + cm + ' santimetre'],
        tot + ' cm = ' + (m * 100) + ' cm + ' + cm + ' cm = ' + m + ' metre ' + cm + ' santimetredir.', { mode: 'mc' });
    },
    function () { // T05 選擇合適長度單位（米或厘米）
      var pack = H.pick([
        ['Bir kurşun kalemin uzunluğu (yaklaşık 16 birim)', 'Santimetre (cm)', 'Metre (m)', 'Gram (g)', 'Litre (L)'],
        ['Sınıf tahtasının uzunluğu (yaklaşık 4 birim)', 'Metre (m)', 'Santimetre (cm)', 'Kilogram (kg)', 'Mililitre (mL)'],
        ['Çift katlı bir otobüsün yüksekliği (yaklaşık 4 birim)', 'Metre (m)', 'Santimetre (cm)', 'Gram (g)', 'Dakika'],
        ['Bir hikâye kitabının genişliği (yaklaşık 18 birim)', 'Santimetre (cm)', 'Metre (m)', 'Kilogram (kg)', 'saat']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' » ifadesinde parantez içine hangi uzunluk birimi en uygundur?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Kısa nesneler için santimetre (cm); yazı tahtası, otobüs, bayrak direği ve yüzme havuzu için metre (m) kullanılır.', { mode: 'mc' });
    },
    function () { // T06 半米等於多少厘米
      return H.mkQ(1, '"Yarım metre" kaç santimetredir?',
        '50 cm', ['5 cm', '500 cm', '10 cm'],
        '1 m = 100 cm, yarım metre = 100 ÷ 2 = 50 cm.', { mode: 'fill' });
    },
    function () { // T07 兩段繩子相加（厘米進位成米）
      var a = H.pick([60, 70, 80]), b = H.pick([50, 60, 70]), tot = a + b;
      return H.mkQ(1, 'Kırmızı ip ' + a + ' cm, mavi ip ' + b + ' cm uzunluğundadır. İki ipin toplam uzunluğu kaç metre kaç santimetredir?',
        '1 m ' + (tot - 100) + ' santimetre', ['1 m ' + tot + ' santimetre', '2 m ' + (tot - 100) + ' santimetre', (tot - 100) + ' santimetre'],
        a + ' + ' + b + ' = ' + tot + ' cm = 1 m ' + (tot - 100) + ' santimetredir.', { mode: 'mc' });
    },
    function () { // T08 1 米減去若干厘米
      var cut = H.ri(25, 78), rem = 100 - cut;
      return H.mkQ(1, '1 metre uzunluğundaki bir kurdeleden ' + cut + ' cm kesilirse geriye kaç santimetre kalır?',
        rem + ' santimetre', [(cut - 1) + ' santimetre', (rem + 10) + ' santimetre', (100 + cut) + ' santimetre'],
        '1 m = 100 cm; 100 - ' + cut + ' = ' + rem + ' santimetredir.', { mode: 'fill' });
    },
    function () { // T09 身高比較（1 米 35 厘米 vs 128 厘米）
      var h1 = 135, h2 = 128, diff = h1 - h2;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' (boyu 1 m 35 cm) ve ' + p[1] + ' (boyu 128 cm). Hangisi daha uzundur? Kaç santimetre daha uzundur?',
        p[0] + ' daha uzun, fark ' + diff + ' santimetre', [p[1] + ' daha uzun, fark ' + diff + ' santimetre', p[0] + ' daha uzun, fark 17 cm', 'İkisinin boyu aynı'],
        '1 m 35 cm = 135 cm > 128 cm; fark 135 - 128 = ' + diff + ' santimetredir.', { mode: 'mc' });
    },
    function () { // T10 量度工具配對（米尺／滾輪／軟尺）
      return H.mkQ(1, 'Okul bahçesindeki koşu pistinin uzunluğunu ölçmek için hangi ölçme aracını kullanmak en uygundur?',
        'Ölçme tekerleği (veya şerit metre)', ['15 cm\'lik kısa cetvel', 'Gönye', 'Baskül'],
        'Uzun mesafeleri ölçmek için ölçme tekerleği veya uzun şerit metre kullanmak uygundur.', { mode: 'mc' });
    },
    function () { // T11 連續相加達 2 米
      var a = H.pick([60, 75, 85]), b = H.pick([55, 65, 75]), need = 200 - a - b;
      return H.mkQ(1, 'A ipinin uzunluğu ' + a + ' cm, B ipinin uzunluğu ' + b + ' cm\'dir. Üçünün toplam uzunluğunun tam 2 m olması için C ipinin uzunluğu kaç cm olmalıdır?',
        need + ' cm', [(100 - a > 0 ? 100 - a : need + 20) + ' cm', (a + b) + ' cm', (need + 100) + ' cm'],
        '2 m = 200 cm; 200 - ' + a + ' − ' + b + ' = ' + need + ' cm。', { mode: 'fill' });
    },
    function () { // T12 每步長 50 cm 走幾步是 3 米
      var m = H.pick([2, 3, 4]), steps = (m * 100) / 50;
      return H.mkQ(1, 'Emir\'in her adımı 50 cm\'dir. Tam ' + m + ' metre yürümesi için kaç adım atmalıdır?',
        steps + ' adım', [m + ' adım', (steps * 2) + ' adım', (steps + 1) + ' adım'],
        m + ' metre = ' + (m * 100) + ' cm; ' + (m * 100) + ' ÷ 50 = ' + steps + ' adım.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 中間補零陷阱（2 米 5 厘米 ＝ 205 厘米，不是 25 厘米或 250 厘米！）
      var m = H.ri(2, 6), cm = H.ri(3, 9), tot = m * 100 + cm;
      return H.mkQ(2, '"' + m + ' metre ' + cm + ' cm" kaç santimetredir? (Onlar basamağına 0 yazmayı unutmayın!)',
        tot + ' santimetre', [(m * 10 + cm) + ' santimetre', (m * 100 + cm * 10) + ' santimetre', (m + cm) + ' santimetre'],
        m + ' metre = ' + (m * 100) + ' santimetre, artı ' + cm + ' santimetre = ' + tot + ' cm ( ' + (m * 10 + cm) + ' veya ' + (m * 100 + cm * 10) + ' cm değildir!).',
        { mode: 'fill', trap: 'Metreyi santimetreye çevirirken onlar basamağına 0 eklemeyi unutma' });
    },
    function () { // T14 [陷阱] 比較「3 米 8 厘米」與「380 厘米」！
      var m = H.ri(2, 5), cm = H.ri(4, 9);
      var v1 = m * 100 + cm, v2 = m * 100 + cm * 10;
      return H.mkQ(2, '"' + m + ' metre ' + cm + ' cm" ile "' + v2 + ' cm" uzunluklarından hangisi daha uzundur?',
        v2 + ' cm daha uzundur', ['İkisi de aynı uzunluktadır', m + ' metre ' + cm + ' cm daha uzundur', 'Karşılaştırılamaz'],
        m + ' metre ' + cm + ' santimetre = ' + v1 + ' cm < ' + v2 + ' santimetre olur!',
        { mode: 'mc', trap: 'X m Y cm ifadesini yanlışlıkla XY0 cm sanma' });
    },
    function () { // T15 [陷阱] 混合單位排序（由短至長，全對才給分）
      return H.mkQ(2, '"2 m 5 cm, 250 cm, 198 cm, 3 m" uzunluklarını [kısadan uzuna] doğru sıralayın (tamamı doğru olmalıdır):',
        '198 cm < 2 m 5 cm < 250 cm < 3 m',
        ['198 cm < 250 cm < 2 m 5 cm < 3 m', '2 m 5 cm < 198 cm < 250 cm < 3 m', '3 m < 250 cm < 2 m 5 cm < 198 cm'],
        'Hepsini santimetreye çevirelim: 198 cm < 205 cm < 250 cm < 300 cm.',
        { mode: 'mc', trap: 'Metre ve santimetre karışık sıralama' });
    },
    function () { // T16 [陷阱] 單位不統一減法（2 米 － 65 厘米）
      var m = H.ri(2, 4), cut = H.ri(45, 85), rem = m * 100 - cut;
      return H.mkQ(2, 'Bir kumaşın uzunluğu ' + m + ' m\'dir. El işi için ' + cut + ' cm\'si kesilirse geriye kaç "cm" kumaş kalır?',
        rem + ' santimetre', [(cut - m) + ' santimetre', (rem + 100) + ' santimetre', (m * 10 - cut > 0 ? m * 10 - cut : rem - 100) + ' santimetre'],
        m + ' metre = ' + (m * 100) + ' cm; ' + (m * 100) + ' − ' + cut + ' = ' + rem + ' santimetredir.',
        { mode: 'fill', trap: 'Metre ve santimetreyi dönüştürmeden doğrudan çıkarma' });
    },
    function () { // T17 [陷阱] 逆向比較身高（「甲比乙矮 14 cm，知甲求乙」）
      var a = H.ri(115, 132), diff = H.ri(9, 16), b = a + diff;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' Yükseklik ' + a + ' cm\'dir; ' + p[1] + ' kişisinden "kısa"dır, fark ' + diff + ' santimetredir. ' + p[1] + ', boyu kaç cm\'dir?',
        b + ' santimetre', [(a - diff) + ' santimetre', (b + 10) + ' santimetre', (a + 100) + ' santimetre'],
        p[0] + ' Daha kısa olması, ' + p[1] + ' kişisinin daha uzun olduğu anlamına gelir; toplama yapılır: ' + a + ' + ' + diff + ' = ' + b + ' santimetre olur!',
        { mode: 'fill', trap: 'Ters karşılaştırma: "kısa" ifadesinde toplama yapma' });
    },
    function () { // T18 [陷阱] 50 厘米長紙條剪 3 次變 4 段？改用繩子對摺量度
      var half = H.ri(60, 85), full = half * 2;
      return H.mkQ(2, 'Bir ip tam ortadan iki eşit parçaya katlandığında uzunluğu ' + half + ' cm olarak ölçülüyor. Bu ipin başlangıçtaki uzunluğu kaç metre kaç santimetredir?',
        '1 m ' + (full - 100) + ' santimetre', [half + ' santimetre', '2 m ' + (full - 100) + ' santimetre', '1 m ' + half + ' santimetre'],
        'Başlangıçtaki uzunluk = ' + half + ' + ' + half + ' = ' + full + ' cm = 1 m ' + (full - 100) + ' santimetredir.',
        { mode: 'mc', trap: 'İkiye katlanan ipin ilk uzunluğunu bulup metre ve santimetreye çevirme' });
    },
    function () { // T19 [高階] 跳遠合共與 3 米比較（列式應用題）
      var j1 = 128, j2 = 135, tot = j1 + j2, rem = 300 - tot;
      return H.mkQ(3, '(İşlemli Problem) Yusuf ilk atlayışında 1 m 28 cm, ikinci atlayışında 1 m 35 cm atladı. İki atlayışın toplamının 3 m olmasına kaç santimetre kalmıştır?',
        rem + ' santimetre', [tot + ' santimetre', (rem + 100) + ' santimetre', (300 - j1) + ' santimetre'],
        'İki atlayış toplamı = 128 + 135 = 263 cm; 300 cm\'ye ulaşmak için kalan = 300 - 263 = ' + rem + ' santimetredir.',
        { mode: 'word', trap: 'Karma birimleri önce santimetreye çevirip ardından ardışık çıkarma yapma' });
    },
    function () { // T20 [高階] 兩條木條重疊綁長求總長（扣重疊 15 cm）
      var a = 120, b = 110, ov = 15, ans = a + b - ov;
      return H.mkQ(3, '(İşlemli Problem) 1 m 20 cm ve 1 m 10 cm uzunluğundaki iki bambu çubuk, ortadaki 15 cm\'lik kısım üst üste gelecek şekilde birbirine bağlanıyor. Bağlandıktan sonra çubuğun toplam uzunluğu kaç santimetre olur?',
        ans + ' santimetre', [(a + b) + ' santimetre', (a + b + ov) + ' santimetre', (a + b - 2 * ov) + ' santimetre'],
        '120 + 110 − 15 = ' + ans + ' cm (üst üste gelen kısım yalnızca bir kez çıkarılır!).',
        { mode: 'word', trap: 'Eklemeli birleştirmede üst üste gelen uzunluğu bir kez çıkarma' });
    }
  ];

  // =========================================================================
  // 09. MATH-P2-09-TIME3：時、分與跨小時經過時間（20 種題型，附鐘面 SVG！）
  // =========================================================================
  B.P2['MATH-P2-09-TIME3'] = [
    function () { // T01 讀鐘面幾時幾分（5 分鐘刻度，附 SVG）
      var h = H.ri(2, 10), m = H.pick([10, 15, 20, 25, 35, 40, 45]);
      return H.mkQ(1, 'Şekildeki saate göre saat kaçtır?',
        h + ' : ' + m + ' (saat)', [(h + 1) + ' : ' + m + ' (saat)', h + ' : ' + (m / 5) + ' (saat)', Math.round(m / 5) + ' : ' + (h * 5) + ' (saat)'],
        'Akrep (kısa ibre) şu sayıyı biraz geçmiş: ' + h + '; yelkovan (uzun ibre) ise şu sayıyı gösteriyor: ' + (m / 5) + '(' + (m / 5) + ' × 5 = ' + m + ' dk), yani saat ' + h + ' : ' + m + ' olur.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T02 讀鐘面半點（X 時 30 分，附 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Şekildeki saat kaçı göstermektedir?',
        h + ' :30', [h + ' :06', (h + 1) + ' :30', '6: ' + (h * 5) + ' (saat)'],
        'Akrep ' + h + ' ve ' + (h === 12 ? 1 : h + 1) + ' sayılarının tam ortasında, yelkovan 6\'yı gösteriyor; yani saat ' + h + ' :30 (' + h + ' buçuk).',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 30) });
    },
    function () { // T03 1 小時 ＝ 60 分鐘
      var hrs = H.ri(2, 4);
      return H.mkQ(1, hrs + ' saat kaç dakikadır?',
        (hrs * 60) + ' dakika', [(hrs * 100) + ' dakika', (hrs * 30) + ' dakika', (hrs + 60) + ' dakika'],
        '1 saat = 60 dakika, ' + hrs + ' × 60 = ' + (hrs * 60) + ' dakika.', { mode: 'fill' });
    },
    function () { // T04 幾時幾分化作分鐘（如 1 小時 25 分鐘）
      var m = H.ri(15, 45), tot = 60 + m;
      return H.mkQ(1, '"1 saat ' + m + ' dakika" kaç dakikadır?',
        tot + ' dakika', [(100 + m) + ' dakika', (m + 1) + ' dakika', (tot + 10) + ' dakika'],
        '60 + ' + m + ' = ' + tot + ' dakika.', { mode: 'fill' });
    },
    function () { // T05 分鐘化小時和分鐘（如 85 分鐘）
      var m = H.ri(15, 45), tot = 60 + m;
      return H.mkQ(1, tot + ' dakika kaç saat kaç dakikadır?',
        '1 saat ' + m + ' dakika', ['1 saat ' + (tot - 100 > 0 ? tot - 100 : m + 10) + ' dakika', '2 saat ' + m + ' dakika', '1 saat ' + (60 - m) + ' dakika'],
        tot + ' − 60 = ' + m + ', bu nedenle 1 saat ' + m + ' dakika.', { mode: 'mc' });
    },
    function () { // T06 分針走一大格是 5 分鐘
      var g = H.ri(3, 9);
      return H.mkQ(1, 'Yelkovan 12 sayısından saat yönünde ' + g + ' sayısına kadar ilerlediğinde toplam kaç dakika geçmiş olur?',
        (g * 5) + ' dakika', [g + ' dakika', (g * 10) + ' dakika', (g * 60) + ' dakika'],
        'Yelkovanın ilerlediği her büyük aralık 5 dakikadır; ' + g + ' büyük aralık = ' + g + ' × 5 = ' + (g * 5) + ' dakika.', { mode: 'fill' });
    },
    function () { // T07 同小時內經過時間
      var h = H.ri(8, 11), m1 = 10, m2 = H.pick([35, 45, 50]);
      return H.mkQ(1, 'Türkçe dersi saat ' + h + ' : ' + m1 + ' itibarıyla başlar, saat ' + h + ' : ' + m2 + ' itibarıyla biter. Bu ders kaç dakika sürer?',
        (m2 - m1) + ' dakika', [(m2 + m1) + ' dakika', m2 + ' dakika', (m2 - m1 + 10) + ' dakika'],
        m2 + ' − ' + m1 + ' = ' + (m2 - m1) + ' dakika.', { mode: 'fill' });
    },
    function () { // T08 剛好過 1 小時（時針走 1 大格）
      var h = H.ri(2, 9), m = H.pick([15, 25, 40]);
      return H.mkQ(1, 'Şu an saat ' + h + ' : ' + m + ' ise, 1 saat sonra saat kaç olur?',
        (h + 1) + ' : ' + m + ' (saat)', [h + ' : ' + (m + 1) + ' (saat)', (h + 2) + ' : ' + m + ' (saat)', (h + 1) + ' : ' + (m + 10) + ' (saat)'],
        '1 saat geçtiğinde akrep 1 büyük aralık ilerler, dakika değişmez: ' + (h + 1) + ' : ' + m + ' olur.', { mode: 'mc' });
    },
    function () { // T09 半小時＝30 分鐘，一刻鐘＝15 分鐘
      return H.mkQ(1, '"Yarım saat" ve "bir saat" sırasıyla kaç dakikadır?',
        '30 dakika ve 60 dakika', ['50 dakika ve 100 dakika', '15 dakika ve 30 dakika', '20 dakika ve 60 dakika'],
        '1 saat = 60 dakika, yarım saat = 30 dakika.', { mode: 'mc' });
    },
    function () { // T10 推算結束時間（未跨整點）
      var h = H.ri(3, 8), m1 = 15, dur = H.pick([20, 30, 35]);
      return H.mkQ(1, 'Çizgi film saat ' + h + ' : ' + m1 + ' itibarıyla başlar ve ' + dur + ' dakika sürer. Saat kaçta biter?',
        h + ' : ' + (m1 + dur) + ' (saat)', [(h + 1) + ' : ' + (m1 + dur) + ' (saat)', h + ' : ' + dur + ' (saat)', h + ' : ' + (m1 + dur - 10) + ' (saat)'],
        m1 + ' + ' + dur + ' = ' + (m1 + dur) + ' dakika, bu nedenle saat ' + h + ' : ' + (m1 + dur) + ' olur.', { mode: 'mc' });
    },
    function () { // T11 分針走一圈，時針走幾大格？
      return H.mkQ(1, 'Saat üzerindeki yelkovan saat yönünde "1 tam tur" attığında akrep kaç büyük aralık ilerler?',
        '1 büyük aralık (1 saat)', ['5 büyük aralık', '12 büyük aralık', '60 büyük aralık'],
        'Yelkovan 1 tur = 60 dakika = 1 saat; akrep tam 1 büyük aralık ilerler.', { mode: 'mc' });
    },
    function () { // T12 讀準 1 分鐘細刻度（如 3 時 17 分，附 SVG）
      var h = H.ri(2, 9), m = H.pick([12, 23, 38, 42]);
      return H.mkQ(1, 'Şekildeki saate göre aşağıdaki zamanlardan hangisi en doğrudur?',
        h + ' : ' + m + ' (saat)', [(h + 1) + ' : ' + m + ' (saat)', h + ' : ' + (m + 5) + ' (saat)', h + ' : ' + (m - 5) + ' (saat)'],
        'Akrep şu sayıyı biraz geçmiş: ' + h + '; yelkovan ' + (Math.floor(m / 5) * 5) + ' dakikayı ' + (m % 5) + ' küçük çizgi geçmiş, yani saat ' + h + ' : ' + m + ' olur.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T13 [陷阱] 快到整點鐘面！（如 3 時 55 分，時針很接近 4，易錯讀成 4 時 55 分！附 SVG）
      var h = H.ri(2, 9), m = 55;
      return H.mkQ(2, 'Şekildeki saate göre saat kaçtır? (Sık yapılan hata: Dikkat, akrep henüz şu sayıya ulaşmadı: ' + (h + 1) + '!)',
        h + ' :55', [(h + 1) + ' :55', (h + 1) + ' :11', h + ' :11'],
        'Yelkovan 11\'i (55 dakika) gösteriyor ve saat başına yaklaşıldı; akrep ' + (h + 1) + ' sayısına çok yaklaşsa da henüz ' + (h + 1) + ' sayısını geçmediği için saat hâlâ ' + h + ' :55\'tir!',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m), trap: '55 geçe saatlerde akrebin sonraki sayıya yakın olması nedeniyle 1 saat fazla okuma hatası' });
    },
    function () { // T14 [陷阱] 跨小時經過時間（如 9:40 到 10:15 ＝ 35 分鐘！）
      var h = H.ri(8, 10), m1 = 40, m2 = 15;
      return H.mkQ(2, 'Hikâye saati ' + h + ' :40\'ta başlayıp ' + (h + 1) + ' :15\'te biterse toplam kaç dakika sürer? (Saat başını geçiyor!)',
        '35 dakika', ['25 dakika', '55 dakika', '75 dakika'],
        'Saat başına tamamlayarak hesaplayalım: ' + h + ':40 → ' + (h + 1) + ':00\'a kadar 20 dakika; ' + (h + 1) + ':00 → ' + (h + 1) + ':15\'e kadar 15 dakika; toplam 20 + 15 = 35 dakika!',
        { mode: 'fill', trap: 'Saat başını geçen sürelerde dakikaları doğrudan birbirinden çıkarmama' });
    },
    function () { // T15 [陷阱] 推算結束時間（跨過整點進位：60 分進 1 小時！）
      var h = H.ri(2, 8), m1 = 45, dur = 35; // 45+35 = 80 分 = 1 小時 20 分 -> (h+1) 時 20 分
      return H.mkQ(2, 'Resim kursu saat ' + h + ' :45\'te başlayan ders 35 dakika sürerse saat kaçta biter?',
        (h + 1) + ' :20', [h + ' :80', (h + 1) + ' :10', (h + 1) + ' :35'],
        '45 + 35 = 80 dakika = 1 saat 20 dakika, saat basamağına 1 eklenince ' + (h + 1) + ' :20 olur!',
        { mode: 'mc', trap: '60 dakika 1 saat eder (100 dakika değil)' });
    },
    function () { // T16 [陷阱] 倒推開始時間（退位借 60 分鐘！）
      var h = H.ri(4, 10), m2 = 10, dur = 30; // (h-1) 時 40 分
      return H.mkQ(2, 'Otobüs saat ' + h + ' :10\'da son durağa vardı. Yolculuk toplam 30 dakika sürdüğüne göre otobüs saat kaçta hareket etmiştir?',
        (h - 1) + ' :40', [h + ' :40', (h - 1) + ' :20', (h - 1) + ' :80'],
        '10 dakikadan 30 dakika çıkmaz, 1 saat bozdurup 60 dakika ekleriz: ' + (h - 1) + ' :70 - 30 dakika = ' + (h - 1) + ' :40!',
        { mode: 'mc', trap: 'Başlangıç saatini geriye doğru bulurken tam saatlerden 60 dakika bozdurma' });
    },
    function () { // T17 [陷阱] 鐘面快了／慢了幾分鐘求正確時間（附 SVG）
      var h = H.ri(3, 8), m = 25;
      return H.mkQ(2, 'Şekildeki duvar saati doğru saatten [10 dakika ileri] olduğuna göre, şu anki doğru saat kaçtır?',
        h + ' :15', [h + ' :35', (h - 1) + ' :15', h + ' :25'],
        'Kadranda ' + h + ' :25; saat 10 dakika "ileri" olduğu için doğru saati bulmak amacıyla 10 dakika çıkarmalıyız: ' + h + ' :15 (sakın toplama yapmayın!).',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m), trap: 'Saat ileri olduğunda doğru saati bulmak için çıkarma yapılır' });
    },
    function () { // T18 [陷阱] 比較誰做功課用時較少（1 小時 10 分 vs 75 分鐘）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' 1 saat 10 dakika ders çalıştı, ' + p[1] + ' ise 75 dakika ders çalıştı. Kim daha uzun süre ders çalışmıştır ve kaç dakika daha uzundur?',
        p[1] + ' daha uzun, 5 dakika fazla', [p[0] + ' daha uzun, 35 dakika fazla', p[1] + ' daha uzun, 65 dakika fazla', 'İkisi de aynı süre çalışmıştır'],
        '1 saat 10 dakika = 60 + 10 = 70 dakika < 75 dakika, yani ' + p[1] + ' 75 - 70 = 5 dakika daha uzun süre çalışmıştır.',
        { mode: 'mc', trap: '1 saat 10 dakikanın yanlışlıkla 110 dakika sanılması' });
    },
    function () { // T19 [高階] 兩節課加小息總時間（應用題）
      return H.mkQ(3, '(Problem) Sabah saat 8:30\'da başlayan ilk ders 35 dakika sürüyor. Ardından 15 dakika teneffüs veriliyor ve sonra ikinci ders (35 dakika) başlıyor. İkinci ders saat kaçta biter?',
        '9:55', ['9:40', '10:05', '9:15'],
        'Toplam süre = 35 + 15 + 35 = 85 dakika = 1 saat 25 dakika; 8:30\'a 1 saat 25 dakika eklersek = 9:55!',
        { mode: 'word', trap: 'Üç zaman dilimini toplayıp dakikayı saate çevirme' });
    },
    function () { // T20 [高階] 跨越多小時＋分鐘計算（8:45 到 11:20）
      return H.mkQ(3, '(Problem) Bilim müzesi gezisi öğleden önce 8:45\'te başlayıp öğleden önce 11:20\'de bitmiştir. Gezi toplam kaç saat kaç dakika sürmüştür?',
        '2 saat 35 dakika', ['3 saat 25 dakika', '2 saat 25 dakika', '3 saat 35 dakika'],
        '8:45 → 10:45 arası 2 saat; 10:45 → 11:20 arası 35 dakika; toplam 2 saat 35 dakika!',
        { mode: 'word', trap: 'İki saat aralığını geçme ve dakikadan saat bozdurma' });
    }
  ];

  // =========================================================================
  // 10. MATH-P2-10-AMPM：上午（a.m.）、下午（p.m.）與一天 24 小時（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-10-AMPM'] = [
    function () { // T01 上午／下午英文縮寫對應
      return H.mkQ(1, '12 saatlik sistemde kullanılan "a.m." ve "p.m." kısaltmaları günün hangi zaman dilimlerini ifade eder?',
        'a.m. öğleden önceyi, p.m. öğleden sonrayı ifade eder',
        ['a.m. öğleden sonrayı, p.m. öğleden önceyi ifade eder', 'İkisi de sabah vaktini ifade eder', 'a.m. akşamı, p.m. öğle vaktini ifade eder'],
        'Öğleden önce (gece yarısı 12:00\'den öğlen 12:00\'ye kadar) için a.m.; öğleden sonra (öğlen 12:00\'den gece yarısı 12:00\'ye kadar) için p.m. kullanılır.', { mode: 'mc' });
    },
    function () { // T02 生活作息配對上午／下午（吃早餐）
      return H.mkQ(1, 'Emir her sabah saat 7:30\'da kahvaltı yapıp okula hazırlanıyor. Bu saat nasıl yazılmalıdır?',
        '7:30 a.m. (Öğleden önce 7:30)', ['7:30 p.m. (Öğleden sonra 7:30)', '19:30 a.m.', 'Öğleden sonra 7:30'],
        'Sabah vakti öğleden önceye (a.m.) aittir.', { mode: 'mc' });
    },
    function () { // T03 生活作息配對上午／下午（吃晚飯）
      return H.mkQ(1, 'Aile akşam saat 7:00\'de akşam yemeği yiyor. 12 saatlik zaman dilimine göre bu saat nasıl yazılır?',
        '7:00 p.m. (Öğleden sonra 7:00)', ['7:00 a.m. (Öğleden önce 7:00)', 'Öğleden önce 7:00', '7:00 noon'],
        'Öğlen 12:00\'den gece yarısına kadar olan zaman öğleden sonradır (p.m.), bu yüzden akşam 7:00, öğleden sonra 7:00 (7:00 p.m.) olarak yazılır.', { mode: 'mc' });
    },
    function () { // T04 一天共有 24 小時（時針轉 2 圈）
      return H.mkQ(1, 'Bir gün toplam kaç saattir? Akrep saat kadranı üzerinde kaç tam tur döner?',
        '24 saat, 2 tur döner', ['12 saat, 1 tur döner', '24 saat, 1 tur döner', '60 saat, 2 tur döner'],
        'Öğleden önce 12 saat + öğleden sonra 12 saat = 24 saat; akrep 2 tam tur döner.', { mode: 'mc' });
    },
    function () { // T05 兩日共有多少小時
      var d = H.pick([2, 3]);
      return H.mkQ(1, d + ' gün toplam kaç saattir?',
        (d * 24) + ' saat', [(d * 12) + ' saat', (d * 60) + ' saat', (d + 24) + ' saat'],
        '1 gün = 24 saat, ' + d + ' gün = ' + d + ' × 24 = ' + (d * 24) + ' saat.', { mode: 'fill' });
    },
    function () { // T06 辨認一天之中最早的時刻
      return H.mkQ(1, 'Aynı gün içinde aşağıdaki saatlerden hangisi en "erkendir"?',
        '8:15 a.m.', ['9:00 a.m.', '1:30 p.m.', '7:45 p.m.'],
        'Öğleden önce (a.m.), öğleden sonradan (p.m.) daha erkendir; en erken saat 8:15 a.m.\'dir.', { mode: 'mc' });
    },
    function () { // T07 辨認一天之中最遲的時刻
      return H.mkQ(1, 'Aynı gün içinde aşağıdaki saatlerden hangisi en "geçtir"?',
        '10:20 p.m.', ['11:50 a.m.', '4:30 p.m.', '8:40 p.m.'],
        'Akşam 10:20 p.m. gece yarısına en yakın olduğu için en geç saattir.', { mode: 'mc' });
    },
    function () { // T08 鐘面加情境讀出 a.m. / p.m.（附 SVG）
      var h = 3, m = 45;
      return H.mkQ(1, 'Okuldan sonra Zeynep ödevini yapmak için şekildeki duvar saatine bakıyor. Bu saat nasıl yazılmalıdır?',
        '3:45 p.m. (Öğleden sonra 3:45)', ['3:45 a.m. (Öğleden önce 3:45)', '4:45 p.m.', '3:09 p.m.'],
        'Okul çıkışı öğleden sonraya (p.m.) denk gelir; saat 3:45\'i gösterdiğine göre 3:45 p.m.\'dir.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T09 上午經過幾小時仍在上午
      var h = H.ri(7, 9), add = 2;
      return H.mkQ(1, 'Kütüphane öğleden önce saat ' + h + ' :00\'da açılıyor, ' + add + ' saat sonra saat kaç olur?',
        'Öğleden önce ' + (h + add) + ' :00', ['Öğleden sonra ' + (h + add) + ' :00', 'Öğleden önce ' + (h + add + 1) + ' :00', 'Öğleden önce ' + (h - add) + ' :00'],
        h + ' + ' + add + ' = ' + (h + add) + ', henüz öğlen 12:00\'yi geçmediği için öğleden önce ' + (h + add) + ' :00 olur.', { mode: 'mc' });
    },
    function () { // T10 下午經過幾小時仍在下午
      var h = H.ri(2, 6), add = 3;
      return H.mkQ(1, 'Öğleden sonra ' + h + ' :00 olduğunda yüzme antrenmanı başlıyor, ' + add + ' saat sonra saat kaç olur?',
        'Öğleden sonra ' + (h + add) + ' tam', ['Öğleden önce ' + (h + add) + ' tam', 'Öğleden sonra ' + (h + add + 1) + ' tam', 'Öğleden sonra ' + (h + 1) + ' tam'],
        'Öğleden sonra ' + (h + add) + ' tam.', { mode: 'mc' });
    },
    function () { // T11 半日等於多少小時
      return H.mkQ(1, '"Yarım gün" kaç saate eşittir?',
        '12 saat', ['6 saat', '24 saat', '30 saat'],
        '1 gün = 24 saat, yarım gün = 24 ÷ 2 = 12 saattir.', { mode: 'fill' });
    },
    function () { // T12 判斷「午夜」與「正午」
      return H.mkQ(1, 'Bir günün başladığı an saat kaçtır?',
        'Gece yarısı 12:00 (gece)', ['Öğlen 12:00 (öğle)', 'Öğleden önce 6:00 (gün doğumu)', 'Öğleden sonra 6:00 (gün batımı)'],
        'Her gün gece yarısı 12:00\'de başlar ve ertesi gece yarısı 12:00\'de sona erer (toplam 24 saat).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 正午 12:30 是「下午（p.m.）」！（頭號香港必考大伏！）
      return H.mkQ(2, 'Öğle yemeği vaktinde saat 12:30\'u gösteriyorsa, bu zaman "öğleden önce (a.m.)" mi yoksa "öğleden sonra (p.m.)" olarak mı yazılmalıdır?',
        'Öğleden sonra 12:30 (12:30 p.m.)', ['Öğleden önce 12:30 (12:30 a.m.)', 'Ne öğleden önce ne de öğleden sonradır', 'Öğleden sonra 1:30'],
        'Öğlen 12:00\'yi geçince öğleden sonraya girilir! Öğlen 12:30, 12:30 p.m. (öğleden sonra) olarak yazılır; 12:30 a.m. ise gece yarısıdır!',
        { mode: 'mc', trap: 'Öğlen 12:30\'un yanlışlıkla a.m. olarak yazılması' });
    },
    function () { // T14 [陷阱] 深夜凌晨 12:15 是「上午（a.m.）」！
      return H.mkQ(2, 'Herkesin uyuduğu derin gecede, gece yarısını 15 dakika geçtiğinde (12:15) saat "a.m." mi yoksa "p.m." olarak mı yazılmalıdır?',
        '12:15 a.m. (Öğleden önce 12:15)', ['12:15 p.m. (Öğleden sonra 12:15)', '1:15 p.m.', '12:15 noon'],
        'Gece yarısı 12:00 yeni bir günün başlangıcıdır, bu yüzden gece yarısından 15 dakika sonrası 12:15 a.m. (öğleden önce 12:15) olur!',
        { mode: 'mc', trap: 'Gece yarısı 12:15\'in yanlışlıkla p.m. olarak yazılması' });
    },
    function () { // T15 [陷阱] 跨越正午（上午 10 時過 4 小時 ＝ 下午 2 時！）
      var h = H.ri(9, 11), add = 4, end = (h + add) - 12;
      return H.mkQ(2, 'Şu an saat öğleden önce ' + h + ' :00, bundan ' + add + ' saat sonra saat kaç olur? (Öğlen 12\'yi geçmeye dikkat edin!)',
        'Öğleden sonra ' + end + ' tam', ['Öğleden önce ' + end + ' tam', 'Öğleden sonra ' + (h + add) + ' tam', 'Öğleden önce ' + (h + add) + ' tam'],
        'Öğleden önce ' + h + ' :00\'dan öğlen 12:00\'ye kadar ' + (12 - h) + ' saat geçer, kalan ' + end + ' saat öğleden sonraya sarkar, bu yüzden saat öğleden sonra ' + end + ' !',
        { mode: 'mc', trap: 'Öğlen 12\'yi geçerken öğleden önceyi öğleden sonraya çevirmeyi unutma' });
    },
    function () { // T16 [陷阱] 上午與下午相隔時間（上午 10 時至下午 3 時 ＝ 5 小時！）
      var h1 = H.ri(9, 11), h2 = H.ri(2, 5), diff = (12 - h1) + h2;
      return H.mkQ(2, 'Bir mağaza öğleden önce ' + h1 + ' :00 ile öğleden sonra ' + h2 + ' :00 arasında açıktır. Toplam kaç saat açık kalmıştır?',
        diff + ' saat', [Math.abs(h1 - h2) + ' saat', (diff + 1) + ' saat', (diff - 1) + ' saat'],
        'Öğleden önce ' + h1 + ' :00 ile öğlen 12:00 arası ' + (12 - h1) + ' saat, öğlen 12:00 ile öğleden sonra ' + h2 + ' :00 arası ' + h2 + ' saattir; toplam ' + diff + ' saat eder (kullanılamaz: ' + h1 + ' − ' + h2 + '!)。',
        { mode: 'fill', trap: 'Öğlen 12\'yi geçen sürelerde iki saat doğrudan birbirinden çıkarılmaz' });
    },
    function () { // T17 [陷阱] 同一天四個時間排序（含 12:30 a.m. 與 12:30 p.m.！全對才給分）
      return H.mkQ(2, 'Aynı gün içindeki "12:30 p.m., 9:00 a.m., 12:30 a.m., 3:00 p.m." saatlerini [erkenden geçe] doğru sıralayın (tamamı doğru olmalıdır):',
        '12:30 a.m. → 9:00 a.m. → 12:30 p.m. → 3:00 p.m.',
        ['9:00 a.m. → 12:30 a.m. → 12:30 p.m. → 3:00 p.m.',
         '9:00 a.m. → 12:30 p.m. → 3:00 p.m. → 12:30 a.m.',
         '12:30 a.m. → 12:30 p.m. → 9:00 a.m. → 3:00 p.m.'],
        '12:30 a.m. gece yarısı olduğu için en erkendir! Ardından 9:00 a.m., öğlen 12:30 p.m. ve son olarak 3:00 p.m. gelir.',
        { mode: 'mc', trap: '12:30 a.m. günün en erken saatidir' });
    },
    function () { // T18 [陷阱] 剛好過 12 小時（上午變下午、下午變上午）
      var h = H.ri(3, 9);
      return H.mkQ(2, '"Öğleden önce ' + h + ' :00" saatinden tam 12 saat geçerse saat kaç olur?',
        'Öğleden sonra ' + h + ' tam', ['Öğleden önce ' + h + ' tam', 'Ertesi gün gece ' + h + ' tam', 'Öğleden sonra 12:00'],
        '12 saat geçtiğinde saat aynı kalır, ancak öğleden önce öğleden sonraya dönüşür: öğleden sonra ' + h + ' !',
        { mode: 'mc', trap: '12 saat geçince saat sayısı değişmez, öğleden önce ile öğleden sonra yer değiştirir' });
    },
    function () { // T19 [高階] 跨午夜睡眠時數（晚上 9 時至翌日早上 7 時）
      var bed = H.pick([9, 10]), wake = H.pick([6, 7]);
      var hrs = (12 - bed) + wake;
      return H.mkQ(3, '(Problem) Elif akşam saat ' + bed + ' :00 (' + bed + ':00 p.m.) vaktinde uyuyup ertesi gün öğleden önce saat ' + wake + ' :00 (' + wake + ':00 a.m.) vaktinde uyanmıştır. Toplam kaç saat uyumuştur?',
        hrs + ' saat', [Math.abs(bed - wake) + ' saat', (hrs + 2) + ' saat', (hrs - 1) + ' saat'],
        'Akşam ' + bed + ' :00 ile gece yarısı 12:00 arası ' + (12 - bed) + ' saat, gece yarısı ile sabah ' + wake + ' :00 arası ' + wake + ' saattir; toplam ' + hrs + ' saattir!',
        { mode: 'word', trap: 'Gece yarısını geçen uyku süresini iki bölümde toplama' });
    },
    function () { // T20 [高階] 跨中午＋分鐘營業總時長（上午 10:30 至下午 2:00）
      return H.mkQ(3, '(Problem) Bir sergi salonu öğleden önce 10:30\'dan öğleden sonra 2:00\'ye kadar açıktır. Toplam kaç saat kaç dakika açık kalmıştır?',
        '3 saat 30 dakika', ['4 saat 30 dakika', '8 saat 30 dakika', '2 saat 30 dakika'],
        '10:30 a.m. → 12:00 öğle = 1 saat 30 dakika; üzerine 12:00 → 2:00 p.m. = 2 saat eklenir; toplam 3 saat 30 dakika!',
        { mode: 'word', trap: 'Öğle saatini aşan ve yarım saat içeren toplam açık kalma süresi' });
    }
  ];

  // =========================================================================
  // 11. MATH-P2-11-NOTES：香港紙幣、小數價錢牌與找贖（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-11-NOTES'] = [
    function () { // T01 認識香港法定紙幣面值
      return H.mkQ(1, 'Aşağıdakilerden hangisi Hong Kong\'da tedavülde olan yasal bir «kâğıt para» değeridir?',
        '50 dolar', ['5 dolar', '2 dolar', '30 dolar'],
        'Hong Kong kâğıt paralarının değerleri 10, 20, 50, 100, 500 ve 1000 dolardır; 5 dolar ve 2 dolar madeni paradır, 30 dolarlık kâğıt para yoktur.', { mode: 'mc' });
    },
    function () { // T02 一張大紙幣換小紙幣（100 元換 20 元／50 元）
      var pack = H.pick([[100, 20, 5], [100, 50, 2], [50, 10, 5], [500, 100, 5], [1000, 500, 2]]);
      return H.mkQ(1, '1 adet ' + pack[0] + ' dolarlık kâğıt para ile tam olarak kaç adet ' + pack[1] + ' dolarlık kâğıt para bozdurulabilir?',
        pack[2] + ' tane', [(pack[2] * 2) + ' tane', (pack[2] + 1) + ' tane', (pack[2] - 1 || 10) + ' tane'],
        pack[0] + ' ÷ ' + pack[1] + ' = ' + pack[2] + ' tane.', { mode: 'fill' });
    },
    function () { // T03 點算多張紙幣總值
      var n100 = H.ri(1, 3), n50 = H.ri(1, 2), n20 = H.ri(1, 3);
      var tot = n100 * 100 + n50 * 50 + n20 * 20;
      return H.mkQ(1, 'Kırmızı zarfın içinde ' + n100 + ' adet 100 dolarlık, ' + n50 + ' adet 50 dolarlık ve ' + n20 + ' adet 20 dolarlık kâğıt para vardır. Toplam kaç dolar eder?',
        tot + ' TL', [(tot + 20) + ' TL', (tot - 50) + ' TL', (n100 + n50 + n20) + ' TL'],
        (n100 * 100) + ' + ' + (n50 * 50) + ' + ' + (n20 * 20) + ' = ' + tot + ' TL.', { mode: 'fill' });
    },
    function () { // T04 讀懂小數價錢牌（$28.50 ＝ 28 元 5 角）
      var d = H.ri(14, 68), c = H.pick([2, 5, 8]);
      return H.mkQ(1, 'Oyuncak rafındaki fiyat etiketinde «$' + d + '.' + c + ' 0» yazıyor. Bu kaç dolar ve kaç on sentlik eder?',
        d + ' dolar ' + c + ' 0 sent', [d + ' dolar ' + (c * 10) + ' 0 sent', c + ' dolar ' + d + ' 0 sent', (d + c) + ' TL'],
        'Ondalık noktadan önceki kısım dolardır (' + d + ' dolar), ondalık noktadan sonraki ilk basamak ise on sentliktir (' + c + ' on sentlik).', { mode: 'mc' });
    },
    function () { // T05 把幾元幾角寫成小數價錢牌
      var d = H.ri(9, 45), c = H.pick([1, 4, 5, 9]);
      return H.mkQ(1, 'Bir kutu boya kalemi « ' + d + ' dolar ' + c + ' on sentlik» fiyata satılıyor; fiyat etiketine nasıl yazılmalıdır?',
        '$' + d + '.' + c + '0', ['$' + d + '.0' + c, '$' + d + c + '.00', '$' + c + '.' + d + '0'],
        d + ' dolar ' + c + ' on sentlik, fiyat etiketinde şöyle yazılır: $' + d + '.' + c + '0。', { mode: 'mc' });
    },
    function () { // T06 整元購物找回（付 100 元）
      var price = H.ri(36, 84), change = 100 - price;
      return H.mkQ(1, 'Fiyatı ' + price + ' dolar olan bir kalem kutusu alıp 1 adet 100 dolarlık kâğıt para öderseniz, kaç dolar para üstü almalısınız?',
        change + ' TL', [(change + 10) + ' TL', (change - 10) + ' TL', price + ' TL'],
        '100 − ' + price + ' = ' + change + ' TL.', { mode: 'fill' });
    },
    function () { // T07 兩件整元貨品合計
      var p1 = H.ri(28, 65), p2 = H.ri(18, 54), tot = p1 + p2;
      return H.mkQ(1, 'Bir kitap ' + p1 + ' dolar, bir yapboz kutusu ise ' + p2 + ' dolardır. Bu iki ürünü almak için toplam kaç dolar ödenmelidir?',
        tot + ' TL', [Math.abs(p1 - p2) + ' TL', (tot - 10) + ' TL', (tot + 10) + ' TL'],
        p1 + ' + ' + p2 + ' = ' + tot + ' TL.', { mode: 'fill' });
    },
    function () { // T08 付 50 元買含 5 角貨品找回（如 $18.50）
      var d = H.ri(14, 38), price = d + 0.5, change = 50 - price;
      return H.mkQ(1, 'Zeynep, fiyatı $' + price.toFixed(2) + ' olan bir kutu suşi aldı ve 1 adet 50 dolarlık kâğıt para ödedi. Kaç dolar para üstü almalıdır?',
        '$' + change.toFixed(2), ['$' + (change + 1).toFixed(2), '$' + (change - 0.5).toFixed(2), '$' + price.toFixed(2)],
        '50 dolardan önce ' + d + ' dolar çıkarınca ' + (50 - d) + ' dolar kalır, 50 sent (5 on sentlik) daha çıkarınca $' + change.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T09 紙幣與硬幣合算
      var n50 = 1, n10 = H.ri(2, 4), n5 = H.ri(1, 3), tot = 50 + n10 * 10 + n5 * 5;
      return H.mkQ(1, 'Cüzdanda 1 adet 50 dolarlık kâğıt para, ' + n10 + ' adet 10 dolarlık ve ' + n5 + ' adet 5 dolarlık madeni para vardır. Toplam kaç dolar eder?',
        tot + ' TL', [(tot + 5) + ' TL', (tot - 10) + ' TL', (50 + n10 + n5) + ' TL'],
        '50 + ' + (n10 * 10) + ' + ' + (n5 * 5) + ' = ' + tot + ' TL.', { mode: 'fill' });
    },
    function () { // T10 1000 元大鈔認識
      return H.mkQ(1, 'Hong Kong\'da hâlen tedavülde olan kâğıt paralar arasında değeri 【en büyük】 olan hangisidir?',
        '1 000 dolar', ['500 dolar', '100 dolar', '2 000 dolar'],
        'Hong Kong\'un en büyük değerli kâğıt parası 1 000 dolardır (halk arasında «altın boğa» olarak adlandırılır).', { mode: 'mc' });
    },
    function () { // T11 幾元幾角相加（無進位）
      var d1 = H.ri(12, 25), d2 = H.ri(8, 19);
      return H.mkQ(1, 'Ekmek $' + d1 + '.30, süt ise $' + d2 + '.50 fiyatla satılıyor; ikisi toplam kaç dolar eder?',
        '$' + (d1 + d2) + '.80', ['$' + (d1 + d2 + 1) + '.80', '$' + (d1 + d2) + '.08', '$' + (d1 + d2) + '.20'],
        'Dolarları toplayınca ' + (d1 + d2) + ' dolar, 30 sent ile 50 senti toplayınca 80 sent (8 on sentlik) elde edilir; toplam $' + (d1 + d2) + '.80。', { mode: 'fill' });
    },
    function () { // T12 比較價錢牌大小（$19.80 vs $20.10）
      return H.mkQ(1, 'Aşağıdaki ürünlerden hangisinin etiket fiyatı en «ucuz»dur?',
        '$19.80', ['$20.10', '$21.00', '$19.90'],
        'Önce dolar basamağını karşılaştırın (19 < 20), ardından on sentlik basamağını karşılaştırın (8 < 9); bu yüzden en ucuz olan $19.80\'dır.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 價錢牌「$8.05」vs「$8.50」辨識！
      var d = H.ri(6, 15);
      return H.mkQ(2, '«$' + d + '.50» ve «$' + d + '.05» etiket fiyatlarını karşılaştırdığımızda, aşağıdakilerden hangisi «doğru»dur?',
        '$' + d + '.50 değeri ' + d + ' dolar 50 senttir (5 on sentlik) ve $' + d + '.05(' + d + ' dolar 5 sent) değerinden daha pahalıdır',
        ['İki etiket fiyatı da aynıdır, ikisi de ' + d + ' dolar 50 senttir (5 on sentlik)', '$' + d + '.05 daha pahalıdır', '$' + d + '.50 değeri ' + d + ' dolar 5 sent'],
        'Ondalık noktadan sonraki 1. basamak on sentliktir (50 sent = 5 on sentlik), 2. basamak ise senttir (05 sent); aralarındaki fark 45 senttir!',
        { mode: 'mc', trap: '.50 (50 sent) ile .05 (5 sent) ifadelerini karıştırma' });
    },
    function () { // T14 [陷阱] 付 50 元找回含角退位（易忘退 1 元！）
      var d = H.ri(18, 36), c = H.pick([3, 6, 8]);
      var price = d + c / 10, change = H.rd(50 - price, 1);
      var wrong = H.rd((50 - d) + c / 10, 1);
      return H.mkQ(2, 'Fiyatı $' + price.toFixed(2) + ' olan bir oyuncak alıp bir adet 50 dolarlık kâğıt para öderseniz, kaç dolar para üstü almalısınız? (Dikkat: 1 doları 10 on sentliğe bozmayı unutmayın!)',
        '$' + change.toFixed(2), ['$' + wrong.toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2)],
        '$50.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + ' (Yanlışlıkla $' + wrong.toFixed(2) + '!)。',
        { mode: 'fill', trap: 'Tam dolardan dolar ve sent çıkarırken 1 dolar bozmayı unutma' });
    },
    function () { // T15 [陷阱] 最少要付幾張 20 元紙幣才夠買？
      var price = H.pick([45, 52, 68, 74]), notes = Math.ceil(price / 20);
      return H.mkQ(2, 'Emir\'in yanındaki tüm paralar «20 dolarlık» kâğıt paralardır. Fiyatı ' + price + ' dolar olan bir oyuncağı almak için en az kaç adet 20 dolarlık kâğıt para vermelidir?',
        notes + ' tane', [(notes - 1) + ' tane', (notes + 1) + ' tane', price + ' tane'],
        (notes - 1) + ' adet kâğıt para yalnızca ' + ((notes - 1) * 20) + ' dolar eder ve yetmez; en az ' + notes + ' adet (toplam ' + (notes * 20) + ' dolar) vermelidir!',
        { mode: 'fill', trap: 'Kâğıt para adedini yukarı yuvarlama' });
    },
    function () { // T16 [陷阱] 付了 2 張 50 元買物找回（總付款 100 元）
      var p = H.ri(62, 88), change = 100 - p;
      return H.mkQ(2, 'Bir okul çantası ' + p + ' dolardır. Annesi 【2 adet 50 dolarlık】 kâğıt para ödediğine göre kaç dolar para üstü almalıdır?',
        change + ' TL', [(p - 50) + ' TL', (change + 10) + ' TL', (50 + change) + ' TL'],
        '2 adet 50 dolarlık = 100 dolar; alınacak para üstü 100 - ' + p + ' = ' + change + ' TL.',
        { mode: 'fill', trap: 'Birden fazla kâğıt parayla ödemede önce toplam ödenen tutarı hesaplama' });
    },
    function () { // T17 [陷阱] 兩件 5 角湊成 1 元進位（如 $12.50 ＋ $14.50 ＝ $27.00）
      var d1 = H.ri(11, 24), d2 = H.ri(12, 25), tot = d1 + d2 + 1;
      return H.mkQ(2, 'Meyve suyu $' + d1 + '.50, kek ise $' + d2 + '.50\'dır; bu iki ürünü almak için toplam kaç dolar ödenmelidir?',
        tot + ' TL', [(d1 + d2) + ' TL', '$' + (d1 + d2) + '.50', (tot + 1) + ' TL'],
        '50 sent + 50 sent = 1 dolar, dolayısıyla ' + d1 + ' + ' + d2 + ' + 1 = ' + tot + ' dolar!',
        { mode: 'fill', trap: 'İki tane 50 sentin (5 on sentliğin) 1 dolara tamamlanması' });
    },
    function () { // T18 [陷阱] 夠不夠錢？還欠多少元？
      var have = 50, p1 = 28, p2 = 34, need = p1 + p2 - have;
      return H.mkQ(2, 'Yusuf\'un yalnızca 1 adet 50 dolarlık kâğıt parası var; ' + p1 + ' dolarlık bir hikâye kitabı ve ' + p2 + ' dolarlık bir yapım bloku kutusu almak istiyor. Yanındaki para yeterli mi? Kaç dolar eksiği var?',
        'Yeterli değil, eksiği ' + need + ' TL', ['Yeterli, artan ' + need + ' TL', 'Yeterli değil, 22 dolar eksiği var', 'Tam yetiyor'],
        'Toplam tutar = ' + p1 + ' + ' + p2 + ' = ' + (p1 + p2) + ' dolar > 50 dolar, eksiği ' + (p1 + p2) + ' − 50 = ' + need + ' TL.',
        { mode: 'mc', trap: 'Paranın yeterli olup olmadığını belirleme ve farkı bulma' });
    },
    function () { // T19 [高階] 買 3 件相同物品付 100 元找回（列式應用題）
      var p = H.ri(18, 28), tot = p * 3, change = 100 - tot;
      return H.mkQ(3, '(İşlemli problem) Her bir kutu oyun hamuru ' + p + ' dolardır. Ayşe Teyze 3 kutu alıp 1 adet 100 dolarlık kâğıt para öderse, kaç dolar para üstü almalıdır?',
        change + ' TL', [tot + ' TL', (100 - p) + ' TL', (change + 10) + ' TL'],
        '3 kutunun toplam fiyatı = ' + p + ' × 3 = ' + tot + ' dolar; para üstü = 100 - ' + tot + ' = ' + change + ' TL.',
        { mode: 'word', trap: 'Önce çarpma ile toplam fiyatı bulup sonra 100 dolardan para üstünü hesaplama' });
    },
    function () { // T20 [高階] 湊出剛好 80 元的最少紙幣張數
      return H.mkQ(3, '(Düşündürücü soru) Hong Kong\'da hâlen tedavülde olan kâğıt paralarla (10, 20, 50, 100 dolar) tam olarak «80 dolar» oluşturmak için 【en az】 kaç adet kâğıt para gerekir ve bunlar hangileridir?',
        '3 adet (1\'er adet 50, 20 ve 10 dolarlık)',
        ['4 adet (4 adet 20 dolarlık)', '2 adet (50 dolarlık ve 30 dolarlık)', '8 adet (8 adet 10 dolarlık)'],
        '30 dolarlık kâğıt para yoktur! En az 1 adet 50 dolarlık + 1 adet 20 dolarlık + 1 adet 10 dolarlık = 3 adet kâğıt para gerekir.',
        { mode: 'mc', trap: 'En az sayıda kâğıt para ile tutarı oluşturma (30 dolarlık banknot yok)' });
    }
  ];

  // =========================================================================
  // 12. MATH-P2-12-WEIGHT：天平比較與克（g）、公斤（kg）讀磅（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-12-WEIGHT'] = [
    function () { // T01 看天平傾斜判斷哪個較重（附 SVG）
      var leftHeavy = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Yandaki teraziye bakın; elma ve armuttan hangisi «daha ağır»dır?',
        leftHeavy ? 'Elma daha ağırdır' : 'Armut daha ağırdır',
        [leftHeavy ? 'Armut daha ağırdır' : 'Elma daha ağırdır', 'İkisi aynı ağırlıktadır', 'Karşılaştırılamaz'],
        'Terazinin «aşağı inen» kefesi daha ağır, yukarı kalkan kefesi daha hafiftir; bu yüzden ' + (leftHeavy ? 'elma' : 'Armut') + ' daha ağırdır.',
        { mode: 'mc', svg: H.SVG2.balanceCompare('elma', 'Armut', leftHeavy ? -1 : 1) });
    },
    function () { // T02 讀 1000 g 磅秤（每大格 100 g，附 SVG）
      var g = H.pick([200, 300, 400, 600, 700, 800]);
      return H.mkQ(1, 'Yandaki basküle bakın (her 1 büyük aralık 100 g göstermektedir); bu paket bisküvinin ağırlığı kaç gramdır (g)?',
        g + ' g', [(g + 100) + ' g', (g - 100) + ' g', (g / 10) + ' g'],
        'İbre tam olarak ' + g + ' g。',
        { mode: 'fill', svg: H.SVG2.scale1kg(g) });
    },
    function () { // T03 1 公斤 ＝ 1000 克
      return H.mkQ(1, '1 kilogram (kg) kaç grama (g) eşittir?',
        '1 000 gram', ['100 gram', '10 gram', '500 gram'],
        '1 kilogram = 1 000 gram.', { mode: 'fill' });
    },
    function () { // T04 幾公斤化克
      var kg = H.ri(2, 8);
      return H.mkQ(1, kg + ' kilogram kaç grama eşittir?',
        (kg * 1000) + ' gram', [(kg * 100) + ' gram', (kg * 10) + ' gram', (kg + 1000) + ' gram'],
        kg + ' × 1 000 = ' + (kg * 1000) + ' gram.', { mode: 'fill' });
    },
    function () { // T05 選擇合適重量單位（克或公斤）
      var pack = H.pick([
        ['Bir paket cips (yaklaşık 60 birim)', 'Gram (g)', 'Kilogram (kg)', 'Santimetre (cm)', 'Metre (m)'],
        ['Büyük bir karpuz (yaklaşık 4 birim)', 'Kilogram (kg)', 'Gram (g)', 'Santimetre (cm)', 'saat'],
        ['Bir madeni para (yaklaşık 5 birim)', 'Gram (g)', 'Kilogram (kg)', 'Metre (m)', 'Litre (L)'],
        ['Bir ilkokul öğrencisinin ağırlığı (yaklaşık 25 birim)', 'Kilogram (kg)', 'Gram (g)', 'Santimetre (cm)', 'Mililitre (mL)']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' » ifadesinde, parantez içindeki yer için en uygun ağırlık birimi hangisidir?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Hafif nesneler için gram (g), ağır nesneler veya insan ağırlığı için kilogram (kg) kullanılır.', { mode: 'mc' });
    },
    function () { // T06 天平平衡表示一樣重（附 SVG）
      return H.mkQ(1, 'Yandaki şekle bakın; terazinin sol ve sağ kefeleri yatay dengededir. Sol kefede 1 portakal, sağ kefede ise 200 g ağırlık vardır. Bu portakal kaç gramdır?',
        '200 gram', ['100 gram', '400 gram', '0 gram'],
        'Terazinin yatay dengede olması sol ve sağ kefenin aynı ağırlıkta olduğunu gösterir; bu nedenle portakal 200 gramdır.',
        { mode: 'fill', svg: H.SVG2.balanceCompare('1 portakal', '200 g', 0) });
    },
    function () { // T07 半公斤等於 500 克
      return H.mkQ(1, '«Yarım kilogram» kaç grama eşittir?',
        '500 gram', ['50 gram', '5 gram', '250 gram'],
        '1 000 gramın yarısı 500 gramdır.', { mode: 'fill' });
    },
    function () { // T08 兩包食物總重（克）
      var a = H.pick([250, 320, 450]), b = H.pick([180, 240, 350]), tot = a + b;
      return H.mkQ(1, 'Bir paket bisküvi ' + a + ' gram, bir paket yer fıstığı ise ' + b + ' gramdır. İki paket toplam kaç gramdır?',
        tot + ' gram', [Math.abs(a - b) + ' gram', (tot + 100) + ' gram', (tot - 100) + ' gram'],
        a + ' + ' + b + ' = ' + tot + ' gram.', { mode: 'fill' });
    },
    function () { // T09 幾包 250 克（或 500 克）湊成 1 公斤
      var g = H.pick([250, 500]), cnt = 1000 / g;
      return H.mkQ(1, 'Her bir kutu tereyağı ' + g + ' gramdır. Kaç kutu tereyağı toplamda tam 1 kilogram eder?',
        cnt + ' kutu', [(cnt * 2) + ' kutu', (cnt + 1) + ' kutu', '10 kutu'],
        '1 kilogram = 1 000 gram, ' + cnt + ' × ' + g + ' = 1 000 gram.', { mode: 'fill' });
    },
    function () { // T10 1000 克減去用去的克數
      var use = H.pick([350, 450, 620, 740]), rem = 1000 - use;
      return H.mkQ(1, '1 kilogramlık bir paket toz şekerin ' + use + ' gramı kek yapımında kullanıldıktan sonra geriye kaç gram şeker kalır?',
        rem + ' gram', [(use - 100) + ' gram', (rem + 100) + ' gram', (1000 + use) + ' gram'],
        '1 000 − ' + use + ' = ' + rem + ' gram.', { mode: 'fill' });
    },
    function () { // T11 兩件物件重量相差
      var a = H.pick([650, 780, 840]), b = H.pick([320, 410, 490]), diff = a - b;
      return H.mkQ(1, 'Okul çantasındaki hikâye kitabı ' + a + ' gram, çalışma defteri ise ' + b + ' gramdır. Hikâye kitabı çalışma defterinden kaç gram daha ağırdır?',
        diff + ' gram', [(a + b) + ' gram', (diff + 100) + ' gram', (diff - 10) + ' gram'],
        a + ' − ' + b + ' = ' + diff + ' gram.', { mode: 'fill' });
    },
    function () { // T12 比較 1 公斤與 950 克
      return H.mkQ(1, '«1 kilogram» ile «950 gram»ı karşılaştırın; hangisi daha ağırdır ve kaç gram daha ağırdır?',
        '1 kg daha ağırdır, 50 g daha fazladır', ['950 g daha ağırdır, 949 g daha fazladır', 'İkisi aynı ağırlıktadır', '1 kg daha ağırdır, 150 g daha fazladır'],
        '1 kg = 1000 g > 950 g, fark 1000 - 950 = 50 g\'dır.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 讀 1000 g 磅秤的「半格（50 g）」（附 SVG）
      var g = H.pick([250, 350, 550, 750]);
      return H.mkQ(2, 'Şekildeki tartıya bakın (her 1 büyük aralık 100 g, her 1 küçük aralık 50 g\'dır). İbre iki büyük aralığın tam ortasında durduğuna göre bu muz salkımı kaç gramdır?',
        g + ' g', [(g - 50) + ' g', (g + 50) + ' g', (g - 45) + ' g'],
        'Her 1 küçük aralık 50 g\'dır, ibre ' + g + ' g\'yi gösteriyor (dikkat, 5 g değil!).',
        { mode: 'fill', svg: H.SVG2.scale1kg(g), trap: 'Tartıda yarım aralık okuma (100 g\'ın yarısı 50 g\'dır)' });
    },
    function () { // T14 [陷阱] 1 公斤棉花 vs 1 000 克鐵塊（體積大不代表較重！）
      return H.mkQ(2, 'Terazinin bir kefesine «1 kg pamuk», diğer kefesine «1000 g demir parçası» konulursa terazi nasıl durur?',
        'Yatay olarak dengede kalır (ikisi eşit kütlelidir)', ['Demir parçası olan taraf aşağı iner', 'Pamuk olan taraf aşağı iner', 'Pamuk havaya uçar'],
        '1 kg = 1000 g olduğundan ikisinin kütlesi tamamen eşittir; hacim büyüklüğü veya madde türüyle ilgisi yoktur!',
        { mode: 'mc', trap: 'Kütleyi madde türüne veya hacme göre yanlış değerlendirme' });
    },
    function () { // T15 [陷阱] 三物傳遞天平推理（甲比乙重、乙比丙重 → 誰最輕？）
      return H.mkQ(2, 'Meyveler teraziyle tartılıyor: Elma portakaldan ağır, armut da elmadan ağırdır. Hangi meyve [EN HAFİF]tir? (Dikkat, en hafif soruluyor!)',
        'portakal', ['elma', 'Armut', 'Karşılaştırılamaz'],
        'Ağırdan hafife sıralama: Armut > Elma > Portakal; bu nedenle en hafif «portakal»dır (en ağır olan armudu yanlışlıkla seçmeyin!).',
        { mode: 'mc', trap: 'Üç nesnenin sıralı karşılaştırmasında en hafifi tersinden sorma' });
    },
    function () { // T16 [陷阱] 1 個大球 ＝ 3 個小球，天平一對多代換！
      var sm = H.pick([100, 150, 200]), big = sm * 3;
      return H.mkQ(2, 'Şekildeki terazi dengededir: 1 ananasın kütlesi 3 özdeş limonun kütlesine eşittir. Her bir limon ' + sm + ' gram ise 1 ananas kaç gramdır?',
        big + ' gram', [sm + ' gram', (sm * 2) + ' gram', (sm + 3) + ' gram'],
        sm + ' × 3 = ' + big + ' gram.',
        { mode: 'fill', svg: H.SVG2.balanceCompare('1 Ananas', '3 Limon', 0), trap: 'Terazide eş kütle yerine koyma' });
    },
    function () { // T17 [陷阱] 連碗稱重求食物淨重（減空碗重！）
      var tot = H.pick([650, 750, 850]), bowl = 200, net = tot - bowl;
      return H.mkQ(2, 'Bir kâse üzüm, kâse ile birlikte tartıda toplam ' + tot + ' gram geliyor. Boş kâse ' + bowl + ' gram olduğuna göre üzümlerin net kütlesi kaç gramdır?',
        net + ' gram', [(tot + bowl) + ' gram', tot + ' gram', (net - bowl) + ' gram'],
        'Net kütle = ' + tot + ' − ' + bowl + ' = ' + net + ' gram.',
        { mode: 'fill', trap: 'Kâseyle tartımda boş kâseyi çıkarmayı unutma' });
    },
    function () { // T18 [陷阱] 逆向比較（書包甲比乙重 300 g，知甲求乙）
      var a = 900, diff = 300, b = a - diff;
      return H.mkQ(2, 'A torbasındaki meyveler ' + a + ' gramdır ve B torbasından ' + diff + ' gram «daha ağırdır». B torbasındaki meyveler kaç gramdır?',
        b + ' gram', [(a + diff) + ' gram', (b + 100) + ' gram', (a - 100) + ' gram'],
        'A daha ağır olduğuna göre B daha hafiftir, çıkarma işlemi yapılır: ' + a + ' − ' + diff + ' = ' + b + ' gram.',
        { mode: 'fill', trap: 'Ters karşılaştırmada «ağır» görünce çıkarma yapma' });
    },
    function () { // T19 [高階] 磅秤上放 4 個相同蘋果共重 800 g，求每個重幾克（列式應用題）
      var n = 4, each = H.pick([150, 200, 220]), tot = n * each;
      return H.mkQ(3, '(İşlemli problem) ' + n + ' adet eş kütleli portakal tartıya konuluyor ve toplam ' + tot + ' gram geliyor. Her bir portakal kaç gramdır?',
        each + ' gram', [(tot * n) + ' gram', (tot - n) + ' gram', (each + 50) + ' gram'],
        'Bir portakalın kütlesi = ' + tot + ' ÷ ' + n + ' = ' + each + ' gram.',
        { mode: 'word', trap: 'Toplam kütleyi eşit bölerek bir tanesinin kütlesini bulma' });
    },
    function () { // T20 [高階] 雙天平連環代換（1 瓜 ＝ 2 梨，1 梨 ＝ 3 桃 → 1 瓜 ＝ 6 桃！）
      return H.mkQ(3, '(Düşünme sorusu) Terazi şunu gösteriyor: 1 kavun 2 armut ile aynı ağırlıktadır ve 1 armut da 3 şeftali ile aynı ağırlıktadır. Buna göre 1 kavun kaç şeftali ile aynı ağırlıktadır?',
        '6 tane', ['5 tane', '3 tane', '4 tane'],
        '2 armut = 2 × 3 = 6 şeftali; dolayısıyla 1 kavun 6 şeftali ile aynı ağırlıktadır (sakın 2 + 3 = 5 yapmayın!).',
        { mode: 'mc', trap: 'Çift terazi yerine koymada toplama yerine çarpma kullanma' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['tr'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 13. MATH-P2-13-ANGLES：角的大小、直角、銳角與鈍角（20 種題型，附角 SVG！）
  // =========================================================================
  B.P2['MATH-P2-13-ANGLES'] = [
    function () { // T01 辨認直角（附 SVG）
      return H.mkQ(1, 'Şekle bakın, bu nasıl bir açıdır?',
        'Dik açı', ['Dar açı', 'Geniş açı', 'Doğru açı'],
        'İki kenar birbirine diktir (gönyenin dik açısıyla tam olarak örtüşür), bu bir dik açıdır.',
        { mode: 'mc', svg: H.SVG2.angleShow(90, true) });
    },
    function () { // T02 辨認銳角（附 SVG）
      var deg = H.pick([35, 45, 55]);
      return H.mkQ(1, 'Şekle bakın, bu açı dik açıdan küçüktür; bu açıya ne ad verilir?',
        'Dar açı', ['Dik açı', 'Geniş açı', 'Eğri çizgi'],
        'Açıklığı dik açıdan küçük olan açıya «dar açı» denir.',
        { mode: 'mc', svg: H.SVG2.angleShow(deg, false) });
    },
    function () { // T03 辨認鈍角（附 SVG）
      var deg = H.pick([120, 130, 140]);
      return H.mkQ(1, 'Şekle bakın, bu açı dik açıdan büyüktür; bu açıya ne ad verilir?',
        'Geniş açı', ['Dar açı', 'Dik açı', 'Doğru açı'],
        'Açıklığı dik açıdan büyük (ancak doğru hâline gelmemiş) olan açıya «geniş açı» denir.',
        { mode: 'mc', svg: H.SVG2.angleShow(deg, false) });
    },
    function () { // T04 角的組成要素
      return H.mkQ(1, 'Bir «açı» nelerden oluşur?',
        '1 köşe ve 2 düz kenar', ['2 köşe ve 1 düz kenar', '1 köşe ve 2 eğri çizgi', '3 köşe ve 3 düz kenar'],
        'Her açının sivri 1 köşesi ve bu köşeden uzanan 2 düz kenarı vardır.', { mode: 'mc' });
    },
    function () { // T05 銳角、直角、鈍角大小排序（全對才給分）
      return H.mkQ(1, '«Geniş açı, dar açı, dik açı»yı [KÜÇÜKTEN BÜYÜĞE] sıralayın (tamamı doğru olmalıdır):',
        'Dar açı < Dik açı < Geniş açı', ['Dik açı < Dar açı < Geniş açı', 'Geniş açı < Dik açı < Dar açı', 'Dar açı < Geniş açı < Dik açı'],
        'Dar açı dik açıdan küçüktür, geniş açı dik açıdan büyüktür; dolayısıyla Dar açı < Dik açı < Geniş açı.', { mode: 'mc' });
    },
    function () { // T06 鐘面 3 時正（或 9 時正）夾角是直角（附鐘面 SVG）
      var h = H.pick([3, 9]);
      return H.mkQ(1, 'Şekildeki saatte (saat tam ' + h + ' ), akrep ile yelkovan arasında oluşan küçük açı nasıl bir açıdır?',
        'Dik açı', ['Dar açı', 'Geniş açı', 'Açı değildir'],
        'Saat tam 3 ve tam 9 iken akrep ile yelkovan tam olarak birbirine dik olur ve dik açı oluşturur!',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T07 鐘面 2 時正（或 1 時正）夾角是銳角（附 SVG）
      var h = H.pick([1, 2, 10, 11]);
      return H.mkQ(1, 'Şekildeki saatte (saat tam ' + h + ' ), akrep ile yelkovan arasındaki küçük açı nasıl bir açıdır?',
        'Dar açı', ['Dik açı', 'Geniş açı', 'Daire'],
        'Açıklığı saat 3\'teki dik açıdan küçüktür, bu nedenle dar açıdır.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T08 鐘面 4 時正（或 5 時正）夾角是鈍角（附 SVG）
      var h = H.pick([4, 5, 7, 8]);
      return H.mkQ(1, 'Şekildeki saatte (saat tam ' + h + ' ), akrep ile yelkovan arasındaki küçük açı nasıl bir açıdır?',
        'Geniş açı', ['Dar açı', 'Dik açı', 'Açı yoktur'],
        'Açıklığı saat 3\'teki dik açıdan büyüktür, bu nedenle geniş açıdır.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T09 數長方形有多少個直角
      return H.mkQ(1, 'Dikdörtgen şeklindeki bir matematik ders kitabının kapağında toplam kaç tane dik açı vardır?',
        '4 tane', ['2 adet', '3 tane', '1 adet'],
        'Dikdörtgenin dört açısının tamamı dik açıdır.', { mode: 'fill' });
    },
    function () { // T10 數三角尺上有幾個直角、幾個銳角
      return H.mkQ(1, 'Kalem kutumuzdaki dik üçgen gönyenin üç açısı hangi tür açılardır?',
        '1 dik açı ve 2 dar açı', ['3\'ü de dik açı', '1 dik açı, 1 dar açı, 1 geniş açı', '2 dik açı ve 1 dar açı'],
        'Dik üçgen gönyede mutlaka 1 dik açı ve 2 dar açı bulunur.', { mode: 'mc' });
    },
    function () { // T11 檢驗直角的方法
      return H.mkQ(1, 'Yanımızda açıölçer (iletki) yoksa, bir açının «dik açı» olup olmadığını en doğru şekilde nasıl kontrol ederiz?',
        'Gönyenin dik açısını (veya kâğıdın dik köşesini) köşe ve kenarlarla çakıştırarak karşılaştırmak',
        ['Cetvelle iki kenarın uzunluğunu ölçmek', 'Sadece gözle rastgele tahmin etmek', 'Açının kaç gram geldiğini tartmak'],
        'Gönyenin dik açı köşesini ve iki kenarını hizalayıp karşılaştırın; tam olarak örtüşüyorsa dik açıdır.', { mode: 'mc' });
    },
    function () { // T12 剪刀張開越大，角怎樣變化
      return H.mkQ(1, 'Makasın iki ağzını giderek daha fazla açtığımızda, iki ağız arasında oluşan açı nasıl değişir?',
        'Giderek büyür', ['Giderek küçülür', 'Hiç değişmez', 'Eğri çizgiye dönüşür'],
        'Açının büyüklüğü iki kenarın «açıklık derecesine» bağlıdır; ne kadar çok açılırsa açı o kadar büyür!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 角的大小與邊的長短「完全無關」！（頭號小二必考大伏！）
      return H.mkQ(2, 'Bir dar açının iki düz kenarı cetvelle 5 cm daha uzatılırsa, bu açının büyüklüğü nasıl değişir?',
        'Hiç değişmez', ['Büyür', 'Küçülür', 'Dik açı olur'],
        'Açının büyüklüğü yalnızca «kenarlar arasındaki açıklığa» bağlıdır; kenarların ne kadar uzun veya kısa çizildiğiyle hiçbir ilgisi yoktur!',
        { mode: 'mc', trap: 'Kenar uzadıkça açının da büyüdüğünü sanma' });
    },
    function () { // T14 [陷阱] 放大鏡看直角，直角仍是直角！（不會變鈍角！）
      return H.mkQ(2, 'Emir, kitaptaki bir dik açıya «5 kat büyüten büyüteç» ile bakıyor. Büyüteçte gördüğü açı nasıl bir açıdır?',
        'Yine dik açıdır', ['Geniş açı olur', '5 tane dik açı olur', 'Dar açı olur'],
        'Büyüteç yalnızca çizgileri daha kalın ve uzun gösterir, iki kenar arasındaki açıklık açısını değiştirmez; bu nedenle yine dik açıdır!',
        { mode: 'mc', trap: 'Büyüteçle bakınca açının büyüdüğünü sanma' });
    },
    function () { // T15 [陷阱] 黑板的大直角 vs 三角尺的小直角比較
      return H.mkQ(2, '«Sınıftaki büyük yazı tahtasının dik açısı» ile «elimizdeki küçük gönyenin dik açısı» karşılaştırıldığında hangisi daha büyüktür?',
        'İki dik açı da aynı büyüklüktedir', ['Büyük yazı tahtasının dik açısı daha büyüktür', 'Küçük gönyenin dik açısı daha büyüktür', 'Karşılaştırılamaz'],
        'Dünyadaki tüm dik açıların açıklığı tamamen aynıdır, hepsi eşit büyüklüktedir!',
        { mode: 'mc', trap: 'Tüm dik açılar eşit büyüklüktedir' });
    },
    function () { // T16 [陷阱] 紅領巾（等腰鈍角三角形）有幾個銳角、幾個鈍角？
      return H.mkQ(2, 'Bir geniş açılı üçgenin 3 iç açısından en fazla kaç tanesi geniş açı olabilir? Diğerleri nasıl açılardır?',
        'Yalnızca 1 geniş açı, diğer 2\'si dar açıdır', ['2 geniş açısı olabilir', '1 geniş açı, 1 dik açı ve 1 dar açısı vardır', '3\'ü de geniş açıdır'],
        'Bir üçgende en fazla 1 geniş açı (veya 1 dik açı) olabilir, diğer 2 açı mutlaka dar açıdır!',
        { mode: 'mc', trap: 'Bir üçgende en fazla 1 geniş açı bulunur' });
    },
    function () { // T17 [陷阱] 鐘面 3 時 30 分「不是」直角！（是銳角！附 SVG）
      return H.mkQ(2, 'Şekildeki saatte «03.30» gösteriliyor. Akrep ile yelkovan arasındaki açı dik açı mı, dar açı mı, yoksa geniş açı mıdır? (Dikkat, akrep 3\'ü geçmiştir!)',
        'Dar açı', ['Dik açı', 'Geniş açı', 'Doğru açı'],
        'Saat 03.30\'da akrep 3 ile 4\'ün tam ortasına gelmiştir ve 6\'yı gösteren yelkovanla arasında yalnızca 2.5 büyük aralık vardır (dik açı olan 3 büyük aralıktan küçüktür); bu nedenle dar açıdır!',
        { mode: 'mc', svg: H.SVG2.clockFace(3, 30), trap: 'Saat 3 buçuğu yanlışlıkla dik açı sanma (aslında dar açıdır)' });
    },
    function () { // T18 [陷阱] 兩條曲邊圍成的尖口不是角！
      return H.mkQ(2, 'Aşağıdaki şekillerin hangisinde matematiksel anlamda açı «yoktur»?',
        'Daire', ['Kare', 'Üçgen', 'Dikdörtgen'],
        'Açının iki kenarı mutlaka «düz çizgi» olmalıdır; dairede yalnızca eğri çizgi olup düz kenar bulunmadığından açısı yoktur.',
        { mode: 'mc', trap: 'Açının kenarları düz olmalıdır' });
    },
    function () { // T19 [高階] 數組合角（從同一頂點畫出 3 條射線共有 3 個角！）
      return H.mkQ(3, '(Düşünme sorusu) Aynı O köşesinden farklı yönlere doğru 3 ışın çiziliyor (açılmış üç çubuklu bir yelpaze gibi). Şekilde toplam kaç tane açı sayılabilir? (Birleşerek oluşan büyük açıyı da saymayı unutmayın!)',
        '3 tane', ['2 adet', '1 adet', '6 tane'],
        'Soldaki 1 küçük açı + sağdaki 1 küçük açı + ikisinin birleşiminden oluşan 1 büyük açı = 2 + 1 = 3 açı!',
        { mode: 'mc', trap: 'Açı sayarken birleşen büyük açıyı saymayı unutma' });
    },
    function () { // T20 [高階] 長方形紙剪去一個角後剩下多少個直角？（3 個！）
      return H.mkQ(3, '(Düşünme sorusu) Dikdörtgen şeklindeki bir el işi kâğıdının bir köşesi düz bir çizgi boyunca kesilip atılıyor (kesim çizgisi diğer köşelerden geçmiyor). Kalan beşgen kâğıtta kaç tane «dik açı» kalır?',
        '3 dik açı (ayrıca 2 tane de geniş açı oluşur)', ['4 dik açı', '2 dik açı', '5 dik açı'],
        'Başlangıçtaki 4 dik açıdan 1\'i kesilince geriye 3 dik açı kalır, yeni kesilen yerde ise 2 geniş açı oluşur!',
        { mode: 'mc', trap: 'Dikdörtgenin bir köşesi kesilince 3 dik açı kalması' });
    }
  ];

  // =========================================================================
  // 14. MATH-P2-14-PERP：垂直線（20 種題型，附垂直線 SVG！）
  // =========================================================================
  B.P2['MATH-P2-14-PERP'] = [
    function () { // T01 辨認垂直線（附 SVG）
      return H.mkQ(1, 'Şekle bakın, dik açıyla kesişen bu iki doğruya ne denir?',
        'Dik doğrular (birbirine dik)', ['Paralel doğrular', 'Eğri çizgi', 'Eğik doğrular'],
        'İki doğru dik açıyla kesişiyorsa bunlar birbirine dik olan dik doğrulardır.',
        { mode: 'mc', svg: H.SVG2.perpFig('perp') });
    },
    function () { // T02 辨認非垂直的斜交線（附 SVG）
      return H.mkQ(1, 'Şekildeki kesişen iki doğru birbirine dik midir?',
        'Hayır, çünkü kesişerek oluşturdukları açı dik açı değildir', ['Evet, kesişmeleri dik olmaları için yeterlidir', 'Evet, çünkü ikisi de doğrudur', 'Belirlenemez'],
        'Kesişimlerinde dik açı değil, dar ve geniş açılar oluştuğundan dik doğru değillerdir!',
        { mode: 'mc', svg: H.SVG2.perpFig('slanted') });
    },
    function () { // T03 生活中的垂直線實例
      var good = H.pick(['Matematik ders kitabının komşu iki düz kenarı', 'Yazı tahtasının komşu yatay ve dikey kenarları', 'Haç şeklindeki yatay ve dikey tahtanın kesiştiği yer', 'Kare şeklindeki yer karosunun komşu iki kenarı']);
      return H.mkQ(1, 'Aşağıdakilerden hangisi «birbirine dik doğrulara» en uygun örnektir?',
        good, ['Düz bir tren yolunun paralel iki rayı', '«V» harfinin iki kenarı', 'Eğik duran kaydırağın iki yanındaki korkuluklar'],
        good + ' dik açıyla kesişir ve bir dik doğru çifti oluşturur.', { mode: 'mc' });
    },
    function () { // T04 長方形有多少對互相垂直的相鄰邊
      return H.mkQ(1, 'Bir dikdörtgende toplam kaç çift birbirine dik komşu kenar (yani kaç tane dik açı köşesi) vardır?',
        '4 çift', ['2 çift', '1 çift', '8 çift'],
        'Dikdörtgenin 4 dik açısı vardır; her dik açı birbirine dik 1 çift komşu kenara karşılık gelir, toplam 4 çifttir.', { mode: 'fill' });
    },
    function () { // T05 辨認大寫字母中的垂直線
      var good = H.pick(['L', 'T', 'H', 'E', 'F']);
      return H.mkQ(1, 'Standart büyük matbaa harflerinden hangisi «birbirine dik doğru parçaları» içerir?',
        good, ['V', 'W', 'Z'],
        'Büyük ' + good + ' harfinin yatay ve dikey çizgileri birbirine dik açıyla kesişir; V, W ve Z harflerinin tamamı eğik kesişen dar açılardır.', { mode: 'mc' });
    },
    function () { // T06 漢字中的垂直線
      var good = H.pick(['Onluk', '工', '土', '王', '田']);
      return H.mkQ(1, 'Aşağıdaki Çince karakterlerden (standart baskı tipine göre) hangisi birbirine dik çizgiler içerir?',
        good, ['kişi', '八', '入'],
        '"' + good + ' » karakterinin yatay ve dikey çizgileri dik açıyla kesişir ve birbirine diktir.', { mode: 'mc' });
    },
    function () { // T07 畫垂直線的工具
      return H.mkQ(1, 'Bir noktadan bir doğruya doğru ve kesin bir dik doğru çizmek için en uygun araç hangisidir?',
        'Dik açılı gönye', ['Pergel', 'Silgi', 'Pamuk ip'],
        'Gönyenin bir dik kenarını verilen doğruya dayayıp diğer dik kenarı boyunca çizgi çekerek dik doğru çizebilirsiniz.', { mode: 'mc' });
    },
    function () { // T08 直角記號的畫法
      return H.mkQ(1, 'Matematik şekillerinde iki dik doğrunun kesiştiği yere birbirine dik olduklarını göstermek için genellikle hangi sembolü çizeriz?',
        'Küçük bir kare işareti (dik açı sembolü)', ['Bir daire', 'Dalgalı bir çizgi', 'Bir yıldız işareti'],
        'Kesişme köşesine küçük kare dik açı sembolü çizilmesi, iki doğrunun dik açıyla birbirine dik olduğunu gösterir.', { mode: 'mc' });
    },
    function () { // T09 兩條垂直線相交形成幾個直角（十字形）
      return H.mkQ(1, 'İki doğru «+» (artı) işareti gibi birbirine dik olarak kesiştiğinde, kesişme noktasının etrafında toplam kaç tane dik açı oluşur?',
        '4 tane', ['1 adet', '2 adet', '3 tane'],
        'Artı şeklinde kesişmede oluşan dört açının tamamı dik açıdır, toplam 4 tanedir!', { mode: 'fill' });
    },
    function () { // T10 T 字形垂直線形成幾個直角
      return H.mkQ(1, '«T» harfinin yatay ve dikey çizgisi birbirine diktir; kesiştikleri yerde toplam kaç tane dik açı vardır?',
        '2 adet', ['1 adet', '4 tane', '0 tane'],
        '«T» harfinin kesişme noktasının sağında ve solunda 1\'er dik açı vardır, toplam 2 dik açıdır.', { mode: 'fill' });
    },
    function () { // T11 L 字形垂直線形成幾個直角
      return H.mkQ(1, '«L» harfinin dikey ve alt yatay çizgisi birbirine diktir; köşesinde toplam kaç tane dik açı vardır?',
        '1 adet', ['2 adet', '4 tane', '0 tane'],
        '«L» harfinin yalnızca iç kısmında 1 tane dik açı vardır.', { mode: 'fill' });
    },
    function () { // T12 等邊三角形有沒有垂直線
      return H.mkQ(1, 'Bir «eşkenar üçgenin» üç kenarı arasında birbirine dik kenarlar var mıdır?',
        'Yoktur (çünkü üç açısı da dar açıdır)', ['1 çift vardır', '2 çift vardır', '3 çift vardır'],
        'Eşkenar üçgende dik açı yoktur, bu nedenle birbirine dik hiçbir kenarı yoktur.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 斜著擺放的兩條直線也可以互相垂直！（頭號小二必考大伏！附 SVG）
      return H.mkQ(2, 'Şekle bakın; eğik duran bu iki doğru bir dik açıyla kesişiyor. Bunlar «dik doğrular» mıdır?',
        'Evet, dik açıyla kesiştikleri sürece dik doğrulardır; birinin yatay diğerinin dikey olması gerekmez',
        ['Hayır, dik doğrulardan biri mutlaka yatay diğeri dikey yukarı doğru olmalıdır', 'Hayır, çünkü çizgiler eğiktir', 'Sadece dar açılı doğrular sayılır'],
        '«Birbirine dik» demek iki doğru arasındaki açının dik açı (90°) olması demektir; tüm şekil döndürülüp eğik dursa bile doğrular yine birbirine diktir!',
        { mode: 'mc', svg: H.SVG2.perpFig('tiltedPerp'), trap: 'Eğik duran dik doğruların dik değilmiş gibi yanlış değerlendirilmesi' });
    },
    function () { // T14 [陷阱] 兩條線目前沒碰到，延長後垂直相交也是垂直線概念
      return H.mkQ(2, 'Bir kare iki köşegeniyle çapraz olarak dört parçaya ayrılıyor. Karenin «iki köşegeni» arasında nasıl bir ilişki vardır?',
        'Birbirine diktir (4 dik açı oluşturarak kesişir)', ['Birbirine paraleldir', 'Kesişmezler', 'Geniş açıyla kesişirler'],
        'Karenin iki köşegeni merkezde birbirine dik olarak kesişir!',
        { mode: 'mc', trap: 'Karenin köşegenleri birbirine diktir' });
    },
    function () { // T15 [陷阱] 點到直線的最短距離是「垂直線段」！（過馬路走直線）
      return H.mkQ(2, 'Zeynep düz yüzme havuzu kenarının 3 metre dışında duruyor. Havuz kenarına «en kısa yoldan» ulaşmak için hangi yolu izlemelidir?',
        'Havuz kenarına dik olan doğru boyunca yürümeli', ['Çapraz olarak sola doğru yürümeli', 'Çapraz olarak sağa doğru yürümeli', 'Kıvrımlı bir yoldan yürümeli'],
        'Bir noktadan bir doğruya çizilen tüm doğru parçaları arasında «dik doğru parçası en kısa olanıdır»!',
        { mode: 'mc', trap: 'Bir noktadan bir doğruya en kısa uzaklık dik doğru parçasıdır' });
    },
    function () { // T16 [陷阱] 字母「H」裏共有多少個直角（4 個！）
      return H.mkQ(2, 'Standart büyük «H» harfinde, ortadaki yatay çizgi sağdaki ve soldaki iki dikey çizgiye diktir; toplam kaç tane dik açı oluşur?',
        '4 tane', ['2 adet', '1 adet', '8 tane'],
        'Sol kesişme noktasının üstünde ve altında 1\'er dik açı (2 tane), sağ kesişme noktasının üstünde ve altında 1\'er dik açı (2 tane) vardır; toplam 4 dik açıdır!',
        { mode: 'fill', trap: 'H harfindeki dik açıları sayarken alt ve üst tarafları atlama eğilimi' });
    },
    function () { // T17 [陷阱] 過直線外一點能畫多少條垂直線？（只能畫 1 條！）
      return H.mkQ(2, 'Bir doğrunun dışındaki bir P noktasından bu doğruya en fazla kaç tane dik doğru çizilebilir?',
        'Yalnızca 1 tane çizilebilir', ['2 tane çizilebilir', 'Sonsuz sayıda çizilebilir', 'Hiç çizilemez'],
        'Bir doğrunun dışındaki bir noktadan geçen ve verilen doğruya dik olan yalnızca 1 tane doğru vardır!',
        { mode: 'mc', trap: 'Doğru dışındaki bir noktadan yalnızca 1 dik doğru çizilebilir' });
    },
    function () { // T18 [陷阱] 垂直是「互相」的（不能只說一條線是垂直線）
      return H.mkQ(2, 'A doğrusu ile B doğrusu dik açıyla kesişmektedir. Aşağıdaki ifadelerden hangisi en doğrudur?',
        'A doğrusu B doğrusuna diktir, B doğrusu da A doğrusuna diktir (ikisi birbirine diktir)',
        ['Yalnızca A doğrusu dik doğrudur, B doğrusu değildir', 'Yalnızca yatay olan çizgiye dik doğru denir', 'İki doğru birbirine paraleldir'],
        'Diklik iki doğru arasındaki «karşılıklı» bir ilişkidir; tek başına bir doğrunun dik olduğu söylenemez.',
        { mode: 'mc', trap: 'Diklik ilişkisi karşılıklı (simetrik) bir özelliktir' });
    },
    function () { // T19 [高階] 漢字「田」字格共有多少個小直角？（思考題）
      return H.mkQ(3, '(Düşünme Sorusu) Cetvelle 4 küçük kareden oluşan 2×2\'lik «田» şekli çiziliyor. Bu 4 küçük karenin içinde toplam kaç tane 90°\'lik dik açı vardır? (Her küçük karenin 4 köşesi vardır)',
        '16 tane', ['4 tane', '8 tane', '12 tane'],
        'Her küçük karenin içinde 4 dik açı vardır; 4 × 4 = 16 dik açı!',
        { mode: 'fill', trap: '2×2 kare ızgarada 4×4 = 16 iç dik açı' });
    },
    function () { // T20 [高階] 兩條垂直線與第三條線構成直角三角形
      return H.mkQ(3, '(Düşünme Sorusu) Kâğıda önce B noktasında kesişen ve birbirine dik olan AB ve BC doğru parçalarını çizin, ardından A ve C noktalarını düz bir çizgiyle birleştirin. Nasıl bir şekil oluşur?',
        'Dik üçgen', ['Kare', 'Dikdörtgen', 'Eşkenar üçgen'],
        'Üç düz kenar bir üçgen oluşturur ve B açısı dik açı olduğu için kesinlikle bir dik üçgen oluşur!',
        { mode: 'mc', trap: 'Dik iki doğru parçasının uçları birleştirildiğinde mutlaka dik üçgen oluşur' });
    }
  ];

  // =========================================================================
  // 15. MATH-P2-15-QUADS：正方形與長方形的邊角特性（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-15-QUADS'] = [
    function () { // T01 正方形的核心特性
      return H.mkQ(1, '«Kare» ile ilgili aşağıdaki ifadelerden hangisi tamamen doğrudur?',
        'Dört kenarının uzunluğu da birbirine eşittir ve dört açısı da dik açıdır',
        ['Yalnızca iki karşılıklı kenarı eşittir, dört açısı da dik açıdır', 'Dört kenarı eşittir ama dik açısı yoktur', 'Yalnızca üç açısı dik açıdır'],
        'Kare aynı anda iki koşulu da sağlar: 4 kenarı da eşittir + 4 açısı da dik açıdır.', { mode: 'mc' });
    },
    function () { // T02 長方形的核心特性
      return H.mkQ(1, '«Dikdörtgen» ile ilgili aşağıdaki ifadelerden hangisi «doğrudur»?',
        'Karşılıklı kenarlarının uzunlukları eşittir ve dört açısı da dik açıdır',
        ['Dört kenarı mutlaka birbirine eşittir', 'Yalnızca iki açısı dik açıdır', 'Birbirine paralel kenarı yoktur'],
        'Dikdörtgenin karşılıklı iki kenar çifti ayrı ayrı eşittir ve dört açısı da dik açıdır.', { mode: 'mc' });
    },
    function () { // T03 已知正方形一邊求另外三邊
      var s = H.ri(5, 16);
      return H.mkQ(1, 'Bir karenin bir kenar uzunluğu ' + s + ' cm ise diğer üç kenarının her biri kaç cm\'dir?',
        'Her biri ' + s + ' cm', ['Her biri ' + (s * 2) + ' cm', 'Bilinemez', 'Sırasıyla ' + s + ', ' + (s + 2) + ', ' + (s + 2) + ' cm'],
        'Karenin dört kenarının uzunluğu da eşittir, bu nedenle her biri ' + s + ' cm。', { mode: 'mc' });
    },
    function () { // T04 已知長方形長與闊求另外兩邊
      var L = H.ri(9, 18), W = H.ri(4, 8);
      return H.mkQ(1, 'Bir dikdörtgenin üst kenarı ' + L + ' cm, sol kenarı ' + W + ' cm\'dir. Alt kenarı ve sağ kenarı sırasıyla kaç cm\'dir?',
        'Alt kenar ' + L + ' cm, sağ kenar ' + W + ' cm',
        ['Alt kenar ' + W + ' cm, sağ kenar ' + L + ' cm', 'İkisi de ' + L + ' cm', 'İkisi de ' + W + ' cm'],
        'Dikdörtgenin karşılıklı kenarları eşittir: alt kenar = üst kenar = ' + L + ' cm, sağ kenar = sol kenar = ' + W + ' cm。', { mode: 'mc' });
    },
    function () { // T05 正方形與長方形的相同點
      return H.mkQ(1, 'Kare ve dikdörtgenin «ortak özelliği» nedir?',
        'İkisinin de 4 düz kenarı vardır, karşılıklı kenarları eşittir ve 4 açısı da dik açıdır',
        ['4 kenarı da mutlaka eşittir', 'İkisinin de yalnızca 2 dik açısı vardır', 'İkisi de dörtgen değildir'],
        'Her ikisi de dörtgendir, 4 dik açısı vardır, karşılıklı kenarları eşit ve paraleldir.', { mode: 'mc' });
    },
    function () { // T06 選飲管砌長方形
      return H.mkQ(1, '4 pipet kullanarak bir «dikdörtgen» oluşturmak için hangi pipet grubu seçilmelidir?',
        '5 cm, 5 cm, 8 cm, 8 cm', ['5 cm, 6 cm, 7 cm, 8 cm', '4 cm, 4 cm, 4 cm, 7 cm', '3 cm, 5 cm, 8 cm, 8 cm'],
        'Dikdörtgenin karşılıklı kenarları eşit olduğu için iki çift eşit uzunlukta pipet olmalıdır (5, 5 ve 8, 8).', { mode: 'mc' });
    },
    function () { // T07 選飲管砌正方形
      return H.mkQ(1, '4 pipetle bir kare oluşturmak için bu 4 pipetin uzunlukları nasıl olmalıdır?',
        '4 pipetin uzunluğu da tamamen eşit olmalı', ['2 uzun, 2 kısa olmalı', '3\'ü eşit, 1\'i farklı olmalı', '4\'ünün uzunluğu da tamamen farklı olmalı'],
        'Karenin dört kenarı tamamen eşit uzunlukta olmalıdır.', { mode: 'mc' });
    },
    function () { // T08 正方形四邊總長（周界概念預熱）
      var s = H.ri(4, 9);
      return H.mkQ(1, 'Bir kenar uzunluğu ' + s + ' cm olan kareyi telle çevrelemek için toplam kaç cm tel gerekir?',
        (s * 4) + ' cm', [(s * 2) + ' cm', (s + 4) + ' cm', (s * 3) + ' cm'],
        'Dört kenar eşittir: ' + s + ' × 4 = ' + (s * 4) + ' cm。', { mode: 'fill' });
    },
    function () { // T09 長方形四邊總長
      var L = H.ri(7, 12), W = H.ri(3, 6), tot = L + L + W + W;
      return H.mkQ(1, 'Bir dikdörtgen kartın uzunluğu ' + L + ' cm, genişliği ' + W + ' cm\'dir. Dört kenarının toplam uzunluğu kaç cm\'dir?',
        tot + ' cm', [(L + W) + ' cm', (L * W) + ' cm', (2 * L + W) + ' cm'],
        L + ' + ' + W + ' + ' + L + ' + ' + W + ' = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T10 釘板圍正方形（每邊格數相同）
      var g = H.ri(3, 6);
      return H.mkQ(1, 'Kareli geometri tahtasında bir kare oluştururken üst kenar ' + g + ' birim yer kaplıyorsa sol kenar kaç birim kaplamalıdır?',
        g + ' birim', [(g * 2) + ' birim', (g - 1) + ' birim', (g + 1) + ' birim'],
        'Karenin dört kenarı eşit uzunluktadır, bu yüzden her kenar ' + g + ' birim yer kaplar.', { mode: 'fill' });
    },
    function () { // T11 四邊形基本邊與頂點數
      return H.mkQ(1, 'Tüm dörtgenlerin mutlaka kaç düz kenarı ve kaç köşesi vardır?',
        '4 düz kenar, 4 köşe', ['3 düz kenar, 3 köşe', '4 düz kenar, 2 köşe', '5 düz kenar, 5 köşe'],
        'Dörtgenlerin adından da anlaşılacağı gibi 4 düz kenarı ve 4 açısı (köşesi) vardır.', { mode: 'mc' });
    },
    function () { // T12 兩個相同正方形並排拼成甚麼圖形
      return H.mkQ(1, 'Tamamen aynı büyüklükteki iki kare yan yana birleştirilirse nasıl bir şekil oluşur?',
        'Dikdörtgen', ['Kare', 'Üçgen', 'Daire'],
        'Yan yana getirildiklerinde uzunluk 2 katına çıkar, genişlik değişmez ve dört köşe yine dik açı kalır; bu yüzden bir dikdörtgen oluşur!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 香港集合包含定義：正方形是特殊的長方形！（核心必考！）
      return H.mkQ(2, 'Hong Kong ilkokul matematik dörtgen sınıflandırmasına göre aşağıdaki ifadelerden hangisi «doğrudur»?',
        'Kare özel bir dikdörtgendir (kare, dikdörtgen grubuna girer)',
        ['Kare, dikdörtgen grubuna girmez', 'Tüm dikdörtgenler karedir', 'Dikdörtgen bir dörtgen değildir'],
        'Dikdörtgenin tanımı "dört açısı da dik açı, karşılıklı kenarları eşit" şeklindedir. Kare bu koşulu tamamen sağladığı için özel bir dikdörtgendir!',
        { mode: 'mc', trap: 'HK küme kapsama tanımı: Kare bir dikdörtgendir' });
    },
    function () { // T14 [陷阱] 旋轉 45° 斜放的正方形「仍然是正方形」（不是變了菱形就不是正方形！）
      return H.mkQ(2, 'Kare şeklindeki bir kâğıt 45° döndürülüp sivri köşesi yukarı gelecek şekilde (elmas gibi) konursa, hâlâ kare midir?',
        'Hâlâ karedir (şekil döndürülünce biçimi değişmez)',
        ['Hayır, üçgene dönüşmüştür', 'Hayır, kare düz durmalıdır', 'Dik açısı olmayan bir şekle dönüşür'],
        'Döndürme kenar uzunluklarını ve dik açıları değiştirmez! Hâlâ dört kenarı eşit ve dört açısı dik açıdır, yani yine karedir!',
        { mode: 'mc', trap: '45° döndürülen kare yine karedir' });
    },
    function () { // T15 [陷阱] 從長方形紙剪出「最大」正方形，邊長等於長方形的「闊」！
      var L = H.ri(11, 18), W = H.ri(6, 10);
      return H.mkQ(2, 'Uzunluğu ' + L + ' cm, genişliği ' + W + ' cm olan dikdörtgen kâğıttan kesilebilecek "en büyük kare"nin bir kenar uzunluğu kaç cm\'dir?',
        W + ' cm', [L + ' cm', (L - W) + ' cm', Math.round((L + W) / 2) + ' cm'],
        'Karenin dört kenarı da eşittir, bu yüzden kenar uzunluğu en fazla kısa kenar olan "en" kadar olabilir: ' + W + ' cm (eğer ' + L + ' cm alınırsa kâğıdın eni yetmez!).',
        { mode: 'fill', trap: 'Dikdörtgenden kesilen en büyük karenin kenarı kısa kenar alınır' });
    },
    function () { // T16 [陷阱] 承上：剪去最大正方形後，餘下的長方形長與闊是多少？
      var L = 14, W = 9; // 餘下 9 cm × 5 cm！
      return H.mkQ(2, 'Uzunluğu ' + L + ' cm, genişliği ' + W + ' cm olan dikdörtgen kâğıttan en büyük kare (kenar uzunluğu ' + W + ' cm) kesilip çıkarıldığında, kalan küçük dikdörtgenin uzun ve kısa kenarı kaçar cm olur?',
        W + ' cm ve ' + (L - W) + ' cm',
        [L + ' cm ve ' + (L - W) + ' cm', (L - W) + ' cm ve ' + (L - W) + ' cm', W + ' cm ve ' + W + ' cm'],
        'İlk uzunluk ' + L + ' cm\'den ' + W + ' cm çıkarılınca kalan ' + (L - W) + ' cm olur, diğer kenar yine ' + W + ' cm!',
        { mode: 'mc', trap: 'En büyük kare kesildikten sonra kalan dikdörtgenin ölçüleri' });
    },
    function () { // T17 [陷阱] 最少用多少個相同的正方形才能拼成一個「更大」的正方形？（4 個，不是 2 個！）
      return H.mkQ(2, 'Üst üste gelmeden "daha büyük bir kare" oluşturmak için aynı büyüklükte en az kaç küçük kare karton gerekir?',
        '4 adet (2 × 2)', ['2 adet', '3 adet', '6 adet'],
        '2 adet ile dikdörtgen, 3 adet ile L şekli veya şerit oluşur; daha büyük bir kare oluşturmak için en az 2 × 2 = 4 adet gerekir!',
        { mode: 'mc', trap: 'Büyük kare oluşturmak için en az 4 parça gerekir (2 değil)' });
    },
    function () { // T18 [陷阱] 已知四邊總長求正方形邊長
      var s = H.ri(6, 12), tot = s * 4;
      return H.mkQ(2, 'Uzunluğu ' + tot + ' santimetre olan bir ip tam olarak bir kare oluşturacak şekilde bükülüyor. Bu karenin bir kenar uzunluğu kaç santimetredir?',
        s + ' santimetre', [(tot / 2) + ' santimetre', (tot - 4) + ' santimetre', (s + 2) + ' santimetre'],
        'Karenin dört kenarı eşittir: ' + tot + ' ÷ 4 = ' + s + ' santimetredir.',
        { mode: 'fill', trap: 'Çevreden karenin bir kenar uzunluğunu bulma' });
    },
    function () { // T19 [高階] 數「田」字格內共有多少個正方形（4 小 ＋ 1 大 ＝ 5 個！）
      return H.mkQ(3, '(Düşünme Sorusu) Eşit büyüklükte 4 küçük kare yan yana ve alt alta birleştirilerek 2 × 2\'lik bir şekil oluşturuluyor. Bu şekilde toplam kaç kare sayılabilir? (Dıştaki büyük kareyi unutmayın!)',
        '5 tane', ['4 tane', '6 tane', '8 tane'],
        '4 küçük kare + 1 dıştaki büyük kare = 5 kare!',
        { mode: 'fill', trap: 'Birleşik şekilde dıştaki büyük kareyi saymayı unutma' });
    },
    function () { // T20 [高階] 數 3 格並排長條中共有多少個長方形（3＋2＋1 ＝ 6 個！）
      return H.mkQ(3, '(Düşünme Sorusu) 3 küçük dikdörtgen yatay olarak yan yana birleştirilerek tek bir uzun şerit oluşturuluyor (birbirine bağlı üç tren vagonu gibi). Şekilde irili ufaklı toplam kaç dikdörtgen sayılabilir?',
        '6 tane', ['3 tane', '4 tane', '5 tane'],
        'Tekli 3 adet + ikili birleşik 2 adet + üçlü birleşik büyük dikdörtgen 1 adet = 3 + 2 + 1 = 6 dikdörtgen!',
        { mode: 'fill', trap: 'Dikdörtgenleri sayarken ikili ve üçlü birleşimleri unutma' });
    }
  ];

  // =========================================================================
  // 16. MATH-P2-16-COMPASS：四個主要方向（東、南、西、北，20 種題型）
  // =========================================================================
  function genMap2() {
    var ps = H.pickN(['Okul', 'Park', 'Alışveriş Merkezi', 'Yüzme Havuzu', 'Kütüphane', 'İstasyon', 'Postane', 'Çardak'], 5);
    return { N: ps[0], S: ps[1], E: ps[2], W: ps[3], C: ps[4], svg: H.SVG2.compass4(ps[0], ps[1], ps[2], ps[3], ps[4]) };
  }

  B.P2['MATH-P2-16-COMPASS'] = [
    function () { // T01 看十字地圖讀北方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Şekle göre "' + m.N + ' », « ' + m.C + '" konumunun hangi yönündedir?',
        'Kuzey', ['Güney', 'Doğu', 'Batı'],
        'Yön oku yukarının kuzey olduğunu gösteriyor, ' + m.N + ' Günlerden ' + m.C + ' konumunun yukarısında, yani kuzeyindedir.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 看十字地圖讀南方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Şekle göre "' + m.S + ' », « ' + m.C + '" konumunun hangi yönündedir?',
        'Güney', ['Kuzey', 'Doğu', 'Batı'],
        'Yukarısı kuzey, aşağısı güneydir; ' + m.S + ' Günlerden ' + m.C + ' konumunun aşağısında, yani güneyindedir.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 看十字地圖讀東方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Şekle göre "' + m.E + ' », « ' + m.C + '" konumunun hangi yönündedir?',
        'Doğu', ['Batı', 'Kuzey', 'Güney'],
        'Solu batı, sağı doğudur; ' + m.E + ' Günlerden ' + m.C + ' konumunun sağında, yani doğusundadır.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T04 看十字地圖讀西方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Şekle göre "' + m.W + ' », « ' + m.C + '" konumunun hangi yönündedir?',
        'Batı', ['Doğu', 'Kuzey', 'Güney'],
        'Solu batı, sağı doğudur; ' + m.W + ' Günlerden ' + m.C + ' konumunun solunda, yani batısındadır.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T05 給方向找地點（附 SVG）
      var m = genMap2();
      var pack = H.pick([['Kuzey', m.N], ['Güney', m.S], ['Doğu', m.E], ['Batı', m.W]]);
      var bads = [m.N, m.S, m.E, m.W].filter(function (x) { return x !== pack[1]; });
      return H.mkQ(1, 'Şekle göre, "' + m.C + '"【' + pack[0] + '] bulunan yer neresidir?',
        pack[1], bads,
        'Konum: ' + m.C + ' noktasından yön: ' + pack[0] + ' — bakıldığında görülen yer tam olarak: ' + pack[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T06 太陽升起與落下方向
      return H.mkQ(1, 'Güneş her sabah hangi yönden doğar, akşam hangi yönden batar?',
        'Doğudan doğar, batıdan batar', ['Batıdan doğar, doğudan batar', 'Kuzeyden doğar, güneyden batar', 'Güneyden doğar, kuzeyden batar'],
        'Güneş doğudan doğar, batıdan batar.', { mode: 'mc' });
    },
    function () { // T07 東與西相對、南與北相對
      var pack = H.pick([['Doğu', 'Batı'], ['Batı', 'Doğu'], ['Kuzey', 'Güney'], ['Güney', 'Kuzey']]);
      return H.mkQ(1, '"' + pack[0] + '" yönünün tam zıttı olan yön hangisidir?',
        pack[1], [pack[0], pack[0] === 'Doğu' || pack[0] === 'Batı' ? 'Kuzey' : 'Doğu', pack[0] === 'Doğu' || pack[0] === 'Batı' ? 'Güney' : 'Batı'],
        'Doğu ile batı zıttır, güney ile kuzey zıttır.', { mode: 'mc' });
    },
    function () { // T08 面向北方時的左右前後
      return H.mkQ(1, 'Yüzün "Kuzey"e dönük durduğunda arkan, solun ve sağın sırasıyla hangi üç yöndür?',
        'Arka güney, sol batı, sağ doğu',
        ['Arka güney, sol doğu, sağ batı', 'Arka doğu, sol batı, sağ güney', 'Arka batı, sol güney, sağ doğu'],
        'Kuzeye dönükken: ön kuzey, arka güney, sol batı, sağ doğudur.', { mode: 'mc' });
    },
    function () { // T09 面向東方時的左右前後
      return H.mkQ(1, 'Emir sabah yeni doğan güneşe (doğuya) dönük duruyor. Arkası hangi yöndür?',
        'Batı', ['Doğu', 'Kuzey', 'Güney'],
        'Doğuya dönükse arkası mutlaka tam zıttı olan batıdır.', { mode: 'mc' });
    },
    function () { // T10 順時針四方向順序
      return H.mkQ(1, 'Pusulada "Kuzey"den başlayarak "saat yönünde" sırasıyla hangi yönlerden geçilir?',
        'Kuzey → Doğu → Güney → Batı', ['Kuzey → Batı → Güney → Doğu', 'Kuzey → Güney → Doğu → Batı', 'Doğu → Kuzey → Batı → Güney'],
        'Saat yönü sırasını akılda tutmak için: "Kuzey, Doğu, Güney, Batı".', { mode: 'mc' });
    },
    function () { // T11 辨別指南針工具用途
      return H.mkQ(1, 'Doğa yürüyüşünde kaybolduğumuzda doğu, güney, batı ve kuzey yönlerini ayırt etmemize hangi araç yardımcı olur?',
        'Pusula', ['Cetvel', 'Baskül', 'Ölçü kabı'],
        'Pusula, Dünya\'nın manyetik alanından yararlanarak kuzey-güney yönünü gösterir.', { mode: 'mc' });
    },
    function () { // T12 由南走到北（經過中心，附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Şekle göre Zeynep "' + m.S + '" noktasından yola çıkıp "' + m.C + '" üzerinden "' + m.N + '" noktasına yürüdü. Zeynep hep hangi yöne doğru yürüdü?',
        'Kuzey', ['Güney', 'Doğu', 'Batı'],
        'Aşağıdan dümdüz yukarı doğru gidiyor, yön kuzeydir.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 參考點互換：「A 在 B 的東方 → B 在 A 的哪一方？」
      var pl = H.pickTwo(H.PLACES);
      return H.mkQ(2, pl[0] + ' Günlerden ' + pl[1] + ' konumunun doğusundadır. Buna göre ' + pl[1] + ' Günlerden ' + pl[0] + ' konumunun hangi yönündedir?',
        'Batı', ['Doğu', 'Kuzey', 'Güney'],
        'Bakış konumları yer değiştirdiğinde yön mutlaka tersine döner: ' + pl[1] + ' Günlerden ' + pl[0] + ' konumunun batısındadır!',
        { mode: 'mc', trap: 'Referans noktası değişince yön tersine döner' });
    },
    function () { // T14 [陷阱] 面向「南方」時，左面是東方、右面是西方！（勿套用左西右東！）
      return H.mkQ(2, 'Elif yüzü "Güney"e dönük duruyor. [Sağ tarafı] hangi yöndür? (Sağ tarafı doğu diye ezberleyip yanılmayın!)',
        'Batı', ['Doğu', 'Kuzey', 'Güney'],
        'Güneye dönüldüğünde vücut yarım tur dönmüş olur; sol taraf doğu, sağ taraf batı olur!',
        { mode: 'mc', trap: 'Güneye dönünce sağ ve sol yönler tersine döner' });
    },
    function () { // T15 [陷阱] 面向「西方」時，右面是北方！
      return H.mkQ(2, 'Akşamüstü Yusuf batan güneşe (batıya) dönük duruyor. [Sağ tarafı] hangi yöndür?',
        'Kuzey', ['Güney', 'Doğu', 'Batı'],
        'Batıya dönükken saat yönünde Batı → Kuzey olur, sağ taraf tam olarak kuzeydir!',
        { mode: 'mc', trap: 'Batıya dönükken sağ taraf kuzeydir' });
    },
    function () { // T16 [陷阱] 非中心參考點問答（「中心在東邊建築的哪一方」，附 SVG）
      var m = genMap2();
      return H.mkQ(2, 'Şekle göre "' + m.C + ' », « ' + m.E + '" konumunun hangi yönündedir? (Merkez olarak "' + m.E + '" noktasını almaya dikkat edin!)',
        'Batı', ['Doğu', 'Kuzey', 'Güney'],
        'Konum: ' + m.E + ' noktasından bakınca ' + m.C + ' sol tarafta, yani batıdadır!',
        { mode: 'mc', svg: m.svg, trap: 'Merkez nokta şeklin ortası değildir' });
    },
    function () { // T17 [陷阱] 兩步路線（先向西、再向南，附 SVG）
      var m = genMap2();
      return H.mkQ(2, 'Şekle göre Emir "' + m.E + '" noktasından önce "' + m.C + '" noktasına, sonra "' + m.S + '" noktasına yürüdü. Sırasıyla hangi iki yöne doğru yürüdü?',
        'Önce batıya, sonra güneye', ['Önce doğuya, sonra güneye', 'Önce batıya, sonra kuzeye', 'Önce güneye, sonra batıya'],
        m.E + ' → ' + m.C + ' sola (batıya), ' + m.C + ' → ' + m.S + ' aşağıya (güneye) doğrudur.',
        { mode: 'mc', svg: m.svg, trap: 'Ardışık iki adımlı yön bulma' });
    },
    function () { // T18 [陷阱] 吹「北風」是從北方吹向南方！
      return H.mkQ(2, 'Kışın "kuzey rüzgârı" (kuzeyden esen rüzgâr) estiğinde, okul bahçesindeki bayrak hangi yöne doğru dalgalanır?',
        'Güney', ['Kuzey', 'Doğu', 'Batı'],
        'Kuzey rüzgârı kuzeyden güneye doğru esen rüzgârdır, bu yüzden bayrak güneye doğru dalgalanır!',
        { mode: 'mc', trap: 'Rüzgârın yönü geldiği yöndür, bayrak zıt yöne dalgalanır' });
    },
    function () { // T19 [高階] 根據線索排列四座建築位置（推理題）
      return H.mkQ(3, '(Akıl Yürütme Sorusu) Dört dükkân batıdan doğuya doğru yan yana sıralanmıştır: Fırın kitapçının batısında, oyuncakçı kitapçının doğusunda, çiçekçi ise fırının batısındadır. En [batıda] hangi dükkân vardır?',
        'Çiçekçi', ['Fırın', 'Kitapçı', 'Oyuncakçı'],
        'Batıdan doğuya sıralama: Çiçekçi → Fırın → Kitapçı → Oyuncakçı; en batıdaki çiçekçidir!',
        { mode: 'mc', trap: 'Doğu-batı doğrultusunda çok koşullu sıralama' });
    },
    function () { // T20 [高階] 兩次連續轉向定位
      return H.mkQ(3, '(Düşünme Sorusu) Emir başlangıçta "Kuzey"e dönüktü. Önce "sağa döndü", ardından "geriye döndü". Son durumda hangi yöne bakmaktadır?',
        'Batı', ['Doğu', 'Güney', 'Kuzey'],
        'Kuzeye dönük → sağa dönünce "Doğu"ya bakar → geriye (zıt yöne) dönünce "Batı"ya bakar!',
        { mode: 'mc', trap: 'Sağa dönüp ardından geriye dönme' });
    }
  ];

  // =========================================================================
  // 17. MATH-P2-17-PICTO：象形圖（一格代表 1，20 種題型，全數附零劇透 SVG！）
  // =========================================================================
  function genPicto() {
    var cats = H.pickN(['elma', 'portakal', 'Muz', 'Üzüm', 'Karpuz', 'Çilek'], 4);
    var vals = H.shuffle([3, 5, 6, 8]);
    return { cats: cats, vals: vals, svg: H.SVG2.pictoChart(cats, vals, 'kişi') };
  }

  B.P2['MATH-P2-17-PICTO'] = [
    function () { // T01 點數單項數量（附 SVG）
      var p = genPicto(), idx = H.ri(0, 3);
      return H.mkQ(1, 'Şekildeki şekil grafiğine göre (her ● 1 kişiyi gösterir), "' + p.cats[idx] + '" seven kaç kişi vardır?',
        p.vals[idx] + ' kişi', [(p.vals[idx] + 1) + ' kişi', (p.vals[idx] - 1) + ' kişi', (p.vals[idx] + 2) + ' kişi'],
        'Sayalım: "' + p.cats[idx] + '" satırındaki noktaların sayısı toplam ' + p.vals[idx] + ' adet = ' + p.vals[idx] + ' kişi.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T02 找出最多人喜歡的項目（SVG）
      var p = genPicto(), mx = Math.max.apply(null, p.vals), idx = p.vals.indexOf(mx);
      return H.mkQ(1, 'Şekildeki şekil grafiğine göre, öğrencilerin en çok sevdiği meyve hangisidir?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        p.cats[idx] + ' toplam ' + mx + ' adet ● ile dört seçenek arasında en fazla olandır.',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T03 找出最少人喜歡的項目（SVG）
      var p = genPicto(), mn = Math.min.apply(null, p.vals), idx = p.vals.indexOf(mn);
      return H.mkQ(1, 'Şekildeki şekil grafiğine göre, öğrencilerin en az sevdiği meyve hangisidir?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        p.cats[idx] + ' sadece ' + mn + ' adet ● ile dört seçenek arasında en az olandır.',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T04 最多與最少相差多少人（SVG）
      var p = genPicto(), mx = Math.max.apply(null, p.vals), mn = Math.min.apply(null, p.vals);
      return H.mkQ(1, 'Şekle göre, en çok sevilen meyve ile en az sevilen meyveyi seven kişi sayısı arasındaki fark kaçtır?',
        (mx - mn) + ' kişi', [(mx + mn) + ' kişi', mx + ' kişi', mn + ' kişi'],
        mx + ' − ' + mn + ' = ' + (mx - mn) + ' kişi.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T05 計算全部總人數（SVG）
      var p = genPicto(), tot = p.vals[0] + p.vals[1] + p.vals[2] + p.vals[3];
      return H.mkQ(1, 'Şekle göre, bu araştırmada [toplam] kaç öğrenciye soru sorulmuştur?',
        tot + ' kişi', [(tot - 2) + ' kişi', (tot + 2) + ' kişi', (tot - p.vals[0]) + ' kişi'],
        p.vals.join(' + ') + ' = ' + tot + ' öğrenci.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T06 兩指定項目合共人數（SVG）
      var p = genPicto(), sum = p.vals[0] + p.vals[1];
      return H.mkQ(1, 'Şekle göre, "' + p.cats[0] + '" ile "' + p.cats[1] + '" seven öğrenciler toplam kaç kişidir?',
        sum + ' kişi', [Math.abs(p.vals[0] - p.vals[1]) + ' kişi', (sum + 1) + ' kişi', (p.vals[2] + p.vals[3]) + ' kişi'],
        p.vals[0] + ' + ' + p.vals[1] + ' = ' + sum + ' kişi.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T07 兩指定項目相差人數（SVG）
      var p = genPicto(), diff = Math.abs(p.vals[1] - p.vals[2]);
      return H.mkQ(1, 'Şekle göre, "' + p.cats[1] + '" ile "' + p.cats[2] + '" sevenlerin sayısı arasındaki fark kaçtır?',
        diff + ' kişi', [(p.vals[1] + p.vals[2]) + ' kişi', (diff + 1) + ' kişi', Math.max(p.vals[1], p.vals[2]) + ' kişi'],
        Math.max(p.vals[1], p.vals[2]) + ' − ' + Math.min(p.vals[1], p.vals[2]) + ' = ' + diff + ' kişi.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T08 找出第 2 受歡迎的項目（SVG）
      var p = genPicto(), sorted = p.vals.slice().sort(function (a, b) { return b - a; });
      var secondV = sorted[1], idx = p.vals.indexOf(secondV);
      return H.mkQ(1, 'Şekle göre, en çok sevilme sıralamasında "2. sırada" yer alan meyve hangisidir?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        'Çoktan aza sıralama 8, 6, 5, 3 şeklindedir; 2. sırada 6 kişi ile ' + p.cats[idx] + '。',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T09 象形圖繪製規則常識
      return H.mkQ(1, '"Şekil grafiği" çizerken her şeklin büyüklüğü ve aralarındaki boşluklar neden eşit çizilmelidir?',
        'Böylece sıraların uzunlukları doğrudan karşılaştırılabilir ve görsel yanılgı oluşmaz',
        ['Çünkü sayısı daha fazla olan şekiller daha büyük çizilmelidir', 'Sadece güzel görünmesi içindir, aslında hizalamaya gerek yoktur', 'Farklı boyutlarda çizmek saymayı kolaylaştırır'],
        'Şekillerin boyutu ve aralıkları eşit ve hizalı olmalıdır ki dizilen şekillerin uzunluğuna bakarak azlığı ve çokluğu doğru karşılaştırabilelim!', { mode: 'mc' });
    },
    function () { // T10 寵物統計象形圖讀數（SVG）
      var cats = ['Köpek', 'Kedi', 'Hamster', 'Japon balığı'], vals = H.shuffle([4, 6, 7, 2]);
      var idx = H.ri(0, 3);
      return H.mkQ(1, 'Yandaki grafik 2B sınıfındaki öğrencilerin beslediği evcil hayvan sayılarını göstermektedir (her ● 1 hayvanı temsil eder). Öğrenciler toplam kaç tane "' + cats[idx] + '"?',
        vals[idx] + ' tane', [(vals[idx] + 1) + ' tane', (vals[idx] - 1) + ' tane', (vals[idx] + 2) + ' tane'],
        '« ' + cats[idx] + '" sırasında toplam ' + vals[idx] + ' tane vardır.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'tane') });
    },
    function () { // T11 兩組一樣多的象形圖辨識（SVG）
      var cats = ['Kırmızı', 'Mavi', 'Sarı', 'Yeşil'], vals = [5, 7, 5, 3];
      return H.mkQ(1, 'Yandaki şekil grafiğine göre hangi iki rengi sevenlerin sayısı "eşittir"?',
        'Kırmızı ve Sarı', ['Kırmızı ve Mavi', 'Mavi ve Yeşil', 'Sarı ve Yeşil'],
        'Kırmızı ve sarı renklerin her ikisinde de 5\'er tane ● (5 kişi) vardır.',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'kişi') });
    },
    function () { // T12 倍數比較（剛好是 2 倍，SVG）
      var cats = ['futbol topu', 'Basketbol topu', 'Yüzme', 'Koşu'], vals = [8, 4, 5, 7];
      return H.mkQ(1, 'Yandaki grafiğe göre "Futbol" sevenlerin sayısı, "Basketbol" sevenlerin sayısının kaç katıdır?',
        '2 katı', ['4 katı', '3 katı', '12 katı'],
        'Futbol 8 kişi ÷ Basketbol 4 kişi = 2 katı.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'kişi') });
    },
    function () { // T13 [陷阱] 轉投／新增後誰變最多？（SVG）
      var cats = ['elma', 'portakal', 'Muz', 'Üzüm'], vals = [6, 7, 4, 5];
      return H.mkQ(2, 'Yandaki grafiğe göre bugün "Elma" seven 3 yeni öğrenci sınıfa katılırsa, şu anda en çok sevilen meyve hangisi olur? Kaç kişi sever?',
        'Elma, 9 kişi', ['Portakal, 7 kişi', 'Elma, 6 kişi', 'Portakal, 10 kişi'],
        'Elma başlangıçta 6 kişi + 3 kişi = 9 kişi olur ve portakalı (7 kişi) geçerek en çok sevilen olur!',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'kişi'), trap: 'Yeni kişi eklenince sıralamanın değişmesi' });
    },
    function () { // T14 [陷阱] 問「還差幾人」才與最多的一樣多（SVG）
      var cats = ['Otobüs', 'Metro', 'Okul servisi', 'Yürüyerek'], vals = [5, 9, 6, 4];
      return H.mkQ(2, 'Yandaki grafiğe göre "Otobüs" kullanan öğrencilerin sayısı kaç kişi daha artarsa, en çok kullanılan ulaşım aracını kullanan kişi sayısına eşit olur?',
        '4 kişi', ['5 kişi', '9 kişi', '14 kişi'],
        'En çok kullanılan metro 9 kişi, otobüs ise 5 kişidir; aradaki fark 9 - 5 = 4 kişidir.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'kişi'), trap: 'En yüksek gruba ulaşmak için farkı tamamlama' });
    },
    function () { // T15 [陷阱] 條件篩選（超過 5 人的項目合共幾人？SVG）
      var cats = ['Resim', 'Dans', 'Şarkı söyleme', 'Satranç'], vals = [7, 4, 6, 5];
      return H.mkQ(2, 'Yandaki grafiğe göre kişi sayısı [5 kişiden fazla] olan (tam 5 kişi olanlar hariç) kulüplerde toplam kaç kişi vardır?',
        '13 kişi', ['18 kişi', '22 kişi', '7 kişi'],
        '"5 kişiden fazla" ifadesi tam 5 kişi olan satrancı kapsamaz! Yalnızca resim (7) ve şarkı söyleme (6) vardır; toplam 7 + 6 = 13 kişidir!',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'kişi'), trap: '"5\'ten fazla" 5\'i içermez' });
    },
    function () { // T16 [陷阱] 某組數量是 0 的象形圖（漏看 0 組！）
      var cats = ['Güneşli', 'Bulutlu', 'Yağmurlu', 'Fırtınalı'], vals = [8, 5, 3, 0];
      return H.mkQ(2, 'Yandaki grafik son 16 günün hava durumunu göstermektedir. Bu 16 günün kaç günü "Fırtınalı" geçmiştir? Güneşli gün sayısı yağmurlu gün sayısından kaç gün fazladır?',
        'Fırtınalı 0 gün; güneşli günler yağmurlu günlerden 5 gün fazla',
        ['Fırtınalı 1 gün; güneşli günler yağmurlu günlerden 5 gün fazla', 'Fırtınalı 0 gün; güneşli günler yağmurlu günlerden 3 gün fazla', 'Fırtınalı 0 gün; güneşli günler yağmurlu günlerden 11 gün fazla'],
        'Fırtınalı sırasında hiç şekil olmaması 0 günü gösterir; Güneşli 8 - Yağmurlu 3 = 5 gün fazla.',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'gün'), trap: 'Boş sıra 0\'ı temsil eder' });
    },
    function () { // T17 [陷阱] 兩組之和比另一組多多少（SVG）
      var cats = ['tart', 'ekmek', 'Pasta', 'bisküvi'], vals = [6, 5, 8, 4];
      return H.mkQ(2, 'Yandaki grafiğe göre "Yumurtalı tart" ve "Ekmek" alanların toplam sayısı, "Pasta" alanlardan kaç kişi fazladır?',
        '3 kişi', ['11 kişi', '19 kişi', '2 kişi'],
        'Yumurtalı tart 6 + Ekmek 5 = 11 kişi; pastadan (8 kişi) 11 - 8 = 3 kişi fazladır.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'kişi'), trap: 'Önce iki grubu toplayıp üçüncü grupla farkını bulma' });
    },
    function () { // T18 [陷阱] 反推缺席人數（全班 28 人，圖中只訪問了 22 人！）
      var cats = ['İlkbahar', 'Yaz', 'Sonbahar', 'Kış'], vals = [5, 7, 4, 6]; // sum = 22
      return H.mkQ(2, '2A sınıfında toplam 26 öğrenci vardır. Yandaki grafik bugün okula gelen öğrencilerin en sevdiği mevsimleri göstermektedir (herkes yalnızca 1 mevsim seçmiştir). Buna göre bugün kaç öğrenci [yok]tur (oy kullanmamıştır)?',
        '4 kişi', ['22 kişi', '5 kişi', '6 kişi'],
        'Oy kullananlar = 5 + 7 + 4 + 6 = 22 kişi; gelmeyenler = 26 - 22 = 4 kişi!',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'kişi'), trap: 'Sınıf mevcudundan grafikteki toplam kişi sayısını çıkararak gelmeyenleri bulma' });
    },
    function () { // T19 [高階] 象形圖結合單價計算（每件 5 元，列式應用題，SVG）
      var cats = ['tükenmez kalem', 'Kurşun kalem', 'cetvel', 'silgi'], vals = [4, 6, 3, 5]; // sum = 18
      var p = H.pick([4, 5, 6]), tot = 18 * p;
      return H.mkQ(3, '(İşlemli problem) Yandaki grafik bir kırtasiyede sabah satılan dört çeşit kırtasiye ürününün sayısını göstermektedir (her ● 1 ürünü temsil eder). Her ürünün indirimli fiyatı ' + p + ' TL ise sabah toplam kaç TL gelir elde edilmiştir?',
        tot + ' TL', ['18 TL', (6 * p) + ' TL', (tot + p) + ' TL'],
        'Toplam ürün sayısı = 4 + 6 + 3 + 5 = 18 adet; toplam gelir = ' + p + ' × 18 = ' + tot + ' TL.',
        { mode: 'word', svg: H.SVG2.pictoChart(cats, vals, 'adet'), trap: 'Toplam ürün sayısını sayıp birim fiyatla çarpma' });
    },
    function () { // T20 [高階] 象形圖按總數反推隱藏第四項（列式應用題，SVG）
      var cats = ['Hikâye kitabı', 'Çizgi roman', 'Bilim kitabı'];
      var vals = [7, 6, 5]; // sum = 18
      var tot = 25, fourth = tot - 18; // 7
      return H.mkQ(3, '(İşlemli problem) Zeynep\'in toplam 25 kitabı vardır; bunlar hikâye kitabı, çizgi roman, bilim kitabı ve ansiklopedi olmak üzere dört türdedir. Yandaki grafikte ilk üç türün sayısı gösterilmiştir (her ● 1 kitabı temsil eder). Zeynep\'in kaç tane "Ansiklopedi"si vardır?',
        fourth + ' kitap', ['18 kitap', (fourth + 1) + ' kitap', (fourth - 1) + ' kitap'],
        'İlk üç türün toplamı = 7 + 6 + 5 = 18 kitap; ansiklopedi = 25 - 18 = ' + fourth + ' kitap!',
        { mode: 'word', svg: H.SVG2.pictoChart(cats, vals, 'kitap'), trap: 'Toplamdan grafikteki üç grubu çıkararak dördüncü grubu bulma' });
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
  B["P2"] = B["P2"] || {};
  var ADDON = {"MATH-P2-01-NUM3D":[[1,"608 sayısını okunuşuyla (yazıyla) yazın: ______","altı yüz sekiz",[],"Yüzler basamağındaki rakam 6 (altı yüz), onlar basamağındaki rakam 0 ve birler basamağındaki rakam 8 (sekiz) olduğundan sayı 'altı yüz sekiz' şeklinde okunur. | Puanlama kuralı: Yazım hatası yapılırsa veya basamak sözcükleri eksik bırakılırsa 0 puan verilir.","fill","Onlar basamağında sıfır bulunan sayıları okuma ve yazma",null],[1,"'Sekiz yüz elli' sayısını rakamlarla yazın: ______","850",[],"Sekiz yüz, yüzler basamağında 8 olduğunu; elli, onlar basamağında 5 olduğunu gösterir ve birler basamağına 0 konur; böylece 850 elde edilir. | Puanlama kuralı: Tam doğru cevaba tam puan verilir.","fill","Sondaki sıfır yer tutucusu",null],[1,"839 sayısında: (a) '3' rakamı ______ basamağındadır; (b) '8' rakamının basamak değeri ______'dür.","(a) onlar; (b) 800",[],"Sağdan sola doğru basamaklar birler, onlar ve yüzler basamağıdır. '3' onlar basamağındadır; '8' ise yüzler basamağındadır ve basamak değeri 800'dür. | Puanlama kuralı: (a) ve (b) eşit puan taşır; (b) için '800' yerine 'yüzler' yazılmasına 0 puan verilir.","fill","Basamak adı ile basamak değerini karıştırma",null],[1,"Boşlukları uygun sayılarla doldurun: 574 = 70 + ______ + ______","500, 4 (herhangi bir sırada)",[],"574 sayısı 500, 70 ve 4'ten oluşur. 70 zaten verildiğine göre kalan kısımlar 500 ve 4'tür. | Puanlama kuralı: Puan almak için iki boşluğun da doğru olması gerekir; iki cevap herhangi bir sırada yazılabilir.","fill","Karışık sırada çözümlenmiş biçim",null],[1,"Aşağıdaki sayıları büyükten küçüğe doğru sıralayın: 472, 742, 427, 724 (puan almak için tamamı doğru olmalıdır)","742 > 724 > 472 > 427",[],"Önce yüzler basamağındaki rakamları karşılaştırın (7 > 4), ardından onlar basamağındaki rakamları karşılaştırın (742 > 724; 472 > 427). | Puanlama kuralı: Tamamen büyükten küçüğe sıralanmış olmalıdır; tek bir yanlış sayı veya ters sıralama 0 puan alır.","fill","Ya hep ya hiç sıralaması",null],[1,"Örüntüye göre boşlukları doldurun: (a) 350, 400, ______, 500, ______; (b) 900, ______, 700, ______, 500","(a) 450, 550; (b) 800, 600",[],"(a) Her adımda 50 ekleyerek ileriye doğru sayın; (b) Her adımda 100 çıkararak geriye doğru sayın. | Puanlama kuralı: Her boşluk 1 puandır.","fill","İleri sayma ile geri saymayı karıştırma",null],[1,"3 basamaklı en büyük çift sayı kaçtır?","998",["900","990","999"],"3 basamaklı en büyük sayı 999'dur (tek sayıdır). Bundan 1 çıkarınca 3 basamaklı en büyük çift sayı olan 998 elde edilir. | Puanlama kuralı: 998 seçeneğini işaretleyene tam puan verilir.","mc","En büyük/en küçük tek ve çift sayı kavramı",null],[2,"'0, 4, 7' sayı kartlarını kullanarak 3 basamaklı en küçük tek sayıyı oluşturun: ______","407",[],"0 yüzler basamağına gelemez ve bir tek sayının birler basamağında tek rakam bulunmalıdır (yalnızca 7 tektir). Bu nedenle yüzler basamağına 4, onlar basamağına 0 ve birler basamağına 7 koyarak 407 elde edilir. | Puanlama kuralı: '047' veya '470' yazılmasına 0 puan verilir.","fill","Sıfır yüzler basamağına gelemez; tek/çift koşulu",null],[1,"Abaküse bakın:\n(a) Abaküste gösterilen sayıyı yazıyla yazın: ______; (b) Onlar basamağındaki rakam ______ olup basamak değeri ______'dır.","(a) altı yüz beş; (b) 0, 0",[],"Yüzler çubuğunda 6 boncuk, onlar çubuğunda 0 boncuk ve birler çubuğunda 5 boncuk vardır; bu da 605 sayısını gösterir ve 'altı yüz beş' diye okunur. | Puanlama kuralı: (a) Yazıyla yazılmalıdır; (b) puan almak için iki boşluğun da doğru olması gerekir.","fill","Boş onlar çubuğu ve yer tutucu sıfır",{"kind":"abacus_3col","columns":["Y","O","B"],"beads":[6,0,5]}],[3,"Oluşabilecek en büyük 3 basamaklı tek sayıyı elde etmek için abaküse (şu anda 524'ü gösteriyor) 2 boncuk daha ekleyin. Bu sayı ______ olur.","625",[],"Sayıyı mümkün olduğunca büyük yapmak için önce yüzler basamağına boncuk koyarız. Ancak birler basamağındaki rakam şu anda 4 (çift) olduğundan, önce birler basamağına 1 boncuk ekleyip 5 (tek) yapmalı, kalan 1 boncuğu da yüzler basamağına ekleyip 6 yaparak 625 elde etmeliyiz. | Puanlama kuralı: Tek sayı koşulunu göz ardı ederek 724 cevabını vermeye 0 puan verilir.","fill","En büyük tek sayı için abaküse boncuk ekleme",{"kind":"abacus_3col","columns":["Y","O","B"],"beads":[5,2,4],"addBeads":2}]],"MATH-P2-02-ADDSUB3D":[[1,"487 + 356 = ?","843",[],"Birler: 7 + 6 = 13 (elde var 1); Onlar: 8 + 5 + 1 = 14 (elde var 1); Yüzler: 4 + 3 + 1 = 8; sonuç 843 olur. | Puanlama kuralı: Doğru cevaba tam puan verilir.","fill","Ardışık eldeli toplama",null],[1,"268 + 195 + 347 = ?","810",[],"268 + 195 = 463; 463 + 347 = 810. | Puanlama kuralı: Doğru cevaba tam puan verilir.","fill","Üç adet 3 basamaklı sayıyı art arda toplama",null],[1,"82 - 37 = ?","45",[],"Birler basamağında 2, 7'den küçük olduğu için onlar basamağından 1 onluk alınır: 12 - 7 = 5; onlar basamağında 7 - 3 = 4 kalır; sonuç 45 olur. | Puanlama kuralı: Doğru cevaba tam puan verilir.","fill","Onluk bozarak çıkarma",null],[1,"91 - 36 - 28 = ?","27",[],"Soldan sağa hesaplayın: 91 - 36 = 55; 55 - 28 = 27. | Puanlama kuralı: Doğru cevaba tam puan verilir; öğrenciler sıkça önce 36 - 28 işlemini yapma hatasına düşer.","fill","2 basamaklı sayılarda art arda çıkarma",null],[2,"348 + □ = 523, □ = ______","175",[],"Toplamdan bilinen toplananı çıkarın: 523 - 348 = 175. | Puanlama kuralı: Doğru cevaba tam puan verilir.","fill","Verilmeyen toplananı bulma",null],[2,"289 + 412 işleminin sonucunu tahmin etmek için aşağıdaki ifadelerden hangisi en uygundur?","300 + 400",["200 + 400","300 + 500","200 + 500"],"289 en yakın 300'e, 412 ise en yakın 400'e yuvarlanır; bu yüzden en uygun tahmin 300 + 400'dür. | Puanlama kuralı: 300 + 400 seçeneğini işaretleyene tam puan verilir.","mc","Tahmin için en yakın yüzlüğe yuvarlama",null],[3,"İşlemin doğru olması için alt alta toplama işlemindeki eksik rakamları doldurun: 2□7 + △68 = 645. Buna göre □ = ______, △ = ______.","□ = 7, △ = 3",[],"Birler: 7 + 8 = 15 (5 yazılır, elde var 1); Onlar: □ + 6 + 1 işleminin sonu 4 ile biter, dolayısıyla □ = 7 (elde var 1); Yüzler: 2 + △ + 1 = 6, dolayısıyla △ = 3. Sağlama: 277 + 368 = 645. | Puanlama kuralı: Tam puan için her iki boşluk da doğru olmalıdır; yaygın bir hata birler basamağından gelen elde 1'i eklemeyi unutmaktır.","fill","Eldeli alt alta toplamada geriye doğru çalışma",{"kind":"vertical_fill_add","top":["2","?","7"],"bot":["?","6","8"],"sum":["6","4","5"]}],[1,"Bir pastane dün 368 yumurtalı tart, bugün ise 275 yumurtalı tart sattı. İki günde toplam kaç yumurtalı tart satılmıştır?","643 yumurtalı tart",[],"İki günde satılan toplam yumurtalı tart sayısı:\n368 + 275 = 643 (yumurtalı tart)\nCevap: İki günde toplam 643 yumurtalı tart satılmıştır. | Puanlama kuralı: Yatay işlem 1.5 puan, cevap 1 puan, açıklama cümlesi ve birim 0.5 puan; yanlış yatay işlem tüm sorudan 0 puan alır.","word","Problem puanlama kuralı",null],[1,"Bir çiçekçide başlangıçta 94 lale vardı. Sabah 28 lale, öğleden sonra 37 lale satıldı. Çiçekçide kaç lale kalmıştır?","29 lale",[],"Kalan lale sayısı:\n94 - 28 - 37 = 29 (lale)\nCevap: Çiçekçide 29 lale kalmıştır. | Puanlama kuralı: Doğru yatay işleme puan verilir; önce toplam satılanı bulup ardından çıkarmak da kabul edilir.","word","İki satıştan sonra kalanı bulma",null],[2,"Bir meyve sepetinde 24 kurabiye, 38 çilek ve 126 üzüm vardır. Sepette toplam kaç tane meyve vardır?","164 tane",[],"Kurabiyeler meyve değildir, bu yüzden 24 gereksiz bilgidir.\nToplam meyve sayısı: 38 + 126 = 164 (tane)\nCevap: Sepette toplam 164 tane meyve vardır. | Puanlama kuralı: 24 kurabiyeyi işleme katmak yatay işlemi yanlış yapar ve tüm sorudan 0 puan aldırır!","word","Gereksiz bilgi çeldiricisi: kategori filtreleme",null]],"MATH-P2-03-MIXEDAS":[[1,"420 - 38 + 75 = ?","457",[],"Soldan sağa hesaplayın: 420 - 38 = 382; 382 + 75 = 457. | Puanlama kuralı: Doğru cevaba tam puan verilir; öğrenciler sıkça önce 38 + 75 işlemini yapma hatasına düşer.","fill","Soldan sağa karışık toplama ve çıkarma",null],[2,"84 - □ = 39, □ = ______","45",[],"Çıkan = Eksilen - Fark = 84 - 39 = 45. | Puanlama kuralı: Doğru cevaba tam puan verilir; öğrenciler sıkça iki sayıyı toplama hatası yapar.","fill","Verilmeyen çıkanı bulma",null],[2,"Bir maket dükkânı dün 178 kutu yapı bloğu sattı; bu, bugünkünden 36 kutu daha azdı. Bugün kaç kutu yapı bloğu satılmıştır?","214 kutu",[],"Dün bugünkünden daha azdı, yani bugün dünkünden daha fazladır; bu yüzden toplama işlemi yaparız.\nBugün satılan kutu sayısı:\n178 + 36 = 214 (kutu)\nCevap: Bugün 214 kutu yapı bloğu satılmıştır. | Puanlama kuralı: Yanlış yatay işlem (178 - 36 yazmak) tüm sorudan 0 puan aldırır!","word","Ters karşılaştırma",null],[2,"Wing Sze bir çift spor ayakkabı için $245 harcadıktan sonra geriye $168 parası kaldı. Wing Sze'nin başlangıçta kaç parası vardı?","$413",[],"Başlangıçtaki para = Harcanan para + Kalan para.\nWing Sze'nin başlangıçtaki parası:\n245 + 168 = 413 (dolar)\nCevap: Wing Sze'nin başlangıçta $413 parası vardı. | Puanlama kuralı: Yatay işlemde 245 - 168 yazmak tüm sorudan 0 puan aldırır.","word","Başlangıçtaki miktarı bulmak için geriye doğru çalışma",null],[2,"Kuzenim 45 yumurta satın aldı. Puding yapmak için iki düzine yumurta kullandıktan sonra geriye kaç yumurta kalır?","21 yumurta",[],"Bir düzine = 12 yumurta, dolayısıyla iki düzine = 24 yumurta.\nKalan yumurta sayısı: 45 - 24 = 21 (yumurta)\nCevap: Geriye 21 yumurta kalır. | Puanlama kuralı: İki düzineyi 2 veya 20 olarak almak yatay işlemi yanlış yapar ve 0 puan aldırır.","word","Gizli nicelik: yarım düzine / iki düzine",null],[3,"Eğer ★ + ★ = 16 ve ★ + ▲ = 15 ise ▲ = ?","7",["6","8","9"],"★ + ★ = 16 ifadesinden ★ = 8 bulunur. 8 + ▲ = 15 denkleminde yerine konursa ▲ = 7 elde edilir. | Puanlama kuralı: 7 seçeneğini işaretleyene tam puan verilir.","mc","Şekilli cebirsel düşünme",null]],"MATH-P2-04-MULT":[[1,"8 × 7 = ?","56",[],"8'ler çarpım tablosundan: 8 × 7 = 56. | Puanlama kuralı: Doğru cevaba tam puan verilir.","fill","Çarpım tablosu akıcılığı",null],[1,"9 × 0 = ______; eğer 100 × □ = 0 ise □ = ______.","0; 0",[],"Herhangi bir sayının 0 ile çarpımı 0'a eşittir; 100 çarpı 0 eşittir 0. | Puanlama kuralı: Her boşluk 1 puandır; öğrenciler sıkça yanlışlıkla 9 veya 1 cevabını verir.","fill","Bir sayıyı 0 ile çarpınca 0 elde edilir",null],[1,"(a) 6 × □ = 48; (b) □ × 9 = 63","(a) 8; (b) 7",[],"(a) 6 × 8 = 48 olduğundan 8 yazılır; (b) 7 × 9 = 63 olduğundan 7 yazılır. | Puanlama kuralı: Her boşluk 1 puandır.","fill","Tersten çarpım tablosu",null],[1,"Aşağıdaki ifadelerden hangisinin sonucu 7 × 4 ile aynıdır?","7 + 7 + 7 + 7",["7 + 4","4 + 4 + 4 + 4","7 + 7 + 7"],"7 × 4, 7'yi dört kez toplamak demektir; bu da 7 + 7 + 7 + 7 = 28'dir. | Puanlama kuralı: 7 + 7 + 7 + 7 seçeneğini işaretleyene tam puan verilir.","mc","Tekrarlı toplama ile çarpma arasında dönüşüm",null],[1,"Boşluğu uygun bir sayıyla doldurun: 9 × 4 = 4 × □, □ = ______.","9",[],"Çarpmanın değişme özelliğine göre 9 × 4 = 4 × 9 = 36 olduğundan boşluğa 9 yazılır. | Puanlama kuralı: Çarpan yerine çarpım olan 36'yı yazmaya 0 puan verilir.","fill","Çarpmanın değişme özelliği",null],[1,"Resme bakın ve boşlukları doldurun:\n(a) ______ tane ______'lı grup; (b) Çarpma işlemi: ______ × ______ = ______ yıldız.","(a) 5 tane 6'lı grup; (b) 6 × 5 = 30 yıldız (5 × 6 da kabul edilir)",[],"Her tabakta 6 yıldız ve toplam 5 tabak vardır; bu da 5 tane 6'lı grup eder: 6 × 5 = 30 yıldız. | Puanlama kuralı: Puan almak için tüm boşluklar doğru olmalıdır.","fill","Gruptaki nesne sayısı × grup sayısı kavramı",{"kind":"equal_groups","groups":5,"perGroup":6,"item":"star"}],[2,"Boşlukları uygun iki sayıyla doldurun (0 olamaz): 8 × ______ = 4 × ______","ör. 1 ve 2 (veya 2 ve 4, 3 ve 6, 4 ve 8 vb.; ikinci sayı birincinin iki katı olmalıdır)",[],"8, 4'ün iki katı olduğu için soldaki çarpan k olduğunda sağdaki çarpan 2k olmalıdır (ör. 8 × 3 = 4 × 6 = 24). | Puanlama kuralı: İki tarafı da eşitleyen sıfırdan farklı herhangi bir sayı çiftine puan verilir.","fill","İki katına çıkarma ve yarıya indirme denkliği",null],[1,"Her renkli pastel boya kutusunda 50 boya kalemi vardır. Kütüphane 6 kutu satın aldı. Toplam ______ tane 50'lik grup vardır, bu da toplam ______ boya kalemi eder.","6; 300",[],"6 kutu, 6 tane 50'lik grup demektir; 50 × 6 = 300 boya kalemi. | Puanlama kuralı: Her boşluk 1 puandır.","fill","50 ve 100'ün katları",null],[2,"Bir bilim hikâye kitabı 135 sayfadır. Bir dedektif hikâye kitabının ise bilim hikâye kitabından 48 sayfa fazlası vardır. İki kitap toplam kaç sayfadır?","318 sayfa",[],"Önce dedektif hikâye kitabının sayfa sayısını bulalım: 135 + 48 = 183 (sayfa)\nİki kitaptaki toplam sayfa sayısı: 135 + 183 = 318 (sayfa)\n(Veya yatay işlem: 135 + 48 + 135 = 318)\nCevap: İki kitap toplam 318 sayfadır. | Puanlama kuralı: Öğrenciler çok sık ilk kitabı eklemeyi unutur (yalnızca 183 sayfa yazar), bu da yatay işlem puanını kaybetmeye veya yalnızca kısmi adım puanı almaya yol açar.","word","İki adımlı: önce karşılaştırma, sonra toplama",null],[2,"Chun Hei ve 5 sınıf arkadaşı her biri $8 tutarında birer kutu meyve suyu satın alıyor. Toplam $______ ödemeleri gerekir.","48",[],"Chun Hei ile 5 sınıf arkadaşı toplam 1 + 5 = 6 kişi eder; $8 × 6 = $48. | Puanlama kuralı: Chun Hei'nin kendisini saymayı unutup 40 cevabını vermeye 0 puan verilir.","fill","Gizli nicelik: kahraman ve N arkadaşı",null],[2,"Lok Yi her gün 6 piyano parçası çalışıyor. Bir haftada kaç parça çalışır?","42 parça",[],"Bir haftada 7 gün vardır.\nBir haftada çalışılan parça sayısı: 6 × 7 = 42 (parça)\nCevap: Bir haftada 42 parça çalışır. | Puanlama kuralı: Yatay işlem 6 × 7 = 42 (parça), tam cevap cümlesi ve birimiyle birlikte yazılmalıdır.","word","Gizli nicelik: bir hafta",null],[2,"Bir kutuda 8 yumurtalı rulo vardır ve kutusu $15'dır. Babam 4 kutu satın aldı. Toplam kaç yumurtalı rulo almıştır?","32 yumurtalı rulo",[],"Soru 'kaç yumurtalı rulo' diye sorduğu için $15 olan fiyat gereksiz bilgidir.\nAlınan toplam yumurtalı rulo: 8 × 4 = 32 (yumurtalı rulo)\nCevap: Toplam 32 yumurtalı rulo almıştır. | Puanlama kuralı: Yanlışlıkla 15 × 4 hesaplamak tüm sorudan 0 puan aldırır.","word","Gereksiz bilgi çeldiricisi: fiyat ile miktar",null],[3,"Bir park yolunun kenarında ardışık her iki sokak lambası arasında 5 metre olacak şekilde 9 sokak lambası sıralanmıştır. 1. sokak lambasından 9. sokak lambasına kadar olan mesafe ______ metredir.","40",[],"9 sokak lambası arasında 9 - 1 = 8 aralık vardır; 5 × 8 = 40 metre. | Puanlama kuralı: En yaygın hata 5 × 9 = 45 metre hesaplamaktır (0 puan).","fill","Ağaç dikme aralık problemi (N - 1)",null]],"MATH-P2-11-NOTES":[[2,"8 yaşındaki Tsz Long, babası ve annesiyle bir akvaryumu ziyaret ediyor. Bir yetişkin bileti $295, bir çocuk bileti ise $160 tutuyor. Tsz Long'un ailesi biletler için toplam kaç para ödemelidir?","$750",[],"'8 yaşında' bilgisi yalnızca Tsz Long'un çocuk biletine ihtiyacı olduğunu gösterir; babası ve annesi 2 yetişkindir.\nÖdenecek toplam tutar: 295 + 295 + 160 = 750 (dolar)\nCevap: Tsz Long'un ailesi biletler için toplam $750 ödemelidir. | Puanlama kuralı: Yaygın hatalar arasında yalnızca 1 yetişkin bileti eklemek (295 + 160) veya yanlışlıkla 8'i eklemek vardır.","word","Gizli nicelik: aile üyeleri; gereksiz bilgi: yaş",null],[3,"Bir ananaslı çöreğin fiyatı $6'dır. Şu anda '5 Alana 1 Bedava' kampanyası vardır. Ağabeyi 6 ananaslı çörek almak istiyor. Yalnızca $______ ödemesi gerekir.","30",[],"5 çörek almak 1 bedava çörek kazandırır (toplam 6 çörek), bu nedenle yalnızca 5 çörek için ödeme yapması gerekir: $6 × 5 = $30. | Puanlama kuralı: 36 cevabını vermeye 0 puan verilir.","fill","N Alana 1 Bedava kampanya mantığı",null],[1,"$24.60 tutarı ______ dolar ve ______ tane 10 sentlik madeni paraya eşittir.","24, 6",[],"Ondalık noktadan önceki sayı 24 dolardır; noktadan sonraki ilk basamak (.60 = 60 sent) ise 6 tane 10 sentlik madeni paraya eşittir. | Puanlama kuralı: 10 sentlik madeni para sayısı için 6 yerine 60 yazmaya 0 puan verilir.","fill","Ondalık fiyat etiketlerini dolar ve 10 sentlik birimlere dönüştürme",null],[1,"Bir kutu sütün fiyatı $20'dır. Siu Ki ödemeyi yalnızca $5 değerindeki madeni paralarla yapıyor. ______ tane $5 madeni para ödemesi gerekir.","4",[],"5 × 4 = 20 olduğundan 4 tane $5 madeni para ödemesi gerekir. | Puanlama kuralı: Doğru cevaba tam puan verilir.","fill","Gereken madeni paraları sayma",null],[1,"Taze sütün kutusu $14, sandviçin tanesi $19'dır. Anne, bir kutu taze süt ve bir sandviç almak için $50 veriyor. Ne kadar para üstü almalıdır?","$17",[],"Alması gereken para üstü:\n50 - 14 - 19 = 17 (dolar)\nCevap: $17 para üstü almalıdır. | Puanlama kuralı: 'Para üstü' ifadesi belirtilmelidir; puan almak için yatay işlem doğru olmalıdır.","word","Para üstü için iki adımlı art arda çıkarma",null],[2,"Bir sırt çantası $288, bir su matarası $165 ve bir beslenme kutusu $215 tutuyor. Tsz Hin'in $400 parası var. Aynı anda hangi iki eşyayı satın alabilir?","Su matarası ve beslenme kutusu",[],"Her çifti kontrol edelim: sırt çantası + su matarası = $453 ($400'ı aşar); sırt çantası + beslenme kutusu = $503 ($400'ı aşar); su matarası + beslenme kutusu = $165 + $215 = $380 (≤ $400). | Puanlama kuralı: Puan almak için her iki eşya da doğru olmalıdır.","fill","Bütçe kombinasyonu kontrolü",null]],"MATH-P2-08-METER":[[2,"Boşlukları tekli veya birleşik birimlerle doldurun: (a) 4 m 7 cm = ______ cm; (b) 325 cm = ______ m ______ cm.","(a) 407; (b) 3, 25",[],"1 m = 100 cm. (a) 400 + 7 = 407 cm; (b) 325 = 300 + 25 = 3 m 25 cm. | Puanlama kuralı: (a) şıkkında öğrenciler çok kolayca 47 cm yazar (sıfır yer tutucusunu unutur); her alt sorunun tüm kısımları doğru olmalıdır.","fill","Sıfır yer tutuculu karma birim dönüşümü",null],[1,"Boşlukları uygun uzunluk birimleriyle (cm / m) doldurun: (a) Sınıf kapısı yaklaşık 210 ______ boyundadır; (b) Standart bir basketbol sahası yaklaşık 28 ______ uzunluğundadır.","(a) cm; (b) m",[],"Bir kapı yaklaşık 2 m boyundadır, bu da yaklaşık 210 cm eder (210 m çok fazla yüksek olur); bir basketbol sahası yaklaşık 28 m uzunluğundadır. | Puanlama kuralı: Her boşluk 1 puandır; standart metrik birimler (santimetre / metre) kullanılmalıdır.","fill","Gerçek yaşam uzunluk algısı (santimetre ve metre)",null],[1,"Bir okul bahçesi koşu pistinin uzunluğunu ölçmek için aşağıdaki ölçme araçlarından hangisi en uygundur?","Ölçüm tekerleği",["Santimetreli cetvel","Metre cetveli","Mezura"],"Okul bahçesi koşu pisti uzun ve kavisli olduğu için onu ölçmek için en uygun araç ölçüm tekerleğidir. | Puanlama kuralı: Ölçüm tekerleği seçeneğini işaretleyene tam puan verilir.","mc","Uygun ölçme aracını seçme",null],[2,"Cetvel çizimine dikkatlice bakın:\n(a) Keçeli kalem ______ cm uzunluğundadır; (b) Ataç, keçeli kalemden ______ cm daha kısadır.","(a) 9; (b) 5",[],"Keçeli kalem 0 cm yerine 2 cm'den başladığı için uzunluğu 11 - 2 = 9 cm'dir; fark ise 9 - 4 = 5 cm'dir. | Puanlama kuralı: (a) için doğrudan bitiş çizgisi olan 11 cm'yi okumaya 0 puan verilir.","fill","Cetvelde sıfır olmayan bir işaretten ölçme",{"kind":"ruler_measure","rulerMaxCm":15,"items":[{"name":"Keçeli kalem","startCm":2,"endCm":11},{"name":"Ataç","startCm":0,"endCm":4}]}],[1,"Ming Hin'in bir ayağı yaklaşık 18 cm uzunluğundadır. Ayakkabı dolabının uzunluğunu ayaklarıyla ölçüyor ve tam 5 ayak uzunluğunda geliyor. Ayakkabı dolabı yaklaşık ______ cm uzunluğundadır.","90",[],"18 × 5 = 90 (veya 18 + 18 + 18 + 18 + 18 = 90) cm. | Puanlama kuralı: Doğru cevaba tam puan verilir.","fill","Standart olmayan bir birimle uzunluk tahmin etme",null],[1,"Aşağıdaki nesneleri gerçek kalınlıklarına göre en kalından en inceye doğru sıralayın (harfleri yazın; puan almak için tamamı doğru olmalıdır):\nA. Kâğıt mendil kutusu  B. Octopus kartı  C. Matematik ders kitabı","A > C > B",[],"Kâğıt mendil kutusu en kalın olanıdır, ardından matematik ders kitabı gelir ve Octopus kartı en ince olanıdır. | Puanlama kuralı: Puan almak için tamamı doğru olmalıdır.","fill","Gerçek yaşam kalınlık sıralaması; ya hep ya hiç",null]],"MATH-P2-09-TIME3":[[1,"Saat kadranında gösterilen saati yazın:\n______ : ______ (saat ve dakika olarak)","4:48 (4 saat 48 dakika)",[],"Akrep 4'ü geçmiş ama henüz 5'e ulaşmamıştır, bu yüzden saat 4'tür; yelkovan 9'un (45 dakika) 3 küçük bölme ilerisindedir, yani 48 dakikadır. | Puanlama kuralı: Öğrenciler bunu çok kolayca 5:48 olarak yanlış okur (tüm sorudan 0 puan).","fill","Yelkovan 12'ye yakınken bir sonraki saati yanlış okuma",{"kind":"analog_clock","hour":4,"minute":48}],[1,"Sze Wing 7:16 ö.ö. saatinde kahvaltı yapmaya başladı ve 7:49 ö.ö. saatinde bitirdi. Kahvaltı yapmak için ______ dakika harcamıştır.","33",[],"49 - 16 = 33 dakika. | Puanlama kuralı: Doğru cevaba tam puan verilir.","fill","Aynı saat dilimi içinde geçen süre",null],[1,"1 saat 35 dakika toplam ______ dakikaya eşittir.","95",[],"1 saat = 60 dakika; 60 + 35 = 95 dakika. | Puanlama kuralı: Yanlışlıkla 100'lük sistem kullanıp 135 dakika yazmaya 0 puan verilir.","fill","Saati dakikaya çevirme (60'lık sistem)",null]],"MATH-P2-10-AMPM":[[2,"Bir konser `11:25 ö.ö.` saatinde başlıyor ve 1 saat 45 dakika sürüyor. Konser ______ saatinde biter (ö.ö. veya ö.s. belirtin).","1:10 ö.s.",[],"25 dk + 45 dk = 70 dk = 1 saat 10 dakika; 11:00 ö.ö. + 1 saat + 1 saat 10 dakika = 1:10 ö.s. | Puanlama kuralı: Tüm kısımlar doğru olmalıdır; ö.ö. yerine ö.s. yazmayı unutmak puan kaybettirir veya 0 puan getirir.","fill","Öğleni geçme (ö.ö.'den ö.s.'ye) ve 60'lık elde taşıma",null],[1,"(a) 2024 bir artık yıldır. Bu yılda ______ gün, Şubat ayında ______ gün vardır ve bir sonraki artık yıl ______ yılıdır.\n(b) Haftanın ilk günü ______ günüdür; gece 12 ______ günün sonudur ('öğle' veya 'gece yarısı' yazın).","(a) 366, 29, 2028; (b) Pazar, gece yarısı",[],"Bir artık yılda 366 gün (Şubat ayında 29 gün) vardır ve her 4 yılda bir tekrarlanır (2024 + 4 = 2028); haftanın ilk günü Pazar günüdür; gece 12 gece yarısı günün sonudur. | Puanlama kuralı: Her boşluk 1 puandır.","fill","Normal yıl, artık yıl ve takvim bilgileri",null],[2,"Okul 14 Mayıs tarihinde başlayan 4 günlük bir kitap fuarı düzenliyor. Kitap fuarının son günü ______ tarihidir.","17 Mayıs",[],"Başlangıç ve bitiş günlerini dahil ederek sayalım: 14, 15, 16 ve 17 Mayıs toplam 4 gün eder (14 + 4 - 1 = 17). | Puanlama kuralı: Öğrenciler en yaygın olarak 18 Mayıs (14 + 4) cevabını verir ve bu 0 puan alır.","fill","Dahil ederek gün sayma (gün sayısını ekleyip 1 çıkar)",null],[3,"Bilim Müzesi bakım nedeniyle 30 Temmuz tarihinden 2 Ağustos tarihine kadar kapalıdır. Bilim Müzesi toplam ______ gün kapalıdır.","4",[],"Temmuz ayı 31 gün çektiğinden kapalı olunan günler 30 Temmuz, 31 Temmuz, 1 Ağustos ve 2 Ağustos olup toplam 4 gündür. | Puanlama kuralı: Temmuz ayının 31 gün olduğunu unutmayın (30 gün saymak 1 günü eksik bırakır).","fill","Aylar arası dahil ederek gün sayma",null],[2,"Mayıs 2026 takvimine bakın (1 Mayıs Cuma günüdür ve ay 31 gün çeker):\n(a) Bu ayın ikinci Cumartesi günü ______ tarihidir;\n(b) Mayıs ayında ______ tane Cuma günü vardır.","(a) 9 Mayıs; (b) 5",[],"1 Mayıs Cuma olduğu için Cumartesi günleri 2, 9, 16, 23 ve 30 Mayıs'tır (ikincisi 9 Mayıs); Cuma günleri ise 1, 8, 15, 22 ve 29 Mayıs olup toplam 5 tanedir. | Puanlama kuralı: Puan almak için her alt soru tamamen doğru olmalıdır.","fill","Takvimde haftanın günü akıl yürütmesi; ya hep ya hiç",{"kind":"calendar_month","year":2026,"month":5,"firstWeekday":5,"days":31}]],"MATH-P2-14-PERP":[[1,"Aşağıdaki harflere dikkatlice bakın: `H  O  P  T  S  B` (puan almak için tamamı doğru olmalıdır)\n(a) Yalnızca düz çizgilerden oluşan harfler: ______; (b) Hem düz çizgilerden hem de eğrilerden oluşan harfler: ______.","(a) H, T; (b) P, B",[],"H ve T yalnızca düz çizgilerden; O ve S yalnızca eğrilerden; P ve B ise hem düz çizgilerden hem de eğrilerden oluşur. | Puanlama kuralı: Bir alt soruda herhangi bir harfi eksik bırakmak veya fazladan harf eklemek 0 puan getirir.","fill","Ya hep ya hiç sınıflandırması",null],[1,"Aşağıda dik doğrular içeren tüm harfleri yazın (puan almak için tamamı doğru olmalıdır): `A  E  L  N  H  S`","E, L, H",[],"E, L ve H harflerinin tamamında dik açıyla (dik doğrularla) kesişen yatay ve dikey çizgiler vardır; A ve N eğik çizgilerin birleşiminden oluşur, S ise eğridir. | Puanlama kuralı: Puan almak için tamamı doğru olmalıdır.","fill","Dik doğruları belirleme",null]],"MATH-P2-13-ANGLES":[[1,"Aşağıdaki üç açının büyüklüklerini karşılaştırın ve büyükten küçüğe doğru sıralayın (harfleri yazın; puan almak için tamamı doğru olmalıdır):\n______ > ______ > ______","B > C > A",[],"Bir açının büyüklüğü kolların uzunluğuna değil, iki kolun ne kadar açıldığına bağlıdır. Geniş açı B (125°) > dik açı C (90°) > dar açı A (55°). | Puanlama kuralı: Puan almak için tamamı doğru olmalıdır; gerçek kavramsal anlayışı ölçmek için dar açı özellikle daha uzun kollarla çizilmiştir.","fill","Açının büyüklüğü kol uzunluğundan bağımsızdır; ya hep ya hiç",{"kind":"angle_compare","angles":[{"label":"A","deg":55},{"label":"B","deg":125},{"label":"C","deg":90}]}],[1,"Şekildeki dörtgene bakın:\nBu şekilde ______ tane dik açı, ______ tane dar açı ve ______ tane geniş açı vardır.","2, 1, 1",[],"Sol üst ve sol alt açılar dik açıdır (2), sağ üst açı geniş açıdır (1) ve sağ alt açı dar açıdır (1). | Puanlama kuralı: Her boşluk 1 puandır.","fill","Bir çokgendeki iç açıları türüne göre sayma",{"kind":"polygon_angles","shape":"right_trapezium","rightAngles":2,"obtuse":1,"acute":1}],[2,"Aşağıdaki tam saatlerin hangisinde saatin akrebi ile yelkovanı bir dar açı oluşturur?","Saat 2",["Saat 3","Saat 5","Saat 6"],"Saat 2'de kollar arasında 2 büyük bölme vardır (60°, dar açı); saat 3'te 90° dik açı; saat 5'te 150° geniş açı; saat 6'da 180° doğru açı oluşur. | Puanlama kuralı: Saat 2 seçeneğini işaretleyene tam puan verilir.","mc","Saat kollarının oluşturduğu dar, dik ve geniş açılar",{"kind":"clock_angle_mc","clocks":["2:00","3:00","5:00","6:00"]}]],"MATH-P2-15-QUADS":[[1,"Bir beşgen piramidin toplam ______ yüzü vardır. Tabanı bir ______ olup tüm yan yüzleri ______ şeklindedir.","6, beşgen, üçgen",[],"n kenarlı bir piramidin n + 1 yüzü vardır (1 adet n kenarlı çokgen taban + n adet üçgen yan yüz), dolayısıyla beşgen piramidin 6 yüzü vardır. | Puanlama kuralı: Her boşluk 1 puandır.","fill","Bir piramidin yüz sayısı ve taban şekli",null],[1,"Bir altıgen prizmanın toplam ______ yüzü vardır. Her iki tabanı da ______ olup yan yüzleri ______ şeklindedir.","8, altıgen, dikdörtgen (veya dörtgen)",[],"n kenarlı bir prizmanın n + 2 yüzü vardır (2 adet n kenarlı çokgen taban + n adet dikdörtgen yan yüz), dolayısıyla altıgen prizmanın 8 yüzü vardır. | Puanlama kuralı: Her boşluk 1 puandır.","fill","Bir prizmanın yüz sayısı ve taban/yan yüz özellikleri",null],[2,"Bir el işi dersinde 1 altıgen kart ve 6 üçgen kart vardır. Bunlar tam olarak birleştirildiğinde hangi 3 boyutlu şekil oluşur? Bir ______.","altıgen piramit",[],"Taban olarak 1 altıgen ve yan yüzler olarak 6 üçgen birleştirildiğinde bir altıgen piramit oluşur. | Puanlama kuralı: 'Altıgen piramit' ifadesi açıkça yazılmalıdır (yalnızca 'piramit' yazmak tam puan getirmez).","fill","2 boyutlu yüz parçalarından 3 boyutlu şekli belirleme",{"kind":"net_parts_3d","faces":["hexagon","triangle","triangle","triangle","triangle","triangle","triangle"]}],[1,"Aşağıdaki 3 boyutlu şekillerden hangisinin 'yalnızca eğri yüzeyi vardır, hiç düz yüzü yoktur' ve her yöne yuvarlanabilir?","Küre",["Silindir","Koni","Üçgen prizma"],"Silindirin 2 düz yüzü ve 1 eğri yüzeyi vardır; koninin 1 düz yüzü ve 1 eğri yüzeyi vardır; yalnızca kürenin sadece eğri yüzeyi vardır. | Puanlama kuralı: Küre seçeneğini işaretleyene tam puan verilir.","mc","3 boyutlu şekillerin eğri yüzeyleri ve yuvarlanma özellikleri",null],[1,"Şekillere bakın ve onları sınıflandırın (puan almak için tamamı doğru olmalıdır):\n(a) Dörtgenler: ______; (b) Beşgenler: ______; (c) Altıgenler: ______.","(a) B, E; (b) C; (c) D",[],"Hem karenin hem de dikdörtgenin 4 düz kenarı vardır, bu nedenle ikisi de dörtgendir (kapsayıcı tanıma göre). | Puanlama kuralı: (a) şıkkında B karesini atlamak 0 puan aldırır.","fill","Kapsayıcı küme tanımı: kare bir dörtgendir",{"kind":"shape_classify","shapes":["circle","square","pentagon","hexagon","rectangle","triangle"]}]],"MATH-P2-16-COMPASS":[[1,"Sum Yu yüzü batıya dönük olarak duruyor. Sırtı ______ yönüne dönüktür.","doğu",[],"Doğu batının, güney ise kuzeyin zıttıdır; yüzü batıya dönük olduğunda sırtı doğuya dönük olur. | Puanlama kuralı: Doğru cevaba tam puan verilir.","fill","Zıt pusula yönleri",null],[2,"Long Hin yüzü doğuya dönüktür. Sağına doğru bir dik açı döndükten sonra yüzü ______ yönüne dönük olacaktır.","güney",[],"Saat yönündeki sıra kuzey → doğu → güney → batıdır. Doğuya bakarken sağa (saat yönünde) 90° dönmek güneye bakmaya götürür. | Puanlama kuralı: Doğru cevaba tam puan verilir; öğrenciler sıkça sola dönme ile sağa dönmeyi karıştırır.","fill","Sola/sağa çeyrek dönüş sonrası pusula yönü",null],[2,"Mahalle haritasına bakın (kuzey yukarıdadır):\n[Üst sıra: Kütüphane, Park, Yüzme Havuzu | Orta sıra: Postane, Merkez Meydan, Okul | Alt sıra: Fırın, MTR İstasyonu, Süpermarket]\n(a) Okul, Merkez Meydan'ın ______ yönündedir;\n(b) Merkez Meydan, MTR İstasyonu'nun ______ yönündedir;\n(c) Siu Ching Fırın'dan başlar, 1 kare doğuya yürür ve ardından 2 kare kuzeye yürür. ______ noktasına ulaşır.","(a) doğu; (b) kuzey; (c) Park",[],"(a) Referans noktası olarak Merkez Meydan alınırsa Okul sağdadır, yani doğudadır; (b) Referans noktası olarak MTR İstasyonu alınırsa Merkez Meydan onun üstündedir, yani kuzeydedir; (c) Fırın'dan doğuya yürüyünce MTR İstasyonu'na ulaşır, ardından 2 kare kuzeye yürüyünce Merkez Meydan'ı geçip Park'a ulaşır. | Puanlama kuralı: Her alt soru 1 puandır; (b) şıkkında yaygın bir hata referans noktasını tersine çevirip 'güney' cevabını vermektir.","fill","Ters referans noktası tuzağı",{"kind":"grid_map_4dir","northArrow":"up","grid":[["Kütüphane","Park","Yüzme Havuzu"],["Postane","Merkez Meydan","Okul"],["Fırın","MTR İstasyonu","Süpermarket"]]}]],"MATH-P2-17-PICTO":[[1,"'2B Sınıfının En Sevdiği Okul Dışı Etkinlikler' şekil grafiğine dikkatlice bakın (her simge 1 öğrenciyi temsil eder): Badminton 7, Resim 9, Yüzme 6, Satranç 4, Bisiklet 5.\n(a) En popüler etkinlik ______ olup ______ öğrenci tarafından sevilmektedir;\n(b) Resim seven öğrenci sayısı Satranç seven öğrenci sayısından ______ fazladır;\n(c) 2B sınıfında toplam ______ öğrenci vardır.","(a) Resim, 9; (b) 5; (c) 31",[],"(a) En popüler etkinlik Resim'dir (9 öğrenci); (b) 9 - 4 = 5 öğrenci; (c) 7 + 9 + 6 + 4 + 5 = 31 öğrenci. | Puanlama kuralı: Her boşluk 1 puandır.","fill","Hiçbir kategoriyi atlamadan toplam sıklığı toplama",{"kind":"pictogram_1to1","title":"2B Sınıfının En Sevdiği Okul Dışı Etkinlikler","unitPerIcon":1,"items":[{"label":"Badminton","count":7},{"label":"Resim","count":9},{"label":"Yüzme","count":6},{"label":"Satranç","count":4},{"label":"Bisiklet","count":5}]}],[3,"Manav tezgâhı şekil grafiğine bakın (her simge 1 meyveyi temsil eder: Elma 8, Portakal 6, Armut 5, Mango 9). Öğleden sonra 4 portakal daha satılırsa, gün boyunca en yüksek toplam satışa hangi meyve türü ulaşır? Toplam kaç adet satılmış olur?","Portakal, 10",[],"Başlangıçta 6 portakal satılmıştı; öğleden sonra 4 tane daha eklenince 10 portakal olur ve mangoyu (9) geçerek en yüksek satışa ulaşır. | Puanlama kuralı: Puan almak için iki kısım da doğru olmalıdır.","fill","Koşullu akıl yürütme ile birleştirilmiş şekil grafiği",{"kind":"pictogram_1to1","title":"Manav Tezgâhında Sabah Satılan Meyveler","unitPerIcon":1,"items":[{"label":"Elma","count":8},{"label":"Portakal","count":6},{"label":"Armut","count":5},{"label":"Mango","count":9}]}]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P2"][tid] = B["P2"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P2"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "tr") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
