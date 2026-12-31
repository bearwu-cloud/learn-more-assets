(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['fr']=r.LM_MATH_BANKS_BY_LANG['fr']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 3 Math Bank (17 Topics x 20 Templates = 340 Parameterized HK Exam Templates) */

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
   P3 Dedicated Vector SVG Diagram Kit (Zero-Spoiler Exam Diagrams)
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var SVG3 = {
    // 1. 五位數算柱圖（萬、千、百、十、個，零數字劇透）
    abacus5: function (digits) {
      var labels = ['Diz. de mille', 'mille', 'cent', 'Dizaines', 'Unités'];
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
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="39" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">' + (objName || 'gomme') + '</text>' +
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
            '<text x="108" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">En haut A</text>' +
            '<text x="108" y="100" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">En bas C</text>' +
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
        '<text x="262" y="14" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">Nord</text>';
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Effectif') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['fr'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 01. MATH-P3-01-NUM5D：五位數的認識（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-01-NUM5D'] = [
    function () { // T01 看五柱算柱寫五位數（附 SVG）
      var d = [H.ri(1, 6), H.ri(0, 5), H.ri(1, 6), H.ri(0, 5), H.ri(1, 6)];
      var num = d[0] * 10000 + d[1] * 1000 + d[2] * 100 + d[3] * 10 + d[4];
      return H.mkQ(1, 'Observe les perles sur les tiges du boulier ci-contre et écris le nombre à cinq chiffres qu\'il représente (en chiffres arabes) :',
        String(num), [String(num + 100), String(num - 10), String(d[4] * 10000 + d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0])],
        'De gauche à droite, compte les perles des dizaines de mille, milliers, centaines, dizaines et unités (mets 0 pour une tige vide), ce qui donne ' + num + '。',
        { mode: 'fill', svg: H.SVG3.abacus5(d) });
    },
    function () { // T02 中國數字讀寫（中間有 0）
      var pack = H.pick([
        ['30 405', 'trente mille quatre cent cinq', 'trois mille quatre cent cinq', 'trente mille quatre cent cinquante', 'trente-quatre mille cinq'],
        ['50 082', 'cinquante mille quatre-vingt-deux', 'cinquante mille zéro quatre-vingt-deux', 'cinquante mille huit cent deux', 'cinquante-huit mille deux'],
        ['74 006', 'soixante-quatorze mille six', 'soixante-quatorze mille zéro six', 'soixante-dix mille quatre cent six', 'sept mille quatre cent six'],
        ['80 310', 'quatre-vingt mille trois cent dix', 'huit mille trois cent dix', 'quatre-vingt mille trois cent un', 'quatre-vingt-trois mille dix']
      ]);
      return H.mkQ(1, 'Pour le nombre à cinq chiffres « ' + pack[0] + ' » en toutes lettres (en français) :',
        pack[1], [pack[2], pack[3], pack[4]],
        'En français, les zéros intercalés ou finaux ne se prononcent pas ; ce nombre se lit donc « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['quarante mille soixante', '40 060', '40 600', '4 060', '40 006'],
        ['soixante-cinq mille trois', '65 003', '65 030', '60 503', '6 503'],
        ['quatre-vingt-dix mille huit cent un', '90 801', '90 081', '98 001', '90 810']
      ]);
      return H.mkQ(1, 'Écris « ' + pack[0] + ' » en chiffres arabes :',
        pack[1], [pack[2], pack[3], pack[4]],
        'Aligne les cinq rangs (dizaines de mille, milliers, centaines, dizaines, unités) et mets 0 aux rangs vides, ce qui donne ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T04 指出萬位數字
      var d1 = H.ri(2, 9), d2 = (d1 % 9) + 1, num = d1 * 10000 + d2 * 1000 + 345;
      return H.mkQ(1, 'Parmi les quatre nombres « ' + num + ' », quelle est la valeur représentée par le chiffre « ' + d1 + ' » correspond à quel rang ?',
        'dizaines de mille', ['Milliers', 'Centaines', 'Centaines de mille'],
        'En comptant depuis la droite, le 5e rang est celui des dizaines de mille ; donc ' + d1 + ' est au rang des dizaines de mille.', { mode: 'fill' });
    },
    function () { // T05 指出指定數字所代表的數值
      var a = H.ri(2, 8), b = H.ri(1, 9);
      while (b === a) b = (b % 9) + 1;
      var num = a * 10000 + b * 1000 + 506;
      return H.mkQ(1, 'Parmi les quatre nombres « ' + num + ' », quelle est la valeur représentée par le chiffre « ' + a + ' » ?',
        String(a * 10000), [String(a * 1000), String(a), String(a * 100)],
        a + ' est au rang des dizaines de mille et représente ' + a + ' dizaines de mille, soit ' + (a * 10000) + '。', { mode: 'fill' });
    },
    function () { // T06 展開式合成五位數
      var a = H.ri(2, 8), b = H.ri(1, 9), c = H.ri(2, 9);
      var ans = a * 10000 + b * 100 + c;
      return H.mkQ(1, 'Calcule : ' + (a * 10000) + ' + ' + (b * 100) + ' + ' + c + ' =',
        String(ans), [String(a * 10000 + b * 1000 + c), String(a * 1000 + b * 100 + c), String(a * 10000 + b * 100 + c * 10)],
        'Les milliers et les dizaines sont vides et prennent 0 ; ensemble, cela donne ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 一萬等於多少個一千／一百
      var isHun = H.ri(0, 1) === 1;
      return H.mkQ(1, '10 000 est égal à combien de « ' + (isHun ? '100' : '1 000') + '"?',
        isHun ? '100 pièces' : '10', isHun ? ['10', '1 000', '10 000'] : ['100 pièces', '1 000', '1 pièce'],
        isHun ? '100 × 100 = 10 000, donc il y a 100 fois 100.' : '10 × 1 000 = 10 000, donc il y a 10 fois 1 000.', { mode: 'mc' });
    },
    function () { // T08 順數／倒數（加 1000 或減 1000）
      var start = H.ri(25, 68) * 1000 + H.ri(100, 800);
      return H.mkQ(1, 'Compte de 1 000 en 1 000 selon la suite : ' + start + ', ' + (start + 1000) + ', ' + (start + 2000) + ', □. Quel nombre faut-il écrire dans la case ?',
        String(start + 3000), [String(start + 2100), String(start + 4000), String(start + 12000)],
        'En ajoutant 1 au rang des milliers, on obtient ' + (start + 3000) + '。', { mode: 'fill' });
    },
    function () { // T09 五位數大小比較
      var a = H.ri(3, 7) * 10000 + 890, b = (a - 890) + 1020;
      return H.mkQ(1, 'Compare « ' + a + ' » et « ' + b + ' » : quel nombre est le plus grand ?',
        String(b), [String(a), 'Les deux nombres sont égaux', 'Impossible de comparer'],
        'Les dizaines de mille sont identiques, comparons les milliers : ' + b + ' a 1 au rang des milliers, ce qui est supérieur à ' + a + ' qui a 0 au rang des milliers ; donc ' + b + ' est plus grand.', { mode: 'mc' });
    },
    function () { // T10 最小五位數與最大四位數相差
      return H.mkQ(1, 'De combien « le plus petit nombre à cinq chiffres » est-il plus grand que « le plus grand nombre à quatre chiffres » ?',
        '1', ['10', '100', '1 000'],
        'Le plus petit nombre à 5 chiffres est 10 000 et le plus grand nombre à 4 chiffres est 9 999 ; la différence est 10 000 - 9 999 = 1.', { mode: 'fill' });
    },
    function () { // T11 最大五位數與最小五位數
      return H.mkQ(1, 'Quel est le plus grand nombre pair à cinq chiffres ?',
        '99 998', ['99 999', '98 764', '10 000'],
        'Le plus grand nombre à 5 chiffres est 99 999 (impair) ; en soustrayant 1, on obtient le plus grand nombre pair à 5 chiffres : 99 998.', { mode: 'fill' });
    },
    function () { // T12 由幾個一萬和幾個一百組成
      var w = H.ri(3, 8), h = H.ri(12, 35);
      // 避免進位混亂，h 取 2..9
      h = H.ri(2, 9);
      var ans = w * 10000 + h * 100;
      return H.mkQ(1, 'Un nombre est formé de ' + w + ' dizaines de mille et ' + h + ' centaines. Quel est ce nombre ?',
        String(ans), [String(w * 10000 + h * 1000), String(w * 1000 + h * 100), String(w * 10000 + h * 10)],
        w + ' dizaines de mille font ' + (w * 10000) + '，' + h + ' centaines font ' + (h * 100) + ', ce qui fait au total ' + ans + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 讀數中「只讀出一個零」vs「不讀出零」的五位數
      return H.mkQ(2, 'Parmi les nombres à 5 chiffres suivants, lequel se lit 【sans prononcer aucun « zéro »】 ?',
        '45 000', ['40 500', '45 005', '40 050'],
        'Seuls les 0 de la fin ne se prononcent pas : 45 000 se lit « quarante-cinq mille » ; les trois autres nombres ont un 0 au milieu qu\'il faut lire !',
        { mode: 'mc', trap: 'Les zéros du milieu se lisent, ceux de la fin ne se lisent pas' });
    },
    function () { // T14 [陷阱] 數字卡組最小五位數（0 不能放萬位！）
      return H.mkQ(2, 'À l\'aide des cartes-chiffres « 0, 2, 5, 7, 9 » utilisées chacune une fois, forme 【le plus petit nombre à 5 chiffres】. Quelle est la réponse ? (Attention : le premier chiffre ne peut pas être 0 !)',
        '20 579', ['02 579', '25 790', '20 759'],
        'On ne peut pas mettre 0 aux dizaines de mille, donc on y place le plus petit chiffre non nul (2), puis 0 aux milliers, et on range le reste dans l\'ordre croissant : 20 579 !',
        { mode: 'fill', trap: 'Le premier chiffre d\'un nombre à 5 chiffres ne peut pas être 0' });
    },
    function () { // T15 [陷阱] 數字卡組最大五位單數／雙數
      return H.mkQ(2, 'À l\'aide des cartes-chiffres « 0, 3, 4, 7, 8 » utilisées chacune une fois, forme 【le plus grand nombre impair à 5 chiffres】. Quelle est la réponse ?',
        '87 403', ['87 430', '87 340', '84 703'],
        'On range d\'abord dans l\'ordre décroissant : 87 430 (pair), mais il faut un nombre « impair », donc on déplace le plus petit chiffre impair (3) aux unités pour obtenir 87 403 !',
        { mode: 'fill', trap: 'Ajuster le chiffre des unités pour former le plus grand nombre impair à 5 chiffres' });
    },
    function () { // T16 [陷阱] 算柱上用 6 粒算珠表示最大／最小五位數（附算柱概念）
      return H.mkQ(2, 'Sur un boulier à 5 tiges (dizaines de mille, milliers, centaines, dizaines, unités), en plaçant toutes les 【5 boules】, quel est le « plus petit nombre à 5 chiffres » que l\'on peut représenter ?',
        '10 004', ['50 000', '10 040', '00 005'],
        'Un nombre à 5 chiffres doit avoir au moins 1 boule aux dizaines de mille ; pour qu\'il soit le plus petit possible, on met les 4 autres aux unités : 10 004 !',
        { mode: 'fill', trap: 'Plus petit nombre à 5 chiffres sur boulier (garder 1 boule aux dizaines de mille)' });
    },
    function () { // T17 [陷阱] 三個五位數由大至小排序（全對才給分）
      return H.mkQ(2, 'Range « 60 509, 65 009, 60 590, 65 090 » dans l\'ordre 【décroissant】 (tout doit être exact) :',
        '65 090 ＞ 65 009 ＞ 60 590 ＞ 60 509',
        ['65 090 ＞ 60 590 ＞ 65 009 ＞ 60 509', '65 009 ＞ 65 090 ＞ 60 590 ＞ 60 509', '60 509 ＞ 60 590 ＞ 65 009 ＞ 65 090'],
        'On compare d\'abord les milliers (5 > 0), puis les dizaines et les unités : 65 090 > 65 009 > 60 590 > 60 509.',
        { mode: 'mc', trap: 'Rangement de nombres à 5 chiffres aux chiffres proches' });
    },
    function () { // T18 [陷阱] 同一數字在不同數位相差多少（如 68 620 中兩個 6 相差）
      var d = H.ri(3, 8);
      var num = d * 10000 + 4 * 1000 + d * 100 + 25;
      var diff = d * 10000 - d * 100;
      return H.mkQ(2, 'Parmi les quatre nombres « ' + num + ' », quelle est la différence entre la valeur du « ' + d + ' » des dizaines de mille et celle du « ' + d + ' » des centaines ?',
        String(diff), [String(d * 10000 + d * 100), '0', String(d * 99)],
        'Dizaines de mille : ' + d + ' représente ' + (d * 10000) + '; centaines : ' + d + ' représente ' + (d * 100) + ', et la différence est de ' + (d * 10000) + ' − ' + (d * 100) + ' = ' + diff + '!',
        { mode: 'fill', trap: 'Différence de valeur d\'un même chiffre selon son rang (non nulle !)' });
    },
    function () { // T19 [高階] 跨萬位進位倒數／順數（如 20 003 倒數 5 個數）
      var w = H.ri(2, 6), n = w * 10000 + 3, back = 5, ans = n - back;
      return H.mkQ(3, '(Défi) En partant de « ' + n + ' », si on compte à rebours de 1 en 1 pendant ' + back + ' fois (soit ' + n + ' − ' + back + '), à quel nombre à 5 chiffres arrive-t-on ?',
        String(ans), [String(w * 10000 - 2 + 100), String((w - 1) * 10000 + 998), String(n + back)],
        'Retenues successives jusqu\'aux dizaines de mille : ' + n + ' → ' + (n - 1) + ' → ' + (n - 2) + ' → ' + (w * 10000) + ' → ' + (w * 10000 - 1) + ' → ' + ans + '。',
        { mode: 'word', trap: 'Retenues successives aux dizaines de mille (passage par 999)' });
    },
    function () { // T20 [高階] 條件組數推理（最接近 50 000 的五位數）
      return H.mkQ(3, '(Défi) À l\'aide des cartes-chiffres « 1, 4, 6, 8, 9 » utilisées chacune une fois, forme le nombre à 5 chiffres 【le plus proche de 50 000】. Quelle est la réponse ?',
        '49 861', ['61 489', '48 961', '49 681'],
        'Le plus proche inférieur à 50 000 est 49 861 (écart de 139 seulement) ; le plus proche supérieur à 50 000 est 61 489 (écart de 11 489), donc 49 861 est le plus proche !',
        { mode: 'mc', trap: 'Pour trouver le nombre le plus proche, comparer les candidats au-dessous et au-dessus' });
    }
  ];

  // =========================================================================
  // 02. MATH-P3-02-EST4D：四位數加減與估算（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-02-EST4D'] = [
    function () { // T01 四位數加法（含進位）
      var a = H.ri(1456, 4879), b = H.ri(1235, 3968), ans = a + b;
      return H.mkQ(1, 'Calcule : ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 100), String(ans - 100)],
        'Aligner les chiffres à partir des unités, additionner avec retenue : ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 四位數減法（含退位）
      var b = H.ri(1345, 3678), a = b + H.ri(1256, 4125), ans = a - b;
      return H.mkQ(1, 'Calcule : ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 100), String(ans + 100)],
        'Aligner les chiffres et soustraire avec retenue à partir des unités : ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 四位數連加
      var a = H.ri(1120, 2340), b = H.ri(1250, 2450), c = H.ri(1080, 2190), ans = a + b + c;
      return H.mkQ(1, 'Calcule : ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 100), String(ans + 100), String(ans + 10)],
        a + ' + ' + b + ' = ' + (a + b) + ', puis en ajoutant ' + c + ' pour obtenir ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 四位數加減混合
      var a = H.ri(3500, 5800), b = H.ri(1200, 2400), c = H.ri(1100, 2300), ans = a - b + c;
      return H.mkQ(1, 'Calcule : ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - b - c > 0 ? a - b - c : ans - 200), String(a + b + c), String(ans + 100)],
        'De gauche à droite : ' + a + ' − ' + b + ' = ' + (a - b) + ', puis en ajoutant ' + c + ' pour obtenir ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 整百估算加法
      var a = H.pick([1985, 2978, 3015, 4022]), b = H.pick([1018, 1992, 2985]);
      var est = Math.round(a / 100) * 100 + Math.round(b / 100) * 100;
      return H.mkQ(1, 'Quel millier exact est le plus proche du résultat de « ' + a + ' + ' + b + ' » ?',
        String(est), [String(est + 1000), String(est - 1000), String(est + 2000)],
        a + ' ≈ ' + (Math.round(a / 100) * 100) + '，' + b + ' ≈ ' + (Math.round(b / 100) * 100) + ', soit environ ' + est + '。', { mode: 'mc' });
    },
    function () { // T06 整千估算減法
      var a = H.pick([6980, 7015, 8025, 8990]), b = H.pick([2995, 3012, 3988]);
      var est = Math.round(a / 1000) * 1000 - Math.round(b / 1000) * 1000;
      return H.mkQ(1, 'Estime « ' + a + ' − ' + b + ' » : de quel nombre le résultat est-il le plus proche ?',
        String(est), [String(est + 1000), String(est - 1000), String(Math.round(a / 1000) * 1000 + Math.round(b / 1000) * 1000)],
        a + ' ≈ ' + (Math.round(a / 1000) * 1000) + '，' + b + ' ≈ ' + (Math.round(b / 1000) * 1000) + ', la différence est d\'environ ' + est + '。', { mode: 'mc' });
    },
    function () { // T07 四位數加三位數（數位對齊！）
      var a = H.ri(2340, 5680), b = H.ri(456, 895), ans = a + b;
      return H.mkQ(1, 'Calcule : ' + a + ' + ' + b + ' = (attention à bien aligner les unités sous les unités !)',
        String(ans), [String(a + b * 10), String(ans + 100), String(ans - 100)],
        'Aligner les centaines du nombre à 3 chiffres sous celles du nombre à 4 chiffres pour additionner : ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 補湊整百巧算（如 2450 ＋ 998）
      var a = H.ri(1345, 4565), ans = a + 998;
      return H.mkQ(1, 'Calcul astucieux : ' + a + ' + 998 =',
        String(ans), [String(a + 1002), String(a + 990), String(a + 1000)],
        'Additionner d\'abord en remplaçant 998 par 1 000, puis retrancher les 2 ajoutés en trop : ' + a + ' + 1000 − 2 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物兩件電器總價
      var p1 = H.ri(1280, 2890), p2 = H.ri(1150, 2480), tot = p1 + p2;
      return H.mkQ(1, 'Papa a acheté une tablette à ' + p1 + ' $ et une imprimante à ' + p2 + ' $. Combien doit-il payer en tout ?',
        tot + ' €', [(tot - 100) + ' €', (tot + 100) + ' €', Math.abs(p1 - p2) + ' €'],
        p1 + ' + ' + p2 + ' = ' + tot + ' €.', { mode: 'fill' });
    },
    function () { // T10 展覽參觀人數相差
      var sat = H.ri(3450, 5890), sun = sat - H.ri(850, 1650), diff = sat - sun;
      return H.mkQ(1, 'Au salon du livre, il y a eu ' + sat + ' visiteurs le samedi et ' + sun + ' visiteurs le dimanche. Combien de visiteurs y a-t-il eu de plus le samedi que le dimanche ?',
        diff + ' personnes', [(sat + sun) + ' personnes', (diff + 100) + ' personnes', (diff - 100) + ' personnes'],
        sat + ' − ' + sun + ' = ' + diff + ' élèves.', { mode: 'fill' });
    },
    function () { // T11 找未知加數（□ ＋ a ＝ b）
      var x = H.ri(1230, 2850), a = H.ri(1140, 2450), b = x + a;
      return H.mkQ(1, 'Complète : □ + ' + a + ' = ' + b + '. Quel nombre faut-il écrire dans la case □ ?',
        String(x), [String(a + b), String(x + 100), String(x - 100)],
        '□ = ' + b + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T12 判斷是否夠錢（估算應用）
      var p1 = 1890, p2 = 2050, budget = 4000;
      return H.mkQ(1, 'Maman a apporté 4 000 $ et veut acheter un bureau à ' + p1 + ' $ et une étagère à ' + p2 + ' $. Estime : a-t-elle assez d\'argent ? Combien lui reste-t-il ou lui manque-t-il ?',
        'Oui, il reste 60 $', ['Non, il manque 60 $', 'Oui, il reste 160 $', 'Non, il manque 140 $'],
        '1 890 + 2 050 = 3 940 $ < 4 000 $, donc c\'est suffisant et il reste 4 000 - 3 940 = 60 $.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 整千跨位連續退位減法（如 5000 － 1648！）
      var th = H.ri(4, 9) * 1000, sub = H.ri(1234, 3489), ans = th - sub;
      return H.mkQ(2, 'Calcule : ' + th + ' − ' + sub + ' = (Attention aux retenues successives avec plusieurs 0 au milieu !)',
        String(ans), [String(ans + 100), String(ans + 110), String(ans - 100)],
        'Emprunter 1 millier pour obtenir 990 + 10 (9 centaines, 9 dizaines, 10 unités) et soustraire rang par rang : ' + th + ' − ' + sub + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Oublier de transformer les zéros intermédiaires en 9 lors des retenues sur un millier entier' });
    },
    function () { // T14 [陷阱] 被減數中間雙零退位（如 6004 － 2358）
      var a = H.ri(5, 8) * 1000 + H.ri(2, 6), b = H.ri(1457, 3689), ans = a - b;
      return H.mkQ(2, 'Calcule : ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 100), String(ans + 10), String(ans - 10)],
        'Comme les unités ne suffisent pas, on emprunte 1 aux milliers ; les centaines et les dizaines passent de 0 à 9 : ' + a + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Emprunt par-dessus deux zéros intermédiaires' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var a = H.ri(3400, 5600), diff = H.ri(680, 1250), b = a - diff;
      return H.mkQ(2, 'Cette année, le verger a récolté ' + a + ' pommes, soit ' + diff + ' de « plus » que l\'année dernière. Combien de pommes ont été récoltées l\'année dernière ?',
        b + ' pommes', [(a + diff) + ' pommes', (b + 100) + ' pommes', (b - 100) + ' pommes'],
        'Cette année en a plus que l\'an dernier, donc l\'an dernier en avait moins ; on utilise la soustraction : ' + a + ' − ' + diff + ' = ' + b + ' pommes (attention à ne pas additionner dès qu\'on voit « plus » !).',
        { mode: 'fill', trap: 'Comparaison inversée : soustraire face à « plus »' });
    },
    function () { // T16 [陷阱] 連減含括號陷阱（a － (b ＋ c)）
      var a = 5000, b = H.ri(1240, 1890), c = H.ri(1150, 1680), ans = a - (b + c);
      return H.mkQ(2, 'Calcule : ' + a + ' − (' + b + ' + ' + c + ') =',
        String(ans), [String(a - b + c), String(ans + 100), String(b + c)],
        'Calcule d\'abord l\'intérieur des parenthèses ' + b + ' + ' + c + ' = ' + (b + c) + ', puis calcule ' + a + ' − ' + (b + c) + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Oubli du changement de signe en supprimant les parenthèses précédées d\'un signe moins' });
    },
    function () { // T17 [陷阱] 找未知減數（a － □ ＝ b）
      var b = H.ri(1250, 2450), x = H.ri(1340, 2650), a = b + x;
      return H.mkQ(2, 'Complète : ' + a + ' − □ = ' + b + '. Quel nombre faut-il écrire dans la case □ ?',
        String(x), [String(a + b), String(x + 100), String(x - 10)],
        'Terme soustrait = premier terme - différence : ' + a + ' − ' + b + ' = ' + x + ' (ne pas utiliser l\'addition par erreur !).',
        { mode: 'fill', trap: 'Addition par erreur pour trouver le terme soustrait' });
    },
    function () { // T18 [陷阱] 估算夠不夠錢時，必須「全部向上估」還是「向下估」？
      return H.mkQ(2, 'Une voiture jouet coûte 1 820 $ et une maquette de bateau coûte 2 140 $. Pour être rapidement sûr que 4 000 $ suffiront à payer, comment faut-il estimer les deux prix ?',
        'Arrondir les deux vers le haut (1 900 + 2 200 = 4 100, ou calculer exactement aux dizaines : 1 820 + 2 140 = 3 960)',
        ['Arrondir les deux vers le bas à 1 000 + 2 000 = 3 000 suffit pour être sûr', 'Estimer n\'importe quel nombre au hasard suffit', 'Additionner seulement les chiffres des milliers'],
        'Pour savoir si on a « sûrement assez d\'argent », arrondir vers le bas risque de sous-estimer le total ; arrondir vers le haut (ou calculer exactement) est plus sûr !',
        { mode: 'mc', trap: 'Sens de l\'estimation d\'un budget (l\'arrondi par défaut peut induire en erreur)' });
    },
    function () { // T19 [高階] 兩店優惠滿額減價後找回（列式應用題）
      var p1 = H.ri(1480, 1980), p2 = H.ri(1250, 1650), disc = 300, paid = 4000;
      var net = p1 + p2 - disc, change = paid - net;
      return H.mkQ(3, '(Problème à résoudre en une expression) Un magasin d\'électroménager offre une réduction de ' + disc + ' $ dès 2 500 $ d\'achat. M. Martin achète un aspirateur à ' + p1 + ' $ et un ventilateur à ' + p2 + ' $. Il paie 4 000 $. Combien doit-on lui rendre ? (Écris une expression avec des parenthèses.)',
        change + ' €', [net + ' €', (paid - p1 - p2) + ' €', (change - disc) + ' €'],
        'Expression : 4 000 - (' + p1 + ' + ' + p2 + ' − ' + disc + ') = 4 000 − ' + net + ' = ' + change + ' €.',
        { mode: 'word', trap: 'Réduction dès un montant minimum et rendu de monnaie avec parenthèses' });
    },
    function () { // T20 [高階] 三間學校籌款（甲知、乙比甲少、丙比乙多，求總和）
      var a = H.ri(2400, 3200), d1 = H.ri(350, 650), d2 = H.ri(450, 750);
      var b = a - d1, c = b + d2, tot = a + b + c;
      return H.mkQ(3, '(Problème à résoudre en une expression) Lors d\'une marche caritative, l\'école A a récolté ' + a + ' $, l\'école B a récolté ' + d1 + ' $ de moins que l\'école A, et l\'école C a récolté ' + d2 + ' $ de plus que l\'école B. Combien les trois écoles ont-elles récolté en tout ?',
        tot + ' €', [(a + b) + ' €', (a + (a - d1) + (a + d2)) + ' €', (tot - d1) + ' €'],
        'École B = ' + a + ' − ' + d1 + ' = ' + b + ' $ ; École C = ' + b + ' + ' + d2 + ' = ' + c + ' $ ; total des trois écoles = ' + a + ' + ' + b + ' + ' + c + ' = ' + tot + ' $ (attention : l\'école C a plus que l\'« école B », pas que l\'école A !).',
        { mode: 'word', trap: 'Bien repérer le terme de référence dans les comparaisons en chaîne' });
    }
  ];

  // =========================================================================
  // 03. MATH-P3-03-MUL1：一位數乘兩位數／三位數（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-03-MUL1'] = [
    function () { // T01 一位數 × 兩位數（基本）
      var a = H.ri(23, 89), k = H.ri(3, 8), ans = a * k;
      return H.mkQ(1, 'Calcule : ' + a + ' × ' + k + ' =',
        String(ans), [String(ans + 10), String(ans - k), String(ans + k)],
        'Multiplication posée décomposée : ' + (Math.floor(a / 10) * 10) + ' × ' + k + ' + ' + (a % 10) + ' × ' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 一位數 × 三位數（連續進位）
      var a = H.ri(136, 487), k = H.ri(4, 9), ans = a * k;
      return H.mkQ(1, 'Calcule : ' + a + ' × ' + k + ' =',
        String(ans), [String(ans - 100), String(ans + 10), String(ans - 10)],
        'Multiplier chiffre par chiffre à partir des unités en ajoutant les retenues : ' + a + ' × ' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 整百數 × 一位數
      var h = H.ri(3, 9) * 100, k = H.ri(3, 8), ans = h * k;
      return H.mkQ(1, 'Calcule : ' + h + ' × ' + k + ' =',
        String(ans), [String(ans / 10), String(ans + 100), String(ans - 100)],
        'Calcule d\'abord ' + (h / 100) + ' × ' + k + ' = ' + ((h / 100) * k) + ', puis on ajoute deux 0 à la fin pour obtenir ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 被乘數中間有 0（如 307 × 6）
      var h = H.ri(2, 7), u = H.ri(3, 9), a = h * 100 + u, k = H.ri(4, 8), ans = a * k;
      return H.mkQ(1, 'Calcule : ' + a + ' × ' + k + ' = (Attention : il faut ajouter la retenue des unités au 0 des dizaines !)',
        String(ans), [String((h * 10 + u) * k), String(h * k * 100 + (u * k % 10)), String(ans + 10)],
        'Unités : ' + u + ' × ' + k + ' = ' + (u * k) + ' (retenue ' + Math.floor(u * k / 10) + '), dizaines : 0 × ' + k + ' + ' + Math.floor(u * k / 10) + ' = ' + Math.floor(u * k / 10) + ', centaines : ' + h + ' × ' + k + ' = ' + (h * k) + ', ce qui donne ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 被乘數末尾有 0（如 240 × 5）
      var a = H.ri(14, 48) * 10, k = H.ri(3, 8), ans = a * k;
      return H.mkQ(1, 'Calcule : ' + a + ' × ' + k + ' =',
        String(ans), [String(ans / 10), String(ans * 10), String(ans + 10)],
        'Calcule d\'abord ' + (a / 10) + ' × ' + k + ' = ' + ((a / 10) * k) + ', on ajoute un 0 à la fin pour obtenir ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 任何數乘 0 與乘 1 性質
      var a = H.ri(235, 895);
      return H.mkQ(1, 'Calcule : ' + a + ' × 0 + ' + a + ' × 1 =',
        String(a), ['0', String(a * 2), '1'],
        'Tout nombre multiplié par 0 donne 0, et tout nombre multiplié par 1 reste égal à lui-même, donc 0 + ' + a + ' = ' + a + '。', { mode: 'fill' });
    },
    function () { // T07 三個一位數連乘
      var a = H.ri(15, 35), b = H.ri(2, 4), c = H.ri(2, 5), ans = a * b * c;
      return H.mkQ(1, 'Calcule : ' + a + ' × ' + b + ' × ' + c + ' =',
        String(ans), [String(a * (b + c)), String(ans + a), String(ans - b)],
        'Calcule d\'abord ' + a + ' × ' + b + ' = ' + (a * b) + ', puis multiplié par ' + c + ' pour obtenir ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 估算三位數 × 一位數
      var a = H.pick([198, 297, 304, 496, 503]), k = H.ri(4, 8);
      var est = Math.round(a / 100) * 100 * k;
      return H.mkQ(1, 'Estime « ' + a + ' × ' + k + ' » : de quel nombre le résultat est-il le plus proche ?',
        String(est), [String(est / 10), String(est + 500), String(Math.max(100, est - 500))],
        a + ' ≈ ' + (Math.round(a / 100) * 100) + ', soit environ ' + (Math.round(a / 100) * 100) + ' × ' + k + ' = ' + est + '。', { mode: 'mc' });
    },
    function () { // T09 購物總價（單價三位數 × 件數）
      var item = H.pick(H.ITEMS_SPORT), p = H.ri(128, 268), q = H.ri(3, 6), tot = p * q;
      return H.mkQ(1, 'Le club de sport a acheté ' + q + ' pièces ' + item + ', chacun coûte ' + p + ' $. Combien faut-il payer au total ?',
        tot + ' €', [(tot + p) + ' €', (tot - 10) + ' €', (p + q) + ' €'],
        p + ' × ' + q + ' = ' + tot + ' €.', { mode: 'fill' });
    },
    function () { // T10 每日頁數 × 一星期
      var pages = H.ri(24, 58), tot = pages * 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' En lisant ' + pages + ' pages d\'un livre d\'histoires par jour, combien de pages lit-on en une semaine (7 jours) ?',
        tot + ' pages', [(pages * 5) + ' pages', (tot + pages) + ' pages', (pages + 7) + ' pages'],
        pages + ' × 7 = ' + tot + ' pages.', { mode: 'fill' });
    },
    function () { // T11 分拆法理解
      var a = H.pick([46, 57, 68, 74]), k = H.ri(3, 7);
      var tens = Math.floor(a / 10) * 10, ones = a % 10;
      return H.mkQ(1, 'Pour calculer « ' + a + ' × ' + k + ' » par décomposition, quelles deux expressions peut-on additionner ?',
        tens + ' × ' + k + ' + ' + ones + ' × ' + k,
        [Math.floor(a / 10) + ' × ' + k + ' + ' + ones + ' × ' + k, tens + ' × ' + k + ' + ' + ones, a + ' × ' + (k - 1) + ' + ' + k],
        'Décompose ' + a + ' se décompose en ' + tens + ' + ' + ones + ', on multiplie chaque partie par ' + k + ' puis on additionne.', { mode: 'mc' });
    },
    function () { // T12 倍數求值（乙是甲的 k 倍）
      var a = H.ri(45, 135), k = H.ri(3, 6), b = a * k;
      return H.mkQ(1, 'Une petite boîte contient ' + a + ' cubes, et une grande boîte en contient ' + k + ' fois plus. Combien de cubes y a-t-il dans la grande boîte ?',
        b + ' points', [(a + k) + ' points', (b + a) + ' points', (b - a) + ' points'],
        a + ' × ' + k + ' = ' + b + ' points.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 積的末尾 0 個數（如 250 × 4 ＝ 1000，有 3 個 0！）
      var pack = H.pick([[250, 4, '3', '1 000'], [125, 8, '3', '1 000'], [150, 6, '2 pièces', '900'], [450, 2, '2 pièces', '900']]);
      return H.mkQ(2, 'Combien de « 0 » y a-t-il à la fin du produit de « ' + pack[0] + ' × ' + pack[1] + ' » ?',
        pack[2], ['1 pièce', pack[2] === '3' ? '2 pièces' : '3', '4'],
        pack[0] + ' × ' + pack[1] + ' = ' + pack[3] + ', il y a au total ' + pack[2] + ' fois le chiffre 0 (ne te fie pas uniquement au seul 0 du facteur de départ !).',
        { mode: 'mc', trap: 'La multiplication des derniers chiffres crée des zéros supplémentaires à la fin' });
    },
    function () { // T14 [陷阱] 0 乘任何數 vs 0 加任何數比較
      return H.mkQ(2, 'Compare « 0 × 999 » et « 0 + 999 ». Quel résultat est le plus grand et de combien ?',
        '0 + 999 est plus grand, de 999', ['Les deux sont égaux', '0 × 999 est plus grand, de 999', '0 + 999 est plus grand, de 1'],
        '0 × 999 = 0, mais 0 + 999 = 999, soit une différence de 999 !', { mode: 'mc', trap: 'Confusion entre multiplication par 0 et addition avec 0' });
    },
    function () { // T15 [陷阱] 隱藏數量（半打＝6、一打＝12、主角與朋友）
      var name = H.pick(H.NAMES), friends = H.ri(4, 7), price = H.ri(38, 68);
      var people = friends + 1, tot = people * price;
      return H.mkQ(2, name + ' et ' + friends + ' amis achètent ensemble des bons pour un buffet à ' + price + ' $ par personne. Combien doivent-ils payer au total ?',
        tot + ' €', [(friends * price) + ' €', (tot + price) + ' €', (price * 2) + ' €'],
        'Nombre total de personnes = ' + name + ' (1 personne) + ' + friends + ' amis = ' + people + ' personnes ; total à payer : ' + price + ' × ' + people + ' = ' + tot + ' dollars !',
        { mode: 'fill', trap: 'Le personnage principal et N amis (oubli de compter le personnage)' });
    },
    function () { // T16 [陷阱] 買 2 件再問「一共」（甲盒＋乙盒，乙盒是甲盒的 k 倍）
      var a = H.ri(36, 75), k = H.ri(3, 5), tot = a * (k + 1);
      return H.mkQ(2, 'Il y a ' + a + ' pommes dans un panier, et il y a ' + k + ' fois plus d\'oranges que de pommes. 【Combien de pommes et d\'oranges y a-t-il en tout】 dans le panier ?',
        tot + ' pommes', [(a * k) + ' pommes', (a * (k - 1)) + ' pommes', (a + k) + ' pommes'],
        'Oranges = ' + a + ' × ' + k + ' = ' + (a * k) + ' ; total = ' + a + ' + ' + (a * k) + ' = ' + tot + ' fruits (attention à ne pas donner seulement le nombre d\'oranges !).',
        { mode: 'fill', trap: 'Problème somme-multiple : oubli d\'ajouter la quantité de départ' });
    },
    function () { // T17 [陷阱] 使積為四位數的最小填法（□32 × 4）
      return H.mkQ(2, 'Pour que le produit de « □35 × 3 » soit un 【nombre à 4 chiffres】, quel est le plus petit chiffre à mettre dans la case □ ?',
        '4', ['3', '5', '2'],
        'Si on met 3 : 335 × 3 = 1 005 (c\'est déjà un nombre à 4 chiffres !). Vérifie bien tes calculs !',
        { mode: 'fill', trap: 'La retenue aux centaines fait tout juste passer à mille' });
    },
    function () { // T18 [陷阱] 來回泳池游 N 次（1 個來回 ＝ 2 個池長）
      var len = 50, roundTrips = H.ri(3, 6), ans = len * 2 * roundTrips;
      return H.mkQ(2, 'Une piscine olympique mesure 50 m de long. Gabriel a fait ' + roundTrips + ' allers-retours. Quelle distance en mètres a-t-il nagée au total ?',
        ans + ' m', [(len * roundTrips) + ' m', (ans + len) + ' m', (len * 4 * roundTrips) + ' m'],
        '1 aller-retour = 50 × 2 = 100 m ; ' + roundTrips + ' allers-retours = 100 × ' + roundTrips + ' = ' + ans + ' m.',
        { mode: 'fill', trap: 'Oubli de multiplier par 2 pour un aller-retour' });
    },
    function () { // T19 [高階] 找回款項應用題（帶 500 元買多件物品）
      var p = H.ri(68, 118), q = 4, paid = 500, change = paid - p * q;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(3, '(Problème à résoudre en une expression) Papa a apporté 500 $ pour acheter ' + q + ' pièces ' + item + ', chacun coûte ' + p + ' $, combien doit-on lui rendre ?',
        change + ' €', [(p * q) + ' €', (paid - p) + ' €', (change + 10) + ' €'],
        'Calcul en ligne : 500 - ' + p + ' × ' + q + ' = 500 − ' + (p * q) + ' = ' + change + ' €.',
        { mode: 'word', trap: 'Multiplication combinée au calcul de la monnaie rendue' });
    },
    function () { // T20 [高階] 數字卡組「三位數 × 一位數」最大積
      return H.mkQ(3, '(Défi) À l\'aide des cartes-chiffres « 2, 5, 7, 9 » utilisées chacune une fois, forme une multiplication « nombre à 3 chiffres × nombre à 1 chiffre » donnant le 【plus grand】 produit possible. Quel est ce produit maximal ?',
        '6 768', ['6 813', '6 594', '6 678'],
        'On place le plus grand chiffre (9) comme multiplicateur à 1 chiffre et on range les autres dans l\'ordre décroissant : 752 × 9 = 6 768 ; comparons avec 952 × 7 = 6 664 : 752 × 9 = 6 768 est bien le plus grand !',
        { mode: 'mc', trap: 'Placer le plus grand chiffre comme multiplicateur à 1 chiffre donne le plus grand produit' });
    }
  ];
  // 修正 T17 精確邏輯：335 × 3 = 1005 確為四位數！改為清晰無歧義的 □25 × 3 -> 325×3=975（三位），425×3=1275（四位），答案 4！
  B.P3['MATH-P3-03-MUL1'][16] = function () {
    return H.mkQ(2, 'Pour que le produit de « □25 × 3 » soit un [nombre à 4 chiffres], quel est le plus petit chiffre à mettre dans la case □ ?',
      '4', ['3', '5', '2'],
      'Si on met 3 : 325 × 3 = 975 (encore à 3 chiffres) ; avec 4 : 425 × 3 = 1 275 (à 4 chiffres), donc le minimum est 4 !',
      { mode: 'fill', trap: 'Vérification du passage de 3 à 4 chiffres' });
  };

  // =========================================================================
  // 04. MATH-P3-04-DIV1：兩位數／三位數除以一位數（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-04-DIV1'] = [
    function () { // T01 兩位數 ÷ 一位數（整除）
      var d = H.ri(3, 8), q = H.ri(12, 29);
      while (d * q >= 100) q = H.ri(11, Math.floor(98 / d));
      var n = d * q;
      return H.mkQ(1, 'Calcule : ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 10)],
        n + ' ÷ ' + d + ' = ' + q + ' (Vérification : ' + q + ' × ' + d + ' = ' + n + ')。', { mode: 'fill' });
    },
    function () { // T02 三位數 ÷ 一位數（商三位數，整除）
      var d = H.ri(3, 7), q = H.ri(112, 198);
      while (d * q >= 1000) q -= 30;
      var n = d * q;
      return H.mkQ(1, 'Calcule : ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 10), String(q - 10), String(q + 1)],
        'Essayer le quotient chiffre par chiffre à partir des centaines : ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T03 三位數 ÷ 一位數（百位不夠除，商兩位數）
      var d = H.ri(5, 9), q = H.ri(34, 89);
      while (d * q < 100 || d * q >= d * 100) q = H.ri(25, 79);
      var n = d * q;
      return H.mkQ(1, 'Calcule : ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 10), String(q - 1), String(q + 1)],
        'Le chiffre des centaines est insuffisant, prendre les deux premiers chiffres et diviser par ' + d + ', écrire le quotient aux dizaines : ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 有餘數除法（三位數 ÷ 一位數）
      var d = H.ri(4, 9), q = H.ri(45, 95), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Calcule : ' + n + ' ÷ ' + d + ' = (écris le quotient et le reste)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), q + ' … ' + (r - 1), (q + 1) + ' … ' + r],
        d + ' × ' + q + ' = ' + (d * q) + ', reste = ' + n + ' − ' + (d * q) + ' = ' + r + '。', { mode: 'fill' });
    },
    function () { // T05 商末尾有 0（如 640 ÷ 4 ＝ 160）
      var d = H.ri(3, 8), q10 = H.ri(12, 24), q = q10 * 10, n = d * q;
      while (n >= 1000) { q10 -= 4; q = q10 * 10; n = d * q; }
      return H.mkQ(1, 'Calcule : ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q10), String(q + 1), String(q - 10)],
        'Calcule d\'abord ' + (n / 10) + ' ÷ ' + d + ' = ' + q10 + ', les unités 0 divisées par ' + d + ' donnent 0 au quotient, soit ' + q + '。', { mode: 'fill' });
    },
    function () { // T06 0 除以任何非零數等於 0
      var d = H.ri(3, 9);
      return H.mkQ(1, 'Calcule : 0 ÷ ' + d + ' =',
        '0', [String(d), '1', 'Aucune solution'],
        'Partager 0 équitablement en ' + d + ' parts, chaque part vaut 0 (attention : 0 ne peut pas être diviseur, mais peut être dividende).', { mode: 'mc' });
    },
    function () { // T07 判斷商是幾位數
      var d = H.ri(6, 9), n = H.ri(215, 589);
      return H.mkQ(1, 'Sans poser l\'opération, détermine combien de chiffres a le quotient de « ' + n + ' ÷ ' + d + ' » ?',
        'Nombre à 2 chiffres', ['Nombre à 3 chiffres', 'Nombre à 1 chiffre', 'Nombre à 4 chiffres'],
        'Le chiffre des centaines du dividende ' + Math.floor(n / 100) + ' est inférieur au diviseur ' + d + ', donc le quotient a 2 chiffres.', { mode: 'mc' });
    },
    function () { // T08 除法驗算反求被除數
      var d = H.ri(5, 9), q = H.ri(32, 78), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Un nombre divisé par ' + d + ', le quotient est ' + q + ', le reste est ' + r + '. Quel est ce nombre ?',
        String(n), [String(d * q), String(d * q - r), String(n + d)],
        'Dividende = diviseur × quotient + reste = ' + d + ' × ' + q + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T09 餘數必小於除數（求最大餘數）
      var d = H.ri(5, 9);
      return H.mkQ(1, 'Dans « □ ÷ ' + d + ' = 48 … ★ », quel est le plus grand reste ★ possible ?',
        String(d - 1), [String(d), String(d + 1), '1'],
        'Le reste doit être plus petit que le diviseur, donc le reste maximal = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T10 平均分配應用（整除）
      var boxes = H.ri(4, 8), each = H.ri(24, 65), tot = boxes * each;
      return H.mkQ(1, 'Décompose ' + tot + ' crayons sont partagés équitablement entre ' + boxes + ' classes. Combien de crayons reçoit chaque classe ?',
        each + ' crayons', [(each + 10) + ' crayons', (each - 1) + ' crayons', (tot - boxes) + ' crayons'],
        tot + ' ÷ ' + boxes + ' = ' + each + ' crayons.', { mode: 'fill' });
    },
    function () { // T11 求每件價錢（單價）
      var n = H.ri(3, 7), p = H.ri(36, 98), tot = n * p;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(1, 'Pour l\'achat de ' + n + ' exemplaires identiques de ' + item + ' ont coûté au total ' + tot + ' €, chaque ' + item + ' coûte combien ?',
        p + ' €', [(p + 2) + ' €', (p - 2) + ' €', (tot + n) + ' €'],
        tot + ' ÷ ' + n + ' = ' + p + ' €.', { mode: 'fill' });
    },
    function () { // T12 一星期平均每日閱讀頁數
      var perDay = H.ri(18, 45), tot = perDay * 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' En une semaine (7 jours), on a lu au total ' + tot + ' pages d\'un livre. Combien de pages lit-on en moyenne par jour ?',
        perDay + ' pages', [(perDay + 2) + ' pages', (perDay - 2) + ' pages', (tot - 7) + ' pages'],
        tot + ' ÷ 7 = ' + perDay + ' pages.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 商中間有 0！（如 624 ÷ 6 ＝ 104，漏寫 0 變 14！）
      var d = H.pick([3, 4, 5, 6, 7]), h = H.ri(1, Math.floor(9 / d));
      var u = H.ri(2, 9);
      var q = h * 100 + u, n = q * d;
      return H.mkQ(2, 'Calcule : ' + n + ' ÷ ' + d + ' = (Piège très fréquent : attention à mettre un 0 aux dizaines du quotient si c\'est insuffisant !)',
        String(q), [String(h * 10 + u), String(q + 10), String(q - 10)],
        'Aux centaines, le quotient est ' + h + ' , puis le chiffre des dizaines est inférieur à ' + d + ' (insuffisant pour 1) : il faut écrire « 0 » aux dizaines, puis abaisser les unités pour obtenir ' + q + ' (ne pas oublier le 0 et écrire ' + (h * 10 + u) + '!)。',
        { mode: 'fill', trap: 'Oubli du 0 au milieu du quotient' });
    },
    function () { // T14 [陷阱] 商末尾有 0 且有餘數（如 482 ÷ 4 ＝ 120 … 2！）
      var d = H.pick([4, 5, 6, 7]), q10 = H.ri(12, 16), q = q10 * 10, r = H.ri(1, d - 1), n = d * q + r;
      return H.mkQ(2, 'Calcule : ' + n + ' ÷ ' + d + ' = (Écris le quotient et le reste, attention au chiffre des unités du quotient !)',
        q + ' … ' + r, [q10 + ' … ' + r, (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        'Le reste aux unités ' + r + ' ne peut pas être divisé : il faut écrire « 0 » aux unités du quotient, soit ' + q + ' … ' + r + ' (ne pas écrire ' + q10 + ' … ' + r + '!)。',
        { mode: 'fill', trap: 'Oubli du 0 à la fin du quotient' });
    },
    function () { // T15 [陷阱] 餘數邏輯：進一法（「最少需要」多少條船／張桌子）
      var cap = H.ri(4, 8), full = H.ri(14, 28), r = H.ri(1, cap - 1), people = cap * full + r;
      return H.mkQ(2, 'À la fête, il y a au total ' + people + ' parents présents. Chaque grande table peut accueillir au maximum ' + cap + ' personnes. Combien de grandes tables faut-il préparer au minimum ?',
        (full + 1) + ' autocollants', [full + ' autocollants', (full + 2) + ' autocollants', r + ' autocollants'],
        people + ' ÷ ' + cap + ' = ' + full + ' (autocollants) … ' + r + ' (personnes) ; les ' + r + ' personne(s) restant(s) nécessite(nt) 1 table de plus (arrondi au supérieur), soit au total ' + (full + 1) + ' autocollants.',
        { mode: 'fill', trap: 'Logique du reste : arrondi au supérieur (minimum nécessaire)' });
    },
    function () { // T16 [陷阱] 餘數邏輯：去尾法（「最多可做」多少個蝴蝶結／買幾件）
      var need = H.ri(5, 9), q = H.ri(16, 32), r = H.ri(2, need - 1), tot = need * q + r;
      return H.mkQ(2, 'Il faut ' + need + ' cm de ruban permettent de faire 1 nœud. Avec un ruban de ' + tot + ' cm, combien de nœuds complets peut-on faire au maximum ?',
        q + ' pommes', [(q + 1) + ' pommes', r + ' pommes', (q - 1) + ' pommes'],
        tot + ' ÷ ' + need + ' = ' + q + ' (nœuds)… ' + r + ' (cm) ; il reste ' + r + ' cm, insuffisant pour 1 nœud (troncature), donc au maximum ' + q + ' pommes.',
        { mode: 'fill', trap: 'Logique du reste : troncature (maximum possible)' });
    },
    function () { // T17 [陷阱] 使「□45 ÷ 6」商為三位數的最小填法
      var d = H.pick([5, 6, 7, 8]);
      return H.mkQ(2, 'Pour que le quotient de « □45 ÷ ' + d + ' » soit un [nombre à 3 chiffres], quel est le plus petit chiffre à mettre dans la case □ ?',
        String(d), [String(d - 1), String(d + 1), '1'],
        'Pour un quotient à 3 chiffres, les centaines doivent être supérieures ou égales au diviseur ' + d + ', donc le minimum est ' + d + '。',
        { mode: 'fill', trap: 'Quand les centaines égalent le diviseur, le quotient commence déjà par 1' });
    },
    function () { // T18 [陷阱] 逆向倍數（甲是乙的 N 倍，求乙）
      var k = H.ri(4, 8), b = H.ri(28, 65), a = k * b;
      return H.mkQ(2, 'Une ferme élève ' + a + ' poules, soit ' + k + ' fois plus que de canards. Combien de canards y a-t-il à la ferme ?',
        b + ' œufs', [(a * k) + ' œufs', (a - k) + ' œufs', (b + k) + ' œufs'],
        'Il y a plus de poules que de canards, donc on divise pour trouver les canards : ' + a + ' ÷ ' + k + ' = ' + b + ' canards (ne pas multiplier dès qu\'on voit « fois » !).',
        { mode: 'fill', trap: 'Erreur : multiplier dans un problème inverse avec « fois »' });
    },
    function () { // T19 [高階] 裝箱後餘下還欠幾個（列式應用題）
      var box = 6, full = H.ri(21, 35), r = H.ri(1, 5), tot = box * full + r, need = box - r;
      return H.mkQ(3, '(Problème avec calcul) Une boulangerie a cuit ' + tot + ' tartelettes aux œufs et les met en boîtes de ' + box + ' . (1) Combien de boîtes pleines peut-on remplir au maximum ? (2) Pour remplir une boîte de plus avec le reste, combien de tartelettes faut-il cuire en plus ? (Réponds à la question (2))',
        need + ' pommes', [r + ' pommes', (full + 1) + ' pommes', (box + r) + ' pommes'],
        tot + ' ÷ ' + box + ' = ' + full + ' (boîtes)… ' + r + ' (tartelettes) ; il en reste ' + r + ' , il en manque encore ' + box + ' − ' + r + ' = ' + need + ' pour remplir une boîte supplémentaire.',
        { mode: 'word', trap: 'Complément du reste (diviseur moins reste)' });
    },
    function () { // T20 [高階] 比較誰打字／跑步較快（不同總時間比較每分鐘速度）
      var p = H.pickTwo(H.NAMES);
      var r1 = H.ri(48, 62), t1 = 4, w1 = r1 * t1;
      var r2 = r1 + 6, t2 = 5, w2 = r2 * t2;
      return H.mkQ(3, '(Problème avec calcul) ' + p[0] + ' en ' + t1 + ' minutes a tapé ' + w1 + ' mots, ' + p[1] + ' en ' + t2 + ' minutes a tapé ' + w2 + ' mots. Qui tape le plus vite ? Combien de mots en plus par minute en moyenne ?',
        p[1] + ' tape plus vite, avec 6 mots de plus par minute', [p[0] + ' tape plus vite, avec 6 mots de plus par minute', p[1] + ' tape plus vite, avec ' + (w2 - w1) + ' mots de plus par minute', 'Les deux vont à la même vitesse'],
        p[0] + ' tape ' + w1 + ' ÷ ' + t1 + ' = ' + r1 + ' mots/min ; ' + p[1] + ' tape ' + w2 + ' ÷ ' + t2 + ' = ' + r2 + ' mots/min ; ' + p[1] + ' tape en plus par minute : ' + r2 + ' − ' + r1 + ' = 6 mots.',
        { mode: 'word', trap: 'Comparer l\'efficacité nécessite de diviser par le temps pour trouver la quantité par minute' });
    }
  ];

  // =========================================================================
  // 05. MATH-P3-05-MIXEDOPS：四則混合計算（一）（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-05-MIXEDOPS'] = [
    function () { // T01 先乘後加
      var a = H.ri(15, 45), b = H.ri(4, 9), c = H.ri(3, 8), ans = a + b * c;
      return H.mkQ(1, 'Calcule : ' + a + ' + ' + b + ' × ' + c + ' =',
        String(ans), [String((a + b) * c), String(ans + 10), String(a + b + c)],
        'Multiplier d\'abord, puis additionner : ' + a + ' + ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 先乘後減
      var b = H.ri(4, 9), c = H.ri(4, 8), a = b * c + H.ri(15, 45), ans = a - b * c;
      return H.mkQ(1, 'Calcule : ' + a + ' − ' + b + ' × ' + c + ' =',
        String(ans), [String((a - b) * c), String(ans + 10), String(ans - 5)],
        'Calculer d\'abord la multiplication ' + b + ' × ' + c + ' = ' + (b * c) + ', puis calcule ' + a + ' − ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 先除後加
      var d = H.ri(3, 8), q = H.ri(6, 15), b = d * q, a = H.ri(12, 48), ans = a + q;
      return H.mkQ(1, 'Calcule : ' + a + ' + ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(Math.round((a + b) / d) || ans + 5), String(ans + 10), String(a - q > 0 ? a - q : ans + 2)],
        'Diviser d\'abord, puis additionner : ' + a + ' + ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 先除後減
      var d = H.ri(3, 8), q = H.ri(5, 14), b = d * q, a = q + H.ri(18, 52), ans = a - q;
      return H.mkQ(1, 'Calcule : ' + a + ' − ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(a + q), String(ans + 10), String(Math.max(1, ans - 5))],
        'Diviser d\'abord, puis soustraire : ' + a + ' − ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 圓括號優先（先加後乘）
      var a = H.ri(6, 15), b = H.ri(5, 14), c = H.ri(3, 7), ans = (a + b) * c;
      return H.mkQ(1, 'Calcule : (' + a + ' + ' + b + ') × ' + c + ' =',
        String(ans), [String(a + b * c), String(a * c + b), String(ans + c)],
        'Calculer d\'abord entre parenthèses : ' + (a + b) + ' × ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 圓括號優先（先減後乘）
      var b = H.ri(8, 16), a = b + H.ri(7, 18), c = H.ri(3, 8), ans = (a - b) * c;
      return H.mkQ(1, 'Calcule : (' + a + ' − ' + b + ') × ' + c + ' =',
        String(ans), [String(a - b * c > 0 ? a - b * c : ans + 10), String((a + b) * c), String(ans + c)],
        'Calculer d\'abord entre parenthèses : ' + (a - b) + ' × ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 圓括號優先（先加後除）
      var d = H.ri(4, 8), q = H.ri(6, 14), a = H.ri(12, 26), b = d * q - a;
      return H.mkQ(1, 'Calcule : (' + a + ' + ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(q - 1), String(a + b)],
        'Calculer d\'abord entre parenthèses : ' + (a + b) + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T08 圓括號優先（先減後除）
      var d = H.ri(3, 8), q = H.ri(7, 15), b = H.ri(14, 28), a = d * q + b;
      return H.mkQ(1, 'Calcule : (' + a + ' − ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(q - 2), String(d * q)],
        'Calculer d\'abord entre parenthèses : ' + (a - b) + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T09 乘加在左（a × b ＋ c）
      var a = H.ri(6, 12), b = H.ri(4, 8), c = H.ri(15, 38), ans = a * b + c;
      return H.mkQ(1, 'Calcule : ' + a + ' × ' + b + ' + ' + c + ' =',
        String(ans), [String(a * (b + c)), String(ans - 10), String(ans + 10)],
        'Multiplier d\'abord, puis additionner : ' + (a * b) + ' + ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 兩組乘法相加
      var a = H.ri(4, 9), b = H.ri(3, 8), c = H.ri(5, 9), d = H.ri(2, 7), ans = a * b + c * d;
      return H.mkQ(1, 'Calcule : ' + a + ' × ' + b + ' + ' + c + ' × ' + d + ' =',
        String(ans), [String((a * b + c) * d), String(ans + 10), String(Math.abs(a * b - c * d))],
        'Calculer d\'abord les deux multiplications : ' + (a * b) + ' + ' + (c * d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 運算次序概念題
      return H.mkQ(1, 'Dans l\'expression « 80 - (12 + 8) × 3 », quelle partie faut-il calculer en premier ?',
        '12 + 8', ['80 − 12', '8 × 3', '80 − 3'],
        'Règle des priorités : « parenthèses d\'abord, puis × et ÷, enfin + et - ». On commence donc par 12 + 8 entre parenthèses.', { mode: 'mc' });
    },
    function () { // T12 購物連買帶減簡單列式
      var p = H.ri(12, 24), q = H.ri(3, 5), paid = 150, ans = paid - p * q;
      return H.mkQ(1, H.pick(H.NAMES) + ' a 150 € et achète ' + q + ' boîtes de biscuits à ' + p + ' € la boîte. Combien d\'argent reste-t-il ?',
        ans + ' €', [(p * q) + ' €', ((paid - p) * q) + ' €', (ans + p) + ' €'],
        '150 − ' + p + ' × ' + q + ' = 150 − ' + (p * q) + ' = ' + ans + ' €.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 括號內先乘除後加減（如 100 － (12 ＋ 6 × 5)）
      var a = H.ri(10, 20), b = H.ri(4, 7), c = H.ri(3, 6), tot = 100;
      var inner = a + b * c, ans = tot - inner;
      return H.mkQ(2, 'Calcule : ' + tot + ' − (' + a + ' + ' + b + ' × ' + c + ') = (Attention : dans les parenthèses aussi, on multiplie avant d\'additionner !)',
        String(ans), [String(tot - (a + b) * c > 0 ? tot - (a + b) * c : ans + 20), String(tot - a + b * c), String(inner)],
        'Dans les parenthèses, multiplier avant d\'additionner : ' + a + ' + ' + (b * c) + ' = ' + inner + '; puis calculer ' + tot + ' − ' + inner + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Oubli de la priorité de × et ÷ sur + et - dans les parenthèses' });
    },
    function () { // T14 [陷阱] 同級乘除由左至右（如 36 ÷ 6 × 2 ＝ 12，非 3！）
      var k = H.ri(4, 9), b = H.pick([4, 6]), a = k * b, c = H.pick([2, 3]);
      var ans = k * c;
      return H.mkQ(2, 'Calcule : ' + a + ' ÷ ' + b + ' × ' + c + ' = (Attention : × et ÷ ont la même priorité, on calcule de gauche à droite !)',
        String(ans), [String(Math.max(1, Math.round(a / (b * c)))), String(ans + 2), String(k + c)],
        a + ' ÷ ' + b + ' = ' + k + ', puis multiplié par ' + c + ' pour obtenir ' + ans + ' (ne pas multiplier d\'abord ' + b + ' × ' + c + '!)。',
        { mode: 'fill', trap: 'Calcul erroné de la multiplication à droite avant la division de même priorité' });
    },
    function () { // T15 [陷阱] 把兩道分步算式合併為一道綜合橫式（何時要加括號！）
      var a = H.ri(24, 42), b = H.ri(12, 18), c = 6;
      return H.mkQ(2, 'En combinant « ① ' + a + ' + ' + b + ' = ' + (a + b) + ' » et « ② ' + (a + b) + ' ÷ ' + c + ' » en une seule expression, laquelle est correcte ?',
        '(' + a + ' + ' + b + ') ÷ ' + c,
        [a + ' + ' + b + ' ÷ ' + c, a + ' ÷ ' + c + ' + ' + b, '(' + a + ' − ' + b + ') ÷ ' + c],
        'Pour additionner avant de diviser, il faut mettre l\'addition entre parenthèses : (' + a + ' + ' + b + ') ÷ ' + c + '!',
        { mode: 'mc', trap: 'Oubli des parenthèses en combinant les opérations' });
    },
    function () { // T16 [陷阱] 添上圓括號使等式成立
      // 4 + 5 × 6 = 54 -> (4 + 5) × 6
      var a = H.ri(3, 7), b = H.ri(4, 8), c = H.ri(5, 9), target = (a + b) * c;
      return H.mkQ(2, 'Compare « ' + a + ' + ' + b + ' × ' + c + ' » et « (' + a + ' + ' + b + ') × ' + c + ' », quelle est la différence entre les deux résultats ?',
        String(target - (a + b * c)), [String(target), '0', String(a * c)],
        'Sans parenthèses = ' + (a + b * c) + '; avec parenthèses = ' + target + '; différence : ' + (target - (a + b * c)) + ' (on voit qu\'il ne faut jamais oublier les parenthèses !).',
        { mode: 'fill', trap: 'Différence de résultat avec ou sans parenthèses' });
    },
    function () { // T17 [陷阱] 哪道算式刪去括號後結果「不變」？
      return H.mkQ(2, 'Dans laquelle de ces expressions la suppression des parenthèses ne change-t-elle PAS le résultat ?',
        '(8 × 6) + 25', ['(8 + 6) × 25', '60 − (20 + 15)', '72 ÷ (4 + 5)'],
        'Dans « 8 × 6 + 25 », la multiplication passe déjà avant l\'addition, donc les parenthèses de (8 × 6) sont inutiles ! Dans les trois autres, les enlever change l\'ordre des opérations.',
        { mode: 'mc', trap: 'Distinguer les parenthèses nécessaires des parenthèses inutiles' });
    },
    function () { // T18 [陷阱] 一件賣貴了還是便宜了（比價混合算式）
      var pSingle = H.ri(14, 22), packN = 4, packP = pSingle * packN - 12;
      var savePerOne = pSingle - packP / packN;
      return H.mkQ(2, 'Un paquet de mouchoirs à l\'unité coûte ' + pSingle + ' €, et un lot promo de 4 paquets coûte ' + packP + ' €. Combien économise-t-on en moyenne par paquet avec le lot promo ?',
        savePerOne + ' €', ['12 €', (packP / packN) + ' €', (savePerOne + 2) + ' €'],
        'Calcul en ligne : ' + pSingle + ' − ' + packP + ' ÷ ' + packN + ' = ' + pSingle + ' − ' + (packP / packN) + ' = ' + savePerOne + ' € (ne pas répondre l\'économie totale de 12 € !).',
        { mode: 'fill', trap: 'Question sur l\'économie par article et non sur l\'économie totale' });
    },
    function () { // T19 [高階] 必須用括號列式的分糖應用題（列式應用題）
      var name = H.pick(H.NAMES), a = H.ri(26, 44), b = H.ri(16, 28), kids = 6;
      var rem = (a + b) % kids;
      b += (kids - rem) % kids;
      var each = (a + b) / kids;
      return H.mkQ(3, '(Problème avec calcul, parenthèses obligatoires) ' + name + ' a ' + a + ' bonbons à la fraise et ' + b + ' bonbons au citron. Elle mélange le tout et le partage équitablement entre ' + kids + ' camarades. Combien de bonbons reçoit chacun ?',
        each + ' points', [Math.round(a + b / kids) + ' points', (a + b) + ' points', (each + 2) + ' points'],
        'Expression : (' + a + ' + ' + b + ') ÷ ' + kids + ' = ' + (a + b) + ' ÷ ' + kids + ' = ' + each + ' points.',
        { mode: 'word', trap: 'Parenthèses obligatoires dans l\'expression (0 point si l\'expression est fausse)' });
    },
    function () { // T20 [高階] 兩款門票合購與找回（列式應用題）
      var pAdult = H.pick([45, 55, 65]), pKid = H.pick([22, 28, 32]);
      var tot = pAdult * 2 + pKid * 3, paid = 300, change = paid - tot;
      return H.mkQ(3, '(Problème avec calcul) Au musée, le billet adulte coûte ' + pAdult + ' € et le billet enfant coûte ' + pKid + ' €. M. et Mme Martin entrent avec leurs 3 enfants et paient avec 300 €. Combien doit-on leur rendre ?',
        change + ' €', [tot + ' €', (paid - pAdult - pKid * 3) + ' €', (change + pAdult) + ' €'],
        'Il y a 2 adultes (M. et Mme Martin !) : 300 - (' + pAdult + ' × 2 + ' + pKid + ' × 3) = 300 − (' + (pAdult * 2) + ' + ' + (pKid * 3) + ') = 300 − ' + tot + ' = ' + change + ' €.',
        { mode: 'word', trap: 'Nombre caché de personnes (Monsieur et Madame = 2 adultes)' });
    }
  ];

  // =========================================================================
  // 06. MATH-P3-06-FRAC1：分數（一）：整體的部分與比較（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-06-FRAC1'] = [
    function () { // T01 看等分圓餅寫分數（附 SVG）
      var d = H.pick([5, 6, 7, 8]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      return H.mkQ(1, 'Le disque ci-contre est partagé en parts égales. Quelle fraction du disque est coloriée ?',
        n + '/' + d, [(d - n) + '/' + d, d + '/' + n, n + '/' + (d - n)],
        'Le disque est partagé en ' + d + ' parts égales (dénominateur), ' + n + ' parts sont coloriées (numérateur), soit ' + n + '/' + d + '。',
        { mode: 'fill', svg: H.SVG3.fracPie(d, n) });
    },
    function () { // T02 分數讀法（先讀分母「幾分之」，再讀分子）
      var pack = H.pick([['3/7', 'trois septièmes', 'sept tiers', 'trois sur sept', 'trois parts de sept'], ['5/8', 'cinq huitièmes', 'huit cinquièmes', 'cinq sur huit', 'cinq parts de huit'], ['4/9', 'quatre neuvièmes', 'neuf quarts', 'quatre neuf', 'neuf quatre']]);
      return H.mkQ(1, 'Comment lit-on correctement la fraction « ' + pack[0] + ' » ?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Pour lire une fraction, on lit d\'abord le numérateur, puis le dénominateur : ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 指出分子和分母
      var d = H.ri(6, 11), n = H.ri(2, d - 1);
      return H.mkQ(1, 'Dans la fraction « ' + n + '/' + d + ' », quels sont le numérateur et le dénominateur ?',
        'Le numérateur est ' + n + ' et le dénominateur est ' + d,
        ['Le numérateur est ' + d + ' et le dénominateur est ' + n, 'Le numérateur est ' + (d - n) + ' et le dénominateur est ' + d, 'Le numérateur est 1 et le dénominateur est ' + d],
        'Au-dessus de la barre de fraction se trouve le numérateur (' + n + '), et en dessous le dénominateur (' + d + ')。', { mode: 'mc' });
    },
    function () { // T04 同分母分數比較（分子越大越大）
      var d = H.ri(7, 12), a = H.ri(2, 4), b = H.ri(a + 2, d - 1);
      return H.mkQ(1, 'Compare « ' + a + '/' + d + ' » et « ' + b + '/' + d + ' » : quelle fraction est la plus grande ?',
        b + '/' + d, [a + '/' + d, 'Les deux sont égaux', 'Impossible de comparer'],
        'Lorsque les dénominateurs sont égaux, plus le numérateur est grand, plus la fraction est grande : ' + b + ' ＞ ' + a + ', donc ' + b + '/' + d + ' est plus grand.', { mode: 'mc' });
    },
    function () { // T05 同分子分數比較（分母越小反而越大！）
      var n = H.pick([1, 2, 3]), d1 = H.ri(4, 6), d2 = d1 + H.ri(2, 4);
      return H.mkQ(1, 'Compare « ' + n + '/' + d1 + ' » et « ' + n + '/' + d2 + ' » : quelle fraction est la plus grande ?',
        n + '/' + d1, [n + '/' + d2, 'Les deux sont égaux', 'Impossible de comparer'],
        'Pour un même gâteau, moins on coupe de parts, plus chaque part est grande ! À numérateur égal, plus le dénominateur est petit, plus la fraction est grande, donc ' + n + '/' + d1 + ' ＞ ' + n + '/' + d2 + '。', { mode: 'mc' });
    },
    function () { // T06 一個集合的幾分之幾（實物個數，如 12 粒糖的 1/3）
      var d = H.pick([3, 4, 5, 6]), each = H.ri(3, 6), tot = d * each;
      return H.mkQ(1, 'Une boîte de chocolats contient ' + tot + ' chocolats. Combien représente « 1/' + d + ' » de la boîte ?',
        each + ' points', [d + ' points', (tot - d) + ' points', (each * 2) + ' points'],
        'Décompose ' + tot + ' chocolats partagés équitablement en ' + d + ' parts égales font ' + tot + ' ÷ ' + d + ' = ' + each + ' points.', { mode: 'fill' });
    },
    function () { // T07 一組物件的 n/d（如 15 個蘋果的 2/5）
      var d = H.pick([4, 5, 6]), each = H.ri(3, 5), n = H.ri(2, d - 1), tot = d * each, ans = each * n;
      return H.mkQ(1, 'Il y a ' + tot + ' oranges dans un panier. Combien font « ' + n + '/' + d + ' » de ces oranges ?',
        ans + ' pommes', [each + ' pommes', (tot - ans) + ' pommes', (n * d) + ' pommes'],
        'D\'abord 1 part : ' + tot + ' ÷ ' + d + ' = ' + each + ' ; puis ' + n + ' parts : ' + each + ' × ' + n + ' = ' + ans + ' pommes.', { mode: 'fill' });
    },
    function () { // T08 單位分數個數（如 5/8 有 5 個 1/8）
      var d = H.ri(5, 11), n = H.ri(3, d - 1);
      return H.mkQ(1, '"' + n + '/' + d + ' » contient combien de fois « 1/' + d + '"?',
        n + ' pommes', [d + ' pommes', (d - n) + ' pommes', '1 pièce'],
        'Le numérateur est ' + n + ', ce qui signifie qu\'elle est formée de ' + n + ' fois 1/' + d + ' .', { mode: 'fill' });
    },
    function () { // T09 等於 1 的分數（分子等於分母）
      var d = H.ri(4, 12);
      return H.mkQ(1, 'Parmi les fractions suivantes, laquelle est exactement égale à « 1 » ?',
        d + '/' + d, ['1/' + d, (d - 1) + '/' + d, '1/2'],
        'On partage le tout en ' + d + ' parts égales et on prend toutes les ' + d + ' parts, soit ' + d + '/' + d + ' = 1。', { mode: 'mc' });
    },
    function () { // T10 同分母三個分數排序（小至大，全對才給分）
      var d = H.pick([9, 11]);
      return H.mkQ(1, 'Range « 5/' + d + ', 2/' + d + ', 8/' + d + ' » du plus petit au plus grand (tout doit être juste) :',
        '2/' + d + ' ＜ 5/' + d + ' ＜ 8/' + d,
        ['8/' + d + ' ＜ 5/' + d + ' ＜ 2/' + d, '2/' + d + ' ＜ 8/' + d + ' ＜ 5/' + d, '5/' + d + ' ＜ 2/' + d + ' ＜ 8/' + d],
        'Même dénominateur, on compare les numérateurs : 2 < 5 < 8.', { mode: 'mc' });
    },
    function () { // T11 一星期的幾天用分數表示
      var days = H.pick([2, 3, 4, 5]);
      return H.mkQ(1, 'Une semaine compte 7 jours. Quelle fraction d\'une semaine représentent ' + days + ' jours ?',
        days + '/7', ['7/' + days, (7 - days) + '/7', days + '/5'],
        'Le tout est de 7 jours ; prendre ' + days + ' jours, soit (sur 7) ' + days + '(' + days + '/7)。', { mode: 'fill' });
    },
    function () { // T12 一打蘋果中的幾粒
      var k = H.pick([5, 7, 11]);
      return H.mkQ(1, 'Dans une douzaine (12) d\'œufs, il y a ' + k + ' œufs bruns. Quelle fraction de la douzaine représentent les œufs bruns ?',
        k + '/12', ['12/' + k, (12 - k) + '/12', k + '/10'],
        'Une douzaine fait 12 œufs, ils représentent donc ' + k + '/12。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 沒「平均分」不能直接寫成分數！
      return H.mkQ(2, 'Léo casse au hasard un grand biscuit en deux morceaux, un grand et un petit, puis mange le plus petit. Peut-il dire qu\'il a mangé exactement « 1/2 » du biscuit ?',
        'Non, car le biscuit n\'a pas été partagé équitablement en 2 parts égales',
        ['Oui, car 1 morceau pris sur 2 morceaux fait 1/2', 'Oui, du moment qu\'il y a 2 morceaux', 'Non, il en a mangé 2/1'],
        'Une fraction suppose un partage équitable (toutes les parts doivent être de même taille) ! Deux morceaux inégaux ne peuvent pas s\'écrire 1/2.',
        { mode: 'mc', trap: 'Oubli du partage en parts égales' });
    },
    function () { // T14 [陷阱] 同分子分數由【大至小】排列（反直覺！全對才給分）
      var n = H.pick([1, 2, 3]);
      return H.mkQ(2, 'Écris « ' + n + '/9, ' + n + '/5, ' + n + '/7, ' + n + '/4 » du plus grand au plus petit (tout doit être juste) :',
        n + '/4 ＞ ' + n + '/5 ＞ ' + n + '/7 ＞ ' + n + '/9',
        [n + '/9 ＞ ' + n + '/7 ＞ ' + n + '/5 ＞ ' + n + '/4',
         n + '/4 ＞ ' + n + '/7 ＞ ' + n + '/5 ＞ ' + n + '/9',
         n + '/5 ＞ ' + n + '/4 ＞ ' + n + '/7 ＞ ' + n + '/9'],
        'À numérateur égal, plus le dénominateur est petit, plus la fraction est grande : 4 < 5 < 7 < 9, donc ' + n + '/4 ＞ ' + n + '/5 ＞ ' + n + '/7 ＞ ' + n + '/9!',
        { mode: 'mc', trap: 'Croire qu\'à numérateur égal, un plus grand dénominateur donne une plus grande fraction' });
    },
    function () { // T15 [陷阱] 看圖問「沒有塗色（空白）」佔幾分之幾！（附 SVG）
      var d = H.pick([5, 7, 8]), shaded = H.ri(1, 3);
      var blank = d - shaded;
      while (H.gcd(blank, d) !== 1) { shaded = 1; blank = d - 1; }
      return H.mkQ(2, 'Observe la figure : quelle fraction de la figure entière représente la partie NON COLORIÉE (blanche) ? (Attention à la question !)',
        blank + '/' + d, [shaded + '/' + d, shaded + '/' + blank, d + '/' + blank],
        'La figure est partagée en ' + d + ' parts égales, dont ' + blank + ' blanches, soit ' + blank + '/' + d + ' (ne pas répondre la partie coloriée ' + shaded + '/' + d + '!)。',
        { mode: 'fill', svg: H.SVG3.fracPie(d, shaded), trap: 'Question sur la partie non coloriée' });
    },
    function () { // T16 [陷阱] 兩個不同大小的整體，各自的 1/2 不一定相等！
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' a bu 1/2 d\'une bouteille de 500 mL de jus, et ' + p[1] + ' a bu 1/2 d\'une bouteille de 1 L de jus. Qui a bu le plus de jus ?',
        p[1] + ' en a bu le plus', ['Les deux en ont bu la même quantité', p[0] + ' en a bu le plus', 'Impossible de comparer'],
        'Les touts n\'ont pas la même taille, donc leurs 1/2 sont différents ! ' + p[0] + ' a bu 250 mL, et ' + p[1] + ' a bu 500 mL, donc ' + p[1] + ' en a bu le plus !',
        { mode: 'mc', trap: 'Comparer 1/2 de deux touts différents comme s\'ils étaient égaux' });
    },
    function () { // T17 [陷阱] 誰吃得多 vs 誰剩下的多（反問剩下！）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, 'Chacun a un gâteau de même taille : ' + p[0] + ' en a mangé 1/4, et ' + p[1] + ' en a mangé 1/6. À qui RESTE-t-il le plus de gâteau ?',
        p[1] + ' a le plus de gâteau restant', [p[0] + ' a le plus de gâteau restant', 'Il leur en reste autant à tous les deux', 'Impossible de comparer'],
        p[0] + ' a mangé 1/4 > ' + p[1] + ' a mangé 1/6 ; moins on en mange, plus il en reste, donc ' + p[1] + ' en a le plus qui reste !',
        { mode: 'mc', trap: 'Moins on mange, plus il reste' });
    },
    function () { // T18 [陷阱] 填括號使分數比較成立（同分子找合適分母）
      return H.mkQ(2, 'Si « 1/6 < 1/□ < 1/3 », quels sont les deux nombres entiers qui conviennent dans □ ? (Tout doit être juste)',
        '4 et 5', ['2 et 3', '7 et 8', '3 et 6'],
        'Quand les numérateurs valent 1, le dénominateur doit être compris entre 3 et 6 (plus il est grand, plus la fraction est petite) : seuls 4 et 5 conviennent.',
        { mode: 'mc', trap: 'Inversion du sens de l\'inégalité sur les dénominateurs à numérateur égal' });
    },
    function () { // T19 [高階] 實物分配後問「還餘下多少個」（列式應用題）
      var tot = H.pick([24, 30, 36]), d = 6, eatenN = H.pick([2, 3]);
      var eaten = (tot / d) * eatenN, left = tot - eaten;
      return H.mkQ(3, '(Problème à poser) Une caisse contient ' + tot + ' poires. Maman en donne ' + eatenN + '/' + d + ' aux voisins. Combien de poires RESTE-t-il dans la caisse ?',
        left + ' pommes', [eaten + ' pommes', (tot / d) + ' pommes', (left - eatenN) + ' pommes'],
        'Données = ' + tot + ' ÷ ' + d + ' × ' + eatenN + ' = ' + eaten + ' poires ; restantes = ' + tot + ' − ' + eaten + ' = ' + left + ' poires (ne donne pas le nombre de poires données : ' + eaten + ' !).',
        { mode: 'word', trap: 'Trouver le reste plutôt que la quantité enlevée' });
    },
    function () { // T20 [高階] 一盒糖分別取 1/3 和 1/4（不同分母實物比較）
      var tot = 24, a = tot / 3, b = tot / 4, rem = tot - a - b;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(3, '(Problème à poser) Une boîte contient 24 bonbons. ' + p[0] + ' en prend 1/3 et ' + p[1] + ' en prend 1/4. Combien de bonbons reste-t-il à la fin dans la boîte ?',
        rem + ' points', [(a + b) + ' points', a + ' points', (rem + 2) + ' points'],
        p[0] + ' prend 24 ÷ 3 = 8 bonbons, ' + p[1] + ' prend 24 ÷ 4 = 6 bonbons ; il reste 24 - 8 - 6 = ' + rem + ' points.',
        { mode: 'word', trap: 'Soustraction de deux fractions d\'un tout de dénominateurs différents' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['fr'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 07. MATH-P3-07-FRAC2：同分母分數加減及與 1 的互化（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-07-FRAC2'] = [
    function () { // T01 同分母真分數加法（和 < 1）
      var d = H.pick([7, 9, 11]), a = H.ri(1, 3), b = H.ri(2, d - a - 1);
      return H.mkQ(1, 'Calcule : ' + a + '/' + d + ' + ' + b + '/' + d + ' =',
        (a + b) + '/' + d, [(a + b) + '/' + (2 * d), Math.abs(b - a) + '/' + d, (a + b + 1) + '/' + d],
        'Pour additionner des fractions de même dénominateur, on garde le dénominateur et on additionne les numérateurs : ' + a + ' + ' + b + ' = ' + (a + b) + ', ce qui donne ' + (a + b) + '/' + d + ' (ne jamais additionner les dénominateurs !).', { mode: 'fill' });
    },
    function () { // T02 同分母減法
      var d = H.pick([7, 9, 11]), a = H.ri(5, d - 1), b = H.ri(1, a - 2);
      return H.mkQ(1, 'Calcule : ' + a + '/' + d + ' − ' + b + '/' + d + ' =',
        (a - b) + '/' + d, [(a - b) + '/0', (a + b) + '/' + d, (a - b + 1) + '/' + d],
        'On garde le dénominateur et on soustrait les numérateurs : (' + a + ' − ' + b + ')/' + d + ' = ' + (a - b) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T03 相加剛好等於 1
      var d = H.ri(5, 11), a = H.ri(2, d - 2), b = d - a;
      return H.mkQ(1, 'Calcule : ' + a + '/' + d + ' + ' + b + '/' + d + ' = (simplifier en entier)',
        '1', [d + '/' + (2 * d), '0', '2'],
        a + '/' + d + ' + ' + b + '/' + d + ' = ' + d + '/' + d + ' = 1。', { mode: 'fill' });
    },
    function () { // T04 1 減去真分數
      var d = H.ri(5, 11), a = H.ri(2, d - 1);
      return H.mkQ(1, 'Calcule : 1 - ' + a + '/' + d + ' =',
        (d - a) + '/' + d, [a + '/' + d, (d - a) + '/' + (d - 1), '1/' + d],
        'On écrit d\'abord 1 sous la forme ' + d + '/' + d + '：' + d + '/' + d + ' − ' + a + '/' + d + ' = ' + (d - a) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T05 補滿 1 填空（a/d ＋ □ ＝ 1）
      var d = H.ri(6, 12), a = H.ri(2, d - 2), need = d - a;
      return H.mkQ(1, 'Complète : ' + a + '/' + d + ' + □/' + d + ' = 1. Quel nombre doit-on mettre dans □ ?',
        String(need), [String(a), String(d), String(need + 1)],
        '1 = ' + d + '/' + d + ', donc □ = ' + d + ' − ' + a + ' = ' + need + '。', { mode: 'fill' });
    },
    function () { // T06 同分母三個分數連加（和 < 1）
      var d = H.pick([9, 11]), a = 1, b = 2, c = 4;
      return H.mkQ(1, 'Calcule : ' + a + '/' + d + ' + ' + b + '/' + d + ' + ' + c + '/' + d + ' =',
        (a + b + c) + '/' + d, [(a + b + c) + '/' + (3 * d), (a + b) + '/' + d, (a + b + c + 1) + '/' + d],
        'On garde le dénominateur et on additionne les numérateurs : 1 + 2 + 4 = 7, soit ' + (a + b + c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T07 同分母三個分數連減
      var d = H.pick([9, 11]), a = d - 1, b = 2, c = 3;
      return H.mkQ(1, 'Calcule : ' + a + '/' + d + ' − ' + b + '/' + d + ' − ' + c + '/' + d + ' =',
        (a - b - c) + '/' + d, [(a - b + c) + '/' + d, (b + c) + '/' + d, (a - b - c + 1) + '/' + d],
        '(' + a + ' − ' + b + ' − ' + c + ')/' + d + ' = ' + (a - b - c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T08 1 連減兩個真分數
      var d = H.pick([7, 9, 11]), a = 2, b = 3;
      return H.mkQ(1, 'Calcule : 1 - ' + a + '/' + d + ' − ' + b + '/' + d + ' =',
        (d - a - b) + '/' + d, [(a + b) + '/' + d, (d - a + b) + '/' + d, (d - a) + '/' + d],
        'On écrit 1 sous la forme ' + d + '/' + d + '：(' + d + ' − ' + a + ' − ' + b + ')/' + d + ' = ' + (d - a - b) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T09 同分母加減混合（無括號）
      var d = H.pick([7, 9, 11]), a = H.ri(4, 6), b = H.ri(1, 3), c = 2;
      return H.mkQ(1, 'Calcule : ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' =',
        (a - b + c) + '/' + d, [(a - b - c >= 0 ? a - b - c : 1) + '/' + d, (a + b + c) + '/' + d, (a - b + c) + '/' + (3 * d)],
        'On calcule les numérateurs de gauche à droite : ' + a + ' − ' + b + ' + ' + c + ' = ' + (a - b + c) + ', ce qui donne ' + (a - b + c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T10 吃薄餅合共（應用題）
      var p = H.pickTwo(H.NAMES), d = 9, a = H.ri(2, 3), b = H.ri(2, 4);
      return H.mkQ(1, 'Une pizza est partagée en ' + d + ' parts égales. ' + p[0] + ' en mange ' + a + '/' + d + ' de pizza, ' + p[1] + ' en mange ' + b + '/' + d + ' de pizza. Combien de pizza ont-ils mangé en tout ?',
        (a + b) + '/' + d + ' pommes', [(a + b) + '/' + (2 * d) + ' pommes', (d - a - b) + '/' + d + ' pommes', Math.abs(a - b) + '/' + d + ' pommes'],
        a + '/' + d + ' + ' + b + '/' + d + ' = ' + (a + b) + '/' + d + ' pommes.', { mode: 'fill' });
    },
    function () { // T11 繩子剪去後餘下
      var d = 11, a = 9, b = H.ri(3, 5);
      return H.mkQ(1, 'Une corde mesure ' + a + '/' + d + ' m. On en coupe ' + b + '/' + d + ' m, quelle longueur reste-t-il (en m) ?',
        (a - b) + '/' + d + ' m', [(a + b) + '/' + d + ' m', b + '/' + d + ' m', (d - a + b) + '/' + d + ' m'],
        a + '/' + d + ' − ' + b + '/' + d + ' = ' + (a - b) + '/' + d + ' m.', { mode: 'fill' });
    },
    function () { // T12 與 1 互化判斷（多個分數相加是否等於 1）
      var d = 8;
      return H.mkQ(1, 'Laquelle des opérations suivantes est exactement égale à « 1 » ?',
        '3/8 + 5/8', ['3/8 + 4/8', '1/4 + 2/4', '5/9 + 3/9'],
        '3/8 + 5/8 = 8/8 = 1 ; pour les trois autres, la somme des numérateurs n\'est pas égale au dénominateur.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 經典錯誤辨析：分母不可相加！（如 2/7 ＋ 3/7 ≠ 5/14！）
      var d = H.pick([7, 9, 11]), a = 2, b = 3;
      return H.mkQ(2, 'Gabriel calcule « ' + a + '/' + d + ' + ' + b + '/' + d + ' » et écrit la réponse « ' + (a + b) + '/' + (2 * d) + ' ». Quelle est son erreur et quelle est la bonne réponse ?',
        'On n\'additionne pas les dénominateurs ; la bonne réponse est ' + (a + b) + '/' + d,
        ['Il a juste, la bonne réponse est bien ' + (a + b) + '/' + (2 * d), 'On ne doit pas additionner les numérateurs ; la bonne réponse est ' + a + '/' + (2 * d), 'La bonne réponse est 1'],
        'Additionner des fractions de même dénominateur signifie garder le nombre total de parts (dénominateur) et additionner uniquement les parts prises (numérateurs), soit ' + (a + b) + '/' + d + '。',
        { mode: 'mc', trap: 'Additionner les dénominateurs lors d\'une addition ou soustraction' });
    },
    function () { // T14 [陷阱] 問「還餘下幾分之幾」（先加兩人吃的再用 1 減！）
      var p = H.pickTwo(H.NAMES), d = 9, a = H.ri(2, 3), b = H.ri(2, 4), rem = d - a - b;
      return H.mkQ(2, 'Pour un gâteau, ' + p[0] + ' en mange ' + a + '/' + d + ' de pizza, ' + p[1] + ' en mange ' + b + '/' + d + ' de gâteau. Quelle fraction du gâteau RESTE-t-il ?',
        rem + '/' + d, [(a + b) + '/' + d, (d - a) + '/' + d, (d - b) + '/' + d],
        'À eux deux, ils mangent ' + (a + b) + '/' + d + ', il reste donc 1 - ' + (a + b) + '/' + d + ' = ' + rem + '/' + d + ' (ne donne pas la quantité mangée en tout !).',
        { mode: 'fill', trap: 'Demander le reste après ce qui a été mangé' });
    },
    function () { // T15 [陷阱] 同分母相減等於 0
      var d = H.ri(5, 11), a = H.ri(2, d - 1);
      return H.mkQ(2, 'Calcule : ' + a + '/' + d + ' − ' + a + '/' + d + ' =',
        '0', ['1', '0/0', '1/' + d],
        'La différence de deux nombres identiques vaut toujours 0 (0/' + d + ' = 0)。', { mode: 'mc', trap: 'Écrire 1 ou 0/0 lors de la soustraction de deux fractions identiques' });
    },
    function () { // T16 [陷阱] 含括號的 1 減去分數和（1 － (a/d ＋ b/d)）
      var d = 11, a = H.ri(2, 4), b = H.ri(3, 5), rem = d - a - b;
      return H.mkQ(2, 'Calcule : 1 - (' + a + '/' + d + ' + ' + b + '/' + d + ') =',
        rem + '/' + d, [(d - a + b) + '/' + d, (a + b) + '/' + d, (rem + 1) + '/' + d],
        'Calcule d\'abord entre parenthèses ' + a + '/' + d + ' + ' + b + '/' + d + ' = ' + (a + b) + '/' + d + ', puis soustrais de 1 (' + d + '/' + d + ') pour obtenir ' + rem + '/' + d + '。',
        { mode: 'fill', trap: 'Oubli du changement de signe en supprimant les parenthèses précédées d\'un signe moins' });
    },
    function () { // T17 [陷阱] 減法未知數（a/d － □/d ＝ b/d）
      var d = 11, a = 9, b = H.ri(2, 5), x = a - b;
      return H.mkQ(2, 'Complète : ' + a + '/' + d + ' − □/' + d + ' = ' + b + '/' + d + '. Quel nombre faut-il écrire dans la case □ ?',
        String(x), [String(a + b), String(d - b), String(x + 1)],
        'On soustrait les numérateurs : ' + a + ' − □ = ' + b + ' → □ = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Trouver un terme manquant dans une soustraction de fractions' });
    },
    function () { // T18 [陷阱] 逆向比較分數（「甲比乙多 2/9，知甲求乙」）
      var d = 9, a = 7, diff = 2, b = a - diff;
      return H.mkQ(2, 'La bande de papier rouge mesure ' + a + '/' + d + ' m ; elle est plus « longue » que la bande jaune de ' + diff + '/' + d + ' m. Quelle est la longueur de la bande jaune (en m) ?',
        b + '/' + d + ' m', ['1 m', (a + diff) + '/' + d + ' m', (d - b) + '/' + d + ' m'],
        'La bande rouge est plus longue, donc la bande jaune est plus courte ; on soustrait : ' + a + '/' + d + ' − ' + diff + '/' + d + ' = ' + b + '/' + d + ' m.',
        { mode: 'fill', trap: 'Comparaison inversée : soustraire malgré le mot « plus long »' });
    },
    function () { // T19 [高階] 全班人數三部分（步行＋坐車＋其餘，列式應用題）
      var d = 11, w = 3, bus = 5, rem = d - w - bus;
      return H.mkQ(3, '(Problème avec calcul) Parmi tous les élèves de la classe, ceux qui viennent à pied représentent ' + w + '/' + d + ', ceux qui viennent en bus représentent ' + bus + '/' + d + ', et tous les autres viennent en métro. Quelle fraction de la classe vient en métro ? (Écris une expression avec des parenthèses)',
        rem + '/' + d, [(w + bus) + '/' + d, (bus - w) + '/' + d, (d - w) + '/' + d],
        'Expression : 1 - (' + w + '/' + d + ' + ' + bus + '/' + d + ') = 1 − ' + (w + bus) + '/' + d + ' = ' + rem + '/' + d + '。',
        { mode: 'word', trap: 'Considérer toute la classe comme 1 et soustraire avec des parenthèses' });
    },
    function () { // T20 [高階] 喝去再倒回（加減混合生活題）
      var d = 9, start = 7, drink = 4, add = 5;
      var ans = start - drink + add; // 8/9
      return H.mkQ(3, '(Problème avec calcul) Il y avait au départ ' + start + '/' + d + ' L d\'eau dans la gourde. Pendant le cours de sport, on en a bu ' + drink + '/' + d + ' L, puis à la récréation on a ajouté ' + add + '/' + d + ' L. Combien de litres d\'eau y a-t-il maintenant dans la gourde ? Combien de litres manque-t-il pour atteindre 1 L ?',
        'Il y a maintenant ' + ans + '/' + d + ' L, il manque ' + (d - ans) + '/' + d + ' L',
        ['Il y a maintenant ' + (start - drink) + '/' + d + ' L, il manque ' + (d - start + drink) + '/' + d + ' L',
         'Il y a maintenant 1 L, il manque 0 L',
         'Il y a maintenant ' + (ans - 1) + '/' + d + ' L, il manque ' + (d - ans + 1) + '/' + d + ' L'],
        'Quantité actuelle = ' + start + '/' + d + ' − ' + drink + '/' + d + ' + ' + add + '/' + d + ' = ' + ans + '/' + d + ' L ; pour atteindre 1 L, il manque 1 - ' + ans + '/' + d + ' = ' + (d - ans) + '/' + d + ' L.',
        { mode: 'word', trap: 'Addition et soustraction de fractions à deux questions et complément à 1' });
    }
  ];

  // =========================================================================
  // 08. MATH-P3-08-MMKM：毫米（mm）與公里（km）（20 種題型，附直尺 SVG！）
  // =========================================================================
  B.P3['MATH-P3-08-MMKM'] = [
    function () { // T01 0 cm 起讀直尺毫米長度（附 SVG）
      var mm = H.pick([24, 33, 38, 42, 47, 53]);
      return H.mkQ(1, 'Observe la règle sur l\'image : quelle est la longueur de cette gomme en millimètres (mm) ?',
        mm + ' mm', [H.fmt(mm / 10, 1) + ' mm', (mm + 10) + ' mm', (mm - 5) + ' mm'],
        'Alignée sur 0 cm jusqu\'à ' + Math.floor(mm / 10) + ' cm et ' + (mm % 10) + ' petites graduations, soit ' + mm + ' mm (' + mm + ' mm)。',
        { mode: 'fill', svg: H.SVG3.ruler(0, mm, 'gomme') });
    },
    function () { // T02 厘米化毫米（1 cm ＝ 10 mm）
      var cm = H.ri(4, 18);
      return H.mkQ(1, cm + ' centimètres (cm) font combien de millimètres (mm) ?',
        (cm * 10) + ' mm', [(cm * 100) + ' mm', (cm * 1000) + ' mm', cm + ' mm'],
        '1 cm = 10 mm, donc ' + cm + ' × 10 = ' + (cm * 10) + ' mm。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X cm Y mm 化毫米
      var cm = H.ri(3, 9), mm = H.ri(2, 8), tot = cm * 10 + mm;
      return H.mkQ(1, '"' + cm + ' cm ' + mm + ' mm » font combien de millimètres ?',
        tot + ' mm', [(cm * 100 + mm) + ' mm', (cm + mm) + ' mm', (tot + 10) + ' mm'],
        cm + ' cm = ' + (cm * 10) + ' mm, plus ' + mm + ' mm = ' + tot + ' mm.', { mode: 'fill' });
    },
    function () { // T04 毫米化複名數（cm 和 mm）
      var cm = H.ri(5, 14), mm = H.ri(1, 9), tot = cm * 10 + mm;
      return H.mkQ(1, tot + ' millimètres font combien de centimètres et de millimètres ?',
        cm + ' cm ' + mm + ' mm', [mm + ' cm ' + cm + ' mm', (cm + 1) + ' cm ' + mm + ' mm', '0 cm ' + tot + ' mm'],
        tot + ' ÷ 10 = ' + cm + ' cm et ' + mm + ' mm.', { mode: 'mc' });
    },
    function () { // T05 公里化米（1 km ＝ 1000 m）
      var km = H.ri(2, 9);
      return H.mkQ(1, km + ' kilomètres (km) font combien de mètres (m) ?',
        (km * 1000) + ' m', [(km * 100) + ' m', (km * 10) + ' m', (km * 10000) + ' m'],
        '1 km = 1 000 m, donc ' + km + ' km = ' + (km * 1000) + ' m.', { mode: 'fill' });
    },
    function () { // T06 複合單位：X km Y m 化米
      var km = H.ri(2, 7), m = H.pick([150, 240, 380, 650, 820]), tot = km * 1000 + m;
      return H.mkQ(1, '"' + km + ' km ' + m + ' m » font combien de mètres ?',
        tot + ' m', [(km * 100 + m) + ' m', (km + m) + ' m', (tot + 100) + ' m'],
        km + ' km = ' + (km * 1000) + ' m, plus ' + m + ' m = ' + tot + ' m.', { mode: 'fill' });
    },
    function () { // T07 米化複名數（km 和 m）
      var km = H.ri(3, 8), m = H.pick([250, 420, 680, 750]), tot = km * 1000 + m;
      return H.mkQ(1, tot + ' mètres font combien de kilomètres et de mètres ?',
        km + ' km ' + m + ' m', [(km * 10) + ' km ' + m + ' m', km + ' km ' + (m / 10) + ' m', (km + 1) + ' km ' + m + ' m'],
        'Chaque 1 000 m vaut 1 km, donc ' + tot + ' m = ' + km + ' km ' + m + ' m.', { mode: 'mc' });
    },
    function () { // T08 選擇合適長度單位（mm / cm / m / km）
      var pack = H.pick([
        ['l\'épaisseur d\'une pièce de 1 $', 'millimètres (mm)', 'centimètre (cm)', 'mètre (m)', 'kilomètres (km)'],
        ['la longueur du tunnel sous-marin de Hung Hom', 'kilomètres (km)', 'centimètre (cm)', 'millimètres (mm)', 'décimètres'],
        ['l\'épaisseur d\'un manuel de mathématiques', 'millimètres (mm)', 'mètre (m)', 'kilomètres (km)', 'litre (L)'],
        ['la distance totale d\'un marathon', 'kilomètres (km)', 'millimètres (mm)', 'centimètre (cm)', 'gramme (g)']
      ]);
      return H.mkQ(1, 'Pour mesurer « ' + pack[0] + ' », quelle unité de longueur convient le mieux ?',
        pack[1], [pack[2], pack[3], pack[4]],
        'On utilise le millimètre (mm) pour les objets très fins ou petits ; le kilomètre (km) pour les longues distances, les tunnels ou les marathons.', { mode: 'mc' });
    },
    function () { // T09 米化毫米（1 m ＝ 1000 mm）
      var m = H.ri(2, 6);
      return H.mkQ(1, m + ' mètres font combien de millimètres ?',
        (m * 1000) + ' mm', [(m * 100) + ' mm', (m * 10) + ' mm', (m * 10000) + ' mm'],
        '1 m = 100 cm = 1 000 mm, donc ' + m + ' m = ' + (m * 1000) + ' mm.', { mode: 'fill' });
    },
    function () { // T10 400 米運動場跑幾圈是 2 公里
      var km = H.pick([2, 4]);
      var laps = (km * 1000) / 400;
      return H.mkQ(1, 'Un tour de piste d\'athlétisme mesure 400 m. Pour parcourir ' + km + ' km, combien de tours faut-il faire ?',
        laps + ' tours', [(laps * 2) + ' tours', (laps - 1) + ' tours', (km * 4) + ' tours'],
        km + ' km = ' + (km * 1000) + ' m ; ' + (km * 1000) + ' ÷ 400 = ' + laps + ' tours.', { mode: 'fill' });
    },
    function () { // T11 簡單長度加減（單位已統一）
      var a = H.ri(35, 65), b = H.ri(18, 32);
      return H.mkQ(1, 'Un ruban rouge mesure ' + a + ' mm et un ruban bleu mesure ' + b + ' mm. Quelle est leur longueur totale en millimètres ?',
        (a + b) + ' mm', [(a - b) + ' mm', (a + b) * 10 + ' mm', (a + b + 10) + ' mm'],
        a + ' + ' + b + ' = ' + (a + b) + ' mm.', { mode: 'fill' });
    },
    function () { // T12 半公里等於多少米
      return H.mkQ(1, 'Combien de mètres fait « un demi-kilomètre » ?',
        '500 m', ['50 m', '5 000 m', '100 m'],
        '1 km = 1 000 m, un demi-kilomètre = 1 000 ÷ 2 = 500 m.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 斷尺量度！（物件由 2 cm 開始量，附直尺 SVG！）
      var startMm = 20, lenMm = H.pick([26, 33, 37, 42]);
      var endMm = startMm + lenMm;
      return H.mkQ(2, 'Observe l\'image : le trombone n\'est pas aligné sur le 0 cm ! Il commence à 2 cm. Quelle est sa longueur réelle en millimètres (mm) ?',
        lenMm + ' mm', [endMm + ' mm', (endMm - 10) + ' mm', (lenMm + 10) + ' mm'],
        'Il faut soustraire la graduation de départ à celle d\'arrivée : ' + endMm + ' mm − ' + startMm + ' mm = ' + lenMm + ' mm (ne lis surtout pas directement la graduation finale ' + endMm + ' mm!)。',
        { mode: 'fill', svg: H.SVG3.ruler(startMm, lenMm, 'Trombone'), trap: 'Oubli de soustraire la graduation de départ sur une règle brisée' });
    },
    function () { // T14 [陷阱] 複合單位中間補零（3 km 45 m ＝ 3045 m，不是 345 m！）
      var km = H.ri(2, 8), m = H.ri(15, 85), tot = km * 1000 + m;
      return H.mkQ(2, '"' + km + ' km ' + m + ' m » font combien de mètres ? (Attention à bien mettre le 0 des centaines !)',
        tot + ' m', [(km * 100 + m) + ' m', (km * 1000 + m * 10) + ' m', (km + m) + ' m'],
        km + ' km = ' + (km * 1000) + ' m, plus ' + m + ' m = ' + tot + ' m (et non ' + (km * 100 + m) + ' m !).',
        { mode: 'fill', trap: 'Oubli du 0 des centaines lors de la conversion de km en m' });
    },
    function () { // T15 [陷阱] 混合單位由短至長排序（mm, cm, m, km，全對才給分）
      return H.mkQ(2, 'Range « 800 mm, 2 m, 150 cm, 1 km » du 【plus court au plus long】 (tout doit être juste) :',
        '800 mm < 150 cm < 2 m < 1 km',
        ['150 cm < 800 mm < 2 m < 1 km', '2 m < 150 cm < 800 mm < 1 km', '1 km < 2 m < 150 cm < 800 mm'],
        'Convertis tout en centimètres pour comparer : 800 mm = 80 cm < 150 cm < 2 m = 200 cm < 1 km = 100 000 cm.',
        { mode: 'mc', trap: 'Ne compare pas seulement les nombres quand les unités de longueur sont mélangées' });
    },
    function () { // T16 [陷阱] 混合單位減法（1 km － 350 m 或 5 cm － 18 mm）
      var cm = H.ri(5, 9), mm = H.ri(14, 38), ans = cm * 10 - mm;
      return H.mkQ(2, 'Un crayon mesurait au départ ' + cm + ' cm. Après en avoir utilisé ' + mm + ' mm, combien de « millimètres » reste-t-il ?',
        ans + ' mm', [(cm - mm > 0 ? cm - mm : mm - cm) + ' mm', (cm * 100 - mm) + ' mm', (ans + 10) + ' mm'],
        cm + ' cm = ' + (cm * 10) + ' mm ; ' + (cm * 10) + ' − ' + mm + ' = ' + ans + ' mm.',
        { mode: 'fill', trap: 'Soustraction directe de cm et de mm sans conversion' });
    },
    function () { // T17 [陷阱] 比較「3 km 80 m」與「3 800 m」
      var km = H.ri(2, 6), m = H.pick([50, 60, 80]);
      var v1 = km * 1000 + m, v2 = km * 1000 + m * 10;
      return H.mkQ(2, 'Compare « ' + km + ' km ' + m + ' m » et « ' + v2 + ' m », lequel est le plus long ? Quelle est la différence en mètres ?',
        v2 + ' m est plus long, avec un écart de ' + (v2 - v1) + ' m',
        ['Les deux ont la même longueur', km + ' km ' + m + ' m est plus long, avec un écart de ' + (v2 - v1) + ' m', v2 + ' m est plus long, avec un écart de ' + m + ' m'],
        km + ' km ' + m + ' m = ' + v1 + ' m, plus court que ' + v2 + ' m de ' + v2 + ' − ' + v1 + ' = ' + (v2 - v1) + ' m !',
        { mode: 'mc', trap: 'Confondre 3 km 80 m avec 3 800 m' });
    },
    function () { // T18 [陷阱] 疊書厚度計算（mm 化 cm）
      var mm = H.pick([15, 25, 35]), n = 4, totMm = mm * n, totCm = totMm / 10;
      return H.mkQ(2, 'Chaque bande dessinée a une épaisseur de ' + mm + ' mm. Si l\'on empile ' + n + ' bandes dessinées identiques, quelle est l\'épaisseur totale en « centimètres » ?',
        totCm + ' centimètres', [totMm + ' centimètres', (totMm * 10) + ' centimètres', (totCm + 1) + ' centimètres'],
        'Épaisseur totale = ' + mm + ' × ' + n + ' = ' + totMm + ' mm = ' + totCm + ' cm (attention, la question demande des centimètres !).',
        { mode: 'fill', trap: 'Oubli de convertir le résultat de mm en cm' });
    },
    function () { // T19 [高階] 行山總距離與還差幾米達目標（列式應用題）
      var targetKm = 3, walked = H.pick([1450, 1680, 1850]), rem = targetKm * 1000 - walked;
      return H.mkQ(3, '(Problème avec calcul) Un sentier de randonnée mesure au total ' + targetKm + ' km. Léo a déjà marché ' + walked + ' m. Combien de mètres doit-il encore parcourir pour arriver au bout ?',
        rem + ' m', [(walked - targetKm) + ' m', (rem + 1000) + ' m', (targetKm * 100 - walked > 0 ? targetKm * 100 - walked : rem - 100) + ' m'],
        targetKm + ' km = ' + (targetKm * 1000) + ' m ; il reste ' + (targetKm * 1000) + ' − ' + walked + ' = ' + rem + ' m.',
        { mode: 'word', trap: 'Convertir les km en m puis effectuer une soustraction avec retenue' });
    },
    function () { // T20 [高階] 三段接駁長度（含重疊 8 mm 貼合）
      var len = 45, ov = 8; // 兩條各長 45 mm 的紙條重疊 8 mm 貼成一條長紙條
      var ans = len * 2 - ov;
      return H.mkQ(3, '(Problème avec calcul) On colle ensemble deux bandes de papier de couleur mesurant chacune ' + len + ' mm pour former une longue bande, avec un chevauchement au milieu de ' + ov + ' mm. Quelle est la longueur totale de la bande collée en millimètres ?',
        ans + ' mm', [(len * 2) + ' mm', (len * 2 + ov) + ' mm', (len * 2 - 2 * ov) + ' mm'],
        'Calcul en ligne : ' + len + ' × 2 − ' + ov + ' = 90 − ' + ov + ' = ' + ans + ' mm (on ne soustrait le chevauchement qu\'une seule fois !).',
        { mode: 'word', trap: 'Pour un collage avec chevauchement, il faut soustraire 1 fois la longueur superposée' });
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
      return H.mkQ(1, 'Convertis « (après-midi) ' + h + ':' + pad2(m) + ' » en format 24 heures (tout doit être juste) :',
        ans, [pad2(h) + ':' + pad2(m), pad2(h + 10) + ':' + pad2(m), 'L\'après-midi à ' + ans],
        'Pour l\'après-midi, ajoute 12 aux heures et retire « (après-midi) » : ' + h + ' + 12 = ' + (h + 12) + ', ce qui donne ' + ans + '。', { mode: 'mc' });
    },
    function () { // T02 上午 12 小時制轉 24 小時制（補前導 0！）
      var h = H.ri(6, 9), m = H.pick([8, 15, 30, 42]);
      var ans = pad2(h) + ':' + pad2(m);
      return H.mkQ(1, 'Convertis « (matin) ' + h + ':' + pad2(m) + ' » en format 24 heures (tout doit être juste) :',
        ans, [pad2(h + 12) + ':' + pad2(m), 'Le matin à ' + ans, h + ':' + pad2(m) + '0'],
        'De 1 h à 11 h du matin, garde l\'heure telle quelle (ajoute un 0 devant s\'il n\'y a qu\'un chiffre) et retire « (matin) », on écrit ' + ans + '。', { mode: 'mc' });
    },
    function () { // T03 看電子鐘（24 小時制）轉 12 小時制（附 SVG）
      var h24 = H.ri(13, 22), m = H.pick([10, 25, 40, 55]);
      var h12 = h24 - 12;
      var tStr = pad2(h24) + ':' + pad2(m);
      return H.mkQ(1, 'Observe l\'horloge numérique au format 24 h et convertis l\'heure au format 12 h (indique matin / après-midi, tout doit être juste) :',
        'L\'après-midi à ' + h12 + ':' + pad2(m),
        ['Le matin à ' + h12 + ':' + pad2(m), 'L\'après-midi à ' + h24 + ':' + pad2(m), 'L\'après-midi à ' + (h12 + 2) + ':' + pad2(m)],
        h24 + ' > 12, on soustrait 12 pour obtenir (après-midi) ' + h12 + ':' + pad2(m) + '。',
        { mode: 'mc', svg: H.SVG3.clockDigital(tStr) });
    },
    function () { // T04 分化秒（1 分鐘 ＝ 60 秒）
      var min = H.ri(2, 6);
      return H.mkQ(1, min + ' minutes font combien de secondes ?',
        (min * 60) + ' s', [(min * 100) + ' s', (min * 10) + ' s', (min + 60) + ' s'],
        '1 minute = 60 secondes, donc ' + min + ' × 60 = ' + (min * 60) + ' s.', { mode: 'fill' });
    },
    function () { // T05 分和秒化秒（如 2 分 25 秒）
      var min = H.ri(1, 4), sec = H.ri(12, 48), tot = min * 60 + sec;
      return H.mkQ(1, '"' + min + ' min ' + sec + ' s » font combien de secondes au total ?',
        tot + ' s', [(min * 100 + sec) + ' s', (min + sec) + ' s', (tot + 60) + ' s'],
        min + ' × 60 + ' + sec + ' = ' + (min * 60) + ' + ' + sec + ' = ' + tot + ' s.', { mode: 'fill' });
    },
    function () { // T06 秒化分和秒（如 145 秒）
      var min = H.ri(2, 4), sec = H.ri(10, 50), tot = min * 60 + sec;
      return H.mkQ(1, tot + ' secondes font combien de minutes et de secondes ?',
        min + ' min ' + sec + ' s', [(min - 1) + ' min ' + (sec + 60) + ' s', (min + 1) + ' min ' + sec + ' s', '1 min ' + (tot - 100) + ' s'],
        tot + ' ÷ 60 = ' + min + ' min et ' + sec + ' s.', { mode: 'mc' });
    },
    function () { // T07 秒針走 1 大格是幾秒
      var big = H.ri(2, 7);
      return H.mkQ(1, 'Sur le cadran d\'une horloge, la trotteuse tourne dans le sens des aiguilles d\'une montre du 12 au ' + big + '. Combien de secondes se sont écoulées ?',
        (big * 5) + ' s', [big + ' s', (big * 10) + ' s', (big * 60) + ' s'],
        'La trotteuse avance de 5 secondes par grand intervalle ; en avançant de ' + big + ' grands intervalles = ' + big + ' × 5 = ' + (big * 5) + ' s.', { mode: 'fill' });
    },
    function () { // T08 24 小時制計算經過時間（整小時／分鐘）
      var h1 = H.ri(9, 13), m1 = 15, dh = H.ri(2, 4), dm = 20;
      var h2 = h1 + dh, m2 = m1 + dm;
      return H.mkQ(1, 'Un film commence à ' + pad2(h1) + ':' + pad2(m1) + ' et se termine à ' + pad2(h2) + ':' + pad2(m2) + ' . Quelle est la durée totale du film ?',
        dh + ' h ' + dm + ' min', [(dh + 1) + ' h ' + dm + ' min', dh + ' h ' + (dm + 15) + ' min', (dh - 1) + ' h ' + dm + ' min'],
        pad2(h2) + ':' + pad2(m2) + ' − ' + pad2(h1) + ':' + pad2(m1) + ' = ' + dh + ' h ' + dm + ' min.', { mode: 'mc' });
    },
    function () { // T09 24 小時制推算結束時間
      var h1 = H.ri(14, 17), m1 = 20, dh = 2, dm = 35;
      return H.mkQ(1, 'Un concert commence à ' + pad2(h1) + ':' + pad2(m1) + ' et dure ' + dh + ' h ' + dm + ' minutes. À quelle heure le concert se termine-t-il ? (Réponds au format 24 heures)',
        pad2(h1 + dh) + ':' + pad2(m1 + dm),
        [pad2(h1 + dh - 12) + ':' + pad2(m1 + dm), pad2(h1 + dh + 1) + ':' + pad2(m1 + dm), pad2(h1 + dh) + ':' + pad2(m1)],
        'Additionne les heures avec les heures et les minutes avec les minutes : ' + pad2(h1 + dh) + ':' + pad2(m1 + dm) + '。', { mode: 'fill' });
    },
    function () { // T10 選擇合適時間單位（秒 / 分 / 時）
      var pack = H.pick([
        ['courir un sprint de 100 m', 'secondes', 'minute', 'heures', 'jours'],
        ['frapper une fois dans ses mains', 'secondes', 'minute', 'heures', 'semaines'],
        ['suivre un cours de mathématiques', 'minute', 'secondes', 'heures', 'jours']
      ]);
      return H.mkQ(1, 'Pour mesurer « ' + pack[0] + ' », quelle unité de temps convient le mieux ?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Pour une action très brève ou un sprint, on utilise la « seconde » ; pour un cours d\'environ 35 minutes, on utilise la « minute ».', { mode: 'mc' });
    },
    function () { // T11 24 小時制比較先後
      return H.mkQ(1, 'Au cours d\'une même journée, laquelle des heures suivantes est la plus « tôt » ?',
        '08:45', ['13:10', '09:05', '18:00'],
        'Au format 24 h, on compare directement les nombres : 08:45 est le plus petit, donc c\'est le plus tôt.', { mode: 'mc' });
    },
    function () { // T12 一天等於 24 小時
      return H.mkQ(1, 'Lorsque la petite aiguille effectue « 2 tours » complets sur le cadran, combien de temps s\'est-il écoulé exactement ?',
        '1 jour (24 heures)', ['12 heures', '2 heures', '60 minutes'],
        '1 tour de la petite aiguille vaut 12 heures, donc 2 tours = 24 heures = 1 jour.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 午夜 12:15（上午 12:15）轉 24 小時制 ＝ 00:15！（頭號香港必考大伏！）
      var m = H.pick([10, 15, 25, 40]);
      return H.mkQ(2, 'Convertis l\'heure de la nuit « (matin) 12: ' + pad2(m) + ' » au format 24 heures (tout doit être juste, attention à minuit !) :',
        '00:' + pad2(m), ['12:' + pad2(m), '24:' + pad2(m), '01:' + pad2(m)],
        'Minuit (12 h du matin) est le début de la journée, noté « 00 » h au format 24 heures ! Ainsi, (matin) 12: ' + pad2(m) + ' = 00:' + pad2(m) + '(12:' + pad2(m) + ' correspond à midi !).',
        { mode: 'mc', trap: 'Minuit (12 h du matin) devient 00 h au format 24 heures' });
    },
    function () { // T14 [陷阱] 中午「下午 12:30」轉 24 小時制 ＝ 12:30（不可加 12 變 24:30！）
      var m = H.pick([15, 20, 30, 45]);
      return H.mkQ(2, 'Convertis l\'heure de midi « (après-midi) 12: ' + pad2(m) + ' » en format 24 heures (tout doit être juste) :',
        '12:' + pad2(m), ['24:' + pad2(m), '00:' + pad2(m), '(après-midi) 12: ' + pad2(m)],
        'De 12 h à 12 h 59, le format 24 heures garde « 12 » sans ajouter 12, soit 12: ' + pad2(m) + ' (il n\'existe pas de 24: ' + pad2(m) + '!)。',
        { mode: 'mc', trap: 'Erreur : ajouter 12 à midi (après-midi 12 h) pour obtenir 24 h' });
    },
    function () { // T15 [陷阱] 電子鐘 00:35 轉 12 小時制 ＝ 上午 12:35（附 SVG）
      var m = H.pick([18, 25, 35, 50]);
      return H.mkQ(2, 'Observe l\'horloge numérique ci-contre et écris cette heure au format 12 heures (tout doit être juste) :',
        '(matin) 12: ' + pad2(m), ['(après-midi) 12: ' + pad2(m), '(matin) 00: ' + pad2(m), '(soir) 00: ' + pad2(m)],
        '00:' + pad2(m) + ' est juste après minuit ; au format 12 heures, on l\'écrit « (matin) 12: ' + pad2(m) + '"。',
        { mode: 'mc', svg: H.SVG3.clockDigital('00:' + pad2(m)), trap: '00:XX au format 12 heures devient (matin) 12:XX' });
    },
    function () { // T16 [陷阱] 橫跨中午的 12 小時制經過時間（先轉 24 小時制最不易錯！）
      var h1 = H.ri(9, 11), h2 = H.ri(2, 4);
      var diffH = (h2 + 12) - h1;
      return H.mkQ(2, 'L\'exposition est ouverte de « (matin) ' + h1 + ':30 » à « (après-midi) ' + h2 + ':30 ». Combien d\'heures est-elle ouverte en tout ?',
        diffH + ' h', [Math.abs(h1 - h2) + ' h', (diffH - 1) + ' h', (diffH + 1) + ' h'],
        'Convertis d\'abord au format 24 heures : (matin) ' + h1 + ':30 = ' + pad2(h1) + ':30, (après-midi) ' + h2 + ':30 = ' + (h2 + 12) + ':30 ; en soustrayant, on obtient ' + diffH + ' heures (ne fais surtout pas ' + h1 + ' − ' + h2 + '!)。',
        { mode: 'fill', trap: 'Oubli de convertir au format 24 heures pour une durée passant midi' });
    },
    function () { // T17 [陷阱] 減法退位（1 小時 ＝ 60 分鐘，不是 100 分鐘！）
      var h1 = 14, m1 = 45, h2 = 16, m2 = 20; // 16:20 - 14:45 = 1 小時 35 分鐘
      return H.mkQ(2, 'Un concours de mathématiques commence à 14 h 45 et se termine à 16 h 20. Quelle est la durée du concours ? (Attention : 1 heure = 60 minutes !)',
        '1 heure 35 minutes', ['2 heures 25 minutes', '1 heure 75 minutes', '1 heure 25 minutes'],
        '20 min ne suffisent pas pour soustraire 45 min, on emprunte 1 heure = 60 min : 15 h 80 - 14 h 45 = 1 heure 35 minutes (il ne faut pas emprunter 100 !).',
        { mode: 'mc', trap: 'Emprunt de temps confondu avec la base 100' });
    },
    function () { // T18 [陷阱] 賽跑時間越短越快（秒與分秒比較）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, 'Lors d\'une course de 400 m, ' + p[0] + ' a mis 1 min 15 s, ' + p[1] + ' a mis 80 s. Qui a couru le plus vite ? De combien de secondes ?',
        p[0] + ' a été plus rapide, de 5 s', [p[1] + ' a été plus rapide, de 5 s', p[0] + ' a été plus rapide, de 35 s', 'Les deux vont à la même vitesse'],
        '1 min 15 s = 60 + 15 = 75 s < 80 s ; moins on met de temps, plus on est rapide, donc ' + p[0] + ' a été plus rapide de 80 - 75 = 5 s !',
        { mode: 'mc', trap: 'Conversion min-s en s et temps le plus court = plus rapide' });
    },
    function () { // T19 [高階] 已知結束時間和時長，倒推開始時間（跨整點退位，列式應用題）
      return H.mkQ(3, '(Problème) Une pièce de théâtre dure 1 heure 45 minutes et se termine à 20 h 15. À quelle heure a-t-elle commencé ? (Réponds au format 24 heures)',
        '18:30', ['19:30', '18:70', '22:00'],
        'À 20 h 15, on emprunte 1 heure pour obtenir 19 h 75 ; moins 1 heure 45 minutes = début à 18:30.',
        { mode: 'word', trap: 'Calcul à rebours de l\'heure de début avec emprunt en base 60' });
    },
    function () { // T20 [高階] 跨午夜經過時間計算（22:30 至翌日 06:15）
      return H.mkQ(3, '(Problème) Lucas va au lit le soir à 22 h 30 et se réveille le lendemain matin à 06 h 15. Combien de temps a-t-il dormi en tout ?',
        '7 heures 45 minutes', ['8 heures 15 minutes', '16 heures 15 minutes', '8 heures 45 minutes'],
        'Calcul par étapes : de 22 h 30 à 24 h 00 (minuit) = 1 heure 30 minutes ; plus de 00 h 00 à 06 h 15 = 6 heures 15 minutes ; au total 7 heures 45 minutes !',
        { mode: 'word', trap: 'Calcul par étapes d\'une durée passant minuit' });
    }
  ];

  // =========================================================================
  // 10. MATH-P3-10-CAPACITY：升（L）與毫升（mL）與量杯讀數（20 種題型，附量杯 SVG！）
  // =========================================================================
  B.P3['MATH-P3-10-CAPACITY'] = [
    function () { // T01 讀量杯液面刻度（1 L 量杯，每格 100 mL，附 SVG）
      var val = H.pick([300, 400, 600, 700, 800, 900]);
      return H.mkQ(1, 'Observe le verre doseur ci-contre. Combien de millilitres (mL) d\'eau contient-il ?',
        val + ' mL', [(val + 100) + ' mL', (val - 100) + ' mL', (val / 10) + ' mL'],
        'Le niveau du liquide correspond exactement à la graduation ' + val + ' mL。',
        { mode: 'fill', svg: H.SVG3.beaker(1000, 200, val) });
    },
    function () { // T02 升化毫升（1 L ＝ 1000 mL）
      var L = H.ri(2, 9);
      return H.mkQ(1, L + ' litres (L) égalent combien de millilitres (mL) ?',
        (L * 1000) + ' mL', [(L * 100) + ' mL', (L * 10) + ' mL', (L * 10000) + ' mL'],
        '1 L = 1 000 mL, donc ' + L + ' L = ' + (L * 1000) + ' mL。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X 升 Y 毫升化毫升
      var L = H.ri(2, 6), ml = H.pick([150, 250, 480, 650, 820]), tot = L * 1000 + ml;
      return H.mkQ(1, '"' + L + ' L ' + ml + ' mL » font combien de millilitres ?',
        tot + ' mL', [(L * 100 + ml) + ' mL', (L + ml) + ' mL', (tot + 100) + ' mL'],
        L + ' L = ' + (L * 1000) + ' mL, plus ' + ml + ' mL = ' + tot + ' mL.', { mode: 'fill' });
    },
    function () { // T04 毫升化升和毫升
      var L = H.ri(2, 7), ml = H.pick([350, 420, 680, 750]), tot = L * 1000 + ml;
      return H.mkQ(1, tot + ' mL font combien de litres et combien de millilitres ?',
        L + ' L ' + ml + ' mL', [(L * 10) + ' L ' + ml + ' mL', L + ' L ' + (ml / 10) + ' mL', (L + 1) + ' L ' + ml + ' mL'],
        tot + ' mL = ' + (L * 1000) + ' mL + ' + ml + ' mL = ' + L + ' L ' + ml + ' mL.', { mode: 'mc' });
    },
    function () { // T05 選擇合適容量單位（L 或 mL）
      var pack = H.pick([
        ['Une brique de thé glacé au citron (250 unités)', 'millilitre (mL)', 'litre (L)', 'gramme (g)', 'millimètres (mm)'],
        ['La quantité d\'eau dans un aquarium (40 unités)', 'litre (L)', 'millilitre (mL)', 'kilogramme (kg)', 'mètre (m)'],
        ['Un flacon de gouttes pour les yeux (15 unités)', 'millilitre (mL)', 'litre (L)', 'centimètre (cm)', 'kilogramme (kg)'],
        ['La contenance d\'une baignoire (180 unités)', 'litre (L)', 'millilitre (mL)', 'kilomètres (km)', 'millimètres (mm)']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' », quelle unité de contenance convient le mieux entre parenthèses ?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Pour les petites briques de boisson et les gouttes, on utilise le millilitre (mL) ; pour un aquarium, un seau ou une baignoire, le litre (L).', { mode: 'mc' });
    },
    function () { // T06 500 mL 量杯讀數（每格 100 mL，附 SVG）
      var val = H.pick([200, 300, 400]);
      return H.mkQ(1, 'Observe le verre doseur de 500 mL ci-contre. Combien de millilitres de liquide contient-il ?',
        val + ' mL', [(val + 50) + ' mL', (val - 50) + ' mL', (val * 2) + ' mL'],
        'Le niveau du liquide indique exactement ' + val + ' mL sur la graduation.',
        { mode: 'fill', svg: H.SVG3.beaker(500, 100, val) });
    },
    function () { // T07 1 升可倒滿幾杯 250 mL（或 200 mL）
      var cup = H.pick([200, 250, 500]), cnt = 1000 / cup;
      return H.mkQ(1, 'Avec 1 litre de lait frais, combien de verres d\'une contenance de ' + cup + ' mL peut-on remplir exactement ?',
        cnt + ' pommes', [(cnt * 2) + ' pommes', (cnt + 1) + ' pommes', '10'],
        '1 L = 1 000 mL ; 1 000 ÷ ' + cup + ' = ' + cnt + ' pommes.', { mode: 'fill' });
    },
    function () { // T08 毫升直接加法（多瓶合共）
      var each = H.pick([250, 330, 350, 375]), n = H.ri(3, 5), tot = each * n;
      return H.mkQ(1, 'Chaque canette de soda contient ' + each + ' mL. Si on achète ' + n + ' canettes, combien de mL de soda a-t-on en tout ?',
        tot + ' mL', [(tot + each) + ' mL', (each + n) + ' mL', (tot - each) + ' mL'],
        each + ' × ' + n + ' = ' + tot + ' mL。', { mode: 'fill' });
    },
    function () { // T09 兩杯水相加湊滿 1 升
      var a = H.pick([350, 420, 640, 730]), need = 1000 - a;
      return H.mkQ(1, 'Il y a déjà ' + a + ' mL d\'eau dans le verre doseur. Combien de mL d\'eau faut-il encore verser pour obtenir exactement 1 L ?',
        need + ' mL', [(100 - a > 0 ? 100 - a : need + 100) + ' mL', (need - 100) + ' mL', (1000 + a) + ' mL'],
        '1 L = 1 000 mL ; 1 000 - ' + a + ' = ' + need + ' mL.', { mode: 'fill' });
    },
    function () { // T10 容量比較（L 與 mL 互比）
      var a = 2500, b = 3; // 2500 mL vs 3 L
      return H.mkQ(1, 'La gourde A a une contenance de 2 500 mL et la gourde B a une contenance de 3 L. Quelle gourde a la plus grande contenance ? De combien de mL ?',
        'La gourde B est plus grande, de 500 mL', ['La gourde A est plus grande, de 500 mL', 'Les deux ont la même contenance', 'La gourde B est plus grande, de 1 500 mL'],
        '3 L = 3 000 mL > 2 500 mL, soit 3 000 - 2 500 = 500 mL de plus.', { mode: 'mc' });
    },
    function () { // T11 半升等於多少毫升
      return H.mkQ(1, 'Un « demi-litre » de jus de fruit équivaut à combien de millilitres ?',
        '500 mL', ['50 mL', '5 mL', '250 mL'],
        '1 L = 1 000 mL, donc un demi-litre = 1 000 ÷ 2 = 500 mL.', { mode: 'fill' });
    },
    function () { // T12 容量概念（容器本身能盛載的最大水量）
      return H.mkQ(1, 'On verse 500 mL d\'eau dans une cruche vide, qui est alors juste pleine. Si on verse toute l\'eau de cette cruche dans une grande bassine, la bassine n\'est remplie qu\'à moitié. Quelle est la « contenance » de cette grande bassine ?',
        '1 L (1 000 mL)', ['500 mL', '250 mL', '2 L'],
        '500 mL ne représentent que la moitié de la grande bassine, donc pleine elle peut contenir 500 × 2 = 1 000 mL = 1 L !', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 量杯刻度在兩線正中間（半格讀數！附 SVG）
      var val = H.pick([300, 500, 700, 900]); // max 1000, step 200 -> 300/500/700/900 正好在兩刻度中線！
      return H.mkQ(2, 'Observe le verre doseur ci-contre (chaque grande graduation représente 200 mL). Le niveau de l\'eau s\'arrête exactement à mi-chemin entre deux traits. Combien de mL d\'eau y a-t-il dans le verre ?',
        val + ' mL', [(val - 50) + ' mL', (val + 50) + ' mL', (val - 90) + ' mL'],
        'Chaque grande graduation vaut 200 mL et une demi-graduation vaut 100 mL, donc le niveau indique ' + val + ' mL!',
        { mode: 'fill', svg: H.SVG3.beaker(1000, 200, val), trap: 'Lecture d\'une demi-graduation sur un verre doseur (la moitié de 200 est 100)' });
    },
    function () { // T14 [陷阱] 複合單位中間補零（2 L 50 mL ＝ 2050 mL，不是 250 mL！）
      var L = H.ri(2, 7), ml = H.pick([25, 40, 60, 80]), tot = L * 1000 + ml;
      return H.mkQ(2, '"' + L + ' L ' + ml + ' mL » égalent combien de millilitres ? (Attention au 0 des centaines !)',
        tot + ' mL', [(L * 100 + ml) + ' mL', (L * 1000 + ml * 10) + ' mL', (L + ml) + ' mL'],
        L + ' L = ' + (L * 1000) + ' mL, plus ' + ml + ' mL = ' + tot + ' mL (et non ' + (L * 100 + ml) + ' mL!)。',
        { mode: 'fill', trap: 'Oubli du 0 des centaines lors de la conversion de L en mL' });
    },
    function () { // T15 [陷阱] 升減毫升跨位退位（3 L － 650 mL）
      var L = H.ri(2, 5), drink = H.pick([450, 650, 750, 820]), rem = L * 1000 - drink;
      return H.mkQ(2, 'Une bonbonne d\'eau minérale contenait ' + L + ' L. Après avoir versé ' + drink + ' mL, combien de millilitres reste-t-il dans la bonbonne ?',
        rem + ' mL', [(rem + 1000) + ' mL', (L * 100 - drink > 0 ? L * 100 - drink : rem - 100) + ' mL', (drink - L) + ' mL'],
        L + ' L = ' + (L * 1000) + ' mL ; ' + (L * 1000) + ' − ' + drink + ' = ' + rem + ' mL。',
        { mode: 'fill', trap: 'Soustraction de mL à des L nécessitant une conversion préalable' });
    },
    function () { // T16 [陷阱] 問「還差多少毫升才倒滿」（量杯倒滿問題，附 SVG）
      var val = H.pick([250, 350, 450]);
      var need = 500 - val;
      return H.mkQ(2, 'Observe le verre doseur de 500 mL ci-contre (chaque grande graduation vaut 100 mL). Il contient actuellement ' + val + ' mL d\'eau. Combien de mL « faut-il encore ajouter » pour le remplir exactement à 500 mL ?',
        need + ' mL', [val + ' mL', (1000 - val) + ' mL', (need + 100) + ' mL'],
        '500 − ' + val + ' = ' + need + ' mL (attention : la graduation maximale du verre est 500 mL, pas 1 L !).',
        { mode: 'fill', svg: H.SVG3.beaker(500, 100, val), trap: 'Verre doseur de 500 mL pris à tort pour 1 L' });
    },
    function () { // T17 [陷阱] 倒進幾個容器需要多少次（餘數進一法！）
      var cup = 300, tot = 1000; // 1000 ÷ 300 = 3 ... 100 -> 最少要 4 個杯！
      return H.mkQ(2, 'Maman veut verser 1 litre de soupe dans des bols d\'une contenance de 300 millilitres. Combien de bols faut-il préparer au minimum pour contenir toute la soupe ?',
        '4', ['3', '5', '10'],
        '1 000 ÷ 300 = 3 (bols), reste 100 (mL) ; les 100 mL restants nécessitent 1 bol supplémentaire (arrondi au supérieur), soit 4 bols en tout !',
        { mode: 'fill', trap: 'Partage d\'une contenance avec reste arrondi à l\'unité supérieure' });
    },
    function () { // T18 [陷阱] 排序：混合 L 與 mL 由大至小（全對才給分）
      return H.mkQ(2, 'Range « 1 L 80 mL ; 1 800 mL ; 2 L ; 950 mL » « du plus grand au plus petit » (tout doit être juste) :',
        '2 L > 1 800 mL > 1 L 80 mL > 950 mL',
        ['2 L > 1 L 80 mL > 1 800 mL > 950 mL', '1 800 mL > 950 mL > 2 L > 1 L 80 mL', '950 mL > 1 L 80 mL > 1 800 mL > 2 L'],
        'Tout convertir en mL : 2 000 mL > 1 800 mL > 1 080 mL > 950 mL.',
        { mode: 'mc', trap: '1 L 80 mL (1 080 mL) est plus petit que 1 800 mL' });
    },
    function () { // T19 [高階] 混合果汁調配（升與毫升並用，列式應用題）
      var orange = 1, apple = 650, cup = 250, n = 4; // 1000 + 650 - 4*250 = 650 mL
      var tot = orange * 1000 + apple, rem = tot - cup * n;
      return H.mkQ(3, '(Problème avec calcul) Maman mélange 1 L de jus d\'orange et ' + apple + ' mL de jus de pomme pour faire un cocktail de fruits, qu\'elle partage entre ' + n + ' enfants. Chacun boit ' + cup + ' mL. Combien de millilitres de cocktail de fruits reste-t-il ?',
        rem + ' mL', [(cup * n) + ' mL', tot + ' mL', (rem + 250) + ' mL'],
        'Total = 1 000 + ' + apple + ' = ' + tot + ' mL ; bu : ' + cup + ' × ' + n + ' = ' + (cup * n) + ' mL ; il reste ' + tot + ' − ' + (cup * n) + ' = ' + rem + ' mL.',
        { mode: 'word', trap: 'Conversion de L en mL puis addition, multiplication et soustraction' });
    },
    function () { // T20 [高階] 兩桶水互相傾倒（經典倒水差額題）
      var a = 2400, b = 1200, move = 600;
      return H.mkQ(3, '(Défi) Le seau A contient 2 L 400 mL d\'eau et le seau B contient 1 L 200 mL d\'eau. Combien de millilitres d\'eau faut-il verser du seau A dans le seau B pour qu\'ils aient la même quantité d\'eau ?',
        move + ' mL', ['1 200 mL', '1 800 mL', '400 mL'],
        'A a 2 400 - 1 200 = 1 200 mL de plus que B ; on verse la moitié de cette différence dans B pour égaliser les deux seaux : 1 200 ÷ 2 = 600 mL (surtout pas 1 200 mL !).',
        { mode: 'word', trap: 'Égalisation en transférant la moitié de la différence' });
    }
  ];

  // =========================================================================
  // 11. MATH-P3-11-WEIGHT2：公斤（kg）與克（g）複合換算（20 種題型，附磅秤 SVG！）
  // =========================================================================
  B.P3['MATH-P3-11-WEIGHT2'] = [
    function () { // T01 讀磅秤指針（2 kg 磅，每小格 100 g，附 SVG）
      var g = H.pick([600, 800, 1200, 1400, 1700]);
      return H.mkQ(1, 'Observe la balance ci-contre (chaque grande graduation vaut 1 kg, chaque petite graduation vaut 100 g). Combien de grammes (g) pèse l\'objet ?',
        g + ' g', [(g + 100) + ' g', (g - 100) + ' g', (g / 10) + ' g'],
        'L\'aiguille indique ' + Math.floor(g / 1000) + ' kg et ' + ((g % 1000) / 100) + ' petite(s) graduation(s) = ' + g + ' g。',
        { mode: 'fill', svg: H.SVG3.scaleDial(2, g) });
    },
    function () { // T02 公斤化克（1 kg ＝ 1000 g）
      var kg = H.ri(2, 9);
      return H.mkQ(1, kg + ' kilogrammes (kg) égalent combien de grammes (g) ?',
        (kg * 1000) + ' g', [(kg * 100) + ' g', (kg * 10) + ' g', (kg * 10000) + ' g'],
        '1 kg = 1 000 g, donc ' + kg + ' kg = ' + (kg * 1000) + ' g。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X 公斤 Y 克化克
      var kg = H.ri(2, 6), g = H.pick([180, 250, 420, 650, 875]), tot = kg * 1000 + g;
      return H.mkQ(1, '"' + kg + ' kg ' + g + ' g » font combien de grammes ?',
        tot + ' grammes', [(kg * 100 + g) + ' grammes', (kg + g) + ' grammes', (tot + 100) + ' grammes'],
        kg + ' kg = ' + (kg * 1000) + ' g, plus ' + g + ' g = ' + tot + ' grammes.', { mode: 'fill' });
    },
    function () { // T04 克化公斤和克
      var kg = H.ri(2, 7), g = H.pick([240, 380, 560, 720]), tot = kg * 1000 + g;
      return H.mkQ(1, tot + ' g font combien de kilogrammes et combien de grammes ?',
        kg + ' kg ' + g + ' grammes', [(kg * 10) + ' kg ' + g + ' grammes', kg + ' kg ' + (g / 10) + ' grammes', (kg + 1) + ' kg ' + g + ' grammes'],
        tot + ' g = ' + (kg * 1000) + ' g + ' + g + ' g = ' + kg + ' kg ' + g + ' grammes.', { mode: 'mc' });
    },
    function () { // T05 選擇合適重量單位（kg 或 g）
      var pack = H.pick([
        ['Le poids d\'un élève de CE2 (environ 30 unités)', 'kilogramme (kg)', 'gramme (g)', 'millimètres (mm)', 'millilitre (mL)'],
        ['Le poids d\'une fraise (environ 20 unités)', 'gramme (g)', 'kilogramme (kg)', 'litre (L)', 'mètre (m)'],
        ['Un sac de riz familial (5 unités)', 'kilogramme (kg)', 'gramme (g)', 'centimètre (cm)', 'millilitre (mL)'],
        ['Le poids d\'un crayon (environ 8 unités)', 'gramme (g)', 'kilogramme (kg)', 'litre (L)', 'kilomètres (km)']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' », quelle unité de masse convient le mieux entre parenthèses ?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Pour les objets légers (fraise, crayon, biscuit), on utilise le gramme (g) ; pour les objets lourds (poids corporel, sac de riz, pastèque), on utilise le kilogramme (kg).', { mode: 'mc' });
    },
    function () { // T06 5 kg 磅秤讀整數／半公斤（附 SVG）
      var g = H.pick([1500, 2500, 3500, 4000]);
      var lbl = (g % 1000 === 0) ? ((g / 1000) + ' kg') : (Math.floor(g / 1000) + ' kg ' + (g % 1000) + ' grammes');
      return H.mkQ(1, 'Observe la balance de 5 kg ci-contre (chaque petite graduation représente 100 g). Combien pèse ce sac de fruits ?',
        lbl, [(g / 100) + ' kg', (Math.floor(g / 1000) + 1) + ' kg', g + ' kg'],
        'L\'aiguille pointe sur ' + lbl + ' (soit ' + g + ' g)。',
        { mode: 'mc', svg: H.SVG3.scaleDial(5, g) });
    },
    function () { // T07 1 公斤等於幾包 200 g / 250 g / 500 g
      var packG = H.pick([200, 250, 500]), cnt = 1000 / packG;
      return H.mkQ(1, 'Chaque paquet de farine pèse ' + packG + ' g. Combien de paquets comme celui-ci faut-il pour obtenir exactement 1 kg au total ?',
        cnt + ' paquets', [(cnt * 2) + ' paquets', (cnt + 1) + ' paquets', '10 paquets'],
        '1 kg = 1 000 g ; 1 000 ÷ ' + packG + ' = ' + cnt + ' paquets.', { mode: 'fill' });
    },
    function () { // T08 相同物件總重（單重 × 個數）
      var g = H.pick([180, 220, 240, 260]), n = H.ri(3, 5), tot = g * n;
      return H.mkQ(1, 'Chaque pomme pèse ' + g + ' g. Combien pèsent ' + n + ' pommes identiques au total (en g) ?',
        tot + ' grammes', [(tot + g) + ' grammes', (g + n) + ' grammes', (tot - g) + ' grammes'],
        g + ' × ' + n + ' = ' + tot + ' grammes.', { mode: 'fill' });
    },
    function () { // T09 兩袋貨品總重（g 加 g 進位成 kg 和 g）
      var a = H.pick([650, 750, 850]), b = H.pick([550, 650, 750]), tot = a + b;
      return H.mkQ(1, 'Un paquet de sucre pèse ' + a + ' g et un paquet de sel pèse ' + b + ' g. Quelle est la masse totale des deux paquets en kg et g ?',
        '1 kg ' + (tot - 1000) + ' grammes', ['1 kg ' + tot + ' grammes', '2 kg ' + (tot - 1000) + ' grammes', (tot - 1000) + ' grammes'],
        a + ' + ' + b + ' = ' + tot + ' g = 1 kg ' + (tot - 1000) + ' grammes.', { mode: 'mc' });
    },
    function () { // T10 1 公斤減去若干克
      var sub = H.pick([280, 360, 450, 640]), rem = 1000 - sub;
      return H.mkQ(1, 'Dans un paquet de 1 kg de haricots rouges, on utilise ' + sub + ' g pour préparer un dessert. Combien de grammes reste-t-il ?',
        rem + ' grammes', [(100 - sub > 0 ? 100 - sub : rem + 100) + ' grammes', (rem - 100) + ' grammes', (1000 + sub) + ' grammes'],
        '1 000 − ' + sub + ' = ' + rem + ' grammes.', { mode: 'fill' });
    },
    function () { // T11 比較重量（kg 與 g）
      return H.mkQ(1, 'Entre « 1 kg de fer » et « 1 000 g de coton », lequel est le plus lourd ?',
        'Les deux ont la même masse', ['1 kg de fer est plus lourd', '1 000 g de coton est plus lourd', 'Impossible de comparer'],
        '1 kg = 1 000 g. Qu\'il s\'agisse de fer ou de coton, les deux masses sont exactement égales !', { mode: 'mc' });
    },
    function () { // T12 半公斤等於多少克
      return H.mkQ(1, 'À combien de grammes correspond « un demi-kilogramme » de porc ?',
        '500 grammes', ['50 grammes', '5 grammes', '250 grammes'],
        '1 kg = 1 000 g, donc un demi-kilogramme = 500 g.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 複合單位中間補零（3 kg 50 g ＝ 3050 g！）
      var kg = H.ri(2, 7), g = H.pick([20, 35, 65, 85]), tot = kg * 1000 + g;
      return H.mkQ(2, '"' + kg + ' kg ' + g + ' g » est égal à combien de grammes ? (Attention au 0 des centaines !)',
        tot + ' grammes', [(kg * 100 + g) + ' grammes', (kg * 1000 + g * 10) + ' grammes', (kg + g) + ' grammes'],
        kg + ' kg = ' + (kg * 1000) + ' g, plus ' + g + ' g = ' + tot + ' g (n\'oublie pas le 0 des centaines, sinon cela devient ' + (kg * 100 + g) + ' g !).',
        { mode: 'fill', trap: 'Oubli du 0 des centaines lors de la conversion de kg en g' });
    },
    function () { // T14 [陷阱] 連籃稱重求淨重（必須減去空籃重！）
      var tot = H.pick([1850, 2150, 2350]), basket = H.pick([350, 450]), net = tot - basket;
      return H.mkQ(2, 'Un panier d\'oranges pèse, panier compris, ' + tot + ' g. Sachant que le panier vide pèse ' + basket + ' g, quelle est la masse nette des oranges en grammes ?',
        net + ' grammes', [(tot + basket) + ' grammes', tot + ' grammes', (net - basket) + ' grammes'],
        'Masse nette = masse totale - masse du panier vide = ' + tot + ' − ' + basket + ' = ' + net + ' grammes.',
        { mode: 'fill', trap: 'Trouver la masse nette à partir de la masse avec contenant' });
    },
    function () { // T15 [陷阱] 磅秤讀出兩件物件總重，反推其中一件重量（附 SVG）
      var totG = 1600, known = 950, ans = totG - known;
      return H.mkQ(2, 'On pose une pastèque de ' + known + ' g et une grappe de raisins ensemble sur la balance ci-contre (chaque petite graduation vaut 100 g), qui indique la masse totale. Combien pèse cette grappe de raisins en grammes ?',
        ans + ' g', [totG + ' g', (totG + known) + ' g', (ans + 100) + ' g'],
        'Masse totale lue sur la balance = ' + totG + ' g ; masse des raisins = ' + totG + ' − ' + known + ' = ' + ans + ' g。',
        { mode: 'fill', svg: H.SVG3.scaleDial(2, totG), trap: 'Lire la balance puis soustraire l\'objet connu' });
    },
    function () { // T16 [陷阱] 重量排序（混合 kg 與 g，全對才給分）
      return H.mkQ(2, 'Range « 2 kg 40 g, 2 400 g, 3 kg, 980 g » du 【plus léger au plus lourd】 (tout doit être exact) :',
        '980 g < 2 kg 40 g < 2 400 g < 3 kg',
        ['980 g < 2 400 g < 2 kg 40 g < 3 kg', '3 kg < 2 kg 40 g < 980 g < 2 400 g', '2 kg 40 g < 980 g < 2 400 g < 3 kg'],
        'Tout convertir en g pour comparer : 980 g < 2 040 g < 2 400 g < 3 000 g.',
        { mode: 'mc', trap: '2 kg 40 g (2 040 g) est inférieur à 2 400 g' });
    },
    function () { // T17 [陷阱] 電梯／橋樑限重判斷（單位換算比較）
      var limitKg = 2, boxG = 450, n = 5, totG = boxG * n; // 2250 g > 2000 g 超重！
      return H.mkQ(2, 'Un sac réutilisable peut supporter au maximum ' + limitKg + ' kg. On y met ' + n + ' boîtes pesant chacune ' + boxG + ' g de biscuits. Le sac sera-t-il en surcharge ? De combien de grammes dépasse-t-il la limite ou combien peut-on encore ajouter ?',
        'Oui, il y a surcharge de ' + (totG - limitKg * 1000) + ' grammes',
        ['Non, pas de surcharge ; on peut encore ajouter 250 g', 'C\'est exactement égal à 2 kg', 'Oui, il y a surcharge de 450 g'],
        '5 × 450 = 2 250 g > 2 000 g (2 kg), soit un dépassement de 2 250 - 2 000 = 250 g !',
        { mode: 'mc', trap: 'Convertir en grammes pour comparer à la charge maximale' });
    },
    function () { // T18 [陷阱] 逆向比較重量（「甲比乙輕 450 g，知甲求乙」）
      var a = 1250, diff = 450, b = a + diff;
      return H.mkQ(2, 'Le colis A pèse 1 kg 250 g, soit « moins lourd » que le colis B de ' + diff + ' g. Combien pèse le colis B en grammes ?',
        b + ' grammes', [(a - diff) + ' grammes', (b + 100) + ' grammes', (a + 1000) + ' grammes'],
        'A est plus léger donc B est plus lourd ; on additionne : 1 250 + ' + diff + ' = ' + b + ' g (ne pas soustraire en voyant « plus léger » !).',
        { mode: 'fill', trap: 'Comparaison inversée : additionner malgré « moins lourd »' });
    },
    function () { // T19 [高階] 1 盒連 6 粒蘋果總重，知空盒重求每粒蘋果重（列式應用題）
      var box = 160, each = H.pick([180, 210, 220]), n = 6, tot = box + each * n;
      return H.mkQ(3, '(Problème avec expression) Un coffret contient ' + n + ' pommes identiques et pèse, coffret compris, ' + tot + ' g. Sachant que le coffret vide pèse ' + box + ' g, quelle est la masse moyenne d\'une pomme en grammes ? (Écris une expression avec des parenthèses)',
        each + ' grammes', [Math.round(tot / n) + ' grammes', (tot - box) + ' grammes', (each + 20) + ' grammes'],
        'Expression : (' + tot + ' − ' + box + ') ÷ ' + n + ' = ' + (tot - box) + ' ÷ ' + n + ' = ' + each + ' g (n\'oublie pas de soustraire le coffret vide avant de diviser !).',
        { mode: 'word', trap: 'Soustraire le coffret vide puis diviser (parenthèses obligatoires)' });
    },
    function () { // T20 [高階] 天平兩邊代換求物件重量（1 西瓜 ＝ 4 蘋果）
      var apple = H.pick([180, 220, 250]), melon = apple * 4, tot = melon + apple * 2;
      return H.mkQ(3, '(Défi) Une balance montre qu\'1 pastèque pèse exactement autant que 4 pommes identiques. Si chaque pomme pèse ' + apple + ' g, combien pèsent 1 pastèque et 2 pommes au total en grammes ?',
        tot + ' grammes', [melon + ' grammes', (apple * 5) + ' grammes', (apple * 8) + ' grammes'],
        '1 pastèque + 2 pommes = 4 + 2 = la masse de 6 pommes : ' + apple + ' × 6 = ' + tot + ' g !',
        { mode: 'word', trap: 'Substitution de masses égales pour trouver le total' });
    }
  ];

  // =========================================================================
  // 12. MATH-P3-12-MONEY3：香港貨幣（三）：元與毫小數對齊加減（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-12-MONEY3'] = [
    function () { // T01 元和角寫成「$」標價
      var d = H.ri(6, 48), c = H.pick([1, 2, 5, 8]);
      var ans = '$' + d + '.' + c + '0';
      return H.mkQ(1, 'Écris « ' + d + ' $ ' + c + ' 0 cents » sous la forme d\'un prix courant à Hong Kong (deux décimales) :',
        ans, ['$' + d + '.0' + c, '$' + d + c + '.00', '$' + c + '.' + d + '0'],
        '1 pièce de 10 cents = 10 cents = $0.10, donc ' + d + ' $ ' + c + ' 0 cents s\'écrit ' + ans + '。', { mode: 'mc' });
    },
    function () { // T02 標價轉讀「幾元幾角」
      var d = H.ri(12, 65), c = H.pick([2, 3, 5, 7, 8]);
      return H.mkQ(1, 'L\'étiquette d\'une fourniture indique « $' + d + '.' + c + ' 0 », combien cela fait-il en dollars et cents ?',
        d + ' $ ' + c + ' 0 cents', [d + ' $ ' + (c * 10) + ' 0 cents', c + ' $ ' + d + ' 0 cents', d + ' $ ' + c + ' cents'],
        'Le premier chiffre après le point décimal représente les dizaines de cents (dixièmes), donc c\'est ' + d + ' $ ' + c + ' 0 cents.', { mode: 'mc' });
    },
    function () { // T03 兩件貨品標價相加（無進位）
      var d1 = H.ri(12, 35), c1 = H.ri(1, 4), d2 = H.ri(10, 28), c2 = H.ri(1, 4);
      var tot = H.rd(d1 + d2 + (c1 + c2) / 10, 1);
      return H.mkQ(1, 'Un stylo à bille coûte ' + d1 + ' $ ' + c1 + ' 0 cents, et un cahier coûte ' + d2 + ' $ ' + c2 + ' 0 cents. Combien faut-il payer au total en dollars ?',
        tot.toFixed(1) + ' €', [H.rd(tot + 1, 1).toFixed(1) + ' €', H.rd(tot - 1, 1).toFixed(1) + ' €', H.rd(tot + 0.2, 1).toFixed(1) + ' €'],
        'Additionner les dollars avec les dollars et les cents avec les cents : ' + d1 + '.' + c1 + ' + ' + d2 + '.' + c2 + ' = ' + tot.toFixed(1) + ' €.', { mode: 'fill' });
    },
    function () { // T04 兩件貨品相加（角滿 10 進 1 元！）
      var d1 = H.ri(15, 38), c1 = H.ri(6, 9), d2 = H.ri(11, 29), c2 = H.ri(5, 8);
      var tot = H.rd(d1 + d2 + (c1 + c2) / 10, 1);
      return H.mkQ(1, 'Calcul : $' + d1 + '.' + c1 + '0 + $' + d2 + '.' + c2 + '0 =',
        '$' + tot.toFixed(2), ['$' + H.rd(tot - 1, 2).toFixed(2), '$' + H.rd(tot + 1, 2).toFixed(2), '$' + H.rd(tot + 0.1, 2).toFixed(2)],
        c1 + ' 0 cents + ' + c2 + ' 0 cents = ' + (c1 + c2) + ' 0 cents (on retient 1 dollar et il reste ' + (c1 + c2 - 10) + ' 0 cents), soit un total de $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T05 標價減法（退 1 元變 10 角！）
      var d1 = H.ri(25, 58), c1 = H.ri(1, 4), d2 = H.ri(10, 20), c2 = H.ri(6, 9);
      var diff = H.rd((d1 + c1 / 10) - (d2 + c2 / 10), 1);
      return H.mkQ(1, 'Calcul : $' + d1 + '.' + c1 + '0 − $' + d2 + '.' + c2 + '0 =',
        '$' + diff.toFixed(2), ['$' + H.rd(diff + 1, 2).toFixed(2), '$' + H.rd(diff - 0.1, 2).toFixed(2), '$' + H.rd(diff + 0.2, 2).toFixed(2)],
        c1 + ' 0 cents est insuffisant pour soustraire ' + c2 + ' 0 cents ; on emprunte 1 dollar soit 100 cents : $' + d1 + '.' + c1 + '0 − $' + d2 + '.' + c2 + '0 = $' + diff.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T06 硬幣換算（幾個 5 角／2 元湊成某元）
      var dollars = H.ri(4, 12);
      return H.mkQ(1, 'Combien de pièces de « 50 cents ($0.50) » faut-il pour obtenir exactement ' + dollars + ' dollars ?',
        (dollars * 2) + ' pommes', [dollars + ' pommes', (dollars * 5) + ' pommes', (dollars * 10) + ' pommes'],
        '2 pièces de 50 cents = 1 dollar, donc ' + dollars + ' dollars nécessitent ' + dollars + ' × 2 = ' + (dollars * 2) + ' pièces de 50 cents.', { mode: 'fill' });
    },
    function () { // T07 香港紙幣找換（一張 100 元可換幾張 20 元）
      var note = H.pick([100, 500]), small = H.pick([20, 50]);
      var cnt = note / small;
      return H.mkQ(1, 'Un billet de ' + note + ' dollars HK peut être échangé exactement contre combien de billets de ' + small + ' dollars ?',
        cnt + ' autocollants', [(cnt * 2) + ' autocollants', (cnt + 1) + ' autocollants', (cnt - 1) + ' autocollants'],
        note + ' ÷ ' + small + ' = ' + cnt + ' autocollants.', { mode: 'fill' });
    },
    function () { // T08 數香港硬幣總值
      var n5 = H.ri(2, 4), n2 = H.ri(2, 4), n50c = H.pick([1, 3]);
      var tot = H.rd(n5 * 5 + n2 * 2 + n50c * 0.5, 1);
      return H.mkQ(1, 'Dans le porte-monnaie, il y a ' + n5 + ' pièce(s) de 5 $, ' + n2 + ' pièce(s) de 2 $ et ' + n50c + ' pièces de 50 cents. Combien cela fait-il en dollars ?',
        '$' + tot.toFixed(2), ['$' + H.rd(tot + 1, 2).toFixed(2), '$' + H.rd(tot - 0.5, 2).toFixed(2), '$' + H.rd(tot + 2, 2).toFixed(2)],
        (n5 * 5) + ' + ' + (n2 * 2) + ' + ' + (n50c * 0.5).toFixed(1) + ' = $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T09 付款找回（整十元減元角）
      var paid = 50, price = H.pick([23.5, 28.4, 34.8, 37.2]);
      var change = H.rd(paid - price, 1);
      return H.mkQ(1, 'On achète un livre d\'histoires à $' + price.toFixed(2) + ' et on paie avec un billet de 50 dollars. Combien de dollars doit-on rendre ?',
        '$' + change.toFixed(2), ['$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2), '$' + price.toFixed(2)],
        '$50.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T10 比較兩店價錢相差
      var p1 = H.pick([18.8, 22.5, 26.4]), p2 = H.rd(p1 - H.pick([2.9, 3.6, 4.7]), 1);
      var diff = H.rd(p1 - p2, 1);
      return H.mkQ(1, 'Une même gourde coûte $' + p1.toFixed(2) + ' dans le magasin A, et $' + p2.toFixed(2) + ' dans le magasin B. Combien de dollars coûte-t-elle de moins dans le magasin B que dans le A ?',
        '$' + diff.toFixed(2), ['$' + H.rd(diff + 1, 2).toFixed(2), '$' + H.rd(p1 + p2, 2).toFixed(2), '$' + H.rd(diff - 0.2, 2).toFixed(2)],
        '$' + p1.toFixed(2) + ' − $' + p2.toFixed(2) + ' = $' + diff.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T11 香港流通硬幣種類常識
      return H.mkQ(1, 'Parmi les pièces de monnaie en circulation à Hong Kong, laquelle 【n\'existe pas】 ?',
        '3 $', ['2 $', '50 cents', '10 €'],
        'Les pièces en circulation à Hong Kong sont 10 cents, 20 cents, 50 cents, 1 dollar, 2 dollars, 5 dollars et 10 dollars ; il n\'y a pas de pièce de 3 dollars.', { mode: 'mc' });
    },
    function () { // T12 三件小食合計
      var a = 6.5, b = 8.8, c = 4.7, tot = H.rd(a + b + c, 1);
      return H.mkQ(1, 'Chloé a acheté une tartelette aux œufs à $' + a.toFixed(2) + ', un jus de fruit à $' + b.toFixed(2) + ' et un pain à $' + c.toFixed(2) + '. Combien doit-elle payer au total en dollars ?',
        '$' + tot.toFixed(2), ['$19.00', '$21.00', '$18.50'],
        '6.50 + 8.80 + 4.70 = $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 整元減元角退位（$100 － $36.40 易錯算 $64.40！）
      var price = H.pick([36.4, 42.7, 58.6, 63.8]);
      var change = H.rd(100 - price, 1);
      var wrong = H.rd(100 - Math.floor(price) + (price % 1), 1);
      return H.mkQ(2, 'On achète un cartable à $' + price.toFixed(2) + ' et on paie avec un billet de 100 dollars. Combien de dollars doit-on rendre ? (Attention à l\'emprunt sur les dollars !)',
        '$' + change.toFixed(2), ['$' + wrong.toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2)],
        'On écrit $100 sous la forme $100.00 et on emprunte 1 dollar : $100.00 - $' + price.toFixed(2) + ' = $' + change.toFixed(2) + ' (Attention à ne pas calculer par erreur $' + wrong.toFixed(2) + '!)。',
        { mode: 'fill', trap: 'Oubli de la retenue de 1 dollar lors d\'une soustraction avec des cents' });
    },
    function () { // T14 [陷阱] 小數點不對齊陷阱（$12 ＋ $4.50 ≠ $16.05！）
      var a = H.ri(14, 28), b = H.pick([3.5, 4.8, 6.2, 7.5]), ans = H.rd(a + b, 1);
      return H.mkQ(2, 'Un album de dessin coûte ' + a + ' dollars et une boîte de crayons de couleur coûte $' + b.toFixed(2) + '. Combien coûtent les deux articles ensemble en dollars ?',
        '$' + ans.toFixed(2), ['$' + H.rd(a / 10 + b, 2).toFixed(2), '$' + H.rd(ans + 1, 2).toFixed(2), '$' + H.rd(ans - 0.5, 2).toFixed(2)],
        a + ' dollars s\'écrit $' + a + '.00 ; on aligne les points décimaux pour additionner : $' + a + '.00 + $' + b.toFixed(2) + ' = $' + ans.toFixed(2) + '。',
        { mode: 'fill', trap: 'Mauvais alignement du point décimal entre dollars entiers et montants avec cents' });
    },
    function () { // T15 [陷阱] 「差多少元才夠買」（還欠款項）
      var have = H.pick([34.5, 42.8, 56.4]), price = H.rd(have + H.pick([15.8, 17.6, 23.9]), 1);
      var shortAmt = H.rd(price - have, 1);
      return H.mkQ(2, 'Une figurine coûte $' + price.toFixed(2) + '，' + H.pick(H.NAMES) + ' n\'a actuellement que $' + have.toFixed(2) + '. Combien de dollars lui manque-t-il encore pour pouvoir l\'acheter ?',
        '$' + shortAmt.toFixed(2), ['$' + H.rd(shortAmt + 1, 2).toFixed(2), '$' + H.rd(price + have, 2).toFixed(2), '$' + H.rd(shortAmt - 0.2, 2).toFixed(2)],
        'Somme manquante = $' + price.toFixed(2) + ' − $' + have.toFixed(2) + ' = $' + shortAmt.toFixed(2) + '。',
        { mode: 'fill', trap: 'Trouver la somme manquante par soustraction avec emprunt' });
    },
    function () { // T16 [陷阱] 價目表多餘資訊干擾
      var p1 = 12.8, p2 = 9.5, p3 = 25.0;
      var tot = H.rd(p1 + p2, 1);
      return H.mkQ(2, 'Tarifs de la cantine : sandwich $12.80, chocolat chaud $9.50, salade $25.00. Lucas achète seulement un sandwich et un chocolat chaud. Combien doit-il payer au total en dollars ?',
        '$' + tot.toFixed(2), ['$47.30', '$37.80', '$34.50'],
        'Le prix de la salade est une information superflue ; total = $12.80 + $9.50 = $' + tot.toFixed(2) + '。',
        { mode: 'fill', trap: 'Distraction par une information superflue dans la liste de prix' });
    },
    function () { // T17 [陷阱] 4 元 5 仙（$4.05）vs 4 元 5 角（$4.50）！
      var d = H.ri(3, 9), c = H.pick([2, 5, 8]);
      return H.mkQ(2, 'Écris « ' + d + ' $ ' + c + ' 0 cents » en étiquette de prix, Léo a écrit « $' + d + '.0' + c + ' ». Est-ce correct ? Comment faut-il l\'écrire ?',
        'Non, il faut écrire $' + d + '.' + c + '0',
        ['Oui, c\'est bien $' + d + '.0' + c, 'Non, il faut écrire $' + d + '.00' + c, 'Non, il faut écrire $0. ' + d + c],
        c + ' 0 cents = ' + (c * 10) + ' cents ; il faut l\'écrire au rang des dixièmes : $' + d + '.' + c + '0($' + d + '.0' + c + ' représente ' + c + ' cents !).',
        { mode: 'mc', trap: 'Confusion entre dixièmes et centièmes de dollar ($X.0Y vs $X.Y0)' });
    },
    function () { // T18 [陷阱] 付兩張紙幣（例如兩張 20 元 ＝ 40 元）求找回
      var price = H.pick([28.6, 31.4, 33.8]), paid = 40, change = H.rd(paid - price, 1);
      return H.mkQ(2, 'L\'achat de fournitures coûte au total $' + price.toFixed(2) + '. Jade paie avec 【deux billets de 20 dollars】. Combien de dollars doit-on lui rendre ?',
        '$' + change.toFixed(2), ['$' + H.rd(Math.abs(20 - price), 2).toFixed(2), '$' + H.rd(50 - price, 2).toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2)],
        'Deux billets de 20 dollars font $40.00 ; monnaie rendue = $40.00 - $' + price.toFixed(2) + ' = $' + change.toFixed(2) + '。',
        { mode: 'fill', trap: 'Calculer le montant total payé avec plusieurs billets' });
    },
    function () { // T19 [高階] 買兩件貨品加「買滿 50 元減 5 元」優惠找回（列式應用題）
      var p1 = 28.5, p2 = 26.8, disc = 5, paid = 100;
      var net = H.rd(p1 + p2 - disc, 1), change = H.rd(paid - net, 1);
      return H.mkQ(3, '(Problème avec expression) Offre du supermarché : « $5 de réduction dès $50 d\'achat ». Maman achète des fruits à $28.50 et du lait à $26.80, et paie avec un billet de 100 dollars. Combien de dollars doit-on lui rendre ? (Écris une expression avec des parenthèses)',
        '$' + change.toFixed(2), ['$' + net.toFixed(2), '$' + H.rd(paid - p1 - p2, 2).toFixed(2), '$' + H.rd(change - 5, 2).toFixed(2)],
        'Expression : 100 - (28.50 + 26.80 - 5) = 100 - 50.30 = $' + change.toFixed(2) + '。',
        { mode: 'word', trap: 'Réduction sur seuil d\'achat et rendu de monnaie sur 100 dollars' });
    },
    function () { // T20 [高階] 買 2 件相同貨品總價找回（小數連加＋退位）
      var p = H.pick([16.8, 18.5, 22.4]), paid = 50;
      var tot = H.rd(p * 2, 1), change = H.rd(paid - tot, 1);
      return H.mkQ(3, '(Problème avec expression) Chaque boîte de chocolats coûte $' + p.toFixed(2) + ', papa en achète 2 boîtes et paie avec un billet de 50 $. Combien de monnaie doit-on lui rendre ?',
        '$' + change.toFixed(2), ['$' + tot.toFixed(2), '$' + H.rd(paid - p, 2).toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2)],
        '2 boîtes coûtent au total $' + p.toFixed(2) + ' + $' + p.toFixed(2) + ' = $' + tot.toFixed(2) + '; monnaie rendue : $50.00 - $' + tot.toFixed(2) + ' = $' + change.toFixed(2) + '。',
        { mode: 'word', trap: 'Total de deux articles au même prix puis monnaie rendue' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['fr'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 13. MATH-P3-13-PARALLEL：平行線（20 種題型，附線段 SVG！）
  // =========================================================================
  B.P3['MATH-P3-13-PARALLEL'] = [
    function () { // T01 辨認平行線（附 SVG）
      return H.mkQ(1, 'Observe les deux droites A et B sur la figure ci-jointe. Quelle est leur relation ?',
        'Elles sont parallèles (une paire de droites parallèles)', ['Elles sont perpendiculaires', 'Elles se coupent en formant un angle aigu', 'Des lignes courbes'],
        'Même si on les prolonge indéfiniment des deux côtés, les droites A et B ne se coupent jamais et leur distance perpendiculaire reste partout égale : ce sont des droites parallèles.',
        { mode: 'mc', svg: H.SVG3.parallelLines('parallel') });
    },
    function () { // T02 辨認垂直線與平行線區別（附 SVG）
      return H.mkQ(1, 'Sur la figure ci-jointe, deux droites se coupent en formant un angle droit (90°). Comment appelle-t-on ces deux droites ?',
        'Droites perpendiculaires', ['Des droites parallèles', 'Ligne courbe', 'Des lignes courbes (arcs)'],
        'Deux droites qui se coupent à angle droit s\'appellent des « droites perpendiculaires » ; celles qui ne se coupent jamais s\'appellent des « droites parallèles ».',
        { mode: 'mc', svg: H.SVG3.parallelLines('perp') });
    },
    function () { // T03 平行線的核心定義
      return H.mkQ(1, 'Dans un même plan, quelle définition décrit le plus exactement une « paire de droites parallèles » ?',
        'Deux droites qui ne se coupent jamais et dont l\'écartement (distance perpendiculaire) est partout égal',
        ['Deux segments qui ne se touchent pas sur le dessin sont toujours parallèles', 'Deux segments qui doivent avoir exactement la même longueur', 'Deux droites qui doivent être placées horizontalement'],
        'L\'essentiel pour des droites parallèles est qu\'elles ne se coupent jamais même prolongées à l\'infini et que leur distance perpendiculaire soit partout égale, peu importe leur longueur ou qu\'elles soient horizontales.', { mode: 'mc' });
    },
    function () { // T04 生活中的平行線實例
      var good = H.pick(['Les deux rails d\'une voie de métro rectiligne', 'Les deux bords droits, supérieur et inférieur, d\'une règle', 'Les bandes blanches droites d\'un passage piéton', 'Les bords supérieur et inférieur d\'un tableau noir rectangulaire']);
      return H.mkQ(1, 'Lequel des exemples de la vie courante suivants représente le mieux des « droites parallèles » ?',
        good, ['Les deux lames d\'une paire de ciseaux ouverte', 'Les aiguilles des heures et des minutes à 3 heures pile', 'Les deux traits de la lettre « V »'],
        good + ' ont une distance partout égale et ne se coupent pas : c\'est un exemple de droites parallèles.', { mode: 'mc' });
    },
    function () { // T05 數長方形有多少組平行線
      return H.mkQ(1, 'Combien de paires de côtés opposés parallèles un rectangle possède-t-il au total ?',
        '2 paires', ['1 paire', '4 paires', '0 paire'],
        'Un rectangle a 1 paire « haut/bas » et 1 paire « gauche/droite », soit 2 paires de côtés opposés parallèles au total.', { mode: 'mc' });
    },
    function () { // T06 數梯形有多少組平行線（附 SVG）
      return H.mkQ(1, 'Observe le trapèze sur la figure ci-jointe. Combien de paires de côtés parallèles possède-t-il, et lesquels ?',
        'Seulement 1 paire (le côté supérieur A et le côté inférieur C)', ['2 paires (A avec C, et B avec D)', '4 paires', 'Aucun côté parallèle'],
        'Un trapèze n\'a qu\'une seule paire de côtés opposés parallèles (A // C) ; les deux côtés latéraux B et D finissent par se couper si on les prolonge vers le haut.',
        { mode: 'mc', svg: H.SVG3.parallelLines('trap') });
    },
    function () { // T07 數三角形有沒有平行邊
      return H.mkQ(1, 'Combien de paires de côtés parallèles un triangle peut-il avoir au maximum ?',
        '0 paire (aucun côté parallèle)', ['1 paire', '2 paires', '3 paires'],
        'Dans un triangle, deux côtés quelconques se coupent toujours à un sommet ; il est donc impossible qu\'il ait des côtés parallèles !', { mode: 'mc' });
    },
    function () { // T08 正六邊形有多少組平行對邊
      return H.mkQ(1, 'Combien de paires de côtés opposés parallèles un « hexagone régulier » possède-t-il au total ?',
        '3 paires', ['2 paires', '6 paires', '1 paire'],
        'Les 6 côtés d\'un hexagone régulier sont parallèles deux à deux en vis-à-vis, soit 6 ÷ 2 = 3 paires de côtés parallèles.', { mode: 'mc' });
    },
    function () { // T09 平行線間垂直距離處處相等（數值題）
      var d = H.ri(3, 9);
      return H.mkQ(1, 'Les droites A et B sont parallèles. Si l\'on mesure à gauche une distance perpendiculaire de ' + d + ' cm entre elles, quelle sera la distance perpendiculaire en cm entre les deux droites après un déplacement de 20 cm vers la droite ?',
        d + ' cm', [(d + 20) + ' cm', (d * 2) + ' cm', '20 cm'],
        'Des droites parallèles sont partout à égale distance l\'une de l\'autre ; même loin vers la droite, la distance perpendiculaire reste de ' + d + ' cm!', { mode: 'fill' });
    },
    function () { // T10 畫平行線的工具方法
      return H.mkQ(1, 'Pour tracer avec précision une parallèle à une droite donnée en la faisant glisser, quelle paire d\'outils de géométrie utilise-t-on habituellement ?',
        'Une règle graduée et une équerre', ['Uniquement un compas', 'Uniquement une gomme', 'Uniquement un rapporteur'],
        'En plaçant un côté de l\'angle droit de l\'équerre contre la règle et en la faisant glisser, on peut tracer une droite parallèle avec précision.', { mode: 'mc' });
    },
    function () { // T11 英文字母找平行線
      var good = H.pick(['H', 'E', 'F', 'N', 'Z']);
      return H.mkQ(1, 'Parmi les lettres majuscules d\'imprimerie suivantes, laquelle contient une paire de « segments parallèles » ?',
        good, ['L', 'T', 'V'],
        'La lettre ' + good + ' contient des traits parallèles ; L et T n\'ont que des traits perpendiculaires, et les deux traits de V se coupent.', { mode: 'mc' });
    },
    function () { // T12 判斷是否平行（斜放的平行線仍是平行線！）
      return H.mkQ(1, 'Deux droites inclinées à 45° vers le haut à droite sont partout à égale distance l\'une de l\'autre. Sont-elles parallèles ?',
        'Oui, des droites parallèles peuvent être horizontales, verticales ou obliques dans n\'importe quelle direction',
        ['Non, des droites parallèles doivent être horizontales', 'Non, des droites obliques ne peuvent jamais être parallèles', 'Seules les droites verticales sont considérées comme parallèles'],
        'Tant qu\'elles sont dans le même plan et ne se coupent jamais, des droites de n\'importe quelle direction (horizontale, verticale ou oblique) peuvent être parallèles !', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 視覺看起來未相交但延長後會相交的線段！（附 SVG）
      return H.mkQ(2, 'Observe les deux segments verts sur la figure ci-jointe. Ils ne se coupent pas pour l\'instant ; sont-ils parallèles ? Pourquoi ?',
        'Non, car l\'écart entre eux se rétrécit progressivement et ils se couperont forcément si on les prolonge vers la droite',
        ['Oui, car les deux traits sur la figure ne se touchent pas', 'Oui, car ce sont toutes les deux des droites', 'Impossible à déterminer'],
        'Pour savoir si deux droites sont parallèles, il faut vérifier si elles se coupent lorsqu\'on les prolonge à l\'infini ! Ici, l\'écart est plus large à gauche qu\'à droite : en les prolongeant, elles se couperont forcément, donc elles ne sont pas parallèles !',
        { mode: 'mc', svg: H.SVG3.parallelLines('converge'), trap: 'Confondre des segments courts qui ne se coupent pas encore avec des droites parallèles' });
    },
    function () { // T14 [陷阱] 兩條長度不同的線段能否互相平行？
      return H.mkQ(2, 'Le segment A mesure 3 cm et le segment B mesure 10 cm. Les deux segments sont disposés horizontalement avec un écart partout égal à 4 cm. Sont-ils parallèles ?',
        'Oui, ils sont parallèles (le parallélisme ne dépend pas de la longueur des segments)', ['Non, ils ne sont pas parallèles car leurs longueurs sont différentes', 'Non, ils ne sont pas parallèles car l\'un est trop court', 'Ils peuvent seulement être perpendiculaires'],
        'Le parallélisme dépend uniquement de la direction et du fait qu\'ils ne se coupent jamais une fois prolongés, pas du tout de la longueur des segments !',
        { mode: 'mc', trap: 'Croire à tort que des segments parallèles doivent avoir la même longueur' });
    },
    function () { // T15 [陷阱] 同垂直於第三條直線的兩條直線互相平行！
      return H.mkQ(2, 'Dans un même plan, la droite A est perpendiculaire à la droite C, et la droite B est aussi perpendiculaire à la droite C (A et B sont deux droites distinctes). Quelle est la relation entre la droite A et la droite B ?',
        'Elles sont parallèles', ['Elles sont perpendiculaires', 'Elles se coupent en formant un angle aigu', 'Elles n\'ont aucune relation'],
        'Dans un même plan, deux droites perpendiculaires à une même droite sont forcément « parallèles » entre elles (par exemple, les deux montants d\'une échelle perpendiculaires aux barreaux).',
        { mode: 'mc', trap: 'Deux droites perpendiculaires à une même troisième droite sont toujours parallèles' });
    },
    function () { // T16 [陷阱] 平行線間的「垂線段最短」（斜線比垂直距離長！）
      var d = H.ri(4, 8);
      return H.mkQ(2, 'La distance perpendiculaire entre deux droites parallèles est de ' + d + ' cm. Si l\'on trace un « segment oblique » reliant ces deux droites parallèles, quelle sera forcément la longueur de ce segment ?',
        'Supérieure à ' + d + ' cm', ['Égale à ' + d + ' cm', 'Inférieure à ' + d + ' cm', 'Forcément égale à ' + (d * 2) + ' cm'],
        'Entre deux droites parallèles, le « segment perpendiculaire est le plus court » ; tout segment oblique reliant les deux droites est forcément plus long que la distance perpendiculaire de ' + d + ' cm !',
        { mode: 'mc', trap: 'Le segment perpendiculaire est le plus court chemin entre deux droites parallèles' });
    },
    function () { // T17 [陷阱] 字母「E」有幾組平行線？（3 條橫線兩兩平行 ＝ 3 對！）
      return H.mkQ(2, 'Dans la lettre majuscule « E », les trois segments horizontaux (du haut, du milieu et du bas) sont tous parallèles entre eux. Combien de paires de segments parallèles forment-ils au total ?',
        '3 paires (haut avec milieu, milieu avec bas, haut avec bas)', ['1 paire', '2 paires', '6 paires'],
        'En associant 3 droites parallèles deux à deux : la 1re avec la 2e, la 2e avec la 3e et la 1re avec la 3e, cela fait 3 paires au total !',
        { mode: 'mc', trap: '3 droites parallèles forment 3 paires et non 2 paires' });
    },
    function () { // T18 [陷阱] 同一組平行線之間畫出所有垂直線段，它們的關係是？
      return H.mkQ(2, 'Entre deux droites parallèles horizontales, on trace 3 segments perpendiculaires reliant la droite du haut à celle du bas. Que peut-on dire de la longueur et de la position de ces 3 segments ?',
        'Ils ont exactement la même longueur et sont parallèles entre eux',
        ['Ils ont des longueurs différentes mais sont parallèles entre eux', 'Ils ont la même longueur mais se coupent entre eux', 'Seul celui du milieu est le plus long'],
        'Deux droites parallèles sont partout à égale distance, et des segments perpendiculaires à une même droite sont parallèles entre eux ; ces 3 segments perpendiculaires sont donc à la fois égaux et parallèles !',
        { mode: 'mc', trap: 'Tous les segments perpendiculaires entre deux droites parallèles sont égaux et parallèles' });
    },
    function () { // T19 [高階] 兩組平行線相交圍成甚麼圖形？
      return H.mkQ(3, '(Question de réflexion) Dans un même plan, on croise « deux paires de droites parallèles de directions différentes ». Quel quadrilatère forment-elles « forcément » au centre ?',
        'Un parallélogramme', ['Un trapèze', 'Carré', 'Triangle'],
        'Le quadrilatère formé a justement « deux paires de côtés opposés parallèles » ; c\'est donc forcément un parallélogramme (si les deux paires sont perpendiculaires, c\'est un rectangle ou un carré, qui reste un parallélogramme) !',
        { mode: 'mc', trap: 'L\'intersection de deux paires de droites parallèles forme toujours un parallélogramme' });
    },
    function () { // T20 [高階] 數方格／漢字「田」或「井」的平行線對數
      return H.mkQ(3, '(Question de réflexion) Combien de paires de côtés parallèles un pentagone régulier possède-t-il au total ? (Attention aux polygones réguliers à nombre impair de côtés !)',
        '0 paire (aucun côté parallèle)', ['1 paire', '2 paires', '5 paires'],
        'Seuls les polygones réguliers à nombre « pair » de côtés (carré, hexagone régulier, octogone régulier…) ont des côtés opposés parallèles ; un pentagone régulier n\'a aucun côté parallèle !',
        { mode: 'mc', trap: 'Les polygones réguliers à nombre impair de côtés n\'ont pas de côtés parallèles' });
    }
  ];

  // =========================================================================
  // 14. MATH-P3-14-QUADS2：平行四邊形與梯形的特性（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-14-QUADS2'] = [
    function () { // T01 平行四邊形定義
      return H.mkQ(1, 'Parmi les propriétés suivantes, laquelle un « parallélogramme » possède-t-il toujours ?',
        'Il a deux paires de côtés opposés parallèles, et ses côtés opposés sont de même longueur',
        ['Il n\'a qu\'une seule paire de côtés opposés parallèles', 'Ses quatre côtés sont forcément tous égaux', 'Ses quatre angles sont forcément tous droits'],
        'Un parallélogramme a deux paires de côtés opposés parallèles et égaux ainsi que des angles opposés égaux, mais il n\'a pas forcément d\'angles droits ni quatre côtés égaux.', { mode: 'mc' });
    },
    function () { // T02 梯形定義（香港標準：只有一組對邊平行！）
      return H.mkQ(1, 'Comment appelle-t-on un quadrilatère qui n\'a « qu\'une seule paire de côtés opposés parallèles » ?',
        'Un trapèze', ['Un parallélogramme', 'Rectangle', 'Carré'],
        'Un quadrilatère qui n\'a qu\'une seule paire de côtés opposés parallèles est un trapèze.', { mode: 'mc', svg: H.SVG3.parallelLines('trap') });
    },
    function () { // T03 平行四邊形對邊相等求未知邊長
      var a = H.ri(7, 15), b = H.ri(4, 6);
      return H.mkQ(1, 'Deux côtés consécutifs d\'un parallélogramme mesurent respectivement ' + a + ' cm et ' + b + ' cm. Quelles sont les longueurs des deux autres côtés en cm ?',
        a + ' cm et ' + b + ' cm', [a + ' cm et ' + a + ' cm', b + ' cm et ' + b + ' cm', (a + b) + ' cm et ' + b + ' cm'],
        'Les côtés opposés d\'un parallélogramme sont égaux ; les deux côtés opposés mesurent donc encore respectivement ' + a + ' cm et ' + b + ' cm。', { mode: 'mc' });
    },
    function () { // T04 平行四邊形周界（四邊相加）
      var a = H.ri(8, 15), b = H.ri(4, 7), p = 2 * (a + b);
      return H.mkQ(1, 'Deux côtés consécutifs d\'un parallélogramme mesurent respectivement ' + a + ' cm et ' + b + ' cm. Quelle est la longueur totale de ses quatre côtés (son périmètre) en cm ?',
        p + ' centimètres', [(a + b) + ' centimètres', (a * b) + ' centimètres', (2 * a + b) + ' centimètres'],
        'Les côtés opposés sont égaux : longueur totale = (' + a + ' + ' + b + ') × 2 = ' + p + ' centimètres.', { mode: 'fill' });
    },
    function () { // T05 直角梯形的直角數量
      return H.mkQ(1, 'Combien d\'angles droits un « trapèze rectangle » possède-t-il au total ?',
        '2 pièces', ['1 pièce', '3', '4'],
        'Dans un trapèze, les deux bases sont parallèles : si un côté latéral est perpendiculaire à une base, il forme un angle droit avec chacune des deux bases, soit 2 angles droits au total !', { mode: 'mc' });
    },
    function () { // T06 等腰梯形的特性
      return H.mkQ(1, 'En plus d\'avoir une seule paire de côtés opposés parallèles, quelle autre propriété particulière possède un « trapèze isocèle » ?',
        'Ses deux côtés non parallèles ont la même longueur', ['La petite base et la grande base ont la même longueur', 'Ses quatre côtés sont tous égaux', 'Ses quatre angles sont droits'],
        'Les deux côtés obliques d\'un trapèze isocèle ont la même longueur (mais les deux bases ne peuvent pas être égales, sinon ce serait un parallélogramme !).', { mode: 'mc' });
    },
    function () { // T07 香港集合包容定義：正方形與長方形均屬平行四邊形！
      return H.mkQ(1, 'Selon la classification mathématique de l\'école primaire de Hong Kong, quels quadrilatères [sont] des parallélogrammes ?',
        'Le rectangle et le carré sont tous deux des parallélogrammes',
        ['Seuls les quadrilatères penchés sont des parallélogrammes, pas le rectangle', 'Le trapèze est un parallélogramme', 'Seul le carré en est un, pas le rectangle'],
        'Le rectangle et le carré ont tous deux deux paires de côtés opposés parallèles : ils correspondent donc parfaitement à la définition du parallélogramme !', { mode: 'mc' });
    },
    function () { // T08 飲管選材砌平行四邊形
      return H.mkQ(1, 'Léo veut former un parallélogramme avec 4 pailles. Laquelle des séries de longueurs suivantes [peut] former un parallélogramme ?',
        '6 cm, 6 cm, 9 cm, 9 cm', ['5 cm, 6 cm, 7 cm, 8 cm', '4 cm, 4 cm, 4 cm, 8 cm', '5 cm, 5 cm, 6 cm, 9 cm'],
        'Les côtés opposés d\'un parallélogramme doivent être égaux ; il faut donc 4 pailles formant deux paires de longueurs égales (6, 6, 9, 9).', { mode: 'mc' });
    },
    function () { // T09 飲管選材砌梯形
      return H.mkQ(1, 'Pour construire un « trapèze isocèle », quelle série de longueurs de côtés convient le mieux ?',
        'Petite base 5 cm, grande base 9 cm, deux côtés latéraux de 6 cm chacun',
        ['Petite base 7 cm, grande base 7 cm, deux côtés latéraux de 6 cm chacun', 'Les quatre côtés mesurent 6 cm', 'Petite base 5 cm, grande base 9 cm, deux côtés latéraux de 4 cm et 7 cm'],
        'Un trapèze isocèle doit avoir « deux côtés latéraux égaux » et « deux bases de longueurs différentes » (si les deux bases mesurent toutes deux 7 cm, on obtient un parallélogramme !).', { mode: 'mc' });
    },
    function () { // T10 梯形的上底、下底與腰
      return H.mkQ(1, 'Dans un trapèze, comment appelle-t-on la paire de côtés opposés qui sont parallèles ?',
        'La base supérieure et la base inférieure', ['Les deux côtés obliques', 'Les diagonales', 'La hauteur et l\'hypoténuse'],
        'Dans un trapèze, les deux côtés parallèles sont les « bases » (base supérieure et base inférieure ; même si le trapèze est posé à l\'horizontale, les côtés parallèles restent les bases !).', { mode: 'mc' });
    },
    function () { // T11 平行四邊形活動易變形特性（生活應用）
      return H.mkQ(1, 'Les grilles extensibles et les séchoirs accordéon sont souvent conçus en réseau de « parallélogrammes ». Quelle propriété du parallélogramme utilise-t-on ?',
        'Il se déforme facilement quand on le tire (non rigide)', ['Il ne se déforme jamais (rigide)', 'Il n\'a qu\'une seule paire de côtés parallèles', 'Ses quatre angles sont toujours droits'],
        'Le triangle est rigide et ne se déforme pas ; le parallélogramme se déforme et s\'étire facilement, ce qui convient aux grilles extensibles.', { mode: 'mc' });
    },
    function () { // T12 判斷是否屬於四邊形
      return H.mkQ(1, 'Combien de côtés et combien d\'angles possèdent le parallélogramme et le trapèze ?',
        '4 côtés, 4 angles', ['3 côtés, 3 angles', '4 côtés, 2 angles', '5 côtés, 5 angles'],
        'Tous deux sont des quadrilatères, chacun ayant 4 côtés rectilignes et 4 angles.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 釘板上把平行四邊形其中一個頂點移動一格變梯形
      return H.mkQ(2, 'Sur un géoplan, on forme un rectangle (base supérieure de 5 unités, base inférieure de 5 unités). Si l\'on tire uniquement le coin supérieur droit de l\'élastique de 2 unités vers la droite (base supérieure de 7 unités, base inférieure de 5 unités), quel quadrilatère obtient-on ?',
        'Trapèze rectangle', ['Un parallélogramme', 'Carré', 'Losange'],
        'Les bases supérieure et inférieure restent parallèles mais n\'ont plus la même longueur (7 ≠ 5), et le côté gauche garde deux angles droits : on obtient donc un « trapèze rectangle » !',
        { mode: 'mc', trap: 'Déplacer un seul sommet sur un géoplan transforme un parallélogramme en trapèze' });
    },
    function () { // T14 [陷阱] 一個梯形【最多】可以有多少個直角？（2 個，不可能是 3 個！）
      return H.mkQ(2, 'Combien d\'angles droits un trapèze peut-il avoir « au maximum » ?',
        '2 pièces', ['1 pièce', '3', '4'],
        'Si un quadrilatère a 3 angles droits, le 4e angle est forcément droit aussi, et il devient un rectangle (deux paires de côtés parallèles, ce n\'est plus un trapèze !). Un trapèze a donc au maximum 2 angles droits !',
        { mode: 'mc', trap: 'Un trapèze ne peut pas avoir 3 ou 4 angles droits' });
    },
    function () { // T15 [陷阱] 一個梯形【最多】可以有多少條邊相等？（3 條！）
      return H.mkQ(2, 'Combien de côtés de même longueur un trapèze peut-il avoir « au maximum » ?',
        '3 côtés', ['2 côtés', '4 côtés', '0'],
        'Si les 4 côtés sont égaux, c\'est un losange ou un carré (deux paires de côtés parallèles, pas un trapèze) ; mais un trapèze isocèle où « base supérieure = côté gauche = côté droit » peut avoir 3 côtés égaux !',
        { mode: 'mc', trap: 'Un trapèze a au maximum 3 côtés égaux (avec 4, il devient un losange)' });
    },
    function () { // T16 [陷阱] 橫放的梯形辨別（平行對邊在左右！）
      return H.mkQ(2, 'On fait pivoter un trapèze de 90° à l\'horizontale, de sorte que les côtés parallèles soient à gauche et à droite. Est-ce toujours un trapèze ?',
        'Oui, la forme d\'une figure ne change pas lorsqu\'on la fait pivoter', ['Non, les côtés parallèles d\'un trapèze doivent être en haut et en bas', 'Il devient un parallélogramme', 'Il devient un rectangle'],
        'Tant qu\'il n\'a « qu\'une seule paire de côtés opposés parallèles », quel que soit son angle de rotation, il reste un trapèze !',
        { mode: 'mc', trap: 'La forme d\'une figure ne change pas après une rotation' });
    },
    function () { // T17 [陷阱] 長方形框架拉斜成平行四邊形，邊長與角怎變？
      return H.mkQ(2, 'Lorsqu\'on incline un cadre rectangulaire pour en faire un parallélogramme quelconque, comment changent la longueur des quatre côtés et les quatre angles ?',
        'La longueur des quatre côtés ne change pas ; les quatre angles droits deviennent deux angles aigus et deux angles obtus',
        ['Les quatre côtés raccourcissent ; les quatre angles restent droits', 'Les côtés opposés ne sont plus égaux ; il devient un trapèze', 'Les quatre côtés s\'allongent ; deux angles droits apparaissent'],
        'La longueur des côtés du cadre ne change pas, donc les côtés opposés restent égaux et parallèles ; mais les 4 angles de 90° deviennent 2 angles aigus et 2 angles obtus.',
        { mode: 'mc', trap: 'Lorsqu\'on incline un cadre, les côtés gardent leur longueur mais les angles changent' });
    },
    function () { // T18 [陷阱] 多項分類（全對才給分）：以下哪些有兩組平行邊？
      return H.mkQ(2, 'Parmi « carré, rectangle, parallélogramme quelconque, trapèze rectangle, trapèze isocèle », combien de figures ont « deux paires de côtés opposés parallèles » ? (Tout juste requis pour les points)',
        '3 sortes (carré, rectangle, parallélogramme quelconque)', ['1 sorte (seulement le parallélogramme quelconque)', '2 sortes (rectangle et carré)', 'Les 5 sortes toutes ensemble'],
        'Les deux sortes de trapèzes n\'ont qu\'une paire de côtés parallèles ; le carré, le rectangle et le parallélogramme quelconque sont les 3 figures ayant deux paires de côtés parallèles.',
        { mode: 'mc', trap: 'Dans la classification des quadrilatères, on oublie souvent d\'inclure le carré et le rectangle' });
    },
    function () { // T19 [高階] 用等腰梯形與平行四邊形拼圖求周界（應用題）
      var top = 5, bot = 9, leg = 6;
      var p = top + bot + 2 * leg;
      return H.mkQ(3, '(Problème) Un trapèze isocèle a une base supérieure de ' + top + ' cm, une base inférieure de ' + bot + ' cm et un côté oblique de ' + leg + ' cm. Si l\'on entoure ce trapèze isocèle avec un ruban de 30 cm, le ruban est-il suffisant ? Combien de cm reste-t-il ou manque-t-il ?',
        'Assez, il reste ' + (30 - p) + ' cm', ['Insuffisant, il manque ' + (30 - p) + ' cm', 'Assez, il reste ' + (30 - top - bot - leg) + ' cm', 'Utilisé exactement (aucun reste)'],
        'Les deux côtés obliques du trapèze isocèle mesurent chacun ' + leg + ' cm, périmètre = ' + top + ' + ' + bot + ' + ' + leg + ' + ' + leg + ' = ' + p + ' cm < 30 cm, il reste 30 - ' + p + ' = ' + (30 - p) + ' cm。',
        { mode: 'word', trap: 'Pour le périmètre d\'un trapèze isocèle, il faut additionner les deux côtés obliques' });
    },
    function () { // T20 [高階] 從梯形剪一刀分出最大平行四邊形（邊長推理）
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), leg = H.ri(5, 9);
      return H.mkQ(3, '(Défi) À partir d\'un trapèze de base supérieure ' + top + ' cm, de base inférieure ' + bot + ' cm et de côté gauche ' + leg + ' cm, on coupe parallèlement au côté gauche pour le diviser en un parallélogramme et un triangle. Quelle est la longueur de la base de ce triangle en cm ?',
        (bot - top) + ' cm', [top + ' cm', bot + ' cm', leg + ' cm'],
        'Les bases supérieure et inférieure du parallélogramme obtenu mesurent chacune ' + top + ' cm, donc la partie restante de la base inférieure (la base du triangle) = ' + bot + ' − ' + top + ' = ' + (bot - top) + ' cm!',
        { mode: 'word', trap: 'Relation entre les bases lors du découpage d\'un trapèze en parallélogramme et triangle' });
    }
  ];

  // =========================================================================
  // 15. MATH-P3-15-TRIS：三角形分類與重疊身分（20 種題型，附三角形 SVG！）
  // =========================================================================
  B.P3['MATH-P3-15-TRIS'] = [
    function () { // T01 辨認等邊三角形（附 SVG）
      var s = H.ri(5, 11);
      return H.mkQ(1, 'Observe les longueurs des trois côtés du triangle ci-contre : de quel type de triangle s\'agit-il ?',
        'Un triangle équilatéral', ['Triangle scalène', 'Un triangle rectangle', 'Triangle obtusangle'],
        'Les trois côtés mesurent tous ' + s + ' cm (trois côtés égaux) : c\'est donc un triangle équilatéral.',
        { mode: 'mc', svg: H.SVG3.triFig('equi', s, s, s) });
    },
    function () { // T02 辨認等腰三角形（附 SVG）
      var leg = H.ri(7, 12), base = H.ri(4, 6);
      return H.mkQ(1, 'Observe les longueurs des côtés du triangle ci-contre : de quel type de triangle s\'agit-il ?',
        'Triangle isocèle', ['Un triangle équilatéral', 'Triangle scalène', 'Un triangle rectangle'],
        'Deux côtés ont la même longueur ( ' + leg + ' cm chacun) et le troisième est différent : c\'est un triangle isocèle.',
        { mode: 'mc', svg: H.SVG3.triFig('iso', leg, leg, base) });
    },
    function () { // T03 辨認直角三角形（附 SVG）
      return H.mkQ(1, 'Observe la figure : ce triangle possède un angle droit et trois côtés de longueurs différentes (6 cm, 8 cm, 10 cm). Comment s\'appelle-t-il ?',
        'Un triangle rectangle', ['Un triangle équilatéral', 'Triangle isocèle', 'Triangle rectangle isocèle'],
        'Il possède un angle droit et trois côtés inégaux : c\'est un triangle rectangle (non isocèle).',
        { mode: 'mc', svg: H.SVG3.triFig('right', 6, 8, 10) });
    },
    function () { // T04 辨認等腰直角三角形（雙重身分！附 SVG）
      var s = H.ri(5, 10);
      return H.mkQ(1, 'Observe la figure : ce triangle possède un angle droit et les deux côtés qui forment l\'angle droit mesurent chacun ' + s + ' cm. Quels deux types de triangles combine-t-il ?',
        'Triangle rectangle isocèle (à la fois isocèle et rectangle)',
        ['Triangle rectangle équilatéral', 'Triangle rectangle scalène', 'Seulement un triangle isocèle, pas un triangle rectangle'],
        'Ayant deux côtés égaux et un angle droit, il s\'appelle « triangle rectangle isocèle ».',
        { mode: 'mc', svg: H.SVG3.triFig('isoRight', s, s, '') });
    },
    function () { // T05 等邊三角形求周界
      var s = H.ri(6, 18), p = 3 * s;
      return H.mkQ(1, 'Un côté d\'un triangle équilatéral mesure ' + s + ' centimètres, quel est son périmètre en centimètres ?',
        p + ' centimètres', [(s * 4) + ' centimètres', (s * 2) + ' centimètres', (s + 3) + ' centimètres'],
        'Les trois côtés d\'un triangle équilatéral sont égaux : ' + s + ' × 3 = ' + p + ' centimètres.', { mode: 'fill' });
    },
    function () { // T06 已知等邊三角形周界反推邊長
      var s = H.ri(7, 19), p = 3 * s;
      return H.mkQ(1, 'Avec un fil de fer de ' + p + ' cm, on forme exactement un triangle équilatéral. Quelle est la longueur d\'un côté en cm ?',
        s + ' cm', [(p / 2) + ' cm', (p - 3) + ' cm', (s + 2) + ' cm'],
        'Côté = ' + p + ' ÷ 3 = ' + s + ' cm。', { mode: 'fill' });
    },
    function () { // T07 等腰三角形已知腰與底求周界
      var leg = H.ri(8, 14), base = H.ri(5, 9), p = 2 * leg + base;
      return H.mkQ(1, 'La base d\'un triangle isocèle mesure ' + base + ' cm et un côté oblique de ' + leg + ' cm, quel est son périmètre en cm ?',
        p + ' cm', [(leg + base) + ' cm', (2 * base + leg) + ' cm', (3 * leg) + ' cm'],
        'Les deux côtés égaux mesurent chacun ' + leg + ' cm, périmètre = ' + leg + ' + ' + leg + ' + ' + base + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T08 已知等腰三角形周界與底求腰長
      var base = H.ri(6, 12), leg = H.ri(8, 15), p = base + 2 * leg;
      return H.mkQ(1, 'Le périmètre d\'un triangle isocèle est de ' + p + ' cm et sa base mesure ' + base + ' cm. Quelle est la longueur de chacun des deux autres côtés en cm ?',
        leg + ' cm', [(p - base) + ' cm', (leg + 2) + ' cm', Math.round(p / 3) + ' cm'],
        'Côté = (' + p + ' − ' + base + ') ÷ 2 = ' + (p - base) + ' ÷ 2 = ' + leg + ' cm。', { mode: 'fill' });
    },
    function () { // T09 三角形穩定性生活應用
      return H.mkQ(1, 'Les cadres de vélo et les charpentes métalliques de ponts utilisent souvent des structures en « triangle ». Quelle propriété du triangle exploite-t-on ?',
        'Solide et indéformable (rigidité)', ['Facile à allonger et à raccourcir', 'Les trois côtés sont toujours égaux', 'Il a toujours un angle droit'],
        'Une fois les longueurs des trois côtés fixées, la forme du triangle ne peut pas changer : il possède une très grande rigidité.', { mode: 'mc' });
    },
    function () { // T10 數一個三角形有多少條邊和頂點
      return H.mkQ(1, 'Quelle est la propriété des trois angles intérieurs d\'un triangle équilatéral ?',
        'Les trois angles sont tous égaux (tous aigus)', ['Un angle droit et deux angles aigus', 'Un angle obtus et deux angles aigus', 'Les trois angles sont de tailles différentes'],
        'Un triangle équilatéral a trois côtés égaux et trois angles parfaitement égaux (tous des angles aigus de 60°).', { mode: 'mc' });
    },
    function () { // T11 不等邊三角形判斷
      return H.mkQ(1, 'Laquelle de ces séries de longueurs forme un « triangle scalène » ?',
        '5 cm, 7 cm, 9 cm', ['6 cm, 6 cm, 8 cm', '7 cm, 7 cm, 7 cm', '5 cm, 5 cm, 8 cm'],
        '5, 7 et 9 ont des longueurs toutes différentes : c\'est donc un triangle scalène.', { mode: 'mc' });
    },
    function () { // T12 用飲管拼等腰三角形
      return H.mkQ(1, 'Sur la table, il y a quatre pailles de 4 cm, 7 cm, 7 cm et 10 cm. Comment en choisir 3 pour former un triangle isocèle ?',
        'Choisir 7 cm, 7 cm et 4 cm (ou 7 cm, 7 cm et 10 cm)',
        ['Choisir 4 cm, 7 cm et 10 cm', 'Il faut utiliser les 4 pailles ensemble', 'Impossible de former un triangle isocèle'],
        'Il faut prendre les deux pailles égales de 7 cm pour les côtés égaux, avec 4 cm ou 10 cm comme base (7 + 7 > 10).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 香港集合包含定義：等邊三角形屬於等腰三角形！（核心必考！）
      return H.mkQ(2, 'Selon les définitions de classification des mathématiques primaires de Hong Kong, laquelle de ces affirmations est « vraie » ?',
        'Tous les triangles équilatéraux sont des triangles isocèles',
        ['Les triangles équilatéraux ne sont pas des triangles isocèles', 'Tous les triangles isocèles sont des triangles équilatéraux', 'Un triangle équilatéral peut être un triangle rectangle'],
        'Un triangle isocèle est défini comme ayant « au moins deux côtés égaux ». Un triangle équilatéral a trois côtés égaux, donc il a bien « au moins deux côtés égaux » et est forcément un triangle isocèle !',
        { mode: 'mc', trap: 'Définition par inclusion (Hong Kong) : équilatéral inclus dans isocèle' });
    },
    function () { // T14 [陷阱] 一個三角形最多有多少個直角？（只能有 1 個！）
      return H.mkQ(2, 'Combien d\'angles droits un triangle peut-il avoir « au maximum » ?',
        '1 pièce', ['2 pièces', '3', '0'],
        'S\'il y avait 2 angles droits, deux côtés seraient parallèles et ne pourraient pas se croiser pour former le troisième sommet (et la somme des angles dépasserait 180°). Un triangle a donc au maximum 1 angle droit !',
        { mode: 'mc', trap: 'Un triangle a au maximum 1 angle droit' });
    },
    function () { // T15 [陷阱] 等邊三角形能否同時是「直角三角形」？
      return H.mkQ(2, 'Chloé dit : « Je peux tracer un [triangle rectangle équilatéral]. » Es-tu d\'accord ? Pourquoi ?',
        'Pas d\'accord : les trois angles d\'un triangle équilatéral sont égaux (tous aigus), il ne peut pas avoir d\'angle droit',
        ['D\'accord : en redressant un triangle équilatéral, on obtient un angle droit', 'D\'accord : en coupant un carré en deux, on obtient un triangle rectangle équilatéral', 'Pas d\'accord : un triangle équilatéral a un angle obtus'],
        'Couper un carré en deux donne un triangle rectangle « isocèle » (l\'hypoténuse est plus longue que les côtés de l\'angle droit), jamais un triangle rectangle équilatéral ! Un triangle équilatéral a toujours trois angles aigus de 60° !',
        { mode: 'mc', trap: 'Confondre triangle rectangle isocèle et triangle rectangle équilatéral' });
    },
    function () { // T16 [陷阱] 三角形三邊不等式（兩短邊之和必須「大於」最長邊！）
      return H.mkQ(2, 'Laquelle de ces séries de longueurs de pailles « ne peut pas » former un triangle ? (Attention à la somme des deux plus petits côtés !)',
        '3 cm, 4 cm, 8 cm', ['4 cm, 5 cm, 6 cm', '5 cm, 5 cm, 8 cm', '6 cm, 7 cm, 10 cm'],
        '3 + 4 = 7 < 8 : la somme des deux plus petits côtés est inférieure au plus grand côté, on ne peut donc pas fermer le triangle !',
        { mode: 'mc', trap: 'La somme des deux plus petits côtés doit être supérieure au troisième côté' });
    },
    function () { // T17 [陷阱] 兩短邊之和「剛好等於」最長邊也不能圍成三角形！
      return H.mkQ(2, 'Avec trois pailles de 4 cm, 5 cm et 9 cm mises bout à bout, peut-on former un triangle ?',
        'Non, car 4 + 5 = 9 : elles s\'alignent simplement en une droite',
        ['Oui, un triangle scalène', 'Oui, un triangle rectangle', 'Oui, un triangle isocèle'],
        'La somme des deux plus petits côtés doit être « strictement supérieure » au troisième côté (avec 4 + 5 = 9, elles restent alignées à plat et ne peuvent pas former un triangle !).',
        { mode: 'mc', trap: 'Si la somme des deux plus petits côtés est égale au troisième, on ne peut pas former de triangle' });
    },
    function () { // T18 [陷阱] 已知等腰三角形兩邊長（如 3 cm 和 7 cm），求周界！（腰必是 7 cm！）
      return H.mkQ(2, 'Deux côtés d\'un triangle isocèle mesurent 3 cm et 7 cm. Quel est le périmètre de ce triangle isocèle en cm ? (Vérifie bien qu\'il peut être formé !)',
        '17 cm', ['13 cm', '13 cm ou 17 cm conviennent tous les deux', '10 cm'],
        'Si les côtés égaux mesuraient 3 cm : 3 + 3 = 6 < 7, impossible de former un triangle ! Les côtés égaux doivent donc mesurer 7 cm ; les trois côtés sont 7, 7 et 3, périmètre = 7 + 7 + 3 = 17 cm !',
        { mode: 'fill', trap: 'Pour trouver le périmètre d\'un triangle isocèle à partir de deux côtés, il faut utiliser l\'inégalité triangulaire afin d\'éliminer les solutions impossibles' });
    },
    function () { // T19 [高階] 用鐵線由正方形改圍等邊三角形（列式應用題）
      var sqS = H.pick([6, 9, 12, 15]), p = 4 * sqS, triS = p / 3;
      return H.mkQ(3, '(Problème avec opération) On défait un fil de fer qui formait exactement un carré de ' + sqS + ' cm de côté pour en former un triangle équilatéral. Quelle est la longueur d\'un côté de ce triangle équilatéral en cm ?',
        triS + ' cm', [sqS + ' cm', p + ' cm', (triS + 2) + ' cm'],
        'Longueur totale du fil = ' + sqS + ' × 4 = ' + p + ' cm ; côté du triangle équilatéral = ' + p + ' ÷ 3 = ' + triS + ' cm。',
        { mode: 'word', trap: 'Conservation du périmètre lors du passage d\'une figure à une autre' });
    },
    function () { // T20 [高階] 遮蓋露出一角猜三角形類型
      return H.mkQ(3, '(Question de réflexion) Un triangle est caché dans une enveloppe et seul « un angle aigu » dépasse. De quel type de triangle peut-il s\'agir ?',
        'Triangle acutangle, rectangle ou obtusangle : tous sont possibles',
        ['C\'est forcément un triangle acutangle', 'C\'est forcément un triangle équilatéral', 'Ce n\'est certainement pas un triangle obtusangle'],
        'Tout triangle possède au moins 2 angles aigus ! Un seul angle aigu visible ne permet donc pas de connaître les deux autres angles : les trois types de triangles sont possibles !',
        { mode: 'mc', trap: 'Tout triangle possède au moins deux angles aigus' });
    }
  ];

  // =========================================================================
  // 16. MATH-P3-16-GRIDMAP：地圖與位置進階（多步方向路線追蹤，20 種題型）
  // =========================================================================
  function genMap3() {
    var ps = H.pickN(['Portail de l\'école', 'Cour de récréation', 'bibliothèque', 'Salle de musique', 'le kiosque', 'Cantine', 'Salle d\'arts plastiques', 'Salle des fêtes', 'Jardin'], 9);
    return { items: ps, svg: H.SVG3.gridMap(ps) };
  }

  B.P3['MATH-P3-16-GRIDMAP'] = [
    function () { // T01 單步讀圖：正北／正南／正東／正西（附 SVG）
      var m = genMap3();
      var pack = H.pick([[1, 'nord'], [7, 'sud'], [5, 'est'], [3, 'ouest']]);
      return H.mkQ(1, 'Observe le plan de l\'école ci-contre. Dans « ' + m.items[pack[0]] + ' » est, par rapport à « ' + m.items[4] + ' » ?',
        pack[1], ['nord', 'sud', 'est', 'ouest'].filter(function (x) { return x !== pack[1]; }),
        'avec ' + m.items[4] + ' comme centre, ' + m.items[pack[0]] + ' se situe côté ' + pack[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 單步讀圖：由中心出發找指定方向地點（附 SVG）
      var m = genMap3();
      var pack = H.pick([[1, 'nord'], [7, 'sud'], [5, 'est'], [3, 'ouest']]);
      var bads = [1, 7, 5, 3].filter(function (i) { return i !== pack[0]; }).map(function (i) { return m.items[i]; });
      return H.mkQ(1, 'Regarde le plan : quel lieu est situé au « ' + m.items[4] + ' », quel est le lieu [' + pack[1] + '] ?',
        m.items[pack[0]], bads,
        'À partir de ' + m.items[4] + ' et en regardant vers ' + pack[1] + ' C\'est bien ' + m.items[pack[0]] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 四個主要方向口訣（上北、下南、左西、右東）
      return H.mkQ(1, 'Sur une carte standard, si le haut indique le « Nord », quelles directions indiquent respectivement la gauche et la droite ?',
        'L\'Ouest à gauche et l\'Est à droite', ['L\'Est à gauche et l\'Ouest à droite', 'Le Sud à gauche et le Nord à droite', 'Le Nord à gauche et le Sud à droite'],
        'Mémo pour une carte standard : « Nord en haut, Sud en bas, Ouest à gauche, Est à droite ».', { mode: 'mc' });
    },
    function () { // T04 相反方向速答
      var pack = H.pick([['est', 'ouest'], ['ouest', 'est'], ['nord', 'sud'], ['sud', 'nord']]);
      return H.mkQ(1, 'Quelle est la direction opposée à « ' + pack[0] + ' » : quelle est la direction exactement opposée ?',
        pack[1], [pack[0], pack[0] === 'est' || pack[0] === 'ouest' ? 'nord' : 'est', pack[0] === 'est' || pack[0] === 'ouest' ? 'sud' : 'ouest'],
        'L\'est s\'oppose à l\'ouest et le sud au nord ; la direction opposée est donc : ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T05 兩步直線路線追蹤（由左上出發，附 SVG）
      var m = genMap3();
      // items[0] -> 向東 1 格 items[1] -> 向南 1 格 items[4]
      return H.mkQ(1, 'Regarde le plan : Léo part de « ' + m.items[0] + ' », avance de 1 case vers l\'est, puis de 1 case vers le sud. Où arrive-t-il ?',
        m.items[4], [m.items[1], m.items[3], m.items[5]],
        m.items[0] + ' → (vers l\'est) ' + m.items[1] + ' → (vers le sud) ' + m.items[4] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T06 兩步路線追蹤（由左下出發，附 SVG）
      var m = genMap3();
      // items[6] -> 向北 2 格 items[0] -> 向東 1 格 items[1]
      return H.mkQ(1, 'Regarde le plan : Chloé part de « ' + m.items[6] + ' », avance de 2 cases vers le nord, puis de 1 case vers l\'est. Où arrive-t-on ?',
        m.items[1], [m.items[0], m.items[4], m.items[2]],
        m.items[6] + ' : 2 cases vers le nord jusqu\'à ' + m.items[0] + ', puis 1 case vers l\'est jusqu\'à ' + m.items[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T07 選擇正確兩步路線（由左下到右上，附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Observe l\'image ci-contre. En partant de « ' + m.items[6] + ' » et en suivant les lignes du quadrillage (sans diagonale) pour atteindre « ' + m.items[2] + ' », quel itinéraire est correct ?',
        '2 cases vers l\'est, puis 2 cases vers le nord',
        ['2 cases vers l\'ouest, puis 2 cases vers le nord', '2 cases vers l\'est, puis 2 cases vers le sud', '1 case vers l\'est, puis 2 cases vers le nord'],
        m.items[6] + ' se trouve en bas à gauche et ' + m.items[2] + ' en haut à droite ; il faut donc avancer de 2 cases vers l\'est et de 2 cases vers le nord.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T08 指南針紅色指針永遠指向哪一方？
      return H.mkQ(1, 'Lorsqu\'on utilise une boussole à l\'extérieur pour s\'orienter, vers quelle direction pointe toujours l\'extrémité de l\'aiguille marquée « N » ?',
        'nord', ['sud', 'est', 'ouest'],
        'N signifie Nord, S signifie Sud, E signifie Est et W signifie Ouest (de l\'anglais West).', { mode: 'mc' });
    },
    function () { // T09 格數換算實際距離（每格 50 米）
      var stepM = H.pick([50, 100]), steps = H.ri(3, 5), dist = stepM * steps;
      return H.mkQ(1, 'Sur ce plan quadrillé, chaque case représente une distance réelle de ' + stepM + ' m. Chloé marche d\'abord 2 cases vers le nord, puis ' + (steps - 2) + ' cases vers l\'est. Quelle distance totale a-t-elle parcourue en mètres ?',
        dist + ' m', [(stepM * 2) + ' m', steps + ' m', (dist + stepM) + ' m'],
        'Total parcouru : ' + steps + ' cases : ' + stepM + ' × ' + steps + ' = ' + dist + ' m.', { mode: 'fill' });
    },
    function () { // T10 順時針四方向順序
      var pack = H.pick([['Nord', 'Est'], ['Est', 'Sud'], ['Sud', 'Ouest'], ['Ouest', 'Nord']]);
      return H.mkQ(1, 'Tu fais face au « ' + pack[0] + ' ». Après avoir tourné d\'un angle droit vers la droite, vers quelle direction fais-tu face maintenant ?',
        pack[1] + ' carré', [pack[0] + ' carré', pack[1] === 'Est' || pack[1] === 'Ouest' ? 'sud' : 'ouest', pack[1] === 'Est' ? 'ouest' : 'est'],
        'Tourner à droite = tourner de 90° dans le sens horaire (Nord → Est → Sud → Ouest → Nord), on passe donc de ' + pack[0] + ' à ' + pack[1] + '.', { mode: 'mc' });
    },
    function () { // T11 邊格讀圖：同豎列上下關係（附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Regarde le plan : dans quelle direction se trouve « ' + m.items[8] + ' » est, par rapport à « ' + m.items[2] + ' » ?',
        'sud', ['nord', 'est', 'ouest'],
        m.items[8] + ' Quel jour est entre ' + m.items[2] + ' (juste en dessous), donc au sud.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T12 邊格讀圖：同橫排左右關係（附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Regarde le plan : dans quelle direction se trouve « ' + m.items[3] + ' » est, par rapport à « ' + m.items[5] + ' » ?',
        'ouest', ['est', 'nord', 'sud'],
        m.items[3] + ' Quel jour est entre ' + m.items[5] + ' (juste à gauche), donc à l\'ouest.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 三步折返路線（先東後西抵消！附 SVG）
      var m = genMap3();
      // 從 items[0] 出發：向東 2 格(2) -> 向南 2 格(8) -> 向西 1 格(7)
      return H.mkQ(2, 'Observe l\'image ci-contre. Lucas part de « ' + m.items[0] + ' », avance de 2 cases vers l\'est, puis de 2 cases vers le sud, et enfin de 1 case vers l\'ouest. Où s\'arrête-t-il ?',
        m.items[7], [m.items[8], m.items[6], m.items[4]],
        m.items[0] + ' → (Est 2) ' + m.items[2] + ' → (Sud 2) ' + m.items[8] + ' → (Ouest 1) ' + m.items[7] + '。',
        { mode: 'mc', svg: m.svg, trap: 'Suivi d\'itinéraire en trois étapes avec changements de direction' });
    },
    function () { // T14 [陷阱] 倒推起點！（已知走法與終點，反推原本在哪裏！附 SVG）
      var m = genMap3();
      // 終點 items[5]，走法是「向東 1 格，再向南 1 格」-> 倒推：向北 1 格(2) -> 向西 1 格(1)！
      return H.mkQ(2, 'Observe l\'image ci-contre. Léo part d\'un certain lieu, avance de 1 case vers l\'est, puis de 1 case vers le sud, et arrive finalement à « ' + m.items[5] + ' ». De quel lieu était-il parti au départ ?',
        m.items[1], [m.items[8], m.items[4], m.items[2]],
        'Pour remonter à l\'envers, il faut inverser l\'ordre et les directions : depuis ' + m.items[5] + ', 1 case vers le nord jusqu\'à ' + m.items[2] + ', puis 1 case vers l\'ouest pour revenir au point de départ : ' + m.items[1] + '!',
        { mode: 'mc', svg: m.svg, trap: 'Retrouver le point de départ en inversant l\'ordre et les directions' });
    },
    function () { // T15 [陷阱] 回程路線描述（方向相反＋次序倒轉！）
      return H.mkQ(2, 'Pour aller à l\'école, Léo part de chez lui, marche d\'abord 300 m vers le nord, puis 200 m vers l\'est pour arriver à l\'école. Pour rentrer chez lui par le même chemin, comment doit-il marcher ?',
        'D\'abord 200 m vers l\'ouest, puis 300 m vers le sud',
        ['D\'abord 300 m vers le sud, puis 200 m vers l\'ouest', 'D\'abord 200 m vers l\'est, puis 300 m vers le nord', 'D\'abord 300 m vers l\'ouest, puis 200 m vers le sud'],
        'Pour revenir par le même chemin, il faut inverser l\'ordre des trajets et prendre la direction opposée à chaque étape : d\'abord 200 m vers l\'ouest, puis 300 m vers le sud !',
        { mode: 'mc', trap: 'Oubli d\'inverser l\'ordre des étapes au retour' });
    },
    function () { // T16 [陷阱] 參考點對調：「A 在 B 的東方 → B 在 A 的西方」
      var pl = H.pickTwo(H.PLACES);
      return H.mkQ(2, pl[0] + ' Quel jour est entre ' + pl[1] + ' (à 400 m plein sud). Où se trouve ' + pl[1] + ' Quel jour est entre ' + pl[0] + ' dans quelle direction ?',
        'Plein nord', ['Plein sud', 'Plein est', 'Plein ouest'],
        'En inversant le point de repère, on prend la direction opposée : ' + pl[1] + ' Quel jour est entre ' + pl[0] + ' (plein nord).',
        { mode: 'mc', trap: 'Inversion de la direction lors de l\'échange du point de repère' });
    },
    function () { // T17 [陷阱] 面向「南方」時，左面是「東方」！（容易搞反！）
      return H.mkQ(2, 'Quand tu es tourné face au « Sud », quelle direction se trouve à ta gauche ? (Attention à ne pas réciter bêtement « ouest à gauche, est à droite » !)',
        'est', ['ouest', 'nord', 'sud'],
        '« Ouest à gauche, est à droite » n\'est valable que face au Nord ! Face au Sud, tu as tourné de 180° : ta gauche devient l\'Est et ta droite devient l\'Ouest !',
        { mode: 'mc', trap: 'Erreur d\'appliquer « ouest à gauche, est à droite » en étant face au Sud' });
    },
    function () { // T18 [陷阱] 走一圈回到起點（缺少的最後一步！）
      return H.mkQ(2, 'Un robot part du point de départ, avance de 4 cases vers le nord, puis de 3 cases vers l\'est, et ensuite de 4 cases vers le sud. Pour revenir directement au point de départ, comment doit-il se déplacer à la fin ?',
        '3 cases vers l\'ouest', ['3 cases vers l\'est', '4 cases vers le sud', '4 cases vers le nord'],
        'Les 4 cases vers le nord et les 4 cases vers le sud s\'annulent. Il se trouve donc à 3 cases plein est du point de départ : il suffit d\'avancer de 3 cases vers l\'ouest pour y revenir !',
        { mode: 'mc', trap: 'Retour au point de départ après annulation des déplacements nord-sud' });
    },
    function () { // T19 [高階] 淨位移計算（東 500 m，西 200 m，現距起點多遠及方向）
      var e = 500, w = 200, net = e - w;
      return H.mkQ(3, '(Problème) Sur une promenade en bord de mer orientée d\'ouest en est, Gabriel part de l\'embarcadère, court d\'abord ' + e + ' m vers l\'est, puis fait demi-tour et court ' + w + ' m vers l\'ouest. À quelle distance de l\'embarcadère se trouve-t-il maintenant et de quel côté ?',
        'À ' + net + ' m de l\'embarcadère, à l\'est',
        ['À ' + (e + w) + ' m de l\'embarcadère, à l\'est', 'À ' + net + ' m de l\'embarcadère, à l\'ouest', 'À 200 m de l\'embarcadère, à l\'ouest'],
        'D\'abord ' + e + ' m vers l\'est, puis demi-tour sur ' + w + ' m vers l\'ouest : déplacement net = ' + e + ' − ' + w + ' = ' + net + ' m, toujours à l\'est de l\'embarcadère (attention : on demande la distance à l\'embarcadère, pas la distance totale courue de 700 m !).',
        { mode: 'mc', trap: 'Distinguer la distance au point de départ de la distance totale parcourue' });
    },
    function () { // T20 [高階] 四步路線找最短繞道距離（附 SVG，每格 40 m）
      var m = genMap3();
      return H.mkQ(3, '(Problème) Observe le plan ci-contre : 1 case adjacente représente 40 m (sans diagonale). Emma veut aller de « ' + m.items[0] + ' » et arrive à « ' + m.items[8] + ' », en passant d\'abord par « ' + m.items[4] + ' » pour récupérer un objet. Combien de cases au minimum doit-elle parcourir ? Quelle distance totale en mètres cela représente-t-il ?',
        'Au minimum 4 cases, soit 160 m', ['Au minimum 2 cases, soit 80 m', 'Au minimum 3 cases, soit 120 m', 'Au minimum 5 cases, soit 200 m'],
        'Du coin en haut à gauche jusqu\'au centre, il faut au minimum 2 cases (1 Est, 1 Sud), puis du centre jusqu\'en bas à droite au minimum 2 cases (1 Est, 1 Sud), soit 4 cases au total = 4 × 40 = 160 m.',
        { mode: 'word', svg: m.svg, trap: 'Calcul du plus court chemin sur quadrillage et conversion en mètres' });
    }
  ];

  // =========================================================================
  // 17. MATH-P3-17-BARCHART：棒形圖（一）：一格代表 1、2、5 及半格讀數（20 種題型）
  // =========================================================================
  function genBar3(step, halfIdx) {
    var cats = H.pickN(['pomme', 'orange', 'banane', 'raisin', 'la pastèque', 'Mangue'], 4);
    var mults = H.shuffle([2, 3, 4, 5]);
    var vals = mults.map(function (m) { return m * step; });
    if (halfIdx != null && step === 2) vals[halfIdx] = vals[halfIdx] - 1; // 半格 = 1！
    var yMax = step * 6;
    return { cats: cats, vals: vals, yMax: yMax, step: step, svg: H.SVG3.barSmall(cats, vals, yMax, step, 'Effectif', false) };
  }

  B.P3['MATH-P3-17-BARCHART'] = [
    function () { // T01 讀取一格代表 1 的棒形圖（SVG）
      var b = genBar3(1, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Observe le diagramme en bâtons ci-contre (1 graduation représente 1 élève). Combien d\'élèves préfèrent « ' + b.cats[idx] + ' » ?',
        b.vals[idx] + ' personnes', [(b.vals[idx] + 1) + ' personnes', (b.vals[idx] - 1) + ' personnes', (b.vals[idx] * 2) + ' personnes'],
        b.cats[idx] + ': la hauteur du bâton correspond à ' + b.vals[idx] + ' élèves.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T02 讀取一格代表 2 的棒形圖（SVG）
      var b = genBar3(2, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Observe le diagramme en bâtons ci-contre (1 graduation représente 2 élèves). Combien d\'élèves aiment « ' + b.cats[idx] + ' » ?',
        b.vals[idx] + ' personnes', [(b.vals[idx] / 2) + ' personnes', (b.vals[idx] + 2) + ' personnes', (b.vals[idx] - 2) + ' personnes'],
        'Sur l\'axe vertical, 1 graduation représente 2 élèves ; ' + b.cats[idx] + ' compte ' + (b.vals[idx] / 2) + ' graduations = ' + b.vals[idx] + ' élèves.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T03 讀取一格代表 5 的棒形圖（SVG）
      var b = genBar3(5, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Observe le diagramme en bâtons ci-contre (1 graduation représente 5 élèves). Combien d\'élèves aiment « ' + b.cats[idx] + ' » ?',
        b.vals[idx] + ' personnes', [(b.vals[idx] / 5) + ' personnes', (b.vals[idx] + 5) + ' personnes', (b.vals[idx] - 5) + ' personnes'],
        '1 graduation représente 5 élèves ; ainsi, ' + b.cats[idx] + ' compte ' + b.vals[idx] + ' élèves.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T04 判斷縱軸每 1 格代表幾個單位（SVG）
      var step = H.pick([1, 2, 5]), b = genBar3(step, null);
      return H.mkQ(1, 'Observe le diagramme en bâtons ci-contre. Combien d\'élèves représente « 1 graduation » sur l\'axe vertical ?',
        step + ' personnes', [step === 1 ? '2 personnes' : '1 élève', step === 5 ? '10 élèves' : '5 élèves', (step * 4) + ' personnes'],
        'Sur l\'axe vertical, le passage de 0 à la première ligne est ' + step + '; chaque graduation représente donc ' + step + ' élèves.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T05 找出最受歡迎的項目（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mx = Math.max.apply(null, b.vals), idx = b.vals.indexOf(mx);
      return H.mkQ(1, 'D\'après le diagramme ci-contre, quel fruit est le plus apprécié des élèves ?',
        b.cats[idx], b.cats.filter(function (_, i) { return i !== idx; }),
        b.cats[idx] + ' a le bâton le plus haut (' + mx + ' élèves), c\'est donc le plus apprécié.',
        { mode: 'mc', svg: b.svg });
    },
    function () { // T06 找出最少人選擇的項目（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mn = Math.min.apply(null, b.vals), idx = b.vals.indexOf(mn);
      return H.mkQ(1, 'D\'après le diagramme ci-contre, quel fruit a été le moins choisi par les élèves ?',
        b.cats[idx], b.cats.filter(function (_, i) { return i !== idx; }),
        b.cats[idx] + ' a le bâton le plus bas (' + mn + ' élèves).',
        { mode: 'mc', svg: b.svg });
    },
    function () { // T07 計算四組受訪總人數（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var tot = b.vals.reduce(function (a, c) { return a + c; }, 0);
      return H.mkQ(1, 'D\'après le diagramme ci-contre, combien d\'élèves ont été interrogés au total lors de cette enquête ?',
        tot + ' enfants', [(tot - b.vals[0]) + ' enfants', (tot + step) + ' enfants', (tot / step) + ' enfants'],
        'En additionnant les effectifs des quatre groupes : ' + b.vals.join(' + ') + ' = ' + tot + ' élèves.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T08 最多與最少相差人數（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mx = Math.max.apply(null, b.vals), mn = Math.min.apply(null, b.vals);
      return H.mkQ(1, 'D\'après le graphique, quelle est la différence entre le nombre d\'élèves qui aiment le fruit le plus populaire et le moins populaire ?',
        (mx - mn) + ' personnes', [(mx + mn) + ' personnes', mx + ' personnes', ((mx - mn) / step) + ' personnes'],
        mx + ' − ' + mn + ' = ' + (mx - mn) + ' élèves.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T09 某數據需要畫多少格（一格代表 5）
      var grids = H.ri(3, 8), val = grids * 5;
      return H.mkQ(1, 'Sur un diagramme en barres où « 1 carreau représente 5 livres », pour représenter ' + val + ' livres d\'histoires, combien de carreaux la barre doit-elle mesurer ?',
        grids + ' intervalles', [val + ' intervalles', (grids + 1) + ' intervalles', (grids * 2) + ' intervalles'],
        val + ' ÷ 5 = ' + grids + ' intervalles.', { mode: 'fill' });
    },
    function () { // T10 兩指定類別合共（SVG）
      var b = genBar3(5, null), sum = b.vals[0] + b.vals[1];
      return H.mkQ(1, 'D\'après le graphique, pour « ' + b.cats[0] + ' » et « ' + b.cats[1] + ' », combien d\'élèves les aiment au total ?',
        sum + ' personnes', [Math.abs(b.vals[0] - b.vals[1]) + ' personnes', (sum + 5) + ' personnes', (b.vals[2] + b.vals[3]) + ' personnes'],
        b.vals[0] + ' + ' + b.vals[1] + ' = ' + sum + ' élèves.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T11 棒形圖必備要素常識
      return H.mkQ(1, 'Pour réaliser un diagramme en barres complet, il faut inclure un titre, les noms des catégories et les graduations de l\'axe vertical. De plus, quelle doit être la « largeur » de chaque barre ?',
        'Chaque barre doit avoir la même largeur, et l\'espacement entre les barres doit aussi être égal',
        ['La barre avec le plus de personnes doit être dessinée plus large', 'On peut dessiner librement différentes largeurs', 'Un diagramme en barres n\'a pas besoin de titre'],
        'Un diagramme en barres ne peut utiliser que la « longueur (hauteur) » pour représenter les valeurs ; la largeur des barres et l\'espacement doivent être uniformes pour ne pas induire le lecteur en erreur.', { mode: 'mc' });
    },
    function () { // T12 倍數比較（甲是乙的 2 倍，SVG）
      var cats = ['Un ballon de basket', 'ballon de foot', 'Natation', 'Athlétisme'];
      var vals = [10, 20, 15, 25];
      return H.mkQ(1, 'Observe le graphique ci-joint. Combien de fois plus d\'élèves participent au « football » qu\'au « basket-ball » ?',
        '2 fois', ['10 fois', '3 fois', '4 fois'],
        'Football : 20 élèves ÷ Basket-ball : 10 élèves = 2 fois.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 30, 5, 'Effectif', false) });
    },
    function () { // T13 [陷阱] 一格代表 2 的「半格讀數」（無柱頂數字！附 SVG）
      var cats = ['lundi', 'mardi', 'mercredi', 'jeudi'];
      var vals = [4, 7, 6, 9]; // 7 和 9 是半格！
      var idx = H.pick([1, 3]);
      return H.mkQ(2, 'Observe le diagramme en barres ci-joint (1 carreau sur l\'axe vertical représente 2 livres, sans nombre au sommet des barres). La barre « ' + cats[idx] + ' » s\'arrête juste au milieu entre deux lignes (un demi-carreau). Combien de livres empruntés cela représente-t-il ?',
        vals[idx] + ' livre(s)', [(vals[idx] - 1) + ' livre(s)', (vals[idx] + 1) + ' livre(s)', ((vals[idx] - 1) / 2) + ' livre(s)'],
        '1 carreau représente 2 livres, donc « un demi-carreau » représente 1 livre ! ' + cats[idx] + ' Hauteur ' + ((vals[idx] - 1) / 2) + ' carreaux et demi = ' + vals[idx] + ' livre(s).',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Nombre de livres', true), trap: 'Lecture d\'un demi-carreau quand 1 carreau vaut 2' });
    },
    function () { // T14 [陷阱] 問「畫多少格」而非「有多少人」（反問格數！一格代表 2）
      var val = H.pick([7, 9, 11, 13]);
      var whole = Math.floor(val / 2);
      return H.mkQ(2, 'Sur un diagramme en barres où « 1 carreau représente 2 personnes », pour représenter ' + val + ' personnes, de combien de carreaux de haut doit-on dessiner la barre ?',
        whole + ' carreaux et demi', [val + ' intervalles', (whole + 1) + ' intervalles', whole + ' intervalles'],
        val + ' ÷ 2 = ' + whole + ' carreaux et il reste 1 personne ; 1 personne occupe un demi-carreau, donc il faut dessiner ' + whole + ' carreaux et demi !',
        { mode: 'mc', trap: 'Un nombre impair nécessite un demi-carreau quand 1 carreau vaut 2' });
    },
    function () { // T15 [陷阱] 「某項再加 N 人就跟最多的一樣多」（SVG）
      var cats = ['Dessin', 'Calligraphie', 'Jeu de go', 'Chant'];
      var vals = [10, 25, 15, 20];
      return H.mkQ(2, 'D\'après le graphique ci-joint, combien d\'élèves faut-il ajouter au club de « dessin » pour qu\'il ait autant d\'élèves que le club le plus populaire ?',
        '15 élèves', ['10 élèves', '25 élèves', '35 élèves'],
        'Le maximum est en calligraphie avec 25 élèves, et le dessin en compte 10 ; il faut ajouter 25 - 10 = 15 élèves.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 30, 5, 'Effectif', false), trap: 'Compléter l\'écart jusqu\'au groupe maximal' });
    },
    function () { // T16 [陷阱] 兩組之和與另一組比較（甲＋乙比丙多多少，SVG）
      var cats = ['Rouge', 'Bleu', 'Jaune', 'Vert'];
      var vals = [15, 10, 20, 5];
      return H.mkQ(2, 'D\'après le graphique ci-joint, combien d\'élèves de plus aiment « le rouge et le bleu » ensemble par rapport à ceux qui aiment « le jaune » ?',
        '5 élèves', ['25 élèves', '10 élèves', '15 élèves'],
        'Rouge + Bleu = 15 + 10 = 25 élèves ; c\'est 25 - 20 = 5 élèves de plus que le jaune (20 élèves).',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Effectif', false), trap: 'Lecture de graphique en deux étapes : additionner puis soustraire' });
    },
    function () { // T17 [陷阱] 一格代表 2 時，誤把「格數」當「人數」相加！（無柱頂數字，SVG）
      var cats = ['bus', 'Métro', 'minibus', 'À pied'];
      var vals = [6, 10, 4, 8]; // 總人數 = 28（格數共 14）
      return H.mkQ(2, 'Observe le diagramme en barres ci-joint (1 carreau sur l\'axe vertical représente 2 élèves). Combien d\'élèves ont été recensés 【au total】 pour les quatre moyens de transport ? (Attention : chaque carreau représente 2 élèves !)',
        '28 élèves', ['14 élèves', '24 élèves', '30 élèves'],
        'Les effectifs de chaque groupe sont 6 + 10 + 4 + 8 = 28 élèves (ne compte surtout pas seulement les carreaux 3 + 5 + 2 + 4 = 14 !).',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Effectif', true), trap: 'Oublier qu\'un carreau vaut 2 et compter directement les carreaux' });
    },
    function () { // T18 [陷阱] 條件篩選（超過 12 人共有幾組？合共幾人？SVG）
      var cats = ['3A', '3B', '3C', '3D'];
      var vals = [10, 15, 20, 10];
      return H.mkQ(2, 'D\'après le graphique ci-joint, combien de livres ont emprunté au total les classes qui ont emprunté 【plus de 12 livres】 ?',
        '35 livres', ['55 livres', '20 livres', '25 livres'],
        'Les classes dépassant 12 livres sont 3B (15) et 3C (20), soit au total 15 + 20 = 35 livres.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Nombre de livres', false), trap: 'Filtrer selon une condition puis additionner' });
    },
    function () { // T19 [高階] 棒形圖結合單價計算總收入（列式應用題，SVG）
      var cats = ['tartelette aux œufs', 'Brioche ananas', 'Brioche coco', 'Pain à la saucisse'];
      var vals = [20, 15, 10, 15]; // 總計 60 個
      var p = H.pick([6, 8, 9]), tot = 60 * p;
      return H.mkQ(3, '(Problème avec calcul) Le graphique ci-joint montre le nombre de quatre sortes de pains vendus en une heure dans une boulangerie. Chaque pain coûte ' + p + ' €. Quelle somme totale la boulangerie a-t-elle reçue en une heure ?',
        tot + ' €', [(20 * p) + ' €', (60 + p) + ' €', ((60 - 10) * p) + ' €'],
        'Nombre total = 20 + 15 + 10 + 15 = 60 pains ; recette totale = 60 × ' + p + ' = ' + tot + ' €.',
        { mode: 'word', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Quantité', false), trap: 'Lire le graphique, calculer le total puis multiplier par le prix unitaire' });
    },
    function () { // T20 [高階] 已知全班總人數反推漏畫一組的格數（列式應用題，SVG）
      var cats = ['Printemps', 'Été', 'Automne'];
      var vals = [6, 10, 8]; // 總 24，全班 32 -> 冬天 8 人（4 格）
      var totalClass = 34, winter = totalClass - 24; // 10 人 = 5 格
      return H.mkQ(3, '(Problème avec calcul) La classe de 3A compte ' + totalClass + ' élèves au total ; chacun choisit une seule saison préférée. Le graphique ci-joint montre les effectifs pour le printemps, l\'été et l\'automne (1 carreau représente 2 élèves). Combien d\'élèves ont choisi « l\'hiver » ? De combien de carreaux de haut faut-il dessiner sa barre ?',
        winter + ' élèves, dessiner ' + (winter / 2) + ' intervalles',
        [winter + ' élèves, dessiner ' + winter + ' intervalles', '8 élèves, dessiner 4 carreaux', '12 élèves, dessiner 6 carreaux'],
        'Printemps + Été + Automne = 6 + 10 + 8 = 24 élèves ; Hiver = ' + totalClass + ' − 24 = ' + winter + ' élèves ; comme 1 carreau représente 2 élèves, il faut dessiner ' + winter + ' ÷ 2 = ' + (winter / 2) + ' carreaux !',
        { mode: 'word', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Effectif', false), trap: 'Trouver l\'effectif manquant puis convertir en nombre de carreaux' });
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
  B["P3"] = B["P3"] || {};
  var ADDON = {"MATH-P3-01-NUM5D":[[1,"Écris « 60028 » en lettres : ______","soixante mille vingt-huit",[],"Le chiffre des dizaines de mille est 6 (soixante mille), les chiffres des milliers et des centaines sont tous deux 0, et les chiffres des dizaines et des unités forment vingt-huit ; on le lit donc « soixante mille vingt-huit ». | Note de correction : Toute faute d'orthographe ou l'ajout incorrect de « et » entraîne 0 point.","fill","Lire et écrire des nombres comportant des zéros internes consécutifs",null],[1,"Écris « quatre-vingt-treize mille quarante » en chiffres : ______","93040",[],"9 au rang des dizaines de mille, 3 au rang des milliers, 0 au rang des centaines, 4 au rang des dizaines et 0 au rang des unités donnent 93040. | Note de correction : 0 point si un seul chiffre est faux.","fill","Zéros internes et zéro final lors de l'écriture en chiffres",null],[1,"Dans le nombre « 74815 » : (a) le chiffre « 4 » occupe le rang des ______ ; (b) le chiffre « 7 » vaut ______.","(a) milliers ; (b) 70000",[],"De droite à gauche, les rangs sont les unités, les dizaines, les centaines, les milliers et les dizaines de mille. « 4 » occupe le rang des milliers ; « 7 » occupe le rang des dizaines de mille et vaut 70000. | Note de correction : Pour (b), écrire « dizaines de mille » au lieu de « 70000 » entraîne 0 point.","fill","Distinguer le nom du rang de la valeur de position",null],[1,"Lequel des nombres suivants a « 8 » au rang des dizaines de mille et « 0 » au rang des centaines ?","83045",["80345","38045","83405"],"83045 a 8 au rang des dizaines de mille et 0 au rang des centaines ; 80345 a 0 au rang des milliers ; 38045 a 3 au rang des dizaines de mille ; 83405 a 0 au rang des dizaines. | Note de correction : Attribuer les points pour 83045.","mc","Filtrer des nombres selon deux conditions de valeur de position",null],[1,"Range les nombres suivants par ordre croissant (tout doit être exact) : 76420, 9986, 76240, 78015","9986 < 76240 < 76420 < 78015",[],"Compare d'abord le nombre de chiffres : le nombre à 4 chiffres 9986 est le plus petit. Compare ensuite les chiffres des milliers et des centaines des trois nombres à 5 chiffres : 76240 < 76420 < 78015. | Note de correction : Tout doit être exact ; une erreur fréquente consiste à ne regarder que le premier chiffre « 9 » et à placer 9986 comme le plus grand.","fill","Nombre à 4 chiffres comme piège dans le classement à 5 chiffres ; tout ou rien",null],[1,"Lis le boulier et écris le nombre représenté :\n(a) En chiffres : ______ ; (b) En lettres : ______.","(a) 40520 ; (b) quarante mille cinq cent vingt",[],"Dizaines de mille : 4, milliers : 0, centaines : 5, dizaines : 2, unités : 0, ce qui donne 40520 et se lit « quarante mille cinq cent vingt ». | Note de correction : (a) et (b) valent chacun la moitié des points.","fill","Zéros marqueurs de place sur un boulier à 5 colonnes",{"kind":"abacus_5col","columns":["DM","M","C","D","U"],"beads":[4,0,5,2,0]}],[2,"Compte à rebours selon la suite et complète les cases : 50002, 50001, 50000, ______, ______, ______","49999, 49998, 49997",[],"Soustrais 1 à chaque étape ; 50000 moins 1 franchit le rang des dizaines de mille pour donner 49999, suivi de 49998 et 49997. | Note de correction : Tout doit être exact ; les erreurs courantes incluent 59999 ou 4999.","fill","Compter à rebours en franchissant les dizaines de mille / milliers avec retenue",null],[2,"Utilise les cartes-chiffres « 0, 3, 5, 7, 8 » une seule fois chacune pour former le plus petit nombre pair à 5 chiffres : ______","30578",[],"Le chiffre des dizaines de mille ne peut pas être 0, on choisit donc le plus petit chiffre non nul, 3. Le chiffre des unités doit être pair : placer 0 aux unités donne 35780, qui est plus grand que de placer 8 aux unités et 0 aux milliers pour obtenir 30578. | Note de correction : Écrire 35780 ou 03578 entraîne 0 point.","fill","0 ne peut pas être aux dizaines de mille ; contrainte du chiffre des unités pair",null],[2,"Utilise les cartes-chiffres « 0, 2, 4, 6, 9 » pour former un nombre impair à 5 chiffres supérieur à 60000 et inférieur à 62000 : ______","60249 (ou 60429)",[],"Pour être supérieur à 60000 et inférieur à 62000, le chiffre des dizaines de mille doit être 6 et celui des milliers doit être 0. Pour former un nombre impair à 5 chiffres, le chiffre des unités doit être le seul chiffre impair, 9. Les chiffres restants 2 et 4 vont aux centaines et aux dizaines, ce qui donne 60249 ou 60429. | Note de correction : Attribuer les points pour 60249 ou 60429.","fill","Contrainte d'intervalle combinée à la contrainte de nombre impair",null],[3,"Des triangles équilatéraux reliés sont formés avec des allumettes : la Figure 1 utilise 3 allumettes, la Figure 2 utilise 5 allumettes, la Figure 3 utilise 7 allumettes et la Figure 4 utilise 9 allumettes. Selon cette suite, la Figure 8 nécessite ______ allumettes au total.","17",[],"Chaque triangle supplémentaire ne nécessite que 2 allumettes de plus (en partageant 1 côté). La Figure n nécessite 2 × n + 1 allumettes, donc la Figure 8 nécessite 2 × 8 + 1 = 17 allumettes. | Note de correction : Répondre 3 × 8 = 24 entraîne 0 point.","fill","Raisonnement sur une suite numérique avec côtés partagés",{"kind":"matchstick_triangles","figures":[1,2,3,4],"sticksPerFig":[3,5,7,9]}],[1,"Complète les blancs avec les nombres qui conviennent : 42059 = 40000 + ______ + 50 + ______","2000, 9",[],"42059 est composé de 4 dizaines de mille, 2 milliers, 5 dizaines et 9 unités ; les nombres manquants sont donc 2000 et 9. | Note de correction : 1 point par case.","fill","Décomposition d'un nombre à 5 chiffres",null],[2,"Utilise les cartes-chiffres « 0, 2, 4, 7, 9 » une seule fois chacune pour former le plus grand nombre impair à 5 chiffres : ______","94207",[],"Pour obtenir le plus grand nombre possible, place le plus grand chiffre 9 au rang des dizaines de mille. Comme le chiffre des unités doit être impair, réserve le plus petit chiffre impair 7 pour les unités, puis range 4, 2, 0 du plus grand au plus petit aux milliers, centaines et dizaines pour obtenir 94207. | Note de correction : Écrire 74209 ou ignorer la condition d'imparité (97420) entraîne 0 point.","fill","Former le plus grand nombre impair à 5 chiffres à partir de cinq cartes",null]],"MATH-P3-02-EST4D":[[1,"3867 + 2594 = ?","6461",[],"Additionne colonne par colonne en partant des unités avec retenue : 3867 + 2594 = 6461. | Note de correction : Attribuer les points pour la bonne réponse.","fill","Addition à 4 chiffres avec retenues consécutives",null],[1,"5003 - 1768 = ?","3235",[],"Soustrais avec emprunts consécutifs à travers les zéros : 5003 - 1768 = 3235. | Note de correction : Attribuer les points pour la bonne réponse ; les élèves oublient souvent de diminuer les centaines et les dizaines après l'emprunt.","fill","Soustraction à travers des zéros internes consécutifs",null],[1,"1425 - 678 - 349 = ?","398",[],"Calcule de gauche à droite : 1425 - 678 = 747 ; 747 - 349 = 398. | Note de correction : Attribuer les points pour la bonne réponse.","fill","Soustractions successives avec emprunt",null]],"MATH-P3-03-MUL1":[[1,"408 × 7 = ?","2856",[],"Unités : 8 × 7 = 56 (retenue 5) ; dizaines : 0 × 7 + 5 = 5 ; centaines : 4 × 7 = 28, ce qui donne 2856. | Note de correction : Attribuer les points pour la bonne réponse.","fill","Multiplication d'un nombre à 3 chiffres comportant un zéro interne par 1 chiffre",null],[1,"7000 × 6 = ?","42000",[],"7 × 6 = 42, puis ajoute 3 zéros pour obtenir 42000. | Note de correction : Des zéros manquants ou en trop entraînent 0 point.","fill","Multiplier un multiple de 1000 par un nombre à 1 chiffre",null]],"MATH-P3-04-DIV1":[[1,"856 ÷ 8 = ?","107",[],"Centaines : 8 ÷ 8 = 1 ; dizaines : 5 ne se divise pas par 8, on écrit donc 0 ; 56 ÷ 8 = 7. Le quotient est 107. | Note de correction : L'erreur courante 17 (omettre le 0 aux dizaines) entraîne 0 point.","fill","Oubli du zéro interne dans le quotient",null],[1,"619 ÷ 6 = ? (Donne le quotient et le reste)","103 … 1",[],"600 ÷ 6 = 100 ; 19 ÷ 6 = 3 reste 1, donc 619 ÷ 6 = 103 … 1. | Note de correction : Le quotient et le reste doivent tous deux être exacts ; omettre le 0 dans le quotient (13 … 1) entraîne 0 point.","fill","Écriture d'une division avec reste",null],[2,"Laquelle des divisions suivantes n'a « aucun reste » ?","512 ÷ 8",["314 ÷ 5","429 ÷ 4","265 ÷ 3"],"512 ÷ 8 = 64 (division exacte) ; 314 ÷ 5 a pour reste 4 ; 429 ÷ 4 a pour reste 1 ; 265 ÷ 3 a pour reste 1. | Note de correction : Attribuer les points pour 512 ÷ 8.","mc","Vérifier la divisibilité et un reste nul",null],[3,"Dans la division « ★ ÷ 7 = 28 … ▲ », si le reste ▲ est le plus grand nombre entier possible, alors le dividende ★ = ______.","202",[],"Le reste doit être inférieur au diviseur 7, donc le plus grand reste est ▲ = 6. Le dividende est ★ = 28 × 7 + 6 = 196 + 6 = 202. | Note de correction : Utiliser 7 comme reste pour obtenir 203 entraîne 0 point.","fill","Trouver le plus grand dividende en utilisant reste < diviseur",null],[2,"Chaque page d'un album de timbres peut contenir au maximum 8 timbres. Anson veut ranger tous ses 139 timbres dans l'album. De combien de pages a-t-il besoin au minimum ? (Écris le calcul en ligne, la réponse et la phrase-réponse)","18 pages",[],"139 ÷ 8 = 17 (pages) … 3 (timbres)\nLes 3 timbres restants nécessitent encore 1 page supplémentaire : 17 + 1 = 18 (pages)\nIl a besoin d'au moins 18 pages. | Note de correction : Calcul en ligne 139 ÷ 8 = 17 … 3 (1 point), ajout d'1 page et phrase-réponse pour 18 pages (2 points) ; répondre seulement 17 pages fait perdre les points de réponse.","word","Logique du reste : arrondir à l'entier supérieur (au minimum)",null],[2,"Une professeure de bricolage coupe un ruban de 1 m en petits morceaux de 8 cm chacun. Elle peut couper au maximum ______ morceaux, et il reste ______ cm de ruban.","12, 4",[],"Convertis d'abord dans la même unité : 1 m = 100 cm ; 100 ÷ 8 = 12 (morceaux) … 4 (cm). Les 4 cm restants ne suffisent pas pour faire un autre morceau. | Note de correction : Tout doit être exact ; oublier de convertir 1 m en 100 cm est une erreur fréquente.","fill","Logique du reste : arrondir à l'entier inférieur avec conversion d'unités (m en cm)",null],[3,"La professeure d'arts visuels dispose de 189 crayons de couleur. Après les avoir répartis équitablement entre 8 groupes, elle donne tous les crayons de couleur restants au Groupe 1. Combien de crayons de couleur le Groupe 1 a-t-il au total ? ______","28",[],"189 ÷ 8 = 23 (crayons) … 5 (crayons). Le Groupe 1 reçoit 23 crayons plus les 5 crayons restants : 23 + 5 = 28 crayons. | Note de correction : Donner seulement le quotient 23 ou le reste 5 entraîne 0 point.","fill","Logique du reste : donner tous les restes à un seul groupe",null],[1,"Un arboriculteur emballe 144 poires dans des sachets de 6 poires chacun, puis met 4 sachets dans chaque carton. De combien de cartons l'arboriculteur a-t-il besoin au total ? (Écris le calcul en ligne, la réponse et la phrase-réponse)","6 cartons",[],"Nombre de cartons nécessaires : 144 ÷ 6 ÷ 4 = 24 ÷ 4 = 6 (cartons)\nL'arboriculteur a besoin de 6 cartons au total. | Note de correction : 144 ÷ 6 ÷ 4 ou 144 ÷ (6 × 4) sont acceptés ; un calcul en ligne incorrect entraîne 0 point.","word","Conditionnement en deux étapes avec divisions successives",null],[2,"Un stand de kermesse propose un « tarif groupe de 4 pour $76 ». Jayden et 3 camarades de classe jouent ensemble au jeu. En moyenne, chaque personne doit payer $______.","19",[],"Jayden et 3 camarades font 1 + 3 = 4 personnes au total, ce qui correspond à l'offre groupe de 4 : 76 ÷ 4 = $19. | Note de correction : Diviser par 3 entraîne 0 point.","fill","Quantité cachée : le protagoniste plus 3 amis",null]],"MATH-P3-05-MIXEDOPS":[[1,"620 - 48 × 9 = ?","188",[],"Multiplie avant de soustraire : 48 × 9 = 432 ; 620 - 432 = 188. | Note de correction : Calculer de gauche à droite comme (620 - 48) × 9 entraîne 0 point.","fill","Priorité des opérations : multiplication avant soustraction",null],[1,"850 - 7 × (134 - 58) = ?","318",[],"Calcule d'abord entre parenthèses : 134 - 58 = 76 ; puis multiplie : 7 × 76 = 532 ; enfin soustrais : 850 - 532 = 318. | Note de correction : Attribuer les points pour la bonne réponse.","fill","Les parenthèses d'abord, puis la multiplication",null],[2,"2348 - 3000 + 852 = ?","200",[],"Réorganise les termes avec leurs signes d'opération pour additionner avant de soustraire : (2348 + 852) - 3000 = 3200 - 3000 = 200. | Note de correction : Les nombres négatifs ne sont pas enseignés en 3e année primaire (P3) ; regroupe les deux termes à additionner avant de soustraire 3000.","fill","Réorganiser les termes avec leurs signes pour éviter les valeurs intermédiaires négatives",null],[2,"36 × 7 + 64 × 7 = ?","700",[],"Mets en facteur le multiplicateur commun 7 : (36 + 64) × 7 = 100 × 7 = 700. | Note de correction : Attribuer les points pour la bonne réponse.","fill","Utiliser la distributivité pour former un nombre rond",null],[1,"Une tablette coûte $4280. Kelvin a économisé $1895 et sa petite sœur a économisé $1460. S'ils réunissent leurs économies pour acheter cette tablette, combien d'argent leur manque-t-il encore ? (Utilise obligatoirement des parenthèses pour écrire une expression combinée)","$925",[],"Somme encore nécessaire : 4280 - (1895 + 1460) = 4280 - 3355 = 925 (dollars)\nIl leur manque encore $925. | Note de correction : La question exige des parenthèses ; écrire des soustractions successives sans parenthèses fait perdre les points de méthode selon les critères de notation.","word","Parenthèses obligatoires ; trouver la somme manquante après mise en commun des économies",null],[2,"Des chaussures de sport coûtaient à l'origine $385 la paire et sont maintenant en solde à $298 la paire. L'équipe de basket-ball achète 6 paires de chaussures de sport. Combien économise-t-elle au total ? (Utilise obligatoirement des parenthèses pour écrire l'expression)","$522",[],"Montant total économisé : (385 - 298) × 6 = 87 × 6 = 522 (dollars)\nCela coûte $522 de moins au total. | Note de correction : Expression (385 - 298) × 6 (1 point), calcul et phrase-réponse (2 points) ; calculer le prix soldé total 298 × 6 entraîne 0 point.","word","Différence de prix multipliée par la quantité (combien de moins) ; parenthèses obligatoires",null],[1,"Une tasse en céramique coûte $58. Une bouilloire électrique coûte $45 de moins que 4 tasses en céramique. Combien coûte la bouilloire électrique ?","$187",[],"Prix de la bouilloire électrique : 58 × 4 - 45 = 232 - 45 = 187 (dollars)\nLa bouilloire électrique coûte $187. | Note de correction : Attribuer les points pour l'expression et la réponse exactes.","word","Multiplication et soustraction mixtes (multiple moins différence)",null],[2,"Une caisse d'oranges contient 54 oranges, soit 38 de plus qu'une caisse de melons miel. Un magasin de fruits achète 7 caisses de melons miel. Combien y a-t-il de melons miel au total ?","112",["266","378","644"],"Une caisse d'oranges en a 38 de plus qu'une caisse de melons miel, donc une caisse de melons miel en a moins : 54 - 38 = 16 melons. 7 caisses contiennent 16 × 7 = 112 melons. | Note de correction : Attribuer les points pour 112 ; le distracteur 644 = (54 + 38) × 7 teste le piège « voir 'de plus', additionner tout de suite ».","mc","Comparaison inversée combinée à une multiplication",null],[1,"Une salle polyvalente scolaire est divisée en 5 sections, avec 125 places dans chaque section. Lors de la Journée des parents, il reste 48 places vides dans la salle. Combien y a-t-il de parents dans la salle ?","577 parents",[],"Nombre de parents : 125 × 5 - 48 = 625 - 48 = 577 (parents)\nIl y a 577 parents dans la salle. | Note de correction : Attribuer les points pour l'expression, la réponse et l'unité exactes.","word","Multiplier puis soustraire pour trouver le nombre de places occupées",null],[2,"Une petite voiture coûte $95, soit $25 de moins qu'une peluche. Une boutique de cadeaux vend en moyenne 5 peluches par jour. Combien la boutique encaisse-t-elle en vendant des peluches en une semaine ? $______","4200",[],"Une petite voiture coûte $25 de moins qu'une peluche, donc une peluche coûte plus cher : 95 + 25 = $120. Il y a 7 jours dans une semaine, donc la recette totale est de 120 × 5 × 7 = $4200. | Note de correction : Les erreurs courantes consistent à calculer 95 - 25 ou à oublier qu'une semaine compte 7 jours.","fill","Comparaison inversée plus quantité cachée (7 jours dans une semaine)",null],[3,"Si ♥ - 18 + 35 = 82, que vaut ♥ ?","65",["47","99","135"],"Remonte à l'envers : 82 - 35 = 47 ; 47 + 18 = 65. Vérification : 65 - 18 + 35 = 47 + 35 = 82. | Note de correction : Attribuer les points pour 65.","mc","Raisonner à rebours pour résoudre une équation à symbole",null],[3,"Les sodas coûtent $9 la canette dans une supérette, avec une promotion « 3 achetées, 1 gratuite ». Papa veut obtenir 12 canettes de soda. Quel est le montant minimum qu'il doit payer ? $______","81",[],"Chaque lot « 3 achetées, 1 gratuite » donne 4 canettes. 12 ÷ 4 = 3 lots, et Papa ne paie que 3 canettes par lot, il paie donc pour 3 × 3 = 9 canettes : 9 × 9 = $81. | Note de correction : Répondre 9 × 12 = 108 ou ne soustraire qu'1 canette (99) entraîne 0 point.","fill","Logique de regroupement pour les promotions « N achetés, 1 gratuit »",null],[1,"(145 + 55) × 6 = ?","1200",[],"Calcule d'abord entre parenthèses : 145 + 55 = 200 ; puis multiplie par 6 : 200 × 6 = 1200. | Note de correction : Attribuer les points pour la bonne réponse.","fill","Addition entre parenthèses suivie d'une multiplication par 1 chiffre",null],[1,"1800 - (1120 + 295) = ?","385",[],"Calcule d'abord entre parenthèses : 1120 + 295 = 1415 ; puis soustrais : 1800 - 1415 = 385. | Note de correction : Attribuer les points pour la bonne réponse.","fill","Soustraction avec parenthèses calculées en premier",null],[1,"Chaque carton de biscuits contient 8 boîtes, et chaque boîte contient 15 biscuits. Un supermarché achète 5 cartons de biscuits. Combien y a-t-il de biscuits au total ?","600 biscuits",[],"Nombre total de biscuits : 15 × 8 × 5 = 15 × 40 = 600 (biscuits)\nIl y a 600 biscuits au total. | Note de correction : Attribuer les points pour l'expression exacte ; regrouper 8 × 5 = 40 simplifie le calcul mental.","word","Multiplications successives pour trouver le total",null],[2,"Dans un supermarché, 6 boîtes de jambon en conserve coûtent $138 au total. Maman achète 4 boîtes du même jambon en conserve. Combien doit-elle payer au total ?","$92",[],"Montant total à payer : 138 ÷ 6 × 4 = 23 × 4 = 92 (dollars)\nElle doit payer $92 au total. | Note de correction : Expression 138 ÷ 6 × 4 (1 point), calcul et phrase-réponse (2 points).","word","Passage à l'unité : trouver d'abord le prix unitaire, puis multiplier",null]],"MATH-P3-12-MONEY3":[[2,"Une formule goûter dans un fast-food coûte $42. Il y a une offre spéciale : « Achetez une formule et obtenez la deuxième à moitié prix ». Sonia et sa cousine achètent ensemble 2 formules goûter. Combien doivent-elles payer au total ? $______","63",[],"La première formule coûte $42, et la deuxième à moitié prix coûte 42 ÷ 2 = $21. Coût total = 42 + 21 = $63. | Note de correction : Répondre uniquement la moitié du prix ($21) ou 42 × 2 = $84 entraîne 0 point.","fill","Logique de promotion « deuxième article à moitié prix »",null],[1,"(a) 2 billets de $50 peuvent être échangés contre ______ pièces de $5 ; (b) 1 billet de $1000 peut être échangé contre ______ billets de $20.","(a) 20 ; (b) 50",[],"(a) 50 × 2 = $100, et 100 ÷ 5 = 20 pièces ; (b) 1000 ÷ 20 = 50 billets. | Note de correction : 1 point par case.","fill","Échanger des billets de grande valeur",null]],"MATH-P3-06-FRAC1":[[1,"(a) 7/12 correspond à ______ fois 1/12 ; (b) 9 fois 1/9 est égal au nombre entier ______.","(a) 7 ; (b) 1",[],"7/12 est composé de 7 parts de 1/12 ; une fraction dont le numérateur est égal au dénominateur, 9/9, est égale à 1. | Note de correction : 1 point par case.","fill","Notion de fractions unitaires",null],[2,"Le rectangle ci-contre est divisé en 10 parts égales, dont 3 parts sont coloriées. Quelle fraction de la figure entière est « non coloriée (blanche) » ? ______ (Donne ta réponse sous forme de fraction)","7/10",[],"Il y a 10 parts égales au total et 3 parts sont coloriées. La question demande la partie blanche (non coloriée) : 10 - 3 = 7 parts, soit 7/10 de la figure entière. | Note de correction : Mal lire la question et écrire la fraction coloriée 3/10 entraîne 0 point.","fill","Demander la partie non coloriée au lieu de la partie coloriée",{"kind":"fraction_grid","rows":2,"cols":5,"shaded":3,"askPart":"unshaded"}],[1,"Dans laquelle des figures suivantes la partie coloriée représente-t-elle 1/3 de la figure entière ?","Figure B",["Figure A","Figure C","Figure D"],"Une fraction exige que le tout soit divisé en parts égales. Seule la Figure B est divisée en 3 parts égales avec 1 part coloriée. | Note de correction : Attribuer les points pour la Figure B.","mc","Exigence de parts égales pour une fraction valide",{"kind":"fraction_equal_parts_mc","options":[{"label":"A","equal":false,"parts":3,"shaded":1},{"label":"B","equal":true,"parts":3,"shaded":1},{"label":"C","equal":true,"parts":4,"shaded":1},{"label":"D","equal":false,"parts":3,"shaded":1}]}],[1,"Il y a 5 autocollants étoile et 8 autocollants lune dans un tiroir. Quelle fraction de tous les autocollants représentent les autocollants étoile ? ______ (Donne ta réponse sous forme de fraction)","5/13",[],"Il y a 5 + 8 = 13 autocollants au total, donc les autocollants étoile représentent 5/13 de tous les autocollants. | Note de correction : Utiliser 8 comme dénominateur (5/8) entraîne 0 point.","fill","Partie d'un ensemble (il faut additionner pour trouver le dénominateur)",null],[1,"Laquelle des comparaisons de fractions suivantes est exacte ?","3/5 > 3/11",["1/7 > 1/4","5/9 > 7/9","12/13 < 9/13"],"Pour des fractions ayant le même numérateur, plus le dénominateur est petit, plus la fraction est grande ; donc 3/5 > 3/11 est exact. Les signes d'inégalité dans les trois autres options sont tous inversés. | Note de correction : Attribuer les points pour 3/5 > 3/11.","mc","Même numérateur : un plus grand dénominateur donne une plus petite fraction",null],[1,"Range les fractions suivantes par ordre croissant (tout doit être exact) : 4/7, 4/11, 4/5","4/11 < 4/7 < 4/5",[],"Les numérateurs sont tous identiques (4). Plus le dénominateur est grand, plus la fraction est petite, donc 4/11 < 4/7 < 4/5. | Note de correction : Tout doit être exact.","fill","Ranger des fractions de même numérateur ; tout ou rien",null],[2,"Complète la case avec un nombre entier qui convient pour que « 5 / ( ___ ) > 5 / 9 » soit vrai (ce doit être une fraction propre) : ______","6, 7 ou 8 (n'importe lequel)",[],"Avec le même numérateur 5, pour que la fraction soit supérieure à 5/9, le dénominateur doit être inférieur à 9. Pour rester une fraction propre, le dénominateur doit être supérieur à 5 ; 6, 7 ou 8 sont donc tous valides. | Note de correction : Attribuer les points pour 6, 7 ou 8 ; les nombres >= 9 entraînent 0 point.","fill","Trouver un dénominateur valide pour des fractions de même numérateur",null],[1,"Les deux bandes de papier de même longueur ci-dessous représentent le même tout. Écris la fraction équivalente d'après les parties coloriées : 4/6 = ( ___ ) / 3.","2",[],"Les longueurs coloriées des deux bandes sont identiques : la bande du haut montre 4/6 et celle du bas montre 2/3, donc 4/6 = 2/3. | Note de correction : Attribuer les points pour la bonne réponse.","fill","Identifier des fractions équivalentes à partir de schémas en bandes",{"kind":"equivalent_fraction_bars","bar1":{"parts":6,"shaded":4},"bar2":{"parts":3,"shaded":2}}],[2,"Un fleuriste a 24 tulipes, dont 5/8 sont rouges. Combien y a-t-il de tulipes rouges ? ______","15",[],"Divise 24 tulipes en 8 groupes égaux : 24 ÷ 8 = 3 tulipes par groupe. Les tulipes rouges forment 5 groupes : 3 × 5 = 15 tulipes. | Note de correction : Attribuer les points pour la bonne réponse.","fill","Trouver une fraction d'un ensemble d'objets",null],[3,"Une boîte de chocolats contient 20 chocolats. Les chocolats noirs représentent 2/5 de toute la boîte, et les chocolats blancs représentent 3/4 du « reste ». Combien y a-t-il de chocolats blancs ? ______","9",[],"Chocolats noirs : 20 ÷ 5 × 2 = 8 chocolats. Chocolats restants : 20 - 8 = 12 chocolats. Les chocolats blancs représentent 3/4 du reste : 12 ÷ 4 × 3 = 9 chocolats. | Note de correction : Calculer 3/4 de 20 (15 chocolats) en oubliant « du reste » entraîne 0 point.","fill","Piège en deux étapes « fraction du reste »",null],[3,"Marcus a mangé 1/2 de sa pizza, et Chloé a aussi mangé 1/2 de sa pizza. Les quantités de pizza qu'ils ont mangées sont-elles forcément identiques ?","Pas nécessairement ; cela dépend si les deux pizzas d'origine avaient la même taille",["Oui, elles sont forcément identiques car 1/2 = 1/2","Marcus en a mangé plus","Chloé en a mangé plus"],"Une fraction représente une partie d'un tout. Si les deux pizzas d'origine (les touts) sont de tailles différentes, 1/2 de chaque pizza aura une taille réelle différente. | Note de correction : Question conceptuelle essentielle sur les fractions de touts différents.","mc","Une même fraction de touts différents ne peut pas être comparée directement en quantité",null]],"MATH-P3-07-FRAC2":[[1,"3/11 + 2/11 + 4/11 = ?","9/11",[],"Lorsqu'on additionne des fractions de même dénominateur, on garde le dénominateur 11 inchangé et on additionne les numérateurs : 3 + 2 + 4 = 9, ce qui donne 9/11. | Note de correction : Additionner les dénominateurs pour obtenir 9/33 entraîne 0 point.","fill","Additionner des fractions de même dénominateur (ne jamais additionner les dénominateurs)",null],[2,"Un grand frère a acheté une pizza pour la partager avec sa petite sœur. Ils ont « chacun mangé » 2/7 de la pizza. Quelle fraction de la pizza reste-t-il ?","3/7 d'une pizza",[],"« Chacun mangé 2/7 » signifie qu'on soustrait 2/7 deux fois.\nPizza restante : 1 - 2/7 - 2/7 = 7/7 - 2/7 - 2/7 = 3/7 (d'une pizza)\nIl reste 3/7 de la pizza. | Note de correction : Ne soustraire 2/7 qu'une seule fois (en ratant « chacun mangé ») entraîne 0 point.","word","Soustraire des fractions de même dénominateur à 1 entier ; « chacun mangé » caché (deux parts)",null],[1,"13/15 - 6/15 = ?","7/15",[],"Garde le dénominateur commun 15 inchangé et soustrais les numérateurs : 13 - 6 = 7, ce qui donne 7/15. | Note de correction : Attribuer les points pour la bonne réponse.","fill","Soustraction de fractions de même dénominateur",null],[1,"Hayden a passé 5/12 d'heure à faire du jogging puis 7/12 d'heure à sauter à la corde. Combien d'heures a-t-il passées à faire du sport au total ?","1 heure",[],"Durée totale : 5/12 + 7/12 = 12/12 = 1 (heure)\nIl a passé 1 heure à faire du sport au total. | Note de correction : 12/12 doit être simplifié en 1 heure pour obtenir tous les points.","word","Somme de fractions égale à 1 heure entière",null]],"MATH-P3-08-MMKM":[[2,"Conversion d'unités : (a) 6 km 35 m = ______ m ; (b) 4 kg 8 g = ______ g ; (c) 70 mm = ______ cm.","(a) 6035 ; (b) 4008 ; (c) 7",[],"1 km = 1000 m, donc 6000 + 35 = 6035 m ; 1 kg = 1000 g, donc 4000 + 8 = 4008 g ; 1 cm = 10 mm, donc 70 ÷ 10 = 7 cm. | Note de correction : 1 point par case ; écrire 635 pour (a) ou 408 / 48 pour (b) entraîne 0 point.","fill","Piège des zéros internes marqueurs de place dans les conversions en base 1000",null],[1,"Complète les blancs avec les unités de mesure qui conviennent (mm / cm / m / km / g / kg) :\n(a) L'épaisseur d'une pièce de $10 est d'environ 3 ______ ;\n(b) La longueur totale du pont Hong Kong-Zhuhai-Macao est d'environ 55 ______ ;\n(c) Le poids d'un élève de 3e année primaire est d'environ 28 ______.","(a) mm ; (b) km ; (c) kg",[],"L'épaisseur d'une pièce est très petite, elle se mesure en millimètres (mm) ; la longueur d'un pont maritime se mesure en kilomètres (km) ; le poids d'un élève se mesure en kilogrammes (kg). | Note de correction : 1 point par case ; il faut utiliser les unités métriques standard.","fill","Sens des unités de mesure du quotidien",null],[2,"Laquelle des longueurs suivantes est la plus grande ?","3 km 450 m",["3 km 45 m","3405 m","345 m"],"Convertis tout en mètres pour comparer : 3 km 45 m = 3045 m ; 3405 m = 3405 m ; 3 km 450 m = 3450 m ; 345 m = 345 m. Ainsi 3 km 450 m est la plus grande. | Note de correction : Attribuer les points pour 3 km 450 m.","mc","Comparer des longueurs données en unités composées",null],[2,"Observe le schéma de la règle (chaque grande graduation vaut 1 cm ; chaque petite graduation vaut 1 mm) :\n(a) Le surligneur mesure ______ mm de long ; (b) Le trombone mesure ______ mm de moins que le surligneur.","(a) 72 ; (b) 45",[],"Longueur du surligneur = 82 - 10 = 72 mm ; longueur du trombone = 82 - 55 = 27 mm ; différence = 72 - 27 = 45 mm. | Note de correction : 1 point par case ; oublier de soustraire le point de départ ou répondre en cm entraîne 0 point.","fill","Point de départ non nul sur la règle ; conversion de la lecture en cm vers mm",{"kind":"ruler_measure_mm","rulerMaxCm":10,"items":[{"name":"Surligneur","startMm":10,"endMm":82},{"name":"Trombone","startMm":55,"endMm":82}]}],[1,"Quel instrument de mesure convient le mieux pour mesurer avec précision l'épaisseur d'une gomme ?","Règle graduée en centimètres",["Odomètre à roue","Mètre ruban","Règle d'un mètre"],"Une gomme ne mesure que quelques millimètres à un peu plus de dix millimètres d'épaisseur. Une règle graduée en centimètres possède de fines graduations en millimètres et convient le mieux. | Note de correction : Attribuer les points pour Règle graduée en centimètres.","mc","Choisir le bon instrument de mesure pour une petite épaisseur",null],[1,"Observe le plan des distances d'itinéraires (en km) : Il y a deux itinéraires de la Résidence à la Piscine — via l'Arrêt de bus (4 km + 5 km), ou via le Parc (6 km + 4 km). Papa conduit de la Résidence à la Piscine. La distance la plus courte est de ______ km.","9",[],"Via l'Arrêt de bus : 4 + 5 = 9 km ; via le Parc : 6 + 4 = 10 km ; la distance la plus courte est 9 km. | Note de correction : Attribuer les points pour la bonne réponse.","fill","Comparer les distances de plusieurs itinéraires pour trouver le plus court chemin",{"kind":"route_distance_map","nodes":["Résidence","Arrêt de bus","Parc","Piscine"],"edges":[["Résidence","Arrêt de bus",4],["Arrêt de bus","Piscine",5],["Résidence","Parc",6],["Parc","Piscine",4]]}],[1,"(a) 8 m 60 cm = ______ cm ; (b) 35 km = ______ m.","(a) 860 ; (b) 35000",[],"1 m = 100 cm, donc 800 + 60 = 860 cm ; 1 km = 1000 m, donc 35 × 1000 = 35000 m. | Note de correction : 1 point par case.","fill","Convertir des unités composées (m et cm) et des km en unités simples",null]],"MATH-P3-11-WEIGHT2":[[1,"5084 g = ______ kg ______ g (tout doit être exact)","5, 84",[],"5084 g = 5000 g + 84 g = 5 kg 84 g. | Note de correction : Tout doit être exact.","fill","Convertir une unité de masse simple en unités composées",null],[1,"Une papaye pèse 1680 g. Elle pèse 1450 g de moins qu'une pastèque. Combien de grammes pèse la pastèque ?","3130 g",[],"La papaye est plus légère que la pastèque, donc la pastèque est plus lourde.\nMasse de la pastèque : 1680 + 1450 = 3130 (g)\nLa pastèque pèse 3130 g. | Note de correction : Soustraire en voyant « de moins » entraîne 0 point.","word","Comparaison de masse inversée (plus léger que)",null],[3,"Observe le schéma de la balance en équilibre. Chaque poire pèse ______ g.","120",[],"Masse totale des poids marqués = 200 + 100 + 50 + 10 = 360 g ; chaque poire pèse 360 ÷ 3 = 120 g. | Note de correction : Donner la masse totale 360 g sans diviser par 3 entraîne 0 point.","fill","Additionner les masses de la balance puis diviser pour trouver la masse unitaire",{"kind":"balance_scale","left":[{"item":"Poire","count":3}],"rightWeightsG":[200,100,50,10]}],[1,"D'après le schéma de la balance en équilibre, la masse de 1 ▲ est égale à la masse de ______ ■.","4",[],"2 ▲ = 8 ■, donc 1 ▲ = 8 ÷ 2 = 4 ■. | Note de correction : Attribuer les points pour la bonne réponse.","fill","Substitution de masse équivalente avec des symboles sur une balance",{"kind":"balance_symbols","left":{"symbol":"▲","count":2},"right":{"symbol":"■","count":8}}],[2,"Une boîte de gâteaux de lune (boîte comprise) pèse 1 kg 250 g sur une balance. Sachant que la boîte vide pèse 380 g, la masse nette des gâteaux de lune à l'intérieur est de ______ g.","870",[],"1 kg 250 g = 1250 g ; masse nette des gâteaux de lune = 1250 - 380 = 870 g. | Note de correction : Convertir d'abord les unités composées en grammes avant de soustraire.","fill","Masse brute moins masse du contenant vide",null]],"MATH-P3-10-CAPACITY":[[2,"(a) 8 L 5 mL = ______ mL ; (b) 3 L 40 mL = ______ mL ; (c) 2007 mL = ______ L ______ mL.","(a) 8005 ; (b) 3040 ; (c) 2, 7",[],"1 L = 1000 mL. (a) 8000 + 5 = 8005 ; (b) 3000 + 40 = 3040 ; (c) 2007 = 2000 + 7 = 2 L 7 mL. | Note de correction : Chaque partie doit être entièrement exacte ; écrire 805 ou 85 pour (a) entraîne 0 point.","fill","Doubles zéros internes lors de la conversion de L en mL",null],[1,"Complète les blancs avec les unités de capacité qui conviennent (L / mL) :\n(a) Une brique de thé au citron contient environ 250 ______ ;\n(b) La capacité d'une marmite familiale est d'environ 4 ______ ;\n(c) La capacité d'une bouilloire électrique est d'environ 2000 ______.","(a) mL ; (b) L ; (c) mL",[],"Une boisson en brique se mesure en mL ; une marmite contient environ 4 L ; 2000 mL équivaut à 2 L, ce qui correspond à une bouilloire électrique (2000 L serait beaucoup trop grand). | Note de correction : 1 point par case ; (c) utilise volontairement 2000 pour tester la cohérence entre le nombre et l'unité.","fill","Unités standard de capacité (L / mL) avec sens de l'ordre de grandeur",null],[1,"Lequel des récipients du quotidien suivants a une capacité supérieure à 1 L ?","Seau de salle de bain",["Tasse à café","Canette de soda","Bol à riz"],"Une tasse à café, une canette de soda (environ 330 mL) et un bol à riz contiennent tous moins de 1 L ; un seau de salle de bain contient environ 8 à 10 L, ce qui est supérieur à 1 L. | Note de correction : Attribuer les points pour Seau de salle de bain.","mc","Sens du quotidien pour la comparaison à 1 L de capacité",null],[1,"Observe le schéma du verre doseur de 500 mL (chaque grande graduation vaut 100 mL, divisée en 2 petites graduations de 50 mL chacune). Il y a ______ mL d'eau dans le verre doseur.","350",[],"300 mL plus 1 petite graduation (50 mL) = 350 mL. | Note de correction : Attribuer les points pour la bonne réponse.","fill","Lire les petites graduations sur un verre doseur",{"kind":"measuring_cup","maxMl":500,"stepMl":50,"waterMl":350}],[2,"Un pichet et un thermos sont chacun remplis d'eau à ras bord, puis toute l'eau est versée dans des verres doseurs. La différence de capacité entre le pichet et le thermos est de ______ mL.","750",[],"Capacité du pichet = 1400 mL ; capacité du thermos = 650 mL ; différence = 1400 - 650 = 750 mL. | Note de correction : Fais attention aux échelles maximales et aux intervalles de graduation différents des deux verres doseurs.","fill","Soustraire des lectures de deux verres doseurs ayant des échelles différentes",{"kind":"measuring_cup_compare","cupA":{"name":"Pichet","maxMl":2000,"waterMl":1400},"cupB":{"name":"Thermos","maxMl":1000,"waterMl":650}}],[1,"Un grand seau est rempli d'eau à ras bord et toute l'eau est versée dans deux verres doseurs de 2 L. Le premier verre doseur est complètement plein, et le niveau d'eau dans le second atteint la graduation 800 mL. La capacité du grand seau est de ______ mL.","2800",[],"2 L = 2000 mL ; 2000 + 800 = 2800 mL. | Note de correction : Répondre « 2 L 800 mL » au lieu de convertir dans l'unité unique « mL » comme demandé fait perdre des points.","fill","Capacité totale répartie sur plusieurs verres doseurs",{"kind":"measuring_cup_multi","cups":[{"maxMl":2000,"waterMl":2000},{"maxMl":2000,"waterMl":800}]}],[1,"1 L de jus de fruit permet de remplir complètement 4 verres identiques. La capacité de chaque verre est de ______ mL.","250",[],"1 L = 1000 mL ; 1000 ÷ 4 = 250 mL. | Note de correction : Attribuer les points pour la bonne réponse.","fill","Partage équitable d'une capacité de 1 L",null],[3,"Le gobelet P, dont la capacité est « inférieure à 1 L », est rempli d'eau et toute l'eau est versée dans un pichet vide Q. Le pichet Q n'est toujours pas plein. Laquelle des conclusions suivantes est « obligatoirement vraie » ?","La capacité du gobelet P est inférieure à celle du pichet Q",["La capacité du pichet Q est supérieure à 1 L","La capacité du pichet Q est inférieure à 1 L","Le gobelet P et le pichet Q ont la même capacité"],"Puisque toute l'eau de P ne suffit pas à remplir Q, la capacité de Q doit être supérieure à celle de P (donc P est plus petit). Cependant, Q pourrait contenir 800 mL (moins de 1 L) ou 1500 mL (plus de 1 L), donc aucune comparaison avec 1 L n'est garantie. | Note de correction : Piège classique de raisonnement logique avancé.","mc","Déduction logique lorsqu'un récipient n'est pas rempli",null],[1,"Une bouteille de jus d'orange contient 2 L. Ethan en a bu 450 mL. Combien de millilitres de jus d'orange reste-t-il dans la bouteille ?","1550 mL",[],"2 L = 2000 mL.\nJus d'orange restant : 2000 - 450 = 1550 (mL)\nIl reste 1550 mL de jus d'orange dans la bouteille. | Note de correction : Ne pas convertir 2 L en 2000 mL et calculer 450 - 2 entraîne 0 point.","word","Unifier L et mL avant de soustraire",null]],"MATH-P3-09-TIME24":[[1,"Lorsque l'aiguille des secondes d'une horloge parcourt 60 petites graduations (1 tour complet), combien de temps s'est écoulé ?","1 minute",["1 seconde","1 heure","60 minutes"],"1 petite graduation pour la trotteuse vaut 1 seconde, donc 60 petites graduations valent 60 secondes = 1 minute. | Note de correction : Attribuer les points pour 1 minute.","mc","La trotteuse effectuant 1 tour complet équivaut à 1 minute",null],[1,"Cyrus a commencé à nouer ses lacets quand le chronomètre indiquait `00:14` et a terminé quand il indiquait `00:41`. Il a mis ______ secondes pour nouer ses lacets.","27",[],"41 - 14 = 27 secondes. | Note de correction : Attribuer les points pour la bonne réponse.","fill","Secondes écoulées sur un chronomètre",null],[1,"Laquelle des heures suivantes correspond à `21:08` au format 24 heures ?","9:08 du soir",["9:08 du matin","1:08 de l'après-midi","11:08 du soir"],"21 - 12 = 9, ce qui est le soir, donc c'est 9:08 du soir. | Note de correction : Attribuer les points pour 9:08 du soir.","mc","Convertir l'heure au format 24 heures vers le format 12 heures",null],[2,"Écris les heures suivantes au « format 24 heures » (tout doit être exact) :\n(a) 4:05 de l'après-midi = ______ ;\n(b) 12:25 du matin (après minuit) = ______ ;\n(c) 12:30 de l'après-midi = ______.","(a) 16:05 ; (b) 00:25 ; (c) 12:30",[],"Ajoute 12 à 4 heures de l'après-midi pour obtenir 16:05 ; 12:25 du matin après minuit s'écrit 00:25 au format 24 heures ; 12:30 de l'après-midi reste 12:30 sans ajouter 12. | Note de correction : Tout doit être exact ; écrire 12:25 pour (b), ou 24:30 / 00:30 pour (c), entraîne 0 point.","fill","Conversions de minuit 00:xx et midi 12:xx ; tout ou rien",null],[1,"Une bibliothèque municipale est ouverte de `09:30` à `20:30`. Combien d'heures par jour la bibliothèque est-elle ouverte ? ______ heures","11",[],"20:30 moins 09:30 = 11 heures. | Note de correction : Attribuer les points pour la bonne réponse.","fill","Heures d'ouverture totales en passant par midi",null],[1,"Les heures de départ du ferry de Central vers l'île de Lamma sont : `07:15, 07:45, 08:15, 08:45`. Un ferry part toutes les ______ minutes. Le prochain ferry partira à ______ (donne ta réponse au format 24 heures).","30, 09:15",[],"Les ferries consécutifs sont espacés de 30 minutes ; 08:45 plus 30 minutes donne 09:15. | Note de correction : 1 point par case ; l'heure au format 24 heures doit s'écrire avec 4 chiffres (09:15).","fill","Horaire de ferry à intervalle régulier",null],[2,"L'horaire de la navette de l'aéroport est : `19:46, 20:20, 21:18, 22:05, 23:02`.\n(a) L'intervalle entre les bus de `21:18` et `22:05` est de ______ minutes ;\n(b) Papa arrive à l'arrêt de bus à 9:25 du soir. Il doit attendre au moins ______ minutes pour le prochain bus.","(a) 47 ; (b) 40",[],"(a) De 21:18 à 22:00 il y a 42 minutes, plus 5 minutes donne 47 minutes ; (b) 9:25 du soir correspond à 21:25, donc Papa a manqué le bus de 21:18 et doit attendre celui de 22:05 : 35 + 5 = 40 minutes. | Note de correction : 1 point par case ; pour (b), convertis au format 24 heures et reconnais que le bus de 21:18 est déjà parti.","fill","Intervalle d'horaire de bus franchissant l'heure et calcul du temps d'attente",null],[2,"Un film dure 1 heure et 50 minutes et se termine à `15:20`. À quelle heure le film a-t-il commencé au format 12 heures (précise « du matin » ou « de l'après-midi ») ? ______ (Tout doit être exact)","1:30 de l'après-midi",[],"15:20 moins 1 heure 50 minutes = 13:30, ce qui correspond à 1:30 de l'après-midi au format 12 heures. | Note de correction : Tout doit être exact ; omettre « de l'après-midi » ou ne pas convertir au format 12 heures entraîne 0 point.","fill","Raisonner à rebours pour trouver l'heure de début au format 12 heures",null],[3,"Un bus de nuit part de la ville à `23:35` et le trajet dure 50 minutes. À quelle heure le bus arrive-t-il au terminus ? ______ (Donne ta réponse au format 24 heures)","00:25",[],"23:35 plus 25 minutes atteint minuit 00:00, puis les 25 minutes restantes donnent 00:25. | Note de correction : Écrire 24:25 entraîne 0 point selon la convention du format 24 heures (00:00–23:59).","fill","Calcul d'heure au format 24 heures passant par minuit",null],[1,"(a) 2026 est une année commune. Le mois de février de cette année compte ______ jours ; (b) Le premier jour de chaque semaine est ______.","(a) 28 ; (b) dimanche",[],"Février compte 28 jours dans une année commune ; dans le programme scolaire de Hong Kong, le premier jour de la semaine est dimanche. | Note de correction : 1 point par case.","fill","Année commune vs année bissextile et premier jour de la semaine",null]],"MATH-P3-13-PARALLEL":[[1,"Parmi les lettres majuscules `E  H  K  M  V  Z`, quelles lettres contiennent des « droites parallèles » ? ______ (Tout doit être exact)","E, H, M, Z",[],"E a trois lignes horizontales parallèles ; H a deux lignes verticales parallèles ; M a deux côtés extérieurs parallèles ; Z a des lignes supérieure et inférieure parallèles ; K et V n'ont aucune droite parallèle. | Note de correction : Tout doit être exact.","fill","Identifier des droites parallèles dans des lettres ; tout ou rien",null]],"MATH-P3-15-TRIS":[[1,"Un fil de laine de 24 cm est coupé en trois morceaux égaux. En assemblant ces trois morceaux bout à bout, quel type de triangle forme-t-on ?","Triangle équilatéral",["Triangle rectangle","Triangle scalène","Triangle rectangle isocèle"],"Couper en 3 morceaux égaux donne trois côtés de 8 cm chacun. Un triangle ayant trois côtés égaux est un triangle équilatéral. | Note de correction : Attribuer les points pour Triangle équilatéral.","mc","Couper une ficelle en trois morceaux égaux pour former un triangle",null],[1,"Observe les quatre triangles.\n(a) Triangle rectangle isocèle : ______ ; (b) Triangle scalène : ______ ; (c) Triangle équilatéral : ______.","(a) B ; (b) C ; (c) A",[],"B a deux côtés égaux et un angle droit ; C a trois côtés de longueurs toutes différentes ; A a trois côtés égaux. | Note de correction : 1 point par case.","fill","Classer les triangles dont le triangle rectangle isocèle et les définitions inclusives",{"kind":"triangle_classify","shapes":[{"label":"A","type":"equilateral"},{"label":"B","type":"isosceles_right"},{"label":"C","type":"scalene"},{"label":"D","type":"isosceles"}]}],[2,"Lequel des ensembles de pailles suivants « ne peut pas » former un triangle ?","3 cm, 4 cm, 8 cm",["5 cm, 5 cm, 5 cm","4 cm, 6 cm, 7 cm","6 cm, 6 cm, 9 cm"],"La somme des deux plus petits côtés d'un triangle doit être supérieure au plus grand côté. Pour 3 cm, 4 cm, 8 cm, 3 + 4 = 7 < 8, ils ne peuvent donc pas former un triangle. | Note de correction : Attribuer les points pour 3 cm, 4 cm, 8 cm.","mc","Inégalité triangulaire : somme de deux côtés > troisième côté",null],[3,"Couper un carré le long d'une de ses diagonales produit deux triangles de quel type ?","Triangles rectangles isocèles",["Triangles équilatéraux","Triangles rectangles scalènes","Triangles obtusangles"],"Un carré a quatre côtés égaux et quatre angles droits. Couper le long d'une diagonale donne deux triangles ayant chacun deux côtés égaux formant un angle droit, c'est-à-dire des triangles rectangles isocèles. | Note de correction : Attribuer les points pour Triangles rectangles isocèles ; couper un rectangle le long d'une diagonale donne des triangles rectangles scalènes.","mc","Couper un quadrilatère le long de sa diagonale en deux triangles superposables",null]],"MATH-P3-14-QUADS2":[[1,"La figure ci-contre est un parallélogramme ABCD avec AB = 7 cm et BC = 5 cm (pas à l'échelle). Sans utiliser de règle, la longueur de AD est de ______ cm et la longueur de CD est de ______ cm.","5, 7",[],"Les côtés opposés d'un parallélogramme sont de même longueur, donc AD = BC = 5 cm et CD = AB = 7 cm. | Note de correction : 1 point par case.","fill","Les côtés opposés d'un parallélogramme sont égaux",{"kind":"parallelogram_sides","vertices":["A","B","C","D"],"ab":7,"bc":5}],[2,"Observe les quadrilatères suivants (tout doit être exact) :\n(a) Tous les parallélogrammes : ______ ;\n(b) Parallélogrammes sans angles droits : ______ ;\n(c) Quadrilatère n'ayant qu'une seule paire de côtés opposés parallèles (trapèze) : ______.","(a) A, B, C, E ; (b) C, E ; (c) D",[],"Selon la classification inclusive du programme HK EDB, les carrés, les rectangles et les losanges ont tous deux paires de côtés opposés parallèles et sont donc des parallélogrammes. Parmi eux, C et E n'ont pas d'angle droit ; le trapèze D n'a qu'une seule paire de côtés opposés parallèles. | Note de correction : Chaque partie doit être entièrement exacte ; omettre le carré A, le rectangle B ou le losange E en (a) entraîne 0 point.","fill","Hiérarchie inclusive : carrés, rectangles et losanges sont des parallélogrammes",{"kind":"quadrilateral_classify","shapes":[{"label":"A","type":"square"},{"label":"B","type":"rectangle"},{"label":"C","type":"parallelogram"},{"label":"D","type":"trapezium"},{"label":"E","type":"rhombus"}]}],[1,"Un trapèze isocèle a une petite base de 4 cm, un côté oblique de 5 cm et une grande base 3 fois plus longue que sa petite base. Son autre côté oblique mesure ______ cm de long et sa grande base mesure ______ cm de long.","5, 12",[],"Les deux côtés obliques d'un trapèze isocèle sont égaux, donc l'autre côté oblique mesure 5 cm ; grande base = 4 × 3 = 12 cm. | Note de correction : 1 point par case.","fill","Côtés obliques égaux d'un trapèze isocèle plus multiple pour la grande base",{"kind":"isosceles_trapezium","topCm":4,"legCm":5,"bottomRatio":3}],[1,"L'enseignante donne à Kylie deux réglettes géométriques de 8 cm et deux réglettes géométriques de 5 cm. Quel quadrilatère « ne peut-elle pas » fabriquer en reliant ces quatre réglettes bout à bout ?","Losange",["Rectangle","Parallélogramme","Cerf-volant"],"Les quatre côtés d'un losange doivent tous avoir la même longueur, alors que ces réglettes ont deux longueurs différentes (8 cm et 5 cm) ; on ne peut donc pas former un losange. | Note de correction : Attribuer les points pour Losange.","mc","Former des quadrilatères à partir de 4 réglettes géométriques",null],[2,"Sur une planche à clous 5×5, trois sommets A(1,3), B(3,3) et C(2,1) sont reliés pour former deux côtés AB et AC. Pour ajouter deux segments droits afin de compléter un parallélogramme ABDC, à quel point du quadrillage faut-il placer le quatrième sommet D ? (Décale horizontalement du même nombre d'unités)","(4, 1) (2 unités à droite de C)",[],"Le côté AB va de 2 unités vers la droite de (1,3) à (3,3). Le côté opposé CD doit être parallèle et égal à AB, donc se déplacer de 2 unités vers la droite depuis C(2,1) donne D(4,1). | Note de correction : Attribuer les points pour avoir placé D(4,1) et tracé les segments à la règle sur la planche à clous / fiche.","fill","Compléter le sommet d'un parallélogramme sur une planche à clous / un quadrillage",{"kind":"pinboard_complete","grid":5,"shape":"parallelogram","givenPoints":[[1,3],[3,3],[2,1]],"missingPoint":[4,1]}],[1,"Un solide a 7 faces au total. Lequel des noms suivants « pourrait » lui correspondre ?","Prisme pentagonal",["Pyramide quadrilatérale","Pyramide pentagonale","Prisme hexagonal"],"Un prisme pentagonal a 5 + 2 = 7 faces (une pyramide hexagonale a aussi 6 + 1 = 7 faces). Une pyramide quadrilatérale a 5 faces, une pyramide pentagonale a 6 faces et un prisme hexagonal a 8 faces. | Note de correction : Attribuer les points pour Prisme pentagonal.","mc","Identifier un prisme ou une pyramide d'après son nombre total de faces",null],[1,"Un solide a 8 faces au total : (a) si c'est une pyramide, c'est une pyramide ______ ; (b) si c'est un prisme, c'est un prisme ______.","(a) heptagonale ; (b) hexagonal",[],"Nombre de côtés de la base d'une pyramide = faces - 1 = 7 (pyramide heptagonale) ; nombre de côtés de la base d'un prisme = faces - 2 = 6 (prisme hexagonal). | Note de correction : 1 point par case.","fill","Distinguer les règles du nombre de faces pour les prismes et les pyramides",null],[1,"Lequel des solides suivants n'a « aucune surface courbe du tout » ?","Prisme triangulaire",["Cylindre","Cône","Sphère"],"Un cylindre, un cône et une sphère ont tous des surfaces courbes ; un prisme triangulaire est composé de 2 triangles et 3 rectangles, qui sont tous des faces planes. | Note de correction : Attribuer les points pour Prisme triangulaire.","mc","Distinguer les surfaces courbes des faces planes dans les solides",null],[1,"La base d'une pyramide heptagonale est un ______, et elle possède ______ faces latérales triangulaires.","heptagone, 7",[],"Une pyramide à n côtés possède un polygone à n côtés comme base et n faces latérales triangulaires ; une pyramide heptagonale a donc un heptagone pour base et 7 faces latérales triangulaires. | Note de correction : 1 point par case.","fill","Identifier la forme de la base et les faces latérales d'une pyramide",null],[1,"Un carré a ______ paires de côtés opposés parallèles, ______ côtés égaux et ______ angles droits.","2, 4, 4",[],"Un carré a 2 paires de côtés opposés parallèles, 4 côtés égaux et 4 angles droits. | Note de correction : 1 point par case.","fill","Propriétés des carrés et des rectangles",null],[2,"Une canette de soda « cylindrique » est posée verticalement sur une feuille de papier blanc et on trace le contour de sa base. Quelle figure plane (2D) obtient-on ?","Cercle",["Carré","Rectangle","Ovale"],"Les deux bases d'un cylindre sont des cercles identiques, donc tracer le contour du bord inférieur produit un cercle. | Note de correction : Attribuer les points pour Cercle.","mc","Déduire une figure plane tracée à partir de la base d'un solide",null]],"MATH-P3-16-GRIDMAP":[[2,"Winnie était à l'origine tournée vers l'Est. Après avoir tourné à gauche de deux angles droits, quelle direction se trouve « derrière elle » ?","Est",["Sud","Ouest","Nord"],"En étant tournée vers l'Est et en tournant à gauche d'1 angle droit, elle fait face au Nord ; en tournant à gauche de 2 angles droits (180°), elle fait face à l'Ouest. La question demande la direction derrière elle : lorsqu'elle fait face à l'Ouest, l'Est est derrière elle ! | Note de correction : Attribuer les points pour Est ; de nombreux élèves oublient « derrière elle » et choisissent Ouest par erreur.","mc","Double piège : tourner à gauche de deux angles droits puis demander la direction derrière",null],[2,"Observe le plan du quartier (Attention : la flèche du Nord pointe vers la « gauche » !) :\n[Ligne du haut : Embarcadère, Fontaine, Arrêt de minibus | Ligne du milieu : Supérette, Parc, Toilettes | Ligne du bas : Station de taxis, École, Bureau de poste]\n(a) La Fontaine se trouve à l'______ du Parc ;\n(b) La Supérette se trouve au ______ du Parc ;\n(c) Les Toilettes se trouvent au ______ du Parc.","(a) Est ; (b) Nord ; (c) Sud",[],"Comme la flèche du Nord pointe vers la gauche (Gauche = Nord, Droite = Sud, Haut = Est, Bas = Ouest) : la Fontaine est au-dessus du Parc (Est) ; la Supérette est à gauche du Parc (Nord) ; les Toilettes sont à droite du Parc (Sud). | Note de correction : 1 point par case ; supposer que « le haut est le Nord » rend toutes les réponses fausses !","fill","Réorienter les points cardinaux lorsque le Nord pointe vers la gauche",{"kind":"grid_map_4dir","northArrow":"left","grid":[["Embarcadère","Fontaine","Arrêt de minibus"],["Supérette","Parc","Toilettes"],["Station de taxis","École","Bureau de poste"]]}],[1,"Hillary se tient face au Sud, et sa petite cousine se tient à sa gauche. Sa cousine se trouve à l'______ d'Hillary.","Est",[],"Lorsqu'on fait face au Sud, l'Est est à gauche, l'Ouest est à droite et le Nord est derrière. | Note de correction : Attribuer les points pour la bonne réponse.","fill","Déterminer les points cardinaux gauche/droite lorsqu'on fait face au Sud",null]],"MATH-P3-17-BARCHART":[[1,"Observe le diagramme en barres horizontales « Programmes préférés des élèves de 3e année lors de la journée portes ouvertes » (chaque graduation représente 2 élèves) : Chant 12, Théâtre 24, Magie 18, Danse 16.\n(a) Le nombre d'élèves qui aiment le Théâtre est ______ fois celui de ceux qui aiment le Chant ;\n(b) ______ élèves de plus aiment la Magie que la Danse ;\n(c) ______ élèves de 3e année ont voté au total.","(a) 2 ; (b) 2 ; (c) 70",[],"(a) 24 ÷ 12 = 2 fois ; (b) 18 - 16 = 2 élèves ; (c) 12 + 24 + 18 + 16 = 70 élèves. | Note de correction : 1 point par case.","fill","Diagramme en barres horizontales avec 1 graduation = 2 élèves et comparaison par multiple",{"kind":"bar_chart","orientation":"horizontal","title":"Programmes préférés des élèves de 3e année lors de la journée portes ouvertes","unitPerGrid":2,"items":[{"label":"Chant","value":12},{"label":"Théâtre","value":24},{"label":"Magie","value":18},{"label":"Danse","value":16}]}],[2,"D'après le diagramme en barres « Destinations de voyage préférées des élèves de la classe 3C » (1 vote par élève : Japon 10, Corée du Sud 5, Taïwan 6, Singapour 5) :\n(a) Quelles deux destinations ont le même nombre de votes ? (Tout doit être exact) ______ et ______ ;\n(b) Sachant que la classe 3C compte 30 élèves au total, ______ élèves n'ont pas voté ce jour-là.","(a) Corée du Sud, Singapour ; (b) 4",[],"(a) La Corée du Sud et Singapour ont toutes deux 5 votes ; (b) Total des votes = 10 + 5 + 6 + 5 = 26 élèves, donc 30 - 26 = 4 élèves n'ont pas voté. | Note de correction : (a) Tout doit être exact ; (b) additionner les 4 barres puis soustraire de 30.","fill","Trouver le nombre d'absents à partir du total de la classe moins les votes ; valeurs ex æquo (tout ou rien)",{"kind":"bar_chart","orientation":"vertical","title":"Destinations de voyage préférées des élèves de la classe 3C","unitPerGrid":1,"items":[{"label":"Japon","value":10},{"label":"Corée du Sud","value":5},{"label":"Taïwan","value":6},{"label":"Singapour","value":5}]}],[1,"Observe le diagramme en barres « Boissons vendues à la cantine hier » (chaque graduation représente 5 briques/bouteilles) : Lait frais 25, Lait de soja 35, Jus d'orange 15, Eau 40.\n(a) Le nombre total vendu de ______ et de ______ est égal aux ventes d'Eau (tout doit être exact) ;\n(b) La différence entre la boisson la plus vendue et la moins vendue est de ______ unités.","(a) Lait frais, Jus d'orange ; (b) 25",[],"(a) Lait frais (25) + Jus d'orange (15) = 40 unités, ce qui correspond à l'Eau (40 unités) ; (b) 40 - 15 = 25 unités. | Note de correction : (a) Tout doit être exact.","fill","Diagramme en barres avec 1 graduation = 5 unités et somme de deux barres égale à une autre",{"kind":"bar_chart","orientation":"vertical","title":"Boissons vendues à la cantine hier","unitPerGrid":5,"items":[{"label":"Lait frais","value":25},{"label":"Lait de soja","value":35},{"label":"Jus d'orange","value":15},{"label":"Eau","value":40}]}],[2,"Le règlement de l'école stipule qu'un club d'activité parascolaire n'ouvrira un cours supplémentaire que si les inscriptions sont « supérieures à 15 élèves ». D'après le diagramme en barres (chaque graduation représente 2 élèves) : Chorale 14, Olympiades de maths 18, Natation 15 (7 graduations et demie), Danse 22. Quels clubs ouvriront un cours supplémentaire ? (Tout doit être exact)","Olympiades de maths, Danse",[],"« Supérieures à 15 élèves » n'inclut pas la Natation, qui compte exactement 15 élèves. Par conséquent, seules les Olympiades de maths (18) et la Danse (22) remplissent la condition. | Note de correction : Tout doit être exact ; inclure Natation (15 élèves) entraîne 0 point.","fill","« Supérieur à 15 » exclut 15 ; lecture des demi-graduations (1 graduation = 2)",{"kind":"bar_chart","orientation":"vertical","title":"Inscriptions aux activités parascolaires","unitPerGrid":2,"items":[{"label":"Chorale","value":14},{"label":"Olympiades de maths","value":18},{"label":"Natation","value":15},{"label":"Danse","value":22}]}],[1,"Enquête sur la façon dont les élèves de la classe 3B se rendent à l'école : Bus scolaire 9, MTR 7, Bus 6, À pied 5.\n(a) Si 1 icône représente 1 élève, il faut dessiner ______ icônes pour le Bus scolaire ;\n(b) ______ élèves prennent les transports en commun (MTR et Bus) au total ;\n(c) Un titre adapté pour ce pictogramme est : « ______ ».","(a) 9 ; (b) 13 ; (c) Moyens de transport des élèves de la classe 3B pour aller à l'école (tout titre équivalent)",[],"(a) 9 élèves pour le Bus scolaire signifient 9 icônes ; (b) 7 + 6 = 13 élèves ; (c) Le titre doit préciser le groupe ciblé (les élèves de la classe 3B) et le sujet de l'enquête (moyens de transport pour aller à l'école). | Note de correction : Notation stricte pour (a) et (b) ; retirer des points en (c) si le groupe ciblé ou le sujet manque.","fill","Construire un pictogramme 1 pour 1 et rédiger un titre de graphique approprié",{"kind":"pictogram_1to1","title":"Moyens de transport des élèves de la classe 3B pour aller à l'école","unitPerIcon":1,"items":[{"label":"Bus scolaire","count":9},{"label":"MTR","count":7},{"label":"Bus","count":6},{"label":"À pied","count":5}]}],[1,"Observe le diagramme en barres « Livres empruntés à la bibliothèque en une semaine » (chaque graduation représente 10 livres) : Livres d'histoires 60, Livres de sciences 40, Bandes dessinées 80, Ouvrages de référence 20.\n(a) La catégorie la plus empruntée est ______, avec ______ livres ;\n(b) Le nombre de Bandes dessinées empruntées est ______ fois celui des Ouvrages de référence.","(a) Bandes dessinées, 80 ; (b) 4",[],"(a) Les Bandes dessinées ont la barre la plus haute avec 80 livres ; (b) 80 ÷ 20 = 4 fois. | Note de correction : 1 point par case.","fill","Diagramme en barres avec 1 graduation = 10 livres et comparaison par multiple",{"kind":"bar_chart","orientation":"vertical","title":"Livres empruntés à la bibliothèque en une semaine","unitPerGrid":10,"items":[{"label":"Livres d'histoires","value":60},{"label":"Livres de sciences","value":40},{"label":"Bandes dessinées","value":80},{"label":"Ouvrages de référence","value":20}]}]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P3"][tid] = B["P3"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P3"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "fr") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
