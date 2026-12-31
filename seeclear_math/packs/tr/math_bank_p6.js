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
  B["P6"] = B["P6"] || {};
  var ADDON = {"MATH-P6-01-DECDIV":[[1,"3.63 ÷ 1.1 = ?","3.3",[],"Bölüneni ve böleni 10 ile çarpın: 36.3 ÷ 11 = 3.3. | Puanlama ölçütü: Doğru cevap için tam puan.","fill","Böleni tam sayı yapmak için hem bölünende hem bölende virgülü kaydırma",null],[1,"0.07 ÷ 0.1 ÷ 0.1 = ?","7",[],"0.1'e bölmek, 10 ile çarpmakla aynıdır; 0.07 × 10 × 10 = 7. | Puanlama ölçütü: 0.1 ile çarparak 0.0007 bulmakla kolayca karıştırılır (0 puan).","fill","0.1'e bölmek 10 ile çarpmaya eşittir",null],[1,"7.2 ÷ 0.09 × 2 = ?","160",[],"7.2 ÷ 0.09 = 720 ÷ 9 = 80; 80 × 2 = 160. | Puanlama ölçütü: Doğru cevap için tam puan.","fill","İki ondalık basamaklı bölene bölme (sıfır ekleme) ve ardından çarpma",null],[1,"57 ÷ 0.13 × 5 × 0.13 = ?","285",[],"Önce ÷ 0.13 ve × 0.13 işlemlerini sadeleştirin: 57 × 5 = 285. | Puanlama ölçütü: Doğrudan 57 ÷ 0.13 hesaplamak devirli/sonlanmayan bir ondalık sayı verir; akıllı hesaplama için sadeleştirme yapın!","fill","0.13'ü sadeleştirmek için çarpma/bölme sırasını işaretleriyle birlikte değiştirme",null],[1,"(2.37 + 2.73) × 7.77 = ? (Cevabınızı virgülden sonra 2 basamağa yuvarlayarak veriniz)","39.63",[],"2.37 + 2.73 = 5.1; 5.1 × 7.77 = 39.627 ≈ 39.63. | Puanlama ölçütü: Virgülden sonra 2 basamağa yuvarlanmalıdır.","fill","Parantez içini toplama, çarpma ve virgülden sonra 2 basamağa yuvarlama",null],[1,"Aşağıdaki ifadelerden hangisi '15.97 ÷ 4.28' işleminin değerini tahmin etmek için en uygundur?","16 ÷ 4",["16 ÷ 5","15 ÷ 5","17 ÷ 4"],"15.97 sayısı 16'ya, 4.28 sayısı 4'e yakındır ve 16, 4'e tam bölünür; dolayısıyla en iyi tahmin 16 ÷ 4'tür. | Puanlama ölçütü: 16 ÷ 4 seçeneği için tam puan.","mc","Ondalık bölme işleminde tahmin",null],[1,"Aşağıdaki ifadelerden hangisinin değeri 0.78'e eşittir?","78 ÷ 100",["78 ÷ 0.1","78 ÷ 0.01","78 ÷ 10"],"78 ÷ 100 = 0.78; 0.1'e veya 0.01'e bölmek sayıyı 780 veya 7800'e büyütür. | Puanlama ölçütü: 78 ÷ 100 seçeneği için tam puan.","mc","100'e bölmek ondalık virgülü 2 basamak sola kaydırır",null],[1,"Bir çay dükkânı 1.8 kg çay yaprağını $50.4'a satmaktadır. Çay yapraklarının kg başına ortalama fiyatı nedir?","$28",[],"kg başına ortalama fiyat: 50.4 ÷ 1.8 = 504 ÷ 18 = 28 (dolar)\nCevap: Çay yapraklarının ortalama fiyatı kg başına $28'dır. | Puanlama ölçütü: Tam yatay işlem, birim ve sonuç cümlesi gereklidir.","word","Birim fiyatı bulmak için ondalık bölme",null],[1,"4.14 m uzunluğundaki bir kurdele her biri 0.23 m uzunluğunda parçalara kesiliyor. En fazla ______ parça kesilebilir.","18",[],"4.14 ÷ 0.23 = 414 ÷ 23 = 18 parça. | Puanlama ölçütü: Doğru cevap için tam puan.","fill","Aşağı yuvarlayarak ondalık bölme (kurdele parçası sayısı)",null],[1,"Bir şişe soya sütünün normal fiyatı $39.8'dır. Şimdi indirimde şişe başına $7.5 daha ucuzdur. Anne indirimli soya sütünden 2 şişe almak için $100 ödüyor. Ne kadar para üstü almalıdır?","$35.4",[],"Para üstü: 100 - (39.8 - 7.5) × 2 = 100 - 32.3 × 2 = 100 - 64.6 = 35.4 (dolar)\nCevap: $35.4 para üstü almalıdır. | Puanlama ölçütü: Yatay ifadede parantezler doğru kullanılmalıdır.","word","2 şişede indirim ve para üstü hesaplama",null],[2,"Bilim Müzesi'ne öğrenci otobüs ücreti öğrenci başına $4.7'dır. Öğretmenin $147.7'ı vardır. En fazla ______ öğrenci otobüse binebilir ve geriye $______ kalır.","31, 2",[],"147.7 ÷ 4.7 = 1477 ÷ 47 = 31 ... 20 (gerçek kalan olan $2.0'ı bulmak için kalanı 10'a bölün); en fazla 31 öğrenci otobüse binebilir ve geriye $2 kalır. | Puanlama ölçütü: Çok yaygın bir hata, kalanı 10'a bölmeyi unutup $20 kaldığını yazmaktır (0 puan)!","fill","Kalan ölçeklemeli ondalık bölme (en fazla kaç öğrenci)",null],[2,"Siu Fong'un $155.3 birikimi vardır. Fiyatı $500 olan bir ansiklopedi seti almak istemektedir. Yarından itibaren her gün $8.5 biriktirirse en az kaç gün biriktirmesi gerekir?","41 gün",[],"Hâlâ gereken miktar: 500 - 155.3 = 344.7 (dolar)\nGereken gün sayısı: 344.7 ÷ 8.5 ≈ 40.55 (gün)\n40 gün yeterli değildir, bu nedenle en az 41 gün biriktirmesi gerekir.\nCevap: En az 41 gün biriktirmesi gerekir. | Puanlama ölçütü: 41 güne yukarı yuvarlanmalıdır; 40 gün yazmak cevap puanını kaybettirir.","word","Yukarı yuvarlayarak ondalık bölme (en az kaç gün)",null],[2,"Renkli boncuklarla dolu bir cam kavanoz toplam 1.4 kg gelmektedir. Boncukların yarısı çıkarıldıktan sonra kalan boncuklar ve kavanoz toplam 0.8 kg gelmektedir. Başlangıçta kavanozdaki boncuklar ______ kg idi ve boş cam kavanoz ______ kg gelmektedir.","1.2, 0.2",[],"Çıkarılan yarım boncuk miktarı 1.4 - 0.8 = 0.6 kg'dır; dolayısıyla başlangıçtaki boncuklar 0.6 × 2 = 1.2 kg idi; boş cam kavanoz ise 1.4 - 1.2 = 0.2 kg gelmektedir. | Puanlama ölçütü: Her boşluk 1 puan.","fill","Yarısı çıkarılan ağırlıktan geriye giderek başlangıç net ağırlığını ve kap ağırlığını bulma",null],[2,"27.536 sayısını en sade hâliyle tam sayılı kesre dönüştürünüz: ______","27 67/125",[],"0.536 = 536/1000; pay ve paydayı 8'e (EBOB) bölerek 67/125 elde edilir, dolayısıyla cevap 27 67/125'tir. | Puanlama ölçütü: En sade hâle getirilmezse puan kırılır.","fill","Ondalıktan kesre dönüştürme: 3 ondalık basamaklı sayıyı en sade tam sayılı kesre çevirme",null],[3,"Bir kargo şirketinin posta ücret tarifesi şöyledir: İlk 0.5 kg için $16 ve sonraki her 0.1 kg için $4.50 (0.1 kg'dan az her ağırlık 0.1 kg olarak hesaplanır). Bay Chan 0.86 kg ağırlığında bir paket gönderiyor. Posta ücreti olarak $______ ödemesi gerekir.","34",[],"İlk 0.5 kg'ı aşan ağırlık = 0.86 - 0.5 = 0.36 kg; 0.1 kg'dan az kısım 0.1 kg sayıldığı için 0.36 kg, 0.4 kg (yani 4 adet 0.1 kg birimi) olarak ücretlendirilir: 16 + 4.5 × 4 = 16 + 18 = $34! | Puanlama ölçütü: Yukarı yuvarlamayıp 3.6 birim hesaplamak $32.2 verir (0 puan)! HK İç Değerlendirme sınavlarında sık çıkan gerçek hayat problemi.","fill","Yukarı yuvarlamalı kademeli posta ücreti (0.1 kg'ın parçası 0.1 kg sayılır)",null],[3,"A Dükkânı yüz maskelerini kutusu $120'dan '2 Alana 1 Bedava' kampanyasıyla satmaktadır. B Dükkânı aynı maskeleri kutusu $149'dan 'Üstüne $1 Ekle 1 Kutu Fazla Al' kampanyasıyla satmaktadır. Amcanın 6 kutu maske alması gerekiyor. Kutu başına ortalama fiyatı daha düşük olan dükkânı seçiyor ve $500 ödüyor. $______ para üstü almalıdır.","50",[],"6 kutuyu karşılaştırma: A Dükkânı '2 Alana 1 Bedava' ($240'a 3 kutuluk set), 6 kutu için 2 set gerekir = 240 × 2 = $480; B Dükkânı 'Üstüne $1 ekle 1 fazla al' ($150'a 2 kutu), 6 kutu için 3 set gerekir = 150 × 3 = $450 (daha ucuz!). $500 ödeyince 500 - 450 = $50 para üstü alınır. | Puanlama ölçütü: A Dükkânını seçip $20 para üstü cevabı vermek 0 puan alır.","fill","İki promosyon kampanyasını karşılaştırma ve para üstü hesaplama (2 Alana 1 Bedava vs +$1'a 1 fazla)",null],[1,"3 3/5 - 1 4/5 ÷ 3/5 = ? (Cevabınızı en sade hâliyle veriniz)","3/5",[],"Önce bölmeyi yapın: (9/5) ÷ (3/5) = 3; sonra çıkarın: 3 3/5 - 3 = 3/5. | Puanlama ölçütü: Çıkarmadan önce bölme yapın; cevabı sadeleştirin.","fill","Tam sayılı kesirlerle işlemler (çıkarmadan önce bölme)",null],[1,"2.3 × 51 ÷ 3 = ?","39.1",[],"Önce 51 ÷ 3 = 17 hesaplayın, sonra 2.3 × 17 = 39.1. | Puanlama ölçütü: Doğru cevap için tam puan.","fill","Akıllı ondalık çarpma/bölme: önce 51 ÷ 3 = 17 bölmesini yapma",null],[1,"Aşağıdaki sayı çiftlerinden hangisinin çarpımı En Küçük Ortak Katlarına (EKOK) eşittir?","13 ve 15",["2 ve 4","6 ve 9","14 ve 21"],"Yalnızca aralarında asal sayıların (EBOB = 1) çarpımı EKOK'larına eşittir. 13 ve 15 aralarında asaldır; diğer üç çiftin ise 1'den büyük ortak böleni vardır. | Puanlama ölçütü: 13 ve 15 seçeneği için tam puan.","mc","Aralarında asal sayıların çarpımı EKOK'larına eşittir",null],[2,"Bir çocuğun çalışma masasının önerilen yüksekliği, öğrencinin boyunun yarısıdır. Siu Shing'in boyu 135.4 cm ve şu anda kullandığı çalışma masası 69.5 cm yüksekliğindedir. Masası önerilen yükseklikten ______ cm daha uzundur.","1.8",[],"Önerilen yükseklik = 135.4 ÷ 2 = 67.7 cm; fark = 69.5 - 67.7 = 1.8 cm daha uzun. | Puanlama ölçütü: Doğru cevap için tam puan.","fill","Gerçek masa yüksekliği ile önerilen yükseklik (boyun yarısı) arasındaki fark",null]],"MATH-P6-02-PCT1":[[1,"(a) 2 7/10 sayısını yüzdeye çeviriniz: ______; (b) %24'ü en sade hâliyle kesre çeviriniz: ______.","(a) 270%; (b) 6/25",[],"(a) 2.7 × 100% = 270%; (b) 24/100 = 6/25. | Puanlama ölçütü: Her boşluk 1 puan; (b) sadeleştirilmezse puan kırılır.","fill","Tam sayılı kesir, yüzde ve en sade kesir arasında dönüşüm",null],[1,"Aşağıdaki sayılardan hangisinin değeri EN KÜÇÜKTÜR?","0.2%",["0.02","2%","0.2"],"Hepsini ondalığa çevirin: 0.2% = 0.002, 0.02 = 0.02, 2% = 0.02, 0.2 = 0.2; dolayısıyla en küçüğü 0.2%'dir. | Puanlama ölçütü: 0.2% seçeneği için tam puan.","mc","0.2%, 0.02 ve %2 sayılarını karşılaştırma",null],[1,"A = 7 19/25 ve C = 779% olduğu biliniyor ve B'nin değeri A ile C arasındadır. Aşağıdakilerden hangisi B'nin değeri olabilir?","7.77",["7.73","7.79","7.8"],"A = 7.76 ve C = 7.79'dur; kesin olarak 7.76 ile 7.79 arasında kalan tek seçenek 7.77'dir. | Puanlama ölçütü: 7.77 seçeneği için tam puan.","mc","Tam sayılı kesir ile yüzde arasında bir ondalık sayı bulma",null],[1,"1.76 × 50% ÷ 3/5 = ? (Cevabınızı en sade hâliyle tam sayılı kesir olarak veriniz)","1 7/15",[],"1.76 × 0.5 = 0.88 = 22/25; (22/25) × (5/3) = 22/15 = 1 7/15. | Puanlama ölçütü: Cevap en sade hâlde olmalıdır.","fill","Ondalık, yüzde ve kesirlerle karma çarpma ve bölme",null],[1,"(a) 1 + 30% = ______ %; (b) 38'in %150'si ______ eder.","(a) 130; (b) 57",[],"(a) 100% + 30% = 130%; (b) 38 × 1.5 = 57. | Puanlama ölçütü: Her boşluk 1 puan.","fill","1 + %30 toplama ve %100'den büyük bir yüzde ile çarpma",null]],"MATH-P6-03-PCT2":[[1,"6A sınıfında 12 erkek ve 13 kız öğrenci vardır. Kızlar tüm sınıfın yüzde ______ kadarını (______ %) oluşturur.","52",[],"Toplam öğrenci sayısı = 12 + 13 = 25; kızların yüzdesi = (13 / 25) × 100% = 52%. | Puanlama ölçütü: Doğru cevap için tam puan.","fill","Parçanın bütüne yüzdesini bulma (önce tüm öğrencileri toplayın)",null],[1,"Ka Lam bir bardak Hindistan cevizli soya sütü yapmak için 160 mL Hindistan cevizi sütü ile 90 mL soya sütünü karıştırıyor. Tüm içeceğin yüzde kaçı Hindistan cevizi sütüdür?","64%",["36%","56.25%","70%"],"İçeceğin toplam hacmi = 160 + 90 = 250 mL; Hindistan cevizi sütünün oranı = (160 / 250) × 100% = 64%. | Puanlama ölçütü: 64% seçeneği için tam puan.","mc","Karışık içecek: yüzdeyi hesaplamadan önce toplam hacmi bulun",null],[1,"Bir çamaşır deterjanı yedek paketinin normal kapasitesi 2 L'dir. Bir promosyon paketi ücretsiz olarak 200 mL ekstra deterjan vermektedir. Ücretsiz ekstra deterjan, orijinal kapasitenin yüzde ______ kadarıdır (______ %).","10",[],"2 L = 2000 mL; ekstra yüzde = (200 / 2000) × 100% = 10%. | Puanlama ölçütü: L'yi mL'ye çevirmeyip 200 ÷ 2 hesaplamak 0 puan alır.","fill","Önce birimleri dönüştürün, ardından ekstra miktarın orijinal miktara yüzdesini bulun",null],[1,"Bir kutu portakal suyu başlangıçta 1.6 L içermektedir. %25 daha fazla meyve suyu içeren promosyon paketi çıkarıldıktan sonra her kutu artık ______ L portakal suyu içermektedir.","2",[],"1.6 × (1 + 25%) = 1.6 × 1.25 = 2 L. | Puanlama ölçütü: Doğru cevap için tam puan.","fill","Yeni kapasiteyi bulmak için %25 artırma",null],[1,"Bir kurdele 500 cm uzunluğundadır. Toplam uzunluğunun %40'ı çiçek topları yapmak için, %35'i ise hediye paketlemek için kullanılıyor. Geriye kaç cm kurdele kalır?","125 cm",[],"Kalan kurdele: 500 × (1 - 40% - 35%) = 500 × 25% = 125 (cm)\nCevap: Geriye 125 cm kurdele kalır. | Puanlama ölçütü: Tam yatay işlem, birim ve sonuç cümlesi gereklidir.","word","Kalan gerçek miktarı bulmak için bütünün iki yüzdesini çıkarma",null],[1,"Bayan Lam'ın aylık maaşı $25 000'dır. Her ay $12 000 harcamakta ve geri kalanının tamamını biriktirmektedir. Her ay maaşının yüzde kaçını biriktirmektedir?","52%",[],"Biriktirilen yüzde: (25000 - 12000) ÷ 25000 × 100% = 13000 ÷ 25000 × 100% = 52%\nCevap: Her ay aylık maaşının %52'sini biriktirmektedir. | Puanlama ölçütü: Bunun yerine harcanan yüzdeyi (%48) hesaplamak 0 puan alır.","word","Önce kalan birikimi bulun, ardından aylık maaşa göre yüzdesini hesaplayın",null],[2,"Öğretmen beş düzine yumurtalı tart aldı ve öğrenciler bunlardan 28 tanesini yedi. Tüm yumurtalı tartların yüzde kaçı yenmiştir?","46 2/3 %",["17 6/7 %","50%","53 1/3 %"],"Beş düzine = 12 × 5 = 60 yumurtalı tart; yenen yüzde = (28 / 60) × 100% = (7 / 15) × 100% = 140/3 % = 46 2/3 %. | Puanlama ölçütü: 46 2/3 % seçeneği için tam puan; tam sayılı kesir yüzdesini en sade hâlde bırakın.","mc","Gizli miktar 'beş düzine' + tam sayılı kesir yüzdesi (46 2/3 %)",null],[2,"Bir kutuda 25 kırmızı blok vardır ve mavi blokların sayısı kırmızı bloklardan 5 eksiktir. Kırmızı blokların sayısı, MAVİ blokların sayısının yüzde ______ kadarıdır (______ %).","125",[],"Mavi bloklar = 25 - 5 = 20; mavi blokları (20) taban (payda) olarak alın: (25 / 20) × 100% = 125%. | Puanlama ölçütü: Paydaya kırmızı blokları (25) koyup 80% cevabını vermek 0 puan alır.","fill","A'yı B'nin yüzdesi olarak bulma (taban miktar B'yi paydaya koyun)",null],[2,"Babanın $1000'ı vardır. Bunun %33'ünü abiye, 7/20'sini ise küçük erkek kardeşe verir. Abla şöyle der: 'Küçük erkek kardeş abiden daha fazla para alır.' Ablanın ifadesi (doğru / yanlış): ______, çünkü küçük erkek kardeş abiden $______ daha fazla alır.","doğru, 20",[],"Abi 1000 × 33% = $330 alır; küçük erkek kardeş 1000 × 7/20 = $350 (yani %35) alır; 350 - 330 = $20, dolayısıyla ifade doğrudur. | Puanlama ölçütü: Her boşluk 1 puan.","fill","Bir miktarın yüzdesini ve kesrini karşılaştırma ve bir ifadeyi değerlendirme",null],[2,"1 L karışık içeceğin %70'i su ve %15'i konsantre portakal suyudur. Konsantre portakal suyundan kaç mL daha fazla su vardır?","550 mL",["55 mL","5.5 mL","75 mL"],"1 L = 1000 mL; su, portakal suyundan 1000 × (70% - 15%) = 1000 × 55% = 550 mL daha fazladır. | Puanlama ölçütü: 550 mL seçeneği için tam puan.","mc","İki yüzdenin farkıyla birlikte 1 L'yi mL'ye çevirme",null],[3,"Bir kitap 200 sayfadır. Tsz Hin ilk gün tüm kitabın %25'ini, ikinci gün ise KALAN sayfaların %40'ını okuyor. Bu kitapta okunmamış ______ sayfa kalmıştır.","90",[],"1. günden sonra kalan: 200 × (1 - 25%) = 150 sayfa; 2. gün kalan sayfaların %40'ını okuduğu için geriye 150 × (1 - 40%) = 90 sayfa kalır! | Puanlama ölçütü: Birçok öğrenci yanlışlıkla 200 × (1 - 25% - 40%) = 70 sayfa hesaplayarak ('kalan sayfaların' ifadesini göz ardı ederek) 0 puan alır!","fill","İleri düzey iki aşamalı 'kalanın yüzdesi' tuzağı",null],[1,"Bir depoda 5000 kutu elma suyu vardır ve bunların %5'inin son kullanma tarihi geçmiştir. Tüm elma suyu kutularının yüzde kaçının son kullanma tarihi GEÇMEMİŞTİR? ______ %.","95",[],"100% - 5% = 95% (5000 kutu fazladan dikkat dağıtıcı bilgidir). | Puanlama ölçütü: Doğru cevap için tam puan.","fill","Son kullanma tarihi geçmeyenlerin yüzdesi (5000 kutu gereksiz veridir)",null],[2,"Babanın $100'ı vardır. Atıştırmalıklara 23 dolar 50 sent ve kırtasiyeye $37.2 harcıyor. Kalan para, başlangıçtaki parasının yüzde kaçıdır?","39.3%",[],"23 dolar 50 sent = $23.5; kalan para = 100 - 23.5 - 37.2 = $39.3; başlangıca göre yüzdesi = 39.3 ÷ 100 × 100% = 39.3%.\nCevap: Kalan para başlangıçtaki miktarın %39.3'üdür. | Puanlama ölçütü: % işareti mutlaka bulunmalıdır.","word","Kalan parayı başlangıcın yüzdesi olarak bulmak için dolar/sent ve ondalık çıkarma",null]],"MATH-P6-04-DISCOUNT":[[1,"Bayan Chan etiket fiyatı $800 olan bir çift deri ayakkabıyı $520 özel satış fiyatıyla satın aldı. Etiket fiyatının yüzde kaçını ödedi ve yüzde kaç indirim (% indirim) yapıldı?","etiket fiyatının %65'i (%35 indirim)",[],"520 ÷ 800 × 100% = etiket fiyatının %65'i, bu da 100% - 65% = %35 indirim anlamına gelir.\nCevap: Ayakkabılar etiket fiyatının %65'ine (%35 indirimle) satılmıştır. | Puanlama ölçütü: Hong Kong EMI sisteminde etiket fiyatının %65'ini ödemek %35 indirime eşittir (asla %65 indirim yazmayın).","word","Etiket fiyatı ve satış fiyatından indirim oranını (% indirim vs etiket fiyatının %'si) bulma",null],[1,"Bir kapanış satışında bir kitapçı tüm kitapları %70 indirimle (yani etiket fiyatının %30'una) satmaktadır. Etiket fiyatı $180 olan ciltli bir kitap ne kadar daha ucuzdur?","$126",[],"Tasarruf edilen miktar (indirim): 180 × (1 - 30%) = 180 × 70% = 126 (dolar)\nCevap: $126 daha ucuzdur. | Puanlama ölçütü: Satış fiyatını 180 × 30% = $54 olarak hesaplamak ('ne kadar daha ucuz' sorusunu yanlış okumak) 0 puan alır!","word","Satış fiyatı yerine indirim tutarını ('ne kadar daha ucuz') bulma",null],[2,"Aşağıdaki indirim tabelalarından hangisi müşterilere EN BÜYÜK indirimi (yani en büyük fiyat düşüşünü) sağlar?","%55 İNDİRİM",["Etiket fiyatının %55'ine satılır","%50 İNDİRİM","%5 daha ucuz"],"Hepsini gerçekte ödenen yüzdeye çevirin: 'Etiket fiyatının %55'ine satılır' = %55 öde (%45 indirim); '%55 İNDİRİM' = %55 indirim, yalnızca %45 öde; '%50 İNDİRİM' = %50 öde; '%5 daha ucuz' = %95 öde. Dolayısıyla en büyük indirimi %55 İNDİRİM sağlar! | Puanlama ölçütü: %55 İNDİRİM seçeneği için tam puan; klasik HK 6. Sınıf indirim ifade tuzağı!","mc","HK indirim kırmızı çizgisi: '% İNDİRİM' vs 'etiket fiyatının %'sine satılır'",null],[2,"A saç kurutma makinesinin etiket fiyatı $220'dır ve %10 indirimle (etiket fiyatının %90'ına) satılmaktadır. B saç kurutma makinesinin etiket fiyatı $240'dır ve %20 indirimle (etiket fiyatının %80'ine) satılmaktadır. ______ (A / B) saç kurutma makinesinin satış fiyatı daha düşüktür ve satış fiyatı $______'dır.","B, 192",[],"A saç kurutma makinesi = 220 × 90% = $198; B saç kurutma makinesi = 240 × 80% = $192; B saç kurutma makinesi daha ucuzdur ve satış fiyatı $192'dır. | Puanlama ölçütü: Puan almak için her iki boşluk da doğru olmalıdır.","fill","Farklı etiket fiyatları ve indirimlere sahip iki ürünün gerçek satış fiyatlarını karşılaştırma",null],[3,"Bir el çantası %30 indirimle (etiket fiyatının %70'ine) satılmakta olup etiket fiyatından $297 daha ucuzdur. Bu el çantasının SATIŞ FİYATI $______'dır.","693",[],"%30 indirim (1 - 70% = 30%), $297 tasarrufa karşılık gelir;\nEtiket fiyatı = 297 ÷ 30% = $990;\nSoru SATIŞ FİYATINI sormaktadır: 990 - 297 = $693 (veya 990 × 70% = $693)! | Puanlama ölçütü: Çift tuzak: (1) yanlışlıkla 297 ÷ 70% hesaplamak; (2) etiket fiyatını $990 bulup satış fiyatı için $297 çıkarmayı unutmak!","fill","Klasik sınav sorusu: %30 indirim $297 tasarruf sağlıyorsa geriye giderek satış fiyatını bulma",null]],"MATH-P6-07-CIRCUM":[[1,"(a) Bir çemberin çapı 4 cm'dir. Çevresi ______ cm'dir (π = 3.14 alınız); (b) Daire şeklinde bir pişirme kâğıdının yarıçapı 7 cm'dir. Çevresi ______ cm'dir (π = 22/7 alınız).","(a) 12.56; (b) 44",[],"(a) 4 × 3.14 = 12.56 cm; (b) 7 × 2 × 22/7 = 44 cm. | Puanlama ölçütü: Her bölüm için belirtilen π değeri kullanılmalıdır.","fill","Belirtilen π değerini (3.14 vs 22/7) kullanarak çember çevresi bulma",null],[1,"Tsz Tung bir daire çizmek için pergelin ayaklarını birbirinden 3 cm açıyor. Bu dairenin çevresi kaç cm'dir? (π = 3.14 alınız)","18.84 cm",["6 cm","9.42 cm","28.26 cm"],"Pergel ayakları arasındaki mesafe = yarıçap r = 3 cm; çevre = 3 × 2 × 3.14 = 18.84 cm. | Puanlama ölçütü: 18.84 cm seçeneği için tam puan; 9.42 açıklığı yanlışlıkla çap olarak alır ve 28.26 yanlışlıkla alanı hesaplar.","mc","Pergel ayakları arasındaki mesafe çap değil yarıçaptır",null],[1,"Bir çember hakkında aşağıdaki formüllerden hangisi DOĞRUDUR?","Çevre = Yarıçap × 2 × π",["Yarıçap = Çap × 2","Yarıçap = Çevre ÷ π","π = Çap ÷ Çevre"],"Çevre C = Çap × π = Yarıçap × 2 × π; diğer tüm seçenekler ters çevrilmiş veya × 2 / ÷ 2 eksiktir. | Puanlama ölçütü: Çevre = Yarıçap × 2 × π seçeneği için tam puan.","mc","Çevre ve π formüllerinin kavramsal kontrolü",null],[1,"Daire şeklinde bir kâğıdın çevresi 31.4 cm'dir. Yarıçapı ______ cm'dir. (π = 3.14 alınız)","5",[],"Çap = 31.4 ÷ 3.14 = 10 cm; yarıçap = 10 ÷ 2 = 5 cm. | Puanlama ölçütü: 2'ye bölmeyi unutup çapı 10 cm olarak yazmak 0 puan alır.","fill","Çevreden yarıçap bulma (π'ye böldükten sonra 2'ye bölmeyi unutmayın)",null],[1,"Çapı 58 cm olan bir bisiklet tekerleği düz zeminde 5 tam tur dönüyor. İleriye doğru ______ cm yol alır. (π = 3.14 alınız)","910.6",[],"Alınan yol = 58 × 3.14 × 5 = 290 × 3.14 = 910.6 cm. | Puanlama ölçütü: Doğru cevap için tam puan.","fill","5 tur dönen bir tekerleğin aldığı mesafe",null],[1,"Bir bakır tel 62.8 cm uzunluğundadır. Bundan yarıçapı 5 cm olan tam olarak kaç adet daire şeklinde bakır halka yapılabilir? (π = 3.14 alınız)","2 halka",[],"Halka sayısı: 62.8 ÷ (5 × 2 × 3.14) = 62.8 ÷ 31.4 = 2 (halka)\nCevap: Tam olarak 2 adet daire şeklinde bakır halka yapılabilir. | Puanlama ölçütü: Bir halkanın çevresine bölerken parantez kullanılmalıdır.","word","Halka sayısını bulmak için toplam tel uzunluğunu bir dairenin çevresine bölme",null],[1,"Bir karenin her bir kenarı (veya bir dairenin yarıçapı) orijinal uzunluğunun 2 katına büyütülürse, alanı orijinal alanının kaç katı olur?","4 katı",["2 katı","6 katı","8 katı"],"Alan, kenar uzunluğunun (veya yarıçapın) karesiyle orantılıdır: 2 × 2 = 4 katı. | Puanlama ölçütü: 4 katı seçeneği için tam puan.","mc","Kenar uzunluğunu / yarıçapı iki katına çıkarmak alanı dört katına çıkarır",null],[1,"Bir yamuğun üst tabanı 5 cm ve alt tabanı 6 cm'dir (yamuğun yüksekliği gösterilmemiştir). Bu yamuğun alanı nedir?","Hesaplanamaz",["5.5 cm²","11 cm²","22 cm²"],"Yamuğun alanı = (üst taban + alt taban) × yükseklik ÷ 2. Yükseklik olmadan alan hesaplanamaz. | Puanlama ölçütü: Hesaplanamaz seçeneği için tam puan; HK sınavları sık sık 'yetersiz bilgi' sorar.","mc","Mantıksal kontrol: yamuğun yüksekliğinin verilmemesi alanın hesaplanamayacağı anlamına gelir",null],[2,"Sağdaki şekil, tabanı karenin alt kenarıyla çakışan ve tepe noktası karşı kenar üzerinde yer alan bir üçgeni içinde barındıran bir karedir. Üçgenin alanının 390 cm² ve yüksekliğinin 26 cm olduğu bilindiğine göre karenin kenar uzunluğu kaç cm'dir?","30 cm",[],"Üçgenin tabanı karenin kenar uzunluğuna eşittir: 390 × 2 ÷ 26 = 780 ÷ 26 = 30 (cm)\nCevap: Karenin kenar uzunluğu 30 cm'dir. | Puanlama ölçütü: 2 ile çarpmayı unutup 15 cm yazmak 0 puan alır.","word","Karenin kenar uzunluğunu bulmak için içteki üçgenin alanından geriye gitme",{"kind":"square_with_inscribed_tri","triAreaCm2":390,"triHeightCm":26}],[1,"Bir karenin çevresi 44 cm'dir. Alanı ______ cm²'dir.","121",[],"Kenar uzunluğu = 44 ÷ 4 = 11 cm; alan = 11 × 11 = 121 cm². | Puanlama ölçütü: Doğru cevap için tam puan.","fill","Tekrar: çevresinden bir karenin alanını bulma",null],[2,"Bir karenin kenar uzunluğu 16 cm'dir. Paralel kenar çiftlerinden biri orijinal uzunluğunun 0.25 katına kısaltılıyor (diğer çift ise değişmeden kalıyor). Oluşan dikdörtgenin çevresi ______ cm'dir.","40",[],"Kısaltılan kenar çifti = 16 × 0.25 = 4 cm; diğer çift 16 cm kalır; yeni dikdörtgenin çevresi = (16 + 4) × 2 = 40 cm. | Puanlama ölçütü: Yanlışlıkla dört kenarın tamamını 0.25 ile çarpmak (16 cm cevabını vermek) 0 puan alır!","fill","Bir karenin yalnızca bir paralel kenar çiftini 0.25 katına kısalttıktan sonraki yeni çevre",null]],"MATH-P6-09-CIRCAREA":[[1,"Dairesel bir bahçenin çapı 56 m'dir. Tüm bahçeye metrekaresi $30 olan yapay çim seriliyor. Toplam maliyeti ne kadardır? (π = 22/7 alınız)","$73 920",[],"Yarıçap = 56 ÷ 2 = 28 (m)\nDairenin alanı = 28 × 28 × 22/7 = 2464 (m²)\nToplam maliyet: 2464 × 30 = 73 920 (dolar)\nCevap: Toplam maliyeti $73 920'dır. | Puanlama ölçütü: Doğrudan 56 çapının karesini almak (56 × 56 × 22/7) 0 puan alır!","word","Daire alanı formülü (yarıçapı bulmak için önce çapı 2'ye bölün) ile çim maliyeti birleşimi",null],[2,"Sağdaki şekilde orta kısım kenarı 10 cm olan bir karedir ve hem sol hem sağ kenarına yarıçapı 10 cm olan birer çeyrek daire eklenmiştir. Boyalı şeklin toplam alanı ______ cm²'dir. (π = 3.14 alınız)","257",[],"İki çeyrek daire birleşerek 1 yarım daire oluşturur: yarım daire alanı = 10 × 10 × 3.14 ÷ 2 = 157 cm²; kare alanı = 10 × 10 = 100 cm²; toplam alan = 100 + 157 = 257 cm². | Puanlama ölçütü: Doğru cevap için tam puan.","fill","Kare artı iki çeyrek daire (bir yarım daire oluşturur) toplam alanı",{"kind":"square_plus_two_quarters_area","sideCm":10,"pi":"3.14"}],[3,"Dairesel bir çiçek tarhının yarıçapı 6 m'dir. Çiçek tarhının dış çevresine 4 m genişliğinde dairesel bir çakıl yol yapılır (bir halka oluşturur). Bu çakıl yolun alanı ______ m²'dir. (π = 3.14 alınız)","200.96",[],"Dış yarıçap R = 6 + 4 = 10 m, iç yarıçap r = 6 m;\nHalkanın alanı = (10² - 6²) × 3.14 = (100 - 36) × 3.14 = 64 × 3.14 = 200.96 m²! | Puanlama ölçütü: En yaygın hata (10 - 6)² × 3.14 = 50.24 hesaplamaktır (0 puan)!","fill","Dairesel halka alanı: π(R² - r²), π(R - r)² DEĞİLDİR!",{"kind":"concentric_ring_area","outerRCm":10,"innerRCm":6,"pi":"3.14"}],[3,"Kenarı 20 cm olan kare şeklindeki bir kartondan mümkün olan en büyük daire (iç teğet daire) kesilip çıkarılıyor (π = 3.14 alınız):\n(a) Kalan dört köşenin (boyalı bölgenin) toplam alanı ______ cm²'dir;\n(b) Kalan boyalı bölgenin toplam çevresi ______ cm'dir.","(a) 86; (b) 142.8",[],"(a) Karenin alanı = 20 × 20 = 400 cm²; dairenin yarıçapı = 10 cm, dairenin alanı = 10 × 10 × 3.14 = 314 cm²; boyalı alan = 400 - 314 = 86 cm².\n(b) Boyalı bölgenin çevresi, karenin 4 dış kenarı ARTI iç çember çevresinden oluşur: 20 × 4 + 20 × 3.14 = 80 + 62.8 = 142.8 cm! | Puanlama ölçütü: (b) bölümü seçkin okul sınavlarında klasik bir tuzaktır: iç daireyi kesip çıkarmak çevreyi tam bir çember çevresi kadar artırır!","fill","Kare eksi iç teğet daire: hem boyalı köşe alanı hem de boyalı çevre",{"kind":"square_minus_circle_corners","squareSideCm":20,"pi":"3.14"}]],"MATH-P6-08-SEMIARC":[[2,"Sağdaki yarım dairenin çevresini bulunuz (çap = 28 m, π = 22/7 alınız): çevresi ______ m'dir.","72",[],"Yarım dairenin çevresi = çember çevresinin yarısı + 1 çap = 28 × (22/7) ÷ 2 + 28 = 44 + 28 = 72 m! | Puanlama ölçütü: Çapı eklemeyi unutup yalnızca yay uzunluğu olan 44 m'yi yazmak 0 puan alır! (Başlıca HK geometri kırmızı çizgisi)","fill","Yarım daire çevresi kırmızı çizgisi: çapı mutlaka geri eklemelisiniz!",{"kind":"semicircle_perimeter","diameterM":28,"pi":"22/7"}],[2,"Yarıçapı 10 cm olan bir çeyrek dairenin (90° daire dilimi) çevresini bulunuz (π = 3.14 alınız): çevresi ______ cm'dir.","35.7",[],"Çeyrek daire yay uzunluğu = 10 × 2 × 3.14 ÷ 4 = 15.7 cm; iki yarıçap mutlaka eklenmelidir: 15.7 + 10 + 10 = 35.7 cm! | Puanlama ölçütü: İki yarıçapı da unutmak (15.7) veya yalnızca bir yarıçap eklemek (25.7) 0 puan alır.","fill","Çeyrek daire çevresi: İKİ yarıçapı da mutlaka geri eklemelisiniz!",{"kind":"quarter_circle_perimeter","radiusCm":10,"pi":"3.14"}],[2,"Sağdaki şekil, kenarı 10 m olan bir kare ve üst kenarına eklenmiş bir yarım daireden oluşmaktadır. Tüm bileşik şeklin çevresi ______ m'dir. (π = 3.14 alınız)","45.7",[],"Birleşen 10 m'lik kenar şeklin içinde kalır ve SAYILMAZ! Dış sınır, yarım daire yayı ile karenin 3 kenarından oluşur: 10 × 3.14 ÷ 2 + 10 × 3 = 15.7 + 30 = 45.7 m. | Puanlama ölçütü: Yaygın hata: karenin 4 kenarını (iç birleşme çizgisi dâhil) sayarak 55.7 m bulmak (0 puan)!","fill","Kareye eklenmiş yarım dairenin çevresi: içteki birleşen çapı saymayın!",{"kind":"semicircle_plus_square_perim","sideM":10,"pi":"3.14"}]],"MATH-P6-06-VOLWATER":[[1,"Dikdörtgenler prizması şeklindeki bir karton kutu 30 cm uzunluğunda, 25 cm genişliğinde ve 10 cm yüksekliğindedir. Hacmi ______ cm³'tür ve bu ______ L'ye eşittir.","7500, 7.5",[],"Hacim = 30 × 25 × 10 = 7500 cm³; 1000 cm³ = 1 L olduğundan 7.5 L'ye eşittir. | Puanlama ölçütü: Her boşluk 1 puan.","fill","Dikdörtgenler prizmasının hacmi ve litreye dönüşüm (1000 cm³ = 1 L)",null],[1,"Sağdaki şekil basamaklı bir 3 boyutlu cisimdir: alt katman 6 cm uzunluğunda, 6 cm genişliğinde ve 6 cm yüksekliğindedir; üst katman 6 cm uzunluğunda, 4 cm genişliğinde ve 3 cm yüksekliğindedir. Tüm cismin hacmi ______ cm³'tür.","288",[],"Alt katman hacmi = 6 × 6 × 6 = 216 cm³; üst katman hacmi = 6 × 4 × 3 = 72 cm³; toplam hacim = 216 + 72 = 288 cm³. | Puanlama ölçütü: Doğru cevap için tam puan.","fill","Basamaklı 3 boyutlu cismin hacmini bulmak için parçalama yöntemi",{"kind":"stepped_3d_volume","baseL":6,"baseW":6,"lowerH":6,"upperW":4,"upperH":3}],[1,"1000 mL'lik bir dereceli kap başlangıçta 450 mL su içermektedir. Özdeş 2 oyuncak ayı suya tamamen batırıldıktan sonra su seviyesi 790 mL çizgisine yükselir. Taşırma yöntemiyle HER BİR oyuncak ayının hacmi ______ cm³'tür.","170",[],"1 mL = 1 cm³; 2 oyuncak ayının toplam hacmi = 790 - 450 = 340 cm³; 1 oyuncak ayının hacmi = 340 ÷ 2 = 170 cm³. | Puanlama ölçütü: 2'ye bölmeyi unutup 340 cm³ yazmak 0 puan alır.","fill","Dereceli kapta yer değiştirme yöntemi: 1 nesnenin hacmini bulma (mutlaka 2'ye bölün)",{"kind":"displacement_cup","maxMl":1000,"beforeMl":450,"afterMl":790,"itemCount":2,"itemName":"oyuncak ayı"}],[1,"İç uzunluğu 30 cm, genişliği 20 cm ve yüksekliği 15 cm olan boş bir dikdörtgenler prizması akvaryuma 4.5 L su dökülüyor. Suyun derinliği ______ cm'dir.","7.5",[],"4.5 L = 4500 cm³; su derinliği = 4500 ÷ (30 × 20) = 4500 ÷ 600 = 7.5 cm (akvaryum yüksekliği 15 cm dikkat dağıtıcı veridir, yalnızca taşma olmadığını doğrular). | Puanlama ölçütü: Doğru cevap için tam puan.","fill","Akvaryum taban alanı ve litre cinsinden su hacminden su derinliğini bulma",null],[1,"Kesit alanı 2 cm × 2 cm olan dikdörtgenler prizması şeklindeki bir ahşap çubuk, her birinin hacmi 8 cm³ olan tam 56 ahşap küpe kesilebilmektedir. Bu ahşap çubuğun uzunluğu kaç cm'dir?","112 cm",["56 cm","98 cm","224 cm"],"Her küpün hacmi 8 cm³'tür (kenar uzunluğu 2 cm), bu yüzden 56 küpün toplam hacmi 56 × 8 = 448 cm³'tür; çubuğun uzunluğu = 448 ÷ (2 × 2) = 112 cm (veya kısaca 2 × 56 = 112 cm). | Puanlama ölçütü: 112 cm seçeneği için tam puan.","mc","Çubuk uzunluğunu bulmak için 8 cm³ hacimli 56 küpe kesilen dikdörtgenler prizması çubuk",{"kind":"wood_bar_cut_cubes","crossSection":[2,2],"cubeCount":56,"cubeVol":8}],[1,"Küp şeklindeki bir ahşap kutunun hacmi 64 cm³'tür. Kenar uzunluğu ______ cm ve 6 yüzünün toplam yüzey alanı ______ cm²'dir.","4, 96",[],"4 × 4 × 4 = 64 olduğundan kenar uzunluğu 4 cm'dir; her yüz 4 × 4 = 16 cm²'dir, dolayısıyla 6 yüzün toplam yüzey alanı 16 × 6 = 96 cm²'dir. | Puanlama ölçütü: Her boşluk 1 puan.","fill","Küp hacminden (64 = 4 × 4 × 4) kenar uzunluğu ve toplam yüzey alanını bulma",null],[1,"1 cm³'lük birim küplerden iki katmanlı bir cisim yapılmıştır: alt katmanda 4 sıra × 3 sütun vardır ve üst katman alt katmanın yalnızca sol yarısını 2 sıra × 3 sütun ile kaplamaktadır. Bu cismin hacmi ______ cm³'tür.","18",[],"Alt katmanda 4 × 3 = 12 küp, üst katmanda 2 × 3 = 6 küp vardır; toplam hacim = 18 cm³. | Puanlama ölçütü: Doğru cevap için tam puan.","fill","İki katmanlı bir 3 boyutlu cisimdeki birim küpleri sayma",null],[1,"Üç su şişesinin kapasiteleri şöyledir: P Şişesi (1 1/10 L), Q Şişesi (1.18 L) ve R Şişesi (4/5 L). Hangi şişenin kapasitesi 1 L'ye EN YAKINDIR? ______ Şişesi.","P",[],"1 L'den farkları: P 0.1 L farkla, Q 0.18 L farkla, R (0.8 L) 0.2 L farkla ayrılır; dolayısıyla 1 L'ye en yakın olan P Şişesidir. | Puanlama ölçütü: Doğru cevap için tam puan.","fill","1 L'ye en yakın kesirli ve ondalık kapasiteleri karşılaştırma",null],[2,"Dikdörtgenler prizması şeklindeki bir akvaryumun iç taban uzunluğu 15 cm ve genişliği 12 cm olup içinde 10 cm derinliğinde su vardır. Suya tamamen batmış 216 cm³ hacmindeki kristal bir küre çıkarıldıktan sonra akvaryumdaki su seviyesi ______ cm'ye DÜŞER.","8.8",[],"Su seviyesindeki düşüş = 216 ÷ (15 × 12) = 216 ÷ 180 = 1.2 cm;\nSoru hangi derinliğe DÜŞECEĞİNİ sormaktadır: 10 - 1.2 = 8.8 cm! | Puanlama ölçütü: 10'dan çıkarmadan kolayca '1.2 cm düşer' ile karıştırılır (0 puan)!","fill","Yer değiştirme yöntemi: 'kadar düşer' ile '... seviyesine düşer' arasındaki farkı ayırt edin!",null],[2,"İç uzunluğu 20 cm, genişliği 15 cm ve yüksekliği 12 cm olan bir akvaryumda 10 cm derinliğinde su vardır. Büyük bir demir blok akvaryuma tamamen batırıldıktan sonra 250 mL su taşar. Bu demir bloğun hacmi kaç cm³'tür?","850 cm³",[],"Suyun üstündeki boş alan yüksekliği = 12 - 10 = 2 cm, boş alanın hacmi = 20 × 15 × 2 = 600 cm³;\nDemir bloğun hacmi = dolan boş alan + taşan su = 600 + 250 = 850 (cm³)\nCevap: Bu demir bloğun hacmi 850 cm³'tür. | Puanlama ölçütü: Yalnızca taşan su olan 250 cm³ cevabını vermek 0 puan alır!","word","Taşmalı yer değiştirme: cisim hacmi = boş alan + taşan su!",null],[2,"Ahşap bir küpün 6 yüzünün her birinde 1 nokta vardır. Şimdi bu tür 3 küp bir sıra hâlinde yapıştırılarak bir dikdörtgenler prizması oluşturuluyor. Yeni cismin dış yüzeyinde kaç nokta görünür? ______ nokta.","14",[],"Başlangıçta 3 küpün 3 × 6 = 18 yüzü vardır; sıra hâlinde yapıştırılınca 2 × 2 = 4 yüzü kapatan 2 birleşim yeri oluşur; görünen noktalar = 18 - 4 = 14. | Puanlama ölçütü: 18 - 2 = 16 hesaplamak (her birleşim yeri 1 değil 2 yüzü kapatır) 0 puan alır.","fill","Küpleri yapıştırmak birleşim yeri başına yüzey sayısını 2 yüz azaltır",null],[2,"Dikdörtgenler prizması şeklindeki bir su tankının iç taban alanı 240 cm²'dir. Her biri 40 cm³ hacminde birkaç çelik bilye tanka atıldıktan sonra (hepsi taşma olmadan tamamen batmıştır) su seviyesi 1.5 cm yükselir. Tanka toplam ______ çelik bilye atılmıştır.","9",[],"Yer değiştiren su hacmi = 240 × 1.5 = 360 cm³; çelik bilye sayısı = 360 ÷ 40 = 9. | Puanlama ölçütü: Doğru cevap için tam puan.","fill","Suya batırılan cisim sayısını bulmak için su seviyesi yükselmesinden geriye gitme",null],[3,"ÜSTÜ AÇIK (kapaksız) dikdörtgenler prizması şeklinde bir ahşap kutu, 2 cm kalınlığındaki ahşap tahtalardan yapılmıştır. Dıştan ölçüldüğünde kutu 34 cm uzunluğunda, 24 cm genişliğinde ve 17 cm yüksekliğindedir. Bu üstü açık ahşap kutunun kapasitesi kaç mL'dir?","9000 mL",[],"İç boyutlar: iç uzunluk = 34 - 2 × 2 = 30 cm, iç genişlik = 24 - 2 × 2 = 20 cm;\nKutunun KAPAĞI OLMADIĞI için üstte tahta yoktur, bu yüzden iç yükseklik için kalınlığı yalnızca BİR KEZ çıkarın: 17 - 2 = 15 cm!\nKapasite = 30 × 20 × 15 = 9000 cm³ = 9000 mL.\nCevap: Bu üstü açık ahşap kutunun kapasitesi 9000 mL'dir. | Puanlama ölçütü: Yükseklikten kalınlığı iki kez çıkarmak (17 - 4 = 13 → 7800 mL) 0 puan alır!","word","Kritik sınav kırmızı çizgisi: üstü açık kalın kutu (U ve G için 2× kalınlık, Y için yalnızca 1× kalınlık çıkarın!)",null],[3,"Dikdörtgenler prizması şeklindeki bir karton kutunun iç boyutları uzunluk 17 cm, genişlik 13 cm ve yükseklik 10 cm'dir. Kutunun içine kenarı 3 cm olan ahşap küpler yerleştirilecektir (küpler kesilemez). İçine en fazla ______ ahşap küp yerleştirilebilir.","60",[],"Her boyut boyunca ayrı ayrı aşağı yuvarlanmalıdır:\nUzunluk boyunca: 17 ÷ 3 = 5 küp (2 cm artar, bir tane daha sığmaz);\nGenişlik boyunca: 13 ÷ 3 = 4 küp (1 cm artar);\nYükseklik boyunca: 10 ÷ 3 = 3 küp (1 cm artar);\nMaksimum sayı = 5 × 4 × 3 = 60 küp! | Puanlama ölçütü: Büyük hacmi küçük hacme bölmek (17 × 13 × 10) ÷ 27 ≈ 81 küp 0 puan alır!","fill","Kritik sınav kırmızı çizgisi: küp yerleştirme işleminde boyut başına aşağı yuvarlama yapılmalıdır, asla hacimleri bölmeyin!",null]],"MATH-P6-10-SPEED":[[1,"Aşağıdakileri tamamlayınız: (a) Süre = 2 h, hız = 17 km/h → mesafe = ______ km; (b) Mesafe = 96 km, hız = 32 km/h → süre = ______ h; (c) Mesafe = 18 m, süre = 4.5 s → hız = ______ m/s.","(a) 34; (b) 3; (c) 4",[],"(a) 17 × 2 = 34 km; (b) 96 ÷ 32 = 3 h; (c) 18 ÷ 4.5 = 4 m/s. | Puanlama ölçütü: Her boşluk 1 puan.","fill","Temel hız-mesafe-zaman formülü (Mesafe = Hız × Zaman)",null],[1,"Aşağıdaki birimlerden hangisi otoyolda giden bir kamyonun hızını ifade etmek için en uygundur?","km/h",["m/s","h/km","km/s"],"Araç hızları kilometre/saat (km/h) ile ifade edilir; koşu veya yüzme genellikle metre/saniye (m/s) kullanır. | Puanlama ölçütü: km/h seçeneği için tam puan.","mc","Araçlar için yaygın hız birimleri bilgisi",null],[1,"Hei Ching 50 m kelebek yüzme yarışını 40 saniyede tamamladı. m/s cinsinden ortalama hızı neydi?","1.25 m/s",["0.8 m/s","1.5 m/s","2 m/s"],"Hız = Mesafe ÷ Zaman = 50 ÷ 40 = 1.25 m/s. | Puanlama ölçütü: 1.25 m/s seçeneği için tam puan; 0.8 çeldiricisi 40 ÷ 50 işleminden (ters formül!) gelir.","mc","Ortalama hız (50 m ÷ 40 s = 1.25 m/s)",null],[1,"Zaman birimlerini dönüştürünüz: (a) 0.6 saat = ______ dakika; (b) 190 dakika = ______ saat (cevabınızı en sade hâliyle tam sayılı kesir olarak veriniz); (c) 672 dakika = ______ saat (cevabınızı ondalık olarak veriniz).","(a) 36; (b) 3 1/6; (c) 11.2",[],"(a) 0.6 × 60 = 36 dakika; (b) 190 ÷ 60 = 3 10/60 = 3 1/6 saat; (c) 672 ÷ 60 = 11.2 saat. | Puanlama ölçütü: (a)'da 100 tabanı kullanarak 60 dk veya 6 dk yazmak 0 puan alır.","fill","Ondalık ve kesirli saatleri dakikaya çevirme (100 tabanı değil, 60 tabanı!)",null],[1,"Küçük erkek kardeş bugün ödevini yapmak için 8/15 saat harcadı ve öğleden sonra `5:15`'te bitirdi. Ödevini yapmaya ne zaman başlamıştır?","öğleden sonra 4:43",["öğleden sonra 5:47","öğleden sonra 4:45","öğleden sonra 4:37"],"8/15 saat = (8/15) × 60 = 32 dakika; öğleden sonra 5:15 eksi 32 dakika = öğleden sonra 4:43. | Puanlama ölçütü: öğleden sonra 4:43 seçeneği için tam puan.","mc","Kesirli saati dakikaya çevirip başlangıç saatini bulmak için geriye gitme",null],[1,"Bay Chan evden okula toplam 13 km 200 m mesafeyi ortalama 44 km/h hızla arabayla gitmektedir. Tüm yolculuk kaç saat sürer?","0.3 saat (veya 3/10 saat / 18 dakika)",[],"13 km 200 m = 13.2 km.\nAlınan süre: 13.2 ÷ 44 = 0.3 (saat)\nCevap: Tüm yolculuk 0.3 saat sürer. | Puanlama ölçütü: 13.2 km'ye dönüştürmemek (ör. 13.02 veya 13200 ÷ 44 kullanmak) 0 puan alır.","word","Süreyi bulmadan önce bileşik mesafeyi (13 km 200 m) ondalık km'ye çevirme",null],[1,"Sum Yuet müzeden spor merkezi üzerinden parka bisiklet sürmektedir (müzeden spor merkezine: 1.4 km; spor merkezinden parka: 2.6 km; ayrıca park ile müze arasında 2.7 km'lik doğrudan bir yol da vardır). Tüm gezi için ortalama hızı 16 km/h'dir. Bu bisiklet gezisi kaç saat sürer?","0.25 saat (veya 1/4 saat)",[],"2.7 km o yoldan gitmediği için gereksiz bilgidir; gerçek mesafe = 1.4 + 2.6 = 4 km.\nAlınan süre: (1.4 + 2.6) ÷ 16 = 4 ÷ 16 = 0.25 (saat)\nCevap: Toplam 0.25 saat sürer. | Puanlama ölçütü: Kullanılmayan 2.7 km'lik yolu eklemek 0 puan alır.","word","Gereksiz rota çeldiricisi: yalnızca gidilen gerçek rotayı sayın",null],[1,"Bir salyangoz bir saksının kenarı boyunca 0.1 m/s hızla 7.1 m sürünmektedir. Toplam ______ saniye sürünür.","71",[],"Süre = 7.1 ÷ 0.1 = 71 saniye. | Puanlama ölçütü: Doğru cevap için tam puan.","fill","Süreyi bulmak için ondalık mesafeyi 0.1 m/s'ye bölme",null],[1,"Dört öğrencinin bir model araba montajını tamamlama süreleri şöyledir: Ho Ching 1 saat, Wing Hei 98 dakika, Ngo Ka 1 1/2 saat ve Miu Yan 56 dakika. Hangi öğrenci en uzun süreyi almıştır?","Wing Hei",["Ho Ching","Ngo Ka","Miu Yan"],"Hepsini dakikaya çevirin: Ho Ching 60 dk, Wing Hei 98 dk, Ngo Ka 90 dk, Miu Yan 56 dk; dolayısıyla en uzun süreyi Wing Hei almıştır. | Puanlama ölçütü: Wing Hei seçeneği için tam puan.","mc","Saat ve dakika karışımı olarak verilen süreleri karşılaştırma",null],[2,"Yuen Pan ve Chi Wang sırasıyla 12 km/h ve 8.5 km/h ortalama hızlarla birlikte bir uzun mesafe yarışına katılıyorlar. Yuen Pan yarışı 2 saatte birinci bitiriyor. O anda Chi Wang bitiş çizgisine kaç km uzaktadır?","7 km",["3.5 km","17 km","24 km"],"Toplam yarış mesafesi = 12 × 2 = 24 km; 2 saat sonra Chi Wang 8.5 × 2 = 17 km koşmuştur; bitiş çizgisine kalan mesafe = 24 - 17 = 7 km (veya (12 - 8.5) × 2 = 7 km). | Puanlama ölçütü: 7 km seçeneği için tam puan; 17 km kalan mesafe değil, zaten koşulan mesafedir!","mc","Aynı yarışta iki koşucu: hızlı olan bitirdiğinde yavaş olanın kalan mesafesi",null],[2,"Bay Chan'ın ev ile park arasındaki yolculuk grafiğini inceleyiniz: 09:00'da evden (0 km) ayrılır → 09:30'da 6 km'ye ulaşır → 09:30'dan 09:45'e kadar 6 km'de kalır → 10:15'te parka (12 km) varır → 10:45'te parktan ayrılır → 11:45'te eve (0 km) geri döner.\n(a) Bay Chan parka giderken yolda ______ dakika durmuştur;\n(b) Bay Chan'ın evden parka ortalama hızı (duruş dâhil) ______ km/h idi;\n(c) Bay Chan'ın parktan eve dönüşteki ortalama hızı ______ km/h idi.","(a) 15; (b) 9.6; (c) 12",[],"(a) 09:30'dan 09:45'e kadar 15 dakikalık bir duruş vardır;\n(b) Evden parka toplam mesafe = 12 km, 09:00'dan 10:15'e toplam süre = 1.25 saat, ortalama hız = 12 ÷ 1.25 = 9.6 km/h (HK müfredatı ortalama hız için dinlenme süresinin toplam süreye dâhil edilmesini gerektirir!);\n(c) Dönüş mesafesi = 12 km, 10:45'ten 11:45'e süre = 1 saat, hız = 12 ÷ 1 = 12 km/h. | Puanlama ölçütü: (b)'de dinlenme süresini çıkarıp 1 saate bölerek 12 km/h bulmak 0 puan alır!","fill","Yolculuk grafiği: yatay parça dinlenme demektir; ortalama hız dinlenme süresini MUTLAKA içermelidir!",{"kind":"travel_graph","title":"Bay Chan'ın Yolculuk Grafiği (Ev ve Park)","points":[["09:00",0],["09:30",6],["09:45",6],["10:15",12],["10:45",12],["11:45",0]]}],[2,"Bir çita 25 m/s hızla koşmakta ve bir binek otomobil 80 km/h hızla gitmektedir. Hangisi daha hızlıdır? (Çita / Binek otomobil) ______ ve saatte aldıkları mesafe arasındaki fark ______ km'dir.","Çita, 10",[],"25 m/s'yi km/h'ye çevirin: saniyede 25 m, 1 saatte (3600 saniyede) 25 × 3600 = 90 000 m = 90 km/h koştuğu anlamına gelir; 90 > 80 olduğundan çita saatte 90 - 80 = 10 km daha hızlıdır. | Puanlama ölçütü: Her boşluk 1 puan; hızlı dönüşüm katsayısı × 3.6'dır (25 × 3.6 = 90 km/h).","fill","Hızları karşılaştırmak için m/s ile km/h arasında birim dönüşümü",null],[2,"Evden Tsing Yi'ye olan mesafe 36 km'dir. Bay Luk hiç durmadan ortalama 50 km/h hızla sürerse, 40 dakika içinde Tsing Yi'ye varabilir mi? Nedenini açıklayınız.","Hayır, çünkü 40 dakikada (2/3 saat) en fazla 50 × 2/3 = 33 1/3 km yol alabilir ki bu 36 km'den azdır (veya 36 ÷ 50 = 0.72 saat = 43.2 dakika > 40 dakika gerekir)",[],"40 dakika = 40/60 = 2/3 saat; maksimum mesafe = 50 × 2/3 = 33 1/3 km < 36 km, dolayısıyla varamaz. | Puanlama ölçütü: Tam puan için sonuç ve matematiksel gerekçe tutarlı olmalıdır.","fill","Açık uçlu açıklama sorusu: '40 dakika içinde varabilir mi? Neden?'",null],[3,"Bir bisikletli A Kasabasından 24 km uzaklıktaki B Kasabasına gitmektedir. Gidişteki yokuş yukarı hızı 12 km/h ve dönüşteki yokuş aşağı hızı 24 km/h'dir. TÜM gidiş-dönüş yolculuğu için km/h cinsinden ortalama hızı nedir?","16 km/h",[],"Gidiş süresi = 24 ÷ 12 = 2 (saat); dönüş süresi = 24 ÷ 24 = 1 (saat);\nToplam gidiş-dönüş mesafesi = 24 × 2 = 48 (km), toplam süre = 2 + 1 = 3 (saat);\nTüm yolculuk için ortalama hız = 48 ÷ 3 = 16 (km/h)!\nCevap: Tüm gidiş-dönüş yolculuğu için ortalama hızı 16 km/h'dir. | Puanlama ölçütü: En ünlü HK sınav tuzağı: (12 + 24) ÷ 2 = 18 km/h ortalaması almak 0 puan alır!","word","Büyük sınav tuzağı: gidiş-dönüş ortalama hızı, iki hızın aritmetik ortalaması DEĞİLDİR!",null],[3,"A Kasabası ile B Kasabası arası 150 km'dir. Sabah 9:00'da A Kasabasından bir kamyon (hızı 55 km/h) ve aynı anda B Kasabasından bir binek otomobil (hızı 70 km/h) birbirlerine doğru yola çıkar. Sabah ______:______'da karşılaşırlar.","10:12",[],"Birleşik hız = 55 + 70 = 125 km/h; karşılaşma süresi = 150 ÷ 125 = 1.2 saat = 1 saat 12 dakika; sabah 9:00 + 1 saat 12 dakika = sabah 10:12. | Puanlama ölçütü: Tüm kısımlar doğru olmalıdır; 0.2 saat = 12 dakikadır (asla 20 dakika yazmayın!).","fill","Birbirlerine doğru giderken karşılaşma problemi (toplam mesafe ÷ hızlar toplamı)",null],[1,"Wai Hung okula sabah 7:55'te geldi ve öğleden sonra 3:30'da okuldan ayrıldı. Okulda toplam ______ saat ______ dakika kaldı. (Tüm boşluklar doğru olmalıdır)","7, 35",[],"Öğleden sonra 3:30 = 15:30; 15:30 - 07:55 = 7 saat 35 dakika. | Puanlama ölçütü: Puan için tüm boşluklar doğru olmalıdır.","fill","Sabahtan öğleden sonraya okulda geçen süreyi hesaplama",null],[2,"Anne cep telefonunu akşam 8:27'de şarj etmeye başladı. Aynı gün akşam 11:03'te telefonu kontrol ettiğinde ZATEN tamamen şarj olduğunu gördü. Aşağıdakilerden hangisi telefonu şarj etmek için gereken gerçek süre OLABİLİR?","2 saat 31 dakika",["2 saat 42 dakika","3 saat 06 dakika","3 saat 24 dakika"],"Akşam 8:27'den akşam 11:03'e kadar 2 saat 36 dakika vardır; kontrol edildiğinde zaten tamamen şarj olduğu için gerçek şarj süresi ≤ 2 saat 36 dakika olmalıdır, dolayısıyla yalnızca 2 saat 31 dakika mümkündür! | Puanlama ölçütü: 2 saat 31 dakika seçeneği için tam puan; zekice HK gerçek hayat zaman akıl yürütme sorusu!","mc","Mantıksal zaman akıl yürütmesi: gerçek şarj süresi geçen süreden küçük veya ona eşit olmalıdır",null]],"MATH-P6-05-EQUATION2":[[1,"Denklemi çözünüz: 5r - 10.2 = 3.3, r = ______.","2.7",[],"5r = 3.3 + 10.2 = 13.5; r = 13.5 ÷ 5 = 2.7. | Puanlama ölçütü: Doğru cevap için tam puan.","fill","Ondalıklı iki adımlı denklem",null],[1,"Denklemi çözünüz: p / 5 - 8.1 = 1.4, p = ______.","47.5",[],"p / 5 = 1.4 + 8.1 = 9.5; p = 9.5 × 5 = 47.5. | Puanlama ölçütü: Doğru cevap için tam puan.","fill","Bölme içeren ondalıklı denklem",null],[1,"Aşağıdaki denklemleri çözünüz: (a) M × 15% = 6, M = ______; (b) k × 120% + 6 = 66, k = ______.","(a) 40; (b) 50",[],"(a) M = 6 ÷ 0.15 = 40; (b) 1.2k = 60, k = 60 ÷ 1.2 = 50. | Puanlama ölçütü: Her boşluk 1 puan.","fill","Yüzdeli bir adımlı ve iki adımlı denklemler",null],[1,"Denklemi çözünüz: (B - 100) × 70% = 350, B = ______.","600",[],"B - 100 = 350 ÷ 0.7 = 500; B = 500 + 100 = 600. | Puanlama ölçütü: Doğru cevap için tam puan.","fill","Parantezli yüzdeli denklem",null],[1,"Denklemi çözünüz: (57 - T) / 3 = 9, T = ______.","30",[],"57 - T = 9 × 3 = 27; T = 57 - 27 = 30. | Puanlama ölçütü: Yaygın işaret hatası 57 + 27 = 84 sonucunu verir (0 puan).","fill","Bilinmeyenin çıkan olduğu kesirli denklem",null],[1,"Denklemi çözünüz: 7(w + 14.5) / 5 = 28, w = ______.","5.5",[],"7(w + 14.5) = 28 × 5 = 140; w + 14.5 = 140 ÷ 7 = 20; w = 20 - 14.5 = 5.5. | Puanlama ölçütü: Doğru cevap için tam puan.","fill","Ondalık sabitli parantezli kesirli denklem",null],[1,"Denklemi çözünüz: 3w - 24/25 = 45, w = ?","15.32",["15.33","15.34","16.57"],"24/25 = 0.96; 3w = 45 + 0.96 = 45.96; w = 45.96 ÷ 3 = 15.32. | Puanlama ölçütü: 15.32 seçeneği için tam puan.","mc","Kesrin ondalığa çevrilerek çözüldüğü denklem (24/25 = 0.96)",null],[1,"Bir çorap paketi 3 çift çorap içerir ve başlangıçta paketi $30'dır. İndirimden sonra her paket $k'ya satılarak çift başına ortalama fiyat $6 olur. Aşağıdaki denklemlerden hangisi her çorap paketinin indirimli satış fiyatı k'yı bulmak için kullanılabilir?","k / 3 = 6",["30 - k = 6","3k = 6","6k = 30"],"Orijinal fiyat olan $30 dikkat dağıtıcı veridir; 3 çiftlik her indirimli paket $k'ya mal olduğuna göre çift başına ortalama fiyat k / 3 = 6 olur. | Puanlama ölçütü: k / 3 = 6 seçeneği için tam puan.","mc","Gereksiz orijinal fiyatı göz ardı ederek doğru denklemi seçme",null],[1,"Her defter $23.5 ve her kurşun kalem $4.5'dır. Siu Chun 1 defter ve birkaç kurşun kalem alarak toplam $50.5 ödedi. Siu Chun kaç kurşun kalem almıştır? (Denklem kurarak çözülmelidir)","6 kurşun kalem",[],"Siu Chun'un aldığı kurşun kalem sayısına y diyelim.\n23.5 + 4.5y = 50.5\n4.5y = 27\ny = 6\nCevap: Siu Chun 6 kurşun kalem almıştır. | Puanlama ölçütü: Bir bilinmeyen tanımlanmalı ve denklem kurulmalıdır; aritmetik yöntem 0 puan alır.","word","Denklemle problem çözme: 1 defter ve birkaç kurşun kalem",null],[1,"Bir sinemada erkek seyircilerin sayısı, kadın seyircilerin sayısının %125'idir. 120 erkek seyirci olduğu bilindiğine göre sinemada kaç kadın seyirci vardır? (Denklem kurarak çözülmelidir)","96 kişi",[],"Sinemadaki kadın seyirci sayısına x diyelim.\n125% x = 120\n1.25x = 120\nx = 96\nCevap: Sinemada 96 kadın seyirci vardır. | Puanlama ölçütü: Bir bilinmeyen tanımlanmalı ve denklem kurulmalıdır; yanlışlıkla 120 × 125% = 150 hesaplamak 0 puan alır.","word","Ters yüzde denklemi: erkek seyirci sayısı kadın seyircinin %125'idir",null],[2,"Eğer 2(R + 8) / 5 = 8 ise '1.5R'nin değeri nedir?","18",["12","32","48"],"Önce R'yi çözün: 2(R + 8) = 40 → R + 8 = 20 → R = 12;\nSoru 1.5R = 1.5 × 12 = 18 değerini sormaktadır! | Puanlama ölçütü: 18 seçeneği için tam puan; birçok öğrenci R = 12'yi bulduktan sonra durup 12'yi seçer!","mc","R'yi çözün ve ardından 1.5R'yi bulmak için yerine koyun (iki adımlı tuzak!)",null],[2,"Küçük kız kardeşin başlangıçta Y adet şekeri vardı. Bunların 2/3'ünü küçük erkek kardeşine verdi ve sonra kalan şekerlerden 3 tanesini yedi. Kalan şeker sayısını en sade cebirsel biçimde ifade ediniz: ______ şeker.","Y / 3 - 3 (veya 1/3 Y - 3)",[],"2/3'ünü verdikten sonra 1 - 2/3 = 1/3'ü, yani Y/3 şeker kalır; 3 tane daha yedikten sonra Y/3 - 3 şeker kalır. | Puanlama ölçütü: Kalan yerine verilen miktarı kullanarak 2Y/3 - 3 yazmak 0 puan alır!","fill","Kesirli kalanlı iki adımlı cebirsel ifade (2/3'ü verilince 1/3'ü kalır!)",null],[2,"Bir yamuğun üst tabanı 5 cm, alt tabanı üst tabanının 1.5 katı ve alanı 37.5 cm²'dir. Bu yamuğun yüksekliği kaç cm'dir? (Denklem kurarak çözülmelidir)","6 cm",[],"Alt taban = 5 × 1.5 = 7.5 cm; yamuğun yüksekliğine h cm diyelim.\n(5 + 7.5) × h ÷ 2 = 37.5\n12.5h = 75\nh = 6\nCevap: Bu yamuğun yüksekliği 6 cm'dir. | Puanlama ölçütü: Denklem kullanarak çözülmelidir; 2 ile çarpmayı unutursanız puan kırılır.","word","Denklemle geometri: alt taban üst tabanın 1.5 katı iken yamuğun yüksekliğini bulma",null],[2,"Siu Ming'in $P'si vardır. Parayı eşit olarak üç parçaya böler, bir parçasını küçük erkek kardeşine verir, iki parçasını kendisine ayırır ve kendi payından meyve almak için $50 harcar. Siu Ming'in kalan parasını hangi cebirsel ifade gösterir?","2P/3 - 50",["3P/2 - 50","P/3 - 50","(2P - 50)/3"],"P'nin 2/3'ünü yani $2P/3'ü kendine ayırır ve ardından $50 çıkararak 2P/3 - 50 elde eder. | Puanlama ölçütü: 2P/3 - 50 seçeneği için tam puan.","mc","Parçalara bölme ve harcama için cebirsel ifade (2P/3 - 50)",null],[3,"67 = 7.7 + (★ / 11) ÷ (5 / 11) olduğuna göre ★'ın değeri nedir?","296.5",["373.5","343.5","303"],"Önce (★/11) ÷ (5/11) = ★/5 şeklinde sadeleştirin;\n★/5 = 67 - 7.7 = 59.3;\n★ = 59.3 × 5 = 296.5! | Puanlama ölçütü: 296.5 seçeneği için tam puan; 11 paydasını sadeleştirmek kilit adımdır.","mc","Bilinmeyen sembolü bulmak için ondalıklı ve kesirli bölme içeren karma denklem",null],[3,"Bir oyuncak dükkânının bu yılki geliri geçen yıla göre %25 arttı. Bu yılki geliri $150 000'dır. Geçen yılki geliri ne kadardı? (Denklem kurarak çözülmelidir)","$120 000",[],"Geçen yılki gelire $x diyelim.\nx × (1 + 25%) = 150 000\n1.25x = 150 000\nx = 120 000\nCevap: Geçen yılki geliri $120 000 idi. | Puanlama ölçütü: Yanlışlıkla 150 000 × (1 - 25%) = $112 500 hesaplamak 0 puan alır!","word","Benzer terimleri birleştirerek denklemle ters yüzde artışı (x + 25%x = 1.25x)",null],[1,"Denklemi çözünüz: 1.8E + 1.2 = 10.2, E = ______.","5",[],"1.8E = 10.2 - 1.2 = 9; E = 9 ÷ 1.8 = 5. Sağlama: 1.8 × 5 + 1.2 = 9 + 1.2 = 10.2. | Puanlama ölçütü: Doğru cevap için tam puan.","fill","İki adımlı ondalıklı denklemi çözme ve sağlama yapma",null]],"MATH-P6-15-AVERAGE":[[1,"(a) 33, 34, 35, 36 ve 37'nin ortalamasını bulunuz: ______; (b) 24, 26, 28 ve 30'un ortalamasını bulunuz: ______.","(a) 35; (b) 27",[],"Bir aritmetik dizinin ortalaması (ilk + son) ÷ 2'ye eşittir: (a) (33 + 37) ÷ 2 = 35; (b) (24 + 30) ÷ 2 = 27. | Puanlama ölçütü: Her boşluk 1 puan.","fill","Eşit aralıklı sayıların hızlı ortalaması (ortadaki değer ortalamadır)",null],[2,"(a) 11, 17, 12, 0, 14 ve 6'nın ortalamasını bulunuz: ______; (b) 86, 90, 0 ve 76'nın ortalamasını bulunuz: ______.","(a) 10; (b) 63",[],"(a) 6 sayı vardır (0 MUTLAKA sayılmalıdır!): (11 + 17 + 12 + 0 + 14 + 6) ÷ 6 = 60 ÷ 6 = 10;\n(b) 4 sayı vardır: (86 + 90 + 0 + 76) ÷ 4 = 252 ÷ 4 = 63. | Puanlama ölçütü: 0'ı sayımdan çıkarmak (5'e veya 3'e bölmek) 0 puan alır!","fill","HK sınavı ortalama kırmızı çizgisi: '0' sayıma (paydaya) MUTLAKA dâhil edilmelidir!",null],[1,"Aşağıdaki altı sayının ortalamasını bulunuz: 22, 0, 5.5, 5.5, 9, 9. Ortalama ______'dır.","8.5",[],"Toplam = 22 + 0 + 5.5 + 5.5 + 9 + 9 = 51; ortalama = 51 ÷ 6 = 8.5. | Puanlama ölçütü: 0'ı görmezden gelip 5'e bölmek 10.2 verir (0 puan).","fill","Paydada 0 dâhil ondalıkların ortalaması",null],[1,"Siu Ling'in beş İngilizce dikte sınavındaki ortalama puanı 89 puandır. İlk dört dikte sınavındaki puanları 82, 95, 92 ve 86'dır. Beşinci dikte sınavında kaç puan almıştır?","90 puan",[],"Beşinci dikte puanı: 89 × 5 - (82 + 95 + 92 + 86) = 445 - 355 = 90 (puan)\nCevap: Beşinci dikte sınavında 90 puan almıştır. | Puanlama ölçütü: Tam yatay işlem, adımlar ve sonuç cümlesi gereklidir.","word","Beş puanın ortalaması ve ilk dört puan verildiğinde beşinci puanı bulma",null],[1,"Bir toplulukta 3765 yaşlı sakin vardır ve ortalama yaşları 65 yaştır. Bir yıl sonra 3765 sakinin tamamının hâlâ toplulukta yaşadığı varsayılırsa ortalama yaşları nasıl değişecektir?","1 yıl artar",["Değişmez","1 yıl azalır","Hesaplanamaz"],"Herkes 1 yaş büyüdüğü için her veri değerine 1 eklemek toplam sayı 3765'ten bağımsız olarak ortalamayı 1 yıl artırır (66 yaşa çıkar). | Puanlama ölçütü: 1 yıl artar seçeneği için tam puan.","mc","Ortalamanın öteleme özelliği (tüm değerlere 1 eklemek ortalamaya 1 ekler)",null],[2,"Altı öğrencinin boy ortalaması 170 cm'dir. Bunlardan beşinin boyları 150 cm, 165 cm, 165 cm, 175 cm ve 175 cm'dir. Bu altı öğrenci arasındaki en uzun ile en kısa öğrencinin boy farkı kaç cm'dir?","40 cm",[],"6. öğrencinin boyu = 170 × 6 - (150 + 165 + 165 + 175 + 175) = 1020 - 830 = 190 (cm) (en uzunu!)\nEn uzun ile en kısa arasındaki fark: 190 - 150 = 40 (cm)\nCevap: En uzun ile en kısa öğrenci arasındaki boy farkı 40 cm'dir. | Puanlama ölçütü: 6. öğrencinin boyunu (190 cm) bulduktan sonra en kısayı (150 cm) çıkarmayı unutmayın!","word","6. öğrencinin boyunu bulup ardından açıklığı (en uzun eksi en kısa) hesaplama",null],[2,"9 sayının ortalaması 1.5'tir. Sayıların üçü 2, diğer dördü 1.2 ve biri 0'dır. Kalan son sayı ______'dır.","2.7",[],"9 sayının tamamının toplamı = 1.5 × 9 = 13.5; bilinen 8 sayının toplamı = 2 × 3 + 1.2 × 4 + 0 = 6 + 4.8 = 10.8; kalan sayı = 13.5 - 10.8 = 2.7. | Puanlama ölçütü: Doğru cevap için tam puan.","fill","Son sayıyı bulmak için 9 sayının toplamından gruplanmış 8 sayının (0 dâhil) toplamını çıkarma",null],[2,"Abinin pazartesiden cumaya günlük ortalama harcaması $85'dır. Pazartesi $55, çarşamba $79 ve cuma $205 harcamış; perşembe günkü harcaması ise salı gününden $12 daha fazla olmuştur.\n(a) Salı günkü harcaması $______ idi; (b) Perşembe günkü harcaması $______ idi.","(a) 37; (b) 49",[],"5 günlük toplam harcama = 85 × 5 = $425; Salı + Perşembe = 425 - (55 + 79 + 205) = $86;\nToplam-ve-fark yöntemi: Salı = (86 - 12) ÷ 2 = $37; Perşembe = 37 + 12 = $49. | Puanlama ölçütü: Her boşluk 1 puan.","fill","Her iki günü bulmak için 5 günlük ortalamayı ve toplam-fark koşulunu (Perşembe, Salı'dan $12 fazla) kullanma",null],[2,"Altı arkadaşın cep harçlıkları şöyledir: Siu Ming $35, Siu Mei $50, Siu Keung $43, Tai Keung $27, Ah Wai $38 ve Siu Wah (bilinmiyor). Altı arkadaşın ortalama cep harçlığı $43'dan FAZLA ve $50'dan AZ ise Siu Wah'ın ne kadar cep harçlığı olabilir?","$79",["$52","$115","$150"],"Bilinen 5 arkadaşın toplamı = 35 + 50 + 43 + 27 + 38 = $193;\n6'sının toplamı 43 × 6 = $258 ile 50 × 6 = $300 arasında olmalıdır;\nSiu Wah'ın parası 258 - 193 = $65 ile 300 - 193 = $107 arasında olmalıdır, bu yüzden yalnızca $79 uyar! | Puanlama ölçütü: $79 seçeneği için tam puan.","mc","Olası 6. değeri bulmak için bir ortalama aralığından ($43 ile $50 arası) geriye gitme",null],[1,"Yedi öğrencinin sınav puanları şöyledir: 50, 63, 72, 41, 59, 0 ve 33. Bu yedi öğrencinin ortalama puanını bulunuz (cevabınızı en sade hâliyle tam sayılı kesir olarak veriniz): ______ puan.","45 3/7",[],"Toplam puan = 50 + 63 + 72 + 41 + 59 + 0 + 33 = 318; 7'ye bölün (0 puan mutlaka sayılmalıdır!): 318 ÷ 7 = 45 3/7 puan. | Puanlama ölçütü: 0'ı atlayıp 6'ya bölerek 53 puan bulmak 0 puan alır!","fill","En sade tam sayılı kesir olarak ifade edilen tam bölünmeyen ondalık ortalama (0 dâhil)",null],[3,"Bir koroda 42 üye vardır ve genel yaş ortalamaları 12.4 yaştır. Yaş ortalamaları 12 yaş olan 30 erkek olduğu bilindiğine göre kızların yaş ortalaması kaçtır?","13.4 yaş",[],"Tüm üyelerin yaş toplamı = 12.4 × 42 = 520.8 (yaş);\nErkeklerin yaş toplamı = 12 × 30 = 360 (yaş);\nKız sayısı = 42 - 30 = 12;\nKızların yaş ortalaması = (520.8 - 360) ÷ 12 = 160.8 ÷ 12 = 13.4 (yaş)\nCevap: Kızların yaş ortalaması 13.4 yaştır. | Puanlama ölçütü: Asla 12.4 × 2 - 12 = 12.8 hesaplamayın (eşit olmayan grup büyüklüklerini göz ardı etmek), 0 puan!","word","İleri düzey ağırlıklı ortalama: birleşik ortalama ve erkeklerin ortalamasından kızların yaş ortalamasını bulma",null],[3,"Babanın Ocak'tan Haziran'a kadar olan aylık geliri şöyledir: $30 050, $21 670, $22 690, $15 730, $30 000 ve $42 000. Yılın ilk yarısındaki aylık ortalama geliri $30 000'a çıkarmak için (diğer beş ayı değiştirmeden) Nisan ayının geliri $______ olarak değiştirilmelidir.","33 590",[],"Hedeflenen 6 aylık toplam gelir = 30 000 × 6 = $180 000; diğer beş ayın toplamı = 30050 + 21670 + 22690 + 30000 + 42000 = $146 410;\nNisan ayının geliri 180 000 - 146 410 = $33 590 olarak değiştirilmelidir. | Puanlama ölçütü: 'ne kadar artırılmalıdır' ($17 860 artış olurdu) yerine 'ne olarak değiştirilmelidir' diye sorduğuna dikkat edin.","fill","Tek bir ayın gelirini ayarlamak için hedef ortalamadan ($30 000) geriye gitme",null],[2,"Bir fırın yarım düzine yumurtalı tartı $25.20'dan, her bir meyveli tartı ise $12.80'dan satmaktadır.\n(a) Ortalama olarak her yumurtalı tart, her meyveli tarttan $______ daha ucuzdur;\n(b) Bugün meyveli tartlarda '3 Alana 1 Bedava' kampanyası vardır. Anne 8 meyveli tart istemekte ve $100 ödemektedir. $______ para üstü almalıdır.","(a) 8.6; (b) 23.2",[],"(a) Yarım düzine = 6 tart, dolayısıyla her yumurtalı tart 25.2 ÷ 6 = $4.2 tutar; 12.8 - 4.2 = $8.6 daha ucuzdur.\n(b) '3 Alana 1 Bedava' (set başına 4 tart, 3 tanesinin parasını öde), dolayısıyla 8 tart için 2 set gerekir ve 6 tart ödenir: 12.8 × 6 = $76.8; para üstü = 100 - 76.8 = $23.2. | Puanlama ölçütü: Her boşluk 1 puan.","fill","Yarım düzineden birim fiyat + '3 Alana 1 Bedava' para üstü hesaplaması",null]],"MATH-P6-17-PIECHART":[[1,"'Sınıftaki 120 Öğrencinin En Sevdiği Pano Arka Plan Rengi'ni gösteren daire grafiğine göre: Kırmızı %30, Mavi %25, Sarı %20, Yeşil %20, Diğer %5.\n(a) ______ öğrenci Kırmızı'yı seçmiştir;\n(b) Mavi'yi seçenler Diğer'i seçenlerden ______ öğrenci daha fazladır.","(a) 36; (b) 24",[],"(a) 120 × 30% = 36 öğrenci; (b) 120 × (25% - 5%) = 120 × 20% = 24 öğrenci. | Puanlama ölçütü: Her boşluk 1 puan.","fill","Daire grafiği yüzdelerini toplam öğrenci sayısıyla çarpma",{"kind":"pie_chart","title":"En Sevilen Pano Arka Plan Rengi (120 Öğrenci)","total":120,"slices":[{"label":"Kırmızı","pct":30},{"label":"Mavi","pct":25},{"label":"Sarı","pct":20},{"label":"Yeşil","pct":20},{"label":"Diğer","pct":5}]}],[2,"'180 Öğrencinin Okula Ulaşım Şekilleri'ni gösteren (merkez açılarıyla işaretlenmiş) daire grafiğini inceleyiniz: Metro 144°, Otobüs 90°, Okul Servisi 72°, Yürüyerek 54°.\n(a) Metro ile giden öğrenciler tüm öğrencilerin yüzde ______ kadarını (______ %) oluşturur;\n(b) ______ öğrenci Okul Servisi ile gitmektedir.","(a) 40; (b) 36",[],"(a) (144° / 360°) × 100% = 40%; (b) 180 × (72° / 360°) = 180 × 1/5 = 36 öğrenci. | Puanlama ölçütü: Her boşluk 1 puan.","fill","Bir daire grafiğinin merkez açılarından (360°) yüzde ve sayı bulma",{"kind":"pie_chart_angles","title":"Öğrencilerin Okula Ulaşım Şekilleri","total":180,"slices":[{"label":"Metro","deg":144},{"label":"Otobüs","deg":90},{"label":"Okul Servisi","deg":72},{"label":"Yürüyerek","deg":54}]}]],"MATH-P6-16-LINEDESC":[[1,"'Tang Ailesinin Son 6 Aydaki Aylık Elektrik Tüketimi' kırık çizgi grafiğine göre (dikey eksen: 1 büyük birim = 50 birim, 5 küçük birime bölünmüştür): Oca 240, Şub 210, Mar 210, Nis 260, May 320, Haz 380 birim.\n(a) Dikey eksendeki her küçük birim ______ birimi temsil eder;\n(b) Elektrik tüketimi ______ ve ______ aylarında aynıydı;\n(c) Ardışık iki ay arasındaki en büyük artış ______ ayından ______ ayına olmuştur (______ birimlik bir artış).","(a) 10; (b) Şub, Mar; (c) Nis'ten May'a (veya May'dan Haz'a, ikisi de 60 birim)",[],"(a) 50 ÷ 5 = 10 birim; (b) Şub ve Mar aylarının ikisinde de 210 birim vardır (yatay doğru parçası); (c) Nis→May ve May→Haz dönemlerinin ikisi de 60 birim artmıştır (en büyük). | Puanlama ölçütü: (a) 1 puan; (b) ikisi de doğruysa 1 puan; (c) 60 birimle birlikte Nis'ten May'a veya May'dan Haz'a cevaplarından herhangi biri kabul edilir.","fill","Bir çizgi grafiğinde büyük/küçük ızgara birimlerini ve eğilimleri okuma",{"kind":"line_chart","title":"Tang Ailesinin Aylık Elektrik Tüketimi (birim)","majorStep":50,"minorStep":10,"items":[{"label":"Oca","value":240},{"label":"Şub","value":210},{"label":"Mar","value":210},{"label":"Nis","value":260},{"label":"May","value":320},{"label":"Haz","value":380}]}],[1,"'Restoranın Yılın İkinci Yarısındaki Tek Kullanımlık Yemek Çubuğu Kullanımı' kırık çizgi grafiğine göre (birim: bin çift): Tem 28, Ağu 32, Eyl 26, Eki 38, Kas 20, Ara 16.\n(a) Restoran yılın ikinci yarısında toplam ______ çift tek kullanımlık yemek çubuğu kullanmıştır;\n(b) Ekim ayının kullanımı, yılın ikinci yarısındaki toplam kullanımın ______ kesri kadardır (cevabınızı en sade hâliyle kesir olarak veriniz).","(a) 160 000; (b) 19/80",[],"(a) (28 + 32 + 26 + 38 + 20 + 16) × 1000 = 160 000 çift; (b) 38/160 = 19/80. | Puanlama ölçütü: (a)'da 'bin çift' ile çarpmayı unutup 160 yazmak 0 puan alır!","fill","Büyük ölçek birimli (bin çift) çizgi grafiği: genel toplam ve en sade kesir",{"kind":"line_chart","title":"Restoranın Tek Kullanımlık Yemek Çubuğu Kullanımı (bin çift)","majorStep":10,"minorStep":2,"items":[{"label":"Tem","value":28},{"label":"Ağu","value":32},{"label":"Eyl","value":26},{"label":"Eki","value":38},{"label":"Kas","value":20},{"label":"Ara","value":16}]}],[1,"Geçen yıl bir yayınevi çeşitli derslerde kitaplar yayımladı: Çince 8000 adet, İngilizce 6500 adet, Müzik 2000 adet, Bilgisayar 4500 adet.\n(a) Geçen yıl yayımlanan Müzik kitaplarının sayısı, Çince kitapların sayısının yüzde ______ kadarıydı (______ %);\n(b) Bu yılın ilk yarısında yayımlanan Matematik kitaplarının sayısı, geçen yılki İngilizce kitapların %40'ı kadardı; yani ______ adet idi.","(a) 25; (b) 2600",[],"(a) 2000 ÷ 8000 × 100% = 25%; (b) 6500 × 40% = 2600 adet. | Puanlama ölçütü: Her boşluk 1 puan.","fill","İstatistiksel grafik verilerinin yüzde hesaplamalarıyla birleştirilmesi",null],[1,"Geçen hafta bir güveç restoranı şu malzemeleri sattı: Et 944 tabak, Köfte 632 tabak, Sebze 698 tabak, Mantı 377 tabak. Önce her sayıyı en yakın YÜZLÜĞE yuvarlayınız: Sebze ≈ ______ tabak, Mantı ≈ ______ tabak.","700, 400",[],"698'in onlar basamağı 9'dur, bu yüzden 700'e yukarı yuvarlanır; 377'nin onlar basamağı 7'dir, bu yüzden 400'e yukarı yuvarlanır. | Puanlama ölçütü: Her boşluk 1 puan.","fill","İstatistiksel verileri en yakın yüzlüğe yuvarlama",null]],"MATH-P6-11-PROTRACTOR":[[1,"1 tam açı = ______ ° = ______ doğru açı = ______ dik açı.","360, 2, 4",[],"Tam açı = 360°, doğru açı = 180°, dik açı = 90°; 360 ÷ 180 = 2, 360 ÷ 90 = 4. | Puanlama ölçütü: Her boşluk 1 puan.","fill","Tam açı, doğru açı ve dik açı arasındaki ilişki",null],[1,"Aşağıdaki açı ölçülerinden hangisi bir REFLEKS AÇI (180° ile 360° arası)dır?","245°",["90°","175°","180°"],"Refleks açı 180°'den büyük ve 360°'den küçüktür (180° doğru açıdır; 175° geniş açıdır), dolayısıyla 245° bir refleks açıdır. | Puanlama ölçütü: 245° seçeneği için tam puan.","mc","Refleks açı tanımı (180° ile 360° arası)",null],[1,"Bir açıölçer kullanılarak iç geniş açı PQR 115° olarak ölçülmüştür. PQR REFLEKS AÇISININ ölçüsü nedir? ______ °.","245",[],"PQR refleks açısı = 360° - 115° = 245°. | Puanlama ölçütü: İç açı olan 115°'yi yazmak 0 puan alır.","fill","Bir refleks açıyı ölçmenin akıllı yolu: 360° eksi iç açı",{"kind":"reflex_angle_measure","innerDeg":115,"reflexDeg":245,"label":"PQR"}],[1,"Cheuk On güneydoğuya bakmaktadır. Soluna doğru 270° döndükten sonra ______ yönüne bakıyor olacaktır.","güneybatı",[],"Sola doğru (saat yönünün tersine) 270° dönmek, sağa doğru (saat yönünde) 90° dönmekle aynıdır; güneydoğudan saat yönünde 90° dönünce güneybatı elde edilir. | Puanlama ölçütü: Doğru cevap için tam puan.","fill","Sola (saat yönünün tersine) 270° dönmek sağa (saat yönünde) 90° dönmeye eşittir",null]],"MATH-P6-14-ROTSYM":[[1,"(a) Düzgün bir beşgenin ______ simetri ekseni vardır; (b) Düzgün bir altıgenin ______ simetri ekseni vardır; (c) Bir dairenin ______ simetri ekseni vardır.","(a) 5; (b) 6; (c) sonsuz sayıda",[],"Düzgün n kenarlı bir çokgenin n simetri ekseni vardır; bir dairenin merkezinden geçen her doğru simetri ekseni olduğundan dairenin sonsuz sayıda simetri ekseni vardır. | Puanlama ölçütü: Her boşluk 1 puan.","fill","Düzgün çokgenlerin ve dairelerin simetri ekseni sayısı",null],[2,"Bir dikdörtgenin içinde sol alt köşeden sağ üst köşeye doğru kıvrımlı bir çizgi çizilerek dikdörtgen sol üst bölge X ve sağ alt bölge Y olarak ikiye bölünür. Aşağıdaki ifadelerden hangisi doğrudur?","X ve Y aynı çevreye sahiptir",["X'in çevresi Y'nin çevresinden kısadır","X'in çevresi Y'nin çevresinden uzundur","Karşılaştırılamaz"],"X'in çevresi = 1 uzunluk + 1 genişlik + ortak eğri; Y'nin çevresi = 1 uzunluk + 1 genişlik + birebir aynı ortak eğri! Dolayısıyla X ve Y eşit çevrelere sahiptir (alanları farklı olsa bile). | Puanlama ölçütü: X ve Y aynı çevreye sahiptir seçeneği için tam puan; öğrenciler farklı alanlar yüzünden görsel olarak sıkça yanılır!","mc","Sol alttan sağ üste eğriyle bölünmüş dikdörtgen: X ve Y eşit çevrelere sahiptir!",{"kind":"rect_split_curve_perim","parts":["X","Y"]}]],"MATH-P6-13-CROSSSEC":[[1,"Altıgen prizmada ayrıt sayısı, köşe sayısının ______ katıdır (cevabınızı ondalık veya kesir olarak veriniz).","1.5 (veya 1 1/2)",[],"Bir altıgen prizmanın 18 ayrıtı ve 12 köşesi vardır; 18 ÷ 12 = 1.5 katı (herhangi bir n-gen prizma için 3n ÷ 2n = 1.5 kat!). | Puanlama ölçütü: Doğru cevap için tam puan.","fill","Bir altıgen prizmada ayrıt sayısının köşe sayısına oranı (18 ÷ 12 = 1.5 kat)",null],[1,"Tam olarak 10 yüzü, 18 ayrıtı ve 10 köşesi olan 3 boyutlu şekil hangisidir? Bir ______.","dokuzgen piramit",[],"Köşe sayısı = yüz sayısı = 10, dolayısıyla (10 - 1) = 9 kenarlı bir piramittir (dokuzgen piramit); ayrıt kontrolü = 2 × 9 = 18, uyuyor. | Puanlama ölçütü: 'dokuzgen piramit' (veya '9 kenarlı piramit') açıkça belirtilmelidir.","fill","10 yüz, 18 ayrıt ve 10 köşeden dokuzgen piramidi tanıma",null],[1,"Bir silindirin toplam ______ yüzü vardır; bunların ______ tanesi düz yüz ve ______ tanesi eğri yüzeydir.","3, 2, 1",[],"Bir silindirin 2 dairesel düz yüzü (alt ve üst) ve 1 eğri yan yüzeyi vardır, toplam 3 yüz eder. | Puanlama ölçütü: Her boşluk 1 puan.","fill","Silindirin yüzleri (2 düz yüz + 1 eğri yüzey = 3 yüz)",null],[2,"Hong Kong Matematik müfredatına göre küp, dikdörtgenler prizmasının özel bir türüdür. Bu nedenle, bir dikdörtgenler prizmasının EN FAZLA ______ kare yüzü olabilir; eğer dikdörtgenler prizması bir küp DEĞİLSE en fazla ______ kare yüzü olabilir.","6, 2",[],"Küp özel bir dikdörtgenler prizması olduğu için bir dikdörtgenler prizmasının 6 adede kadar kare yüzü olabilir; küp değilse bir çift karşılıklı yüz kare olabilir (2 yüz), diğer 4 yan yüz ise kare olmayan dikdörtgen olmalıdır. | Puanlama ölçütü: Her boşluk 1 puan.","fill","HK kapsayıcı tanımı: küp bir dikdörtgenler prizmasıdır, dolayısıyla bir dikdörtgenler prizmasının en fazla 6 kare yüzü vardır!",null],[2,"Bir üçgen prizma modeli (6 plastik boncuk, 9 çubuk) ve bir kare piramit modeli (5 plastik boncuk, 8 çubuk) sökülüyor. Malzemeler birleştirilerek bir sekizgen piramit yapılıyor. Sonunda ______ plastik boncuk ve ______ çubuk artacaktır.","2, 1",[],"Toplam malzeme: 6 + 5 = 11 boncuk, 9 + 8 = 17 çubuk;\nBir sekizgen piramit için 8 + 1 = 9 boncuk ve 8 × 2 = 16 çubuk gerekir;\nArtan: 11 - 9 = 2 boncuk ve 17 - 16 = 1 çubuk. | Puanlama ölçütü: Her boşluk 1 puan.","fill","Bir sekizgen piramit yapmak için iki 3 boyutlu iskelet modelini (üçgen prizma + kare piramit) sökme",null],[3,"1 m uzunluğunda ve 60 cm genişliğinde dikdörtgen bir karton levhadan '1-4-1' küp açınımı (yatayda 4 kare, dikeyde 3 kare) kesilecektir. Bu açınımdan katlanacak küpün olası en büyük kenar uzunluğu kaç cm'dir? ______ cm.","20",[],"1 m = 100 cm;\nUzunluk boyunca 4 kare sığdırma: her kare en fazla 100 ÷ 4 = 25 cm olabilir;\nGenişlik boyunca 3 kare sığdırma: her kare en fazla 60 ÷ 3 = 20 cm olabilir;\nHem uzunluk hem de genişlik kısıtları sağlanmalıdır, bu yüzden daha küçük değeri alın: 20 cm! | Puanlama ölçütü: Yalnızca uzunluğu 100 ÷ 4 = 25 cm olarak kontrol etmek (genişlik 3 × 25 = 75 > 60 levhayı aşar!) 0 puan alır!","fill","İleri düzey kesme problemi: her iki boyutta da kısıtlı 1 m × 60 cm levhadan 1-4-1 küp açınımı",{"kind":"paper_cut_cube_net","paperLenCm":100,"paperWidCm":60,"netCols":4,"netRows":3}],[3,"6'YA BÖLÜNEBİLEN EN BÜYÜK 6 basamaklı sayıyı oluşturmak için '5, 6, 9, 1, 7, 3, 8' sayı kartlarından 6 kart seçiniz: ______","987 516",[],"Tüm 7 kartın toplamı = 5 + 6 + 9 + 1 + 7 + 3 + 8 = 39 (3'ün katı). 1 kartı çıkardıktan sonra 3'e bölünebilir kalmak için 3'ün bir katını (3, 6 veya 9) çıkarmalıyız. Sayıyı en büyük yapmak için en küçüğü olan '3'ü çıkarın; geriye 9, 8, 7, 6, 5, 1 kalır (rakamlar toplamı 36). 2'ye bölünebilmesi için birler basamağına daha küçük çift rakam olan 6'yı koyun ve geri kalanını büyükten küçüğe sıralayarak 987 516 elde edin! | Puanlama ölçütü: Kapsamlı permütasyon kontrolü ile tek maksimum olarak 987 516 doğrulanmıştır.","fill","6'ya bölünebilen en büyük 6 basamaklı sayıyı oluşturmak için 7 karttan 6'sını seçme (hem 2'ye hem 3'e bölünebilme)",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P6"][tid] = B["P6"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P6"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "tr") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
