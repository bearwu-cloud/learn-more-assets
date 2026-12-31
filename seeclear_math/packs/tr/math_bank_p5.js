(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['tr']=r.LM_MATH_BANKS_BY_LANG['tr']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 5 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
        '<text x="108" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Taban ' + base + ' ' + u + '</text>' +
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
          '<text x="88" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Taban ' + base + ' ' + u + '</text>' +
          '<text x="196" y="64" font-size="11.5" font-weight="800" fill="#DC2626">' + h + ' ' + u + '</text>' +
          (slant ? '<text x="98" y="54" font-size="11" font-weight="700" fill="#475569">' + slant + ' ' + u + '</text>' : '') +
        '</svg>';
      }
      return '<svg viewBox="0 0 240 120" width="225" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="116,22 204,96 36,96" fill="#DCFCE7" stroke="#1E293B" stroke-width="2"/>' +
        '<line x1="116" y1="22" x2="116" y2="96" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4,3"/>' +
        '<rect x="116" y="86" width="10" height="10" fill="none" stroke="#DC2626" stroke-width="1.4"/>' +
        '<text x="120" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Taban ' + base + ' ' + u + '</text>' +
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
        '<text x="126" y="19" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Üst taban ' + top + ' ' + u + '</text>' +
        '<text x="126" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Alt taban ' + bot + ' ' + u + '</text>' +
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
        '<text x="117" y="115" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">Uzunluk ' + L + ' ' + u + '</text>' +
        '<text x="200" y="96" font-size="11.5" font-weight="800" fill="#0369A1">Genişlik ' + W + ' ' + u + '</text>' +
        '<text x="56" y="73" text-anchor="end" font-size="11.5" font-weight="800" fill="#047857">Yükseklik ' + Hh + ' ' + u + '</text>' +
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
        [0, 'Kuzey'], [45, 'Kuzeydoğu'], [90, 'Doğu'], [135, 'Güneydoğu'],
        [180, 'Güney'], [225, 'Güneybatı'], [270, 'Batı'], [315, 'Kuzeybatı']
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
        '<text x="' + x0 + '" y="16" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Kişi sayısı') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['tr'];
  B.P5 = B.P5 || {};

  // =========================================================================
  // 01. MATH-P5-01-LARGENUM：多位數與大數估算（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-01-LARGENUM'] = [
    function () { // T01 中國數字讀數（百萬位）
      var pack = H.pick([
        ['3 405 200', 'Üç milyon dört yüz beş bin iki yüz', 'Üç milyon dört yüz elli bin iki yüz', 'Otuz dört milyon elli bin iki yüz', 'Üç milyon dört yüz sıfır beş bin iki yüz'],
        ['6 080 500', 'Altı milyon seksen bin beş yüz', 'Altı milyon sekiz yüz bin beş yüz', 'Altmış milyon sekiz yüz bin beş yüz', 'Altı milyon seksen beş bin'],
        ['8 500 040', 'Sekiz milyon beş yüz bin kırk', 'Sekiz milyon elli bin kırk', 'Sekiz milyon beş yüz bin dört yüz', 'Seksen beş milyon kırk']
      ]);
      return H.mkQ(1, 'Çok basamaklı \'' + pack[0] + '\' sayısının okunuşu (yazıyla yazılışı):',
        pack[1], [pack[2], pack[3], pack[4]], 'Sayılar bölüklerine (milyonlar, binler, birler bölüğü) ayrılarak okunur; sıfır (0) olan basamaklar ayrıca \'sıfır\' diye okunmaz.', { mode: 'mc' });
    },
    function () { // T02 中國數字寫作阿剌伯數字（千萬級）
      var pack = H.pick([
        ['Yirmi milyon beş yüz bin üç yüz', '20 500 300', '20 050 300', '25 000 300', '2 050 300'],
        ['Kırk üç milyon yetmiş', '43 000 070', '43 000 700', '40 300 070', '4 300 070'],
        ['Yetmiş milyon seksen dört bin', '70 084 000', '70 804 000', '7 008 400', '70 080 400']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' » sayısını rakamlarla yazınız:',
        pack[1], [pack[2], pack[3], pack[4]], 'Önce milyonlar bölüğü yazılır, ardından binler ve birler bölükleri eksik basamaklara 0 konularak 3\'er basamağa tamamlanır; sonuç: ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 指出指定數字的數位（百萬位 / 十萬位 / 千萬位）
      var d = H.ri(2, 9);
      var num = d + ' 045 618';
      return H.mkQ(1, '"' + num + '\' çok basamaklı sayısında \'' + d + '\' rakamı hangi basamaktadır?',
        'Milyonlar basamağı', ['Yüz binler basamağı', 'On milyonlar basamağı', 'On binler basamağı'],
        'Sağdan 7. basamak milyonlar basamağıdır; bu nedenle ' + d + ' basamak değeri: ' + d + ' 000 000。', { mode: 'fill' });
    },
    function () { // T04 指出指定數字所代表的數值
      var d = H.ri(3, 8);
      var num = '1' + d + ' 402 900';
      return H.mkQ(1, '"' + num + '" sayısında "' + d + '\' hangi değeri temsil eder?',
        d + ' 000 000', [d + '00 000', d + '0 000', d + '0 000 000'],
        d + ' milyonlar basamağında yer alır ve şu değeri temsil eder: ' + d + ' 000 000(' + d + ' milyon).', { mode: 'mc' });
    },
    function () { // T05 四捨五入取約數至「萬位」
      var m = H.ri(23, 86), th = H.pick([6, 7, 8, 9]);
      var num = m * 10000 + th * 1000 + H.ri(100, 899);
      var ans = (m + 1) * 10000;
      return H.mkQ(1, 'verilen ' + num.toLocaleString('en-US') + ' sayısını [on binler basamağına] yuvarlayınız:',
        ans.toLocaleString('en-US'), [(m * 10000).toLocaleString('en-US'), ((m + 1) * 1000).toLocaleString('en-US'), ((m + 10) * 10000).toLocaleString('en-US')],
        'On binler basamağına yuvarlamak için binler basamağındaki "' + th + '" rakamına bakılır (≥ 5 ise yukarı yuvarlanır); on binler basamağı 1 artırılıp kalan basamaklara 0 yazılır, sonuç: ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T06 四捨五入取約數至「十萬位」（捨去情況）
      var hm = H.ri(14, 78), tm = H.pick([1, 2, 3, 4]);
      var num = hm * 100000 + tm * 10000 + H.ri(1200, 8900);
      var ans = hm * 100000;
      return H.mkQ(1, 'verilen ' + num.toLocaleString('en-US') + ' sayısını [yüz binler basamağına] yuvarlayınız:',
        ans.toLocaleString('en-US'), [((hm + 1) * 100000).toLocaleString('en-US'), (hm * 10000).toLocaleString('en-US'), (num - tm * 10000).toLocaleString('en-US')],
        'On binler basamağındaki "' + tm + '" rakamına bakılır (< 5 ise aşağı yuvarlanır); yüz binler basamağı değişmez, sonraki beş basamağa 0 yazılır, sonuç: ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T07 四捨五入取約數至「百萬位」
      var mm = H.ri(2, 8), hm = H.pick([5, 6, 7, 8, 9]);
      var num = mm * 1000000 + hm * 100000 + H.ri(10000, 89000);
      var ans = (mm + 1) * 1000000;
      return H.mkQ(1, 'Bir yılda Hong Kong\'a gelen toplam ziyaretçi sayısı ' + num.toLocaleString('en-US') + ' kişidir. Bu sayı [milyonlar basamağına] yuvarlandığında yaklaşık kaç kişi olur?',
        ans.toLocaleString('en-US'), [(mm * 1000000).toLocaleString('en-US'), ((mm + 1) * 100000).toLocaleString('en-US'), ((mm + 2) * 1000000).toLocaleString('en-US')],
        'Yüz binler basamağındaki ' + hm + ' ≥ 5 olduğundan milyonlar basamağına 1 eklenir ve sonuç ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T08 以「萬」為單位改寫整萬數
      var w = H.ri(125, 680);
      return H.mkQ(1, 'verilen ' + (w * 10000).toLocaleString('en-US') + ' sayısını "on bin" cinsinden yazınız:',
        w + ' on bin', [(w * 10) + ' on bin', H.fmt(w / 10, 1) + ' on bin', (w * 100) + ' on bin'],
        'Sonundaki 4 sıfırı silerek "on bin" cinsine çeviririz: ' + w + ' on bin.', { mode: 'fill' });
    },
    function () { // T09 以「億」為單位認識 9 位數
      var yi = H.ri(2, 9);
      return H.mkQ(1, '100 milyon kaç tane on bin eder? "' + yi + ' yüz milyon" rakamlarla yazıldığında, ' + yi + ' sayısının arkasında toplam kaç tane 0 vardır?',
        '10000 tane on bin, arkasında 8 tane 0', ['1000 tane on bin, arkasında 7 tane 0', '100 tane on bin, arkasında 6 tane 0', '100000 tane on bin, arkasında 9 tane 0'],
        '1 yüz milyon = 100 000 000 = 10000 tane on bin; arkasında toplam 8 tane 0 vardır.', { mode: 'mc' });
    },
    function () { // T10 比較多位數大小（含位數不同）
      return H.mkQ(1, 'Aşağıdaki dört çok basamaklı sayıyı küçükten büyüğe sıralayınız (tamamı doğru olmalıdır): 989 999, 1 002 000, 1 020 000, 998 999',
        '989 999 < 998 999 < 1 002 000 < 1 020 000',
        ['1 002 000 < 989 999 < 998 999 < 1 020 000', '989 999 < 998 999 < 1 020 000 < 1 002 000', '998 999 < 989 999 < 1 002 000 < 1 020 000'],
        'Önce basamak sayılarını karşılaştırın (6 basamaklı < 7 basamaklı); aynı basamak sayısındakileri en büyük basamaktan başlayarak sırayla karşılaştırın.', { mode: 'mc' });
    },
    function () { // T11 大數估算（估計一堆物件總數：先數一小格再乘格數）
      var perBox = H.ri(18, 28), boxes = H.pick([12, 16, 20, 25]);
      var est = perBox * boxes;
      return H.mkQ(1, 'Bir kütüphane, kitaplık duvarını ' + boxes + ' eşit bölmeye ayırmıştır. Bir bölmede yaklaşık ' + perBox + ' kitap olduğuna göre tüm kitaplık duvarında yaklaşık kaç kitap vardır?',
        'Yaklaşık ' + est + ' kitap', ['Yaklaşık ' + (perBox + boxes) + ' kitap', 'Yaklaşık ' + (est * 10) + ' kitap', 'Yaklaşık ' + Math.round(est / 2) + ' kitap'],
        'Bölüm örneklemesi ile tahmin: ' + perBox + ' × ' + boxes + ' = ' + est + ' kitap.', { mode: 'fill' });
    },
    function () { // T12 用指定數字卡排最大六位數
      return H.mkQ(1, '"0, 2, 5, 7, 8, 9" rakam kartlarını birer kez kullanarak [en büyük] 6 basamaklı sayıyı oluşturunuz:',
        '987 520', ['987 502', '987 250', '897 520'],
        'Rakamları soldan sağa büyükten küçüğe sıralayın: 987 520.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 數字卡排「最小」六位數（最高位不可放 0！）
      return H.mkQ(2, '"0, 0, 3, 5, 7, 9" rakam kartlarını birer kez kullanarak [en küçük] 6 basamaklı sayıyı oluşturunuz:',
        '300 579', ['003 579', '305 079', '357 900'],
        'En büyük basamağa 0 gelemez! Önce sıfır olmayan en küçük rakam 3 konur, ardından tüm 0\'lar hemen sonraki basamaklara yerleştirilir: 300 579.',
        { mode: 'mc', trap: 'En küçük çok basamaklı sayının en büyük basamağı 0 olamaz' });
    },
    function () { // T14 連續進位陷阱（例如 3 996 400 取至萬位 ＝ 4 000 000！）
      var lead = H.ri(2, 7);
      var num = lead * 1000000 + 996400;
      var ans = (lead + 1) * 1000000;
      return H.mkQ(2, 'verilen ' + num.toLocaleString('en-US') + ' sayısını [on binler basamağına] yuvarlayınız:',
        ans.toLocaleString('en-US'), [(lead * 1000000 + 990000).toLocaleString('en-US'), (lead * 1000000 + 100000).toLocaleString('en-US'), (ans + 10000).toLocaleString('en-US')],
        'Zincirleme eldeli yuvarlama tuzağı! Binler basamağı 6 (yukarı yuvarlanır); on binler 9→10, yüz binler 9→10 olur ve milyonlar basamağına kadar ilerleyerek sonuç ' + ans.toLocaleString('en-US') + '!',
        { mode: 'fill', trap: '9\'lu basamaklarda zincirleme yuvarlama' });
    },
    function () { // T15 反推近似值的【最大】和【最小】可能原數！（小五必考王牌陷阱！）
      var k = H.pick([40, 50, 60, 80]);
      var maxOrig = k * 10000 + 4999;
      var minOrig = k * 10000 - 5000;
      return H.mkQ(2, 'Bir doğal sayı [on binler basamağına] yuvarlandığında ' + (k * 10000).toLocaleString('en-US') + ' oluyorsa, bu sayı başlangıçta [en fazla] kaç olabilir?',
        maxOrig.toLocaleString('en-US'), [minOrig.toLocaleString('en-US'), (k * 10000 + 4000).toLocaleString('en-US'), (k * 10000 + 5000).toLocaleString('en-US')],
        'Aşağı yuvarlandığında ' + k + ' on bin olması için binler basamağı en fazla 4, diğer tüm basamaklar 9 olmalıdır; bu nedenle en büyük sayı ' + maxOrig.toLocaleString('en-US') + ' (en küçük ise ' + minOrig.toLocaleString('en-US') + ')!',
        { mode: 'mc', trap: 'Yuvarlanmış değerden en büyük / en küçük olası sayıyı bulma' });
    },
    function () { // T16 中國數字讀法「讀出兩個零 / 一個零都不讀」辨析
      return H.mkQ(2, 'Aşağıdaki çok basamaklı sayılardan hangisi okunurken [hiç "sıfır" okunmaz]?',
        '5 400 3000'.replace('3000', '3000').replace('5 400 3000', '54 003 000'),
        ['50 403 000', '54 000 300', '54 030 000'],
        'Bölüklere ayırarak okuyalım: 5400 on bin 3000 (elli dört milyon üç bin; tüm 0\'lar bölük sonlarında olduğu için hiç "sıfır" okunmaz!).',
        { mode: 'mc', trap: 'Bölük sonundaki 0\'ların okunmaması kuralı' });
    },
    function () { // T17 國際三位分節（逗號）vs 中文四位分節（萬、億）混淆！
      return H.mkQ(2, '"12,340,000" sayısındaki "12" neyi ifade eder?',
        'On iki milyon (1200 on bin)', ['Yüz yirmi bin (12 on bin)', 'Yüz yirmi milyon', 'Bin iki yüz'],
        'İngilizce virgül her 3 basamakta bir ayrılır; 12,340,000 sayısı 8 basamaklıdır ve 4 basamaklı bölükle "1234 on bin" olur, yani 12 sayısı 12 milyonu (1200 on bin) temsil eder (virgüle bakıp 12 on bin sanmayın!).',
        { mode: 'mc', trap: '3\'lü virgül ayrımı ile 4\'lü bölük ayrımı tuzağı' });
    },
    function () { // T18 同一數字「不同數位」所代表數值相差多少倍
      return H.mkQ(2, '"4 840 000" sayısında soldaki "4"ün basamak değeri, sağdaki "4"ün basamak değerinin kaç katıdır?',
        '100 katı', ['10 katı', '1000 katı', '2 katı'],
        'Soldaki 4 milyonlar basamağındadır (4 000 000), sağdaki 4 on binler basamağındadır (40 000); aralarında 2 basamak fark vardır, yani 100 katıdır!',
        { mode: 'fill', trap: 'Aynı rakamın farklı basamaklardaki kat ilişkisi' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 近似值「最大與最小可能原數」相差多少？
      var base = H.pick([200000, 300000, 500000]);
      // 取至萬位：max = base + 4999, min = base - 5000 -> diff = 9999!
      return H.mkQ(3, 'Bir doğal sayı [on binler basamağına] yuvarlandığında yaklaşık ' + base.toLocaleString('en-US') + ' oluyorsa, alabileceği en büyük değer ile en küçük değer arasındaki fark kaçtır?',
        '9 999', ['10 000', '5 000', '9 000'],
        'En büyük değer ' + (base + 4999).toLocaleString('en-US') + ', en küçük değer ' + (base - 5000).toLocaleString('en-US') + ', fark 4999 + 5000 = 9 999 olur!',
        { mode: 'word', trap: 'Yuvarlamada en büyük ve en küçük olası sayı farkı = 9999' });
    },
    function () { // T20 同時滿足「最大雙數」與「約至十萬位為某數」的數字卡推理
      return H.mkQ(3, '"0, 2, 4, 6, 7, 9" rakamlarını birer kez kullanarak 700 000\'e en yakın 6 basamaklı [tek sayıyı] oluşturunuz:',
        '702 469', ['697 420', '702 496', '697 240'],
        '700 000\'e en yakın iki aday: 702 469 (fark 2 469) ile 697 420 (çift sayı olduğu için olmaz! 6 ile başlayan en büyük tek sayı 694 207\'dir, fark 5 793); dolayısıyla en yakın tek sayı 702 469\'dur!',
        { mode: 'mc', trap: 'En yakın değer ve tek/çift sayı koşulunu birlikte sağlama' });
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
      return H.mkQ(1, 'Hesaplayınız: ' + n1 + '/' + d1 + ' + ' + n2 + '/' + d2 + ' = ? (en sade hâli)',
        ans, [H.frac(n1 + n2, d1 + d2), H.mixedFrac(n1 * 2 + n2 + 1, d2), H.frac(n1 + n2, d2)],
        'Ortak payda: ' + d2 + '：' + (n1 * 2) + '/' + d2 + ' + ' + n2 + '/' + d2 + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 基本異分母加法（互質分母）
      var pair = H.pick([[1, 2, 1, 3], [1, 3, 1, 4], [2, 3, 1, 4], [1, 4, 2, 5], [1, 3, 2, 5]]);
      var num = pair[0] * pair[3] + pair[2] * pair[1], den = pair[1] * pair[3];
      var ans = H.mixedFrac(num, den);
      return H.mkQ(1, 'Hesaplayınız: ' + pair[0] + '/' + pair[1] + ' + ' + pair[2] + '/' + pair[3] + ' = ? (en sade hâli)',
        ans, [H.frac(pair[0] + pair[2], pair[1] + pair[3]), H.mixedFrac(num + 1, den), H.mixedFrac(Math.abs(pair[0] * pair[3] - pair[2] * pair[1]), den)],
        'EKOK = ' + den + ' ile paydaları eşitleyelim: ' + (pair[0] * pair[3]) + '/' + den + ' + ' + (pair[2] * pair[1]) + '/' + den + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 基本異分母減法
      var pair = H.pick([[3, 4, 1, 3], [5, 6, 1, 4], [4, 5, 1, 2], [7, 8, 1, 3], [5, 6, 2, 5]]);
      var num = pair[0] * pair[3] - pair[2] * pair[1], den = pair[1] * pair[3];
      var ans = H.mixedFrac(num, den);
      return H.mkQ(1, 'Hesaplayınız: ' + pair[0] + '/' + pair[1] + ' − ' + pair[2] + '/' + pair[3] + ' = ? (en sade hâli)',
        ans, [H.frac(Math.max(1, pair[0] - pair[2]), Math.max(2, pair[1] - pair[3])), H.mixedFrac(num + 2, den), H.mixedFrac(pair[0] * pair[3] + pair[2] * pair[1], den)],
        'Paydaları eşitleyip çıkaralım ve sadeleştirelim, sonuç: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 異分母帶分數加法（不進位）
      var w1 = H.ri(1, 3), w2 = H.ri(1, 3);
      var ans = (w1 + w2) + ' tam 5/6';
      return H.mkQ(1, 'Hesaplayınız: ' + w1 + ' tam 1/2 + ' + w2 + ' tam 1/3 = ?',
        ans, [(w1 + w2) + ' tam 2/5', (w1 + w2 + 1) + ' tam 1/6', (w1 + w2) + ' tam 1/6'],
        'Tam kısımları toplarsak ' + (w1 + w2) + ', kesirlerin paydalarını eşitlersek 3/6 + 2/6 = 5/6 olur, toplam ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 異分母帶分數加法（滿 1 進位）
      var w1 = H.ri(1, 3), w2 = H.ri(1, 2);
      // 3/4 + 2/3 = 17/12 = 1 又 5/12
      var ans = (w1 + w2 + 1) + ' tam 5/12';
      return H.mkQ(1, 'Hesaplayınız: ' + w1 + ' tam 3/4 + ' + w2 + ' tam 2/3 = ? (en sade hâli)',
        ans, [(w1 + w2) + ' tam 5/12', (w1 + w2) + ' tam 5/7', (w1 + w2 + 1) + ' tam 1/12'],
        '3/4 + 2/3 = 9/12 + 8/12 = 17/12 = 1 tam 5/12; tam kısımla (' + w1 + '+' + w2 + ') birleştirip eldeyi ekleyince ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 異分母帶分數減法（不退位）
      var w1 = H.ri(3, 6), w2 = H.ri(1, 2);
      // 5/6 - 1/4 = 7/12
      var ans = (w1 - w2) + ' tam 7/12';
      return H.mkQ(1, 'Hesaplayınız: ' + w1 + ' tam 5/6 - ' + w2 + ' tam 1/4 = ?',
        ans, [(w1 - w2) + ' tam 4/2', (w1 - w2) + ' tam 1/3', (w1 - w2 - 1) + ' tam 7/12'],
        'Ortak payda 12: 10/12 - 3/12 = 7/12, tam kısım ' + w1 + ' − ' + w2 + ' = ' + (w1 - w2) + ', sonuç ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 三個異分母分數連加
      // 1/2 + 1/3 + 1/6 = 1; or 1/2 + 1/4 + 1/8 = 7/8; or 1/3 + 1/4 + 1/6 = 3/4
      var pack = H.pick([
        ['1/2 + 1/4 + 1/8', '7/8', '3/14', '5/8', '1'],
        ['1/3 + 1/4 + 1/6', '3/4', '3/13', '5/6', '7/12'],
        ['1/2 + 1/3 + 1/4', '1 tam 1/12', '3/9', '11/12', '1 tam 1/6']
      ]);
      return H.mkQ(1, 'Hesaplayınız: ' + pack[0] + ' = ? (en sade hâli)', pack[1], [pack[2], pack[3], pack[4]],
        'Önce üç paydanın EKOK\'unu bulup hepsini eşitleyerek toplayalım ve en sade hâline getirelim: ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T08 整數減分數（借 1 化假分數）
      var w = H.ri(3, 7), d = H.pick([5, 6, 8, 9]), n = H.ri(1, d - 1);
      var ans = (w - 1) + ' tam ' + H.frac(d - n, d);
      return H.mkQ(1, 'Hesaplayınız: ' + w + ' − ' + H.frac(n, d) + ' = ? (en sade hâli)',
        ans, [w + ' tam ' + H.frac(d - n, d), (w - 1) + ' tam ' + H.frac(n, d), (w - 1) + ''],
        'verilen ' + w + ' sayısından 1 tam bozarak ' + (w - 1) + ' tam ' + d + '/' + d + ' şeklinde yazar, çıkarınca ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 找兩個分母的最小公分母（L.C.M.）
      var pair = H.pick([[6, 8, 24], [4, 6, 12], [6, 9, 18], [8, 12, 24], [9, 12, 36]]);
      return H.mkQ(1, '"1/' + pair[0] + ' + 1/' + pair[1] + '" işlemini hesaplarken paydaları eşitlemek için hangi [en küçük ortak payda] en uygundur?',
        String(pair[2]), [String(pair[0] * pair[1]), String(pair[0] + pair[1]), String(H.gcd(pair[0], pair[1]))],
        pair[0] + ' ve ' + pair[1] + ' sayılarının en küçük ortak katı (EKOK) ' + pair[2] + '。', { mode: 'mc' });
    },
    function () { // T10 絲帶接駁總長度（米）
      var nm = H.pick(H.NAMES);
      var w1 = H.ri(1, 2), w2 = H.ri(1, 2);
      var ans = (w1 + w2) + ' tam 11/12 m';
      return H.mkQ(1, nm + ' Kırmızı kurdele ' + w1 + ' tam 1/4 m ve mavi kurdele ' + w2 + ' tam 2/3 m uzunluğundadır. İki kurdelenin toplam uzunluğu kaç m\'dir?',
        ans, [(w1 + w2) + ' tam 3/7 m', (w1 + w2 + 1) + ' tam 1/12 m', (w1 + w2) + ' tam 5/12 m'],
        '1/4 + 2/3 = 3/12 + 8/12 = 11/12; toplam ' + ans + '。', { mode: 'word' });
    },
    function () { // T11 果汁飲用後餘下多少升
      var w = H.ri(2, 4);
      // w 又 3/4 - 2/5 = w 又 7/20
      var ans = w + ' tam 7/20 L';
      return H.mkQ(1, 'Buzdolabında başlangıçta ' + w + ' tam 3/4 L süt vardı. ' + H.pick(H.NAMES) + ' Kahvaltıda 2/5 L içildikten sonra kaç L süt kalır?',
        ans, [w + ' tam 1/1 L', (w - 1) + ' tam 7/20 L', w + ' tam 11/20 L'],
        'Ortak payda 20: 15/20 - 8/20 = 7/20, kalan ' + ans + '。', { mode: 'word' });
    },
    function () { // T12 異分母分數比較大小（差多少）
      return H.mkQ(1, '"5/6", "3/4"ten kaç fazladır? (Cevabı en sade hâliyle yazınız)',
        '1/12', ['2/2', '1/6', '1/4'],
        '5/6 − 3/4 = 10/12 − 9/12 = 1/12。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 帶分數退位減法（分數不夠減須向整數借 1！）
      var w1 = H.ri(4, 7), w2 = H.ri(1, 2);
      // w1 又 1/4 - w2 又 2/3 = (w1-w2-1) 又 (15-8)/12 = (w1-w2-1) 又 7/12
      var ans = (w1 - w2 - 1) + ' tam 7/12';
      var wrong = (w1 - w2) + ' tam 5/12';
      return H.mkQ(2, 'Hesaplayınız: ' + w1 + ' tam 1/4 - ' + w2 + ' tam 2/3 = ? (en sade hâli)',
        ans, [wrong, (w1 - w2) + ' tam 7/12', (w1 - w2 - 1) + ' tam 5/12'],
        'Tam bozmalı çıkarma tuzağı! 3/12\'den 8/12 çıkmaz; tam kısımdan 1 tam bozarak 15/12 yapıp çıkarmalıyız (15/12 - 8/12 = 7/12). Kesinlikle büyükten küçüğü ters çıkarıp yanlışlıkla ' + wrong + '!',
        { mode: 'mc', trap: 'Paydaları farklı tam sayılı kesirlerde 1 tam bozma' });
    },
    function () { // T14 加減混合去括號變號陷阱（a - (b + c) vs a - (b - c)）
      // 4 - (1 又 1/2 + 3/4) = 4 - 2 又 1/4 = 1 又 3/4
      return H.mkQ(2, 'Hesaplayınız: 4 - (1 tam 1/2 + 3/4) = ? (en sade hâli)',
        '1 tam 3/4', ['3 tam 1/4', '2 tam 1/4', '1 tam 1/4'],
        'Önce parantez içi hesaplanır: 1 tam 2/4 + 3/4 = 2 tam 1/4; ardından 4 - 2 tam 1/4 = 1 tam 3/4 (parantezi gözden kaçırıp 4 - 1 tam 1/2 + 3/4 = 3 tam 1/4 şeklinde hesaplamayın!).',
        { mode: 'fill', trap: 'Parantez önceliği ve çıkarma sonrası toplama' });
    },
    function () { // T15 逆向比較（A 比 B 少 X，已知 A 求 B！）
      var p = H.pickTwo(H.NAMES);
      // A = 2 又 3/5 kg，比 B 少 3/4 kg -> B = 2 又 3/5 + 3/4 = 3 又 7/20 kg
      return H.mkQ(2, p[0] + ' adlı öğrencinin okul çantası 2 tam 3/5 kg ağırlığındadır ve ' + p[1] + ' adlı öğrencinin çantasından 3/4 kg [daha hafiftir]. ' + p[1] + ' adlı öğrencinin okul çantası kaç kg\'dır?',
        '3 tam 7/20 kg', ['1 tam 17/20 kg', '2 tam 17/20 kg', '3 tam 3/20 kg'],
        'Ters karşılaştırma tuzağı! ' + p[0] + ' daha hafif olduğuna göre ' + p[1] + ' daha ağırdır, bu yüzden toplama yapılmalıdır: 2 tam 12/20 + 15/20 = 3 tam 7/20 kg ("hafif" kelimesini görüp çıkarma yapmayın!).',
        { mode: 'word', trap: 'Ters karşılaştırma: A, B\'den X kadar hafifse B\'yi bulma' });
    },
    function () { // T16 分母相加常見錯法辨析（1/2 + 1/3 ≠ 2/5！）
      return H.mkQ(2, H.pick(H.NAMES) + '" 2/5 + 1/3" işlemini yaparken doğrudan payla payı, paydayla paydayı toplayıp "3/8" bulunmuştur. Doğru cevap "3/8"den büyük müdür, küçük müdür? Ne kadar büyük veya küçüktür?',
        'Büyüktür, 43/120 kadar büyüktür', ['Eşittir', 'Küçüktür, 1/15 kadar küçüktür', 'Büyüktür, 11/15 kadar büyüktür'],
        'Doğrusu: 2/5 + 1/3 = 6/15 + 5/15 = 11/15; 11/15 - 3/8 = 88/120 - 45/120 = 43/120! Paydalar doğrudan toplanamaz.',
        { mode: 'mc', trap: 'Pay ve paydayı ayrı ayrı toplama yanılgısı' });
    },
    function () { // T17 帶分數單位混用（小時與分鐘：1 又 1/4 小時 ＋ 40 分鐘）
      return H.mkQ(2, H.pick(H.NAMES) + ' Türkçe çalışmaya 1 tam 1/4 saat, matematik çalışmaya 40 dakika ayrılmıştır. Toplam kaç [saat] çalışılmıştır? (En sade tam sayılı kesir olarak yazınız)',
        '1 tam 11/12 saat', ['1 tam 41/60 saat', '2 tam 1/12 saat', '1 tam 3/4 saat'],
        'Önce 40 dakikayı saate çevirelim: 40/60 = 2/3 saat; 1 tam 1/4 + 2/3 = 1 tam 3/12 + 8/12 = 1 tam 11/12 saat.',
        { mode: 'word', trap: 'Kesirli saat ve dakika birimlerinin birlikte kullanılması' });
    },
    function () { // T18 結果忘記「約至最簡」扣分陷阱！
      // 5/12 + 1/4 = 8/12 = 2/3
      return H.mkQ(2, 'Hesaplayınız: 5/12 + 1/4 = ? (Kesir cevabı en sade hâline getirilmelidir)',
        '2/3', ['8/12', '6/16', '3/4'],
        '5/12 + 3/12 = 8/12 olur; ancak 4. sınıf ve üzeri sınavlarda kesin kural: en sade hâli olan 2/3 yazılmalıdır (8/12 yazmak puan kaybına veya 0 puana yol açar).',
        { mode: 'mc', trap: 'Kesir sonucu en sade hâline getirilmelidir' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 兩段剪繩再比較（先算總用去再求餘下）
      // 原長 5 米，第一次剪 1 又 5/6 米，第二次比第一次多剪 1/4 米，還餘多少米？
      // 第2次 = 1 又 10/12 + 3/12 = 2 又 1/12；共用 = 3 又 11/12；餘 = 1 又 1/12 米
      return H.mkQ(3, '5 m uzunluğundaki bir kurdeleden ilk seferde 1 tam 5/6 m, ikinci seferde ise ilk seferden 1/4 m daha fazla kesiliyor. Kurdeleden geriye kaç m kalır? (İşlemi parantez kullanarak yazınız.)',
        '1 tam 1/12 m', ['2 tam 11/12 m', '1 tam 11/12 m', '3 tam 1/12 m'],
        'İkinci seferde kesilen: 1 tam 5/6 + 1/4 = 2 tam 1/12 m; kalan = 5 − (1 tam 5/6 + 2 tam 1/12) = 5 − 3 tam 11/12 = 1 tam 1/12 m.',
        { mode: 'word', trap: 'Çok adımlı karşılaştırma + parantezli işlem' });
    },
    function () { // T20 湊整巧算（交換律配同分母先加！）
      // (3 又 5/8 + 2 又 4/9) + (1 又 3/8 - 4/9) = 5 + 2 = 7!
      var w1 = H.ri(2, 4), w2 = H.ri(1, 3), w3 = H.ri(1, 2);
      var ans = w1 + w2 + w3 + 1;
      return H.mkQ(3, 'Pratik hesap: ' + w1 + ' tam 5/8 + ' + w2 + ' tam 4/9 + ' + w3 + ' tam 3/8 − 4/9 = ?',
        String(ans), [String(ans - 1), ans + ' tam 1/8', String(ans + 1)],
        'Toplamanın değişme özelliği ile aynı paydalıları eşleştirin: (' + w1 + ' tam 5/8 + ' + w3 + ' tam 3/8) + (' + w2 + ' tam 4/9 − 4/9) = ' + (w1 + w3 + 1) + ' + ' + w2 + ' = ' + ans + '!',
        { mode: 'fill', trap: 'Aynı paydalıları tamamlayarak pratik hesaplama' });
    }
  ];

  // =========================================================================
  // 03. MATH-P5-03-FRACMUL：分數乘法與交叉約分（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-03-FRACMUL'] = [
    function () { // T01 分數乘整數
      var d = H.pick([4, 5, 6, 8]), n = H.ri(1, d - 1), k = d * H.ri(2, 4);
      var ans = (n * k) / d;
      return H.mkQ(1, 'Hesaplayınız: ' + H.frac(n, d) + ' × ' + k + ' = ?',
        String(ans), [String(ans + n), H.frac(n, d * k), String(k - n)],
        'Önce tam sayı ile paydayı sadeleştirin: ' + k + ' ÷ ' + d + ' = ' + (k / d) + ', ardından payla çarpınca sonuç ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 真分數乘真分數（可交叉約分）
      var pack = H.pick([
        ['3/4 × 8/9', '2/3', '24/36', '1/3', '3/2'],
        ['5/6 × 3/10', '1/4', '15/60', '1/2', '3/4'],
        ['4/7 × 14/15', '8/15', '56/105', '4/15', '7/15'],
        ['6/11 × 22/27', '4/9', '132/297', '2/9', '8/9']
      ]);
      return H.mkQ(1, 'Hesaplayınız: ' + pack[0] + ' = ? (Önce çapraz sadeleştirin, sonucu en sade hâline getirin)',
        pack[1], [pack[2], pack[3], pack[4]],
        'Önce pay ile payda çapraz sadeleştirilip çarpılır, en sade sonuç: ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T03 帶分數乘整數（先化假分數！）
      var w = H.ri(1, 3), d = H.pick([4, 5, 6]), n = 1, k = d * 2;
      var ans = (w * d + n) * 2;
      return H.mkQ(1, 'Hesaplayınız: ' + w + ' tam ' + n + '/' + d + ' × ' + k + ' = ?',
        String(ans), [String(w * k + n), String(ans - 2), String(ans + d)],
        'Önce tam sayılı kesri bileşik kesre çevirin: ' + (w * d + n) + '/' + d + ', sonra ' + k + ' ile sadeleştirince sonuç: ' + ans + ' (Sakın yalnızca tam kısımları çarpmayın!).', { mode: 'fill' });
    },
    function () { // T04 帶分數乘真分數
      // 2 又 2/5 × 5/8 = 12/5 × 5/8 = 3/2 = 1 又 1/2
      var pack = H.pick([
        ['2 tam 2/5 × 5/8', '1 tam 1/2', '2 tam 1/4', '3/4', '1 tam 1/4'],
        ['1 tam 3/7 × 7/15', '2/3', '1 tam 1/5', '1/3', '1 tam 2/3'],
        ['3 tam 1/3 × 3/5', '2', '3 tam 1/5', '1 tam 2/3', '3']
      ]);
      return H.mkQ(1, 'Hesaplayınız: ' + pack[0] + ' = ? (en sade hâli)', pack[1], [pack[2], pack[3], pack[4]],
        'Önce tam sayılı kesri bileşik kesre çevirin, sonra çapraz sadeleştirerek hesaplayın: ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數乘帶分數
      var pack = H.pick([
        ['1 tam 1/2 × 1 tam 1/3', '2', '1 tam 1/6', '2 tam 1/6', '1 tam 2/3'],
        ['2 tam 1/4 × 1 tam 1/3', '3', '2 tam 1/12', '2 tam 1/3', '3 tam 1/4'],
        ['1 tam 3/5 × 1 tam 1/4', '2', '1 tam 3/20', '2 tam 3/20', '1 tam 4/5']
      ]);
      return H.mkQ(1, 'Hesaplayınız: ' + pack[0] + ' = ? (en sade hâli)', pack[1], [pack[2], pack[3], pack[4]],
        'Her iki tam sayılı kesri de bileşik kesre çevirdikten sonra çapraz sadeleştirip çarpın (tamı tamla, kesri kesirle çarpmayın!); sonuç: ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T06 三個分數連乘
      var pack = H.pick([
        ['2/3 × 3/4 × 4/5', '2/5', '1/5', '3/5', '24/60'],
        ['3/5 × 5/7 × 7/9', '1/3', '3/9', '2/3', '1/9'],
        ['4/9 × 3/8 × 6/5', '1/5', '2/5', '3/10', '72/360']
      ]);
      return H.mkQ(1, 'Hesaplayınız: ' + pack[0] + ' = ? (en sade hâli)', pack[1], [pack[2], pack[3], pack[4]],
        'Üç kesrin çarpımında ortak çarpanlar tek seferde çapraz sadeleştirilebilir; sonuç: ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T07 求一個數的幾分之幾（一步應用題）
      var tot = H.pick([36, 48, 60, 72]);
      var num = H.pick([2, 3, 5]), den = H.pick([4, 6]);
      if (num >= den) num = den - 1;
      var ans = (tot * num) / den;
      return H.mkQ(1, 'Kitaplıkta toplam ' + tot + ' hikâye kitabı vardır, bunların ' + H.frac(num, den) + ' kadarı Türkçe kitaptır. Kaç tane Türkçe kitap vardır?',
        ans + ' kitap', [(tot - ans) + ' kitap', (ans + 4) + ' kitap', Math.round(tot / den) + ' kitap'],
        tot + ' × ' + H.frac(num, den) + ' = ' + ans + ' kitap.', { mode: 'fill' });
    },
    function () { // T08 分數單位換算（小時化分鐘 / 米化厘米）
      var f = H.pick([[3, 4, 45], [2, 3, 40], [5, 6, 50], [7, 12, 35], [4, 5, 48]]);
      return H.mkQ(1, f[0] + '/' + f[1] + ' saat kaç dakikadır?',
        f[2] + ' dakika', [(f[2] + 10) + ' dakika', (60 - f[2]) + ' dakika', (f[0] * 10) + ' dakika'],
        '1 saat = 60 dakika: ' + f[0] + '/' + f[1] + ' × 60 = ' + f[2] + ' dakika.', { mode: 'fill' });
    },
    function () { // T09 長方形面積（分數長 × 分數闊）
      var ans = '3 tam 3/4 m²';
      return H.mkQ(1, 'Uzunluğu 2 tam 1/2 m, genişliği 1 tam 1/2 m olan dikdörtgen şeklindeki bir tuvalin alanı kaç m²\'dir?',
        ans, ['2 tam 1/4 m²', '4 m²', '8 m²'],
        '5/2 × 3/2 = 15/4 = 3 tam 3/4 m² (2×1 ve 1/2×1/2 diyerek yanlışlıkla 2 tam 1/4 bulmayın!).', { mode: 'fill' });
    },
    function () { // T10 乘以真分數積變小、乘以大於 1 的假分數積變大
      return H.mkQ(1, 'Hesaplama yapmadan aşağıdaki işlemlerden hangisinin çarpımının 3/5\'ten [küçük] olduğunu belirleyiniz.',
        '3/5 × 4/7', ['3/5 × 7/4', '3/5 × 1 tam 1/3', '3/5 × 5/5'],
        '1\'den küçük bir basit kesirle (4/7) çarpıldığında çarpım ilk sayıdan küçük olur; 1\'den büyük bir sayıyla çarpıldığında ise büyür.', { mode: 'mc' });
    },
    function () { // T11 求餘下數量（總數 × (1 − 用去分數)）
      var tot = H.pick([40, 48, 64, 80]);
      var ans = (tot * 5) / 8;
      return H.mkQ(1, H.pick(H.NAMES) + ' Toplam ' + tot + ' TL harçlığının 3/8\'i ile kırtasiye malzemesi alınırsa geriye kaç TL kalır?',
        ans + ' TL', [(tot - ans) + ' TL', (ans - 5) + ' TL', (tot / 8) + ' TL'],
        'Kalan kısım 1 − 3/8 = 5/8\'dir; kalan: ' + tot + ' × 5/8 = ' + ans + ' TL.', { mode: 'word' });
    },
    function () { // T12 買幾包相同重量的食物（帶分數乘整數應用）
      var bags = H.pick([4, 6, 8]);
      var ans = (bags * 3) / 4; // 每包 3/4 kg
      return H.mkQ(1, 'Her bir pirinç paketi 3/4 kg gelmektedir. ' + H.pick(H.ADULTS) + ' Kırtasiyeden ' + bags + ' paket pirinç toplam kaç kg gelir?',
        H.mixedFrac(bags * 3, 4) + ' kilogram', [H.mixedFrac(bags, 4) + ' kilogram', (bags + 3) + ' kilogram', (ans + 1) + ' kilogram'],
        '3/4 × ' + bags + ' = ' + H.mixedFrac(bags * 3, 4) + ' kg "daha ağırdır".', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 「吃去 1/4 公斤」vs「吃去整盒的 1/4」經典對比陷阱！
      var tot = H.pick([2, 3, 4]);
      var ans = (tot - 1) + ' tam 3/4 kg';
      var wrong = H.mixedFrac(tot * 3, 4) + ' kilogram';
      return H.mkQ(2, 'Bir kutu çilek ' + tot + ' kg gelmektedir. Aile bunun [1/4 kg]\'ını (birime dikkat!) yedikten sonra geriye kaç kg kalır?',
        ans, [wrong, '1/4 kg', (tot - 1) + ' tam 1/4 kg'],
        'Sık yapılan kelime tuzağı! "1/4 kg" birim içerdiği için somut bir ağırlığı belirtir, çıkarma işlemi yapılmalıdır: ' + tot + ' − 1/4 = ' + ans + ' ("kg" birimi olmasaydı çarpma yapılırdı: ' + wrong + '!)。',
        { mode: 'mc', trap: 'Kesirlerde "Birimli (çıkarma)" ve "Birimsiz (çarpma)"' });
    },
    function () { // T14 帶分數乘帶分數切忌「整數乘整數、分數乘分數」！
      return H.mkQ(2, H.pick(H.NAMES) + '" 2 tam 1/2 × 2 tam 1/2" işlemini hesaplarken "2×2 + 1/2×1/2 = 4 tam 1/4" şeklinde yazılmıştır. Doğru cevap, bu yanlış cevaptan kaç fazladır?',
        '2', ['0 (Doğru hesaplamış)', '1 tam 3/4', '1'],
        'Doğrusu: 5/2 × 5/2 = 25/4 = 6 tam 1/4; 4 tam 1/4\'ten 2 fazladır (tam sayılı kesirleri çarparken önce bileşik kesre çevirmek gerekir!).',
        { mode: 'mc', trap: 'Tam sayılı kesir çarpmasında tam kısım ile kesir kısmı ayrı ayrı çarpılmaz' });
    },
    function () { // T15 連續「佔餘下的幾分之幾」（先算餘下再乘！）
      var tot = H.pick([60, 90, 120]);
      // 第一天看 1/3（餘 2/3），第二天看餘下的 1/4（= 2/3 × 1/4 = 1/6），問第二天看多少頁
      var day2 = tot / 6;
      return H.mkQ(2, H.pick(H.NAMES) + ' Toplam ' + tot + ' sayfalık bir çizgi romanın ilk gün 1/3\'ü, ikinci gün [kalanın] 1/4\'ü okunuyor. İkinci gün kaç sayfa okunmuştur?',
        day2 + ' sayfa', [(tot / 4) + ' sayfa', (tot / 3) + ' sayfa', (tot / 2) + ' sayfa'],
        'İlk günden sonra kalan: ' + tot + ' × (1 − 1/3) = ' + (tot * 2 / 3) + ' sayfa; ikinci gün okunan: ' + (tot * 2 / 3) + ' × 1/4 = ' + day2 + ' sayfa (sakın doğrudan şunu kullanmayın: ' + tot + ' × 1/4!)。',
        { mode: 'word', trap: 'Kesirlerde "kalanın kaçta kaçı"' });
    },
    function () { // T16 隱藏數量（「半打」/「一打」乘分數重量）
      var ans = '4 tam 1/2 kg'; // 12 × 3/8 = 9/2 = 4 又 1/2
      return H.mkQ(2, 'Her bir konserve kutusu 3/8 kg gelmektedir. Aynı konserveden [bir düzine] alınırsa toplam kaç kg gelir?',
        ans, ['2 tam 1/4 kg', '3 tam 3/8 kg', '9 kg'],
        'Gizli sayı "bir düzine = 12 adet": 3/8 × 12 = 9/2 = 4 tam 1/2 kg.',
        { mode: 'fill', trap: 'Gizli sayı: 1 düzine = 12' });
    },
    function () { // T17 乘法分配律巧算（(3/4 + 2/5) × 20）
      var ans = 15 + 8; // 23
      return H.mkQ(2, 'Hesaplayınız: (3/4 + 2/5) × 20 = ?',
        String(ans), ['17', '20', '25'],
        'Çarpmanın dağılma özelliğini kullanarak ayrı ayrı sadeleştirin: 3/4 × 20 + 2/5 × 20 = 15 + 8 = 23.',
        { mode: 'fill', trap: 'Kesirlerde çarpmanın dağılma özelliği' });
    },
    function () { // T18 先乘後減 vs 括號優先（5/6 − 1/6 × 3）
      return H.mkQ(2, 'Hesaplayınız: 5/6 − 1/6 × 3 = ? (En sade hâline getiriniz)',
        '1/3', ['2', '2/3', '1/2'],
        'İşlem önceliği tuzağı! Önce çarpma yapılır: 1/6 × 3 = 1/2, ardından 5/6 − 3/6 = 2/6 = 1/3 (sakın önce çıkarma yapıp 4/6 × 3 = 2 bulmayın!).',
        { mode: 'mc', trap: 'Soldan sağa yanlış çözümü önlemek için önce çarpma, sonra çıkarma' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 連續減去「餘下分數」求最後剩餘
      var tot = H.pick([80, 120, 160]);
      // 用去 1/4（餘 3/4），再用去餘下的 1/3（餘 3/4 × 2/3 = 1/2）
      var left = tot / 2;
      return H.mkQ(3, 'Su deposunda başlangıçta ' + tot + ' L su vardı. Sabah tüm suyun 1/4\'ü, öğleden sonra ise [kalanın] 1/3\'ü kullanıldı. Son durumda depoda kaç L su kalır? (İşlemi parantez kullanarak yazınız.)',
        left + ' litre eksik', [H.fmt(H.rd(tot * (1 - 1 / 4 - 1 / 3), 1)) + ' litre eksik', (tot / 4) + ' litre eksik', (tot * 3 / 4) + ' litre eksik'],
        'Yan yana işlem: ' + tot + ' × (1 − 1/4) × (1 − 1/3) = ' + tot + ' × 3/4 × 2/3 = ' + left + ' litre.',
        { mode: 'word', trap: 'İki aşamalı kalan kesir çarpımı' });
    },
    function () { // T20 提取公因數巧算（3/7 × 11 + 3/7 × 3）
      var a = H.ri(5, 11), b = 14 - a;
      var num = H.pick([2, 3, 4, 5]);
      var ans = num * 2;
      return H.mkQ(3, 'Pratik hesap: ' + num + '/7 × ' + a + ' + ' + num + '/7 × ' + b + ' = ?',
        String(ans), [String(ans + num), String(num), String(ans - 1)],
        'Ortak çarpan parantezine alma: ' + num + '/7：' + num + '/7 × (' + a + ' + ' + b + ') = ' + num + '/7 × 14 = ' + ans + '!',
        { mode: 'fill', trap: 'Kesirlerde ortak çarpan parantezine alarak pratik hesaplama' });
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
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' ÷ ' + n + '/' + d + ' = ?',
        String(ans), [H.mixedFrac(a * n, d), String(Math.round(ans / 2)), String(ans + d)],
        'Bir kesre bölmek, onun çarpmaya göre tersiyle çarpmak demektir: ' + a + ' × ' + d + '/' + n + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 真分數除以整數
      var n = H.pick([4, 6, 8, 9]), d = n + H.pick([1, 3, 5]);
      var g = H.gcd(n, d); n /= g; d /= g;
      var k = H.pick([2, 3]);
      var ans = H.frac(n, d * k);
      return H.mkQ(1, 'Hesaplayınız: ' + n + '/' + d + ' ÷ ' + k + ' = ? (en sade hâli)',
        ans, [H.mixedFrac(n * k, d), H.frac(n, d), H.frac(n + 1, d * k)],
        'Bölen: ' + k + ' , yani çarpma karşılığı: 1/' + k + '：' + n + '/' + d + ' × 1/' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 真分數除以真分數（倒數交叉約分）
      var pack = H.pick([
        ['3/4 ÷ 9/8', '2/3', '27/32', '3/2', '1/3'],
        ['5/6 ÷ 5/12', '2', '1/2', '25/72', '4'],
        ['4/9 ÷ 2/3', '2/3', '8/27', '3/2', '1/3'],
        ['7/8 ÷ 7/4', '1/2', '2', '49/32', '1/4']
      ]);
      return H.mkQ(1, 'Hesaplayınız: ' + pack[0] + ' = ? (en sade hâli)', pack[1], [pack[2], pack[3], pack[4]],
        'Bölünen sabit kalır, "÷" işareti "×" yapılır ve bölenin payı ile paydası yer değiştirilir; sadeleştirilince sonuç: ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T04 帶分數除以整數
      var pack = H.pick([
        ['2 tam 2/5 ÷ 4', '3/5', '2 tam 1/10', '9 tam 3/5', '2/5'],
        ['3 tam 1/3 ÷ 5', '2/3', '16 tam 2/3', '3/5', '1 tam 2/3'],
        ['4 tam 1/2 ÷ 3', '1 tam 1/2', '13 tam 1/2', '1 tam 1/6', '2 tam 1/2']
      ]);
      return H.mkQ(1, 'Hesaplayınız: ' + pack[0] + ' = ? (en sade hâli)', pack[1], [pack[2], pack[3], pack[4]],
        'Önce tam sayılı kesri bileşik kesre çevirin, ardından tam sayının tersiyle çarpıp sadeleştirin; sonuç: ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數除以帶分數
      var pack = H.pick([
        ['2 tam 1/4 ÷ 1 tam 1/2', '1 tam 1/2', '2 tam 1/2', '3 tam 3/8', '2/3'],
        ['3 tam 1/3 ÷ 1 tam 2/3', '2', '3', '1/2', '5 tam 5/9'],
        ['2 tam 2/5 ÷ 1 tam 1/5', '2', '2 tam 2/25', '1/2', '3']
      ]);
      return H.mkQ(1, 'Hesaplayınız: ' + pack[0] + ' = ? (en sade hâli)', pack[1], [pack[2], pack[3], pack[4]],
        'Her iki tam sayılı kesir de önce bileşik kesre çevrilir, sonra ikinci kesir ters çevrilip çarpılarak sadeleştirilir; sonuç: ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T06 認識「倒數」（哪個數的倒數是 3/7？）
      var pair = H.pick([['2 tam 1/3', '3/7'], ['1 tam 2/5', '5/7'], ['1 tam 3/4', '4/7']]);
      return H.mkQ(1, 'Tam sayılı "' + pair[0] + '" kesrinin çarpmaya göre tersi nedir?',
        pair[1], ['2 tam 3/1', '7/3', '1/2'],
        'Önce tam sayılı kesri bileşik kesre çevirin, ardından pay ile paydayı yer değiştirin; tersi: ' + pair[1] + ' (iki sayının çarpımı mutlaka 1 olmalıdır).', { mode: 'mc' });
    },
    function () { // T07 包含除法應用（每袋裝幾分之幾公斤，共可裝多少袋）
      var cap = H.pick([[3, 4], [2, 5], [3, 5]]);
      var bags = H.ri(6, 12);
      var tot = H.mixedFrac(cap[0] * bags, cap[1]);
      return H.mkQ(1, 'Bir dükkânda ' + tot + ' kg pirinç vardır. Her ' + cap[0] + '/' + cap[1] + ' kg bir torbaya doldurulursa tam olarak kaç torba elde edilir?',
        bags + ' poşet', [(bags + 2) + ' poşet', (bags - 1) + ' poşet', Math.round(bags / 2) + ' poşet'],
        'Torba sayısı = ' + tot + ' ÷ ' + cap[0] + '/' + cap[1] + ' = ' + bags + ' poşet.', { mode: 'word' });
    },
    function () { // T08 分數乘除混合（3/4 × 2/5 ÷ 3/10）
      return H.mkQ(1, 'Hesaplayınız: 3/4 × 2/5 ÷ 3/10 = ? (En sade hâline getiriniz)',
        '1', ['9/100', '2', '1/2'],
        'Hepsini çarpmaya çevirin: 3/4 × 2/5 × 10/3 = 1.', { mode: 'fill' });
    },
    function () { // T09 分數四則混合（先除後加）
      // 1/2 + 3/4 ÷ 3/2 = 1/2 + 1/2 = 1
      return H.mkQ(1, 'Hesaplayınız: 1/2 + 3/4 ÷ 3/2 = ? (En sade hâline getiriniz)',
        '1', ['5/6', '1 tam 1/4', '3/4'],
        'Önce bölme işlemini yapın: 3/4 × 2/3 = 1/2, sonra 1/2 + 1/2 = 1.', { mode: 'fill' });
    },
    function () { // T10 括號優先的分數混合運算
      // (2/3 + 1/6) ÷ 5/6 = (5/6) × (6/5) = 1
      return H.mkQ(1, 'Hesaplayınız: (2/3 + 1/6) ÷ 5/6 = ?',
        '1', ['13/15', '25/36', '2'],
        'Önce parantez içini hesaplayın: 4/6 + 1/6 = 5/6, sonra 5/6\'ya bölünce sonuç 1 olur.', { mode: 'fill' });
    },
    function () { // T11 已知長方形面積與長，求闊（分數除法）
      // 面積 3 又 3/4 m²，長 2 又 1/2 m -> 闊 = 15/4 × 2/5 = 3/2 = 1 又 1/2 m
      return H.mkQ(1, 'Dikdörtgen şeklindeki bir çiçek tarhının alanı 3 tam 3/4 m², uzunluğu 2 tam 1/2 m ise genişliği kaç m\'dir?',
        '1 tam 1/2 m', ['1 tam 1/4 m', '9 tam 3/8 m', '2 m'],
        'Genişlik = Alan ÷ Uzunluk = 15/4 ÷ 5/2 = 15/4 × 2/5 = 1 tam 1/2 m.', { mode: 'word' });
    },
    function () { // T12 商的大小規律判斷（除以真分數商變大！）
      return H.mkQ(1, 'Aşağıdaki işlemlerden hangisinin sonucu 4/5\'ten [büyüktür]?',
        '4/5 ÷ 2/3', ['4/5 × 2/3', '4/5 ÷ 3/2', '4/5 ÷ 1 tam 1/4'],
        '1\'den küçük bir basit kesre (2/3) bölmek, 1\'den büyük olan tersiyle (3/2) çarpmakla aynıdır; bu nedenle bölüm mutlaka ilk sayıdan büyüktür!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 分數包含除法「餘下多少升」（切忌把分數商的小數／真分數部分當餘數！）
      // 2 升 ÷ 3/5 升 = 10/3 = 3 又 1/3 瓶 -> 最多 3 瓶，餘下 = 2 - 3 × 3/5 = 1/5 升（絕非 1/3 升！）
      return H.mkQ(2, H.pick(H.ADULTS) + ' 2 L meyve suyu, her biri 3/5 L alan şişelere doldurulacaktır. En fazla kaç şişe tamamen dolar ve geriye kaç L meyve suyu kalır?',
        '3 şişe, geriye 1/5 L kalır', ['3 şişe, geriye 1/3 L kalır', '4 şişe, geriye 0 L kalır', '3 şişe, geriye 2/5 L kalır'],
        'Büyük tuzak! 2 ÷ 3/5 = 3 tam 1/3 şişedir; buradaki "1/3" kesri 1/3 L\'yi değil, 1/3 şişeyi ifade eder! Gerçekte kalan miktar 2 − 3 × 3/5 = 1/5 L\'dir (veya 1/3 × 3/5 = 1/5 L)!',
        { mode: 'mc', trap: 'Kesir bölmesinde kalan tuzağı (1/3 şişe ≠ 1/3 L)' });
    },
    function () { // T14 連除陷阱：a ÷ b ÷ c（兩個除數都要翻轉，絕不可先把後面相除！）
      // 3/4 ÷ 1/2 ÷ 3/2 = 3/4 × 2 × 2/3 = 1 (vs wrong 3/4 ÷ (1/2÷3/2) = 9/4)
      return H.mkQ(2, 'Hesaplayınız: 3/4 ÷ 1/2 ÷ 3/2 = ? (En sade hâline getiriniz)',
        '1', ['2 tam 1/4', '9/16', '1/2'],
        'Soldan sağa sırayla her iki böleni de ters çevirip çarpın: 3/4 × 2/1 × 2/3 = 1 (bölmede birleşme özelliği yoktur, sakın önce 1/2 ÷ 3/2 işlemini yapmayın!).',
        { mode: 'mc', trap: 'Ardışık kesir bölmesinde son iki terim gruplanamaz' });
    },
    function () { // T15 逆向求原總數（已知幾分之幾對應多少，求全部）
      var part = H.pick([18, 24, 30, 36]);
      var tot = (part * 5) / 3;
      return H.mkQ(2, H.pick(H.NAMES) + ' Bir hikâye kitabının 3/5\'i okunmuş ve tam olarak ' + part + ' sayfa okunduğu görülmüştür. Bu hikâye kitabı toplam kaç sayfadır?',
        tot + ' sayfa', [H.fmt(H.rd(part * 3 / 5, 1)) + ' sayfa', (tot - part) + ' sayfa', (part + 20) + ' sayfa'],
        'Parçadan bütünü bulmak için bölme kullanılır: ' + part + ' ÷ 3/5 = ' + part + ' × 5/3 = ' + tot + ' sayfa (kesinlikle doğrudan 3/5 ile çarpmayın!).',
        { mode: 'fill', trap: 'Kesir değeri verilen bütünü bulma' });
    },
    function () { // T16 「0 沒有倒數，1 的倒數是 1」（概念辨析）
      return H.mkQ(2, '«Çarpmaya göre ters» ile ilgili aşağıdaki ifadelerden hangisi [YANLIŞTIR]?',
        '0\'ın çarpmaya göre tersi 0\'dır',
        ['1\'in çarpmaya göre tersi 1\'dir', 'Basit kesirlerin çarpmaya göre tersi her zaman 1\'den büyüktür', 'Birbirinin çarpmaya göre tersi olan iki sayının çarpımı her zaman 1\'dir'],
        'Hiçbir sayı 0 ile çarpıldığında 1 etmez (ve payda 0 olamaz); bu nedenle 0\'ın çarpmaya göre tersi yoktur!',
        { mode: 'mc', trap: '0\'ın çarpmaya göre tersi yoktur kavramı' });
    },
    function () { // T17 陷阱：問「平均每小時走幾公里」vs「走 1 公里要幾小時」（誰是被除數！）
      // 3/4 小時走了 3 公里 -> 每小時 = 3 ÷ 3/4 = 4 公里；走 1 公里 = 3/4 ÷ 3 = 1/4 小時
      return H.mkQ(2, H.pick(H.NAMES) + ' 3 km yürümek 3/4 saat sürdüğüne göre, ortalama [her 1 km için] kaç saat gerekir?',
        '1/4 saat', ['4 saat', '2 tam 1/4 saat', '3/4 saat'],
        'Soruda istenen birimin «saat» olduğuna dikkat edin! Saat sorulduğu için «saat» bölünen olur: 3/4 ÷ 3 = 1/4 saat (3 ÷ 3/4 = 4 ise saatte 4 km hızdır!).',
        { mode: 'mc', trap: 'Kesirlerde birim değer bulma: Bölünen ve böleni ayırt etme' });
    },
    function () { // T18 忘記化簡或誤把被除數翻轉陷阱
      return H.mkQ(2, '«2/3 ÷ 4/5» işlemi hesaplanırken aşağıdaki dönüşümlerden hangisi [DOĞRUDUR]?',
        '2/3 × 5/4', ['3/2 × 4/5', '3/2 × 5/4', '2/3 × 4/5'],
        'Kesirlerde bölme kuralı: «Birinci aynen kalır, bölme çarpmaya dönüşür, ikinci ters çevrilir»; yalnızca bölen olan 4/5 ters çevrilip 5/4 olur.',
        { mode: 'mc', trap: 'Bölüneni kesinlikle ters çevirmeyin' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 已知「餘下數量」逆推原總量（除以 (1 − 3/8)！）
      var left = H.pick([25, 35, 45, 55]); // 餘下佔 5/8 -> 原 = left × 8 / 5
      var tot = (left * 8) / 5;
      return H.mkQ(3, 'Bir yol ekibi bisiklet yolunun 3/8\'ini yaptı, geriye ' + left + ' km yol kaldı. Bu bisiklet yolunun toplam uzunluğu kaç km\'dir? (Parantez kullanarak işlem kurunuz)',
        tot + ' km', [H.fmt(H.rd(left * 8 / 3, 1)) + ' km', (left + 15) + ' km', (tot - left) + ' km'],
        'Kalan ' + left + ' km, toplam uzunluğun (1 − 3/8) = 5/8\'ine karşılık gelir; toplam uzunluk = ' + left + ' ÷ (1 − 3/8) = ' + tot + ' km.',
        { mode: 'word', trap: 'Kalan miktardan bütün uzunluğu bulma' });
    },
    function () { // T20 複雜分數四則混合（括號＋先乘除後加減）
      // (3 又 1/2 - 1 又 3/4) ÷ 7/8 + 1/2 = (7/4 × 8/7) + 1/2 = 2 + 1/2 = 2 又 1/2
      return H.mkQ(3, 'Hesaplayınız: (3 tam 1/2 − 1 tam 3/4) ÷ 7/8 + 1/2 = ? (En sade hâline getiriniz)',
        '2 tam 1/2', ['2', '1 tam 1/2', '3 tam 1/2'],
        'Parantez içi: 3 tam 2/4 − 1 tam 3/4 = 1 tam 3/4 = 7/4; bölme: 7/4 × 8/7 = 2; son olarak 1/2 eklenince 2 tam 1/2 olur.',
        { mode: 'word', trap: 'Tam sayılı kesirde bozma + ters çevirip bölme + toplama üç adımlı işlem' });
    }
  ];

  // =========================================================================
  // 05. MATH-P5-05-DEC3：千分位認識與小數、分數互化（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-05-DEC3'] = [
    function () { // T01 認識千分位數位
      var d = H.ri(2, 9);
      return H.mkQ(1, 'Ondalık sayı «4.18 ' + d + '" sayısında "' + d + '\' rakamı hangi basamaktadır?',
        'Binde birler basamağı', ['Yüzde birler basamağı', 'Onda birler basamağı', 'On binde birler basamağı'],
        'Ondalık noktadan sonraki 1. basamak onda birler, 2. basamak yüzde birler, 3. basamak binde birler basamağıdır.', { mode: 'fill' });
    },
    function () { // T02 千分位數字代表數值
      var d = H.ri(2, 9);
      return H.mkQ(1, '«7.05 ' + d + '" sayısında "' + d + '\' hangi değeri temsil eder?',
        '0.00' + d, ['0.0' + d, '0.' + d, String(d * 1000)],
        d + ' binde birler basamağındadır ve değeri ' + d + '/1000 = 0.00' + d + '。', { mode: 'mc' });
    },
    function () { // T03 三位小數讀法（小數部分逐字讀！）
      return H.mkQ(1, '«12.045» ondalık sayısının doğru okunuşu hangisidir?',
        'On iki nokta sıfır dört beş', ['On iki nokta sıfır kırk beş', 'On iki nokta kırk beş', 'Bir iki nokta sıfır dört beş'],
        'Tam kısım normal şekilde «on iki» diye okunur; ondalık kısım ise rakam rakam «sıfır dört beş» şeklinde okunmalıdır, «kırk beş» diye okunmaz.', { mode: 'mc' });
    },
    function () { // T04 常見分數化小數（分母 8：1/8=0.125, 3/8=0.375...）
      var n = H.pick([1, 3, 5, 7]);
      var dec = (n / 8).toFixed(3);
      return H.mkQ(1, 'Verilen ' + n + '/8 kesrini ondalık sayıya çeviriniz:', dec,
        [(n / 8 + 0.05).toFixed(3), '0.' + n + '8', (n * 0.12).toFixed(2)],
        n + ' ÷ 8 = ' + dec + ' (ezbere bilinmelidir: 1/8 = 0.125).', { mode: 'fill' });
    },
    function () { // T05 帶分數化小數
      var w = H.ri(2, 6), pair = H.pick([[3, 4, '75'], [3, 8, '375'], [7, 20, '35'], [9, 25, '36']]);
      var ans = w + '.' + pair[2];
      return H.mkQ(1, 'Verilen ' + w + ' tam ' + pair[0] + '/' + pair[1] + ' tam sayılı kesrini ondalık sayıya çeviriniz:',
        ans, [w + '.' + pair[0] + pair[1], '0.' + pair[2], (w + 1) + '.' + pair[2]],
        'Tam kısım değişmez, kesir kısmı ondalık sayıya çevrilip birleştirilirse ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 兩位小數化最簡分數
      var pair = H.pick([[0.24, '6/25'], [0.35, '7/20'], [0.45, '9/20'], [0.64, '16/25'], [0.85, '17/20']]);
      return H.mkQ(1, 'Verilen ' + pair[0] + ' ondalık sayısını en sade kesre çeviriniz:', pair[1],
        [Math.round(pair[0] * 100) + '/100', '1/4', '3/5'],
        pair[0] + ' = ' + Math.round(pair[0] * 100) + '/100 olur, en sade hâli ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T07 三位小數化最簡分數（0.125 = 1/8 等）
      var pair = H.pick([[0.125, '1/8'], [0.375, '3/8'], [0.625, '5/8'], [0.875, '7/8'], [0.025, '1/40']]);
      return H.mkQ(1, 'Verilen ' + pair[0] + ' ondalık sayısını en sade kesre çeviriniz:', pair[1],
        [Math.round(pair[0] * 1000) + '/1000', '1/4', '3/10'],
        'Pay ve payda EBOB\'a bölünerek sadeleştirilirse sonuç ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T08 大於 1 的小數化最簡帶分數
      var w = H.ri(2, 5), pair = H.pick([[0.4, '2/5'], [0.75, '3/4'], [0.125, '1/8'], [0.6, '3/5']]);
      return H.mkQ(1, 'Verilen ' + (w + pair[0]) + ' ondalık sayısını en sade tam sayılı kesre çeviriniz:',
        w + ' tam ' + pair[1], [w + ' tam 1/2', (w + 1) + ' tam ' + pair[1], pair[1]],
        'Tam kısım ' + w + ' olarak yazılır, ondalık kısım ' + pair[0] + ' ise ' + pair[1] + ' olarak çevrilir; birleşince ' + w + ' tam ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T09 三位小數加減法（對齊小數點）
      var a = 4.325, b = 1.875;
      return H.mkQ(1, 'Hesaplayınız: 4.325 + 1.875 = ? (Sondaki gereksiz sıfırları siliniz)',
        '6.2', ['6.200', '5.2', '6.19'],
        '4.325 + 1.875 = 6.200, sondaki sıfırlar sadeleştirilince 6.2 olarak yazılır.', { mode: 'fill' });
    },
    function () { // T10 毫升化升（三位小數表示）
      var ml = H.pick([350, 425, 680, 1250, 2075]);
      var ans = H.fmt(ml / 1000, 3);
      return H.mkQ(1, 'verilen ' + ml + ' mL\'yi L cinsinden ondalık sayı olarak yazınız:',
        ans + ' litre eksik', [H.fmt(ml / 100, 2) + ' litre eksik', H.fmt(ml / 10, 1) + ' litre eksik', ml + ' litre eksik'],
        '1 L = 1000 mL: ' + ml + ' ÷ 1000 = ' + ans + ' litre.', { mode: 'fill' });
    },
    function () { // T11 克化公斤（三位小數）
      var g = H.pick([250, 625, 1080, 3005]);
      var ans = H.fmt(g / 1000, 3);
      return H.mkQ(1, 'Bir torba elma ' + g + ' g ağırlığındadır, bu kaç kg\'dır? (Ondalık sayı olarak yazınız)',
        ans + ' kilogram', [H.fmt(g / 100, 2) + ' kilogram', (g * 1000) + ' kilogram', H.fmt(g / 10, 1) + ' kilogram'],
        g + ' ÷ 1000 = ' + ans + ' kg "daha ağırdır".', { mode: 'fill' });
    },
    function () { // T12 除不盡分數化小數取至兩位（例如 2/3 ≈ 0.67）
      var pair = H.pick([['2/3', '0.67', '0.66', '0.6', '0.7'], ['5/6', '0.83', '0.84', '0.8', '0.85'], ['4/7', '0.57', '0.58', '0.56', '0.6']]);
      return H.mkQ(1, 'Verilen ' + pair[0] + ' kesrini ondalık sayıya çeviriniz (sonucu ondalık noktadan sonra iki basamağa yuvarlayınız):',
        pair[1], [pair[2], pair[3], pair[4]], 'Ondalık noktadan sonraki üçüncü basamağa kadar bölüp yuvarlayınca sonuç ' + pair[1] + '。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 小數比較大小（位數多 ≠ 數值大：0.4 > 0.399！）
      return H.mkQ(2, 'Aşağıdaki dört ondalık sayıyı büyükten küçüğe sıralayınız (tamamı doğru olmalıdır): 0.4, 0.399, 0.405, 0.049',
        '0.405 > 0.4 > 0.399 > 0.049',
        ['0.405 > 0.399 > 0.049 > 0.4', '0.399 > 0.405 > 0.049 > 0.4', '0.4 > 0.405 > 0.399 > 0.049'],
        'Üç ondalık basamağa tamamlayarak karşılaştırın: 0.405 > 0.400 > 0.399 > 0.049 (basamak sayısı fazla olanın daha büyük olduğunu sanmayın!).',
        { mode: 'mc', trap: 'Ondalık basamak sayısının fazla olması sayının büyük olduğu anlamına gelmez' });
    },
    function () { // T14 分數與小數混合排序（全對才給分！）
      return H.mkQ(2, '«3/8, 0.38, 2/5, 0.308» sayılarını küçükten büyüğe sıralayınız (tamamı doğru olmalıdır):',
        '0.308 < 3/8 < 0.38 < 2/5',
        ['3/8 < 0.308 < 0.38 < 2/5', '0.308 < 0.38 < 3/8 < 2/5', '0.308 < 2/5 < 3/8 < 0.38'],
        'Hepsini üç ondalık basamaklı sayıya çevirin: 0.308 < 0.375 (3/8) < 0.380 < 0.400 (2/5).',
        { mode: 'mc', trap: 'Kesirleri ve üç basamaklı ondalık sayıları birlikte sıralama' });
    },
    function () { // T15 近似值末尾的「0」不可刪去（例如 3.996 取至百分位 = 4.00！）
      return H.mkQ(2, '«3.996» ondalık sayısını [yüzde birler basamağına] (ondalık noktadan sonraki iki basamağa) yuvarladığımızda doğru yazılışı hangisi olur?',
        '4.00', ['4', '3.99', '3.90'],
        'Binde birler basamağındaki 6 yukarı yuvarlanınca zincirleme elde oluşur ve 4.00 elde edilir; yüzde birler basamağına yuvarlamada sondaki iki 0 duyarlılığı gösterdiği için korunarak 4.00 yazılmalıdır!',
        { mode: 'mc', trap: 'Yuvarlamada sondaki anlamlı sıfırları koruma' });
    },
    function () { // T16 小數點退位減法（整數減三位小數：10 − 2.045）
      var ans = '7.955';
      return H.mkQ(2, 'Hesaplayınız: 10 − 2.045 = ?',
        ans, ['8.045', '7.055', '8.955'],
        '10 sayısını 10.000 olarak yazıp onluk bozarak çıkarınız: 10.000 − 2.045 = 7.955.',
        { mode: 'fill', trap: 'Tam sayıdan üç basamaklı ondalık sayı çıkarma (0 ekleyip bozma)' });
    },
    function () { // T17 複名數單位轉換陷阱（3 公斤 45 克 ＝ 3.045 公斤 ≠ 3.45 公斤！）
      var kg = H.ri(2, 6), g = H.pick([25, 45, 60, 85]);
      var ans = kg + '.0' + g;
      return H.mkQ(2, '"' + kg + ' kilogram ' + g + ' g» miktarını kg cinsinden ondalık sayı olarak yazınız:',
        ans + ' kilogram', [kg + '.' + g + ' kilogram', (kg * 1000 + g) + ' kilogram', kg + '.00' + g + ' kilogram'],
        g + ' g = ' + g + '/1000 kg = 0.0 ' + g + ' kg, toplamda ' + ans + ' kg olur (onda birler basamağındaki 0\'ı unutarak ' + kg + '.' + g + '!)。',
        { mode: 'mc', trap: 'Birim dönüştürmede onda birler basamağına 0 eklemeyi unutma' });
    },
    function () { // T18 問「0.45 裡面有多少個 0.001（千分之一）」？
      var d = H.pick([0.35, 0.45, 0.62, 1.2]);
      var cnt = Math.round(d * 1000);
      return H.mkQ(2, 'Ondalık sayı « ' + d + ' » sayısının içinde toplam kaç tane 0.001 (binde bir) vardır?',
        cnt + ' tane', [Math.round(d * 100) + ' tane', Math.round(d * 10) + ' tane', '5 tane'],
        d + ' ÷ 0.001 = ' + cnt + ' tane vardır (sadece binde birler basamağına bakıp 0 veya 5 demeyin!).',
        { mode: 'fill', trap: 'Toplamda kaç tane binde bir olduğunu bulma' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 介乎兩數之間的無限多個小數（找三位小數）
      return H.mkQ(3, 'Aşağıdaki sayılardan hangisi «3/8» ile «2/5» arasındadır?',
        '0.385', ['0.37', '0.405', '0.35'],
        '3/8 = 0.375 ve 2/5 = 0.400\'dür; yalnızca 0.385 sayısı 0.375 ile 0.400 arasındadır.',
        { mode: 'mc', trap: 'Kesirleri ondalık sayıya çevirerek aralıktaki sayıyı bulma' });
    },
    function () { // T20 三位小數反推四捨五入至百分位後為 2.50 的最大與最小原數差
      return H.mkQ(3, 'Yüzde birler basamağına yuvarlandığında 2.50 olan üç basamaklı bir ondalık sayının alabileceği en büyük ve en küçük değer arasındaki fark kaçtır?',
        '0.009', ['0.01', '0.005', '0.004'],
        'En büyük değer 2.504, en küçük değer 2.495\'tir; fark 2.504 − 2.495 = 0.009 olur.',
        { mode: 'word', trap: 'Üç basamaklı ondalık sayı yuvarlamada en büyük ve en küçük değer farkı' });
    }
  ];

  // =========================================================================
  // 06. MATH-P5-06-DECSHIFT：小數乘除 10、100、1000（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-06-DECSHIFT'] = [
    function () { // T01 小數乘 10
      var a = H.pick([0.48, 3.25, 12.06, 0.075]);
      var ans = H.fmt(a * 10, 3);
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' × 10 = ?', ans, [H.fmt(a * 100, 3), H.fmt(a / 10, 4), String(a)],
        '10 ile çarpınca ondalık nokta 1 basamak sağa kayar: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 小數乘 100
      var a = H.pick([0.085, 2.4, 1.07, 0.63]);
      var ans = H.fmt(a * 100, 2);
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' × 100 = ?', ans, [H.fmt(a * 10, 3), H.fmt(a * 1000, 1), H.fmt(a / 100, 4)],
        '100 ile çarpınca ondalık nokta 2 basamak sağa kayar (eksik basamaklara 0 konur): ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 小數乘 1000
      var a = H.pick([0.04, 1.25, 0.308, 4.5]);
      var ans = H.fmt(a * 1000, 1);
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' × 1000 = ?', ans, [H.fmt(a * 100, 2), H.fmt(a * 10, 3), H.fmt(a * 10000, 1)],
        '1000 ile çarpınca ondalık nokta 3 basamak sağa kayar (eksik basamaklara 0 konur): ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 小數除以 10
      var a = H.pick([4.6, 0.85, 32.4, 105]);
      var ans = H.fmt(a / 10, 3);
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' ÷ 10 = ?', ans, [H.fmt(a * 10, 2), H.fmt(a / 100, 4), String(a)],
        '10\'a bölünce ondalık nokta 1 basamak sola kayar: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 小數除以 100
      var a = H.pick([6.5, 48, 0.9, 125.4]);
      var ans = H.fmt(a / 100, 4);
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' ÷ 100 = ?', ans, [H.fmt(a / 10, 3), H.fmt(a / 1000, 5), H.fmt(a * 100, 1)],
        '100\'e bölünce ondalık nokta 2 basamak sola kayar (baştaki eksik basamaklara 0 konur): ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 小數除以 1000
      var a = H.pick([75, 420, 8.5, 1650]);
      var ans = H.fmt(a / 1000, 4);
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' ÷ 1000 = ?', ans, [H.fmt(a / 100, 3), H.fmt(a / 10, 2), H.fmt(a * 1000, 1)],
        '1000\'e bölünce ondalık nokta 3 basamak sola kayar: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 單位換算：米化厘米（× 100）
      var m = H.pick([1.45, 0.08, 3.6, 2.05]);
      var ans = H.fmt(m * 100, 1);
      return H.mkQ(1, m + ' m = kaç cm?', ans + ' santimetre',
        [H.fmt(m * 10, 2) + ' santimetre', H.fmt(m * 1000, 1) + ' santimetre', H.fmt(m / 100, 4) + ' santimetre'],
        '1 m = 100 cm, büyükten küçüğe çevirirken 100 ile çarpılır: ' + m + ' × 100 = ' + ans + ' santimetredir.', { mode: 'fill' });
    },
    function () { // T08 單位換算：厘米化米（÷ 100）
      var cm = H.pick([45, 8, 136, 205]);
      var ans = H.fmt(cm / 100, 2);
      return H.mkQ(1, cm + ' cm = kaç m?', ans + ' metre',
        [H.fmt(cm / 10, 1) + ' metre', H.fmt(cm / 1000, 3) + ' metre', (cm * 100) + ' metre'],
        'Küçükten büyüğe çevirirken 100\'e bölünür: ' + cm + ' ÷ 100 = ' + ans + ' metre.', { mode: 'fill' });
    },
    function () { // T09 單位換算：公里化米（× 1000）
      var km = H.pick([0.65, 2.08, 4.5, 0.09]);
      var ans = H.fmt(km * 1000, 1);
      return H.mkQ(1, 'Bir yürüyüş parkuru ' + km + ' km uzunluğundadır, bu kaç m eder?', ans + ' metre',
        [H.fmt(km * 100, 1) + ' metre', H.fmt(km * 10, 2) + ' metre', H.fmt(km / 1000, 5) + ' metre'],
        '1 km = 1000 m: ' + km + ' × 1000 = ' + ans + ' metre.', { mode: 'fill' });
    },
    function () { // T10 100 張影印紙總厚求 1 張厚（÷ 100）
      var thick = H.pick([1.2, 0.9, 1.5, 0.8]); // cm -> 1張 mm or cm
      var ans = H.fmt(thick / 100, 4);
      return H.mkQ(1, '100 özdeş fotokopi kâğıdı üst üste konduğunda toplam kalınlığı ' + thick + ' cm oluyor; 1 fotokopi kâğıdının ortalama kalınlığı kaç cm\'dir?',
        ans + ' cm', [H.fmt(thick / 10, 3) + ' cm', H.fmt(thick * 100, 1) + ' cm', H.fmt(thick / 1000, 5) + ' cm'],
        thick + ' ÷ 100 = ' + ans + ' cm。', { mode: 'fill' });
    },
    function () { // T11 填乘數／除數（3.45 × □ = 345）
      return H.mkQ(1, 'Uygun sayıyı bulunuz: 0.72 × □ = 720 işleminde □ kaçtır?',
        '1000', ['100', '10', '10000'],
        '0.72 sayısının ondalık noktası 3 basamak sağa kayınca 720 olur; bu nedenle 1000 ile çarpılmıştır.', { mode: 'fill' });
    },
    function () { // T12 買 100 件小文具總價
      var p = H.pick([2.5, 3.8, 4.2, 0.65]);
      var ans = H.money(p * 100);
      return H.mkQ(1, 'Her dosya ' + H.money(p) + ' fiyatla satılmaktadır; okul 100 adet sipariş ederse toplam ne kadar öder?',
        ans, [H.money(p * 10), H.money(p * 1000), H.money(p + 100)],
        p + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 乘以 0.1 / 0.01 等同除以 10 / 100（方向極易搞反！）
      var a = H.pick([36.5, 4.8, 125, 0.7]);
      var ans = H.fmt(a * 0.01, 4);
      return H.mkQ(2, 'Hesaplayınız: ' + a + ' × 0.01 = ?', ans,
        [H.fmt(a * 100, 1), H.fmt(a * 0.1, 3), H.fmt(a * 0.001, 5)],
        'Dikkat: 0.01 (yani 1/100) ile çarpmak sayıyı küçültür, ondalık nokta 2 basamak [SOLA] kayar: ' + ans + ' (çarpma işaretini görüp sağa kaydırmayın!).',
        { mode: 'mc', trap: '0.01 ile çarpınca ondalık noktanın 2 basamak sola kayması' });
    },
    function () { // T14 除以 0.1 / 0.01 等同乘以 10 / 100（反向右移！）
      var a = H.pick([2.45, 0.38, 6.4, 0.09]);
      var ans = H.fmt(a * 100, 2);
      return H.mkQ(2, 'Hesaplayınız: ' + a + ' ÷ 0.01 = ?', ans,
        [H.fmt(a / 100, 4), H.fmt(a * 10, 3), H.fmt(a * 1000, 1)],
        'Dikkat: 0.01\'e bölmek 100 ile çarpmakla aynıdır, ondalık nokta 2 basamak [SAĞA] kayar: ' + ans + '!',
        { mode: 'mc', trap: '0.01\'e bölünce ondalık noktanın 2 basamak sağa kayması' });
    },
    function () { // T15 連續移位：先乘 100 再除以 1000
      var a = H.pick([4.56, 12.8, 0.75]);
      var ans = H.fmt(a / 10, 4);
      return H.mkQ(2, 'verilen ' + a + ' sayısı önce 100 ile çarpılıp sonra 1000\'e bölünürse elde edilen sayı kaç olur?',
        ans, [H.fmt(a * 10, 3), H.fmt(a / 100, 4), String(a)],
        '2 basamak sağa, sonra 3 basamak sola kaydırma = net 1 basamak sola kaydırma, sonuç: ' + ans + '。',
        { mode: 'fill', trap: 'Ardışık ondalık nokta kaydırmada net kayma' });
    },
    function () { // T16 「元」與「角／分」或「米」與「毫米」跨兩級換算（× 1000）
      var m = H.pick([0.05, 0.24, 1.3]);
      var ans = H.fmt(m * 1000, 1);
      return H.mkQ(2, 'verilen ' + m + ' m uzunluğunu [milimetre (mm)] cinsine çeviriniz:', ans + ' milimetre',
        [H.fmt(m * 100, 1) + ' milimetre', H.fmt(m * 10, 2) + ' milimetre', H.fmt(m / 1000, 5) + ' milimetre'],
        '1 m = 100 cm = 1000 mm! ' + m + ' × 1000 = ' + ans + ' mm (sakın sadece 100 ile çarpmayın!).',
        { mode: 'fill', trap: 'Metreyi doğrudan milimetreye çevirirken 1000 ile çarpma' });
    },
    function () { // T17 面積單位換算陷阱（1 m² = 10000 cm²，不是 100 cm²！！）
      var m2 = H.pick([0.35, 1.2, 2.5]);
      var ans = Math.round(m2 * 10000);
      return H.mkQ(2, 'Alanı ' + m2 + ' metrekare (m²) olan yüzeyi santimetrekareye (cm²) çeviriniz:',
        ans + ' cm²', [H.fmt(m2 * 100) + ' cm²', H.fmt(m2 * 1000) + ' cm²', H.fmt(m2 / 100, 4) + ' cm²'],
        'Alan birimlerinde dönüştürme katsayısı 100 × 100 = 10000\'dir! ' + m2 + ' × 10000 = ' + ans + ' cm² (yanlışlıkla 100 ile çarpmayın!).',
        { mode: 'mc', trap: '1 m² = 10000 cm² (100 değildir)' });
    },
    function () { // T18 除以 20 / 500 巧算轉化（÷ 500 = × 2 ÷ 1000）
      var a = H.pick([35, 45, 65, 85]);
      var ans = H.fmt(a / 500, 3);
      return H.mkQ(2, 'Hesaplayınız: ' + a + ' ÷ 500 = ?', ans,
        [H.fmt(a / 50, 2), H.fmt(a / 5000, 4), H.fmt(a * 2 / 100, 2)],
        'Pay ve payda 2 ile çarpılır: (' + a + ' × 2) ÷ 1000 = ' + (a * 2) + ' ÷ 1000 = ' + ans + '。',
        { mode: 'fill', trap: '500\'e bölmeyi 1000\'e bölmeye çevirerek basamak kaydırma' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 小數點移位差倍問題（向右移一位比原數多 10.8，求原數！）
      var orig = H.pick([1.2, 1.5, 2.4, 3.6]);
      var diff = H.rd(orig * 9, 1);
      return H.mkQ(3, 'Bir ondalık sayının ondalık noktası bir basamak sağa kaydırıldığında yeni sayı ilk sayıdan ' + H.fmt(diff) + ' fazla oluyor. İlk sayı kaçtır?',
        H.fmt(orig), [H.fmt(H.rd(diff / 10, 2)), H.fmt(H.rd(orig * 10, 1)), H.fmt(H.rd(diff / 11, 2))],
        'Ondalık nokta 1 basamak sağa kayınca sayı 10 katına çıkar, yani ilk sayıdan (10 − 1) = 9 kat daha fazla olur! İlk sayı = ' + H.fmt(diff) + ' ÷ 9 = ' + H.fmt(orig) + '。',
        { mode: 'word', trap: 'Ondalık nokta 1 basamak sağa kaydırma fark-kat problemi (÷ 9)' });
    },
    function () { // T20 小數點向左移一位與原數之和求原數（÷ 11！）
      var orig = H.pick([12, 23, 35, 46]);
      var sum = H.rd(orig * 1.1, 1);
      return H.mkQ(3, 'Bir sayının ondalık noktası bir basamak sola kaydırıldığında yeni sayı ile ilk sayının toplamı ' + H.fmt(sum) + ' fazla oluyor. İlk sayı kaçtır?',
        String(orig), [H.fmt(orig / 10, 1), H.fmt(H.rd(sum / 10, 2)), String(orig + 1)],
        'Yeni sayı 1 kat, ilk sayı 10 kat olsun; toplam 11 kat eder! Yeni sayı = ' + H.fmt(sum) + ' ÷ 11 = ' + H.fmt(orig / 10, 1) + ', ilk sayı = ' + orig + '。',
        { mode: 'word', trap: 'Ondalık nokta 1 basamak sola kaydırma toplam-kat problemi (÷ 11)' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['tr'];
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
      return H.mkQ(1, 'Hesaplayınız: ' + H.fmt(a / 10, 1) + ' × ' + k + ' =',
        H.fmt(v, 1), [H.fmt(v * 10, 0), H.fmt(v / 10, 2), H.fmt(H.rd(v + k * 0.1, 1), 1)],
        'Önce tam sayılarla hesaplayın: ' + a + ' × ' + k + ' = ' + (a * k) + ', çarpımda 1 ondalık basamak vardır, sonuç ' + H.fmt(v, 1) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數 × 整數
      var a = H.ri(105, 395);
      if (a % 5 === 0) a += 2;
      var k = H.ri(3, 7);
      var v = H.rd((a / 100) * k, 2);
      return H.mkQ(1, 'Hesaplayınız: ' + (a / 100).toFixed(2) + ' × ' + k + ' =',
        H.fmt(v, 2), [H.fmt(v * 10, 1), H.fmt(v / 10, 3), H.fmt(H.rd(v + 0.1, 2), 2)],
        'Önce hesaplayalım: ' + a + ' × ' + k + ' = ' + (a * k) + ', ardından sağdan 2 ondalık basamak ayrılır, sonuç ' + H.fmt(v, 2) + '。', { mode: 'fill' });
    },
    function () { // T03 一位小數 × 一位小數
      var a = H.ri(11, 49), b = H.ri(12, 39);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      if ((a * b) % 10 === 0) b += 1;
      var v = H.rd((a / 10) * (b / 10), 2);
      return H.mkQ(1, 'Hesaplayınız: ' + H.fmt(a / 10, 1) + ' × ' + H.fmt(b / 10, 1) + ' =',
        H.fmt(v, 2), [H.fmt(v * 10, 1), H.fmt(v / 10, 3), H.fmt(H.rd(v + 0.2, 2), 2)],
        'İki çarpanda da 1\'er ondalık basamak olduğu için çarpımda toplam 1 + 1 = 2 ondalık basamak olur: ' + a + ' × ' + b + ' = ' + (a * b) + ' → ' + H.fmt(v, 2) + '。', { mode: 'fill' });
    },
    function () { // T04 判斷積的小數位數（末尾無 0）
      var a = H.pick([1.23, 2.47, 3.19, 4.37]), b = H.pick([0.3, 1.7, 2.9]);
      return H.mkQ(1, 'Kesin sonucu hesaplamadan, « ' + a + ' × ' + b + ' » çarpımının sonucunda kaç ondalık basamak olmalıdır?',
        '3 ondalık basamak', ['2 ondalık basamak', '4 ondalık basamak', '1 ondalık basamak'],
        a + ' sayısının 2 ondalık basamağı, ' + b + ' sayısının 1 ondalık basamağı vardır; son rakamların çarpımı 0 olmadığı için çarpımın 2 + 1 = 3 ondalık basamağı olur.', { mode: 'mc' });
    },
    function () { // T05 已知整數積反推小數積
      var a = H.pick([23, 34, 46, 57]), b = H.pick([17, 19, 28, 39]);
      var prod = a * b;
      var ans = H.rd((a / 10) * (b / 100), 3);
      return H.mkQ(1, 'Bilinen: ' + a + ' × ' + b + ' = ' + prod + ', alt alta çarpma yapmadan doğrudan ' + H.fmt(a / 10, 1) + ' × ' + (b / 100).toFixed(2) + ' işleminin sonucunu yazınız:',
        H.fmt(ans, 3), [H.fmt(ans * 10, 2), H.fmt(ans * 100, 1), H.fmt(ans / 10, 4)],
        'İki çarpanda toplam 1 + 2 = 3 ondalık basamak vardır; ' + prod + ' sayısının ondalık noktası 3 basamak sola kaydırılırsa elde edilen sonuç: ' + H.fmt(ans, 3) + '。', { mode: 'fill' });
    },
    function () { // T06 購物總價（單價小數 × 數量）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var price = H.pick([4.5, 6.8, 8.4, 12.6, 15.5]);
      var qty = H.ri(3, 7);
      var tot = H.rd(price * qty, 1);
      return H.mkQ(1, name + ' Kırtasiyeden ' + qty + ' adet ' + item + ' aldı; tanesi ' + price.toFixed(1) + ' dolardır. Toplamda kaç dolar ödenmelidir?',
        H.money(tot), [H.money(tot * 10), H.money(H.rd(tot - price, 1)), H.money(H.rd(tot + price, 1))],
        price.toFixed(1) + ' × ' + qty + ' = ' + H.fmt(tot, 1) + ' TL.', { mode: 'fill' });
    },
    function () { // T07 純小數相乘（前位補 0）
      var a = H.pick([2, 3, 4, 6, 7]), b = H.pick([3, 4, 7, 8]);
      if ((a * b) % 10 === 0) b = 7;
      var v = H.rd((a / 10) * (b / 100), 3);
      return H.mkQ(1, 'Hesaplayınız: 0. ' + a + ' × 0.0' + b + ' =',
        H.fmt(v, 3), [H.fmt(v * 10, 2), H.fmt(v * 100, 1), H.fmt(v / 10, 4)],
        a + ' × ' + b + ' = ' + (a * b) + ', çarpımın 1 + 2 = 3 ondalık basamağı olmalıdır; basamak sayısı yetmediğinde başına 0 eklenir ve sonuç: ' + H.fmt(v, 3) + '。', { mode: 'fill' });
    },
    function () { // T08 長方形面積（小數邊長）
      var L = H.pick([3.5, 4.2, 5.4, 6.5]), W = H.pick([2.4, 1.8, 3.2, 2.6]);
      var area = H.rd(L * W, 2);
      return H.mkQ(1, 'Dikdörtgen şeklindeki bir kartonun uzunluğu ' + L + ' cm, genişliği ' + W + ' cm\'dir. Bu kartonun alanı kaç cm²\'dir?',
        H.fmt(area, 2) + ' cm²', [H.fmt(H.rd((L + W) * 2, 1), 1) + ' cm²', H.fmt(H.rd(area * 10, 1), 1) + ' cm²', H.fmt(H.rd(area / 2, 2), 2) + ' cm²'],
        'Dikdörtgenin alanı = Uzun kenar × Kısa kenar = ' + L + ' × ' + W + ' = ' + H.fmt(area, 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 積與原數的大小比較（乘以小於 1 或大於 1）
      var a = H.pick([3.8, 5.6, 7.4, 9.2]), b = H.pick([0.65, 0.82, 0.49]);
      return H.mkQ(1, 'İşlem yapmadan, aşağıdaki işlemlerden hangisinin çarpımının "şu sayıdan küçük: ' + a + '"?',
        a + ' × ' + b, [a + ' × 1.05', a + ' × 1.2', a + ' × 1'],
        'Pozitif bir sayı 1\'den küçük bir ondalık kesirle (' + b + ') çarpıldığında, çarpım başlangıçtaki sayıdan küçük olur.', { mode: 'mc' });
    },
    function () { // T10 積取近似值至十分位
      var a = H.pick([2.34, 3.17, 4.28, 1.86]), b = H.pick([1.4, 2.3, 1.7]);
      var exact = H.rd(a * b, 3);
      var ans = H.rd(exact, 1);
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' × ' + b + ', sonucu "onda birler basamağına" yuvarlayınız:',
        ans.toFixed(1), [H.rd(exact, 2).toFixed(2), H.rd(ans + 0.1, 1).toFixed(1), H.rd(ans - 0.1, 1).toFixed(1)],
        'Kesin çarpım ' + exact + ', yüzde birler basamağına bakılarak onda birler basamağına yuvarlandığında sonuç: ' + ans.toFixed(1) + '。', { mode: 'fill' });
    },
    function () { // T11 估算小數乘法
      var a = H.pick([4.92, 6.08, 7.95, 8.12]), b = H.pick([3.04, 4.96, 5.02]);
      var est = Math.round(a) * Math.round(b);
      return H.mkQ(1, 'Aşağıdaki sayılardan hangisi "' + a + ' × ' + b + '" işleminin tahmini sonucuna en yakındır?',
        String(est), [String(est + 10), String(Math.max(1, est - 10)), String(est * 10)],
        'verilen ' + a + ' ≈ ' + Math.round(a) + ', ' + b + ' ≈ ' + Math.round(b) + ', tahmini çarpım yaklaşık ' + Math.round(a) + ' × ' + Math.round(b) + ' = ' + est + '。', { mode: 'mc' });
    },
    function () { // T12 簡便計算（0.25 × 4 / 0.125 × 8）
      var pack = H.pick([
        ['0.25 × ' + H.pick([3.7, 5.3, 7.9]) + ' × 4', 1],
        ['0.125 × ' + H.pick([4.6, 6.2, 8.4]) + ' × 8', 1]
      ]);
      var mid = parseFloat(pack[0].split('×')[1].trim());
      return H.mkQ(1, 'Çarpmanın değişme özelliğini kullanarak kolay yoldan hesaplayınız: ' + pack[0] + ' =',
        H.fmt(mid, 1), [H.fmt(mid * 10, 0), H.fmt(H.rd(mid / 2, 2), 2), H.fmt(H.rd(mid * 2, 1), 1)],
        'Önce tam sayıya tamamlayınız (0.25 × 4 = 1 veya 0.125 × 8 = 1), ardından şu sayı ile çarpınız: ' + mid + ', böylece sonuç: ' + H.fmt(mid, 1) + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 末尾出現 0 化簡後的實際小數位數
      var pack = H.pick([
        [1.25, 0.4, '0.5', '1 ondalık basamak'],
        [2.5, 0.4, '1', '0 ondalık basamak (tam sayı)'],
        [0.16, 0.25, '0.04', '2 ondalık basamak']
      ]);
      return H.mkQ(2, 'Hesaplayınız: "' + pack[0] + ' × ' + pack[1] + '", sondaki gereksiz 0\'lar silindikten sonra en sade sonuç nedir?',
        pack[2], [pack[2] + '00', H.fmt(parseFloat(pack[2]) * 10, 2), H.fmt(parseFloat(pack[2]) / 10, 3)],
        pack[0] + ' × ' + pack[1] + ' sonunda 0 oluşur, sondaki gereksiz 0\'lar silinince sonuç: ' + pack[2] + '(' + pack[3] + ')。', { mode: 'fill', trap: 'Sondaki sıfırları silme ve ondalık basamak sayısı' });
    },
    function () { // T14 [陷阱] 付款找回（含混合購物）
      var name = H.pick(H.NAMES), s = H.pick(H.ITEMS_SNACK);
      var p = H.pick([6.8, 7.5, 8.6, 9.4]);
      var q = H.ri(3, 5);
      var paid = 50;
      var change = H.rd(paid - p * q, 1);
      return H.mkQ(2, name + ' Kırtasiyeden ' + q + ' paket ' + s + ', her paketi ' + p.toFixed(1) + ' TL\'den satılıyor. 50 TL\'lik bir banknot ödediğine göre kaç TL para üstü almalıdır?',
        H.money(change), [H.money(H.rd(p * q, 1)), H.money(H.rd(change + 1, 1)), H.money(H.rd(change - 1, 1))],
        'Toplam tutar = ' + p.toFixed(1) + ' × ' + q + ' = ' + H.fmt(p * q, 1) + ' TL; para üstü = 50 - ' + H.fmt(p * q, 1) + ' = ' + H.fmt(change, 1) + ' TL (doğrudan toplam tutarı yazmayınız).',
        { mode: 'fill', trap: 'Para üstünü bulmak için toplam tutarı çıkarmayı unutma' });
    },
    function () { // T15 [陷阱] 隱藏數量「半打 / 一打」× 小數單價
      var adult = H.pick(H.ADULTS), snack = H.pick(['tart', 'ekmek', 'meyve suyu', 'elma']);
      var unitP = H.pick([4.5, 5.5, 6.5, 7.5]);
      var isDozen = H.ri(0, 1) === 1;
      var cnt = isDozen ? 12 : 6;
      var lbl = isDozen ? 'bir düzine' : 'yarım düzine';
      var ans = H.rd(unitP * cnt, 1);
      return H.mkQ(2, adult + ' mağazadan "' + lbl + '"' + snack + ', tanesi ' + unitP.toFixed(1) + ' dolardır. Toplamda kaç dolar ödenmelidir?',
        H.money(ans), [H.money(H.rd(unitP * (isDozen ? 6 : 12), 1)), H.money(H.rd(unitP * 10, 1)), H.money(H.rd(ans + unitP, 1))],
        lbl + ' Yani ' + cnt + ' adet, ödenecek tutar: ' + unitP.toFixed(1) + ' × ' + cnt + ' = ' + H.fmt(ans, 1) + ' TL.',
        { mode: 'fill', trap: 'Gizli miktar (düzine / yarım düzine)' });
    },
    function () { // T16 [陷阱] 單位換算混用（米/厘米 或 升/毫升）
      var lenM = H.pick([1.25, 1.45, 2.35, 1.85]);
      var n = H.ri(3, 6);
      var cmAns = Math.round(lenM * n * 100);
      return H.mkQ(2, 'Bir kurdelenin uzunluğu ' + lenM + ' m\'dir. 1 fiyonk yapmak için bir kurdele gerektiğine göre, ' + n + ' fiyonk için toplam kaç "cm" kurdele gerekir?',
        cmAns + ' santimetre', [H.fmt(H.rd(lenM * n, 2), 2) + ' santimetre', (cmAns / 10) + ' santimetre', (cmAns * 10) + ' santimetre'],
        'Önce toplam uzunluğu bulunuz: ' + lenM + ' × ' + n + ' = ' + H.fmt(H.rd(lenM * n, 2), 2) + ' metre = ' + cmAns + ' cm (sorunun cm cinsinden sorduğuna dikkat ediniz!).',
        { mode: 'fill', trap: 'Metre (m) ve santimetre (cm) birim dönüştürme' });
    },
    function () { // T17 [陷阱] 小數乘法分配律逆用（a×c + b×c）
      var c = H.pick([3.6, 4.8, 6.4, 7.5]);
      var a = H.pick([2.7, 3.4, 4.3, 6.2]);
      var b = H.rd(10 - a, 1);
      var ans = H.rd(c * 10, 1);
      return H.mkQ(2, 'Pratik hesap: ' + c + ' × ' + a + ' + ' + c + ' × ' + b + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(c * 20, 1), 1), H.fmt(c, 1), H.fmt(H.rd(ans + c, 1), 1)],
        'Ortak çarpan parantezine alın: ' + c + '：' + c + ' × (' + a + ' + ' + b + ') = ' + c + ' × 10 = ' + H.fmt(ans, 1) + '。',
        { mode: 'fill', trap: 'Çarpmanın dağılma özelliği ile tam sayıya tamamlama' });
    },
    function () { // T18 [陷阱] 價格含多餘資訊干擾
      var name = H.pick(H.NAMES);
      var pApple = H.pick([4.8, 5.4, 6.2]), pChoc = H.pick([12.5, 15.8]);
      var kg = H.pick([1.5, 2.5]);
      var ans = H.rd(pApple * kg, 2);
      return H.mkQ(2, 'Manavda elmanın kilogramı ' + pApple.toFixed(1) + ' TL\'ye, yanındaki büfede ise çikolatanın kutusu ' + pChoc.toFixed(1) + ' TL. ' + name + ' sadece ' + kg + ' kg elma aldığına göre kaç TL ödemelidir?',
        H.money(ans), [H.money(H.rd(ans + pChoc, 2)), H.money(H.rd(pChoc * kg, 2)), H.money(H.rd(pApple + kg, 2))],
        'Çikolata fiyatı gereksiz bilgidir, elmaların toplam tutarı = ' + pApple.toFixed(1) + ' × ' + kg + ' = ' + H.fmt(ans, 2) + ' TL.',
        { mode: 'fill', trap: 'Gereksiz bilgi çeldiricisi' });
    },
    function () { // T19 [高階] 分段收費 / 套餐與散買比較（列式應用題）
      var name = H.pick(H.NAMES);
      var p1 = H.pick([14.5, 16.5, 18.5]), p2 = H.pick([8.4, 9.6, 10.8]);
      var n1 = 2, n2 = 3;
      var tot = H.rd(p1 * n1 + p2 * n2, 1);
      var paid = 100;
      var change = H.rd(paid - tot, 1);
      return H.mkQ(3, '(İşlemli problem) ' + name + ' kitapçıdan ' + n1 + ' hikâye kitabı (tanesi ' + p1.toFixed(1) + ' TL) ve ' + n2 + ' alıştırma defteri (tanesi ' + p2.toFixed(1) + ' TL) aldı. 100 TL öderse kaç TL para üstü alır? (İşlemi parantez kullanarak yazınız)',
        H.money(change), [H.money(tot), H.money(H.rd(change + p2, 1)), H.money(H.rd(change - p2, 1))],
        'İşlem: 100 - (' + p1.toFixed(1) + ' × ' + n1 + ' + ' + p2.toFixed(1) + ' × ' + n2 + ') = 100 − (' + H.fmt(p1 * n1, 1) + ' + ' + H.fmt(p2 * n2, 1) + ') = 100 − ' + H.fmt(tot, 1) + ' = ' + H.fmt(change, 1) + ' TL.',
        { mode: 'word', trap: 'Ondalık çarpma ve parantezli para üstü işlemi' });
    },
    function () { // T20 [高階] 的士／停車分段收費小數應用題
      var base = 29, extraRate = 1.9;
      var totalKm = H.pick([5, 6, 7]);
      var extraKm = totalKm - 2;
      var extraHalf = extraKm * 5; // 每 0.2 km 一跳
      var fare = H.rd(base + extraHalf * extraRate, 1);
      return H.mkQ(3, '(İşlemli problem) Bir takside ilk 2 km ücreti 29 TL, sonraki her 0.2 km için (0.2 km\'den az mesafeler de 0.2 km sayılır) ek 1.9 TL ücret alınmaktadır. Kemal Bey tam olarak ' + totalKm + ' km yol gittiğine göre toplam kaç TL taksi ücreti ödemelidir?',
        H.money(fare), [H.money(H.rd(base + extraKm * extraRate, 1)), H.money(H.rd(base + totalKm * 5 * extraRate, 1)), H.money(H.rd(fare + 1.9, 1))],
        'Aşan mesafe = ' + totalKm + ' − 2 = ' + extraKm + ' km, toplam ' + extraKm + ' ÷ 0.2 = ' + extraHalf + ' ücret dilimi vardır; taksi ücreti = 29 + ' + extraHalf + ' × 1.9 = 29 + ' + H.fmt(extraHalf * extraRate, 1) + ' = ' + H.fmt(fare, 1) + ' TL.',
        { mode: 'word', trap: 'Kademeli ücretlendirmede ilk mesafeyi çıkarmayı unutma' });
    }
  ];

  // =========================================================================
  // 08. MATH-P5-08-ALGEXPR：代數符號與代數式（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-08-ALGEXPR'] = [
    function () { // T01 省略乘號標準寫法
      var k = H.ri(3, 9), v = H.pick(['a', 'b', 'm', 'x', 'y']);
      return H.mkQ(1, 'En sade cebirsel ifade ile gösteriniz: "' + v + ' × ' + k + '": ',
        k + v, [v + k, k + '+' + v, v + '×' + k],
        'Cebirsel ifadelerde sayı harften önce yazılır ve "×" çarpma işareti gizlenir; şöyle yazılır: ' + k + v + '。', { mode: 'mc' });
    },
    function () { // T02 除以整數改寫成分數形式
      var k = H.ri(3, 8), v = H.pick(['a', 'n', 'p', 'x']);
      return H.mkQ(1, 'Cebirsel ifade ile gösteriniz: " ' + v + ' şeker ' + k + ' öğrenciye eşit paylaştırılırsa her öğrenciye kaç tane düşer":',
        v + '/' + k, [k + '/' + v, k + v, v + '−' + k],
        'Cebirsel ifadelerde bölme işlemi genellikle kesir biçiminde yazılır: ' + v + ' ÷ ' + k + ' = ' + v + '/' + k + '。', { mode: 'mc' });
    },
    function () { // T03 加法代數式（比某數多）
      var p = H.pickTwo(H.NAMES), d = H.ri(4, 15), v = H.pick(['x', 'y', 'a']);
      return H.mkQ(1, p[0] + ' Toplam ' + v + ' TL\'si, ' + p[1] + ', ' + p[0] + ' fazla ' + d + ' TL. ' + p[1] + ' kaç TL\'si vardır?',
        v + ' + ' + d, [v + ' − ' + d, d + v, d + ' − ' + v],
        'değer: ' + v + ' değerinden şu kadar fazla: ' + d + ', cebirsel ifadesi: ' + v + ' + ' + d + '。', { mode: 'mc' });
    },
    function () { // T04 減法代數式（原有減去用去）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_SNACK);
      var tot = H.ri(20, 50), v = H.pick(['m', 'k', 'n']);
      return H.mkQ(1, name + ' başlangıçta ' + tot + ' adet ' + item + ', bunun ' + v + ' tanesini yedikten sonra geriye kaç tane kalır?',
        tot + ' − ' + v, [v + ' − ' + tot, tot + ' + ' + v, tot + v],
        'Kalan miktar = Başlangıçtaki - Yenilen = ' + tot + ' − ' + v + ' (kesinlikle tersini yazmayınız: ' + v + ' − ' + tot + ')。', { mode: 'mc' });
    },
    function () { // T05 乘法代數式（單價 × 數量）
      var item = H.pick(H.ITEMS_STATIONERY), p = H.ri(6, 18), v = H.pick(['n', 'p', 'x']);
      return H.mkQ(1, 'Tanesi ' + item + ' tanesi ' + p + ' TL olan üründen ' + v + ' adet alınırsa toplam kaç TL ödenir?',
        p + v, [p + ' + ' + v, v + '/' + p, p + ' − ' + v],
        'Toplam tutar = Birim fiyat × Miktar = ' + p + ' × ' + v + ' = ' + p + v + ' TL.', { mode: 'mc' });
    },
    function () { // T06 兩步代數式（乘加）
      var k = H.ri(2, 6), b = H.ri(3, 12), v = H.pick(['a', 'x', 'y']);
      return H.mkQ(1, '"' + v + ' sayısının ' + k + ' katı artı ' + b + '" hangi cebirsel ifade ile yazılabilir?',
        k + v + ' + ' + b, [k + '(' + v + ' + ' + b + ')', b + v + ' + ' + k, v + ' + ' + (k + b)],
        'Önce çarpma, sonra toplama: ' + v + ' × ' + k + ' + ' + b + ' = ' + k + v + ' + ' + b + '。', { mode: 'mc' });
    },
    function () { // T07 代入求值（一步乘法）
      var k = H.ri(4, 9), x = H.ri(5, 14);
      var ans = k * x;
      return H.mkQ(1, 'Eğer a = ' + x + ' ise, şu cebirsel ifadenin değerini bulunuz: ' + k + ' a\'nın değeri:',
        String(ans), [String(k + x), String(k * 10 + x), String(ans + k)],
        k + ' a ifadesi şu anlama gelir: ' + k + ' × a = ' + k + ' × ' + x + ' = ' + ans + ' (rakamları yan yana yazıp iki basamaklı sayı yapmak değildir!).', { mode: 'fill' });
    },
    function () { // T08 代入求值（乘減）
      var k = H.ri(3, 7), x = H.ri(4, 10), b = H.ri(2, 9);
      var ans = k * x - b;
      return H.mkQ(1, 'Eğer y = ' + x + ' ise, şu ifadenin değerini bulunuz: ' + k + 'y − ' + b + ' ifadesinin değeri:',
        String(ans), [String(k * x + b), String(k * (x - b)), String(ans + 2)],
        'Yerine koyunuz: y = ' + x + '：' + k + ' × ' + x + ' − ' + b + ' = ' + (k * x) + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 代入求值（分數除法形式）
      var d = H.ri(3, 6), q = H.ri(4, 12), b = H.ri(3, 9);
      var x = d * q;
      var ans = q + b;
      return H.mkQ(1, 'Eğer m = ' + x + ' ise, m/' + d + ' + ' + b + ' ifadesinin değeri:',
        String(ans), [String(Math.round((x + b) / d)), String(x * d + b), String(ans + 1)],
        'Önce bölme işlemini yapınız: ' + x + ' ÷ ' + d + ' + ' + b + ' = ' + q + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 化簡同類項（加法）
      var a = H.ri(2, 7), b = H.ri(2, 6), v = H.pick(['x', 'a', 'n']);
      return H.mkQ(1, 'Cebirsel ifadeyi sadeleştiriniz: ' + a + v + ' + ' + b + v + ' =',
        (a + b) + v, [(a * b) + v, (a + b) + v + '²', a + b + ' + ' + v],
        a + ' tane ' + v + ' artı ' + b + ' tane ' + v + ' şuna eşittir: ' + (a + b) + ' tane ' + v + ', yani ' + (a + b) + v + '。', { mode: 'mc' });
    },
    function () { // T11 化簡含 1 個未知數（a ＋ 3a）
      var b = H.ri(2, 7), v = H.pick(['a', 'k', 'y']);
      return H.mkQ(1, 'Cebirsel ifadeyi sadeleştiriniz: ' + v + ' + ' + b + v + ' =',
        (b + 1) + v, [b + v, (b + 1) + v + '²', b + ' + ' + v],
        'Tek başına duran ' + v + ' aslında 1 ' + v + ', bu nedenle 1 ' + v + ' + ' + b + v + ' = ' + (b + 1) + v + '。', { mode: 'mc' });
    },
    function () { // T12 正方形周界代數式
      var v = H.pick(['a', 's', 'k']);
      return H.mkQ(1, 'Bir karenin bir kenar uzunluğu ' + v + ' santimetredir; çevresi kaç santimetredir?',
        '4' + v, [v + ' + 4', '2' + v, v + '²'],
        'Karenin 4 eşit kenarı vardır, çevre = ' + v + ' × 4 = 4' + v + ' santimetredir.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 括號列式（先加減後乘除）
      var name = H.pick(H.NAMES), d = H.ri(4, 9), n = H.ri(3, 5), v = H.pick(['p', 'x']);
      return H.mkQ(2, name + ' başlangıçta ' + v + ' tane şeker vardı, üzerine ' + d + ' tane daha alındıktan sonra tüm şekerler eşit olarak ' + n + ' gruba bölünürse her grupta kaç şeker olur?',
        '(' + v + ' + ' + d + ') ÷ ' + n, [v + ' + ' + d + ' ÷ ' + n, v + ' ÷ ' + n + ' + ' + d, n + '(' + v + ' + ' + d + ')'],
        'Önce toplamalı, parantez içine almalı ve ardından şu sayıya bölmelisiniz: ' + n + '：(' + v + ' + ' + d + ') ÷ ' + n + '。', { mode: 'mc', trap: 'Parantez yazmayı unutarak işlem sırasını yanlış yapma' });
    },
    function () { // T14 [陷阱] 找回款項的代數式（100 － 3a）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var cnt = H.ri(3, 6), paid = H.pick([50, 100]), v = H.pick(['c', 'p', 'x']);
      return H.mkQ(2, name + ' Kırtasiyeden ' + cnt + ' adet ' + item + ' aldı; tanesi ' + v + ' TL, ödenen ' + paid + ' TL\'den aldı; kaç TL para üstü almalıdır?',
        paid + ' − ' + cnt + v, [cnt + v + ' − ' + paid, paid + ' − ' + v + ' × ' + cnt + ' + 1', '(' + paid + ' − ' + v + ') × ' + cnt],
        'Toplam harcama ' + cnt + v + ' TL\'dir; para üstü = Ödenen tutar - Toplam harcama = ' + paid + ' − ' + cnt + v + ' TL.',
        { mode: 'mc', trap: 'Para üstü çıkarma sırasını ters yazma' });
    },
    function () { // T15 [陷阱] 三個連續整數之和（設中間數為 n）
      var v = H.pick(['n', 'm', 'k']);
      return H.mkQ(2, 'Ardışık üç tam sayıdan "ortadaki" sayı ' + v + ' olduğuna göre, bu üç ardışık tam sayının toplamı kaçtır?',
        '3' + v, ['3' + v + ' + 3', '3' + v + ' − 3', v + ' + 3'],
        'Üç sayı sırasıyla (' + v + ' − 1), ' + v + ', (' + v + ' + 1) şeklindedir; toplandığında -1 ve +1 birbirini götürür, toplam = 3 ' + v + '。',
        { mode: 'mc', trap: 'Ardışık sayılarda ortadaki sayıyı kullanarak sadeleştirme' });
    },
    function () { // T16 [陷阱] 年齡差不變（N 年後歲數）
      var p = H.pickTwo(H.NAMES), diff = H.ri(3, 8), yrs = H.ri(4, 10), v = H.pick(['a', 'x']);
      return H.mkQ(2, p[0] + ' bu yıl ' + v + ' yaşında, ' + p[1] + ', ' + p[0] + ' yaşından büyük olduğu yıl sayısı: ' + diff + ' yaş. ' + yrs + ' yıl sonra ' + p[1] + ' kaç yaşında olur?',
        v + ' + ' + (diff + yrs), [v + ' + ' + diff, v + ' + ' + yrs, v + ' + ' + (diff * yrs)],
        p[1] + ' bu yıl (' + v + ' + ' + diff + ') yaşındadır, ' + yrs + ' yıl sonra buna eklenir: ' + yrs + ', sonuç ' + v + ' + ' + (diff + yrs) + ' yaş.',
        { mode: 'mc', trap: 'Çift zaman ve yaş farkı birleştirme' });
    },
    function () { // T17 [陷阱] 長方形周界（已知長與闊用代數式表示）
      var w = H.ri(4, 9), v = H.pick(['L', 'a', 'x']);
      return H.mkQ(2, 'Bir dikdörtgenin uzunluğu ' + v + ' cm, genişliği ' + w + ' cm\'dir. Çevresi kaç cm\'dir?',
        '2' + v + ' + ' + (2 * w), ['2' + v + ' + ' + w, v + ' + ' + w, w + v],
        'Dikdörtgenin çevresi = (' + v + ' + ' + w + ') × 2 = 2' + v + ' + ' + (2 * w) + ' cm (uzunluğu 2 ile çarpıp genişliği 2 ile çarpmayı kesinlikle unutmayınız!).',
        { mode: 'mc', trap: 'Dikdörtgen çevresinde genişliği 2 ile çarpmayı unutma' });
    },
    function () { // T18 [陷阱] 雙變數代入求值（含括號）
      var x = H.ri(5, 11), y = H.ri(2, 4), k = H.ri(2, 4);
      var ans = k * (x - y);
      return H.mkQ(2, 'Eğer a = ' + x + ', b = ' + y + ' ise, şu ifadenin değerini bulunuz: ' + k + ' (a - b) ifadesinin değeri:',
        String(ans), [String(k * x - y), String(k * (x + y)), String(x - k * y)],
        'Önce parantez içini hesaplayınız: a - b = ' + x + ' − ' + y + ' = ' + (x - y) + ', ardından çarpı ' + k + ' , sonuç ' + ans + '。',
        { mode: 'fill', trap: 'Parantezi açarken ikinci terimi çarpmayı unutma' });
    },
    function () { // T19 [高階] 逆向比較代數式（甲是乙的 k 倍多 b）
      var k = H.ri(2, 4), b = H.ri(5, 12), x = H.ri(8, 15);
      var tot = x + (k * x + b);
      return H.mkQ(3, '(İşlemli problem) Bir kutuda y tane mavi boncuk vardır. Kırmızı boncukların sayısı, mavi boncukların ' + k + ' katından ' + b + ' tane fazladır. (1) Kutudaki toplam boncuk sayısını en sade cebirsel ifade olarak yazınız; (2) y = ' + x + ' iken toplam kaç boncuk olur? ((2). sorunun sayısal değerini yazınız)',
        tot + ' tane', [(k * x + b) + ' tane', ((k + 1) * x - b) + ' tane', (k * (x + b) + x) + ' tane'],
        '(1) Toplam y + (' + k + 'y + ' + b + ') = ' + (k + 1) + 'y + ' + b + ' tane; (2) y = ' + x + '：' + (k + 1) + ' × ' + x + ' + ' + b + ' = ' + tot + ' tanedir.',
        { mode: 'word', trap: 'Benzer terimleri toplarken mavi boncukları eklemeyi unutma' });
    },
    function () { // T20 [高階] 規律圖形火柴棒通項代入
      var n = H.ri(10, 20);
      var ans = 3 * n + 1;
      return H.mkQ(3, '(İşlemli problem) Kibrit çöpleriyle yan yana birleşik kareler yapılıyor: 1 kare için 4 çöp, 2 kare için 7 çöp, 3 kare için 10 çöp kullanılıyor; bu kurala göre n kare yapmak için (3n + 1) kibrit çöpü gerekir. Şimdi ' + n + ' adet birleşik kare yapmak için toplam kaç kibrit çöpü gerekir?',
        ans + ' kalem', [(4 * n) + ' kalem', (3 * n) + ' kalem', (3 * n + 4) + ' kalem'],
        'Yerine koyunuz: n = ' + n + '：3 × ' + n + ' + 1 = ' + (3 * n) + ' + 1 = ' + ans + ' çöp (komşu kareler 1 kenarı ortak kullandığından doğrudan 4n kullanılamaz).',
        { mode: 'word', trap: 'Şekil örüntüsünü yanlışlıkla 4n olarak hesaplama' });
    }
  ];

  // =========================================================================
  // 09. MATH-P5-09-EQUATION1：簡易方程（一）（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-09-EQUATION1'] = [
    function () { // T01 一步加法方程（天平圖）
      var a = H.ri(7, 25), x = H.ri(9, 32), rhs = x + a;
      return H.mkQ(1, 'Dengedeki terazi görseline bakarak denklemi çözünüz: x + ' + a + ' = ' + rhs,
        'x = ' + x, ['x = ' + (rhs + a), 'x = ' + (x + 2), 'x = ' + Math.max(1, x - 2)],
        'Terazinin her iki kefesinden aynı anda çıkarınız: ' + a + ': x = ' + rhs + ' − ' + a + ' = ' + x + '。',
        { mode: 'fill', svg: H.SVG5.balance('x + ' + a, String(rhs)) });
    },
    function () { // T02 一步減法方程（x － a ＝ b）
      var a = H.ri(8, 24), b = H.ri(15, 45), x = a + b;
      return H.mkQ(1, 'Denklemi çözünüz: y - ' + a + ' = ' + b,
        'y = ' + x, ['y = ' + Math.abs(b - a), 'y = ' + (x + 1), 'y = ' + (x - 2)],
        'Denklemin her iki tarafına ekle: ' + a + ': y = ' + b + ' + ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T03 一步乘法方程（天平圖）
      var k = H.ri(3, 9), x = H.ri(6, 18), rhs = k * x;
      return H.mkQ(1, 'Dengedeki terazi şekline bakarak denklemi çöz: ' + k + 'a = ' + rhs,
        'a = ' + x, ['a = ' + (rhs - k), 'a = ' + (rhs + k), 'a = ' + (x + 1)],
        'Terazinin her iki tarafını böl: ' + k + ': a = ' + rhs + ' ÷ ' + k + ' = ' + x + '。',
        { mode: 'fill', svg: H.SVG5.balance(k + 'a', String(rhs)) });
    },
    function () { // T04 一步除法方程（m / k ＝ q）
      var k = H.ri(3, 8), q = H.ri(7, 16), x = k * q;
      return H.mkQ(1, 'Denklemi çöz: m ÷ ' + k + ' = ' + q,
        'm = ' + x, ['m = ' + (q + k), 'm = ' + Math.max(1, q - k), 'm = ' + (x + k)],
        'Denklemin her iki tarafını çarp: ' + k + ': m = ' + q + ' × ' + k + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T05 辨別哪一個才是方程
      var a = H.ri(3, 9), b = H.ri(12, 30);
      return H.mkQ(1, 'Aşağıdakilerden hangisi bir «denklem»dir?',
        a + 'x = ' + b, [a + 'x + ' + b, a + ' + ' + b + ' = ' + (a + b), 'x + ' + a + ' ＞ ' + b],
        'Bir denklemde hem «bilinmeyen» hem de «eşittir işareti (=)» bulunmalıdır; yalnızca ' + a + 'x = ' + b + ' uygundur.', { mode: 'mc' });
    },
    function () { // T06 檢驗方程的解
      var k = H.ri(4, 8), x = H.ri(5, 12), rhs = k * x;
      return H.mkQ(1, 'Aşağıdaki sayılardan hangisi « ' + k + 'n = ' + rhs + ' » denkleminin çözümüdür?',
        'n = ' + x, ['n = ' + (x + 1), 'n = ' + (x - 1), 'n = ' + (rhs - k)],
        'Yerine koyarak kontrol edelim: Sol taraf = ' + k + ' × ' + x + ' = ' + rhs + ' = Sağ taraf, dolayısıyla n = ' + x + '。', { mode: 'mc' });
    },
    function () { // T07 加數在前的加法方程（a ＋ x ＝ b）
      var a = H.ri(14, 38), x = H.ri(11, 29), rhs = a + x;
      return H.mkQ(1, 'Denklemi çöz: ' + a + ' + p = ' + rhs,
        'p = ' + x, ['p = ' + (a + rhs), 'p = ' + (x + 2), 'p = ' + Math.max(1, x - 3)],
        'Her iki taraftan çıkar: ' + a + ': p = ' + rhs + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T08 小數一步加法方程
      var a = H.pick([2.4, 3.5, 4.8, 5.6]), x = H.pick([3.2, 4.5, 6.1, 7.4]);
      var rhs = H.rd(a + x, 1);
      return H.mkQ(1, 'Denklemi çöz: x + ' + a + ' = ' + rhs,
        'x = ' + x, ['x = ' + H.rd(rhs + a, 1), 'x = ' + H.rd(x + 1, 1), 'x = ' + H.rd(Math.max(0.5, x - 1), 1)],
        'Her iki taraftan çıkar: ' + a + ': x = ' + rhs + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T09 分數一步減法方程（同分母）
      var d = H.pick([5, 7, 8, 9]), a = H.ri(1, 2), b = H.ri(2, d - a - 1);
      var ans = H.frac(a + b, d);
      return H.mkQ(1, 'Denklemi çöz: k - ' + H.frac(a, d) + ' = ' + H.frac(b, d) + ' (en sade hâline getiriniz)',
        'k = ' + ans, ['k = ' + H.frac(Math.abs(b - a) || 1, d), 'k = ' + H.frac(a + b + 1, d), 'k = 1'],
        'Her iki tarafa ekle: ' + H.frac(a, d) + ': k = ' + H.frac(b, d) + ' + ' + H.frac(a, d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 看圖列方程（天平兩側）
      var k = H.ri(3, 7), tot = k * H.ri(4, 11);
      return H.mkQ(1, 'Sağdaki terazi dengededir ve her bir küp w g ağırlığındadır. Aşağıdaki denklemlerden hangisi terazideki ilişkiyi doğru gösterir?',
        k + 'w = ' + tot, ['w + ' + k + ' = ' + tot, 'w ÷ ' + k + ' = ' + tot, tot + 'w = ' + k],
        'Sol kefede ' + k + ' tane w (yani ' + k + ' w), sağ kefe ise ' + tot + ' g ağırlığındadır; bu nedenle denklem: ' + k + 'w = ' + tot + '。',
        { mode: 'mc', svg: H.SVG5.balance(k + ' tane w', tot + ' g') });
    },
    function () { // T11 一步應用列方程（合共）
      var name = H.pick(H.NAMES), a = H.ri(18, 42), x = H.ri(15, 35), tot = a + x;
      return H.mkQ(1, name + ' Başlangıçta y TL parası vardı; annesi ona ' + a + ' TL daha verince şimdi toplam ' + tot + ' TL parası oldu. Denklem kurarak y değerini bul:',
        x + ' TL', [(tot + a) + ' TL', (x + 4) + ' TL', (x - 4) + ' TL'],
        'Denklem: y + ' + a + ' = ' + tot + ' → y = ' + tot + ' − ' + a + ' = ' + x + ' TL.', { mode: 'fill' });
    },
    function () { // T12 一步應用列方程（均分）
      var k = H.ri(4, 8), each = H.ri(6, 15), tot = k * each;
      return H.mkQ(1, 'n tane bilyeyi eşit olarak ' + k + ' çocuğa eşit olarak paylaştırılıp her birine ' + each + ' bilye düşüyor. Başlangıçta toplam kaç bilye vardı? (Denklem kurarak cevaplayınız)',
        tot + ' tane', [(each + k) + ' tane', (each - k) + ' tane', (tot + k) + ' tane'],
        'Denklem: n ÷ ' + k + ' = ' + each + ' → n = ' + each + ' × ' + k + ' = ' + tot + ' tanedir.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 未知數在減數位置（a － x ＝ b）
      var x = H.ri(12, 28), b = H.ri(15, 34), a = x + b;
      return H.mkQ(2, 'Denklemi çöz: ' + a + ' − x = ' + b + ' (Bilinmeyenin çıkan konumunda olduğuna dikkat et!)',
        'x = ' + x, ['x = ' + (a + b), 'x = ' + (b - 2), 'x = ' + (x + 2)],
        'Çıkan = Eksilen - Fark: x = ' + a + ' − ' + b + ' = ' + x + ' (Sakın yanlışlıkla ekleme: ' + a + ' + ' + b + '!)。',
        { mode: 'fill', trap: 'Bilinmeyen çıkan konumundayken yanlışlıkla toplama yapılması' });
    },
    function () { // T14 [陷阱] 未知數在除數位置（a ÷ x ＝ b）
      var x = H.ri(4, 9), b = H.ri(5, 12), a = x * b;
      return H.mkQ(2, 'Denklemi çöz: ' + a + ' ÷ y = ' + b + ' (Bilinmeyenin bölen konumunda olduğuna dikkat et!)',
        'y = ' + x, ['y = ' + (a * b), 'y = ' + (a - b), 'y = ' + (x + 2)],
        'Bölen = Bölünen ÷ Bölüm: y = ' + a + ' ÷ ' + b + ' = ' + x + ' (Sakın yanlış hesaplama: ' + a + ' × ' + b + '!)。',
        { mode: 'fill', trap: 'Bilinmeyen bölen konumundayken yanlışlıkla çarpma yapılması' });
    },
    function () { // T15 [陷阱] 逆向比較列方程（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), d = H.ri(12, 26), b = H.ri(28, 55), a = b + d;
      return H.mkQ(2, p[0] + ' adlı öğrencinin elinde ' + a + ' adet çıkartması var; bu sayı ' + p[1] + ' adlı arkadaşınınkinden tam şu kadar "fazla": ' + d + ' adet. Diyelim ki ' + p[1] + ' adlı öğrencinin k çıkartması var; aşağıdaki denklemlerden hangisi k\'yi bulup doğru cevabı verir?',
        'k + ' + d + ' = ' + a + '；k = ' + b,
        ['k − ' + d + ' = ' + a + '；k = ' + (a + d), 'k + ' + a + ' = ' + d + '；k = ' + b, d + 'k = ' + a + '；k = ' + b],
        p[0] + ', ' + p[1] + ' daha fazla, yani ' + p[1] + ' daha azdır: k + ' + d + ' = ' + a + ' → k = ' + b + ' («fazla» kelimesini görüp hemen şu işlemi kullanma: ' + a + ' + ' + d + ')。',
        { mode: 'mc', trap: 'Ters karşılaştırma (fazla denildiğinde tersine çıkarma)' });
    },
    function () { // T16 [陷阱] 逆向倍數列方程（「甲是乙的 k 倍，知甲求乙」）
      var k = H.ri(3, 6), b = H.ri(12, 24), a = k * b;
      var club = H.pick(H.CLUBS);
      return H.mkQ(2, club + ' Üst sınıflardan ' + a + ' öğrenci var; bu sayı alt sınıflardaki öğrenci sayısının ' + k + ' katıdır. Alt sınıflarda m öğrenci olduğunu varsayarak m değerini bul (denklem kurarak çözünüz):',
        b + ' kişi', [(a * k) + ' kişi', (a - k) + ' kişi', (b + k) + ' kişi'],
        'Denklem: ' + k + 'm = ' + a + ' → m = ' + a + ' ÷ ' + k + ' = ' + b + ' kişi.',
        { mode: 'fill', trap: 'Ters kat sorularında yanlışlıkla çarpma kullanma' });
    },
    function () { // T17 [陷阱] 先化簡再解一步方程（ax ＋ bx ＝ c）
      var a = H.ri(2, 4), b = H.ri(2, 5), x = H.ri(5, 13), c = (a + b) * x;
      return H.mkQ(2, 'Önce benzer terimleri birleştir, ardından denklemi çöz: ' + a + 'x + ' + b + 'x = ' + c,
        'x = ' + x, ['x = ' + Math.round(c / a), 'x = ' + (c - a - b), 'x = ' + (x + 1)],
        'Benzer terimler birleştirildiğinde elde edilen: ' + (a + b) + 'x = ' + c + ' → x = ' + c + ' ÷ ' + (a + b) + ' = ' + x + '。',
        { mode: 'fill', trap: 'Benzer terimleri birleştirirken katsayıları toplamayı unutma' });
    },
    function () { // T18 [陷阱] 單位不同的一步方程（米與厘米）
      var cutCm = H.pick([35, 45, 65, 75]);
      var leftM = H.pick([1.2, 1.5, 1.8]);
      var leftCm = Math.round(leftM * 100);
      var origCm = cutCm + leftCm;
      return H.mkQ(2, 'Başlangıçta uzunluğu y cm olan bir ipten ' + cutCm + ' cm kesildikten sonra geriye ' + leftM + ' m kalıyor. y değerini bulmak için denklem kur:',
        origCm + ' santimetre', [H.fmt(H.rd(cutCm + leftM, 1), 1) + ' santimetre', (leftCm - cutCm) + ' santimetre', (origCm + 10) + ' santimetre'],
        'Önce birimleri eşitleyin: ' + leftM + ' metre = ' + leftCm + ' cm; Denklem: y - ' + cutCm + ' = ' + leftCm + ' → y = ' + origCm + ' santimetredir.',
        { mode: 'fill', trap: 'Denklemin sağ ve sol taraflarındaki birimler eşitlenmemiş' });
    },
    function () { // T19 [高階] 列方程求長方形未知邊長（已知面積）
      var W = H.ri(6, 12), L = H.ri(13, 22), area = L * W;
      return H.mkQ(3, '(Denklem kurarak çözünüz) Dikdörtgen şeklindeki bir çiçek tarhının alanı ' + area + ' m², eni ise ' + W + ' m\'dir. Çiçek tarhının boyuna y m diyerek boyunu bulmak için denklem kur ve cevap cümlesini yaz:',
        L + ' metre', [(area - W) + ' metre', Math.round(area / 2 - W) + ' metre', (L + 2) + ' metre'],
        'Çiçek tarhının boyu y m olsun. Denklem: ' + W + 'y = ' + area + ' → y = ' + area + ' ÷ ' + W + ' = ' + L + '. Cevap: Çiçek tarhının boyu ' + L + ' metre.',
        { mode: 'word', trap: 'Alan formülü ile çevre formülünün karıştırılması' });
    },
    function () { // T20 [高階] 列方程解購物找回原價題
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_SPORT);
      var paid = 200, change = H.ri(32, 88), price = paid - change;
      return H.mkQ(3, '(Denklem kurarak çözünüz) ' + name + ' spor mağazasından bir ' + item + ' satın aldı, 200 TL ödedi ve kasiyer ' + change + ' TL para üstü verdi. Bu ' + item + ' ürününün ilk fiyatı p TL olsun; p değerini bulmak için denklem kur:',
        price + ' TL', [(paid + change) + ' TL', (price + 10) + ' TL', (price - 10) + ' TL'],
        'İlk fiyatı p TL olsun. Denklem: 200 - p = ' + change + ' (veya p + ' + change + ' = 200)→ p = 200 − ' + change + ' = ' + price + '. Cevap: Bu ' + item + ' ürününün ilk fiyatı ' + price + ' TL.',
        { mode: 'word', trap: 'Denklem kurarken bilinmeyenin çıkan konumunda olması' });
    }
  ];

  // =========================================================================
  // 10. MATH-P5-10-PARAAREA：平行四邊形的面積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-10-PARAAREA'] = [
    function () { // T01 基本公式求面積（附 SVG 圖）
      var b = H.ri(7, 16), h = H.ri(4, 10), area = b * h;
      return H.mkQ(1, 'Sağdaki şekle bakarak bu paralelkenarın alanını hesapla:',
        area + ' cm²', [(area / 2) + ' cm²', ((b + h) * 2) + ' cm²', (area + b) + ' cm²'],
        'Paralelkenarın alanı = Taban × Yükseklik = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.para(b, h, null, 'cm') });
    },
    function () { // T02 附斜邊干擾求面積（SVG 必考陷阱）
      var b = H.ri(8, 15), h = H.ri(4, 8), slant = h + H.ri(2, 4);
      var area = b * h;
      return H.mkQ(1, 'Verilen şekle bakarak paralelkenarın alanını bul (yükseklik ile eğik kenarı ayırt etmeye dikkat et):',
        area + ' cm²', [(b * slant) + ' cm²', ((b + slant) * 2) + ' cm²', (area / 2) + ' cm²'],
        'Yükseklik tabana dik olmalıdır; bu nedenle yükseklik ' + h + ' cm(' + slant + ' cm eğik kenardır), Alan = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.para(b, h, slant, 'cm') });
    },
    function () { // T03 面積單位（平方米）
      var b = H.ri(9, 18), h = H.ri(5, 11), area = b * h;
      return H.mkQ(1, 'Paralelkenar şeklindeki bir çimenliğin tabanı ' + b + ' m, bu tabana ait yüksekliği ise ' + h + ' m\'dir. Çimenliğin alanı kaç m²\'dir?',
        area + ' m²', [((b + h) * 2) + ' m²', (area / 2) + ' m²', (area + 10) + ' m²'],
        'Alan = ' + b + ' × ' + h + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 割補法原理概念
      return H.mkQ(1, 'Bir paralelkenarın yüksekliği boyunca bir üçgen kesilip diğer tarafa kaydırılarak bir dikdörtgen oluşturuluyor. Bu dikdörtgenin «eni», başlangıçtaki paralelkenarın neyine eşittir?',
        'Yükseklik', ['Eğik kenar', 'Taban', 'Çevrenin yarısı'],
        'Kesip birleştirdikten sonra dikdörtgenin boyu = paralelkenarın tabanı, dikdörtgenin eni = paralelkenarın yüksekliği olur; alan değişmez.', { mode: 'mc' });
    },
    function () { // T05 已知面積和底，反推高
      var b = H.ri(6, 14), h = H.ri(5, 11), area = b * h;
      return H.mkQ(1, 'Bir paralelkenarın alanı ' + area + ' cm², tabanı ise ' + b + ' cm\'dir. Bu tabana ait yükseklik kaç cm\'dir?',
        h + ' santimetre', [(h * 2) + ' santimetre', (area - b) + ' santimetre', (h + 2) + ' santimetre'],
        'Yükseklik = Alan ÷ Taban = ' + area + ' ÷ ' + b + ' = ' + h + ' santimetredir.', { mode: 'fill' });
    },
    function () { // T06 已知面積和高，反推底
      var b = H.ri(8, 17), h = H.ri(4, 9), area = b * h;
      return H.mkQ(1, 'Bir paralelkenarın alanı ' + area + ' cm², yüksekliği ise ' + h + ' cm\'dir. Tabanı kaç cm\'dir?',
        b + ' cm', [(b * 2) + ' cm', (area - h) + ' cm', (b + 3) + ' cm'],
        'Taban = Alan ÷ Yükseklik = ' + area + ' ÷ ' + h + ' = ' + b + ' cm。', { mode: 'fill' });
    },
    function () { // T07 小數底或高求面積
      var b = H.pick([4.5, 6.5, 8.5, 7.2]), h = H.pick([4, 6, 8]);
      var area = H.rd(b * h, 1);
      return H.mkQ(1, 'Bir paralelkenarın tabanı ' + b + ' cm, yüksekliği ise ' + h + ' cm, alanı kaç cm²\'dir?',
        H.fmt(area, 1) + ' cm²', [H.fmt(area / 2, 1) + ' cm²', H.fmt((b + h) * 2, 1) + ' cm²', H.fmt(area + h, 1) + ' cm²'],
        'Alan = ' + b + ' × ' + h + ' = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 平行四邊形的高的條數
      return H.mkQ(1, 'Bir paralelkenarda aynı karşılıklı kenar çiftini taban alarak kaç tane dik yükseklik çizilebilir?',
        'Sonsuz sayıda', ['Yalnızca 1 tane çizilebilir', 'Yalnızca 2 tane çizilebilir', 'Yalnızca 4 tane çizilebilir'],
        'Paralel iki karşılıklı kenar arasındaki dik uzaklık her yerde eşittir; bu nedenle eşit uzunlukta sonsuz sayıda yükseklik çizilebilir.', { mode: 'mc' });
    },
    function () { // T09 香港集合包容定義（正方形/長方形屬平行四邊形）
      return H.mkQ(1, 'Hong Kong ilkokul matematik şekil sınıflandırma tanımına göre aşağıdaki ifadelerden hangisi «doğru»dur?',
        'Tüm dikdörtgenler ve kareler birer paralelkenardır',
        ['Kare, paralelkenar değildir', 'Tüm paralelkenarlar dikdörtgendir', 'Yamuk paralelkenar sayılır'],
        'İki çift karşılıklı kenarı paralel olan her dörtgen paralelkenardır; bu nedenle kare, dikdörtgen ve eşkenar dörtgenin tümü paralelkenardır.', { mode: 'mc' });
    },
    function () { // T10 等底等高面積比較
      var b = H.ri(6, 12), h = H.ri(5, 9);
      return H.mkQ(1, 'A ve B paralelkenarlarının ikisinin de tabanı ' + b + ' cm ve yükseklikleri ' + h + ' cm\'dir; ancak A, B\'den daha eğiktir. Hangisinin alanı daha büyüktür?',
        'İkisinin alanı eşittir', ['A\'nın alanı daha büyüktür', 'B\'nin alanı daha büyüktür', 'Karşılaştırılamaz'],
        'Paralelkenarın alanı yalnızca taban ve yüksekliğe bağlıdır (taban ve yükseklik eşitse alan da eşittir); eğiklikle ilgisi yoktur.', { mode: 'mc' });
    },
    function () { // T11 兩塊相同平行四邊形拼合面積
      var b = H.ri(6, 11), h = H.ri(4, 8), tot = 2 * b * h;
      return H.mkQ(1, 'Eşit büyüklükte, tabanı ' + b + ' cm, yüksekliği ' + h + ' cm olan 2 adet paralelkenar yer karosu üst üste gelmeden birleştiriliyor. Toplam alan kaç cm²\'dir?',
        tot + ' cm²', [(b * h) + ' cm²', (tot * 2) + ' cm²', ((b + h) * 4) + ' cm²'],
        'Bir parçanın alanı = ' + b + ' × ' + h + ' = ' + (b * h) + ' cm²; iki parçanın toplam alanı = ' + (b * h) + ' × 2 = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T12 底和高同時擴大 2 倍
      var area = H.ri(12, 30);
      return H.mkQ(1, 'Bir paralelkenarın alanı ' + area + ' cm²\'dir. Tabanı ve yüksekliği ayrı ayrı 2 katına çıkarılırsa yeni alan kaç cm² olur?',
        (area * 4) + ' cm²', [(area * 2) + ' cm²', (area * 8) + ' cm²', (area + 4) + ' cm²'],
        'Yeni alan = (Taban × 2) × (Yükseklik × 2) = İlk alan × 4 = ' + area + ' × 4 = ' + (area * 4) + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 兩組不同底與高互相對應反推（核心名校題）
      var b1 = 12, h1 = 6, b2 = 9, h2 = 8; // 12*6=72, 9*8=72
      var scale = H.pick([1, 2]);
      b1 *= scale; h1 *= scale; b2 *= scale; h2 *= scale;
      return H.mkQ(2, 'Bir paralelkenarın bir kenar (taban) uzunluğu ' + b1 + ' cm ve bu tabana ait yüksekliği ' + h1 + ' cm\'dir; diğer kenarı (taban olarak alınan eğik kenar) ' + b2 + ' cm olduğuna göre, bu ' + b2 + ' cm\'lik tabana ait yükseklik kaç cm\'dir?',
        h2 + ' cm', [h1 + ' cm', Math.round((b1 * h2) / b2) + ' cm', (b1 - b2 + h1) + ' cm'],
        'Aynı paralelkenarın alanı değişmez: Alan = ' + b1 + ' × ' + h1 + ' = ' + (b1 * h1) + ' cm²; diğer yükseklik = ' + (b1 * h1) + ' ÷ ' + b2 + ' = ' + h2 + ' cm。',
        { mode: 'fill', trap: 'İki taban ve iki yüksekliğin eşleştirilmesinin karıştırılması' });
    },
    function () { // T14 [陷阱] 長方形框架拉斜成平行四邊形（周界 vs 面積）
      return H.mkQ(2, 'Pipetlerden yapılmış hareketli dikdörtgen bir çerçeve hafifçe yana doğru eğilerek paralelkenara dönüştürülüyor. Çerçevenin «çevre»si ve «alan»ı nasıl değişir?',
        'Çevresi değişmez, alanı küçülür', ['Çevresi değişmez, alanı değişmez', 'Çevresi büyür, alanı küçülür', 'Çevresi küçülür, alanı küçülür'],
        '4 pipetin uzunluğu değişmediği için çevre değişmez; ancak yana eğildiğinde dik yükseklik kısaldığı için alan küçülür!',
        { mode: 'mc', trap: 'Çerçeve eğildiğinde alanın değişmeyeceğinin sanılması' });
    },
    function () { // T15 [陷阱] 單位不統一（米與厘米混用）
      var bM = H.pick([1.2, 1.5, 2.4]), hCm = H.pick([40, 50, 60]);
      var areaCm2 = Math.round(bM * 100 * hCm);
      return H.mkQ(2, 'Paralelkenar şeklindeki bir tahta parçanın taban uzunluğu ' + bM + ' m, yüksekliği ' + hCm + ' cm\'dir. Bu kartonun alanı kaç cm²\'dir?',
        areaCm2 + ' cm²', [Math.round(bM * hCm) + ' cm²', (areaCm2 / 10) + ' cm²', (areaCm2 * 10) + ' cm²'],
        'Önce birimleri dönüştür: ' + bM + ' metre = ' + Math.round(bM * 100) + ' santimetre; alan = ' + Math.round(bM * 100) + ' × ' + hCm + ' = ' + areaCm2 + ' cm²。',
        { mode: 'fill', trap: 'Metre ile santimetreyi dönüştürmeden doğrudan çarpma' });
    },
    function () { // T16 [陷阱] 已知周界與一條邊長反推底再求面積
      var slant = H.ri(6, 10), b = H.ri(11, 16), perim = 2 * (b + slant), h = slant - 2;
      var area = b * h;
      return H.mkQ(2, 'Bir paralelkenarın çevresi ' + perim + ' cm, eğik kenarlarından birinin uzunluğu ' + slant + ' cm ve tabana ait yüksekliği ' + h + ' cm\'dir. Alanını bul:',
        area + ' cm²', [(slant * h) + ' cm²', ((perim - slant) * h) + ' cm²', (b * slant) + ' cm²'],
        'Önce çevreden tabanı bul: Taban = ' + perim + ' ÷ 2 − ' + slant + ' = ' + b + ' cm; alan = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', trap: 'Çevreden geriye doğru taban uzunluğunu bulma' });
    },
    function () { // T17 [陷阱] 面積與周界並考（用斜邊算周界，用高算面積）
      var b = H.ri(10, 16), h = H.ri(5, 7), slant = h + 3;
      var perim = 2 * (b + slant);
      return H.mkQ(2, 'Verilen şekle bakarak bu paralelkenarın «çevre»sini bul (hesaplarken yanlışlıkla yüksekliği kullanmamaya dikkat et!):',
        perim + ' cm', [(2 * (b + h)) + ' cm', (b * h) + ' cm', (b + slant) + ' cm'],
        'Çevre, dört dış kenarın toplamıdır: (' + b + ' + ' + slant + ') × 2 = ' + perim + ' cm (kesikli çizgi olan ' + h + ' cm iç yüksekliktir, çevreye dâhil edilmez).',
        { mode: 'fill', svg: H.SVG5.para(b, h, slant, 'cm'), trap: 'Çevre hesaplarken yanlışlıkla iç yüksekliğin kullanılması' });
    },
    function () { // T18 [陷阱] 鋪設費用／種花數量（先求面積再乘單價）
      var b = H.ri(8, 14), h = H.ri(5, 8), rate = H.pick([15, 20, 25]);
      var area = b * h, cost = area * rate;
      return H.mkQ(2, 'Parkta paralelkenar şeklinde bir çiçek tarhı vardır; tabanı ' + b + ' metre, yükseklik ' + h + ' metredir. Her metrekareye ' + rate + ' lale dikilebildiğine göre bu çiçek tarhına toplam kaç lale dikilebilir?',
        cost + ' tane', [(area + rate) + ' tane', Math.round(cost / 2) + ' tane', ((b + h) * 2 * rate) + ' tane'],
        'Çiçek tarhının alanı = ' + b + ' × ' + h + ' = ' + area + ' m²; toplam sayı = ' + area + ' × ' + rate + ' = ' + cost + ' lale.',
        { mode: 'fill', trap: 'Alan uygulaması ile çevrenin karıştırılması' });
    },
    function () { // T19 [高階] 長方形草地開平行四邊形小路（平移扣減法）
      var L = H.ri(18, 26), W = H.ri(10, 14), roadW = H.ri(2, 4);
      var grass = (L - roadW) * W;
      return H.mkQ(3, '(İşlemli problem) Dikdörtgen şeklindeki bir çimenliğin uzunluğu ' + L + ' metre, kısa kenarı ' + W + ' metre olup ortasından genişliği ' + roadW + ' metre olan paralelkenar şeklinde bir patika (üst ve alt kenarları boydan boya kesen) geçmektedir. Kalan çimenliğin toplam alanı kaç metrekaredir?',
        grass + ' metrekare', [(L * W) + ' metrekare', ((L - roadW) * (W - roadW)) + ' metrekare', (L * W - roadW) + ' metrekare'],
        'Patikanın tabanı = ' + roadW + ' m, yüksekliği = ' + W + ' m, alanı = ' + roadW + ' × ' + W + ' = ' + (roadW * W) + ' m²; kalan çimenlik = ' + L + ' × ' + W + ' − ' + roadW + ' × ' + W + ' = (' + L + ' − ' + roadW + ') × ' + W + ' = ' + grass + ' metrekaredir.',
        { mode: 'word', trap: 'Boydan boya geçen patika problemi (kaydırma yöntemi)' });
    },
    function () { // T20 [高階] 等高雙平行四邊形合拼與剪裁
      var b1 = H.ri(9, 14), b2 = H.ri(5, 8), h = H.ri(6, 9);
      var diff = (b1 - b2) * h;
      return H.mkQ(3, '(İşlemli problem) Tabanı ' + b1 + ' cm, yüksekliği ' + h + ' cm olan paralelkenar şeklindeki bir el işi kâğıdından, yüksekliği aynı ve tabanı ' + b2 + ' cm olan küçük bir paralelkenar kesilip çıkarılıyor. Kalan kısmın alanı kaç santimetrekaredir? (Parantez kullanarak tek işlemde yazınız.)',
        diff + ' santimetrekare', [(b1 * h) + ' santimetrekare', ((b1 + b2) * h) + ' santimetrekare', Math.round(diff / 2) + ' santimetrekare'],
        'İşlem: (' + b1 + ' − ' + b2 + ') × ' + h + ' = ' + (b1 - b2) + ' × ' + h + ' = ' + diff + ' santimetrekaredir.',
        { mode: 'word', trap: 'Hesaplamayı kolaylaştırmak için parantezli işlem kurma' });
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
      return H.mkQ(1, 'Şekle bakarak bu dar açılı üçgenin alanını hesaplayınız:',
        area + ' cm²', [(b * h) + ' cm²', (b + h) + ' cm²', (area + b) + ' cm²'],
        'Üçgenin alanı = Taban × Yükseklik ÷ 2 = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm² (2\'ye bölmeyi unutmayın!).',
        { mode: 'fill', svg: H.SVG5.tri('acute', b, h, null, 'cm') });
    },
    function () { // T02 直角三角形面積（附斜邊干擾 SVG）
      var triples = [[6, 8, 10], [8, 15, 17], [9, 12, 15], [5, 12, 13], [10, 24, 26]];
      var t = H.pick(triples);
      var area = (t[0] * t[1]) / 2;
      return H.mkQ(1, 'Şekle bakarak bu dik üçgenin alanını bulunuz:',
        area + ' cm²', [(t[0] * t[1]) + ' cm²', ((t[1] * t[2]) / 2) + ' cm²', (t[0] + t[1] + t[2]) + ' cm²'],
        'Dik üçgende iki dik kenar birbirinin tabanı ve yüksekliğidir (' + t[2] + ' cm eğik kenardır), Alan = ' + t[1] + ' × ' + t[0] + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('right', t[1], t[0], t[2], 'cm') });
    },
    function () { // T03 鈍角三角形外部高求面積（附 SVG 圖）
      var b = H.ri(6, 14), h = H.ri(5, 10);
      if ((b * h) % 2 !== 0) h += 1;
      var slant = h + H.ri(2, 4);
      var area = (b * h) / 2;
      return H.mkQ(1, 'Şekle bakarak yüksekliği şeklin dışına çizilmiş olan bu geniş açılı üçgenin alanını bulunuz:',
        area + ' cm²', [(b * h) + ' cm²', Math.round((b * slant) / 2) + ' cm²', (area + h) + ' cm²'],
        'Yükseklik ister üçgenin içinde ister dışarıdaki uzantısında olsun, formül yine Taban × Yükseklik ÷ 2 = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('obtuse', b, h, slant, 'cm') });
    },
    function () { // T04 雙拼旋轉法原理概念
      return H.mkQ(1, 'Birbirine eş iki üçgen bir araya getirildiğinde kesinlikle hangi şekil elde edilir ve böylece üçgenin alan formülü buradan türetilir?',
        'Paralelkenar', ['Kare', 'Yamuk', 'Daire'],
        'Herhangi iki eş üçgen döndürülüp birleştirildiğinde aynı tabana ve yüksekliğe sahip bir paralelkenar oluşur; bu nedenle üçgenin alanı = paralelkenarın alanı ÷ 2\'dir.', { mode: 'mc' });
    },
    function () { // T05 帶斜邊干擾的銳角三角形（SVG）
      var b = H.ri(8, 16), h = H.ri(4, 9);
      if ((b * h) % 2 !== 0) b += 1;
      var slant = h + H.ri(2, 5);
      var area = (b * h) / 2;
      return H.mkQ(1, 'Şekle bakarak üçgenin alanını hesaplayınız (dik yüksekliği seçmeye dikkat ediniz):',
        area + ' cm²', [Math.round((b * slant) / 2) + ' cm²', (b * h) + ' cm²', (area + 5) + ' cm²'],
        'Tabanı ' + b + ' cm olan kenara ait dik yükseklik ' + h + ' cm, alanı = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('acute', b, h, slant, 'cm') });
    },
    function () { // T06 三角形面積小數結果
      var b = H.pick([5, 7, 9, 11]), h = H.pick([3, 5, 7]);
      var area = H.rd((b * h) / 2, 1);
      return H.mkQ(1, 'Bir üçgenin taban uzunluğu ' + b + ' cm, yüksekliği ' + h + ' cm\'dir. Bu kartonun alanı kaç cm²\'dir?',
        H.fmt(area, 1) + ' cm²', [(b * h) + ' cm²', H.fmt(area + 0.5, 1) + ' cm²', H.fmt(area - 0.5, 1) + ' cm²'],
        'Alan = ' + b + ' × ' + h + ' ÷ 2 = ' + (b * h) + ' ÷ 2 = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 等腰直角三角形面積
      var s = H.ri(4, 12) * 2;
      var area = (s * s) / 2;
      return H.mkQ(1, 'İkizkenar dik üçgen şeklindeki bir fuların iki dik kenarı da ' + s + ' cm\'dir. Bu kartonun alanı kaç cm²\'dir?',
        area + ' cm²', [(s * s) + ' cm²', (s * 2) + ' cm²', (area / 2) + ' cm²'],
        'Alan = ' + s + ' × ' + s + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 等底等高的三角形與平行四邊形關係
      var pa = H.ri(24, 60) * 2;
      return H.mkQ(1, 'Bir paralelkenarın alanı ' + pa + ' cm²\'dir. Bununla aynı tabana ve yüksekliğe sahip bir üçgenin alanı kaç cm²\'dir?',
        (pa / 2) + ' cm²', [pa + ' cm²', (pa * 2) + ' cm²', (pa / 4) + ' cm²'],
        'Aynı taban ve yüksekliğe sahip üçgenin alanı, paralelkenarın alanının yarısıdır: ' + pa + ' ÷ 2 = ' + (pa / 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 已知三角形面積求等底等高平行四邊形面積
      var ta = H.ri(14, 45);
      return H.mkQ(1, 'Bir üçgenin alanı ' + ta + ' m²\'dir. Bununla aynı tabana ve yüksekliğe sahip bir paralelkenarın alanı kaç m²\'dir?',
        (ta * 2) + ' m²', [ta + ' m²', H.fmt(ta / 2, 1) + ' m²', (ta * 4) + ' m²'],
        'Aynı taban ve yüksekliğe sahip paralelkenarın alanı, üçgenin alanının 2 katıdır: ' + ta + ' × 2 = ' + (ta * 2) + ' m²。', { mode: 'fill' });
    },
    function () { // T10 三角形高的條數
      return H.mkQ(1, 'Her üçgenin (üç farklı taban kenarına karşılık gelen) toplam kaç farklı yüksekliği vardır?',
        '3 kenar', ['1 tane', '2 tane', 'Sonsuz sayıda'],
        'Üçgenin 3 kenarı vardır ve her kenar taban olarak alındığında 1 yüksekliğe karşılık gelir; bu nedenle toplam 3 yüksekliği vardır.', { mode: 'mc' });
    },
    function () { // T11 香港集合包容定義（等邊屬等腰）
      return H.mkQ(1, 'Hong Kong ilkokul matematik geometri sınıflandırmasına göre aşağıdaki ifadelerden hangisi \'doğru\'dur?',
        'Tüm eşkenar üçgenler, ikizkenar üçgen grubuna girer',
        ['Eşkenar üçgenler, ikizkenar üçgen değildir', 'Dik üçgenin kesinlikle iki yüksekliği üçgenin dışındadır', 'Geniş açılı üçgenin yüksekliği yoktur'],
        'İkizkenar üçgen \'en az iki kenarı eşit olan üçgen\' olarak tanımlanır; eşkenar üçgenin üç kenarı da eşit olduğundan kesinlikle ikizkenar üçgen grubuna girer.', { mode: 'mc' });
    },
    function () { // T12 多面三角旗總面積
      var b = H.ri(10, 20), h = H.ri(12, 24);
      if ((b * h) % 2 !== 0) b += 1;
      var n = H.ri(4, 8), tot = ((b * h) / 2) * n;
      return H.mkQ(1, 'Okul şenliği için ' + n + ' adet özdeş üçgen flama yapılacaktır. Her bir flamanın tabanı ' + b + ' cm, yüksekliği ' + h + ' cm olduğuna göre toplam kaç cm² kumaş gerekir?',
        tot + ' cm²', [(tot * 2) + ' cm²', ((b * h) / 2) + ' cm²', (tot + b * h) + ' cm²'],
        'Her bir flamanın alanı = ' + b + ' × ' + h + ' ÷ 2 = ' + ((b * h) / 2) + ' cm²；' + n + ' adet flama için toplam ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 已知面積和底，反推高（必先乘 2！）
      var b = H.ri(6, 14), h = H.ri(5, 11);
      if ((b * h) % 2 !== 0) b += 1;
      var area = (b * h) / 2;
      return H.mkQ(2, 'Bir üçgenin alanı ' + area + ' cm², tabanı ' + b + ' cm\'dir. Yüksekliği kaç cm\'dir? (2 ile çarpmayı unutmayın!)',
        h + ' cm', [H.fmt(area / b, 1) + ' cm', (h * 2) + ' cm', (area - b) + ' cm'],
        'Yükseklik = Alan × 2 ÷ Taban = ' + area + ' × 2 ÷ ' + b + ' = ' + h + ' cm (En sık yapılan hata: önce 2 ile çarpmayı unutmak!).',
        { mode: 'fill', trap: 'Üçgenin yüksekliğini tersten bulurken önce 2 ile çarpmayı unutma' });
    },
    function () { // T14 [陷阱] 已知面積和高，反推底（必先乘 2！）
      var b = H.ri(8, 16), h = H.ri(4, 10);
      if ((b * h) % 2 !== 0) h += 1;
      var area = (b * h) / 2;
      return H.mkQ(2, 'Üçgen şeklindeki bir çiçek bahçesinin alanı ' + area + ' m², yüksekliği ' + h + ' m\'dir. Tabanı kaç m\'dir?',
        b + ' m', [H.fmt(area / h, 1) + ' m', (b * 2) + ' m', (b + 2) + ' m'],
        'Taban = Alan × 2 ÷ Yükseklik = ' + area + ' × 2 ÷ ' + h + ' = ' + b + ' m。',
        { mode: 'fill', trap: 'Üçgenin tabanını tersten bulurken önce 2 ile çarpmayı unutma' });
    },
    function () { // T15 [陷阱] 平行線間同底不同頂點三角形比較
      var b = H.ri(8, 14), h = H.ri(5, 9), area = (b * h) / 2;
      if ((b * h) % 2 !== 0) { b += 1; area = (b * h) / 2; }
      return H.mkQ(2, 'Aralarındaki uzaklık ' + h + ' cm olan iki paralel doğru arasına, tabanları ' + b + ' cm olan iki üçgen (biri dar açılı, biri geniş açılı) çizilmiştir. Bu iki üçgenin alanları arasındaki fark kaç cm²\'dir?',
        '0 cm²', [area + ' cm²', (h) + ' cm²', (b) + ' cm²'],
        'İki paralel doğru arasındaki uzaklık her yerde eşittir. İki üçgenin de \'tabanları ve yükseklikleri eşit\' olduğundan alanları ' + area + ' cm²\'dir; bu nedenle fark 0 cm²\'dir!',
        { mode: 'mc', trap: 'Paralel doğrular arasında eşit taban ve eşit yüksekliğe sahip şekillerin alanları eşittir' });
    },
    function () { // T16 [陷阱] 長方形內剪出最大三角形
      var L = H.ri(10, 20), W = H.ri(6, 12);
      var area = (L * W) / 2;
      return H.mkQ(2, 'Uzunluğu ' + L + ' cm, genişliği ' + W + ' cm olan dikdörtgen şeklindeki bir resim kâğıdından alanı en büyük olan bir üçgen kesiliyor. Bu üçgenin alanı kaç cm²\'dir?',
        area + ' cm²', [(L * W) + ' cm²', ((W * W) / 2) + ' cm²', (area + W) + ' cm²'],
        'En büyük üçgenin tabanı dikdörtgenin uzun kenarı, yüksekliği ise kısa kenarıdır; alanı tam olarak dikdörtgenin alanının yarısıdır: ' + L + ' × ' + W + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', trap: 'Dikdörtgen içindeki en büyük üçgenin alanı dikdörtgen alanının yarısıdır' });
    },
    function () { // T17 [陷阱] 直角三角形利用面積反推斜邊上的高
      var triples = [[6, 8, 10], [12, 16, 20], [15, 20, 25]];
      var t = H.pick(triples);
      var area = (t[0] * t[1]) / 2;
      var hHyp = H.rd((area * 2) / t[2], 1);
      return H.mkQ(2, 'Bir dik üçgenin iki dik kenarı sırasıyla ' + t[0] + ' cm ve ' + t[1] + ' cm, hipotenüsü ise ' + t[2] + ' cm\'dir. Bu hipotenüse ait dik yükseklik kaç cm\'dir?',
        H.fmt(hHyp, 1) + ' cm', [H.fmt(hHyp / 2, 1) + ' cm', t[0] + ' cm', H.fmt(H.rd(hHyp + 1.2, 1), 1) + ' cm'],
        'Önce iki dik kenardan alanı bulalım = ' + t[0] + ' × ' + t[1] + ' ÷ 2 = ' + area + ' cm²; hipotenüse ait yükseklik = ' + area + ' × 2 ÷ ' + t[2] + ' = ' + H.fmt(hHyp, 1) + ' cm。',
        { mode: 'fill', svg: H.SVG5.tri('right', t[1], t[0], t[2], 'cm'), trap: 'Eşit alan yöntemiyle hipotenüse ait yüksekliği bulma' });
    },
    function () { // T18 [陷阱] 單位換算（米與厘米）求三角形面積
      var bM = H.pick([1.2, 1.6, 2.4]), hCm = H.pick([50, 60, 80]);
      var areaCm2 = Math.round((bM * 100 * hCm) / 2);
      return H.mkQ(2, 'Üçgen şeklindeki bir yön tabelasının tabanı ' + bM + ' metre, yüksekliği ' + hCm + ' cm\'dir. Bu kartonun alanı kaç cm²\'dir?',
        areaCm2 + ' cm²', [(areaCm2 * 2) + ' cm²', Math.round((bM * hCm) / 2) + ' cm²', (areaCm2 / 10) + ' cm²'],
        bM + ' metre = ' + Math.round(bM * 100) + ' santimetre; alan = ' + Math.round(bM * 100) + ' × ' + hCm + ' ÷ 2 = ' + areaCm2 + ' cm²。',
        { mode: 'fill', trap: 'Birim dönüştürme ve 2\'ye bölme ikili tuzağı' });
    },
    function () { // T19 [高階] 長方形布剪等腰直角小三角旗最多幾面（不可拼貼）
      var side = H.pick([20, 25, 30]);
      var nx = H.ri(3, 5), ny = H.ri(2, 4);
      var L = side * nx + 10, W = side * ny + 8;
      var maxFlags = nx * ny * 2;
      return H.mkQ(3, '(İşlemli problem) Uzunluğu ' + L + ' cm, genişliği ' + W + ' cm olan dikdörtgen şeklindeki bir kumaştan, dik kenarları ' + side + ' cm olan ikizkenar dik üçgen şeklinde küçük bayraklar kesilecektir (artık parçalar birleştirilemez). En fazla kaç bayrak kesilebilir?',
        maxFlags + ' adet', [(nx * ny) + ' adet', Math.floor((L * W) / ((side * side) / 2)) + ' adet', (maxFlags + 2) + ' adet'],
        'Her 2 bayrak, bir kenarı ' + side + ' cm olan 1 kare oluşturur! Uzun kenardan ' + L + ' ÷ ' + side + ' = ' + nx + ' adet (kalan 10 cm yetmez), kısa kenardan ' + W + ' ÷ ' + side + ' = ' + ny + ' adet (kalan 8 cm yetmez) kesilebilir; toplam ' + nx + ' × ' + ny + ' = ' + (nx * ny) + ' kare, yani ' + (nx * ny) + ' × 2 = ' + maxFlags + ' bayrak elde edilir (kesinlikle toplam alanları birbirine bölmeyin!).',
        { mode: 'word', trap: 'Parça birleştirmeden kesme (önce kare oluşturup sonra kenarlara göre tam sayıya yuvarlama)' });
    },
    function () { // T20 [高階] 正方形減角（求陰影面積）
      var S = H.pick([12, 16, 20]);
      var cut = S / 2;
      var triArea = (cut * cut) / 2;
      var rem = S * S - triArea;
      return H.mkQ(3, '(İşlemli problem) Bir kenarı ' + S + ' cm olan kare şeklindeki bir el işi kâğıdının bir köşesinden, komşu iki kenarın orta noktaları birleştirilerek bir dik üçgen kesilip çıkarılıyor. Kalan kâğıdın alanı kaç santimetrekaredir?',
        rem + ' santimetrekare', [(S * S - cut * cut) + ' santimetrekare', triArea + ' santimetrekare', (S * S - S) + ' santimetrekare'],
        'Karenin alanı = ' + S + ' × ' + S + ' = ' + (S * S) + ' cm²; kesilen üçgenin iki dik kenarı da ' + S + ' ÷ 2 = ' + cut + ' cm, alanı = ' + cut + ' × ' + cut + ' ÷ 2 = ' + triArea + ' cm²; kalan = ' + (S * S) + ' − ' + triArea + ' = ' + rem + ' santimetrekaredir.',
        { mode: 'word', trap: 'Köşeden kesilen üçgenin kenarlarının orta nokta nedeniyle yarıya inmesi' });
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
      return H.mkQ(1, 'Şekle bakarak bu yamuğun alanını hesaplayınız:',
        area + ' cm²', [((top + bot) * h) + ' cm²', (top * bot * h / 2) + ' cm²', (area + h) + ' cm²'],
        'Yamuğun alanı = (Üst taban + Alt taban) × Yükseklik ÷ 2 = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.trap(top, bot, h, null, 'cm') });
    },
    function () { // T02 附斜邊干擾求梯形面積（SVG）
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), h = H.ri(4, 8), slant = h + H.ri(2, 4);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Şekle bakarak yamuğun alanını hesaplayınız (yükseklik ile eğik kenarı ayırt etmeye dikkat ediniz):',
        area + ' cm²', [Math.round(((top + bot) * slant) / 2) + ' cm²', ((top + bot) * h) + ' cm²', (area + top) + ' cm²'],
        'Yükseklik, üst ve alt tabanlara dik olan ' + h + ' cm\'dir (eğik kenar olan ' + slant + ' cm değildir), alan = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.trap(top, bot, h, slant, 'cm') });
    },
    function () { // T03 直角梯形面積
      var top = H.ri(5, 9), bot = top + H.ri(3, 7), h = H.ri(4, 8);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Bir dik yamuğun üst tabanı ' + top + ' metre, alt tabanı ' + bot + ' metre, tabanlara dik olan yan kenarı ' + h + ' metredir. Alanı kaç metrekaredir?',
        area + ' m²', [((top + bot) * h) + ' m²', (bot * h) + ' m²', (area + 4) + ' m²'],
        'Dik yamukta tabana dik olan yan kenar yüksekliktir: (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 梯形雙拼公式推導原理
      return H.mkQ(1, 'Birbirine eş iki yamuk ters çevrilip birleştirildiğinde bir paralelkenar elde edilir. Bu paralelkenarın \'tabanı\', başlangıçtaki yamuğun neyine eşittir?',
        'Üst taban ile alt tabanın toplamına', ['Alt taban ile üst tabanın farkına', 'Üst taban ile alt tabanın çarpımına', 'Yalnızca alt tabanına'],
        'Ters çevrilip birleştirildikten sonra paralelkenarın tabanı = yamuğun üst tabanı + alt tabanı olur, yükseklik değişmez; dolayısıyla tek bir yamuğun alanı = (Üst taban + Alt taban) × Yükseklik ÷ 2\'dir.', { mode: 'mc' });
    },
    function () { // T05 已知上下底之和與高直接求面積
      var sum = H.ri(14, 28) * 2, h = H.ri(5, 11);
      var area = (sum * h) / 2;
      return H.mkQ(1, 'Bir yamuğun üst tabanı ile alt tabanının toplamı ' + sum + ' cm, yüksekliği ' + h + ' cm\'dir. Bu kartonun alanı kaç cm²\'dir?',
        area + ' cm²', [(sum * h) + ' cm²', (sum + h) + ' cm²', (area / 2) + ' cm²'],
        '\'Üst taban + Alt taban\' toplamını doğrudan yerine koyalım: ' + sum + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T06 梯形小數面積
      var top = H.pick([3.5, 4.5, 5.5]), bot = top + H.pick([3.5, 4.5, 5.5]), h = H.pick([4, 6, 8]);
      var area = H.rd(((top + bot) * h) / 2, 1);
      return H.mkQ(1, 'Bir yamuğun üst tabanı ' + top + ' cm, alt tabanı ' + bot + ' cm, yüksekliği ' + h + ' cm olduğuna göre alanı kaç cm²\'dir?',
        H.fmt(area, 1) + ' cm²', [H.fmt(area * 2, 1) + ' cm²', H.fmt(area + h, 1) + ' cm²', H.fmt(area - 2, 1) + ' cm²'],
        '(' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + H.fmt(top + bot, 1) + ' × ' + h + ' ÷ 2 = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 組合圖形：長方形 ＋ 三角形（小屋形）
      var w = H.ri(8, 14), hRect = H.ri(5, 9), hRoof = H.ri(4, 8);
      if ((w * hRoof) % 2 !== 0) hRoof += 1;
      var ans = w * hRect + (w * hRoof) / 2;
      return H.mkQ(1, 'Ev şeklindeki bir işaret, alttaki bir dikdörtgenden (uzunluğu ' + w + ' cm, yüksekliği ' + hRect + ' cm) ve üstteki üçgen bir çatıdan (tabanı ' + w + ' cm, yüksekliği ' + hRoof + ' cm) oluşmaktadır. Toplam alanı kaç cm²\'dir?',
        ans + ' cm²', [(w * (hRect + hRoof)) + ' cm²', (w * hRect) + ' cm²', (ans + w) + ' cm²'],
        'Parçalama yöntemi: Dikdörtgen ' + (w * hRect) + ' + Üçgen ' + ((w * hRoof) / 2) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 組合圖形：L 形（分割法）
      var bigL = H.ri(12, 18), bigW = H.ri(10, 14), cutL = H.ri(5, 8), cutW = H.ri(4, 6);
      var ans = bigL * bigW - cutL * cutW;
      return H.mkQ(1, 'Uzunluğu ' + bigL + ' cm, genişliği ' + bigW + ' cm olan dikdörtgen şeklindeki kartonun bir köşesinden uzunluğu ' + cutL + ' cm, genişliği ' + cutW + ' cm olan küçük bir dikdörtgen kesilip çıkarılıyor. Kalan L şeklindeki kartonun alanı kaç cm²\'dir?',
        ans + ' cm²', [(bigL * bigW) + ' cm²', (bigL * bigW + cutL * cutW) + ' cm²', (ans - cutL) + ' cm²'],
        'Tamamlama yöntemi: Büyük dikdörtgen - Kesilen küçük dikdörtgen = ' + (bigL * bigW) + ' − ' + (cutL * cutW) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 組合圖形：正方形內挖空小正方形（回字形）
      var big = H.ri(10, 16), sm = H.ri(4, 7);
      var ans = big * big - sm * sm;
      return H.mkQ(1, 'Büyük bir karenin kenar uzunluğu ' + big + ' cm\'dir. Tam ortasından kenar uzunluğu ' + sm + ' cm olan küçük bir kare kesilip çıkarılıyor. Kalan dış çerçevenin alanı kaç cm²\'dir?',
        ans + ' cm²', [((big - sm) * (big - sm)) + ' cm²', (big * big + sm * sm) + ' cm²', (big * 4 - sm * 4) + ' cm²'],
        'Dış çerçevenin alanı = ' + big + ' × ' + big + ' − ' + sm + ' × ' + sm + ' = ' + (big * big) + ' − ' + (sm * sm) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T10 梯形倒放（平行的兩條是左右邊）概念
      var top = H.ri(5, 9), bot = top + H.ri(4, 6), h = H.ri(6, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Yatay yerleştirilmiş bir yamuğun birbirine paralel olan sol ve sağ tabanlarının uzunlukları sırasıyla ' + top + ' cm ve ' + bot + ' cm, iki paralel kenar arasındaki yatay uzaklık ise ' + h + ' cm\'dir. Alanı kaç cm²\'dir?',
        area + ' cm²', [((top + bot) * h) + ' cm²', (bot * h) + ' cm²', (area - h) + ' cm²'],
        'Üst taban ve alt taban, birbirine paralel olan karşılıklı kenarlardır; aralarındaki dik uzaklık ise yüksekliktir: (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 組合圖形：兩個梯形對稱拼成六邊形
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), h = H.ri(4, 7);
      var tot = (top + bot) * h; // 2 * ((top+bot)*h/2)
      return H.mkQ(1, 'Bir altıgen, iki özdeş yamuğun alt tabanları boyunca birleştirilmesiyle oluşturulmuştur. Her yamuğun üst tabanı ' + top + ' cm, alt tabanı ' + bot + ' cm, yüksekliği ' + h + ' cm\'dir. Altıgenin toplam alanı kaç cm²\'dir?',
        tot + ' cm²', [Math.round(tot / 2) + ' cm²', (tot * 2) + ' cm²', (bot * h * 2) + ' cm²'],
        'İki özdeş yamuğun alanları toplamı = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 × 2 = (' + top + ' + ' + bot + ') × ' + h + ' = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T12 梯形定義（香港標準：只有一組對邊平行）
      return H.mkQ(1, 'Hong Kong ilkokul matematik müfredatındaki tanıma göre yamuk aşağıdaki özelliklerden hangisine sahiptir?',
        'Yalnızca bir çift karşılıklı kenarı paraleldir', ['İki çift paralel kenarı vardır', 'Dört kenarı da kesinlikle eşittir', 'Kesinlikle iki dik açısı vardır'],
        'Hong Kong müfredatında yamuk, \'yalnızca bir çift karşılıklı kenarı paralel olan\' dörtgen anlamına gelir (paralelkenar yamuk değildir).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 已知面積、上底、下底，反推高（必先乘 2！）
      var top = H.ri(5, 9), bot = top + H.ri(3, 7), h = H.ri(5, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(2, 'Bir yamuğun alanı ' + area + ' cm², üst tabanı ' + top + ' cm, alt tabanı ' + bot + ' cm\'dir. Yüksekliği kaç cm\'dir?',
        h + ' cm', [H.fmt(area / (top + bot), 1) + ' cm', (h * 2) + ' cm', (h + 2) + ' cm'],
        'Yükseklik = Alan × 2 ÷ (Üst taban + Alt taban) = ' + area + ' × 2 ÷ (' + top + ' + ' + bot + ') = ' + (area * 2) + ' ÷ ' + (top + bot) + ' = ' + h + ' cm。',
        { mode: 'fill', trap: 'Yamuğun yüksekliğini bulurken önce 2 ile çarpmayı unutma' });
    },
    function () { // T14 [陷阱] 已知面積、高、下底，反推上底
      var top = H.ri(4, 9), bot = top + H.ri(4, 8), h = H.ri(4, 8);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(2, 'Bir yamuğun alanı ' + area + ' cm², yüksekliği ise ' + h + ' cm, alt tabanı ' + bot + ' cm olduğuna göre üst tabanı kaç cm\'dir?',
        top + ' cm', [Math.max(1, Math.round(area / h - bot)) + ' cm', (top + bot) + ' cm', (top + 2) + ' cm'],
        'Üst taban + Alt taban = ' + area + ' × 2 ÷ ' + h + ' = ' + (top + bot) + ' cm; Üst taban = ' + (top + bot) + ' − ' + bot + ' = ' + top + ' cm。',
        { mode: 'fill', trap: 'Üst tabanı bulurken alt tabanı çıkarmayı veya 2 ile çarpmayı unutma' });
    },
    function () { // T15 [陷阱] 靠牆圍梯形菜園（周界減高得上下底之和！）
      var fence = H.pick([36, 40, 44, 48]), h = H.pick([10, 12, 14]);
      var sumBases = fence - h;
      var area = (sumBases * h) / 2;
      return H.mkQ(2, 'Ali Amca, ' + fence + ' m uzunluğundaki çit ile duvara yaslı dik yamuk şeklinde bir sebze bahçesi çeviriyor (duvar tarafına çit gerekmiyor, duvara dik olan kenar yani yükseklik ' + h + ' m\'dir). Bahçenin alanı kaç metrekaredir?',
        area + ' m²', [((fence * h) / 2) + ' m²', (sumBases * h) + ' m²', ((fence - 2 * h) * h / 2) + ' m²'],
        'Üst taban + Alt taban = Toplam çit uzunluğu - Yükseklik = ' + fence + ' − ' + h + ' = ' + sumBases + ' m; Alan = ' + sumBases + ' × ' + h + ' ÷ 2 = ' + area + ' m²。',
        { mode: 'fill', trap: 'Duvara yaslı yamukta üst ve alt tabanı ayrı ayrı bilmeye gerek yok' });
    },
    function () { // T16 [陷阱] 梯形中剪去最大平行四邊形，求餘下三角形面積
      var top = H.ri(6, 10), bot = top + H.ri(4, 10), h = H.ri(5, 9);
      if (((bot - top) * h) % 2 !== 0) bot += 1;
      var triArea = ((bot - top) * h) / 2;
      return H.mkQ(2, 'Üst tabanı ' + top + ' cm, alt tabanı ' + bot + ' cm, yüksekliği ' + h + ' cm olan bir yamuktan en büyük paralelkenar kesilip çıkarılıyor. Kalan kısmın alanı kaç cm²\'dir?',
        triArea + ' cm²', [(top * h) + ' cm²', (((top + bot) * h) / 2) + ' cm²', ((bot - top) * h) + ' cm²'],
        'En büyük paralelkenarın tabanı = Üst taban ' + top + ' cm, kalan kısım bir üçgendir (taban ' + (bot - top) + ' cm, yüksekliği ' + h + ' cm değildir), alan = (' + bot + ' − ' + top + ') × ' + h + ' ÷ 2 = ' + triArea + ' cm²。',
        { mode: 'fill', trap: 'Yamuktan en büyük paralelkenar kesilince üçgen kalır' });
    },
    function () { // T17 [陷阱] 堆疊原木總數（借用梯形面積公式）
      var top = H.ri(4, 7), layers = H.ri(5, 8), bot = top + layers - 1;
      var tot = ((top + bot) * layers) / 2;
      return H.mkQ(2, 'Bir kereste fabrikası kütükleri yamuk şeklinde istifliyor: En üst sırada ' + top + ' kütük, her alt sırada bir üsttekinden 1 fazla kütük vardır; en alt sırada ' + bot + ' kütük olmak üzere toplam ' + layers + ' sıra vardır. Bu yığında toplam kaç kütük vardır?',
        tot + ' tane', [((top + bot) * layers) + ' tane', (((top + bot) * (layers - 1)) / 2) + ' tane', (tot + layers) + ' tane'],
        'Toplam kütük sayısı = (Üst sıra + Alt sıra) × Sıra sayısı ÷ 2 = (' + top + ' + ' + bot + ') × ' + layers + ' ÷ 2 = ' + tot + ' tane.',
        { mode: 'fill', trap: 'Kütük yığınında sıra sayısını alt sıradan üst sırayı çıkararak yanlış hesaplama' });
    },
    function () { // T18 [陷阱] 兩個正方形並排重疊（扣減重疊區）
      var s1 = H.ri(8, 12), s2 = H.ri(6, 9), ov = H.ri(10, 20);
      var ans = s1 * s1 + s2 * s2 - ov;
      return H.mkQ(2, 'Kenar uzunluğu ' + s1 + ' cm ve kenar uzunluğu ' + s2 + ' cm olan iki kare kâğıt kısmen üst üste gelecek şekilde düz yerleştiriliyor; üst üste gelen kısmın alanı ' + ov + ' cm²\'dir. Masanın üzerinde toplam kaç cm²\'lik alan kaplarlar?',
        ans + ' cm²', [(s1 * s1 + s2 * s2) + ' cm²', (s1 * s1 + s2 * s2 - 2 * ov) + ' cm²', (s1 * s1 + s2 * s2 + ov) + ' cm²'],
        'Kaplanan alan = İki karenin alanları toplamı - Üst üste gelen alan (yalnızca 1 kez çıkarılır) = ' + (s1 * s1) + ' + ' + (s2 * s2) + ' − ' + ov + ' = ' + ans + ' cm²。',
        { mode: 'fill', trap: 'Üst üste gelen şekillerde kaplanan alanı hesaplarken kesişim alanını fazla veya eksik çıkarma' });
    },
    function () { // T19 [高階] 凸字形 / 箭咀組合多邊形面積（列式應用題）
      var bodyL = H.ri(10, 16), bodyW = H.ri(4, 8);
      var headBase = bodyW + H.ri(4, 8), headH = H.ri(6, 10);
      if ((headBase * headH) % 2 !== 0) headH += 1;
      var ans = bodyL * bodyW + (headBase * headH) / 2;
      return H.mkQ(3, '(İşlemli problem) Bir yön oku, dikdörtgen gövde (uzunluk ' + bodyL + ' cm, genişliği ' + bodyW + ' cm) ve ikizkenar üçgen ok ucunun (taban ' + headBase + ' cm, yüksekliği ' + headH + ' cm) üst üste gelmeden birleştirilmesiyle oluşturulmuştur. Tüm yön okunun alanını bulunuz:',
        ans + ' santimetrekare', [(bodyL * bodyW + headBase * headH) + ' santimetrekare', (bodyL * headBase) + ' santimetrekare', (ans - bodyW) + ' santimetrekare'],
        'Dikdörtgen gövde = ' + bodyL + ' × ' + bodyW + ' = ' + (bodyL * bodyW) + ' cm²; Üçgen ok ucu = ' + headBase + ' × ' + headH + ' ÷ 2 = ' + ((headBase * headH) / 2) + ' cm²; Toplam alan = ' + (bodyL * bodyW) + ' + ' + ((headBase * headH) / 2) + ' = ' + ans + ' santimetrekaredir.',
        { mode: 'word', trap: 'Birleşik çokgeni parçaladıktan sonra üçgenin alanını 2\'ye bölmeyi unutma' });
    },
    function () { // T20 [高階] 長方形內剪出梯形＋三角形留白（填補法）
      var L = H.ri(16, 22), W = H.ri(10, 14);
      var top = H.ri(6, 10), bot = L - 2;
      if (((top + bot) * W) % 2 !== 0) bot -= 1;
      var trapA = ((top + bot) * W) / 2;
      var leftA = L * W - trapA;
      return H.mkQ(3, '(İşlemli problem) Uzun kenarı ' + L + ' cm, genişliği ' + W + ' cm olan dikdörtgen bir afişten üst tabanı ' + top + ' cm, alt tabanı ' + bot + ' cm, yüksekliği ' + W + ' cm olan yamuk şeklinde bir desen kesilip çıkarılıyor. Kesildikten sonra kalan artık kâğıdın toplam alanı kaç santimetrekaredir?',
        leftA + ' santimetrekare', [trapA + ' santimetrekare', (L * W - (top + bot) * W) + ' santimetrekare', (leftA + 10) + ' santimetrekare'],
        'Dikdörtgenin alanı = ' + L + ' × ' + W + ' = ' + (L * W) + ' cm²; Yamuğun alanı = (' + top + ' + ' + bot + ') × ' + W + ' ÷ 2 = ' + trapA + ' cm²; kalan = ' + (L * W) + ' − ' + trapA + ' = ' + leftA + ' santimetrekaredir.',
        { mode: 'word', trap: 'Soru kesilen yamuğu değil, kalan artık kâğıdı soruyor' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['tr'];
  B.P5 = B.P5 || {};

  // =========================================================================
  // 13. MATH-P5-13-VOL1：體積（一）：cm³、m³ 與分層點數（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-13-VOL1'] = [
    function () { // T01 1 立方厘米的定義
      return H.mkQ(1, 'Bir kenar uzunluğu kaç olan küp şeklindeki bir bloğun hacmi tam olarak 1 santimetreküptür (1 cm³)?',
        '1 santimetre', ['1 m', '10 cm', '1 milimetre'],
        '1 cm × 1 cm × 1 cm = 1 cm³, bu nedenle bir kenar uzunluğu 1 santimetredir.', { mode: 'mc' });
    },
    function () { // T02 1 立方米的定義
      return H.mkQ(1, 'Bir ayrıtı 1 metre olan büyük küp şeklindeki bir konteynerin hacmi nedir?',
        '1 metreküp (1 m³)', ['1 metrekare (1 m²)', '100 santimetreküp (100 cm³)', '1000 santimetreküp (1000 cm³)'],
        '1 m × 1 m × 1 m = 1 m³ (hacim birimi kare değil küptür).', { mode: 'mc' });
    },
    function () { // T03 選擇合適的體積單位（物件估計）
      var pack = H.pick([
        ['Bir sınıfın hacmi', 'Metreküp (m³)', 'Santimetreküp (cm³)', 'Metrekare (m²)', 'Santimetre (cm)'],
        ['Bir silginin hacmi', 'Santimetreküp (cm³)', 'Metreküp (m³)', 'Santimetrekare (cm²)', 'Milimetre (mm)'],
        ['İki katlı bir otobüsün hacmi', 'Metreküp (m³)', 'Santimetreküp (cm³)', 'Metrekare (m²)', 'Kilometre (km)'],
        ['Bir meyve suyu kutusunun hacmi', 'Santimetreküp (cm³)', 'Metreküp (m³)', 'Santimetrekare (cm²)', 'Metre (m)']
      ]);
      return H.mkQ(1, '"' + pack[0] + '" için aşağıdakilerden hangisi en uygun birimdir?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Büyük hacimler (sınıf, otobüs, konteyner) için metreküp (m³); küçük nesneler (silgi, kalem kutusu, içecek kutusu) için santimetreküp (cm³) kullanılır.', { mode: 'mc' });
    },
    function () { // T04 兩層積木分層點數
      var l1 = H.ri(6, 12), l2 = H.ri(2, l1 - 2), tot = l1 + l2;
      return H.mkQ(1, 'Hacmi 1 cm³ olan birim küplerle bir cisim oluşturuluyor: Alt katta ' + l1 + ' küp, üst katta ' + l2 + ' küp olduğuna göre bu cismin hacmi kaç cm³\'tür?',
        tot + ' cm³', [(l1 * l2) + ' cm³', l1 + ' cm³', (tot + 2) + ' cm³'],
        'Katları toplama: ' + l1 + ' + ' + l2 + ' = ' + tot + ' küp = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T05 三層金字塔形積木點數
      var l1 = H.ri(8, 12), l2 = H.ri(4, 7), l3 = H.ri(1, 3), tot = l1 + l2 + l3;
      return H.mkQ(1, '1 cm³\'lük birim küplerle oluşturulmuş üç katlı bir cisimde alttan üste doğru her katta sırasıyla ' + l1 + ' küp, ' + l2 + ' küp ve ' + l3 + ' küp vardır. Toplam hacim kaç cm³\'tür?',
        tot + ' cm³', [(l1 + l2) + ' cm³', (l1 * 3) + ' cm³', (tot - l3) + ' cm³'],
        'Toplam hacim = ' + l1 + ' + ' + l2 + ' + ' + l3 + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T06 體積守恆（改變形狀不改體積）
      var n = H.ri(12, 24);
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' ile ' + p[1] + ' her biri ' + n + ' adet 1 cm³\'lük küp kullanarak ' + p[0] + ' bir dikdörtgenler prizması, ' + p[1] + ' ise merdiven şekli oluşturdu. Kimin yaptığı cismin hacmi daha büyüktür?',
        'İkisi de aynı, her ikisi de ' + n + ' cm³', [p[0] + ' daha büyük', p[1] + ' daha büyük', 'Karşılaştırılamaz'],
        'Kullanılan 1 cm³\'lük küp sayısı aynı olduğu ve üst üste binmediği sürece, nasıl dizilirse dizilsin hacim her zaman ' + n + ' cm³。', { mode: 'mc' });
    },
    function () { // T07 長方體行列層點數（每層排數 × 層數）
      var r = H.ri(3, 5), c = H.ri(2, 4), h = H.ri(2, 4);
      var tot = r * c * h;
      return H.mkQ(1, '1 cm³\'lük küplerle dikdörtgenler prizması yapılıyor: Her sıraya ' + r + ' küp konuyor, bir kat için ' + c + ' sıra diziliyor ve toplam ' + h + ' kat üst üste konuyor. Hacmi kaç cm³\'tür?',
        tot + ' cm³', [(r * c) + ' cm³', (r + c + h) + ' cm³', (tot + r) + ' cm³'],
        'Her katta ' + r + ' × ' + c + ' = ' + (r * c) + ' küp, toplam ' + h + ' kat = ' + (r * c) + ' × ' + h + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T08 2 cm 邊長小積木拼合（留意每粒不是 1 cm³！）
      var n = H.ri(4, 9);
      var ans = n * 8;
      return H.mkQ(1, 'Her bir küçük küpün hacmi 8 cm³\'tür. Bu küplerden ' + n + ' tanesi birleştirilerek oluşturulan cismin toplam hacmi kaç cm³\'tür?',
        ans + ' cm³', [n + ' cm³', (n * 2) + ' cm³', (n * 4) + ' cm³'],
        'Toplam hacim = ' + n + ' × 8 = ' + ans + ' cm³。', { mode: 'fill' });
    },
    function () { // T09 補齊成大正方體還差多少粒（2×2×2 或 3×3×3）
      var side = H.pick([2, 3]);
      var full = side * side * side;
      var cur = H.ri(Math.floor(full / 2), full - 2);
      var need = full - cur;
      return H.mkQ(1, 'Şu anda ' + cur + ' adet 1 cm³\'lük küçük küp vardır. Bir kenar uzunluğu ' + side + ' cm olan dolu bir büyük küp oluşturmak için en az kaç küp daha eklenmelidir?',
        need + ' tane', [(side * side - cur > 0 ? side * side - cur : need + 3) + ' tane', full + ' tane', (need + 2) + ' tane'],
        'Bir kenarı ' + side + ' cm olan küp için toplam ' + side + ' × ' + side + ' × ' + side + ' = ' + full + ' küp gerekir; eksik olan ' + full + ' − ' + cur + ' = ' + need + ' tanedir.', { mode: 'fill' });
    },
    function () { // T10 比較兩物件體積大小（單位統一）
      var v1 = H.ri(18, 35), v2 = v1 + H.ri(5, 14);
      return H.mkQ(1, 'A cismi ' + v1 + ' adet 1 cm³\'lük küpten, B cismi ise ' + v2 + ' adet 1 cm³\'lük küpten oluşmaktadır. B cisminin hacmi A cisminin hacminden kaç cm³ daha büyüktür?',
        (v2 - v1) + ' cm³', [(v1 + v2) + ' cm³', v2 + ' cm³', (v2 - v1 + 2) + ' cm³'],
        'Fark = ' + v2 + ' − ' + v1 + ' = ' + (v2 - v1) + ' cm³。', { mode: 'fill' });
    },
    function () { // T11 拆開正方體每層相等
      var layer = H.pick([4, 9, 16]), h = H.ri(2, 4);
      var tot = layer * h;
      return H.mkQ(1, 'Dolu bir prizmanın her katı ' + layer + ' adet 1 cm³\'lük küpten oluşmaktadır. Toplam ' + h + ' kat olduğuna göre toplam hacim kaç cm³\'tür?',
        tot + ' cm³', [(layer + h) + ' cm³', layer + ' cm³', (tot + layer) + ' cm³'],
        'Toplam hacim = ' + layer + ' × ' + h + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T12 區分體積與面積概念
      return H.mkQ(1, 'Aşağıdakilerden hangisi bir cismin "hacmi"ni tanımlar?',
        'Kitabın uzayda kapladığı yerin büyüklüğü', ['Kitap kapağının yüzey büyüklüğü', 'Kitap kapağının dört kenarının toplam uzunluğu', 'Kitabın ağırlığı'],
        'Bir cismin uzayda kapladığı yerin büyüklüğüne "hacim" denir; yüzey büyüklüğü alan, dış kenar uzunluğu ise çevredir.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 1 立方米 ＝ 1,000,000 立方厘米（百萬進率大陷阱！）
      var m3 = H.ri(2, 5);
      return H.mkQ(2, m3 + ' metreküp (' + m3 + ' m³) kaç santimetreküpe (cm³) eşittir? (Dikkat: Dönüşüm oranı 100 değildir!)',
        (m3 * 1000000).toLocaleString('en-US') + ' cm³',
        [(m3 * 100).toLocaleString('en-US') + ' cm³', (m3 * 1000).toLocaleString('en-US') + ' cm³', (m3 * 10000).toLocaleString('en-US') + ' cm³'],
        '1 m = 100 cm olduğundan 1 m³ = 100 × 100 × 100 = 1,000,000 cm³\'tür; ' + m3 + ' m³ = ' + (m3 * 1000000).toLocaleString('en-US') + ' cm³。',
        { mode: 'mc', trap: 'Metreküpü santimetreküpe çevirirken yanlışlıkla 100 veya 1000 ile çarpma' });
    },
    function () { // T14 [陷阱] 隱藏底層積木分層點數
      var top = H.ri(2, 4), visibleBase = H.ri(3, 5);
      var base = visibleBase + top; // 頂層下方必有被遮擋的底層積木
      var tot = base + top;
      return H.mkQ(2, '1 cm³\'lük küplerle yapılmış iki katlı dolu bir cisimde (havada duran küp yok): Üst katta ' + top + ' küp vardır; üstten bakıldığında alt katta "üst kat tarafından örtülmemiş" ve görünen ' + visibleBase + ' küp vardır. Bu cismin toplam hacmi kaç cm³\'tür?',
        tot + ' cm³', [(visibleBase + top) + ' cm³', (visibleBase + 2 * top + 1) + ' cm³', (base) + ' cm³'],
        'Üst kattaki ' + top + ' küpün tam altında mutlaka ' + top + ' adet alt kat küpü gizlidir! Bu nedenle alt katta toplam ' + visibleBase + ' + ' + top + ' = ' + base + ' küp vardır, toplam hacim = ' + base + ' + ' + top + ' = ' + tot + ' cm³。',
        { mode: 'fill', trap: 'Üst katın altında gizlenen alt kat küplerini saymayı unutma' });
    },
    function () { // T15 [陷阱] 從大長方體挖空核心（空心框體積）
      var L = 4, W = 4, Hh = H.pick([2, 3]);
      var full = L * W * Hh;
      var hole = 2 * 2 * Hh;
      var ans = full - hole;
      return H.mkQ(2, '4×4× ' + Hh + ' (birim: cm) boyutlarındaki bir dikdörtgenler prizması blok grubunun ortasından üstten alta doğru 2×2× ' + Hh + ' boyutlarında kare bir delik açılıyor. Kalan bloğun hacmi kaç cm³\'tür?',
        ans + ' cm³', [full + ' cm³', (full - 4) + ' cm³', (ans - 4) + ' cm³'],
        'Bütün = 4 × 4 × ' + Hh + ' = ' + full + ' cm³; Çıkarılan = 2 × 2 × ' + Hh + ' = ' + hole + ' cm³; Kalan = ' + full + ' − ' + hole + ' = ' + ans + ' cm³。',
        { mode: 'fill', trap: 'İçi boş delik hacminde yükseklik kat sayısını çarpmayı unutma' });
    },
    function () { // T16 [陷阱] 階梯形立體（3 級台階每級闊度相同）
      var w = H.ri(2, 4);
      var tot = (3 + 2 + 1) * w;
      return H.mkQ(2, '1 cm³\'lük küplerle 3 basamaklı dolu bir merdiven yapılıyor: Her basamağın genişliği ' + w + ' küptür; 1. basamak 1 küp, 2. basamak 2 küp, 3. basamak 3 küp yüksekliğindedir. Toplam hacim kaç cm³\'tür?',
        tot + ' cm³', [(3 * w) + ' cm³', (9 * w) + ' cm³', (tot + w) + ' cm³'],
        'Yandan her dilimde 1 + 2 + 3 = 6 küp vardır, genişlik ' + w + ' dilim olduğuna göre toplam hacim = 6 × ' + w + ' = ' + tot + ' cm³。',
        { mode: 'fill', trap: 'Basamakların içindeki destek küplerini saymayı unutma' });
    },
    function () { // T17 [陷阱] 單位比較（0.5 m³ vs 50,000 cm³）
      return H.mkQ(2, '"0.5 metreküp" ile "50,000 santimetreküp" karşılaştırıldığında hangisinin hacmi daha büyüktür?',
        '0.5 metreküp daha büyüktür', ['50,000 santimetreküp daha büyüktür', 'İkisi birbirine eşittir', 'Karşılaştırılamaz'],
        '0.5 m³ = 0.5 × 1,000,000 = 500,000 cm³\'tür; bu da 50,000 cm³\'ün 10 katıdır!',
        { mode: 'mc', trap: '1 m³ = 100,000 cm³ olduğunu sanma' });
    },
    function () { // T18 [陷阱] 每個小正方體邊長 2 cm（體積是 8 cm³ 而非 2 cm³）
      var cnt = H.ri(5, 11);
      var ans = cnt * 8;
      return H.mkQ(2, 'Toplam ' + cnt + ' adet "kenar uzunluğu 2 cm olan" küçük küp birleştirilerek bir cisim oluşturuluyor. Bu cismin toplam hacmi kaç cm³\'tür? (Her bir küpün hacmine dikkat edin!)',
        ans + ' cm³', [(cnt * 2) + ' cm³', (cnt * 4) + ' cm³', (cnt * 6) + ' cm³'],
        'Kenar uzunluğu 2 cm olan her küpün hacmi = 2 × 2 × 2 = 8 cm³; toplam hacim = ' + cnt + ' × 8 = ' + ans + ' cm³。',
        { mode: 'fill', trap: 'Kenar uzunluğu 2 cm olan küpün hacmini yanlışlıkla 2 veya 4 cm³ hesaplama' });
    },
    function () { // T19 [高階] 已知分層格網頂視高度圖求總體積（列式應用題）
      var a = H.ri(2, 4), b = H.ri(1, 3), c = H.ri(2, 3), d = H.ri(1, 2);
      var sum = a + b + c + d;
      var unitVol = H.pick([1, 8]);
      var side = unitVol === 1 ? 1 : 2;
      var ans = sum * unitVol;
      return H.mkQ(3, '(İşlemli problem) Kenar uzunluğu ' + side + ' cm olan küp şeklindeki bloklar 2×2 kareli bir taban üzerine üst üste diziliyor; dört kareye konan küp sayıları sırasıyla ' + a + ' küp, ' + b + ' küp, ' + c + ' küp ve ' + d + ' adettir. Tüm cismin toplam hacmi kaç santimetreküptür?',
        ans + ' santimetreküp', [sum + ' santimetreküp', (sum * side) + ' santimetreküp', (ans + unitVol) + ' santimetreküp'],
        'Toplam küp sayısı = ' + a + ' + ' + b + ' + ' + c + ' + ' + d + ' = ' + sum + ' adet; Her küpün hacmi = ' + side + ' × ' + side + ' × ' + side + ' = ' + unitVol + ' cm³; Toplam hacim = ' + sum + ' × ' + unitVol + ' = ' + ans + ' santimetreküp.',
        { mode: 'word', trap: 'Çoklu kare yığınında toplam sayıyı tek küp hacmiyle çarpma' });
    },
    function () { // T20 [高階] 補滿 3×3×3 正方體所需積木費用
      var have = H.ri(14, 21), need = 27 - have, price = H.pick([2.5, 3.5, 4.5]);
      var cost = H.rd(need * price, 1);
      return H.mkQ(3, '(İşlemli problem) Emir\'in elinde şu anda ' + have + ' adet 1 cm³\'lük ahşap küp vardır. Bunlara yenilerini ekleyerek içi dolu 3 cm × 3 cm × 3 cm boyutlarında büyük bir küp yapmak istiyor. Her bir ahşap küp ' + price.toFixed(1) + ' TL\'ye satıldığına göre en az kaç TL ödemesi gerekir?',
        H.money(cost), [H.money(H.rd(27 * price, 1)), H.money(H.rd((9 - have > 0 ? 9 - have : need + 2) * price, 1)), H.money(H.rd(have * price, 1))],
        'Büyük küp için toplam 3 × 3 × 3 = 27 küp gerekir; satın alınması gereken küp sayısı 27 - ' + have + ' = ' + need + ' adet; Ücret = ' + need + ' × ' + price.toFixed(1) + ' = ' + H.fmt(cost, 1) + ' TL.',
        { mode: 'word', trap: 'Küpü tamamlamak için farkı bulup birim fiyatla çarpma' });
    }
  ];

  // =========================================================================
  // 14. MATH-P5-14-VOL2：長方體與正方體的體積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-14-VOL2'] = [
    function () { // T01 長方體體積基本計算（附 SVG）
      var L = H.ri(6, 12), W = H.ri(3, 7), Hh = H.ri(4, 8), vol = L * W * Hh;
      return H.mkQ(1, 'Şekle bakarak bu dikdörtgenler prizmasının hacmini hesaplayınız:',
        vol + ' cm³', [(L * W) + ' cm³', ((L + W + Hh) * 4) + ' cm³', (2 * (L * W + W * Hh + L * Hh)) + ' cm³'],
        'Dikdörtgenler prizmasının hacmi = uzunluk × genişlik × yükseklik = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + vol + ' cm³。',
        { mode: 'fill', svg: H.SVG5.cuboid(L, W, Hh, 'cm') });
    },
    function () { // T02 正方體體積基本計算（附 SVG）
      var s = H.ri(3, 9), vol = s * s * s;
      return H.mkQ(1, 'Küp şeklindeki bir hediye kutusunun bir ayrıtı ' + s + ' cm olduğuna göre, hacmi kaç cm³\'tür?',
        vol + ' cm³', [(s * s) + ' cm³', (s * s * 6) + ' cm³', (s * 12) + ' cm³'],
        'Küpün hacmi = ayrıt × ayrıt × ayrıt = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' cm³ (6×ayrıt² ile yüzey alanını veya ayrıt×3 hesaplamayın!).',
        { mode: 'fill', svg: H.SVG5.cuboid(s, s, s, 'cm') });
    },
    function () { // T03 已知底面積與高求體積
      var baseA = H.ri(24, 65), Hh = H.ri(4, 9), vol = baseA * Hh;
      return H.mkQ(1, 'Dikdörtgenler prizması şeklindeki bir su deposunun taban alanı ' + baseA + ' cm², yüksekliği ise ' + Hh + ' cm olduğuna göre, hacmi kaç cm³\'tür?',
        vol + ' cm³', [(baseA + Hh) + ' cm³', (baseA * Hh * 2) + ' cm³', (vol + baseA) + ' cm³'],
        'Hacim = taban alanı × yükseklik = ' + baseA + ' × ' + Hh + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T04 已知體積、長、闊，反推高
      var L = H.ri(6, 10), W = H.ri(4, 7), Hh = H.ri(5, 9), vol = L * W * Hh;
      return H.mkQ(1, 'Dikdörtgenler prizması şeklindeki bir ahşap kutunun hacmi ' + vol + ' cm³, uzunluğu ' + L + ' cm, genişliği ' + W + ' cm\'dir. Yüksekliği kaç cm\'dir?',
        Hh + ' cm', [(vol / L) + ' cm', (Hh + 2) + ' cm', (vol - L * W) + ' cm'],
        'Yükseklik = hacim ÷ uzunluk ÷ genişlik = ' + vol + ' ÷ (' + L + ' × ' + W + ') = ' + vol + ' ÷ ' + (L * W) + ' = ' + Hh + ' cm。', { mode: 'fill' });
    },
    function () { // T05 已知體積與底面積反推高
      var baseA = H.pick([25, 36, 40, 48, 50]), Hh = H.ri(6, 12), vol = baseA * Hh;
      return H.mkQ(1, 'Dikdörtgenler prizması şeklindeki bir tahta blokun hacmi ' + vol + ' cm³, taban alanı ' + baseA + ' cm² olduğuna göre, yüksekliği kaç cm\'dir?',
        Hh + ' cm', [(Hh * 2) + ' cm', (vol - baseA) + ' cm', (Hh + 3) + ' cm'],
        'Yükseklik = hacim ÷ taban alanı = ' + vol + ' ÷ ' + baseA + ' = ' + Hh + ' cm。', { mode: 'fill' });
    },
    function () { // T06 已知正方體體積反推邊長（常見立方數）
      var s = H.pick([3, 4, 5, 6, 7, 10]), vol = s * s * s;
      return H.mkQ(1, 'Bir küpün hacmi ' + vol + ' cm³ olduğuna göre, bir ayrıtı kaç cm\'dir?',
        s + ' cm', [Math.round(vol / 3) + ' cm', (s * s) + ' cm', (s + 1) + ' cm'],
        'Çünkü ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ', bu nedenle küpün bir ayrıtı ' + s + ' cm\'dir (hacmi 3\'e bölmeyin!).', { mode: 'fill' });
    },
    function () { // T07 長方體貨櫃體積（立方米）
      var L = H.ri(5, 10), W = H.ri(2, 4), Hh = H.ri(2, 4), vol = L * W * Hh;
      return H.mkQ(1, 'Dikdörtgenler prizması şeklindeki bir konteynerin uzunluğu ' + L + ' metre, kısa kenarı ' + W + ' metre, yükseklik ' + Hh + ' metre olduğuna göre, hacmi kaç metreküptür?',
        vol + ' m³', [((L + W + Hh) * 4) + ' m³', (L * W) + ' m³', (vol + L) + ' m³'],
        'Hacim = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + vol + ' m³。', { mode: 'fill' });
    },
    function () { // T08 小數邊長長方體體積
      var L = H.pick([4.5, 6.5, 8.5]), W = 4, Hh = H.pick([2.5, 3.5, 5]);
      var vol = H.rd(L * W * Hh, 1);
      return H.mkQ(1, 'Bir dikdörtgenler prizmasının uzunluğu ' + L + ' cm, genişliği ' + W + ' cm, yüksekliği ' + Hh + ' cm olduğuna göre, hacmini bulunuz:',
        H.fmt(vol, 1) + ' cm³', [H.fmt(L * W, 1) + ' cm³', H.fmt(vol * 2, 1) + ' cm³', H.fmt(vol + 10, 1) + ' cm³'],
        'Hacim = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + H.fmt(L * W, 1) + ' × ' + Hh + ' = ' + H.fmt(vol, 1) + ' cm³。', { mode: 'fill' });
    },
    function () { // T09 已知正方體一面面積求體積
      var s = H.ri(4, 9), faceA = s * s, vol = s * s * s;
      return H.mkQ(1, 'Bir küpün bir yüzünün alanı ' + faceA + ' cm² olduğuna göre, hacmi kaç cm³\'tür?',
        vol + ' cm³', [(faceA * 6) + ' cm³', (faceA * 4) + ' cm³', (s * 12) + ' cm³'],
        'Çünkü ' + s + ' × ' + s + ' = ' + faceA + ', dolayısıyla bir ayrıtı ' + s + ' cm; hacim = ' + faceA + ' × ' + s + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T10 體積比較（長方體 vs 正方體）
      var s = 6, L = 8, W = 5, Hh = 5; // 216 vs 200
      var diff = s * s * s - L * W * Hh;
      return H.mkQ(1, 'A küpünün bir ayrıtı ' + s + ' cm, B dikdörtgenler prizmasının uzunluğu ' + L + ' cm, genişliği ' + W + ' cm, yüksekliği ' + Hh + ' cm\'dir. İkisinin hacimleri arasındaki fark kaç cm³\'tür?',
        diff + ' cm³', [(s * s * s) + ' cm³', (L * W * Hh) + ' cm³', (diff + 10) + ' cm³'],
        'A = 6×6×6 = 216 cm³; B = 8×5×5 = 200 cm³; fark = 216 - 200 = ' + diff + ' cm³。', { mode: 'fill' });
    },
    function () { // T11 兩個相同長方體拼合總體積
      var L = H.ri(5, 9), W = H.ri(3, 6), Hh = H.ri(3, 5);
      var tot = 2 * L * W * Hh;
      return H.mkQ(1, 'Uzunluğu ' + L + ' cm, genişliği ' + W + ' cm, yüksekliği ' + Hh + ' cm olan 2 özdeş tuğla birleştirildiğinde toplam hacmi kaç cm³ olur?',
        tot + ' cm³', [(L * W * Hh) + ' cm³', (tot * 2) + ' cm³', (tot + L * W) + ' cm³'],
        'Tek bir tuğlanın hacmi = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + (L * W * Hh) + ' cm³; iki tuğla toplam ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T12 已知正方體底面周界求體積
      var s = H.ri(3, 8), perim = s * 4, vol = s * s * s;
      return H.mkQ(1, 'Bir küpün taban çevresi ' + perim + ' cm olduğuna göre, hacmi kaç cm³\'tür?',
        vol + ' cm³', [(perim * perim * perim) + ' cm³', (s * s) + ' cm³', (vol + s) + ' cm³'],
        'Kenar uzunluğu = ' + perim + ' ÷ 4 = ' + s + ' cm; hacim = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 裝正方體積木（逐邊取整，不可總體積相除！）
      var s = H.pick([2, 3]);
      var nx = H.ri(3, 4), ny = H.ri(2, 3), nz = H.ri(2, 3);
      var L = s * nx + 1, W = s * ny + 1, Hh = s * nz + 1;
      var exact = nx * ny * nz;
      var wrong = Math.floor((L * W * Hh) / (s * s * s));
      if (wrong === exact) wrong = exact + 3;
      return H.mkQ(2, 'Dikdörtgenler prizması şeklindeki bir kutunun iç uzunluğu ' + L + ' cm, genişliği ' + W + ' cm, yüksekliği ' + Hh + ' cm\'dir. İçine bir ayrıtı ' + s + ' cm olan küp bloklardan en fazla kaç tane yerleştirilebilir? (Bloklar kesilemez)',
        exact + ' tane', [wrong + ' tane', (nx * ny) + ' tane', (exact + nx) + ' tane'],
        'Her ayrıt ayrı ayrı tam sayıya yuvarlanmalıdır: uzunluğa ' + nx + ' adet (1 cm artar), genişliğe ' + ny + ' adet, yüksekliğe ' + nz + ' adet yerleştirilebilir; en fazla ' + nx + ' × ' + ny + ' × ' + nz + ' = ' + exact + ' adet sığar (toplam hacmi bölerek hesaplamayın!).',
        { mode: 'fill', trap: 'Küp blok yerleştirirken her ayrıtı ayrı ayrı tam sayıya yuvarlama' });
    },
    function () { // T14 [陷阱] 正方體邊長倍增（體積變 8 倍或 27 倍）
      var k = H.pick([2, 3]);
      var mult = k * k * k;
      return H.mkQ(2, 'Bir küpün ayrıt uzunluğu başlangıçtaki hâlinin ' + k + ' katına çıkarılırsa hacmi başlangıçtaki hacminin kaç katı olur?',
        mult + ' katı', [k + ' katı', (k * k) + ' katı', (k * 6) + ' katı'],
        'Yeni hacim = (' + k + 'a) × (' + k + 'a) × (' + k + 'a) = ' + mult + ' a³, yani başlangıçtakinin ' + mult + ' katı!',
        { mode: 'mc', trap: 'Ayrıt k katına çıkınca hacmin de sadece k katına çıktığını sanma' });
    },
    function () { // T15 [陷阱] 從長方體切出最大正方體，求餘下體積
      var s = H.ri(4, 7), L = s + H.ri(3, 6), W = s + H.ri(1, 3);
      var total = L * W * s, cube = s * s * s, rem = total - cube;
      return H.mkQ(2, 'Uzunluğu ' + L + ' cm, genişliği ' + W + ' cm, yüksekliği ' + s + ' cm olan dikdörtgenler prizması şeklindeki bir tahta bloktan en büyük küp kesilip çıkarılıyor. Kalan tahta blokun hacmi kaç cm³\'tür?',
        rem + ' cm³', [cube + ' cm³', total + ' cm³', (rem - s) + ' cm³'],
        'En büyük küpün ayrıtı en kısa kenarla sınırlıdır: ' + s + ' cm, hacim = ' + s + '³ = ' + cube + ' cm³; Kalan = ' + total + ' − ' + cube + ' = ' + rem + ' cm³。',
        { mode: 'fill', trap: 'En büyük küpün ayrıtını en kısa kenara göre belirleme' });
    },
    function () { // T16 [陷阱] 單位不統一（米與厘米混用求長方體體積）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([20, 30, 40]), H_cm = H.pick([10, 15, 20]);
      var vol = Math.round(L_m * 100) * W_cm * H_cm;
      return H.mkQ(2, 'Dikdörtgenler prizması şeklindeki bir ahşap direğin uzunluğu ' + L_m + ' metre, kısa kenarı ' + W_cm + ' cm, yüksekliği ' + H_cm + ' santimetre olduğuna göre, hacmi kaç santimetreküptür?',
        vol.toLocaleString('en-US') + ' cm³',
        [Math.round(L_m * W_cm * H_cm).toLocaleString('en-US') + ' cm³', (vol / 10).toLocaleString('en-US') + ' cm³', (vol * 10).toLocaleString('en-US') + ' cm³'],
        L_m + ' metre = ' + Math.round(L_m * 100) + ' santimetre; hacim = ' + Math.round(L_m * 100) + ' × ' + W_cm + ' × ' + H_cm + ' = ' + vol.toLocaleString('en-US') + ' cm³。',
        { mode: 'mc', trap: 'Dikdörtgenler prizmasının üç ayrıtının birimlerinin aynı olmaması' });
    },
    function () { // T17 [陷阱] 長方體鐵塊熔鑄成另一長方體（體積守恆反推高）
      var L1 = 12, W1 = 8, H1 = 5; // 480
      var L2 = 10, W2 = 6; // 60 -> H2 = 8
      var scale = H.pick([1, 2]);
      var vol = (L1 * scale) * W1 * H1;
      var h2 = vol / ((L2 * scale) * W2);
      return H.mkQ(2, 'Uzunluğu ' + (L1 * scale) + ' cm, genişliği ' + W1 + ' cm, yüksekliği ' + H1 + ' cm olan dikdörtgenler prizması şeklindeki oyun hamuru, yeniden şekillendirilerek uzunluğu ' + (L2 * scale) + ' cm, genişliği ' + W2 + ' cm olan bir dikdörtgenler prizması yapılıyor. Yeni dikdörtgenler prizmasının yüksekliği kaç cm\'dir?',
        h2 + ' cm', [H1 + ' cm', (h2 + 2) + ' cm', (h2 * 2) + ' cm'],
        'Hacim değişmez = ' + (L1 * scale) + ' × ' + W1 + ' × ' + H1 + ' = ' + vol + ' cm³; yeni yükseklik = ' + vol + ' ÷ (' + (L2 * scale) + ' × ' + W2 + ') = ' + h2 + ' cm。',
        { mode: 'fill', trap: 'Hacim korunumundan yüksekliği bulma' });
    },
    function () { // T18 [陷阱] 無蓋厚木箱容量（高只減 1 倍厚度！）
      var t = 1;
      var L = H.ri(12, 18), W = H.ri(10, 14), Hh = H.ri(8, 12);
      var inL = L - 2 * t, inW = W - 2 * t, inH = Hh - t;
      var cap = inL * inW * inH;
      return H.mkQ(2, 'Üstü açık kalın ahşap bir dikdörtgenler prizması kutunun dıştan ölçülen uzunluğu ' + L + ' cm, genişliği ' + W + ' cm, yüksekliği ' + Hh + ' cm, tahta kalınlığı ' + t + ' cm\'dir. Bu kutunun iç kapasitesi kaç cm³\'tür?',
        cap + ' cm³',
        [(inL * inW * (Hh - 2 * t)) + ' cm³', (L * W * Hh) + ' cm³', ((L - t) * (W - t) * (Hh - t)) + ' cm³'],
        'İç uzunluk = ' + L + ' − 2 = ' + inL + ' cm, iç genişlik = ' + W + ' − 2 = ' + inW + ' cm; üstü açık olduğu için iç yükseklikten yalnızca tabandaki 1 kat kalınlık çıkarılır: ' + Hh + ' − 1 = ' + inH + ' cm; kapasite = ' + inL + ' × ' + inW + ' × ' + inH + ' = ' + cap + ' cm³。',
        { mode: 'fill', trap: 'Üstü açık kalın kutuda yükseklikten yalnızca 1 kalınlık çıkarma' });
    },
    function () { // T19 [高階] 組合 L 形立體體積（分割法 / 填補法，列式應用題）
      var bigL = H.ri(10, 14), bigW = H.ri(6, 8), bigH = H.ri(7, 10);
      var cutL = H.ri(4, 6), cutH = H.ri(3, 5);
      var ans = bigL * bigW * bigH - cutL * bigW * cutH;
      return H.mkQ(3, '(İşlemli problem) L şeklindeki dolu bir taş heykel, uzunluğu ' + bigL + ' cm, genişliği ' + bigW + ' cm, yüksekliği ' + bigH + ' cm olan büyük bir dikdörtgenler prizmasının üst bir yanından, uzunluğu ' + cutL + ' cm, genişliği ' + bigW + ' cm, yüksekliği ' + cutH + ' cm olan küçük bir dikdörtgenler prizması kesilip çıkarılmış gibi düşünülebilir. Heykelin hacmini bulunuz:',
        ans + ' santimetreküp', [(bigL * bigW * bigH) + ' santimetreküp', (bigL * bigW * bigH + cutL * bigW * cutH) + ' santimetreküp', (ans - cutL * cutH) + ' santimetreküp'],
        'Tamamlama yöntemi: büyük prizma - kesilen küçük prizma = ' + bigL + ' × ' + bigW + ' × ' + bigH + ' − ' + cutL + ' × ' + bigW + ' × ' + cutH + ' = ' + (bigL * bigW * bigH) + ' − ' + (cutL * bigW * cutH) + ' = ' + ans + ' santimetreküp.',
        { mode: 'word', trap: 'Bileşik üç boyutlu şekillerde tamamlama ve çıkarma' });
    },
    function () { // T20 [高階] 長方體切割增減高反推原體積
      var s = H.ri(5, 8), dh = H.ri(3, 5), dVol = s * s * dh;
      var origH = s + dh, origVol = s * s * origH;
      return H.mkQ(3, '(İşlemli problem) Kare tabanlı bir dikdörtgenler prizmasının yüksekliği ' + dh + ' cm kısaltıldığında tam olarak bir ayrıtı ' + s + ' cm olan bir küp oluyor. Başlangıçtaki bu dikdörtgenler prizmasının hacmi kaç santimetreküptür?',
        origVol + ' santimetreküp', [(s * s * s) + ' santimetreküp', dVol + ' santimetreküp', (origVol + s * s) + ' santimetreküp'],
        'Başlangıçtaki prizmanın taban ayrıtlarının ikisi de ' + s + ' cm, başlangıçtaki yükseklik = ' + s + ' + ' + dh + ' = ' + origH + ' cm; başlangıçtaki hacim = ' + s + ' × ' + s + ' × ' + origH + ' = ' + origVol + ' santimetreküp.',
        { mode: 'word', trap: 'Önce başlangıçtaki yüksekliği bulup sonra hacmi hesaplama' });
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
      return H.mkQ(1, 'Şekildeki küp açınımını inceleyiniz. Küp hâline getirildiğinde "' + letters[2] + '" yüzünün karşısındaki yüz hangisidir?',
        letters[4], [letters[0], letters[1], letters[3]],
        'Aynı doğrultuda arada bir kare bulunan yüzler karşılıklıdır: "' + letters[2] + '\' ile \'' + letters[4] + '" ile arada "' + letters[3] + '" bulunduğundan karşılıklı yüzlerdir.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T02 1-4-1 上下蓋找對面（SVG）
      var nums = H.shuffle(['1', '2', '3', '4', '5', '6']);
      var cells = [
        { r: 0, c: 0, t: nums[0] },
        { r: 1, c: 0, t: nums[1] }, { r: 1, c: 1, t: nums[2] }, { r: 1, c: 2, t: nums[3] }, { r: 1, c: 3, t: nums[4] },
        { r: 2, c: 2, t: nums[5] }
      ];
      return H.mkQ(1, 'Şekildeki küp açınımını inceleyiniz. Küp hâline getirildiğinde "' + nums[0] + '" yüzünün karşısındaki yüz hangisidir?',
        nums[5], [nums[1], nums[2], nums[4]],
        '1-4-1 tipi açınımda en üst ve en alt satırdaki iki yüz (' + nums[0] + ' ve ' + nums[5] + ') katlandığında mutlaka alt ve üst karşılıklı yüzler olur.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T03 正方體基本性質（面、棱、頂點）
      return H.mkQ(1, 'Bir küpün toplam kaç yüzü, kaç ayrıtı ve kaç köşesi vardır?',
        '6 yüz, 12 ayrıt, 8 köşe',
        ['6 yüz, 8 ayrıt, 12 köşe', '8 yüz, 12 ayrıt, 6 köşe', '6 yüz, 12 ayrıt, 6 köşe'],
        'Hem küpün hem de dikdörtgenler prizmasının 6 yüzü, 12 ayrıtı ve 8 köşesi vardır.', { mode: 'mc' });
    },
    function () { // T04 長方體的面的形狀
      return H.mkQ(1, 'Dikdörtgenler prizmasının 6 yüzüyle ilgili aşağıdaki ifadelerden hangisi "doğru"dur?',
        'En fazla 2 karşılıklı yüzü kare, diğer 4 yüzü dikdörtgen olabilir',
        ['6 yüzünün tamamı kesinlikle farklı dikdörtgenlerdir', 'En fazla yalnızca 1 yüzü kare olabilir', 'Tam olarak 4 yüzü kare, 2 yüzü dikdörtgen olabilir'],
        'Bir dikdörtgenler prizmasının 6 yüzünün tamamı dikdörtgen olabilir ya da 2 karşılıklı yüzü kare, 4 yan yüzü eş dikdörtgen olabilir; 4 yüzü kare olursa mecburen küp olur (6 yüzü de kare).', { mode: 'mc' });
    },
    function () { // T05 正方體棱長總和
      var s = H.ri(4, 15);
      return H.mkQ(1, 'Bir ayrıtı ' + s + ' santimetre olan küp şeklinde bir tel iskelet yapmak için en az kaç santimetre tel gerekir?',
        (s * 12) + ' santimetre', [(s * 6) + ' santimetre', (s * 8) + ' santimetre', (s * 4) + ' santimetre'],
        'Küpün eşit uzunlukta 12 ayrıtı vardır; toplam uzunluk = ' + s + ' × 12 = ' + (s * 12) + ' santimetredir.', { mode: 'fill' });
    },
    function () { // T06 長方體棱長總和
      var L = H.ri(7, 14), W = H.ri(4, 6), Hh = H.ri(3, 5);
      var tot = 4 * (L + W + Hh);
      return H.mkQ(1, 'Pipet ve oyun hamuru kullanarak uzunluğu ' + L + ' cm, genişliği ' + W + ' cm, yüksekliği ' + Hh + ' cm olan dikdörtgenler prizması şeklinde bir iskelet yapılıyor. Tüm ayrıtların toplam uzunluğu kaç cm\'dir?',
        tot + ' cm', [((L + W + Hh) * 2) + ' cm', (L + W + Hh) + ' cm', (L * W * Hh) + ' cm'],
        'Dikdörtgenler prizmasının uzunluk, genişlik ve yükseklik ayrıtlarından dörder tane vardır: toplam uzunluk = (' + L + ' + ' + W + ' + ' + Hh + ') × 4 = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T07 2-3-1 型展開圖找對面（SVG）
      var ch = H.shuffle(['A', 'B', 'C', 'D', 'E', 'F']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] }, { r: 1, c: 3, t: ch[4] },
        { r: 2, c: 2, t: ch[5] }
      ];
      return H.mkQ(1, 'Şekildeki 2-3-1 tipi küp açınımını inceleyiniz. Küp hâline getirildiğinde "' + ch[2] + '" yüzünün karşısındaki yüz hangisidir?',
        ch[4], [ch[0], ch[1], ch[3]],
        'Orta sıradaki yatay "' + ch[2] + ', ' + ch[3] + ', ' + ch[4] + '" içinde aralarında bir kare bulunan "' + ch[2] + '\' ile \'' + ch[4] + '" karşılıklı yüzlerdir.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T08 2-2-2 階梯形展開圖找對面（SVG）
      var ch = H.shuffle(['Doğu', 'Güney', 'Batı', 'Kuzey', 'Üst', 'Alt']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] },
        { r: 2, c: 2, t: ch[4] }, { r: 2, c: 3, t: ch[5] }
      ];
      return H.mkQ(1, 'Şekilde 2-2-2 merdiven tipi küp açınımı verilmiştir. Küp hâline getirildiğinde "' + ch[0] + '" yüzünün karşısındaki yüz hangisidir?',
        ch[3], [ch[1], ch[2], ch[5]],
        'Merdiven tipinde Z kuralı uç eşleştirmesine göre: "' + ch[0] + '" ile "' + ch[3] + '", "' + ch[1] + '" ile "' + ch[4] + '", "' + ch[2] + '" ile "' + ch[5] + '"。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T09 正方體展開圖共有多少種（冷知識基礎）
      return H.mkQ(1, 'Döndürme ve yansımalar aynı sayıldığında, bir küpün toplam kaç farklı açınımı vardır?',
        '11 çeşit', ['6 yol', '8 çeşit', '12 çeşit'],
        'Küpün toplam 11 farklı açınımı vardır: 1-4-1 tipi (6 çeşit), 2-3-1 tipi (3 çeşit), 2-2-2 tipi (1 çeşit), 3-3 tipi (1 çeşit).', { mode: 'mc' });
    },
    function () { // T10 已知正方體棱長總和反推邊長
      var s = H.ri(4, 12), tot = s * 12;
      return H.mkQ(1, 'Uzunluğu ' + tot + ' cm uzunluğundaki bir tel tam olarak küp şeklinde bir iskelete bükülüyor. Bu küpün bir ayrıtı kaç cm\'dir?',
        s + ' cm', [(tot / 6) + ' cm', (tot / 4) + ' cm', (tot / 8) + ' cm'],
        'Küpün 12 ayrıtı vardır; bir ayrıtı = ' + tot + ' ÷ 12 = ' + s + ' cm。', { mode: 'fill' });
    },
    function () { // T11 正方體與長方體的包含關係
      return H.mkQ(1, 'Küp ile dikdörtgenler prizması arasındaki ilişkiyle ilgili aşağıdaki ifadelerden hangisi "doğru"dur?',
        'Küp, özel bir dikdörtgenler prizmasıdır', ['Dikdörtgenler prizması, özel bir küptür', 'Küpün ayrıt sayısı dikdörtgenler prizmasından fazladır', 'Küpün köşe sayısı dikdörtgenler prizmasından azdır'],
        'Küp, dikdörtgenler prizmasının tüm koşullarını sağlar (6 dikdörtgensel yüz, karşılıklı yüzler eş) ve uzunluk = genişlik = yükseklik olduğundan küp özel bir dikdörtgenler prizmasıdır.', { mode: 'mc' });
    },
    function () { // T12 長方體組裝所需長短竹籤
      var L = H.ri(8, 12), W = H.ri(5, 7), Hh = H.ri(3, 4);
      return H.mkQ(1, 'Çubuklarla uzunluğu ' + L + ' cm, genişliği ' + W + ' cm, yüksekliği ' + Hh + ' cm olan bir dikdörtgenler prizması yapmak için üç farklı uzunluktaki çubuklardan kaçar adet gerekir?',
        'Her birinden 4 adet, toplam 12 adet', ['Her birinden 2 adet, toplam 6 adet', 'Her birinden 3 adet, toplam 9 adet', 'Her birinden 6 adet, toplam 18 adet'],
        'Dikdörtgenler prizmasının birbirine paralel 3 ayrıt grubu (uzunluk, genişlik, yükseklik) vardır; her grupta 4\'er tane olmak üzere toplam 12 ayrıt bulunur.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 判別「田字格 / 一線超 4 格」無效假展開圖（SVG）
      var cells = [
        { r: 0, c: 0, t: '1' }, { r: 0, c: 1, t: '2' },
        { r: 1, c: 0, t: '3' }, { r: 1, c: 1, t: '4' }, { r: 1, c: 2, t: '5' }, { r: 1, c: 3, t: '6' }
      ];
      return H.mkQ(2, 'Şekildeki yapı 6 eş kareden oluşmaktadır. Tam bir küp oluşturacak şekilde katlanabilir mi? Neden?',
        'Katlanamaz, çünkü şekilde 2×2\'lik bir kare blok oluştuğu için yüzler üst üste biner',
        ['Katlanabilir, çünkü tam olarak 6 kare vardır', 'Hayır, çünkü bir yüz eksik', 'Evet, katlandığında 1 ile 6 karşılıklı olur'],
        '"2×2 kare", "U şekli" veya "tek sırada 5 kare" içeren şekillerde katlandığında yüzler mutlaka üst üste biner, küp oluşturulamaz!',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells), trap: '2×2 kare içeren geçersiz küp açınımını ayırt etme' });
    },
    function () { // T14 [陷阱] 骰子對面之和等於 7（附展開圖 SVG）
      var cells = [
        { r: 0, c: 1, t: '2' },
        { r: 1, c: 0, t: '1' }, { r: 1, c: 1, t: '3' }, { r: 1, c: 2, t: '?' }, { r: 1, c: 3, t: '4' },
        { r: 2, c: 1, t: '5' }
      ];
      return H.mkQ(2, 'Standart bir zarda karşılıklı iki yüzün nokta toplamı her zaman 7\'dir. Şekildeki açınıma göre "?" işaretli yüze hangi sayı yazılmalıdır?',
        '6', ['1', '4', '2'],
        '"?" ile "1" yatay sırada aralarında bir kare olacak şekilde karşılıklı yüzlerdir, dolayısıyla "?" = 7 - 1 = 6.',
        { mode: 'fill', svg: H.SVG5.cubeNet(cells), trap: 'Karşılıklı yüzlerin toplamı 7 kuralıyla akıl yürütme' });
    },
    function () { // T15 [陷阱] 無蓋正方體紙盒（只有 5 個面，附展開圖找底面）
      var ch = H.shuffle(['A', 'B', 'C', 'D', 'E']);
      var cells = [
        { r: 0, c: 1, t: ch[0] },
        { r: 1, c: 0, t: ch[1] }, { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] },
        { r: 2, c: 1, t: ch[4] }
      ];
      return H.mkQ(2, 'Şekildeki, "kapaksız" bir küp kutunun açınımıdır (artı şeklinde 5 kare). Katlandığında hangi yüz "taban" (karşısı olmayan yüz) olur?',
        ch[2], [ch[0], ch[1], ch[4]],
        ch[0] + ' ↔ ' + ch[4] + '，' + ch[1] + ' ↔ ' + ch[3] + ', tam ortadaki "' + ch[2] + '" yüzünün karşısı yoktur, kapaksız kutunun tabanıdır!',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells), trap: 'Kapaksız küpte tek kalan tabanı bulma' });
    },
    function () { // T16 [陷阱] 已知長方體棱長總和、長、闊，反推高（忘先除 4！）
      var L = H.ri(9, 14), W = H.ri(5, 8), Hh = H.ri(4, 7);
      var tot = 4 * (L + W + Hh);
      return H.mkQ(2, 'Boyutları ' + tot + ' cm uzunluğundaki tel ile tam bir dikdörtgenler prizması iskeleti yapılıyor. Uzunluğu ' + L + ' cm, genişliği ' + W + ' cm\'dir. Yüksekliği kaç cm\'dir?',
        Hh + ' cm', [(tot - L - W) + ' cm', (Hh * 4) + ' cm', (Hh + 2) + ' cm'],
        'Bir grup (uzunluk + genişlik + yükseklik) = ' + tot + ' ÷ 4 = ' + (L + W + Hh) + ' cm; yükseklik = ' + (L + W + Hh) + ' − ' + L + ' − ' + W + ' = ' + Hh + ' cm (En sık hata: önce 4\'e bölmeyi unutmak!).',
        { mode: 'fill', trap: 'Dikdörtgenler prizması toplam ayrıt uzunluğundan yükseklik bulurken önce 4\'e bölmeyi unutma' });
    },
    function () { // T17 [陷阱] 長方體絲帶十字包裝打結長度
      var L = H.ri(14, 20), W = H.ri(10, 14), Hh = H.ri(6, 10), bow = H.pick([20, 25, 30]);
      var tot = 2 * L + 2 * W + 4 * Hh + bow;
      return H.mkQ(2, 'Uzunluğu ' + L + ' cm, genişliği ' + W + ' cm, yüksekliği ' + Hh + ' cm olan dikdörtgenler prizması şeklindeki hediye kutusu artı (+) şeklinde kurdeleyle bağlanıyor (alt ve üst yüzde birer artı oluşturacak şekilde). Fiyonk için ayrıca ' + bow + ' cm kurdele kullanıldığına göre toplam kaç cm kurdele gerekir?',
        tot + ' cm', [(2 * (L + W + Hh) + bow) + ' cm', (4 * (L + W + Hh) + bow) + ' cm', (2 * L + 2 * W + 4 * Hh) + ' cm'],
        'Artı şeklinde bağlamada 2 uzunluk, 2 genişlik ve 4 yükseklikten geçilir! Toplam uzunluk = 2× ' + L + ' + 2×' + W + ' + 4×' + Hh + ' + ' + bow + ' = ' + tot + ' cm。',
        { mode: 'fill', trap: 'Hediye kutusunu artı şeklinde kurdeleyle bağlarken yüksekliğin 4 kez geçilmesi' });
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
      return H.mkQ(2, 'Şekildeki küp açınımı katlanıp küp yapıldığında "' + ch[0] + '" yüzünün karşısındaki yüz hangisidir?',
        ch[3], [ch[1], ch[2], ch[5]],
        'Önce dikey sıradaki karşılıklı yüzleri eşleştirin: ' + ch[2] + ' ↔ ' + ch[4] + '; üst ve alt kanatlar: ' + ch[1] + ' ↔ ' + ch[5] + '; geriye kalan ' + ch[0] + ' kesinlikle karşısındadır: ' + ch[3] + '。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells2), trap: 'Z kuralı ile karşılıklı yüzleri bulma' });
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
      return H.mkQ(3, '(İşlemli problem) Uzunluğu ' + pack[0] + ' cm, genişliği ' + pack[1] + ' cm, yüksekliği ' + pack[2] + ' cm olan dikdörtgenler prizması şeklindeki tel iskelet sökülüyor ve telin tamamı yeniden bükülerek bir küp iskeleti yapılıyor. Bu küp iskeletinin hacmi kaç santimetreküptür?',
        vol + ' santimetreküp', [(pack[0] * pack[1] * pack[2]) + ' santimetreküp', (tot) + ' santimetreküp', (s * s * 6) + ' santimetreküp'],
        'Toplam tel uzunluğu = (' + pack[0] + ' + ' + pack[1] + ' + ' + pack[2] + ') × 4 = ' + tot + ' cm; küpün bir ayrıtı = ' + tot + ' ÷ 12 = ' + s + ' cm; küpün hacmi = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' santimetreküp.',
        { mode: 'word', trap: 'Ayrıt uzunluğunun korunumu (hacmin değil) ile yeni hacmi bulma' });
    },
    function () { // T20 [高階] 6 張卡紙選配砌長方體（表面配對推理）
      var L = H.ri(8, 12), W = H.ri(5, 7), Hh = H.ri(3, 4);
      var surf = 2 * (L * W + W * Hh + L * Hh);
      return H.mkQ(3, '(İşlemli problem) Görsel sanatlar dersinde uzunluğu ' + L + ' cm, genişliği ' + W + ' cm, yüksekliği ' + Hh + ' cm olan kapaklı bir dikdörtgenler prizması karton kutu yapılacaktır (ek yerleri hariç). Açınımı kesmek için en az kaç santimetrekare karton gerekir?',
        surf + ' santimetrekare', [(L * W + W * Hh + L * Hh) + ' santimetrekare', (L * W * Hh) + ' santimetrekare', (surf - L * W) + ' santimetrekare'],
        '6 yüz ikişer ikişer eşittir: Alan = (' + L + ' × ' + W + ' + ' + W + ' × ' + Hh + ' + ' + L + ' × ' + Hh + ') × 2 = (' + (L * W) + ' + ' + (W * Hh) + ' + ' + (L * Hh) + ') × 2 = ' + surf + ' santimetrekaredir.',
        { mode: 'word', trap: 'Dikdörtgenler prizması açınımının toplam alanında 2 ile çarpmayı unutma' });
    }
  ];

  // =========================================================================
  // 16. MATH-P5-16-PRISMPYR：角柱與角錐的頂點、棱和面（20 種題型）
  // =========================================================================
  var PRISM_NAMES = { 3: 'üçgen', 4: 'dörtgen', 5: 'beşgen', 6: 'altıgen', 7: 'yedigen', 8: 'sekizgen', 9: 'dokuzgen', 10: 'ongen' };

  B.P5['MATH-P5-16-PRISMPYR'] = [
    function () { // T01 n 角柱的頂點數（2n）
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Bir "' + PRISM_NAMES[n] + ' prizma"da toplam kaç köşe vardır?',
        (2 * n) + ' tane', [(n + 1) + ' tane', (3 * n) + ' tane', (n + 2) + ' tane'],
        'n-gen prizmanın alt ve üst tabanında n\'er köşe vardır, toplam 2n = 2 × ' + n + ' = ' + (2 * n) + ' köşe.', { mode: 'fill' });
    },
    function () { // T02 n 角柱的棱數（3n）
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Bir "' + PRISM_NAMES[n] + ' prizma"da toplam kaç ayrıt vardır?',
        (3 * n) + ' tane', [(2 * n) + ' tane', (n + 2) + ' tane', (3 * n + 1) + ' tane'],
        'n-gen prizmada üst tabanda n, alt tabanda n ve yanlarda n ayrıt vardır, toplam 3n = 3 × ' + n + ' = ' + (3 * n) + ' ayrıt.', { mode: 'fill' });
    },
    function () { // T03 n 角柱的面數（n + 2）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Bir "' + PRISM_NAMES[n] + ' prizma"da toplam kaç yüz vardır?',
        (n + 2) + ' tane', [(n + 1) + ' tane', (2 * n) + ' tane', n + ' tane'],
        'n-gen prizmada 2 taban + n yan yüz = ' + n + ' + 2 = ' + (n + 2) + ' yüz.', { mode: 'fill' });
    },
    function () { // T04 n 角錐的頂點數（n + 1）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Bir "' + PRISM_NAMES[n] + ' piramit"te toplam kaç köşe vardır?',
        (n + 1) + ' tane', [(2 * n) + ' tane', n + ' tane', (n + 2) + ' tane'],
        'n-gen piramitte tabanda n köşe + tepede 1 köşe = ' + n + ' + 1 = ' + (n + 1) + ' köşe.', { mode: 'fill' });
    },
    function () { // T05 n 角錐的棱數（2n）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Bir "' + PRISM_NAMES[n] + ' piramit"te toplam kaç ayrıt vardır?',
        (2 * n) + ' tane', [(3 * n) + ' tane', (n + 1) + ' tane', (2 * n + 1) + ' tane'],
        'n-gen piramitte tabanda n kenar + yanlarda n ayrıt = 2 × ' + n + ' = ' + (2 * n) + ' ayrıt.', { mode: 'fill' });
    },
    function () { // T06 n 角錐的面數（n + 1）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Bir "' + PRISM_NAMES[n] + ' piramit"te toplam kaç yüz vardır?',
        (n + 1) + ' tane', [(n + 2) + ' tane', (2 * n) + ' tane', n + ' tane'],
        'n-gen piramitte 1 taban + n üçgensel yan yüz = ' + n + ' + 1 = ' + (n + 1) + ' yüz.', { mode: 'fill' });
    },
    function () { // T07 角柱側面的形狀
      return H.mkQ(1, 'Tüm dik prizmaların "yan yüzleri" hangi şekildedir?',
        'Dikdörtgen (veya kare)', ['Üçgen', 'Yamuk', 'Daire'],
        'Dik prizmaların tüm yan yüzleri dikdörtgendir (özel durumda karedir), tüm piramitlerin yan yüzleri ise üçgendir.', { mode: 'mc' });
    },
    function () { // T08 角錐側面的形狀
      return H.mkQ(1, 'Tüm piramitlerin "yan yüzleri" hangi şekildedir?',
        'Üçgen', ['Dikdörtgen', 'Paralelkenar', 'Beşgen'],
        'Piramidin yan yüzlerinin tamamı tek bir tepe noktasında birleşir, bu nedenle her yan yüz mutlaka üçgendir.', { mode: 'mc' });
    },
    function () { // T09 由面數反推幾角柱
      var n = H.ri(4, 9);
      return H.mkQ(1, 'Bir prizmanın toplam ' + (n + 2) + ' yüzü vardır; bu nasıl bir prizmadır?',
        PRISM_NAMES[n] + ' prizma', [PRISM_NAMES[Math.min(10, n + 1)] + ' prizma', PRISM_NAMES[n - 1] + ' prizma', PRISM_NAMES[n] + ' piramit'],
        'Prizmanın yüz sayısı = n + 2 olduğundan taban kenar sayısı n = ' + (n + 2) + ' − 2 = ' + n + ', yani ' + PRISM_NAMES[n] + ' prizmadır.', { mode: 'mc' });
    },
    function () { // T10 由棱數反推幾角錐
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Bir piramidin toplam ' + (2 * n) + ' ayrıtı vardır; bu nasıl bir piramittir?',
        PRISM_NAMES[n] + ' piramit', [PRISM_NAMES[Math.min(10, n + 1)] + ' piramit', PRISM_NAMES[Math.max(3, n - 1)] + ' piramit', PRISM_NAMES[n] + ' prizma'],
        'Piramidin ayrıt sayısı = 2n olduğundan taban kenar sayısı n = ' + (2 * n) + ' ÷ 2 = ' + n + ', yani ' + PRISM_NAMES[n] + ' piramittir.', { mode: 'mc' });
    },
    function () { // T11 由總棱數反推幾角柱
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Bir prizmanın toplam ' + (3 * n) + ' ayrıtı vardır; bu prizmanın tabanı nasıl bir çokgendir?',
        n + ' kenarlı çokgen', [(n + 2) + ' kenarlı çokgen', (n - 1) + ' kenarlı çokgen', (2 * n) + ' kenarlı çokgen'],
        'Prizmanın ayrıt sayısı = 3n, taban kenar sayısı = ' + (3 * n) + ' ÷ 3 = ' + n + ', yani ' + n + ' kenarlı çokgendir.', { mode: 'mc' });
    },
    function () { // T12 由頂點數反推幾角柱
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Bir prizmanın toplam ' + (2 * n) + ' köşesi vardır; toplam kaç yüzü vardır?',
        (n + 2) + ' tane', [(n + 1) + ' tane', (2 * n) + ' tane', (3 * n) + ' tane'],
        'Köşe sayısı = 2n → n = ' + n + '; yüz sayısı = n + 2 = ' + (n + 2) + ' tane vardır.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 唯一「所有面都是三角形」的立體（三角錐）
      return H.mkQ(2, 'Aşağıdaki geometrik cisimlerden hangisinin "tüm yüzleri (tabanı dâhil)" üçgendir?',
        'Üçgen piramit', ['Üçgen prizma', 'Dörtgen piramit', 'Dörtgen prizma'],
        'Üçgen piramidin tabanı ve 3 yan yüzü tamamen üçgendir (toplam 4 üçgensel yüz); dörtgen piramidin tabanı dörtgendir, üçgen prizmanın yan yüzleri ise dikdörtgendir.',
        { mode: 'mc', trap: 'Üçgen prizma ile üçgen piramidin yüz şekillerini karıştırma' });
    },
    function () { // T14 [陷阱] 歐拉公式／性質排除（角柱總棱數必是 3 的倍數）
      var bad = H.pick([13, 14, 16, 17, 19, 20]);
      return H.mkQ(2, 'Aşağıdaki sayılardan hangisi hiçbir prizmanın toplam ayrıt sayısı "olamaz"?',
        bad + ' tane', ['12 tane', '15 ayrıt', '18 ayrıt'],
        'Herhangi bir n-gen prizmanın toplam ayrıt sayısı 3n\'dir, yani mutlaka 3\'ün katıdır; oysa ' + bad + ' 3\'e tam bölünmez!',
        { mode: 'mc', trap: 'Prizmanın ayrıt sayısı mutlaka 3\'ün katıdır' });
    },
    function () { // T15 [陷阱] 角錐的頂點數 ＝ 面數（獨特規律！）
      var v = H.ri(5, 10);
      return H.mkQ(2, 'Bir geometrik cismin ' + v + ' yüzü ve ' + v + ' köşesi vardır (yüz sayısı ile köşe sayısı eşittir). Bu nasıl bir cisimdir?',
        PRISM_NAMES[v - 1] + ' piramit', [PRISM_NAMES[v] + ' piramit', PRISM_NAMES[v - 2] + ' prizma', PRISM_NAMES[v - 1] + ' prizma'],
        'Yalnızca piramitlerin yüz sayısı (n + 1) ile köşe sayısı (n + 1) eşittir! n = ' + v + ' − 1 = ' + (v - 1) + ', dolayısıyla ' + PRISM_NAMES[v - 1] + ' piramittir.',
        { mode: 'mc', trap: 'Piramitte yüz sayısı köşe sayısına eşittir (1 çıkararak taban kenarını bulma)' });
    },
    function () { // T16 [陷阱] 用膠泥球（頂點）與竹籤（棱）做模型
      var n = H.ri(4, 7), isPrism = H.ri(0, 1) === 1;
      var balls = isPrism ? 2 * n : n + 1;
      var sticks = isPrism ? 3 * n : 2 * n;
      var name = PRISM_NAMES[n] + (isPrism ? 'prizma' : 'piramit');
      return H.mkQ(2, 'El işi dersinde köşeler için oyun hamuru topları, ayrıtlar için çubuklar kullanılarak bir "' + name + '" iskeleti yapılacaktır. Toplam kaç adet oyun hamuru topu ve çubuk gerekir?',
        (balls + sticks) + ' adet', [sticks + ' adet', balls + ' adet', (balls + sticks + n) + ' adet'],
        name + ' Gereken oyun hamuru topu (köşe) ' + balls + ' adet + çubuk (ayrıt) ' + sticks + ' adet = ' + (balls + sticks) + ' adet alınabilir.',
        { mode: 'fill', trap: 'Oyun hamuru topları ile çubukların toplam sayısını sorma' });
    },
    function () { // T17 [陷阱] 角柱棱數比頂點數多多少（3n － 2n ＝ n）
      var n = H.ri(4, 9);
      return H.mkQ(2, 'Bir prizmanın ayrıt sayısı köşe sayısından ' + n + ' fazladır. Bu prizmanın toplam kaç yüzü vardır?',
        (n + 2) + ' tane', [(n + 1) + ' tane', (2 * n) + ' tane', n + ' tane'],
        'Prizmada ayrıt sayısı - köşe sayısı = 3n - 2n = n, dolayısıyla n = ' + n + '(' + PRISM_NAMES[n] + ' prizma), yüz sayısı = ' + n + ' + 2 = ' + (n + 2) + ' tanedir!',
        { mode: 'fill', trap: 'Ayrıt ve köşe farkından taban kenar sayısını bulup yüz sayısını hesaplama' });
    },
    function () { // T18 [陷阱] 同底面的角柱與角錐棱數差
      var n = H.ri(4, 8);
      return H.mkQ(2, 'Bir ' + PRISM_NAMES[n] + ' prizma ile bir ' + PRISM_NAMES[n] + ' piramidin "toplam ayrıt sayıları" arasındaki fark kaçtır?',
        n + ' tane', [(n + 1) + ' tane', (2 * n) + ' tane', (n - 1) + ' tane'],
        PRISM_NAMES[n] + ' prizmanın ' + (3 * n) + ' ayrıtı, ' + PRISM_NAMES[n] + ' piramidin ' + (2 * n) + ' ayrıtı vardır; fark ' + (3 * n) + ' − ' + (2 * n) + ' = ' + n + ' tane.',
        { mode: 'fill', trap: 'Prizma ve piramit ayrıt sayısı formüllerini karıştırma' });
    },
    function () { // T19 [高階] 已知頂點＋棱＋面總和反推立體（列式應用題）
      var n = H.ri(4, 7);
      // n 角柱：2n + 3n + (n+2) = 6n + 2
      var tot = 6 * n + 2;
      return H.mkQ(3, '(İşlemli problem) Bir prizmanın köşe, ayrıt ve yüz sayıları toplandığında sonuç ' + tot + ' çıkıyor. Bu cisim kaçgen prizmadır ve toplam kaç ayrıtı vardır?',
        PRISM_NAMES[n] + ' prizma, ' + (3 * n) + ' ayrıt',
        [PRISM_NAMES[n + 1] + ' prizma, ' + (3 * (n + 1)) + ' ayrıt', PRISM_NAMES[n - 1] + ' prizma, ' + (3 * (n - 1)) + ' ayrıt', PRISM_NAMES[n] + ' piramit, ' + (2 * n) + ' ayrıt'],
        'Prizmada köşe + ayrıt + yüz = 2n + 3n + (n + 2) = 6n + 2 = ' + tot + ' → 6n = ' + (tot - 2) + ' → n = ' + n + '(' + PRISM_NAMES[n] + ' prizma), ayrıt sayısı = 3 × ' + n + ' = ' + (3 * n) + ' tane.',
        { mode: 'word', trap: '6n + 2 formülüyle prizmayı tersten bulma' });
    },
    function () { // T20 [高階] 把角柱與角錐底面完全貼合（歐拉複合體算面數與棱數）
      var n = H.ri(4, 7);
      // 貼合後：面數 = (n+2-1) + (n+1-1) = 2n+1，棱數 = 3n + 2n - n = 4n，頂點 = 2n + 1
      var faces = 2 * n + 1, edges = 4 * n;
      return H.mkQ(3, '(İşlemli problem) Bir ' + PRISM_NAMES[n] + ' piramidin tabanı, aynı tabana sahip bir ' + PRISM_NAMES[n] + ' prizmanın üst yüzüne tam olarak yapıştırılıp küçük bir kule oluşturuluyor. Bu kulenin dışarıdan görünen toplam kaç yüzü ve toplam kaç ayrıtı vardır?',
        faces + ' yüz, ' + edges + ' ayrıt',
        [(2 * n + 3) + ' yüz, ' + (5 * n) + ' ayrıt', (2 * n + 1) + ' yüz, ' + (5 * n) + ' ayrıt', (2 * n + 2) + ' yüz, ' + edges + ' ayrıt'],
        'Birleştirmeden sonra çakışan 2 yüz gizlenir: yüz sayısı = (' + (n + 2) + ' + ' + (n + 1) + ') − 2 = ' + faces + ' adet; çakışan ' + n + ' taban ayrıtı yalnızca bir kez sayılır: ayrıt sayısı = ' + (3 * n) + ' + ' + (2 * n) + ' − ' + n + ' = ' + edges + ' tane.',
        { mode: 'word', trap: 'Cisimler birleştirildiğinde gizlenen yüzleri ve çakışan ayrıtları çıkarma' });
    }
  ];

  // =========================================================================
  // 17. MATH-P5-17-BEARING：方向與位置（三）：八方向角度轉向（20 種題型）
  // =========================================================================
  var DIRS8 = ['Kuzey', 'Kuzeydoğu', 'Doğu', 'Güneydoğu', 'Güney', 'Güneybatı', 'Batı', 'Kuzeybatı'];
  function turnDir(idx, steps) {
    return ((idx + steps) % 8 + 8) % 8;
  }

  B.P5['MATH-P5-17-BEARING'] = [
    function () { // T01 順時針轉 90°（2 格，附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 2);
      return H.mkQ(1, name + ' Başlangıçta "' + DIRS8[start] + '" yönündeyken saat yönünde 90° dönünce şimdi hangi yöne bakar?',
        DIRS8[end], [DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 1)], DIRS8[turnDir(start, 4)]],
        '8 ana ve ara yönde her aralık 45°\'dir; saat yönünde 90° dönmek 2 aralık ilerlemek demektir: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T02 逆時針轉 90°（附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -2);
      return H.mkQ(1, name + ' Başlangıçta "' + DIRS8[start] + '" yönündeyken saat yönünün tersine 90° dönünce şimdi hangi yöne bakar?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -1)], DIRS8[turnDir(start, 4)]],
        'Saat yönünün tersine 90° dönmek geriye doğru 2 aralık gitmek demektir: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T03 順時針轉 45°（1 格）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 1);
      return H.mkQ(1, name + ' Başlangıçta "' + DIRS8[start] + '" yönündeyken saat yönünde 45° dönünce şimdi hangi yöne bakar?',
        DIRS8[end], [DIRS8[turnDir(start, -1)], DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 3)]],
        'Her 45° dönüş 1 aralığa eşittir; ' + DIRS8[start] + ' yönünden saat yönünde 1 aralık sonrası: ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T04 逆時針轉 45°
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -1);
      return H.mkQ(1, name + ' Başlangıçta "' + DIRS8[start] + '" yönündeyken saat yönünün tersine 45° dönünce şimdi hangi yöne bakar?',
        DIRS8[end], [DIRS8[turnDir(start, 1)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        'Saat yönünün tersine 45° dönmek geriye doğru 1 aralık gitmek demektir: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T05 順時針轉 135°（3 格，附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 3);
      return H.mkQ(1, name + ' Başlangıçta "' + DIRS8[start] + '" yönündeyken saat yönünde 135° dönünce şimdi hangi yöne bakar?',
        DIRS8[end], [DIRS8[turnDir(start, -3)], DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 4)]],
        '135° ÷ 45° = 3 aralık; ' + DIRS8[start] + ' yönünden saat yönünde 3 aralık sayıldığında ulaşılan yön: ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T06 逆時針轉 135°
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -3);
      return H.mkQ(1, name + ' Başlangıçta "' + DIRS8[start] + '" yönündeyken saat yönünün tersine 135° dönünce şimdi hangi yöne bakar?',
        DIRS8[end], [DIRS8[turnDir(start, 3)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        '135°, 3 aralığa eşittir; ' + DIRS8[start] + ' yönünden saat yönünün tersine 3 aralık sayıldığında ulaşılan yön: ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T07 向後轉 180°（相反方向）
      var start = H.ri(0, 7), end = turnDir(start, 4);
      return H.mkQ(1, 'Pusula ibresi başlangıçta "' + DIRS8[start] + '" yönüne bakarken 180° (yarım tur) döndükten sonra hangi yönü gösterir?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 3)]],
        '180° dönmek 4 birim dönmek demektir, tam zıt yöne denk gelir: ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T08 相反方向速答（四偶方向）
      var start = H.pick([1, 3, 5, 7]), end = turnDir(start, 4);
      return H.mkQ(1, '"' + DIRS8[start] + '" yönünün tam zıttı olan yön hangisidir?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 1)]],
        'Doğu Batı\'nın, Güney Kuzey\'in zıttıdır; bu nedenle ' + DIRS8[start] + ' yönünün zıttı şudur: ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T09 轉多少個直角（1/4 圈、1/2 圈、3/4 圈）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 6); // 3 個直角 = 270° 順 = 90° 逆
      return H.mkQ(1, name + '"' + DIRS8[start] + '" yönüne bakarken saat yönünde 3 dik açı (270°) döndükten sonra şimdi hangi yöne bakar?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, 5)]],
        'Saat yönünde 270° (6 birim) dönmek, saat yönünün tersine 90° (2 birim) dönmeye eşittir; sonuçta şu yöne bakar: ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T10 兩方向之間順時針夾角
      var start = H.ri(0, 7), steps = H.pick([1, 2, 3, 5]);
      var end = turnDir(start, steps), deg = steps * 45;
      return H.mkQ(1, '« ' + DIRS8[start] + '" yönünden saat yönünde "' + DIRS8[end] + '" yönüne toplam kaç derece dönülmüştür?',
        deg + '°', [(360 - deg) + '°', (deg + 45) + '°', (Math.max(45, deg - 45)) + '°'],
        'Başlangıç günü ' + DIRS8[start] + ' saat yönünde sayarak ' + DIRS8[end] + ' toplam ' + steps + ' birim: ' + steps + ' × 45° = ' + deg + '°。', { mode: 'mc' });
    },
    function () { // T11 向右轉 / 向左轉（生活指令對應 90°）
      var name = H.pick(H.NAMES), start = H.ri(0, 7), right = H.ri(0, 1) === 1;
      var end = turnDir(start, right ? 2 : -2);
      return H.mkQ(1, name + '"' + DIRS8[start] + '" yönüne bakarak dururken "' + (right ? 'sağa' : 'sola') + ' dön" komutunu (90° dönüş) duyduktan sonra şimdi hangi yöne bakar?',
        DIRS8[end], [DIRS8[turnDir(start, right ? -2 : 2)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, right ? 1 : -1)]],
        'Sağa dön = saat yönünde 90° dön; sola dön = saat yönünün tersine 90° dön, bu yüzden yönü: ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T12 225° 順時針轉向
      var start = H.ri(0, 7), end = turnDir(start, 5);
      return H.mkQ(1, 'Robot başlangıçta "' + DIRS8[start] + '" yönüne bakıyordu; saat yönünde 225° döndükten sonra şimdi hangi yöne bakar?',
        DIRS8[end], [DIRS8[turnDir(start, -5)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, 3)]],
        '225° ÷ 45° = 5 birim; ' + DIRS8[start] + ' yönünden saat yönünde 5 birim sayıldığında ulaşılan yön: ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 參考點對調：「A 在 B 的 X 方 → B 在 A 的哪一方？」
      var pl = H.pickTwo(H.PLACES), d = H.pick([1, 3, 5, 7]);
      var opp = turnDir(d, 4);
      return H.mkQ(2, 'Haritada, ' + pl[0] + ' Günlerden ' + pl[1] + ' noktasının "' + DIRS8[d] + '" yönündedir. Öyleyse ' + pl[1] + ' Günlerden ' + pl[0] + ' konumunun hangi yönündedir?',
        DIRS8[opp], [DIRS8[d], DIRS8[turnDir(d, 2)], DIRS8[turnDir(d, -2)]],
        'gözlem noktası "' + pl[1] + '" yerine "' + pl[0] + '" olarak değiştirildiğinde yön kesinlikle tamamen zıt olur: ' + DIRS8[d] + ' yönünün tersi ' + DIRS8[opp] + '!',
        { mode: 'mc', trap: 'Referans noktaları yer değiştirdiğinde yön zıt alınmalıdır' });
    },
    function () { // T14 [陷阱] 已知轉向後的方向，倒推「原來」面向（逆向思考）
      var name = H.pick(H.NAMES), orig = H.ri(0, 7), steps = H.pick([2, 3, 5]);
      var end = turnDir(orig, steps), deg = steps * 45;
      return H.mkQ(2, name + ' saat yönünde ' + deg + ' ° döndükten sonra şimdi "' + DIRS8[end] + '" yönüne bakıyor. Buna göre "başlangıçta" hangi yöne bakıyordu?',
        DIRS8[orig], [DIRS8[turnDir(end, steps)], DIRS8[turnDir(orig, 4)], DIRS8[turnDir(orig, 1)]],
        'Başlangıçtaki yönü bulmak için "ters yönde geri dönmek" gerekir: ' + DIRS8[end] + ' yönünden saat yönünün tersine ' + deg + '°(' + steps + ' birim) geri dönülerek ulaşılan yön: ' + DIRS8[orig] + '。',
        { mode: 'mc', trap: 'Başlangıç yönünü geriye doğru bulurken yanlışlıkla aynı yönde tekrar dönme' });
    },
    function () { // T15 [陷阱] 先順後逆兩步連續轉向
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var s1 = H.pick([3, 4, 5]), s2 = H.pick([1, 2]);
      var end = turnDir(start, s1 - s2);
      return H.mkQ(2, name + ' Başlangıçta "' + DIRS8[start] + '" yönüne bakarken önce saat yönünde ' + (s1 * 45) + ' °, sonra saat yönünün tersine ' + (s2 * 45) + ' ° dönüyor. Sonunda hangi yöne bakar?',
        DIRS8[end], [DIRS8[turnDir(start, s1 + s2)], DIRS8[turnDir(start, s2 - s1)], DIRS8[turnDir(start, s1)]],
        'Net dönüş = saat yönünde ' + (s1 * 45) + '° − ' + (s2 * 45) + ' ° = saat yönünde ' + ((s1 - s2) * 45) + '°(' + (s1 - s2) + ' birim), ulaşılan yön: ' + DIRS8[end] + '。',
        { mode: 'mc', trap: 'Saat yönü ve tersi dönüşleri birbirini götürmek yerine toplama hatası' });
    },
    function () { // T16 [陷阱] 指南針北方向旋轉（非標準上北地圖！）
      var pack = H.pick([
        ['Sağ taraf', 'Güney', 'Kuzey', 'Batı', 'Doğu'],
        ['Alt taraf', 'Batı', 'Doğu', 'Güney', 'Kuzey']
      ]);
      // 若地圖「北方」指向右方（順轉 90°）：原本東(右)→下，南(下)→左，西(左)→上；問「下方」是哪一方？答案南方！
      // 若北方指向下方（轉 180°）：右方是西方！
      var qStem = pack[0] === 'Sağ taraf'
        ? 'Özel yön işaretli bir haritada "Kuzey", kâğıdın 【Sağ taraf】 yönünü göstermektedir. Buna göre kâğıdın 【Alt taraf】 yönü hangi yönü temsil eder?'
        : 'Özel yön işaretli bir haritada "Kuzey", kâğıdın 【Alt taraf】 yönünü göstermektedir. Buna göre kâğıdın 【Sağ taraf】 yönü hangi yönü temsil eder?';
      return H.mkQ(2, qStem, pack[1], [pack[2], pack[3], pack[4]],
        'Saat yönündeki "Kuzey→Doğu→Güney→Batı" sırasına göre belirleyin: Kuzey sağdaysa, Doğu altta, Güney solda olur... Dikkatlice kontrol edin!',
        { mode: 'mc', trap: 'Üstü kuzey olmayan haritada yön belirleme' });
    },
    function () { // T17 [陷阱] 逆時針轉超過半圈（225° 或 270°）
      var start = H.ri(0, 7), steps = H.pick([5, 6]);
      var end = turnDir(start, -steps), deg = steps * 45;
      return H.mkQ(2, 'Rüzgâr gülü başlangıçta "' + DIRS8[start] + '" yönünü gösteriyordu; saat yönünün tersine ' + deg + ' ° döndükten sonra hangi yönü gösterir?',
        DIRS8[end], [DIRS8[turnDir(start, steps)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        'yönünden saat yönünün tersine ' + deg + '°(' + steps + ' birim) = saat yönünde ' + (360 - deg) + '°(' + (8 - steps) + ' birim), gösterdiği yön: ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45), trap: 'Büyük açılı saat yönünün tersine dönüş' });
    },
    function () { // T18 [陷阱] 問「最小」旋轉角度與方向
      var start = H.ri(0, 7), steps = H.pick([-1, -2, -3]);
      var end = turnDir(start, steps), deg = Math.abs(steps) * 45;
      return H.mkQ(2, '"' + DIRS8[start] + '" yönünden "' + DIRS8[end] + '" yönüne "en az" dereceyle dönmenin yolu nedir?',
        'yönünden saat yönünün tersine ' + deg + '°', ['Saat yönünde ' + deg + '°', 'Saat yönünde ' + (360 - deg) + '°', 'yönünden saat yönünün tersine ' + (360 - deg) + '°'],
        'Başlangıç günü ' + DIRS8[start] + ' Saat yönünün tersine yalnızca ' + Math.abs(steps) + ' birim (' + deg + ' °), saat yönündeki ' + (360 - deg) + ' ° dönüşten daha azdır!',
        { mode: 'mc', trap: 'Saat yönündeki büyük açı yerine en küçük açı seçilmelidir' });
    },
    function () { // T19 [高階] 行程路線原路折返方向描述（列式／文字題）
      var pl = H.pickN(H.PLACES, 3);
      var d1 = H.pick([1, 2, 3]), d2 = H.pick([0, 4, 7]);
      var r2 = turnDir(d2, 4), r1 = turnDir(d1, 4);
      return H.mkQ(3, '(Problem) Emir ' + pl[0] + ' noktasından yola çıkıp önce "' + DIRS8[d1] + '" yönüne giderek ' + pl[1] + ' noktasına, ardından "' + DIRS8[d2] + '" yönüne giderek ' + pl[2] + ' noktasına gidiyor. Aynı yoldan ' + pl[2] + ' noktasından ayrılıp ' + pl[0] + ' noktasına geri dönecekse, önce hangi yöne giderek ' + pl[1] + ' noktasına, ardından hangi yöne giderek geri dönmelidir → ' + pl[0] + '?',
        'Önce ' + DIRS8[r2] + ', sonra ' + DIRS8[r1],
        ['Önce ' + DIRS8[r1] + ', sonra ' + DIRS8[r2], 'Önce ' + DIRS8[d2] + ', sonra ' + DIRS8[d1], 'Önce ' + DIRS8[d1] + ', sonra ' + DIRS8[d2]],
        'Aynı yoldan geri dönerken yalnızca "her bölümün yönü zıt alınmakla" kalmaz, "sıralama da tersine çevrilir": ' + pl[2] + '→' + pl[1] + '(' + DIRS8[r2] + '), sonra ' + pl[1] + '→' + pl[0] + '(' + DIRS8[r1] + ')。',
        { mode: 'mc', trap: 'Dönüş rotasında yönler zıt ve sıralama terstir' });
    },
    function () { // T20 [高階] 九宮格網格多步座標方向定位
      var name = H.pick(H.NAMES);
      var pack = H.pick([
        ['2 birim kuzeye, sonra 2 birim doğuya', 'Kuzeydoğu', 'Kuzeybatı', 'Güneydoğu', 'Güneybatı'],
        ['3 birim güneye, sonra 3 birim batıya', 'Güneybatı', 'Güneydoğu', 'Kuzeybatı', 'Kuzeydoğu'],
        ['2 birim kuzeye, sonra 2 birim batıya', 'Kuzeybatı', 'Kuzeydoğu', 'Güneybatı', 'Güneydoğu'],
        ['2 birim güneye, sonra 2 birim doğuya', 'Güneydoğu', 'Güneybatı', 'Kuzeydoğu', 'Kuzeybatı']
      ]);
      return H.mkQ(3, '(Problem) Kareli kâğıt üzerinde, ' + name + ' O başlangıç noktasından yola çıkıp önce ' + pack[0] + ' giderek P bitiş noktasına ulaşıyor. P bitiş noktası O başlangıç noktasına göre hangi yöndedir? (Lütfen O başlangıç noktasından P bitiş noktasına bakılan yönü yazınız)',
        pack[1], [pack[2], pack[3], pack[4]],
        'Kuzey/güney ve doğu/batı yönünde gidilen birim sayıları eşit olduğu için 45° köşegen yönü oluşur: P bitiş noktası O başlangıç noktasının şu yönündedir: ' + pack[1] + '。',
        { mode: 'mc', trap: '"P\'nin O\'ya göre yönü" ile "O\'nun P\'ye göre yönü"nü ayırt etme' });
    }
  ];

  // 修正 T16 數學嚴謹性（重寫 T16 確保順時針 北→東→南→西 100% 精準無誤）
  B.P5['MATH-P5-17-BEARING'][15] = function () {
    var pack = H.pick([
      ['Sağ taraf', 'Alt taraf', 'Doğu', 'Güney', 'Batı', 'Kuzey'],
      ['Sağ taraf', 'Sol taraf', 'Güney', 'Doğu', 'Batı', 'Kuzey'],
      ['Alt taraf', 'Sağ taraf', 'Batı', 'Doğu', 'Güney', 'Kuzey'],
      ['Sol taraf', 'Üst taraf', 'Doğu', 'Batı', 'Güney', 'Kuzey']
    ]);
    return H.mkQ(2, 'Döndürülmüş bir haritada yön işareti "Kuzey"in kâğıdın 【 ' + pack[0] + ' 】 yönünü gösterdiğini belirtmektedir. Saat yönündeki "Kuzey→Doğu→Güney→Batı" sırasına göre kâğıdın 【 ' + pack[1] + ' 】 yönü hangi yönü temsil eder?',
      pack[2], [pack[3], pack[4], pack[5]],
      'Pusula yönlerini saat yönünde eşleştirin (Kuzey→Doğu→Güney→Batı): Kuzey ' + pack[0] + ' yönüne bakarken ' + pack[1] + ' kesinlikle ' + pack[2] + '!',
      { mode: 'mc', trap: 'Üstü kuzey olmayan haritada saat yönünde eşleştirme' });
  };

  // =========================================================================
  // 18. MATH-P5-18-COMPBAR：複合棒形圖（20 種題型，全數附動態無劇透雙棒 SVG！）
  // =========================================================================
  function genCompData() {
    var cats = H.pickN(['Koro', 'Basketbol Takımı', 'Kodlama Kursu', 'Resim Kursu', 'Atletizm Takımı', 'Yüzme Takımı'], 3);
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
    var svg = H.SVG5.compBar(cats, 'Erkekler', v1, 'Kızlar', v2, 50, 10, 'Kişi sayısı');
    return { cats: cats, v1: v1, v2: v2, svg: svg };
  }

  B.P5['MATH-P5-18-COMPBAR'] = [
    function () { // T01 讀取單項男生人數
      var d = genCompData(), idx = H.ri(0, 2);
      return H.mkQ(1, 'Yandaki ikili sütun grafiğine göre, "' + d.cats[idx] + '" için katılan kaç erkek öğrenci vardır?',
        d.v1[idx] + ' kişi', [d.v2[idx] + ' kişi', (d.v1[idx] + d.v2[idx]) + ' kişi', (d.v1[idx] + 5) + ' kişi'],
        'Göstergede mavi sütun erkek öğrencileri temsil eder; ' + d.cats[idx] + ' mavi sütunun yüksekliği şu değere denk gelir: ' + d.v1[idx] + ' kişi.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T02 讀取單項女生人數
      var d = genCompData(), idx = H.ri(0, 2);
      return H.mkQ(1, 'Yandaki ikili sütun grafiğine göre, "' + d.cats[idx] + '" için katılan kaç kız öğrenci vardır?',
        d.v2[idx] + ' kişi', [d.v1[idx] + ' kişi', (d.v1[idx] + d.v2[idx]) + ' kişi', (d.v2[idx] + 5) + ' kişi'],
        'Göstergede kırmızı sütun kız öğrencileri temsil eder; ' + d.cats[idx] + ' kırmızı sütunun yüksekliği şu değere denk gelir: ' + d.v2[idx] + ' kişi.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T03 單一興趣班男女合共人數
      var d = genCompData(), idx = H.ri(0, 2);
      var sum = d.v1[idx] + d.v2[idx];
      return H.mkQ(1, 'Yandaki ikili sütun grafiğine göre, "' + d.cats[idx] + '" için katılan toplam erkek ve kız öğrenci sayısı kaçtır?',
        sum + ' kişi', [Math.abs(d.v1[idx] - d.v2[idx]) + ' kişi', d.v1[idx] + ' kişi', (sum + 10) + ' kişi'],
        d.cats[idx] + ' Toplam = ' + d.v1[idx] + ' + ' + d.v2[idx] + ' = ' + sum + ' kişi.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T04 單一興趣班男女相差人數
      var d = genCompData(), idx = H.ri(0, 2);
      var diff = Math.abs(d.v1[idx] - d.v2[idx]);
      return H.mkQ(1, 'Yandaki ikili sütun grafiğine göre, "' + d.cats[idx] + '" için erkek ve kız öğrenci sayıları arasındaki fark kaçtır?',
        diff + ' kişi', [(d.v1[idx] + d.v2[idx]) + ' kişi', (diff + 5) + ' kişi', Math.max(d.v1[idx], d.v2[idx]) + ' kişi'],
        'Fark = ' + Math.max(d.v1[idx], d.v2[idx]) + ' − ' + Math.min(d.v1[idx], d.v2[idx]) + ' = ' + diff + ' kişi.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T05 三組男生合共總人數
      var d = genCompData();
      var s1 = d.v1[0] + d.v1[1] + d.v1[2], s2 = d.v2[0] + d.v2[1] + d.v2[2];
      return H.mkQ(1, 'Grafiğe göre, üç kulüpteki 【erkek öğrenci】 sayısı toplamda kaç kişidir?',
        s1 + ' kişi', [s2 + ' kişi', (s1 + s2) + ' kişi', (s1 + 10) + ' kişi'],
        'Üç kulüpteki erkek öğrencilerin toplamı = ' + d.v1[0] + ' + ' + d.v1[1] + ' + ' + d.v1[2] + ' = ' + s1 + ' kişi.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T06 三組女生合共總人數
      var d = genCompData();
      var s1 = d.v1[0] + d.v1[1] + d.v1[2], s2 = d.v2[0] + d.v2[1] + d.v2[2];
      return H.mkQ(1, 'Grafiğe göre, üç kulüpteki 【kız öğrenci】 sayısı toplamda kaç kişidir?',
        s2 + ' kişi', [s1 + ' kişi', (s1 + s2) + ' kişi', (s2 + 10) + ' kişi'],
        'Üç kulüpteki kız öğrencilerin toplamı = ' + d.v2[0] + ' + ' + d.v2[1] + ' + ' + d.v2[2] + ' = ' + s2 + ' kişi.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T07 縱軸每一大格代表多少人
      var step = H.pick([10, 20, 50]);
      var cats = ['Pazartesi', 'Salı', 'Çarşamba'];
      var v1 = [step * 2, step * 3, step * 4], v2 = [step * 1, step * 4, step * 3];
      return H.mkQ(1, 'Yandaki ikili sütun grafiğine göre, dikey eksendeki her "1 büyük aralık" kaç adet ödünç alınan kitabı temsil etmektedir?',
        step + ' kitap', [(step * 2) + ' kitap', (step / 2) + ' kitap', (step * 5) + ' kitap'],
        'Dikey eksendeki ardışık işaretlerin 0\'dan şu sayıya atladığına bakın: ' + step + ', dolayısıyla her büyük aralık şu kadarı temsil eder: ' + step + ' kitap.',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Çince Kitaplar', v1, 'İngilizce Kitaplar', v2, step * 5, step, 'Kitap Sayısı') });
    },
    function () { // T08 找出男生最多的組別
      var cats = H.pickN(H.CLUBS, 3);
      var vals = H.shuffle([20, 35, 45]);
      var v2 = [30, 25, 40];
      var bestIdx = vals.indexOf(45);
      return H.mkQ(1, 'Grafiğe göre, hangi kulüpte 【erkek öğrenci】 sayısı en fazladır?',
        cats[bestIdx], [cats[(bestIdx + 1) % 3], cats[(bestIdx + 2) % 3], 'Üçü de eşittir'],
        'Üç mavi sütun karşılaştırıldığında en yüksek olanı: ' + cats[bestIdx] + ' (45 kişi).',
        { mode: 'mc', svg: H.SVG5.compBar(cats, 'Erkekler', vals, 'Kızlar', v2, 50, 10, 'Kişi sayısı') });
    },
    function () { // T09 找出總人數最多的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [20, 40, 25], v2 = [25, 35, 30]; // sums: 45, 75, 55
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(1);
      return H.mkQ(1, 'Grafiğe göre, hangi kulüpte 【toplam kişi sayısı】 en fazladır?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'Üçü de eşittir'],
        c2[bestIdx] + ' Toplam ' + a2[bestIdx] + ' + ' + b2[bestIdx] + ' = 75 kişi, üç grup arasında en fazlasıdır.',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Erkekler', a2, 'Kızlar', b2, 50, 10, 'Kişi sayısı') });
    },
    function () { // T10 兩組同性別比較（甲班男生比乙班男生多幾人）
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [45, 25, 35], v2 = [30, 40, 20];
      return H.mkQ(1, 'Grafiğe göre, ' + cats[0] + ' erkek öğrencileri, ' + cats[1] + ' erkek öğrencilerinden kaç kişi fazladır?',
        '20 kişi', ['15 kişi', '10 kişi', '70 kişi'],
        cats[0] + ' Erkek 45 kişi - ' + cats[1] + ' Erkek 25 kişi = 20 kişi.',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Erkekler', v1, 'Kızlar', v2, 50, 10, 'Kişi sayısı') });
    },
    function () { // T11 全部男女生總人數（6 支棒總和）
      var d = genCompData();
      var tot = d.v1[0] + d.v1[1] + d.v1[2] + d.v2[0] + d.v2[1] + d.v2[2];
      var s1 = d.v1[0] + d.v1[1] + d.v1[2];
      return H.mkQ(1, 'Grafiğe göre, üç kulübe erkek ve kız öğrenciler 【toplamda】 kaç katılım sağlamıştır?',
        tot + ' katılım', [s1 + ' katılım', (tot - s1) + ' katılım', (tot + 10) + ' katılım'],
        'Toplam erkek ' + s1 + ' + toplam kız ' + (tot - s1) + ' = ' + tot + ' katılım.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T12 複合棒形圖的用途概念
      return H.mkQ(1, 'İstatistikte "ikili sütun grafiği" (yan yana çift sütun) kullanmanın tekli sütun grafiğine göre temel avantajı nedir?',
        'Aynı kategori içindeki iki ilgili veri grubunun farkını aynı anda yan yana karşılaştırabilmek',
        ['Bir gün içindeki sıcaklık değişiminin sürekli eğilimini gösterebilmek', 'Her parçanın toplamdaki merkez açısını tam olarak gösterebilmek', 'Dikey eksen ölçeğini çizmeye gerek kalmaması'],
        'İkili sütun grafiği iki veri grubunu yan yana karşılaştırmak için uygundur (örneğin erkek ve kız, 1. dönem ve 2. dönem); sürekli değişimler için çizgi grafiği, oranlar için daire grafiği kullanılır.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 找出男女生人數「相差最多」的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [45, 30, 35], v2 = [20, 25, 45]; // diffs: 25, 5, 10
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(0);
      return H.mkQ(2, 'Grafiğe göre, hangi kulüpte 【erkek ve kız öğrenci sayıları arasındaki fark en fazladır】?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'Üç grubun farkı aynıdır'],
        c2[bestIdx] + ' Erkek 45 kişi, kız 20 kişi; aradaki fark 25 kişidir ve üç grup arasındaki en büyük farktır (yalnızca en yüksek sütuna bakılmamalıdır!).',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Erkekler', a2, 'Kızlar', b2, 50, 10, 'Kişi sayısı'), trap: 'En büyük fark yerine yanlışlıkla toplamı en fazla olanı seçme' });
    },
    function () { // T14 [陷阱] 找出男女生人數「最接近（相差最少）」的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [40, 35, 20], v2 = [15, 30, 45]; // diffs: 25, 5, 25
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(1);
      return H.mkQ(2, 'Grafiğe göre, hangi kulüpte erkek ve kız öğrenci sayıları 【birbirine en yakındır】?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'Fark yoktur'],
        c2[bestIdx] + ' Erkek ve kız arasındaki fark yalnızca 35 - 30 = 5 kişidir; iki sütunun yüksekliği birbirine en yakındır.',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Erkekler', a2, 'Kızlar', b2, 50, 10, 'Kişi sayısı'), trap: 'En yakın olması, yükseklik farkının en az olması demektir' });
    },
    function () { // T15 [陷阱] 全部男生總數比全部女生總數多幾人（動態數據）
      var grp = H.pick([['4A Sınıfı', '4B Sınıfı', '4C Sınıfı'], ['5A Sınıfı', '5B Sınıfı', '5C Sınıfı'], ['A Grubu', 'B Grubu', 'C Grubu']]);
      var v1 = [H.pick([25, 30, 35]), H.pick([30, 35, 40]), H.pick([30, 35, 45])];
      var v2 = [v1[0] - 5, v1[1] - H.pick([5, 10]), v1[2] - 5];
      var s1 = v1[0] + v1[1] + v1[2], s2 = v2[0] + v2[1] + v2[2], diff = s1 - s2;
      return H.mkQ(2, 'Grafiğe göre, üç grubun 【toplam erkek öğrenci sayısı】 【toplam kız öğrenci sayısından】 kaç kişi fazladır?',
        diff + ' kişi', [(diff - 5) + ' kişi', (diff + 10) + ' kişi', (s1 + s2) + ' kişi'],
        'Toplam erkek ' + v1.join('+') + ' = ' + s1 + ' kişi; kızlar toplam ' + v2.join('+') + ' = ' + s2 + ' kişi; aradaki fark ' + s1 + ' − ' + s2 + ' = ' + diff + ' kişi.',
        { mode: 'fill', svg: H.SVG5.compBar(grp, 'Erkekler', v1, 'Kızlar', v2, 50, 10, 'Kişi sayısı'), trap: 'Tüm toplamı karşılaştırırken yalnızca bir grubu çıkarma' });
    },
    function () { // T16 [陷阱] 複合棒形圖結合分數（求甲佔總數幾分之幾，約至最簡）
      var set = H.pick([
        [['elma', 'portakal', 'Armut'], [20, 30, 10], [30, 10, 20], 1, '1/3', ['1/4', '3/10', '5/12']],
        [['elma', 'Mango', 'Karpuz'], [15, 25, 20], [15, 15, 10], 0, '3/10', ['1/4', '2/5', '1/3']],
        [['Üzüm', 'portakal', 'Çilek'], [20, 10, 30], [20, 20, 20], 0, '1/3', ['1/4', '5/12', '1/6']]
      ]);
      var idx = set[3], sumItem = set[1][idx] + set[2][idx];
      var tot = set[1][0] + set[1][1] + set[1][2] + set[2][0] + set[2][1] + set[2][2];
      return H.mkQ(2, 'Şekildeki bileşik sütun grafiği bir manavın sabah ve öğleden sonra satışlarını göstermektedir. Tüm gün boyunca "' + set[0][idx] + '" toplam satışı, üç meyvenin tüm günkü toplam satışının kaçta kaçıdır? (En sade hâline getiriniz.)',
        set[4], set[5],
        'Tüm gün ' + set[0][idx] + ' = ' + set[1][idx] + '+' + set[2][idx] + ' = ' + sumItem + ' adet; toplam = ' + tot + ' adet; oranı ' + sumItem + '/' + tot + ' = ' + set[4] + '。',
        { mode: 'fill', svg: H.SVG5.compBar(set[0], 'Sabah', set[1], 'Öğleden sonra', set[2], 40, 10, 'Adet'), trap: 'Sabah ve öğleden sonra bölümlerini toplayıp sadeleştirmeyi unutma' });
    },
    function () { // T17 [陷阱] 銷量金額計算（兩產品單價不同，動態月與單價）
      var cats = ['Ocak', 'Şubat', 'Mart'];
      var v1 = [H.pick([15, 20, 25]), H.pick([20, 25, 30]), H.pick([20, 25, 35])];
      var v2 = [H.pick([10, 15, 20]), H.pick([15, 20, 25]), H.pick([20, 30, 35])];
      var mIdx = H.ri(0, 2), p1 = H.pick([8, 10, 12]), p2 = H.pick([15, 20, 25]);
      var rev = v1[mIdx] * p1 + v2[mIdx] * p2;
      return H.mkQ(2, 'Şekildeki grafik, bir kırtasiyenin Ocak–Mart ayları arasındaki defter (tanesi ' + p1 + ' TL) ve dosya (tanesi ' + p2 + ' TL) satışlarını göstermektedir. ' + cats[mIdx] + ' ayında bu iki kırtasiye ürününden toplam kaç TL elde edilmiştir?',
        rev + ' TL', [((v1[mIdx] + v2[mIdx]) * p1) + ' TL', ((v1[mIdx] + v2[mIdx]) * p2) + ' TL', (rev + 50) + ' TL'],
        cats[mIdx] + ' Defter ' + v1[mIdx] + ' adet × ' + p1 + ' TL = ' + (v1[mIdx] * p1) + ' TL; dosya ' + v2[mIdx] + ' adet × ' + p2 + ' TL = ' + (v2[mIdx] * p2) + ' TL; toplam ' + rev + ' TL (Birim fiyatların farklı olduğuna dikkat ediniz!).',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Defter', v1, 'dosya', v2, 40, 10, 'Miktar'), trap: 'İki çubuğun birim fiyatı farklıdır; önce toplanıp sonra çarpılamaz' });
    },
    function () { // T18 [陷阱] 女生人數比男生多的組別共有多少個
      var cats = H.pickN(['Matematik Kulübü', 'Fen Kulübü', 'Sanat Kulübü', 'Müzik Kulübü', 'Tiyatro Kulübü'], 3);
      var a = H.pick([25, 30, 35]), b = H.pick([30, 35, 40]), c = H.pick([35, 40, 45]);
      var v1 = [a + 10, b - 10, c - 15], v2 = [a, b, c];
      var sumF = b + c;
      return H.mkQ(2, 'Grafiğe göre, kaç kulüpte [kız öğrenci sayısı erkek öğrenci sayısından fazladır]? Bu kulüplerdeki kız öğrencilerin toplam sayısı kaçtır?',
        '2 kulüp, toplam ' + sumF + ' kişi', ['1 kulüp, toplam ' + c + ' kişi', '2 kulüp, toplam ' + (a + b + c) + ' kişi', '3 kulüp, toplam ' + (a + b + c) + ' kişi'],
        'Kızların erkeklerden fazla olduğu kulüpler: ' + cats[1] + '(' + b + '＞' + v1[1] + ') ve ' + cats[2] + '(' + c + '＞' + v1[2] + '), toplam 2 kulüp; kızlar toplam ' + b + ' + ' + c + ' = ' + sumF + ' kişi.',
        { mode: 'mc', svg: H.SVG5.compBar(cats, 'Erkekler', v1, 'Kızlar', v2, 50, 10, 'Kişi sayısı'), trap: 'Koşula göre filtreledikten sonra yalnızca uygun kulüpleri toplama' });
    },
    function () { // T19 [高階] 複合棒形圖平均數與總和比較（列式應用題）
      var cats = ['1. Çeyrek', '2. Çeyrek', '3. Çeyrek'];
      var baseA = H.pick([20, 25, 30]), dAvg = H.pick([5, 10]);
      var v1 = [baseA - 5, baseA + 10, baseA - 5]; // avg = baseA
      var v2 = [baseA + dAvg - 5, baseA + dAvg, baseA + dAvg + 5]; // avg = baseA + dAvg
      var s1 = baseA * 3, s2 = (baseA + dAvg) * 3;
      return H.mkQ(3, '(İşlemli Problem) Şekildeki grafik A ve B şubelerinin ilk üç çeyrekteki bisiklet satışlarını göstermektedir. B şubesinin çeyrek başına ortalama satışı, A şubesinin çeyrek başına ortalama satışından kaç adet fazladır?',
        dAvg + ' taksi', [(dAvg * 3) + ' taksi', (dAvg * 2) + ' taksi', (baseA + dAvg) + ' taksi'],
        'A şubesi toplam satış = ' + v1.join('+') + ' = ' + s1 + ' adet, ortalama ' + baseA + ' adet; B şubesi toplam satış = ' + v2.join('+') + ' = ' + s2 + ' adet, ortalama ' + (baseA + dAvg) + ' adet; fark = ' + dAvg + ' otobüs gerekir.',
        { mode: 'word', svg: H.SVG5.compBar(cats, 'A Şubesi', v1, 'B Şubesi', v2, 50, 10, 'Satış (Adet)'), trap: 'Çeyrek sayısı 3\'e bölmeyi unutup toplam farkı yazma hatası: ' + (dAvg * 3) + ' taksi' });
    },
    function () { // T20 [高階] 目標差距反推（第四組需要多少人，列式應用題）
      var cats = ['P4', 'P5', 'P6'];
      var v1 = [H.pick([20, 25, 30]), H.pick([25, 30, 35]), H.pick([20, 25, 30])];
      var v2 = [H.pick([25, 30]), H.pick([35, 40]), H.pick([30, 35])];
      var s1 = v1[0] + v1[1] + v1[2], s2 = v2[0] + v2[1] + v2[2];
      var need = H.pick([25, 30, 35]), target = s1 + need;
      return H.mkQ(3, '(İşlemli Problem) Şekildeki grafik, üst sınıflardaki üç düzeyden spor gününe katılan kız ve erkek öğrenci sayılarını göstermektedir. Okul, 3. sınıflar dâhil toplam ' + target + ' erkek öğrencinin katılacağını öngörmektedir. Buna göre 3. sınıftan kaç erkek öğrenci katılmıştır? (Kız öğrenci sayılarını yanlışlıkla eklememeye dikkat ediniz!)',
        need + ' öğrenci', [Math.abs(target - s2) + ' öğrenci', (need + 10) + ' öğrenci', (need + 5) + ' öğrenci'],
        'Üst sınıflardaki erkekler toplam = ' + v1.join(' + ') + ' = ' + s1 + ' kişi; 3. sınıf erkekler = ' + target + ' − ' + s1 + ' = ' + need + ' kişi.',
        { mode: 'word', svg: H.SVG5.compBar(cats, 'Erkekler', v1, 'Kızlar', v2, 50, 10, 'Kişi sayısı'), trap: 'Grafikte çeldirici kız öğrenci verileri bulunuyor' });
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
  B["P5"] = B["P5"] || {};
  var ADDON = {"MATH-P5-01-LARGENUM":[[1,"\"600 741 000\" sayısını yazıyla yazınız: ______","altı yüz milyon yedi yüz kırk bir bin",[],"Rakamları sağdan sola üçerli gruplara ayırın: 600 | 741 | 000 -> altı yüz milyon yedi yüz kırk bir bin (sondaki sıfırlar okunmaz). | Değerlendirme ölçütü: Herhangi bir basamak adı eksik bırakılırsa veya sondaki sıfırlar yanlışlıkla eklenirse 0 puan.","fill","Milyonlar ve binler bölükleri arasında birden fazla sıfır bulunan çok basamaklı sayıları okuma",null],[1,"\"dört yüz milyon yirmi sekiz bin üç yüz\" sayısını rakamlarla yazınız: ______","400 028 300 (veya 400028300)",[],"Milyonlar bölüğü: 400, binler bölüğü: 028, birler bölüğü: 300; birleştirildiğinde 400 028 300 olur. | Değerlendirme ölçütü: Yer tutucu sıfırlardan biri bile eksik bırakılırsa 0 puan.","fill","Yazıyla verilen sayıları yer tutucu sıfırları koruyarak rakama dönüştürme",null],[1,"\"yirmi milyon altmış yedi bin dört\" sayısını rakamlarla yazınız: ______","20 067 004 (veya 20067004)",[],"Milyonlar bölüğü: 20, binler bölüğü: 067, birler bölüğü: 004; 20 067 004 şeklinde yazılır. | Değerlendirme ölçütü: Doğru sayı için tam puan verilir.","fill","Hem binler hem de birler bölüğündeki iç sıfırlar",null],[1,"Aşağıdaki sayılardan hangisinin on milyonlar basamağında 4 ve on binler basamağında 3 vardır?","45 039 000",["4 930 000","38 740 000","4 238 000"],"45 039 000 sayısı 8 basamaklıdır; on milyonlar basamağında 4, milyonlar basamağında 5, yüz binler basamağında 0 ve on binler basamağında 3 bulunur. 4 930 000 ve 4 238 000 ise yalnızca 7 basamaklı sayılardır (en yüksek basamakları milyonlardır). | Değerlendirme ölçütü: 45 039 000 seçildiğinde puan verilir.","mc","On milyonlar ve on binler basamaklarında çift basamak değeri kontrolü",null],[1,"(a) 84 783 324 sayısını en yakın milyona yuvarlayınız: ______; (b) 217 763 sayısını en yakın on binliğe yuvarlayınız: ______.","(a) 85 000 000; (b) 220 000",[],"(a) Yüz binler basamağındaki rakam 7 >= 5 olduğundan yukarı yuvarlanarak 85 000 000 olur; (b) Binler basamağındaki rakam 7 >= 5 olduğundan yukarı yuvarlanarak 220 000 olur. | Değerlendirme ölçütü: Her boşluk 1 puan; sondaki sıfırları silmeyiniz.","fill","Çok basamaklı sayıları en yakın on binliğe ve en yakın milyona yuvarlama",null],[1,"Örüntüye göre boşlukları doldurunuz (puan almak için tümü doğru olmalıdır): 388 000 -> 389 000 -> ______ -> ______ -> 392 000","390 000, 391 000",[],"Her adımda 1000 ekleyerek ileri sayılır; on binler basamağına geçiş yaparak 389 000'den 390 000 ve 391 000 elde edilir. | Değerlendirme ölçütü: Puan almak için tüm cevaplar doğru olmalıdır.","fill","On binlik sınırını aşarak 1000'er ileri sayma",null],[1,"\"En küçük 7 basamaklı tek sayıyı\" yazıyla yazınız: ______","bir milyon bir",[],"En küçük 7 basamaklı sayı 1 000 000'dır (çift); 1 eklendiğinde en küçük 7 basamaklı tek sayı 1 000 001 olur ve \"bir milyon bir\" olarak okunur. | Değerlendirme ölçütü: \"bir milyon\" (çift) cevabına 0 puan.","fill","En küçük 7 basamaklı tek sayıyı yazıyla yazma",null],[2,"Aşağıdaki 8 sayı kartından \"5, 8, 4, 7, 1, 3, 2, 9\" 7 tanesini seçerek oluşturulabilecek en büyük 7 basamaklı tek sayıyı yazınız: ______","9 875 431",[],"7 basamaklı sayıyı en büyük yapmak için en büyük rakamlar olan 9, 8, 7, 5, 4, 3 ilk altı basamağa yerleştirilir (çift rakam olan 2 dışarıda bırakılır) ve birler basamağına en küçük tek rakam 1 konur; böylece 9 875 431 elde edilir (bu, 1'i dışarıda bırakarak elde edilen 9 875 423'ten daha büyüktür!). | Değerlendirme ölçütü: Sık yapılan hata: alışkanlıkla en küçük rakam 1'i dışarıda bırakıp 9 875 423 yazmak (2'yi bırakınca onlar basamağına 3 gelebileceğini gözden kaçırmak), 0 puan.","fill","8 karttan 7'sini seçerek en büyük 7 basamaklı tek sayıyı oluşturma",null],[2,"\"9 999 997\" sayısını 8 basamaklı bir tek sayı yapmak için eklenmesi gereken en küçük sayı kaçtır? ______","4",[],"En küçük 8 basamaklı sayı 10 000 000'dır (çift), dolayısıyla en küçük 8 basamaklı tek sayı 10 000 001'dir; 10 000 001 - 9 999 997 = 4. | Değerlendirme ölçütü: \"Tek\" kelimesini gözden kaçırıp 3 cevabını vermek kolay bir tuzaktır (çift olan 10 000 000'a ulaşır), 0 puan!","fill","Çift tuzak: 8 basamaklı \"tek\" sayıya eldeli geçiş",null],[2,"6 sütunlu abaküsü (235 904 sayısını gösteren) dikkatlice inceleyiniz. Bu sayıda on binler basamağındaki rakamın temsil ettiği değer, binler basamağındaki rakamın temsil ettiği değerin ______ katıdır.","6",[],"On binler basamağındaki \"3\" rakamı 30 000 değerini, binler basamağındaki \"5\" rakamı ise 5000 değerini temsil eder; 30 000 ÷ 5000 = 6 kat! | Değerlendirme ölçütü: Birçok öğrenci \"yan yana basamaklar birbirinin 10 katıdır\" bilgisini ezberleyip yanlışlıkla 10 yazar, 0 puan!","fill","On binler basamağındaki değerin binler basamağındaki değere oranı (30000 ÷ 5000 = 6, 10 değil!)",{"kind":"abacus_6col","columns":["YB","OB","Bin","Y","O","Bir"],"beads":[2,3,5,9,0,4]}],[2,"A şirketinin geçen yılki harcaması $635 694 idi. En yakın \"binliğe\" yuvarlandığında, A şirketi ve B şirketinin harcamaları birebir aynı olmaktadır. Aşağıdakilerden hangisi B şirketinin gerçek harcaması olabilir?","$636 423",["$635 204","$636 647","$634 780"],"A şirketinin $635 694 harcaması en yakın binliğe yuvarlandığında $636 000 olur. Seçenekler incelendiğinde: $635 204 -> $635 000, $636 647 -> $637 000, $636 423 -> $636 000, $634 780 -> $635 000. | Değerlendirme ölçütü: $636 423 seçildiğinde puan verilir.","mc","En yakın binliğe yuvarlanmış aynı değerden gerçek değeri bulma",null],[3,"Aşağıdaki dört sayıyı büyükten küçüğe doğru sıralayınız (harfleri yazınız; puan almak için tümü doğru olmalıdır):\nA. iki yüz kırk milyon dokuz   B. en küçük 9 basamaklı tek sayı   C. 231 500 000   D. doksan sekiz milyon","A > C > B > D",[],"Karşılaştırmak için rakama dönüştürün: A = 240 000 009, B = 100 000 001, C = 231 500 000, D = 98 000 000; dolayısıyla A > C > B > D. | Değerlendirme ölçütü: Tümü doğru olmalıdır; öğrenciler genellikle 8 basamaklı doksan sekiz milyonu, en küçük 9 basamaklı tek sayıdan büyük sanır.","fill","Yazıyla verilen sayıları, rakamları ve sözel tanımları sıralama (ya hep ya hiç)",null],[2,"Pozitif bir tam sayı olan K sayısının tam olarak 3 çarpanı vardır ve bunlar 1, 5 ve K olduğuna göre, K = ______.","25",[],"1 ve kendisi dışında yalnızca bir çarpanı (5) olması, K = 5 × 5 = 25 olduğu anlamına gelir (3 çarpanı 1, 5 ve 25'tir). | Değerlendirme ölçütü: Doğru cevap için puan verilir.","fill","Çarpan tekrarı: tam olarak 3 çarpanı olan bir sayı bir asal sayının karesi olmalıdır",null]],"MATH-P5-02-FRACADD":[[1,"3 7/9 + 5 1/4 + 1/2 = ? (Cevabınızı en sade şekliyle yazınız)","9 19/36",[],"Ortak payda 36 bulunur: 3 28/36 + 5 9/36 + 18/36 = 8 55/36 = 9 19/36. | Değerlendirme ölçütü: Cevap en sade tam sayılı kesir biçiminde verilmelidir.","fill","Paydaları farklı tam sayılı kesirleri toplama ve sadeleştirme",null],[1,"7 - 2 5/7 - 1/6 = ?","4 5/42",[],"Önce çıkan iki kesri toplayın: 2 30/42 + 7/42 = 2 37/42; 7 - 2 37/42 = 6 42/42 - 2 37/42 = 4 5/42. | Değerlendirme ölçütü: Doğru cevap için puan verilir.","fill","Bir tam sayıdan paydaları farklı iki kesri art arda çıkarma",null],[1,"11 1/4 - 8 3/8 + 5 1/2 = ?","8 3/8",[],"Paydayı 8'de eşitleyin: 11 2/8 - 8 3/8 + 5 4/8 = (11 - 8 + 5) + (2 - 3 + 4)/8 = 8 3/8. | Değerlendirme ölçütü: Doğru cevap için puan verilir.","fill","Onluk bozma gerektiren paydaları farklı tam sayılı kesirlerle toplama-çıkarma",null],[1,"3 9/11, 2 1/2 ve 2 3/8 kesirleri arasında en küçük olanı ______ kesridir.","2 3/8",[],"Önce tam kısımları karşılaştırın: 3 9/11 en büyüktür; ardından 1/2 (= 4/8) ile 3/8 karşılaştırılır: 3/8 daha küçüktür, bu yüzden en küçük kesir 2 3/8'dir. | Değerlendirme ölçütü: Doğru cevap için puan verilir.","fill","Üç tam sayılı kesrin büyüklüklerini karşılaştırma",null],[1,"Ağabey 42 km'lik bir maratona katılıyor. İlk su istasyonuna kadar 15 5/6 km koşuyor, ardından ikinci su istasyonuna kadar 7 3/4 km daha koşuyor. Yarışın bitmesine kaç km kalmıştır?","18 5/12 km",[],"Kalan mesafe: 42 - 15 5/6 - 7 3/4 = 42 - (15 10/12 + 7 9/12) = 42 - 23 7/12 = 18 5/12 (km)\nCevap: Yarışın bitmesine 18 5/12 km kalmıştır. | Değerlendirme ölçütü: Tam işlem satırı, adımlar, en sade sonuç ve sonuç cümlesi gereklidir.","word","Çıkarma işlemi ile km cinsinden kalan mesafeyi bulma problemi",null]],"MATH-P5-03-FRACMUL":[[1,"6 2/9 × 1 3/8 = ? (Cevabınızı en sade şekliyle yazınız)","8 5/9",[],"Bileşik kesre çevirin: (56/9) × (11/8) = (7/9) × (11/1) = 77/9 = 8 5/9. | Değerlendirme ölçütü: Yaygın hata: tam kısımlar ile kesir kısımlarını ayrı ayrı çarpmak (6×1 + 2/9×3/8 yazmak), 0 puan!","fill","Tam sayılı kesirleri bileşik kesre çevirip çapraz sadeleştirme ile çarpma",null],[1,"5/12 × (3 - 1 1/5) = ? (Cevabınızı en sade şekliyle yazınız)","3/4",[],"Parantez içi: 3 - 1 1/5 = 1 4/5 = 9/5; 5/12 × 9/5 = 9/12 = 3/4. | Değerlendirme ölçütü: En sade şekline indirilmezse (9/12 yazılırsa) puan kırılır.","fill","Kesir çarpmasından önce parantez içini hesaplama",null],[2,"Bir roman 1. Kitap ve 2. Kitaptan oluşmaktadır. 1. Kitap 240 sayfadır ve 2. Kitabın sayfa sayısı 1. Kitabın sayfa sayısının 1 1/15 katıdır. İki kitabın \"toplam\" sayfa sayısı kaçtır?","496 sayfa",[],"Toplam sayfa: 240 + 240 × 1 1/15 = 240 + 256 = 496 (sayfa) (veya 240 × (1 + 1 1/15) = 496 sayfa)\nCevap: İki kitabın toplam 496 sayfası vardır. | Değerlendirme ölçütü: Yalnızca 2. Kitabı (256 sayfa) bulup 1. Kitabı (240 sayfa) eklemeyi unutmak yanlış işlem satırına yol açar ve 0 puan alır.","word","2. Kitap 1. Kitabın 1 1/15 katı iken her iki kitabın toplam sayfa sayısını bulma",null],[2,"Her bir karton kutu limonlu çay 250 mL'dir. Bir şişe limonlu çayın kapasitesi bir kutununkinden \"9/10 daha fazladır\" (yani bir kutu kapasitesinin 9/10'u kadar fazlasıdır). Bir şişe limonlu çay ______ mL'dir.","475",[],"250 × (1 + 9/10) = 250 × (19/10) = 475 mL (veya 250 + 250 × 9/10 = 250 + 225 = 475 mL). | Değerlendirme ölçütü: Yanlışlıkla 250 + 9/10 = 250 9/10 mL hesaplamayınız (temel değer olan 250 mL ile çarpmayı unutmayınız).","fill","\"9/10 daha fazla\" ifadesi mL cinsinden gerçek bir miktar değil, kesirsel bir orandır",null],[3,"Bir kurdele fiyonk yapmak için 1 1/6 m kurdele gerekmektedir. Annenin 12 1/2 m kurdelesi vardır ve 10 fiyonk yapmak istemektedir.\n(a) Yeterli kurdelesi var mıdır? (Evet / Hayır): ______;\n(b) Neden? (Bir işlem ifadesiyle açıklayınız): ______.","(a) Evet; (b) 10 fiyonk yapmak için yalnızca 1 1/6 × 10 = 11 2/3 m gerekir, bu da 12 1/2 m'den azdır (5/6 m artar)",[],"Gereken kurdele = (7/6) × 10 = 70/6 = 11 2/3 m; 11 2/3 < 12 1/2 olduğundan yeterli kurdelesi vardır. | Değerlendirme ölçütü: Tam puan için sonuç ile matematiksel gerekçe tamamen uyuşmalıdır.","fill","Açık uçlu gerekçelendirme sorusu: \"Yeterli mi? Neden?\"",null],[1,"Bir yavru köpek her gün 1/6 kg köpek maması yemektedir. Bir haftada kaç kg köpek maması yer? (Cevabınızı tam sayılı kesir olarak yazınız)","1 1/6 kg",[],"Bir haftada 7 gün vardır.\nYenilen toplam mama: 1/6 × 7 = 7/6 = 1 1/6 (kg)\nCevap: Bir haftada 1 1/6 kg köpek maması yer. | Değerlendirme ölçütü: Sonuç tam sayılı kesir olan 1 1/6 şeklinde ifade edilmelidir (bileşik kesir 7/6 olarak bırakılmamalıdır).","word","1 hafta (7 gün) bilgisiyle birleştirilmiş kesir çarpma problemi",null],[1,"Bir paket kırmızı pirinç 2 kg gelmektedir ve bir paket beyaz pirinç, kırmızı pirinç paketinin 4 1/2 katı ağırlığındadır. Bay Chan'in ailesi geçen hafta bir paket beyaz pirincin 1/6'sını yedi; yani ______ kg beyaz pirinç yemişlerdir.","1 1/2 (veya 1.5)",[],"Bir paket beyaz pirinç 2 × 4 1/2 = 9 kg ağırlığındadır; yenilen miktar = 9 × 1/6 = 9/6 = 1 1/2 kg. | Değerlendirme ölçütü: Sadeleştirilmemişse puan kırılır.","fill","İki adımlı kesir çarpması (beyaz pirincin ağırlığını bul, ardından yenilen kesirle çarp)",null]],"MATH-P5-04-FRACDIV":[[1,"9/10 ÷ 6 = ? (Cevabınızı en sade şekliyle yazınız)","3/20",[],"9/10 × 1/6 = (3/10) × (1/2) = 3/20. | Değerlendirme ölçütü: En sade şekline indirilmezse (9/60 yazılırsa) puan kırılır.","fill","Ters çevirip sadeleştirme yoluyla bir kesri tam sayıya bölme",null],[1,"24 ÷ 3 3/13 = ? (Cevabınızı en sade şekliyle yazınız)","7 3/7",[],"3 3/13 = 42/13; 24 × (13/42) = (4 × 13) / 7 = 52/7 = 7 3/7. | Değerlendirme ölçütü: Cevap en sade tam sayılı kesir olmalıdır.","fill","Bileşik kesrin tersi yoluyla bir tam sayıyı tam sayılı kesre bölme",null],[1,"3/4 × 2 2/5 ÷ 6/7 = ? (Cevabınızı en sade şekliyle yazınız)","2 1/10",[],"(3/4) × (12/5) × (7/6) = (3 × 12 × 7) / (4 × 5 × 6) = 21/10 = 2 1/10. | Değerlendirme ölçütü: Doğru sadeleştirilmiş cevap için puan verilir.","fill","Kesirlerde karışık çarpma ve bölme (yalnızca bölen ters çevrilir)",null],[1,"12 ÷ 1 1/5 ÷ 2 2/3 = ? (Cevabınızı en sade şekliyle yazınız)","3 3/4",[],"12 × (5/6) × (3/8) = 10 × (3/8) = 30/8 = 15/4 = 3 3/4. | Değerlendirme ölçütü: Öğrenciler sıkça ikinci böleni de ters çevirmeyi unutur.","fill","Tüm bölenlerin tersiyle çarparak art arda kesir bölme",null],[1,"2 1/12 × 4/5 + 3 2/3 ÷ 2 4/9 = ? (Cevabınızı en sade şekliyle yazınız)","3 1/6",[],"Sol kısım: (25/12) × (4/5) = 5/3 = 1 2/3; sağ kısım: (11/3) × (9/22) = 3/2 = 1 1/2; toplam = 1 4/6 + 1 3/6 = 3 1/6. | Değerlendirme ölçütü: Cevap en sade tam sayılı kesir biçiminde olmalıdır.","fill","İşlem sırası: kesirlerle toplamadan önce çarpma ve bölme",null],[1,"Aşağıdaki ifadelerden hangisi \"5 7/10 ÷ 2 3/4\" değerini tahmin etmek için en uygundur?","6 ÷ 3",["5 ÷ 2","5 ÷ 3","6 ÷ 2"],"5 7/10 sayısı 6'ya yakındır (7/10 > 1/2); 2 3/4 sayısı 3'e yakındır (3/4 > 1/2); bu nedenle en uygun tahmin 6 ÷ 3'tür. | Değerlendirme ölçütü: 6 ÷ 3 seçildiğinde puan verilir.","mc","En yakın tam sayıya yuvarlayarak tam sayılı kesir bölmesini tahmin etme",null],[1,"Kaç tane \"5/7\" yan yana toplanırsa toplamları 8 4/7 eder?","12",["4","8","10"],"8 4/7 = 60/7; (60/7) ÷ (5/7) = 60 ÷ 5 = 12. | Değerlendirme ölçütü: 12 seçildiğinde puan verilir.","mc","Tekrarlı toplamadan bölmeye: kaç tane 5/7 toplamı 8 4/7 yapar",null],[1,"Bir kasa çilek 10 1/2 kg gelmektedir. Bir dükkân sahibi kasanın 1/2'sini 3 eşit porsiyona böler. Her bir porsiyon kaç kg gelir? (Cevabınızı en sade şekliyle yazınız)","1 3/4 kg",[],"Her porsiyonun ağırlığı: 10 1/2 × 1/2 ÷ 3 = (21/2) × (1/2) × (1/3) = 7/4 = 1 3/4 (kg)\nCevap: Her bir porsiyon 1 3/4 kg gelir. | Değerlendirme ölçütü: Tam işlem ifadesi, adımlar, en sade biçim ve cevap cümlesi gereklidir.","word","Kesir bölmesi kullanılarak yapılan eşit paylaştırma problemi",null],[2,"6/11 ÷ □ = 1/33 ise, □ = ______.","18",[],"Bölen = Bölünen ÷ Bölüm = (6/11) ÷ (1/33) = (6/11) × 33 = 6 × 3 = 18. | Değerlendirme ölçütü: Yaygın hata: (6/11) × (1/33) hesaplamak, 0 puan.","fill","Kesir bölme işleminde bilinmeyen böleni bulma",null],[2,"Bir bakkalda eşit ağırlıkta 3 koli pirinç eriştesi vardır ve toplam ağırlıkları 14 2/5 kg'dır. Her bir paket pirinç eriştesi 2/5 kg geliyorsa, \"bir kolide\" kaç paket vardır?","12 paket",[],"Bir kolideki paket sayısı: 14 2/5 ÷ 3 ÷ 2/5 = (72/5) × (1/3) × (5/2) = 12 (paket)\nCevap: Bir kolide 12 paket vardır. | Değerlendirme ölçütü: Yaygın hata: 3'e bölmeyi unutup 3 kolinin tamamı için 36 paket bulmak (yanlış ifade, 0 puan!).","word","İki adımlı bölme: 3 kolinin toplam ağırlığından \"1 kolideki\" paket sayısına ulaşma",null],[2,"Bir garson 3 4/5 L soya sosunu her biri 3/8 L kapasiteli şişelere dolduruyor. \"En fazla\" kaç şişe tamamen doldurulabilir?","10 şişe",["9 şişe","11 şişe","12 şişe"],"(3 4/5) ÷ (3/8) = (19/5) × (8/3) = 152/15 = 10 2/15 (şişe); kalan miktar bir şişeyi daha doldurmaya yetmediği için en fazla 10 şişe doldurulabilir. | Değerlendirme ölçütü: 10 şişe seçildiğinde puan verilir.","mc","Kesir bölmesinde aşağı yuvarlama (en fazla kaç şişe doldurulabilir)",null],[2,"Bir akvaryumun kapasitesi 30 L'dir ve her bir kova en fazla 8 1/2 L su almaktadır. Boş akvaryumu kovayla doldurmak için \"en az\" kaç kova suya ihtiyaç vardır?","4 kova",[],"30 ÷ 8 1/2 = 30 × (2/17) = 60/17 = 3 9/17 (kova)\n3 kova akvaryumu doldurmaya yetmez, bu nedenle en az 4 kova gerekir.\nCevap: En az 4 kova suya ihtiyaç vardır. | Değerlendirme ölçütü: 3 9/17 kova veya 3 kova yazmak sonuç puanını kaybettirir.","word","Kesir bölmesinde yukarı yuvarlama (en az kaç kova gerekir)",null],[3,"Anne 2 1/2 L soya sütünü her biri 4/5 L kapasiteli şişelere dolduruyor:\n(a) En fazla ______ şişe doldurulabilir;\n(b) Şişeler doldurulduktan sonra ______ L soya sütü artar;\n(c) Anne \"bir şişe daha\" doldurmak isterse, en az ______ L daha soya sütü eklemesi gerekir.","(a) 3; (b) 1/10; (c) 7/10",[],"(a) (5/2) ÷ (4/5) = 25/8 = 3 1/8 şişe, yani en fazla 3 şişe doldurulabilir;\n(b) Kalan soya sütü = 2 1/2 - 3 × (4/5) = 5/2 - 12/5 = 1/10 L (Dikkat: 1/8 L DEĞİL! 1/8, \"bir şişenin 1/8'i\" demektir);\n(c) Hâlâ gereken miktar = 4/5 - 1/10 = 8/10 - 1/10 = 7/10 L. | Değerlendirme ölçütü: (b) şıkkında en sık yapılan hata 1/8 L yazmaktır (şişe kesrini litre ile karıştırmak), 0 puan!","fill","Seçici sınav zor sorusu: litre cinsinden gerçek kalan miktar ve bir şişe daha doldurmak için gereken miktar",null],[3,"Ming Hin ödev yapmak için 1 3/4 saat harcadı. Eğer ödevine `öğleden sonra 4:00`'te başladıysa, saat ______'da bitirmiştir. (Cevabınızı \"24 saatlik zaman biçiminde\" yazınız)","17:45",[],"1 3/4 saat = 1 saat 45 dakika; öğleden sonra 4:00 = 16:00; 16:00 + 1 saat 45 dakika = 17:45. | Değerlendirme ölçütü: 5:45 p.m. yazmak (24 saatlik zaman biçimi değil) 0 puan alır; 3/4 saati 34 dk veya 75 dk olarak almak da 0 puan alır.","fill","Kesirli saatleri dakikaya çevirme ve 12 saatlik zamandan 24 saatlik zamana geçiş",null],[1,"Her bölümü en sade kesir biçiminde ifade ediniz: (a) 4 ÷ 12 = ______; (b) 16 ÷ 14 = ______ (en sade tam sayılı kesir olarak).","(a) 1/3; (b) 1 1/7",[],"(a) 4/12 = 1/3; (b) 16/14 = 8/7 = 1 1/7. | Değerlendirme ölçütü: En sade şekline indirilmezse puan kırılır.","fill","İki tam sayının bölümünü en sade kesir olarak ifade etme",null],[1,"5A sınıfında 14 erkek ve 16 kız öğrenci vardır.\n(a) Kızların sayısı erkeklerin sayısının ______ katıdır (en sade tam sayılı kesir olarak);\n(b) Erkekler tüm sınıfın ______'ini oluşturur (en sade kesir olarak).","(a) 1 1/7; (b) 7/15",[],"(a) 16 ÷ 14 = 1 1/7 kat; (b) Tüm sınıf = 14 + 16 = 30 öğrenci, dolayısıyla erkekler 14/30 = 7/15'ini oluşturur. | Değerlendirme ölçütü: Her boşluk 1 puan; sadeleştirilmezse puan kırılır.","fill","Tüm sınıfın kesrini bulma (önce toplam öğrenci sayısını topla ve sadeleştir)",null],[2,"Anne 2 5/8 kg yumuşak şekeri 7 eşit paya bölüyor. Küçük erkek kardeş bir pay alıyor ve \"bir payın yarısını\" yiyor. Küçük erkek kardeş ______ kg yumuşak şeker yemiş olur. (En sade biçimde)","3/16",[],"Her payın ağırlığı: 2 5/8 ÷ 7 = (21/8) × (1/7) = 3/8 kg; bir payın yarısı = (3/8) × (1/2) = 3/16 kg. | Değerlendirme ölçütü: \"Bir payın yarısını\" almayı unutmak (3/8 yazmak) 0 puan alır.","fill","İki adımlı kesir bölmesi: 7 paya böl, sonra \"bir payın yarısını\" al",null],[2,"Babanın arabasının yakıt deposunda 33 1/2 L benzin vardır. Her gün işe gidiş-geliş 3 3/10 L benzin harcamaktadır. Depodaki benzinle işe en fazla kaç gidiş-geliş yapılabilir? ______","10",[],"(33 1/2) ÷ (3 3/10) = (67/2) × (10/33) = 335/33 = 10 5/33 (sefer); kalan benzin bir gidiş-gelişe daha yetmez, bu yüzden en fazla 10 kez gidip gelebilir. | Değerlendirme ölçütü: Doğru cevap için puan verilir.","fill","Maksimum gidiş-geliş sayısı için kesir bölmesinde aşağı yuvarlama",null]],"MATH-P5-07-DECMUL":[[1,"1.06 × 3.2 = ?","3.392",[],"106 × 32 = 3392; iki sayının toplam 2 + 1 = 3 ondalık basamağı vardır, sonuç 3.392 olur. | Değerlendirme ölçütü: Doğru cevap için puan verilir.","fill","2 ondalık basamaklı sayı ile 1 ondalık basamaklı sayıyı çarparken virgül/nokta konumu",null],[1,"0.02 × 0.05 = ?","0.001",[],"2 × 5 = 10; iki sayının toplam 2 + 2 = 4 ondalık basamağı vardır, önce 0.0010 elde edilir, ardından sondaki 0 atılarak 0.001 bulunur. | Değerlendirme ölçütü: Yanlışlıkla 0.01 veya 0.0001 yazılması çok kolaydır (0 puan).","fill","Başa sıfır ekleme ve sondaki sıfırı atma gerektiren ondalık sayı çarpması",null],[1,"24.8 × 25 = ?","620",[],"24.8 sayısını 6.2 × 4 olarak ayırın; 6.2 × (4 × 25) = 6.2 × 100 = 620. | Değerlendirme ölçütü: Sondaki .0'ı atın ve tam sayı olarak 620 yazın.","fill","Akıllı hesaplama: 100 elde etmek için 4 çarpanını ayırarak ondalık sayıyı 25 ile çarpma",null],[1,"8.3 × 0.14 = ? (Cevabınızı en yakın onda birliğe yuvarlayınız)","1.2",[],"8.3 × 0.14 = 1.162; en yakın onda birliğe yuvarlarken yüzde birler basamağındaki rakam 6 >= 5 olduğundan yukarı yuvarlanarak 1.2 olur. | Değerlendirme ölçütü: Yuvarlanmazsa (1.162 yazılırsa) puan kırılır.","fill","Ondalık sayıların çarpımını en yakın onda birliğe yuvarlama",null],[1,"Aşağıdaki ifadelerden hangisi \"21.49 × 9.9\" değerini tahmin etmek için en uygundur?","21 × 10",["21 × 9","22 × 9","22 × 10"],"21.49 sayısının onda birler basamağında 4 olduğundan yaklaşık 21'e aşağı yuvarlanır; 9.9 sayısının onda birler basamağında 9 olduğundan yaklaşık 10'a yukarı yuvarlanır; dolayısıyla 21 × 10 en uygundur. | Değerlendirme ölçütü: 21 × 10 seçildiğinde puan verilir.","mc","Ondalık çarpma işlemini tahmin etme",null],[1,"El sanatları odasında başlangıçta her biri 4.83 m uzunluğunda 5 rulo kurdele vardı. 13.45 m kullanıldıktan sonra kaç m kurdele kalmıştır?","10.7 m",["1.7 m","17.7 m","24.15 m"],"4.83 × 5 - 13.45 = 24.15 - 13.45 = 10.7 m. | Değerlendirme ölçütü: 10.7 m seçildiğinde puan verilir.","mc","Ondalık çarpma ve çıkarma uygulaması",null],[2,"Bir kuru deniz ürünleri dükkânı kurutulmuş kalamarları her biri 0.6 kg'lık paketlere koymaktadır. Kurutulmuş kalamarın kg fiyatı $32.4'tır. Anne 7 paket kurutulmuş kalamar alır. Toplamda ne kadar ödemesi gerekir? (Cevabınızı en yakın onda birliğe yuvarlayınız)","$136.1",[],"Ödenecek toplam tutar: 32.4 × 0.6 × 7 = 19.44 × 7 = 136.08 (dolar) ≈ 136.1 (dolar)\nCevap: Toplamda yaklaşık $136.1 ödemesi gerekir. | Değerlendirme ölçütü: Doğru işlem satırı; son cevap en yakın onda birliğe yuvarlanmalıdır ($136.1).","word","Toplam fiyatı bulmak için zincirleme ondalık çarpma ve en yakın onda birliğe yuvarlama",null],[1,"1.25 × 9 = ?","11.25",[],"125 × 9 = 1125, iki ondalık basamak ayrıldığında 11.25 olur (veya 1.25 × 8 + 1.25 = 10 + 1.25 = 11.25). | Değerlendirme ölçütü: Doğru cevap için puan verilir.","fill","2 ondalık basamaklı bir sayıyı 1 basamaklı tam sayıyla çarpma",null]],"MATH-P5-06-DECSHIFT":[[1,"Aşağıdaki ifadelerden hangisinin değeri \"0.54 × 5.3\" ile aynıdır?","5.4 × 0.53",["5.4 × 5.3","54 × 5.3","54 × 0.0053"],"0.54 × 5.3 işleminde toplam 2 + 1 = 3 ondalık basamak vardır; 5.4 × 0.53 işleminde de aynı anlamlı rakamlarla toplam 1 + 2 = 3 ondalık basamak bulunur, dolayısıyla çarpım değişmez. | Değerlendirme ölçütü: 5.4 × 0.53 seçildiğinde puan verilir.","mc","Zıt yönlü ondalık basamak kaydırmaları altında çarpımın değişmezliği",null]],"MATH-P5-05-DEC3":[[1,"Aşağıdaki sayılardan hangisi en küçüktür?","8.523",["8.53","9","8.8"],"Sırasıyla birler, onda birler ve yüzde birler basamaklarını karşılaştırın: 8.523 < 8.53 < 8.8 < 9. | Değerlendirme ölçütü: 8.523 seçildiğinde puan verilir.","mc","Ondalık sayıları karşılaştırma (daha fazla ondalık basamak daha büyük olduğu anlamına gelmez)",null],[2,"Ağabeyin ağırlığı 59.5997 kg'dır. Ağırlığı en yakın \"yüzde birliğe\" yuvarlandığında sonuç nedir?","59.60 kg",["59 kg","59.59 kg","59.6 kg"],"En yakın yüzde birliğe yuvarlarken binde birler basamağındaki 9 yukarı yuvarlanır; yüzde birler basamağındaki 9 + 1 = 10 onda birler basamağına 1 elde vererek 6 yapar ve hassasiyeti göstermek için \"yüzde birler basamağındaki 0 mutlaka korunur\", yani 59.60 kg yazılır! | Değerlendirme ölçütü: 59.6 kg seçeneğini işaretlemek klasik bir sınav tuzağıdır (yuvarlanan basamaktaki sondaki 0'ı asla atmayınız)!","mc","En yakın yüzde birliğe yuvarlama: sondaki 0'ı koruma kırmızı çizgi kuralı!",null],[2,"\"42.573\" sayısında \"5\" rakamı ile \"3\" rakamının temsil ettiği değerler arasındaki fark ______'dir.","0.497",[],"Onda birler basamağındaki \"5\" rakamı 0.5 değerini, binde birler basamağındaki \"3\" rakamı 0.003 değerini temsil eder; fark = 0.500 - 0.003 = 0.497. | Değerlendirme ölçütü: Doğru cevap için puan verilir; öğrenciler sıkça yanlışlıkla 0.5 - 0.3 = 0.2 veya 5 - 3 = 2 hesaplar.","fill","Bir ondalık sayıdaki iki basamak değeri arasındaki fark (çıkarmak için sıfırlarla basamak tamamlama)",null],[2,"Bir kovanın kapasitesi 2.3 L'dir ve içinde zaten 1.25 L su vardır. 1.8 L'lik bir şişedeki su, kova tamamen dolana kadar kovaya boşaltılır. Şişede kaç L su kalmıştır?","0.75 L",[],"Kovayı doldurmak için gereken su: 2.3 - 1.25 = 1.05 (L)\nŞişede kalan su: 1.8 - (2.3 - 1.25) = 1.8 - 1.05 = 0.75 (L)\nCevap: Şişede 0.75 L su kalmıştır. | Değerlendirme ölçütü: Parantez kullanarak 1.8 - (2.3 - 1.25) yazınız veya iki adımı açıkça gösteriniz.","word","Kısmen dolu bir kovayı doldurduktan sonra şişede kalan suyu bulma",null],[3,"Abla \"6, 8, 4, 2\" sayı kartlarını ve bir ondalık noktasını kullanarak \"en büyük 2 ondalık basamaklı sayıyı\" oluştururken, küçük erkek kardeş aynı dört kartı kullanarak \"en küçük 2 ondalık basamaklı sayıyı\" oluşturuyor. İki sayı arasındaki fark ______'dır.","61.56",[],"En büyük 2 ondalık basamaklı sayı 86.42, en küçük 2 ondalık basamaklı sayı ise 24.86'dır; fark = 86.42 - 24.86 = 61.56. | Değerlendirme ölçütü: Ondalık çıkarma sırasında hem yüzde birler hem de onda birler basamağındaki onluk bozmaları dikkatlice kontrol ediniz.","fill","4 kartla oluşturulan en büyük ve en küçük 2 ondalık basamaklı sayılar arasındaki fark",null],[1,"50 - 1.49 = ?","48.51",[],"50.00 - 1.49 = 48.51. | Değerlendirme ölçütü: Doğru cevap için puan verilir.","fill","Onluk bozma ile tam sayıdan 2 ondalık basamaklı sayıyı çıkarma",null]],"MATH-P5-10-PARAAREA":[[2,"Paralelkenarın alanını bulunuz. Alanı ______ cm²'dir.","126",[],"Paralelkenarın alanı = taban × ilgili yükseklik = 14 × 9 = 126 cm² (11 cm'lik eğik kenar yükseklik değildir; çeldiricidir!). | Değerlendirme ölçütü: Eğik kenarla çarpmak (14 × 11 = 154) 0 puan alır.","fill","Gereksiz çeldirici olarak eğik kenarın verildiği paralelkenar alanı",{"kind":"parallelogram_area","baseCm":14,"heightCm":9,"slantCm":11}],[1,"Bir paralelkenarın alanı 702 m², yüksekliği 26 m ve eğik kenarı 30 m'dir. İlgili tabanının uzunluğu ______ m'dir.","27",[],"Taban = Alan ÷ Yükseklik = 702 ÷ 26 = 27 m (30 m'lik eğik kenar çeldiricidir). | Değerlendirme ölçütü: Eksik veya yanlış birim için puan kırılır.","fill","Alan ve yükseklik verildiğinde paralelkenarın tabanını bulma (eğik kenar çeldiricili)",{"kind":"parallelogram_find_base","areaM2":702,"heightM":26,"slantM":30}],[1,"Bir paralelkenarın tabanı 20 cm, eğik kenarı 25 cm ve alanı 440 cm²'dir. Yüksekliği kaç cm'dir?","22 cm",["20 cm","25 cm","44 cm"],"Yükseklik = Alan ÷ Taban = 440 ÷ 20 = 22 cm. | Değerlendirme ölçütü: 22 cm seçildiğinde puan verilir.","mc","Alan ve taban verildiğinde paralelkenarın yüksekliğini bulma",{"kind":"parallelogram_find_h","areaCm2":440,"baseCm":20,"slantCm":25}],[2,"Bir paralelkenarın iki komşu kenarı sırasıyla 15 cm ve 10 cm uzunluğundadır. 15 cm'lik kenara ait yükseklik 8 cm olduğuna göre, 10 cm'lik kenara ait yükseklik ______ cm'dir.","12",[],"Önce paralelkenarın alanını bulun = 15 × 8 = 120 cm²; ardından aynı alanı diğer taban olan 10 cm'ye bölün: ilgili yükseklik = 120 ÷ 10 = 12 cm. | Değerlendirme ölçütü: Doğru cevap için puan verilir; klasik çift taban-yükseklik dönüşüm problemi!","fill","Paralelkenarın ilgili taban ve yüksekliği: eşit alanı kullanarak diğer yüksekliği bulma",null],[3,"25 m uzunluğunda ve 16 m genişliğindeki dikdörtgen bir çim alanın içinden, üst kenardan alt kenara doğru uzanan 3 m genişliğinde eğik bir paralelkenar çakıl yol yapılıyor (tabanı 3 m ve dik yüksekliği 16 m). Kalan çim alanın toplam alanı ______ m²'dir.","352",[],"Yolun alanı = 3 × 16 = 48 m²; soldaki ve sağdaki çim parçaları yan yana kaydırılarak birleştirildiğinde uzunluğu (25 - 3) = 22 m ve genişliği 16 m olan bir dikdörtgen oluşur, yani alan = 22 × 16 = 352 m². | Değerlendirme ölçütü: Doğru cevap için puan verilir.","fill","İleri alan: dikdörtgenden paralelkenar yolu çıkarma (aynı taban ve yükseklik)",null]],"MATH-P5-11-TRIAREA":[[1,"Bir üçgenin tabanı 16 cm ve bu tabana ait yüksekliği 11 cm'dir. Alanı ______ cm²'dir.","88",[],"Üçgenin alanı = taban × yükseklik ÷ 2 = 16 × 11 ÷ 2 = 88 cm². | Değerlendirme ölçütü: 2'ye bölmeyi unutup 176 yazmak 0 puan alır.","fill","Üçgen alanı: 2'ye bölmeyi unutma",{"kind":"triangle_area_basic","baseCm":16,"heightCm":11}],[2,"Geniş açılı üçgeni dikkatlice inceleyiniz. Bu üçgenin alanı ______ cm²'dir.","300",[],"Geniş açılı üçgenin tabanı yalnızca düz çizgi olan 25 cm'lik kenardır (20 cm'lik noktalı uzantıyı asla eklemeyin!). Alan = 25 × 24 ÷ 2 = 300 cm². | Değerlendirme ölçütü: Tabanı 25 + 20 = 45 cm almak (540 cm² bulmak) 0 puan alır! Klasik bir sınav tuzağıdır.","fill","Geniş açılı üçgende dış yükseklik: noktalı taban uzantısını dâhil etmeyiniz!",{"kind":"obtuse_triangle_ext_height","baseCm":25,"extCm":20,"heightCm":24}],[1,"Bir dik üçgenin üç kenarının uzunlukları 6 cm, 8 cm ve 10 cm'dir. Alanı ______ cm²'dir.","24",[],"Dik açıya komşu olan iki kısa kenar (6 cm ve 8 cm) birbirine diktir ve taban ile yükseklik görevi görür; 10 cm'lik hipotenüs kullanılmaz. Alan = 6 × 8 ÷ 2 = 24 cm². | Değerlendirme ölçütü: 10 cm'lik hipotenüsü kullanmak 0 puan alır.","fill","Dik üçgen: iki dik kenar taban ve yüksekliktir (hipotenüs çeldiricisi)",null],[1,"Bir üçgenin alanı 108 cm² ve tabanı 18 cm'dir. Yüksekliği ______ cm'dir.","12",[],"Yükseklik = Alan × 2 ÷ Taban = 108 × 2 ÷ 18 = 12 cm. | Değerlendirme ölçütü: En yaygın hata 2 ile çarpmayı unutmaktır (108 ÷ 18 = 6 cm hesaplamak), 0 puan!","fill","Alan ve tabandan üçgenin yüksekliğini bulma (önce 2 ile çarpılmalıdır)",null],[1,"İki üçgen bir çift paralel doğru arasında yer almaktadır. İkisinin de tabanları aynı paralel doğru üzerindedir ve eşit uzunlukta olup 12 cm'dir; iki paralel doğru arasındaki uzaklık ise 7 cm'dir. İki üçgen arasındaki alan farkı ______ cm²'dir.","0",[],"Paralel doğrular her yerde eşit uzaklıktadır, bu nedenle her iki üçgenin de aynı tabanı (12 cm) ve eşit yüksekliği (7 cm) vardır; her birinin alanı 42 cm² olduğundan alan farkı 0 cm²'dir. | Değerlendirme ölçütü: Doğru cevap için puan verilir.","fill","Tabanları ve yükseklikleri eşit olan üçgenlerin alanlarının eşit olduğu kavramı",null]],"MATH-P5-12-TRAPAREA":[[1,"Bir yamuğun üst tabanı 12 m, alt tabanı 18 m ve yüksekliği 10 m'dir. Bu yamuğun alanı ______ m²'dir.","150",[],"Yamuğun alanı = (12 + 18) × 10 ÷ 2 = 30 × 10 ÷ 2 = 150 m². | Değerlendirme ölçütü: Doğru cevap için puan verilir.","fill","Yamuk alanı formülü: (üst taban + alt taban) × yükseklik ÷ 2",{"kind":"trapezium_area","topM":12,"bottomM":18,"heightM":10}],[1,"Sağdaki şekil, 10 cm'lik ortak bir kenar boyunca üst üste birleştirilmiş bir üst ve bir alt yamuktan oluşmaktadır: üst yamuğun üst tabanı 15 cm, alt tabanı 10 cm ve yüksekliği 6 cm; alt yamuğun üst tabanı 10 cm, alt tabanı 20 cm ve yüksekliği 8 cm'dir. Tüm şeklin alanı ______ cm²'dir.","195",[],"Üst yamuk = (15 + 10) × 6 ÷ 2 = 75 cm²; alt yamuk = (10 + 20) × 8 ÷ 2 = 120 cm²; toplam alan = 75 + 120 = 195 cm². | Değerlendirme ölçütü: Doğru cevap için puan verilir.","fill","Üst üste konulmuş iki yamuktan oluşan bileşik şeklin alanı",{"kind":"double_trapezium_area","top1":15,"mid":10,"h1":6,"bot2":20,"h2":8}],[2,"Sağdaki şekil, iki özdeş karenin yan yana konulmasıyla oluşturulmuştur. Tüm şeklin çevresi 48 cm'dir. \"Bir\" karenin alanı kaç cm²'dir?","64 cm²",["36 cm²","128 cm²","144 cm²"],"Yan yana duran iki karenin 6 dış kenarı vardır (8 değil!); her kenar = 48 ÷ 6 = 8 cm; bir karenin alanı = 8 × 8 = 64 cm². | Değerlendirme ölçütü: 64 cm² seçildiğinde puan verilir; 8'e bölerek kenarı 6 cm bulmak yanlış seçenek olan 36 cm²'ye götürür.","mc","Yan yana iki özdeş kare: alanı bulmak için çevrede 6 kenar vardır (8 değil!)",{"kind":"two_squares_perim","totalPerimCm":48}],[2,"Sağdaki şekil, üst tabanı 14 cm ve alt tabanı 38 cm olan bir yamuktur. Tabanı 38 cm ve tepe noktası üst taban üzerinde olan boyalı üçgenin alanı 380 cm²'dir.\n(a) Bu yamuğun yüksekliği ______ cm'dir;\n(b) Tüm yamuğun alanı ______ cm²'dir.","(a) 20; (b) 520",[],"(a) Üçgen ve yamuk \"aynı yüksekliği\" paylaşır: yükseklik = 380 × 2 ÷ 38 = 20 cm;\n(b) Yamuğun alanı = (14 + 38) × 20 ÷ 2 = 52 × 10 = 520 cm². | Değerlendirme ölçütü: Her boşluk 1 puan; sık sorulan klasik geometri problemi!","fill","İçine çizilmiş boyalı üçgenin alanından yamuğun yüksekliğini ve toplam alanını bulma",{"kind":"trapezium_shaded_tri_height","topCm":14,"bottomCm":38,"triAreaCm2":380}],[1,"16 cm uzunluğunda ve 10 cm genişliğindeki dikdörtgen bir kartın alt kenarından tabanı 16 cm ve yüksekliği 6 cm olan üçgen bir parça kesilip çıkarılıyor. Kalan boyalı kısmın alanı ______ cm²'dir.","112",[],"Dikdörtgenin alanı = 16 × 10 = 160 cm²; üçgen kesik = 16 × 6 ÷ 2 = 48 cm²; kalan alan = 160 - 48 = 112 cm². | Değerlendirme ölçütü: Doğru cevap için puan verilir.","fill","Boyalı bileşik şeklin alanı için tamamlama/çıkarma yöntemi",{"kind":"rect_minus_tri","rectL":16,"rectW":10,"triBase":16,"triH":6}],[1,"Bir yamuğun alanı 120 cm², yüksekliği 10 cm ve üst tabanı 9 cm'dir. Alt tabanının uzunluğu ______ cm'dir.","15",[],"Üst taban + alt taban = Alan × 2 ÷ Yükseklik = 120 × 2 ÷ 10 = 24 cm; alt taban = 24 - 9 = 15 cm. | Değerlendirme ölçütü: Doğru cevap için puan verilir.","fill","Alan, yükseklik ve üst taban verildiğinde yamuğun alt tabanını bulma",null],[2,"Kareli kâğıt üzerine bir ok deseni çizilmiştir (8 cm uzunluğunda ve 4 cm genişliğinde dikdörtgen bir gövde ile tabanı 8 cm ve yüksekliği 5 cm olan üçgen bir ok başının birleşiminden oluşmaktadır). Tüm ok deseninin alanı ______ cm²'dir.","52",[],"Gövde alanı = 8 × 4 = 32 cm²; ok başı alanı = 8 × 5 ÷ 2 = 20 cm²; toplam alan = 32 + 20 = 52 cm². | Değerlendirme ölçütü: Doğru cevap için puan verilir.","fill","Bir ok bileşik şeklini dikdörtgen ve üçgene ayırma",{"kind":"arrow_polygon_area","rectL":8,"rectW":4,"triBase":8,"triH":5}],[3,"Bir çiftçi düz bir taş duvara yaslayarak dik yamuk şeklinde bir sebze bahçesi çevirmek için 46 m tel örgü kullanmaktadır (eğik kenar taş duvara yaslıdır; tel örgü ise üst tabanı, alt tabanı ve 14 m'lik dik yüksekliği oluşturmaktadır). Bu bahçenin alanı ______ m²'dir.","224",[],"Üst taban + alt taban = 46 - 14 = 32 m (iki tabanın ayrı ayrı uzunluklarını bilmeye gerek yoktur!); yamuğun alanı = 32 × 14 ÷ 2 = 224 m². | Değerlendirme ölçütü: \"Üst taban + alt taban = 32\" değerini doğrudan bir bütün olarak yerine koyunuz.","fill","Duvara yaslı çevrilen yamuk (toplam telden yüksekliği çıkarmak tabanların toplamını verir)",null],[1,"Sağdaki şekilde O noktası dairenin merkezi, OE uzunluğu 8 cm olan bir yarıçap ve CF doğru parçası merkez O'dan geçerek her iki ucu çember üzerinde bulunan bir doğru parçasıdır. CF'nin uzunluğu ______ cm'dir.","16",[],"CF doğru parçası merkezden geçip her iki ucu çember üzerinde olduğu için bir çaptır; çap = yarıçap × 2 = 8 × 2 = 16 cm. | Değerlendirme ölçütü: Doğru cevap için puan verilir.","fill","Çap, yarıçapın 2 katına eşittir",{"kind":"circle_parts","center":"O","radiusCm":8,"diameterSeg":"CF","radiusSeg":"OE"}],[1,"Dairenin özellikleriyle ilgili aşağıdaki ifadelerden hangisi \"yanlıştır\"?","Çember üzerindeki iki noktayı birleştiren bir doğru parçası çaptan daha uzun olabilir",["Çap, bir dairedeki en uzun doğru parçasıdır","Bir dairede sonsuz sayıda çap çizilebilir","İki yarıçapın uzunlukları toplamı bir çapa eşittir"],"Çember üzerindeki herhangi iki noktayı birleştiren hiçbir doğru parçası (kiriş) çaptan daha uzun olamaz, bu nedenle bu ifade yanlıştır. | Değerlendirme ölçütü: Yanlış ifadeyi seçtiğinizde puan verilir.","mc","Çapın bir dairedeki en uzun doğru parçası olduğunu belirleme",null],[1,"İki özdeş teğet daire, ABCD dikdörtgeninin içine yan yana tam olarak sığmaktadır. Dikdörtgenin BC genişliği 12 cm'dir. Dikdörtgenin AB uzunluğu ______ cm ve her bir dairenin yarıçapı ______ cm'dir.","24, 6",[],"Dikdörtgenin genişliği bir dairenin çapına eşittir (12 cm), dolayısıyla yarıçap = 12 ÷ 2 = 6 cm; uzunluk iki çapa eşittir = 12 × 2 = 24 cm. | Değerlendirme ölçütü: Her boşluk 1 puan.","fill","Bir dikdörtgenin içine yan yana çizilmiş iki özdeş daire (uzunluk = 2 × genişlik)",{"kind":"rect_two_circles","rectWidthBC":12}],[1,"Üst tabanı 30 cm, alt tabanı 60 cm ve yüksekliği 30 cm olan yamuk şeklindeki bir kartondan mümkün olan \"en büyük\" daire kesilip çıkarılıyor. Bu dairenin çapı kaç cm'dir?","30 cm",["15 cm","45 cm","60 cm"],"Dairenin çapı yamuğun yüksekliğini (30 cm) aşamaz ve üst taban da bunu karşılayacak kadar geniştir, dolayısıyla maksimum çap 30 cm'dir. | Değerlendirme ölçütü: 30 cm seçildiğinde puan verilir.","mc","Bir yamuk veya dikdörtgenden kesilebilecek en büyük daire en kısa yükseklik/genişlik ile sınırlıdır",{"kind":"trapezium_max_circle","topCm":30,"bottomCm":60,"heightCm":30}],[2,"Sağdaki karenin içine her birinin yarıçapı 5 cm olan 4 özdeş daire tam olarak sığmaktadır (2 satır × 2 sütun). Bu karenin alanı kaç cm²'dir?","400 cm²",["100 cm²","200 cm²","80 cm²"],"Her dairenin çapı = 5 × 2 = 10 cm; her kenar boyunca 2 daire bulunduğundan karenin bir kenarı = 10 × 2 = 20 cm; alan = 20 × 20 = 400 cm². | Değerlendirme ölçütü: 400 cm² seçildiğinde puan verilir; 2 ile çarpmayı unutup çap ile yarıçapı karıştırarak yanlışlıkla 100 cm² seçmek çok kolaydır.","mc","Bir karenin içine yerleştirilmiş 4 özdeş daire (kenar uzunluğu = 4 yarıçap!)",{"kind":"square_four_circles","radiusCm":5}],[2,"Yarıçapı 4 cm olan bir daire, eğik duran bir ABCD karesinin içine tam olarak yerleştirilmiştir (çember dört kenarın tümüne dokunmaktadır). ABCD karesinin alanı ______ cm²'dir.","64",[],"Kare ister eğik ister düz olsun, kenar uzunluğu dairenin çapına eşittir = 4 × 2 = 8 cm; alan = 8 × 8 = 64 cm². | Değerlendirme ölçütü: Doğru cevap için puan verilir.","fill","Bir daireyi çevreleyen karenin (eğik olsa bile) kenar uzunluğu çapa eşittir",{"kind":"circle_inscribed_square_outer","radiusCm":4}],[2,"Üç daire (büyük, orta ve küçük) dıştan birbirine teğettir ve yarıçapları sırasıyla 15 cm, 10 cm ve 5 cm'dir. X, Y ve Z üç dairenin merkezleridir ve birleştirilerek XYZ üçgeni oluşturulmuştur. XYZ üçgeninin çevresi kaç cm'dir?","60 cm",[],"Üç kenar uzunluğu (15 + 10), (10 + 5) ve (15 + 5) olur, yani her yarıçap iki kez sayılır:\nÇevre: (15 + 10 + 5) × 2 = 30 × 2 = 60 (cm)\nCevap: XYZ üçgeninin çevresi 60 cm'dir. | Değerlendirme ölçütü: İşlem satırı, birim ve cevap cümlesi gereklidir; 2 ile çarpmayı unutmak (30 cm) puan kaybettirir.","word","İkişer ikişer teğet üç dairenin merkez üçgeninin çevresi = 2(r1 + r2 + r3)",{"kind":"three_tangent_circles_triangle","r1":15,"r2":10,"r3":5}],[2,"Siu Ching, resim kâğıdı üzerine çapı 9 cm olan bir daire çizmek için pergel kullanmak istemektedir. Pergelin iki ayağı birbirinden ______ cm açılmalıdır.","4.5 (veya 4 1/2)",[],"Pergelin iki ayağı arasındaki mesafe dairenin yarıçapına eşittir: 9 ÷ 2 = 4.5 cm. | Değerlendirme ölçütü: 9 cm yazmak (çap ile yarıçapı karıştırmak) 0 puan alır.","fill","Pergel açıklığı çapa değil, \"yarıçapa\" eşittir",null],[3,"Sağdaki şekil, her bitişik dairenin çemberinin tam olarak komşu dairenin merkezinden geçtiği, bir sıra hâlinde dizilmiş 4 özdeş daireyi göstermektedir. En soldaki A noktasından en sağdaki B noktasına kadar olan toplam AB uzunluğu 80 cm olduğuna göre, her bir dairenin yarıçapı kaç cm'dir?","16 cm",["10 cm","20 cm","12 cm"],"4 dairede merkezden merkeze 3 aralık (her biri 1r), artı en soldaki dairenin sol yarıçapı (1r) ve en sağdaki dairenin sağ yarıçapı (1r) vardır; dolayısıyla AB = 3r + 2r = 5r! Bu yüzden r = 80 ÷ 5 = 16 cm. | Değerlendirme ölçütü: 16 cm seçildiğinde puan verilir; birçok öğrenci yanlışlıkla 4 çap (8r) veya 4 yarıçap (4r) olduğunu varsayar!","mc","İleri düzey soru: komşu merkezlerden geçen 4 kesişen dairenin toplam uzunluğu 5r'dir!",{"kind":"four_overlapping_circles_line","count":4,"totalLenCm":80}],[3,"Bir karenin içine büyük bir daire (merkezi M) yerleştirilmiştir; büyük dairenin içine M'den geçen orta boy bir daire (merkezi N) yerleştirilmiştir; orta boy dairenin içine de N'den geçen küçük bir daire (merkezi O) yerleştirilmiştir. Küçük dairenin yarıçapı 3 cm olduğuna göre, karenin çevresi ______ cm'dir.","96",[],"Küçük dairenin yarıçapı 3 cm -> çapı 6 cm = orta boy dairenin yarıçapı; orta boy dairenin çapı 12 cm = büyük dairenin yarıçapı; büyük dairenin çapı 24 cm = karenin kenarı! Karenin çevresi = 24 × 4 = 96 cm. | Değerlendirme ölçütü: Adım adım ikiye katlama (3 -> 6 -> 12 -> 24 -> ×4 = 96), klasik bir ileri düzey soru!","fill","Adım adım ikiye katlanan iç içe üç daire (küçük çap = orta yarıçap, orta çap = büyük yarıçap)",{"kind":"nested_3_circles_in_square","smallRadiusCm":3}],[1,"Tam olarak aynı şekil ve boyuttaki iki \"yamuk\" bir araya getirildiğinde her zaman bir ______ oluşturur.","paralelkenar",["kare","dikdörtgen","eşkenar dörtgen"],"Yamuklardan biri 180° döndürülüp eğik bir kenarı boyunca diğeriyle birleştirildiğinde, her biri (üst taban + alt taban) uzunluğunda iki paralel yatay kenar elde edilir ve her zaman bir paralelkenar oluşur (yamuk alanı formülü de buradan türetilir). | Değerlendirme ölçütü: paralelkenar seçildiğinde puan verilir.","mc","İki özdeş yamuk birleştirilerek her zaman bir paralelkenar oluşturulabilir",null]],"MATH-P5-16-PRISMPYR":[[1,"Bir kürenin merkezi O noktasıdır ve A, B, C, D, E noktalarının tümü kürenin yüzeyi üzerindedir. Hangi iki nokta arasındaki uzaklığın diğerleriyle aynı olması \"zorunlu değildir\"?","D ve E",["A ve O","B ve O","C ve O"],"O merkezinden küre yüzeyindeki herhangi bir noktaya olan uzaklık yarıçapa eşittir (OA = OB = OC); ancak yüzeydeki iki nokta olan D ve E arasındaki uzaklık konumlarına bağlıdır ve yarıçapa eşit olmak zorunda değildir. | Değerlendirme ölçütü: D ve E seçildiğinde puan verilir.","mc","Küre merkezinden yüzey noktalarına olan uzaklıklar eşittir (ancak iki yüzey noktası arasındaki uzaklık eşit olmak zorunda değildir)",{"kind":"sphere_points","center":"O","surfacePoints":["A","B","C","D","E"]}],[1,"Bir küre yatay olarak kesilerek X, Y ve Z olmak üzere üç dairesel kesit elde ediliyor; bunlardan yalnızca Y kesiti O merkezinden geçmektedir. (a) Hangi kesitin alanı en büyüktür? ______ kesiti; (b) Tüm kesitler şekil olarak ______'dir.","(a) Y; (b) daire (veya dairesel)",[],"Bir kürenin her kesiti bir dairedir ve merkezden geçen kesit en büyük yarıçapa sahip olduğu için en büyük alana sahiptir. | Değerlendirme ölçütü: Her boşluk 1 puan.","fill","Bir kürenin merkezinden geçen kesit en büyük alana sahiptir",{"kind":"sphere_cross_sections","sections":["X (üste yakın)","Y (merkezden geçen)","Z (alta yakın)"]}],[1,"Bir küpün toplamda ______ köşesi, ______ yüzü ve ______ ayrıtı vardır. (Puan almak için tümü doğru olmalıdır)","8, 6, 12",[],"Bir küpün (özel bir dörtgen prizma) 8 köşesi, 6 kare yüzü ve 12 eşit ayrıtı vardır. | Değerlendirme ölçütü: Puan almak için tüm cevaplar doğru olmalıdır.","fill","Küpün temel özellikleri (köşeler, yüzler, ayrıtlar; ya hep ya hiç)",null],[1,"Bir altıgen prizmanın toplamda ______ ayrıtı, ______ yüzü ve ______ köşesi vardır.","18, 8, 12",[],"n-gen bir prizma için: ayrıt sayısı = 3n = 18, yüz sayısı = n + 2 = 8, köşe sayısı = 2n = 12. | Değerlendirme ölçütü: Her boşluk 1 puan.","fill","Altıgen prizmada ayrıt, yüz ve köşe sayıları için formüller (3n, n+2, 2n)",null],[1,"Bir 3 boyutlu şeklin 12 ayrıtı ve 7 köşesi vardır. Bu 3 boyutlu şeklin adı ______'tir.","altıgen piramit",[],"Formülleri kontrol edelim: bir dörtgen prizmanın 12 ayrıtı ancak 8 köşesi vardır; bir altıgen piramidin ise 2 × 6 = 12 ayrıtı ve 6 + 1 = 7 köşesi vardır, yani bu bir altıgen piramittir! | Değerlendirme ölçütü: Dikdörtgenler prizması / küp (12 ayrıt ama 8 köşe) cevabı 0 puan alır.","fill","12 ayrıt ve 7 köşeden bir piramidi tanıma",null],[1,"Dik bir silindir \"tabanına paralel\" olarak bir kez kesildiğinde, oluşan kesit hangi 2 boyutlu şekildir?","Daire",["Dikdörtgen","Kare","Üçgen"],"Bir silindiri tabanına paralel kesmek, şekil ve boyut bakımından tabanıyla özdeş bir kesit verir; bu da bir dairedir. | Değerlendirme ölçütü: Daire seçildiğinde puan verilir.","mc","Bir silindirin yatay kesiti (tabana paralel)",null],[1,"Bir koni tabanına paralel olarak yatay biçimde kesildiğinde, oluşan kesit özgün tabanla karşılaştırıldığında aşağıdakilerden hangisiyle en iyi tanımlanır?","Yine bir daire, ancak daha küçük alana sahip",["Yine bir daire, aynı alana sahip","Bir üçgen","Bir oval"],"Bir koni tepe noktasına doğru daralır, bu yüzden tabana paralel bir kesit tabanla aynı şekle (daire) sahiptir, ancak tepe noktasına yaklaştıkça alanı küçülür. | Değerlendirme ölçütü: \"Yine bir daire, ancak daha küçük alana sahip\" seçildiğinde puan verilir.","mc","Bir koninin yatay kesiti tabanla aynı şekle sahiptir ancak alanı daha küçüktür",null],[1,"Bir el işi kutusunda 5 dikdörtgen ve 2 beşgen bulunmaktadır ve bunlar bir 3 boyutlu şeklin tüm yüzleridir. Bu 3 boyutlu şekil bir ______'dır.","beşgen prizma",[],"İki taban olarak 2 beşgen + yan yüzler olarak 5 dikdörtgen = beşgen prizma. | Değerlendirme ölçütü: Açıkça \"beşgen prizma\" belirtilmelidir.","fill","7 yüzden (5 dikdörtgen + 2 beşgen) bir 3 boyutlu şekli tanıma",null],[1,"Bir dikdörtgen üzerine yalnızca \"bir düz çizgi\" çizip boyunca keserek aşağıdaki şekil çiftlerinden hangisini elde etmek \"imkânsızdır\"?","İki daire",["İki üçgen","İki dikdörtgen","Bir üçgen ve bir yamuk"],"Bir çokgeni düz bir çizgi boyunca kesmek yalnızca düz kenarlı çokgenler oluşturur ve asla eğri daireler üretemez; iki üçgen (köşegen boyunca), iki dikdörtgen (bir kenara paralel) ve bir üçgen ile bir yamuk (bir köşeden karşı kenara) elde edilebilir. | Değerlendirme ölçütü: İki daire seçildiğinde puan verilir.","mc","Bir çokgeni tek bir düz kesimle parçalara ayırma",null],[2,"Bir masada 10 özdeş plastik çubuk (ayrıt olarak) ve 6 plastik boncuk (köşe olarak) bulunmaktadır. Bu malzemeleri kullanarak (hepsinin kullanılması gerekmez) aşağıdaki 3 boyutlu iskeletlerden hangileri yapılabilir?\nI. Altıgen piramit  II. Kare piramit  III. Üçgen prizma","Yalnızca II ve III",["Yalnızca I","Yalnızca II","I, II ve III"],"Gereksinimleri kontrol edin: I. Altıgen piramit için 12 çubuk ve 7 boncuk gerekir (yeterli değil!); II. Kare piramit için 8 çubuk ve 5 boncuk gerekir (yeterli); III. Üçgen prizma için 9 çubuk ve 6 boncuk gerekir (yeterli). Dolayısıyla yalnızca II ve III. | Değerlendirme ölçütü: Karşılaştırmak için her seçeneğin gerektirdiği ayrıt ve köşe sayılarını mutlaka listeleyiniz!","mc","3 boyutlu iskeletler için plastik çubuk (ayrıt) ve boncukların (köşe) yeterliliği (I/II/III)",null],[2,"Düzgün bir kare piramit için: (a) tabana paralel kesilerek elde edilen kesit bir ______'dir; (b) tepe noktasından geçip tabana dik olacak şekilde düşey kesilerek elde edilen kesit bir ______'dir.","(a) kare (veya dörtgen); (b) üçgen",[],"Kare piramidin tabanı kare olduğundan tabana paralel kesmek daha küçük bir kare oluşturur; tepe noktasından dikey olarak kesmek ise bir ikizkenar üçgen verir. | Değerlendirme ölçütü: Her boşluk 1 puan.","fill","Kare piramidin farklı kesitleri: tabana paralel kesit ve tepe noktasından dikey kesit",null]],"MATH-P5-15-CUBENET":[[1,"6 kareden oluşan aşağıdaki açınımlardan hangisi katlanarak bir küp \"oluşturabilir\"?","Şekil A",["Şekil B","Şekil C","Şekil D"],"1-4-1 düzeni katlanarak bir küp oluşturabilir; 2×2 blok içeren, aynı tarafta çakışan yüzleri olan veya bir sırada 5 kare bulunan açınımlar kapalı bir küp oluşturamaz. | Değerlendirme ölçütü: Şekil A seçildiğinde puan verilir.","mc","Geçerli küp açınımı (1-4-1 geçerli; 2x2 blok, aynı taraf 4-2, sırada beş kare geçersiz)",{"kind":"cube_nets_mc","options":[{"label":"A","pattern":"1-4-1","valid":true},{"label":"B","pattern":"2x2_block","valid":false},{"label":"C","pattern":"same_side_4_2","valid":false},{"label":"D","pattern":"five_in_row","valid":false}]}],[1,"Bir \"silindirin\" eksiksiz açınımını yapmak için aşağıdaki 2 boyutlu şekil takımlarından hangisi gereklidir?","1 dikdörtgen ve 2 özdeş daire",["1 dikdörtgen ve 1 daire","1 daire dilimi ve 1 daire","2 dikdörtgen ve 2 daire"],"Bir silindirin eğri yüzeyi açıldığında 1 dikdörtgen elde edilir; üst ve alt tabanlar ise 2 özdeş dairedir. | Değerlendirme ölçütü: 1 dikdörtgen ve 2 özdeş daire seçildiğinde puan verilir.","mc","Silindir açınımının parçaları (1 dikdörtgen + 2 özdeş daire)",null],[2,"Uzunluğu 8 cm, genişliği 5 cm ve yüksekliği 3 cm olan bir dikdörtgenler prizması iskeleti yapmak için gereken toplam tel uzunluğu kaç cm'dir?","64 cm",["16 cm","32 cm","120 cm"],"Bir dikdörtgenler prizmasının uzunluk, genişlik ve yüksekliğinin her birinden 4'er ayrıt vardır: toplam uzunluk = (8 + 5 + 3) × 4 = 16 × 4 = 64 cm. | Değerlendirme ölçütü: 64 cm seçildiğinde puan verilir; 120 cm yanlışlıkla hacim bulunmasından kaynaklanan bir çeldiricidir!","mc","Dikdörtgenler prizması iskeletinin 12 ayrıtının toplam uzunluğu (4'er ayrıtlık 3 grup)",null],[2,"Üstü açık bir dikdörtgenler prizması karton kutunun (uzunluk 10 cm, genişlik 6 cm, yükseklik 4 cm) toplam ______ yüzü vardır; yapımı için 10×6 boyutunda 1 taban, 10×4 boyutunda 2 yan yüz ve 6×4 boyutunda ______ yan yüz gerekir.","5, 2",[],"Üstü açık bir dikdörtgenler prizmasının üst yüzü yoktur, yani toplam 5 yüzü vardır: 1 taban (10×6) + 2 ön/arka yüz (10×4) + 2 sol/sağ yüz (6×4). | Değerlendirme ölçütü: Her boşluk 1 puan.","fill","Üstü açık dikdörtgenler prizması açınımında karşılıklı yüz boyutlarını eşleştirme",null],[3,"Bir küpün \"1-4-1\" açınımı (üst kare A; orta sırada soldan sağa B, C, D, E; alt kare F) katlanarak bir küp yapıldığında:\n(a) \"A\" yüzünün karşısındaki yüz ______ yüzüdür;\n(b) \"B\" yüzünün karşısındaki yüz ______ yüzüdür;\n(c) \"C\" yüzünün karşısındaki yüz ______ yüzüdür.","(a) F; (b) D; (c) E",[],"1-4-1 açınımında aynı sırada aralarında bir kare bulunan yüzler karşılıklıdır (B'nin karşısında D, C'nin karşısında E) ve üst ile alt kapaklar olan A ile F birbirinin karşısındadır. | Değerlendirme ölçütü: Puan almak için tüm cevaplar doğru olmalıdır.","fill","Bir küp açınımında karşılıklı yüzleri bulma (karşılıklı yüz için bir kare atla)",{"kind":"cube_net_opposite_face","pattern":"1-4-1","labels":{"top":"A","row":["B","C","D","E"],"bottom":"F"}}]],"MATH-P5-08-ALGEXPR":[[1,"Aşağıdaki cebirsel ifadelerden hangisi \"y + y + y\" ifadesinin sadeleştirilmiş hâlidir?","3y",["y + 3","y/3","3 - y"],"3 tane aynı y'yi toplamak 3 × y'ye eşittir; cebirde çarpma işareti yazılmaz ve 3y şeklinde gösterilir. | Değerlendirme ölçütü: 3y seçildiğinde puan verilir.","mc","Cebirsel ifadeyi sadeleştirme: y + y + y = 3y (y + 3 değil)",null],[1,"Cebirsel ifadeler kullanarak cevaplayınız: (a) Buzdolabında 12 şişe meşrubat vardı. Baba ve Anne toplam F şişe içti. Geriye ______ şişe meşrubat kalmıştır; (b) Ming Ming'in kumbarası boştur. Her gün içine $m atmaktadır. 5 gün sonra toplam $______ parası olur.","(a) 12 - F; (b) 5m",[],"(a) Başlangıçtaki eksi içilen = 12 - F; (b) Günde $m × 5 gün = 5m. | Değerlendirme ölçütü: Her boşluk 1 puan; (a) için F - 12 yazmak 0 puan alır; (b) için çarpma işaretini kaldırarak 5m yazınız.","fill","Günlük çıkarma ve çarpma durumlarını cebirsel ifadelerle gösterme",null],[1,"Aşağıdaki cebirsel ifadelerden hangisi \"6'nın y'ye bölümü, ardından 2 çıkarılması\" ifadesini temsil eder?","6/y - 2",["6/(y - 2)","(y - 2)/6","y/6 - 2"],"\"6'nın y'ye bölümü\" 6/y olarak yazılır ve \"ardından 2 çıkarılması\" kesrin dışından 2 çıkarır; sonuç 6/y - 2 olur. 6/(y - 2) ifadesi 6'nın (y - 2)'ye bölümü anlamına gelir. | Değerlendirme ölçütü: 6/y - 2 seçildiğinde puan verilir.","mc","Önce böl sonra çıkar ile önce çıkar sonra böl ayrımı (kesir çizgisinin gruplama etkisi)",null],[1,"m değerine göre \"m / 5\" ifadesinin değerini bulunuz: (a) m = 45 iken, m / 5 = ______; (b) m = 70 iken, m / 5 = ______.","(a) 9; (b) 14",[],"45 ÷ 5 = 9; 70 ÷ 5 = 14. | Değerlendirme ölçütü: Her boşluk 1 puan.","fill","Cebirsel ifadede değişken yerine sayı koyma",null],[2,"Aşağıdakilerden hangileri \"denklemdir\"? (Cevapları temsil eden tüm harfleri yazınız; puan almak için tümü doğru olmalıdır)\nA. 4W < 10   B. 12 ÷ 4 = 3   C. 6B = 2   D. 7 ≠ y/6   E. 5/k - 9   F. 8 = (Q - 3)/2","C, F",[],"Bir denklem hem bir bilinmeyen hem de bir eşittir işareti \"=\" içermelidir. A ve D eşitsizliktir; B'de bilinmeyen yoktur; E'de eşittir işareti yoktur (yalnızca bir cebirsel ifadedir); yalnızca C ve F denklemdir! | Değerlendirme ölçütü: Tümü doğru olmalıdır; öğrenciler bilinmeyen sağ tarafta olduğu için F'yi sıkça gözden kaçırır.","fill","Denklem tanımı: hem bilinmeyen hem de eşittir işareti içermelidir (ya hep ya hiç)",null],[1,"Bir ikizkenar yamuğun üst tabanı 8 cm, alt tabanı 12 cm ve her bir yan kenarı B cm uzunluğundadır. Çevresini en sade hâliyle cebirsel ifade olarak yazınız: ______ cm.","20 + 2B (veya 2B + 20)",[],"Çevre = 8 + 12 + B + B = 20 + 2B cm. | Değerlendirme ölçütü: Sadeleştirilmemişse (8 + 12 + B + B) veya bir yan kenar eksik bırakılmışsa (20 + B) puan kırılır / 0 puan verilir.","fill","İkizkenar yamuğun çevresi için cebirsel ifade (iki yan kenar = 2B)",{"kind":"isosceles_trapezium_alg","topCm":8,"bottomCm":12,"legExpr":"B"}],[2,"Bir paralelkenarın tabanı 9 m, yüksekliği Y m ve eğik kenarı 6 m'dir. Alanını cebirsel ifade olarak yazınız: ______ m².","9Y",[],"Paralelkenarın alanı = taban × yükseklik = 9 × Y = 9Y m² (6 m'lik eğik kenar gereksiz bilgidir). | Değerlendirme ölçütü: 6Y veya 54 yazmak 0 puan alır.","fill","Eğik kenar çeldiricisi ile paralelkenar alanı için cebirsel ifade",{"kind":"parallelogram_alg_area","baseM":9,"heightExpr":"Y","slantM":6}],[2,"Bir öğretmen, içinde K tane şans yıldızı bulunan bir şişeyi Tsz Ching ve 3 sınıf arkadaşı arasında eşit olarak paylaştırıyor. Her bir kişinin alacağı şans yıldızı sayısını cebirsel ifade olarak yazınız: ______.","K / 4",[],"Tsz Ching ve 3 sınıf arkadaşı toplamda 1 + 3 = 4 kişi eder, dolayısıyla her bir kişi K / 4 şans yıldızı alır. | Değerlendirme ölçütü: K / 3 yazmak (Tsz Ching'i dâhil etmeyi unutmak) 0 puan alır!","fill","Cebirsel ifadede gizli kişi sayısı: ana kişi artı 3 sınıf arkadaşı (3'e değil 4'e böl!)",null],[3,"Bugünkü UV indeksi P'dir ve bu değer dünkü UV indeksinin tam 2 katıdır; yarınki tahmini UV indeksi ise dünkünden 3 fazladır. Yarınki tahmini UV indeksini cebirsel ifade olarak yazınız: ______.","P / 2 + 3",[],"Bugün dünün 2 katı olduğundan, dünkü UV indeksi P / 2 idi; yarın dünkünden 3 fazla olduğuna göre P / 2 + 3 olur. | Değerlendirme ölçütü: Yaygın ters kat hatası 2P + 3 yazmaktır (0 puan).","fill","Dünkü miktarı cebirsel olarak ifade etmek için katı tersine çevirme (2P değil P ÷ 2)",null],[1,"Her kurşun kalem kutusunda Y tane kalem vardır. Bayan Lee 8 kutu satın alır ve kalemlerden 5 tanesini öğrencilerine verir. Bayan Lee'nin şimdi ______ tane kurşun kalemi vardır.","8Y - 5",[],"8 kutuda toplam 8Y kalem vardır; 5 kalem verildikten sonra 8Y - 5 kalem kalır. | Değerlendirme ölçütü: Doğru cevap için puan verilir.","fill","İki adımlı cebirsel ifade: Y kalemlik 8 kutu alma ve 5 tane verme",null]],"MATH-P5-09-EQUATION1":[[1,"Aşağıdaki denklemleri çözünüz: (a) 4w = 72, w = ______; (b) y / 12 = 24, y = ______.","(a) 18; (b) 288",[],"(a) w = 72 ÷ 4 = 18; (b) y = 24 × 12 = 288. | Değerlendirme ölçütü: (b) şıkkında yaygın hata: 24 ÷ 12 = 2 hesaplamak (0 puan).","fill","Tek adımlı çarpma ve bölme denklemlerini çözme",null],[1,"Denklemi çözünüz: y / 24 = 1 / 4, y = ______.","6",[],"Her iki tarafı 24 ile çarpın: y = (1/4) × 24 = 6. | Değerlendirme ölçütü: Doğru cevap için puan verilir.","fill","Kesir içeren tek adımlı bir denklemi çözme",null],[1,"Aşağıdaki denklemleri çözünüz: (a) 4H - 22 = 22, H = ______; (b) 2w - 60 = 34, w = ______.","(a) 11; (b) 47",[],"(a) 4H = 22 + 22 = 44, H = 11; (b) 2w = 34 + 60 = 94, w = 47. | Değerlendirme ölçütü: Her boşluk 1 puan; (a) şıkkında yaygın hata: iki tane 22 görüp yanlışlıkla birbirini götürerek 0 bulmak!","fill","İki adımlı denklemleri çözme: önce sabit terimi karşıya at, sonra katsayıya böl",null],[1,"Ağabeyin k tane çıkartması vardır. Küçük kız kardeşin çıkartma sayısı, ağabeyinkinin 2 katından 5 fazladır. Küçük kız kardeşin 31 çıkartması olduğuna göre, ağabeyin çıkartma sayısını bulmak için aşağıdaki denklemlerden hangisi kullanılabilir?","2k + 5 = 31",["2k - 5 = 31","k/2 - 5 = 31","k/2 + 5 = 31"],"Ağabeyin çıkartmalarının 2 katından 5 fazlası 2k + 5'tir ve bu küçük kız kardeşin 31 çıkartmasına eşittir; dolayısıyla denklem 2k + 5 = 31 olur. | Değerlendirme ölçütü: 2k + 5 = 31 seçildiğinde puan verilir.","mc","Sözel açıklamadan doğru denklemi seçme",null],[1,"Bay Wong 2 özdeş dosya ve $30 tutarında bir kutu tükenmez kalem alarak toplam $100 öder. Her bir dosya kaç liradır? (Denklem kurma yöntemiyle çözünüz)","$35",[],"Her bir dosyanın fiyatı $y olsun.\n2y + 30 = 100\n2y = 70\ny = 35\nCevap: Her bir dosya $35'dır. | Değerlendirme ölçütü: Değerlendirme kırmızı çizgisi: bir bilinmeyen tanımlamalı ve denklem kurmalısınız; doğrudan aritmetikle (100 - 30) ÷ 2 yapmak tüm sorudan 0 puan alır!","word","Denklemle çözülmelidir (bilinmeyen tanımla, denklem kur, çöz, sonuç cümlesi yaz)",null],[2,"Anne bir kutu şeker alır ve iki cam kavanoza eşit olarak böler. Abla her bir cam kavanoza 10 şeker daha koyduktan sonra her kavanozda 38 şeker olur. Başlangıçta kutuda kaç şeker vardı? (Denklem kurma yöntemiyle çözünüz)","56 şeker",[],"Kutudaki başlangıç şeker sayısı x olsun.\nx / 2 + 10 = 38\nx / 2 = 28\nx = 56\nCevap: Başlangıçta kutuda 56 şeker vardı. | Değerlendirme ölçütü: Denklemle çözülmelidir; 2 ile çarpmadan önce 10 çıkarın (önce 2 ile çarpıp 10'u çarpmadan x + 10 = 76 yazmak 0 puan alır).","word","İki adımlı bölmeli denklem problemi (x/2 + 10 = 38)",null],[3,"Bir dikdörtgenin uzunluğu y cm, genişliği 7 cm ve çevresi 38 cm'dir. Dikdörtgenin uzunluğunu bulmak için bir denklem kurunuz: y = ______ cm.","12",[],"Denklem: 2(y + 7) = 38 -> y + 7 = 19 -> y = 12 (cm). | Değerlendirme ölçütü: Geçerli bir denklem ve y = 12 doğru çözümü için puan verilir.","fill","Dikdörtgen çevresiyle bağlantılı parantezli iki adımlı denklem (2(y + 7) = 38)",null],[1,"Denklemi çözünüz: 5m + 18 = 63, m = ______.","9",[],"5m = 63 - 18 = 45; m = 45 ÷ 5 = 9. | Değerlendirme ölçütü: Doğru cevap için puan verilir.","fill","İki adımlı toplamalı denklemi çözme",null]],"MATH-P5-18-COMPBAR":[[1,"\"Tatlıcı Tatlı Çorba Satışları (Oca–Nis)\" yan yana ikili sütun grafiğini (Kırmızı Fasulye Çorbası ve Yeşil Fasulye Çorbası, kâse olarak) dikkatlice inceleyiniz: Oca (120, 100), Şub (90, 140), Mar (160, 200), Nis (150, 110).\n(a) Mart ayında satılan Yeşil Fasulye Çorbası kâse sayısı, ______ ayında satılanın 2 katıdır;\n(b) Yeşil Fasulye Çorbasının Kırmızı Fasulye Çorbasından daha az satıldığı aylar ______ ve ______ aylarıdır (puan almak için tümü doğru olmalıdır);\n(c) Ocak'tan Nisan'a kadar toplam ______ kâse Kırmızı Fasulye Çorbası satılmıştır.","(a) Ocak (veya Oca); (b) Ocak, Nisan (veya Oca, Nis); (c) 520",[],"(a) Mart ayındaki 200 kâse Yeşil Fasulye Çorbası, Ocak ayındaki 100 kâsenin 2 katıdır; (b) Ocak (100 < 120) ve Nisan (110 < 150); (c) 120 + 90 + 160 + 150 = 520 kâse. | Değerlendirme ölçütü: Puan almak için (b) şıkkındaki tüm cevaplar doğru olmalıdır.","fill","Yan yana ikili sütun grafiğinde iki seriyi karşılaştırma",{"kind":"compound_bar_chart","style":"side_by_side","title":"Tatlıcı Tatlı Çorba Satışları (Oca–Nis)","series":["Kırmızı Fasulye Çorbası","Yeşil Fasulye Çorbası"],"items":[{"label":"Oca","v1":120,"v2":100},{"label":"Şub","v1":90,"v2":140},{"label":"Mar","v1":160,"v2":200},{"label":"Nis","v1":150,"v2":110}]}],[1,"\"Yıllık Akıllı Telefon Üretimi (10 000 adet)\" yığılmış ikili sütun grafiğini (1. Yarıyıl, 2. Yarıyıl) dikkatlice inceleyiniz: 2021 (40, 35), 2022 (50, 0), 2023 (45, 55), 2024 (60, 60).\n(a) ______ yılının 2. yarıyılında şirket hiç akıllı telefon üretmemiştir;\n(b) 2023 yılındaki 1. yarıyıl üretimi, o yılın toplam üretiminin ______'unu oluşturmaktadır (en sade şekliyle).","(a) 2022; (b) 9/20",[],"(a) 2022 yılının 2. yarıyıl üretimi 0'dır; (b) 2023 yılı toplam üretimi = 45 + 55 = 100 (on bin adet), yani 1. yarıyıl = 45/100 = 9/20. | Değerlendirme ölçütü: (b) sadeleştirilmezse (45/100) puan kırılır.","fill","Yığılmış ikili sütun grafiğinden toplamları ve sıfır üretim yılını okuma",{"kind":"compound_bar_chart","style":"stacked","title":"Yıllık Akıllı Telefon Üretimi (10 000 adet)","series":["1. Yarıyıl","2. Yarıyıl"],"items":[{"label":"2021","v1":40,"v2":35},{"label":"2022","v1":50,"v2":0},{"label":"2023","v1":45,"v2":55},{"label":"2024","v1":60,"v2":60}]}],[1,"\"Geçen Ay Okul Tesislerinin Kullanımı (Ziyaret)\" yan yana ikili sütun grafiğine göre: Kütüphane (Erkekler 60, Kızlar 90), Bilgisayar Odası (Erkekler 80, Kızlar 70), Müzik Odası (Erkekler 40, Kızlar 50), Salon (Erkekler 75, Kızlar 45).\n(a) Hangi iki tesiste \"toplam ziyaret sayısı\" aynıdır? (Puan almak için tümü doğru olmalıdır) ______ ve ______;\n(b) Kızlar, Kütüphaneyi Müzik Odasından ______ kez daha fazla ziyaret etmiştir.","(a) Kütüphane, Bilgisayar Odası; (b) 40",[],"(a) Kütüphane: 60 + 90 = 150, Bilgisayar Odası: 80 + 70 = 150, birbirine eşittir; (b) 90 - 50 = 40 ziyaret. | Değerlendirme ölçütü: Puan almak için (a) şıkkındaki tüm cevaplar doğru olmalıdır.","fill","Eşit toplama sahip tesisleri bulmak için ikili sütun grafiğinde erkek ve kızları birleştirme",{"kind":"compound_bar_chart","style":"side_by_side","title":"Geçen Ay Okul Tesislerinin Kullanımı (Ziyaret)","series":["Erkekler","Kızlar"],"items":[{"label":"Kütüphane","v1":60,"v2":90},{"label":"Bilgisayar Odası","v1":80,"v2":70},{"label":"Müzik Odası","v1":40,"v2":50},{"label":"Salon","v1":75,"v2":45}]}],[1,"Bir Çin restoranı geçen ay dim sum sattı: Küçük 8588 tabak, Orta 2262 tabak, Büyük 4896 tabak, Özel 6933 tabak. Önce \"tüm verileri en yakın binliğe yuvarlayınız\", ardından 1 ● sembolünün 1000 tabağı temsil ettiği bir şekil grafiği çiziniz. Küçük ve Büyük dim sum için toplam kaç tane ● çizilmelidir? ______","14",[],"Küçük: 8588 -> 9000 (9 ●); Büyük: 4896 -> 5000 (5 ●); toplamda 9 + 5 = 14 ●. | Değerlendirme ölçütü: Sembolleri saymadan önce her kategoriyi ayrı ayrı yuvarlayınız (önce toplayıp sonra yuvarlamayınız).","fill","1 sembolün 1000'i temsil ettiği bir şekil grafiği oluşturmak için verileri en yakın binliğe yuvarlama",null],[1,"Bir mağaza görevlisi Pazartesi günü 8 1/5 saat, Salı günü 7 saat ve Çarşamba günü 9 1/10 saat çalıştı. Bu üç gün boyunca günlük ortalama çalışma süresi kaç saattir? (Cevabınızı en sade şekliyle yazınız)","8 1/10 saat",[],"Günlük ortalama: (8 1/5 + 7 + 9 1/10) ÷ 3 = 24 3/10 ÷ 3 = (243/10) × (1/3) = 81/10 = 8 1/10 (saat)\nCevap: Günlük ortalama çalışma süresi 8 1/10 saattir. | Değerlendirme ölçütü: Tam işlem ifadesi, en sade biçim ve sonuç cümlesi gereklidir.","word","Tam sayılı kesirlerin ortalaması (3 günlük toplam çalışma saati bölü 3)",null],[2,"Ekim ayında, Dondurma Dükkânı A Şubesi 4 çeşit dondurma sattı: Vanilyalı 240 kap, Çikolatalı 310 kap, Çilekli 190 kap ve Mangolu 260 kap; B Şubesi ise aynı 4 çeşitten toplam 920 kap sattı.\n(a) A Şubesi çeşit başına ortalama ______ kap satmıştır;\n(b) Ekim ayında iki şubenin toplam satışları arasındaki fark ______ kaptır.","(a) 250; (b) 80",[],"(a) A Şubesi toplamı = 240 + 310 + 190 + 260 = 1000 kap, çeşit başına ortalama = 1000 ÷ 4 = 250 kap; (b) 1000 - 920 = 80 kap. | Değerlendirme ölçütü: Her boşluk 1 puan.","fill","A Şubesi için çeşit başına ortalama satışı ve toplam satış farkını bulma",null],[2,"Siu Mei'nin dört dersteki dönem sonu sınav puanları (her ders tam puanı 100): Çince 82, İngilizce 74, Matematik 91, Genel Bilgiler 78. Eğer 75–84 puan B Notu ise:\n(a) Siu Mei ______ dersten B Notu almıştır;\n(b) Dört dersin tümünde Siu Mei toplam ______ puan kaybetmiştir.","(a) 2; (b) 75",[],"(a) 75–84 aralığındaki puanlar Çince (82) ve Genel Bilgiler (78) olmak üzere 2 derstir (İngilizce 74, 75'in altındadır); (b) 4 dersin tam puanı = 400, alınan toplam puan = 82 + 74 + 91 + 78 = 325, kaybedilen toplam puan = 400 - 325 = 75. | Değerlendirme ölçütü: Her boşluk 1 puan.","fill","Not aralıklarını (75-84) yorumlama ve sınav puanlarından kaybedilen toplam puanı hesaplama",null],[3,"Geçen hafta bir pastanenin iki şubesi cheesecake (tanesi $45) ve mango pastası (tanesi $38) sattı: Central şubesi 60 cheesecake ve 50 mango pastası; Causeway Bay şubesi ise 48 cheesecake ve 65 mango pastası sattı. İki şubenin bu iki çeşit pastadan elde ettiği toplam gelirler arasında $______ fark vardır.","30",[],"Central şubesi = 60 × 45 + 50 × 38 = 2700 + 1900 = $4600; Causeway Bay şubesi = 48 × 45 + 65 × 38 = 2160 + 2470 = $4630; fark = 4630 - 4600 = $30. | Değerlendirme ölçütü: Çıkarma işleminden önce her ağırlıklı toplamı doğru hesaplayınız.","fill","İki şube arasındaki gelir farkını bulmak için satış verilerini birim fiyatlarla birleştirme",null]],"MATH-P5-17-BEARING":[[2,"Siu Mei yüzü Güneydoğu'ya dönük olarak ayakta duruyor. Sola doğru bir dik açı kadar döndükten sonra, \"sırtı\" şimdi hangi yöne bakmaktadır?","Güneybatı",["Güneydoğu","Kuzeydoğu","Kuzeybatı"],"Yüzü Güneydoğu'ya dönükken sola doğru 90° (saat yönünün tersine) döndüğünde yüzü Kuzeydoğu'ya döner; yüzü Kuzeydoğu'ya dönükken \"sırtı\" Güneybatı'ya bakar! | Değerlendirme ölçütü: Güneybatı seçildiğinde puan verilir; \"sırtı\" kelimesini gözden kaçırmak yanlışlıkla Kuzeydoğu seçilmesine yol açar.","mc","8 ana ve ara yön tekrarı: dik açı kadar dönüp ardından sırtın baktığı yönü sorma",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P5"][tid] = B["P5"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P5"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "tr") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
