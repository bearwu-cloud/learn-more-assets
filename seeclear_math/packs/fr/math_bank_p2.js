(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['fr']=r.LM_MATH_BANKS_BY_LANG['fr']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 2 Math Bank (17 Topics x 20 Templates = 340 Parameterized HK Exam Templates) */

/* ============================================================================
   LearnMore HK Primary Math Question Bank — Shared Engine & Vector SVG Kit
   嚴格遵守香港小學數學科擬題規範（香港繁體中文地道術語、60/30/10 比例、
   港式審題陷阱、約至最簡、完整教師詳解與無劇透考卷附圖）
   ============================================================================ */
(function (root) {
  'use strict';

  var NAMES = ['Léo', 'Emma', 'Lucas', 'Chloé', 'Gabriel', 'Jade', 'Raphaël', 'Manon', 'Nathan', 'Léa', 'Hugo', 'Camille', 'Louis', 'Inès', 'Théo', 'Zoé'];
  var ADULTS = ['M. Martin', 'Mme Bernard', 'M. Petit', 'Maman', 'Papa', 'Mme Laurent', 'Tante Claire', 'M. Girard', 'Oncle Luc', 'M. Durand'];
  var SHOPS = ['papeterie', 'supermarché', 'magasin de sport', 'librairie', 'magasin de jouets', 'grand magasin', 'magasin d\'électronique', 'boulangerie', 'magasin de fruits', 'magasin de vêtements'];
  var PLACES = ['école', 'bibliothèque', 'gymnase', 'parc', 'station de métro', 'centre communautaire', 'piscine', 'centre commercial', 'parc cycliste', 'embarcadère'];
  var ITEMS_STATIONERY = ['stylo à bille', 'cahier d\'exercices', 'surligneur', 'règle', 'trousse', 'feutre', 'classeur', 'gomme'];
  var ITEMS_SNACK = ['biscuit', 'chocolat', 'jus de fruit', 'lait', 'tartelette aux œufs', 'pain', 'pomme', 'orange', 'bâtonnet glacé', 'sandwich'];
  var ITEMS_SPORT = ['baskets', 'cartable', 'ballon de foot', 'raquette de badminton', 'maillot de sport', 'gourde', 'casque de vélo', 'lunettes de natation'];
  var CLUBS = ['chorale', 'équipe de basket', 'cours de programmation', 'club d\'olympiades de maths', 'cours de dessin', 'équipe d\'athlétisme', 'équipe de natation', 'club d\'échecs'];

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
      return r ? (w + ' et ' + r + '/' + d) : String(w);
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
    return Number.isInteger(v) ? (v + ' €') : (v.toFixed(1).replace(/\.0$/, '') + ' €');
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
    var DIRS8 = ['nord', 'nord-est', 'est', 'sud-est', 'sud', 'sud-ouest', 'ouest', 'nord-ouest'];
    var SOLIDS8 = ['pyramide à base triangulaire', 'pyramide à base quadrangulaire', 'pyramide à base pentagonale', 'pyramide à base hexagonale', 'prisme à base triangulaire', 'prisme à base quadrangulaire', 'prisme à base pentagonale', 'prisme à base hexagonale'];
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
          cand = 'D\'abord direction ' + DIRS8[(i1 + guard) % 8] + ', puis direction ' + DIRS8[(i2 + guard + 1) % 8];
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
        '<text x="74" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">Avant immersion</text>' +
        '<text x="74" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E293B">Longueur ' + L + ' cm × largeur ' + W + ' cm</text>' +
        '<text x="127" y="' + (y1 + 4) + '" font-size="10.5" font-weight="800" fill="#0369A1">' + h1 + ' cm</text>' +
        // 箭咀
        '<path d="M160 62 L182 62 M176 56 L183 62 L176 68" stroke="#64748B" stroke-width="2" fill="none"/>' +
        // 右箱：放入後
        '<rect x="196" y="24" width="96" height="74" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>' +
        '<rect x="197" y="' + y2 + '" width="94" height="' + (97 - y2) + '" fill="#7DD3FC" opacity="0.85"/>' +
        '<line x1="196" y1="' + y2 + '" x2="292" y2="' + y2 + '" stroke="#0284C7" stroke-width="1.8"/>' +
        '<ellipse cx="244" cy="84" rx="18" ry="10" fill="#64748B" stroke="#1E293B" stroke-width="1.4"/>' +
        '<text x="244" y="87" text-anchor="middle" font-size="9" font-weight="800" fill="#FFF">' + (labelObj || 'Objet') + '</text>' +
        '<text x="244" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">Après immersion (complètement immergé)</text>' +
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
            '<text x="105" y="53" text-anchor="middle" font-size="12" font-weight="800" fill="#DC2626">Diamètre ' + val + ' ' + u + '</text>'
          : '<line x1="105" y1="60" x2="151" y2="60" stroke="#0284C7" stroke-width="2"/>' +
            '<text x="128" y="53" text-anchor="middle" font-size="12" font-weight="800" fill="#0284C7">' + val + ' ' + u + '</text>') +
        '<text x="97" y="72" font-size="11" font-weight="800" fill="#1E293B">O</text>' +
      '</svg>';
    },

    // 3. 半圓 / 四分一圓 / 跑道
    semiOrTrack: function (kind, rOrD, straightLen, unit) {
      var u = unit || 'cm';
      if (kind === 'semi_d' || kind === 'semi_r') {
        var lbl = kind === 'semi_d' ? ('Diamètre ' + rOrD + ' ' + u) : ('Rayon ' + rOrD + ' ' + u);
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
        '<text x="140" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Ligne droite ' + straightLen + ' ' + u + '</text>' +
        '<text x="140" y="60" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">Largeur (diamètre) ' + rOrD + ' ' + u + '</text>' +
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
          '<text x="64" y="28" font-size="10.5" font-weight="800" fill="#DC2626">Rayon du grand cercle ' + big + u + '</text>' +
        '</svg>';
      }
      return '<svg viewBox="0 0 180 120" width="168" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="44" y="14" width="84" height="84" fill="#CBD5E1" stroke="#1E293B" stroke-width="2"/>' +
        '<circle cx="86" cy="56" r="42" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.8"/>' +
        '<text x="86" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Côté du carré ' + big + ' ' + u + '</text>' +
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
        '<text x="' + (x0 - 4) + '" y="14" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">Distance (' + (dUnit || 'km') + ')</text>' +
        '<text x="' + (x0 + w / 2) + '" y="126" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">Temps (' + (tUnit || 'heures') + ')</text>' +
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
          '<text x="' + (cx - 34) + '" y="' + (cy + 30) + '" font-size="12" font-weight="900" fill="#DC2626">Angle rentrant a</text>' +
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Ventes') + '</text>' +
      '</svg>';
    },

    // 10. 圓柱展開圖 / 立體截面
    cylinderNet: function (d, h) {
      return '<svg viewBox="0 0 260 118" width="245" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="52" y="34" width="144" height="50" fill="#E0F2FE" stroke="#1E293B" stroke-width="1.8"/>' +
        '<circle cx="124" cy="18" r="15" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.6"/>' +
        '<circle cx="124" cy="100" r="15" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.6"/>' +
        '<line x1="109" y1="18" x2="139" y2="18" stroke="#DC2626" stroke-width="1.5"/>' +
        '<text x="148" y="21" font-size="10.5" font-weight="800" fill="#DC2626">Diamètre ' + d + ' cm</text>' +
        '<text x="204" y="63" font-size="10.5" font-weight="800" fill="#0F172A">Hauteur ' + h + ' cm</text>' +
        '<text x="124" y="63" text-anchor="middle" font-size="11" font-weight="800" fill="#0369A1">Face latérale (rectangle)</text>' +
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
  root.LM_MATH_BANKS_BY_LANG = root.LM_MATH_BANKS_BY_LANG || {}; root.LM_MATH_BANKS_BY_LANG['fr'] = root.LM_MATH_BANKS_BY_LANG['fr'] || {};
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
        '<text x="' + cx + '" y="' + (cy + 14) + '" text-anchor="middle" font-size="9" font-weight="800" fill="#475569">g (max 1kg)</text>' +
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
        '<line x1="248" y1="50" x2="248" y2="22" stroke="#DC2626" stroke-width="2.2"/><polygon points="248,16 243,26 253,26" fill="#DC2626"/><text x="248" y="13" text-anchor="middle" font-size="10.5" font-weight="900" fill="#DC2626">Nord</text>' +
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
        '<text x="144" y="119" text-anchor="middle" font-size="10" font-weight="800" fill="#334155">Chaque ● représente 1 ' + (legendTxt || 'personne') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['fr'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 01. MATH-P2-01-NUM3D：三位數的認識（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-01-NUM3D'] = [
    function () { // T01 看三柱算柱寫三位數（附 SVG）
      var d = [H.ri(1, 7), H.ri(0, 6), H.ri(1, 7)];
      var num = d[0] * 100 + d[1] * 10 + d[2];
      return H.mkQ(1, 'Observe les perles sur le boulier ci-contre et écris le nombre à trois chiffres qu\'il représente :',
        String(num), [String(d[2] * 100 + d[1] * 10 + d[0]), String(num + 10), String(num - 1)],
        'Centaines ' + d[0] + ' perle(s), dizaines ' + d[1] + ' perle(s), unités ' + d[2] + ' perle(s), ce qui donne ' + num + '。',
        { mode: 'fill', svg: H.SVG2.abacus(d, ['cent', 'Dizaines', 'Unités']) });
    },
    function () { // T02 讀出中間有 0 的三位數
      var pack = H.pick([
        ['305', 'trois cent cinq', 'trois cinquante', 'trois cent cinquante', 'trente-cinq'],
        ['608', 'six cent huit', 'six quatre-vingts', 'six cent quatre-vingts', 'soixante-huit'],
        ['409', 'quatre cent neuf', 'quatre quatre-vingt-dix', 'quatre cent quatre-vingt-dix', 'quarante-neuf'],
        ['702', 'sept cent deux', 'sept vingt', 'sept cent vingt', 'soixante-douze']
      ]);
      return H.mkQ(1, 'Écris le nombre à trois chiffres « ' + pack[0] + ' » en toutes lettres (en français) :',
        pack[1], [pack[2], pack[3], pack[4]],
        'Le chiffre des dizaines étant 0, il se lit « zéro », d\'où « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['cinq cent sept', '507', '570', '57', '5007'],
        ['huit cent quarante', '840', '804', '84', '480'],
        ['neuf cent douze', '912', '921', '902', '9102']
      ]);
      return H.mkQ(1, 'Écris « ' + pack[0] + ' » en chiffres arabes :',
        pack[1], [pack[2], pack[3], pack[4]],
        'Aligne les centaines, les dizaines et les unités, et mets un 0 s\'il n\'y en a pas : ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T04 指出百位數字
      var a = H.ri(2, 9), b = (a % 9) + 1, c = ((a + 2) % 9) + 1;
      var num = a * 100 + b * 10 + c;
      return H.mkQ(1, 'Parmi les quatre nombres « ' + num + ' », quelle est la valeur représentée par le chiffre « ' + a + ' » correspond à quel rang ?',
        'Centaines', ['Dizaines', 'Unités', 'Milliers'],
        'En partant de la droite, le 3e chiffre est celui des centaines, ' + a + ' représente ' + (a * 100) + '。', { mode: 'fill' });
    },
    function () { // T05 指出指定數字所代表的數值
      var a = H.ri(2, 8), b = (a % 8) + 1, c = ((a + 3) % 8) + 1;
      var num = a * 100 + b * 10 + c;
      return H.mkQ(1, 'Parmi les quatre nombres « ' + num + ' », quelle est la valeur représentée par le chiffre « ' + b + ' » représente quelle valeur ?',
        String(b * 10), [String(b), String(b * 100), String(a * 100)],
        b + ' est aux dizaines et représente ' + b + ' dizaine(s), soit ' + (b * 10) + '。', { mode: 'fill' });
    },
    function () { // T06 展開式合成三位數
      var h = H.ri(2, 9), t = H.ri(1, 8), u = H.ri(1, 9), ans = h * 100 + t * 10 + u;
      return H.mkQ(1, 'est formé de ' + h + ' centaine(s), ' + t + ' dizaine(s) et ' + u + ' unité(s) forment quel nombre ?',
        String(ans), [String(t * 100 + h * 10 + u), String(h * 100 + u * 10 + t), String(h + t + u)],
        (h * 100) + ' + ' + (t * 10) + ' + ' + u + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 三位數比較大小
      var h = H.ri(3, 8), a = h * 100 + 49, b = h * 100 + 51;
      return H.mkQ(1, 'Compare « ' + a + ' » et « ' + b + ' » : quel nombre est le plus grand ?',
        String(b), [String(a), 'Ils sont égaux', 'Impossible de comparer'],
        'Le chiffre des centaines est identique : ' + h + ', on compare les dizaines : 5 > 4, donc ' + b + ' est plus grand.', { mode: 'mc' });
    },
    function () { // T08 每 50 一數（順數規律）
      var start = H.pick([200, 350, 450, 600]);
      return H.mkQ(1, 'Complète la suite logique : ' + start + ', ' + (start + 50) + ', ' + (start + 100) + ', □ ; quel nombre doit remplacer □ ?',
        String(start + 150), [String(start + 110), String(start + 200), String(start + 120)],
        'On ajoute 50 à chaque fois : ' + (start + 100) + ' + 50 = ' + (start + 150) + '。', { mode: 'fill' });
    },
    function () { // T09 每 100 一數（倒數規律）
      var start = H.pick([840, 760, 920, 680]);
      return H.mkQ(1, 'Compte à rebours selon la règle : ' + start + ', ' + (start - 100) + ', ' + (start - 200) + ', □ ; quel nombre doit remplacer □ ?',
        String(start - 300), [String(start - 210), String(start - 400), String(start - 250)],
        'On soustrait 100 à chaque fois (1 centaine de moins) : ' + (start - 300) + '。', { mode: 'fill' });
    },
    function () { // T10 10 個一百等於 1000
      return H.mkQ(1, 'Combien font 10 paquets de « 100 » réunis ?',
        '1 000', ['100', '110', '10 000'],
        '10 centaines font exactement mille (1 000).', { mode: 'fill' });
    },
    function () { // T11 辨認三位單數與雙數
      var even = H.ri(120, 480) * 2;
      return H.mkQ(1, 'Lequel de ces nombres à trois chiffres est un « nombre pair » ?',
        String(even), [String(even + 1), String(even + 3), String(even - 1)],
        'Regarde le chiffre des unités : les nombres se terminant par 0, 2, 4, 6 ou 8 sont pairs. Seul ' + even + ' convient.', { mode: 'mc' });
    },
    function () { // T12 最大三位數與最小三位數
      return H.mkQ(1, 'Quels sont respectivement « le plus grand nombre à trois chiffres » et « le plus petit nombre à trois chiffres » ?',
        '999 et 100', ['999 et 101', '998 et 100', '1000 et 100'],
        'Le plus petit nombre à trois chiffres est 100, et le plus grand est 999.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 數字卡含 0 組最小三位數（0 不能放百位！）
      return H.mkQ(2, 'En utilisant une seule fois chaque carte-chiffre « 0, 4, 7 », forme 【le plus petit nombre à trois chiffres】. Quelle est la réponse ? (Attention : on ne peut pas mettre 0 aux centaines !)',
        '407', ['047', '470', '704'],
        'Les centaines ne peuvent pas être 0 : il faut y placer le plus petit chiffre non nul (4), puis 0 aux dizaines, ce qui donne 407 !',
        { mode: 'fill', trap: 'Ne pas mettre 0 aux centaines pour le plus petit nombre à 3 chiffres' });
    },
    function () { // T14 [陷阱] 數字卡組最大三位單數／雙數
      return H.mkQ(2, 'En utilisant une seule fois chaque carte-chiffre « 2, 5, 8 », forme 【le plus grand nombre impair à trois chiffres】. Quelle est la réponse ?',
        '825', ['852', '582', '285'],
        'Pour un nombre impair, il faut mettre le chiffre impair 5 aux unités ; on range ensuite 8 et 2 du plus grand au plus petit, soit 825 (852 est pair et ne convient pas !).',
        { mode: 'fill', trap: 'Pour le plus grand nombre impair, verrouiller les unités sur un chiffre impair' });
    },
    function () { // T15 [陷阱] 跨百位倒數／順數（如 402 倒數 4 個數 ＝ 398！）
      var h = H.ri(3, 8), start = h * 100 + 2, ans = start - 4;
      return H.mkQ(2, 'En partant de « ' + start + ' », si l\'on compte à rebours de 1 en 1 pendant 4 pas, à quel nombre arrive-t-on ?',
        String(ans), [String(h * 100 - 2 + 10), String(start + 4), String((h - 1) * 100 + 89)],
        start + ' → ' + (start - 1) + ' → ' + (h * 100) + ' → ' + (h * 100 - 1) + ' → ' + ans + '。',
        { mode: 'fill', trap: 'Erreur de dizaine lors du décompte en franchissant une centaine' });
    },
    function () { // T16 [陷阱] 算柱放 4 粒珠能表示的最大／最小三位數
      return H.mkQ(2, 'Sur un boulier à 3 tiges (centaines, dizaines, unités), en plaçant toutes les 【4 perles】, quel est le « plus petit nombre à trois chiffres » que l\'on peut représenter ?',
        '103', ['400', '130', '004'],
        'Un nombre à trois chiffres doit avoir au moins 1 perle aux centaines ; on met les 3 restantes aux unités pour qu\'il soit le plus petit possible : 103 !',
        { mode: 'fill', trap: 'Sur le boulier, garder au moins 1 perle aux centaines pour un nombre à 3 chiffres' });
    },
    function () { // T17 [陷阱] 三位數由大至小排序（全對才給分）
      return H.mkQ(2, 'Range « 508, 580, 805, 850 » du 【plus grand au plus petit】 (tout doit être juste) :',
        '850 ＞ 805 ＞ 580 ＞ 508',
        ['850 ＞ 580 ＞ 805 ＞ 508', '805 ＞ 850 ＞ 580 ＞ 508', '508 ＜ 580 ＜ 805 ＜ 850'],
        'Attention à l\'ordre demandé (« du plus grand au plus petit ») : 850 > 805 > 580 > 508.',
        { mode: 'mc', trap: 'Ordre décroissant demandé : ne pas ranger du plus petit au plus grand' });
    },
    function () { // T18 [陷阱] 某數裏面共有多少個「10」（如 430 有 43 個 10！）
      var tens = H.ri(24, 68), num = tens * 10;
      return H.mkQ(2, 'Pour « ' + num + ' » contient 【au total】 combien de « 10 » (dizaines) ? (Attention : les centaines se décomposent aussi en 10 !)',
        tens + ' pommes', [(tens % 10) + ' pommes', Math.floor(tens / 10) + ' pommes', num + ' pommes'],
        'Chaque centaine (100) contient 10 dizaines (10), donc ' + num + ' contient au total ' + tens + ' dizaines (10) (ne regarde pas seulement le chiffre des dizaines ' + (tens % 10) + '!)。',
        { mode: 'fill', trap: 'Ne regarder que le chiffre des dizaines et oublier les dizaines dans les centaines' });
    },
    function () { // T19 [高階] 50 個一包買滿 320 個最少買幾包（每 50 一數）
      return H.mkQ(3, '(Problème) Le papier de bricolage est vendu par paquets de 50 feuilles. Le professeur a besoin de 320 feuilles pour ses élèves. Combien de paquets doit-il acheter au minimum ? Combien de feuilles aura-t-il en trop ?',
        'Au minimum 7 paquets, 30 feuilles en trop', ['Au minimum 6 paquets, 20 feuilles en trop', 'Au minimum 7 paquets, 20 feuilles en trop', 'Au minimum 8 paquets, 80 feuilles en trop'],
        '6 paquets ne font que 300 feuilles (insuffisant) ; 7 paquets font 350 feuilles (suffisant), avec 350 - 320 = 30 feuilles en trop !',
        { mode: 'mc', trap: 'Achat par paquets entiers : ajouter 1 paquet si le compte n\'y est pas' });
    },
    function () { // T20 [高階] 數字謎題推理三位數
      return H.mkQ(3, '(Énigme) Devine un nombre à trois chiffres : ① il est pair ; ② son chiffre des centaines est le plus grand chiffre à un chiffre ; ③ son chiffre des dizaines dépasse celui des unités de 2 ; ④ la somme de ses chiffres est égale à 15. Quel est ce nombre ?',
        '942', ['924', '951', '960'],
        'Les centaines valent 9, donc dizaines + unités = 15 - 9 = 6 ; comme les dizaines dépassent les unités de 2, on a 4 aux dizaines et 2 aux unités (pair). Réponse : 942 !',
        { mode: 'mc', trap: 'Déduction des chiffres à partir de plusieurs indices' });
    }
  ];

  // =========================================================================
  // 02. MATH-P2-02-ADDSUB3D：三位數加減法（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-02-ADDSUB3D'] = [
    function () { // T01 三位數加法（單次進位）
      var a = H.ri(125, 458), b = H.ri(134, 389), ans = a + b;
      return H.mkQ(1, 'Calcule : ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 100)],
        'Aligne les chiffres en partant des unités, additionne et fais les retenues : ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 三位數加法（兩次連續進位）
      var a = H.ri(268, 489), b = H.ri(256, 378), ans = a + b;
      return H.mkQ(1, 'Calcule : ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 100), String(ans - 10), String(ans + 10)],
        '10 unités donnent 1 dizaine, 10 dizaines donnent 1 centaine, on obtient ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 三位數減法（單次退位）
      var b = H.ri(124, 348), a = b + H.ri(135, 396), ans = a - b;
      return H.mkQ(1, 'Calcule : ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 100)],
        'Aligne les chiffres et soustrais avec retenue : ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 三位數減兩位數（數位對齊！）
      var a = H.ri(215, 585), b = H.ri(38, 89), ans = a - b;
      return H.mkQ(1, 'Calcule : ' + a + ' − ' + b + ' = (attention à bien aligner les unités sous les unités !)',
        String(ans), [String(ans + 10), String(ans - 10), String(a - b * 10 > 0 ? a - b * 10 : ans + 100)],
        'Unités sous unités, dizaines sous dizaines : ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 整百加減口算
      var a = H.ri(3, 6) * 100, b = H.ri(2, 3) * 100;
      return H.mkQ(1, 'Calcule : ' + a + ' + ' + b + ' =',
        String(a + b), [String(a - b), String((a + b) / 10), String(a + b + 100)],
        (a / 100) + ' centaine(s) plus ' + (b / 100) + ' centaine(s) = ' + ((a + b) / 100) + ' centaine(s) = ' + (a + b) + '。', { mode: 'fill' });
    },
    function () { // T06 兩位數加三位數進位
      var a = H.ri(46, 98), b = H.ri(245, 578), ans = a + b;
      return H.mkQ(1, 'Calcule : ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 100), String(a * 10 + b)],
        a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 加減互逆驗算
      var a = H.ri(148, 365), b = H.ri(126, 284), sum = a + b;
      return H.mkQ(1, 'Sachant que ' + a + ' + ' + b + ' = ' + sum + ', alors ' + sum + ' − ' + b + ' est égal à combien ?',
        String(a), [String(b), String(sum), String(a + 10)],
        'L\'addition et la soustraction sont des opérations inverses : la somme moins un terme donne l\'autre terme ' + a + '。', { mode: 'fill' });
    },
    function () { // T08 購物合計（兩件玩具／書本）
      var p1 = H.ri(128, 285), p2 = H.ri(115, 248), tot = p1 + p2;
      return H.mkQ(1, 'Une petite voiture coûte ' + p1 + ' €, et une boîte de cubes coûte ' + p2 + ' €. Combien faut-il payer en tout pour ces deux jouets ?',
        tot + ' €', [Math.abs(p1 - p2) + ' €', (tot - 10) + ' €', (tot + 100) + ' €'],
        p1 + ' + ' + p2 + ' = ' + tot + ' €.', { mode: 'fill' });
    },
    function () { // T09 求相差數量（比多少）
      var a = H.ri(345, 580), b = H.ri(168, 289), diff = a - b;
      return H.mkQ(1, 'L\'étagère du haut contient ' + a + ' livres d\'histoires, et celle du bas en contient ' + b + ' . Combien de livres l\'étagère du haut a-t-elle de plus que celle du bas ?',
        diff + ' livre(s)', [(a + b) + ' livre(s)', (diff + 10) + ' livre(s)', (diff - 10) + ' livre(s)'],
        a + ' − ' + b + ' = ' + diff + ' livre(s).', { mode: 'fill' });
    },
    function () { // T10 找未知加數（□ ＋ a ＝ b）
      var x = H.ri(125, 295), a = H.ri(140, 280), b = x + a;
      return H.mkQ(1, 'Complète : □ + ' + a + ' = ' + b + '. Quel nombre faut-il écrire dans la case □ ?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '□ = ' + b + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T11 滿百進位加法（如 365 ＋ 135 ＝ 500）
      var a = H.ri(145, 385), b = 500 - a;
      return H.mkQ(1, 'Calcule : ' + a + ' + ' + b + ' =',
        '500', ['400', '490', '510'],
        'Les retenues successives aux unités et aux dizaines donnent exactement 500.', { mode: 'fill' });
    },
    function () { // T12 三位數減三位數得兩位數（百位相減為 0 不寫！）
      var b = H.ri(325, 465), a = b + H.ri(45, 88), ans = a - b;
      return H.mkQ(1, 'Calcule : ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 100), String(ans + 10), String(ans - 10)],
        'Après soustraction, le 0 des centaines ne s\'écrit pas : la réponse est le nombre à deux chiffres ' + ans + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 整百跨位連續退位減法（如 500 － 168！小二必考！）
      var h = H.ri(4, 9) * 100, b = H.ri(124, h - 135), ans = h - b;
      return H.mkQ(2, 'Calcule : ' + h + ' − ' + b + ' = (attention : le 0 des dizaines doit emprunter 1 aux centaines et devient 9 !)',
        String(ans), [String(ans + 10), String(ans + 100), String(ans - 10)],
        h + ' n\'a pas assez d\'unités : en empruntant 1 aux centaines, les dizaines deviennent 9 et les unités deviennent 10 : ' + h + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Oubli de passer les dizaines à 9 lors d\'un emprunt sur une centaine entière' });
    },
    function () { // T14 [陷阱] 被減數十位是 0 的跨位退位（如 603 － 248！）
      var a = H.ri(5, 8) * 100 + H.ri(2, 6), b = H.ri(157, 389), ans = a - b;
      return H.mkQ(2, 'Calcule : ' + a + ' − ' + b + ' = (attention à la retenue sur le 0 des dizaines !)',
        String(ans), [String(ans + 10), String(ans + 100), String(ans - 10)],
        'Pas assez d\'unités, on emprunte 1 aux dizaines (le 0 des dizaines emprunte 1 aux centaines et devient 9) : ' + a + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Emprunt par-dessus un zéro au milieu' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(310, 480), diff = H.ri(65, 135), b = a - diff;
      return H.mkQ(2, p[0] + ' a économisé ' + a + ' €. Par rapport à ' + p[1] + ', il y en a « plus » : ' + diff + ' €. ' + p[1] + ' a économisé combien d\'euros ?',
        b + ' €', [(a + diff) + ' €', (b + 10) + ' €', (b - 10) + ' €'],
        p[0] + ' en a plus, donc ' + p[1] + ' en a moins, on fait une soustraction : ' + a + ' − ' + diff + ' = ' + b + ' € (ne fais pas une addition dès que tu vois « de plus » !).',
        { mode: 'fill', trap: 'Comparaison inversée : soustraire face à « plus »' });
    },
    function () { // T16 [陷阱] 逆向比較（「甲比乙少 X，知甲求乙」）
      var a = H.ri(185, 325), diff = H.ri(78, 145), b = a + diff;
      return H.mkQ(2, 'Il y a ' + a + ' garçons, soit ' + diff + ' « de moins » que les filles. Combien y a-t-il de filles ?',
        b + ' personnes', [(a - diff) + ' personnes', (b - 10) + ' personnes', (a + b) + ' personnes'],
        'Il y a moins de garçons, donc plus de filles ; on fait une addition : ' + a + ' + ' + diff + ' = ' + b + ' élèves (ne fais pas une soustraction dès que tu vois « de moins » !).',
        { mode: 'fill', trap: 'Comparaison inversée : additionner face à « moins »' });
    },
    function () { // T17 [陷阱] 找未知減數（a － □ ＝ b）
      var b = H.ri(135, 265), x = H.ri(128, 245), a = b + x;
      return H.mkQ(2, 'Complète : ' + a + ' − □ = ' + b + '. Quel nombre faut-il écrire dans la case □ ?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        'Nombre à soustraire = Nombre de départ - Différence = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Addition par erreur pour trouver un terme inconnu' });
    },
    function () { // T18 [陷阱] 多餘資訊干擾（只問水果總數卻混入朱古力）
      var apples = H.ri(135, 225), oranges = H.ri(118, 195), chocs = H.ri(80, 140);
      var tot = apples + oranges;
      return H.mkQ(2, 'Dans un magasin, il y a ' + apples + ' pommes, ' + oranges + ' oranges et ' + chocs + ' boîtes de chocolats. Combien y a-t-il de 【fruits】 en tout dans le magasin ?',
        tot + ' pommes', [(tot + chocs) + ' pommes', (apples + chocs) + ' pommes', (oranges + chocs) + ' pommes'],
        'Le chocolat n\'est pas un fruit (information inutile), total des fruits = ' + apples + ' + ' + oranges + ' = ' + tot + ' fruits !',
        { mode: 'fill', trap: 'Distracteur inutile (le chocolat n\'est pas un fruit)' });
    },
    function () { // T19 [高階] 付 500 元買兩件物品找回（列式應用題）
      var p1 = H.ri(165, 215), p2 = H.ri(138, 185), tot = p1 + p2, change = 500 - tot;
      return H.mkQ(3, '(Problème avec calcul) Papa a pris 500 €, il a acheté une paire de baskets à ' + p1 + ' € et un sac à dos à ' + p2 + ' €. Combien doit-on lui rendre ?',
        change + ' €', [tot + ' €', (500 - p1) + ' €', (change + 10) + ' €'],
        'Calcul en ligne : 500 - ' + p1 + ' − ' + p2 + ' = ' + (500 - p1) + ' − ' + p2 + ' = ' + change + ' €.',
        { mode: 'word', trap: 'Rendu de monnaie en deux soustractions successives' });
    },
    function () { // T20 [高階] 兩數之和與其中一數變化（看錯十位求正確答案）
      var a = 246, b = 158, ans = a + b; // 404
      return H.mkQ(3, '(Énigme) Léo calcule « ' + a + ' + ' + b + ' », mais dans ' + b + ' , il confond le « 5 » des dizaines avec un « 8 ». De combien son résultat erroné dépasse-t-il la bonne réponse ?',
        '30', ['3', '300', '80'],
        'Aux dizaines, il a compté 8 - 5 = 3 dizaines en trop, donc le résultat est plus grand de 30 !',
        { mode: 'mc', trap: 'Erreur sur le chiffre des dizaines : l\'écart est en dizaines, pas en unités' });
    }
  ];

  // =========================================================================
  // 03. MATH-P2-03-MIXEDAS：加減混合計算（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-03-MIXEDAS'] = [
    function () { // T01 三個數連加
      var a = H.ri(115, 245), b = H.ri(108, 225), c = H.ri(105, 195), ans = a + b + c;
      return H.mkQ(1, 'Calcule : ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 100)],
        a + ' + ' + b + ' = ' + (a + b) + ', puis en ajoutant ' + c + ' pour obtenir ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 三個數連減
      var a = H.ri(520, 780), b = H.ri(135, 225), c = H.ri(115, 195), ans = a - b - c;
      return H.mkQ(1, 'Calcule : ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        'Soustrais de gauche à droite : ' + a + ' − ' + b + ' = ' + (a - b) + ', puis soustrais ' + c + ' pour obtenir ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 先加後減
      var a = H.ri(235, 395), b = H.ri(125, 245), c = H.ri(140, 260), ans = a + b - c;
      return H.mkQ(1, 'Calcule : ' + a + ' + ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 10), String(a + b + c), String(ans - 10)],
        'De gauche à droite : ' + a + ' + ' + b + ' = ' + (a + b) + ', puis soustrais ' + c + ' pour obtenir ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 先減後加
      var a = H.ri(360, 580), b = H.ri(145, 265), c = H.ri(120, 240), ans = a - b + c;
      return H.mkQ(1, 'Calcule : ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - b - c > 0 ? a - b - c : ans - 50), String(ans + 10), String(a + b + c)],
        'De gauche à droite : ' + a + ' − ' + b + ' = ' + (a - b) + ', puis en ajoutant ' + c + ' pour obtenir ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 巴士上落客加減混合
      var start = H.ri(32, 58), off = H.ri(12, 24), on = H.ri(15, 28), ans = start - off + on;
      return H.mkQ(1, 'Il y a au départ ' + start + ' passagers dans le bus. À l\'arrêt, ' + off + ' descendent, puis ' + on + ' montent. Combien y a-t-il de passagers dans le bus maintenant ?',
        ans + ' enfants', [(start - off - on > 0 ? start - off - on : start) + ' enfants', (start + off + on) + ' enfants', (ans + 2) + ' enfants'],
        start + ' − ' + off + ' + ' + on + ' = ' + ans + ' élèves.', { mode: 'fill' });
    },
    function () { // T06 兩位數湊整連加（先湊 100）
      var a = H.ri(26, 68), c = 100 - a, b = H.ri(35, 85), ans = 100 + b;
      return H.mkQ(1, 'Calcul astucieux : ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans + 100)],
        'On complète d\'abord à la dizaine : ' + a + ' + ' + c + ' = 100, puis ajoute ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 圖書借出再歸還
      var orig = H.ri(240, 420), out = H.ri(65, 125), ret = H.ri(45, 95), ans = orig - out + ret;
      return H.mkQ(1, 'La bibliothèque avait au départ ' + orig + ' livres. Le matin, ' + out + ' livres sont empruntés, et l\'après-midi, des élèves en rendent ' + ret + ' livres. Combien de livres y a-t-il maintenant ?',
        ans + ' livre(s)', [(orig - out - ret) + ' livre(s)', (orig + out + ret) + ' livre(s)', (ans + 10) + ' livre(s)'],
        orig + ' − ' + out + ' + ' + ret + ' = ' + ans + ' livre(s).', { mode: 'fill' });
    },
    function () { // T08 連減兩次購物餘額
      var tot = 300, p1 = H.ri(68, 128), p2 = H.ri(55, 115), ans = tot - p1 - p2;
      return H.mkQ(1, 'Maman a pris 300 €, elle a dépensé ' + p1 + ' € pour les légumes et ' + p2 + ' € pour les fruits. Combien lui reste-t-il d\'euros ?',
        ans + ' €', [(p1 + p2) + ' €', (tot - p1 + p2) + ' €', (ans + 10) + ' €'],
        '300 − ' + p1 + ' − ' + p2 + ' = ' + ans + ' €.', { mode: 'fill' });
    },
    function () { // T09 連加求三個班總人數
      var c1 = H.ri(26, 34), c2 = H.ri(26, 34), c3 = H.ri(26, 34), ans = c1 + c2 + c3;
      return H.mkQ(1, 'La classe 2A compte ' + c1 + ' élèves, la classe 2B compte ' + c2 + ' élèves et la classe 2C compte ' + c3 + ' élèves. Combien d\'élèves y a-t-il en tout dans ces trois classes de 2e année ?',
        ans + ' personnes', [(c1 + c2) + ' personnes', (ans + 10) + ' personnes', (ans - 10) + ' personnes'],
        c1 + ' + ' + c2 + ' + ' + c3 + ' = ' + ans + ' élèves.', { mode: 'fill' });
    },
    function () { // T10 由左至右順序概念
      return H.mkQ(1, 'Pour calculer « 120 - 40 + 30 », quel est le bon ordre de calcul ?',
        'De gauche à droite : d\'abord 120 - 40 = 80, puis 80 + 30 = 110',
        ['D\'abord 40 + 30 = 70, puis 120 - 70 = 50', 'D\'abord 120 + 30 = 150, puis soustraire 40 doit devenir soustraire 70', 'Calculer d\'abord la fin si c\'est plus facile'],
        'Sans parenthèses, les additions et soustractions se calculent « de gauche à droite » dans l\'ordre ! Calculer d\'abord 40 + 30 donnerait la mauvaise réponse 50.', { mode: 'mc' });
    },
    function () { // T11 賣出再補貨（整百計算）
      var start = 400, sold = H.ri(145, 235), restock = H.ri(120, 210), ans = start - sold + restock;
      return H.mkQ(1, 'Un fleuriste avait 400 roses. Le matin, il en vend ' + sold + ' , et à midi, il en reçoit ' + restock + ' nouvelles. Combien de roses le fleuriste a-t-il maintenant ?',
        ans + ' crayons', [(start - sold) + ' crayons', (start + sold - restock) + ' crayons', (ans + 10) + ' crayons'],
        '400 − ' + sold + ' + ' + restock + ' = ' + ans + ' crayons.', { mode: 'fill' });
    },
    function () { // T12 兩個小朋友合買後剩餘
      var a = H.ri(65, 95), b = H.ri(55, 85), price = H.ri(85, 115), ans = a + b - price;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' Il y a ' + a + ' €, ' + p[1] + ' Il y a ' + b + ' €. Après avoir acheté ensemble un cadeau d\'anniversaire à ' + price + ' €, combien d\'euros leur reste-t-il ?',
        ans + ' €', [(a + b) + ' €', (a + b + price) + ' €', (ans + 10) + ' €'],
        a + ' + ' + b + ' − ' + price + ' = ' + ans + ' €.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 同級加減湊整誤區（a － b ＋ c ≠ a － (b ＋ c)！）
      var a = H.ri(240, 360), b = H.ri(55, 75), c = 100 - b;
      var ans = a - b + c;
      return H.mkQ(2, 'Calcule : ' + a + ' − ' + b + ' + ' + c + ' = (piège très fréquent : ne calcule surtout pas d\'abord ' + b + ' + ' + c + ' = 100!)',
        String(ans), [String(a - 100), String(a + 100), String(ans + 10)],
        'Calcul de gauche à droite : ' + a + ' − ' + b + ' = ' + (a - b) + ', puis en ajoutant ' + c + ' pour obtenir ' + ans + ' (erreur : additionner d\'abord ' + b + '+' + c + ' donnerait à tort ' + (a - 100) + '!)。',
        { mode: 'fill', trap: 'a - b + c : erreur de regrouper d\'abord b + c' });
    },
    function () { // T14 [陷阱] 不夠減需先加再減（交換帶符號搬家！）
      var a = H.ri(45, 78), b = H.ri(110, 145), c = H.ri(135, 185);
      var ans = a + c - b;
      return H.mkQ(2, 'Calcule : ' + a + ' − ' + b + ' + ' + c + ' = (Astuce : tu peux déplacer « + ' + c + ' » avec son signe + devant pour calculer d\'abord !)',
        String(ans), [String(a + b + c), String(Math.abs(a - b) + c), String(ans + 10)],
        'Déplacer un terme avec son signe : ' + a + ' + ' + c + ' − ' + b + ' = ' + (a + c) + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Déplacer avec le signe pour changer l\'ordre' });
    },
    function () { // T15 [陷阱] 倒推原來有多少（先減後加反推！）
      var off = H.ri(14, 24), on = H.ri(18, 28), now = H.ri(38, 56);
      var orig = now - on + off;
      return H.mkQ(2, 'À un arrêt, ' + off + ' passagers descendent du bus et ' + on + ' passagers montent. Il y a maintenant ' + now + ' passagers dans le bus. Combien de passagers y avait-il au départ dans le bus ?',
        orig + ' enfants', [(now - off + on) + ' enfants', (now + off + on) + ' enfants', (orig + 2) + ' enfants'],
        'Calcul à rebours : on soustrait ceux qui montent et on rajoute ceux qui descendent : ' + now + ' − ' + on + ' + ' + off + ' = ' + orig + ' enfants !',
        { mode: 'fill', trap: 'Inverser + et - pour retrouver le nombre de départ' });
    },
    function () { // T16 [陷阱] 連減兩數剛好湊整百（500 － 136 － 64）
      var b = H.ri(124, 168), c = 200 - b, a = 500, ans = 300;
      return H.mkQ(2, 'Calcul astucieux : ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(310), String(290)],
        'Soustraire deux nombres = soustraire leur somme : 500 - (' + b + ' + ' + c + ') = 500 − 200 = 300!',
        { mode: 'fill', trap: 'Différence entre double soustraction et a - b + c' });
    },
    function () { // T17 [陷阱] 連環比較（甲比乙多、丙比甲少）
      var b = H.ri(120, 180), d1 = H.ri(35, 65), d2 = H.ri(25, 55);
      var a = b + d1, c = a - d2;
      return H.mkQ(2, 'La boîte B contient ' + b + ' billes. La boîte A en a ' + d1 + ' de plus que la boîte B, et la boîte C en a ' + d2 + ' de moins que la boîte A. Combien de billes contient la boîte C ?',
        c + ' points', [(b - d2) + ' points', (b + d1 + d2) + ' points', a + ' points'],
        'D\'abord la boîte A = ' + b + ' + ' + d1 + ' = ' + a + ' billes ; puis la boîte C = ' + a + ' − ' + d2 + ' = ' + c + ' points.',
        { mode: 'fill', trap: 'Comparaison en deux étapes : bien identifier la référence' });
    },
    function () { // T18 [陷阱] 賣掉一半／連減跨百位（400 － 158 － 96）
      var b = H.ri(135, 178), c = H.ri(85, 118), ans = 400 - b - c;
      return H.mkQ(2, 'Calculer : 400 - ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 10), String(ans + 100), String(400 - b + c)],
        '400 − ' + b + ' = ' + (400 - b) + ', puis soustrais ' + c + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Soustractions successives avec retenue depuis une centaine entière' });
    },
    function () { // T19 [高階] 比較兩盒合共與第三盒相差（列式應用題）
      var a = H.ri(135, 185), b = H.ri(125, 175), c = H.ri(190, 230), diff = a + b - c;
      return H.mkQ(3, '(Problème avec calcul) Il y a ' + a + ' élèves en 1re année, ' + b + ' élèves en 2e année et ' + c + ' élèves en 3e année. Combien d\'élèves de plus y a-t-il en 1re et 2e années réunies qu\'en 3e année ?',
        diff + ' personnes', [(a + b) + ' personnes', (a + b + c) + ' personnes', (diff + 10) + ' personnes'],
        'Calcul en ligne : ' + a + ' + ' + b + ' − ' + c + ' = ' + (a + b) + ' − ' + c + ' = ' + diff + ' élèves.',
        { mode: 'word', trap: 'Somme de deux groupes puis différence avec le troisième' });
    },
    function () { // T20 [高階] 兩箱互相移動物品求原來相差（經典思維題）
      var move = H.ri(12, 25), diff = move * 2;
      return H.mkQ(3, '(Défi) Au départ, le panier A avait plus de pommes que le panier B. Maman prend ' + move + ' pommes du panier A pour les mettre dans le panier B, et les deux paniers ont alors exactement le même nombre de pommes. Combien de pommes de plus le panier A avait-il au départ par rapport au panier B ?',
        diff + ' pommes', [move + ' pommes', (move + 10) + ' pommes', (move * 4) + ' pommes'],
        'A perd ' + move + ' pommes tandis que B en gagne ' + move + ' , donc l\'écart entre les deux paniers diminue de ' + move + ' + ' + move + ' = ' + diff + ' pommes ; l\'écart au départ était donc de ' + diff + ' fruits !',
        { mode: 'mc', trap: 'Équilibrer deux quantités : l\'écart initial est le double du nombre déplacé' });
    }
  ];

  // =========================================================================
  // 04. MATH-P2-04-MULT：基本乘法與乘法表（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-04-MULT'] = [
    function () { // T01 連加改寫成乘法算式
      var n = H.ri(4, 9), times = H.ri(3, 7);
      var expr = Array(times + 1).join(n + ' + ').slice(0, -3);
      return H.mkQ(1, 'Écris l\'addition répétée « ' + expr + ' » sous forme de multiplication et donne la réponse :',
        n + ' × ' + times + ' = ' + (n * times),
        [n + ' + ' + times + ' = ' + (n + times), n + ' × ' + (times - 1) + ' = ' + (n * (times - 1)), n + ' × ' + (times + 1) + ' = ' + (n * (times + 1))],
        'Il y a ' + times + ' fois ' + n + ' additionnés s\'écrit ' + n + ' × ' + times + ' = ' + (n * times) + '。', { mode: 'mc' });
    },
    function () { // T02 乘數表基本口算（6 至 9 段）
      var a = H.ri(6, 9), b = H.ri(4, 9), ans = a * b;
      return H.mkQ(1, 'Calcule : ' + a + ' × ' + b + ' =',
        String(ans), [String(a + b), String(ans + a), String(ans - b)],
        a + ' × ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 乘數表反推未知因數（□ × a ＝ prod）
      var a = H.ri(4, 9), x = H.ri(3, 9), prod = a * x;
      return H.mkQ(1, 'Complète : □ × ' + a + ' = ' + prod + '. Quel nombre faut-il écrire dans la case □ ?',
        String(x), [String(x + 1), String(x - 1), String(prod - a)],
        'Révise la table de multiplication de ' + a + ' : ' + x + ' × ' + a + ' = ' + prod + '。', { mode: 'fill' });
    },
    function () { // T04 乘法交換律（a × b ＝ b × a）
      var a = H.ri(4, 9), b = H.ri(3, 8);
      while (a === b) b = (b % 8) + 2;
      return H.mkQ(1, 'Laquelle de ces opérations donne le même résultat que « ' + a + ' × ' + b + ' » ?',
        b + ' × ' + a, [a + ' + ' + b, (a + 1) + ' × ' + (b - 1), a + ' × ' + (b + 1)],
        'Commutativité de la multiplication : échanger les facteurs ne change pas le produit (' + a + ' × ' + b + ' = ' + b + ' × ' + a + ')。', { mode: 'mc' });
    },
    function () { // T05 任何數乘 0 都等於 0
      var a = H.ri(5, 9);
      return H.mkQ(1, 'Calcule : ' + a + ' × 0 =',
        '0', [String(a), '1', String(a * 10)],
        '0 fois ' + a + ' additionné donne 0 : tout nombre multiplié par 0 égale 0.', { mode: 'fill' });
    },
    function () { // T06 任何數乘 1 都等於原數
      var a = H.ri(4, 9);
      return H.mkQ(1, 'Calculer : 1 × ' + a + ' =',
        String(a), ['1', '0', String(a + 1)],
        '1 pièce de ' + a + ' équivaut à ' + a + '。', { mode: 'fill' });
    },
    function () { // T07 每盒數量 × 盒數（基本生活題）
      var per = H.ri(4, 9), boxes = H.ri(3, 8), tot = per * boxes;
      return H.mkQ(1, 'Chaque boîte contient ' + per + ' tartelettes. Maman achète ' + boxes + ' boîtes. Combien de tartelettes y a-t-il en tout ?',
        tot + ' pommes', [(per + boxes) + ' pommes', (tot + per) + ' pommes', (tot - boxes) + ' pommes'],
        per + ' × ' + boxes + ' = ' + tot + ' pommes.', { mode: 'fill' });
    },
    function () { // T08 動物腳數計算（每隻 4 條腿／每隻昆蟲 6 條腿）
      var isBug = H.ri(0, 1) === 1, legs = isBug ? 6 : 4, n = H.ri(5, 9);
      var ani = isBug ? 'fourmis (6 pattes chacune)' : 'chiens (4 pattes chacun)';
      return H.mkQ(1, 'Dans le pré, il y a ' + n + ' œufs ' + ani + '. Combien de pattes ont ces animaux en tout ?',
        (legs * n) + ' côtés', [(legs + n) + ' côtés', (legs * (n + 1)) + ' côtés', (legs * (n - 1)) + ' côtés'],
        legs + ' × ' + n + ' = ' + (legs * n) + ' pattes.', { mode: 'fill' });
    },
    function () { // T09 一星期 7 天乘法
      var weeks = H.ri(3, 8), days = weeks * 7;
      return H.mkQ(1, weeks + ' semaines font combien de jours en tout ?',
        days + ' jours', [(weeks * 5) + ' jours', (weeks + 7) + ' jours', (days + 7) + ' jours'],
        '1 semaine = 7 jours, ' + weeks + ' × 7 = ' + days + ' jours.', { mode: 'fill' });
    },
    function () { // T10 10 的乘法
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Chaque album peut contenir 10 autocollants. ' + n + ' albums peuvent contenir combien d\'autocollants en tout ?',
        (n * 10) + ' autocollants', [(n + 10) + ' autocollants', (n * 5) + ' autocollants', (n * 10 + 10) + ' autocollants'],
        '10 × ' + n + ' = ' + (n * 10) + ' autocollants.', { mode: 'fill' });
    },
    function () { // T11 求某數的幾倍
      var base = H.ri(4, 9), k = H.ri(3, 8), ans = base * k;
      return H.mkQ(1, 'Il y a ' + base + ' perles rouges. Le nombre de perles bleues est ' + k + ' fois celui des perles rouges. Combien y a-t-il de perles bleues ?',
        ans + ' points', [(base + k) + ' points', (ans + base) + ' points', (ans - k) + ' points'],
        base + ' × ' + k + ' = ' + ans + ' points.', { mode: 'fill' });
    },
    function () { // T12 排隊陣列（行 × 列）
      var r = H.ri(4, 8), c = H.ri(5, 9), tot = r * c;
      return H.mkQ(1, 'Lors du rassemblement, les élèves forment ' + r + ' rangées de ' + c + ' élèves chacune. Combien y a-t-il d\'élèves en tout ?',
        tot + ' personnes', [(r + c) + ' personnes', (tot + r) + ' personnes', (tot - c) + ' personnes'],
        c + ' × ' + r + ' = ' + tot + ' élèves.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 7 × 5 ＋ 7 ＝ 7 × □（乘數表拆併概念！）
      var a = H.ri(6, 9), b = H.ri(4, 7);
      return H.mkQ(2, '"' + a + ' × ' + b + ' + ' + a + ' » est égal à « ' + a + ' × □ », quel nombre doit-on écrire dans □ ?',
        String(b + 1), [String(b), String(a + b), String(b + 2)],
        b + ' fois ' + a + ' plus 1 fois ' + a + ', ce qui fait ' + (b + 1) + ' fois ' + a + ', soit ' + a + ' × ' + (b + 1) + '!',
        { mode: 'fill', trap: 'Sens de la multiplication : ajouter 1 groupe augmente le facteur de 1' });
    },
    function () { // T14 [陷阱] 比較 0 × 8 與 0 ＋ 8！
      var n = H.ri(5, 9);
      return H.mkQ(2, 'Compare « 0 × ' + n + ' » et « 0 + ' + n + ' » : lequel donne le plus grand résultat ?',
        '0 + ' + n + ' est plus grand', ['0 × ' + n + ' est plus grand', 'Les deux sont égaux', 'Les deux valent 0'],
        '0 × ' + n + ' = 0, mais 0 + ' + n + ' = ' + n + ', donc 0 + ' + n + ' est plus grand !',
        { mode: 'mc', trap: 'Multiplier par 0 donne 0 ; ajouter 0 ne change pas le nombre' });
    },
    function () { // T15 [陷阱] 隱藏數量「主角和 N 位朋友」（漏加主角 1 人！）
      var name = H.pick(H.NAMES), friends = H.ri(3, 6), each = H.ri(4, 8);
      var people = friends + 1, tot = people * each;
      return H.mkQ(2, name + ' et ' + friends + ' amis achètent chacun ' + each + ' boulettes de poisson. Combien de boulettes de poisson ont-ils achetées en tout ?',
        tot + ' points', [(friends * each) + ' points', (each + friends) + ' points', (tot + each) + ' points'],
        'Nombre total de personnes = ' + name + ' (1 personne) + ' + friends + ' amis = ' + people + ' personnes ! Ils achètent en tout ' + each + ' × ' + people + ' = ' + tot + ' points.',
        { mode: 'fill', trap: 'Le personnage principal et N amis (oubli de compter le personnage)' });
    },
    function () { // T16 [陷阱] 「一對／一雙」＝ 2 隻（如 7 對波鞋共有幾隻）
      var pairs = H.ri(5, 9), tot = pairs * 2;
      return H.mkQ(2, 'Il y a ' + pairs + ' paires de baskets dans le meuble à chaussures. Combien y a-t-il de chaussures (à l\'unité) en tout ?',
        tot + ' œufs', [pairs + ' œufs', (pairs + 2) + ' œufs', (pairs * 4) + ' œufs'],
        '1 paire = 2 chaussures, ' + pairs + ' paires = 2 × ' + pairs + ' = ' + tot + ' œufs !',
        { mode: 'fill', trap: 'Quantité cachée (1 paire = 2 unités)' });
    },
    function () { // T17 [陷阱] 乘加混合（買幾件再多 1 件／付 50 元找回）
      var p = H.ri(6, 9), q = H.ri(4, 6), paid = 60, change = paid - p * q;
      return H.mkQ(2, 'Chaque stylo coûte ' + p + ' €. Lucas en achète ' + q + ' et paie avec 60 €. Combien d\'euros doit-on lui rendre ?',
        change + ' €', [(p * q) + ' €', (paid - p) + ' €', (change + p) + ' €'],
        'Prix total = ' + p + ' × ' + q + ' = ' + (p * q) + ' € ; monnaie rendue = 60 - ' + (p * q) + ' = ' + change + ' € (ne réponds pas directement le prix total !).',
        { mode: 'fill', trap: 'Oubli de soustraire le total après la multiplication pour rendre la monnaie' });
    },
    function () { // T18 [陷阱] 隱藏數量「半打＝6」
      var p = H.ri(4, 9), tot = p * 6;
      return H.mkQ(2, 'Chaque brioche ananas coûte ' + p + ' €. Papa achète « une demi-douzaine » de brioches ananas. Combien d\'euros doit-il payer en tout ?',
        tot + ' €', [(p * 12) + ' €', (p * 5) + ' €', (p + 6) + ' €'],
        'Une demi-douzaine = 6 unités, il doit payer ' + p + ' × 6 = ' + tot + ' €.',
        { mode: 'fill', trap: 'Quantité cachée (demi-douzaine = 6)' });
    },
    function () { // T19 [高階] 植樹間隔問題（排成一行 6 棵樹，只有 5 個間隔！）
      var trees = H.ri(5, 8), gap = H.ri(4, 7), dist = (trees - 1) * gap;
      return H.mkQ(3, '(Défi) Sur une allée droite devant l\'école, on a planté ' + trees + ' arbres. La distance entre deux arbres voisins est de ' + gap + ' m. Quelle est la distance entre le 1er arbre et le dernier (le ' + trees + ' e) arbre ? (Attention au nombre d\'intervalles !)',
        dist + ' m', [(trees * gap) + ' m', ((trees + 1) * gap) + ' m', (trees + gap) + ' m'],
        trees + ' arbres, il n\'y a que (' + trees + ' − 1) = ' + (trees - 1) + ' intervalles ! Distance = ' + gap + ' × ' + (trees - 1) + ' = ' + dist + ' m (ne multiplie surtout pas directement par ' + trees + '!)。',
        { mode: 'word', trap: 'Problème de plantation : nombre d\'intervalles = nombre d\'arbres - 1' });
    },
    function () { // T20 [高階] 乘積相等的兩組不同口訣（如 2×6 ＝ 3×4 ＝ 12）
      var pack = H.pick([
        [12, '2 × 6 et 3 × 4', '2 × 5 et 3 × 4', '2 × 6 et 3 × 5', '2 × 7 et 3 × 4'],
        [18, '2 × 9 et 3 × 6', '2 × 8 et 3 × 6', '2 × 9 et 4 × 5', '3 × 5 et 2 × 9'],
        [24, '3 × 8 et 4 × 6', '3 × 7 et 4 × 6', '3 × 8 et 4 × 5', '4 × 7 et 3 × 8']
      ]);
      return H.mkQ(3, '(Défi) Quelle paire de multiplications a deux produits exactement égaux à « ' + pack[0] + '"?',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[1] + ' ont tous deux un produit égal à ' + pack[0] + '。',
        { mode: 'mc', trap: 'Tables différentes, même produit' });
    }
  ];

  // =========================================================================
  // 05. MATH-P2-05-DIV1：基本除法（一）：整除與乘除互逆（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-05-DIV1'] = [
    function () { // T01 基本整除口算
      var d = H.ri(3, 9), q = H.ri(3, 9), n = d * q;
      return H.mkQ(1, 'Calcule : ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(n - d)],
        'Pense à la table de multiplication : ' + d + ' × ' + q + ' = ' + n + ', donc le quotient est ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 均分概念（把 N 個平均分給 k 人）
      var d = H.ri(3, 8), q = H.ri(4, 9), n = d * q;
      return H.mkQ(1, 'Décompose ' + n + ' bonbons partagés équitablement entre ' + d + ' enfants : combien de bonbons chacun reçoit-il ?',
        q + ' points', [(q + 1) + ' points', (n - d) + ' points', (q - 1) + ' points'],
        n + ' ÷ ' + d + ' = ' + q + ' points.', { mode: 'fill' });
    },
    function () { // T03 包含概念（每 k 個裝一袋，可裝幾袋）
      var per = H.ri(4, 9), bags = H.ri(3, 8), tot = per * bags;
      return H.mkQ(1, 'Il y a ' + tot + ' pommes ; si on en met ' + per + ' dans chaque sac, combien de sacs obtient-on exactement ?',
        bags + ' sacs', [per + ' sacs', (bags + 1) + ' sacs', (tot - per) + ' sacs'],
        tot + ' ÷ ' + per + ' = ' + bags + ' sacs.', { mode: 'fill' });
    },
    function () { // T04 乘除互逆寫出對應除法
      var a = H.ri(4, 9), b = H.ri(3, 8);
      while (a === b) b = (b % 8) + 2;
      var prod = a * b;
      return H.mkQ(1, 'D\'après la multiplication « ' + a + ' × ' + b + ' = ' + prod + ' », quelle division peut-on écrire ?',
        prod + ' ÷ ' + a + ' = ' + b,
        [a + ' ÷ ' + b + ' = ' + prod, prod + ' ÷ ' + a + ' = ' + a, b + ' ÷ ' + a + ' = ' + prod],
        'Le produit divisé par un facteur donne l\'autre facteur : ' + prod + ' ÷ ' + a + ' = ' + b + '。', { mode: 'mc' });
    },
    function () { // T05 辨認被除數、除數與商
      var d = H.ri(4, 8), q = H.ri(3, 7), n = d * q;
      return H.mkQ(1, 'Dans la division « ' + n + ' ÷ ' + d + ' = ' + q + ' », quels sont le diviseur et le quotient ?',
        'Le diviseur est ' + d + ', le quotient est ' + q,
        ['Le diviseur est ' + n + ', le quotient est ' + d, 'Le diviseur est ' + q + ', le quotient est ' + d, 'Le diviseur est ' + d + ', le quotient est ' + n],
        n + ' est le dividende, ' + d + ' est le diviseur, ' + q + ' est le quotient.', { mode: 'mc' });
    },
    function () { // T06 任何非零數除以自己等於 1
      var a = H.ri(4, 9);
      return H.mkQ(1, 'Calcule : ' + a + ' ÷ ' + a + ' =',
        '1', ['0', String(a), String(a * a)],
        'Décompose ' + a + ' objets partagés équitablement entre ' + a + ' personnes : chacun reçoit 1 objet !', { mode: 'fill' });
    },
    function () { // T07 任何數除以 1 等於自己
      var a = H.ri(5, 9);
      return H.mkQ(1, 'Calcule : ' + a + ' ÷ 1 =',
        String(a), ['1', '0', String(a - 1)],
        'Tout nombre divisé par 1 reste égal à lui-même ' + a + '。', { mode: 'fill' });
    },
    function () { // T08 0 除以非零數等於 0
      var d = H.ri(3, 9);
      return H.mkQ(1, 'Calcule : 0 ÷ ' + d + ' =',
        '0', [String(d), '1', String(d - 1)],
        'Il y a 0 bonbon dans une assiette vide ; partagés entre ' + d + ' personnes, chacun reçoit 0 bonbon.', { mode: 'fill' });
    },
    function () { // T09 求單價（總價 ÷ 件數）
      var q = H.ri(3, 8), p = H.ri(4, 9), tot = q * p;
      return H.mkQ(1, 'Pour l\'achat de ' + q + ' stylos identiques, on paie ' + tot + ' $. Quel est le prix d\'un stylo ?',
        p + ' €', [(p + 1) + ' €', (tot - q) + ' €', (p - 1) + ' €'],
        tot + ' ÷ ' + q + ' = ' + p + ' €.', { mode: 'fill' });
    },
    function () { // T10 連減幾次剛好減完變 0
      var d = H.ri(4, 9), q = H.ri(4, 8), n = d * q;
      return H.mkQ(1, 'En partant de ' + n + ' , si l\'on soustrait successivement ' + d + ', combien de fois faut-il soustraire pour arriver exactement à 0 ?',
        q + ' fois', [d + ' fois', (q + 1) + ' fois', (n - d) + ' fois'],
        'La division simplifie les soustractions répétées : ' + n + ' ÷ ' + d + ' = ' + q + ' fois.', { mode: 'fill' });
    },
    function () { // T11 求倍數（甲是乙的幾倍）
      var b = H.ri(3, 8), k = H.ri(3, 8), a = b * k;
      return H.mkQ(1, 'Dans le panier, il y a ' + a + ' oranges et ' + b + ' pommes. Le nombre d\'oranges est égal à combien de fois celui des pommes ?',
        k + ' fois', [(a - b) + ' fois', (k + 1) + ' fois', b + ' fois'],
        a + ' ÷ ' + b + ' = ' + k + ' fois.', { mode: 'fill' });
    },
    function () { // T12 每星期 7 天求幾星期
      var w = H.ri(3, 9), days = w * 7;
      return H.mkQ(1, days + ' jours équivalent à combien de semaines ?',
        w + ' semaines', [(w + 1) + ' semaines', (days - 7) + ' semaines', (w - 1) + ' semaines'],
        days + ' ÷ 7 = ' + w + ' semaines.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 未知被除數（□ ÷ a ＝ b）
      var a = H.ri(4, 9), b = H.ri(4, 9), x = a * b;
      return H.mkQ(2, 'Complète : □ ÷ ' + a + ' = ' + b + ', quel nombre doit-on écrire dans □ ? (Attention à ne pas diviser !)',
        String(x), [String(a + b), String(Math.abs(a - b) || 2), String(x + a)],
        'Dividende = diviseur × quotient = ' + a + ' × ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Pour trouver le dividende, il faut multiplier' });
    },
    function () { // T14 [陷阱] 未知除數（a ÷ □ ＝ b）
      var x = H.ri(3, 9), b = H.ri(4, 9), a = x * b;
      return H.mkQ(2, 'Complète : ' + a + ' ÷ □ = ' + b + '. Quel nombre faut-il écrire dans la case □ ?',
        String(x), [String(a - b), String(x + 1), String(b)],
        'Diviseur = dividende ÷ quotient = ' + a + ' ÷ ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Erreur : soustraire ou multiplier pour trouver le diviseur inconnu' });
    },
    function () { // T15 [陷阱] 隱藏人數「主角和 N 位朋友平分」！（漏計主角 1 人！）
      var name = H.pick(H.NAMES), friends = H.ri(3, 6), people = friends + 1, each = H.ri(4, 9), tot = people * each;
      return H.mkQ(2, name + ' et ' + friends + ' amis se partagent équitablement ' + tot + ' autocollants. Combien d\'autocollants chacun reçoit-il ?',
        each + ' autocollants', [Math.round(tot / friends) + ' autocollants', (each + 1) + ' autocollants', (tot - friends) + ' autocollants'],
        'Il y a au total ' + name + ' (1 personne) + ' + friends + ' amis = ' + people + ' personnes ! Chacun reçoit ' + tot + ' ÷ ' + people + ' = ' + each + ' autocollants.',
        { mode: 'fill', trap: 'Le personnage et N amis se partagent (diviseur = N + 1)' });
    },
    function () { // T16 [陷阱] 逆向倍數（甲是乙的 k 倍，知甲求乙）
      var k = H.ri(3, 8), b = H.ri(4, 9), a = k * b;
      return H.mkQ(2, 'Il y a ' + a + ' livres d\'histoires, ce qui représente ' + k + ' fois le nombre de bandes dessinées. Combien y a-t-il de bandes dessinées ?',
        b + ' livre(s)', [(a - k) + ' livre(s)', (a + k) + ' livre(s)', (b + 1) + ' livre(s)'],
        'Il y a plus de livres d\'histoires que de bandes dessinées ; pour trouver les bandes dessinées, il faut diviser : ' + a + ' ÷ ' + k + ' = ' + b + ' livres (avec « fois », attention à ne pas multiplier par erreur !).',
        { mode: 'fill', trap: 'Erreur : multiplier dans un problème inverse avec « fois »' });
    },
    function () { // T17 [陷阱] 0 不能作除數概念
      return H.mkQ(2, 'Laquelle de ces expressions a un sens et donne un résultat égal à 0 ?',
        '0 ÷ 6', ['6 ÷ 0', '6 ÷ 6', '6 − 0'],
        '0 peut être dividende (0 ÷ 6 = 0), mais 0 ne peut jamais être diviseur (6 ÷ 0 n\'a pas de sens) !',
        { mode: 'mc', trap: '0 ne peut jamais être diviseur' });
    },
    function () { // T18 [陷阱] 繩子對摺兩次變成 4 等份！
      var len = H.pick([20, 24, 28, 32, 36]), ans = len / 4;
      return H.mkQ(2, 'On plie en deux un ruban de ' + len + ' cm, puis on le plie encore une fois en deux (deux pliages au total), et on le coupe. Quelle est la longueur de chaque morceau en cm ?',
        ans + ' centimètres', [(len / 2) + ' centimètres', (len - 2) + ' centimètres', (ans + 2) + ' centimètres'],
        '1 pliage donne 2 morceaux, 2 pliages donnent 2 × 2 = 4 morceaux ! Chaque morceau mesure ' + len + ' ÷ 4 = ' + ans + ' cm (il ne faut pas diviser par 2 !).',
        { mode: 'fill', trap: 'Plier deux fois en deux donne 4 morceaux et non 2' });
    },
    function () { // T19 [高階] 先加總再平分（列式應用題）
      var d = H.ri(4, 7), each = H.ri(5, 9), tot = d * each;
      var a = H.ri(10, tot - 10), b = tot - a;
      return H.mkQ(3, '(Problème) Le maître a ' + a + ' pommes rouges et ' + b + ' pommes vertes. Il répartit toutes les pommes équitablement dans ' + d + ' assiettes. Combien de pommes y a-t-il dans chaque assiette ?',
        each + ' pommes', [tot + ' pommes', (each + 1) + ' pommes', (each - 1) + ' pommes'],
        'Total = ' + a + ' + ' + b + ' = ' + tot + ' pommes ; par assiette = ' + tot + ' ÷ ' + d + ' = ' + each + ' pommes.',
        { mode: 'word', trap: 'Problème en deux étapes : additionner puis partager' });
    },
    function () { // T20 [高階] 剪繩子刀數 vs 段數（剪 3 刀變 4 段！）
      var cuts = 3, segs = cuts + 1, each = H.ri(4, 9), tot = segs * each;
      return H.mkQ(3, '(Défi) On prend une baguette de bois de ' + tot + ' cm et on la scie régulièrement en donnant « ' + cuts + ' coups de scie ». Quelle est la longueur de chaque petit morceau en cm ? (Attention : ' + cuts + ' coups de scie donnent combien de morceaux ?)',
        each + ' centimètres', [Math.round(tot / cuts) + ' centimètres', (each + 1) + ' centimètres', (tot - cuts) + ' centimètres'],
        'Donner ' + cuts + ' coups de scie coupe la baguette en ' + cuts + ' + 1 = ' + segs + ' morceaux ! Chaque morceau mesure ' + tot + ' ÷ ' + segs + ' = ' + each + ' cm (ne divise surtout pas directement par ' + cuts + '!)。',
        { mode: 'word', trap: 'Nombre de morceaux = nombre de coups de scie + 1' });
    }
  ];

  // =========================================================================
  // 06. MATH-P2-06-DIV2：有餘數的除法（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-06-DIV2'] = [
    function () { // T01 基本有餘數除法
      var d = H.ri(4, 9), q = H.ri(3, 8), r = H.ri(1, d - 1), n = d * q + r;
      return H.mkQ(1, 'Calcule : ' + n + ' ÷ ' + d + ' = (écris le quotient et le reste)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), (q + 1) + ' … ' + r, q + ' … ' + (r === 1 ? 2 : r - 1)],
        d + ' × ' + q + ' = ' + (d * q) + ', reste ' + n + ' − ' + (d * q) + ' = ' + r + '(' + r + ' ＜ ' + d + ')。', { mode: 'fill' });
    },
    function () { // T02 餘數必小於除數（求最大餘數）
      var d = H.ri(4, 9);
      return H.mkQ(1, 'Dans la division avec reste « □ ÷ ' + d + ' = 6 … ★ », quel est le plus grand reste ★ possible ?',
        String(d - 1), [String(d), String(d + 1), '1'],
        'Le reste doit être plus petit que le diviseur, donc le reste maximal = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T03 辨別哪道有餘數除法算錯了（餘數大於或等於除數！）
      var d = 6;
      return H.mkQ(1, 'Laquelle de ces divisions avec reste est [FAUSSE] ?',
        '31 ÷ 6 = 4 … 7', ['31 ÷ 6 = 5 … 1', '29 ÷ 6 = 4 … 5', '25 ÷ 6 = 4 … 1'],
        'Dans 31 ÷ 6 = 4 … 7, le reste 7 est plus grand que le diviseur 6 : le quotient est trop petit (le quotient devrait être 5, reste 1) !', { mode: 'mc' });
    },
    function () { // T04 均分問餘下幾個
      var d = H.ri(4, 8), q = H.ri(4, 8), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Décompose ' + n + ' billes sont partagées équitablement entre ' + d + ' enfants. Une fois que chacun a reçu ' + q + ' billes, combien en reste-t-il ?',
        r + ' points', [q + ' points', (d - r) + ' points', (r + 1) + ' points'],
        n + ' ÷ ' + d + ' = ' + q + ' … ' + r + ', il en reste ' + r + ' points.', { mode: 'fill' });
    },
    function () { // T05 裝袋問可裝滿幾袋、餘幾個
      var per = H.ri(5, 9), q = H.ri(4, 8), r = H.ri(1, per - 1), n = per * q + r;
      return H.mkQ(1, 'Il y a ' + n + ' oranges. Si on met ' + per + ' oranges par sac, combien de sacs pleins peut-on faire au maximum ? Combien en reste-t-il ?',
        q + ' sacs, reste ' + r + ' pommes', [r + ' sacs, reste ' + q + ' pommes', (q + 1) + ' sacs, reste 0', (q - 1) + ' sacs, reste ' + (r + per) + ' pommes'],
        n + ' ÷ ' + per + ' = ' + q + ' (sacs) … ' + r + ' (oranges).', { mode: 'mc' });
    },
    function () { // T06 驗算求被除數（除數 × 商 ＋ 餘數）
      var d = H.ri(4, 9), q = H.ri(4, 8), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Un nombre divisé par ' + d + ', le quotient est ' + q + ', le reste est ' + r + '. Quel est ce nombre ?',
        String(n), [String(d * q), String(d * q - r), String(d * (q + 1))],
        'Dividende = ' + d + ' × ' + q + ' + ' + r + ' = ' + (d * q) + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T07 一星期 7 天換算幾星期餘幾天
      var w = H.ri(3, 6), r = H.ri(2, 6), days = w * 7 + r;
      return H.mkQ(1, days + ' jours équivalent à combien de semaines et combien de jours ?',
        w + ' semaines et ' + r + ' jours', [(w + 1) + ' semaines et ' + r + ' jours', r + ' semaines et ' + w + ' jours', w + ' semaines et ' + (7 - r) + ' jours'],
        days + ' ÷ 7 = ' + w + ' … ' + r + '。', { mode: 'mc' });
    },
    function () { // T08 判斷哪個數除以某數沒有餘數
      var d = H.pick([6, 7, 8, 9]), good = d * H.ri(4, 8);
      return H.mkQ(1, 'Lequel de ces nombres, divisé par ' + d + ' , n\'a « aucun reste » ?',
        String(good), [String(good + 1), String(good + 3), String(good - 2)],
        good + ' ÷ ' + d + ' = ' + (good / d) + ', la division tombe juste sans reste.', { mode: 'mc' });
    },
    function () { // T09 除數的最小值（已知餘數是 r，除數最少是 r ＋ 1）
      var r = H.ri(4, 7);
      return H.mkQ(1, 'Dans « □ ÷ ▲ = 5 … ' + r + ' », quelle est la [plus petite] valeur possible pour le diviseur ▲ ?',
        String(r + 1), [String(r), String(r - 1), '1'],
        'Le diviseur doit être supérieur au reste ' + r + ', donc le diviseur est au minimum ' + r + ' + 1 = ' + (r + 1) + '!', { mode: 'fill' });
    },
    function () { // T10 雙數與單數除以 2 的餘數
      var odd = H.ri(11, 39) * 2 + 1;
      return H.mkQ(1, 'Si l\'on divise n\'importe quel « nombre impair » (par exemple ' + odd + ') par 2, quel est toujours le reste ?',
        '1', ['0', '2', '3'],
        'Un nombre pair divisé par 2 donne un reste de 0 ; un nombre impair divisé par 2 donne toujours un reste de 1.', { mode: 'mc' });
    },
    function () { // T11 括號最大填幾（□ × d ＜ n）
      var d = H.ri(5, 9), q = H.ri(4, 8), n = d * q + H.ri(1, d - 1);
      return H.mkQ(1, 'Quel est le plus grand nombre entier à mettre dans □ pour que « □ × ' + d + ' ＜ ' + n + ' » soit vrai ?',
        String(q), [String(q + 1), String(q - 1), String(d)],
        q + ' × ' + d + ' = ' + (d * q) + ' ＜ ' + n + ', tandis que ' + (q + 1) + ' × ' + d + ' = ' + (d * (q + 1)) + ' ＞ ' + n + ', donc le plus grand nombre est ' + q + '。', { mode: 'fill' });
    },
    function () { // T12 買貼紙最多買幾張、餘幾元
      var p = H.ri(6, 9), q = H.ri(4, 7), r = H.ri(2, p - 1), money = p * q + r;
      return H.mkQ(1, 'Chaque autocollant coûte ' + p + ' $. Chloé a ' + money + ' $. Combien d\'autocollants peut-elle acheter au maximum ? Combien d\'argent lui reste-t-il ?',
        q + ' autocollants, reste ' + r + ' €', [(q + 1) + ' autocollants, reste 0 $', r + ' autocollants, reste ' + q + ' €', q + ' autocollants, reste ' + (p - r) + ' €'],
        money + ' ÷ ' + p + ' = ' + q + ' (autocollants) … ' + r + ' ($).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 進一法（「最少需要」多少架車／張枱！）
      var cap = H.ri(4, 7), full = H.ri(4, 8), r = H.ri(1, cap - 1), people = cap * full + r;
      return H.mkQ(2, 'Il y a ' + people + ' enfants prennent le taxi pour aller au parc. Chaque taxi peut accueillir au maximum ' + cap + ' personnes. Combien de taxis faut-il au minimum ?',
        (full + 1) + ' taxis', [full + ' taxis', (full + 2) + ' taxis', r + ' taxis'],
        people + ' ÷ ' + cap + ' = ' + full + ' (taxis) … ' + r + ' (personnes) ; les ' + r + ' personnes restantes ont besoin d\'un taxi de plus (arrondi au supérieur), donc il faut au minimum ' + (full + 1) + ' taxis !',
        { mode: 'fill', trap: 'Arrondi au supérieur avec reste (minimum nécessaire)' });
    },
    function () { // T14 [陷阱] 去尾法（「最多可買／可紮」）
      var need = H.ri(5, 8), q = H.ri(4, 8), r = H.ri(2, need - 1), tot = need * q + r;
      return H.mkQ(2, 'Il faut ' + need + ' fleurs pour faire un bouquet. Le fleuriste a ' + tot + ' fleurs. Combien de bouquets complets peut-il faire au maximum ?',
        q + ' bouquets', [(q + 1) + ' bouquets', r + ' bouquets', (q - 1) + ' bouquets'],
        tot + ' ÷ ' + need + ' = ' + q + ' (bouquets) … ' + r + ' (fleurs) ; les ' + r + ' fleurs restantes ne suffisent pas pour faire 1 bouquet (on ignore le reste), donc on peut en faire au maximum ' + q + ' bouquets !',
        { mode: 'fill', trap: 'Troncature du reste (maximum possible)' });
    },
    function () { // T15 [陷阱] 最少加多少個才剛好分完沒有餘數（除數 － 餘數！）
      var d = H.ri(5, 8), q = H.ri(4, 7), r = H.ri(1, d - 2), tot = d * q + r, add = d - r;
      return H.mkQ(2, 'Le maître a ' + tot + ' bonbons et veut les partager équitablement entre ' + d + ' élèves sans reste. Combien de bonbons au minimum l\'enseignant doit-il « acheter en plus » ?',
        add + ' points', [r + ' points', d + ' points', (add + d) + ' points'],
        tot + ' ÷ ' + d + ' = ' + q + ' … ' + r + '; il y a déjà un reste de ' + r + ' bonbons, en acheter ' + d + ' − ' + r + ' = ' + add + ' de plus suffit juste pour faire un tour de distribution supplémentaire !',
        { mode: 'fill', trap: 'Compléter le reste (diviseur moins reste)' });
    },
    function () { // T16 [陷阱] 最少拿走多少個才剛好分完（等於餘數 r！）
      var d = H.ri(5, 9), q = H.ri(4, 8), r = H.ri(2, d - 1), tot = d * q + r;
      return H.mkQ(2, 'Une boîte contient ' + tot + ' biscuits, mis en paquets de ' + d + ' biscuits chacun. Combien de biscuits au minimum faut-il « retirer » pour que le reste remplisse exactement un nombre entier de paquets ?',
        r + ' biscuits', [(d - r) + ' biscuits', q + ' biscuits', d + ' biscuits'],
        tot + ' ÷ ' + d + ' = ' + q + ' … ' + r + '; en retirant le reste en trop de ' + r + ' biscuits, la division tombe juste !',
        { mode: 'fill', trap: 'Distinguer ce qu\'on retire (le reste) de ce qu\'on ajoute (diviseur moins reste)' });
    },
    function () { // T17 [陷阱] 同時求「最大被除數」（餘數取 d－1！）
      var d = H.ri(5, 8), q = H.ri(4, 7), maxR = d - 1, maxN = d * q + maxR;
      return H.mkQ(2, 'Dans « □ ÷ ' + d + ' = ' + q + ' … ★ », quelle est la PLUS GRANDE valeur possible du dividende □ ?',
        String(maxN), [String(d * q), String(d * q + 1), String(d * q + d)],
        'Pour que le dividende soit maximal, le reste doit prendre sa valeur maximale (' + d + ' − 1) = ' + maxR + ': □ = ' + d + ' × ' + q + ' + ' + maxR + ' = ' + maxN + '!',
        { mode: 'fill', trap: 'Le dividende maximal nécessite le reste maximal d − 1' });
    },
    function () { // T18 [陷阱] 週期規律彩旗（紅、黃、藍、綠 4 色循環，第 N 面是甚麼色！）
      var colors = ['Rouge', 'Jaune', 'Bleu', 'Vert'];
      var n = H.pick([17, 18, 19, 22, 23, 25, 26]);
      var r = n % 4;
      var ans = colors[r === 0 ? 3 : r - 1];
      return H.mkQ(2, 'Les fanions de la salle suivent un motif répété de 4 couleurs « rouge, jaune, bleu, vert, rouge, jaune, bleu, vert… ». De quelle couleur est le ' + n + ' e fanion ?',
        ans, colors.filter(function (c) { return c !== ans; }),
        'Par groupes de 4 fanions : ' + n + ' ÷ 4 = ' + Math.floor(n / 4) + ' groupes et un reste de ' + r + ' fanions ; un reste de ' + r + ' correspond au rang ' + (r || 4) + ' de chaque groupe — ' + ans + '!',
        { mode: 'mc', trap: 'Problème périodique : utiliser le reste pour trouver la position' });
    },
    function () { // T19 [高階] 週期剛好整除（餘數為 0 代表該組最後一個！）
      var colors = ['Perle rouge', 'Perle jaune', 'Perle bleue', 'Perle blanche', 'Perle verte'];
      var n = H.pick([20, 25, 30, 35]);
      return H.mkQ(3, '(Défi) Un bracelet est enfilé en répétant des séries de 5 perles « rouge, jaune, bleu, blanc, vert ». De quelle couleur est la perle n° ' + n + ' ? (Attention : il n\'y a pas de reste !)',
        'Perle verte', ['Perle rouge', 'Perle jaune', 'Perle blanche'],
        n + ' ÷ 5 = ' + (n / 5) + ' groupes exactement sans reste, ce qui signifie que c\'est la DERNIÈRE perle du groupe n° ' + (n / 5) + ' — une perle verte (attention à ne pas répondre la 1re perle rouge !).',
        { mode: 'mc', trap: 'Division exacte dans un cycle (reste 0) correspond au dernier élément du groupe' });
    },
    function () { // T20 [高階] 兩步除法進一法（先算總人數再租船，列式應用題）
      var boys = H.ri(14, 19), girls = H.ri(13, 18), tot = boys + girls, cap = 6;
      if (tot % cap === 0) girls += 1;
      tot = boys + girls;
      var boats = Math.ceil(tot / cap);
      return H.mkQ(3, '(Problème avec calcul) La classe 2A compte ' + boys + ' garçons et ' + girls + ' filles qui vont faire du bateau ; chaque barque peut transporter au maximum ' + cap + ' personnes. Combien de barques au minimum la classe doit-elle louer ?',
        boats + ' barques', [Math.floor(tot / cap) + ' barques', (boats + 1) + ' barques', (tot % cap) + ' barques'],
        'Nombre total de personnes = ' + boys + ' + ' + girls + ' = ' + tot + ' élèves ; ' + tot + ' ÷ ' + cap + ' = ' + Math.floor(tot / cap) + ' (barques) … ' + (tot % cap) + ' (élèves) ; en arrondissant au supérieur, il faut au minimum ' + boats + ' barques.',
        { mode: 'word', trap: 'Additionner d\'abord le nombre d\'élèves puis arrondir au supérieur pour louer les barques' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['fr'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 07. MATH-P2-07-NUM4D：四位數的認識（20 種題型，附 4 柱算柱 SVG！）
  // =========================================================================
  B.P2['MATH-P2-07-NUM4D'] = [
    function () { // T01 看四柱算柱寫四位數（附 SVG）
      var d = [H.ri(1, 6), H.ri(0, 5), H.ri(1, 6), H.ri(0, 6)];
      var num = d[0] * 1000 + d[1] * 100 + d[2] * 10 + d[3];
      return H.mkQ(1, 'Observe les perles sur l\'abaque ci-contre et écris le nombre à quatre chiffres qu\'il représente :',
        String(num), [String(num + 100), String(num - 10), String(d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0])],
        'milliers ' + d[0] + ', centaines ' + d[1] + ', dizaines ' + d[2] + ', unités ' + d[3] + ', ce qui s\'écrit ' + num + '。',
        { mode: 'fill', svg: H.SVG2.abacus(d, ['mille', 'cent', 'Dizaines', 'Unités']) });
    },
    function () { // T02 中間有一個零的讀法
      var pack = H.pick([
        ['3 045', 'trois mille quarante-cinq', 'trois mille quatre cent cinq', 'trois mille quatre-cinq', 'trois cent quarante-cinq'],
        ['5 208', 'cinq mille deux cent huit', 'cinq mille vingt-huit', 'cinq mille zéro deux cent huit', 'cinq mille deux cent quatre-vingts'],
        ['7 060', 'sept mille soixante', 'sept cent soixante', 'sept mille six', 'sept mille six cents']
      ]);
      return H.mkQ(1, 'Pour le nombre à quatre chiffres « ' + pack[0] + ' » en toutes lettres (en français) :',
        pack[1], [pack[2], pack[3], pack[4]],
        'Les zéros au milieu se lisent « zéro » et les zéros finaux ne se lisent pas ; cela se lit « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中間連續兩個零（只讀一個「零」！）
      var pack = H.pick([
        ['4 006', 'quatre mille six', 'quatre mille zéro zéro six', 'quatre mille soixante', 'quatre mille six cents'],
        ['6 009', 'six mille neuf', 'six mille zéro zéro neuf', 'six mille quatre-vingt-dix', 'six cent neuf'],
        ['8 003', 'huit mille trois', 'huit mille zéro zéro trois', 'huit mille trente', 'huit mille trois cents']
      ]);
      return H.mkQ(1, 'Pour le nombre à quatre chiffres « ' + pack[0] + ' » en toutes lettres (en français) :',
        pack[1], [pack[2], pack[3], pack[4]],
        'Deux zéros consécutifs au milieu ne se lisent qu\'une fois « zéro » ; cela se lit « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T04 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['deux mille cinquante', '2 050', '2 500', '2 005', '250'],
        ['cinq mille trois cent quatre', '5 304', '5 340', '5 034', '534'],
        ['neuf mille huit', '9 008', '9 080', '9 800', '908']
      ]);
      return H.mkQ(1, 'Écris « ' + pack[0] + ' » en chiffres arabes :',
        pack[1], [pack[2], pack[3], pack[4]],
        'En alignant les quatre rangs (milliers, centaines, dizaines, unités) et en complétant par 0, on obtient ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T05 指出千位數字
      var a = H.ri(2, 9), b = (a % 9) + 1;
      var num = a * 1000 + b * 100 + 35;
      return H.mkQ(1, 'Parmi les quatre nombres « ' + num + ' », quelle est la valeur représentée par le chiffre « ' + a + ' » correspond à quel rang ?',
        'Milliers', ['Centaines', 'Dizaines', 'dizaines de mille'],
        'En partant de la droite, le 4e chiffre est celui des milliers ; ' + a + ' représente ' + (a * 1000) + '。', { mode: 'fill' });
    },
    function () { // T06 指出百位數字的數值
      var a = H.ri(2, 8), b = (a % 8) + 1;
      var num = a * 1000 + b * 100 + 42;
      return H.mkQ(1, 'Parmi les quatre nombres « ' + num + ' », quelle est la valeur représentée par le chiffre « ' + b + ' » représente quelle valeur ?',
        String(b * 100), [String(b), String(b * 10), String(b * 1000)],
        b + ' est au rang des centaines et représente ' + (b * 100) + '。', { mode: 'fill' });
    },
    function () { // T07 展開式合成四位數
      var th = H.ri(2, 8), t = H.ri(2, 9), u = H.ri(1, 9), ans = th * 1000 + t * 10 + u;
      return H.mkQ(1, 'Calcule : ' + (th * 1000) + ' + ' + (t * 10) + ' + ' + u + ' =',
        String(ans), [String(th * 1000 + t * 100 + u), String(th * 100 + t * 10 + u), String(ans + 100)],
        'Il n\'y a pas de chiffre aux centaines, on complète avec 0, ce qui donne ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 四位數大小比較
      var th = H.ri(3, 8), a = th * 1000 + 890, b = th * 1000 + 901;
      return H.mkQ(1, 'Compare « ' + a + ' » et « ' + b + ' », lequel est le plus grand ?',
        String(b), [String(a), 'Ils sont égaux', 'Impossible de comparer'],
        'Le chiffre des milliers est identique, aux centaines 9 > 8, donc ' + b + ' est plus grand.', { mode: 'mc' });
    },
    function () { // T09 每 500 一數
      var start = H.pick([1500, 2000, 3500, 4000]);
      return H.mkQ(1, 'Compter en suivant la règle : ' + start + ', ' + (start + 500) + ', ' + (start + 1000) + ', □ ; quel nombre doit remplacer □ ?',
        String(start + 1500), [String(start + 1050), String(start + 2000), String(start + 1100)],
        'Ajouter 500 à chaque fois : ' + (start + 1000) + ' + 500 = ' + (start + 1500) + '。', { mode: 'fill' });
    },
    function () { // T10 1000 等於多少個 100／200／500
      var unit = H.pick([100, 200, 250, 500]), cnt = 1000 / unit;
      return H.mkQ(1, 'Combien de « ' + unit + ' » réunis donnent exactement 1 000 ?',
        cnt + ' pommes', [(cnt * 2) + ' pommes', (cnt + 1) + ' pommes', (cnt === 10 ? 100 : 10) + ' pommes'],
        unit + ' × ' + cnt + ' = 1 000。', { mode: 'fill' });
    },
    function () { // T11 最大四位數與最小四位數
      return H.mkQ(1, 'De combien le « plus petit nombre à quatre chiffres » dépasse-t-il le « plus grand nombre à trois chiffres » ?',
        '1', ['10', '100', '1 000'],
        '1 000 − 999 = 1。', { mode: 'fill' });
    },
    function () { // T12 由幾個一千和幾個十組成
      var th = H.ri(3, 8), t = H.ri(2, 9), ans = th * 1000 + t * 10;
      return H.mkQ(1, 'est formé de ' + th + ' milliers et ' + t + ' dizaines forment quel nombre ?',
        String(ans), [String(th * 1000 + t * 100), String(th * 1000 + t), String(th * 100 + t * 10)],
        (th * 1000) + ' + ' + (t * 10) + ' = ' + ans + ' (on met 0 aux centaines et aux unités).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 哪個四位數「一個零都不用讀」？
      return H.mkQ(2, 'Lequel des nombres à quatre chiffres suivants n\'a besoin d\'aucun « zéro » lorsqu\'on le lit en chiffres chinois ?',
        '3 400', ['3 040', '3 404', '3 004'],
        'Les deux 0 de 3 400 sont à la fin et ne se prononcent pas (on lit « trois mille quatre cents ») ; les trois autres nombres ont un 0 au milieu qui se lit « zéro » !',
        { mode: 'mc', trap: 'Zéros finaux muets, zéros au milieu prononcés' });
    },
    function () { // T14 [陷阱] 數字卡含 0 組最小四位數（0 不可放千位！）
      return H.mkQ(2, 'En utilisant les cartes-chiffres « 0, 3, 6, 8 » une seule fois chacune, quel est le PLUS PETIT nombre à quatre chiffres qu\'on peut former ?',
        '3 068', ['0 368', '3 608', '3 680'],
        'On ne peut pas mettre 0 aux milliers : on place d\'abord le plus petit chiffre non nul 3, puis 0 aux centaines, et les autres du plus petit au plus grand pour obtenir 3 068 !',
        { mode: 'fill', trap: 'Pour former le plus petit nombre à 4 chiffres, le chiffre des milliers ne peut pas être 0' });
    },
    function () { // T15 [陷阱] 數字卡組最大四位雙數
      return H.mkQ(2, 'En utilisant les cartes-chiffres « 1, 4, 7, 9 » une seule fois chacune, quel est le PLUS GRAND nombre pair à quatre chiffres qu\'on peut former ?',
        '9 714', ['9 741', '9 471', '7 914'],
        'Pour un nombre pair, le chiffre pair 4 doit être aux unités ; les autres (9, 7, 1) vont du plus grand au plus petit aux rangs supérieurs, soit 9 714 (9 741 est impair !).',
        { mode: 'fill', trap: 'Pour le plus grand nombre pair, il faut placer un chiffre pair aux unités' });
    },
    function () { // T16 [陷阱] 跨千位倒數（如 5002 倒數 4 個數 ＝ 4998！）
      var th = H.ri(3, 8), start = th * 1000 + 2, ans = start - 4;
      return H.mkQ(2, 'En partant de « ' + start + ' », en comptant à rebours 4 fois de 1 en 1, quel nombre atteint-on ?',
        String(ans), [String((th - 1) * 1000 + 989), String(th * 1000 - 2 + 100), String(start + 4)],
        start + ' → ' + (start - 1) + ' → ' + (th * 1000) + ' → ' + (th * 1000 - 1) + ' → ' + ans + '。',
        { mode: 'fill', trap: 'Compter à rebours en franchissant le millier avec retenues successives' });
    },
    function () { // T17 [陷阱] 四位數排序（由小至大，全對才給分）
      return H.mkQ(2, 'Range « 4 080, 4 008, 4 800, 4 088 » du PLUS PETIT au PLUS GRAND (tout doit être juste) :',
        '4 008 ＜ 4 080 ＜ 4 088 ＜ 4 800',
        ['4 080 ＜ 4 008 ＜ 4 088 ＜ 4 800', '4 008 ＜ 4 088 ＜ 4 080 ＜ 4 800', '4 800 ＞ 4 088 ＞ 4 080 ＞ 4 008'],
        'Comparer d\'abord les centaines, puis les dizaines et les unités : 4 008 < 4 080 < 4 088 < 4 800.',
        { mode: 'mc', trap: 'Comparer et ranger des nombres à quatre chiffres contenant plusieurs zéros' });
    },
    function () { // T18 [陷阱] 某數裏面共有多少個「100」（如 3 400 有 34 個 100！）
      var h = H.ri(23, 68), num = h * 100;
      return H.mkQ(2, 'Pour « ' + num + ' », combien de « 100 » y a-t-il AU TOTAL ?',
        h + ' pommes', [(h % 10) + ' pommes', Math.floor(h / 10) + ' pommes', (h * 10) + ' pommes'],
        'Chaque millier (1 000) contient 10 centaines (100), donc ' + num + ' contient au total ' + h + ' paquets de 100 (ne pas regarder seulement le chiffre des centaines !).',
        { mode: 'fill', trap: 'Regarder seulement le chiffre des centaines en oubliant celles contenues dans les milliers' });
    },
    function () { // T19 [高階] 算柱放 5 粒珠表示最大與最小四位數之差
      return H.mkQ(3, '(Défi) Sur un abaque à quatre tiges (milliers, centaines, dizaines, unités), en plaçant toutes les 5 perles, quels sont respectivement le « plus grand nombre à quatre chiffres » et le « plus petit nombre à quatre chiffres » qu\'on peut représenter ?',
        'Max. 5 000, min. 1 004', ['Max. 5 000, min. 1 040', 'Max. 5 555, min. 1 004', 'Max. 4 100, min. 1 004'],
        'Mettre toutes les perles aux milliers donne le maximum 5 000 ; garder 1 perle aux milliers et mettre les 4 autres aux unités donne le minimum 1 004 !',
        { mode: 'mc', trap: 'Former le plus grand et le plus petit nombre à 4 chiffres sur un abaque avec un nombre fixe de perles' });
    },
    function () { // T20 [高階] 四張數字卡組最接近 6000 的數
      return H.mkQ(3, '(Défi) En utilisant les cartes-chiffres « 1, 5, 8, 9 » une seule fois chacune, quel est le nombre à quatre chiffres le PLUS PROCHE de 6 000 qu\'on peut former ?',
        '5 981', ['5 891', '8 159', '5 918'],
        '5 981 n\'est qu\'à 19 de 6 000 ; c\'est le plus proche de 6 000 parmi toutes les combinaisons !',
        { mode: 'mc', trap: 'Pour être le plus proche de 6 000, il faut utiliser 5 9XX aussi grand que possible' });
    }
  ];

  // =========================================================================
  // 08. MATH-P2-08-METER：米（m）與厘米（cm）換算（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-08-METER'] = [
    function () { // T01 米化厘米（1 m ＝ 100 cm）
      var m = H.ri(2, 9);
      return H.mkQ(1, m + ' mètres (m) valent combien de centimètres (cm) ?',
        (m * 100) + ' cm', [(m * 10) + ' cm', (m * 1000) + ' cm', m + ' cm'],
        '1 m = 100 cm, donc ' + m + ' m = ' + (m * 100) + ' cm。', { mode: 'fill' });
    },
    function () { // T02 厘米化米（整百）
      var m = H.ri(3, 9);
      return H.mkQ(1, (m * 100) + ' centimètres (cm) valent combien de mètres (m) ?',
        m + ' m', [(m * 10) + ' m', (m * 100) + ' m', (m + 1) + ' m'],
        'Chaque 100 cm vaut 1 m, donc ' + (m * 100) + ' cm = ' + m + ' m.', { mode: 'fill' });
    },
    function () { // T03 複名數化厘米（X m Y cm）
      var m = H.ri(1, 5), cm = H.ri(15, 85), tot = m * 100 + cm;
      return H.mkQ(1, '"' + m + ' m ' + cm + ' cm » valent combien de centimètres (cm) ?',
        tot + ' centimètres', [(m * 10 + cm) + ' centimètres', (m + cm) + ' centimètres', (tot + 10) + ' centimètres'],
        m + ' m = ' + (m * 100) + ' cm, plus ' + cm + ' cm = ' + tot + ' centimètres.', { mode: 'fill' });
    },
    function () { // T04 厘米化複名數（m 和 cm）
      var m = H.ri(2, 6), cm = H.ri(12, 88), tot = m * 100 + cm;
      return H.mkQ(1, tot + ' cm valent combien de mètres et combien de centimètres ?',
        m + ' m ' + cm + ' centimètres', [cm + ' m ' + m + ' centimètres', (m * 10) + ' m ' + cm + ' centimètres', (m + 1) + ' m ' + cm + ' centimètres'],
        tot + ' cm = ' + (m * 100) + ' cm + ' + cm + ' cm = ' + m + ' m ' + cm + ' centimètres.', { mode: 'mc' });
    },
    function () { // T05 選擇合適長度單位（米或厘米）
      var pack = H.pick([
        ['La longueur d\'un crayon (environ 16 unités)', 'centimètre (cm)', 'mètre (m)', 'gramme (g)', 'litre (L)'],
        ['La longueur du tableau de la classe (environ 4 unités)', 'mètre (m)', 'centimètre (cm)', 'kilogramme (kg)', 'millilitre (mL)'],
        ['La hauteur d\'un bus à impériale (environ 4 unités)', 'mètre (m)', 'centimètre (cm)', 'gramme (g)', 'minute'],
        ['La largeur d\'un livre d\'histoires (environ 18 unités)', 'centimètre (cm)', 'mètre (m)', 'kilogramme (kg)', 'heures']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' », quelle unité de longueur convient le mieux pour compléter la parenthèse ?',
        pack[1], [pack[2], pack[3], pack[4]],
        'On utilise les centimètres (cm) pour les objets courts ; les mètres (m) pour un tableau noir, un bus, un mât ou une piscine.', { mode: 'mc' });
    },
    function () { // T06 半米等於多少厘米
      return H.mkQ(1, 'À combien de centimètres équivaut un « demi-mètre » ?',
        '50 cm', ['5 cm', '500 cm', '10 cm'],
        '1 m = 100 cm, donc un demi-mètre = 100 ÷ 2 = 50 cm.', { mode: 'fill' });
    },
    function () { // T07 兩段繩子相加（厘米進位成米）
      var a = H.pick([60, 70, 80]), b = H.pick([50, 60, 70]), tot = a + b;
      return H.mkQ(1, 'La corde rouge mesure ' + a + ' cm, la corde bleue mesure ' + b + ' cm. Quelle est la longueur totale des deux cordes en mètres et centimètres ?',
        '1 m ' + (tot - 100) + ' centimètres', ['1 m ' + tot + ' centimètres', '2 m ' + (tot - 100) + ' centimètres', (tot - 100) + ' centimètres'],
        a + ' + ' + b + ' = ' + tot + ' cm = 1 m ' + (tot - 100) + ' centimètres.', { mode: 'mc' });
    },
    function () { // T08 1 米減去若干厘米
      var cut = H.ri(25, 78), rem = 100 - cut;
      return H.mkQ(1, 'D\'un ruban de 1 m, on coupe ' + cut + ' cm. Combien de centimètres reste-t-il ?',
        rem + ' centimètres', [(cut - 1) + ' centimètres', (rem + 10) + ' centimètres', (100 + cut) + ' centimètres'],
        '1 m = 100 cm ; 100 - ' + cut + ' = ' + rem + ' centimètres.', { mode: 'fill' });
    },
    function () { // T09 身高比較（1 米 35 厘米 vs 128 厘米）
      var h1 = 135, h2 = 128, diff = h1 - h2;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' mesure 1 m 35 cm et ' + p[1] + ' mesure 128 cm. Qui est le plus grand, et de combien de cm ?',
        p[0] + ' est plus grand(e) de ' + diff + ' centimètres', [p[1] + ' est plus grand(e) de ' + diff + ' centimètres', p[0] + ' est plus grand(e) de 17 cm', 'Les deux mesurent la même taille'],
        '1 m 35 cm = 135 cm > 128 cm, soit plus grand(e) de 135 - 128 = ' + diff + ' centimètres.', { mode: 'mc' });
    },
    function () { // T10 量度工具配對（米尺／滾輪／軟尺）
      return H.mkQ(1, 'Quel instrument est le plus pratique pour mesurer la longueur de la piste de la cour d\'école ?',
        'Roue de mesure (ou décamètre)', ['Règle courte de 15 cm', 'Équerre', 'Balance'],
        'Les longues distances se mesurent avec une roue de mesure ou un décamètre.', { mode: 'mc' });
    },
    function () { // T11 連續相加達 2 米
      var a = H.pick([60, 75, 85]), b = H.pick([55, 65, 75]), need = 200 - a - b;
      return H.mkQ(1, 'La corde A mesure ' + a + ' cm et la corde B mesure ' + b + ' cm. Quelle doit être la longueur en cm d\'une corde C pour que les trois fassent exactement 2 m ?',
        need + ' cm', [(100 - a > 0 ? 100 - a : need + 20) + ' cm', (a + b) + ' cm', (need + 100) + ' cm'],
        '2 m = 200 cm ; 200 - ' + a + ' − ' + b + ' = ' + need + ' cm。', { mode: 'fill' });
    },
    function () { // T12 每步長 50 cm 走幾步是 3 米
      var m = H.pick([2, 3, 4]), steps = (m * 100) / 50;
      return H.mkQ(1, 'Chaque pas de Léo mesure 50 cm. Combien de pas doit-il faire pour parcourir exactement ' + m + ' m ?',
        steps + ' pas', [m + ' pas', (steps * 2) + ' pas', (steps + 1) + ' pas'],
        m + ' m = ' + (m * 100) + ' cm ; ' + (m * 100) + ' ÷ 50 = ' + steps + ' pas.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 中間補零陷阱（2 米 5 厘米 ＝ 205 厘米，不是 25 厘米或 250 厘米！）
      var m = H.ri(2, 6), cm = H.ri(3, 9), tot = m * 100 + cm;
      return H.mkQ(2, '"' + m + ' m ' + cm + ' cm » vaut combien de centimètres ? (Attention au 0 des dizaines !)',
        tot + ' centimètres', [(m * 10 + cm) + ' centimètres', (m * 100 + cm * 10) + ' centimètres', (m + cm) + ' centimètres'],
        m + ' m = ' + (m * 100) + ' cm, plus ' + cm + ' cm = ' + tot + ' cm (et non ' + (m * 10 + cm) + ' ou ' + (m * 100 + cm * 10) + ' cm !).',
        { mode: 'fill', trap: 'Oubli du 0 aux dizaines lors de la conversion m en cm' });
    },
    function () { // T14 [陷阱] 比較「3 米 8 厘米」與「380 厘米」！
      var m = H.ri(2, 5), cm = H.ri(4, 9);
      var v1 = m * 100 + cm, v2 = m * 100 + cm * 10;
      return H.mkQ(2, 'Compare « ' + m + ' m ' + cm + ' cm » et « ' + v2 + ' cm », lequel est le plus long ?',
        v2 + ' cm est plus long', ['Les deux ont la même longueur', m + ' m ' + cm + ' cm est plus long', 'Impossible de comparer'],
        m + ' m ' + cm + ' cm = ' + v1 + ' cm < ' + v2 + ' centimètres !',
        { mode: 'mc', trap: 'Confusion de X m Y cm avec XY0 cm' });
    },
    function () { // T15 [陷阱] 混合單位排序（由短至長，全對才給分）
      return H.mkQ(2, 'Rangez « 2 m 5 cm, 250 cm, 198 cm, 3 m » du 【plus court au plus long】 (tout juste requis) :',
        '198 cm < 2 m 5 cm < 250 cm < 3 m',
        ['198 cm < 250 cm < 2 m 5 cm < 3 m', '2 m 5 cm < 198 cm < 250 cm < 3 m', '3 m < 250 cm < 2 m 5 cm < 198 cm'],
        'Tout en cm : 198 cm < 205 cm < 250 cm < 300 cm.',
        { mode: 'mc', trap: 'Classement mixte de mètres et centimètres' });
    },
    function () { // T16 [陷阱] 單位不統一減法（2 米 － 65 厘米）
      var m = H.ri(2, 4), cut = H.ri(45, 85), rem = m * 100 - cut;
      return H.mkQ(2, 'Un tissu mesure ' + m + ' m. On en coupe ' + cut + ' cm pour du bricolage. Combien de « cm » reste-t-il ?',
        rem + ' centimètres', [(cut - m) + ' centimètres', (rem + 100) + ' centimètres', (m * 10 - cut > 0 ? m * 10 - cut : rem - 100) + ' centimètres'],
        m + ' m = ' + (m * 100) + ' cm ; ' + (m * 100) + ' − ' + cut + ' = ' + rem + ' centimètres.',
        { mode: 'fill', trap: 'Soustraction directe de m et cm sans conversion' });
    },
    function () { // T17 [陷阱] 逆向比較身高（「甲比乙矮 14 cm，知甲求乙」）
      var a = H.ri(115, 132), diff = H.ri(9, 16), b = a + diff;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' Hauteur ' + a + ' cm ; par rapport à ' + p[1] + ', il/elle est « plus petit(e) » de ' + diff + ' centimètres. ' + p[1] + ' mesure combien de cm ?',
        b + ' centimètres', [(a - diff) + ' centimètres', (b + 10) + ' centimètres', (a + 100) + ' centimètres'],
        p[0] + ' Être plus petit(e) signifie que ' + p[1] + ' est plus grand(e), donc on additionne : ' + a + ' + ' + diff + ' = ' + b + ' centimètres !',
        { mode: 'fill', trap: 'Comparaison inversée : voir « moins » et additionner' });
    },
    function () { // T18 [陷阱] 50 厘米長紙條剪 3 次變 4 段？改用繩子對摺量度
      var half = H.ri(60, 85), full = half * 2;
      return H.mkQ(2, 'Après avoir plié une corde en deux parties égales, on mesure une longueur de ' + half + ' cm. Quelle était la longueur initiale de cette corde en mètres et centimètres ?',
        '1 m ' + (full - 100) + ' centimètres', [half + ' centimètres', '2 m ' + (full - 100) + ' centimètres', '1 m ' + half + ' centimètres'],
        'Longueur initiale = ' + half + ' + ' + half + ' = ' + full + ' cm = 1 m ' + (full - 100) + ' centimètres.',
        { mode: 'mc', trap: 'Retrouver la longueur initiale après pliage puis convertir en m et cm' });
    },
    function () { // T19 [高階] 跳遠合共與 3 米比較（列式應用題）
      var j1 = 128, j2 = 135, tot = j1 + j2, rem = 300 - tot;
      return H.mkQ(3, '(Problème avec calcul) Gabriel a sauté 1 m 28 cm au premier essai et 1 m 35 cm au second. Combien de centimètres lui manque-t-il au total pour atteindre 3 m ?',
        rem + ' centimètres', [tot + ' centimètres', (rem + 100) + ' centimètres', (300 - j1) + ' centimètres'],
        'Total des deux sauts = 128 + 135 = 263 cm ; pour atteindre 300 cm, il manque 300 - 263 = ' + rem + ' centimètres.',
        { mode: 'word', trap: 'Convertir d\'abord les unités composées en cm puis soustraire' });
    },
    function () { // T20 [高階] 兩條木條重疊綁長求總長（扣重疊 15 cm）
      var a = 120, b = 110, ov = 15, ans = a + b - ov;
      return H.mkQ(3, '(Problème avec calcul) On attache ensemble un bambou de 1 m 20 cm et un bambou de 1 m 10 cm, avec un chevauchement de 15 cm au milieu. Quelle est la longueur totale en cm ?',
        ans + ' centimètres', [(a + b) + ' centimètres', (a + b + ov) + ' centimètres', (a + b - 2 * ov) + ' centimètres'],
        '120 + 110 − 15 = ' + ans + ' cm (on ne soustrait le chevauchement qu\'une seule fois !).',
        { mode: 'word', trap: 'Pour un assemblage avec chevauchement, soustraire une fois le chevauchement' });
    }
  ];

  // =========================================================================
  // 09. MATH-P2-09-TIME3：時、分與跨小時經過時間（20 種題型，附鐘面 SVG！）
  // =========================================================================
  B.P2['MATH-P2-09-TIME3'] = [
    function () { // T01 讀鐘面幾時幾分（5 分鐘刻度，附 SVG）
      var h = H.ri(2, 10), m = H.pick([10, 15, 20, 25, 35, 40, 45]);
      return H.mkQ(1, 'Observez l\'horloge ci-jointe : quelle heure est-il ?',
        h + ' h ' + m + ' min', [(h + 1) + ' h ' + m + ' min', h + ' h ' + (m / 5) + ' min', Math.round(m / 5) + ' h ' + (h * 5) + ' min'],
        'La petite aiguille (des heures) vient de passer le ' + h + ', et la grande aiguille (des minutes) indique le ' + (m / 5) + '(' + (m / 5) + ' × 5 = ' + m + ' min), il est donc ' + h + ' h ' + m + ' min.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T02 讀鐘面半點（X 時 30 分，附 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Observez l\'horloge ci-jointe : quelle heure est-il ?',
        h + ' h 30 min', [h + ' h 6 min', (h + 1) + ' h 30 min', '6 h ' + (h * 5) + ' min'],
        'L\'aiguille des heures est exactement entre ' + h + ' et ' + (h === 12 ? 1 : h + 1) + ' , la grande aiguille est sur le 6 : il est ' + h + ' h 30 (' + h + ' h et demie).',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 30) });
    },
    function () { // T03 1 小時 ＝ 60 分鐘
      var hrs = H.ri(2, 4);
      return H.mkQ(1, hrs + ' h équivaut à combien de minutes ?',
        (hrs * 60) + ' min', [(hrs * 100) + ' min', (hrs * 30) + ' min', (hrs + 60) + ' min'],
        '1 h = 60 min, ' + hrs + ' × 60 = ' + (hrs * 60) + ' min.', { mode: 'fill' });
    },
    function () { // T04 幾時幾分化作分鐘（如 1 小時 25 分鐘）
      var m = H.ri(15, 45), tot = 60 + m;
      return H.mkQ(1, '« 1 h ' + m + ' min » équivaut à combien de minutes ?',
        tot + ' min', [(100 + m) + ' min', (m + 1) + ' min', (tot + 10) + ' min'],
        '60 + ' + m + ' = ' + tot + ' min.', { mode: 'fill' });
    },
    function () { // T05 分鐘化小時和分鐘（如 85 分鐘）
      var m = H.ri(15, 45), tot = 60 + m;
      return H.mkQ(1, tot + ' min équivalent à combien d\'heures et de minutes ?',
        '1 h ' + m + ' min', ['1 h ' + (tot - 100 > 0 ? tot - 100 : m + 10) + ' min', '2 h ' + m + ' min', '1 h ' + (60 - m) + ' min'],
        tot + ' − 60 = ' + m + ', il s\'agit donc de 1 h ' + m + ' min.', { mode: 'mc' });
    },
    function () { // T06 分針走一大格是 5 分鐘
      var g = H.ri(3, 9);
      return H.mkQ(1, 'La grande aiguille se déplace dans le sens des aiguilles d\'une montre du 12 jusqu\'au ' + g + '. Combien de minutes se sont écoulées ?',
        (g * 5) + ' min', [g + ' min', (g * 10) + ' min', (g * 60) + ' min'],
        'Chaque grand intervalle représente 5 min pour la grande aiguille ; ' + g + ' grands intervalles = ' + g + ' × 5 = ' + (g * 5) + ' min.', { mode: 'fill' });
    },
    function () { // T07 同小時內經過時間
      var h = H.ri(8, 11), m1 = 10, m2 = H.pick([35, 45, 50]);
      return H.mkQ(1, 'Le cours de chinois commence à ' + h + ' h ' + m1 + ' min et se termine à ' + h + ' h ' + m2 + ' min. Combien de minutes dure ce cours ?',
        (m2 - m1) + ' min', [(m2 + m1) + ' min', m2 + ' min', (m2 - m1 + 10) + ' min'],
        m2 + ' − ' + m1 + ' = ' + (m2 - m1) + ' min.', { mode: 'fill' });
    },
    function () { // T08 剛好過 1 小時（時針走 1 大格）
      var h = H.ri(2, 9), m = H.pick([15, 25, 40]);
      return H.mkQ(1, 'Il est ' + h + ' h ' + m + ' min. Quelle heure sera-t-il 1 heure plus tard ?',
        (h + 1) + ' h ' + m + ' min', [h + ' h ' + (m + 1) + ' min', (h + 2) + ' h ' + m + ' min', (h + 1) + ' h ' + (m + 10) + ' min'],
        'Après 1 heure, l\'aiguille des heures avance d\'1 grand intervalle et les minutes ne changent pas : ' + (h + 1) + ' h ' + m + ' min.', { mode: 'mc' });
    },
    function () { // T09 半小時＝30 分鐘，一刻鐘＝15 分鐘
      return H.mkQ(1, 'À combien de minutes équivalent respectivement une « demi-heure » et « une heure » ?',
        '30 minutes et 60 minutes', ['50 minutes et 100 minutes', '15 minutes et 30 minutes', '20 minutes et 60 minutes'],
        '1 heure = 60 minutes, une demi-heure = 30 minutes.', { mode: 'mc' });
    },
    function () { // T10 推算結束時間（未跨整點）
      var h = H.ri(3, 8), m1 = 15, dur = H.pick([20, 30, 35]);
      return H.mkQ(1, 'Le dessin animé commence à ' + h + ' h ' + m1 + ' min et dure ' + dur + ' min. À quelle heure se termine-t-il ?',
        h + ' h ' + (m1 + dur) + ' min', [(h + 1) + ' h ' + (m1 + dur) + ' min', h + ' h ' + dur + ' min', h + ' h ' + (m1 + dur - 10) + ' min'],
        m1 + ' + ' + dur + ' = ' + (m1 + dur) + ' min, il est donc ' + h + ' h ' + (m1 + dur) + ' min.', { mode: 'mc' });
    },
    function () { // T11 分針走一圈，時針走幾大格？
      return H.mkQ(1, 'Lorsque la grande aiguille fait « 1 tour complet » dans le sens horaire, de combien de grands intervalles avance la petite aiguille ?',
        '1 grand intervalle (1 heure)', ['5 grands intervalles', '12 grands intervalles', '60 grands intervalles'],
        '1 tour de la grande aiguille = 60 min = 1 heure, la petite aiguille avance donc d\'1 grand intervalle.', { mode: 'mc' });
    },
    function () { // T12 讀準 1 分鐘細刻度（如 3 時 17 分，附 SVG）
      var h = H.ri(2, 9), m = H.pick([12, 23, 38, 42]);
      return H.mkQ(1, 'Observez l\'horloge ci-jointe : quelle heure est la plus exacte ?',
        h + ' h ' + m + ' min', [(h + 1) + ' h ' + m + ' min', h + ' h ' + (m + 5) + ' min', h + ' h ' + (m - 5) + ' min'],
        'La petite aiguille vient de dépasser le ' + h + ', la grande aiguille dépasse ' + (Math.floor(m / 5) * 5) + ' min de ' + (m % 5) + ' petites graduations, soit ' + h + ' h ' + m + ' min.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T13 [陷阱] 快到整點鐘面！（如 3 時 55 分，時針很接近 4，易錯讀成 4 時 55 分！附 SVG）
      var h = H.ri(2, 9), m = 55;
      return H.mkQ(2, 'Observez l\'horloge ci-jointe : quelle heure est-il ? (Piège fréquent : attention, la petite aiguille n\'a pas encore atteint le ' + (h + 1) + '!)',
        h + ' h 55 min', [(h + 1) + ' h 55 min', (h + 1) + ' h 11 min', h + ' h 11 min'],
        'La grande aiguille pointe vers le 11 (55 min), tout près de l\'heure pile ; la petite aiguille est très proche du ' + (h + 1) + ' mais n\'a pas encore dépassé le ' + (h + 1) + ', il est donc encore ' + h + ' h 55 min !',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m), trap: 'À 55 min, la petite aiguille est proche de l\'heure suivante : risque d\'ajouter 1 heure par erreur' });
    },
    function () { // T14 [陷阱] 跨小時經過時間（如 9:40 到 10:15 ＝ 35 分鐘！）
      var h = H.ri(8, 10), m1 = 40, m2 = 15;
      return H.mkQ(2, 'L\'heure du conte commence à ' + h + ' h 40 et se termine à ' + (h + 1) + ' h 15. Combien de minutes dure-t-elle ? (Passage à l\'heure suivante !)',
        '35 minutes', ['25 minutes', '55 minutes', '75 minutes'],
        'Passer par l\'heure pile : ' + h + ':40 → ' + (h + 1) + ':00 donne 20 min ; ' + (h + 1) + ':00 → ' + (h + 1) + ':15 donne 15 min ; au total 20 + 15 = 35 minutes !',
        { mode: 'fill', trap: 'Ne pas soustraire directement lors d\'un passage à l\'heure suivante' });
    },
    function () { // T15 [陷阱] 推算結束時間（跨過整點進位：60 分進 1 小時！）
      var h = H.ri(2, 8), m1 = 45, dur = 35; // 45+35 = 80 分 = 1 小時 20 分 -> (h+1) 時 20 分
      return H.mkQ(2, 'Le cours d\'arts plastiques commence à ' + h + ' h 45, un cours de 35 minutes commence. À quelle heure se termine-t-il ?',
        (h + 1) + ' h 20', [h + ' h 80', (h + 1) + ' h 10', (h + 1) + ' h 35'],
        '45 + 35 = 80 min = 1 h 20 ; après retenue, on obtient ' + (h + 1) + ' h 20 !',
        { mode: 'mc', trap: '60 minutes = 1 heure (et non 100)' });
    },
    function () { // T16 [陷阱] 倒推開始時間（退位借 60 分鐘！）
      var h = H.ri(4, 10), m2 = 10, dur = 30; // (h-1) 時 40 分
      return H.mkQ(2, 'Le bus arrive à ' + h + ' h 10 au terminus après un trajet de 30 minutes. À quelle heure le bus est-il parti ?',
        (h - 1) + ' h 40', [h + ' h 40', (h - 1) + ' h 20', (h - 1) + ' h 80'],
        '10 min ne suffisent pas pour soustraire 30 min ; on emprunte 1 h = 60 min : ' + (h - 1) + ' h 70 - 30 min = ' + (h - 1) + ' h 40 !',
        { mode: 'mc', trap: 'Calculer l\'heure de début en empruntant 60 min à l\'heure pleine' });
    },
    function () { // T17 [陷阱] 鐘面快了／慢了幾分鐘求正確時間（附 SVG）
      var h = H.ri(3, 8), m = 25;
      return H.mkQ(2, 'L\'horloge murale ci-contre avance de « 10 minutes » par rapport à l\'heure exacte. Quelle est l\'heure exacte maintenant ?',
        h + ' h 15', [h + ' h 35', (h - 1) + ' h 15', h + ' h 25'],
        'L\'horloge affiche ' + h + ' h 25. Comme l\'horloge « avance » de 10 minutes, il faut soustraire 10 minutes pour trouver l\'heure exacte : ' + h + ' h 15 (ne pas additionner !).',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m), trap: 'Si l\'horloge avance, soustraire pour trouver l\'heure exacte' });
    },
    function () { // T18 [陷阱] 比較誰做功課用時較少（1 小時 10 分 vs 75 分鐘）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' a révisé pendant 1 h 10, ' + p[1] + ' a révisé pendant 75 minutes. Qui a révisé le plus longtemps, et de combien de minutes ?',
        p[1] + ' a révisé plus longtemps, de 5 minutes', [p[0] + ' a révisé plus longtemps, de 35 minutes', p[1] + ' a révisé plus longtemps, de 65 minutes', 'Les deux ont révisé la même durée'],
        '1 h 10 = 60 + 10 = 70 min < 75 min, donc ' + p[1] + ' a révisé 75 - 70 = 5 minutes de plus.',
        { mode: 'mc', trap: 'Confondre 1 h 10 avec 110 minutes' });
    },
    function () { // T19 [高階] 兩節課加小息總時間（應用題）
      return H.mkQ(3, '(Problème) Le premier cours commence à 8 h 30 (35 minutes), suivi d\'une récréation de 15 minutes, puis d\'un deuxième cours (35 minutes). À quelle heure se termine le deuxième cours ?',
        '9 h 55', ['9 h 40', '10 h 05', '9 h 15'],
        'Durée totale = 35 + 15 + 35 = 85 min = 1 h 25 ; 8 h 30 + 1 h 25 = 9 h 55 !',
        { mode: 'word', trap: 'Additionner trois durées avec conversion en heures' });
    },
    function () { // T20 [高階] 跨越多小時＋分鐘計算（8:45 到 11:20）
      return H.mkQ(3, '(Problème) La visite du musée des sciences commence à 8 h 45 (a.m.) et se termine à 11 h 20 (a.m.). Combien d\'heures et de minutes dure la visite ?',
        '2 heures 35 minutes', ['3 heures 25 minutes', '2 heures 25 minutes', '3 heures 35 minutes'],
        'De 8 h 45 à 10 h 45, il y a 2 heures ; de 10 h 45 à 11 h 20, il y a 35 minutes ; au total : 2 heures 35 minutes !',
        { mode: 'word', trap: 'Franchir plusieurs heures avec emprunt sur les minutes' });
    }
  ];

  // =========================================================================
  // 10. MATH-P2-10-AMPM：上午（a.m.）、下午（p.m.）與一天 24 小時（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-10-AMPM'] = [
    function () { // T01 上午／下午英文縮寫對應
      return H.mkQ(1, 'À quels moments de la journée correspondent les abréviations anglaises « a.m. » et « p.m. » ?',
        'a.m. désigne le matin, p.m. désigne l\'après-midi',
        ['a.m. désigne l\'après-midi, p.m. désigne le matin', 'Les deux désignent le matin', 'a.m. désigne le soir, p.m. désigne midi'],
        'Le matin (de minuit jusqu\'à avant midi) utilise a.m. ; l\'après-midi et le soir (de midi jusqu\'à avant minuit) utilisent p.m.', { mode: 'mc' });
    },
    function () { // T02 生活作息配對上午／下午（吃早餐）
      return H.mkQ(1, 'Léo prend son petit-déjeuner tous les matins à 7 h 30 avant d\'aller à l\'école. Comment doit-on noter cette heure ?',
        '7:30 a.m. (7 h 30 du matin)', ['7:30 p.m. (7 h 30 du soir)', '19:30 a.m.', '7 h 30 du soir'],
        'Le matin correspond à la période a.m.', { mode: 'mc' });
    },
    function () { // T03 生活作息配對上午／下午（吃晚飯）
      return H.mkQ(1, 'Une famille dîne à 7 heures du soir. Comment note-t-on cette heure au format 12 heures ?',
        '7:00 p.m. (7 heures du soir)', ['7:00 a.m. (7 heures du matin)', '7 heures du matin', '7:00 noon'],
        'De midi jusqu\'à avant minuit, on est dans la période p.m. ; 7 heures du soir se note donc 7:00 p.m.', { mode: 'mc' });
    },
    function () { // T04 一天共有 24 小時（時針轉 2 圈）
      return H.mkQ(1, 'Combien d\'heures y a-t-il au total dans une journée ? Combien de tours fait l\'aiguille des heures sur le cadran ?',
        '24 heures, 2 tours', ['12 heures, 1 tour', '24 heures, 1 tour', '60 heures, 2 tours'],
        '12 heures (a.m.) + 12 heures (p.m.) = 24 heures ; l\'aiguille des heures fait 2 tours complets.', { mode: 'mc' });
    },
    function () { // T05 兩日共有多少小時
      var d = H.pick([2, 3]);
      return H.mkQ(1, d + ' jours comptent combien d\'heures au total ?',
        (d * 24) + ' h', [(d * 12) + ' h', (d * 60) + ' h', (d + 24) + ' h'],
        '1 jour = 24 heures, ' + d + ' jours = ' + d + ' × 24 = ' + (d * 24) + ' h.', { mode: 'fill' });
    },
    function () { // T06 辨認一天之中最早的時刻
      return H.mkQ(1, 'Au cours d\'une même journée, laquelle des heures suivantes est la plus « tôt » ?',
        '8:15 a.m.', ['9:00 a.m.', '1:30 p.m.', '7:45 p.m.'],
        'Le matin (a.m.) est plus tôt que l\'après-midi (p.m.), donc 8:15 a.m. est la plus tôt.', { mode: 'mc' });
    },
    function () { // T07 辨認一天之中最遲的時刻
      return H.mkQ(1, 'Au cours d\'une même journée, laquelle des heures suivantes est la plus « tard » ?',
        '10:20 p.m.', ['11:50 a.m.', '4:30 p.m.', '8:40 p.m.'],
        '10:20 p.m. (le soir) est la plus proche de minuit, c\'est donc l\'heure la plus tard.', { mode: 'mc' });
    },
    function () { // T08 鐘面加情境讀出 a.m. / p.m.（附 SVG）
      var h = 3, m = 45;
      return H.mkQ(1, 'Après l\'école, Chloé regarde l\'horloge murale ci-contre avant de faire ses devoirs. Quelle heure doit-elle noter ?',
        '3:45 p.m. (3 h 45 de l\'après-midi)', ['3:45 a.m. (3 h 45 du matin)', '4:45 p.m.', '3:09 p.m.'],
        'La sortie de l\'école a lieu l\'après-midi (p.m.) ; l\'horloge indique 3 h 45, soit 3:45 p.m.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T09 上午經過幾小時仍在上午
      var h = H.ri(7, 9), add = 2;
      return H.mkQ(1, 'La bibliothèque ouvre à ' + h + ' h (a.m.) ; ' + add + ' heures plus tard, quelle heure est-il ?',
        'Le matin à ' + (h + add) + ' h', ['L\'après-midi à ' + (h + add) + ' h', 'Le matin à ' + (h + add + 1) + ' h', 'Le matin à ' + (h - add) + ' h'],
        h + ' + ' + add + ' = ' + (h + add) + ', il n\'est pas encore midi, il est donc ' + (h + add) + ' h du matin.', { mode: 'mc' });
    },
    function () { // T10 下午經過幾小時仍在下午
      var h = H.ri(2, 6), add = 3;
      return H.mkQ(1, 'L\'après-midi à ' + h + ' h pile, l\'entraînement de natation commence ; ' + add + ' heures plus tard, quelle heure est-il ?',
        'L\'après-midi à ' + (h + add) + ' h', ['Le matin à ' + (h + add) + ' h', 'L\'après-midi à ' + (h + add + 1) + ' h', 'L\'après-midi à ' + (h + 1) + ' h'],
        'L\'après-midi à ' + (h + add) + ' h.', { mode: 'mc' });
    },
    function () { // T11 半日等於多少小時
      return H.mkQ(1, 'Combien d\'heures équivalent à « une demi-journée » ?',
        '12 heures', ['6 heures', '24 heures', '30 heures'],
        '1 jour = 24 heures, donc une demi-journée = 24 ÷ 2 = 12 heures.', { mode: 'fill' });
    },
    function () { // T12 判斷「午夜」與「正午」
      return H.mkQ(1, 'À quel moment précis commence une journée ?',
        'Minuit (12 h, la nuit)', ['Midi (12 h, en journée)', '6 heures du matin (lever du soleil)', '6 heures du soir (coucher du soleil)'],
        'Chaque journée commence à minuit (12 h) et se termine le soir suivant à minuit (soit 24 heures).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 正午 12:30 是「下午（p.m.）」！（頭號香港必考大伏！）
      return H.mkQ(2, 'À midi, au moment du déjeuner, l\'horloge indique 12 h 30. Doit-on noter « a.m. » (matin) ou « p.m. » (après-midi) ?',
        '12:30 p.m. (12 h 30, après-midi)', ['12:30 a.m. (12 h 30, nuit)', 'Ni a.m. ni p.m.', '1 h 30 de l\'après-midi'],
        'Dès que midi (12 h 00) est passé, on entre dans l\'après-midi (p.m.) ! 12 h 30 à midi se note 12:30 p.m. ; 12:30 a.m., c\'est au milieu de la nuit !',
        { mode: 'mc', trap: 'Écrire 12:30 à midi avec a.m. par erreur' });
    },
    function () { // T14 [陷阱] 深夜凌晨 12:15 是「上午（a.m.）」！
      return H.mkQ(2, 'Tard dans la nuit, alors que tout le monde dort, il est 15 minutes après minuit (12 h 15). Doit-on noter « a.m. » ou « p.m. » ?',
        '12:15 a.m. (12 h 15 après minuit)', ['12:15 p.m. (12 h 15 après midi)', '1:15 p.m.', '12:15 noon'],
        'Minuit marque le début d\'une nouvelle journée ; 15 minutes après minuit, il est donc 12:15 a.m. !',
        { mode: 'mc', trap: 'Écrire 12:15 de la nuit avec p.m. par erreur' });
    },
    function () { // T15 [陷阱] 跨越正午（上午 10 時過 4 小時 ＝ 下午 2 時！）
      var h = H.ri(9, 11), add = 4, end = (h + add) - 12;
      return H.mkQ(2, 'Il est actuellement ' + h + ' h pile (a.m.) ; dans ' + add + ' heures, quelle heure sera-t-il ? (Attention, on passe midi !)',
        'L\'après-midi à ' + end + ' h', ['Le matin à ' + end + ' h', 'L\'après-midi à ' + (h + add) + ' h', 'Le matin à ' + (h + add) + ' h'],
        'De ' + h + ' h (a.m.) à midi (12 h), il s\'écoule ' + (12 - h) + ' h ; il reste ' + end + ' h dans l\'après-midi, il est donc l\'après-midi à ' + end + ' h 00 !',
        { mode: 'mc', trap: 'Oublier de passer de a.m. à p.m. en franchissant midi' });
    },
    function () { // T16 [陷阱] 上午與下午相隔時間（上午 10 時至下午 3 時 ＝ 5 小時！）
      var h1 = H.ri(9, 11), h2 = H.ri(2, 5), diff = (12 - h1) + h2;
      return H.mkQ(2, 'Un magasin est ouvert de ' + h1 + ' h (matin) à ' + h2 + ' h (après-midi). Combien d\'heures est-il ouvert au total ?',
        diff + ' h', [Math.abs(h1 - h2) + ' h', (diff + 1) + ' h', (diff - 1) + ' h'],
        'Le matin à ' + h1 + ' h (matin) à midi (12 h), il y a ' + (12 - h1) + ' h, et de midi à l\'après-midi ' + h2 + ' h, il y a ' + h2 + ' h, soit au total ' + diff + ' h (on ne peut pas faire ' + h1 + ' − ' + h2 + '!)。',
        { mode: 'fill', trap: 'Ne pas soustraire directement deux heures lorsqu\'on franchit midi' });
    },
    function () { // T17 [陷阱] 同一天四個時間排序（含 12:30 a.m. 與 12:30 p.m.！全對才給分）
      return H.mkQ(2, 'Classe ces quatre heures d\'une même journée « 12:30 p.m., 9:00 a.m., 12:30 a.m., 3:00 p.m. » de la plus tôt à la plus tard (tout juste requis) :',
        '12:30 a.m. → 9:00 a.m. → 12:30 p.m. → 3:00 p.m.',
        ['9:00 a.m. → 12:30 a.m. → 12:30 p.m. → 3:00 p.m.',
         '9:00 a.m. → 12:30 p.m. → 3:00 p.m. → 12:30 a.m.',
         '12:30 a.m. → 12:30 p.m. → 9:00 a.m. → 3:00 p.m.'],
        '12:30 a.m. est la plus tôt (la nuit) ! Viennent ensuite 9:00 a.m., 12:30 p.m. (midi) et enfin 3:00 p.m.',
        { mode: 'mc', trap: '12:30 a.m. est l\'heure la plus tôt de la journée' });
    },
    function () { // T18 [陷阱] 剛好過 12 小時（上午變下午、下午變上午）
      var h = H.ri(3, 9);
      return H.mkQ(2, 'À partir de « ' + h + ' h pile (a.m.) », quelle heure est-il exactement 12 heures plus tard ?',
        'L\'après-midi à ' + h + ' h', ['Le matin à ' + h + ' h', 'Le lendemain matin à ' + h + ' h', '12 h pile de l\'après-midi (midi)'],
        'Après 12 heures, on passe du matin à l\'après-midi en gardant le même chiffre : l\'après-midi à ' + h + ' h 00 !',
        { mode: 'mc', trap: 'Après 12 heures, le chiffre reste le même mais a.m. et p.m. s\'inversent' });
    },
    function () { // T19 [高階] 跨午夜睡眠時數（晚上 9 時至翌日早上 7 時）
      var bed = H.pick([9, 10]), wake = H.pick([6, 7]);
      var hrs = (12 - bed) + wake;
      return H.mkQ(3, '(Problème) Chloé va se coucher le soir à ' + bed + ' h pile (' + bed + ':00 p.m.) et se lève le lendemain matin à ' + wake + ' h pile (' + wake + ':00 a.m.). Combien d\'heures a-t-elle dormi au total ?',
        hrs + ' h', [Math.abs(bed - wake) + ' h', (hrs + 2) + ' h', (hrs - 1) + ' h'],
        'De ' + bed + ' h (soir) à minuit (12 h), il y a ' + (12 - bed) + ' h, et de minuit au matin ' + wake + ' h, il y a ' + wake + ' h, soit au total ' + hrs + ' h !',
        { mode: 'word', trap: 'Additionner par tranches une durée qui passe minuit' });
    },
    function () { // T20 [高階] 跨中午＋分鐘營業總時長（上午 10:30 至下午 2:00）
      return H.mkQ(3, '(Problème) Une exposition est ouverte de 10 h 30 du matin à 2 h 00 de l\'après-midi. Combien d\'heures et de minutes reste-t-elle ouverte au total ?',
        '3 heures 30 minutes', ['4 heures 30 minutes', '8 heures 30 minutes', '2 heures 30 minutes'],
        '10:30 a.m. → 12:00 midi = 1 heure 30 minutes ; plus 12:00 → 2:00 p.m. = 2 heures ; soit au total 3 heures 30 minutes !',
        { mode: 'word', trap: 'Durée totale d\'ouverture incluant midi et une demi-heure' });
    }
  ];

  // =========================================================================
  // 11. MATH-P2-11-NOTES：香港紙幣、小數價錢牌與找贖（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-11-NOTES'] = [
    function () { // T01 認識香港法定紙幣面值
      return H.mkQ(1, 'Laquelle des valeurs suivantes est un « billet de banque » ayant cours légal à Hong Kong ?',
        '50 dollars', ['5 $', '2 $', '30 dollars'],
        'Les billets de Hong Kong existent en coupures de 10, 20, 50, 100, 500 et 1 000 dollars ; 5 et 2 dollars sont des pièces, il n\'y a pas de billet de 30 dollars.', { mode: 'mc' });
    },
    function () { // T02 一張大紙幣換小紙幣（100 元換 20 元／50 元）
      var pack = H.pick([[100, 20, 5], [100, 50, 2], [50, 10, 5], [500, 100, 5], [1000, 500, 2]]);
      return H.mkQ(1, '1 billet de ' + pack[0] + ' dollars peut être échangé exactement contre combien de billets de ' + pack[1] + ' dollars ?',
        pack[2] + ' autocollants', [(pack[2] * 2) + ' autocollants', (pack[2] + 1) + ' autocollants', (pack[2] - 1 || 10) + ' autocollants'],
        pack[0] + ' ÷ ' + pack[1] + ' = ' + pack[2] + ' autocollants.', { mode: 'fill' });
    },
    function () { // T03 點算多張紙幣總值
      var n100 = H.ri(1, 3), n50 = H.ri(1, 2), n20 = H.ri(1, 3);
      var tot = n100 * 100 + n50 * 50 + n20 * 20;
      return H.mkQ(1, 'Dans une enveloppe rouge, il y a ' + n100 + ' billet(s) de 100 dollars, ' + n50 + ' billet(s) de 50 dollars et ' + n20 + ' billet(s) de 20 dollars. Combien d\'argent y a-t-il en tout ?',
        tot + ' €', [(tot + 20) + ' €', (tot - 50) + ' €', (n100 + n50 + n20) + ' €'],
        (n100 * 100) + ' + ' + (n50 * 50) + ' + ' + (n20 * 20) + ' = ' + tot + ' €.', { mode: 'fill' });
    },
    function () { // T04 讀懂小數價錢牌（$28.50 ＝ 28 元 5 角）
      var d = H.ri(14, 68), c = H.pick([2, 5, 8]);
      return H.mkQ(1, 'L\'étiquette de prix sur l\'étagère à jouets indique « $' + d + '.' + c + ' 0 ». Combien de dollars et de pièces de 10 cents cela représente-t-il ?',
        d + ' $ ' + c + ' 0 cents', [d + ' $ ' + (c * 10) + ' 0 cents', c + ' $ ' + d + ' 0 cents', (d + c) + ' €'],
        'Avant le point décimal, ce sont les dollars (' + d + ' dollars), et le premier chiffre après le point représente les pièces de 10 cents (' + c + ' pièces de 10 cents).', { mode: 'mc' });
    },
    function () { // T05 把幾元幾角寫成小數價錢牌
      var d = H.ri(9, 45), c = H.pick([1, 4, 5, 9]);
      return H.mkQ(1, 'Une boîte de crayons de couleur coûte « ' + d + ' $ ' + c + ' pièces de 10 cents ». Comment cela s\'écrit-il sur l\'étiquette de prix ?',
        '$' + d + '.' + c + '0', ['$' + d + '.0' + c, '$' + d + c + '.00', '$' + c + '.' + d + '0'],
        d + ' $ ' + c + ' pièces de 10 cents s\'écrit $' + d + '.' + c + '0。', { mode: 'mc' });
    },
    function () { // T06 整元購物找回（付 100 元）
      var price = H.ri(36, 84), change = 100 - price;
      return H.mkQ(1, 'En achetant une trousse qui coûte ' + price + ' dollars et en payant avec 1 billet de 100 dollars, combien doit-on rendre ?',
        change + ' €', [(change + 10) + ' €', (change - 10) + ' €', price + ' €'],
        '100 − ' + price + ' = ' + change + ' €.', { mode: 'fill' });
    },
    function () { // T07 兩件整元貨品合計
      var p1 = H.ri(28, 65), p2 = H.ri(18, 54), tot = p1 + p2;
      return H.mkQ(1, 'Un livre coûte ' + p1 + ' dollars et un puzzle coûte ' + p2 + ' dollars. Combien faut-il payer au total pour ces deux articles ?',
        tot + ' €', [Math.abs(p1 - p2) + ' €', (tot - 10) + ' €', (tot + 10) + ' €'],
        p1 + ' + ' + p2 + ' = ' + tot + ' €.', { mode: 'fill' });
    },
    function () { // T08 付 50 元買含 5 角貨品找回（如 $18.50）
      var d = H.ri(14, 38), price = d + 0.5, change = 50 - price;
      return H.mkQ(1, 'Chloé a acheté une boîte (à $' + price.toFixed(2) + ' ) de sushis et a payé avec 1 billet de 50 dollars. Combien doit-on lui rendre ?',
        '$' + change.toFixed(2), ['$' + (change + 1).toFixed(2), '$' + (change - 0.5).toFixed(2), '$' + price.toFixed(2)],
        'De 50 dollars, on soustrait d\'abord ' + d + ' dollars, il reste ' + (50 - d) + ' dollars, puis on soustrait 50 cents pour obtenir $' + change.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T09 紙幣與硬幣合算
      var n50 = 1, n10 = H.ri(2, 4), n5 = H.ri(1, 3), tot = 50 + n10 * 10 + n5 * 5;
      return H.mkQ(1, 'Dans le portefeuille, il y a 1 billet de 50 dollars, ' + n10 + ' pièce(s) de 10 dollars et ' + n5 + ' pièce(s) de 5 dollars. Combien y a-t-il en tout ?',
        tot + ' €', [(tot + 5) + ' €', (tot - 10) + ' €', (50 + n10 + n5) + ' €'],
        '50 + ' + (n10 * 10) + ' + ' + (n5 * 5) + ' = ' + tot + ' €.', { mode: 'fill' });
    },
    function () { // T10 1000 元大鈔認識
      return H.mkQ(1, 'Parmi les billets actuellement en circulation à Hong Kong, lequel a la 【plus grande】 valeur ?',
        '1 000 dollars', ['500 dollars', '100 dollars', '2 000 dollars'],
        'Le billet de plus grande valeur à Hong Kong est celui de 1 000 dollars (surnommé « bœuf d\'or »).', { mode: 'mc' });
    },
    function () { // T11 幾元幾角相加（無進位）
      var d1 = H.ri(12, 25), d2 = H.ri(8, 19);
      return H.mkQ(1, 'Le pain coûte $' + d1 + '.30 et le lait coûte $' + d2 + '.50. Combien coûtent-ils ensemble ?',
        '$' + (d1 + d2) + '.80', ['$' + (d1 + d2 + 1) + '.80', '$' + (d1 + d2) + '.08', '$' + (d1 + d2) + '.20'],
        'Les dollars plus les dollars donnent ' + (d1 + d2) + ' dollars, 30 cents plus 50 cents donnent 80 cents, soit au total $' + (d1 + d2) + '.80。', { mode: 'fill' });
    },
    function () { // T12 比較價錢牌大小（$19.80 vs $20.10）
      return H.mkQ(1, 'Lequel des articles suivants affiche le prix le « moins cher » ?',
        '$19.80', ['$20.10', '$21.00', '$19.90'],
        'On compare d\'abord les dollars (19 < 20), puis les dixièmes (80 cents < 90 cents), donc $19.80 est le moins cher.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 價錢牌「$8.05」vs「$8.50」辨識！
      var d = H.ri(6, 15);
      return H.mkQ(2, 'En comparant les deux prix « $' + d + '.50 » et « $' + d + '.05 », laquelle des affirmations suivantes est « vraie » ?',
        '$' + d + '.50 correspond à ' + d + ' dollars 50 cents, ce qui est plus cher que $' + d + '.05(' + d + ' dollars 5 cents)',
        ['Les deux prix sont identiques : tous deux valent ' + d + ' dollars 50 cents', '$' + d + '.05 est plus cher', '$' + d + '.50 correspond à ' + d + ' dollars 5 cents'],
        'Le 1er chiffre après le point représente les dixièmes (50 cents = 5 × 10 cents) et le 2e chiffre représente les cents (05 cents) ; la différence est de 45 cents !',
        { mode: 'mc', trap: 'Confondre .50 (50 cents) et .05 (5 cents)' });
    },
    function () { // T14 [陷阱] 付 50 元找回含角退位（易忘退 1 元！）
      var d = H.ri(18, 36), c = H.pick([3, 6, 8]);
      var price = d + c / 10, change = H.rd(50 - price, 1);
      var wrong = H.rd((50 - d) + c / 10, 1);
      return H.mkQ(2, 'Un jouet coûte $' + price.toFixed(2) + '. Si l\'on paie avec un billet de 50 dollars, combien doit-on rendre ? (Attention à emprunter 1 dollar = 100 cents !)',
        '$' + change.toFixed(2), ['$' + wrong.toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2)],
        '$50.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + ' (Attention à ne pas calculer par erreur $' + wrong.toFixed(2) + '!)。',
        { mode: 'fill', trap: 'Oubli d\'emprunter 1 dollar lors de la soustraction des cents' });
    },
    function () { // T15 [陷阱] 最少要付幾張 20 元紙幣才夠買？
      var price = H.pick([45, 52, 68, 74]), notes = Math.ceil(price / 20);
      return H.mkQ(2, 'Lucas n\'a sur lui que des billets de « 20 dollars ». Il veut acheter un jouet à ' + price + ' dollars. Quel est le nombre minimal de billets de 20 dollars qu\'il doit donner ?',
        notes + ' autocollants', [(notes - 1) + ' autocollants', (notes + 1) + ' autocollants', price + ' autocollants'],
        (notes - 1) + ' billets ne font que ' + ((notes - 1) * 20) + ' dollars, ce n\'est pas assez ; il faut donner au moins ' + notes + ' billets (soit ' + (notes * 20) + ' dollars) !',
        { mode: 'fill', trap: 'Arrondir à l\'entier supérieur pour le nombre de billets' });
    },
    function () { // T16 [陷阱] 付了 2 張 50 元買物找回（總付款 100 元）
      var p = H.ri(62, 88), change = 100 - p;
      return H.mkQ(2, 'Un cartable coûte ' + p + ' dollars. Maman paie avec 【2 billets de 50 dollars】. Combien doit-on lui rendre ?',
        change + ' €', [(p - 50) + ' €', (change + 10) + ' €', (50 + change) + ' €'],
        '2 billets de 50 dollars = 100 dollars ; monnaie à rendre : 100 - ' + p + ' = ' + change + ' €.',
        { mode: 'fill', trap: 'Calculer d\'abord le montant total payé avec plusieurs billets' });
    },
    function () { // T17 [陷阱] 兩件 5 角湊成 1 元進位（如 $12.50 ＋ $14.50 ＝ $27.00）
      var d1 = H.ri(11, 24), d2 = H.ri(12, 25), tot = d1 + d2 + 1;
      return H.mkQ(2, 'Le jus coûte $' + d1 + '.50 et le gâteau coûte $' + d2 + '.50. Combien faut-il payer au total pour ces deux articles ?',
        tot + ' €', [(d1 + d2) + ' €', '$' + (d1 + d2) + '.50', (tot + 1) + ' €'],
        '50 cents + 50 cents = 1 dollar, donc ' + d1 + ' + ' + d2 + ' + 1 = ' + tot + ' dollars !',
        { mode: 'fill', trap: 'Regrouper deux fois 50 cents pour former 1 dollar' });
    },
    function () { // T18 [陷阱] 夠不夠錢？還欠多少元？
      var have = 50, p1 = 28, p2 = 34, need = p1 + p2 - have;
      return H.mkQ(2, 'Léo n\'a qu\'un billet de 50 dollars. Il veut acheter un livre d\'histoires à ' + p1 + ' dollars et une boîte de cubes à ' + p2 + ' dollars. A-t-il assez d\'argent ? Combien lui manque-t-il ?',
        'Pas assez, il manque ' + need + ' €', ['Assez, il reste ' + need + ' €', 'Pas assez, il manque 22 dollars', 'Juste assez'],
        'Prix total = ' + p1 + ' + ' + p2 + ' = ' + (p1 + p2) + ' dollars > 50 dollars, il manque ' + (p1 + p2) + ' − 50 = ' + need + ' €.',
        { mode: 'mc', trap: 'Vérifier si l\'argent suffit et trouver la différence' });
    },
    function () { // T19 [高階] 買 3 件相同物品付 100 元找回（列式應用題）
      var p = H.ri(18, 28), tot = p * 3, change = 100 - tot;
      return H.mkQ(3, '(Problème à résoudre par calcul) Chaque boîte de pâte à modeler coûte ' + p + ' dollars. Madame Chen en achète 3 boîtes et paie avec 1 billet de 100 dollars. Combien doit-on lui rendre ?',
        change + ' €', [tot + ' €', (100 - p) + ' €', (change + 10) + ' €'],
        'Prix total des 3 boîtes = ' + p + ' × 3 = ' + tot + ' dollars ; monnaie rendue = 100 - ' + tot + ' = ' + change + ' €.',
        { mode: 'word', trap: 'Multiplier d\'abord pour le total, puis soustraire de 100 dollars' });
    },
    function () { // T20 [高階] 湊出剛好 80 元的最少紙幣張數
      return H.mkQ(3, '(Question de réflexion) Avec les billets actuellement en circulation à Hong Kong (10, 20, 50 et 100 dollars), quel est le nombre 【minimal】 de billets nécessaires pour obtenir exactement « 80 dollars » ? Lesquels ?',
        '3 billets (1 de 50 dollars, 1 de 20 dollars et 1 de 10 dollars)',
        ['4 billets (4 billets de 20 dollars)', '2 billets (50 dollars et 30 dollars)', '8 billets (8 billets de 10 dollars)'],
        'Il n\'y a pas de billet de 30 dollars ! Il faut au minimum 1 billet de 50 dollars + 1 billet de 20 dollars + 1 billet de 10 dollars = 3 billets.',
        { mode: 'mc', trap: 'Former une somme avec le minimum de billets (sans billet de 30 dollars)' });
    }
  ];

  // =========================================================================
  // 12. MATH-P2-12-WEIGHT：天平比較與克（g）、公斤（kg）讀磅（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-12-WEIGHT'] = [
    function () { // T01 看天平傾斜判斷哪個較重（附 SVG）
      var leftHeavy = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Observe la balance ci-contre : lequel est « plus lourd », la pomme ou la poire ?',
        leftHeavy ? 'La pomme est plus lourde' : 'La poire est plus lourde',
        [leftHeavy ? 'La poire est plus lourde' : 'La pomme est plus lourde', 'Les deux ont la même masse', 'Impossible de comparer'],
        'Le côté de la balance qui « descend » est plus lourd, celui qui remonte est plus léger ; donc ' + (leftHeavy ? 'pomme' : 'poire') + ' est plus lourde.',
        { mode: 'mc', svg: H.SVG2.balanceCompare('pomme', 'poire', leftHeavy ? -1 : 1) });
    },
    function () { // T02 讀 1000 g 磅秤（每大格 100 g，附 SVG）
      var g = H.pick([200, 300, 400, 600, 700, 800]);
      return H.mkQ(1, 'Observe la balance à cadran ci-contre (chaque grande graduation représente 100 g). Combien de grammes (g) pèse ce paquet de biscuits ?',
        g + ' g', [(g + 100) + ' g', (g - 100) + ' g', (g / 10) + ' g'],
        'L\'aiguille pointe exactement sur ' + g + ' g。',
        { mode: 'fill', svg: H.SVG2.scale1kg(g) });
    },
    function () { // T03 1 公斤 ＝ 1000 克
      return H.mkQ(1, 'Combien de grammes (g) y a-t-il dans 1 kilogramme (kg) ?',
        '1 000 grammes', ['100 grammes', '10 grammes', '500 grammes'],
        '1 kilogramme = 1 000 grammes.', { mode: 'fill' });
    },
    function () { // T04 幾公斤化克
      var kg = H.ri(2, 8);
      return H.mkQ(1, kg + ' kilogramme(s) font combien de grammes ?',
        (kg * 1000) + ' grammes', [(kg * 100) + ' grammes', (kg * 10) + ' grammes', (kg + 1000) + ' grammes'],
        kg + ' × 1 000 = ' + (kg * 1000) + ' grammes.', { mode: 'fill' });
    },
    function () { // T05 選擇合適重量單位（克或公斤）
      var pack = H.pick([
        ['un paquet de chips (environ 60 unités)', 'gramme (g)', 'kilogramme (kg)', 'centimètre (cm)', 'mètre (m)'],
        ['une grosse pastèque (environ 4 unités)', 'kilogramme (kg)', 'gramme (g)', 'centimètre (cm)', 'heures'],
        ['une pièce de monnaie (environ 5 unités)', 'gramme (g)', 'kilogramme (kg)', 'mètre (m)', 'litre (L)'],
        ['le poids d\'un élève du primaire (environ 25 unités)', 'kilogramme (kg)', 'gramme (g)', 'centimètre (cm)', 'millilitre (mL)']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' », quelle unité de masse convient le mieux entre parenthèses ?',
        pack[1], [pack[2], pack[3], pack[4]],
        'On utilise le gramme (g) pour les objets légers, et le kilogramme (kg) pour les objets lourds ou le poids d\'une personne.', { mode: 'mc' });
    },
    function () { // T06 天平平衡表示一樣重（附 SVG）
      return H.mkQ(1, 'Observe la figure : les deux plateaux de la balance sont à l\'équilibre horizontal. Sur le plateau de gauche se trouve 1 orange, et sur celui de droite une masse marquée de 200 g. Combien de grammes pèse cette orange ?',
        '200 grammes', ['100 grammes', '400 grammes', '0 gramme'],
        'La balance reste horizontale, ce qui signifie que les deux côtés ont la même masse ; l\'orange pèse donc 200 grammes.',
        { mode: 'fill', svg: H.SVG2.balanceCompare('1 orange', '200 g', 0) });
    },
    function () { // T07 半公斤等於 500 克
      return H.mkQ(1, 'Combien de grammes représente « un demi-kilogramme » ?',
        '500 grammes', ['50 grammes', '5 grammes', '250 grammes'],
        'La moitié de 1 000 grammes est 500 grammes.', { mode: 'fill' });
    },
    function () { // T08 兩包食物總重（克）
      var a = H.pick([250, 320, 450]), b = H.pick([180, 240, 350]), tot = a + b;
      return H.mkQ(1, 'Un paquet de biscuits pèse ' + a + ' grammes et un paquet de cacahuètes pèse ' + b + ' grammes. Combien de grammes pèsent les deux paquets ensemble ?',
        tot + ' grammes', [Math.abs(a - b) + ' grammes', (tot + 100) + ' grammes', (tot - 100) + ' grammes'],
        a + ' + ' + b + ' = ' + tot + ' grammes.', { mode: 'fill' });
    },
    function () { // T09 幾包 250 克（或 500 克）湊成 1 公斤
      var g = H.pick([250, 500]), cnt = 1000 / g;
      return H.mkQ(1, 'Chaque plaquette de beurre pèse ' + g + ' grammes. Combien de plaquettes de beurre pèsent exactement 1 kilogramme au total ?',
        cnt + ' plaquettes', [(cnt * 2) + ' plaquettes', (cnt + 1) + ' plaquettes', '10 plaquettes'],
        '1 kilogramme = 1 000 grammes, ' + cnt + ' × ' + g + ' = 1 000 grammes.', { mode: 'fill' });
    },
    function () { // T10 1000 克減去用去的克數
      var use = H.pick([350, 450, 620, 740]), rem = 1000 - use;
      return H.mkQ(1, 'Dans un paquet de 1 kilogramme de sucre, on utilise ' + use + ' grammes pour faire un gâteau. Combien de grammes reste-t-il ?',
        rem + ' grammes', [(use - 100) + ' grammes', (rem + 100) + ' grammes', (1000 + use) + ' grammes'],
        '1 000 − ' + use + ' = ' + rem + ' grammes.', { mode: 'fill' });
    },
    function () { // T11 兩件物件重量相差
      var a = H.pick([650, 780, 840]), b = H.pick([320, 410, 490]), diff = a - b;
      return H.mkQ(1, 'Dans le cartable, le livre d\'histoires pèse ' + a + ' grammes et le cahier d\'exercices pèse ' + b + ' grammes. Combien de grammes le livre d\'histoires pèse-t-il de plus que le cahier d\'exercices ?',
        diff + ' grammes', [(a + b) + ' grammes', (diff + 100) + ' grammes', (diff - 10) + ' grammes'],
        a + ' − ' + b + ' = ' + diff + ' grammes.', { mode: 'fill' });
    },
    function () { // T12 比較 1 公斤與 950 克
      return H.mkQ(1, 'Compare « 1 kilogramme » et « 950 grammes » : lequel est le plus lourd ? De combien de grammes est-il plus lourd ?',
        '1 kg est plus lourd, de 50 g', ['950 g est plus lourd, de 949 g', 'Les deux ont la même masse', '1 kg est plus lourd, de 150 g'],
        '1 kg = 1 000 g > 950 g, soit 1 000 - 950 = 50 g de plus.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 讀 1000 g 磅秤的「半格（50 g）」（附 SVG）
      var g = H.pick([250, 350, 550, 750]);
      return H.mkQ(2, 'Observe la balance ci-contre (1 grande graduation = 100 g, 1 petite graduation = 50 g). L\'aiguille s\'arrête exactement entre deux grandes graduations. Combien de grammes pèse ce régime de bananes ?',
        g + ' g', [(g - 50) + ' g', (g + 50) + ' g', (g - 45) + ' g'],
        'Chaque petite graduation représente 50 g, l\'aiguille indique ' + g + ' g (attention, ce n\'est pas 5 g !).',
        { mode: 'fill', svg: H.SVG2.scale1kg(g), trap: 'Lecture à mi-graduation sur une balance (la moitié de 100 g est 50 g)' });
    },
    function () { // T14 [陷阱] 1 公斤棉花 vs 1 000 克鐵塊（體積大不代表較重！）
      return H.mkQ(2, 'Si l\'on place « 1 kg de coton » et « 1 000 g de fer » sur les deux plateaux d\'une balance, que se passe-t-il ?',
        'Elle reste en équilibre horizontal (les deux ont la même masse)', ['Le plateau du fer descend', 'Le plateau du coton descend', 'Le coton s\'envole'],
        '1 kg = 1 000 g : les deux masses sont exactement égales, quel que soit le volume ou le matériau !',
        { mode: 'mc', trap: 'Juger la masse d\'après le matériau ou le volume' });
    },
    function () { // T15 [陷阱] 三物傳遞天平推理（甲比乙重、乙比丙重 → 誰最輕？）
      return H.mkQ(2, 'On pèse des fruits avec une balance : la pomme est plus lourde que l\'orange, et la poire est plus lourde que la pomme. Quel fruit est le PLUS LÉGER ? (Attention, on demande le plus léger !)',
        'orange', ['pomme', 'poire', 'Impossible de comparer'],
        'Du plus lourd au plus léger : poire > pomme > orange, donc « l\'orange » est la plus légère (ne réponds pas la poire, qui est la plus lourde !).',
        { mode: 'mc', trap: 'Comparaison transitive de trois objets (question sur le plus léger)' });
    },
    function () { // T16 [陷阱] 1 個大球 ＝ 3 個小球，天平一對多代換！
      var sm = H.pick([100, 150, 200]), big = sm * 3;
      return H.mkQ(2, 'Observe la balance ci-contre en équilibre : la masse d\'1 ananas est égale à celle de 3 citrons identiques. Si chaque citron pèse ' + sm + ' g, combien de grammes pèse 1 ananas ?',
        big + ' grammes', [sm + ' grammes', (sm * 2) + ' grammes', (sm + 3) + ' grammes'],
        sm + ' × 3 = ' + big + ' grammes.',
        { mode: 'fill', svg: H.SVG2.balanceCompare('1 ananas', '3 citrons', 0), trap: 'Substitution d\'équivalences sur une balance' });
    },
    function () { // T17 [陷阱] 連碗稱重求食物淨重（減空碗重！）
      var tot = H.pick([650, 750, 850]), bowl = 200, net = tot - bowl;
      return H.mkQ(2, 'Un bol de raisins posé sur la balance pèse en tout ' + tot + ' g. Sachant que le bol vide pèse ' + bowl + ' g, quelle est la masse nette de raisins ?',
        net + ' grammes', [(tot + bowl) + ' grammes', tot + ' grammes', (net - bowl) + ' grammes'],
        'Masse nette = ' + tot + ' − ' + bowl + ' = ' + net + ' grammes.',
        { mode: 'fill', trap: 'Oublier de soustraire la masse du bol vide' });
    },
    function () { // T18 [陷阱] 逆向比較（書包甲比乙重 300 g，知甲求乙）
      var a = 900, diff = 300, b = a - diff;
      return H.mkQ(2, 'Le sac de fruits A pèse ' + a + ' g ; il est « plus lourd » de ' + diff + ' g que le sac B. Combien de grammes pèse le sac de fruits B ?',
        b + ' grammes', [(a + diff) + ' grammes', (b + 100) + ' grammes', (a - 100) + ' grammes'],
        'Le sac A est plus lourd, donc le sac B est plus léger ; on soustrait : ' + a + ' − ' + diff + ' = ' + b + ' grammes.',
        { mode: 'fill', trap: 'Comparaison inversée : « plus lourd » implique de soustraire' });
    },
    function () { // T19 [高階] 磅秤上放 4 個相同蘋果共重 800 g，求每個重幾克（列式應用題）
      var n = 4, each = H.pick([150, 200, 220]), tot = n * each;
      return H.mkQ(3, '(Problème avec calcul) On pose ' + n + ' oranges de même masse sur une balance, pour une masse totale de ' + tot + ' g. Combien de grammes pèse chaque orange ?',
        each + ' grammes', [(tot * n) + ' grammes', (tot - n) + ' grammes', (each + 50) + ' grammes'],
        'Masse d\'une orange = ' + tot + ' ÷ ' + n + ' = ' + each + ' grammes.',
        { mode: 'word', trap: 'Diviser la masse totale pour trouver la masse unitaire' });
    },
    function () { // T20 [高階] 雙天平連環代換（1 瓜 ＝ 2 梨，1 梨 ＝ 3 桃 → 1 瓜 ＝ 6 桃！）
      return H.mkQ(3, '(Défi) La balance indique qu\'1 melon pèse autant que 2 poires, et qu\'1 poire pèse autant que 3 pêches. Combien de pêches pèsent autant qu\'1 melon ?',
        '6', ['5', '3', '4'],
        '2 poires = 2 × 3 = 6 pêches, donc 1 melon pèse autant que 6 pêches (ne fais surtout pas 2 + 3 = 5 !).',
        { mode: 'mc', trap: 'Double substitution sur balance : multiplier au lieu d\'additionner' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['fr'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 13. MATH-P2-13-ANGLES：角的大小、直角、銳角與鈍角（20 種題型，附角 SVG！）
  // =========================================================================
  B.P2['MATH-P2-13-ANGLES'] = [
    function () { // T01 辨認直角（附 SVG）
      return H.mkQ(1, 'Observe la figure ci-contre. De quel type d\'angle s\'agit-il ?',
        'Angle droit', ['Angle aigu', 'Angle obtus', 'Angle plat'],
        'Les deux côtés sont perpendiculaires (ils coïncident parfaitement avec l\'angle droit de l\'équerre) : c\'est un angle droit.',
        { mode: 'mc', svg: H.SVG2.angleShow(90, true) });
    },
    function () { // T02 辨認銳角（附 SVG）
      var deg = H.pick([35, 45, 55]);
      return H.mkQ(1, 'Observe la figure ci-contre. Cet angle est plus petit qu\'un angle droit : comment l\'appelle-t-on ?',
        'Angle aigu', ['Angle droit', 'Angle obtus', 'Ligne courbe'],
        'Un angle moins ouvert qu\'un angle droit s\'appelle un « angle aigu ».',
        { mode: 'mc', svg: H.SVG2.angleShow(deg, false) });
    },
    function () { // T03 辨認鈍角（附 SVG）
      var deg = H.pick([120, 130, 140]);
      return H.mkQ(1, 'Observe la figure ci-contre. Cet angle est plus grand qu\'un angle droit : comment l\'appelle-t-on ?',
        'Angle obtus', ['Angle aigu', 'Angle droit', 'Angle plat'],
        'Un angle plus ouvert qu\'un angle droit (sans former une ligne droite) s\'appelle un « angle obtus ».',
        { mode: 'mc', svg: H.SVG2.angleShow(deg, false) });
    },
    function () { // T04 角的組成要素
      return H.mkQ(1, 'De quoi est formé un « angle » ?',
        '1 sommet et 2 côtés droits', ['2 sommets et 1 côté droit', '1 sommet et 2 lignes courbes', '3 sommets et 3 côtés droits'],
        'Chaque angle possède 1 sommet et 2 côtés droits qui partent de ce sommet.', { mode: 'mc' });
    },
    function () { // T05 銳角、直角、鈍角大小排序（全對才給分）
      return H.mkQ(1, 'Range « angle obtus, angle aigu, angle droit » du PLUS PETIT AU PLUS GRAND (tout doit être exact) :',
        'Angle aigu < Angle droit < Angle obtus', ['Angle droit < Angle aigu < Angle obtus', 'Angle obtus < Angle droit < Angle aigu', 'Angle aigu < Angle obtus < Angle droit'],
        'L\'angle aigu est plus petit que l\'angle droit, et l\'angle obtus est plus grand que l\'angle droit, donc : angle aigu < angle droit < angle obtus.', { mode: 'mc' });
    },
    function () { // T06 鐘面 3 時正（或 9 時正）夾角是直角（附鐘面 SVG）
      var h = H.pick([3, 9]);
      return H.mkQ(1, 'Observe l\'horloge ci-contre (' + h + ' h pile) : quel est le plus petit angle formé par la petite aiguille et la grande aiguille ?',
        'Angle droit', ['Angle aigu', 'Angle obtus', 'Ce n\'est pas un angle'],
        'À 3 h pile et 9 h pile, les deux aiguilles sont exactement perpendiculaires et forment un angle droit !',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T07 鐘面 2 時正（或 1 時正）夾角是銳角（附 SVG）
      var h = H.pick([1, 2, 10, 11]);
      return H.mkQ(1, 'Observe l\'horloge ci-contre (' + h + ' h pile) : quel est le plus petit angle entre la petite aiguille et la grande aiguille ?',
        'Angle aigu', ['Angle droit', 'Angle obtus', 'Cercle'],
        'L\'ouverture est plus petite que l\'angle droit de 3 h pile : c\'est donc un angle aigu.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T08 鐘面 4 時正（或 5 時正）夾角是鈍角（附 SVG）
      var h = H.pick([4, 5, 7, 8]);
      return H.mkQ(1, 'Observe l\'horloge ci-contre (' + h + ' h pile) : quel est le plus petit angle entre la petite aiguille et la grande aiguille ?',
        'Angle obtus', ['Angle aigu', 'Angle droit', 'Il n\'y a pas d\'angle'],
        'L\'ouverture est plus grande que l\'angle droit de 3 h pile : c\'est donc un angle obtus.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T09 數長方形有多少個直角
      return H.mkQ(1, 'Combien d\'angles droits y a-t-il sur la couverture d\'un manuel de mathématiques rectangulaire ?',
        '4', ['2 pièces', '3', '1 pièce'],
        'Les quatre angles d\'un rectangle sont tous des angles droits.', { mode: 'fill' });
    },
    function () { // T10 數三角尺上有幾個直角、幾個銳角
      return H.mkQ(1, 'Quels sont les trois angles de l\'équerre (triangle rectangle) de notre trousse ?',
        '1 angle droit et 2 angles aigus', ['3 angles droits', '1 angle droit, 1 angle aigu et 1 angle obtus', '2 angles droits et 1 angle aigu'],
        'Une équerre a toujours 1 angle droit et 2 angles aigus.', { mode: 'mc' });
    },
    function () { // T11 檢驗直角的方法
      return H.mkQ(1, 'Sans rapporteur sous la main, quelle est la méthode la plus précise pour vérifier si un angle est un « angle droit » ?',
        'Utiliser l\'angle droit d\'une équerre (ou le coin d\'une feuille rectangulaire) pour comparer par superposition',
        ['Mesurer la longueur des deux côtés avec une règle', 'Deviner simplement à l\'œil nu', 'Peser l\'angle'],
        'Aligne le sommet et les deux côtés avec l\'angle droit de l\'équerre : s\'ils coïncident parfaitement, c\'est un angle droit.', { mode: 'mc' });
    },
    function () { // T12 剪刀張開越大，角怎樣變化
      return H.mkQ(1, 'En ouvrant de plus en plus les deux lames d\'une paire de ciseaux, comment évolue l\'angle entre les lames ?',
        'Il devient de plus en plus grand', ['Il devient de plus en plus petit', 'Il ne change pas du tout', 'Il devient une ligne courbe'],
        'La mesure d\'un angle dépend de « l\'écartement » entre ses deux côtés : plus ils sont écartés, plus l\'angle est grand !', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 角的大小與邊的長短「完全無關」！（頭號小二必考大伏！）
      return H.mkQ(2, 'On prolonge chacun des deux côtés droits d\'un angle aigu de 5 cm à la règle. Comment change la mesure de cet angle ?',
        'Il ne change pas du tout', ['Il grandit', 'Il rétrécit', 'Il devient un angle droit'],
        'La mesure d\'un angle ne dépend que de « l\'écartement des côtés », pas du tout de leur longueur !',
        { mode: 'mc', trap: 'Croire que plus les côtés sont longs, plus l\'angle est grand' });
    },
    function () { // T14 [陷阱] 放大鏡看直角，直角仍是直角！（不會變鈍角！）
      return H.mkQ(2, 'Léo observe un angle droit sur son livre avec une « loupe grossissant 5 fois ». Quel type d\'angle voit-il dans la loupe ?',
        'C\'est toujours un angle droit', ['Il devient un angle obtus', 'Il devient 5 angles droits', 'Il devient un angle aigu'],
        'La loupe fait seulement paraître les traits plus épais et plus longs, sans changer l\'écartement des côtés : c\'est donc toujours un angle droit !',
        { mode: 'mc', trap: 'Croire qu\'une loupe agrandit l\'angle' });
    },
    function () { // T15 [陷阱] 黑板的大直角 vs 三角尺的小直角比較
      return H.mkQ(2, 'Compare « l\'angle droit du grand tableau de la classe » et « l\'angle droit de la petite équerre ». Lequel est le plus grand ?',
        'Les deux angles droits sont de même mesure', ['L\'angle droit du grand tableau est plus grand', 'L\'angle droit de la petite équerre est plus grand', 'Impossible de comparer'],
        'Tous les angles droits ont exactement la même ouverture, ils sont tous égaux !',
        { mode: 'mc', trap: 'Tous les angles droits sont égaux' });
    },
    function () { // T16 [陷阱] 紅領巾（等腰鈍角三角形）有幾個銳角、幾個鈍角？
      return H.mkQ(2, 'Parmi les 3 angles d\'un triangle obtusangle, combien d\'angles obtus peut-il y avoir au maximum ? Que sont les autres ?',
        'Un seul angle obtus, et les 2 autres sont aigus', ['Il peut y avoir 2 angles obtus', '1 angle obtus, 1 angle droit et 1 angle aigu', 'Les 3 sont des angles obtus'],
        'Un triangle ne peut avoir au maximum qu\'1 seul angle obtus (ou 1 seul angle droit) ; les 2 autres sont forcément aigus !',
        { mode: 'mc', trap: 'Un triangle a au maximum 1 angle obtus' });
    },
    function () { // T17 [陷阱] 鐘面 3 時 30 分「不是」直角！（是銳角！附 SVG）
      return H.mkQ(2, 'Observe l\'horloge ci-contre indiquant « 3 h 30 ». L\'angle entre la petite aiguille et la grande aiguille est-il droit, aigu ou obtus ? (Attention, la petite aiguille a dépassé le 3 !)',
        'Angle aigu', ['Angle droit', 'Angle obtus', 'Angle plat'],
        'À 3 h 30, la petite aiguille est exactement à mi-chemin entre 3 et 4, à seulement 2.5 graduations horaires de la grande aiguille sur le 6 (moins que les 3 graduations d\'un angle droit) : c\'est donc un angle aigu !',
        { mode: 'mc', svg: H.SVG2.clockFace(3, 30), trap: 'Confondre l\'angle à 3 h 30 avec un angle droit (c\'est un angle aigu)' });
    },
    function () { // T18 [陷阱] 兩條曲邊圍成的尖口不是角！
      return H.mkQ(2, 'Lequel de ces dessins « ne possède pas » d\'angle au sens mathématique ?',
        'Cercle', ['Carré', 'Triangle', 'Rectangle'],
        'Les deux côtés d\'un angle doivent être des « segments droits » ; un cercle n\'a qu\'une ligne courbe et aucun côté droit, donc il n\'a pas d\'angle.',
        { mode: 'mc', trap: 'Les côtés d\'un angle doivent être droits' });
    },
    function () { // T19 [高階] 數組合角（從同一頂點畫出 3 條射線共有 3 個角！）
      return H.mkQ(3, '(Défi) À partir d\'un même sommet O, on trace 3 demi-droites dans des directions différentes (comme un éventail ouvert à trois branches). Combien d\'angles peut-on compter en tout sur la figure ? (N\'oublie pas de compter le grand angle formé en les réunissant !)',
        '3', ['2 pièces', '1 pièce', '6'],
        '1 petit angle à gauche + 1 petit angle à droite + 1 grand angle formé par les deux réunis = 2 + 1 = 3 angles !',
        { mode: 'mc', trap: 'Oublier de compter le grand angle composé en comptant les angles' });
    },
    function () { // T20 [高階] 長方形紙剪去一個角後剩下多少個直角？（3 個！）
      return H.mkQ(3, '(Défi) On coupe en ligne droite un coin d\'une feuille rectangulaire (sans passer par d\'autres sommets). Combien reste-t-il « d\'angles droits » dans le pentagone obtenu ?',
        '3 angles droits (et 2 nouveaux angles obtus)', ['4 angles droits', '2 angles droits', '5 angles droits'],
        'Des 4 angles droits de départ, 1 a été coupé, il en reste donc 3, et la nouvelle découpe forme 2 angles obtus !',
        { mode: 'mc', trap: 'Il reste 3 angles droits après avoir coupé un coin du rectangle' });
    }
  ];

  // =========================================================================
  // 14. MATH-P2-14-PERP：垂直線（20 種題型，附垂直線 SVG！）
  // =========================================================================
  B.P2['MATH-P2-14-PERP'] = [
    function () { // T01 辨認垂直線（附 SVG）
      return H.mkQ(1, 'Observe la figure ci-contre. Comment appelle-t-on ces deux droites qui se coupent à angle droit ?',
        'Droites perpendiculaires', ['Droites parallèles', 'Ligne courbe', 'Droites obliques'],
        'Deux droites qui se coupent en formant un angle droit sont des droites perpendiculaires.',
        { mode: 'mc', svg: H.SVG2.perpFig('perp') });
    },
    function () { // T02 辨認非垂直的斜交線（附 SVG）
      return H.mkQ(1, 'Observe les deux droites sécantes ci-contre. Sont-elles perpendiculaires ?',
        'Non, car elles ne forment pas d\'angle droit à leur intersection', ['Oui, dès que deux droites se coupent elles sont perpendiculaires', 'Oui, car ce sont toutes les deux des droites', 'Impossible à déterminer'],
        'Elles se coupent en formant des angles aigus et obtus et non un angle droit, donc elles ne sont pas perpendiculaires !',
        { mode: 'mc', svg: H.SVG2.perpFig('slanted') });
    },
    function () { // T03 生活中的垂直線實例
      var good = H.pick(['Deux bords droits adjacents d\'un manuel de mathématiques', 'Le bord horizontal et le bord vertical adjacents du tableau', 'L\'intersection de la barre horizontale et de la barre verticale d\'une croix', 'Deux côtés adjacents d\'un carreau de carrelage carré']);
      return H.mkQ(1, 'Laquelle des situations suivantes représente le mieux des « droites perpendiculaires » ?',
        good, ['Les deux rails parallèles d\'une voie ferrée rectiligne', 'Les deux branches de la lettre « V »', 'Les deux rampes inclinées du toboggan'],
        good + ' se coupent à angle droit ; ce sont des droites perpendiculaires.', { mode: 'mc' });
    },
    function () { // T04 長方形有多少對互相垂直的相鄰邊
      return H.mkQ(1, 'Combien de paires de côtés adjacents perpendiculaires (c\'est-à-dire d\'angles droits) un rectangle possède-t-il au total ?',
        '4 paires', ['2 paires', '1 paire', '8 paires'],
        'Un rectangle a 4 angles droits ; chaque angle droit correspond à 1 paire de côtés adjacents perpendiculaires, soit 4 paires au total.', { mode: 'fill' });
    },
    function () { // T05 辨認大寫字母中的垂直線
      var good = H.pick(['L', 'T', 'H', 'E', 'F']);
      return H.mkQ(1, 'Parmi les lettres majuscules d\'imprimerie standard de l\'alphabet, laquelle contient des « segments perpendiculaires » ?',
        good, ['V', 'W', 'Z'],
        'La lettre ' + good + ' a un trait horizontal et un trait vertical qui se coupent à angle droit ; V, W et Z ne forment que des angles aigus.', { mode: 'mc' });
    },
    function () { // T06 漢字中的垂直線
      var good = H.pick(['Dizaines', '工', '土', '王', '田']);
      return H.mkQ(1, 'Parmi les caractères chinois suivants (en police d\'imprimerie standard), lequel contient des traits perpendiculaires ?',
        good, ['personne', '八', '入'],
        '"' + good + ' » a des traits horizontaux et verticaux qui se coupent à angle droit et sont perpendiculaires.', { mode: 'mc' });
    },
    function () { // T07 畫垂直線的工具
      return H.mkQ(1, 'Quel outil convient le mieux pour tracer avec précision une droite perpendiculaire à une droite passant par un point donné ?',
        'L\'équerre', ['Le compas', 'Une gomme', 'Une ficelle'],
        'On place un côté de l\'angle droit de l\'équerre le long de la droite donnée, puis on trace le long de l\'autre côté de l\'angle droit pour obtenir une perpendiculaire.', { mode: 'mc' });
    },
    function () { // T08 直角記號的畫法
      return H.mkQ(1, 'Dans une figure géométrique, quel symbole trace-t-on généralement à l\'intersection de deux droites perpendiculaires pour indiquer qu\'elles sont perpendiculaires ?',
        'Un petit carré (symbole de l\'angle droit)', ['Un cercle', 'Une ligne ondulée', 'Un astérisque'],
        'Tracer un petit carré (symbole de l\'angle droit) dans l\'angle d\'intersection indique que les deux droites forment un angle droit et sont perpendiculaires.', { mode: 'mc' });
    },
    function () { // T09 兩條垂直線相交形成幾個直角（十字形）
      return H.mkQ(1, 'Lorsque deux droites se coupent perpendiculairement en forme de « + », combien d\'angles droits se forment au total autour du point d\'intersection ?',
        '4', ['1 pièce', '2 pièces', '3'],
        'Les quatre angles d\'une intersection en croix sont tous des angles droits, soit 4 au total !', { mode: 'fill' });
    },
    function () { // T10 T 字形垂直線形成幾個直角
      return H.mkQ(1, 'Dans la lettre majuscule « T », le trait horizontal et le trait vertical sont perpendiculaires. Combien d\'angles droits y a-t-il au point d\'intersection ?',
        '2 pièces', ['1 pièce', '4', '0'],
        'Il y a 1 angle droit de chaque côté (à gauche et à droite) du point d\'intersection du « T », soit 2 angles droits au total.', { mode: 'fill' });
    },
    function () { // T11 L 字形垂直線形成幾個直角
      return H.mkQ(1, 'Dans la lettre majuscule « L », le trait vertical et le trait horizontal du bas sont perpendiculaires. Combien d\'angles droits y a-t-il au coin ?',
        '1 pièce', ['2 pièces', '4', '0'],
        'La lettre « L » n\'a qu\'1 angle droit à l\'intérieur.', { mode: 'fill' });
    },
    function () { // T12 等邊三角形有沒有垂直線
      return H.mkQ(1, 'Parmi les trois côtés d\'un « triangle équilatéral », y a-t-il des côtés perpendiculaires ?',
        'Non (car les trois angles sont aigus)', ['Oui, 1 paire', 'Oui, 2 paires', 'Oui, 3 paires'],
        'Un triangle équilatéral n\'a pas d\'angle droit, il n\'a donc aucun côté perpendiculaire.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 斜著擺放的兩條直線也可以互相垂直！（頭號小二必考大伏！附 SVG）
      return H.mkQ(2, 'Regarde la figure ci-jointe : ces deux droites inclinées se coupent à angle droit. Sont-elles des « droites perpendiculaires » ?',
        'Oui, dès qu\'elles se coupent à angle droit, elles sont perpendiculaires, même si l\'une n\'est pas horizontale et l\'autre verticale',
        ['Non, des droites perpendiculaires doivent être l\'une horizontale et l\'autre verticale', 'Non, car les lignes sont inclinées', 'Ce sont seulement des droites à angle aigu'],
        '« Perpendiculaires » signifie que l\'angle entre deux droites est un angle droit (90°). Même si toute la figure est tournée ou inclinée, elles restent perpendiculaires !',
        { mode: 'mc', svg: H.SVG2.perpFig('tiltedPerp'), trap: 'Confondre des droites perpendiculaires inclinées avec des droites non perpendiculaires' });
    },
    function () { // T14 [陷阱] 兩條線目前沒碰到，延長後垂直相交也是垂直線概念
      return H.mkQ(2, 'Un carré est divisé en quatre parties par ses deux diagonales qui se croisent. Quelle est la relation entre les « deux diagonales » du carré ?',
        'Elles sont perpendiculaires (elles se coupent en formant 4 angles droits)', ['Elles sont parallèles', 'Elles ne se coupent pas', 'Elles se coupent en formant des angles obtus'],
        'Les deux diagonales d\'un carré sont perpendiculaires en leur centre !',
        { mode: 'mc', trap: 'Les diagonales d\'un carré sont perpendiculaires' });
    },
    function () { // T15 [陷阱] 點到直線的最短距離是「垂直線段」！（過馬路走直線）
      return H.mkQ(2, 'Chloé se tient à 3 m du bord rectiligne d\'une piscine. Pour atteindre le bord par le « chemin le plus court », quel trajet doit-elle suivre ?',
        'Marcher en ligne droite perpendiculairement au bord de la piscine', ['Marcher en diagonale vers la gauche', 'Marcher en diagonale vers la droite', 'Suivre un chemin courbe'],
        'Parmi tous les segments reliant un point à une droite, le « segment perpendiculaire est le plus court » !',
        { mode: 'mc', trap: 'La distance la plus courte d\'un point à une droite est le segment perpendiculaire' });
    },
    function () { // T16 [陷阱] 字母「H」裏共有多少個直角（4 個！）
      return H.mkQ(2, 'Dans la lettre majuscule d\'imprimerie « H », la barre horizontale centrale est perpendiculaire aux deux barres verticales de gauche et de droite. Combien d\'angles droits forme-t-elle au total ?',
        '4', ['2 pièces', '1 pièce', '8'],
        'L\'intersection de gauche a 1 angle droit en haut et 1 en bas (2), et celle de droite en a aussi 1 en haut et 1 en bas (2), soit 4 angles droits au total !',
        { mode: 'fill', trap: 'Oublier de compter à la fois le haut et le bas pour les angles droits de la lettre H' });
    },
    function () { // T17 [陷阱] 過直線外一點能畫多少條垂直線？（只能畫 1 條！）
      return H.mkQ(2, 'Par un point P situé en dehors d\'une droite, combien de droites perpendiculaires à cette droite peut-on tracer au maximum ?',
        'On ne peut en tracer qu\'1 seule', ['On peut en tracer 2', 'On peut en tracer une infinité', 'On ne peut en tracer aucune'],
        'Par un point extérieur à une droite, il passe une et une seule droite perpendiculaire à la droite donnée !',
        { mode: 'mc', trap: 'Une seule perpendiculaire par un point extérieur à une droite' });
    },
    function () { // T18 [陷阱] 垂直是「互相」的（不能只說一條線是垂直線）
      return H.mkQ(2, 'La droite A et la droite B se coupent à angle droit. Laquelle des affirmations suivantes est la plus exacte ?',
        'La droite A est perpendiculaire à la droite B, et la droite B est aussi perpendiculaire à la droite A (elles sont mutuellement perpendiculaires)',
        ['Seule la droite A est perpendiculaire, pas la droite B', 'Seule la droite horizontale s\'appelle une perpendiculaire', 'Les deux droites sont parallèles'],
        'La perpendicularité est une relation « réciproque » entre deux droites ; on ne peut pas dire qu\'une seule droite est perpendiculaire isolément.',
        { mode: 'mc', trap: 'La perpendicularité est une relation symétrique et réciproque' });
    },
    function () { // T19 [高階] 漢字「田」字格共有多少個小直角？（思考題）
      return H.mkQ(3, '(Défi) À l\'aide d\'une règle, on trace un « 田 » composé de 4 petits carrés. Combien d\'angles droits de 90° les 4 petits carrés contiennent-ils au total ? (Chaque petit carré a 4 angles)',
        '16', ['4', '8', '12 nombres'],
        'Chaque petit carré contient 4 angles droits à l\'intérieur : 4 × 4 = 16 angles droits !',
        { mode: 'fill', trap: 'La grille 2×2 contient 4×4 = 16 angles droits intérieurs' });
    },
    function () { // T20 [高階] 兩條垂直線與第三條線構成直角三角形
      return H.mkQ(3, '(Défi) Sur une feuille, trace d\'abord deux segments perpendiculaires AB et BC (qui se coupent au point B), puis relie les points A et C par un segment. Quelle figure obtient-on ?',
        'Un triangle rectangle', ['Carré', 'Rectangle', 'Un triangle équilatéral'],
        'Trois côtés droits forment un triangle, et comme l\'angle B est un angle droit, on obtient forcément un triangle rectangle !',
        { mode: 'mc', trap: 'Relier les extrémités de deux segments perpendiculaires forme toujours un triangle rectangle' });
    }
  ];

  // =========================================================================
  // 15. MATH-P2-15-QUADS：正方形與長方形的邊角特性（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-15-QUADS'] = [
    function () { // T01 正方形的核心特性
      return H.mkQ(1, 'À propos du « carré », laquelle des descriptions suivantes est entièrement exacte ?',
        'Les quatre côtés ont tous la même longueur et les quatre angles sont tous des angles droits',
        ['Seuls deux côtés opposés sont égaux et les quatre angles sont droits', 'Les quatre côtés sont égaux, mais il n\'y a pas d\'angle droit', 'Seuls trois angles sont droits'],
        'Un carré réunit deux propriétés : 4 côtés tous égaux + 4 angles tous droits.', { mode: 'mc' });
    },
    function () { // T02 長方形的核心特性
      return H.mkQ(1, 'À propos du « rectangle », laquelle des descriptions suivantes est « exacte » ?',
        'Les côtés opposés ont la même longueur et les quatre angles sont tous des angles droits',
        ['Les quatre côtés sont forcément tous égaux', 'Il n\'y a que deux angles droits', 'Il n\'y a aucun côté parallèle'],
        'Un rectangle a ses côtés opposés deux à deux de même longueur et ses quatre angles droits.', { mode: 'mc' });
    },
    function () { // T03 已知正方形一邊求另外三邊
      var s = H.ri(5, 16);
      return H.mkQ(1, 'Un côté d\'un carré mesure ' + s + ' cm. Quelle est la longueur de chacun des trois autres côtés (en cm) ?',
        'Tous mesurent ' + s + ' cm', ['Tous mesurent ' + (s * 2) + ' cm', 'Impossible à savoir', 'Respectivement ' + s + ', ' + (s + 2) + ', ' + (s + 2) + ' cm'],
        'Les quatre côtés d\'un carré ont tous la même longueur, donc chacun mesure ' + s + ' cm。', { mode: 'mc' });
    },
    function () { // T04 已知長方形長與闊求另外兩邊
      var L = H.ri(9, 18), W = H.ri(4, 8);
      return H.mkQ(1, 'Le côté supérieur d\'un rectangle mesure ' + L + ' cm et le côté gauche mesure ' + W + ' cm. Quelles sont les longueurs du côté inférieur et du côté droit (en cm) ?',
        'Côté inférieur : ' + L + ' cm, côté droit : ' + W + ' cm',
        ['Côté inférieur : ' + W + ' cm, côté droit : ' + L + ' cm', 'Les deux mesurent ' + L + ' cm', 'Les deux mesurent ' + W + ' cm'],
        'Les côtés opposés d\'un rectangle sont égaux : côté inférieur = côté supérieur = ' + L + ' cm, côté droit = côté gauche = ' + W + ' cm。', { mode: 'mc' });
    },
    function () { // T05 正方形與長方形的相同點
      return H.mkQ(1, 'Quel est le « point commun » entre le carré et le rectangle ?',
        'Tous deux ont 4 côtés droits, des côtés opposés égaux et 4 angles droits',
        ['Leurs 4 côtés sont toujours égaux', 'Tous deux n\'ont que 2 angles droits', 'Aucun des deux n\'est un quadrilatère'],
        'Tous deux sont des quadrilatères avec 4 angles droits et des côtés opposés égaux et parallèles.', { mode: 'mc' });
    },
    function () { // T06 選飲管砌長方形
      return H.mkQ(1, 'Pour former un « rectangle » avec 4 pailles, quel ensemble de pailles faut-il choisir ?',
        '5 cm, 5 cm, 8 cm, 8 cm', ['5 cm, 6 cm, 7 cm, 8 cm', '4 cm, 4 cm, 4 cm, 7 cm', '3 cm, 5 cm, 8 cm, 8 cm'],
        'Les côtés opposés d\'un rectangle sont égaux ; il faut donc deux paires de pailles de même longueur (5, 5 et 8, 8).', { mode: 'mc' });
    },
    function () { // T07 選飲管砌正方形
      return H.mkQ(1, 'Pour construire un carré avec 4 pailles, comment doivent être les longueurs de ces 4 pailles ?',
        'Les 4 pailles doivent avoir exactement la même longueur', ['2 longues et 2 courtes', '3 de même longueur et 1 différente', 'Les 4 pailles de longueurs toutes différentes'],
        'Les quatre côtés d\'un carré doivent être de même longueur.', { mode: 'mc' });
    },
    function () { // T08 正方形四邊總長（周界概念預熱）
      var s = H.ri(4, 9);
      return H.mkQ(1, 'On utilise du fil de fer pour former un carré de ' + s + ' cm de côté. Quelle longueur totale de fil de fer faut-il (en cm) ?',
        (s * 4) + ' cm', [(s * 2) + ' cm', (s + 4) + ' cm', (s * 3) + ' cm'],
        'Les quatre côtés sont égaux : ' + s + ' × 4 = ' + (s * 4) + ' cm。', { mode: 'fill' });
    },
    function () { // T09 長方形四邊總長
      var L = H.ri(7, 12), W = H.ri(3, 6), tot = L + L + W + W;
      return H.mkQ(1, 'Une carte rectangulaire mesure ' + L + ' cm de long et ' + W + ' cm de large. Quelle est la longueur totale de ses quatre côtés (en cm) ?',
        tot + ' cm', [(L + W) + ' cm', (L * W) + ' cm', (2 * L + W) + ' cm'],
        L + ' + ' + W + ' + ' + L + ' + ' + W + ' = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T10 釘板圍正方形（每邊格數相同）
      var g = H.ri(3, 6);
      return H.mkQ(1, 'Sur un géoplan carré à picots, si le côté du haut occupe ' + g + ' intervalles, combien d\'intervalles le côté gauche doit-il occuper ?',
        g + ' intervalles', [(g * 2) + ' intervalles', (g - 1) + ' intervalles', (g + 1) + ' intervalles'],
        'Les quatre côtés d\'un carré sont de même longueur, donc chaque côté occupe ' + g + ' intervalles.', { mode: 'fill' });
    },
    function () { // T11 四邊形基本邊與頂點數
      return H.mkQ(1, 'Combien de côtés droits et combien de sommets tout quadrilatère possède-t-il obligatoirement ?',
        '4 côtés droits, 4 sommets', ['3 côtés droits, 3 sommets', '4 côtés droits, 2 sommets', '5 côtés droits, 5 sommets'],
        'Comme son nom l\'indique, un quadrilatère a 4 côtés droits et 4 angles (sommets).', { mode: 'mc' });
    },
    function () { // T12 兩個相同正方形並排拼成甚麼圖形
      return H.mkQ(1, 'Si l\'on place côte à côte deux carrés de taille exactement identique, quelle figure obtient-on ?',
        'Rectangle', ['Carré', 'Triangle', 'Cercle'],
        'En les assemblant côte à côte, la longueur double tandis que la largeur reste la même et les quatre angles restent droits : on obtient un rectangle !', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 香港集合包含定義：正方形是特殊的長方形！（核心必考！）
      return H.mkQ(2, 'Selon la classification des quadrilatères du programme de mathématiques du primaire de Hong Kong, laquelle des affirmations suivantes est « exacte » ?',
        'Le carré est un rectangle particulier (le carré appartient à la famille des rectangles)',
        ['Le carré n\'est pas un rectangle', 'Tous les rectangles sont des carrés', 'Le rectangle n\'est pas un quadrilatère'],
        'Par définition, un rectangle a « quatre angles droits et des côtés opposés de même longueur ». Le carré remplit parfaitement ces conditions : le carré est donc un rectangle particulier !',
        { mode: 'mc', trap: 'Définition inclusive : un carré est un rectangle' });
    },
    function () { // T14 [陷阱] 旋轉 45° 斜放的正方形「仍然是正方形」（不是變了菱形就不是正方形！）
      return H.mkQ(2, 'Si l\'on fait pivoter une feuille carrée de 45° pour placer une pointe vers le haut (comme un diamant), est-ce toujours un carré ?',
        'Oui, c\'est toujours un carré (la rotation ne change pas la forme)',
        ['Non, c\'est devenu un triangle', 'Non, un carré doit être posé à plat', 'C\'est devenu une figure sans angles droits'],
        'La rotation ne change ni la longueur des côtés ni les angles droits ! Ses quatre côtés restent égaux et ses quatre angles droits : c\'est toujours un carré !',
        { mode: 'mc', trap: 'Un carré pivoté de 45° reste un carré' });
    },
    function () { // T15 [陷阱] 從長方形紙剪出「最大」正方形，邊長等於長方形的「闊」！
      var L = H.ri(11, 18), W = H.ri(6, 10);
      return H.mkQ(2, 'Dans une feuille rectangulaire de ' + L + ' cm de long et ' + W + ' cm, on découpe « le plus grand carré possible ». Quelle est la longueur du côté de ce carré, en cm ?',
        W + ' cm', [L + ' cm', (L - W) + ' cm', Math.round((L + W) / 2) + ' cm'],
        'Les 4 côtés d\'un carré sont égaux : le maximum possible est donc la plus petite dimension (la largeur) : ' + W + ' cm (si l\'on prenait ' + L + ' cm, la feuille ne serait pas assez large !).',
        { mode: 'fill', trap: 'Plus grand carré découpé dans un rectangle : côté = largeur' });
    },
    function () { // T16 [陷阱] 承上：剪去最大正方形後，餘下的長方形長與闊是多少？
      var L = 14, W = 9; // 餘下 9 cm × 5 cm！
      return H.mkQ(2, 'Dans une feuille rectangulaire de ' + L + ' cm de long et ' + W + ' cm, on découpe le plus grand carré possible (côté de ' + W + ' cm). Quelles sont la longueur et la largeur du petit rectangle restant, en cm ?',
        W + ' cm et ' + (L - W) + ' cm',
        [L + ' cm et ' + (L - W) + ' cm', (L - W) + ' cm et ' + (L - W) + ' cm', W + ' cm et ' + W + ' cm'],
        'Longueur initiale ' + L + ' cm moins ' + W + ' cm donne ' + (L - W) + ' cm, et l\'autre côté mesure toujours ' + W + ' cm!',
        { mode: 'mc', trap: 'Dimensions du rectangle restant après découpe du plus grand carré' });
    },
    function () { // T17 [陷阱] 最少用多少個相同的正方形才能拼成一個「更大」的正方形？（4 個，不是 2 個！）
      return H.mkQ(2, 'Combien de petits carrés identiques en carton faut-il au minimum pour former, sans superposition, un « plus grand carré » ?',
        '4 carrés (2 × 2)', ['2 carrés', '3 carrés', '6 carrés'],
        'Avec 2 carrés on obtient un rectangle, avec 3 carrés une forme en L ou une bande. Il faut au minimum 2 × 2 = 4 carrés pour former un plus grand carré !',
        { mode: 'mc', trap: 'Former un plus grand carré nécessite au moins 4 carrés (pas 2)' });
    },
    function () { // T18 [陷阱] 已知四邊總長求正方形邊長
      var s = H.ri(6, 12), tot = s * 4;
      return H.mkQ(2, 'Une ficelle de ' + tot + ' centimètres forme exactement un carré. Quelle est la longueur du côté de ce carré, en centimètres ?',
        s + ' centimètres', [(tot / 2) + ' centimètres', (tot - 4) + ' centimètres', (s + 2) + ' centimètres'],
        'Les 4 côtés du carré sont égaux : ' + tot + ' ÷ 4 = ' + s + ' centimètres.',
        { mode: 'fill', trap: 'Retrouver le côté d\'un carré à partir de son périmètre' });
    },
    function () { // T19 [高階] 數「田」字格內共有多少個正方形（4 小 ＋ 1 大 ＝ 5 個！）
      return H.mkQ(3, '(Défi) On assemble 4 petits carrés identiques en grille 2 × 2. Combien de carrés peut-on compter au total dans toute la figure ? (N\'oubliez pas le grand carré extérieur !)',
        '5', ['4', '6', '8'],
        '4 petits carrés + 1 grand carré extérieur = 5 carrés !',
        { mode: 'fill', trap: 'Oubli du grand carré extérieur en comptant une figure composée' });
    },
    function () { // T20 [高階] 數 3 格並排長條中共有多少個長方形（3＋2＋1 ＝ 6 個！）
      return H.mkQ(3, '(Défi) On aligne côte à côte 3 petits rectangles en une bande horizontale (comme 3 wagons de train attachés). Combien de rectangles de toutes tailles peut-on compter au total sur la figure ?',
        '6', ['3', '4', '5'],
        '3 rectangles simples + 2 rectangles de 2 wagons + 1 grand rectangle de 3 wagons = 3 + 2 + 1 = 6 rectangles !',
        { mode: 'fill', trap: 'Oubli des rectangles formés par l\'assemblage de 2 ou 3 parties' });
    }
  ];

  // =========================================================================
  // 16. MATH-P2-16-COMPASS：四個主要方向（東、南、西、北，20 種題型）
  // =========================================================================
  function genMap2() {
    var ps = H.pickN(['école', 'parc', 'centre commercial', 'piscine', 'bibliothèque', 'la gare', 'la poste', 'le kiosque'], 5);
    return { N: ps[0], S: ps[1], E: ps[2], W: ps[3], C: ps[4], svg: H.SVG2.compass4(ps[0], ps[1], ps[2], ps[3], ps[4]) };
  }

  B.P2['MATH-P2-16-COMPASS'] = [
    function () { // T01 看十字地圖讀北方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Regarde le plan : dans quelle direction se trouve « ' + m.N + ' » est, par rapport à « ' + m.C + ' » ?',
        'nord', ['sud', 'est', 'ouest'],
        'La rose des vents indique le nord en haut : ' + m.N + ' Quel jour est entre ' + m.C + ' se trouve au-dessus, c\'est-à-dire au nord.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 看十字地圖讀南方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Regarde le plan : dans quelle direction se trouve « ' + m.S + ' » est, par rapport à « ' + m.C + ' » ?',
        'sud', ['nord', 'est', 'ouest'],
        'Le nord est en haut et le sud en bas : ' + m.S + ' Quel jour est entre ' + m.C + ' se trouve en dessous, c\'est-à-dire au sud.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 看十字地圖讀東方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Regarde le plan : dans quelle direction se trouve « ' + m.E + ' » est, par rapport à « ' + m.C + ' » ?',
        'est', ['ouest', 'nord', 'sud'],
        'L\'ouest est à gauche et l\'est à droite : ' + m.E + ' Quel jour est entre ' + m.C + ' se trouve à droite, c\'est-à-dire à l\'est.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T04 看十字地圖讀西方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Regarde le plan : dans quelle direction se trouve « ' + m.W + ' » est, par rapport à « ' + m.C + ' » ?',
        'ouest', ['est', 'nord', 'sud'],
        'L\'ouest est à gauche et l\'est à droite : ' + m.W + ' Quel jour est entre ' + m.C + ' se trouve à gauche, c\'est-à-dire à l\'ouest.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T05 給方向找地點（附 SVG）
      var m = genMap2();
      var pack = H.pick([['nord', m.N], ['sud', m.S], ['est', m.E], ['ouest', m.W]]);
      var bads = [m.N, m.S, m.E, m.W].filter(function (x) { return x !== pack[1]; });
      return H.mkQ(1, 'Regarde le plan : quel lieu est situé au « ' + m.C + '"【' + pack[0] + '] ?',
        pack[1], bads,
        'En partant de ' + m.C + ' vers ' + pack[0] + ', on trouve juste ' + pack[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T06 太陽升起與落下方向
      return H.mkQ(1, 'Chaque matin, dans quelle direction le soleil se lève-t-il ? Et le soir, dans quelle direction se couche-t-il ?',
        'Il se lève à l\'est et se couche à l\'ouest', ['Il se lève à l\'ouest et se couche à l\'est', 'Il se lève au nord et se couche au sud', 'Il se lève au sud et se couche au nord'],
        'Le soleil se lève à l\'est et se couche à l\'ouest.', { mode: 'mc' });
    },
    function () { // T07 東與西相對、南與北相對
      var pack = H.pick([['est', 'ouest'], ['ouest', 'est'], ['nord', 'sud'], ['sud', 'nord']]);
      return H.mkQ(1, 'Quelle est la direction opposée à « ' + pack[0] + ' » ?',
        pack[1], [pack[0], pack[0] === 'est' || pack[0] === 'ouest' ? 'nord' : 'est', pack[0] === 'est' || pack[0] === 'ouest' ? 'sud' : 'ouest'],
        'L\'est et l\'ouest sont opposés, le sud et le nord sont opposés.', { mode: 'mc' });
    },
    function () { // T08 面向北方時的左右前後
      return H.mkQ(1, 'Lorsque tu es face au « nord », quelles directions se trouvent respectivement derrière toi, à ta gauche et à ta droite ?',
        'Derrière : sud, à gauche : ouest, à droite : est',
        ['Derrière : sud, à gauche : est, à droite : ouest', 'Derrière : est, à gauche : ouest, à droite : sud', 'Derrière : ouest, à gauche : sud, à droite : est'],
        'Face au nord : devant c\'est le nord, derrière le sud, à gauche l\'ouest et à droite l\'est.', { mode: 'mc' });
    },
    function () { // T09 面向東方時的左右前後
      return H.mkQ(1, 'Le matin, Léo se tient face au soleil levant (à l\'est). Quelle direction se trouve derrière lui ?',
        'ouest', ['est', 'nord', 'sud'],
        'Face à l\'est, la direction derrière lui est forcément son opposé : l\'ouest.', { mode: 'mc' });
    },
    function () { // T10 順時針四方向順序
      return H.mkQ(1, 'Sur une boussole, en partant du « nord » dans le sens des aiguilles d\'une montre, par quelles directions passe-t-on dans l\'ordre ?',
        'Nord → Est → Sud → Ouest', ['Nord → Ouest → Sud → Est', 'Nord → Sud → Est → Ouest', 'Est → Nord → Ouest → Sud'],
        'Pour retenir l\'ordre dans le sens horaire : « Nord, Est, Sud, Ouest ».', { mode: 'mc' });
    },
    function () { // T11 辨別指南針工具用途
      return H.mkQ(1, 'Si l\'on se perd en randonnée, quel outil nous aide à repérer le nord, le sud, l\'est et l\'ouest ?',
        'Une boussole', ['Une règle', 'Balance', 'Un verre mesureur'],
        'La boussole utilise le champ magnétique terrestre pour indiquer le nord et le sud.', { mode: 'mc' });
    },
    function () { // T12 由南走到北（經過中心，附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Regarde le plan : Chloé part de « ' + m.S + ' », passe par « ' + m.C + ' » et arrive à « ' + m.N + ' ». Dans quelle direction a-t-elle toujours marché ?',
        'nord', ['sud', 'est', 'ouest'],
        'En allant tout droit du bas vers le haut, la direction est le nord.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 參考點互換：「A 在 B 的東方 → B 在 A 的哪一方？」
      var pl = H.pickTwo(H.PLACES);
      return H.mkQ(2, pl[0] + ' Quel jour est entre ' + pl[1] + ' est à l\'est. Alors, ' + pl[1] + ' Quel jour est entre ' + pl[0] + ' dans quelle direction ?',
        'ouest', ['est', 'nord', 'sud'],
        'Si l\'on inverse le point d\'observation, la direction s\'inverse forcément : ' + pl[1] + ' Quel jour est entre ' + pl[0] + ' est à l\'ouest !',
        { mode: 'mc', trap: 'Inversion du point de référence : la direction s\'inverse' });
    },
    function () { // T14 [陷阱] 面向「南方」時，左面是東方、右面是西方！（勿套用左西右東！）
      return H.mkQ(2, 'Emma se tient face au « sud ». Quelle direction se trouve à sa droite ? (Attention à ne pas confondre avec l\'est !)',
        'ouest', ['est', 'nord', 'sud'],
        'Face au sud, on a fait un demi-tour : la gauche devient l\'est et la droite devient l\'ouest !',
        { mode: 'mc', trap: 'Face au sud, la gauche et la droite s\'inversent' });
    },
    function () { // T15 [陷阱] 面向「西方」時，右面是北方！
      return H.mkQ(2, 'Le soir, Lucas se tient face au soleil couchant (à l\'ouest). Quelle direction se trouve à sa droite ?',
        'nord', ['sud', 'est', 'ouest'],
        'Face à l\'ouest, dans le sens des aiguilles d\'une montre (ouest → nord), la droite est bien le nord !',
        { mode: 'mc', trap: 'Face à l\'ouest, la droite est le nord' });
    },
    function () { // T16 [陷阱] 非中心參考點問答（「中心在東邊建築的哪一方」，附 SVG）
      var m = genMap2();
      return H.mkQ(2, 'Regarde le plan : dans quelle direction se trouve « ' + m.C + ' » est, par rapport à « ' + m.E + ' » ? (Attention à bien observer depuis « ' + m.E + ' » !)',
        'ouest', ['est', 'nord', 'sud'],
        'En se tenant à ' + m.E + ' et en regardant vers ' + m.C + ', c\'est à gauche, c\'est-à-dire à l\'ouest !',
        { mode: 'mc', svg: m.svg, trap: 'Le point de référence n\'est pas au centre du plan' });
    },
    function () { // T17 [陷阱] 兩步路線（先向西、再向南，附 SVG）
      var m = genMap2();
      return H.mkQ(2, 'Regarde le plan : Léo part de « ' + m.E + ' », va d\'abord à « ' + m.C + ' », puis va à « ' + m.S + ' ». Dans quelles deux directions a-t-il marché successivement ?',
        'D\'abord vers l\'ouest, puis vers le sud', ['D\'abord vers l\'est, puis vers le sud', 'D\'abord vers l\'ouest, puis vers le nord', 'D\'abord vers le sud, puis vers l\'ouest'],
        m.E + ' → ' + m.C + ' va vers la gauche (l\'ouest), ' + m.C + ' → ' + m.S + ' va vers le bas (le sud).',
        { mode: 'mc', svg: m.svg, trap: 'Déterminer deux directions successives' });
    },
    function () { // T18 [陷阱] 吹「北風」是從北方吹向南方！
      return H.mkQ(2, 'En hiver souffle un « vent du nord » (le vent vient du nord). Dans quelle direction le drapeau de la cour va-t-il flotter ?',
        'sud', ['nord', 'est', 'ouest'],
        'Un vent du nord souffle du nord vers le sud : le drapeau flotte donc vers le sud !',
        { mode: 'mc', trap: 'La direction du vent indique d\'où il vient ; le drapeau flotte dans la direction opposée' });
    },
    function () { // T19 [高階] 根據線索排列四座建築位置（推理題）
      return H.mkQ(3, '(Logique) Quatre magasins sont alignés d\'ouest en est : la boulangerie est à l\'ouest de la librairie, le magasin de jouets est à l\'est de la librairie et le fleuriste est à l\'ouest de la boulangerie. Quel magasin est le plus à l\'ouest ?',
        'Le fleuriste', ['boulangerie', 'librairie', 'magasin de jouets'],
        'D\'ouest en est : fleuriste → boulangerie → librairie → magasin de jouets. Le plus à l\'ouest est le fleuriste !',
        { mode: 'mc', trap: 'Raisonnement multi-conditions sur un alignement est-ouest' });
    },
    function () { // T20 [高階] 兩次連續轉向定位
      return H.mkQ(3, '(Défi) Léo est d\'abord face au « nord ». Il fait d\'abord un « quart de tour à droite », puis un « demi-tour ». Dans quelle direction est-il finalement tourné ?',
        'ouest', ['est', 'sud', 'nord'],
        'Face au nord → à droite, il est face à l\'« est » → puis demi-tour (direction opposée), il est face à l\'« ouest » !',
        { mode: 'mc', trap: 'Quart de tour à droite suivi d\'un demi-tour' });
    }
  ];

  // =========================================================================
  // 17. MATH-P2-17-PICTO：象形圖（一格代表 1，20 種題型，全數附零劇透 SVG！）
  // =========================================================================
  function genPicto() {
    var cats = H.pickN(['pomme', 'orange', 'banane', 'raisin', 'la pastèque', 'la fraise'], 4);
    var vals = H.shuffle([3, 5, 6, 8]);
    return { cats: cats, vals: vals, svg: H.SVG2.pictoChart(cats, vals, 'personne') };
  }

  B.P2['MATH-P2-17-PICTO'] = [
    function () { // T01 點數單項數量（附 SVG）
      var p = genPicto(), idx = H.ri(0, 3);
      return H.mkQ(1, 'D\'après le pictogramme ci-joint (chaque ● représente 1 personne), combien de personnes aiment « ' + p.cats[idx] + ' » ?',
        p.vals[idx] + ' personnes', [(p.vals[idx] + 1) + ' personnes', (p.vals[idx] - 1) + ' personnes', (p.vals[idx] + 2) + ' personnes'],
        'Compte les points sur la ligne « ' + p.cats[idx] + ' » : il y en a ' + p.vals[idx] + ' = ' + p.vals[idx] + ' élèves.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T02 找出最多人喜歡的項目（SVG）
      var p = genPicto(), mx = Math.max.apply(null, p.vals), idx = p.vals.indexOf(mx);
      return H.mkQ(1, 'D\'après le pictogramme ci-joint, quel est le fruit préféré des élèves ?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        p.cats[idx] + ' a ' + mx + ' ●, soit le plus grand nombre des quatre.',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T03 找出最少人喜歡的項目（SVG）
      var p = genPicto(), mn = Math.min.apply(null, p.vals), idx = p.vals.indexOf(mn);
      return H.mkQ(1, 'D\'après le pictogramme ci-joint, quel est le fruit le moins aimé des élèves ?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        p.cats[idx] + ' n\'a que ' + mn + ' ●, soit le plus petit nombre des quatre.',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T04 最多與最少相差多少人（SVG）
      var p = genPicto(), mx = Math.max.apply(null, p.vals), mn = Math.min.apply(null, p.vals);
      return H.mkQ(1, 'D\'après le graphique, quelle est la différence entre le nombre d\'élèves qui aiment le fruit le plus populaire et le moins populaire ?',
        (mx - mn) + ' personnes', [(mx + mn) + ' personnes', mx + ' personnes', mn + ' personnes'],
        mx + ' − ' + mn + ' = ' + (mx - mn) + ' élèves.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T05 計算全部總人數（SVG）
      var p = genPicto(), tot = p.vals[0] + p.vals[1] + p.vals[2] + p.vals[3];
      return H.mkQ(1, 'D\'après le graphique, combien d\'élèves ont été interrogés au total dans cette enquête ?',
        tot + ' enfants', [(tot - 2) + ' enfants', (tot + 2) + ' enfants', (tot - p.vals[0]) + ' enfants'],
        p.vals.join(' + ') + ' = ' + tot + ' élèves.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T06 兩指定項目合共人數（SVG）
      var p = genPicto(), sum = p.vals[0] + p.vals[1];
      return H.mkQ(1, 'D\'après le graphique, pour « ' + p.cats[0] + ' » et « ' + p.cats[1] + ' », combien d\'élèves les aiment au total ?',
        sum + ' personnes', [Math.abs(p.vals[0] - p.vals[1]) + ' personnes', (sum + 1) + ' personnes', (p.vals[2] + p.vals[3]) + ' personnes'],
        p.vals[0] + ' + ' + p.vals[1] + ' = ' + sum + ' élèves.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T07 兩指定項目相差人數（SVG）
      var p = genPicto(), diff = Math.abs(p.vals[1] - p.vals[2]);
      return H.mkQ(1, 'D\'après le graphique, pour « ' + p.cats[1] + ' » et « ' + p.cats[2] + ' », quelle est la différence du nombre d\'élèves ?',
        diff + ' personnes', [(p.vals[1] + p.vals[2]) + ' personnes', (diff + 1) + ' personnes', Math.max(p.vals[1], p.vals[2]) + ' personnes'],
        Math.max(p.vals[1], p.vals[2]) + ' − ' + Math.min(p.vals[1], p.vals[2]) + ' = ' + diff + ' élèves.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T08 找出第 2 受歡迎的項目（SVG）
      var p = genPicto(), sorted = p.vals.slice().sort(function (a, b) { return b - a; });
      var secondV = sorted[1], idx = p.vals.indexOf(secondV);
      return H.mkQ(1, 'D\'après le graphique, quel fruit arrive à la « 2e place » en popularité ?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        'Du plus grand au plus petit : 8, 6, 5, 3 ; la 2e place avec 6 élèves revient à ' + p.cats[idx] + '。',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T09 象形圖繪製規則常識
      return H.mkQ(1, 'Lorsqu\'on trace un « pictogramme », pourquoi chaque symbole et l\'espacement entre eux doivent-ils avoir exactement la même taille ?',
        'Pour pouvoir comparer directement la longueur de chaque rangée sans créer d\'illusion visuelle',
        ['Parce que les symboles doivent être plus grands quand la quantité est plus grande', 'C\'est juste pour faire joli, il n\'est pas nécessaire de les aligner', 'Dessiner des tailles différentes facilite le comptage'],
        'Des symboles de même taille, espacés et alignés de façon uniforme permettent de comparer correctement les quantités selon la longueur des rangées !', { mode: 'mc' });
    },
    function () { // T10 寵物統計象形圖讀數（SVG）
      var cats = ['chiot', 'chaton', 'Hamster', 'Poisson rouge'], vals = H.shuffle([4, 6, 7, 2]);
      var idx = H.ri(0, 3);
      return H.mkQ(1, 'Le graphique ci-contre indique le nombre d\'animaux de compagnie des élèves de la classe 2B (chaque ● représente 1 animal). Combien ont-ils de « ' + cats[idx] + '"?',
        vals[idx] + ' œufs', [(vals[idx] + 1) + ' œufs', (vals[idx] - 1) + ' œufs', (vals[idx] + 2) + ' œufs'],
        'Pour « ' + cats[idx] + ' » compte au total ' + vals[idx] + ' animaux.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'animaux') });
    },
    function () { // T11 兩組一樣多的象形圖辨識（SVG）
      var cats = ['Rouge', 'Bleu', 'Jaune', 'Vert'], vals = [5, 7, 5, 3];
      return H.mkQ(1, 'D\'après le pictogramme ci-contre, quelles deux couleurs ont « autant » de votes ?',
        'Rouge et jaune', ['Rouge et bleu', 'Bleu et vert', 'Jaune et vert'],
        'Le rouge et le jaune ont tous deux 5 ● (5 élèves).',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'personne') });
    },
    function () { // T12 倍數比較（剛好是 2 倍，SVG）
      var cats = ['ballon de foot', 'Un ballon de basket', 'Natation', 'Course à pied'], vals = [8, 4, 5, 7];
      return H.mkQ(1, 'D\'après le graphique ci-contre, le nombre d\'élèves qui aiment le « football » est combien de fois celui des élèves qui aiment le « basket-ball » ?',
        '2 fois', ['4 fois', '3 fois', '12 fois'],
        'Football 8 élèves ÷ basket-ball 4 élèves = 2 fois.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'personne') });
    },
    function () { // T13 [陷阱] 轉投／新增後誰變最多？（SVG）
      var cats = ['pomme', 'orange', 'banane', 'raisin'], vals = [6, 7, 4, 5];
      return H.mkQ(2, 'D\'après le graphique ci-contre, si 3 nouveaux élèves qui aiment la « pomme » arrivent aujourd\'hui, quel est maintenant le fruit le plus populaire et combien d\'élèves l\'aiment ?',
        'La pomme, 9 élèves', ['L\'orange, 7 élèves', 'La pomme, 6 élèves', 'L\'orange, 10 élèves'],
        'Pomme : 6 + 3 = 9 élèves au total, ce qui dépasse l\'orange (7 élèves) et devient le plus populaire !',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'personne'), trap: 'Ajout d\'effectifs modifiant le classement' });
    },
    function () { // T14 [陷阱] 問「還差幾人」才與最多的一樣多（SVG）
      var cats = ['bus', 'Métro', 'Bus scolaire', 'À pied'], vals = [5, 9, 6, 4];
      return H.mkQ(2, 'D\'après le graphique ci-contre, combien d\'élèves doivent s\'ajouter à ceux qui prennent le « bus » pour égaler le moyen de transport le plus utilisé ?',
        '4 élèves', ['5 élèves', '9 élèves', '14 élèves'],
        'Le plus utilisé est le métro (9 élèves) et le bus a 5 élèves ; il en manque 9 - 5 = 4.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'personne'), trap: 'Compléter l\'écart jusqu\'au groupe maximal' });
    },
    function () { // T15 [陷阱] 條件篩選（超過 5 人的項目合共幾人？SVG）
      var cats = ['Dessin', 'Danse', 'Chant', 'Échecs'], vals = [7, 4, 6, 5];
      return H.mkQ(2, 'D\'après le graphique ci-contre, combien d\'élèves y a-t-il au total dans les clubs comptant [plus de 5 élèves] (sans compter exactement 5) ?',
        '13 élèves', ['18 élèves', '22 élèves', '7 élèves'],
        '« Plus de 5 élèves » n\'inclut pas les échecs qui en comptent exactement 5 ! Il n\'y a que le dessin (7) et le chant (6), soit 7 + 6 = 13 élèves !',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'personne'), trap: '« Plus de 5 » exclut 5 lui-même' });
    },
    function () { // T16 [陷阱] 某組數量是 0 的象形圖（漏看 0 組！）
      var cats = ['Ensoleillé', 'Nuageux', 'Pluvieux', 'Tempête'], vals = [8, 5, 3, 0];
      return H.mkQ(2, 'Le graphique ci-contre montre la météo des 16 derniers jours. Combien y a-t-il eu de jours de « tempête » ? Combien de jours ensoleillés y a-t-il eu de plus que de jours pluvieux ?',
        '0 jour de tempête ; 5 jours ensoleillés de plus que de jours pluvieux',
        ['1 jour de tempête ; 5 jours ensoleillés de plus que de jours pluvieux', '0 jour de tempête ; 3 jours ensoleillés de plus que de jours pluvieux', '0 jour de tempête ; 11 jours ensoleillés de plus que de jours pluvieux'],
        'La rangée « tempête » n\'a aucun symbole, soit 0 jour ; ensoleillé 8 - pluvieux 3 = 5 jours de plus.',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'jours'), trap: 'Une rangée vide représente 0' });
    },
    function () { // T17 [陷阱] 兩組之和比另一組多多少（SVG）
      var cats = ['tartelette aux œufs', 'pain', 'Gâteau', 'biscuit'], vals = [6, 5, 8, 4];
      return H.mkQ(2, 'D\'après le graphique ci-contre, combien de personnes de plus ont acheté des « tartelettes aux œufs » et du « pain » par rapport au « gâteau » ?',
        '3 personnes', ['11 personnes', '19 personnes', '2 personnes'],
        'Tartelettes 6 + pain 5 = 11 personnes ; soit 11 - 8 = 3 personnes de plus que le gâteau (8).',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'personne'), trap: 'Additionner deux groupes puis soustraire le troisième' });
    },
    function () { // T18 [陷阱] 反推缺席人數（全班 28 人，圖中只訪問了 22 人！）
      var cats = ['Printemps', 'Été', 'Automne', 'Hiver'], vals = [5, 7, 4, 6]; // sum = 22
      return H.mkQ(2, 'La classe 2A compte 26 élèves au total. Le graphique ci-contre montre la saison préférée des élèves présents aujourd\'hui (1 choix chacun). Combien d\'élèves sont [absents] et n\'ont pas voté ?',
        '4 enfants', ['22 élèves', '5 enfants', '6 élèves'],
        'Ont voté : 5 + 7 + 4 + 6 = 22 élèves ; absents : 26 - 22 = 4 élèves !',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'personne'), trap: 'Soustraire l\'effectif du graphique au total de la classe' });
    },
    function () { // T19 [高階] 象形圖結合單價計算（每件 5 元，列式應用題，SVG）
      var cats = ['stylo à bille', 'Crayon', 'règle', 'gomme'], vals = [4, 6, 3, 5]; // sum = 18
      var p = H.pick([4, 5, 6]), tot = 18 * p;
      return H.mkQ(3, '(Problème) Le graphique ci-contre indique le nombre de 4 articles de papeterie vendus ce matin (chaque ● représente 1 article). Si chaque article est en promotion à ' + p + ' €, quelle est la recette totale de la matinée ?',
        tot + ' €', ['18 €', (6 * p) + ' €', (tot + p) + ' €'],
        'Nombre total d\'articles = 4 + 6 + 3 + 5 = 18 articles ; recette totale = ' + p + ' × 18 = ' + tot + ' €.',
        { mode: 'word', svg: H.SVG2.pictoChart(cats, vals, 'articles'), trap: 'Compter le total d\'articles puis multiplier par le prix unitaire' });
    },
    function () { // T20 [高階] 象形圖按總數反推隱藏第四項（列式應用題，SVG）
      var cats = ['livre d\'histoires', 'Bandes dessinées', 'Livres scientifiques'];
      var vals = [7, 6, 5]; // sum = 18
      var tot = 25, fourth = tot - 18; // 7
      return H.mkQ(3, '(Problème) Chloé possède 25 livres répartis en 4 catégories : contes, bandes dessinées, livres scientifiques et encyclopédies. Le graphique montre les trois premières catégories (chaque ● représente 1 livre). Combien Chloé a-t-elle d\'« encyclopédies » ?',
        fourth + ' livre(s)', ['18 livres', (fourth + 1) + ' livre(s)', (fourth - 1) + ' livre(s)'],
        'Les trois premières catégories font 7 + 6 + 5 = 18 livres ; encyclopédies = 25 - 18 = ' + fourth + ' livres !',
        { mode: 'word', svg: H.SVG2.pictoChart(cats, vals, 'livres'), trap: 'Soustraire les trois groupes du total pour trouver le quatrième' });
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
  var B = root.LM_MATH_BANKS_BY_LANG["fr"] = root.LM_MATH_BANKS_BY_LANG["fr"] || {};
  B["P2"] = B["P2"] || {};
  var ADDON = {"MATH-P2-01-NUM3D":[[1,"Écris 608 en lettres : ______","six cent huit",[],"Le chiffre des centaines est 6 (six cents), le chiffre des dizaines est 0 et le chiffre des unités est 8 (huit), ce qui donne « six cent huit ». | Règle de notation : Les fautes d'orthographe (comme ajouter un « s » à « cent » ou ajouter « et ») obtiennent 0 point.","fill","Lire et écrire des nombres avec un zéro à la place des dizaines",null],[1,"Écris « huit cent cinquante » en chiffres : ______","850",[],"Huit cents signifie 8 au rang des centaines, cinquante signifie 5 au rang des dizaines, et on place 0 au rang des unités, ce qui donne 850. | Règle de notation : Attribuer tous les points pour la réponse exacte.","fill","Zéro intercalaire à la fin d'un nombre",null],[1,"Dans le nombre 839 : (a) le chiffre « 3 » est au rang des ______ ; (b) le chiffre « 8 » représente ______.","(a) dizaines ; (b) 800",[],"De droite à gauche, les rangs sont les unités, les dizaines et les centaines. « 3 » est au rang des dizaines ; « 8 » est au rang des centaines, donc sa valeur est 800. | Règle de notation : (a) et (b) valent le même nombre de points ; écrire « centaines » au lieu de « 800 » en (b) obtient 0 point.","fill","Confondre le nom du rang et la valeur du chiffre",null],[1,"Complète les blancs avec les nombres qui conviennent : 574 = 70 + ______ + ______","500, 4 (dans n'importe quel ordre)",[],"574 est composé de 500, 70 et 4. Comme 70 est déjà donné, les parties restantes sont 500 et 4. | Règle de notation : Les deux blancs doivent être corrects pour obtenir les points ; les deux réponses peuvent être dans n'importe quel ordre.","fill","Décomposition additive dans le désordre",null],[1,"Range les nombres suivants du plus grand au plus petit : 472, 742, 427, 724 (tous doivent être corrects pour obtenir les points)","742 > 724 > 472 > 427",[],"Compare d'abord les chiffres des centaines (7 > 4), puis compare les chiffres des dizaines (742 > 724 ; 472 > 427). | Règle de notation : L'ordre du plus grand au plus petit doit être entièrement exact ; tout nombre faux ou ordre inversé obtient 0 point.","fill","Classement tout ou rien",null],[1,"Complète les blancs selon la suite logique : (a) 350, 400, ______, 500, ______ ; (b) 900, ______, 700, ______, 500","(a) 450, 550 ; (b) 800, 600",[],"(a) Compte en avant en ajoutant 50 à chaque fois ; (b) Compte à rebours en soustrayant 100 à chaque fois. | Règle de notation : 1 point par blanc.","fill","Mélanger comptage en avant et comptage à rebours",null],[1,"Quel est le plus grand nombre pair à 3 chiffres ?","998",["900","990","999"],"Le plus grand nombre à 3 chiffres est 999 (impair). En soustrayant 1, on obtient le plus grand nombre pair à 3 chiffres, soit 998. | Règle de notation : Attribuer tous les points pour avoir choisi 998.","mc","Concept du plus grand/petit nombre pair et impair",null],[2,"Utilise les cartes-chiffres « 0, 4, 7 » pour former le plus petit nombre impair à 3 chiffres : ______","407",[],"0 ne peut pas être placé au rang des centaines, et un nombre impair doit avoir un chiffre impair au rang des unités (seul 7 est impair). On met donc 4 aux centaines, 0 aux dizaines et 7 aux unités pour obtenir 407. | Règle de notation : Écrire « 047 » ou « 470 » obtient 0 point.","fill","Zéro interdit aux centaines ; contrainte pair/impair",null],[1,"Observe l'abaque :\n(a) Écris en lettres le nombre affiché sur l'abaque : ______ ; (b) Le chiffre au rang des dizaines est ______, qui représente ______.","(a) six cent cinq ; (b) 0, 0",[],"Il y a 6 perles dans la colonne des centaines, 0 perle dans la colonne des dizaines et 5 perles dans la colonne des unités, ce qui affiche 605, qui se lit « six cent cinq ». | Règle de notation : (a) Doit être écrit en lettres ; (b) les deux blancs doivent être corrects pour obtenir les points.","fill","Tige des dizaines vide avec zéro intercalaire",{"kind":"abacus_3col","columns":["C","D","U"],"beads":[6,0,5]}],[3,"Ajoute 2 perles de plus sur l'abaque (qui affiche actuellement 524) pour former le plus grand nombre impair à 3 chiffres possible. Ce nombre est ______.","625",[],"Pour obtenir le plus grand nombre possible, on place d'abord les perles au rang des centaines. Cependant, le chiffre des unités est actuellement 4 (pair), il faut donc ajouter 1 perle aux unités pour obtenir 5 (impair), et ajouter la 1 perle restante aux centaines pour obtenir 6, ce qui donne 625. | Règle de notation : Répondre 724 (en ignorant la condition de nombre impair) obtient 0 point.","fill","Ajouter des perles sur un abaque pour former le plus grand nombre impair",{"kind":"abacus_3col","columns":["C","D","U"],"beads":[5,2,4],"addBeads":2}]],"MATH-P2-02-ADDSUB3D":[[1,"487 + 356 = ?","843",[],"Unités : 7 + 6 = 13 (retenue 1) ; Dizaines : 8 + 5 + 1 = 14 (retenue 1) ; Centaines : 4 + 3 + 1 = 8, ce qui donne 843. | Règle de notation : Attribuer tous les points pour la bonne réponse.","fill","Retenues successives",null],[1,"268 + 195 + 347 = ?","810",[],"268 + 195 = 463 ; 463 + 347 = 810. | Règle de notation : Attribuer tous les points pour la bonne réponse.","fill","Addition répétée de trois nombres à 3 chiffres",null],[1,"82 - 37 = ?","45",[],"Au rang des unités, 2 est plus petit que 7, donc on emprunte 1 dizaine au rang des dizaines : 12 - 7 = 5 ; au rang des dizaines, 7 - 3 = 4, ce qui donne 45. | Règle de notation : Attribuer tous les points pour la bonne réponse.","fill","Soustraction avec retenue (emprunt)",null],[1,"91 - 36 - 28 = ?","27",[],"Calcule de gauche à droite : 91 - 36 = 55 ; 55 - 28 = 27. | Règle de notation : Attribuer tous les points pour la bonne réponse ; les élèves calculent souvent 36 - 28 en premier par erreur.","fill","Soustraction répétée de nombres à 2 chiffres",null],[2,"348 + □ = 523, □ = ______","175",[],"Soustrais le terme connu de la somme : 523 - 348 = 175. | Règle de notation : Attribuer tous les points pour la bonne réponse.","fill","Trouver un terme manquant dans une addition",null],[2,"Laquelle des expressions suivantes est la plus appropriée pour estimer le résultat de 289 + 412 ?","300 + 400",["200 + 400","300 + 500","200 + 500"],"289 est le plus proche de 300 et 412 est le plus proche de 400, donc 300 + 400 est l'estimation la plus appropriée. | Règle de notation : Attribuer tous les points pour avoir choisi 300 + 400.","mc","Arrondir à la centaine la plus proche pour estimer",null],[3,"Complète les chiffres manquants dans l'addition posée afin que le calcul soit correct : 2□7 + △68 = 645. Alors □ = ______, △ = ______.","□ = 7, △ = 3",[],"Unités : 7 + 8 = 15 (on écrit 5, retenue 1) ; Dizaines : □ + 6 + 1 se termine par 4, donc □ = 7 (retenue 1) ; Centaines : 2 + △ + 1 = 6, donc △ = 3. Vérification : 277 + 368 = 645. | Règle de notation : Les deux blancs doivent être corrects pour obtenir tous les points ; une erreur fréquente est d'oublier d'ajouter la retenue 1 venant des unités.","fill","Raisonnement à rebours dans une addition posée à trous avec retenue",{"kind":"vertical_fill_add","top":["2","?","7"],"bot":["?","6","8"],"sum":["6","4","5"]}],[1,"Une boulangerie a vendu 368 tartelettes aux œufs hier et 275 tartelettes aux œufs aujourd'hui. Combien de tartelettes aux œufs ont été vendues au total pendant les deux jours ?","643 tartelettes aux œufs",[],"Nombre total de tartelettes aux œufs vendues pendant les deux jours :\n368 + 275 = 643 (tartelettes aux œufs)\nRéponse : 643 tartelettes aux œufs ont été vendues au total pendant les deux jours. | Règle de notation : Calcul en ligne 1,5 point, réponse 1 point, phrase-réponse et unité 0,5 point ; un calcul en ligne faux obtient 0 point pour toute la question.","word","Règle de notation des problèmes écrits (HK)",null],[1,"Un fleuriste avait au départ 94 tulipes. 28 tulipes ont été vendues le matin et 37 tulipes ont été vendues l'après-midi. Combien de tulipes reste-t-il chez le fleuriste ?","29 tulipes",[],"Nombre de tulipes restantes :\n94 - 28 - 37 = 29 (tulipes)\nRéponse : Il reste 29 tulipes chez le fleuriste. | Règle de notation : Attribuer les points pour un calcul en ligne correct ; calculer d'abord le total vendu puis soustraire est également accepté.","word","Trouver le reste après deux ventes",null],[2,"Il y a 24 biscuits, 38 fraises et 126 raisins dans une corbeille de fruits. Combien de fruits y a-t-il dans la corbeille au total ?","164 fruits",[],"Les biscuits ne sont pas des fruits, donc 24 est une information superflue.\nNombre total de fruits : 38 + 126 = 164 (fruits)\nRéponse : Il y a 164 fruits dans la corbeille au total. | Règle de notation : Inclure les 24 biscuits rend le calcul en ligne faux et obtient 0 point pour toute la question !","word","Distracteur d'information superflue : filtrage par catégorie",null]],"MATH-P2-03-MIXEDAS":[[1,"420 - 38 + 75 = ?","457",[],"Calcule de gauche à droite : 420 - 38 = 382 ; 382 + 75 = 457. | Règle de notation : Attribuer tous les points pour la bonne réponse ; les élèves calculent souvent 38 + 75 en premier par erreur.","fill","Additions et soustractions mélangées de gauche à droite",null],[2,"84 - □ = 39, □ = ______","45",[],"Terme soustrait = Nombre de départ - Différence = 84 - 39 = 45. | Règle de notation : Attribuer tous les points pour la bonne réponse ; les élèves additionnent souvent les deux nombres par erreur.","fill","Trouver un terme manquant dans une soustraction",null],[2,"Un magasin de maquettes a vendu 178 boîtes de blocs de construction hier, soit 36 boîtes de moins qu'aujourd'hui. Combien de boîtes de blocs de construction ont été vendues aujourd'hui ?","214 boîtes",[],"Hier en a vendu moins qu'aujourd'hui, ce qui veut dire qu'aujourd'hui en a vendu plus qu'hier, donc on utilise l'addition.\nNombre de boîtes vendues aujourd'hui :\n178 + 36 = 214 (boîtes)\nRéponse : 214 boîtes de blocs de construction ont été vendues aujourd'hui. | Règle de notation : Un calcul en ligne faux (écrire 178 - 36) obtient 0 point pour toute la question !","word","Comparaison inversée",null],[2,"Après que Wing Sze a dépensé $245 pour une paire de chaussures de sport, il lui reste $168. Combien d'argent Wing Sze avait-elle au départ ?","$413",[],"Montant de départ = Montant dépensé + Montant restant.\nMontant que Wing Sze avait au départ :\n245 + 168 = 413 (dollars)\nRéponse : Wing Sze avait $413 au départ. | Règle de notation : Écrire 245 - 168 dans le calcul en ligne obtient 0 point pour toute la question.","word","Raisonnement à rebours pour trouver le montant de départ",null],[2,"Cousin a acheté 45 œufs. Après avoir utilisé deux douzaines d'œufs pour préparer des flans, combien d'œufs reste-t-il ?","21 œufs",[],"Une douzaine = 12 œufs, donc deux douzaines = 24 œufs.\nNombre d'œufs restants : 45 - 24 = 21 (œufs)\nRéponse : Il reste 21 œufs. | Règle de notation : Prendre deux douzaines pour 2 ou 20 rend le calcul en ligne faux et obtient 0 point.","word","Quantité cachée : demi-douzaine / deux douzaines",null],[3,"Si ★ + ★ = 16 et ★ + ▲ = 15, alors ▲ = ?","7",["6","8","9"],"D'après ★ + ★ = 16, on obtient ★ = 8. En remplaçant dans 8 + ▲ = 15, on obtient ▲ = 7. | Règle de notation : Attribuer tous les points pour avoir choisi 7.","mc","Pensée algébrique par symboles",null]],"MATH-P2-04-MULT":[[1,"8 × 7 = ?","56",[],"D'après la table de multiplication de 8 : 8 × 7 = 56. | Règle de notation : Attribuer tous les points pour la bonne réponse.","fill","Maîtrise des tables de multiplication",null],[1,"9 × 0 = ______ ; si 100 × □ = 0, alors □ = ______.","0 ; 0",[],"Tout nombre multiplié par 0 est égal à 0 ; 100 multiplié par 0 est égal à 0. | Règle de notation : 1 point par blanc ; les élèves répondent souvent 9 ou 1 par erreur.","fill","Multiplier n'importe quel nombre par 0 donne 0",null],[1,"(a) 6 × □ = 48 ; (b) □ × 9 = 63","(a) 8 ; (b) 7",[],"(a) 6 × 8 = 48, donc complète par 8 ; (b) 7 × 9 = 63, donc complète par 7. | Règle de notation : 1 point par blanc.","fill","Table de multiplication à l'envers",null],[1,"Laquelle des expressions suivantes a le même résultat que 7 × 4 ?","7 + 7 + 7 + 7",["7 + 4","4 + 4 + 4 + 4","7 + 7 + 7"],"7 × 4 signifie additionner 7 quatre fois, soit 7 + 7 + 7 + 7 = 28. | Règle de notation : Attribuer tous les points pour avoir choisi 7 + 7 + 7 + 7.","mc","Passage de l'addition réitérée à la multiplication",null],[1,"Complète le blanc avec le nombre qui convient : 9 × 4 = 4 × □, □ = ______.","9",[],"Par la propriété de commutativité de la multiplication, 9 × 4 = 4 × 9 = 36, donc complète par 9. | Règle de notation : Répondre 36 (écrire le produit au lieu du facteur) obtient 0 point.","fill","Commutativité de la multiplication",null],[1,"Observe l'image et complète les blancs :\n(a) ______ groupes de ______ ; (b) Multiplication : ______ × ______ = ______ étoiles.","(a) 5 groupes de 6 ; (b) 6 × 5 = 30 étoiles (5 × 6 est aussi accepté à HK)",[],"Il y a 6 étoiles sur chaque assiette et 5 assiettes au total, ce qui fait 5 groupes de 6 : 6 × 5 = 30 étoiles. | Règle de notation : Tous les blancs doivent être corrects pour obtenir les points.","fill","Notion d'éléments par groupe × nombre de groupes",{"kind":"equal_groups","groups":5,"perGroup":6,"item":"star"}],[2,"Complète les blancs avec deux nombres qui conviennent (différents de 0) : 8 × ______ = 4 × ______","p. ex. 1 et 2 (ou 2 et 4, 3 et 6, 4 et 8, etc., où le deuxième nombre est le double du premier)",[],"Comme 8 est le double de 4, lorsque le facteur de gauche vaut k, celui de droite doit valoir 2k (p. ex. 8 × 3 = 4 × 6 = 24). | Règle de notation : Attribuer les points pour toute paire non nulle qui rend les deux membres égaux.","fill","Équivalence par double et moitié",null],[1,"Chaque boîte de crayons de couleur contient 50 crayons. La bibliothèque a acheté 6 boîtes. Il y a ______ groupes de 50, ce qui fait ______ crayons au total.","6 ; 300",[],"6 boîtes signifient 6 groupes de 50 ; 50 × 6 = 300 crayons. | Règle de notation : 1 point par blanc.","fill","Multiples de 50 et de 100",null],[2,"Un livre d'histoires scientifiques compte 135 pages. Un livre d'histoires policières compte 48 pages de plus que le livre d'histoires scientifiques. Combien de pages les deux livres ont-ils au total ?","318 pages",[],"Trouve d'abord le nombre de pages du livre policier : 135 + 48 = 183 (pages)\nTotal des pages des deux livres : 135 + 183 = 318 (pages)\n(Ou calcul en ligne : 135 + 48 + 135 = 318)\nRéponse : Les deux livres ont 318 pages au total. | Règle de notation : Les élèves oublient très souvent d'ajouter le premier livre (en répondant seulement 183 pages), perdant les points du calcul en ligne ou n'obtenant que des points partiels d'étape.","word","Comparaison puis somme en deux étapes",null],[2,"Chun Hei et 5 camarades achètent chacun une brique de jus coûtant $8. Ils doivent payer $______ au total.","48",[],"Chun Hei plus 5 camarades font 1 + 5 = 6 personnes au total ; $8 × 6 = $48. | Règle de notation : Répondre 40 (en oubliant de compter Chun Hei lui-même) obtient 0 point.","fill","Quantité cachée : le protagoniste et N amis",null],[2,"Lok Yi s'entraîne sur 6 morceaux de piano chaque jour. Combien de morceaux travaille-t-elle en une semaine ?","42 morceaux",[],"Il y a 7 jours dans une semaine.\nNombre de morceaux travaillés en une semaine : 6 × 7 = 42 (morceaux)\nRéponse : Elle travaille 42 morceaux en une semaine. | Règle de notation : Calcul en ligne 6 × 7 = 42 (morceaux), avec phrase-réponse complète et unité.","word","Quantité cachée : une semaine",null],[2,"Une boîte de rouleaux aux œufs contient 8 rouleaux aux œufs et coûte $15. Papa a acheté 4 boîtes. Combien de rouleaux aux œufs a-t-il achetés au total ?","32 rouleaux aux œufs",[],"La question demande « combien de rouleaux aux œufs », donc le prix $15 est une information superflue.\nTotal de rouleaux aux œufs achetés : 8 × 4 = 32 (rouleaux aux œufs)\nRéponse : Il a acheté 32 rouleaux aux œufs au total. | Règle de notation : Calculer par erreur 15 × 4 obtient 0 point pour toute la question.","word","Distracteur d'information superflue : prix contre quantité",null],[3,"Il y a une rangée de 9 lampadaires le long d'un chemin du parc, avec 5 mètres entre deux lampadaires consécutifs. La distance du 1er lampadaire au 9e lampadaire est de ______ mètres.","40",[],"Il y a 9 - 1 = 8 intervalles entre 9 lampadaires ; 5 × 8 = 40 mètres. | Règle de notation : L'erreur la plus fréquente est de calculer 5 × 9 = 45 mètres (0 point).","fill","Problème d'intervalles / plantation d'arbres (N - 1)",null]],"MATH-P2-11-NOTES":[[2,"Tsz Long, âgé de 8 ans, visite un aquarium avec son papa et sa maman. Un billet adulte coûte $295 et un billet enfant coûte $160. Combien la famille de Tsz Long doit-elle payer pour les billets au total ?","$750",[],"« Âgé de 8 ans » indique seulement que Tsz Long a besoin d'un billet enfant ; papa et maman sont 2 adultes.\nMontant total à payer : 295 + 295 + 160 = 750 (dollars)\nRéponse : La famille de Tsz Long doit payer $750 pour les billets au total. | Règle de notation : Les erreurs courantes consistent à n'ajouter qu'1 billet adulte (295 + 160) ou à ajouter 8 par erreur.","word","Quantité cachée : membres de la famille ; information superflue : âge",null],[3,"Une brioche ananas coûte $6. Il y a actuellement une promotion « 5 achetées, 1 offerte ». Grand frère veut acheter 6 brioches ananas. Il ne doit payer que $______.","30",[],"Acheter 5 brioches donne 1 brioche gratuite (6 brioches au total), donc il ne doit payer que pour 5 brioches : $6 × 5 = $30. | Règle de notation : Répondre 36 obtient 0 point.","fill","Logique de promotion « N achetés, 1 offert »",null],[1,"$24.60 équivaut à ______ dollars et ______ pièces de 10 cents.","24, 6",[],"Le nombre avant le point décimal est 24 dollars, et le premier chiffre après le point décimal (.60 = 60 cents) équivaut à 6 pièces de 10 cents. | Règle de notation : Écrire 60 au lieu de 6 pour les pièces de 10 cents obtient 0 point.","fill","Convertir une étiquette de prix décimale en dollars et unités de 10 cents",null],[1,"Une brique de lait coûte $20. Siu Ki paie uniquement avec des pièces de $5. Elle doit donner ______ pièces de $5.","4",[],"5 × 4 = 20, donc elle doit donner 4 pièces de $5. | Règle de notation : Attribuer tous les points pour la bonne réponse.","fill","Compter les pièces nécessaires",null],[1,"Le lait frais coûte $14 la brique et un sandwich coûte $19 pièce. Maman paie $50 pour acheter une brique de lait frais et un sandwich. Combien de monnaie doit-on lui rendre ?","$17",[],"Monnaie à lui rendre :\n50 - 14 - 19 = 17 (dollars)\nRéponse : On doit lui rendre $17 de monnaie. | Règle de notation : Doit mentionner la monnaie rendue ; le calcul en ligne doit être exact pour obtenir les points.","word","Soustraction répétée en deux étapes pour la monnaie",null],[2,"Un sac à dos coûte $288, une gourde coûte $165 et une boîte à lunch coûte $215. Tsz Hin a $400. Quels deux articles peut-il acheter en même temps ?","La gourde et la boîte à lunch",[],"Vérifie chaque paire : sac à dos + gourde = $453 (dépasse $400) ; sac à dos + boîte à lunch = $503 (dépasse $400) ; gourde + boîte à lunch = $165 + $215 = $380 (≤ $400). | Règle de notation : Les deux articles doivent être corrects pour obtenir les points.","fill","Vérification de combinaisons selon un budget",null]],"MATH-P2-08-METER":[[2,"Complète les blancs avec des unités simples ou composées : (a) 4 m 7 cm = ______ cm ; (b) 325 cm = ______ m ______ cm.","(a) 407 ; (b) 3, 25",[],"1 m = 100 cm. (a) 400 + 7 = 407 cm ; (b) 325 = 300 + 25 = 3 m 25 cm. | Règle de notation : En (a), les élèves écrivent très facilement 47 cm (en oubliant le zéro intercalaire) ; toutes les parties de chaque sous-question doivent être correctes.","fill","Conversion d'unités mixtes avec zéro intercalaire",null],[1,"Complète les blancs avec les unités de longueur qui conviennent (cm / m) : (a) La porte de la classe mesure environ 210 ______ de haut ; (b) Un terrain de basket-ball standard mesure environ 28 ______ de long.","(a) cm ; (b) m",[],"Une porte mesure environ 2 m de haut, soit environ 210 cm (210 m serait beaucoup trop haut) ; un terrain de basket-ball mesure environ 28 m de long. | Règle de notation : 1 point par blanc ; doit utiliser les unités métriques standard (centimètres / mètres).","fill","Sens concret des longueurs (centimètres contre mètres)",null],[1,"Lequel des instruments de mesure suivants est le plus adapté pour mesurer la longueur d'une piste de course dans une cour d'école ?","Roue de mesure",["Règle en centimètres","Règle d'un mètre","Mètre ruban"],"Une piste de course de cour d'école est longue et comporte des virages, donc une roue de mesure est l'instrument le plus adapté pour la mesurer. | Règle de notation : Attribuer tous les points pour avoir choisi Roue de mesure.","mc","Choisir un instrument de mesure adapté",null],[2,"Observe attentivement le schéma de la règle :\n(a) Le feutre mesure ______ cm de long ; (b) Le trombone mesure ______ cm de moins que le feutre.","(a) 9 ; (b) 5",[],"Le feutre commence à 2 cm au lieu de 0 cm, donc sa longueur est 11 - 2 = 9 cm ; la différence est 9 - 4 = 5 cm. | Règle de notation : Lire directement la graduation finale 11 cm pour (a) obtient 0 point.","fill","Mesurer à partir d'une graduation différente de zéro sur une règle",{"kind":"ruler_measure","rulerMaxCm":15,"items":[{"name":"Feutre","startCm":2,"endCm":11},{"name":"Trombone","startCm":0,"endCm":4}]}],[1,"Un pied de Ming Hin mesure environ 18 cm de long. Il mesure la longueur d'un meuble à chaussures avec ses pieds, et cela correspond exactement à 5 longueurs de pied. Le meuble à chaussures mesure environ ______ cm de long.","90",[],"18 × 5 = 90 (ou 18 + 18 + 18 + 18 + 18 = 90) cm. | Règle de notation : Attribuer tous les points pour la bonne réponse.","fill","Estimer une longueur à l'aide d'une unité non conventionnelle",null],[1,"Range les objets suivants du plus épais au plus fin selon leur épaisseur réelle (écris les lettres ; tout doit être correct pour obtenir les points) :\nA. Boîte de mouchoirs  B. Carte Octopus  C. Manuel de mathématiques","A > C > B",[],"Une boîte de mouchoirs est la plus épaisse, suivie d'un manuel de mathématiques, et une carte Octopus est la plus fine. | Règle de notation : Tout doit être correct pour obtenir les points.","fill","Classement concret d'épaisseurs ; tout ou rien",null]],"MATH-P2-09-TIME3":[[1,"Écris l'heure affichée sur le cadran de l'horloge :\n______ : ______ (en heures et minutes)","4:48 (4 heures 48 minutes)",[],"L'aiguille des heures a dépassé le 4 mais n'a pas atteint le 5, donc l'heure est 4 ; l'aiguille des minutes est à 3 petites graduations après le 9 (45 minutes), ce qui fait 48 minutes. | Règle de notation : Les élèves lisent très facilement 5:48 par erreur (0 point pour toute la question).","fill","Lire l'heure suivante par erreur quand la grande aiguille approche du 12",{"kind":"analog_clock","hour":4,"minute":48}],[1,"Sze Wing a commencé à prendre son petit-déjeuner à 7:16 a.m. et a fini à 7:49 a.m. Elle a passé ______ minutes à prendre son petit-déjeuner.","33",[],"49 - 16 = 33 minutes. | Règle de notation : Attribuer tous les points pour la bonne réponse.","fill","Durée à l'intérieur d'une même heure",null],[1,"1 heure et 35 minutes équivalent à ______ minutes au total.","95",[],"1 heure = 60 minutes ; 60 + 35 = 95 minutes. | Règle de notation : Utiliser la base 100 par erreur et écrire 135 minutes obtient 0 point.","fill","Conversion d'heures en minutes (base 60)",null]],"MATH-P2-10-AMPM":[[2,"Un concert commence à `11:25 a.m.` et dure 1 heure et 45 minutes. Le concert se termine à ______ (précise a.m. ou p.m.).","1:10 p.m.",[],"25 min + 45 min = 70 min = 1 heure 10 minutes ; 11:00 a.m. + 1 heure + 1 heure 10 minutes = 1:10 p.m. | Règle de notation : Tout doit être exact ; oublier de passer de a.m. à p.m. fait perdre des points ou vaut 0.","fill","Passage de midi (a.m. à p.m.) et retenue en base 60",null],[1,"(a) 2024 est une année bissextile. Il y a ______ jours cette année-là, ______ jours en février, et la prochaine année bissextile est ______.\n(b) Le premier jour de la semaine est ______ ; 12 heures de ______ marque la fin d'une journée (écris « midi » ou « minuit »).","(a) 366, 29, 2028 ; (b) dimanche, minuit",[],"Une année bissextile compte 366 jours (29 jours en février) et revient tous les 4 ans (2024 + 4 = 2028) ; le premier jour de la semaine est dimanche ; 12 heures de minuit marque la fin d'une journée. | Règle de notation : 1 point par blanc.","fill","Année commune, année bissextile et repères du calendrier",null],[2,"L'école organise un salon du livre de 4 jours qui commence le 14 mai. Le dernier jour du salon du livre est le ______.","17 mai",[],"En comptant inclusivement : les 14, 15, 16 et 17 mai font 4 jours (14 + 4 - 1 = 17). | Règle de notation : Les élèves répondent le plus souvent 18 mai (14 + 4), ce qui obtient 0 point.","fill","Comptage inclusif des jours (ajouter les jours moins 1)",null],[3,"Le Musée des Sciences est fermé pour entretien du 30 juillet au 2 août. Le Musée des Sciences est fermé pendant ______ jours au total.","4",[],"Juillet est un mois de 31 jours, donc les dates de fermeture sont le 30 juillet, le 31 juillet, le 1er août et le 2 août, ce qui fait 4 jours au total. | Règle de notation : Rappelle-toi que juillet compte 31 jours (le traiter comme un mois de 30 jours oublie 1 jour).","fill","Comptage inclusif des jours à cheval sur deux mois",null],[2,"Observe le calendrier de mai 2026 (le 1er mai est un vendredi, et le mois compte 31 jours) :\n(a) Le deuxième samedi de ce mois est le ______ ;\n(b) Il y a ______ vendredis en mai.","(a) 9 mai ; (b) 5",[],"Le 1er mai est un vendredi, donc les samedis sont les 2, 9, 16, 23 et 30 mai (le deuxième est le 9 mai) ; les vendredis sont les 1, 8, 15, 22 et 29 mai, ce qui fait 5 vendredis au total. | Règle de notation : Chaque sous-question doit être entièrement correcte pour obtenir les points.","fill","Raisonnement sur les jours de la semaine dans un calendrier ; tout ou rien",{"kind":"calendar_month","year":2026,"month":5,"firstWeekday":5,"days":31}]],"MATH-P2-14-PERP":[[1,"Observe attentivement les lettres suivantes : `H  O  P  T  S  B` (tout doit être correct pour obtenir les points)\n(a) Lettres formées uniquement de lignes droites : ______ ; (b) Lettres formées à la fois de lignes droites et de courbes : ______.","(a) H, T ; (b) P, B",[],"H et T sont formées uniquement de lignes droites ; O et S sont formées uniquement de courbes ; P et B contiennent à la fois des lignes droites et des courbes. | Règle de notation : Oublier ou ajouter une lettre en trop dans une sous-question obtient 0 point.","fill","Classification tout ou rien",null],[1,"Écris toutes les lettres ci-dessous qui contiennent des lignes perpendiculaires (tout doit être correct pour obtenir les points) : `A  E  L  N  H  S`","E, L, H",[],"E, L et H contiennent toutes des lignes horizontales et verticales qui se coupent à angle droit (lignes perpendiculaires) ; A et N ont des lignes obliques qui se rejoignent, et S est courbe. | Règle de notation : Tout doit être correct pour obtenir les points.","fill","Identifier des lignes perpendiculaires",null]],"MATH-P2-13-ANGLES":[[1,"Compare la mesure des trois angles ci-dessous et range-les du plus grand au plus petit (écris les lettres ; tout doit être correct pour obtenir les points) :\n______ > ______ > ______","B > C > A",[],"La grandeur d'un angle dépend de l'ouverture entre ses deux côtés, et non de la longueur de ses côtés. Angle obtus B (125°) > angle droit C (90°) > angle aigu A (55°). | Règle de notation : Tout doit être correct pour obtenir les points ; l'angle aigu est volontairement dessiné avec des côtés plus longs pour tester la véritable compréhension du concept.","fill","La grandeur d'un angle est indépendante de la longueur des côtés ; tout ou rien",{"kind":"angle_compare","angles":[{"label":"A","deg":55},{"label":"B","deg":125},{"label":"C","deg":90}]}],[1,"Observe le quadrilatère sur le schéma :\nCette figure possède ______ angle(s) droit(s), ______ angle(s) aigu(s) et ______ angle(s) obtus.","2, 1, 1",[],"Les angles en haut à gauche et en bas à gauche sont des angles droits (2), l'angle en haut à droite est un angle obtus (1) et l'angle en bas à droite est un angle aigu (1). | Règle de notation : 1 point par blanc.","fill","Compter les angles intérieurs par type dans un polygone",{"kind":"polygon_angles","shape":"right_trapezium","rightAngles":2,"obtuse":1,"acute":1}],[2,"À laquelle des heures pile suivantes la petite aiguille et la grande aiguille d'une horloge forment-elles un angle aigu ?","2 heures",["3 heures","5 heures","6 heures"],"À 2 heures, les aiguilles sont écartées de 2 grandes graduations (60°, angle aigu) ; 3 heures forme un angle droit de 90° ; 5 heures forme un angle obtus de 150° ; 6 heures forme un angle plat de 180°. | Règle de notation : Attribuer tous les points pour avoir choisi 2 heures.","mc","Angles aigus, droits et obtus formés par les aiguilles d'une horloge",{"kind":"clock_angle_mc","clocks":["2:00","3:00","5:00","6:00"]}]],"MATH-P2-15-QUADS":[[1,"Une pyramide pentagonale possède ______ faces au total. Sa base est un ______ et toutes ses faces latérales sont des ______.","6, pentagone, triangles",[],"Une pyramide à base polygonale à n côtés possède n + 1 faces (1 base polygonale à n côtés + n faces latérales triangulaires), donc une pyramide pentagonale possède 6 faces. | Règle de notation : 1 point par blanc.","fill","Nombre de faces et forme de la base d'une pyramide",null],[1,"Un prisme hexagonal possède ______ faces au total. Ses deux bases sont des ______ et ses faces latérales sont des ______.","8, hexagones, rectangles (ou quadrilatères)",[],"Un prisme à base polygonale à n côtés possède n + 2 faces (2 bases polygonales à n côtés + n faces latérales rectangulaires), donc un prisme hexagonal possède 8 faces. | Règle de notation : 1 point par blanc.","fill","Nombre de faces et propriétés des bases/faces latérales d'un prisme",null],[2,"En cours d'arts plastiques, il y a 1 carton hexagonal et 6 cartons triangulaires. En les assemblant exactement, quel solide en 3D forment-ils ? Une ______.","pyramide hexagonale",[],"1 hexagone comme base et 6 triangles comme faces latérales forment une pyramide hexagonale. | Règle de notation : Doit écrire clairement « pyramide hexagonale » (écrire seulement « pyramide » n'obtient pas tous les points).","fill","Identifier un solide en 3D à partir de ses faces en 2D",{"kind":"net_parts_3d","faces":["hexagon","triangle","triangle","triangle","triangle","triangle","triangle"]}],[1,"Lequel des solides en 3D suivants possède « uniquement une surface courbe et aucune face plane », et peut rouler dans n'importe quelle direction ?","Sphère",["Cylindre","Cône","Prisme triangulaire"],"Un cylindre a 2 faces planes et 1 surface courbe ; un cône a 1 face plane et 1 surface courbe ; seule une sphère n'a qu'une surface courbe. | Règle de notation : Attribuer tous les points pour avoir choisi Sphère.","mc","Surfaces courbes et propriétés de roulement des solides en 3D",null],[1,"Observe les figures et classe-les (tout doit être correct pour obtenir les points) :\n(a) Quadrilatères : ______ ; (b) Pentagones : ______ ; (c) Hexagones : ______.","(a) B, E ; (b) C ; (c) D",[],"Un carré comme un rectangle ont 4 côtés droits, donc tous deux sont des quadrilatères (selon la définition inclusive de HK). | Règle de notation : Omettre le carré B en (a) obtient 0 point.","fill","Définition inclusive d'ensemble : un carré est un quadrilatère",{"kind":"shape_classify","shapes":["circle","square","pentagon","hexagon","rectangle","triangle"]}]],"MATH-P2-16-COMPASS":[[1,"Sum Yu se tient face à l'ouest. Son dos est tourné vers l'______.","est",[],"L'est est opposé à l'ouest et le sud est opposé au nord ; lorsqu'elle est face à l'ouest, son dos fait face à l'est. | Règle de notation : Attribuer tous les points pour la bonne réponse.","fill","Points cardinaux opposés",null],[2,"Long Hin est face à l'est. Après avoir tourné d'un angle droit vers sa droite, il sera face au ______.","sud",[],"L'ordre dans le sens des aiguilles d'une montre est nord → est → sud → ouest. En faisant face à l'est et en tournant à droite (dans le sens des aiguilles d'une montre) de 90°, on se retrouve face au sud. | Règle de notation : Attribuer tous les points pour la bonne réponse ; les élèves confondent souvent tourner à gauche et tourner à droite.","fill","Point cardinal après un quart de tour à gauche/à droite",null],[2,"Observe le plan du quartier (le nord est en haut) :\n[Rangée du haut : Bibliothèque, Parc, Piscine | Rangée du milieu : Bureau de poste, Place Centrale, École | Rangée du bas : Boulangerie, Station de MTR, Supermarché]\n(a) L'École est à l'______ de la Place Centrale ;\n(b) La Place Centrale est au ______ de la Station de MTR ;\n(c) Siu Ching part de la Boulangerie, marche 1 case vers l'est, puis 2 cases vers le nord. Elle arrive à ______.","(a) est ; (b) nord ; (c) Parc",[],"(a) En prenant la Place Centrale comme repère, l'École est à droite, ce qui correspond à l'est ; (b) En prenant la Station de MTR comme repère, la Place Centrale est au-dessus, ce qui correspond au nord ; (c) Depuis la Boulangerie, marcher vers l'est mène à la Station de MTR, puis marcher 2 cases vers le nord passe par la Place Centrale et arrive au Parc. | Règle de notation : 1 point par sous-question ; en (b), une erreur fréquente consiste à inverser le point de repère et répondre « sud ».","fill","Piège du point de repère inversé",{"kind":"grid_map_4dir","northArrow":"up","grid":[["Bibliothèque","Parc","Piscine"],["Bureau de poste","Place Centrale","École"],["Boulangerie","Station de MTR","Supermarché"]]}]],"MATH-P2-17-PICTO":[[1,"Observe attentivement le pictogramme « Activités extrascolaires préférées de la classe 2B » (chaque icône représente 1 élève) : Badminton 7, Dessin 9, Natation 6, Échecs 4, Cyclisme 5.\n(a) L'activité la plus populaire est ______, avec ______ élèves ;\n(b) ______ élèves de plus préfèrent Dessin par rapport aux Échecs ;\n(c) Il y a ______ élèves dans la classe 2B au total.","(a) Dessin, 9 ; (b) 5 ; (c) 31",[],"(a) L'activité la plus populaire est Dessin (9 élèves) ; (b) 9 - 4 = 5 élèves ; (c) 7 + 9 + 6 + 4 + 5 = 31 élèves. | Règle de notation : 1 point par blanc.","fill","Additionner la fréquence totale sans oublier aucune catégorie",{"kind":"pictogram_1to1","title":"Activités extrascolaires préférées de la classe 2B","unitPerIcon":1,"items":[{"label":"Badminton","count":7},{"label":"Dessin","count":9},{"label":"Natation","count":6},{"label":"Échecs","count":4},{"label":"Cyclisme","count":5}]}],[3,"Observe le pictogramme de l'étal de fruits (chaque icône représente 1 fruit : Pommes 8, Oranges 6, Poires 5, Mangues 9). Si 4 oranges supplémentaires sont vendues l'après-midi, quelle sorte de fruit enregistre le plus grand total de ventes sur toute la journée ? Combien en sont vendues au total ?","Oranges, 10",[],"Il y avait au départ 6 oranges vendues ; en en ajoutant 4 autres l'après-midi, on obtient 10 oranges, dépassant les mangues (9) pour devenir le total le plus élevé. | Règle de notation : Les deux parties doivent être correctes pour obtenir les points.","fill","Pictogramme combiné à un raisonnement conditionnel",{"kind":"pictogram_1to1","title":"Fruits vendus à l'étal de fruits le matin","unitPerIcon":1,"items":[{"label":"Pommes","count":8},{"label":"Oranges","count":6},{"label":"Poires","count":5},{"label":"Mangues","count":9}]}]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P2"][tid] = B["P2"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P2"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "fr") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
