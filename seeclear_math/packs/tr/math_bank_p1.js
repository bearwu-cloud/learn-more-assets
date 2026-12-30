(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['tr']=r.LM_MATH_BANKS_BY_LANG['tr']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 1 Math Bank (15 Topics x 20 Templates = 300 Parameterized HK Exam Templates) */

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
      var vals = [tens, ones], lbls = ['Onluk', 'Birlik'];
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
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="37" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">' + (objName || 'pastel boya') + '</text>' +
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
        '<text x="14" y="14" font-size="10" font-weight="800" fill="#0284C7">← Sol</text>' +
        '<text x="270" y="14" text-anchor="end" font-size="10" font-weight="800" fill="#DC2626">Sağ →</text>' +
        cells +
      '</svg>';
    },

    // 9. 精簡月曆表（3 星期顯示 1–14 日，清晰易讀）
    miniCal: function (title, startDow) {
      var dows = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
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
  var B = root.LM_MATH_BANKS_BY_LANG['tr'];
  B.P1 = B.P1 || {};

  // =========================================================================
  // 01. MATH-P1-01-NUM20：1 至 20 的認識（順倒數與單雙數，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-01-NUM20'] = [
    function () { // T01 看十格盒點數（11–19，附 SVG）
      var n = H.ri(11, 19);
      return H.mkQ(1, 'Şekildeki onluk çerçevelerde toplam kaç nokta vardır?',
        n + ' tane', [(n + 1) + ' tane', (n - 1) + ' tane', (n - 10) + ' tane'],
        'Sol çerçevede 10 tane var, sağ çerçevede ' + (n - 10) + ' tane var, toplam ' + n + ' tanedir.',
        { mode: 'fill', svg: H.SVG1.tenFrame(n) });
    },
    function () { // T02 順數填漏空（1–20）
      var start = H.ri(8, 16);
      return H.mkQ(1, 'İleriye doğru sayma örüntüsüne göre boşluğu doldurun: ' + start + ', ' + (start + 1) + ', □, ' + (start + 3) + ', □ yerine kaç yazılmalıdır?',
        String(start + 2), [String(start + 1), String(start + 3), String(start + 4)],
        'Her seferinde 1 ekleyerek ileri sayalım: ' + (start + 1) + ' sayısından sonra ' + (start + 2) + '。', { mode: 'fill' });
    },
    function () { // T03 倒數填漏空
      var start = H.ri(12, 20);
      return H.mkQ(1, 'Geriye doğru sayma örüntüsüne göre boşluğu doldurun: ' + start + ', ' + (start - 1) + ', ' + (start - 2) + ', □. □ yerine kaç yazılmalıdır?',
        String(start - 3), [String(start - 1), String(start - 4), String(start + 1)],
        'Her seferinde 1 çıkararak geri sayarsak ' + (start - 3) + '。', { mode: 'fill' });
    },
    function () { // T04 辨認單數（附十格盒概念）
      var odd = H.pick([7, 9, 11, 13, 15, 17, 19]);
      return H.mkQ(1, 'Aşağıdaki sayılardan hangisi "tek sayı"dır?',
        String(odd), [String(odd + 1), String(odd - 1), String(odd === 19 ? 14 : odd + 3)],
        'İkişer ikişer eşleştirildiğinde 1 tane artan sayılar tek sayıdır (birler basamağı 1, 3, 5, 7, 9 olanlar); bu nedenle ' + odd + ' tek sayıdır.', { mode: 'mc' });
    },
    function () { // T05 辨認雙數
      var even = H.pick([6, 8, 10, 12, 14, 16, 18, 20]);
      return H.mkQ(1, 'Aşağıdaki sayılardan hangisi "çift sayı"dır?',
        String(even), [String(even - 1), String(even === 20 ? 17 : even + 1), String(even === 6 ? 9 : even - 3)],
        'İkişer ikişer eşleştirildiğinde hiç artmayan sayılar çift sayıdır (birler basamağı 0, 2, 4, 6, 8 olanlar); bu nedenle ' + even + ' çift sayıdır.', { mode: 'mc' });
    },
    function () { // T06 兩個兩個順數（雙數跳數）
      var start = H.pick([4, 6, 8, 10, 12]);
      return H.mkQ(1, 'İkişer ikişer ileriye doğru sayma: ' + start + ', ' + (start + 2) + ', ' + (start + 4) + ', □. □ yerine kaç yazılmalıdır?',
        String(start + 6), [String(start + 5), String(start + 8), String(start + 7)],
        'Her seferinde 2 ekleyerek: ' + (start + 4) + ' + 2 = ' + (start + 6) + '。', { mode: 'fill' });
    },
    function () { // T07 兩個兩個順數（單數跳數）
      var start = H.pick([3, 5, 7, 9, 11]);
      return H.mkQ(1, 'Tek sayı örüntüsüne göre boşlukları doldurun: ' + start + ', ' + (start + 2) + ', ' + (start + 4) + ', □. □ yerine kaç yazılmalıdır?',
        String(start + 6), [String(start + 5), String(start + 7), String(start + 8)],
        'Ardışık tek sayılar her seferinde 2 artar: ' + (start + 4) + ' + 2 = ' + (start + 6) + '。', { mode: 'fill' });
    },
    function () { // T08 比較兩數大小（20 以內）
      var a = H.ri(11, 16), b = a + H.ri(2, 4);
      return H.mkQ(1, '"' + a + ', ' + b + ', 9, ' + (a - 2) + '" sayılarından hangisi 【en büyüktür】?',
        String(b), [String(a), '9', String(a - 2)],
        'İleri doğru saymada daha sonra gelen sayı daha büyüktür, ' + b + ' en büyüktür.', { mode: 'mc' });
    },
    function () { // T09 找相鄰的「前面一個數」和「後面一個數」
      var n = H.ri(11, 19);
      return H.mkQ(1, '"' + n + '" sayısının hemen önündeki ve hemen arkasındaki iki komşu sayı sırasıyla kaçtır?',
        (n - 1) + ' ve ' + (n + 1), [(n - 2) + ' ve ' + (n + 2), n + ' ve ' + (n + 1), (n - 1) + ' ve ' + (n + 2)],
        'Önceki sayı ' + n + ' − 1 = ' + (n - 1) + ', sonraki sayı ' + n + ' + 1 = ' + (n + 1) + '。', { mode: 'mc' });
    },
    function () { // T10 1 個十和幾個一組成 11–19
      var u = H.ri(2, 9);
      return H.mkQ(1, '1 onluk ve ' + u + ' birlik bir araya gelince kaç eder?',
        String(10 + u), [String(u * 10 + 1), String(1 + u), String(20 - u)],
        '10 + ' + u + ' = ' + (10 + u) + '。', { mode: 'fill' });
    },
    function () { // T11 20 裏面有幾個十
      return H.mkQ(1, '"20" sayısı kaç tane "onluk"tan oluşur?',
        '2 onluk', ['20 onluk', '1 onluk', '10 onluk'],
        '10 + 10 = 20 olduğundan 20 sayısı 2 onluktan oluşur.', { mode: 'mc' });
    },
    function () { // T12 中國數字讀寫 11–19
      var pack = H.pick([['14', 'on dört', 'kırk', 'bir on dört', 'on bir'], ['17', 'on yedi', 'yetmiş', 'bir yedi', 'on bir'], ['19', 'on dokuz', 'doksan', 'bir dokuz', 'on iki']]);
      return H.mkQ(1, '"' + pack[0] + '" sayısının okunuşunu yazıyla yazın:',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[0] + ' sayısının okunuşu "' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 數一數介乎 A 與 B 之間有幾個單數／雙數
      return H.mkQ(2, '1 ile 10 arasında (1 ve 10 dâhil) toplam kaç tane "çift sayı" vardır?',
        '5 tane', ['4 tane', '6 tane', '10 tane'],
        'Çift sayılar 2, 4, 6, 8, 10\'dur; tam 5 tane!',
        { mode: 'fill', trap: 'Aralıktaki çift sayılarda son sayı olan 10\'u saymayı unutma' });
    },
    function () { // T14 [陷阱] 「比 15 大、比 19 小」的單數是哪一個？
      return H.mkQ(2, '15\'ten büyük ama 19\'dan küçük olan bir "tek sayı" vardır. Bu sayı kaçtır?',
        '17', ['16', '18', '15'],
        '15 ile 19 arasında 16, 17, 18 vardır; bunlardan yalnızca 17 tek sayıdır!',
        { mode: 'fill', trap: 'Tek/çift sayı ve aralık koşullarını birlikte eleme' });
    },
    function () { // T15 [陷阱] 區分「基數（共有幾個）」與「序數（第幾個）」！（附十格盒／排隊概念）
      return H.mkQ(2, '8 çocuk dondurma almak için sıraya girmiştir. Emir "5. sırada"dır. Emir\'in 【önünde】 kaç çocuk vardır?',
        '4 kişi', ['5 kişi', '3 kişi', '8 kişi'],
        '5. sırada olması, önünde 5 - 1 = 4 kişi (1., 2., 3. ve 4. sıradakiler) olduğu anlamına gelir!',
        { mode: 'fill', trap: 'N. sıradakinin önünde N - 1 kişi vardır' });
    },
    function () { // T16 [陷阱] 排隊後面有幾人（共 12 人排第 5，後面有 12－5 ＝ 7 人！）
      var tot = H.ri(11, 15), pos = H.ri(4, 7), behind = tot - pos;
      return H.mkQ(2, tot + ' çocuk sıraya girmiştir; Zeynep baştan sayıldığında ' + pos + ' . sıradadır. Zeynep\'in 【arkasında】 kaç çocuk vardır?',
        behind + ' kişi', [(behind + 1) + ' kişi', (pos - 1) + ' kişi', pos + ' kişi'],
        'Zeynep\'i ve önündeki ' + pos + ' kişiyi çıkaralım: ' + tot + ' − ' + pos + ' = ' + behind + ' kişi!',
        { mode: 'fill', trap: 'Arkadaki kişi sayısı = toplam kişi sayısı - sıra numarası' });
    },
    function () { // T17 [陷阱] 兩個兩個倒數（如 18、16、14、□）
      var start = H.pick([16, 18, 20]);
      return H.mkQ(2, 'İkişer ikişer 【geriye sayın】: ' + start + ', ' + (start - 2) + ', ' + (start - 4) + ', □. □ yerine kaç yazılmalıdır?',
        String(start - 6), [String(start - 5), String(start - 2 + 4), String(start - 8)],
        'Geriye saymada her seferinde 2 çıkarılır: ' + (start - 4) + ' − 2 = ' + (start - 6) + ' (Dikkat: İleri sayma sanıp 2 eklemeyin!).',
        { mode: 'fill', trap: 'İkişer geriye saymayı yanlışlıkla ileri sayma sanma' });
    },
    function () { // T18 [陷阱] 排序：四個數由【大至小】排（全對才給分）
      return H.mkQ(2, '"13, 9, 20, 16" sayılarını 【büyükten küçüğe】 sıralayın (tamamı doğruysa puan verilir):',
        '20 ＞ 16 ＞ 13 ＞ 9', ['9 ＜ 13 ＜ 16 ＜ 20', '20 ＞ 13 ＞ 16 ＞ 9', '16 ＞ 20 ＞ 13 ＞ 9'],
        'Büyükten küçüğe sıralama: 20 > 16 > 13 > 9 (Dikkat: Soruda büyükten küçüğe isteniyor!).',
        { mode: 'mc', trap: 'Büyükten küçüğe sıralama yönüne dikkat etmeme' });
    },
    function () { // T19 [高階] 排隊求總人數（前面有 a 人、後面有 b 人，勿忘加主角自己 1 人！）
      var front = H.ri(4, 7), back = H.ri(5, 8), tot = front + back + 1;
      return H.mkQ(3, '(Zekâ Sorusu) Öğrenciler ödül almak için sıraya girmiştir; Yusuf\'un önünde ' + front + ' arkadaş, arkasında ' + back + ' arkadaş vardır. Bu sırada 【toplam】 kaç öğrenci vardır? (Yusuf\'un kendisini saymayı unutmayın!)',
        tot + ' kişi', [(front + back) + ' kişi', (front + back - 1) + ' kişi', (tot + 1) + ' kişi'],
        front + ' + ' + back + ' + 1 (Yusuf\'un kendisi) = ' + tot + ' kişi!',
        { mode: 'word', trap: 'Toplam sıra sayısına kişinin kendisini eklemeyi unutma' });
    },
    function () { // T20 [高階] 從左數排第 a、從右數排第 b 求總人數（減去重複算的主角 1 次！）
      var L = H.ri(5, 8), R = H.ri(4, 7), tot = L + R - 1;
      return H.mkQ(3, '(Zekâ Sorusu) Öğrenciler fotoğraf çekimi için yan yana dizilmiştir; soldan sayıldığında Elif ' + L + ' . sırada, sağdan sayıldığında Elif ' + R + ' . sıradadır. Bu sırada toplam kaç öğrenci vardır? (Dikkat: Elif iki kez sayılmıştır!)',
        tot + ' kişi', [(L + R) + ' kişi', (L + R + 1) + ' kişi', (tot - 1) + ' kişi'],
        L + ' + ' + R + ' − 1 = ' + tot + ' kişi (Elif iki kez sayıldığı için 1 çıkarılmalıdır!).',
        { mode: 'word', trap: 'Sağdan ve soldan sıra numaraları toplandığında iki kez sayılan kişiyi 1 çıkarma' });
    }
  ];

  // =========================================================================
  // 02. MATH-P1-02-BONDS：數的組合與分解（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-02-BONDS'] = [
    function () { // T01 10 的分與合（湊十好朋友！）
      var a = H.ri(2, 8), b = 10 - a;
      return H.mkQ(1, '10\'u iki parçaya ayırın: 10 sayısı ' + a + ' ve □ şeklinde ayrılabilir; □ kaçtır?',
        String(b), [String(b + 1), String(b - 1), String(a)],
        a + ' ve ' + b + ' birlikte 10 eder.', { mode: 'fill' });
    },
    function () { // T02 10 以內合成（a 和 b 合成幾）
      var a = H.ri(3, 6), b = H.ri(2, 4), tot = a + b;
      return H.mkQ(1, a + ' ve ' + b + ' birlikte kaç eder?',
        String(tot), [String(tot + 1), String(tot - 1), String(Math.abs(a - b) || 2)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T03 10 以內分解（tot 分成 a 和 □）
      var tot = H.ri(7, 9), a = H.ri(2, tot - 2), b = tot - a;
      return H.mkQ(1, tot + ' sayısı ' + a + ' ve kaç olarak ayrılabilir?',
        String(b), [String(b + 1), String(b - 1), String(tot + a)],
        tot + ' − ' + a + ' = ' + b + '。', { mode: 'fill' });
    },
    function () { // T04 11 至 18 的分解
      var tot = H.ri(11, 17), a = H.ri(4, 9), b = tot - a;
      return H.mkQ(1, tot + ' sayısı ' + a + ' ve kaç olarak ayrılabilir?',
        String(b), [String(b + 1), String(b - 1), String(b + 2)],
        a + ' + ' + b + ' = ' + tot + ', bu yüzden parçaları: ' + a + ' ve ' + b + '。', { mode: 'fill' });
    },
    function () { // T05 雙數拆成兩個相同的數（如 14 ＝ 7 和 7）
      var half = H.ri(4, 9), tot = half * 2;
      return H.mkQ(1, tot + ' sayısı iki eşit sayıya ayrılabilir: ' + tot + ' = □ + □, □ kaçtır?',
        String(half), [String(half + 1), String(half - 1), String(tot - 2)],
        half + ' + ' + half + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T06 10 加上個位數的組合
      var u = H.ri(3, 8);
      return H.mkQ(1, '10 ve ' + u + ' birlikte kaç eder?',
        String(10 + u), [String(10 - u), String(u * 10), String(11 + u)],
        '10 + ' + u + ' = ' + (10 + u) + '。', { mode: 'fill' });
    },
    function () { // T07 蘋果分裝兩個籃子
      var tot = H.ri(9, 14), a = H.ri(3, 6), b = tot - a;
      return H.mkQ(1, 'Toplam ' + tot + ' elma kırmızı ve sarı iki sepete paylaştırılmıştır; kırmızı sepete ' + a + ' elma konulduğuna göre sarı sepette kaç elma vardır?',
        b + ' tane', [(b + 1) + ' tane', (b - 1) + ' tane', (tot + a) + ' tane'],
        tot + ' sayısı ' + a + ' ve ' + b + ' olarak ayrılır; sarı sepette ' + b + ' tane vardır.', { mode: 'fill' });
    },
    function () { // T08 辨認哪一組合成指定數
      var tot = H.pick([12, 13, 15, 16]), a = H.ri(5, 8), b = tot - a;
      return H.mkQ(1, 'Aşağıdaki sayı çiftlerinden hangisinin toplamı tam olarak "' + tot + '"?',
        a + ' ve ' + b, [a + ' ve ' + (b + 1), (a - 1) + ' ve ' + b, (a + 1) + ' ve ' + (b + 1)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'mc' });
    },
    function () { // T09 看十格盒找還差多少粒才湊滿 10（附 SVG）
      var n = H.ri(3, 8), need = 10 - n;
      return H.mkQ(1, 'Yandaki onluk çerçeveye bakın; hâlihazırda ' + n + ' nokta vardır. Çerçeveyi tam 10 noktaya tamamlamak için kaç nokta daha eklenmelidir?',
        need + ' tane', [n + ' tane', (need + 1) + ' tane', (need - 1) + ' tane'],
        'Boş kutuları sayın (veya 10 - ' + n + ')= ' + need + ' tanedir.',
        { mode: 'fill', svg: H.SVG1.tenFrame(n) });
    },
    function () { // T10 18 拆成 9 和 9
      var a = H.ri(6, 9), b = H.ri(6, 9), tot = a + b;
      return H.mkQ(1, a + ' ve ' + b + ' birlikte kaç eder?',
        String(tot), [String(tot - 1), String(tot + 1), String(tot - 2)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T11 連續拆兩份中的其中一份
      var tot = 15, a = H.ri(6, 9), b = tot - a;
      return H.mkQ(1, '15 şeker abi ve kız kardeş arasında paylaştırılıyor; abi ' + a + ' şeker alırsa kız kardeş kaç şeker alır?',
        b + ' tane', [(b + 1) + ' tane', (b - 1) + ' tane', (tot + a) + ' tane'],
        '15 sayısı ' + a + ' ve ' + b + ' olarak ayrılır; kız kardeş ' + b + ' tanedir.', { mode: 'fill' });
    },
    function () { // T12 判斷哪一組不能合成 10
      return H.mkQ(1, 'Aşağıdaki sayı çiftlerinden hangisinin toplamı 10 【olamaz】?',
        '4 ve 7', ['3 ve 7', '2 ve 8', '4 ve 6'],
        '4 + 7 = 11 ≠ 10; diğer üç çiftin toplamı 10 eder.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 把數分成 3 份（12 ＝ 3 ＋ 4 ＋ □）
      var tot = H.ri(12, 16), a = H.ri(3, 5), b = H.ri(3, 5), c = tot - a - b;
      return H.mkQ(2, 'verilen ' + tot + ' sayısını üç parçaya ayırın: ' + a + ', ' + b + ' ve □; □ kutucuğuna kaç yazılmalıdır?',
        String(c), [String(tot - a), String(a + b), String(c + 1)],
        'Önce bilinen iki parçayı toplayın: ' + a + ' + ' + b + ' = ' + (a + b) + '; üçüncü parça = ' + tot + ' − ' + (a + b) + ' = ' + c + '。',
        { mode: 'fill', trap: 'Üç parçaya ayırmada ikinci parçayı çıkarmayı unutma' });
    },
    function () { // T14 [陷阱] 「5 分成兩份（每份至少 1）」共有幾種分法（計次序 vs 不計次序清楚說明）
      return H.mkQ(2, '6 şeker abi ve küçük kardeşe paylaştırılacaktır (her biri en az 1 şeker alacaktır). Toplam kaç farklı paylaşım yolu vardır?',
        '5 yol (1 ve 5, 2 ve 4, 3 ve 3, 4 ve 2, 5 ve 1)', ['3 yol', '6 yol', '4 yol'],
        'Abi 1, 2, 3, 4 veya 5 şeker alabilir; toplam 5 farklı yol vardır!',
        { mode: 'mc', trap: 'İki kişiye yapılan (sıralı) tüm dağıtım kombinasyonlarını ayırt etme' });
    },
    function () { // T15 [陷阱] 單數能不能平均分成兩個相等的整數？
      var odd = H.pick([9, 11, 13, 15]);
      return H.mkQ(2, 'alabiliriz ' + odd + ' bilyeyi (kırmadan) iki kişiye, ikisinin de bilye sayısı tamamen aynı olacak şekilde eşit paylaştırabilir miyiz?',
        'Hayır, çünkü ' + odd + ' tek sayıdır; ikiye bölündüğünde mutlaka 1 bilye artar',
        ['Evet, her biri ' + Math.floor(odd / 2) + ' bilye alır ve hiç artmaz', 'Evet, çünkü 10\'dan büyük tüm sayılar ikiye eşit bölünebilir', 'Evet, her biri 5 bilye alır'],
        'Yalnızca çift sayılar iki eşit tam sayıya bölünebilir; tek sayılarda mutlaka 1 artar!',
        { mode: 'mc', trap: 'Tek sayı tam olarak iki eşit parçaya bölünemez' });
    },
    function () { // T16 [陷阱] 拆數橋接：從 16 倒扣求原來拆前的數
      var a = H.ri(6, 9), b = H.ri(5, 8), tot = a + b;
      return H.mkQ(2, 'Bir sayı ' + a + ' ve ' + b + ' olarak ayrılabiliyorsa, bu sayı 10 ve □ olarak ayrıldığında □ kutucuğu kaç olur?',
        String(tot - 10), [String(tot), String(a), String(b)],
        'Bu sayı aslında ' + a + ' + ' + b + ' = ' + tot + ', yeni ayrımı: 10 ve ' + (tot - 10) + '!',
        { mode: 'fill', trap: 'Önce sayıyı bulup sonra yeniden parçalara ayırma' });
    },
    function () { // T17 [陷阱] 0 參與的組合（8 可以分成 8 和 0）
      var n = H.ri(6, 12);
      return H.mkQ(2, 'Kutunun içinde ' + n + ' kalem vardır ve hepsi kırmızı ile mavi poşete konulmuştur. Kırmızı poşete ' + n + ' kalem konulduysa mavi poşette kaç kalem vardır?',
        '0 kalem', ['1 kalem', n + ' kalem', (n - 1) + ' kalem'],
        n + ' sayısı ' + n + ' ve 0 olarak ayrılır; mavi poşet boştur (0 kalem).',
        { mode: 'fill', trap: '0 içeren parçalama kombinasyonu' });
    },
    function () { // T18 [陷阱] 兩盒蘋果一盒多 2 個（和差初步：10 拆成 6 和 4！）
      return H.mkQ(2, '10 şeker Emir ve Zeynep\'e, Emir Zeynep\'ten "2 şeker fazla" alacak şekilde paylaştırılıyor. İkisi kaçar şeker alır?',
        'Emir 6 şeker, Zeynep 4 şeker', ['Emir 7 şeker, Zeynep 3 şeker', 'Emir 5 şeker, Zeynep 5 şeker', 'Emir 8 şeker, Zeynep 2 şeker'],
        '6 + 4 = 10 ve 6 - 4 = 2 olduğundan tüm koşullara tam uyar!',
        { mode: 'mc', trap: 'Koşullu parçalama (toplamı 10 ve farkı 2 olan iki sayı)' });
    },
    function () { // T19 [高階] 12 拆成三個連續整數（3＋4＋5 ＝ 12！）
      var pack = H.pick([[9, '2, 3, 4', '1, 3, 5', '2, 2, 5', '3, 3, 3'], [12, '3, 4, 5', '2, 4, 6', '4, 4, 4', '2, 5, 5'], [15, '4, 5, 6', '3, 5, 7', '5, 5, 5', '3, 4, 8']]);
      return H.mkQ(3, '(Zekâ Sorusu) "' + pack[0] + '" sayısını üç "ardışık tam sayı"nın (birbirinden 1\'er farklı) toplamı şeklinde yazarsak, bu üç sayı hangileridir?',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[1] + ' sayıları ardışık olarak 1\'er artar ve toplamları tam olarak ' + pack[0] + '!',
        { mode: 'mc', trap: 'Üç ardışık tam sayıya ayırma' });
    },
    function () { // T20 [高階] 雙重數字樹填數（A＋B＝13，B＋C＝11，知 B＝6 求 A＋C）
      var b = H.ri(4, 7), a = H.ri(4, 8), c = H.ri(3, 7);
      return H.mkQ(3, '(Düşündürücü Soru) ☆ + ● = ' + (a + b) + '，● + ▲ = ' + (b + c) + ' ve ● = ' + b + ' olduğu biliniyor. Buna göre ☆ + ▲ kaçtır?',
        String(a + c), [String(a), String(c), String(a + b + c)],
        '☆ = ' + (a + b) + ' − ' + b + ' = ' + a + '；▲ = ' + (b + c) + ' − ' + b + ' = ' + c + '；☆ + ▲ = ' + a + ' + ' + c + ' = ' + (a + c) + '!',
        { mode: 'word', trap: 'İki adımlı sembol ayrıştırma ve yerine koyma' });
    }
  ];

  // =========================================================================
  // 03. MATH-P1-03-ADD20：18 以內的加減法（湊十法與破十法，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-03-ADD20'] = [
    function () { // T01 9 加幾（湊十法）
      var b = H.ri(3, 9), ans = 9 + b;
      return H.mkQ(1, 'Hesaplayınız: 9 + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Ona tamamlama yöntemi: ' + b + ' sayısını 1 ve ' + (b - 1) + '，9 + 1 = 10，10 + ' + (b - 1) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 8 加幾或 7 加幾（進位加）
      var a = H.pick([7, 8]), b = H.ri(5, 9), ans = a + b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Ona tamamlama yöntemi: ' + a + ' + ' + (10 - a) + ' = 10, artı ' + (b - (10 - a)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 十幾減 9（破十法）
      var a = H.ri(11, 18), ans = a - 9;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' − 9 =',
        String(ans), [String(ans + 1), String(ans - 1), String(ans + 2)],
        'Onluk bozma yöntemi: ' + a + ' sayısını 10 ve ' + (a - 10) + '，10 − 9 = 1，1 + ' + (a - 10) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 十幾減 8 或減 7（破十法）
      var b = H.pick([7, 8]), a = H.ri(11, 16), ans = a - b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(ans + 2)],
        'Onluk bozma yöntemi: 10 - ' + b + ' = ' + (10 - b) + ', artı birler basamağı ' + (a - 10) + ' , sonuç ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 十幾減 6 或減 5（退位減）
      var b = H.pick([5, 6]), a = H.ri(11, 14), ans = a - b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(a + b)],
        a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 不進位加法（如 12 ＋ 5）
      var a = H.ri(11, 15), b = H.ri(2, 18 - a), ans = a + b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(a - b)],
        'Birler basamağını toplayalım: ' + (a - 10) + ' + ' + b + ' = ' + (ans - 10) + ', 10 ekleyince sonuç ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 不退位減法（如 17 － 4）
      var a = H.ri(14, 18), b = H.ri(2, a - 11), ans = a - b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(a - 10 - b)],
        'Birler basamağını çıkarıp onlar basamağındaki 1\'i koruyalım: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 連加（先湊 10 再加第三數）
      var a = H.ri(3, 8), c = 10 - a, b = H.ri(4, 8), ans = 10 + b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Önce hesaplayalım: ' + a + ' + ' + c + ' = 10, artı ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 連減（先減至 10 再減）
      var a = H.ri(13, 18), b = a - 10, c = H.ri(3, 7), ans = 10 - c;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 1), String(ans + 2), String(10 + c)],
        'Önce hesaplayalım: ' + a + ' − ' + b + ' = 10, sonra 10 - ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 湊十法步驟填空
      var b = H.ri(4, 8);
      return H.mkQ(1, '"Ona tamamlama yöntemi" ile 8 + ' + b + ' işlemini yaparken, 8\'i 10\'a tamamlamak için önce ' + b + ' sayısını hangi iki sayıya ayırmalıyız?',
        '2 ve ' + (b - 2), ['1 ve ' + (b - 1), '3 ve ' + (b - 3), '8 ve ' + b],
        '8\'in 10 olması için 2 eklenmesi gerekir, bu yüzden ' + b + ' sayısını 2 ve ' + (b - 2) + '。', { mode: 'mc' });
    },
    function () { // T11 購物合共（生活應用）
      var a = H.ri(6, 9), b = H.ri(5, 8), tot = a + b;
      return H.mkQ(1, H.pick(H.NAMES) + ' başlangıçta ' + a + ' şekere sahipti, annesi ona ' + b + ' şeker daha verdi; şimdi toplam kaç şekeri var?',
        tot + ' tane', [(tot - 1) + ' tane', (tot + 1) + ' tane', Math.abs(a - b) + ' tane'],
        a + ' + ' + b + ' = ' + tot + ' tanedir.', { mode: 'fill' });
    },
    function () { // T12 吃去後剩下（生活應用）
      var a = H.ri(13, 17), b = H.ri(6, 9), rem = a - b;
      return H.mkQ(1, 'Tabakta ' + a + ' kurabiye vardı, köpekçik gizlice ' + b + ' tanesini yedi. Tabakta geriye kaç kurabiye kaldı?',
        rem + ' tane', [(rem + 1) + ' tane', (rem - 1) + ' tane', (a + b) + ' tane'],
        a + ' − ' + b + ' = ' + rem + ' tane.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 求未知加數（8 ＋ □ ＝ 15）
      var a = H.ri(6, 9), x = H.ri(5, 9), tot = a + x;
      return H.mkQ(2, 'Boşluğu doldurunuz: ' + a + ' + □ = ' + tot + ', □ kutusuna hangi sayı yazılmalıdır?',
        String(x), [String(x + 1), String(x - 1), String(tot + a)],
        '□ = ' + tot + ' − ' + a + ' = ' + x + '。', { mode: 'fill', trap: 'Verilmeyen toplananı bulmak için çıkarma işlemi' });
    },
    function () { // T14 [陷阱] 求未知減數（15 － □ ＝ 7）
      var x = H.ri(5, 9), b = H.ri(4, 8), a = x + b;
      return H.mkQ(2, 'Boşluğu doldurunuz: ' + a + ' − □ = ' + b + ', □ kutusuna hangi sayı yazılmalıdır? (Dikkat: Yanlışlıkla toplama yapmayınız!)',
        String(x), [String(a + b), String(x + 1), String(x - 1)],
        'Çıkan = ' + a + ' − ' + b + ' = ' + x + '。', { mode: 'fill', trap: 'Verilmeyen çıkanı bulurken yanlışlıkla toplama yapma' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 5，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(13, 17), diff = H.ri(5, 8), b = a - diff;
      return H.mkQ(2, p[0] + ' Toplam ' + a + ' çıkartması var. Bu sayı, ' + p[1] + ' adlı arkadaşınınkinden tam şu kadar "fazla": ' + diff + ' tane. ' + p[1] + ' kaç çıkartmaya sahiptir?',
        b + ' tane', [(a + diff) + ' tane', (b + 1) + ' tane', (b - 1) + ' tane'],
        p[0] + ' daha fazla olduğuna göre ' + p[1] + ' daha azdır: ' + a + ' − ' + diff + ' = ' + b + ' tane ("fazla" kelimesini görünce sakın toplamayınız!).',
        { mode: 'fill', trap: 'Ters karşılaştırmada "fazla" görüldüğünde çıkarma yapılır' });
    },
    function () { // T16 [陷阱] 逆向比較（「甲比乙少 6，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(6, 9), diff = H.ri(5, 8), b = a + diff;
      return H.mkQ(2, p[0] + ' Toplam ' + a + ' boya kalemi var. Bu sayı, ' + p[1] + ' adlı arkadaşınınkinden tam şu kadar "az": ' + diff + ' tane. ' + p[1] + ' kaç boya kalemine sahiptir?',
        b + ' kalem', [Math.abs(a - diff) + ' kalem', (b - 1) + ' kalem', (b + 1) + ' kalem'],
        p[0] + ' daha az olduğuna göre ' + p[1] + ' daha fazladır: ' + a + ' + ' + diff + ' = ' + b + ' tane ("az" kelimesini görünce sakın çıkarmayınız!).',
        { mode: 'fill', trap: 'Ters karşılaştırmada "az" görüldüğünde toplama yapılır' });
    },
    function () { // T17 [陷阱] 多餘資訊干擾（水果混入玩具）
      var a = H.ri(6, 9), b = H.ri(5, 8), c = H.ri(4, 7), tot = a + b;
      return H.mkQ(2, 'Masada ' + a + ' elma, ' + b + ' portakal ve ' + c + ' oyuncak araba var. Masada toplam kaç tane 【meyve】 vardır?',
        tot + ' tane', [(tot + c) + ' tane', (a + c) + ' tane', (b + c) + ' tane'],
        'Oyuncak araba meyve değildir! Toplam meyve sayısı: ' + a + ' + ' + b + ' = ' + tot + ' tane vardır.',
        { mode: 'fill', trap: 'Gereksiz bilgi çeldiricisi' });
    },
    function () { // T18 [陷阱] 兩邊等式平衡（8 ＋ 7 ＝ 9 ＋ □）
      var a = 8, b = H.ri(5, 8), sum = a + b, c = 9, x = sum - c;
      return H.mkQ(2, 'İki tarafı eşitleyelim: ' + a + ' + ' + b + ' = ' + c + ' + □ işleminde □ kutusuna hangi sayı yazılmalıdır?',
        String(x), [String(sum), String(x + 1), String(x - 1)],
        'Sol taraf = ' + sum + ', sağ taraf ' + c + ' + □ = ' + sum + ' → □ = ' + x + ' (Sakın toplam olan ' + sum + ' sayısını doğrudan □ kutusuna yazmayınız!).',
        { mode: 'fill', trap: 'Eşitlik dengesinde sol tarafın toplamını doğrudan sağa yazma hatası' });
    },
    function () { // T19 [高階] 巴士上落客加減混合（列式應用題）
      var start = H.ri(12, 16), off = H.ri(5, 8), on = H.ri(4, 7), ans = start - off + on;
      return H.mkQ(3, '(Problem) Okul servisinde başlangıçta ' + start + ' öğrenci vardı; durakta ' + off + ' öğrenci indi, ardından ' + on + ' öğrenci bindi. Şimdi okul servisinde kaç öğrenci vardır?',
        ans + ' kişi', [(start - off) + ' kişi', (start + off + on) + ' kişi', (ans + 1) + ' kişi'],
        start + ' − ' + off + ' + ' + on + ' = ' + (start - off) + ' + ' + on + ' = ' + ans + ' öğrenci.',
        { mode: 'word', trap: 'Önce çıkarma sonra toplama gerektiren iki adımlı problem' });
    },
    function () { // T20 [高階] 倒推原來有多少顆糖
      var eaten = H.ri(6, 9), left = H.ri(5, 8), orig = eaten + left;
      return H.mkQ(3, '(Düşündürücü Soru) Emir ' + eaten + ' çilek yedikten sonra tabakta ' + left + ' çilek kaldı. Tabakta 【başlangıçta】 kaç çilek vardı?',
        orig + ' tane', [Math.abs(eaten - left) + ' tane', (orig - 1) + ' tane', (orig + 1) + ' tane'],
        'Yenenler ile kalanları toplayalım: ' + eaten + ' + ' + left + ' = ' + orig + ' tane ("yedi" kelimesini görünce hemen çıkarma yapmayınız!).',
        { mode: 'word', trap: 'Başlangıç miktarını geriye doğru bulma ("yedi" ifadesinde toplama yapma)' });
    }
  ];

  // =========================================================================
  // 04. MATH-P1-04-ZERO：0 的認識（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-04-ZERO'] = [
    function () { // T01 0 表示「沒有」
      return H.mkQ(1, 'Tabakta başlangıçta 5 kurabiye vardı, hepsi yendi. Şimdi tabakta kaç kurabiye vardır?',
        '0 tane', ['1 tane', '5 tane', '10 tane'],
        'Hepsi yendiğinde geriye "hiç" kalmaz; bu durum 0 rakamıyla gösterilir.', { mode: 'fill' });
    },
    function () { // T02 任何數加 0 不變
      var a = H.ri(6, 18);
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' + 0 =',
        String(a), ['0', String(a + 1), String(a * 10)],
        'Herhangi bir sayıya 0 eklendiğinde sonuç yine sayının kendisidir: ' + a + '。', { mode: 'fill' });
    },
    function () { // T03 0 加任何數不變
      var a = H.ri(5, 17);
      return H.mkQ(1, 'Hesaplayınız: 0 + ' + a + ' =',
        String(a), ['0', '1', String(a - 1)],
        '0 + ' + a + ' = ' + a + '。', { mode: 'fill' });
    },
    function () { // T04 任何數減 0 不變
      var a = H.ri(6, 18);
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' − 0 =',
        String(a), ['0', String(a - 1), String(a + 1)],
        '0 çıkarmak hiç eksiltmemek demektir; sonuç yine ' + a + '。', { mode: 'fill' });
    },
    function () { // T05 相同兩數相減得 0
      var a = H.ri(5, 19);
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' − ' + a + ' =',
        '0', ['1', String(a), String(a + a)],
        'İki aynı sayının farkı her zaman 0\'dır.', { mode: 'fill' });
    },
    function () { // T06 0 在直尺上的意義（起點）
      return H.mkQ(1, 'Cetvelin en solundaki "0" çizgisi ne anlama gelir?',
        'Uzunluk ölçümünün "başlangıç noktası"', ['Bu cetvel bozuktur', 'Uzunluğu 10 santimetredir', 'Hizalamaya gerek olmayan yer'],
        '0, "hiç/yokluk" anlamının yanı sıra cetvel üzerinde ölçümün "başlangıç noktası"nı da gösterir.', { mode: 'mc' });
    },
    function () { // T07 0 比所有正整數小
      return H.mkQ(1, '"0, 3, 1, 5" sayılarından 【en küçük】 olanı hangisidir?',
        '0', ['1', '3', '5'],
        '0, 1\'den bile küçüktür; bu nedenle en küçük sayı 0\'dır.', { mode: 'mc' });
    },
    function () { // T08 0 ＋ 0 與 0 － 0
      return H.mkQ(1, 'Hesaplayınız: 0 + 0 - 0 =',
        '0', ['1', '2', '3'],
        '0 artı 0 eksi 0 yine 0\'dır.', { mode: 'fill' });
    },
    function () { // T09 數線上 0 的後一個整數是 1
      return H.mkQ(1, 'İleriye doğru sıralamadaki boşluğu doldurunuz: 0, □, 2, 3, 4. □ kutusuna hangi sayı gelmelidir?',
        '1', ['0', '5', '10'],
        '0\'dan sonra gelen sayı 1\'dir.', { mode: 'fill' });
    },
    function () { // T10 10 與 20 中「0」的作用（佔位！）
      return H.mkQ(1, '"20" sayısında birler basamağındaki "0" rakamının görevi nedir?',
        'Birler basamağında birlik olmadığını gösterir ve basamak tutar (silinirse sayı 2 olur!)',
        ['Hiçbir görevi yoktur, istenildiği gibi silinebilir', '20 tane birlik olduğunu gösterir', '1 tane eksik olduğunu gösterir'],
        'Birler basamağındaki 0 "basamak tutucu" görev yapar ve 2\'nin onlar basamağında kalarak 20\'yi temsil etmesini sağlar.', { mode: 'mc' });
    },
    function () { // T11 0 是雙數！
      return H.mkQ(1, 'Matematikte "0" rakamı tek sayı mıdır yoksa çift sayı mıdır?',
        'Çift sayı', ['Tek sayı', 'Hem tek hem çift sayı', '1\'den büyük bir sayı'],
        '0 sayısı 2\'ye kalansız bölünür ve 2, 4, 6 gibi 2\'şer aralıkla sıralanır; bu yüzden 0 çift sayıdır!', { mode: 'mc' });
    },
    function () { // T12 兩個相同數相減情境（付剛剛好錢，找回 0 元）
      var p = H.ri(8, 18);
      return H.mkQ(1, 'Bir kalem ' + p + ' TL\'dir, Emir tam ' + p + ' TL ödedi. Kasiyer kaç TL para üstü vermelidir?',
        '0 TL', ['1 TL', p + ' TL', '10 TL'],
        p + ' − ' + p + ' = 0 TL.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 填括號使等式得 0（a － □ ＝ 0）
      var a = H.ri(7, 16);
      return H.mkQ(2, 'Boşluğu doldurunuz: ' + a + ' - □ = 0 işleminde □ kutusuna hangi sayı yazılmalıdır?',
        String(a), ['0', '1', String(a - 1)],
        'Bir sayıdan kendisi çıkarılırsa 0 elde edilir: ' + a + ' − ' + a + ' = 0 (Sakın yanlışlıkla 0 yazmayınız!).',
        { mode: 'fill', trap: 'a - □ = 0 işleminde yanlışlıkla 0 yazma' });
    },
    function () { // T14 [陷阱] 填括號（a － □ ＝ a）
      var a = H.ri(6, 15);
      return H.mkQ(2, 'Boşluğu doldurunuz: ' + a + ' − □ = ' + a + ', □ kutusuna hangi sayı yazılmalıdır?',
        '0', [String(a), '1', String(a - 1)],
        '0 çıkarıldığında sayının değeri değişmez: ' + a + ' − 0 = ' + a + '。',
        { mode: 'fill', trap: 'a - □ = a işleminde yanlışlıkla a yazma' });
    },
    function () { // T15 [陷阱] 「0」的溫度計意義（0°C 是冰點，不是沒有溫度！）
      return H.mkQ(2, 'Kışın karlı bir dağda hava sıcaklığının "0°C" göstermesi ne anlama gelir?',
        'Hava sıcaklığının tam suyun donma noktası olan sıfır dereceye ulaştığını (çok soğuk olduğunu)',
        ['Hiç sıcaklık olmadığını', 'Havanın çok sıcak olduğunu', 'Termometrenin bozuk olduğunu'],
        'Termometredeki 0°C donma noktasıdır (referans derecesidir), "hiç sıcaklık yok" demek değildir!',
        { mode: 'mc', trap: 'Termometredeki 0\'ın yokluk değil referans noktası olması' });
    },
    function () { // T16 [陷阱] 比較「9 － 9」與「0 ＋ 1」
      return H.mkQ(2, '"9 - 9" ile "0 + 1" işlemlerini karşılaştırınız; hangi işlemin sonucu daha büyüktür?',
        '0 + 1 daha büyüktür', ['9 - 9 daha büyüktür', 'İkisi eşittir', 'İkisi de 0\'dır'],
        '9 - 9 = 0, 0 + 1 = 1; bu nedenle 0 + 1 daha büyüktür.',
        { mode: 'mc', trap: '0 içeren işlem sonuçlarını karşılaştırma' });
    },
    function () { // T17 [陷阱] 連減至 0（12 － 5 － □ ＝ 0）
      var a = H.ri(11, 16), b = H.ri(4, 7), c = a - b;
      return H.mkQ(2, 'Boşluğu doldurunuz: ' + a + ' − ' + b + ' - □ = 0 işleminde □ kutusuna hangi sayı yazılmalıdır?',
        String(c), ['0', String(b), String(a)],
        a + ' − ' + b + ' = ' + c + ', sonra eksi ' + c + ' ancak tam 0 olur!',
        { mode: 'fill', trap: '0\'a kadar çıkarmada yanlışlıkla 0 yazma' });
    },
    function () { // T18 [陷阱] 0 至 10 之間共有幾個數？（包含 0 和 10 是 11 個數！）
      return H.mkQ(2, '"0"dan "10"a kadar (0 ve 10 dâhil) sayarken toplam kaç tam sayı sayılmış olur?',
        '11 tane', ['10 tane', '9 tane', '12 tane'],
        '0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10; fazladan 0 da olduğu için toplam 11 sayı vardır!',
        { mode: 'fill', trap: '0\'dan 10\'a kadar sayarken 0\'ı saymayı unutma' });
    },
    function () { // T19 [高階] 數字卡 0、3、5 組兩位數（0 不能放十位！）
      return H.mkQ(3, '(Düşünme Sorusu) "0" ve "6" rakam kartlarıyla iki basamaklı bir sayı oluşturuluyor. Sadece hangi iki basamaklı sayı oluşturulabilir? Neden "06" şeklinde yazılamaz?',
        'Sadece 60 oluşturulabilir; çünkü iki basamaklı bir sayının onlar basamağı (ilk basamağı) 0 olamaz',
        ['60 ve 06 olmak üzere iki tane iki basamaklı sayı oluşturulabilir', 'Sadece 06 oluşturulabilir', 'Hiçbir iki basamaklı sayı oluşturulamaz'],
        'İlk basamağı 0 olan "06" aslında sadece bir basamaklı 6 sayısıdır, iki basamaklı değildir; bu yüzden sadece 60 oluşturulabilir!',
        { mode: 'mc', trap: 'İki basamaklı sayının onlar basamağına 0 konulamaz' });
    },
    function () { // T20 [高階] 三籃球全部移走餘 0 計算
      var a = 7, b = 8, tot = a + b;
      return H.mkQ(3, '(Problem) Kutuda başlangıçta ' + a + ' kırmızı top ve ' + b + ' sarı top vardı. Beden eğitimi öğretmeni tüm topları derse götürdü ve kutuya 0 top geri koydu. Kutuda en sonunda kaç top kalmıştır? Öğretmen toplam kaç top almıştır?',
        '0 tane kaldı, alınan: ' + tot + ' tane', ['Kalan ' + tot + ' tane, alınan: 0 tane', '0 tane kaldı, alınan: ' + a + ' tane', '1 tane kaldı, alınan: ' + (tot - 1) + ' tane'],
        'Toplam top sayısı = ' + a + ' + ' + b + ' = ' + tot + ' topun tamamı alındı, geriye 0 top kaldı.',
        { mode: 'mc', trap: 'Kalan ve alınan toplam sayıyı birlikte sorma' });
    }
  ];

  // =========================================================================
  // 05. MATH-P1-05-NUM100：100 以內的數（20 種題型，附 2 柱算柱 SVG！）
  // =========================================================================
  B.P1['MATH-P1-05-NUM100'] = [
    function () { // T01 看兩柱算柱寫兩位數（附 SVG）
      var t = H.ri(2, 8), u = H.ri(0, 7), num = t * 10 + u;
      return H.mkQ(1, 'Şekildeki abaküs çubuklarındaki boncuklara bakarak gösterdiği iki basamaklı sayıyı yazın:',
        String(num), [String(u * 10 + t), String(num + 10), String(num - 1)],
        'Onlar basamağında ' + t + ' boncuk, birler basamağında ' + u + ' boncuk var; bu da ' + num + '。',
        { mode: 'fill', svg: H.SVG1.abacus2(t, u) });
    },
    function () { // T02 幾個十和幾個一合成兩位數
      var t = H.ri(3, 9), u = H.ri(1, 9), num = t * 10 + u;
      return H.mkQ(1, t + ' onluk ve ' + u + ' birlik bir araya gelince kaç eder?',
        String(num), [String(u * 10 + t), String(t + u), String(num + 10)],
        (t * 10) + ' + ' + u + ' = ' + num + '。', { mode: 'fill' });
    },
    function () { // T03 指出十位和個位數字
      var t = H.ri(2, 9), u = (t % 9) + 1, num = t * 10 + u;
      return H.mkQ(1, 'İki basamaklı "' + num + '" sayısında onlar basamağındaki ve birler basamağındaki rakamlar sırasıyla kaçtır?',
        'Onlar basamağı ' + t + ', birler basamağı ' + u, ['Onlar basamağı ' + u + ', birler basamağı ' + t, 'Onlar basamağı ' + (t * 10) + ', birler basamağı ' + u, 'Onlar basamağı 1, birler basamağı ' + u],
        'Soldaki onlar basamağı (' + t + '), sağdaki birler basamağı (' + u + ')。', { mode: 'mc' });
    },
    function () { // T04 指出十位數字所代表的數值
      var t = H.ri(3, 9), u = (t % 9) + 1, num = t * 10 + u;
      return H.mkQ(1, '"' + num + '" sayısında "' + t + '" rakamının basamak değeri kaçtır?',
        String(t * 10), [String(t), String(u), String(t * 100)],
        t + ' onlar basamağındadır ve ' + t + ' onluktur, yani değeri ' + (t * 10) + '。', { mode: 'fill' });
    },
    function () { // T05 十個十個順數（每 10 一數）
      var start = H.pick([20, 30, 40, 50]);
      return H.mkQ(1, 'Onar onar sayma: ' + start + ', ' + (start + 10) + ', ' + (start + 20) + ', □. □ yerine kaç yazılmalıdır?',
        String(start + 30), [String(start + 21), String(start + 25), String(start + 40)],
        'Her seferinde 10 ekleyin: ' + (start + 20) + ' + 10 = ' + (start + 30) + '。', { mode: 'fill' });
    },
    function () { // T06 五個五個順數（每 5 一數）
      var start = H.pick([25, 35, 45, 55, 65]);
      return H.mkQ(1, 'Beşer beşer sayma: ' + start + ', ' + (start + 5) + ', ' + (start + 10) + ', □. □ yerine kaç yazılmalıdır?',
        String(start + 15), [String(start + 11), String(start + 20), String(start + 12)],
        'Her seferinde 5 ekleyin: ' + (start + 10) + ' + 5 = ' + (start + 15) + '。', { mode: 'fill' });
    },
    function () { // T07 10 個十等於 100
      return H.mkQ(1, '10 tane "onluk" bir araya gelince kaç olur?',
        '100', ['10', '20', '1 000'],
        '10 onluk = 100.', { mode: 'fill' });
    },
    function () { // T08 比較兩位數大小
      var a = H.ri(3, 7) * 10 + 9, b = a + 2; // 如 49 vs 51
      return H.mkQ(1, '"' + a + '" ile "' + b + '" sayılarını karşılaştırın; hangi sayı daha büyüktür?',
        String(b), [String(a), 'Eşittir', 'Karşılaştırılamaz'],
        'Önce onlar basamağını karşılaştırın: ' + Math.floor(b / 10) + ' ＞ ' + Math.floor(a / 10) + ', bu nedenle ' + b + ' daha büyüktür (sadece birler basamağındaki 9\'a bakmayın!).', { mode: 'mc' });
    },
    function () { // T09 99 加 1 等於 100
      return H.mkQ(1, '"99"dan hemen sonra gelen sayı kaçtır?',
        '100', ['98', '90', '101'],
        '99 + 1 = 100 (en küçük üç basamaklı sayı).', { mode: 'fill' });
    },
    function () { // T10 100 以內辨認單雙數
      var odd = H.ri(21, 48) * 2 + 1;
      return H.mkQ(1, 'Aşağıdaki sayılardan hangisi "tek sayı"dır?',
        String(odd), [String(odd - 1), String(odd + 1), String(odd + 3)],
        'Birler basamağı 1, 3, 5, 7, 9 olan sayılar tek sayıdır; bu nedenle ' + odd + ' tek sayıdır.', { mode: 'mc' });
    },
    function () { // T11 中國數字讀寫（如 68 → 六十八）
      var pack = H.pick([['47', 'Kırk yedi', 'Yetmiş dört', 'Dört yedi', 'Dört yüz yedi'], ['80', 'Seksen', 'Sıfır sekiz', 'Sekiz sıfır', 'Sekiz yüz'], ['93', 'Doksan üç', 'Otuz dokuz', 'Dokuz üç', 'Dokuz yüz üç']]);
      return H.mkQ(1, '"' + pack[0] + '" sayısının yazıyla yazılışı:',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[0] + ' sayısının okunuşu "' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T12 最大兩位數與最小兩位數
      return H.mkQ(1, '"En büyük iki basamaklı sayı" ile "en küçük iki basamaklı sayı" sırasıyla kaçtır?',
        '99 ve 10', ['100 ve 10', '99 ve 11', '98 ve 10'],
        'En küçük iki basamaklı sayı 10, en büyük iki basamaklı sayı 99\'dur.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 倒數跨十位（如 60 前面一個數是 59，不是 50！）
      var tens = H.ri(4, 9) * 10;
      return H.mkQ(2, '"' + tens + '" sayısının hemen [önündeki] tam sayı kaçtır? (Onluk değişimine dikkat edin!)',
        String(tens - 1), [String(tens - 10), String(tens + 1), String(tens - 2)],
        tens + ' − 1 = ' + (tens - 1) + ' (Yanlışlıkla şu cevabı vermeyin: ' + (tens - 10) + '!)。',
        { mode: 'fill', trap: 'Tam onluktan önceki sayıda yanlışlıkla 10 çıkarma' });
    },
    function () { // T14 [陷阱] 兩個數字交換位置（如 37 和 73 比較）
      var a = H.ri(2, 5), b = H.ri(6, 9);
      return H.mkQ(2, '"' + a + '" ile "' + b + '" rakam kartlarıyla iki basamaklı sayılar oluşturulduğunda, "en büyük iki basamaklı sayı" "en küçük iki basamaklı sayı"dan kaç fazladır?',
        String((b * 10 + a) - (a * 10 + b)),
        [String(b * 10 + a), String(a * 10 + b), String(b - a)],
        'En büyük: ' + (b * 10 + a) + ', en küçük: ' + (a * 10 + b) + ', fark: ' + ((b * 10 + a) - (a * 10 + b)) + '。',
        { mode: 'fill', trap: 'En büyük ve en küçük iki basamaklı sayıları oluşturup farkını bulma' });
    },
    function () { // T15 [陷阱] 數字 66 中兩個 6 代表的意思完全不同！
      var d = H.ri(3, 8);
      return H.mkQ(2, 'İki basamaklı "' + d + '' + d + '" sayısında soldaki "' + d + '" rakamının basamak değeri, sağdaki "' + d + '" rakamının basamak değerinden kaç fazladır?',
        String(d * 10 - d), ['0', String(d * 10), String(d)],
        'Soldaki ' + d + ' onlar basamağındadır ve değeri ' + (d * 10) + ', sağdaki ' + d + ' birler basamağındadır ve değeri ' + d + ' olur; farkı ' + (d * 10) + ' − ' + d + ' = ' + (d * 10 - d) + '!',
        { mode: 'fill', trap: 'Aynı rakamın onlar ve birler basamağındaki değerinin farklı olması' });
    },
    function () { // T16 [陷阱] 算柱用 5 粒算珠表示兩位數（附算柱思考）
      return H.mkQ(2, 'Abaküsün onlar ve birler çubuklarına [5 boncuğun] tamamı yerleştirildiğinde gösterilebilecek "en küçük iki basamaklı sayı" kaçtır?',
        '14', ['50', '05', '23'],
        'İki basamaklı bir sayıda onlar basamağında en az 1 boncuk bulunmalıdır; kalan 4 boncuk birler basamağına konur ve en küçük iki basamaklı sayı 14 elde edilir (05 iki basamaklı değildir!).',
        { mode: 'fill', trap: 'Abaküsle en küçük iki basamaklı sayıyı oluştururken onlar basamağına 1 boncuk bırakma' });
    },
    function () { // T17 [陷阱] 估計整十數（最接近 70 的數是哪一個？）
      return H.mkQ(2, 'Aşağıdaki sayılardan hangisi [70\'e en yakındır]?',
        '68', ['62', '75', '80'],
        '68 ile 70 arasındaki fark sadece 2\'dir (75\'in farkı 5, 62\'nin farkı 8 olduğundan daha yakındır!).',
        { mode: 'mc', trap: 'Hedef sayıya en yakın olanı bulmak için mutlak farkı hesaplama' });
    },
    function () { // T18 [陷阱] 四個數由小至大排列（全對才給分）
      return H.mkQ(2, '"58, 85, 50, 80" sayılarını [küçükten büyüğe] sıralayın (tümü doğru olursa puan verilir):',
        '50 ＜ 58 ＜ 80 ＜ 85', ['50 ＜ 80 ＜ 58 ＜ 85', '85 ＞ 80 ＞ 58 ＞ 50', '58 ＜ 50 ＜ 80 ＜ 85'],
        'Önce onlar basamağını, sonra birler basamağını karşılaştırın: 50 < 58 < 80 < 85.',
        { mode: 'mc', trap: 'Basamakları yer değiştirmiş iki basamaklı sayıları sıralama' });
    },
    function () { // T19 [高階] 百數表規律（正下方一格加 10、正右方加 1！）
      var n = H.ri(23, 66);
      return H.mkQ(3, '(Düşünme Sorusu) Her satırında 10 sayı bulunan "1\'den 100\'e Yüzlük Tablo"da, ' + n + ' sayısının hemen altındaki karede ' + (n + 10) + ' vardır. Buna göre ' + n + ' sayısının "sağ alt çaprazındaki" karede hangi sayı vardır?',
        String(n + 11), [String(n + 10), String(n + 1), String(n + 9)],
        '1 kare aşağı inince 10 eklenir (' + (n + 10) + '), sonra 1 kare sağa gidince 1 eklenir; sonuç ' + (n + 11) + '!',
        { mode: 'fill', trap: 'Yüzlük tabloda aşağı inince +10, sağa gidince +1' });
    },
    function () { // T20 [高階] 個位比十位大 3 的最大兩位數
      return H.mkQ(3, '(Düşünme Sorusu) İki basamaklı bir sayının "birler basamağındaki rakam, onlar basamağındaki rakamdan 3 büyüktür". Bu koşulu sağlayan [en büyük] iki basamaklı sayı kaçtır?',
        '69', ['96', '58', '79'],
        'Birler basamağı en fazla 9 olabilir; o hâlde onlar basamağı = 9 - 3 = 6 olur, dolayısıyla en büyük sayı 69\'dur (96\'da onlar basamağı birler basamağından 3 büyüktür, tam tersidir!).',
        { mode: 'mc', trap: 'Birler basamağı onlar basamağından 3 büyük; ters çevirip 96 yazmayın' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['tr'];
  B.P1 = B.P1 || {};

  // =========================================================================
  // 06. MATH-P1-06-ADD2D：兩位數加法（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-06-ADD2D'] = [
    function () { // T01 兩位數加兩位數（不進位）
      var t1 = H.ri(2, 5), u1 = H.ri(1, 4), t2 = H.ri(1, 3), u2 = H.ri(1, 4);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 1), String(ans + 1)],
        'Birlikleri birliklerle, onlukları onluklarla toplayın: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數加一位數（不進位）
      var t = H.ri(3, 8), u = H.ri(1, 4), b = H.ri(2, 5), a = t * 10 + u, ans = a + b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' + ' + b + ' =',
        String(ans), [String(a + b * 10), String(ans + 1), String(ans - 1)],
        'Birler basamağını birler basamağıyla hizalayıp toplayın: ' + a + ' + ' + b + ' = ' + ans + ' (onlar basamağına eklemeyin!).', { mode: 'fill' });
    },
    function () { // T03 兩位數加整十數
      var a = H.ri(23, 58), b = H.ri(2, 4) * 10, ans = a + b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' + ' + b + ' =',
        String(ans), [String(a + b / 10), String(ans + 10), String(ans - 10)],
        'Sadece onlar basamaklarını toplayın, birler basamağı değişmez: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數加一位數（滿十進一）
      var t = H.ri(2, 7), u = H.ri(5, 9), b = H.ri(6, 9), a = t * 10 + u, ans = a + b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 1), String(ans - 1)],
        'Birler basamağı: ' + u + ' + ' + b + ' = ' + (u + b) + ' (10\'a ulaştığı için onlar basamağına 1 elde verilir), sonuç: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 兩位數加兩位數（滿十進一）
      var t1 = H.ri(2, 5), u1 = H.ri(6, 9), t2 = H.ri(1, 3), u2 = H.ri(5, 8);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Birler basamağı 10\'u bulunca onlar basamağına 1 elde eklenir: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 相加剛好等於整十（如 36 ＋ 24 ＝ 60）
      var u1 = H.ri(2, 8), u2 = 10 - u1, t1 = H.ri(2, 5), t2 = H.ri(1, 3);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Birler basamağı: ' + u1 + ' + ' + u2 + ' = 10; birler basamağına 0 yazılır ve onlar basamağına 1 elde eklenir, sonuç: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 加法交換律（a ＋ b ＝ b ＋ a）
      var a = H.ri(24, 48), b = H.ri(15, 39);
      return H.mkQ(1, 'Hesaplama yapmadan, "' + a + ' + ' + b + '" işleminin sonucu aşağıdakilerden hangisine eşittir?',
        b + ' + ' + a, [a + ' − ' + b, (a + 1) + ' + ' + (b + 1), b + ' − ' + a],
        'Toplama işleminin değişme özelliği: Toplananların yeri değişse de toplam değişmez.', { mode: 'mc' });
    },
    function () { // T08 三個數連加（兩個先湊整十）
      var a = H.ri(14, 28), c = 40 - a, b = H.ri(15, 35), ans = 40 + b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Önce onluğa tamamlayın: ' + a + ' + ' + c + ' = 40, sonra ekleyin: ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物合計生活題
      var p1 = H.ri(26, 48), p2 = H.ri(18, 37), tot = p1 + p2;
      return H.mkQ(1, 'Bir kitap ' + p1 + ' TL, bir kalem kutusu ' + p2 + ' TL\'dir. İkisi toplam kaç TL\'dir?',
        tot + ' TL', [(tot - 10) + ' TL', Math.abs(p1 - p2) + ' TL', (tot + 10) + ' TL'],
        p1 + ' + ' + p2 + ' = ' + tot + ' TL.', { mode: 'fill' });
    },
    function () { // T10 兩班合共人數
      var c1 = H.ri(26, 35), c2 = H.ri(26, 35), tot = c1 + c2;
      return H.mkQ(1, '1A sınıfında ' + c1 + ' öğrenci, 1B sınıfında ' + c2 + ' öğrenci vardır. İki sınıfta toplam kaç öğrenci vardır?',
        tot + ' kişi', [(tot - 10) + ' kişi', (tot + 10) + ' kişi', (tot - 1) + ' kişi'],
        c1 + ' + ' + c2 + ' = ' + tot + ' öğrenci.', { mode: 'fill' });
    },
    function () { // T11 兩個相同兩位數相加
      var a = H.ri(16, 44), ans = a + a;
      return H.mkQ(1, 'Bir kutu bisküvide ' + a + ' adet vardır. 2 kutu alınırsa toplam kaç adet bisküvi olur?',
        ans + ' tane', [(a + 2) + ' tane', (ans - 10) + ' tane', (ans + 2) + ' tane'],
        a + ' + ' + a + ' = ' + ans + ' tane.', { mode: 'fill' });
    },
    function () { // T12 相加滿 100
      var a = H.ri(34, 68), b = 100 - a;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' + ' + b + ' =',
        '100', ['90', '99', '110'],
        'Birler ve onlar basamağında art arda eldeli toplama yapılır, sonuç tam 100 olur.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 直式數位沒對齊錯誤辨析（45 ＋ 3 ≠ 75！）
      var a = H.ri(32, 65), b = H.ri(2, 4), ans = a + b, wrong = a + b * 10;
      return H.mkQ(2, 'Emir "' + a + ' + ' + b + '" işlemini yanlışlıkla "' + wrong + '" olarak hesapladı, çünkü ' + b + ' sayısını yanlışlıkla onlar basamağına ekledi! Doğru cevap kaçtır?',
        String(ans), [String(wrong), String(ans + 10), String(ans - 1)],
        b + ' birler basamağıyla hizalanan bir basamaklı sayıdır, ' + a + ' + ' + b + ' = ' + ans + '!',
        { mode: 'fill', trap: 'Bir basamaklı sayıyı yanlışlıkla onlar basamağıyla hizalayıp toplama' });
    },
    function () { // T14 [陷阱] 進位加法漏加進上來的 1！
      var t1 = H.ri(2, 5), u1 = H.ri(7, 9), t2 = H.ri(1, 3), u2 = H.ri(6, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(2, 'Hesaplayınız: ' + a + ' + ' + b + ' = (Birler basamağından gelen 1 eldesini onlar basamağına eklemeyi unutmayın!)',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Birler basamağı: ' + u1 + ' + ' + u2 + ' = ' + (u1 + u2) + ' (1 elde); onlar basamağı ' + t1 + ' + ' + t2 + ' + 1 = ' + (t1 + t2 + 1) + ', sonuç ' + ans + '。',
        { mode: 'fill', trap: 'Onlar basamağına 1 eldesini eklemeyi unutma' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙少 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(28, 46), diff = H.ri(15, 28), b = a + diff;
      return H.mkQ(2, p[0] + ' Toplam ' + a + ' yıldızlı çıkartması vardır; ' + p[1] + ' adlı arkadaşınınkinden tam şu kadar "az": ' + diff + ' tanedir. ' + p[1] + ' kaç tane çıkartmaya sahiptir?',
        b + ' tane', [(a - diff) + ' tane', (b - 10) + ' tane', (b + 10) + ' tane'],
        p[0] + ' daha az olduğuna göre ' + p[1] + ' daha fazladır, toplama yapılır: ' + a + ' + ' + diff + ' = ' + b + ' tane ("az" kelimesini görünce sakın çıkarma yapma!).',
        { mode: 'fill', trap: 'Ters karşılaştırmada "az" görüldüğünde toplama yapılır' });
    },
    function () { // T16 [陷阱] 倒推原有數（用去／送出後剩下，問原來！）
      var out = H.ri(18, 36), left = H.ri(25, 48), orig = out + left;
      return H.mkQ(2, 'Çiçekçi ' + out + ' tane ayçiçeği sattıktan sonra geriye ' + left + ' tane kaldı. Çiçekçide "başlangıçta" kaç tane ayçiçeği vardı?',
        orig + ' tane', [Math.abs(left - out) + ' tane', (orig - 10) + ' tane', (orig + 10) + ' tane'],
        'Satılan ile kalanı toplayalım: ' + out + ' + ' + left + ' = ' + orig + ' tane!',
        { mode: 'fill', trap: 'Satıldığını görünce yanlışlıkla çıkarma yapma (başlangıçtaki sayıyı bulmak için toplama yapılır)' });
    },
    function () { // T17 [陷阱] 找未知被減數（□ － a ＝ b）
      var a = H.ri(18, 35), b = H.ri(26, 48), x = a + b;
      return H.mkQ(2, 'Boşluğu doldur: □ - ' + a + ' = ' + b + ', □ kutusuna hangi sayı yazılmalıdır?',
        String(x), [String(Math.abs(b - a)), String(x - 10), String(x + 10)],
        'Eksilen = Fark + Çıkan = ' + b + ' + ' + a + ' = ' + x + '。',
        { mode: 'fill', trap: 'Eksileni bulmak için toplama işlemi yapılmalıdır' });
    },
    function () { // T18 [陷阱] 隱藏數量「一打＝12」＋ 兩位數
      var a = H.ri(19, 45), tot = a + 12;
      return H.mkQ(2, 'Annemin başlangıçta ' + a + ' tane yumurtası vardı. Bugün "bir düzine" yumurta daha aldı. Şimdi toplam kaç tane yumurtası oldu?',
        tot + ' tane', [(a + 6) + ' tane', (a + 10) + ' tane', (tot - 10) + ' tane'],
        'Bir düzine = 12 tane; ' + a + ' + 12 = ' + tot + ' tane!',
        { mode: 'fill', trap: 'Gizli miktar (bir düzine = 12)' });
    },
    function () { // T19 [高階] 三樣物件連加購物（應用題）
      var a = H.ri(16, 28), b = H.ri(18, 29), c = H.ri(15, 26), tot = a + b + c;
      return H.mkQ(3, '(Problem) Emir, fiyatı ' + a + ' TL olan bir kutu pastel boya, fiyatı ' + b + ' TL olan bir resim defteri ve fiyatı ' + c + ' TL olan bir silgi aldı. Toplam kaç TL ödemelidir?',
        tot + ' TL', [(a + b) + ' TL', (tot - 10) + ' TL', (tot + 10) + ' TL'],
        a + ' + ' + b + ' + ' + c + ' = ' + (a + b) + ' + ' + c + ' = ' + tot + ' TL.',
        { mode: 'word', trap: 'Üç iki basamaklı sayının çoklu eldeli toplaması' });
    },
    function () { // T20 [高階] 直式字謎填方格（3□ ＋ □7 ＝ 85）
      return H.mkQ(3, '(Zekâ Sorusu) "3★ + ▲7 = 85" toplama işleminde (★ ve ▲ birer rakamı temsil etmektedir) ★ ve ▲ sırasıyla kaçtır?',
        '★ = 8，▲ = 4', ['★ = 8，▲ = 5', '★ = 2，▲ = 5', '★ = 8，▲ = 3'],
        'Birler basamağına bak: ★ + 7 işleminin birler basamağı 5 olduğundan ★ = 8\'dir (8 + 7 = 15, elde var 1); onlar basamağına bak: 3 + ▲ + 1 = 8 → ▲ = 4 (sağlama: 38 + 47 = 85)!',
        { mode: 'mc', trap: 'Alt alta işlem bulmacasında onlar basamağında elde 1\'i eklemeyi unutma' });
    }
  ];

  // =========================================================================
  // 07. MATH-P1-07-SUB2D：兩位數減法（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-07-SUB2D'] = [
    function () { // T01 兩位數減兩位數（不退位）
      var t1 = H.ri(5, 9), u1 = H.ri(5, 9), t2 = H.ri(1, t1 - 2), u2 = H.ri(1, u1 - 1);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 1)],
        'Birler basamağından birler basamağını, onlar basamağından onlar basamağını çıkar: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數減一位數（不退位）
      var t = H.ri(3, 9), u = H.ri(6, 9), b = H.ri(2, u - 1), a = t * 10 + u, ans = a - b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' − ' + b + ' =',
        String(ans), [String(a - b * 10 > 0 ? a - b * 10 : ans + 10), String(ans + 1), String(ans - 1)],
        'Birler basamağını birler basamağıyla hizalayıp çıkar, onlar basamağı aynı kalır: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 兩位數減整十數
      var a = H.ri(54, 98), b = H.ri(2, 4) * 10, ans = a - b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' − ' + b + ' =',
        String(ans), [String(a - b / 10), String(ans + 10), String(ans - 10)],
        'Sadece onlar basamaklarını çıkar, birler basamağını aynen bırak: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數減一位數（退位拆十！）
      var t = H.ri(3, 8), u = H.ri(1, 4), b = H.ri(6, 9), a = t * 10 + u, ans = a - b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(t * 10 + (b - u)), String(ans - 1)],
        'Birler basamağında çıkarma yapılamadığı için onlar basamağından 1 onluk (10) bozulur: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 兩位數減兩位數（退位拆十！）
      var t1 = H.ri(5, 9), u1 = H.ri(1, 4), t2 = H.ri(1, t1 - 2), u2 = H.ri(6, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String((t1 - t2) * 10 + (u2 - u1)), String(ans - 1)],
        'Birler basamağı 1 onluk alınca ' + (u1 + 10) + ' − ' + u2 + ' = ' + (u1 + 10 - u2) + ', onlar basamağı 1 azalınca ' + (t1 - 1) + ' − ' + t2 + ' = ' + (t1 - 1 - t2) + ', sonuç ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 整十減一位數（如 50 － 7 ＝ 43）
      var t = H.ri(4, 9) * 10, b = H.ri(3, 9), ans = t - b;
      return H.mkQ(1, 'Hesaplayınız: ' + t + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(t - 10 + b), String(ans - 1)],
        '1 onluk bozunca 10 - ' + b + ' = ' + (10 - b) + ', onlar basamağı 1 azalır, sonuç ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 整十減兩位數（如 70 － 28 ＝ 42）
      var t = H.ri(6, 9) * 10, b = H.ri(14, 48);
      if (b % 10 === 0) b += 4;
      var ans = t - b;
      return H.mkQ(1, 'Hesaplayınız: ' + t + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 2)],
        t + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 比較相差多少（誰比誰多幾）
      var a = H.ri(52, 84), b = H.ri(26, 48), diff = a - b;
      return H.mkQ(1, 'Kırmızı balonlardan ' + a + ' tane, mavi balonlardan ' + b + ' tane vardır. Kırmızı balonlar mavi balonlardan kaç tane fazladır?',
        diff + ' tane', [(a + b) + ' tane', (diff + 10) + ' tane', (diff - 10) + ' tane'],
        a + ' − ' + b + ' = ' + diff + ' tane vardır.', { mode: 'fill' });
    },
    function () { // T09 購物找回（50 元買物）
      var p = H.ri(16, 38), change = 50 - p;
      return H.mkQ(1, 'Bir resimli kitap ' + p + ' TL\'ye satılıyor. 50 TL ödenirse kaç TL para üstü alınmalıdır?',
        change + ' TL', [(change + 10) + ' TL', p + ' TL', (change - 1) + ' TL'],
        '50 − ' + p + ' = ' + change + ' TL.', { mode: 'fill' });
    },
    function () { // T10 兩位數減兩位數得一位數（十位變 0 不寫！）
      var t = H.ri(4, 8), a = t * 10 + 3, b = (t - 1) * 10 + 8, ans = a - b;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans + 2), String(ans - 1)],
        'Onlar basamağı 1 azaldıktan sonra çıkarma sonucu 0 olduğu için yazılmaz, cevap tek basamaklıdır: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 連減兩數
      var a = H.ri(65, 89), b = H.ri(15, 28), c = H.ri(14, 26), ans = a - b - c;
      return H.mkQ(1, 'Hesaplayınız: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        a + ' − ' + b + ' = ' + (a - b) + ', ardından eksi ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 還差多少頁看完一本書
      var tot = H.ri(62, 90), read = H.ri(26, 48), rem = tot - read;
      return H.mkQ(1, 'Bir hikâye kitabı toplam ' + tot + ' sayfadır. Yusuf ' + read + ' sayfasını okuduğuna göre geriye okunmamış kaç sayfa kalmıştır?',
        rem + ' sayfa', [(rem + 10) + ' sayfa', (tot + read) + ' sayfa', (rem - 1) + ' sayfa'],
        tot + ' − ' + read + ' = ' + rem + ' sayfa.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 經典退位錯誤辨析（62 － 28 切勿倒轉用 8 － 2 ＝ 6 算出 46！）
      var t1 = H.ri(6, 9), u1 = H.ri(1, 3), t2 = H.ri(2, 4), u2 = H.ri(7, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      var wrong = (t1 - t2) * 10 + (u2 - u1);
      return H.mkQ(2, 'Hesaplayınız: ' + a + ' − ' + b + ' = (Çok sık yapılan hata: birler basamağı çıkmazsa onluk bozulur, sakın ters çevirip ' + u2 + ' − ' + u1 + '!)',
        String(ans), [String(wrong), String(ans + 10), String(ans - 10)],
        'Birler basamağı: ' + u1 + ' sayısından ' + u2 + ' çıkmaz, onlar basamağından 1 onluk bozulmalıdır: ' + a + ' − ' + b + ' = ' + ans + ' (ters çıkarırsan yanlışlıkla ' + wrong + '!)。',
        { mode: 'fill', trap: 'Onluk bozmalı çıkarmada büyükten küçüğü ters çıkarma' });
    },
    function () { // T14 [陷阱] 100 減兩位數（連續退位！）
      var b = H.ri(24, 78);
      if (b % 10 === 0) b += 6;
      var ans = 100 - b;
      return H.mkQ(2, 'Hesapla: 100 - ' + b + ' = (Dikkat: onlar basamağı onluk verdikten sonra 9 olur!)',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 1)],
        '100 sayısı 90 + 10 olarak ayrılır; birler basamağı 10 - ' + (b % 10) + ', onlar basamağı 9 - ' + Math.floor(b / 10) + ', sonuç ' + ans + '。',
        { mode: 'fill', trap: '100\'den iki basamaklı sayı çıkarırken onlar basamağının 9 olduğunu unutma' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(52, 74), diff = H.ri(18, 29), b = a - diff;
      return H.mkQ(2, p[0] + ' Toplam ' + a + ' TL\'si var; ' + p[1] + ' adlı arkadaşınınkinden tam şu kadar "fazla": ' + diff + ' TL. ' + p[1] + ' kaç TL\'si vardır?',
        b + ' TL', [(a + diff) + ' TL', (b + 10) + ' TL', (b - 10) + ' TL'],
        p[0] + ' daha fazla olduğuna göre ' + p[1] + ' daha azdır: ' + a + ' − ' + diff + ' = ' + b + ' TL ("fazla" kelimesini görünce sakın toplama yapma!).',
        { mode: 'fill', trap: 'Ters karşılaştırmada "fazla" görüldüğünde çıkarma yapılır' });
    },
    function () { // T16 [陷阱] 求未知減數（a － □ ＝ b）
      var x = H.ri(18, 36), b = H.ri(24, 45), a = x + b;
      return H.mkQ(2, 'Boşluğu doldurunuz: ' + a + ' − □ = ' + b + ', □ kutusuna hangi sayı yazılmalıdır?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '□ = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Bilinmeyen çıkanda yanlışlıkla toplama yapma' });
    },
    function () { // T17 [陷阱] 年齡差永遠不變（5 年後仍相差一樣！）
      var mom = H.ri(34, 42), kid = H.ri(6, 8), diff = mom - kid;
      return H.mkQ(2, 'Annesi bu yıl ' + mom + ' yaşında, Zeynep ise bu yıl ' + kid + ' yaşındadır. "5 yıl sonra" annesi Zeynep\'ten kaç yaş büyük olur?',
        diff + ' yaş', [(diff + 5) + ' yaş', (diff - 5) + ' yaş', (diff + 10) + ' yaş'],
        'İkisi de aynı anda 5 yaş büyür, yaş farkı asla değişmez! ' + mom + ' − ' + kid + ' = ' + diff + ' yaş (sakın tekrar 5 ekleme!).',
        { mode: 'fill', trap: 'Yaş farkı yıllar geçse de değişmez' });
    },
    function () { // T18 [陷阱] 付 50 元買兩件東西還餘幾元（兩步連減）
      var p1 = H.ri(14, 22), p2 = H.ri(15, 23), rem = 50 - p1 - p2;
      return H.mkQ(2, 'Babam 50 TL vererek ' + p1 + ' TL\'lik bir kahve ve ' + p2 + ' TL\'lik bir sandviç aldı. Kaç TL para üstü almalıdır?',
        rem + ' TL', [(p1 + p2) + ' TL', (50 - p1) + ' TL', (rem + 10) + ' TL'],
        '50 − ' + p1 + ' − ' + p2 + ' = ' + rem + ' TL.',
        { mode: 'fill', trap: 'İki ürünün fiyatını art arda çıkararak para üstünü bulma' });
    },
    function () { // T19 [高階] 100 減兩樣物品應用題（列式應用題）
      var p1 = H.ri(34, 46), p2 = H.ri(26, 38), rem = 100 - p1 - p2;
      return H.mkQ(3, '(Problem) Kırtasiyede okul çantası ' + p1 + ' TL\'ye, matara ' + p2 + ' TL\'ye satılıyor. Annem yanına 100 TL alıp bu iki ürünü alırsa kaç TL para üstü almalıdır?',
        rem + ' TL', [(p1 + p2) + ' TL', (100 - p1) + ' TL', (rem + 10) + ' TL'],
        '100 − ' + p1 + ' − ' + p2 + ' = ' + (100 - p1) + ' − ' + p2 + ' = ' + rem + ' TL.',
        { mode: 'word', trap: '100 TL\'den iki ürün fiyatını art arda çıkarma' });
    },
    function () { // T20 [高階] 減法直式字謎（7★ － 28 ＝ ▲5）
      return H.mkQ(3, '(Zekâ Sorusu) "7★ - 28 = ▲5" çıkarma işleminde ★ ve ▲ hangi rakamları temsil etmektedir?',
        '★ = 3，▲ = 4', ['★ = 3，▲ = 5', '★ = 2，▲ = 4', '★ = 3，▲ = 6'],
        'Birler basamağına bak: ★ - 8 = 5 olduğuna göre onlar basamağından 1 onluk alınarak 13 - 8 = 5 olur, yani ★ = 3\'tür; onlar basamağındaki 7 ise 1 azalarak 6 olur, 6 - 2 = 4, yani ▲ = 4\'tür (sağlama: 73 - 28 = 45)!',
        { mode: 'mc', trap: 'Çıkarma bulmacasında onlar basamağından bozulan 1\'i çıkarmayı unutma' });
    }
  ];

  // =========================================================================
  // 08. MATH-P1-08-LENGTH：厘米（cm）與斷尺量度（20 種題型，附直尺 SVG！）
  // =========================================================================
  B.P1['MATH-P1-08-LENGTH'] = [
    function () { // T01 由 0 cm 起讀直尺長度（附 SVG）
      var len = H.ri(3, 8);
      return H.mkQ(1, 'Şekildeki cetvele göre bu pastel boyanın uzunluğu kaç santimetredir (cm)?',
        len + ' cm', [(len + 1) + ' cm', (len - 1) + ' cm', (len + 2) + ' cm'],
        'Sol ucu 0 cm hizasında, sağ ucu ' + len + ' cm hizasındadır; uzunluğu ' + len + ' cm。',
        { mode: 'fill', svg: H.SVG1.rulerCm(0, len, 'pastel boya') });
    },
    function () { // T02 認識厘米英文縮寫
      return H.mkQ(1, 'Yaygın olarak kullanılan uzunluk birimi "santimetre"nin kısaltması nedir?',
        'cm', ['kg', 'mL', 'km'],
        'Santimetrenin kısaltması cm\'dir (centimetre).', { mode: 'mc' });
    },
    function () { // T03 選擇合適物件約長（常識估量）
      return H.mkQ(1, 'Aşağıdaki nesnelerden hangisinin uzunluğu "1 santimetreye (1 cm)" en yakındır?',
        'Bir ilkokul öğrencisinin tırnak genişliği', ['Bir otobüsün uzunluğu', 'Sınıf yazı tahtasının uzunluğu', 'Bir çalışma masasının yüksekliği'],
        'Tırnak genişliği yaklaşık 1 santimetredir; 1 cm\'yi tahmin etmek için iyi bir ölçüttür!', { mode: 'mc' });
    },
    function () { // T04 量度鉛筆長（0 起，附 SVG）
      var len = H.ri(4, 7);
      return H.mkQ(1, 'Şekildeki cetvele göre bu kurşun kalemin uzunluğu kaç santimetredir?',
        len + ' santimetre', [(len + 1) + ' santimetre', (len - 1) + ' santimetre', '9 santimetre'],
        '0 cm\'den ' + len + ' cm\'ye kadar ölçülmüştür, yani ' + len + ' santimetredir.',
        { mode: 'fill', svg: H.SVG1.rulerCm(0, len, 'Kurşun kalem') });
    },
    function () { // T05 兩條紙條合共長度
      var a = H.ri(6, 14), b = H.ri(5, 12), tot = a + b;
      return H.mkQ(1, 'Kırmızı kâğıt şerit ' + a + ' cm, sarı kâğıt şerit ' + b + ' cm uzunluğundadır. İkisi uç uca eklendiğinde (üst üste gelmeden) toplam uzunlukları kaç cm olur?',
        tot + ' cm', [Math.abs(a - b) + ' cm', (tot + 1) + ' cm', (tot - 1) + ' cm'],
        a + ' + ' + b + ' = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T06 兩條絲帶相差長度
      var a = H.ri(14, 25), b = H.ri(6, 12), diff = a - b;
      return H.mkQ(1, 'A kurdelesi ' + a + ' santimetre, B kurdelesi ' + b + ' santimetre uzunluğundadır. A kurdelesi B kurdelesinden kaç santimetre daha uzundur?',
        diff + ' santimetre', [(a + b) + ' santimetre', (diff + 1) + ' santimetre', (diff - 1) + ' santimetre'],
        a + ' − ' + b + ' = ' + diff + ' santimetredir.', { mode: 'fill' });
    },
    function () { // T07 剪去一段後剩餘長度
      var a = H.ri(15, 28), cut = H.ri(6, 12), rem = a - cut;
      return H.mkQ(1, 'Bir kurdelenin başlangıçtaki uzunluğu ' + a + ' cm\'dir. ' + cut + ' cm kesildikten sonra geriye kaç cm kalır?',
        rem + ' cm', [(a + cut) + ' cm', cut + ' cm', (rem + 2) + ' cm'],
        a + ' − ' + cut + ' = ' + rem + ' cm。', { mode: 'fill' });
    },
    function () { // T08 正確用直尺量度方法
      return H.mkQ(1, 'Cetvelle bir kurşun kalemin uzunluğunu ölçerken sonucu doğrudan ve en kolay şekilde okumak için kalemin bir ucu nereye hizalanmalıdır?',
        '"0" çizgisine hizalanmalıdır (ve cetvel kaleme bitişik, düz tutulmalıdır)',
        ['"1" çizgisine hizalanıp sağ uçtaki sayı doğrudan okunmalıdır', 'Cetvel eğik tutulmalıdır', 'Cetvelin çizgisiz en dış plastik kenarına hizalanmalıdır'],
        'Normal ölçümde nesnenin bir ucu "0" çizgisine hizalanmalı ve cetvel düz tutulmalıdır!', { mode: 'mc' });
    },
    function () { // T09 直接比較三枝筆長短
      return H.mkQ(1, 'Kırmızı kalem 12 cm, mavi kalem 9 cm, yeşil kalem 15 cm uzunluğundadır. Hangi kalem en uzun, hangisi en kısadır?',
        'Yeşil kalem en uzun, mavi kalem en kısadır', ['Yeşil kalem en uzun, kırmızı kalem en kısadır', 'Kırmızı kalem en uzun, mavi kalem en kısadır', 'Mavi kalem en uzun, yeşil kalem en kısadır'],
        '15 cm ＞ 12 cm ＞ 9 cm。', { mode: 'mc' });
    },
    function () { // T10 永距（步距／拃）與標準單位概念
      return H.mkQ(1, 'Ali çalışma masasını "karış" ile ölçtüğünde 5 karış, babası aynı masayı karış ile ölçtüğünde 3 karış buluyor. Sonuçlar neden farklıdır?',
        'Çünkü herkesin el büyüklüğü farklıdır; ölçüm için ortak bir standart birim (örneğin santimetre) kullanmak gerekir',
        ['Çünkü masa küçülmüştür', 'Çünkü babası yanlış saymıştır', 'Çünkü Ali yanlış ölçmüştür'],
        'Standart olmayan birimler kişiden kişiye değiştiği için "santimetre (cm)" gibi standart birimler kullanılmalıdır!', { mode: 'mc' });
    },
    function () { // T11 用萬字夾（每個 3 cm）量度物件
      var n = H.ri(3, 6), tot = n * 3;
      return H.mkQ(1, 'Her bir ataş 3 cm uzunluğundadır. Yan yana dizilen ' + n + ' adet ataş tam olarak bir diş fırçası ile aynı uzunluktadır. Bu diş fırçası kaç cm uzunluğundadır?',
        tot + ' cm', [n + ' cm', (n + 3) + ' cm', (tot + 3) + ' cm'],
        n + ' tane 3 cm\'nin toplamı = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T12 估計文具長度（選擇合理數值）
      return H.mkQ(1, 'Normal bir küçük silginin uzunluğu yaklaşık kaç santimetredir?',
        '4 santimetre', ['40 santimetre', '100 santimetre', '0 santimetre'],
        'Normal bir silginin uzunluğu yaklaşık 3 ila 5 santimetredir.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 斷尺量度！（物件由 2 cm 開始量！附 SVG）
      var start = H.pick([2, 3]), len = H.ri(3, 5), end = start + len;
      return H.mkQ(2, 'Şekle bak, bu cetvelin sol tarafı kırılmış! Silginin bir ucu "' + start + ' cm" hizasında, diğer ucu ise "' + end + ' cm" hizasındadır. Silginin gerçek uzunluğu kaç cm\'dir?',
        len + ' cm', [end + ' cm', (end + start) + ' cm', (len + 1) + ' cm'],
        'Kırık cetvelle ölçümde mutlaka "bitiş noktası eksi başlangıç noktası" yapılır: ' + end + ' − ' + start + ' = ' + len + ' cm (sakın sağ uçtaki sayıyı doğrudan okuma: ' + end + ' cm!)。',
        { mode: 'fill', svg: H.SVG1.rulerCm(start, len, 'silgi'), trap: 'Kırık cetvelle ölçümde bitiş çizgisini doğrudan okuma hatası' });
    },
    function () { // T14 [陷阱] 從「1 cm」開始量也必須減 1！（附 SVG）
      var len = H.ri(4, 6), end = 1 + len;
      return H.mkQ(2, 'Şekle bak, Defne cetvelin "1 cm" çizgisini kalemin sol ucuna hizalıyor, sağ ucu "' + end + ' cm" hizasında duruyor. Bu kalemin gerçek uzunluğu kaç cm\'dir?',
        len + ' cm', [end + ' cm', (end + 1) + ' cm', (len - 1) + ' cm'],
        'Ölçüm 0\'dan değil 1 cm\'den başlamıştır! Gerçek uzunluk = ' + end + ' − 1 = ' + len + ' cm!',
        { mode: 'fill', svg: H.SVG1.rulerCm(1, len, 'Kurşun kalem'), trap: '1 cm\'den başlayan ölçümde 1 çıkarmayı unutma' });
    },
    function () { // T15 [陷阱] 彎曲繩子 vs 拉直繩子比較長短
      return H.mkQ(2, 'İki ipin de uçları 0 cm ile 8 cm arasına hizalanmıştır; ancak A ipi "gergin ve düz", B ipi ise "kıvrımlıdır". Hangi ip gerçekte daha uzundur?',
        'B ipi (kıvrımlı olan) daha uzundur', ['İkisi de aynı uzunluktadır', 'A ipi (düz olan) daha uzundur', 'Belirlenemez'],
        'Kıvrımlı B ipi düzleştirilirse kesinlikle 8 cm\'yi geçer, dolayısıyla B ipi gerçekte daha uzundur!',
        { mode: 'mc', trap: 'Uçları hizalı olsa da kıvrımlı ip daha uzundur' });
    },
    function () { // T16 [陷阱] 兩點之間直線距離最短
      return H.mkQ(2, 'Okuldan parka giden 3 yol vardır: A yolu dümdüzdür, B ve C yolları ise kıvrımlıdır. Hangi yolun mesafesi en kısadır?',
        'A yolu (düz yol)', ['B yolu', 'Yol C', 'Üçü de aynı uzunlukta'],
        'İki nokta arasındaki en kısa mesafe "düz çizgi"dir!',
        { mode: 'mc', trap: 'İki nokta arasındaki en kısa yol düz çizgi' });
    },
    function () { // T17 [陷阱] 逆向比較長短（「紅繩比藍繩短 4 cm，知紅繩求藍繩」）
      var a = H.ri(9, 15), diff = H.ri(4, 7), b = a + diff;
      return H.mkQ(2, 'Kırmızı ip ' + a + ' cm uzunluğundadır ve mavi ipten ' + diff + ' cm "daha kısa"dır. Mavi ip kaç cm\'dir?',
        b + ' cm', [(a - diff) + ' cm', (b + 1) + ' cm', (a + 1) + ' cm'],
        'Kırmızı ip daha kısa olduğuna göre mavi ip daha uzundur: ' + a + ' + ' + diff + ' = ' + b + ' cm ("kısa" kelimesini görünce hemen çıkarma yapmayın!).',
        { mode: 'fill', trap: 'Ters karşılaştırmada "kısa" görünce toplama yapma' });
    },
    function () { // T18 [陷阱] 三物傳遞比較長短
      return H.mkQ(2, 'Kurşun kalem silgiden uzun, cetvel ise kurşun kalemden uzundur. Bu üç kırtasiye malzemesinden hangisi [en kısa]dır?',
        'silgi', ['Kurşun kalem', 'cetvel', 'Aynı uzunlukta'],
        'Cetvel > Kurşun kalem > Silgi, bu yüzden silgi en kısadır.',
        { mode: 'mc', trap: 'Üç nesneli geçişli karşılaştırmada en kısayı sorma' });
    },
    function () { // T19 [高階] 斷尺兩件物品長度比較（應用題）
      var lenA = 6, lenB = 4, diff = lenA - lenB;
      return H.mkQ(3, '(Problem) Ataç 2 cm\'den 6 cm\'ye, pastel boya 3 cm\'den 9 cm\'ye kadar ölçülmüştür. Pastel boya ataçtan kaç cm daha uzundur?',
        diff + ' cm', ['3 cm', '5 cm', '1 cm'],
        'Ataç 6 - 2 = 4 cm, pastel boya 9 - 3 = 6 cm uzunluğundadır; pastel boya 6 - 4 = 2 cm daha uzundur!',
        { mode: 'word', trap: 'İki kırık cetvelde ayrı ayrı çıkarıp karşılaştırma' });
    },
    function () { // T20 [高階] 繩子對摺後量長還原原長
      var half = H.ri(7, 12), full = half + half;
      return H.mkQ(3, '(Düşünme Sorusu) Bir kurdele tam ortadan iki eşit parçaya katlandıktan sonra cetvelle ölçüldüğünde uzunluğu ' + half + ' santimetre geliyor. Bu kurdele açıldığında başlangıçtaki uzunluğu kaç santimetre olur?',
        full + ' santimetre', [half + ' santimetre', (half + 2) + ' santimetre', (half - 2) + ' santimetre'],
        'İkiye katlandığında her yarım ' + half + ' santimetre olduğuna göre açıldığında ilk uzunluğu = ' + half + ' + ' + half + ' = ' + full + ' santimetre olur!',
        { mode: 'word', trap: 'İkiye katlanan kurdelenin iki katı olan ilk uzunluğunu bulma' });
    }
  ];

  // =========================================================================
  // 09. MATH-P1-09-COINS：香港貨幣（硬幣辨識、兌換與付款，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-09-COINS'] = [
    function () { // T01 1 元 ＝ 10 角
      return H.mkQ(1, '1 adet "1 dolar"lık madeni para kaç adet "10 sent"lik madeni parayla değiştirilebilir?',
        '10 tane', ['2 adet', '5 tane', '100 adet'],
        '1 dolar = 10 adet 10 sent eder, bu yüzden 10 adet 10 sentlik madeni para ile değiştirilebilir.', { mode: 'fill' });
    },
    function () { // T02 1 元換 5 角（2 個）與換 2 角（5 個）
      var is5 = H.ri(0, 1) === 1;
      return H.mkQ(1, '1 adet "1 dolar"lık madeni para tam olarak kaç adet "' + (is5 ? '50 sent' : '20 sent') + '" madeni parayla değiştirilebilir?',
        is5 ? '2 adet' : '5 tane', is5 ? ['5 tane', '10 tane', '1 adet'] : ['2 adet', '10 tane', '4 tane'],
        is5 ? '50 sent + 50 sent = 100 sent = 1 dolar (2 adet).' : '5 adet 20 sent = 100 sent = 1 dolar.', { mode: 'fill' });
    },
    function () { // T03 辨認香港硬幣外形特徵（波浪邊＝2 元！）
      return H.mkQ(1, 'Hong Kong\'da tedavülde olan madeni paralardan hangi değerdeki paranın kenarı özel olarak "dalgalı (12 kenarlı dalgalı kenar)"dır?',
        '2 dolar', ['1 TL', '5 dolar', '10 TL'],
        'Hong Kong\'un 2 dolarlık (ve 20 sentlik) madeni paraları kolay ayırt edilebilmesi için dalgalı kenarlıdır!', { mode: 'mc' });
    },
    function () { // T04 辨認金銀雙色硬幣（10 元！）
      return H.mkQ(1, 'Hong Kong\'da dış halkası gümüş, iç halkası altın renginde olan "çift renkli" ve en büyük değerli madeni para hangisidir?',
        '10 TL', ['5 dolar', '2 dolar', '1 TL'],
        '10 dolarlık madeni para, Hong Kong\'un en büyük değerli altın-gümüş çift renkli madeni parasıdır.', { mode: 'mc' });
    },
    function () { // T05 10 元硬幣兌換 2 元或 5 元
      var is5 = H.ri(0, 1) === 1;
      return H.mkQ(1, '1 adet "10 dolar"lık madeni para kaç adet "' + (is5 ? '5 dolar' : '2 dolar') + '" madeni parayla değiştirilebilir?',
        is5 ? '2 adet' : '5 tane', is5 ? ['5 tane', '10 tane', '4 tane'] : ['2 adet', '10 tane', '4 tane'],
        is5 ? '5 + 5 = 10 dolar, 2 adet ile değiştirilir.' : '5 adet 2 dolar = 10 dolar, 5 adet ile değiştirilir.', { mode: 'fill' });
    },
    function () { // T06 數元硬幣總值（5 元、2 元、1 元）
      var n5 = H.ri(1, 2), n2 = H.ri(1, 3), n1 = H.ri(1, 3), tot = n5 * 5 + n2 * 2 + n1;
      return H.mkQ(1, 'Kumbarada ' + n5 + ' adet 5 dolar, ' + n2 + ' adet 2 dolar ve ' + n1 + ' adet 1 dolar madeni para vardır; toplam kaç dolar eder?',
        tot + ' TL', [(n5 + n2 + n1) + ' TL', (tot + 2) + ' TL', (tot - 1) + ' TL'],
        (n5 * 5) + ' + ' + (n2 * 2) + ' + ' + n1 + ' = ' + tot + ' TL.', { mode: 'fill' });
    },
    function () { // T07 數角硬幣總值（5 角、2 角、1 角）
      var totC = 5 + 2 + 1;
      return H.mkQ(1, 'Masada 1 adet 50 sent, 1 adet 20 sent ve 1 adet 10 sent madeni para vardır; toplamda kaç sent eder?',
        totC + ' 0 sent', ['30 sent', '100 sent', '70 sent'],
        '50 + 20 + 10 = 80 sent.', { mode: 'fill' });
    },
    function () { // T08 付 10 元買文具找回
      var p = H.ri(3, 8), change = 10 - p;
      return H.mkQ(1, 'Bir silginin fiyatı ' + p + ' dolardır. Emir 1 adet 10 dolarlık madeni para ödediğine göre kaç dolar para üstü almalıdır?',
        change + ' TL', [p + ' TL', (change + 1) + ' TL', (10 + p) + ' TL'],
        '10 − ' + p + ' = ' + change + ' TL.', { mode: 'fill' });
    },
    function () { // T09 買兩樣小食合計（元）
      var p1 = H.ri(4, 9), p2 = H.ri(3, 8), tot = p1 + p2;
      return H.mkQ(1, 'Bir ekmeğin fiyatı ' + p1 + ' dolar, bir kutu sütün fiyatı ' + p2 + ' dolardır. Toplamda kaç dolar ödenmelidir?',
        tot + ' TL', [Math.abs(p1 - p2) + ' TL', (tot + 1) + ' TL', (tot - 1) + ' TL'],
        p1 + ' + ' + p2 + ' = ' + tot + ' TL.', { mode: 'fill' });
    },
    function () { // T10 認識香港沒有「3 元」或「5 仙」硬幣
      return H.mkQ(1, 'Aşağıdakilerden hangisi Hong Kong\'da [OLMAYAN] bir madeni para değeridir?',
        '3 dolar', ['2 dolar', '50 sent', '20 sent'],
        'Hong Kong madeni paraları 10 sent, 20 sent, 50 sent, 1 dolar, 2 dolar, 5 dolar ve 10 dolardır; 3 dolarlık madeni para yoktur.', { mode: 'mc' });
    },
    function () { // T11 幾元幾角合併（如 1 個 2 元 ＋ 1 個 5 角）
      var d = H.pick([2, 5, 10]), c = H.pick([2, 5]);
      return H.mkQ(1, '1 adet ' + d + ' dolarlık madeni para ve 1 adet ' + c + ' 0 sentlik madeni para toplamda ne kadardır?',
        d + ' dolar ' + c + ' 0 sent', [(d + c) + ' TL', (d + c) + ' 0 sent', c + ' dolar ' + d + ' 0 sent'],
        'Dolar ve sent ayrı okunup yazılır; toplam ' + d + ' dolar ' + c + ' 0 sent (sakın ' + d + ' + ' + c + ' şeklinde doğrudan toplamayın!).', { mode: 'mc' });
    },
    function () { // T12 2 個 5 元換 1 個 10 元
      var n = H.pick([4, 6]);
      return H.mkQ(1, n + ' adet "5 dolar"lık madeni para toplam kaç dolar eder?',
        (n * 5) + ' TL', [(n + 5) + ' TL', (n * 2) + ' TL', (n * 10) + ' TL'],
        n + ' adet 5\'in toplamı = ' + (n * 5) + ' TL.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 硬幣「個數多」不代表「錢多」！（4 個 1 角 vs 1 個 1 元！）
      return H.mkQ(2, 'Emir\'de "5 adet 10 sent" madeni para, Zeynep\'te ise "1 adet 1 dolar" madeni para var. Hangisinin parası daha çoktur? Kaç sent daha çoktur?',
        'Zeynep\'in parası daha çok, 50 sent fazla', ['Emir\'in parası daha çok, çünkü 5 madeni parası var', 'İkisinin parası eşit', 'Zeynep\'in parası daha çok, 10 sent fazla'],
        'Emir\'in 50 senti, Zeynep\'in 1 doları = 100 senti vardır; Zeynep\'in parası Emir\'den 100 - 50 = 50 sent daha fazladır (sadece madeni para sayısını saymayın!).',
        { mode: 'mc', trap: 'Madeni para sayısına bakarak toplam tutarı yanlış tahmin etme' });
    },
    function () { // T14 [陷阱] 3 個 5 角合共 ＝ 1 元 5 角（滿 10 角進 1 元！）
      return H.mkQ(2, '3 adet "50 sent"lik madeni para toplam kaç dolar kaç sent eder?',
        '1 dolar 50 sent', ['15 dolar', '3 dolar 50 sent', '80 sent'],
        '50 sent + 50 sent + 50 sent = 150 sent = 1 dolar 50 sent!',
        { mode: 'mc', trap: '150 sent, 1 dolar 50 sent olarak yazılmalıdır' });
    },
    function () { // T15 [陷阱] 付 1 元買 6 角糖，應找回多少角？
      var c = H.pick([3, 4, 6, 7, 8]), ch = 10 - c;
      return H.mkQ(2, 'Bir şekerin fiyatı ' + c + ' 0 senttir. Defne 1 adet "1 dolar"lık madeni para ödediğine göre kaç sent para üstü almalıdır?',
        ch + ' 0 sent', [(c - 1) + ' 0 sent', '1 dolar ' + c + ' 0 sent', (10 + c) + ' 0 sent'],
        '1 doları 100 sente çevirelim: 100 sent - ' + c + ' 0 sent = ' + ch + ' 0 sent!',
        { mode: 'fill', trap: 'Dolardan sent çıkarırken önce 1 doları 100 sente çevirme' });
    },
    function () { // T16 [陷阱] 付 2 個 5 元（共 10 元）買物找回
      var p = H.ri(6, 9), ch = 10 - p;
      return H.mkQ(2, 'Bir çalışma defteri ' + p + ' dolardır. Yusuf [2 adet 5 dolarlık] madeni para ödediğine göre kaç dolar para üstü almalıdır?',
        ch + ' TL', [(p - 5) + ' TL', (ch + 5) + ' TL', p + ' TL'],
        '2 adet 5 dolar = 10 dolar; para üstü 10 - ' + p + ' = ' + ch + ' TL.',
        { mode: 'fill', trap: 'Birden fazla madeni parayla ödenen toplam tutarı önce hesaplama' });
    },
    function () { // T17 [陷阱] 剛好湊出 8 元（最少需要幾個硬幣？5＋2＋1 ＝ 3 個！）
      return H.mkQ(2, 'Hong Kong madeni paralarıyla tam olarak "8 dolar" oluşturmak için [en az] kaç madeni para gerekir?',
        '3 adet (5 dolar, 2 dolar ve 1 dolardan 1\'er tane)', ['4 adet (4 tane 2 dolar)', '8 adet (8 tane 1 dolar)', '2 adet (5 dolar ve 3 dolar)'],
        'Hong Kong\'da 3 dolarlık madeni para yoktur; bu yüzden en az 5 dolar + 2 dolar + 1 dolar = 3 madeni para kullanılır!',
        { mode: 'mc', trap: 'En az sayıda madeni parayla tutar oluşturma (3 dolarlık para yoktur)' });
    },
    function () { // T18 [陷阱] 夠不夠錢買兩件文具？還差幾元？
      var have = 15, p1 = 9, p2 = 8, need = p1 + p2 - have;
      return H.mkQ(2, 'Ali\'nin 15 doları var. ' + p1 + ' dolarlık bir kalem ve ' + p2 + ' dolarlık bir kutu silgi almak istiyor. Parası yeterli mi? Kaç dolar eksik kalır?',
        'Yeterli değil, eksiği ' + need + ' TL', ['Yeterli, artanı ' + need + ' TL', 'Yeterli değil, 3 dolar eksik', 'Tam yetiyor'],
        '9 + 8 = 17 dolar > 15 dolar; eksik tutar 17 - 15 = ' + need + ' TL.',
        { mode: 'mc', trap: 'İki ürünün toplam fiyatını eldeki parayla karşılaştırma' });
    },
    function () { // T19 [高階] 用 1 個 5 元、2 個 2 元、1 個 1 元湊出不同付法
      return H.mkQ(3, '(Düşünme Sorusu) Cüzdanda 1 adet 5 dolar, 3 adet 2 dolar ve 4 adet 1 dolar vardır. Para üstü almadan tam olarak "7 dolar" ödemek için aşağıdaki ödeme şekillerinden hangisi [yanlış]tır?',
        '1 adet 5 dolar + 2 adet 2 dolar',
        ['1 adet 5 dolar + 1 adet 2 dolar', '3 adet 2 dolar + 1 adet 1 dolar', '1 adet 5 dolar + 2 adet 1 dolar'],
        '1 adet 5 dolar + 2 adet 2 dolar = 9 dolar (7 dolar değildir!), diğer üçü tam olarak 7 dolara eşittir!',
        { mode: 'mc', trap: 'Farklı madeni para kombinasyonlarıyla belirli tutarı oluşturma' });
    },
    function () { // T20 [高階] 買 2 件相同 4 元物品付 10 元找回（應用題）
      var p = 4, paid = 10, change = paid - p - p;
      return H.mkQ(3, '(Problem) Her bir balık köftesi şişi ' + p + ' dolardır. Zeynep 2 şiş aldı ve 1 adet 10 dolarlık madeni para ödedi. Kaç dolar para üstü almalıdır?',
        change + ' TL', ['6 dolar', '8 dolar', '4 dolar'],
        '2 şiş toplam 4 + 4 = 8 dolar; para üstü 10 - 8 = ' + change + ' TL.',
        { mode: 'word', trap: 'Aynı üründen iki tane alıp para üstü hesaplama' });
    }
  ];

  // =========================================================================
  // 10. MATH-P1-10-CLOCK：幾時正與幾時半（20 種題型，附鐘面 SVG！）
  // =========================================================================
  B.P1['MATH-P1-10-CLOCK'] = [
    function () { // T01 讀「幾時正」（附鐘面 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Yandaki saate bakın, şu an saat kaç?',
        h + ' tam', [h + ' buçuk', '12 tam', (h === 11 ? 10 : h + 1) + ' tam'],
        'Uzun ibre (yelkovan) 12\'yi, kısa ibre (akrep) ' + h + ' konumunda, yani saat ' + h + ' tam.',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, false) });
    },
    function () { // T02 讀「幾時半」（附鐘面 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Yandaki saate bakın, şu an saat kaç?',
        h + ' buçuk', [h + ' tam', (h + 1) + ' buçuk', '6 tam'],
        'Uzun ibre 6\'yı gösteriyor, kısa ibre ise tam ' + h + ' ve ' + (h + 1) + ' arasında, yani saat ' + h + ' buçuk!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true) });
    },
    function () { // T03 認識時針與分針（短針 vs 長針）
      return H.mkQ(1, 'Analog (ibreli) bir saatte "kısa" ve "uzun" ibrelere sırasıyla ne ad verilir?',
        'Kısa olan akrep, uzun olan yelkovandır', ['Kısa olan yelkovan, uzun olan akreptir', 'İkisine de akrep denir', 'Kısa olan saniye ibresi, uzun olan akreptir'],
        'İpucu: "Kısa ve kalın olan akrep, uzun ve ince olan yelkovandır."', { mode: 'mc' });
    },
    function () { // T04 幾時正時分針指著哪個數字
      return H.mkQ(1, 'Saat kadranı her "tam saat"i gösterdiğinde, yelkovan mutlaka hangi sayıyı gösterir?',
        '12', ['6', '3', '9'],
        'Tam saatlerde yelkovan mutlaka en üstteki 12\'yi gösterir.', { mode: 'fill' });
    },
    function () { // T05 幾時半時分針指著哪個數字
      return H.mkQ(1, 'Saat kadranı her "buçuk"u gösterdiğinde, yelkovan mutlaka hangi sayıyı gösterir?',
        '6', ['12', '3', '9'],
        'Buçuklu saatlerde yelkovan tam yarım tur atarak en alttaki 6\'yı gösterir.', { mode: 'fill' });
    },
    function () { // T06 12 時正兩針完全重合！（附 SVG）
      return H.mkQ(1, 'Yandaki resme bakın; akrep ve yelkovan üst üste binmiş ve ikisi birlikte "12"yi gösteriyor. Şu an saat kaç?',
        '12 tam', ['12 buçuk', '6 tam', '1 tam'],
        'Akrep ve yelkovan birlikte 12\'yi gösterdiğinde saat 12 tam olur!',
        { mode: 'mc', svg: H.SVG1.clockHalf(12, false) });
    },
    function () { // T07 6 時正兩針成一直線（附 SVG）
      return H.mkQ(1, 'Şekle bakın; yelkovan 12\'yi, akrep 6\'yı gösteriyor ve iki ibre dik bir doğru oluşturuyor. Saat şu an kaçtır?',
        '6 tam', ['12 buçuk', 'Saat 6 buçuk', '12 tam'],
        'Yelkovan 12\'yi gösterdiğinde tam saattir, akrep 6\'yı gösterdiği için saat 6\'dır.',
        { mode: 'mc', svg: H.SVG1.clockHalf(6, false) });
    },
    function () { // T08 過 1 小時後是幾時（整點）
      var h = H.ri(2, 10);
      return H.mkQ(1, 'Şu an saat ' + h + ' , 1 saat sonra saat kaç olur?',
        (h + 1) + ' tam', [h + ' buçuk', (h + 2) + ' tam', (h - 1) + ' tam'],
        h + ' + 1 = ' + (h + 1) + ' tam.', { mode: 'mc' });
    },
    function () { // T09 過 2 小時後是幾時（半點）
      var h = H.ri(1, 9);
      return H.mkQ(1, 'Masal saati saat ' + h + ' buçukta başlayıp 2 saat sonra bitiyor. Bitiş saati kaçtır?',
        (h + 2) + ' buçuk', [(h + 2) + ' tam', (h + 1) + ' buçuk', (h + 3) + ' buçuk'],
        '2 saat geçtiğinde yelkovan değişmez, akrep 2 ilerler: saat ' + (h + 2) + ' buçuk.', { mode: 'mc' });
    },
    function () { // T10 整點經過幾小時（如 3 時正至 6 時正）
      var h1 = H.ri(2, 6), dur = H.ri(2, 4), h2 = h1 + dur;
      return H.mkQ(1, 'Kütüphane saat ' + h1 + ' ile saat ' + h2 + ' arasında açıktır. Toplam kaç saat açık kalmıştır?',
        dur + ' saat', [(dur + 1) + ' saat', (dur - 1) + ' saat', h2 + ' saat'],
        h2 + ' − ' + h1 + ' = ' + dur + ' saat.', { mode: 'fill' });
    },
    function () { // T11 過半小時由整點變半點
      var h = H.ri(2, 10);
      return H.mkQ(1, 'Şu an saat ' + h + ' , «yarım saat» sonra saat kaç olur?',
        h + ' buçuk', [(h + 1) + ' tam', (h + 1) + ' buçuk', (h - 1) + ' buçuk'],
        h + ' tam saatinden yarım saat sonra saat ' + h + ' buçuk.', { mode: 'mc' });
    },
    function () { // T12 讀鐘面作息配對（早上 8 時正上學，附 SVG）
      return H.mkQ(1, 'Şekilde Emir\'in sabah zamanında okula gelip derse başladığı saat gösteriliyor. Saat kaçtır?',
        'Saat 8', ['Saat 8 buçuk', '12 tam', 'Saat 9'],
        'Yelkovan 12\'yi, akrep 8\'i gösteriyor; saat 8\'dir.',
        { mode: 'mc', svg: H.SVG1.clockHalf(8, false) });
    },
    function () { // T13 [陷阱] 幾時半時針在兩數中間——讀「較小」那個數！（附 SVG）
      var h = H.ri(4, 10);
      return H.mkQ(2, 'Şekle bakın; kısa ibre (akrep) « ' + h + '" ile "' + (h + 1) + ' » arasında tam ortada, uzun ibre (yelkovan) 6\'yı gösteriyor. Saat şu an kaçtır? (Dikkat: saat ' + (h + 1) + ' buçuk diye okumayın!)',
        h + ' buçuk', [(h + 1) + ' buçuk', h + ' tam', (h + 1) + ' tam'],
        'Akrep ' + h + ' sayısını yeni geçmiş, henüz ' + (h + 1) + ' sayısına ulaşmamıştır; bu yüzden yeni geçtiği sayıyı okumalıyız: saat ' + h + ' buçuk!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true), trap: 'Buçuklu saati sonraki büyük sayıyla karıştırma' });
    },
    function () { // T14 [陷阱] 12 時半的鐘面！（短針在 12 和 1 中間，易錯讀成 1 時半！附 SVG）
      return H.mkQ(2, 'Şekle bakın; kısa ibre «12» ile «1» arasında, uzun ibre 6\'yı gösteriyor. Saat şu an kaçtır? (Çok sık yapılan hata!)',
        '12 buçuk', ['Saat 1 buçuk', '6 tam', '12 tam'],
        'Akrep 12\'yi yeni geçmiş, henüz 1\'e gelmemiştir; bu nedenle saat «12 buçuk»tur (1 daha küçük diye sakın 1 buçuk okumayın!).',
        { mode: 'mc', svg: H.SVG1.clockHalf(12, true), trap: 'Saat 12 buçuğu 1 buçuk olarak yanlış okuma' });
    },
    function () { // T15 [陷阱] 幾時半再過半小時 ＝ 下一個「幾時正」！
      var h = H.ri(3, 10);
      return H.mkQ(2, 'Şu an saat ' + h + ' buçuk, «yarım saat» sonra saat kaç olur?',
        (h + 1) + ' tam', [h + ' tam', (h + 1) + ' buçuk', (h + 2) + ' tam'],
        'Yarım saat + yarım saat = 1 saat; yelkovan 6\'dan 12\'ye gelip tam saat olur: saat ' + (h + 1) + ' !',
        { mode: 'mc', trap: 'Buçuklu saate yarım saat ekleyince bir sonraki tam saate geçme' });
    },
    function () { // T16 [陷阱] 6 時半兩針都在 6 附近（時針已過 6！附 SVG）
      return H.mkQ(2, 'Şekildeki saate bakın; uzun ibre 6\'yı, kısa ibre 6 ile 7\'nin arasını gösteriyor. Saat şu an kaçtır?',
        'Saat 6 buçuk', ['Saat 7 buçuk', '6 tam', '12 buçuk'],
        'Akrep 6\'yı yeni geçmiş, yelkovan 6\'yı gösteriyor; saat 6 buçuktur.',
        { mode: 'mc', svg: H.SVG1.clockHalf(6, true), trap: 'Saat 6 buçuk ile saat 6\'yı karıştırma' });
    },
    function () { // T17 [陷阱] 倒推 1 小時前（如 1 時正的 1 小時前 ＝ 12 時正！）
      return H.mkQ(2, 'Şu an «saat 1». Peki, 【1 saat önce】 saat kaçtı?',
        '12 tam', ['Saat 0', 'Saat 2', 'Saat 11'],
        'Saat kadranında 1\'den bir önceki sayı 12\'dir; bu yüzden 1 saat önce saat 12\'dir!',
        { mode: 'mc', trap: 'Saat 1\'den 1 saat öncesinde 12 üzerinden geriye dönme' });
    },
    function () { // T18 [陷阱] 誰最快到達（用時越少越快／越早到越快）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' ile ' + p[1] + ' aynı anda saat 2\'de parka doğru yola çıktılar. ' + p[0] + ' saat 2 buçukta vardı, ' + p[1] + ' saat 3\'te vardı. Kim daha hızlı yürümüştür?',
        p[0] + ' daha hızlıdır', [p[1] + ' daha hızlıdır', 'İkisi de aynı hızdadır', 'Karşılaştırılamaz'],
        p[0] + ' sadece yarım saatte vardı, ' + p[1] + ' ise 1 saatte; daha erken varan / daha az süre harcayan daha hızlıdır!',
        { mode: 'mc', trap: 'Daha erken varmak daha hızlı olmak demektir' });
    },
    function () { // T19 [高階] 跨 12 時推算（11 時半過 2 小時 ＝ 1 時半！）
      return H.mkQ(3, '(Problem) Öğle partisi saat «11 buçukta» başlayıp 2 saat sürüyor. Parti saat kaçta biter?',
        'Saat 1 buçuk', ['Saat 13', '12 buçuk', 'Saat 2 buçuk'],
        '11 buçuk → 12 buçuk (1 saat geçti) → 1 buçuk (2 saat geçti)!',
        { mode: 'mc', trap: '12\'yi geçerek saat kadranında devam etme' });
    },
    function () { // T20 [高階] 鐘面快慢調整（慢了半小時求正確時間，附 SVG）
      var h = H.ri(3, 8);
      return H.mkQ(3, '(Düşündürücü Soru) Şekildeki saat 【yarım saat geri kalmıştır】. Şu anki doğru saat kaç olmalıdır?',
        (h + 1) + ' tam', [h + ' tam', (h + 1) + ' buçuk', (h - 1) + ' buçuk'],
        'Kadranda ' + h + ' buçuk gösteriliyor; yarım saat geri kaldığı için doğru saati yarım saat ileri almalıyız → saat ' + (h + 1) + ' !',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true), trap: 'Saat geri kaldığında doğru saati bulmak için ileri alma' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['tr'];
  B.P1 = B.P1 || {};

  var DOWS = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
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
      return H.mkQ(1, 'Bir haftada toplam kaç gün vardır?',
        '7 gün', ['5 gün', '6 gün', '10 gün'],
        'Bir hafta Pazar\'dan Cumartesi\'ye kadar toplam 7 gündür.', { mode: 'fill' });
    },
    function () { // T02 一年有多少個月
      return H.mkQ(1, 'Bir yılda toplam kaç ay vardır?',
        '12 ay', ['10 ay', '7 ay', '14 ay'],
        'Bir yıl Ocak\'tan Aralık\'a kadar toplam 12 aydır.', { mode: 'fill' });
    },
    function () { // T03 明天是星期幾
      var d = H.ri(0, 6), nxt = (d + 1) % 7;
      var wr = [(d + 2) % 7, (d + 6) % 7, d];
      return H.mkQ(1, 'Bugün günlerden ' + DOWS[d] + ', yarın hangi gündür?',
        DOWS[nxt], [DOWS[wr[0]], DOWS[wr[1]], DOWS[wr[2]]],
        DOWS[d] + ' gününden sonraki gün ' + DOWS[nxt] + '。', { mode: 'mc' });
    },
    function () { // T04 昨天是星期幾
      var d = H.ri(0, 6), prev = (d + 6) % 7;
      var wr = [(d + 1) % 7, (d + 5) % 7, d];
      return H.mkQ(1, 'Bugün günlerden ' + DOWS[d] + ', dün hangi gündü?',
        DOWS[prev], [DOWS[wr[0]], DOWS[wr[1]], DOWS[wr[2]]],
        DOWS[d] + ' gününden önceki gün ' + DOWS[prev] + '。', { mode: 'mc' });
    },
    function () { // T05 星期順序（某日之前／之後）
      var d = H.ri(1, 5), before = (d + 6) % 7, after = (d + 1) % 7;
      return H.mkQ(1, 'Günlerden ' + DOWS[before] + ' ile ' + DOWS[after] + ' arasındaki gün hangisidir?',
        DOWS[d], [DOWS[before], DOWS[after], DOWS[(d + 2) % 7]],
        'Sıralama şöyledir: ' + DOWS[before] + ', ' + DOWS[d] + ', ' + DOWS[after] + '。', { mode: 'mc' });
    },
    function () { // T06 月份順序（下個月／上個月）
      var m = H.ri(2, 11), askNext = H.ri(0, 1) === 1;
      var ans = askNext ? (m + 1) : (m - 1);
      var w1 = askNext ? (m - 1) : (m + 1);
      var w2 = askNext ? (m === 11 ? 1 : m + 2) : (m === 2 ? 12 : m - 2);
      return H.mkQ(1, m + ' . aydan ' + (askNext ? 'bir sonraki ay' : 'bir önceki ay') + ' kaçıncı aydır?',
        ans + ' . ay', [w1 + ' . ay', w2 + ' . ay', m + ' . ay'],
        m + ' . ay ' + (askNext ? 'sonrası ' : 'öncesi ') + ans + ' . ay.', { mode: 'fill' });
    },
    function () { // T07 認識大月（31 天）
      var bigM = H.pick([1, 3, 5, 7, 8, 10, 12]);
      return H.mkQ(1, bigM + ' . ay büyük (uzun) aydır; bu ayda toplam kaç gün vardır?',
        '31 gün', ['30 gün', '28 gün', '29 gün'],
        '1., 3., 5., 7., 8., 10. ve 12. aylar büyük (uzun) aylardır; her birinde 31 gün vardır.', { mode: 'mc' });
    },
    function () { // T08 認識小月（30 天）
      var smM = H.pick([4, 6, 9, 11]);
      return H.mkQ(1, smM + ' . ay küçük (kısa) aydır; bu ayda toplam kaç gün vardır?',
        '30 gün', ['31 gün', '28 gün', '29 gün'],
        '4., 6., 9. ve 11. aylar küçük (kısa) aylardır; her birinde 30 gün vardır.', { mode: 'mc' });
    },
    function () { // T09 [SVG] 讀月曆：1 日是星期幾
      var m = H.ri(3, 11), sd = H.ri(0, 6);
      var wr = pickOtherDows(sd, 3);
      return H.mkQ(1, 'Aşağıdaki ' + m + ' . ay takvimini inceleyin; ' + m + ' . ayın 1. günü hangi gündür?',
        DOWS[sd], wr,
        'Takvimde «1» sayısının bulunduğu sütuna bakın; en üstteki gün ' + DOWS[sd] + '。',
        { mode: 'mc', svg: H.SVG1.miniCal(m + ' . ay', sd) });
    },
    function () { // T10 [SVG] 讀月曆：指定日期是星期幾
      var m = H.ri(3, 11), sd = H.ri(0, 6), day = H.ri(5, 14);
      var ansDow = (sd + day - 1) % 7;
      var wr = pickOtherDows(ansDow, 3);
      return H.mkQ(1, 'Aşağıdaki ' + m + ' . ay takvimini inceleyin; ' + m + ' . ayın ' + day + ' . günü hangi gündür?',
        DOWS[ansDow], wr,
        'Takvimde ' + day + ' . günün bulunduğu dikey sütuna bakın; üstte karşılık gelen gün ' + DOWS[ansDow] + '。',
        { mode: 'mc', svg: H.SVG1.miniCal(m + ' . ay', sd) });
    },
    function () { // T11 [SVG] 讀月曆：第一個星期 X 是幾日
      var m = H.ri(3, 11), sd = H.ri(0, 6), targetDow = H.ri(0, 6);
      var firstDay = 1 + ((targetDow - sd + 7) % 7);
      return H.mkQ(1, 'Aşağıdaki ' + m + ' . ay takvimini inceleyin; bu ayın ilk ' + DOWS[targetDow] + ' günü ayın kaçıdır?',
        firstDay + ' . gün', [(firstDay + 7) + ' . gün', (firstDay + 1) + ' . gün', (firstDay === 1 ? 2 : firstDay - 1) + ' . gün'],
        'Takvimde ' + DOWS[targetDow] + ' sütununun en üstündeki tarihe bakın; ayın ' + firstDay + ' . günüdür.',
        { mode: 'fill', svg: H.SVG1.miniCal(m + ' . ay', sd) });
    },
    function () { // T12 兩星期／一星期零幾天共多少天
      var extra = H.ri(1, 5), tot = 7 + extra;
      return H.mkQ(1, 'Teneffüs sergisi 1 hafta ve ' + extra + ' gün daha sürüyor. Toplam kaç gün sürmüştür?',
        tot + ' gün', [(extra + 5) + ' gün', (tot + 1) + ' gün', (tot - 1) + ' gün'],
        '1 hafta = 7 gün, 7 + ' + extra + ' = ' + tot + ' gün.', { mode: 'fill' });
    },
    function () { // T13 [SVG][陷阱] 下星期同一天加 7 天（非加 6 或 10！）
      var m = H.ri(3, 10), sd = H.ri(0, 6), d1 = H.ri(2, 7);
      var dow = (sd + d1 - 1) % 7, d2 = d1 + 7;
      return H.mkQ(2, 'Aşağıdaki takvimi inceleyin; ayın ' + m + ' . ayın ' + d1 + ' . günü ' + DOWS[dow] + ' ise bir sonraki ' + DOWS[dow] + ' günü ' + m + ' . ayın kaçıdır?',
        d2 + ' . gün', [(d1 + 6) + ' . gün', (d1 + 8) + ' . gün', (d1 + 10) + ' . gün'],
        'Her hafta 7 gün eklenir: ' + d1 + ' + 7 = ' + d2 + ' . gün (sakın yanlışlıkla 6 veya 10 eklemeyin!).',
        { mode: 'fill', trap: 'Gelecek haftayı bulurken yanlışlıkla 6 veya 10 gün ekleme', svg: H.SVG1.miniCal(m + ' . ay', sd) });
    },
    function () { // T14 [陷阱] 昨天是星期 X，問明天是星期幾（跨過今天！）
      var yest = H.ri(0, 6), today = (yest + 1) % 7, tom = (yest + 2) % 7;
      return H.mkQ(2, '【Dün】 ' + DOWS[yest] + ' idi; peki 【yarın】 hangi gündür?',
        DOWS[tom], [DOWS[today], DOWS[(yest + 3) % 7], DOWS[(yest + 6) % 7]],
        'Dün ' + DOWS[yest] + ' → Bugün ' + DOWS[today] + ' → Yarın ' + DOWS[tom] + ' (sakın sadece 1 gün ekleyip bugünü söylemeyin!).',
        { mode: 'mc', trap: 'Dün verilip yarın sorulduğunda bugünü atlama' });
    },
    function () { // T15 [陷阱] 明天是星期 X，問昨天是星期幾
      var tom = H.ri(0, 6), today = (tom + 6) % 7, yest = (tom + 5) % 7;
      return H.mkQ(2, '【Yarın】 ' + DOWS[tom] + ' olacak; peki 【dün】 hangi gündü?',
        DOWS[yest], [DOWS[today], DOWS[(tom + 1) % 7], DOWS[(tom + 4) % 7]],
        'Yarın ' + DOWS[tom] + ' → Bugün ' + DOWS[today] + ' → Dün ' + DOWS[yest] + ' (2 gün geriye saymalısınız!).',
        { mode: 'mc', trap: 'Yarın verilip dün sorulduğunda sadece 1 gün geriye sayma' });
    },
    function () { // T16 [陷阱] 二月天數特別少（平年 28 天／閏年 29 天）
      var isLeap = H.ri(0, 1) === 1;
      return H.mkQ(2, (isLeap ? 'Artık yıl' : 'Normal yıl') + ' ın 2. ayında kaç gün vardır?',
        (isLeap ? '29 gün' : '28 gün'), [(isLeap ? '28 gün' : '29 gün'), '30 gün', '31 gün'],
        'Şubat en kısa aydır; normal yıllarda 28 gün, artık yıllarda 29 gün sürer (kesinlikle 30 gün değildir!).',
        { mode: 'mc', trap: 'Şubat ayının 30 gün olduğunu sanma veya normal yıl ile artık yılı karıştırma' });
    },
    function () { // T17 [陷阱] 連續活動日數包含第一天（植樹／頭尾計算）
      var sd = H.ri(1, 3), dur = H.ri(3, 4), endDow = (sd + dur - 1) % 7;
      var name = H.pick(H.NAMES);
      return H.mkQ(2, name + ' Başlangıç günü ' + DOWS[sd] + ' olmak üzere (' + DOWS[sd] + ' dâhil), art arda ' + dur + ' gün yüzmeye gidilirse son gün hangi gün olur?',
        DOWS[endDow], [DOWS[(sd + dur) % 7], DOWS[(sd + dur - 2 + 7) % 7], DOWS[(sd + dur + 1) % 7]],
        'Başlangıç günü ' + DOWS[sd] + ' gününü 1. gün sayıp ' + dur + ' gün sayıldığında son gün ' + DOWS[endDow] + ' olur (dikkat: doğrudan ' + dur + '!)。',
        { mode: 'mc', trap: 'Ardışık gün sayımında ilk günü hesaba katmama' });
    },
    function () { // T18 [陷阱] 跨年月份（12 月的下個月是 1 月；1 月的上個月是 12 月）
      var askDec = H.ri(0, 1) === 1;
      if (askDec) {
        return H.mkQ(2, 'Aralık ayından sonraki ay hangisidir?',
          'Ocak', ['13. ay', 'Kasım', 'Şubat'],
          'Bir yılda yalnızca 12 ay vardır; Aralık ayından sonra yeni yılın Ocak ayına geçilir (13. ay diye bir ay yoktur!).',
          { mode: 'mc', trap: 'Aralık ayından sonra yanlışlıkla 13. ay cevabını verme' });
      }
      return H.mkQ(2, 'Ocak ayından önceki ay hangisidir?',
        'Aralık', ['0. ay', 'Şubat', 'Kasım'],
        'Ocak ayından önce bir önceki yılın Aralık ayı gelir (0. ay diye bir ay yoktur!).',
        { mode: 'mc', trap: 'Ocak ayından önce yanlışlıkla 0. ay cevabını verme' });
    },
    function () { // T19 [高階][SVG] 一個 31 天的月份最多有幾個某星期？
      var m = H.pick([1, 3, 5, 7, 8, 10]), sd = H.ri(0, 6);
      var askFive = H.ri(0, 1) === 1;
      var target = askFive ? sd : (sd + 4) % 7;
      var ans = askFive ? '5 tane' : '4 tane';
      return H.mkQ(3, m + ' . ayda toplam 31 gün vardır ve ayın 1\'i ' + DOWS[sd] + ' günüdür (aşağıdaki şekle bakın). Bu ' + m + ' . ay boyunca kaç tane ' + DOWS[target] + '?',
        ans, [askFive ? '4 tane' : '5 tane', '3 tane', '6 tane'],
        'Ayın 1\'inden başlayarak her seferinde 7 gün ekleyerek bulabiliriz: ayın 1, 8, 15, 22 ve 29. günleri ' + DOWS[sd] + ' günüdür (toplam 5 tane); ' + DOWS[(sd + 4) % 7] + ' günü ise ayın 5, 12, 19 ve 26. günlerine denk gelir (toplam 4 tane).',
        { mode: 'mc', trap: 'İleri düzey tam ay takvim hesaplaması (29/30/31. günlerde 5. kez tekrarlanma)', svg: H.SVG1.miniCal(m + ' . ay', sd) });
    },
    function () { // T20 [高階] 後天／大前天兩步星期推算
      var d = H.ri(0, 6), k = H.ri(3, 4);
      var today = (d + 5) % 7; // 後天是 d → 今天是 d-2
      var ans = (today + k) % 7;
      var wr = pickOtherDows(ans, 3);
      return H.mkQ(3, '[Yarından sonraki gün] ' + DOWS[d] + ' günüdür. [Bugünden] itibaren ' + k + ' gün sonra hangi gün olur?',
        DOWS[ans], wr,
        'Yarından sonraki gün ' + DOWS[d] + ' → önce 2 gün geriye giderek bugünün ' + DOWS[today] + ' olduğunu buluruz; sonra ' + k + ' gün ekleyince sonuç: ' + DOWS[ans] + '!',
        { mode: 'mc', trap: 'Önce \'bugünü\' bulmadan doğrudan yarından sonraki günden saymaya başlama' });
    }
  ];

  // =========================================================================
  // 12. MATH-P1-12-SOLIDS：立體圖形（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-12-SOLIDS'] = [
    function () { // T01 [SVG] 辨認角柱
      return H.mkQ(1, 'Aşağıdaki geometrik cisim hangisidir?',
        'Prizma', ['Silindir', 'Piramit', 'Küre'],
        'Alt ve üst tabanları aynı boyut ve şekilde, yan yüzleri ise düz dörtgenlerden oluşan bu cisim prizmadır.',
        { mode: 'mc', svg: H.SVG1.solidFig('prism') });
    },
    function () { // T02 [SVG] 辨認圓柱
      return H.mkQ(1, 'Aşağıdaki geometrik cisim hangisidir?',
        'Silindir', ['Prizma', 'Koni', 'Küre'],
        'Alt ve üst tabanları eşit büyüklükte birer daire, orta kısmı ise eğri yüz olan bu cisim silindirdir.',
        { mode: 'mc', svg: H.SVG1.solidFig('cylinder') });
    },
    function () { // T03 [SVG] 辨認角錐
      return H.mkQ(1, 'Aşağıdaki geometrik cisim hangisidir?',
        'Piramit', ['Prizma', 'Koni', 'Silindir'],
        'Sivri bir tepesi olan ve tüm yüzleri düz (yan yüzleri üçgen) olan bu cisim piramittir.',
        { mode: 'mc', svg: H.SVG1.solidFig('pyramid') });
    },
    function () { // T04 [SVG] 辨認圓錐
      return H.mkQ(1, 'Aşağıdaki geometrik cisim hangisidir?',
        'Koni', ['Piramit', 'Silindir', 'Küre'],
        'Sivri bir tepesi, bir daire tabanı ve eğri yan yüzü olan bu cisim konidir.',
        { mode: 'mc', svg: H.SVG1.solidFig('cone') });
    },
    function () { // T05 [SVG] 辨認球體
      return H.mkQ(1, 'Aşağıdaki geometrik cisim hangisidir?',
        'Küre', ['Silindir', 'Koni', 'Prizma'],
        'Tüm yüzeyi pürüzsüz bir eğri yüz olan, düz yüzü ve sivri tepesi bulunmayan bu cisim küredir.',
        { mode: 'mc', svg: H.SVG1.solidFig('sphere') });
    },
    function () { // T06 生活實物：球體
      var obj = H.pick(['Basketbol topu', 'Masa tenisi topu', 'futbol topu', 'Cam misket']);
      return H.mkQ(1, '"' + obj + '" şekli en çok hangi geometrik cisme benzer?',
        'Küre', ['Silindir', 'Koni', 'Prizma'],
        obj + ' Her yeri yuvarlak olduğu için küre şeklindedir.', { mode: 'mc' });
    },
    function () { // T07 生活實物：圓柱
      var obj = H.pick(['İçecek kutusu', 'Tuvalet kâğıdı rulosu', 'Silindirik cips kutusu', 'Silindir pil']);
      return H.mkQ(1, '"' + obj + '" şekli en çok hangi geometrik cisme benzer?',
        'Silindir', ['Prizma', 'Koni', 'Küre'],
        obj + ' Altı ve üstü düz daire, ortası eğri yüz olduğu için silindir şeklindedir.', { mode: 'mc' });
    },
    function () { // T08 生活實物：角柱
      var obj = H.pick(['Kutu mendil', 'Ayakkabı kutusu', 'Zekâ küpü', 'Dikdörtgen tuğla']);
      return H.mkQ(1, '"' + obj + '" şekli en çok hangi geometrik cisme benzer?',
        'Prizma', ['Silindir', 'Piramit', 'Koni'],
        obj + ' Tüm yüzleri düz ve alt-üst tabanları aynı olduğu için prizma şeklindedir.', { mode: 'mc' });
    },
    function () { // T09 生活實物：圓錐
      var obj = H.pick(['Dondurma külahı', 'Sivri doğum günü şapkası', 'Yol kenarındaki trafik konisi', 'Sivri yılbaşı şapkası']);
      return H.mkQ(1, '"' + obj + '" şekli en çok hangi geometrik cisme benzer?',
        'Koni', ['Piramit', 'Silindir', 'Küre'],
        obj + ' Tabanı daire, tepesi sivri olduğu için koni şeklindedir.', { mode: 'mc' });
    },
    function () { // T10 最容易向任意方向滾動的立體
      return H.mkQ(1, 'Düz bir masada hafifçe itildiğinde hangi geometrik cisim [her yöne] en kolay yuvarlanır?',
        'Küre', ['Prizma', 'Piramit', 'Küp'],
        'Kürenin her yeri eğri yüzdür ve hiç düz yüzü yoktur; bu yüzden her yöne en kolay o yuvarlanır.', { mode: 'mc' });
    },
    function () { // T11 全都是平面的立體
      var pickPrism = H.ri(0, 1) === 1;
      var ans = pickPrism ? 'Prizma' : 'Piramit';
      return H.mkQ(1, 'Aşağıdaki geometrik cisimlerden hangisinin [tüm yüzleri düzdür] ve hiç eğri yüzü yoktur?',
        ans, ['Silindir', 'Koni', 'Küre'],
        ans + ' Tüm yüzleri düzdür; silindir, koni ve kürenin ise eğri yüzü vardır.', { mode: 'mc' });
    },
    function () { // T12 圓柱有多少個平面
      return H.mkQ(1, 'Bir silindirin kaç tane [düz yüzü] vardır?',
        '2 adet', ['1 adet', '0 tane', '3 tane'],
        'Silindirin yalnızca üstte ve altta toplam 2 tane düz daire yüzü, ortada ise 1 tane eğri yüzü vardır.', { mode: 'fill' });
    },
    function () { // T13 [SVG][陷阱] 圓柱既可疊起又可滾動
      return H.mkQ(2, 'Aşağıdaki \'silindir\' ile ilgili ifadelerden hangisi [doğrudur]?',
        'Düz yüzü alta gelecek şekilde üst üste dengeli biçimde dizilebilir, eğri yüzü üzerine yan yatırıldığında yuvarlanabilir',
        ['Hiç yuvarlanamaz, yalnızca üst üste dizilebilir', 'Yalnızca yuvarlanabilir, kesinlikle dik duramaz', 'Sivri bir tepesi vardır'],
        'Silindirin 2 düz yüzü ve 1 eğri yüzü vardır: dik konulduğunda üst üste dizilebilir, yan yatırıldığında yuvarlanabilir!',
        { mode: 'mc', trap: 'Silindirin yalnızca yuvarlanabildiğini veya yalnızca üst üste dizilebildiğini sanma', svg: H.SVG1.solidFig('cylinder') });
    },
    function () { // T14 [SVG][陷阱] 角錐 vs 圓錐分別
      return H.mkQ(2, 'Hem piramidin hem de koninin sivri bir tepesi vardır; peki hangi geometrik cismin [hiç eğri yüzü yoktur]?',
        'Piramit', ['Koni', 'İkisinin de eğri yüzü yoktur', 'İkisinin de eğri yüzü vardır'],
        'Piramidin yan yüzleri ve tabanı tamamen düzdür; koninin ise yan yüzü eğridir!',
        { mode: 'mc', trap: 'Piramit ile koninin eğri yüzü olup olmadığını karıştırma', svg: H.SVG1.solidFig('pyramid') });
    },
    function () { // T15 [SVG][陷阱] 立體斜放／倒轉仍是原來的立體
      var pair = H.pick([
        ['Koni', 'cone', 'Bir dondurma külahını (koni) sivri ucu aşağı bakacak şekilde ters tutarsak'],
        ['Silindir', 'cylinder', 'Bir içecek kutusunu (silindir) masanın üzerine yan yatırırsak'],
        ['Prizma', 'prism', 'Bir kutu mendili (prizma) dikey olarak yerleştirirsek']
      ]);
      var others = ['Prizma', 'Silindir', 'Koni', 'Küre'].filter(function (x) { return x !== pair[0]; });
      return H.mkQ(2, pair[2] + ', şimdi hangi geometrik cisim olur?',
        pair[0], others,
        'Duruş yönünü değiştirmek cismin şeklini değiştirmez; bu cisim hâlâ ' + pair[0] + '!',
        { mode: 'mc', trap: 'Duruş yönü değiştiğinde geometrik cismin türünün değiştiğini sanma', svg: H.SVG1.solidFig(pair[1]) });
    },
    function () { // T16 [陷阱] 球體有多少個平面？（0 個！）
      return H.mkQ(2, 'Bir kürenin kaç tane [düz yüzü] vardır?',
        '0 tane', ['1 adet', '2 adet', '4 tane'],
        'Kürenin tüm yüzeyi eğri yüzdür, hiç düz yüzü yoktur; bu nedenle düz yüz sayısı 0\'dır!',
        { mode: 'mc', trap: 'Kürenin 1 eğri yüzünü yanlışlıkla 1 düz yüz sayma' });
    },
    function () { // T17 [陷阱] 疊高塔最底層哪一種不能穩穩承托？
      return H.mkQ(2, 'Çocuklar bloklarla yüksek bir kule yapmak istiyor. Aşağıdaki geometrik cisimlerden hangisi üzerine başka bloklar koymak için en alt kata konulmaya [en uygun olmayan] cisimdir?',
        'Küre', ['Küp (prizma)', 'Dikdörtgen prizma (prizma)', 'Dik duran silindir'],
        'Kürenin düz yüzü yoktur; en alt kata konulursa yuvarlanır ve üstündeki blokları dengede tutamaz!',
        { mode: 'mc', trap: 'Taşıyıcı yüzeyin düz olması gerektiğini hesaba katmama' });
    },
    function () { // T18 [陷阱] 圓柱和圓錐的共同特徵
      return H.mkQ(2, '\'Silindir\' ve \'koni\'nin ortak özelliği nedir?',
        'İkisinin de daire tabanı ve eğri yüzü vardır',
        ['İkisinin de sivri tepesi vardır', 'İkisinin de 2 düz yüzü vardır', 'İkisi de tamamen düz yüzlerden oluşur'],
        'Silindir ve koninin ikisinin de eğri yüzü ve düz daire tabanı vardır (silindirin 2 daire tabanı vardır ve tepesi sivri değildir; koninin 1 daire tabanı ve 1 sivri tepesi vardır).',
        { mode: 'mc', trap: 'Prizma/silindir ile piramit/koninin ortak özelliklerini karıştırma' });
    },
    function () { // T19 [高階] 組合模型中點數「有曲面」的立體（過濾干擾項！）
      var nPrism = H.ri(3, 6), nPyr = H.ri(1, 3), nCyl = H.ri(2, 5), nCone = H.ri(1, 4), nSph = H.ri(1, 3);
      var curved = nCyl + nCone + nSph;
      var tot = nPrism + nPyr + curved;
      var name = H.pick(H.NAMES);
      return H.mkQ(3, name + ' bir kale yapmak için ' + nPrism + ' prizma, ' + nPyr + ' piramit, ' + nCyl + ' silindir, ' + nCone + ' koni ve ' + nSph + ' küre kullandı. Bunların içinde [eğri yüzlü] olan toplam kaç cisim vardır?',
        curved + ' tane', [tot + ' tane', (nCyl + nSph) + ' tane', (nPrism + nPyr) + ' tane'],
        'Eğri yüzü olanlar silindir, koni ve küredir: ' + nCyl + ' + ' + nCone + ' + ' + nSph + ' = ' + curved + ' tane (prizma ve piramitlerin tüm yüzleri düzdür, sayılmaz!).',
        { mode: 'fill', trap: 'İleri düzey sınıflandırma: koniyi unutma veya prizma ile piramitleri yanlışlıkla ekleme' });
    },
    function () { // T20 [高階] 蒙眼摸立體推理（三維特徵配對）
      var riddles = [
        { clue: '1 sivri tepesi, düz bir daire tabanı ve eğri bir yan yüzü var', ans: 'Koni', wr: ['Piramit', 'Silindir', 'Küre'] },
        { clue: 'Sivri tepesi yok, eşit büyüklükte 2 düz daire yüzü var ve yan yatırıldığında yuvarlanıyor', ans: 'Silindir', wr: ['Koni', 'Prizma', 'Küre'] },
        { clue: '1 sivri tepesi var, dokununca her yeri düz yüz, hiç eğri yüzü yok', ans: 'Piramit', wr: ['Koni', 'Prizma', 'Silindir'] }
      ];
      var r = H.pick(riddles);
      return H.mkQ(3, 'Gizemli kutunun içinde bir geometrik cisim var. Emir elini içeri uzatıp dokunduktan sonra şöyle diyor: "' + r.clue + '." Bu geometrik cisim nedir?',
        r.ans, r.wr,
        'İpucuna göre: "' + r.clue + '", bunun kesinlikle şu cisim olduğu çıkarılabilir: ' + r.ans + '!',
        { mode: 'mc', trap: 'İleri düzey çoklu özellik çıkarımı' });
    }
  ];

  // =========================================================================
  // 13. MATH-P1-13-SHAPES2D：平面圖形（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-13-SHAPES2D'] = [
    function () { // T01 [SVG] 辨認三角形
      return H.mkQ(1, 'Aşağıdaki geometrik şekil hangisidir?',
        'Üçgen', ['Dörtgen', 'Beşgen', 'Daire'],
        'Şekil 3 düz kenardan oluşur ve 3 açısı vardır; bu bir üçgendir.',
        { mode: 'mc', svg: H.SVG1.shape2D('tri') });
    },
    function () { // T02 [SVG] 辨認四邊形
      return H.mkQ(1, 'Aşağıdaki geometrik şekil hangisidir?',
        'Dörtgen', ['Üçgen', 'Beşgen', 'Altıgen'],
        'Şekil 4 düz kenardan oluştuğu için bir dörtgendir.',
        { mode: 'mc', svg: H.SVG1.shape2D('quad') });
    },
    function () { // T03 [SVG] 辨認五邊形
      return H.mkQ(1, 'Düz kenarlarının sayısını sayın; aşağıdaki geometrik şekil hangisidir?',
        'Beşgen', ['Dörtgen', 'Altıgen', 'Üçgen'],
        'Sayıldığında 5 düz kenarı vardır, bu yüzden beşgendir.',
        { mode: 'mc', svg: H.SVG1.shape2D('pent') });
    },
    function () { // T04 [SVG] 辨認六邊形
      return H.mkQ(1, 'Düz kenarlarının sayısını sayın; aşağıdaki geometrik şekil hangisidir?',
        'Altıgen', ['Beşgen', 'Dörtgen', 'Üçgen'],
        'Sayıldığında 6 düz kenarı vardır, bu yüzden altıgendir.',
        { mode: 'mc', svg: H.SVG1.shape2D('hex') });
    },
    function () { // T05 [SVG] 辨認圓形
      return H.mkQ(1, 'Aşağıdaki geometrik şekil hangisidir?',
        'Daire', ['Küre', 'Üçgen', 'Dörtgen'],
        'Bu düzlemsel bir dairedir (dikkat: küre geometrik cisimdir, düzlemsel şekle ise daire denir).',
        { mode: 'mc', svg: H.SVG1.shape2D('circle') });
    },
    function () { // T06 多邊形有幾條直邊
      var p = H.pick([['Üçgen', 3], ['Dörtgen', 4], ['Beşgen', 5], ['Altıgen', 6]]);
      var wr = [3, 4, 5, 6].filter(function (n) { return n !== p[1]; }).map(function (n) { return n + ' tane'; });
      return H.mkQ(1, 'Bir ' + p[0] + ' şeklinin kaç tane düz kenarı vardır?',
        p[1] + ' tane', wr,
        p[0] + ' toplam ' + p[1] + ' düz kenardan oluşur.', { mode: 'fill' });
    },
    function () { // T07 由邊數定形狀名稱
      var p = H.pick([['Üçgen', 3], ['Dörtgen', 4], ['Beşgen', 5], ['Altıgen', 6]]);
      var wr = ['Üçgen', 'Dörtgen', 'Beşgen', 'Altıgen'].filter(function (s) { return s !== p[0]; });
      return H.mkQ(1, 'Kapalı bir düzlemsel şekil tam olarak ' + p[1] + ' düz kenardan oluşuyorsa bu nasıl bir şekildir?',
        p[0], wr,
        'toplam ' + p[1] + ' düz kenardan oluşan kapalı şekil: ' + p[0] + '。', { mode: 'mc' });
    },
    function () { // T08 圓形有多少條直邊
      return H.mkQ(1, 'Bir dairenin kaç tane [düz kenarı] vardır?',
        '0 tane', ['1 tane', '2 tane', '4 tane'],
        'Daire yalnızca 1 kapalı eğri çizgiden oluşur, düz kenarı yoktur (0 tane).', { mode: 'fill' });
    },
    function () { // T09 生活物件平面形狀配對
      var items = [
        ['ulaşım kartı yüzeyi', 'Dörtgen', ['Üçgen', 'Daire', 'Beşgen']],
        ['1 TL madeni para yüzeyi', 'Daire', ['Dörtgen', 'Üçgen', 'Altıgen']],
        ['üçgen cetvel yüzeyi', 'Üçgen', ['Dörtgen', 'Daire', 'Beşgen']],
        ['arı peteğinin her bir gözü', 'Altıgen', ['Dörtgen', 'Üçgen', 'Daire']]
      ];
      var it = H.pick(items);
      return H.mkQ(1, '"' + it[0] + '" hangi şekildedir?',
        it[1], it[2],
        it[0] + ' şu şekildedir: ' + it[1] + '。', { mode: 'mc' });
    },
    function () { // T10 飲管圍多邊形
      var n = H.pick([3, 4, 5, 6]);
      var map = { 3: 'Üçgen', 4: 'Dörtgen', 5: 'Beşgen', 6: 'Altıgen' };
      var wr = ['Üçgen', 'Dörtgen', 'Beşgen', 'Altıgen'].filter(function (s) { return s !== map[n]; });
      return H.mkQ(1, 'Toplam ' + n + ' adet düz pipeti uç uca birleştirerek kapalı bir şekil oluşturursak hangi şekil oluşur?',
        map[n], wr,
        n + ' adet düz pipet, ' + n + ' adet düz kenar demektir; bununla oluşturulabilecek şekil: ' + map[n] + '。', { mode: 'mc' });
    },
    function () { // T11 釘板橡筋數頂點（角）
      var p = H.pick([['Üçgen', 3], ['Beşgen', 5], ['Altıgen', 6]]);
      var wr = [3, 4, 5, 6].filter(function (x) { return x !== p[1]; }).map(function (x) { return x + ' tane'; });
      return H.mkQ(1, 'Geometri tahtasında lastikle bir ' + p[0] + ' oluşturulursa, toplam kaç köşesi vardır?',
        p[1] + ' tane', wr,
        p[0] + ' Toplam ' + p[1] + ' kenarı ve ' + p[1] + ' köşesi vardır.', { mode: 'fill' });
    },
    function () { // T12 區分平面圖形與立體圖形
      var ans = H.pick(['Beşgen', 'Altıgen', 'Üçgen', 'Daire']);
      return H.mkQ(1, 'Aşağıdakilerden hangisi bir [düzlemsel şekildir] (geometrik cisim değildir)?',
        ans, ['Küre', 'Silindir', 'Piramit'],
        ans + ' bir düzlemsel şekildir; küre, silindir ve piramit ise geometrik cisimlerdir.', { mode: 'mc' });
    },
    function () { // T13 [SVG][陷阱] 用立體底面印出平面圖形
      var cases = [
        ['Silindir', 'cylinder', 'Daire', ['Üçgen', 'Dörtgen', 'Beşgen']],
        ['Koni', 'cone', 'Daire', ['Üçgen', 'Dörtgen', 'Altıgen']],
        ['Dikdörtgenler prizması (dörtgen prizma)', 'prism', 'Dörtgen', ['Daire', 'Üçgen', 'Beşgen']]
      ];
      var c = H.pick(cases);
      return H.mkQ(2, 'Bir "' + c[0] + '" cisminin düz tabanına mürekkep sürüp beyaz kâğıda basarsak, hangi düzlemsel şekil çıkar?',
        c[2], c[3],
        c[0] + ' cisminin tabanı ' + c[2] + ' olduğu için, basıldığında çıkan şekil şudur: ' + c[2] + '!',
        { mode: 'mc', trap: 'Geometrik cismin adı ile tabanının düzlemsel şeklini karıştırma', svg: H.SVG1.solidFig(c[1]) });
    },
    function () { // T14 [陷阱] 旋轉圖形形狀不變
      return H.mkQ(2, 'Bir kareyi eğik duracak şekilde döndürürsek (sivri köşesi yukarı bakacak biçimde), yine de dörtgen olur mu?',
        'Evet, hâlâ karedir (ve aynı zamanda dörtgendir)',
        ['Hayır, üçgene dönüşmüştür', 'Hayır, beşgene dönüşmüştür', 'Hayır, daireye dönüşmüştür'],
        'Bir şekli döndürmek kenar sayısını ve şeklini değiştirmez; o hâlâ bir kare / dörtgendir!',
        { mode: 'mc', trap: 'Eğik yerleştirilen karenin artık kare / dörtgen olmadığını sanma' });
    },
    function () { // T15 [陷阱] 沒有封閉（有缺口）不算多邊形
      return H.mkQ(2, 'Zeynep 4 tane düz çizgi çizdi, ancak çizgilerden ikisi birleşmedi (arada bir açıklık kaldı). Bu şekil bir dörtgen midir?',
        'Hayır, çünkü şekil kapalı değildir',
        ['Evet, çünkü 4 tane düz çizgisi vardır', 'Evet, çünkü düz kenarları vardır', 'Evet, o bir beşgendir'],
        'Çokgenler düz çizgilerin [uç uca birleşip tamamen kapalı] olmasıyla oluşur; açıklık varsa dörtgen sayılmaz!',
        { mode: 'mc', trap: 'Çokgenin kapalı olması gerektiği koşulunu göz ardı etme' });
    },
    function () { // T16 [陷阱] 含曲線邊不算三角形／多邊形
      return H.mkQ(2, 'Bir pizza diliminin şekli "2 düz çizgi ve 1 eğri çizgi" ile çevrilidir (daire dilimi). Bu bir üçgen midir?',
        'Hayır, çünkü üçgenin tüm kenarları düz çizgi olmalıdır',
        ['Evet, çünkü tam olarak 3 kenarı vardır', 'Evet, o bir dörtgendir', 'Evet, çünkü sivri köşeleri vardır'],
        'Üçgenin 3 kenarı [tamamen düz çizgi olmalıdır]; içinde eğri varsa üçgen değildir!',
        { mode: 'mc', trap: 'Çokgenin tüm kenarlarının düz çizgi olması gerektiğini göz ardı etme' });
    },
    function () { // T17 [陷阱] 兩個正方形拼在一起變什麼形？
      return H.mkQ(2, 'Aynı büyüklükteki 2 kareyi kenarlarından bitişik şekilde yan yana koyarsak, dış çerçevesi hangi şekli oluşturur?',
        'Dikdörtgen (dörtgen)', ['Sekizgen', 'Altıgen', 'Üçgen'],
        'İki kare yan yana getirildiğinde dış çevrede yine yalnızca 4 düz kenar bulunur; bu bir dikdörtgendir (dörtgendir), kesinlikle sekizgen değildir!',
        { mode: 'mc', trap: 'Kenar sayılarını toplayıp yanlışlıkla sekizgen deme' });
    },
    function () { // T18 [陷阱] 香港集合包容概念：正方形與長方形均屬四邊形
      return H.mkQ(2, 'İlkokul matematik sınıflandırmasına göre aşağıdaki ifadelerden hangisi [DOĞRU]dur?',
        'Hem kare hem de dikdörtgen dörtgendir',
        ['Yalnızca dikdörtgen dörtgendir, kare değildir', 'Yalnızca kare dörtgendir, dikdörtgen değildir', 'Kare, dikdörtgen ve dairenin hepsi dörtgendir'],
        '4 düz çizgiyle çevrili tüm kapalı düzlemsel şekiller dörtgendir; bu yüzden hem kare hem de dikdörtgen dörtgendir!',
        { mode: 'mc', trap: 'Kare ve dikdörtgenin ikisinin de dörtgen olduğunu göz ardı etme' });
    },
    function () { // T19 [高階] 長方形紙剪去 1 隻角變成五邊形！
      return H.mkQ(3, 'Dikdörtgen şeklindeki bir el işi kâğıdının başlangıçta 4 köşesi vardır. Düz bir çizgi boyunca [1 küçük köşesini kesip çıkarırsak], geriye kalan büyük kâğıt hangi şekle dönüşür?',
        'Beşgen', ['Üçgen', 'Dörtgen', 'Altıgen'],
        '1 küçük köşeyi kesmek 1 yeni eğik kenar oluşturur; kenar sayısı 4\'ten 5\'e çıkar, bu yüzden beşgen olur!',
        { mode: 'mc', trap: 'İleri düzey uzamsal düşünme: 1 köşe kesilince 3 köşe kalıp üçgen olacağını sanma' });
    },
    function () { // T20 [高階] 數組合隱藏圖形（2 小拼 1 大 ＝ 3 個）
      var isSq = H.ri(0, 1) === 1;
      if (isSq) {
        return H.mkQ(3, 'Aynı büyüklükteki 2 küçük kare yan yana bitişik çizilerek iki bölmeli bir şekil oluşturulmuştur (solda ve sağda 1\'er kare). Şekilde [toplamda] kaç tane dörtgen sayılabilir?',
          '3 tane', ['2 adet', '4 tane', '1 adet'],
          'Soldaki küçük kare 1 tane + sağdaki küçük kare 1 tane + ikisinin birleşiminden oluşan büyük dikdörtgen 1 tane = toplam 3 dörtgen!',
          { mode: 'fill', trap: 'İleri düzey birleşik şekil sayma: Dışarıdaki birleşik büyük dörtgeni saymayı unutma' });
      }
      return H.mkQ(3, 'Büyük bir üçgenin tepe noktasından tabanına düz bir çizgi çekilerek üçgen solda ve sağda 2 küçük üçgene ayrılmıştır. Şekilde [toplamda] kaç tane üçgen sayılabilir?',
        '3 tane', ['2 adet', '4 tane', '1 adet'],
        'Soldaki küçük üçgen 1 tane + sağdaki küçük üçgen 1 tane + büyük üçgenin tamamı 1 tane = toplam 3 üçgen!',
        { mode: 'fill', trap: 'İleri düzey birleşik şekil sayma: Dıştaki büyük üçgeni saymayı unutma' });
    }
  ];

  // =========================================================================
  // 14. MATH-P1-14-LINES：直線與曲線（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-14-LINES'] = [
    function () { // T01 [SVG] 辨認直線
      return H.mkQ(1, 'Aşağıdaki şekilde çizilen çizgi hangi türdendir?',
        'Düz çizgi', ['Eğri çizgi', 'Daire', 'Piramit'],
        'Bu çizgi dümdüzdür ve bükülmez, yani düz çizgidir.',
        { mode: 'mc', svg: H.SVG1.lineFig('straight') });
    },
    function () { // T02 [SVG] 辨認曲線
      return H.mkQ(1, 'Aşağıdaki şekilde çizilen çizgi hangi türdendir?',
        'Eğri çizgi', ['Düz çizgi', 'Kare', 'Üçgen'],
        'Bu çizgi kıvrımlıdır, yani eğri çizgidir.',
        { mode: 'mc', svg: H.SVG1.lineFig('curve') });
    },
    function () { // T03 [SVG] 同時有直線和曲線的圖形
      return H.mkQ(1, 'Aşağıdaki yarım dairenin dış çizgisine bakın; hangi tür çizgilerden oluşmuştur?',
        'Hem düz çizgi hem de eğri çizgi vardır', ['Yalnızca düz çizgi', 'Yalnızca eğri çizgi', 'Hiç çizgi yoktur'],
        'Yarım dairenin alt kısmı düz çizgi, üstteki kavisli kısmı eğri çizgidir; bu yüzden hem düz çizgi hem de eğri çizgi içerir.',
        { mode: 'mc', svg: H.SVG1.lineFig('both') });
    },
    function () { // T04 畫直線的文具
      return H.mkQ(1, 'Deftere dümdüz bir çizgi çizmek için aşağıdaki kırtasiye malzemelerinden hangisi kullanılmalıdır?',
        'Cetvel', ['Yuvarlak madeni para', 'Silgi', 'Kalemtıraş'],
        'Cetvelin düz kenarıyla dümdüz bir çizgi çizilebilir.', { mode: 'mc' });
    },
    function () { // T05 生活物件找直線
      var straightObj = H.pick(['Kitabın düz kenarı', 'Yazı tahtasının düz kenarı', 'Gergin tutulmuş ayakkabı bağcığı', 'Kapı çerçevesinin kenarı']);
      return H.mkQ(1, 'Günlük hayattan aşağıdaki örneklerden hangisi [düz çizgiye] en çok benzer?',
        straightObj, ['Gökyüzündeki gökkuşağı', 'Yuvarlak hulahop çemberi', 'Kıvrımlı muzun dış hattı'],
        straightObj + ' dümdüzdür ve bükülmez; düz çizgiye örnektir.', { mode: 'mc' });
    },
    function () { // T06 生活物件找曲線
      var curveObj = H.pick(['Gökyüzündeki gökkuşağı', 'Yuvarlak hulahop çemberi', 'Dalgalı kurdele', 'Muzun kenarı']);
      return H.mkQ(1, 'Günlük hayattan aşağıdaki örneklerden hangisi [eğri çizgiye] en çok benzer?',
        curveObj, ['Cetvelin kenarı', 'Matematik ders kitabının kenarı', 'Gergin tutulmuş paket lastiği'],
        curveObj + ' kıvrımlıdır ve eğri çizgidir.', { mode: 'mc' });
    },
    function () { // T07 圓形只有曲線
      return H.mkQ(1, '"Daire" şeklinin dış çerçevesi hangi tür çizgiden oluşur?',
        'Yalnızca eğri çizgi', ['Yalnızca düz çizgi', 'Hem düz çizgi hem de eğri çizgi vardır', 'Yalnızca 4 düz çizgi'],
        'Daire, 1 adet pürüzsüz eğri çizgiden oluşur; düz çizgisi yoktur.', { mode: 'mc' });
    },
    function () { // T08 三角形／正方形／長方形只有直線
      var shape = H.pick(['Üçgen', 'Kare', 'Dikdörtgen', 'Beşgen']);
      return H.mkQ(1, '"' + shape + '" şeklinin dış çerçevesi hangi tür çizgilerden oluşur?',
        'Yalnızca düz çizgi', ['Yalnızca eğri çizgi', 'Hem düz çizgi hem de eğri çizgi vardır', 'Düz çizgi yoktur'],
        shape + ' şeklinin tüm kenarları düz çizgidir.', { mode: 'mc' });
    },
    function () { // T09 大楷字母只有直線
      var ch = H.pick(['A', 'E', 'F', 'H', 'L', 'T', 'Z']);
      return H.mkQ(1, 'Standart basılı büyük "' + ch + '" harfi hangi tür çizgilerden oluşur?',
        'Yalnızca düz çizgi', ['Yalnızca eğri çizgi', 'Hem düz çizgi hem de eğri çizgi vardır', 'Yalnızca daire'],
        'Büyük ' + ch + ' harfinin çizgileri tamamen düz çizgidir.', { mode: 'mc' });
    },
    function () { // T10 大楷字母只有曲線
      var ch = H.pick(['C', 'O', 'S']);
      return H.mkQ(1, 'Standart basılı büyük "' + ch + '" harfi hangi tür çizgilerden oluşur?',
        'Yalnızca eğri çizgi', ['Yalnızca düz çizgi', 'Hem düz çizgi hem de eğri çizgi vardır', 'Yalnızca 2 düz çizgi'],
        'Büyük ' + ch + ' harfinin tamamı kıvrımlıdır, yalnızca eğri çizgi vardır.', { mode: 'mc' });
    },
    function () { // T11 阿拉伯數字線條分類
      var isCur = H.ri(0, 1) === 1;
      var num = isCur ? H.pick(['0', '3', '8']) : H.pick(['1', '4', '7']);
      return H.mkQ(1, 'Standart "' + num + '" harfi hangi tür çizgilerden oluşur?',
        isCur ? 'Yalnızca eğri çizgi' : 'Yalnızca düz çizgi',
        [isCur ? 'Yalnızca düz çizgi' : 'Yalnızca eğri çizgi', 'Hem düz çizgi hem de eğri çizgi vardır', 'Hiçbir çizgi yoktur'],
        'Verilen ' + num + (isCur ? ' rakamının tamamı kıvrımlı eğri çizgilerden oluşur.' : ' rakamı tamamen düz çizgilerden oluşur.'), { mode: 'mc' });
    },
    function () { // T12 兩點間直線最短
      var name = H.pick(H.NAMES);
      return H.mkQ(1, name + ' Evden okula yürürken iki yol vardır: A yolu [düz bir çizgi], B yolu ise kıvrımlı [bir eğri çizgidir]. Hangi yol daha kısadır?',
        'A yolu (düz çizgi daha kısadır)', ['B yolu (eğri çizgi daha kısadır)', 'İki yol da aynı uzunluktadır', 'Karşılaştırılamaz'],
        'İki nokta arasındaki en kısa mesafe düz çizgidir!', { mode: 'mc' });
    },
    function () { // T13 [SVG][陷阱] 斜放的線仍是直線！
      return H.mkQ(2, 'Aşağıdaki şekildeki çizgi eğik durmaktadır (ne yatay ne de dikeydir). Bu çizgi hangi türdendir?',
        'Düz çizgi', ['Eğri çizgi', 'Yarı düz yarı eğri çizgi', 'Daire yayı'],
        'Çizginin kendisi dümdüz olduğu ve bükülmediği sürece yatay, dikey veya eğik durması fark etmez; hepsi [düz çizgidir]!',
        { mode: 'mc', trap: 'Eğik duran çizginin düz çizgi sayılmadığını sanma', svg: H.SVG1.lineFig('straight') });
    },
    function () { // T14 [陷阱] 同時有直線和曲線的大楷字母
      var ch = H.pick(['B', 'D', 'P', 'R']);
      return H.mkQ(2, 'Standart basılı büyük "' + ch + '" harfi hangi tür çizgilerden oluşur?',
        'Hem düz çizgi hem de eğri çizgi vardır', ['Yalnızca eğri çizgi', 'Yalnızca düz çizgi', 'Yalnızca 1 düz çizgi'],
        'Büyük ' + ch + ' Sol tarafta dümdüz bir çizgi, sağ tarafta kıvrımlı bir eğri çizgi vardır; yani ikisi de bulunur!',
        { mode: 'mc', trap: 'Düz çizgi kısmını gözden kaçırıp yalnızca eğri çizgi olduğunu sanma' });
    },
    function () { // T15 [陷阱] 折線（Z 字形／閃電形）全部都是直線！
      return H.mkQ(2, 'Elif cetvel kullanarak şimşek gibi "Z" şeklinde kırık bir çizgi çizdi. Bu şekilde eğri çizgi var mıdır?',
        'Yoktur, tamamı düz çizgidir', ['Vardır, çünkü dönüş köşeleri vardır', 'Tamamı eğri çizgidir', '2 eğri çizgi ve 1 düz çizgi vardır'],
        'Sivri dönüş köşeleri olan kırık çizgi birkaç düz çizginin birleşmesiyle oluşur; [kesinlikle eğri çizgi içermez]!',
        { mode: 'mc', trap: 'Dönüşlü kırık çizgiyi yanlışlıkla eğri çizgi sanma' });
    },
    function () { // T16 [陷阱] 繩子放鬆 vs 拉緊的變化
      return H.mkQ(2, 'Masanın üzerinde dalgalı hâlde duran bir yün ip vardır (eğri çizgi). İpin iki ucundan tutup gerginleştirirsek, şimdi nasıl bir çizgiye dönüşür?',
        'Düz çizgi', ['Hâlâ eğri çizgidir', 'Daire', 'Hem düz çizgi hem de eğri çizgi vardır'],
        'Yumuşak ipi gerginleştirip dümdüz hâle getirdiğimizde eğri çizgiden düz çizgiye dönüşür!',
        { mode: 'mc', trap: 'Nesne gerildiğinde çizgi özelliğinin değiştiğine dikkat etmeme' });
    },
    function () { // T17 [SVG][陷阱] 數半圓有幾條直線和幾條曲線
      return H.mkQ(2, 'Aşağıdaki yarım daireye bakın; dış çevresinde toplam kaç tane düz çizgi ve kaç tane eğri çizgi vardır?',
        '1 düz çizgi ve 1 eğri çizgi', ['0 düz çizgi ve 1 eğri çizgi', '2 düz çizgi ve 1 eğri çizgi', '1 düz çizgi ve 2 eğri çizgi'],
        'Yarım dairenin alt kenarı 1 düz çizgi, üstteki yay kısmı ise 1 eğri çizgidir!',
        { mode: 'mc', trap: 'Yarım dairenin altındaki 1 düz çizgiyi saymayı unutmak', svg: H.SVG1.lineFig('both') });
    },
    function () { // T18 [陷阱] 操場跑道形（兩直道＋兩彎道）
      return H.mkQ(2, 'Okulun spor sahasındaki koşu pistinin iki uzun düz kenarı ve iki ucunda kavisli dönüşleri vardır. Koşu pistinin dış çerçevesi hangi çizgilerden oluşur?',
        '2 düz çizgi ve 2 eğri çizgi', ['Sadece 1 eğri çizgi', '4 düz çizgi', '1 düz çizgi ve 1 eğri çizgi'],
        'Pistin iki yanındaki uzun kenarlar 2 düz çizgi, iki ucundaki dönüşler ise 2 eğri çizgidir; toplamda hem düz hem eğri çizgilerden oluşur!',
        { mode: 'mc', trap: 'Pistin tamamını yalnızca eğri çizgiden oluşan bir daire sanmak' });
    },
    function () { // T19 [高階] 漢字筆畫純直線辨別
      var straightChar = H.pick(['Onluk', '工', '王', '土']);
      return H.mkQ(3, 'Aşağıdaki Çince karakterlerin basılı biçimlerinden hangisi «tamamen sadece düz çizgilerden» oluşur ve hiç eğri çizgisi yoktur?',
        '"' + straightChar + '"', ['«九»', '«心»', '«乙»'],
        '"' + straightChar + ' » yalnızca dümdüz yatay ve dikey çizgilerden oluşur; oysa «九, 心, 乙» karakterlerinin hepsinde kıvrımlı eğri çizgiler vardır!',
        { mode: 'mc', trap: 'İleri düzey şekil ve yazı geometrisi gözlemi' });
    },
    function () { // T20 [高階] 拱門外框（長方形上方接半圓，不計內部重疊邊！）
      return H.mkQ(3, 'Bir pencerenin «dış çerçevesi», «altta 1 dikdörtgen» ve «üstte 1 yarım daire» birleşim yeri çizgisiz olarak birleştirilip kemer biçiminde yapılmıştır. Bu kemerin «dış çerçevesinde» toplam kaç düz çizgi ve kaç eğri çizgi vardır?',
        '3 düz çizgi ve 1 eğri çizgi', ['4 düz çizgi ve 1 eğri çizgi', '2 düz çizgi ve 2 eğri çizgi', '3 düz çizgi ve 2 eğri çizgi'],
        'Kemerin dış çerçevesinde yalnızca sol, sağ ve alt olmak üzere 3 düz çizgi (dikdörtgenin üst kenarı içeride kaldığı için dış çerçeveye dâhil değildir) ve üstte 1 yarım daire eğrisi vardır!',
        { mode: 'mc', trap: 'İleri düzey birleşik şekil çerçevesi: İçerideki gizli kenarı da sayıp 4 düz çizgi sanmak' });
    }
  ];

  // =========================================================================
  // 15. MATH-P1-15-POSITION：基本方向與相對位置（20 種題型）
  // =========================================================================
  var ROW_SETS = [
    ['elma', 'Muz', 'portakal', 'Armut', 'Üzüm'],
    ['Kedi', 'Köpek', 'Tavşan', 'Ayıcık', 'Ördek'],
    ['Kurşun kalem', 'Silgi', 'Cetvel', 'Makas', 'okul çantası'],
    ['Otobüs', 'Taksi', 'Tramvay', 'Minibüs', 'Bisiklet']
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
      return H.mkQ(1, 'Aşağıdaki görsele bakınız, «en solda» hangisi yer almaktadır?',
        items[0], [items[4], items[1], items[2]],
        '«← Sol» okuna en yakın kutuda yer alan: « ' + items[0] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T02 [SVG] 最右邊是哪一個
      var items = pickRow();
      return H.mkQ(1, 'Aşağıdaki görsele bakınız, «en sağda» hangisi yer almaktadır?',
        items[4], [items[0], items[3], items[2]],
        '«Sağ →» okuna en yakın kutuda yer alan: « ' + items[4] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T03 [SVG] 某物品的左邊是哪一個
      var items = pickRow(), k = H.ri(1, 4);
      var wr = otherItems(items, k - 1);
      return H.mkQ(1, 'Aşağıdaki görsele bakınız, « ' + items[k] + ' » nesnesinin hemen «solunda» hangisi vardır?',
        items[k - 1], wr,
        '"' + items[k] + ' » nesnesinden bir kutu sola gidince karşımıza çıkan: « ' + items[k - 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T04 [SVG] 某物品的右邊是哪一個
      var items = pickRow(), k = H.ri(0, 3);
      var wr = otherItems(items, k + 1);
      return H.mkQ(1, 'Aşağıdaki görsele bakınız, « ' + items[k] + ' » nesnesinin hemen «sağında» hangisi vardır?',
        items[k + 1], wr,
        '"' + items[k] + ' » nesnesinden bir kutu sağa gidince karşımıza çıkan: « ' + items[k + 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T05 [SVG] 在 A 和 B 之間的是哪一個
      var items = pickRow(), k = H.ri(1, 3);
      var wr = otherItems(items, k);
      return H.mkQ(1, 'Aşağıdaki görsele bakınız, « ' + items[k - 1] + '" ile "' + items[k + 1] + ' » «arasında» hangisi yer almaktadır?',
        items[k], wr,
        '« ' + items[k - 1] + '" ile "' + items[k + 1] + ' » arasında yer alan: « ' + items[k] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T06 [SVG] 正中間的是哪一個
      var items = pickRow();
      return H.mkQ(1, 'Aşağıdaki görsele bakınız, 5 nesnenin «tam ortasında» hangisi yer almaktadır?',
        items[2], [items[1], items[3], items[0]],
        '5 nesnenin tam ortası 3. sıradır, yani: « ' + items[2] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T07 [SVG] 由左數起第 N 個
      var items = pickRow(), n = H.ri(2, 4);
      var wr = otherItems(items, n - 1);
      return H.mkQ(1, 'Aşağıdaki görsele bakınız, «soldan» sayıldığında ' + n + ' . sıradaki hangisidir?',
        items[n - 1], wr,
        'Soldan sağa doğru sırayla ' + n + ' . kutuya kadar saydığımızda karşımıza çıkan: « ' + items[n - 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T08 [SVG] 由右數起第 N 個
      var items = pickRow(), n = H.ri(2, 4);
      var idx = 5 - n;
      var wr = otherItems(items, idx);
      return H.mkQ(1, 'Aşağıdaki görsele bakınız, «sağdan» sayıldığında ' + n + ' . sıradaki hangisidir?',
        items[idx], wr,
        'Sağ taraftan başlayıp sola doğru ' + n + ' . kutuya kadar saydığımızda karşımıza çıkan: « ' + items[idx] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T09 上、中、下三層書架位置
      var books = H.pick([['Hikâye kitabı', 'Matematik kitabı', 'Resimli kitap'], ['Oyuncak bebek', 'Yapı blokları', 'futbol topu']]);
      var askTop = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Oyuncak rafında üç kat var: « ' + books[0] + ' », « ' + books[1] + ' » nesnesinin üstünde, « ' + books[2] + ' », « ' + books[1] + ' » nesnesinin altındadır. « ' + (askTop ? 'En üstte' : 'En altta') + ' » olan hangisidir?',
        askTop ? books[0] : books[2],
        [books[1], askTop ? books[2] : books[0], 'Aynı yükseklikte'],
        'Yukarıdan aşağıya doğru sıra: ' + books[0] + ', ' + books[1] + ', ' + books[2] + '。', { mode: 'mc' });
    },
    function () { // T10 前後排隊順序
      var ps = [H.NAMES[0], H.NAMES[1], H.NAMES[2]];
      var askFront = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Bilet almak için sıraya girildiğinde, ' + ps[0] + ', ' + ps[1] + ' adlı kişinin önünde, ' + ps[2] + ', ' + ps[1] + ' adlı kişinin arkasındadır. Kim « ' + (askFront ? 'En önde' : 'En arkada') + '】?',
        askFront ? ps[0] : ps[2], [ps[1], askFront ? ps[2] : ps[0], 'Belirlenemez'],
        'Önden arkaya doğru sıra: ' + ps[0] + ' → ' + ps[1] + ' → ' + ps[2] + '。', { mode: 'mc' });
    },
    function () { // T11 [SVG] 某物品的左邊共有多少個
      var items = pickRow(), k = H.ri(1, 4);
      var wr = [0, 1, 2, 3, 4].filter(function (x) { return x !== k; }).slice(0, 3).map(function (x) { return x + ' tane'; });
      return H.mkQ(1, 'Aşağıdaki görsele bakınız, « ' + items[k] + ' » nesnesinin «solunda» toplam kaç nesne vardır?',
        k + ' tane', wr,
        '« ' + items[k] + ' » nesnesinin solundaki tüm kutuları (kendisi hariç) sayalım; toplam ' + k + ' tane vardır.',
        { mode: 'fill', svg: H.SVG1.posRow(items) });
    },
    function () { // T12 [SVG] 某物品的右邊共有多少個
      var items = pickRow(), k = H.ri(0, 3), ans = 4 - k;
      var wr = [0, 1, 2, 3, 4].filter(function (x) { return x !== ans; }).slice(0, 3).map(function (x) { return x + ' tane'; });
      return H.mkQ(1, 'Aşağıdaki görsele bakınız, « ' + items[k] + ' » nesnesinin «sağında» toplam kaç nesne vardır?',
        ans + ' tane', wr,
        '« ' + items[k] + ' » nesnesinin sağındaki tüm kutuları (kendisi hariç) sayalım; toplam ' + ans + ' tane vardır.',
        { mode: 'fill', svg: H.SVG1.posRow(items) });
    },
    function () { // T13 [SVG][陷阱] 「由右數起」方向混淆陷阱
      var items = pickRow(), n = H.pick([2, 4]);
      var rightIdx = 5 - n, leftTrap = n - 1;
      var rest = items.filter(function (_, i) { return i !== rightIdx && i !== leftTrap; });
      return H.mkQ(2, 'Yöne dikkat ediniz: Aşağıdaki görsele bakınız, «sağdan» sayıldığında ' + n + ' . sıradaki hangisidir?',
        items[rightIdx], [items[leftTrap], rest[0], rest[1]],
        'En sağdaki « ' + items[4] + ' » nesnesini 1. sayıp sola doğru saymalıyız; ' + n + ' . sıradaki nesne: « ' + items[rightIdx] + ' » (soldan sayıp yanlışlıkla « ' + items[leftTrap] + '"!)。',
        { mode: 'mc', trap: '«Sağdan sayınız» ifadesini gözden kaçırıp alışkanlıkla soldan saymak', svg: H.SVG1.posRow(items) });
    },
    function () { // T14 [SVG][陷阱] 逆向問句：「A 在誰的左邊？」
      var items = pickRow(), k = H.ri(1, 3);
      var ansIdx = k + 1, trapIdx = k - 1;
      var rest = items.filter(function (_, i) { return i !== ansIdx && i !== trapIdx && i !== k; });
      return H.mkQ(2, 'Soruyu dikkatle okuyunuz! Aşağıdaki görsele bakınız, « ' + items[k] + ' » nesnesi hangi nesnenin hemen «solundadır»?',
        items[ansIdx], [items[trapIdx], items[k], rest[0]],
        '"' + items[k] + ' », « ' + items[ansIdx] + ' » nesnesinin solundadır (dikkat: « ' + items[k] + ' » nesnesinin solunda ne olduğu sorulmuyor!).',
        { mode: 'mc', trap: 'Ters cümle yapısı: «A hangisinin solundadır?» sorusunu «A\'nın solunda ne var?» sanmak', svg: H.SVG1.posRow(items) });
    },
    function () { // T15 [SVG][陷阱] 逆向問句：「A 在誰的右邊？」
      var items = pickRow(), k = H.ri(1, 3);
      var ansIdx = k - 1, trapIdx = k + 1;
      var rest = items.filter(function (_, i) { return i !== ansIdx && i !== trapIdx && i !== k; });
      return H.mkQ(2, 'Soruyu dikkatle okuyunuz! Aşağıdaki görsele bakınız, « ' + items[k] + ' » nesnesi hangi nesnenin hemen «sağındadır»?',
        items[ansIdx], [items[trapIdx], items[k], rest[0]],
        '"' + items[k] + ' », « ' + items[ansIdx] + ' » nesnesinin sağındadır (dikkat: « ' + items[k] + ' » nesnesinin sağında ne olduğu sorulmuyor!).',
        { mode: 'mc', trap: 'Ters cümle yapısı: «A hangisinin sağındadır?» sorusunu «A\'nın sağında ne var?» sanmak', svg: H.SVG1.posRow(items) });
    },
    function () { // T16 [陷阱] 排隊總人數（前面 a 人、後面 b 人 → 記得加上自己！）
      var name = H.pick(H.NAMES), a = H.ri(3, 7), b = H.ri(3, 7), tot = a + b + 1;
      return H.mkQ(2, 'Öğrenciler okul servisine binmek için sıraya girmiştir; ' + name + ' adlı öğrencinin önünde ' + a + ' kişi, arkasında ' + b + ' kişi vardır. Bu sırada «toplam» kaç kişi vardır?',
        tot + ' kişi', [(a + b) + ' kişi', (tot + 1) + ' kişi', (a + b - 1) + ' kişi'],
        'Öndeki ' + a + ' kişi + ' + name + ' kendisi 1 kişi + arkadaki ' + b + ' kişi = ' + tot + ' kişi (kendisini saymayı sakın unutmayın!).',
        { mode: 'fill', trap: 'Sıradaki toplam kişi sayısını hesaplarken kişinin kendisini saymayı unutmak' });
    },
    function () { // T17 [陷阱] 排第 N 個 → 前面有 N－1 人！
      var name = H.pick(H.NAMES), n = H.ri(4, 9), ans = n - 1;
      return H.mkQ(2, 'Öğrenciler ödül almak için sıraya girmiştir; baştan sayıldığında ' + name + ' adlı öğrenci ' + n + ' tane vardır. ' + name + ' adlı öğrencinin «önünde» kaç öğrenci vardır?',
        ans + ' kişi', [n + ' kişi', (n + 1) + ' kişi', (ans - 1) + ' kişi'],
        'adlı öğrenci ' + n + ' . sırada olması, kendisiyle birlikte ' + n + ' kişi olduğu anlamına gelir; bu yüzden önünde ' + n + ' − 1 = ' + ans + ' öğrenci vardır!',
        { mode: 'fill', trap: '«Kaçıncı sırada» ile «önünde kaç kişi var» ifadelerini karıştırmak' });
    },
    function () { // T18 [陷阱] 樓層上下移動（由 1 樓或 2 樓往上走 k 層）
      var startF = H.ri(2, 4), up = H.ri(2, 4), endF = startF + up;
      var name = H.pick(H.NAMES);
      return H.mkQ(2, name + ' Başlangıçta ' + startF + ' . kattayken asansörle ' + up + ' kat yukarı çıkılırsa şimdi kaçıncı kata ulaşılır?',
        endF + ' . kat', [(endF - 1) + ' . kat', (endF + 1) + ' . kat', Math.abs(startF - up) + ' . kat'],
        'toplam ' + startF + ' . kattan yukarı ' + up + ' kat çıkılırsa: ' + startF + ' + ' + up + ' = ' + endF + ' . kat.',
        { mode: 'fill', trap: 'Kat toplama/çıkarma işleminde hata yapmak veya kat sayısını eksik saymak' });
    },
    function () { // T19 [高階] 排隊兩端重複計算（由左第 a、由右第 b → a ＋ b － 1！）
      var name = H.pick(H.NAMES), a = H.ri(4, 7), b = H.ri(3, 6), tot = a + b - 1;
      return H.mkQ(3, 'Bir sıra çocuk toplu fotoğraf çektiriyor; soldan sayıldığında ' + name + ' adlı öğrenci ' + a + ' . sırada, sağdan sayıldığında ' + name + ' adlı öğrenci ' + b + ' . sıradadır. Bu sırada «toplam» kaç çocuk vardır?',
        tot + ' kişi', [(a + b) + ' kişi', (a + b + 1) + ' kişi', (tot - 1) + ' kişi'],
        name + ' hem soldan hem sağdan iki kez sayıldığı için fazladan sayılan 1 kişi çıkarılmalıdır: ' + a + ' + ' + b + ' − 1 = ' + tot + ' kişi!',
        { mode: 'fill', trap: 'İleri düzey sıra problemi: Ortadaki kişiyi iki kez sayıp 1 çıkarmayı unutmak' });
    },
    function () { // T20 [高階] 面對面左右相反！
      var hand = H.ri(0, 1) === 1 ? 'Sağ el' : 'Sol el';
      var opp = hand === 'Sağ el' ? 'Sol taraf' : 'Sağ taraf';
      var same = hand === 'Sağ el' ? 'Sağ taraf' : 'Sol taraf';
      return H.mkQ(3, 'Deniz Öğretmen tüm sınıfa «dönük» durarak sabah sporu yapıyor. Öğretmen kendi « ' + hand + ' »ini kaldırdığında, oturan öğrencilerin bakış açısından öğretmenin kaldırdığı el öğrencilerin hangi tarafındadır?',
        opp, [same, 'Ön taraf', 'Arka taraf'],
        'İki kişi «karşılıklı» durduğunda sağ ve sol yönler tamamen ters olur: Öğretmenin « ' + hand + ' » tarafı, öğrencinin şu tarafında olur: ' + opp + '!',
        { mode: 'mc', trap: 'İleri düzey uzamsal görelilik: Karşılıklı dururken sağ ve solun ters olduğunu unutmak' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
