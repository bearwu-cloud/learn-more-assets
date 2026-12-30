(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['tr']=r.LM_MATH_BANKS_BY_LANG['tr']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 6 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
  var B = root.LM_MATH_BANKS_BY_LANG['tr'];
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
      return H.mkQ(1, 'Hesaplayınız: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(q), [H.fmt(q / 10), H.fmt(q * 10), H.fmt(q + 2)],
        'Bölen ve bölünen aynı anda 10 ile çarpılarak tam sayı bölmesine dönüştürülür: ' + H.fmt(a * 10) + ' ÷ ' + H.fmt(d * 10) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數除以一位小數
      var d = H.pick([0.3, 0.6, 0.7, 0.9]);
      var q = H.rd(H.ri(12, 48) / 10, 1);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, 'Hesaplayınız: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(q), [H.fmt(q * 10), H.fmt(q / 10), H.fmt(H.rd(q + 0.5, 1))],
        'Ondalık nokta aynı anda bir basamak sağa kaydırılır: ' + H.fmt(a * 10) + ' ÷ ' + H.fmt(d * 10) + ' = ' + H.fmt(q) + '。', { mode: 'fill' });
    },
    function () { // T03 小數除以兩位小數
      var d = H.pick([0.12, 0.15, 0.25, 0.35]);
      var q = H.ri(6, 28);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, 'Hesaplayınız: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', String(q), [H.fmt(q / 10), String(q * 10), String(q + 4)],
        'Bölende iki ondalık basamak olduğu için bölünen ve bölen 100 ile çarpılır: ' + H.fmt(a * 100) + ' ÷ ' + H.fmt(d * 100) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 商中間補 0（小數除法常考位值）
      var d = H.pick([4, 5, 6, 8]);
      var q = H.rd(H.ri(2, 6) + H.ri(1, 9) / 100, 2); // e.g. 3.04
      var a = H.rd(d * q, 2);
      var noZero = H.fmt(Math.floor(q) + (Math.round((q % 1) * 100)) / 10, 1);
      return H.mkQ(1, 'Hesaplayınız: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', q.toFixed(2), [noZero, H.fmt(q * 10, 1), H.fmt(H.rd(q + 0.1, 2), 2)],
        'Onda birler basamağı bölünemediği için basamak tutucu olarak "0" yazılmalıdır; onda birler basamağı atlanarak ' + noZero + ' şeklinde yazılamaz, doğru bölüm ' + q.toFixed(2) + '。', { mode: 'mc' });
    },
    function () { // T05 近似值（取至小數點後兩個位）
      var a = H.ri(11, 29);
      var d = H.pick([3, 6, 7]);
      if (a % d === 0) a += 1;
      var ans = (a / d).toFixed(2);
      var trunc = (Math.floor((a / d) * 100) / 100).toFixed(2);
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' ÷ ' + d + ' (Cevabı ondalık noktadan sonra iki basamağa yuvarlayınız):', ans,
        [trunc === ans ? (Number(ans) + 0.01).toFixed(2) : trunc, (a / d).toFixed(1), (Number(ans) + 0.1).toFixed(2)],
        'Ondalık noktadan sonraki üçüncü basamağa kadar bölünür (' + (a / d).toFixed(3) + '), ardından yüzde birler basamağına yuvarlanarak elde edilen sonuç: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 小數四則混合（先除後加）
      var d = H.pick([0.5, 0.4, 0.8]);
      var q = H.ri(6, 18);
      var a = H.rd(d * q, 2);
      var b = H.rd(H.ri(15, 65) / 10, 1);
      var ans = H.rd(b + q, 1);
      return H.mkQ(1, 'Hesaplayınız: ' + H.fmt(b) + ' + ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(ans),
        [H.fmt(H.rd((b + a) / d, 1)), H.fmt(H.rd(ans + 1, 1)), H.fmt(H.rd(q - b, 1))],
        'İşlem önceliği kuralına göre (önce çarpma ve bölme, sonra toplama ve çıkarma) önce şu hesaplanır: ' + H.fmt(a) + ' ÷ ' + d + ' = ' + q + ' olduğunu buluruz; sonra ' + H.fmt(b) + ' , sonuç ' + H.fmt(ans) + '。', { mode: 'fill' });
    },
    function () { // T07 括號優先的小數混合運算
      var a = H.rd(H.ri(45, 95) / 10, 1);
      var b = H.rd(H.ri(11, 35) / 10, 1);
      var diff = H.rd(a - b, 1);
      var d = H.pick([0.2, 0.5]);
      var ans = H.rd(diff / d, 1);
      return H.mkQ(1, 'Hesaplayın: (' + H.fmt(a) + ' − ' + H.fmt(b) + ') ÷ ' + d + ' = ?', H.fmt(ans),
        [H.fmt(H.rd(a - b / d, 1)), H.fmt(H.rd(ans / 10, 2)), H.fmt(H.rd(diff * d, 2))],
        'Önce parantez içi hesaplanır: ' + H.fmt(a) + ' − ' + H.fmt(b) + ' = ' + H.fmt(diff) + ', ardından şu sayıya bölün: ' + d + ' , sonuç ' + H.fmt(ans) + '。', { mode: 'fill' });
    },
    function () { // T08 飲品平分應用（升）
      var nm = H.pick(H.NAMES);
      var cap = H.pick([0.25, 0.3, 0.35, 0.4]);
      var cups = H.ri(6, 15);
      var total = H.rd(cap * cups, 2);
      return H.mkQ(1, nm + ' verilen ' + H.fmt(total) + ' L meyve suyu, her birinin kapasitesi ' + cap + ' L olan bardaklara eşit olarak doldurulursa tam olarak kaç bardak dolar?',
        cups + ' bardak', [(cups - 1) + ' bardak', (cups + 2) + ' bardak', (cups * 10) + ' bardak'],
        'Yan yana işlem: ' + H.fmt(total) + ' ÷ ' + cap + ' = ' + cups + ' (bardak).', { mode: 'word' });
    },
    function () { // T09 購買單價計算（港元）
      var nm = H.pick(H.ADULTS);
      var item = H.pick(H.ITEMS_STATIONERY);
      var qty = H.ri(4, 9);
      var unit = H.rd(H.ri(35, 125) / 10, 1);
      var total = H.rd(unit * qty, 1);
      return H.mkQ(1, nm + ' Günlerden ' + H.pick(H.SHOPS) + ' Kırtasiyeden ' + qty + ' adet aynı ' + item + ', toplam ödenen tutar ' + H.money(total) + ', her biri ortalama ' + item + ' kaç TL\'ye satılmaktadır?',
        H.money(unit), [H.money(unit + 0.5), H.money(unit * 10), H.money(H.rd(total - qty, 1))],
        'Birim fiyat = Toplam fiyat ÷ Miktar = ' + H.fmt(total) + ' ÷ ' + qty + ' = ' + H.money(unit) + '。', { mode: 'word' });
    },
    function () { // T10 絲帶剪段（整除）
      var lenEach = H.pick([0.45, 0.6, 0.75, 0.8]);
      var segs = H.ri(5, 14);
      var total = H.rd(lenEach * segs, 2);
      return H.mkQ(1, 'El işi dersinde uzunluğu ' + H.fmt(total) + ' m olan bir kurdele, her biri ' + lenEach + ' m uzunluğunda parçalara kesilerek fiyonk yapılacaktır. Toplam kaç parça elde edilir?',
        segs + ' parça', [(segs + 1) + ' parça', (segs - 2) + ' parça', (segs * 10) + ' parça'],
        'Parça sayısı = ' + H.fmt(total) + ' ÷ ' + lenEach + ' = ' + segs + ' (parça).', { mode: 'fill' });
    },
    function () { // T11 商的大小規律判斷（概念選擇）
      var a = H.rd(H.ri(24, 88) / 10, 1);
      return H.mkQ(1, 'Aşağıdaki işlemlerden hangisinin sonucu şu sayıdan büyüktür: ' + H.fmt(a) + '?',
        H.fmt(a) + ' ÷ 0.8',
        [H.fmt(a) + ' ÷ 1.2', H.fmt(a) + ' × 0.8', H.fmt(a) + ' ÷ 2.5'],
        'Pozitif bir sayı 1\'den küçük pozitif bir ondalık sayıya (örneğin 0.8) bölündüğünde bölüm ilk sayıdan büyük olur; 1\'den büyük bir sayıya bölünürse veya 1\'den küçük bir sayıyla çarpılırsa küçülür.', { mode: 'mc' });
    },
    function () { // T12 小數點等值變換（概念選擇）
      var a = H.rd(H.ri(14, 68) / 10, 1);
      var b = H.pick([0.12, 0.16, 0.24, 0.32]);
      return H.mkQ(1, 'Aşağıdaki işlemlerden hangisinin bölümü "' + H.fmt(a) + ' ÷ ' + b + '\' ile eşittir?',
        H.fmt(a * 100) + ' ÷ ' + H.fmt(b * 100),
        [H.fmt(a * 10) + ' ÷ ' + H.fmt(b * 100), H.fmt(a * 100) + ' ÷ ' + H.fmt(b * 10), H.fmt(a) + ' ÷ ' + H.fmt(b * 100)],
        'Bölümün değişmezliği özelliği: Bölünen ve bölen aynı sayıyla (her ikisi de 100 ile) çarpılırsa bölüm eşit kalır.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 餘數邏輯（去尾法：最多可裝滿）＋ 問餘下多少（注意小數點位置！）
      var cap = H.pick([0.4, 0.6, 0.8]);
      var full = H.ri(6, 14);
      var rem = H.rd(H.pick([0.1, 0.2, 0.3]), 1);
      if (rem >= cap) rem = 0.2;
      var total = H.rd(cap * full + rem, 2);
      return H.mkQ(2, H.pick(H.ADULTS) + ' verilen ' + H.fmt(total) + ' L soya sütü, her biri ' + cap + ' L alacak şekilde şişelere doldurulursa en fazla kaç şişe tamamen dolar? Geriye kaç L soya sütü kalır?',
        full + ' şişe, kalan ' + H.fmt(rem) + ' litre eksik',
        [full + ' şişe, kalan ' + H.fmt(rem * 10) + ' litre eksik', (full + 1) + ' şişe, kalan 0 L', (full - 1) + ' şişe, kalan ' + H.fmt(H.rd(rem + cap, 1)) + ' litre eksik'],
        'Aşağı yuvarlama (tam kısmını alma) ile en fazla ' + full + ' şişe; sık yapılan hata: tam sayıya çevirip hesapladıktan sonra kalanda ondalık noktayı geri koymayı unutarak kalanı ' + H.fmt(rem * 10) + ' L yazmak! Doğru kalan: ' + H.fmt(total) + ' − ' + cap + ' × ' + full + ' = ' + H.fmt(rem) + ' litre.',
        { mode: 'mc', trap: 'Ondalık bölmede kalana ondalık noktayı geri koyma' });
    },
    function () { // T14 餘數邏輯（進一法：最少需要多少個盒）
      var cap = H.pick([0.45, 0.6, 0.75]);
      var full = H.ri(5, 11);
      var extra = H.rd(cap * 0.4, 2);
      var total = H.rd(cap * full + extra, 2);
      var need = full + 1;
      return H.mkQ(2, 'Bir süpermarket ' + H.fmt(total) + ' kg kuruyemişi poşetlere paylaştırıyor. Her poşet en fazla ' + cap + ' kg alabildiğine göre, tüm kuruyemişi paketlemek için en az kaç poşet gerekir?',
        need + ' tane', [full + ' tane', (need + 1) + ' tane', (full - 1) + ' tane'],
        H.fmt(total) + ' ÷ ' + cap + ' = ' + full + ' poşet, kalan ' + H.fmt(extra) + ' kg; kalan kuruyemiş için 1 poşet daha gerekir (yukarı yuvarlama), bu nedenle en az ' + need + ' tane vardır.',
        { mode: 'word', trap: 'Kalan mantığı: Yukarı yuvarlama' });
    },
    function () { // T15 單位混用陷阱（升與毫升 / 米與厘米）
      var totalL = H.rd(H.ri(18, 42) / 10, 1);
      var cupMl = H.pick([200, 250, 300]);
      var full = Math.floor((totalL * 1000) / cupMl);
      return H.mkQ(2, H.pick(H.NAMES) + ' Bir sürahide ' + H.fmt(totalL) + ' L limonlu çay vardır. Her bardağa ' + cupMl + ' mL doldurulursa en fazla kaç bardak tamamen dolar?',
        full + ' bardak', [Math.floor(totalL / cupMl) + ' bardak', (full + 1) + ' bardak', (full * 10) + ' bardak'],
        'Önce birimler eşitlenmelidir: ' + H.fmt(totalL) + ' L = ' + Math.round(totalL * 1000) + ' mL (veya ' + cupMl + ' mL = ' + (cupMl / 1000) + ' L), ardından bölme yapılıp tam kısmı alınarak elde edilen sonuç: ' + full + ' bardak.',
        { mode: 'fill', trap: 'Litre (L) ve mililitre (mL) birimlerini karıştırma' });
    },
    function () { // T16 隱藏數量陷阱（一打 / 半打 ＋ 找回）
      var nm = H.pick(H.NAMES);
      var unit = H.rd(H.ri(22, 48) / 10, 1);
      var cost = H.rd(unit * 12, 1);
      var pay = Math.ceil(cost / 50) * 50;
      if (pay === cost) pay += 50;
      var change = H.rd(pay - cost, 1);
      return H.mkQ(2, nm + ' Bir düzine aynı tükenmez kalemden alındı, ' + pay + ' TL\'lik banknot ödendi ve kasiyer para üstü olarak ' + H.money(change) + ' verdi. Bir tükenmez kalemin ortalama fiyatı kaç TL\'dir? (İşlemi parantez kullanarak yazınız.)',
        H.money(unit), [H.money(H.rd(pay / 12, 1)), H.money(H.rd(cost / 6, 1)), H.money(H.rd(unit + 1, 1))],
        'Gizli miktar "bir düzine = 12 adet". İşlem: (' + pay + ' − ' + H.fmt(change) + ') ÷ 12 = ' + H.fmt(cost) + ' ÷ 12 = ' + H.money(unit) + '。',
        { mode: 'word', trap: 'Gizli miktar (bir düzine = 12) + para üstü' });
    },
    function () { // T17 逆向倍數比較（A 是 B 的 1.5/2.5 倍，求 B）
      var p = H.pickTwo(H.NAMES);
      var mult = H.pick([1.5, 2.5, 1.2, 1.6]);
      var b = H.rd(H.ri(15, 40) / 10, 1);
      var a = H.rd(b * mult, 2);
      return H.mkQ(2, p[0] + ' adlı öğrencinin ağırlık kartında bagajının ' + H.fmt(a) + ' kg olduğu ve bunun tam olarak ' + p[1] + ' adlı kişinin bagaj ağırlığının ' + mult + ' katıdır. ' + p[1] + ' adlı kişinin bagajı kaç kg\'dır?',
        H.fmt(b) + ' kilogram', [H.fmt(H.rd(a * mult, 2)) + ' kilogram', H.fmt(H.rd(a - mult, 2)) + ' kilogram', H.fmt(H.rd(b + 1, 1)) + ' kilogram'],
        'Ters kat karşılaştırması: Büyük olan değerin (' + H.fmt(a) + ') küçük olan değerin ' + mult + ' katı olduğu biliniyorsa, küçük olanı bulmak için bölme yapılır: ' + H.fmt(a) + ' ÷ ' + mult + ' = ' + H.fmt(b) + ' kg ("kat" kelimesini görünce hemen çarpmayınız!).',
        { mode: 'fill', trap: 'Ters kat karşılaştırması' });
    },
    function () { // T18 多餘資訊干擾（價目表混入無關項目）
      var nm = H.pick(H.NAMES);
      var each = H.rd(H.ri(35, 75) / 10, 1);
      var qty = H.ri(4, 8);
      var total = H.rd(each * qty, 1);
      var extraPrice = H.rd(H.ri(125, 245) / 10, 1);
      return H.mkQ(2, 'Bir pastanede bir paket kurabiyenin ağırlığı 0.25 kg, bir kutu çikolatanın fiyatı ' + H.money(extraPrice) + '。' + nm + ' Kırtasiyeden ' + qty + ' paket kurabiye için toplam ' + H.money(total) + ' ödendiğine göre, bir paket kurabiyenin ortalama fiyatı kaç TL\'dir?',
        H.money(each), [H.money(H.rd(total / 0.25, 1)), H.money(H.rd((total + extraPrice) / qty, 1)), H.money(H.rd(each + 0.5, 1))],
        '"0.25 kg" ve "çikolata fiyatı" gereksiz bilgilerdir. Doğrudan toplam tutar ÷ paket sayısı yapılır: ' + H.fmt(total) + ' ÷ ' + qty + ' = ' + H.money(each) + '。',
        { mode: 'fill', trap: 'Gereksiz bilgi çeldiricisi' });
    },

    // --- Stage 3: 2 種高階思維／呈分試挑戰 ---
    function () { // T19 比較兩款包裝「哪款較划算」（單價比較＋節省金額）
      var priceA = H.rd(H.ri(18, 28) * 1.2, 1); // 6盒裝
      var unitA = H.rd(priceA / 6, 2);
      var unitB = H.rd(unitA - H.pick([0.3, 0.4, 0.5]), 2);
      var priceB = H.rd(unitB * 8, 2);
      var diff = H.rd(unitA - unitB, 2);
      return H.mkQ(3, 'Bir süpermarkette aynı marka iki farklı süt paketi satılmaktadır: A paketi 6 kutu ' + H.money(priceA) + ', B paketi 8 kutu ' + H.money(priceB) + '. Daha ucuz olanı almak kutu başına ortalama kaç TL tasarruf sağlar?',
        H.money(diff), [H.money(H.rd(Math.abs(priceB - priceA), 2)), H.money(unitB), H.money(H.rd(diff * 2, 2))],
        'A paketi kutu başına: ' + H.fmt(priceA) + ' ÷ 6 = ' + H.money(unitA) + '; B paketi kutu başına: ' + H.fmt(priceB) + ' ÷ 8 = ' + H.money(unitB) + '; kutu başına tasarruf ' + H.fmt(unitA) + ' − ' + H.fmt(unitB) + ' = ' + H.money(diff) + '。',
        { mode: 'word', trap: 'Farklı paketlerin birim fiyatını karşılaştırma' });
    },
    function () { // T20 兩段式餘料再分裝（先扣已用再除）
      var nm = H.pick(H.ADULTS);
      var total = H.rd(H.ri(52, 88) / 10, 1);
      var used = H.rd(H.ri(12, 24) / 10, 1);
      var rem = H.rd(total - used, 1);
      var pack = 0.4;
      var bags = Math.floor(rem / pack + 1e-9);
      var left = H.rd(rem - bags * pack, 2);
      return H.mkQ(3, nm + ' başlangıçta ' + H.fmt(total) + ' kg unun kek yapmak için ' + H.fmt(used) + ' kg\'ı kullanıldıktan sonra kalan un her biri 0.4 kg olacak şekilde küçük poşetlere doldurulacaktır. En fazla kaç küçük poşet doldurulur? Geriye kaç kg un kalır?',
        bags + ' küçük poşet, kalan ' + H.fmt(left) + ' kilogram',
        [(bags + 1) + ' küçük poşet, kalan 0 kg', bags + ' küçük poşet, kalan ' + H.fmt(H.rd(left * 10, 1)) + ' kilogram', Math.floor(total / pack) + ' küçük poşet, kalan ' + H.fmt(left) + ' kilogram'],
        'Önce kullanılan miktar çıkarılır: ' + H.fmt(total) + ' − ' + H.fmt(used) + ' = ' + H.fmt(rem) + ' kg; ardından bölünür: ' + H.fmt(rem) + ' ÷ 0.4 = ' + bags + ' poşet, kalan ' + H.fmt(left) + ' kg "daha ağırdır".',
        { mode: 'word', trap: 'Önce çıkarma sonra bölme + ondalık kalanda noktayı geri koyma' });
    }
  ];

  // =========================================================================
  // 02. MATH-P6-02-PCT1：百分數認識及與小數、分數互化（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-02-PCT1'] = [
    function () { // T01 兩位百分數化小數
      var p = H.pick([18, 24, 36, 45, 62, 78, 84, 95]);
      return H.mkQ(1, 'verilen ' + p + '% ifadesini ondalık sayıya çevirme:', H.fmt(p / 100, 2), [H.fmt(p / 10, 1), H.fmt(p / 1000, 3), String(p)],
        '"%" işaretini kaldırıp ondalık noktayı iki basamak sola kaydırınız: ' + p + '% = ' + H.fmt(p / 100, 2) + '。', { mode: 'fill' });
    },
    function () { // T02 小數化百分數
      var d = H.pick([0.15, 0.34, 0.56, 0.72, 0.85, 0.92]);
      return H.mkQ(1, 'Verilen ' + d + ' sayısını yüzdeye çevirme:', Math.round(d * 100) + '%', [H.fmt(d * 10) + '%', Math.round(d * 1000) + '%', d + '%'],
        'Ondalık noktayı iki basamak sağa kaydırıp "%" işareti ekleyiniz: ' + d + ' × 100% = ' + Math.round(d * 100) + '%。', { mode: 'fill' });
    },
    function () { // T03 常見分數化百分數
      var pair = H.pick([[1, 4, 25], [3, 4, 75], [2, 5, 40], [3, 5, 60], [4, 5, 80], [3, 20, 15], [7, 20, 35], [9, 25, 36]]);
      return H.mkQ(1, 'Verilen ' + pair[0] + '/' + pair[1] + ' sayısını yüzdeye çevirme:', pair[2] + '%',
        [(pair[2] + 5) + '%', (pair[0] * 10) + '%', (100 - pair[2]) + '%'],
        pair[0] + '/' + pair[1] + ' × 100% = ' + pair[2] + '%。', { mode: 'fill' });
    },
    function () { // T04 百分數化最簡分數
      var p = H.pick([15, 24, 35, 45, 64, 72, 85]);
      var ans = H.frac(p, 100);
      return H.mkQ(1, 'verilen ' + p + '% ifadesini kesre çevirme (sonucu en sade hâline getiriniz):', ans,
        [p + '/100', H.frac(100 - p, 100), p + '/10'],
        p + '% = ' + p + '/100; pay ve payda en büyük ortak bölen (EBOB) ile bölünür: ' + H.gcd(p, 100) + ', sadeleştirince en sade hâli: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 八分之幾化百分數（必背 12.5% 倍數）
      var n = H.pick([1, 3, 5, 7]);
      var pct = H.rd((n * 100) / 8, 1);
      return H.mkQ(1, 'Verilen ' + n + '/8 kesrini yüzdeye çevirme:', H.fmt(pct) + '%',
        [(n * 12) + '%', H.fmt(pct + 10) + '%', H.fmt(pct / 10, 2) + '%'],
        'Unutmayın: 1/8 = 12.5%, dolayısıyla ' + n + '/8 = ' + n + ' × 12.5% = ' + H.fmt(pct) + '%。', { mode: 'mc' });
    },
    function () { // T06 帶分數化百分數（大於 100%）
      var w = H.ri(1, 3);
      var pair = H.pick([[1, 4, 25], [1, 2, 50], [3, 4, 75], [2, 5, 40], [3, 5, 60]]);
      var pct = w * 100 + pair[2];
      return H.mkQ(1, 'Verilen ' + w + ' tam ' + pair[0] + '/' + pair[1] + ' sayısını yüzdeye çevirme:', pct + '%',
        [(w * 10 + pair[2]) + '%', pair[2] + '%', (pct + 10) + '%'],
        'Tam kısım ' + w + ' = ' + (w * 100) + '%, artı ' + pair[0] + '/' + pair[1] + ' = ' + pair[2] + '%, toplam ' + pct + '%。', { mode: 'fill' });
    },
    function () { // T07 大於 1 的小數化百分數
      var d = H.pick([1.05, 1.2, 1.35, 2.08, 2.4, 3.15]);
      var pct = Math.round(d * 100);
      return H.mkQ(1, 'Verilen ' + d + ' sayısını yüzdeye çevirme:', pct + '%',
        [H.fmt(d * 10) + '%', (pct % 100) + '%', (pct * 10) + '%'],
        d + ' × 100% = ' + pct + '% (ondalık nokta iki basamak sağa kaydırılır).', { mode: 'fill' });
    },
    function () { // T08 含小數的百分數化小數（例如 37.5%）
      var p = H.pick([12.5, 37.5, 62.5, 87.5, 4.5, 6.5]);
      var ans = H.fmt(p / 100, 4);
      return H.mkQ(1, 'verilen ' + p + '% ifadesini ondalık sayıya çevirme:', ans,
        [H.fmt(p / 10, 3), H.fmt(p / 1000, 5), String(p)],
        'Ondalık noktayı iki basamak sola kaydırın: ' + p + '% = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 百格圖陰影比例概念
      var shaded = H.ri(18, 86);
      return H.mkQ(1, '100 eş küçük kareden oluşan yüzlük tabloda ' + shaded + ' kare boyanmıştır. Boyanmayan kısım tüm şeklin yüzde kaçıdır?',
        (100 - shaded) + '%', [shaded + '%', (shaded - 10) + '%', (100 - shaded) + '/10'],
        'Sorunun "boyanmayan kısım" sorduğuna dikkat edin: 100 − ' + shaded + ' = ' + (100 - shaded) + ' kare, yani ' + (100 - shaded) + '%。', { mode: 'mc' });
    },
    function () { // T10 整數與百分數互化（1 = 100%）
      var k = H.ri(2, 6);
      return H.mkQ(1, 'Tam sayı olan ' + k + ' ifadesinin yüzde karşılığı:', (k * 100) + '%', [k + '%', (k * 10) + '%', (k * 1000) + '%'],
        '1 = %100, bu nedenle ' + k + ' = ' + (k * 100) + '%。', { mode: 'mc' });
    },
    function () { // T11 百分數加減基本運算
      var a = H.ri(25, 65);
      var b = H.ri(12, 30);
      var ans = a + b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + '% + ' + b + '% = ?', ans + '%', [(a - b) + '%', H.fmt(ans / 100, 2) + '%', (ans + 10) + '%'],
        'İkisi de yüzde olduğu için sayılar doğrudan toplanabilir: ' + a + '% + ' + b + '% = ' + ans + '%。', { mode: 'fill' });
    },
    function () { // T12 1 減去百分數
      var p = H.pick([18, 27, 34, 46, 58, 63, 72]);
      return H.mkQ(1, 'Hesaplayın: 1 − ' + p + '% = ? (Cevabı yüzde olarak yazın)', (100 - p) + '%',
        [(p - 1) + '%', (90 - p) + '%', H.fmt((100 - p) / 100, 2) + '%'],
        'Önce 1\'i %100\'e çevirin, %100 − ' + p + '% = ' + (100 - p) + '%。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 個位百分數化小數（漏補十分位 0 的經典陷阱）
      var p = H.ri(2, 9);
      var ans = '0.0' + p;
      return H.mkQ(2, 'Tek basamaklı yüzde olan "' + p + '%" ondalık gösterim olarak kaçtır?', ans,
        ['0.' + p, '0.00' + p, String(p)],
        'Sık yapılan hata tuzağı: ' + p + '% = ' + p + '/100 = 0.0' + p + ', sakın yalnızca bir basamak kaydırıp 0. ' + p + '(0.' + p + ' ise ' + (p * 10) + '%)。',
        { mode: 'mc', trap: 'Tek basamaklı yüzdede nokta kaydırma ve 0 ekleme' });
    },
    function () { // T14 小於 1% 的百分數化小數（例如 0.5% = 0.005）
      var p = H.pick([0.2, 0.4, 0.5, 0.8]);
      var ans = H.fmt(p / 100, 3);
      return H.mkQ(2, 'verilen ' + p + '% ifadesini ondalık sayıya çevirme:', ans,
        [H.fmt(p / 10, 2), String(p), H.fmt(p / 1000, 4)],
        'Ondalık noktayı iki basamak sola kaydırın: ' + p + '% = ' + ans + ' (sakın yanlışlıkla ' + H.fmt(p / 10, 2) + ')。',
        { mode: 'fill', trap: '%1\'den küçük yüzdeyi ondalığa çevirirken iki 0 ekleme' });
    },
    function () { // T15 除不盡分數化百分數（以帶分數表示，約至最簡）
      var pair = H.pick([[1, 3, '%33 tam 1/3'], [2, 3, '%66 tam 2/3'], [1, 6, '%16 tam 2/3'], [5, 6, '%83 tam 1/3'], [1, 7, '%14 tam 2/7']]);
      return H.mkQ(2, 'Verilen ' + pair[0] + '/' + pair[1] + ' kesrini yüzdeye çevirin (tam sayılı kesir olarak yazın ve en sade hâline getirin):', pair[2],
        ['33%', '66%', '%16 tam 4/6'],
        pair[0] + '/' + pair[1] + ' × 100% = ' + (pair[0] * 100) + '/' + pair[1] + '% = ' + pair[2] + ' (kesir kısmı en sade hâline getirilmelidir).',
        { mode: 'fill', trap: 'Tam bölünmeyen kesri tam sayılı yüzdeye çevirme ve sadeleştirme' });
    },
    function () { // T16 分數、小數、百分數混合排序（全對才給分！）
      var pack = H.pick([
        { arr: ['0.62', '5/8', '60%'], sorted: '60% < 0.62 < 5/8', w1: '60% < 5/8 < 0.62', w2: '0.62 < 60% < 5/8', w3: '5/8 < 0.62 < 60%', note: 'Hepsini yüzdeye çevirin: %60 < %62 < %62.5 (5/8)' },
        { arr: ['7/20', '38%', '0.308'], sorted: '0.308 < 7/20 < 38%', w1: '7/20 < 0.308 < 38%', w2: '0.308 < 38% < 7/20', w3: '38% < 7/20 < 0.308', note: 'Hepsini yüzdeye çevirin: %30.8 < %35 (7/20) < %38' },
        { arr: ['1.08', '1 tam 1/5', '115%'], sorted: '1.08 < %115 < 1 tam 1/5', w1: '1.08 < 1 tam 1/5 < %115', w2: '%115 < 1.08 < 1 tam 1/5', w3: '1 tam 1/5 < %115 < 1.08', note: 'Hepsini yüzdeye çevirin: %108 < %115 < %120 (1 tam 1/5)' }
      ]);
      return H.mkQ(2, '"' + pack.arr.join(', ') + '" ifadelerini küçükten büyüğe sıralayın (tamamı doğru olmalıdır):', pack.sorted,
        [pack.w1, pack.w2, pack.w3], pack.note + ', ardından ilk hâlleriyle sıraya dizin.',
        { mode: 'mc', trap: 'Kesir, ondalık ve yüzde karışık sıralama (tamamı doğru olmalıdır)' });
    },
    function () { // T17 含小數的百分數化最簡分數（例如 12.5% = 1/8, 37.5% = 3/8）
      var pair = H.pick([[12.5, '1/8'], [37.5, '3/8'], [62.5, '5/8'], [87.5, '7/8'], [2.5, '1/40'], [7.5, '3/40']]);
      return H.mkQ(2, 'verilen ' + pair[0] + '% ifadesini en sade kesre çevirin:', pair[1],
        [pair[0] + '/100', '1/4', '3/20'],
        pair[0] + '% = ' + (pair[0] * 10) + '/1000, pay ve payda en sade hâline getirildiğinde ' + pair[1] + '。',
        { mode: 'fill', trap: 'Ondalık yüzdeyi genişletip en sade hâline getirme' });
    },
    function () { // T18 概念判斷：哪一個數與指定值「不相等」（反問陷阱！）
      var pack = H.pick([
        { q: '3/4', eq: ['75%', '0.75', '15/20'], neq: '7.5%' },
        { q: '2/5', eq: ['40%', '0.4', '4/10'], neq: '0.04' },
        { q: '1 tam 1/4', eq: ['125%', '1.25', '5/4'], neq: '12.5%' }
      ]);
      return H.mkQ(2, 'Aşağıdaki sayılardan hangisi "' + pack.q + '" ile [EŞİT DEĞİLDİR]?', pack.neq, pack.eq,
        'Soruda [EŞİT DEĞİLDİR] ifadesine dikkat edin! ' + pack.eq.join(', ') + ' sayılarının hepsi şuna eşittir: ' + pack.q + ', yalnızca ' + pack.neq + ' eşit değildir.',
        { mode: 'mc', trap: '"Eşit değildir" olumsuz ifade tuzağı' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 找介乎兩數之間的百分數
      var lo = H.pick([['1/3', 33.33], ['3/8', 37.5], ['5/8', 62.5]]);
      var ans = lo[0] === '1/3' ? '35%' : (lo[0] === '3/8' ? '39%' : '65%');
      var hi = lo[0] === '1/3' ? '0.38' : (lo[0] === '3/8' ? '2/5' : '0.68');
      return H.mkQ(3, 'Aşağıdaki yüzdelerden hangisinin değeri ' + lo[0] + ' ve ' + hi + ' arasındadır?', ans,
        [lo[0] === '1/3' ? '32%' : '36%', lo[0] === '1/3' ? '38.5%' : '70%', '3.5%'],
        'Karşılaştırmak için iki ucu da yüzdeye çevirin: ' + lo[0] + ' ≈ ' + lo[1] + '%，' + hi + ' = ' + (hi === '2/5' ? '40%' : Math.round(parseFloat(hi) * 100) + '%') + ', yalnızca ' + ans + ' bu aralıktadır.',
        { mode: 'mc', trap: 'Aralık tahmini ve karşılaştırma' });
    },
    function () { // T20 帶分數與百分數混合算式（先統一形式再計）
      var w = H.pick([1, 2]);
      var p = H.pick([25, 40, 60, 75]);
      var addDec = H.pick([0.2, 0.35, 0.5]);
      var ansPct = Math.round((w + p / 100 + addDec) * 100);
      return H.mkQ(3, 'Hesaplayınız: ' + w + ' tam ' + H.frac(p, 100) + ' + ' + addDec + ' − %50 = ? (Cevabı yüzde olarak yazın)',
        (ansPct - 50) + '%', [(ansPct + 50) + '%', (ansPct - 5) + '%', H.fmt((ansPct - 50) / 100, 2) + '%'],
        'Hepsini yüzdeye çevirerek hesaplayın: ' + (w * 100 + p) + '% + ' + Math.round(addDec * 100) + '% − 50% = ' + (ansPct - 50) + '%。',
        { mode: 'word', trap: 'Kesir, ondalık ve yüzde üçlü karma işlem' });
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
      return H.mkQ(1, H.pick(H.CLUBS) + ' Takımda toplam ' + tot + ' üye vardır; üst sınıf öğrencileri bunun ' + pct + '% kadarıdır. Üst sınıflardan kaç üye vardır?',
        H.fmt(ans) + ' kişi', [H.fmt(tot - ans) + ' kişi', H.fmt(ans + 10) + ' kişi', H.fmt(H.rd(tot / pct, 1)) + ' kişi'],
        'Parça = Bütün × Yüzde = ' + tot + ' × ' + pct + '% = ' + H.fmt(ans) + ' kişi.', { mode: 'fill' });
    },
    function () { // T02 求 A 佔 B 的百分之幾
      var tot = H.pick([25, 40, 50, 80, 200]);
      var part = H.rd((tot * H.pick([20, 30, 35, 45, 60, 75])) / 100, 0);
      var pct = H.rd((part / tot) * 100, 1);
      return H.mkQ(1, '6. sınıflardan bir şubede toplam ' + tot + ' öğrenci vardır, bugün ' + part + ' öğrenci sabah töreninde şiir okumuştur. Katılan öğrenciler tüm sınıfın yüzde kaçıdır?',
        H.fmt(pct) + '%', [H.fmt(100 - pct) + '%', H.fmt(pct / 10) + '%', part + '%'],
        'Yüzde oranı = (' + part + ' ÷ ' + tot + ') × 100% = ' + H.fmt(pct) + '%。', { mode: 'fill' });
    },
    function () { // T03 求餘下部分（先減百分率再乘）
      var tot = H.pick([120, 160, 200, 250, 400]);
      var used = H.pick([20, 30, 35, 45, 60]);
      var ans = H.rd(tot * (100 - used) / 100, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' Toplam ' + tot + ' sayfalık bir hikâye kitabının ' + used + '% kadarı okunmuştur. Okunmayan kaç sayfa kalmıştır?',
        H.fmt(ans) + ' sayfa', [H.fmt(tot - ans) + ' sayfa', (100 - used) + ' sayfa', H.fmt(ans + 20) + ' sayfa'],
        'Okunmayan sayfa sayısı = ' + tot + ' × (1 − ' + used + '%) = ' + tot + ' × ' + (100 - used) + '% = ' + H.fmt(ans) + ' sayfa.', { mode: 'word' });
    },
    function () { // T04 增加了 X% 後的新數值
      var orig = H.pick([80, 120, 150, 200, 250, 400]);
      var inc = H.pick([10, 15, 20, 25, 30]);
      var ans = H.rd(orig * (1 + inc / 100), 1);
      return H.mkQ(1, 'Kütüphaneden geçen ay ' + orig + ' kitap ödünç verilmiştir; bu ay ödünç verilen kitap sayısı geçen aya göre ' + inc + '% artmıştır. Bu ay kaç kitap ödünç verilmiştir?',
        H.fmt(ans) + ' kitap', [H.fmt(orig + inc) + ' kitap', H.fmt(H.rd(orig * inc / 100, 1)) + ' kitap', H.fmt(H.rd(orig * (1 - inc / 100), 1)) + ' kitap'],
        'Yeni değer = İlk değer × (1 + ' + inc + '%) = ' + orig + ' × ' + (100 + inc) + '% = ' + H.fmt(ans) + ' kitap.', { mode: 'word' });
    },
    function () { // T05 減少了 X% 後的新數值
      var orig = H.pick([100, 150, 200, 240, 300, 500]);
      var dec = H.pick([10, 15, 20, 25, 30]);
      var ans = H.rd(orig * (1 - dec / 100), 1);
      return H.mkQ(1, 'Okulun bu ayki elektrik tüketimi geçen ayki ' + orig + ' kWh tüketime göre ' + dec + '% azalmıştır. Bu ayki elektrik tüketimi kaç kWh\'tir?',
        H.fmt(ans) + ' kWh', [H.fmt(orig - dec) + ' kWh', H.fmt(H.rd(orig * dec / 100, 1)) + ' kWh', H.fmt(H.rd(orig * (1 + dec / 100), 1)) + ' kWh'],
        'Bu ayki elektrik tüketimi = ' + orig + ' × (1 − ' + dec + '%) = ' + H.fmt(ans) + ' kWh.', { mode: 'fill' });
    },
    function () { // T06 求增加了百分之幾
      var orig = H.pick([40, 50, 80, 100, 200]);
      var pct = H.pick([15, 20, 25, 30, 40]);
      var now = orig + (orig * pct) / 100;
      return H.mkQ(1, 'Bir derginin satış fiyatı başlangıçtaki ' + orig + ' TL\'den ' + now + ' TL\'ye yükselmiştir. Satış fiyatı yüzde kaç artmıştır?',
        pct + '%', [(now - orig) + '%', H.fmt(H.rd(((now - orig) / now) * 100, 1)) + '%', (100 + pct) + '%'],
        'Artış yüzdesi = (Yeni değer − İlk değer) ÷ İlk değer × %100 = (' + now + ' − ' + orig + ') ÷ ' + orig + ' × 100% = ' + pct + '% (payda mutlaka ilk değer olmalıdır!).', { mode: 'fill' });
    },
    function () { // T07 求減少了百分之幾
      var orig = H.pick([50, 80, 100, 200, 250]);
      var pct = H.pick([10, 20, 25, 30, 40]);
      var now = orig - (orig * pct) / 100;
      return H.mkQ(1, 'Barajdaki su miktarı ' + orig + ' on bin m³\'ten ' + now + ' on bin m³\'e düşmüştür. Yüzde kaç azalmıştır?',
        pct + '%', [(orig - now) + '%', (100 - pct) + '%', H.fmt(H.rd(((orig - now) / now) * 100, 1)) + '%'],
        'Azalış yüzdesi = (' + orig + ' − ' + now + ') ÷ ' + orig + ' × 100% = ' + pct + '%。', { mode: 'fill' });
    },
    function () { // T08 及格率／出席率計算
      var tot = H.pick([40, 50, 80, 200]);
      var absent = H.pick([2, 4, 6, 8]);
      var present = tot - absent;
      var rate = H.rd((present / tot) * 100, 1);
      return H.mkQ(1, '6. sınıfta toplam ' + tot + ' öğrenci vardır, bugün ' + absent + ' öğrenci izinli olarak devamsızlık yapmıştır. Bugünkü devam oranı yüzde kaçtır?',
        H.fmt(rate) + '%', [H.fmt(100 - rate) + '%', present + '%', H.fmt(rate - 5) + '%'],
        'Önce derse katılan öğrenci sayısını bulun: ' + tot + ' − ' + absent + ' = ' + present + ' kişi; devam oranı = ' + present + ' ÷ ' + tot + ' × 100% = ' + H.fmt(rate) + '%。', { mode: 'fill' });
    },
    function () { // T09 兩項佔比相加
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = H.pick([25, 30, 35]);
      var p2 = H.pick([15, 20, 25]);
      var ans = H.rd(tot * (p1 + p2) / 100, 0);
      return H.mkQ(1, 'Kitap fuarı standında toplam ' + tot + ' kitap vardır; hikâye kitapları ' + p1 + '%, popüler bilim kitapları ise ' + p2 + '% oranındadır. Bu iki tür kitap toplam kaç tanedir?',
        ans + ' kitap', [H.rd(tot * p1 / 100, 0) + ' kitap', H.rd(tot * (100 - p1 - p2) / 100, 0) + ' kitap', (ans + 20) + ' kitap'],
        'Toplam oran (' + p1 + '% + ' + p2 + '%) = ' + (p1 + p2) + '%, toplam ' + tot + ' × ' + (p1 + p2) + '% = ' + ans + ' kitap.', { mode: 'fill' });
    },
    function () { // T10 兩項佔比之差
      var tot = H.pick([200, 250, 300, 400]);
      var p1 = H.pick([45, 50, 55, 60]);
      var p2 = H.pick([20, 25, 30]);
      var ans = H.rd(tot * (p1 - p2) / 100, 0);
      return H.mkQ(1, 'Okul dikim gününde toplam ' + tot + ' saksı bitki vardır; güller ' + p1 + '%, ayçiçekleri ise ' + p2 + '% oranındadır. Güller ayçiçeklerinden kaç saksı fazladır?',
        ans + ' saksı', [(p1 - p2) + ' saksı', H.rd(tot * (p1 + p2) / 100, 0) + ' saksı', (ans + 10) + ' saksı'],
        'Fark ' + tot + ' × (' + p1 + '% − ' + p2 + '%) = ' + tot + ' × ' + (p1 - p2) + '% = ' + ans + ' saksı.', { mode: 'word' });
    },
    function () { // T11 已知部分與百分率求總數（基本逆推）
      var pct = H.pick([20, 25, 40, 50]);
      var tot = H.pick([80, 120, 160, 200, 240]);
      var part = (tot * pct) / 100;
      return H.mkQ(1, H.pick(H.NAMES) + ' toplam ' + part + ' çıkartma biriktirmiştir; bu sayı tüm setin ' + pct + '% kadarıdır. Tüm sette toplam kaç çıkartma vardır?',
        tot + ' tane', [H.rd(part * pct / 100, 1) + ' tane', (part + pct) + ' tane', (tot + 40) + ' tane'],
        'Bütün = Parça ÷ Yüzde = ' + part + ' ÷ ' + pct + '% = ' + tot + ' tane.', { mode: 'fill' });
    },
    function () { // T12 男生女生比例轉化
      var boysPct = H.pick([42, 45, 48, 55, 58, 62]);
      var tot = H.pick([100, 200, 300]);
      var girls = (tot * (100 - boysPct)) / 100;
      return H.mkQ(1, 'Koroda toplam ' + tot + ' kişi vardır; erkek öğrenciler ' + boysPct + '% oranındadır. Kız öğrenci sayısı kaçtır?',
        girls + ' kişi', [(tot - girls) + ' kişi', (100 - boysPct) + ' kişi', (girls + 10) + ' kişi'],
        'Kızların oranı %100 − ' + boysPct + '% = ' + (100 - boysPct) + '%, kız öğrenci sayısı ' + tot + ' × ' + (100 - boysPct) + '% = ' + girls + ' kişi.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 逆向求原值：A 比 B 多 X%，已知 A 求 B！
      var p = H.pickTwo(H.NAMES);
      var pct = H.pick([20, 25, 50]);
      var b = H.pick([60, 80, 100, 120, 160]);
      var a = b * (1 + pct / 100);
      return H.mkQ(2, p[0] + ' adlı öğrencinin harçlığı ' + a + ' TL\'si var; ' + p[1] + ' fazla ' + pct + '%。' + p[1] + ' adlı öğrencinin harçlığı kaç TL\'dir?',
        b + ' TL', [H.fmt(a * (1 - pct / 100)) + ' TL', (a - pct) + ' TL', H.fmt(a * (1 + pct / 100)) + ' TL'],
        'Sınavların klasik ters karşılaştırma tuzağı! Temel miktar (%100) şudur: ' + p[1] + ', bu nedenle ' + p[0] + ' ise (1 + ' + pct + '%); ' + p[1] + ' için bölme işlemi yapılmalıdır: ' + a + ' ÷ (1 + ' + pct + '%) = ' + b + ' TL (sakın şu işlemi yapmayın: ' + a + ' × (1 − ' + pct + '%)!)。',
        { mode: 'mc', trap: 'Ters karşılaştırma: A, B\'den %X fazlaysa B\'yi bulma' });
    },
    function () { // T14 逆向求原值：A 比 B 少 X%，已知 A 求 B！
      var pct = H.pick([20, 25, 40]);
      var b = H.pick([100, 150, 200, 250]);
      var a = b * (1 - pct / 100);
      return H.mkQ(2, 'Bir spor ayakkabının şimdiki satış fiyatı ' + a + ' TL\'dir ve ilk fiyatına göre ' + pct + '% daha ucuzdur. Bu spor ayakkabının ilk fiyatı kaç TL\'dir?',
        b + ' TL', [H.fmt(a * (1 + pct / 100)) + ' TL', (a + pct) + ' TL', H.fmt(a / (pct / 100)) + ' TL'],
        'Şimdiki fiyat ilk fiyatın (1 − ' + pct + '%) = ' + (100 - pct) + '% kadarıdır; ilk fiyat = ' + a + ' ÷ ' + (100 - pct) + '% = ' + b + ' TL (sakın şimdiki fiyatı doğrudan şu değerle çarpmayın: 1 + ' + pct + '%)。',
        { mode: 'word', trap: 'Ters karşılaştırma: İlk fiyattan %X azsa ilk fiyatı bulma' });
    },
    function () { // T15 「佔餘下的 X%」高年級王牌陷阱！
      var nm = H.pick(H.NAMES);
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = H.pick([20, 25, 40]);
      var p2 = H.pick([25, 50, 60]);
      var rem1 = tot * (100 - p1) / 100;
      var day2 = H.rd(rem1 * p2 / 100, 1);
      var wrong = H.rd(tot * p2 / 100, 1);
      return H.mkQ(2, nm + ' başlangıçta ' + tot + ' TL\'sinin ilk gün ' + p1 + '% kadarını, ikinci gün ise [KALANIN] ' + p2 + '% kadarını harcamıştır. İkinci gün kaç TL harcamıştır?',
        H.fmt(day2) + ' TL', [H.fmt(wrong) + ' TL', H.fmt(rem1 - day2) + ' TL', H.fmt(tot - rem1 + day2) + ' TL'],
        'Klasik tuzak: "Kalanın ' + p2 + '%"! İlk günden sonra kalan ' + tot + ' × (1 − ' + p1 + '%) = ' + rem1 + ' TL\'dir, ikinci gün harcanan ' + rem1 + ' × ' + p2 + '% = ' + H.fmt(day2) + ' TL\'dir (sakın doğrudan şunu kullanmayın: ' + tot + ' × ' + p2 + '%)。',
        { mode: 'word', trap: 'Yüzde "Kalanın %X\'i" tuzağı' });
    },
    function () { // T16 「A 比 B 多 25%，則 B 比 A 少百分之幾？」（基準量轉換！）
      var pack = H.pick([
        { up: 25, down: '20%', w1: '25%', w2: '15%', w3: '75%' },
        { up: 20, down: '%16 tam 2/3', w1: '20%', w2: '25%', w3: '80%' },
        { up: 50, down: '%33 tam 1/3', w1: '50%', w2: '25%', w3: '%66 tam 2/3' }
      ]);
      return H.mkQ(2, 'A sayısı B sayısından ' + pack.up + '% fazla ise B sayısı A sayısından yüzde kaç eksiktir?', pack.down,
        [pack.w1, pack.w2, pack.w3],
        'B = 100 alınırsa A = ' + (100 + pack.up) + '; B, A\'dan şu kadar eksiktir: ' + pack.up + ' ÷ ' + (100 + pack.up) + ' × 100% = ' + pack.down + ' (payda artık A sayısıdır, cevap kesinlikle şu değildir: ' + pack.up + '%!)。',
        { mode: 'mc', trap: 'Temel miktarı (bütünü) karıştırma tuzağı' });
    },
    function () { // T17 多餘資訊干擾 ＋ 求部分百分比
      var apples = H.pick([30, 45, 60]);
      var oranges = H.pick([20, 35, 40]);
      var choc = H.ri(15, 35);
      var fruitTot = apples + oranges;
      var pct = H.rd((apples / fruitTot) * 100, 1);
      return H.mkQ(2, 'Parti masasına ' + apples + ' elma, ' + oranges + ' portakal ve ' + choc + ' adet çikolata konmuştur. Elmalar tüm [MEYVELERİN] yüzde kaçıdır?',
        H.fmt(pct) + '%', [H.fmt(H.rd((apples / (fruitTot + choc)) * 100, 1)) + '%', H.fmt(100 - pct) + '%', apples + '%'],
        'Gereksiz bilgi tuzağı: Çikolata meyve değildir! Toplam meyve sayısı = ' + apples + ' + ' + oranges + ' = ' + fruitTot + ' adet, elmaların oranı ' + apples + ' ÷ ' + fruitTot + ' × 100% = ' + H.fmt(pct) + '%。',
        { mode: 'fill', trap: 'Gereksiz bilgi çeldiricisi (çikolata meyve değildir)' });
    },
    function () { // T18 隱藏數量（兩打 / 一打半）＋ 損壞率
      var dozens = H.pick([2, 3, 4]);
      var total = dozens * 12;
      var badPct = 25;
      var good = (total * 75) / 100;
      return H.mkQ(2, 'Manava ' + dozens + ' düzine yumurta gelmiştir; kontrol edildiğinde ' + badPct + '% kadarının kırık olduğu görülmüştür. Sağlam yumurta sayısı kaçtır?',
        good + ' tane', [(total - good) + ' tane', (dozens * 3) + ' tane', (good + 6) + ' tane'],
        'Önce gizli miktarı dönüştürün: ' + dozens + ' düzine = ' + total + ' adet; sağlam kalanlar 1 − %25 = %75, toplam ' + total + ' × 75% = ' + good + ' tane vardır.',
        { mode: 'fill', trap: 'Gizli miktar (düzine = 12) + Kırılan değil sağlam kalan soruluyor' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 先加價 X% 再減價 X%（必定比原價低！）
      var orig = H.pick([200, 400, 500, 1000]);
      var pct = H.pick([10, 20]);
      var finalP = orig * (1 + pct / 100) * (1 - pct / 100);
      var diffPct = (pct * pct) / 100;
      return H.mkQ(3, 'İlk fiyatı ' + orig + ' TL olan bir spor ayakkabıya önce ' + pct + '%, bir ay sonra da yeni fiyat üzerinden ' + pct + '% indirim yapılıyor. Son satış fiyatı ilk fiyata göre kaç TL ucuzlamıştır?',
        H.fmt(orig - finalP) + ' TL', ['0 TL (ilk fiyatla aynı)', H.fmt(orig * pct / 100) + ' TL', H.fmt(orig - finalP + 10) + ' TL'],
        'Zamdan sonra: ' + orig + ' × (1 + ' + pct + '%) = ' + (orig * (1 + pct / 100)) + ' TL; indirimden sonra: × (1 − ' + pct + '%) = ' + finalP + ' TL, ilk fiyattan ' + (orig - finalP) + ' TL daha ucuz (net düşüş ' + diffPct + '%, kesinlikle aynı kalmaz!).',
        { mode: 'word', trap: 'Aynı yüzdeyle önce artış sonra azalış her zaman düşer' });
    },
    function () { // T20 兩次「餘下百分比」逆推原總數
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = 20; // 餘 80%
      var p2 = 25; // 餘 80% * 75% = 60%
      var left = (tot * 60) / 100;
      return H.mkQ(3, H.pick(H.NAMES) + ' Harçlığının ' + p1 + '%\'lik kısmıyla kitap, kalanının ' + p2 + '%\'lik kısmıyla kırtasiye alıyor, geriye ' + left + ' TL kalıyor. Başlangıçta kaç TL\'si vardı? (İşlemi göstererek hesaplayınız)',
        tot + ' TL', [H.fmt(H.rd(left / 0.55, 1)) + ' TL', (left * 2) + ' TL', (tot + 50) + ' TL'],
        'Kalan tüm paranın (1 − %20) × (1 − %25) = %80 × %75 = %60\'ıdır; başlangıç parası = ' + left + ' ÷ 60% = ' + tot + ' TL (sakın 1 − %20 − %25 = %55 şeklinde çıkarmayın).',
        { mode: 'word', trap: '"Kalanın %X\'i" ile toplamı tersten bulma' });
    }
  ];

  // =========================================================================
  // 04. MATH-P6-04-DISCOUNT：折扣與日常百分比應用（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-04-DISCOUNT'] = [
    function () { // T01 基本幾折求售價（八折 / 七折 / 九折）
      var disc = H.pick([[8, '%20 indirim', 0.8], [7, '%30 indirim', 0.7], [9, '%10 indirim', 0.9], [6, '%40 indirim', 0.6]]);
      var mp = H.pick([120, 150, 200, 250, 320, 400]);
      var sp = H.rd(mp * disc[2], 1);
      return H.mkQ(1, 'Bir ' + H.pick(H.ITEMS_SPORT) + ' Etiket fiyatı ' + mp + ' TL olan ürün şimdi ' + disc[1] + ' ile satılıyor, indirimli satış fiyatı kaç TL\'dir?',
        H.money(sp), [H.money(mp - sp), H.money(mp - disc[0] * 10), H.money(sp + 20)],
        disc[1] + ' Yani etiket fiyatının ' + (disc[2] * 100) + '%\'lik kısmına satılır: ' + mp + ' × ' + (disc[2] * 100) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位折扣（八五折 / 七五折 / 九五折）
      var disc = H.pick([['%15 indirim', 0.85], ['%25 indirim', 0.75], ['%5 indirim', 0.95], ['%35 indirim', 0.65]]);
      var mp = H.pick([160, 200, 240, 320, 400]);
      var sp = H.rd(mp * disc[1], 1);
      return H.mkQ(1, H.pick(H.SHOPS) + ' Büyük indirimde asıl fiyatı ' + mp + ' TL olan tüm ürünlerde ' + disc[0] + ' uygulanıyor, yeni satış fiyatı kaç TL\'dir?',
        H.money(sp), [H.money(mp - sp), H.money(H.rd(mp * (disc[1] - 0.1), 1)), H.money(sp + 15)],
        disc[0] + ' = ' + Math.round(disc[1] * 100) + '%; satış fiyatı = ' + mp + ' × ' + Math.round(disc[1] * 100) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T03 求便宜了（節省了）多少元
      var disc = H.pick([['%20 indirim', 0.8], ['%30 indirim', 0.7], ['%15 indirim', 0.85], ['%25 indirim', 0.75]]);
      var mp = H.pick([120, 200, 280, 360, 400]);
      var save = H.rd(mp * (1 - disc[1]), 1);
      return H.mkQ(1, 'İlk fiyatı ' + mp + ' TL olan mont şimdi ' + disc[0] + ' ile satılıyor, bu montu alan müşteri kaç TL tasarruf eder?',
        H.money(save), [H.money(mp - save), H.money(save + 10), H.money(H.rd(save / 2, 1))],
        'Tasarruf tutarı = Etiket fiyatı × (1 − ' + Math.round(disc[1] * 100) + '%) = ' + mp + ' × ' + Math.round((1 - disc[1]) * 100) + '% = ' + H.money(save) + '。', { mode: 'fill' });
    },
    function () { // T04 已知原價與售價求折扣（幾折）
      var pair = H.pick([[0.8, '%20 indirim'], [0.7, '%30 indirim'], [0.75, '%25 indirim'], [0.85, '%15 indirim'], [0.6, '%40 indirim']]);
      var mp = H.pick([100, 200, 400]);
      var sp = mp * pair[0];
      return H.mkQ(1, 'Asıl fiyatı ' + mp + ' TL olan spor ayakkabı şimdi ' + sp + ' TL\'ye satılıyor, bu spor ayakkabı yüzde kaç indirimle satılmıştır?',
        pair[1], ['%80 indirim', '%70 indirim', pair[1] === '%20 indirim' ? '%25 indirim' : '%20 indirim'],
        'Ödenen oran = Satış Fiyatı ÷ Asıl Fiyat × %100 = ' + sp + ' ÷ ' + mp + ' × 100% = ' + Math.round(pair[0] * 100) + '%, yani ' + pair[1] + '。', { mode: 'mc' });
    },
    function () { // T05 買多件折實總價
      var nm = H.pick(H.NAMES);
      var item = H.pick(H.ITEMS_STATIONERY);
      var mp = H.pick([20, 25, 30, 40]);
      var qty = H.ri(3, 6);
      var disc = H.pick([['%20 indirim', 0.8], ['%10 indirim', 0.9]]);
      var ans = H.rd(mp * qty * disc[1], 1);
      return H.mkQ(1, 'Bir adet ' + item + ' Etiket fiyatı ' + mp + ' TL\'si, ' + nm + ' Kırtasiyeden ' + qty + ' adet alıp ' + disc[0] + ' indiriminden yararlanırsa toplam kaç TL öder?',
        H.money(ans), [H.money(mp * qty), H.money(mp * qty - ans), H.money(ans + mp)],
        'Toplam tutar = ' + mp + ' × ' + qty + ' × ' + Math.round(disc[1] * 100) + '% = ' + H.money(ans) + '。', { mode: 'word' });
    },
    function () { // T06 銀行單利息（1 年）
      var p = H.pick([2000, 4000, 5000, 8000, 10000]);
      var r = H.pick([2, 3, 4, 5]);
      var inter = (p * r) / 100;
      return H.mkQ(1, H.pick(H.ADULTS) + ' verilen ' + p + ' TL bankaya yatırılıyor, yıllık faiz oranı ' + r + '%, 1 yıl sonunda kaç TL faiz elde edilir?',
        inter + ' TL', [(p + inter) + ' TL', (inter * 10) + ' TL', (inter / 2) + ' TL'],
        'Basit faiz = Anapara × Yıllık faiz oranı × Yıl sayısı = ' + p + ' × ' + r + '% × 1 = ' + inter + ' TL.', { mode: 'fill' });
    },
    function () { // T07 銀行本利和（2 年）
      var p = H.pick([5000, 6000, 8000, 10000]);
      var r = H.pick([2, 3, 4]);
      var inter = (p * r * 2) / 100;
      return H.mkQ(1, H.pick(H.ADULTS) + ' verilen ' + p + ' TL bankaya 2 yıllık vadeli mevduata yatırılıyor, yıllık faiz oranı ' + r + '%, vade sonunda anapara ile birlikte toplam kaç TL çekilebilir?',
        (p + inter) + ' TL', [inter + ' TL', (p + inter / 2) + ' TL', (p + inter * 2) + ' TL'],
        '2 yıllık faiz = ' + p + ' × ' + r + '% × 2 = ' + inter + ' TL; toplam tutar = ' + p + ' + ' + inter + ' = ' + (p + inter) + ' TL.', { mode: 'word' });
    },
    function () { // T08 盈利與成本（賺 X%）
      var cost = H.pick([80, 120, 150, 200, 300]);
      var prof = H.pick([15, 20, 25, 30]);
      var sp = H.rd(cost * (1 + prof / 100), 1);
      return H.mkQ(1, 'Oyuncakçı maliyet fiyatı ' + cost + ' TL olan bir maket kutusu alıyor ve ' + prof + '% kâr ile satıyor. Satış fiyatı kaç TL\'dir?',
        H.money(sp), [H.money(sp - cost), H.money(cost + prof), H.money(H.rd(cost * (1 - prof / 100), 1))],
        'Satış fiyatı = Maliyet × (1 + ' + prof + '%) = ' + cost + ' × ' + (100 + prof) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T09 虧蝕計算（蝕 X%）
      var cost = H.pick([100, 150, 200, 250, 400]);
      var loss = H.pick([10, 15, 20, 30]);
      var sp = H.rd(cost * (1 - loss / 100), 1);
      return H.mkQ(1, 'Dükkan sahibi ' + cost + ' TL\'ye bir ürün alıyor, tasfiye sırasında ' + loss + '% zararla satıyor. Bu ürünün satış fiyatı kaç TL\'dir?',
        H.money(sp), [H.money(cost - sp), H.money(cost - loss), H.money(H.rd(cost * (1 + loss / 100), 1))],
        'Satış fiyatı = ' + cost + ' × (1 − ' + loss + '%) = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T10 餐廳加一服務費（香港日常必考！）
      var bill = H.pick([120, 150, 180, 240, 300, 360]);
      var total = H.rd(bill * 1.1, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' Bir aile restoranda öğle yemeği yiyor, yemeklerin toplam ilk fiyatı ' + bill + ' TL, ayrıca "%10 servis ücreti" ödemeleri gerekiyor. Toplam hesap kaç TL\'dir?',
        H.money(total), [H.money(bill * 0.1), H.money(bill + 1), H.money(bill + 10)],
        '%10 servis ücreti = ' + bill + ' × 10% = ' + (bill * 0.1) + ' TL; toplam hesap = ' + bill + ' × (1 + 10%) = ' + H.money(total) + '。', { mode: 'fill' });
    },
    function () { // T11 折扣後找回金額
      var mp = H.pick([120, 160, 180, 220]);
      var sp = H.rd(mp * 0.75, 1);
      var pay = 200;
      var chg = H.rd(pay - sp, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' Etiket fiyatı ' + mp + ' TL olan ve şu an %25 indirimle satılan bir okul çantası aldı, 200 TL kâğıt para ödedi. Kaç TL para üstü almalıdır?',
        H.money(chg), [H.money(sp), H.money(200 - mp), H.money(chg + 10)],
        'İndirimli fiyat = ' + mp + ' × 75% = ' + H.money(sp) + '; para üstü = 200 − ' + H.fmt(sp) + ' = ' + H.money(chg) + '。', { mode: 'word' });
    },
    function () { // T12 買二送一 / 買三送一相等於幾折
      var pack = H.pick([
        { txt: '3 al 1 bedava', ans: '%25 indirim', w: ['%70 indirim', '%75 indirim', '%33 indirim'], note: '3 adet ödeyip 4 adet alma: 3 ÷ 4 = %75 (%25 indirim)' },
        { txt: '4 al 1 bedava', ans: '%20 indirim', w: ['%80 indirim', '%25 indirim', '%15 indirim'], note: '4 adet ödeyip 5 adet alma: 4 ÷ 5 = %80 (%20 indirim)' },
        { txt: '1 al 1 bedava', ans: '%50 indirim', w: ['%90 indirim', '%10 indirim', '%25 indirim'], note: '1 adet ödeyip 2 adet alma: 1 ÷ 2 = %50 (%50 indirim)' }
      ]);
      return H.mkQ(1, 'Süpermarketteki içeceklerde "' + pack.txt + '" kampanyası var (her şişe aynı fiyat), bu kampanya yüzde kaç indirime denk gelir?',
        pack.ans, pack.w, pack.note + '。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 中文「八折」vs 英文「20% OFF」混淆陷阱！
      var offPct = H.pick([20, 25, 30, 15]);
      var mp = H.pick([200, 300, 400]);
      var sp = H.rd(mp * (100 - offPct) / 100, 1);
      return H.mkQ(2, 'AVM afişinde "Tüm ürünlerde ' + offPct + '% OFF" yazıyor. Etiket fiyatı ' + mp + ' TL olan bir sweatshirt\'ün indirimli satış fiyatı kaç TL\'dir?',
        H.money(sp), [H.money(mp - sp), H.money(mp - offPct), H.money(sp + 20)],
        'Yaygın indirim tuzağı! "' + offPct + '% OFF" demek ' + offPct + '% düşmek demektir (yani ' + (100 - offPct) + '% ödenir), kesinlikle çarpı ' + offPct + '% değildir! Satış fiyatı = ' + mp + ' × (1 − ' + offPct + '%) = ' + H.money(sp) + '。',
        { mode: 'mc', trap: 'Ödenen yüzde ile "% OFF" farkı' });
    },
    function () { // T14 已知折實價反推標價（除法！）
      var disc = H.pick([['%20 indirim', 0.8], ['%25 indirim', 0.75], ['%40 indirim', 0.6]]);
      var mp = H.pick([160, 200, 240, 320, 400]);
      var sp = H.rd(mp * disc[1], 1);
      return H.mkQ(2, 'Bir valiz ' + disc[0] + ' ile satılıyor, indirimli satış fiyatı ' + H.money(sp) + '. Asıl (etiket) fiyatı kaç TL\'dir?',
        mp + ' TL', [H.money(H.rd(sp * (2 - disc[1]), 1)), H.money(H.rd(sp * disc[1], 1)), (mp + 40) + ' TL'],
        'Asıl fiyat = İndirimli fiyat ÷ Ödenen oran = ' + H.fmt(sp) + ' ÷ ' + Math.round(disc[1] * 100) + '% = ' + mp + ' TL.',
        { mode: 'fill', trap: 'İndirimli fiyattan etiket fiyatını tersten bulma' });
    },
    function () { // T15 已知「便宜了多少元」反推標價！
      var disc = H.pick([['%20 indirim', 0.8, 20], ['%25 indirim', 0.75, 25], ['%30 indirim', 0.7, 30]]);
      var mp = H.pick([200, 300, 400, 500]);
      var save = (mp * disc[2]) / 100;
      return H.mkQ(2, 'Ciltli bir sözlük ' + disc[0] + ' ile satılıyor, etiket fiyatından ' + save + ' TL daha ucuzdur. Bu sözlüğün etiket fiyatı kaç TL\'dir?',
        mp + ' TL', [H.fmt(H.rd(save / disc[1], 1)) + ' TL', (save * 2) + ' TL', (mp - save) + ' TL'],
        'Soruyu okuma anahtarı: ' + save + ' TL "indirim miktarı"dır, indirim oranına (1 − ' + Math.round(disc[1] * 100) + '%) = ' + disc[2] + '%\'ye karşılık gelir! Etiket fiyatı = ' + save + ' ÷ ' + disc[2] + '% = ' + mp + ' TL.',
        { mode: 'word', trap: 'Tasarruf miktarından asıl fiyatı bulma' });
    },
    function () { // T16 疊加折扣「折上折」（八折後會員再九折 ≠ 七折！）
      var mp = H.pick([200, 300, 400, 500]);
      var sp = H.rd(mp * 0.8 * 0.9, 1);
      var wrong = H.rd(mp * 0.7, 1);
      return H.mkQ(2, 'Etiket fiyatı ' + mp + ' TL olan şişme mont önce %20 indirimle satılıyor, üyelere ek %10 indirim ("indirim üstüne indirim") uygulanıyor. Üye son olarak kaç TL öder?',
        H.money(sp), [H.money(wrong), H.money(mp * 0.8), H.money(mp - sp)],
        'Üst üste indirim tuzağı: %20 sonra %10 indirim = × %80 × %90 = %72 (%28 indirim) olur, kesinlikle %30 indirim (%70) değildir! Satış fiyatı = ' + mp + ' × 80% × 90% = ' + H.money(sp) + '。',
        { mode: 'mc', trap: 'Üst üste indirim' });
    },
    function () { // T17 隱藏時間單位（半年 = 0.5 年）單利息計算
      var p = H.pick([4000, 6000, 8000, 12000]);
      var r = H.pick([3, 4, 5]);
      var inter = (p * r * 0.5) / 100;
      return H.mkQ(2, H.pick(H.ADULTS) + ' verilen ' + p + ' TL bankaya yatırılıyor, yıllık faiz oranı ' + r + '%, "yarım yıl" mevduat sonunda kaç TL faiz elde edilir?',
        inter + ' TL', [(inter * 2) + ' TL', (inter * 12) + ' TL', (p + inter) + ' TL'],
        'Gizli zaman tuzağı: "Yarım yıl" = 0.5 yıl (6/12 yıl)! Faiz = ' + p + ' × ' + r + '% × 0.5 = ' + inter + ' TL (sakın 0.5 ile çarpmayı unutmayın).',
        { mode: 'fill', trap: 'Gizli miktar: Yarım yıl = 0.5 yıl' });
    },
    function () { // T18 比較哪個優惠較抵（「七五折」vs「20% OFF」vs「滿額減」）
      var mp = 400;
      return H.mkQ(2, 'Etiket fiyatı 400 TL olan aynı okul çantası dört mağazada farklı indirimlerle satılıyor. Hangi mağazada indirimli fiyat [EN UCUZ]dur?',
        'C Mağazası: %30 İNDİRİM',
        ['A Mağazası: %25 indirim', 'B Mağazası: %20 İNDİRİM', 'D Mağazası: %20 indirim sonrası 25 TL daha indirim'],
        'Tek tek hesaplayalım: A Mağazası 400×%75=300 TL; B Mağazası 400×%80=320 TL; C Mağazası 400×%70=280 TL; D Mağazası 400×%80−25=295 TL; dolayısıyla C Mağazası en ucuzdur!',
        { mode: 'mc', trap: 'Dört mağazanın indirim karşılaştırması' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 標價、折扣與成本盈利綜合（呈分試壓軸題！）
      var cost = H.pick([100, 150, 200, 250]);
      var mp = cost * 1.5; // 標價比成本高 50%
      var sp = mp * 0.8;   // 八折出售 -> 1.2 * cost = 賺 20%
      var profit = sp - cost;
      return H.mkQ(3, 'Mağaza sahibi maliyeti ' + cost + ' TL olan bir kulaklık alıyor, önce maliyetin %50 fazlasına etiket fiyatı belirliyor, ardından %20 indirimle satıyor. Bu kulaklıktan son olarak kaç TL kâr elde edilmiştir? (Veya yüzde kaç kâr edilmiştir?)',
        'Kâr: ' + profit + ' TL (%20)',
        ['Kâr: ' + (mp - cost) + ' TL (%30)', 'Zarar: ' + profit + ' TL', 'Ne kâr ne zarar (0 TL)'],
        'Adımlar: (1) Etiket fiyatı = ' + cost + ' × (1 + 50%) = ' + mp + ' TL; (2) Satış fiyatı = ' + mp + ' × 80% = ' + sp + ' TL; (3) Kâr = ' + sp + ' − ' + cost + ' = ' + profit + ' TL (%20).',
        { mode: 'word', trap: 'Maliyet→Etiket fiyatı→İndirim→Net kâr' });
    },
    function () { // T20 先折扣再加一服務費（香港酒樓／餐廳實戰題）
      var bill = H.pick([200, 300, 400, 500]);
      var discSp = bill * 0.8;
      var svc = bill * 0.1; // 香港餐廳常見按原價計加一！
      var total = discSp + svc;
      return H.mkQ(3, 'Restoranda yemeğin ilk fiyatı ' + bill + ' TL\'dir; üyelere yemekte %20 indirim uygulanıyor ancak "%10 servis ücreti" [İLK FİYAT] üzerinden hesaplanıyor. Toplam hesap kaç TL\'dir?',
        total + ' TL', [(discSp * 1.1) + ' TL', (bill * 0.9) + ' TL', (discSp + 10) + ' TL'],
        'Yaygın soru okuma tuzağı: Servis ücreti ilk fiyat üzerinden hesaplanır! İndirimli yemek fiyatı = ' + bill + ' × 80% = ' + discSp + ' TL, %10 servis ücreti = ' + bill + ' × 10% = ' + svc + ' TL, toplam = ' + total + ' TL.',
        { mode: 'word', trap: 'Servis ücreti ilk fiyattan hesaplanır' });
    }
  ];

  // =========================================================================
  // 05. MATH-P6-05-EQUATION2：簡易方程（二）（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-05-EQUATION2'] = [
    function () { // T01 ax + b = c
      var a = H.ri(2, 7), x = H.ri(4, 15), b = H.ri(3, 19), c = a * x + b;
      return H.mkQ(1, 'Denklemi çöz: ' + a + 'x + ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + (x + 2), 'x = ' + Math.round((c + b) / a), 'x = ' + (c - b)],
        'Önce toplama/çıkarmayı yok et: ' + a + 'x = ' + c + ' − ' + b + ' = ' + (c - b) + '; sonra çarpma/bölmeyi yok et: x = ' + (c - b) + ' ÷ ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T02 ax - b = c
      var a = H.ri(2, 8), x = H.ri(5, 16), b = H.ri(4, 18), c = a * x - b;
      return H.mkQ(1, 'Denklemi çöz: ' + a + 'x − ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + Math.max(1, Math.round((c - b) / a)), 'x = ' + (x + 3), 'x = ' + (c + b)],
        'Her iki tarafa ' + b + ' , sonuç ' + a + 'x = ' + (c + b) + ' ekle, sonra her iki tarafı ' + a + ' ile böl: x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T03 x / a + b = c
      var a = H.ri(2, 6), q = H.ri(3, 10), x = a * q, b = H.ri(4, 15), c = q + b;
      return H.mkQ(1, 'Denklemi çöz: x/' + a + ' + ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + q, 'x = ' + ((c + b) * a), 'x = ' + (x + a)],
        'Önce çıkar: ' + b + ' , sonuç x/' + a + ' = ' + q + ', ardından çarpı ' + a + ' ile böl: x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T04 x / a - b = c
      var a = H.ri(3, 7), q = H.ri(6, 12), x = a * q, b = H.ri(2, 5), c = q - b;
      return H.mkQ(1, 'Denklemi çöz: x/' + a + ' − ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + ((c - b) * a), 'x = ' + q, 'x = ' + (x - a)],
        'Önce ekle: ' + b + ' , sonuç x/' + a + ' = ' + q + ', ardından çarpı ' + a + ' ile böl: x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T05 a(x + b) = c（括號方程）
      var a = H.ri(2, 6), x = H.ri(4, 14), b = H.ri(2, 9), c = a * (x + b);
      return H.mkQ(1, 'Denklemi çöz: ' + a + '(x + ' + b + ') = ' + c, 'x = ' + x,
        ['x = ' + (x + b), 'x = ' + Math.round((c - b) / a), 'x = ' + (x + 2)],
        'Önce tüm parantezi tek bir grup olarak gör, her iki tarafı ' + a + ' ile böl → x + ' + b + ' = ' + (x + b) + ', dolayısıyla x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T06 a(x - b) = c（括號方程）
      var a = H.ri(3, 7), x = H.ri(8, 18), b = H.ri(2, 6), c = a * (x - b);
      return H.mkQ(1, 'Denklemi çöz: ' + a + '(x − ' + b + ') = ' + c, 'x = ' + x,
        ['x = ' + (x - b), 'x = ' + (x - 2 * b), 'x = ' + Math.round((c + b) / a)],
        'Her iki tarafı ' + a + ' sayısına bölersek x − ' + b + ' = ' + (x - b) + ' olduğunu buluruz; sonra ' + b + ' ile böl: x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T07 合併同類項 ax + bx = c
      var a = H.ri(2, 5), b = H.ri(2, 4), x = H.ri(4, 14), c = (a + b) * x;
      return H.mkQ(1, 'Denklemi çöz: ' + a + 'x + ' + b + 'x = ' + c, 'x = ' + x,
        ['x = ' + (x + 2), 'x = ' + Math.round(c / a), 'x = ' + (a + b)],
        'Önce benzer terimleri birleştirelim: (' + a + ' + ' + b + ')x = ' + (a + b) + 'x = ' + c + ', dolayısıyla x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T08 合併同類項 ax - bx = c
      var b = H.ri(2, 4), a = b + H.ri(2, 4), x = H.ri(5, 16), c = (a - b) * x;
      return H.mkQ(1, 'Denklemi çöz: ' + a + 'x − ' + b + 'x = ' + c, 'x = ' + x,
        ['x = ' + Math.round(c / (a + b)), 'x = ' + (x + 3), 'x = ' + (a - b)],
        'Önce birleştirelim: ' + (a - b) + 'x = ' + c + '，x = ' + c + ' ÷ ' + (a - b) + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T09 含分數系數的方程 (2/3)x = c
      var num = H.pick([2, 3, 4]), den = num + H.pick([1, 2, 3]);
      var g = H.gcd(num, den); num /= g; den /= g;
      var k = H.ri(3, 9), x = den * k, c = num * k;
      return H.mkQ(1, 'Denklemi çöz: ' + num + '/' + den + ' x = ' + c, 'x = ' + x,
        ['x = ' + Math.round((c * num) / den), 'x = ' + (c + den), 'x = ' + (x + den)],
        'Her iki tarafı tersiyle çarpalım: ' + den + '/' + num + '：x = ' + c + ' × ' + den + ' ÷ ' + num + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T10 含百分數的方程 (1 + 20%)x = c
      var p = H.pick([20, 25, 50]);
      var x = H.pick([40, 60, 80, 120]);
      var c = x * (1 + p / 100);
      return H.mkQ(1, 'Denklemi çözün: (1 + ' + p + '%) y = ' + c, 'y = ' + x,
        ['y = ' + H.rd(c * (1 - p / 100), 1), 'y = ' + (c - p), 'y = ' + (x + 20)],
        (100 + p) + '% y = ' + c + '，y = ' + c + ' ÷ ' + ((100 + p) / 100) + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T11 購物列方程應用題
      var nm = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var qty = H.ri(3, 6), unit = H.ri(8, 24), extra = H.ri(12, 35), tot = qty * unit + extra;
      return H.mkQ(1, nm + ' Kırtasiyeden ' + qty + ' adet aynı ' + item + ' ve fiyatı ' + extra + ' TL olan bir kalemlik için toplam ' + tot + ' TL ödedi. Her bir ' + item + ' kaç TL\'dir? (Denklem kurarak çözmelisiniz)',
        unit + ' TL', [Math.round((tot + extra) / qty) + ' TL', (unit + 2) + ' TL', (tot - extra) + ' TL'],
        'Her bir ' + item + ' x TL olsun: ' + qty + 'x + ' + extra + ' = ' + tot + ', buradan x = ' + unit + '. Cevap: Her birinin fiyatı ' + unit + ' TL.', { mode: 'word' });
    },
    function () { // T12 長方形周界列方程求闊
      var L = H.ri(12, 24), W = H.ri(5, 11), P = 2 * (L + W);
      return H.mkQ(1, 'Dikdörtgen şeklindeki bir çiçek tarhının çevresi ' + P + ' m, uzunluğu ' + L + ' m olduğuna göre genişliği kaç m\'dir? (Denklem kurarak çözmelisiniz)',
        W + ' metre', [(P - L) + ' metre', (P / 2 + L) + ' metre', (W + 2) + ' metre'],
        'Genişliğe y m diyelim: 2(' + L + ' + y) = ' + P + '，' + L + ' + y = ' + (P / 2) + '，y = ' + W + '。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 陷阱：題目求「2x + 3」或「x + 5」而非 x！
      var a = H.ri(3, 6), x = H.ri(4, 12), b = H.ri(5, 14), c = a * x - b;
      var askAdd = H.ri(4, 9);
      var ans = x + askAdd;
      return H.mkQ(2, 'Eğer ' + a + 'x − ' + b + ' = ' + c + ' ise "x + ' + askAdd + '" değeri kaçtır?',
        String(ans), [String(x), String(ans + 2), String(Math.max(1, x - askAdd))],
        'Soru tuzağı! Önce x = ' + x + ' bulunur, ancak soruda x + ' + askAdd + ' soruluyor, x\'i bulup bırakmayın! Cevap = ' + x + ' + ' + askAdd + ' = ' + ans + '。',
        { mode: 'mc', trap: 'x\'i bulduktan sonra cebirsel ifadenin değerini hesaplamak için yerine koyma' });
    },
    function () { // T14 逆向方程：減數是未知數（c - ax = b）
      var a = H.ri(2, 5), x = H.ri(3, 9), b = H.ri(8, 22), c = a * x + b;
      return H.mkQ(2, 'Denklemi çöz: ' + c + ' − ' + a + 'k = ' + b, 'k = ' + x,
        ['k = ' + Math.round((c + b) / a), 'k = ' + (x + 2), 'k = ' + (c - b)],
        'Bilinmeyen eksi işaretinin arkasındayken sakın ' + c + ' ve ' + b + ' sayılarını toplamayın! ' + a + 'k = ' + c + ' − ' + b + ' = ' + (c - b) + ', dolayısıyla k = ' + x + '。',
        { mode: 'fill', trap: 'Bilinmeyenin çıkan konumunda olması' });
    },
    function () { // T15 逆向比較倍數應用題（必須列方程）
      var p = H.pickTwo(H.NAMES);
      var m = H.ri(2, 4), less = H.ri(5, 15), b = H.ri(14, 30), a = m * b - less;
      return H.mkQ(2, p[0] + ' Toplam ' + a + ' çıkartması var. Bu sayı, ' + p[1] + ' elindekinin ' + m + ' katı eksi ' + less + ' tane. ' + p[1] + ' kaç çıkartmaya sahiptir? (Denklem kurarak çözmelisiniz)',
        b + ' tane', [Math.round((a - less) / m) + ' tane', (a * m - less) + ' tane', (b + 4) + ' tane'],
        'Varsayalım ki ' + p[1] + ' kişisinin x çıkartması olsun: ' + m + 'x − ' + less + ' = ' + a + '，' + m + 'x = ' + (a + less) + '，x = ' + b + ' (Sakın "eksik/az" kelimesini görünce hemen çıkarma yapmayın!).',
        { mode: 'word', trap: 'Ters karşılaştırma: B\'nin N katından X eksik verildiğinde B\'yi bulma' });
    },
    function () { // T16 隱藏數量（主角和 N 位朋友 ＝ N+1 人！）
      var nm = H.pick(H.NAMES), friends = H.ri(3, 5), people = friends + 1;
      var each = H.ri(28, 55), disc = H.ri(12, 30), paid = people * each - disc;
      return H.mkQ(2, nm + ' ve ' + friends + ' arkadaşıyla birlikte aynı öğle yemeği menüsünden sipariş verdi; ' + disc + ' TL\'lik indirim kuponu kullandıktan sonra toplam ' + paid + ' TL ödediler. Her bir menünün normal fiyatı kaç TL\'dir? (Denklem kurarak çözmelisiniz)',
        each + ' TL', [Math.round((paid + disc) / friends) + ' TL', Math.round((paid - disc) / people) + ' TL', (each + 5) + ' TL'],
        'Gizli kişi sayısı tuzağı: "' + nm + ' ve ' + friends + ' arkadaş" toplam ' + people + ' kişi demektir! Her menünün normal fiyatına x TL diyelim: ' + people + 'x − ' + disc + ' = ' + paid + ', buradan x = ' + each + '。',
        { mode: 'word', trap: 'Gizli miktar: Ana kişi ve N arkadaşı toplam N+1 kişidir' });
    },
    function () { // T17 梯形面積列方程求上底（忘乘 2 陷阱）
      var a = H.ri(6, 12), b = H.ri(14, 22), h = H.pick([6, 8, 10]), area = ((a + b) * h) / 2;
      return H.mkQ(2, 'Bir yamuğun alanı ' + area + ' cm², alt tabanı ' + b + ' cm, yüksekliği ise ' + h + ' cm ise üst tabanı kaç cm\'dir? (Denklem kurarak çözmelisiniz)',
        a + ' cm', [Math.max(1, Math.round(area / h - b)) + ' cm', (a + 4) + ' cm', (b - a) + ' cm'],
        'Üst tabana y cm diyelim: (y + ' + b + ') × ' + h + ' ÷ 2 = ' + area + ', önce 2 ile çarparsak (y + ' + b + ') × ' + h + ' = ' + (area * 2) + ', buradan y = ' + a + ' cm。',
        { mode: 'word', trap: 'Yamuk alanı formülünde ters işlem yaparken 2 ile çarpmayı unutma' });
    },
    function () { // T18 和倍問題（x + nx = 總數）
      var p = H.pickTwo(H.NAMES);
      var m = H.ri(2, 4), b = H.ri(12, 28), tot = (m + 1) * b;
      return H.mkQ(2, p[0] + ' ile ' + p[1] + ' toplamda ' + tot + ' bilyeye sahiptir; ' + p[0] + ' bilyelerinin sayısı ' + p[1] + ' elindekinin ' + m + ' katıdır. ' + p[0] + ' kaç bilyeye sahiptir?',
        (m * b) + ' tane', [b + ' tane', Math.round(tot / m) + ' tane', (m * b - b) + ' tane'],
        'Varsayalım ki ' + p[1] + ' x bilyeye sahip olsun, o hâlde ' + p[0] + ' Toplam ' + m + ' x bilyedir; x + ' + m + 'x = ' + tot + ' ile böl: x = ' + b + '. Dikkat, soruda 【 ' + p[0] + ' 】 soruluyor, dolayısıyla cevap ' + m + ' × ' + b + ' = ' + (m * b) + ' bilyedir!',
        { mode: 'mc', trap: 'Toplam-kat denklemi + x olmayan büyük olanı sorma' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 連分數加減方程 (x/2 + x/3 = c)
      var k = H.ri(4, 12), x = 6 * k, c = 5 * k;
      return H.mkQ(3, 'Denklemi çözün: x/2 + x/3 = ' + c, 'x = ' + x,
        ['x = ' + (c * 5), 'x = ' + (k * 3), 'x = ' + (x + 6)],
        'Payda eşitleyip birleştirelim: 3x/6 + 2x/6 = 5x/6 = ' + c + '，x = ' + c + ' × 6 ÷ 5 = ' + x + '。',
        { mode: 'fill', trap: 'Farklı paydalı kesirli denklemde payda eşitleme ve birleştirme' });
    },
    function () { // T20 連續偶數之和（或年齡差方程）
      var mid = H.pick([14, 16, 18, 20, 22, 24, 26]);
      var tot = mid * 3;
      return H.mkQ(3, 'Ardışık üç çift sayının toplamı ' + tot + ' olduğuna göre bu çift sayılardan 【en büyük】 olanı kaçtır? (Denklem kurarak çözmelisiniz)',
        String(mid + 2), [String(mid), String(mid - 2), String(mid + 1)],
        'En küçük çift sayıya x diyelim, diğer iki sayı (x + 2) ve (x + 4) olur: x + (x+2) + (x+4) = ' + tot + '，3x + 6 = ' + tot + '，x = ' + (mid - 2) + '; en büyük sayı ' + (mid + 2) + '。',
        { mode: 'word', trap: 'Ardışık çift sayılar arası fark 2\'dir ve en büyük sayı sorulur' });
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
      return H.mkQ(1, 'Şekildeki dikdörtgenler prizması şeklindeki su tankının uzunluğu ' + L + ' cm, genişliği ' + W + ' cm, başlangıçtaki su derinliği ' + h1 + ' cm\'dir. İçine bir taş tamamen batacak şekilde konulduğunda su seviyesi ' + h2 + ' cm\'ye yükseldiğine göre taşın hacmi kaç cm³\'tür?',
        vol + ' cm³', [(L * W * h2) + ' cm³', (L * W * h1) + ' cm³', (vol + L * W) + ' cm³'],
        'Taşın hacmi = Tankın taban alanı × Su seviyesindeki yükselme = ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + vol + ' cm³。',
        { mode: 'fill', svg: H.SVG.tank(L, W, h1, h2, 'Taş') });
    },
    function () { // T02 放入 N 粒相同彈珠求單粒體積（附圖）
      var L = H.pick([10, 12, 15]), W = H.pick([8, 10]);
      var n = H.pick([3, 4, 5]);
      var dh = H.pick([2, 3]);
      var totalV = L * W * dh;
      while (totalV % n !== 0) { dh += 1; totalV = L * W * dh; }
      var h1 = 6, h2 = h1 + dh, eachV = totalV / n;
      return H.mkQ(1, 'Dikdörtgenler prizması şeklindeki su tankının uzunluğu ' + L + ' cm, genişliği ' + W + ' cm\'dir. İçine ' + n + ' adet özdeş cam bilye (tamamı batacak şekilde) konulduktan sonra su derinliği ' + h1 + ' cm\'den ' + h2 + ' cm\'ye yükseliyor. Bir bilyenin ortalama hacmi kaç cm³\'tür?',
        eachV + ' cm³', [totalV + ' cm³', (eachV * 2) + ' cm³', (L * W * h2 / n) + ' cm³'],
        'Önce ' + n + ' bilyenin toplam hacmini bulalım: ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + totalV + ' cm³; ardından ' + n + ' ile bölersek her bir bilye ' + eachV + ' cm³。',
        { mode: 'word', svg: H.SVG.tank(L, W, h1, h2, n + ' bilye') });
    },
    function () { // T03 量杯刻度法求物體體積（mL ↔ cm³）
      var v1 = H.pick([250, 300, 350, 400]);
      var dv = H.pick([85, 120, 145, 175, 210]);
      var v2 = v1 + dv;
      return H.mkQ(1, 'Dereceli silindirin içinde başlangıçta ' + v1 + ' mL su vardır. İçine demir bir bilye tamamen batacak şekilde konulduğunda su seviyesi ' + v2 + ' mL\'ye yükseldiğine göre bu demir bilyenin hacmi kaç cm³\'tür?',
        dv + ' cm³', [v2 + ' cm³', v1 + ' cm³', (dv * 10) + ' cm³'],
        '1 mL = 1 cm³, demir bilyenin hacmi = ' + v2 + ' − ' + v1 + ' = ' + dv + ' cm³。', { mode: 'fill' });
    },
    function () { // T04 升與立方厘米單位換算
      var L = H.pick([1.5, 2.4, 3.2, 4.5, 0.75]);
      var cm3 = Math.round(L * 1000);
      return H.mkQ(1, 'verilen ' + L + ' litreyi (L) santimetreküpe (cm³) çevirin:', cm3 + ' cm³',
        [(L * 100) + ' cm³', (L * 10) + ' cm³', (cm3 * 10) + ' cm³'],
        '1 L = 1000 mL = 1000 cm³, dolayısıyla ' + L + ' L = ' + cm3 + ' cm³。', { mode: 'fill' });
    },
    function () { // T05 立方厘米化升
      var cm3 = H.pick([1200, 2500, 3600, 4800, 750]);
      var L = H.fmt(cm3 / 1000, 2);
      return H.mkQ(1, 'Bir akvaryumun kapasitesi ' + cm3 + ' cm³ olduğuna göre bu kaç litreye (L) eşittir?', L + ' litre eksik',
        [H.fmt(cm3 / 100, 1) + ' litre eksik', H.fmt(cm3 / 10, 1) + ' litre eksik', cm3 + ' litre eksik'],
        cm3 + ' ÷ 1000 = ' + L + ' litre.', { mode: 'fill' });
    },
    function () { // T06 已知容器內部尺寸求容量（升）
      var L = H.pick([20, 25, 30]), W = H.pick([10, 20]), Hh = H.pick([15, 20, 25]);
      var capL = H.fmt((L * W * Hh) / 1000, 1);
      return H.mkQ(1, 'Dikdörtgenler prizması şeklindeki bir su tankının iç ölçüleri uzunluk ' + L + ' cm, genişliği ' + W + ' cm, yüksekliği ' + Hh + ' cm\'dir. Bu tank en fazla kaç litre su alabilir?',
        capL + ' litre eksik', [(L * W * Hh) + ' litre eksik', H.fmt((L * W * Hh) / 100, 1) + ' litre eksik', H.fmt((L * W * Hh) / 1000 + 2, 1) + ' litre eksik'],
        'Kapasite = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + (L * W * Hh) + ' cm³ = ' + capL + ' litre.', { mode: 'fill' });
    },
    function () { // T07 取出物體後水位下降求體積
      var L = H.pick([12, 15, 20]), W = H.pick([10, 12]);
      var h2 = H.ri(10, 14), dh = H.ri(2, 4), h1 = h2 - dh;
      var vol = L * W * dh;
      return H.mkQ(1, 'Dikdörtgenler prizması şeklindeki akvaryumun uzunluğu ' + L + ' cm, genişliği ' + W + ' cm\'dir. İçinde tamamen suya batmış bir mercan varken su derinliği ' + h2 + ' cm\'dir. Mercan çıkarıldıktan sonra su derinliği ' + h1 + ' cm\'ye düştüğüne göre mercanın hacmi kaç cm³\'tür?',
        vol + ' cm³', [(L * W * h1) + ' cm³', (L * W * h2) + ' cm³', (vol / 2) + ' cm³'],
        'Alçalan suyun hacmi mercanın hacmine eşittir: ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T08 已知物體體積反推水位上升高度
      var L = H.pick([10, 12, 15, 20]), W = H.pick([8, 10]);
      var dh = H.ri(2, 5), vol = L * W * dh;
      return H.mkQ(1, 'Uzunluk ' + L + ' cm, genişliği ' + W + ' cm olan dikdörtgenler prizması şeklindeki su tankında bir miktar su vardır. İçine hacmi ' + vol + ' cm³ olan bir metal blok (tamamen batacak ve su taşmayacak şekilde) konulduktan sonra su seviyesi kaç cm yükselir?',
        dh + ' cm', [(dh + 2) + ' cm', (vol / L) + ' cm', (dh * 2) + ' cm'],
        'Yükselme miktarı = Cismin hacmi ÷ Taban alanı = ' + vol + ' ÷ (' + L + ' × ' + W + ') = ' + dh + ' cm。', { mode: 'fill' });
    },
    function () { // T09 滿水箱溢水法求體積
      var overflow = H.pick([180, 240, 320, 450]);
      return H.mkQ(1, '【Ağzına kadar su dolu】 bir taşırma kabına katı bir tahta figür (tamamen batacak şekilde) bırakıldığında taşan su ' + overflow + ' mL\'lik dereceli silindiri tam dolduruyor. Bu tahta figürün hacmi kaç cm³\'tür?',
        overflow + ' cm³', [(overflow * 2) + ' cm³', (overflow / 10) + ' cm³', (overflow + 100) + ' cm³'],
        'Kap tamamen doluyken taşan suyun hacmi = Batan cismin hacmi = ' + overflow + ' mL = ' + overflow + ' cm³。', { mode: 'mc' });
    },
    function () { // T10 倒入固定升數的水求水深
      var L = H.pick([20, 25]), W = H.pick([10, 20]);
      var h = H.ri(4, 12);
      var Ltr = H.fmt((L * W * h) / 1000, 1);
      return H.mkQ(1, 'verilen ' + Ltr + ' litre temiz su, uzunluğu ' + L + ' cm, genişliği ' + W + ' cm olan boş bir dikdörtgenler prizması akvaryuma döküldüğünde akvaryumdaki su derinliği kaç cm olur?',
        h + ' cm', [(h * 10) + ' cm', H.fmt(h / 10, 1) + ' cm', (h + 2) + ' cm'],
        Ltr + ' L = ' + (L * W * h) + ' cm³; su derinliği = ' + (L * W * h) + ' ÷ (' + L + ' × ' + W + ') = ' + h + ' cm。', { mode: 'word' });
    },
    function () { // T11 正方體容器容量（立方分米 / 升）
      var s = H.pick([10, 20, 30]);
      var capL = (s * s * s) / 1000;
      return H.mkQ(1, 'İç ayrıt uzunluğu ' + s + ' cm olan küp şeklindeki plastik bir kutu en fazla kaç litre su alabilir?',
        capL + ' litre eksik', [(s * s * s) + ' litre eksik', (s * 3) + ' litre eksik', (capL * 10) + ' litre eksik'],
        s + ' × ' + s + ' × ' + s + ' = ' + (s * s * s) + ' cm³ = ' + capL + ' litre.', { mode: 'fill' });
    },
    function () { // T12 排水法基本條件判斷（概念選擇）
      return H.mkQ(1, 'Düzgün olmayan bir taşın hacmini "su taşırma yöntemi" ile doğru ölçerken aşağıdaki koşullardan hangisi 【kesinlikle】 sağlanmalıdır?',
        'Taş tamamen suyun içine batmalıdır',
        ['Taş su yüzeyinde yüzmelidir', 'Su tankı önce kenarına kadar tamamen doldurulmalıdır', 'Su tankı küp şeklinde olmalıdır', ],
        'Cismin sadece yarısı suya batarsa yer değiştiren su yalnızca batan kısmın hacmine eşit olur ve tüm hacim ölçülemez; bu yüzden tamamen batmalıdır.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 無蓋厚木箱容量（高只減 1 倍厚度！香港呈分試必考！）
      var th = H.pick([1, 2]);
      var outL = 20 + 2 * th, outW = 15 + 2 * th, outH = 10 + th;
      var cap = 20 * 15 * 10; // 3000 cm³ = 3 L
      var wrongH = 20 * 15 * (10 - th);
      return H.mkQ(2, '【Kapaksız】 kalın bir ahşap kutu, kalınlığı ' + th + ' cm olan tahtalardan yapılmıştır. Dıştan ölçüldüğünde uzunluğu ' + outL + ' cm, genişliği ' + outW + ' cm, yüksekliği ' + outH + ' cm\'dir. Bu kutunun iç hacmi (kapasitesi) kaç cm³\'tür?',
        cap + ' cm³', [wrongH + ' cm³', (outL * outW * outH) + ' cm³', ((outL - th) * (outW - th) * (outH - th)) + ' cm³'],
        'Seçkin okul tuzağı! "Kapaksız" demek yalnızca kutunun tabanında tahta var, üstü açık demektir: İç uzunluk = ' + outL + ' − 2×' + th + ' = 20 cm, iç genişlik = ' + outW + ' − 2×' + th + ' = 15 cm, iç yükseklikten yalnızca 1 kat kalınlık çıkarılır = ' + outH + ' − ' + th + ' = 10 cm! Kapasite = 20×15×10 = ' + cap + ' cm³。',
        { mode: 'word', trap: 'Kapaksız kalın ahşap kutu (yükseklikten yalnızca 1 kalınlık çıkarılır)' });
    },
    function () { // T14 裝正方體積木「逐邊取整」（切勿用總體積直接除！）
      var s = 3;
      var L = 11, W = 7, Hh = 8; // 3 * 2 * 2 = 12 塊 (vs floor(616/27)=22!)
      var ans = Math.floor(L / s) * Math.floor(W / s) * Math.floor(Hh / s);
      var wrong = Math.floor((L * W * Hh) / (s * s * s));
      return H.mkQ(2, 'Dikdörtgenler prizması şeklindeki bir karton kutunun iç ölçüleri uzunluk ' + L + ' cm, genişliği ' + W + ' cm, yüksekliği ' + Hh + ' cm\'dir. İçine ayrıt uzunluğu ' + s + ' cm olan küp bloklardan en fazla kaç adet yerleştirilebilir?',
        ans + ' tane', [wrong + ' tane', (ans + 4) + ' tane', (ans * 2) + ' tane'],
        'Sınavların vazgeçilmez "kenar kenar tam sayıya yuvarlama" tuzağı! Hacimleri doğrudan bölemezsiniz (yanlışlıkla ' + wrong + ' adet bulunur); her kenara kaç tane sığdığına bakılmalıdır: uzunluk 11÷3=3 adet, genişlik 7÷3=2 adet, yükseklik 8÷3=2 kat, en fazla 3 × 2 × 2 = ' + ans + ' tane vardır.',
        { mode: 'mc', trap: 'Küp blok yerleştirirken her ayrıtı ayrı ayrı tam sayıya yuvarlama' });
    },
    function () { // T15 水未滿但放入大物體導致「滿箱後再溢出」！
      var L = 20, W = 10, boxH = 15, h1 = 12;
      var overflow = H.pick([150, 250, 350]);
      var emptySpace = L * W * (boxH - h1); // 600
      var vol = emptySpace + overflow;
      return H.mkQ(2, 'Uzunluk ' + L + ' cm, genişliği ' + W + ' cm, yüksekliği ' + boxH + ' cm olan dikdörtgenler prizması şeklindeki su tankında başlangıçtaki su derinliği ' + h1 + ' cm\'dir. İçine büyük bir taş tamamen batacak şekilde konulduğunda tank tamamen doluyor ve ' + overflow + ' mL su taşıyor. Büyük taşın hacmi kaç cm³\'tür?',
        vol + ' cm³', [overflow + ' cm³', emptySpace + ' cm³', (L * W * h1 + overflow) + ' cm³'],
        'Dolup taşma iki aşamalı toplam tuzağı: Taşın hacmi = Önce kalan boşluğu doldurma + Taşan su miktarı = ' + L + '×' + W + '×(' + boxH + '−' + h1 + ') + ' + overflow + ' = ' + emptySpace + ' + ' + overflow + ' = ' + vol + ' cm³!',
        { mode: 'word', trap: 'Tam dolu olmayan tanka cisim konulup su taşması' });
    },
    function () { // T16 單位混用（長 0.5 米、闊 20 厘米、水位上升 40 毫米）
      var Lcm = 50, Wcm = 20, dhCm = H.pick([3, 4, 5]);
      var vol = Lcm * Wcm * dhCm;
      return H.mkQ(2, 'Dikdörtgenler prizması şeklindeki su tankının iç ölçüleri "uzunluk 0.5 m", "genişlik 20 cm"dir. İçine bir maket tamamen batacak şekilde konulduğunda su seviyesi "' + (dhCm * 10) + ' mm" yükseliyor. Maketin hacmi kaç cm³\'tür?',
        vol + ' cm³', [(0.5 * 20 * dhCm * 10) + ' cm³', (vol * 10) + ' cm³', (vol / 10) + ' cm³'],
        'Önce tüm birimleri santimetreye çevirelim: 0.5 m = 50 cm, ' + (dhCm * 10) + ' mm = ' + dhCm + ' cm; hacim = 50 × 20 × ' + dhCm + ' = ' + vol + ' cm³。',
        { mode: 'fill', trap: 'Metre, santimetre ve milimetre birimlerinin karışık kullanımı' });
    },
    function () { // T17 問「上升至多少 cm」vs「上升了多少 cm」（審題關鍵字！）
      var L = 20, W = 10, h1 = H.ri(6, 9), dh = H.ri(2, 4), vol = L * W * dh;
      return H.mkQ(2, 'Uzunluk ' + L + ' cm, genişliği ' + W + ' cm olan akvaryumun başlangıçtaki su derinliği ' + h1 + ' cm\'dir. İçine hacmi ' + vol + ' cm³ olan bir dekoratif taş (tamamen batacak ve su taşmayacak şekilde) konulduktan sonra su derinliği 【kaça yükselir】 (cm)?',
        (h1 + dh) + ' cm', [dh + ' cm', (h1 + dh + 2) + ' cm', (h1 - dh) + ' cm'],
        'Soru tuzağı: "Yükselme miktarı" ' + dh + ' cm\'dir, ancak soru "kaça yükselir" yani yeni su derinliğini soruyor = ' + h1 + ' + ' + dh + ' = ' + (h1 + dh) + ' cm!',
        { mode: 'mc', trap: '"Kaç cm yükseldi" vs "Kaç cm\'ye yükseldi" anahtar kelime tuzağı' });
    },
    function () { // T18 一大一小兩件物體先後放入（分步相減求第二件）
      var L = 10, W = 10, h0 = 6, h1 = 9, h2 = H.pick([11, 12, 13]);
      var vB = L * W * (h2 - h1);
      return H.mkQ(2, 'Taban alanı 100 cm² olan su tankının başlangıçtaki su derinliği ' + h0 + ' cm\'dir. Önce büyük top konulduktan sonra su derinliği ' + h1 + ' cm\'ye yükseliyor; ardından küçük top da konulunca (ikisi de tamamen batıyor) su derinliği ' + h2 + ' cm. Küçük topun hacmi kaç cm³\'tür?',
        vB + ' cm³', [(L * W * (h2 - h0)) + ' cm³', (L * W * (h1 - h0)) + ' cm³', (L * W * h2) + ' cm³'],
        'Küçük top su seviyesini yalnızca ' + h1 + ' cm\'den ' + h2 + ' cm\'ye yükseltir; bu nedenle küçük topun hacmi = 100 × (' + h2 + ' − ' + h1 + ') = ' + vB + ' cm³ (orijinal su derinliğini çıkarmayın: ' + h0 + ' cm)。',
        { mode: 'fill', trap: 'İki cisim sırayla konulduğunda yalnızca ikinci su seviyesi farkını hesaplayın' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 一個大球＋兩個小球 vs 一個大球＋五個小球（消元比較求單球體積！）
      var vSmall = H.pick([30, 40, 50, 60]);
      var vBig = H.pick([120, 150, 180]);
      var w1 = vBig + 2 * vSmall;
      var w2 = vBig + 5 * vSmall;
      return H.mkQ(3, 'Ağzına kadar su dolu bir taşırma kabına 1 büyük ve 2 küçük demir bilye konulduğunda ' + w1 + ' mL su taşar; 1 büyük ve 5 küçük demir bilye konulduğunda ise ' + w2 + ' mL su taşar. Her bir büyük demir bilyenin hacmi kaç cm³\'tür?',
        vBig + ' cm³', [vSmall + ' cm³', (w1 - vSmall) + ' cm³', (vBig + vSmall) + ' cm³'],
        'İki durum arasındaki fark 3 küçük demir bilyedir: (' + w2 + ' − ' + w1 + ') ÷ 3 = ' + vSmall + ' cm³; büyük demir bilye = ' + w1 + ' − 2 × ' + vSmall + ' = ' + vBig + ' cm³。',
        { mode: 'word', trap: 'Taşırma yöntemi ve yok etme ile büyük ve küçük bilyelerin hacmini bulma' });
    },
    function () { // T20 水箱倒水轉換容器（體積不變求新水深）
      var L1 = 20, W1 = 15, h1 = H.pick([8, 10, 12]);
      var L2 = 25, W2 = 12;
      var h2 = (L1 * W1 * h1) / (L2 * W2);
      return H.mkQ(3, 'A su tankının uzunluğu ' + L1 + ' cm, genişliği ' + W1 + ' cm olup içindeki su derinliği ' + h1 + ' cm\'dir. A tankındaki suyun tamamı uzunluğu ' + L2 + ' cm, genişliği ' + W2 + ' cm olan boş B su tankına dökülürse B tankındaki su derinliği kaç cm olur?',
        h2 + ' cm', [h1 + ' cm', (h2 + 2) + ' cm', (h2 * 2) + ' cm'],
        'Suyun hacmi değişmez: ' + L1 + ' × ' + W1 + ' × ' + h1 + ' = ' + (L1 * W1 * h1) + ' cm³; B tankındaki su derinliği = ' + (L1 * W1 * h1) + ' ÷ (' + L2 + ' × ' + W2 + ') = ' + h2 + ' cm。',
        { mode: 'word', trap: 'Kap değiştirildiğinde su hacmi değişmez' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['tr'];
  B.P6 = B.P6 || {};

  // =========================================================================
  // 07. MATH-P6-07-CIRCUM：圓周（一）（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-07-CIRCUM'] = [
    function () { // T01 已知直徑求圓周（π = 3.14，附圖）
      var d = H.pick([6, 8, 10, 12, 15, 20]);
      var c = H.rd(d * 3.14, 2);
      return H.mkQ(1, 'Şekildeki çemberin çapı ' + d + ' cm\'dir; bu çemberin çevresini bulun. (π = 3.14 alınız)',
        H.fmt(c) + ' cm', [H.fmt(H.rd(c * 2, 2)) + ' cm', H.fmt(H.rd(c / 2, 2)) + ' cm', H.fmt(H.rd(3.14 * (d / 2) * (d / 2), 2)) + ' cm'],
        'Çevre = π × çap = 3.14 × ' + d + ' = ' + H.fmt(c) + ' cm。', { mode: 'fill', svg: H.SVG.circle(d, true, 'cm') });
    },
    function () { // T02 已知半徑求圓周（π = 3.14，附圖）
      var r = H.pick([4, 5, 6, 8, 10, 12]);
      var c = H.rd(2 * r * 3.14, 2);
      return H.mkQ(1, 'Şekildeki çemberin yarıçapı ' + r + ' cm\'dir; bu çemberin çevresini bulun. (π = 3.14 alınız)',
        H.fmt(c) + ' cm', [H.fmt(H.rd(r * 3.14, 2)) + ' cm', H.fmt(H.rd(r * r * 3.14, 2)) + ' cm', H.fmt(H.rd(c + 3.14, 2)) + ' cm'],
        'Önce yarıçaptan çapı bulun: ' + r + ' × 2 = ' + (2 * r) + ' cm; çevre = 3.14 × ' + (2 * r) + ' = ' + H.fmt(c) + ' cm。',
        { mode: 'fill', svg: H.SVG.circle(r, false, 'cm') });
    },
    function () { // T03 已知 7 的倍數直徑求圓周（π = 22/7）
      var d = H.pick([7, 14, 21, 28, 35, 42]);
      var c = (d * 22) / 7;
      return H.mkQ(1, 'Daire şeklindeki bir tabağın çapı ' + d + ' cm\'dir. Çevresi kaç cm\'dir? (π = 22/7 alınız)',
        c + ' cm', [(c * 2) + ' cm', (c / 2) + ' cm', (d * 3) + ' cm'],
        'Çap 7\'nin katıdır; π = 22/7 ile sadeleştirmek en doğrusudur: ' + d + ' × 22/7 = ' + c + ' cm。', { mode: 'fill' });
    },
    function () { // T04 已知 7 的倍數半徑求圓周（π = 22/7）
      var r = H.pick([7, 14, 21, 35]);
      var c = (2 * r * 22) / 7;
      return H.mkQ(1, 'Daire şeklindeki bir çiçek tarhının yarıçapı ' + r + ' m\'dir. Tarhın kenarı boyunca bir sıra tel örgü çekilecektir; tel örgünün uzunluğu kaç m olur? (π = 22/7 alınız)',
        c + ' metre', [(c / 2) + ' metre', (r * 2) + ' metre', (c + 22) + ' metre'],
        'Çevre = 2 × ' + r + ' × 22/7 = ' + c + ' metre.', { mode: 'word' });
    },
    function () { // T05 已知圓周反求直徑（π = 3.14）
      var d = H.pick([5, 8, 10, 12, 15, 20]);
      var c = H.rd(d * 3.14, 2);
      return H.mkQ(1, 'Bir çemberin çevresi ' + H.fmt(c) + ' cm\'dir. Çapı kaç cm\'dir? (π = 3.14 alınız)',
        d + ' cm', [(d / 2) + ' cm', (d * 2) + ' cm', H.fmt(H.rd(c * 3.14, 1)) + ' cm'],
        'Çap = Çevre ÷ π = ' + H.fmt(c) + ' ÷ 3.14 = ' + d + ' cm。', { mode: 'fill' });
    },
    function () { // T06 已知圓周反求半徑（π = 22/7）
      var r = H.pick([7, 14, 21, 28]);
      var c = (2 * r * 22) / 7;
      return H.mkQ(1, 'Uzunluğu ' + c + ' cm uzunluğundaki tel tam olarak bir çember oluşturuyor. Bu çemberin yarıçapı kaç cm\'dir? (π = 22/7 alınız)',
        r + ' cm', [(r * 2) + ' cm', (r / 2) + ' cm', (c / 2) + ' cm'],
        'Çap = ' + c + ' ÷ 22/7 = ' + (r * 2) + ' cm; yarıçap = ' + (r * 2) + ' ÷ 2 = ' + r + ' cm。', { mode: 'fill' });
    },
    function () { // T07 車輪滾動 N 圈的距離（米）
      var d = H.pick([50, 60, 70]);
      var turns = H.pick([10, 20, 50]);
      var pi = d === 70 ? (22 / 7) : 3.14;
      var distM = H.rd((d * pi * turns) / 100, 2);
      var piLbl = d === 70 ? '22/7' : '3.14';
      return H.mkQ(1, 'Bir bisiklet tekerleğinin çapı ' + d + ' cm\'dir. Tekerlek ileri doğru ' + turns + ' tur döndüğünde toplam kaç m ilerler? (π = ' + piLbl + ')',
        H.fmt(distM) + ' metre', [H.fmt(H.rd(distM * 100, 1)) + ' metre', H.fmt(H.rd(distM / 2, 2)) + ' metre', H.fmt(H.rd(distM * 2, 2)) + ' metre'],
        '1 tur mesafesi = ' + d + ' × ' + piLbl + ' = ' + H.fmt(H.rd(d * pi, 1)) + ' cm；' + turns + ' tur = ' + H.fmt(H.rd(d * pi * turns, 1)) + ' cm = ' + H.fmt(distM) + ' m (m\'ye çevirmeyi unutmayın!).',
        { mode: 'word' });
    },
    function () { // T08 圓的性質概念判斷（最長弦、無數條對稱軸）
      return H.mkQ(1, 'Çemberin özellikleri ile ilgili aşağıdaki ifadelerden hangisi [DOĞRU]dur?',
        'Aynı çemberde çap yarıçapın 2 katıdır ve çemberin sonsuz sayıda simetri ekseni vardır',
        ['π sayısının tam değeri kesin olarak 3.14\'e eşittir', 'Büyük çemberin π değeri küçük çemberin π değerinden büyüktür', 'Çemberin yalnızca 4 simetri ekseni vardır'],
        'Çemberin büyüklüğünden bağımsız olarak π, sabit ve devirsiz sonsuz bir ondalık sayıdır (yaklaşık 3.14159…); 3.14 yalnızca yaklaşık bir değerdir ve çemberin sonsuz sayıda simetri ekseni vardır.', { mode: 'mc' });
    },
    function () { // T09 兩個圓的圓周相差（直徑差 × π）
      var d1 = H.pick([14, 21, 28]), d2 = d1 - 7;
      var diff = ((d1 - d2) * 22) / 7;
      return H.mkQ(1, 'Büyük çemberin çapı ' + d1 + ' cm, küçük çemberin çapı ' + d2 + ' cm\'dir. Büyük çemberin çevresi küçük çemberin çevresinden kaç cm daha uzundur? (π = 22/7 alınız)',
        diff + ' cm', [(diff * 2) + ' cm', '7 cm', (diff + 7) + ' cm'],
        'Çevre farkı = (' + d1 + ' − ' + d2 + ') × 22/7 = 7 × 22/7 = ' + diff + ' cm。', { mode: 'fill' });
    },
    function () { // T10 時鐘分針針尖 1 小時走過距離
      var r = H.pick([7, 10, 14]);
      var pi = r === 10 ? 3.14 : (22 / 7);
      var piLbl = r === 10 ? '3.14' : '22/7';
      var ans = H.rd(2 * r * pi, 2);
      return H.mkQ(1, 'Bir duvar saatinin yelkovanının uzunluğu ' + r + ' cm\'dir. 1 saat sonunda yelkovanın ucu kaç cm yol alır? (π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(r * pi, 2)) + ' cm', H.fmt(H.rd(ans * 12, 1)) + ' cm', H.fmt(H.rd(r * r * pi, 1)) + ' cm'],
        'Yelkovan uzunluğu yarıçaptır: ' + r + ' cm, 1 saatte tam 1 tur döner: 2 × ' + r + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T11 圓周與半徑倍數變化規律
      var k = H.pick([2, 3, 4]);
      return H.mkQ(1, 'Bir çemberin yarıçapı ilk hâlinin ' + k + ' katına çıkarılırsa çevresi ilk hâlinin kaç katına çıkar?',
        k + ' katı', [(k * k) + ' katı', (k * 2) + ' katı', 'Değişmez'],
        'C = 2πr olduğundan çevre yarıçap ile doğru orantılıdır; yarıçap ' + k + ' katına çıktığında çevre de aynı şekilde ' + k + ' katına çıkar (alan ise ' + (k * k) + ' katına çıkar!).', { mode: 'mc' });
    },
    function () { // T12 繩子繞樹幹 N 圈求樹幹直徑
      var d = H.pick([20, 30, 40]);
      var wraps = H.pick([3, 4, 5]);
      var rope = H.rd(d * 3.14 * wraps, 2);
      return H.mkQ(1, 'Uzunluğu ' + H.fmt(rope) + ' cm uzunluğundaki kenevir ip yuvarlak bir ağaç gövdesine tam ' + wraps + ' tur sarılıyor. Ağaç gövdesi kesitinin çapı kaç cm\'dir? (π = 3.14 alınız)',
        d + ' cm', [(d * wraps) + ' cm', (d / 2) + ' cm', (d + 10) + ' cm'],
        'Önce 1 turun çevresini bulun: ' + H.fmt(rope) + ' ÷ ' + wraps + ' = ' + H.fmt(H.rd(d * 3.14, 2)) + ' cm; çap = ÷ 3.14 = ' + d + ' cm。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 繩子繞圓柱後還「餘下」一段（先減餘繩再求直徑）
      var d = H.pick([14, 21, 28]), wraps = 2, extra = H.ri(6, 18);
      var total = (d * 22 / 7) * wraps + extra;
      return H.mkQ(2, H.pick(H.NAMES) + ' Uzunluğu ' + total + ' cm uzunluğundaki ip silindirik bir kutuya ' + wraps + ' tur sarıldıktan sonra geriye ' + extra + ' cm kalıyor. Kutunun taban çapı kaç cm\'dir? (π = 22/7 alınız)',
        d + ' cm', [H.fmt(H.rd(total / wraps / (22 / 7), 1)) + ' cm', (d * 2) + ' cm', (d / 2) + ' cm'],
        'Önce kalanı çıkarın: ' + extra + ' cm：(' + total + ' − ' + extra + ') ÷ ' + wraps + ' = ' + (d * 22 / 7) + ' cm; çap = ÷ 22/7 = ' + d + ' cm。',
        { mode: 'word', trap: 'Önce kalan ipi çıkarıp sonra tur sayısına bölün' });
    },
    function () { // T14 長方形紙剪出【最大】的圓求圓周（直徑 = 闊，非長！）
      var W = H.pick([14, 20, 28]), L = W + H.pick([6, 10, 12]);
      var pi = W === 20 ? 3.14 : (22 / 7);
      var piLbl = W === 20 ? '3.14' : '22/7';
      var ans = H.rd(W * pi, 2);
      return H.mkQ(2, 'Uzunluğu ' + L + ' cm, genişliği ' + W + ' cm boyutlarındaki dikdörtgen el işi kağıdından [EN BÜYÜK] daire kesiliyor. Bu dairenin çevresi kaç cm\'dir? (π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(L * pi, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm', (2 * (L + W)) + ' cm'],
        'En büyük dairenin çapı, dikdörtgenin kısa kenarıyla sınırlıdır (genişlik ' + W + ' cm; uzunluk olan ' + L + ' cm değildir)! Çevre = ' + W + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'mc', trap: 'Dikdörtgenden en büyük daireyi kesme (çap = genişlik)' });
    },
    function () { // T15 滾輪測距離（已知距離「米」求轉動圈數 — 單位混用！）
      var r = 35; // d = 70 cm -> C = 220 cm = 2.2 m
      var turns = H.pick([20, 30, 50, 100]);
      var distM = H.rd(2.2 * turns, 1);
      return H.mkQ(2, 'Bir ölçüm tekerleğinin yarıçapı ' + r + ' cm\'dir. Düz bir pist boyunca ' + H.fmt(distM) + ' m ilerlediğinde tekerlek toplam kaç tur dönmüştür? (π = 22/7 alınız)',
        turns + ' tur', [(turns * 2) + ' tur', H.fmt(turns / 100) + ' tur', (turns + 10) + ' tur'],
        '1 tur çevresi = 2 × 35 × 22/7 = 220 cm = 2.2 m; tur sayısı = ' + H.fmt(distM) + ' ÷ 2.2 = ' + turns + ' tur (çifte tuzak: yarıçap verilmiş + m/cm dönüşümü).',
        { mode: 'word', trap: 'Yarıçap × 2 + m ve cm birimlerinin karışık kullanımı' });
    },
    function () { // T16 時鐘分針經過「半小時」或「45 分鐘」走過弧長
      var r = H.pick([14, 28]);
      var mins = H.pick([15, 30, 45]);
      var ans = (2 * r * 22 / 7) * (mins / 60);
      return H.mkQ(2, 'Büyük saatin yelkovanının uzunluğu ' + r + ' cm\'dir. Öğleden sonra saat 2:00\'dan 2: ' + mins + ' dakikaya kadar yelkovanın ucu kaç cm hareket etmiştir? (π = 22/7 alınız)',
        ans + ' cm', [(2 * r * 22 / 7) + ' cm', (ans / 2) + ' cm', (r * 22 / 7) + ' cm'],
        'Geçen süre ' + mins + ' dakika yani ' + H.frac(mins, 60) + ' turdur; mesafe = 2 × ' + r + ' × 22/7 × ' + H.frac(mins, 60) + ' = ' + ans + ' cm。',
        { mode: 'fill', trap: 'Saat kadranında dakika oranını tur sayısına çevirme' });
    },
    function () { // T17 鐵線由正方形改圍成圓形（周界不變反求直徑）
      var d = H.pick([14, 28]);
      var c = (d * 22) / 7; // 44 or 88 -> divisible by 4!
      var side = c / 4;
      return H.mkQ(2, 'Kenar uzunluğu ' + side + ' cm olan bir kareyi tam olarak oluşturan tel açılıp yeniden bir çember yapılıyor. Bu çemberin çapı kaç cm\'dir? (π = 22/7 alınız)',
        d + ' cm', [(d / 2) + ' cm', (side * 2) + ' cm', c + ' cm'],
        'Telin toplam uzunluğu değişmez = ' + side + ' × 4 = ' + c + ' cm; çemberin çapı = ' + c + ' ÷ 22/7 = ' + d + ' cm。',
        { mode: 'fill', trap: 'Kareden çembere dönüşümde çevre değişmez' });
    },
    function () { // T18 問「圓周」卻給「正方形內切圓」提示誤導
      var s = H.pick([10, 14, 20]);
      var pi = s === 14 ? (22 / 7) : 3.14;
      var piLbl = s === 14 ? '22/7' : '3.14';
      var ans = H.rd(s * pi, 2);
      return H.mkQ(2, 'Şekildeki çember, kenar uzunluğu ' + s + ' cm olan karenin içine tam olarak çizilmiştir; bu çemberin çevresini bulun. (π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [(s * 4) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm', H.fmt(H.rd((s / 2) * (s / 2) * pi, 2)) + ' cm'],
        'İç teğet çemberin çapı karenin kenar uzunluğuna eşittir: ' + s + ' cm (yarıçap değil!), çevre = ' + s + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.ringOrSquare('square', s, 0, 'cm'), trap: 'Karenin kenarı = İç teğet çemberin çapı' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 捆綁兩個相同圓柱罐子一圈所需繩長（1 個圓周 ＋ 2 條直徑！）
      var d = H.pick([7, 10, 14]);
      var pi = d === 10 ? 3.14 : (22 / 7);
      var piLbl = d === 10 ? '3.14' : '22/7';
      var ans = H.rd(d * pi + 2 * d, 2);
      return H.mkQ(3, 'Bir iple, kesit çapları eşit ve ' + d + ' cm olan 2 silindirik içecek kutusu sıkıca bir tur bağlanıyor (düğüm payı hariç). En az kaç cm ip gerekir? (π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(2 * d * pi, 2)) + ' cm', H.fmt(H.rd(d * pi, 2)) + ' cm', H.fmt(H.rd(d * pi + 4 * d, 2)) + ' cm'],
        'Sağ ve soldaki iki yarım daire birleşerek tam 1 çember çevresi oluşturur (' + H.fmt(H.rd(d * pi, 2)) + ' cm), üst ve alttaki iki düz parça ise birer çap uzunluğundadır (2 × ' + d + ' = ' + (2 * d) + ' cm); toplam ' + H.fmt(ans) + ' cm!',
        { mode: 'word', trap: 'İki silindirik kutuyu bağlama = 1 çevre + 2 çap' });
    },
    function () { // T20 兩個同心圓跑道內外圈起跑線相差（2π × 跑道闊度）
      var gap = H.pick([1, 1.5, 2]);
      var diff = H.rd(2 * 3.14 * gap, 2);
      return H.mkQ(3, 'Dairesel bir spor sahasında aralarında ' + gap + ' m mesafe bulunan iç ve dış eş merkezli iki koşu pisti vardır (iç pistin yarıçapı 20 m). Bir tur koşulduğunda dış pist iç pistten kaç m daha uzun olur? (π = 3.14 alınız)',
        H.fmt(diff) + ' metre', [H.fmt(H.rd(3.14 * gap, 2)) + ' metre', gap + ' metre', H.fmt(H.rd(2 * 3.14 * 20, 2)) + ' metre'],
        'Dış pistin yarıçapı iç pistten ' + gap + ' m fazladır; çevre farkı = 2 × 3.14 × ' + gap + ' = ' + H.fmt(diff) + ' m (iç pistin 20 m\'lik yarıçapından bağımsızdır!).',
        { mode: 'word', trap: 'Eş merkezli çemberlerin çevre farkı = 2π × genişlik' });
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
      return H.mkQ(1, 'Bir yarım çemberin çapı ' + d + ' cm\'dir; bu yarım çemberin [YAY UZUNLUĞU]nu bulun (çap hariç, π = ' + piLbl + '): ',
        H.fmt(arc) + ' cm', [H.fmt(H.rd(arc + d, 2)) + ' cm', H.fmt(H.rd(arc * 2, 2)) + ' cm', H.fmt(H.rd(arc + d / 2, 2)) + ' cm'],
        'Sorunun yalnızca \'yay uzunluğu\'nu sorduğuna dikkat edin: yarım çember yay uzunluğu = ' + d + ' × ' + piLbl + ' ÷ 2 = ' + H.fmt(arc) + ' cm。', { mode: 'fill' });
    },
    function () { // T02 半圓周界（已知直徑，附圖）
      var d = H.pick([10, 14, 20, 28]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      var ans = H.rd(arc + d, 2);
      return H.mkQ(1, 'Şekildeki çapı ' + d + ' cm olan yarım dairenin [ÇEVRE]sini bulun. (π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + d / 2, 2)) + ' cm', H.fmt(H.rd(d * pi, 2)) + ' cm'],
        'Yarım dairenin çevresi = Yarım çember yay uzunluğu + Çap = ' + H.fmt(arc) + ' + ' + d + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_d', d, 0, 'cm') });
    },
    function () { // T03 半圓周界（已知半徑，附圖）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd(r * pi, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Şekildeki yarım dairenin yarıçapı ' + r + ' cm\'dir; bu yarım dairenin çevresini bulun. (π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * arc, 2)) + ' cm'],
        'Yarım dairenin çevresi = πr + 2r = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm (iki yarıçapı yani çapı eklemeyi unutmayın!).',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_r', r, 0, 'cm') });
    },
    function () { // T04 四分一圓周界（附圖）
      var r = H.pick([7, 10, 14, 20]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 4, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Şekildeki yarıçapı ' + r + ' cm olan çeyrek dairenin çevresini bulun. (π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        'Çeyrek dairenin çevresi = 1/4 çevre + iki yarıçap = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('quarter', r, 0, 'cm') });
    },
    function () { // T05 跑道周界（兩半圓 + 兩直道，附圖）
      var d = H.pick([28, 42, 70]), straight = H.pick([50, 80, 100]);
      var c = (d * 22) / 7;
      var ans = c + 2 * straight;
      return H.mkQ(1, 'Şekildeki spor pisti ortada bir dikdörtgen ile sağ ve solda iki yarım daireden oluşmaktadır. Düz bölümün uzunluğu ' + straight + ' m, genişliği (yarım dairenin çapı) ' + d + ' m\'dir. Pistin bir tam turu kaç m\'dir? (π = 22/7 alınız)',
        ans + ' metre', [(c + straight) + ' metre', (c + 2 * straight + 2 * d) + ' metre', (2 * (straight + d)) + ' metre'],
        'Sağ ve soldaki iki yarım daire birleşerek 1 tam çember çevresi oluşturur (' + d + ' × 22/7 = ' + c + ' m), buna üst ve alttaki iki düz bölüm eklenir (' + straight + ' × 2 = ' + (2 * straight) + ' m); toplam ' + ans + ' m (kesikli çizgili çapı kesinlikle eklemeyin!).',
        { mode: 'word', svg: H.SVG.semiOrTrack('track', d, straight, 'm') });
    },
    function () { // T06 3/4 圓（缺一角食鬼）周界
      var r = H.pick([7, 14, 20]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) * 0.75, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Daire şeklindeki bir pizzanın (yarıçapı ' + r + ' cm) 1/4\'ü kesilip çıkarılıyor; kalan 3/4\'lük pizzanın çevresi kaç cm\'dir? (π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        'Çevre = 3/4 çevre + kesilen yerdeki iki yarıçap = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T07 60° 扇形弧長
      var r = H.pick([6, 12, 21]);
      var pi = r === 21 ? (22 / 7) : 3.14;
      var piLbl = r === 21 ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 6, 2);
      return H.mkQ(1, 'Merkez açısı 60° ve yarıçapı ' + r + ' cm olan bir daire diliminin yay uzunluğu kaç cm\'dir? (π = ' + piLbl + ')',
        H.fmt(arc) + ' cm', [H.fmt(H.rd(arc + 2 * r, 2)) + ' cm', H.fmt(H.rd(arc * 2, 2)) + ' cm', H.fmt(H.rd(arc / 2, 2)) + ' cm'],
        '60° ÷ 360° = 1/6 daire; yay uzunluğu = 2 × ' + r + ' × ' + piLbl + ' × 1/6 = ' + H.fmt(arc) + ' cm。', { mode: 'fill' });
    },
    function () { // T08 120° 扇形周界
      var r = H.pick([6, 15, 21]);
      var pi = r === 21 ? (22 / 7) : 3.14;
      var piLbl = r === 21 ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 3, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Merkez açısı 120° ve yarıçapı ' + r + ' cm olan bir daire diliminin [ÇEVRE]si kaç cm\'dir? (π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        '120°/360° = 1/3 çevre = ' + H.fmt(arc) + ' cm, iki yarıçap eklenirse ' + (2 * r) + ' cm uzunluğundadır, çevre = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T09 拱門形（上方半圓 + 下方長方形 3 條邊）
      var d = H.pick([14, 20]), sideH = H.pick([12, 15, 20]);
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      var ans = H.rd(arc + d + 2 * sideH, 2);
      return H.mkQ(1, 'Bir kemer kapı, alt kısmı genişliği ' + d + ' cm, yüksekliği ' + sideH + ' cm olan bir dikdörtgen ve üst kısmı çapı ' + d + ' cm olan bir yarım daireden oluşmaktadır. Kemer kapının dış çevresini bulun. (π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans + d, 2)) + ' cm', H.fmt(H.rd(arc + 2 * sideH, 2)) + ' cm', H.fmt(H.rd(d * pi + 2 * sideH, 2)) + ' cm'],
        'Dış çevre şunları içerir: yarım çember yay uzunluğu (' + H.fmt(arc) + ') + sağ ve sol iki düz kenar (' + (2 * sideH) + ') + taban kenarı (' + d + ')= ' + H.fmt(ans) + ' cm (ortadaki birleşim yeri tekrar sayılmamalıdır).', { mode: 'word' });
    },
    function () { // T10 靠牆圍半圓形菜園（直徑靠牆不需圍欄！）
      var d = H.pick([14, 21, 28]);
      var ans = (d * 22 / 7) / 2;
      return H.mkQ(1, 'Bir çiftçi düz bir duvara yaslayarak çitle çapı ' + d + ' m olan yarım daire şeklinde bir sebze bahçesi çevreliyor (duvar kenarına çit gerekmiyor). Kaç metre çit gerekir? (π = 22/7 alınız)',
        ans + ' metre', [(ans + d) + ' metre', (ans * 2) + ' metre', (ans + d / 2) + ' metre'],
        'Çap duvara yaslı olduğu için yalnızca yarım daire yayının uzunluğu çevrelenir: ' + d + ' × 22/7 ÷ 2 = ' + ans + ' metre.', { mode: 'fill' });
    },
    function () { // T11 兩個相等半圓背對背拼合（S 形波浪弧長）
      var d = H.pick([14, 20]);
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var ans = H.rd(d * pi, 2);
      return H.mkQ(1, 'Çapları eşit ve ' + d + ' cm olan iki yarım daire yayı uç uca eklenerek \'S\' şeklinde bir eğri oluşturuluyor. Bu eğrinin toplam uzunluğu kaç cm\'dir? (π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans / 2, 2)) + ' cm', H.fmt(H.rd(ans + 2 * d, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm'],
        'İki özdeş yarım daire yayı birleşince tam 1 dairenin çevresine eşit olur: ' + d + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T12 概念辨析：圓切成兩個半圓，周界總和增加了多少？
      var d = H.pick([10, 12, 16, 20]);
      return H.mkQ(1, 'Çapı ' + d + ' cm olan daire şeklindeki karton çapı boyunca kesilerek iki yarım daireye ayrılıyor. Bu iki yarım dairenin çevreleri toplamı, başlangıçtaki dairenin çevresine göre kaç cm artmıştır?',
        (d * 2) + ' cm', [d + ' cm', '0 cm (toplam çevre değişmez)', (d / 2) + ' cm'],
        'Tek bir kesimle \'iki çap\' uzunluğunda yeni kenar oluşur, bu nedenle toplam çevre 2 × ' + d + ' = ' + (d * 2) + ' cm!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 忘加直徑陷阱（半圓周界標準選擇題）
      var r = H.pick([7, 14]);
      var arc = (r * 22) / 7;
      var ans = arc + 2 * r;
      return H.mkQ(2, 'Yarım daire şeklindeki bir tahta levhanın yarıçapı ' + r + ' cm\'dir. Çevresi kaç cm\'dir? (π = 22/7 alınız)',
        ans + ' cm', [arc + ' cm', (arc + r) + ' cm', (2 * arc) + ' cm'],
        'En sık yapılan hata tuzağı! Yarım dairenin çevresine mutlaka \'çap (2r = ' + (2 * r) + ' cm)": ' + arc + ' + ' + (2 * r) + ' = ' + ans + ' cm (yalnızca 1 yarıçap eklemek veya çapı eklemeyi unutmak tüm puanı kaybettirir).',
        { mode: 'mc', trap: 'Yarım dairenin çevresine çap (2r) eklenmelidir' });
    },
    function () { // T14 已知半圓周界反推半徑／直徑（高頻名校題！）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var p = H.rd(r * pi + 2 * r, 2); // e.g. r=7 -> 36; r=10 -> 51.4
      return H.mkQ(2, 'Bir yarım dairenin çevresi ' + H.fmt(p) + ' cm\'dir. Bu yarım dairenin yarıçapını bulunuz. (π = ' + piLbl + ')',
        r + ' cm', [(r * 2) + ' cm', H.fmt(H.rd(p / pi, 1)) + ' cm', (r + 2) + ' cm'],
        'Yarım daire çevresi = (π + 2) × r; r = ' + H.fmt(p) + ' ÷ (' + piLbl + ' + 2) = ' + r + ' cm (sakın doğrudan π\'ye bölmeyiniz!).',
        { mode: 'word', trap: 'Yarım daire çevresinden yarıçap bulma (÷(π+2))' });
    },
    function () { // T15 跑道「跑 N 圈」＋ 單位混用（直道米、闊厘米或總距離公里）
      var d = 70, straight = 90; // 1 圈 = 220 + 180 = 400 m!
      var laps = H.pick([3, 4, 5]);
      var totalKm = H.fmt((400 * laps) / 1000, 1);
      return H.mkQ(2, H.pick(H.NAMES) + ' Düz kısımları 90 m ve iki ucundaki yarım dairelerin çapı 70 m olan standart bir koşu pistinin etrafında ' + laps + ' tur koştu. Toplam kaç kilometre koşmuştur? (π = 22/7 alınız)',
        totalKm + ' km', [(400 * laps) + ' km', H.fmt((400 * laps + 140 * laps) / 1000, 2) + ' km', H.fmt((400 * laps) / 100, 1) + ' km'],
        '1 tur = 70 × 22/7 + 90 × 2 = 220 + 180 = 400 m; ' + laps + ' tur = ' + (400 * laps) + ' metre = ' + totalKm + ' km (metreyi kilometreye çevirirken ÷ 1000 yapmaya dikkat!).',
        { mode: 'word', trap: 'Pistte çoklu tur + m\'den km\'ye birim dönüştürme tuzağı' });
    },
    function () { // T16 雙半圓太極／大小半圓組合周界（大弧 ＋ 兩小弧，無直邊！）
      var D = H.pick([14, 28]); // 大半圓直徑 D，底下兩個直徑 D/2 的小半圓 -> 總周界剛好 = πD！
      var ans = (D * 22) / 7;
      return H.mkQ(2, 'Bir şekil, üstte çapı ' + D + ' cm olan 1 büyük yarım daire yayı ile altta çapları ' + (D / 2) + ' cm olan 2 küçük yarım daire yayından oluşmaktadır (düz kenarı yoktur). Bu şeklin çevresi kaç cm\'dir? (π = 22/7 alınız)',
        ans + ' cm', [(ans + D) + ' cm', (ans / 2) + ' cm', (ans * 1.5) + ' cm'],
        'Büyük yarım daire yayı = ' + (ans / 2) + ' cm; iki küçük yarım daire yayı birleşince tam çapı ' + (D / 2) + ' cm olan 1 dairenin çevresine eşit olur = ' + (ans / 2) + ' cm; toplam çevre = ' + ans + ' cm!',
        { mode: 'mc', trap: 'Büyük yarım daire yayı + iki küçük yarım daire yayı (çap kenarı yok)' });
    },
    function () { // T17 扇形周界給「圓心角 90°」與「直徑」混淆陷阱！
      var d = H.pick([20, 28]);
      var r = d / 2;
      var pi = d === 28 ? (22 / 7) : 3.14;
      var piLbl = d === 28 ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 4, 2);
      var ans = H.rd(arc + d, 2);
      return H.mkQ(2, 'Çapı ' + d + ' cm olan daire şeklindeki bir pizzadan merkez açısı 90° olan bir daire dilimi kesiliyor. Bu dilimin çevresi kaç cm\'dir? (π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(arc + 2 * d, 2)) + ' cm', H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm'],
        'Soruda verilen çap ' + d + ' cm\'dir (yarıçap ' + r + ' cm): yay uzunluğu = ' + d + ' × ' + piLbl + ' ÷ 4 = ' + H.fmt(arc) + ' cm, iki yarıçap da eklendiğinde (toplam ' + d + ' cm)= ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', trap: 'Çap verilerek 90°\'lik daire diliminin çevresini bulma' });
    },
    function () { // T18 跑道內加兩條虛線直徑是多餘干擾（概念判斷）
      return H.mkQ(2, 'Bir dikdörtgen ve sağ-sol iki yarım daireden oluşan standart bir koşu pistinin dış çevresini hesaplarken aşağıdaki işlemlerden hangisi doğrudur? (Düz kenar uzunluğu L, yarım daire çapı D olsun)',
        'π × D + 2 × L',
        ['π × D + 2 × L + 2 × D', 'π × D + L', '2 × π × D + 2 × L'],
        'Pistin iç kısmındaki iki çap şeklin içinde kaldığı için dış çevreye dahil değildir; bu nedenle yalnızca \'1 tam daire çevresi (πD) + 2 düz kenar (2L)\' hesaplanır.',
        { mode: 'mc', trap: 'Dış çevreye iç birleşim çizgileri dahil edilmez' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓環扇形（同心圓 1/4 圓環周界）
      var R = 14, r = 7; // outer arc = 22, inner arc = 11, two straight segments = 2*(14-7)=14 -> 47 cm!
      var ans = 22 + 11 + 2 * (R - r);
      return H.mkQ(3, 'Çeyrek daire halkası şeklindeki bir kağıt yelpazenin büyük daire yarıçapı 14 cm, küçük daire yarıçapı 7 cm\'dir. Bu kağıt yelpazenin çevresini bulunuz. (π = 22/7 alınız)',
        ans + ' cm', ['33 cm', '40 cm', '61 cm'],
        'Dış yay uzunluğu = 2×14×22/7÷4 = 22 cm; iç yay uzunluğu = 2×7×22/7÷4 = 11 cm; sağ ve sol iki düz kenarın her biri (14 − 7) = 7 cm\'dir, toplam 22 + 11 + 7×2 = ' + ans + ' cm!',
        { mode: 'word', trap: 'Halka dilimi çevresi = dış yay + iç yay + 2×halka genişliği' });
    },
    function () { // T20 正方形四邊各向外貼一個半圓（四葉花周界）
      var s = H.pick([7, 10, 14]);
      var pi = s === 10 ? 3.14 : (22 / 7);
      var piLbl = s === 10 ? '3.14' : '22/7';
      var ans = H.rd(2 * s * pi, 2); // 4 個半圓 = 2 個完整圓周！
      return H.mkQ(3, 'Bir kenar uzunluğu ' + s + ' cm olan bir karenin dört kenarını çap kabul ederek dışa doğru 4 yarım daire çiziliyor ve dört yapraklı bir çiçek deseni oluşturuluyor. Bu çiçeğin dış çevresini bulunuz. (π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans + 4 * s, 2)) + ' cm', H.fmt(H.rd(ans / 2, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm'],
        'Dış çevre tamamen 4 yarım daire yayından oluşur (= 2 tam daire çevresi); karenin dört kenarı içte kaldığı için sayılmaz! Çevre = 2 × ' + s + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'word', trap: 'Dört yapraklı çiçek dış çevresi = 2 daire çevresi (içteki kare sayılmaz)' });
    }
  ];

  // =========================================================================
  // 09. MATH-P6-09-CIRCAREA：圓面積與圓環面積（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-09-CIRCAREA'] = [
    function () { // T01 已知半徑求圓面積（π = 3.14，附圖）
      var r = H.pick([3, 4, 5, 6, 8, 10]);
      var area = H.rd(3.14 * r * r, 2);
      return H.mkQ(1, 'Şekildeki çemberin yarıçapı ' + r + ' cm\'dir. Bu dairenin alanını bulunuz. (π = 3.14 alınız)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(2 * 3.14 * r, 2)) + ' cm²', H.fmt(H.rd(3.14 * r, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²'],
        'Daire alanı = π × yarıçap × yarıçap = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' cm² (sakın cm olarak yazmayınız).',
        { mode: 'fill', svg: H.SVG.circle(r, false, 'cm') });
    },
    function () { // T02 已知直徑求圓面積（π = 3.14，附圖）
      var d = H.pick([8, 10, 12, 16, 20]);
      var r = d / 2, area = H.rd(3.14 * r * r, 2);
      return H.mkQ(1, 'Şekildeki çemberin çapı ' + d + ' cm\'dir. Bu dairenin alanını bulunuz. (π = 3.14 alınız)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * d * d, 2)) + ' cm²', H.fmt(H.rd(3.14 * d, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²'],
        'Önce yarıçapı bulalım: ' + d + ' ÷ 2 = ' + r + ' cm; alan = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' cm²。',
        { mode: 'fill', svg: H.SVG.circle(d, true, 'cm') });
    },
    function () { // T03 半徑是 7 的倍數求圓面積（π = 22/7）
      var r = H.pick([7, 14, 21]);
      var area = (22 * r * r) / 7;
      return H.mkQ(1, 'Daire şeklindeki bir havuzun yarıçapı ' + r + ' m\'dir. Su yüzeyinin alanı kaç m²\'dir? (π = 22/7 alınız)',
        area + ' m²', [((2 * 22 * r) / 7) + ' m²', (area / 2) + ' m²', (area * 2) + ' m²'],
        'Alan = 22/7 × ' + r + ' × ' + r + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 半圓面積（π = 22/7 或 3.14，附圖）
      var r = H.pick([7, 10, 14]);
      var pi = r === 10 ? 3.14 : (22 / 7);
      var piLbl = r === 10 ? '3.14' : '22/7';
      var area = H.rd((pi * r * r) / 2, 2);
      return H.mkQ(1, 'Şekildeki yarım dairenin yarıçapı ' + r + ' cm\'dir. Bu yarım dairenin alanını bulunuz. (π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(pi * r + 2 * r, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'Yarım daire alanı = ' + piLbl + ' × ' + r + ' × ' + r + ' ÷ 2 = ' + H.fmt(area) + ' cm² (alan hesabında çap eklenmez!).',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_r', r, 0, 'cm') });
    },
    function () { // T05 四分一圓面積（附圖）
      var r = H.pick([4, 8, 10, 14]);
      var pi = r === 14 ? (22 / 7) : 3.14;
      var piLbl = r === 14 ? '22/7' : '3.14';
      var area = H.rd((pi * r * r) / 4, 2);
      return H.mkQ(1, 'Şekildeki yarıçapı ' + r + ' cm olan çeyrek dairenin alanını bulunuz. (π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(area * 4, 2)) + ' cm²', H.fmt(H.rd((2 * pi * r) / 4 + 2 * r, 2)) + ' cm²'],
        'Çeyrek daire alanı = ' + piLbl + ' × ' + r + ' × ' + r + ' ÷ 4 = ' + H.fmt(area) + ' cm²。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('quarter', r, 0, 'cm') });
    },
    function () { // T06 圓環面積（大圓減小圓，附圖）
      var pair = H.pick([[10, 6, 3.14, '3.14'], [10, 8, 3.14, '3.14'], [14, 7, 22 / 7, '22/7'], [21, 14, 22 / 7, '22/7']]);
      var R = pair[0], r = pair[1], pi = pair[2], piLbl = pair[3];
      var area = H.rd(pi * (R * R - r * r), 2);
      var wrongDiffSq = H.rd(pi * (R - r) * (R - r), 2);
      return H.mkQ(1, 'Şekildeki eş merkezli daire halkasının büyük daire yarıçapı ' + R + ' cm, küçük daire yarıçapı ' + r + ' cm\'dir. Boyalı halkanın alanını bulunuz. (π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(wrongDiffSq) + ' cm²', H.fmt(H.rd(pi * R * R, 2)) + ' cm²', H.fmt(H.rd(pi * (R + r), 2)) + ' cm²'],
        'Daire halkası alanı = π × (R² − r²) = ' + piLbl + ' × (' + (R * R) + ' − ' + (r * r) + ') = ' + H.fmt(area) + ' cm² (sakın yanlışlıkla π × (R − r)² = ' + H.fmt(wrongDiffSq) + '!)。',
        { mode: 'word', svg: H.SVG.ringOrSquare('ring', R, r, 'cm') });
    },
    function () { // T07 切餅拼長方形公式原理（概念選擇）
      var r = H.pick([5, 7, 10]);
      return H.mkQ(1, 'Yarıçapı ' + r + ' cm olan bir daire çok sayıda eş küçük dilime bölünüp yan yana dizilerek yaklaşık bir dikdörtgen oluşturuluyor. Bu yaklaşık dikdörtgenin \'uzun kenarı\' ve \'kısa kenarı\' sırasıyla neye yaklaşır?',
        'Uzun kenar = daire çevresinin yarısı (πr), kısa kenar = yarıçap (r)',
        ['Uzun kenar = tam daire çevresi (2πr), kısa kenar = yarıçap (r)', 'Uzun kenar = çap (2r), kısa kenar = yarıçap (r)', 'Uzun kenar = daire çevresinin yarısı (πr), kısa kenar = çap (2r)'],
        'Dikdörtgen oluşturulduğunda alt ve üst kenarların her biri daire yayının yarısından oluşur; bu nedenle uzun kenar = πr, kısa kenar = r olur ve buradan daire alanı = πr × r = πr² elde edilir.', { mode: 'mc' });
    },
    function () { // T08 已知圓周反求圓面積（兩步必考題！）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var c = H.rd(2 * pi * r, 2);
      var area = H.rd(pi * r * r, 2);
      return H.mkQ(1, 'Daire şeklindeki bir çiçek tarhının çevresi ' + H.fmt(c) + ' m\'dir. Alanı kaç m²\'dir? (π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(area * 4, 2)) + ' m²', H.fmt(H.rd(c * r, 2)) + ' m²', H.fmt(H.rd(area / 2, 2)) + ' m²'],
        'Adımlar: (1) Yarıçap = ' + H.fmt(c) + ' ÷ ' + piLbl + ' ÷ 2 = ' + r + ' m; (2) Alan = ' + piLbl + ' × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' m²。',
        { mode: 'word' });
    },
    function () { // T09 正方形減內接圓陰影面積（附圖）
      var s = H.pick([10, 14, 20]);
      var r = s / 2;
      var pi = s === 14 ? (22 / 7) : 3.14;
      var piLbl = s === 14 ? '22/7' : '3.14';
      var ans = H.rd(s * s - pi * r * r, 2);
      return H.mkQ(1, 'Şekildeki karenin bir kenarı ' + s + ' cm olup içine sığabilecek en büyük daire çizilmiştir. Gri taralı bölgenin alanını bulunuz. (π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(pi * r * r, 2)) + ' cm²', (s * s) + ' cm²', H.fmt(H.rd(s * s - pi * s, 2)) + ' cm²'],
        'Taralı alan = kare alanı − daire alanı = ' + (s * s) + ' − ' + H.fmt(H.rd(pi * r * r, 2)) + ' = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', svg: H.SVG.ringOrSquare('square', s, 0, 'cm') });
    },
    function () { // T10 60° / 120° 扇形面積
      var r = H.pick([6, 12]);
      var deg = H.pick([60, 120]);
      var area = H.rd(3.14 * r * r * (deg / 360), 2);
      return H.mkQ(1, 'Yarıçapı ' + r + ' cm, merkez açısı ' + deg + ' ° olan daire diliminin alanını bulunuz. (π = 3.14 alınız)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * r * r, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'Daire dilimi alanı = 3.14 × ' + r + ' × ' + r + ' × (' + deg + '° ÷ 360°) = ' + H.fmt(area) + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 跑道總面積（中間長方形 ＋ 兩端半圓拼一圓）
      var d = 14, L = H.pick([20, 30, 40]);
      var area = L * d + (22 * 7 * 7) / 7; // 154 + L*14
      return H.mkQ(1, 'Şekildeki spor sahası, ortada uzunluğu ' + L + ' metre, kısa kenarı ' + d + ' m olan bir dikdörtgen ile sağ ve soldaki iki yarım daireden oluşmaktadır. Tüm spor sahasının alanını bulunuz. (π = 22/7 alınız)',
        area + ' m²', [(L * d + 22 * 14 * 14 / 7) + ' m²', (L * d + 44) + ' m²', (L * d) + ' m²'],
        'İki uçtaki yarım daire birleşerek yarıçapı 7 m olan 1 daire oluşturur (154 m²) + ortadaki dikdörtgen (' + L + ' × 14 = ' + (L * d) + ' m²)= ' + area + ' m²。',
        { mode: 'word', svg: H.SVG.semiOrTrack('track', d, L, 'm') });
    },
    function () { // T12 羊綁在草地木樁能吃到的最大面積
      var rope = H.pick([7, 10, 14]);
      var pi = rope === 10 ? 3.14 : (22 / 7);
      var piLbl = rope === 10 ? '3.14' : '22/7';
      var area = H.rd(pi * rope * rope, 2);
      return H.mkQ(1, 'Bir koyun, düz bir çayırlığın ortasındaki kazığa ' + rope + ' m uzunluğunda bir iple bağlanmıştır. Bu koyun en fazla ne kadar alandaki otları yiyebilir? (π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(2 * pi * rope, 2)) + ' m²', H.fmt(H.rd(area / 4, 2)) + ' m²', H.fmt(H.rd(area / 2, 2)) + ' m²'],
        'İp uzunluğu olan ' + rope + ' m dairenin yarıçapıdır: alan = ' + piLbl + ' × ' + rope + ' × ' + rope + ' = ' + H.fmt(area) + ' m²。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 半徑擴大 N 倍，面積擴大 N² 倍！（高頻概念陷阱）
      var k = H.pick([2, 3, 4]);
      return H.mkQ(2, 'Bir dairenin çapı başlangıçtakinin ' + k + ' katına çıkarılırsa alanı başlangıçtakinin kaç katına çıkar?',
        (k * k) + ' katı', [k + ' katı', (k * 2) + ' katı', (k * k * k) + ' katı'],
        'Alan, yarıçapın (veya çapın) karesiyle doğru orantılıdır! ' + k + ' katına çıkarıldığında alan ' + k + ' × ' + k + ' = ' + (k * k) + ' katına çıkar (çevre ile karıştırıp yanlışlıkla ' + k + ' katını seçmeyiniz).',
        { mode: 'mc', trap: 'Alan yarıçapın karesiyle değişir (k² katı)' });
    },
    function () { // T14 圓環題給「內圓半徑」與「小路闊度」（非直接給外半徑！）
      var r = H.pick([5, 7, 10]), road = H.pick([2, 3, 7]);
      var R = r + road;
      var pi = (r % 7 === 0 && road % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0 && road % 7 === 0) ? '22/7' : '3.14';
      var area = H.rd(pi * (R * R - r * r), 2);
      return H.mkQ(2, 'Yarıçapı ' + r + ' m olan daire şeklindeki bir havuzun etrafına genişliği ' + road + ' m olan halka şeklinde bir yürüyüş yolu yapılmıştır. Bu yolun alanı kaç m²\'dir? (π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(pi * road * road, 2)) + ' m²', H.fmt(H.rd(pi * (r * r - road * road), 2)) + ' m²', H.fmt(H.rd(pi * R * R, 2)) + ' m²'],
        'Önce dış daire yarıçapı R = ' + r + ' + ' + road + ' = ' + R + ' m bulunur; yolun alanı = ' + piLbl + ' × (' + R + '² − ' + r + '²) = ' + H.fmt(area) + ' m²。',
        { mode: 'word', trap: 'Halka dış yarıçapı = iç yarıçap + yol genişliği' });
    },
    function () { // T15 圓面積公式誤用 r×2 代替 r²（反辨識陷阱）
      var r = H.pick([6, 8, 9]);
      var ans = H.rd(3.14 * r * r, 2);
      var wrong = H.rd(3.14 * r * 2, 2);
      return H.mkQ(2, 'Yarıçapı ' + r + ' cm olan bir dairenin alanını hesaplarken ' + H.pick(H.NAMES) + ' yanlışlıkla \'3.14 × ' + r + ' × 2 = ' + H.fmt(wrong) + '\' olarak hesaplamıştır. Doğru cevap onun bulduğundan kaç cm² daha fazladır? (π = 3.14 alınız)',
        H.fmt(H.rd(ans - wrong, 2)) + ' cm²', [H.fmt(ans) + ' cm²', H.fmt(wrong) + ' cm²', '0 cm²'],
        'Doğru daire alanı = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(ans) + ' cm² olup yanlış hesaplanan çevreden farkı: ' + H.fmt(H.rd(ans - wrong, 2)) + ' cm²。',
        { mode: 'fill', trap: 'r² (alan) ile 2r (çevre) ayrımı' });
    },
    function () { // T16 切餅拼長方形後「周界比圓周多出 2r」（經典名校陷阱！）
      var r = H.pick([5, 7, 8, 10]);
      var area = H.rd(3.14 * r * r, 2);
      return H.mkQ(2, 'Bir daire eş parçalara ayrılıp yaklaşık bir dikdörtgen oluşturulduğunda, bu yaklaşık dikdörtgenin çevresinin ilk dairenin çevresinden ' + (2 * r) + ' cm daha fazla olduğu görülüyor. İlk dairenin alanı kaç cm²\'dir? (π = 3.14 alınız)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * (2 * r) * (2 * r), 2)) + ' cm²', H.fmt(H.rd(2 * 3.14 * r, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'Dikdörtgen oluşturulduğunda fazladan oluşan iki kısa kenar tam olarak \'2 yarıçap\' uzunluğundadır! Bu nedenle r = ' + (2 * r) + ' ÷ 2 = ' + r + ' cm, daire alanı = 3.14 × ' + r + '² = ' + H.fmt(area) + ' cm²。',
        { mode: 'word', trap: 'Dikdörtgende artan çevre = 2r bilgisinden alanı bulma' });
    },
    function () { // T17 圓內最大正方形（直徑作對角線！）或給直徑求圓面積單位陷阱
      var d = H.pick([10, 14, 20]);
      var r = d / 2;
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var sqArea = (d * d) / 2; // 兩條垂直對角線 d × d ÷ 2
      var ans = H.rd(pi * r * r - sqArea, 2);
      return H.mkQ(2, 'Çapı ' + d + ' cm olan bir dairenin içine en büyük kare çiziliyor (köşegeni çaptır). Dairenin içinde karenin dışında kalan bölgenin alanı kaç cm²\'dir? (π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(pi * r * r, 2)) + ' cm²', sqArea + ' cm²', H.fmt(H.rd(d * d - pi * r * r, 2)) + ' cm²'],
        'Daire alanı = ' + H.fmt(H.rd(pi * r * r, 2)) + ' cm²; içteki kare, tabanı ' + d + ', yüksekliği ' + r + ' olan iki üçgene ayrılabilir, alanı = ' + d + ' × ' + r + ' = ' + sqArea + ' cm²; kalan = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', trap: 'Daire içindeki en büyük kare alanı = d × r' });
    },
    function () { // T18 周界相同比面積（圓 > 正方形 > 長方形，概念必考！）
      return H.mkQ(2, 'Uzunlukları tamamen eşit üç tel kullanılarak ayrı ayrı bir daire, bir kare ve bir dikdörtgen oluşturuluyor. Hangi şeklin alanı en büyüktür?',
        'Daire', ['Kare', 'Dikdörtgen', 'Üç şeklin alanı da birbirine eşittir'],
        'Eşit çevre kuralı: Çevreleri aynı olduğunda kenar sayısı fazla olan düzgün çokgenin alanı daha büyüktür; en büyük alan daireye aittir (Daire > Kare > Dikdörtgen).',
        { mode: 'mc', trap: 'Aynı çevrede alan karşılaştırması (en büyük daire)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 葉片陰影（兩個四分一圓重疊減正方形：2 × 1/4πr² − r²）
      var r = H.pick([10, 14]);
      var pi = r === 14 ? (22 / 7) : 3.14;
      var piLbl = r === 14 ? '22/7' : '3.14';
      var ans = H.rd((pi * r * r) / 2 - r * r, 2);
      return H.mkQ(3, 'Bir kenar uzunluğu ' + r + ' cm olan bir karenin içine, karşılıklı iki köşesi merkez ve ' + r + ' cm yarıçaplı birer çeyrek daire çiziliyor; ikisinin kesişimi \'yaprak\' şeklinde taralı bir bölge oluşturuyor. Taralı yaprak bölgesinin alanını bulunuz. (π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(r * r - (pi * r * r) / 4, 2)) + ' cm²', H.fmt(H.rd((pi * r * r) / 4, 2)) + ' cm²', (r * r) + ' cm²'],
        'Klasik kesişen alan sorusu! Kesişen yaprak = 2 çeyrek daire alanı − kare alanı = yarım daire alanı − kare alanı = ' + H.fmt(H.rd((pi * r * r) / 2, 2)) + ' − ' + (r * r) + ' = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', trap: 'Kesişen şekil yaprak alanı (yarım daire − kare)' });
    },
    function () { // T20 已知「以 r 為邊長的正方形面積」（即 r²）直接求圓面積（不需開方！）
      var sq = H.pick([20, 30, 40, 50]);
      var ans = H.rd(3.14 * sq, 2);
      return H.mkQ(3, 'Bir karenin alanı ' + sq + ' cm²\'dir. Bu karenin bir kenar uzunluğu yarıçap kabul edilerek bir daire çizilirse bu dairenin alanı kaç cm² olur? (π = 3.14 alınız)',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(3.14 * sq * sq, 1)) + ' cm²', H.fmt(H.rd(3.14 * sq / 4, 2)) + ' cm²', H.fmt(H.rd(2 * 3.14 * sq, 2)) + ' cm²'],
        'Pratik yerine koyma yöntemi: Kare alanı = kenar × kenar = r² = ' + sq + ' cm²! r\'yi bulmaya gerek kalmadan doğrudan daire alanına yazılır = πr² = 3.14 × ' + sq + ' = ' + H.fmt(ans) + ' cm²!',
        { mode: 'mc', trap: 'r² değerini doğrudan yerine koyarak daire alanı bulma' });
    }
  ];

  // =========================================================================
  // 10. MATH-P6-10-SPEED：速率與行程圖（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-10-SPEED'] = [
    function () { // T01 基本求速率（km/h）
      var t = H.ri(2, 5), v = H.pick([40, 45, 50, 60, 75]), d = v * t;
      return H.mkQ(1, 'Bir otobüs otoyolda ' + d + ' km yol almış ve bu yolculuk ' + t + ' saat sürmüştür. Otobüsün ortalama sürati kaç km/h\'dir?',
        v + ' km/h', [(v + 10) + ' km/h', (d * t) + ' km/h', Math.round(v / 2) + ' km/h'],
        'Sürat = Yol ÷ Zaman = ' + d + ' ÷ ' + t + ' = ' + v + ' km/h。', { mode: 'fill' });
    },
    function () { // T02 基本求距離（m/s）
      var v = H.ri(4, 9), t = H.pick([15, 20, 25, 30, 40]), d = v * t;
      return H.mkQ(1, H.pick(H.NAMES) + ' ile ' + v + ' m/s süratle atletizm pistinde ' + t + ' saniye koştu. Toplam kaç metre koşmuştur?',
        d + ' metre', [(d + v) + ' metre', H.fmt(H.rd(t / v, 1)) + ' metre', (v + t) + ' metre'],
        'Yol = Sürat × Zaman = ' + v + ' × ' + t + ' = ' + d + ' metre.', { mode: 'fill' });
    },
    function () { // T03 基本求時間（小時）
      var v = H.pick([50, 60, 75, 80]), t = H.pick([1.5, 2, 2.5, 3, 4]), d = H.rd(v * t, 1);
      return H.mkQ(1, 'Bir feribot ' + v + ' km/h hızla ' + H.fmt(d) + ' km yolu kaç saatte alır?',
        H.fmt(t) + ' saat', [H.fmt(t + 1) + ' saat', H.fmt(d * v) + ' saat', H.fmt(H.rd(t / 2, 2)) + ' saat'],
        'Zaman = Yol ÷ Hız = ' + H.fmt(d) + ' ÷ ' + v + ' = ' + H.fmt(t) + ' saat.', { mode: 'fill' });
    },
    function () { // T04 行程圖讀圖：靜止休息時間（附動態行程圖）
      var t1 = 1, t2 = H.pick([1.5, 2]), t3 = t2 + 1, d1 = H.pick([12, 16, 20]);
      var restMin = Math.round((t2 - t1) * 60);
      return H.mkQ(1, 'Şekilde ' + H.pick(H.NAMES) + ' tarafından yapılan bisiklet yolculuğunun grafiği verilmiştir; yol boyunca kaç dakika 【dinlenmiştir (durmuştur)】?',
        restMin + ' dakika', [Math.round(t1 * 60) + ' dakika', Math.round(t3 * 60) + ' dakika', '0 dakika'],
        'Yol-zaman grafiğindeki yatay doğru parçası mesafenin değişmediğini (durup dinlenildiğini) gösterir: ' + t1 + ' saat ile ' + t2 + ' saat arası, toplam ' + H.fmt(t2 - t1) + ' saat = ' + restMin + ' dakika.',
        { mode: 'fill', svg: H.SVG.travelGraph([[0, 0], [t1, d1], [t2, d1], [t3, d1 * 2]], t3, d1 * 2, 'saat', 'km') });
    },
    function () { // T05 行程圖讀圖：求某段平均速率（附圖）
      var t1 = 2, d1 = H.pick([16, 20, 24, 30]), v = d1 / t1;
      return H.mkQ(1, 'Aşağıdaki yol-zaman grafiğine göre ilk ' + t1 + ' saatteki ortalama hız kaç km/h\'tir?',
        v + ' km/h', [d1 + ' km/h', (v / 2) + ' km/h', (v * 2) + ' km/h'],
        'İlk ' + t1 + ' saatte ' + d1 + ' km yol gidildi, hız = ' + d1 + ' ÷ ' + t1 + ' = ' + v + ' km/h。',
        { mode: 'fill', svg: H.SVG.travelGraph([[0, 0], [t1, d1], [3, d1], [4, d1 + 10]], 4, d1 + 10, 'saat', 'km') });
    },
    function () { // T06 速率單位換算：m/s → km/h（× 3.6）
      var ms = H.pick([5, 10, 15, 20, 25]);
      var kmh = ms * 3.6;
      return H.mkQ(1, 'Hızı ' + ms + ' m/s biriminden km/h birimine çevirin:', kmh + ' km/h',
        [(ms * 60) + ' km/h', (ms * 10) + ' km/h', H.fmt(H.rd(ms / 3.6, 1)) + ' km/h'],
        '1 saat = 3600 saniye, 1 km = 1000 m: ' + ms + ' × 3600 ÷ 1000 = ' + ms + ' × 3.6 = ' + kmh + ' km/h。', { mode: 'fill' });
    },
    function () { // T07 速率單位換算：km/h → m/s（÷ 3.6）
      var kmh = H.pick([18, 36, 54, 72, 90, 108]);
      var ms = kmh / 3.6;
      return H.mkQ(1, 'Bir metro treni ' + kmh + ' km/h hızla hareket ediyorsa saniyede kaç metre (m/s) yol alır?',
        ms + ' m/s', [(kmh / 60) + ' m/s', (kmh * 3.6) + ' m/s', (ms * 10) + ' m/s'],
        kmh + ' × 1000 ÷ 3600 = ' + kmh + ' ÷ 3.6 = ' + ms + ' m/s。', { mode: 'fill' });
    },
    function () { // T08 時間為分鐘（30 分鐘 / 45 分鐘）求距離
      var v = H.pick([40, 60, 80]);
      var mins = H.pick([15, 30, 45]);
      var d = (v * mins) / 60;
      return H.mkQ(1, 'Bir otomobil ' + v + ' km/h hızla ' + mins + ' dakika yol alırsa toplam kaç km yol gider?',
        d + ' km', [(v * mins) + ' km', (d * 2) + ' km', (v / mins) + ' km'],
        'Önce ' + mins + ' dakikayı saate çevirme: ' + mins + '/60 = ' + H.frac(mins, 60) + ' saat; Yol = ' + v + ' × ' + H.frac(mins, 60) + ' = ' + d + ' km.', { mode: 'fill' });
    },
    function () { // T09 兩者相向而行（相遇問題）
      var v1 = H.pick([40, 45, 50]), v2 = H.pick([50, 55, 60]), t = H.ri(2, 4), d = (v1 + v2) * t;
      return H.mkQ(1, 'A ve B araçları, aralarındaki mesafe ' + d + ' km olan iki kasabadan aynı anda birbirlerine doğru hareket ediyor. A aracının hızı ' + v1 + ' km/h, B aracının hızı ' + v2 + ' km/h ise iki araç kaç saat sonra karşılaşır?',
        t + ' saat', [(t + 1) + ' saat', H.fmt(H.rd(d / v1, 1)) + ' saat', H.fmt(H.rd(d / Math.abs(v2 - v1 + 1), 1)) + ' saat'],
        'Karşılaşma süresi = Toplam yol ÷ Hızlar toplamı = ' + d + ' ÷ (' + v1 + ' + ' + v2 + ') = ' + t + ' saat.', { mode: 'word' });
    },
    function () { // T10 同向而行求相距距離
      var v1 = H.pick([65, 70, 80]), v2 = H.pick([45, 50, 55]), t = H.ri(2, 4), gap = (v1 - v2) * t;
      return H.mkQ(1, 'Bir kamyon ile bir otomobil aynı anda aynı duraktan aynı yöne doğru hareket ediyor. Otomobilin hızı ' + v1 + ' km/h, kamyonun hızı ' + v2 + ' km/h，' + t + ' saat sonra iki araç arasındaki mesafe kaç km olur?',
        gap + ' km', [((v1 + v2) * t) + ' km', (v1 - v2) + ' km', (gap + 10) + ' km'],
        'Aynı yönde aradaki mesafe = (Hız farkı) × Zaman = (' + v1 + ' − ' + v2 + ') × ' + t + ' = ' + gap + ' km.', { mode: 'word' });
    },
    function () { // T11 比較誰跑得最快（相同距離時間越短越快）
      return H.mkQ(1, 'Dört öğrenci 100 m koşu finaline katılıyor ve dereceleri aşağıda veriliyor. Hangi öğrencinin hızı 【en yüksektir】?',
        'Emir: 14.8 saniye',
        ['Yusuf: 15.4 saniye', 'Ali: 16.1 saniye', 'Kerem: 15.05 saniye'],
        'Mesafe aynı olduğunda süre ne kadar kısa olursa hız o kadar yüksek olur! 14.8 saniye en kısa süre olduğu için en hızlı Emir\'dir.', { mode: 'mc' });
    },
    function () { // T12 出發與到達時間差求速率
      var v = H.pick([48, 56, 60, 72]), d = v * 1.5;
      return H.mkQ(1, 'Bir gezi otobüsü saat 09.15\'te okuldan hareket edip saat 10.45\'te varış noktasına ulaşıyor. Yol boyunca toplam ' + d + ' km yol aldığına göre ortalama hızı kaç km/h\'tir?',
        v + ' km/h', [(d / 2) + ' km/h', H.fmt(H.rd(d / 1.3, 1)) + ' km/h', (v + 12) + ' km/h'],
        'Yolculuk süresi = 10:45 − 9:15 = 1 saat 30 dakika = 1.5 saat (sakın 1.3 saat sanmayın!); Hız = ' + d + ' ÷ 1.5 = ' + v + ' km/h。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 往返平均速率（絕不可把兩速率加起來除以 2！！王牌陷阱！）
      var pack = H.pick([
        { d: 120, v1: 60, v2: 40, ans: 48, wrong: 50 },
        { d: 60, v1: 30, v2: 20, ans: 24, wrong: 25 },
        { d: 180, v1: 90, v2: 60, ans: 72, wrong: 75 }
      ]);
      return H.mkQ(2, 'Bir otomobil A şehrinden, uzaklığı ' + pack.d + ' km olan B şehrine gidiyor; gidiş hızı ' + pack.v1 + ' km/h, dönüşte aynı yoldan ' + pack.v2 + ' km/h hızla A şehrine geri dönüyor. Tüm gidiş-dönüş yolculuğunun ortalama hızı kaç km/h\'tir?',
        pack.ans + ' km/h', [pack.wrong + ' km/h', (pack.ans / 2) + ' km/h', (pack.v1 - pack.v2) + ' km/h'],
        'Çok dikkat edilmesi gereken tuzak! Ortalama hız = Toplam yol ÷ Toplam zaman; kesinlikle doğrudan (' + pack.v1 + '+' + pack.v2 + ')÷2 = ' + pack.wrong + '! Toplam yol = ' + (pack.d * 2) + ' km, toplam zaman = ' + (pack.d / pack.v1) + ' + ' + (pack.d / pack.v2) + ' = ' + (pack.d / pack.v1 + pack.d / pack.v2) + ' saat, ortalama hız = ' + pack.ans + ' km/h!',
        { mode: 'mc', trap: 'Gidiş-dönüş ortalama hız = Toplam yol ÷ Toplam zaman' });
    },
    function () { // T14 隱藏數量：「來回」忘記乘 2！
      var d = H.pick([600, 750, 900]), tMin = H.pick([10, 12, 15]);
      var ans = (d * 2) / tMin;
      return H.mkQ(2, H.pick(H.NAMES) + ' Evden yürüyerek uzaklığı ' + d + ' m olan ' + H.pick(H.PLACES) + ' gidip kitap aldıktan sonra hemen aynı yoldan eve dönüyor; 【gidiş-dönüş】 toplam ' + tMin + ' dakika sürdüğüne göre dakikada ortalama kaç metre yürümüştür?',
        ans + ' m/dakika', [(ans / 2) + ' m/dakika', (d * 2) + ' m/dakika', (ans + 20) + ' m/dakika'],
        'Gizli bilgi: \'Gidiş-dönüş\' = 2 kat yol! Toplam yol = ' + d + ' × 2 = ' + (d * 2) + ' m; Hız = ' + (d * 2) + ' ÷ ' + tMin + ' = ' + ans + ' m/dakika.',
        { mode: 'fill', trap: 'Gizli bilgi: Gidiş-dönüş mesafesi × 2' });
    },
    function () { // T15 行程圖問「全程平均速率（含中途休息時間）」！（休息時間必須計入總時間！）
      var d = 24, tTotal = 3; // 0->1h: 12km, 1->2h: 12km(rest), 2->3h: 24km -> avg = 24/3 = 8 km/h (NOT 24/2=12!)
      return H.mkQ(2, 'Aşağıdaki yol-zaman grafiğine göre (yol boyunca 1 saat mola verilmiştir), 【tüm yolculuğun (hareketten varışa kadar)】 ortalama hızı kaç km/h\'tir?',
        '8 km/h', ['12 km/h', '6 km/h', '24 km/h'],
        'Tüm yolculuğun ortalama hızında payda mutlaka mola süresini de içermelidir! Toplam yol 24 km ÷ Toplam süre 3 saat = 8 km/h (mola süresi çıkarılırsa yanlışlıkla 12 km/h bulunur).',
        { mode: 'mc', svg: H.SVG.travelGraph([[0, 0], [1, 12], [2, 12], [3, 24]], 3, 24, 'saat', 'km'), trap: 'Tüm yolculuğun ortalama hızına mola süresi dahil edilmelidir' });
    },
    function () { // T16 時間寫作「1 小時 15 分鐘 ≠ 1.15 小時」陷阱！
      var v = H.pick([40, 60, 80]);
      var d = v * 1.25;
      return H.mkQ(2, 'Bir otomobil ' + v + ' km/h hızla 1 saat 15 dakika yol alırsa toplam kaç km yol gider?',
        H.fmt(d) + ' km', [H.fmt(H.rd(v * 1.15, 1)) + ' km', (v + 15) + ' km', H.fmt(v * 1.5) + ' km'],
        '60\'lık zaman sistemi tuzağı! 1 saat 15 dakika = 1 tam 15/60 = 1.25 saat (kesinlikle 1.15 saat değil!); Yol = ' + v + ' × 1.25 = ' + H.fmt(d) + ' km.',
        { mode: 'fill', trap: '1 saat 15 dk = 1.25 saat (1.15 değil)' });
    },
    function () { // T17 比較不同單位的速率（km/h vs m/s）
      return H.mkQ(2, 'Bir çitanın koşu hızı 25 m/s, bir sürat teknesinin hızı ise 72 km/h\'tir. Hangisi daha hızlıdır ve hızları arasındaki fark kaç km/h\'tir?',
        'Çita daha hızlıdır, 18 km/h farkla',
        ['Sürat teknesi daha hızlıdır, 47 km/h farkla', 'İkisinin hızı aynıdır', 'Çita daha hızlıdır, 10 km/h farkla'],
        'Önce birimleri km/h olarak eşitleyelim: Çita = 25 × 3.6 = 90 km/h, sürat teknesi = 72 km/h; dolayısıyla çita 90 − 72 = 18 km/h daha hızlıdır.',
        { mode: 'mc', trap: 'km/h ve m/s birimlerinin karışık karşılaştırılması' });
    },
    function () { // T18 追及問題（慢車先走一段，快車追上）
      var vSlow = 40, vFast = 60, leadH = H.pick([1, 1.5, 2]);
      var gap = vSlow * leadH;
      var catchT = gap / (vFast - vSlow);
      return H.mkQ(2, 'Bir kamyon 40 km/h hızla ' + H.fmt(leadH) + ' saat önce yola çıkıyor. Ardından bir otomobil aynı noktadan aynı yönde 60 km/h hızla yola çıkarsa kamyona kaç saatte yetişir?',
        H.fmt(catchT) + ' saat', [H.fmt(H.rd(gap / vFast, 1)) + ' saat', H.fmt(catchT + leadH) + ' saat', H.fmt(H.rd(gap / (vFast + vSlow), 1)) + ' saat'],
        'Kamyonun önden gittiği yol 40 × ' + H.fmt(leadH) + ' = ' + gap + ' km; saatte kapanan fark (60 − 40) = 20 km; Yetişme süresi = ' + gap + ' ÷ 20 = ' + H.fmt(catchT) + ' saat.',
        { mode: 'word', trap: 'Yetişme problemi = Öndeki mesafe ÷ Hız farkı' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 火車過橋（總距離 ＝ 橋長 ＋ 車長！）
      var bridge = H.pick([320, 420, 560]), train = H.pick([120, 140, 180]), v = 20;
      var t = (bridge + train) / v;
      return H.mkQ(3, 'Uzunluğu ' + train + ' m olan bir tren ' + v + ' m/s hızla uzunluğu ' + bridge + ' m olan bir köprüyü (lokomotif köprüye girdiği andan son vagon çıkana kadar) tamamen kaç saniyede geçer?',
        t + ' saniye', [(bridge / v) + ' saniye', ((bridge - train) / v) + ' saniye', (t + 5) + ' saniye'],
        'Klasik tren-köprü sorusu: Tamamen geçmek için \'köprü uzunluğu + tren uzunluğu\' = ' + bridge + ' + ' + train + ' = ' + (bridge + train) + ' m; Zaman = ÷ ' + v + ' = ' + t + ' saniye.',
        { mode: 'word', trap: 'Trenin köprüyü geçme mesafesi = Köprü uzunluğu + Tren uzunluğu' });
    },
    function () { // T20 兩車相向而行，中途已知速率與時間求另一車速率（列方程／逆推）
      var d = 300, t = 2.5, v1 = H.pick([52, 56, 64]);
      var v2 = d / t - v1; // 120 - v1
      return H.mkQ(3, 'A ve B şehirleri arası 300 km\'dir. İki araç aynı anda bu iki şehirden birbirine doğru hareket edip 2.5 saat sonra karşılaşıyor. A aracının ortalama hızı ' + v1 + ' km/h olduğuna göre B aracının ortalama hızı kaç km/h\'tir?',
        v2 + ' km/h', [(120 + v1) + ' km/h', (v2 - 10) + ' km/h', (d / t) + ' km/h'],
        'İki aracın hızları toplamı = 300 ÷ 2.5 = 120 km/h; B aracının hızı = 120 − ' + v1 + ' = ' + v2 + ' km/h。',
        { mode: 'word', trap: 'Karşılaşma probleminde tek aracın hızını tersine bulma' });
    }
  ];

  // =========================================================================
  // 11. MATH-P6-11-PROTRACTOR：角（二）量角器、平角、周角與反角（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-11-PROTRACTOR'] = [
    function () { // T01 辨認反角（180° < θ < 360°）
      var ref = H.pick([195, 215, 240, 265, 310]);
      return H.mkQ(1, 'Aşağıdaki açılardan hangisi "refleks açı"dır?',
        ref + '°', ['90°', '135°', '180°'],
        'Refleks açı 180°\'den büyük ve 360°\'den küçük açıdır; 180° doğru açı, 135° geniş açı, 90° dik açıdır.', { mode: 'mc' });
    },
    function () { // T02 已知銳角求對應反角（360° − θ，附圖）
      var deg = H.pick([45, 55, 65, 75, 110, 125]);
      var ans = 360 - deg;
      return H.mkQ(1, 'Şekildeki iki ışın arasındaki küçük açı ' + deg + ' ° olduğuna göre dıştaki a refleks açısının ölçüsü kaç derecedir?',
        ans + '°', [(180 - deg) + '°', (270 - deg) + '°', (ans - 10) + '°'],
        'Tam açı = 360°, refleks açı a = 360° − ' + deg + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('reflex', deg) });
    },
    function () { // T03 平角求未知角（180° − θ，附圖）
      var deg = H.pick([38, 46, 54, 62, 118, 126]);
      var ans = 180 - deg;
      return H.mkQ(1, 'Şekilde bir doğru üzerindeki iki komşu açı ' + deg + ' ° ve a olduğuna göre a açısının ölçüsü kaç derecedir?',
        ans + '°', [(90 - Math.min(deg, 80)) + '°', (360 - deg) + '°', (ans + 10) + '°'],
        'Doğru üzerindeki komşu açıların toplamı 180° (doğru açı) olur: a = 180° − ' + deg + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('straight', deg) });
    },
    function () { // T04 周角（同頂點三角之和 360°，附圖）
      var d1 = H.pick([105, 115, 125, 135]), d2 = H.pick([85, 95, 110]);
      var ans = 360 - d1 - d2;
      return H.mkQ(1, 'Şekilde bir noktada kesişen üç ışının oluşturduğu açılardan ikisi ' + d1 + ' ° ve ' + d2 + ' ° olduğuna göre a açısının ölçüsü kaç derecedir?',
        ans + '°', [(180 - Math.abs(d1 - d2)) + '°', (ans + 20) + '°', (d1 + d2) + '°'],
        'Aynı köşedeki açıların toplamı = 360° (tam açı): a = 360° − ' + d1 + '° − ' + d2 + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('point', d1, d2) });
    },
    function () { // T05 直角內分兩角（餘角 90° − θ）
      var d = H.pick([24, 32, 37, 48, 56, 63]);
      return H.mkQ(1, 'Bir dik açı bir ışınla iki açıya ayrılmıştır; açılardan biri ' + d + ' ° ise diğer açı kaç derecedir?',
        (90 - d) + '°', [(180 - d) + '°', (90 + d) + '°', (100 - d) + '°'],
        'Dik açı = 90°, diğer açı = 90° − ' + d + '° = ' + (90 - d) + '°。', { mode: 'fill' });
    },
    function () { // T06 鐘面整時夾角（每小時大格 = 30°）
      var hr = H.pick([2, 4, 5, 7, 8, 10]);
      var small = Math.min(hr * 30, 360 - hr * 30);
      return H.mkQ(1, 'Öğleden sonra ' + hr + ' tam saatinde akrep ile yelkovan arasındaki 【küçük açı】 kaç derecedir?',
        small + '°', [(360 - small) + '°', (hr * 15) + '°', (small + 15) + '°'],
        'Saatteki her büyük aralık = 360° ÷ 12 = 30°, ' + hr + ' tam saatinde aradaki açı ' + Math.min(hr, 12 - hr) + ' birim = ' + small + '°。', { mode: 'fill' });
    },
    function () { // T07 角的分類（銳角、直角、鈍角、平角、反角、周角排序）
      return H.mkQ(1, 'Aşağıdaki açıları küçükten büyüğe sıralayın (tamamı doğru olmalıdır): doğru açı, refleks açı, geniş açı, dik açı',
        'dik açı < geniş açı < doğru açı < refleks açı',
        ['dik açı < doğru açı < geniş açı < refleks açı', 'geniş açı < dik açı < doğru açı < refleks açı', 'dik açı < geniş açı < refleks açı < doğru açı'],
        'Dik açı = 90° < Geniş açı (90°–180°) < Doğru açı = 180° < Refleks açı (180°–360°).', { mode: 'mc' });
    },
    function () { // T08 三角形內角和求第三角
      var a = H.ri(35, 75), b = H.ri(35, 70), c = 180 - a - b;
      return H.mkQ(1, 'Bir üçgenin iç açılarından ikisi ' + a + ' ° ve ' + b + ' ° olduğuna göre üçüncü iç açısı kaç derecedir?',
        c + '°', [(360 - a - b) + '°', (a + b) + '°', (c + 10) + '°'],
        'Üçgenin iç açıları toplamı = 180°: 180° − ' + a + '° − ' + b + '° = ' + c + '°。', { mode: 'fill' });
    },
    function () { // T09 等腰三角形已知頂角求底角
      var top = H.pick([40, 50, 70, 80, 100, 110]);
      var base = (180 - top) / 2;
      return H.mkQ(1, 'Bir ikizkenar üçgenin tepe açısı ' + top + ' ° olduğuna göre taban açılarından her biri kaç derecedir?',
        base + '°', [(180 - top) + '°', top + '°', (base - 10) + '°'],
        'İki taban açısı eşittir: (180° − ' + top + '°) ÷ 2 = ' + base + '°。', { mode: 'fill' });
    },
    function () { // T10 四邊形內角和（360°）求第四角
      var a = H.pick([75, 85, 95]), b = H.pick([80, 90, 100]), c = H.pick([70, 85, 105]);
      var d = 360 - a - b - c;
      return H.mkQ(1, 'Bir dörtgenin iç açılarından üçü ' + a + '°, ' + b + ' ° ve ' + c + ' ° olduğuna göre dördüncü iç açısı kaç derecedir?',
        d + '°', [(180 - Math.abs(a - b)) + '°', (d + 15) + '°', (d - 15) + '°'],
        'Dörtgenin iç açıları toplamı = 360°: 360° − ' + a + '° − ' + b + '° − ' + c + '° = ' + d + '°。', { mode: 'fill' });
    },
    function () { // T11 直角與周角換算
      var k = H.pick([2, 3, 4]);
      var nm = k === 2 ? 'Doğru açı (180°)' : (k === 3 ? '270° (refleks açı)' : 'Tam açı (360°)');
      return H.mkQ(1, k + ' tane dik açının toplamı kaç derecedir?', (k * 90) + '°',
        [(k * 45) + '°', (k * 60) + '°', (k * 180) + '°'],
        'Her dik açı 90°, ' + k + ' × 90° = ' + (k * 90) + '°(' + nm + ')。', { mode: 'fill' });
    },
    function () { // T12 方向旋轉角度（順時針轉 135° / 225°）
      var pack = H.pick([
        { from: 'Kuzey', deg: 135, dir: 'saat yönünde', ans: 'Güneydoğu', w: ['Kuzeydoğu', 'Güneybatı', 'Doğu'] },
        { from: 'Doğu', deg: 225, dir: 'saat yönünde', ans: 'Kuzeybatı', w: ['Güneybatı', 'Kuzeydoğu', 'Batı'] },
        { from: 'Güney', deg: 135, dir: 'saat yönünün tersine', ans: 'Kuzeydoğu', w: ['Kuzeybatı', 'Güneydoğu', 'Doğu'] }
      ]);
      return H.mkQ(1, H.pick(H.NAMES) + ' Başlangıçta baktığı yön ' + pack.from + '，' + pack.dir + ' dönerek ' + pack.deg + '°(' + (pack.deg / 45) + ' tane sekizde bir tam açı) döndükten sonra şimdi hangi yöne bakar?',
        pack.ans, pack.w, 'Her 45° dönüşte 8 yönden 1 bölme ilerlenir; ' + pack.deg + ' ° dönmek ' + (pack.deg / 45) + ' bölme ilerleyip şu yöne gelmektir: ' + pack.ans + '。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 量角器內外圈讀數看錯陷阱（鈍角看成銳角！）
      var real = H.pick([125, 130, 140, 145, 155]);
      var wrong = 180 - real;
      return H.mkQ(2, H.pick(H.NAMES) + ' İletki ile dik açıdan belirgin şekilde büyük olan bir 【geniş açıyı】 ölçerken yanlışlıkla diğer ölçek halkasını okuyup "' + wrong + ' °" yazmıştır. Bu açının doğru ölçüsü kaç derece olmalıdır?',
        real + '°', [(360 - wrong) + '°', (wrong + 90) + '°', (real - 10) + '°'],
        'İletkinin iç ve dış ölçekleri bütünlerdir (toplamları 180°\'dir)! Şekil geniş açı olduğuna göre doğru ölçüm = 180° − ' + wrong + '° = ' + real + '°。',
        { mode: 'mc', trap: 'İletkide iç ve dış ölçeklerin karıştırılması' });
    },
    function () { // T14 量角器「不從 0° 開始」量度（須相減！）
      var s = H.pick([20, 25, 30, 35]), e = H.pick([115, 125, 140, 150]), ans = e - s;
      return H.mkQ(2, 'Bir açının bir kenarını iletkinin iç ölçeğindeki ' + s + ' ° çizgisine hizalayıp diğer kenarı iç ölçekteki ' + e + ' ° çizgisini gösteriyorsa bu açı kaç derecedir?',
        ans + '°', [e + '°', (e + s) + '°', (180 - e) + '°'],
        '0°\'ye hizalanmadığında doğrudan ' + e + ' ° olarak okunamaz! Açının ölçüsü = ' + e + '° − ' + s + '° = ' + ans + '°。',
        { mode: 'fill', trap: 'İletki sıfırdan başlamadığında çıkarma yapılmalıdır' });
    },
    function () { // T15 問鐘面「反角」（大於 180° 那一邊！）
      var hr = H.pick([2, 3, 4, 5]);
      var small = hr * 30, reflex = 360 - small;
      return H.mkQ(2, 'Öğleden önce ' + hr + ' tam saatinde akrep ile yelkovan arasındaki 【refleks açı】 kaç derecedir?',
        reflex + '°', [small + '°', (180 + small) + '°', (reflex - 30) + '°'],
        'Soruda 【refleks açı】 (>180°) istendiğine dikkat edin! Küçük açı = ' + hr + ' × 30° = ' + small + ' °, refleks açı = 360° − ' + small + '° = ' + reflex + '°。',
        { mode: 'mc', trap: 'Saatte küçük açı yerine "refleks açı"yı bulma' });
    },
    function () { // T16 用 180° 量角器量度反角的正確方法
      var small = H.pick([55, 70, 85, 115]);
      return H.mkQ(2, 'Standart yarım daire açıölçer ile bir refleks açıyı ölçerken içteki küçük açı ' + small + ' ° olarak ölçülürse bu refleks açı kaç derecedir?',
        (360 - small) + '°', [(180 + small) + '°', (180 - small) + '°', (270 - small) + '°'],
        'Doğru refleks açı ölçme yöntemi: 360° − küçük açı = 360° − ' + small + '° = ' + (360 - small) + ' ° (sakın yanlışlıkla 180° eklemeyin!).',
        { mode: 'fill', trap: 'Refleks açı = 360° − küçük açı (180° + küçük açı değil)' });
    },
    function () { // T17 鐘面「半時」（例如 3 時 30 分 ≠ 90°！時針已走半格！）
      var pack = H.pick([
        { t: '3:30', ans: '75°', w: ['90°', '60°', '105°'], note: 'Saat 3:30\'da yelkovan 6\'yı (180°), akrep 3 ile 4\'ün tam ortasını (105°) gösterir; aralarındaki açı = 180° − 105° = 75° (kesinlikle 90° değil!)' },
        { t: '2:30', ans: '105°', w: ['120°', '90°', '115°'], note: 'Saat 2:30\'da yelkovan 6\'yı (180°), akrep 2 ile 3\'ün tam ortasını (75°) gösterir; aralarındaki açı = 180° − 75° = 105°' },
        { t: '1:30', ans: '135°', w: ['150°', '120°', '145°'], note: 'Saat 1:30\'da yelkovan 6\'yı (180°), akrep 1 ile 2\'nin tam ortasını (45°) gösterir; aralarındaki açı = 180° − 45° = 135°' }
      ]);
      return H.mkQ(2, 'Saat üzerinde "' + pack.t + '" gösterildiğinde akrep ile yelkovan arasındaki küçük açı kaç derecedir?',
        pack.ans, pack.w, pack.note + '。',
        { mode: 'mc', trap: 'Saat buçukta akrep 15° ilerlemiş olur' });
    },
    function () { // T18 直線上含代數倍數角（a + 2a + 30° = 180°）
      var a = H.pick([25, 30, 35, 40]);
      var extra = 180 - 3 * a;
      return H.mkQ(2, 'Bir doğru üzerindeki üç komşu açı sırasıyla a, 2a ve ' + extra + ' ° olduğuna göre "2a" açısı kaç derecedir?',
        (2 * a) + '°', [a + '°', (a + extra) + '°', (180 - a) + '°'],
        '3a + ' + extra + ' ° = 180° denkleminden a = ' + a + ' ° olur; sorunun 2a\'yı sorduğuna dikkat edin: 2a = ' + (2 * a) + '°!',
        { mode: 'fill', trap: 'Doğru açı denklemi + a yerine 2a\'yı sorma' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 兩條直線相交（對頂角相等 ＋ 鄰角互補）
      var a = H.pick([48, 56, 64, 72]);
      return H.mkQ(3, 'İki doğru bir noktada kesişerek dört açı oluşturuyor. Dar açılardan biri ' + a + ' ° olduğuna göre komşu geniş açısı ile ters açısı sırasıyla kaç derecedir?',
        'Komşu geniş açı ' + (180 - a) + ' °, ters açı ' + a + '°',
        ['Komşu geniş açı ' + a + ' °, ters açı ' + (180 - a) + '°', 'Komşu geniş açı ' + (90 + a) + ' °, ters açı ' + a + '°', 'Her ikisi de ' + (180 - a) + '°'],
        'İki doğrunun kesişimi: Ters açılar eşittir (' + a + ' °), aynı doğru üzerindeki komşu iki açı bütünlerdir (180° − ' + a + '° = ' + (180 - a) + '°)。',
        { mode: 'mc', trap: 'Ters açı ve bütünler komşu açı birlikte' });
    },
    function () { // T20 紙張摺角問題（摺疊造成兩個相等角！）
      var fold = H.pick([35, 40, 50, 55]);
      var ans = 180 - 2 * fold;
      return H.mkQ(3, 'Dikdörtgen biçimindeki bir kâğıt şerit katlama çizgisi boyunca yukarı doğru katlanıyor. Katlama çizgisi alt kenarla ' + fold + ' °\'lik bir açı oluşturuyor. Katlanan yerdeki iki katın açısı birbirine tamamen eşit olduğuna göre açıkta kalan doğru açı kısmı kaç derecedir?',
        ans + '°', [(180 - fold) + '°', (90 - fold) + '°', (2 * fold) + '°'],
        'Katlama alt kenarda iki eş ' + fold + ' °\'lik açı oluşturur; kalan açı = 180° − 2 × ' + fold + '° = ' + ans + '°。',
        { mode: 'word', trap: 'Kâğıt katlamada gizli eş açılar (açının 2 katını çıkarma)' });
    }
  ];

  // =========================================================================
  // 12. MATH-P6-12-TESSELLATION：圖形密鋪（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-12-TESSELLATION'] = [
    function () { // T01 密鋪兩大條件（無空隙、不重疊）
      return H.mkQ(1, '"Şekil kaplama" (Tessellation) tanımıyla ilgili aşağıdakilerden hangisi en doğrudur?',
        'Şekillerle bir düzlem kaplanırken şekiller arasında boşluk kalmaz ve üst üste binme olmaz',
        ['Düzenli sıralandığı sürece şekiller arasında az miktarda boşluk olabilir', 'Şekillerin tamamı kare olmak zorundadır', 'Şekiller birbirinin üzerine binebilir'],
        'Kaplamanın iki temel şartı: Boşluksuz (aralık kalmadan) ve üst üste binmeden.', { mode: 'mc' });
    },
    function () { // T02 哪種正多邊形「不能」單獨密鋪？
      var bad = H.pick(['Düzgün beşgen', 'Düzgün yedigen', 'Düzgün sekizgen', 'Düzgün ongen']);
      return H.mkQ(1, 'Aşağıdaki düzgün çokgenlerden hangisi düzlemi tek başına [kaplayamaz]?',
        bad, ['Eşkenar üçgen', 'Kare', 'Düzgün altıgen'],
        'Yalnızca iç açısı 360°\'yi tam bölen düzgün çokgenler (eşkenar üçgen 60°, kare 90°, düzgün altıgen 120°) düzlemi tek başına kaplayabilir!', { mode: 'mc' });
    },
    function () { // T03 密鋪頂點內角和條件（360°）
      return H.mkQ(1, 'Özdeş çokgenlerle kaplama yapılırken her ortak köşede birleşen tüm iç açıların toplamı kaç derece olmalıdır?',
        '360°', ['180°', '270°', '90°'],
        'Ortak köşede boşluksuz ve üst üste binmeden tam tur oluşması için iç açıların toplamı tam açı olan 360°\'ye eşit olmalıdır.', { mode: 'mc' });
    },
    function () { // T04 等邊三角形密鋪一個頂點需多少個？
      return H.mkQ(1, 'Eşkenar üçgenin her iç açısı 60°\'dir. Eşkenar üçgenle düzlem kaplanırken her ortak köşede kaç eşkenar üçgen birleşir?',
        '6 tane', ['3 tane', '4 tane', '5 tane'],
        '360° ÷ 60° = 6 tane.', { mode: 'fill' });
    },
    function () { // T05 正六邊形密鋪（蜂巢結構）一個頂點需多少個？
      return H.mkQ(1, 'Bal arısı peteği düzgün altıgenlerle kaplanarak oluşur. Düzgün altıgenin her iç açısı 120° olduğuna göre her köşede kaç düzgün altıgen birleşir?',
        '3 tane', ['4 tane', '6 tane', '5 tane'],
        '360° ÷ 120° = 3 tane (3 × 120° = 360°).', { mode: 'fill' });
    },
    function () { // T06 任意三角形能否密鋪？
      return H.mkQ(1, 'Üçgenlerle kaplama hakkında aşağıdaki ifadelerden hangisi doğrudur?',
        'Her şekilden üçgen (çeşitkenar üçgenler dâhil) düzlemi tek başına kaplayabilir',
        ['Yalnızca eşkenar üçgen düzlemi tek başına kaplayabilir', 'Yalnızca dik üçgen ve eşkenar üçgen düzlemi kaplayabilir', 'Geniş açılı üçgen düzlemi tek başına kaplayamaz'],
        'Herhangi iki özdeş üçgen ters çevrilip birleştirildiğinde bir paralelkenar oluşur ve paralelkenar her zaman düzlemi kaplayabildiği için "her üçgen" düzlemi kaplayabilir (iç açılar toplamı 180° × 2 = 360°)!', { mode: 'mc' });
    },
    function () { // T07 任意四邊形能否密鋪？
      return H.mkQ(1, 'Aşağıdaki dört şekilden hangisi düzlemi tek başına [kaplayamaz]?',
        'Daire', ['Düzgün olmayan dışbükey dörtgen', 'Yamuk', 'Paralelkenar'],
        'Herhangi bir dörtgen (iç açılar toplamı 360°) dört farklı açısı bir noktada birleştirilerek düzlemi kaplayabilir; dairenin kenarı eğridir, teğet olduğunda mutlaka boşluk kalır ve düzlemi kaplayamaz.', { mode: 'mc' });
    },
    function () { // T08 正五邊形為何不能單獨密鋪（108° 計算）
      return H.mkQ(1, 'Düzgün beşgenin her iç açısı 108°\'dir. 3 düzgün beşgen aynı köşede birleştirildiğinde kaç derecelik bir boşluk kalır?',
        '36°', ['54°', '72°', '108°'],
        '3 × 108° = 324°, tam açı 360° ile farkı 360° − 324° = 36° olur (4. konulursa 360°\'yi aşıp üst üste biner); bu nedenle tek başına düzlemi kaplayamaz!', { mode: 'fill' });
    },
    function () { // T09 組合密鋪：正方形 ＋ 等邊三角形（頂點算 360°）
      return H.mkQ(1, 'Birlikte kaplama yapmak için aynı köşede 2 kare (her açısı 90°) ve bir miktar eşkenar üçgen (her açısı 60°) birleştiriliyor. Bu köşede kaç eşkenar üçgene ihtiyaç vardır?',
        '3 tane', ['2 adet', '4 tane', '1 adet'],
        '2 × 90° = 180°, kalan 360° − 180° = 180°, 180° ÷ 60° = 3 eşkenar üçgen.', { mode: 'fill' });
    },
    function () { // T10 組合密鋪：正八邊形（135°）＋ 正方形（90°）
      return H.mkQ(1, 'Düzgün sekizgenin her iç açısı 135°\'dir. Bir alışveriş merkezinin yer karolarındaki karma kaplamada her köşede 2 düzgün sekizgen ve 1 düzgün çokgen bulunuyor. Bu düzgün çokgen hangi şekildedir?',
        'Kare (iç açısı 90°)', ['Eşkenar üçgen (iç açısı 60°)', 'Düzgün beşgen (iç açısı 108°)', 'Düzgün altıgen (iç açısı 120°)'],
        '360° − 2 × 135° = 360° − 270° = 90°; 90° kareye karşılık gelir!', { mode: 'mc' });
    },
    function () { // T11 組合密鋪：正六邊形（120°）＋ 等邊三角形（60°）
      return H.mkQ(1, 'Bir karma kaplama köşesine 2 düzgün altıgen (her iç açısı 120°) yerleştirilmiştir. 360°\'yi tamamlamak için kaç tane eşkenar üçgen (her iç açısı 60°) daha konulmalıdır?',
        '2 adet', ['1 adet', '3 tane', '4 tane'],
        '360° − 2 × 120° = 120°, 120° ÷ 60° = 2 eşkenar üçgen.', { mode: 'fill' });
    },
    function () { // T12 正方形改造平移密鋪（艾雪藝術原理）
      return H.mkQ(1, 'Bir karenin sol kenarından kıvrımlı bir parça kesilip [ötelenerek] sağ kenarına yapıştırılıyor ve yeni bir şekil oluşturuluyor. Bu yeni şekil düzlemi tek başına kaplayabilir mi?',
        'Evet, çünkü sağ ve sol girinti-çıkıntılı kenarlar birbirine tam oturup boşluksuz birleşir',
        ['Hayır, çünkü artık düzgün çokgen değildir', 'Hayır, çünkü eğri kenarlar kesinlikle kaplama yapamaz', 'Yalnızca üçgenlerle birlikte karma kaplama yapabilir'],
        'Öteleme ile kesip tamamlama yöntemiyle yapılan şeklin alanı ve birleşme düzeni tamamen korunur; sağ ve sol girinti-çıkıntılar birbirini tam tamamladığı için tek başına düzlemi kaplayabilir (Escher mozaik sanatı ilkesi).', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 香港集合包容定義陷阱（菱形、梯形、平行四邊形皆可密鋪！）
      return H.mkQ(2, 'Öğretmen öğrencilere dört takım karo veriyor: A (eşkenar dörtgen), B (dik yamuk), C (çeşitkenar üçgen), D (düzgün beşgen). Bunlardan [kaçı] düzlemi tek başına kaplayabilir?',
        '3 tanesi (A, B, C)', ['1 tanesi (yalnızca A)', '2 tanesi (A, B)', '4 tanesi (hepsi)'],
        'Her üçgen ve her dörtgen (eşkenar dörtgen ve yamuk dâhil) düzlemi tek başına kaplayabilir! Yalnızca düzgün beşgen (108°, 360°\'yi tam bölmez) kaplayamaz; bu yüzden toplam 3 tanedir.',
        { mode: 'mc', trap: 'Herhangi bir üçgen ve dörtgen düzlemi kaplayabilir' });
    },
    function () { // T14 正十二邊形（150°）配等邊三角形（60°）組合密鋪
      return H.mkQ(2, 'Düzgün onikigenin her iç açısı 150°\'dir. Aynı köşede 2 düzgün onikigen birleştirilip yanına 1 düzgün çokgen daha eklenerek tam kaplama yapılırsa bu düzgün çokgen hangisidir?',
        'Eşkenar üçgen (60°)', ['Kare (90°)', 'Düzgün altıgen (120°)', 'Kaplama yapılamaz'],
        '360° − 2 × 150° = 60°, tam 1 eşkenar üçgen sığar!',
        { mode: 'mc', trap: '150° × 2 + 60° = 360° karma kaplama' });
    },
    function () { // T15 迷思拆解：「只有正多邊形才能密鋪」是錯的！
      return H.mkQ(2, 'Kaplama ile ilgili aşağıdaki ifadelerden hangisi [yanlıştır]?',
        'Düzlemi tek başına yalnızca tüm kenarları eşit olan düzgün çokgenler kaplayabilir',
        ['Düzgün altıgen ile eşkenar üçgen birlikte karma kaplama yapabilir', 'Dikdörtgenin köşegeninden kesilmesiyle elde edilen dik üçgenler düzlemi kaplayabilir', 'Daireler düzlemi boşluksuz olarak kaplayamaz'],
        'Soruda [yanlış] seçeneği arayın! Dikdörtgen, paralelkenar, herhangi bir yamuk ve herhangi bir üçgen düzgün çokgen değildir ama hepsi düzlemi tek başına kaplayabilir!',
        { mode: 'mc', trap: 'Olumsuz soru kökü: "Hangisi yanlıştır?"' });
    },
    function () { // T16 用地磚鋪滿長方形地面計總塊數（密鋪面積計算）
      var L = H.pick([240, 300, 360]), W = H.pick([180, 240]), s = 30;
      var cnt = (L / s) * (W / s);
      return H.mkQ(2, 'Uzunluğu ' + (L / 100) + ' metre, kısa kenarı ' + (W / 100) + ' m olan bir koridorun zemini, kenar uzunluğu ' + s + ' cm olan kare şeklindeki karolarla tamamen kaplanacaktır. Toplam kaç karo gerekir?',
        cnt + ' tane', [((L * W) / s) + ' tane', (cnt / 10) + ' tane', (cnt * 10) + ' tane'],
        'Önce metreyi santimetreye çevirin: uzunluk ' + L + ' cm ÷ 30 = ' + (L / s) + ' adet, genişlik ' + W + ' cm ÷ 30 = ' + (W / s) + ' adet, toplam ' + cnt + ' adet (m ve cm birimlerini karıştırmamaya dikkat!).',
        { mode: 'word', trap: 'Karo kaplama + m ve cm birim dönüşümü' });
    },
    function () { // T17 正六邊形(120°) + 正方形(90°) + 等邊三角形(60°) 三種混合密鋪
      return H.mkQ(2, 'Renkli bir karo deseninin her köşesinde 1 düzgün altıgen (120°), 2 kare (her biri 90°) ve 1 bilinmeyen düzgün çokgen boşluksuz birleşiyor. Bu bilinmeyen düzgün çokgenin her iç açısı kaç derecedir?',
        '60° (eşkenar üçgen)', ['90° (kare)', '120° (düzgün altıgen)', '45°'],
        '360° − 120° − 90° × 2 = 60°, yani eşkenar üçgendir!',
        { mode: 'fill', trap: 'Üç şekilli karma kaplamada iç açıyı tersten bulma' });
    },
    function () { // T18 平行四邊形兩個內角為 70° 及 110°，拼點需幾隻角
      var a = H.pick([65, 70, 75, 80]), b = 180 - a;
      return H.mkQ(2, 'Bir paralelkenarın iç açıları sırasıyla ' + a + ' ° ve ' + b + ' °\'dir. Bununla kaplama yapılırken her köşe tam olarak 2 tane ' + a + ' °\'lik açı ile kaç tane ' + b + ' °\'lik açıdan oluşur?',
        '2 adet', ['1 adet', '3 tane', '4 tane'],
        '2 × ' + a + '° + 2 × ' + b + ' ° = 2 × 180° = 360° olduğundan 2 tane ' + b + ' °\'lik açı gerekir.',
        { mode: 'fill', trap: 'Paralelkenarın bütünler komşu açılarıyla 360° oluşturma' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 判斷多組正多邊形組合哪組「不能」圍成 360°
      return H.mkQ(3, 'Aşağıdaki düzgün çokgen gruplarından hangisi tek bir köşede tam 360°\'lik kaplama [oluşturamaz]?',
        '2 düzgün beşgen (108°) + 1 düzgün sekizgen (135°)',
        ['1 düzgün altıgen (120°) + 4 eşkenar üçgen (60°)', '2 düzgün sekizgen (135°) + 1 kare (90°)', '2 düzgün onikigen (150°) + 1 eşkenar üçgen (60°)'],
        'Her seçeneğin iç açılar toplamını kontrol edin: 2 × 108° + 135° = 351° ≠ 360° (9° eksik kaldığından boşluk oluşur), diğer üç seçenek tam olarak 360°\'ye eşittir!',
        { mode: 'mc', trap: 'Çoklu düzgün çokgen gruplarında 360° iç açılar toplamı doğrulaması' });
    },
    function () { // T20 兩款全等直角三角形拼滿長方形地磚數量計算
      var L = 120, W = 90, a = 30, b = 15;
      var cnt = (L * W) / ((a * b) / 2);
      return H.mkQ(3, 'Uzunluğu 120 cm, genişliği 90 cm olan bir pano, dik kenarları 30 cm ve 15 cm olan eş dik üçgen renkli kâğıtlarla boşluksuz kaplanacaktır. Toplam kaç adet üçgen kâğıt gerekir?',
        cnt + ' tane', [(cnt / 2) + ' tane', (cnt * 2) + ' tane', '24 adet'],
        '2 dik üçgen birleştirilerek 1 adet 30 cm × 15 cm\'lik dikdörtgen (450 cm²) oluşturur; toplam alan 10800 ÷ 225 = ' + cnt + ' tane.',
        { mode: 'word', trap: 'Dik üçgenleri ikişer birleştirip dikdörtgen yaparak kaplama sayımı' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['tr'];
  B.P6 = B.P6 || {};

  // =========================================================================
  // 13. MATH-P6-13-CROSSSEC：立體截面與圓柱展開圖（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-13-CROSSSEC'] = [
    function () { // T01 平行底面橫切圓柱得圓形
      return H.mkQ(1, 'Bir silindir [tabanına paralel olarak] yatay biçimde kesildiğinde oluşan kesit hangi şekildedir?',
        'Tabanıyla aynı büyüklükte bir daire', ['Dikdörtgen', 'Elips', 'Üçgen'],
        'Prizma veya silindir tabana paralel kesildiğinde kesitin şekli ve büyüklüğü mutlaka tabanıyla tamamen aynı olur (daire).', { mode: 'mc' });
    },
    function () { // T02 垂直底面沿軸線縱切圓柱得長方形
      return H.mkQ(1, 'Bir silindir [tabanına dik olarak] dikey biçimde kesildiğinde oluşan kesit hangi şekildedir?',
        'Dikdörtgen (veya kare)', ['Daire', 'Üçgen', 'Yamuk'],
        'Silindir tabanına dik kesildiğinde kesit, karşılıklı kenarları eşit ve dört açısı dik olan bir dikdörtgendir (yükseklik kiriş uzunluğuna eşitse kare olur).', { mode: 'mc' });
    },
    function () { // T03 平行底面橫切角柱（五角柱 / 六角柱）
      var p = H.pick([['Üçgen prizma', 'Üçgen'], ['Beşgen prizma', 'Beşgen'], ['Altıgen prizma', 'Altıgen']]);
      return H.mkQ(1, 'Bir ' + p[0] + ' tabanına paralel olarak yatay biçimde kesildiğinde oluşan kesitin şekli ve büyüklüğü nasıldır?',
        'Tabanıyla aynı büyüklükte ' + p[1], ['Tabanından daha küçük ' + p[1], 'Dikdörtgen', 'Daire'],
        'Prizmanın altı ve üstü aynı kalınlıkta olduğundan tabana paralel yatay kesitte mutlaka tabanla eş bir ' + p[1] + '。', { mode: 'mc' });
    },
    function () { // T04 平行底面橫切圓錐／角錐（越近頂點越小！）
      var p = H.pick([['Koni', 'Daire'], ['Dörtgen piramit', 'Dörtgen'], ['Üçgen piramit', 'Üçgen']]);
      return H.mkQ(1, 'Bir ' + p[0] + ' tabanına paralel olarak yatay biçimde kesildiğinde oluşan kesit hangi şekildedir? Büyüklüğü tabanıyla karşılaştırıldığında nasıldır?',
        'Şekli tabanıyla aynı olan ' + p[1] + ', ancak alanı tabanından daha küçüktür',
        ['Tabanıyla tamamen aynı büyüklükte ' + p[1], 'Tabanından daha büyük ' + p[1], 'Dikdörtgen'],
        'Piramit ve koni yukarı doğru daraldığı için tabana paralel yatay kesitin şekli aynı kalır, ancak tepeye yaklaştıkça kesit küçülür!', { mode: 'mc' });
    },
    function () { // T05 切球體（任何角度必得圓形！）
      return H.mkQ(1, 'Katı bir küre hangi açıdan düz olarak kesilirse kesilsin oluşan kesit mutlaka hangi şekildedir?',
        'Daire', ['Elips', 'Yarım daire', 'Üçgen'],
        'Kürenin her düz kesiti bir dairedir ve kürenin merkezinden geçen kesitin alanı en büyüktür.', { mode: 'mc' });
    },
    function () { // T06 圓柱展開圖的組成（2 圓 + 1 長方形，附圖）
      var d = H.pick([7, 10, 14]), h = H.pick([8, 10, 12]);
      return H.mkQ(1, 'Şekilde bir silindirin açınımı gösterilmiştir. Yanal yüz açıldığında oluşan dikdörtgenin "uzunluğu" silindirin tabanının neyine eşittir?',
        'Taban çevresi', ['Tabanın çapı', 'Tabanın yarıçapı', 'Silindirin yüksekliği'],
        'Yan yüzdeki dikdörtgen kıvrıldığında, dikdörtgenin uzunluğu taban dairesini tam bir tur sarar; bu nedenle taban çevresine (πd) eşittir.',
        { mode: 'mc', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T07 計算圓柱展開圖側面長方形的長（附圖）
      var d = H.pick([7, 10, 14, 20]), h = H.pick([8, 12, 15]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var len = H.rd(d * pi, 2);
      return H.mkQ(1, 'Şekildeki silindirin taban çapı ' + d + ' cm, yüksekliği ' + h + ' cm\'dir. Yan yüzü yükseklik boyunca kesilip açıldığında oluşan dikdörtgenin uzunluğu kaç cm olur? (π = ' + piLbl + ')',
        H.fmt(len) + ' cm', [d + ' cm', (d * 2) + ' cm', H.fmt(H.rd(len * h, 1)) + ' cm'],
        'Yan yüz dikdörtgeninin uzunluğu = Taban çevresi = ' + d + ' × ' + piLbl + ' = ' + H.fmt(len) + ' cm。',
        { mode: 'fill', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T08 計算圓柱側面積（招紙面積，附圖）
      var d = H.pick([7, 10, 14]), h = H.pick([6, 8, 10]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var sideA = H.rd(d * pi * h, 2);
      return H.mkQ(1, 'Silindir şeklindeki bir içecek kutusunun taban çapı ' + d + ' cm, yüksekliği ' + h + ' cm\'dir. Yan yüzü üst üste gelmeden tamamen saran bir etiket yapıştırılırsa etiketin alanı kaç cm² olur? (π = ' + piLbl + ')',
        H.fmt(sideA) + ' cm²', [H.fmt(H.rd(d * pi, 2)) + ' cm²', (d * h) + ' cm²', H.fmt(H.rd(sideA * 2, 2)) + ' cm²'],
        'Yanal alan = Taban çevresi × Yükseklik = ' + d + ' × ' + piLbl + ' × ' + h + ' = ' + H.fmt(sideA) + ' cm²。',
        { mode: 'word', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T09 垂直底面經過圓錐頂點縱切得等腰三角形
      return H.mkQ(1, 'Dik bir koni tepesinden taban merkezine doğru dik olarak kesildiğinde elde edilen kesit hangi şekildedir?',
        'İkizkenar üçgen', ['Daire', 'Dikdörtgen', 'Yamuk'],
        'Koni tepeden dikey olarak kesildiğinde sağ ve sol yan kenarları eşit uzunlukta, tabanı ise çap olur; bu nedenle mutlaka ikizkenar üçgen elde edilir.', { mode: 'mc' });
    },
    function () { // T10 圓柱體的側面展開成正方形時（高 = 底面圓周）
      var d = H.pick([7, 10, 14]);
      var pi = d === 10 ? 3.14 : (22 / 7);
      var piLbl = d === 10 ? '3.14' : '22/7';
      var h = H.rd(d * pi, 2);
      return H.mkQ(1, 'Bir silindirin taban çapı ' + d + ' cm\'dir. Yan yüzü açıldığında tam bir kare oluştuğuna göre bu silindirin yüksekliği kaç cm\'dir? (π = ' + piLbl + ')',
        H.fmt(h) + ' cm', [d + ' cm', (d / 2) + ' cm', H.fmt(H.rd(h / 2, 2)) + ' cm'],
        'Yan yüz açınımının kare olması «Yükseklik = Taban çevresi» demektir = ' + d + ' × ' + piLbl + ' = ' + H.fmt(h) + ' cm。', { mode: 'fill' });
    },
    function () { // T11 圓錐展開圖組成（1 個扇形 ＋ 1 個圓形）
      return H.mkQ(1, 'Bir koni kesilip açıldığında açınımı hangi iki düzlemsel şekilden oluşur?',
        '1 daire dilimi ve 1 daire', ['1 üçgen ve 1 daire', '1 dikdörtgen ve 2 daire', '2 daire dilimi'],
        'Koninin eğri yan yüzünün açınımı daire dilimi, tabanı ise dairedir.', { mode: 'mc' });
    },
    function () { // T12 識別哪些立體橫切必得相同大小截面
      return H.mkQ(1, 'Aşağıdaki cisimlerden hangisi tabana paralel olarak farklı yüksekliklerden yatay kesildiğinde elde edilen kesitler her seferinde tamamen aynı büyüklükte olur?',
        'Altıgen prizma', ['Dörtgen piramit', 'Koni', 'Küre'],
        'Tüm prizmalar ve silindirler tabandan tepeye aynı kalınlıktadır, bu yüzden tabana paralel her yükseklikten kesildiklerinde eş kesitler verir; koni, piramit ve kürede ise kesit büyüklüğü değişir.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 斜切圓柱體得「橢圓形」（不是圓形！）
      return H.mkQ(2, 'Silindir şeklindeki bir salam eğik olarak (tabanlara paralel olmayacak ve alt-üst tabanlara değmeyecek şekilde) tek bir kesikle kesilirse oluşan kesit hangi şekildedir?',
        'Elips', ['Daire', 'Dikdörtgen', 'Yamuk'],
        'Sık yapılan hata: Silindir yalnızca tabana paralel kesildiğinde daire elde edilir; eğik kesildiğinde mutlaka elips oluşur!',
        { mode: 'mc', trap: 'Silindirin eğik kesiti elipstir (daire değil)' });
    },
    function () { // T14 切正方體可切出三角形、正方形、長方形、梯形、五邊形、六邊形，但「切不出圓形／七邊形」！
      return H.mkQ(2, 'Bir küp düz bir bıçakla tek seferde kesildiğinde aşağıdaki kesit şekillerinden hangisi elde edilemez?',
        'Daire (veya yedigen)', ['Eşkenar üçgen', 'Dikdörtgen', 'Altıgen'],
        'Küpün yalnızca 6 düz yüzü vardır; tek bir düz kesik en fazla 6 yüzü kesebilir (en çok altıgen) ve tüm kenarları düz olur. Bu yüzden daire veya yedigen kesinlikle elde edilemez!',
        { mode: 'mc', trap: 'Küp kesitinin kenar sayısı en fazla 6 olur ve kenarları mutlaka düzdür' });
    },
    function () { // T15 判斷哪張長方形紙＋圓片能摺成圓柱（檢查長 ≈ πd！）
      return H.mkQ(2, 'Üst üste binmeden ve boşluk kalmadan bir dikdörtgen karton ve iki daire parçasıyla bir silindir yapılacaktır. Dairelerin çapı 10 cm ise hangi kenar uzunluklarına sahip dikdörtgen karton seçilmelidir? (π = 3.14)',
        'Uzunluk 31.4 cm × Genişlik 15 cm',
        ['Uzunluk 10 cm × Genişlik 15 cm', 'Uzunluk 20 cm × Genişlik 10 cm', 'Uzunluk 78.5 cm × Genişlik 10 cm'],
        'Dikdörtgenin bir kenarı tam olarak dairenin çevresine eşit olmalıdır: 10 × 3.14 = 31.4 cm (78.5 alan tuzağı, 10 ise çap tuzağıdır!).',
        { mode: 'mc', trap: 'Silindir açınımı doğrulaması: Uzunluk = πd' });
    },
    function () { // T16 把長方體切成兩段後「表面積增加 2 個截面」！
      var w = H.pick([6, 8, 10]), h = H.pick([4, 5, 6]), L = H.pick([15, 20]);
      var inc = 2 * w * h;
      return H.mkQ(2, 'Uzunluğu ' + L + ' cm, genişliği ' + w + ' cm, yüksekliği ' + h + ' cm olan dikdörtgen prizma şeklindeki bir tahta çıta, uzunluğuna dik olarak enine 2 parçaya kesilirse toplam yüzey alanı kaç cm² artar?',
        inc + ' cm²', [(w * h) + ' cm²', (L * w * 2) + ' cm²', '0 cm²'],
        'Her kesimde fazladan «2 yeni kesit yüzeyi» oluşur! Kesit alanı = ' + w + ' × ' + h + ' = ' + (w * h) + ' cm², artış miktarı 2 × ' + (w * h) + ' = ' + inc + ' cm² (uzunluk olan ' + L + ' cm gereksiz çeldirici bilgidir).',
        { mode: 'fill', trap: 'Tek kesimde 2 kesit alanı kadar artış olur' });
    },
    function () { // T17 圓柱體「橫切」變 3 段（切 2 刀，增加 4 個底面！）
      var r = 7; // 底面積 = 154 cm²
      return H.mkQ(2, 'Taban yarıçapı 7 cm olan silindir şeklindeki bir kütük enine kesilerek 3 küçük silindir parçaya ayrılıyor. Toplam yüzey alanı öncekine göre kaç cm² artar? (π = 22/7)',
        '616 cm²', ['308 cm²', '462 cm²', '154 cm²'],
        'Çifte tuzak! 3 parçaya ayırmak için 2 kesim gerekir; her kesim 2 dairesel yüz eklediği için toplam 4 taban yüzeyi artar: 4 × (22/7 × 7 × 7) = 4 × 154 = 616 cm²!',
        { mode: 'word', trap: '3 parça = 2 kesim = 4 kesit yüzeyi artışı' });
    },
    function () { // T18 斜切圓錐體（不過頂點且不平行底面）vs 切四角錐
      return H.mkQ(2, 'Silindir şeklindeki bir pastanın taban yarıçapı 10 cm, yüksekliği 12 cm\'dir. Tabana dik ve merkezden geçecek şekilde düz bir kesik atılırsa oluşan dikdörtgen kesitin alanı kaç cm² olur?',
        '240 cm²', ['120 cm²', '314 cm²', '628 cm²'],
        'Soru okuma tuzağı! Merkezden dik kesildiğinde dikdörtgenin genişliği yarıçap (10 cm) değil «çap» (20 cm) olur; yüksekliği 12 cm olduğundan kesit alanı = 20 × 12 = 240 cm²!',
        { mode: 'fill', trap: 'Merkezden dik kesilen silindir kesitinin genişliği = Çap (2r)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓柱展開圖求「總表面積」（側面積 ＋ 2 個圓底，附圖）
      var r = 7, d = 14, h = H.pick([6, 10, 12]);
      var side = 44 * h, tops = 154 * 2, tot = side + tops;
      return H.mkQ(3, 'Şekildeki kapaklı silindirik teneke kutunun taban çapı 14 cm, yüksekliği ' + h + ' cm\'dir. Bu teneke kutuyu yapmak için toplam kaç cm² teneke gerekir? (π = 22/7)',
        tot + ' cm²', [side + ' cm²', (side + 154) + ' cm²', (tot + 154) + ' cm²'],
        'Yanal alan = 14 × 22/7 × ' + h + ' = ' + side + ' cm²; alt ve üst tabanlar = 2 × (22/7 × 7²) = 308 cm²; toplam yüzey alanı = ' + tot + ' cm²。',
        { mode: 'word', svg: H.SVG.cylinderNet(d, h), trap: 'Silindirin toplam yüzey alanı = Yanal alan + 2 taban alanı' });
    },
    function () { // T20 無蓋圓柱形筆筒表面積（只計 1 個圓底！）
      var r = 5, d = 10, h = H.pick([10, 12, 15]);
      var side = H.rd(3.14 * d * h, 1), base = 78.5, tot = H.rd(side + base, 1);
      return H.mkQ(3, H.pick(H.NAMES) + ' Kartondan üstü açık (kapaksız) silindir şeklinde bir kalemlik yapılacaktır. Taban çapı 10 cm, yüksekliği ' + h + ' cm olduğuna göre en az kaç cm² karton gerekir? (π = 3.14)',
        H.fmt(tot) + ' cm²', [H.fmt(H.rd(side + 2 * base, 1)) + ' cm²', H.fmt(side) + ' cm²', H.fmt(H.rd(base * h, 1)) + ' cm²'],
        '«Kapaksız» olduğu için yalnızca 1 taban hesaplanır! Yanal alan = 31.4 × ' + h + ' = ' + H.fmt(side) + ' cm², 1 taban alanı olan 78.5 cm² eklenince = ' + H.fmt(tot) + ' cm²。',
        { mode: 'word', trap: 'Kapaksız silindirde yalnızca 1 taban alanı eklenir' });
    }
  ];

  // =========================================================================
  // 14. MATH-P6-14-ROTSYM：對稱進階與旋轉對稱（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-14-ROTSYM'] = [
    function () { // T01 正方形旋轉對稱折數（4 折）
      return H.mkQ(1, 'Bir kare merkezi etrafında bir tam tur (360°) döndürüldüğünde kendi görüntüsüyle kaç kez çakışır (kaç katlı dönme simetrisine sahiptir)?',
        '4 katlı', ['2 katlı', '1 katlı', '8 katlı'],
        'Kare her 90° döndürüldüğünde ilk şekliyle çakışır: 360° ÷ 90° = 4 katlı dönme simetrisi.', { mode: 'fill' });
    },
    function () { // T02 長方形（非正方形）旋轉對稱折數（2 折）與軸對稱（2 條）
      return H.mkQ(1, 'Uzunluğu ve genişliği farklı olan bir dikdörtgenin kaç tane simetri ekseni vardır ve kaç katlı dönme simetrisine sahiptir?',
        '2 simetri ekseni, 2 katlı dönme simetrisi',
        ['4 simetri ekseni, 4 katlı dönme simetrisi', '2 simetri ekseni, 4 katlı dönme simetrisi', '4 simetri ekseni, 2 katlı dönme simetrisi'],
        'Dikdörtgenin (kare olmayan) köşegenleri simetri ekseni değildir! Yalnızca 2 simetri ekseni vardır ve her 180° döndürüldüğünde çakıştığı için 2 katlı dönme simetrisine sahiptir.', { mode: 'mc' });
    },
    function () { // T03 正 N 邊形對稱軸與旋轉對稱折數均為 N
      var p = H.pick([['Eşkenar üçgen', 3], ['Düzgün beşgen', 5], ['Düzgün altıgen', 6], ['Düzgün sekizgen', 8]]);
      return H.mkQ(1, p[0] + ' kaç katlı dönme simetrisine sahiptir ve kaç simetri ekseni vardır?',
        p[1] + ' katlı dönme simetrisi, ' + p[1] + ' simetri ekseni',
        [p[1] + ' katlı dönme simetrisi, ' + (p[1] * 2) + ' simetri ekseni', '2 katlı dönme simetrisi, ' + p[1] + ' simetri ekseni', '1 katlı, ' + p[1] + ' simetri ekseni'],
        'Düzgün n-genin mutlaka n simetri ekseni vardır ve n katlı dönme simetrisine sahiptir (en küçük dönme açısı = 360° ÷ n).', { mode: 'mc' });
    },
    function () { // T04 最小旋轉重合角度計算（360° ÷ n）
      var n = H.pick([3, 4, 5, 6, 8]);
      var ang = 360 / n;
      return H.mkQ(1, 'Verilen ' + n + ' katlı dönme simetrisine sahip şekil, dönme merkezi etrafında saat yönünde en az kaç derece döndürülürse ilk kez kendi görüntüsüyle çakışır?',
        ang + '°', [(180 / n) + '°', (ang * 2) + '°', '360°'],
        'En küçük çakışma açısı = 360° ÷ kat sayısı = 360° ÷ ' + n + ' = ' + ang + '°。', { mode: 'fill' });
    },
    function () { // T05 已知最小重合角反求折數
      var ang = H.pick([45, 60, 72, 90, 120, 180]);
      var fold = 360 / ang;
      return H.mkQ(1, 'Bir rüzgârgülü deseni merkezi etrafında saat yönünde her ' + ang + ' ° döndürüldüğünde ilk hâliyle tamamen çakışmaktadır. Bu şekil kaç katlı dönme simetrisine sahiptir?',
        fold + ' katlı', [(180 / ang) + ' katlı', (fold * 2) + ' katlı', ang + ' katlı'],
        'Kat sayısı = 360° ÷ ' + ang + '° = ' + fold + ' katlı.', { mode: 'fill' });
    },
    function () { // T06 菱形（非正方形）對稱性
      return H.mkQ(1, 'Dört açısı da dik olmayan bir «eşkenar dörtgen»in simetri özellikleri nelerdir?',
        '2 simetri ekseni, 2 katlı dönme simetrisi',
        ['4 simetri ekseni, 4 katlı dönme simetrisi', '0 simetri ekseni, 2 katlı dönme simetrisi', '2 simetri ekseni, dönme simetrisi yok'],
        'Eşkenar dörtgenin iki köşegeni onun 2 simetri eksenidir ve 180° döndürüldüğünde çakışır; dolayısıyla 2 katlı dönme simetrisine sahiptir.', { mode: 'mc' });
    },
    function () { // T07 英文字母「既有軸對稱又有旋轉對稱」（H, I, O, X）
      var good = H.pick(['H', 'I', 'X', 'O']);
      return H.mkQ(1, 'Aşağıdaki büyük harflerden hangisi hem eksen simetrisine (ayna simetrisine) hem de dönme simetrisine sahiptir?',
        good, ['A', 'M', 'S'],
        'A ve M harflerinin yalnızca simetri ekseni vardır; S harfinde ise yalnızca 2 katlı dönme simetrisi bulunur; ' + good + ' harfi hem simetri eksenine hem de 2 katlı (O harfi için sonsuz katlı) dönme simetrisine sahiptir.', { mode: 'mc' });
    },
    function () { // T08 英文字母「只有旋轉對稱，沒有軸對稱」（N, S, Z）
      var good = H.pick(['N', 'S', 'Z']);
      return H.mkQ(1, 'Aşağıdaki büyük harflerden hangisinin dönme simetrisi vardır ancak simetri ekseni yoktur?',
        good, ['H', 'T', 'B'],
        good + ' harfi 180° döndürüldüğünde kendisiyle çakışır (2 katlı dönme simetrisi), ancak nasıl katlanırsa katlansın iki tarafı tam üst üste gelmez (0 simetri ekseni)!', { mode: 'mc' });
    },
    function () { // T09 等腰梯形對稱性（1 條對稱軸，非旋轉對稱！）
      return H.mkQ(1, '«İkizkenar yamuk»un simetri özellikleri ile ilgili aşağıdakilerden hangisi doğrudur?',
        '1 simetri ekseni vardır, dönme simetrisi yoktur',
        ['2 simetri ekseni vardır, 2 katlı dönme simetrisi', 'Simetri ekseni yoktur, 2 katlı dönme simetrisi', '1 simetri ekseni vardır, 2 katlı dönme simetrisi'],
        'İkizkenar yamuk, alt ve üst tabanların orta noktalarını birleştiren doğru boyunca katlandığında çakışır (1 simetri ekseni), ancak 180° döndürüldüğünde baş aşağı gelir; bu nedenle dönme simetrisine sahip değildir.', { mode: 'mc' });
    },
    function () { // T10 圓形的旋轉對稱與軸對稱
      return H.mkQ(1, 'Bir dairenin kaç tane simetri ekseni vardır?',
        'Sonsuz sayıda', ['4 tane', '2 tane', '360 tane'],
        'Dairenin merkezinden geçen her doğru bir simetri eksenidir; bu nedenle sonsuz sayıda simetri ekseni vardır.', { mode: 'mc' });
    },
    function () { // T11 識別「沒有旋轉對稱」的圖形（等腰三角形 / 半圓 / 箭頭）
      var bad = H.pick(['İkizkenar üçgen (eşkenar olmayan)', 'Yarım daire', 'İkizkenar yamuk', 'Bir köşesi kesilmiş düzgün beş köşeli yıldız']);
      return H.mkQ(1, 'Aşağıdaki düzlemsel şekillerden hangisi dönme simetrisine sahip DEĞİLDİR?',
        bad, ['Paralelkenar', 'Düzgün altıgen', 'Dikdörtgen'],
        bad + ' ilk kez kendi görüntüsüyle çakışmak için tam 360° dönmelidir (yalnızca 1 kez); tanım gereği dönme simetrisine sahip şekil sayılmaz.', { mode: 'mc' });
    },
    function () { // T12 香港洋紫荊區徽（5 瓣旋轉對稱）
      return H.mkQ(1, 'Hong Kong Özel İdari Bölgesi amblemindeki Bauhinia çiçeği motifi, şekli ve büyüklüğü tamamen aynı olan ve saat yönünde sıralanmış 5 taç yapraktan oluşur. Bu şekil kaç katlı dönme simetrisine sahiptir ve simetri ekseni var mıdır?',
        '5 katlı dönme simetrisi, 0 simetri ekseni',
        ['5 katlı dönme simetrisi, 5 simetri ekseni', '1 katlı, 5 simetri ekseni', '10 katlı dönme simetrisi, 5 simetri ekseni'],
        'Aynı yöne doğru kıvrılan 5 taç yaprak her 72° döndürüldüğünde çakışır (5 katlı); ancak yapraklar aynı yöne kıvrıldığı için katlandığında üst üste gelmez (0 simetri ekseni)!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 平行四邊形必考陷阱（0 條對稱軸，但有 2 折旋轉對稱！）
      return H.mkQ(2, 'Dört kenarı eşit olmayan ve açıları dik olmayan sıradan bir «paralelkenar»ın simetri ekseni sayısı ve dönme simetrisi kat sayısı sırasıyla nedir?',
        '0 simetri ekseni, 2 katlı dönme simetrisi',
        ['2 simetri ekseni, 2 katlı dönme simetrisi', '2 simetri ekseni, dönme simetrisi yok', '0 simetri ekseni, dönme simetrisi yok'],
        'En çok hata yapılan geometri tuzağı! Sıradan bir paralelkenarın «hiç simetri ekseni yoktur» (katlandığında çakışmaz), ancak 180° döndürüldüğünde kendisiyle çakışır (2 katlı dönme simetrisi)!',
        { mode: 'mc', trap: 'Paralelkenar: 0 simetri ekseni, 2 katlı dönme simetrisi' });
    },
    function () { // T14 旋轉 360° 才重合一次「不算」旋轉對稱！
      return H.mkQ(2, H.pick(H.NAMES) + ' diyor ki: «Herhangi bir şekil 360° tam tur döndürüldüğünde ilk konumuna geri döner, dolayısıyla tüm şekiller dönme simetrisine sahiptir.» Söylediği doğru mudur?',
        'Doğru değil; dönme simetrisine sahip bir şekil bir tam turda en az 2 kez çakışmalıdır',
        ['Doğru; her şekil en az 1 katlı dönme simetrisine sahiptir', 'Doğru değil; dönme simetrisi sayılması için mutlaka simetri ekseni olmalıdır', 'Doğru; alanı değişmediği sürece dönme simetrisi vardır'],
        'Matematiksel tanım: Bir şeklin dönme simetrisine sahip sayılması için sabit bir nokta etrafında 360° döndürülürken ilk görüntüsüyle 2 veya daha fazla kez çakışması gerekir.',
        { mode: 'mc', trap: 'Dönme simetrisi tanımı: Bir turda >= 2 kez çakışma' });
    },
    function () { // T15 兩條對稱軸的圖形（長方形）切記對角線不是對稱軸！
      return H.mkQ(2, 'Uzunluğu 10 cm, genişliği 6 cm olan bir dikdörtgen köşegenlerinden biri boyunca katlandığında iki parça tamamen çakışır mı? Bu köşegen bir simetri ekseni midir?',
        'Tamamen çakışmaz; köşegen dikdörtgenin simetri ekseni DEĞİLDİR',
        ['Tamamen çakışır, çünkü iki üçgen eştir', 'Tamamen çakışır, dikdörtgenin 4 simetri ekseni vardır', 'Çakışmaz, çünkü dikdörtgenin simetri ekseni yoktur'],
        'Köşegen dikdörtgeni iki eş üçgene ayırsa da katlandığında köşeler kayar ve çakışmaz! Yalnızca karenin köşegenleri simetri eksenidir.',
        { mode: 'mc', trap: 'Dikdörtgenin köşegeni simetri ekseni değildir' });
    },
    function () { // T16 集合包容定義陷阱（正方形與長方形均屬平行四邊形！）
      return H.mkQ(2, 'Dörtgenlerin sınıflandırılması ve simetri özellikleri hakkında aşağıdaki ifadelerden hangisi DOĞRUDUR?',
        'Tüm kareler özel birer dikdörtgen ve eşkenar dörtgendir; aynı zamanda 4 katlı dönme simetrisine sahiptir',
        ['Hiçbir paralelkenarın simetri ekseni yoktur', 'Tüm ikizkenar üçgenlerin yalnızca 1 simetri ekseni vardır', 'Dikdörtgen bir paralelkenar değildir'],
        'Küme kapsama tanımına göre: Kare bir paralelkenardır (4 simetri ekseni vardır), eşkenar üçgen ise bir ikizkenar üçgendir (3 simetri ekseni vardır); dolayısıyla yalnızca ilk ifade tamamen doğrudur!',
        { mode: 'mc', trap: 'Geometrik şekillerde kapsama ilişkisi tanımı' });
    },
    function () { // T17 數字時鐘鏡像 / 倒轉讀數（2 折旋轉對稱數字 0, 1, 6/9, 8）
      var code = H.pick(['808', '181', '609', '986', '818']);
      return H.mkQ(2, 'Aşağıdaki dijital saat rakam kartlarından hangisi 180° ters çevrildiğinde yine ilk hâliyle tamamen aynı okunur (2 katlı dönme simetrisine sahiptir)?',
        code, ['828', '151', '639'],
        '0, 1, 8 rakamları 180° döndürüldüğünde değişmez; 6 ve 9 ise 180° döndürüldüğünde birbirine dönüşür, bu nedenle ' + code + ' sayısı 180° ters çevrildiğinde yine aynı şekilde okunur: ' + code + '!',
        { mode: 'mc', trap: '180° dönme simetrisine sahip sayıların ayırt edilmesi' });
    },
    function () { // T18 風車／車輪塗色破壞對稱（本來 4 折，塗紅 1 格變不對稱或 2 折！）
      return H.mkQ(2, 'Beyaz zeminli 4 kareli bir kareden (başlangıçta 4 katlı dönme simetrisine sahip) çapraz konumdaki 2 küçük kare siyaha boyanıp diğer 2 kare beyaz bırakılıyor. Boyama sonrasında oluşan desen kaç katlı dönme simetrisine sahip olur?',
        '2 katlı', ['4 katlı', 'Dönme simetrisi yok', '3 katlı'],
        'Çapraz 2 kare siyaha boyandıktan sonra 90° döndürülürse siyah ve beyaz yer değiştirir ve çakışmaz; ancak 180° döndürüldüğünde çakışır. Bu yüzden 4 katlıdan 2 katlıya düşer!',
        { mode: 'mc', trap: 'Boyayarak dönme simetrisi derecesini değiştirme' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 組合圖案最小公倍／公因折數（內層 4 折 + 外層 6 折 -> gcd(4,6) = 2 折！）
      return H.mkQ(3, 'Bir rozetin iç halkası kare (4 katlı dönme simetrisi), dış halkası ise aynı merkezli düzgün altıgendir (6 katlı dönme simetrisi). Tüm rozet birlikte kaç katlı dönme simetrisine sahip bir şekildir?',
        '2 katlı', ['4 katlı', '6 katlı', '12 katlı'],
        'Tüm desenin hem iç hem de dış katmanının aynı anda çakışması için, kat sayısı 4 ve 6\'nın en büyük ortak böleni olan EBOB(4, 6) = 2 katlıdır (her 180° dönüşte aynı anda çakışır)!',
        { mode: 'mc', trap: 'Çift katmanlı eş merkezli desen kat sayısı = EBOB' });
    },
    function () { // T20 補最少格子使其成為 2 折旋轉對稱（空間推理）
      return H.mkQ(3, '3×3\'lük bir tabloda sol üst (1. satır 1. sütun) ve üst orta (1. satır 2. sütun) olmak üzere toplam 2 kare siyaha boyanmıştır. Tüm tablonun \'2 katlı dönme simetrisine\' sahip bir desen olması için en az kaç kare daha siyaha boyanmalıdır?',
        '2 kare (sağ alt ve alt orta)', ['1 kare (merkez kare)', '3 kare', '4 kare'],
        '2 katlı dönme simetrisi, her siyah karenin merkez nokta (2,2)\'ye göre 180° karşısındaki karenin de boyanması demektir: (1,1)→(3,3), (1,2)→(3,2); en az 2 kare daha boyanmalıdır!',
        { mode: 'mc', trap: '3×3 tabloda merkezî simetri eşleştirmesi' });
    }
  ];

  // =========================================================================
  // 15. MATH-P6-15-AVERAGE：平均數（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-15-AVERAGE'] = [
    function () { // T01 基本 4 個數求平均數
      var avg = H.ri(72, 92);
      var a = avg - 4, b = avg + 6, c = avg - 2, d = avg;
      return H.mkQ(1, H.pick(H.NAMES) + ' Dört matematik kısa sınavından alınan puanlar sırasıyla ' + a + ' puan, ' + b + ' puan, ' + c + ' puan ve ' + d + ' puandır. Ortalama puanı kaçtır?',
        avg + ' (saat)', [(avg + 2) + ' (saat)', (avg - 2) + ' (saat)', (a + b + c + d) + ' (saat)'],
        'Ortalama = Toplam ÷ Veri sayısı = (' + a + ' + ' + b + ' + ' + c + ' + ' + d + ') ÷ 4 = ' + avg + ' olur.', { mode: 'fill' });
    },
    function () { // T02 5 個數求平均數（小數結果）
      var base = H.ri(14, 30);
      var arr = [base, base + 2, base - 1, base + 3, base - 1]; // sum = 5*base + 3 -> avg = base + 0.6
      var ans = H.rd(arr.reduce(function (s, x) { return s + x; }, 0) / 5, 1);
      return H.mkQ(1, 'Bir kitapçı Pazartesi\'den Cuma\'ya kadar sırasıyla ' + arr.join(', ') + ' adet çocuk dergisi satmıştır. Bu beş günde günde ortalama kaç dergi satılmıştır?',
        H.fmt(ans) + ' kitap', [base + ' kitap', H.fmt(ans + 1) + ' kitap', String(arr.reduce(function (s, x) { return s + x; }, 0)) + ' kitap'],
        'Toplam ' + arr.reduce(function (s, x) { return s + x; }, 0) + ' ÷ 5 = ' + H.fmt(ans) + ' kitap.', { mode: 'fill' });
    },
    function () { // T03 已知平均數和項數求總和
      var n = H.ri(4, 7), avg = H.ri(65, 88), tot = n * avg;
      return H.mkQ(1, n + ' öğrencinin ortalama ağırlığı ' + avg + ' kg\'dır (veya ortalama puanı ' + avg + ' puandır). Bu ' + n + ' öğrencinin toplamı kaçtır?',
        String(tot), [String(tot + avg), String(Math.round(avg / n)), String(tot - avg)],
        'Toplam = Ortalama × Veri sayısı = ' + avg + ' × ' + n + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T04 已知平均數逆求其中 1 個未知項（4 項）
      var avg = H.ri(78, 90);
      var s1 = avg - 5, s2 = avg + 3, s3 = avg - 4;
      var s4 = avg * 4 - s1 - s2 - s3;
      return H.mkQ(1, H.pick(H.NAMES) + ' Dört dersin (Türkçe, İngilizce, Matematik, Hayat Bilgisi) sınav ortalaması ' + avg + ' puandır. Türkçe ' + s1 + ' puan, İngilizce ' + s2 + ' puan ve Hayat Bilgisi ' + s3 + ' puan olduğuna göre Matematik dersinden kaç puan alınmıştır?',
        s4 + ' (saat)', [(s4 - 4) + ' (saat)', (s4 + 4) + ' (saat)', avg + ' (saat)'],
        'Dört dersin toplam puanı = ' + avg + ' × 4 = ' + (avg * 4) + ' puan; Matematik = ' + (avg * 4) + ' − ' + s1 + ' − ' + s2 + ' − ' + s3 + ' = ' + s4 + ' olur.', { mode: 'word' });
    },
    function () { // T05 已知前 3 次平均，求第 4 次要考幾分才能達目標平均
      var curAvg = H.ri(76, 84), targetAvg = curAvg + 3;
      var need = targetAvg * 4 - curAvg * 3;
      return H.mkQ(1, H.pick(H.NAMES) + ' İlk 3 yazma sınavının ortalaması ' + curAvg + ' puandır. 4 sınavın genel ortalamasını ' + targetAvg + ' puana yükseltmek istediğine göre 4. sınavdan kaç puan almalıdır?',
        need + ' (saat)', [(targetAvg + 3) + ' (saat)', (need - 3) + ' (saat)', (targetAvg * 2 - curAvg) + ' (saat)'],
        '4 sınav için hedef toplam puan = ' + targetAvg + ' × 4 = ' + (targetAvg * 4) + '; 4. sınavda alınması gereken puan: ' + (targetAvg * 4) + ' − ' + (curAvg * 3) + ' = ' + need + ' olur.', { mode: 'word' });
    },
    function () { // T06 合併兩組求整體加權平均數
      var n1 = 3, a1 = 80, n2 = 2, a2 = 90;
      var ans = (n1 * a1 + n2 * a2) / (n1 + n2); // 84
      return H.mkQ(1, 'A grubundaki 3 öğrenci ortalama 80 TL, B grubundaki 2 öğrenci ortalama 90 TL bağış yapmıştır. Bu 5 öğrencinin kişi başına ortalama bağışı kaç TL\'dir?',
        ans + ' TL', ['85 TL', '82 TL', '86 TL'],
        'Toplam bağış = 3 × 80 + 2 × 90 = 420 TL; genel ortalama = 420 ÷ 5 = 84 TL (sakın (80+90)÷2 = 85 TL yapmayın!).', { mode: 'mc' });
    },
    function () { // T07 平均數範圍性質判斷（必介乎最大與最小之間）
      return H.mkQ(1, 'Beş öğrencinin boyları 138 cm ile 156 cm arasındadır. Ortalama boyları aşağıdakilerden hangisi OLABİLİR?',
        '147 cm', ['135 cm', '158 cm', '138 cm\'den az'],
        'Ortalama mutlaka veri grubundaki en küçük ve en büyük değer arasında olmalıdır (138 cm ile 156 cm arasında).', { mode: 'mc' });
    },
    function () { // T08 表格／星期平均消費（隱藏數量：一星期 = 7 天）
      var tot = H.pick([140, 175, 210, 245, 280]);
      var avg = tot / 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' BİR HAFTA boyunca ulaşım için toplam ' + tot + ' TL harcanmıştır. Günde ortalama kaç TL ulaşım ücreti harcanmıştır?',
        avg + ' TL', [H.fmt(H.rd(tot / 5, 1)) + ' TL', (avg + 5) + ' TL', (avg - 5) + ' TL'],
        'Gizli bilgi \'1 hafta = 7 gün\': ' + tot + ' ÷ 7 = ' + avg + ' TL (sakın yanlışlıkla 5 güne bölmeyin).', { mode: 'fill' });
    },
    function () { // T09 加入一個新數後的平均數
      var n = 4, avg = H.ri(18, 28), add = avg + 5 * 2;
      var newAvg = (n * avg + add) / (n + 1);
      return H.mkQ(1, '4 sayının ortalaması ' + avg + ' olup, gruba ' + add + ' sayısı eklendiğinde bu 5 sayının yeni ortalaması kaç olur?',
        H.fmt(newAvg), [H.fmt((avg + add) / 2), H.fmt(avg + 1), H.fmt(newAvg + 2)],
        'Yeni toplam = ' + avg + ' × 4 + ' + add + ' = ' + (n * avg + add) + '; yeni ortalama = ÷ 5 = ' + H.fmt(newAvg) + '。', { mode: 'fill' });
    },
    function () { // T10 移走一個最高分後的平均數
      var n = 5, avg = 82, top = 98;
      var newAvg = (n * avg - top) / (n - 1); // (410-98)/4 = 78
      return H.mkQ(1, '5 jüri üyesinin bir gösteriye verdiği puanların ortalaması 82\'dir. En yüksek puan olan 98 çıkarılırsa kalan 4 jüri üyesinin verdiği puanların ortalaması kaç olur?',
        newAvg + ' (saat)', ['80 puan', '79 puan', '86 puan'],
        '5 jürinin toplam puanı 410 − 98 = 312 puan; kalan 4 jürinin ortalaması = 312 ÷ 4 = 78 puan.', { mode: 'fill' });
    },
    function () { // T11 移多補少思維（概念選擇）
      var a = H.ri(14, 24), b = a + 8;
      return H.mkQ(1, 'A sepetinde ' + b + ' elma, B sepetinde ' + a + ' elma vardır. İki sepetteki elma sayısının eşit olması (ortalamaya eşit olması) için A sepetinden B sepetine kaç elma aktarılmalıdır?',
        '4 tane', ['8 tane', '2 adet', '6 tane'],
        'Fark 8 elmadır; farkın yarısı (8 ÷ 2 = 4 elma) diğer sepete aktarılırsa her iki sepette de ' + (a + 4) + ' tanedir!', { mode: 'mc' });
    },
    function () { // T12 小數平均數（重量／升）
      var a = 1.4, b = 1.8, c = 2.2;
      return H.mkQ(1, 'Üç şişe meyve suyunun miktarları sırasıyla 1.4 L, 1.8 L ve 2.2 L\'dir. Şişe başına ortalama kaç L meyve suyu vardır?',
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
      return H.mkQ(2, H.pick(H.NAMES) + ' Pazartesi\'den Perşembe\'ye kadar ip atlama sayıları şu şekildedir: ' + n1 + ' kez, 0 kez (dinlenme), ' + n2 + ' kez, ' + n3 + ' kez. Bu DÖRT GÜNDE günde ortalama kaç kez ip atlanmıştır?',
        ans + ' kez', [wrong + ' kez', (ans + 4) + ' kez', sum + ' kez'],
        'En önemli sınav tuzağı! \'0\' geçerli bir veridir; payda 3\'e değil 4\'e (dört güne) bölünmelidir! (' + n1 + ' + 0 + ' + n2 + ' + ' + n3 + ') ÷ 4 = ' + ans + ' kez.',
        { mode: 'mc', trap: 'Ortalamada \'0\' değeri veri sayısına dahil edilmelidir' });
    },
    function () { // T14 「缺席不計」vs「0 分計入」對比辨析！
      var a = 80, b = 86, c = 92; // 3 人平均 86（缺席 1 人不計）
      return H.mkQ(2, '4 kişilik bir gruptan 1 öğrenci hastalık nedeniyle sınava KATILMAMIŞTIR. Diğer 3 öğrencinin puanları 80, 86 ve 92\'dir. Sınava katılan öğrencilerin puan ortalaması kaçtır?',
        '86 puan', ['64.5 puan', '84 puan', '88 puan'],
        'Hastalık nedeniyle katılmayan öğrenci veri sayısına dahil edilmez! Sadece sınava giren 3 kişiye bölünür: (80 + 86 + 92) ÷ 3 = 86 puan (\'0 puan\' ile \'katılmadı / veri yok\' farkına dikkat edin).',
        { mode: 'mc', trap: '\'Katılmadı (veri yok)\' ile \'0 puan\' farkını ayırt etme' });
    },
    function () { // T15 兩組人數不等的加權平均陷阱（不可直接平均兩個平均數！）
      var boys = 20, bAvg = 75, girls = 30, gAvg = 85;
      var ans = (boys * bAvg + girls * gAvg) / (boys + girls); // (1500+2550)/50 = 81
      return H.mkQ(2, '6. sınıfta 20 erkek öğrenci (matematik ortalaması 75 puan) ve 30 kız öğrenci (matematik ortalaması 85 puan) vardır. Tüm sınıfın matematik ortalaması kaç puandır?',
        ans + ' (saat)', ['80 puan', '82 puan', '79 puan'],
        'Kişi sayıları eşit olmadığında kesinlikle (75+85)÷2 = 80 hesaplanamaz! Toplam puan = 20×75 + 30×85 = 4050 puan, tüm sınıf ortalaması = 4050 ÷ 50 = 81 puan.',
        { mode: 'word', trap: 'Ağırlıklı ortalamada iki ortalamanın doğrudan orta değeri alınamaz' });
    },
    function () { // T16 隱藏人數（「主角和 3 位朋友」共 4 人！）
      var nm = H.pick(H.NAMES), avg = H.ri(36, 52), sum = avg * 4;
      return H.mkQ(2, nm + ' ve 3 arkadaşı ortaklaşa ' + sum + ' TL\'ye doğum günü hediyesi almıştır. Kişi başına ortalama kaç TL ödenmelidir?',
        avg + ' TL', [H.fmt(H.rd(sum / 3, 1)) + ' TL', (avg - 4) + ' TL', (avg + 6) + ' TL'],
        'Gizli kişi sayısı tuzağı: ' + nm + ' ve 3 arkadaşı toplam 4 kişidir! Kişi başı = ' + sum + ' ÷ 4 = ' + avg + ' TL (sakın yanlışlıkla 3\'e bölmeyin).',
        { mode: 'fill', trap: 'Gizli kişi sayısı: Kişi ve N arkadaşı = N+1 kişi' });
    },
    function () { // T17 抄錯一個數後的正確平均數（差值 ÷ 項數）
      var n = 5, wrongAvg = 78, diff = 15; // 89 誤抄成 74（少計了 15）-> 正確平均 78 + 15/5 = 81
      return H.mkQ(2, 'Öğretmen 5 öğrencinin ortalamasını 78 puan olarak hesaplamıştır; ancak kontrol ederken bir öğrencinin 89 puanını yanlışlıkla 74 olarak yazdığını fark etmiştir. Düzeltme sonrası bu 5 öğrencinin doğru ortalaması kaç puandır?',
        '81 puan', ['75 puan', '93 puan', '80 puan'],
        '89 − 74 = 15 puan eksik hesaplanmıştır; 5 kişiye eşit dağıtıldığında kişi başı 15 ÷ 5 = 3 puan eklenir. Doğru ortalama = 78 + 3 = 81 puan!',
        { mode: 'word', trap: 'Yanlış yazılan veriyi düzelterek ortalamayı bulma' });
    },
    function () { // T18 未知數同時出現在平均數算式中（含兩個相等未知數）
      var avg = 24, a = 18, b = 22; // 4 個數平均 24 -> 總和 96 -> 餘下兩相同數各 (96-40)/2 = 28
      return H.mkQ(2, 'Dört sayının ortalaması 24\'tür. Bu sayılardan ikisinin 18 ve 22 olduğu, kalan iki sayının ise birbirine eşit olduğu biliniyor. Bu eşit sayıların her biri kaçtır?',
        '28', ['56', '24', '26'],
        'Dört sayının toplamı = 24 × 4 = 96; kalan iki sayının toplamı = 96 − 18 − 22 = 56; her bir sayı = 56 ÷ 2 = 28.',
        { mode: 'fill', trap: 'Eşit iki bilinmeyen sayıyı tersten bulma' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 比賽「去掉 1 個最高分和 1 個最低分」反推餘下平均
      var scores = [94, 88, 86, 84, 72];
      var trimAvg = (88 + 86 + 84) / 3; // 86
      return H.mkQ(3, 'Şiir okuma yarışmasında 5 jüri üyesi sırasıyla 94, 88, 86, 84 ve 72 puan vermiştir. Kurallara göre en yüksek 1 puan ve en düşük 1 puan çıkarıldıktan sonra son ortalama hesaplanacaktır. Yarışmacının son puanı kaçtır?',
        trimAvg + ' (saat)', ['84.8 puan', '85 puan', '87 puan'],
        'En yüksek 94 ve en düşük 72 çıkarıldığında kalan 3 puan: (88 + 86 + 84) ÷ 3 = 86 puan (paydanın 3 olduğuna dikkat edin).',
        { mode: 'word', trap: 'En büyük ve en küçük değer çıkarıldığında veri sayısı 2 azalır' });
    },
    function () { // T20 兩組重疊一項（前 3 數平均 + 後 3 數平均 − 5 數總和 ＝ 中間第 3 數！）
      // 5 數：10, 14, 18, 22, 26 -> 全平均 18(總90)；前3平均14(總42)；後3平均22(總66)；42+66-90 = 18!
      var mid = H.pick([16, 18, 20, 24]);
      var tot5 = mid * 5, sumF3 = (mid - 4) * 3, sumL3 = (mid + 4) * 3;
      return H.mkQ(3, '5 sayının ortalaması ' + mid + ' olup, ilk 3 sayının ortalaması ' + (mid - 4) + ', son 3 sayının ortalaması ise ' + (mid + 4) + ' olarak verilmiştir. Tam ortadaki (3.) sayı kaçtır?',
        String(mid), [String(mid - 4), String(mid + 4), String(mid * 2)],
        'İleri düzey soru: İlk 3 sayının toplamı (' + sumF3 + ') + son 3 sayının toplamı (' + sumL3 + ') ortadaki sayıyı fazladan bir kez saymış olur! Ortadaki sayı = ' + sumF3 + ' + ' + sumL3 + ' − ' + tot5 + ' = ' + mid + '。',
        { mode: 'word', trap: 'Çakışan terimden tersten bulma (ilk 3 toplam + son 3 toplam − 5 sayı toplamı)' });
    }
  ];

  // =========================================================================
  // 16. MATH-P6-16-LINEDESC：折線圖（20 種題型，全附動態 SVG 折線圖！）
  // =========================================================================
  B.P6['MATH-P6-16-LINEDESC'] = [
    function () { // T01 讀出最高值與月份
      var labs = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs'];
      var vals = [20, 35, 30, 50, 40];
      return H.mkQ(1, 'Aşağıdaki çizgi grafiğine göre hangi ayda satış EN YÜKSEK seviyededir ve toplam kaç adet satılmıştır?',
        'Nisan, 50 adet', ['Mayıs, 40 adet', 'Şubat, 35 adet', 'Nisan, 45 adet'],
        'Çizgi grafiğindeki en yüksek nokta Nisan ayındadır ve dikey eksendeki karşılığı 50 adettir.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Satış (adet)', 60, 10) });
    },
    function () { // T02 讀出最低值
      var labs = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma'];
      var vals = [26, 22, 18, 24, 28];
      return H.mkQ(1, 'Aşağıdaki çizgi grafiği bir haftanın beş gününe ait hava sıcaklığını göstermektedir. Hangi günün sıcaklığı EN DÜŞÜKTÜR?',
        'Çarşamba (18°C)', ['Salı (22°C)', 'Perşembe (24°C)', 'Cuma (28°C)'],
        'En düşük nokta Çarşamba günündedir ve sıcaklık 18°C\'dir.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Sıcaklık (°C)', 32, 8) });
    },
    function () { // T03 求兩點相差（增幅）
      var labs = ['Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz'];
      var v1 = H.pick([15, 20]), v2 = v1 + H.pick([20, 25, 30]);
      var vals = [v1, v1 + 10, v1 + 5, v2, v2 - 5];
      return H.mkQ(1, 'Aşağıdaki çizgi grafiğine göre Haziran ayında ödünç alınan kitap sayısı Mart ayına göre kaç adet DAHA FAZLADIR?',
        (v2 - v1) + ' kitap', [v2 + ' kitap', (v2 + v1) + ' kitap', (v2 - v1 - 5) + ' kitap'],
        'Haziran ' + v2 + ' adet − Mart ' + v1 + ' adet = fazlalık: ' + (v2 - v1) + ' kitap.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Ödünç Kitap (adet)', 60, 15) });
    },
    function () { // T04 找出「升幅最大（最陡峭上升）」的時段
      var labs = ['09.00', '10.00', '11.00', '12.00', '13.00'];
      var vals = [10, 15, 45, 50, 40];
      return H.mkQ(1, 'Aşağıdaki alışveriş merkezi ziyaretçi sayısı çizgi grafiğine göre, hangi saat aralığında ziyaretçi sayısı EN HIZLI ARTMIŞTIR (çizgi en diktir)?',
        '10.00 ile 11.00 arası', ['09.00 ile 10.00 arası', '11.00 ile 12.00 arası', '12:00 - 13:00 arası'],
        '10:00 ile 11:00 arası 15\'ten 45\'e hızla yükselmiştir (30 artış); doğru parçasının eğimi en diktir!',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Kişi Sayısı (Yüz Kişi)', 60, 15) });
    },
    function () { // T05 找出「跌幅最大」的時段
      var labs = ['Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım'];
      var vals = [55, 50, 20, 25, 15];
      return H.mkQ(1, 'Aşağıdaki dondurma satışları çizgi grafiğine göre, hangi iki ardışık ay arasında satışlar "en fazla düşmüştür"?',
        'Ağustos - Eylül', ['Temmuz - Ağustos', 'Eylül - Ekim', 'Ekim - Kasım'],
        'Ağustos - Eylül arasında 50\'den 20\'ye hızla düşmüştür (30 azalış); en büyük düşüş budur.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Satış (Kutu)', 60, 15) });
    },
    function () { // T06 讀出「保持不變（水平線段）」的時段
      var labs = ['1. Hafta', '2. Hafta', '3. Hafta', '4. Hafta', '5. Hafta'];
      var vals = [20, 30, 30, 45, 50];
      return H.mkQ(1, 'Aşağıdaki bitki boyu çizgi grafiğine göre, hangi dönemde bitkinin boyu "sabit kalmıştır"?',
        '2. Hafta ile 3. Hafta arası', ['1. Hafta ile 2. Hafta arası', '3. Hafta ile 4. Hafta arası', '4. Hafta ile 5. Hafta arası'],
        'Çizgi grafiğindeki yatay doğru parçası değerin değişmediğini gösterir (hem 2. haftada hem 3. haftada 30 cm\'dir).',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Boy (cm)', 60, 15) });
    },
    function () { // T07 求五個月總和
      var labs = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs'];
      var vals = [10, 20, 15, 25, 30];
      return H.mkQ(1, 'Aşağıdaki çizgi grafiğine göre, Ocak\'tan Mayıs\'a kadar toplam kaç şemsiye satılmıştır?',
        '100 şemsiye', ['90 şemsiye', '110 şemsiye', '20 şemsiye'],
        'Toplam = 10 + 20 + 15 + 25 + 30 = 100 şemsiye.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Satış (Adet)', 40, 10) });
    },
    function () { // T08 結合折線圖求 5 個月平均數
      var labs = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs'];
      var vals = [12, 18, 20, 24, 26]; // sum 100, avg 20
      return H.mkQ(1, 'Aşağıdaki çizgi grafiğine göre, bu 5 ayda aylık ortalama satış kaç adettir?',
        '20 adet', ['100 adet', '22 adet', '18 adet'],
        'Toplam: 12 + 18 + 20 + 24 + 26 = 100 adet; Ortalama = 100 ÷ 5 = 20 adet.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Satış (adet)', 32, 8) });
    },
    function () { // T09 整體趨勢描述（上升 / 下降 / 先升後降）
      var labs = ['2021', '2022', '2023', '2024', '2025'];
      var vals = [15, 25, 35, 42, 55];
      return H.mkQ(1, 'Aşağıdaki e-kitap ödünç alma çizgi grafiğini inceleyin. 2021\'den 2025\'e genel değişim eğilimi nedir?',
        'Sürekli artış', ['Sürekli düşüş', 'Önce artış sonra düşüş', 'Sabit kalma'],
        'Değerler yıldan yıla artmaktadır (15→25→35→42→55), belirgin bir sürekli artış eğilimi göstermektedir.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Ödünç Alma (Bin Kitap)', 60, 15) });
    },
    function () { // T10 折線圖的中間值估計（線性內插！）
      var labs = ['08:00', '10.00', '12.00', '14:00'];
      var vals = [20, 30, 34, 28];
      return H.mkQ(1, 'Aşağıdaki sıcaklık çizgi grafiğine göre, sabah "09:00"daki (08:00 ile 10:00\'ın tam ortası) sıcaklığın yaklaşık kaç °C olduğunu tahmin edin.',
        '25°C', ['20°C', '30°C', '22°C'],
        '08:00\'de 20°C, 10:00\'da 30°C\'dir; doğru parçasının tam ortası (09:00) yaklaşık (20 + 30) ÷ 2 = 25°C olarak tahmin edilir.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Sıcaklık (°C)', 40, 10) });
    },
    function () { // T11 最高與最低相差（極差）
      var labs = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum'];
      var vals = [18, 42, 30, 54, 36];
      return H.mkQ(1, 'Aşağıdaki çizgi grafiğine göre, bu beş gündeki en yüksek ve en düşük kayıt arasındaki fark nedir?',
        '36', ['54', '18', '24'],
        'En yüksek 54 − En düşük 18 = 36 fark.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Kişi sayısı', 60, 15) });
    },
    function () { // T12 判斷折線圖的適用用途
      return H.mkQ(1, 'Çizgi grafiği en çok hangi tür istatistiksel verileri göstermek için uygundur?',
        'Verilerin zaman içindeki değişim eğilimi',
        ['Her bir parçanın bütüne oranı (yüzdesi)', 'Farklı sınıfların sevdiği meyve türlerinin karşılaştırması', 'Okuldaki kız ve erkek öğrenci sayılarının karşılaştırması'],
        'Çizgi grafiğinin temel avantajı, sürekli bir zaman aralığındaki artışı, düşüşü ve değişim hızını (eğimi) net bir şekilde göstermesidir.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 結合百分率計算（某月比上月增加了百分之幾！）
      var labs = ['Ocak', 'Şubat', 'Mart', 'Nisan'];
      var vals = [40, 50, 45, 60];
      return H.mkQ(2, 'Aşağıdaki çizgi grafiğine göre, Şubat ayındaki satışlar Ocak ayına göre "yüzde kaç artmıştır"?',
        '25%', ['10%', '20%', '125%'],
        'Artış yüzdesi = (50 − 40) ÷ 40 × 100% = %25 (10 adet fazla olduğu için yanlışlıkla %10 yazmayın ve paydaya 50 koymayın!).',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Satış (adet)', 60, 15), trap: 'Çizgi grafiği + artış yüzdesi bulma (paydada eski değer kullanılır)' });
    },
    function () { // T14 縱軸單位是「（千人）」忘記乘 1000！（香港考卷最陰險陷阱！）
      var labs = ['Mart', 'Nisan', 'Mayıs', 'Haziran'];
      var vals = [12, 18, 25, 20];
      return H.mkQ(2, 'Aşağıdaki sergi ziyaretçi sayısı çizgi grafiğini inceleyin (dikey eksen biriminin "Bin Kişi" olduğuna dikkat edin). Mayıs ayındaki ziyaretçi sayısı kaç kişidir?',
        '25000 kişi', ['25 kişi', '2500 kişi', '250 kişi'],
        'Dikey eksen başlığında "(Bin Kişi)" yazmaktadır; 25 değeri 25 × 1000 = 25000 kişi demektir! Parantez içindeki birimi gözden kaçırmak puan kaybettirir.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Kişi Sayısı (Bin Kişi)', 30, 10), trap: 'Dikey eksen birim çarpanı "(Bin Kişi)" tuzağı' });
    },
    function () { // T15 問「由 3 月至 6 月淨上升」vs「最高點」混淆
      var labs = ['Mart', 'Nisan', 'Mayıs', 'Haziran'];
      var vals = [20, 45, 50, 35];
      return H.mkQ(2, 'Aşağıdaki çizgi grafiğine göre, Haziran ayında Mart ayına kıyasla satışlar net kaç adet artmıştır?',
        '15 adet', ['30 adet', '35 adet', '50 adet'],
        'Soru yalnızca Haziran (35) ile Mart (20) aylarını karşılaştırır: 35 − 20 = 15 adet (aradaki Mayıs ayının en yüksek noktası olan 50 çeldiricidir).',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Satış (adet)', 60, 15), trap: 'Aradaki uç değeri göz ardı edip yalnızca ilk ve son iki ayı karşılaştırma' });
    },
    function () { // T16 估計折線圖「某兩個數值之間首次超過 X 的時間」
      var labs = ['10.00', '11.00', '12.00', '13.00'];
      var vals = [20, 30, 50, 40];
      return H.mkQ(2, 'Aşağıdaki çizgi grafiğine göre, su sıcaklığı saat 11:00\'deki 30°C\'den saat 12:00\'deki 50°C\'ye sabit hızla yükselmektedir. Yaklaşık saat kaçta 40°C\'ye ulaşır?',
        '11:30', ['11:15', '11:45', '12:30'],
        '40°C tam olarak 30°C ile 50°C\'nin ortasındadır; bu nedenle 11:00 ile 12:00\'nin tam ortasına karşılık gelir = 11:30.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Su Sıcaklığı (°C)', 60, 15), trap: 'Dikey eksendeki orta değerden yatay eksendeki zamanı geriye doğru bulma' });
    },
    function () { // T17 橫軸不是連續時間卻畫折線圖（辨錯題！）
      return H.mkQ(2, H.pick(H.NAMES) + '" Elma, Portakal, Muz, Karpuz" adlı dört meyvenin satışları çizgi grafiğiyle gösterilmiştir. Öğretmen bu çizimin uygun olmadığını söylemiştir; nedeni nedir?',
        'Farklı meyveler sürekli zaman değişimi değil bağımsız kategorilerdir, bunun yerine sütun grafiği kullanılmalıdır',
        ['Meyve satışları sayılarla gösterilemez', 'Çizgi grafiğinde yalnızca 3 öğe çizilebilir', 'Satışları gösterebilmek için mutlaka daire grafiği kullanılmalıdır'],
        'Çizgi grafiği yalnızca sıralı ve sürekli veriler (yıllar, aylar, saatler gibi) için uygundur; bağımsız kategorileri karşılaştırmak için sütun grafiği seçilmelidir.',
        { mode: 'mc', trap: 'Kategorik veriler için yanlışlıkla çizgi grafiği kullanılmamalıdır' });
    },
    function () { // T18 折線圖求「佔五個月總銷量的百分之幾」
      var labs = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs'];
      var vals = [15, 25, 20, 10, 30]; // sum 100
      return H.mkQ(2, 'Aşağıdaki çizgi grafiğine göre, Şubat ayındaki satış bu beş aydaki "toplam satışın" yüzde kaçıdır?',
        '25%', ['20%', '30%', '15%'],
        'Beş aylık toplam satış = 15 + 25 + 20 + 10 + 30 = 100 adet; Şubat ayının oranı 25 ÷ 100 × 100% = %25\'tir.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Satış (adet)', 40, 10), trap: 'Çizgi grafiğinde toplam içindeki yüzdeyi bulma' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 折線圖＋預測下一月（依穩定升幅推算）
      var labs = ['Ocak', 'Şubat', 'Mart', 'Nisan'];
      var vals = [16, 24, 32, 40];
      return H.mkQ(3, 'Aşağıdaki çizgi grafiği bir mağazanın ilk 4 aydaki bez çanta satışlarını göstermektedir. Aynı aylık artış düzeniyle yükselirse Haziran ayındaki satış kaç adet olur?',
        '56 adet', ['48 adet', '50 adet', '64 adet'],
        'Her ay düzenli olarak 8 adet artmaktadır! Sorunun atlayarak "Haziran" ayını sorduğuna dikkat edin (Mayıs\'taki 48 değil): Mayıs 48 adet → Haziran 48 + 8 = 56 adet!',
        { mode: 'word', svg: H.SVG.lineGraph(labs, vals, 'Satış (Adet)', 48, 12), trap: 'Ay atlayarak tahmin (Mayıs yerine Haziran\'ı sorma)' });
    },
    function () { // T20 折線圖＋已知全年/六個月平均反推缺漏月份
      var labs = ['Ocak', 'Şubat', 'Mart', 'Nisan'];
      var vals = [30, 40, 35, 45]; // 4月總150；若5個月平均38 -> 總190 -> 5月 = 40
      return H.mkQ(3, 'Aşağıdaki çizgi grafiği Ocak\'tan Nisan\'a kadar olan birikim miktarlarını (birim: TL) göstermektedir. Ocak\'tan Mayıs\'a "beş aylık ortalama birikim" 38 TL ise Mayıs ayında kaç TL biriktirilmelidir?',
        '40 TL', ['38 TL', '45 TL', '35 TL'],
        '5 aylık toplam birikim = 38 × 5 = 190 TL; ilk 4 ay toplamı 30 + 40 + 35 + 45 = 150 TL; Mayıs = 190 − 150 = 40 TL.',
        { mode: 'word', svg: H.SVG.lineGraph(labs, vals, 'Birikim (TL)', 50, 10), trap: 'Çizgi grafiği ve ortalama ile geriye doğru hesaplama' });
    }
  ];

  // =========================================================================
  // 17. MATH-P6-17-PIECHART：圓形圖（20 種題型，附精確動態 SVG 圓形圖！）
  // =========================================================================
  B.P6['MATH-P6-17-PIECHART'] = [
    function () { // T01 圓形圖求缺少的百分率（100% − 其餘，附圖）
      var a = 35, b = 25, c = 15, x = 100 - a - b - c; // 25%
      return H.mkQ(1, 'Aşağıdaki daire grafiği 6. sınıf öğrencilerinin en sevdiği sporların dağılımını göstermektedir. "Badminton" seven öğrenciler tüm sınıf düzeyinin yüzde kaçıdır?',
        x + '%', ['20%', '30%', '75%'],
        'Daire grafiğinin bütünü %100\'dür: Badminton = 100% − 35% − 25% − 15% = %25.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'futbol topu', val: a, txt: a + '%' }, { name: 'Basketbol topu', val: b, txt: b + '%' }, { name: 'Yüzme', val: c, txt: c + '%' }, { name: 'Badminton', val: x, txt: '?%' }]) });
    },
    function () { // T02 已知總人數求某扇形人數（附圖）
      var tot = H.pick([200, 300, 400]);
      var p1 = 40, p2 = 25, p3 = 20, p4 = 15;
      var ans = (tot * p2) / 100;
      return H.mkQ(1, 'Aşağıdaki daire grafiği ' + tot + ' öğrencinin okula ulaşım yöntemlerini göstermektedir. Okula "Otobüs" ile giden kaç kişi vardır?',
        ans + ' kişi', [(tot * p1 / 100) + ' kişi', p2 + ' kişi', (ans + 20) + ' kişi'],
        'Otobüs %25\'tir: ' + tot + ' × 25% = ' + ans + ' kişi.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'Yürüyerek', val: p1, txt: '40%' }, { name: 'Otobüs', val: p2, txt: '25%' }, { name: 'Metro', val: p3, txt: '20%' }, { name: 'Okul servisi', val: p4, txt: '15%' }]) });
    },
    function () { // T03 百分率化圓心角度數（360° × pct%）
      var pct = H.pick([10, 15, 20, 25, 30, 35, 40]);
      var deg = Math.round(360 * pct / 100);
      return H.mkQ(1, 'Bir daire grafiğinde, bütünün ' + pct + '%\'ini oluşturan daire diliminin merkez açısı kaç derecedir?',
        deg + '°', [(180 * pct / 100) + '°', pct + '°', (360 - deg) + '°'],
        'Merkez açı = 360° × ' + pct + '% = ' + deg + '°。', { mode: 'fill' });
    },
    function () { // T04 圓心角度數化百分率（deg ÷ 360° × 100%）
      var pair = H.pick([[36, 10], [54, 15], [72, 20], [90, 25], [108, 30], [144, 40], [180, 50]]);
      return H.mkQ(1, 'Bir daire grafiğinde bir öğeye ait daire diliminin merkez açısı ' + pair[0] + ' ° ise bu öğe bütünün yüzde kaçını oluşturur?',
        pair[1] + '%', [pair[0] + '%', (100 - pair[1]) + '%', (pair[1] * 2) + '%'],
        pair[0] + '° ÷ 360° × 100% = ' + pair[1] + '%。', { mode: 'fill' });
    },
    function () { // T05 圓心角形式圓形圖求未知角（360° − 其餘，附圖）
      var a = 120, b = 90, c = 60, x = 360 - a - b - c; // 90°
      return H.mkQ(1, 'Aşağıdaki daire grafiği kütüphanedeki kitapların dağılımını merkez açılarla göstermektedir. "Çizgi Roman" diliminin merkez açısı kaç derecedir?',
        x + '°', ['60°', '120°', '100°'],
        'Merkez açıların toplamı 360°\'dir: 360° − 120° − 90° − 60° = 90°.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'Hikâye', val: a, txt: '120°' }, { name: 'Popüler Bilim', val: b, txt: '90°' }, { name: 'Tarih', val: c, txt: '60°' }, { name: 'Çizgi Roman', val: x, txt: '?°' }]) });
    },
    function () { // T06 已知某扇形為直角（90° = 25% = 1/4）求數量
      var tot = H.pick([80, 120, 160, 240, 320]);
      var ans = tot / 4;
      return H.mkQ(1, 'Toplam ' + tot + ' öğrencinin ders dışı etkinliklerini gösteren daire grafiğinde "Resim Kursu" diliminin merkez açısı tam bir dik açıdır (90°). Resim kursuna katılan kaç kişi vardır?',
        ans + ' kişi', [(tot / 2) + ' kişi', '90 kişi', (ans + 10) + ' kişi'],
        '90° ÷ 360° = 1/4 (%25), bu nedenle ' + tot + ' × 1/4 = ' + ans + ' kişi.', { mode: 'fill' });
    },
    function () { // T07 兩項目相差人數（附圖）
      var tot = H.pick([200, 400]);
      var diff = (tot * (45 - 20)) / 100;
      return H.mkQ(1, 'Aşağıdaki daire grafiği ' + tot + ' müşterinin seçtiği içecekleri göstermektedir. "Sütlü Çay" seçenlerin sayısı "Kahve" seçenlerden kaç kişi fazladır?',
        diff + ' kişi', ['25 kişi', (tot * 0.45) + ' kişi', (tot * 0.65) + ' kişi'],
        'İkisi arasındaki fark %45 − %20 = %25\'tir, kişi farkı = ' + tot + ' × 25% = ' + diff + ' kişi.',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'Sütlü Çay', val: 45, txt: '45%' }, { name: 'Limonlu Çay', val: 25, txt: '25%' }, { name: 'Kahve', val: 20, txt: '20%' }, { name: 'Diğer', val: 10, txt: '10%' }]) });
    },
    function () { // T08 分數型圓形圖（1/2, 1/4, 1/8...，約至最簡）
      return H.mkQ(1, 'Bir daire grafiği üç parçaya ayrılmıştır: A 1/2\'sini, B 1/3\'ünü, C ise kalan kısmı oluşturmaktadır. C, tüm daire grafiğinin kaçta kaçıdır? (En sade hâli)',
        '1/6', ['1/5', '2/5', '1/4'],
        '1 − 1/2 − 1/3 = 6/6 − 3/6 − 2/6 = 1/6。', { mode: 'fill' });
    },
    function () { // T09 已知圓心角與總數求該項數量（例如 72° / 360° = 1/5）
      var deg = H.pick([72, 108, 144]);
      var tot = H.pick([100, 150, 200]);
      var ans = (tot * deg) / 360;
      return H.mkQ(1, 'Toplam ' + tot + ' anketin gösterildiği daire grafiğinde "Çok Memnun" diliminin merkez açısı ' + deg + ' °\'dir. "Çok Memnun" seçeneğini seçen kaç anket vardır?',
        ans + ' anket', [deg + ' anket', (tot - ans) + ' anket', (ans * 2) + ' anket'],
        tot + ' × (' + deg + '° ÷ 360°) = ' + ans + ' ankettir.', { mode: 'fill' });
    },
    function () { // T10 已知各類別真實數量求某類圓心角（繪製圓形圖前置步驟）
      var a = 15, b = 25, c = 20; // tot = 60 -> a: 90°, b: 150°, c: 120°
      return H.mkQ(1, '60 saksı çiçeği göstermek için bir daire grafiği çizilecektir: 15 saksı gül, 25 saksı lale, 20 saksı krizantem. "Lale" daire diliminin merkez açısı kaç derece çizilmelidir?',
        '150°', ['90°', '120°', '25°'],
        '(25 ÷ 60) × 360° = 150°。', { mode: 'fill' });
    },
    function () { // T11 兩項合共佔幾分之幾
      return H.mkQ(1, 'Bir daire grafiğinde hikâye kitapları %35, çizgi romanlar %25 yer kaplamaktadır. Bu iki kitap türü birlikte tüm kitapların kaçta kaçını oluşturur? (En sade hâli)',
        '3/5', ['60/100', '2/5', '3/4'],
        '35% + 25% = 60% = 60/100 = 3/5。', { mode: 'fill' });
    },
    function () { // T12 圓形圖最適用用途
      return H.mkQ(1, 'Daire grafiğinin en temel işlevi neyi göstermektir?',
        'Her parçanın bütüne oranını (yüzde veya kesir olarak)',
        ['Günlük sıcaklık değişim eğilimini', 'Her kişinin boy değerini kesin olarak listelemeyi', 'İki farklı okulun toplam öğrenci sayısını karşılaştırmayı'],
        'Daire grafiği tüm daireyi bütün (%100) olarak gösterir ve her bir kategorinin oranını bir bakışta görmeyi sağlar.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 已知某扇形實際人數，反推全級【總人數】！（附圖）
      var p = 25, part = H.pick([45, 60, 75]);
      var tot = (part * 100) / p;
      return H.mkQ(2, 'Aşağıdaki daire grafiğinde okula "Metro" ile giden ' + part + ' öğrenci olduğu bilindiğine göre, tüm sınıfta toplam kaç öğrenci vardır?',
        tot + ' kişi', [(part * 3) + ' kişi', H.fmt(part * 0.25) + ' kişi', (tot + part) + ' kişi'],
        'Toplam sayıyı tersten bulma: Metro %25 ile ' + part + ' kişiye karşılık gelir, toplam kişi = ' + part + ' ÷ 25% = ' + tot + ' kişi!',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'Yürüyerek', val: 40, txt: '40%' }, { name: 'Metro', val: 25, txt: '25%' }, { name: 'Otobüs', val: 20, txt: '20%' }, { name: 'Okul servisi', val: 15, txt: '15%' }]), trap: 'Tek Bir Dilimden Toplamı Bulma' });
    },
    function () { // T14 已知「A 比 B 多 X 人」，反推總人數！（名校必考！）
      var diff = H.pick([20, 30, 40]); // 45% - 25% = 20% -> tot = diff / 0.2
      var tot = diff * 5;
      return H.mkQ(2, 'Aşağıdaki daire grafiğinde "Hikâye Kitabı" (%45) seçen öğrenciler, "Bilim Kitabı" (%25) seçenlerden ' + diff + ' kişi fazladır. Ankete katılan toplam kaç öğrenci vardır?',
        tot + ' kişi', [(diff * 4) + ' kişi', (diff * 2) + ' kişi', (tot / 2) + ' kişi'],
        'Yüzde farkı = %45 − %25 = %20, buna karşılık gelen ' + diff + ' kişidir; toplam kişi sayısı = ' + diff + ' ÷ 20% = ' + tot + ' kişi!',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'Hikâye kitabı', val: 45, txt: '45%' }, { name: 'Bilim Kitabı', val: 25, txt: '25%' }, { name: 'Çizgi Roman', val: 20, txt: '20%' }, { name: 'Diğer', val: 10, txt: '10%' }]), trap: 'İki Dilim Arasındaki Farktan Toplamı Bulma' });
    },
    function () { // T15 陷阱：兩個不同總數的圓形圖「不可直接用百分率比真實人數」！
      return H.mkQ(2, 'A Okulunun daire grafiği kızların %60, B Okulunun daire grafiği ise kızların %50 olduğunu göstermektedir. ' + H.pick(H.NAMES) + '" A Okulundaki kız öğrenci sayısı kesinlikle B Okulundan fazladır" diyor. Bu sözü doğru mudur?',
        'Yanlış, çünkü A ve B okullarının toplam öğrenci sayıları bilinmiyor',
        ['Doğru, çünkü %60, %50\'den büyüktür', 'Doğru, çünkü daire grafiklerinin alanları aynıdır', 'Yanlış, B Okulundaki kızlar kesinlikle daha fazladır'],
        'Klasik kavram tuzağı! A Okulunda toplam 100 öğrenci varsa (60 kız), B Okulunda toplam 500 öğrenci varsa (250 kız), B Okulundaki kızlar daha fazla olur! Toplam sayıyı bilmeden gerçek sayılar karşılaştırılamaz.',
        { mode: 'mc', trap: 'Toplam Sayı Olmadan Yüzdelerle Gerçek Sayı Karşılaştırılamaz' });
    },
    function () { // T16 半圓（50% = 180°）內含兩項，隱藏條件 50%！
      var p = H.pick([18, 22, 28, 32]), other = 50 - p;
      return H.mkQ(2, 'Bir daire grafiği bir çapla üst ve alt iki yarım daireye ayrılmıştır. Üst yarım dairenin tamamı "Yiyecek" (%50), alt yarım daire ise "Ulaşım (' + p + '%)" ve "Tasarruf" olarak ikiye ayrılmıştır. "Tasarruf" tüm dairenin yüzde kaçıdır?',
        other + '%', [(100 - p) + '%', (p + 50) + '%', (other + 10) + '%'],
        'Çap daireyi iki eşit parçaya böler, yani alt yarım daire %50\'dir; dolayısıyla Tasarruf = %50 − ' + p + '% = ' + other + '%。',
        { mode: 'fill', trap: 'Çapla İkiye Bölünmede Gizli %50 Koşulu' });
    },
    function () { // T17 混用「分數＋百分率＋圓心角」三種標示求最後一塊！
      // 1/4 (25%) + 35% + 72° (20%) = 80% -> 餘下 20%
      return H.mkQ(2, 'Bir daire grafiğinin dört bölümü vardır: A bölümü 1/4, B bölümü %35, C bölümünün merkez açısı 72°, D bölümü ise kalan kısımdır. D bölümü bütünün yüzde kaçıdır?',
        '20%', ['25%', '18%', '30%'],
        'Hepsini yüzdeye çevirelim: A 1/4 = %25, C 72° ÷ 360° = %20; D = %100 − %25 − %35 − %20 = %20!',
        { mode: 'mc', trap: 'Kesir, Yüzde ve Merkez Açıyı Ortak Birime Çevirme' });
    },
    function () { // T18 已知某項人數求「另一項」人數（不問總數直接跨項求！）
      var pA = 20, pB = 35, cntA = H.pick([24, 36, 48]);
      var cntB = (cntA / pA) * pB;
      return H.mkQ(2, 'Bir daire grafiğinde "Yüzme" %20, "Top Oyunları" %35 yer kaplamaktadır. "Yüzme"yi seçen ' + cntA + ' kişi olduğuna göre, "Top Oyunları"nı seçen kaç kişi vardır?',
        cntB + ' kişi', [(cntA * 5) + ' kişi', (cntA + 15) + ' kişi', (cntB + 10) + ' kişi'],
        'Önce toplamı bulalım: ' + cntA + ' ÷ 20% = ' + (cntA * 5) + ' kişi; sonra Top Oyunlarını bulalım: ' + (cntA * 5) + ' × 35% = ' + cntB + ' kişi.',
        { mode: 'word', trap: 'A Diliminden B Diliminin Sayısını Bulma' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓形圖「支出分配」＋ 已知月薪求儲蓄金額及圓心角
      var salary = H.pick([20000, 24000, 30000]);
      var rent = 40, food = 30, misc = 15, save = 15;
      var saveAmt = (salary * save) / 100;
      return H.mkQ(3, 'Babanın aylık maaşı ' + salary + ' TL\'dir. Harcama daire grafiğinde kira %40, yemek %30, diğer giderler %15 olup kalanı tamamen tasarruf edilmektedir. Baba ayda kaç TL tasarruf eder ve tasarruf diliminin merkez açısı kaç derecedir?',
        saveAmt + ' TL, 54°', [(saveAmt * 2) + ' TL, 108°', saveAmt + ' TL, 15°', (salary * 0.25) + ' TL, 90°'],
        'Tasarruf oranı = %100 − %40 − %30 − %15 = %15; tasarruf miktarı = ' + salary + ' × 15% = ' + saveAmt + ' TL; merkez açı = 360° × %15 = 54°.',
        { mode: 'word', trap: 'Tutar ve Merkez Açıyı Birlikte Bulma' });
    },
    function () { // T20 兩校圓形圖各自給總人數，比較真實人數差距！
      var aTot = 400, aPct = 35; // 140
      var bTot = 500, bPct = 30; // 150 -> 乙校反多 10 人！
      return H.mkQ(3, 'A Okulunda toplam 400 öğrenci vardır ve daire grafiğine göre gözlük takan öğrenciler %35\'tir; B Okulunda toplam 500 öğrenci vardır ve gözlük takan öğrenciler %30\'dur. Hangi okulda gözlük takan öğrenci daha fazladır ve kaç kişi fazladır?',
        'B Okulu daha fazla, 10 kişi fazla', ['A Okulu daha fazla, 5 kişi fazla', 'A Okulu daha fazla, 20 kişi fazla', 'İki okulda da eşit'],
        'A Okulu: 400 × %35 = 140 kişi; B Okulu: 500 × %30 = 150 kişi; B Okulunun yüzdesi daha düşük olsa da toplam öğrenci sayısı daha fazla olduğu için gerçekte 10 kişi daha fazladır!',
        { mode: 'word', trap: 'İki Daire Grafiğinde Toplamlara Göre Gerçek Sayıları Karşılaştırma' });
    }
  ];

  // =========================================================================
  // 18. MATH-P6-18-STATMIS：統計圖的選用與誤導性統計圖辨析（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-18-STATMIS'] = [
    function () { // T01 縱軸不從 0 開始造成的視覺誇大（附誤導性動態 SVG 圖！）
      return H.mkQ(1, 'Aşağıdaki satış sütun grafiğine bakıldığında A Markası, B Markasından çok daha yüksek görünmektedir. Bu grafiğin [yanıltıcı] yönü nedir?',
        'Dikey eksen 0\'dan başlamıyor (90\'dan başlıyor), bu da ikisi arasındaki farkı abartıyor',
        ['Sayı etiketleri yazılmamış', 'Sütunların rengi çok parlak', 'Yatay eksendeki kategori sayısı çok az'],
        'Dikey eksen 90\'dan başladığı için 98 ile 92 (gerçek fark sadece 6) görsel olarak 4 kat farklıymış gibi görünüyor!',
        { mode: 'mc', svg: H.SVG.misleadingBar(['A Markası', 'B Markası', 'C Markası'], [98, 92, 95], 90, 100, 'Memnuniyet') });
    },
    function () { // T02 選用統計圖：比較 5 個班級籌款總額 → 棒形圖
      return H.mkQ(1, 'Okul, 6A\'dan 6E\'ye beş sınıfın yardım kampanyasında topladığı toplam parayı karşılaştırmak istiyor. Hangi grafik türü en uygundur?',
        'Sütun grafiği', ['Çizgi grafiği', 'Daire grafiği', 'Şekil grafiği (kesin tutarı gösteremez)'],
        'Sütun grafiği farklı bağımsız kategorilerin sayısal değerlerini net bir şekilde karşılaştırmak için en uygun grafiktir.', { mode: 'mc' });
    },
    function () { // T03 選用統計圖：顯示香港 1 至 12 月平均氣溫變化 → 折線圖
      return H.mkQ(1, 'Meteoroloji kurumu, Hong Kong\'da yıl boyunca Ocak\'tan Aralık\'a ortalama sıcaklık değişim eğilimini göstermek istiyor. Hangi grafik türü en uygundur?',
        'Çizgi grafiği', ['Daire grafiği', 'İkili sütun grafiği', 'Şekil grafiği'],
        'Zamana bağlı artış/azalış eğilimlerini göstermek için ilk tercih çizgi grafiğidir.', { mode: 'mc' });
    },
    function () { // T04 選用統計圖：展示家庭每月開支各項目所佔百分比 → 圓形圖
      return H.mkQ(1, 'Baba, kira, yemek, ulaşım ve tasarrufun aylık toplam gelir içindeki yüzdelerini bir bakışta görmek istiyor. Hangi grafik türü en uygundur?',
        'Daire grafiği', ['Çizgi grafiği', 'Şekil grafiği', 'Histogram'],
        'Daire grafiği, parçaların %100\'lük bütün içindeki oran dağılımını göstermek için kullanılır.', { mode: 'mc' });
    },
    function () { // T05 選用統計圖：同時比較五個年級「男生與女生」的人數 → 複合棒形圖
      return H.mkQ(1, 'Okul yönetimi, aynı grafikte 1. sınıftan 6. sınıfa kadar her sınıftaki "erkek" ve "kız" öğrencilerin ders dışı etkinliklere katılım sayısını karşılaştırmak istiyor. Hangisi en uygundur?',
        'İkili sütun grafiği', ['Tekli çizgi grafiği', 'Daire grafiği', 'Tekli şekil grafiği'],
        'İkili sütun grafiği her sınıf düzeyinde erkek ve kız verilerini yan yana göstererek gruplar arası karşılaştırmayı kolaylaştırır.', { mode: 'mc' });
    },
    function () { // T06 讀出誤導圖中的「真實差距」（不被視覺欺騙，附圖）
      var v1 = H.pick([108, 110]), v2 = H.pick([102, 104]);
      return H.mkQ(1, 'Aşağıdaki dikey ekseni 100\'den başlayan sütun grafiğine göre, A Mağazası ile B Mağazasının gerçek satışları arasında sadece kaç adet fark vardır?',
        (v1 - v2) + ' adet', [v1 + ' adet', ((v1 - v2) * 3) + ' adet', '100 adet'],
        'Sütun yükseklikleri arasındaki farka aldanmayın! Doğrudan gerçek değerleri okuyun: ' + v1 + ' − ' + v2 + ' = ' + (v1 - v2) + ' adet alınabilir.',
        { mode: 'fill', svg: H.SVG.misleadingBar(['A Şubesi', 'B Şubesi', 'C Mağazası'], [v1, v2, v2 + 2], 100, 112, 'Satış (adet)') });
    },
    function () { // T07 象形圖圖案大小不一造成的誤導
      return H.mkQ(1, 'Bir reklamın şekil grafiğinde "Şirketimizin Satışları"nı temsil eden araba simgesi "Rakip" simgesinin iki katı büyüklüğünde çizilmiş, ancak yanında yalnızca "Her araba 100 aracı temsil eder" yazmaktadır. Bu çizimdeki sorun nedir?',
        'Simgelerin boyutları eşit değil; görsel alan açısından şirketin satışları abartılmış',
        ['Her arabanın 100 aracı temsil etmesi çok büyük', 'Yatay olarak sıralanmalıydı', 'Araba simgesi çok karmaşık'],
        'Şekil grafiğindeki tüm simgeler tamamen aynı boyutta olmalıdır; aksi hâlde büyük simgenin daha fazla miktarı temsil ettiği izlenimini vererek okuyucuyu yanıltır.', { mode: 'mc' });
    },
    function () { // T08 3D 立體圓形圖的透視誤導
      return H.mkQ(1, 'Bir reklam, daire grafiğini eğik ve 3 boyutlu (3D) çizerek kendi ürününün dilimini en öne yerleştirmiştir. Bu yöntem nasıl bir görsel yanıltmaya yol açar?',
        'Öndeki dilimi görsel olarak büyüterek oranının gerçekte olduğundan daha büyük görünmesine yol açar',
        ['Yüzdelerin toplamının %100\'den büyük olmasına yol açar', 'Merkez açının ölçülemez hâle gelmesine yol açar', 'Hiçbir yanıltması yoktur'],
        '3 boyutlu perspektif, okuyucuya yakın olan ön plandaki dilimi daha kalın ve daha büyük gösterir; reklamlarda pazar payını abartmak için sıkça kullanılır.', { mode: 'mc' });
    },
    function () { // T09 橫軸時間間距不均勻（例如：2015, 2020, 2021, 2022 等距排列）
      return H.mkQ(1, 'Bir çizgi grafiğinin yatay ekseninde eşit aralıklarla "2015, 2020, 2021, 2022" yılları işaretlenmiştir. Bu işaretlemedeki sorun nedir?',
        'Yatay eksendeki zaman aralıkları eşit değildir (ilk aralık 5 yıl, sonrakiler 1 yıl); bu durum değişim eğimini bozar',
        ['Yıl sayısı çok az olduğu için çizgi grafiği çizilemez', '2022 yılından geriye doğru sıralanmalıydı', 'Tamamen doğru, hiçbir sorun yok'],
        'Çizgi grafiğinin yatay ekseni eşit zaman aralıklarıyla düzenlenmelidir; aksi hâlde eğim, artış hızını gerçekçi biçimde yansıtamaz.', { mode: 'mc' });
    },
    function () { // T10 缺少圖例／標題／單位的統計圖缺陷
      return H.mkQ(1, 'Bir ikili sütun grafiğinde mavi ve kırmızı iki grup sütun çizilmiştir; ancak grafikte ne "gösterge (lejant)" ne de dikey eksen birimi vardır. Okuyucu ne gibi bir sorun yaşar?',
        'Mavi ve kırmızı sütunların neleri temsil ettiği ile verilerin gerçek birimi anlaşılamaz',
        ['Hangi sütunun daha uzun olduğu anlaşılamaz', 'Sütunların genişliği kesinlikle yanlıştır', 'Hesap makinesi kullanılamaz'],
        'Eksiksiz bir grafikte başlık, eksen etiketleri (birimlerle birlikte) ve ikili/çoklu grafiklerde gösterge (lejant) bulunmalıdır.', { mode: 'mc' });
    },
    function () { // T11 數據非常大（例如萬人級）應設「一格代表大數」棒形圖
      return H.mkQ(1, 'Hong Kong\'daki beş büyük eğlence merkezinin yıllık ziyaretçi sayısını (120 bin ile 480 bin arası) göstermek için hangisi en uygundur?',
        'Her birimi 50 bin veya 100 bini gösteren sütun grafiği', ['Her simgesi 1 kişiyi gösteren şekil grafiği', 'Her birimi 10 kişiyi gösteren sütun grafiği', 'Ölçeği belirtilmemiş daire grafiği'],
        'Veriler büyük olduğunda uygun bir ölçeğe sahip (örneğin her birimi 50 bin kişiyi gösteren) sütun grafiği kullanılmalıdır.', { mode: 'mc' });
    },
    function () { // T12 縱軸刻度不均（0, 10, 20, 50, 100）
      return H.mkQ(1, 'Bir sütun grafiğinin dikey ekseninde aşağıdan yukarıya eşit aralıklarla "0, 10, 20, 50, 100" yazılmıştır. Bu grafikteki hata nedir?',
        'Dikey eksendeki her birimin temsil ettiği değer aynı değildir (ölçek eşit aralıklı değildir)',
        ['Dikey eksen 0\'dan başlamamalıydı', 'En büyük değer 50\'yi geçmemeliydi', 'Yatay eksende 0 yazılmamıştır'],
        'Grafiğin dikey eksenindeki her eşit aralık aynı değeri temsil etmelidir (örneğin her aralık 20); aksi hâlde sütun uzunluklarının oranı tamamen bozulur.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 計算「視覺倍數」vs「真實倍數」拆穿誇大廣告！（附圖）
      return H.mkQ(2, 'Dikey ekseni 80\'den başlayan aşağıdaki sütun grafiğine bakın: A Markasının (96 puan) sütun yüksekliği B Markasının (84 puan) [4 katı]dır; ancak gerçekte A Markası B Markasından yüzde kaç daha yüksektir? (Birler basamağına yuvarlayınız)',
        'Yaklaşık %14 (gerçekte yalnızca 12 puan fazla)', ['%300 (4 kat)', '400%', '12%'],
        'Görsel tuzak! Sütun yükseklikleri 16 birime 4 birim (4 kat gibi görünüyor), ancak gerçek değerler 96\'ya 84: fark (96 − 84) ÷ 84 × 100% ≈ %14.3!',
        { mode: 'mc', svg: H.SVG.misleadingBar(['A Markası', 'B Markası', 'C Markası'], [96, 84, 88], 80, 100, 'Puan'), trap: 'Kesilmiş Dikey Eksen: Görsel Kat vs Gerçek Artış' });
    },
    function () { // T14 寬度變 2 倍、高度也變 2 倍的平面圖示 → 面積變 4 倍！（誇大陷阱）
      return H.mkQ(2, 'Bir şirketin bu yılki kârı geçen yılın 2 katıdır. Afişte bu yılki kârı göstermek için kenar uzunluğu geçen yılkinin 2 katı olan büyük bir kare para kesesi çizilmiştir. Bu çizim, alan açısından artışı kaç kat gibi abartmıştır?',
        '4 katı', ['2 katı', '3 katı', '8 kat'],
        'Kenar uzunluğu 2 katına çıkarıldığında alan 2 × 2 = 4 katına çıkar! Simge sayısını artırmak yerine tüm simgeyi büyütmek, kat oranını ciddi şekilde abartır.',
        { mode: 'mc', trap: 'En ve Boyun İki Katına Çıkması Alanı 4 Kat Büyütür' });
    },
    function () { // T15 兩幅折線圖「縱軸比例尺不同」並列比較（高頻名校陷阱！）
      return H.mkQ(2, 'Bir gazete A ve B mağazalarının satış çizgi grafiklerini yan yana yayımlamıştır: A grafiğinin dikey ekseninde her aralık 10 adet, B grafiğinin dikey ekseninde her aralık 100 adet göstermektedir ve iki grafikteki çizgilerin eğimi aynı görünmektedir. Hangi mağaza daha hızlı büyümektedir?',
        'B mağazası çok daha hızlı büyümektedir (her aralık A mağazasının 10 katıdır)',
        ['İki mağazanın büyüme hızı tamamen aynıdır', 'A mağazası daha hızlı büyümektedir', 'Karşılaştırılamaz'],
        'İki grafiği karşılaştırırken önce dikey eksen ölçeklerini kontrol edin! Aynı eğimde, her aralığı 100 adet olan B mağazasının gerçek artışı, her aralığı 10 adet olan A mağazasının 10 katıdır!',
        { mode: 'mc', trap: 'Dikey Eksen Ölçekleri Farklı İki Grafikte Eğim Doğrudan Karşılaştırılamaz' });
    },
    function () { // T16 樣本偏頗／人數太少造成的統計誤導
      return H.mkQ(2, 'Yeni bir gazoz reklamı "Vatandaşların %80\'inin en sevdiği marka bizimki!" iddiasında bulunuyor; ancak küçük yazıya bakıldığında yalnızca 5 kişiye sorulduğu (ve bunların 4\'ünün şirket çalışanı olduğu) görülüyor. Bu araştırmadaki ciddi sorun nedir?',
        'Örneklem çok küçük ve katılımcılar taraflı olduğundan tüm halkı temsil edemez',
        ['4 ÷ 5, %80\'e eşit değildir', 'Sonuçlar yüzde ile gösterilmemeliydi', '6 kişiye sormak yeterli olurdu'],
        '4/5 = %80 işlemi doğru olsa da örneklem sayısının çok az olması (yalnızca 5 kişi) ve kendi çalışanlarına sorulması nedeniyle temsil gücü yoktur; bu tipik bir yanıltıcı istatistiktir!',
        { mode: 'mc', trap: 'Küçük Örneklem ve Taraflı Seçim Yanıltması' });
    },
    function () { // T17 圓形圖百分率總和 ≠ 100%（複選題硬畫圓形圖！）
      return H.mkQ(2, '"Birden fazla seçenek işaretlenebilen" bir ilgi alanı anketinin sonuçları şöyledir: Kitap Okuma %60, Spor %55, Müzik %45 (toplam %160). Bu veriler neden daire grafiği ile [gösterilemez]?',
        'Çoklu seçim nedeniyle parçaların toplamı %100\'ü aşar; oysa daire grafiğindeki dilimlerin toplamı tam olarak %100 olmalıdır',
        ['4\'ten fazla kategori olmadığı için', 'Yüzdeler %50\'den büyük olamayacağı için', 'Önce hepsinin 2\'ye bölünmesi gerektiği için'],
        'Daire grafiği yalnızca birbirinden bağımsız ve toplamı %100 olan tek seçimli veriler için uygundur; çoklu seçimli verilerde sütun grafiği kullanılmalıdır!',
        { mode: 'mc', trap: 'Toplamı %100\'ü Aşan Çoklu Seçimli Veriler Daire Grafiğiyle Gösterilemez' });
    },
    function () { // T18 省略「波浪斷軸符號」與正確修正方法
      return H.mkQ(2, 'Dikey ekseni 50\'den başlayan ve yanıltıcı olabilen bir sütun grafiğini [tarafsız ve yanıltıcı olmayan] bir sütun grafiğine dönüştürmenin en doğrudan yolu nedir?',
        'Dikey ekseni 0\'dan başlatmak ve eşit aralıklı ölçek kullanmak',
        ['Tüm sütunları aynı renge boyamak', 'Yatay eksen ile dikey eksenin yerini değiştirmek', 'En küçük değere sahip sütunu silmek'],
        'Sütun grafiğinde sütun uzunlukları sayısal oranları doğru yansıtmalıdır; dikey eksen mutlaka 0\'dan başlamalı ve her aralık eşit olmalıdır.',
        { mode: 'mc', trap: 'Kesilmiş dikey eksenli yanıltıcı grafiği düzeltme yöntemi' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 實戰綜合：看誤導圖反駁廣告聲稱（附圖）
      return H.mkQ(3, 'Bir dershane aşağıdaki sütun grafiğini basarak "Bu kitabı kullandıktan sonra puanlar üç katına fırladı!" diye reklam yapıyor. Grafikteki gerçek verilere göre (öncesi 82 puan, sonrası 88 puan) reklamın neden yanıltıcı olduğunu belirtin ve gerçekte kaç puan artış olduğunu hesaplayın.',
        'Dikey eksen 80\'den başlayarak görsel yüksekliği abartıyor; gerçekte yalnızca 6 puan (yaklaşık %7.3) arttı',
        ['Dikey eksen ölçeği tamamen doğru, gerçekten 3 kat arttı', 'Gerçekte 24 puan arttı', 'Yatay eksen zaman aralığı hatalı, gerçekte 6 puan düştü'],
        'Sütun yüksekliğinin 2 birimden 8 birime çıkması 4 kat gibi görünse de bu, 80\'den başlatılan bir görsel yanılsamadır; gerçek artış yalnızca 88 − 82 = 6 puandır (6 ÷ 82 ≈ %7.3).',
        { mode: 'word', svg: H.SVG.misleadingBar(['Kullanmadan önce', 'Kullandıktan sonra', 'Hedef'], [82, 88, 90], 80, 92, 'Ortalama puan'), trap: 'Gerçek verilerle reklam abartısını ortaya çıkarma' });
    },
    function () { // T20 同時比較三種情境為每項配對最適合統計圖（全對才給分）
      return H.mkQ(3, 'Aşağıdaki üç araştırmayı sırasıyla en uygun grafik türüyle eşleştirin (tamamı doğruysa puan verilir): (A) Okulumuzda son 10 yıldaki yıllık mezun sayısı eğilimi; (B) Bu yılki 6. sınıf mezunlarının ortaokula geçerken bölgelere göre yüzdelik dağılımı; (C) 6. sınıfın dört şubesindeki kız ve erkek öğrencilerin ödünç aldığı kitap sayıları.',
        '(A) Çizgi grafiği, (B) Daire grafiği, (C) İkili sütun grafiği',
        ['(A) Sütun grafiği, (B) Çizgi grafiği, (C) Daire grafiği', '(A) Daire grafiği, (B) Sütun grafiği, (C) Çizgi grafiği', '(A) Çizgi grafiği, (B) İkili sütun grafiği, (C) Daire grafiği'],
        'Zaman eğilimi → çizgi grafiği; bütündeki yüzde oranı → daire grafiği; gruplar arası kız-erkek ikili karşılaştırması → ikili sütun grafiği.',
        { mode: 'mc', trap: 'Üç temel grafik türü kapsamlı eşleştirmesi (tamamı doğruysa puan verilir)' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
