(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['tr']=r.LM_MATH_BANKS_BY_LANG['tr']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 4 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
        '<text x="130" y="122" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Uzunluk ' + L + ' ' + u + '</text>' +
        '<text x="38" y="68" text-anchor="end" font-size="11.5" font-weight="800" fill="#0F172A">' + W + ' ' + u + '</text>' +
        '<text x="130" y="74" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369A1">Girinti genişliği ' + notchW + ' ' + u + '</text>' +
        '<text x="105" y="45" font-size="10.5" font-weight="800" fill="#DC2626">derinliği ' + notchD + ' ' + u + '</text>' +
      '</svg>';
    },

    // 4. 3x3 八方向地圖（items: { NW, N, NE, W, C, E, SW, S, SE }，附正北方向標）
    compassGrid: function (items) {
      var order = [
        [items.NW || '', items.N || '', items.NE || ''],
        [items.W || '', items.C || 'Merkez', items.E || ''],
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
        '<text x="264" y="14" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">Kuzey</text>';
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Miktar') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['tr'];
  B.P4 = B.P4 || {};

  function lcm(a, b) { return Math.round((a * b) / H.gcd(a, b)); }

  // =========================================================================
  // 01. MATH-P4-01-MUL2D：兩位數乘兩／三位數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-01-MUL2D'] = [
    function () { // T01 兩位數 × 整十數
      var a = H.ri(23, 79), b = H.ri(2, 9) * 10, ans = a * b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans / 10), String(ans + b), String(ans - a)],
        'Önce hesaplayalım: ' + a + ' × ' + (b / 10) + ' = ' + (a * b / 10) + ', ardından çarpımın sonuna 1 tane 0 eklenir, sonuç: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數 × 兩位數（基本直式）
      var a = H.ri(21, 59), b = H.ri(13, 38);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      var ans = a * b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' × ' + b + ' =',
        String(ans), [String(a * (b % 10) + a * Math.floor(b / 10)), String(ans + 10), String(ans - 10)],
        'Alt alta çarpma ile çözümleme: ' + a + ' × ' + (b % 10) + ' = ' + (a * (b % 10)) + '；' + a + ' × ' + (Math.floor(b / 10) * 10) + ' = ' + (a * Math.floor(b / 10) * 10) + '; toplamları: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 三位數 × 兩位數（基本）
      var a = H.ri(123, 349), b = H.ri(12, 34);
      if (b % 10 === 0) b += 3;
      var ans = a * b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans + 100), String(ans - 100), String(ans + b)],
        a + ' × ' + (b % 10) + ' = ' + (a * (b % 10)) + ', artı ' + a + ' × ' + (Math.floor(b / 10) * 10) + ' = ' + (a * Math.floor(b / 10) * 10) + ', toplam ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 中間有 0 的三位數 × 兩位數
      var h = H.ri(2, 6), u = H.ri(3, 9), a = h * 100 + u, b = H.ri(14, 36);
      if (b % 10 === 0) b += 2;
      var ans = a * b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' × ' + b + ' =',
        String(ans), [String((h * 10 + u) * b), String(ans + 100), String(ans - 10)],
        'Onlar basamağı 0\'dır, herhangi bir sayıyla çarpımı 0 olur; birler basamağından gelen eldeyi eklemeyi unutmayın: ' + a + ' × ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 末尾有 0 的簡便計算（兩因數尾均有 0）
      var a = H.ri(12, 45) * 10, b = H.ri(2, 8) * 10, ans = a * b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans / 10), String(ans * 10), String(ans + 100)],
        'Önce hesaplayalım: ' + (a / 10) + ' × ' + (b / 10) + ' = ' + ((a / 10) * (b / 10)) + ', ardından sonuna 2 tane 0 eklenir, sonuç: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 兩位數乘兩位數估算
      var a = H.pick([29, 31, 49, 51, 69]), b = H.pick([19, 21, 39, 41]);
      var est = Math.round(a / 10) * 10 * Math.round(b / 10) * 10;
      return H.mkQ(1, 'Aşağıdaki sayılardan hangisi "' + a + ' × ' + b + '" işleminin tahmini sonucuna en yakındır?',
        String(est), [String(est / 10), String(est + 400), String(Math.max(100, est - 300))],
        a + ' ≈ ' + (Math.round(a / 10) * 10) + '，' + b + ' ≈ ' + (Math.round(b / 10) * 10) + ', tahminen yaklaşık ' + est + '。', { mode: 'mc' });
    },
    function () { // T07 乘法直式第二行代表意義（十位補 0 概念）
      var a = H.ri(32, 68), b = H.ri(23, 47);
      if (b % 10 === 0) b += 4;
      var tens = Math.floor(b / 10);
      return H.mkQ(1, '"' + a + ' × ' + b + '" işlemini alt alta çarparken, çarpanın onlar basamağındaki "' + tens + '" rakamıyla ' + a + ' sayısını çarpmak aslında hangi işlemi yapmak demektir?',
        a + ' × ' + (tens * 10), [a + ' × ' + tens, a + ' × ' + (b % 10), a + ' + ' + (tens * 10)],
        'Çarpanın onlar basamağındaki ' + tens + ' basamak değeri: ' + (tens * 10) + ', dolayısıyla ikinci satırdaki kısmi çarpım: ' + a + ' × ' + (tens * 10) + ' = ' + (a * tens * 10) + '。', { mode: 'mc' });
    },
    function () { // T08 乘法結合律巧算（25 × 4 / 125 × 8）
      var pack = H.pick([
        [25, 4, H.ri(13, 37)],
        [125, 8, H.ri(11, 29)]
      ]);
      var ans = pack[0] * pack[1] * pack[2];
      return H.mkQ(1, 'Pratik hesap: ' + pack[0] + ' × ' + pack[2] + ' × ' + pack[1] + ' =',
        String(ans), [String(ans / 10), String(ans + 100), String(pack[2] * 10)],
        'Önce hesaplayalım: ' + pack[0] + ' × ' + pack[1] + ' = ' + (pack[0] * pack[1]) + ', ardından çarpı ' + pack[2] + ' , sonuç ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物總價（單價 × 數量）
      var item = H.pick(H.ITEMS_STATIONERY), p = H.ri(14, 38), q = H.ri(12, 28);
      var tot = p * q;
      return H.mkQ(1, 'Okul ' + q + ' takım ' + item + ', her takımı ' + p + ' dolardır. Toplamda kaç dolar ödenmelidir?',
        tot + ' TL', [(tot + p) + ' TL', (tot - q) + ' TL', (p + q) + ' TL'],
        'Toplam tutar = ' + p + ' × ' + q + ' = ' + tot + ' TL.', { mode: 'fill' });
    },
    function () { // T10 座位排數總人數
      var rows = H.ri(16, 28), seats = H.ri(18, 32), tot = rows * seats;
      return H.mkQ(1, 'Salonda ' + rows + ' sıra sandalye dizilmiştir ve her sırada ' + seats + ' sandalye vardır; salonda toplam kaç sandalye vardır?',
        tot + ' tane', [(rows + seats) + ' tane', (tot + seats) + ' tane', (tot - rows) + ' tane'],
        'Toplam = ' + seats + ' × ' + rows + ' = ' + tot + ' tane.', { mode: 'fill' });
    },
    function () { // T11 兩位數乘兩位數積的位數
      return H.mkQ(1, 'Herhangi bir "iki basamaklı sayı" ile başka bir "iki basamaklı sayı" çarpıldığında elde edilen çarpım kaç basamaklı olabilir?',
        'Üç veya dört basamaklı', ['Kesinlikle üç basamaklı', 'Kesinlikle dört basamaklı', 'İki veya üç basamaklı'],
        'En küçük: 10 × 10 = 100 (üç basamaklı); en büyük: 99 × 99 = 9801 (dört basamaklı); bu nedenle yalnızca üç veya dört basamaklı olabilir.', { mode: 'mc' });
    },
    function () { // T12 四格面積法拆解對應
      var a = H.pick([23, 34, 42, 53]), b = H.pick([16, 27, 38]);
      var a1 = Math.floor(a / 10) * 10, a2 = a % 10, b1 = Math.floor(b / 10) * 10, b2 = b % 10;
      var ans = a * b;
      return H.mkQ(1, 'Alan modeli (dörtlü parçalama yöntemi) ile ' + a + ' × ' + b + ' işlemini hesaplarken, ' + a + ' sayısını (' + a1 + ' + ' + a2 + ') şeklinde, ' + b + ' sayısını (' + b1 + ' + ' + b2 + ') şeklinde ayırırsak, dört bölmenin toplam çarpımı kaç olur?',
        String(ans), [String(a1 * b1 + a2 * b2), String(ans + 10), String(ans - 10)],
        'Dört bölme sırasıyla ' + (a1 * b1) + ' + ' + (a1 * b2) + ' + ' + (a2 * b1) + ' + ' + (a2 * b2) + ' = ' + ans + ' olur (çapraz iki bölmeyi toplamayı unutmayın!).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 乘積末尾有多少個 0（25×40 / 150×40）
      var pack = H.pick([
        [25, 40, '3 tane', '1000'],
        [50, 60, '3 tane', '3000'],
        [125, 80, '4 tane', '10000'],
        [250, 40, '4 tane', '10000']
      ]);
      return H.mkQ(2, '"' + pack[0] + ' × ' + pack[1] + '" çarpımının sonunda toplam kaç tane "0" vardır? (Çarpma sonucunda fazladan 0 oluşabileceğine dikkat edin!)',
        pack[2], ['1 adet', '2 adet', '5 tane'],
        pack[0] + ' × ' + pack[1] + ' = ' + pack[3] + ', sonunda toplam ' + pack[2] + ' tane 0 vardır (sadece iki çarpandaki mevcut 0\'ları saymayın!).',
        { mode: 'mc', trap: 'Çarpanların çarpımından sondaki fazladan sıfırların oluşması' });
    },
    function () { // T14 [陷阱] 隱藏數量「一打 / 一星期 / 半年 / 來回」
      var name = H.pick(H.NAMES), perDay = H.ri(18, 35);
      var weeks = H.ri(2, 4), days = weeks * 7, tot = perDay * days;
      return H.mkQ(2, name + ' Her gün ' + perDay + ' kelime yazma alıştırması yaparak arka arkaya ' + weeks + ' hafta boyunca çalıştı; toplam kaç kelime yazmıştır?',
        tot + ' tane', [(perDay * weeks) + ' tane', (perDay * weeks * 5) + ' tane', (tot + perDay) + ' tane'],
        '1 hafta = 7 gündür, ' + weeks + ' hafta = ' + days + ' gün; toplamda ' + perDay + ' × ' + days + ' = ' + tot + ' kelime yazmıştır.',
        { mode: 'fill', trap: 'Gizli bilgi (1 hafta = 7 gün)' });
    },
    function () { // T15 [陷阱] 買 12 套送 1 套 / 每盒 12 件（一打半＝18）
      var price = H.ri(14, 28), ans = price * 18;
      var snack = H.pick(['tart', 'ekmek', 'elma', 'portakal']);
      return H.mkQ(2, 'Bir ' + snack + ' tanesi ' + price + ' TL\'ye satılıyor; Ayşe Teyze "bir buçuk düzine" aldığına göre toplam kaç TL ödemelidir?',
        ans + ' TL', [(price * 12) + ' TL', (price * 6) + ' TL', (price * 15) + ' TL'],
        '"Bir buçuk düzine" = 12 + 6 = 18 adet; toplam tutar = ' + price + ' × 18 = ' + ans + ' TL.',
        { mode: 'fill', trap: 'Gizli bilgi (bir buçuk düzine = 18)' });
    },
    function () { // T16 [陷阱] 單程與來回距離（每天來回 × 星期）
      var dist = H.ri(125, 245), days = H.pick([12, 14, 15]);
      var ans = dist * 2 * days;
      return H.mkQ(2, 'Yusuf\'un evi okula ' + dist + ' m uzaklıktadır; her gün okula yürüyerek "bir kez gidiş-dönüş" yapmaktadır. ' + days + ' okul gününde toplam kaç m yürümüştür?',
        ans + ' metre', [(dist * days) + ' metre', (ans + dist) + ' metre', (dist * 4 * days) + ' metre'],
        'Günlük gidiş-dönüş mesafesi = ' + dist + ' × 2 = ' + (dist * 2) + ' metre; ' + days + ' günde toplam ' + (dist * 2) + ' × ' + days + ' = ' + ans + ' m yürümüştür (2 ile çarpmayı unutmayın!).',
        { mode: 'fill', trap: 'Gidiş-dönüşte 2 ile çarpmayı unutma' });
    },
    function () { // T17 [陷阱] 多餘資訊干擾（人數與單價）
      var books = H.ri(16, 28), pBook = H.ri(32, 48), pBag = H.ri(120, 180);
      var ans = books * pBook;
      return H.mkQ(2, 'Kırtasiyede her ansiklopedi ' + pBook + ' TL\'ye, her okul çantası ' + pBag + ' TL\'ye satılmaktadır. Kütüphane yalnızca ' + books + ' ansiklopedi aldığına göre toplam kaç TL ödemelidir?',
        ans + ' TL', [(ans + pBag) + ' TL', (books * pBag) + ' TL', (books * (pBook + pBag)) + ' TL'],
        'Okul çantasının fiyatı gereksiz bilgidir; toplam tutar = ' + pBook + ' × ' + books + ' = ' + ans + ' TL.',
        { mode: 'fill', trap: 'Gereksiz bilgi çeldiricisi' });
    },
    function () { // T18 [陷阱] 積的變化規律（一個因數看錯位或擴大）
      var a = H.ri(16, 34), wrongB = 21, rightB = 12;
      var diff = a * (wrongB - rightB);
      return H.mkQ(2, 'Zeynep "' + a + ' × 12" işlemini hesaplarken yanlışlıkla 12\'yi 21 olarak görmüştür; bulduğu sonuç doğru cevaptan kaç fazladır?',
        String(diff), [String(a * 12), String(a * 21), String(9)],
        'Fazladan (21 - 12) = 9 tane ' + a + ' hesaplamıştır, dolayısıyla fazlalık: ' + a + ' × 9 = ' + diff + '。',
        { mode: 'fill', trap: 'Yanlış çarpanla hesaplanan işlemin farkını bulma' });
    },
    function () { // T19 [高階] 團體購票（主角和 N 位朋友 + 成人票，列式應用題）
      var name = H.pick(H.NAMES), friends = H.ri(11, 17);
      var kids = friends + 1; // 主角 + 朋友！
      var pKid = H.ri(24, 38), pAdult = H.ri(55, 75), adults = 2;
      var tot = kids * pKid + adults * pAdult;
      return H.mkQ(3, '(İşlemli problem) Eğlence parkı giriş ücreti yetişkinler için kişi başı ' + pAdult + ' TL, çocuklar için kişi başı ' + pKid + ' TL\'dir. 2 öğretmen, ' + name + ' ve ' + friends + ' öğrenciyi parka geziye götürdüğüne göre herkes için toplam kaç TL giriş ücreti ödenmelidir?',
        tot + ' TL', [(friends * pKid + adults * pAdult) + ' TL', (kids * pKid) + ' TL', ((kids + adults) * pKid) + ' TL'],
        'Toplam çocuk sayısı = ' + name + ' (1 kişi) + ' + friends + ' öğrenci = ' + kids + ' kişi! İşlem: ' + pAdult + ' × ' + adults + ' + ' + pKid + ' × (' + friends + ' + 1) = ' + (adults * pAdult) + ' + ' + (kids * pKid) + ' = ' + tot + ' TL.',
        { mode: 'word', trap: 'Ana kişi ve N arkadaş (ana kişiyi +1 olarak eklemeyi unutma)' });
    },
    function () { // T20 [高階] 四位數數字卡拼最大積（高階思維）
      var pack = H.pick([
        ['2, 4, 6, 8', '82 × 64', 82 * 64, 84 * 62],
        ['3, 5, 7, 9', '93 × 75', 93 * 75, 95 * 73],
        ['1, 4, 6, 9', '91 × 64', 91 * 64, 94 * 61]
      ]);
      var best = Math.max(pack[2], pack[3]);
      var bestExpr = pack[2] >= pack[3] ? pack[1] : pack[1].replace(/(\d)(\d) × (\d)(\d)/, '$1$4 × $3$2');
      return H.mkQ(3, '(Zekâ sorusu) "' + pack[0] + '" rakam kartlarının her birini birer kez kullanarak iki basamaklı iki sayı oluşturup çarptığımızda "en büyük çarpım" kaç olur?',
        String(best), [String(Math.min(pack[2], pack[3])), String(best - 100), String(best + 20)],
        'En büyük iki rakamı büyük basamaklara koyun; iki sayı birbirine ne kadar yakınsa çarpım o kadar büyük olur: ' + bestExpr + ' = ' + best + ' (Birler basamağı değiştirilen iki grubu karşılaştırın: ' + pack[2] + ' ve ' + pack[3] + ', büyük olanı seçin: ' + best + ')。',
        { mode: 'word', trap: 'En büyük çarpımı oluşturmak için iki sayı arasındaki fark en küçük olmalıdır' });
    }
  ];

  // =========================================================================
  // 02. MATH-P4-02-DIV2D：兩位數除兩／三位數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-02-DIV2D'] = [
    function () { // T01 整十數除整百數（口算消零）
      var d = H.ri(3, 9) * 10, q = H.ri(4, 12), n = d * q;
      return H.mkQ(1, 'Hesaplayınız: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q * 10), String(q + 1), String(Math.max(1, q - 1))],
        'Bölünen ve bölenin sonundan aynı anda birer 0 silinir: ' + (n / 10) + ' ÷ ' + (d / 10) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數除兩位數（整除）
      var d = H.ri(12, 24), q = H.ri(3, 4), n = d * q;
      return H.mkQ(1, 'Hesaplayınız: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 2)],
        d + ' × ' + q + ' = ' + n + ', bu yüzden bölüm ' + q + '。', { mode: 'fill' });
    },
    function () { // T03 兩位數除三位數（商為一位數，整除）
      var d = H.ri(24, 48), q = H.ri(4, 9), n = d * q;
      return H.mkQ(1, 'Hesaplayınız: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q * 10)],
        'verilen ' + d + ' en yakın onluğa yuvarlanarak tahmini bölüm bulunur, kontrol: ' + d + ' × ' + q + ' = ' + n + ', bölüm ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數除三位數（商為兩位數，整除）
      var d = H.ri(14, 34), q = H.ri(12, 27), n = d * q;
      return H.mkQ(1, 'Hesaplayınız: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 10)],
        'Önce ilk iki basamağı ' + d + ' ile bölerek onlar basamağını bulun, sonra birler basamağını indirip bölmeye devam edin: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T05 有餘數的除法
      var d = H.ri(16, 32), q = H.ri(11, 24), r = H.ri(3, d - 3), n = d * q + r;
      return H.mkQ(1, 'Hesaplayınız: ' + n + ' ÷ ' + d + ' = (bölümü ve kalanı yazınız)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        d + ' × ' + q + ' = ' + (d * q) + ', kalan = ' + n + ' − ' + (d * q) + ' = ' + r + ' (Kalan mutlaka bölenden küçük olmalıdır: ' + d + ')。', { mode: 'fill' });
    },
    function () { // T06 商中間有 0 的除法（如 624 ÷ 12 ＝ 52？改 416 ÷ 13? 用 q = 20+r 不對，三位數除以兩位數商最多兩位，所以做 4 位或 3 位末尾 0！）
      var d = H.ri(15, 29), q = H.ri(2, 4) * 10, r = H.ri(2, d - 3), n = d * q + r;
      return H.mkQ(1, 'Hesaplayınız: ' + n + ' ÷ ' + d + ' = (Dikkat: Bölümün birler basamağında bölme yapılamazsa 0 yazılmalıdır!)',
        q + ' … ' + r, [(q / 10) + ' … ' + r, (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        'Onlar basamağı ' + (q / 10) + ' bulunduktan sonra, birler basamağındaki kalan ' + r + ' , bölen ' + d + ' sayısından küçük olduğundan birler basamağına 0 yazılır, sonuç: ' + q + ' … ' + r + '。', { mode: 'fill' });
    },
    function () { // T07 判斷商是幾位數
      var d = H.ri(26, 45), n = H.ri(180, d * 10 - 15);
      return H.mkQ(1, 'Alt alta bölme işlemi yapmadan "' + n + ' ÷ ' + d + '" işleminin bölümü kaç basamaklıdır?',
        'Bir basamaklı', ['İki basamaklı', 'Üç basamaklı', 'Dört basamaklı'],
        'Bölünenin ilk iki basamağı ' + Math.floor(n / 10) + ' sayısı bölen ' + d + ', onlar basamağında bölüm oluşmaz; bu yüzden bölüm bir basamaklıdır.', { mode: 'mc' });
    },
    function () { // T08 試商方向概念（四捨法把除數看小，初商易偏大）
      var d = H.pick([21, 32, 41, 52]);
      return H.mkQ(1, 'Böleni "' + d + '" olan bölme işleminde genellikle aşağı yuvarlama ile ' + d + ' sayısını ' + (Math.floor(d / 10) * 10) + ' olarak alıp tahmini bölüm buluruz. Tahmini bölüm ile bölenin çarpımı bölünenden büyük çıkarsa bölümü nasıl düzeltmeliyiz?',
        'İlk tahmini bölümü 1 azaltmak', ['İlk tahmini bölümü 1 artırmak', 'Kalanı bölüme eklemek', 'Yukarı yuvarlama ile yeniden hesaplamak'],
        'Aşağı yuvarlamada bölen küçültüldüğü için ilk bölüm büyük çıkabilir; bu nedenle çarpım büyükse bölüm 1 azaltılmalıdır.', { mode: 'mc' });
    },
    function () { // T09 除法驗算（商 × 除數 ＋ 餘數 ＝ 被除數）
      var d = H.ri(18, 35), q = H.ri(12, 22), r = H.ri(4, 15), n = d * q + r;
      return H.mkQ(1, 'Böleni ' + d + ', bölüm ' + q + ', kalanı ' + r + '. Bu bölünen sayı kaçtır?',
        String(n), [String(d * q), String(d * q - r), String(d * (q + r))],
        'Bölünen = Bölen × Bölüm + Kalan = ' + d + ' × ' + q + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T10 餘數與除數的關係（最大餘數）
      var d = H.ri(19, 46);
      return H.mkQ(1, '"□ ÷ ' + d + ' = 15 ... ★" işleminde ★ kalanı en fazla kaç olabilir?',
        String(d - 1), [String(d), String(d + 1), '14'],
        'Kalan bölenden küçük olmalıdır; bu nedenle en büyük kalan = Bölen - 1 = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T11 均分應用題（整除）
      var perBox = H.ri(15, 28), boxes = H.ri(12, 25), tot = perBox * boxes;
      return H.mkQ(1, 'Bir fabrikada ' + tot + ' adet ay çöreği üretildi. Her ' + perBox + ' tanesi bir kutuya konursa tam olarak kaç kutu dolar?',
        boxes + ' kutu', [(boxes + 1) + ' kutu', (boxes - 1) + ' kutu', (boxes + 10) + ' kutu'],
        tot + ' ÷ ' + perBox + ' = ' + boxes + ' kutu.', { mode: 'fill' });
    },
    function () { // T12 求單價（總價 ÷ 數量）
      var item = H.pick(H.ITEMS_STATIONERY), qty = H.ri(14, 26), price = H.ri(12, 29), tot = qty * price;
      return H.mkQ(1, 'Ayşe Öğretmen ' + qty + ' adet ' + item + ' satın aldı ve toplam ' + tot + ' TL ödedi. Bir adet ' + item + ' kaç TL\'ye satılmaktadır?',
        price + ' TL', [(price + 2) + ' TL', (price - 2) + ' TL', (qty) + ' TL'],
        'Birim fiyat = ' + tot + ' ÷ ' + qty + ' = ' + price + ' TL.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 餘數邏輯：進一法（「最少需要」旅遊巴／箱子）
      var cap = H.pick([28, 36, 42, 45]), full = H.ri(4, 8), rem = H.ri(5, cap - 5);
      var people = cap * full + rem, need = full + 1;
      return H.mkQ(2, 'Okul gezisine toplam ' + people + ' öğretmen ve öğrenci katılıyor. Her otobüs en fazla ' + cap + ' kişi alabiliyor. En az kaç otobüs kiralanmalıdır?',
        need + ' taksi', [full + ' taksi', (need + 1) + ' taksi', rem + ' taksi'],
        people + ' ÷ ' + cap + ' = ' + full + ' (taksi) … ' + rem + ' (kişi); kalan ' + rem + ' kişi için 1 otobüs daha gerekir (yukarı yuvarlama); toplam ' + full + ' + 1 = ' + need + ' otobüs gerekir.',
        { mode: 'fill', trap: 'Kalan mantığı: Yukarı yuvarlama (en az gereken)' });
    },
    function () { // T14 [陷阱] 餘數邏輯：去尾法（「最多可買／可做」）
      var price = H.ri(24, 39), q = H.ri(6, 12), rem = H.ri(8, price - 3);
      var budget = price * q + rem;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(2, 'Bir adet ' + item + ' tanesi ' + price + ' TL\'dir. Spor günü bütçesi ' + budget + ' TL olduğuna göre en fazla kaç adet ' + item + '?',
        q + ' adet', [(q + 1) + ' adet', rem + ' adet', (q - 1) + ' adet'],
        budget + ' ÷ ' + price + ' = ' + q + ' (adet) ... kalan ' + rem + ' (TL); kalan para bir tane daha almaya yetmez (aşağı yuvarlama), en fazla ' + q + ' adet alınabilir.',
        { mode: 'fill', trap: 'Kalan mantığı: Aşağı yuvarlama (en fazla alınabilecek miktar)' });
    },
    function () { // T15 [陷阱] 末尾同時劃 0 後，餘數忘記補回 0！
      var d = H.pick([20, 30, 40, 50]), q = H.ri(12, 19), r = H.pick([10, 20]);
      if (r >= d) r = 10;
      var n = d * q + r;
      return H.mkQ(2, 'Kısa yoldan "' + n + ' ÷ ' + d + '" işlemini hesapladığınızda bölüm ve kalan sırasıyla kaçtır? (Kalana dikkat edin!)',
        q + ' … ' + r, [q + ' … ' + (r / 10), (q * 10) + ' … ' + r, (q + 1) + ' … ' + (r / 10)],
        'Bölünen ve bölenden birer 0 silindiğinde bölüm değişmez (yine ' + q + '), ancak kalan 10 kat küçüldüğü için sonuna 1 tane 0 eklenmelidir; bu yüzden kalan ' + r + ' (yanlış: ' + (r / 10) + '!)。',
        { mode: 'mc', trap: 'Sıfır sildikten sonra kalana sıfır eklemeyi unutma' });
    },
    function () { // T16 [陷阱] 還差多少才能裝滿最後一盒（除數 － 餘數）
      var box = H.ri(18, 28), full = H.ri(11, 18), rem = H.ri(5, box - 4);
      var tot = box * full + rem, need = box - rem;
      return H.mkQ(2, 'Pastanede ' + tot + ' adet kurabiye pişirildi. Her ' + box + ' tanesi bir kavanozu doldurmaktadır. Tüm kurabiyelerin artmadan tam kavanozlara dolması için en az kaç kurabiye daha pişirilmelidir?',
        need + ' tane', [rem + ' tane', (full + 1) + ' tane', (box + rem) + ' tane'],
        tot + ' ÷ ' + box + ' = ' + full + ' (kavanoz) ... kalan ' + rem + ' (adet); son kavanoz için eksik kalan: ' + box + ' − ' + rem + ' = ' + need + ' tane.',
        { mode: 'fill', trap: 'Kalanı tamamlama (bölen eksi kalan)' });
    },
    function () { // T17 [陷阱] 使商是兩位數的方格最小填法
      var d = H.pick([34, 45, 56, 63]);
      var tens = Math.floor(d / 10);
      var unit = d % 10;
      // □28 ÷ 34: 若前兩位 □2 >= 34，□ 最小要填 4（因 32 < 34！）
      var mid = unit - 2; // 確保 tens*10 + mid < d
      var minDigit = tens + 1;
      return H.mkQ(2, 'Üç basamaklı "□ ' + mid + '8 ÷ ' + d + '" işleminin bölümünün [iki basamaklı] olması için □ kutusuna en az hangi rakam yazılmalıdır?',
        String(minDigit), [String(tens), String(minDigit + 1), '9'],
        'Bölümün iki basamaklı olması için ilk iki basamak "□ ' + mid + '" en az ' + d + ' olmalıdır. Eğer ' + tens + '，' + tens + '' + mid + ' ＜ ' + d + ' bölme için yetersiz kalır, bu yüzden en az ' + minDigit + '!',
        { mode: 'fill', trap: 'Bölüm basamak sayısı sınır değerinde birler basamağını karşılaştırmayı unutma' });
    },
    function () { // T18 [陷阱] 逆向倍數（甲是乙的 N 倍，知甲求乙）
      var club = H.pick(H.CLUBS), k = H.ri(12, 18), b = H.ri(14, 25), a = k * b;
      return H.mkQ(2, 'Okul kütüphanesindeki kitaplar arasında ' + a + ' adet hikâye kitabı vardır ve bu sayı başvuru kitaplarının tam ' + k + ' katıdır. Kaç adet başvuru kitabı vardır?',
        b + ' kitap', [(a * k) + ' kitap', (a - k) + ' kitap', (b + 2) + ' kitap'],
        'Hikâye kitapları başvuru kitaplarının ' + k + ' katı olduğundan, daha az olan başvuru kitaplarını bulmak için bölme yapılır: ' + a + ' ÷ ' + k + ' = ' + b + ' kitap.',
        { mode: 'fill', trap: 'Ters kat sorularında yanlışlıkla çarpma kullanma' });
    },
    function () { // T19 [高階] 雙重餘數邏輯（包成箱，餘下再散賣求總收入，列式應用題）
      var perBox = 24, boxes = H.ri(11, 16), rem = H.ri(6, 18), tot = perBox * boxes + rem;
      var pBox = 120, pOne = 6;
      var rev = boxes * pBox + rem * pOne;
      return H.mkQ(3, '(İşlemli Problem) Bir çiftlikte ' + tot + ' portakal, her ' + perBox + ' tanesi bir kasaya konuyor (her kasa ' + pBox + ' TL\'den satılıyor), kasalandıktan sonra kalan portakallar ise tek tek satılıyor (tanesi ' + pOne + ' TL). Tamamı satıldığında toplam kaç TL gelir elde edilir?',
        rev + ' TL', [(boxes * pBox) + ' TL', ((boxes + 1) * pBox) + ' TL', (tot * pOne) + ' TL'],
        tot + ' ÷ ' + perBox + ' = ' + boxes + ' (kasa) ... kalan ' + rem + ' (adet); toplam gelir = ' + pBox + ' × ' + boxes + ' + ' + pOne + ' × ' + rem + ' = ' + (boxes * pBox) + ' + ' + (rem * pOne) + ' = ' + rev + ' TL.',
        { mode: 'word', trap: 'Kalanı dağıtarak toplam gelir hesaplama' });
    },
    function () { // T20 [高階] 兩步除法比較性價比（哪間更便宜）
      var p1 = H.pick([15, 18, 22]), n1 = H.pick([12, 16]), tot1 = p1 * n1;
      var p2 = p1 - 2, n2 = H.pick([18, 24]), tot2 = p2 * n2;
      return H.mkQ(3, '(İşlemli Problem) A marketi ' + n1 + ' kutu sütü toplam ' + tot1 + ' TL\'ye, B marketi ise aynı sütten ' + n2 + ' kutuyu toplam ' + tot2 + ' TL\'ye satmaktadır. Hangi markette kutu başı fiyat daha ucuzdur ve kutu başına kaç TL daha ucuzdur?',
        'B marketi, kutu başına 2 TL daha ucuz', ['A marketi, kutu başına 2 TL daha ucuz', 'B marketi, kutu başına 4 TL daha ucuz', 'İki markette de fiyat aynı'],
        'A marketinde kutu başı = ' + tot1 + ' ÷ ' + n1 + ' = ' + p1 + ' TL; B marketinde kutu başı = ' + tot2 + ' ÷ ' + n2 + ' = ' + p2 + ' TL; B marketi kutu başına daha ucuz: ' + p1 + ' − ' + p2 + ' = 2 TL.',
        { mode: 'word', trap: 'Birim fiyatları karşılaştırırken doğrudan toplam fiyatları karşılaştırmayın' });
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
      return H.mkQ(1, n + ' sayısının ' + k + ' . katı kaçtır?',
        String(n * k), [String(n * (k - 1)), String(n * (k + 1)), String(n + k)],
        'İstenen ' + k + ' . kat = ' + n + ' × ' + k + ' = ' + (n * k) + '。', { mode: 'fill' });
    },
    function () { // T02 列出所有因數（全對才給分）
      var pack = H.pick([
        [18, '1, 2, 3, 6, 9, 18', '1, 2, 3, 6, 18', '2, 3, 6, 9, 18', '1, 2, 3, 6, 8, 18'],
        [24, '1, 2, 3, 4, 6, 8, 12, 24', '1, 2, 3, 4, 6, 12, 24', '1, 2, 4, 6, 8, 12, 24', '2, 3, 4, 6, 8, 12, 24'],
        [28, '1, 2, 4, 7, 14, 28', '1, 2, 4, 7, 28', '1, 2, 4, 14, 28', '2, 4, 7, 14, 28'],
        [30, '1, 2, 3, 5, 6, 10, 15, 30', '1, 2, 3, 5, 6, 15, 30', '1, 3, 5, 6, 10, 15, 30', '1, 2, 5, 6, 10, 15, 30']
      ]);
      return H.mkQ(1, 'Verilen ' + pack[0] + ' sayısının "tüm çarpanlarını" listeleyin (tam puan için hepsi doğru olmalıdır):',
        pack[1], [pack[2], pack[3], pack[4]],
        'Gökkuşağı yöntemiyle eşleştirerek ' + pack[0] + ' sayısını kalansız bölen tüm sayıları bulun, 1 ve kendisini unutmayın: ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 數因數個數
      var n = H.pick([16, 20, 24, 32, 36]);
      var fs = getFactors(n);
      return H.mkQ(1, 'Verilen ' + n + ' sayısının kaç tane farklı çarpanı vardır?',
        fs.length + ' tane', [(fs.length - 1) + ' tane', (fs.length + 1) + ' tane', (fs.length - 2) + ' tane'],
        n + ' sayısının tüm çarpanları şunlardır: ' + fs.join(', ') + ' eklenirse toplam ' + fs.length + ' tane vardır.', { mode: 'fill' });
    },
    function () { // T04 判斷哪個是倍數
      var n = H.pick([7, 8, 9, 12, 13]), good = n * H.ri(5, 9);
      return H.mkQ(1, 'Aşağıdaki sayılardan hangisi ' + n + ' sayısının katıdır?',
        String(good), [String(good + 2), String(good - 3), String(good + 5)],
        good + ' ÷ ' + n + ' = ' + (good / n) + ', kalan yoktur; bu yüzden ' + good + ' ise ' + n + ' sayısının katıdır.', { mode: 'mc' });
    },
    function () { // T05 判斷哪個是因數
      var n = H.pick([48, 56, 60, 72]), fs = getFactors(n).filter(function (x) { return x > 3 && x < n; });
      var good = H.pick(fs);
      var bads = [7, 11, 13, 17, 19, 23].filter(function (x) { return n % x !== 0; }).slice(0, 3);
      return H.mkQ(1, 'Aşağıdaki sayılardan hangisi ' + n + ' sayısının çarpanıdır?',
        String(good), bads.map(String),
        n + ' ÷ ' + good + ' = ' + (n / good) + ' (kalansız bölünür); bu yüzden ' + good + ' ise ' + n + ' sayısının çarpanıdır.', { mode: 'mc' });
    },
    function () { // T06 最大因數與最小倍數概念
      var n = H.ri(17, 65);
      return H.mkQ(1, 'Verilen ' + n + ' sayısının "en büyük çarpanı" ve "en küçük katı" sırasıyla kaçtır?',
        'Her biri ' + n, ['1 ve ' + n, n + ' ve ' + (2 * n), '1 ve ' + (2 * n)],
        'Her pozitif tam sayının en küçük çarpanı 1, en büyük çarpanı ise kendisidir (' + n + '); en küçük katı da yine kendisidir (' + n + ')。', { mode: 'mc' });
    },
    function () { // T07 因數與倍數的相互關係
      var a = H.ri(6, 9), b = H.ri(4, 8), prod = a * b;
      return H.mkQ(1, 'Çünkü ' + a + ' × ' + b + ' = ' + prod + ' olduğundan, aşağıdaki ifadelerden hangisi "doğrudur"?',
        prod + ' ise ' + a + ' sayısının katı, ' + a + ' ise ' + prod + ' sayısının çarpanıdır',
        [a + ' ise ' + prod + ' sayısının katı, ' + prod + ' ise ' + a + ' sayısının çarpanıdır',
         prod + ' ise ' + a + ' ve ' + b + ' sayısının çarpanıdır',
         a + ' ise ' + b + ' sayısının katıdır'],
        'Kuralı unutmayın: "Büyük sayı küçük sayının katı, küçük sayı büyük sayının çarpanıdır."', { mode: 'mc' });
    },
    function () { // T08 2 的倍數（雙數）判別
      var odd1 = H.ri(10, 49) * 2 + 1, odd2 = H.ri(50, 99) * 2 + 1, odd3 = H.ri(100, 199) * 2 + 1;
      var even = H.ri(20, 90) * 2;
      return H.mkQ(1, 'Aşağıdaki sayılardan hangisi 2\'nin katıdır (çift sayıdır)?',
        String(even), [String(odd1), String(odd2), String(odd3)],
        'Birler basamağı 0, 2, 4, 6, 8 olan sayılar 2\'nin katıdır; yalnızca ' + even + ' uygundur.', { mode: 'mc' });
    },
    function () { // T09 5 的倍數判別
      var good = H.ri(11, 39) * 5;
      return H.mkQ(1, 'Aşağıdaki sayılardan hangisi "5\'e kalansız bölünür"?',
        String(good), [String(good + 2), String(good + 3), String(good - 1)],
        'Birler basamağı 0 veya 5 olan sayılar 5\'in katıdır, ' + good + ' uygundur.', { mode: 'mc' });
    },
    function () { // T10 3 的倍數判別（各位數字之和）
      var good = H.pick([123, 246, 357, 468, 519, 624, 735]);
      return H.mkQ(1, 'Bölme yapmadan, rakamları toplamını kullanarak aşağıdaki sayılardan hangisinin "3\'ün katı" olduğunu bulun:',
        String(good), [String(good + 1), String(good + 2), String(good - 1)],
        'Rakamları toplamı 3\'e kalansız bölünebilen sayılar 3\'ün katıdır: ' + good + ' sayısının rakamları toplamı 3\'e kalansız bölünür.', { mode: 'mc' });
    },
    function () { // T11 某範圍內某數的倍數個數
      var n = H.pick([6, 7, 8, 9]), limit = 50;
      var cnt = Math.floor(limit / n);
      return H.mkQ(1, '1 ile ' + limit + ' arasında toplam kaç tane ' + n + ' sayısının katıdır?',
        cnt + ' tane', [(cnt - 1) + ' tane', (cnt + 1) + ' tane', (cnt + 2) + ' tane'],
        limit + ' ÷ ' + n + ' = ' + cnt + ' … ' + (limit % n) + ', bu yüzden toplam ' + cnt + ' tane vardır.', { mode: 'fill' });
    },
    function () { // T12 排長方形陣列（因數配對數）
      var n = H.pick([12, 18, 20, 24]);
      var pairs = Math.ceil(getFactors(n).length / 2);
      return H.mkQ(1, 'verilen ' + n + ' adet özdeş küçük kare karton boşluksuz birleştirilerek bir dikdörtgen oluşturulacaktır (döndürülmüş hâlleri aynı sayılır, örn. 2×6 ile 6×2 aynıdır); kaç farklı şekilde oluşturulabilir?',
        pairs + ' farklı şekil', [(pairs * 2) + ' farklı şekil', (pairs + 1) + ' farklı şekil', (pairs - 1) + ' farklı şekil'],
        'Farklı şekil sayısı, ' + n + ' sayısının çarpan çiftlerinin sayısına eşittir (toplam ' + getFactors(n).length + ' çarpan, ' + pairs + ' çift oluşturur), yani ' + pairs + ' farklı şekil vardır.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 某數同時是「A 的倍數」也是「A 的因數」
      var k = H.ri(14, 48);
      return H.mkQ(2, 'Gizemli bir sayı hem ' + k + ' sayısının çarpanı hem de ' + k + ' sayısının katıdır. Bu gizemli sayı kaçtır?',
        String(k), ['1', String(2 * k), String(k * k)],
        'Bir sayının en büyük çarpanı da en küçük katı da kendisidir; bu nedenle her iki koşulu birden sağlayan tek sayı kendisidir: ' + k + '!',
        { mode: 'fill', trap: 'En büyük çarpan en küçük kata eşittir' });
    },
    function () { // T14 [陷阱] 完全平方數的因數個數是單數（如 36 有 9 個，不是 10 個！）
      var s = H.pick([4, 6, 8, 9]), n = s * s, fs = getFactors(n);
      return H.mkQ(2, 'Verilen ' + n + ' sayısının kaç tane farklı çarpanı vardır? (Tekrar eşleşen ' + s + ' × ' + s + '!)',
        fs.length + ' tane', [(fs.length + 1) + ' tane', (fs.length - 1) + ' tane', (fs.length + 2) + ' tane'],
        n + ' sayısının çarpanları: ' + fs.join(', ') + '. ' + s + ' × ' + s + ' = ' + n + '，' + s + ' yalnızca bir kez sayıldığı için toplam tek sayıda (' + fs.length + ' adet) çarpanı vardır!',
        { mode: 'fill', trap: 'Tam kare sayıların tekrar eden çarpanı yalnızca bir kez sayılır' });
    },
    function () { // T15 [陷阱] 同時是 2、3、5 的倍數（最小兩位/三位數）
      var min2 = 30, min3 = 120;
      var ask3 = H.ri(0, 1) === 1;
      return H.mkQ(2, 'Aynı anda 2, 3 ve 5\'in katı olan "en küçük ' + (ask3 ? 'Çar' : 'iki') + ' basamaklı" sayı kaçtır?',
        String(ask3 ? min3 : min2),
        ask3 ? ['105', '110', '150'] : ['15', '20', '60'],
        'Aynı anda 2 ve 5\'in katı olduğu için birler basamağı 0 olmalıdır; ayrıca 3\'e tam bölünmesi gerektiğinden 30\'un katıdır, en küçük ' + (ask3 ? 'Üç basamaklı sayı 120\'dir' : 'İki basamaklı sayı 30\'dur') + '。',
        { mode: 'fill', trap: '2, 3 ve 5\'in ortak katlarının birler basamağı 0 olmalıdır' });
    },
    function () { // T16 [陷阱] 某區間內（如 30 至 60 之間）的倍數
      var n = H.pick([7, 8, 9]), lo = 30, hi = 60;
      var list = [];
      for (var v = lo; v <= hi; v++) if (v % n === 0) list.push(v);
      return H.mkQ(2, 'içinde ' + lo + ' ile ' + hi + ' arasındaki ' + n + ' sayısının tüm katlarının toplamı kaçtır?',
        String(list.reduce(function (a, b) { return a + b; }, 0)),
        [String(list[0] + list[list.length - 1]), String(list.reduce(function (a, b) { return a + b; }, 0) - list[0]), String(list.length)],
        'Koşula uyan katlar: ' + list.join(', ') + ', toplam = ' + list.join(' + ') + ' = ' + list.reduce(function (a, b) { return a + b; }, 0) + '。',
        { mode: 'fill', trap: 'Aralıktaki katlarda uç değerleri unutma veya adet yazma' });
    },
    function () { // T17 [陷阱] 質數概念預熱（只有 2 個因數的數 vs 1 只有 1 個因數）
      return H.mkQ(2, '“1” sayısının çarpan sayısı ile ilgili aşağıdakilerden hangisi “doğrudur”?',
        '1\'in yalnızca 1 tane çarpanı vardır (kendisi olan 1)', ['1\'in 2 tane çarpanı vardır', '1\'in hiç çarpanı yoktur', '1 diğer tam sayıların çarpanı değildir'],
        '1\'in yalnızca 1 çarpanı vardır; ayrıca 1, tüm pozitif tam sayıların en küçük çarpanıdır.', { mode: 'mc', trap: 'Tüm sayıların en az 2 çarpanı olduğunu sanma' });
    },
    function () { // T18 [陷阱] 既是 A 的因數，又是 B 的倍數
      var pack = H.pick([
        [36, 6, '6, 12, 18, 36', '6, 12, 18', '12, 18, 36', '1, 6, 12, 18, 36'],
        [48, 8, '8, 16, 24, 48', '8, 16, 24', '8, 16, 32, 48', '1, 8, 16, 24, 48'],
        [40, 5, '5, 10, 20, 40', '5, 10, 15, 20, 40', '5, 10, 20', '1, 5, 10, 20, 40']
      ]);
      return H.mkQ(2, 'Şu sayıları listeleyin: hem ' + pack[0] + ' sayısının çarpanı hem de ' + pack[1] + ' katı olanlar (tümü doğru olmalı):',
        pack[2], [pack[3], pack[4], pack[5]],
        'Önce ' + pack[0] + ' sayısının çarpanlarını bulun, ardından ' + pack[1] + ' ile tam bölünebilenleri seçin: ' + pack[2] + ' (sakın ' + pack[1] + ' ve ' + pack[0] + ' sayısının kendisini unutmayın!).',
        { mode: 'mc', trap: 'Çift koşullu eleme (uç değerler ve kendisi dahil)' });
    },
    function () { // T19 [高階] 數字卡組 3 的倍數（填方格求所有可能值之和）
      var d1 = H.ri(2, 7), d2 = H.ri(1, 8);
      var rem = (d1 + d2) % 3;
      var cands = [];
      for (var x = 0; x <= 9; x++) if ((d1 + d2 + x) % 3 === 0) cands.push(x);
      var maxX = cands[cands.length - 1];
      return H.mkQ(3, '(Düşündürücü Soru) Üç basamaklı « ' + d1 + '□' + d2 + ' » sayısı 3\'ün katıdır. □ kutusuna yazabileceğimiz «en büyük» rakam nedir? Yazılabilecek toplam kaç farklı rakam vardır?',
        'En büyük ' + maxX + ' eklenirse toplam ' + cands.length + ' tane',
        ['En büyük ' + (maxX - 3) + ' eklenirse toplam ' + (cands.length - 1) + ' tane', 'En büyük 9, toplam 3 tane', 'En büyük ' + maxX + ' eklenirse toplam ' + (cands.length - 1) + ' tane'],
        'Rakamları toplamı = ' + d1 + ' + ' + d2 + ' + □ toplamı 3\'ün katı olmalıdır; yazılabilecekler: ' + cands.join(', ') + ', en büyük ' + maxX + ' eklenirse toplam ' + cands.length + ' tane (onlar basamağına 0 da yazılabileceğine dikkat!).',
        { mode: 'mc', trap: 'Onlar basamağındaki kutuda 0\'ı saymayı unutma' });
    },
    function () { // T20 [高階] 分組活動因數篩選應用題
      var tot = H.pick([36, 42, 48]);
      var valid = getFactors(tot).filter(function (x) { return x >= 4 && x <= 10; });
      return H.mkQ(3, '(İşlemli Problem) Beden eğitimi dersinde ' + tot + ' öğrenci vardır. Öğretmen öğrencileri her grupta 4 ile 10 kişi arasında (4 ve 10 dahil) olacak ve kimse açıkta kalmayacak şekilde eşit gruplara ayırmak istiyor. Kaç farklı gruplama yolu vardır?',
        valid.length + ' farklı şekil', [(valid.length + 1) + ' farklı şekil', (valid.length - 1) + ' farklı şekil', getFactors(tot).length + ' farklı şekil'],
        'Her gruptaki kişi sayısı ' + tot + ' sayısının çarpanı olmalıdır; 4 ile 10 arasındaki çarpanlar: ' + valid.join(', ') + ', bu yüzden toplam ' + valid.length + ' farklı yol.',
        { mode: 'word', trap: 'Aralık kısıtlı çarpanla gruplama sorusu' });
    }
  ];

  // =========================================================================
  // 04. MATH-P4-04-HCFLCM：公倍數與公因數（L.C.M. 與 H.C.F.，20 種題型）
  // =========================================================================
  B.P4['MATH-P4-04-HCFLCM'] = [
    function () { // T01 求兩數的 H.C.F.（最大公因數）
      var pack = H.pick([[12, 18], [16, 24], [18, 27], [20, 30], [24, 36], [28, 42]]);
      var h = H.gcd(pack[0], pack[1]);
      return H.mkQ(1, 'Bulunuz: ' + pack[0] + ' ve ' + pack[1] + ' sayılarının en büyük ortak böleni (EBOB):',
        String(h), [String(lcm(pack[0], pack[1])), String(h / 2 || 1), String(h * 2)],
        pack[0] + ' ve ' + pack[1] + ' sayılarının ortak bölenlerinin en büyüğü ' + h + ' olur (sakın EKOK\'u hesaplamayın!).', { mode: 'fill' });
    },
    function () { // T02 求兩數的 L.C.M.（最小公倍數）
      var pack = H.pick([[6, 8], [6, 9], [8, 12], [9, 12], [10, 15], [12, 18]]);
      var l = lcm(pack[0], pack[1]);
      return H.mkQ(1, 'Bulunuz: ' + pack[0] + ' ve ' + pack[1] + ' sayılarının en küçük ortak katı (EKOK):',
        String(l), [String(H.gcd(pack[0], pack[1])), String(pack[0] * pack[1]), String(l * 2)],
        pack[0] + ' ve ' + pack[1] + ' sayılarının ilk ortak katı ' + l + '。', { mode: 'fill' });
    },
    function () { // T03 列出所有公因數（全對才給分）
      var pack = H.pick([
        [12, 18, '1, 2, 3, 6', '1, 2, 3', '2, 3, 6', '1, 2, 3, 6, 9'],
        [16, 24, '1, 2, 4, 8', '1, 2, 4', '2, 4, 8', '1, 2, 4, 8, 16'],
        [18, 30, '1, 2, 3, 6', '1, 2, 3, 5, 6', '2, 3, 6', '1, 3, 6']
      ]);
      return H.mkQ(1, 'Verilen ' + pack[0] + ' ve ' + pack[1] + ' sayılarının «tüm ortak bölenleri» (tümü doğru olmalı):',
        pack[2], [pack[3], pack[4], pack[5]],
        'Önce EBOB\'u bulun, ardından EBOB\'un tüm çarpanlarını yazın; bunlar tüm ortak bölenlerdir: ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T04 求頭三個公倍數（全對才給分）
      var pack = H.pick([[4, 6, 12], [6, 9, 18], [8, 12, 24], [6, 10, 30]]);
      var l = pack[2];
      return H.mkQ(1, 'Verilen ' + pack[0] + ' ve ' + pack[1] + ' sayılarının «ilk üç ortak katı» (tümü doğru olmalı):',
        l + ', ' + (l * 2) + ', ' + (l * 3),
        [(pack[0] * pack[1]) + ', ' + (pack[0] * pack[1] * 2) + ', ' + (pack[0] * pack[1] * 3),
         l + ', ' + (l + pack[1]) + ', ' + (l + 2 * pack[1]),
         (l / 2) + ', ' + l + ', ' + (l * 2)],
        'Tüm ortak katlar, EKOK\'un (' + l + ') katlarıdır: ' + l + ', ' + (l * 2) + ', ' + (l * 3) + '。', { mode: 'mc' });
    },
    function () { // T05 倍數關係的兩數（直接秒殺 H.C.F. 與 L.C.M.）
      var sm = H.pick([6, 8, 9, 12, 15]), bg = sm * H.ri(2, 4);
      return H.mkQ(1, 'Bilinen: ' + bg + ' ise ' + sm + ' sayısının katı ise, ' + sm + ' ve ' + bg + ' sayılarının EBOB ve EKOK\'u sırasıyla kaçtır?',
        'H.C.F. = ' + sm + '，L.C.M. = ' + bg,
        ['H.C.F. = ' + bg + '，L.C.M. = ' + sm, 'H.C.F. = 1，L.C.M. = ' + (sm * bg), 'H.C.F. = ' + (sm / 2) + '，L.C.M. = ' + bg],
        'Büyük sayı küçük sayının katı olduğunda: küçük sayı EBOB (' + sm + '), büyük sayı ise EKOK (' + bg + ')!', { mode: 'mc' });
    },
    function () { // T06 互質兩數（如 7 與 9，H.C.F.=1，L.C.M.=積）
      var pack = H.pick([[5, 8], [7, 9], [4, 9], [8, 9], [5, 12]]);
      return H.mkQ(1, pack[0] + ' ve ' + pack[1] + ' sayılarının EBOB ve EKOK\'u sırasıyla kaçtır?',
        'H.C.F. = 1，L.C.M. = ' + (pack[0] * pack[1]),
        ['H.C.F. = 0，L.C.M. = ' + (pack[0] * pack[1]), 'H.C.F. = ' + pack[0] + '，L.C.M. = ' + pack[1], 'H.C.F. = 1，L.C.M. = ' + (pack[0] + pack[1])],
        pack[0] + ' ve ' + pack[1] + ' sayılarının 1\'den büyük ortak böleni yoktur (aralarında asaldır), bu yüzden EBOB = 1, EKOK = iki sayının çarpımı = ' + (pack[0] * pack[1]) + '。', { mode: 'mc' });
    },
    function () { // T07 求某範圍內最大的公倍數
      var pack = H.pick([[6, 8, 24, 100], [8, 12, 24, 100], [6, 9, 18, 100], [10, 15, 30, 100]]);
      var l = pack[2], maxV = Math.floor(pack[3] / l) * l;
      return H.mkQ(1, '1 ile 100 arasında, ' + pack[0] + ' ve ' + pack[1] + ' sayılarının en büyük ortak katı kaçtır?',
        String(maxV), [String(l), String(maxV - l), String(maxV + l)],
        'L.C.M. = ' + l + '；100 ÷ ' + l + ' = ' + Math.floor(100 / l) + ' … ' + (100 % l) + ', en büyük ortak kat = ' + l + ' × ' + Math.floor(100 / l) + ' = ' + maxV + '。', { mode: 'fill' });
    },
    function () { // T08 已知 L.C.M. 求第 k 個公倍數
      var l = H.pick([12, 15, 18, 24]), k = H.ri(3, 6);
      return H.mkQ(1, 'İki sayının en küçük ortak katı (EKOK) ' + l + ' olup bu iki sayının ' + k + ' . ortak katı kaçtır?',
        String(l * k), [String(l + k), String(l * (k - 1)), String(l * (k + 1))],
        'İstenen ' + k + ' . ortak kat = EKOK × ' + k + ' = ' + l + ' × ' + k + ' = ' + (l * k) + '。', { mode: 'fill' });
    },
    function () { // T09 已知 H.C.F. 求所有公因數個數
      var h = H.pick([12, 16, 18, 20]), fs = getFactors(h);
      return H.mkQ(1, 'A ve B sayılarının en büyük ortak böleni (EBOB) ' + h + ' ise, A ve B sayılarının toplam kaç tane ortak böleni vardır?',
        fs.length + ' tane', [(fs.length - 1) + ' tane', (fs.length + 1) + ' tane', '1 adet'],
        'İki sayının tüm ortak bölenleri, EBOB\'un (' + h + ') tüm çarpanlarıdır: ' + fs.join(', ') + ', toplam ' + fs.length + ' tane vardır.', { mode: 'fill' });
    },
    function () { // T10 同時開出巴士（L.C.M. 基本應用）
      var pack = H.pick([[12, 18, 36], [10, 15, 30], [8, 12, 24], [15, 20, 60]]);
      return H.mkQ(1, 'A numaralı otobüs her ' + pack[0] + ' dakikada bir, B numaralı otobüs ise her ' + pack[1] + ' dakikada bir kalkmaktadır. İki otobüs saat 08:00\'de aynı anda hareket ettiğine göre, en erken kaç dakika sonra tekrar aynı anda hareket ederler?',
        pack[2] + ' dakika', [H.gcd(pack[0], pack[1]) + ' dakika', (pack[0] + pack[1]) + ' dakika', (pack[2] * 2) + ' dakika'],
        'Tekrar aynı anda hareket etmelerini bulmak için EKOK(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' dakika.', { mode: 'fill' });
    },
    function () { // T11 剪成最長等長小段（H.C.F. 基本應用）
      var pack = H.pick([[24, 36, 12], [18, 30, 6], [20, 28, 4], [32, 48, 16]]);
      return H.mkQ(1, 'Kırmızı ve mavi iki kurdelenin uzunlukları sırasıyla ' + pack[0] + ' cm ve ' + pack[1] + ' cm\'dir. Her iki kurdele de hiç artmayacak şekilde eşit uzunlukta parçalara kesilecektir. Her bir parça en fazla kaç cm olabilir?',
        pack[2] + ' cm', [lcm(pack[0], pack[1]) + ' cm', (pack[2] / 2) + ' cm', (pack[1] - pack[0]) + ' cm'],
        'En uzun parça boyunu bulmak için EBOB(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' cm。', { mode: 'fill' });
    },
    function () { // T12 判斷是否公倍數／公因數概念
      return H.mkQ(1, 'Herhangi iki pozitif tam sayı için aşağıdakilerden hangisi kesinlikle doğrudur?',
        'En küçük ortak bölen kesinlikle 1\'dir, en büyük ortak kat yoktur',
        ['En büyük ortak kat kesinlikle iki sayının çarpımıdır', 'En küçük ortak kat her zaman en büyük ortak bölenden küçüktür', 'İki sayının ortak böleni kesinlikle 1 olamaz'],
        '1 her sayının çarpanıdır, bu yüzden en küçük ortak bölen kesinlikle 1\'dir; katlar ise sonsuza kadar uzandığı için en büyük ortak kat yoktur.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] H.C.F. 應用問「共可剪成多少段」而非「每段幾長」！
      var pack = H.pick([[24, 36, 12], [18, 27, 9], [30, 45, 15], [20, 32, 4]]);
      var seg = (pack[0] / pack[2]) + (pack[1] / pack[2]);
      return H.mkQ(2, 'Uzunlukları sırasıyla ' + pack[0] + ' cm ve ' + pack[1] + ' cm olan iki tahta çubuk, artmayacak şekilde en uzun ve eşit parçalara kesiliyor. «Toplam kaç parça elde edilir?» (Dikkat: sorulan parça sayısıdır!)',
        seg + ' parça', [pack[2] + ' parça', (pack[0] / pack[2]) + ' parça', (pack[1] / pack[2]) + ' parça'],
        'En uzun parça = EBOB(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' cm; toplam parça sayısı = ' + pack[0] + ' ÷ ' + pack[2] + ' + ' + pack[1] + ' ÷ ' + pack[2] + ' = ' + (pack[0] / pack[2]) + ' + ' + (pack[1] / pack[2]) + ' = ' + seg + ' parça (sadece EBOB\'u yazmayın!).',
        { mode: 'fill', trap: 'EBOB probleminde parça sayısı yerine parça uzunluğunu yazma hatası' });
    },
    function () { // T14 [陷阱] L.C.M. 結合具體鐘面時間（幾時幾分再次同時響）
      var pack = H.pick([[12, 15, 60, '9:00'], [10, 12, 60, '9:00'], [15, 20, 60, '9:00'], [15, 18, 90, '9:30']]);
      return H.mkQ(2, 'A zili her ' + pack[0] + ' dakikada bir, B zili ise her ' + pack[1] + ' dakikada bir çalmaktadır. İki zil sabah 08:00\'de aynı anda çaldığına göre, bir sonraki kez saat kaçta aynı anda çalarlar?',
        'Öğleden önce ' + pack[3], ['Sabah 08: ' + (pack[0] + pack[1]), 'Sabah 08: ' + pack[1], 'Sabah 10:00'],
        'L.C.M.(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' dakika; sabah 08:00\'e ' + pack[2] + ' dakika eklenirse = sabah ' + pack[3] + '。',
        { mode: 'mc', trap: 'EKOK\'u saat ve dakikaya çevirme' });
    },
    function () { // T15 [陷阱] 用長方形瓷磚拼最小正方形（L.C.M. 求邊長 vs 所需塊數！）
      var pack = H.pick([[6, 8, 24], [6, 9, 18], [4, 6, 12], [8, 12, 24]]);
      var side = pack[2], blocks = (side / pack[0]) * (side / pack[1]);
      return H.mkQ(2, 'Boyutları ' + pack[1] + ' cm, genişliği ' + pack[0] + ' cm olan dikdörtgen etiketler üst üste gelmeden birleştirilerek en küçük bir kare oluşturulacaktır. Bunun için en az kaç tane etiket gerekir?',
        blocks + ' tane', [side + ' tane', ((side / pack[0]) + (side / pack[1])) + ' tane', (blocks * 2) + ' tane'],
        'Karenin en küçük kenar uzunluğu = EKOK(' + pack[0] + ', ' + pack[1] + ') = ' + side + ' cm; uzun kenara ' + (side / pack[1]) + ' adet, kısa kenara ' + (side / pack[0]) + ' adet gerekir, toplam ' + (side / pack[1]) + ' × ' + (side / pack[0]) + ' = ' + blocks + ' adet (doğrudan kenar uzunluğu olan ' + side + '!)。',
        { mode: 'fill', trap: 'EKOK ile kare oluşturmada iki kenardaki adetleri çarpmayı unutma' });
    },
    function () { // T16 [陷阱] 同時分兩種禮物（問最多分給幾位小朋友，以及每人分得幾件）
      var pack = H.pick([[24, 32, 8], [18, 24, 6], [30, 42, 6], [28, 35, 7]]);
      var kids = pack[2], each = (pack[0] / kids) + (pack[1] / kids);
      return H.mkQ(2, 'Öğretmen ' + pack[0] + ' şeker ve ' + pack[1] + ' bisküviyi hiç artmayacak şekilde mümkün olan en fazla sayıda öğrenciye eşit olarak dağıtıyor. Her bir öğrenci toplam kaç tane şeker ve bisküvi alır?',
        each + ' adet', [kids + ' adet', (pack[0] / kids) + ' adet', (pack[1] / kids) + ' adet'],
        'En fazla kişi sayısı = EBOB(' + pack[0] + ', ' + pack[1] + ') = ' + kids + ' kişi; her birine ' + (pack[0] / kids) + ' şeker + ' + (pack[1] / kids) + ' bisküvi = ' + each + ' adet alınabilir.',
        { mode: 'fill', trap: 'Kişi sayısı yerine kişi başı toplam adedi sorma' });
    },
    function () { // T17 [陷阱] 餘數相同（除以 A 和 B 均餘 1，求最小數）
      var pack = H.pick([[4, 6, 12], [6, 8, 24], [5, 6, 30], [6, 9, 18]]);
      var ans = pack[2] + 1;
      return H.mkQ(2, 'Bir torbada 10\'dan fazla bilye vardır. Bu bilyeler ' + pack[0] + ' kişiye de, ' + pack[1] + ' kişiye de eşit paylaştırıldığında her seferinde «1 bilye artmaktadır». Bu torbada en az kaç bilye vardır?',
        ans + ' tane', [pack[2] + ' tane', (pack[2] - 1) + ' tane', (pack[0] * pack[1] + 1) + ' tane'],
        'Önce EKOK(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' bulup artan 1 bilyeyi ekleyelim: ' + ans + ' tanedir.',
        { mode: 'fill', trap: 'Aynı kalanlı problemlerde EKOK + kalan gerekir' });
    },
    function () { // T18 [陷阱] 兩數都是大於 1 的數，已知其中一數和 H.C.F.／L.C.M. 反推另一數
      var pack = H.pick([[12, 18, 6, 36], [8, 12, 4, 24], [10, 15, 5, 30], [16, 24, 8, 48]]);
      return H.mkQ(2, 'Birinci sayı ' + pack[0] + ', birinci ve ikinci sayının EBOB\'u ' + pack[2] + ', EKOK\'u ise ' + pack[3] + ' olduğuna göre ikinci sayı kaçtır?',
        String(pack[1]), [String(pack[3] - pack[0]), String(pack[2] * 2), String(pack[3] / 2)],
        '«1. sayı × 2. sayı = EBOB × EKOK» kuralından: 2. sayı = ' + pack[2] + ' × ' + pack[3] + ' ÷ ' + pack[0] + ' = ' + pack[1] + '。',
        { mode: 'fill', trap: 'Bilinmeyeni ters işlemle bulma (iki sayının çarpımı = EBOB × EKOK)' });
    },
    function () { // T19 [高階] 日曆值日遇合（每隔 N 天 ＝ 週期 N＋1？小心港式「每 N 天一次」語意）
      var pack = H.pick([[4, 6, 12], [6, 8, 24], [3, 5, 15], [4, 5, 20]]);
      var startDay = H.ri(1, 5), nextDay = startDay + pack[2];
      return H.mkQ(3, '(İşlemli Problem) Emir her ' + pack[0] + ' günde bir, Zeynep ise her ' + pack[1] + ' günde bir kütüphaneye gitmektedir. İkisi birlikte Mayıs ayının ' + startDay + ' . günü kütüphaneye gittiklerine göre, Mayıs ayının kaçıncı günü tekrar kütüphanede karşılaşırlar?',
        'Mayıs ' + nextDay + ' . gün', ['Mayıs ' + pack[2] + ' . gün', 'Mayıs ' + (startDay + pack[0] + pack[1]) + ' . gün', 'Mayıs ' + (nextDay - 1) + ' . gün'],
        'L.C.M.(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' gün; Mayıs ' + startDay + ' . günden itibaren ' + pack[2] + ' gün eklenirse = Mayıs ' + nextDay + ' . gün (sakın doğrudan ' + pack[2] + ' . gün deyip başlangıç tarihini eklemeyi unutmayın ' + startDay + '!)。',
        { mode: 'word', trap: 'Tarih hesaplamada başlangıç gününü eklemeyi unutma' });
    },
    function () { // T20 [高階] 長方形剪成最大相同正方形（無剩餘，求剪出個數）
      var pack = H.pick([[36, 24, 12], [45, 30, 15], [40, 24, 8], [48, 36, 12]]);
      var side = pack[2], cnt = (pack[0] / side) * (pack[1] / side);
      return H.mkQ(3, '(İşlemli Problem) Uzunluğu ' + pack[0] + ' cm, genişliği ' + pack[1] + ' cm olan dikdörtgen renkli kâğıt, hiç artmayacak şekilde eşit ve en büyük alanlı karelere kesilecektir. Toplam kaç tane kare elde edilir?',
        cnt + ' tane', [side + ' tane', ((pack[0] / side) + (pack[1] / side)) + ' tane', (cnt * 2) + ' tane'],
        'Karenin en büyük kenar uzunluğu = EBOB(' + pack[0] + ', ' + pack[1] + ') = ' + side + ' cm; uzun kenardan ' + (pack[0] / side) + ' adet, kısa kenardan ' + (pack[1] / side) + ' adet kesilir, toplam ' + (pack[0] / side) + ' × ' + (pack[1] / side) + ' = ' + cnt + ' tane.',
        { mode: 'word', trap: 'Dikdörtgenden en büyük kareleri kesme (EBOB ile kenar bulup adet hesaplama)' });
    }
  ];

  // =========================================================================
  // 05. MATH-P4-05-DISTRIB：四則混合計算（二）與乘法分配性質（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-05-DISTRIB'] = [
    function () { // T01 先乘後加
      var a = H.ri(18, 45), b = H.ri(6, 12), c = H.ri(4, 9), ans = a + b * c;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' + ' + b + ' × ' + c + ' =',
        String(ans), [String((a + b) * c), String(ans + 10), String(ans - b)],
        'Önce çarpma ve bölme, sonra toplama ve çıkarma: ' + a + ' + ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 先除後減
      var d = H.ri(4, 9), q = H.ri(6, 14), b = d * q, a = H.ri(q + 15, q + 45), ans = a - q;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' − ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(Math.round((a - b) / d) || ans + 5), String(a + q), String(ans + 2)],
        'Önce bölme işlemini yapın: ' + b + ' ÷ ' + d + ' = ' + q + ', sonra ' + a + ' − ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 括號優先（先加後乘）
      var a = H.ri(12, 26), b = H.ri(8, 19), c = H.ri(4, 8), ans = (a + b) * c;
      return H.mkQ(1, 'Hesaplayın: (' + a + ' + ' + b + ') × ' + c + ' =',
        String(ans), [String(a + b * c), String(a * c + b), String(ans + c)],
        'Önce parantez içi yapılır: ' + a + ' + ' + b + ' = ' + (a + b) + ', ardından çarpı ' + c + ' , sonuç ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 括號優先（先減後除）
      var d = H.ri(4, 9), q = H.ri(7, 16), b = H.ri(14, 32), a = d * q + b;
      return H.mkQ(1, 'Hesaplayın: (' + a + ' − ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(Math.max(1, q - 2)), String(d * q)],
        'Önce parantez içi yapılır: ' + a + ' − ' + b + ' = ' + (a - b) + ', ardından şu sayıya bölün: ' + d + ' , sonuç ' + q + '。', { mode: 'fill' });
    },
    function () { // T05 雙乘相加（兩組乘法同時算）
      var a = H.ri(6, 12), b = H.ri(5, 9), c = H.ri(4, 11), d = H.ri(3, 8);
      var ans = a * b + c * d;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' × ' + b + ' + ' + c + ' × ' + d + ' =',
        String(ans), [String((a * b + c) * d), String(ans + 10), String(Math.abs(a * b - c * d))],
        'Önce iki taraftaki çarpmayı yapın: ' + (a * b) + ' + ' + (c * d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 乘法分配律正向展開 (a + b) × c
      var a = H.pick([20, 30, 40, 50]), b = H.ri(2, 6), c = H.ri(4, 8);
      return H.mkQ(1, 'Çarpmanın dağılma özelliğine göre, (' + a + ' + ' + b + ') × ' + c + ' ifadesi aşağıdakilerden hangisine eşittir?',
        a + ' × ' + c + ' + ' + b + ' × ' + c,
        [a + ' × ' + c + ' + ' + b, a + ' + ' + b + ' × ' + c, a + ' × ' + b + ' + ' + c],
        'Çarpmanın dağılma özelliği: parantez içindeki her terim ayrı ayrı şu sayıyla çarpılmalıdır: ' + c + ', yani ' + a + ' × ' + c + ' + ' + b + ' × ' + c + '。', { mode: 'mc' });
    },
    function () { // T07 乘法分配律逆向抽出公因數（加法湊 100）
      var c = H.ri(13, 39), a = H.ri(23, 67), b = 100 - a, ans = c * 100;
      return H.mkQ(1, 'Çarpmanın dağılma özelliğini kullanarak pratik hesaplama: ' + c + ' × ' + a + ' + ' + c + ' × ' + b + ' =',
        String(ans), [String(c * 10), String(ans + c), String(c * (a - b) > 0 ? c * (a - b) : ans - 100)],
        'Ortak çarpan parantezine alın: ' + c + '：' + c + ' × (' + a + ' + ' + b + ') = ' + c + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 乘法分配律逆向抽出公因數（減法湊 100）
      var c = H.ri(14, 48), b = H.ri(17, 45), a = 100 + b, ans = c * 100;
      return H.mkQ(1, 'Çarpmanın dağılma özelliğini kullanarak pratik hesaplama: ' + c + ' × ' + a + ' − ' + c + ' × ' + b + ' =',
        String(ans), [String(c * 10), String(ans + 100), String(c * (a + b))],
        'Ortak çarpan parantezine alın: ' + c + '：' + c + ' × (' + a + ' − ' + b + ') = ' + c + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 拆數巧算（× 101 或 × 102）
      var k = H.pick([101, 102]), a = H.ri(23, 68), ans = a * k;
      return H.mkQ(1, 'Çarpmanın dağılma özelliğini kullanarak pratik hesaplayın: ' + a + ' × ' + k + ' =',
        String(ans), [String(a * 100 + 1), String(a * 100 + (k - 100)), String(ans + 10)],
        'verilen ' + k + ' yerine (100 + ' + (k - 100) + ')：' + a + ' × 100 + ' + a + ' × ' + (k - 100) + ' = ' + (a * 100) + ' + ' + (a * (k - 100)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 拆數巧算（× 99 或 × 98）
      var k = H.pick([99, 98]), a = H.ri(21, 56), ans = a * k;
      return H.mkQ(1, 'Çarpmanın dağılma özelliğini kullanarak pratik hesaplayın: ' + a + ' × ' + k + ' =',
        String(ans), [String(a * 100 - 1), String(a * 100 + a * (100 - k)), String(ans - 10)],
        'verilen ' + k + ' yerine (100 - ' + (100 - k) + ')：' + a + ' × 100 − ' + a + ' × ' + (100 - k) + ' = ' + (a * 100) + ' − ' + (a * (100 - k)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 連減性質（a － b － c ＝ a － (b ＋ c)）
      var b = H.ri(34, 68), c = 100 - b, a = H.ri(235, 485), ans = a - 100;
      return H.mkQ(1, 'Pratik hesap: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        'İki sayıyı art arda çıkarmak, toplamlarını çıkarmaya eşittir: ' + a + ' − (' + b + ' + ' + c + ') = ' + a + ' − 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 兩步購物綜合列式
      var name = H.pick(H.NAMES), p1 = H.ri(14, 28), p2 = H.ri(8, 16), qty = H.ri(3, 6);
      var tot = (p1 + p2) * qty;
      return H.mkQ(1, name + ' Kırtasiyeden ' + qty + ' set kırtasiye alındı; her sette ' + p1 + ' TL\'lik bir defter ve ' + p2 + ' TL\'lik bir kalem var. Toplam kaç TL ödenmelidir? (Parantezli işlem kurun)',
        tot + ' TL', [(p1 + p2 * qty) + ' TL', (p1 * qty + p2) + ' TL', (tot + p2) + ' TL'],
        'İşlem: (' + p1 + ' + ' + p2 + ') × ' + qty + ' = ' + (p1 + p2) + ' × ' + qty + ' = ' + tot + ' TL.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 隱藏「× 1」的分配律（a × 99 ＋ a）
      var a = H.ri(24, 69), ans = a * 100;
      return H.mkQ(2, 'Pratik hesap: ' + a + ' × 99 + ' + a + ' = (Dikkat: sondaki ' + a + ' şuna eşittir: ' + a + ' × 1!)',
        String(ans), [String(a * 99), String(a * 99 + 1), String(a * 101)],
        a + ' × 99 + ' + a + ' × 1 = ' + a + ' × (99 + 1) = ' + a + ' × 100 = ' + ans + '。',
        { mode: 'fill', trap: 'Dağılma özelliğinde gizli ×1 terimi' });
    },
    function () { // T14 [陷阱] 同級乘除切勿亂加括號湊整！（如 72 ÷ 8 × 9 ≠ 72 ÷ 72）
      var a = H.pick([48, 56, 64, 72]), b = 8, c = H.ri(3, 6);
      var ans = (a / b) * c;
      return H.mkQ(2, 'Hesaplayınız: ' + a + ' ÷ ' + b + ' × ' + c + ' = (Dikkat: çarpma ve bölme aynı önceliktedir, soldan sağa yapılmalıdır!)',
        String(ans), [String(Math.max(1, Math.round(a / (b * c)))), String(a * c / b + 2), String(a / b + c)],
        'Çarpma ve bölme aynı öncelikte olduğundan soldan sağa hesaplanmalıdır: ' + a + ' ÷ ' + b + ' = ' + (a / b) + ', ardından çarpı ' + c + ' , sonuç ' + ans + ' (önce çarpma sonra bölme yapılamaz!).',
        { mode: 'fill', trap: 'Aynı öncelikteki çarpma ve bölmede yanlışlıkla sağdaki çarpmayı önce yapma' });
    },
    function () { // T15 [陷阱] 加減同級湊整陷阱（a － b ＋ c ≠ a － (b ＋ c)）
      var a = H.ri(140, 190), b = H.ri(35, 55), c = H.ri(25, 45);
      var ans = a - b + c;
      return H.mkQ(2, 'Hesaplayınız: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - (b + c)), String(a + b + c), String(ans + 10)],
        'Toplama ve çıkarma aynı önceliktedir, soldan sağa yapılır: ' + a + ' − ' + b + ' = ' + (a - b) + ' olduğunu buluruz; sonra ' + c + ' , sonuç ' + ans + ' (sakın + ' + c + ' terimini çıkarma parantezinin içine alıp eksiye dönüştürmeyin!).',
        { mode: 'fill', trap: 'a - b + c ifadesini yanlışlıkla a - (b + c) sanma' });
    },
    function () { // T16 [陷阱] 除法沒有「除數分配律」！
      return H.mkQ(2, 'Aşağıdaki işlemlerden hangisinin sol ve sağ tarafları \'eşit değildir\'? (Dikkat: Bölmede bölen dağıtılamaz!)',
        '120 ÷ (4 + 6) = 120 ÷ 4 + 120 ÷ 6',
        ['(40 + 60) ÷ 5 = 40 ÷ 5 + 60 ÷ 5', '25 × (4 + 8) = 25 × 4 + 25 × 8', '180 ÷ 6 ÷ 3 = 180 ÷ (6 × 3)'],
        '120 ÷ (4 + 6) = 120 ÷ 10 = 12, ancak 120 ÷ 4 + 120 ÷ 6 = 30 + 20 = 50; ikisi kesinlikle eşit değildir!',
        { mode: 'mc', trap: 'Bölene yanlışlıkla dağılma özelliği uygulama' });
    },
    function () { // T17 [陷阱] 連除性質巧算（a ÷ b ÷ c ＝ a ÷ (b × c)）
      var k = H.ri(4, 15), a = k * 20;
      return H.mkQ(2, 'Ardışık bölme özelliğini kullanarak pratik hesaplayın: ' + a + ' ÷ 4 ÷ 5 =',
        String(k), [String(k * 5), String(k * 4), String(k * 20)],
        'İki sayıya art arda bölmek, bu iki sayının çarpımına bölmeye eşittir: ' + a + ' ÷ (4 × 5) = ' + a + ' ÷ 20 = ' + k + '。',
        { mode: 'fill', trap: 'Ardışık bölmede bölenleri çıkarma veya önce sondakine bölme hatası' });
    },
    function () { // T18 [陷阱] 括號決定結果（問哪道列式才正確）
      var tot = H.ri(80, 120), spent = H.ri(24, 44), days = 4;
      return H.mkQ(2, 'Emir\'in başlangıçta ' + tot + ' TL\'si vardı. Kitap almak için ' + spent + ' TL harcadıktan sonra kalan parasını ' + days + ' güne eşit olarak harçlık diye böldü. Günlük harçlığını doğru bulan işlem hangisidir?',
        '(' + tot + ' − ' + spent + ') ÷ ' + days,
        [tot + ' − ' + spent + ' ÷ ' + days, tot + ' ÷ ' + days + ' − ' + spent, '(' + tot + ' + ' + spent + ') ÷ ' + days],
        'Önce kalan para bulunmalı (çıkarma paranteze alınmalı), sonra şu sayıya bölünmeli: ' + days + '：(' + tot + ' − ' + spent + ') ÷ ' + days + '。',
        { mode: 'mc', trap: 'Tek işlemde parantez koymayı unutma (yanlış işlem 0 puan alır)' });
    },
    function () { // T19 [高階] 必須用括號列式的兩步找回／均分應用題
      var name = H.pick(H.NAMES), paid = 200, p = H.ri(18, 28), q = H.ri(4, 6);
      var rem = paid - p * q;
      var friends = 2;
      if (rem % 2 !== 0) { p += 1; rem = paid - p * q; }
      var each = rem / friends;
      return H.mkQ(3, '(İşlemli problem, mutlaka parantez kullanın) ' + name + ' Yanındaki 200 TL ile ' + q + ' kutu bisküvi aldı (her kutusu ' + p + ' TL\'lik boya kalemi alındı ve kalan para 2 kız kardeşe eşit paylaştırıldı. Her bir kız kardeş kaç TL alır?',
        each + ' TL', [rem + ' TL', (paid - p * q / 2) + ' TL', (each + 5) + ' TL'],
        'İşlem: (200 - ' + p + ' × ' + q + ') ÷ 2 = (200 − ' + (p * q) + ') ÷ 2 = ' + rem + ' ÷ 2 = ' + each + ' TL.',
        { mode: 'word', trap: 'Parantez kullanarak işlem yazılmalıdır (yoksa önce bölme sonra çıkarma yapılıp hata olur)' });
    },
    function () { // T20 [高階] 乘法分配律變式（雙倍轉換：36×28 ＋ 72×36）
      var c = H.ri(12, 29), a = H.ri(24, 46), halfB = (100 - a) / 2;
      if ((100 - a) % 2 !== 0) { a += 1; halfB = (100 - a) / 2; }
      var ans = c * 100;
      return H.mkQ(3, '(İleri düzey pratik hesap) Uzun uzun çarpmadan çarpmanın dağılma özelliğiyle hesaplayın: ' + c + ' × ' + a + ' + ' + (2 * c) + ' × ' + halfB + ' =',
        String(ans), [String(c * (a + halfB)), String(ans + c), String(ans * 2)],
        'verilen ' + (2 * c) + ' × ' + halfB + ' yerine şunu yazın: ' + c + ' × (2 × ' + halfB + ') = ' + c + ' × ' + (2 * halfB) + '; sonra ortak çarpanı çıkarın: ' + c + '：' + c + ' × (' + a + ' + ' + (2 * halfB) + ') = ' + c + ' × 100 = ' + ans + '!',
        { mode: 'word', trap: 'Kat dönüşümünden sonra çarpmanın dağılma özelliğini kullanma' });
    }
  ];

  // =========================================================================
  // 06. MATH-P4-06-IMPROPER：真分數、假分數與帶分數互化（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-06-IMPROPER'] = [
    function () { // T01 分類真分數
      var d = H.ri(5, 11), n = H.ri(2, d - 1);
      return H.mkQ(1, 'Aşağıdaki kesirlerden hangisi \'basit kesir\'dir?',
        n + '/' + d, [d + '/' + d, (d + 2) + '/' + d, '1 tam 1/' + d],
        'Basit kesrin payı paydasından küçük olmalıdır (değeri 1\'den küçüktür); yalnızca ' + n + '/' + d + ' uygundur.', { mode: 'mc' });
    },
    function () { // T02 分類假分數（含分子等於分母！）
      var d = H.ri(4, 9), n = d + H.ri(1, 5);
      return H.mkQ(1, 'Aşağıdaki kesirlerden hangisi \'bileşik kesir\'dir?',
        n + '/' + d, [(d - 1) + '/' + d, '2 tam 1/' + d, '1/' + d],
        'Bileşik kesrin payı paydasına eşit veya paydasından büyüktür (değeri ≥ 1), bu nedenle ' + n + '/' + d + ' bileşik kesirdir.', { mode: 'mc' });
    },
    function () { // T03 帶分數化假分數
      var w = H.ri(2, 6), d = H.ri(3, 9), r = H.ri(1, d - 1);
      var num = w * d + r;
      return H.mkQ(1, 'Tam sayılı kesir olan \'' + w + ' tam ' + r + '/' + d + '\' ifadesini bileşik kesre çevirin:',
        num + '/' + d, [(w * r + d) + '/' + d, (w + r) + '/' + d, (num + 1) + '/' + d],
        'Pay = Tam kısım × Payda + Eski pay = ' + w + ' × ' + d + ' + ' + r + ' = ' + num + ', payda değişmez, sonuç: ' + num + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T04 假分數化帶分數
      var d = H.ri(4, 9), w = H.ri(2, 6), r = H.ri(1, d - 1);
      while (H.gcd(r, d) !== 1) r = 1;
      var num = w * d + r;
      return H.mkQ(1, 'Bileşik kesir olan \'' + num + '/' + d + '\' ifadesini tam sayılı kesre çevirin:',
        w + ' tam ' + r + '/' + d, [(w - 1) + ' tam ' + (r + d) + '/' + d, r + ' tam ' + w + '/' + d, (w + 1) + ' tam ' + r + '/' + d],
        num + ' ÷ ' + d + ' = ' + w + ' … ' + r + ', bölüm tam kısım, kalan pay olur; sonuç: ' + w + ' tam ' + r + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T05 假分數化整數（剛好整除）
      var d = H.ri(3, 9), w = H.ri(3, 8), num = d * w;
      return H.mkQ(1, 'Bileşik kesir olan \'' + num + '/' + d + '\' ifadesini tam sayıya çevirin:',
        String(w), [w + '/' + d, String(w + 1), String(w - 1)],
        num + ' ÷ ' + d + ' = ' + w + ' (kalansız), tam olarak şu tam sayıya eşittir: ' + w + '。', { mode: 'fill' });
    },
    function () { // T06 整數化指定分母的假分數
      var w = H.ri(3, 7), d = H.ri(4, 9);
      return H.mkQ(1, 'Tam sayı olan \'' + w + '\' sayısını paydası ' + d + ' olan bir bileşik kesir olarak yazın:',
        (w * d) + '/' + d, [w + '/' + d, (w + d) + '/' + d, (w * d + 1) + '/' + d],
        '1 = ' + d + '/' + d + ', dolayısıyla ' + w + ' = ' + (w * d) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T07 帶分數包含多少個單位分數（1/d）
      var w = H.ri(2, 5), d = H.ri(4, 8), r = H.ri(1, d - 1);
      var cnt = w * d + r;
      return H.mkQ(1, '"' + w + ' tam ' + r + '/' + d + '\' kesrinin içinde toplam kaç tane 1/' + d + '?',
        cnt + ' tane', [(w + r) + ' tane', (w * d) + ' tane', r + ' tane'],
        'Önce bileşik kesre çevirin: ' + cnt + '/' + d + ', yani toplam ' + cnt + ' tane 1/' + d + '。', { mode: 'fill' });
    },
    function () { // T08 帶分數拆分成「整數 ＋ 真分數」
      var w = H.ri(3, 8), d = H.ri(5, 9), r = H.ri(1, d - 1);
      return H.mkQ(1, '"' + w + ' tam ' + r + '/' + d + '\' aşağıdakilerden hangisine eşittir?',
        w + ' + ' + r + '/' + d, [w + ' × ' + r + '/' + d, w + ' − ' + r + '/' + d, w + ' ÷ ' + r + '/' + d],
        'Tam sayılı kesir, tam kısma basit kesir kısmının \'eklenmesini\' ifade eder; yani ' + w + ' + ' + r + '/' + d + ' (çarpma değildir!).', { mode: 'mc' });
    },
    function () { // T09 數線上假分數的位置（兩整數之間）
      var d = H.ri(4, 7), w = H.ri(2, 5), r = H.ri(1, d - 1), num = w * d + r;
      return H.mkQ(1, 'Bileşik kesir olan \'' + num + '/' + d + '\' hangi iki ardışık tam sayı arasındadır?',
        w + ' ve ' + (w + 1), [(w - 1) + ' ve ' + w, (w + 1) + ' ve ' + (w + 2), '0 ile 1'],
        num + '/' + d + ' = ' + w + ' tam ' + r + '/' + d + ', şundan büyük: ' + w + ' , ve şundan küçüktür: ' + (w + 1) + '。', { mode: 'mc' });
    },
    function () { // T10 比較帶分數與假分數大小
      var d = H.ri(4, 7), w = H.ri(2, 5), r = H.ri(1, d - 2);
      var leftNum = w * d + r, rightNum = leftNum + 1;
      return H.mkQ(1, 'Karşılaştırın: \'' + w + ' tam ' + r + '/' + d + '\' ile \'' + rightNum + '/' + d + ' » sayılarından hangisi daha büyüktür?',
        rightNum + '/' + d + ' daha büyüktür', [w + ' tam ' + r + '/' + d + ' daha büyüktür', 'İkisi eşittir', 'Karşılaştırılamaz'],
        w + ' tam ' + r + '/' + d + ' = ' + leftNum + '/' + d + ' ＜ ' + rightNum + '/' + d + '。', { mode: 'mc' });
    },
    function () { // T11 假分數化帶分數並約至最簡
      var w = H.ri(2, 5), half = H.ri(2, 5), d = half * 2, num = w * d + half;
      return H.mkQ(1, 'Bileşik kesir olan \'' + num + '/' + d + '\' kesrini tam sayılı kesre çevirin ve en sade hâline getirin:',
        w + ' tam 1/2', [w + ' tam ' + half + '/' + d, (w + 1) + ' tam 1/2', w + ' tam 1/' + d],
        num + ' ÷ ' + d + ' = ' + w + ' … ' + half + ' → ' + w + ' tam ' + half + '/' + d + ', sadeleştirince en sade hâli: ' + w + ' tam 1/2.', { mode: 'fill' });
    },
    function () { // T12 除法寫成分數形式（a ÷ b ＝ a/b）
      var d = H.ri(4, 7), w = H.ri(2, 4), r = 1, a = w * d + r;
      return H.mkQ(1, 'verilen ' + a + ' adet pizza ' + d + ' öğrenciye eşit olarak paylaştırılıyor. Her öğrenci kaç pizza alır? (Tam sayılı kesir olarak yazın)',
        w + ' tam ' + r + '/' + d + ' tane', [d + '/' + a + ' tane', (w + 1) + ' tane', w + ' tam ' + d + '/' + r + ' tane'],
        a + ' ÷ ' + d + ' = ' + a + '/' + d + ' = ' + w + ' tam ' + r + '/' + d + ' tane.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 分子等於分母（如 7/7）是真分數還是假分數？
      var d = H.ri(5, 12);
      return H.mkQ(2, '“' + d + '/' + d + '\' hangi tür kesirdir?',
        'Bileşik kesir', ['Basit kesir', 'Tam sayılı kesir', 'Ne basit kesir ne de bileşik kesirdir'],
        'Bileşik kesrin tanımı \'payı paydasından büyük veya paydasına 【eşit】 olan kesir\'dir (değeri ≥ 1), bu yüzden ' + d + '/' + d + ' (= 1) bileşik kesirdir!',
        { mode: 'mc', trap: 'Payı paydasına eşit olan kesri basit kesir sanma' });
    },
    function () { // T14 [陷阱] 未知數使分數成真／假分數（最大真分數與最小假分數）
      var d = H.ri(6, 13);
      return H.mkQ(2, 'Eğer \'a/' + d + '\' en büyük basit kesir ve \'b/' + d + '\' en küçük bileşik kesir ise (a ve b pozitif tam sayılardır), a + b değerini bulun:',
        String(2 * d - 1), [String(2 * d), String(2 * d + 1), String(d)],
        'En büyük basit kesrin payı a = ' + (d - 1) + '; en küçük bileşik kesrin payı b = ' + d + ' (sakın şu sanmayın: ' + (d + 1) + '!)；a + b = ' + (2 * d - 1) + '。',
        { mode: 'fill', trap: 'En küçük bileşik kesrin payını d+1 sanma' });
    },
    function () { // T15 [陷阱] 整數拆借 1 改寫（用於退位減法：5 ＝ 4 又 8/8）
      var w = H.ri(4, 9), d = H.ri(5, 11);
      return H.mkQ(2, 'Tam sayı olan ' + w + ' sayısından 1 tam bozarak kesir biçiminde yazın: ' + w + ' = ' + (w - 1) + ' tam □/' + d + ', □ kutusuna hangi sayı yazılmalıdır?',
        String(d), [String(w), '1', String(d - 1)],
        'Alınan 1 bütün = ' + d + '/' + d + ', bu nedenle ' + w + ' = ' + (w - 1) + ' tam ' + d + '/' + d + '。',
        { mode: 'fill', trap: '1 tam bozup pay ve paydayı eşit yazma' });
    },
    function () { // T16 [陷阱] 帶分數借 1 化假分數分子（如 3 又 2/7 ＝ 2 又 9/7）
      var w = H.ri(3, 8), d = H.ri(5, 10), r = H.ri(1, d - 2);
      var newR = d + r;
      return H.mkQ(2, 'Bütün bozarak yeniden yazma: \'' + w + ' tam ' + r + '/' + d + ' = ' + (w - 1) + ' tam □/' + d + '\', □ kutucuğuna hangi sayı yazılmalıdır?',
        String(newR), [String(r + 1), String(d - r), String(10 + r)],
        'Tam kısımdan 1 bütün alınıp kesre çevrilir: ' + d + '/' + d + ', buna başlangıçtaki ' + r + '/' + d + ' , sonuç ' + newR + '/' + d + ' eklenir (10 eklenmez!).',
        { mode: 'fill', trap: 'Tam sayılı kesirde 1 tam alırken paya 10 ekleme hatası' });
    },
    function () { // T17 [陷阱] 排序：混合真分數、假分數、帶分數與整數（全對才給分）
      var d = 5;
      // 9/5 (=1 4/5), 2, 1 又 3/5 (=8/5), 11/5 (=2 1/5)
      return H.mkQ(2, 'Aşağıdaki dört sayıyı 【küçükten büyüğe】 sıralayın: 2, 9/5, 1 tam 3/5, 11/5 (Tamamı doğru olmalıdır):',
        '1 tam 3/5 < 9/5 < 2 < 11/5',
        ['9/5 < 1 tam 3/5 < 2 < 11/5', '1 tam 3/5 < 2 < 9/5 < 11/5', '11/5 < 2 < 9/5 < 1 tam 3/5'],
        'Hepsini aynı paydalı bileşik kesre çevirin: 1 tam 3/5 = 8/5, 9/5, 2 = 10/5, 11/5; küçükten büyüğe sıralama: 1 tam 3/5 < 9/5 < 2 < 11/5.',
        { mode: 'mc', trap: 'Farklı biçimdeki kesirleri karşılaştırıp sıralama' });
    },
    function () { // T18 [陷阱] 帶分數分子反比大於分母之非標準寫法整理
      var w = H.ri(2, 5), d = H.ri(4, 7), extra = d + H.ri(1, d - 1);
      var trueW = w + 1, trueR = extra - d;
      while (H.gcd(trueR, d) !== 1) { extra = d + 1; trueR = 1; }
      return H.mkQ(2, 'Standart olmayan \'' + w + ' tam ' + extra + '/' + d + '\' kesrini standart tam sayılı kesir biçiminde düzenleyin (kesir kısmı en sade basit kesir olmalıdır):',
        trueW + ' tam ' + trueR + '/' + d,
        [w + ' tam ' + trueR + '/' + d, (trueW + 1) + ' tam ' + trueR + '/' + d, trueW + ' tam ' + extra + '/' + d],
        extra + '/' + d + ' = 1 tam ' + trueR + '/' + d + ', tam kısım eklenince: ' + w + ' , sonuç ' + trueW + ' tam ' + trueR + '/' + d + '。',
        { mode: 'fill', trap: 'Bileşik kesir kısmını tam kısma aktarma' });
    },
    function () { // T19 [高階] 單位分數補滿至下一個整數
      var w = H.ri(2, 5), d = H.ri(5, 9), r = H.ri(1, d - 1);
      var num = w * d + r, need = d - r, nextW = w + 1;
      return H.mkQ(3, '(Düşündürücü soru) Bileşik kesir olan \'' + num + '/' + d + '\' ifadesine en az kaç tane \'1/' + d + '\' eklenirse en küçük tam sayı elde edilir? Bu tam sayı kaçtır?',
        'En az ' + need + ' tane eklenir, oluşan tam sayı: ' + nextW,
        ['En az ' + r + ' tane eklenir, oluşan tam sayı: ' + nextW, 'En az ' + need + ' tane eklenir, oluşan tam sayı: ' + w, 'En az ' + (need + d) + ' tane eklenir, oluşan tam sayı: ' + (nextW + 1)],
        num + '/' + d + ' = ' + w + ' tam ' + r + '/' + d + ', bir sonraki tam sayı olan ' + nextW + ' için kalan fark: ' + need + '/' + d + ', yani ' + need + ' tane 1/' + d + '。',
        { mode: 'mc', trap: 'Bir sonraki tam sayıya tamamlama' });
    },
    function () { // T20 [高階] 分數的實物重量分配應用題（列式應用題）
      var kg = H.ri(11, 19), bags = H.pick([4, 6, 8]);
      while (kg % bags === 0) kg += 1;
      var ans = H.mixedFrac(kg, bags);
      return H.mkQ(3, '(İşlemli problem) ' + kg + ' kg pirinç ' + bags + ' torbaya eşit olarak paylaştırılıyor. Her torba kaç kg gelir? (En sade tam sayılı kesir olarak yazın)',
        ans + ' kilogram', [H.frac(bags, kg) + ' kilogram', Math.floor(kg / bags) + ' kilogram', (Math.floor(kg / bags) + 1) + ' kilogram'],
        'Yan yana işlem: ' + kg + ' ÷ ' + bags + ' = ' + kg + '/' + bags + ' = ' + ans + ' kg (en sade hâline getirmeyi unutmayın!).',
        { mode: 'word', trap: 'Bölmeyi tam sayılı kesre çevirme ve sadeleştirme' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['tr'];
  B.P4 = B.P4 || {};

  // =========================================================================
  // 07. MATH-P4-07-EQUIV：擴分、約分與最簡等值分數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-07-EQUIV'] = [
    function () { // T01 看分數條寫最簡分數（附 SVG）
      var pack = H.pick([[8, 4, '1/2'], [8, 6, '3/4'], [10, 4, '2/5'], [12, 4, '1/3'], [12, 9, '3/4'], [10, 6, '3/5']]);
      return H.mkQ(1, 'Şekildeki dikdörtgen eş parçalara bölünmüştür. Boyalı kısım bütünün kaçta kaçıdır? (En sade hâline getirilmelidir)',
        pack[2], [pack[1] + '/' + pack[0], H.frac(pack[0] - pack[1], pack[0]), '1/' + pack[1]],
        'Bütün ' + pack[0] + ' parçaya bölünmüş, boyalı olan: ' + pack[1] + ' parçayı almaktır, yani ' + pack[1] + '/' + pack[0] + ', en sade hâli: ' + pack[2] + '。',
        { mode: 'fill', svg: H.SVG4.fracBar(pack[0], pack[1]) });
    },
    function () { // T02 基本擴分填分子
      var d = H.pick([3, 4, 5, 7]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var k = H.ri(2, 6);
      return H.mkQ(1, 'Kesri genişleterek boşluğu doldurun: ' + n + '/' + d + ' = □/' + (d * k) + ', □ kutusuna hangi sayı yazılmalıdır?',
        String(n * k), [String(n + k), String(n * (k - 1) || 1), String(d * k - n)],
        'Payda ' + d + ' × ' + k + ' işlemiyle ' + (d * k) + ' olur, pay da × ' + k + '：' + n + ' × ' + k + ' = ' + (n * k) + '。', { mode: 'fill' });
    },
    function () { // T03 基本擴分填分母
      var d = H.pick([4, 5, 6, 7]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var k = H.ri(3, 7);
      return H.mkQ(1, 'Kesri genişleterek boşluğu doldurun: ' + n + '/' + d + ' = ' + (n * k) + '/□ olduğuna göre □ kutucuğuna hangi sayı gelmelidir?',
        String(d * k), [String(d + k), String(d * (k - 1)), String(n * k + d)],
        'Pay şu sayıyla çarpılmıştır: ' + k + ', payda da aynı sayıyla çarpılır: ' + k + '：' + d + ' × ' + k + ' = ' + (d * k) + '。', { mode: 'fill' });
    },
    function () { // T04 基本約分至最簡
      var base = H.pick([[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [5, 6], [3, 7]]);
      var k = H.ri(3, 8);
      var nn = base[0] * k, dd = base[1] * k;
      return H.mkQ(1, 'Kesir olan \'' + nn + '/' + dd + '\' ifadesini en sade hâline getirin:',
        base[0] + '/' + base[1], [H.frac(base[0], base[1] + 1), (base[0] * 2) + '/' + (base[1] * 2), base[1] + '/' + base[0]],
        'Pay ve payda en büyük ortak bölen (EBOB) ile bölünür: ' + k + '：' + nn + '/' + dd + ' = ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T05 判斷哪一個是最簡分數
      var base = H.pick(['5/8', '7/9', '4/7', '5/12', '7/10']);
      return H.mkQ(1, 'Aşağıdaki kesirlerden hangisi \'zaten en sade hâlindedir\'?',
        base, ['6/9', '8/12', '10/15'],
        base + ' kesrinin pay ve paydasının ortak böleni yalnızca 1\'dir, daha fazla sadeleştirilemez; diğer üç seçenek sadeleştirilebilir.', { mode: 'mc' });
    },
    function () { // T06 辨別等值分數
      var base = H.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      var k = H.ri(3, 6);
      var eq = (base[0] * k) + '/' + (base[1] * k);
      return H.mkQ(1, 'Aşağıdaki kesirlerden hangisi \'' + base[0] + '/' + base[1] + '\' ile eşittir?',
        eq, [(base[0] + k) + '/' + (base[1] + k), (base[0] * k) + '/' + (base[1] * (k + 1)), (base[0] * 2) + '/' + (base[1] * 3)],
        'Pay ve payda aynı sayıyla çarpılır: ' + k + ' , sonuç ' + eq + ' (sakın pay ve paydaya aynı sayıyı \'eklemeyin\'!).', { mode: 'mc' });
    },
    function () { // T07 連續等式擴分
      var n = 2, d = 5;
      var k1 = H.pick([2, 3]), k2 = H.pick([4, 6]);
      return H.mkQ(1, 'Denk kesri tamamlayın: ' + n + '/' + d + ' = ' + (n * k1) + '/' + (d * k1) + ' = □/' + (d * k2) + ', □ yerine kaç yazılmalıdır?',
        String(n * k2), [String(n * k1 + k2), String(d * k2 - n), String(n * k2 + 1)],
        'toplam ' + n + '/' + d + ' genişletme: ' + k2 + ' kat: ' + n + ' × ' + k2 + ' = ' + (n * k2) + '。', { mode: 'fill' });
    },
    function () { // T08 用通分（擴分）比較兩個異分母分數
      var pack = H.pick([
        ['2/3', '3/4', '3/4 daha büyüktür', '2/3 = 8/12，3/4 = 9/12'],
        ['3/5', '7/10', '7/10 daha büyüktür', '3/5 = 6/10 ＜ 7/10'],
        ['5/6', '7/8', '7/8 daha büyüktür', '5/6 = 20/24，7/8 = 21/24'],
        ['4/5', '7/10', '4/5 daha büyüktür', '4/5 = 8/10 ＞ 7/10']
      ]);
      return H.mkQ(1, 'Genişletme kullanarak "' + pack[0] + '" ile "' + pack[1] + ' » sayılarından hangisi daha büyüktür?',
        pack[2], [pack[2] === pack[0] + ' daha büyüktür' ? pack[1] + ' daha büyüktür' : pack[0] + ' daha büyüktür', 'İkisi eşittir', 'Karşılaştırılamaz'],
        'Paydaları eşitleyerek karşılaştıralım: ' + pack[3] + ', bu nedenle ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T09 帶分數部分約簡
      var w = H.ri(2, 6), base = H.pick([[1, 2], [2, 3], [3, 4], [2, 5]]), k = H.ri(2, 5);
      return H.mkQ(1, 'Tam sayılı kesir olan \'' + w + ' tam ' + (base[0] * k) + '/' + (base[1] * k) + '\' ifadesini en sade hâline getirin:',
        w + ' tam ' + base[0] + '/' + base[1],
        [(w / k > 1 ? Math.floor(w / k) : 1) + ' tam ' + base[0] + '/' + base[1], w + ' tam ' + (base[0] * 2) + '/' + (base[1] * 2), (w + 1) + ' tam ' + base[0] + '/' + base[1]],
        'Sadeleştirirken yalnızca kesir kısmının pay ve paydasını ' + k + ' sayısına böleriz; tam kısım ' + w + ' değişmeden kalır, sonuç: ' + w + ' tam ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T10 大數約簡（雙重公因數）
      var base = H.pick([[3, 4], [2, 3], [3, 5], [5, 6]]), k = H.pick([6, 8, 9, 12]);
      return H.mkQ(1, '"' + (base[0] * k) + '/' + (base[1] * k) + '" kesrini en sade hâline getirelim:',
        base[0] + '/' + base[1], [(base[0] * 2) + '/' + (base[1] * 2), (base[0] * 3) + '/' + (base[1] * 3), base[1] + '/' + base[0]],
        'Pay ve paydanın EBOB\'u ' + k + ', ikisini de şu sayıya böleriz: ' + k + ' , sonuç ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T11 幾分之幾生活題（約至最簡）
      var tot = H.pick([24, 30, 36, 40]), part = H.pick([12, 15, 18, 20]);
      if (part >= tot) part = tot / 2;
      var ans = H.frac(part, tot);
      return H.mkQ(1, '4A sınıfında toplam ' + tot + ' öğrenci vardır; bunların ' + part + ' tanesi gözlük takmaktadır. Gözlük takan öğrenciler tüm sınıfın kaçta kaçıdır? (En sade hâliyle)',
        ans, [part + '/' + tot, H.frac(tot - part, tot), '1/2' === ans ? '1/3' : '1/2'],
        part + '/' + tot + ' en sade hâliyle ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 等值分數概念（分子分母同加一數值會變）
      return H.mkQ(1, '"2/3" basit kesrinin pay ve paydasına [aynı anda 2 eklenirse] "4/5" olur. Kesrin değeri nasıl değişir?',
        'Büyür', ['Değişmez', 'Küçülür', 'İlk değerinin 2 katı olur'],
        'Genişletme sadece "çarpma" ile yapılır, "ekleme" ile yapılmaz! 2/3 = 10/15, 4/5 = 12/15; aynı pozitif sayıyı eklemek basit kesri büyütür.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 分子加上某數，分母要乘多少／加多少才保持等值？
      var n = H.pick([2, 3]), d = H.pick([5, 7]), k = H.pick([3, 4]);
      var addN = n * (k - 1), addD = d * (k - 1);
      return H.mkQ(2, '"' + n + '/' + d + '" kesrinin payına ' + addN + ' eklenirse, kesrin değerinin değişmemesi için paydasına kaç [eklenmelidir]?',
        String(addD), [String(addN), String(d * k), String(k)],
        'Pay ' + n + ' işlemiyle ' + (n + addN) + ' ( ' + k + ' katına çıktı), dolayısıyla payda da şununla çarpılır: ' + k + ' işlemiyle ' + (d * k) + ', yani eklenen miktar: ' + (d * k) + ' − ' + d + ' = ' + addD + ' (sakın aynı ' + addN + '!)。',
        { mode: 'fill', trap: 'Paya ekleme yapınca paydaya eklenecek sayıyı bulma (önce katı bul)' });
    },
    function () { // T14 [陷阱] 單位換算分數化最簡（如 45 分鐘佔 1 小時幾分之幾）
      var pack = H.pick([
        ['45 dakika', '1 saat', '3/4', '45/60', '9/20', '4/5'],
        ['40 dakika', '1 saat', '2/3', '4/10', '2/5', '3/5'],
        ['25 cm', '1 m', '1/4', '1/40', '25/100', '1/5'],
        ['600 mL', '1 L', '3/5', '3/50', '6/10', '2/3'],
        ['750 g', '1 kg', '3/4', '3/40', '7/10', '4/5']
      ]);
      return H.mkQ(2, '"' + pack[0] + '", "' + pack[1] + '" miktarının kaçta kaçıdır? (En sade hâliyle yazılmalıdır)',
        pack[2], [pack[3], pack[4], pack[5]],
        'Önce aynı birime çevirip sonra sadeleştirelim: ' + pack[0] + ' ÷ ' + pack[1] + ' = ' + pack[2] + '。',
        { mode: 'fill', trap: 'Birim dönüştürme ve kesri en sade hâline getirme' });
    },
    function () { // T15 [陷阱] 找出分數之間的中間分數（把兩邊擴分）
      var pack = H.pick([
        ['1/3', '1/2', '5/12', '1/4', '2/3', '7/12'],
        ['2/5', '3/5', '1/2', '1/3', '2/3', '3/4'],
        ['1/4', '1/3', '7/24', '1/5', '1/2', '5/12']
      ]);
      return H.mkQ(2, 'Aşağıdaki kesirlerden hangisi "' + pack[0] + '" ile "' + pack[1] + '" kesirlerinin arasındadır?',
        pack[2], [pack[3], pack[4], pack[5]],
        'İki ucu aynı paydada genişlettiğimizde aradaki kesrin şu olduğu hemen görülür: ' + pack[2] + '。',
        { mode: 'mc', trap: 'İki kesir arasındaki kesri bulmak için genişletme gerekir' });
    },
    function () { // T16 [陷阱] 多個分數由大至小排列（含 1/2 基準比較，全對才給分）
      return H.mkQ(2, '"2/3, 5/8, 7/12" kesirlerini [büyükten küçüğe] sıralayın (tamamı doğru olmalıdır):',
        '2/3 ＞ 5/8 ＞ 7/12', ['5/8 ＞ 2/3 ＞ 7/12', '7/12 ＞ 5/8 ＞ 2/3', '2/3 ＞ 7/12 ＞ 5/8'],
        'Paydaları 24\'te eşitleyelim: 2/3 = 16/24, 5/8 = 15/24, 7/12 = 14/24; dolayısıyla 2/3 > 5/8 > 7/12.',
        { mode: 'mc', trap: 'Farklı paydalı üç kesri sıralama (payda eşitleme)' });
    },
    function () { // T17 [陷阱] 沒塗色部分（反向問法！）附 SVG
      var pack = H.pick([[8, 2, '3/4', '1/4'], [10, 4, '3/5', '2/5'], [12, 3, '3/4', '1/4'], [12, 8, '1/3', '2/3']]);
      return H.mkQ(2, 'Şekle bakın; [boş (boyalı olmayan)] kısım tüm şeklin kaçta kaçıdır? (En sade hâliyle yazın; sorunun boş kısmı sorduğuna dikkat edin!)',
        pack[2], [pack[3], (pack[0] - pack[1]) + '/' + pack[0], '1/2'],
        'Boş kısım ' + (pack[0] - pack[1]) + ' parçadır, tüm şekle oranı: ' + (pack[0] - pack[1]) + '/' + pack[0] + ' = ' + pack[2] + ' (boyalı kısmı yanlışlıkla cevaplamayın: ' + pack[3] + '!)。',
        { mode: 'fill', svg: H.SVG4.fracBar(pack[0], pack[1]), trap: 'Tersinden boş (boyanmamış) kısmı sorma' });
    },
    function () { // T18 [陷阱] 假分數約分後再化帶分數
      var base = H.pick([[5, 3, '1 tam 2/3'], [7, 4, '1 tam 3/4'], [9, 4, '2 tam 1/4'], [11, 5, '2 tam 1/5']]);
      var k = H.ri(3, 6);
      return H.mkQ(2, 'Bileşik kesir olan \'' + (base[0] * k) + '/' + (base[1] * k) + '" kesrini en sade hâline getirip tam sayılı kesre çevirin:',
        base[2], [base[0] + '/' + base[1], '1 tam 1/' + base[1], '3 tam 1/' + base[1]],
        'Önce ikisini de şu sayıya bölelim: ' + k + ' , sonuç ' + base[0] + '/' + base[1] + ', ardından tam sayılı kesre çevirince sonuç: ' + base[2] + '。',
        { mode: 'fill', trap: 'Bileşik kesri tam sayılı kesre çevirmeyi veya sadeleştirmeyi unutma' });
    },
    function () { // T19 [高階] 已知最簡分數及分子分母之和反推原分數
      var base = H.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      var k = H.ri(3, 6), n = base[0] * k, d = base[1] * k, sum = n + d;
      return H.mkQ(3, '(Düşündürücü Soru) Bir kesir en sade hâline getirildiğinde "' + base[0] + '/' + base[1] + '" oluyor; ilk hâlindeki pay ile paydanın toplamı ise ' + sum + '. Bu kesrin ilk hâli nedir?',
        n + '/' + d, [base[0] + '/' + base[1], (n + 2) + '/' + (d - 2), d + '/' + n],
        'En sade kesrin pay ve payda toplamı: ' + (base[0] + base[1]) + '; genişletme katı = ' + sum + ' ÷ ' + (base[0] + base[1]) + ' = ' + k + '; ilk kesir = (' + base[0] + '×' + k + ')/(' + base[1] + '×' + k + ') = ' + n + '/' + d + '。',
        { mode: 'word', trap: 'Oran ve toplam katıyla sadeleştirme öncesi kesri bulma' });
    },
    function () { // T20 [高階] 兩桶水取用後比較誰吃得多（不同分數等值比較應用題）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(3, '(İşlemli Problem) Aynı büyüklükte birer pizza vardır. ' + p[0] + ' 3/4 pizza yedi, ' + p[1] + ' 9/12 pizza yedi, Yusuf ise 5/6 pizza yedi. En çok kim yedi? Hangi ikisi aynı miktarda yedi?',
        'En çok Yusuf; ' + p[0] + ' ile ' + p[1] + ' aynı miktarda',
        [p[1] + ' en çok; ' + p[0] + ' ve Yusuf aynı miktarda', p[0] + ' en çok; üçü de farklı miktarda', 'Üçü de aynı miktarda yedi'],
        'Paydaları 12\'de eşitleyelim: 3/4 = 9/12 (yani ' + p[0] + ' ve ' + p[1] + ' aynı miktarda yedi), 5/6 = 10/12 ise en büyüktür, yani en çok Yusuf yedi!',
        { mode: 'mc', trap: 'Denk kesirleri belirleme ve üçlü karşılaştırma' });
    }
  ];

  // =========================================================================
  // 08. MATH-P4-08-FRACMIX：同分母分數加減混合（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-08-FRACMIX'] = [
    function () { // T01 同分母真分數加法（結果約至最簡）
      var pack = H.pick([[8, 1, 5, '3/4'], [10, 3, 5, '4/5'], [12, 1, 7, '2/3'], [9, 2, 4, '2/3'], [12, 5, 5, '5/6']]);
      return H.mkQ(1, 'Hesaplayınız: ' + pack[1] + '/' + pack[0] + ' + ' + pack[2] + '/' + pack[0] + ' = (en sade hâliyle)',
        pack[3], [(pack[1] + pack[2]) + '/' + (pack[0] * 2), (pack[1] + pack[2]) + '/' + pack[0], H.frac(Math.abs(pack[2] - pack[1]), pack[0])],
        'Paydaları eşit kesirlerde toplama yaparken payda değişmez, paylar toplanır: (' + pack[1] + '+' + pack[2] + ')/' + pack[0] + ' = ' + (pack[1] + pack[2]) + '/' + pack[0] + ' = ' + pack[3] + '。', { mode: 'fill' });
    },
    function () { // T02 同分母減法（約至最簡）
      var pack = H.pick([[8, 7, 3, '1/2'], [10, 9, 3, '3/5'], [12, 11, 5, '1/2'], [12, 11, 3, '2/3'], [9, 8, 2, '2/3']]);
      return H.mkQ(1, 'Hesaplayınız: ' + pack[1] + '/' + pack[0] + ' − ' + pack[2] + '/' + pack[0] + ' = (en sade hâliyle)',
        pack[3], [(pack[1] - pack[2]) + '/' + pack[0], (pack[1] - pack[2]) + '/0', H.frac(pack[1] - pack[2] + 1, pack[0])],
        '(' + pack[1] + ' − ' + pack[2] + ')/' + pack[0] + ' = ' + (pack[1] - pack[2]) + '/' + pack[0] + ' = ' + pack[3] + '。', { mode: 'fill' });
    },
    function () { // T03 1 減去真分數
      var d = H.ri(5, 11), n = H.ri(2, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var ans = H.frac(d - n, d);
      return H.mkQ(1, 'Hesaplayın: 1 - ' + n + '/' + d + ' =',
        ans, [n + '/' + d, '1 tam ' + n + '/' + d, H.frac(d - n + 1, d)],
        '1’i şu kesre çevirelim: ' + d + '/' + d + '：' + d + '/' + d + ' − ' + n + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 同分母真分數相加進位成帶分數
      var d = H.pick([5, 7, 8, 9]), a = H.ri(Math.ceil(d / 2), d - 1), b = H.ri(Math.ceil(d / 2), d - 1);
      var ans = H.mixedFrac(a + b, d);
      return H.mkQ(1, 'Hesaplayınız: ' + a + '/' + d + ' + ' + b + '/' + d + ' = (en sade tam sayılı kesir olarak yazın)',
        ans, [(a + b) + '/' + (2 * d), H.mixedFrac(a + b + 1, d), H.frac(Math.abs(a - b) || 1, d)],
        'Paylar toplandığında ' + (a + b) + '/' + d + ', en sade tam sayılı kesir hâli: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數加帶分數（不進位）
      var d = H.pick([5, 7, 9]), w1 = H.ri(1, 3), w2 = H.ri(1, 3), a = 1, b = H.ri(2, d - 2);
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'Hesaplayınız: ' + w1 + ' tam ' + a + '/' + d + ' + ' + w2 + ' tam ' + b + '/' + d + ' = (en sade hâliyle)',
        ans, [(w1 + w2) + ' tam ' + (a + b) + '/' + (2 * d), H.mixedFrac((w1 + w2 + 1) * d + a + b, d), H.mixedFrac((w1 + w2) * d + b, d)],
        'Tam kısımlar kendi arasında, kesir kısımları kendi arasında toplanır: (' + w1 + '+' + w2 + ') + (' + a + '+' + b + ')/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 帶分數加帶分數（分子滿 1 進位）
      var d = H.pick([5, 6, 7, 8]), w1 = H.ri(1, 3), w2 = H.ri(1, 3);
      var a = d - 1, b = H.ri(2, d - 1);
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'Hesaplayınız: ' + w1 + ' tam ' + a + '/' + d + ' + ' + w2 + ' tam ' + b + '/' + d + ' = (en sade tam sayılı kesir olarak yazın)',
        ans, [(w1 + w2) + ' tam ' + (a + b) + '/' + d, (w1 + w2) + ' tam ' + (a + b - d) + '/' + d, H.mixedFrac((w1 + w2) * d + a + b - 1, d)],
        'Tam kısım: ' + (w1 + w2) + ', kesir kısmı: ' + (a + b) + '/' + d + ' (1 tam olunca tam kısma aktarılır!), düzenleyip sadeleştirince: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 帶分數減帶分數（不退位）
      var d = H.pick([5, 7, 8, 9]), w1 = H.ri(4, 7), w2 = H.ri(1, 3), b = H.ri(1, 2), a = H.ri(b + 2, d - 1);
      var ans = H.mixedFrac((w1 - w2) * d + (a - b), d);
      return H.mkQ(1, 'Hesaplayınız: ' + w1 + ' tam ' + a + '/' + d + ' − ' + w2 + ' tam ' + b + '/' + d + ' = (en sade hâliyle)',
        ans, [H.mixedFrac((w1 - w2) * d + (a + b), d), H.mixedFrac((w1 - w2 - 1) * d + (a - b), d), H.mixedFrac((w1 + w2) * d + (a - b), d)],
        'Tam kısımlar çıkarılınca: ' + (w1 - w2) + ', paylar çıkarılınca: ' + (a - b) + '/' + d + ', sadeleştirilince: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 整數減帶分數（拆 1 退位！）
      var w1 = H.ri(5, 9), w2 = H.ri(1, 3), d = H.pick([5, 7, 8, 9]), r = H.ri(1, d - 1);
      while (H.gcd(r, d) !== 1) r = 1;
      var ans = (w1 - w2 - 1) + ' tam ' + (d - r) + '/' + d;
      return H.mkQ(1, 'Hesaplayınız: ' + w1 + ' − ' + w2 + ' tam ' + r + '/' + d + ' =',
        ans, [(w1 - w2) + ' tam ' + r + '/' + d, (w1 - w2) + ' tam ' + (d - r) + '/' + d, (w1 - w2 - 1) + ' tam ' + r + '/' + d],
        'verilen ' + w1 + ' sayısı ' + (w1 - 1) + ' tam ' + d + '/' + d + ', ardından eksi ' + w2 + ' tam ' + r + '/' + d + ' = ' + ans + ' (1 tam bozmayı unutmayın!).', { mode: 'fill' });
    },
    function () { // T09 同分母三個真分數連加
      var d = H.pick([7, 9, 10]), a = 2, b = 3, c = 4;
      var ans = H.mixedFrac(a + b + c, d);
      return H.mkQ(1, 'Hesaplayınız: ' + a + '/' + d + ' + ' + b + '/' + d + ' + ' + c + '/' + d + ' = (en sade tam sayılı kesir olarak yazın)',
        ans, [(a + b + c) + '/' + (3 * d), H.mixedFrac(a + b + c + 1, d), H.mixedFrac(a + b + c - 1, d)],
        '(' + a + ' + ' + b + ' + ' + c + ')/' + d + ' = ' + (a + b + c) + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 同分母加減混合（無括號）
      var d = H.pick([7, 8, 9]), a = H.ri(4, d - 1), b = H.ri(1, 3), c = H.ri(2, d - 1);
      var totN = a - b + c;
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(1, 'Hesaplayınız: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' = (en sade hâliyle)',
        ans, [H.mixedFrac(a + b + c, d), H.mixedFrac(Math.max(1, Math.abs(a - b - c)), d), H.mixedFrac(totN + 1, d)],
        'Soldan sağa hesaplayalım: (' + a + ' − ' + b + ' + ' + c + ')/' + d + ' = ' + totN + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 繩長接駁生活題
      var d = 8, w1 = H.ri(1, 3), a = 3, w2 = H.ri(1, 2), b = 3;
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'Kırmızı ip ' + w1 + ' tam ' + a + '/' + d + ' m, mavi ip ' + w2 + ' tam ' + b + '/' + d + ' m uzunluğundadır. İki ipin toplam uzunluğu kaç metredir? (En sade hâliyle)',
        ans + ' metre', [(w1 + w2) + ' tam 6/8 m', H.mixedFrac((w1 + w2) * d + a + b + 1, d) + ' metre', (w1 + w2 + 1) + ' metre'],
        '(' + w1 + '+' + w2 + ') + (3+3)/8 = ' + (w1 + w2) + ' tam 6/8 = ' + ans + ' metre.', { mode: 'fill' });
    },
    function () { // T12 果汁飲用剩餘量
      var d = 5, w = H.ri(2, 4), r = 4, drink = 2;
      return H.mkQ(1, 'Şişede ' + w + ' tam ' + r + '/' + d + ' L portakal suyu vardır. ' + drink + '/' + d + ' L içildikten sonra geriye kaç litre portakal suyu kalır?',
        w + ' tam ' + (r - drink) + '/' + d + ' litre eksik', [(w - 1) + ' tam ' + (r - drink) + '/' + d + ' litre eksik', w + ' tam ' + (r + drink) + '/' + d + ' litre eksik', (r - drink) + '/' + d + ' litre eksik'],
        w + ' tam ' + r + '/' + d + ' − ' + drink + '/' + d + ' = ' + w + ' tam ' + (r - drink) + '/' + d + ' litre.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 帶分數拆餅退位減法（分子不夠減！）
      var d = H.pick([5, 7, 8, 9]), w1 = H.ri(4, 7), w2 = H.ri(1, 2);
      var a = H.ri(1, 2), b = H.ri(d - 2, d - 1);
      var tot = (w1 - w2) * d + (a - b);
      var ans = H.mixedFrac(tot, d);
      return H.mkQ(2, 'Hesaplayınız: ' + w1 + ' tam ' + a + '/' + d + ' − ' + w2 + ' tam ' + b + '/' + d + ' = (Dikkat: Pay küçükse tam kısımdan 1 bozmak gerekir!)',
        ans, [(w1 - w2) + ' tam ' + (b - a) + '/' + d, H.mixedFrac(tot + d, d), H.mixedFrac(tot + 1, d)],
        'Pay ' + a + ' ＜ ' + b + ', 1 tam bozmak gerekir: ' + w1 + ' tam ' + a + '/' + d + ' = ' + (w1 - 1) + ' tam ' + (a + d) + '/' + d + ', çıkarılan: ' + w2 + ' tam ' + b + '/' + d + ' , sonuç ' + ans + ' (sakın ters çevirip ' + b + ' − ' + a + '!)。',
        { mode: 'fill', trap: 'Tam sayılı kesirlerde bozmalı çıkarmada payları ters çıkarma hatası' });
    },
    function () { // T14 [陷阱] 含括號的同分母加減混合（先算括號內！）
      var d = 7, w = 5, a = 1, b = 3, c = 2; // 5 - (1 3/7 + 2/7) = 5 - 1 5/7 = 3 2/7
      var wTot = H.ri(4, 7), wSub = H.ri(1, 2);
      var totN = wTot * d - (wSub * d + b + c);
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(2, 'Hesaplayınız: ' + wTot + ' − (' + wSub + ' tam ' + b + '/' + d + ' + ' + c + '/' + d + ') =',
        ans, [H.mixedFrac(wTot * d - wSub * d - b + c, d), H.mixedFrac(totN + d, d), H.mixedFrac(totN - 1, d)],
        'Önce parantez içi = ' + wSub + ' tam ' + (b + c) + '/' + d + ', ardından ' + wTot + ' sayısından 1 tam bozarak çıkarınca sonuç: ' + ans + '。',
        { mode: 'fill', trap: 'Parantez dışındaki eksi işaretiyle açarken işareti değiştirmeme' });
    },
    function () { // T15 [陷阱] 加減先後次序陷阱（a － b ＋ c 不可先加 b＋c！）
      var d = 9, a = H.ri(7, 8), b = H.ri(4, 5), c = H.ri(2, 3);
      var ans = H.frac(a - b + c, d);
      var wrongN = Math.max(1, a - (b + c));
      return H.mkQ(2, 'Hesaplayınız: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' = (Dikkat: Önce şunu hesaplamayın: ' + b + '/' + d + ' + ' + c + '/' + d + '!)',
        ans, [H.frac(wrongN, d), H.frac(a + b + c, d), H.frac(a - b, d)],
        'Toplama ve çıkarma aynı önceliktedir, soldan sağa yapılır: ' + a + '/' + d + ' − ' + b + '/' + d + ' = ' + (a - b) + '/' + d + ' olduğunu buluruz; sonra ' + c + '/' + d + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Aynı öncelikli toplama-çıkarmada sağdaki toplamayı önce yapma hatası' });
    },
    function () { // T16 [陷阱] 逆向比較分數減法（「甲比乙重 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), d = 8;
      var w1 = H.ri(3, 5), a = 3, b = 5; // 退位減！
      var diffN = w1 * d + a - (1 * d + b);
      var ans = H.mixedFrac(diffN, d);
      return H.mkQ(2, p[0] + ' adlı öğrencinin okul çantası ' + w1 + ' tam ' + a + '/' + d + ' kg ağırlığındadır ve ' + p[1] + ' adlı öğrencinin okul çantasından 1 tam ' + b + '/' + d + ' kg "daha ağırdır". ' + p[1] + ' adlı öğrencinin okul çantası kaç kg\'dır? (En sade hâliyle)',
        ans + ' kilogram', [H.mixedFrac(w1 * d + a + d + b, d) + ' kilogram', H.mixedFrac(diffN + d, d) + ' kilogram', (w1 - 1) + ' tam 1/4 kg'],
        p[0] + ' daha ağırdır; bu nedenle ' + p[1] + ' daha hafiftir, çıkarma işlemi yapılır: ' + w1 + ' tam ' + a + '/' + d + ' - 1 tam ' + b + '/' + d + ' = ' + ans + ' kg ("ağır" kelimesini görüp sakın toplama yapmayın!).',
        { mode: 'fill', trap: 'Ters karşılaştırmada \'ağır\' ifadesini görünce çıkarma ve bozma yapma' });
    },
    function () { // T17 [陷阱] 減去兩次後餘下（帶分數連減退位）
      var d = 6, orig = H.ri(4, 6), u1 = 5, u2 = 5; // orig - 5/6 - 5/6 = orig - 10/6 = orig - 1 2/3
      var remN = orig * d - u1 - u2;
      var ans = H.mixedFrac(remN, d);
      return H.mkQ(2, 'Uzunluğu ' + orig + ' m uzunluğundaki kurdeleden önce ' + u1 + '/' + d + ' m, sonra ' + u2 + '/' + d + ' m kesiliyor. Geriye kaç metre kalır? (En sade hâliyle)',
        ans + ' metre', [H.mixedFrac(orig * d - u1, d) + ' metre', H.mixedFrac(remN + d, d) + ' metre', (orig - 1) + ' tam 2/3 m'],
        'Toplam kesilen: 10/6 = 1 tam 2/3 m; geriye kalan: ' + orig + ' - 1 tam 2/3 = ' + ans + ' metre.',
        { mode: 'fill', trap: 'İki kesri art arda çıkarırken tam bozma ve sadeleştirme' });
    },
    function () { // T18 [陷阱] 帶分數巧算交換位置（先加湊整再減）
      var d = 7, w1 = H.ri(2, 4), w2 = H.ri(1, 2), w3 = H.ri(1, 3);
      var a = 2, b = 4, c = 5; // a+c = 7 = 1整！
      var totN = (w1 - w2 + w3) * d + (a - b + c);
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(2, 'Pratik hesap: ' + w1 + ' tam ' + a + '/' + d + ' − ' + w2 + ' tam ' + b + '/' + d + ' + ' + w3 + ' tam ' + c + '/' + d + ' =',
        ans, [H.mixedFrac(totN + d, d), H.mixedFrac(Math.max(1, totN - d), d), H.mixedFrac(totN + 1, d)],
        'İşaretleriyle birlikte yer değiştirip tam sayıya tamamlayalım: (' + w1 + ' tam 2/7 + ' + w3 + ' tam 5/7) - ' + w2 + ' tam 4/7 = ' + (w1 + w3 + 1) + ' − ' + w2 + ' tam 4/7 = ' + ans + '。',
        { mode: 'fill', trap: 'İşaretleriyle yer değiştirip tamlayarak bozmalı çıkarma yapma' });
    },
    function () { // T19 [高階] 兩桶水倒入大缸，問離滿缸還差多少（列式應用題）
      var cap = H.ri(6, 9), d = 10, w1 = 2, a = 7, w2 = 1, b = 9; // sum = 4 6/10 = 4 3/5
      var remN = cap * d - (w1 * d + a + w2 * d + b);
      var ans = H.mixedFrac(remN, d);
      return H.mkQ(3, '(İşlemli Problem) Boş bir kovanın kapasitesi ' + cap + ' litredir. Anne önce ' + w1 + ' tam ' + a + '/' + d + ' L su, ardından ' + w2 + ' tam ' + b + '/' + d + ' L su dolduruyor. Kovayı tam doldurmak için kaç litre daha su eklenmelidir? (Parantezli işlem kurun ve en sade hâliyle yazın)',
        ans + ' litre eksik', [H.mixedFrac(w1 * d + a + w2 * d + b, d) + ' litre eksik', H.mixedFrac(remN + d, d) + ' litre eksik', H.mixedFrac(remN + 2, d) + ' litre eksik'],
        'Yan yana işlem: ' + cap + ' − (' + w1 + ' tam ' + a + '/' + d + ' + ' + w2 + ' tam ' + b + '/' + d + ') = ' + cap + ' - 4 tam 3/5 = ' + ans + ' litre.',
        { mode: 'word', trap: 'Parantezli toplama sonrası bozmalı çıkarma ve en sade hâle getirme' });
    },
    function () { // T20 [高階] 繩子打結重疊求總長（扣減打結消耗）
      var d = 8, w1 = 2, a = 5, w2 = 1, b = 7, knot = 3; // 2 5/8 + 1 7/8 - 3/8 = 4 1/8
      var totN = (w1 + w2) * d + a + b - knot;
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(3, '(İşlemli Problem) Uzunluğu ' + w1 + ' tam ' + a + '/' + d + ' m olan bir halat ile uzunluğu ' + w2 + ' tam ' + b + '/' + d + ' m olan başka bir halat birbirine bağlanıyor; düğüm için toplam ' + knot + '/' + d + ' m kullanılıyor. Bağlandıktan sonra oluşan uzun halatın toplam uzunluğu kaç metredir? (En sade hâliyle)',
        ans + ' metre', [H.mixedFrac((w1 + w2) * d + a + b, d) + ' metre', H.mixedFrac(totN - knot, d) + ' metre', H.mixedFrac(totN + d, d) + ' metre'],
        'Yan yana işlem: ' + w1 + ' tam ' + a + '/' + d + ' + ' + w2 + ' tam ' + b + '/' + d + ' − ' + knot + '/' + d + ' = ' + ans + ' m (düğüm için kullanılan uzunluğu çıkarmayı unutmayın!).',
        { mode: 'word', trap: 'İpleri düğümleyerek bağlarken harcanan uzunluğu çıkarma' });
    }
  ];

  // =========================================================================
  // 09. MATH-P4-09-DEC1：小數（一）：十分位、百分位位值與末尾零（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-09-DEC1'] = [
    function () { // T01 小數讀法（小數部分逐個數字讀！）
      var w = H.ri(3, 15), d1 = H.ri(1, 9), d2 = H.ri(1, 9);
      var ch = ['sıfır', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'yedi', '八', 'dokuz'];
      var wRead = w >= 10 ? ('Onluk ' + (w % 10 ? ch[w % 10] : '')) : ch[w];
      var ans = wRead + ' nokta ' + ch[d1] + ch[d2];
      var bad1 = wRead + ' nokta ' + ch[d1] + ' Onluk ' + ch[d2];
      return H.mkQ(1, 'Ondalık sayı « ' + w + '.' + d1 + d2 + '” kesrinin doğru okunuşu nedir?',
        ans, [bad1, wRead + ' nokta sıfır ' + ch[d1] + ch[d2], ch[d1] + ch[d2] + ' nokta ' + wRead],
        'Ondalık noktadan sonraki rakamlar tek tek okunmalıdır (iki basamaklı sayı gibi okunmaz): Okunuşu « ' + ans + '"。', { mode: 'mc' });
    },
    function () { // T02 指出十分位數字
      var a = H.ri(1, 9), b = H.ri(1, 9), c = H.ri(1, 9);
      while (b === a || b === c) b = (b % 9) + 1;
      return H.mkQ(1, '« ' + a + '.' + b + c + ' » ondalık sayısında hangi rakam «onda birler basamağı»ndadır?',
        String(b), [String(c), String(a), '0'],
        'Ondalık noktanın sağındaki 1. basamak onda birler basamağıdır; bu yüzden rakam ' + b + '。', { mode: 'fill' });
    },
    function () { // T03 指出百分位數字的數值
      var a = H.ri(2, 8), b = H.ri(1, 9), c = H.ri(1, 9);
      while (c === a || c === b) c = (c % 9) + 1;
      return H.mkQ(1, '« ' + a + '.' + b + c + '" sayısında "' + c + ' » rakamının basamak değeri kaçtır?',
        '0.0' + c, ['0.' + c, String(c), String(c * 100)],
        c + ' yüzde birler basamağındadır (ondalık noktadan sonraki 2. basamak) ve ' + c + ' tane 0.01\'i, yani 0.0 ' + c + '。', { mode: 'fill' });
    },
    function () { // T04 展開式合成小數
      var t = H.ri(2, 7), u = H.ri(1, 9), d1 = H.ri(1, 8), d2 = H.ri(1, 9);
      var ans = t + '' + u + '.' + d1 + d2;
      return H.mkQ(1, 'toplam ' + t + ' onluk, ' + u + ' birlik, ' + d1 + ' tane 0.1 ve ' + d2 + ' tane 0.01\'den oluşan sayı kaçtır?',
        ans, [t + '' + u + '.' + d2 + d1, t + '.' + u + d1 + d2, u + '' + t + '.' + d1 + d2],
        'Basamak değerlerine göre hizalayarak yazın: ' + (t * 10) + ' + ' + u + ' + 0.' + d1 + ' + 0.0' + d2 + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 末尾補零與刪零性質（3.5 ＝ 3.50）
      var w = H.ri(2, 9), d1 = H.ri(1, 9);
      return H.mkQ(1, 'Aşağıdaki ondalık sayılardan hangisi « ' + w + '.' + d1 + ' » değerine eşittir?',
        w + '.' + d1 + '0', [w + '.0' + d1, w + '0.' + d1, '0.' + w + d1],
        'Ondalık sayının sonuna «0» eklemek veya sonundan «0» silmek sayının değerini değiştirmez (' + w + '.' + d1 + ' = ' + w + '.' + d1 + ' 0); ancak araya 0 eklemek değeri değiştirir!', { mode: 'mc' });
    },
    function () { // T06 化簡小數（刪去多餘尾零）
      var w = H.ri(4, 19), d1 = H.ri(1, 9);
      return H.mkQ(1, '« ' + w + '.' + d1 + ' 00» ondalık sayısını en sade ondalık biçimde yazın:',
        w + '.' + d1, [w + '.' + d1 + '0', String(w) + String(d1), w + '.0' + d1],
        'Ondalık sayının sonundaki gereksiz 0\'lar silinince sonuç: ' + w + '.' + d1 + '。', { mode: 'fill' });
    },
    function () { // T07 兩位小數化為分母 100 的分數（並約簡）
      var pack = H.pick([['0.25', '1/4'], ['0.75', '3/4'], ['0.2', '1/5'], ['0.4', '2/5'], ['0.6', '3/5'], ['0.8', '4/5'], ['0.5', '1/2']]);
      return H.mkQ(1, '« ' + pack[0] + ' » sayısını en sade kesre çevirin:',
        pack[1], ['1/3', '2/3', '1/8'],
        pack[0] + ' kesir olarak yazılıp en sade hâline getirildiğinde: ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T08 港幣角／元轉寫兩位小數
      var dollars = H.ri(5, 38), cents = H.pick([5, 10, 20, 50, 80]);
      var ans = dollars + '.' + (cents < 10 ? '0' + cents : String(cents));
      return H.mkQ(1, '"' + dollars + ' dolar ' + cents + ' kuruş» değerini «TL» cinsinden ondalık olarak yazın (iki ondalık basamaklı):',
        ans + ' TL', [dollars + '.' + cents + ' TL', (dollars + cents / 10).toFixed(2) + ' TL', (dollars * 10 + cents / 10).toFixed(2) + ' TL'],
        '1 TL = 100 kuruş, ' + cents + ' kuruş = ' + (cents / 100).toFixed(2) + ' TL, dolayısıyla toplam ' + ans + ' TL.', { mode: 'mc' });
    },
    function () { // T09 厘米化米（兩位小數）
      var m = H.ri(1, 5), cm = H.pick([8, 15, 25, 40, 75]);
      var ans = H.fmt(m + cm / 100, 2);
      return H.mkQ(1, '"' + m + ' metre ' + cm + ' cm» değerini «m» cinsinden ondalık olarak yazın:',
        ans + ' metre', [H.fmt(m + cm / 10, 2) + ' metre', (m * 100 + cm) + ' metre', H.fmt(m + cm / 1000, 3) + ' metre'],
        '1 m = 100 cm, ' + cm + ' santimetre = ' + (cm / 100) + ' m, toplam ' + ans + ' metre.', { mode: 'fill' });
    },
    function () { // T10 比較一位小數與兩位小數大小
      var w = H.ri(3, 8), a = H.ri(4, 8), b = a - 1;
      var x = w + '.' + a, y = w + '.' + b + '9';
      return H.mkQ(1, '"' + x + '\' ile \'' + y + ' » sayılarından hangi ondalık sayı daha büyüktür?',
        x + ' daha büyüktür', [y + ' daha büyüktür', 'İkisi birbirine eşittir', 'Karşılaştırılamaz'],
        'Önce onda birler basamağını karşılaştırın: ' + x + ' = ' + x + ' 0, onda birler basamağı ' + a + ' ＞ ' + b + ', bu nedenle ' + x + ' daha büyüktür (basamak sayısı fazla olanın daha büyük olduğunu sanmayın!).', { mode: 'mc' });
    },
    function () { // T11 0.01 的個數
      var w = H.ri(1, 4), d1 = H.ri(2, 8), d2 = H.ri(1, 9);
      var cnt = w * 100 + d1 * 10 + d2;
      return H.mkQ(1, 'Ondalık sayı « ' + w + '.' + d1 + d2 + ' » toplam kaç tane 0.01 içerir?',
        cnt + ' tane', [d2 + ' tane', (d1 * 10 + d2) + ' tane', (cnt * 10) + ' tane'],
        '1 = 100 tane 0.01, 0.1 = 10 tane 0.01; dolayısıyla toplam ' + cnt + ' tane 0.01 vardır.', { mode: 'fill' });
    },
    function () { // T12 十分位為 0 的寫法（如 5 個一與 7 個百分之一）
      var w = H.ri(3, 9), c = H.ri(2, 9);
      return H.mkQ(1, 'Bir sayı ' + w + ' birlik ve ' + c + ' tane 0.01\'den oluşan ondalık sayı kaçtır?',
        w + '.0' + c, [w + '.' + c, w + '.' + c + '0', '0.' + w + c],
        'Onda birler basamağında rakam yoksa yer tutucu olarak 0 yazılmalıdır: ' + w + '.0' + c + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 哪個「0」刪去後小數值會改變？
      var w = H.ri(2, 8), d = H.ri(3, 9);
      return H.mkQ(2, 'Aşağıdaki ondalık sayılardan hangisindeki tüm «0» rakamları silinirse sayının değeri «değişir»?',
        w + '.0' + d, [w + '.' + d + '0', w + '.' + d + '00', (w + 1) + '.50'],
        w + '.0' + d + ' sayısındaki 0 onda birler basamağındadır (ortada yer tutar), silinirse ' + w + '.' + d + ' olur ve değeri büyür! Diğer üç seçenekteki 0\'lar sondadır.',
        { mode: 'mc', trap: 'Ortadaki sıfırlar silinemez, yalnızca sondaki sıfırlar silinebilir' });
    },
    function () { // T14 [陷阱] 小數排序（含整數、一位、兩位小數，全對才給分）
      var w = H.ri(4, 7);
      var a = w + '.09', b = w + '.19', c = w + '.2', d = w + '.25';
      return H.mkQ(2, '"' + c + ', ' + a + ', ' + d + ', ' + b + '” kesirlerini [küçükten büyüğe] sıralayın (tümü doğru olmalıdır):',
        a + ' ＜ ' + b + ' ＜ ' + c + ' ＜ ' + d,
        [c + ' ＜ ' + a + ' ＜ ' + b + ' ＜ ' + d, a + ' ＜ ' + c + ' ＜ ' + b + ' ＜ ' + d, d + ' ＜ ' + c + ' ＜ ' + b + ' ＜ ' + a],
        'verilen ' + c + ' sonuna sıfır ekleyerek ' + c + ' 0 şeklinde yazıp basamak basamak karşılaştırırsak: ' + a + ' ＜ ' + b + ' ＜ ' + c + ' ＜ ' + d + '。',
        { mode: 'mc', trap: 'Bir ondalık basamaklı sayıyı iki basamaklıdan küçük sanma' });
    },
    function () { // T15 [陷阱] 跑步計時比賽（時間越短越快＝冠軍！）
      var p = H.pickN(H.NAMES, 3);
      var t1 = '13.85', t2 = '13.9', t3 = '14.02';
      return H.mkQ(2, '100 m koşu finalinde ' + p[0] + ': ' + t2 + ' saniye, ' + p[1] + ': ' + t1 + ' saniye, ' + p[2] + ': ' + t3 + ' saniye. Şampiyon kimdir?',
        p[1], [p[0], p[2], p[0] + ' ile ' + p[1] + ' Ortak şampiyon'],
        'Koşu süresi ne kadar azsa o kadar hızlıdır! 13.85 < 13.90 < 14.02 olduğu için şampiyon ' + p[1] + ' olur (en büyük sayıyı seçmeyin!).',
        { mode: 'mc', trap: 'Koşu süresi ne kadar küçükse o kadar hızlıdır' });
    },
    function () { // T16 [陷阱] 兩位小數之間有多少個兩位小數 vs 無限多個小數
      return H.mkQ(2, '«0.5» ile «0.6» arasında (0.5 ve 0.6 hariç) toplam kaç tane «iki ondalık basamaklı» sayı vardır?',
        '9 tane', ['0 tane', '10 tane', 'Sonsuz sayıda'],
        '0.51, 0.52, 0.53, 0.54, 0.55, 0.56, 0.57, 0.58, 0.59 olmak üzere tam 9 tane iki ondalık basamaklı sayı vardır (basamak sınırı olmasaydı sonsuz sayıda olurdu).',
        { mode: 'mc', trap: 'İki ondalık basamaklı sayı adedi (9 adet; 0 veya 10 demeyin)' });
    },
    function () { // T17 [陷阱] 1 米 5 厘米誤寫成 1.5 米陷阱
      var m = H.ri(2, 6), cm = H.ri(3, 9);
      return H.mkQ(2, '"' + m + ' metre ' + cm + ' cm» uzunluğunu «m» cinsinden ondalık olarak yazarsak doğru cevap nedir?',
        m + '.0' + cm + ' metre', [m + '.' + cm + ' metre', m + '.' + cm + ' 0 m', '0.' + m + cm + ' metre'],
        cm + ' santimetre = ' + cm + '/100 m = 0.0 ' + cm + ' m; onda birler basamağına 0 yazılmalıdır, sonuç: ' + m + '.0' + cm + ' m (' + m + '.' + cm + ' m = ' + m + ' metre ' + (cm * 10) + ' cm değildir!).',
        { mode: 'mc', trap: 'Tek basamaklı cm\'yi m\'ye çevirirken onda birler basamağına 0 koymayı unutma' });
    },
    function () { // T18 [陷阱] 同一數字在不同位值的倍數關係
      var d = H.ri(3, 8);
      return H.mkQ(2, '« ' + d + '.0' + d + ' » sayısında birler basamağındaki « ' + d + ' » rakamı, yüzde birler basamağındaki « ' + d + ' » rakamının kaç katıdır?',
        '100 katı', ['10 katı', '1000 katı', '1 katı'],
        'Birler basamağı ' + d + ', yüzde birler basamağı 0.0 ' + d + ' değerini temsil eder; aralarında iki basamak (10 × 10) olduğundan 100 katıdır!',
        { mode: 'mc', trap: 'İki basamak fark 10 kat değil 100 kattır' });
    },
    function () { // T19 [高階] 用數字卡組大於某數的最小兩位小數（思考題）
      return H.mkQ(3, '(Düşünme Sorusu) «0, 3, 5, 8» rakam kartlarını ve ondalık noktayı birer kez kullanarak «3\'ten büyük en küçük iki ondalık basamaklı sayıyı» oluşturun. Bu sayı kaçtır?',
        '30.58', ['3.058', '35.08', '3.58'],
        'Sayı «iki ondalık basamaklı» (noktadan sonra tam iki basamak) olmalı ve dört kartın tümü kullanılmalıdır; bu yüzden tam kısım iki basamaklıdır. 3\'ten büyük en küçük değer için tam kısım en küçük iki basamaklı sayı 30, ondalık kısım 58 seçilerek 30.58 elde edilir (3.058 üç ondalık basamaklı olduğu için koşula uymaz!).',
        { mode: 'mc', trap: 'İki ondalık basamaklı olma ve 4 kartı da kullanma koşulu' });
    },
    function () { // T20 [高階] 跳遠與跑步雙向比較應用題
      var p = H.pickN(H.NAMES, 3);
      return H.mkQ(3, '(Problem) Durarak uzun atlama yarışmasında ' + p[0] + ': 1.65 m, ' + p[1] + ': 1.7 m, ' + p[2] + ': 1 m 68 cm atladı. Dereceleri büyükten küçüğe 1., 2. ve 3. olarak sıralayın (tamamı doğru olmalıdır):',
        p[1] + ' (1.), ' + p[2] + ' (2.), ' + p[0] + ' (3.)',
        [p[2] + ' (1.), ' + p[0] + ' (2.), ' + p[1] + ' (3.)', p[0] + ' (1.), ' + p[2] + ' (2.), ' + p[1] + ' (3.)', p[1] + ' (1.), ' + p[0] + ' (2.), ' + p[2] + ' (3.)'],
        'Hepsini m\'ye çevirin: ' + p[1] + ' 1.70 m > ' + p[2] + ' 1.68 m > ' + p[0] + ' 1.65 m (uzun atlamada mesafe ne kadar uzunsa derece o kadar iyidir!).',
        { mode: 'mc', trap: 'Birimleri eşitleme ve bir basamaklı ondalığa sıfır ekleyip karşılaştırma' });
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
      return H.mkQ(1, 'Hesaplayınız: ' + a.toFixed(1) + ' + ' + b.toFixed(1) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(ans - 1, 1), 1), H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(ans + 0.1, 1), 1)],
        'Ondalık noktaları hizalayarak toplayın: ' + a.toFixed(1) + ' + ' + b.toFixed(1) + ' = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數加法
      var a = H.ri(125, 485) / 100, b = H.ri(135, 395) / 100;
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Hesaplayınız: ' + a.toFixed(2) + ' + ' + b.toFixed(2) + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 0.1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'Ondalık noktaları hizalayıp basamak basamak toplayın, sondaki 0 varsa sadeleştirin; sonuç: ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T03 一位小數減法（退位）
      var b = H.ri(16, 48) / 10, a = H.rd(b + H.ri(14, 39) / 10, 1);
      if (Math.round(a * 10) % 10 >= Math.round(b * 10) % 10) { a = H.rd(Math.floor(a) + 0.2, 1); b = H.rd(Math.floor(b) + 0.7, 1); if (a <= b) a = H.rd(b + 2.5, 1); }
      var ans = H.rd(a - b, 1);
      return H.mkQ(1, 'Hesaplayınız: ' + a.toFixed(1) + ' − ' + b.toFixed(1) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(Math.abs(ans - 0.5), 1), 1), H.fmt(H.rd(a + b, 1), 1)],
        'Ondalık noktaları hizalayın; onda birler basamağında çıkarma yetmezse birler basamağından 1 onluk alın: ' + a.toFixed(1) + ' − ' + b.toFixed(1) + ' = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T04 兩位小數減法
      var a = H.pick([8.42, 9.35, 7.24, 6.53]), b = H.pick([2.68, 3.79, 4.86]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(1, 'Hesaplayınız: ' + a.toFixed(2) + ' − ' + b.toFixed(2) + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 0.1, 2), 2), H.fmt(H.rd(ans + 0.2, 2), 2)],
        'Ondalık noktaları hizalayıp onluk bozarak çıkarın; sonuç: ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T05 異位小數加法（一位加兩位，小數點對齊！）
      var a = H.pick([4.6, 5.8, 7.4, 8.9]), b = H.pick([2.35, 3.47, 1.86]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' + ' + b + ' = (ondalık noktaları hizalayın, son basamakları değil!)',
        H.fmt(ans, 2), [H.fmt(H.rd(a / 10 + b, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'verilen ' + a + ' sayısı ' + a.toFixed(2) + ' şeklinde yazılıp ondalık noktalar hizalanarak toplanır: ' + a.toFixed(2) + ' + ' + b + ' = ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T06 整數加小數
      var a = H.ri(8, 25), b = H.pick([3.45, 4.78, 6.25, 2.85]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' + ' + b + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(a / 100 + b, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'Tam sayının ondalık noktası birler basamağının sağındadır (' + a + '.00); hizalayıp toplarsak: ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T07 購物總價（兩件小數標價）
      var name = H.pick(H.NAMES), i1 = H.pick(H.ITEMS_STATIONERY), i2 = H.pick(H.ITEMS_SNACK);
      var p1 = H.pick([12.5, 16.8, 18.4]), p2 = H.pick([6.8, 9.5, 7.6]);
      var ans = H.rd(p1 + p2, 1);
      return H.mkQ(1, name + ' şu ürünleri aldı: ' + p1.toFixed(1) + ' TL değerinde bir ' + i1 + ' ve bir tane de ' + p2.toFixed(1) + ' TL değerinde bir ' + i2 + '; toplam kaç dolar ödemelidir?',
        H.money(ans), [H.money(H.rd(p1 - p2, 1)), H.money(H.rd(ans + 1, 1)), H.money(H.rd(ans - 1, 1))],
        p1.toFixed(1) + ' + ' + p2.toFixed(1) + ' = ' + H.fmt(ans, 1) + ' TL.', { mode: 'fill' });
    },
    function () { // T08 身高差距
      var p = H.pickTwo(H.NAMES), h1 = H.pick([1.48, 1.52, 1.56]), h2 = H.pick([1.34, 1.39, 1.41]);
      var diff = H.rd(h1 - h2, 2);
      return H.mkQ(1, p[0] + ' Yükseklik ' + h1.toFixed(2) + ' m, ' + p[1] + ' Yükseklik ' + h2.toFixed(2) + ' metre. ' + p[0] + ', ' + p[1] + ' kişisinden kaç m daha uzundur?',
        H.fmt(diff, 2) + ' metre', [H.fmt(H.rd(h1 + h2, 2), 2) + ' metre', H.fmt(H.rd(diff + 0.1, 2), 2) + ' metre', H.fmt(H.rd(diff + 0.02, 2), 2) + ' metre'],
        h1.toFixed(2) + ' − ' + h2.toFixed(2) + ' = ' + H.fmt(diff, 2) + ' metre.', { mode: 'fill' });
    },
    function () { // T09 小數連加巧算（湊整法）
      var a = H.pick([3.4, 4.7, 5.6, 6.8]), c = H.rd(10 - a, 1), b = H.pick([2.85, 4.35, 3.75]);
      var ans = H.rd(10 + b, 2);
      return H.mkQ(1, 'Pratik hesap: ' + a + ' + ' + b + ' + ' + c + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2)],
        'Önce ' + a + ' + ' + c + ' sayısını 10\'a tamamlayın, sonra ekleyin: ' + b + ' , sonuç ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T10 兩位小數相加化簡去尾零
      var a = H.pick([2.35, 3.45, 4.65]), b = H.pick([1.65, 2.55, 3.35]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Hesaplayınız: ' + a.toFixed(2) + ' + ' + b.toFixed(2) + ' = (sondaki gereksiz 0\'ları silin)',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        a.toFixed(2) + ' + ' + b.toFixed(2) + ' = ' + ans.toFixed(2) + '; sondaki 0 silinince sonuç: ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T11 兩位小數連減性質（a － b － c ＝ a － (b ＋ c)）
      var b = H.pick([1.35, 2.48, 3.64]), c = H.rd(5 - b, 2), a = H.pick([12.7, 15.8, 18.6]);
      var ans = H.rd(a - 5, 1);
      return H.mkQ(1, 'Pratik hesap: ' + a + ' − ' + b.toFixed(2) + ' − ' + c.toFixed(2) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(a - b + c, 2), 2), H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(ans - 1, 1), 1)],
        'İki sayıyı art arda çıkarmak = iki sayının toplamını çıkarmaktır: ' + a + ' − (' + b.toFixed(2) + ' + ' + c.toFixed(2) + ') = ' + a + ' − 5 = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T12 估算小數加減
      var a = H.pick([19.85, 29.92, 39.78]), b = H.pick([10.15, 20.08, 14.95]);
      var est = Math.round(a) + Math.round(b);
      return H.mkQ(1, 'Aşağıdaki tam sayılardan hangisi « ' + a + ' + ' + b + '" işleminin sonucuna en yakındır?',
        String(est), [String(est - 10), String(est + 10), String(Math.round(a) - Math.round(b))],
        a + ' ≈ ' + Math.round(a) + '，' + b + ' ≈ ' + Math.round(b) + ', toplam yaklaşık ' + est + '。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 整數減兩位小數（補 .00 連續退位！）
      var a = H.pick([10, 20, 50]), b = H.pick([3.48, 6.75, 8.26, 4.59]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(2, 'Hesaplayınız: ' + a + ' − ' + b.toFixed(2) + ' = (.00 ekleyip art arda onluk bozmaya dikkat edin!)',
        H.fmt(ans, 2), [H.fmt(H.rd(a - Math.floor(b) + (b % 1), 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2)],
        'Mutlaka ' + a + ' sayısını ' + a + '.00 şeklinde yazıp çıkarın: ' + a + '.00 − ' + b.toFixed(2) + ' = ' + H.fmt(ans, 2) + ' (en sık yapılan hata: onluk bozmadan ondalık kısmı aynen aşağı yazmak!).',
        { mode: 'fill', trap: 'Tam sayıdan ondalık çıkarırken .00 ekleyip onluk bozmayı unutma' });
    },
    function () { // T14 [陷阱] 一位小數減兩位小數（百分位須補 0 退位！）
      var a = H.pick([8.2, 9.4, 7.3, 6.5]), b = H.pick([2.68, 3.75, 4.86]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(2, 'Hesaplayınız: ' + a.toFixed(1) + ' − ' + b.toFixed(2) + ' = (önce eksilenin yüzde birler basamağına 0 eklemeyi unutmayın!)',
        H.fmt(ans, 2), [H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans + 0.08, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        'verilen ' + a.toFixed(1) + ' sayısını ' + a.toFixed(2) + ' şeklinde yazıp onluk bozarak çıkarın: ' + a.toFixed(2) + ' − ' + b.toFixed(2) + ' = ' + H.fmt(ans, 2) + '。',
        { mode: 'fill', trap: 'Bir basamaklıdan iki basamaklıyı çıkarırken yüzde birler basamağına 0 eklemeyi unutma' });
    },
    function () { // T15 [陷阱] 逆向比較小數加減（「甲比乙少 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.pick([14.6, 18.5, 22.8]), diff = H.pick([3.75, 4.65, 5.45]);
      var b = H.rd(a + diff, 2);
      return H.mkQ(2, p[0] + ' Toplam ' + a.toFixed(1) + ' TL\'si var; ' + p[1] + ' adlı arkadaşınınkinden tam şu kadar "az": ' + diff.toFixed(2) + ' TL. ' + p[1] + ' kaç TL\'si vardır?',
        H.money(b), [H.money(H.rd(a - diff, 2)), H.money(H.rd(b - 1, 2)), H.money(H.rd(b + 1, 2))],
        p[0] + ', ' + p[1] + ' daha azdır, yani ' + p[1] + ' daha fazladır, toplama yapılır: ' + a.toFixed(1) + ' + ' + diff.toFixed(2) + ' = ' + H.fmt(b, 2) + ' TL\'dir («az» kelimesini görüp yanlışlıkla çıkarma yapmayın!).',
        { mode: 'fill', trap: 'Ters karşılaştırmada "az" görüldüğünde toplama yapılır' });
    },
    function () { // T16 [陷阱] 單位不統一（元與角／升與毫升／米與厘米）
      var L = H.pick([1.45, 2.35, 1.85]), ml = H.pick([650, 750, 850]);
      var ans = H.rd(L + ml / 1000, 2);
      return H.mkQ(2, 'Bir şişe meyve suyunda başlangıçta ' + L + ' L vardı, annesi ' + ml + ' mL daha ekledi. Şimdi şişede toplam kaç «L» meyve suyu vardır?',
        H.fmt(ans, 2) + ' litre eksik', [H.fmt(H.rd(L + ml, 2), 2) + ' litre eksik', H.fmt(H.rd(L + ml / 100, 2), 2) + ' litre eksik', H.fmt(H.rd(L - ml / 1000, 2), 2) + ' litre eksik'],
        'Önce birimleri eşitleyin: ' + ml + ' mililitre = ' + (ml / 1000) + ' L; toplam ' + L + ' + ' + (ml / 1000) + ' = ' + H.fmt(ans, 2) + ' litre.',
        { mode: 'fill', trap: 'L ile mL\'yi dönüştürmeden doğrudan toplama' });
    },
    function () { // T17 [陷阱] 含括號小數加減混合
      var a = 20, b = H.pick([6.45, 7.85, 8.35]), c = H.pick([4.6, 5.4, 3.8]);
      var ans = H.rd(a - (b + c), 2);
      return H.mkQ(2, 'Hesaplayınız: ' + a + ' − (' + b.toFixed(2) + ' + ' + c.toFixed(1) + ') =',
        H.fmt(ans, 2), [H.fmt(H.rd(a - b + c, 2), 2), H.fmt(H.rd(b + c, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        'Önce parantez içini hesaplayın: ' + b.toFixed(2) + ' + ' + c.toFixed(2) + ' = ' + H.fmt(b + c, 2) + '; ardından ' + a + '.00 − ' + H.fmt(b + c, 2) + ' = ' + H.fmt(ans, 2) + '。',
        { mode: 'fill', trap: 'Parantezi açarken işareti değiştirmeme ve tam sayıda onluk bozma hatası' });
    },
    function () { // T18 [陷阱] 看錯小數點／算錯一位反推正確答案
      var a = H.pick([4.5, 6.2, 7.8]), b = H.pick([2.35, 3.45]);
      var wrong = H.rd(a + b * 10, 1); // 把小數點看右移了一位
      var right = H.rd(a + b, 2);
      return H.mkQ(2, 'Zeynep "' + a + ' + ' + b + ' » işlemini yaparken yanlışlıkla ' + b + ' sayısının ondalık noktasını görmeyip bir basamak sağa kaydırarak ' + (b * 10).toFixed(1) + ' olarak topladı. Bulduğu yanlış sonuç, doğru sonuçtan kaç fazladır?',
        H.fmt(H.rd(wrong - right, 2), 2), [H.fmt(right, 2), H.fmt(wrong, 2), H.fmt(H.rd(b * 10, 1), 1)],
        'Yanlış sonuç = ' + wrong + ', doğru sonuç = ' + right + '; fazlalık: ' + wrong + ' − ' + right + ' = ' + H.fmt(H.rd(wrong - right, 2), 2) + '。',
        { mode: 'fill', trap: 'Ondalık noktayı yanlış okuyup farkı bulma' });
    },
    function () { // T19 [高階] 購物兩項並用優惠券減免，付 100 元找回（列式應用題）
      var name = H.pick(H.NAMES), p1 = H.pick([38.5, 42.8, 46.5]), p2 = H.pick([26.4, 29.6, 31.8]);
      var coupon = 10, paid = 100;
      var net = H.rd(p1 + p2 - coupon, 1), change = H.rd(paid - net, 1);
      return H.mkQ(3, '(İşlemli problem) ' + name + ' kitapçıdan ' + p1.toFixed(1) + ' TL\'ye bir hikâye kitabı ve ' + p2.toFixed(1) + ' TL\'ye bir kalem kutusu aldı; kasada 10 TL\'lik bir hediye çeki kullandı (toplam tutardan 10 TL düştü). 100 TL verdiyse kaç TL para üstü almalıdır? (Parantezli işlem kurunuz)',
        H.money(change), [H.money(net), H.money(H.rd(paid - p1 - p2, 1)), H.money(H.rd(change - coupon, 1))],
        'İşlem: 100 - (' + p1.toFixed(1) + ' + ' + p2.toFixed(1) + ' − 10) = 100 − ' + H.fmt(net, 1) + ' = ' + H.fmt(change, 1) + ' TL.',
        { mode: 'word', trap: 'Hediye çeki indirimi ve parantezle para üstü hesaplama' });
    },
    function () { // T20 [高階] 連油桶稱重求淨油重與空桶重（經典港式奧數/名校題）
      var oil = H.pick([4.6, 5.2, 6.4]), empty = H.pick([0.85, 0.95, 1.15]);
      var full = H.rd(oil + empty, 2), half = H.rd(oil / 2 + empty, 2);
      return H.mkQ(3, '(İşlemli Problem) Bir teneke yer fıstığı yağı, tenekesiyle birlikte toplam ' + full.toFixed(2) + ' kg gelmektedir. Yağın «yarısı» kullanıldıktan sonra tenekesiyle birlikte toplam ' + half.toFixed(2) + ' kilogramdır. Başlangıçta tenekede kaç kilogram yer fıstığı yağı vardır? Boş teneke kaç kilogramdır?',
        'Yer fıstığı yağı ' + H.fmt(oil, 1) + ' kilogram, boş teneke ' + empty.toFixed(2) + ' kilogram',
        ['Yer fıstığı yağı ' + H.fmt(oil / 2, 1) + ' kilogram, boş teneke ' + empty.toFixed(2) + ' kilogram',
         'Yer fıstığı yağı ' + H.fmt(oil, 1) + ' kilogram, boş teneke ' + H.fmt(H.rd(full - oil / 2, 2), 2) + ' kilogram',
         'Yer fıstığı yağı ' + H.fmt(H.rd(full - empty * 2, 2), 2) + ' kilogram, boş teneke ' + empty.toFixed(2) + ' kilogram'],
        'Yarım yağ ağırlığı = ' + full.toFixed(2) + ' − ' + half.toFixed(2) + ' = ' + H.fmt(oil / 2, 1) + ' kilogram; tam yağ ağırlığı = ' + H.fmt(oil / 2, 1) + ' + ' + H.fmt(oil / 2, 1) + ' = ' + H.fmt(oil, 1) + ' kilogram; boş teneke = ' + full.toFixed(2) + ' − ' + H.fmt(oil, 1) + ' = ' + empty.toFixed(2) + ' kg "daha ağırdır".',
        { mode: 'word', trap: 'Tenekeyle toplam ağırlıktan yarım yağ ağırlığı çıkarılırken teneke ağırlığı çıkarılmaz' });
    }
  ];

  // =========================================================================
  // 11. MATH-P4-11-PERIM：周界（一）：長方形、正方形與凹角平移（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-11-PERIM'] = [
    function () { // T01 長方形周界基本計算（附 SVG）
      var L = H.ri(9, 18), W = H.ri(4, 8), p = 2 * (L + W);
      return H.mkQ(1, 'Şekle bakarak bu dikdörtgenin çevresini hesaplayın:',
        p + ' cm', [(L + W) + ' cm', (L * W) + ' cm', (2 * L + W) + ' cm'],
        'Dikdörtgenin çevresi = (Uzun kenar + Kısa kenar) × 2 = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.rect(L, W, 'cm') });
    },
    function () { // T02 正方形周界基本計算（附 SVG）
      var s = H.ri(6, 16), p = 4 * s;
      return H.mkQ(1, 'Şekle bakarak bu karenin çevresini hesaplayın:',
        p + ' cm', [(s * s) + ' cm', (s * 2) + ' cm', (s + 4) + ' cm'],
        'Karenin çevresi = Kenar uzunluğu × 4 = ' + s + ' × 4 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.rect(s, s, 'cm') });
    },
    function () { // T03 已知正方形周界反推邊長
      var s = H.ri(7, 19), p = 4 * s;
      return H.mkQ(1, 'Kare şeklindeki bir mendilin çevresi ' + p + ' santimetredir. Bir kenar uzunluğu kaç santimetredir?',
        s + ' santimetre', [(p / 2) + ' santimetre', (p - 4) + ' santimetre', (s * s) + ' santimetre'],
        'Karenin kenar uzunluğu = Çevre ÷ 4 = ' + p + ' ÷ 4 = ' + s + ' santimetredir.', { mode: 'fill' });
    },
    function () { // T04 已知長方形周界與長，反推闊（先除以 2！）
      var L = H.ri(11, 20), W = H.ri(5, 10), p = 2 * (L + W);
      return H.mkQ(1, 'Dikdörtgen şeklindeki bir resim çerçevesinin çevresi ' + p + ' cm, uzun kenarı ' + L + ' cm\'dir. Kısa kenarı kaç cm\'dir?',
        W + ' cm', [(p - L) + ' cm', (p - 2 * L) + ' cm', (W * 2) + ' cm'],
        'Uzun kenar + Kısa kenar = ' + p + ' ÷ 2 = ' + (L + W) + ' cm; kısa kenar = ' + (L + W) + ' − ' + L + ' = ' + W + ' cm (2\'ye bölmeyi unutmayın!).', { mode: 'fill' });
    },
    function () { // T05 L 形凹角平移求周界（附 SVG）
      var L = H.ri(12, 20), W = H.ri(8, 14), p = 2 * (L + W);
      return H.mkQ(1, 'Şekildeki L biçimli çokgenin (tüm açıları dik açıdır) kenar öteleme yöntemiyle çevresini bulun:',
        p + ' cm', [(L + W) + ' cm', (p + 8) + ' cm', (L * W) + ' cm'],
        'Girintideki yatay ve dikey kısa kenarları dışarı ötelediğimizde tam olarak uzun kenarı ' + L + ' cm, genişliği ' + W + ' cm olan tam bir dikdörtgen elde edilir! Çevre = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.lShape(L, W, null, null, 'cm') });
    },
    function () { // T06 操場跑多圈（周界 × 圈數）
      var L = H.pick([60, 80, 100]), W = H.pick([40, 50]), laps = H.ri(3, 5);
      var p = 2 * (L + W), tot = p * laps;
      return H.mkQ(1, 'Dikdörtgen şeklindeki bir basketbol sahasının uzun kenarı ' + L + ' metre, kısa kenarı ' + W + ' metredir. Emir sahanın çevresinde ' + laps + ' tur koştuğuna göre toplam kaç metre koşmuştur?',
        tot + ' metre', [p + ' metre', ((L + W) * laps) + ' metre', (L * W * laps) + ' metre'],
        '1 turun çevresi = (' + L + ' + ' + W + ') × 2 = ' + p + ' metre; ' + laps + ' tur = ' + p + ' × ' + laps + ' = ' + tot + ' metre.', { mode: 'fill' });
    },
    function () { // T07 兩倍關係長方形求周界
      var W = H.ri(5, 11), L = W * 2, p = 2 * (L + W);
      return H.mkQ(1, 'Bir dikdörtgenin kısa kenarı ' + W + ' santimetredir. Uzun kenarı kısa kenarının 2 katı olduğuna göre çevresi kaç santimetredir?',
        p + ' santimetre', [(L + W) + ' santimetre', (W * 4) + ' santimetre', (L * W) + ' santimetre'],
        'Uzun kenar = ' + W + ' × 2 = ' + L + ' santimetre; çevre = (' + L + ' + ' + W + ') × 2 = ' + p + ' santimetredir.', { mode: 'fill' });
    },
    function () { // T08 三角形／不規則多邊形周界（各邊相加）
      var a = H.ri(7, 13), b = H.ri(8, 14), c = H.ri(9, 15), d = H.ri(6, 12);
      var p = a + b + c + d;
      return H.mkQ(1, 'Düzgün olmayan bir dörtgenin dört kenar uzunluğu sırasıyla ' + a + ' cm, ' + b + ' cm, ' + c + ' cm ve ' + d + ' cm\'dir; çevresi kaç cm\'dir?',
        p + ' cm', [(p * 2) + ' cm', (p - d) + ' cm', (a + b + c) + ' cm'],
        'Dört dış kenar uzunluğunu toplayalım: ' + a + ' + ' + b + ' + ' + c + ' + ' + d + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T09 等邊多邊形周界（正六邊形／正五邊形）
      var sides = H.pick([5, 6, 8]), len = H.ri(6, 14), p = sides * len;
      var sName = sides === 5 ? 'Düzgün beşgen' : (sides === 6 ? 'Düzgün altıgen' : 'Düzgün sekizgen');
      return H.mkQ(1, 'Bir ' + sName + ' in her bir kenarı ' + len + ' cm\'dir; çevresi kaç cm\'dir?',
        p + ' cm', [(len * 4) + ' cm', (p + len) + ' cm', (len + sides) + ' cm'],
        sName + ' Toplam ' + sides + ' tane eşit kenarı vardır, çevre = ' + len + ' × ' + sides + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T10 周界概念（封閉圖形外圍總長度）
      return H.mkQ(1, '"Çevre" kavramıyla ilgili aşağıdaki ifadelerden hangisi "doğru"dur?',
        'Çevre, kapalı bir düzlemsel şeklin dış sınırlarının toplam uzunluğudur ve uzunluk birimleriyle (ör. cm, m) ölçülür',
        ['Çevre, şeklin iç bölgesinin kapladığı büyüklüktür ve cm² ile ölçülür', 'Çevresi daha büyük olan bir dikdörtgenin alanı da mutlaka daha büyüktür', 'Şeklin içindeki ayırıcı çizgiler de çevreye dâhil edilir'],
        'Çevre yalnızca şeklin "en dış" sınırının toplam uzunluğunu hesaplar; birimi cm veya m\'dir (cm² değil) ve iç çizgiler eklenmez.', { mode: 'mc' });
    },
    function () { // T11 給定長比闊多 X 求周界
      var W = H.ri(6, 12), d = H.ri(4, 9), L = W + d, p = 2 * (L + W);
      return H.mkQ(1, 'Dikdörtgen şeklindeki bir çalışma masasının kısa kenarı ' + W + ' cm, uzun kenarı kısa kenarından ' + d + ' cm daha uzundur. Masa yüzeyinin çevresi kaç cm\'dir?',
        p + ' cm', [(2 * (W + d)) + ' cm', (L + W) + ' cm', (2 * (W + W - d)) + ' cm'],
        'Uzun kenar = ' + W + ' + ' + d + ' = ' + L + ' cm; çevre = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T12 兩個正方形並排拼成長方形求周界（少掉 2 條內邊！）
      var s = H.ri(5, 11), p = 6 * s;
      return H.mkQ(1, 'Her birinin kenar uzunluğu ' + s + ' cm olan iki kare yan yana birleştirilerek büyük bir dikdörtgen oluşturuluyor. Bu büyük dikdörtgenin çevresi kaç cm\'dir?',
        p + ' cm', [(8 * s) + ' cm', (4 * s) + ' cm', (7 * s) + ' cm'],
        'Yeni dikdörtgenin uzun kenarı ' + (2 * s) + ' cm, genişliği ' + s + ' cm, çevre = (' + (2 * s) + ' + ' + s + ') × 2 = ' + p + ' cm (birleşim yerindeki 2 kenar içeride kaldığı için çevreye katılmaz!).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 凹字形周界（必加回兩條垂直凹入邊！附 SVG）
      var L = H.ri(14, 20), W = H.ri(10, 14), nw = H.ri(4, 6), nd = H.ri(3, 5);
      var p = 2 * (L + W) + 2 * nd;
      return H.mkQ(2, 'Şekildeki "U biçimli" girintili çokgenin (tüm açıları dik açıdır) çevresini bulun: (Üstteki içeri doğru iki dikey kenara dikkat edin!)',
        p + ' cm', [(2 * (L + W)) + ' cm', (2 * (L + W) + nd) + ' cm', (2 * (L + W) + 2 * nw) + ' cm'],
        'Dış dikdörtgen çerçeve çevresi = (' + L + ' + ' + W + ') × 2 = ' + (2 * (L + W)) + ' cm; üstteki yatay taban yukarı ötelenip düzleştirildiğinde sağ ve solda derinliği ' + nd + ' cm olan 2 girinti kenarı fazladan kalır, bu nedenle toplam çevre = ' + (2 * (L + W)) + ' + 2 × ' + nd + ' = ' + p + ' cm!',
        { mode: 'fill', svg: H.SVG4.uShape(L, W, nw, nd, 'cm'), trap: 'Girintili şeklin çevresine iki iç kenarı eklemeyi unutma' });
    },
    function () { // T14 [陷阱] 靠牆圍長方形花圃（只圍 3 邊，最短籬笆長邊靠牆！）
      var L = H.ri(12, 20), W = H.ri(6, 10);
      var minFence = L + 2 * W;
      return H.mkQ(2, 'Bir çiçekçi, uzun bir duvara yaslayarak uzun kenarı ' + L + ' metre, kısa kenarı ' + W + ' metre olan dikdörtgen biçiminde bir çiçek bahçesini çitle çeviriyor (duvar tarafına çit çekilmeyecektir). En az kaç metre çit gerekir?',
        minFence + ' metre', [(2 * (L + W)) + ' metre', (2 * L + W) + ' metre', (L + W) + ' metre'],
        'Daha uzun kenarı (' + L + ' metre) duvara yaslamak en az çit gerektirir: En az 1 uzun kenar + 2 kısa kenar = ' + L + ' + ' + W + ' × 2 = ' + minFence + ' metre daha kısadır!',
        { mode: 'fill', trap: 'Duvara yaslı çit yalnızca 3 kenarı çevreler (uzun kenar duvara yaslanırsa en tasarruflu olur)' });
    },
    function () { // T15 [陷阱] 鐵線由長方形改摺成正方形（周界守恆！）
      var L = H.ri(10, 16), W = L - H.pick([4, 6, 8]);
      var p = 2 * (L + W), s = p / 4;
      return H.mkQ(2, 'Tam olarak uzun kenarı ' + L + ' cm, genişliği ' + W + ' cm olan bir dikdörtgen oluşturan tel açılıp yeniden bir kare yapılıyor. Bu karenin bir kenar uzunluğu kaç cm\'dir?',
        s + ' cm', [p + ' cm', (L + W) + ' cm', (s + 2) + ' cm'],
        'Telin toplam uzunluğu (çevre) değişmez = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm; karenin kenar uzunluğu = ' + p + ' ÷ 4 = ' + s + ' cm。',
        { mode: 'fill', trap: 'Yeniden şekillendirilen telin çevresi değişmez' });
    },
    function () { // T16 [陷阱] 正方形角上剪去一個小正方形（周界不變！）
      var big = H.ri(12, 20), cut = H.ri(3, 5), p = 4 * big;
      return H.mkQ(2, 'Kenar uzunluğu ' + big + ' cm olan kare şeklindeki bir kâğıdın köşesinden kenar uzunluğu ' + cut + ' cm olan küçük bir kare kesilip çıkarılıyor. Kalan L biçimli kâğıdın "çevresi" kaç cm\'dir?',
        p + ' cm', [(p - 2 * cut) + ' cm', (p - 4 * cut) + ' cm', (p + 2 * cut) + ' cm'],
        'Köşeden küçük kare kesildikten sonra oluşan iki yeni kenar, kesilen iki dış kenara tam olarak eşittir; ötelendiğinde çevre hiç değişmez, hâlâ ' + big + ' × 4 = ' + p + ' cm!',
        { mode: 'fill', trap: 'Köşe kesilince çevrenin kısaldığını sanma' });
    },
    function () { // T17 [陷阱] 單位不統一求周界（米與厘米混用）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([60, 75, 80]);
      var L_cm = Math.round(L_m * 100), p = 2 * (L_cm + W_cm);
      return H.mkQ(2, 'Dikdörtgen şeklindeki bir duyuru panosunun uzun kenarı ' + L_m + ' metre, kısa kenarı ' + W_cm + ' santimetredir. Dış kenarına bir sıra şerit yapıştırılacaktır; toplam kaç "santimetre" şerit gerekir?',
        p + ' santimetre', [Math.round(2 * (L_m + W_cm)) + ' santimetre', (L_cm + W_cm) + ' santimetre', (p / 100) + ' santimetre'],
        L_m + ' metre = ' + L_cm + ' santimetre; çevre = (' + L_cm + ' + ' + W_cm + ') × 2 = ' + p + ' santimetredir.',
        { mode: 'fill', trap: 'Metre ve santimetre birimlerini dönüştürmeden çevre hesaplama' });
    },
    function () { // T18 [陷阱] 一張長方形對摺剪成兩個完全相同長方形，周界總和變化
      var L = H.ri(12, 20), W = H.ri(6, 10);
      return H.mkQ(2, 'Uzun kenarı ' + L + ' cm, genişliği ' + W + ' cm olan dikdörtgen bir kâğıt, "kısa kenara" paralel orta çizgisi boyunca ortadan ikiye kesilerek iki küçük dikdörtgene ayrılıyor. Bu iki küçük dikdörtgenin çevreleri toplamı başlangıçtakinden kaç cm daha fazladır?',
        (2 * W) + ' cm', [W + ' cm', (2 * L) + ' cm', '0 cm'],
        'Bir kesimle uzunluğu ' + W + ' cm olan 2 yeni kesim kenarı oluşur, bu nedenle toplam çevre artışı: ' + W + ' × 2 = ' + (2 * W) + ' cm!',
        { mode: 'fill', trap: 'Kesme işlemi iki yeni kesim kenarı uzunluğu ekler' });
    },
    function () { // T19 [高階] 長方形剪出最大正方形，求餘下長方形的周界（列式應用題）
      var L = H.ri(16, 24), W = H.ri(9, 13);
      var remL = W, remW = L - W;
      var remP = 2 * (remL + remW); // 奇妙規律：2*(W + L - W) = 2L！
      return H.mkQ(3, '(İşlemli problem) Uzun kenarı ' + L + ' cm, genişliği ' + W + ' cm olan dikdörtgen bir kartondan olabilecek en büyük kare kesilip çıkarılıyor. Kalan küçük dikdörtgenin çevresi kaç cm\'dir?',
        remP + ' cm', [(4 * W) + ' cm', (2 * (L + W) - 4 * W) + ' cm', (remL + remW) + ' cm'],
        'En büyük karenin kenar uzunluğu = ' + W + ' cm; kalan küçük dikdörtgenin kenarları ' + W + ' cm ve (' + L + ' − ' + W + ') = ' + remW + ' cm; çevre = (' + W + ' + ' + remW + ') × 2 = ' + remP + ' cm。',
        { mode: 'word', trap: 'Kalan dikdörtgenin çevresi, büyük çevreden küçük çevre çıkarılarak bulunamaz' });
    },
    function () { // T20 [高階] 3 個小長方形拼大正方形反推周界
      var w = H.ri(3, 6), L = w * 3, bigP = 4 * L, smallP = 2 * (L + w);
      return H.mkQ(3, '(Düşünme sorusu) Birbirinin aynısı 3 küçük dikdörtgen (uzun kenarı ' + L + ' cm, genişliği ' + w + ' cm) yan yana birleştirilerek büyük bir kare oluşturuluyor. Her bir küçük dikdörtgenin çevresi ile oluşturulan büyük karenin çevresi arasındaki fark kaç cm\'dir?',
        (bigP - smallP) + ' cm', [bigP + ' cm', smallP + ' cm', (3 * smallP - bigP) + ' cm'],
        'Büyük karenin kenar uzunluğu = ' + L + ' cm uzunluğundadır, çevre = ' + L + ' × 4 = ' + bigP + ' cm; küçük dikdörtgenin çevresi = (' + L + ' + ' + w + ') × 2 = ' + smallP + ' cm; fark = ' + bigP + ' − ' + smallP + ' = ' + (bigP - smallP) + ' cm。',
        { mode: 'word', trap: 'Birleştirilen şekillerde kenar ilişkisi ve çevre karşılaştırması' });
    }
  ];

  // =========================================================================
  // 12. MATH-P4-12-AREA1：面積（一）：cm²、m² 與長正方形面積逆算（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-12-AREA1'] = [
    function () { // T01 長方形面積基本計算（附 SVG）
      var L = H.ri(8, 17), W = H.ri(4, 9), area = L * W;
      return H.mkQ(1, 'Şekle bakarak bu dikdörtgenin alanını hesaplayın:',
        area + ' cm²', [(2 * (L + W)) + ' cm²', (L + W) + ' cm²', (area + L) + ' cm²'],
        'Dikdörtgenin alanı = Uzun kenar × Kısa kenar = ' + L + ' × ' + W + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.rect(L, W, 'cm') });
    },
    function () { // T02 正方形面積基本計算（附 SVG）
      var s = H.ri(5, 14), area = s * s;
      return H.mkQ(1, 'Şekle bakarak bu karenin alanını hesaplayın:',
        area + ' cm²', [(4 * s) + ' cm²', (2 * s) + ' cm²', (area + s) + ' cm²'],
        'Karenin alanı = Kenar uzunluğu × Kenar uzunluğu = ' + s + ' × ' + s + ' = ' + area + ' cm² (sakın 4 ile çarpmayın!).',
        { mode: 'fill', svg: H.SVG4.rect(s, s, 'cm') });
    },
    function () { // T03 選擇合適的面積單位（cm² 或 m²）
      var pack = H.pick([
        ['Bir sınıfın taban alanı', 'Metrekare (m²)', 'Santimetrekare (cm²)', 'Metre (m)', 'Santimetre (cm)'],
        ['Bir ulaşım kartının alanı', 'Santimetrekare (cm²)', 'Metrekare (m²)', 'Santimetre (cm)', 'Metre (m)'],
        ['Bir basketbol sahasının alanı', 'Metrekare (m²)', 'Santimetrekare (cm²)', 'Metre (m)', 'Kilometre (km)'],
        ['Bir matematik çalışma defteri kapağının alanı', 'Santimetrekare (cm²)', 'Metrekare (m²)', 'Santimetre (cm)', 'Milimetre (mm)']
      ]);
      return H.mkQ(1, '"' + pack[0] + '" için en uygun birim hangisidir?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Oda / saha gibi büyük alanlar için metrekare (m²); kart / kitap kapağı için santimetrekare (cm²) kullanılır.', { mode: 'mc' });
    },
    function () { // T04 已知長方形面積和長，反推闊
      var L = H.ri(8, 16), W = H.ri(4, 10), area = L * W;
      return H.mkQ(1, 'Dikdörtgen şeklindeki bir afişin alanı ' + area + ' cm², uzun kenarı ' + L + ' cm\'dir. Kısa kenarı kaç cm\'dir?',
        W + ' cm', [(area - L) + ' cm', (W * 2) + ' cm', (area / 2 - L) + ' cm'],
        'Kısa kenar = Alan ÷ Uzun kenar = ' + area + ' ÷ ' + L + ' = ' + W + ' cm。', { mode: 'fill' });
    },
    function () { // T05 已知正方形面積反推邊長（常見平方數）
      var s = H.pick([6, 7, 8, 9, 11, 12]), area = s * s;
      return H.mkQ(1, 'Kare şeklindeki bir yer karosunun alanı ' + area + ' santimetrekaredir. Bir kenar uzunluğu kaç santimetredir?',
        s + ' santimetre', [(area / 4) + ' santimetre', (area / 2) + ' santimetre', (s + 1) + ' santimetre'],
        'Çünkü ' + s + ' × ' + s + ' = ' + area + ', dolayısıyla kenar uzunluğu ' + s + ' santimetredir (alanı sakın 4\'e bölmeyin!).', { mode: 'fill' });
    },
    function () { // T06 平方米計算（課室／草地）
      var L = H.ri(9, 16), W = H.ri(6, 9), area = L * W;
      return H.mkQ(1, 'Dikdörtgen şeklindeki bir bilgisayar odasının uzun kenarı ' + L + ' metre, kısa kenarı ' + W + ' metredir. Taban alanı kaç metrekaredir?',
        area + ' m²', [(2 * (L + W)) + ' m²', (area + L) + ' m²', (area - W) + ' m²'],
        'Alan = ' + L + ' × ' + W + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T07 數格仔面積（每個方格邊長 1 cm）
      var cnt = H.ri(14, 29);
      return H.mkQ(1, 'Her bir karesinin alanı 1 cm² olan kareli kâğıtta bir desen ' + cnt + ' tam kare ve 4 yarım kare kaplamaktadır. Bu desenin alanı kaç cm²\'dir?',
        (cnt + 2) + ' cm²', [(cnt + 4) + ' cm²', cnt + ' cm²', (cnt + 8) + ' cm²'],
        '4 yarım kare 2 tam kare eder, toplam alan = ' + cnt + ' + 2 = ' + (cnt + 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 邊長倍數長方形求面積
      var W = H.ri(4, 9), L = W * 3, area = L * W;
      return H.mkQ(1, 'Bir dikdörtgenin kısa kenarı ' + W + ' cm, uzun kenarı kısa kenarının 3 katıdır. Alanı kaç cm²\'dir?',
        area + ' cm²', [(2 * (L + W)) + ' cm²', (W * 3) + ' cm²', (W * W) + ' cm²'],
        'Uzun kenar = ' + W + ' × 3 = ' + L + ' cm; alan = ' + L + ' × ' + W + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 兩塊相同長方形拼合面積
      var L = H.ri(7, 12), W = H.ri(4, 7), tot = 2 * L * W;
      return H.mkQ(1, 'Her birinin uzun kenarı ' + L + ' cm, genişliği ' + W + ' cm olan 2 dikdörtgen çıkartma üst üste gelmeden birleştirilirse toplam alan kaç cm² olur?',
        tot + ' cm²', [(L * W) + ' cm²', (tot * 2) + ' cm²', (2 * (L + W)) + ' cm²'],
        'Alanlar üst üste gelmediği için doğrudan toplanır: ' + (L * W) + ' × 2 = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T10 鋪地毯／油漆收費計算
      var L = H.ri(6, 10), W = H.ri(4, 7), rate = H.pick([40, 50, 60]);
      var area = L * W, cost = area * rate;
      return H.mkQ(1, 'Oturma odasının uzun kenarı ' + L + ' metre, kısa kenarı ' + W + ' metredir. Ahşap parke döşemenin metrekaresi ' + rate + ' dolardır. Toplamda kaç dolar ödenmelidir?',
        cost + ' TL', [(2 * (L + W) * rate) + ' TL', (area + rate) + ' TL', (cost + rate) + ' TL'],
        'Alan = ' + L + ' × ' + W + ' = ' + area + ' m²; ücret = ' + area + ' × ' + rate + ' = ' + cost + ' TL.', { mode: 'fill' });
    },
    function () { // T11 比較正方形與長方形面積
      var s = 8, L = 10, W = 6; // 64 vs 60 (same perimeter 32!)
      return H.mkQ(1, 'Kenar uzunluğu 8 cm olan bir kare ile uzun kenarı 10 cm, kısa kenarı 6 cm olan bir dikdörtgenin çevreleri eşittir (ikisi de 32 cm). Hangisinin alanı daha büyüktür ve kaç cm² daha büyüktür?',
        'Kare daha büyüktür, 4 cm² fazladır', ['Dikdörtgen daha büyüktür, 4 cm² fazladır', 'İkisinin alanı eşittir', 'Kare daha büyüktür, 8 cm² fazladır'],
        'Karenin alanı = 8 × 8 = 64 cm²; dikdörtgenin alanı = 10 × 6 = 60 cm²; çevreleri eşit olduğunda karenin alanı en büyüktür (4 cm² daha fazla).', { mode: 'mc' });
    },
    function () { // T12 正方形邊長擴大 2 倍面積變幾倍
      var k = H.pick([2, 3]);
      return H.mkQ(1, 'Bir karenin kenar uzunluğu başlangıçtakinin ' + k + ' katına çıkarılırsa alanı başlangıçtakinin kaç katı olur?',
        (k * k) + ' katı', [k + ' katı', (k * 4) + ' katı', (k * 2) + ' katı'],
        'Yeni alan = (' + k + 'a) × (' + k + 'a) = ' + (k * k) + ' a², yani başlangıçtakinin ' + (k * k) + ' katı!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 1 平方米 ＝ 10,000 平方厘米（萬倍進率大陷阱！）
      var m2 = H.ri(2, 6);
      return H.mkQ(2, m2 + ' metrekare (' + m2 + ' m²) kaç santimetrekareye (cm²) eşittir? (Dikkat: Dönüşüm oranı 100 değildir!)',
        (m2 * 10000).toLocaleString('en-US') + ' cm²',
        [(m2 * 100).toLocaleString('en-US') + ' cm²', (m2 * 1000).toLocaleString('en-US') + ' cm²', (m2 * 100000).toLocaleString('en-US') + ' cm²'],
        '1 m = 100 cm, bu nedenle 1 m² = 100 × 100 = 10,000 cm²; ' + m2 + ' m² = ' + (m2 * 10000).toLocaleString('en-US') + ' cm²。',
        { mode: 'mc', trap: 'Metrekareyi santimetrekareye çevirirken yanlışlıkla 100 kat alma' });
    },
    function () { // T14 [陷阱] 周界反推面積（高年級必考陷阱！）
      var s = H.ri(6, 13), p = 4 * s, area = s * s;
      return H.mkQ(2, 'Kare şeklindeki bir çiçek bahçesinin "çevresi" ' + p + ' metredir. "Alanı" kaç metrekaredir?',
        area + ' m²', [(p * p) + ' m²', (p * 4) + ' m²', (s * 2) + ' m²'],
        'Önce çevreden kenar uzunluğu bulunur = ' + p + ' ÷ 4 = ' + s + ' metre; ardından alan = ' + s + ' × ' + s + ' = ' + area + ' m²。',
        { mode: 'fill', trap: 'Çevreden karenin alanını tersine hesaplama' });
    },
    function () { // T15 [陷阱] 已知長方形周界與長，反推闊再求面積
      var L = H.ri(11, 18), W = H.ri(5, 9), p = 2 * (L + W), area = L * W;
      return H.mkQ(2, 'Bir dikdörtgenin çevresi ' + p + ' cm, uzun kenarı ' + L + ' cm, alanı kaç cm²\'dir?',
        area + ' cm²', [(L * (p - L)) + ' cm²', (L * (p - 2 * L)) + ' cm²', p + ' cm²'],
        'Genişlik = ' + p + ' ÷ 2 − ' + L + ' = ' + W + ' cm; alan = ' + L + ' × ' + W + ' = ' + area + ' cm²。',
        { mode: 'fill', trap: 'Dikdörtgenin çevresinden genişliği bulurken 2\'ye bölmeyi unutup alan hesaplama' });
    },
    function () { // T16 [陷阱] 面積反推正方形周界
      var s = H.pick([6, 7, 8, 9, 11, 12]), area = s * s, p = 4 * s;
      return H.mkQ(2, 'Bir kare el işi kâğıdının alanı ' + area + ' santimetrekaredir. Bu kâğıdın "çevresi" kaç santimetredir?',
        p + ' santimetre', [s + ' santimetre', (area / 2) + ' santimetre', (area) + ' santimetre'],
        'Önce ' + s + ' × ' + s + ' = ' + area + ' alanından kenar uzunluğunu bulun: ' + s + ' cm; çevre = ' + s + ' × 4 = ' + p + ' santimetredir.',
        { mode: 'fill', trap: 'Alandan çevreyi bulma' });
    },
    function () { // T17 [陷阱] 單位不統一求面積（米與厘米混用）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([40, 50, 60]);
      var areaCm2 = Math.round(L_m * 100) * W_cm;
      return H.mkQ(2, 'Dikdörtgen şeklindeki bir masanın uzunluğu ' + L_m + ' metre, kısa kenarı ' + W_cm + ' santimetredir. Masa yüzeyinin alanı kaç santimetrekaredir?',
        areaCm2.toLocaleString('en-US') + ' cm²',
        [Math.round(L_m * W_cm) + ' cm²', (areaCm2 / 10).toLocaleString('en-US') + ' cm²', (areaCm2 * 10).toLocaleString('en-US') + ' cm²'],
        L_m + ' metre = ' + Math.round(L_m * 100) + ' santimetre; alan = ' + Math.round(L_m * 100) + ' × ' + W_cm + ' = ' + areaCm2.toLocaleString('en-US') + ' cm²。',
        { mode: 'mc', trap: 'Metre ve santimetre birimlerini eşitlemeden alan hesaplama' });
    },
    function () { // T18 [陷阱] 從長方形剪出最大正方形，求餘下部分面積
      var L = H.ri(14, 22), W = H.ri(7, 12);
      var sq = W * W, rem = L * W - sq;
      return H.mkQ(2, 'Uzunluğu ' + L + ' cm, genişliği ' + W + ' cm olan dikdörtgen bir kâğıttan en büyük kare kesilip çıkarılıyor. Kalan kâğıdın alanı kaç cm²\'dir?',
        rem + ' cm²', [sq + ' cm²', (L * W) + ' cm²', ((L - W) * (L - W)) + ' cm²'],
        'En büyük karenin kenar uzunluğu = genişlik ' + W + ' cm; kalan alan = ' + L + ' × ' + W + ' − ' + W + ' × ' + W + ' = (' + L + ' − ' + W + ') × ' + W + ' = ' + rem + ' cm²。',
        { mode: 'fill', trap: 'En büyük kareyi kesip kalan alanı sorma' });
    },
    function () { // T19 [高階] 鋪方磚所需塊數（米化厘米再計算！列式應用題）
      var L_m = H.pick([4, 5, 6]), W_m = H.pick([3, 4]), tileCm = H.pick([20, 25, 50]);
      var tiles = ((L_m * 100) / tileCm) * ((W_m * 100) / tileCm);
      return H.mkQ(3, '(İşlemli problem) Dikdörtgen şeklindeki bir mutfağın uzunluğu ' + L_m + ' metre, kısa kenarı ' + W_m + ' metredir; zemini kenar uzunluğu ' + tileCm + ' santimetre olan kare fayanslarla kaplanacaktır. Toplam kaç fayans gerekir?',
        tiles + ' tane', [(L_m * W_m) + ' tane', (tiles / 100) + ' tane', Math.round((L_m * W_m * 100) / tileCm) + ' tane'],
        'Önce birimleri eşitleyelim: Uzunluk ' + (L_m * 100) + ' cm için ' + ((L_m * 100) / tileCm) + ' adet, genişlik ' + (W_m * 100) + ' cm için ' + ((W_m * 100) / tileCm) + ' adet; toplam ' + ((L_m * 100) / tileCm) + ' × ' + ((W_m * 100) / tileCm) + ' = ' + tiles + ' tane.',
        { mode: 'word', trap: 'Fayans döşemede birim dönüştürme (1 m² = 10.000 cm²)' });
    },
    function () { // T20 [高階] 靠牆用 24 米籬笆圍最大面積（正方形 vs 長方形思考題）
      var len = H.pick([20, 24, 28, 32]);
      // 獨立四邊圍成最大面積長方形（邊長整數）：正方形 s = len/4
      var s = len / 4, maxA = s * s;
      return H.mkQ(3, '(Zekâ sorusu) Bir çiçekçinin elinde ' + len + ' metre uzunluğunda çit vardır. Çiçekçi bu çitle tüm kenarları tam sayı (metre) olan dikdörtgen (kare dahil) bir çiçek tarhı çevirmek istiyor. Bu tarhın alanı en fazla kaç metrekare olabilir?',
        maxA + ' metrekare', [(len * len) + ' metrekare', ((s + 1) * (s - 1)) + ' metrekare', ((s + 2) * (s - 2)) + ' metrekare'],
        'Çevre sabit olarak ' + len + ' metredir; uzunluk + genişlik = ' + (len / 2) + ' metredir. İki sayı birbirine ne kadar yakınsa çarpımları o kadar büyük olur; uzunluk = genişlik = ' + s + ' metre (kare) olduğunda alan en büyük olur: ' + s + ' × ' + s + ' = ' + maxA + ' metrekare!',
        { mode: 'word', trap: 'Eşit çevreli şekillerde en büyük alana kare sahiptir' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['tr'];
  B.P4 = B.P4 || {};

  // =========================================================================
  // 13. MATH-P4-13-AREA2：分割法與填補法求多邊形面積（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-13-AREA2'] = [
    function () { // T01 L 形面積（分割／填補法，附 SVG）
      var L = H.ri(12, 18), W = H.ri(9, 13), topW = H.ri(5, 8), rightH = H.ri(4, 6);
      var area = L * W - (L - topW) * (W - rightH);
      return H.mkQ(1, 'Yandaki L şeklindeki çokgenin (tüm açıları dik açıdır) alanını bulun:',
        area + ' cm²', [(L * W) + ' cm²', (topW * W + L * rightH) + ' cm²', (2 * (L + W)) + ' cm²'],
        'Tamamlama yöntemi: Büyük dikdörtgen ' + L + ' × ' + W + ' = ' + (L * W) + ' cm², sağ üstteki boşluk (' + L + '−' + topW + ') × (' + W + '−' + rightH + ') = ' + ((L - topW) * (W - rightH)) + ' cm² çıkarılır, sonuç: ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.lShape(L, W, topW, rightH, 'cm') });
    },
    function () { // T02 凹字形面積（填補法，附 SVG）
      var L = H.ri(14, 20), W = H.ri(9, 13), nw = H.ri(4, 6), nd = H.ri(3, 5);
      var area = L * W - nw * nd;
      return H.mkQ(1, 'Yandaki U şeklindeki (girintili) çokgenin (tüm açıları dik açıdır) alanını bulun:',
        area + ' cm²', [(L * W) + ' cm²', (L * W + nw * nd) + ' cm²', (2 * (L + W) + 2 * nd) + ' cm²'],
        'Tamamlama yöntemi: Dış dikdörtgen ' + L + ' × ' + W + ' - girinti ' + nw + ' × ' + nd + ' = ' + (L * W) + ' − ' + (nw * nd) + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.uShape(L, W, nw, nd, 'cm') });
    },
    function () { // T03 回字形相框面積（大長方形減小長方形）
      var L = H.ri(14, 20), W = H.ri(10, 14), inL = H.ri(8, 11), inW = H.ri(5, 7);
      var area = L * W - inL * inW;
      return H.mkQ(1, 'Dikdörtgen şeklindeki ahşap bir fotoğraf çerçevesinin dış uzunluğu ' + L + ' cm, dış genişliği ' + W + ' cm\'dir. Ortasına fotoğraf koymak için uzunluğu ' + inL + ' cm, genişliği ' + inW + ' cm olan dikdörtgen bir boşluk açılmıştır. Ahşap çerçevenin alanı kaç cm²\'dir?',
        area + ' cm²', [(L * W) + ' cm²', (inL * inW) + ' cm²', (L * W + inL * inW) + ' cm²'],
        'Çerçeve alanı = ' + L + ' × ' + W + ' − ' + inL + ' × ' + inW + ' = ' + (L * W) + ' − ' + (inL * inW) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T04 T 字形面積（上下兩長方形相加）
      var topL = H.ri(12, 18), topW = H.ri(3, 5), stemW = H.ri(4, 6), stemH = H.ri(6, 10);
      var area = topL * topW + stemW * stemH;
      return H.mkQ(1, '"T şeklindeki" bir yön tabelası, üstte uzunluğu ' + topL + ' cm, yüksekliği ' + topW + ' cm olan yatay bir levha ile altta genişliği ' + stemW + ' cm, yüksekliği ' + stemH + ' cm olan dikey bir direğin üst üste binmeden birleştirilmesiyle oluşmuştur. Toplam alan kaç cm²\'dir?',
        area + ' cm²', [(topL * (topW + stemH)) + ' cm²', (topL * topW) + ' cm²', (area + stemW * topW) + ' cm²'],
        'Parçalama yöntemi: Yatay levha ' + (topL * topW) + ' + dikey direk ' + (stemW * stemH) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T05 凸字形面積（兩長方形無重疊拼合）
      var botL = H.ri(12, 18), botH = H.ri(5, 8), topS = H.ri(4, 6);
      var area = botL * botH + topS * topS;
      return H.mkQ(1, 'Basamaklı (ters T şeklinde) bir platform, altta uzunluğu ' + botL + ' metre, kısa kenarı ' + botH + ' metre olan bir dikdörtgen ve üstte kenar uzunluğu ' + topS + ' metre olan çıkıntılı bir kareden oluşmaktadır. Toplam alan kaç metrekaredir?',
        area + ' m²', [(botL * (botH + topS)) + ' m²', (botL * botH - topS * topS) + ' m²', (area + topS) + ' m²'],
        'Parçalama yöntemi: ' + botL + ' × ' + botH + ' + ' + topS + ' × ' + topS + ' = ' + (botL * botH) + ' + ' + (topS * topS) + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T06 兩個大小不同正方形並排拼合面積
      var s1 = H.ri(7, 12), s2 = H.ri(4, 6), area = s1 * s1 + s2 * s2;
      return H.mkQ(1, 'Kenar uzunluğu ' + s1 + ' cm ve kenar uzunluğu ' + s2 + ' cm olan iki kare yan yana (üst üste binmeden) birleştirilirse toplam alan kaç cm² olur?',
        area + ' cm²', [((s1 + s2) * (s1 + s2)) + ' cm²', (s1 * s1 - s2 * s2) + ' cm²', ((s1 + s2) * s1) + ' cm²'],
        'Toplam alan = ' + s1 + ' × ' + s1 + ' + ' + s2 + ' × ' + s2 + ' = ' + (s1 * s1) + ' + ' + (s2 * s2) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 三級實心階梯形面積
      var w = H.ri(3, 5), h1 = H.ri(2, 4);
      var area = w * h1 + w * (2 * h1) + w * (3 * h1);
      return H.mkQ(1, 'Üç basamaklı merdiven şeklindeki bir yandan görünümde her basamağın genişliği ' + w + ' cm ve üç basamağın yükseklikleri sırasıyla ' + h1 + ' cm, ' + (2 * h1) + ' cm ve ' + (3 * h1) + ' cm\'dir. Toplam alanı kaç cm²\'dir?',
        area + ' cm²', [(3 * w * 3 * h1) + ' cm²', (w * 3 * h1) + ' cm²', (area + w * h1) + ' cm²'],
        'Dikey olarak 3 dikdörtgene bölüp toplama: ' + (w * h1) + ' + ' + (w * 2 * h1) + ' + ' + (w * 3 * h1) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 大正方形四個角各剪去一個小正方形
      var big = H.ri(12, 18), cut = H.ri(2, 4);
      var area = big * big - 4 * cut * cut;
      return H.mkQ(1, 'Kenar uzunluğu ' + big + ' cm olan kare şeklindeki bir kartonun dört köşesinden kenar uzunluğu ' + cut + ' cm olan birer küçük kare kesilip çıkarılıyor. Kalan artı (+) şeklindeki kartonun alanı kaç cm²\'dir?',
        area + ' cm²', [(big * big - cut * cut) + ' cm²', (big * big) + ' cm²', ((big - 2 * cut) * (big - 2 * cut)) + ' cm²'],
        'Tamamlama yöntemi: ' + big + ' × ' + big + ' − 4 × (' + cut + ' × ' + cut + ') = ' + (big * big) + ' − ' + (4 * cut * cut) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 長方形草地中央有正方形魚池（求草地面積）
      var L = H.ri(15, 22), W = H.ri(10, 14), pool = H.ri(4, 6);
      var area = L * W - pool * pool;
      return H.mkQ(1, 'Uzunluğu ' + L + ' metre, kısa kenarı ' + W + ' metre olan dikdörtgen bir parkın ortasına kenar uzunluğu ' + pool + ' metre olan kare bir balık havuzu yapılmış, geri kalan kısmın tamamına çim ekilmiştir. Çim alan kaç metrekaredir?',
        area + ' m²', [(L * W) + ' m²', (L * W + pool * pool) + ' m²', (area + pool) + ' m²'],
        'Çim alan = ' + L + ' × ' + W + ' − ' + pool + ' × ' + pool + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T10 H 字形面積（填補上下兩缺口）
      var L = H.ri(12, 16), W = H.ri(10, 14), nw = H.ri(4, 6), nd = H.ri(3, 4);
      var area = L * W - 2 * nw * nd;
      return H.mkQ(1, 'Simetrik "H şeklindeki" bir tabelanın dış çerçevesinin uzunluğu ' + L + ' cm, yüksekliği ' + W + ' cm\'dir; üst ve alt kısmının ortasında genişliği ' + nw + ' cm, derinliği ' + nd + ' cm olan dikdörtgen birer girinti vardır. Tabelanın alanı kaç cm²\'dir?',
        area + ' cm²', [(L * W - nw * nd) + ' cm²', (L * W) + ' cm²', (area - nw) + ' cm²'],
        'Tamamlama yöntemi: ' + L + ' × ' + W + ' − 2 × (' + nw + ' × ' + nd + ') = ' + (L * W) + ' − ' + (2 * nw * nd) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 分割法與填補法概念比較
      return H.mkQ(1, 'Aynı L şeklindeki çokgenin alanını "parçalama yöntemi" ve "tamamlama yöntemi" ile hesaplarsak hangi yöntem daha büyük sonuç verir?',
        'İki yöntemle bulunan alan tamamen aynıdır', ['Parçalama yöntemiyle bulunan alan daha büyüktür', 'Tamamlama yöntemiyle bulunan alan daha büyüktür', 'Şeklin büyüklüğüne göre değişir'],
        'İster parçalayıp toplayalım ister tamamlayıp çıkaralım, ölçülen şey aynı çokgendir; sonuçta alanlar kesinlikle eşittir!', { mode: 'mc' });
    },
    function () { // T12 五個相同正方形拼成十字形
      var s = H.ri(4, 9), area = 5 * s * s;
      return H.mkQ(1, 'Simetrik bir artı (+) işareti, kenar uzunluğu ' + s + ' cm olan 5 karenin üst üste binmeden birleştirilmesiyle oluşmuştur. Toplam alanı kaç cm²\'dir?',
        area + ' cm²', [(4 * s * s) + ' cm²', (9 * s * s) + ' cm²', (12 * s) + ' cm²'],
        'Toplam alan = 5 × (' + s + ' × ' + s + ') = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 十字形小路貫穿草地（重疊中心正方形只減 1 次！）
      var L = H.ri(16, 24), W = H.ri(10, 14), rw = H.ri(2, 3);
      var grass = (L - rw) * (W - rw);
      var wrong = L * W - L * rw - W * rw;
      return H.mkQ(2, 'Uzunluğu ' + L + ' metre, kısa kenarı ' + W + ' metre olan dikdörtgen bir çimenliğin ortasından enine ve boyuna birer tane, genişliği ' + rw + ' metre olan artı (+) şeklinde yol geçmektedir. Kalan çimenliğin toplam alanı kaç metrekaredir? (Kesişim yerini iki kez çıkarmamaya dikkat edin!)',
        grass + ' m²', [wrong + ' m²', (L * W - L * rw) + ' m²', (L * W - rw * rw) + ' m²'],
        'Yolları kenarlara kaydırırsak çimenlik, uzunluğu (' + L + '−' + rw + ') metre, genişliği (' + W + '−' + rw + ') metre olan bir dikdörtgen oluşturur: ' + (L - rw) + ' × ' + (W - rw) + ' = ' + grass + ' m² (İki yolu doğrudan çıkarırsak kesişim alanı bir kez fazla çıkarılmış olur!).',
        { mode: 'fill', trap: 'Kesişen yolların ortak alanını iki kez çıkarmama' });
    },
    function () { // T14 [陷阱] 均勻邊框外包（相框外圍闊 d，外長要加 2d！）
      var inL = H.ri(10, 16), inW = H.ri(6, 10), d = H.ri(2, 3);
      var outL = inL + 2 * d, outW = inW + 2 * d;
      var border = outL * outW - inL * inW;
      return H.mkQ(2, 'Uzunluğu ' + inL + ' metre, kısa kenarı ' + inW + ' metre olan dikdörtgen bir çiçek bahçesinin dış çevresine her yerden eşit ' + d + ' metre genişliğinde çakıl yol döşenmiştir. Bu çakıl yolun alanı kaç metrekaredir?',
        border + ' m²', [((inL + d) * (inW + d) - inL * inW) + ' m²', (outL * outW) + ' m²', (2 * (inL + inW) * d) + ' m²'],
        'Dış çevreye sağ, sol, alt ve üstten ' + d + ' metre eklenir: Dış uzunluk = ' + inL + '+2×' + d + ' = ' + outL + ' metre, dış genişlik = ' + inW + '+2×' + d + ' = ' + outW + ' metre; çakıl yol = ' + outL + '×' + outW + ' − ' + inL + '×' + inW + ' = ' + border + ' m² (Sakın sadece 1 kez ' + d + '!)。',
        { mode: 'fill', trap: 'Dış yol problemlerinde uzunluk ve genişliğe yol genişliğinin 2 katını ekleme' });
    },
    function () { // T15 [陷阱] 兩張長方形紙重疊（求總覆蓋面積，只減 1 次重疊）
      var L1 = H.ri(10, 14), W1 = H.ri(6, 8), L2 = H.ri(8, 12), W2 = H.ri(5, 7), ov = H.ri(12, 20);
      var cov = L1 * W1 + L2 * W2 - ov;
      return H.mkQ(2, 'Alanları sırasıyla ' + (L1 * W1) + ' cm² ve ' + (L2 * W2) + ' cm² olan iki dikdörtgen karton kısmen üst üste gelecek şekilde masaya konmuştur. Üst üste gelen kısmın alanı ' + ov + ' cm²\'dir. Masanın kaplanan toplam alanı kaç cm²\'dir?',
        cov + ' cm²', [(L1 * W1 + L2 * W2) + ' cm²', (L1 * W1 + L2 * W2 - 2 * ov) + ' cm²', (L1 * W1 + L2 * W2 + ov) + ' cm²'],
        'Kaplanan alan = İki kartonun alanları toplamı - Üst üste gelen alan = ' + (L1 * W1) + ' + ' + (L2 * W2) + ' − ' + ov + ' = ' + cov + ' cm²。',
        { mode: 'fill', trap: 'Kaplanan alanda üst üste gelen kısmı sadece 1 kez çıkarma' });
    },
    function () { // T16 [陷阱] 兩張卡紙重疊問「非重疊部分總面積」（要減 2 次！）
      var a1 = H.ri(50, 80), a2 = H.ri(40, 70), ov = H.ri(10, 20);
      var nonOv = a1 + a2 - 2 * ov;
      return H.mkQ(2, 'Üst üste gelme kavramına devam: A ve B kartonlarının alanları sırasıyla ' + a1 + ' cm² ve ' + a2 + ' cm² olup üst üste gelen kısmın alanı ' + ov + ' cm²\'dir. İki kartonun "üst üste gelmeyen" tek katlı kısımlarının toplam alanı kaç cm²\'dir?',
        nonOv + ' cm²', [(a1 + a2 - ov) + ' cm²', (a1 + a2) + ' cm²', (a1 - ov) + ' cm²'],
        'A tek kat = ' + a1 + '−' + ov + ', B tek kat = ' + a2 + '−' + ov + ', toplam = ' + a1 + ' + ' + a2 + ' − 2 × ' + ov + ' = ' + nonOv + ' cm² (Üst üste gelmeyen tek kat sorulduğunda 2 kez çıkarılmalıdır!).',
        { mode: 'fill', trap: 'Üst üste gelmeyen tek katlı alanı bulurken ortak kısmı 2 kez çıkarma' });
    },
    function () { // T17 [陷阱] L 形已知總面積反推未知邊長
      var L = H.ri(14, 18), W = H.ri(10, 12), topW = H.ri(5, 7), rightH = H.ri(4, 6);
      var area = topW * W + (L - topW) * rightH;
      return H.mkQ(2, 'L şeklindeki bir oda, soldaki dikdörtgen (genişlik ' + topW + ' metre, yükseklik ' + W + ' metre) ile sağa doğru uzanan bölümden (uzunluk ' + (L - topW) + ' metre, yükseklik y metre) oluşmaktadır. Odanın toplam alanı ' + area + ' metrekare olduğuna göre sağ bölümün yüksekliği y\'yi bulun:',
        rightH + ' metre', [(W - rightH) + ' metre', (rightH + 2) + ' metre', Math.round(area / L) + ' metre'],
        'Sol bölüm alanı = ' + topW + ' × ' + W + ' = ' + (topW * W) + ' m²; sağ bölüm alanı = ' + area + ' − ' + (topW * W) + ' = ' + (area - topW * W) + ' m²；y = ' + (area - topW * W) + ' ÷ ' + (L - topW) + ' = ' + rightH + ' metre.',
        { mode: 'fill', trap: 'Birleşik alandan verilmeyen kenar uzunluğunu bulma' });
    },
    function () { // T18 [陷阱] 牆壁開窗油漆面積（減去門與窗！）
      var wallL = H.ri(6, 9), wallH = H.ri(3, 4), doorA = 2, winA = 3;
      var paintA = wallL * wallH - doorA - winA;
      return H.mkQ(2, 'Dikdörtgen şeklindeki bir duvarın uzunluğu ' + wallL + ' metre, yükseklik ' + wallH + ' metredir. Duvarın üzerinde alanı ' + doorA + ' m² olan bir kapı ve alanı ' + winA + ' m² olan bir pencere vardır (kapı ve pencere boyanmayacaktır). Boyanması gereken duvar alanı kaç metrekaredir?',
        paintA + ' m²', [(wallL * wallH) + ' m²', (wallL * wallH - doorA) + ' m²', (wallL * wallH + doorA + winA) + ' m²'],
        'Boyanacak alan = ' + wallL + ' × ' + wallH + ' − ' + doorA + ' − ' + winA + ' = ' + paintA + ' m²。',
        { mode: 'fill', trap: 'Boyanacak gerçek alandan kapı ve pencereyi çıkarma' });
    },
    function () { // T19 [高階] L 形同時求面積與周界並比較費用（列式應用題）
      var L = 16, W = 12, topW = 6, rightH = 5;
      var area = L * W - (L - topW) * (W - rightH); // 192 - 70 = 122
      var rate = H.pick([20, 25, 30]), cost = area * rate;
      return H.mkQ(3, '(İşlemli problem) Yandaki şekil L şeklindeki bir toplum merkezi etkinlik odasının planıdır (birimler metre olarak verilmiştir). Odanın tamamına kaymaz zemin kaplaması döşenecektir. Her metrekare için ücret ' + rate + ' dolardır. Toplamda kaç dolar ödenmelidir?',
        cost + ' TL', [(L * W * rate) + ' TL', (2 * (L + W) * rate) + ' TL', ((area + 10) * rate) + ' TL'],
        'Etkinlik odası alanı = 16 × 12 - (16 - 6) × (12 - 5) = 192 - 70 = 122 metrekare; toplam ücret = 122 × ' + rate + ' = ' + cost + ' TL.',
        { mode: 'word', svg: H.SVG4.lShape(L, W, topW, rightH, 'm'), trap: 'Önce tamamlama yöntemiyle alanı bulup sonra birim fiyatla çarpma' });
    },
    function () { // T20 [高階] 雙重回字形／田字形四格花圃（橫直各兩條路）
      var L = 22, W = 16, rw = 2;
      // 兩條直路、一條橫路：(22 - 2*2) * (16 - 2) = 18 * 14 = 252
      var ans = (L - 2 * rw) * (W - rw);
      return H.mkQ(3, '(İşlemli problem) Uzunluğu 22 metre, genişliği 16 metre olan dikdörtgen bir tarlanın içinden genişliği 2 metre olan "2 dikey yol" ve "1 yatay yol" geçmektedir (tarlayı 6 küçük dikdörtgene ayırmaktadır). Kalan tarlanın toplam alanı kaç metrekaredir?',
        ans + ' metrekare', [((L - rw) * (W - rw)) + ' metrekare', (L * W - 2 * rw * W - rw * L) + ' metrekare', (L * W) + ' metrekare'],
        'Kaydırıp birleştirme yöntemi: Uzunluktan 2 dikey yol çıkarılır = 22 - 2 × 2 = 18 metre; genişlikten 1 yatay yol çıkarılır = 16 - 2 = 14 metre; kalan tarla = 18 × 14 = ' + ans + ' metrekare!',
        { mode: 'word', trap: 'Birden fazla yatay ve dikey yolu kaydırıp birleştirme yöntemi' });
    }
  ];

  // =========================================================================
  // 14. MATH-P4-14-COMPASS8：八個主要方向（20 種題型，附動態 3×3 地圖 SVG！）
  // =========================================================================
  var DIR_MAP = [
    { key: 'N', name: 'Kuzey', opp: 'Güney' },
    { key: 'NE', name: 'Kuzeydoğu', opp: 'Güneybatı' },
    { key: 'E', name: 'Doğu', opp: 'Batı' },
    { key: 'SE', name: 'Güneydoğu', opp: 'Kuzeybatı' },
    { key: 'S', name: 'Güney', opp: 'Kuzey' },
    { key: 'SW', name: 'Güneybatı', opp: 'Kuzeydoğu' },
    { key: 'W', name: 'Batı', opp: 'Doğu' },
    { key: 'NW', name: 'Kuzeybatı', opp: 'Güneydoğu' }
  ];
  function genGridMap() {
    var ps = H.pickN(['Okul', 'Kütüphane', 'Spor Salonu', 'Park', 'Metro İstasyonu', 'Alışveriş Merkezi', 'Yüzme Havuzu', 'Postane', 'Çardak'], 9);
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
      return H.mkQ(1, 'Yandaki mahalle haritasına bakın, "' + place + ' », « ' + m.items.C + '" konumunun hangi yönündedir?',
        d.name, [d.opp, 'Kuzey', 'Doğu'],
        'Merkezi ' + m.items.C + ' merkez noktası alınıp bakıldığında ' + place + ' konumu ' + d.name + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 讀九宮格地圖：由中心出發找指定方向的建築物（SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      var others = DIR_MAP.filter(function (x) { return x.key !== d.key; });
      var bads = H.pickN(others, 3).map(function (x) { return m.items[x.key]; });
      return H.mkQ(1, 'Şekle göre, "' + m.items.C + ' yönündeki 【 ' + d.name + ' 】 neresidir?',
        m.items[d.key], bads,
        'Başlangıç günü ' + m.items.C + ' noktasından yön: ' + d.name + ' — bakıldığında görülen yer tam olarak: ' + m.items[d.key] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 四偶方向命名規範（先東西、後南北）
      return H.mkQ(1, '"Doğu" ile "Güney"in tam ortasındaki yön Çincede nasıl adlandırılır?',
        'Güneydoğu', ['Güney-Doğu yönü', 'Güneybatı', 'Kuzeydoğu'],
        'Çincede dört ara yön "önce Doğu/Batı, sonra Kuzey/Güney" şeklinde söylenir: Doğu-Kuzey, Doğu-Güney, Batı-Kuzey, Batı-Güney (İngilizcede ise tam tersidir: NE, SE, NW, SW).', { mode: 'mc' });
    },
    function () { // T04 找出與指定四偶方向相反的方向
      var d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      return H.mkQ(1, '"' + d.name + '" yönünün tam zıttı olan yön hangisidir?',
        d.opp, [d.name, 'Kuzey', 'Batı'],
        'Doğu Batı\'nın, Güney Kuzey\'in zıttıdır; bu nedenle ' + d.name + ' yönünün zıttı şudur: ' + d.opp + '。', { mode: 'mc' });
    },
    function () { // T05 指南針順時針順序（北→東北→東→…）
      var idx = H.ri(0, 7), next = DIR_MAP[(idx + 1) % 8];
      return H.mkQ(1, 'Sekiz ana yönden "' + DIR_MAP[idx].name + '" yönünden saat yönünde bir sonraki komşu yön hangisidir?',
        next.name, [DIR_MAP[(idx + 7) % 8].name, DIR_MAP[(idx + 2) % 8].name, DIR_MAP[(idx + 4) % 8].name],
        'Saat yönünde sıra şöyledir: Kuzey→Kuzeydoğu→Doğu→Güneydoğu→Güney→Güneybatı→Batı→Kuzeybatı; bir sonraki yön: ' + next.name + '。', { mode: 'mc' });
    },
    function () { // T06 地圖上正北／正南／正東／正西讀圖（SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[0], DIR_MAP[2], DIR_MAP[4], DIR_MAP[6]]);
      return H.mkQ(1, 'Yandaki şekle bakın, "' + m.items.C + '" noktasından yola çıkıp "' + m.items[d.key] + '" noktasına gitmek için hangi yöne doğru gidilmelidir?',
        d.name, [d.opp, 'Kuzeydoğu', 'Güneybatı'],
        'Başlangıç günü ' + m.items.C + ' noktasından yön: ' + d.name + ' Dümdüz gidince ulaşılır ' + m.items[d.key] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T07 日出與日落方向
      var isRise = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Sabahları güneş doğudan doğar; eğer ' + H.pick(H.NAMES) + ' Sabah güneşe arkasını dönüp durduğunda hangi yöne bakıyordur?',
        isRise ? 'Batı' : 'Batı', ['Doğu', 'Güney', 'Kuzey'],
        'Güneş doğudadır; doğuya arkasını dönen kişi tam tersi olan batıya bakar.', { mode: 'mc' });
    },
    function () { // T08 面向某方時，左邊／右邊是哪一方
      var pack = H.pick([
        ['Kuzey', 'sağ tarafın', 'Doğu', 'Batı', 'Güney', 'Kuzeydoğu'],
        ['Kuzey', 'sol tarafın', 'Batı', 'Doğu', 'Güney', 'Kuzeybatı'],
        ['Doğu', 'sağ tarafın', 'Güney', 'Kuzey', 'Batı', 'Güneydoğu'],
        ['Güney', 'sağ tarafın', 'Batı', 'Doğu', 'Kuzey', 'Güneybatı']
      ]);
      return H.mkQ(1, 'Yüzün "' + pack[0] + '" yönüne dönükken 【 ' + pack[1] + ' 】 hangi yöndür?',
        pack[2], [pack[3], pack[4], pack[5]],
        '"Üst Kuzey, Alt Güney, Sol Batı, Sağ Doğu" kuralına göre dönmeyi hayal et: ' + pack[0] + ' yönüne bakarken ' + pack[1] + ' Evet ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T09 介乎「西」和「北」之間的方向
      return H.mkQ(1, '"Batı" ile "Kuzey"in tam ortasındaki yön hangisidir?',
        'Kuzeybatı', ['Batıkuzey', 'Kuzeydoğu', 'Güneybatı'],
        'Batı ile Kuzey arasındaki yöne Kuzeybatı denir.', { mode: 'mc' });
    },
    function () { // T10 兩格同行方向讀圖（如 NW 在 SW 的正北方，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Şekle göre "' + m.items.NW + ' », « ' + m.items.SW + '" konumunun hangi yönündedir?',
        'Kuzey', ['Güney', 'Kuzeybatı', 'Güneybatı'],
        m.items.NW + ' ile ' + m.items.SW + ' aynı dikey sütundadır; ' + m.items.NW + ' tam üstte olduğu için kuzeydedir!',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T11 兩格同排方向讀圖（如 NE 在 NW 的東方，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Şekle göre "' + m.items.NE + ' », « ' + m.items.NW + '" konumunun hangi yönündedir?',
        'Doğu', ['Batı', 'Kuzeydoğu', 'Kuzeybatı'],
        m.items.NE + ' ile ' + m.items.NW + ' aynı yatay sıradadır; ' + m.items.NE + ' tam sağda olduğu için doğudadır.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T12 四個對角方位直讀（NW 與 SE 的相對方位，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Yandaki şekle bakın, "' + m.items.NW + '" noktasından çapraz yürüyerek "' + m.items.SE + '" noktasına gidilirse hangi yöne doğru yürünmüş olur?',
        'Güneydoğu', ['Kuzeybatı', 'Kuzeydoğu', 'Güneybatı'],
        'Sol üst köşeden (Kuzeybatı) sağ alt köşeye (Güneydoğu) çapraz yüründüğünde yön Güneydoğudur.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 觀測中心不在九宮格中央！（「A 在 B 的哪一方」，SVG）
      var m = genGridMap();
      // 問 m.items.N 在 m.items.W 的東北方！
      return H.mkQ(2, 'Şekle göre "' + m.items.N + ' », « ' + m.items.W + '" noktasının hangi yönündedir? (Dikkat: Merkez nokta "' + m.items.W + '"!)',
        'Kuzeydoğu', ['Kuzeybatı', 'Kuzey', 'Güneybatı'],
        'Gözlem noktasını "' + m.items.W + '" üzerine koyduğumuzda sağ üst köşede "' + m.items.N + '" görülür; bu nedenle Kuzeydoğudadır (merkez olarak ' + m.items.C + ' alındığını sanmayın!).',
        { mode: 'mc', svg: m.svg, trap: 'Merkez dışı referans noktası (referans alınan yeri merkez kabul et)' });
    },
    function () { // T14 [陷阱] 「在」字主客倒置（甲在乙的 X 方 → 乙在甲的哪一方）
      var pl = H.pickTwo(H.PLACES), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      return H.mkQ(2, pl[0] + ' Günlerden ' + pl[1] + ' noktasının "' + d.name + '" yönündedir. Öyleyse ' + pl[1] + ' Günlerden ' + pl[0] + ' konumunun hangi yönündedir?',
        d.opp, [d.name, 'Kuzey', 'Doğu'],
        'Karşılıklı yön kuralı: Konumlar yer değiştirdiğinde yön tam tersine döner; ' + d.name + ' yönünün tersi ' + d.opp + '。',
        { mode: 'mc', trap: 'Karşılıklı yönlerde ters yönü almayı unutma' });
    },
    function () { // T15 [陷阱] 反向提問：「哪個地方在 A 的西南方？」（即以 A 為中心找西南，SVG）
      var m = genGridMap();
      // m.items.S 在 m.items.E 的西南方！
      return H.mkQ(2, 'Şekle göre, "' + m.items.E + '" noktasının 【Güneybatı】 yönünde hangi yer vardır?',
        m.items.S, [m.items.SW, m.items.SE, m.items.NE],
        '"' + m.items.E + '" merkez alınarak sol alt köşeye (Güneybatı) bakıldığında tam olarak "' + m.items.S + '" görülür (tüm şeklin sol alt köşesi olan ' + m.items.SW + '!)。',
        { mode: 'mc', svg: m.svg, trap: 'Tüm şeklin köşesini bir noktanın güneybatısı sanma' });
    },
    function () { // T16 [陷阱] 連續兩步路線描述（由 A 經 B 到 C，SVG）
      var m = genGridMap();
      return H.mkQ(2, 'Şekle göre Yusuf, "' + m.items.SW + '" noktasından yola çıkıp önce "' + m.items.C + '" noktasına, sonra "' + m.items.N + '" noktasına gidiyor. Bu iki aşamada sırasıyla hangi yönlere gitmiştir?',
        'Önce Kuzeydoğuya, sonra Kuzeye', ['Önce Güneybatıya, sonra Kuzeye', 'Önce Doğuya, sonra Kuzeye', 'Önce Kuzeydoğuya, sonra Güneye'],
        'Başlangıç günü ' + m.items.SW + ' Çapraz sağ yukarıdaki ' + m.items.C + ' noktasına gidiş Kuzeydoğudur; ardından yukarıdaki ' + m.items.N + ' noktasına gidiş Kuzeydir.',
        { mode: 'mc', svg: m.svg, trap: 'Çok aşamalı rota yönlerinin birleştirilmesi' });
    },
    function () { // T17 [陷阱] 指南針非標準擺放（方向標「北」指向左方！）
      return H.mkQ(2, 'Özel bir haritada yön oku "Kuzey"in kâğıdın 【sol】 tarafını gösterdiğini belirtiyor. Buna göre kâğıdın 【üst】 tarafı hangi yöndür?',
        'Doğu', ['Batı', 'Güney', 'Kuzey'],
        'Kâğıdı Kuzey yukarı gelecek şekilde çevirin ya da saat yönünde "Kuzey → Doğu → Güney → Batı" sırasıyla düşünün: Kuzey soldaysa → Doğu mutlaka üstte → Güney sağda → Batı alttadır!',
        { mode: 'mc', trap: 'Kuzeyin yukarı olmadığı haritalarda saat yönünde çıkarım' });
    },
    function () { // T18 [陷阱] 影子方向與太陽方向相反
      return H.mkQ(2, 'Akşamüstü güneş batıdan batmak üzereyken okul bahçesindeki bayrak direğinin gölgesi hangi yöne doğru düşer?',
        'Doğu', ['Batı', 'Kuzey', 'Güney'],
        'Güneş ışığı batıdan geldiği için cismin gölgesi mutlaka tam tersi yöne, yani Doğuya düşer!',
        { mode: 'mc', trap: 'Gölge yönü ışık kaynağının tersidir' });
    },
    function () { // T19 [高階] 根據線索推理三地點相對方位（文字推理題）
      var pl = H.pickN(H.PLACES, 3);
      return H.mkQ(3, '(Mantık Sorusu) Verilenler: ' + pl[0] + ' Günlerden ' + pl[1] + ' noktasının tam 100 m kuzeyinde, ' + pl[2] + ' Günlerden ' + pl[1] + ' noktasının tam 100 m doğusundadır. Buna göre ' + pl[2] + ' Günlerden ' + pl[0] + ' konumunun hangi yönündedir?',
        'Güneydoğu', ['Kuzeydoğu', 'Kuzeybatı', 'Güneybatı'],
        'Taslak çizelim: ' + pl[1] + ' sol alt dik açı köşesindedir; ' + pl[0] + ' yukarıda (kuzeyde), ' + pl[2] + ' sağda (doğuda) yer alır. ' + pl[0] + ' noktasından bakınca ' + pl[2] + ' sağ alt yönde, yani Güneydoğudadır!',
        { mode: 'mc', trap: 'Üç noktalı dik koordinat yön çıkarımı' });
    },
    function () { // T20 [高階] 折返路線＋九宮格終點定位（SVG）
      var m = genGridMap();
      return H.mkQ(3, '(Problem) Şekle göre Emir, "' + m.items.SE + '" noktasından yola çıkıp önce 1 birim kuzeye, sonra 1 birim kuzeybatıya, en son 1 birim güneye gidiyor. Sonunda hangi noktaya ulaşır?',
        m.items.C, [m.items.N, m.items.W, m.items.E],
        'Adım adım takip edelim: ' + m.items.SE + ' → (Kuzeye) ' + m.items.E + ' → (Kuzeybatıya) ' + m.items.N + ' → (güneye) ' + m.items.C + '!',
        { mode: 'mc', svg: m.svg, trap: 'Üç adımlı ardışık hareketle konum bulma' });
    }
  ];

  // =========================================================================
  // 15. MATH-P4-15-RHOMBUS：菱形的特性與四邊形家族包含關係（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-15-RHOMBUS'] = [
    function () { // T01 菱形核心定義（四邊相等）附 SVG
      return H.mkQ(1, 'Şekildeki eşkenar dörtgene göre, aşağıdakilerden hangisi eşkenar dörtgenin "kesinlikle" sahip olduğu bir özelliktir?',
        'Dört kenarının uzunluğu da birbirine eşittir ve karşılıklı iki kenar çifti birbirine paraleldir',
        ['Dört açısı da mutlaka dik açıdır', 'Yalnızca bir çift karşılıklı kenarı paraleldir', 'Dört kenarının uzunlukları birbirinden farklıdır'],
        'Eşkenar dörtgenin dört kenarı da eşittir, karşılıklı iki kenar çifti paraleldir ve karşılıklı açıları eşittir; ancak dört açısı da dik açı olmak zorunda değildir (yalnızca karede hem dört kenar eşit hem de dört açı diktir).',
        { mode: 'mc', svg: H.SVG4.quadFig('rhombus', '') });
    },
    function () { // T02 菱形周界計算（附 SVG）
      var s = H.ri(6, 17), p = 4 * s;
      return H.mkQ(1, 'Şekle göre, bir eşkenar dörtgenin bir kenarının uzunluğu ' + s + ' cm\'dir; çevresi kaç cm\'dir?',
        p + ' cm', [(s * 2) + ' cm', (s * s) + ' cm', (s + 4) + ' cm'],
        'Eşkenar dörtgenin dört kenar uzunluğu eşittir; çevre = ' + s + ' × 4 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.quadFig('rhombus', s + ' cm') });
    },
    function () { // T03 已知菱形周界反推邊長
      var s = H.ri(7, 19), p = 4 * s;
      return H.mkQ(1, 'Eşkenar dörtgen şeklindeki bir uçurtmanın çevresi ' + p + ' cm ise her bir kenarının uzunluğu kaç cm\'dir?',
        s + ' santimetre', [(p / 2) + ' santimetre', (p - 4) + ' santimetre', (s + 2) + ' santimetre'],
        'Eşkenar dörtgenin dört kenarı eşittir; kenar uzunluğu = ' + p + ' ÷ 4 = ' + s + ' santimetredir.', { mode: 'fill' });
    },
    function () { // T04 辨認圖形名稱（平行四邊形 / 菱形 / 梯形，SVG）
      var pack = H.pick([
        ['rhombus', 'Eşkenar dörtgen', 'Yamuk', 'Dikdörtgen', 'Kare'],
        ['trap', 'Yamuk', 'Paralelkenar', 'Eşkenar dörtgen', 'Kare'],
        ['para', 'Paralelkenar', 'Yamuk', 'Kare', 'Dikdörtgen']
      ]);
      return H.mkQ(1, 'Şeklin geometrik özelliklerini inceleyin; bu şekil büyük olasılıkla hangi dörtgendir?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Paralel karşılıklı kenar çifti sayısına ve dört kenarın eşit olup olmadığına göre şekil bir ' + pack[1] + '。',
        { mode: 'mc', svg: H.SVG4.quadFig(pack[0], '') });
    },
    function () { // T05 正方形與菱形的共同點與不同點
      return H.mkQ(1, 'Kare ile genel bir eşkenar dörtgenin "ortak" özelliği nedir?',
        'Dört kenarı da eşittir ve iki çift paralel kenarı vardır',
        ['Dört açısı da mutlaka dik açıdır', 'İkisinin de yalnızca 1 simetri ekseni vardır', 'İkisinin de yalnızca bir çift paralel kenarı vardır'],
        'İkisinin de dört kenarı eşittir ve iki çift paralel kenarı vardır; farkları ise karenin dört açısının da dik olması, genel bir eşkenar dörtgenin ise iki geniş ve iki dar açısının bulunmasıdır.', { mode: 'mc' });
    },
    function () { // T06 香港集合包含定義：正方形屬菱形！
      return H.mkQ(1, 'İlkokul matematik dörtgen sınıflandırma tanımına göre aşağıdakilerden hangisi "doğrudur"?',
        'Tüm kareler birer eşkenar dörtgendir',
        ['Kareler eşkenar dörtgen değildir', 'Tüm eşkenar dörtgenler karedir', 'Tüm paralelkenarlar eşkenar dörtgendir'],
        'Eşkenar dörtgen "dört kenarı eşit olan dörtgen" olarak tanımlanır; karenin de dört kenarı eşit olduğu için tüm kareler özel birer eşkenar dörtgendir!', { mode: 'mc' });
    },
    function () { // T07 香港集合包含定義：菱形屬平行四邊形！
      return H.mkQ(1, 'İlkokul matematik tanımına göre eşkenar dörtgen aşağıdaki hangi büyük dörtgen grubuna aittir?',
        'Paralelkenar', ['Dikdörtgen', 'Yamuk', 'Kare'],
        'Eşkenar dörtgen "iki çift paralel kenara sahip olma" özelliğini taşıdığı için tüm eşkenar dörtgenler birer paralelkenardır!', { mode: 'mc' });
    },
    function () { // T08 梯形與平行四邊形的區別
      return H.mkQ(1, 'Paralelkenar neden yamuk "değildir"?',
        'Çünkü yamuğun yalnızca bir çift paralel kenarı vardır, paralelkenarın ise iki çift paralel kenarı vardır',
        ['Çünkü paralelkenarın dik açısı yoktur', 'Çünkü yamuğun dört kenarı da eşit değildir', 'Çünkü paralelkenarın karşılıklı kenarları eşit değildir'],
        'Burada kesin tanım kullanılır: Yamuğun "yalnızca" bir çift paralel kenarı vardır; paralelkenarın ise iki çift paralel kenarı vardır, bu yüzden ikisi birbirini kapsamaz.', { mode: 'mc' });
    },
    function () { // T09 菱形的對角特徵
      return H.mkQ(1, 'Hiçbir açısı dik açı olmayan bir eşkenar dörtgenin dört iç açısı hangi açı türlerinden oluşur?',
        'İki dar açı ve iki geniş açı (karşılıklı açılar eşittir)',
        ['Üç dar açı ve bir geniş açı', 'İki dik açı ve iki dar açı', 'Dördü de geniş açıdır'],
        'Genel bir eşkenar dörtgende karşılıklı açılar eşit ve komşu açılar bütünlerdir; mutlaka bir çift eşit dar açı ve bir çift eşit geniş açı bulunur.', { mode: 'mc' });
    },
    function () { // T10 鷂形（箏形）與菱形的區別
      return H.mkQ(1, 'Deltoidin iki çift "komşu kenarı" eşittir; eşkenar dörtgen ile arasındaki en büyük fark nedir?',
        'Eşkenar dörtgenin dört kenarı da eşittir ve karşılıklı kenarları paraleldir; genel bir deltoidin ise dört kenarı eşit değildir ve karşılıklı kenarları paralel değildir',
        ['Deltoidin iki çift paralel kenarı vardır', 'Eşkenar dörtgenin hiçbir eşit kenarı yoktur', 'Deltoid mutlaka dikdörtgendir'],
        'Deltoidin yalnızca iki çift komşu kenarı kendi aralarında eşittir ve genellikle paralel kenarı yoktur; eşkenar dörtgenin ise dört kenarı da eşittir ve iki çift paralel kenarı vardır.', { mode: 'mc', svg: H.SVG4.quadFig('kite', '') });
    },
    function () { // T11 菱形對角線垂直特性
      return H.mkQ(1, 'Bir eşkenar dörtgenin iki köşegeni çizildiğinde bu iki köşegenin kesişmesiyle ilgili özel durum nedir?',
        'Birbirini dik keser ve birbirini ortalar', ['Uzunlukları mutlaka tamamen eşittir', 'Birbirine paraleldir, kesişmezler', 'Hiçbir zaman merkezde kesişmezler'],
        'Eşkenar dörtgenin köşegenleri mutlaka "birbirini dik keser (90°)" ve birbirini ortalar (ancak uzunlukları genellikle eşit değildir; yalnızca karede eşittir).', { mode: 'mc' });
    },
    function () { // T12 選棒砌四邊形（4 支相同長飲管）
      return H.mkQ(1, 'Uzunlukları tamamen aynı olan 4 pipet uç uca birleştirilerek aşağıdaki hangi iki dörtgen oluşturulabilir?',
        'Kare veya eşkenar dörtgen', ['Dikdörtgen veya yamuk', 'Genel paralelkenar veya yamuk', 'Yamuk veya deltoid'],
        'Dört kenar eşit olduğunda mutlaka eşkenar dörtgen oluşur; dört açı da dik açı yapılırsa kare olur!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 同時滿足「長方形」和「菱形」條件的圖形（溫氏圖交集！）
      return H.mkQ(2, 'Hem "dikdörtgen" hem de "eşkenar dörtgen" olan bir dörtgen mutlaka hangi şekildir?',
        'Kare', ['Genel paralelkenar', 'Yamuk', 'Deltoid'],
        'Dikdörtgen (dört açısı dik) ∩ Eşkenar dörtgen (dört kenarı eşit) = Kare! Bu, sınavlarda sıkça çıkan klasik bir Venn şeması sorusudur.',
        { mode: 'mc', trap: 'Dikdörtgen ile eşkenar dörtgenin kesişimi karedir' });
    },
    function () { // T14 [陷阱] 多項分類（全對才給分）：以下哪些必屬平行四邊形？
      return H.mkQ(2, '"Kare, dikdörtgen, eşkenar dörtgen, yamuk, deltoid" şekillerinden hangileri "mutlaka" paralelkenardır? (Tam puan için hepsi doğru olmalıdır)',
        'Kare, dikdörtgen, eşkenar dörtgen',
        ['Yalnızca kare ve dikdörtgen', 'Kare, dikdörtgen, eşkenar dörtgen, yamuk', 'Dikdörtgen, eşkenar dörtgen, deltoid'],
        'Kare, dikdörtgen ve eşkenar dörtgenin hepsinde "iki çift paralel kenar" bulunduğu için hepsi paralelkenardır; yamukta yalnızca bir çift vardır, deltoitte ise genellikle yoktur.',
        { mode: 'mc', trap: 'Dörtgenler kümesi birden fazla alt sınıf içerir' });
    },
    function () { // T15 [陷阱] 「四條邊相等的四邊形一定是正方形」辨偽
      return H.mkQ(2, 'Şu ifadenin doğru olup olmadığını belirleyin: "Dört kenarının uzunluğu da eşit olan bir dörtgen mutlaka karedir."',
        'Yanlış, genel bir eşkenar dörtgen de olabilir (dik açısı olmayan)',
        ['Doğru, yalnızca karenin dört kenarı eşittir', 'Yanlış, mutlaka yamuktur', 'Doğru, dört kenar eşitse dört açı da mutlaka dik olur'],
        'Dört kenarın eşit olması yalnızca onun "eşkenar dörtgen" olduğunu garanti eder; mutlaka kare olması için aynı zamanda "dört dik açısı" da bulunmalıdır!',
        { mode: 'mc', trap: 'Dik açı koşulunu atlayıp kare sanma hatası' });
    },
    function () { // T16 [陷阱] 活動正方形框架推斜後變成甚麼圖形？
      return H.mkQ(2, 'Pipetlerle yapılmış hareketli bir "kare" çerçeve hafifçe yana itilerek eğildiğinde (iç açıları artık 90° olmadığında) hangi dörtgene dönüşür?',
        'Eşkenar dörtgen', ['Dikdörtgen', 'Yamuk', 'Deltoid'],
        'Eğildikten sonra dört kenarın uzunluğu hâlâ eşittir ve iki çift karşılıklı kenar paraleldir, ancak artık dik açı kalmadığı için "eşkenar dörtgene" dönüşür (Dikkat: Dikdörtgen eğildiğinde genel paralelkenara dönüşür!).',
        { mode: 'mc', trap: 'Kare eğilince eşkenar dörtgen olur (dikdörtgen değil)' });
    },
    function () { // T17 [陷阱] 兩個完全相同的等邊三角形拼成的四邊形
      return H.mkQ(2, 'Tamamen eş iki "eşkenar üçgen" birer kenarları boyunca yan yana birleştirildiğinde oluşan büyük dörtgen mutlaka hangi şekildir?',
        'Eşkenar dörtgen', ['Kare', 'Yamuk', 'Dikdörtgen'],
        'Dış çevredeki 4 kenarın hepsi eşkenar üçgenin kenar uzunluğuna eşittir (dört kenar eşit) ve iç açıları 60° ile 120° olduğu için mutlaka eşkenar dörtgendir!',
        { mode: 'mc', trap: 'İki eşkenar üçgenin birleşmesiyle eşkenar dörtgen oluşur' });
    },
    function () { // T18 [陷阱] 釘板上只有「一個」直角的四邊形能否是長方形或平行四邊形？
      return H.mkQ(2, 'Bir paralelkenarın açılarından "biri dik açı" ise diğer üç açısı nasıl olur?',
        'Diğer üç açısı da mutlaka dik açı olur (dikdörtgen veya kareye dönüşür)',
        ['Sadece bir dik açısı ve üç geniş açısı olur', 'İki dik açısı ve iki dar açısı olur', 'Belirlenemez'],
        'Paralelkenarda karşılıklı açılar eşittir ve komşu açıların toplamı 180°\'dir; bir açısı 90° ise diğer üçü de kesinlikle 90° olur!',
        { mode: 'mc', trap: 'Bir açısı 90° olan paralelkenarın tüm açıları dik açıdır' });
    },
    function () { // T19 [高階] 用鐵線由菱形改圍長方形求闊（列式應用題）
      var s = H.ri(9, 15), p = 4 * s, L = s + H.ri(3, 6), W = p / 2 - L;
      return H.mkQ(3, '(İşlemli Problem) Bir kenar uzunluğu ' + s + ' cm kenarlı eşkenar dörtgen tel açılıp uzunluğu ' + L + ' cm olan bir dikdörtgen oluşturuluyor; bu dikdörtgenin genişliği kaç cm\'dir?',
        W + ' cm', [(p - L) + ' cm', (p - 2 * L) + ' cm', s + ' cm'],
        'Telin toplam uzunluğu = Eşkenar dörtgenin çevresi = ' + s + ' × 4 = ' + p + ' cm; Dikdörtgenin genişliği = ' + p + ' ÷ 2 − ' + L + ' = ' + W + ' cm。',
        { mode: 'word', trap: 'Eşkenar dörtgenin dört eşit kenarından çevreyi bulup dikdörtgenin genişliğini hesaplama' });
    },
    function () { // T20 [高階] 四邊形特徵猜謎（結合對稱軸與包含關係）
      return H.mkQ(3, '(İleri Düzey Akıl Yürütme) Bir dörtgen tahmin et: ① Karşılıklı iki çift kenarı paraleldir; ② Dört kenarının uzunluğu eşittir; ③ Tam olarak sadece 2 simetri doğrusu vardır. Bu hangi dörtgendir?',
        '(Kare olmayan) eşkenar dörtgen', ['Kare', 'Dikdörtgen', 'Yamuk'],
        'Karenin 4 simetri doğrusu olduğu için ③. koşula uymaz; dikdörtgenin dört kenarı eşit olmadığı için ②. koşula uymaz; üç koşulu da aynı anda sağlayan yalnızca genel eşkenar dörtgendir!',
        { mode: 'mc', trap: 'Simetri doğrusu sayısıyla kareyi eleme' });
    }
  ];

  // =========================================================================
  // 16. MATH-P4-16-DISSECT：圖形的分割與拼砌（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-16-DISSECT'] = [
    function () { // T01 沿正方形一條對角線剪一刀
      return H.mkQ(1, 'Kare şeklindeki bir kâğıt köşegenlerinden biri boyunca kesilirse hangi iki şekil elde edilir?',
        'İki ikizkenar dik üçgen', ['İki eşkenar üçgen', 'İki dikdörtgen', 'İki paralelkenar'],
        'Karenin komşu kenarları eşit ve aralarındaki açı dik olduğundan, köşegeni boyunca kesildiğinde mutlaka birbirine eş iki ikizkenar dik üçgen elde edilir.', { mode: 'mc' });
    },
    function () { // T02 沿長方形一條對角線剪一刀
      return H.mkQ(1, 'Dikdörtgen şeklindeki bir kâğıt (uzunluğu genişliğine eşit olmayan) köşegeni boyunca tek bir kesimle kesilirse hangi iki şekil elde edilir?',
        'İki eş dik üçgen', ['İki ikizkenar dik üçgen', 'İki eşkenar üçgen', 'İki yamuk'],
        'Dikdörtgenin açıları dik fakat kenarları farklı uzunlukta olduğundan, köşegeni boyunca kesildiğinde ikizkenar olmayan iki eş dik üçgen elde edilir.', { mode: 'mc' });
    },
    function () { // T03 兩個相同直角三角形最多可拼出哪種圖形
      return H.mkQ(1, 'Birbirine tamamen eş iki "ikizkenar dik üçgen" birleştirilerek aşağıdaki şekillerden hangisi 【oluşturulamaz】?',
        'Yamuk', ['Kare', 'Büyük bir ikizkenar dik üçgen', 'Paralelkenar'],
        'Hipotenüsler birleştirilince kare; dik kenarlar birleştirilince büyük ikizkenar dik üçgen veya paralelkenar elde edilir, ancak ikisiyle yalnızca bir çift paralel kenarı olan yamuk oluşturulamaz.', { mode: 'mc' });
    },
    function () { // T04 平行四邊形剪一刀（垂直於底）拼成長方形
      return H.mkQ(1, 'Bir paralelkenar "yükseklik" boyunca tek bir kesimle kesilirse bir üçgen ve başka hangi şekil elde edilir?',
        'Dik yamuk', ['Kare', 'Eşkenar dörtgen', 'Eşkenar üçgen'],
        'Yükseklik boyunca (karşı köşeden geçmeden) kesildiğinde soldan bir dik üçgen kesilir, sağda ise bir dik yamuk kalır (tam karşı köşeden geçerse iki dik üçgen oluşur).', { mode: 'mc' });
    },
    function () { // T05 正方形沿中線對摺剪開
      return H.mkQ(1, 'Kare şeklindeki bir kâğıt karşılıklı iki kenarının orta noktalarını birleştiren doğru boyunca kesilirse hangi iki şekle ayrılır?',
        'İki eş dikdörtgen', ['İki kare', 'İki üçgen', 'İki eşkenar dörtgen'],
        'Genişliği yarıya inip uzunluğu değişmediği için, mutlaka uzunluğu genişliğinin 2 katı olan iki eş dikdörtgen elde edilir.', { mode: 'mc' });
    },
    function () { // T06 兩個完全相同的梯形必可拼成甚麼？
      return H.mkQ(1, 'Birbirine tamamen eş iki "yamuk" ters çevrilip birleştirilirse mutlaka hangi dörtgen elde edilir?',
        'Paralelkenar', ['Kare', 'Eşkenar dörtgen', 'Beşgen'],
        'İki eş yamuk ters çevrilip birleştirildiğinde mutlaka bir paralelkenar elde edilir (dik yamuksa dikdörtgen de elde edilebilir).', { mode: 'mc' });
    },
    function () { // T07 正六邊形由中心分割成多少個等邊三角形
      return H.mkQ(1, 'Bir "düzgün altıgen" merkez noktasından 6 köşesine doğru çizgilerle bölünürse kaç tane eş eşkenar üçgene ayrılır?',
        '6 tane', ['3 tane', '4 tane', '8 tane'],
        'Düzgün altıgen merkezinden 6 eş eşkenar üçgene ayrılır (her merkez açı 360° ÷ 6 = 60°).', { mode: 'mc' });
    },
    function () { // T08 一個正方形最少分成幾個小正方形？
      return H.mkQ(1, 'Büyük bir kare "tamamen aynı büyüklükte" küçük karelere kesilmek istenirse en az kaç küçük kare elde edilir?',
        '4 tane', ['2 adet', '3 tane', '6 tane'],
        '2 × 2 = 4 eş küçük kare (2 veya 3 tanesiyle kare oluşturulamaz!).', { mode: 'mc' });
    },
    function () { // T09 兩個相同直角梯形拼成長方形
      return H.mkQ(1, 'Birbirine tamamen eş iki "dik yamuk" eğik kenarları boyunca ters çevrilip birleştirilirse mutlaka hangi şekil elde edilir?',
        'Dikdörtgen (veya kare)', ['Eşkenar dörtgen', 'Üçgen', 'Beşgen'],
        'Dik yamuğun zaten iki dik açısı vardır; eğik kenarlar birleştirildiğinde dört köşe de dik açı olur ve mutlaka dikdörtgen oluşur (özel durumda kare).', { mode: 'mc' });
    },
    function () { // T10 菱形沿兩條對角線剪開
      return H.mkQ(1, 'Bir eşkenar dörtgen "iki köşegeni" boyunca kesilirse kaç tane ve ne tür üçgen elde edilir?',
        '4 eş dik üçgen', ['4 eşkenar üçgen', '2 ikizkenar üçgen', '4 geniş açılı üçgen'],
        'Eşkenar dörtgenin köşegenleri birbirini dik keser ve ortalar; bu nedenle kesildiğinde mutlaka 4 eş dik üçgen elde edilir!', { mode: 'mc' });
    },
    function () { // T11 三角形剪一刀平行於底邊
      return H.mkQ(1, 'Bir üçgen tabanına paralel bir doğru boyunca tek kesimle kesilirse bir küçük üçgen ve başka hangi şekle ayrılır?',
        'Yamuk', ['Paralelkenar', 'Dikdörtgen', 'Eşkenar dörtgen'],
        'Kesim çizgisi tabana paralel olduğundan alttaki dörtgenin yalnızca bir çift paralel kenarı vardır, dolayısıyla bu şekil yamuktur!', { mode: 'mc' });
    },
    function () { // T12 七巧板組成（基本認知）
      return H.mkQ(1, 'Geleneksel Çin "Tangram" setinde hangi düzlemsel şekiller bulunur?',
        '5 ikizkenar dik üçgen, 1 kare ve 1 paralelkenar',
        ['4 üçgen, 2 kare ve 1 yamuk', '5 eşkenar üçgen, 1 dikdörtgen ve 1 eşkenar dörtgen', '6 üçgen ve 1 kare'],
        'Tangram toplam 7 parçadan oluşur: 2 büyük, 1 orta, 2 küçük ikizkenar dik üçgen + 1 kare + 1 paralelkenar.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 三角形剪去一個角，餘下可能是甚麼多邊形？
      return H.mkQ(2, 'Üçgen şeklindeki bir kâğıdın düz bir çizgi boyunca "bir köşesi kesilip atılırsa" kalan parçanın en fazla kaç kenarı olur (hangi çokgendir)?',
        'Dörtgen (4 kenar)', ['Üçgen (3 kenar)', 'Beşgen (5 kenar)', 'Altıgen (6 kenar)'],
        'Bir köşe kesilince 1 köşe yerine 2 yeni köşe oluşur, böylece 3 kenar 4 kenara çıkar (dörtgen); kesim karşı köşeden geçerse yine üçgen kalır.',
        { mode: 'mc', trap: 'Bir köşe kesilince tam tersine bir kenar artar' });
    },
    function () { // T14 [陷阱] 長方形剪去一個角，餘下可能是幾邊形？（3／4／5 邊！）
      return H.mkQ(2, 'Dikdörtgen şeklindeki bir kâğıdın düz bir çizgi boyunca "tek kesimle" bir köşesi kesilirse kalan parça en fazla kaç kenarlı bir çokgen olur?',
        'Beşgen', ['Üçgen', 'Dörtgen', 'Altıgen'],
        'Komşu kenarların ortasından bir köşe kesildiğinde, 4 köşeden 1 çıkarılıp 2 eklenir = 5 köşe (beşgen)! Kesme şekline göre üçgen, dörtgen veya beşgen elde edilebilir.',
        { mode: 'mc', trap: 'Dikdörtgenden tek kesimde en fazla beşgen elde edilir' });
    },
    function () { // T15 [陷阱] 最少用多少個相同的等邊三角形可拼成一個梯形？
      return H.mkQ(2, 'Üst üste gelmeden bir 【yamuk】 oluşturmak için birbirine tamamen eş en az kaç "eşkenar üçgen" gerekir?',
        '3 tane', ['2 adet', '4 tane', '6 tane'],
        '2 eşkenar üçgenle "eşkenar dörtgen" (iki çift paralel kenar) oluşur; yalnızca bir çift paralel kenarı olan ikizkenar yamuk için 3 tane (düz, ters, düz yan yana) gerekir!',
        { mode: 'mc', trap: '2 tanesi yamuk değil eşkenar dörtgen oluşturur, 3 tane gerekir' });
    },
    function () { // T16 [陷阱] 兩個相同長方形拼成正方形的長闊條件
      var w = H.ri(4, 9);
      return H.mkQ(2, 'Birbirine tamamen eş iki dikdörtgeni birleştirip bir kare yapmak için, her dikdörtgenin genişliği ' + w + ' cm ise her dikdörtgenin uzunluğu kaç cm olmalıdır?',
        (2 * w) + ' cm', [w + ' cm', (4 * w) + ' cm', (w + 2) + ' cm'],
        'İki genişlik yan yana gelince yeni karenin bir kenar uzunluğunu oluşturur (2 × ' + w + ' = ' + (2 * w) + ' cm), bu yüzden ilk uzunluk tam olarak genişliğin 2 katı olmalıdır!',
        { mode: 'fill', trap: 'İki dikdörtgenden kare oluşturmak için uzunluk = 2 × genişlik olmalıdır' });
    },
    function () { // T17 [陷阱] 連續剪出最大正方形（輾轉分割！）
      var L = 18, W = 12; // 剪 12x12 -> 餘 12x6 -> 再剪 2 個 6x6！共 3 個正方形
      return H.mkQ(2, 'Uzunluğu 18 cm, genişliği 12 cm olan dikdörtgen bir kâğıttan, tüm kâğıt bitene kadar her seferinde kalan parçadan "en büyük kare" kesiliyor. Toplam kaç kare kesilebilir?',
        '3 tane', ['2 adet', '4 tane', '6 tane'],
        '1. seferde 1 tane 12×12 kesilir (12×6 kalır); 2. ve 3. seferde 12×6 tam olarak 2 tane 6×6\'ya bölünür; toplam 1 + 2 = 3 kare!',
        { mode: 'fill', trap: 'Ardışık en büyük kare kesimlerini adım adım izleme' });
    },
    function () { // T18 [陷阱] 任何四邊形沿一條對角線剪開必得兩個甚麼？
      return H.mkQ(2, '"Herhangi bir" yamuk bir köşegeni boyunca tek kesimle kesilirse mutlaka hangi iki şekle ayrılır?',
        'İki üçgen (alanları genellikle eşit değildir)', ['İki eş üçgen', 'Bir üçgen ve bir paralelkenar', 'İki küçük yamuk'],
        'Yamuğun alt ve üst tabanları eşit olmadığından, köşegenle ayrılan iki üçgenin yükseklikleri eşit ama tabanları farklıdır; dolayısıyla alanları eşit olmayan iki üçgendir!',
        { mode: 'mc', trap: 'Yamuğun köşegeninin şekli iki eş üçgene böldüğünü sanma' });
    },
    function () { // T19 [高階] 用 4 個相同直角三角形拼大正方形（趙爽弦圖留空小正方形）
      var a = 8, b = 6; // 大正方形外邊由？改用經典：4 個長 10 闊 4 長方形圍成回字大正方形！
      var L = H.ri(9, 13), W = H.ri(3, 5);
      var bigS = L + W, holeS = L - W, holeA = holeS * holeS;
      return H.mkQ(3, '(Düşünme Sorusu) 4 eş dikdörtgen (her biri ' + L + ' cm, genişliği ' + W + ' cm) rüzgârgülü şeklinde uç uca eklenerek bir kenarı (' + L + ' + ' + W + ') cm olan büyük bir kare oluşturuyor ve ortada boş bir küçük kare kalıyor. Bu küçük karenin alanı kaç cm²\'dir?',
        holeA + ' cm²', [(W * W) + ' cm²', (L * L) + ' cm²', (bigS * bigS - 4 * L * W + 10) + ' cm²'],
        'Ortadaki boş küçük karenin kenarı = uzunluk - genişlik = ' + L + ' − ' + W + ' = ' + holeS + ' cm, alanı = ' + holeS + ' × ' + holeS + ' = ' + holeA + ' cm² (ayrıca ' + bigS + '² − 4×' + L + '×' + W + ' ile de kontrol edilebilir).',
        { mode: 'word', trap: 'Rüzgârgülü şeklinde ortadaki boş karenin kenarı uzunluk eksi genişliktir' });
    },
    function () { // T20 [高階] 拼出全部不重複長方形並求最小周界（面積 24 cm²）
      return H.mkQ(3, '(Düşünme Sorusu) Bir kenarı 1 cm olan 12 küçük karenin tamamı kullanılarak eksiksiz bir büyük dikdörtgen oluşturuluyor. Hangi dizilişle "en kısa çevre" elde edilir? Bu en kısa çevre kaç cm\'dir?',
        '3 cm × 4 cm, çevre 14 cm', ['2 cm × 6 cm, çevre 16 cm', '1 cm × 12 cm, çevre 26 cm', '3 cm × 4 cm, çevre 12 cm'],
        '12 = 1×12 (çevre 26) = 2×6 (çevre 16) = 3×4 (çevre 14); şekil kareye ne kadar yakınsa çevresi o kadar kısa olur!',
        { mode: 'mc', trap: 'Eşit alanlı şekillerde kenar uzunlukları birbirine yaklaştıkça çevre kısalır' });
    }
  ];

  // =========================================================================
  // 17. MATH-P4-17-SYMMETRY：對稱圖形與對稱軸數量（20 種題型，附純輪廓 SVG！）
  // =========================================================================
  B.P4['MATH-P4-17-SYMMETRY'] = [
    function () { // T01 正方形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Şekildeki kareye bakın; toplam kaç simetri doğrusu vardır?',
        '4 tane', ['2 tane', '1 tane', '8 tane'],
        'Karenin yatay, dikey ve iki köşegen olmak üzere toplam 4 simetri doğrusu vardır.',
        { mode: 'mc', svg: H.SVG4.symShape('square') });
    },
    function () { // T02 長方形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Şekildeki dikdörtgene bakın (uzunluğu genişliğine eşit değil); toplam kaç simetri doğrusu vardır?',
        '2 tane', ['4 tane', '1 tane', '0 tane'],
        'Dikdörtgenin yalnızca yatay ve dikey olmak üzere 2 orta çizgi simetri doğrusu vardır (köşegen boyunca katlandığında çakışmaz!).',
        { mode: 'mc', svg: H.SVG4.symShape('rect') });
    },
    function () { // T03 等邊三角形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Şekildeki eşkenar üçgene bakın; toplam kaç simetri doğrusu vardır?',
        '3 kenar', ['1 tane', '2 tane', '6 tane'],
        'Eşkenar üçgenin üç yüksekliği de simetri doğrusudur, toplam 3 tane.',
        { mode: 'mc', svg: H.SVG4.symShape('equiTri') });
    },
    function () { // T04 一般等腰三角形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Şekildeki genel ikizkenar üçgene (eşkenar olmayan) bakın; toplam kaç simetri doğrusu vardır?',
        '1 tane', ['2 tane', '3 kenar', '0 tane'],
        'Yalnızca tepe açısından tabanın orta noktasına dik inen 1 doğru simetri doğrusudur.',
        { mode: 'mc', svg: H.SVG4.symShape('isoTri') });
    },
    function () { // T05 菱形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Şekildeki genel eşkenar dörtgene (kare olmayan) bakın; toplam kaç simetri doğrusu vardır?',
        '2 tane', ['4 tane', '1 tane', '0 tane'],
        'Eşkenar dörtgenin 2 köşegeni aynı zamanda 2 simetri doğrusudur.',
        { mode: 'mc', svg: H.SVG4.symShape('rhombus') });
    },
    function () { // T06 正五邊形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Şekildeki düzgün beşgene bakın; toplam kaç simetri doğrusu vardır?',
        '5 tane', ['1 tane', '2 tane', '10 tane'],
        'Düzgün n-genin mutlaka n simetri doğrusu vardır; bu nedenle düzgün beşgenin 5 simetri doğrusu vardır.',
        { mode: 'mc', svg: H.SVG4.symShape('regPent') });
    },
    function () { // T07 正六邊形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Şekildeki düzgün altıgene bakın; toplam kaç simetri doğrusu vardır?',
        '6 tane', ['3 kenar', '2 tane', '12 tane'],
        'Düzgün altıgende karşılıklı köşeleri birleştiren 3 doğru + karşılıklı kenarların orta noktalarını birleştiren 3 doğru = 6 simetri doğrusu vardır.',
        { mode: 'mc', svg: H.SVG4.symShape('regHex') });
    },
    function () { // T08 圓形的對稱軸數量
      return H.mkQ(1, 'Bir dairenin toplam kaç simetri doğrusu vardır?',
        'Sonsuz sayıda', ['1 tane', '2 tane', '4 tane'],
        'Merkezden geçen her doğru (çapı taşıyan doğru) dairenin simetri doğrusudur, bu nedenle sonsuz sayıdadır!', { mode: 'mc' });
    },
    function () { // T09 大寫英文字母軸對稱判別
      var good = H.pick(['A', 'M', 'T', 'U', 'V', 'W', 'Y']);
      return H.mkQ(1, 'Aşağıdaki büyük İngilizce harflerden hangisi "simetrik şekildir"? (Standart baskı yazı tipine göre değerlendiriniz)',
        good, ['F', 'N', 'Z'],
        'Büyük ' + good + ' dikey orta çizgi boyunca katlandığında tam olarak çakışır; F, N ve Z harflerinin ise hiç simetri doğrusu yoktur (N ve Z yalnızca dönme simetrisine sahiptir).', { mode: 'mc' });
    },
    function () { // T10 漢字軸對稱判別
      var good = H.pick(['中', '田', '木', '王', 'gün', '大', 'Paz']);
      return H.mkQ(1, 'Aşağıdaki Çince karakterlerden (simetrik kare baskı yazı tipine göre) hangisi simetrik bir şekildir?',
        good, ['水', '心', '少'],
        '"' + good + '" dikey orta çizgi boyunca katlandığında sağ ve sol tarafı tam olarak çakışır; simetrik bir karakterdir.', { mode: 'mc' });
    },
    function () { // T11 半圓形的對稱軸數量
      return H.mkQ(1, 'Bir "yarım dairenin" toplam kaç simetri doğrusu vardır?',
        '1 tane', ['2 tane', '0 tane', 'Sonsuz sayıda'],
        'Yalnızca çapı dik olarak ikiye bölen 1 orta doğru yarım dairenin simetri doğrusudur (daire sanıp sonsuz sayıda demeyin!).', { mode: 'mc' });
    },
    function () { // T12 等腰梯形的對稱軸數量
      return H.mkQ(1, 'Bir "ikizkenar yamuğun" toplam kaç simetri doğrusu vardır?',
        '1 tane', ['2 tane', '0 tane', '4 tane'],
        'İkizkenar yamuğun yalnızca üst tabanın orta noktası ile alt tabanın orta noktasını birleştiren 1 dikey simetri doğrusu vardır.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 一般平行四邊形不是軸對稱圖形！（頭號香港必考大伏！附 SVG）
      return H.mkQ(2, 'Şekildeki genel paralelkenara bakın (dört kenarı eşit değil, dik açısı yok); toplam kaç simetri doğrusu vardır? (Çok sık karşılaşılan tuzak!)',
        '0 tane (simetrik bir şekil değildir)', ['2 tane', '1 tane', '4 tane'],
        'Genel bir paralelkenar hangi doğru boyunca katlanırsa katlansın tam olarak çakışmaz! 0 simetri doğrusu vardır (dönme simetrisi veya dikdörtgenle karıştırmayın!).',
        { mode: 'mc', svg: H.SVG4.symShape('para'), trap: 'Paralelkenarın 2 simetri doğrusu olduğunu sanma' });
    },
    function () { // T14 [陷阱] 長方形的對角線是不是對稱軸？
      return H.mkQ(2, 'Emir şöyle diyor: "Dikdörtgenin köşegeni dikdörtgeni iki eş üçgene böler, bu yüzden köşegen de dikdörtgenin simetri doğrusudur." Emir\'in sözü doğru mudur?',
        'Yanlış, köşegen boyunca katlandığında iki üçgen tam olarak çakışmaz',
        ['Doğru, çünkü iki tarafın alanı eşittir', 'Doğru, dikdörtgenin toplam 4 simetri doğrusu vardır', 'Yanlış, dikdörtgenin yalnızca 1 simetri doğrusu vardır'],
        'Alanların eşit olması katlandığında çakışacağı anlamına gelmez! Dikdörtgen köşegeni boyunca katlandığında köşeler kayar, bu yüzden köşegen simetri doğrusu "değildir" (karede simetri doğrusudur).',
        { mode: 'mc', trap: 'Dikdörtgenin köşegenini simetri doğrusu sanma' });
    },
    function () { // T15 [陷阱] 哪些字母同時有「2 條」對稱軸（橫＋直）？
      var good = H.pick(['H', 'I', 'O', 'X']);
      return H.mkQ(2, 'Standart büyük harflerden hangisinin hem yatay hem de dikey olmak üzere toplam \'2\' simetri doğrusu vardır?',
        good, ['A', 'E', 'S'],
        'Büyük ' + good + ' hem yukarıdan aşağıya hem de soldan sağa katlandığında tam olarak çakışır (2 simetri doğrusu); A ve E\'nin yalnızca 1, S\'nin ise 0 simetri doğrusu vardır!',
        { mode: 'mc', trap: 'S/N/Z harflerini yanlışlıkla eksen simetrik sanma' });
    },
    function () { // T16 [陷阱] 鏡子／對摺剪紙還原圖形
      return H.mkQ(2, 'Kare şeklindeki bir kâğıdı \'1 kez ortadan katlayıp\' katlama çizgisi üzerinden bir yarım daire kesiyoruz. Kâğıdı tamamen açtığımızda ortasında ne şekilli bir delik oluşur?',
        'Daire', ['Yarım daire', 'Kare', 'Üçgen'],
        '1 kez katlanıp açıldığında iki yarım daire katlama çizgisi boyunca simetrik olarak birleşir ve mutlaka tam bir daire oluşturur!',
        { mode: 'mc', trap: 'Katlayıp kesilen kâğıdı açarak simetriyi bulma' });
    },
    function () { // T17 [陷阱] 四邊形依對稱軸數目由多至少排序（全對才給分）
      return H.mkQ(2, '\'Genel paralelkenar, kare, ikizkenar yamuk, dikdörtgen\' şekillerini simetri doğrusu sayısına göre [çoktan aza] sıralayın (tamamı doğruysa puan verilir):',
        'Kare > Dikdörtgen > İkizkenar yamuk > Genel paralelkenar',
        ['Kare > Dikdörtgen > Genel paralelkenar > İkizkenar yamuk',
         'Kare > İkizkenar yamuk > Dikdörtgen > Genel paralelkenar',
         'Dikdörtgen > Kare > İkizkenar yamuk > Genel paralelkenar'],
        'Simetri doğrusu sayıları sırasıyla: Kare (4) > Dikdörtgen (2) > İkizkenar yamuk (1) > Genel paralelkenar (0).',
        { mode: 'mc', trap: 'Dörtgenlerin simetri doğrusu sayısı sıralaması (paralelkenar 0)' });
    },
    function () { // T18 [陷阱] 軸對稱性質：對應點到對稱軸距離相等
      var d = H.ri(3, 9);
      return H.mkQ(2, 'Eksen simetrik bir şekilde A noktası ile B noktası bir simetrik nokta çiftidir. A noktasının simetri doğrusuna olan dik uzaklığı ' + d + ' cm ise A ve B noktaları arasındaki uzaklık kaç cm\'dir?',
        (2 * d) + ' cm', [d + ' cm', (d / 2) + ' cm', (d + 2) + ' cm'],
        'İki simetrik nokta simetri doğrusunun iki yanındadır ve doğruya eşit uzaklıktadır; bu nedenle AB uzaklığı = ' + d + ' + ' + d + ' = ' + (2 * d) + ' cm!',
        { mode: 'fill', trap: 'Simetrik noktalar arası uzaklık, doğruya olan uzaklığın 2 katıdır' });
    },
    function () { // T19 [高階] 對摺兩次剪洞（展開有幾個洞？）
      return H.mkQ(3, '(Düşünme Sorusu) Kare şeklindeki bir kâğıdı önce soldan sağa, sonra yukarıdan aşağıya (toplam iki kez) ortadan katlıyoruz, ardından \'katlama izi olmayan köşeden\' küçük bir üçgen kesiyoruz. Kâğıdı tamamen açtığımızda kâğıtta nasıl bir değişiklik olur?',
        'Dört dış köşenin her birinden küçük birer üçgen eksilir (sekizgene dönüşür)',
        ['Tam ortada eşkenar dörtgen şeklinde bir delik oluşur', 'Sadece iki köşeden üçgen eksilir', 'Tam ortada dört küçük delik oluşur'],
        'Katlama izi olmayan köşe, açıldığında büyük karenin \'dört dış köşesine\' karşılık gelir; bu yüzden dört köşe birden kesilmiş olur. Ancak \'iki katlama çizgisinin kesiştiği yer (merkez köşe)\' kesilirse tam ortada eşkenar dörtgen bir delik oluşur!',
        { mode: 'mc', trap: 'İki kez katlayıp dış köşeyi kesme vs merkez köşeyi kesme' });
    },
    function () { // T20 [高階] 軸對稱圖形周界推算（只給一半邊長，列式應用題）
      var top = H.ri(6, 10), side = H.ri(8, 12), bot = H.ri(10, 14);
      // 沿垂直對稱軸畫出左半邊（不含對稱軸線本身）：上橫 top/2、左斜 side、下橫 bot/2 -> 完整周界 = top + bot + 2*side
      var halfPerimEdge = top + side + bot; // 左半邊外圍三段（假設 top, bot 是半邊長）
      var fullP = 2 * halfPerimEdge;
      return H.mkQ(3, '(Problem) Eksen simetrik bir altıgen, dikey simetri doğrusuyla sağ ve sol iki eş yarıya bölünmüştür. Sol yarının dış çevresindeki (simetri doğrusu hariç) üç kenar uzunluğu sırasıyla ' + top + ' cm, ' + side + ' cm ve ' + bot + ' cm\'dir. Tamamlanmış eksen simetrik şeklin tüm çevresi kaç cm\'dir?',
        fullP + ' cm', [halfPerimEdge + ' cm', (fullP + 2 * side) + ' cm', (halfPerimEdge + side) + ' cm'],
        'Sağ ve sol tamamen simetriktir; sağ yarının dış uzunluğu sol yarıya eşittir: (' + top + ' + ' + side + ' + ' + bot + ') × 2 = ' + halfPerimEdge + ' × 2 = ' + fullP + ' cm。',
        { mode: 'word', trap: 'Simetri doğrusu içeride kaldığından tüm çevreye dâhil edilmez' });
    }
  ];

  // =========================================================================
  // 18. MATH-P4-18-BAR2：棒形圖（二）：一格代表 10/50/100 與四捨五入（20 種題型）
  // =========================================================================
  function genBigBar(step) {
    var cats = H.pickN(['Hikâye kitabı', 'Çizgi roman', 'Bilim kitabı', 'Ansiklopediler', 'Tarih Kitapları'], 4);
    var mults = H.shuffle([2, 3, 4, 5]);
    var vals = mults.map(function (m) { return m * step; });
    var yMax = step * 6;
    return { cats: cats, vals: vals, yMax: yMax, step: step, svg: H.SVG4.barBig(cats, vals, yMax, step, 'Kitap Sayısı') };
  }

  B.P4['MATH-P4-18-BAR2'] = [
    function () { // T01 讀取一格代表 10 的棒形圖數值（SVG）
      var b = genBigBar(10), idx = H.ri(0, 3);
      return H.mkQ(1, 'Verilen sütun grafiğine göre kütüphanede kaç adet \'' + b.cats[idx] + '\' vardır?',
        b.vals[idx] + ' kitap', [(b.vals[idx] / 10) + ' kitap', (b.vals[idx] + 10) + ' kitap', (b.vals[idx] - 10) + ' kitap'],
        'Dikey eksende her bir birim 10 kitabı gösterir, ' + b.cats[idx] + ' sütunu ' + (b.vals[idx] / 10) + ' birim = ' + b.vals[idx] + ' kitap.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T02 讀取一格代表 50 的棒形圖數值（SVG）
      var b = genBigBar(50), idx = H.ri(0, 3);
      return H.mkQ(1, 'Verilen sütun grafiğinde dikey eksendeki her 1 birim 50 kitabı göstermektedir. Buna göre \'' + b.cats[idx] + '\' kaç adettir?',
        b.vals[idx] + ' kitap', [(b.vals[idx] / 50) + ' kitap', (b.vals[idx] + 50) + ' kitap', (b.vals[idx] / 5) + ' kitap'],
        b.cats[idx] + ' Dikey eksenle hizalandığında ' + b.vals[idx] + ' kitap.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T03 讀取一格代表 100 的棒形圖數值（SVG）
      var b = genBigBar(100), idx = H.ri(0, 3);
      return H.mkQ(1, 'Verilen sütun grafiğine göre \'' + b.cats[idx] + '\' kaç adettir?',
        b.vals[idx] + ' kitap', [(b.vals[idx] / 100) + ' kitap', (b.vals[idx] / 10) + ' kitap', (b.vals[idx] + 100) + ' kitap'],
        'Dikey eksende her 1 birim 100 kitabı gösterir, bu nedenle ' + b.vals[idx] + ' kitap.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T04 判斷縱軸每 1 格代表多少（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      return H.mkQ(1, 'Verilen sütun grafiğini inceleyin; dikey eksende her \'1 büyük birim\' kaç kitabı gösterir?',
        step + ' kitap', [(step * 2) + ' kitap', (step / 2) + ' kitap', (step * 5) + ' kitap'],
        'Dikey eksende 0\'dan ilk çizgiye kadar olan ölçek değeri: ' + step + ' olduğu için her birim ' + step + ' kitap.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T05 找出最多與最少之差（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      var mx = Math.max.apply(null, b.vals), mn = Math.min.apply(null, b.vals), diff = mx - mn;
      return H.mkQ(1, 'Grafiğe göre sayısı [en çok] olan kitap ile [en az] olan kitap arasında kaç kitap fark vardır?',
        diff + ' kitap', [(mx + mn) + ' kitap', mx + ' kitap', (diff / step) + ' kitap'],
        'En çok ' + mx + ' kitap - En az ' + mn + ' kitap = ' + diff + ' kitap.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T06 計算四種圖書總數（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      var sum = b.vals.reduce(function (a, c) { return a + c; }, 0);
      return H.mkQ(1, 'Grafiğe göre bu dört tür kitabın [toplam] sayısı kaçtır?',
        sum + ' kitap', [(sum - b.vals[0]) + ' kitap', (sum + step) + ' kitap', (sum / step) + ' kitap'],
        'Toplam = ' + b.vals.join(' + ') + ' = ' + sum + ' kitap.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T07 四捨五入至十位（為一格代表 10 作歸納）
      var n = H.pick([124, 136, 247, 353, 468, 572]);
      var ans = Math.round(n / 10) * 10;
      return H.mkQ(1, '\'Her birimin 10\'u gösterdiği\' bir sütun grafiği hazırlamadan önce \'' + n + '\' verisini en yakın [onluğa] yuvarlarsak sonuç kaç olur?',
        String(ans), [String(ans + 10), String(ans - 10), String(Math.round(n / 100) * 100)],
        'Birler basamağına bakarak en yakın onluğa yuvarlayın: ' + n + ' ≈ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 四捨五入至百位（為一格代表 100 作歸納）
      var n = H.pick([348, 352, 629, 764, 845, 951]);
      var ans = Math.round(n / 100) * 100;
      return H.mkQ(1, '\'Her birimin 100\'ü gösterdiği\' bir sütun grafiği hazırlamadan önce \'' + n + '\' verisini en yakın [yüzlüğe] yuvarlarsak sonuç kaç olur?',
        String(ans), [String(ans === Math.floor(n / 100) * 100 ? ans + 100 : ans - 100), String(Math.round(n / 10) * 10), String(ans + 200)],
        'Onlar basamağına bakın (5 ve üzeri yukarı, 5\'ten küçükse aşağı yuvarlanır): ' + n + ' ≈ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 某數據佔多少格（一格代表 50 或 100）
      var step = H.pick([50, 100]), grids = H.ri(4, 9), val = step * grids;
      return H.mkQ(1, '\'Her birimin ' + step + ' kişiyi gösterdiği\' bir sütun grafiğinde ' + val + ' kişiyi göstermek için sütun kaç birim yüksekliğinde çizilmelidir?',
        grids + ' birim', [(grids * 2) + ' birim', (grids + 1) + ' birim', (val / 10) + ' birim'],
        val + ' ÷ ' + step + ' = ' + grids + ' birim yer kaplar.', { mode: 'fill' });
    },
    function () { // T10 兩指定類別合共（SVG）
      var b = genBigBar(50);
      var sum = b.vals[0] + b.vals[2];
      return H.mkQ(1, 'Grafiğe göre \'' + b.cats[0] + '" ile "' + b.cats[2] + '\' toplamda kaç adettir?',
        sum + ' kitap', [Math.abs(b.vals[0] - b.vals[2]) + ' kitap', (sum + 50) + ' kitap', (b.vals[1] + b.vals[3]) + ' kitap'],
        b.vals[0] + ' + ' + b.vals[2] + ' = ' + sum + ' kitap.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T11 選擇合適的縱軸單位（一格代表 10 / 50 / 100）
      return H.mkQ(1, 'Dört veri sırasıyla 280, 420, 590 ve 710 ise ve sütun grafiğinin dikey ekseni yalnızca 8 birim yüksekliğindeyse, hangi ölçeği seçmek en uygun olur?',
        '1 birim = 100', ['1 birim = 10', '1 birim = 20', '1 birim = 50'],
        'En büyük veri 710\'dur; 8 birimin en az 800\'ü alabilmesi gerekir: 8 × 100 = 800 (1 birim = 50 seçilirse en fazla 400\'e ulaşır, yeterli olmaz!).', { mode: 'mc' });
    },
    function () { // T12 棒形圖倍數比較（甲是乙的幾倍，SVG）
      var cats = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe'];
      var vals = [100, 300, 200, 400];
      return H.mkQ(1, 'Ziyaretçi sayısını gösteren sütun grafiğine göre Perşembe günkü ziyaretçi sayısı Pazartesi günkünün kaç katıdır?',
        '4 katı', ['3 katı', '2 katı', '300 katı'],
        'Perşembe 400 kişi ÷ Pazartesi 100 kişi = 4 katı.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 500, 100, 'Kişi sayısı') });
    },
    function () { // T13 [陷阱] 半格讀數（一格代表 50 → 半格 ＝ 25；一格代表 100 → 半格 ＝ 50！SVG）
      var cats = ['elma', 'portakal', 'Armut', 'Üzüm'];
      var vals = [150, 250, 200, 350];
      var idx = H.pick([0, 1, 3]);
      return H.mkQ(2, 'Verilen grafiğe göre (dikey eksende her 1 büyük birim 100 adedi gösterir), satılan \'' + cats[idx] + '\' sütunu iki yatay çizginin tam ortasında (yarım birim) yer alıyorsa bu kaç adedi gösterir?',
        vals[idx] + ' tane', [(vals[idx] - 45) + ' tane', (vals[idx] + 50) + ' tane', (vals[idx] - 50) + ' tane'],
        'Her 1 birim 100 adedi gösterir, bu nedenle \'yarım birim\' 50 adedi temsil eder (5 değil!), ' + cats[idx] + ' günü ' + vals[idx] + ' tane vardır.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 400, 100, 'Adet'), trap: 'Büyük ölçekteki yarım birimi yanlışlıkla 5 veya 0.5 okuma' });
    },
    function () { // T14 [陷阱] 湊整至最接近的五十（一格代表 50 之四捨五入！）
      var pack = H.pick([
        [178, '200', '150', '180', '100'],
        [223, '200', '250', '220', '300'],
        [336, '350', '300', '340', '400'],
        [462, '450', '500', '460', '400']
      ]);
      return H.mkQ(2, '\'Her birimin 50\'yi gösterdiği\' bir sütun grafiği hazırlarken \'' + pack[0] + '\' verisi en yakın [elliye] yuvarlanırsa kaç olarak çizilmelidir?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Karşılaştırın: ' + pack[0] + ' sayısının kendisinden önceki ve sonraki 50\'nin katlarına olan uzaklığına bakıldığında en yakını ' + pack[1] + '。',
        { mode: 'mc', trap: 'En yakın 50\'nin katına yuvarlama (onluğa/yüzlüğe değil)' });
    },
    function () { // T15 [陷阱] 四捨五入「連續進位」陷阱（如 296 取十位 ＝ 300！）
      var n = H.pick([296, 398, 495, 597]);
      var ans = Math.round(n / 10) * 10;
      return H.mkQ(2, '\'' + n + '\' verisi en yakın [onluğa] yuvarlandığında sonuç kaç olur? (Zincirleme elde eklemeye dikkat!)',
        String(ans), [String(ans - 10), String(ans - 100), String(ans + 10)],
        'Birler basamağı 5 veya üzeri olduğu için onlar basamağına 1 eklenir; onlar basamağında 9 + 1 = 10 olduğundan yüzler basamağına da 1 elde aktarılır, sonuç: ' + ans + '!',
        { mode: 'fill', trap: 'Yuvarlamada 9 rakamıyla zincirleme basamak artışı' });
    },
    function () { // T16 [陷阱] 橫向棒形圖／縱軸數值問「佔總數幾分之幾（約至最簡）」（SVG）
      var cats = ['Minibüs', 'Otobüs', 'Metro', 'Yürüyerek'];
      var vals = [50, 150, 200, 100]; // 總數 = 500
      return H.mkQ(2, 'Verilen sütun grafiği öğrencilerin okula ulaşım araçlarını göstermektedir. \'Metro\' kullanan öğrenciler, ankete katılan toplam öğrenci sayısının kaçta kaçıdır? (En sade hâliyle yazın)',
        '2/5', ['1/2', '3/10', '2/3'],
        'Toplam kişi = 50 + 150 + 200 + 100 = 500 kişi; metro 200 kişi, oranı 200/500 = 2/5.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 250, 50, 'Kişi sayısı'), trap: 'Grafiği okuduktan sonra önce toplamı bulup sadeleştirmeyi unutma' });
    },
    function () { // T17 [陷阱] 已知四項總數與圖中三項，反推漏畫的第四項（SVG）
      var cats = ['A Sınıfı', 'B Sınıfı', 'C Sınıfı'];
      var v = [H.pick([100, 150]), H.pick([200, 250]), H.pick([150, 200])];
      var dVal = H.pick([100, 150, 200]);
      var tot = v[0] + v[1] + v[2] + dVal;
      return H.mkQ(2, 'Verilen grafik 4. sınıf A, B ve C şubelerinin topladığı bağış miktarını göstermektedir. 4. sınıf A, B, C ve D şubelerinin toplamda ' + tot + ' TL topladığı bilindiğine göre, grafikte eksik çizilen D şubesi kaç TL toplamıştır?',
        dVal + ' TL', [(tot - v[0] - v[1]) + ' TL', (dVal + 50) + ' TL', (v[0] + v[1] + v[2]) + ' TL'],
        'A, B ve C şubeleri toplamı = ' + v.join(' + ') + ' = ' + (v[0] + v[1] + v[2]) + ' TL; D şubesi = ' + tot + ' − ' + (v[0] + v[1] + v[2]) + ' = ' + dVal + ' TL.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, v, 300, 50, 'Tutar (TL)'), trap: 'Eksik sütunun değerini geriye doğru bulma' });
    },
    function () { // T18 [陷阱] 問「少於某數的項目合共多少」（條件篩選，SVG）
      var cats = ['Ocak', 'Şubat', 'Mart', 'Nisan'];
      var vals = [150, 300, 200, 350];
      return H.mkQ(2, 'Grafiğe göre satış adedi [250\'den az] olan aylarda toplam kaç adet satılmıştır?',
        '350 adet', ['650 adet', '1000 adet', '200 adet'],
        '250 adetten az olanlar Ocak (150) ve Mart (200) aylarıdır; toplam 150 + 200 = 350 adet.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 400, 100, 'Adet'), trap: 'Koşula göre eleyip yalnızca uygun ayları toplama' });
    },
    function () { // T19 [高階] 棒形圖結合單價求總營業額（列式應用題，SVG）
      var cats = ['çikolata', 'Çilek', 'Matcha', 'Vanilya'];
      var vals = [200, 150, 100, 250]; // 總數 700
      var price = H.pick([8, 12, 15]), tot = 700 * price;
      return H.mkQ(3, '(İşlemli Problem) Verilen grafik bir tatlıcının bir haftada sattığı dört çeşit dondurmanın kap sayısını göstermektedir. Her kap dondurma ' + price + ' TL\'den satılmaktadır. Tatlıcı bu hafta dondurma satışından toplam kaç TL gelir elde etmiştir?',
        tot.toLocaleString('en-US') + ' TL',
        [(250 * price).toLocaleString('en-US') + ' TL', (700 + price) + ' TL', ((700 - 100) * price).toLocaleString('en-US') + ' TL'],
        'Toplam kap sayısı = 200 + 150 + 100 + 250 = 700 kap; toplam gelir = 700 × ' + price + ' = ' + tot.toLocaleString('en-US') + ' TL.',
        { mode: 'word', svg: H.SVG4.barBig(cats, vals, 300, 50, 'Kap Sayısı'), trap: 'Büyük sayılı sütun grafiğini okuyup birim fiyatla çarpma' });
    },
    function () { // T20 [高階] 四捨五入誤差分析（原數可能的最大與最小值）
      var r = H.pick([300, 400, 500, 600]);
      var maxOrig = r + 49, minOrig = r - 50;
      return H.mkQ(3, '(Düşünme Sorusu) Bir okulun ziyaretçi sayısı en yakın [yüzlüğe] yuvarlandıktan sonra sütun grafiğinde ' + r + ' kişi olarak çizilmiştir. Gerçek ziyaretçi sayısı \'en fazla\' ve \'en az\' kaç kişi olabilir?',
        'En çok ' + maxOrig + ' kişi, en az ' + minOrig + ' kişi',
        ['En çok ' + (r + 50) + ' kişi, en az ' + (r - 50) + ' kişi',
         'En çok ' + (r + 40) + ' kişi, en az ' + (r - 40) + ' kişi',
         'En çok ' + (r + 49) + ' kişi, en az ' + (r - 49) + ' kişi'],
        'En yakın yüzlüğe yuvarlarken onlar basamağına bakılır: en az ' + minOrig + ' (onlar basamağı 5 olduğu için yukarı yuvarlanıp ' + r + ' olur); en fazla ' + maxOrig + ' (onlar basamağı 4 olduğu için aşağı yuvarlanıp ' + r + ' olur, şu değil: ' + (r + 50) + '!)。',
        { mode: 'mc', trap: 'Yuvarlamadan alt ve üst sınırları geriye doğru bulma (+49 / -50)' });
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
  B["P4"] = B["P4"] || {};
  var ADDON = {"MATH-P4-01-MUL2D":[[1,"64 × 48 = ?","3072",[],"64 × 8 = 512; 64 × 40 = 2560; 512 + 2560 = 3072. | Puanlama Anahtarı: Doğru cevap için tam puan verilir.","fill","Eldeli 2 basamaklı sayıyı 2 basamaklı sayıyla çarpma",null],[1,"70 × 136 = ?","9520",[],"Önce 7 × 136 = 952 hesaplanır, ardından sonuna bir 0 eklenerek 9520 elde edilir. | Puanlama Anahtarı: Sondaki 0'ın unutulması 0 puan alır.","fill","3 basamaklı bir sayıyı 10'un katıyla çarpma (sondaki sıfır)",null],[2,"Zihinden kolay çarpma yöntemini kullanarak boşlukları doldurun: 32 × 125 = ( ___ ) × ( 8 × 125 ) = ______","4, 4000",[],"32 sayısı 4 × 8 şeklinde ayrılır, önce 8 × 125 = 1000 hesaplanır, sonra 4 ile çarpılarak 4000 bulunur. | Puanlama Anahtarı: Her boşluk için 1 puan.","fill","Çarpmanın birleşme özelliği (1000 oluşturma)",null],[1,"Chi Chung her ay $45 biriktiriyor. Bir yılda biriktirdiği tüm parayla uzaktan kumandalı bir araba alıyor. Uzaktan kumandalı araba kaç dolardır?","$540",[],"Bir yılda 12 ay vardır.\nUzaktan kumandalı arabanın fiyatı: 45 × 12 = 540 (dolar)\nCevap: Uzaktan kumandalı araba $540'dır. | Puanlama Anahtarı: Yatay işlem, cevap ve sonuç cümlesi gereklidir.","word","Gizli bilgi: 1 yıl = 12 ay",null],[1,"24 saat açık olan bir marketin saatlik ortalama geliri $265'dır. Bu marketin 'yarım günde' elde ettiği toplam gelir ne kadardır?","$3180",[],"Bir günde 24 saat vardır, bu nedenle yarım gün 12 saattir.\nYarım günlük gelir: 265 × 12 = 3180 (dolar)\nCevap: Yarım günlük toplam gelir $3180'dır. | Puanlama Anahtarı: 'Yarım gün' ifadesini yanlış okuyup 24 ile çarpmak tüm sorudan 0 puan aldırır.","word","Gizli bilgi: yarım gün = 12 saat",null],[1,"Bir kahve dükkanı çalışanı saatte $55 kazanıyor ve günde 8 saat çalışıyor. Çalışan geçen ay 22 gün çalıştığına göre toplam kaç dolar kazanmıştır?","$9680",[],"Toplam ücret: 55 × 8 × 22 = 440 × 22 = 9680 (dolar)\nCevap: Çalışan toplam $9680 kazanmıştır. | Puanlama Anahtarı: Doğru yatay işlem için puan verilir.","word","Ücret hesabı için 3 sayılı zincirleme çarpma",null],[1,"Her taze süt kasasında 25 karton kutu vardır ve her kutu 236 mL süt almaktadır. 4 kasada toplam kaç mL taze süt vardır?","23600 mL",[],"Toplam süt miktarı: 236 × 25 × 4 = 236 × 100 = 23600 (mL)\nCevap: 4 kasada toplam 23600 mL taze süt vardır. | Puanlama Anahtarı: Doğru yatay işlem için puan verilir; önce 25 × 4 = 100 işlemini yapmak hata olasılığını en aza indirir.","word","3 sayılı çarpma (25 × 4 = 100 gruplaması)",null]],"MATH-P4-02-DIV2D":[[1,"756 ÷ 28 = ?","27",[],"28 × 20 = 560; 756 - 560 = 196; 196 ÷ 28 = 7; dolayısıyla bölüm 27'dir. | Puanlama Anahtarı: Doğru cevap için tam puan verilir.","fill","2 basamaklı bölene kalansız bölme",null],[1,"943 ÷ 26 = ? (Bölümü ve kalanı yazın)","36 … 7",[],"26 × 36 = 936; 943 - 936 = 7, yani cevap 36 … 7 olur. | Puanlama Anahtarı: Hem bölüm hem de kalan doğru olmalıdır.","fill","2 basamaklı bölene kalanlı bölme",null],[1,"689 ÷ 34 = ? (Bölümü ve kalanı yazın)","20 … 9",[],"34 × 20 = 680 ve kalan 9'dur. Onlar basamağına 2 yazıldıktan sonra 9 sayısı 34'e bölünemediği için birler basamağına 0 yazılmalıdır; böylece 20 … 9 elde edilir. | Puanlama Anahtarı: Birler basamağındaki 0'ı atlayıp 2 … 9 yazmak 0 puan alır.","fill","Bölümün birler basamağında 0 bulunan 3 basamaklıyı 2 basamaklıya bölme",null],[2,"Anne, tanesi $18 olan havlulardan almak için 4 adet $50'lık banknot kullanıyor. En fazla kaç havlu alabilir? (Yatay işlemi, adımları, cevabı ve sonuç cümlesini gösterin)","11 havlu",[],"En fazla havlu sayısı: 50 × 4 ÷ 18 = 200 ÷ 18 = 11 (havlu) … 2 (dolar)\nKalan $2 bir havlu daha almaya yetmez.\nCevap: En fazla 11 havlu alabilir. | Puanlama Anahtarı: Aşağı yuvarlama 11 havlu verir; yanlışlıkla yukarı yuvarlayıp 12 yazmak cevap puanını düşürür.","word","Kalan mantığı: aşağı yuvarlama ('en fazla'), gizli toplam (4 × $50)",null],[3,"490 sayısını 'en büyük 2 basamaklı çift sayıya' bölün. Bölüm ______ olur.","5",[],"En büyük 2 basamaklı sayı 99'dur (tektir), bu yüzden en büyük 2 basamaklı çift sayı 98'dir; 490 ÷ 98 = 5. | Puanlama Anahtarı: 99 veya 90'a bölmek 0 puan alır.","fill","Gizli bilgi: en büyük 2 basamaklı çift sayı = 98",null]],"MATH-P4-05-DISTRIB":[[1,"520 - 864 ÷ 18 = ?","472",[],"Önce bölme yapılır: 864 ÷ 18 = 48; sonra çıkarma yapılır: 520 - 48 = 472. | Puanlama Anahtarı: Doğru cevap için tam puan verilir.","fill","İşlem sırası: çıkarmadan önce bölme",null],[1,"315 - 216 ÷ (12 × 3) = ?","309",[],"Önce parantez içi hesaplanır: 12 × 3 = 36; sonra bölme yapılır: 216 ÷ 36 = 6; en son 315 - 6 = 309. | Puanlama Anahtarı: Parantezi dikkate almayıp 216 ÷ 12 × 3 = 54 bulmak 0 puan alır.","fill","Parantezli çok adımlı karma işlemler",null],[1,"175 + (14 × 9 ÷ 21) - 46 = ?","135",[],"Parantez içi: 14 × 9 = 126, 126 ÷ 21 = 6; ardından 175 + 6 - 46 = 135. | Puanlama Anahtarı: Doğru cevap için tam puan verilir.","fill","Parantez içinde çarpma ve bölmenin ardından toplama ve çıkarma",null],[2,"Her mango kutusunda 16 mango ve her kivi kutusunda 28 kivi vardır. Teyze 1 kutu mango ile 2 kutu kiviyi 4 aileye eşit olarak paylaştırıyor. Her aile kaç adet meyve alır? (Parantez içeren tek bir işlem ifadesi yazmalısınız)","18 adet",[],"Aile başına meyve: (16 + 28 × 2) ÷ 4 = (16 + 56) ÷ 4 = 72 ÷ 4 = 18 (adet)\nCevap: Her aile 18 adet meyve alır. | Puanlama Anahtarı: Parantezleri unutmak (16 + 28 × 2 ÷ 4 yazmak) yatay işlemi yanlış kılar ve tüm sorudan 0 puan aldırır!","word","Birleşik ifadede zorunlu parantez kullanımı (önce topla, sonra eşit paylaş)",null],[2,"Bir yemek kutusunun normal fiyatı $38'dır ve Yan Yee'nin tam olarak 3 yemek kutusu alacak kadar parası vardır. Bugün yemek kutuları indirimle tanesi $29'dan satılıyor. İndirimli fiyattan 2 yemek kutusu aldıktan sonra Yan Yee'nin $______ parası kalır.","56",[],"Yan Yee'nin başlangıçtaki parası: 38 × 3 = $114; 2 indirimli yemek kutusuna harcanan: 29 × 2 = $58; kalan para: 114 - 58 = $56. | Puanlama Anahtarı: Doğru cevap için tam puan verilir.","fill","Normal fiyattan başlangıç bütçesini bulup indirimli fiyattan para üstünü hesaplama",null],[2,"Küçük kardeşin kavanozunda 320 meyveli şeker vardır. 264 şekeri yedikten sonra kalanını tam iki haftada bitiriyor. Bu iki hafta boyunca günde ortalama ______ şeker yemiştir.","4",[],"İki hafta = 14 gün; kalan şeker = 320 - 264 = 56; günde ortalama yenilen = 56 ÷ 14 = 4 şeker. | Puanlama Anahtarı: 2'ye veya 7'ye bölmek 0 puan alır.","fill","Önce çıkarıp sonra iki haftaya (14 gün) bölme",null],[3,"2008 yılının artık yıl olduğu bilindiğine göre '2008, 2012, 2016, 2020, 2024' beş yılında toplam kaç gün vardır? ______","1830",[],"Beş yılın tümü 4'ün katıdır (hepsi artık yıldır), her birinde 366 gün vardır; toplam gün sayısı = 366 × 5 = 1830 gün. | Puanlama Anahtarı: 365 × 5 = 1825 kullanmak 0 puan alır.","fill","Ardışık beş artık yıldaki toplam gün tuzağı",null],[1,"Bir ansiklopedi setinin normal fiyatı $420, Kitap Fuarı tanıtım fiyatı ise $355'dır. Abi ve küçük kardeş tanıtım fiyatından bir set almak için ücreti eşit olarak paylaşıyorlar. Ortalama olarak her biri ______ dolar ______ sent öder.","177, 50",[],"Normal fiyat olan $420 fazla bilgidir. 355 ÷ 2 = $177.5, yani 177 dolar 50 senttir. | Puanlama Anahtarı: Yalnızca her iki boşluk da doğruysa tam puan verilir; $0.5'ı 5 sent olarak yazmak 0 puan alır.","fill","Tanıtım setini dolar ve sent olarak eşit paylaşma (çeldirici normal fiyat)",null],[2,"Choy sum sebzesinin kilogramı $16, pak choi sebzesinin kilogramı ise choy sum'ın yarısı kadardır. Anne, choy sum ve pak choi'den 'her birinden 2 kg' satın alıyor. Toplam kaç dolar ödemesi gerekir?","$48",[],"Pak choi'nin kilogram fiyatı: 16 ÷ 2 = $8; Toplam ödeme: (16 + 16 ÷ 2) × 2 = 24 × 2 = 48 (dolar)\nCevap: Toplam $48 ödemesi gerekir. | Puanlama Anahtarı: 'Her birinden 2 kg' ifadesini gözden kaçırıp $24 cevabını vermek tüm sorudan 0 puan aldırır.","word","Her birinden 2 kg alma + yarı birim fiyat (iki adımlı hesaplama)",null]],"MATH-P4-03-FACTORS":[[1,"Aşağıdaki sayılardan hangileri 3 ile kalansız bölünür? (Tüm doğru harfleri yazın; puan için hepsi doğru olmalıdır)\nA. 1245   B. 2468   C. 5070   D. 6214","A, C",[],"A: 1+2+4+5=12 (evet); B: 2+4+6+8=20 (hayır); C: 5+0+7+0=12 (evet); D: 6+2+1+4=13 (hayır). | Puanlama Anahtarı: Puan için hepsi doğru olmalıdır.","fill","3 ile bölünebilme (rakamları toplamı 3'ün katı); ya hep ya hiç",null],[1,"(a) 782 sayısına 5 ile kalansız bölünebilmesi için eklenmesi gereken en küçük sayı kaçtır? ______; (b) 3067 sayısından 10 ile kalansız bölünebilmesi için çıkarılması gereken en küçük sayı kaçtır? ______.","(a) 3; (b) 7",[],"(a) Birler basamağındaki 2'ye 3 eklendiğinde 5 olur (785) ve 5 ile tam bölünür; (b) Birler basamağından 7 çıkarıldığında 0 olur (3060) ve 10 ile tam bölünür. | Puanlama Anahtarı: Her boşluk için 1 puan.","fill","5 ve 10 ile bölünebilme için eklenecek/çıkarılacak en küçük sayı",null],[2,"'5 ile kalansız bölünebilen' en küçük 4 basamaklı tek sayıyı yazın: ______","1005",[],"5 ile bölünebilen bir sayı 0 veya 5 ile biter. Tek sayı olması gerektiğinden birler basamağı 5 olmalıdır. En küçük 4 basamaklı sayı için binler basamağına 1, yüzler ve onlar basamağına 0 yazılır; sonuç 1005 olur. | Puanlama Anahtarı: 1000 (çift) veya 1025 yazmak 0 puan alır.","fill","5 ile kalansız bölünebilen en küçük 4 basamaklı tek sayı",null],[2,"3 basamaklı '★52' sayısı 3 ile kalansız bölünmektedir. ★ yerine gelebilecek en büyük değer ______ olur.","8",[],"Rakamlar toplamı ★ + 5 + 2 = ★ + 7 sayısı 3'ün katı olmalıdır. ★ değeri 2, 5 veya 8 olabilir; bu nedenle en büyüğü 8'dir (852 ÷ 3 = 284). | Puanlama Anahtarı: En büyüğü olmayan 2 veya 5 cevabını vermek 0 puan alır.","fill","3 ile bölünebilen 3 basamaklı sayıda verilmeyen rakam (en büyüğü bulma)",null],[3,"4 basamaklı '2 □ 4 △' sayısı hem 2 hem de 3 ile kalansız bölünmektedir. Bu 4 basamaklı sayıyı mümkün olduğunca büyük yapmak için uygun rakamları yazın: 2 ______ 4 ______","2946",[],"Değeri en büyük yapmak için önce yüzler basamağı □ en büyük rakam olan 9 seçilir. Rakamlar toplamı 2 + 9 + 4 + △ = 15 + △ olur. Hem 2'ye (çift) hem 3'e bölünebilmesi için △ çift olmalı ve 15 + △ sayısı 3'ün katı olmalıdır; yani △ = 0 veya 6 olabilir. En büyüğü 6 seçilirse sayı 2946 olur. | Puanlama Anahtarı: 2848 (3'e bölünmez) veya 2940 (en büyük değil) yazmak 0 puan alır.","fill","Hem 2 hem 3 ile kalansız bölünebilen en büyük 4 basamaklı sayı",null],[2,"3 ile kalansız bölünebilen en büyük 2 basamaklı sayı ile en küçük 2 basamaklı sayı arasındaki fark kaçtır? ______","87",[],"3 ile bölünebilen en büyük 2 basamaklı sayı 99, en küçük 2 basamaklı sayı 12'dir; fark 99 - 12 = 87 olur. | Puanlama Anahtarı: 3'ü en küçük 2 basamaklı sayı sanmak (99 - 3 = 96) 0 puan alır.","fill","3'ün en büyük ve en küçük 2 basamaklı katları arasındaki fark",null],[1,"24 sayısının tüm çarpanlarını yazın (puan için hepsi doğru olmalıdır): ______","1, 2, 3, 4, 6, 8, 12, 24",[],"Çarpan çiftleri: 1×24, 2×12, 3×8, 4×6 — toplam 8 çarpan vardır. | Puanlama Anahtarı: Herhangi bir çarpanı (özellikle 1 veya 24'ü) unutmak tüm sorudan 0 puan aldırır.","fill","1'i veya sayının kendisini atlamadan tüm çarpanları listeleme; ya hep ya hiç",null],[1,"Bir sayının 7. katı 63'tür. Bu sayının tüm çarpanları arasında en küçüğü ______ ve en büyüğü ______ olur.","1, 9",[],"Bu sayı 63 ÷ 7 = 9'dur. Herhangi bir pozitif tam sayının en küçük çarpanı her zaman 1, en büyük çarpanı ise her zaman sayının kendisidir (9). | Puanlama Anahtarı: Her boşluk için 1 puan.","fill","k'ıncı katından sayıyı bulup en küçük ve en büyük çarpanlarını belirleme",null],[1,"10 ile 25 arasındaki tüm asal sayıları yazın (puan için hepsi doğru olmalıdır): ______","11, 13, 17, 19, 23",[],"Tek tek kontrol edelim: 11, 13, 17, 19 ve 23'ün her birinin yalnızca iki çarpanı vardır (1 ve kendisi); 15 = 3×5 ve 21 = 3×7 ise bileşik sayılardır. | Puanlama Anahtarı: Puan için hepsi doğru olmalıdır; öğrenciler sıklıkla 21'i asal sayı sanır.","fill","Belirli bir aralıktaki asal sayıları listeleme (15/21/27 tuzağından kaçınma); ya hep ya hiç",null],[2,"P bir asal sayı ise aşağıdaki ifadelerden hangisi 'YANLIŞTIR'?","P tek sayı olmalıdır",["P'nin yalnızca iki çarpanı vardır","1, P'nin bir çarpanıdır","P'nin 2 katı bileşik sayıdır"],"2 bir asal sayıdır, ancak 2 çift sayıdır; bu nedenle 'P tek sayı olmalıdır' ifadesi yanlıştır! Diğer tüm ifadeler doğrudur. | Puanlama Anahtarı: 'P tek sayı olmalıdır' seçeneğini işaretlemeye puan verilir.","mc","2 tek çift asal sayıdır ('tüm asallar tektir' yanılgısını kırma)",null],[1,"Herhangi iki asal sayı birbiriyle çarpıldığında çarpım kesinlikle ne tür bir sayı olur?","Bileşik sayı",["Asal sayı","Çift sayı","Tek sayı"],"İki asal sayı p ve q olsun. Çarpımları olan p×q sayısının en az 1, p, q ve p×q çarpanları vardır (veya p = q olsa bile 1, p, p² olmak üzere 3 çarpanı vardır), dolayısıyla kesinlikle bileşik sayıdır. | Puanlama Anahtarı: 'Bileşik sayı' seçeneğini işaretlemeye puan verilir.","mc","İki asal sayının çarpımı her zaman bileşik sayıdır",null]],"MATH-P4-04-HCFLCM":[[1,"18 ve 24 sayılarının En Büyük Ortak Bölenini (EBOB) listeleme yöntemiyle bulun:\n(a) 18'in tüm çarpanları: ______; (b) 24'ün tüm çarpanları: ______; (c) 18 ve 24'ün EBOB'u ______ olur.","(a) 1, 2, 3, 6, 9, 18; (b) 1, 2, 3, 4, 6, 8, 12, 24; (c) 6",[],"Ortak çarpanları 1, 2, 3 ve 6'dır; dolayısıyla En Büyük Ortak Bölen (EBOB) 6'dır. | Puanlama Anahtarı: (a) ve (b) bölümlerinden puan almak için tüm çarpanlar doğru yazılmalıdır.","fill","Listeleme yöntemiyle EBOB bulma",null],[1,"24 ve 36 sayılarının EBOB'unu kısa bölme (asal çarpan algoritması) ile bulun: ______","12",[],"24 ve 36'yı 2'ye bölünce 12 ve 18; tekrar 2'ye bölünce 6 ve 9; 3'e bölünce 2 ve 3 (aralarında asal) elde edilir. EBOB = 2 × 2 × 3 = 12. | Puanlama Anahtarı: Doğru cevap için tam puan verilir; öğrenciler sıklıkla son ortak bölen 3'e bölmeyi unutup 4 cevabını verir.","fill","Kısa bölme yöntemiyle EBOB bulma",null],[1,"12 ve 18 sayılarının En Küçük Ortak Katını (EKOK) bulun: ______","36",[],"12 ve 18'in EBOB'u 6, kalan bölümler 2 ve 3 olduğundan EKOK = 6 × 2 × 3 = 36 olur. | Puanlama Anahtarı: Doğru cevap için tam puan verilir.","fill","Kısa bölme yöntemiyle EKOK bulma",null],[1,"45'in 9'un katı olduğu bilindiğine göre: (a) 9 ve 45'in EBOB'u ______; (b) 9 ve 45'in EKOK'u ______ olur.","(a) 9; (b) 45",[],"Büyük sayı küçük sayının katı olduğunda EBOB = küçük sayı (9) ve EKOK = büyük sayı (45) olur. | Puanlama Anahtarı: Her boşluk için 1 puan.","fill","Biri diğerinin katı olan sayılarda EBOB ve EKOK kısayolu",null],[1,"(a) 8 ve 9'un EBOB'u ______; (b) 8 ve 9'un EKOK'u ______ olur.","(a) 1; (b) 72",[],"Ardışık iki pozitif tam sayı (8 ve 9) aralarında asaldır: EBOB'ları 1, EKOK'ları ise çarpımları 8 × 9 = 72 olur. | Puanlama Anahtarı: Her boşluk için 1 puan; öğrenciler aralarında asal sayıların EBOB'una sıkça 0 yazar.","fill","Aralarında asal sayılar: EBOB = 1 ve EKOK = çarpım",null],[1,"14 ve 9 sayılarının ilk ortak katı (EKOK) 126'dır. Üçüncü ortak katları ______ olur.","378",[],"Tüm ortak katlar EKOK'un katlarıdır, bu yüzden üçüncü ortak kat = 126 × 3 = 378 olur. | Puanlama Anahtarı: Doğru cevap için tam puan verilir.","fill","EKOK'tan k'ıncı ortak katı bulma",null],[2,"A otobüs hattı her 12 dakikada bir, B otobüs hattı ise her 15 dakikada bir hareket etmektedir. Her iki hat sabah 8:00'de birlikte hareket etti. Bir sonraki sefere birlikte sabah saat ______ : ______'da hareket ederler.","Sabah 9:00 (9 sa 0 dk)",[],"12 ve 15'in EKOK'u 60 dakikadır (yani 1 saat); 8:00 + 1 saat = 9:00 olur. | Puanlama Anahtarı: Doğru cevap için tam puan verilir.","fill","Günlük yaşamda EKOK uygulaması: otobüslerin birlikte hareket etmesi",null],[2,"Bir öğretmenin 30 kurşun kalemi ve 45 silgisi vardır. Tüm kırtasiye malzemelerini hiç artmayacak şekilde birkaç özdeş hediye paketine eşit olarak koymak istiyor. En fazla kaç hediye paketi hazırlanabilir? ______","15",[],"En fazla hediye paketi sayısı 30 ve 45'in EBOB'u = 15 pakettir (her pakette 2 kurşun kalem ve 3 silgi bulunur). | Puanlama Anahtarı: EBOB ile EKOK'u karıştırıp 90 cevabını vermek 0 puan alır.","fill","Günlük yaşamda EBOB uygulaması: en fazla özdeş hediye paketi sayısı",null],[3,"İki sayının EBOB'u 6 ve EKOK'u 36'dır. Bu sayılardan biri 12 olduğuna göre diğer sayı ______ olur.","18",[],"'Birinci sayı × İkinci sayı = EBOB × EKOK' özelliği kullanılır: 6 × 36 = 216, dolayısıyla diğer sayı = 216 ÷ 12 = 18 olur. Kontrol: EBOB(12, 18) = 6, EKOK(12, 18) = 36. | Puanlama Anahtarı: Doğru cevap için tam puan verilir.","fill","EBOB ve EKOK'tan bilinmeyen sayıyı bulma",null]],"MATH-P4-06-IMPROPER":[[1,"Aşağıdaki kesirlerden hangisi bileşik kesir 'DEĞİLDİR'?","7/8",["8/8","19/7","15/6"],"Bileşik kesrin payı paydasından büyük veya paydasına eşittir (dolayısıyla 8/8 de bileşik kesirdir). Yalnızca 7/8 kesrinin payı paydasından küçüktür, bu yüzden basit kesirdir. | Puanlama Anahtarı: 7/8 seçeneğine puan verilir; öğrenciler sıkça 8/8'i basit kesir sanır.","mc","Payı paydasına eşit olan kesir (8/8) bileşik kesirdir",null],[1,"12 5/8 tam sayılı kesrini bileşik kesre çevirin: ______","101/8",[],"Pay = 12 × 8 + 5 = 96 + 5 = 101; payda 8 olarak kalır, sonuç 101/8 olur. | Puanlama Anahtarı: Doğru cevap için tam puan verilir.","fill","Tam sayılı kesri bileşik kesre çevirme",null],[1,"42/8 kesrini en sade hâliyle tam sayılı kesre çevirin: ______","5 1/4",[],"42 ÷ 8 = 5 … 2, yani 5 2/8 olur. Pay ve payda 2'ye bölünerek en sade hâline getirilir: 5 1/4. | Puanlama Anahtarı: En sade hâline getirmemek (5 2/8 yazmak) puan kırılmasına veya 0 puana yol açar (katı P4+ kuralı!).","fill","Bileşik kesri en sade hâliyle tam sayılı kesre çevirme",null],[1,"Karşılaştırın ve '>', '<' veya '=' yazın: (a) 6 ___ 48/8; (b) 13/13 ___ 5/6.","(a) =; (b) >",[],"(a) 48 ÷ 8 = 6 olduğundan eşittirler; (b) 13/13 = 1 olup basit kesir olan 5/6'dan büyüktür. | Puanlama Anahtarı: Her boşluk için 1 puan.","fill","Tam sayılarla bileşik kesirler arasındaki denkliği tanıma",null],[3,"7/8, 9/10 ve 5/6 kesirlerini büyükten küçüğe sıralayın (puan için hepsi doğru olmalıdır): ______ > ______ > ______","9/10 > 7/8 > 5/6",[],"Her kesir 1 bütünden 1 parça eksiktir: 9/10 kesri 1'e 1/10 uzaklıktadır (en küçük fark), 7/8 kesri 1/8 uzaklıkta ve 5/6 kesri 1/6 uzaklıktadır (en büyük fark). 1'e ne kadar yakınsa kesir o kadar büyüktür, yani 9/10 > 7/8 > 5/6. | Puanlama Anahtarı: Puan için hepsi doğru olmalıdır; klasik üst düzey sayı hissi sorusu.","fill","Paydaları farklı kesirleri 1'e olan uzaklığına göre karşılaştırma",null]],"MATH-P4-07-EQUIV":[[1,"Boşlukları uygun sayılarla doldurun: (a) 5/9 = ( ___ )/18 = ( ___ )/54; (b) 7 = ( ___ )/4.","(a) 10, 30; (b) 28",[],"(a) Pay ve payda 2 ile çarpılarak 10/18, 6 ile çarpılarak 30/54 bulunur; (b) 7 × 4 = 28, yani 28/4 olur. | Puanlama Anahtarı: Her boşluk için 1 puan.","fill","Genişletme ile denk kesirler; tam sayıyı bileşik kesir olarak yazma",null],[1,"36/48 kesrini en sade hâline getirin: ______","3/4",[],"36 ve 48'in EBOB'u 12'dir; pay ve payda 12'ye bölündüğünde 3/4 elde edilir. | Puanlama Anahtarı: En sade hâline getirmemek (ör. 6/8 veya 9/12) 0 puan alır.","fill","Bir kesri sadeleştirerek en sade hâline getirme",null],[2,"0.28, 1.105 ve 1 2/10 sayılarını büyükten küçüğe sıralayın (puan için hepsi doğru olmalıdır): ______ > ______ > ______","1 2/10 > 1.105 > 0.28",[],"1 2/10 sayısı 1.2 (yani 1.200) ondalık sayısına çevrilir. Onda birler basamağı karşılaştırıldığında: 1.200 > 1.105 > 0.28. | Puanlama Anahtarı: Puan için hepsi doğru olmalıdır; yaygın bir hata 1.105'in daha fazla ondalık basamağı olduğu için daha büyük olduğunu sanmaktır.","fill","Tam sayılı kesirleri ve ondalık sayıları sıralama; ya hep ya hiç",null],[2,"Bu yıl şubat ayı 28 gündür; bu günlerin 1/4'ü resmî ve okul tatilidir, kalan günler ise okul günüdür. Bu yıl şubat ayında kaç okul günü vardır? ______","21",[],"Tatil günlerinin sayısı: 28 ÷ 4 = 7 gün; okul günleri: 28 - 7 = 21 gün (veya okul günleri 3/4 oranındadır: 28 ÷ 4 × 3 = 21 gün). | Puanlama Anahtarı: 'Okul günü' ifadesini okumayıp 7 gün cevabını vermek 0 puan alır.","fill","Tümleyen kesri bulma (tatiller 1/4 iken okul günleri)",null],[3,"Sağdaki şekil 3×3'lük bir kare ızgaradır (toplam 9 özdeş küçük kare); 3 tam küçük kare ve köşegen boyunca bölünmüş 2 yarım kare boyalıdır. Tüm şeklin kaçta kaçı boyalıdır?","4/9",[],"2 yarım kare birleşerek 1 tam küçük kare oluşturur; toplam boyalı alan = 3 + 1 = 4 karedir, bu da tüm şeklin 4/9'una eşittir. | Puanlama Anahtarı: Yarım kareleri tam kare olarak sayıp 5/9 yazmak 0 puan alır.","fill","En sade kesri bulmak için ızgaradaki köşegen yarım kareleri birleştirme",{"kind":"fraction_grid_diagonal","size":3,"fullCells":3,"halfCells":2}],[1,"4/7 = 8/14 = y/21 ise y = ______ olur.","12",[],"Payda 7'den 21'e (× 3) çıkarılmıştır; bu yüzden pay olan 4 de 3 ile çarpılarak y = 12 bulunur. | Puanlama Anahtarı: Doğru cevap için tam puan verilir.","fill","Denk kesirleri kullanarak bilinmeyen payı bulma",null]],"MATH-P4-08-FRACMIX":[[1,"7/16 + 13/16 = ? (Cevabı en sade hâliyle ifade edin)","1 1/4",[],"7/16 + 13/16 = 20/16 = 1 4/16 = 1 1/4. | Puanlama Anahtarı: 20/16 veya 1 4/16 (en sade hâlde değil) yazmak puan kırılmasına neden olur.","fill","Paydaları eşit kesirleri toplama, tam sayılı kesre çevirme ve sadeleştirme",null],[1,"5 5/9 + 4 7/9 = ? (Cevabı en sade hâliyle ifade edin)","10 1/3",[],"Tam kısımlar: 5 + 4 = 9; kesirler: 5/9 + 7/9 = 12/9 = 1 3/9 = 1 1/3; toplam = 9 + 1 1/3 = 10 1/3. | Puanlama Anahtarı: 9 12/9 veya 10 3/9 (sadeleştirilmemiş) yazmak puan kırılmasına neden olur.","fill","Eldeli ve sadeleştirmeli tam sayılı kesir toplama",null],[1,"8 - 2 3/10 = ?","5 7/10",[],"8 sayısı 7 10/10 olarak yazılır; 7 - 2 = 5 ve 10/10 - 3/10 = 7/10 olup sonuç 5 7/10 çıkar. | Puanlama Anahtarı: Yaygın hata: 1 tam bozmadan 8 - 2 = 6 yapıp 6 3/10 yazmak (0 puan alır).","fill","Bir tam sayıdan tam sayılı kesri onluk/tam bozarak çıkarma",null],[1,"3 5/14 + 9/14 - 6/14 = ? (Cevabı en sade hâliyle ifade edin)","3 4/7",[],"Kesir kısmı: 5/14 + 9/14 - 6/14 = 8/14 = 4/7; tam kısım 3 eklendiğinde 3 4/7 elde edilir. | Puanlama Anahtarı: Sadeleştirmeden 3 8/14 olarak bırakmak puan kırılmasına neden olur.","fill","Paydaları eşit kesirlerde sadeleştirmeli karma toplama ve çıkarma",null],[2,"6 1/12 - 2 7/12 = ? (Cevabı en sade hâliyle ifade edin)","3 1/2",[],"1/12 kesri 7/12'den küçük olduğu için 6'dan 1 tam alınarak 5 13/12 şeklinde yazılır; 5 - 2 = 3 ve 13/12 - 7/12 = 6/12 = 1/2 olup sonuç 3 1/2 olur. | Puanlama Anahtarı: 3 6/12 (sadeleştirilmemiş) yazmak puan kırılmasına neden olur.","fill","Tam bozarak ve sadeleştirerek tam sayılı kesir çıkarma",null],[1,"Küçük kız kardeş 34 3/8 kg, ablası ise 41 3/8 kg ağırlığındadır. İkisinin toplam ağırlığı kaç kg'dır? (Cevabı en sade hâliyle ifade edin)","75 3/4 kg",[],"Toplam ağırlık: 34 3/8 + 41 3/8 = 75 6/8 = 75 3/4 (kg)\nCevap: Toplam ağırlıkları 75 3/4 kg'dır. | Puanlama Anahtarı: Sadeleştirmemek (75 6/8) cevap puanını düşürür.","word","Paydaları eşit tam sayılı kesirleri toplama problemi",null],[2,"Yeşil bir kurdele 5 3/10 m uzunluğundadır. Turuncu bir kurdele ise yeşil kurdeleden 3 7/10 m daha kısadır. İki kurdelenin toplam uzunluğu kaç m'dir? (İşlemi gösterin; cevabı en sade hâliyle ifade edin)","6 9/10 m",[],"Turuncu kurdelenin uzunluğu: 5 3/10 - 3 7/10 = 1 6/10 (m)\nToplam uzunluk: 5 3/10 + 1 6/10 = 6 9/10 (m)\nCevap: İki kurdelenin toplam uzunluğu 6 9/10 m'dir. | Puanlama Anahtarı: Yaygın hata: turuncu kurdeleyi bulduktan sonra yeşil kurdele ile toplamayı unutmak!","word","İki adımlı tam sayılı kesir problemi (önce çıkar, sonra topla); en sade hâl",null],[2,"Bir mühendislik ekibi 40 m'lik bir yolu onarıyor. Sabah 18 5/8 m ve öğleden sonra 19 7/8 m onardılar. Yolun henüz onarılmamış kısmı kaç metredir? (Cevabı en sade hâliyle ifade edin)","1 1/2 m",[],"Onarılmamış uzunluk: 40 - (18 5/8 + 19 7/8) = 40 - 38 4/8 = 1 4/8 = 1 1/2 (m)\nCevap: Yolun 1 1/2 m'lik kısmı henüz onarılmamıştır. | Puanlama Anahtarı: Sadeleştirmemek (1 4/8) puan kırılmasına neden olur.","word","Tam sayıdan iki tam sayılı kesrin toplamını çıkarma; sadeleştirme zorunlu",null]],"MATH-P4-09-DEC1":[[1,"Her büyük kare ızgara 1 bütünü temsil etmektedir.\n(a) Boyalı kısmı ondalık sayı olarak ifade edin: ______; (b) Bu ondalık sayıyı okunuşuyla yazın: ______.","(a) 2.06; (b) iki nokta sıfır altı",[],"2 tam kare 2'yi, 100 küçük kareden 6'sı ise 0.06'yı temsil eder; böylece 2.06 elde edilir ve 'iki nokta sıfır altı' şeklinde okunur. | Puanlama Anahtarı: 2.6 yazmak 0 puan alır; ondalık noktadan sonraki rakamlar tek tek okunmalıdır.","fill","Yer tutucu sıfırlı 2 ondalık basamaklı sayının yüzlük ızgara gösterimi",{"kind":"decimal_hundred_grid","wholeGrids":2,"shadedHundredths":6}],[1,"'364.287' sayısında: (a) '8' rakamı ______ basamağındadır; (b) '2' rakamının basamak değeri ______ olur.","(a) yüzde birler; (b) 0.2 (veya 2/10)",[],"Ondalık noktadan sonraki basamaklar sırasıyla onda birler, yüzde birler ve binde birlerdir. '8' yüzde birler basamağındadır; '2' onda birler basamağındadır ve değeri 0.2'dir. | Puanlama Anahtarı: Her boşluk için 1 puan; (a) için 'yüzler' yazmak 0 puan alır.","fill","Ondalık basamak adı ve rakamın basamak değeri",null],[1,"Aşağıdaki kesirleri ondalık sayı olarak ifade edin: (a) 9/10 = ______; (b) 7 5/100 = ______; (c) 3 24/1000 = ______.","(a) 0.9; (b) 7.05; (c) 3.024",[],"Paydası 100 olan kesir 2 ondalık basamak alır (5/100 = 0.05); paydası 1000 olan kesir 3 ondalık basamak alır (24/1000 = 0.024). | Puanlama Anahtarı: Her boşluk için 1 puan; (b) için 7.5 veya (c) için 3.24 yazmak 0 puan alır.","fill","Ondalık kesirleri yer tutucu sıfırlarla ondalık sayıya çevirme",null],[2,"Birimleri ondalık sayı veya tam sayı kullanarak dönüştürün: (a) 3 m 8 cm = ______ m; (b) 6.07 L = ______ mL; (c) 7 km 5 m = ______ km.","(a) 3.08; (b) 6070; (c) 7.005",[],"(a) 8 cm = 0.08 m olduğundan 3.08 m; (b) 6.07 × 1000 = 6070 mL; (c) 5 m = 0.005 km olduğundan 7.005 km. | Puanlama Anahtarı: Her boşluk için 1 puan; yaygın tuzaklar: (b) için 6007 veya 670 yazmak ya da (c) için 7.05 yazmak.","fill","Bileşik birimleri sıfırlı ondalık tek birimlere dönüştürme",null],[1,"'5, 0, 3' sayı kartlarını ve '.' ondalık nokta kartını her birini birer kez kullanarak oluşturulabilecek en küçük 2 ondalık basamaklı sayıyı yazın: ______","0.35",[],"Tam kısmı en küçük yapmak için birler basamağına 0, onda birler basamağına daha küçük rakam olan 3, yüzde birler basamağına ise 5 konur; böylece 0.35 elde edilir. | Puanlama Anahtarı: 3.05 yazmak 0 puan alır (ondalık sayının birler basamağına 0 konabilir!).","fill","Rakam kartlarından en küçük 2 ondalık basamaklı sayıyı oluşturma",null],[1,"Aşağıdaki sayıları yuvarlayın: (a) 96'yı en yakın onluğa yuvarlayın: ______; (b) 581'i en yakın yüzlüğe yuvarlayın: ______.","(a) 100; (b) 600",[],"(a) Birler basamağındaki 6 ≥ 5 olduğundan yukarı yuvarlanır, 90 + 10 = 100; (b) Onlar basamağındaki 8 ≥ 5 olduğundan 600'e yukarı yuvarlanır. | Puanlama Anahtarı: Her boşluk için 1 puan.","fill","En yakın onluğa ve en yakın yüzlüğe yuvarlama",null],[2,"Aşağıdaki sayılardan hangisi 'en yakın yüzlüğe' yuvarlandığında 35000 sonucunu verir?","34991",["35711","34063","35528"],"En yakın yüzlüğe yuvarlarken onlar basamağına bakılır: 35711 → 35700; 34063 → 34100; 35528 → 35500; 34991 sayısında onlar basamağındaki 9 yukarı yuvarlanınca yüzler basamağına elde geçer (9 + 1 = 10) ve binler basamağına aktarılarak 35000 elde edilir! | Puanlama Anahtarı: 34991 seçeneğine puan verilir.","mc","Ardışık eldeli yuvarlama tuzağı (34991 → 35000)",null],[3,"Bir mağaza kaydına göre bir üründen yaklaşık 60 adet satılmıştır (en yakın onluğa yuvarlanmış). Olası 'en büyük' ve 'en küçük' gerçek satış miktarı arasındaki fark nedir?","9 adet",["5 adet","10 adet","11 adet"],"En yakın onluğa yuvarlandığında 60 olan tam sayılar 55 ile 64 arasındadır. En büyük (64) ile en küçük (55) arasındaki fark 64 - 55 = 9 adettir. | Puanlama Anahtarı: 9 adet seçeneğine puan verilir; pek çok öğrenci yanlışlıkla 65'i de dâhil edip 10 adet cevabını verir.","mc","En yakın onluğa yuvarlanmış bir sayıdan alt ve üst sınırları bulma",null]],"MATH-P4-10-DEC2":[[1,"8 + 7.65 = ?","15.65",[],"8 sayısı 8.00 olarak düşünülür ve ondalık noktalar hizalanır: 8.00 + 7.65 = 15.65. | Puanlama Anahtarı: 8'i yüzde birler basamağıyla hizalayıp 7.73 yazmak 0 puan alır.","fill","Bir tam sayı ile ondalık sayıyı toplama (ondalık noktaları hizalama)",null],[1,"6.04 + 8.16 = ?","14.2",[],"6.04 + 8.16 = 14.20; sondaki gereksiz 0 silinerek 14.2 yazılır. | Puanlama Anahtarı: HK ilkokul sınav puanlaması, ondalık sayılardaki anlamsız son sıfırların atılmasını gerektirir (belirli bir ondalık basamak sayısı istenmedikçe).","fill","2 ondalık basamaklı sayıları toplama ve sondaki sıfırı atma",null],[1,"12 - 4.78 = ?","7.22",[],"12.00 - 4.78 = 7.22. | Puanlama Anahtarı: Yaygın hata: .78 kısmını doğrudan aşağı indirip 8.78 yazmak (0 puan alır).","fill","Tam sayıdan onluk bozarak 2 ondalık basamaklı sayı çıkarma",null],[2,"'15.56' sayısında iki '5' rakamının temsil ettiği basamak değerleri arasındaki fark kaçtır? ______","4.5",[],"Birler basamağındaki '5' sayısı 5'i, onda birler basamağındaki '5' sayısı 0.5'i temsil eder; aralarındaki fark 5 - 0.5 = 4.5 olur. | Puanlama Anahtarı: Doğru cevap için tam puan verilir.","fill","Farklı ondalık basamaklardaki aynı rakamın basamak değerleri farkı",null],[2,"18.45 - 21.6 + 3.21 = ?","0.06",[],"Negatif sayılardan kaçınmak için çıkarmadan önce toplama yapılır: (18.45 + 3.21) - 21.6 = 21.66 - 21.6 = 0.06. | Puanlama Anahtarı: Doğru cevap için tam puan verilir.","fill","Negatif sayılardan kaçınmak için ondalık toplama/çıkarma terimlerinin yerini değiştirme",null],[3,"20.54 - 15.7 + ▲ = 24.1 ise ▲ = ______ olur.","19.26",[],"Önce sol taraftaki bilinen kısım hesaplanır: 20.54 - 15.7 = 4.84; böylece 4.84 + ▲ = 24.1, buradan ▲ = 24.1 - 4.84 = 19.26 bulunur. | Puanlama Anahtarı: Doğru cevap için tam puan verilir.","fill","Karma ondalık işlemlerde bilinmeyeni bulmak için ters işlem",null],[2,"Bay Chan A kasabasından B kasabasına 2400 m bisiklet sürdü, ardından C kasabasına 2 km 850 m daha sürdü. Toplam ______ km bisiklet sürmüştür (cevabı ondalık sayı olarak yazın).","5.25",[],"2400 m = 2.4 km; 2 km 850 m = 2.85 km; 2.4 + 2.85 = 5.25 km. | Puanlama Anahtarı: Cevabı km cinsinden ondalık sayı olarak yazın (sondaki sıfır varsa atın).","fill","Ondalık birim dönüştürme ve toplama (m ve km)",null]],"MATH-P4-12-AREA1":[[1,"20 dolarlık bir Hong Kong banknotunun alanı yaklaşık 98 ______'dir.","santimetrekare",["santimetre","metre","metrekare"],"Alan mutlaka 'kare' birimleriyle ölçülmelidir; bir banknot yaklaşık 14 cm × 7 cm ≈ 98 santimetrekare ölçüsündedir. | Puanlama Anahtarı: 'Santimetrekare' seçeneğine puan verilir.","mc","Uzunluk birimleri ile alan birimlerini ayırt etme",null],[1,"Kare biçimindeki bir ahşap levhanın bir kenar uzunluğu 8 m'dir. Alanı kaç m²'dir?","64 m²",["16 m²","32 m²","80 m²"],"Karenin alanı = kenar × kenar = 8 × 8 = 64 m² (32 m alan değil çevredir). | Puanlama Anahtarı: 64 m² seçeneğine puan verilir.","mc","Karenin alanını ve çevresini karıştırma (8×8 ile 8×4)",null],[1,"Dikdörtgen biçimindeki bir kartonun alanı 96 cm² ve eni 8 cm'dir. Uzunluğu ______ cm'dir.","12",[],"Uzunluk = Alan ÷ En = 96 ÷ 8 = 12 cm. | Puanlama Anahtarı: Doğru cevap için tam puan verilir.","fill","Alanı ve eni verilen dikdörtgenin uzunluğunu bulma",null],[1,"Dikdörtgen biçimindeki bir çim alanın uzunluğu 36 m, eni ise uzunluğunun yarısı kadardır. Bu çim alanın alanı kaç m²'dir?","648 m²",[],"En = 36 ÷ 2 = 18 (m)\nÇim alanın alanı: 36 × (36 ÷ 2) = 36 × 18 = 648 (m²)\nCevap: Bu çim alanın alanı 648 m²'dir. | Puanlama Anahtarı: Yatay işlem, birimler ve sonuç cümlesi gereklidir.","word","En uzunluğun yarısı olduğunda alanı hesaplama",null],[1,"Kareli kâğıttaki boyalı şekle bakın (her küçük karenin bir kenarı 1 cm ve alanı 1 cm²'dir): 11 tam kare ve 4 yarım kare üçgen vardır. Boyalı kısmın alanı ______ cm²'dir.","13",[],"4 yarım kare 2 tam kare oluşturur; toplam alan = 11 + 2 = 13 cm². | Puanlama Anahtarı: Doğru cevap için tam puan verilir.","fill","Kareli kâğıtta kare sayma (2 yarım kare = 1 tam kare)",{"kind":"grid_count_area","cellCm":1,"fullCells":11,"halfCells":4}],[1,"Bir öğretmen büyük bir resim kâğıdını eşit 4 parçaya kesiyor ve her parça bir kenarı 9 cm olan bir kare oluyor. Büyük resim kâğıdının başlangıçtaki alanı kaç cm² idi?","324 cm²",[],"Resim kâğıdının başlangıçtaki alanı: 9 × 9 × 4 = 81 × 4 = 324 (cm²)\nCevap: Büyük resim kâğıdının başlangıçtaki alanı 324 cm² idi. | Puanlama Anahtarı: Yaygın hata: 9 × 4 = 36 hesaplamak (yanlışlıkla çevreyi bulmak).","word","4 eşit kareye kesilen kâğıdın başlangıçtaki alanını bulma",null],[2,"Dikdörtgen biçimindeki bir yer paspasının uzunluğu 4 m ve eni 200 cm'dir. Bu yer paspasının alanı ______ m²'dir.","8",[],"Önce birimler metreye çevrilir: 200 cm = 2 m; Alan = 4 × 2 = 8 m². | Puanlama Anahtarı: Doğrudan 4 × 200 = 800 hesaplamak 0 puan alır!","fill","Alan hesabında karışık uzunluk birimleri (önce cm'yi m'ye çevirme)",null],[2,"1 m uzunluğundaki bir tel bükülerek tam bir kare oluşturuluyor. Bu karenin alanı ______ cm²'dir.","625",[],"1 m = 100 cm; karenin bir kenar uzunluğu = 100 ÷ 4 = 25 cm; Alan = 25 × 25 = 625 cm². | Puanlama Anahtarı: Doğru cevap için tam puan verilir; çifte tuzak (100 cm'ye çevir, kenar uzunluğu için 4'e böl, sonra karesini al).","fill","1 m telden kare yapma: birim dönüştürme + çevreden alana geçme",null],[2,"Dikdörtgen biçimindeki bir çim alanın çevresi 256 m ve eni 58 m'dir. Bu çim alanın alanı kaç m²'dir? (Yatay işlemi, adımları, cevabı ve sonuç cümlesini gösterin)","4060 m²",[],"Dikdörtgenin uzunluğu = 256 ÷ 2 - 58 = 128 - 58 = 70 (m)\nÇim alanın alanı: 70 × 58 = 4060 (m²)\nCevap: Bu çim alanın alanı 4060 m²'dir. | Puanlama Anahtarı: Uzunluğu bulma (2 puan), alanı bulma (2 puan), birimler ve sonuç cümlesi (2 puan).","word","Çevreden alanı bulma (klasik sınav sorusu)",null],[2,"Uzunluğu 18 cm, eni 11 cm olan dikdörtgen bir el işi kâğıdından olabilecek 'en büyük' kare kesilip çıkarılıyor. Kalan kısmın alanı ______ cm²'dir.","77",[],"En büyük karenin kenar uzunluğu dikdörtgenin enine eşittir (11 cm). Kalan kısmın uzunluğu 11 cm ve eni 18 - 11 = 7 cm olduğundan alanı = 11 × 7 = 77 cm² olur (veya 18×11 - 11×11 = 77). | Puanlama Anahtarı: Doğru cevap için tam puan verilir.","fill","Dikdörtgenden en büyük kareyi kesip kalan alanı bulma",null],[1,"(a) 9 L 34 mL = ______ mL; (b) 50 cm 1 mm = ______ mm.","(a) 9034; (b) 501",[],"(a) 9000 + 34 = 9034 mL; (b) 50 × 10 + 1 = 501 mm. | Puanlama Anahtarı: Her boşluk için 1 puan.","fill","Sıvı ölçüsü ve uzunluk birimi dönüştürme tekrarı",null],[1,"HX101 sefer sayılı uçuş Hong Kong'dan saat `10:20`'de, HX102 sefer sayılı uçuş ise saat `16:55`'te kalkıyor. İki uçuşun kalkış saatleri arasındaki fark ______ saat ______ dakikadır.","6, 35",[],"16:55 eksi 10:20 = 6 saat 35 dakika. | Puanlama Anahtarı: Puan için her iki boşluk da doğru olmalıdır.","fill","Uçuş kalkış saatleri arasındaki zaman aralığını hesaplama",null],[2,"Okulun Noel ve Yılbaşı tatili 23 Aralık'ta başlıyor ve ertesi yılın 3 Ocak gününde bitiyor (her iki gün de dâhil). Tüm tatil kaç gün sürer? ______","12",[],"Aralık ayı 31 gündür: aralıktaki günler = 31 - 23 + 1 = 9 gün; ocaktaki günler = 3 gün; toplam = 9 + 3 = 12 gün. | Puanlama Anahtarı: 1 eklemeyi unutmak (31 - 23 = 8 hesaplamak) veya aralık ayının 31 gün olduğunu unutmak 0 puan alır.","fill","Yıl atlayan dâhili gün sayımı (aralık ayı 31 gündür)",null]],"MATH-P4-11-PERIM":[[1,"Aşağıdaki şekillerin çevresini bulun:\n(a) Kenar uzunluğu 7 cm olan bir karenin çevresi ______ cm'dir;\n(b) Uzunluğu 23 m ve eni 11 m olan bir dikdörtgenin çevresi ______ m'dir.","(a) 28; (b) 68",[],"(a) 7 × 4 = 28 cm; (b) (23 + 11) × 2 = 34 × 2 = 68 m. | Puanlama Anahtarı: Her boşluk için 1 puan; (b)'deki yaygın hata 2 ile çarpmayı unutup 34 m yazmaktır.","fill","Kare ve dikdörtgenin çevresi",{"kind":"rect_square_perim","squareSideCm":7,"rectLenM":23,"rectWidM":11}],[1,"Dikdörtgen biçimindeki bir çiçek tarhının çevresi 72 m ve uzunluğu 22 m'dir. Eni kaç m'dir?","14 m",["28 m","36 m","50 m"],"Uzunluk + En = 72 ÷ 2 = 36 m; En = 36 - 22 = 14 m. | Puanlama Anahtarı: 14 m seçeneğine puan verilir; 50 m çeldiricisi = 72 - 22 (2'ye bölmeyi unutma).","mc","Çevresi ve uzunluğu verilen dikdörtgenin enini bulma",null],[2,"Sağdaki merdiven şeklinin çevresini bulun (tüm köşeler dik açıdır). Bu şeklin çevresi ______ cm'dir.","84",[],"Öteleme yöntemi kullanılarak sağ üstteki yatay basamaklar yukarıya, dikey basamaklar ise sağa kaydırıldığında 24 cm'ye 18 cm'lik tam bir dikdörtgen oluşur! Çevre = (24 + 18) × 2 = 84 cm. | Puanlama Anahtarı: Doğru cevap için tam puan verilir; öğrenciler tek tek tüm basamak uzunlukları verilmediği için sıkça soruyu bırakır.","fill","Merdiven çevresi için öteleme yöntemi",{"kind":"staircase_perimeter","totalH":24,"totalW":18,"stepTopW":6,"stepRightH":8}],[3,"20 cm uzunluğunda ve 14 cm enindeki dikdörtgen bir kâğıdın üst kenarının ortasından 6 cm genişliğinde ve 5 cm derinliğinde dikdörtgen bir oyuk kesilip çıkarılıyor (U şekli oluşuyor). Kalan şeklin çevresi ______ cm'dir.","78",[],"Oyuğun alt kenarının (6 cm) yukarı kaydırılması eski üst kenarı tamamlar, ancak her biri 5 cm olan iki dikey iç kenar birbirini götürmez ve mutlaka eklenmelidir! Çevre = (20 + 14) × 2 + 5 × 2 = 68 + 10 = 78 cm. | Puanlama Anahtarı: Merdiven kısayolunu körü körüne uygulayıp 68 cm yazmak (iki adet 5 cm iç kenarı unutmak) 0 puan alır!","fill","İçbükey U şekli çevresi (iki dikey iç kenar mutlaka eklenmeli)",{"kind":"concaved_u_perimeter","outerL":20,"outerW":14,"cutW":6,"cutDepth":5}],[3,"Her birinin kenar uzunluğu 6 cm olan 3 özdeş kare yan yana bir sıraya dizilerek büyük bir dikdörtgen oluşturuluyor. Bu büyük dikdörtgenin çevresi ______ cm'dir.","48",[],"Büyük dikdörtgenin uzunluğu = 6 × 3 = 18 cm, eni = 6 cm; Çevre = (18 + 6) × 2 = 48 cm (4 temas eden kenar içeride kaldığı için 24 × 3 = 72 cm yapılamaz). | Puanlama Anahtarı: 3 karenin çevrelerini toplamak (72 cm) 0 puan alır.","fill","Kareler yan yana birleştirildiğinde çevre değişimi (gizli iç kenarlar)",null]],"MATH-P4-13-AREA2":[[1,"Sağdaki şekil, 7 cm'ye 5 cm boyutlarında bir dikdörtgen ile bir kenarı 4 cm olan bir karenin yan yana (üst üste gelmeden) konmasıyla oluşturulmuştur. Şeklin toplam alanı ______ cm²'dir.","51",[],"Dikdörtgenin alanı = 7 × 5 = 35 cm²; Karenin alanı = 4 × 4 = 16 cm²; Toplam alan = 35 + 16 = 51 cm². | Puanlama Anahtarı: Doğru cevap için tam puan verilir.","fill","L şeklindeki bileşik alan için parçalara ayırma yöntemi",{"kind":"composite_l_area","rectA":[7,5],"rectB":[4,4]}],[2,"İki özdeş dikdörtgen kart (her biri 8 cm uzunluğunda ve 2 cm eninde) dik açıyla kısmen üst üste gelerek bir artı (haç) şekli oluşturuyor. Tüm şeklin kapladığı toplam alan kaç cm²'dir?","28 cm²",["16 cm²","24 cm²","32 cm²"],"İki kartın alanları toplamı = 8 × 2 × 2 = 32 cm²; ortadaki üst üste binen bölge bir kenarı 2 cm olan bir karedir (alanı = 2 × 2 = 4 cm²); kaplanan net alan = 32 - 4 = 28 cm². | Puanlama Anahtarı: 28 cm² seçeneğine puan verilir; 32 cm² çeldiricisi üst üste binen alanı çıkarmayı unutmayı test eder!","mc","Üst üste binen şekillerin alanı (üst üste binen kare mutlaka çıkarılmalı)",{"kind":"overlapping_rects_cross","rectLen":8,"rectWid":2}],[1,"Dikdörtgen biçimindeki bir fotoğraf çerçevesinin dış ölçüleri 14 cm uzunluğunda ve 10 cm enindedir; fotoğraf için ortada 8 cm uzunluğunda ve 6 cm eninde dikdörtgen bir açıklık vardır. Ahşap çerçevenin (boyalı kısım) alanı ______ cm²'dir.","92",[],"Büyük dikdörtgenin alanı = 14 × 10 = 140 cm²; İç boşluğun alanı = 8 × 6 = 48 cm²; Boyalı alan = 140 - 48 = 92 cm². | Puanlama Anahtarı: Doğru cevap için tam puan verilir.","fill","İçi boş fotoğraf çerçevesi alanı için çıkarma yöntemi (dış eksi iç)",{"kind":"hollow_frame_area","outerL":14,"outerW":10,"innerL":8,"innerW":6}]],"MATH-P4-15-RHOMBUS":[[1,"Dörtgenlerin kapsayıcı sınıflandırmasına göre aşağıdaki dörtgenlerden hangisi bir 'dikdörtgen türüdür'?","Kare",["Eşkenar dörtgen","Yamuk","Genel paralelkenar"],"Karenin dört dik açısı vardır ve karşılıklı kenarları eşit ve paraleldir; bu da dikdörtgen tanımını tam olarak karşılar. Bu nedenle kare bir dikdörtgen türüdür (aynı zamanda eşkenar dörtgen ve paralelkenardır). | Puanlama Anahtarı: 'Kare' seçeneğine puan verilir.","mc","Dörtgenlerin kapsayıcı hiyerarşisi: kare bir dikdörtgen türüdür",null],[1,"Aşağıdakilerden hangileri genel paralelkenar ve eşkenar dörtgenin 'ortak' özellikleridir?\nI. İki çift karşılıklı kenar uzunluğu eşittir  II. İki çift karşılıklı kenar paraleldir  III. Dört kenarının tamamı eşit uzunluktadır","Yalnızca I ve II",["Yalnızca I ve III","Yalnızca II ve III","I, II ve III"],"Her ikisinin de paralel ve eşit uzunlukta iki çift karşılıklı kenarı vardır (I ve II); ancak yalnızca eşkenar dörtgende zorunlu olarak dört kenarın hepsi eşittir (III genel paralelkenar için geçerli değildir). | Puanlama Anahtarı: 'Yalnızca I ve II' seçeneğine puan verilir.","mc","Paralelkenar ve eşkenar dörtgenin ortak özellikleri (I/II/III çoktan seçmeli)",null],[1,"Tsz Lok'un 5 cm, 5 cm ve 8 cm uzunluğunda 3 bambu çubuğu vardır. Bir paralelkenar oluşturmak için ______ cm uzunluğunda bir bambu çubuğa daha ihtiyacı vardır.","8",[],"Paralelkenarın karşılıklı kenarları eşit uzunluktadır. Elinde zaten iki adet 5 cm'lik ve bir adet 8 cm'lik çubuk olduğundan bir adet daha 8 cm'lik çubuğa ihtiyacı vardır. | Puanlama Anahtarı: Doğru cevap için tam puan verilir.","fill","Paralelkenar oluşturmak için eksik kenar çubuğunu bulma",null],[1,"5×5'lik kareli kâğıtta (2, 4), (4, 2), (2, 0) ve (0, 2) dört köşesini sırayla birleştirmek bir kare oluşturur. Eğer sağ ve sol köşeler bunun yerine içeriye doğru (3, 2) ve (1, 2) noktalarına taşınırsa, oluşan şeklin dört eşit kenarı olur ancak dik açısı olmaz. Bu şekil bir ______ olur.","eşkenar dörtgen",[],"Köşegenler birbirini dik açıyla ortalar ancak uzunlukları eşit değildir (dikeyde 4 birim, yatayda 2 birim). Dört eğik kenar da eşittir ve dik açı yoktur, dolayısıyla mutlaka bir eşkenar dörtgendir. | Puanlama Anahtarı: Doğru cevap için tam puan verilir.","fill","Geometri tahtasında/kareli kâğıtta eşkenar dörtgen çizme (4 eşit kenar, dik açı yok)",{"kind":"pinboard_rhombus","grid":5,"points":[[2,4],[4,2],[2,0],[0,2]]}],[1,"Ho Hin'in 5 cm ve 8 cm uzunluğunda iki tahta çubuğu vardır. Bir üçgen oluşturabilmek için aşağıdaki çubuklardan hangisini eklemelidir?","8 cm",["3 cm","13 cm","15 cm"],"Üçüncü kenar, iki kenarın farkından (8 - 5 = 3 cm) büyük ve toplamından (8 + 5 = 13 cm) küçük olmalıdır, yani 4 cm ile 12 cm arasında olmalıdır; dolayısıyla 8 cm doğrudur. | Puanlama Anahtarı: 8 cm seçeneğine puan verilir; 3 cm (3+5=8) ve 13 cm (5+8=13) sınır değerleridir ve üçgen oluşturamaz.","mc","Üçgen eşitsizliği: üçüncü kenarın geçerli uzunluk aralığı",null]],"MATH-P4-16-DISSECT":[[2,"İki özdeş 'ikizkenar dik üçgeni' eşit kenarları boyunca birleştirerek aşağıdaki şekillerden hangisi 'OLUŞTURULAMAZ'?","Yamuk",["Kare","Paralelkenar","Daha büyük ikizkenar dik üçgen"],"Hipotenüsler boyunca birleştirildiğinde kare; dik kenarlar boyunca birleştirildiğinde daha büyük bir ikizkenar dik üçgen veya paralelkenar elde edilir; hiçbir birleştirme yalnızca bir çift paralel kenarı olan yamuk oluşturamaz. | Puanlama Anahtarı: 'Yamuk' seçeneğine puan verilir.","mc","İki özdeş ikizkenar dik üçgeni birleştirme (yamuk oluşturulamaz)",null],[1,"İki özdeş eşkenar dörtgen (kare olmayan) birer kenarı boyunca birleştirildiğinde kesinlikle bir ______ oluşturur.","Paralelkenar",["Kare","Dikdörtgen","Yamuk"],"Eşkenar dörtgenin karşılıklı kenarları paralel ve dört kenarı eşittir; iki özdeş eşkenar dörtgeni yan yana koymak üst/alt kenarların paralel ve sol/sağ kenarların paralel kalmasını sağlayarak bir paralelkenar oluşturur. | Puanlama Anahtarı: 'Paralelkenar' seçeneğine puan verilir.","mc","İki özdeş eşkenar dörtgeni birleştirme",null],[1,"(a) 4 özdeş eşkenar üçgen birleştirilerek bir ______ oluşturulabilir; (b) 2 üçgen ve 3 dikdörtgen birleştirilerek bir ______ oluşturulabilir.","(a) üçgen piramit; (b) üçgen prizma",[],"(a) 1 üçgen taban + 3 üçgen yan yüz = üçgen piramit; (b) 2 üçgen taban + 3 dikdörtgen yan yüz = üçgen prizma. | Puanlama Anahtarı: Her boşluk için 1 puan.","fill","2 boyutlu yüz bileşenlerinden 3 boyutlu cisimleri tanıma",null],[3,"Sağdaki şekil, büyük bir eşkenar üçgen oluşturan 4 özdeş küçük eşkenar üçgenden meydana gelmektedir (üstte 1, alt sırada 3: düz-sol, ters-orta, düz-sağ). Bu şekilde toplam kaç adet 'eşkenar dörtgen' sayılabilir?","3",[],"Ortadaki ters eşkenar üçgen, 'üst üçgen', 'sol alt üçgen' ve 'sağ alt üçgen' ile ayrı ayrı eşleşerek farklı yönlerde 3 eşkenar dörtgen oluşturur! | Puanlama Anahtarı: Eğik duran eşkenar dörtgenleri gözden kaçırıp 1 veya 2 cevabını vermek 0 puan alır.","fill","Bileşik üçgen şeklindeki tüm eşkenar dörtgenleri eksiksiz sayma",{"kind":"equilateral_4_count_rhombus","totalSmallTriangles":4}]],"MATH-P4-17-SYMMETRY":[[2,"Aşağıdaki 2 boyutlu şekillerden hangisi eksen simetrisine sahip 'DEĞİLDİR' (yani 0 simetri ekseni vardır)?","Genel paralelkenar (ne dikdörtgen ne de eşkenar dörtgen olan)",["Dikdörtgen","Eşkenar dörtgen","İkizkenar yamuk"],"Dikdörtgenin 2, eşkenar dörtgenin 2 ve ikizkenar yamuğun 1 simetri ekseni vardır. Genel bir paralelkenar hiçbir doğru boyunca iki yarısı tamamen üst üste gelecek şekilde katlanamaz, dolayısıyla 0 simetri ekseni vardır! | Puanlama Anahtarı: 'Genel paralelkenar' seçeneğine puan verilir; ilkokul sınavlarındaki 1 numaralı simetri tuzağı!","mc","Genel paralelkenarın 0 simetri ekseni vardır",null],[1,"Her 2 boyutlu şeklin simetri ekseni sayısını yazın: (a) Karenin ______ tane vardır; (b) Eşkenar üçgenin ______ tane vardır; (c) Dikdörtgenin (kare olmayan) ______ tane vardır.","(a) 4; (b) 3; (c) 2",[],"Karenin 4 (2 orta çizgi ve 2 köşegen); eşkenar üçgenin 3; dikdörtgenin ise yalnızca 2 simetri ekseni vardır (köşegen boyunca katlandığında üst üste gelmez!). | Puanlama Anahtarı: Her boşluk için 1 puan; (c) için sıkça yanlışlıkla 4 cevabı verilir.","fill","Yaygın çokgenlerin simetri ekseni sayıları",null],[1,"Aşağıdaki İngilizce harflerden hangileri eksen simetrisine sahip şekillerdir? (Puan için hepsi doğru olmalıdır) `A  F  H  M  N  S  T`","A, H, M, T",[],"A, M ve T harflerinin 1 dikey simetri ekseni vardır; H harfinin 2 simetri ekseni vardır; F, N ve S harflerinin simetri ekseni yoktur (not: N ve S yalnızca dönme simetrisine sahiptir, eksen simetrisine sahip değildir). | Puanlama Anahtarı: Puan için hepsi doğru olmalıdır; öğrenciler sıklıkla dönme simetrisini (N, S) eksen simetrisiyle karıştırır.","fill","Eksen simetrisine sahip harfleri belirleme; ya hep ya hiç",null]],"MATH-P4-14-COMPASS8":[[1,"Sze Ki şu anda 'güneydoğu (GD)' yönüne bakıyorsa arkasındaki yön hangisidir?","Kuzeybatı (KB)",["Güneybatı (GB)","Kuzeydoğu (KD)","Batı (B)"],"Doğu Batı'nın, Güney ise Kuzey'in zıttıdır; bu nedenle güneydoğunun (GD) zıt yönü kuzeybatıdır (KB). | Puanlama Anahtarı: 'Kuzeybatı (KB)' seçeneğine puan verilir.","mc","8 ana ve ara yönde zıt yönler",null],[1,"Tsz Lok kuzeydoğu (KD) yönüne bakıyor. (a) Sağa doğru bir dik açı kadar döndükten sonra ______ yönüne bakar; (b) Bunun yerine sola doğru iki dik açı kadar dönerse ______ yönüne bakar.","(a) Güneydoğu (GD); (b) Güneybatı (GB)",[],"Saat yönünde 8 yön: K → KD → D → GD → G → GB → B → KB. Her dik açı (90°) 2 adım ilerletir: KD'den sağa 90° dönmek GD'ye ulaştırır; 180° dönmek zıt yön olan GB'ye ulaştırır. | Puanlama Anahtarı: Her boşluk için 1 puan.","fill","8 yönlü pusulada dik açılarla (90°/180° saat yönünde/tersinde) dönme",null],[1,"Hayvanat Parkı haritasına bakın (Kuzey yukarıdadır; 3×3 ızgara: üst sıra 'Okul, Köpek Balığı Salonu, Tiyatro' | orta sıra 'Panda Salonu, Otobüs Terminali, Tuvalet' | alt sıra 'Kantin, Penguen Salonu, Postane'):\n(a) Postane, Otobüs Terminalinin ______ yönündedir;\n(b) Okul, Otobüs Terminalinin ______ yönündedir;\n(c) ______, Otobüs Terminalinin güneybatı (GB) yönündedir.","(a) Güneydoğu (GD); (b) Kuzeybatı (KB); (c) Kantin",[],"Referans merkezi Otobüs Terminali alındığında: Postane (sağ alt) GD yönünde; Okul (sol üst) KB yönünde; Kantin (sol alt) GB yönündedir. | Puanlama Anahtarı: Her boşluk için 1 puan.","fill","8 yönlü pusula ızgara haritasında göreceli konumlandırma",{"kind":"grid_map_8dir","northArrow":"up","grid":[["Okul","Köpek Balığı Salonu","Tiyatro"],["Panda Salonu","Otobüs Terminali","Tuvalet"],["Kantin","Penguen Salonu","Postane"]]}],[2,"3×3 oyun alanı ızgara haritasında (Kuzey yukarıdadır: üst sıra 'Kantin, Çiçek Tarhı, Sera' | orta sıra 'A Noktası, B Noktası, C Noktası' | alt sıra 'Giriş, D Noktası, Salon'), Summer 'Kantinin güneydoğusunda (GD)' ve aynı zamanda 'Seranın güneybatısında (GB)' durmaktadır. Summer hangi noktada durmaktadır? ______","B Noktası",[],"Kantinden (sol üst) GD yönündeki köşegen 'B Noktası, Salon' üzerinden geçer; Seradan (sağ üst) GB yönündeki köşegen 'B Noktası, Giriş' üzerinden geçer; kesişim noktaları 'B Noktası'dır. | Puanlama Anahtarı: Doğru cevap için tam puan verilir.","fill","İki pusula yönü ipucundan kesişim noktasını bulma",{"kind":"grid_map_8dir","northArrow":"up","grid":[["Kantin","Çiçek Tarhı","Sera"],["A Noktası","B Noktası","C Noktası"],["Giriş","D Noktası","Salon"]]}],[2,"Alışveriş merkezi kat planına bakın (Dikkat: Kuzey oku N '45° sol üste' bakmaktadır! 3×3 ızgara: üst sıra 'Mücevherat, Restoran, Butik' | orta sıra 'Danışma, Avlu, Giyim' | alt sıra 'Kitabevi, Tuvalet, Kafe'):\n(a) Mücevherat, Avlunun ______ yönündedir;\n(b) Restoran, Avlunun ______ yönündedir;\n(c) Giyim, Avlunun ______ yönündedir.","(a) Kuzey (K); (b) Kuzeydoğu (KD); (c) Güneydoğu (GD)",[],"Kuzey oku N sol üste baktığı için: sol üst = K, üst = KD, sağ üst = D, sağ = GD, sağ alt = G, alt = GB, sol alt = B, sol = KB olur. Bu nedenle Mücevherat (sol üst) K, Restoran (üst) KD ve Giyim (sağ) GD yönündedir. | Puanlama Anahtarı: Her boşluk için 1 puan; klasik P4 eğik Kuzey oku tuzağı!","fill","Eğik Kuzey oku (45° sol üst) ile 8 pusula yönünü yeniden yönlendirme",{"kind":"grid_map_8dir","northArrow":"up_left","grid":[["Mücevherat","Restoran","Butik"],["Danışma","Avlu","Giyim"],["Kitabevi","Tuvalet","Kafe"]]}],[2,"3×3 mahalle haritasında (Kuzey yukarıdadır: üst sıra 'Postane, Park, Okul' | orta sıra 'Kitabevi, Meydan, Market' | alt sıra 'Klinik, İstasyon, Banka'):\n(a) Kitabevi, ______ yerinin güneybatısındadır (GB);\n(b) Klinik, ______ yerinin güneyindedir (G).","(a) Park; (b) Kitabevi (veya Postane)",[],"(a) 'Kitabevi, X'in GB yönündedir' ifadesi, X'in Kitabevinin KD yönünde olduğu anlamına gelir — Kitabevinin (orta sol) KD yönünde Park (üst orta) vardır!\n(b) Klinik (alt sol), Kitabevi (orta sol) ve Postanenin (üst sol) güneyindedir. | Puanlama Anahtarı: Her boşluk için 1 puan; (a)'daki yaygın hata Kitabevinden GB yönüne bakmaktır (ters yön)!","fill","Ters pusula ifadesi: 'A, ___'in GB yönündedir'",null],[1,"45A numaralı otobüs Otobüs Terminalinden (0, 2) hareket ederek önce kuzeydoğuya (KD) Park'a (1, 1), sonra doğuya (D) AVM'ye (2, 1) ve son olarak kuzeye (K) Yüzme Havuzuna (2, 0) gider. Yüzme Havuzundan Otobüs Terminaline aynı güzergâhtan 'dönüş yolculuğunda' önce ______, sonra ______ ve son olarak ______ yönünde gider.","Güney (G), Batı (B), Güneybatı (GB)",[],"Dönüş yolculuğunun her etabı tam zıt yöndedir: K → G, D → B, KD → GB. | Puanlama Anahtarı: Puan için her üç yön de doğru olmalıdır.","fill","Çok etaplı otobüs güzergâhı dönüş yönleri",{"kind":"bus_route_8dir","northArrow":"up","stops":[{"name":"Otobüs Terminali","pos":[0,2]},{"name":"Park","pos":[1,1]},{"name":"AVM","pos":[2,1]},{"name":"Yüzme Havuzu","pos":[2,0]}]}],[3,"Bir haritada Kuzey oku yoktur, ancak A noktası B noktasının tam yukarısındadır ve 'A noktasının B noktasının güneydoğusunda (GD)' olduğu söylenmiştir. C noktası B noktasının tam sağındaysa, C noktası B noktasının ______ yönündedir.","Güneybatı (GB)",[],"Tam yukarı yön GD ise saat yönünde 90° dönmek (tam sağa) GD'den saat yönünde 90° dönmeye karşılık gelir: GD → G → GB! Dolayısıyla C noktası B noktasının güneybatı (GB) yönündedir. | Puanlama Anahtarı: Doğru cevap için tam puan verilir; üst düzey uzamsal döndürme muhakemesi.","fill","Kuzey oku olmadan üçüncü bir noktanın yönünü çıkarma",null]],"MATH-P4-18-BAR2":[[1,"'Bugün Kantinde Satılan Atıştırmalıklar' yatay sütun grafiğine bakın (her bölme 10 porsiyonu temsil eder): Sandviç 30, Sosis 20, Tavuk Kanadı 60, Siu Mai 70, Balık Köftesi 100.\n(a) Satılan Tavuk Kanadı sayısı, Sandviç sayısının ______ katıdır;\n(b) Siu Mai, satılan tüm atıştırmalıkların ______ kadardır (en sade hâliyle ifade edin).","(a) 2; (b) 1/4",[],"(a) 60 ÷ 30 = 2 kat; (b) Toplam = 30 + 20 + 60 + 70 + 100 = 280 porsiyon; Siu Mai = 70/280 = 1/4. | Puanlama Anahtarı: (b)'yi sadeleştirmemek (70/280 yazmak) puan kırılmasına neden olur.","fill","Yatay sütun grafiğini okuma + kesir sadeleştirme",{"kind":"bar_chart","orientation":"horizontal","title":"Bugün Kantinde Satılan Atıştırmalıklar","unitPerGrid":10,"items":[{"label":"Sandviç","value":30},{"label":"Sosis","value":20},{"label":"Tavuk Kanadı","value":60},{"label":"Siu Mai","value":70},{"label":"Balık Köftesi","value":100}]}],[1,"'Öğrencilerin En Sevdiği Dersler' sütun grafiğine bakın (1 bölme 50 öğrenciyi temsil eder): Çince 100, İngilizce 50, Matematik 150, Hayat Bilgisi 150, Bilgisayar 250.\n(a) Toplam kaç öğrenci oy kullanmıştır? ______;\n(b) Bilgisayar dersini seven öğrenci sayısı, İngilizce dersini sevenlerin ______ katıdır.","(a) 700; (b) 5",[],"(a) 100 + 50 + 150 + 150 + 250 = 700 öğrenci; (b) 250 ÷ 50 = 5 kat. | Puanlama Anahtarı: Her boşluk için 1 puan.","fill","Büyük ölçekli sütun grafiği (1 bölme = 50)",{"kind":"bar_chart","orientation":"vertical","title":"Öğrencilerin En Sevdiği Dersler","unitPerGrid":50,"items":[{"label":"Çince","value":100},{"label":"İngilizce","value":50},{"label":"Matematik","value":150},{"label":"Hayat Bilgisi","value":150},{"label":"Bilgisayar","value":250}]}],[2,"Bir okul ders dışı etkinliklere kayıtlı öğrenci sayısını kaydediyor: Latin Dansı 118, Senfoni Bandosu 104, Masa Tenisi 135, Futbol 109. 1 bölmenin 10 öğrenciyi temsil ettiği bir sütun grafiği çizilmeden önce tüm sayılar 'en yakın onluğa yuvarlanırsa':\n(a) Masa Tenisi ______ bölme ile çizilmelidir; (b) Senfoni Bandosu ______ bölme ile çizilmelidir.","(a) 14; (b) 10",[],"135 sayısı 140'a yuvarlanır (140 ÷ 10 = 14 bölme); 104 sayısı 100'e yuvarlanır (100 ÷ 10 = 10 bölme). | Puanlama Anahtarı: Her boşluk için 1 puan; 135'in birler basamağı 5 olduğundan yukarı yuvarlanıp 140 olmalıdır!","fill","Sütun grafiği çizmeden önce verileri en yakın onluğa yuvarlama",null],[2,"Bir giyim mağazası sütun grafiği oluşturmak için farklı üst giyim satışlarını 'en yakın onluğa' yuvarlıyor ve yaklaşık 60 adet kadın üst giyimi satıldığı görülüyor. Kadın üst giyiminin 'gerçek' satış miktarı aşağıdakilerden hangisi olabilir?","64 adet",["54 adet","65 adet","49 adet"],"En yakın onluğa yuvarlandığında 60 olan sayılar 55 ile 64 arasındadır: 54 → 50, 65 → 70, 49 → 50; yalnızca 64 adet 60'a yuvarlanır. | Puanlama Anahtarı: 64 adet seçeneğine puan verilir.","mc","Yuvarlanmış sütun grafiği okumasından (60) olası gerçek değerleri çıkarma",null],[1,"Son bir saatte bir otomat tarafından satılan içecekler: Elma Suyu 5 kutu, Portakal Suyu 6 kutu, Krizantem Çayı 3 kutu, Üzüm Suyu 4 kutu, Yeşil Çay 2 kutu.\n(a) Son bir saatte kaç kutu 'meyve suyu' satılmıştır? ______;\n(b) Meyve suları satılan tüm içeceklerin ______ kadarını oluşturmuştur (en sade hâliyle ifade edin).","(a) 15; (b) 3/4",[],"(a) Meyve suları Elma Suyu, Portakal Suyu ve Üzüm Suyunu kapsar: 5 + 6 + 4 = 15 kutu (çaylar hariç tutulur); (b) Toplam içecek = 20 kutu olduğundan 15/20 = 3/4. | Puanlama Anahtarı: Krizantem Çayını veya Yeşil Çayı meyve suyu olarak dâhil etmek yanlıştır; (b)'yi sadeleştirmemek puan kırılmasına neden olur.","fill","Toplamadan önce kategorileri filtreleme (yalnızca meyve sularını say, çayları çıkar)",{"kind":"bar_chart","orientation":"vertical","title":"Otomatın Sattığı İçecekler (Son 1 Saat)","unitPerGrid":1,"items":[{"label":"Elma Suyu","value":5},{"label":"Portakal Suyu","value":6},{"label":"Krizantem Çayı","value":3},{"label":"Üzüm Suyu","value":4},{"label":"Yeşil Çay","value":2}]}],[1,"'Dört Öğrencinin Aylık Birikimleri' sütun grafiğine bakın (1 bölme $20'ı temsil eder): Alex $120, Chloe $160, Ryan $90 (4.5 bölme), Sonia $140.\n(a) Alex ve Chloe toplam $______ biriktirmiştir;\n(b) Ryan, Sonia'dan $______ daha az biriktirmiştir.","(a) 280; (b) 50",[],"(a) 120 + 160 = $280; (b) 140 - 90 = $50. | Puanlama Anahtarı: Her boşluk için 1 puan.","fill","1 bölme = $20 ve yarım bölme okumalı ($90) sütun grafiği",{"kind":"bar_chart","orientation":"vertical","title":"Dört Öğrencinin Aylık Birikimleri","unitPerGrid":20,"items":[{"label":"Alex","value":120},{"label":"Chloe","value":160},{"label":"Ryan","value":90},{"label":"Sonia","value":140}]}],[3,"Giyim mağazası sütun grafiği verilerinin devamı: gerçek satışlar 68 adet erkek üst giyimi ve 54 adet kadın üst giyimidir. Her karton kutu en fazla 8 giysi alabilmektedir. Tüm erkek üst giyimlerini teslimat için paketlemek üzere en az ______ karton kutu gerekir.","9",[],"Yalnızca erkek üst giyimleri paketlenir (54 adet kadın üst giyimi fazla bilgidir): 68 ÷ 8 = 8 (kutu) … 4 (giysi). Kalan 4 giysi için 1 kutu daha gerekir, bu yüzden en az 8 + 1 = 9 kutu gereklidir. | Puanlama Anahtarı: Kadın üst giyimlerini eklemek veya yukarı yuvarlamayı unutmak (8 cevabını vermek) 0 puan alır.","fill","Fazla bilgi içeren sütun grafiği verisi + yukarı yuvarlamalı kalan mantığı",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P4"][tid] = B["P4"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P4"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "tr") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
