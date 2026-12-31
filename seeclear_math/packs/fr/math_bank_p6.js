(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['fr']=r.LM_MATH_BANKS_BY_LANG['fr']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 6 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
  var B = root.LM_MATH_BANKS_BY_LANG['fr'];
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
      return H.mkQ(1, 'Calcule : ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(q), [H.fmt(q / 10), H.fmt(q * 10), H.fmt(q + 2)],
        'Multiplier le diviseur et le dividende par 10 pour obtenir une division par un entier : ' + H.fmt(a * 10) + ' ÷ ' + H.fmt(d * 10) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數除以一位小數
      var d = H.pick([0.3, 0.6, 0.7, 0.9]);
      var q = H.rd(H.ri(12, 48) / 10, 1);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, 'Calcule : ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(q), [H.fmt(q * 10), H.fmt(q / 10), H.fmt(H.rd(q + 0.5, 1))],
        'Déplacer la virgule d\'un rang vers la droite des deux côtés : ' + H.fmt(a * 10) + ' ÷ ' + H.fmt(d * 10) + ' = ' + H.fmt(q) + '。', { mode: 'fill' });
    },
    function () { // T03 小數除以兩位小數
      var d = H.pick([0.12, 0.15, 0.25, 0.35]);
      var q = H.ri(6, 28);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, 'Calcule : ' + H.fmt(a) + ' ÷ ' + d + ' = ?', String(q), [H.fmt(q / 10), String(q * 10), String(q + 4)],
        'Le diviseur a deux décimales ; multiplier le dividende et le diviseur par 100 : ' + H.fmt(a * 100) + ' ÷ ' + H.fmt(d * 100) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 商中間補 0（小數除法常考位值）
      var d = H.pick([4, 5, 6, 8]);
      var q = H.rd(H.ri(2, 6) + H.ri(1, 9) / 100, 2); // e.g. 3.04
      var a = H.rd(d * q, 2);
      var noZero = H.fmt(Math.floor(q) + (Math.round((q % 1) * 100)) / 10, 1);
      return H.mkQ(1, 'Calcule : ' + H.fmt(a) + ' ÷ ' + d + ' = ?', q.toFixed(2), [noZero, H.fmt(q * 10, 1), H.fmt(H.rd(q + 0.1, 2), 2)],
        'Le chiffre des dixièmes est insuffisant pour diviser : il faut placer un « 0 » comme chiffre de position, sans le sauter pour écrire ' + noZero + '; le quotient exact est ' + q.toFixed(2) + '。', { mode: 'mc' });
    },
    function () { // T05 近似值（取至小數點後兩個位）
      var a = H.ri(11, 29);
      var d = H.pick([3, 6, 7]);
      if (a % d === 0) a += 1;
      var ans = (a / d).toFixed(2);
      var trunc = (Math.floor((a / d) * 100) / 100).toFixed(2);
      return H.mkQ(1, 'Calcule ' + a + ' ÷ ' + d + ' (arrondir au centième près) :', ans,
        [trunc === ans ? (Number(ans) + 0.01).toFixed(2) : trunc, (a / d).toFixed(1), (Number(ans) + 0.1).toFixed(2)],
        'Diviser jusqu\'au millième (3e décimale : ' + (a / d).toFixed(3) + '), puis arrondir au centième près pour obtenir ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 小數四則混合（先除後加）
      var d = H.pick([0.5, 0.4, 0.8]);
      var q = H.ri(6, 18);
      var a = H.rd(d * q, 2);
      var b = H.rd(H.ri(15, 65) / 10, 1);
      var ans = H.rd(b + q, 1);
      return H.mkQ(1, 'Calcule : ' + H.fmt(b) + ' + ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(ans),
        [H.fmt(H.rd((b + a) / d, 1)), H.fmt(H.rd(ans + 1, 1)), H.fmt(H.rd(q - b, 1))],
        'Selon la priorité des opérations (× et ÷ avant + et -), calculer d\'abord ' + H.fmt(a) + ' ÷ ' + d + ' = ' + q + ', puis en ajoutant ' + H.fmt(b) + ' pour obtenir ' + H.fmt(ans) + '。', { mode: 'fill' });
    },
    function () { // T07 括號優先的小數混合運算
      var a = H.rd(H.ri(45, 95) / 10, 1);
      var b = H.rd(H.ri(11, 35) / 10, 1);
      var diff = H.rd(a - b, 1);
      var d = H.pick([0.2, 0.5]);
      var ans = H.rd(diff / d, 1);
      return H.mkQ(1, 'Calcule : (' + H.fmt(a) + ' − ' + H.fmt(b) + ') ÷ ' + d + ' = ?', H.fmt(ans),
        [H.fmt(H.rd(a - b / d, 1)), H.fmt(H.rd(ans / 10, 2)), H.fmt(H.rd(diff * d, 2))],
        'Calcule d\'abord l\'intérieur des parenthèses ' + H.fmt(a) + ' − ' + H.fmt(b) + ' = ' + H.fmt(diff) + ', puis divise par ' + d + ' pour obtenir ' + H.fmt(ans) + '。', { mode: 'fill' });
    },
    function () { // T08 飲品平分應用（升）
      var nm = H.pick(H.NAMES);
      var cap = H.pick([0.25, 0.3, 0.35, 0.4]);
      var cups = H.ri(6, 15);
      var total = H.rd(cap * cups, 2);
      return H.mkQ(1, nm + ' Décompose ' + H.fmt(total) + ' L de jus sont répartis équitablement dans des verres d\'une contenance de ' + cap + ' L chacun. Combien de verres peut-on remplir exactement ?',
        cups + ' verres', [(cups - 1) + ' verres', (cups + 2) + ' verres', (cups * 10) + ' verres'],
        'Calcul en ligne : ' + H.fmt(total) + ' ÷ ' + cap + ' = ' + cups + ' (verres).', { mode: 'word' });
    },
    function () { // T09 購買單價計算（港元）
      var nm = H.pick(H.ADULTS);
      var item = H.pick(H.ITEMS_STATIONERY);
      var qty = H.ri(4, 9);
      var unit = H.rd(H.ri(35, 125) / 10, 1);
      var total = H.rd(unit * qty, 1);
      return H.mkQ(1, nm + ' Quel jour est entre ' + H.pick(H.SHOPS) + ' On achète ' + qty + ' exemplaires identiques de ' + item + ', pour un paiement total de ' + H.money(total) + ', combien coûte en moyenne chaque ' + item + ' coûte combien ?',
        H.money(unit), [H.money(unit + 0.5), H.money(unit * 10), H.money(H.rd(total - qty, 1))],
        'Prix unitaire = prix total ÷ quantité = ' + H.fmt(total) + ' ÷ ' + qty + ' = ' + H.money(unit) + '。', { mode: 'word' });
    },
    function () { // T10 絲帶剪段（整除）
      var lenEach = H.pick([0.45, 0.6, 0.75, 0.8]);
      var segs = H.ri(5, 14);
      var total = H.rd(lenEach * segs, 2);
      return H.mkQ(1, 'En cours d\'arts plastiques, il y a un ruban de ' + H.fmt(total) + ' m de long. On le coupe en morceaux de ' + lenEach + ' m pour faire des nœuds. Combien de morceaux peut-on obtenir au total ?',
        segs + ' morceaux', [(segs + 1) + ' morceaux', (segs - 2) + ' morceaux', (segs * 10) + ' morceaux'],
        'Nombre de morceaux = ' + H.fmt(total) + ' ÷ ' + lenEach + ' = ' + segs + ' (morceaux).', { mode: 'fill' });
    },
    function () { // T11 商的大小規律判斷（概念選擇）
      var a = H.rd(H.ri(24, 88) / 10, 1);
      return H.mkQ(1, 'Laquelle des expressions suivantes donne un résultat supérieur à ' + H.fmt(a) + '?',
        H.fmt(a) + ' ÷ 0.8',
        [H.fmt(a) + ' ÷ 1.2', H.fmt(a) + ' × 0.8', H.fmt(a) + ' ÷ 2.5'],
        'Diviser un nombre positif par un nombre décimal positif inférieur à 1 (comme 0.8) donne un quotient plus grand que le nombre initial ; diviser par un nombre supérieur à 1 ou multiplier par un nombre inférieur à 1 donne un résultat plus petit.', { mode: 'mc' });
    },
    function () { // T12 小數點等值變換（概念選擇）
      var a = H.rd(H.ri(14, 68) / 10, 1);
      var b = H.pick([0.12, 0.16, 0.24, 0.32]);
      return H.mkQ(1, 'Laquelle des expressions suivantes a le même quotient que « ' + H.fmt(a) + ' ÷ ' + b + ' » ?',
        H.fmt(a * 100) + ' ÷ ' + H.fmt(b * 100),
        [H.fmt(a * 10) + ' ÷ ' + H.fmt(b * 100), H.fmt(a * 100) + ' ÷ ' + H.fmt(b * 10), H.fmt(a) + ' ÷ ' + H.fmt(b * 100)],
        'Propriété d\'invariance du quotient : le dividende et le diviseur doivent être multipliés par le même nombre (par 100) pour que le quotient reste égal.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 餘數邏輯（去尾法：最多可裝滿）＋ 問餘下多少（注意小數點位置！）
      var cap = H.pick([0.4, 0.6, 0.8]);
      var full = H.ri(6, 14);
      var rem = H.rd(H.pick([0.1, 0.2, 0.3]), 1);
      if (rem >= cap) rem = 0.2;
      var total = H.rd(cap * full + rem, 2);
      return H.mkQ(2, H.pick(H.ADULTS) + ' Décompose ' + H.fmt(total) + ' L de lait de soja sont versés dans des bouteilles de ' + cap + ' L chacune. Combien de bouteilles peut-on remplir au maximum, et combien de litres de lait de soja reste-t-il ?',
        full + ' bouteilles, reste ' + H.fmt(rem) + ' L',
        [full + ' bouteilles, reste ' + H.fmt(rem * 10) + ' L', (full + 1) + ' bouteilles, reste 0 L', (full - 1) + ' bouteilles, reste ' + H.fmt(H.rd(rem + cap, 1)) + ' L'],
        'Par troncature, on obtient au maximum ' + full + ' bouteilles ; erreur fréquente : après conversion en entiers, oublier de replacer la virgule au reste et écrire un reste de ' + H.fmt(rem * 10) + ' L ! Le vrai reste est ' + H.fmt(total) + ' − ' + cap + ' × ' + full + ' = ' + H.fmt(rem) + ' L.',
        { mode: 'mc', trap: 'Replacer la virgule du reste dans une division décimale' });
    },
    function () { // T14 餘數邏輯（進一法：最少需要多少個盒）
      var cap = H.pick([0.45, 0.6, 0.75]);
      var full = H.ri(5, 11);
      var extra = H.rd(cap * 0.4, 2);
      var total = H.rd(cap * full + extra, 2);
      var need = full + 1;
      return H.mkQ(2, 'Un supermarché répartit ' + H.fmt(total) + ' kg de noix dans des sachets pouvant contenir au maximum ' + cap + ' kg chacun. Combien de sachets faut-il au minimum pour tout emballer ?',
        need + ' pommes', [full + ' pommes', (need + 1) + ' pommes', (full - 1) + ' pommes'],
        H.fmt(total) + ' ÷ ' + cap + ' = ' + full + ' sachets, reste ' + H.fmt(extra) + ' kg ; il faut 1 sachet supplémentaire pour le reste (arrondi par excès), donc au minimum ' + need + ' pommes.',
        { mode: 'word', trap: 'Gestion du reste : arrondi à l\'entier supérieur' });
    },
    function () { // T15 單位混用陷阱（升與毫升 / 米與厘米）
      var totalL = H.rd(H.ri(18, 42) / 10, 1);
      var cupMl = H.pick([200, 250, 300]);
      var full = Math.floor((totalL * 1000) / cupMl);
      return H.mkQ(2, H.pick(H.NAMES) + ' Une grande carafe contient ' + H.fmt(totalL) + ' L de thé au citron. Si l\'on verse ' + cupMl + ' mL dans chaque verre, combien de verres peut-on remplir au maximum ?',
        full + ' verres', [Math.floor(totalL / cupMl) + ' verres', (full + 1) + ' verres', (full * 10) + ' verres'],
        'Il faut d\'abord convertir dans la même unité : ' + H.fmt(totalL) + ' L = ' + Math.round(totalL * 1000) + ' mL (ou ' + cupMl + ' mL = ' + (cupMl / 1000) + ' L), puis diviser et garder la partie entière pour obtenir ' + full + ' verres.',
        { mode: 'fill', trap: 'Confusion entre les unités L et mL' });
    },
    function () { // T16 隱藏數量陷阱（一打 / 半打 ＋ 找回）
      var nm = H.pick(H.NAMES);
      var unit = H.rd(H.ri(22, 48) / 10, 1);
      var cost = H.rd(unit * 12, 1);
      var pay = Math.ceil(cost / 50) * 50;
      if (pay === cost) pay += 50;
      var change = H.rd(pay - cost, 1);
      return H.mkQ(2, nm + ' a acheté une douzaine de stylos identiques et paie avec un billet de ' + pay + ' $, et le caissier rend ' + H.money(change) + '. Quel est le prix moyen d\'un stylo en $ ? (Écrire l\'expression avec des parenthèses.)',
        H.money(unit), [H.money(H.rd(pay / 12, 1)), H.money(H.rd(cost / 6, 1)), H.money(H.rd(unit + 1, 1))],
        'Donnée cachée : « une douzaine = 12 ». Expression : (' + pay + ' − ' + H.fmt(change) + ') ÷ 12 = ' + H.fmt(cost) + ' ÷ 12 = ' + H.money(unit) + '。',
        { mode: 'word', trap: 'Donnée cachée (1 douzaine = 12) + monnaie rendue' });
    },
    function () { // T17 逆向倍數比較（A 是 B 的 1.5/2.5 倍，求 B）
      var p = H.pickTwo(H.NAMES);
      var mult = H.pick([1.5, 2.5, 1.2, 1.6]);
      var b = H.rd(H.ri(15, 40) / 10, 1);
      var a = H.rd(b * mult, 2);
      return H.mkQ(2, p[0] + ' a une fiche indiquant que son bagage pèse ' + H.fmt(a) + ' kg ; c\'est le poids du bagage de ' + p[1] + ' multiplié par ' + mult + ' fois. ' + p[1] + ': combien de kg pèse son bagage ?',
        H.fmt(b) + ' kg', [H.fmt(H.rd(a * mult, 2)) + ' kg', H.fmt(H.rd(a - mult, 2)) + ' kg', H.fmt(H.rd(b + 1, 1)) + ' kg'],
        'Comparaison multiplicative inversée : on connaît le plus grand (' + H.fmt(a) + ') qui vaut le plus petit multiplié par ' + mult + ' ; pour trouver le plus petit, il faut diviser : ' + H.fmt(a) + ' ÷ ' + mult + ' = ' + H.fmt(b) + ' kg (ne pas multiplier dès qu\'on voit « fois »).',
        { mode: 'fill', trap: 'Comparaison multiplicative inversée' });
    },
    function () { // T18 多餘資訊干擾（價目表混入無關項目）
      var nm = H.pick(H.NAMES);
      var each = H.rd(H.ri(35, 75) / 10, 1);
      var qty = H.ri(4, 8);
      var total = H.rd(each * qty, 1);
      var extraPrice = H.rd(H.ri(125, 245) / 10, 1);
      return H.mkQ(2, 'Dans une pâtisserie, chaque paquet de biscuits pèse 0.25 kg et chaque boîte de chocolats coûte ' + H.money(extraPrice) + '。' + nm + ' On achète ' + qty + ' paquets de biscuits pour un total de ' + H.money(total) + '. Quel est le prix moyen d\'un paquet de biscuits (en $) ?',
        H.money(each), [H.money(H.rd(total / 0.25, 1)), H.money(H.rd((total + extraPrice) / qty, 1)), H.money(H.rd(each + 0.5, 1))],
        '« 0.25 kg » et le « prix du chocolat » sont des données inutiles. Calculer directement prix total ÷ nombre de paquets : ' + H.fmt(total) + ' ÷ ' + qty + ' = ' + H.money(each) + '。',
        { mode: 'fill', trap: 'Information superflue (distracteur)' });
    },

    // --- Stage 3: 2 種高階思維／呈分試挑戰 ---
    function () { // T19 比較兩款包裝「哪款較划算」（單價比較＋節省金額）
      var priceA = H.rd(H.ri(18, 28) * 1.2, 1); // 6盒裝
      var unitA = H.rd(priceA / 6, 2);
      var unitB = H.rd(unitA - H.pick([0.3, 0.4, 0.5]), 2);
      var priceB = H.rd(unitB * 8, 2);
      var diff = H.rd(unitA - unitB, 2);
      return H.mkQ(3, 'Un supermarché vend deux lots de lait de la même marque : le lot A de 6 briques coûte ' + H.money(priceA) + ', et le lot B de 8 briques coûte ' + H.money(priceB) + '. En achetant le moins cher, combien économise-t-on en moyenne par brique (en $) ?',
        H.money(diff), [H.money(H.rd(Math.abs(priceB - priceA), 2)), H.money(unitB), H.money(H.rd(diff * 2, 2))],
        'Lot A par brique : ' + H.fmt(priceA) + ' ÷ 6 = ' + H.money(unitA) + '; lot B par brique : ' + H.fmt(priceB) + ' ÷ 8 = ' + H.money(unitB) + '; économie par brique : ' + H.fmt(unitA) + ' − ' + H.fmt(unitB) + ' = ' + H.money(diff) + '。',
        { mode: 'word', trap: 'Comparaison des prix unitaires entre lots' });
    },
    function () { // T20 兩段式餘料再分裝（先扣已用再除）
      var nm = H.pick(H.ADULTS);
      var total = H.rd(H.ri(52, 88) / 10, 1);
      var used = H.rd(H.ri(12, 24) / 10, 1);
      var rem = H.rd(total - used, 1);
      var pack = 0.4;
      var bags = Math.floor(rem / pack + 1e-9);
      var left = H.rd(rem - bags * pack, 2);
      return H.mkQ(3, nm + ' avait ' + H.fmt(total) + ' kg de farine. Après avoir utilisé ' + H.fmt(used) + ' kg pour faire un gâteau, on répartit le reste en petits sachets de 0.4 kg chacun. Combien de petits sachets peut-on remplir au maximum, et combien de kg de farine reste-t-il ?',
        bags + ' petits sachets, reste ' + H.fmt(left) + ' kg',
        [(bags + 1) + ' petits sachets, reste 0 kg', bags + ' petits sachets, reste ' + H.fmt(H.rd(left * 10, 1)) + ' kg', Math.floor(total / pack) + ' petits sachets, reste ' + H.fmt(left) + ' kg'],
        'Soustraire d\'abord la quantité utilisée : ' + H.fmt(total) + ' − ' + H.fmt(used) + ' = ' + H.fmt(rem) + ' kg ; puis diviser : ' + H.fmt(rem) + ' ÷ 0.4 = ' + bags + ' sachets, reste ' + H.fmt(left) + ' kg.',
        { mode: 'word', trap: 'Soustraction puis division + virgule du reste' });
    }
  ];

  // =========================================================================
  // 02. MATH-P6-02-PCT1：百分數認識及與小數、分數互化（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-02-PCT1'] = [
    function () { // T01 兩位百分數化小數
      var p = H.pick([18, 24, 36, 45, 62, 78, 84, 95]);
      return H.mkQ(1, 'Décompose ' + p + '% en nombre décimal :', H.fmt(p / 100, 2), [H.fmt(p / 10, 1), H.fmt(p / 1000, 3), String(p)],
        'Retirer « % » et déplacer la virgule de deux rangs vers la gauche : ' + p + '% = ' + H.fmt(p / 100, 2) + '。', { mode: 'fill' });
    },
    function () { // T02 小數化百分數
      var d = H.pick([0.15, 0.34, 0.56, 0.72, 0.85, 0.92]);
      return H.mkQ(1, 'Convertis le nombre décimal ' + d + ' en pourcentage :', Math.round(d * 100) + '%', [H.fmt(d * 10) + '%', Math.round(d * 1000) + '%', d + '%'],
        'Déplacer la virgule de deux rangs vers la droite et ajouter « % » : ' + d + ' × 100% = ' + Math.round(d * 100) + '%。', { mode: 'fill' });
    },
    function () { // T03 常見分數化百分數
      var pair = H.pick([[1, 4, 25], [3, 4, 75], [2, 5, 40], [3, 5, 60], [4, 5, 80], [3, 20, 15], [7, 20, 35], [9, 25, 36]]);
      return H.mkQ(1, 'Convertis la fraction ' + pair[0] + '/' + pair[1] + ' en pourcentage :', pair[2] + '%',
        [(pair[2] + 5) + '%', (pair[0] * 10) + '%', (100 - pair[2]) + '%'],
        pair[0] + '/' + pair[1] + ' × 100% = ' + pair[2] + '%。', { mode: 'fill' });
    },
    function () { // T04 百分數化最簡分數
      var p = H.pick([15, 24, 35, 45, 64, 72, 85]);
      var ans = H.frac(p, 100);
      return H.mkQ(1, 'Décompose ' + p + '% en fraction (donner la fraction irréductible) :', ans,
        [p + '/100', H.frac(100 - p, 100), p + '/10'],
        p + '% = ' + p + '/100, puis diviser le numérateur et le dénominateur par leur PGCD ' + H.gcd(p, 100) + ', et en simplifiant on obtient ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 八分之幾化百分數（必背 12.5% 倍數）
      var n = H.pick([1, 3, 5, 7]);
      var pct = H.rd((n * 100) / 8, 1);
      return H.mkQ(1, 'Convertis la fraction ' + n + '/8 en pourcentage :', H.fmt(pct) + '%',
        [(n * 12) + '%', H.fmt(pct + 10) + '%', H.fmt(pct / 10, 2) + '%'],
        'Rappel : 1/8 = 12.5%, donc ' + n + '/8 = ' + n + ' × 12.5% = ' + H.fmt(pct) + '%。', { mode: 'mc' });
    },
    function () { // T06 帶分數化百分數（大於 100%）
      var w = H.ri(1, 3);
      var pair = H.pick([[1, 4, 25], [1, 2, 50], [3, 4, 75], [2, 5, 40], [3, 5, 60]]);
      var pct = w * 100 + pair[2];
      return H.mkQ(1, 'Convertis le nombre mixte ' + w + ' et ' + pair[0] + '/' + pair[1] + ' en pourcentage :', pct + '%',
        [(w * 10 + pair[2]) + '%', pair[2] + '%', (pct + 10) + '%'],
        'Partie entière ' + w + ' = ' + (w * 100) + '%, plus ' + pair[0] + '/' + pair[1] + ' = ' + pair[2] + '%, soit au total ' + pct + '%。', { mode: 'fill' });
    },
    function () { // T07 大於 1 的小數化百分數
      var d = H.pick([1.05, 1.2, 1.35, 2.08, 2.4, 3.15]);
      var pct = Math.round(d * 100);
      return H.mkQ(1, 'Convertis le nombre décimal ' + d + ' en pourcentage :', pct + '%',
        [H.fmt(d * 10) + '%', (pct % 100) + '%', (pct * 10) + '%'],
        d + ' × 100% = ' + pct + '% (déplacer la virgule de deux rangs vers la droite).', { mode: 'fill' });
    },
    function () { // T08 含小數的百分數化小數（例如 37.5%）
      var p = H.pick([12.5, 37.5, 62.5, 87.5, 4.5, 6.5]);
      var ans = H.fmt(p / 100, 4);
      return H.mkQ(1, 'Décompose ' + p + '% en nombre décimal :', ans,
        [H.fmt(p / 10, 3), H.fmt(p / 1000, 5), String(p)],
        'Décaler la virgule de deux rangs vers la gauche : ' + p + '% = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 百格圖陰影比例概念
      var shaded = H.ri(18, 86);
      return H.mkQ(1, 'Sur une grille de 100 petits carrés identiques, ' + shaded + ' carrés sont coloriés. Quel pourcentage de la figure entière représente la partie blanche ?',
        (100 - shaded) + '%', [shaded + '%', (shaded - 10) + '%', (100 - shaded) + '/10'],
        'Lis bien la question sur « la partie blanche » : 100 − ' + shaded + ' = ' + (100 - shaded) + ' carrés, soit ' + (100 - shaded) + '%。', { mode: 'mc' });
    },
    function () { // T10 整數與百分數互化（1 = 100%）
      var k = H.ri(2, 6);
      return H.mkQ(1, 'Transforme l\'entier ' + k + ' converti en pourcentage donne :', (k * 100) + '%', [k + '%', (k * 10) + '%', (k * 1000) + '%'],
        '1 = 100%, donc ' + k + ' = ' + (k * 100) + '%。', { mode: 'mc' });
    },
    function () { // T11 百分數加減基本運算
      var a = H.ri(25, 65);
      var b = H.ri(12, 30);
      var ans = a + b;
      return H.mkQ(1, 'Calcule : ' + a + '% + ' + b + '% = ?', ans + '%', [(a - b) + '%', H.fmt(ans / 100, 2) + '%', (ans + 10) + '%'],
        'Comme ce sont tous des pourcentages, on peut additionner directement les nombres : ' + a + '% + ' + b + '% = ' + ans + '%。', { mode: 'fill' });
    },
    function () { // T12 1 減去百分數
      var p = H.pick([18, 27, 34, 46, 58, 63, 72]);
      return H.mkQ(1, 'Calculer : 1 − ' + p + '% = ? (Réponse en pourcentage)', (100 - p) + '%',
        [(p - 1) + '%', (90 - p) + '%', H.fmt((100 - p) / 100, 2) + '%'],
        'Convertir d\'abord 1 en 100%, 100% − ' + p + '% = ' + (100 - p) + '%。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 個位百分數化小數（漏補十分位 0 的經典陷阱）
      var p = H.ri(2, 9);
      var ans = '0.0' + p;
      return H.mkQ(2, 'Que vaut le pourcentage « ' + p + '% » en nombre décimal ?', ans,
        ['0.' + p, '0.00' + p, String(p)],
        'Piège fréquent : ' + p + '% = ' + p + '/100 = 0.0' + p + ', ne décale surtout pas d\'un seul rang en écrivant 0. ' + p + '(0.' + p + ' représente ' + (p * 10) + '%)。',
        { mode: 'mc', trap: 'Décalage et ajout de 0 pour un pourcentage à un chiffre' });
    },
    function () { // T14 小於 1% 的百分數化小數（例如 0.5% = 0.005）
      var p = H.pick([0.2, 0.4, 0.5, 0.8]);
      var ans = H.fmt(p / 100, 3);
      return H.mkQ(2, 'Décompose ' + p + '% en nombre décimal :', ans,
        [H.fmt(p / 10, 2), String(p), H.fmt(p / 1000, 4)],
        'Décaler la virgule de deux rangs vers la gauche : ' + p + '% = ' + ans + ' (à ne pas confondre avec ' + H.fmt(p / 10, 2) + ')。',
        { mode: 'fill', trap: 'Moins de 1% en décimal : ajouter deux 0' });
    },
    function () { // T15 除不盡分數化百分數（以帶分數表示，約至最簡）
      var pair = H.pick([[1, 3, '33 1/3%'], [2, 3, '66 2/3%'], [1, 6, '16 2/3%'], [5, 6, '83 1/3%'], [1, 7, '14 2/7%']]);
      return H.mkQ(2, 'Convertis la fraction ' + pair[0] + '/' + pair[1] + ' en pourcentage (sous forme de nombre mixte réduit à sa fraction irréductible) :', pair[2],
        ['33%', '66%', '16 4/6%'],
        pair[0] + '/' + pair[1] + ' × 100% = ' + (pair[0] * 100) + '/' + pair[1] + '% = ' + pair[2] + ' (la partie fractionnaire doit être irréductible).',
        { mode: 'fill', trap: 'Fraction non exacte en pourcentage mixte irréductible' });
    },
    function () { // T16 分數、小數、百分數混合排序（全對才給分！）
      var pack = H.pick([
        { arr: ['0.62', '5/8', '60%'], sorted: '60% < 0.62 < 5/8', w1: '60% < 5/8 < 0.62', w2: '0.62 < 60% < 5/8', w3: '5/8 < 0.62 < 60%', note: 'Tout convertir en pourcentages : 60% < 62% < 62.5% (5/8)' },
        { arr: ['7/20', '38%', '0.308'], sorted: '0.308 < 7/20 < 38%', w1: '7/20 < 0.308 < 38%', w2: '0.308 < 38% < 7/20', w3: '38% < 7/20 < 0.308', note: 'Tout convertir en pourcentages : 30.8% < 35% (7/20) < 38%' },
        { arr: ['1.08', '1 1/5', '115%'], sorted: '1.08 < 115% < 1 1/5', w1: '1.08 < 1 1/5 < 115%', w2: '115% < 1.08 < 1 1/5', w3: '1 1/5 < 115% < 1.08', note: 'Tout convertir en pourcentages : 108% < 115% < 120% (1 1/5)' }
      ]);
      return H.mkQ(2, 'Écris « ' + pack.arr.join(', ') + ' » du plus petit au plus grand (tout doit être juste) :', pack.sorted,
        [pack.w1, pack.w2, pack.w3], pack.note + ', puis les remettre dans leur écriture d\'origine.',
        { mode: 'mc', trap: 'Ordre croissant : fractions, décimaux et pourcentages (tout juste requis)' });
    },
    function () { // T17 含小數的百分數化最簡分數（例如 12.5% = 1/8, 37.5% = 3/8）
      var pair = H.pick([[12.5, '1/8'], [37.5, '3/8'], [62.5, '5/8'], [87.5, '7/8'], [2.5, '1/40'], [7.5, '3/40']]);
      return H.mkQ(2, 'Décompose ' + pair[0] + '% en fraction irréductible :', pair[1],
        [pair[0] + '/100', '1/4', '3/20'],
        pair[0] + '% = ' + (pair[0] * 10) + '/1000 ; en simplifiant le numérateur et le dénominateur, on obtient ' + pair[1] + '。',
        { mode: 'fill', trap: 'Pourcentage décimal mis en fraction irréductible' });
    },
    function () { // T18 概念判斷：哪一個數與指定值「不相等」（反問陷阱！）
      var pack = H.pick([
        { q: '3/4', eq: ['75%', '0.75', '15/20'], neq: '7.5%' },
        { q: '2/5', eq: ['40%', '0.4', '4/10'], neq: '0.04' },
        { q: '1 1/4', eq: ['125%', '1.25', '5/4'], neq: '12.5%' }
      ]);
      return H.mkQ(2, 'Lequel des nombres suivants N\'EST PAS égal à « ' + pack.q + ' » ?', pack.neq, pack.eq,
        'Attention à la consigne : PAS égal ! ' + pack.eq.join(', ') + ' sont tous égaux à ' + pack.q + ', seul ' + pack.neq + ' n\'est pas égal.',
        { mode: 'mc', trap: 'Piège de formulation négative : « pas égal »' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 找介乎兩數之間的百分數
      var lo = H.pick([['1/3', 33.33], ['3/8', 37.5], ['5/8', 62.5]]);
      var ans = lo[0] === '1/3' ? '35%' : (lo[0] === '3/8' ? '39%' : '65%');
      var hi = lo[0] === '1/3' ? '0.38' : (lo[0] === '3/8' ? '2/5' : '0.68');
      return H.mkQ(3, 'Quel pourcentage est compris entre ' + lo[0] + ' et ' + hi + ' ?', ans,
        [lo[0] === '1/3' ? '32%' : '36%', lo[0] === '1/3' ? '38.5%' : '70%', '3.5%'],
        'Convertir les deux bornes en pourcentages pour comparer : ' + lo[0] + ' ≈ ' + lo[1] + '%，' + hi + ' = ' + (hi === '2/5' ? '40%' : Math.round(parseFloat(hi) * 100) + '%') + ', seul ' + ans + ' se trouve dans l\'intervalle.',
        { mode: 'mc', trap: 'Encadrement et comparaison' });
    },
    function () { // T20 帶分數與百分數混合算式（先統一形式再計）
      var w = H.pick([1, 2]);
      var p = H.pick([25, 40, 60, 75]);
      var addDec = H.pick([0.2, 0.35, 0.5]);
      var ansPct = Math.round((w + p / 100 + addDec) * 100);
      return H.mkQ(3, 'Calcule : ' + w + ' et ' + H.frac(p, 100) + ' + ' + addDec + ' − 50% = ? (Réponse en pourcentage)',
        (ansPct - 50) + '%', [(ansPct + 50) + '%', (ansPct - 5) + '%', H.fmt((ansPct - 50) / 100, 2) + '%'],
        'Tout convertir en pourcentages pour calculer : ' + (w * 100 + p) + '% + ' + Math.round(addDec * 100) + '% − 50% = ' + (ansPct - 50) + '%。',
        { mode: 'word', trap: 'Calcul mixte : fractions, décimaux et pourcentages' });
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
      return H.mkQ(1, H.pick(H.CLUBS) + ' L\'équipe compte ' + tot + ' membres, dont ' + pct + '% sont dans les grandes classes. Combien y a-t-il de membres des grandes classes ?',
        H.fmt(ans) + ' personnes', [H.fmt(tot - ans) + ' personnes', H.fmt(ans + 10) + ' personnes', H.fmt(H.rd(tot / pct, 1)) + ' personnes'],
        'Partie = Total × Pourcentage = ' + tot + ' × ' + pct + '% = ' + H.fmt(ans) + ' élèves.', { mode: 'fill' });
    },
    function () { // T02 求 A 佔 B 的百分之幾
      var tot = H.pick([25, 40, 50, 80, 200]);
      var part = H.rd((tot * H.pick([20, 30, 35, 45, 60, 75])) / 100, 0);
      var pct = H.rd((part / tot) * 100, 1);
      return H.mkQ(1, 'Une classe de 6e année compte ' + tot + ' élèves. Aujourd\'hui, ' + part + ' élèves participent à la récitation du matin. Quel pourcentage de la classe y participe ?',
        H.fmt(pct) + '%', [H.fmt(100 - pct) + '%', H.fmt(pct / 10) + '%', part + '%'],
        'Pourcentage = (' + part + ' ÷ ' + tot + ') × 100% = ' + H.fmt(pct) + '%。', { mode: 'fill' });
    },
    function () { // T03 求餘下部分（先減百分率再乘）
      var tot = H.pick([120, 160, 200, 250, 400]);
      var used = H.pick([20, 30, 35, 45, 60]);
      var ans = H.rd(tot * (100 - used) / 100, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' Il y a un livre de BD de ' + tot + ' pages. On en a déjà lu ' + used + '%. Combien de pages reste-t-il à lire ?',
        H.fmt(ans) + ' pages', [H.fmt(tot - ans) + ' pages', (100 - used) + ' pages', H.fmt(ans + 20) + ' pages'],
        'Pages non lues = ' + tot + ' × (1 − ' + used + '%) = ' + tot + ' × ' + (100 - used) + '% = ' + H.fmt(ans) + ' pages.', { mode: 'word' });
    },
    function () { // T04 增加了 X% 後的新數值
      var orig = H.pick([80, 120, 150, 200, 250, 400]);
      var inc = H.pick([10, 15, 20, 25, 30]);
      var ans = H.rd(orig * (1 + inc / 100), 1);
      return H.mkQ(1, 'Le mois dernier, la bibliothèque a prêté ' + orig + ' livres. Ce mois-ci, les prêts ont augmenté de ' + inc + '%. Combien de livres ont été prêtés ce mois-ci ?',
        H.fmt(ans) + ' livre(s)', [H.fmt(orig + inc) + ' livre(s)', H.fmt(H.rd(orig * inc / 100, 1)) + ' livre(s)', H.fmt(H.rd(orig * (1 - inc / 100), 1)) + ' livre(s)'],
        'Nouvelle valeur = Valeur initiale × (1 + ' + inc + '%) = ' + orig + ' × ' + (100 + inc) + '% = ' + H.fmt(ans) + ' livre(s).', { mode: 'word' });
    },
    function () { // T05 減少了 X% 後的新數值
      var orig = H.pick([100, 150, 200, 240, 300, 500]);
      var dec = H.pick([10, 15, 20, 25, 30]);
      var ans = H.rd(orig * (1 - dec / 100), 1);
      return H.mkQ(1, 'Par rapport aux ' + orig + ' kWh du mois dernier, la consommation d\'électricité de l\'école a diminué de ' + dec + '% ce mois-ci. Quelle est la consommation de ce mois-ci (en kWh) ?',
        H.fmt(ans) + ' kWh', [H.fmt(orig - dec) + ' kWh', H.fmt(H.rd(orig * dec / 100, 1)) + ' kWh', H.fmt(H.rd(orig * (1 + dec / 100), 1)) + ' kWh'],
        'Consommation de ce mois-ci = ' + orig + ' × (1 − ' + dec + '%) = ' + H.fmt(ans) + ' kWh.', { mode: 'fill' });
    },
    function () { // T06 求增加了百分之幾
      var orig = H.pick([40, 50, 80, 100, 200]);
      var pct = H.pick([15, 20, 25, 30, 40]);
      var now = orig + (orig * pct) / 100;
      return H.mkQ(1, 'Le prix d\'un magazine est passé de ' + orig + ' € à ' + now + ' €. De quel pourcentage le prix a-t-il augmenté ?',
        pct + '%', [(now - orig) + '%', H.fmt(H.rd(((now - orig) / now) * 100, 1)) + '%', (100 + pct) + '%'],
        'Pourcentage d\'augmentation = (Nouvelle valeur − Valeur initiale) ÷ Valeur initiale × 100% = (' + now + ' − ' + orig + ') ÷ ' + orig + ' × 100% = ' + pct + '% (le dénominateur est toujours la valeur initiale !).', { mode: 'fill' });
    },
    function () { // T07 求減少了百分之幾
      var orig = H.pick([50, 80, 100, 200, 250]);
      var pct = H.pick([10, 20, 25, 30, 40]);
      var now = orig - (orig * pct) / 100;
      return H.mkQ(1, 'Le volume d\'eau du réservoir est passé de ' + orig + ' dizaines de milliers de m³ à ' + now + ' dizaines de milliers de m³. De quel pourcentage a-t-il diminué ?',
        pct + '%', [(orig - now) + '%', (100 - pct) + '%', H.fmt(H.rd(((orig - now) / now) * 100, 1)) + '%'],
        'Pourcentage de diminution = (' + orig + ' − ' + now + ') ÷ ' + orig + ' × 100% = ' + pct + '%。', { mode: 'fill' });
    },
    function () { // T08 及格率／出席率計算
      var tot = H.pick([40, 50, 80, 200]);
      var absent = H.pick([2, 4, 6, 8]);
      var present = tot - absent;
      var rate = H.rd((present / tot) * 100, 1);
      return H.mkQ(1, 'La 6e année compte ' + tot + ' élèves. Aujourd\'hui, ' + absent + ' absents. Quel est le taux de présence aujourd\'hui ?',
        H.fmt(rate) + '%', [H.fmt(100 - rate) + '%', present + '%', H.fmt(rate - 5) + '%'],
        'Calculer d\'abord le nombre de présents : ' + tot + ' − ' + absent + ' = ' + present + ' élèves ; taux de présence = ' + present + ' ÷ ' + tot + ' × 100% = ' + H.fmt(rate) + '%。', { mode: 'fill' });
    },
    function () { // T09 兩項佔比相加
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = H.pick([25, 30, 35]);
      var p2 = H.pick([15, 20, 25]);
      var ans = H.rd(tot * (p1 + p2) / 100, 0);
      return H.mkQ(1, 'Un stand du salon du livre propose ' + tot + ' livres au total : les livres d\'histoires représentent ' + p1 + '% et les livres scientifiques ' + p2 + '%. Combien de livres y a-t-il au total dans ces deux catégories ?',
        ans + ' livre(s)', [H.rd(tot * p1 / 100, 0) + ' livre(s)', H.rd(tot * (100 - p1 - p2) / 100, 0) + ' livre(s)', (ans + 20) + ' livre(s)'],
        'Total représenté : (' + p1 + '% + ' + p2 + '%) = ' + (p1 + p2) + '%, soit ' + tot + ' × ' + (p1 + p2) + '% = ' + ans + ' livre(s).', { mode: 'fill' });
    },
    function () { // T10 兩項佔比之差
      var tot = H.pick([200, 250, 300, 400]);
      var p1 = H.pick([45, 50, 55, 60]);
      var p2 = H.pick([20, 25, 30]);
      var ans = H.rd(tot * (p1 - p2) / 100, 0);
      return H.mkQ(1, 'Pour la journée de plantation de l\'école, il y a ' + tot + ' plantes en pot : les roses représentent ' + p1 + '% et les tournesols ' + p2 + '%. Combien y a-t-il de pots de roses de plus que de tournesols ?',
        ans + ' pots', [(p1 - p2) + ' pots', H.rd(tot * (p1 + p2) / 100, 0) + ' pots', (ans + 10) + ' pots'],
        'Différence : ' + tot + ' × (' + p1 + '% − ' + p2 + '%) = ' + tot + ' × ' + (p1 - p2) + '% = ' + ans + ' pots.', { mode: 'word' });
    },
    function () { // T11 已知部分與百分率求總數（基本逆推）
      var pct = H.pick([20, 25, 40, 50]);
      var tot = H.pick([80, 120, 160, 200, 240]);
      var part = (tot * pct) / 100;
      return H.mkQ(1, H.pick(H.NAMES) + ' a collectionné ' + part + ' autocollants, ce qui correspond exactement à ' + pct + '% de la collection complète. Combien d\'autocollants compte la collection complète ?',
        tot + ' autocollants', [H.rd(part * pct / 100, 1) + ' autocollants', (part + pct) + ' autocollants', (tot + 40) + ' autocollants'],
        'Total = Partie ÷ Pourcentage = ' + part + ' ÷ ' + pct + '% = ' + tot + ' autocollants.', { mode: 'fill' });
    },
    function () { // T12 男生女生比例轉化
      var boysPct = H.pick([42, 45, 48, 55, 58, 62]);
      var tot = H.pick([100, 200, 300]);
      var girls = (tot * (100 - boysPct)) / 100;
      return H.mkQ(1, 'La chorale compte ' + tot + ' membres, dont ' + boysPct + '% de garçons. Combien y a-t-il de filles ?',
        girls + ' personnes', [(tot - girls) + ' personnes', (100 - boysPct) + ' personnes', (girls + 10) + ' personnes'],
        'Les filles représentent 100% − ' + boysPct + '% = ' + (100 - boysPct) + '%, il y a donc ' + tot + ' × ' + (100 - boysPct) + '% = ' + girls + ' élèves.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 逆向求原值：A 比 B 多 X%，已知 A 求 B！
      var p = H.pickTwo(H.NAMES);
      var pct = H.pick([20, 25, 50]);
      var b = H.pick([60, 80, 100, 120, 160]);
      var a = b * (1 + pct / 100);
      return H.mkQ(2, p[0] + ' a un argent de poche de ' + a + ' €. Par rapport à ' + p[1] + ' plus ' + pct + '%。' + p[1] + ' a combien d\'argent de poche (en €) ?',
        b + ' €', [H.fmt(a * (1 - pct / 100)) + ' €', (a - pct) + ' €', H.fmt(a * (1 + pct / 100)) + ' €'],
        'Piège classique de comparaison inversée ! La référence (100%) est ' + p[1] + ', donc ' + p[0] + ' correspond à (1 + ' + pct + '%) ; pour trouver ' + p[1] + ', il faut diviser : ' + a + ' ÷ (1 + ' + pct + '%) = ' + b + ' € (ne pas calculer ' + a + ' × (1 − ' + pct + '%)!)。',
        { mode: 'mc', trap: 'Comparaison inversée : A a X% de plus que B, trouver B' });
    },
    function () { // T14 逆向求原值：A 比 B 少 X%，已知 A 求 B！
      var pct = H.pick([20, 25, 40]);
      var b = H.pick([100, 150, 200, 250]);
      var a = b * (1 - pct / 100);
      return H.mkQ(2, 'Une paire de baskets est actuellement vendue ' + a + ' €, soit ' + pct + '% de moins que son prix initial. Quel était son prix initial (en €) ?',
        b + ' €', [H.fmt(a * (1 + pct / 100)) + ' €', (a + pct) + ' €', H.fmt(a / (pct / 100)) + ' €'],
        'Le prix actuel correspond à (1 − ' + pct + '%) = ' + (100 - pct) + '% du prix initial ; prix initial = ' + a + ' ÷ ' + (100 - pct) + '% = ' + b + ' € (ne pas multiplier directement le prix actuel par 1 + ' + pct + '%)。',
        { mode: 'word', trap: 'Comparaison inversée : X% de moins que le prix initial, trouver le prix initial' });
    },
    function () { // T15 「佔餘下的 X%」高年級王牌陷阱！
      var nm = H.pick(H.NAMES);
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = H.pick([20, 25, 40]);
      var p2 = H.pick([25, 50, 60]);
      var rem1 = tot * (100 - p1) / 100;
      var day2 = H.rd(rem1 * p2 / 100, 1);
      var wrong = H.rd(tot * p2 / 100, 1);
      return H.mkQ(2, nm + ' avait ' + tot + ' €. Le premier jour, il/elle dépense ' + p1 + '% du total, puis le deuxième jour ' + p2 + '% du reste. Combien a-t-il/elle dépensé le deuxième jour (en €) ?',
        H.fmt(day2) + ' €', [H.fmt(wrong) + ' €', H.fmt(rem1 - day2) + ' €', H.fmt(tot - rem1 + day2) + ' €'],
        'Piège classique « ' + p2 + '% du reste » ! Après le premier jour, il reste ' + tot + ' × (1 − ' + p1 + '%) = ' + rem1 + ' €, et le deuxième jour on dépense ' + rem1 + ' × ' + p2 + '% = ' + H.fmt(day2) + ' € (ne pas utiliser directement ' + tot + ' × ' + p2 + '%)。',
        { mode: 'word', trap: 'Pourcentage : « X% du reste »' });
    },
    function () { // T16 「A 比 B 多 25%，則 B 比 A 少百分之幾？」（基準量轉換！）
      var pack = H.pick([
        { up: 25, down: '20%', w1: '25%', w2: '15%', w3: '75%' },
        { up: 20, down: '16 2/3%', w1: '20%', w2: '25%', w3: '80%' },
        { up: 50, down: '33 1/3%', w1: '50%', w2: '25%', w3: '66 2/3%' }
      ]);
      return H.mkQ(2, 'Le nombre A est supérieur au nombre B de ' + pack.up + '%. De quel pourcentage le nombre B est-il inférieur au nombre A ?', pack.down,
        [pack.w1, pack.w2, pack.w3],
        'Posons B = 100, alors A = ' + (100 + pack.up) + '; B est inférieur à A de ' + pack.up + ' ÷ ' + (100 + pack.up) + ' × 100% = ' + pack.down + ' (le dénominateur est devenu A, la réponse n\'est surtout pas ' + pack.up + '%!)。',
        { mode: 'mc', trap: 'Piège d\'inversion de la référence' });
    },
    function () { // T17 多餘資訊干擾 ＋ 求部分百分比
      var apples = H.pick([30, 45, 60]);
      var oranges = H.pick([20, 35, 40]);
      var choc = H.ri(15, 35);
      var fruitTot = apples + oranges;
      var pct = H.rd((apples / fruitTot) * 100, 1);
      return H.mkQ(2, 'Sur la table de la fête, il y a ' + apples + ' pommes, ' + oranges + ' oranges et ' + choc + ' chocolats. Quel pourcentage de tous les FRUITS représentent les pommes ?',
        H.fmt(pct) + '%', [H.fmt(H.rd((apples / (fruitTot + choc)) * 100, 1)) + '%', H.fmt(100 - pct) + '%', apples + '%'],
        'Information inutile : les chocolats ne sont pas des fruits ! Nombre total de fruits = ' + apples + ' + ' + oranges + ' = ' + fruitTot + ' fruits, les pommes représentent ' + apples + ' ÷ ' + fruitTot + ' × 100% = ' + H.fmt(pct) + '%。',
        { mode: 'fill', trap: 'Distracteur inutile (le chocolat n\'est pas un fruit)' });
    },
    function () { // T18 隱藏數量（兩打 / 一打半）＋ 損壞率
      var dozens = H.pick([2, 3, 4]);
      var total = dozens * 12;
      var badPct = 25;
      var good = (total * 75) / 100;
      return H.mkQ(2, 'Un primeur reçoit ' + dozens + ' douzaines d\'œufs. Après vérification, ' + badPct + '% sont cassés. Combien d\'œufs intacts reste-t-il ?',
        good + ' œufs', [(total - good) + ' œufs', (dozens * 3) + ' œufs', (good + 6) + ' œufs'],
        'Convertir d\'abord la quantité cachée : ' + dozens + ' douzaine(s) = ' + total + ' pièces ; intactes : 1 − 25 % = 75 %, soit ' + total + ' × 75% = ' + good + ' animaux.',
        { mode: 'fill', trap: 'Quantité cachée (1 douzaine = 12) + on demande les intactes, pas les cassées' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 先加價 X% 再減價 X%（必定比原價低！）
      var orig = H.pick([200, 400, 500, 1000]);
      var pct = H.pick([10, 20]);
      var finalP = orig * (1 + pct / 100) * (1 - pct / 100);
      var diffPct = (pct * pct) / 100;
      return H.mkQ(3, 'Une paire de baskets au prix initial de ' + orig + ' € subit d\'abord une hausse de ' + pct + '%, puis un mois plus tard une baisse de ' + pct + '% sur le nouveau prix. De combien d\'euros le prix final est-il inférieur au prix initial ?',
        H.fmt(orig - finalP) + ' €', ['0 € (identique au prix initial)', H.fmt(orig * pct / 100) + ' €', H.fmt(orig - finalP + 10) + ' €'],
        'Après la hausse : ' + orig + ' × (1 + ' + pct + '%) = ' + (orig * (1 + pct / 100)) + ' € ; puis après baisse : × (1 − ' + pct + '%) = ' + finalP + ' €, inférieur au prix initial de ' + (orig - finalP) + ' € (baisse nette de ' + diffPct + '%, et pas du tout inchangé !).',
        { mode: 'word', trap: 'Hausse puis baisse du même pourcentage = baisse assurée' });
    },
    function () { // T20 兩次「餘下百分比」逆推原總數
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = 20; // 餘 80%
      var p2 = 25; // 餘 80% * 75% = 60%
      var left = (tot * 60) / 100;
      return H.mkQ(3, H.pick(H.NAMES) + ' dépense ' + p1 + '% de son argent de poche pour acheter des livres, puis ' + p2 + '% du reste pour des fournitures, et il lui reste finalement ' + left + ' €. Combien d\'euros avait-elle au départ ? (Écris le calcul.)',
        tot + ' €', [H.fmt(H.rd(left / 0.55, 1)) + ' €', (left * 2) + ' €', (tot + 50) + ' €'],
        'Part restante : (1 − 20 %) × (1 − 25 %) = 80 % × 75 % = 60 % ; montant initial = ' + left + ' ÷ 60% = ' + tot + ' € (ne surtout pas soustraire à tort 1 − 20 % − 25 % = 55 %).',
        { mode: 'word', trap: 'Retrouver le total à partir de « X % du reste »' });
    }
  ];

  // =========================================================================
  // 04. MATH-P6-04-DISCOUNT：折扣與日常百分比應用（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-04-DISCOUNT'] = [
    function () { // T01 基本幾折求售價（八折 / 七折 / 九折）
      var disc = H.pick([[8, '80 % du prix (−20 %)', 0.8], [7, '70 % du prix (−30 %)', 0.7], [9, '90 % du prix (−10 %)', 0.9], [6, '60 % du prix (−40 %)', 0.6]]);
      var mp = H.pick([120, 150, 200, 250, 320, 400]);
      var sp = H.rd(mp * disc[2], 1);
      return H.mkQ(1, 'Combien de côtés droits possède un ' + H.pick(H.ITEMS_SPORT) + ' Prix affiché : ' + mp + ' €, vendu actuellement à ' + disc[1] + ', quel est le prix réduit en euros ?',
        H.money(sp), [H.money(mp - sp), H.money(mp - disc[0] * 10), H.money(sp + 20)],
        disc[1] + ' C\'est-à-dire vendu à ' + (disc[2] * 100) + '% du prix affiché : ' + mp + ' × ' + (disc[2] * 100) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位折扣（八五折 / 七五折 / 九五折）
      var disc = H.pick([['85 % du prix (−15 %)', 0.85], ['75 % du prix (−25 %)', 0.75], ['95 % du prix (−5 %)', 0.95], ['65 % du prix (−35 %)', 0.65]]);
      var mp = H.pick([160, 200, 240, 320, 400]);
      var sp = H.rd(mp * disc[1], 1);
      return H.mkQ(1, H.pick(H.SHOPS) + ' organise une grande braderie : les articles au prix initial de ' + mp + ' € sont tous vendus à ' + disc[0] + '. Quel est le prix actuel en euros ?',
        H.money(sp), [H.money(mp - sp), H.money(H.rd(mp * (disc[1] - 0.1), 1)), H.money(sp + 15)],
        disc[0] + ' = ' + Math.round(disc[1] * 100) + '% ; prix de vente = ' + mp + ' × ' + Math.round(disc[1] * 100) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T03 求便宜了（節省了）多少元
      var disc = H.pick([['80 % du prix (−20 %)', 0.8], ['70 % du prix (−30 %)', 0.7], ['85 % du prix (−15 %)', 0.85], ['75 % du prix (−25 %)', 0.75]]);
      var mp = H.pick([120, 200, 280, 360, 400]);
      var save = H.rd(mp * (1 - disc[1]), 1);
      return H.mkQ(1, 'Une paire de baskets au prix initial de ' + mp + ' € pour un manteau vendu à ' + disc[0] + ', combien le client économise-t-il en achetant ce manteau ?',
        H.money(save), [H.money(mp - save), H.money(save + 10), H.money(H.rd(save / 2, 1))],
        'Économie = prix affiché × (1 − ' + Math.round(disc[1] * 100) + '%) = ' + mp + ' × ' + Math.round((1 - disc[1]) * 100) + '% = ' + H.money(save) + '。', { mode: 'fill' });
    },
    function () { // T04 已知原價與售價求折扣（幾折）
      var pair = H.pick([[0.8, '80 % du prix (−20 %)'], [0.7, '70 % du prix (−30 %)'], [0.75, '75 % du prix (−25 %)'], [0.85, '85 % du prix (−15 %)'], [0.6, '60 % du prix (−40 %)']]);
      var mp = H.pick([100, 200, 400]);
      var sp = mp * pair[0];
      return H.mkQ(1, 'Une paire de baskets au prix initial de ' + mp + ' € est soldée à ' + sp + ' €. Quel pourcentage du prix initial cela représente-t-il ?',
        pair[1], ['20 % du prix (−80 %)', '30 % du prix (−70 %)', pair[1] === '80 % du prix (−20 %)' ? '75 % du prix (−25 %)' : '80 % du prix (−20 %)'],
        'Taux payé = prix soldé ÷ prix initial × 100 % = ' + sp + ' ÷ ' + mp + ' × 100% = ' + Math.round(pair[0] * 100) + '%, soit ' + pair[1] + '。', { mode: 'mc' });
    },
    function () { // T05 買多件折實總價
      var nm = H.pick(H.NAMES);
      var item = H.pick(H.ITEMS_STATIONERY);
      var mp = H.pick([20, 25, 30, 40]);
      var qty = H.ri(3, 6);
      var disc = H.pick([['80 % du prix (−20 %)', 0.8], ['90 % du prix (−10 %)', 0.9]]);
      var ans = H.rd(mp * qty * disc[1], 1);
      return H.mkQ(1, 'Chaque ' + item + ' Prix affiché : ' + mp + ' €, ' + nm + ' On achète ' + qty + ' articles avec l\'offre ' + disc[0] + ', combien faut-il payer au total en euros ?',
        H.money(ans), [H.money(mp * qty), H.money(mp * qty - ans), H.money(ans + mp)],
        'Prix total = ' + mp + ' × ' + qty + ' × ' + Math.round(disc[1] * 100) + '% = ' + H.money(ans) + '。', { mode: 'word' });
    },
    function () { // T06 銀行單利息（1 年）
      var p = H.pick([2000, 4000, 5000, 8000, 10000]);
      var r = H.pick([2, 3, 4, 5]);
      var inter = (p * r) / 100;
      return H.mkQ(1, H.pick(H.ADULTS) + ' Décompose ' + p + ' € déposés à la banque à un taux d\'intérêt annuel de ' + r + '%, combien d\'euros d\'intérêts obtient-on après 1 an ?',
        inter + ' €', [(p + inter) + ' €', (inter * 10) + ' €', (inter / 2) + ' €'],
        'Intérêt simple = capital × taux annuel × durée = ' + p + ' × ' + r + '% × 1 = ' + inter + ' €.', { mode: 'fill' });
    },
    function () { // T07 銀行本利和（2 年）
      var p = H.pick([5000, 6000, 8000, 10000]);
      var r = H.pick([2, 3, 4]);
      var inter = (p * r * 2) / 100;
      return H.mkQ(1, H.pick(H.ADULTS) + ' Décompose ' + p + ' € en dépôt à terme pour 2 ans à un taux annuel de ' + r + '%, quel montant total (capital + intérêts) récupère-t-on à l\'échéance ?',
        (p + inter) + ' €', [inter + ' €', (p + inter / 2) + ' €', (p + inter * 2) + ' €'],
        'Intérêts sur 2 ans = ' + p + ' × ' + r + '% × 2 = ' + inter + ' € ; capital + intérêts = ' + p + ' + ' + inter + ' = ' + (p + inter) + ' €.', { mode: 'word' });
    },
    function () { // T08 盈利與成本（賺 X%）
      var cost = H.pick([80, 120, 150, 200, 300]);
      var prof = H.pick([15, 20, 25, 30]);
      var sp = H.rd(cost * (1 + prof / 100), 1);
      return H.mkQ(1, 'Un magasin de jouets achète une boîte de maquette au prix coûtant de ' + cost + ' € et la revend avec un bénéfice de ' + prof + '%. Quel est le prix de vente en euros ?',
        H.money(sp), [H.money(sp - cost), H.money(cost + prof), H.money(H.rd(cost * (1 - prof / 100), 1))],
        'Prix de vente = coût × (1 + ' + prof + '%) = ' + cost + ' × ' + (100 + prof) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T09 虧蝕計算（蝕 X%）
      var cost = H.pick([100, 150, 200, 250, 400]);
      var loss = H.pick([10, 15, 20, 30]);
      var sp = H.rd(cost * (1 - loss / 100), 1);
      return H.mkQ(1, 'Un commerçant achète un article à ' + cost + ' € et le liquide avec une perte de ' + loss + '%. Quel est le prix de vente de cet article en euros ?',
        H.money(sp), [H.money(cost - sp), H.money(cost - loss), H.money(H.rd(cost * (1 + loss / 100), 1))],
        'Prix de vente = ' + cost + ' × (1 − ' + loss + '%) = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T10 餐廳加一服務費（香港日常必考！）
      var bill = H.pick([120, 150, 180, 240, 300, 360]);
      var total = H.rd(bill * 1.1, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' Une famille déjeune au restaurant ; le prix initial des plats s\'élève à ' + bill + ' €, plus 10 % de frais de service. Quel est le montant total à payer ?',
        H.money(total), [H.money(bill * 0.1), H.money(bill + 1), H.money(bill + 10)],
        'Frais de service (10 %) = ' + bill + ' × 10% = ' + (bill * 0.1) + ' € ; total à payer = ' + bill + ' × (1 + 10%) = ' + H.money(total) + '。', { mode: 'fill' });
    },
    function () { // T11 折扣後找回金額
      var mp = H.pick([120, 160, 180, 220]);
      var sp = H.rd(mp * 0.75, 1);
      var pay = 200;
      var chg = H.rd(pay - sp, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' achète un cartable affiché à ' + mp + ' €, soldé à 75 % du prix (−25 %), et paie avec un billet de 200 €. Combien doit-on lui rendre ?',
        H.money(chg), [H.money(sp), H.money(200 - mp), H.money(chg + 10)],
        'Prix réduit = ' + mp + ' × 75% = ' + H.money(sp) + '; monnaie rendue = 200 − ' + H.fmt(sp) + ' = ' + H.money(chg) + '。', { mode: 'word' });
    },
    function () { // T12 買二送一 / 買三送一相等於幾折
      var pack = H.pick([
        { txt: '3 achetés, 1 offert', ans: '75 % du prix (−25 %)', w: ['30 % du prix (−70 %)', '25 % du prix (−75 %)', '67 % du prix (−33 %)'], note: 'Payer 3 articles pour en obtenir 4 : 3 ÷ 4 = 75 % = 75 % du prix (−25 %)' },
        { txt: '4 achetés, 1 offert', ans: '80 % du prix (−20 %)', w: ['20 % du prix (−80 %)', '75 % du prix (−25 %)', '85 % du prix (−15 %)'], note: 'Payer 4 articles pour en obtenir 5 : 4 ÷ 5 = 80 % = 80 % du prix (−20 %)' },
        { txt: '1 acheté, 1 offert', ans: '50 % du prix (−50 %)', w: ['10 % du prix (−90 %)', '90 % du prix (−10 %)', '75 % du prix (−25 %)'], note: 'Payer 1 article pour en obtenir 2 : 1 ÷ 2 = 50 % = 50 % du prix (−50 %)' }
      ]);
      return H.mkQ(1, 'Au supermarché, les boissons sont en promo « ' + pack.txt + ' » (même prix par bouteille). À quel pourcentage du prix initial cette offre équivaut-elle ?',
        pack.ans, pack.w, pack.note + '。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 中文「八折」vs 英文「20% OFF」混淆陷阱！
      var offPct = H.pick([20, 25, 30, 15]);
      var mp = H.pick([200, 300, 400]);
      var sp = H.rd(mp * (100 - offPct) / 100, 1);
      return H.mkQ(2, 'Une affiche du magasin indique « ' + offPct + '% OFF sur tout ». Un sweat-shirt affiché à ' + mp + ' €, quel est son prix réduit en euros ?',
        H.money(sp), [H.money(mp - sp), H.money(mp - offPct), H.money(sp + 20)],
        'Piège fréquent de remise ! « ' + offPct + '% OFF » signifie retirer ' + offPct + '% (soit payer ' + (100 - offPct) + '%), et surtout pas multiplier par ' + offPct + '% ! Prix de vente = ' + mp + ' × (1 − ' + offPct + '%) = ' + H.money(sp) + '。',
        { mode: 'mc', trap: 'Différence entre taux payé et « % OFF »' });
    },
    function () { // T14 已知折實價反推標價（除法！）
      var disc = H.pick([['80 % du prix (−20 %)', 0.8], ['75 % du prix (−25 %)', 0.75], ['60 % du prix (−40 %)', 0.6]]);
      var mp = H.pick([160, 200, 240, 320, 400]);
      var sp = H.rd(mp * disc[1], 1);
      return H.mkQ(2, 'Une valise est vendue à ' + disc[0] + ' et son prix réduit est de ' + H.money(sp) + '. Quel est son prix initial (affiché) en euros ?',
        mp + ' €', [H.money(H.rd(sp * (2 - disc[1]), 1)), H.money(H.rd(sp * disc[1], 1)), (mp + 40) + ' €'],
        'Prix initial = prix réduit ÷ taux payé = ' + H.fmt(sp) + ' ÷ ' + Math.round(disc[1] * 100) + '% = ' + mp + ' €.',
        { mode: 'fill', trap: 'Retrouver le prix initial à partir du prix réduit' });
    },
    function () { // T15 已知「便宜了多少元」反推標價！
      var disc = H.pick([['80 % du prix (−20 %)', 0.8, 20], ['75 % du prix (−25 %)', 0.75, 25], ['70 % du prix (−30 %)', 0.7, 30]]);
      var mp = H.pick([200, 300, 400, 500]);
      var save = (mp * disc[2]) / 100;
      return H.mkQ(2, 'Un dictionnaire relié est vendu à ' + disc[0] + ', soit moins cher de ' + save + ' € par rapport au prix affiché. Quel est le prix affiché de ce dictionnaire ?',
        mp + ' €', [H.fmt(H.rd(save / disc[1], 1)) + ' €', (save * 2) + ' €', (mp - save) + ' €'],
        'Point clé de l\'énoncé : ' + save + ' € est le « montant économisé », qui correspond à la remise (1 − ' + Math.round(disc[1] * 100) + '%) = ' + disc[2] + '% ! Prix affiché = ' + save + ' ÷ ' + disc[2] + '% = ' + mp + ' €.',
        { mode: 'word', trap: 'Retrouver le prix initial à partir de l\'économie' });
    },
    function () { // T16 疊加折扣「折上折」（八折後會員再九折 ≠ 七折！）
      var mp = H.pick([200, 300, 400, 500]);
      var sp = H.rd(mp * 0.8 * 0.9, 1);
      var wrong = H.rd(mp * 0.7, 1);
      return H.mkQ(2, 'Une doudoune affichée à ' + mp + ' € est d\'abord vendue à 80 % du prix (−20 %), puis les membres bénéficient d\'une remise supplémentaire de 10 % (90 % du prix réduit). Combien un membre paie-t-il finalement ?',
        H.money(sp), [H.money(wrong), H.money(mp * 0.8), H.money(mp - sp)],
        'Piège des remises cumulées : 80 % puis 90 % donne × 80 % × 90 % = 72 %, et non 70 % ! Prix de vente = ' + mp + ' × 80% × 90% = ' + H.money(sp) + '。',
        { mode: 'mc', trap: 'Remises cumulées successives' });
    },
    function () { // T17 隱藏時間單位（半年 = 0.5 年）單利息計算
      var p = H.pick([4000, 6000, 8000, 12000]);
      var r = H.pick([3, 4, 5]);
      var inter = (p * r * 0.5) / 100;
      return H.mkQ(2, H.pick(H.ADULTS) + ' Décompose ' + p + ' € déposés à la banque à un taux d\'intérêt annuel de ' + r + '%, combien d\'intérêts obtient-on après « six mois » ?',
        inter + ' €', [(inter * 2) + ' €', (inter * 12) + ' €', (p + inter) + ' €'],
        'Piège de durée cachée : « six mois » = 0.5 an (6/12 d\'an) ! Intérêt = ' + p + ' × ' + r + '% × 0.5 = ' + inter + ' € (ne pas oublier de multiplier par 0.5).',
        { mode: 'fill', trap: 'Donnée cachée : six mois = 0.5 an' });
    },
    function () { // T18 比較哪個優惠較抵（「七五折」vs「20% OFF」vs「滿額減」）
      var mp = 400;
      return H.mkQ(2, 'Un même cartable affiché à 400 € bénéficie d\'offres différentes dans quatre magasins. Quel magasin propose le prix réduit [le moins cher] ?',
        'Magasin C : 30 % OFF',
        ['Magasin A : 75 % du prix (−25 %)', 'Magasin B : 20 % OFF', 'Magasin D : 80 % du prix (−20 %) puis −25 €'],
        'Calcul détaillé : Magasin A 400 × 75 % = 300 € ; Magasin B 400 × 80 % = 320 € ; Magasin C 400 × 70 % = 280 € ; Magasin D 400 × 80 % − 25 = 295 € ; donc le magasin C est le moins cher !',
        { mode: 'mc', trap: 'Comparaison des remises entre quatre magasins' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 標價、折扣與成本盈利綜合（呈分試壓軸題！）
      var cost = H.pick([100, 150, 200, 250]);
      var mp = cost * 1.5; // 標價比成本高 50%
      var sp = mp * 0.8;   // 八折出售 -> 1.2 * cost = 賺 20%
      var profit = sp - cost;
      return H.mkQ(3, 'Un commerçant achète des écouteurs au coût de ' + cost + ' €, fixe le prix affiché en augmentant le coût de 50 %, puis les vend à 80 % du prix (−20 %). Quel est le bénéfice final en euros (ou en pourcentage) ?',
        'Bénéfice de ' + profit + ' € (20 %)',
        ['Bénéfice de ' + (mp - cost) + ' € (30 %)', 'Perte de ' + profit + ' €', 'Ni bénéfice ni perte (0 €)'],
        'Étapes : (1) prix affiché = ' + cost + ' × (1 + 50%) = ' + mp + ' € ; (2) prix de vente = ' + mp + ' × 80% = ' + sp + ' € ; (3) bénéfice = ' + sp + ' − ' + cost + ' = ' + profit + ' € (20 %).',
        { mode: 'word', trap: 'Coût → prix affiché → remise → bénéfice net' });
    },
    function () { // T20 先折扣再加一服務費（香港酒樓／餐廳實戰題）
      var bill = H.pick([200, 300, 400, 500]);
      var discSp = bill * 0.8;
      var svc = bill * 0.1; // 香港餐廳常見按原價計加一！
      var total = discSp + svc;
      return H.mkQ(3, 'Au restaurant, le prix initial des plats est de ' + bill + ' € ; les membres ont 20 % de remise sur les plats (80 % du prix), mais les 10 % de frais de service sont calculés sur le [prix initial]. Quel est le montant total à payer ?',
        total + ' €', [(discSp * 1.1) + ' €', (bill * 0.9) + ' €', (discSp + 10) + ' €'],
        'Piège d\'énoncé : les frais de service s\'appliquent au prix initial ! Prix réduit des plats = ' + bill + ' × 80% = ' + discSp + ' €, frais de service (10 %) = ' + bill + ' × 10% = ' + svc + ' €, total = ' + total + ' €.',
        { mode: 'word', trap: 'Frais de service de 10 % sur le prix initial' });
    }
  ];

  // =========================================================================
  // 05. MATH-P6-05-EQUATION2：簡易方程（二）（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-05-EQUATION2'] = [
    function () { // T01 ax + b = c
      var a = H.ri(2, 7), x = H.ri(4, 15), b = H.ri(3, 19), c = a * x + b;
      return H.mkQ(1, 'Résoudre l\'équation : ' + a + 'x + ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + (x + 2), 'x = ' + Math.round((c + b) / a), 'x = ' + (c - b)],
        'Éliminer d\'abord l\'addition ou la soustraction : ' + a + 'x = ' + c + ' − ' + b + ' = ' + (c - b) + '; puis la multiplication ou la division : x = ' + (c - b) + ' ÷ ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T02 ax - b = c
      var a = H.ri(2, 8), x = H.ri(5, 16), b = H.ri(4, 18), c = a * x - b;
      return H.mkQ(1, 'Résoudre l\'équation : ' + a + 'x − ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + Math.max(1, Math.round((c - b) / a)), 'x = ' + (x + 3), 'x = ' + (c + b)],
        'Ajouter aux deux membres ' + b + ' pour obtenir ' + a + 'x = ' + (c + b) + ', puis diviser les deux membres par ' + a + ' pour obtenir x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T03 x / a + b = c
      var a = H.ri(2, 6), q = H.ri(3, 10), x = a * q, b = H.ri(4, 15), c = q + b;
      return H.mkQ(1, 'Résoudre l\'équation : x/' + a + ' + ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + q, 'x = ' + ((c + b) * a), 'x = ' + (x + a)],
        'Soustraire d\'abord ' + b + ' pour obtenir x/' + a + ' = ' + q + ', puis multiplié par ' + a + ' pour obtenir x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T04 x / a - b = c
      var a = H.ri(3, 7), q = H.ri(6, 12), x = a * q, b = H.ri(2, 5), c = q - b;
      return H.mkQ(1, 'Résoudre l\'équation : x/' + a + ' − ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + ((c - b) * a), 'x = ' + q, 'x = ' + (x - a)],
        'Ajouter d\'abord ' + b + ' pour obtenir x/' + a + ' = ' + q + ', puis multiplié par ' + a + ' pour obtenir x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T05 a(x + b) = c（括號方程）
      var a = H.ri(2, 6), x = H.ri(4, 14), b = H.ri(2, 9), c = a * (x + b);
      return H.mkQ(1, 'Résoudre l\'équation : ' + a + '(x + ' + b + ') = ' + c, 'x = ' + x,
        ['x = ' + (x + b), 'x = ' + Math.round((c - b) / a), 'x = ' + (x + 2)],
        'Considérer d\'abord la parenthèse comme un bloc, diviser les deux membres par ' + a + ' pour obtenir x + ' + b + ' = ' + (x + b) + ', donc x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T06 a(x - b) = c（括號方程）
      var a = H.ri(3, 7), x = H.ri(8, 18), b = H.ri(2, 6), c = a * (x - b);
      return H.mkQ(1, 'Résoudre l\'équation : ' + a + '(x − ' + b + ') = ' + c, 'x = ' + x,
        ['x = ' + (x - b), 'x = ' + (x - 2 * b), 'x = ' + Math.round((c + b) / a)],
        'Diviser les deux côtés par ' + a + ' donne x − ' + b + ' = ' + (x - b) + ', puis en ajoutant ' + b + ' pour obtenir x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T07 合併同類項 ax + bx = c
      var a = H.ri(2, 5), b = H.ri(2, 4), x = H.ri(4, 14), c = (a + b) * x;
      return H.mkQ(1, 'Résoudre l\'équation : ' + a + 'x + ' + b + 'x = ' + c, 'x = ' + x,
        ['x = ' + (x + 2), 'x = ' + Math.round(c / a), 'x = ' + (a + b)],
        'Regrouper d\'abord les termes semblables : (' + a + ' + ' + b + ')x = ' + (a + b) + 'x = ' + c + ', donc x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T08 合併同類項 ax - bx = c
      var b = H.ri(2, 4), a = b + H.ri(2, 4), x = H.ri(5, 16), c = (a - b) * x;
      return H.mkQ(1, 'Résoudre l\'équation : ' + a + 'x − ' + b + 'x = ' + c, 'x = ' + x,
        ['x = ' + Math.round(c / (a + b)), 'x = ' + (x + 3), 'x = ' + (a - b)],
        'Regrouper d\'abord : ' + (a - b) + 'x = ' + c + '，x = ' + c + ' ÷ ' + (a - b) + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T09 含分數系數的方程 (2/3)x = c
      var num = H.pick([2, 3, 4]), den = num + H.pick([1, 2, 3]);
      var g = H.gcd(num, den); num /= g; den /= g;
      var k = H.ri(3, 9), x = den * k, c = num * k;
      return H.mkQ(1, 'Résoudre l\'équation : ' + num + '/' + den + ' x = ' + c, 'x = ' + x,
        ['x = ' + Math.round((c * num) / den), 'x = ' + (c + den), 'x = ' + (x + den)],
        'Multiplier les deux côtés par l\'inverse ' + den + '/' + num + '：x = ' + c + ' × ' + den + ' ÷ ' + num + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T10 含百分數的方程 (1 + 20%)x = c
      var p = H.pick([20, 25, 50]);
      var x = H.pick([40, 60, 80, 120]);
      var c = x * (1 + p / 100);
      return H.mkQ(1, 'Résoudre l\'équation : (1 + ' + p + '%) y = ' + c, 'y = ' + x,
        ['y = ' + H.rd(c * (1 - p / 100), 1), 'y = ' + (c - p), 'y = ' + (x + 20)],
        (100 + p) + '% y = ' + c + '，y = ' + c + ' ÷ ' + ((100 + p) / 100) + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T11 購物列方程應用題
      var nm = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var qty = H.ri(3, 6), unit = H.ri(8, 24), extra = H.ri(12, 35), tot = qty * unit + extra;
      return H.mkQ(1, nm + ' On achète ' + qty + ' exemplaires identiques de ' + item + ' et une trousse à ' + extra + ' €, pour un total de ' + tot + ' €. Combien coûte chaque ' + item + '? (Résoudre à l\'aide d\'une équation)',
        unit + ' €', [Math.round((tot + extra) / qty) + ' €', (unit + 2) + ' €', (tot - extra) + ' €'],
        'Soit x € le prix de chaque ' + item + ': ' + qty + 'x + ' + extra + ' = ' + tot + ', on obtient x = ' + unit + '. Réponse : chaque article coûte ' + unit + ' €.', { mode: 'word' });
    },
    function () { // T12 長方形周界列方程求闊
      var L = H.ri(12, 24), W = H.ri(5, 11), P = 2 * (L + W);
      return H.mkQ(1, 'Le périmètre d\'un parterre de fleurs rectangulaire est de ' + P + ' m et sa longueur est de ' + L + ' m. Quelle est sa largeur en mètres ? (Résoudre à l\'aide d\'une équation)',
        W + ' m', [(P - L) + ' m', (P / 2 + L) + ' m', (W + 2) + ' m'],
        'Soit y la largeur en mètres : 2(' + L + ' + y) = ' + P + '，' + L + ' + y = ' + (P / 2) + '，y = ' + W + '。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 陷阱：題目求「2x + 3」或「x + 5」而非 x！
      var a = H.ri(3, 6), x = H.ri(4, 12), b = H.ri(5, 14), c = a * x - b;
      var askAdd = H.ri(4, 9);
      var ans = x + askAdd;
      return H.mkQ(2, 'Si ' + a + 'x − ' + b + ' = ' + c + ', alors quelle est la valeur de « x + ' + askAdd + ' » ?',
        String(ans), [String(x), String(ans + 2), String(Math.max(1, x - askAdd))],
        'Piège de lecture ! On trouve d\'abord x = ' + x + ', mais la question demande x + ' + askAdd + ', ne vous arrêtez pas à x ! Réponse = ' + x + ' + ' + askAdd + ' = ' + ans + '。',
        { mode: 'mc', trap: 'Remplacer x pour calculer la valeur de l\'expression après l\'avoir trouvé' });
    },
    function () { // T14 逆向方程：減數是未知數（c - ax = b）
      var a = H.ri(2, 5), x = H.ri(3, 9), b = H.ri(8, 22), c = a * x + b;
      return H.mkQ(2, 'Résoudre l\'équation : ' + c + ' − ' + a + 'k = ' + b, 'k = ' + x,
        ['k = ' + Math.round((c + b) / a), 'k = ' + (x + 2), 'k = ' + (c - b)],
        'Lorsque l\'inconnue suit le signe moins, n\'additionnez surtout pas ' + c + ' et ' + b + ' ! ' + a + 'k = ' + c + ' − ' + b + ' = ' + (c - b) + ', donc k = ' + x + '。',
        { mode: 'fill', trap: 'Inconnue en position de terme soustrait' });
    },
    function () { // T15 逆向比較倍數應用題（必須列方程）
      var p = H.pickTwo(H.NAMES);
      var m = H.ri(2, 4), less = H.ri(5, 15), b = H.ri(14, 30), a = m * b - less;
      return H.mkQ(2, p[0] + ' Il y a ' + a + ' autocollants ; par rapport à ' + p[1] + ' multiplié par ' + m + ' moins ' + less + ' autocollants. ' + p[1] + ' a combien d\'autocollants ? (Résoudre à l\'aide d\'une équation)',
        b + ' autocollants', [Math.round((a - less) / m) + ' autocollants', (a * m - less) + ' autocollants', (b + 4) + ' autocollants'],
        'Supposons que ' + p[1] + ' ait x autocollants : ' + m + 'x − ' + less + ' = ' + a + '，' + m + 'x = ' + (a + less) + '，x = ' + b + ' (Ne soustrayez pas automatiquement dès que vous voyez « moins » !).',
        { mode: 'word', trap: 'Comparaison inversée : X de moins que N fois B, trouver B' });
    },
    function () { // T16 隱藏數量（主角和 N 位朋友 ＝ N+1 人！）
      var nm = H.pick(H.NAMES), friends = H.ri(3, 5), people = friends + 1;
      var each = H.ri(28, 55), disc = H.ri(12, 30), paid = people * each - disc;
      return H.mkQ(2, nm + ' et ' + friends + ' amis ont commandé le même menu du midi ; avec un bon de réduction de ' + disc + ' €, ils ont payé au total ' + paid + ' €. Quel était le prix initial de chaque menu ? (Résoudre à l\'aide d\'une équation)',
        each + ' €', [Math.round((paid + disc) / friends) + ' €', Math.round((paid - disc) / people) + ' €', (each + 5) + ' €'],
        'Piège du nombre caché : « ' + nm + ' et ' + friends + ' amis » font au total ' + people + ' personnes ! Soit x € le prix initial d\'un menu : ' + people + 'x − ' + disc + ' = ' + paid + ', on obtient x = ' + each + '。',
        { mode: 'word', trap: 'Quantité cachée : le personnage principal et N amis font N+1 personnes' });
    },
    function () { // T17 梯形面積列方程求上底（忘乘 2 陷阱）
      var a = H.ri(6, 12), b = H.ri(14, 22), h = H.pick([6, 8, 10]), area = ((a + b) * h) / 2;
      return H.mkQ(2, 'L\'aire d\'un trapèze est de ' + area + ' cm², sa grande base mesure ' + b + ' cm, et sa hauteur est de ' + h + ' cm. Combien mesure sa petite base en cm ? (Résoudre à l\'aide d\'une équation)',
        a + ' cm', [Math.max(1, Math.round(area / h - b)) + ' cm', (a + 4) + ' cm', (b - a) + ' cm'],
        'Soit y la petite base en cm : (y + ' + b + ') × ' + h + ' ÷ 2 = ' + area + ', on multiplie d\'abord par 2 pour obtenir (y + ' + b + ') × ' + h + ' = ' + (area * 2) + ', on trouve y = ' + a + ' cm。',
        { mode: 'word', trap: 'Oubli de multiplier par 2 en inversant la formule du trapèze' });
    },
    function () { // T18 和倍問題（x + nx = 總數）
      var p = H.pickTwo(H.NAMES);
      var m = H.ri(2, 4), b = H.ri(12, 28), tot = (m + 1) * b;
      return H.mkQ(2, p[0] + ' et ' + p[1] + ' ont au total ' + tot + ' billes, ' + p[0] + ' a un nombre de billes égal à celui de ' + p[1] + ' multiplié par ' + m + ' fois. ' + p[0] + ' a combien de billes ?',
        (m * b) + ' points', [b + ' points', Math.round(tot / m) + ' points', (m * b - b) + ' points'],
        'Supposons que ' + p[1] + ' a x billes, alors ' + p[0] + ' Il y a ' + m + ' x billes ; x + ' + m + 'x = ' + tot + ' pour obtenir x = ' + b + '. Attention, la question demande 【 ' + p[0] + ' 】, donc c\'est ' + m + ' × ' + b + ' = ' + (m * b) + ' billes !',
        { mode: 'mc', trap: 'Équation somme-multiple + question sur le plus grand (pas x)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 連分數加減方程 (x/2 + x/3 = c)
      var k = H.ri(4, 12), x = 6 * k, c = 5 * k;
      return H.mkQ(3, 'Résoudre l\'équation : x/2 + x/3 = ' + c, 'x = ' + x,
        ['x = ' + (c * 5), 'x = ' + (k * 3), 'x = ' + (x + 6)],
        'Mise au même dénominateur : 3x/6 + 2x/6 = 5x/6 = ' + c + '，x = ' + c + ' × 6 ÷ 5 = ' + x + '。',
        { mode: 'fill', trap: 'Mise au même dénominateur d\'une équation avec fractions' });
    },
    function () { // T20 連續偶數之和（或年齡差方程）
      var mid = H.pick([14, 16, 18, 20, 22, 24, 26]);
      var tot = mid * 3;
      return H.mkQ(3, 'La somme de trois nombres pairs consécutifs est ' + tot + '. Quel est le 【plus grand】 de ces nombres pairs ? (Résoudre à l\'aide d\'une équation)',
        String(mid + 2), [String(mid), String(mid - 2), String(mid + 1)],
        'Soit x le plus petit nombre pair, les deux autres sont (x + 2) et (x + 4) : x + (x+2) + (x+4) = ' + tot + '，3x + 6 = ' + tot + '，x = ' + (mid - 2) + '; le plus grand nombre est ' + (mid + 2) + '。',
        { mode: 'word', trap: 'Nombres pairs consécutifs (écart de 2) et recherche du plus grand' });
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
      return H.mkQ(1, 'Comme indiqué sur la figure, un aquarium pavé droit mesure ' + L + ' cm de long et ' + W + ' cm ; la hauteur d\'eau initiale est de ' + h1 + ' cm. Après avoir plongé entièrement une pierre, le niveau d\'eau monte à ' + h2 + ' cm. Quel est le volume de la pierre en cm³ ?',
        vol + ' cm³', [(L * W * h2) + ' cm³', (L * W * h1) + ' cm³', (vol + L * W) + ' cm³'],
        'Volume de la pierre = aire de la base × hauteur de montée de l\'eau = ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + vol + ' cm³。',
        { mode: 'fill', svg: H.SVG.tank(L, W, h1, h2, 'la pierre') });
    },
    function () { // T02 放入 N 粒相同彈珠求單粒體積（附圖）
      var L = H.pick([10, 12, 15]), W = H.pick([8, 10]);
      var n = H.pick([3, 4, 5]);
      var dh = H.pick([2, 3]);
      var totalV = L * W * dh;
      while (totalV % n !== 0) { dh += 1; totalV = L * W * dh; }
      var h1 = 6, h2 = h1 + dh, eachV = totalV / n;
      return H.mkQ(1, 'Un aquarium pavé droit a une longueur de ' + L + ' cm de long et ' + W + ' cm ; après y avoir plongé ' + n + ' billes en verre identiques (entièrement immergées), la hauteur d\'eau passe de ' + h1 + ' cm à ' + h2 + ' cm. Quel est le volume moyen de chaque bille en cm³ ?',
        eachV + ' cm³', [totalV + ' cm³', (eachV * 2) + ' cm³', (L * W * h2 / n) + ' cm³'],
        'Calculer d\'abord le volume total de ' + n + ' billes : ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + totalV + ' cm³ ; puis diviser par ' + n + ' pour obtenir par bille ' + eachV + ' cm³。',
        { mode: 'word', svg: H.SVG.tank(L, W, h1, h2, n + ' billes') });
    },
    function () { // T03 量杯刻度法求物體體積（mL ↔ cm³）
      var v1 = H.pick([250, 300, 350, 400]);
      var dv = H.pick([85, 120, 145, 175, 210]);
      var v2 = v1 + dv;
      return H.mkQ(1, 'Un verre doseur contient initialement ' + v1 + ' mL d\'eau ; après y avoir plongé entièrement une bille en fer, le niveau monte à ' + v2 + ' mL. Quel est le volume de cette bille en fer en cm³ ?',
        dv + ' cm³', [v2 + ' cm³', v1 + ' cm³', (dv * 10) + ' cm³'],
        '1 mL = 1 cm³, volume de la bille en fer = ' + v2 + ' − ' + v1 + ' = ' + dv + ' cm³。', { mode: 'fill' });
    },
    function () { // T04 升與立方厘米單位換算
      var L = H.pick([1.5, 2.4, 3.2, 4.5, 0.75]);
      var cm3 = Math.round(L * 1000);
      return H.mkQ(1, 'Décompose ' + L + ' L en centimètres cubes (cm³) :', cm3 + ' cm³',
        [(L * 100) + ' cm³', (L * 10) + ' cm³', (cm3 * 10) + ' cm³'],
        '1 L = 1000 mL = 1000 cm³, donc ' + L + ' L = ' + cm3 + ' cm³。', { mode: 'fill' });
    },
    function () { // T05 立方厘米化升
      var cm3 = H.pick([1200, 2500, 3600, 4800, 750]);
      var L = H.fmt(cm3 / 1000, 2);
      return H.mkQ(1, 'La contenance d\'un aquarium est de ' + cm3 + ' cm³, à combien de litres (L) cela équivaut-il ?', L + ' L',
        [H.fmt(cm3 / 100, 1) + ' L', H.fmt(cm3 / 10, 1) + ' L', cm3 + ' L'],
        cm3 + ' ÷ 1000 = ' + L + ' L.', { mode: 'fill' });
    },
    function () { // T06 已知容器內部尺寸求容量（升）
      var L = H.pick([20, 25, 30]), W = H.pick([10, 20]), Hh = H.pick([15, 20, 25]);
      var capL = H.fmt((L * W * Hh) / 1000, 1);
      return H.mkQ(1, 'Les dimensions intérieures d\'un réservoir pavé droit sont : longueur ' + L + ' cm de long et ' + W + ' cm et de hauteur ' + Hh + ' cm. Combien de litres d\'eau peut-il contenir au maximum ?',
        capL + ' L', [(L * W * Hh) + ' L', H.fmt((L * W * Hh) / 100, 1) + ' L', H.fmt((L * W * Hh) / 1000 + 2, 1) + ' L'],
        'Contenance = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + (L * W * Hh) + ' cm³ = ' + capL + ' L.', { mode: 'fill' });
    },
    function () { // T07 取出物體後水位下降求體積
      var L = H.pick([12, 15, 20]), W = H.pick([10, 12]);
      var h2 = H.ri(10, 14), dh = H.ri(2, 4), h1 = h2 - dh;
      var vol = L * W * dh;
      return H.mkQ(1, 'Un aquarium pavé droit mesure ' + L + ' cm de long et ' + W + ' cm ; il contient un corail entièrement immergé et la hauteur d\'eau est de ' + h2 + ' cm. Après avoir retiré le corail, l\'eau baisse à ' + h1 + ' cm. Quel est le volume du corail en cm³ ?',
        vol + ' cm³', [(L * W * h1) + ' cm³', (L * W * h2) + ' cm³', (vol / 2) + ' cm³'],
        'Le volume de la baisse d\'eau correspond au volume du corail : ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T08 已知物體體積反推水位上升高度
      var L = H.pick([10, 12, 15, 20]), W = H.pick([8, 10]);
      var dh = H.ri(2, 5), vol = L * W * dh;
      return H.mkQ(1, 'Longueur ' + L + ' cm de long et ' + W + ' cm contient une certaine quantité d\'eau ; on y plonge un bloc métallique de volume ' + vol + ' cm³ (entièrement immergé sans débordement). De combien de cm le niveau d\'eau monte-t-il ?',
        dh + ' cm', [(dh + 2) + ' cm', (vol / L) + ' cm', (dh * 2) + ' cm'],
        'Hauteur de montée = volume de l\'objet ÷ aire de la base = ' + vol + ' ÷ (' + L + ' × ' + W + ') = ' + dh + ' cm。', { mode: 'fill' });
    },
    function () { // T09 滿水箱溢水法求體積
      var overflow = H.pick([180, 240, 320, 450]);
      return H.mkQ(1, 'Dans un vase à trop-plein 【rempli d\'eau à ras bord】, on plonge entièrement une figurine en bois massif ; l\'eau qui déborde remplit exactement un verre doseur de ' + overflow + ' mL. Quel est le volume de cette figurine en cm³ ?',
        overflow + ' cm³', [(overflow * 2) + ' cm³', (overflow / 10) + ' cm³', (overflow + 100) + ' cm³'],
        'Quand le récipient est plein, le volume d\'eau débordé = le volume de l\'objet immergé = ' + overflow + ' mL = ' + overflow + ' cm³。', { mode: 'mc' });
    },
    function () { // T10 倒入固定升數的水求水深
      var L = H.pick([20, 25]), W = H.pick([10, 20]);
      var h = H.ri(4, 12);
      var Ltr = H.fmt((L * W * h) / 1000, 1);
      return H.mkQ(1, 'Décompose ' + Ltr + ' L d\'eau sont versés dans un aquarium pavé droit vide de longueur ' + L + ' cm de long et ' + W + ' cm. Quelle est la hauteur d\'eau dans l\'aquarium en cm ?',
        h + ' cm', [(h * 10) + ' cm', H.fmt(h / 10, 1) + ' cm', (h + 2) + ' cm'],
        Ltr + ' L = ' + (L * W * h) + ' cm³ ; hauteur d\'eau = ' + (L * W * h) + ' ÷ (' + L + ' × ' + W + ') = ' + h + ' cm。', { mode: 'word' });
    },
    function () { // T11 正方體容器容量（立方分米 / 升）
      var s = H.pick([10, 20, 30]);
      var capL = (s * s * s) / 1000;
      return H.mkQ(1, 'Une boîte en plastique cubique a une arête intérieure de ' + s + ' cm. Combien de litres d\'eau peut-elle contenir au maximum ?',
        capL + ' L', [(s * s * s) + ' L', (s * 3) + ' L', (capL * 10) + ' L'],
        s + ' × ' + s + ' × ' + s + ' = ' + (s * s * s) + ' cm³ = ' + capL + ' L.', { mode: 'fill' });
    },
    function () { // T12 排水法基本條件判斷（概念選擇）
      return H.mkQ(1, 'Pour mesurer avec précision le volume d\'une pierre irrégulière par déplacement d\'eau, quelle condition 【doit】 être remplie ?',
        'La pierre doit être entièrement immergée dans l\'eau',
        ['La pierre doit flotter à la surface', 'Le réservoir doit d\'abord être rempli jusqu\'au bord', 'Le réservoir doit être un cube', ],
        'Si l\'objet n\'est immergé qu\'à moitié, l\'eau déplacée n\'équivaut qu\'au volume de la partie immergée et ne donne pas le volume total ; il doit donc être entièrement immergé.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 無蓋厚木箱容量（高只減 1 倍厚度！香港呈分試必考！）
      var th = H.pick([1, 2]);
      var outL = 20 + 2 * th, outW = 15 + 2 * th, outH = 10 + th;
      var cap = 20 * 15 * 10; // 3000 cm³ = 3 L
      var wrongH = 20 * 15 * (10 - th);
      return H.mkQ(2, 'Une caisse en bois épais 【sans couvercle】 est fabriquée avec des planches de ' + th + ' cm d\'épaisseur ; ses dimensions extérieures sont : longueur ' + outL + ' cm de long et ' + outW + ' cm et de hauteur ' + outH + ' cm. Quelle est sa capacité en cm³ ?',
        cap + ' cm³', [wrongH + ' cm³', (outL * outW * outH) + ' cm³', ((outL - th) * (outW - th) * (outH - th)) + ' cm³'],
        'Piège classique ! « Sans couvercle » signifie qu\'il y a une planche au fond mais pas en haut : longueur int. = ' + outL + ' − 2×' + th + ' = 20 cm, largeur int. = ' + outW + ' − 2×' + th + ' = 15 cm, hauteur int. (on retire 1 seule épaisseur) = ' + outH + ' − ' + th + ' = 10 cm ! Capacité = 20 × 15 × 10 = ' + cap + ' cm³。',
        { mode: 'word', trap: 'Caisse épaisse sans couvercle (hauteur : -1 épaisseur)' });
    },
    function () { // T14 裝正方體積木「逐邊取整」（切勿用總體積直接除！）
      var s = 3;
      var L = 11, W = 7, Hh = 8; // 3 * 2 * 2 = 12 塊 (vs floor(616/27)=22!)
      var ans = Math.floor(L / s) * Math.floor(W / s) * Math.floor(Hh / s);
      var wrong = Math.floor((L * W * Hh) / (s * s * s));
      return H.mkQ(2, 'Les dimensions intérieures d\'une boîte en carton pavée droite sont : longueur ' + L + ' cm de long et ' + W + ' cm et de hauteur ' + Hh + ' cm. Combien de cubes d\'arête ' + s + ' cm peut-on y ranger au maximum ?',
        ans + ' pommes', [wrong + ' pommes', (ans + 4) + ' pommes', (ans * 2) + ' pommes'],
        'Piège incontournable ! Il ne faut pas diviser les volumes directement (on obtiendrait à tort ' + wrong + ' cubes) ; il faut compter par côté : longueur 11÷3=3, largeur 7÷3=2, hauteur 8÷3=2 couches, soit au maximum 3 × 2 × 2 = ' + ans + ' pommes.',
        { mode: 'mc', trap: 'Rangement de cubes : arrondir à l\'entier par côté' });
    },
    function () { // T15 水未滿但放入大物體導致「滿箱後再溢出」！
      var L = 20, W = 10, boxH = 15, h1 = 12;
      var overflow = H.pick([150, 250, 350]);
      var emptySpace = L * W * (boxH - h1); // 600
      var vol = emptySpace + overflow;
      return H.mkQ(2, 'Longueur ' + L + ' cm de long et ' + W + ' cm et de hauteur ' + boxH + ' cm contient initialement une hauteur d\'eau de ' + h1 + ' cm. Après y avoir plongé entièrement une grosse pierre, le réservoir se remplit et déborde de ' + overflow + ' mL d\'eau. Quel est le volume de la grosse pierre en cm³ ?',
        vol + ' cm³', [overflow + ' cm³', emptySpace + ' cm³', (L * W * h1 + overflow) + ' cm³'],
        'Piège du débordement en deux temps : volume de la pierre = espace vide restant + eau débordée = ' + L + '×' + W + '×(' + boxH + '−' + h1 + ') + ' + overflow + ' = ' + emptySpace + ' + ' + overflow + ' = ' + vol + ' cm³!',
        { mode: 'word', trap: 'Objet plongé dans un réservoir non plein provoquant un débordement' });
    },
    function () { // T16 單位混用（長 0.5 米、闊 20 厘米、水位上升 40 毫米）
      var Lcm = 50, Wcm = 20, dhCm = H.pick([3, 4, 5]);
      var vol = Lcm * Wcm * dhCm;
      return H.mkQ(2, 'Un réservoir pavé droit mesure intérieurement « 0.5 m de long » et « 20 cm de large » ; après y avoir plongé entièrement une maquette, l\'eau monte de « ' + (dhCm * 10) + ' mm ». Quel est le volume de la maquette en cm³ ?',
        vol + ' cm³', [(0.5 * 20 * dhCm * 10) + ' cm³', (vol * 10) + ' cm³', (vol / 10) + ' cm³'],
        'Convertir d\'abord tout en cm : 0.5 m = 50 cm, ' + (dhCm * 10) + ' mm = ' + dhCm + ' cm ; volume = 50 × 20 × ' + dhCm + ' = ' + vol + ' cm³。',
        { mode: 'fill', trap: 'Mélange des trois unités : m, cm et mm' });
    },
    function () { // T17 問「上升至多少 cm」vs「上升了多少 cm」（審題關鍵字！）
      var L = 20, W = 10, h1 = H.ri(6, 9), dh = H.ri(2, 4), vol = L * W * dh;
      return H.mkQ(2, 'Longueur ' + L + ' cm de long et ' + W + ' cm a une hauteur d\'eau initiale de ' + h1 + ' cm ; après y avoir plongé une pierre décorative de volume ' + vol + ' cm³ (entièrement immergée sans débordement), 【à quelle hauteur】 en cm l\'eau monte-t-elle maintenant ?',
        (h1 + dh) + ' cm', [dh + ' cm', (h1 + dh + 2) + ' cm', (h1 - dh) + ' cm'],
        'Piège de lecture : elle « a monté de » ' + dh + ' cm, mais la question demande « monte à » : hauteur actuelle = ' + h1 + ' + ' + dh + ' = ' + (h1 + dh) + ' cm!',
        { mode: 'mc', trap: 'Piège des mots-clés : « monte de » vs « monte à »' });
    },
    function () { // T18 一大一小兩件物體先後放入（分步相減求第二件）
      var L = 10, W = 10, h0 = 6, h1 = 9, h2 = H.pick([11, 12, 13]);
      var vB = L * W * (h2 - h1);
      return H.mkQ(2, 'Un réservoir d\'aire de base 100 cm² a une hauteur d\'eau initiale de ' + h0 + ' cm. Après avoir plongé la grande boule, l\'eau monte à ' + h1 + ' cm ; puis après avoir ajouté la petite boule (toutes deux immergées), l\'eau monte à ' + h2 + ' cm. Quel est le volume de la petite bille en cm³ ?',
        vB + ' cm³', [(L * W * (h2 - h0)) + ' cm³', (L * W * (h1 - h0)) + ' cm³', (L * W * h2) + ' cm³'],
        'La bille ne fait monter le niveau d\'eau que de ' + h1 + ' cm à ' + h2 + ' cm, donc le volume de la bille = 100 × (' + h2 + ' − ' + h1 + ') = ' + vB + ' cm³ (ne surtout pas soustraire la hauteur d\'eau initiale de ' + h0 + ' cm)。',
        { mode: 'fill', trap: 'Deux objets plongés successivement : ne calculer que la deuxième hausse du niveau' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 一個大球＋兩個小球 vs 一個大球＋五個小球（消元比較求單球體積！）
      var vSmall = H.pick([30, 40, 50, 60]);
      var vBig = H.pick([120, 150, 180]);
      var w1 = vBig + 2 * vSmall;
      var w2 = vBig + 5 * vSmall;
      return H.mkQ(3, 'Dans un vase à trop-plein rempli d\'eau, on plonge 1 grosse bille en fer et 2 petites billes en fer ; cela fait déborder ' + w1 + ' mL d\'eau. Si l\'on plonge 1 grosse bille en fer et 5 petites billes en fer, cela fait déborder ' + w2 + ' mL d\'eau. Quel est le volume de chaque grosse bille en fer en cm³ ?',
        vBig + ' cm³', [vSmall + ' cm³', (w1 - vSmall) + ' cm³', (vBig + vSmall) + ' cm³'],
        'La différence entre les deux essais correspond à 3 petites billes : (' + w2 + ' − ' + w1 + ') ÷ 3 = ' + vSmall + ' cm³ ; grosse bille = ' + w1 + ' − 2 × ' + vSmall + ' = ' + vBig + ' cm³。',
        { mode: 'word', trap: 'Trouver le volume des billes par déplacement d\'eau et élimination' });
    },
    function () { // T20 水箱倒水轉換容器（體積不變求新水深）
      var L1 = 20, W1 = 15, h1 = H.pick([8, 10, 12]);
      var L2 = 25, W2 = 12;
      var h2 = (L1 * W1 * h1) / (L2 * W2);
      return H.mkQ(3, 'Le réservoir A mesure ' + L1 + ' cm de long et ' + W1 + ' cm et contient de l\'eau à une hauteur de ' + h1 + ' cm. On verse toute l\'eau du réservoir A dans le réservoir B vide qui mesure ' + L2 + ' cm de long et ' + W2 + ' cm. Quelle est la hauteur d\'eau dans le réservoir B en cm ?',
        h2 + ' cm', [h1 + ' cm', (h2 + 2) + ' cm', (h2 * 2) + ' cm'],
        'Le volume d\'eau reste inchangé : ' + L1 + ' × ' + W1 + ' × ' + h1 + ' = ' + (L1 * W1 * h1) + ' cm³ ; hauteur d\'eau dans le réservoir B = ' + (L1 * W1 * h1) + ' ÷ (' + L2 + ' × ' + W2 + ') = ' + h2 + ' cm。',
        { mode: 'word', trap: 'Le volume d\'eau reste constant lors du transfert de récipient' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['fr'];
  B.P6 = B.P6 || {};

  // =========================================================================
  // 07. MATH-P6-07-CIRCUM：圓周（一）（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-07-CIRCUM'] = [
    function () { // T01 已知直徑求圓周（π = 3.14，附圖）
      var d = H.pick([6, 8, 10, 12, 15, 20]);
      var c = H.rd(d * 3.14, 2);
      return H.mkQ(1, 'Comme illustré, le diamètre du cercle est de ' + d + ' cm. Calcule la circonférence de ce cercle. (Prendre π = 3.14)',
        H.fmt(c) + ' cm', [H.fmt(H.rd(c * 2, 2)) + ' cm', H.fmt(H.rd(c / 2, 2)) + ' cm', H.fmt(H.rd(3.14 * (d / 2) * (d / 2), 2)) + ' cm'],
        'Circonférence = π × diamètre = 3.14 × ' + d + ' = ' + H.fmt(c) + ' cm。', { mode: 'fill', svg: H.SVG.circle(d, true, 'cm') });
    },
    function () { // T02 已知半徑求圓周（π = 3.14，附圖）
      var r = H.pick([4, 5, 6, 8, 10, 12]);
      var c = H.rd(2 * r * 3.14, 2);
      return H.mkQ(1, 'Comme illustré, le rayon du cercle est de ' + r + ' cm. Calcule la circonférence de ce cercle. (Prendre π = 3.14)',
        H.fmt(c) + ' cm', [H.fmt(H.rd(r * 3.14, 2)) + ' cm', H.fmt(H.rd(r * r * 3.14, 2)) + ' cm', H.fmt(H.rd(c + 3.14, 2)) + ' cm'],
        'Trouve d\'abord le diamètre à partir du rayon : ' + r + ' × 2 = ' + (2 * r) + ' cm ; circonférence = 3.14 × ' + (2 * r) + ' = ' + H.fmt(c) + ' cm。',
        { mode: 'fill', svg: H.SVG.circle(r, false, 'cm') });
    },
    function () { // T03 已知 7 的倍數直徑求圓周（π = 22/7）
      var d = H.pick([7, 14, 21, 28, 35, 42]);
      var c = (d * 22) / 7;
      return H.mkQ(1, 'Une assiette ronde a un diamètre de ' + d + ' cm. Quelle est sa circonférence en cm ? (Prendre π = 22/7)',
        c + ' cm', [(c * 2) + ' cm', (c / 2) + ' cm', (d * 3) + ' cm'],
        'Le diamètre est un multiple de 7 ; utiliser π = 22/7 et simplifier est le plus précis : ' + d + ' × 22/7 = ' + c + ' cm。', { mode: 'fill' });
    },
    function () { // T04 已知 7 的倍數半徑求圓周（π = 22/7）
      var r = H.pick([7, 14, 21, 35]);
      var c = (2 * r * 22) / 7;
      return H.mkQ(1, 'Un parterre de fleurs circulaire a un rayon de ' + r + ' m. On pose un grillage tout autour du parterre ; quelle est la longueur du grillage en m ? (Prendre π = 22/7)',
        c + ' m', [(c / 2) + ' m', (r * 2) + ' m', (c + 22) + ' m'],
        'Circonférence = 2 × ' + r + ' × 22/7 = ' + c + ' m.', { mode: 'word' });
    },
    function () { // T05 已知圓周反求直徑（π = 3.14）
      var d = H.pick([5, 8, 10, 12, 15, 20]);
      var c = H.rd(d * 3.14, 2);
      return H.mkQ(1, 'La circonférence d\'un cercle est de ' + H.fmt(c) + ' cm. Quel est son diamètre en cm ? (Prendre π = 3.14)',
        d + ' cm', [(d / 2) + ' cm', (d * 2) + ' cm', H.fmt(H.rd(c * 3.14, 1)) + ' cm'],
        'Diamètre = circonférence ÷ π = ' + H.fmt(c) + ' ÷ 3.14 = ' + d + ' cm。', { mode: 'fill' });
    },
    function () { // T06 已知圓周反求半徑（π = 22/7）
      var r = H.pick([7, 14, 21, 28]);
      var c = (2 * r * 22) / 7;
      return H.mkQ(1, 'Une ficelle de ' + c + ' cm de fil de fer forment exactement un cercle. Quel est le rayon de ce cercle en cm ? (Prendre π = 22/7)',
        r + ' cm', [(r * 2) + ' cm', (r / 2) + ' cm', (c / 2) + ' cm'],
        'Diamètre = ' + c + ' ÷ 22/7 = ' + (r * 2) + ' cm ; rayon = ' + (r * 2) + ' ÷ 2 = ' + r + ' cm。', { mode: 'fill' });
    },
    function () { // T07 車輪滾動 N 圈的距離（米）
      var d = H.pick([50, 60, 70]);
      var turns = H.pick([10, 20, 50]);
      var pi = d === 70 ? (22 / 7) : 3.14;
      var distM = H.rd((d * pi * turns) / 100, 2);
      var piLbl = d === 70 ? '22/7' : '3.14';
      return H.mkQ(1, 'Une roue de vélo a un diamètre de ' + d + ' cm. La roue tourne en avançant de ' + turns + ' tours. Quelle distance totale parcourt-elle en m ? (Prendre π = ' + piLbl + ')',
        H.fmt(distM) + ' m', [H.fmt(H.rd(distM * 100, 1)) + ' m', H.fmt(H.rd(distM / 2, 2)) + ' m', H.fmt(H.rd(distM * 2, 2)) + ' m'],
        'Distance pour 1 tour = ' + d + ' × ' + piLbl + ' = ' + H.fmt(H.rd(d * pi, 1)) + ' cm；' + turns + ' tours = ' + H.fmt(H.rd(d * pi * turns, 1)) + ' cm = ' + H.fmt(distM) + ' m (n\'oublie pas de convertir en m !).',
        { mode: 'word' });
    },
    function () { // T08 圓的性質概念判斷（最長弦、無數條對稱軸）
      return H.mkQ(1, 'À propos des propriétés du cercle, laquelle de ces affirmations est [exacte] ?',
        'Dans un même cercle, le diamètre est le double du rayon, et le cercle possède une infinité d\'axes de symétrie',
        ['La valeur exacte de π est exactement égale à 3.14', 'La valeur de π d\'un grand cercle est plus grande que celle d\'un petit cercle', 'Un cercle n\'a que 4 axes de symétrie'],
        'Quelle que soit la taille du cercle, π est un nombre constant à écriture décimale infinie non périodique (environ 3.14159…), et 3.14 n\'est qu\'une valeur approchée ; un cercle a une infinité d\'axes de symétrie.', { mode: 'mc' });
    },
    function () { // T09 兩個圓的圓周相差（直徑差 × π）
      var d1 = H.pick([14, 21, 28]), d2 = d1 - 7;
      var diff = ((d1 - d2) * 22) / 7;
      return H.mkQ(1, 'Le grand cercle a un diamètre de ' + d1 + ' cm et le petit cercle a un diamètre de ' + d2 + ' cm. De combien de cm la circonférence du grand cercle dépasse-t-elle celle du petit ? (Prendre π = 22/7)',
        diff + ' cm', [(diff * 2) + ' cm', '7 cm', (diff + 7) + ' cm'],
        'Différence de circonférence = (' + d1 + ' − ' + d2 + ') × 22/7 = 7 × 22/7 = ' + diff + ' cm。', { mode: 'fill' });
    },
    function () { // T10 時鐘分針針尖 1 小時走過距離
      var r = H.pick([7, 10, 14]);
      var pi = r === 10 ? 3.14 : (22 / 7);
      var piLbl = r === 10 ? '3.14' : '22/7';
      var ans = H.rd(2 * r * pi, 2);
      return H.mkQ(1, 'La grande aiguille d\'une horloge mesure ' + r + ' cm. En 1 heure, quelle distance en cm la pointe de l\'aiguille parcourt-elle ? (Prendre π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(r * pi, 2)) + ' cm', H.fmt(H.rd(ans * 12, 1)) + ' cm', H.fmt(H.rd(r * r * pi, 1)) + ' cm'],
        'La longueur de la grande aiguille est le rayon ' + r + ' cm, et en 1 heure elle fait exactement 1 tour complet : 2 × ' + r + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T11 圓周與半徑倍數變化規律
      var k = H.pick([2, 3, 4]);
      return H.mkQ(1, 'Si l\'on multiplie le rayon d\'un cercle par ' + k + ' , par combien sa circonférence est-elle multipliée ?',
        k + ' fois', [(k * k) + ' fois', (k * 2) + ' fois', 'Elle ne change pas'],
        'Comme C = 2πr, la circonférence est proportionnelle au rayon : si le rayon est multiplié par ' + k + ' , la circonférence est aussi multipliée par ' + k + ' (c\'est l\'aire qui est multipliée par ' + (k * k) + ' !).', { mode: 'mc' });
    },
    function () { // T12 繩子繞樹幹 N 圈求樹幹直徑
      var d = H.pick([20, 30, 40]);
      var wraps = H.pick([3, 4, 5]);
      var rope = H.rd(d * 3.14 * wraps, 2);
      return H.mkQ(1, 'Avec un fil de fer de ' + H.fmt(rope) + ' cm de corde de chanvre font exactement le tour d\'un tronc d\'arbre circulaire ' + wraps + ' fois. Quel est le diamètre de la section du tronc en cm ? (Prendre π = 3.14)',
        d + ' cm', [(d * wraps) + ' cm', (d / 2) + ' cm', (d + 10) + ' cm'],
        'Calcule d\'abord la circonférence pour 1 tour : ' + H.fmt(rope) + ' ÷ ' + wraps + ' = ' + H.fmt(H.rd(d * 3.14, 2)) + ' cm ; diamètre = ÷ 3.14 = ' + d + ' cm。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 繩子繞圓柱後還「餘下」一段（先減餘繩再求直徑）
      var d = H.pick([14, 21, 28]), wraps = 2, extra = H.ri(6, 18);
      var total = (d * 22 / 7) * wraps + extra;
      return H.mkQ(2, H.pick(H.NAMES) + ' Avec un fil de fer de ' + total + ' cm de corde sont enroulés autour d\'une boîte cylindrique ' + wraps + ' fois, et il reste ' + extra + ' cm. Quel est le diamètre de la base de la boîte en cm ? (Prendre π = 22/7)',
        d + ' cm', [H.fmt(H.rd(total / wraps / (22 / 7), 1)) + ' cm', (d * 2) + ' cm', (d / 2) + ' cm'],
        'Soustrais d\'abord les ' + extra + ' cm：(' + total + ' − ' + extra + ') ÷ ' + wraps + ' = ' + (d * 22 / 7) + ' cm restants ; diamètre = ÷ 22/7 = ' + d + ' cm。',
        { mode: 'word', trap: 'Soustraire d\'abord le reste de corde puis diviser par le nombre de tours' });
    },
    function () { // T14 長方形紙剪出【最大】的圓求圓周（直徑 = 闊，非長！）
      var W = H.pick([14, 20, 28]), L = W + H.pick([6, 10, 12]);
      var pi = W === 20 ? 3.14 : (22 / 7);
      var piLbl = W === 20 ? '3.14' : '22/7';
      var ans = H.rd(W * pi, 2);
      return H.mkQ(2, 'Dans une feuille rectangulaire de ' + L + ' cm de long et ' + W + ' cm de papier cartonné rectangulaire, on découpe le [plus grand] cercle possible. Quelle est la circonférence de ce cercle en cm ? (Prendre π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(L * pi, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm', (2 * (L + W)) + ' cm'],
        'Le diamètre du plus grand cercle est limité par le côté le plus court du rectangle (largeur ' + W + ' cm, et non la longueur ' + L + ' cm) ! Circonférence = ' + W + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'mc', trap: 'Plus grand cercle dans un rectangle (diamètre = largeur)' });
    },
    function () { // T15 滾輪測距離（已知距離「米」求轉動圈數 — 單位混用！）
      var r = 35; // d = 70 cm -> C = 220 cm = 2.2 m
      var turns = H.pick([20, 30, 50, 100]);
      var distM = H.rd(2.2 * turns, 1);
      return H.mkQ(2, 'Le rayon d\'une roue d\'arpenteur est de ' + r + ' cm. Elle roule en ligne droite sur une piste de ' + H.fmt(distM) + ' m. Combien de tours complets la roue a-t-elle faits ? (Prendre π = 22/7)',
        turns + ' tours', [(turns * 2) + ' tours', H.fmt(turns / 100) + ' tours', (turns + 10) + ' tours'],
        'Circonférence pour 1 tour = 2 × 35 × 22/7 = 220 cm = 2.2 m ; nombre de tours = ' + H.fmt(distM) + ' ÷ 2.2 = ' + turns + ' tours (double piège : rayon donné + conversion m/cm).',
        { mode: 'word', trap: 'Rayon × 2 + mélange des unités m et cm' });
    },
    function () { // T16 時鐘分針經過「半小時」或「45 分鐘」走過弧長
      var r = H.pick([14, 28]);
      var mins = H.pick([15, 30, 45]);
      var ans = (2 * r * 22 / 7) * (mins / 60);
      return H.mkQ(2, 'La grande aiguille d\'une horloge mesure ' + r + ' cm. De 14 h 00 à 14 h ' + mins + ' , quelle distance en cm la pointe de l\'aiguille a-t-elle parcourue ? (Prendre π = 22/7)',
        ans + ' cm', [(2 * r * 22 / 7) + ' cm', (ans / 2) + ' cm', (r * 22 / 7) + ' cm'],
        'Il s\'est écoulé ' + mins + ' minutes, soit ' + H.frac(mins, 60) + ' tour ; distance = 2 × ' + r + ' × 22/7 × ' + H.frac(mins, 60) + ' = ' + ans + ' cm。',
        { mode: 'fill', trap: 'Fraction de tour selon les minutes sur le cadran' });
    },
    function () { // T17 鐵線由正方形改圍成圓形（周界不變反求直徑）
      var d = H.pick([14, 28]);
      var c = (d * 22) / 7; // 44 or 88 -> divisible by 4!
      var side = c / 4;
      return H.mkQ(2, 'Un fil de fer forme exactement un carré de ' + side + ' cm de côté. On le redresse puis on forme un cercle. Quel est le diamètre de ce cercle en cm ? (Prendre π = 22/7)',
        d + ' cm', [(d / 2) + ' cm', (side * 2) + ' cm', c + ' cm'],
        'La longueur totale du fil reste inchangée = ' + side + ' × 4 = ' + c + ' cm ; diamètre du cercle = ' + c + ' ÷ 22/7 = ' + d + ' cm。',
        { mode: 'fill', trap: 'Périmètre inchangé en transformant un carré en cercle' });
    },
    function () { // T18 問「圓周」卻給「正方形內切圓」提示誤導
      var s = H.pick([10, 14, 20]);
      var pi = s === 14 ? (22 / 7) : 3.14;
      var piLbl = s === 14 ? '22/7' : '3.14';
      var ans = H.rd(s * pi, 2);
      return H.mkQ(2, 'Comme illustré, un cercle est exactement inscrit dans un carré de ' + s + ' cm de côté. Calcule la circonférence de ce cercle. (Prendre π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [(s * 4) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm', H.fmt(H.rd((s / 2) * (s / 2) * pi, 2)) + ' cm'],
        'Le diamètre du cercle inscrit est égal au côté du carré ' + s + ' cm (et non au rayon !), circonférence = ' + s + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.ringOrSquare('square', s, 0, 'cm'), trap: 'Côté du carré = diamètre du cercle inscrit' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 捆綁兩個相同圓柱罐子一圈所需繩長（1 個圓周 ＋ 2 條直徑！）
      var d = H.pick([7, 10, 14]);
      var pi = d === 10 ? 3.14 : (22 / 7);
      var piLbl = d === 10 ? '3.14' : '22/7';
      var ans = H.rd(d * pi + 2 * d, 2);
      return H.mkQ(3, 'On entoure fermement 2 canettes cylindriques de même diamètre ' + d + ' cm avec une ficelle (sans compter le nœud). Quelle est la longueur minimale de ficelle nécessaire en cm ? (Prendre π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(2 * d * pi, 2)) + ' cm', H.fmt(H.rd(d * pi, 2)) + ' cm', H.fmt(H.rd(d * pi + 4 * d, 2)) + ' cm'],
        'Les deux demi-cercles aux extrémités forment exactement 1 circonférence (' + H.fmt(H.rd(d * pi, 2)) + ' cm), et les deux segments droits mesurent chacun 1 diamètre (2 × ' + d + ' = ' + (2 * d) + ' cm), soit au total ' + H.fmt(ans) + ' cm!',
        { mode: 'word', trap: 'Attacher 2 canettes = 1 circonférence + 2 diamètres' });
    },
    function () { // T20 兩個同心圓跑道內外圈起跑線相差（2π × 跑道闊度）
      var gap = H.pick([1, 1.5, 2]);
      var diff = H.rd(2 * 3.14 * gap, 2);
      return H.mkQ(3, 'Un stade circulaire possède deux pistes concentriques, intérieure et extérieure, espacées de ' + gap + ' m (le rayon intérieur est de 20 m). Après un tour complet, de combien de m la piste extérieure est-elle plus longue que la piste intérieure ? (Prendre π = 3.14)',
        H.fmt(diff) + ' m', [H.fmt(H.rd(3.14 * gap, 2)) + ' m', gap + ' m', H.fmt(H.rd(2 * 3.14 * 20, 2)) + ' m'],
        'Le rayon extérieur dépasse le rayon intérieur de ' + gap + ' m ; différence de périmètre = 2 × 3.14 × ' + gap + ' = ' + H.fmt(diff) + ' m (cela ne dépend pas du rayon intérieur de 20 m !).',
        { mode: 'word', trap: 'Différence de périmètre de cercles concentriques = 2π × largeur' });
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
      return H.mkQ(1, 'Un demi-cercle a un diamètre de ' + d + ' cm. Calcule la [longueur de l\'arc] de ce demi-cercle (sans le diamètre, prendre π = ' + piLbl + '): ',
        H.fmt(arc) + ' cm', [H.fmt(H.rd(arc + d, 2)) + ' cm', H.fmt(H.rd(arc * 2, 2)) + ' cm', H.fmt(H.rd(arc + d / 2, 2)) + ' cm'],
        'Attention, la question demande uniquement la « longueur de l\'arc » : arc du demi-cercle = ' + d + ' × ' + piLbl + ' ÷ 2 = ' + H.fmt(arc) + ' cm。', { mode: 'fill' });
    },
    function () { // T02 半圓周界（已知直徑，附圖）
      var d = H.pick([10, 14, 20, 28]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      var ans = H.rd(arc + d, 2);
      return H.mkQ(1, 'Comme illustré, calcule le [périmètre] de ce demi-cercle de diamètre ' + d + ' cm. (Prendre π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + d / 2, 2)) + ' cm', H.fmt(H.rd(d * pi, 2)) + ' cm'],
        'Périmètre du demi-cercle = longueur de l\'arc + diamètre = ' + H.fmt(arc) + ' + ' + d + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_d', d, 0, 'cm') });
    },
    function () { // T03 半圓周界（已知半徑，附圖）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd(r * pi, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Comme illustré, le rayon du demi-cercle est de ' + r + ' cm. Calcule le périmètre de ce demi-cercle. (Prendre π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * arc, 2)) + ' cm'],
        'Périmètre du demi-cercle = πr + 2r = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm (n\'oublie pas d\'ajouter les deux rayons, soit le diamètre !).',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_r', r, 0, 'cm') });
    },
    function () { // T04 四分一圓周界（附圖）
      var r = H.pick([7, 10, 14, 20]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 4, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Comme illustré, calcule le périmètre de ce quart de cercle de rayon ' + r + ' cm. (Prendre π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        'Périmètre du quart de cercle = 1/4 de circonférence + 2 rayons = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('quarter', r, 0, 'cm') });
    },
    function () { // T05 跑道周界（兩半圓 + 兩直道，附圖）
      var d = H.pick([28, 42, 70]), straight = H.pick([50, 80, 100]);
      var c = (d * 22) / 7;
      var ans = c + 2 * straight;
      return H.mkQ(1, 'Comme illustré, une piste d\'athlétisme est composée d\'un rectangle au centre et de deux demi-cercles de chaque côté. Les lignes droites mesurent ' + straight + ' m de long, et la largeur (diamètre des demi-cercles) est de ' + d + ' m. Quelle est la longueur totale d\'un tour de piste en m ? (Prendre π = 22/7)',
        ans + ' m', [(c + straight) + ' m', (c + 2 * straight + 2 * d) + ' m', (2 * (straight + d)) + ' m'],
        'Les deux demi-cercles forment 1 cercle complet (circonférence : ' + d + ' × 22/7 = ' + c + ' m), auxquels on ajoute les deux lignes droites (' + straight + ' × 2 = ' + (2 * straight) + ' m), soit au total ' + ans + ' m (ne surtout pas ajouter les diamètres en pointillés !).',
        { mode: 'word', svg: H.SVG.semiOrTrack('track', d, straight, 'm') });
    },
    function () { // T06 3/4 圓（缺一角食鬼）周界
      var r = H.pick([7, 14, 20]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) * 0.75, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Une pizza ronde (rayon ' + r + ' cm) a perdu 1/4. Quel est le périmètre des 3/4 de pizza restants en cm ? (Prendre π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        'Périmètre = 3/4 de circonférence + les deux rayons de la découpe = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T07 60° 扇形弧長
      var r = H.pick([6, 12, 21]);
      var pi = r === 21 ? (22 / 7) : 3.14;
      var piLbl = r === 21 ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 6, 2);
      return H.mkQ(1, 'Un secteur circulaire a un angle au centre de 60° et un rayon de ' + r + ' cm. Quelle est la longueur de son arc en cm ? (Prendre π = ' + piLbl + ')',
        H.fmt(arc) + ' cm', [H.fmt(H.rd(arc + 2 * r, 2)) + ' cm', H.fmt(H.rd(arc * 2, 2)) + ' cm', H.fmt(H.rd(arc / 2, 2)) + ' cm'],
        '60° ÷ 360° = 1/6 de cercle ; longueur de l\'arc = 2 × ' + r + ' × ' + piLbl + ' × 1/6 = ' + H.fmt(arc) + ' cm。', { mode: 'fill' });
    },
    function () { // T08 120° 扇形周界
      var r = H.pick([6, 15, 21]);
      var pi = r === 21 ? (22 / 7) : 3.14;
      var piLbl = r === 21 ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 3, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Un secteur circulaire a un angle au centre de 120° et un rayon de ' + r + ' cm. Quel est son [périmètre] en cm ? (Prendre π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        '120°/360° = 1/3 de circonférence = ' + H.fmt(arc) + ' cm, plus les deux rayons ' + (2 * r) + ' cm, périmètre = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T09 拱門形（上方半圓 + 下方長方形 3 條邊）
      var d = H.pick([14, 20]), sideH = H.pick([12, 15, 20]);
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      var ans = H.rd(arc + d + 2 * sideH, 2);
      return H.mkQ(1, 'Une porte en arc est composée en bas d\'un rectangle de largeur ' + d + ' cm et de hauteur ' + sideH + ' cm, surmonté d\'un demi-cercle de diamètre ' + d + ' cm. Calcule le périmètre extérieur de toute la porte en arc. (Prendre π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans + d, 2)) + ' cm', H.fmt(H.rd(arc + 2 * sideH, 2)) + ' cm', H.fmt(H.rd(d * pi + 2 * sideH, 2)) + ' cm'],
        'Le périmètre extérieur comprend : l\'arc du demi-cercle (' + H.fmt(arc) + ') + les deux côtés droits (' + (2 * sideH) + ') + la base (' + d + ')= ' + H.fmt(ans) + ' cm (sans compter les jointures internes).', { mode: 'word' });
    },
    function () { // T10 靠牆圍半圓形菜園（直徑靠牆不需圍欄！）
      var d = H.pick([14, 21, 28]);
      var ans = (d * 22 / 7) / 2;
      return H.mkQ(1, 'Un fermier utilise une clôture contre un mur droit pour délimiter un potager semi-circulaire d\'un diamètre de ' + d + ' m (pas besoin de clôture le long du mur). Quelle longueur de clôture en mètres faut-il ? (Prendre π = 22/7)',
        ans + ' m', [(ans + d) + ' m', (ans * 2) + ' m', (ans + d / 2) + ' m'],
        'Le diamètre est déjà le long du mur, il suffit de clôturer l\'arc du demi-cercle : ' + d + ' × 22/7 ÷ 2 = ' + ans + ' m.', { mode: 'fill' });
    },
    function () { // T11 兩個相等半圓背對背拼合（S 形波浪弧長）
      var d = H.pick([14, 20]);
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var ans = H.rd(d * pi, 2);
      return H.mkQ(1, 'On relie bout à bout deux arcs semi-circulaires de même diamètre ' + d + ' cm pour former une courbe en « S ». Quelle est la longueur totale de cette courbe en cm ? (Prendre π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans / 2, 2)) + ' cm', H.fmt(H.rd(ans + 2 * d, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm'],
        'Deux arcs semi-circulaires identiques réunis forment exactement 1 circonférence complète : ' + d + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T12 概念辨析：圓切成兩個半圓，周界總和增加了多少？
      var d = H.pick([10, 12, 16, 20]);
      return H.mkQ(1, 'On coupe un disque en carton d\'un diamètre de ' + d + ' cm le long de son diamètre pour obtenir deux demi-disques. De combien de cm la somme des périmètres de ces deux demi-disques a-t-elle [augmenté] par rapport à la circonférence d\'origine ?',
        (d * 2) + ' cm', [d + ' cm', '0 cm (la somme des périmètres reste inchangée)', (d / 2) + ' cm'],
        'La coupe ajoute « deux diamètres » comme nouveaux bords, donc la somme des périmètres augmente de 2 × ' + d + ' = ' + (d * 2) + ' cm!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 忘加直徑陷阱（半圓周界標準選擇題）
      var r = H.pick([7, 14]);
      var arc = (r * 22) / 7;
      var ans = arc + 2 * r;
      return H.mkQ(2, 'Le rayon d\'une planche semi-circulaire est de ' + r + ' cm. Quel est son périmètre en cm ? (Prendre π = 22/7)',
        ans + ' cm', [arc + ' cm', (arc + r) + ' cm', (2 * arc) + ' cm'],
        'Piège classique de P6 ! Pour le périmètre d\'un demi-disque, il faut ajouter le « diamètre (2r = ' + (2 * r) + ' cm)": ' + arc + ' + ' + (2 * r) + ' = ' + ans + ' cm (ajouter seulement 1 rayon ou oublier le diamètre fait perdre tous les points).',
        { mode: 'mc', trap: 'Périmètre du demi-disque : ajouter le diamètre (2r)' });
    },
    function () { // T14 已知半圓周界反推半徑／直徑（高頻名校題！）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var p = H.rd(r * pi + 2 * r, 2); // e.g. r=7 -> 36; r=10 -> 51.4
      return H.mkQ(2, 'Le périmètre d\'un demi-disque est de ' + H.fmt(p) + ' cm. Trouve le rayon de ce demi-disque. (Prendre π = ' + piLbl + ')',
        r + ' cm', [(r * 2) + ' cm', H.fmt(H.rd(p / pi, 1)) + ' cm', (r + 2) + ' cm'],
        'Périmètre du demi-disque = (π + 2) × r ; r = ' + H.fmt(p) + ' ÷ (' + piLbl + ' + 2) = ' + r + ' cm (ne surtout pas diviser directement par π !).',
        { mode: 'word', trap: 'Trouver le rayon à partir du périmètre du demi-disque (÷(π+2))' });
    },
    function () { // T15 跑道「跑 N 圈」＋ 單位混用（直道米、闊厘米或總距離公里）
      var d = 70, straight = 90; // 1 圈 = 220 + 180 = 400 m!
      var laps = H.pick([3, 4, 5]);
      var totalKm = H.fmt((400 * laps) / 1000, 1);
      return H.mkQ(2, H.pick(H.NAMES) + ' Sur une piste standard avec des lignes droites de 90 m et des demi-cercles de 70 m de diamètre aux extrémités, elle a couru ' + laps + ' tours. Quelle distance totale en [km] a-t-elle parcourue ? (Prendre π = 22/7)',
        totalKm + ' km', [(400 * laps) + ' km', H.fmt((400 * laps + 140 * laps) / 1000, 2) + ' km', H.fmt((400 * laps) / 100, 1) + ' km'],
        '1 tour = 70 × 22/7 + 90 × 2 = 220 + 180 = 400 m ; ' + laps + ' tours = ' + (400 * laps) + ' m = ' + totalKm + ' km (attention à la conversion de m en km : ÷ 1000 !).',
        { mode: 'word', trap: 'Plusieurs tours de piste + piège de conversion m en km' });
    },
    function () { // T16 雙半圓太極／大小半圓組合周界（大弧 ＋ 兩小弧，無直邊！）
      var D = H.pick([14, 28]); // 大半圓直徑 D，底下兩個直徑 D/2 的小半圓 -> 總周界剛好 = πD！
      var ans = (D * 22) / 7;
      return H.mkQ(2, 'Une figure est bordée en haut par 1 grand arc semi-circulaire d\'un diamètre de ' + D + ' cm, et en bas par 2 petits arcs semi-circulaires d\'un diamètre de ' + (D / 2) + ' cm chacun (sans côté droit). Quel est le périmètre de cette figure en cm ? (Prendre π = 22/7)',
        ans + ' cm', [(ans + D) + ' cm', (ans / 2) + ' cm', (ans * 1.5) + ' cm'],
        'Grand arc semi-circulaire = ' + (ans / 2) + ' cm ; les deux petits arcs semi-circulaires réunis forment exactement 1 cercle de diamètre ' + (D / 2) + ' cm, soit une circonférence = ' + (ans / 2) + ' cm ; périmètre total = ' + ans + ' cm!',
        { mode: 'mc', trap: 'Grand arc + deux petits arcs (sans côté rectiligne)' });
    },
    function () { // T17 扇形周界給「圓心角 90°」與「直徑」混淆陷阱！
      var d = H.pick([20, 28]);
      var r = d / 2;
      var pi = d === 28 ? (22 / 7) : 3.14;
      var piLbl = d === 28 ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 4, 2);
      var ans = H.rd(arc + d, 2);
      return H.mkQ(2, 'On découpe dans une pizza ronde de [diamètre] ' + d + ' cm un secteur circulaire d\'angle au centre 90°. Quel est le périmètre de cette part en cm ? (Prendre π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(arc + 2 * d, 2)) + ' cm', H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm'],
        'L\'énoncé donne un diamètre de ' + d + ' cm (rayon ' + r + ' cm) : longueur de l\'arc = ' + d + ' × ' + piLbl + ' ÷ 4 = ' + H.fmt(arc) + ' cm, plus les deux rayons (soit ' + d + ' cm)= ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', trap: 'Trouver le périmètre d\'un secteur de 90° à partir du diamètre' });
    },
    function () { // T18 跑道內加兩條虛線直徑是多餘干擾（概念判斷）
      return H.mkQ(2, 'Pour calculer le [périmètre extérieur] d\'une piste standard composée d\'un rectangle et de deux demi-disques à gauche et à droite, quelle formule est correcte ? (Soit L la longueur droite et D le diamètre des demi-cercles)',
        'π × D + 2 × L',
        ['π × D + 2 × L + 2 × D', 'π × D + L', '2 × π × D + 2 × L'],
        'Les deux diamètres à l\'intérieur de la piste ne font pas partie du contour extérieur ; il suffit donc de calculer « 1 circonférence complète (πD) + 2 lignes droites (2L) ».',
        { mode: 'mc', trap: 'Ne pas inclure les jointures internes dans le périmètre extérieur' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓環扇形（同心圓 1/4 圓環周界）
      var R = 14, r = 7; // outer arc = 22, inner arc = 11, two straight segments = 2*(14-7)=14 -> 47 cm!
      var ans = 22 + 11 + 2 * (R - r);
      return H.mkQ(3, 'Un éventail en papier a la forme d\'un « quart de couronne circulaire », avec un grand rayon de 14 cm et un petit rayon de 7 cm. Calcule le périmètre de cet éventail. (Prendre π = 22/7)',
        ans + ' cm', ['33 cm', '40 cm', '61 cm'],
        'Arc extérieur = 2×14×22/7÷4 = 22 cm ; arc intérieur = 2×7×22/7÷4 = 11 cm ; les deux côtés droits mesurent chacun (14 − 7) = 7 cm, soit au total 22 + 11 + 7×2 = ' + ans + ' cm!',
        { mode: 'word', trap: 'Périmètre d\'un secteur de couronne = arc ext. + arc int. + 2×largeur' });
    },
    function () { // T20 正方形四邊各向外貼一個半圓（四葉花周界）
      var s = H.pick([7, 10, 14]);
      var pi = s === 10 ? 3.14 : (22 / 7);
      var piLbl = s === 10 ? '3.14' : '22/7';
      var ans = H.rd(2 * s * pi, 2); // 4 個半圓 = 2 個完整圓周！
      return H.mkQ(3, 'Sur les quatre côtés d\'un carré de côté ' + s + ' cm pris comme diamètres, on trace vers l\'extérieur 4 demi-cercles pour former une fleur à quatre pétales. Calcule le [périmètre extérieur] de cette fleur. (Prendre π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans + 4 * s, 2)) + ' cm', H.fmt(H.rd(ans / 2, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm'],
        'Le périmètre extérieur est formé uniquement des 4 arcs semi-circulaires (= 2 circonférences complètes) ; les quatre côtés du carré sont à l\'intérieur et ne comptent pas ! Périmètre = 2 × ' + s + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'word', trap: 'Périmètre d\'une fleur à 4 pétales = 2 circonférences (sans le carré interne)' });
    }
  ];

  // =========================================================================
  // 09. MATH-P6-09-CIRCAREA：圓面積與圓環面積（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-09-CIRCAREA'] = [
    function () { // T01 已知半徑求圓面積（π = 3.14，附圖）
      var r = H.pick([3, 4, 5, 6, 8, 10]);
      var area = H.rd(3.14 * r * r, 2);
      return H.mkQ(1, 'Comme illustré, le rayon du cercle est de ' + r + ' cm. Calcule l\'aire de ce disque. (Prendre π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(2 * 3.14 * r, 2)) + ' cm²', H.fmt(H.rd(3.14 * r, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²'],
        'Aire du disque = π × rayon × rayon = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' cm² (ne surtout pas écrire cm).',
        { mode: 'fill', svg: H.SVG.circle(r, false, 'cm') });
    },
    function () { // T02 已知直徑求圓面積（π = 3.14，附圖）
      var d = H.pick([8, 10, 12, 16, 20]);
      var r = d / 2, area = H.rd(3.14 * r * r, 2);
      return H.mkQ(1, 'Comme illustré, le diamètre du cercle est de ' + d + ' cm. Calcule l\'aire de ce disque. (Prendre π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * d * d, 2)) + ' cm²', H.fmt(H.rd(3.14 * d, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²'],
        'Trouver d\'abord le rayon : ' + d + ' ÷ 2 = ' + r + ' cm ; aire = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' cm²。',
        { mode: 'fill', svg: H.SVG.circle(d, true, 'cm') });
    },
    function () { // T03 半徑是 7 的倍數求圓面積（π = 22/7）
      var r = H.pick([7, 14, 21]);
      var area = (22 * r * r) / 7;
      return H.mkQ(1, 'Un bassin circulaire a un rayon de ' + r + ' m. Quelle est l\'aire de la surface de l\'eau en m² ? (Prendre π = 22/7)',
        area + ' m²', [((2 * 22 * r) / 7) + ' m²', (area / 2) + ' m²', (area * 2) + ' m²'],
        'Aire = 22/7 × ' + r + ' × ' + r + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 半圓面積（π = 22/7 或 3.14，附圖）
      var r = H.pick([7, 10, 14]);
      var pi = r === 10 ? 3.14 : (22 / 7);
      var piLbl = r === 10 ? '3.14' : '22/7';
      var area = H.rd((pi * r * r) / 2, 2);
      return H.mkQ(1, 'Comme illustré, le rayon du demi-cercle est de ' + r + ' cm. Calcule l\'aire de ce demi-disque. (Prendre π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(pi * r + 2 * r, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'Aire du demi-disque = ' + piLbl + ' × ' + r + ' × ' + r + ' ÷ 2 = ' + H.fmt(area) + ' cm² (pour l\'aire, on n\'ajoute pas le diamètre !).',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_r', r, 0, 'cm') });
    },
    function () { // T05 四分一圓面積（附圖）
      var r = H.pick([4, 8, 10, 14]);
      var pi = r === 14 ? (22 / 7) : 3.14;
      var piLbl = r === 14 ? '22/7' : '3.14';
      var area = H.rd((pi * r * r) / 4, 2);
      return H.mkQ(1, 'Comme indiqué sur la figure, calcule l\'aire de ce quart de disque de rayon ' + r + ' cm. (Prendre π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(area * 4, 2)) + ' cm²', H.fmt(H.rd((2 * pi * r) / 4 + 2 * r, 2)) + ' cm²'],
        'Aire du quart de disque = ' + piLbl + ' × ' + r + ' × ' + r + ' ÷ 4 = ' + H.fmt(area) + ' cm²。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('quarter', r, 0, 'cm') });
    },
    function () { // T06 圓環面積（大圓減小圓，附圖）
      var pair = H.pick([[10, 6, 3.14, '3.14'], [10, 8, 3.14, '3.14'], [14, 7, 22 / 7, '22/7'], [21, 14, 22 / 7, '22/7']]);
      var R = pair[0], r = pair[1], pi = pair[2], piLbl = pair[3];
      var area = H.rd(pi * (R * R - r * r), 2);
      var wrongDiffSq = H.rd(pi * (R - r) * (R - r), 2);
      return H.mkQ(1, 'Comme indiqué sur la figure, une couronne circulaire concentrique a un grand rayon de ' + R + ' cm et un petit rayon de ' + r + ' cm. Calcule l\'aire de la couronne coloriée. (Prendre π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(wrongDiffSq) + ' cm²', H.fmt(H.rd(pi * R * R, 2)) + ' cm²', H.fmt(H.rd(pi * (R + r), 2)) + ' cm²'],
        'Aire de la couronne = π × (R² − r²) = ' + piLbl + ' × (' + (R * R) + ' − ' + (r * r) + ') = ' + H.fmt(area) + ' cm² (ne pas confondre avec π × (R − r)² = ' + H.fmt(wrongDiffSq) + '!)。',
        { mode: 'word', svg: H.SVG.ringOrSquare('ring', R, r, 'cm') });
    },
    function () { // T07 切餅拼長方形公式原理（概念選擇）
      var r = H.pick([5, 7, 10]);
      return H.mkQ(1, 'On partage un disque de rayon ' + r + ' cm en un grand nombre de petits secteurs égaux que l\'on assemble pour former presque un rectangle. À quoi correspondent environ la « longueur » et la « largeur » de ce rectangle ?',
        'Longueur = moitié de la circonférence (πr), largeur = rayon (r)',
        ['Longueur = circonférence entière (2πr), largeur = rayon (r)', 'Longueur = diamètre (2r), largeur = rayon (r)', 'Longueur = moitié de la circonférence (πr), largeur = diamètre (2r)'],
        'Une fois assemblé en rectangle, les côtés haut et bas sont formés chacun d\'une demi-circonférence, donc longueur = πr et largeur = r, d\'où l\'aire du disque = πr × r = πr².', { mode: 'mc' });
    },
    function () { // T08 已知圓周反求圓面積（兩步必考題！）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var c = H.rd(2 * pi * r, 2);
      var area = H.rd(pi * r * r, 2);
      return H.mkQ(1, 'La circonférence d\'un parterre de fleurs circulaire est de ' + H.fmt(c) + ' m. Quelle est son aire en m² ? (Prendre π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(area * 4, 2)) + ' m²', H.fmt(H.rd(c * r, 2)) + ' m²', H.fmt(H.rd(area / 2, 2)) + ' m²'],
        'Étapes : (1) Rayon = ' + H.fmt(c) + ' ÷ ' + piLbl + ' ÷ 2 = ' + r + ' m ; (2) Aire = ' + piLbl + ' × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' m²。',
        { mode: 'word' });
    },
    function () { // T09 正方形減內接圓陰影面積（附圖）
      var s = H.pick([10, 14, 20]);
      var r = s / 2;
      var pi = s === 14 ? (22 / 7) : 3.14;
      var piLbl = s === 14 ? '22/7' : '3.14';
      var ans = H.rd(s * s - pi * r * r, 2);
      return H.mkQ(1, 'Comme indiqué sur la figure, un carré a un côté de ' + s + ' cm et contient le plus grand disque inscrit possible. Calcule l\'aire de la partie grisée. (Prendre π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(pi * r * r, 2)) + ' cm²', (s * s) + ' cm²', H.fmt(H.rd(s * s - pi * s, 2)) + ' cm²'],
        'Aire grisée = aire du carré − aire du disque = ' + (s * s) + ' − ' + H.fmt(H.rd(pi * r * r, 2)) + ' = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', svg: H.SVG.ringOrSquare('square', s, 0, 'cm') });
    },
    function () { // T10 60° / 120° 扇形面積
      var r = H.pick([6, 12]);
      var deg = H.pick([60, 120]);
      var area = H.rd(3.14 * r * r * (deg / 360), 2);
      return H.mkQ(1, 'Calcule l\'aire d\'un secteur circulaire de rayon ' + r + ' cm et d\'angle au centre ' + deg + ' °. (Prendre π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * r * r, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'Aire du secteur = 3.14 × ' + r + ' × ' + r + ' × (' + deg + '° ÷ 360°) = ' + H.fmt(area) + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 跑道總面積（中間長方形 ＋ 兩端半圓拼一圓）
      var d = 14, L = H.pick([20, 30, 40]);
      var area = L * d + (22 * 7 * 7) / 7; // 154 + L*14
      return H.mkQ(1, 'Comme indiqué sur la figure, un terrain de sport est composé d\'un rectangle central de longueur ' + L + ' m de long et ' + d + ' m et de deux demi-disques à gauche et à droite. Calcule l\'aire totale du terrain de sport. (Prendre π = 22/7)',
        area + ' m²', [(L * d + 22 * 14 * 14 / 7) + ' m²', (L * d + 44) + ' m²', (L * d) + ' m²'],
        'Les deux demi-disques forment 1 disque de rayon 7 m (154 m²) + le rectangle central (' + L + ' × 14 = ' + (L * d) + ' m²)= ' + area + ' m²。',
        { mode: 'word', svg: H.SVG.semiOrTrack('track', d, L, 'm') });
    },
    function () { // T12 羊綁在草地木樁能吃到的最大面積
      var rope = H.pick([7, 10, 14]);
      var pi = rope === 10 ? 3.14 : (22 / 7);
      var piLbl = rope === 10 ? '3.14' : '22/7';
      var area = H.rd(pi * rope * rope, 2);
      return H.mkQ(1, 'Un mouton est attaché par une corde de ' + rope + ' m à un piquet au milieu d\'une grande prairie plate. Quelle est l\'aire maximale d\'herbe que ce mouton peut brouter ? (Prendre π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(2 * pi * rope, 2)) + ' m²', H.fmt(H.rd(area / 4, 2)) + ' m²', H.fmt(H.rd(area / 2, 2)) + ' m²'],
        'La longueur de la corde de ' + rope + ' m est le rayon du disque : aire = ' + piLbl + ' × ' + rope + ' × ' + rope + ' = ' + H.fmt(area) + ' m²。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 半徑擴大 N 倍，面積擴大 N² 倍！（高頻概念陷阱）
      var k = H.pick([2, 3, 4]);
      return H.mkQ(2, 'Si le diamètre d\'un disque est multiplié par ' + k + ' , par combien son [aire] est-elle multipliée ?',
        (k * k) + ' fois', [k + ' fois', (k * 2) + ' fois', (k * k * k) + ' fois'],
        'L\'aire est proportionnelle au carré du rayon (ou du diamètre) ! Lorsqu\'on le multiplie par ' + k + ' , l\'aire est multipliée par ' + k + ' × ' + k + ' = ' + (k * k) + ' (ne pas confondre avec la circonférence en choisissant ' + k + ' ).',
        { mode: 'mc', trap: 'L\'aire varie avec le carré du rayon (k² fois)' });
    },
    function () { // T14 圓環題給「內圓半徑」與「小路闊度」（非直接給外半徑！）
      var r = H.pick([5, 7, 10]), road = H.pick([2, 3, 7]);
      var R = r + road;
      var pi = (r % 7 === 0 && road % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0 && road % 7 === 0) ? '22/7' : '3.14';
      var area = H.rd(pi * (R * R - r * r), 2);
      return H.mkQ(2, 'Autour d\'un bassin circulaire de rayon ' + r + ' m, on aménage une allée circulaire de largeur ' + road + ' m. Quelle est l\'aire de cette allée en m² ? (Prendre π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(pi * road * road, 2)) + ' m²', H.fmt(H.rd(pi * (r * r - road * road), 2)) + ' m²', H.fmt(H.rd(pi * R * R, 2)) + ' m²'],
        'Trouver d\'abord le rayon extérieur R = ' + r + ' + ' + road + ' = ' + R + ' m ; aire de l\'allée = ' + piLbl + ' × (' + R + '² − ' + r + '²) = ' + H.fmt(area) + ' m²。',
        { mode: 'word', trap: 'Rayon extérieur = rayon intérieur + largeur de l\'allée' });
    },
    function () { // T15 圓面積公式誤用 r×2 代替 r²（反辨識陷阱）
      var r = H.pick([6, 8, 9]);
      var ans = H.rd(3.14 * r * r, 2);
      var wrong = H.rd(3.14 * r * 2, 2);
      return H.mkQ(2, 'En calculant l\'aire d\'un disque de rayon ' + r + ' cm, ' + H.pick(H.NAMES) + ' s\'est trompée en calculant « 3.14 × ' + r + ' × 2 = ' + H.fmt(wrong) + ' ». De combien de cm² la bonne réponse dépasse-t-elle son résultat ? (Prendre π = 3.14)',
        H.fmt(H.rd(ans - wrong, 2)) + ' cm²', [H.fmt(ans) + ' cm²', H.fmt(wrong) + ' cm²', '0 cm²'],
        'Aire correcte du disque = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(ans) + ' cm², ce qui dépasse la circonférence calculée par erreur de ' + H.fmt(H.rd(ans - wrong, 2)) + ' cm²。',
        { mode: 'fill', trap: 'Distinguer r² (aire) et 2r (circonférence)' });
    },
    function () { // T16 切餅拼長方形後「周界比圓周多出 2r」（經典名校陷阱！）
      var r = H.pick([5, 7, 8, 10]);
      var area = H.rd(3.14 * r * r, 2);
      return H.mkQ(2, 'Après avoir découpé un disque en parts égales et les avoir assemblées presque en rectangle, on constate que le périmètre de ce rectangle dépasse la circonférence d\'origine de [ ' + (2 * r) + ' cm]. Quelle était l\'aire du disque d\'origine en cm² ? (Prendre π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * (2 * r) * (2 * r), 2)) + ' cm²', H.fmt(H.rd(2 * 3.14 * r, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'Les deux largeurs ajoutées du rectangle correspondent exactement à « 2 rayons » ! Donc r = ' + (2 * r) + ' ÷ 2 = ' + r + ' cm, aire du disque = 3.14 × ' + r + '² = ' + H.fmt(area) + ' cm²。',
        { mode: 'word', trap: 'Périmètre supplémentaire du rectangle = 2r pour retrouver l\'aire' });
    },
    function () { // T17 圓內最大正方形（直徑作對角線！）或給直徑求圓面積單位陷阱
      var d = H.pick([10, 14, 20]);
      var r = d / 2;
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var sqArea = (d * d) / 2; // 兩條垂直對角線 d × d ÷ 2
      var ans = H.rd(pi * r * r - sqArea, 2);
      return H.mkQ(2, 'À l\'intérieur d\'un disque de diamètre ' + d + ' cm, on trace le [plus grand] carré possible (sa diagonale est le diamètre). Quelle est l\'aire de la partie restante du disque hors du carré, en cm² ? (Prendre π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(pi * r * r, 2)) + ' cm²', sqArea + ' cm²', H.fmt(H.rd(d * d - pi * r * r, 2)) + ' cm²'],
        'Aire du disque = ' + H.fmt(H.rd(pi * r * r, 2)) + ' cm² ; le carré inscrit peut se diviser en deux triangles de base ' + d + ' et de hauteur ' + r + ' , soit une aire = ' + d + ' × ' + r + ' = ' + sqArea + ' cm² ; reste = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', trap: 'Aire du plus grand carré dans un disque = d × r' });
    },
    function () { // T18 周界相同比面積（圓 > 正方形 > 長方形，概念必考！）
      return H.mkQ(2, 'Avec trois fils de fer de même longueur exacte, on forme respectivement un cercle, un carré et un rectangle. Quelle figure a la [plus grande] aire ?',
        'Cercle', ['Carré', 'Rectangle', 'Les trois figures ont la même aire'],
        'Propriété isopérimétrique : à périmètre égal, plus un polygone régulier a de côtés, plus son aire est grande, et le disque a la plus grande aire (disque > carré > rectangle).',
        { mode: 'mc', trap: 'Comparaison d\'aires à périmètre égal (disque maximal)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 葉片陰影（兩個四分一圓重疊減正方形：2 × 1/4πr² − r²）
      var r = H.pick([10, 14]);
      var pi = r === 14 ? (22 / 7) : 3.14;
      var piLbl = r === 14 ? '22/7' : '3.14';
      var ans = H.rd((pi * r * r) / 2 - r * r, 2);
      return H.mkQ(3, 'Dans un carré de côté ' + r + ' cm, on trace deux quarts de disque ayant pour centres deux sommets opposés et pour rayon ' + r + ' cm. Leur chevauchement forme une zone ombrée en « feuille ». Calcule l\'aire de cette feuille ombrée. (Prendre π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(r * r - (pi * r * r) / 4, 2)) + ' cm²', H.fmt(H.rd((pi * r * r) / 4, 2)) + ' cm²', (r * r) + ' cm²'],
        'Classique d\'examen sur les aires qui se chevauchent ! Feuille = 2 quarts de disque − carré = demi-disque − carré = ' + H.fmt(H.rd((pi * r * r) / 2, 2)) + ' − ' + (r * r) + ' = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', trap: 'Aire de la feuille superposée (demi-disque − carré)' });
    },
    function () { // T20 已知「以 r 為邊長的正方形面積」（即 r²）直接求圓面積（不需開方！）
      var sq = H.pick([20, 30, 40, 50]);
      var ans = H.rd(3.14 * sq, 2);
      return H.mkQ(3, 'L\'aire d\'un carré est de ' + sq + ' cm². Si l\'on trace un disque ayant pour rayon le côté de ce carré, quelle est l\'aire de ce disque en cm² ? (Prendre π = 3.14)',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(3.14 * sq * sq, 1)) + ' cm²', H.fmt(H.rd(3.14 * sq / 4, 2)) + ' cm²', H.fmt(H.rd(2 * 3.14 * sq, 2)) + ' cm²'],
        'Astuce de substitution directe : aire du carré = côté × côté = r² = ' + sq + ' cm² ! Inutile de calculer r, on remplace directement dans l\'aire du disque = πr² = 3.14 × ' + sq + ' = ' + H.fmt(ans) + ' cm²!',
        { mode: 'mc', trap: 'Substitution directe de r² pour l\'aire du disque' });
    }
  ];

  // =========================================================================
  // 10. MATH-P6-10-SPEED：速率與行程圖（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-10-SPEED'] = [
    function () { // T01 基本求速率（km/h）
      var t = H.ri(2, 5), v = H.pick([40, 45, 50, 60, 75]), d = v * t;
      return H.mkQ(1, 'Un autobus a parcouru sur l\'autoroute ' + d + ' km en ' + t + ' h. Quelle est la vitesse moyenne de l\'autobus en km/h ?',
        v + ' km/h', [(v + 10) + ' km/h', (d * t) + ' km/h', Math.round(v / 2) + ' km/h'],
        'Vitesse = distance ÷ temps = ' + d + ' ÷ ' + t + ' = ' + v + ' km/h。', { mode: 'fill' });
    },
    function () { // T02 基本求距離（m/s）
      var v = H.ri(4, 9), t = H.pick([15, 20, 25, 30, 40]), d = v * t;
      return H.mkQ(1, H.pick(H.NAMES) + ' À une vitesse de ' + v + ' m/s sur une piste d\'athlétisme, pendant ' + t + ' s, quelle distance en mètres a été parcourue ?',
        d + ' m', [(d + v) + ' m', H.fmt(H.rd(t / v, 1)) + ' m', (v + t) + ' m'],
        'Distance = vitesse × temps = ' + v + ' × ' + t + ' = ' + d + ' m.', { mode: 'fill' });
    },
    function () { // T03 基本求時間（小時）
      var v = H.pick([50, 60, 75, 80]), t = H.pick([1.5, 2, 2.5, 3, 4]), d = H.rd(v * t, 1);
      return H.mkQ(1, 'Un ferry navigue à ' + v + ' km/h pour parcourir ' + H.fmt(d) + ' km, combien d\'heures faut-il ?',
        H.fmt(t) + ' h', [H.fmt(t + 1) + ' h', H.fmt(d * v) + ' h', H.fmt(H.rd(t / 2, 2)) + ' h'],
        'Temps = Distance ÷ Vitesse = ' + H.fmt(d) + ' ÷ ' + v + ' = ' + H.fmt(t) + ' h.', { mode: 'fill' });
    },
    function () { // T04 行程圖讀圖：靜止休息時間（附動態行程圖）
      var t1 = 1, t2 = H.pick([1.5, 2]), t3 = t2 + 1, d1 = H.pick([12, 16, 20]);
      var restMin = Math.round((t2 - t1) * 60);
      return H.mkQ(1, 'Voici le graphique du trajet à vélo de ' + H.pick(H.NAMES) + '. Pendant combien de minutes s\'est-il « reposé (à l\'arrêt) » en chemin ?',
        restMin + ' min', [Math.round(t1 * 60) + ' min', Math.round(t3 * 60) + ' min', '0 minute'],
        'Sur le graphique, le segment horizontal indique une distance constante (repos à l\'arrêt) : de ' + t1 + ' h à ' + t2 + ' h, soit ' + H.fmt(t2 - t1) + ' h = ' + restMin + ' min.',
        { mode: 'fill', svg: H.SVG.travelGraph([[0, 0], [t1, d1], [t2, d1], [t3, d1 * 2]], t3, d1 * 2, 'heures', 'km') });
    },
    function () { // T05 行程圖讀圖：求某段平均速率（附圖）
      var t1 = 2, d1 = H.pick([16, 20, 24, 30]), v = d1 / t1;
      return H.mkQ(1, 'D\'après le graphique ci-dessous, quelle est la vitesse moyenne durant les ' + t1 + ' premières heures (en km/h) ?',
        v + ' km/h', [d1 + ' km/h', (v / 2) + ' km/h', (v * 2) + ' km/h'],
        'Pendant les ' + t1 + ' premières heures, la distance parcourue est de ' + d1 + ' km, vitesse = ' + d1 + ' ÷ ' + t1 + ' = ' + v + ' km/h。',
        { mode: 'fill', svg: H.SVG.travelGraph([[0, 0], [t1, d1], [3, d1], [4, d1 + 10]], 4, d1 + 10, 'heures', 'km') });
    },
    function () { // T06 速率單位換算：m/s → km/h（× 3.6）
      var ms = H.pick([5, 10, 15, 20, 25]);
      var kmh = ms * 3.6;
      return H.mkQ(1, 'Convertis la vitesse de ' + ms + ' m/s en km/h :', kmh + ' km/h',
        [(ms * 60) + ' km/h', (ms * 10) + ' km/h', H.fmt(H.rd(ms / 3.6, 1)) + ' km/h'],
        '1 heure = 3600 secondes, 1 kilomètre = 1000 mètres : ' + ms + ' × 3600 ÷ 1000 = ' + ms + ' × 3.6 = ' + kmh + ' km/h。', { mode: 'fill' });
    },
    function () { // T07 速率單位換算：km/h → m/s（÷ 3.6）
      var kmh = H.pick([18, 36, 54, 72, 90, 108]);
      var ms = kmh / 3.6;
      return H.mkQ(1, 'Un train du métro roule à une vitesse de ' + kmh + ' km/h. Combien de mètres parcourt-il par seconde (m/s) ?',
        ms + ' m/s', [(kmh / 60) + ' m/s', (kmh * 3.6) + ' m/s', (ms * 10) + ' m/s'],
        kmh + ' × 1000 ÷ 3600 = ' + kmh + ' ÷ 3.6 = ' + ms + ' m/s。', { mode: 'fill' });
    },
    function () { // T08 時間為分鐘（30 分鐘 / 45 分鐘）求距離
      var v = H.pick([40, 60, 80]);
      var mins = H.pick([15, 30, 45]);
      var d = (v * mins) / 60;
      return H.mkQ(1, 'Une voiture roule à ' + v + ' km/h pendant ' + mins + ' minutes. Quelle distance totale parcourt-elle en km ?',
        d + ' km', [(v * mins) + ' km', (d * 2) + ' km', (v / mins) + ' km'],
        'Compléter d\'abord ' + mins + ' minutes en heures : ' + mins + '/60 = ' + H.frac(mins, 60) + ' h ; Distance = ' + v + ' × ' + H.frac(mins, 60) + ' = ' + d + ' km.', { mode: 'fill' });
    },
    function () { // T09 兩者相向而行（相遇問題）
      var v1 = H.pick([40, 45, 50]), v2 = H.pick([50, 55, 60]), t = H.ri(2, 4), d = (v1 + v2) * t;
      return H.mkQ(1, 'Deux voitures, A et B, partent en même temps de deux villes distantes de ' + d + ' km et roulent l\'une vers l\'autre. La voiture A roule à ' + v1 + ' km/h et la voiture B roule à ' + v2 + ' km/h. Au bout de combien d\'heures se rencontrent-elles ?',
        t + ' h', [(t + 1) + ' h', H.fmt(H.rd(d / v1, 1)) + ' h', H.fmt(H.rd(d / Math.abs(v2 - v1 + 1), 1)) + ' h'],
        'Temps de rencontre = Distance totale ÷ Somme des vitesses = ' + d + ' ÷ (' + v1 + ' + ' + v2 + ') = ' + t + ' h.', { mode: 'word' });
    },
    function () { // T10 同向而行求相距距離
      var v1 = H.pick([65, 70, 80]), v2 = H.pick([45, 50, 55]), t = H.ri(2, 4), gap = (v1 - v2) * t;
      return H.mkQ(1, 'Un camion et une voiture partent en même temps de la même gare dans la même direction. La voiture roule à ' + v1 + ' km/h et le camion roule à ' + v2 + ' km/h，' + t + ' heures plus tard, quelle distance (en km) sépare les deux véhicules ?',
        gap + ' km', [((v1 + v2) * t) + ' km', (v1 - v2) + ' km', (gap + 10) + ' km'],
        'Distance (même direction) = (Différence des vitesses) × Temps = (' + v1 + ' − ' + v2 + ') × ' + t + ' = ' + gap + ' km.', { mode: 'word' });
    },
    function () { // T11 比較誰跑得最快（相同距離時間越短越快）
      return H.mkQ(1, 'Quatre élèves participent à la finale du 100 m. Voici leurs résultats. Quel élève est « le plus rapide » ?',
        'Gabriel : 14.8 s',
        ['Léo : 15.4 s', 'Lucas : 16.1 s', 'Hugo : 15.05 s'],
        'À distance égale, plus le temps est court, plus la vitesse est grande ! 14.8 s est le temps le plus court, donc Gabriel est le plus rapide.', { mode: 'mc' });
    },
    function () { // T12 出發與到達時間差求速率
      var v = H.pick([48, 56, 60, 72]), d = v * 1.5;
      return H.mkQ(1, 'Un autocar quitte l\'école à 9 h 15 et arrive à destination à 10 h 45. Il parcourt au total ' + d + ' km. Quelle est sa vitesse moyenne en km/h ?',
        v + ' km/h', [(d / 2) + ' km/h', H.fmt(H.rd(d / 1.3, 1)) + ' km/h', (v + 12) + ' km/h'],
        'Durée du trajet = 10 h 45 − 9 h 15 = 1 h 30 min = 1.5 h (attention à ne pas écrire 1.3 h !) ; Vitesse = ' + d + ' ÷ 1.5 = ' + v + ' km/h。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 往返平均速率（絕不可把兩速率加起來除以 2！！王牌陷阱！）
      var pack = H.pick([
        { d: 120, v1: 60, v2: 40, ans: 48, wrong: 50 },
        { d: 60, v1: 30, v2: 20, ans: 24, wrong: 25 },
        { d: 180, v1: 90, v2: 60, ans: 72, wrong: 75 }
      ]);
      return H.mkQ(2, 'Une voiture va de la ville A à la ville B, distante de ' + pack.d + ' km, à une vitesse de ' + pack.v1 + ' km/h à l\'aller, puis revient par le même chemin à ' + pack.v2 + ' km/h jusqu\'à la ville A. Quelle est la vitesse moyenne sur l\'aller-retour en km/h ?',
        pack.ans + ' km/h', [pack.wrong + ' km/h', (pack.ans / 2) + ' km/h', (pack.v1 - pack.v2) + ' km/h'],
        'Piège classique ! Vitesse moyenne = Distance totale ÷ Temps total ; il ne faut surtout pas calculer (' + pack.v1 + '+' + pack.v2 + ')÷2 = ' + pack.wrong + '! Distance totale = ' + (pack.d * 2) + ' km, Temps total = ' + (pack.d / pack.v1) + ' + ' + (pack.d / pack.v2) + ' = ' + (pack.d / pack.v1 + pack.d / pack.v2) + ' h, Vitesse moyenne = ' + pack.ans + ' km/h!',
        { mode: 'mc', trap: 'Vitesse moyenne aller-retour = Distance totale ÷ Temps total' });
    },
    function () { // T14 隱藏數量：「來回」忘記乘 2！
      var d = H.pick([600, 750, 900]), tMin = H.pick([10, 12, 15]);
      var ans = (d * 2) / tMin;
      return H.mkQ(2, H.pick(H.NAMES) + ' En allant à pied de la maison sur ' + d + ' m jusqu\'à ' + H.pick(H.PLACES) + ' pour prendre un livre, puis en rentrant aussitôt par le même chemin, l\'« aller-retour » prend ' + tMin + ' minutes. Quelle est la distance moyenne parcourue par minute (en m) ?',
        ans + ' m/min', [(ans / 2) + ' m/min', (d * 2) + ' m/min', (ans + 20) + ' m/min'],
        'Information cachée « aller-retour » = 2 trajets ! Distance totale = ' + d + ' × 2 = ' + (d * 2) + ' m ; Vitesse = ' + (d * 2) + ' ÷ ' + tMin + ' = ' + ans + ' m/min.',
        { mode: 'fill', trap: 'Information cachée : distance aller-retour × 2' });
    },
    function () { // T15 行程圖問「全程平均速率（含中途休息時間）」！（休息時間必須計入總時間！）
      var d = 24, tTotal = 3; // 0->1h: 12km, 1->2h: 12km(rest), 2->3h: 24km -> avg = 24/3 = 8 km/h (NOT 24/2=12!)
      return H.mkQ(2, 'D\'après le graphique ci-dessous (avec 1 heure de pause en chemin), quelle est la vitesse moyenne sur « tout le trajet (du départ à l\'arrivée) » en km/h ?',
        '8 km/h', ['12 km/h', '6 km/h', '24 km/h'],
        'Le temps total au dénominateur doit inclure le temps de pause ! Distance totale 24 km ÷ Temps total 3 h = 8 km/h (si on enlève la pause, on obtient à tort 12 km/h).',
        { mode: 'mc', svg: H.SVG.travelGraph([[0, 0], [1, 12], [2, 12], [3, 24]], 3, 24, 'heures', 'km'), trap: 'La vitesse moyenne totale inclut le temps de pause' });
    },
    function () { // T16 時間寫作「1 小時 15 分鐘 ≠ 1.15 小時」陷阱！
      var v = H.pick([40, 60, 80]);
      var d = v * 1.25;
      return H.mkQ(2, 'Une voiture roule à ' + v + ' km/h pendant 1 heure et 15 minutes. Quelle distance totale parcourt-elle en km ?',
        H.fmt(d) + ' km', [H.fmt(H.rd(v * 1.15, 1)) + ' km', (v + 15) + ' km', H.fmt(v * 1.5) + ' km'],
        'Piège de la base 60 ! 1 h 15 min = 1 + 15/60 = 1.25 h (surtout pas 1.15 h !) ; Distance = ' + v + ' × 1.25 = ' + H.fmt(d) + ' km.',
        { mode: 'fill', trap: '1 h 15 min = 1.25 h (et non 1.15)' });
    },
    function () { // T17 比較不同單位的速率（km/h vs m/s）
      return H.mkQ(2, 'Un guépard court à 25 m/s et un hors-bord navigue à 72 km/h. Lequel est le plus rapide et de combien de km/h ?',
        'Le guépard est plus rapide de 18 km/h',
        ['Le hors-bord est plus rapide de 47 km/h', 'Les deux vont à la même vitesse', 'Le guépard est plus rapide de 10 km/h'],
        'Convertissons d\'abord en km/h : guépard = 25 × 3.6 = 90 km/h, hors-bord = 72 km/h, donc le guépard est plus rapide de 90 − 72 = 18 km/h.',
        { mode: 'mc', trap: 'Comparaison d\'unités mixtes km/h et m/s' });
    },
    function () { // T18 追及問題（慢車先走一段，快車追上）
      var vSlow = 40, vFast = 60, leadH = H.pick([1, 1.5, 2]);
      var gap = vSlow * leadH;
      var catchT = gap / (vFast - vSlow);
      return H.mkQ(2, 'Un camion part en premier à 40 km/h. ' + H.fmt(leadH) + ' h plus tard, une voiture part du même endroit sur la même route à 60 km/h pour le rattraper. Combien d\'heures faut-il à la voiture pour rattraper le camion ?',
        H.fmt(catchT) + ' h', [H.fmt(H.rd(gap / vFast, 1)) + ' h', H.fmt(catchT + leadH) + ' h', H.fmt(H.rd(gap / (vFast + vSlow), 1)) + ' h'],
        'Le camion a parcouru d\'avance 40 × ' + H.fmt(leadH) + ' = ' + gap + ' km ; l\'écart diminue de (60 − 40) = 20 km par heure ; Temps de rattrapage = ' + gap + ' ÷ 20 = ' + H.fmt(catchT) + ' h.',
        { mode: 'word', trap: 'Problème de rattrapage = Distance d\'avance ÷ Différence des vitesses' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 火車過橋（總距離 ＝ 橋長 ＋ 車長！）
      var bridge = H.pick([320, 420, 560]), train = H.pick([120, 140, 180]), v = 20;
      var t = (bridge + train) / v;
      return H.mkQ(3, 'Un train long de ' + train + ' m roule à une vitesse de ' + v + ' m/s et traverse entièrement un pont long de ' + bridge + ' m (de l\'entrée de la locomotive à la sortie du dernier wagon). Combien de secondes faut-il au total ?',
        t + ' s', [(bridge / v) + ' s', ((bridge - train) / v) + ' s', (t + 5) + ' s'],
        'Problème classique du train sur un pont : pour traverser entièrement, il parcourt « longueur du pont + longueur du train » = ' + bridge + ' + ' + train + ' = ' + (bridge + train) + ' m ; Temps = ÷ ' + v + ' = ' + t + ' s.',
        { mode: 'word', trap: 'Distance de traversée du pont = Longueur du pont + Longueur du train' });
    },
    function () { // T20 兩車相向而行，中途已知速率與時間求另一車速率（列方程／逆推）
      var d = 300, t = 2.5, v1 = H.pick([52, 56, 64]);
      var v2 = d / t - v1; // 120 - v1
      return H.mkQ(3, 'Les villes A et B sont distantes de 300 km. Deux voitures partent en même temps des deux villes l\'une vers l\'autre et se rencontrent après 2.5 heures. Sachant que la vitesse moyenne de la voiture A est de ' + v1 + ' km/h, quelle est la vitesse moyenne de la voiture B en km/h ?',
        v2 + ' km/h', [(120 + v1) + ' km/h', (v2 - 10) + ' km/h', (d / t) + ' km/h'],
        'Somme des vitesses = 300 ÷ 2.5 = 120 km/h ; Vitesse de la voiture B = 120 − ' + v1 + ' = ' + v2 + ' km/h。',
        { mode: 'word', trap: 'Problème de rencontre : retrouver une vitesse' });
    }
  ];

  // =========================================================================
  // 11. MATH-P6-11-PROTRACTOR：角（二）量角器、平角、周角與反角（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-11-PROTRACTOR'] = [
    function () { // T01 辨認反角（180° < θ < 360°）
      var ref = H.pick([195, 215, 240, 265, 310]);
      return H.mkQ(1, 'Lequel des angles suivants est un « angle rentrant » ?',
        ref + '°', ['90°', '135°', '180°'],
        'Un angle rentrant est un angle supérieur à 180° et inférieur à 360° ; 180° est un angle plat, 135° est un angle obtus et 90° est un angle droit.', { mode: 'mc' });
    },
    function () { // T02 已知銳角求對應反角（360° − θ，附圖）
      var deg = H.pick([45, 55, 65, 75, 110, 125]);
      var ans = 360 - deg;
      return H.mkQ(1, 'Comme indiqué sur la figure, le plus petit angle entre les deux demi-droites mesure ' + deg + ' °. Calcule la mesure de l\'angle rentrant extérieur a :',
        ans + '°', [(180 - deg) + '°', (270 - deg) + '°', (ans - 10) + '°'],
        'Angle plein = 360°, angle rentrant a = 360° − ' + deg + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('reflex', deg) });
    },
    function () { // T03 平角求未知角（180° − θ，附圖）
      var deg = H.pick([38, 46, 54, 62, 118, 126]);
      var ans = 180 - deg;
      return H.mkQ(1, 'Comme indiqué sur la figure, deux angles adjacents sur une ligne droite mesurent ' + deg + ' ° et a. Calcule la mesure de l\'angle a :',
        ans + '°', [(90 - Math.min(deg, 80)) + '°', (360 - deg) + '°', (ans + 10) + '°'],
        'La somme des angles adjacents sur une ligne droite vaut un angle plat de 180° : a = 180° − ' + deg + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('straight', deg) });
    },
    function () { // T04 周角（同頂點三角之和 360°，附圖）
      var d1 = H.pick([105, 115, 125, 135]), d2 = H.pick([85, 95, 110]);
      var ans = 360 - d1 - d2;
      return H.mkQ(1, 'Comme indiqué sur la figure, trois demi-droites se coupent en un point. Deux des angles mesurent ' + d1 + ' ° et ' + d2 + ' °. Calcule la mesure de l\'angle a :',
        ans + '°', [(180 - Math.abs(d1 - d2)) + '°', (ans + 20) + '°', (d1 + d2) + '°'],
        'La somme des angles autour d\'un même sommet vaut 360° (angle plein) : a = 360° − ' + d1 + '° − ' + d2 + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('point', d1, d2) });
    },
    function () { // T05 直角內分兩角（餘角 90° − θ）
      var d = H.pick([24, 32, 37, 48, 56, 63]);
      return H.mkQ(1, 'Un angle droit est partagé en deux angles par une demi-droite. L\'un d\'eux mesure ' + d + ' °. Combien de degrés mesure l\'autre angle ?',
        (90 - d) + '°', [(180 - d) + '°', (90 + d) + '°', (100 - d) + '°'],
        'Angle droit = 90°, autre angle = 90° − ' + d + '° = ' + (90 - d) + '°。', { mode: 'fill' });
    },
    function () { // T06 鐘面整時夾角（每小時大格 = 30°）
      var hr = H.pick([2, 4, 5, 7, 8, 10]);
      var small = Math.min(hr * 30, 360 - hr * 30);
      return H.mkQ(1, 'L\'après-midi à ' + hr + ' h pile, combien de degrés mesure le « plus petit angle » formé par les aiguilles des heures et des minutes sur l\'horloge ?',
        small + '°', [(360 - small) + '°', (hr * 15) + '°', (small + 15) + '°'],
        'Chaque grande graduation du cadran = 360° ÷ 12 = 30°, ' + hr + ' h pile correspond à ' + Math.min(hr, 12 - hr) + ' graduations = ' + small + '°。', { mode: 'fill' });
    },
    function () { // T07 角的分類（銳角、直角、鈍角、平角、反角、周角排序）
      return H.mkQ(1, 'Range les angles suivants du plus petit au plus grand (tous doivent être corrects) : angle plat, angle rentrant, angle obtus, angle droit',
        'Angle droit < Angle obtus < Angle plat < Angle rentrant',
        ['Angle droit < Angle plat < Angle obtus < Angle rentrant', 'Angle obtus < Angle droit < Angle plat < Angle rentrant', 'Angle droit < Angle obtus < Angle rentrant < Angle plat'],
        'Angle droit = 90° < Angle obtus (90°–180°) < Angle plat = 180° < Angle rentrant (180°–360°).', { mode: 'mc' });
    },
    function () { // T08 三角形內角和求第三角
      var a = H.ri(35, 75), b = H.ri(35, 70), c = 180 - a - b;
      return H.mkQ(1, 'Deux angles d\'un triangle mesurent ' + a + ' ° et ' + b + ' °. Combien de degrés mesure le troisième angle ?',
        c + '°', [(360 - a - b) + '°', (a + b) + '°', (c + 10) + '°'],
        'Somme des angles d\'un triangle = 180° : 180° − ' + a + '° − ' + b + '° = ' + c + '°。', { mode: 'fill' });
    },
    function () { // T09 等腰三角形已知頂角求底角
      var top = H.pick([40, 50, 70, 80, 100, 110]);
      var base = (180 - top) / 2;
      return H.mkQ(1, 'L\'angle au sommet principal d\'un triangle isocèle mesure ' + top + ' °. Combien de degrés mesure chacun des angles à la base ?',
        base + '°', [(180 - top) + '°', top + '°', (base - 10) + '°'],
        'Les deux angles à la base sont égaux : (180° − ' + top + '°) ÷ 2 = ' + base + '°。', { mode: 'fill' });
    },
    function () { // T10 四邊形內角和（360°）求第四角
      var a = H.pick([75, 85, 95]), b = H.pick([80, 90, 100]), c = H.pick([70, 85, 105]);
      var d = 360 - a - b - c;
      return H.mkQ(1, 'Trois angles d\'un quadrilatère mesurent ' + a + '°, ' + b + ' ° et ' + c + ' °. Combien de degrés mesure le quatrième angle ?',
        d + '°', [(180 - Math.abs(a - b)) + '°', (d + 15) + '°', (d - 15) + '°'],
        'Somme des angles d\'un quadrilatère = 360° : 360° − ' + a + '° − ' + b + '° − ' + c + '° = ' + d + '°。', { mode: 'fill' });
    },
    function () { // T11 直角與周角換算
      var k = H.pick([2, 3, 4]);
      var nm = k === 2 ? 'Angle plat (180°)' : (k === 3 ? '270° (angle rentrant)' : 'Angle plein (360°)');
      return H.mkQ(1, k + ' angles droits réunis font combien de degrés ?', (k * 90) + '°',
        [(k * 45) + '°', (k * 60) + '°', (k * 180) + '°'],
        'Chaque angle droit mesure 90°, ' + k + ' × 90° = ' + (k * 90) + '°(' + nm + ')。', { mode: 'fill' });
    },
    function () { // T12 方向旋轉角度（順時針轉 135° / 225°）
      var pack = H.pick([
        { from: 'nord', deg: 135, dir: 'sens horaire', ans: 'sud-est', w: ['nord-est', 'sud-ouest', 'est'] },
        { from: 'est', deg: 225, dir: 'sens horaire', ans: 'nord-ouest', w: ['sud-ouest', 'nord-est', 'ouest'] },
        { from: 'sud', deg: 135, dir: 'sens antihoraire', ans: 'nord-est', w: ['nord-ouest', 'sud-est', 'est'] }
      ]);
      return H.mkQ(1, H.pick(H.NAMES) + ' Tu fais face à la direction ' + pack.from + '，' + pack.dir + ' tournes de ' + pack.deg + '°(' + (pack.deg / 45) + ' huitièmes de tour complet), vers quelle direction es-tu maintenant orienté ?',
        pack.ans, pack.w, 'Chaque rotation de 45° décale d\'1 huitième de tour (1 cran) ; tourner de ' + pack.deg + ' ° décale de ' + (pack.deg / 45) + ' crans vers ' + pack.ans + '。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 量角器內外圈讀數看錯陷阱（鈍角看成銳角！）
      var real = H.pick([125, 130, 140, 145, 155]);
      var wrong = 180 - real;
      return H.mkQ(2, H.pick(H.NAMES) + ' En mesurant avec un rapporteur un « angle obtus » visiblement plus grand qu\'un angle droit, on lit la mauvaise graduation et on écrit « ' + wrong + ' ° ». Quelle devrait être la mesure exacte de cet angle ?',
        real + '°', [(360 - wrong) + '°', (wrong + 90) + '°', (real - 10) + '°'],
        'Les deux graduations du rapporteur sont supplémentaires (leur somme vaut 180°) ! Comme la figure montre un angle obtus, la bonne lecture = 180° − ' + wrong + '° = ' + real + '°。',
        { mode: 'mc', trap: 'Erreur de lecture entre les deux graduations du rapporteur' });
    },
    function () { // T14 量角器「不從 0° 開始」量度（須相減！）
      var s = H.pick([20, 25, 30, 35]), e = H.pick([115, 125, 140, 150]), ans = e - s;
      return H.mkQ(2, 'On aligne un côté de l\'angle sur la graduation ' + s + ' ° de l\'échelle intérieure du rapporteur, et l\'autre côté pointe sur ' + e + ' ° de la même échelle. Combien de degrés mesure cet angle ?',
        ans + '°', [e + '°', (e + s) + '°', (180 - e) + '°'],
        'Quand un côté n\'est pas aligné sur 0°, on ne peut pas lire directement ' + e + ' ° ! Mesure de l\'angle = ' + e + '° − ' + s + '° = ' + ans + '°。',
        { mode: 'fill', trap: 'Soustraction nécessaire si l\'origine du rapporteur n\'est pas 0°' });
    },
    function () { // T15 問鐘面「反角」（大於 180° 那一邊！）
      var hr = H.pick([2, 3, 4, 5]);
      var small = hr * 30, reflex = 360 - small;
      return H.mkQ(2, 'Le matin à ' + hr + ' h pile, combien de degrés mesure l\'« angle rentrant » formé par les aiguilles des heures et des minutes ?',
        reflex + '°', [small + '°', (180 + small) + '°', (reflex - 30) + '°'],
        'Lis bien la consigne : « angle rentrant » (>180°) ! Plus petit angle = ' + hr + ' × 30° = ' + small + ' °, angle rentrant = 360° − ' + small + '° = ' + reflex + '°。',
        { mode: 'mc', trap: 'Trouver l\'angle rentrant sur le cadran, et non le plus petit angle' });
    },
    function () { // T16 用 180° 量角器量度反角的正確方法
      var small = H.pick([55, 70, 85, 115]);
      return H.mkQ(2, 'Lorsqu\'on mesure un angle rentrant avec un rapporteur ordinaire en demi-cercle, on mesure d\'abord le plus petit angle intérieur qui vaut ' + small + ' °. Combien de degrés mesure alors cet angle rentrant ?',
        (360 - small) + '°', [(180 + small) + '°', (180 - small) + '°', (270 - small) + '°'],
        'Bonne méthode pour mesurer un angle rentrant : 360° − plus petit angle = 360° − ' + small + '° = ' + (360 - small) + ' ° (ne pas ajouter 180° par erreur !).',
        { mode: 'fill', trap: 'Angle rentrant = 360° − plus petit angle (et non 180° + plus petit angle)' });
    },
    function () { // T17 鐘面「半時」（例如 3 時 30 分 ≠ 90°！時針已走半格！）
      var pack = H.pick([
        { t: '3 h 30', ans: '75°', w: ['90°', '60°', '105°'], note: 'À 3 h 30, la grande aiguille pointe vers 6 (180°) et la petite aiguille est exactement entre 3 et 4 (105°), donc l\'angle = 180° − 105° = 75° (surtout pas 90° !)' },
        { t: '2 h 30', ans: '105°', w: ['120°', '90°', '115°'], note: 'À 2 h 30, la grande aiguille pointe vers 6 (180°) et la petite aiguille est exactement entre 2 et 3 (75°), donc l\'angle = 180° − 75° = 105°' },
        { t: '1 h 30', ans: '135°', w: ['150°', '120°', '145°'], note: 'À 1 h 30, la grande aiguille pointe vers 6 (180°) et la petite aiguille est exactement entre 1 et 2 (45°), donc l\'angle = 180° − 45° = 135°' }
      ]);
      return H.mkQ(2, 'Lorsque l\'horloge indique « ' + pack.t + ' », combien de degrés mesure le plus petit angle entre la petite et la grande aiguille ?',
        pack.ans, pack.w, pack.note + '。',
        { mode: 'mc', trap: 'À la demi-heure, la petite aiguille a déjà avancé de 15°' });
    },
    function () { // T18 直線上含代數倍數角（a + 2a + 30° = 180°）
      var a = H.pick([25, 30, 35, 40]);
      var extra = 180 - 3 * a;
      return H.mkQ(2, 'Sur une droite, trois angles adjacents mesurent respectivement a, 2a et ' + extra + ' °. Trouve la mesure de l\'angle « 2a » :',
        (2 * a) + '°', [a + '°', (a + extra) + '°', (180 - a) + '°'],
        '3a + ' + extra + ' ° = 180° donne a = ' + a + ' ° ; attention, la question demande 2a = ' + (2 * a) + '°!',
        { mode: 'fill', trap: 'Équation avec angle plat + on demande 2a et non a' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 兩條直線相交（對頂角相等 ＋ 鄰角互補）
      var a = H.pick([48, 56, 64, 72]);
      return H.mkQ(3, 'Deux droites se coupent en un point et forment quatre angles. Sachant que l\'un des angles aigus mesure ' + a + ' °, combien mesurent respectivement son angle obtus adjacent et son angle opposé par le sommet ?',
        'Angle obtus adjacent : ' + (180 - a) + ' °, angle opposé par le sommet : ' + a + '°',
        ['Angle obtus adjacent : ' + a + ' °, angle opposé par le sommet : ' + (180 - a) + '°', 'Angle obtus adjacent : ' + (90 + a) + ' °, angle opposé par le sommet : ' + a + '°', 'Les deux mesurent ' + (180 - a) + '°'],
        'Deux droites sécantes : les angles opposés par le sommet sont égaux (' + a + ' °), et deux angles adjacents sur une même droite sont supplémentaires (180° − ' + a + '° = ' + (180 - a) + '°)。',
        { mode: 'mc', trap: 'Angles opposés par le sommet et angles supplémentaires adjacents' });
    },
    function () { // T20 紙張摺角問題（摺疊造成兩個相等角！）
      var fold = H.pick([35, 40, 50, 55]);
      var ans = 180 - 2 * fold;
      return H.mkQ(3, 'On plie une bande de papier rectangulaire vers le haut le long d\'un pli. Le pli forme avec le bord inférieur un angle de ' + fold + ' °. Comme les deux angles superposés au pli sont égaux, combien mesure la partie restante de l\'angle plat non recouverte ?',
        ans + '°', [(180 - fold) + '°', (90 - fold) + '°', (2 * fold) + '°'],
        'Le pliage forme sur le bord inférieur deux angles égaux de ' + fold + ' °, donc l\'angle restant = 180° − 2 × ' + fold + '° = ' + ans + '°。',
        { mode: 'word', trap: 'Angles égaux cachés par pliage (soustraire 2 fois l\'angle)' });
    }
  ];

  // =========================================================================
  // 12. MATH-P6-12-TESSELLATION：圖形密鋪（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-12-TESSELLATION'] = [
    function () { // T01 密鋪兩大條件（無空隙、不重疊）
      return H.mkQ(1, 'Quelle affirmation définit le mieux le « pavage » (tessellation) ?',
        'Lorsque des figures recouvrent un plan sans aucun espace vide ni chevauchement',
        ['Il peut y avoir quelques petits espaces vides entre les figures, tant qu\'elles sont bien alignées', 'Toutes les figures doivent être des carrés', 'Les figures peuvent se chevaucher'],
        'Les deux conditions de base du pavage : sans espace vide et sans chevauchement.', { mode: 'mc' });
    },
    function () { // T02 哪種正多邊形「不能」單獨密鋪？
      var bad = H.pick(['pentagone régulier', 'Heptagone régulier', 'octogone régulier', 'Décagone régulier']);
      return H.mkQ(1, 'Lequel de ces polygones réguliers NE PEUT PAS paver le plan à lui seul ?',
        bad, ['Un triangle équilatéral', 'Carré', 'hexagone régulier'],
        'Seuls les polygones réguliers dont l\'angle intérieur divise 360° (triangle équilatéral 60°, carré 90°, hexagone régulier 120°) peuvent paver le plan seuls !', { mode: 'mc' });
    },
    function () { // T03 密鋪頂點內角和條件（360°）
      return H.mkQ(1, 'Lorsqu\'on pave avec des polygones identiques, la somme de tous les angles intérieurs qui se rejoignent à chaque sommet commun doit être égale à combien de degrés ?',
        '360°', ['180°', '270°', '90°'],
        'Pour faire un tour complet autour d\'un sommet commun sans trou ni chevauchement, la somme des angles doit être exactement égale à un angle plein de 360°.', { mode: 'mc' });
    },
    function () { // T04 等邊三角形密鋪一個頂點需多少個？
      return H.mkQ(1, 'Chaque angle intérieur d\'un triangle équilatéral mesure 60°. Lorsqu\'on pave un plan avec lui, combien de triangles équilatéraux se rejoignent à chaque sommet commun ?',
        '6', ['3', '4', '5'],
        '360° ÷ 60° = 6.', { mode: 'fill' });
    },
    function () { // T05 正六邊形密鋪（蜂巢結構）一個頂點需多少個？
      return H.mkQ(1, 'Une ruche d\'abeilles est formée d\'un pavage d\'hexagones réguliers. Chaque angle intérieur d\'un hexagone régulier mesure 120°. Combien d\'hexagones réguliers s\'assemblent à chaque sommet ?',
        '3', ['4', '6', '5'],
        '360° ÷ 120° = 3 (3 × 120° = 360°).', { mode: 'fill' });
    },
    function () { // T06 任意三角形能否密鋪？
      return H.mkQ(1, 'Laquelle de ces affirmations sur le pavage avec des triangles est vraie ?',
        'N\'importe quel triangle (y compris un triangle scalène) peut paver le plan à lui seul',
        ['Seul le triangle équilatéral peut paver le plan à lui seul', 'Seuls le triangle rectangle et le triangle équilatéral peuvent paver le plan', 'Un triangle obtusangle ne peut pas paver le plan à lui seul'],
        'Deux triangles quelconques identiques mis tête-bêche forment un parallélogramme, et tout parallélogramme peut paver ; donc « tout triangle » peut paver (somme des angles : 180° × 2 = 360°) !', { mode: 'mc' });
    },
    function () { // T07 任意四邊形能否密鋪？
      return H.mkQ(1, 'Parmi les quatre figures suivantes, laquelle NE PEUT PAS paver le plan à elle seule ?',
        'Cercle', ['Quadrilatère convexe quelconque', 'Un trapèze', 'Un parallélogramme'],
        'Tout quadrilatère (somme des angles 360°) peut assembler ses quatre angles en un point pour paver ; un cercle a un bord courbe, donc des cercles tangents laissent toujours des espaces vides et ne peuvent pas paver.', { mode: 'mc' });
    },
    function () { // T08 正五邊形為何不能單獨密鋪（108° 計算）
      return H.mkQ(1, 'Chaque angle intérieur d\'un pentagone régulier mesure 108°. Si l\'on assemble 3 pentagones réguliers au même sommet, quel angle d\'espace vide reste-t-il ?',
        '36°', ['54°', '72°', '108°'],
        '3 × 108° = 324°, ce qui laisse par rapport à 360° un écart de 360° − 324° = 36° (un 4e dépasserait 360° et chevaucherait) ; il ne peut donc pas paver seul !', { mode: 'fill' });
    },
    function () { // T09 組合密鋪：正方形 ＋ 等邊三角形（頂點算 360°）
      return H.mkQ(1, 'On assemble 2 carrés (90° chacun) et plusieurs triangles équilatéraux (60° chacun) au même sommet pour réaliser un pavage combiné. Combien de triangles équilatéraux faut-il à ce sommet ?',
        '3', ['2 pièces', '4', '1 pièce'],
        '2 × 90° = 180°, il reste 360° − 180° = 180°, et 180° ÷ 60° = 3 triangles équilatéraux.', { mode: 'fill' });
    },
    function () { // T10 組合密鋪：正八邊形（135°）＋ 正方形（90°）
      return H.mkQ(1, 'Chaque angle intérieur d\'un octogone régulier mesure 135°. Dans le pavage combiné du sol d\'un centre commercial, chaque sommet réunit 2 octogones réguliers et 1 polygone régulier. Quelle est la forme de ce polygone régulier ?',
        'Carré (angle intérieur de 90°)', ['Triangle équilatéral (angle intérieur de 60°)', 'Pentagone régulier (angle intérieur de 108°)', 'Hexagone régulier (angle intérieur de 120°)'],
        '360° − 2 × 135° = 360° − 270° = 90°, et 90° correspond au carré !', { mode: 'mc' });
    },
    function () { // T11 組合密鋪：正六邊形（120°）＋ 等邊三角形（60°）
      return H.mkQ(1, 'À un sommet d\'un pavage combiné, on a déjà placé 2 hexagones réguliers (120° chacun). Combien de triangles équilatéraux (60° chacun) faut-il ajouter pour compléter 360° ?',
        '2 pièces', ['1 pièce', '3', '4'],
        '360° − 2 × 120° = 120°, et 120° ÷ 60° = 2 triangles équilatéraux.', { mode: 'fill' });
    },
    function () { // T12 正方形改造平移密鋪（艾雪藝術原理）
      return H.mkQ(1, 'On découpe une forme courbe sur le côté gauche d\'un carré et on la déplace par translation pour la coller sur son côté droit afin de former une nouvelle figure. Cette nouvelle figure peut-elle paver le plan à elle seule ?',
        'Oui, car les bords gauche et droit s\'emboîtent parfaitement sans espace vide',
        ['Non, car ce n\'est plus un polygone régulier', 'Non, car les courbes ne peuvent jamais paver le plan', 'Elle ne peut paver qu\'en combinaison avec des triangles'],
        'La figure obtenue par découpage et translation conserve exactement son aire et son motif d\'emboîtement ; ses bords gauche et droit se complètent parfaitement et elle peut paver seule (principe des pavages d\'Escher).', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 香港集合包容定義陷阱（菱形、梯形、平行四邊形皆可密鋪！）
      return H.mkQ(2, 'L\'enseignant distribue quatre séries de carreaux aux élèves : A (losange), B (trapèze rectangle), C (triangle scalène), D (pentagone régulier). Parmi celles-ci, COMBIEN peuvent paver le plan à elles seules ?',
        '3 séries (A, B, C)', ['1 série (A uniquement)', '2 séries (A, B)', '4 séries (toutes)'],
        'Tout triangle et tout quadrilatère (y compris le losange et le trapèze) peuvent paver seuls ! Seul le pentagone régulier (108° ne divise pas 360°) ne le peut pas, donc 3 séries.',
        { mode: 'mc', trap: 'Tout triangle et tout quadrilatère peuvent paver' });
    },
    function () { // T14 正十二邊形（150°）配等邊三角形（60°）組合密鋪
      return H.mkQ(2, 'Chaque angle intérieur d\'un dodécagone régulier mesure 150°. Si l\'on assemble 2 dodécagones réguliers au même sommet et qu\'on complète exactement le pavage avec 1 polygone régulier, quel est ce polygone ?',
        'Triangle équilatéral (60°)', ['Carré (90°)', 'Hexagone régulier (120°)', 'Impossible de paver'],
        '360° − 2 × 150° = 60°, ce qui correspond exactement à 1 triangle équilatéral !',
        { mode: 'mc', trap: 'Pavage combiné : 150° × 2 + 60° = 360°' });
    },
    function () { // T15 迷思拆解：「只有正多邊形才能密鋪」是錯的！
      return H.mkQ(2, 'Laquelle de ces affirmations sur le pavage est FAUSSE ?',
        'Seuls les polygones réguliers ayant tous les côtés égaux peuvent paver le plan seuls',
        ['Les hexagones réguliers et les triangles équilatéraux peuvent former un pavage combiné', 'Les triangles rectangles obtenus en coupant un rectangle selon sa diagonale peuvent paver', 'Les cercles ne peuvent pas paver le plan sans laisser d\'espaces vides'],
        'Lis bien la consigne pour trouver l\'affirmation FAUSSE ! Les rectangles, parallélogrammes, trapèzes quelconques et triangles quelconques ne sont pas des polygones réguliers, mais ils peuvent tous paver seuls !',
        { mode: 'mc', trap: 'Question négative : trouver « quelle affirmation est fausse »' });
    },
    function () { // T16 用地磚鋪滿長方形地面計總塊數（密鋪面積計算）
      var L = H.pick([240, 300, 360]), W = H.pick([180, 240]), s = 30;
      var cnt = (L / s) * (W / s);
      return H.mkQ(2, 'Un couloir mesure ' + (L / 100) + ' m de long et ' + (W / 100) + ' m de long. Pour paver tout le sol avec des carreaux carrés de ' + s + ' cm de côté, combien de carreaux faut-il au total ?',
        cnt + ' biscuits', [((L * W) / s) + ' biscuits', (cnt / 10) + ' biscuits', (cnt * 10) + ' biscuits'],
        'Convertir d\'abord les m en cm : longueur ' + L + ' cm ÷ 30 = ' + (L / s) + ' carreaux, largeur ' + W + ' cm ÷ 30 = ' + (W / s) + ' carreaux, soit au total ' + cnt + ' carreaux (attention à ne pas mélanger m et cm !).',
        { mode: 'word', trap: 'Pavage avec des carreaux + conversion entre m et cm' });
    },
    function () { // T17 正六邊形(120°) + 正方形(90°) + 等邊三角形(60°) 三種混合密鋪
      return H.mkQ(2, 'Un carreau coloré forme un pavage sans espace vide où chaque sommet réunit 1 hexagone régulier (120°), 2 carrés (90° chacun) et 1 polygone régulier inconnu. Combien de degrés mesure chaque angle intérieur de ce polygone inconnu ?',
        '60° (triangle équilatéral)', ['90° (carré)', '120° (hexagone régulier)', '45°'],
        '360° − 120° − 90° × 2 = 60°, c\'est un triangle équilatéral !',
        { mode: 'fill', trap: 'Trouver l\'angle intérieur dans un pavage combiné à trois figures' });
    },
    function () { // T18 平行四邊形兩個內角為 70° 及 110°，拼點需幾隻角
      var a = H.pick([65, 70, 75, 80]), b = 180 - a;
      return H.mkQ(2, 'Les angles intérieurs d\'un parallélogramme mesurent ' + a + ' ° et ' + b + ' °. Lorsqu\'on pave avec lui, chaque sommet est formé exactement de 2 angles de ' + a + ' ° et de combien d\'angles de ' + b + ' ° ?',
        '2 pièces', ['1 pièce', '3', '4'],
        '2 × ' + a + '° + 2 × ' + b + ' ° = 2 × 180° = 360°, il faut donc 2 angles de ' + b + ' °.',
        { mode: 'fill', trap: 'Angles adjacents supplémentaires d\'un parallélogramme formant 360°' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 判斷多組正多邊形組合哪組「不能」圍成 360°
      return H.mkQ(3, 'Laquelle de ces combinaisons de polygones réguliers NE PEUT PAS former exactement 360° autour d\'un même sommet pour paver ?',
        '2 pentagones réguliers (108°) + 1 octogone régulier (135°)',
        ['1 hexagone régulier (120°) + 4 triangles équilatéraux (60°)', '2 octogones réguliers (135°) + 1 carré (90°)', '2 dodécagones réguliers (150°) + 1 triangle équilatéral (60°)'],
        'Vérifie chaque somme d\'angles : 2 × 108° + 135° = 351° ≠ 360° (il manque 9°, donc il y a un espace vide), tandis que les trois autres donnent exactement 360° !',
        { mode: 'mc', trap: 'Vérification de la somme des angles à 360° pour plusieurs polygones réguliers' });
    },
    function () { // T20 兩款全等直角三角形拼滿長方形地磚數量計算
      var L = 120, W = 90, a = 30, b = 15;
      var cnt = (L * W) / ((a * b) / 2);
      return H.mkQ(3, 'On recouvre sans espace vide un panneau d\'affichage de 120 cm de long sur 90 cm de large avec des feuilles triangulaires rectangles identiques dont les côtés de l\'angle droit mesurent 30 cm et 15 cm. Combien de feuilles triangulaires faut-il au total ?',
        cnt + ' autocollants', [(cnt / 2) + ' autocollants', (cnt * 2) + ' autocollants', '24 feuilles'],
        '2 triangles rectangles assemblés forment 1 rectangle de 30 cm × 15 cm (450 cm²) ; aire totale : 10800 ÷ 225 = ' + cnt + ' autocollants.',
        { mode: 'word', trap: 'Compter des triangles rectangles assemblés par paires en rectangles pour paver' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['fr'];
  B.P6 = B.P6 || {};

  // =========================================================================
  // 13. MATH-P6-13-CROSSSEC：立體截面與圓柱展開圖（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-13-CROSSSEC'] = [
    function () { // T01 平行底面橫切圓柱得圓形
      return H.mkQ(1, 'Si l\'on coupe un cylindre PARALLÈLEMENT à sa base, quelle est la forme de la section obtenue ?',
        'Un cercle de même taille que la base', ['Rectangle', 'Un ovale (ellipse)', 'Triangle'],
        'Lorsqu\'on coupe un prisme ou un cylindre parallèlement à sa base, la section a toujours exactement la même forme et la même taille que la base (un cercle).', { mode: 'mc' });
    },
    function () { // T02 垂直底面沿軸線縱切圓柱得長方形
      return H.mkQ(1, 'Si l\'on coupe un cylindre PERPENDICULAIREMENT à sa base, quelle est la forme de la section obtenue ?',
        'Un rectangle (ou un carré)', ['Cercle', 'Triangle', 'Un trapèze'],
        'En coupant perpendiculairement à la base d\'un cylindre, la section est un rectangle (ou un carré si la hauteur est égale à la largeur de la coupe).', { mode: 'mc' });
    },
    function () { // T03 平行底面橫切角柱（五角柱 / 六角柱）
      var p = H.pick([['prisme à base triangulaire', 'Triangle'], ['prisme à base pentagonale', 'Pentagone'], ['prisme à base hexagonale', 'Hexagone']]);
      return H.mkQ(1, 'En coupant un(e) ' + p[0] + ' parallèlement à sa base, quelle est la forme et la taille de la section obtenue ?',
        'De même taille que la base : ' + p[1], ['Plus petit que la base : ' + p[1], 'Rectangle', 'Cercle'],
        'Un prisme a la même section de haut en bas ; une coupe parallèle à la base donne toujours une section identique à la base : ' + p[1] + '。', { mode: 'mc' });
    },
    function () { // T04 平行底面橫切圓錐／角錐（越近頂點越小！）
      var p = H.pick([['cône', 'Cercle'], ['pyramide à base quadrangulaire', 'Quadrilatère'], ['pyramide à base triangulaire', 'Triangle']]);
      return H.mkQ(1, 'En coupant un(e) ' + p[0] + ' parallèlement à sa base, quelle est la forme de la section et comment sa taille se compare-t-elle à celle de la base ?',
        'De même forme que la base : ' + p[1] + ', mais d\'aire plus petite que la base',
        ['Exactement de même taille que la base : ' + p[1], 'Plus grand que la base : ' + p[1], 'Rectangle'],
        'Une pyramide ou un cône se rétrécit vers le haut : une coupe parallèle à la base garde la même forme, mais plus on s\'approche du sommet, plus la section est petite !', { mode: 'mc' });
    },
    function () { // T05 切球體（任何角度必得圓形！）
      return H.mkQ(1, 'Quel que soit l\'angle sous lequel on coupe droit une sphère pleine, quelle est toujours la forme de la section obtenue ?',
        'Cercle', ['Un ovale (ellipse)', 'Demi-cercle', 'Triangle'],
        'Toute section plane d\'une sphère est un cercle ; la section qui passe par le centre de la sphère a la plus grande aire.', { mode: 'mc' });
    },
    function () { // T06 圓柱展開圖的組成（2 圓 + 1 長方形，附圖）
      var d = H.pick([7, 10, 14]), h = H.pick([8, 10, 12]);
      return H.mkQ(1, 'La figure ci-contre montre le patron d\'un cylindre. La « longueur » du rectangle obtenu en dépliant la face latérale est égale à quoi sur la base du cylindre ?',
        'La circonférence de la base', ['Diamètre de la base', 'Rayon de la base', 'Hauteur du cylindre'],
        'Lorsqu\'on enroule le rectangle latéral, sa longueur fait exactement le tour du disque de base ; elle est donc égale au périmètre de la base (πd).',
        { mode: 'mc', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T07 計算圓柱展開圖側面長方形的長（附圖）
      var d = H.pick([7, 10, 14, 20]), h = H.pick([8, 12, 15]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var len = H.rd(d * pi, 2);
      return H.mkQ(1, 'Comme illustré, le diamètre de la base du cylindre est de ' + d + ' cm et la hauteur est de ' + h + ' cm. Si l\'on découpe la surface latérale le long de la hauteur et qu\'on la met à plat, quelle est la longueur de ce rectangle en cm ? (Prendre π = ' + piLbl + ')',
        H.fmt(len) + ' cm', [d + ' cm', (d * 2) + ' cm', H.fmt(H.rd(len * h, 1)) + ' cm'],
        'Longueur du rectangle latéral = périmètre de la base = ' + d + ' × ' + piLbl + ' = ' + H.fmt(len) + ' cm。',
        { mode: 'fill', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T08 計算圓柱側面積（招紙面積，附圖）
      var d = H.pick([7, 10, 14]), h = H.pick([6, 8, 10]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var sideA = H.rd(d * pi * h, 2);
      return H.mkQ(1, 'Une canette cylindrique a un diamètre de base de ' + d + ' cm et de hauteur ' + h + ' cm, et une étiquette recouvre exactement tout le tour de sa surface latérale (sans chevauchement). Quelle est l\'aire de l\'étiquette en cm² ? (Prendre π = ' + piLbl + ')',
        H.fmt(sideA) + ' cm²', [H.fmt(H.rd(d * pi, 2)) + ' cm²', (d * h) + ' cm²', H.fmt(H.rd(sideA * 2, 2)) + ' cm²'],
        'Aire latérale = périmètre de la base × hauteur = ' + d + ' × ' + piLbl + ' × ' + h + ' = ' + H.fmt(sideA) + ' cm²。',
        { mode: 'word', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T09 垂直底面經過圓錐頂點縱切得等腰三角形
      return H.mkQ(1, 'Si l\'on coupe un cône droit verticalement du sommet jusqu\'au centre de la base, quelle figure obtient-on pour la section ?',
        'Triangle isocèle', ['Cercle', 'Rectangle', 'Un trapèze'],
        'Une coupe verticale passant par le sommet d\'un cône donne deux côtés obliques de même longueur et une base égale au diamètre : on obtient donc toujours un triangle isocèle.', { mode: 'mc' });
    },
    function () { // T10 圓柱體的側面展開成正方形時（高 = 底面圓周）
      var d = H.pick([7, 10, 14]);
      var pi = d === 10 ? 3.14 : (22 / 7);
      var piLbl = d === 10 ? '3.14' : '22/7';
      var h = H.rd(d * pi, 2);
      return H.mkQ(1, 'Un cylindre a un diamètre de base de ' + d + ' cm. Une fois déroulée à plat, sa surface latérale forme exactement un « carré ». Quelle est la hauteur de ce cylindre en cm ? (Prendre π = ' + piLbl + ')',
        H.fmt(h) + ' cm', [d + ' cm', (d / 2) + ' cm', H.fmt(H.rd(h / 2, 2)) + ' cm'],
        'Si la surface latérale déroulée est un carré, alors « hauteur = périmètre de la base » = ' + d + ' × ' + piLbl + ' = ' + H.fmt(h) + ' cm。', { mode: 'fill' });
    },
    function () { // T11 圓錐展開圖組成（1 個扇形 ＋ 1 個圓形）
      return H.mkQ(1, 'Si l\'on découpe un cône et qu\'on le met à plat, de quelles deux figures planes son patron est-il composé ?',
        '1 secteur circulaire et 1 disque', ['1 triangle et 1 disque', '1 rectangle et 2 disques', '2 secteurs circulaires'],
        'La surface latérale courbe d\'un cône se déploie en un secteur circulaire, et sa base est un disque.', { mode: 'mc' });
    },
    function () { // T12 識別哪些立體橫切必得相同大小截面
      return H.mkQ(1, 'Lequel des solides suivants donne des sections de « taille exactement identique » à chaque fois qu\'on le coupe parallèlement à sa base à différentes hauteurs ?',
        'prisme à base hexagonale', ['pyramide à base quadrangulaire', 'cône', 'Sphère'],
        'Tous les prismes et cylindres sont uniformes de haut en bas : toute coupe parallèle à la base donne des sections identiques à n\'importe quelle hauteur ; pour les cônes, pyramides et sphères, la taille change.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 斜切圓柱體得「橢圓形」（不是圓形！）
      return H.mkQ(2, 'Si l\'on coupe un jambon cylindrique « en biais » d\'un seul coup (ni parallèle aux bases, ni en touchant les bases), quelle est la forme de la section obtenue ?',
        'Un ovale (ellipse)', ['Cercle', 'Rectangle', 'Un trapèze'],
        'Piège fréquent : couper un cylindre parallèlement à la base donne un disque, mais le couper en biais donne toujours une ellipse (un ovale) !',
        { mode: 'mc', trap: 'Couper un cylindre en biais donne une ellipse (et non un cercle)' });
    },
    function () { // T14 切正方體可切出三角形、正方形、長方形、梯形、五邊形、六邊形，但「切不出圓形／七邊形」！
      return H.mkQ(2, 'En coupant un cube d\'un seul coup droit, laquelle des formes de section suivantes est « impossible » à obtenir ?',
        'Un cercle (ou un heptagone)', ['Un triangle équilatéral', 'Rectangle', 'Hexagone'],
        'Un cube n\'a que 6 faces planes : un coup droit peut traverser au maximum 6 faces (au plus un hexagone) et tous les bords sont droits. On ne peut donc jamais obtenir un cercle ni un heptagone !',
        { mode: 'mc', trap: 'La section d\'un cube a au maximum 6 côtés, tous droits' });
    },
    function () { // T15 判斷哪張長方形紙＋圓片能摺成圓柱（檢查長 ≈ πd！）
      return H.mkQ(2, 'Pour assembler un cylindre avec une feuille de carton rectangulaire et deux disques (sans chevauchement ni espace), si le diamètre des disques est de 10 cm, quelles dimensions faut-il choisir pour le rectangle ? (Prendre π = 3.14)',
        'Longueur 31.4 cm × largeur 15 cm',
        ['Longueur 10 cm × largeur 15 cm', 'Longueur 20 cm × largeur 10 cm', 'Longueur 78.5 cm × largeur 10 cm'],
        'Un côté du rectangle doit être exactement égal au périmètre du cercle : 10 × 3.14 = 31.4 cm (78.5 est le piège de l\'aire, et 10 celui du diamètre !).',
        { mode: 'mc', trap: 'Vérification du patron du cylindre : longueur = πd' });
    },
    function () { // T16 把長方體切成兩段後「表面積增加 2 個截面」！
      var w = H.pick([6, 8, 10]), h = H.pick([4, 5, 6]), L = H.pick([15, 20]);
      var inc = 2 * w * h;
      return H.mkQ(2, 'On plie en deux un ruban de ' + L + ' cm de long et ' + w + ' cm et de hauteur ' + h + ' cm est scié transversalement, perpendiculairement à sa longueur, en 2 morceaux. De combien de cm² l\'aire totale « augmente-t-elle » ?',
        inc + ' cm²', [(w * h) + ' cm²', (L * w * 2) + ' cm²', '0 cm²'],
        'Chaque coupe crée « 2 nouvelles sections » ! Aire d\'une section = ' + w + ' × ' + h + ' = ' + (w * h) + ' cm², soit une augmentation de 2 × ' + (w * h) + ' = ' + inc + ' cm² (la longueur de ' + L + ' cm est une information superflue).',
        { mode: 'fill', trap: 'Une coupe ajoute l\'aire de 2 sections' });
    },
    function () { // T17 圓柱體「橫切」變 3 段（切 2 刀，增加 4 個底面！）
      var r = 7; // 底面積 = 154 cm²
      return H.mkQ(2, 'On scie transversalement une bûche cylindrique de rayon de base 7 cm en « 3 morceaux » plus courts. De combien de cm² l\'aire totale augmente-t-elle par rapport au départ ? (Prendre π = 22/7)',
        '616 cm²', ['308 cm²', '462 cm²', '154 cm²'],
        'Double piège ! Pour couper en 3 morceaux, il faut « 2 coups de scie ». Chaque coupe ajoute 2 faces circulaires, soit 4 bases en plus : 4 × (22/7 × 7 × 7) = 4 × 154 = 616 cm² !',
        { mode: 'word', trap: 'Couper en 3 morceaux = 2 coupes = 4 sections en plus' });
    },
    function () { // T18 斜切圓錐體（不過頂點且不平行底面）vs 切四角錐
      return H.mkQ(2, 'Un gâteau cylindrique a un rayon de base de 10 cm et une hauteur de 12 cm. Si on le coupe tout droit perpendiculairement à la base en passant par le centre du disque, quelle est l\'aire de la section (rectangulaire) en cm² ?',
        '240 cm²', ['120 cm²', '314 cm²', '628 cm²'],
        'Piège de lecture ! En coupant par le centre, la largeur du rectangle est le « diamètre » de 20 cm (et non le rayon de 10 cm !), pour une hauteur de 12 cm : aire de la section = 20 × 12 = 240 cm² !',
        { mode: 'fill', trap: 'Coupe verticale passant par le centre d\'un cylindre : largeur = diamètre (2r)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓柱展開圖求「總表面積」（側面積 ＋ 2 個圓底，附圖）
      var r = 7, d = 14, h = H.pick([6, 10, 12]);
      var side = 44 * h, tops = 154 * 2, tot = side + tops;
      return H.mkQ(3, 'Comme illustré, une boîte cylindrique avec couvercle a un diamètre de base de 14 cm et une hauteur de ' + h + ' cm. Quelle aire de tôle (en cm²) faut-il au total pour fabriquer cette boîte ? (Prendre π = 22/7)',
        tot + ' cm²', [side + ' cm²', (side + 154) + ' cm²', (tot + 154) + ' cm²'],
        'Aire latérale = 14 × 22/7 × ' + h + ' = ' + side + ' cm² ; les deux bases (haut et bas) = 2 × (22/7 × 7²) = 308 cm² ; aire totale = ' + tot + ' cm²。',
        { mode: 'word', svg: H.SVG.cylinderNet(d, h), trap: 'Aire totale du cylindre = aire latérale + 2 × aire de la base' });
    },
    function () { // T20 無蓋圓柱形筆筒表面積（只計 1 個圓底！）
      var r = 5, d = 10, h = H.pick([10, 12, 15]);
      var side = H.rd(3.14 * d * h, 1), base = 78.5, tot = H.rd(side + base, 1);
      return H.mkQ(3, H.pick(H.NAMES) + ' On fabrique un pot à crayons cylindrique « sans couvercle » en carton, avec un diamètre de base de 10 cm et une hauteur de ' + h + ' cm. Quelle aire minimale de carton (en cm²) faut-il ? (Prendre π = 3.14)',
        H.fmt(tot) + ' cm²', [H.fmt(H.rd(side + 2 * base, 1)) + ' cm²', H.fmt(side) + ' cm²', H.fmt(H.rd(base * h, 1)) + ' cm²'],
        '« Sans couvercle » signifie qu\'on ne compte qu\'1 seule base ! Aire latérale = 31.4 × ' + h + ' = ' + H.fmt(side) + ' cm², plus 1 base de 78.5 cm² = ' + H.fmt(tot) + ' cm²。',
        { mode: 'word', trap: 'Cylindre sans couvercle : on n\'ajoute qu\'1 seule aire de base' });
    }
  ];

  // =========================================================================
  // 14. MATH-P6-14-ROTSYM：對稱進階與旋轉對稱（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-14-ROTSYM'] = [
    function () { // T01 正方形旋轉對稱折數（4 折）
      return H.mkQ(1, 'Lorsqu\'un carré effectue un tour complet (360°) autour de son centre, combien de fois coïncide-t-il avec la figure d\'origine (quel est son ordre de symétrie de rotation) ?',
        'Ordre 4', ['Ordre 2', 'Ordre 1', 'Ordre 8'],
        'Le carré coïncide avec lui-même à chaque rotation de 90° : 360° ÷ 90° = symétrie de rotation d\'ordre 4.', { mode: 'fill' });
    },
    function () { // T02 長方形（非正方形）旋轉對稱折數（2 折）與軸對稱（2 條）
      return H.mkQ(1, 'Un rectangle dont la longueur et la largeur sont différentes possède combien d\'axes de symétrie ? Quel est son ordre de symétrie de rotation ?',
        '2 axes de symétrie, symétrie de rotation d\'ordre 2',
        ['4 axes de symétrie, symétrie de rotation d\'ordre 4', '2 axes de symétrie, symétrie de rotation d\'ordre 4', '4 axes de symétrie, symétrie de rotation d\'ordre 2'],
        'Les diagonales d\'un rectangle (non carré) ne sont pas des axes de symétrie ! Il n\'a que 2 axes de symétrie et coïncide tous les 180° : c\'est une symétrie de rotation d\'ordre 2.', { mode: 'mc' });
    },
    function () { // T03 正 N 邊形對稱軸與旋轉對稱折數均為 N
      var p = H.pick([['Un triangle équilatéral', 3], ['pentagone régulier', 5], ['hexagone régulier', 6], ['octogone régulier', 8]]);
      return H.mkQ(1, p[0] + ': quel est son ordre de symétrie de rotation et combien d\'axes de symétrie cette figure possède-t-elle ?',
        p[1] + ' (ordre de symétrie de rotation), ' + p[1] + ' axes de symétrie',
        [p[1] + ' (ordre de symétrie de rotation), ' + (p[1] * 2) + ' axes de symétrie', '2 (ordre de symétrie de rotation), ' + p[1] + ' axes de symétrie', '1 (ordre), ' + p[1] + ' axes de symétrie'],
        'Un polygone régulier à n côtés possède toujours n axes de symétrie et une symétrie de rotation d\'ordre n (angle minimal de rotation = 360° ÷ n).', { mode: 'mc' });
    },
    function () { // T04 最小旋轉重合角度計算（360° ÷ n）
      var n = H.pick([3, 4, 5, 6, 8]);
      var ang = 360 / n;
      return H.mkQ(1, 'Une figure ayant une symétrie de rotation d\'ordre ' + n + ' : de combien de degrés au minimum doit-on la faire tourner dans le sens des aiguilles d\'une montre autour de son centre pour qu\'elle coïncide pour la première fois avec la figure d\'origine ?',
        ang + '°', [(180 / n) + '°', (ang * 2) + '°', '360°'],
        'Angle minimal de coïncidence = 360° ÷ ordre = 360° ÷ ' + n + ' = ' + ang + '°。', { mode: 'fill' });
    },
    function () { // T05 已知最小重合角反求折數
      var ang = H.pick([45, 60, 72, 90, 120, 180]);
      var fold = 360 / ang;
      return H.mkQ(1, 'Un motif de moulin à vent coïncide exactement avec sa forme d\'origine à chaque rotation de ' + ang + ' ° dans le sens des aiguilles d\'une montre autour de son centre. Quel est son ordre de symétrie de rotation ?',
        fold + ' (ordre)', [(180 / ang) + ' (ordre)', (fold * 2) + ' (ordre)', ang + ' (ordre)'],
        'Ordre = 360° ÷ ' + ang + '° = ' + fold + ' (ordre).', { mode: 'fill' });
    },
    function () { // T06 菱形（非正方形）對稱性
      return H.mkQ(1, 'Concernant un « losange » dont les quatre angles ne sont pas droits, quelles sont ses propriétés de symétrie ?',
        '2 axes de symétrie, symétrie de rotation d\'ordre 2',
        ['4 axes de symétrie, symétrie de rotation d\'ordre 4', '0 axe de symétrie, symétrie de rotation d\'ordre 2', '2 axes de symétrie, pas de symétrie de rotation'],
        'Les deux diagonales d\'un losange sont ses 2 axes de symétrie, et il coïncide après une rotation de 180° : il a donc une symétrie de rotation d\'ordre 2.', { mode: 'mc' });
    },
    function () { // T07 英文字母「既有軸對稱又有旋轉對稱」（H, I, O, X）
      var good = H.pick(['H', 'I', 'X', 'O']);
      return H.mkQ(1, 'Lequel des caractères majuscules suivants possède « à la fois » une symétrie axiale et une symétrie de rotation ?',
        good, ['A', 'M', 'S'],
        'A et M n\'ont qu\'une symétrie axiale ; S n\'a qu\'une symétrie de rotation d\'ordre 2 ; ' + good + ' possède à la fois une symétrie axiale et une symétrie de rotation d\'ordre 2 (infini pour O).', { mode: 'mc' });
    },
    function () { // T08 英文字母「只有旋轉對稱，沒有軸對稱」（N, S, Z）
      var good = H.pick(['N', 'S', 'Z']);
      return H.mkQ(1, 'Lequel des caractères majuscules suivants « possède une symétrie de rotation, mais aucun axe de symétrie » ?',
        good, ['H', 'T', 'B'],
        good + ' coïncide avec la lettre d\'origine après une rotation de 180° (symétrie de rotation d\'ordre 2), mais de quelque façon qu\'on la plie, les deux côtés ne se superposent jamais (0 axe de symétrie) !', { mode: 'mc' });
    },
    function () { // T09 等腰梯形對稱性（1 條對稱軸，非旋轉對稱！）
      return H.mkQ(1, 'Concernant les propriétés de symétrie d\'un « trapèze isocèle », quelle affirmation est correcte ?',
        'Il a 1 axe de symétrie et n\'est pas une figure à symétrie de rotation',
        ['Il a 2 axes de symétrie et une symétrie de rotation d\'ordre 2', 'Il n\'a aucun axe de symétrie et a une symétrie de rotation d\'ordre 2', 'Il a 1 axe de symétrie et une symétrie de rotation d\'ordre 2'],
        'Un trapèze isocèle se superpose en le pliant le long de la droite reliant les milieux des deux bases (1 axe de symétrie), mais une rotation de 180° le retourne de haut en bas : il n\'a donc pas de symétrie de rotation.', { mode: 'mc' });
    },
    function () { // T10 圓形的旋轉對稱與軸對稱
      return H.mkQ(1, 'Combien d\'axes de symétrie un cercle possède-t-il ?',
        'Une infinité', ['4 côtés', '2 côtés', '360'],
        'Toute droite passant par le centre du cercle est un axe de symétrie : il y en a donc une infinité.', { mode: 'mc' });
    },
    function () { // T11 識別「沒有旋轉對稱」的圖形（等腰三角形 / 半圓 / 箭頭）
      var bad = H.pick(['Un triangle isocèle (non équilatéral)', 'Un demi-disque', 'Un trapèze isocèle', 'Une étoile régulière à 5 branches dont on a coupé une pointe']);
      return H.mkQ(1, 'Laquelle des figures planes suivantes « n\'est pas » une figure à symétrie de rotation ?',
        bad, ['Un parallélogramme', 'hexagone régulier', 'Rectangle'],
        bad + ' doit effectuer un tour complet de 360° pour coïncider pour la première fois avec la figure d\'origine (1 seule fois) ; par définition, elle n\'a pas de symétrie de rotation.', { mode: 'mc' });
    },
    function () { // T12 香港洋紫荊區徽（5 瓣旋轉對稱）
      return H.mkQ(1, 'L\'emblème de la bauhinia de Hong Kong est composé de 5 pétales identiques disposés dans le sens des aiguilles d\'une montre. Quel est son ordre de symétrie de rotation et possède-t-il des axes de symétrie ?',
        'Symétrie de rotation d\'ordre 5, 0 axe de symétrie',
        ['Symétrie de rotation d\'ordre 5, 5 axes de symétrie', 'Ordre 1, 5 axes de symétrie', 'Symétrie de rotation d\'ordre 10, 5 axes de symétrie'],
        'Les 5 pétales courbés dans le même sens coïncident tous les 72° (ordre 5), mais comme ils sont tous orientés dans le même sens, aucun pliage ne permet de les superposer (0 axe de symétrie) !', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 平行四邊形必考陷阱（0 條對稱軸，但有 2 折旋轉對稱！）
      return H.mkQ(2, 'Pour un « parallélogramme » ordinaire dont les quatre côtés ne sont pas égaux et dont les angles ne sont pas droits, quels sont respectivement son nombre d\'axes de symétrie et son ordre de symétrie de rotation ?',
        '0 axe de symétrie, symétrie de rotation d\'ordre 2',
        ['2 axes de symétrie, symétrie de rotation d\'ordre 2', '2 axes de symétrie, pas de symétrie de rotation', '0 axe de symétrie, pas de symétrie de rotation'],
        'Le piège de géométrie le plus fréquent ! Un parallélogramme quelconque « n\'a aucun axe de symétrie » (on ne peut pas le plier en deux parties superposables), mais il coïncide après une rotation de 180° (symétrie de rotation d\'ordre 2) !',
        { mode: 'mc', trap: 'Parallélogramme : 0 axe de symétrie, symétrie de rotation d\'ordre 2' });
    },
    function () { // T14 旋轉 360° 才重合一次「不算」旋轉對稱！
      return H.mkQ(2, H.pick(H.NAMES) + ' dit : « Toute figure revient à sa position de départ après un tour de 360°, donc toutes les figures ont une symétrie de rotation. » Son affirmation est-elle correcte ?',
        'Faux : une figure à symétrie de rotation doit coïncider « au moins 2 fois » au cours d\'un tour complet',
        ['Vrai : toute figure a au moins une symétrie de rotation d\'ordre 1', 'Faux : il faut un axe de symétrie pour avoir une symétrie de rotation', 'Vrai : tant que l\'aire ne change pas, il y a symétrie de rotation'],
        'Définition mathématique : une figure n\'est dite à symétrie de rotation que si elle coïncide avec elle-même « 2 fois ou plus » lors d\'une rotation d\'un tour complet (360°) autour d\'un point fixe.',
        { mode: 'mc', trap: 'Définition de la symétrie de rotation : au moins 2 coïncidences en un tour' });
    },
    function () { // T15 兩條對稱軸的圖形（長方形）切記對角線不是對稱軸！
      return H.mkQ(2, 'Si l\'on plie un rectangle de 10 cm de long et 6 cm de large le long d\'une de ses diagonales, les deux parties se superposent-elles exactement ? Cette diagonale est-elle un axe de symétrie ?',
        'Elles ne se superposent pas exactement ; la diagonale « n\'est pas » un axe de symétrie du rectangle',
        ['Elles se superposent exactement, car les deux triangles sont superposables (égaux)', 'Elles se superposent exactement ; le rectangle a 4 axes de symétrie', 'Elles ne se superposent pas, car le rectangle n\'a aucun axe de symétrie'],
        'Bien que la diagonale partage le rectangle en deux triangles superposables, leurs sommets sont décalés au pliage et ne coïncident pas ! Seules les diagonales du carré sont des axes de symétrie.',
        { mode: 'mc', trap: 'La diagonale d\'un rectangle n\'est pas un axe de symétrie' });
    },
    function () { // T16 集合包容定義陷阱（正方形與長方形均屬平行四邊形！）
      return H.mkQ(2, 'Parmi les affirmations suivantes sur la classification des quadrilatères (programme primaire de Hong Kong) et leur symétrie, laquelle est « correcte » ?',
        'Tous les carrés sont des rectangles et des losanges particuliers, et ont une symétrie de rotation d\'ordre 4',
        ['Aucun parallélogramme n\'a d\'axe de symétrie', 'Tous les triangles isocèles n\'ont qu\'1 seul axe de symétrie', 'Le rectangle n\'est pas un parallélogramme'],
        'Selon la définition inclusive (programme de Hong Kong) : le carré est un parallélogramme (4 axes de symétrie) et le triangle équilatéral est un triangle isocèle (3 axes de symétrie) ; seule la première affirmation est donc entièrement vraie !',
        { mode: 'mc', trap: 'Définition inclusive des figures géométriques (Hong Kong)' });
    },
    function () { // T17 數字時鐘鏡像 / 倒轉讀數（2 折旋轉對稱數字 0, 1, 6/9, 8）
      var code = H.pick(['808', '181', '609', '986', '818']);
      return H.mkQ(2, 'Laquelle de ces cartes de chiffres d\'affichage numérique se lit exactement de la même façon après une rotation de 180° (symétrie de rotation d\'ordre 2) ?',
        code, ['828', '151', '639'],
        'Les chiffres 0, 1 et 8 restent identiques après une rotation de 180°, tandis que 6 et 9 s\'échangent ; donc ' + code + ' après une rotation de 180° se lit toujours ' + code + '!',
        { mode: 'mc', trap: 'Reconnaissance des nombres à symétrie de rotation de 180°' });
    },
    function () { // T18 風車／車輪塗色破壞對稱（本來 4 折，塗紅 1 格變不對稱或 2 折！）
      return H.mkQ(2, 'On prend un carré de 4 cases blanches (à l\'origine de symétrie de rotation d\'ordre 4), et on colorie en noir 2 cases opposées en diagonale en laissant les 2 autres blanches. Quel devient l\'ordre de symétrie de rotation du motif colorié ?',
        'Ordre 2', ['Ordre 4', 'Pas de symétrie de rotation', 'Ordre 3'],
        'Une fois les 2 cases en diagonale coloriées en noir, une rotation de 90° échange le noir et le blanc sans coïncidence ; il faut tourner de 180° pour retrouver le même motif, donc l\'ordre passe de 4 à 2 !',
        { mode: 'mc', trap: 'Colorier pour modifier l\'ordre de symétrie de rotation' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 組合圖案最小公倍／公因折數（內層 4 折 + 外層 6 折 -> gcd(4,6) = 2 折！）
      return H.mkQ(3, 'L\'anneau intérieur d\'un badge est un carré (symétrie de rotation d\'ordre 4) et l\'anneau extérieur concentrique est un hexagone régulier (symétrie de rotation d\'ordre 6). Quel est l\'ordre de symétrie de rotation du badge entier ?',
        'Ordre 2', ['Ordre 4', 'Ordre 6', 'Ordre 12'],
        'Pour que les couches intérieure et extérieure se superposent en même temps, l\'ordre est le PGCD(4, 6) = 2 (superposition simultanée tous les 180°) !',
        { mode: 'mc', trap: 'Ordre d\'une figure concentrique double = PGCD' });
    },
    function () { // T20 補最少格子使其成為 2 折旋轉對稱（空間推理）
      return H.mkQ(3, 'Dans une grille 3×3, les 2 cases en haut à gauche (ligne 1, colonne 1) et en haut au centre (ligne 1, colonne 2) sont déjà coloriées en noir. Combien de cases au minimum faut-il encore colorier en noir pour obtenir une figure à symétrie de rotation d\'ordre 2 ?',
        '2 cases (en bas à droite et en bas au centre)', ['1 case (la case centrale)', '3 cases', '4 cases'],
        'Une symétrie de rotation d\'ordre 2 signifie que l\'image de chaque case noire par rotation de 180° autour du centre (2,2) doit aussi être noire : (1,1)→(3,3) et (1,2)→(3,2). Il faut donc colorier au minimum 2 cases de plus !',
        { mode: 'mc', trap: 'Appariement par symétrie centrale sur grille 3×3' });
    }
  ];

  // =========================================================================
  // 15. MATH-P6-15-AVERAGE：平均數（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-15-AVERAGE'] = [
    function () { // T01 基本 4 個數求平均數
      var avg = H.ri(72, 92);
      var a = avg - 4, b = avg + 6, c = avg - 2, d = avg;
      return H.mkQ(1, H.pick(H.NAMES) + ' Les notes aux quatre interrogations de mathématiques sont ' + a + ' points, ' + b + ' points, ' + c + ' points et ' + d + ' points. Quelle est sa moyenne ?',
        avg + ' min', [(avg + 2) + ' min', (avg - 2) + ' min', (a + b + c + d) + ' min'],
        'Moyenne = somme ÷ nombre de valeurs = (' + a + ' + ' + b + ' + ' + c + ' + ' + d + ') ÷ 4 = ' + avg + ' min.', { mode: 'fill' });
    },
    function () { // T02 5 個數求平均數（小數結果）
      var base = H.ri(14, 30);
      var arr = [base, base + 2, base - 1, base + 3, base - 1]; // sum = 5*base + 3 -> avg = base + 0.6
      var ans = H.rd(arr.reduce(function (s, x) { return s + x; }, 0) / 5, 1);
      return H.mkQ(1, 'Une librairie a vendu, du lundi au vendredi, respectivement ' + arr.join(', ') + ' magazines pour enfants. Combien de magazines a-t-elle vendus en moyenne par jour sur ces cinq jours ?',
        H.fmt(ans) + ' livre(s)', [base + ' livre(s)', H.fmt(ans + 1) + ' livre(s)', String(arr.reduce(function (s, x) { return s + x; }, 0)) + ' livre(s)'],
        'Somme ' + arr.reduce(function (s, x) { return s + x; }, 0) + ' ÷ 5 = ' + H.fmt(ans) + ' livre(s).', { mode: 'fill' });
    },
    function () { // T03 已知平均數和項數求總和
      var n = H.ri(4, 7), avg = H.ri(65, 88), tot = n * avg;
      return H.mkQ(1, n + ' élèves ont une masse moyenne de ' + avg + ' kg (ou une note moyenne de ' + avg + ' points). Quelle est la somme totale pour ces ' + n + ' élèves ?',
        String(tot), [String(tot + avg), String(Math.round(avg / n)), String(tot - avg)],
        'Somme = moyenne × nombre de valeurs = ' + avg + ' × ' + n + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T04 已知平均數逆求其中 1 個未知項（4 項）
      var avg = H.ri(78, 90);
      var s1 = avg - 5, s2 = avg + 3, s3 = avg - 4;
      var s4 = avg * 4 - s1 - s2 - s3;
      return H.mkQ(1, H.pick(H.NAMES) + ' La moyenne des quatre matières (chinois, anglais, mathématiques et culture générale) est de ' + avg + ' points. Sachant qu\'il a obtenu en chinois ' + s1 + ' points, en anglais ' + s2 + ' points et en culture générale ' + s3 + ' points, quelle est sa note en mathématiques ?',
        s4 + ' min', [(s4 - 4) + ' min', (s4 + 4) + ' min', avg + ' min'],
        'Total des quatre matières = ' + avg + ' × 4 = ' + (avg * 4) + ' points ; mathématiques = ' + (avg * 4) + ' − ' + s1 + ' − ' + s2 + ' − ' + s3 + ' = ' + s4 + ' min.', { mode: 'word' });
    },
    function () { // T05 已知前 3 次平均，求第 4 次要考幾分才能達目標平均
      var curAvg = H.ri(76, 84), targetAvg = curAvg + 3;
      var need = targetAvg * 4 - curAvg * 3;
      return H.mkQ(1, H.pick(H.NAMES) + ' La moyenne des 3 premières dictées est de ' + curAvg + ' points. Il souhaite monter sa moyenne générale sur 4 dictées à ' + targetAvg + ' points. Quelle note doit-il obtenir à la 4e dictée ?',
        need + ' min', [(targetAvg + 3) + ' min', (need - 3) + ' min', (targetAvg * 2 - curAvg) + ' min'],
        'Total visé sur 4 dictées = ' + targetAvg + ' × 4 = ' + (targetAvg * 4) + '; note nécessaire à la 4e dictée : ' + (targetAvg * 4) + ' − ' + (curAvg * 3) + ' = ' + need + ' min.', { mode: 'word' });
    },
    function () { // T06 合併兩組求整體加權平均數
      var n1 = 3, a1 = 80, n2 = 2, a2 = 90;
      var ans = (n1 * a1 + n2 * a2) / (n1 + n2); // 84
      return H.mkQ(1, 'Dans le groupe A, 3 élèves ont donné en moyenne 80 € ; dans le groupe B, 2 élèves ont donné en moyenne 90 €. Combien chacun de ces 5 élèves a-t-il donné en moyenne au total ?',
        ans + ' €', ['85 €', '82 €', '86 €'],
        'Total des dons = 3 × 80 + 2 × 90 = 420 € ; moyenne globale = 420 ÷ 5 = 84 € (ne surtout pas calculer (80+90)÷2 = 85 € !).', { mode: 'mc' });
    },
    function () { // T07 平均數範圍性質判斷（必介乎最大與最小之間）
      return H.mkQ(1, 'Les tailles de cinq élèves sont comprises entre 138 cm et 156 cm. Laquelle des valeurs suivantes [pourrait être] leur taille moyenne ?',
        '147 cm', ['135 cm', '158 cm', 'Moins de 138 cm'],
        'La moyenne est toujours comprise entre la valeur minimale et la valeur maximale de l\'ensemble de données (entre 138 cm et 156 cm).', { mode: 'mc' });
    },
    function () { // T08 表格／星期平均消費（隱藏數量：一星期 = 7 天）
      var tot = H.pick([140, 175, 210, 245, 280]);
      var avg = tot / 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' En [une semaine], les frais de transport se sont élevés à ' + tot + ' €. Combien a-t-on dépensé en moyenne par jour en transport ?',
        avg + ' €', [H.fmt(H.rd(tot / 5, 1)) + ' €', (avg + 5) + ' €', (avg - 5) + ' €'],
        'Nombre caché « une semaine = 7 jours » : ' + tot + ' ÷ 7 = ' + avg + ' € (ne pas diviser par 5 jours !).', { mode: 'fill' });
    },
    function () { // T09 加入一個新數後的平均數
      var n = 4, avg = H.ri(18, 28), add = avg + 5 * 2;
      var newAvg = (n * avg + add) / (n + 1);
      return H.mkQ(1, 'La moyenne de 4 nombres est ' + avg + '. Si l\'on ajoute le nombre ' + add + ' , quelle est la nouvelle moyenne de ces 5 nombres ?',
        H.fmt(newAvg), [H.fmt((avg + add) / 2), H.fmt(avg + 1), H.fmt(newAvg + 2)],
        'Nouvelle somme = ' + avg + ' × 4 + ' + add + ' = ' + (n * avg + add) + '; nouvelle moyenne = ÷ 5 = ' + H.fmt(newAvg) + '。', { mode: 'fill' });
    },
    function () { // T10 移走一個最高分後的平均數
      var n = 5, avg = 82, top = 98;
      var newAvg = (n * avg - top) / (n - 1); // (410-98)/4 = 78
      return H.mkQ(1, '5 juges ont attribué une moyenne de 82 points à une représentation. Si l\'on retire la note la plus élevée de 98 points, quelle est la moyenne des 4 juges restants ?',
        newAvg + ' min', ['80 points', '79 points', '86 points'],
        'Total des 5 juges : 410 − 98 = 312 points ; moyenne des 4 restants = 312 ÷ 4 = 78 points.', { mode: 'fill' });
    },
    function () { // T11 移多補少思維（概念選擇）
      var a = H.ri(14, 24), b = a + 8;
      return H.mkQ(1, 'Le panier A contient ' + b + ' pommes et le panier B contient ' + a + ' pommes. Combien de pommes faut-il déplacer du panier A vers le panier B pour que les deux paniers en aient exactement le même nombre (égal à la moyenne) ?',
        '4', ['8', '2 pièces', '6'],
        'L\'écart est de 8 pommes ; on déplace la moitié de cet écart (8 ÷ 2 = 4 pommes), ainsi les deux paniers contiennent chacun ' + (a + 4) + ' fruits !', { mode: 'mc' });
    },
    function () { // T12 小數平均數（重量／升）
      var a = 1.4, b = 1.8, c = 2.2;
      return H.mkQ(1, 'Trois bouteilles de jus contiennent respectivement 1.4 L, 1.8 L et 2.2 L. Quelle est la contenance moyenne par bouteille ?',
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
      return H.mkQ(2, H.pick(H.NAMES) + ' Les nombres de sauts à la corde enregistrés de lundi à jeudi sont : ' + n1 + ' sauts, 0 saut (repos), ' + n2 + ' sauts, ' + n3 + ' sauts. Quelle est la moyenne de sauts par jour sur ces [quatre jours] ?',
        ans + ' fois', [wrong + ' fois', (ans + 4) + ' fois', sum + ' fois'],
        'Piège classique d\'examen ! « 0 » est une donnée valide : il faut diviser par 4 (quatre jours) et non par 3 ! (' + n1 + ' + 0 + ' + n2 + ' + ' + n3 + ') ÷ 4 = ' + ans + ' fois.',
        { mode: 'mc', trap: 'Inclure « 0 » dans le dénominateur de la moyenne' });
    },
    function () { // T14 「缺席不計」vs「0 分計入」對比辨析！
      var a = 80, b = 86, c = 92; // 3 人平均 86（缺席 1 人不計）
      return H.mkQ(2, 'Un groupe de 4 élèves participe à une interrogation : 1 élève est absent pour maladie [n\'y participe pas], et les 3 autres obtiennent 80 points, 86 points et 92 points. Quelle est la moyenne des élèves qui ont passé l\'interrogation ?',
        '86 points', ['64.5 points', '84 points', '88 points'],
        'L\'élève absent pour maladie n\'est pas compté au dénominateur ! On divise seulement par les 3 participants : (80 + 86 + 92) ÷ 3 = 86 points (distinguer « 0 point » et « absent sans donnée »).',
        { mode: 'mc', trap: 'Distinguer « absent sans donnée » et « 0 point »' });
    },
    function () { // T15 兩組人數不等的加權平均陷阱（不可直接平均兩個平均數！）
      var boys = 20, bAvg = 75, girls = 30, gAvg = 85;
      var ans = (boys * bAvg + girls * gAvg) / (boys + girls); // (1500+2550)/50 = 81
      return H.mkQ(2, 'En 6e année, il y a 20 garçons (moyenne en mathématiques de 75 points) et 30 filles (moyenne en mathématiques de 85 points). Quelle est la moyenne en mathématiques de tout le niveau ?',
        ans + ' min', ['80 points', '82 points', '79 points'],
        'Les effectifs étant différents, il ne faut surtout pas calculer (75+85)÷2 = 80 ! Total = 20×75 + 30×85 = 4050 points ; moyenne du niveau = 4050 ÷ 50 = 81 points.',
        { mode: 'word', trap: 'Moyenne pondérée : ne pas prendre directement la moyenne des deux moyennes' });
    },
    function () { // T16 隱藏人數（「主角和 3 位朋友」共 4 人！）
      var nm = H.pick(H.NAMES), avg = H.ri(36, 52), sum = avg * 4;
      return H.mkQ(2, nm + ' et 3 amis paient ensemble ' + sum + ' € pour un cadeau d\'anniversaire. Combien chacun doit-il payer en moyenne ?',
        avg + ' €', [H.fmt(H.rd(sum / 3, 1)) + ' €', (avg - 4) + ' €', (avg + 6) + ' €'],
        'Piège du nombre caché de personnes : ' + nm + ' et 3 amis font 4 personnes au total ! Part par personne = ' + sum + ' ÷ 4 = ' + avg + ' € (ne pas diviser par 3 !).',
        { mode: 'fill', trap: 'Nombre caché : le personnage et N amis = N+1 personnes' });
    },
    function () { // T17 抄錯一個數後的正確平均數（差值 ÷ 項數）
      var n = 5, wrongAvg = 78, diff = 15; // 89 誤抄成 74（少計了 15）-> 正確平均 78 + 15/5 = 81
      return H.mkQ(2, 'L\'enseignant calcule une moyenne de 78 points pour 5 élèves, puis s\'aperçoit qu\'il a recopié 74 points au lieu de 89 points pour l\'un d\'eux. Quelle est la bonne moyenne de ces 5 élèves après correction ?',
        '81 points', ['75 points', '93 points', '80 points'],
        'Il manque 89 − 74 = 15 points ; répartis entre 5 élèves, cela ajoute 15 ÷ 5 = 3 points chacun ; la bonne moyenne = 78 + 3 = 81 points !',
        { mode: 'word', trap: 'Corriger une moyenne après une erreur de recopie' });
    },
    function () { // T18 未知數同時出現在平均數算式中（含兩個相等未知數）
      var avg = 24, a = 18, b = 22; // 4 個數平均 24 -> 總和 96 -> 餘下兩相同數各 (96-40)/2 = 28
      return H.mkQ(2, 'La moyenne de quatre nombres est 24. Deux de ces nombres sont 18 et 22, et les deux autres sont égaux. Quelle est la valeur de chacun de ces deux nombres égaux ?',
        '28', ['56', '24', '26'],
        'Somme des 4 nombres = 24 × 4 = 96 ; somme des 2 nombres restants = 96 − 18 − 22 = 56 ; chaque nombre = 56 ÷ 2 = 28.',
        { mode: 'fill', trap: 'Retrouver deux inconnues égales' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 比賽「去掉 1 個最高分和 1 個最低分」反推餘下平均
      var scores = [94, 88, 86, 84, 72];
      var trimAvg = (88 + 86 + 84) / 3; // 86
      return H.mkQ(3, 'Un concours de récitation compte 5 juges qui donnent les notes 94, 88, 86, 84 et 72 points. Selon le règlement, on supprime 1 note la plus élevée et 1 note la plus basse avant de calculer la moyenne finale. Quel est le score final du candidat ?',
        trimAvg + ' min', ['84.8 points', '85 points', '87 points'],
        'En retirant la plus haute (94) et la plus basse (72), il reste 3 notes : (88 + 86 + 84) ÷ 3 = 86 points (attention : le dénominateur devient 3).',
        { mode: 'word', trap: 'Retirer les deux extrêmes réduit le dénominateur de 2' });
    },
    function () { // T20 兩組重疊一項（前 3 數平均 + 後 3 數平均 − 5 數總和 ＝ 中間第 3 數！）
      // 5 數：10, 14, 18, 22, 26 -> 全平均 18(總90)；前3平均14(總42)；後3平均22(總66)；42+66-90 = 18!
      var mid = H.pick([16, 18, 20, 24]);
      var tot5 = mid * 5, sumF3 = (mid - 4) * 3, sumL3 = (mid + 4) * 3;
      return H.mkQ(3, 'La moyenne de 5 nombres est ' + mid + '. La moyenne des 3 premiers nombres est ' + (mid - 4) + ' et celle des 3 derniers est ' + (mid + 4) + '. Quel est le nombre du milieu (le 3e) ?',
        String(mid), [String(mid - 4), String(mid + 4), String(mid * 2)],
        'Problème avancé : la somme des 3 premiers nombres (' + sumF3 + ') + la somme des 3 derniers (' + sumL3 + ') compte exactement le nombre du milieu une fois de trop ! Nombre du milieu = ' + sumF3 + ' + ' + sumL3 + ' − ' + tot5 + ' = ' + mid + '。',
        { mode: 'word', trap: 'Calcul par chevauchement (somme des 3 premiers + somme des 3 derniers − somme des 5)' });
    }
  ];

  // =========================================================================
  // 16. MATH-P6-16-LINEDESC：折線圖（20 種題型，全附動態 SVG 折線圖！）
  // =========================================================================
  B.P6['MATH-P6-16-LINEDESC'] = [
    function () { // T01 讀出最高值與月份
      var labs = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai'];
      var vals = [20, 35, 30, 50, 40];
      return H.mkQ(1, 'D\'après le graphique linéaire ci-dessous, quel mois a enregistré les ventes [les plus élevées] ? Combien d\'articles ont été vendus ?',
        'Avril, 50 articles', ['Mai, 40 articles', 'Février, 35 articles', 'Avril, 45 articles'],
        'Le point le plus haut du graphique linéaire correspond au mois d\'avril, avec une valeur de 50 articles sur l\'axe vertical.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Ventes (articles)', 60, 10) });
    },
    function () { // T02 讀出最低值
      var labs = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi'];
      var vals = [26, 22, 18, 24, 28];
      return H.mkQ(1, 'Le graphique linéaire ci-dessous indique les températures sur cinq jours d\'une semaine. Quel jour la température a-t-elle été [la plus basse] ?',
        'Mercredi (18 °C)', ['Mardi (22 °C)', 'Jeudi (24 °C)', 'Vendredi (28 °C)'],
        'Le point le plus bas se situe au mercredi, avec une température de 18 °C.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Température (°C)', 32, 8) });
    },
    function () { // T03 求兩點相差（增幅）
      var labs = ['Mars', 'Avril', 'Mai', 'Juin', 'Juillet'];
      var v1 = H.pick([15, 20]), v2 = v1 + H.pick([20, 25, 30]);
      var vals = [v1, v1 + 10, v1 + 5, v2, v2 - 5];
      return H.mkQ(1, 'D\'après le graphique linéaire ci-dessous, combien de livres [de plus] ont été empruntés en juin par rapport à mars ?',
        (v2 - v1) + ' livre(s)', [v2 + ' livre(s)', (v2 + v1) + ' livre(s)', (v2 - v1 - 5) + ' livre(s)'],
        'Juin : ' + v2 + ' livres − Mars : ' + v1 + ' livres = en plus : ' + (v2 - v1) + ' livre(s).',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Livres empruntés (exemplaires)', 60, 15) });
    },
    function () { // T04 找出「升幅最大（最陡峭上升）」的時段
      var labs = ['9 h', '10 h', '11 h', '12 h', '13 h'];
      var vals = [10, 15, 45, 50, 40];
      return H.mkQ(1, 'D\'après le graphique linéaire de fréquentation du centre commercial ci-dessous, sur quel créneau horaire la fréquentation [augmente-t-elle le plus vite] (segment le plus raide) ?',
        '10 h à 11 h', ['9 h à 10 h', '11 h à 12 h', 'De 12 h à 13 h'],
        'De 10 h à 11 h, la valeur monte brusquement de 15 à 45 (une hausse de 30) : le segment a la pente la plus raide !',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Personnes (centaines)', 60, 15) });
    },
    function () { // T05 找出「跌幅最大」的時段
      var labs = ['Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre'];
      var vals = [55, 50, 20, 25, 15];
      return H.mkQ(1, 'D\'après le graphique linéaire des ventes de glaces ci-dessous, entre quels deux mois consécutifs les ventes ont-elles « le plus diminué » ?',
        'D\'août à septembre', ['De juillet à août', 'De septembre à octobre', 'D\'octobre à novembre'],
        'D\'août à septembre, les ventes chutent de 50 à 20 (baisse de 30), c\'est la plus forte diminution.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Ventes (caisses)', 60, 15) });
    },
    function () { // T06 讀出「保持不變（水平線段）」的時段
      var labs = ['Semaine 1', 'Semaine 2', 'Semaine 3', 'Semaine 4', 'Semaine 5'];
      var vals = [20, 30, 30, 45, 50];
      return H.mkQ(1, 'D\'après le graphique linéaire de la hauteur de la plante ci-dessous, pendant quelle période sa hauteur est-elle « restée constante » ?',
        'De la semaine 2 à la semaine 3', ['De la semaine 1 à la semaine 2', 'De la semaine 3 à la semaine 4', 'De la semaine 4 à la semaine 5'],
        'Un segment horizontal sur un graphique linéaire indique que la valeur ne change pas (30 cm aux semaines 2 et 3).',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Hauteur (cm)', 60, 15) });
    },
    function () { // T07 求五個月總和
      var labs = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai'];
      var vals = [10, 20, 15, 25, 30];
      return H.mkQ(1, 'D\'après le graphique linéaire ci-dessous, combien de parapluies ont été vendus au total de janvier à mai ?',
        '100 parapluies', ['90 parapluies', '110 parapluies', '20 parapluies'],
        'Total = 10 + 20 + 15 + 25 + 30 = 100 parapluies.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Ventes (parapluies)', 40, 10) });
    },
    function () { // T08 結合折線圖求 5 個月平均數
      var labs = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai'];
      var vals = [12, 18, 20, 24, 26]; // sum 100, avg 20
      return H.mkQ(1, 'D\'après le graphique linéaire ci-dessous, quelle est la moyenne mensuelle des ventes sur ces 5 mois ?',
        '20 articles', ['100 articles', '22 articles', '18 articles'],
        'Total : 12 + 18 + 20 + 24 + 26 = 100 articles ; moyenne = 100 ÷ 5 = 20 articles.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Ventes (articles)', 32, 8) });
    },
    function () { // T09 整體趨勢描述（上升 / 下降 / 先升後降）
      var labs = ['2021', '2022', '2023', '2024', '2025'];
      var vals = [15, 25, 35, 42, 55];
      return H.mkQ(1, 'Observe le graphique linéaire des emprunts de livres numériques ci-dessous. Quelle est la tendance générale de 2021 à 2025 ?',
        'En hausse continue', ['En baisse continue', 'En hausse puis en baisse', 'Reste constante'],
        'Les valeurs augmentent d\'année en année (15→25→35→42→55), montrant une nette tendance à la hausse continue.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Emprunts (milliers)', 60, 15) });
    },
    function () { // T10 折線圖的中間值估計（線性內插！）
      var labs = ['8 h', '10 h', '12 h', '14 h'];
      var vals = [20, 30, 34, 28];
      return H.mkQ(1, 'D\'après le graphique linéaire des températures ci-dessous, estime la température à « 9 h » (juste entre 8 h et 10 h), en °C ?',
        '25°C', ['20°C', '30°C', '22°C'],
        'Il fait 20 °C à 8 h et 30 °C à 10 h ; au milieu du segment (9 h), on estime environ (20 + 30) ÷ 2 = 25 °C.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Température (°C)', 40, 10) });
    },
    function () { // T11 最高與最低相差（極差）
      var labs = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'];
      var vals = [18, 42, 30, 54, 36];
      return H.mkQ(1, 'D\'après le graphique linéaire ci-dessous, quelle est la différence entre le record le plus élevé et le plus bas sur ces cinq jours ?',
        '36', ['54', '18', '24'],
        'Maximum 54 − minimum 18 = différence de 36.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Effectif', 60, 15) });
    },
    function () { // T12 判斷折線圖的適用用途
      return H.mkQ(1, 'Quel type de données statistiques un graphique linéaire permet-il le mieux de représenter ?',
        'L\'évolution d\'une donnée au fil du temps',
        ['Le pourcentage de chaque partie par rapport au tout', 'La comparaison des fruits préférés selon les classes', 'La comparaison du nombre de garçons et de filles dans l\'école'],
        'Le principal atout du graphique linéaire est de montrer clairement les hausses, les baisses et la vitesse d\'évolution (pente) sur une durée continue.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 結合百分率計算（某月比上月增加了百分之幾！）
      var labs = ['Janvier', 'Février', 'Mars', 'Avril'];
      var vals = [40, 50, 45, 60];
      return H.mkQ(2, 'D\'après le graphique linéaire ci-dessous, de « quel pourcentage les ventes de février ont-elles augmenté » par rapport à janvier ?',
        '25%', ['10%', '20%', '125%'],
        'Pourcentage d\'augmentation = (50 − 40) ÷ 40 × 100% = 25% (ne pas confondre +10 articles avec 10%, et ne pas diviser par 50 !).',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Ventes (articles)', 60, 15), trap: 'Graphique linéaire et pourcentage d\'augmentation (ancienne valeur au dénominateur)' });
    },
    function () { // T14 縱軸單位是「（千人）」忘記乘 1000！（香港考卷最陰險陷阱！）
      var labs = ['Mars', 'Avril', 'Mai', 'Juin'];
      var vals = [12, 18, 25, 20];
      return H.mkQ(2, 'Observe le graphique linéaire de la fréquentation de l\'exposition ci-dessous (attention : l\'axe vertical est en « milliers »). Combien de visiteurs y a-t-il eu en mai ?',
        '25000 visiteurs', ['25 élèves', '2500 visiteurs', '250 visiteurs'],
        'L\'axe vertical indique « (milliers) » : la valeur 25 correspond à 25 × 1000 = 25000 visiteurs ! Oublier l\'unité entre parenthèses fait perdre des points.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Visiteurs (milliers)', 30, 10), trap: 'Piège de l\'échelle sur l\'axe vertical « (milliers) »' });
    },
    function () { // T15 問「由 3 月至 6 月淨上升」vs「最高點」混淆
      var labs = ['Mars', 'Avril', 'Mai', 'Juin'];
      var vals = [20, 45, 50, 35];
      return H.mkQ(2, 'D\'après le graphique linéaire ci-dessous, de combien d\'articles les ventes ont-elles augmenté au total entre mars et juin ?',
        '15 articles', ['30 articles', '35 articles', '50 articles'],
        'On compare uniquement juin (35) et mars (20) : 35 − 20 = 15 articles (le pic de 50 en mai est un distracteur).',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Ventes (articles)', 60, 15), trap: 'Ignorer les extrêmes intermédiaires pour comparer deux mois' });
    },
    function () { // T16 估計折線圖「某兩個數值之間首次超過 X 的時間」
      var labs = ['10 h', '11 h', '12 h', '13 h'];
      var vals = [20, 30, 50, 40];
      return H.mkQ(2, 'D\'après le graphique linéaire ci-dessous, la température de l\'eau monte régulièrement de 30 °C à 11 h jusqu\'à 50 °C à 12 h. Vers quelle heure atteint-elle 40 °C ?',
        '11 h 30', ['11 h 15', '11 h 45', '12 h 30'],
        '40 °C est exactement à mi-chemin entre 30 °C et 50 °C, ce qui correspond au milieu entre 11 h et 12 h = 11 h 30.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Température (°C)', 60, 15), trap: 'Trouver l\'heure sur l\'axe horizontal à partir d\'une valeur intermédiaire' });
    },
    function () { // T17 橫軸不是連續時間卻畫折線圖（辨錯題！）
      return H.mkQ(2, H.pick(H.NAMES) + ' Pour représenter les ventes de « pommes, oranges, bananes, pastèques », l\'enseignant dit qu\'un graphique linéaire n\'est pas adapté. Pourquoi ?',
        'Ces fruits sont des catégories distinctes et non une évolution continue dans le temps ; il faut utiliser un diagramme en bâtons.',
        ['Les ventes de fruits ne peuvent pas être représentées par des nombres.', 'Un graphique linéaire ne peut afficher que 3 éléments.', 'Il faut utiliser un diagramme circulaire pour afficher des ventes.'],
        'Le graphique linéaire convient uniquement aux données continues ordonnées (années, mois, heures) ; pour comparer des catégories distinctes, on utilise un diagramme en bâtons.',
        { mode: 'mc', trap: 'Ne pas utiliser de graphique linéaire pour des données catégorielles' });
    },
    function () { // T18 折線圖求「佔五個月總銷量的百分之幾」
      var labs = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai'];
      var vals = [15, 25, 20, 10, 30]; // sum 100
      return H.mkQ(2, 'D\'après le graphique linéaire ci-dessous, quel pourcentage des « ventes totales » de ces cinq mois les ventes de février représentent-elles ?',
        '25%', ['20%', '30%', '15%'],
        'Total sur 5 mois = 15 + 25 + 20 + 10 + 30 = 100 articles ; février représente 25 ÷ 100 × 100% = 25%.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Ventes (articles)', 40, 10), trap: 'Pourcentage du total à partir d\'un graphique linéaire' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 折線圖＋預測下一月（依穩定升幅推算）
      var labs = ['Janvier', 'Février', 'Mars', 'Avril'];
      var vals = [16, 24, 32, 40];
      return H.mkQ(3, 'Le graphique linéaire ci-dessous montre les ventes de sacs réutilisables d\'un magasin durant les 4 premiers mois. Si la même croissance mensuelle se poursuit, quelles seront les ventes en juin ?',
        '56 sacs', ['48 sacs', '50 sacs', '64 sacs'],
        'L\'augmentation est de 8 sacs par mois ! Attention, on demande « juin » (et non mai qui est 48) : mai 48 → juin 48 + 8 = 56 sacs !',
        { mode: 'word', svg: H.SVG.lineGraph(labs, vals, 'Ventes (sacs)', 48, 12), trap: 'Prévision avec saut de mois (juin au lieu de mai)' });
    },
    function () { // T20 折線圖＋已知全年/六個月平均反推缺漏月份
      var labs = ['Janvier', 'Février', 'Mars', 'Avril'];
      var vals = [30, 40, 35, 45]; // 4月總150；若5個月平均38 -> 總190 -> 5月 = 40
      return H.mkQ(3, 'Le graphique linéaire ci-dessous indique les économies de janvier à avril (en €). Si la « moyenne des économies sur les 5 mois » (de janvier à mai) est de 38 €, combien faut-il économiser en mai ?',
        '40 €', ['38 €', '45 €', '35 €'],
        'Économies totales sur 5 mois = 38 × 5 = 190 € ; 4 premiers mois = 30 + 40 + 35 + 45 = 150 € ; mai = 190 − 150 = 40 €.',
        { mode: 'word', svg: H.SVG.lineGraph(labs, vals, 'Économies (€)', 50, 10), trap: 'Graphique linéaire et calcul inverse à partir de la moyenne' });
    }
  ];

  // =========================================================================
  // 17. MATH-P6-17-PIECHART：圓形圖（20 種題型，附精確動態 SVG 圓形圖！）
  // =========================================================================
  B.P6['MATH-P6-17-PIECHART'] = [
    function () { // T01 圓形圖求缺少的百分率（100% − 其餘，附圖）
      var a = 35, b = 25, c = 15, x = 100 - a - b - c; // 25%
      return H.mkQ(1, 'Le diagramme circulaire ci-dessous montre les sports préférés des élèves de 6e année. Quel pourcentage des élèves préfère le « badminton » ?',
        x + '%', ['20%', '30%', '75%'],
        'Le diagramme circulaire totalise 100% : badminton = 100% − 35% − 25% − 15% = 25%.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'ballon de foot', val: a, txt: a + '%' }, { name: 'Un ballon de basket', val: b, txt: b + '%' }, { name: 'Natation', val: c, txt: c + '%' }, { name: 'Badminton', val: x, txt: '?%' }]) });
    },
    function () { // T02 已知總人數求某扇形人數（附圖）
      var tot = H.pick([200, 300, 400]);
      var p1 = 40, p2 = 25, p3 = 20, p4 = 15;
      var ans = (tot * p2) / 100;
      return H.mkQ(1, 'Le diagramme circulaire ci-dessous représente ' + tot + ' élèves et leur moyen de transport pour aller à l\'école. Combien prennent le « bus » ?',
        ans + ' personnes', [(tot * p1 / 100) + ' personnes', p2 + ' personnes', (ans + 20) + ' personnes'],
        'Le bus représente 25% : ' + tot + ' × 25% = ' + ans + ' élèves.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'À pied', val: p1, txt: '40%' }, { name: 'bus', val: p2, txt: '25%' }, { name: 'Métro', val: p3, txt: '20%' }, { name: 'Bus scolaire', val: p4, txt: '15%' }]) });
    },
    function () { // T03 百分率化圓心角度數（360° × pct%）
      var pct = H.pick([10, 15, 20, 25, 30, 35, 40]);
      var deg = Math.round(360 * pct / 100);
      return H.mkQ(1, 'Dans un diagramme circulaire, un secteur représentant ' + pct + '% du total a quel angle au centre (en degrés) ?',
        deg + '°', [(180 * pct / 100) + '°', pct + '°', (360 - deg) + '°'],
        'Angle au centre = 360° × ' + pct + '% = ' + deg + '°。', { mode: 'fill' });
    },
    function () { // T04 圓心角度數化百分率（deg ÷ 360° × 100%）
      var pair = H.pick([[36, 10], [54, 15], [72, 20], [90, 25], [108, 30], [144, 40], [180, 50]]);
      return H.mkQ(1, 'Dans un diagramme circulaire, l\'angle au centre d\'un secteur est de ' + pair[0] + ' °. Quel pourcentage du total cet élément représente-t-il ?',
        pair[1] + '%', [pair[0] + '%', (100 - pair[1]) + '%', (pair[1] * 2) + '%'],
        pair[0] + '° ÷ 360° × 100% = ' + pair[1] + '%。', { mode: 'fill' });
    },
    function () { // T05 圓心角形式圓形圖求未知角（360° − 其餘，附圖）
      var a = 120, b = 90, c = 60, x = 360 - a - b - c; // 90°
      return H.mkQ(1, 'Le diagramme circulaire ci-dessous montre la répartition des livres de la bibliothèque selon leur angle au centre. Quel est l\'angle au centre du secteur « Bandes dessinées » (en degrés) ?',
        x + '°', ['60°', '120°', '100°'],
        'La somme des angles au centre est de 360° : 360° − 120° − 90° − 60° = 90°.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'Contes', val: a, txt: '120°' }, { name: 'Sciences', val: b, txt: '90°' }, { name: 'Histoire', val: c, txt: '60°' }, { name: 'Bandes dessinées', val: x, txt: '?°' }]) });
    },
    function () { // T06 已知某扇形為直角（90° = 25% = 1/4）求數量
      var tot = H.pick([80, 120, 160, 240, 320]);
      var ans = tot / 4;
      return H.mkQ(1, 'Sur le diagramme circulaire des activités extrascolaires de ' + tot + ' élèves, le secteur « Dessin » forme exactement un angle droit (90°). Combien d\'élèves participent au cours de dessin ?',
        ans + ' personnes', [(tot / 2) + ' personnes', '90 élèves', (ans + 10) + ' personnes'],
        '90° ÷ 360° = 1/4 (25%), il y a donc ' + tot + ' × 1/4 = ' + ans + ' élèves.', { mode: 'fill' });
    },
    function () { // T07 兩項目相差人數（附圖）
      var tot = H.pick([200, 400]);
      var diff = (tot * (45 - 20)) / 100;
      return H.mkQ(1, 'Le diagramme circulaire ci-dessous présente les boissons choisies par ' + tot + ' clients. Combien de clients ont choisi le « thé au lait » de plus que le « café » ?',
        diff + ' personnes', ['25 élèves', (tot * 0.45) + ' personnes', (tot * 0.65) + ' personnes'],
        'L\'écart est de 45% − 20% = 25%, soit une différence de ' + tot + ' × 25% = ' + diff + ' élèves.',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'Thé au lait', val: 45, txt: '45%' }, { name: 'Thé au citron', val: 25, txt: '25%' }, { name: 'Café', val: 20, txt: '20%' }, { name: 'Autres', val: 10, txt: '10%' }]) });
    },
    function () { // T08 分數型圓形圖（1/2, 1/4, 1/8...，約至最簡）
      return H.mkQ(1, 'Un diagramme circulaire est divisé en trois parties : A représente 1/2, B représente 1/3 et C le reste. Quelle fraction du diagramme représente C ? (donner la fraction irréductible)',
        '1/6', ['1/5', '2/5', '1/4'],
        '1 − 1/2 − 1/3 = 6/6 − 3/6 − 2/6 = 1/6。', { mode: 'fill' });
    },
    function () { // T09 已知圓心角與總數求該項數量（例如 72° / 360° = 1/5）
      var deg = H.pick([72, 108, 144]);
      var tot = H.pick([100, 150, 200]);
      var ans = (tot * deg) / 360;
      return H.mkQ(1, 'Dans un diagramme circulaire portant sur un total de ' + tot + ' questionnaires, « Très satisfait » correspond à un angle au centre de ' + deg + ' °. Combien de questionnaires indiquent « Très satisfait » ?',
        ans + ' questionnaires', [deg + ' questionnaires', (tot - ans) + ' questionnaires', (ans * 2) + ' questionnaires'],
        tot + ' × (' + deg + '° ÷ 360°) = ' + ans + ' questionnaires.', { mode: 'fill' });
    },
    function () { // T10 已知各類別真實數量求某類圓心角（繪製圓形圖前置步驟）
      var a = 15, b = 25, c = 20; // tot = 60 -> a: 90°, b: 150°, c: 120°
      return H.mkQ(1, 'On trace un diagramme circulaire pour 60 pots de fleurs : 15 roses, 25 tulipes et 20 chrysanthèmes. Quel angle au centre (en degrés) doit avoir le secteur « Tulipes » ?',
        '150°', ['90°', '120°', '25°'],
        '(25 ÷ 60) × 360° = 150°。', { mode: 'fill' });
    },
    function () { // T11 兩項合共佔幾分之幾
      return H.mkQ(1, 'Dans un diagramme circulaire, les contes représentent 35% et les bandes dessinées 25%. Quelle fraction du total ces deux catégories représentent-elles ensemble ? (donner la fraction irréductible)',
        '3/5', ['60/100', '2/5', '3/4'],
        '35% + 25% = 60% = 60/100 = 3/5。', { mode: 'fill' });
    },
    function () { // T12 圓形圖最適用用途
      return H.mkQ(1, 'Quelle est la fonction principale d\'un diagramme circulaire ?',
        'La proportion de chaque partie par rapport au tout (pourcentage ou fraction)',
        ['L\'évolution quotidienne de la température', 'Indiquer la taille exacte de chaque personne', 'Comparer l\'effectif total de deux écoles différentes'],
        'Dans un diagramme circulaire, le cercle entier représente le total (100%), ce qui permet de voir d\'un coup d\'œil la proportion de chaque catégorie.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 已知某扇形實際人數，反推全級【總人數】！（附圖）
      var p = 25, part = H.pick([45, 60, 75]);
      var tot = (part * 100) / p;
      return H.mkQ(2, 'D\'après le diagramme circulaire ci-dessous, il y a ' + part + ' élèves qui prennent le « métro » pour aller à l\'école. Combien y a-t-il d\'élèves au total dans ce niveau ?',
        tot + ' personnes', [(part * 3) + ' personnes', H.fmt(part * 0.25) + ' personnes', (tot + part) + ' personnes'],
        'Calcul inverse du total : le métro représente 25%, ce qui correspond à ' + part + ' élèves, donc le nombre total d\'élèves = ' + part + ' ÷ 25% = ' + tot + ' élèves !',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'À pied', val: 40, txt: '40%' }, { name: 'Métro', val: 25, txt: '25%' }, { name: 'bus', val: 20, txt: '20%' }, { name: 'Bus scolaire', val: 15, txt: '15%' }]), trap: 'Retrouver le total à partir d\'un seul secteur' });
    },
    function () { // T14 已知「A 比 B 多 X 人」，反推總人數！（名校必考！）
      var diff = H.pick([20, 30, 40]); // 45% - 25% = 20% -> tot = diff / 0.2
      var tot = diff * 5;
      return H.mkQ(2, 'Dans le diagramme circulaire ci-dessous, il y a ' + diff + ' élèves de plus qui ont choisi les « livres d\'histoires » (45%) que les « livres scientifiques » (25%). Combien d\'élèves ont été interrogés au total ?',
        tot + ' personnes', [(diff * 4) + ' personnes', (diff * 2) + ' personnes', (tot / 2) + ' personnes'],
        'Différence de pourcentage = 45% − 25% = 20%, correspondant à ' + diff + ' élèves ; total = ' + diff + ' ÷ 20% = ' + tot + ' élèves !',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'livre d\'histoires', val: 45, txt: '45%' }, { name: 'Livres scientifiques', val: 25, txt: '25%' }, { name: 'Bandes dessinées', val: 20, txt: '20%' }, { name: 'Autres', val: 10, txt: '10%' }]), trap: 'Retrouver le total à partir de la différence entre deux secteurs' });
    },
    function () { // T15 陷阱：兩個不同總數的圓形圖「不可直接用百分率比真實人數」！
      return H.mkQ(2, 'Le diagramme circulaire de l\'école A montre 60% de filles, et celui de l\'école B montre 50% de filles. ' + H.pick(H.NAMES) + ' affirme que « l\'école A compte forcément plus de filles que l\'école B ». A-t-elle raison ?',
        'Incorrect, car on ne connaît pas le nombre total d\'élèves de chaque école',
        ['Correct, car 60% est supérieur à 50%', 'Correct, car les deux diagrammes circulaires ont la même aire', 'Incorrect, l\'école B a forcément plus de filles'],
        'Piège classique ! Si l\'école A compte 100 élèves (60 filles) et l\'école B compte 500 élèves (250 filles), l\'école B a en fait plus de filles ! Sans connaître les effectifs totaux, on ne peut pas comparer les nombres réels.',
        { mode: 'mc', trap: 'Sans le total, on ne peut pas comparer des effectifs à partir des pourcentages' });
    },
    function () { // T16 半圓（50% = 180°）內含兩項，隱藏條件 50%！
      var p = H.pick([18, 22, 28, 32]), other = 50 - p;
      return H.mkQ(2, 'Un diagramme circulaire est divisé en deux demi-cercles par un diamètre : la moitié supérieure correspond entièrement à « Alimentation » (50%), et la moitié inférieure est divisée en « Transport (' + p + '%) » et « Épargne ». Quel pourcentage du total représente « Épargne » ?',
        other + '%', [(100 - p) + '%', (p + 50) + '%', (other + 10) + '%'],
        'Le diamètre coupe le cercle en deux, donc la moitié inférieure vaut 50%. Ainsi, Épargne = 50% − ' + p + '% = ' + other + '%。',
        { mode: 'fill', trap: 'Un diamètre cache une condition de 50%' });
    },
    function () { // T17 混用「分數＋百分率＋圓心角」三種標示求最後一塊！
      // 1/4 (25%) + 35% + 72° (20%) = 80% -> 餘下 20%
      return H.mkQ(2, 'Un diagramme circulaire comporte quatre parties : A représente 1/4, B représente 35%, l\'angle au centre de C mesure 72°, et D représente le reste. Quel pourcentage du total représente D ?',
        '20%', ['25%', '18%', '30%'],
        'Convertissons tout en pourcentages : A = 1/4 = 25%, C = 72° ÷ 360° = 20% ; D = 100% − 25% − 35% − 20% = 20% !',
        { mode: 'mc', trap: 'Conversion uniforme entre fractions, pourcentages et angles au centre' });
    },
    function () { // T18 已知某項人數求「另一項」人數（不問總數直接跨項求！）
      var pA = 20, pB = 35, cntA = H.pick([24, 36, 48]);
      var cntB = (cntA / pA) * pB;
      return H.mkQ(2, 'Dans un diagramme circulaire, la « natation » représente 20% et les « sports de ballon » 35%. Sachant que ' + cntA + ' élèves ont choisi la « natation », combien ont choisi les « sports de ballon » ?',
        cntB + ' personnes', [(cntA * 5) + ' personnes', (cntA + 15) + ' personnes', (cntB + 10) + ' personnes'],
        'Calculons d\'abord le total : ' + cntA + ' ÷ 20% = ' + (cntA * 5) + ' élèves ; puis les sports de ballon : ' + (cntA * 5) + ' × 35% = ' + cntB + ' élèves.',
        { mode: 'word', trap: 'Calculer l\'effectif d\'un secteur B à partir d\'un secteur A' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓形圖「支出分配」＋ 已知月薪求儲蓄金額及圓心角
      var salary = H.pick([20000, 24000, 30000]);
      var rent = 40, food = 30, misc = 15, save = 15;
      var saveAmt = (salary * save) / 100;
      return H.mkQ(3, 'Le salaire mensuel de papa est de ' + salary + ' €. Sur le diagramme circulaire de ses dépenses : le loyer représente 40%, la nourriture 30%, les frais divers 15% et le reste est épargné. Combien papa épargne-t-il chaque mois ? Quel est l\'angle au centre du secteur « Épargne » ?',
        saveAmt + ' €, 54°', [(saveAmt * 2) + ' €, 108°', saveAmt + ' €, 15°', (salary * 0.25) + ' €, 90°'],
        'L\'épargne représente 100% − 40% − 30% − 15% = 15% ; montant épargné = ' + salary + ' × 15% = ' + saveAmt + ' € ; angle au centre = 360° × 15% = 54°.',
        { mode: 'word', trap: 'Double question : montant et angle au centre' });
    },
    function () { // T20 兩校圓形圖各自給總人數，比較真實人數差距！
      var aTot = 400, aPct = 35; // 140
      var bTot = 500, bPct = 30; // 150 -> 乙校反多 10 人！
      return H.mkQ(3, 'L\'école A compte 400 élèves dont 35% portent des lunettes ; l\'école B compte 500 élèves dont 30% portent des lunettes. Quelle école compte le plus d\'élèves portant des lunettes, et de combien ?',
        'L\'école B en compte plus, de 10 élèves', ['L\'école A en compte plus, de 5 élèves', 'L\'école A en compte plus, de 20 élèves', 'Les deux écoles en ont autant'],
        'École A : 400 × 35% = 140 élèves ; École B : 500 × 30% = 150 élèves. Bien que le pourcentage de l\'école B soit plus faible, son effectif total est plus grand, elle compte donc 10 élèves de plus !',
        { mode: 'word', trap: 'Comparer des effectifs réels entre deux diagrammes circulaires' });
    }
  ];

  // =========================================================================
  // 18. MATH-P6-18-STATMIS：統計圖的選用與誤導性統計圖辨析（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-18-STATMIS'] = [
    function () { // T01 縱軸不從 0 開始造成的視覺誇大（附誤導性動態 SVG 圖！）
      return H.mkQ(1, 'Observez le diagramme en barres des ventes ci-dessous : la barre de la marque A semble beaucoup plus haute que celle de la marque B. En quoi ce graphique est-il trompeur ?',
        'L\'axe vertical ne commence pas à 0 (il commence à 90), ce qui exagère l\'écart entre les deux',
        ['Les étiquettes de valeurs ne sont pas affichées', 'Les couleurs des barres sont trop vives', 'Il y a trop peu de catégories sur l\'axe horizontal'],
        'L\'axe vertical commence à 90, ce qui fait paraître 98 et 92 (un écart réel de seulement 6) quatre fois différents visuellement !',
        { mode: 'mc', svg: H.SVG.misleadingBar(['Marque A', 'Marque B', 'Marque C'], [98, 92, 95], 90, 100, 'Satisfaction') });
    },
    function () { // T02 選用統計圖：比較 5 個班級籌款總額 → 棒形圖
      return H.mkQ(1, 'Une école souhaite comparer les montants collectés pour une œuvre caritative par les cinq classes de 6A à 6E. Quel type de graphique convient le mieux ?',
        'Diagramme en barres', ['Graphique linéaire', 'Diagramme circulaire', 'Pictogramme (ne permet pas d\'afficher des montants exacts)'],
        'Le diagramme en barres convient le mieux pour comparer clairement les valeurs exactes de différentes catégories indépendantes.', { mode: 'mc' });
    },
    function () { // T03 選用統計圖：顯示香港 1 至 12 月平均氣溫變化 → 折線圖
      return H.mkQ(1, 'L\'observatoire souhaite montrer l\'évolution de la température moyenne de janvier à décembre sur toute l\'année. Quel type de graphique convient le mieux ?',
        'Graphique linéaire', ['Diagramme circulaire', 'Diagramme en barres groupées', 'Pictogramme'],
        'Pour montrer une tendance à la hausse ou à la baisse au fil du temps, le graphique linéaire est le meilleur choix.', { mode: 'mc' });
    },
    function () { // T04 選用統計圖：展示家庭每月開支各項目所佔百分比 → 圓形圖
      return H.mkQ(1, 'Papa veut voir d\'un coup d\'œil le pourcentage de son revenu mensuel consacré au loyer, à la nourriture, au transport et à l\'épargne. Quel graphique convient le mieux ?',
        'Diagramme circulaire', ['Graphique linéaire', 'Pictogramme', 'Histogramme'],
        'Le diagramme circulaire sert spécifiquement à représenter la répartition en pourcentage de chaque partie par rapport au total de 100%.', { mode: 'mc' });
    },
    function () { // T05 選用統計圖：同時比較五個年級「男生與女生」的人數 → 複合棒形圖
      return H.mkQ(1, 'On souhaite comparer sur un même graphique le nombre de « garçons » et de « filles » participant aux activités extrascolaires de la 1re à la 6e année. Quel graphique convient le mieux ?',
        'Diagramme en barres groupées', ['Graphique linéaire simple', 'Diagramme circulaire', 'Pictogramme simple'],
        'Le diagramme en barres groupées permet d\'afficher côte à côte les données des garçons et des filles pour chaque niveau, facilitant la comparaison.', { mode: 'mc' });
    },
    function () { // T06 讀出誤導圖中的「真實差距」（不被視覺欺騙，附圖）
      var v1 = H.pick([108, 110]), v2 = H.pick([102, 104]);
      return H.mkQ(1, 'Observez le diagramme en barres ci-dessous dont l\'axe vertical commence à 100. Quelle est la différence réelle des ventes entre le magasin A et le magasin B ?',
        (v1 - v2) + ' pièces', [v1 + ' pièces', ((v1 - v2) * 3) + ' pièces', '100 articles'],
        'Ne vous laissez pas tromper par la différence de hauteur des barres ! Lisez directement les valeurs réelles : ' + v1 + ' − ' + v2 + ' = ' + (v1 - v2) + ' pièces.',
        { mode: 'fill', svg: H.SVG.misleadingBar(['Succursale A', 'Succursale B', 'Magasin C'], [v1, v2, v2 + 2], 100, 112, 'Ventes (articles)') });
    },
    function () { // T07 象形圖圖案大小不一造成的誤導
      return H.mkQ(1, 'Dans un pictogramme publicitaire, l\'icône de voiture représentant « Nos ventes » est dessinée deux fois plus grande que celle du « Concurrent », mais la légende indique simplement « Chaque voiture représente 100 véhicules ». Quel est le problème ?',
        'La taille des icônes n\'est pas uniforme, ce qui exagère visuellement les ventes de l\'entreprise par la surface',
        ['100 véhicules par voiture, c\'est trop grand', 'Il faudrait les disposer horizontalement', 'L\'icône de voiture est trop complexe'],
        'Dans un pictogramme, toutes les icônes doivent avoir exactement la même taille, sinon cela trompe le lecteur en lui faisant croire qu\'une plus grande icône représente une plus grande quantité.', { mode: 'mc' });
    },
    function () { // T08 3D 立體圓形圖的透視誤導
      return H.mkQ(1, 'Une publicité incline un diagramme circulaire en 3D et place le secteur de son propre produit tout devant. Quel effet trompeur cela produit-il ?',
        'Cela agrandit visuellement le secteur situé à l\'avant, donnant l\'impression d\'une proportion plus grande qu\'en réalité',
        ['Cela rend la somme des pourcentages supérieure à 100%', 'Cela rend les angles au centre impossibles à mesurer', 'Cela n\'induit pas du tout en erreur'],
        'La perspective 3D fait paraître le secteur au premier plan plus épais et plus grand, ce qui est souvent utilisé dans la publicité pour exagérer une part de marché.', { mode: 'mc' });
    },
    function () { // T09 橫軸時間間距不均勻（例如：2015, 2020, 2021, 2022 等距排列）
      return H.mkQ(1, 'Sur l\'axe horizontal d\'un graphique linéaire, les années « 2015, 2020, 2021, 2022 » sont espacées de façon égale. Quel est le problème ?',
        'Les intervalles de temps sur l\'axe horizontal sont irréguliers (5 ans au début, puis 1 an), ce qui fausse la pente de la courbe',
        ['Il y a trop peu d\'années pour tracer un graphique linéaire', 'Il faudrait les classer à l\'envers à partir de 2022', 'C\'est tout à fait correct, sans aucun problème'],
        'L\'axe horizontal d\'un graphique linéaire doit utiliser des intervalles de temps égaux, sinon la pente ne reflète pas fidèlement la vitesse de croissance.', { mode: 'mc' });
    },
    function () { // T10 缺少圖例／標題／單位的統計圖缺陷
      return H.mkQ(1, 'Un diagramme en barres groupées comporte des barres bleues et rouges, mais n\'a ni légende ni unité sur l\'axe vertical. Quel problème le lecteur rencontre-t-il ?',
        'Impossible de savoir ce que représentent les barres bleues et rouges ni quelle est l\'unité réelle des données',
        ['Impossible de voir quelle barre est la plus haute', 'La largeur des barres est forcément erronée', 'Impossible d\'utiliser une calculatrice'],
        'Un graphique complet doit comporter un titre, des étiquettes d\'axes (avec unités) et une légende (pour les graphiques groupés).', { mode: 'mc' });
    },
    function () { // T11 數據非常大（例如萬人級）應設「一格代表大數」棒形圖
      return H.mkQ(1, 'Pour représenter la fréquentation annuelle de cinq grands parcs d\'attractions (entre 120 000 et 480 000 visiteurs), quel choix est le plus adapté ?',
        'Un diagramme en barres où 1 graduation représente 50 000 ou 100 000 visiteurs', ['Un pictogramme où 1 icône représente 1 visiteur', 'Un diagramme en barres où 1 graduation représente 10 visiteurs', 'Un diagramme circulaire sans graduations'],
        'Lorsque les valeurs sont élevées, il faut choisir une échelle adaptée sur un diagramme en barres (par exemple, 1 graduation pour 50 000 visiteurs).', { mode: 'mc' });
    },
    function () { // T12 縱軸刻度不均（0, 10, 20, 50, 100）
      return H.mkQ(1, 'Sur un diagramme en barres, l\'axe vertical indique à intervalles réguliers de bas en haut « 0, 10, 20, 50, 100 ». Quelle est l\'erreur ?',
        'La valeur représentée par chaque graduation de l\'axe vertical n\'est pas constante (échelle irrégulière)',
        ['L\'axe vertical ne devrait pas commencer à 0', 'La valeur maximale ne devrait pas dépasser 50', 'L\'axe horizontal n\'indique pas 0'],
        'Chaque graduation régulière de l\'axe vertical doit représenter la même valeur (par exemple 20 par graduation), sinon les proportions des barres sont totalement faussées.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 計算「視覺倍數」vs「真實倍數」拆穿誇大廣告！（附圖）
      return H.mkQ(2, 'Observez le diagramme en barres ci-dessous dont l\'axe vertical commence à 80 : la barre de la marque A (96 points) est 4 fois plus haute que celle de la marque B (84 points), mais de quel pourcentage la marque A dépasse-t-elle réellement la marque B ? (arrondi à l\'unité)',
        'Environ 14% (seulement 12 points de plus en réalité)', ['300% (4 fois plus)', '400%', '12%'],
        'Piège visuel ! Hauteur des barres : 16 graduations contre 4 (soit 4 fois en apparence), mais les valeurs réelles sont 96 contre 84 : l\'écart est (96 − 84) ÷ 84 × 100% ≈ 14.3% !',
        { mode: 'mc', svg: H.SVG.misleadingBar(['Marque A', 'Marque B', 'Marque C'], [96, 84, 88], 80, 100, 'Note'), trap: 'Axe vertical tronqué : multiple visuel contre augmentation réelle' });
    },
    function () { // T14 寬度變 2 倍、高度也變 2 倍的平面圖示 → 面積變 4 倍！（誇大陷阱）
      return H.mkQ(2, 'Le bénéfice d\'une entreprise a doublé cette année par rapport à l\'an dernier. Une affiche représente le bénéfice de cette année par un sac carré dont le côté est 2 fois plus long que celui de l\'an dernier. Par combien l\'aire exagère-t-elle cette augmentation ?',
        '4 fois', ['2 fois', '3 fois', '8 fois'],
        'Si le côté est multiplié par 2, l\'aire est multipliée par 2 × 2 = 4 ! Agrandir toute l\'icône au lieu d\'augmenter le nombre d\'icônes exagère fortement le rapport.',
        { mode: 'mc', trap: 'Doubler les deux dimensions multiplie l\'aire par 4' });
    },
    function () { // T15 兩幅折線圖「縱軸比例尺不同」並列比較（高頻名校陷阱！）
      return H.mkQ(2, 'Un journal publie côte à côte les graphiques linéaires des ventes de deux magasins : pour le magasin A, 1 graduation verticale vaut 10 articles ; pour le magasin B, 1 graduation vaut 100 articles. Les deux courbes ont la même pente visuelle. Quel magasin progresse le plus vite ?',
        'Le magasin B progresse beaucoup plus vite (chaque graduation vaut 10 fois celle du magasin A)',
        ['Les deux magasins progressent exactement à la même vitesse', 'Le magasin A progresse plus vite', 'Impossible de comparer'],
        'Avant de comparer deux graphiques, vérifiez toujours l\'échelle de l\'axe vertical ! À pente égale, l\'augmentation réelle du magasin B (100 articles par graduation) est 10 fois plus grande que celle du magasin A (10 articles par graduation) !',
        { mode: 'mc', trap: 'Échelles verticales différentes : on ne peut pas comparer directement les pentes' });
    },
    function () { // T16 樣本偏頗／人數太少造成的統計誤導
      return H.mkQ(2, 'Une publicité pour un nouveau soda affirme : « 80% des habitants préfèrent notre marque ! ». En lisant les petits caractères, on découvre que seules 5 personnes ont été interrogées (dont 4 employés de l\'entreprise). Quel est le grave problème de ce sondage ?',
        'L\'échantillon est trop petit et biaisé : il ne peut pas représenter l\'ensemble de la population',
        ['4 ÷ 5 n\'est pas égal à 80%', 'On ne devrait pas exprimer le résultat en pourcentage', 'Il suffirait d\'interroger 6 personnes'],
        'Bien que 4/5 = 80% soit arithmétiquement exact, un échantillon minuscule (seulement 5 personnes) composé d\'employés de l\'entreprise manque de représentativité : c\'est une statistique trompeuse classique !',
        { mode: 'mc', trap: 'Échantillon trop petit et sondage biaisé' });
    },
    function () { // T17 圓形圖百分率總和 ≠ 100%（複選題硬畫圓形圖！）
      return H.mkQ(2, 'Résultats d\'une enquête à choix multiples sur les loisirs : lecture 60%, sport 55%, musique 45% (total 160%). Pourquoi ne peut-on pas représenter ces données par un diagramme circulaire ?',
        'Parce que les choix multiples donnent un total supérieur à 100%, alors que la somme des secteurs d\'un diagramme circulaire doit être exactement égale à 100%',
        ['Parce qu\'il n\'y a pas plus de 4 catégories', 'Parce qu\'un pourcentage ne peut pas dépasser 50%', 'Parce qu\'il faudrait d\'abord tout diviser par 2'],
        'Un diagramme circulaire ne convient qu\'aux données à choix unique dont le total vaut 100% ; pour des choix multiples, il faut utiliser un diagramme en barres !',
        { mode: 'mc', trap: 'Total supérieur à 100% (choix multiples) : impossible en diagramme circulaire' });
    },
    function () { // T18 省略「波浪斷軸符號」與正確修正方法
      return H.mkQ(2, 'Pour corriger un diagramme en barres trompeur dont l\'axe vertical commence à 50 et le rendre objectif, quelle est la méthode la plus directe ?',
        'Faire commencer l\'axe vertical à 0 avec une échelle régulière',
        ['Colorier toutes les barres de la même couleur', 'Inverser l\'axe horizontal et l\'axe vertical', 'Supprimer la barre ayant la plus petite valeur'],
        'Un diagramme en barres doit refléter fidèlement les proportions par la longueur des barres : l\'axe vertical doit commencer à 0 et avoir une graduation régulière.',
        { mode: 'mc', trap: 'Comment corriger un graphique trompeur à axe vertical tronqué' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 實戰綜合：看誤導圖反駁廣告聲稱（附圖）
      return H.mkQ(3, 'Un centre de soutien scolaire a imprimé le diagramme en barres ci-dessous avec le slogan « Après avoir utilisé notre méthode, les notes ont triplé ! ». D\'après les données réelles (82 points avant, 88 points maintenant), indique pourquoi cette publicité est trompeuse et calcule l\'augmentation réelle en points.',
        'L\'axe vertical commence à 80, ce qui exagère la hauteur visuelle ; la hausse réelle n\'est que de 6 points (environ 7.3%)',
        ['La graduation de l\'axe vertical est tout à fait correcte, la note a bien triplé', 'L\'augmentation réelle est de 24 points', 'Les intervalles de temps sur l\'axe horizontal sont erronés, la note a en réalité baissé de 6 points'],
        'La barre passe de 2 à 8 graduations, semblant 4 fois plus haute, mais c\'est un effet visuel dû à un départ à 80 ; la hausse réelle n\'est que de 88 − 82 = 6 points (6 ÷ 82 ≈ 7.3%).',
        { mode: 'word', svg: H.SVG.misleadingBar(['Avant', 'Après', 'Objectif'], [82, 88, 90], 80, 92, 'Moyenne'), trap: 'Démasquer une publicité exagérée avec les vraies données' });
    },
    function () { // T20 同時比較三種情境為每項配對最適合統計圖（全對才給分）
      return H.mkQ(3, 'Associe dans l\'ordre le graphique le plus adapté à chacune des trois enquêtes suivantes (tout juste requis) : (A) l\'évolution du nombre annuel de diplômés de l\'école sur les 10 dernières années ; (B) le pourcentage de diplômés de 6e année primaire orientés vers chaque secteur cette année ; (C) le nombre de livres empruntés par les garçons et les filles dans les quatre classes de 6e année.',
        '(A) Graphique linéaire, (B) Diagramme circulaire, (C) Diagramme en barres groupées',
        ['(A) Diagramme en barres, (B) Graphique linéaire, (C) Diagramme circulaire', '(A) Diagramme circulaire, (B) Diagramme en barres, (C) Graphique linéaire', '(A) Graphique linéaire, (B) Diagramme en barres groupées, (C) Diagramme circulaire'],
        'Évolution dans le temps → graphique linéaire ; part d\'un total en pourcentage → diagramme circulaire ; comparaison filles/garçons entre groupes → diagramme en barres groupées.',
        { mode: 'mc', trap: 'Association des trois grands types de graphiques (tout juste requis)' });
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
  B["P6"] = B["P6"] || {};
  var ADDON = {"MATH-P6-01-DECDIV":[[1,"3.63 ÷ 1.1 = ?","3.3",[],"Multipliez le dividende et le diviseur par 10 pour obtenir 36.3 ÷ 11 = 3.3. | Critère de notation : Note complète pour la bonne réponse.","fill","Déplacer la virgule décimale dans le dividende et le diviseur pour rendre le diviseur entier",null],[1,"0.07 ÷ 0.1 ÷ 0.1 = ?","7",[],"Diviser par 0.1 revient à multiplier par 10 ; 0.07 × 10 × 10 = 7. | Critère de notation : Souvent confondu avec une multiplication par 0.1 donnant 0.0007 (0 point).","fill","Diviser par 0.1 équivaut à multiplier par 10",null],[1,"7.2 ÷ 0.09 × 2 = ?","160",[],"7.2 ÷ 0.09 = 720 ÷ 9 = 80 ; 80 × 2 = 160. | Critère de notation : Note complète pour la bonne réponse.","fill","Diviser par un diviseur à deux décimales (ajouter un zéro) puis multiplier",null],[1,"57 ÷ 0.13 × 5 × 0.13 = ?","285",[],"Simplifiez d'abord ÷ 0.13 et × 0.13 : 57 × 5 = 285. | Critère de notation : Calculer 57 ÷ 0.13 directement donne un décimal infini ; utilisez la simplification pour un calcul astucieux !","fill","Réorganiser les multiplications/divisions avec leurs signes pour annuler 0.13",null],[1,"(2.37 + 2.73) × 7.77 = ? (Donnez votre réponse arrondie à 2 décimales)","39.63",[],"2.37 + 2.73 = 5.1 ; 5.1 × 7.77 = 39.627 ≈ 39.63. | Critère de notation : Doit être arrondi à 2 décimales.","fill","Additionner entre parenthèses, multiplier et arrondir à 2 décimales",null],[1,"Laquelle des expressions suivantes est la plus adaptée pour estimer la valeur de « 15.97 ÷ 4.28 » ?","16 ÷ 4",["16 ÷ 5","15 ÷ 5","17 ÷ 4"],"15.97 est proche de 16, 4.28 est proche de 4, et 16 est divisible par 4, donc 16 ÷ 4 est la meilleure estimation. | Critère de notation : Note complète pour avoir choisi 16 ÷ 4.","mc","Estimation d'une division décimale",null],[1,"Laquelle des expressions suivantes a une valeur égale à 0.78 ?","78 ÷ 100",["78 ÷ 0.1","78 ÷ 0.01","78 ÷ 10"],"78 ÷ 100 = 0.78 ; diviser par 0.1 ou 0.01 agrandit le nombre à 780 ou 7800. | Critère de notation : Note complète pour avoir choisi 78 ÷ 100.","mc","Diviser par 100 décale la virgule de 2 rangs vers la gauche",null],[1,"Un magasin de thé vend 1.8 kg de feuilles de thé pour $50.4. Quel est le prix moyen des feuilles de thé par kg ?","$28",[],"Prix moyen par kg : 50.4 ÷ 1.8 = 504 ÷ 18 = 28 (dollars)\nRéponse : Le prix moyen des feuilles de thé est de $28 par kg. | Critère de notation : Calcul en ligne complet, unité et phrase de conclusion exigés.","word","Division décimale pour trouver le prix unitaire",null],[1,"Un ruban de 4.14 m de long est découpé en morceaux de 0.23 m chacun. On peut découper au maximum ______ morceaux.","18",[],"4.14 ÷ 0.23 = 414 ÷ 23 = 18 morceaux. | Critère de notation : Note complète pour la bonne réponse.","fill","Division décimale arrondie à l'entier inférieur (nombre de morceaux de ruban)",null],[1,"Le prix initial d'une bouteille de lait de soja est de $39.8. Elle est actuellement en promotion à $7.5 de moins par bouteille. Maman paie $100 pour acheter 2 bouteilles de lait de soja en promotion. Combien de monnaie doit-on lui rendre ?","$35.4",[],"Monnaie rendue : 100 - (39.8 - 7.5) × 2 = 100 - 32.3 × 2 = 100 - 64.6 = 35.4 (dollars)\nRéponse : On doit lui rendre $35.4 de monnaie. | Critère de notation : Les parenthèses doivent être utilisées correctement dans l'expression en ligne.","word","Remise sur 2 bouteilles et calcul de la monnaie rendue",null],[2,"Le tarif du bus scolaire pour le Musée des Sciences est de $4.7 par élève. L'enseignant dispose de $147.7. Au maximum ______ élèves peuvent prendre le bus, et il restera $______.","31, 2",[],"147.7 ÷ 4.7 = 1477 ÷ 47 = 31 ... 20 (divisez le reste par 10 pour obtenir le reste réel de $2.0) ; au maximum 31 élèves peuvent prendre le bus, et il reste $2. | Critère de notation : Erreur très fréquente : oublier de diviser le reste par 10 et écrire $20 restants (0 point) !","fill","Division décimale avec mise à l'échelle du reste (combien d'élèves au maximum)",null],[2,"Siu Fong a $155.3 d'économies. Elle veut acheter une série d'encyclopédies coûtant $500. Si elle économise $8.5 chaque jour à partir de demain, combien de jours au minimum doit-elle économiser ?","41 jours",[],"Somme encore nécessaire : 500 - 155.3 = 344.7 (dollars)\nJours nécessaires : 344.7 ÷ 8.5 ≈ 40.55 (jours)\n40 jours ne suffisent pas, elle doit donc économiser au moins 41 jours.\nRéponse : Elle doit économiser pendant au moins 41 jours. | Critère de notation : Il faut arrondir à l'entier supérieur (41 jours) ; répondre 40 jours fait perdre le point de réponse.","word","Division décimale arrondie à l'entier supérieur (combien de jours au minimum)",null],[2,"Un bocal en verre rempli de perles colorées pèse 1.4 kg au total. Après avoir retiré la moitié des perles, les perles restantes et le bocal pèsent 0.8 kg au total. Les perles contenues initialement dans le bocal pesaient ______ kg, et le bocal en verre vide pèse ______ kg.","1.2, 0.2",[],"La moitié des perles retirée pèse 1.4 - 0.8 = 0.6 kg ; les perles initiales pesaient donc 0.6 × 2 = 1.2 kg ; le bocal en verre vide pèse 1.4 - 1.2 = 0.2 kg. | Critère de notation : 1 point par blanc.","fill","Remonter à partir du poids après retrait de la moitié pour trouver le poids net initial et celui du récipient",null],[2,"Convertissez 27.536 en un nombre mixte sous sa forme irréductible : ______","27 67/125",[],"0.536 = 536/1000 ; divisez le numérateur et le dénominateur par 8 (PGCD) pour obtenir 67/125, la réponse est donc 27 67/125. | Critère de notation : Retirer des points si la fraction n'est pas réduite à sa forme irréductible.","fill","Conversion décimal vers fraction : nombre à 3 décimales en nombre mixte irréductible",null],[3,"Les tarifs d'envoi d'une société de messagerie sont les suivants : $16 pour les premiers 0.5 kg, puis $4.50 par tranche supplémentaire de 0.1 kg (tout poids inférieur à 0.1 kg est compté comme 0.1 kg). M. Chan envoie un colis pesant 0.86 kg. Il doit payer $______ de frais de port.","34",[],"Poids dépassant les premiers 0.5 kg = 0.86 - 0.5 = 0.36 kg ; comme toute fraction inférieure à 0.1 kg compte pour 0.1 kg, 0.36 kg est facturé comme 0.4 kg (soit 4 unités de 0.1 kg) : 16 + 4.5 × 4 = 16 + 18 = $34 ! | Critère de notation : Ne pas arrondir à l'entier supérieur et calculer 3.6 unités donne $32.2 (0 point) ! Problème concret très fréquent aux examens.","fill","Tarif postal par paliers avec arrondi supérieur (toute fraction de 0.1 kg comptée comme 0.1 kg)",null],[3,"Le magasin A vend des masques à $120 la boîte avec l'offre « 2 achetées, 1 offerte ». Le magasin B vend les mêmes masques à $149 la boîte avec l'offre « +$1 pour 1 boîte supplémentaire ». Oncle doit acheter 6 boîtes de masques. Il choisit le magasin au prix moyen le plus bas et paie $500. On doit lui rendre $______ de monnaie.","50",[],"Comparaison pour 6 boîtes : Magasin A « 2 achetées, 1 offerte » (3 boîtes par lot à $240), 6 boîtes nécessitent 2 lots = 240 × 2 = $480 ; Magasin B « +$1 pour 1 supplémentaire » (2 boîtes pour $150), 6 boîtes nécessitent 3 lots = 150 × 3 = $450 (moins cher !). En payant $500, la monnaie rendue est de 500 - 450 = $50. | Critère de notation : Choisir le magasin A et répondre $20 de monnaie donne 0 point.","fill","Comparer deux offres promotionnelles et calculer la monnaie (2 achetées 1 offerte vs +$1 pour 1 supplémentaire)",null],[1,"3 3/5 - 1 4/5 ÷ 3/5 = ? (Donnez votre réponse sous forme irréductible)","3/5",[],"Effectuez d'abord la division : (9/5) ÷ (3/5) = 3 ; puis soustrayez : 3 3/5 - 3 = 3/5. | Critère de notation : Diviser avant de soustraire ; simplifier la réponse.","fill","Opérations sur les nombres mixtes (diviser avant de soustraire)",null],[1,"2.3 × 51 ÷ 3 = ?","39.1",[],"Calculez d'abord 51 ÷ 3 = 17, puis 2.3 × 17 = 39.1. | Critère de notation : Note complète pour la bonne réponse.","fill","Multiplication/division décimale astucieuse : diviser d'abord 51 ÷ 3 = 17",null],[1,"Pour laquelle des paires de nombres suivantes le produit est-il égal à leur Plus Petit Commun Multiple (PPCM) ?","13 et 15",["2 et 4","6 et 9","14 et 21"],"Seuls les nombres premiers entre eux (PGCD = 1) ont un produit égal à leur PPCM. 13 et 15 sont premiers entre eux, tandis que les trois autres paires ont toutes un diviseur commun supérieur à 1. | Critère de notation : Note complète pour avoir choisi 13 et 15.","mc","Le produit de nombres premiers entre eux est égal à leur PPCM",null],[2,"La hauteur recommandée d'un bureau d'étude pour enfant correspond à la moitié de la taille de l'élève. Siu Shing mesure 135.4 cm, et le bureau qu'il utilise actuellement mesure 69.5 cm de haut. Son bureau est plus haut de ______ cm que la hauteur recommandée.","1.8",[],"Hauteur recommandée = 135.4 ÷ 2 = 67.7 cm ; différence = 69.5 - 67.7 = 1.8 cm. | Critère de notation : Note complète pour la bonne réponse.","fill","Différence entre la hauteur réelle du bureau et la hauteur recommandée (moitié de la taille)",null]],"MATH-P6-02-PCT1":[[1,"(a) Convertissez 2 7/10 en pourcentage : ______ ; (b) Convertissez 24% en une fraction sous sa forme irréductible : ______.","(a) 270%; (b) 6/25",[],"(a) 2.7 × 100% = 270% ; (b) 24/100 = 6/25. | Critère de notation : 1 point par blanc ; retirer des points si (b) n'est pas simplifiée.","fill","Conversion entre nombres mixtes, pourcentages et fractions irréductibles",null],[1,"Lequel des nombres suivants a la PLUS PETITE valeur ?","0.2%",["0.02","2%","0.2"],"Convertissez tout en nombres décimaux : 0.2% = 0.002, 0.02 = 0.02, 2% = 0.02, 0.2 = 0.2 ; donc 0.2% est le plus petit. | Critère de notation : Note complète pour avoir choisi 0.2%.","mc","Comparer 0.2% avec 0.02 et 2%",null],[1,"Sachant que A = 7 19/25 et C = 779%, et que la valeur de B est comprise entre A et C, laquelle des valeurs suivantes pourrait être celle de B ?","7.77",["7.73","7.79","7.8"],"A = 7.76 et C = 7.79 ; strictement entre 7.76 et 7.79, seul 7.77 convient. | Critère de notation : Note complète pour avoir choisi 7.77.","mc","Trouver un nombre décimal entre un nombre mixte et un pourcentage",null],[1,"1.76 × 50% ÷ 3/5 = ? (Donnez votre réponse sous forme de nombre mixte irréductible)","1 7/15",[],"1.76 × 0.5 = 0.88 = 22/25 ; (22/25) × (5/3) = 22/15 = 1 7/15. | Critère de notation : La réponse doit être sous forme irréductible.","fill","Multiplication et division mixtes de décimaux, pourcentages et fractions",null],[1,"(a) 1 + 30% = ______ % ; (b) 150% de 38 vaut ______.","(a) 130; (b) 57",[],"(a) 100% + 30% = 130% ; (b) 38 × 1.5 = 57. | Critère de notation : 1 point par blanc.","fill","Additionner 1 + 30% et multiplier par un pourcentage supérieur à 100%",null]],"MATH-P6-03-PCT2":[[1,"Il y a 12 garçons et 13 filles dans la classe 6A. Les filles représentent ______ % de toute la classe.","52",[],"Nombre total d'élèves = 12 + 13 = 25 ; pourcentage de filles = (13 / 25) × 100% = 52%. | Critère de notation : Note complète pour la bonne réponse.","fill","Trouver le pourcentage d'une partie par rapport au tout (additionner d'abord le total d'élèves)",null],[1,"Ka Lam mélange 160 mL de lait de coco et 90 mL de lait de soja pour préparer un verre de lait de coco au soja. Quel pourcentage de la boisson totale représente le lait de coco ?","64%",["36%","56.25%","70%"],"Volume total de la boisson = 160 + 90 = 250 mL ; le lait de coco représente (160 / 250) × 100% = 64%. | Critère de notation : Note complète pour avoir choisi 64%.","mc","Boisson mélangée : trouver d'abord le volume total avant de calculer le pourcentage",null],[1,"Une recharge de lessive liquide a une capacité initiale de 2 L. Un format promotionnel offre 200 mL gratuits en plus. La quantité gratuite supplémentaire représente ______ % de la capacité initiale.","10",[],"2 L = 2000 mL ; pourcentage supplémentaire = (200 / 2000) × 100% = 10%. | Critère de notation : Ne pas convertir L en mL et calculer 200 ÷ 2 donne 0 point.","fill","Convertir d'abord les unités, puis trouver la quantité supplémentaire en pourcentage de l'initiale",null],[1,"Une brique de jus d'orange contient initialement 1.6 L. Après le lancement d'un format bonus contenant 25% de jus en plus, chaque brique contient désormais ______ L de jus d'orange.","2",[],"1.6 × (1 + 25%) = 1.6 × 1.25 = 2 L. | Critère de notation : Note complète pour la bonne réponse.","fill","Augmentation de 25% pour trouver la nouvelle capacité",null],[1,"Un ruban mesure 500 cm de long. 40% de sa longueur totale est utilisé pour fabriquer des fleurs et 35% de sa longueur totale est utilisé pour emballer des cadeaux. Combien de cm de ruban reste-t-il ?","125 cm",[],"Ruban restant : 500 × (1 - 40% - 35%) = 500 × 25% = 125 (cm)\nRéponse : Il reste 125 cm de ruban. | Critère de notation : Calcul en ligne complet, unité et phrase de conclusion exigés.","word","Soustraire deux pourcentages du tout pour trouver la quantité réelle restante",null],[1,"Le salaire mensuel de Mlle Lam est de $25 000. Elle dépense $12 000 chaque mois et économise tout le reste. Quel pourcentage de son salaire mensuel économise-t-elle chaque mois ?","52%",[],"Pourcentage économisé : (25000 - 12000) ÷ 25000 × 100% = 13000 ÷ 25000 × 100% = 52%\nRéponse : Elle économise 52% de son salaire mensuel chaque mois. | Critère de notation : Calculer le pourcentage dépensé (48%) à la place donne 0 point.","word","Trouver d'abord les économies restantes, puis calculer le pourcentage du salaire mensuel",null],[2,"L'enseignant a acheté cinq douzaines de tartelettes aux œufs, et les élèves en ont mangé 28. Quel pourcentage de toutes les tartelettes aux œufs a été mangé ?","46 2/3 %",["17 6/7 %","50%","53 1/3 %"],"Cinq douzaines = 12 × 5 = 60 tartelettes aux œufs ; pourcentage mangé = (28 / 60) × 100% = (7 / 15) × 100% = 140/3 % = 46 2/3 %. | Critère de notation : Note complète pour avoir choisi 46 2/3 % ; garder le pourcentage sous forme de nombre mixte irréductible.","mc","Quantité cachée « cinq douzaines » + pourcentage en nombre mixte (46 2/3 %)",null],[2,"Il y a 25 cubes rouges dans une boîte, et il y a 5 cubes bleus de moins que de cubes rouges. Le nombre de cubes rouges représente ______ % du nombre de cubes BLEUS.","125",[],"Cubes bleus = 25 - 5 = 20 ; en prenant les cubes bleus (20) comme base (dénominateur) : (25 / 20) × 100% = 125%. | Critère de notation : Prendre les cubes rouges (25) au dénominateur et répondre 80% donne 0 point.","fill","Trouver A en pourcentage de B (mettre la quantité de base B au dénominateur)",null],[2,"Papa a $1000. Il en donne 33% au grand frère et 7/20 au petit frère. La grande sœur dit : « Le petit frère reçoit plus d'argent que le grand frère. » Sa déclaration est (correcte / incorrecte) : ______, car le petit frère reçoit $______ de plus que le grand frère.","correcte, 20",[],"Le grand frère reçoit 1000 × 33% = $330 ; le petit frère reçoit 1000 × 7/20 = $350 (soit 35%) ; 350 - 330 = $20, donc sa déclaration est correcte. | Critère de notation : 1 point par blanc.","fill","Comparer un pourcentage et une fraction d'une somme et juger une affirmation",null],[2,"Dans 1 L d'une boisson mélangée, 70% est de l'eau et 15% est du jus d'orange concentré. Combien de mL d'eau y a-t-il en plus par rapport au jus d'orange concentré ?","550 mL",["55 mL","5.5 mL","75 mL"],"1 L = 1000 mL ; l'eau dépasse le jus d'orange de 1000 × (70% - 15%) = 1000 × 55% = 550 mL. | Critère de notation : Note complète pour avoir choisi 550 mL.","mc","Conversion de 1 L en mL combinée à la différence de deux pourcentages",null],[3,"Un livre compte 200 pages. Tsz Hin lit 25% de tout le livre le premier jour, et lit 40% des pages RESTANTES le deuxième jour. Il reste ______ pages non lues dans ce livre.","90",[],"Restant après le jour 1 : 200 × (1 - 25%) = 150 pages ; le jour 2 il lit 40% des pages restantes, il reste donc 150 × (1 - 40%) = 90 pages ! | Critère de notation : Beaucoup d'élèves calculent à tort 200 × (1 - 25% - 40%) = 70 pages (en ignorant « des pages restantes »), ce qui donne 0 point !","fill","Piège avancé en deux étapes : « pourcentage du reste »",null],[1,"Il y a 5000 briques de jus de pomme dans un entrepôt, dont 5% sont périmées. Quel pourcentage de toutes les briques de jus de pomme n'est PAS périmé ? ______ %.","95",[],"100% - 5% = 95% (5000 briques est une donnée superflue). | Critère de notation : Note complète pour la bonne réponse.","fill","Pourcentage non périmé (5000 briques est une donnée superflue)",null],[2,"Papa a $100. Il dépense 23 dollars et 50 cents en friandises et $37.2 en papeterie. Quel pourcentage de sa somme initiale représente l'argent restant ?","39.3%",[],"23 dollars et 50 cents = $23.5 ; argent restant = 100 - 23.5 - 37.2 = $39.3 ; pourcentage de la somme initiale = 39.3 ÷ 100 × 100% = 39.3%.\nRéponse : L'argent restant représente 39.3% de la somme initiale. | Critère de notation : Doit inclure le signe %.","word","Dollars/cents et soustraction décimale pour trouver l'argent restant en pourcentage de l'initial",null]],"MATH-P6-04-DISCOUNT":[[1,"Mlle Chan a acheté une paire de chaussures en cuir dont le prix marqué était de $800 à un prix spécial de $520. Quel pourcentage du prix marqué a-t-elle payé, et quel pourcentage de remise (de réduction) a été accordé ?","65% du prix marqué (35% de remise)",[],"520 ÷ 800 × 100% = 65% du prix marqué, ce qui correspond à une remise de 100% - 65% = 35% de réduction.\nRéponse : Les chaussures ont été vendues à 65% du prix marqué (35% de remise). | Critère de notation : Payer 65% du prix marqué équivaut à 35% de remise (ne jamais écrire 65% de remise).","word","Trouver le taux de remise (% de réduction vs % du prix marqué) à partir du prix marqué et du prix de vente",null],[1,"Lors d'une liquidation avant fermeture, une librairie vend tous ses livres avec 70% de remise (c'est-à-dire à 30% du prix marqué). Combien économise-t-on sur un livre relié dont le prix marqué est de $180 ?","$126",[],"Montant économisé (remise) : 180 × (1 - 30%) = 180 × 70% = 126 (dollars)\nRéponse : Il coûte $126 de moins. | Critère de notation : Calculer le prix de vente 180 × 30% = $54 (en lisant mal « combien en moins ») donne 0 point !","word","Trouver le montant de la remise (« combien en moins ») plutôt que le prix de vente",null],[2,"Laquelle des affichettes de promotion suivantes offre aux clients la PLUS GRANDE remise (c'est-à-dire la plus forte baisse de prix) ?","55% DE REMISE",["Vendu à 55% du prix marqué","50% DE REMISE","Moins 5%"],"Convertissez tout en pourcentage réellement payé : « Vendu à 55% du prix marqué » = payer 55% (45% de remise) ; « 55% DE REMISE » = 55% de réduction, ne payer que 45% ; « 50% DE REMISE » = payer 50% ; « Moins 5% » = payer 95%. Donc 55% DE REMISE offre la plus grande remise ! | Critère de notation : Note complète pour avoir choisi 55% DE REMISE ; piège classique de formulation sur les remises !","mc","Piège classique sur les remises : « % DE REMISE » vs « vendu à % du prix marqué »",null],[2,"Le sèche-cheveux A a un prix marqué de $220 et est vendu avec 10% de remise (90% du prix marqué). Le sèche-cheveux B a un prix marqué de $240 et est vendu avec 20% de remise (80% du prix marqué). Le sèche-cheveux ______ (A / B) a un prix de vente inférieur, et son prix de vente est de $______.","B, 192",[],"Sèche-cheveux A = 220 × 90% = $198 ; sèche-cheveux B = 240 × 80% = $192 ; le sèche-cheveux B est moins cher, avec un prix de vente de $192. | Critère de notation : Les deux blancs doivent être corrects pour obtenir les points.","fill","Comparer les prix de vente réels de deux articles aux prix marqués et remises différents",null],[3,"Un sac à main est vendu avec 30% de remise (70% de son prix marqué), ce qui est $297 moins cher que son prix marqué. Le PRIX DE VENTE de ce sac à main est de $______.","693",[],"Une remise de 30% (1 - 70% = 30%) correspond à $297 économisés ;\nPrix marqué = 297 ÷ 30% = $990 ;\nLa question demande le PRIX DE VENTE : 990 - 297 = $693 (ou 990 × 70% = $693) ! | Critère de notation : Double piège : (1) calculer à tort 297 ÷ 70% ; (2) trouver le prix marqué $990 et oublier de soustraire $297 pour obtenir le prix de vente !","fill","Classique d'examen : sachant que 30% de remise économise $297, remonter au prix de vente",null]],"MATH-P6-07-CIRCUM":[[1,"(a) Le diamètre d'un cercle est de 4 cm. Sa circonférence est de ______ cm (Prendre π = 3.14) ; (b) Une feuille ronde de papier cuisson a un rayon de 7 cm. Sa circonférence est de ______ cm (Prendre π = 22/7).","(a) 12.56; (b) 44",[],"(a) 4 × 3.14 = 12.56 cm ; (b) 7 × 2 × 22/7 = 44 cm. | Critère de notation : Utiliser impérativement la valeur de π indiquée pour chaque partie.","fill","Calculer la circonférence avec la valeur de π imposée (3.14 vs 22/7)",null],[1,"Tsz Tung écarte les branches d'un compas de 3 cm pour tracer un cercle. Quelle est la circonférence de ce cercle en cm ? (Prendre π = 3.14)","18.84 cm",["6 cm","9.42 cm","28.26 cm"],"L'écartement des branches du compas correspond au rayon r = 3 cm ; circonférence = 3 × 2 × 3.14 = 18.84 cm. | Critère de notation : Note complète pour avoir choisi 18.84 cm ; 9.42 prend à tort l'écartement pour le diamètre, et 28.26 calcule à tort l'aire.","mc","L'écartement des branches du compas est le rayon, pas le diamètre",null],[1,"Laquelle des formules suivantes concernant un cercle est CORRECTE ?","Circonférence = Rayon × 2 × π",["Rayon = Diamètre × 2","Rayon = Circonférence ÷ π","π = Diamètre ÷ Circonférence"],"Circonférence C = Diamètre × π = Rayon × 2 × π ; toutes les autres options sont inversées ou omettent × 2 / ÷ 2. | Critère de notation : Note complète pour avoir choisi Circonférence = Rayon × 2 × π.","mc","Vérification conceptuelle des formules de circonférence et de π",null],[1,"La circonférence d'une feuille circulaire de papier est de 31.4 cm. Son rayon est de ______ cm. (Prendre π = 3.14)","5",[],"Diamètre = 31.4 ÷ 3.14 = 10 cm ; rayon = 10 ÷ 2 = 5 cm. | Critère de notation : Oublier de diviser par 2 et répondre le diamètre 10 cm donne 0 point.","fill","Trouver le rayon à partir de la circonférence (penser à diviser par 2 après avoir divisé par π)",null],[1,"Une roue de vélo de 58 cm de diamètre effectue 5 tours complets sur un sol plat. Elle avance de ______ cm. (Prendre π = 3.14)","910.6",[],"Distance parcourue = 58 × 3.14 × 5 = 290 × 3.14 = 910.6 cm. | Critère de notation : Note complète pour la bonne réponse.","fill","Distance parcourue par une roue effectuant 5 tours",null],[1,"Un fil de cuivre mesure 62.8 cm de long. Combien d'anneaux circulaires en cuivre de rayon 5 cm peut-on fabriquer exactement avec ce fil ? (Prendre π = 3.14)","2 anneaux",[],"Nombre d'anneaux : 62.8 ÷ (5 × 2 × 3.14) = 62.8 ÷ 31.4 = 2 (anneaux)\nRéponse : On peut fabriquer exactement 2 anneaux circulaires en cuivre. | Critère de notation : Mettre des parenthèses lors de la division par la circonférence d'un anneau.","word","Diviser la longueur totale du fil par la circonférence d'un cercle pour trouver le nombre d'anneaux",null],[1,"Si chaque côté d'un carré (ou le rayon d'un cercle) est agrandi à 2 fois sa longueur initiale, son aire devient combien de fois son aire initiale ?","4 fois",["2 fois","6 fois","8 fois"],"L'aire est proportionnelle au carré de la longueur du côté (ou du rayon) : 2 × 2 = 4 fois. | Critère de notation : Note complète pour avoir choisi 4 fois.","mc","Doubler la longueur du côté / le rayon quadruple l'aire",null],[1,"Un trapèze a une petite base de 5 cm et une grande base de 6 cm (la hauteur du trapèze n'est pas indiquée). Quelle est l'aire de ce trapèze ?","Impossible à calculer",["5.5 cm²","11 cm²","22 cm²"],"Aire d'un trapèze = (petite base + grande base) × hauteur ÷ 2. Sans la hauteur, l'aire est impossible à calculer. | Critère de notation : Note complète pour avoir choisi Impossible à calculer ; les examens testent souvent les « données insuffisantes ».","mc","Vérification logique : l'absence de hauteur du trapèze rend l'aire impossible à calculer",null],[2,"La figure de droite est un carré contenant un triangle dont la base coïncide avec le côté inférieur du carré et dont le sommet supérieur se trouve sur le côté opposé. Sachant que l'aire du triangle est de 390 cm² et que sa hauteur est de 26 cm, quelle est la longueur du côté du carré en cm ?","30 cm",[],"La base du triangle est égale à la longueur du côté du carré : 390 × 2 ÷ 26 = 780 ÷ 26 = 30 (cm)\nRéponse : La longueur du côté du carré est de 30 cm. | Critère de notation : Oublier de multiplier par 2 et répondre 15 cm donne 0 point.","word","Remonter de l'aire du triangle inscrit pour trouver le côté du carré",{"kind":"square_with_inscribed_tri","triAreaCm2":390,"triHeightCm":26}],[1,"Le périmètre d'un carré est de 44 cm. Son aire est de ______ cm².","121",[],"Longueur du côté = 44 ÷ 4 = 11 cm ; aire = 11 × 11 = 121 cm². | Critère de notation : Note complète pour la bonne réponse.","fill","Révision : trouver l'aire d'un carré à partir de son périmètre",null],[2,"Un carré a un côté de 16 cm. Une paire de ses côtés parallèles est raccourcie à 0.25 fois sa longueur initiale (tandis que l'autre paire reste inchangée). Le périmètre du rectangle obtenu est de ______ cm.","40",[],"Paire de côtés raccourcie = 16 × 0.25 = 4 cm ; l'autre paire reste à 16 cm ; périmètre du nouveau rectangle = (16 + 4) × 2 = 40 cm. | Critère de notation : Multiplier à tort les quatre côtés par 0.25 (répondre 16 cm) donne 0 point !","fill","Nouveau périmètre après avoir raccourci une seule paire de côtés parallèles d'un carré à 0.25 fois",null]],"MATH-P6-09-CIRCAREA":[[1,"Un jardin circulaire a un diamètre de 56 m. On pose du gazon synthétique coûtant $30 par mètre carré sur tout le jardin. Combien cela coûte-t-il au total ? (Prendre π = 22/7)","$73 920",[],"Rayon = 56 ÷ 2 = 28 (m)\nAire du cercle = 28 × 28 × 22/7 = 2464 (m²)\nCoût total : 2464 × 30 = 73 920 (dollars)\nRéponse : Cela coûte $73 920 au total. | Critère de notation : Élever directement le diamètre 56 au carré (56 × 56 × 22/7) donne 0 point !","word","Formule de l'aire du cercle (diviser d'abord le diamètre par 2 pour obtenir le rayon) combinée au coût du gazon",null],[2,"Sur la figure de droite, la partie centrale est un carré de 10 cm de côté, et un quart de cercle de 10 cm de rayon est accolé aux côtés gauche et droit. L'aire totale de la figure grisée est de ______ cm². (Prendre π = 3.14)","257",[],"Deux quarts de cercle forment 1 demi-cercle : aire du demi-cercle = 10 × 10 × 3.14 ÷ 2 = 157 cm² ; aire du carré = 10 × 10 = 100 cm² ; aire totale = 100 + 157 = 257 cm². | Critère de notation : Note complète pour la bonne réponse.","fill","Aire totale d'un carré plus deux quarts de cercle (formant un demi-cercle)",{"kind":"square_plus_two_quarters_area","sideCm":10,"pi":"3.14"}],[3,"Un parterre de fleurs circulaire a un rayon de 6 m. Une allée circulaire en galets de 4 m de large est aménagée tout autour à l'extérieur du parterre (formant une couronne). L'aire de cette allée en galets est de ______ m². (Prendre π = 3.14)","200.96",[],"Rayon extérieur R = 6 + 4 = 10 m, rayon intérieur r = 6 m ;\nAire de la couronne = (10² - 6²) × 3.14 = (100 - 36) × 3.14 = 64 × 3.14 = 200.96 m² ! | Critère de notation : L'erreur la plus fréquente est de calculer (10 - 6)² × 3.14 = 50.24 (0 point) !","fill","Aire d'une couronne circulaire : π(R² - r²), PAS π(R - r)² !",{"kind":"concentric_ring_area","outerRCm":10,"innerRCm":6,"pi":"3.14"}],[3,"On découpe le plus grand cercle possible (cercle inscrit) dans un carton carré de 20 cm de côté (Prendre π = 3.14) :\n(a) L'aire totale des quatre coins restants (zone grisée) est de ______ cm² ;\n(b) Le périmètre total de la zone grisée restante est de ______ cm.","(a) 86; (b) 142.8",[],"(a) Aire du carré = 20 × 20 = 400 cm² ; rayon du cercle = 10 cm, aire du cercle = 10 × 10 × 3.14 = 314 cm² ; aire grisée = 400 - 314 = 86 cm².\n(b) Le périmètre grisé se compose des 4 côtés extérieurs du carré PLUS la circonférence intérieure : 20 × 4 + 20 × 3.14 = 80 + 62.8 = 142.8 cm ! | Critère de notation : La partie (b) est un piège classique d'examen : découper le cercle intérieur augmente le périmètre d'une circonférence complète !","fill","Carré moins cercle inscrit : aire des coins grisés et périmètre de la zone grisée",{"kind":"square_minus_circle_corners","squareSideCm":20,"pi":"3.14"}]],"MATH-P6-08-SEMIARC":[[2,"Calculez le périmètre du demi-cercle de droite (diamètre = 28 m, prendre π = 22/7) : le périmètre est de ______ m.","72",[],"Périmètre du demi-cercle = moitié de la circonférence + 1 diamètre = 28 × (22/7) ÷ 2 + 28 = 44 + 28 = 72 m ! | Critère de notation : Oublier d'ajouter le diamètre et écrire uniquement la longueur de l'arc 44 m donne 0 point ! (Règle d'or de géométrie)","fill","Piège du périmètre du demi-cercle : il faut rajouter le diamètre !",{"kind":"semicircle_perimeter","diameterM":28,"pi":"22/7"}],[2,"Calculez le périmètre d'un quart de cercle (secteur de 90°) de rayon 10 cm (Prendre π = 3.14) : le périmètre est de ______ cm.","35.7",[],"Longueur de l'arc du quart de cercle = 10 × 2 × 3.14 ÷ 4 = 15.7 cm ; il faut ajouter les deux rayons : 15.7 + 10 + 10 = 35.7 cm ! | Critère de notation : Oublier les deux rayons (15.7) ou n'ajouter qu'un seul rayon (25.7) donne 0 point.","fill","Périmètre d'un quart de cercle : il faut rajouter LES DEUX rayons !",{"kind":"quarter_circle_perimeter","radiusCm":10,"pi":"3.14"}],[2,"La figure de droite est formée d'un carré de 10 m de côté et d'un demi-cercle accolé à son côté supérieur. Le périmètre de toute la figure composée est de ______ m. (Prendre π = 3.14)","45.7",[],"Le côté commun de 10 m se trouve à l'intérieur de la figure et n'est PAS compté ! Le contour extérieur comprend l'arc semi-circulaire plus 3 côtés du carré : 10 × 3.14 ÷ 2 + 10 × 3 = 15.7 + 30 = 45.7 m. | Critère de notation : Erreur courante : compter les 4 côtés du carré (y compris la ligne de jonction interne) pour obtenir 55.7 m (0 point) !","fill","Périmètre d'un demi-cercle accolé à un carré : ne pas compter le diamètre intérieur commun !",{"kind":"semicircle_plus_square_perim","sideM":10,"pi":"3.14"}]],"MATH-P6-06-VOLWATER":[[1,"Une boîte en carton pavée mesure 30 cm de long, 25 cm de large et 10 cm de haut. Son volume est de ______ cm³, ce qui équivaut à ______ L.","7500, 7.5",[],"Volume = 30 × 25 × 10 = 7500 cm³ ; comme 1000 cm³ = 1 L, cela équivaut à 7.5 L. | Critère de notation : 1 point par blanc.","fill","Volume d'un pavé droit et conversion en litres (1000 cm³ = 1 L)",null],[1,"La figure de droite est un solide en gradins : la couche inférieure mesure 6 cm de long, 6 cm de large et 6 cm de haut ; la couche supérieure mesure 6 cm de long, 4 cm de large et 3 cm de haut. Le volume total du solide est de ______ cm³.","288",[],"Volume de la couche inférieure = 6 × 6 × 6 = 216 cm³ ; volume de la couche supérieure = 6 × 4 × 3 = 72 cm³ ; volume total = 216 + 72 = 288 cm³. | Critère de notation : Note complète pour la bonne réponse.","fill","Méthode par découpage pour trouver le volume d'un solide 3D en gradins",{"kind":"stepped_3d_volume","baseL":6,"baseW":6,"lowerH":6,"upperW":4,"upperH":3}],[1,"Un verre doseur de 1000 mL contient initialement 450 mL d'eau. Après avoir immergé complètement 2 oursons en peluche identiques dans l'eau, le niveau d'eau monte jusqu'à la graduation 790 mL. Par la méthode de déplacement d'eau, le volume de CHAQUE ourson en peluche est de ______ cm³.","170",[],"1 mL = 1 cm³ ; volume total de 2 oursons en peluche = 790 - 450 = 340 cm³ ; volume d'1 ourson = 340 ÷ 2 = 170 cm³. | Critère de notation : Oublier de diviser par 2 et répondre 340 cm³ donne 0 point.","fill","Méthode de déplacement dans un verre doseur : trouver le volume d'1 objet (penser à diviser par 2)",{"kind":"displacement_cup","maxMl":1000,"beforeMl":450,"afterMl":790,"itemCount":2,"itemName":"ourson en peluche"}],[1,"On verse 4.5 L d'eau dans un aquarium vide en forme de pavé droit de dimensions intérieures 30 cm de longueur, 20 cm de largeur et 15 cm de hauteur. La profondeur de l'eau est de ______ cm.","7.5",[],"4.5 L = 4500 cm³ ; profondeur de l'eau = 4500 ÷ (30 × 20) = 4500 ÷ 600 = 7.5 cm (la hauteur de l'aquarium de 15 cm est une donnée superflue confirmant seulement qu'il n'y a pas de débordement). | Critère de notation : Note complète pour la bonne réponse.","fill","Trouver la profondeur de l'eau à partir de l'aire de la base de l'aquarium et du volume d'eau en litres",null],[1,"Une barre de bois en forme de pavé droit de section 2 cm × 2 cm peut être découpée exactement en 56 cubes en bois, d'un volume de 8 cm³ chacun. Quelle est la longueur de cette barre de bois en cm ?","112 cm",["56 cm","98 cm","224 cm"],"Chaque cube a un volume de 8 cm³ (côté de 2 cm), donc 56 cubes ont un volume total de 56 × 8 = 448 cm³ ; longueur de la barre = 448 ÷ (2 × 2) = 112 cm (ou simplement 2 × 56 = 112 cm). | Critère de notation : Note complète pour avoir choisi 112 cm.","mc","Barre en pavé droit découpée en 56 cubes de 8 cm³ pour trouver sa longueur",{"kind":"wood_bar_cut_cubes","crossSection":[2,2],"cubeCount":56,"cubeVol":8}],[1,"Une boîte cubique en bois a un volume de 64 cm³. La longueur de son arête est de ______ cm, et l'aire totale de ses 6 faces est de ______ cm².","4, 96",[],"Comme 4 × 4 × 4 = 64, la longueur de l'arête est de 4 cm ; chaque face mesure 4 × 4 = 16 cm², donc les 6 faces ont une aire totale de 16 × 6 = 96 cm². | Critère de notation : 1 point par blanc.","fill","Trouver la longueur de l'arête à partir du volume du cube (64 = 4 × 4 × 4) et l'aire totale",null],[1,"Un solide à deux couches est construit avec des cubes unités de 1 cm³ : la couche inférieure compte 4 rangées × 3 colonnes, et la couche supérieure ne couvre que la moitié gauche de la couche inférieure avec 2 rangées × 3 colonnes. Le volume de ce solide est de ______ cm³.","18",[],"La couche inférieure compte 4 × 3 = 12 cubes, la couche supérieure compte 2 × 3 = 6 cubes, volume total = 18 cm³. | Critère de notation : Note complète pour la bonne réponse.","fill","Compter les cubes unités dans un solide 3D à deux couches",null],[1,"Les contenances de trois bouteilles d'eau sont : Bouteille P (1 1/10 L), Bouteille Q (1.18 L) et Bouteille R (4/5 L). Quelle bouteille a une contenance LA PLUS PROCHE de 1 L ? Bouteille ______.","P",[],"Écarts par rapport à 1 L : P diffère de 0.1 L, Q diffère de 0.18 L, R (0.8 L) diffère de 0.2 L ; la Bouteille P est donc la plus proche de 1 L. | Critère de notation : Note complète pour la bonne réponse.","fill","Comparer des contenances fractionnaires et décimales les plus proches de 1 L",null],[2,"Un aquarium en forme de pavé droit a une base intérieure de 15 cm de long et 12 cm de large, et contient de l'eau jusqu'à une profondeur de 10 cm. Après avoir retiré une boule de cristal complètement immergée d'un volume de 216 cm³, le niveau d'eau dans l'aquarium DESCEND À ______ cm.","8.8",[],"Baisse du niveau d'eau = 216 ÷ (15 × 12) = 216 ÷ 180 = 1.2 cm ;\nLa question demande à quelle profondeur il DESCEND : 10 - 1.2 = 8.8 cm ! | Critère de notation : Facilement confondu avec « descend de 1.2 cm » sans soustraire de 10 (0 point) !","fill","Méthode de déplacement : distinguer « descend de » et « descend à » !",null],[2,"Un aquarium de dimensions intérieures 20 cm de long, 15 cm de large et 12 cm de haut contient de l'eau jusqu'à une profondeur de 10 cm. Après avoir immergé complètement un gros bloc de fer dans l'aquarium, 250 mL d'eau débordent. Quel est le volume de ce bloc de fer en cm³ ?","850 cm³",[],"Hauteur de l'espace vide au-dessus de l'eau = 12 - 10 = 2 cm, volume de l'espace vide = 20 × 15 × 2 = 600 cm³ ;\nVolume du bloc de fer = espace vide rempli + eau débordée = 600 + 250 = 850 (cm³)\nRéponse : Le volume de ce bloc de fer est de 850 cm³. | Critère de notation : Répondre uniquement l'eau débordée 250 cm³ donne 0 point !","word","Déplacement avec débordement : volume de l'objet = espace vide + eau débordée !",null],[2,"Chacune des 6 faces d'un cube en bois porte 1 point. On colle maintenant 3 de ces cubes en ligne pour former un pavé droit. Combien de points sont visibles sur la surface extérieure du nouveau solide ? ______ points.","14",[],"3 cubes ont initialement 3 × 6 = 18 faces ; les coller en ligne crée 2 jonctions couvrant 2 × 2 = 4 faces ; points visibles = 18 - 4 = 14. | Critère de notation : Calculer 18 - 2 = 16 (chaque jonction cache 2 faces, pas 1) donne 0 point.","fill","Coller des cubes réduit le nombre de faces extérieures de 2 faces par jonction",null],[2,"Un réservoir d'eau en forme de pavé droit a une aire de base intérieure de 240 cm². Après avoir plongé plusieurs billes d'acier d'un volume de 40 cm³ chacune dans le réservoir (toutes complètement immergées sans débordement), le niveau d'eau monte de 1.5 cm. Au total, ______ billes d'acier ont été placées dans le réservoir.","9",[],"Volume d'eau déplacé = 240 × 1.5 = 360 cm³ ; nombre de billes d'acier = 360 ÷ 40 = 9. | Critère de notation : Note complète pour la bonne réponse.","fill","Remonter de la hausse du niveau d'eau pour trouver le nombre d'objets immergés",null],[3,"Une boîte en bois OUVERTE SUR LE DESSUS (sans couvercle) est fabriquée avec des planches de 2 cm d'épaisseur. Mesurée de l'extérieur, la boîte fait 34 cm de long, 24 cm de large et 17 cm de haut. Quelle est la contenance de cette boîte en bois sans couvercle en mL ?","9000 mL",[],"Dimensions intérieures : longueur intérieure = 34 - 2 × 2 = 30 cm, largeur intérieure = 24 - 2 × 2 = 20 cm ;\nComme la boîte n'a PAS DE COUVERCLE, il n'y a pas de planche en haut, il faut donc soustraire l'épaisseur UNE SEULE FOIS pour la hauteur intérieure : 17 - 2 = 15 cm !\nContenance = 30 × 20 × 15 = 9000 cm³ = 9000 mL.\nRéponse : La contenance de cette boîte en bois sans couvercle est de 9000 mL. | Critère de notation : Soustraire deux fois l'épaisseur de la hauteur (17 - 4 = 13 → 7800 mL) donne 0 point !","word","Piège critique d'examen : boîte épaisse sans couvercle (soustraire 2× l'épaisseur pour L et l, mais seulement 1× pour H !)",null],[3,"Un carton en forme de pavé droit a pour dimensions intérieures 17 cm de long, 13 cm de large et 10 cm de haut. On range des cubes en bois de 3 cm de côté à l'intérieur du carton (les cubes ne peuvent pas être coupés). On peut ranger au maximum ______ cubes en bois à l'intérieur.","60",[],"Il faut arrondir à l'entier inférieur selon chaque dimension séparément :\nEn longueur : 17 ÷ 3 = 5 cubes (il reste 2 cm, impossible d'en placer un autre) ;\nEn largeur : 13 ÷ 3 = 4 cubes (il reste 1 cm) ;\nEn hauteur : 10 ÷ 3 = 3 cubes (il reste 1 cm) ;\nNombre maximal = 5 × 4 × 3 = 60 cubes ! | Critère de notation : Diviser le grand volume par le petit volume (17 × 13 × 10) ÷ 27 ≈ 81 cubes donne 0 point !","fill","Piège critique d'examen : pour ranger des cubes, arrondir à l'entier inférieur par dimension, ne jamais diviser les volumes !",null]],"MATH-P6-10-SPEED":[[1,"Complétez ce qui suit : (a) Temps = 2 h, vitesse = 17 km/h → distance = ______ km ; (b) Distance = 96 km, vitesse = 32 km/h → temps = ______ h ; (c) Distance = 18 m, temps = 4.5 s → vitesse = ______ m/s.","(a) 34; (b) 3; (c) 4",[],"(a) 17 × 2 = 34 km ; (b) 96 ÷ 32 = 3 h ; (c) 18 ÷ 4.5 = 4 m/s. | Critère de notation : 1 point par blanc.","fill","Formule de base vitesse-distance-temps (Distance = Vitesse × Temps)",null],[1,"Laquelle des unités suivantes convient le mieux pour exprimer la vitesse d'un camion circulant sur une autoroute ?","km/h",["m/s","h/km","km/s"],"La vitesse des véhicules s'exprime en kilomètres par heure (km/h) ; la course ou la natation utilise généralement les mètres par seconde (m/s). | Critère de notation : Note complète pour avoir choisi km/h.","mc","Sens des unités courantes de vitesse pour les véhicules",null],[1,"Hei Ching a terminé une course de natation de 50 m papillon en 40 secondes. Quelle était sa vitesse moyenne en m/s ?","1.25 m/s",["0.8 m/s","1.5 m/s","2 m/s"],"Vitesse = Distance ÷ Temps = 50 ÷ 40 = 1.25 m/s. | Critère de notation : Note complète pour avoir choisi 1.25 m/s ; le distracteur 0.8 provient de 40 ÷ 50 (formule inversée !).","mc","Vitesse moyenne (50 m ÷ 40 s = 1.25 m/s)",null],[1,"Convertissez les unités de temps : (a) 0.6 heure = ______ minutes ; (b) 190 minutes = ______ heures (donnez votre réponse sous forme de nombre mixte irréductible) ; (c) 672 minutes = ______ heures (donnez votre réponse sous forme décimale).","(a) 36; (b) 3 1/6; (c) 11.2",[],"(a) 0.6 × 60 = 36 minutes ; (b) 190 ÷ 60 = 3 10/60 = 3 1/6 heures ; (c) 672 ÷ 60 = 11.2 heures. | Critère de notation : Utiliser la base 100 en (a) pour écrire 60 min ou 6 min donne 0 point.","fill","Conversion d'heures décimales et fractionnaires en minutes (base 60, pas base 100 !)",null],[1,"Le petit frère a passé 8/15 d'heure à faire ses devoirs aujourd'hui et a terminé à `5:15 p.m.` À quelle heure a-t-il commencé ses devoirs ?","4:43 p.m.",["5:47 p.m.","4:45 p.m.","4:37 p.m."],"8/15 d'heure = (8/15) × 60 = 32 minutes ; 5:15 p.m. moins 32 minutes = 4:43 p.m. | Critère de notation : Note complète pour avoir choisi 4:43 p.m.","mc","Convertir des heures fractionnaires en minutes puis remonter à l'heure de début",null],[1,"M. Chan conduit de la maison à l'école, soit une distance totale de 13 km 200 m, à une vitesse moyenne de 44 km/h. Combien d'heures dure tout le trajet ?","0.3 heure (ou 3/10 heure / 18 minutes)",[],"13 km 200 m = 13.2 km.\nTemps nécessaire : 13.2 ÷ 44 = 0.3 (heure)\nRéponse : Tout le trajet dure 0.3 heure. | Critère de notation : Ne pas convertir en 13.2 km (par ex. utiliser 13.02 ou 13200 ÷ 44) donne 0 point.","word","Convertir une distance composée (13 km 200 m) en km décimaux avant de trouver le temps",null],[1,"Sum Yuet fait du vélo du musée au parc en passant par le centre sportif (musée au centre sportif : 1.4 km ; centre sportif au parc : 2.6 km ; il existe aussi une route directe de 2.7 km entre le parc et le musée). Sa vitesse moyenne pour tout le trajet est de 16 km/h. Combien d'heures met-elle pour cette sortie à vélo ?","0.25 heure (ou 1/4 heure)",[],"2.7 km est une donnée superflue car elle n'a pas pris cette route ; distance réelle = 1.4 + 2.6 = 4 km.\nTemps mis : (1.4 + 2.6) ÷ 16 = 4 ÷ 16 = 0.25 (heure)\nRéponse : Elle met 0.25 heure au total. | Critère de notation : Ajouter la route non empruntée de 2.7 km donne 0 point.","word","Distracteur de trajet superflu : ne compter que l'itinéraire réellement parcouru",null],[1,"Un escargot rampe sur 7.1 m le long du rebord d'un pot de fleurs à une vitesse de 0.1 m/s. Il rampe pendant ______ secondes au total.","71",[],"Temps = 7.1 ÷ 0.1 = 71 secondes. | Critère de notation : Note complète pour la bonne réponse.","fill","Diviser une distance décimale par 0.1 m/s pour trouver le temps",null],[1,"Les temps mis par quatre élèves pour assembler une voiture miniature sont : Ho Ching 1 heure, Wing Hei 98 minutes, Ngo Ka 1 1/2 heure et Miu Yan 56 minutes. Quel élève a mis le plus de temps ?","Wing Hei",["Ho Ching","Ngo Ka","Miu Yan"],"Convertissez tout en minutes : Ho Ching 60 min, Wing Hei 98 min, Ngo Ka 90 min, Miu Yan 56 min ; donc Wing Hei a mis le plus de temps. | Critère de notation : Note complète pour avoir choisi Wing Hei.","mc","Comparer des durées données dans un mélange d'heures et de minutes",null],[2,"Yuen Pan et Chi Wang participent ensemble à une course de fond à des vitesses moyennes respectives de 12 km/h et 8.5 km/h. Yuen Pan termine le premier en 2 heures. À combien de km de la ligne d'arrivée se trouve Chi Wang à ce moment-là ?","7 km",["3.5 km","17 km","24 km"],"Distance totale de la course = 12 × 2 = 24 km ; après 2 heures Chi Wang a couru 8.5 × 2 = 17 km ; distance jusqu'à la ligne d'arrivée = 24 - 17 = 7 km (ou (12 - 8.5) × 2 = 7 km). | Critère de notation : Note complète pour avoir choisi 7 km ; 17 km est la distance déjà parcourue, pas la distance restante !","mc","Deux coureurs dans la même course : distance restante pour le coureur le plus lent quand le plus rapide termine",null],[2,"Étudiez le graphique de déplacement de M. Chan entre la maison et le parc : part de la maison (0 km) à 09:00 → atteint 6 km à 09:30 → reste à 6 km de 09:30 à 09:45 → arrive au parc (12 km) à 10:15 → repart du parc à 10:45 → rentre à la maison (0 km) à 11:45.\n(a) M. Chan s'est arrêté pendant ______ minutes en allant au parc ;\n(b) La vitesse moyenne de M. Chan de la maison au parc (arrêt compris) était de ______ km/h ;\n(c) La vitesse moyenne de M. Chan au retour du parc vers la maison était de ______ km/h.","(a) 15; (b) 9.6; (c) 12",[],"(a) De 09:30 à 09:45 correspond à un arrêt de 15 minutes ;\n(b) Distance totale de la maison au parc = 12 km, temps total de 09:00 à 10:15 = 1.25 heure, vitesse moyenne = 12 ÷ 1.25 = 9.6 km/h (le programme exige d'inclure le temps de pause dans le temps total pour la vitesse moyenne !) ;\n(c) Distance de retour = 12 km, temps de 10:45 à 11:45 = 1 heure, vitesse = 12 ÷ 1 = 12 km/h. | Critère de notation : Soustraire le temps de pause en (b) et diviser par 1 heure pour obtenir 12 km/h donne 0 point !","fill","Graphique de déplacement : un segment horizontal signifie une pause ; la vitesse moyenne DOIT inclure le temps de pause !",{"kind":"travel_graph","title":"Graphique de déplacement de M. Chan (Maison et Parc)","points":[["09:00",0],["09:30",6],["09:45",6],["10:15",12],["10:45",12],["11:45",0]]}],[2,"Un guépard court à une vitesse de 25 m/s, et une voiture particulière roule à une vitesse de 80 km/h. Lequel est le plus rapide ? (Guépard / Voiture particulière) ______, et la différence de distance qu'ils parcourent par heure est de ______ km.","Guépard, 10",[],"Convertissez 25 m/s en km/h : 25 m par seconde signifie qu'en 1 heure (3600 secondes) il parcourt 25 × 3600 = 90 000 m = 90 km/h ; 90 > 80, donc le guépard est plus rapide de 90 - 80 = 10 km par heure. | Critère de notation : 1 point par blanc ; le facteur de conversion rapide est × 3.6 (25 × 3.6 = 90 km/h).","fill","Conversion d'unités entre m/s et km/h pour comparer des vitesses",null],[2,"La distance de la maison à Tsing Yi est de 36 km. Si M. Luk conduit à une vitesse moyenne de 50 km/h sans s'arrêter, peut-il arriver à Tsing Yi en moins de 40 minutes ? Expliquez pourquoi.","Non, car en 40 minutes (2/3 d'heure) il peut parcourir au maximum 50 × 2/3 = 33 1/3 km, ce qui est inférieur à 36 km (ou il lui faut 36 ÷ 50 = 0.72 heure = 43.2 minutes > 40 minutes)",[],"40 minutes = 40/60 = 2/3 d'heure ; distance maximale = 50 × 2/3 = 33 1/3 km < 36 km, donc il ne peut pas. | Critère de notation : La conclusion et la justification mathématique doivent être cohérentes pour obtenir tous les points.","fill","Question ouverte à justification : « Peut-il arriver en 40 minutes ? Pourquoi ? »",null],[3,"Un cycliste va de la ville A à la ville B, distantes de 24 km. Sa vitesse en montée à l'aller est de 12 km/h, et sa vitesse en descente au retour est de 24 km/h. Quelle est sa vitesse moyenne en km/h sur L'ENSEMBLE de l'aller-retour ?","16 km/h",[],"Temps à l'aller = 24 ÷ 12 = 2 (heures) ; temps au retour = 24 ÷ 24 = 1 (heure) ;\nDistance totale aller-retour = 24 × 2 = 48 (km), temps total = 2 + 1 = 3 (heures) ;\nVitesse moyenne sur tout le trajet = 48 ÷ 3 = 16 (km/h) !\nRéponse : Sa vitesse moyenne sur l'ensemble de l'aller-retour est de 16 km/h. | Critère de notation : Piège d'examen très célèbre : faire la moyenne (12 + 24) ÷ 2 = 18 km/h donne 0 point !","word","Piège majeur d'examen : la vitesse moyenne aller-retour n'est PAS la moyenne arithmétique des deux vitesses !",null],[3,"La ville A et la ville B sont distantes de 150 km. À 9:00 a.m., un camion (vitesse 55 km/h) part de la ville A, et une voiture particulière (vitesse 70 km/h) part de la ville B au même moment, en roulant l'un vers l'autre. Ils se croiseront à ______:______ a.m.","10:12",[],"Vitesse combinée = 55 + 70 = 125 km/h ; temps pour se croiser = 150 ÷ 125 = 1.2 heure = 1 heure 12 minutes ; 9:00 a.m. + 1 heure 12 minutes = 10:12 a.m. | Critère de notation : Toutes les parties doivent être exactes ; 0.2 heure = 12 minutes (ne jamais écrire 20 minutes !).","fill","Problème de rencontre en sens inverse (distance totale ÷ somme des vitesses)",null],[1,"Wai Hung est arrivé à l'école à 7:55 a.m. et a quitté l'école à 3:30 p.m. Il est resté à l'école pendant ______ heures ______ minutes au total. (Tous les blancs doivent être corrects)","7, 35",[],"3:30 p.m. = 15:30 ; 15:30 - 07:55 = 7 heures 35 minutes. | Critère de notation : Tous les blancs doivent être corrects pour obtenir les points.","fill","Calculer la durée passée à l'école de a.m. à p.m.",null],[2,"Maman a commencé à charger son téléphone portable à 8:27 p.m. Lorsqu'elle a vérifié le téléphone à 11:03 p.m. le même jour, elle a constaté qu'il était DÉJÀ complètement chargé. Laquelle des durées suivantes POURRAIT être le temps réel nécessaire pour charger le téléphone ?","2 heures 31 minutes",["2 heures 42 minutes","3 heures 06 minutes","3 heures 24 minutes"],"De 8:27 p.m. à 11:03 p.m., il y a 2 heures 36 minutes ; comme il était déjà complètement chargé lors de la vérification, le temps réel de charge doit être ≤ 2 heures 36 minutes, donc seul 2 heures 31 minutes est possible ! | Critère de notation : Note complète pour avoir choisi 2 heures 31 minutes ; question astucieuse de raisonnement logique sur le temps !","mc","Raisonnement temporel logique : le temps réel de charge doit être inférieur ou égal au temps écoulé",null]],"MATH-P6-05-EQUATION2":[[1,"Résolvez l'équation : 5r - 10.2 = 3.3, r = ______.","2.7",[],"5r = 3.3 + 10.2 = 13.5 ; r = 13.5 ÷ 5 = 2.7. | Critère de notation : Note complète pour la bonne réponse.","fill","Équation en deux étapes avec nombres décimaux",null],[1,"Résolvez l'équation : p / 5 - 8.1 = 1.4, p = ______.","47.5",[],"p / 5 = 1.4 + 8.1 = 9.5 ; p = 9.5 × 5 = 47.5. | Critère de notation : Note complète pour la bonne réponse.","fill","Équation décimale faisant intervenir une division",null],[1,"Résolvez les équations suivantes : (a) M × 15% = 6, M = ______ ; (b) k × 120% + 6 = 66, k = ______.","(a) 40; (b) 50",[],"(a) M = 6 ÷ 0.15 = 40 ; (b) 1.2k = 60, k = 60 ÷ 1.2 = 50. | Critère de notation : 1 point par blanc.","fill","Équations en une et deux étapes avec pourcentages",null],[1,"Résolvez l'équation : (B - 100) × 70% = 350, B = ______.","600",[],"B - 100 = 350 ÷ 0.7 = 500 ; B = 500 + 100 = 600. | Critère de notation : Note complète pour la bonne réponse.","fill","Équation avec pourcentage et parenthèses",null],[1,"Résolvez l'équation : (57 - T) / 3 = 9, T = ______.","30",[],"57 - T = 9 × 3 = 27 ; T = 57 - 27 = 30. | Critère de notation : Erreur de signe fréquente donnant 57 + 27 = 84 (0 point).","fill","Équation fractionnaire où l'inconnue est le terme soustrait",null],[1,"Résolvez l'équation : 7(w + 14.5) / 5 = 28, w = ______.","5.5",[],"7(w + 14.5) = 28 × 5 = 140 ; w + 14.5 = 140 ÷ 7 = 20 ; w = 20 - 14.5 = 5.5. | Critère de notation : Note complète pour la bonne réponse.","fill","Équation fractionnaire entre parenthèses avec constante décimale",null],[1,"Résolvez l'équation : 3w - 24/25 = 45, w = ?","15.32",["15.33","15.34","16.57"],"24/25 = 0.96 ; 3w = 45 + 0.96 = 45.96 ; w = 45.96 ÷ 3 = 15.32. | Critère de notation : Note complète pour avoir choisi 15.32.","mc","Résolution d'équation avec fraction convertie en décimal (24/25 = 0.96)",null],[1,"Un lot de chaussettes contient 3 paires et coûte initialement $30 par lot. Après une remise, chaque lot est vendu $k, ce qui fait un prix moyen de $6 par paire. Laquelle des équations suivantes permet de trouver le prix de vente remisé k de chaque lot de chaussettes ?","k / 3 = 6",["30 - k = 6","3k = 6","6k = 30"],"Le prix initial de $30 est une donnée superflue ; chaque lot remisé coûte $k pour 3 paires, donc le prix moyen par paire est k / 3 = 6. | Critère de notation : Note complète pour avoir choisi k / 3 = 6.","mc","Choisir la bonne équation en ignorant le prix initial superflu",null],[1,"Chaque cahier coûte $23.5 et chaque crayon coûte $4.5. Siu Chun a acheté 1 cahier et plusieurs crayons, et a payé $50.5 au total. Combien de crayons Siu Chun a-t-il achetés ? (Résoudre obligatoirement en posant une équation)","6 crayons",[],"Soit y le nombre de crayons achetés par Siu Chun.\n23.5 + 4.5y = 50.5\n4.5y = 27\ny = 6\nRéponse : Siu Chun a acheté 6 crayons. | Critère de notation : Il faut définir une inconnue et poser une équation ; la méthode arithmétique donne 0 point.","word","Problème par équation : 1 cahier et plusieurs crayons",null],[1,"Dans un cinéma, le nombre de spectateurs masculins représente 125% du nombre de spectatrices féminines. Sachant qu'il y a 120 spectateurs masculins, combien y a-t-il de spectatrices féminines dans le cinéma ? (Résoudre obligatoirement en posant une équation)","96 personnes",[],"Soit x le nombre de spectatrices féminines dans le cinéma.\n125% x = 120\n1.25x = 120\nx = 96\nRéponse : Il y a 96 spectatrices féminines dans le cinéma. | Critère de notation : Il faut définir une inconnue et poser une équation ; calculer à tort 120 × 125% = 150 donne 0 point.","word","Équation de pourcentage inversé : les hommes représentent 125% des femmes",null],[2,"Si 2(R + 8) / 5 = 8, quelle est la valeur de « 1.5R » ?","18",["12","32","48"],"Résolvez d'abord pour R : 2(R + 8) = 40 → R + 8 = 20 → R = 12 ;\nLa question demande 1.5R = 1.5 × 12 = 18 ! | Critère de notation : Note complète pour avoir choisi 18 ; beaucoup d'élèves s'arrêtent après avoir trouvé R = 12 et choisissent 12 !","mc","Résoudre pour R puis substituer pour trouver 1.5R (piège en deux étapes !)",null],[2,"La petite sœur avait initialement Y bonbons. Elle en a donné les 2/3 à son petit frère, puis a mangé 3 des bonbons restants. Exprimez le nombre de bonbons qu'il lui reste sous la forme algébrique la plus simple : ______ bonbons.","Y / 3 - 3 (ou 1/3 Y - 3)",[],"Après en avoir donné les 2/3, il en reste 1 - 2/3 = 1/3, soit Y/3 bonbons ; après en avoir mangé 3 de plus, il reste Y/3 - 3 bonbons. | Critère de notation : Écrire 2Y/3 - 3 (utiliser la quantité donnée au lieu de la quantité restante) donne 0 point !","fill","Expression algébrique en deux étapes avec reste fractionnaire (donner 2/3 laisse 1/3 !)",null],[2,"La petite base d'un trapèze mesure 5 cm, la grande base vaut 1.5 fois la petite base, et l'aire du trapèze est de 37.5 cm². Quelle est la hauteur de ce trapèze en cm ? (Résoudre obligatoirement en posant une équation)","6 cm",[],"Grande base = 5 × 1.5 = 7.5 cm ; soit h cm la hauteur du trapèze.\n(5 + 7.5) × h ÷ 2 = 37.5\n12.5h = 75\nh = 6\nRéponse : La hauteur de ce trapèze est de 6 cm. | Critère de notation : Doit être résolu à l'aide d'une équation ; retirer des points si l'élève oublie de multiplier par 2.","word","Géométrie par équation : trouver la hauteur d'un trapèze quand la grande base vaut 1.5× la petite base",null],[2,"Siu Ming a $P. Il partage l'argent équitablement en trois parts, donne une part à son petit frère, garde deux parts pour lui-même et dépense $50 sur sa part pour acheter des fruits. Quelle expression algébrique représente la somme d'argent qu'il reste à Siu Ming ?","2P/3 - 50",["3P/2 - 50","P/3 - 50","(2P - 50)/3"],"Il garde 2/3 de P, soit $2P/3, puis soustrait $50 pour obtenir 2P/3 - 50. | Critère de notation : Note complète pour avoir choisi 2P/3 - 50.","mc","Expression algébrique pour un partage en parts et une dépense (2P/3 - 50)",null],[3,"Sachant que 67 = 7.7 + (★ / 11) ÷ (5 / 11), quelle est la valeur de ★ ?","296.5",["373.5","343.5","303"],"Simplifiez d'abord (★/11) ÷ (5/11) = ★/5 ;\n★/5 = 67 - 7.7 = 59.3 ;\n★ = 59.3 × 5 = 296.5 ! | Critère de notation : Note complète pour avoir choisi 296.5 ; simplifier le dénominateur 11 est l'étape clé.","mc","Équation mêlant décimaux et division de fractions pour trouver un symbole inconnu",null],[3,"Le chiffre d'affaires d'un magasin de jouets cette année a augmenté de 25% par rapport à l'année dernière. Son chiffre d'affaires cette année est de $150 000. Quel était son chiffre d'affaires l'année dernière ? (Résoudre obligatoirement en posant une équation)","$120 000",[],"Soit $x le chiffre d'affaires de l'année dernière.\nx × (1 + 25%) = 150 000\n1.25x = 150 000\nx = 120 000\nRéponse : Son chiffre d'affaires l'année dernière était de $120 000. | Critère de notation : Calculer à tort 150 000 × (1 - 25%) = $112 500 donne 0 point !","word","Augmentation en pourcentage inversée par équation en regroupant les termes semblables (x + 25%x = 1.25x)",null],[1,"Résolvez l'équation : 1.8E + 1.2 = 10.2, E = ______.","5",[],"1.8E = 10.2 - 1.2 = 9 ; E = 9 ÷ 1.8 = 5. Vérification : 1.8 × 5 + 1.2 = 9 + 1.2 = 10.2. | Critère de notation : Note complète pour la bonne réponse.","fill","Résoudre une équation décimale en deux étapes et vérifier",null]],"MATH-P6-15-AVERAGE":[[1,"(a) Calculez la moyenne de 33, 34, 35, 36 et 37 : ______ ; (b) Calculez la moyenne de 24, 26, 28 et 30 : ______.","(a) 35; (b) 27",[],"La moyenne d'une suite arithmétique est égale à (premier + dernier) ÷ 2 : (a) (33 + 37) ÷ 2 = 35 ; (b) (24 + 30) ÷ 2 = 27. | Critère de notation : 1 point par blanc.","fill","Moyenne rapide de nombres régulièrement espacés (la valeur centrale est la moyenne)",null],[2,"(a) Calculez la moyenne de 11, 17, 12, 0, 14 et 6 : ______ ; (b) Calculez la moyenne de 86, 90, 0 et 76 : ______.","(a) 10; (b) 63",[],"(a) Il y a 6 nombres (0 DOIT être compté !) : (11 + 17 + 12 + 0 + 14 + 6) ÷ 6 = 60 ÷ 6 = 10 ;\n(b) Il y a 4 nombres : (86 + 90 + 0 + 76) ÷ 4 = 252 ÷ 4 = 63. | Critère de notation : Omettre 0 dans le décompte (diviser par 5 ou par 3) donne 0 point !","fill","Règle d'or sur la moyenne : « 0 » DOIT être inclus dans l'effectif total (dénominateur) !",null],[1,"Calculez la moyenne des six nombres suivants : 22, 0, 5.5, 5.5, 9, 9. La moyenne est de ______.","8.5",[],"Somme = 22 + 0 + 5.5 + 5.5 + 9 + 9 = 51 ; moyenne = 51 ÷ 6 = 8.5. | Critère de notation : Ignorer 0 et diviser par 5 donne 10.2 (0 point).","fill","Moyenne de nombres décimaux en incluant 0 au dénominateur",null],[1,"La note moyenne de Siu Ling sur cinq dictées d'anglais est de 89 points. Ses notes aux quatre premières dictées sont 82, 95, 92 et 86. Combien de points a-t-elle obtenus à sa cinquième dictée ?","90 points",[],"Note de la cinquième dictée : 89 × 5 - (82 + 95 + 92 + 86) = 445 - 355 = 90 (points)\nRéponse : Elle a obtenu 90 points à sa cinquième dictée. | Critère de notation : Calcul en ligne complet, étapes et phrase de conclusion exigés.","word","Trouver la cinquième note connaissant la moyenne de cinq notes et les quatre premières notes",null],[1,"Il y a 3765 personnes âgées dans un quartier, et leur âge moyen est de 65 ans. En supposant que ces 3765 résidents vivent toujours dans le quartier un an plus tard, comment évoluera leur âge moyen ?","Augmente de 1 an",["Reste inchangé","Diminue de 1 an","Impossible à calculer"],"Chacun vieillit de 1 an, donc ajouter 1 à chaque donnée augmente la moyenne de 1 an (pour atteindre 66 ans), quel que soit l'effectif total 3765. | Critère de notation : Note complète pour avoir choisi Augmente de 1 an.","mc","Propriété de translation de la moyenne (ajouter 1 à toutes les valeurs ajoute 1 à la moyenne)",null],[2,"La taille moyenne de six élèves est de 170 cm. Les tailles de cinq d'entre eux sont 150 cm, 165 cm, 165 cm, 175 cm et 175 cm. Quelle est la différence de taille en cm entre le plus grand et le plus petit de ces six élèves ?","40 cm",[],"Taille du 6e élève = 170 × 6 - (150 + 165 + 165 + 175 + 175) = 1020 - 830 = 190 (cm) (le plus grand !)\nDifférence entre le plus grand et le plus petit : 190 - 150 = 40 (cm)\nRéponse : La différence de taille entre le plus grand et le plus petit élève est de 40 cm. | Critère de notation : Après avoir trouvé la taille du 6e élève (190 cm), ne pas oublier de soustraire le plus petit (150 cm) !","word","Trouver la taille du 6e élève puis calculer l'étendue (le plus grand moins le plus petit)",null],[2,"La moyenne de 9 nombres est 1.5. Trois des nombres valent tous 2, quatre autres nombres valent tous 1.2, et un nombre vaut 0. Le dernier nombre restant vaut ______.","2.7",[],"Somme des 9 nombres = 1.5 × 9 = 13.5 ; somme des 8 nombres connus = 2 × 3 + 1.2 × 4 + 0 = 6 + 4.8 = 10.8 ; nombre restant = 13.5 - 10.8 = 2.7. | Critère de notation : Note complète pour la bonne réponse.","fill","Soustraire la somme de 8 nombres regroupés (y compris 0) du total des 9 nombres pour trouver le dernier",null],[2,"La dépense quotidienne moyenne du grand frère du lundi au vendredi est de $85. Il a dépensé $55 le lundi, $79 le mercredi et $205 le vendredi, et sa dépense du jeudi était de $12 supérieure à celle du mardi.\n(a) Sa dépense du mardi était de $______ ; (b) Sa dépense du jeudi était de $______.","(a) 37; (b) 49",[],"Dépense totale sur 5 jours = 85 × 5 = $425 ; Mardi + Jeudi = 425 - (55 + 79 + 205) = $86 ;\nMéthode somme-et-différence : Mardi = (86 - 12) ÷ 2 = $37 ; Jeudi = 37 + 12 = $49. | Critère de notation : 1 point par blanc.","fill","Utiliser la moyenne sur 5 jours et la condition somme-différence (jeudi vaut $12 de plus que mardi) pour trouver les deux jours",null],[2,"L'argent de poche de six amis est le suivant : Siu Ming $35, Siu Mei $50, Siu Keung $43, Tai Keung $27, Ah Wai $38 et Siu Wah (inconnu). Si l'argent de poche moyen des six amis est SUPÉRIEUR à $43 et INFÉRIEUR à $50, combien d'argent de poche Siu Wah pourrait-il avoir ?","$79",["$52","$115","$150"],"Somme des 5 amis connus = 35 + 50 + 43 + 27 + 38 = $193 ;\nLe total pour les 6 doit être compris entre 43 × 6 = $258 et 50 × 6 = $300 ;\nSiu Wah doit avoir entre 258 - 193 = $65 et 300 - 193 = $107, donc seul $79 convient ! | Critère de notation : Note complète pour avoir choisi $79.","mc","Remonter d'un intervalle de moyenne (entre $43 et $50) pour trouver la 6e valeur possible",null],[1,"Les notes d'un contrôle de sept élèves sont : 50, 63, 72, 41, 59, 0 et 33. Calculez la note moyenne de ces sept élèves (donnez votre réponse sous forme de nombre mixte irréductible) : ______ points.","45 3/7",[],"Total des points = 50 + 63 + 72 + 41 + 59 + 0 + 33 = 318 ; divisez par 7 (il faut compter 0 point !) : 318 ÷ 7 = 45 3/7 points. | Critère de notation : Omettre 0 et diviser par 6 pour obtenir 53 points donne 0 point !","fill","Moyenne décimale non exacte exprimée sous forme de nombre mixte irréductible (en incluant 0)",null],[3,"Il y a 42 membres dans une chorale, et leur âge moyen global est de 12.4 ans. Sachant qu'il y a 30 garçons dont l'âge moyen est de 12 ans, quel est l'âge moyen des filles ?","13.4 ans",[],"Âge total de tous les membres = 12.4 × 42 = 520.8 (ans) ;\nÂge total des garçons = 12 × 30 = 360 (ans) ;\nNombre de filles = 42 - 30 = 12 ;\nÂge moyen des filles = (520.8 - 360) ÷ 12 = 160.8 ÷ 12 = 13.4 (ans)\nRéponse : L'âge moyen des filles est de 13.4 ans. | Critère de notation : Ne jamais calculer 12.4 × 2 - 12 = 12.8 (en ignorant les effectifs inégaux !), 0 point !","word","Moyenne pondérée avancée : trouver l'âge moyen des filles à partir de la moyenne globale et de celle des garçons",null],[3,"Le revenu mensuel de papa de janvier à juin était de : $30 050, $21 670, $22 690, $15 730, $30 000 et $42 000. Pour porter le revenu mensuel moyen du premier semestre à $30 000 (en laissant les cinq autres mois inchangés), le revenu d'avril doit être modifié pour passer à $______.","33 590",[],"Revenu total visé sur 6 mois = 30 000 × 6 = $180 000 ; somme des cinq autres mois = 30050 + 21670 + 22690 + 30000 + 42000 = $146 410 ;\nLe revenu d'avril doit passer à 180 000 - 146 410 = $33 590. | Critère de notation : Notez qu'on demande « modifié pour passer à » et non « augmenté de » (une augmentation serait de $17 860).","fill","Remonter de la moyenne visée ($30 000) pour ajuster le revenu d'un seul mois",null],[2,"Une pâtisserie vend une demi-douzaine de tartelettes aux œufs pour $25.20, et chaque tartelette aux fruits pour $12.80.\n(a) En moyenne, chaque tartelette aux œufs coûte $______ de moins que chaque tartelette aux fruits ;\n(b) Aujourd'hui, les tartelettes aux fruits bénéficient d'une offre « 3 achetées, 1 offerte ». Maman veut 8 tartelettes aux fruits et paie $100. On doit lui rendre $______ de monnaie.","(a) 8.6; (b) 23.2",[],"(a) Une demi-douzaine = 6 tartelettes, donc chaque tartelette aux œufs coûte 25.2 ÷ 6 = $4.2 ; moins chère de 12.8 - 4.2 = $8.6.\n(b) « 3 achetées, 1 offerte » (4 tartelettes par lot, on paie pour 3), donc 8 tartelettes nécessitent 2 lots, en payant pour 6 tartelettes : 12.8 × 6 = $76.8 ; monnaie = 100 - 76.8 = $23.2. | Critère de notation : 1 point par blanc.","fill","Prix unitaire à partir d'une demi-douzaine + calcul de monnaie avec « 3 achetées, 1 offerte »",null]],"MATH-P6-17-PIECHART":[[1,"D'après le diagramme circulaire montrant la « Couleur de fond de panneau d'affichage préférée des 120 élèves du niveau » : Rouge 30%, Bleu 25%, Jaune 20%, Vert 20%, Autres 5%.\n(a) ______ élèves ont choisi Rouge ;\n(b) ______ élèves de plus ont choisi Bleu plutôt qu'Autres.","(a) 36; (b) 24",[],"(a) 120 × 30% = 36 élèves ; (b) 120 × (25% - 5%) = 120 × 20% = 24 élèves. | Critère de notation : 1 point par blanc.","fill","Multiplier les pourcentages d'un diagramme circulaire par le nombre total d'élèves",{"kind":"pie_chart","title":"Couleur de fond de panneau d'affichage préférée (120 élèves)","total":120,"slices":[{"label":"Rouge","pct":30},{"label":"Bleu","pct":25},{"label":"Jaune","pct":20},{"label":"Vert","pct":20},{"label":"Autres","pct":5}]}],[2,"Étudiez le diagramme circulaire montrant « Comment 180 élèves se rendent à l'école » (indiqué avec les angles au centre) : Métro 144°, Bus 90°, Bus scolaire 72°, À pied 54°.\n(a) Les élèves qui prennent le Métro représentent ______ % de tous les élèves ;\n(b) ______ élèves prennent le Bus scolaire.","(a) 40; (b) 36",[],"(a) (144° / 360°) × 100% = 40% ; (b) 180 × (72° / 360°) = 180 × 1/5 = 36 élèves. | Critère de notation : 1 point par blanc.","fill","Trouver les pourcentages et effectifs à partir des angles au centre (360°) d'un diagramme circulaire",{"kind":"pie_chart_angles","title":"Comment les élèves se rendent à l'école","total":180,"slices":[{"label":"Métro","deg":144},{"label":"Bus","deg":90},{"label":"Bus scolaire","deg":72},{"label":"À pied","deg":54}]}]],"MATH-P6-16-LINEDESC":[[1,"D'après le diagramme en courbe de la « Consommation mensuelle d'électricité de la famille Tang sur les 6 derniers mois » (axe vertical : 1 grande graduation = 50 unités, divisée en 5 petites graduations) : Jan 240, Fév 210, Mar 210, Avr 260, Mai 320, Juin 380 unités.\n(a) Chaque petite graduation sur l'axe vertical représente ______ unités ;\n(b) La consommation d'électricité était identique en ______ et en ______ ;\n(c) La plus forte augmentation entre deux mois consécutifs a eu lieu de ______ à ______ (une hausse de ______ unités).","(a) 10; (b) Fév, Mar; (c) Avr à Mai (ou Mai à Juin, les deux 60 unités)",[],"(a) 50 ÷ 5 = 10 unités ; (b) Fév et Mar ont tous deux 210 unités (segment horizontal) ; (c) Avr→Mai et Mai→Juin ont tous deux augmenté de 60 unités (la plus forte hausse). | Critère de notation : (a) 1 point ; (b) les deux exacts 1 point ; (c) accepter Avr à Mai ou Mai à Juin avec 60 unités.","fill","Lire les graduations principales/secondaires et les tendances sur un diagramme en courbe",{"kind":"line_chart","title":"Consommation mensuelle d'électricité de la famille Tang (unités)","majorStep":50,"minorStep":10,"items":[{"label":"Jan","value":240},{"label":"Fév","value":210},{"label":"Mar","value":210},{"label":"Avr","value":260},{"label":"Mai","value":320},{"label":"Juin","value":380}]}],[1,"D'après le diagramme en courbe de la « Consommation de baguettes jetables du restaurant au second semestre » (unité : milliers de paires) : Juil 28, Août 32, Sep 26, Oct 38, Nov 20, Déc 16.\n(a) Le restaurant a utilisé ______ paires de baguettes jetables au total au second semestre ;\n(b) La consommation d'octobre représentait ______ de la consommation totale du second semestre (donnez votre réponse sous forme de fraction irréductible).","(a) 160 000; (b) 19/80",[],"(a) (28 + 32 + 26 + 38 + 20 + 16) × 1000 = 160 000 paires ; (b) 38/160 = 19/80. | Critère de notation : Oublier de multiplier par « milliers de paires » en (a) et écrire 160 donne 0 point !","fill","Diagramme en courbe avec grande unité d'échelle (milliers de paires) : somme totale et fraction irréductible",{"kind":"line_chart","title":"Consommation de baguettes jetables du restaurant (milliers de paires)","majorStep":10,"minorStep":2,"items":[{"label":"Juil","value":28},{"label":"Août","value":32},{"label":"Sep","value":26},{"label":"Oct","value":38},{"label":"Nov","value":20},{"label":"Déc","value":16}]}],[1,"L'année dernière, un éditeur a publié des livres dans diverses matières : Chinois 8000 exemplaires, Anglais 6500 exemplaires, Musique 2000 exemplaires, Informatique 4500 exemplaires.\n(a) Le nombre de livres de Musique publiés l'année dernière représentait ______ % du nombre de livres de Chinois ;\n(b) Au premier semestre de cette année, le nombre de livres de Mathématiques publiés représentait 40% des livres d'Anglais de l'année dernière, soit ______ exemplaires.","(a) 25; (b) 2600",[],"(a) 2000 ÷ 8000 × 100% = 25% ; (b) 6500 × 40% = 2600 exemplaires. | Critère de notation : 1 point par blanc.","fill","Données d'un graphique statistique combinées à des calculs de pourcentage",null],[1,"La semaine dernière, un restaurant de fondue chinoise a vendu les ingrédients suivants : Viande 944 assiettes, Boulettes de viande 632 assiettes, Légumes 698 assiettes, Raviolis 377 assiettes. Arrondissez d'abord chaque chiffre à la CENTAINE la plus proche : Légumes ≈ ______ assiettes, Raviolis ≈ ______ assiettes.","700, 400",[],"698 a pour chiffre des dizaines 9, il s'arrondit donc à 700 ; 377 a pour chiffre des dizaines 7, il s'arrondit donc à 400. | Critère de notation : 1 point par blanc.","fill","Arrondir des données statistiques à la centaine la plus proche",null]],"MATH-P6-11-PROTRACTOR":[[1,"1 angle plein = ______ ° = ______ angles plats = ______ angles droits.","360, 2, 4",[],"Angle plein = 360°, angle plat = 180°, angle droit = 90° ; 360 ÷ 180 = 2, 360 ÷ 90 = 4. | Critère de notation : 1 point par blanc.","fill","Relation entre angle plein, angle plat et angle droit",null],[1,"Laquelle des mesures d'angle suivantes correspond à un ANGLE RENTRANT ?","245°",["90°","175°","180°"],"Un angle rentrant est supérieur à 180° et inférieur à 360° (180° est un angle plat ; 175° est un angle obtus), donc 245° est un angle rentrant. | Critère de notation : Note complète pour avoir choisi 245°.","mc","Définition d'un angle rentrant (entre 180° et 360°)",null],[1,"À l'aide d'un rapporteur, l'angle obtus intérieur PQR est mesuré à 115°. Quelle est la mesure de l'ANGLE RENTRANT PQR ? ______ °.","245",[],"Angle rentrant PQR = 360° - 115° = 245°. | Critère de notation : Écrire l'angle intérieur 115° donne 0 point.","fill","Méthode astucieuse pour mesurer un angle rentrant : 360° moins l'angle intérieur",{"kind":"reflex_angle_measure","innerDeg":115,"reflexDeg":245,"label":"PQR"}],[1,"Cheuk On fait face au sud-est. Après avoir tourné de 270° vers sa gauche, il fera face au ______.","sud-ouest",[],"Tourner de 270° vers la gauche (sens antihoraire) revient à tourner de 90° vers la droite (sens horaire) ; tourner de 90° dans le sens horaire depuis le sud-est donne le sud-ouest. | Critère de notation : Note complète pour la bonne réponse.","fill","Tourner de 270° à gauche (sens antihoraire) équivaut à tourner de 90° à droite (sens horaire)",null]],"MATH-P6-14-ROTSYM":[[1,"(a) Un pentagone régulier possède ______ axes de symétrie ; (b) Un hexagone régulier possède ______ axes de symétrie ; (c) Un cercle possède ______ axes de symétrie.","(a) 5; (b) 6; (c) une infinité",[],"Un polygone régulier à n côtés possède n axes de symétrie ; toute droite passant par le centre d'un cercle est un axe de symétrie, donc un cercle en possède une infinité. | Critère de notation : 1 point par blanc.","fill","Nombre d'axes de symétrie des polygones réguliers et des cercles",null],[2,"À l'intérieur d'un rectangle, une ligne courbe est tracée du coin inférieur gauche au coin supérieur droit, divisant le rectangle en une région supérieure gauche X et une région inférieure droite Y. Laquelle des affirmations suivantes est exacte ?","X et Y ont le même périmètre",["Le périmètre de X est plus court que celui de Y","Le périmètre de X est plus long que celui de Y","Impossible à comparer"],"Périmètre de X = 1 longueur + 1 largeur + la courbe commune ; Périmètre de Y = 1 longueur + 1 largeur + exactement la même courbe commune ! Donc X et Y ont des périmètres égaux (même si leurs aires diffèrent). | Critère de notation : Note complète pour avoir choisi X et Y ont le même périmètre ; les élèves sont souvent trompés visuellement par les aires différentes !","mc","Rectangle divisé par une courbe du coin inférieur gauche au coin supérieur droit : X et Y ont des périmètres égaux !",{"kind":"rect_split_curve_perim","parts":["X","Y"]}]],"MATH-P6-13-CROSSSEC":[[1,"Dans un prisme hexagonal, le nombre d'arêtes est égal à ______ fois le nombre de sommets (donnez votre réponse sous forme décimale ou fractionnaire).","1.5 (ou 1 1/2)",[],"Un prisme hexagonal possède 18 arêtes et 12 sommets ; 18 ÷ 12 = 1.5 fois (pour tout prisme à n côtés, 3n ÷ 2n = 1.5 fois !). | Critère de notation : Note complète pour la bonne réponse.","fill","Rapport entre arêtes et sommets dans un prisme hexagonal (18 ÷ 12 = 1.5 fois)",null],[1,"Quel solide 3D possède exactement 10 faces, 18 arêtes et 10 sommets ? Une ______.","pyramide ennéagonale",[],"Nombre de sommets = nombre de faces = 10, il s'agit donc d'une pyramide à (10 - 1) = 9 côtés (pyramide ennéagonale) ; vérification des arêtes = 2 × 9 = 18, ce qui correspond. | Critère de notation : Doit indiquer clairement « pyramide ennéagonale » (ou « pyramide à 9 côtés »).","fill","Identifier une pyramide ennéagonale à partir de 10 faces, 18 arêtes et 10 sommets",null],[1,"Un cylindre possède ______ faces au total, dont ______ faces planes et ______ surface courbe.","3, 2, 1",[],"Un cylindre possède 2 faces planes circulaires (haut et bas) et 1 surface latérale courbe, soit 3 faces au total. | Critère de notation : 1 point par blanc.","fill","Faces d'un cylindre (2 faces planes + 1 surface courbe = 3 faces)",null],[2,"Selon le programme de mathématiques de Hong Kong, un cube est un cas particulier de pavé droit. Par conséquent, un pavé droit peut avoir AU MAXIMUM ______ faces carrées ; si le pavé droit n'est PAS un cube, il peut avoir au maximum ______ faces carrées.","6, 2",[],"Comme un cube est un pavé droit particulier, un pavé droit peut avoir jusqu'à 6 faces carrées ; s'il n'est pas un cube, une paire de faces opposées peut être carrée (2 faces), tandis que les 4 autres faces latérales doivent être des rectangles non carrés. | Critère de notation : 1 point par blanc.","fill","Définition inclusive de HK : un cube est un pavé droit, donc un pavé droit a au plus 6 faces carrées !",null],[2,"On démonte un modèle de prisme triangulaire (6 billes en plastique, 9 bâtonnets) et un modèle de pyramide à base carrée (5 billes en plastique, 8 bâtonnets). On réunit le matériel pour construire une pyramide octogonale. À la fin, il restera ______ billes en plastique et ______ bâtonnet(s).","2, 1",[],"Matériel total : 6 + 5 = 11 billes, 9 + 8 = 17 bâtonnets ;\nUne pyramide octogonale nécessite 8 + 1 = 9 billes et 8 × 2 = 16 bâtonnets ;\nRestes : 11 - 9 = 2 billes et 17 - 16 = 1 bâtonnet. | Critère de notation : 1 point par blanc.","fill","Démonter deux maquettes 3D (prisme triangulaire + pyramide à base carrée) pour construire une pyramide octogonale",null],[3,"Un patron de cube « 1-4-1 » (4 carrés en largeur, 3 carrés en hauteur) doit être découpé dans une feuille de carton rectangulaire de 1 m de long et 60 cm de large. Quelle est la longueur maximale possible en cm de l'arête du cube plié à partir de ce patron ? ______ cm.","20",[],"1 m = 100 cm ;\nEn plaçant 4 carrés dans la longueur : chaque carré mesure au plus 100 ÷ 4 = 25 cm ;\nEn plaçant 3 carrés dans la largeur : chaque carré mesure au plus 60 ÷ 3 = 20 cm ;\nLes deux contraintes de longueur et de largeur doivent être respectées, on prend donc la plus petite valeur : 20 cm ! | Critère de notation : Ne vérifier que la longueur 100 ÷ 4 = 25 cm (largeur 3 × 25 = 75 > 60 dépasse la feuille !) donne 0 point !","fill","Problème avancé de découpage : patron de cube 1-4-1 dans une feuille de 1 m × 60 cm contraint dans les deux dimensions",{"kind":"paper_cut_cube_net","paperLenCm":100,"paperWidCm":60,"netCols":4,"netRows":3}],[3,"Choisissez 6 cartes parmi les cartes numériques « 5, 6, 9, 1, 7, 3, 8 » pour former le PLUS GRAND nombre à 6 chiffres DIVISIBLE PAR 6 : ______","987 516",[],"Somme des 7 cartes = 5 + 6 + 9 + 1 + 7 + 3 + 8 = 39 (un multiple de 3). Pour rester divisible par 3 après avoir écarté 1 carte, il faut écarter un multiple de 3 (3, 6 ou 9). Pour maximiser le nombre, écartez le plus petit, « 3 », ce qui laisse 9, 8, 7, 6, 5, 1 (somme des chiffres 36). Placez le plus petit chiffre pair 6 aux unités pour être divisible par 2, et rangez le reste par ordre décroissant pour obtenir 987 516 ! | Critère de notation : Vérifié par recherche exhaustive de permutations comme l'unique maximum 987 516.","fill","Choisir 6 cartes sur 7 pour former le plus grand nombre à 6 chiffres divisible par 6 (divisible à la fois par 2 et par 3)",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P6"][tid] = B["P6"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P6"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "fr") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
