(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['fr']=r.LM_MATH_BANKS_BY_LANG['fr']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 4 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
        '<text x="130" y="122" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Longueur ' + L + ' ' + u + '</text>' +
        '<text x="38" y="68" text-anchor="end" font-size="11.5" font-weight="800" fill="#0F172A">' + W + ' ' + u + '</text>' +
        '<text x="130" y="74" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369A1">Largeur de l\'encoche : ' + notchW + ' ' + u + '</text>' +
        '<text x="105" y="45" font-size="10.5" font-weight="800" fill="#DC2626">Profondeur : ' + notchD + ' ' + u + '</text>' +
      '</svg>';
    },

    // 4. 3x3 八方向地圖（items: { NW, N, NE, W, C, E, SW, S, SE }，附正北方向標）
    compassGrid: function (items) {
      var order = [
        [items.NW || '', items.N || '', items.NE || ''],
        [items.W || '', items.C || 'Centre', items.E || ''],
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
        '<text x="264" y="14" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">Nord</text>';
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Quantité') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['fr'];
  B.P4 = B.P4 || {};

  function lcm(a, b) { return Math.round((a * b) / H.gcd(a, b)); }

  // =========================================================================
  // 01. MATH-P4-01-MUL2D：兩位數乘兩／三位數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-01-MUL2D'] = [
    function () { // T01 兩位數 × 整十數
      var a = H.ri(23, 79), b = H.ri(2, 9) * 10, ans = a * b;
      return H.mkQ(1, 'Calcule : ' + a + ' × ' + b + ' =',
        String(ans), [String(ans / 10), String(ans + b), String(ans - a)],
        'Calcule d\'abord ' + a + ' × ' + (b / 10) + ' = ' + (a * b / 10) + ', puis on ajoute un 0 à la fin du produit, ce qui donne ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數 × 兩位數（基本直式）
      var a = H.ri(21, 59), b = H.ri(13, 38);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      var ans = a * b;
      return H.mkQ(1, 'Calcule : ' + a + ' × ' + b + ' =',
        String(ans), [String(a * (b % 10) + a * Math.floor(b / 10)), String(ans + 10), String(ans - 10)],
        'Décomposition en multiplication posée : ' + a + ' × ' + (b % 10) + ' = ' + (a * (b % 10)) + '；' + a + ' × ' + (Math.floor(b / 10) * 10) + ' = ' + (a * Math.floor(b / 10) * 10) + '; en additionnant, on obtient ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 三位數 × 兩位數（基本）
      var a = H.ri(123, 349), b = H.ri(12, 34);
      if (b % 10 === 0) b += 3;
      var ans = a * b;
      return H.mkQ(1, 'Calcule : ' + a + ' × ' + b + ' =',
        String(ans), [String(ans + 100), String(ans - 100), String(ans + b)],
        a + ' × ' + (b % 10) + ' = ' + (a * (b % 10)) + ', plus ' + a + ' × ' + (Math.floor(b / 10) * 10) + ' = ' + (a * Math.floor(b / 10) * 10) + ', ce qui donne au total ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 中間有 0 的三位數 × 兩位數
      var h = H.ri(2, 6), u = H.ri(3, 9), a = h * 100 + u, b = H.ri(14, 36);
      if (b % 10 === 0) b += 2;
      var ans = a * b;
      return H.mkQ(1, 'Calcule : ' + a + ' × ' + b + ' =',
        String(ans), [String((h * 10 + u) * b), String(ans + 100), String(ans - 10)],
        'Le chiffre des dizaines est 0, et 0 multiplié par n\'importe quel nombre donne 0 ; n\'oublie pas d\'ajouter la retenue des unités : ' + a + ' × ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 末尾有 0 的簡便計算（兩因數尾均有 0）
      var a = H.ri(12, 45) * 10, b = H.ri(2, 8) * 10, ans = a * b;
      return H.mkQ(1, 'Calcule : ' + a + ' × ' + b + ' =',
        String(ans), [String(ans / 10), String(ans * 10), String(ans + 100)],
        'Calcule d\'abord ' + (a / 10) + ' × ' + (b / 10) + ' = ' + ((a / 10) * (b / 10)) + ', puis on ajoute deux 0 à la fin, ce qui donne ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 兩位數乘兩位數估算
      var a = H.pick([29, 31, 49, 51, 69]), b = H.pick([19, 21, 39, 41]);
      var est = Math.round(a / 10) * 10 * Math.round(b / 10) * 10;
      return H.mkQ(1, 'Lequel des nombres suivants est le plus proche de l\'estimation de « ' + a + ' × ' + b + ' » ?',
        String(est), [String(est / 10), String(est + 400), String(Math.max(100, est - 300))],
        a + ' ≈ ' + (Math.round(a / 10) * 10) + '，' + b + ' ≈ ' + (Math.round(b / 10) * 10) + ', soit environ ' + est + '。', { mode: 'mc' });
    },
    function () { // T07 乘法直式第二行代表意義（十位補 0 概念）
      var a = H.ri(32, 68), b = H.ri(23, 47);
      if (b % 10 === 0) b += 4;
      var tens = Math.floor(b / 10);
      return H.mkQ(1, 'Lorsqu\'on calcule « ' + a + ' × ' + b + ' » en posant l\'opération, en utilisant le chiffre des dizaines « ' + tens + ' » pour multiplier ' + a + ', quelle opération calcule-t-on en réalité ?',
        a + ' × ' + (tens * 10), [a + ' × ' + tens, a + ' × ' + (b % 10), a + ' + ' + (tens * 10)],
        'Dans le multiplicateur, le chiffre des dizaines ' + tens + ' représente ' + (tens * 10) + ', donc le deuxième produit partiel est ' + a + ' × ' + (tens * 10) + ' = ' + (a * tens * 10) + '。', { mode: 'mc' });
    },
    function () { // T08 乘法結合律巧算（25 × 4 / 125 × 8）
      var pack = H.pick([
        [25, 4, H.ri(13, 37)],
        [125, 8, H.ri(11, 29)]
      ]);
      var ans = pack[0] * pack[1] * pack[2];
      return H.mkQ(1, 'Calcul astucieux : ' + pack[0] + ' × ' + pack[2] + ' × ' + pack[1] + ' =',
        String(ans), [String(ans / 10), String(ans + 100), String(pack[2] * 10)],
        'Calcule d\'abord ' + pack[0] + ' × ' + pack[1] + ' = ' + (pack[0] * pack[1]) + ', puis multiplié par ' + pack[2] + ' pour obtenir ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物總價（單價 × 數量）
      var item = H.pick(H.ITEMS_STATIONERY), p = H.ri(14, 38), q = H.ri(12, 28);
      var tot = p * q;
      return H.mkQ(1, 'L\'école a commandé ' + q + ' lots de ' + item + ', chaque lot coûte ' + p + ' $. Combien faut-il payer au total ?',
        tot + ' €', [(tot + p) + ' €', (tot - q) + ' €', (p + q) + ' €'],
        'Prix total = ' + p + ' × ' + q + ' = ' + tot + ' €.', { mode: 'fill' });
    },
    function () { // T10 座位排數總人數
      var rows = H.ri(16, 28), seats = H.ri(18, 32), tot = rows * seats;
      return H.mkQ(1, 'Dans la salle polyvalente, il y a ' + rows + ' rangées de chaises, avec ' + seats + ' chaises par rangée. Combien de chaises y a-t-il en tout dans la salle ?',
        tot + ' autocollants', [(rows + seats) + ' autocollants', (tot + seats) + ' autocollants', (tot - rows) + ' autocollants'],
        'Total = ' + seats + ' × ' + rows + ' = ' + tot + ' autocollants.', { mode: 'fill' });
    },
    function () { // T11 兩位數乘兩位數積的位數
      return H.mkQ(1, 'Lorsqu\'on multiplie n\'importe quel « nombre à deux chiffres » par un autre « nombre à deux chiffres », combien de chiffres le produit peut-il avoir ?',
        '3 chiffres ou 4 chiffres', ['Toujours 3 chiffres', 'Toujours 4 chiffres', '2 chiffres ou 3 chiffres'],
        'Minimum : 10 × 10 = 100 (3 chiffres) ; maximum : 99 × 99 = 9801 (4 chiffres), donc il ne peut avoir que 3 ou 4 chiffres.', { mode: 'mc' });
    },
    function () { // T12 四格面積法拆解對應
      var a = H.pick([23, 34, 42, 53]), b = H.pick([16, 27, 38]);
      var a1 = Math.floor(a / 10) * 10, a2 = a % 10, b1 = Math.floor(b / 10) * 10, b2 = b % 10;
      var ans = a * b;
      return H.mkQ(1, 'En utilisant la méthode de décomposition en grille (4 cases) pour calculer ' + a + ' × ' + b + ', on décompose ' + a + ' en (' + a1 + ' + ' + a2 + '), et on décompose ' + b + ' en (' + b1 + ' + ' + b2 + '). Quelle est la somme des 4 cases pour obtenir le produit total ?',
        String(ans), [String(a1 * b1 + a2 * b2), String(ans + 10), String(ans - 10)],
        'Les 4 cases sont respectivement ' + (a1 * b1) + ' + ' + (a1 * b2) + ' + ' + (a2 * b1) + ' + ' + (a2 * b2) + ' = ' + ans + ' (n\'oublie pas d\'additionner les deux cases croisées !).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 乘積末尾有多少個 0（25×40 / 150×40）
      var pack = H.pick([
        [25, 40, '3', '1000'],
        [50, 60, '3', '3000'],
        [125, 80, '4', '10000'],
        [250, 40, '4', '10000']
      ]);
      return H.mkQ(2, 'Combien de « 0 » y a-t-il à la fin du produit de « ' + pack[0] + ' × ' + pack[1] + ' » se termine par combien de « 0 » au total ? (Attention aux 0 supplémentaires créés par la multiplication !)',
        pack[2], ['1 pièce', '2 pièces', '5'],
        pack[0] + ' × ' + pack[1] + ' = ' + pack[3] + ', il y a au total ' + pack[2] + ' zéro(s) à la fin (ne compte pas seulement les 0 déjà présents dans les deux facteurs !).',
        { mode: 'mc', trap: 'Multiplication des facteurs créant des zéros supplémentaires à la fin' });
    },
    function () { // T14 [陷阱] 隱藏數量「一打 / 一星期 / 半年 / 來回」
      var name = H.pick(H.NAMES), perDay = H.ri(18, 35);
      var weeks = H.ri(2, 4), days = weeks * 7, tot = perDay * days;
      return H.mkQ(2, name + ' En s\'entraînant à écrire ' + perDay + ' caractères chinois par jour pendant ' + weeks + ' semaines de suite, combien de caractères écrit-on au total ?',
        tot + ' pommes', [(perDay * weeks) + ' pommes', (perDay * weeks * 5) + ' pommes', (tot + perDay) + ' pommes'],
        '1 semaine = 7 jours, ' + weeks + ' semaines = ' + days + ' jours ; total écrit : ' + perDay + ' × ' + days + ' = ' + tot + ' caractères.',
        { mode: 'fill', trap: 'Quantité cachée (1 semaine = 7 jours)' });
    },
    function () { // T15 [陷阱] 買 12 套送 1 套 / 每盒 12 件（一打半＝18）
      var price = H.ri(14, 28), ans = price * 18;
      var snack = H.pick(['tartelette aux œufs', 'pain', 'pomme', 'orange']);
      return H.mkQ(2, 'Combien de côtés droits possède un ' + snack + ' coûte ' + price + ' €, Mme Durand en a acheté « une douzaine et demie ». Combien doit-elle payer au total ?',
        ans + ' €', [(price * 12) + ' €', (price * 6) + ' €', (price * 15) + ' €'],
        '« Une douzaine et demie » = 12 + 6 = 18 ; prix total = ' + price + ' × 18 = ' + ans + ' €.',
        { mode: 'fill', trap: 'Quantité cachée (une douzaine et demie = 18)' });
    },
    function () { // T16 [陷阱] 單程與來回距離（每天來回 × 星期）
      var dist = H.ri(125, 245), days = H.pick([12, 14, 15]);
      var ans = dist * 2 * days;
      return H.mkQ(2, 'La maison de Lucas se trouve à ' + dist + ' m de l\'école ; il fait un « aller-retour » à pied chaque jour. Pendant ' + days + ' jours d\'école, quelle distance totale a-t-il parcourue à pied (en m) ?',
        ans + ' m', [(dist * days) + ' m', (ans + dist) + ' m', (dist * 4 * days) + ' m'],
        'Distance aller-retour par jour = ' + dist + ' × 2 = ' + (dist * 2) + ' m ; ' + days + ' jours, distance totale = ' + (dist * 2) + ' × ' + days + ' = ' + ans + ' m (n\'oublie surtout pas de multiplier par 2 !).',
        { mode: 'fill', trap: 'Oublier de multiplier par 2 pour l\'aller-retour' });
    },
    function () { // T17 [陷阱] 多餘資訊干擾（人數與單價）
      var books = H.ri(16, 28), pBook = H.ri(32, 48), pBag = H.ri(120, 180);
      var ans = books * pBook;
      return H.mkQ(2, 'Dans une librairie, chaque encyclopédie coûte ' + pBook + ' € et chaque cartable coûte ' + pBag + ' €. La bibliothèque n\'a acheté que ' + books + ' encyclopédies. Combien doit-elle payer au total ?',
        ans + ' €', [(ans + pBag) + ' €', (books * pBag) + ' €', (books * (pBook + pBag)) + ' €'],
        'Le prix du cartable est une information inutile ; prix total = ' + pBook + ' × ' + books + ' = ' + ans + ' €.',
        { mode: 'fill', trap: 'Information superflue (distracteur)' });
    },
    function () { // T18 [陷阱] 積的變化規律（一個因數看錯位或擴大）
      var a = H.ri(16, 34), wrongB = 21, rightB = 12;
      var diff = a * (wrongB - rightB);
      return H.mkQ(2, 'Chloé calcule « ' + a + ' × 12 » et lit par erreur 21 au lieu de 12. De combien son résultat dépasse-t-il la bonne réponse ?',
        String(diff), [String(a * 12), String(a * 21), String(9)],
        'Elle a compté (21 - 12) = 9 fois ' + a + ' en trop, donc la différence est de ' + a + ' × 9 = ' + diff + '。',
        { mode: 'fill', trap: 'Trouver l\'écart après une erreur de lecture du multiplicateur' });
    },
    function () { // T19 [高階] 團體購票（主角和 N 位朋友 + 成人票，列式應用題）
      var name = H.pick(H.NAMES), friends = H.ri(11, 17);
      var kids = friends + 1; // 主角 + 朋友！
      var pKid = H.ri(24, 38), pAdult = H.ri(55, 75), adults = 2;
      var tot = kids * pKid + adults * pAdult;
      return H.mkQ(3, '(Problème avec calcul) L\'entrée au parc d\'attractions coûte ' + pAdult + ' € par adulte et ' + pKid + ' € par enfant. 2 enseignants accompagnent ' + name + ' et ' + friends + ' élèves au parc. Combien tout le groupe doit-il payer au total pour les billets ?',
        tot + ' €', [(friends * pKid + adults * pAdult) + ' €', (kids * pKid) + ' €', ((kids + adults) * pKid) + ' €'],
        'Nombre total d\'enfants = ' + name + ' (1 personne) + ' + friends + ' élèves = ' + kids + ' personnes ! Calcul en ligne : ' + pAdult + ' × ' + adults + ' + ' + pKid + ' × (' + friends + ' + 1) = ' + (adults * pAdult) + ' + ' + (kids * pKid) + ' = ' + tot + ' €.',
        { mode: 'word', trap: 'Le personnage principal et N camarades (oublier d\'ajouter +1 pour le personnage principal)' });
    },
    function () { // T20 [高階] 四位數數字卡拼最大積（高階思維）
      var pack = H.pick([
        ['2, 4, 6, 8', '82 × 64', 82 * 64, 84 * 62],
        ['3, 5, 7, 9', '93 × 75', 93 * 75, 95 * 73],
        ['1, 4, 6, 9', '91 × 64', 91 * 64, 94 * 61]
      ]);
      var best = Math.max(pack[2], pack[3]);
      var bestExpr = pack[2] >= pack[3] ? pack[1] : pack[1].replace(/(\d)(\d) × (\d)(\d)/, '$1$4 × $3$2');
      return H.mkQ(3, '(Défi) En utilisant chacune des cartes chiffres « ' + pack[0] + ' » une seule fois pour former deux nombres à deux chiffres à multiplier, quel est le plus grand produit possible ?',
        String(best), [String(Math.min(pack[2], pack[3])), String(best - 100), String(best + 20)],
        'Place les deux plus grands chiffres aux dizaines ; plus les deux nombres sont proches, plus le produit est grand : ' + bestExpr + ' = ' + best + ' (en comparant les deux paires obtenues en échangeant les unités : ' + pack[2] + ' et ' + pack[3] + ', on prend le plus grand : ' + best + ')。',
        { mode: 'word', trap: 'Pour maximiser le produit, l\'écart entre les deux nombres doit être minimal' });
    }
  ];

  // =========================================================================
  // 02. MATH-P4-02-DIV2D：兩位數除兩／三位數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-02-DIV2D'] = [
    function () { // T01 整十數除整百數（口算消零）
      var d = H.ri(3, 9) * 10, q = H.ri(4, 12), n = d * q;
      return H.mkQ(1, 'Calcule : ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q * 10), String(q + 1), String(Math.max(1, q - 1))],
        'En barrant un 0 à la fin du dividende et du diviseur : ' + (n / 10) + ' ÷ ' + (d / 10) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數除兩位數（整除）
      var d = H.ri(12, 24), q = H.ri(3, 4), n = d * q;
      return H.mkQ(1, 'Calcule : ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 2)],
        d + ' × ' + q + ' = ' + n + ', donc le quotient est ' + q + '。', { mode: 'fill' });
    },
    function () { // T03 兩位數除三位數（商為一位數，整除）
      var d = H.ri(24, 48), q = H.ri(4, 9), n = d * q;
      return H.mkQ(1, 'Calcule : ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q * 10)],
        'Décompose ' + d + ' à la dizaine la plus proche pour estimer le quotient, vérifions ' + d + ' × ' + q + ' = ' + n + ', le quotient est ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數除三位數（商為兩位數，整除）
      var d = H.ri(14, 34), q = H.ri(12, 27), n = d * q;
      return H.mkQ(1, 'Calcule : ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 10)],
        'Divisons d\'abord les deux premiers chiffres par ' + d + ' pour obtenir le chiffre des dizaines du quotient, puis abaissons le chiffre des unités et continuons : ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T05 有餘數的除法
      var d = H.ri(16, 32), q = H.ri(11, 24), r = H.ri(3, d - 3), n = d * q + r;
      return H.mkQ(1, 'Calcule : ' + n + ' ÷ ' + d + ' = (écris le quotient et le reste)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        d + ' × ' + q + ' = ' + (d * q) + ', reste = ' + n + ' − ' + (d * q) + ' = ' + r + ' (le reste doit être inférieur au diviseur ' + d + ')。', { mode: 'fill' });
    },
    function () { // T06 商中間有 0 的除法（如 624 ÷ 12 ＝ 52？改 416 ÷ 13? 用 q = 20+r 不對，三位數除以兩位數商最多兩位，所以做 4 位或 3 位末尾 0！）
      var d = H.ri(15, 29), q = H.ri(2, 4) * 10, r = H.ri(2, d - 3), n = d * q + r;
      return H.mkQ(1, 'Calcule : ' + n + ' ÷ ' + d + ' = (attention : si le chiffre des unités ne suffit pas pour diviser, il faut mettre un 0 au quotient !)',
        q + ' … ' + r, [(q / 10) + ' … ' + r, (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        'Avec ' + (q / 10) + ' aux dizaines, le reste des unités ' + r + ' est inférieur au diviseur ' + d + ' , il faut donc mettre un 0 aux unités du quotient, ce qui donne ' + q + ' … ' + r + '。', { mode: 'fill' });
    },
    function () { // T07 判斷商是幾位數
      var d = H.ri(26, 45), n = H.ri(180, d * 10 - 15);
      return H.mkQ(1, 'Sans poser l\'opération, détermine combien de chiffres a le quotient de « ' + n + ' ÷ ' + d + ' » ?',
        'Nombre à 1 chiffre', ['Nombre à 2 chiffres', 'Nombre à 3 chiffres', 'Nombre à 4 chiffres'],
        'Les deux premiers chiffres du dividende ' + Math.floor(n / 10) + ' est inférieur au diviseur ' + d + ' ne suffisent pas pour obtenir 1 aux dizaines, donc le quotient n\'a qu\'un chiffre.', { mode: 'mc' });
    },
    function () { // T08 試商方向概念（四捨法把除數看小，初商易偏大）
      var d = H.pick([21, 32, 41, 52]);
      return H.mkQ(1, 'Pour calculer une division par « ' + d + ' », on arrondit souvent par défaut ' + d + ' à ' + (Math.floor(d / 10) * 10) + ' pour estimer le quotient. Si le produit du quotient estimé par le diviseur est supérieur au dividende, comment ajuster le quotient ?',
        'Diminuer le quotient estimé de 1', ['Augmenter le quotient estimé de 1', 'Ajouter le reste au quotient', 'Recalculer en arrondissant par excès'],
        'En arrondissant par défaut, on sous-estime le diviseur, donc le quotient estimé risque d\'être trop grand ; si le produit est trop grand, il faut diminuer le quotient de 1.', { mode: 'mc' });
    },
    function () { // T09 除法驗算（商 × 除數 ＋ 餘數 ＝ 被除數）
      var d = H.ri(18, 35), q = H.ri(12, 22), r = H.ri(4, 15), n = d * q + r;
      return H.mkQ(1, 'Un nombre divisé par ' + d + ', le quotient est ' + q + ', le reste est ' + r + '. Quel est ce dividende ?',
        String(n), [String(d * q), String(d * q - r), String(d * (q + r))],
        'Dividende = diviseur × quotient + reste = ' + d + ' × ' + q + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T10 餘數與除數的關係（最大餘數）
      var d = H.ri(19, 46);
      return H.mkQ(1, 'Dans l\'opération « □ ÷ ' + d + ' = 15 … ★ », quelle est la plus grande valeur possible du reste ★ ?',
        String(d - 1), [String(d), String(d + 1), '14'],
        'Le reste doit être inférieur au diviseur, donc le reste maximal = diviseur - 1 = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T11 均分應用題（整除）
      var perBox = H.ri(15, 28), boxes = H.ri(12, 25), tot = perBox * boxes;
      return H.mkQ(1, 'Une usine a produit ' + tot + ' gâteaux de lune et les emballe par boîtes de ' + perBox + ' pièces. Combien de boîtes complètes peut-on remplir exactement ?',
        boxes + ' plaquettes', [(boxes + 1) + ' plaquettes', (boxes - 1) + ' plaquettes', (boxes + 10) + ' plaquettes'],
        tot + ' ÷ ' + perBox + ' = ' + boxes + ' boîtes.', { mode: 'fill' });
    },
    function () { // T12 求單價（總價 ÷ 數量）
      var item = H.pick(H.ITEMS_STATIONERY), qty = H.ri(14, 26), price = H.ri(12, 29), tot = qty * price;
      return H.mkQ(1, 'M. Martin a acheté ' + qty + ' pièces ' + item + ', pour un total de ' + tot + ' € ; quel est le prix moyen par ' + item + ' coûte combien ?',
        price + ' €', [(price + 2) + ' €', (price - 2) + ' €', (qty) + ' €'],
        'Prix unitaire = ' + tot + ' ÷ ' + qty + ' = ' + price + ' €.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 餘數邏輯：進一法（「最少需要」旅遊巴／箱子）
      var cap = H.pick([28, 36, 42, 45]), full = H.ri(4, 8), rem = H.ri(5, cap - 5);
      var people = cap * full + rem, need = full + 1;
      return H.mkQ(2, 'Pour la sortie scolaire, il y a ' + people + ' élèves et enseignants au total, et chaque autocar peut transporter au maximum ' + cap + ' personnes. Combien d\'autocars faut-il louer au minimum ?',
        need + ' taxis', [full + ' taxis', (need + 1) + ' taxis', rem + ' taxis'],
        people + ' ÷ ' + cap + ' = ' + full + ' (taxis) … ' + rem + ' (personnes) ; les ' + rem + ' personne(s) restante(s) nécessite(nt) 1 autocar de plus (arrondi par excès), il faut donc ' + full + ' + 1 = ' + need + ' autocars.',
        { mode: 'fill', trap: 'Logique du reste : arrondi au supérieur (minimum nécessaire)' });
    },
    function () { // T14 [陷阱] 餘數邏輯：去尾法（「最多可買／可做」）
      var price = H.ri(24, 39), q = H.ri(6, 12), rem = H.ri(8, price - 3);
      var budget = price * q + rem;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(2, 'Chaque ' + item + ' coûte ' + price + ' € ; le budget de la journée sportive est de ' + budget + ' €, quel est le nombre maximal de ' + item + '?',
        q + ' pièces', [(q + 1) + ' pièces', rem + ' pièces', (q - 1) + ' pièces'],
        budget + ' ÷ ' + price + ' = ' + q + ' (pièces) … ' + rem + ' (€) ; le reste ne suffit pas pour en acheter un de plus (arrondi par défaut), on peut donc en acheter au maximum ' + q + ' pièces.',
        { mode: 'fill', trap: 'Logique du reste : arrondi par défaut (maximum achetable)' });
    },
    function () { // T15 [陷阱] 末尾同時劃 0 後，餘數忘記補回 0！
      var d = H.pick([20, 30, 40, 50]), q = H.ri(12, 19), r = H.pick([10, 20]);
      if (r >= d) r = 10;
      var n = d * q + r;
      return H.mkQ(2, 'Calculer de manière simplifiée « ' + n + ' ÷ ' + d + ' » ; quels sont le quotient et le reste obtenus ? (Attention au reste !)',
        q + ' … ' + r, [q + ' … ' + (r / 10), (q * 10) + ' … ' + r, (q + 1) + ' … ' + (r / 10)],
        'En barrant un 0 au dividende et au diviseur, le quotient ne change pas (il reste ' + q + '), mais le reste a été divisé par 10 ; il faut lui rajouter un 0, donc le reste est ' + r + ' (et non ' + (r / 10) + '!)。',
        { mode: 'mc', trap: 'Oubli de rajouter le zéro au reste après simplification des zéros' });
    },
    function () { // T16 [陷阱] 還差多少才能裝滿最後一盒（除數 － 餘數）
      var box = H.ri(18, 28), full = H.ri(11, 18), rem = H.ri(5, box - 4);
      var tot = box * full + rem, need = box - rem;
      return H.mkQ(2, 'Une boulangerie a cuit ' + tot + ' biscuits et remplit des boîtes de ' + box + ' biscuits chacune. Combien de biscuits faut-il cuire en plus au minimum pour remplir un nombre entier de boîtes sans aucun reste ?',
        need + ' biscuits', [rem + ' biscuits', (full + 1) + ' biscuits', (box + rem) + ' biscuits'],
        tot + ' ÷ ' + box + ' = ' + full + ' (boîtes) … ' + rem + ' (biscuits) ; il manque encore pour la dernière boîte ' + box + ' − ' + rem + ' = ' + need + ' biscuits.',
        { mode: 'fill', trap: 'Complément au diviseur à partir du reste (diviseur moins reste)' });
    },
    function () { // T17 [陷阱] 使商是兩位數的方格最小填法
      var d = H.pick([34, 45, 56, 63]);
      var tens = Math.floor(d / 10);
      var unit = d % 10;
      // □28 ÷ 34: 若前兩位 □2 >= 34，□ 最小要填 4（因 32 < 34！）
      var mid = unit - 2; // 確保 tens*10 + mid < d
      var minDigit = tens + 1;
      return H.mkQ(2, 'Pour que le quotient du nombre à trois chiffres « □ ' + mid + '8 ÷ ' + d + ' » soit un [nombre à deux chiffres], quel est le plus petit chiffre à mettre dans la case □ ?',
        String(minDigit), [String(tens), String(minDigit + 1), '9'],
        'Pour un quotient à deux chiffres, les deux premiers chiffres « □ ' + mid + ' » doivent être supérieurs ou égaux à ' + d + '. Si on met ' + tens + '，' + tens + '' + mid + ' ＜ ' + d + ' , cela ne suffit pas pour diviser, donc le minimum est ' + minDigit + '!',
        { mode: 'fill', trap: 'Oubli de comparer la valeur seuil pour le nombre de chiffres du quotient' });
    },
    function () { // T18 [陷阱] 逆向倍數（甲是乙的 N 倍，知甲求乙）
      var club = H.pick(H.CLUBS), k = H.ri(12, 18), b = H.ri(14, 25), a = k * b;
      return H.mkQ(2, 'Dans la bibliothèque de l\'école, il y a ' + a + ' livres de contes, ce qui correspond exactement à ' + k + ' fois le nombre de manuels de référence. Combien y a-t-il de manuels de référence ?',
        b + ' livre(s)', [(a * k) + ' livre(s)', (a - k) + ' livre(s)', (b + 2) + ' livre(s)'],
        'Les livres de contes sont ' + k + ' fois plus nombreux que les manuels ; pour trouver le plus petit nombre (les manuels), on divise : ' + a + ' ÷ ' + k + ' = ' + b + ' livre(s).',
        { mode: 'fill', trap: 'Erreur : multiplier dans un problème inverse avec « fois »' });
    },
    function () { // T19 [高階] 雙重餘數邏輯（包成箱，餘下再散賣求總收入，列式應用題）
      var perBox = 24, boxes = H.ri(11, 16), rem = H.ri(6, 18), tot = perBox * boxes + rem;
      var pBox = 120, pOne = 6;
      var rev = boxes * pBox + rem * pOne;
      return H.mkQ(3, '(Problème avec calcul) Une ferme a récolté ' + tot + ' oranges. Si on met ' + perBox + ' par caisse (vendue ' + pBox + ' € la caisse), et les oranges restantes sont vendues à l\'unité ( ' + pOne + ' € pièce). Quelle somme totale obtient-on en vendant le tout ?',
        rev + ' €', [(boxes * pBox) + ' €', ((boxes + 1) * pBox) + ' €', (tot * pOne) + ' €'],
        tot + ' ÷ ' + perBox + ' = ' + boxes + ' (caisses) … ' + rem + ' (pièces) ; recette totale = ' + pBox + ' × ' + boxes + ' + ' + pOne + ' × ' + rem + ' = ' + (boxes * pBox) + ' + ' + (rem * pOne) + ' = ' + rev + ' €.',
        { mode: 'word', trap: 'Calcul de la recette totale avec répartition du reste' });
    },
    function () { // T20 [高階] 兩步除法比較性價比（哪間更便宜）
      var p1 = H.pick([15, 18, 22]), n1 = H.pick([12, 16]), tot1 = p1 * n1;
      var p2 = p1 - 2, n2 = H.pick([18, 24]), tot2 = p2 * n2;
      return H.mkQ(3, '(Problème avec calcul) Le supermarché A vend ' + n1 + ' briques de lait pour ' + tot1 + ' €, et le supermarché B vend ' + n2 + ' briques du même lait pour ' + tot2 + ' €. Quel supermarché est le moins cher par brique, et de combien par brique ?',
        'Supermarché B, 2 € moins cher par brique', ['Supermarché A, 2 € moins cher par brique', 'Supermarché B, 4 € moins cher par brique', 'Même prix dans les deux supermarchés'],
        'Supermarché A par brique = ' + tot1 + ' ÷ ' + n1 + ' = ' + p1 + ' € ; supermarché B par brique = ' + tot2 + ' ÷ ' + n2 + ' = ' + p2 + ' € ; le supermarché B est moins cher par brique de ' + p1 + ' − ' + p2 + ' = 2 €.',
        { mode: 'word', trap: 'Comparer les prix unitaires, jamais directement les prix totaux' });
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
      return H.mkQ(1, n + ' : quel est le ' + k + ' e multiple ?',
        String(n * k), [String(n * (k - 1)), String(n * (k + 1)), String(n + k)],
        'Le ' + k + ' e multiple = ' + n + ' × ' + k + ' = ' + (n * k) + '。', { mode: 'fill' });
    },
    function () { // T02 列出所有因數（全對才給分）
      var pack = H.pick([
        [18, '1, 2, 3, 6, 9, 18', '1, 2, 3, 6, 18', '2, 3, 6, 9, 18', '1, 2, 3, 6, 8, 18'],
        [24, '1, 2, 3, 4, 6, 8, 12, 24', '1, 2, 3, 4, 6, 12, 24', '1, 2, 4, 6, 8, 12, 24', '2, 3, 4, 6, 8, 12, 24'],
        [28, '1, 2, 4, 7, 14, 28', '1, 2, 4, 7, 28', '1, 2, 4, 14, 28', '2, 4, 7, 14, 28'],
        [30, '1, 2, 3, 5, 6, 10, 15, 30', '1, 2, 3, 5, 6, 15, 30', '1, 3, 5, 6, 10, 15, 30', '1, 2, 5, 6, 10, 15, 30']
      ]);
      return H.mkQ(1, 'Trouve « tous les diviseurs » de ' + pack[0] + ' (tous doivent être justes pour avoir les points) :',
        pack[1], [pack[2], pack[3], pack[4]],
        'Utilise la méthode de l\'arc-en-ciel par paires pour trouver tous les nombres qui divisent exactement ' + pack[0] + ' , sans oublier 1 et lui-même : ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 數因數個數
      var n = H.pick([16, 20, 24, 32, 36]);
      var fs = getFactors(n);
      return H.mkQ(1, 'Le chiffre ' + n + ' a combien de diviseurs distincts ?',
        fs.length + ' pommes', [(fs.length - 1) + ' pommes', (fs.length + 1) + ' pommes', (fs.length - 2) + ' pommes'],
        n + ' a pour diviseurs : ' + fs.join(', ') + ', ce qui fait ' + fs.length + ' pommes.', { mode: 'fill' });
    },
    function () { // T04 判斷哪個是倍數
      var n = H.pick([7, 8, 9, 12, 13]), good = n * H.ri(5, 9);
      return H.mkQ(1, 'Lequel des nombres suivants est, pour ' + n + ' , un multiple ?',
        String(good), [String(good + 2), String(good - 3), String(good + 5)],
        good + ' ÷ ' + n + ' = ' + (good / n) + ', sans reste, donc ' + good + ' représente ' + n + ' (c\'est-à-dire un multiple de ce nombre).', { mode: 'mc' });
    },
    function () { // T05 判斷哪個是因數
      var n = H.pick([48, 56, 60, 72]), fs = getFactors(n).filter(function (x) { return x > 3 && x < n; });
      var good = H.pick(fs);
      var bads = [7, 11, 13, 17, 19, 23].filter(function (x) { return n % x !== 0; }).slice(0, 3);
      return H.mkQ(1, 'Lequel des nombres suivants est, pour ' + n + ' , un diviseur ?',
        String(good), bads.map(String),
        n + ' ÷ ' + good + ' = ' + (n / good) + ' (division exacte), donc ' + good + ' représente ' + n + ' (c\'est-à-dire un diviseur de ce nombre).', { mode: 'mc' });
    },
    function () { // T06 最大因數與最小倍數概念
      var n = H.ri(17, 65);
      return H.mkQ(1, 'Pour le nombre ' + n + ' , quels sont respectivement son « plus grand diviseur » et son « plus petit multiple » ?',
        'Tous mesurent ' + n, ['1 et ' + n, n + ' et ' + (2 * n), '1 et ' + (2 * n)],
        'Pour tout entier positif, le plus petit diviseur est 1 et le plus grand diviseur est lui-même (' + n + ') ; son plus petit multiple est aussi lui-même (' + n + ')。', { mode: 'mc' });
    },
    function () { // T07 因數與倍數的相互關係
      var a = H.ri(6, 9), b = H.ri(4, 8), prod = a * b;
      return H.mkQ(1, 'Puisque ' + a + ' × ' + b + ' = ' + prod + ', laquelle des affirmations suivantes est « vraie » ?',
        prod + ' représente ' + a + ' : multiple de ce nombre, ' + a + ' représente ' + prod + ' : diviseur de ce nombre',
        [a + ' représente ' + prod + ' : multiple de ce nombre, ' + prod + ' représente ' + a + ' : diviseur de ce nombre',
         prod + ' représente ' + a + ' et ' + b + ' : diviseur de ce nombre',
         a + ' représente ' + b + ' : multiple de ce nombre'],
        'Retiens l\'astuce : « Le grand nombre est un multiple du petit, le petit nombre est un diviseur du grand. »', { mode: 'mc' });
    },
    function () { // T08 2 的倍數（雙數）判別
      var odd1 = H.ri(10, 49) * 2 + 1, odd2 = H.ri(50, 99) * 2 + 1, odd3 = H.ri(100, 199) * 2 + 1;
      var even = H.ri(20, 90) * 2;
      return H.mkQ(1, 'Lequel des nombres suivants est un multiple de 2 (un nombre pair) ?',
        String(even), [String(odd1), String(odd2), String(odd3)],
        'Les nombres dont le chiffre des unités est 0, 2, 4, 6 ou 8 sont tous des multiples de 2 ; seul ' + even + ' convient.', { mode: 'mc' });
    },
    function () { // T09 5 的倍數判別
      var good = H.ri(11, 39) * 5;
      return H.mkQ(1, 'Lequel des nombres suivants est « divisible par 5 » ?',
        String(good), [String(good + 2), String(good + 3), String(good - 1)],
        'Les nombres se terminant par 0 ou 5 sont tous des multiples de 5, ' + good + ' convient.', { mode: 'mc' });
    },
    function () { // T10 3 的倍數判別（各位數字之和）
      var good = H.pick([123, 246, 357, 468, 519, 624, 735]);
      return H.mkQ(1, 'Sans poser de division, utilise la somme des chiffres pour déterminer lequel des nombres suivants est un « multiple de 3 » :',
        String(good), [String(good + 1), String(good + 2), String(good - 1)],
        'Si la somme des chiffres est divisible par 3, alors le nombre est un multiple de 3 : ' + good + ' a une somme des chiffres divisible par 3.', { mode: 'mc' });
    },
    function () { // T11 某範圍內某數的倍數個數
      var n = H.pick([6, 7, 8, 9]), limit = 50;
      var cnt = Math.floor(limit / n);
      return H.mkQ(1, 'Entre 1 et ' + limit + ' , combien y a-t-il de nombres dont chacun est, pour ' + n + ' , un multiple ?',
        cnt + ' pommes', [(cnt - 1) + ' pommes', (cnt + 1) + ' pommes', (cnt + 2) + ' pommes'],
        limit + ' ÷ ' + n + ' = ' + cnt + ' … ' + (limit % n) + ', il y en a donc ' + cnt + ' pommes.', { mode: 'fill' });
    },
    function () { // T12 排長方形陣列（因數配對數）
      var n = H.pick([12, 18, 20, 24]);
      var pairs = Math.ceil(getFactors(n).length / 2);
      return H.mkQ(1, 'Décompose ' + n + ' petits carrés identiques assemblés sans espace pour former un rectangle (sans compter les rotations, comme 2×6 et 6×2 qui comptent pour une seule façon), combien y a-t-il de dispositions différentes ?',
        pairs + ' façons', [(pairs * 2) + ' façons', (pairs + 1) + ' façons', (pairs - 1) + ' façons'],
        'Le nombre de dispositions est égal au nombre de paires de diviseurs de ' + n + ' (il y a ' + getFactors(n).length + ' diviseurs au total, soit ' + pairs + ' paires), donc ' + pairs + ' façons.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 某數同時是「A 的倍數」也是「A 的因數」
      var k = H.ri(14, 48);
      return H.mkQ(2, 'Un nombre mystère est à la fois un diviseur de ' + k + ' et un multiple de ' + k + ' . Quel est ce nombre mystère ?',
        String(k), ['1', String(2 * k), String(k * k)],
        'Le plus grand diviseur et le plus petit multiple d\'un nombre sont égaux à lui-même ; le seul nombre qui satisfait les deux conditions est donc ' + k + '!',
        { mode: 'fill', trap: 'Le plus grand diviseur est égal au plus petit multiple' });
    },
    function () { // T14 [陷阱] 完全平方數的因數個數是單數（如 36 有 9 個，不是 10 個！）
      var s = H.pick([4, 6, 8, 9]), n = s * s, fs = getFactors(n);
      return H.mkQ(2, 'Pour le nombre ' + n + ' a combien de diviseurs distincts ? (Attention à la répétition de ' + s + ' × ' + s + '!)',
        fs.length + ' pommes', [(fs.length + 1) + ' pommes', (fs.length - 1) + ' pommes', (fs.length + 2) + ' pommes'],
        n + ' : ses diviseurs sont ' + fs.join(', ') + '. Comme ' + s + ' × ' + s + ' = ' + n + '，' + s + ' n\'est compté qu\'une seule fois, il y a un nombre impair (' + fs.length + ' ) de diviseurs !',
        { mode: 'fill', trap: 'Pour un carré parfait, le diviseur répété n\'est compté qu\'une fois' });
    },
    function () { // T15 [陷阱] 同時是 2、3、5 的倍數（最小兩位/三位數）
      var min2 = 30, min3 = 120;
      var ask3 = H.ri(0, 1) === 1;
      return H.mkQ(2, 'Quel est le « plus petit nombre à ' + (ask3 ? 'Mer' : 'deux') + ' chiffres » qui soit à la fois un multiple de 2, 3 et 5 ?',
        String(ask3 ? min3 : min2),
        ask3 ? ['105', '110', '150'] : ['15', '20', '60'],
        'Pour être à la fois un multiple de 2 et de 5, le chiffre des unités doit être 0 ; pour être aussi divisible par 3, il faut un multiple de 30, donc le plus petit ' + (ask3 ? 'Le nombre à 3 chiffres est 120' : 'Le nombre à 2 chiffres est 30') + '。',
        { mode: 'fill', trap: 'Un multiple commun à 2, 3 et 5 se termine toujours par 0' });
    },
    function () { // T16 [陷阱] 某區間內（如 30 至 60 之間）的倍數
      var n = H.pick([7, 8, 9]), lo = 30, hi = 60;
      var list = [];
      for (var v = lo; v <= hi; v++) if (v % n === 0) list.push(v);
      return H.mkQ(2, 'en ' + lo + ' à ' + hi + ' , quelle est la somme de tous les multiples de ' + n + ' ?',
        String(list.reduce(function (a, b) { return a + b; }, 0)),
        [String(list[0] + list[list.length - 1]), String(list.reduce(function (a, b) { return a + b; }, 0) - list[0]), String(list.length)],
        'Les multiples correspondants sont ' + list.join(', ') + ', somme = ' + list.join(' + ') + ' = ' + list.reduce(function (a, b) { return a + b; }, 0) + '。',
        { mode: 'fill', trap: 'Multiples aux bornes oubliés ou nombre de multiples donné au lieu de la somme' });
    },
    function () { // T17 [陷阱] 質數概念預熱（只有 2 個因數的數 vs 1 只有 1 個因數）
      return H.mkQ(2, 'Concernant le nombre de diviseurs du chiffre « 1 », quelle affirmation est « vraie » ?',
        '1 n\'a qu\'un seul diviseur (1 lui-même)', ['1 a 2 diviseurs', '1 n\'a aucun diviseur', '1 n\'est diviseur d\'aucun autre entier'],
        '1 n\'a qu\'un seul diviseur ; de plus, 1 est le plus petit diviseur de tous les entiers positifs.', { mode: 'mc', trap: 'Penser à tort que tous les nombres ont au moins 2 diviseurs' });
    },
    function () { // T18 [陷阱] 既是 A 的因數，又是 B 的倍數
      var pack = H.pick([
        [36, 6, '6, 12, 18, 36', '6, 12, 18', '12, 18, 36', '1, 6, 12, 18, 36'],
        [48, 8, '8, 16, 24, 48', '8, 16, 24', '8, 16, 32, 48', '1, 8, 16, 24, 48'],
        [40, 5, '5, 10, 20, 40', '5, 10, 15, 20, 40', '5, 10, 20', '1, 5, 10, 20, 40']
      ]);
      return H.mkQ(2, 'Liste tous les nombres « à la fois ' + pack[0] + ' et un multiple de ' + pack[1] + ' (multiples) » (tout juste requis) :',
        pack[2], [pack[3], pack[4], pack[5]],
        'Cherche d\'abord ' + pack[0] + ' , ses diviseurs, puis garde ceux divisibles par ' + pack[1] + ' : ' + pack[2] + ' (n\'oublie pas ' + pack[1] + ' et ' + pack[0] + ' lui-même !).',
        { mode: 'mc', trap: 'Double filtrage (bornes incluses)' });
    },
    function () { // T19 [高階] 數字卡組 3 的倍數（填方格求所有可能值之和）
      var d1 = H.ri(2, 7), d2 = H.ri(1, 8);
      var rem = (d1 + d2) % 3;
      var cands = [];
      for (var x = 0; x <= 9; x++) if ((d1 + d2 + x) % 3 === 0) cands.push(x);
      var maxX = cands[cands.length - 1];
      return H.mkQ(3, '(Défi) Le nombre à 3 chiffres « ' + d1 + '□' + d2 + ' » est un multiple de 3. Quel est le « plus grand » chiffre possible dans la case □ ? Combien de chiffres possibles y a-t-il en tout ?',
        'Max ' + maxX + ', ce qui fait ' + cands.length + ' pommes',
        ['Max ' + (maxX - 3) + ', ce qui fait ' + (cands.length - 1) + ' pommes', 'Max 9, 3 en tout', 'Max ' + maxX + ', ce qui fait ' + (cands.length - 1) + ' pommes'],
        'Somme des chiffres = ' + d1 + ' + ' + d2 + ' + □ doit être multiple de 3 ; chiffres possibles : ' + cands.join(', ') + ', max ' + maxX + ', ce qui fait ' + cands.length + ' en tout (attention : 0 peut être aux dizaines !).',
        { mode: 'mc', trap: 'Oubli du 0 dans la case des dizaines' });
    },
    function () { // T20 [高階] 分組活動因數篩選應用題
      var tot = H.pick([36, 42, 48]);
      var valid = getFactors(tot).filter(function (x) { return x >= 4 && x <= 10; });
      return H.mkQ(3, '(Problème) En cours de sport, il y a ' + tot + ' élèves. Le professeur veut les répartir en groupes égaux de 4 à 10 élèves par groupe (4 et 10 inclus), sans élève isolé. Combien de répartitions différentes y a-t-il ?',
        valid.length + ' façons', [(valid.length + 1) + ' façons', (valid.length - 1) + ' façons', getFactors(tot).length + ' façons'],
        'La taille de chaque groupe doit diviser ' + tot + ' ; ses diviseurs de 4 à 10 sont : ' + valid.join(', ') + ', il y en a donc ' + valid.length + ' répartitions.',
        { mode: 'word', trap: 'Groupement par diviseurs dans un intervalle' });
    }
  ];

  // =========================================================================
  // 04. MATH-P4-04-HCFLCM：公倍數與公因數（L.C.M. 與 H.C.F.，20 種題型）
  // =========================================================================
  B.P4['MATH-P4-04-HCFLCM'] = [
    function () { // T01 求兩數的 H.C.F.（最大公因數）
      var pack = H.pick([[12, 18], [16, 24], [18, 27], [20, 30], [24, 36], [28, 42]]);
      var h = H.gcd(pack[0], pack[1]);
      return H.mkQ(1, 'Trouve pour ' + pack[0] + ' et ' + pack[1] + ' le PGCD :',
        String(h), [String(lcm(pack[0], pack[1])), String(h / 2 || 1), String(h * 2)],
        pack[0] + ' et ' + pack[1] + ' : le plus grand diviseur commun est ' + h + ' (ne calcule pas le PPCM par erreur !).', { mode: 'fill' });
    },
    function () { // T02 求兩數的 L.C.M.（最小公倍數）
      var pack = H.pick([[6, 8], [6, 9], [8, 12], [9, 12], [10, 15], [12, 18]]);
      var l = lcm(pack[0], pack[1]);
      return H.mkQ(1, 'Trouve pour ' + pack[0] + ' et ' + pack[1] + ' le PPCM :',
        String(l), [String(H.gcd(pack[0], pack[1])), String(pack[0] * pack[1]), String(l * 2)],
        pack[0] + ' et ' + pack[1] + ' : le premier multiple commun est ' + l + '。', { mode: 'fill' });
    },
    function () { // T03 列出所有公因數（全對才給分）
      var pack = H.pick([
        [12, 18, '1, 2, 3, 6', '1, 2, 3', '2, 3, 6', '1, 2, 3, 6, 9'],
        [16, 24, '1, 2, 4, 8', '1, 2, 4', '2, 4, 8', '1, 2, 4, 8, 16'],
        [18, 30, '1, 2, 3, 6', '1, 2, 3, 5, 6', '2, 3, 6', '1, 3, 6']
      ]);
      return H.mkQ(1, 'Trouve « tous les diviseurs » de ' + pack[0] + ' et ' + pack[1] + ' « tous les diviseurs communs » (tout juste requis) :',
        pack[2], [pack[3], pack[4], pack[5]],
        'Trouve d\'abord le PGCD, puis liste tous ses diviseurs pour obtenir tous les diviseurs communs : ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T04 求頭三個公倍數（全對才給分）
      var pack = H.pick([[4, 6, 12], [6, 9, 18], [8, 12, 24], [6, 10, 30]]);
      var l = pack[2];
      return H.mkQ(1, 'Trouve « tous les diviseurs » de ' + pack[0] + ' et ' + pack[1] + ' les « 3 premiers multiples communs » (tout juste requis) :',
        l + ', ' + (l * 2) + ', ' + (l * 3),
        [(pack[0] * pack[1]) + ', ' + (pack[0] * pack[1] * 2) + ', ' + (pack[0] * pack[1] * 3),
         l + ', ' + (l + pack[1]) + ', ' + (l + 2 * pack[1]),
         (l / 2) + ', ' + l + ', ' + (l * 2)],
        'Tous les multiples communs sont des multiples du PPCM (' + l + ') : ' + l + ', ' + (l * 2) + ', ' + (l * 3) + '。', { mode: 'mc' });
    },
    function () { // T05 倍數關係的兩數（直接秒殺 H.C.F. 與 L.C.M.）
      var sm = H.pick([6, 8, 9, 12, 15]), bg = sm * H.ri(2, 4);
      return H.mkQ(1, 'Sachant que ' + bg + ' représente ' + sm + ' (en est un multiple), alors pour ' + sm + ' et ' + bg + ' , quels sont respectivement le PGCD et le PPCM ?',
        'H.C.F. = ' + sm + '，L.C.M. = ' + bg,
        ['H.C.F. = ' + bg + '，L.C.M. = ' + sm, 'H.C.F. = 1，L.C.M. = ' + (sm * bg), 'H.C.F. = ' + (sm / 2) + '，L.C.M. = ' + bg],
        'Quand le grand nombre est multiple du petit : le petit est le PGCD (' + sm + '), et le grand est le PPCM (' + bg + ')!', { mode: 'mc' });
    },
    function () { // T06 互質兩數（如 7 與 9，H.C.F.=1，L.C.M.=積）
      var pack = H.pick([[5, 8], [7, 9], [4, 9], [8, 9], [5, 12]]);
      return H.mkQ(1, pack[0] + ' et ' + pack[1] + ' , quels sont respectivement le PGCD et le PPCM ?',
        'H.C.F. = 1，L.C.M. = ' + (pack[0] * pack[1]),
        ['H.C.F. = 0，L.C.M. = ' + (pack[0] * pack[1]), 'H.C.F. = ' + pack[0] + '，L.C.M. = ' + pack[1], 'H.C.F. = 1，L.C.M. = ' + (pack[0] + pack[1])],
        pack[0] + ' et ' + pack[1] + ' n\'ont aucun diviseur commun supérieur à 1 (premiers entre eux), donc PGCD = 1 et PPCM = produit des deux nombres = ' + (pack[0] * pack[1]) + '。', { mode: 'mc' });
    },
    function () { // T07 求某範圍內最大的公倍數
      var pack = H.pick([[6, 8, 24, 100], [8, 12, 24, 100], [6, 9, 18, 100], [10, 15, 30, 100]]);
      var l = pack[2], maxV = Math.floor(pack[3] / l) * l;
      return H.mkQ(1, 'Entre 1 et 100, ' + pack[0] + ' et ' + pack[1] + ' : quel est le plus grand multiple commun ?',
        String(maxV), [String(l), String(maxV - l), String(maxV + l)],
        'L.C.M. = ' + l + '；100 ÷ ' + l + ' = ' + Math.floor(100 / l) + ' … ' + (100 % l) + ', plus grand multiple commun = ' + l + ' × ' + Math.floor(100 / l) + ' = ' + maxV + '。', { mode: 'fill' });
    },
    function () { // T08 已知 L.C.M. 求第 k 個公倍數
      var l = H.pick([12, 15, 18, 24]), k = H.ri(3, 6);
      return H.mkQ(1, 'Le PPCM de deux nombres est ' + l + '. Quel est le ' + k + ' e multiple commun de ces deux nombres ?',
        String(l * k), [String(l + k), String(l * (k - 1)), String(l * (k + 1))],
        'Le ' + k + ' e multiple commun = PPCM × ' + k + ' = ' + l + ' × ' + k + ' = ' + (l * k) + '。', { mode: 'fill' });
    },
    function () { // T09 已知 H.C.F. 求所有公因數個數
      var h = H.pick([12, 16, 18, 20]), fs = getFactors(h);
      return H.mkQ(1, 'Le PGCD des nombres A et B est ' + h + '. Combien de diviseurs communs A et B ont-ils en tout ?',
        fs.length + ' pommes', [(fs.length - 1) + ' pommes', (fs.length + 1) + ' pommes', '1 pièce'],
        'Tous les diviseurs communs des deux nombres sont les diviseurs du PGCD (' + h + ') : ' + fs.join(', ') + ', soit ' + fs.length + ' pommes.', { mode: 'fill' });
    },
    function () { // T10 同時開出巴士（L.C.M. 基本應用）
      var pack = H.pick([[12, 18, 36], [10, 15, 30], [8, 12, 24], [15, 20, 60]]);
      return H.mkQ(1, 'Le bus A part toutes les ' + pack[0] + ' minutes, et le bus B toutes les ' + pack[1] + ' minutes. Les deux bus partent ensemble à 8:00. Au bout de combien de minutes au minimum repartiront-ils ensemble ?',
        pack[2] + ' min', [H.gcd(pack[0], pack[1]) + ' min', (pack[0] + pack[1]) + ' min', (pack[2] * 2) + ' min'],
        'Trouver quand ils repartent ensemble revient à chercher PPCM(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' min.', { mode: 'fill' });
    },
    function () { // T11 剪成最長等長小段（H.C.F. 基本應用）
      var pack = H.pick([[24, 36, 12], [18, 30, 6], [20, 28, 4], [32, 48, 16]]);
      return H.mkQ(1, 'Deux rubans, rouge et bleu, mesurent respectivement ' + pack[0] + ' cm et ' + pack[1] + ' cm. On veut les couper en morceaux de même longueur sans reste. Quelle est la longueur maximale d\'un morceau en cm ?',
        pack[2] + ' cm', [lcm(pack[0], pack[1]) + ' cm', (pack[2] / 2) + ' cm', (pack[1] - pack[0]) + ' cm'],
        'Chercher la longueur maximale d\'un morceau revient à chercher PGCD(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' cm。', { mode: 'fill' });
    },
    function () { // T12 判斷是否公倍數／公因數概念
      return H.mkQ(1, 'Pour deux entiers positifs quelconques, laquelle des affirmations suivantes est toujours vraie ?',
        'Le plus petit diviseur commun est toujours 1, et il n\'y a pas de plus grand multiple commun',
        ['Le plus grand multiple commun est toujours le produit des deux nombres', 'Le PPCM est toujours inférieur au PGCD', 'Les deux nombres n\'ont jamais 1 comme diviseur commun'],
        '1 divise tout nombre, donc le plus petit diviseur commun est toujours 1 ; les multiples sont infinis, il n\'y a donc pas de plus grand multiple commun.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] H.C.F. 應用問「共可剪成多少段」而非「每段幾長」！
      var pack = H.pick([[24, 36, 12], [18, 27, 9], [30, 45, 15], [20, 32, 4]]);
      var seg = (pack[0] / pack[2]) + (pack[1] / pack[2]);
      return H.mkQ(2, 'On coupe deux baguettes en bois mesurant respectivement ' + pack[0] + ' cm et ' + pack[1] + ' cm en morceaux égaux les plus longs possibles (sans reste). « Combien de morceaux obtient-on en tout ? » (Attention : on demande le nombre de morceaux !)',
        seg + ' morceaux', [pack[2] + ' morceaux', (pack[0] / pack[2]) + ' morceaux', (pack[1] / pack[2]) + ' morceaux'],
        'Longueur maximale par morceau = PGCD(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' cm ; nombre total de morceaux = ' + pack[0] + ' ÷ ' + pack[2] + ' + ' + pack[1] + ' ÷ ' + pack[2] + ' = ' + (pack[0] / pack[2]) + ' + ' + (pack[1] / pack[2]) + ' = ' + seg + ' morceaux (ne réponds pas seulement le PGCD !).',
        { mode: 'fill', trap: 'Problème de PGCD : erreur fréquente de donner la longueur au lieu du nombre de morceaux' });
    },
    function () { // T14 [陷阱] L.C.M. 結合具體鐘面時間（幾時幾分再次同時響）
      var pack = H.pick([[12, 15, 60, '9:00'], [10, 12, 60, '9:00'], [15, 20, 60, '9:00'], [15, 18, 90, '9:30']]);
      return H.mkQ(2, 'L\'horloge A sonne toutes les ' + pack[0] + ' minutes, et l\'horloge B toutes les ' + pack[1] + ' minutes. Elles sonnent ensemble à 8:00. À quelle heure du matin sonneront-elles de nouveau ensemble ?',
        'Le matin à ' + pack[3], ['8: ' + (pack[0] + pack[1]), '8: ' + pack[1], '10:00'],
        'L.C.M.(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' min ; 8:00 plus ' + pack[2] + ' min = ' + pack[3] + '。',
        { mode: 'mc', trap: 'Conversion du PPCM en heure sur l\'horloge' });
    },
    function () { // T15 [陷阱] 用長方形瓷磚拼最小正方形（L.C.M. 求邊長 vs 所需塊數！）
      var pack = H.pick([[6, 8, 24], [6, 9, 18], [4, 6, 12], [8, 12, 24]]);
      var side = pack[2], blocks = (side / pack[0]) * (side / pack[1]);
      return H.mkQ(2, 'Avec des autocollants rectangulaires de longueur ' + pack[1] + ' cm de long et ' + pack[0] + ' cm, on forme le plus petit carré possible sans chevauchement. Combien d\'autocollants faut-il au minimum ?',
        blocks + ' autocollants', [side + ' autocollants', ((side / pack[0]) + (side / pack[1])) + ' autocollants', (blocks * 2) + ' autocollants'],
        'Côté minimal du carré = PPCM(' + pack[0] + ', ' + pack[1] + ') = ' + side + ' cm ; dans la longueur : ' + (side / pack[1]) + ' autocollants, dans la largeur : ' + (side / pack[0]) + ' autocollants, soit en tout ' + (side / pack[1]) + ' × ' + (side / pack[0]) + ' = ' + blocks + ' autocollants (ne pas répondre directement le côté ' + side + '!)。',
        { mode: 'fill', trap: 'Pavage d\'un carré par PPCM : oubli de multiplier longueur × largeur' });
    },
    function () { // T16 [陷阱] 同時分兩種禮物（問最多分給幾位小朋友，以及每人分得幾件）
      var pack = H.pick([[24, 32, 8], [18, 24, 6], [30, 42, 6], [28, 35, 7]]);
      var kids = pack[2], each = (pack[0] / kids) + (pack[1] / kids);
      return H.mkQ(2, 'Le professeur partage équitablement ' + pack[0] + ' bonbons et ' + pack[1] + ' biscuits entre le plus grand nombre possible d\'enfants, sans rien laisser. Combien de friandises (bonbons et biscuits) chaque enfant reçoit-il en tout ?',
        each + ' pièces', [kids + ' pièces', (pack[0] / kids) + ' pièces', (pack[1] / kids) + ' pièces'],
        'Nombre maximal d\'enfants = PGCD(' + pack[0] + ', ' + pack[1] + ') = ' + kids + ' enfants ; chacun reçoit ' + (pack[0] / kids) + ' bonbons + ' + (pack[1] / kids) + ' biscuits = ' + each + ' pièces.',
        { mode: 'fill', trap: 'On demande le total par enfant, pas le nombre d\'enfants' });
    },
    function () { // T17 [陷阱] 餘數相同（除以 A 和 B 均餘 1，求最小數）
      var pack = H.pick([[4, 6, 12], [6, 8, 24], [5, 6, 30], [6, 9, 18]]);
      var ans = pack[2] + 1;
      return H.mkQ(2, 'Un sac contient plus de 10 billes. Qu\'on les partage équitablement entre ' + pack[0] + ' ou ' + pack[1] + ' enfants, il en « reste toujours 1 ». Quel est le nombre minimal de billes dans ce sac ?',
        ans + ' points', [pack[2] + ' points', (pack[2] - 1) + ' points', (pack[0] * pack[1] + 1) + ' points'],
        'Cherche d\'abord PPCM(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ', puis ajoute la bille restante : ' + ans + ' points.',
        { mode: 'fill', trap: 'Problème de reste commun : PPCM + reste' });
    },
    function () { // T18 [陷阱] 兩數都是大於 1 的數，已知其中一數和 H.C.F.／L.C.M. 反推另一數
      var pack = H.pick([[12, 18, 6, 36], [8, 12, 4, 24], [10, 15, 5, 30], [16, 24, 8, 48]]);
      return H.mkQ(2, 'Le nombre A est ' + pack[0] + ', le PGCD de A et B est ' + pack[2] + ', et leur PPCM est ' + pack[3] + '. Quel est le nombre B ?',
        String(pack[1]), [String(pack[3] - pack[0]), String(pack[2] * 2), String(pack[3] / 2)],
        'D\'après la propriété « A × B = PGCD × PPCM » : B = ' + pack[2] + ' × ' + pack[3] + ' ÷ ' + pack[0] + ' = ' + pack[1] + '。',
        { mode: 'fill', trap: 'Retrouver l\'inconnu (produit = PGCD × PPCM)' });
    },
    function () { // T19 [高階] 日曆值日遇合（每隔 N 天 ＝ 週期 N＋1？小心港式「每 N 天一次」語意）
      var pack = H.pick([[4, 6, 12], [6, 8, 24], [3, 5, 15], [4, 5, 20]]);
      var startDay = H.ri(1, 5), nextDay = startDay + pack[2];
      return H.mkQ(3, '(Problème) Léo va à la bibliothèque tous les ' + pack[0] + ' jours, et Chloé y va tous les ' + pack[1] + ' jours. Ils y vont ensemble le ' + startDay + ' mai. À quelle date du mois de mai s\'y retrouveront-ils ensemble ?',
        'Le ' + nextDay + ' du mois', ['Le ' + pack[2] + ' du mois', 'Le ' + (startDay + pack[0] + pack[1]) + ' du mois', 'Le ' + (nextDay - 1) + ' du mois'],
        'L.C.M.(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' jours ; à partir du ' + startDay + ' mai, on ajoute ' + pack[2] + ' jours = le ' + nextDay + ' mai (ne réponds pas directement ' + pack[2] + ' mai en oubliant la date de départ ' + startDay + '!)。',
        { mode: 'word', trap: 'Calcul de date : oubli d\'ajouter la date de départ' });
    },
    function () { // T20 [高階] 長方形剪成最大相同正方形（無剩餘，求剪出個數）
      var pack = H.pick([[36, 24, 12], [45, 30, 15], [40, 24, 8], [48, 36, 12]]);
      var side = pack[2], cnt = (pack[0] / side) * (pack[1] / side);
      return H.mkQ(3, '(Problème) On découpe une feuille rectangulaire de longueur ' + pack[0] + ' cm de long et ' + pack[1] + ' cm en plusieurs carrés identiques les plus grands possibles, sans chute de papier. Combien de carrés peut-on découper en tout ?',
        cnt + ' autocollants', [side + ' autocollants', ((pack[0] / side) + (pack[1] / side)) + ' autocollants', (cnt * 2) + ' autocollants'],
        'Côté maximal du carré = PGCD(' + pack[0] + ', ' + pack[1] + ') = ' + side + ' cm ; sur la longueur : ' + (pack[0] / side) + ' carrés, sur la largeur : ' + (pack[1] / side) + ' carrés, soit en tout ' + (pack[0] / side) + ' × ' + (pack[1] / side) + ' = ' + cnt + ' autocollants.',
        { mode: 'word', trap: 'Découpage d\'un rectangle en plus grands carrés (PGCD puis nombre)' });
    }
  ];

  // =========================================================================
  // 05. MATH-P4-05-DISTRIB：四則混合計算（二）與乘法分配性質（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-05-DISTRIB'] = [
    function () { // T01 先乘後加
      var a = H.ri(18, 45), b = H.ri(6, 12), c = H.ri(4, 9), ans = a + b * c;
      return H.mkQ(1, 'Calcule : ' + a + ' + ' + b + ' × ' + c + ' =',
        String(ans), [String((a + b) * c), String(ans + 10), String(ans - b)],
        'Multiplication et division avant addition et soustraction : ' + a + ' + ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 先除後減
      var d = H.ri(4, 9), q = H.ri(6, 14), b = d * q, a = H.ri(q + 15, q + 45), ans = a - q;
      return H.mkQ(1, 'Calcule : ' + a + ' − ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(Math.round((a - b) / d) || ans + 5), String(a + q), String(ans + 2)],
        'Calcule d\'abord la division ' + b + ' ÷ ' + d + ' = ' + q + ', puis calcule ' + a + ' − ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 括號優先（先加後乘）
      var a = H.ri(12, 26), b = H.ri(8, 19), c = H.ri(4, 8), ans = (a + b) * c;
      return H.mkQ(1, 'Calcule : (' + a + ' + ' + b + ') × ' + c + ' =',
        String(ans), [String(a + b * c), String(a * c + b), String(ans + c)],
        'Calculer d\'abord entre parenthèses : ' + a + ' + ' + b + ' = ' + (a + b) + ', puis multiplié par ' + c + ' pour obtenir ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 括號優先（先減後除）
      var d = H.ri(4, 9), q = H.ri(7, 16), b = H.ri(14, 32), a = d * q + b;
      return H.mkQ(1, 'Calcule : (' + a + ' − ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(Math.max(1, q - 2)), String(d * q)],
        'Calculer d\'abord entre parenthèses : ' + a + ' − ' + b + ' = ' + (a - b) + ', puis divise par ' + d + ' pour obtenir ' + q + '。', { mode: 'fill' });
    },
    function () { // T05 雙乘相加（兩組乘法同時算）
      var a = H.ri(6, 12), b = H.ri(5, 9), c = H.ri(4, 11), d = H.ri(3, 8);
      var ans = a * b + c * d;
      return H.mkQ(1, 'Calcule : ' + a + ' × ' + b + ' + ' + c + ' × ' + d + ' =',
        String(ans), [String((a * b + c) * d), String(ans + 10), String(Math.abs(a * b - c * d))],
        'Calcule d\'abord les deux multiplications : ' + (a * b) + ' + ' + (c * d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 乘法分配律正向展開 (a + b) × c
      var a = H.pick([20, 30, 40, 50]), b = H.ri(2, 6), c = H.ri(4, 8);
      return H.mkQ(1, 'D\'après la distributivité de la multiplication, (' + a + ' + ' + b + ') × ' + c + ' est égal à quelle expression ?',
        a + ' × ' + c + ' + ' + b + ' × ' + c,
        [a + ' × ' + c + ' + ' + b, a + ' + ' + b + ' × ' + c, a + ' × ' + b + ' + ' + c],
        'Distributivité : chaque terme entre parenthèses est multiplié séparément par ' + c + ', soit ' + a + ' × ' + c + ' + ' + b + ' × ' + c + '。', { mode: 'mc' });
    },
    function () { // T07 乘法分配律逆向抽出公因數（加法湊 100）
      var c = H.ri(13, 39), a = H.ri(23, 67), b = 100 - a, ans = c * 100;
      return H.mkQ(1, 'Calcul malin par distributivité de la multiplication : ' + c + ' × ' + a + ' + ' + c + ' × ' + b + ' =',
        String(ans), [String(c * 10), String(ans + c), String(c * (a - b) > 0 ? c * (a - b) : ans - 100)],
        'Mets en facteur commun ' + c + '：' + c + ' × (' + a + ' + ' + b + ') = ' + c + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 乘法分配律逆向抽出公因數（減法湊 100）
      var c = H.ri(14, 48), b = H.ri(17, 45), a = 100 + b, ans = c * 100;
      return H.mkQ(1, 'Calcul malin par distributivité de la multiplication : ' + c + ' × ' + a + ' − ' + c + ' × ' + b + ' =',
        String(ans), [String(c * 10), String(ans + 100), String(c * (a + b))],
        'Mets en facteur commun ' + c + '：' + c + ' × (' + a + ' − ' + b + ') = ' + c + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 拆數巧算（× 101 或 × 102）
      var k = H.pick([101, 102]), a = H.ri(23, 68), ans = a * k;
      return H.mkQ(1, 'Calcul astucieux par distributivité de la multiplication : ' + a + ' × ' + k + ' =',
        String(ans), [String(a * 100 + 1), String(a * 100 + (k - 100)), String(ans + 10)],
        'Décompose ' + k + ' décomposé en (100 + ' + (k - 100) + ')：' + a + ' × 100 + ' + a + ' × ' + (k - 100) + ' = ' + (a * 100) + ' + ' + (a * (k - 100)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 拆數巧算（× 99 或 × 98）
      var k = H.pick([99, 98]), a = H.ri(21, 56), ans = a * k;
      return H.mkQ(1, 'Calcul astucieux par distributivité de la multiplication : ' + a + ' × ' + k + ' =',
        String(ans), [String(a * 100 - 1), String(a * 100 + a * (100 - k)), String(ans - 10)],
        'Décompose ' + k + ' écrit comme (100 - ' + (100 - k) + ')：' + a + ' × 100 − ' + a + ' × ' + (100 - k) + ' = ' + (a * 100) + ' − ' + (a * (100 - k)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 連減性質（a － b － c ＝ a － (b ＋ c)）
      var b = H.ri(34, 68), c = 100 - b, a = H.ri(235, 485), ans = a - 100;
      return H.mkQ(1, 'Calcul astucieux : ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        'Soustraire deux nombres de suite revient à soustraire leur somme : ' + a + ' − (' + b + ' + ' + c + ') = ' + a + ' − 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 兩步購物綜合列式
      var name = H.pick(H.NAMES), p1 = H.ri(14, 28), p2 = H.ri(8, 16), qty = H.ri(3, 6);
      var tot = (p1 + p2) * qty;
      return H.mkQ(1, name + ' On achète ' + qty + ' lots de papeterie, chaque lot comprenant un cahier à ' + p1 + ' € et un stylo à ' + p2 + ' €. Combien doit-on payer au total ? (Écris l\'expression avec des parenthèses)',
        tot + ' €', [(p1 + p2 * qty) + ' €', (p1 * qty + p2) + ' €', (tot + p2) + ' €'],
        'Expression : (' + p1 + ' + ' + p2 + ') × ' + qty + ' = ' + (p1 + p2) + ' × ' + qty + ' = ' + tot + ' €.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 隱藏「× 1」的分配律（a × 99 ＋ a）
      var a = H.ri(24, 69), ans = a * 100;
      return H.mkQ(2, 'Calcul astucieux : ' + a + ' × 99 + ' + a + ' = (attention, le dernier ' + a + ' vaut ' + a + ' × 1!)',
        String(ans), [String(a * 99), String(a * 99 + 1), String(a * 101)],
        a + ' × 99 + ' + a + ' × 1 = ' + a + ' × (99 + 1) = ' + a + ' × 100 = ' + ans + '。',
        { mode: 'fill', trap: 'Terme × 1 caché dans la distributivité' });
    },
    function () { // T14 [陷阱] 同級乘除切勿亂加括號湊整！（如 72 ÷ 8 × 9 ≠ 72 ÷ 72）
      var a = H.pick([48, 56, 64, 72]), b = 8, c = H.ri(3, 6);
      var ans = (a / b) * c;
      return H.mkQ(2, 'Calcule : ' + a + ' ÷ ' + b + ' × ' + c + ' = (attention : × et ÷ ont la même priorité, on calcule de gauche à droite !)',
        String(ans), [String(Math.max(1, Math.round(a / (b * c)))), String(a * c / b + 2), String(a / b + c)],
        'La multiplication et la division ont la même priorité et se calculent de gauche à droite : ' + a + ' ÷ ' + b + ' = ' + (a / b) + ', puis multiplié par ' + c + ' pour obtenir ' + ans + ' (il ne faut pas multiplier avant de diviser !).',
        { mode: 'fill', trap: 'Calcul erroné de la multiplication à droite avant la division de même priorité' });
    },
    function () { // T15 [陷阱] 加減同級湊整陷阱（a － b ＋ c ≠ a － (b ＋ c)）
      var a = H.ri(140, 190), b = H.ri(35, 55), c = H.ri(25, 45);
      var ans = a - b + c;
      return H.mkQ(2, 'Calcule : ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - (b + c)), String(a + b + c), String(ans + 10)],
        'L\'addition et la soustraction ont la même priorité, de gauche à droite : ' + a + ' − ' + b + ' = ' + (a - b) + ', puis en ajoutant ' + c + ' pour obtenir ' + ans + ' (attention à ne pas mettre + ' + c + ' dans les parenthèses après un signe - en le transformant en soustraction !).',
        { mode: 'fill', trap: 'Confondre a - b + c avec a - (b + c)' });
    },
    function () { // T16 [陷阱] 除法沒有「除數分配律」！
      return H.mkQ(2, 'Dans laquelle des égalités suivantes les deux membres ne sont-ils PAS égaux ? (Attention : on ne peut pas distribuer la division sur le diviseur !)',
        '120 ÷ (4 + 6) = 120 ÷ 4 + 120 ÷ 6',
        ['(40 + 60) ÷ 5 = 40 ÷ 5 + 60 ÷ 5', '25 × (4 + 8) = 25 × 4 + 25 × 8', '180 ÷ 6 ÷ 3 = 180 ÷ (6 × 3)'],
        '120 ÷ (4 + 6) = 120 ÷ 10 = 12, mais 120 ÷ 4 + 120 ÷ 6 = 30 + 20 = 50 : les deux résultats sont totalement différents !',
        { mode: 'mc', trap: 'Erreur : appliquer la distributivité au diviseur' });
    },
    function () { // T17 [陷阱] 連除性質巧算（a ÷ b ÷ c ＝ a ÷ (b × c)）
      var k = H.ri(4, 15), a = k * 20;
      return H.mkQ(2, 'Calcul astucieux avec les divisions successives : ' + a + ' ÷ 4 ÷ 5 =',
        String(k), [String(k * 5), String(k * 4), String(k * 20)],
        'Diviser successivement par deux nombres revient à diviser par leur produit : ' + a + ' ÷ (4 × 5) = ' + a + ' ÷ 20 = ' + k + '。',
        { mode: 'fill', trap: 'Erreur dans les divisions successives : soustraire les diviseurs ou diviser d\'abord la fin' });
    },
    function () { // T18 [陷阱] 括號決定結果（問哪道列式才正確）
      var tot = H.ri(80, 120), spent = H.ri(24, 44), days = 4;
      return H.mkQ(2, 'Léo avait ' + tot + ' € et a dépensé ' + spent + ' € pour des livres, puis a réparti le reste équitablement sur ' + days + ' jours comme argent de poche. Quelle expression en ligne permet de trouver l\'argent de poche par jour ?',
        '(' + tot + ' − ' + spent + ') ÷ ' + days,
        [tot + ' − ' + spent + ' ÷ ' + days, tot + ' ÷ ' + days + ' − ' + spent, '(' + tot + ' + ' + spent + ') ÷ ' + days],
        'Il faut d\'abord calculer le reste (mettre la soustraction entre parenthèses), puis diviser par ' + days + '：(' + tot + ' − ' + spent + ') ÷ ' + days + '。',
        { mode: 'mc', trap: 'Oubli des parenthèses dans l\'expression (expression fausse = 0 point)' });
    },
    function () { // T19 [高階] 必須用括號列式的兩步找回／均分應用題
      var name = H.pick(H.NAMES), paid = 200, p = H.ri(18, 28), q = H.ri(4, 6);
      var rem = paid - p * q;
      var friends = 2;
      if (rem % 2 !== 0) { p += 1; rem = paid - p * q; }
      var each = rem / friends;
      return H.mkQ(3, '(Problème avec calcul, parenthèses obligatoires) ' + name + ' Avec 200 €, on achète des crayons de couleur à ' + q + ' boîtes de biscuits à ' + p + ' €, puis on partage le reste équitablement entre 2 petites sœurs. Combien chaque sœur reçoit-elle ?',
        each + ' €', [rem + ' €', (paid - p * q / 2) + ' €', (each + 5) + ' €'],
        'Expression : (200 - ' + p + ' × ' + q + ') ÷ 2 = (200 − ' + (p * q) + ') ÷ 2 = ' + rem + ' ÷ 2 = ' + each + ' €.',
        { mode: 'word', trap: 'Il faut mettre des parenthèses dans l\'expression (sinon la division se fait avant la soustraction)' });
    },
    function () { // T20 [高階] 乘法分配律變式（雙倍轉換：36×28 ＋ 72×36）
      var c = H.ri(12, 29), a = H.ri(24, 46), halfB = (100 - a) / 2;
      if ((100 - a) % 2 !== 0) { a += 1; halfB = (100 - a) / 2; }
      var ans = c * 100;
      return H.mkQ(3, '(Calcul avancé) Sans poser l\'opération, calcule astucieusement par distributivité : ' + c + ' × ' + a + ' + ' + (2 * c) + ' × ' + halfB + ' =',
        String(ans), [String(c * (a + halfB)), String(ans + c), String(ans * 2)],
        'Décompose ' + (2 * c) + ' × ' + halfB + ' s\'écrit ' + c + ' × (2 × ' + halfB + ') = ' + c + ' × ' + (2 * halfB) + '; puis on met en facteur ' + c + '：' + c + ' × (' + a + ' + ' + (2 * halfB) + ') = ' + c + ' × 100 = ' + ans + '!',
        { mode: 'word', trap: 'Transformer un multiple puis utiliser la distributivité' });
    }
  ];

  // =========================================================================
  // 06. MATH-P4-06-IMPROPER：真分數、假分數與帶分數互化（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-06-IMPROPER'] = [
    function () { // T01 分類真分數
      var d = H.ri(5, 11), n = H.ri(2, d - 1);
      return H.mkQ(1, 'Laquelle des fractions suivantes est une « fraction propre » ?',
        n + '/' + d, [d + '/' + d, (d + 2) + '/' + d, '1 et 1/' + d],
        'Dans une fraction propre, le numérateur est toujours inférieur au dénominateur (valeur < 1) ; seule ' + n + '/' + d + ' convient.', { mode: 'mc' });
    },
    function () { // T02 分類假分數（含分子等於分母！）
      var d = H.ri(4, 9), n = d + H.ri(1, 5);
      return H.mkQ(1, 'Laquelle des fractions suivantes est une « fraction impropre » ?',
        n + '/' + d, [(d - 1) + '/' + d, '2 et 1/' + d, '1/' + d],
        'Dans une fraction impropre, le numérateur est supérieur ou égal au dénominateur (valeur ≥ 1), donc ' + n + '/' + d + ' est une fraction impropre.', { mode: 'mc' });
    },
    function () { // T03 帶分數化假分數
      var w = H.ri(2, 6), d = H.ri(3, 9), r = H.ri(1, d - 1);
      var num = w * d + r;
      return H.mkQ(1, 'Convertis le nombre mixte « ' + w + ' et ' + r + '/' + d + ' » en fraction impropre :',
        num + '/' + d, [(w * r + d) + '/' + d, (w + r) + '/' + d, (num + 1) + '/' + d],
        'Numérateur = entier × dénominateur + numérateur initial = ' + w + ' × ' + d + ' + ' + r + ' = ' + num + ', le dénominateur ne change pas, on obtient ' + num + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T04 假分數化帶分數
      var d = H.ri(4, 9), w = H.ri(2, 6), r = H.ri(1, d - 1);
      while (H.gcd(r, d) !== 1) r = 1;
      var num = w * d + r;
      return H.mkQ(1, 'Convertis la fraction impropre « ' + num + '/' + d + ' » en nombre mixte :',
        w + ' et ' + r + '/' + d, [(w - 1) + ' et ' + (r + d) + '/' + d, r + ' et ' + w + '/' + d, (w + 1) + ' et ' + r + '/' + d],
        num + ' ÷ ' + d + ' = ' + w + ' … ' + r + ', le quotient donne la partie entière et le reste le numérateur, soit ' + w + ' et ' + r + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T05 假分數化整數（剛好整除）
      var d = H.ri(3, 9), w = H.ri(3, 8), num = d * w;
      return H.mkQ(1, 'Convertis la fraction impropre « ' + num + '/' + d + ' » en nombre entier :',
        String(w), [w + '/' + d, String(w + 1), String(w - 1)],
        num + ' ÷ ' + d + ' = ' + w + ' (sans reste), ce qui donne exactement l\'entier ' + w + '。', { mode: 'fill' });
    },
    function () { // T06 整數化指定分母的假分數
      var w = H.ri(3, 7), d = H.ri(4, 9);
      return H.mkQ(1, 'Écris le nombre entier « ' + w + ' » sous forme de fraction impropre de dénominateur ' + d + ' :',
        (w * d) + '/' + d, [w + '/' + d, (w + d) + '/' + d, (w * d + 1) + '/' + d],
        '1 = ' + d + '/' + d + ', donc ' + w + ' = ' + (w * d) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T07 帶分數包含多少個單位分數（1/d）
      var w = H.ri(2, 5), d = H.ri(4, 8), r = H.ri(1, d - 1);
      var cnt = w * d + r;
      return H.mkQ(1, '"' + w + ' et ' + r + '/' + d + ' », combien y a-t-il de 1/' + d + '?',
        cnt + ' pommes', [(w + r) + ' pommes', (w * d) + ' pommes', r + ' pommes'],
        'Convertis d\'abord en fraction impropre : ' + cnt + '/' + d + ', il y en a donc ' + cnt + ' fois 1/' + d + '。', { mode: 'fill' });
    },
    function () { // T08 帶分數拆分成「整數 ＋ 真分數」
      var w = H.ri(3, 8), d = H.ri(5, 9), r = H.ri(1, d - 1);
      return H.mkQ(1, '"' + w + ' et ' + r + '/' + d + ' » est égal à laquelle des expressions suivantes ?',
        w + ' + ' + r + '/' + d, [w + ' × ' + r + '/' + d, w + ' − ' + r + '/' + d, w + ' ÷ ' + r + '/' + d],
        'Un nombre mixte représente la partie entière « plus » la fraction propre, soit ' + w + ' + ' + r + '/' + d + ' (et non une multiplication !).', { mode: 'mc' });
    },
    function () { // T09 數線上假分數的位置（兩整數之間）
      var d = H.ri(4, 7), w = H.ri(2, 5), r = H.ri(1, d - 1), num = w * d + r;
      return H.mkQ(1, 'La fraction impropre « ' + num + '/' + d + ' » se situe entre quels deux entiers consécutifs ?',
        w + ' et ' + (w + 1), [(w - 1) + ' et ' + w, (w + 1) + ' et ' + (w + 2), '0 et 1'],
        num + '/' + d + ' = ' + w + ' et ' + r + '/' + d + ', supérieur à ' + w + ' et inférieur à ' + (w + 1) + '。', { mode: 'mc' });
    },
    function () { // T10 比較帶分數與假分數大小
      var d = H.ri(4, 7), w = H.ri(2, 5), r = H.ri(1, d - 2);
      var leftNum = w * d + r, rightNum = leftNum + 1;
      return H.mkQ(1, 'Compare : « ' + w + ' et ' + r + '/' + d + ' » et « ' + rightNum + '/' + d + ' », lequel est le plus grand ?',
        rightNum + '/' + d + ' est plus grand', [w + ' et ' + r + '/' + d + ' est plus grand', 'Les deux sont égaux', 'Impossible de comparer'],
        w + ' et ' + r + '/' + d + ' = ' + leftNum + '/' + d + ' ＜ ' + rightNum + '/' + d + '。', { mode: 'mc' });
    },
    function () { // T11 假分數化帶分數並約至最簡
      var w = H.ri(2, 5), half = H.ri(2, 5), d = half * 2, num = w * d + half;
      return H.mkQ(1, 'Convertis la fraction impropre « ' + num + '/' + d + ' » en nombre mixte et simplifie-le sous forme irréductible :',
        w + ' et 1/2', [w + ' et ' + half + '/' + d, (w + 1) + ' et 1/2', w + ' et 1/' + d],
        num + ' ÷ ' + d + ' = ' + w + ' … ' + half + ' → ' + w + ' et ' + half + '/' + d + ', et en simplifiant on obtient ' + w + ' et 1/2.', { mode: 'fill' });
    },
    function () { // T12 除法寫成分數形式（a ÷ b ＝ a/b）
      var d = H.ri(4, 7), w = H.ri(2, 4), r = 1, a = w * d + r;
      return H.mkQ(1, 'Décompose ' + a + ' pizzas sont partagées équitablement entre ' + d + ' élèves. Quelle part de pizza reçoit chacun ? (Réponds par un nombre mixte)',
        w + ' et ' + r + '/' + d + ' biscuits', [d + '/' + a + ' biscuits', (w + 1) + ' biscuits', w + ' et ' + d + '/' + r + ' biscuits'],
        a + ' ÷ ' + d + ' = ' + a + '/' + d + ' = ' + w + ' et ' + r + '/' + d + ' biscuits.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 分子等於分母（如 7/7）是真分數還是假分數？
      var d = H.ri(5, 12);
      return H.mkQ(2, 'Comment lit-on correctement la fraction « ' + d + '/' + d + ' » est quel type de fraction ?',
        'Fraction impropre', ['Fraction propre', 'Nombre mixte', 'Ni une fraction propre ni une fraction impropre'],
        'Par définition, une fraction impropre a un « numérateur supérieur ou ÉGAL au dénominateur » (valeur ≥ 1), donc ' + d + '/' + d + ' (= 1) est bien une fraction impropre !',
        { mode: 'mc', trap: 'Croire qu\'une fraction avec numérateur = dénominateur est une fraction propre' });
    },
    function () { // T14 [陷阱] 未知數使分數成真／假分數（最大真分數與最小假分數）
      var d = H.ri(6, 13);
      return H.mkQ(2, 'Si « a/' + d + ' » est la plus grande fraction propre et « b/' + d + ' » est la plus petite fraction impropre (avec a et b entiers positifs), calcule a + b :',
        String(2 * d - 1), [String(2 * d), String(2 * d + 1), String(d)],
        'Numérateur de la plus grande fraction propre : a = ' + (d - 1) + '; numérateur de la plus petite fraction impropre : b = ' + d + ' (attention à ne pas confondre avec ' + (d + 1) + '!)；a + b = ' + (2 * d - 1) + '。',
        { mode: 'fill', trap: 'Croire que le numérateur de la plus petite fraction impropre est d + 1' });
    },
    function () { // T15 [陷阱] 整數拆借 1 改寫（用於退位減法：5 ＝ 4 又 8/8）
      var w = H.ri(4, 9), d = H.ri(5, 11);
      return H.mkQ(2, 'Transforme l\'entier ' + w + ' en empruntant 1 pour l\'écrire sous forme fractionnaire : ' + w + ' = ' + (w - 1) + ' et □/' + d + '. Quel nombre faut-il écrire dans la case □ ?',
        String(d), [String(w), '1', String(d - 1)],
        'Le 1 emprunté = ' + d + '/' + d + ', donc ' + w + ' = ' + (w - 1) + ' et ' + d + '/' + d + '。',
        { mode: 'fill', trap: 'Emprunter 1 et l\'écrire avec numérateur = dénominateur' });
    },
    function () { // T16 [陷阱] 帶分數借 1 化假分數分子（如 3 又 2/7 ＝ 2 又 9/7）
      var w = H.ri(3, 8), d = H.ri(5, 10), r = H.ri(1, d - 2);
      var newR = d + r;
      return H.mkQ(2, 'Réécriture par emprunt : « ' + w + ' et ' + r + '/' + d + ' = ' + (w - 1) + ' et □/' + d + ' », quel nombre doit-on mettre dans □ ?',
        String(newR), [String(r + 1), String(d - r), String(10 + r)],
        'On emprunte 1 à la partie entière pour obtenir ' + d + '/' + d + ', puis on ajoute le ' + r + '/' + d + ' pour obtenir ' + newR + '/' + d + ' initial (et non + 10 !).',
        { mode: 'fill', trap: 'Croire qu\'emprunter 1 dans un nombre mixte ajoute 10' });
    },
    function () { // T17 [陷阱] 排序：混合真分數、假分數、帶分數與整數（全對才給分）
      var d = 5;
      // 9/5 (=1 4/5), 2, 1 又 3/5 (=8/5), 11/5 (=2 1/5)
      return H.mkQ(2, 'Range les quatre nombres suivants du PLUS PETIT au PLUS GRAND : 2 ; 9/5 ; 1 et 3/5 ; 11/5 (tout juste requis) :',
        '1 et 3/5 < 9/5 < 2 < 11/5',
        ['9/5 < 1 et 3/5 < 2 < 11/5', '1 et 3/5 < 2 < 9/5 < 11/5', '11/5 < 2 < 9/5 < 1 et 3/5'],
        'Convertis tout en fractions impropres de même dénominateur : 1 et 3/5 = 8/5 ; 9/5 ; 2 = 10/5 ; 11/5. Dans l\'ordre croissant : 1 et 3/5 < 9/5 < 2 < 11/5.',
        { mode: 'mc', trap: 'Comparer et ranger des fractions de formes différentes' });
    },
    function () { // T18 [陷阱] 帶分數分子反比大於分母之非標準寫法整理
      var w = H.ri(2, 5), d = H.ri(4, 7), extra = d + H.ri(1, d - 1);
      var trueW = w + 1, trueR = extra - d;
      while (H.gcd(trueR, d) !== 1) { extra = d + 1; trueR = 1; }
      return H.mkQ(2, 'Réécris le nombre fractionnaire non standard « ' + w + ' et ' + extra + '/' + d + ' » en nombre mixte standard (la partie fractionnaire doit être une fraction propre irréductible) :',
        trueW + ' et ' + trueR + '/' + d,
        [w + ' et ' + trueR + '/' + d, (trueW + 1) + ' et ' + trueR + '/' + d, trueW + ' et ' + extra + '/' + d],
        extra + '/' + d + ' = 1 et ' + trueR + '/' + d + ', plus l\'entier ' + w + ' pour obtenir ' + trueW + ' et ' + trueR + '/' + d + '。',
        { mode: 'fill', trap: 'Reporter l\'excédent de la fraction impropre vers la partie entière' });
    },
    function () { // T19 [高階] 單位分數補滿至下一個整數
      var w = H.ri(2, 5), d = H.ri(5, 9), r = H.ri(1, d - 1);
      var num = w * d + r, need = d - r, nextW = w + 1;
      return H.mkQ(3, '(Défi) À la fraction impropre « ' + num + '/' + d + ' », combien de « 1/' + d + ' » faut-il ajouter au minimum pour obtenir le plus petit entier supérieur ? Quel est cet entier ?',
        'Ajouter ' + need + ' fois pour obtenir l\'entier ' + nextW,
        ['Ajouter ' + r + ' fois pour obtenir l\'entier ' + nextW, 'Ajouter ' + need + ' fois pour obtenir l\'entier ' + w, 'Ajouter ' + (need + d) + ' fois pour obtenir l\'entier ' + (nextW + 1)],
        num + '/' + d + ' = ' + w + ' et ' + r + '/' + d + ', pour atteindre l\'entier suivant ' + nextW + ' , il manque ' + need + '/' + d + ', soit ' + need + ' fois 1/' + d + '。',
        { mode: 'mc', trap: 'Compléter jusqu\'à l\'entier suivant' });
    },
    function () { // T20 [高階] 分數的實物重量分配應用題（列式應用題）
      var kg = H.ri(11, 19), bags = H.pick([4, 6, 8]);
      while (kg % bags === 0) kg += 1;
      var ans = H.mixedFrac(kg, bags);
      return H.mkQ(3, '(Problème avec calcul) On pose ' + kg + ' kg de riz sont répartis équitablement en ' + bags + ' sacs. Quelle est la masse de chaque sac en kg ? (Réponds par un nombre mixte irréductible)',
        ans + ' kg', [H.frac(bags, kg) + ' kg', Math.floor(kg / bags) + ' kg', (Math.floor(kg / bags) + 1) + ' kg'],
        'Calcul en ligne : ' + kg + ' ÷ ' + bags + ' = ' + kg + '/' + bags + ' = ' + ans + ' kg (attention à simplifier sous forme irréductible !).',
        { mode: 'word', trap: 'Division convertie en nombre mixte irréductible' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['fr'];
  B.P4 = B.P4 || {};

  // =========================================================================
  // 07. MATH-P4-07-EQUIV：擴分、約分與最簡等值分數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-07-EQUIV'] = [
    function () { // T01 看分數條寫最簡分數（附 SVG）
      var pack = H.pick([[8, 4, '1/2'], [8, 6, '3/4'], [10, 4, '2/5'], [12, 4, '1/3'], [12, 9, '3/4'], [10, 6, '3/5']]);
      return H.mkQ(1, 'Le rectangle ci-joint est partagé en parts égales. Quelle fraction de la figure entière est coloriée ? (Simplifie sous forme irréductible)',
        pack[2], [pack[1] + '/' + pack[0], H.frac(pack[0] - pack[1], pack[0]), '1/' + pack[1]],
        'La figure est divisée en ' + pack[0] + ' parts, partie coloriée : ' + pack[1] + ' parts, soit ' + pack[1] + '/' + pack[0] + ', qui se simplifie en ' + pack[2] + '。',
        { mode: 'fill', svg: H.SVG4.fracBar(pack[0], pack[1]) });
    },
    function () { // T02 基本擴分填分子
      var d = H.pick([3, 4, 5, 7]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var k = H.ri(2, 6);
      return H.mkQ(1, 'Complète la fraction équivalente : ' + n + '/' + d + ' = □/' + (d * k) + '. Quel nombre faut-il écrire dans la case □ ?',
        String(n * k), [String(n + k), String(n * (k - 1) || 1), String(d * k - n)],
        'Pour le dénominateur, ' + d + ' × ' + k + ' donne ' + (d * k) + '; on multiplie donc aussi le numérateur par ' + k + '：' + n + ' × ' + k + ' = ' + (n * k) + '。', { mode: 'fill' });
    },
    function () { // T03 基本擴分填分母
      var d = H.pick([4, 5, 6, 7]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var k = H.ri(3, 7);
      return H.mkQ(1, 'Complète la fraction équivalente : ' + n + '/' + d + ' = ' + (n * k) + '/□, quel nombre doit-on écrire dans □ ?',
        String(d * k), [String(d + k), String(d * (k - 1)), String(n * k + d)],
        'Le numérateur a été multiplié par ' + k + ', donc on multiplie aussi le dénominateur par ' + k + '：' + d + ' × ' + k + ' = ' + (d * k) + '。', { mode: 'fill' });
    },
    function () { // T04 基本約分至最簡
      var base = H.pick([[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [5, 6], [3, 7]]);
      var k = H.ri(3, 8);
      var nn = base[0] * k, dd = base[1] * k;
      return H.mkQ(1, 'Simplifie la fraction « ' + nn + '/' + dd + ' » sous forme irréductible :',
        base[0] + '/' + base[1], [H.frac(base[0], base[1] + 1), (base[0] * 2) + '/' + (base[1] * 2), base[1] + '/' + base[0]],
        'On divise le numérateur et le dénominateur par leur PGCD ' + k + '：' + nn + '/' + dd + ' = ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T05 判斷哪一個是最簡分數
      var base = H.pick(['5/8', '7/9', '4/7', '5/12', '7/10']);
      return H.mkQ(1, 'Laquelle des fractions suivantes est déjà une « fraction irréductible » ?',
        base, ['6/9', '8/12', '10/15'],
        base + ' a pour seul diviseur commun entre son numérateur et son dénominateur 1 et ne peut plus être simplifiée ; les trois autres peuvent encore être réduites.', { mode: 'mc' });
    },
    function () { // T06 辨別等值分數
      var base = H.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      var k = H.ri(3, 6);
      var eq = (base[0] * k) + '/' + (base[1] * k);
      return H.mkQ(1, 'Laquelle des fractions suivantes est équivalente à « ' + base[0] + '/' + base[1] + ' » ?',
        eq, [(base[0] + k) + '/' + (base[1] + k), (base[0] * k) + '/' + (base[1] * (k + 1)), (base[0] * 2) + '/' + (base[1] * 3)],
        'On multiplie le numérateur et le dénominateur par ' + k + ' pour obtenir ' + eq + ' (il ne faut surtout pas « ajouter » le même nombre au numérateur et au dénominateur !).', { mode: 'mc' });
    },
    function () { // T07 連續等式擴分
      var n = 2, d = 5;
      var k1 = H.pick([2, 3]), k2 = H.pick([4, 6]);
      return H.mkQ(1, 'Complète la fraction équivalente : ' + n + '/' + d + ' = ' + (n * k1) + '/' + (d * k1) + ' = □/' + (d * k2) + ', quel nombre doit remplacer □ ?',
        String(n * k2), [String(n * k1 + k2), String(d * k2 - n), String(n * k2 + 1)],
        'est formé de ' + n + '/' + d + ' amplifiée par ' + k2 + ' fois : ' + n + ' × ' + k2 + ' = ' + (n * k2) + '。', { mode: 'fill' });
    },
    function () { // T08 用通分（擴分）比較兩個異分母分數
      var pack = H.pick([
        ['2/3', '3/4', '3/4 est plus grand', '2/3 = 8/12，3/4 = 9/12'],
        ['3/5', '7/10', '7/10 est plus grand', '3/5 = 6/10 ＜ 7/10'],
        ['5/6', '7/8', '7/8 est plus grand', '5/6 = 20/24，7/8 = 21/24'],
        ['4/5', '7/10', '4/5 est plus grand', '4/5 = 8/10 ＞ 7/10']
      ]);
      return H.mkQ(1, 'Comparer en amplifiant « ' + pack[0] + ' » et « ' + pack[1] + ' », lequel est le plus grand ?',
        pack[2], [pack[2] === pack[0] + ' est plus grand' ? pack[1] + ' est plus grand' : pack[0] + ' est plus grand', 'Les deux sont égaux', 'Impossible de comparer'],
        'Comparer au même dénominateur : ' + pack[3] + ', donc ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T09 帶分數部分約簡
      var w = H.ri(2, 6), base = H.pick([[1, 2], [2, 3], [3, 4], [2, 5]]), k = H.ri(2, 5);
      return H.mkQ(1, 'Convertis le nombre mixte « ' + w + ' et ' + (base[0] * k) + '/' + (base[1] * k) + ' » sous forme irréductible :',
        w + ' et ' + base[0] + '/' + base[1],
        [(w / k > 1 ? Math.floor(w / k) : 1) + ' et ' + base[0] + '/' + base[1], w + ' et ' + (base[0] * 2) + '/' + (base[1] * 2), (w + 1) + ' et ' + base[0] + '/' + base[1]],
        'Pour simplifier, on divise seulement le numérateur et le dénominateur de la partie fractionnaire par ' + k + ', la partie entière ' + w + ' ne change pas, on obtient ' + w + ' et ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T10 大數約簡（雙重公因數）
      var base = H.pick([[3, 4], [2, 3], [3, 5], [5, 6]]), k = H.pick([6, 8, 9, 12]);
      return H.mkQ(1, 'Écris « ' + (base[0] * k) + '/' + (base[1] * k) + ' » en fraction irréductible :',
        base[0] + '/' + base[1], [(base[0] * 2) + '/' + (base[1] * 2), (base[0] * 3) + '/' + (base[1] * 3), base[1] + '/' + base[0]],
        'Le PGCD du numérateur et du dénominateur est ' + k + ', on divise les deux par ' + k + ' pour obtenir ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T11 幾分之幾生活題（約至最簡）
      var tot = H.pick([24, 30, 36, 40]), part = H.pick([12, 15, 18, 20]);
      if (part >= tot) part = tot / 2;
      var ans = H.frac(part, tot);
      return H.mkQ(1, 'La classe 4A compte ' + tot + ' élèves, dont ' + part + ' portent des lunettes. Quelle fraction de la classe porte des lunettes ? (Simplifier au maximum)',
        ans, [part + '/' + tot, H.frac(tot - part, tot), '1/2' === ans ? '1/3' : '1/2'],
        part + '/' + tot + ' se simplifie en ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 等值分數概念（分子分母同加一數值會變）
      return H.mkQ(1, 'Si on [ajoute 2] au numérateur et au dénominateur de la fraction « 2/3 », elle devient « 4/5 ». Comment change la valeur de la fraction ?',
        'Il grandit', ['Elle ne change pas', 'Il rétrécit', 'Elle devient 2 fois plus grande'],
        'Pour obtenir une fraction équivalente, on doit « multiplier », jamais « additionner » ! 2/3 = 10/15 et 4/5 = 12/15 : ajouter un même nombre positif augmente la fraction.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 分子加上某數，分母要乘多少／加多少才保持等值？
      var n = H.pick([2, 3]), d = H.pick([5, 7]), k = H.pick([3, 4]);
      var addN = n * (k - 1), addD = d * (k - 1);
      return H.mkQ(2, 'Pour la fraction « ' + n + '/' + d + ' », si on ajoute ' + addN + ' au numérateur, combien faut-il [ajouter] au dénominateur pour que la fraction garde la même valeur ?',
        String(addD), [String(addN), String(d * k), String(k)],
        'Le numérateur passe de ' + n + ' donne ' + (n + addN) + ' (multiplié par ' + k + ' ), donc le dénominateur doit aussi être multiplié par ' + k + ' donne ' + (d * k) + ', c\'est-à-dire qu\'on ajoute ' + (d * k) + ' − ' + d + ' = ' + addD + ' (ne pas ajouter simplement ' + addN + '!)。',
        { mode: 'fill', trap: 'Trouver l\'ajout au dénominateur après un ajout au numérateur (passer par le facteur)' });
    },
    function () { // T14 [陷阱] 單位換算分數化最簡（如 45 分鐘佔 1 小時幾分之幾）
      var pack = H.pick([
        ['45 minutes', '1 heure', '3/4', '45/60', '9/20', '4/5'],
        ['40 minutes', '1 heure', '2/3', '4/10', '2/5', '3/5'],
        ['25 cm', '1 m', '1/4', '1/40', '25/100', '1/5'],
        ['600 mL', '1 L', '3/5', '3/50', '6/10', '2/3'],
        ['750 g', '1 kg', '3/4', '3/40', '7/10', '4/5']
      ]);
      return H.mkQ(2, '"' + pack[0] + ' » représente quelle fraction de « ' + pack[1] + ' » ? (Fraction irréductible obligatoire)',
        pack[2], [pack[3], pack[4], pack[5]],
        'Convertir d\'abord dans la même unité puis simplifier : ' + pack[0] + ' ÷ ' + pack[1] + ' = ' + pack[2] + '。',
        { mode: 'fill', trap: 'Conversion d\'unités et fraction irréductible' });
    },
    function () { // T15 [陷阱] 找出分數之間的中間分數（把兩邊擴分）
      var pack = H.pick([
        ['1/3', '1/2', '5/12', '1/4', '2/3', '7/12'],
        ['2/5', '3/5', '1/2', '1/3', '2/3', '3/4'],
        ['1/4', '1/3', '7/24', '1/5', '1/2', '5/12']
      ]);
      return H.mkQ(2, 'Laquelle de ces fractions est comprise entre « ' + pack[0] + ' » et « ' + pack[1] + ' » ?',
        pack[2], [pack[3], pack[4], pack[5]],
        'En mettant les deux bornes au même dénominateur, on repère tout de suite la fraction du milieu : ' + pack[2] + '。',
        { mode: 'mc', trap: 'Trouver une fraction entre deux fractions en amplifiant' });
    },
    function () { // T16 [陷阱] 多個分數由大至小排列（含 1/2 基準比較，全對才給分）
      return H.mkQ(2, 'Range « 2/3, 5/8, 7/12 » dans l\'ordre [décroissant] (tout doit être juste) :',
        '2/3 ＞ 5/8 ＞ 7/12', ['5/8 ＞ 2/3 ＞ 7/12', '7/12 ＞ 5/8 ＞ 2/3', '2/3 ＞ 7/12 ＞ 5/8'],
        'Mettre au dénominateur 24 : 2/3 = 16/24, 5/8 = 15/24, 7/12 = 14/24, donc 2/3 > 5/8 > 7/12.',
        { mode: 'mc', trap: 'Ranger trois fractions de dénominateurs différents (dénominateur commun)' });
    },
    function () { // T17 [陷阱] 沒塗色部分（反向問法！）附 SVG
      var pack = H.pick([[8, 2, '3/4', '1/4'], [10, 4, '3/5', '2/5'], [12, 3, '3/4', '1/4'], [12, 8, '1/3', '2/3']]);
      return H.mkQ(2, 'Observe la figure : quelle fraction représente la partie [blanche (non coloriée)] ? (Fraction irréductible ; attention, on demande la partie non coloriée !)',
        pack[2], [pack[3], (pack[0] - pack[1]) + '/' + pack[0], '1/2'],
        'Il y a ' + (pack[0] - pack[1]) + ' parts non coloriées, soit ' + (pack[0] - pack[1]) + '/' + pack[0] + ' = ' + pack[2] + ' de la figure (ne pas confondre avec la partie coloriée ' + pack[3] + '!)。',
        { mode: 'fill', svg: H.SVG4.fracBar(pack[0], pack[1]), trap: 'Question inversée sur la partie non coloriée' });
    },
    function () { // T18 [陷阱] 假分數約分後再化帶分數
      var base = H.pick([[5, 3, '1 et 2/3'], [7, 4, '1 et 3/4'], [9, 4, '2 et 1/4'], [11, 5, '2 et 1/5']]);
      var k = H.ri(3, 6);
      return H.mkQ(2, 'Convertis la fraction impropre « ' + (base[0] * k) + '/' + (base[1] * k) + ' » en fraction irréductible, puis sous forme de nombre mixte :',
        base[2], [base[0] + '/' + base[1], '1 et 1/' + base[1], '3 et 1/' + base[1]],
        'Diviser d\'abord les deux par ' + k + ' pour obtenir ' + base[0] + '/' + base[1] + ', puis convertir en nombre mixte pour obtenir ' + base[2] + '。',
        { mode: 'fill', trap: 'Oubli de convertir une fraction impropre en nombre mixte ou de simplifier' });
    },
    function () { // T19 [高階] 已知最簡分數及分子分母之和反推原分數
      var base = H.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      var k = H.ri(3, 6), n = base[0] * k, d = base[1] * k, sum = n + d;
      return H.mkQ(3, '(Défi) Après simplification maximale, une fraction vaut « ' + base[0] + '/' + base[1] + ' », et la somme de son numérateur et de son dénominateur d\'origine était ' + sum + '. Quelle était la fraction d\'origine ?',
        n + '/' + d, [base[0] + '/' + base[1], (n + 2) + '/' + (d - 2), d + '/' + n],
        'La somme du numérateur et du dénominateur simplifiés est ' + (base[0] + base[1]) + '; facteur d\'amplification = ' + sum + ' ÷ ' + (base[0] + base[1]) + ' = ' + k + '; fraction d\'origine = (' + base[0] + '×' + k + ')/(' + base[1] + '×' + k + ') = ' + n + '/' + d + '。',
        { mode: 'word', trap: 'Retrouver la fraction d\'origine à l\'aide de la somme et du facteur' });
    },
    function () { // T20 [高階] 兩桶水取用後比較誰吃得多（不同分數等值比較應用題）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(3, '(Problème) Chacun a une pizza de même taille : ' + p[0] + ' en a mangé 3/4, ' + p[1] + ' en a mangé 9/12, et Lucas en a mangé 5/6. Qui en a mangé le plus ? Lesquels deux en ont mangé la même quantité ?',
        'Lucas le plus ; ' + p[0] + ' et ' + p[1] + ' ont mangé la même quantité',
        [p[1] + ' le plus ; ' + p[0] + ' et Lucas ont mangé la même quantité', p[0] + ' le plus ; tous les trois ont mangé des quantités différentes', 'Tous les trois en ont mangé la même quantité'],
        'Dénominateur commun 12 : 3/4 = 9/12 (donc ' + p[0] + ' et ' + p[1] + ' ont mangé la même quantité), et 5/6 = 10/12 est le plus grand, donc Lucas en a mangé le plus !',
        { mode: 'mc', trap: 'Reconnaître des fractions équivalentes et comparer trois quantités' });
    }
  ];

  // =========================================================================
  // 08. MATH-P4-08-FRACMIX：同分母分數加減混合（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-08-FRACMIX'] = [
    function () { // T01 同分母真分數加法（結果約至最簡）
      var pack = H.pick([[8, 1, 5, '3/4'], [10, 3, 5, '4/5'], [12, 1, 7, '2/3'], [9, 2, 4, '2/3'], [12, 5, 5, '5/6']]);
      return H.mkQ(1, 'Calcule : ' + pack[1] + '/' + pack[0] + ' + ' + pack[2] + '/' + pack[0] + ' = (simplifier au maximum)',
        pack[3], [(pack[1] + pack[2]) + '/' + (pack[0] * 2), (pack[1] + pack[2]) + '/' + pack[0], H.frac(Math.abs(pack[2] - pack[1]), pack[0])],
        'Addition de fractions de même dénominateur (on garde le dénominateur et on additionne les numérateurs) : (' + pack[1] + '+' + pack[2] + ')/' + pack[0] + ' = ' + (pack[1] + pack[2]) + '/' + pack[0] + ' = ' + pack[3] + '。', { mode: 'fill' });
    },
    function () { // T02 同分母減法（約至最簡）
      var pack = H.pick([[8, 7, 3, '1/2'], [10, 9, 3, '3/5'], [12, 11, 5, '1/2'], [12, 11, 3, '2/3'], [9, 8, 2, '2/3']]);
      return H.mkQ(1, 'Calcule : ' + pack[1] + '/' + pack[0] + ' − ' + pack[2] + '/' + pack[0] + ' = (simplifier au maximum)',
        pack[3], [(pack[1] - pack[2]) + '/' + pack[0], (pack[1] - pack[2]) + '/0', H.frac(pack[1] - pack[2] + 1, pack[0])],
        '(' + pack[1] + ' − ' + pack[2] + ')/' + pack[0] + ' = ' + (pack[1] - pack[2]) + '/' + pack[0] + ' = ' + pack[3] + '。', { mode: 'fill' });
    },
    function () { // T03 1 減去真分數
      var d = H.ri(5, 11), n = H.ri(2, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var ans = H.frac(d - n, d);
      return H.mkQ(1, 'Calcule : 1 - ' + n + '/' + d + ' =',
        ans, [n + '/' + d, '1 et ' + n + '/' + d, H.frac(d - n + 1, d)],
        'On écrit 1 sous la forme ' + d + '/' + d + '：' + d + '/' + d + ' − ' + n + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 同分母真分數相加進位成帶分數
      var d = H.pick([5, 7, 8, 9]), a = H.ri(Math.ceil(d / 2), d - 1), b = H.ri(Math.ceil(d / 2), d - 1);
      var ans = H.mixedFrac(a + b, d);
      return H.mkQ(1, 'Calcule : ' + a + '/' + d + ' + ' + b + '/' + d + ' = (répondre par un nombre mixte irréductible)',
        ans, [(a + b) + '/' + (2 * d), H.mixedFrac(a + b + 1, d), H.frac(Math.abs(a - b) || 1, d)],
        'La somme des numérateurs donne ' + (a + b) + '/' + d + ', ce qui donne en nombre mixte irréductible ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數加帶分數（不進位）
      var d = H.pick([5, 7, 9]), w1 = H.ri(1, 3), w2 = H.ri(1, 3), a = 1, b = H.ri(2, d - 2);
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'Calcule : ' + w1 + ' et ' + a + '/' + d + ' + ' + w2 + ' et ' + b + '/' + d + ' = (simplifier au maximum)',
        ans, [(w1 + w2) + ' et ' + (a + b) + '/' + (2 * d), H.mixedFrac((w1 + w2 + 1) * d + a + b, d), H.mixedFrac((w1 + w2) * d + b, d)],
        'On additionne les entiers entre eux et les fractions entre elles : (' + w1 + '+' + w2 + ') + (' + a + '+' + b + ')/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 帶分數加帶分數（分子滿 1 進位）
      var d = H.pick([5, 6, 7, 8]), w1 = H.ri(1, 3), w2 = H.ri(1, 3);
      var a = d - 1, b = H.ri(2, d - 1);
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'Calcule : ' + w1 + ' et ' + a + '/' + d + ' + ' + w2 + ' et ' + b + '/' + d + ' = (répondre par un nombre mixte irréductible)',
        ans, [(w1 + w2) + ' et ' + (a + b) + '/' + d, (w1 + w2) + ' et ' + (a + b - d) + '/' + d, H.mixedFrac((w1 + w2) * d + a + b - 1, d)],
        'Les entiers donnent ' + (w1 + w2) + ', les fractions donnent ' + (a + b) + '/' + d + ' (si >= 1, faire une retenue !), on réorganise et simplifie pour obtenir ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 帶分數減帶分數（不退位）
      var d = H.pick([5, 7, 8, 9]), w1 = H.ri(4, 7), w2 = H.ri(1, 3), b = H.ri(1, 2), a = H.ri(b + 2, d - 1);
      var ans = H.mixedFrac((w1 - w2) * d + (a - b), d);
      return H.mkQ(1, 'Calcule : ' + w1 + ' et ' + a + '/' + d + ' − ' + w2 + ' et ' + b + '/' + d + ' = (simplifier au maximum)',
        ans, [H.mixedFrac((w1 - w2) * d + (a + b), d), H.mixedFrac((w1 - w2 - 1) * d + (a - b), d), H.mixedFrac((w1 + w2) * d + (a - b), d)],
        'La soustraction des entiers donne ' + (w1 - w2) + ', la soustraction des numérateurs donne ' + (a - b) + '/' + d + ', après simplification on obtient ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 整數減帶分數（拆 1 退位！）
      var w1 = H.ri(5, 9), w2 = H.ri(1, 3), d = H.pick([5, 7, 8, 9]), r = H.ri(1, d - 1);
      while (H.gcd(r, d) !== 1) r = 1;
      var ans = (w1 - w2 - 1) + ' et ' + (d - r) + '/' + d;
      return H.mkQ(1, 'Calcule : ' + w1 + ' − ' + w2 + ' et ' + r + '/' + d + ' =',
        ans, [(w1 - w2) + ' et ' + r + '/' + d, (w1 - w2) + ' et ' + (d - r) + '/' + d, (w1 - w2 - 1) + ' et ' + r + '/' + d],
        'Décompose ' + w1 + ' se décompose en ' + (w1 - 1) + ' et ' + d + '/' + d + ', puis soustrais ' + w2 + ' et ' + r + '/' + d + ' = ' + ans + ' (ne pas oublier l\'emprunt de 1 !).', { mode: 'fill' });
    },
    function () { // T09 同分母三個真分數連加
      var d = H.pick([7, 9, 10]), a = 2, b = 3, c = 4;
      var ans = H.mixedFrac(a + b + c, d);
      return H.mkQ(1, 'Calcule : ' + a + '/' + d + ' + ' + b + '/' + d + ' + ' + c + '/' + d + ' = (répondre par un nombre mixte irréductible)',
        ans, [(a + b + c) + '/' + (3 * d), H.mixedFrac(a + b + c + 1, d), H.mixedFrac(a + b + c - 1, d)],
        '(' + a + ' + ' + b + ' + ' + c + ')/' + d + ' = ' + (a + b + c) + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 同分母加減混合（無括號）
      var d = H.pick([7, 8, 9]), a = H.ri(4, d - 1), b = H.ri(1, 3), c = H.ri(2, d - 1);
      var totN = a - b + c;
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(1, 'Calcule : ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' = (simplifier au maximum)',
        ans, [H.mixedFrac(a + b + c, d), H.mixedFrac(Math.max(1, Math.abs(a - b - c)), d), H.mixedFrac(totN + 1, d)],
        'Calculer de gauche à droite : (' + a + ' − ' + b + ' + ' + c + ')/' + d + ' = ' + totN + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 繩長接駁生活題
      var d = 8, w1 = H.ri(1, 3), a = 3, w2 = H.ri(1, 2), b = 3;
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'La corde rouge mesure ' + w1 + ' et ' + a + '/' + d + ' m, et la corde bleue mesure ' + w2 + ' et ' + b + '/' + d + ' m. Quelle est la longueur totale des deux cordes en mètres ? (Simplifier au maximum)',
        ans + ' m', [(w1 + w2) + ' et 6/8 m', H.mixedFrac((w1 + w2) * d + a + b + 1, d) + ' m', (w1 + w2 + 1) + ' m'],
        '(' + w1 + '+' + w2 + ') + (3+3)/8 = ' + (w1 + w2) + ' et 6/8 = ' + ans + ' m.', { mode: 'fill' });
    },
    function () { // T12 果汁飲用剩餘量
      var d = 5, w = H.ri(2, 4), r = 4, drink = 2;
      return H.mkQ(1, 'Une bouteille contient ' + w + ' et ' + r + '/' + d + ' L de jus d\'orange. Après en avoir bu ' + drink + '/' + d + ' L, combien de litres de jus d\'orange reste-t-il ?',
        w + ' et ' + (r - drink) + '/' + d + ' L', [(w - 1) + ' et ' + (r - drink) + '/' + d + ' L', w + ' et ' + (r + drink) + '/' + d + ' L', (r - drink) + '/' + d + ' L'],
        w + ' et ' + r + '/' + d + ' − ' + drink + '/' + d + ' = ' + w + ' et ' + (r - drink) + '/' + d + ' L.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 帶分數拆餅退位減法（分子不夠減！）
      var d = H.pick([5, 7, 8, 9]), w1 = H.ri(4, 7), w2 = H.ri(1, 2);
      var a = H.ri(1, 2), b = H.ri(d - 2, d - 1);
      var tot = (w1 - w2) * d + (a - b);
      var ans = H.mixedFrac(tot, d);
      return H.mkQ(2, 'Calcule : ' + w1 + ' et ' + a + '/' + d + ' − ' + w2 + ' et ' + b + '/' + d + ' = (attention : si le numérateur est trop petit, il faut emprunter 1 entier !)',
        ans, [(w1 - w2) + ' et ' + (b - a) + '/' + d, H.mixedFrac(tot + d, d), H.mixedFrac(tot + 1, d)],
        'Le numérateur ' + a + ' ＜ ' + b + ', il faut emprunter 1 entier : ' + w1 + ' et ' + a + '/' + d + ' = ' + (w1 - 1) + ' et ' + (a + d) + '/' + d + ', moins ' + w2 + ' et ' + b + '/' + d + ' pour obtenir ' + ans + ' (ne pas inverser en faisant ' + b + ' − ' + a + '!)。',
        { mode: 'fill', trap: 'Inversion des numérateurs lors d\'une soustraction avec emprunt de nombres mixtes' });
    },
    function () { // T14 [陷阱] 含括號的同分母加減混合（先算括號內！）
      var d = 7, w = 5, a = 1, b = 3, c = 2; // 5 - (1 3/7 + 2/7) = 5 - 1 5/7 = 3 2/7
      var wTot = H.ri(4, 7), wSub = H.ri(1, 2);
      var totN = wTot * d - (wSub * d + b + c);
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(2, 'Calcule : ' + wTot + ' − (' + wSub + ' et ' + b + '/' + d + ' + ' + c + '/' + d + ') =',
        ans, [H.mixedFrac(wTot * d - wSub * d - b + c, d), H.mixedFrac(totN + d, d), H.mixedFrac(totN - 1, d)],
        'Calculer d\'abord entre parenthèses = ' + wSub + ' et ' + (b + c) + '/' + d + ', puis on le soustrait de ' + wTot + ' avec emprunt pour obtenir ' + ans + '。',
        { mode: 'fill', trap: 'Oubli du changement de signe en supprimant les parenthèses précédées d\'un signe moins' });
    },
    function () { // T15 [陷阱] 加減先後次序陷阱（a － b ＋ c 不可先加 b＋c！）
      var d = 9, a = H.ri(7, 8), b = H.ri(4, 5), c = H.ri(2, 3);
      var ans = H.frac(a - b + c, d);
      var wrongN = Math.max(1, a - (b + c));
      return H.mkQ(2, 'Calcule : ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' = (attention, ne pas calculer d\'abord ' + b + '/' + d + ' + ' + c + '/' + d + '!)',
        ans, [H.frac(wrongN, d), H.frac(a + b + c, d), H.frac(a - b, d)],
        'L\'addition et la soustraction ont la même priorité, de gauche à droite : ' + a + '/' + d + ' − ' + b + '/' + d + ' = ' + (a - b) + '/' + d + ', puis en ajoutant ' + c + '/' + d + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Erreur de priorité : additionner à droite en premier dans une suite d\'additions et soustractions' });
    },
    function () { // T16 [陷阱] 逆向比較分數減法（「甲比乙重 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), d = 8;
      var w1 = H.ri(3, 5), a = 3, b = 5; // 退位減！
      var diffN = w1 * d + a - (1 * d + b);
      var ans = H.mixedFrac(diffN, d);
      return H.mkQ(2, p[0] + ': son cartable pèse ' + w1 + ' et ' + a + '/' + d + ' kg ; par rapport à ' + p[1] + ', son cartable est « plus lourd » de 1 et ' + b + '/' + d + ' kg. ' + p[1] + ': combien pèse son cartable ? (Simplifier au maximum)',
        ans + ' kg', [H.mixedFrac(w1 * d + a + d + b, d) + ' kg', H.mixedFrac(diffN + d, d) + ' kg', (w1 - 1) + ' et 1/4 kg'],
        p[0] + ' a le cartable le plus lourd, donc ' + p[1] + ' a le plus léger ; on soustrait : ' + w1 + ' et ' + a + '/' + d + ' - 1 et ' + b + '/' + d + ' = ' + ans + ' kg (ne pas additionner en voyant « plus lourd » !).',
        { mode: 'fill', trap: 'Comparaison inversée (« plus lourd » -> soustraire) avec emprunt' });
    },
    function () { // T17 [陷阱] 減去兩次後餘下（帶分數連減退位）
      var d = 6, orig = H.ri(4, 6), u1 = 5, u2 = 5; // orig - 5/6 - 5/6 = orig - 10/6 = orig - 1 2/3
      var remN = orig * d - u1 - u2;
      var ans = H.mixedFrac(remN, d);
      return H.mkQ(2, 'Une ficelle de ' + orig + ' m de ruban : on coupe d\'abord ' + u1 + '/' + d + ' m, puis encore ' + u2 + '/' + d + ' m. Combien de mètres reste-t-il ? (Simplifier au maximum)',
        ans + ' m', [H.mixedFrac(orig * d - u1, d) + ' m', H.mixedFrac(remN + d, d) + ' m', (orig - 1) + ' et 2/3 m'],
        'Total coupé : 10/6 = 1 et 2/3 m ; il reste ' + orig + ' - 1 et 2/3 = ' + ans + ' m.',
        { mode: 'fill', trap: 'Soustractions successives de deux fractions avec emprunt et simplification' });
    },
    function () { // T18 [陷阱] 帶分數巧算交換位置（先加湊整再減）
      var d = 7, w1 = H.ri(2, 4), w2 = H.ri(1, 2), w3 = H.ri(1, 3);
      var a = 2, b = 4, c = 5; // a+c = 7 = 1整！
      var totN = (w1 - w2 + w3) * d + (a - b + c);
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(2, 'Calcul astucieux : ' + w1 + ' et ' + a + '/' + d + ' − ' + w2 + ' et ' + b + '/' + d + ' + ' + w3 + ' et ' + c + '/' + d + ' =',
        ans, [H.mixedFrac(totN + d, d), H.mixedFrac(Math.max(1, totN - d), d), H.mixedFrac(totN + 1, d)],
        'Regrouper avec les signes pour former un entier : (' + w1 + ' et 2/7 + ' + w3 + ' et 5/7) - ' + w2 + ' et 4/7 = ' + (w1 + w3 + 1) + ' − ' + w2 + ' et 4/7 = ' + ans + '。',
        { mode: 'fill', trap: 'Commuter avec les signes pour former un entier puis soustraire avec emprunt' });
    },
    function () { // T19 [高階] 兩桶水倒入大缸，問離滿缸還差多少（列式應用題）
      var cap = H.ri(6, 9), d = 10, w1 = 2, a = 7, w2 = 1, b = 9; // sum = 4 6/10 = 4 3/5
      var remN = cap * d - (w1 * d + a + w2 * d + b);
      var ans = H.mixedFrac(remN, d);
      return H.mkQ(3, '(Problème) La contenance d\'un seau vide est de ' + cap + ' L. Maman y verse d\'abord ' + w1 + ' et ' + a + '/' + d + ' L d\'eau, puis encore ' + w2 + ' et ' + b + '/' + d + ' L d\'eau. Combien de litres d\'eau faut-il encore verser pour remplir le seau à ras bord ? (Écrire l\'expression avec des parenthèses et simplifier au maximum)',
        ans + ' L', [H.mixedFrac(w1 * d + a + w2 * d + b, d) + ' L', H.mixedFrac(remN + d, d) + ' L', H.mixedFrac(remN + 2, d) + ' L'],
        'Calcul en ligne : ' + cap + ' − (' + w1 + ' et ' + a + '/' + d + ' + ' + w2 + ' et ' + b + '/' + d + ') = ' + cap + ' - 4 et 3/5 = ' + ans + ' L.',
        { mode: 'word', trap: 'Addition entre parenthèses, soustraction avec emprunt et simplification' });
    },
    function () { // T20 [高階] 繩子打結重疊求總長（扣減打結消耗）
      var d = 8, w1 = 2, a = 5, w2 = 1, b = 7, knot = 3; // 2 5/8 + 1 7/8 - 3/8 = 4 1/8
      var totN = (w1 + w2) * d + a + b - knot;
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(3, '(Problème) On attache ensemble une corde de ' + w1 + ' et ' + a + '/' + d + ' m et une autre de ' + w2 + ' et ' + b + '/' + d + ' m. Le nœud utilise ' + knot + '/' + d + ' m. Quelle est la longueur totale de la corde une fois attachée ? (Simplifier au maximum)',
        ans + ' m', [H.mixedFrac((w1 + w2) * d + a + b, d) + ' m', H.mixedFrac(totN - knot, d) + ' m', H.mixedFrac(totN + d, d) + ' m'],
        'Calcul en ligne : ' + w1 + ' et ' + a + '/' + d + ' + ' + w2 + ' et ' + b + '/' + d + ' − ' + knot + '/' + d + ' = ' + ans + ' m (attention à ne pas oublier de soustraire la longueur utilisée pour le nœud !).',
        { mode: 'word', trap: 'Raccordement avec nœud : soustraire la longueur utilisée' });
    }
  ];

  // =========================================================================
  // 09. MATH-P4-09-DEC1：小數（一）：十分位、百分位位值與末尾零（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-09-DEC1'] = [
    function () { // T01 小數讀法（小數部分逐個數字讀！）
      var w = H.ri(3, 15), d1 = H.ri(1, 9), d2 = H.ri(1, 9);
      var ch = ['zéro', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'sept', '八', 'neuf'];
      var wRead = w >= 10 ? ('Dizaines ' + (w % 10 ? ch[w % 10] : '')) : ch[w];
      var ans = wRead + ' virgule ' + ch[d1] + ch[d2];
      var bad1 = wRead + ' virgule ' + ch[d1] + ' Dizaines ' + ch[d2];
      return H.mkQ(1, 'Le nombre décimal « ' + w + '.' + d1 + d2 + ' » ?',
        ans, [bad1, wRead + ' virgule zéro ' + ch[d1] + ch[d2], ch[d1] + ch[d2] + ' virgule ' + wRead],
        'Les chiffres après la virgule doivent être lus un par un (et non comme un nombre entier) : on lit « ' + ans + '"。', { mode: 'mc' });
    },
    function () { // T02 指出十分位數字
      var a = H.ri(1, 9), b = H.ri(1, 9), c = H.ri(1, 9);
      while (b === a || b === c) b = (b % 9) + 1;
      return H.mkQ(1, 'Dans le nombre décimal « ' + a + '.' + b + c + ' », quel chiffre est au rang des « dixièmes » ?',
        String(b), [String(c), String(a), '0'],
        'Le 1er chiffre après la virgule est celui des dixièmes, c\'est donc le chiffre ' + b + '。', { mode: 'fill' });
    },
    function () { // T03 指出百分位數字的數值
      var a = H.ri(2, 8), b = H.ri(1, 9), c = H.ri(1, 9);
      while (c === a || c === b) c = (c % 9) + 1;
      return H.mkQ(1, 'Dans le nombre décimal « ' + a + '.' + b + c + ' », quelle est la valeur représentée par le chiffre « ' + c + ' » représente quelle valeur ?',
        '0.0' + c, ['0.' + c, String(c), String(c * 100)],
        c + ' est au rang des centièmes (2e chiffre après la virgule), ce qui représente ' + c + ' × 0.01, soit 0.0 ' + c + '。', { mode: 'fill' });
    },
    function () { // T04 展開式合成小數
      var t = H.ri(2, 7), u = H.ri(1, 9), d1 = H.ri(1, 8), d2 = H.ri(1, 9);
      var ans = t + '' + u + '.' + d1 + d2;
      return H.mkQ(1, 'est formé de ' + t + ' dizaines, ' + u + ' unités, ' + d1 + ' × 0.1 et ' + d2 + ' × 0.01 : quel nombre obtient-on ?',
        ans, [t + '' + u + '.' + d2 + d1, t + '.' + u + d1 + d2, u + '' + t + '.' + d1 + d2],
        'En alignant selon la valeur de position : ' + (t * 10) + ' + ' + u + ' + 0.' + d1 + ' + 0.0' + d2 + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 末尾補零與刪零性質（3.5 ＝ 3.50）
      var w = H.ri(2, 9), d1 = H.ri(1, 9);
      return H.mkQ(1, 'Parmi les nombres décimaux suivants, lequel est égal à « ' + w + '.' + d1 + ' » ?',
        w + '.' + d1 + '0', [w + '.0' + d1, w + '0.' + d1, '0.' + w + d1],
        'Ajouter ou supprimer des « 0 » à la fin d\'un nombre décimal ne change pas sa valeur (' + w + '.' + d1 + ' = ' + w + '.' + d1 + ' 0) ; mais insérer un 0 au milieu change sa valeur !', { mode: 'mc' });
    },
    function () { // T06 化簡小數（刪去多餘尾零）
      var w = H.ri(4, 19), d1 = H.ri(1, 9);
      return H.mkQ(1, 'Écris le nombre décimal « ' + w + '.' + d1 + ' 00 » sous sa forme décimale la plus simple :',
        w + '.' + d1, [w + '.' + d1 + '0', String(w) + String(d1), w + '.0' + d1],
        'En supprimant les zéros inutiles à la fin, on obtient ' + w + '.' + d1 + '。', { mode: 'fill' });
    },
    function () { // T07 兩位小數化為分母 100 的分數（並約簡）
      var pack = H.pick([['0.25', '1/4'], ['0.75', '3/4'], ['0.2', '1/5'], ['0.4', '2/5'], ['0.6', '3/5'], ['0.8', '4/5'], ['0.5', '1/2']]);
      return H.mkQ(1, 'Écris le nombre décimal « ' + pack[0] + ' » sous forme de fraction irréductible :',
        pack[1], ['1/3', '2/3', '1/8'],
        pack[0] + ' s\'écrit en fraction puis se simplifie en ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T08 港幣角／元轉寫兩位小數
      var dollars = H.ri(5, 38), cents = H.pick([5, 10, 20, 50, 80]);
      var ans = dollars + '.' + (cents < 10 ? '0' + cents : String(cents));
      return H.mkQ(1, 'Écris « ' + dollars + ' $ ' + cents + ' centimes » exprimé en nombre décimal en euros (à deux décimales) :',
        ans + ' €', [dollars + '.' + cents + ' €', (dollars + cents / 10).toFixed(2) + ' €', (dollars * 10 + cents / 10).toFixed(2) + ' €'],
        '1 euro = 100 centimes, ' + cents + ' centimes = ' + (cents / 100).toFixed(2) + ' euros, donc au total ' + ans + ' €.', { mode: 'mc' });
    },
    function () { // T09 厘米化米（兩位小數）
      var m = H.ri(1, 5), cm = H.pick([8, 15, 25, 40, 75]);
      var ans = H.fmt(m + cm / 100, 2);
      return H.mkQ(1, 'Écris « ' + m + ' m ' + cm + ' cm » exprimé en nombre décimal en m :',
        ans + ' m', [H.fmt(m + cm / 10, 2) + ' m', (m * 100 + cm) + ' m', H.fmt(m + cm / 1000, 3) + ' m'],
        '1 m = 100 cm, ' + cm + ' cm = ' + (cm / 100) + ' m, au total ' + ans + ' m.', { mode: 'fill' });
    },
    function () { // T10 比較一位小數與兩位小數大小
      var w = H.ri(3, 8), a = H.ri(4, 8), b = a - 1;
      var x = w + '.' + a, y = w + '.' + b + '9';
      return H.mkQ(1, 'Compare « ' + x + ' » et « ' + y + ' », lequel des deux nombres décimaux est le plus grand ?',
        x + ' est plus grand', [y + ' est plus grand', 'Les deux sont égaux', 'Impossible de comparer'],
        'Comparons d\'abord les dixièmes : ' + x + ' = ' + x + ' 0, le chiffre des dixièmes ' + a + ' ＞ ' + b + ', donc ' + x + ' est plus grand (ne crois pas qu\'avoir plus de chiffres signifie être plus grand !).', { mode: 'mc' });
    },
    function () { // T11 0.01 的個數
      var w = H.ri(1, 4), d1 = H.ri(2, 8), d2 = H.ri(1, 9);
      var cnt = w * 100 + d1 * 10 + d2;
      return H.mkQ(1, 'Le nombre décimal « ' + w + '.' + d1 + d2 + ' » contient combien de centièmes (0.01) au total ?',
        cnt + ' pommes', [d2 + ' pommes', (d1 * 10 + d2) + ' pommes', (cnt * 10) + ' pommes'],
        '1 = 100 × 0.01, 0.1 = 10 × 0.01, donc il y a au total ' + cnt + ' × 0.01.', { mode: 'fill' });
    },
    function () { // T12 十分位為 0 的寫法（如 5 個一與 7 個百分之一）
      var w = H.ri(3, 9), c = H.ri(2, 9);
      return H.mkQ(1, 'Un nombre est formé de ' + w + ' unités et ' + c + ' × 0.01 : comment s\'écrit ce nombre en écriture décimale ?',
        w + '.0' + c, [w + '.' + c, w + '.' + c + '0', '0.' + w + c],
        'S\'il n\'y a pas de chiffre aux dixièmes, il faut mettre un 0 : ' + w + '.0' + c + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 哪個「0」刪去後小數值會改變？
      var w = H.ri(2, 8), d = H.ri(3, 9);
      return H.mkQ(2, 'Pour lequel des nombres décimaux suivants la valeur « change-t-elle » si on supprime tous les « 0 » ?',
        w + '.0' + d, [w + '.' + d + '0', w + '.' + d + '00', (w + 1) + '.50'],
        w + '.0' + d + ' a un 0 aux dixièmes (au milieu) ; si on le supprime, il devient ' + w + '.' + d + ', sa valeur augmente ! Les 0 des trois autres choix sont à la fin.',
        { mode: 'mc', trap: 'On ne peut pas supprimer un 0 au milieu, seulement à la fin' });
    },
    function () { // T14 [陷阱] 小數排序（含整數、一位、兩位小數，全對才給分）
      var w = H.ri(4, 7);
      var a = w + '.09', b = w + '.19', c = w + '.2', d = w + '.25';
      return H.mkQ(2, 'Écris « ' + c + ', ' + a + ', ' + d + ', ' + b + ' » du plus petit au plus grand (tout doit être juste) :',
        a + ' ＜ ' + b + ' ＜ ' + c + ' ＜ ' + d,
        [c + ' ＜ ' + a + ' ＜ ' + b + ' ＜ ' + d, a + ' ＜ ' + c + ' ＜ ' + b + ' ＜ ' + d, d + ' ＜ ' + c + ' ＜ ' + b + ' ＜ ' + a],
        'Décompose ' + c + ' complété par un zéro s\'écrit ' + c + ' 0 ; en comparant chiffre par chiffre, on obtient ' + a + ' ＜ ' + b + ' ＜ ' + c + ' ＜ ' + d + '。',
        { mode: 'mc', trap: 'Croire qu\'un nombre à 1 décimale est inférieur à un nombre à 2 décimales' });
    },
    function () { // T15 [陷阱] 跑步計時比賽（時間越短越快＝冠軍！）
      var p = H.pickN(H.NAMES, 3);
      var t1 = '13.85', t2 = '13.9', t3 = '14.02';
      return H.mkQ(2, 'Lors de la finale du 100 m, ' + p[0] + ' a couru en ' + t2 + ' s, ' + p[1] + ' a couru en ' + t1 + ' s, ' + p[2] + ' a couru en ' + t3 + ' s. Qui est le champion ?',
        p[1], [p[0], p[2], p[0] + ' et ' + p[1] + ' Ex aequo'],
        'Plus le temps est court, plus on est rapide ! 13.85 < 13.90 < 14.02, donc ' + p[1] + ' est le champion (ne choisis pas le plus grand nombre !).',
        { mode: 'mc', trap: 'En course, un temps plus petit signifie plus rapide' });
    },
    function () { // T16 [陷阱] 兩位小數之間有多少個兩位小數 vs 無限多個小數
      return H.mkQ(2, 'Combien y a-t-il de nombres « à deux décimales » compris entre « 0.5 » et « 0.6 » (0.5 et 0.6 exclus) ?',
        '9 nombres', ['0', '10', 'Une infinité'],
        '0.51, 0.52, 0.53, 0.54, 0.55, 0.56, 0.57, 0.58, 0.59 : exactement 9 nombres à deux décimales (il y en aurait une infinité sans limite de décimales).',
        { mode: 'mc', trap: 'Nombre de décimaux à 2 décimales (9, ne pas répondre 0 ou 10)' });
    },
    function () { // T17 [陷阱] 1 米 5 厘米誤寫成 1.5 米陷阱
      var m = H.ri(2, 6), cm = H.ri(3, 9);
      return H.mkQ(2, 'Écris « ' + m + ' m ' + cm + ' cm » écrit en nombre décimal en « m », quelle est la bonne réponse ?',
        m + '.0' + cm + ' m', [m + '.' + cm + ' m', m + '.' + cm + ' 0 m', '0.' + m + cm + ' m'],
        cm + ' cm = ' + cm + '/100 m = 0.0 ' + cm + ' m ; il faut mettre un 0 aux dixièmes, on obtient ' + m + '.0' + cm + ' m (' + m + '.' + cm + ' m correspond à ' + m + ' m ' + (cm * 10) + ' cm !).',
        { mode: 'mc', trap: 'Oubli du 0 aux dixièmes en convertissant des cm (< 10) en m' });
    },
    function () { // T18 [陷阱] 同一數字在不同位值的倍數關係
      var d = H.ri(3, 8);
      return H.mkQ(2, 'Dans le nombre décimal « ' + d + '.0' + d + ' », le « ' + d + ' » des unités vaut combien de fois le « ' + d + ' » des centièmes ?',
        '100 fois', ['10 fois', '1000 fois', '1 fois'],
        'Les unités représentent ' + d + ', les centièmes représentent 0.0 ' + d + ', soit deux rangs d\'écart (10 × 10), donc c\'est 100 fois plus !',
        { mode: 'mc', trap: 'Un écart de 2 rangs vaut 100 fois et non 10 fois' });
    },
    function () { // T19 [高階] 用數字卡組大於某數的最小兩位小數（思考題）
      return H.mkQ(3, '(Défi) Avec les cartes chiffres « 0, 3, 5, 8 » et un point décimal une seule fois chacun, forme « le plus petit nombre à deux décimales supérieur à 3 ». Quel est ce nombre ?',
        '30.58', ['3.058', '35.08', '3.58'],
        'Il faut un « nombre à deux décimales » (exactement deux chiffres après le point) en utilisant les 4 cartes, donc la partie entière a deux chiffres ; pour être > 3 et le plus petit possible, on prend 30 pour la partie entière et 58 pour la partie décimale, soit 30.58 (3.058 a trois décimales, ce qui ne convient pas !).',
        { mode: 'mc', trap: 'Contrainte : 2 décimales et utiliser les 4 cartes' });
    },
    function () { // T20 [高階] 跳遠與跑步雙向比較應用題
      var p = H.pickN(H.NAMES, 3);
      return H.mkQ(3, '(Problème) Lors d\'un concours de saut en longueur sans élan, ' + p[0] + ' a sauté 1.65 m, ' + p[1] + ' a sauté 1.7 m, ' + p[2] + ' a sauté 1 m 68 cm. Classe-les du 1er au 3e (tout doit être juste pour avoir les points) :',
        p[1] + ' (1er), ' + p[2] + ' (2e), ' + p[0] + ' (3e)',
        [p[2] + ' (1er), ' + p[0] + ' (2e), ' + p[1] + ' (3e)', p[0] + ' (1er), ' + p[2] + ' (2e), ' + p[1] + ' (3e)', p[1] + ' (1er), ' + p[0] + ' (2e), ' + p[2] + ' (3e)'],
        'Tout convertir en m : ' + p[1] + ' 1.70 m > ' + p[2] + ' 1.68 m > ' + p[0] + ' 1.65 m (plus le saut est long, meilleur est le classement !).',
        { mode: 'mc', trap: 'Conversion d\'unités et comparaison en ajoutant un 0 aux dixièmes' });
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
      return H.mkQ(1, 'Calcule : ' + a.toFixed(1) + ' + ' + b.toFixed(1) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(ans - 1, 1), 1), H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(ans + 0.1, 1), 1)],
        'Additionner en alignant les points décimaux : ' + a.toFixed(1) + ' + ' + b.toFixed(1) + ' = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數加法
      var a = H.ri(125, 485) / 100, b = H.ri(135, 395) / 100;
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Calcule : ' + a.toFixed(2) + ' + ' + b.toFixed(2) + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 0.1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'Aligner les points décimaux et additionner chiffre par chiffre ; simplifier les 0 finaux s\'il y en a, on obtient ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T03 一位小數減法（退位）
      var b = H.ri(16, 48) / 10, a = H.rd(b + H.ri(14, 39) / 10, 1);
      if (Math.round(a * 10) % 10 >= Math.round(b * 10) % 10) { a = H.rd(Math.floor(a) + 0.2, 1); b = H.rd(Math.floor(b) + 0.7, 1); if (a <= b) a = H.rd(b + 2.5, 1); }
      var ans = H.rd(a - b, 1);
      return H.mkQ(1, 'Calcule : ' + a.toFixed(1) + ' − ' + b.toFixed(1) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(Math.abs(ans - 0.5), 1), 1), H.fmt(H.rd(a + b, 1), 1)],
        'Aligner les points décimaux ; si les dixièmes ne suffisent pas, emprunter 1 aux unités : ' + a.toFixed(1) + ' − ' + b.toFixed(1) + ' = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T04 兩位小數減法
      var a = H.pick([8.42, 9.35, 7.24, 6.53]), b = H.pick([2.68, 3.79, 4.86]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(1, 'Calcule : ' + a.toFixed(2) + ' − ' + b.toFixed(2) + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 0.1, 2), 2), H.fmt(H.rd(ans + 0.2, 2), 2)],
        'Aligner les points décimaux et soustraire avec retenue, on obtient ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T05 異位小數加法（一位加兩位，小數點對齊！）
      var a = H.pick([4.6, 5.8, 7.4, 8.9]), b = H.pick([2.35, 3.47, 1.86]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Calcule : ' + a + ' + ' + b + ' = (attention à aligner les points décimaux, pas la fin des nombres !)',
        H.fmt(ans, 2), [H.fmt(H.rd(a / 10 + b, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'Décompose ' + a + ' s\'écrit ' + a.toFixed(2) + ' en alignant les points décimaux : ' + a.toFixed(2) + ' + ' + b + ' = ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T06 整數加小數
      var a = H.ri(8, 25), b = H.pick([3.45, 4.78, 6.25, 2.85]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Calcule : ' + a + ' + ' + b + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(a / 100 + b, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'Pour un entier, le point décimal est à droite des unités (' + a + '.00) ; en alignant et en additionnant, on obtient ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T07 購物總價（兩件小數標價）
      var name = H.pick(H.NAMES), i1 = H.pick(H.ITEMS_STATIONERY), i2 = H.pick(H.ITEMS_SNACK);
      var p1 = H.pick([12.5, 16.8, 18.4]), p2 = H.pick([6.8, 9.5, 7.6]);
      var ans = H.rd(p1 + p2, 1);
      return H.mkQ(1, name + ' a acheté un article à ' + p1.toFixed(1) + ' € : ' + i1 + ' et un autre à ' + p2.toFixed(1) + ' € : ' + i2 + '. Combien doit-elle payer au total en dollars ?',
        H.money(ans), [H.money(H.rd(p1 - p2, 1)), H.money(H.rd(ans + 1, 1)), H.money(H.rd(ans - 1, 1))],
        p1.toFixed(1) + ' + ' + p2.toFixed(1) + ' = ' + H.fmt(ans, 1) + ' €.', { mode: 'fill' });
    },
    function () { // T08 身高差距
      var p = H.pickTwo(H.NAMES), h1 = H.pick([1.48, 1.52, 1.56]), h2 = H.pick([1.34, 1.39, 1.41]);
      var diff = H.rd(h1 - h2, 2);
      return H.mkQ(1, p[0] + ' Hauteur ' + h1.toFixed(2) + ' m, ' + p[1] + ' Hauteur ' + h2.toFixed(2) + ' m. ' + p[0] + ' est plus grand(e) que ' + p[1] + ' de combien de m ?',
        H.fmt(diff, 2) + ' m', [H.fmt(H.rd(h1 + h2, 2), 2) + ' m', H.fmt(H.rd(diff + 0.1, 2), 2) + ' m', H.fmt(H.rd(diff + 0.02, 2), 2) + ' m'],
        h1.toFixed(2) + ' − ' + h2.toFixed(2) + ' = ' + H.fmt(diff, 2) + ' m.', { mode: 'fill' });
    },
    function () { // T09 小數連加巧算（湊整法）
      var a = H.pick([3.4, 4.7, 5.6, 6.8]), c = H.rd(10 - a, 1), b = H.pick([2.85, 4.35, 3.75]);
      var ans = H.rd(10 + b, 2);
      return H.mkQ(1, 'Calcul astucieux : ' + a + ' + ' + b + ' + ' + c + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2)],
        'Compléter d\'abord ' + a + ' + ' + c + ' pour faire 10, puis ajouter ' + b + ' pour obtenir ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T10 兩位小數相加化簡去尾零
      var a = H.pick([2.35, 3.45, 4.65]), b = H.pick([1.65, 2.55, 3.35]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Calcule : ' + a.toFixed(2) + ' + ' + b.toFixed(2) + ' = (supprimer les 0 inutiles à la fin)',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        a.toFixed(2) + ' + ' + b.toFixed(2) + ' = ' + ans.toFixed(2) + ', après suppression du 0 final on obtient ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T11 兩位小數連減性質（a － b － c ＝ a － (b ＋ c)）
      var b = H.pick([1.35, 2.48, 3.64]), c = H.rd(5 - b, 2), a = H.pick([12.7, 15.8, 18.6]);
      var ans = H.rd(a - 5, 1);
      return H.mkQ(1, 'Calcul astucieux : ' + a + ' − ' + b.toFixed(2) + ' − ' + c.toFixed(2) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(a - b + c, 2), 2), H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(ans - 1, 1), 1)],
        'Soustraire deux nombres à la suite = soustraire leur somme : ' + a + ' − (' + b.toFixed(2) + ' + ' + c.toFixed(2) + ') = ' + a + ' − 5 = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T12 估算小數加減
      var a = H.pick([19.85, 29.92, 39.78]), b = H.pick([10.15, 20.08, 14.95]);
      var est = Math.round(a) + Math.round(b);
      return H.mkQ(1, 'Quel entier est le plus proche de « ' + a + ' + ' + b + ' » ?',
        String(est), [String(est - 10), String(est + 10), String(Math.round(a) - Math.round(b))],
        a + ' ≈ ' + Math.round(a) + '，' + b + ' ≈ ' + Math.round(b) + ', la somme est d\'environ ' + est + '。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 整數減兩位小數（補 .00 連續退位！）
      var a = H.pick([10, 20, 50]), b = H.pick([3.48, 6.75, 8.26, 4.59]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(2, 'Calcule : ' + a + ' − ' + b.toFixed(2) + ' = (attention à ajouter .00 et aux retenues successives !)',
        H.fmt(ans, 2), [H.fmt(H.rd(a - Math.floor(b) + (b % 1), 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2)],
        'Il faut écrire ' + a + ' sous la forme ' + a + '.00 avant de soustraire : ' + a + '.00 − ' + b.toFixed(2) + ' = ' + H.fmt(ans, 2) + ' (erreur fréquente : recopier la partie décimale sans faire de retenue !).',
        { mode: 'fill', trap: 'Oubli d\'ajouter .00 et de retenir (entier moins décimal)' });
    },
    function () { // T14 [陷阱] 一位小數減兩位小數（百分位須補 0 退位！）
      var a = H.pick([8.2, 9.4, 7.3, 6.5]), b = H.pick([2.68, 3.75, 4.86]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(2, 'Calcule : ' + a.toFixed(1) + ' − ' + b.toFixed(2) + ' = (pense d\'abord à ajouter un 0 aux centièmes du premier nombre !)',
        H.fmt(ans, 2), [H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans + 0.08, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        'Décompose ' + a.toFixed(1) + ' s\'écrit ' + a.toFixed(2) + ' avant de soustraire avec retenue : ' + a.toFixed(2) + ' − ' + b.toFixed(2) + ' = ' + H.fmt(ans, 2) + '。',
        { mode: 'fill', trap: 'Oubli du 0 aux centièmes (1 décimale moins 2 décimales)' });
    },
    function () { // T15 [陷阱] 逆向比較小數加減（「甲比乙少 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.pick([14.6, 18.5, 22.8]), diff = H.pick([3.75, 4.65, 5.45]);
      var b = H.rd(a + diff, 2);
      return H.mkQ(2, p[0] + ' Il y a ' + a.toFixed(1) + ' €. Par rapport à ' + p[1] + ', il y en a « moins » : ' + diff.toFixed(2) + ' €. ' + p[1] + ' a combien d\'euros ?',
        H.money(b), [H.money(H.rd(a - diff, 2)), H.money(H.rd(b - 1, 2)), H.money(H.rd(b + 1, 2))],
        p[0] + ' est plus grand(e) que ' + p[1] + ' de moins, soit ' + p[1] + ' en a plus, on utilise l\'addition : ' + a.toFixed(1) + ' + ' + diff.toFixed(2) + ' = ' + H.fmt(b, 2) + ' € (ne soustrais pas automatiquement en voyant « de moins » !).',
        { mode: 'fill', trap: 'Comparaison inversée : additionner face à « moins »' });
    },
    function () { // T16 [陷阱] 單位不統一（元與角／升與毫升／米與厘米）
      var L = H.pick([1.45, 2.35, 1.85]), ml = H.pick([650, 750, 850]);
      var ans = H.rd(L + ml / 1000, 2);
      return H.mkQ(2, 'Une bouteille de jus contenait ' + L + ' L ; maman y verse encore ' + ml + ' mL. Combien de « L » de jus y a-t-il maintenant dans la bouteille ?',
        H.fmt(ans, 2) + ' L', [H.fmt(H.rd(L + ml, 2), 2) + ' L', H.fmt(H.rd(L + ml / 100, 2), 2) + ' L', H.fmt(H.rd(L - ml / 1000, 2), 2) + ' L'],
        'Convertir d\'abord dans la même unité : ' + ml + ' mL = ' + (ml / 1000) + ' L ; au total ' + L + ' + ' + (ml / 1000) + ' = ' + H.fmt(ans, 2) + ' L.',
        { mode: 'fill', trap: 'Addition directe des L et mL sans conversion' });
    },
    function () { // T17 [陷阱] 含括號小數加減混合
      var a = 20, b = H.pick([6.45, 7.85, 8.35]), c = H.pick([4.6, 5.4, 3.8]);
      var ans = H.rd(a - (b + c), 2);
      return H.mkQ(2, 'Calcule : ' + a + ' − (' + b.toFixed(2) + ' + ' + c.toFixed(1) + ') =',
        H.fmt(ans, 2), [H.fmt(H.rd(a - b + c, 2), 2), H.fmt(H.rd(b + c, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        'Calculer d\'abord les parenthèses : ' + b.toFixed(2) + ' + ' + c.toFixed(2) + ' = ' + H.fmt(b + c, 2) + '; puis calculer ' + a + '.00 − ' + H.fmt(b + c, 2) + ' = ' + H.fmt(ans, 2) + '。',
        { mode: 'fill', trap: 'Oubli de changer le signe en enlevant les parenthèses et retenue sur l\'entier' });
    },
    function () { // T18 [陷阱] 看錯小數點／算錯一位反推正確答案
      var a = H.pick([4.5, 6.2, 7.8]), b = H.pick([2.35, 3.45]);
      var wrong = H.rd(a + b * 10, 1); // 把小數點看右移了一位
      var right = H.rd(a + b, 2);
      return H.mkQ(2, 'Chloé calcule « ' + a + ' + ' + b + ' », mais dans ' + b + ' , dont le point décimal a été décalé d\'un rang vers la droite, a été pris pour ' + (b * 10).toFixed(1) + ' dans l\'addition. De combien sa mauvaise réponse dépasse-t-elle la bonne réponse ?',
        H.fmt(H.rd(wrong - right, 2), 2), [H.fmt(right, 2), H.fmt(wrong, 2), H.fmt(H.rd(b * 10, 1), 1)],
        'Mauvaise réponse = ' + wrong + ', bonne réponse = ' + right + '; elle est plus grande de ' + wrong + ' − ' + right + ' = ' + H.fmt(H.rd(wrong - right, 2), 2) + '。',
        { mode: 'fill', trap: 'Erreur de position du point décimal et calcul de l\'écart' });
    },
    function () { // T19 [高階] 購物兩項並用優惠券減免，付 100 元找回（列式應用題）
      var name = H.pick(H.NAMES), p1 = H.pick([38.5, 42.8, 46.5]), p2 = H.pick([26.4, 29.6, 31.8]);
      var coupon = 10, paid = 100;
      var net = H.rd(p1 + p2 - coupon, 1), change = H.rd(paid - net, 1);
      return H.mkQ(3, '(Problème avec calcul) ' + name + ' a acheté à la librairie un livre d\'histoires à ' + p1.toFixed(1) + ' € et une trousse à ' + p2.toFixed(1) + ' €, en utilisant un bon de réduction de 10 € (10 € déduits du total). Elle paie avec un billet de 100 €. Combien d\'euros doit-on lui rendre ? (Écris une expression avec des parenthèses)',
        H.money(change), [H.money(net), H.money(H.rd(paid - p1 - p2, 1)), H.money(H.rd(change - coupon, 1))],
        'Expression : 100 - (' + p1.toFixed(1) + ' + ' + p2.toFixed(1) + ' − 10) = 100 − ' + H.fmt(net, 1) + ' = ' + H.fmt(change, 1) + ' €.',
        { mode: 'word', trap: 'Bon de réduction et calcul de la monnaie avec parenthèses' });
    },
    function () { // T20 [高階] 連油桶稱重求淨油重與空桶重（經典港式奧數/名校題）
      var oil = H.pick([4.6, 5.2, 6.4]), empty = H.pick([0.85, 0.95, 1.15]);
      var full = H.rd(oil + empty, 2), half = H.rd(oil / 2 + empty, 2);
      return H.mkQ(3, '(Problème avec expression) Un bidon d\'huile d\'arachide (avec le bidon) pèse ' + full.toFixed(2) + ' kg ; après avoir utilisé la « moitié » de l\'huile, l\'ensemble pèse ' + half.toFixed(2) + ' kg. Quelle masse d\'huile d\'arachide y avait-il au départ dans le bidon ? Combien pèse le bidon vide ?',
        'Huile d\'arachide : ' + H.fmt(oil, 1) + ' kg, bidon vide : ' + empty.toFixed(2) + ' kg',
        ['Huile d\'arachide : ' + H.fmt(oil / 2, 1) + ' kg, bidon vide : ' + empty.toFixed(2) + ' kg',
         'Huile d\'arachide : ' + H.fmt(oil, 1) + ' kg, bidon vide : ' + H.fmt(H.rd(full - oil / 2, 2), 2) + ' kg',
         'Huile d\'arachide : ' + H.fmt(H.rd(full - empty * 2, 2), 2) + ' kg, bidon vide : ' + empty.toFixed(2) + ' kg'],
        'Masse de la moitié de l\'huile = ' + full.toFixed(2) + ' − ' + half.toFixed(2) + ' = ' + H.fmt(oil / 2, 1) + ' kg ; masse totale de l\'huile = ' + H.fmt(oil / 2, 1) + ' + ' + H.fmt(oil / 2, 1) + ' = ' + H.fmt(oil, 1) + ' kg ; bidon vide = ' + full.toFixed(2) + ' − ' + H.fmt(oil, 1) + ' = ' + empty.toFixed(2) + ' kg.',
        { mode: 'word', trap: 'Soustraire la moitié de l\'huile sans retirer le poids du bidon' });
    }
  ];

  // =========================================================================
  // 11. MATH-P4-11-PERIM：周界（一）：長方形、正方形與凹角平移（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-11-PERIM'] = [
    function () { // T01 長方形周界基本計算（附 SVG）
      var L = H.ri(9, 18), W = H.ri(4, 8), p = 2 * (L + W);
      return H.mkQ(1, 'Observe la figure ci-contre et calcule le périmètre de ce rectangle :',
        p + ' cm', [(L + W) + ' cm', (L * W) + ' cm', (2 * L + W) + ' cm'],
        'Périmètre du rectangle = (longueur + largeur) × 2 = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.rect(L, W, 'cm') });
    },
    function () { // T02 正方形周界基本計算（附 SVG）
      var s = H.ri(6, 16), p = 4 * s;
      return H.mkQ(1, 'Observe la figure ci-contre et calcule le périmètre de ce carré :',
        p + ' cm', [(s * s) + ' cm', (s * 2) + ' cm', (s + 4) + ' cm'],
        'Périmètre du carré = côté × 4 = ' + s + ' × 4 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.rect(s, s, 'cm') });
    },
    function () { // T03 已知正方形周界反推邊長
      var s = H.ri(7, 19), p = 4 * s;
      return H.mkQ(1, 'Le périmètre d\'un mouchoir carré est de ' + p + ' centimètres. Quelle est la longueur de son côté en centimètres ?',
        s + ' centimètres', [(p / 2) + ' centimètres', (p - 4) + ' centimètres', (s * s) + ' centimètres'],
        'Côté du carré = périmètre ÷ 4 = ' + p + ' ÷ 4 = ' + s + ' centimètres.', { mode: 'fill' });
    },
    function () { // T04 已知長方形周界與長，反推闊（先除以 2！）
      var L = H.ri(11, 20), W = H.ri(5, 10), p = 2 * (L + W);
      return H.mkQ(1, 'Le périmètre d\'un cadre rectangulaire est de ' + p + ' cm et sa longueur est de ' + L + ' cm. Quelle est sa largeur en cm ?',
        W + ' cm', [(p - L) + ' cm', (p - 2 * L) + ' cm', (W * 2) + ' cm'],
        'Longueur + largeur = ' + p + ' ÷ 2 = ' + (L + W) + ' cm ; largeur = ' + (L + W) + ' − ' + L + ' = ' + W + ' cm (n\'oublie pas de diviser par 2 !).', { mode: 'fill' });
    },
    function () { // T05 L 形凹角平移求周界（附 SVG）
      var L = H.ri(12, 20), W = H.ri(8, 14), p = 2 * (L + W);
      return H.mkQ(1, 'Observe le polygone en forme de L ci-contre (tous les angles sont droits). Utilise la méthode de translation des côtés pour trouver son périmètre :',
        p + ' cm', [(L + W) + ' cm', (p + 8) + ' cm', (L * W) + ' cm'],
        'En déplaçant vers l\'extérieur les petits côtés horizontal et vertical du coin rentrant, on obtient un rectangle complet de longueur ' + L + ' cm de long et ' + W + ' cm ! Périmètre = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.lShape(L, W, null, null, 'cm') });
    },
    function () { // T06 操場跑多圈（周界 × 圈數）
      var L = H.pick([60, 80, 100]), W = H.pick([40, 50]), laps = H.ri(3, 5);
      var p = 2 * (L + W), tot = p * laps;
      return H.mkQ(1, 'Un terrain de basket rectangulaire mesure ' + L + ' m de long et ' + W + ' m de large. Lucas a fait ' + laps + ' tours autour du terrain. Quelle distance totale a-t-il parcourue en mètres ?',
        tot + ' m', [p + ' m', ((L + W) * laps) + ' m', (L * W * laps) + ' m'],
        'Périmètre d\'un tour = (' + L + ' + ' + W + ') × 2 = ' + p + ' m ; ' + laps + ' tours = ' + p + ' × ' + laps + ' = ' + tot + ' m.', { mode: 'fill' });
    },
    function () { // T07 兩倍關係長方形求周界
      var W = H.ri(5, 11), L = W * 2, p = 2 * (L + W);
      return H.mkQ(1, 'Un rectangle a une largeur de ' + W + ' centimètres et sa longueur est le double de sa largeur. Quel est son périmètre en centimètres ?',
        p + ' centimètres', [(L + W) + ' centimètres', (W * 4) + ' centimètres', (L * W) + ' centimètres'],
        'Longueur = ' + W + ' × 2 = ' + L + ' centimètres ; périmètre = (' + L + ' + ' + W + ') × 2 = ' + p + ' centimètres.', { mode: 'fill' });
    },
    function () { // T08 三角形／不規則多邊形周界（各邊相加）
      var a = H.ri(7, 13), b = H.ri(8, 14), c = H.ri(9, 15), d = H.ri(6, 12);
      var p = a + b + c + d;
      return H.mkQ(1, 'Les quatre côtés d\'un quadrilatère irrégulier mesurent respectivement ' + a + ' cm, ' + b + ' cm, ' + c + ' cm et ' + d + ' cm, quel est son périmètre en cm ?',
        p + ' cm', [(p * 2) + ' cm', (p - d) + ' cm', (a + b + c) + ' cm'],
        'Additionne les quatre côtés extérieurs : ' + a + ' + ' + b + ' + ' + c + ' + ' + d + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T09 等邊多邊形周界（正六邊形／正五邊形）
      var sides = H.pick([5, 6, 8]), len = H.ri(6, 14), p = sides * len;
      var sName = sides === 5 ? 'pentagone régulier' : (sides === 6 ? 'hexagone régulier' : 'octogone régulier');
      return H.mkQ(1, 'Combien de côtés droits possède un ' + sName + ' dont chaque côté mesure ' + len + ' cm, quel est son périmètre en cm ?',
        p + ' cm', [(len * 4) + ' cm', (p + len) + ' cm', (len + sides) + ' cm'],
        sName + ' Il y a ' + sides + ' côtés égaux, périmètre = ' + len + ' × ' + sides + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T10 周界概念（封閉圖形外圍總長度）
      return H.mkQ(1, 'Concernant la notion de « périmètre », laquelle des affirmations suivantes est « correcte » ?',
        'Le périmètre est la longueur totale du contour d\'une figure plane fermée, mesurée en unités de longueur (comme cm, m)',
        ['Le périmètre est la surface occupée à l\'intérieur d\'une figure, mesurée en cm²', 'Un rectangle ayant un plus grand périmètre a toujours une plus grande aire', 'Les lignes de séparation à l\'intérieur d\'une figure doivent aussi être comptées dans le périmètre'],
        'Le périmètre ne calcule que la longueur totale du « contour extérieur » de la figure, en cm ou m (pas en cm²), et n\'inclut jamais les lignes intérieures.', { mode: 'mc' });
    },
    function () { // T11 給定長比闊多 X 求周界
      var W = H.ri(6, 12), d = H.ri(4, 9), L = W + d, p = 2 * (L + W);
      return H.mkQ(1, 'Un bureau rectangulaire a une largeur de ' + W + ' cm et sa longueur dépasse sa largeur de ' + d + ' cm. Quel est le périmètre du plateau du bureau en cm ?',
        p + ' cm', [(2 * (W + d)) + ' cm', (L + W) + ' cm', (2 * (W + W - d)) + ' cm'],
        'Longueur = ' + W + ' + ' + d + ' = ' + L + ' cm ; périmètre = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T12 兩個正方形並排拼成長方形求周界（少掉 2 條內邊！）
      var s = H.ri(5, 11), p = 6 * s;
      return H.mkQ(1, 'On assemble côte à côte deux carrés de côté ' + s + ' cm pour former un grand rectangle. Quel est le périmètre de ce grand rectangle en cm ?',
        p + ' cm', [(8 * s) + ' cm', (4 * s) + ' cm', (7 * s) + ' cm'],
        'Le nouveau rectangle mesure ' + (2 * s) + ' cm de long et ' + s + ' cm de long, périmètre = (' + (2 * s) + ' + ' + s + ') × 2 = ' + p + ' cm (les 2 côtés collés à l\'intérieur ne comptent pas dans le périmètre !).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 凹字形周界（必加回兩條垂直凹入邊！附 SVG）
      var L = H.ri(14, 20), W = H.ri(10, 14), nw = H.ri(4, 6), nd = H.ri(3, 5);
      var p = 2 * (L + W) + 2 * nd;
      return H.mkQ(2, 'Observe le polygone en forme de « U » ci-contre (tous les angles sont droits) et trouve son périmètre : (attention aux deux côtés verticaux rentrants en haut !)',
        p + ' cm', [(2 * (L + W)) + ' cm', (2 * (L + W) + nd) + ' cm', (2 * (L + W) + 2 * nw) + ' cm'],
        'Périmètre du rectangle englobant = (' + L + ' + ' + W + ') × 2 = ' + (2 * (L + W)) + ' cm ; après avoir remonté le fond horizontal du haut, il reste 2 côtés verticaux rentrants de profondeur ' + nd + ' cm à gauche et à droite, donc le périmètre total = ' + (2 * (L + W)) + ' + 2 × ' + nd + ' = ' + p + ' cm!',
        { mode: 'fill', svg: H.SVG4.uShape(L, W, nw, nd, 'cm'), trap: 'Oubli d\'ajouter les deux côtés rentrants dans le périmètre d\'une figure en U' });
    },
    function () { // T14 [陷阱] 靠牆圍長方形花圃（只圍 3 邊，最短籬笆長邊靠牆！）
      var L = H.ri(12, 20), W = H.ri(6, 10);
      var minFence = L + 2 * W;
      return H.mkQ(2, 'Un fleuriste clôture contre un long mur un massif rectangulaire de longueur ' + L + ' m de long et ' + W + ' m (le côté contre le mur n\'a pas besoin de grillage). Quelle longueur minimale de grillage faut-il en mètres ?',
        minFence + ' m', [(2 * (L + W)) + ' m', (2 * L + W) + ' m', (L + W) + ' m'],
        'En plaçant le côté le plus long (' + L + ' m) contre le mur, on économise du grillage : il faut au minimum 1 longueur + 2 largeurs = ' + L + ' + ' + W + ' × 2 = ' + minFence + ' m !',
        { mode: 'fill', trap: 'Clôture contre un mur sur 3 côtés seulement (le côté long contre le mur est le plus économique)' });
    },
    function () { // T15 [陷阱] 鐵線由長方形改摺成正方形（周界守恆！）
      var L = H.ri(10, 16), W = L - H.pick([4, 6, 8]);
      var p = 2 * (L + W), s = p / 4;
      return H.mkQ(2, 'On déplie un fil de fer qui formait exactement un rectangle de longueur ' + L + ' cm de long et ' + W + ' cm pour former à nouveau un carré. Quelle est la longueur du côté de ce carré en cm ?',
        s + ' cm', [p + ' cm', (L + W) + ' cm', (s + 2) + ' cm'],
        'La longueur totale du fil (périmètre) reste inchangée = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm ; côté du carré = ' + p + ' ÷ 4 = ' + s + ' cm。',
        { mode: 'fill', trap: 'Le périmètre reste inchangé en reformant la figure' });
    },
    function () { // T16 [陷阱] 正方形角上剪去一個小正方形（周界不變！）
      var big = H.ri(12, 20), cut = H.ri(3, 5), p = 4 * big;
      return H.mkQ(2, 'Dans un coin d\'une feuille carrée de côté ' + big + ' cm, on découpe un petit carré de côté ' + cut + ' cm. Quel est le « périmètre » de la feuille restante en forme de L en cm ?',
        p + ' cm', [(p - 2 * cut) + ' cm', (p - 4 * cut) + ' cm', (p + 2 * cut) + ' cm'],
        'Après avoir découpé le petit carré dans le coin, les deux nouveaux côtés de l\'encoche égalent exactement les deux côtés extérieurs retirés ; par translation, le périmètre ne change pas et reste ' + big + ' × 4 = ' + p + ' cm!',
        { mode: 'fill', trap: 'Croire à tort que découper un coin diminue le périmètre' });
    },
    function () { // T17 [陷阱] 單位不統一求周界（米與厘米混用）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([60, 75, 80]);
      var L_cm = Math.round(L_m * 100), p = 2 * (L_cm + W_cm);
      return H.mkQ(2, 'Un panneau d\'affichage rectangulaire mesure ' + L_m + ' m de long et ' + W_cm + ' centimètres. On veut coller une bordure tout autour du cadre : quelle longueur de bordure faut-il en « centimètres » ?',
        p + ' centimètres', [Math.round(2 * (L_m + W_cm)) + ' centimètres', (L_cm + W_cm) + ' centimètres', (p / 100) + ' centimètres'],
        L_m + ' m = ' + L_cm + ' centimètres ; périmètre = (' + L_cm + ' + ' + W_cm + ') × 2 = ' + p + ' centimètres.',
        { mode: 'fill', trap: 'Périmètre calculé sans convertir les mètres et les centimètres' });
    },
    function () { // T18 [陷阱] 一張長方形對摺剪成兩個完全相同長方形，周界總和變化
      var L = H.ri(12, 20), W = H.ri(6, 10);
      return H.mkQ(2, 'On coupe en deux une feuille rectangulaire de longueur ' + L + ' cm de long et ' + W + ' cm le long de la ligne médiane parallèle à la « largeur », formant deux petits rectangles. De combien de cm la somme des périmètres des deux petits rectangles dépasse-t-elle l\'original ?',
        (2 * W) + ' cm', [W + ' cm', (2 * L) + ' cm', '0 cm'],
        'Une coupe ajoute 2 nouveaux bords de longueur ' + W + ' cm, donc le périmètre total augmente de ' + W + ' × 2 = ' + (2 * W) + ' cm!',
        { mode: 'fill', trap: 'La découpe ajoute la longueur des deux nouveaux bords coupés' });
    },
    function () { // T19 [高階] 長方形剪出最大正方形，求餘下長方形的周界（列式應用題）
      var L = H.ri(16, 24), W = H.ri(9, 13);
      var remL = W, remW = L - W;
      var remP = 2 * (remL + remW); // 奇妙規律：2*(W + L - W) = 2L！
      return H.mkQ(3, '(Problème avec calcul) Dans un carton rectangulaire de longueur ' + L + ' cm de long et ' + W + ' cm, on découpe le plus grand carré possible. Quel est le périmètre du petit rectangle restant en cm ?',
        remP + ' cm', [(4 * W) + ' cm', (2 * (L + W) - 4 * W) + ' cm', (remL + remW) + ' cm'],
        'Côté du plus grand carré = ' + W + ' cm ; les deux côtés du petit rectangle restant sont ' + W + ' cm et (' + L + ' − ' + W + ') = ' + remW + ' cm ; périmètre = (' + W + ' + ' + remW + ') × 2 = ' + remP + ' cm。',
        { mode: 'word', trap: 'Le périmètre du rectangle restant ne se calcule pas en soustrayant le petit périmètre du grand' });
    },
    function () { // T20 [高階] 3 個小長方形拼大正方形反推周界
      var w = H.ri(3, 6), L = w * 3, bigP = 4 * L, smallP = 2 * (L + w);
      return H.mkQ(3, '(Défi) On assemble côte à côte 3 petits rectangles identiques (longueur ' + L + ' cm de long et ' + w + ' cm) pour former un grand carré. Quelle est la différence en cm entre le périmètre de chaque petit rectangle et celui du grand carré ?',
        (bigP - smallP) + ' cm', [bigP + ' cm', smallP + ' cm', (3 * smallP - bigP) + ' cm'],
        'Côté du grand carré = ' + L + ' cm, périmètre = ' + L + ' × 4 = ' + bigP + ' cm ; périmètre d\'un petit rectangle = (' + L + ' + ' + w + ') × 2 = ' + smallP + ' cm ; différence = ' + bigP + ' − ' + smallP + ' = ' + (bigP - smallP) + ' cm。',
        { mode: 'word', trap: 'Relation longueur-largeur et comparaison des périmètres dans un assemblage' });
    }
  ];

  // =========================================================================
  // 12. MATH-P4-12-AREA1：面積（一）：cm²、m² 與長正方形面積逆算（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-12-AREA1'] = [
    function () { // T01 長方形面積基本計算（附 SVG）
      var L = H.ri(8, 17), W = H.ri(4, 9), area = L * W;
      return H.mkQ(1, 'Observe la figure ci-contre et calcule l\'aire de ce rectangle :',
        area + ' cm²', [(2 * (L + W)) + ' cm²', (L + W) + ' cm²', (area + L) + ' cm²'],
        'Aire du rectangle = longueur × largeur = ' + L + ' × ' + W + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.rect(L, W, 'cm') });
    },
    function () { // T02 正方形面積基本計算（附 SVG）
      var s = H.ri(5, 14), area = s * s;
      return H.mkQ(1, 'Observe la figure ci-contre et calcule l\'aire de ce carré :',
        area + ' cm²', [(4 * s) + ' cm²', (2 * s) + ' cm²', (area + s) + ' cm²'],
        'Aire du carré = côté × côté = ' + s + ' × ' + s + ' = ' + area + ' cm² (ne multiplie surtout pas par 4 !).',
        { mode: 'fill', svg: H.SVG4.rect(s, s, 'cm') });
    },
    function () { // T03 選擇合適的面積單位（cm² 或 m²）
      var pack = H.pick([
        ['l\'aire du sol d\'une salle de classe', 'mètre carré (m²)', 'centimètre carré (cm²)', 'mètre (m)', 'centimètre (cm)'],
        ['l\'aire d\'une carte de transport', 'centimètre carré (cm²)', 'mètre carré (m²)', 'centimètre (cm)', 'mètre (m)'],
        ['l\'aire d\'un terrain de basket', 'mètre carré (m²)', 'centimètre carré (cm²)', 'mètre (m)', 'kilomètres (km)'],
        ['l\'aire de la couverture d\'un cahier de mathématiques', 'centimètre carré (cm²)', 'mètre carré (m²)', 'centimètre (cm)', 'millimètres (mm)']
      ]);
      return H.mkQ(1, 'Pour mesurer « ' + pack[0] + ' », quelle unité convient le mieux ?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Les grandes surfaces (salle / terrain) utilisent le mètre carré (m²) ; les cartes / couvertures de cahier utilisent le centimètre carré (cm²).', { mode: 'mc' });
    },
    function () { // T04 已知長方形面積和長，反推闊
      var L = H.ri(8, 16), W = H.ri(4, 10), area = L * W;
      return H.mkQ(1, 'L\'aire d\'une affiche rectangulaire est de ' + area + ' cm² et sa longueur est de ' + L + ' cm. Quelle est sa largeur en cm ?',
        W + ' cm', [(area - L) + ' cm', (W * 2) + ' cm', (area / 2 - L) + ' cm'],
        'Largeur = aire ÷ longueur = ' + area + ' ÷ ' + L + ' = ' + W + ' cm。', { mode: 'fill' });
    },
    function () { // T05 已知正方形面積反推邊長（常見平方數）
      var s = H.pick([6, 7, 8, 9, 11, 12]), area = s * s;
      return H.mkQ(1, 'L\'aire d\'un carreau de sol carré est de ' + area + ' centimètres carrés. Quelle est la longueur de son côté en centimètres ?',
        s + ' centimètres', [(area / 4) + ' centimètres', (area / 2) + ' centimètres', (s + 1) + ' centimètres'],
        'Puisque ' + s + ' × ' + s + ' = ' + area + ', donc le côté mesure ' + s + ' centimètres (ne divise surtout pas l\'aire par 4 !).', { mode: 'fill' });
    },
    function () { // T06 平方米計算（課室／草地）
      var L = H.ri(9, 16), W = H.ri(6, 9), area = L * W;
      return H.mkQ(1, 'Une salle informatique rectangulaire mesure ' + L + ' m de long et ' + W + ' m. Quelle est l\'aire de son sol en mètres carrés ?',
        area + ' m²', [(2 * (L + W)) + ' m²', (area + L) + ' m²', (area - W) + ' m²'],
        'Aire = ' + L + ' × ' + W + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T07 數格仔面積（每個方格邊長 1 cm）
      var cnt = H.ri(14, 29);
      return H.mkQ(1, 'Sur du papier quadrillé où chaque carreau vaut 1 cm², un motif occupe ' + cnt + ' carreaux entiers et 4 demi-carreaux. Quelle est l\'aire de ce motif en cm² ?',
        (cnt + 2) + ' cm²', [(cnt + 4) + ' cm²', cnt + ' cm²', (cnt + 8) + ' cm²'],
        '4 demi-carreaux forment 2 carreaux entiers, aire totale = ' + cnt + ' + 2 = ' + (cnt + 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 邊長倍數長方形求面積
      var W = H.ri(4, 9), L = W * 3, area = L * W;
      return H.mkQ(1, 'Un rectangle a une largeur de ' + W + ' cm et sa longueur est le triple de sa largeur. Quelle est son aire en cm² ?',
        area + ' cm²', [(2 * (L + W)) + ' cm²', (W * 3) + ' cm²', (W * W) + ' cm²'],
        'Longueur = ' + W + ' × 3 = ' + L + ' cm ; aire = ' + L + ' × ' + W + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 兩塊相同長方形拼合面積
      var L = H.ri(7, 12), W = H.ri(4, 7), tot = 2 * L * W;
      return H.mkQ(1, 'On assemble sans chevauchement 2 autocollants rectangulaires de longueur ' + L + ' cm de long et ' + W + ' cm. Quelle est l\'aire totale en cm² ?',
        tot + ' cm²', [(L * W) + ' cm²', (tot * 2) + ' cm²', (2 * (L + W)) + ' cm²'],
        'Sans chevauchement, on additionne directement les aires : ' + (L * W) + ' × 2 = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T10 鋪地毯／油漆收費計算
      var L = H.ri(6, 10), W = H.ri(4, 7), rate = H.pick([40, 50, 60]);
      var area = L * W, cost = area * rate;
      return H.mkQ(1, 'Un salon mesure ' + L + ' m de long et ' + W + ' m, la pose de parquet coûte par mètre carré ' + rate + ' $. Combien faut-il payer au total ?',
        cost + ' €', [(2 * (L + W) * rate) + ' €', (area + rate) + ' €', (cost + rate) + ' €'],
        'Aire = ' + L + ' × ' + W + ' = ' + area + ' m² ; coût = ' + area + ' × ' + rate + ' = ' + cost + ' €.', { mode: 'fill' });
    },
    function () { // T11 比較正方形與長方形面積
      var s = 8, L = 10, W = 6; // 64 vs 60 (same perimeter 32!)
      return H.mkQ(1, 'Un carré de 8 cm de côté et un rectangle de 10 cm de long sur 6 cm de large ont le même périmètre (32 cm). Lequel a la plus grande aire, et de combien de cm² ?',
        'Le carré est plus grand de 4 cm²', ['Le rectangle est plus grand de 4 cm²', 'Les deux ont la même aire', 'Le carré est plus grand de 8 cm²'],
        'Aire du carré = 8 × 8 = 64 cm² ; aire du rectangle = 10 × 6 = 60 cm² ; à périmètre égal, le carré a la plus grande aire (4 cm² de plus).', { mode: 'mc' });
    },
    function () { // T12 正方形邊長擴大 2 倍面積變幾倍
      var k = H.pick([2, 3]);
      return H.mkQ(1, 'On multiplie le côté d\'un carré par ' + k + ' . Par combien son aire est-elle multipliée ?',
        (k * k) + ' fois', [k + ' fois', (k * 4) + ' fois', (k * 2) + ' fois'],
        'Nouvelle aire = (' + k + 'a) × (' + k + 'a) = ' + (k * k) + ' a², soit ' + (k * k) + ' fois l\'aire initiale !', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 1 平方米 ＝ 10,000 平方厘米（萬倍進率大陷阱！）
      var m2 = H.ri(2, 6);
      return H.mkQ(2, m2 + ' mètre(s) carré(s) (' + m2 + ' m²) font combien de centimètres carrés (cm²) ? (Attention, le facteur n\'est pas 100 !)',
        (m2 * 10000).toLocaleString('en-US') + ' cm²',
        [(m2 * 100).toLocaleString('en-US') + ' cm²', (m2 * 1000).toLocaleString('en-US') + ' cm²', (m2 * 100000).toLocaleString('en-US') + ' cm²'],
        '1 m = 100 cm, donc 1 m² = 100 × 100 = 10 000 cm² ; ' + m2 + ' m² = ' + (m2 * 10000).toLocaleString('en-US') + ' cm²。',
        { mode: 'mc', trap: 'Conversion de m² en cm² multipliée à tort par 100' });
    },
    function () { // T14 [陷阱] 周界反推面積（高年級必考陷阱！）
      var s = H.ri(6, 13), p = 4 * s, area = s * s;
      return H.mkQ(2, 'Le « périmètre » d\'un massif de fleurs carré est de ' + p + ' m. Quelle est son « aire » en mètres carrés ?',
        area + ' m²', [(p * p) + ' m²', (p * 4) + ' m²', (s * 2) + ' m²'],
        'On trouve d\'abord le côté à partir du périmètre = ' + p + ' ÷ 4 = ' + s + ' m ; puis on calcule l\'aire = ' + s + ' × ' + s + ' = ' + area + ' m²。',
        { mode: 'fill', trap: 'Calculer l\'aire d\'un carré à partir de son périmètre' });
    },
    function () { // T15 [陷阱] 已知長方形周界與長，反推闊再求面積
      var L = H.ri(11, 18), W = H.ri(5, 9), p = 2 * (L + W), area = L * W;
      return H.mkQ(2, 'Le périmètre d\'un rectangle est de ' + p + ' cm et sa longueur est de ' + L + ' cm, quelle est son aire en cm² ?',
        area + ' cm²', [(L * (p - L)) + ' cm²', (L * (p - 2 * L)) + ' cm²', p + ' cm²'],
        'Largeur = ' + p + ' ÷ 2 − ' + L + ' = ' + W + ' cm ; aire = ' + L + ' × ' + W + ' = ' + area + ' cm²。',
        { mode: 'fill', trap: 'Oubli de diviser par 2 pour trouver la largeur à partir du périmètre avant de calculer l\'aire' });
    },
    function () { // T16 [陷阱] 面積反推正方形周界
      var s = H.pick([6, 7, 8, 9, 11, 12]), area = s * s, p = 4 * s;
      return H.mkQ(2, 'L\'aire d\'une feuille de papier carré est de ' + area + ' centimètres carrés, quel est son « périmètre » en centimètres ?',
        p + ' centimètres', [s + ' centimètres', (area / 2) + ' centimètres', (area) + ' centimètres'],
        'D\'abord, à partir de ' + s + ' × ' + s + ' = ' + area + ' , on trouve un côté de ' + s + ' cm ; périmètre = ' + s + ' × 4 = ' + p + ' centimètres.',
        { mode: 'fill', trap: 'Trouver le périmètre à partir de l\'aire' });
    },
    function () { // T17 [陷阱] 單位不統一求面積（米與厘米混用）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([40, 50, 60]);
      var areaCm2 = Math.round(L_m * 100) * W_cm;
      return H.mkQ(2, 'Une table rectangulaire a une longueur de ' + L_m + ' m de long et ' + W_cm + ' centimètres, quelle est l\'aire du plateau en centimètres carrés ?',
        areaCm2.toLocaleString('en-US') + ' cm²',
        [Math.round(L_m * W_cm) + ' cm²', (areaCm2 / 10).toLocaleString('en-US') + ' cm²', (areaCm2 * 10).toLocaleString('en-US') + ' cm²'],
        L_m + ' m = ' + Math.round(L_m * 100) + ' centimètres ; aire = ' + Math.round(L_m * 100) + ' × ' + W_cm + ' = ' + areaCm2.toLocaleString('en-US') + ' cm²。',
        { mode: 'mc', trap: 'Calcul de l\'aire sans uniformiser les mètres et les centimètres' });
    },
    function () { // T18 [陷阱] 從長方形剪出最大正方形，求餘下部分面積
      var L = H.ri(14, 22), W = H.ri(7, 12);
      var sq = W * W, rem = L * W - sq;
      return H.mkQ(2, 'Dans une feuille rectangulaire de ' + L + ' cm de long et ' + W + ' cm, on découpe le plus grand carré possible. Quelle est l\'aire du papier restant en cm² ?',
        rem + ' cm²', [sq + ' cm²', (L * W) + ' cm²', ((L - W) * (L - W)) + ' cm²'],
        'Côté du plus grand carré = largeur ' + W + ' cm ; aire restante = ' + L + ' × ' + W + ' − ' + W + ' × ' + W + ' = (' + L + ' − ' + W + ') × ' + W + ' = ' + rem + ' cm²。',
        { mode: 'fill', trap: 'Découper le plus grand carré et trouver l\'aire restante' });
    },
    function () { // T19 [高階] 鋪方磚所需塊數（米化厘米再計算！列式應用題）
      var L_m = H.pick([4, 5, 6]), W_m = H.pick([3, 4]), tileCm = H.pick([20, 25, 50]);
      var tiles = ((L_m * 100) / tileCm) * ((W_m * 100) / tileCm);
      return H.mkQ(3, '(Problème à résoudre par calcul) Une cuisine rectangulaire a une longueur de ' + L_m + ' m de long et ' + W_m + ' mètres ; on veut recouvrir le sol de carreaux carrés de côté ' + tileCm + ' centimètres. Combien de carreaux faut-il en tout ?',
        tiles + ' biscuits', [(L_m * W_m) + ' biscuits', (tiles / 100) + ' biscuits', Math.round((L_m * W_m * 100) / tileCm) + ' biscuits'],
        'Uniformisons d\'abord les unités : longueur ' + (L_m * 100) + ' cm permet de poser ' + ((L_m * 100) / tileCm) + ' carreaux, largeur ' + (W_m * 100) + ' cm permet de poser ' + ((W_m * 100) / tileCm) + ' carreaux ; il faut en tout ' + ((L_m * 100) / tileCm) + ' × ' + ((W_m * 100) / tileCm) + ' = ' + tiles + ' biscuits.',
        { mode: 'word', trap: 'Conversion d\'unités pour le carrelage (1 m² = 10 000 cm²)' });
    },
    function () { // T20 [高階] 靠牆用 24 米籬笆圍最大面積（正方形 vs 長方形思考題）
      var len = H.pick([20, 24, 28, 32]);
      // 獨立四邊圍成最大面積長方形（邊長整數）：正方形 s = len/4
      var s = len / 4, maxA = s * s;
      return H.mkQ(3, '(Question de réflexion) Un jardinier dispose d\'une clôture de ' + len + ' mètres pour entourer un parterre de fleurs rectangulaire (carré compris) dont les côtés mesurent un nombre entier de mètres. Quelle peut être l\'aire maximale de ce parterre en mètres carrés ?',
        maxA + ' mètres carrés', [(len * len) + ' mètres carrés', ((s + 1) * (s - 1)) + ' mètres carrés', ((s + 2) * (s - 2)) + ' mètres carrés'],
        'Le périmètre est fixé à ' + len + ' mètres, longueur + largeur = ' + (len / 2) + ' mètres ; plus deux nombres sont proches, plus leur produit est grand, donc quand longueur = largeur = ' + s + ' mètres (un carré), l\'aire est maximale : ' + s + ' × ' + s + ' = ' + maxA + ' mètres carrés !',
        { mode: 'word', trap: 'À périmètre égal, le carré a la plus grande aire' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['fr'];
  B.P4 = B.P4 || {};

  // =========================================================================
  // 13. MATH-P4-13-AREA2：分割法與填補法求多邊形面積（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-13-AREA2'] = [
    function () { // T01 L 形面積（分割／填補法，附 SVG）
      var L = H.ri(12, 18), W = H.ri(9, 13), topW = H.ri(5, 8), rightH = H.ri(4, 6);
      var area = L * W - (L - topW) * (W - rightH);
      return H.mkQ(1, 'Observe le polygone en forme de L ci-joint (tous les angles sont droits) et calcule son aire :',
        area + ' cm²', [(L * W) + ' cm²', (topW * W + L * rightH) + ' cm²', (2 * (L + W)) + ' cm²'],
        'Méthode par complétion : grand rectangle ' + L + ' × ' + W + ' = ' + (L * W) + ' cm², moins l\'encoche en haut à droite (' + L + '−' + topW + ') × (' + W + '−' + rightH + ') = ' + ((L - topW) * (W - rightH)) + ' cm², on obtient ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.lShape(L, W, topW, rightH, 'cm') });
    },
    function () { // T02 凹字形面積（填補法，附 SVG）
      var L = H.ri(14, 20), W = H.ri(9, 13), nw = H.ri(4, 6), nd = H.ri(3, 5);
      var area = L * W - nw * nd;
      return H.mkQ(1, 'Observe la figure en forme de U ci-jointe (tous les angles sont droits) et calcule son aire :',
        area + ' cm²', [(L * W) + ' cm²', (L * W + nw * nd) + ' cm²', (2 * (L + W) + 2 * nd) + ' cm²'],
        'Méthode par complétion : rectangle extérieur ' + L + ' × ' + W + ' - encoche ' + nw + ' × ' + nd + ' = ' + (L * W) + ' − ' + (nw * nd) + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.uShape(L, W, nw, nd, 'cm') });
    },
    function () { // T03 回字形相框面積（大長方形減小長方形）
      var L = H.ri(14, 20), W = H.ri(10, 14), inL = H.ri(8, 11), inW = H.ri(5, 7);
      var area = L * W - inL * inW;
      return H.mkQ(1, 'Un cadre photo rectangulaire en bois a une longueur extérieure de ' + L + ' cm et une largeur extérieure de ' + W + ' cm ; au centre est évidé un rectangle de longueur ' + inL + ' cm de long et ' + inW + ' cm pour placer une photo. Quelle est l\'aire de la partie en bois du cadre en cm² ?',
        area + ' cm²', [(L * W) + ' cm²', (inL * inW) + ' cm²', (L * W + inL * inW) + ' cm²'],
        'Aire du cadre en bois = ' + L + ' × ' + W + ' − ' + inL + ' × ' + inW + ' = ' + (L * W) + ' − ' + (inL * inW) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T04 T 字形面積（上下兩長方形相加）
      var topL = H.ri(12, 18), topW = H.ri(3, 5), stemW = H.ri(4, 6), stemH = H.ri(6, 10);
      var area = topL * topW + stemW * stemH;
      return H.mkQ(1, 'Un panneau en forme de « T » est composé d\'une barre horizontale en haut de longueur ' + topL + ' cm et de hauteur ' + topW + ' cm, et d\'un montant vertical en bas de largeur ' + stemW + ' cm et de hauteur ' + stemH + ' cm, assemblés sans chevauchement. Quelle est l\'aire totale en cm² ?',
        area + ' cm²', [(topL * (topW + stemH)) + ' cm²', (topL * topW) + ' cm²', (area + stemW * topW) + ' cm²'],
        'Méthode par découpage : barre horizontale ' + (topL * topW) + ' + montant vertical ' + (stemW * stemH) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T05 凸字形面積（兩長方形無重疊拼合）
      var botL = H.ri(12, 18), botH = H.ri(5, 8), topS = H.ri(4, 6);
      var area = botL * botH + topS * topS;
      return H.mkQ(1, 'Une estrade en forme de « T inversé » est composée en bas d\'un rectangle de longueur ' + botL + ' m de long et ' + botH + ' mètres, surmonté d\'un carré saillant de côté ' + topS + ' mètres. Quelle est l\'aire totale en mètres carrés ?',
        area + ' m²', [(botL * (botH + topS)) + ' m²', (botL * botH - topS * topS) + ' m²', (area + topS) + ' m²'],
        'Méthode par découpage : ' + botL + ' × ' + botH + ' + ' + topS + ' × ' + topS + ' = ' + (botL * botH) + ' + ' + (topS * topS) + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T06 兩個大小不同正方形並排拼合面積
      var s1 = H.ri(7, 12), s2 = H.ri(4, 6), area = s1 * s1 + s2 * s2;
      return H.mkQ(1, 'On place côte à côte (sans chevauchement) deux carrés de côté ' + s1 + ' cm et de côté ' + s2 + ' cm. Quelle est l\'aire totale en cm² ?',
        area + ' cm²', [((s1 + s2) * (s1 + s2)) + ' cm²', (s1 * s1 - s2 * s2) + ' cm²', ((s1 + s2) * s1) + ' cm²'],
        'Aire totale = ' + s1 + ' × ' + s1 + ' + ' + s2 + ' × ' + s2 + ' = ' + (s1 * s1) + ' + ' + (s2 * s2) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 三級實心階梯形面積
      var w = H.ri(3, 5), h1 = H.ri(2, 4);
      var area = w * h1 + w * (2 * h1) + w * (3 * h1);
      return H.mkQ(1, 'Vue de profil d\'un escalier à trois marches : chaque marche a une largeur de ' + w + ' cm, et les hauteurs successives des trois marches sont ' + h1 + ' cm, ' + (2 * h1) + ' cm et ' + (3 * h1) + ' cm. Quelle est son aire totale en cm² ?',
        area + ' cm²', [(3 * w * 3 * h1) + ' cm²', (w * 3 * h1) + ' cm²', (area + w * h1) + ' cm²'],
        'Découpage vertical en trois rectangles à additionner : ' + (w * h1) + ' + ' + (w * 2 * h1) + ' + ' + (w * 3 * h1) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 大正方形四個角各剪去一個小正方形
      var big = H.ri(12, 18), cut = H.ri(2, 4);
      var area = big * big - 4 * cut * cut;
      return H.mkQ(1, 'Dans un coin d\'une feuille carrée de côté ' + big + ' cm, on découpe à chacun des quatre coins un petit carré de côté ' + cut + ' cm. Quelle est l\'aire du carton restant en forme de croix en cm² ?',
        area + ' cm²', [(big * big - cut * cut) + ' cm²', (big * big) + ' cm²', ((big - 2 * cut) * (big - 2 * cut)) + ' cm²'],
        'Méthode par complétion : ' + big + ' × ' + big + ' − 4 × (' + cut + ' × ' + cut + ') = ' + (big * big) + ' − ' + (4 * cut * cut) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 長方形草地中央有正方形魚池（求草地面積）
      var L = H.ri(15, 22), W = H.ri(10, 14), pool = H.ri(4, 6);
      var area = L * W - pool * pool;
      return H.mkQ(1, 'Un parc rectangulaire de longueur ' + L + ' m de long et ' + W + ' mètres possède en son centre un bassin à poissons carré de côté ' + pool + ' mètres ; tout le reste est recouvert de gazon. Quelle est l\'aire du gazon en mètres carrés ?',
        area + ' m²', [(L * W) + ' m²', (L * W + pool * pool) + ' m²', (area + pool) + ' m²'],
        'Aire du gazon = ' + L + ' × ' + W + ' − ' + pool + ' × ' + pool + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T10 H 字形面積（填補上下兩缺口）
      var L = H.ri(12, 16), W = H.ri(10, 14), nw = H.ri(4, 6), nd = H.ri(3, 4);
      var area = L * W - 2 * nw * nd;
      return H.mkQ(1, 'Une enseigne symétrique en forme de « H » a un cadre extérieur de longueur ' + L + ' cm et de hauteur ' + W + ' cm ; en haut et en bas au centre se trouve une encoche rectangulaire de largeur ' + nw + ' cm et de profondeur ' + nd + ' cm. Quelle est l\'aire de l\'enseigne en cm² ?',
        area + ' cm²', [(L * W - nw * nd) + ' cm²', (L * W) + ' cm²', (area - nw) + ' cm²'],
        'Méthode par complétion : ' + L + ' × ' + W + ' − 2 × (' + nw + ' × ' + nd + ') = ' + (L * W) + ' − ' + (2 * nw * nd) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 分割法與填補法概念比較
      return H.mkQ(1, 'Lorsqu\'on calcule l\'aire d\'un même polygone en forme de L par « découpage » et par « complétion », quelle méthode donne le plus grand résultat ?',
        'Les deux méthodes donnent exactement la même aire', ['La méthode par découpage donne une aire plus grande', 'La méthode par complétion donne une aire plus grande', 'Cela dépend de la taille de la figure'],
        'Qu\'on découpe pour additionner ou qu\'on complète pour soustraire, on mesure le même polygone : l\'aire finale est toujours égale !', { mode: 'mc' });
    },
    function () { // T12 五個相同正方形拼成十字形
      var s = H.ri(4, 9), area = 5 * s * s;
      return H.mkQ(1, 'Un symbole en croix symétrique est formé sans chevauchement de 5 carrés de côté ' + s + ' cm chacun. Quelle est son aire totale en cm² ?',
        area + ' cm²', [(4 * s * s) + ' cm²', (9 * s * s) + ' cm²', (12 * s) + ' cm²'],
        'Aire totale = 5 × (' + s + ' × ' + s + ') = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 十字形小路貫穿草地（重疊中心正方形只減 1 次！）
      var L = H.ri(16, 24), W = H.ri(10, 14), rw = H.ri(2, 3);
      var grass = (L - rw) * (W - rw);
      var wrong = L * W - L * rw - W * rw;
      return H.mkQ(2, 'Une pelouse rectangulaire de longueur ' + L + ' m de long et ' + W + ' mètres est traversée au milieu par deux allées perpendiculaires (une horizontale, une verticale) de largeur ' + rw + ' mètres formant une croix. Quelle est l\'aire totale de la pelouse restante en mètres carrés ? (Attention à ne pas soustraire deux fois le croisement !)',
        grass + ' m²', [wrong + ' m²', (L * W - L * rw) + ' m²', (L * W - rw * rw) + ' m²'],
        'En déplaçant les allées vers les bords, la pelouse forme exactement un rectangle de longueur (' + L + '−' + rw + ') mètres et de largeur (' + W + '−' + rw + ') mètres : ' + (L - rw) + ' × ' + (W - rw) + ' = ' + grass + ' m² (soustraire directement les deux allées enlèverait le croisement une fois de trop !).',
        { mode: 'fill', trap: 'Ne pas soustraire deux fois le croisement d\'allées en croix' });
    },
    function () { // T14 [陷阱] 均勻邊框外包（相框外圍闊 d，外長要加 2d！）
      var inL = H.ri(10, 16), inW = H.ri(6, 10), d = H.ri(2, 3);
      var outL = inL + 2 * d, outW = inW + 2 * d;
      var border = outL * outW - inL * inW;
      return H.mkQ(2, 'Un parc rectangulaire de longueur ' + inL + ' m de long et ' + inW + ' mètres est entouré à l\'extérieur d\'une allée en gravier d\'une largeur uniforme de ' + d + ' mètres. Quelle est l\'aire de cette allée en gravier en mètres carrés ?',
        border + ' m²', [((inL + d) * (inW + d) - inL * inW) + ' m²', (outL * outW) + ' m²', (2 * (inL + inW) * d) + ' m²'],
        'On ajoute de chaque côté (gauche, droite, haut, bas) ' + d + ' mètres : longueur extérieure = ' + inL + '+2×' + d + ' = ' + outL + ' mètres, largeur extérieure = ' + inW + '+2×' + d + ' = ' + outW + ' mètres ; allée en gravier = ' + outL + '×' + outW + ' − ' + inL + '×' + inW + ' = ' + border + ' m² (ne pas ajouter seulement 1 fois ' + d + '!)。',
        { mode: 'fill', trap: 'Pour une allée extérieure, ajouter 2 fois sa largeur à la longueur et à la largeur' });
    },
    function () { // T15 [陷阱] 兩張長方形紙重疊（求總覆蓋面積，只減 1 次重疊）
      var L1 = H.ri(10, 14), W1 = H.ri(6, 8), L2 = H.ri(8, 12), W2 = H.ri(5, 7), ov = H.ri(12, 20);
      var cov = L1 * W1 + L2 * W2 - ov;
      return H.mkQ(2, 'On pose à plat sur une table deux cartons rectangulaires d\'aires respectives ' + (L1 * W1) + ' cm² et ' + (L2 * W2) + ' cm² en les superposant partiellement ; l\'aire de la partie superposée est de ' + ov + ' cm². Quelle est l\'aire totale couverte sur la table en cm² ?',
        cov + ' cm²', [(L1 * W1 + L2 * W2) + ' cm²', (L1 * W1 + L2 * W2 - 2 * ov) + ' cm²', (L1 * W1 + L2 * W2 + ov) + ' cm²'],
        'Aire couverte = somme des deux aires - aire superposée = ' + (L1 * W1) + ' + ' + (L2 * W2) + ' − ' + ov + ' = ' + cov + ' cm²。',
        { mode: 'fill', trap: 'L\'aire couverte ne soustrait qu\'une seule fois la superposition' });
    },
    function () { // T16 [陷阱] 兩張卡紙重疊問「非重疊部分總面積」（要減 2 次！）
      var a1 = H.ri(50, 80), a2 = H.ri(40, 70), ov = H.ri(10, 20);
      var nonOv = a1 + a2 - 2 * ov;
      return H.mkQ(2, 'Suite sur la superposition : deux cartons A et B ont des aires respectives de ' + a1 + ' cm² et ' + a2 + ' cm², et l\'aire de la partie superposée est de ' + ov + ' cm². Quelle est l\'aire totale des parties simples « non superposées » des deux cartons en cm² ?',
        nonOv + ' cm²', [(a1 + a2 - ov) + ' cm²', (a1 + a2) + ' cm²', (a1 - ov) + ' cm²'],
        'Partie simple de A = ' + a1 + '−' + ov + ', partie simple de B = ' + a2 + '−' + ov + ', total = ' + a1 + ' + ' + a2 + ' − 2 × ' + ov + ' = ' + nonOv + ' cm² (pour les parties simples non superposées, il faut soustraire 2 fois !).',
        { mode: 'fill', trap: 'Soustraire 2 fois la superposition pour l\'aire simple non superposée' });
    },
    function () { // T17 [陷阱] L 形已知總面積反推未知邊長
      var L = H.ri(14, 18), W = H.ri(10, 12), topW = H.ri(5, 7), rightH = H.ri(4, 6);
      var area = topW * W + (L - topW) * rightH;
      return H.mkQ(2, 'Une pièce en forme de L est composée d\'un rectangle à gauche (largeur ' + topW + ' mètres, hauteur ' + W + ' mètres) et d\'une extension à droite (longueur ' + (L - topW) + ' mètres, hauteur y mètres). Sachant que l\'aire totale de la pièce est de ' + area + ' mètres carrés, trouve la hauteur y à droite :',
        rightH + ' m', [(W - rightH) + ' m', (rightH + 2) + ' m', Math.round(area / L) + ' m'],
        'Aire à gauche = ' + topW + ' × ' + W + ' = ' + (topW * W) + ' m² ; aire à droite = ' + area + ' − ' + (topW * W) + ' = ' + (area - topW * W) + ' m²；y = ' + (area - topW * W) + ' ÷ ' + (L - topW) + ' = ' + rightH + ' m.',
        { mode: 'fill', trap: 'Trouver le côté manquant à partir de l\'aire composée' });
    },
    function () { // T18 [陷阱] 牆壁開窗油漆面積（減去門與窗！）
      var wallL = H.ri(6, 9), wallH = H.ri(3, 4), doorA = 2, winA = 3;
      var paintA = wallL * wallH - doorA - winA;
      return H.mkQ(2, 'Un mur rectangulaire a une longueur de ' + wallL + ' mètres, hauteur ' + wallH + ' mètres ; il comporte une porte d\'aire ' + doorA + ' m² et une fenêtre d\'aire ' + winA + ' m² (la porte et la fenêtre ne sont pas à peindre). Quelle est l\'aire du mur à peindre en mètres carrés ?',
        paintA + ' m²', [(wallL * wallH) + ' m²', (wallL * wallH - doorA) + ' m²', (wallL * wallH + doorA + winA) + ' m²'],
        'Aire à peindre = ' + wallL + ' × ' + wallH + ' − ' + doorA + ' − ' + winA + ' = ' + paintA + ' m²。',
        { mode: 'fill', trap: 'Soustraire les portes et fenêtres pour obtenir l\'aire réelle à peindre' });
    },
    function () { // T19 [高階] L 形同時求面積與周界並比較費用（列式應用題）
      var L = 16, W = 12, topW = 6, rightH = 5;
      var area = L * W - (L - topW) * (W - rightH); // 192 - 70 = 122
      var rate = H.pick([20, 25, 30]), cost = area * rate;
      return H.mkQ(3, '(Problème à résoudre par calcul) Voici le plan d\'une salle polyvalente en forme de L (en mètres). On souhaite recouvrir tout le sol d\'un revêtement antidérapant à raison de ' + rate + ' $. Combien faut-il payer au total ?',
        cost + ' €', [(L * W * rate) + ' €', (2 * (L + W) * rate) + ' €', ((area + 10) * rate) + ' €'],
        'Aire de la salle = 16 × 12 - (16 - 6) × (12 - 5) = 192 - 70 = 122 m² ; coût total = 122 × ' + rate + ' = ' + cost + ' €.',
        { mode: 'word', svg: H.SVG4.lShape(L, W, topW, rightH, 'm'), trap: 'Calculer l\'aire par complétion puis multiplier par le prix unitaire' });
    },
    function () { // T20 [高階] 雙重回字形／田字形四格花圃（橫直各兩條路）
      var L = 22, W = 16, rw = 2;
      // 兩條直路、一條橫路：(22 - 2*2) * (16 - 2) = 18 * 14 = 252
      var ans = (L - 2 * rw) * (W - rw);
      return H.mkQ(3, '(Problème à résoudre par calcul) Dans un champ rectangulaire de 22 m de long sur 16 m de large, on trace « 2 allées verticales » et « 1 allée horizontale », chacune large de 2 m (divisant le champ en 6 petits rectangles). Quelle est l\'aire totale du champ restant en mètres carrés ?',
        ans + ' mètres carrés', [((L - rw) * (W - rw)) + ' mètres carrés', (L * W - 2 * rw * W - rw * L) + ' mètres carrés', (L * W) + ' mètres carrés'],
        'Méthode par translation et regroupement : longueur moins 2 allées verticales = 22 - 2 × 2 = 18 m ; largeur moins 1 allée horizontale = 16 - 2 = 14 m ; champ restant = 18 × 14 = ' + ans + ' mètres carrés !',
        { mode: 'word', trap: 'Translation et regroupement pour plusieurs allées verticales et horizontales' });
    }
  ];

  // =========================================================================
  // 14. MATH-P4-14-COMPASS8：八個主要方向（20 種題型，附動態 3×3 地圖 SVG！）
  // =========================================================================
  var DIR_MAP = [
    { key: 'N', name: 'nord', opp: 'sud' },
    { key: 'NE', name: 'nord-est', opp: 'sud-ouest' },
    { key: 'E', name: 'est', opp: 'ouest' },
    { key: 'SE', name: 'sud-est', opp: 'nord-ouest' },
    { key: 'S', name: 'sud', opp: 'nord' },
    { key: 'SW', name: 'sud-ouest', opp: 'nord-est' },
    { key: 'W', name: 'ouest', opp: 'est' },
    { key: 'NW', name: 'nord-ouest', opp: 'sud-est' }
  ];
  function genGridMap() {
    var ps = H.pickN(['école', 'bibliothèque', 'gymnase', 'parc', 'station de métro', 'centre commercial', 'piscine', 'la poste', 'le kiosque'], 9);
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
      return H.mkQ(1, 'Observe le plan du quartier ci-joint : « ' + place + ' » est, par rapport à « ' + m.items.C + ' » ?',
        d.name, [d.opp, 'nord', 'est'],
        'avec ' + m.items.C + ' comme point de repère central, en regardant vers ' + place + ', se trouve au ' + d.name + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 讀九宮格地圖：由中心出發找指定方向的建築物（SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      var others = DIR_MAP.filter(function (x) { return x.key !== d.key; });
      var bads = H.pickN(others, 3).map(function (x) { return m.items[x.key]; });
      return H.mkQ(1, 'Regarde le plan : quel lieu est situé au « ' + m.items.C + ' », quel est le lieu [' + d.name + '] ?',
        m.items[d.key], bads,
        'À partir de ' + m.items.C + ' vers ' + d.name + ', on trouve juste ' + m.items[d.key] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 四偶方向命名規範（先東西、後南北）
      return H.mkQ(1, 'Comment appelle-t-on en chinois la direction située exactement entre « Est » et « Sud » ?',
        'sud-est', ['Direction Sud-Est', 'sud-ouest', 'nord-est'],
        'En chinois, les quatre directions intermédiaires suivent l\'ordre « Est/Ouest puis Nord/Sud » : 東北 (Nord-Est), 東南 (Sud-Est), 西北 (Nord-Ouest), 西南 (Sud-Ouest) (à l\'inverse du français et de l\'anglais : NE, SE, NO, SO / NE, SE, NW, SW).', { mode: 'mc' });
    },
    function () { // T04 找出與指定四偶方向相反的方向
      var d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      return H.mkQ(1, 'Quelle est la direction opposée à « ' + d.name + ' », quelle est la direction exactement opposée ?',
        d.opp, [d.name, 'nord', 'ouest'],
        'L\'Est est opposé à l\'Ouest et le Sud au Nord, donc ' + d.name + ' a pour direction opposée ' + d.opp + '。', { mode: 'mc' });
    },
    function () { // T05 指南針順時針順序（北→東北→東→…）
      var idx = H.ri(0, 7), next = DIR_MAP[(idx + 1) % 8];
      return H.mkQ(1, 'Parmi les huit directions principales, à partir de « ' + DIR_MAP[idx].name + ' », quelle est la direction voisine suivante dans le sens des aiguilles d\'une montre ?',
        next.name, [DIR_MAP[(idx + 7) % 8].name, DIR_MAP[(idx + 2) % 8].name, DIR_MAP[(idx + 4) % 8].name],
        'Dans le sens des aiguilles d\'une montre : Nord → Nord-Est → Est → Sud-Est → Sud → Sud-Ouest → Ouest → Nord-Ouest ; la suivante est ' + next.name + '。', { mode: 'mc' });
    },
    function () { // T06 地圖上正北／正南／正東／正西讀圖（SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[0], DIR_MAP[2], DIR_MAP[4], DIR_MAP[6]]);
      return H.mkQ(1, 'Observe l\'image ci-contre. En partant de « ' + m.items.C + ' » pour aller vers « ' + m.items[d.key] + ' », dans quelle direction faut-il marcher ?',
        d.name, [d.opp, 'nord-est', 'sud-ouest'],
        'À partir de ' + m.items.C + ' vers ' + d.name + ' Aller tout droit ' + m.items[d.key] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T07 日出與日落方向
      var isRise = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Le matin, le soleil se lève à l\'Est ; si ' + H.pick(H.NAMES) + ' Le matin, il se tient dos au soleil. Vers quelle direction fait-il face ?',
        isRise ? 'ouest' : 'ouest', ['est', 'sud', 'nord'],
        'Le soleil est à l\'Est ; être dos à l\'Est signifie faire face à la direction opposée, l\'Ouest.', { mode: 'mc' });
    },
    function () { // T08 面向某方時，左邊／右邊是哪一方
      var pack = H.pick([
        ['nord', 'la droite', 'est', 'ouest', 'sud', 'nord-est'],
        ['nord', 'la gauche', 'ouest', 'est', 'sud', 'nord-ouest'],
        ['est', 'la droite', 'sud', 'nord', 'ouest', 'sud-est'],
        ['sud', 'la droite', 'ouest', 'est', 'nord', 'sud-ouest']
      ]);
      return H.mkQ(1, 'Lorsque tu fais face à « ' + pack[0] + ' », quelle direction indique 【 ' + pack[1] + ' 】 ?',
        pack[2], [pack[3], pack[4], pack[5]],
        'Imagine-toi pivoter selon « haut : Nord, bas : Sud, gauche : Ouest, droite : Est » : face à ' + pack[0] + ', ' + pack[1] + ' est ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T09 介乎「西」和「北」之間的方向
      return H.mkQ(1, 'Quelle direction se trouve exactement entre l\'« Ouest » et le « Nord » ?',
        'nord-ouest', ['Ouest-Nord', 'nord-est', 'sud-ouest'],
        'La direction entre l\'Ouest et le Nord s\'appelle le Nord-Ouest.', { mode: 'mc' });
    },
    function () { // T10 兩格同行方向讀圖（如 NW 在 SW 的正北方，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Regarde le plan : dans quelle direction se trouve « ' + m.items.NW + ' » est, par rapport à « ' + m.items.SW + ' » ?',
        'nord', ['sud', 'nord-ouest', 'sud-ouest'],
        m.items.NW + ' et ' + m.items.SW + ' Dans la même colonne, ' + m.items.NW + ' est juste au-dessus, donc au Nord !',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T11 兩格同排方向讀圖（如 NE 在 NW 的東方，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Regarde le plan : dans quelle direction se trouve « ' + m.items.NE + ' » est, par rapport à « ' + m.items.NW + ' » ?',
        'est', ['ouest', 'nord-est', 'nord-ouest'],
        m.items.NE + ' et ' + m.items.NW + ' sont sur la même ligne, ' + m.items.NE + ' est juste à droite, donc à l\'Est.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T12 四個對角方位直讀（NW 與 SE 的相對方位，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Observe l\'image ci-contre. En partant de « ' + m.items.NW + ' » en diagonale jusqu\'à « ' + m.items.SE + ' », dans quelle direction marches-tu ?',
        'sud-est', ['nord-ouest', 'nord-est', 'sud-ouest'],
        'En marchant en diagonale du coin en haut à gauche (Nord-Ouest) vers le coin en bas à droite (Sud-Est), la direction est le Sud-Est.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 觀測中心不在九宮格中央！（「A 在 B 的哪一方」，SVG）
      var m = genGridMap();
      // 問 m.items.N 在 m.items.W 的東北方！
      return H.mkQ(2, 'Regarde le plan : dans quelle direction se trouve « ' + m.items.N + ' » est, par rapport à « ' + m.items.W + ' » ? (Attention : le point central est « ' + m.items.W + '"!)',
        'nord-est', ['nord-ouest', 'nord', 'sud-ouest'],
        'Place le point d\'observation sur « ' + m.items.W + ' » et regarde en haut à droite vers « ' + m.items.N + ' » : c\'est donc au Nord-Est (ne prends pas par erreur ' + m.items.C + ' pour centre !).',
        { mode: 'mc', svg: m.svg, trap: 'Point de référence non central (centré sur le second lieu)' });
    },
    function () { // T14 [陷阱] 「在」字主客倒置（甲在乙的 X 方 → 乙在甲的哪一方）
      var pl = H.pickTwo(H.PLACES), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      return H.mkQ(2, pl[0] + ' Quel jour est entre ' + pl[1] + ', direction « ' + d.name + ' ». Alors, ' + pl[1] + ' Quel jour est entre ' + pl[0] + ' dans quelle direction ?',
        d.opp, [d.name, 'nord', 'est'],
        'Règle des directions inverses : en échangeant les deux lieux, la direction est exactement opposée ; ' + d.name + ' a pour opposé ' + d.opp + '。',
        { mode: 'mc', trap: 'Oubli de prendre la direction opposée lors de l\'inversion' });
    },
    function () { // T15 [陷阱] 反向提問：「哪個地方在 A 的西南方？」（即以 A 為中心找西南，SVG）
      var m = genGridMap();
      // m.items.S 在 m.items.E 的西南方！
      return H.mkQ(2, 'Observe la figure : quel lieu se trouve par rapport à « ' + m.items.E + ' » au 【Sud-Ouest】 ?',
        m.items.S, [m.items.SW, m.items.SE, m.items.NE],
        'En prenant « ' + m.items.E + ' » comme centre et en regardant en bas à gauche (Sud-Ouest), on tombe juste sur « ' + m.items.S + ' » (et non le coin en bas à gauche de toute l\'image ' + m.items.SW + '!)。',
        { mode: 'mc', svg: m.svg, trap: 'Confondre le coin de l\'image avec le Sud-Ouest d\'un point' });
    },
    function () { // T16 [陷阱] 連續兩步路線描述（由 A 經 B 到 C，SVG）
      var m = genGridMap();
      return H.mkQ(2, 'Observe la figure : Léo part de « ' + m.items.SW + ' », marche d\'abord jusqu\'à « ' + m.items.C + ' », puis va à « ' + m.items.N + ' ». Dans quelles directions marche-t-il successivement pour ces deux étapes ?',
        'D\'abord vers le Nord-Est, puis vers le Nord', ['D\'abord vers le Sud-Ouest, puis vers le Nord', 'D\'abord vers l\'Est, puis vers le Nord', 'D\'abord vers le Nord-Est, puis vers le Sud'],
        'À partir de ' + m.items.SW + ' En diagonale en haut à droite vers ' + m.items.C + ' c\'est le Nord-Est, puis vers le haut jusqu\'à ' + m.items.N + ' c\'est le Nord.',
        { mode: 'mc', svg: m.svg, trap: 'Combinaison de directions sur un trajet à plusieurs étapes' });
    },
    function () { // T17 [陷阱] 指南針非標準擺放（方向標「北」指向左方！）
      return H.mkQ(2, 'Sur une carte spéciale, la flèche indique que le « Nord » pointe vers la 【gauche】 de la feuille. Quelle direction se trouve alors en 【haut】 de la feuille ?',
        'est', ['ouest', 'sud', 'nord'],
        'Tourne la feuille pour mettre le Nord en haut, ou suis le sens horaire « Nord → Est → Sud → Ouest » : Nord à gauche → Est en haut → Sud à droite → Ouest en bas !',
        { mode: 'mc', trap: 'Raisonnement dans le sens horaire sur une carte où le Nord n\'est pas en haut' });
    },
    function () { // T18 [陷阱] 影子方向與太陽方向相反
      return H.mkQ(2, 'En fin d\'après-midi, le soleil va se coucher à l\'Ouest. Vers quelle direction pointe l\'ombre du mât dans la cour ?',
        'est', ['ouest', 'nord', 'sud'],
        'La lumière du soleil vient de l\'Ouest, donc l\'ombre de l\'objet est projetée dans la direction opposée : l\'Est !',
        { mode: 'mc', trap: 'Sens de l\'ombre opposé à la source lumineuse' });
    },
    function () { // T19 [高階] 根據線索推理三地點相對方位（文字推理題）
      var pl = H.pickN(H.PLACES, 3);
      return H.mkQ(3, '(Défi logique) On sait que : ' + pl[0] + ' Quel jour est entre ' + pl[1] + ' à 100 m plein Nord, ' + pl[2] + ' Quel jour est entre ' + pl[1] + ' à 100 m plein Est. Question : ' + pl[2] + ' Quel jour est entre ' + pl[0] + ' dans quelle direction ?',
        'sud-est', ['nord-est', 'nord-ouest', 'sud-ouest'],
        'Fais un croquis : ' + pl[1] + ' est à l\'angle droit en bas à gauche, ' + pl[0] + ' est en haut (Nord), ' + pl[2] + ' est à droite (Est). Depuis ' + pl[0] + ' et en regardant vers ' + pl[2] + ' est en bas à droite, soit au Sud-Est !',
        { mode: 'mc', trap: 'Déduction d\'orientation à 3 points en angle droit' });
    },
    function () { // T20 [高階] 折返路線＋九宮格終點定位（SVG）
      var m = genGridMap();
      return H.mkQ(3, '(Problème) Observe la figure : Lucas part de « ' + m.items.SE + ' », avance de 1 case vers le Nord, puis de 1 case vers le Nord-Ouest, et enfin de 1 case vers le Sud. Où arrive-t-il finalement ?',
        m.items.C, [m.items.N, m.items.W, m.items.E],
        'Suivi case par case : ' + m.items.SE + ' → (vers le Nord) ' + m.items.E + ' → (vers le Nord-Ouest) ' + m.items.N + ' → (vers le sud) ' + m.items.C + '!',
        { mode: 'mc', svg: m.svg, trap: 'Repérage après 3 déplacements consécutifs' });
    }
  ];

  // =========================================================================
  // 15. MATH-P4-15-RHOMBUS：菱形的特性與四邊形家族包含關係（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-15-RHOMBUS'] = [
    function () { // T01 菱形核心定義（四邊相等）附 SVG
      return H.mkQ(1, 'Observe le losange ci-contre. Laquelle de ces propriétés un losange possède-t-il « toujours » ?',
        'Ses 4 côtés sont de même longueur et ses côtés opposés sont parallèles deux à deux',
        ['Ses quatre angles sont forcément tous droits', 'Il n\'a qu\'une seule paire de côtés opposés parallèles', 'Ses 4 côtés ont des longueurs toutes différentes'],
        'Un losange a 4 côtés égaux, des côtés opposés parallèles deux à deux et des angles opposés égaux ; mais ses 4 angles ne sont pas forcément droits (seul le carré a 4 côtés égaux et 4 angles droits).',
        { mode: 'mc', svg: H.SVG4.quadFig('rhombus', '') });
    },
    function () { // T02 菱形周界計算（附 SVG）
      var s = H.ri(6, 17), p = 4 * s;
      return H.mkQ(1, 'Observe la figure : un côté d\'un losange mesure ' + s + ' cm, quel est son périmètre en cm ?',
        p + ' cm', [(s * 2) + ' cm', (s * s) + ' cm', (s + 4) + ' cm'],
        'Les 4 côtés du losange ont la même longueur, périmètre = ' + s + ' × 4 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.quadFig('rhombus', s + ' cm') });
    },
    function () { // T03 已知菱形周界反推邊長
      var s = H.ri(7, 19), p = 4 * s;
      return H.mkQ(1, 'Le périmètre d\'un cerf-volant en losange est de ' + p + ' cm. Combien de cm mesure chacun de ses côtés ?',
        s + ' centimètres', [(p / 2) + ' centimètres', (p - 4) + ' centimètres', (s + 2) + ' centimètres'],
        'Les 4 côtés du losange sont égaux, côté = ' + p + ' ÷ 4 = ' + s + ' centimètres.', { mode: 'fill' });
    },
    function () { // T04 辨認圖形名稱（平行四邊形 / 菱形 / 梯形，SVG）
      var pack = H.pick([
        ['rhombus', 'Losange', 'Un trapèze', 'Rectangle', 'Carré'],
        ['trap', 'Un trapèze', 'Un parallélogramme', 'Losange', 'Carré'],
        ['para', 'Un parallélogramme', 'Un trapèze', 'Carré', 'Rectangle']
      ]);
      return H.mkQ(1, 'Observe les caractéristiques géométriques de la figure : quel quadrilatère est-ce le plus probablement ?',
        pack[1], [pack[2], pack[3], pack[4]],
        'D\'après le nombre de paires de côtés parallèles et l\'égalité des côtés, la figure est un ' + pack[1] + '。',
        { mode: 'mc', svg: H.SVG4.quadFig(pack[0], '') });
    },
    function () { // T05 正方形與菱形的共同點與不同點
      return H.mkQ(1, 'Qu\'ont « en commun » le carré et le losange quelconque ?',
        'Ils ont 4 côtés égaux et 2 paires de côtés opposés parallèles',
        ['Leurs 4 angles sont toujours droits', 'Ils n\'ont chacun qu\'un seul axe de symétrie', 'Ils n\'ont qu\'une seule paire de côtés opposés parallèles'],
        'Tous deux ont 4 côtés égaux et 2 paires de côtés parallèles ; la différence est que le carré a toujours 4 angles droits, tandis qu\'un losange non carré a 2 angles obtus et 2 angles aigus.', { mode: 'mc' });
    },
    function () { // T06 香港集合包含定義：正方形屬菱形！
      return H.mkQ(1, 'Selon la classification des quadrilatères à l\'école primaire (HK), quelle affirmation est « vraie » ?',
        'Tous les carrés sont des losanges',
        ['Un carré n\'est pas un losange', 'Tous les losanges sont des carrés', 'Tous les parallélogrammes sont des losanges'],
        'Un losange est défini comme « un quadrilatère ayant 4 côtés égaux » ; comme le carré a 4 côtés égaux, tout carré est un losange particulier !', { mode: 'mc' });
    },
    function () { // T07 香港集合包含定義：菱形屬平行四邊形！
      return H.mkQ(1, 'Selon la définition scolaire (HK), à quelle grande famille de quadrilatères appartient le losange ?',
        'Un parallélogramme', ['Rectangle', 'Un trapèze', 'Carré'],
        'Le losange possède « 2 paires de côtés opposés parallèles », donc tous les losanges sont des parallélogrammes !', { mode: 'mc' });
    },
    function () { // T08 梯形與平行四邊形的區別
      return H.mkQ(1, 'Pourquoi le parallélogramme « n\'appartient-il pas » à la famille des trapèzes ?',
        'Parce que le trapèze n\'a qu\'une paire de côtés parallèles, alors que le parallélogramme en a deux',
        ['Parce que le parallélogramme n\'a pas d\'angle droit', 'Parce que les 4 côtés d\'un trapèze sont tous différents', 'Parce que les côtés opposés d\'un parallélogramme ne sont pas égaux'],
        'La définition stricte (HK) dit qu\'un trapèze n\'a « qu\'une seule » paire de côtés parallèles ; le parallélogramme en a deux : aucun n\'inclut l\'autre.', { mode: 'mc' });
    },
    function () { // T09 菱形的對角特徵
      return H.mkQ(1, 'Dans un losange dont aucun des 4 angles n\'est droit, quels types d\'angles forment ses 4 angles intérieurs ?',
        'Deux angles aigus et deux angles obtus (égaux deux à deux aux sommets opposés)',
        ['Trois angles aigus et un angle obtus', 'Deux angles droits et deux angles aigus', 'Quatre angles obtus'],
        'Un losange quelconque a des angles opposés égaux et des angles consécutifs supplémentaires ; il possède donc une paire d\'angles aigus égaux et une paire d\'angles obtus égaux.', { mode: 'mc' });
    },
    function () { // T10 鷂形（箏形）與菱形的區別
      return H.mkQ(1, 'Un cerf-volant a deux paires de « côtés consécutifs » égaux. Quelle est sa principale différence avec un losange ?',
        'Le losange a 4 côtés égaux et des côtés opposés parallèles ; un cerf-volant quelconque n\'a pas 4 côtés égaux ni de côtés opposés parallèles',
        ['Le cerf-volant a deux paires de côtés opposés parallèles', 'Le losange n\'a aucun côté égal', 'Le cerf-volant est toujours un rectangle'],
        'Le cerf-volant n\'a que deux paires de côtés consécutifs égaux et généralement aucun côté parallèle ; le losange a 4 côtés égaux et deux paires de côtés opposés parallèles.', { mode: 'mc', svg: H.SVG4.quadFig('kite', '') });
    },
    function () { // T11 菱形對角線垂直特性
      return H.mkQ(1, 'Trace les deux diagonales d\'un losange. Quelle propriété particulière ont-elles lorsqu\'elles se coupent ?',
        'Elles sont perpendiculaires et se coupent en leur milieu', ['Elles ont toujours exactement la même longueur', 'Elles sont parallèles et ne se coupent pas', 'Elles ne se coupent jamais au centre'],
        'Les diagonales d\'un losange sont toujours « perpendiculaires (90°) » et se coupent en leur milieu (mais elles n\'ont généralement pas la même longueur, sauf pour le carré).', { mode: 'mc' });
    },
    function () { // T12 選棒砌四邊形（4 支相同長飲管）
      return H.mkQ(1, 'En assemblant bout à bout 4 pailles exactement de même longueur, quels deux quadrilatères peut-on former ?',
        'Un carré ou un losange', ['Un rectangle ou un trapèze', 'Un parallélogramme quelconque ou un trapèze', 'Un trapèze ou un cerf-volant'],
        'Quatre côtés égaux forment toujours un losange ; si l\'on règle les 4 angles à 90°, on obtient un carré !', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 同時滿足「長方形」和「菱形」條件的圖形（溫氏圖交集！）
      return H.mkQ(2, 'Un quadrilatère qui est à la fois un « rectangle » et un « losange » est forcément quelle figure ?',
        'Carré', ['Un parallélogramme quelconque', 'Un trapèze', 'Un cerf-volant'],
        'Rectangle (4 angles droits) ∩ Losange (4 côtés égaux) = Carré ! C\'est un classique du diagramme de Venn.',
        { mode: 'mc', trap: 'Intersection du rectangle et du losange : le carré' });
    },
    function () { // T14 [陷阱] 多項分類（全對才給分）：以下哪些必屬平行四邊形？
      return H.mkQ(2, 'Parmi ces 5 figures : « carré, rectangle, losange, trapèze, cerf-volant », lesquelles sont « toujours » des parallélogrammes ? (Tout juste requis)',
        'Carré, rectangle, losange',
        ['Seulement carré et rectangle', 'Carré, rectangle, losange, trapèze', 'Rectangle, losange, cerf-volant'],
        'Le carré, le rectangle et le losange ont tous « deux paires de côtés opposés parallèles », ce sont donc des parallélogrammes ; le trapèze n\'en a qu\'une et le cerf-volant généralement aucune.',
        { mode: 'mc', trap: 'Inclusion dans l\'ensemble des quadrilatères' });
    },
    function () { // T15 [陷阱] 「四條邊相等的四邊形一定是正方形」辨偽
      return H.mkQ(2, 'Cette affirmation est-elle vraie : « Un quadrilatère ayant 4 côtés de même longueur est forcément un carré. » ?',
        'Faux, ce peut aussi être un losange quelconque (sans angle droit)',
        ['Vrai, seul le carré a 4 côtés égaux', 'Faux, c\'est forcément un trapèze', 'Vrai, avec 4 côtés égaux les 4 angles sont forcément droits'],
        'Avoir 4 côtés égaux garantit seulement que c\'est un « losange » ; il faut aussi « 4 angles droits » pour que ce soit un carré !',
        { mode: 'mc', trap: 'Oubli de la condition des angles droits pour identifier un carré' });
    },
    function () { // T16 [陷阱] 活動正方形框架推斜後變成甚麼圖形？
      return H.mkQ(2, 'On incline doucement un cadre articulé en pailles en forme de « carré » (les angles ne font plus 90°). Quel quadrilatère devient-il ?',
        'Losange', ['Rectangle', 'Un trapèze', 'Un cerf-volant'],
        'Une fois incliné, ses 4 côtés restent égaux et ses côtés opposés restent parallèles deux à deux, mais sans angles droits : il devient un « losange » (attention : incliner un rectangle donne un parallélogramme quelconque !).',
        { mode: 'mc', trap: 'Un carré incliné devient un losange (et non un rectangle)' });
    },
    function () { // T17 [陷阱] 兩個完全相同的等邊三角形拼成的四邊形
      return H.mkQ(2, 'On accole deux « triangles équilatéraux » identiques le long d\'un côté. Quel quadrilatère obtient-on forcément ?',
        'Losange', ['Carré', 'Un trapèze', 'Rectangle'],
        'Les 4 côtés extérieurs ont la même longueur que le côté du triangle équilatéral (4 côtés égaux), avec des angles de 60° et 120° : c\'est forcément un losange !',
        { mode: 'mc', trap: 'Deux triangles équilatéraux accolés forment un losange' });
    },
    function () { // T18 [陷阱] 釘板上只有「一個」直角的四邊形能否是長方形或平行四邊形？
      return H.mkQ(2, 'Si un parallélogramme a « un angle droit », comment sont ses trois autres angles ?',
        'Les trois autres angles sont obligatoirement tous des angles droits (formant un rectangle ou un carré)',
        ['Il n\'y aura qu\'un seul angle droit et trois angles obtus', 'Il y aura deux angles droits et deux angles aigus', 'Impossible à déterminer'],
        'Dans un parallélogramme, les angles opposés sont égaux et la somme des angles consécutifs vaut 180°. Dès qu\'un angle mesure 90°, les trois autres mesurent forcément 90° !',
        { mode: 'mc', trap: 'Un parallélogramme ayant un angle de 90° n\'a que des angles droits' });
    },
    function () { // T19 [高階] 用鐵線由菱形改圍長方形求闊（列式應用題）
      var s = H.ri(9, 15), p = 4 * s, L = s + H.ri(3, 6), W = p / 2 - L;
      return H.mkQ(3, '(Problème avec opération) On défait un fil de fer qui formait exactement un carré de ' + s + ' cm en forme de losange est déplié pour former un rectangle de ' + L + ' cm de long. Quelle est la largeur de ce rectangle en cm ?',
        W + ' cm', [(p - L) + ' cm', (p - 2 * L) + ' cm', s + ' cm'],
        'Longueur totale du fil = périmètre du losange = ' + s + ' × 4 = ' + p + ' cm ; largeur du rectangle = ' + p + ' ÷ 2 − ' + L + ' = ' + W + ' cm。',
        { mode: 'word', trap: 'Utiliser les 4 côtés égaux du losange et le périmètre pour trouver la largeur du rectangle' });
    },
    function () { // T20 [高階] 四邊形特徵猜謎（結合對稱軸與包含關係）
      return H.mkQ(3, '(Raisonnement avancé) Devine un quadrilatère : ① Il a deux paires de côtés opposés parallèles ; ② Ses quatre côtés ont la même longueur ; ③ Il possède exactement 2 axes de symétrie. De quel quadrilatère s\'agit-il ?',
        'Losange (non carré)', ['Carré', 'Rectangle', 'Un trapèze'],
        'Le carré a 4 axes de symétrie, ce qui ne respecte pas ③ ; le rectangle n\'a pas 4 côtés égaux, ce qui ne respecte pas ② ; seul un losange ordinaire satisfait les trois conditions !',
        { mode: 'mc', trap: 'Éliminer le carré grâce au nombre d\'axes de symétrie' });
    }
  ];

  // =========================================================================
  // 16. MATH-P4-16-DISSECT：圖形的分割與拼砌（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-16-DISSECT'] = [
    function () { // T01 沿正方形一條對角線剪一刀
      return H.mkQ(1, 'Si l\'on découpe une feuille carrée le long d\'une de ses diagonales, quelles deux figures obtient-on ?',
        'Deux triangles rectangles isocèles', ['Deux triangles équilatéraux', 'Deux rectangles', 'Deux parallélogrammes'],
        'Les côtés adjacents d\'un carré sont égaux et forment un angle droit ; en découpant selon une diagonale, on obtient forcément deux triangles rectangles isocèles identiques.', { mode: 'mc' });
    },
    function () { // T02 沿長方形一條對角線剪一刀
      return H.mkQ(1, 'Si l\'on découpe d\'un coup de ciseaux une feuille rectangulaire (longueur différente de la largeur) le long d\'une diagonale, quelles deux figures obtient-on ?',
        'Deux triangles rectangles identiques', ['Deux triangles rectangles isocèles', 'Deux triangles équilatéraux', 'Deux trapèzes'],
        'Un rectangle a des angles droits mais sa longueur diffère de sa largeur ; le découper le long d\'une diagonale donne donc deux triangles rectangles identiques non isocèles.', { mode: 'mc' });
    },
    function () { // T03 兩個相同直角三角形最多可拼出哪種圖形
      return H.mkQ(1, 'En assemblant deux « triangles rectangles isocèles » identiques, laquelle des figures suivantes est 【impossible】 à obtenir ?',
        'Un trapèze', ['Carré', 'Un grand triangle rectangle isocèle', 'Un parallélogramme'],
        'En joignant les hypoténuses, on obtient un carré ; en joignant les côtés de l\'angle droit, on peut obtenir un grand triangle rectangle isocèle ou un parallélogramme, mais deux triangles ne peuvent pas former un trapèze n\'ayant qu\'une seule paire de côtés parallèles.', { mode: 'mc' });
    },
    function () { // T04 平行四邊形剪一刀（垂直於底）拼成長方形
      return H.mkQ(1, 'Si l\'on découpe un parallélogramme d\'un trait droit le long de sa « hauteur », on obtient un triangle et quelle autre figure ?',
        'Trapèze rectangle', ['Carré', 'Losange', 'Un triangle équilatéral'],
        'En découpant selon la hauteur (sans passer par le sommet opposé), on détache un triangle rectangle à gauche et il reste un trapèze rectangle à droite (si la coupe passe par le sommet opposé, on obtient deux triangles rectangles).', { mode: 'mc' });
    },
    function () { // T05 正方形沿中線對摺剪開
      return H.mkQ(1, 'Si l\'on découpe une feuille carrée le long de la droite reliant les milieux de deux côtés opposés, en quelles deux figures est-elle partagée ?',
        'Deux rectangles identiques', ['Deux carrés', 'Deux triangles', 'Deux losanges'],
        'La largeur est divisée par deux tandis que la longueur reste inchangée : on obtient forcément deux rectangles identiques dont la longueur est le double de la largeur.', { mode: 'mc' });
    },
    function () { // T06 兩個完全相同的梯形必可拼成甚麼？
      return H.mkQ(1, 'En assemblant deux « trapèzes » identiques tête-bêche, quel quadrilatère peut-on obtenir à coup sûr ?',
        'Un parallélogramme', ['Carré', 'Losange', 'Pentagone'],
        'Deux trapèzes identiques assemblés tête-bêche forment toujours un parallélogramme (et même un rectangle s\'il s\'agit de trapèzes rectangles).', { mode: 'mc' });
    },
    function () { // T07 正六邊形由中心分割成多少個等邊三角形
      return H.mkQ(1, 'Si l\'on partage un « hexagone régulier » en reliant son centre à ses 6 sommets, en combien de triangles équilatéraux identiques est-il divisé ?',
        '6', ['3', '4', '8'],
        'Un hexagone régulier se divise depuis son centre en 6 triangles équilatéraux identiques (chaque angle au centre mesure 360° ÷ 6 = 60°).', { mode: 'mc' });
    },
    function () { // T08 一個正方形最少分成幾個小正方形？
      return H.mkQ(1, 'Si l\'on découpe un grand carré en plusieurs petits carrés « exactement de la même taille », combien faut-il en découper au minimum ?',
        '4', ['2 pièces', '3', '6'],
        '2 × 2 = 4 petits carrés identiques (avec 2 ou 3 pièces, on ne peut pas former un carré !).', { mode: 'mc' });
    },
    function () { // T09 兩個相同直角梯形拼成長方形
      return H.mkQ(1, 'En assemblant deux « trapèzes rectangles » identiques tête-bêche le long de leur côté oblique, quelle figure obtient-on à coup sûr ?',
        'Un rectangle (ou un carré)', ['Losange', 'Triangle', 'Pentagone'],
        'Chaque trapèze rectangle possède déjà deux angles droits ; en joignant leurs côtés obliques, les quatre angles deviennent droits, formant obligatoirement un rectangle (ou un carré dans un cas particulier).', { mode: 'mc' });
    },
    function () { // T10 菱形沿兩條對角線剪開
      return H.mkQ(1, 'Si l\'on découpe un losange le long de ses « deux diagonales », combien de triangles obtient-on et de quel type sont-ils ?',
        '4 triangles rectangles identiques', ['4 triangles équilatéraux', '2 triangles isocèles', '4 triangles obtusangles'],
        'Les diagonales d\'un losange sont perpendiculaires et se coupent en leur milieu ; le découpage donne donc forcément 4 triangles rectangles identiques !', { mode: 'mc' });
    },
    function () { // T11 三角形剪一刀平行於底邊
      return H.mkQ(1, 'Si l\'on découpe un triangle en ligne droite parallèlement à sa base, on le divise en un petit triangle et quelle autre figure ?',
        'Un trapèze', ['Un parallélogramme', 'Rectangle', 'Losange'],
        'La ligne de coupe est parallèle à la base ; le quadrilatère du bas n\'a qu\'une seule paire de côtés parallèles, c\'est donc un trapèze !', { mode: 'mc' });
    },
    function () { // T12 七巧板組成（基本認知）
      return H.mkQ(1, 'Quelles figures planes composent un « tangram » traditionnel chinois ?',
        '5 triangles rectangles isocèles, 1 carré et 1 parallélogramme',
        ['4 triangles, 2 carrés et 1 trapèze', '5 triangles équilatéraux, 1 rectangle et 1 losange', '6 triangles et 1 carré'],
        'Un tangram compte 7 pièces au total : 2 grands, 1 moyen et 2 petits triangles rectangles isocèles + 1 carré + 1 parallélogramme.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 三角形剪去一個角，餘下可能是甚麼多邊形？
      return H.mkQ(2, 'Si l\'on découpe « un coin » d\'une feuille triangulaire en ligne droite, combien de côtés au maximum aura la feuille restante (quel polygone est-ce) ?',
        'Quadrilatère (4 côtés)', ['Triangle (3 côtés)', 'Pentagone (5 côtés)', 'Hexagone (6 côtés)'],
        'Couper un coin remplace 1 sommet d\'origine par 2 nouveaux sommets, on passe donc de 3 à 4 côtés (un quadrilatère) ; si la coupe passe par le sommet opposé, cela reste un triangle.',
        { mode: 'mc', trap: 'Couper un coin ajoute un côté supplémentaire' });
    },
    function () { // T14 [陷阱] 長方形剪去一個角，餘下可能是幾邊形？（3／4／5 邊！）
      return H.mkQ(2, 'Si l\'on coupe d\'un trait droit l\'un des coins d\'une feuille rectangulaire, quel polygone ayant le plus grand nombre de côtés peut-on obtenir pour la partie restante ?',
        'Pentagone', ['Triangle', 'Quadrilatère', 'Hexagone'],
        'En coupant un coin entre deux côtés adjacents, on retire 1 sommet aux 4 et on en ajoute 2 : 4 - 1 + 2 = 5 sommets (un pentagone) ! Selon la coupe, on obtient un triangle, un quadrilatère ou un pentagone.',
        { mode: 'mc', trap: 'Couper un rectangle d\'un trait droit donne au maximum un pentagone' });
    },
    function () { // T15 [陷阱] 最少用多少個相同的等邊三角形可拼成一個梯形？
      return H.mkQ(2, 'Combien de « triangles équilatéraux » identiques faut-il au minimum pour assembler un 【trapèze】 sans chevauchement ?',
        '3', ['2 pièces', '4', '6'],
        '2 triangles équilatéraux forment un « losange » (deux paires de côtés parallèles) ; il en faut 3 (pointe en haut, pointe en bas, pointe en haut côte à côte) pour former un trapèze isocèle avec une seule paire de côtés parallèles !',
        { mode: 'mc', trap: '2 forment un losange et non un trapèze, il en faut 3' });
    },
    function () { // T16 [陷阱] 兩個相同長方形拼成正方形的長闊條件
      var w = H.ri(4, 9);
      return H.mkQ(2, 'Pour assembler deux rectangles identiques en un carré, si la largeur de chaque rectangle est de ' + w + ' cm, quelle doit être la longueur de chaque rectangle en cm ?',
        (2 * w) + ' cm', [w + ' cm', (4 * w) + ' cm', (w + 2) + ' cm'],
        'Deux largeurs côte à côte forment le côté du nouveau carré (2 × ' + w + ' = ' + (2 * w) + ' cm), donc la longueur d\'origine doit être exactement le double de la largeur !',
        { mode: 'fill', trap: 'Deux rectangles formant un carré vérifient longueur = 2 × largeur' });
    },
    function () { // T17 [陷阱] 連續剪出最大正方形（輾轉分割！）
      var L = 18, W = 12; // 剪 12x12 -> 餘 12x6 -> 再剪 2 個 6x6！共 3 個正方形
      return H.mkQ(2, 'On dispose d\'une feuille rectangulaire de 18 cm de long sur 12 cm de large. À chaque étape, on découpe dans le papier restant le « plus grand carré possible », jusqu\'à utiliser toute la feuille. Combien de carrés peut-on découper au total ?',
        '3', ['2 pièces', '4', '6'],
        '1re découpe : 1 carré de 12×12 (il reste 12×6) ; 2e et 3e découpes : le morceau de 12×6 donne exactement 2 carrés de 6×6, soit 1 + 2 = 3 carrés au total !',
        { mode: 'fill', trap: 'Suivre étape par étape le découpage du plus grand carré' });
    },
    function () { // T18 [陷阱] 任何四邊形沿一條對角線剪開必得兩個甚麼？
      return H.mkQ(2, 'Si l\'on découpe un trapèze « quelconque » d\'un trait droit le long d\'une diagonale, en quelles deux figures est-il forcément partagé ?',
        'Deux triangles (d\'aires généralement différentes)', ['Deux triangles identiques', 'Un triangle et un parallélogramme', 'Deux petits trapèzes'],
        'Les deux bases d\'un trapèze n\'ont pas la même longueur ; les deux triangles formés par la diagonale ont la même hauteur mais des bases différentes, ce sont donc deux triangles d\'aires inégales !',
        { mode: 'mc', trap: 'Croire à tort que la diagonale d\'un trapèze le partage en deux triangles identiques' });
    },
    function () { // T19 [高階] 用 4 個相同直角三角形拼大正方形（趙爽弦圖留空小正方形）
      var a = 8, b = 6; // 大正方形外邊由？改用經典：4 個長 10 闊 4 長方形圍成回字大正方形！
      var L = H.ri(9, 13), W = H.ri(3, 5);
      var bigS = L + W, holeS = L - W, holeA = holeS * holeS;
      return H.mkQ(3, '(Défi) On dispose 4 rectangles identiques (chacun de dimensions ' + L + ' cm de long et ' + W + ' cm) en forme de moulin à vent pour former un grand carré de côté (' + L + ' + ' + W + ') cm, avec un petit carré vide exactement au centre. Quelle est l\'aire de ce petit carré en cm² ?',
        holeA + ' cm²', [(W * W) + ' cm²', (L * L) + ' cm²', (bigS * bigS - 4 * L * W + 10) + ' cm²'],
        'Côté du petit carré vide au centre = longueur − largeur = ' + L + ' − ' + W + ' = ' + holeS + ' cm, aire = ' + holeS + ' × ' + holeS + ' = ' + holeA + ' cm² (on peut aussi vérifier avec ' + bigS + '² − 4×' + L + '×' + W + ' ).',
        { mode: 'word', trap: 'Dans l\'assemblage en moulin à vent, le côté du carré central vaut longueur moins largeur' });
    },
    function () { // T20 [高階] 拼出全部不重複長方形並求最小周界（面積 24 cm²）
      return H.mkQ(3, '(Défi) On assemble 12 petits carrés de 1 cm de côté pour former un grand rectangle complet (en les utilisant tous). Quel assemblage donne le « périmètre le plus court » ? Quel est ce périmètre minimal en cm ?',
        '3 cm × 4 cm, périmètre 14 cm', ['2 cm × 6 cm, périmètre 16 cm', '1 cm × 12 cm, périmètre 26 cm', '3 cm × 4 cm, périmètre 12 cm'],
        '12 = 1×12 (périmètre 26) = 2×6 (périmètre 16) = 3×4 (périmètre 14) ; plus la forme se rapproche d\'un carré, plus le périmètre est court !',
        { mode: 'mc', trap: 'À aire égale, plus la longueur et la largeur sont proches, plus le périmètre est court' });
    }
  ];

  // =========================================================================
  // 17. MATH-P4-17-SYMMETRY：對稱圖形與對稱軸數量（20 種題型，附純輪廓 SVG！）
  // =========================================================================
  B.P4['MATH-P4-17-SYMMETRY'] = [
    function () { // T01 正方形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Observe le carré ci-contre. Combien d\'axes de symétrie possède-t-il au total ?',
        '4 côtés', ['2 côtés', '1 côté', '8 axes'],
        'Un carré possède un axe horizontal, un axe vertical et deux diagonales, soit 4 axes de symétrie au total.',
        { mode: 'mc', svg: H.SVG4.symShape('square') });
    },
    function () { // T02 長方形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Observe le rectangle ci-contre (longueur différente de la largeur). Combien d\'axes de symétrie possède-t-il au total ?',
        '2 côtés', ['4 côtés', '1 côté', '0'],
        'Un rectangle ne possède que 2 axes de symétrie médians, horizontal et vertical (les diagonales ne se superposent pas au pliage !).',
        { mode: 'mc', svg: H.SVG4.symShape('rect') });
    },
    function () { // T03 等邊三角形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Observe le triangle équilatéral ci-contre. Combien d\'axes de symétrie possède-t-il au total ?',
        '3 côtés', ['1 côté', '2 côtés', '6 axes'],
        'Les trois hauteurs d\'un triangle équilatéral sont toutes des axes de symétrie, soit 3 au total.',
        { mode: 'mc', svg: H.SVG4.symShape('equiTri') });
    },
    function () { // T04 一般等腰三角形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Observe le triangle isocèle ci-contre (non équilatéral). Combien d\'axes de symétrie possède-t-il au total ?',
        '1 côté', ['2 côtés', '3 côtés', '0'],
        'Seule la droite passant par le sommet principal et perpendiculaire au milieu de la base est un axe de symétrie.',
        { mode: 'mc', svg: H.SVG4.symShape('isoTri') });
    },
    function () { // T05 菱形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Observe le losange ci-contre (non carré). Combien d\'axes de symétrie possède-t-il au total ?',
        '2 côtés', ['4 côtés', '1 côté', '0'],
        'Les 2 diagonales du losange sont ses 2 axes de symétrie.',
        { mode: 'mc', svg: H.SVG4.symShape('rhombus') });
    },
    function () { // T06 正五邊形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Observe le pentagone régulier ci-contre. Combien d\'axes de symétrie possède-t-il au total ?',
        '5 axes', ['1 côté', '2 côtés', '10 axes'],
        'Un polygone régulier à n côtés possède toujours n axes de symétrie ; un pentagone régulier en a donc 5.',
        { mode: 'mc', svg: H.SVG4.symShape('regPent') });
    },
    function () { // T07 正六邊形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Observe l\'hexagone régulier ci-contre. Combien d\'axes de symétrie possède-t-il au total ?',
        '6 axes', ['3 côtés', '2 côtés', '12 axes'],
        'Un hexagone régulier possède 3 droites reliant les sommets opposés + 3 droites reliant les milieux des côtés opposés = 6 axes de symétrie.',
        { mode: 'mc', svg: H.SVG4.symShape('regHex') });
    },
    function () { // T08 圓形的對稱軸數量
      return H.mkQ(1, 'Combien d\'axes de symétrie un cercle possède-t-il au total ?',
        'Une infinité', ['1 côté', '2 côtés', '4 côtés'],
        'Toute droite passant par le centre du cercle (portant un diamètre) est un axe de symétrie du cercle ; il y en a donc une infinité !', { mode: 'mc' });
    },
    function () { // T09 大寫英文字母軸對稱判別
      var good = H.pick(['A', 'M', 'T', 'U', 'V', 'W', 'Y']);
      return H.mkQ(1, 'Lequel des caractères suivants (en lettres majuscules d\'imprimerie standard) est une « figure à symétrie axiale » ?',
        good, ['F', 'N', 'Z'],
        'La lettre ' + good + ' se superpose exactement lorsqu\'on le plie selon sa médiane verticale ; F, N et Z n\'ont aucun axe de symétrie (N et Z n\'ont qu\'une symétrie de rotation).', { mode: 'mc' });
    },
    function () { // T10 漢字軸對稱判別
      var good = H.pick(['中', '田', '木', '王', 'jours', '大', 'Dim']);
      return H.mkQ(1, 'Lequel des caractères chinois suivants (en police d\'imprimerie symétrique) est une figure à symétrie axiale ?',
        good, ['水', '心', '少'],
        '"' + good + ' » se superpose exactement de gauche à droite en le pliant selon sa médiane verticale ; c\'est un caractère à symétrie axiale.', { mode: 'mc' });
    },
    function () { // T11 半圓形的對稱軸數量
      return H.mkQ(1, 'Combien d\'axes de symétrie un « demi-cercle » possède-t-il au total ?',
        '1 côté', ['2 côtés', '0', 'Une infinité'],
        'Seule la médiatrice du diamètre est un axe de symétrie du demi-cercle (ne pas confondre avec le cercle qui en a une infinité !).', { mode: 'mc' });
    },
    function () { // T12 等腰梯形的對稱軸數量
      return H.mkQ(1, 'Combien d\'axes de symétrie un « trapèze isocèle » possède-t-il au total ?',
        '1 côté', ['2 côtés', '0', '4 côtés'],
        'Un trapèze isocèle ne possède que l\'axe de symétrie vertical reliant le milieu de la petite base au milieu de la grande base.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 一般平行四邊形不是軸對稱圖形！（頭號香港必考大伏！附 SVG）
      return H.mkQ(2, 'Observe le parallélogramme quelconque ci-contre (côtés non tous égaux, sans angle droit). Combien d\'axes de symétrie possède-t-il au total ? (Piège très fréquent !)',
        '0 axe (ce n\'est pas une figure à symétrie axiale)', ['2 côtés', '1 côté', '4 côtés'],
        'Un parallélogramme quelconque ne se superpose jamais exactement lorsqu\'on le plie selon n\'importe quelle droite ! Il a 0 axe de symétrie (ne pas confondre avec la symétrie de rotation ou le rectangle !).',
        { mode: 'mc', svg: H.SVG4.symShape('para'), trap: 'Croire à tort que le parallélogramme a 2 axes de symétrie' });
    },
    function () { // T14 [陷阱] 長方形的對角線是不是對稱軸？
      return H.mkQ(2, 'Léo dit : « La diagonale d\'un rectangle le partage en deux triangles identiques, donc la diagonale est aussi un axe de symétrie du rectangle. » Son affirmation est-elle correcte ?',
        'Faux, après pliage le long de la diagonale, les deux triangles ne se superposent pas exactement',
        ['Vrai, car les deux moitiés ont la même aire', 'Vrai, le rectangle possède 4 axes de symétrie au total', 'Faux, le rectangle n\'a qu\'un seul axe de symétrie'],
        'Avoir la même aire ne veut pas dire se superposer au pliage ! Lorsqu\'on plie un rectangle le long d\'une diagonale, les sommets ne coïncident pas ; la diagonale n\'est donc « pas » un axe de symétrie (contrairement au carré).',
        { mode: 'mc', trap: 'Confondre la diagonale du rectangle avec un axe de symétrie' });
    },
    function () { // T15 [陷阱] 哪些字母同時有「2 條」對稱軸（橫＋直）？
      var good = H.pick(['H', 'I', 'O', 'X']);
      return H.mkQ(2, 'Parmi les lettres majuscules d\'imprimerie suivantes, laquelle possède à la fois un axe de symétrie horizontal et un axe de symétrie vertical (« 2 axes ») ?',
        good, ['A', 'E', 'S'],
        'La lettre ' + good + ' se superpose parfaitement en la pliant de haut en bas et de gauche à droite (2 axes de symétrie) ; A et E n\'en ont que 1, et S en a 0 !',
        { mode: 'mc', trap: 'S, N et Z sont souvent confondus avec des figures à symétrie axiale' });
    },
    function () { // T16 [陷阱] 鏡子／對摺剪紙還原圖形
      return H.mkQ(2, 'On plie une feuille carrée « en deux 1 fois », on découpe un demi-cercle sur le bord du pli, puis on déplie complètement la feuille. Quelle forme aura le trou au milieu ?',
        'Cercle', ['Demi-cercle', 'Carré', 'Triangle'],
        'Après avoir déplié le pliage en deux, les deux demi-cercles se rejoignent symétriquement le long du pli pour former un cercle complet !',
        { mode: 'mc', trap: 'Pliage, découpage et reconstitution par symétrie' });
    },
    function () { // T17 [陷阱] 四邊形依對稱軸數目由多至少排序（全對才給分）
      return H.mkQ(2, 'Range les figures « parallélogramme quelconque, carré, trapèze isocèle, rectangle » du PLUS GRAND au PLUS PETIT nombre d\'axes de symétrie (tout juste requis) :',
        'Carré > Rectangle > Trapèze isocèle > Parallélogramme quelconque',
        ['Carré > Rectangle > Parallélogramme quelconque > Trapèze isocèle',
         'Carré > Trapèze isocèle > Rectangle > Parallélogramme quelconque',
         'Rectangle > Carré > Trapèze isocèle > Parallélogramme quelconque'],
        'Nombre d\'axes de symétrie : carré (4) > rectangle (2) > trapèze isocèle (1) > parallélogramme quelconque (0).',
        { mode: 'mc', trap: 'Classement des quadrilatères selon le nombre d\'axes de symétrie (parallélogramme = 0)' });
    },
    function () { // T18 [陷阱] 軸對稱性質：對應點到對稱軸距離相等
      var d = H.ri(3, 9);
      return H.mkQ(2, 'Dans une figure symétrique par rapport à un axe, le point A et le point B sont symétriques. Si la distance perpendiculaire du point A à l\'axe de symétrie est de ' + d + ' cm, quelle est la distance entre le point A et le point B (en cm) ?',
        (2 * d) + ' cm', [d + ' cm', (d / 2) + ' cm', (d + 2) + ' cm'],
        'Les deux points symétriques sont de part et d\'autre de l\'axe à égale distance, donc la distance AB = ' + d + ' + ' + d + ' = ' + (2 * d) + ' cm!',
        { mode: 'fill', trap: 'La distance entre deux points symétriques est le double de la distance à l\'axe' });
    },
    function () { // T19 [高階] 對摺兩次剪洞（展開有幾個洞？）
      return H.mkQ(3, '(Défi) On plie une feuille carrée de gauche à droite, puis de haut en bas (deux pliages au total), puis on découpe un petit triangle au « coin sans pli ». Une fois la feuille complètement dépliée, qu\'observe-t-on ?',
        'Il manque un petit triangle à chacun des quatre coins extérieurs (cela forme un octogone)',
        ['Un trou en forme de losange apparaît au centre', 'Il manque un triangle à seulement deux coins', 'Quatre petits trous apparaissent au centre'],
        'Le coin sans pli correspond aux « quatre coins extérieurs » du grand carré déplié, donc les quatre coins sont coupés ; il faudrait couper à « l\'intersection des deux plis (l\'angle central) » pour former un trou en losange au centre !',
        { mode: 'mc', trap: 'Double pliage : découper un coin extérieur vs découper le coin central' });
    },
    function () { // T20 [高階] 軸對稱圖形周界推算（只給一半邊長，列式應用題）
      var top = H.ri(6, 10), side = H.ri(8, 12), bot = H.ri(10, 14);
      // 沿垂直對稱軸畫出左半邊（不含對稱軸線本身）：上橫 top/2、左斜 side、下橫 bot/2 -> 完整周界 = top + bot + 2*side
      var halfPerimEdge = top + side + bot; // 左半邊外圍三段（假設 top, bot 是半邊長）
      var fullP = 2 * halfPerimEdge;
      return H.mkQ(3, '(Problème) Un hexagone symétrique est partagé en deux moitiés égales par un axe de symétrie vertical. Les trois côtés extérieurs de la moitié gauche (sans compter l\'axe de symétrie) mesurent respectivement ' + top + ' cm, ' + side + ' cm et ' + bot + ' cm. Quel est le périmètre total de la figure symétrique complète (en cm) ?',
        fullP + ' cm', [halfPerimEdge + ' cm', (fullP + 2 * side) + ' cm', (halfPerimEdge + side) + ' cm'],
        'Les côtés gauche et droit sont parfaitement symétriques, donc la longueur extérieure droite égale la gauche : (' + top + ' + ' + side + ' + ' + bot + ') × 2 = ' + halfPerimEdge + ' × 2 = ' + fullP + ' cm。',
        { mode: 'word', trap: 'L\'axe de symétrie est à l\'intérieur et ne compte pas dans le périmètre total' });
    }
  ];

  // =========================================================================
  // 18. MATH-P4-18-BAR2：棒形圖（二）：一格代表 10/50/100 與四捨五入（20 種題型）
  // =========================================================================
  function genBigBar(step) {
    var cats = H.pickN(['livre d\'histoires', 'Bandes dessinées', 'Livres scientifiques', 'Encyclopédies', 'Livres d\'histoire'], 4);
    var mults = H.shuffle([2, 3, 4, 5]);
    var vals = mults.map(function (m) { return m * step; });
    var yMax = step * 6;
    return { cats: cats, vals: vals, yMax: yMax, step: step, svg: H.SVG4.barBig(cats, vals, yMax, step, 'Nombre de livres') };
  }

  B.P4['MATH-P4-18-BAR2'] = [
    function () { // T01 讀取一格代表 10 的棒形圖數值（SVG）
      var b = genBigBar(10), idx = H.ri(0, 3);
      return H.mkQ(1, 'D\'après le diagramme en barres ci-contre, combien la bibliothèque possède-t-elle de « ' + b.cats[idx] + ' » ?',
        b.vals[idx] + ' livre(s)', [(b.vals[idx] / 10) + ' livre(s)', (b.vals[idx] + 10) + ' livre(s)', (b.vals[idx] - 10) + ' livre(s)'],
        'Chaque graduation de l\'axe vertical représente 10 livres, ' + b.cats[idx] + ' compte ' + (b.vals[idx] / 10) + ' graduations = ' + b.vals[idx] + ' livre(s).',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T02 讀取一格代表 50 的棒形圖數值（SVG）
      var b = genBigBar(50), idx = H.ri(0, 3);
      return H.mkQ(1, 'D\'après le diagramme en barres ci-contre, chaque graduation de l\'axe vertical représente 50 livres. Combien y a-t-il de « ' + b.cats[idx] + ' » ?',
        b.vals[idx] + ' livre(s)', [(b.vals[idx] / 50) + ' livre(s)', (b.vals[idx] + 50) + ' livre(s)', (b.vals[idx] / 5) + ' livre(s)'],
        b.cats[idx] + ' Aligné sur l\'axe vertical à ' + b.vals[idx] + ' livre(s).',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T03 讀取一格代表 100 的棒形圖數值（SVG）
      var b = genBigBar(100), idx = H.ri(0, 3);
      return H.mkQ(1, 'D\'après le diagramme en barres ci-contre, combien y a-t-il de « ' + b.cats[idx] + ' » ?',
        b.vals[idx] + ' livre(s)', [(b.vals[idx] / 100) + ' livre(s)', (b.vals[idx] / 10) + ' livre(s)', (b.vals[idx] + 100) + ' livre(s)'],
        'Chaque graduation de l\'axe vertical représente 100 livres, donc cela fait ' + b.vals[idx] + ' livre(s).',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T04 判斷縱軸每 1 格代表多少（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      return H.mkQ(1, 'Observe le diagramme en barres ci-contre : combien de livres représente « 1 grande graduation » de l\'axe vertical ?',
        step + ' livre(s)', [(step * 2) + ' livre(s)', (step / 2) + ' livre(s)', (step * 5) + ' livre(s)'],
        'Sur l\'axe vertical, de 0 à la première graduation, la valeur est ' + step + '; chaque graduation représente donc ' + step + ' livre(s).',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T05 找出最多與最少之差（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      var mx = Math.max.apply(null, b.vals), mn = Math.min.apply(null, b.vals), diff = mx - mn;
      return H.mkQ(1, 'D\'après le graphique ci-contre, quelle est la différence entre la catégorie ayant le PLUS de livres et celle ayant le MOINS de livres ?',
        diff + ' livre(s)', [(mx + mn) + ' livre(s)', mx + ' livre(s)', (diff / step) + ' livre(s)'],
        'Maximum ' + mx + ' livres - minimum ' + mn + ' livres = ' + diff + ' livre(s).',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T06 計算四種圖書總數（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      var sum = b.vals.reduce(function (a, c) { return a + c; }, 0);
      return H.mkQ(1, 'D\'après le graphique ci-contre, combien y a-t-il de livres AU TOTAL pour ces quatre catégories ?',
        sum + ' livre(s)', [(sum - b.vals[0]) + ' livre(s)', (sum + step) + ' livre(s)', (sum / step) + ' livre(s)'],
        'Total = ' + b.vals.join(' + ') + ' = ' + sum + ' livre(s).',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T07 四捨五入至十位（為一格代表 10 作歸納）
      var n = H.pick([124, 136, 247, 353, 468, 572]);
      var ans = Math.round(n / 10) * 10;
      return H.mkQ(1, 'Avant de construire un diagramme en barres où « 1 graduation vaut 10 », arrondis la donnée « ' + n + ' » à la DIZAINE près. Quel est le résultat ?',
        String(ans), [String(ans + 10), String(ans - 10), String(Math.round(n / 100) * 100)],
        'On regarde le chiffre des unités pour arrondir à la dizaine près : ' + n + ' ≈ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 四捨五入至百位（為一格代表 100 作歸納）
      var n = H.pick([348, 352, 629, 764, 845, 951]);
      var ans = Math.round(n / 100) * 100;
      return H.mkQ(1, 'Avant de construire un diagramme en barres où « 1 graduation vaut 100 », arrondis la donnée « ' + n + ' » à la CENTAINE près. Quel est le résultat ?',
        String(ans), [String(ans === Math.floor(n / 100) * 100 ? ans + 100 : ans - 100), String(Math.round(n / 10) * 10), String(ans + 200)],
        'On regarde le chiffre des dizaines (5 ou plus : on arrondit au supérieur ; moins de 5 : on arrondit à l\'inférieur) : ' + n + ' ≈ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 某數據佔多少格（一格代表 50 或 100）
      var step = H.pick([50, 100]), grids = H.ri(4, 9), val = step * grids;
      return H.mkQ(1, 'Dans un diagramme en barres où « 1 graduation représente ' + step + ' personnes », pour représenter ' + val + ' personnes, de combien de carreaux de haut doit-on dessiner la barre ?',
        grids + ' intervalles', [(grids * 2) + ' intervalles', (grids + 1) + ' intervalles', (val / 10) + ' intervalles'],
        val + ' ÷ ' + step + ' = ' + grids + ' intervalles.', { mode: 'fill' });
    },
    function () { // T10 兩指定類別合共（SVG）
      var b = genBigBar(50);
      var sum = b.vals[0] + b.vals[2];
      return H.mkQ(1, 'D\'après le graphique ci-contre, combien y a-t-il de « ' + b.cats[0] + ' » et « ' + b.cats[2] + ' » au total ?',
        sum + ' livre(s)', [Math.abs(b.vals[0] - b.vals[2]) + ' livre(s)', (sum + 50) + ' livre(s)', (b.vals[1] + b.vals[3]) + ' livre(s)'],
        b.vals[0] + ' + ' + b.vals[2] + ' = ' + sum + ' livre(s).',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T11 選擇合適的縱軸單位（一格代表 10 / 50 / 100）
      return H.mkQ(1, 'Si quatre données sont 280, 420, 590 et 710, et que l\'axe vertical du diagramme en barres ne comporte que 8 graduations en hauteur, quelle échelle convient le mieux ?',
        '1 graduation vaut 100', ['1 graduation vaut 10', '1 graduation vaut 20', '1 graduation vaut 50'],
        'La plus grande donnée est 710 ; 8 graduations doivent atteindre au moins 800 : 8 × 100 = 800 (avec 1 graduation = 50, on n\'atteint que 400, ce qui ne suffit pas !).', { mode: 'mc' });
    },
    function () { // T12 棒形圖倍數比較（甲是乙的幾倍，SVG）
      var cats = ['lundi', 'mardi', 'mercredi', 'jeudi'];
      var vals = [100, 300, 200, 400];
      return H.mkQ(1, 'D\'après le diagramme en barres des visiteurs ci-contre, le nombre de visiteurs jeudi est combien de fois celui de lundi ?',
        '4 fois', ['3 fois', '2 fois', '300 fois'],
        'Jeudi 400 visiteurs ÷ lundi 100 visiteurs = 4 fois.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 500, 100, 'Effectif') });
    },
    function () { // T13 [陷阱] 半格讀數（一格代表 50 → 半格 ＝ 25；一格代表 100 → 半格 ＝ 50！SVG）
      var cats = ['pomme', 'orange', 'poire', 'raisin'];
      var vals = [150, 250, 200, 350];
      var idx = H.pick([0, 1, 3]);
      return H.mkQ(2, 'D\'après le graphique ci-contre (1 grande graduation de l\'axe vertical vaut 100), la barre pour « ' + cats[idx] + ' » arrive exactement à mi-chemin entre deux lignes (une demi-graduation). Combien cela représente-t-il ?',
        vals[idx] + ' pommes', [(vals[idx] - 45) + ' pommes', (vals[idx] + 50) + ' pommes', (vals[idx] - 50) + ' pommes'],
        '1 graduation vaut 100, donc une « demi-graduation » représente 50 (et non 5 !), ' + cats[idx] + ' suivant au ' + vals[idx] + ' pommes.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 400, 100, 'Quantité'), trap: 'Lire à tort une demi-graduation d\'une grande échelle comme 5 ou 0.5' });
    },
    function () { // T14 [陷阱] 湊整至最接近的五十（一格代表 50 之四捨五入！）
      var pack = H.pick([
        [178, '200', '150', '180', '100'],
        [223, '200', '250', '220', '300'],
        [336, '350', '300', '340', '400'],
        [462, '450', '500', '460', '400']
      ]);
      return H.mkQ(2, 'Pour construire un diagramme en barres où « 1 graduation vaut 50 », arrondis la donnée « ' + pack[0] + ' » à la CINQUANTAINE la plus proche. Quelle valeur faut-il tracer ?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Compare la distance de ' + pack[0] + ' aux deux multiples de 50 voisins : le plus proche est ' + pack[1] + '。',
        { mode: 'mc', trap: 'Arrondir au multiple de 50 (et non à la dizaine / centaine)' });
    },
    function () { // T15 [陷阱] 四捨五入「連續進位」陷阱（如 296 取十位 ＝ 300！）
      var n = H.pick([296, 398, 495, 597]);
      var ans = Math.round(n / 10) * 10;
      return H.mkQ(2, 'Arrondis la donnée « ' + n + ' » à la DIZAINE près. Quel est le résultat ? (Attention aux retenues en cascade !)',
        String(ans), [String(ans - 10), String(ans - 100), String(ans + 10)],
        'Les unités >= 5 donnent une retenue de 1 aux dizaines ; aux dizaines, 9 + 1 = 10 donne encore une retenue de 1 aux centaines, soit ' + ans + '!',
        { mode: 'fill', trap: 'Retenue en cascade sur un 9 lors de l\'arrondi' });
    },
    function () { // T16 [陷阱] 橫向棒形圖／縱軸數值問「佔總數幾分之幾（約至最簡）」（SVG）
      var cats = ['minibus', 'bus', 'Métro', 'À pied'];
      var vals = [50, 150, 200, 100]; // 總數 = 500
      return H.mkQ(2, 'Le diagramme en barres ci-contre montre les moyens de transport des élèves pour venir à l\'école. Quelle fraction du total des élèves interrogés prend le « métro » ? (Simplifie en fraction irréductible.)',
        '2/5', ['1/2', '3/10', '2/3'],
        'Total = 50 + 150 + 200 + 100 = 500 élèves ; métro : 200 élèves, soit 200/500 = 2/5.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 250, 50, 'Effectif'), trap: 'Oublier de calculer le total avant de simplifier la fraction après lecture du graphique' });
    },
    function () { // T17 [陷阱] 已知四項總數與圖中三項，反推漏畫的第四項（SVG）
      var cats = ['Classe A', 'Classe B', 'Classe C'];
      var v = [H.pick([100, 150]), H.pick([200, 250]), H.pick([150, 200])];
      var dVal = H.pick([100, 150, 200]);
      var tot = v[0] + v[1] + v[2] + dVal;
      return H.mkQ(2, 'Le graphique ci-contre montre les montants récoltés par les classes CM1 A, B et C. Sachant que les quatre classes A, B, C et D ont récolté au total ' + tot + ' $. Quelle somme (en $) la classe D, manquante sur le graphique, a-t-elle récoltée ?',
        dVal + ' €', [(tot - v[0] - v[1]) + ' €', (dVal + 50) + ' €', (v[0] + v[1] + v[2]) + ' €'],
        'Total des classes A, B et C = ' + v.join(' + ') + ' = ' + (v[0] + v[1] + v[2]) + ' $ ; classe D = ' + tot + ' − ' + (v[0] + v[1] + v[2]) + ' = ' + dVal + ' €.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, v, 300, 50, 'Montant ($)'), trap: 'Déduire la valeur d\'une barre manquante' });
    },
    function () { // T18 [陷阱] 問「少於某數的項目合共多少」（條件篩選，SVG）
      var cats = ['Janvier', 'Février', 'Mars', 'Avril'];
      var vals = [150, 300, 200, 350];
      return H.mkQ(2, 'D\'après le graphique ci-contre, combien d\'articles ont été vendus AU TOTAL pendant les mois où les ventes sont INFÉRIEURES À 250 articles ?',
        '350 articles', ['650 articles', '1000 articles', '200 articles'],
        'Les mois à moins de 250 articles sont janvier (150) et mars (200), soit au total 150 + 200 = 350 articles.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 400, 100, 'Nombre d\'articles'), trap: 'Filtrer selon la condition et n\'additionner que les mois correspondants' });
    },
    function () { // T19 [高階] 棒形圖結合單價求總營業額（列式應用題，SVG）
      var cats = ['chocolat', 'la fraise', 'Matcha', 'Vanille'];
      var vals = [200, 150, 100, 250]; // 總數 700
      var price = H.pick([8, 12, 15]), tot = 700 * price;
      return H.mkQ(3, '(Problème avec calcul) Le graphique ci-contre montre le nombre de pots de quatre parfums de glace vendus en une semaine, chacun vendu ' + price + ' $. Quelle est la recette totale (en $) des glaces vendues cette semaine ?',
        tot.toLocaleString('en-US') + ' €',
        [(250 * price).toLocaleString('en-US') + ' €', (700 + price) + ' €', ((700 - 100) * price).toLocaleString('en-US') + ' €'],
        'Total des pots = 200 + 150 + 100 + 250 = 700 pots ; recette totale = 700 × ' + price + ' = ' + tot.toLocaleString('en-US') + ' €.',
        { mode: 'word', svg: H.SVG4.barBig(cats, vals, 300, 50, 'Nombre de pots'), trap: 'Lire les grands nombres du diagramme puis multiplier par le prix unitaire' });
    },
    function () { // T20 [高階] 四捨五入誤差分析（原數可能的最大與最小值）
      var r = H.pick([300, 400, 500, 600]);
      var maxOrig = r + 49, minOrig = r - 50;
      return H.mkQ(3, '(Défi) Après avoir arrondi le nombre de visiteurs d\'une école à la CENTAINE près, on obtient sur le diagramme en barres ' + r + ' personnes. Quel peut être le nombre réel « maximum » et « minimum » de visiteurs ?',
        'Maximum ' + maxOrig + ' personnes, minimum ' + minOrig + ' personnes',
        ['Maximum ' + (r + 50) + ' personnes, minimum ' + (r - 50) + ' personnes',
         'Maximum ' + (r + 40) + ' personnes, minimum ' + (r - 40) + ' personnes',
         'Maximum ' + (r + 49) + ' personnes, minimum ' + (r - 49) + ' personnes'],
        'Pour arrondir à la centaine, on regarde les dizaines : le minimum est ' + minOrig + ' (5 aux dizaines s\'arrondit à ' + r + ') ; le maximum est ' + maxOrig + ' (4 aux dizaines s\'arrondit à ' + r + ', et non ' + (r + 50) + '!)。',
        { mode: 'mc', trap: 'Retrouver les bornes d\'un arrondi (+49 / -50)' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
