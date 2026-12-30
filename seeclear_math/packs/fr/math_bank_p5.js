(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['fr']=r.LM_MATH_BANKS_BY_LANG['fr']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 5 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
        '<text x="108" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Base ' + base + ' ' + u + '</text>' +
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
          '<text x="88" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Base ' + base + ' ' + u + '</text>' +
          '<text x="196" y="64" font-size="11.5" font-weight="800" fill="#DC2626">' + h + ' ' + u + '</text>' +
          (slant ? '<text x="98" y="54" font-size="11" font-weight="700" fill="#475569">' + slant + ' ' + u + '</text>' : '') +
        '</svg>';
      }
      return '<svg viewBox="0 0 240 120" width="225" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="116,22 204,96 36,96" fill="#DCFCE7" stroke="#1E293B" stroke-width="2"/>' +
        '<line x1="116" y1="22" x2="116" y2="96" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4,3"/>' +
        '<rect x="116" y="86" width="10" height="10" fill="none" stroke="#DC2626" stroke-width="1.4"/>' +
        '<text x="120" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Base ' + base + ' ' + u + '</text>' +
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
        '<text x="126" y="19" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Petite base ' + top + ' ' + u + '</text>' +
        '<text x="126" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Grande base ' + bot + ' ' + u + '</text>' +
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
        '<text x="117" y="115" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">Longueur ' + L + ' ' + u + '</text>' +
        '<text x="200" y="96" font-size="11.5" font-weight="800" fill="#0369A1">Largeur ' + W + ' ' + u + '</text>' +
        '<text x="56" y="73" text-anchor="end" font-size="11.5" font-weight="800" fill="#047857">Hauteur ' + Hh + ' ' + u + '</text>' +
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
        [0, 'Nord'], [45, 'Nord-Est'], [90, 'Est'], [135, 'Sud-Est'],
        [180, 'Sud'], [225, 'Sud-Ouest'], [270, 'Ouest'], [315, 'Nord-Ouest']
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
        '<text x="' + x0 + '" y="16" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Effectif') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['fr'];
  B.P5 = B.P5 || {};

  // =========================================================================
  // 01. MATH-P5-01-LARGENUM：多位數與大數估算（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-01-LARGENUM'] = [
    function () { // T01 中國數字讀數（百萬位）
      var pack = H.pick([
        ['3 405 200', 'trois millions quatre cent cinq mille deux cents', 'trois millions quatre cent cinquante mille deux cents', 'trente-quatre millions cinquante mille deux cents', 'trois millions quatre cent zéro cinq mille deux cents'],
        ['6 080 500', 'six millions quatre-vingt mille cinq cents', 'six millions huit cent mille cinq cents', 'soixante millions huit cent mille cinq cents', 'six millions quatre-vingt-cinq mille'],
        ['8 500 040', 'huit millions cinq cent mille quarante', 'huit millions cinquante mille quarante', 'huit millions cinq cent mille quatre cents', 'quatre-vingt-cinq millions quarante']
      ]);
      return H.mkQ(1, 'Écris le grand nombre « ' + pack[0] + ' » en toutes lettres :',
        pack[1], [pack[2], pack[3], pack[4]], 'Selon le regroupement par tranches de quatre chiffres de Hong Kong (classe des dix-mille et classe des unités), des 0 consécutifs au milieu d\'une tranche se lisent une seule fois « zéro », et les 0 en fin de tranche ne se lisent pas.', { mode: 'mc' });
    },
    function () { // T02 中國數字寫作阿剌伯數字（千萬級）
      var pack = H.pick([
        ['vingt millions cinq cent mille trois cents', '20 500 300', '20 050 300', '25 000 300', '2 050 300'],
        ['quarante-trois millions soixante-dix', '43 000 070', '43 000 700', '40 300 070', '4 300 070'],
        ['soixante-dix millions quatre-vingt-quatre mille', '70 084 000', '70 804 000', '7 008 400', '70 080 400']
      ]);
      return H.mkQ(1, 'Écris « ' + pack[0] + ' » en chiffres arabes :',
        pack[1], [pack[2], pack[3], pack[4]], 'Écris d\'abord la classe des dix-mille, puis complète les 4 chiffres de la classe des unités (avec des 0 si besoin), ce qui donne ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 指出指定數字的數位（百萬位 / 十萬位 / 千萬位）
      var d = H.ri(2, 9);
      var num = d + ' 045 618';
      return H.mkQ(1, 'Parmi les quatre nombres « ' + num + ' », le chiffre « ' + d + ' » correspond à quel rang ?',
        'Unités de millions', ['Centaines de mille', 'Dizaines de millions', 'dizaines de mille'],
        'Le 7e chiffre en partant de la droite est le rang des unités de millions, donc ' + d + ' représente ' + d + ' 000 000。', { mode: 'fill' });
    },
    function () { // T04 指出指定數字所代表的數值
      var d = H.ri(3, 8);
      var num = '1' + d + ' 402 900';
      return H.mkQ(1, 'Parmi les quatre nombres « ' + num + ' », quelle est la valeur représentée par le chiffre « ' + d + ' » représente quelle valeur ?',
        d + ' 000 000', [d + '00 000', d + '0 000', d + '0 000 000'],
        d + ' est au rang des unités de millions et représente ' + d + ' 000 000(' + d + ' millions).', { mode: 'mc' });
    },
    function () { // T05 四捨五入取約數至「萬位」
      var m = H.ri(23, 86), th = H.pick([6, 7, 8, 9]);
      var num = m * 10000 + th * 1000 + H.ri(100, 899);
      var ans = (m + 1) * 10000;
      return H.mkQ(1, 'Décompose ' + num.toLocaleString('en-US') + ' arrondi à la dizaine de mille près :',
        ans.toLocaleString('en-US'), [(m * 10000).toLocaleString('en-US'), ((m + 1) * 1000).toLocaleString('en-US'), ((m + 10) * 10000).toLocaleString('en-US')],
        'Pour arrondir à la dizaine de mille, on regarde le chiffre des milliers « ' + th + ' » (≥ 5, on arrondit au supérieur) : on ajoute 1 aux dizaines de mille et on complète par des 0, ce qui donne ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T06 四捨五入取約數至「十萬位」（捨去情況）
      var hm = H.ri(14, 78), tm = H.pick([1, 2, 3, 4]);
      var num = hm * 100000 + tm * 10000 + H.ri(1200, 8900);
      var ans = hm * 100000;
      return H.mkQ(1, 'Décompose ' + num.toLocaleString('en-US') + ' arrondi à la centaine de mille près :',
        ans.toLocaleString('en-US'), [((hm + 1) * 100000).toLocaleString('en-US'), (hm * 10000).toLocaleString('en-US'), (num - tm * 10000).toLocaleString('en-US')],
        'On regarde le chiffre des dizaines de mille « ' + tm + ' » (< 5, on arrondit à l\'inférieur) : le chiffre des centaines de mille reste inchangé et les cinq derniers chiffres deviennent des 0, ce qui donne ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T07 四捨五入取約數至「百萬位」
      var mm = H.ri(2, 8), hm = H.pick([5, 6, 7, 8, 9]);
      var num = mm * 1000000 + hm * 100000 + H.ri(10000, 89000);
      var ans = (mm + 1) * 1000000;
      return H.mkQ(1, 'Une année, le nombre total de visiteurs à Hong Kong était de ' + num.toLocaleString('en-US') + ' visiteurs. Quel est ce nombre arrondi au million près ?',
        ans.toLocaleString('en-US'), [(mm * 1000000).toLocaleString('en-US'), ((mm + 1) * 100000).toLocaleString('en-US'), ((mm + 2) * 1000000).toLocaleString('en-US')],
        'On regarde le chiffre des centaines de mille ' + hm + ' ≥ 5, on ajoute 1 aux millions pour obtenir ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T08 以「萬」為單位改寫整萬數
      var w = H.ri(125, 680);
      return H.mkQ(1, 'Décompose ' + (w * 10000).toLocaleString('en-US') + ' exprimé en dizaines de mille :',
        w + ' dizaines de mille', [(w * 10) + ' dizaines de mille', H.fmt(w / 10, 1) + ' dizaines de mille', (w * 100) + ' dizaines de mille'],
        'En retirant les 4 derniers 0, on obtient le nombre en dizaines de mille : ' + w + ' dizaines de mille.', { mode: 'fill' });
    },
    function () { // T09 以「億」為單位認識 9 位數
      var yi = H.ri(2, 9);
      return H.mkQ(1, 'À combien de dizaines de mille équivaut cent millions (1 yi) ? Quand « ' + yi + ' centaine(s) de millions » s\'écrit en chiffres arabes, combien de 0 y a-t-il après ' + yi + ' ?',
        '10 000 dizaines de mille, suivi de 8 zéros', ['1 000 dizaines de mille, suivi de 7 zéros', '100 dizaines de mille, suivi de 6 zéros', '100 000 dizaines de mille, suivi de 9 zéros'],
        '1 yi = 100 000 000 = 10 000 dizaines de mille, suivi de 8 zéros.', { mode: 'mc' });
    },
    function () { // T10 比較多位數大小（含位數不同）
      return H.mkQ(1, 'Range les quatre grands nombres suivants du plus petit au plus grand (tout doit être juste pour avoir les points) : 989 999 ; 1 002 000 ; 1 020 000 ; 998 999',
        '989 999 < 998 999 < 1 002 000 < 1 020 000',
        ['1 002 000 < 989 999 < 998 999 < 1 020 000', '989 999 < 998 999 < 1 020 000 < 1 002 000', '998 999 < 989 999 < 1 002 000 < 1 020 000'],
        'Compare d\'abord le nombre de chiffres (6 chiffres < 7 chiffres), puis pour un même nombre de chiffres, compare chiffre par chiffre en partant de la gauche.', { mode: 'mc' });
    },
    function () { // T11 大數估算（估計一堆物件總數：先數一小格再乘格數）
      var perBox = H.ri(18, 28), boxes = H.pick([12, 16, 20, 25]);
      var est = perBox * boxes;
      return H.mkQ(1, 'La bibliothèque divise un mur de livres en ' + boxes + ' cases de taille similaire. Une case contient environ ' + perBox + ' livres. Estime le nombre total de livres sur tout le mur.',
        'Environ ' + est + ' livre(s)', ['Environ ' + (perBox + boxes) + ' livre(s)', 'Environ ' + (est * 10) + ' livre(s)', 'Environ ' + Math.round(est / 2) + ' livre(s)'],
        'Méthode d\'estimation par échantillonnage de zone : ' + perBox + ' × ' + boxes + ' = ' + est + ' livre(s).', { mode: 'fill' });
    },
    function () { // T12 用指定數字卡排最大六位數
      return H.mkQ(1, 'Avec les cartes chiffres « 0, 2, 5, 7, 8, 9 », forme le plus GRAND nombre à 6 chiffres (chaque carte une seule fois) :',
        '987 520', ['987 502', '987 250', '897 520'],
        'Place les chiffres du plus grand au plus petit de gauche à droite : 987 520.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 數字卡排「最小」六位數（最高位不可放 0！）
      return H.mkQ(2, 'Avec les cartes chiffres « 0, 0, 3, 5, 7, 9 », forme le plus PETIT nombre à 6 chiffres (chaque carte une seule fois) :',
        '300 579', ['003 579', '305 079', '357 900'],
        'On ne peut pas mettre 0 au rang le plus élevé ! Place d\'abord le plus petit chiffre non nul (3), puis mets tous les 0 juste après, ce qui donne 300 579.',
        { mode: 'mc', trap: 'Le chiffre le plus à gauche du plus petit nombre ne peut pas être 0' });
    },
    function () { // T14 連續進位陷阱（例如 3 996 400 取至萬位 ＝ 4 000 000！）
      var lead = H.ri(2, 7);
      var num = lead * 1000000 + 996400;
      var ans = (lead + 1) * 1000000;
      return H.mkQ(2, 'Décompose ' + num.toLocaleString('en-US') + ' arrondi à la dizaine de mille près :',
        ans.toLocaleString('en-US'), [(lead * 1000000 + 990000).toLocaleString('en-US'), (lead * 1000000 + 100000).toLocaleString('en-US'), (ans + 10000).toLocaleString('en-US')],
        'Piège de retenue en chaîne ! Le chiffre des milliers est 6 (on arrondit au supérieur), ce qui fait passer les dizaines de mille de 9→10, puis les centaines de mille de 9→10, jusqu\'au million, donnant ' + ans.toLocaleString('en-US') + '!',
        { mode: 'fill', trap: 'Arrondi avec retenues en chaîne sur des 9' });
    },
    function () { // T15 反推近似值的【最大】和【最小】可能原數！（小五必考王牌陷阱！）
      var k = H.pick([40, 50, 60, 80]);
      var maxOrig = k * 10000 + 4999;
      var minOrig = k * 10000 - 5000;
      return H.mkQ(2, 'Un nombre entier arrondi à la dizaine de mille près donne ' + (k * 10000).toLocaleString('en-US') + '. Quel est le plus GRAND nombre possible au départ ?',
        maxOrig.toLocaleString('en-US'), [minOrig.toLocaleString('en-US'), (k * 10000 + 4000).toLocaleString('en-US'), (k * 10000 + 5000).toLocaleString('en-US')],
        'Pour obtenir ' + k + ' dizaines de mille en arrondissant à l\'inférieur, le chiffre des milliers peut être au maximum 4, et les autres chiffres sont tous des 9 ; le plus grand nombre est donc ' + maxOrig.toLocaleString('en-US') + ' (et le plus petit est ' + minOrig.toLocaleString('en-US') + ')!',
        { mode: 'mc', trap: 'Retrouver le plus grand / le plus petit nombre possible à partir d\'un arrondi' });
    },
    function () { // T16 中國數字讀法「讀出兩個零 / 一個零都不讀」辨析
      return H.mkQ(2, 'Lequel des grands nombres suivants se lit sans prononcer aucun « zéro » (en lecture chinoise) ?',
        '5 400 3000'.replace('3000', '3000').replace('5 400 3000', '54 003 000'),
        ['50 403 000', '54 000 300', '54 030 000'],
        'En lisant par tranches de 4 chiffres : 5 400 dizaines de mille et 3 000 (tous les 0 sont à la fin de chaque tranche, on ne lit aucun zéro !).',
        { mode: 'mc', trap: 'Règle des 0 non prononcés en fin de tranche' });
    },
    function () { // T17 國際三位分節（逗號）vs 中文四位分節（萬、億）混淆！
      return H.mkQ(2, 'Que représente « 12 » dans le nombre « 12,340,000 » ?',
        'Douze millions (1 200 dizaines de mille)', ['Cent vingt mille (12 dizaines de mille)', 'Cent vingt millions', 'Mille deux cents'],
        'Les virgules anglaises séparent par tranches de 3 chiffres : 12,340,000 a 8 chiffres, soit 12 millions (1 200 dizaines de mille), et non 12 dizaines de mille !',
        { mode: 'mc', trap: 'Piège entre groupement par 3 chiffres et par 4 chiffres' });
    },
    function () { // T18 同一數字「不同數位」所代表數值相差多少倍
      return H.mkQ(2, 'Dans le nombre « 4 840 000 », la valeur du « 4 » de gauche est combien de fois celle du « 4 » de droite ?',
        '100 fois', ['10 fois', '1000 fois', '2 fois'],
        'Le 4 de gauche est au rang des millions (4 000 000) et celui de droite au rang des dizaines de mille (40 000) : il y a 2 rangs d\'écart, soit 100 fois plus !',
        { mode: 'fill', trap: 'Rapport multiplicatif d\'un même chiffre selon son rang' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 近似值「最大與最小可能原數」相差多少？
      var base = H.pick([200000, 300000, 500000]);
      // 取至萬位：max = base + 4999, min = base - 5000 -> diff = 9999!
      return H.mkQ(3, 'Un nombre entier arrondi à la dizaine de mille près vaut environ ' + base.toLocaleString('en-US') + '. Quelle est la différence entre sa plus grande valeur possible et sa plus petite valeur possible ?',
        '9 999', ['10 000', '5 000', '9 000'],
        'La plus grande est ' + (base + 4999).toLocaleString('en-US') + ' et la plus petite est ' + (base - 5000).toLocaleString('en-US') + ', soit une différence de 4 999 + 5 000 = 9 999 !',
        { mode: 'word', trap: 'Écart entre les valeurs max et min d\'un arrondi = 9 999' });
    },
    function () { // T20 同時滿足「最大雙數」與「約至十萬位為某數」的數字卡推理
      return H.mkQ(3, 'Avec les chiffres « 0, 2, 4, 6, 7, 9 », forme le nombre IMPAIR à 6 chiffres le plus proche de 700 000 (chaque carte une seule fois) :',
        '702 469', ['697 420', '702 496', '697 240'],
        'Comparons les nombres proches de 700 000 : 702 469 (écart de 2 469) contre 697 420 (pair, donc exclu ! Le plus grand impair commençant par 6 est 694 207, écart de 5 793). Le plus proche et impair est donc 702 469 !',
        { mode: 'mc', trap: 'Combiner valeur la plus proche et parité (pair/impair)' });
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
      return H.mkQ(1, 'Calcule : ' + n1 + '/' + d1 + ' + ' + n2 + '/' + d2 + ' = ? (simplifier sous forme irréductible)',
        ans, [H.frac(n1 + n2, d1 + d2), H.mixedFrac(n1 * 2 + n2 + 1, d2), H.frac(n1 + n2, d2)],
        'On met au même dénominateur ' + d2 + '：' + (n1 * 2) + '/' + d2 + ' + ' + n2 + '/' + d2 + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 基本異分母加法（互質分母）
      var pair = H.pick([[1, 2, 1, 3], [1, 3, 1, 4], [2, 3, 1, 4], [1, 4, 2, 5], [1, 3, 2, 5]]);
      var num = pair[0] * pair[3] + pair[2] * pair[1], den = pair[1] * pair[3];
      var ans = H.mixedFrac(num, den);
      return H.mkQ(1, 'Calcule : ' + pair[0] + '/' + pair[1] + ' + ' + pair[2] + '/' + pair[3] + ' = ? (simplifier sous forme irréductible)',
        ans, [H.frac(pair[0] + pair[2], pair[1] + pair[3]), H.mixedFrac(num + 1, den), H.mixedFrac(Math.abs(pair[0] * pair[3] - pair[2] * pair[1]), den)],
        'Avec le PPCM = ' + den + ' pour dénominateur commun : ' + (pair[0] * pair[3]) + '/' + den + ' + ' + (pair[2] * pair[1]) + '/' + den + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 基本異分母減法
      var pair = H.pick([[3, 4, 1, 3], [5, 6, 1, 4], [4, 5, 1, 2], [7, 8, 1, 3], [5, 6, 2, 5]]);
      var num = pair[0] * pair[3] - pair[2] * pair[1], den = pair[1] * pair[3];
      var ans = H.mixedFrac(num, den);
      return H.mkQ(1, 'Calcule : ' + pair[0] + '/' + pair[1] + ' − ' + pair[2] + '/' + pair[3] + ' = ? (simplifier sous forme irréductible)',
        ans, [H.frac(Math.max(1, pair[0] - pair[2]), Math.max(2, pair[1] - pair[3])), H.mixedFrac(num + 2, den), H.mixedFrac(pair[0] * pair[3] + pair[2] * pair[1], den)],
        'On met au même dénominateur, on soustrait et on simplifie, ce qui donne ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 異分母帶分數加法（不進位）
      var w1 = H.ri(1, 3), w2 = H.ri(1, 3);
      var ans = (w1 + w2) + ' 5/6';
      return H.mkQ(1, 'Calcule : ' + w1 + ' 1/2 + ' + w2 + ' 1/3 = ?',
        ans, [(w1 + w2) + ' 2/5', (w1 + w2 + 1) + ' 1/6', (w1 + w2) + ' 1/6'],
        'On additionne les entiers : ' + (w1 + w2) + ', puis les fractions au même dénominateur : 3/6 + 2/6 = 5/6, soit au total ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 異分母帶分數加法（滿 1 進位）
      var w1 = H.ri(1, 3), w2 = H.ri(1, 2);
      // 3/4 + 2/3 = 17/12 = 1 又 5/12
      var ans = (w1 + w2 + 1) + ' 5/12';
      return H.mkQ(1, 'Calcule : ' + w1 + ' 3/4 + ' + w2 + ' 2/3 = ? (simplifier)',
        ans, [(w1 + w2) + ' 5/12', (w1 + w2) + ' 5/7', (w1 + w2 + 1) + ' 1/12'],
        '3/4 + 2/3 = 9/12 + 8/12 = 17/12 = 1 5/12 ; avec les entiers (' + w1 + '+' + w2 + ') et la retenue, on obtient ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 異分母帶分數減法（不退位）
      var w1 = H.ri(3, 6), w2 = H.ri(1, 2);
      // 5/6 - 1/4 = 7/12
      var ans = (w1 - w2) + ' 7/12';
      return H.mkQ(1, 'Calcule : ' + w1 + ' 5/6 − ' + w2 + ' 1/4 = ?',
        ans, [(w1 - w2) + ' 4/2', (w1 - w2) + ' 1/3', (w1 - w2 - 1) + ' 7/12'],
        'Dénominateur commun 12 : 10/12 − 3/12 = 7/12 ; pour les entiers, ' + w1 + ' − ' + w2 + ' = ' + (w1 - w2) + ', ce qui donne ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 三個異分母分數連加
      // 1/2 + 1/3 + 1/6 = 1; or 1/2 + 1/4 + 1/8 = 7/8; or 1/3 + 1/4 + 1/6 = 3/4
      var pack = H.pick([
        ['1/2 + 1/4 + 1/8', '7/8', '3/14', '5/8', '1'],
        ['1/3 + 1/4 + 1/6', '3/4', '3/13', '5/6', '7/12'],
        ['1/2 + 1/3 + 1/4', '1 1/12', '3/9', '11/12', '1 1/6']
      ]);
      return H.mkQ(1, 'Calcule : ' + pack[0] + ' = ? (simplifier sous forme irréductible)', pack[1], [pack[2], pack[3], pack[4]],
        'Trouve d\'abord le PPCM des trois dénominateurs pour tout additionner au même dénominateur, puis simplifie pour obtenir ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T08 整數減分數（借 1 化假分數）
      var w = H.ri(3, 7), d = H.pick([5, 6, 8, 9]), n = H.ri(1, d - 1);
      var ans = (w - 1) + ' et ' + H.frac(d - n, d);
      return H.mkQ(1, 'Calcule : ' + w + ' − ' + H.frac(n, d) + ' = ? (simplifier sous forme irréductible)',
        ans, [w + ' et ' + H.frac(d - n, d), (w - 1) + ' et ' + H.frac(n, d), (w - 1) + ''],
        'Décompose ' + w + ' : on emprunte 1 pour écrire ' + (w - 1) + ' et ' + d + '/' + d + ', puis on soustrait pour obtenir ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 找兩個分母的最小公分母（L.C.M.）
      var pair = H.pick([[6, 8, 24], [4, 6, 12], [6, 9, 18], [8, 12, 24], [9, 12, 36]]);
      return H.mkQ(1, 'Pour calculer « 1/' + pair[0] + ' + 1/' + pair[1] + ' », quel est le plus petit dénominateur commun le plus pratique ?',
        String(pair[2]), [String(pair[0] * pair[1]), String(pair[0] + pair[1]), String(H.gcd(pair[0], pair[1]))],
        pair[0] + ' et ' + pair[1] + ' ont pour plus petit commun multiple (PPCM) ' + pair[2] + '。', { mode: 'mc' });
    },
    function () { // T10 絲帶接駁總長度（米）
      var nm = H.pick(H.NAMES);
      var w1 = H.ri(1, 2), w2 = H.ri(1, 2);
      var ans = (w1 + w2) + ' 11/12 m';
      return H.mkQ(1, nm + ' Un ruban rouge mesure ' + w1 + ' 1/4 m et un ruban bleu mesure ' + w2 + ' 2/3 m. Quelle est la longueur totale des deux rubans ?',
        ans, [(w1 + w2) + ' 3/7 m', (w1 + w2 + 1) + ' 1/12 m', (w1 + w2) + ' 5/12 m'],
        '1/4 + 2/3 = 3/12 + 8/12 = 11/12 ; au total ' + ans + '。', { mode: 'word' });
    },
    function () { // T11 果汁飲用後餘下多少升
      var w = H.ri(2, 4);
      // w 又 3/4 - 2/5 = w 又 7/20
      var ans = w + ' 7/20 L';
      return H.mkQ(1, 'Il y avait au départ ' + w + ' 3/4 L de lait frais dans le réfrigérateur. ' + H.pick(H.NAMES) + ' Après en avoir bu 2/5 L au petit-déjeuner, combien de litres de lait reste-t-il ?',
        ans, [w + ' 1/1 L', (w - 1) + ' 7/20 L', w + ' 11/20 L'],
        'Dénominateur commun 20 : 15/20 − 8/20 = 7/20 ; il reste ' + ans + '。', { mode: 'word' });
    },
    function () { // T12 異分母分數比較大小（差多少）
      return H.mkQ(1, 'De combien « 5/6 » est-il plus grand que « 3/4 » ? (Simplifier la réponse)',
        '1/12', ['2/2', '1/6', '1/4'],
        '5/6 − 3/4 = 10/12 − 9/12 = 1/12。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 帶分數退位減法（分數不夠減須向整數借 1！）
      var w1 = H.ri(4, 7), w2 = H.ri(1, 2);
      // w1 又 1/4 - w2 又 2/3 = (w1-w2-1) 又 (15-8)/12 = (w1-w2-1) 又 7/12
      var ans = (w1 - w2 - 1) + ' 7/12';
      var wrong = (w1 - w2) + ' 5/12';
      return H.mkQ(2, 'Calcule : ' + w1 + ' 1/4 − ' + w2 + ' 2/3 = ? (simplifier)',
        ans, [wrong, (w1 - w2) + ' 7/12', (w1 - w2 - 1) + ' 5/12'],
        'Piège de soustraction avec emprunt ! On ne peut pas soustraire 8/12 de 3/12 ; il faut emprunter 1 à l\'entier pour obtenir 15/12 (15/12 − 8/12 = 7/12), et ne surtout pas inverser pour calculer ' + wrong + '!',
        { mode: 'mc', trap: 'Soustraction de nombres mixtes avec emprunt de 1' });
    },
    function () { // T14 加減混合去括號變號陷阱（a - (b + c) vs a - (b - c)）
      // 4 - (1 又 1/2 + 3/4) = 4 - 2 又 1/4 = 1 又 3/4
      return H.mkQ(2, 'Calcule : 4 − (1 1/2 + 3/4) = ? (simplifier)',
        '1 et 3/4', ['3 1/4', '2 et 1/4', '1 1/4'],
        'Calcule d\'abord entre parenthèses : 1 2/4 + 3/4 = 2 1/4 ; puis 4 − 2 1/4 = 1 3/4 (n\'oublie pas les parenthèses en calculant 4 − 1 1/2 + 3/4 = 3 1/4 !).',
        { mode: 'fill', trap: 'Priorité des parenthèses après un signe moins' });
    },
    function () { // T15 逆向比較（A 比 B 少 X，已知 A 求 B！）
      var p = H.pickTwo(H.NAMES);
      // A = 2 又 3/5 kg，比 B 少 3/4 kg -> B = 2 又 3/5 + 3/4 = 3 又 7/20 kg
      return H.mkQ(2, p[0] + ' a un cartable de 2 3/5 kg ; par rapport à ' + p[1] + ', il est plus LÉGER de 3/4 kg. ' + p[1] + ': combien pèse son cartable (en kg) ?',
        '3 7/20 kg', ['1 17/20 kg', '2 17/20 kg', '3 3/20 kg'],
        'Piège de comparaison inversée ! ' + p[0] + ' a le cartable le plus léger, donc ' + p[1] + ' a le plus lourd : il faut additionner : 2 12/20 + 15/20 = 3 7/20 kg (ne soustrais pas dès que tu vois « léger » !).',
        { mode: 'word', trap: 'Comparaison inversée : A est plus léger que B de X, trouver B' });
    },
    function () { // T16 分母相加常見錯法辨析（1/2 + 1/3 ≠ 2/5！）
      return H.mkQ(2, H.pick(H.NAMES) + ' Pour calculer « 2/5 + 1/3 », on additionne directement les numérateurs et les dénominateurs pour obtenir « 3/8 ». La bonne réponse est-elle plus grande ou plus petite que « 3/8 » ? De combien ?',
        'Plus grande, de 43/120', ['Ils sont égaux', 'Plus petite, de 1/15', 'Plus grande, de 11/15'],
        'Correct : 2/5 + 1/3 = 6/15 + 5/15 = 11/15 ; 11/15 − 3/8 = 88/120 − 45/120 = 43/120 ! On ne peut pas additionner directement les dénominateurs.',
        { mode: 'mc', trap: 'Erreur d\'additionner séparément numérateurs et dénominateurs' });
    },
    function () { // T17 帶分數單位混用（小時與分鐘：1 又 1/4 小時 ＋ 40 分鐘）
      return H.mkQ(2, H.pick(H.NAMES) + ' Réviser le chinois a pris 1 1/4 heure et les maths 40 minutes. Combien d\'HEURES de révision cela fait-il au total ? (Exprime en nombre mixte irréductible)',
        '1 11/12 heure', ['1 41/60 heure', '2 1/12 heures', '1 3/4 heure'],
        'Convertis d\'abord 40 minutes en heures : 40/60 = 2/3 heure ; 1 1/4 + 2/3 = 1 3/12 + 8/12 = 1 11/12 heure.',
        { mode: 'word', trap: 'Mélange d\'unités : fractions d\'heure et minutes' });
    },
    function () { // T18 結果忘記「約至最簡」扣分陷阱！
      // 5/12 + 1/4 = 8/12 = 2/3
      return H.mkQ(2, 'Calcule : 5/12 + 1/4 = ? (La fraction doit être irréductible)',
        '2/3', ['8/12', '6/16', '3/4'],
        '5/12 + 3/12 = 8/12, mais règle d\'or dès le P4 : il faut toujours simplifier en fraction irréductible, soit 2/3 (écrire 8/12 fait perdre des points ou vaut 0).',
        { mode: 'mc', trap: 'Toujours simplifier les fractions sous forme irréductible' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 兩段剪繩再比較（先算總用去再求餘下）
      // 原長 5 米，第一次剪 1 又 5/6 米，第二次比第一次多剪 1/4 米，還餘多少米？
      // 第2次 = 1 又 10/12 + 3/12 = 2 又 1/12；共用 = 3 又 11/12；餘 = 1 又 1/12 米
      return H.mkQ(3, 'Un ruban mesure 5 m de long. On coupe d\'abord 1 5/6 m, puis la deuxième fois on coupe 1/4 m de plus que la première fois. Quelle longueur de ruban reste-t-il (en m) ? (Écrire l\'expression avec des parenthèses.)',
        '1 1/12 m', ['2 11/12 m', '1 11/12 m', '3 1/12 m'],
        'Deuxième coupe : 1 5/6 + 1/4 = 2 1/12 m ; reste = 5 − (1 5/6 + 2 1/12) = 5 − 3 11/12 = 1 1/12 m.',
        { mode: 'word', trap: 'Comparaisons en plusieurs étapes + expression avec parenthèses' });
    },
    function () { // T20 湊整巧算（交換律配同分母先加！）
      // (3 又 5/8 + 2 又 4/9) + (1 又 3/8 - 4/9) = 5 + 2 = 7!
      var w1 = H.ri(2, 4), w2 = H.ri(1, 3), w3 = H.ri(1, 2);
      var ans = w1 + w2 + w3 + 1;
      return H.mkQ(3, 'Calcul astucieux : ' + w1 + ' 5/8 + ' + w2 + ' 4/9 + ' + w3 + ' 3/8 − 4/9 = ?',
        String(ans), [String(ans - 1), ans + ' 1/8', String(ans + 1)],
        'Utiliser la commutativité de l\'addition pour regrouper les mêmes dénominateurs : (' + w1 + ' 5/8 + ' + w3 + ' 3/8) + (' + w2 + ' 4/9 − 4/9) = ' + (w1 + w3 + 1) + ' + ' + w2 + ' = ' + ans + '!',
        { mode: 'fill', trap: 'Calcul astucieux en regroupant les mêmes dénominateurs' });
    }
  ];

  // =========================================================================
  // 03. MATH-P5-03-FRACMUL：分數乘法與交叉約分（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-03-FRACMUL'] = [
    function () { // T01 分數乘整數
      var d = H.pick([4, 5, 6, 8]), n = H.ri(1, d - 1), k = d * H.ri(2, 4);
      var ans = (n * k) / d;
      return H.mkQ(1, 'Calcule : ' + H.frac(n, d) + ' × ' + k + ' = ?',
        String(ans), [String(ans + n), H.frac(n, d * k), String(k - n)],
        'Simplifier d\'abord l\'entier avec le dénominateur : ' + k + ' ÷ ' + d + ' = ' + (k / d) + ', puis multiplier par le numérateur pour obtenir ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 真分數乘真分數（可交叉約分）
      var pack = H.pick([
        ['3/4 × 8/9', '2/3', '24/36', '1/3', '3/2'],
        ['5/6 × 3/10', '1/4', '15/60', '1/2', '3/4'],
        ['4/7 × 14/15', '8/15', '56/105', '4/15', '7/15'],
        ['6/11 × 22/27', '4/9', '132/297', '2/9', '8/9']
      ]);
      return H.mkQ(1, 'Calcule : ' + pack[0] + ' = ? (Simplifier d\'abord en croix, donner la fraction irréductible)',
        pack[1], [pack[2], pack[3], pack[4]],
        'Simplifier d\'abord en croix les numérateurs et les dénominateurs avant de multiplier ; la fraction irréductible est ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T03 帶分數乘整數（先化假分數！）
      var w = H.ri(1, 3), d = H.pick([4, 5, 6]), n = 1, k = d * 2;
      var ans = (w * d + n) * 2;
      return H.mkQ(1, 'Calcule : ' + w + ' et ' + n + '/' + d + ' × ' + k + ' = ?',
        String(ans), [String(w * k + n), String(ans - 2), String(ans + d)],
        'Convertir d\'abord le nombre mixte en fraction impropre ' + (w * d + n) + '/' + d + ', puis simplifier avec ' + k + ' pour obtenir ' + ans + ' (Ne surtout pas multiplier uniquement les parties entières !).', { mode: 'fill' });
    },
    function () { // T04 帶分數乘真分數
      // 2 又 2/5 × 5/8 = 12/5 × 5/8 = 3/2 = 1 又 1/2
      var pack = H.pick([
        ['2 2/5 × 5/8', '1 1/2', '2 et 1/4', '3/4', '1 1/4'],
        ['1 3/7 × 7/15', '2/3', '1 1/5', '1/3', '1 et 2/3'],
        ['3 1/3 × 3/5', '2', '3 1/5', '1 et 2/3', '3']
      ]);
      return H.mkQ(1, 'Calcule : ' + pack[0] + ' = ? (simplifier sous forme irréductible)', pack[1], [pack[2], pack[3], pack[4]],
        'Convertir d\'abord le nombre mixte en fraction impropre, puis simplifier en croix pour obtenir ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數乘帶分數
      var pack = H.pick([
        ['1 1/2 × 1 1/3', '2', '1 1/6', '2 1/6', '1 et 2/3'],
        ['2 1/4 × 1 1/3', '3', '2 1/12', '2 1/3', '3 1/4'],
        ['1 3/5 × 1 1/4', '2', '1 3/20', '2 3/20', '1 4/5']
      ]);
      return H.mkQ(1, 'Calcule : ' + pack[0] + ' = ? (simplifier sous forme irréductible)', pack[1], [pack[2], pack[3], pack[4]],
        'Il faut d\'abord convertir les deux nombres mixtes en fractions impropres avant de simplifier en croix et de multiplier (ne pas multiplier les entiers entre eux et les fractions entre elles !), ce qui donne ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T06 三個分數連乘
      var pack = H.pick([
        ['2/3 × 3/4 × 4/5', '2/5', '1/5', '3/5', '24/60'],
        ['3/5 × 5/7 × 7/9', '1/3', '3/9', '2/3', '1/9'],
        ['4/9 × 3/8 × 6/5', '1/5', '2/5', '3/10', '72/360']
      ]);
      return H.mkQ(1, 'Calcule : ' + pack[0] + ' = ? (simplifier sous forme irréductible)', pack[1], [pack[2], pack[3], pack[4]],
        'Pour multiplier trois fractions à la suite, on peut simplifier en croix tous les facteurs communs en une fois, ce qui donne ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T07 求一個數的幾分之幾（一步應用題）
      var tot = H.pick([36, 48, 60, 72]);
      var num = H.pick([2, 3, 5]), den = H.pick([4, 6]);
      if (num >= den) num = den - 1;
      var ans = (tot * num) / den;
      return H.mkQ(1, 'Le coin lecture compte ' + tot + ' livres d\'histoires, dont ' + H.frac(num, den) + ' sont des livres en chinois. Combien y a-t-il de livres en chinois ?',
        ans + ' livre(s)', [(tot - ans) + ' livre(s)', (ans + 4) + ' livre(s)', Math.round(tot / den) + ' livre(s)'],
        tot + ' × ' + H.frac(num, den) + ' = ' + ans + ' livre(s).', { mode: 'fill' });
    },
    function () { // T08 分數單位換算（小時化分鐘 / 米化厘米）
      var f = H.pick([[3, 4, 45], [2, 3, 40], [5, 6, 50], [7, 12, 35], [4, 5, 48]]);
      return H.mkQ(1, f[0] + '/' + f[1] + ' h équivaut à combien de minutes ?',
        f[2] + ' min', [(f[2] + 10) + ' min', (60 - f[2]) + ' min', (f[0] * 10) + ' min'],
        '1 heure = 60 minutes : ' + f[0] + '/' + f[1] + ' × 60 = ' + f[2] + ' min.', { mode: 'fill' });
    },
    function () { // T09 長方形面積（分數長 × 分數闊）
      var ans = '3 3/4 m²';
      return H.mkQ(1, 'Une toile rectangulaire mesure 2 1/2 m de long et 1 1/2 m de large. Quelle est son aire en m² ?',
        ans, ['2 1/4 m²', '4 m²', '8 m²'],
        '5/2 × 3/2 = 15/4 = 3 3/4 m² (ne pas calculer par erreur 2×1 et 1/2×1/2 pour obtenir 2 1/4 !).', { mode: 'fill' });
    },
    function () { // T10 乘以真分數積變小、乘以大於 1 的假分數積變大
      return H.mkQ(1, 'Sans effectuer de calcul, laquelle de ces expressions a un produit [inférieur à] 3/5 ?',
        '3/5 × 4/7', ['3/5 × 7/4', '3/5 × 1 1/3', '3/5 × 5/5'],
        'En multipliant par une fraction propre inférieure à 1 (4/7), le produit est plus petit que le nombre de départ ; en multipliant par un nombre supérieur à 1, il devient plus grand.', { mode: 'mc' });
    },
    function () { // T11 求餘下數量（總數 × (1 − 用去分數)）
      var tot = H.pick([40, 48, 64, 80]);
      var ans = (tot * 5) / 8;
      return H.mkQ(1, H.pick(H.NAMES) + ' Il y a ' + tot + ' € d\'argent de poche. Après en avoir dépensé les 3/8 en fournitures scolaires, combien reste-t-il ?',
        ans + ' €', [(tot - ans) + ' €', (ans - 5) + ' €', (tot / 8) + ' €'],
        'Il reste 1 − 3/8 = 5/8 du total ; il reste ' + tot + ' × 5/8 = ' + ans + ' €.', { mode: 'word' });
    },
    function () { // T12 買幾包相同重量的食物（帶分數乘整數應用）
      var bags = H.pick([4, 6, 8]);
      var ans = (bags * 3) / 4; // 每包 3/4 kg
      return H.mkQ(1, 'Chaque sac de riz pèse 3/4 kg. Pour ' + H.pick(H.ADULTS) + ' On achète ' + bags + ' sacs, quelle est la masse totale en kg ?',
        H.mixedFrac(bags * 3, 4) + ' kg', [H.mixedFrac(bags, 4) + ' kg', (bags + 3) + ' kg', (ans + 1) + ' kg'],
        '3/4 × ' + bags + ' = ' + H.mixedFrac(bags * 3, 4) + ' kg.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 「吃去 1/4 公斤」vs「吃去整盒的 1/4」經典對比陷阱！
      var tot = H.pick([2, 3, 4]);
      var ans = (tot - 1) + ' 3/4 kg';
      var wrong = H.mixedFrac(tot * 3, 4) + ' kg';
      return H.mkQ(2, 'Une barquette de fraises pèse ' + tot + ' kg ; la famille en mange [1/4 kg] (attention à l\'unité !). Combien de kg reste-t-il ?',
        ans, [wrong, '1/4 kg', (tot - 1) + ' et 1/4 kg'],
        'Piège classique d\'énoncé ! « 1/4 kg » avec unité représente une masse concrète, il faut donc soustraire : ' + tot + ' − 1/4 = ' + ans + ' (ce n\'est que sans « kg » qu\'on multiplie pour calculer ' + wrong + '!)。',
        { mode: 'mc', trap: 'Fractions : « avec unité (soustraction) » vs « sans unité (multiplication) »' });
    },
    function () { // T14 帶分數乘帶分數切忌「整數乘整數、分數乘分數」！
      return H.mkQ(2, H.pick(H.NAMES) + ' En calculant « 2 1/2 × 2 1/2 », elle a écrit « 2×2 + 1/2×1/2 = 4 1/4 ». De combien la bonne réponse dépasse-t-elle sa réponse erronée ?',
        '2', ['0 (elle a juste)', '1 et 3/4', '1'],
        'Exact : 5/2 × 5/2 = 25/4 = 6 1/4 ; c\'est supérieur de 2 à 4 1/4 (il faut d\'abord convertir les nombres mixtes en fractions impropres avant de multiplier !).',
        { mode: 'mc', trap: 'Multiplication de nombres mixtes : ne pas multiplier séparément les entiers et les fractions' });
    },
    function () { // T15 連續「佔餘下的幾分之幾」（先算餘下再乘！）
      var tot = H.pick([60, 90, 120]);
      // 第一天看 1/3（餘 2/3），第二天看餘下的 1/4（= 2/3 × 1/4 = 1/6），問第二天看多少頁
      var day2 = tot / 6;
      return H.mkQ(2, H.pick(H.NAMES) + ' Il y a un livre de BD de ' + tot + ' pages. Le premier jour, on lit 1/3 du livre, et le deuxième jour on lit 1/4 [du reste]. Combien de pages a-t-on lues le deuxième jour ?',
        day2 + ' pages', [(tot / 4) + ' pages', (tot / 3) + ' pages', (tot / 2) + ' pages'],
        'Il reste après le premier jour ' + tot + ' × (1 − 1/3) = ' + (tot * 2 / 3) + ' pages ; le deuxième jour, on lit ' + (tot * 2 / 3) + ' × 1/4 = ' + day2 + ' pages (ne surtout pas utiliser directement ' + tot + ' × 1/4!)。',
        { mode: 'word', trap: 'Fractions : « une fraction du reste »' });
    },
    function () { // T16 隱藏數量（「半打」/「一打」乘分數重量）
      var ans = '4 1/2 kg'; // 12 × 3/8 = 9/2 = 4 又 1/2
      return H.mkQ(2, 'Chaque boîte de conserve pèse 3/8 kg. Quelle est la masse totale (en kg) si on achète [une douzaine] de boîtes identiques ?',
        ans, ['2 1/4 kg', '3 3/8 kg', '9 kg'],
        'Quantité implicite « une douzaine = 12 » : 3/8 × 12 = 9/2 = 4 1/2 kg.',
        { mode: 'fill', trap: 'Quantité implicite : une douzaine = 12' });
    },
    function () { // T17 乘法分配律巧算（(3/4 + 2/5) × 20）
      var ans = 15 + 8; // 23
      return H.mkQ(2, 'Calcule : (3/4 + 2/5) × 20 = ?',
        String(ans), ['17', '20', '25'],
        'Utiliser la distributivité de la multiplication et simplifier : 3/4 × 20 + 2/5 × 20 = 15 + 8 = 23.',
        { mode: 'fill', trap: 'Distributivité de la multiplication sur les fractions' });
    },
    function () { // T18 先乘後減 vs 括號優先（5/6 − 1/6 × 3）
      return H.mkQ(2, 'Calcule : 5/6 − 1/6 × 3 = ? (fraction irréductible)',
        '1/3', ['2', '2/3', '1/2'],
        'Piège de priorité des opérations ! Calculer d\'abord 1/6 × 3 = 1/2, puis 5/6 − 3/6 = 2/6 = 1/3 (ne surtout pas soustraire d\'abord pour faire 4/6 × 3 = 2 !).',
        { mode: 'mc', trap: 'Priorité à la multiplication avant la soustraction (éviter le calcul de gauche à droite)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 連續減去「餘下分數」求最後剩餘
      var tot = H.pick([80, 120, 160]);
      // 用去 1/4（餘 3/4），再用去餘下的 1/3（餘 3/4 × 2/3 = 1/2）
      var left = tot / 2;
      return H.mkQ(3, 'Un réservoir contenait ' + tot + ' L d\'eau. Le matin, on utilise 1/4 du total, et l\'après-midi on utilise 1/3 [du reste]. Combien de L d\'eau reste-t-il à la fin ? (Écrire l\'expression avec des parenthèses.)',
        left + ' L', [H.fmt(H.rd(tot * (1 - 1 / 4 - 1 / 3), 1)) + ' L', (tot / 4) + ' L', (tot * 3 / 4) + ' L'],
        'Calcul en ligne : ' + tot + ' × (1 − 1/4) × (1 − 1/3) = ' + tot + ' × 3/4 × 2/3 = ' + left + ' L.',
        { mode: 'word', trap: 'Multiplication en chaîne avec deux « restes » successifs' });
    },
    function () { // T20 提取公因數巧算（3/7 × 11 + 3/7 × 3）
      var a = H.ri(5, 11), b = 14 - a;
      var num = H.pick([2, 3, 4, 5]);
      var ans = num * 2;
      return H.mkQ(3, 'Calcul astucieux : ' + num + '/7 × ' + a + ' + ' + num + '/7 × ' + b + ' = ?',
        String(ans), [String(ans + num), String(num), String(ans - 1)],
        'Mise en facteur commun de ' + num + '/7：' + num + '/7 × (' + a + ' + ' + b + ') = ' + num + '/7 × 14 = ' + ans + '!',
        { mode: 'fill', trap: 'Calcul astucieux par factorisation d\'une fraction commune' });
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
      return H.mkQ(1, 'Calcule : ' + a + ' ÷ ' + n + '/' + d + ' = ?',
        String(ans), [H.mixedFrac(a * n, d), String(Math.round(ans / 2)), String(ans + d)],
        'Diviser par une fraction revient à multiplier par son inverse : ' + a + ' × ' + d + '/' + n + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 真分數除以整數
      var n = H.pick([4, 6, 8, 9]), d = n + H.pick([1, 3, 5]);
      var g = H.gcd(n, d); n /= g; d /= g;
      var k = H.pick([2, 3]);
      var ans = H.frac(n, d * k);
      return H.mkQ(1, 'Calcule : ' + n + '/' + d + ' ÷ ' + k + ' = ? (simplifier sous forme irréductible)',
        ans, [H.mixedFrac(n * k, d), H.frac(n, d), H.frac(n + 1, d * k)],
        'Diviser par ' + k + ' revient à multiplier par 1/' + k + '：' + n + '/' + d + ' × 1/' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 真分數除以真分數（倒數交叉約分）
      var pack = H.pick([
        ['3/4 ÷ 9/8', '2/3', '27/32', '3/2', '1/3'],
        ['5/6 ÷ 5/12', '2', '1/2', '25/72', '4'],
        ['4/9 ÷ 2/3', '2/3', '8/27', '3/2', '1/3'],
        ['7/8 ÷ 7/4', '1/2', '2', '49/32', '1/4']
      ]);
      return H.mkQ(1, 'Calcule : ' + pack[0] + ' = ? (simplifier sous forme irréductible)', pack[1], [pack[2], pack[3], pack[4]],
        'On garde le dividende tel quel, on remplace « ÷ » par « × » en inversant le numérateur et le dénominateur du diviseur, puis on simplifie pour obtenir ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T04 帶分數除以整數
      var pack = H.pick([
        ['2 2/5 ÷ 4', '3/5', '2 1/10', '9 3/5', '2/5'],
        ['3 1/3 ÷ 5', '2/3', '16 2/3', '3/5', '1 et 2/3'],
        ['4 1/2 ÷ 3', '1 1/2', '13 1/2', '1 1/6', '2 1/2']
      ]);
      return H.mkQ(1, 'Calcule : ' + pack[0] + ' = ? (simplifier sous forme irréductible)', pack[1], [pack[2], pack[3], pack[4]],
        'Convertir d\'abord le nombre mixte en fraction impropre, puis multiplier par l\'inverse de l\'entier et simplifier pour obtenir ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數除以帶分數
      var pack = H.pick([
        ['2 1/4 ÷ 1 1/2', '1 1/2', '2 1/2', '3 3/8', '2/3'],
        ['3 1/3 ÷ 1 2/3', '2', '3', '1/2', '5 5/9'],
        ['2 2/5 ÷ 1 1/5', '2', '2 2/25', '1/2', '3']
      ]);
      return H.mkQ(1, 'Calcule : ' + pack[0] + ' = ? (simplifier sous forme irréductible)', pack[1], [pack[2], pack[3], pack[4]],
        'Convertir d\'abord les deux nombres mixtes en fractions impropres, puis multiplier par l\'inverse et simplifier pour obtenir ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T06 認識「倒數」（哪個數的倒數是 3/7？）
      var pair = H.pick([['2 1/3', '3/7'], ['1 2/5', '5/7'], ['1 et 3/4', '4/7']]);
      return H.mkQ(1, 'Quel est l\'inverse du nombre mixte « ' + pair[0] + ' » ?',
        pair[1], ['2 3/1', '7/3', '1/2'],
        'Convertir d\'abord le nombre mixte en fraction impropre, puis inverser le numérateur et le dénominateur pour obtenir l\'inverse ' + pair[1] + ' (le produit de deux inverses vaut toujours 1).', { mode: 'mc' });
    },
    function () { // T07 包含除法應用（每袋裝幾分之幾公斤，共可裝多少袋）
      var cap = H.pick([[3, 4], [2, 5], [3, 5]]);
      var bags = H.ri(6, 12);
      var tot = H.mixedFrac(cap[0] * bags, cap[1]);
      return H.mkQ(1, 'Un marchand de riz a ' + tot + ' kg de riz. Si on le répartit en sacs de ' + cap[0] + '/' + cap[1] + ' kg chacun, combien de sacs pleins obtient-on exactement ?',
        bags + ' sacs', [(bags + 2) + ' sacs', (bags - 1) + ' sacs', Math.round(bags / 2) + ' sacs'],
        'Nombre de sacs = ' + tot + ' ÷ ' + cap[0] + '/' + cap[1] + ' = ' + bags + ' sacs.', { mode: 'word' });
    },
    function () { // T08 分數乘除混合（3/4 × 2/5 ÷ 3/10）
      return H.mkQ(1, 'Calcule : 3/4 × 2/5 ÷ 3/10 = ? (fraction irréductible)',
        '1', ['9/100', '2', '1/2'],
        'Tout transformer en multiplication : 3/4 × 2/5 × 10/3 = 1.', { mode: 'fill' });
    },
    function () { // T09 分數四則混合（先除後加）
      // 1/2 + 3/4 ÷ 3/2 = 1/2 + 1/2 = 1
      return H.mkQ(1, 'Calcule : 1/2 + 3/4 ÷ 3/2 = ? (fraction irréductible)',
        '1', ['5/6', '1 1/4', '3/4'],
        'Calculer d\'abord la division 3/4 × 2/3 = 1/2, puis 1/2 + 1/2 = 1.', { mode: 'fill' });
    },
    function () { // T10 括號優先的分數混合運算
      // (2/3 + 1/6) ÷ 5/6 = (5/6) × (6/5) = 1
      return H.mkQ(1, 'Calcule : (2/3 + 1/6) ÷ 5/6 = ?',
        '1', ['13/15', '25/36', '2'],
        'Calculer d\'abord entre parenthèses 4/6 + 1/6 = 5/6, puis diviser par 5/6, ce qui donne 1.', { mode: 'fill' });
    },
    function () { // T11 已知長方形面積與長，求闊（分數除法）
      // 面積 3 又 3/4 m²，長 2 又 1/2 m -> 闊 = 15/4 × 2/5 = 3/2 = 1 又 1/2 m
      return H.mkQ(1, 'Un parterre de fleurs rectangulaire a une aire de 3 3/4 m² et une longueur de 2 1/2 m. Quelle est sa largeur en m ?',
        '1 1/2 m', ['1 1/4 m', '9 3/8 m', '2 m'],
        'Largeur = aire ÷ longueur = 15/4 ÷ 5/2 = 15/4 × 2/5 = 1 1/2 m.', { mode: 'word' });
    },
    function () { // T12 商的大小規律判斷（除以真分數商變大！）
      return H.mkQ(1, 'Laquelle de ces expressions donne un résultat [supérieur à] 4/5 ?',
        '4/5 ÷ 2/3', ['4/5 × 2/3', '4/5 ÷ 3/2', '4/5 ÷ 1 1/4'],
        'Diviser par une fraction propre inférieure à 1 (2/3) revient à multiplier par son inverse supérieur à 1 (3/2) : le quotient est donc plus grand que le nombre de départ !', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 分數包含除法「餘下多少升」（切忌把分數商的小數／真分數部分當餘數！）
      // 2 升 ÷ 3/5 升 = 10/3 = 3 又 1/3 瓶 -> 最多 3 瓶，餘下 = 2 - 3 × 3/5 = 1/5 升（絕非 1/3 升！）
      return H.mkQ(2, H.pick(H.ADULTS) + ' On verse 2 L de jus de fruit dans des bouteilles de 3/5 L chacune. Combien de bouteilles pleines peut-on remplir au maximum, et combien de L de jus reste-t-il ?',
        '3 bouteilles, reste 1/5 L', ['3 bouteilles, reste 1/3 L', '4 bouteilles, reste 0 L', '3 bouteilles, reste 2/5 L'],
        'Piège classique ! 2 ÷ 3/5 = 3 1/3 bouteilles, où « 1/3 » signifie 1/3 de bouteille et non 1/3 L ! Il reste en réalité 2 − 3 × 3/5 = 1/5 L (ou 1/3 × 3/5 = 1/5 L) !',
        { mode: 'mc', trap: 'Piège du reste dans la division de fractions (1/3 bouteille ≠ 1/3 L)' });
    },
    function () { // T14 連除陷阱：a ÷ b ÷ c（兩個除數都要翻轉，絕不可先把後面相除！）
      // 3/4 ÷ 1/2 ÷ 3/2 = 3/4 × 2 × 2/3 = 1 (vs wrong 3/4 ÷ (1/2÷3/2) = 9/4)
      return H.mkQ(2, 'Calcule : 3/4 ÷ 1/2 ÷ 3/2 = ? (fraction irréductible)',
        '1', ['2 et 1/4', '9/16', '1/2'],
        'De gauche à droite, multiplier successivement par l\'inverse des deux diviseurs : 3/4 × 2/1 × 2/3 = 1 (la division n\'est pas associative, ne surtout pas calculer 1/2 ÷ 3/2 d\'abord !).',
        { mode: 'mc', trap: 'Divisions successives de fractions : ne pas regrouper les deux derniers termes' });
    },
    function () { // T15 逆向求原總數（已知幾分之幾對應多少，求全部）
      var part = H.pick([18, 24, 30, 36]);
      var tot = (part * 5) / 3;
      return H.mkQ(2, H.pick(H.NAMES) + ' On a lu les 3/5 d\'un livre d\'histoires, soit exactement ' + part + ' pages. Combien de pages ce livre compte-t-il au total ?',
        tot + ' pages', [H.fmt(H.rd(part * 3 / 5, 1)) + ' pages', (tot - part) + ' pages', (part + 20) + ' pages'],
        'Pour retrouver le tout à l\'envers, on utilise la division : ' + part + ' ÷ 3/5 = ' + part + ' × 5/3 = ' + tot + ' pages (ne multiplie surtout pas directement par 3/5 !).',
        { mode: 'fill', trap: 'Trouver le tout à partir d\'une fraction connue' });
    },
    function () { // T16 「0 沒有倒數，1 的倒數是 1」（概念辨析）
      return H.mkQ(2, 'Parmi les affirmations suivantes sur l\'« inverse », laquelle est FAUSSE ?',
        'L\'inverse de 0 est 0',
        ['L\'inverse de 1 est 1', 'L\'inverse d\'une fraction propre est toujours supérieur à 1', 'Le produit de deux nombres inverses l\'un de l\'autre vaut toujours 1'],
        'Aucun nombre multiplié par 0 ne peut égaler 1 (et le dénominateur ne peut pas être 0), donc 0 n\'a pas d\'inverse !',
        { mode: 'mc', trap: '0 n\'a pas d\'inverse' });
    },
    function () { // T17 陷阱：問「平均每小時走幾公里」vs「走 1 公里要幾小時」（誰是被除數！）
      // 3/4 小時走了 3 公里 -> 每小時 = 3 ÷ 3/4 = 4 公里；走 1 公里 = 3/4 ÷ 3 = 1/4 小時
      return H.mkQ(2, H.pick(H.NAMES) + ' Marcher 3 km prend 3/4 d\'heure. En moyenne, combien d\'heures faut-il pour parcourir 1 km ?',
        '1/4 d\'heure', ['4 heures', '2 1/4 heures', '3/4 d\'heure'],
        'Lis bien l\'énoncé pour voir que l\'unité demandée est l\'« heure » ! Place donc les heures en dividende : 3/4 ÷ 3 = 1/4 d\'heure (3 ÷ 3/4 = 4 donne 4 km par heure !).',
        { mode: 'mc', trap: 'Problème de retour à l\'unité avec fractions : distinguer dividende et diviseur' });
    },
    function () { // T18 忘記化簡或誤把被除數翻轉陷阱
      return H.mkQ(2, 'Pour calculer « 2/3 ÷ 4/5 », quelle transformation est CORRECTE ?',
        '2/3 × 5/4', ['3/2 × 4/5', '3/2 × 5/4', '2/3 × 4/5'],
        'Règle de division des fractions : on garde la première fraction, on change ÷ en × et on inverse la deuxième : seul le diviseur 4/5 devient 5/4.',
        { mode: 'mc', trap: 'Ne jamais inverser le dividende' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 已知「餘下數量」逆推原總量（除以 (1 − 3/8)！）
      var left = H.pick([25, 35, 45, 55]); // 餘下佔 5/8 -> 原 = left × 8 / 5
      var tot = (left * 8) / 5;
      return H.mkQ(3, 'Une équipe construit une piste cyclable. Elle a déjà aménagé les 3/8 de la longueur totale et il reste encore ' + left + ' km à construire. Quelle est la longueur totale de cette piste cyclable ? (Écris l\'expression avec des parenthèses)',
        tot + ' km', [H.fmt(H.rd(left * 8 / 3, 1)) + ' km', (left + 15) + ' km', (tot - left) + ' km'],
        'Il reste ' + left + ' km, ce qui correspond à (1 − 3/8) = 5/8 du total ; longueur totale = ' + left + ' ÷ (1 − 3/8) = ' + tot + ' km.',
        { mode: 'word', trap: 'Retrouver le total à partir du reste connu' });
    },
    function () { // T20 複雜分數四則混合（括號＋先乘除後加減）
      // (3 又 1/2 - 1 又 3/4) ÷ 7/8 + 1/2 = (7/4 × 8/7) + 1/2 = 2 + 1/2 = 2 又 1/2
      return H.mkQ(3, 'Calcule : (3 1/2 − 1 3/4) ÷ 7/8 + 1/2 = ? (simplifie au maximum)',
        '2 1/2', ['2', '1 1/2', '3 1/2'],
        'Entre parenthèses : 3 2/4 − 1 3/4 = 1 3/4 = 7/4 ; puis on divise : 7/4 × 8/7 = 2 ; enfin on ajoute 1/2 pour obtenir 2 1/2.',
        { mode: 'word', trap: 'Calcul en 3 étapes : nombre mixte avec retenue, division par l\'inverse et addition' });
    }
  ];

  // =========================================================================
  // 05. MATH-P5-05-DEC3：千分位認識與小數、分數互化（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-05-DEC3'] = [
    function () { // T01 認識千分位數位
      var d = H.ri(2, 9);
      return H.mkQ(1, 'Dans le nombre décimal « 4.18 ' + d + ' », quelle est la valeur représentée par le chiffre « ' + d + ' » correspond à quel rang ?',
        'millièmes', ['centièmes', 'dixièmes', 'dix-millièmes'],
        'Après le point décimal, le 1er chiffre est celui des dixièmes, le 2e celui des centièmes et le 3e celui des millièmes.', { mode: 'fill' });
    },
    function () { // T02 千分位數字代表數值
      var d = H.ri(2, 9);
      return H.mkQ(1, 'Dans « 7.05 ' + d + ' », quelle est la valeur représentée par le chiffre « ' + d + ' » représente quelle valeur ?',
        '0.00' + d, ['0.0' + d, '0.' + d, String(d * 1000)],
        d + ' est au rang des millièmes et représente ' + d + '/1000 = 0.00' + d + '。', { mode: 'mc' });
    },
    function () { // T03 三位小數讀法（小數部分逐字讀！）
      return H.mkQ(1, 'Comment lit-on correctement le nombre décimal « 12.045 » ?',
        'douze point zéro quatre cinq', ['douze point zéro quarante-cinq', 'douze point quarante-cinq', 'un deux point zéro quatre cinq'],
        'La partie entière se lit normalement « douze », tandis que la partie décimale se lit chiffre par chiffre « zéro quatre cinq », et non « quarante-cinq ».', { mode: 'mc' });
    },
    function () { // T04 常見分數化小數（分母 8：1/8=0.125, 3/8=0.375...）
      var n = H.pick([1, 3, 5, 7]);
      var dec = (n / 8).toFixed(3);
      return H.mkQ(1, 'Convertis la fraction ' + n + '/8 en nombre décimal :', dec,
        [(n / 8 + 0.05).toFixed(3), '0.' + n + '8', (n * 0.12).toFixed(2)],
        n + ' ÷ 8 = ' + dec + ' (à retenir par cœur : 1/8 = 0.125).', { mode: 'fill' });
    },
    function () { // T05 帶分數化小數
      var w = H.ri(2, 6), pair = H.pick([[3, 4, '75'], [3, 8, '375'], [7, 20, '35'], [9, 25, '36']]);
      var ans = w + '.' + pair[2];
      return H.mkQ(1, 'Convertis le nombre mixte ' + w + ' et ' + pair[0] + '/' + pair[1] + ' en nombre décimal :',
        ans, [w + '.' + pair[0] + pair[1], '0.' + pair[2], (w + 1) + '.' + pair[2]],
        'La partie entière ne change pas ; on convertit la partie fractionnaire en décimal pour obtenir ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 兩位小數化最簡分數
      var pair = H.pick([[0.24, '6/25'], [0.35, '7/20'], [0.45, '9/20'], [0.64, '16/25'], [0.85, '17/20']]);
      return H.mkQ(1, 'Convertis le nombre décimal ' + pair[0] + ' en fraction irréductible :', pair[1],
        [Math.round(pair[0] * 100) + '/100', '1/4', '3/5'],
        pair[0] + ' = ' + Math.round(pair[0] * 100) + '/100, ce qui donne comme fraction irréductible ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T07 三位小數化最簡分數（0.125 = 1/8 等）
      var pair = H.pick([[0.125, '1/8'], [0.375, '3/8'], [0.625, '5/8'], [0.875, '7/8'], [0.025, '1/40']]);
      return H.mkQ(1, 'Convertis le nombre décimal ' + pair[0] + ' en fraction irréductible :', pair[1],
        [Math.round(pair[0] * 1000) + '/1000', '1/4', '3/10'],
        'En divisant le numérateur et le dénominateur par leur PGCD, on obtient la fraction irréductible ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T08 大於 1 的小數化最簡帶分數
      var w = H.ri(2, 5), pair = H.pick([[0.4, '2/5'], [0.75, '3/4'], [0.125, '1/8'], [0.6, '3/5']]);
      return H.mkQ(1, 'Convertis le nombre décimal ' + (w + pair[0]) + ' en nombre mixte irréductible :',
        w + ' et ' + pair[1], [w + ' et 1/2', (w + 1) + ' et ' + pair[1], pair[1]],
        'La partie entière s\'écrit ' + w + ', et la partie décimale ' + pair[0] + ' devient ' + pair[1] + ', soit au total ' + w + ' et ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T09 三位小數加減法（對齊小數點）
      var a = 4.325, b = 1.875;
      return H.mkQ(1, 'Calcule : 4.325 + 1.875 = ? (supprime les zéros inutiles à la fin)',
        '6.2', ['6.200', '5.2', '6.19'],
        '4.325 + 1.875 = 6.200 ; en supprimant les zéros inutiles à la fin, on écrit 6.2.', { mode: 'fill' });
    },
    function () { // T10 毫升化升（三位小數表示）
      var ml = H.pick([350, 425, 680, 1250, 2075]);
      var ans = H.fmt(ml / 1000, 3);
      return H.mkQ(1, 'Décompose ' + ml + ' mL en L (en écriture décimale) :',
        ans + ' L', [H.fmt(ml / 100, 2) + ' L', H.fmt(ml / 10, 1) + ' L', ml + ' L'],
        '1 L = 1000 mL : ' + ml + ' ÷ 1000 = ' + ans + ' L.', { mode: 'fill' });
    },
    function () { // T11 克化公斤（三位小數）
      var g = H.pick([250, 625, 1080, 3005]);
      var ans = H.fmt(g / 1000, 3);
      return H.mkQ(1, 'Un sac de pommes pèse ' + g + ' g. Combien pèse-t-il en kg ? (en écriture décimale)',
        ans + ' kg', [H.fmt(g / 100, 2) + ' kg', (g * 1000) + ' kg', H.fmt(g / 10, 1) + ' kg'],
        g + ' ÷ 1000 = ' + ans + ' kg.', { mode: 'fill' });
    },
    function () { // T12 除不盡分數化小數取至兩位（例如 2/3 ≈ 0.67）
      var pair = H.pick([['2/3', '0.67', '0.66', '0.6', '0.7'], ['5/6', '0.83', '0.84', '0.8', '0.85'], ['4/7', '0.57', '0.58', '0.56', '0.6']]);
      return H.mkQ(1, 'Convertis la fraction ' + pair[0] + ' en nombre décimal (arrondi au centième, soit 2 chiffres après le point) :',
        pair[1], [pair[2], pair[3], pair[4]], 'On divise jusqu\'au 3e chiffre après le point puis on arrondit, ce qui donne ' + pair[1] + '。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 小數比較大小（位數多 ≠ 數值大：0.4 > 0.399！）
      return H.mkQ(2, 'Range ces quatre nombres décimaux du plus grand au plus petit (tout doit être juste) : 0.4, 0.399, 0.405, 0.049',
        '0.405 > 0.4 > 0.399 > 0.049',
        ['0.405 > 0.399 > 0.049 > 0.4', '0.399 > 0.405 > 0.049 > 0.4', '0.4 > 0.405 > 0.399 > 0.049'],
        'Compare avec 3 décimales : 0.405 > 0.400 > 0.399 > 0.049 (attention : plus de chiffres ne veut pas dire plus grand !).',
        { mode: 'mc', trap: 'Plus de décimales ne signifie pas un plus grand nombre' });
    },
    function () { // T14 分數與小數混合排序（全對才給分！）
      return H.mkQ(2, 'Range « 3/8, 0.38, 2/5, 0.308 » du plus petit au plus grand (tout doit être juste) :',
        '0.308 < 3/8 < 0.38 < 2/5',
        ['3/8 < 0.308 < 0.38 < 2/5', '0.308 < 0.38 < 3/8 < 2/5', '0.308 < 2/5 < 3/8 < 0.38'],
        'Convertis tout à 3 décimales : 0.308 < 0.375 (3/8) < 0.380 < 0.400 (2/5).',
        { mode: 'mc', trap: 'Comparer et ranger fractions et décimaux à 3 décimales' });
    },
    function () { // T15 近似值末尾的「0」不可刪去（例如 3.996 取至百分位 = 4.00！）
      return H.mkQ(2, 'Quel est l\'arrondi correct de « 3.996 » au centième (2 chiffres après le point) ?',
        '4.00', ['4', '3.99', '3.90'],
        'Le 6 des millièmes entraîne une retenue en chaîne qui donne 4.00 ; pour l\'arrondi au centième, les deux zéros finaux indiquent la précision et doivent être gardés : 4.00 !',
        { mode: 'mc', trap: 'Conserver les zéros finaux significatifs après un arrondi' });
    },
    function () { // T16 小數點退位減法（整數減三位小數：10 − 2.045）
      var ans = '7.955';
      return H.mkQ(2, 'Calcule : 10 − 2.045 = ?',
        ans, ['8.045', '7.055', '8.955'],
        'Écris 10 sous la forme 10.000 puis soustrais avec retenues successives : 10.000 − 2.045 = 7.955.',
        { mode: 'fill', trap: 'Soustraction d\'un décimal à 3 chiffres à un entier en complétant par des 0' });
    },
    function () { // T17 複名數單位轉換陷阱（3 公斤 45 克 ＝ 3.045 公斤 ≠ 3.45 公斤！）
      var kg = H.ri(2, 6), g = H.pick([25, 45, 60, 85]);
      var ans = kg + '.0' + g;
      return H.mkQ(2, 'Écris « ' + kg + ' kg ' + g + ' g » en kg sous forme décimale :',
        ans + ' kg', [kg + '.' + g + ' kg', (kg * 1000 + g) + ' kg', kg + '.00' + g + ' kg'],
        g + ' g = ' + g + '/1000 kg = 0.0 ' + g + ' kg, donc au total ' + ans + ' kg (n\'oublie pas le 0 des dixièmes en écrivant ' + kg + '.' + g + '!)。',
        { mode: 'mc', trap: 'Oubli du 0 aux dixièmes lors de la conversion en décimal' });
    },
    function () { // T18 問「0.45 裡面有多少個 0.001（千分之一）」？
      var d = H.pick([0.35, 0.45, 0.62, 1.2]);
      var cnt = Math.round(d * 1000);
      return H.mkQ(2, 'Le nombre décimal « ' + d + ' » contient combien de 0.001 (millièmes) au total ?',
        cnt + ' pommes', [Math.round(d * 100) + ' pommes', Math.round(d * 10) + ' pommes', '5'],
        d + ' ÷ 0.001 = ' + cnt + ' (ne regarde pas seulement le chiffre des millièmes pour répondre 0 ou 5 !).',
        { mode: 'fill', trap: 'Nombre total de millièmes dans un nombre décimal' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 介乎兩數之間的無限多個小數（找三位小數）
      return H.mkQ(3, 'Lequel des nombres suivants est compris entre « 3/8 » et « 2/5 » ?',
        '0.385', ['0.37', '0.405', '0.35'],
        '3/8 = 0.375 et 2/5 = 0.400 ; seul 0.385 est compris entre 0.375 et 0.400.',
        { mode: 'mc', trap: 'Encadrer entre deux fractions converties en décimaux' });
    },
    function () { // T20 三位小數反推四捨五入至百分位後為 2.50 的最大與最小原數差
      return H.mkQ(3, 'Un nombre décimal à 3 chiffres arrondi au centième donne 2.50. Quelle est la différence entre sa plus grande et sa plus petite valeur possible ?',
        '0.009', ['0.01', '0.005', '0.004'],
        'Le maximum est 2.504 et le minimum est 2.495 ; leur différence est 2.504 − 2.495 = 0.009.',
        { mode: 'word', trap: 'Écart entre les bornes d\'un arrondi à 3 décimales' });
    }
  ];

  // =========================================================================
  // 06. MATH-P5-06-DECSHIFT：小數乘除 10、100、1000（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-06-DECSHIFT'] = [
    function () { // T01 小數乘 10
      var a = H.pick([0.48, 3.25, 12.06, 0.075]);
      var ans = H.fmt(a * 10, 3);
      return H.mkQ(1, 'Calcule : ' + a + ' × 10 = ?', ans, [H.fmt(a * 100, 3), H.fmt(a / 10, 4), String(a)],
        'Multiplier par 10 décale le point décimal de 1 rang vers la droite, ce qui donne ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 小數乘 100
      var a = H.pick([0.085, 2.4, 1.07, 0.63]);
      var ans = H.fmt(a * 100, 2);
      return H.mkQ(1, 'Calcule : ' + a + ' × 100 = ?', ans, [H.fmt(a * 10, 3), H.fmt(a * 1000, 1), H.fmt(a / 100, 4)],
        'Multiplier par 100 décale le point décimal de 2 rangs vers la droite (en ajoutant des 0 si besoin), ce qui donne ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 小數乘 1000
      var a = H.pick([0.04, 1.25, 0.308, 4.5]);
      var ans = H.fmt(a * 1000, 1);
      return H.mkQ(1, 'Calcule : ' + a + ' × 1000 = ?', ans, [H.fmt(a * 100, 2), H.fmt(a * 10, 3), H.fmt(a * 10000, 1)],
        'Multiplier par 1000 décale le point décimal de 3 rangs vers la droite (en ajoutant des 0 si besoin), ce qui donne ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 小數除以 10
      var a = H.pick([4.6, 0.85, 32.4, 105]);
      var ans = H.fmt(a / 10, 3);
      return H.mkQ(1, 'Calcule : ' + a + ' ÷ 10 = ?', ans, [H.fmt(a * 10, 2), H.fmt(a / 100, 4), String(a)],
        'Diviser par 10 décale le point décimal de 1 rang vers la gauche, ce qui donne ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 小數除以 100
      var a = H.pick([6.5, 48, 0.9, 125.4]);
      var ans = H.fmt(a / 100, 4);
      return H.mkQ(1, 'Calcule : ' + a + ' ÷ 100 = ?', ans, [H.fmt(a / 10, 3), H.fmt(a / 1000, 5), H.fmt(a * 100, 1)],
        'Diviser par 100 décale le point décimal de 2 rangs vers la gauche (en ajoutant des 0 devant si besoin), ce qui donne ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 小數除以 1000
      var a = H.pick([75, 420, 8.5, 1650]);
      var ans = H.fmt(a / 1000, 4);
      return H.mkQ(1, 'Calcule : ' + a + ' ÷ 1000 = ?', ans, [H.fmt(a / 100, 3), H.fmt(a / 10, 2), H.fmt(a * 1000, 1)],
        'Diviser par 1000 décale le point décimal de 3 rangs vers la gauche, ce qui donne ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 單位換算：米化厘米（× 100）
      var m = H.pick([1.45, 0.08, 3.6, 2.05]);
      var ans = H.fmt(m * 100, 1);
      return H.mkQ(1, m + ' m = combien de cm ?', ans + ' centimètres',
        [H.fmt(m * 10, 2) + ' centimètres', H.fmt(m * 1000, 1) + ' centimètres', H.fmt(m / 100, 4) + ' centimètres'],
        '1 m = 100 cm ; pour passer à une unité plus petite, on multiplie par 100 : ' + m + ' × 100 = ' + ans + ' centimètres.', { mode: 'fill' });
    },
    function () { // T08 單位換算：厘米化米（÷ 100）
      var cm = H.pick([45, 8, 136, 205]);
      var ans = H.fmt(cm / 100, 2);
      return H.mkQ(1, cm + ' cm = combien de m ?', ans + ' m',
        [H.fmt(cm / 10, 1) + ' m', H.fmt(cm / 1000, 3) + ' m', (cm * 100) + ' m'],
        'Pour passer à une unité plus grande, on divise par 100 : ' + cm + ' ÷ 100 = ' + ans + ' m.', { mode: 'fill' });
    },
    function () { // T09 單位換算：公里化米（× 1000）
      var km = H.pick([0.65, 2.08, 4.5, 0.09]);
      var ans = H.fmt(km * 1000, 1);
      return H.mkQ(1, 'Un sentier de randonnée mesure ' + km + ' km, soit combien de m ?', ans + ' m',
        [H.fmt(km * 100, 1) + ' m', H.fmt(km * 10, 2) + ' m', H.fmt(km / 1000, 5) + ' m'],
        '1 km = 1000 m : ' + km + ' × 1000 = ' + ans + ' m.', { mode: 'fill' });
    },
    function () { // T10 100 張影印紙總厚求 1 張厚（÷ 100）
      var thick = H.pick([1.2, 0.9, 1.5, 0.8]); // cm -> 1張 mm or cm
      var ans = H.fmt(thick / 100, 4);
      return H.mkQ(1, 'Une pile de 100 feuilles de papier identiques a une épaisseur totale de ' + thick + ' cm. Quelle est l\'épaisseur moyenne d\'une feuille en cm ?',
        ans + ' cm', [H.fmt(thick / 10, 3) + ' cm', H.fmt(thick * 100, 1) + ' cm', H.fmt(thick / 1000, 5) + ' cm'],
        thick + ' ÷ 100 = ' + ans + ' cm。', { mode: 'fill' });
    },
    function () { // T11 填乘數／除數（3.45 × □ = 345）
      return H.mkQ(1, 'Complète avec le bon nombre : 0.72 × □ = 720. Que vaut □ ?',
        '1000', ['100', '10', '10000'],
        'Le point décimal de 0.72 se décale de 3 rangs vers la droite pour devenir 720, donc on multiplie par 1000.', { mode: 'fill' });
    },
    function () { // T12 買 100 件小文具總價
      var p = H.pick([2.5, 3.8, 4.2, 0.65]);
      var ans = H.money(p * 100);
      return H.mkQ(1, 'Chaque classeur coûte ' + H.money(p) + ', combien l\'école doit-elle payer au total pour en commander 100 ?',
        ans, [H.money(p * 10), H.money(p * 1000), H.money(p + 100)],
        p + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 乘以 0.1 / 0.01 等同除以 10 / 100（方向極易搞反！）
      var a = H.pick([36.5, 4.8, 125, 0.7]);
      var ans = H.fmt(a * 0.01, 4);
      return H.mkQ(2, 'Calcule : ' + a + ' × 0.01 = ?', ans,
        [H.fmt(a * 100, 1), H.fmt(a * 0.1, 3), H.fmt(a * 0.001, 5)],
        'Piège : multiplier par 0.01 (soit 1/100) diminue le nombre et décale le point décimal de 2 rangs vers la GAUCHE, donnant ' + ans + ' (ne décale pas vers la droite dès que tu vois × !).',
        { mode: 'mc', trap: 'Multiplier par 0.01 décale de 2 rangs vers la gauche' });
    },
    function () { // T14 除以 0.1 / 0.01 等同乘以 10 / 100（反向右移！）
      var a = H.pick([2.45, 0.38, 6.4, 0.09]);
      var ans = H.fmt(a * 100, 2);
      return H.mkQ(2, 'Calcule : ' + a + ' ÷ 0.01 = ?', ans,
        [H.fmt(a / 100, 4), H.fmt(a * 10, 3), H.fmt(a * 1000, 1)],
        'Piège : diviser par 0.01 revient à multiplier par 100, ce qui décale le point décimal de 2 rangs vers la DROITE, donnant ' + ans + '!',
        { mode: 'mc', trap: 'Diviser par 0.01 décale de 2 rangs vers la droite' });
    },
    function () { // T15 連續移位：先乘 100 再除以 1000
      var a = H.pick([4.56, 12.8, 0.75]);
      var ans = H.fmt(a / 10, 4);
      return H.mkQ(2, 'Décompose ' + a + ' est multiplié par 100 puis divisé par 1000. Quel nombre obtient-on à la fin ?',
        ans, [H.fmt(a * 10, 3), H.fmt(a / 100, 4), String(a)],
        '2 rangs à droite puis 3 rangs à gauche = 1 rang net vers la gauche, ce qui donne ' + ans + '。',
        { mode: 'fill', trap: 'Déplacement net après plusieurs décalages du point décimal' });
    },
    function () { // T16 「元」與「角／分」或「米」與「毫米」跨兩級換算（× 1000）
      var m = H.pick([0.05, 0.24, 1.3]);
      var ans = H.fmt(m * 1000, 1);
      return H.mkQ(2, 'Décompose ' + m + ' m en millimètres (mm) :', ans + ' mm',
        [H.fmt(m * 100, 1) + ' mm', H.fmt(m * 10, 2) + ' mm', H.fmt(m / 1000, 5) + ' mm'],
        '1 m = 100 cm = 1000 mm ! ' + m + ' × 1000 = ' + ans + ' mm (ne multiplie pas seulement par 100 !).',
        { mode: 'fill', trap: 'Convertir des m directement en mm : multiplier par 1000' });
    },
    function () { // T17 面積單位換算陷阱（1 m² = 10000 cm²，不是 100 cm²！！）
      var m2 = H.pick([0.35, 1.2, 2.5]);
      var ans = Math.round(m2 * 10000);
      return H.mkQ(2, 'Convertis l\'aire de ' + m2 + ' m² en cm² :',
        ans + ' cm²', [H.fmt(m2 * 100) + ' cm²', H.fmt(m2 * 1000) + ' cm²', H.fmt(m2 / 100, 4) + ' cm²'],
        'Pour les aires, le facteur de conversion est 100 × 100 = 10000 ! ' + m2 + ' × 10000 = ' + ans + ' cm² (ne multiplie pas par 100 par erreur !).',
        { mode: 'mc', trap: '1 m² = 10000 cm² (et non 100)' });
    },
    function () { // T18 除以 20 / 500 巧算轉化（÷ 500 = × 2 ÷ 1000）
      var a = H.pick([35, 45, 65, 85]);
      var ans = H.fmt(a / 500, 3);
      return H.mkQ(2, 'Calcule : ' + a + ' ÷ 500 = ?', ans,
        [H.fmt(a / 50, 2), H.fmt(a / 5000, 4), H.fmt(a * 2 / 100, 2)],
        'Multiplie numérateur et dénominateur par 2 : (' + a + ' × 2) ÷ 1000 = ' + (a * 2) + ' ÷ 1000 = ' + ans + '。',
        { mode: 'fill', trap: 'Transformer ÷ 500 en ÷ 1000 par décalage' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 小數點移位差倍問題（向右移一位比原數多 10.8，求原數！）
      var orig = H.pick([1.2, 1.5, 2.4, 3.6]);
      var diff = H.rd(orig * 9, 1);
      return H.mkQ(3, 'Après avoir décalé le point décimal d\'un nombre d\'un rang vers la droite, le nouveau nombre dépasse l\'ancien de ' + H.fmt(diff) + '. Quel était le nombre de départ ?',
        H.fmt(orig), [H.fmt(H.rd(diff / 10, 2)), H.fmt(H.rd(orig * 10, 1)), H.fmt(H.rd(diff / 11, 2))],
        'Décaler d\'un rang vers la droite multiplie par 10, soit une hausse de (10 − 1) = 9 fois le nombre de départ ! Nombre de départ = ' + H.fmt(diff) + ' ÷ 9 = ' + H.fmt(orig) + '。',
        { mode: 'word', trap: 'Décalage d\'un rang à droite et différence (÷ 9)' });
    },
    function () { // T20 小數點向左移一位與原數之和求原數（÷ 11！）
      var orig = H.pick([12, 23, 35, 46]);
      var sum = H.rd(orig * 1.1, 1);
      return H.mkQ(3, 'Après avoir décalé le point décimal d\'un nombre d\'un rang vers la gauche, la somme du nouveau nombre et de l\'ancien vaut ' + H.fmt(sum) + '. Quel était le nombre de départ ?',
        String(orig), [H.fmt(orig / 10, 1), H.fmt(H.rd(sum / 10, 2)), String(orig + 1)],
        'Le nouveau nombre vaut 1 part et l\'ancien 10 parts, soit 11 parts au total ! Nouveau nombre = ' + H.fmt(sum) + ' ÷ 11 = ' + H.fmt(orig / 10, 1) + ', nombre de départ = ' + orig + '。',
        { mode: 'word', trap: 'Décalage d\'un rang à gauche et somme (÷ 11)' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['fr'];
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
      return H.mkQ(1, 'Calcule : ' + H.fmt(a / 10, 1) + ' × ' + k + ' =',
        H.fmt(v, 1), [H.fmt(v * 10, 0), H.fmt(v / 10, 2), H.fmt(H.rd(v + k * 0.1, 1), 1)],
        'Calcule d\'abord avec les entiers ' + a + ' × ' + k + ' = ' + (a * k) + ', le produit a 1 chiffre après le point, soit ' + H.fmt(v, 1) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數 × 整數
      var a = H.ri(105, 395);
      if (a % 5 === 0) a += 2;
      var k = H.ri(3, 7);
      var v = H.rd((a / 100) * k, 2);
      return H.mkQ(1, 'Calcule : ' + (a / 100).toFixed(2) + ' × ' + k + ' =',
        H.fmt(v, 2), [H.fmt(v * 10, 1), H.fmt(v / 10, 3), H.fmt(H.rd(v + 0.1, 2), 2)],
        'Calcule d\'abord ' + a + ' × ' + k + ' = ' + (a * k) + ', puis place 2 chiffres après le point en partant de la droite, soit ' + H.fmt(v, 2) + '。', { mode: 'fill' });
    },
    function () { // T03 一位小數 × 一位小數
      var a = H.ri(11, 49), b = H.ri(12, 39);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      if ((a * b) % 10 === 0) b += 1;
      var v = H.rd((a / 10) * (b / 10), 2);
      return H.mkQ(1, 'Calcule : ' + H.fmt(a / 10, 1) + ' × ' + H.fmt(b / 10, 1) + ' =',
        H.fmt(v, 2), [H.fmt(v * 10, 1), H.fmt(v / 10, 3), H.fmt(H.rd(v + 0.2, 2), 2)],
        'Chaque facteur a 1 chiffre après le point, donc le produit a 1 + 1 = 2 chiffres après le point : ' + a + ' × ' + b + ' = ' + (a * b) + ' → ' + H.fmt(v, 2) + '。', { mode: 'fill' });
    },
    function () { // T04 判斷積的小數位數（末尾無 0）
      var a = H.pick([1.23, 2.47, 3.19, 4.37]), b = H.pick([0.3, 1.7, 2.9]);
      return H.mkQ(1, 'Sans calculer la réponse exacte, détermine combien de chiffres après le point doit avoir le produit « ' + a + ' × ' + b + ' » :',
        '3 décimales', ['2 décimales', '4 décimales', '1 décimale'],
        a + ' a 2 décimales, ' + b + ' a 1 décimale, et le produit des derniers chiffres n\'est pas 0, donc le produit a 2 + 1 = 3 décimales.', { mode: 'mc' });
    },
    function () { // T05 已知整數積反推小數積
      var a = H.pick([23, 34, 46, 57]), b = H.pick([17, 19, 28, 39]);
      var prod = a * b;
      var ans = H.rd((a / 10) * (b / 100), 3);
      return H.mkQ(1, 'Sachant que ' + a + ' × ' + b + ' = ' + prod + ', sans poser l\'opération, écris directement le résultat de ' + H.fmt(a / 10, 1) + ' × ' + (b / 100).toFixed(2) + ' :',
        H.fmt(ans, 3), [H.fmt(ans * 10, 2), H.fmt(ans * 100, 1), H.fmt(ans / 10, 4)],
        'Les deux facteurs ont au total 1 + 2 = 3 décimales ; on décale la virgule de ' + prod + ' de 3 rangs vers la gauche pour obtenir ' + H.fmt(ans, 3) + '。', { mode: 'fill' });
    },
    function () { // T06 購物總價（單價小數 × 數量）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var price = H.pick([4.5, 6.8, 8.4, 12.6, 15.5]);
      var qty = H.ri(3, 7);
      var tot = H.rd(price * qty, 1);
      return H.mkQ(1, name + ' On achète ' + qty + ' pièces ' + item + ', chacun coûte ' + price.toFixed(1) + ' $. Combien faut-il payer au total ?',
        H.money(tot), [H.money(tot * 10), H.money(H.rd(tot - price, 1)), H.money(H.rd(tot + price, 1))],
        price.toFixed(1) + ' × ' + qty + ' = ' + H.fmt(tot, 1) + ' €.', { mode: 'fill' });
    },
    function () { // T07 純小數相乘（前位補 0）
      var a = H.pick([2, 3, 4, 6, 7]), b = H.pick([3, 4, 7, 8]);
      if ((a * b) % 10 === 0) b = 7;
      var v = H.rd((a / 10) * (b / 100), 3);
      return H.mkQ(1, 'Calcule : 0. ' + a + ' × 0.0' + b + ' =',
        H.fmt(v, 3), [H.fmt(v * 10, 2), H.fmt(v * 100, 1), H.fmt(v / 10, 4)],
        a + ' × ' + b + ' = ' + (a * b) + ', le produit doit avoir 1 + 2 = 3 décimales ; s\'il manque des chiffres, on ajoute des 0 devant pour obtenir ' + H.fmt(v, 3) + '。', { mode: 'fill' });
    },
    function () { // T08 長方形面積（小數邊長）
      var L = H.pick([3.5, 4.2, 5.4, 6.5]), W = H.pick([2.4, 1.8, 3.2, 2.6]);
      var area = H.rd(L * W, 2);
      return H.mkQ(1, 'Une feuille cartonnée rectangulaire mesure ' + L + ' cm de long et ' + W + ' cm de large. Quelle est son aire en cm² ?',
        H.fmt(area, 2) + ' cm²', [H.fmt(H.rd((L + W) * 2, 1), 1) + ' cm²', H.fmt(H.rd(area * 10, 1), 1) + ' cm²', H.fmt(H.rd(area / 2, 2), 2) + ' cm²'],
        'Aire du rectangle = longueur × largeur = ' + L + ' × ' + W + ' = ' + H.fmt(area, 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 積與原數的大小比較（乘以小於 1 或大於 1）
      var a = H.pick([3.8, 5.6, 7.4, 9.2]), b = H.pick([0.65, 0.82, 0.49]);
      return H.mkQ(1, 'Sans calculer, indique quelle opération a un produit « inférieur à ' + a + '"?',
        a + ' × ' + b, [a + ' × 1.05', a + ' × 1.2', a + ' × 1'],
        'Lorsqu\'on multiplie un nombre positif par un nombre décimal inférieur à 1 (' + b + '), le produit est plus petit que le nombre de départ.', { mode: 'mc' });
    },
    function () { // T10 積取近似值至十分位
      var a = H.pick([2.34, 3.17, 4.28, 1.86]), b = H.pick([1.4, 2.3, 1.7]);
      var exact = H.rd(a * b, 3);
      var ans = H.rd(exact, 1);
      return H.mkQ(1, 'Calcule ' + a + ' × ' + b + ', puis arrondis le résultat au « dixième » près :',
        ans.toFixed(1), [H.rd(exact, 2).toFixed(2), H.rd(ans + 0.1, 1).toFixed(1), H.rd(ans - 0.1, 1).toFixed(1)],
        'Le produit exact est ' + exact + ', en arrondissant au dixième d\'après le chiffre des centièmes, on obtient ' + ans.toFixed(1) + '。', { mode: 'fill' });
    },
    function () { // T11 估算小數乘法
      var a = H.pick([4.92, 6.08, 7.95, 8.12]), b = H.pick([3.04, 4.96, 5.02]);
      var est = Math.round(a) * Math.round(b);
      return H.mkQ(1, 'Lequel des nombres suivants est le plus proche de l\'estimation de « ' + a + ' × ' + b + ' » ?',
        String(est), [String(est + 10), String(Math.max(1, est - 10)), String(est * 10)],
        'Décompose ' + a + ' ≈ ' + Math.round(a) + ', ' + b + ' ≈ ' + Math.round(b) + ', le produit estimé est d\'environ ' + Math.round(a) + ' × ' + Math.round(b) + ' = ' + est + '。', { mode: 'mc' });
    },
    function () { // T12 簡便計算（0.25 × 4 / 0.125 × 8）
      var pack = H.pick([
        ['0.25 × ' + H.pick([3.7, 5.3, 7.9]) + ' × 4', 1],
        ['0.125 × ' + H.pick([4.6, 6.2, 8.4]) + ' × 8', 1]
      ]);
      var mid = parseFloat(pack[0].split('×')[1].trim());
      return H.mkQ(1, 'Calcule astucieusement en utilisant la commutativité de la multiplication : ' + pack[0] + ' =',
        H.fmt(mid, 1), [H.fmt(mid * 10, 0), H.fmt(H.rd(mid / 2, 2), 2), H.fmt(H.rd(mid * 2, 1), 1)],
        'Regroupe d\'abord pour obtenir 1 (0.25 × 4 = 1 ou 0.125 × 8 = 1), puis multiplie par ' + mid + ', ce qui donne ' + H.fmt(mid, 1) + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 末尾出現 0 化簡後的實際小數位數
      var pack = H.pick([
        [1.25, 0.4, '0.5', '1 décimale'],
        [2.5, 0.4, '1', '0 décimale (nombre entier)'],
        [0.16, 0.25, '0.04', '2 décimales']
      ]);
      return H.mkQ(2, 'Calcule « ' + pack[0] + ' × ' + pack[1] + ' » ; en supprimant les zéros inutiles à la fin, quelle est la réponse la plus simple ?',
        pack[2], [pack[2] + '00', H.fmt(parseFloat(pack[2]) * 10, 2), H.fmt(parseFloat(pack[2]) / 10, 3)],
        pack[0] + ' × ' + pack[1] + ' produit un 0 à la fin ; après suppression des zéros inutiles à la fin, on obtient ' + pack[2] + '(' + pack[3] + ')。', { mode: 'fill', trap: 'Suppression des zéros finaux et nombre de décimales' });
    },
    function () { // T14 [陷阱] 付款找回（含混合購物）
      var name = H.pick(H.NAMES), s = H.pick(H.ITEMS_SNACK);
      var p = H.pick([6.8, 7.5, 8.6, 9.4]);
      var q = H.ri(3, 5);
      var paid = 50;
      var change = H.rd(paid - p * q, 1);
      return H.mkQ(2, name + ' On achète ' + q + ' paquets ' + s + ', chaque paquet coûte ' + p.toFixed(1) + ' €. Elle paie avec un billet de 50 €. Combien d\'euros doit-on lui rendre ?',
        H.money(change), [H.money(H.rd(p * q, 1)), H.money(H.rd(change + 1, 1)), H.money(H.rd(change - 1, 1))],
        'Prix total = ' + p.toFixed(1) + ' × ' + q + ' = ' + H.fmt(p * q, 1) + ' € ; monnaie à rendre = 50 - ' + H.fmt(p * q, 1) + ' = ' + H.fmt(change, 1) + ' € (ne donne pas directement le prix total).',
        { mode: 'fill', trap: 'Oubli de soustraire le total pour trouver la monnaie' });
    },
    function () { // T15 [陷阱] 隱藏數量「半打 / 一打」× 小數單價
      var adult = H.pick(H.ADULTS), snack = H.pick(['tartelette aux œufs', 'pain', 'jus de fruit', 'pomme']);
      var unitP = H.pick([4.5, 5.5, 6.5, 7.5]);
      var isDozen = H.ri(0, 1) === 1;
      var cnt = isDozen ? 12 : 6;
      var lbl = isDozen ? 'une douzaine' : 'une demi-douzaine';
      var ans = H.rd(unitP * cnt, 1);
      return H.mkQ(2, adult + ' a acheté au magasin « ' + lbl + '"' + snack + ', chacun coûte ' + unitP.toFixed(1) + ' $. Combien faut-il payer au total ?',
        H.money(ans), [H.money(H.rd(unitP * (isDozen ? 6 : 12), 1)), H.money(H.rd(unitP * 10, 1)), H.money(H.rd(ans + unitP, 1))],
        lbl + ' C\'est-à-dire ' + cnt + ' unités ; il faut payer ' + unitP.toFixed(1) + ' × ' + cnt + ' = ' + H.fmt(ans, 1) + ' €.',
        { mode: 'fill', trap: 'Quantité implicite (douzaine / demi-douzaine)' });
    },
    function () { // T16 [陷阱] 單位換算混用（米/厘米 或 升/毫升）
      var lenM = H.pick([1.25, 1.45, 2.35, 1.85]);
      var n = H.ri(3, 6);
      var cmAns = Math.round(lenM * n * 100);
      return H.mkQ(2, 'Un ruban mesure ' + lenM + ' m. Il faut un ruban pour faire 1 nœud ; pour faire ' + n + ' nœuds, combien de « centimètres » de ruban faut-il en tout ?',
        cmAns + ' centimètres', [H.fmt(H.rd(lenM * n, 2), 2) + ' centimètres', (cmAns / 10) + ' centimètres', (cmAns * 10) + ' centimètres'],
        'On calcule d\'abord la longueur totale : ' + lenM + ' × ' + n + ' = ' + H.fmt(H.rd(lenM * n, 2), 2) + ' m = ' + cmAns + ' cm (attention : la question demande des centimètres !).',
        { mode: 'fill', trap: 'Conversion entre mètres et centimètres' });
    },
    function () { // T17 [陷阱] 小數乘法分配律逆用（a×c + b×c）
      var c = H.pick([3.6, 4.8, 6.4, 7.5]);
      var a = H.pick([2.7, 3.4, 4.3, 6.2]);
      var b = H.rd(10 - a, 1);
      var ans = H.rd(c * 10, 1);
      return H.mkQ(2, 'Calcul astucieux : ' + c + ' × ' + a + ' + ' + c + ' × ' + b + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(c * 20, 1), 1), H.fmt(c, 1), H.fmt(H.rd(ans + c, 1), 1)],
        'Mets en facteur commun ' + c + '：' + c + ' × (' + a + ' + ' + b + ') = ' + c + ' × 10 = ' + H.fmt(ans, 1) + '。',
        { mode: 'fill', trap: 'Distributivité de la multiplication pour arrondir' });
    },
    function () { // T18 [陷阱] 價格含多餘資訊干擾
      var name = H.pick(H.NAMES);
      var pApple = H.pick([4.8, 5.4, 6.2]), pChoc = H.pick([12.5, 15.8]);
      var kg = H.pick([1.5, 2.5]);
      var ans = H.rd(pApple * kg, 2);
      return H.mkQ(2, 'Au magasin de fruits, les pommes coûtent ' + pApple.toFixed(1) + ' € le kg, et dans la boutique voisine, les chocolats coûtent ' + pChoc.toFixed(1) + ' €. ' + name + ' n\'a acheté que ' + kg + ' kg de pommes. Combien faut-il payer en euros ?',
        H.money(ans), [H.money(H.rd(ans + pChoc, 2)), H.money(H.rd(pChoc * kg, 2)), H.money(H.rd(pApple + kg, 2))],
        'Le prix du chocolat est une information inutile ; prix total des pommes = ' + pApple.toFixed(1) + ' × ' + kg + ' = ' + H.fmt(ans, 2) + ' €.',
        { mode: 'fill', trap: 'Information superflue (distracteur)' });
    },
    function () { // T19 [高階] 分段收費 / 套餐與散買比較（列式應用題）
      var name = H.pick(H.NAMES);
      var p1 = H.pick([14.5, 16.5, 18.5]), p2 = H.pick([8.4, 9.6, 10.8]);
      var n1 = 2, n2 = 3;
      var tot = H.rd(p1 * n1 + p2 * n2, 1);
      var paid = 100;
      var change = H.rd(paid - tot, 1);
      return H.mkQ(3, '(Problème avec calcul) ' + name + ' a acheté à la librairie ' + n1 + ' livres d\'histoires (à ' + p1.toFixed(1) + ' € pièce) et ' + n2 + ' cahiers d\'exercices (à ' + p2.toFixed(1) + ' € pièce). En payant avec 100 €, combien d\'euros doit-on lui rendre ? (Écris l\'expression avec des parenthèses)',
        H.money(change), [H.money(tot), H.money(H.rd(change + p2, 1)), H.money(H.rd(change - p2, 1))],
        'Expression : 100 - (' + p1.toFixed(1) + ' × ' + n1 + ' + ' + p2.toFixed(1) + ' × ' + n2 + ') = 100 − (' + H.fmt(p1 * n1, 1) + ' + ' + H.fmt(p2 * n2, 1) + ') = 100 − ' + H.fmt(tot, 1) + ' = ' + H.fmt(change, 1) + ' €.',
        { mode: 'word', trap: 'Multiplication de décimaux et calcul de monnaie avec parenthèses' });
    },
    function () { // T20 [高階] 的士／停車分段收費小數應用題
      var base = 29, extraRate = 1.9;
      var totalKm = H.pick([5, 6, 7]);
      var extraKm = totalKm - 2;
      var extraHalf = extraKm * 5; // 每 0.2 km 一跳
      var fare = H.rd(base + extraHalf * extraRate, 1);
      return H.mkQ(3, '(Problème) Le tarif d\'un taxi est de 29 € pour les 2 premiers km, puis de 1.9 € par tranche de 0.2 km supplémentaire (toute tranche entamée est due). M. Martin a parcouru exactement ' + totalKm + ' km. Combien d\'euros doit-il payer au total ?',
        H.money(fare), [H.money(H.rd(base + extraKm * extraRate, 1)), H.money(H.rd(base + totalKm * 5 * extraRate, 1)), H.money(H.rd(fare + 1.9, 1))],
        'Distance supplémentaire = ' + totalKm + ' − 2 = ' + extraKm + ' km, soit ' + extraKm + ' ÷ 0.2 = ' + extraHalf + ' tranches tarifaires ; prix de la course = 29 + ' + extraHalf + ' × 1.9 = 29 + ' + H.fmt(extraHalf * extraRate, 1) + ' = ' + H.fmt(fare, 1) + ' €.',
        { mode: 'word', trap: 'Tarification par tranches : soustraire la distance initiale' });
    }
  ];

  // =========================================================================
  // 08. MATH-P5-08-ALGEXPR：代數符號與代數式（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-08-ALGEXPR'] = [
    function () { // T01 省略乘號標準寫法
      var k = H.ri(3, 9), v = H.pick(['a', 'b', 'm', 'x', 'y']);
      return H.mkQ(1, 'Écris l\'expression littérale la plus simple pour « ' + v + ' × ' + k + '": ',
        k + v, [v + k, k + '+' + v, v + '×' + k],
        'Dans une expression littérale, le nombre s\'écrit devant la lettre et on supprime le signe « × », ce qui s\'écrit ' + k + v + '。', { mode: 'mc' });
    },
    function () { // T02 除以整數改寫成分數形式
      var k = H.ri(3, 8), v = H.pick(['a', 'n', 'p', 'x']);
      return H.mkQ(1, 'Écris l\'expression littérale pour « répartir équitablement ' + v + ' bonbons partagés équitablement entre ' + k + ' élèves, combien chacun en reçoit-il ? » :',
        v + '/' + k, [k + '/' + v, k + v, v + '−' + k],
        'La division s\'écrit généralement sous forme de fraction dans une expression littérale : ' + v + ' ÷ ' + k + ' = ' + v + '/' + k + '。', { mode: 'mc' });
    },
    function () { // T03 加法代數式（比某數多）
      var p = H.pickTwo(H.NAMES), d = H.ri(4, 15), v = H.pick(['x', 'y', 'a']);
      return H.mkQ(1, p[0] + ' Il y a ' + v + ' €, ' + p[1] + ' est plus grand(e) que ' + p[0] + ' plus ' + d + ' €. ' + p[1] + ' a combien d\'euros ?',
        v + ' + ' + d, [v + ' − ' + d, d + v, d + ' − ' + v],
        'ce qui dépasse ' + v + ' de ' + d + ', ce qui s\'écrit ' + v + ' + ' + d + '。', { mode: 'mc' });
    },
    function () { // T04 減法代數式（原有減去用去）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_SNACK);
      var tot = H.ri(20, 50), v = H.pick(['m', 'k', 'n']);
      return H.mkQ(1, name + ' avait ' + tot + ' pièces ' + item + ', après en avoir mangé ' + v + ' , combien en reste-t-il ?',
        tot + ' − ' + v, [v + ' − ' + tot, tot + ' + ' + v, tot + v],
        'Quantité restante = quantité initiale - quantité mangée = ' + tot + ' − ' + v + ' (attention à ne pas inverser en écrivant ' + v + ' − ' + tot + ')。', { mode: 'mc' });
    },
    function () { // T05 乘法代數式（單價 × 數量）
      var item = H.pick(H.ITEMS_STATIONERY), p = H.ri(6, 18), v = H.pick(['n', 'p', 'x']);
      return H.mkQ(1, 'À ' + item + ' coûte ' + p + ' € l\'unité, si on en achète ' + v + ' , combien faut-il payer en euros ?',
        p + v, [p + ' + ' + v, v + '/' + p, p + ' − ' + v],
        'Prix total = prix unitaire × quantité = ' + p + ' × ' + v + ' = ' + p + v + ' €.', { mode: 'mc' });
    },
    function () { // T06 兩步代數式（乘加）
      var k = H.ri(2, 6), b = H.ri(3, 12), v = H.pick(['a', 'x', 'y']);
      return H.mkQ(1, '"' + v + ' multiplié par ' + k + ' , plus ' + b + ' », quelle expression littérale obtient-on ?',
        k + v + ' + ' + b, [k + '(' + v + ' + ' + b + ')', b + v + ' + ' + k, v + ' + ' + (k + b)],
        'Multiplier d\'abord, puis additionner : ' + v + ' × ' + k + ' + ' + b + ' = ' + k + v + ' + ' + b + '。', { mode: 'mc' });
    },
    function () { // T07 代入求值（一步乘法）
      var k = H.ri(4, 9), x = H.ri(5, 14);
      var ans = k * x;
      return H.mkQ(1, 'Si a = ' + x + ', calcule la valeur de l\'expression ' + k + ' a :',
        String(ans), [String(k + x), String(k * 10 + x), String(ans + k)],
        k + ' a signifie ' + k + ' × a = ' + k + ' × ' + x + ' = ' + ans + ' (il ne s\'agit pas de coller les chiffres pour former un nombre à deux chiffres !).', { mode: 'fill' });
    },
    function () { // T08 代入求值（乘減）
      var k = H.ri(3, 7), x = H.ri(4, 10), b = H.ri(2, 9);
      var ans = k * x - b;
      return H.mkQ(1, 'Si y = ' + x + ', calcule la valeur de ' + k + 'y − ' + b + ' :',
        String(ans), [String(k * x + b), String(k * (x - b)), String(ans + 2)],
        'En remplaçant y par ' + x + '：' + k + ' × ' + x + ' − ' + b + ' = ' + (k * x) + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 代入求值（分數除法形式）
      var d = H.ri(3, 6), q = H.ri(4, 12), b = H.ri(3, 9);
      var x = d * q;
      var ans = q + b;
      return H.mkQ(1, 'Si m = ' + x + ', calcule m/' + d + ' + ' + b + ' :',
        String(ans), [String(Math.round((x + b) / d)), String(x * d + b), String(ans + 1)],
        'On effectue d\'abord la division : ' + x + ' ÷ ' + d + ' + ' + b + ' = ' + q + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 化簡同類項（加法）
      var a = H.ri(2, 7), b = H.ri(2, 6), v = H.pick(['x', 'a', 'n']);
      return H.mkQ(1, 'Simplifie l\'expression littérale : ' + a + v + ' + ' + b + v + ' =',
        (a + b) + v, [(a * b) + v, (a + b) + v + '²', a + b + ' + ' + v],
        a + ' fois ' + v + ' plus ' + b + ' fois ' + v + ' vaut ' + (a + b) + ' fois ' + v + ', soit ' + (a + b) + v + '。', { mode: 'mc' });
    },
    function () { // T11 化簡含 1 個未知數（a ＋ 3a）
      var b = H.ri(2, 7), v = H.pick(['a', 'k', 'y']);
      return H.mkQ(1, 'Simplifie l\'expression littérale : ' + v + ' + ' + b + v + ' =',
        (b + 1) + v, [b + v, (b + 1) + v + '²', b + ' + ' + v],
        'La lettre seule ' + v + ' vaut 1 ' + v + ', donc 1 ' + v + ' + ' + b + v + ' = ' + (b + 1) + v + '。', { mode: 'mc' });
    },
    function () { // T12 正方形周界代數式
      var v = H.pick(['a', 's', 'k']);
      return H.mkQ(1, 'Le côté d\'un carré mesure ' + v + ' centimètres, quel est son périmètre en centimètres ?',
        '4' + v, [v + ' + 4', '2' + v, v + '²'],
        'Un carré a 4 côtés égaux, donc son périmètre = ' + v + ' × 4 = 4' + v + ' centimètres.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 括號列式（先加減後乘除）
      var name = H.pick(H.NAMES), d = H.ri(4, 9), n = H.ri(3, 5), v = H.pick(['p', 'x']);
      return H.mkQ(2, name + ' avait ' + v + ' bonbons, puis en achète ' + d + ' de plus, puis partage tous les bonbons équitablement en ' + n + ' parts égales. Combien de bonbons y a-t-il dans chaque part ?',
        '(' + v + ' + ' + d + ') ÷ ' + n, [v + ' + ' + d + ' ÷ ' + n, v + ' ÷ ' + n + ' + ' + d, n + '(' + v + ' + ' + d + ')'],
        'Il faut d\'abord additionner et mettre des parenthèses avant de diviser par ' + n + '：(' + v + ' + ' + d + ') ÷ ' + n + '。', { mode: 'mc', trap: 'Oubli des parenthèses entraînant une erreur d\'ordre des opérations' });
    },
    function () { // T14 [陷阱] 找回款項的代數式（100 － 3a）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var cnt = H.ri(3, 6), paid = H.pick([50, 100]), v = H.pick(['c', 'p', 'x']);
      return H.mkQ(2, name + ' On achète ' + cnt + ' pièces ' + item + ', chacun coûte ' + v + ' €, en payant ' + paid + ' $, combien doit-on lui rendre ?',
        paid + ' − ' + cnt + v, [cnt + v + ' − ' + paid, paid + ' − ' + v + ' × ' + cnt + ' + 1', '(' + paid + ' − ' + v + ') × ' + cnt],
        'La dépense totale est de ' + cnt + v + ' € ; monnaie à rendre = montant payé - dépense totale = ' + paid + ' − ' + cnt + v + ' €.',
        { mode: 'mc', trap: 'Ordre de la soustraction inversé pour la monnaie' });
    },
    function () { // T15 [陷阱] 三個連續整數之和（設中間數為 n）
      var v = H.pick(['n', 'm', 'k']);
      return H.mkQ(2, 'Parmi trois nombres entiers consécutifs, celui du « milieu » est ' + v + '. Quelle est la somme de ces trois entiers consécutifs ?',
        '3' + v, ['3' + v + ' + 3', '3' + v + ' − 3', v + ' + 3'],
        'Les trois nombres sont (' + v + ' − 1), ' + v + ', (' + v + ' + 1) ; en additionnant, -1 et +1 s\'annulent, donc la somme = 3 ' + v + '。',
        { mode: 'mc', trap: 'Simplification en choisissant le nombre du milieu pour des entiers consécutifs' });
    },
    function () { // T16 [陷阱] 年齡差不變（N 年後歲數）
      var p = H.pickTwo(H.NAMES), diff = H.ri(3, 8), yrs = H.ri(4, 10), v = H.pick(['a', 'x']);
      return H.mkQ(2, p[0] + ' a cette année ' + v + ' ans, ' + p[1] + ' est plus grand(e) que ' + p[0] + ' est plus âgé(e) de ' + diff + ' ans. ' + yrs + ' ans plus tard, ' + p[1] + ' quel âge aura-t-il/elle ?',
        v + ' + ' + (diff + yrs), [v + ' + ' + diff, v + ' + ' + yrs, v + ' + ' + (diff * yrs)],
        p[1] + ' a cette année (' + v + ' + ' + diff + ') ans, ' + yrs + ' ans plus tard, on ajoute encore ' + yrs + ', ce qui donne ' + v + ' + ' + (diff + yrs) + ' ans.',
        { mode: 'mc', trap: 'Double décalage : différence d\'âge et années écoulées' });
    },
    function () { // T17 [陷阱] 長方形周界（已知長與闊用代數式表示）
      var w = H.ri(4, 9), v = H.pick(['L', 'a', 'x']);
      return H.mkQ(2, 'Un rectangle mesure ' + v + ' cm de long et ' + w + ' cm de large. Quel est son périmètre en cm ?',
        '2' + v + ' + ' + (2 * w), ['2' + v + ' + ' + w, v + ' + ' + w, w + v],
        'Périmètre du rectangle = (' + v + ' + ' + w + ') × 2 = 2' + v + ' + ' + (2 * w) + ' cm (attention à ne pas multiplier seulement la longueur par 2 en oubliant la largeur !).',
        { mode: 'mc', trap: 'Périmètre du rectangle : oubli de multiplier la largeur par 2' });
    },
    function () { // T18 [陷阱] 雙變數代入求值（含括號）
      var x = H.ri(5, 11), y = H.ri(2, 4), k = H.ri(2, 4);
      var ans = k * (x - y);
      return H.mkQ(2, 'Si a = ' + x + ', b = ' + y + ', calcule la valeur de ' + k + ' (a - b) :',
        String(ans), [String(k * x - y), String(k * (x + y)), String(x - k * y)],
        'On calcule d\'abord entre parenthèses : a - b = ' + x + ' − ' + y + ' = ' + (x - y) + ', puis multiplié par ' + k + ' pour obtenir ' + ans + '。',
        { mode: 'fill', trap: 'Distributivité : oubli de multiplier le second terme dans la parenthèse' });
    },
    function () { // T19 [高階] 逆向比較代數式（甲是乙的 k 倍多 b）
      var k = H.ri(2, 4), b = H.ri(5, 12), x = H.ri(8, 15);
      var tot = x + (k * x + b);
      return H.mkQ(3, '(Problème) Une boîte contient y billes bleues. Le nombre de billes rouges est ' + k + ' fois celui des billes bleues, plus ' + b + ' billes. (1) Écris l\'expression littérale la plus simple du nombre total de billes dans la boîte ; (2) Quand y = ' + x + ' , combien y a-t-il de billes au total ? (Donne la valeur numérique de la question (2))',
        tot + ' points', [(k * x + b) + ' points', ((k + 1) * x - b) + ' points', (k * (x + b) + x) + ' points'],
        '(1) Total = y + (' + k + 'y + ' + b + ') = ' + (k + 1) + 'y + ' + b + ' billes ; (2) en remplaçant y par ' + x + '：' + (k + 1) + ' × ' + x + ' + ' + b + ' = ' + tot + ' points.',
        { mode: 'word', trap: 'Oubli d\'ajouter les billes bleues elles-mêmes lors de la réduction' });
    },
    function () { // T20 [高階] 規律圖形火柴棒通項代入
      var n = H.ri(10, 20);
      var ans = 3 * n + 1;
      return H.mkQ(3, '(Problème) On forme une suite de carrés accolés avec des allumettes : 1 carré nécessite 4 allumettes, 2 carrés nécessitent 7 allumettes, 3 carrés nécessitent 10 allumettes, et ainsi de suite ; pour former n carrés, il faut (3n + 1) allumettes. On veut former ' + n + ' carrés accolés ; combien d\'allumettes faut-il au total ?',
        ans + ' crayons', [(4 * n) + ' crayons', (3 * n) + ' crayons', (3 * n + 4) + ' crayons'],
        'En remplaçant n par ' + n + '：3 × ' + n + ' + 1 = ' + (3 * n) + ' + 1 = ' + ans + ' allumettes (deux carrés voisins partagent 1 côté, on ne peut pas utiliser 4n).',
        { mode: 'word', trap: 'Suite géométrique calculée à tort avec 4n' });
    }
  ];

  // =========================================================================
  // 09. MATH-P5-09-EQUATION1：簡易方程（一）（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-09-EQUATION1'] = [
    function () { // T01 一步加法方程（天平圖）
      var a = H.ri(7, 25), x = H.ri(9, 32), rhs = x + a;
      return H.mkQ(1, 'Observe la balance en équilibre et résous l\'équation : x + ' + a + ' = ' + rhs,
        'x = ' + x, ['x = ' + (rhs + a), 'x = ' + (x + 2), 'x = ' + Math.max(1, x - 2)],
        'On soustrait des deux côtés de la balance ' + a + ': x = ' + rhs + ' − ' + a + ' = ' + x + '。',
        { mode: 'fill', svg: H.SVG5.balance('x + ' + a, String(rhs)) });
    },
    function () { // T02 一步減法方程（x － a ＝ b）
      var a = H.ri(8, 24), b = H.ri(15, 45), x = a + b;
      return H.mkQ(1, 'Résous l\'équation : y - ' + a + ' = ' + b,
        'y = ' + x, ['y = ' + Math.abs(b - a), 'y = ' + (x + 1), 'y = ' + (x - 2)],
        'Ajouter aux deux côtés de l\'équation : ' + a + ': y = ' + b + ' + ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T03 一步乘法方程（天平圖）
      var k = H.ri(3, 9), x = H.ri(6, 18), rhs = k * x;
      return H.mkQ(1, 'Observez la balance en équilibre et résolvez l\'équation : ' + k + 'a = ' + rhs,
        'a = ' + x, ['a = ' + (rhs - k), 'a = ' + (rhs + k), 'a = ' + (x + 1)],
        'Diviser les deux côtés de la balance par ' + k + ': a = ' + rhs + ' ÷ ' + k + ' = ' + x + '。',
        { mode: 'fill', svg: H.SVG5.balance(k + 'a', String(rhs)) });
    },
    function () { // T04 一步除法方程（m / k ＝ q）
      var k = H.ri(3, 8), q = H.ri(7, 16), x = k * q;
      return H.mkQ(1, 'Résoudre l\'équation : m ÷ ' + k + ' = ' + q,
        'm = ' + x, ['m = ' + (q + k), 'm = ' + Math.max(1, q - k), 'm = ' + (x + k)],
        'Multiplier les deux côtés de l\'équation par ' + k + ': m = ' + q + ' × ' + k + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T05 辨別哪一個才是方程
      var a = H.ri(3, 9), b = H.ri(12, 30);
      return H.mkQ(1, 'Laquelle des expressions suivantes est une « équation » ?',
        a + 'x = ' + b, [a + 'x + ' + b, a + ' + ' + b + ' = ' + (a + b), 'x + ' + a + ' ＞ ' + b],
        'Une équation doit comporter à la fois une « inconnue » et un « signe égal (=) » ; il n\'y a que ' + a + 'x = ' + b + ' convient.', { mode: 'mc' });
    },
    function () { // T06 檢驗方程的解
      var k = H.ri(4, 8), x = H.ri(5, 12), rhs = k * x;
      return H.mkQ(1, 'Quelle valeur est la solution de l\'équation « ' + k + 'n = ' + rhs + ' » ?',
        'n = ' + x, ['n = ' + (x + 1), 'n = ' + (x - 1), 'n = ' + (rhs - k)],
        'Vérification par substitution : membre de gauche = ' + k + ' × ' + x + ' = ' + rhs + ' = membre de droite, donc n = ' + x + '。', { mode: 'mc' });
    },
    function () { // T07 加數在前的加法方程（a ＋ x ＝ b）
      var a = H.ri(14, 38), x = H.ri(11, 29), rhs = a + x;
      return H.mkQ(1, 'Résoudre l\'équation : ' + a + ' + p = ' + rhs,
        'p = ' + x, ['p = ' + (a + rhs), 'p = ' + (x + 2), 'p = ' + Math.max(1, x - 3)],
        'Soustraire des deux côtés : ' + a + ': p = ' + rhs + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T08 小數一步加法方程
      var a = H.pick([2.4, 3.5, 4.8, 5.6]), x = H.pick([3.2, 4.5, 6.1, 7.4]);
      var rhs = H.rd(a + x, 1);
      return H.mkQ(1, 'Résoudre l\'équation : x + ' + a + ' = ' + rhs,
        'x = ' + x, ['x = ' + H.rd(rhs + a, 1), 'x = ' + H.rd(x + 1, 1), 'x = ' + H.rd(Math.max(0.5, x - 1), 1)],
        'Soustraire des deux côtés : ' + a + ': x = ' + rhs + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T09 分數一步減法方程（同分母）
      var d = H.pick([5, 7, 8, 9]), a = H.ri(1, 2), b = H.ri(2, d - a - 1);
      var ans = H.frac(a + b, d);
      return H.mkQ(1, 'Résoudre l\'équation : k - ' + H.frac(a, d) + ' = ' + H.frac(b, d) + ' (sous forme irréductible)',
        'k = ' + ans, ['k = ' + H.frac(Math.abs(b - a) || 1, d), 'k = ' + H.frac(a + b + 1, d), 'k = 1'],
        'Ajouter des deux côtés : ' + H.frac(a, d) + ': k = ' + H.frac(b, d) + ' + ' + H.frac(a, d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 看圖列方程（天平兩側）
      var k = H.ri(3, 7), tot = k * H.ri(4, 11);
      return H.mkQ(1, 'La balance ci-contre est en équilibre et chaque cube pèse w grammes. Quelle équation représente correctement cette balance ?',
        k + 'w = ' + tot, ['w + ' + k + ' = ' + tot, 'w ÷ ' + k + ' = ' + tot, tot + 'w = ' + k],
        'Le plateau de gauche contient ' + k + ' w (soit ' + k + ' w), et le plateau de droite pèse ' + tot + ' grammes ; l\'équation est donc ' + k + 'w = ' + tot + '。',
        { mode: 'mc', svg: H.SVG5.balance(k + ' w', tot + ' g') });
    },
    function () { // T11 一步應用列方程（合共）
      var name = H.pick(H.NAMES), a = H.ri(18, 42), x = H.ri(15, 35), tot = a + x;
      return H.mkQ(1, name + ' avait y $ au départ. Sa maman lui donne encore ' + a + ' $, ce qui fait un total de ' + tot + ' $. Trouvez la valeur de y (en posant une équation) :',
        x + ' €', [(tot + a) + ' €', (x + 4) + ' €', (x - 4) + ' €'],
        'Équation : y + ' + a + ' = ' + tot + ' → y = ' + tot + ' − ' + a + ' = ' + x + ' €.', { mode: 'fill' });
    },
    function () { // T12 一步應用列方程（均分）
      var k = H.ri(4, 8), each = H.ri(6, 15), tot = k * each;
      return H.mkQ(1, 'On répartit équitablement n billes entre ' + k + ' enfants. Une fois que chacun a reçu ' + each + ' billes. Combien y avait-il de billes au départ ? (Résoudre à l\'aide d\'une équation)',
        tot + ' points', [(each + k) + ' points', (each - k) + ' points', (tot + k) + ' points'],
        'Équation : n ÷ ' + k + ' = ' + each + ' → n = ' + each + ' × ' + k + ' = ' + tot + ' points.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 未知數在減數位置（a － x ＝ b）
      var x = H.ri(12, 28), b = H.ri(15, 34), a = x + b;
      return H.mkQ(2, 'Résoudre l\'équation : ' + a + ' − x = ' + b + ' (Attention : l\'inconnue est le terme à soustraire !)',
        'x = ' + x, ['x = ' + (a + b), 'x = ' + (b - 2), 'x = ' + (x + 2)],
        'Terme à soustraire = terme de départ - différence : x = ' + a + ' − ' + b + ' = ' + x + ' (Ne pas additionner par erreur ' + a + ' + ' + b + '!)。',
        { mode: 'fill', trap: 'Addition erronée lorsque l\'inconnue est le terme à soustraire' });
    },
    function () { // T14 [陷阱] 未知數在除數位置（a ÷ x ＝ b）
      var x = H.ri(4, 9), b = H.ri(5, 12), a = x * b;
      return H.mkQ(2, 'Résoudre l\'équation : ' + a + ' ÷ y = ' + b + ' (Attention : l\'inconnue est le diviseur !)',
        'y = ' + x, ['y = ' + (a * b), 'y = ' + (a - b), 'y = ' + (x + 2)],
        'Diviseur = dividende ÷ quotient : y = ' + a + ' ÷ ' + b + ' = ' + x + ' (Ne pas calculer par erreur ' + a + ' × ' + b + '!)。',
        { mode: 'fill', trap: 'Multiplication erronée lorsque l\'inconnue est le diviseur' });
    },
    function () { // T15 [陷阱] 逆向比較列方程（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), d = H.ri(12, 26), b = H.ri(28, 55), a = b + d;
      return H.mkQ(2, p[0] + ' a ' + a + ' autocollants, par rapport à ' + p[1] + ', il y en a « plus » : ' + d + ' autocollants. Si ' + p[1] + ' a k autocollants, quelle équation permet de trouver k et donne la bonne réponse ?',
        'k + ' + d + ' = ' + a + '；k = ' + b,
        ['k − ' + d + ' = ' + a + '；k = ' + (a + d), 'k + ' + a + ' = ' + d + '；k = ' + b, d + 'k = ' + a + '；k = ' + b],
        p[0] + ' est plus grand(e) que ' + p[1] + ' en a plus, donc ' + p[1] + ' en a moins : k + ' + d + ' = ' + a + ' → k = ' + b + ' (Ne pas utiliser par erreur « ' + a + ' + ' + d + ')。',
        { mode: 'mc', trap: 'Comparaison inversée (soustraire malgré « plus »)' });
    },
    function () { // T16 [陷阱] 逆向倍數列方程（「甲是乙的 k 倍，知甲求乙」）
      var k = H.ri(3, 6), b = H.ri(12, 24), a = k * b;
      var club = H.pick(H.CLUBS);
      return H.mkQ(2, club + ' Il y a ' + a + ' élèves des grandes classes, soit ' + k + ' fois le nombre d\'élèves des petites classes. Soit m le nombre d\'élèves des petites classes ; calculez m (équation obligatoire) :',
        b + ' personnes', [(a * k) + ' personnes', (a - k) + ' personnes', (b + k) + ' personnes'],
        'Équation : ' + k + 'm = ' + a + ' → m = ' + a + ' ÷ ' + k + ' = ' + b + ' élèves.',
        { mode: 'fill', trap: 'Erreur : multiplier dans un problème inverse avec « fois »' });
    },
    function () { // T17 [陷阱] 先化簡再解一步方程（ax ＋ bx ＝ c）
      var a = H.ri(2, 4), b = H.ri(2, 5), x = H.ri(5, 13), c = (a + b) * x;
      return H.mkQ(2, 'Regroupez d\'abord les termes semblables, puis résolvez l\'équation : ' + a + 'x + ' + b + 'x = ' + c,
        'x = ' + x, ['x = ' + Math.round(c / a), 'x = ' + (c - a - b), 'x = ' + (x + 1)],
        'En regroupant les termes semblables, on obtient ' + (a + b) + 'x = ' + c + ' → x = ' + c + ' ÷ ' + (a + b) + ' = ' + x + '。',
        { mode: 'fill', trap: 'Oubli d\'additionner les coefficients des termes semblables' });
    },
    function () { // T18 [陷阱] 單位不同的一步方程（米與厘米）
      var cutCm = H.pick([35, 45, 65, 75]);
      var leftM = H.pick([1.2, 1.5, 1.8]);
      var leftCm = Math.round(leftM * 100);
      var origCm = cutCm + leftCm;
      return H.mkQ(2, 'Une corde mesurait y cm au départ. Après avoir coupé ' + cutCm + ' cm, il reste ' + leftM + ' m. Posez une équation pour trouver la valeur de y :',
        origCm + ' centimètres', [H.fmt(H.rd(cutCm + leftM, 1), 1) + ' centimètres', (leftCm - cutCm) + ' centimètres', (origCm + 10) + ' centimètres'],
        'Convertir d\'abord dans la même unité : ' + leftM + ' m = ' + leftCm + ' cm ; équation : y - ' + cutCm + ' = ' + leftCm + ' → y = ' + origCm + ' centimètres.',
        { mode: 'fill', trap: 'Unités non converties des deux côtés de l\'équation' });
    },
    function () { // T19 [高階] 列方程求長方形未知邊長（已知面積）
      var W = H.ri(6, 12), L = H.ri(13, 22), area = L * W;
      return H.mkQ(3, '(Équation obligatoire) L\'aire d\'un parterre de fleurs rectangulaire est de ' + area + ' m², et sa largeur est de ' + W + ' m. Soit y m la longueur du parterre ; posez une équation pour trouver sa longueur et rédigez une phrase-réponse :',
        L + ' m', [(area - W) + ' m', Math.round(area / 2 - W) + ' m', (L + 2) + ' m'],
        'Soit y m la longueur du parterre. Équation : ' + W + 'y = ' + area + ' → y = ' + area + ' ÷ ' + W + ' = ' + L + '. Réponse : la longueur du parterre est de ' + L + ' m.',
        { mode: 'word', trap: 'Confusion entre la formule de l\'aire et celle du périmètre' });
    },
    function () { // T20 [高階] 列方程解購物找回原價題
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_SPORT);
      var paid = 200, change = H.ri(32, 88), price = paid - change;
      return H.mkQ(3, '(Équation obligatoire) ' + name + ' a acheté au magasin de sport un(e) ' + item + ', a payé 200 $, et le vendeur lui a rendu ' + change + ' $. Soit p $ le prix initial de cet(te) ' + item + '; posez une équation pour trouver la valeur de p :',
        price + ' €', [(paid + change) + ' €', (price + 10) + ' €', (price - 10) + ' €'],
        'Soit p $ le prix initial. Équation : 200 - p = ' + change + ' (ou p + ' + change + ' = 200)→ p = 200 − ' + change + ' = ' + price + '. Réponse : le prix initial de cet(te) ' + item + ' est de ' + price + ' €.',
        { mode: 'word', trap: 'Mise en équation avec l\'inconnue comme terme à soustraire' });
    }
  ];

  // =========================================================================
  // 10. MATH-P5-10-PARAAREA：平行四邊形的面積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-10-PARAAREA'] = [
    function () { // T01 基本公式求面積（附 SVG 圖）
      var b = H.ri(7, 16), h = H.ri(4, 10), area = b * h;
      return H.mkQ(1, 'Observez la figure ci-contre et calculez l\'aire de ce parallélogramme :',
        area + ' cm²', [(area / 2) + ' cm²', ((b + h) * 2) + ' cm²', (area + b) + ' cm²'],
        'Aire du parallélogramme = base × hauteur = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.para(b, h, null, 'cm') });
    },
    function () { // T02 附斜邊干擾求面積（SVG 必考陷阱）
      var b = H.ri(8, 15), h = H.ri(4, 8), slant = h + H.ri(2, 4);
      var area = b * h;
      return H.mkQ(1, 'Observez la figure ci-jointe et calculez l\'aire du parallélogramme (attention à bien distinguer la hauteur du côté oblique) :',
        area + ' cm²', [(b * slant) + ' cm²', ((b + slant) * 2) + ' cm²', (area / 2) + ' cm²'],
        'La hauteur doit être perpendiculaire à la base ; la hauteur est donc de ' + h + ' cm(' + slant + ' cm est le côté oblique), aire = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.para(b, h, slant, 'cm') });
    },
    function () { // T03 面積單位（平方米）
      var b = H.ri(9, 18), h = H.ri(5, 11), area = b * h;
      return H.mkQ(1, 'Une pelouse en forme de parallélogramme a une base de ' + b + ' m et une hauteur correspondante de ' + h + ' m. Quelle est l\'aire de la pelouse en mètres carrés ?',
        area + ' m²', [((b + h) * 2) + ' m²', (area / 2) + ' m²', (area + 10) + ' m²'],
        'Aire = ' + b + ' × ' + h + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 割補法原理概念
      return H.mkQ(1, 'On découpe un triangle le long de la hauteur d\'un parallélogramme et on le déplace de l\'autre côté pour former un rectangle. À quoi correspond la « largeur » de ce rectangle dans le parallélogramme d\'origine ?',
        'La hauteur', ['Le côté oblique', 'La base', 'La moitié du périmètre'],
        'Après découpage et assemblage, longueur du rectangle = base du parallélogramme et largeur du rectangle = hauteur du parallélogramme ; l\'aire reste inchangée.', { mode: 'mc' });
    },
    function () { // T05 已知面積和底，反推高
      var b = H.ri(6, 14), h = H.ri(5, 11), area = b * h;
      return H.mkQ(1, 'L\'aire d\'un parallélogramme est de ' + area + ' cm², et sa base mesure ' + b + ' cm. Quelle est la hauteur correspondante en cm ?',
        h + ' centimètres', [(h * 2) + ' centimètres', (area - b) + ' centimètres', (h + 2) + ' centimètres'],
        'Hauteur = aire ÷ base = ' + area + ' ÷ ' + b + ' = ' + h + ' centimètres.', { mode: 'fill' });
    },
    function () { // T06 已知面積和高，反推底
      var b = H.ri(8, 17), h = H.ri(4, 9), area = b * h;
      return H.mkQ(1, 'L\'aire d\'un parallélogramme est de ' + area + ' cm², et sa hauteur est de ' + h + ' cm. Quelle est la mesure de sa base en cm ?',
        b + ' cm', [(b * 2) + ' cm', (area - h) + ' cm', (b + 3) + ' cm'],
        'Base = aire ÷ hauteur = ' + area + ' ÷ ' + h + ' = ' + b + ' cm。', { mode: 'fill' });
    },
    function () { // T07 小數底或高求面積
      var b = H.pick([4.5, 6.5, 8.5, 7.2]), h = H.pick([4, 6, 8]);
      var area = H.rd(b * h, 1);
      return H.mkQ(1, 'La base d\'un parallélogramme mesure ' + b + ' cm, et sa hauteur est de ' + h + ' cm, quelle est son aire en cm² ?',
        H.fmt(area, 1) + ' cm²', [H.fmt(area / 2, 1) + ' cm²', H.fmt((b + h) * 2, 1) + ' cm²', H.fmt(area + h, 1) + ' cm²'],
        'Aire = ' + b + ' × ' + h + ' = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 平行四邊形的高的條數
      return H.mkQ(1, 'Dans un parallélogramme, en prenant la même paire de côtés opposés comme base, combien de hauteurs perpendiculaires peut-on tracer ?',
        'Une infinité', ['On ne peut en tracer qu\'une seule', 'On ne peut en tracer que 2', 'On ne peut en tracer que 4'],
        'La distance perpendiculaire entre deux côtés parallèles opposés est partout égale ; on peut donc tracer une infinité de hauteurs de même longueur.', { mode: 'mc' });
    },
    function () { // T09 香港集合包容定義（正方形/長方形屬平行四邊形）
      return H.mkQ(1, 'Selon la classification des figures géométriques du programme primaire de Hong Kong, laquelle des affirmations suivantes est « correcte » ?',
        'Tous les rectangles et les carrés sont des parallélogrammes',
        ['Le carré n\'est pas un parallélogramme', 'Tous les parallélogrammes sont des rectangles', 'Le trapèze est un parallélogramme'],
        'Toute figure ayant deux paires de côtés opposés parallèles est un parallélogramme ; les carrés, rectangles et losanges sont donc tous des parallélogrammes.', { mode: 'mc' });
    },
    function () { // T10 等底等高面積比較
      var b = H.ri(6, 12), h = H.ri(5, 9);
      return H.mkQ(1, 'Les parallélogrammes A et B ont tous deux une base de ' + b + ' cm et une hauteur de ' + h + ' cm, mais A est plus incliné que B. Lequel a la plus grande aire ?',
        'Les deux ont la même aire', ['L\'aire de A est plus grande', 'L\'aire de B est plus grande', 'Impossible de comparer'],
        'L\'aire d\'un parallélogramme ne dépend que de sa base et de sa hauteur (même base et même hauteur donnent la même aire), quel que soit son degré d\'inclinaison.', { mode: 'mc' });
    },
    function () { // T11 兩塊相同平行四邊形拼合面積
      var b = H.ri(6, 11), h = H.ri(4, 8), tot = 2 * b * h;
      return H.mkQ(1, 'On assemble sans chevauchement 2 dalles identiques en forme de parallélogramme ayant une base de ' + b + ' cm et de hauteur ' + h + ' cm. Quelle est l\'aire totale en cm² ?',
        tot + ' cm²', [(b * h) + ' cm²', (tot * 2) + ' cm²', ((b + h) * 4) + ' cm²'],
        'Aire d\'une dalle = ' + b + ' × ' + h + ' = ' + (b * h) + ' cm² ; aire totale des deux dalles = ' + (b * h) + ' × 2 = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T12 底和高同時擴大 2 倍
      var area = H.ri(12, 30);
      return H.mkQ(1, 'L\'aire d\'un parallélogramme est de ' + area + ' cm². Si l\'on multiplie sa base et sa hauteur chacune par 2, quelle est la nouvelle aire en cm² ?',
        (area * 4) + ' cm²', [(area * 2) + ' cm²', (area * 8) + ' cm²', (area + 4) + ' cm²'],
        'Nouvelle aire = (base × 2) × (hauteur × 2) = aire initiale × 4 = ' + area + ' × 4 = ' + (area * 4) + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 兩組不同底與高互相對應反推（核心名校題）
      var b1 = 12, h1 = 6, b2 = 9, h2 = 8; // 12*6=72, 9*8=72
      var scale = H.pick([1, 2]);
      b1 *= scale; h1 *= scale; b2 *= scale; h2 *= scale;
      return H.mkQ(2, 'Une base d\'un parallélogramme mesure ' + b1 + ' cm et sa hauteur correspondante est de ' + h1 + ' cm ; l\'autre côté oblique (pris comme base) mesure ' + b2 + ' cm. Quelle est, en cm, la hauteur associée à cette base de ' + b2 + ' cm ?',
        h2 + ' cm', [h1 + ' cm', Math.round((b1 * h2) / b2) + ' cm', (b1 - b2 + h1) + ' cm'],
        'L\'aire d\'un même parallélogramme reste la même : aire = ' + b1 + ' × ' + h1 + ' = ' + (b1 * h1) + ' cm² ; autre hauteur = ' + (b1 * h1) + ' ÷ ' + b2 + ' = ' + h2 + ' cm。',
        { mode: 'fill', trap: 'Confusion entre les deux bases et leurs hauteurs correspondantes' });
    },
    function () { // T14 [陷阱] 長方形框架拉斜成平行四邊形（周界 vs 面積）
      return H.mkQ(2, 'On déforme légèrement un cadre rectangulaire articulé fait de pailles en le penchant pour former un parallélogramme. Comment évoluent son « périmètre » et son « aire » ?',
        'Le périmètre reste identique, l\'aire diminue', ['Le périmètre reste identique, l\'aire reste identique', 'Le périmètre augmente, l\'aire diminue', 'Le périmètre diminue, l\'aire diminue'],
        'La longueur des 4 pailles n\'a pas changé, donc le périmètre reste le même ; en revanche, une fois incliné, la hauteur perpendiculaire diminue, donc l\'aire diminue !',
        { mode: 'mc', trap: 'Penser à tort que l\'aire reste inchangée lorsqu\'on incline un cadre' });
    },
    function () { // T15 [陷阱] 單位不統一（米與厘米混用）
      var bM = H.pick([1.2, 1.5, 2.4]), hCm = H.pick([40, 50, 60]);
      var areaCm2 = Math.round(bM * 100 * hCm);
      return H.mkQ(2, 'Une planche en forme de parallélogramme a une base de ' + bM + ' m et une hauteur de ' + hCm + ' cm de large. Quelle est son aire en cm² ?',
        areaCm2 + ' cm²', [Math.round(bM * hCm) + ' cm²', (areaCm2 / 10) + ' cm²', (areaCm2 * 10) + ' cm²'],
        'Convertir d\'abord les unités : ' + bM + ' m = ' + Math.round(bM * 100) + ' centimètres ; aire = ' + Math.round(bM * 100) + ' × ' + hCm + ' = ' + areaCm2 + ' cm²。',
        { mode: 'fill', trap: 'Multiplication directe des mètres et des centimètres sans conversion' });
    },
    function () { // T16 [陷阱] 已知周界與一條邊長反推底再求面積
      var slant = H.ri(6, 10), b = H.ri(11, 16), perim = 2 * (b + slant), h = slant - 2;
      var area = b * h;
      return H.mkQ(2, 'Le périmètre d\'un parallélogramme est de ' + perim + ' cm, et l\'un de ses côtés obliques mesure ' + slant + ' cm. La hauteur relative à la base est de ' + h + ' cm. Calculez son aire :',
        area + ' cm²', [(slant * h) + ' cm²', ((perim - slant) * h) + ' cm²', (b * slant) + ' cm²'],
        'Calculer d\'abord la base à partir du périmètre : base = ' + perim + ' ÷ 2 − ' + slant + ' = ' + b + ' cm ; aire = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', trap: 'Déterminer la base à partir du périmètre' });
    },
    function () { // T17 [陷阱] 面積與周界並考（用斜邊算周界，用高算面積）
      var b = H.ri(10, 16), h = H.ri(5, 7), slant = h + 3;
      var perim = 2 * (b + slant);
      return H.mkQ(2, 'Observez la figure ci-jointe et calculez le « périmètre » de ce parallélogramme (attention à ne pas utiliser la hauteur par erreur !) :',
        perim + ' cm', [(2 * (b + h)) + ' cm', (b * h) + ' cm', (b + slant) + ' cm'],
        'Le périmètre est la somme des quatre côtés extérieurs : (' + b + ' + ' + slant + ') × 2 = ' + perim + ' cm (la ligne pointillée de ' + h + ' cm est la hauteur intérieure et n\'entre pas dans le périmètre).',
        { mode: 'fill', svg: H.SVG5.para(b, h, slant, 'cm'), trap: 'Utilisation erronée de la hauteur intérieure pour calculer le périmètre' });
    },
    function () { // T18 [陷阱] 鋪設費用／種花數量（先求面積再乘單價）
      var b = H.ri(8, 14), h = H.ri(5, 8), rate = H.pick([15, 20, 25]);
      var area = b * h, cost = area * rate;
      return H.mkQ(2, 'Un parc possède un massif de fleurs en parallélogramme de base ' + b + ' mètres, hauteur ' + h + ' m. On peut planter ' + rate + ' tulipes par m². Combien de tulipes peut-on planter au total dans ce massif ?',
        cost + ' tournesols', [(area + rate) + ' tournesols', Math.round(cost / 2) + ' tournesols', ((b + h) * 2 * rate) + ' tournesols'],
        'Aire du massif = ' + b + ' × ' + h + ' = ' + area + ' m² ; total = ' + area + ' × ' + rate + ' = ' + cost + ' tulipes.',
        { mode: 'fill', trap: 'Confusion entre aire et périmètre en problème' });
    },
    function () { // T19 [高階] 長方形草地開平行四邊形小路（平移扣減法）
      var L = H.ri(18, 26), W = H.ri(10, 14), roadW = H.ri(2, 4);
      var grass = (L - roadW) * W;
      return H.mkQ(3, '(Problème avec calcul) Une pelouse rectangulaire mesure ' + L + ' m de long et ' + W + ' m de long ; au milieu passe une allée en parallélogramme de ' + roadW + ' m de large (traversant de haut en bas). Quelle est l\'aire totale de la pelouse restante en m² ?',
        grass + ' mètres carrés', [(L * W) + ' mètres carrés', ((L - roadW) * (W - roadW)) + ' mètres carrés', (L * W - roadW) + ' mètres carrés'],
        'Base de l\'allée = ' + roadW + ' m, hauteur = ' + W + ' m, aire = ' + roadW + ' × ' + W + ' = ' + (roadW * W) + ' m² ; pelouse restante = ' + L + ' × ' + W + ' − ' + roadW + ' × ' + W + ' = (' + L + ' − ' + roadW + ') × ' + W + ' = ' + grass + ' m².',
        { mode: 'word', trap: 'Problème de l\'allée traversante (méthode par translation)' });
    },
    function () { // T20 [高階] 等高雙平行四邊形合拼與剪裁
      var b1 = H.ri(9, 14), b2 = H.ri(5, 8), h = H.ri(6, 9);
      var diff = (b1 - b2) * h;
      return H.mkQ(3, '(Problème avec calcul) Dans une feuille en parallélogramme de base ' + b1 + ' cm et de hauteur ' + h + ' cm, on découpe un petit parallélogramme de même hauteur et de base ' + b2 + ' cm. Quelle est l\'aire de la partie restante en cm² ? (Écris une expression avec parenthèses.)',
        diff + ' cm²', [(b1 * h) + ' cm²', ((b1 + b2) * h) + ' cm²', Math.round(diff / 2) + ' cm²'],
        'Expression : (' + b1 + ' − ' + b2 + ') × ' + h + ' = ' + (b1 - b2) + ' × ' + h + ' = ' + diff + ' cm².',
        { mode: 'word', trap: 'Utiliser des parenthèses pour simplifier le calcul' });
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
      return H.mkQ(1, 'Observe la figure et calcule l\'aire de ce triangle aigu :',
        area + ' cm²', [(b * h) + ' cm²', (b + h) + ' cm²', (area + b) + ' cm²'],
        'Aire du triangle = base × hauteur ÷ 2 = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm² (n\'oublie pas de diviser par 2 !).',
        { mode: 'fill', svg: H.SVG5.tri('acute', b, h, null, 'cm') });
    },
    function () { // T02 直角三角形面積（附斜邊干擾 SVG）
      var triples = [[6, 8, 10], [8, 15, 17], [9, 12, 15], [5, 12, 13], [10, 24, 26]];
      var t = H.pick(triples);
      var area = (t[0] * t[1]) / 2;
      return H.mkQ(1, 'Observe la figure et trouve l\'aire de ce triangle rectangle :',
        area + ' cm²', [(t[0] * t[1]) + ' cm²', ((t[1] * t[2]) / 2) + ' cm²', (t[0] + t[1] + t[2]) + ' cm²'],
        'Les deux côtés de l\'angle droit d\'un triangle rectangle sont base et hauteur l\'un pour l\'autre (' + t[2] + ' cm est le côté oblique), aire = ' + t[1] + ' × ' + t[0] + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('right', t[1], t[0], t[2], 'cm') });
    },
    function () { // T03 鈍角三角形外部高求面積（附 SVG 圖）
      var b = H.ri(6, 14), h = H.ri(5, 10);
      if ((b * h) % 2 !== 0) h += 1;
      var slant = h + H.ri(2, 4);
      var area = (b * h) / 2;
      return H.mkQ(1, 'Observe la figure : la hauteur de ce triangle obtusangle est tracée à l\'extérieur. Trouve son aire :',
        area + ' cm²', [(b * h) + ' cm²', Math.round((b * slant) / 2) + ' cm²', (area + h) + ' cm²'],
        'Que la hauteur soit à l\'intérieur ou sur le prolongement extérieur, la formule reste base × hauteur ÷ 2 = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('obtuse', b, h, slant, 'cm') });
    },
    function () { // T04 雙拼旋轉法原理概念
      return H.mkQ(1, 'En assemblant deux triangles « identiques », quelle figure obtient-on toujours pour en déduire la formule de l\'aire du triangle ?',
        'Un parallélogramme', ['Carré', 'Un trapèze', 'Cercle'],
        'Deux triangles identiques assemblés par rotation forment toujours un parallélogramme de même base et même hauteur, donc aire du triangle = aire du parallélogramme ÷ 2.', { mode: 'mc' });
    },
    function () { // T05 帶斜邊干擾的銳角三角形（SVG）
      var b = H.ri(8, 16), h = H.ri(4, 9);
      if ((b * h) % 2 !== 0) b += 1;
      var slant = h + H.ri(2, 5);
      var area = (b * h) / 2;
      return H.mkQ(1, 'Observe la figure et calcule l\'aire du triangle (veille à choisir la hauteur perpendiculaire) :',
        area + ' cm²', [Math.round((b * slant) / 2) + ' cm²', (b * h) + ' cm²', (area + 5) + ' cm²'],
        'La hauteur perpendiculaire à la base de ' + b + ' cm mesure ' + h + ' cm, aire = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('acute', b, h, slant, 'cm') });
    },
    function () { // T06 三角形面積小數結果
      var b = H.pick([5, 7, 9, 11]), h = H.pick([3, 5, 7]);
      var area = H.rd((b * h) / 2, 1);
      return H.mkQ(1, 'Un triangle a une base de ' + b + ' cm et une hauteur de ' + h + ' cm de large. Quelle est son aire en cm² ?',
        H.fmt(area, 1) + ' cm²', [(b * h) + ' cm²', H.fmt(area + 0.5, 1) + ' cm²', H.fmt(area - 0.5, 1) + ' cm²'],
        'Aire = ' + b + ' × ' + h + ' ÷ 2 = ' + (b * h) + ' ÷ 2 = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 等腰直角三角形面積
      var s = H.ri(4, 12) * 2;
      var area = (s * s) / 2;
      return H.mkQ(1, 'Un foulard en triangle rectangle isocèle a deux côtés de l\'angle droit mesurant chacun ' + s + ' cm de large. Quelle est son aire en cm² ?',
        area + ' cm²', [(s * s) + ' cm²', (s * 2) + ' cm²', (area / 2) + ' cm²'],
        'Aire = ' + s + ' × ' + s + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 等底等高的三角形與平行四邊形關係
      var pa = H.ri(24, 60) * 2;
      return H.mkQ(1, 'L\'aire d\'un parallélogramme est de ' + pa + ' cm². Quelle est l\'aire d\'un triangle ayant « la même base et la même hauteur » en cm² ?',
        (pa / 2) + ' cm²', [pa + ' cm²', (pa * 2) + ' cm²', (pa / 4) + ' cm²'],
        'Un triangle de même base et même hauteur a la moitié de l\'aire du parallélogramme : ' + pa + ' ÷ 2 = ' + (pa / 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 已知三角形面積求等底等高平行四邊形面積
      var ta = H.ri(14, 45);
      return H.mkQ(1, 'L\'aire d\'un triangle est de ' + ta + ' m². Quelle est l\'aire d\'un parallélogramme de même base et de même hauteur, en m² ?',
        (ta * 2) + ' m²', [ta + ' m²', H.fmt(ta / 2, 1) + ' m²', (ta * 4) + ' m²'],
        'Un parallélogramme de même base et même hauteur a une aire égale au double de celle du triangle : ' + ta + ' × 2 = ' + (ta * 2) + ' m²。', { mode: 'fill' });
    },
    function () { // T10 三角形高的條數
      return H.mkQ(1, 'Combien de hauteurs différentes chaque triangle possède-t-il au total (une pour chacun des trois côtés pris comme base) ?',
        '3 côtés', ['1 côté', '2 côtés', 'Une infinité'],
        'Un triangle a 3 côtés ; chaque côté pris comme base a 1 hauteur correspondante, donc il y a 3 hauteurs au total.', { mode: 'mc' });
    },
    function () { // T11 香港集合包容定義（等邊屬等腰）
      return H.mkQ(1, 'Selon la classification géométrique à l\'école primaire (Hong Kong), laquelle des affirmations suivantes est « vraie » ?',
        'Tous les triangles équilatéraux sont des triangles isocèles',
        ['Les triangles équilatéraux ne sont pas des triangles isocèles', 'Un triangle rectangle a toujours deux hauteurs à l\'extérieur', 'Un triangle obtusangle n\'a pas de hauteur'],
        'Un triangle isocèle est défini comme ayant « au moins deux côtés égaux » ; comme le triangle équilatéral a trois côtés égaux, c\'est donc aussi un triangle isocèle.', { mode: 'mc' });
    },
    function () { // T12 多面三角旗總面積
      var b = H.ri(10, 20), h = H.ri(12, 24);
      if ((b * h) % 2 !== 0) b += 1;
      var n = H.ri(4, 8), tot = ((b * h) / 2) * n;
      return H.mkQ(1, 'Pour la fête de l\'école, on fabrique ' + n + ' fanions triangulaires identiques, chacun de base ' + b + ' cm et de hauteur ' + h + ' cm. Quelle aire totale de tissu faut-il, en cm² ?',
        tot + ' cm²', [(tot * 2) + ' cm²', ((b * h) / 2) + ' cm²', (tot + b * h) + ' cm²'],
        'Aire d\'un fanion = ' + b + ' × ' + h + ' ÷ 2 = ' + ((b * h) / 2) + ' cm²；' + n + ' fanions nécessitent au total ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 已知面積和底，反推高（必先乘 2！）
      var b = H.ri(6, 14), h = H.ri(5, 11);
      if ((b * h) % 2 !== 0) b += 1;
      var area = (b * h) / 2;
      return H.mkQ(2, 'L\'aire d\'un triangle est de ' + area + ' cm² et sa base mesure ' + b + ' cm. Quelle est sa hauteur en cm ? (Attention à ne pas oublier de multiplier par 2 !)',
        h + ' cm', [H.fmt(area / b, 1) + ' cm', (h * 2) + ' cm', (area - b) + ' cm'],
        'Hauteur = aire × 2 ÷ base = ' + area + ' × 2 ÷ ' + b + ' = ' + h + ' cm (erreur fréquente : oublier de multiplier d\'abord par 2 !).',
        { mode: 'fill', trap: 'Oublier de multiplier par 2 en cherchant la hauteur d\'un triangle' });
    },
    function () { // T14 [陷阱] 已知面積和高，反推底（必先乘 2！）
      var b = H.ri(8, 16), h = H.ri(4, 10);
      if ((b * h) % 2 !== 0) h += 1;
      var area = (b * h) / 2;
      return H.mkQ(2, 'L\'aire d\'un parterre triangulaire est de ' + area + ' m² et sa hauteur est de ' + h + ' m. Quelle est sa base en m ?',
        b + ' m', [H.fmt(area / h, 1) + ' m', (b * 2) + ' m', (b + 2) + ' m'],
        'Base = aire × 2 ÷ hauteur = ' + area + ' × 2 ÷ ' + h + ' = ' + b + ' m。',
        { mode: 'fill', trap: 'Oublier de multiplier par 2 en cherchant la base d\'un triangle' });
    },
    function () { // T15 [陷阱] 平行線間同底不同頂點三角形比較
      var b = H.ri(8, 14), h = H.ri(5, 9), area = (b * h) / 2;
      if ((b * h) % 2 !== 0) { b += 1; area = (b * h) / 2; }
      return H.mkQ(2, 'Entre deux droites parallèles distantes de ' + h + ' cm, on trace deux triangles ayant chacun une base de ' + b + ' cm (l\'un aigu, l\'autre obtusangle). Quelle est la différence d\'aire entre ces deux triangles, en cm² ?',
        '0 cm²', [area + ' cm²', (h) + ' cm²', (b) + ' cm²'],
        'La distance entre deux parallèles est partout égale ; les deux triangles ont « même base et même hauteur », leur aire vaut donc chacune ' + area + ' cm², donc la différence est de 0 cm² !',
        { mode: 'mc', trap: 'Aires égales à base et hauteur égales entre parallèles' });
    },
    function () { // T16 [陷阱] 長方形內剪出最大三角形
      var L = H.ri(10, 20), W = H.ri(6, 12);
      var area = (L * W) / 2;
      return H.mkQ(2, 'Dans une feuille rectangulaire de longueur ' + L + ' cm de long et ' + W + ' cm, on découpe le plus grand triangle possible. Quelle est l\'aire de ce triangle en cm² ?',
        area + ' cm²', [(L * W) + ' cm²', ((W * W) / 2) + ' cm²', (area + W) + ' cm²'],
        'Le plus grand triangle prend la longueur du rectangle comme base et sa largeur comme hauteur ; son aire vaut exactement la moitié de celle du rectangle : ' + L + ' × ' + W + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', trap: 'Le plus grand triangle dans un rectangle a pour aire la moitié' });
    },
    function () { // T17 [陷阱] 直角三角形利用面積反推斜邊上的高
      var triples = [[6, 8, 10], [12, 16, 20], [15, 20, 25]];
      var t = H.pick(triples);
      var area = (t[0] * t[1]) / 2;
      var hHyp = H.rd((area * 2) / t[2], 1);
      return H.mkQ(2, 'Les deux côtés de l\'angle droit d\'un triangle rectangle mesurent respectivement ' + t[0] + ' cm et ' + t[1] + ' cm, et l\'hypoténuse mesure ' + t[2] + ' cm. Quelle est la hauteur perpendiculaire à cette hypoténuse, en cm ?',
        H.fmt(hHyp, 1) + ' cm', [H.fmt(hHyp / 2, 1) + ' cm', t[0] + ' cm', H.fmt(H.rd(hHyp + 1.2, 1), 1) + ' cm'],
        'On calcule d\'abord l\'aire avec les deux côtés de l\'angle droit = ' + t[0] + ' × ' + t[1] + ' ÷ 2 = ' + area + ' cm² ; hauteur relative à l\'hypoténuse = ' + area + ' × 2 ÷ ' + t[2] + ' = ' + H.fmt(hHyp, 1) + ' cm。',
        { mode: 'fill', svg: H.SVG5.tri('right', t[1], t[0], t[2], 'cm'), trap: 'Hauteur relative à l\'hypoténuse par égalité d\'aires' });
    },
    function () { // T18 [陷阱] 單位換算（米與厘米）求三角形面積
      var bM = H.pick([1.2, 1.6, 2.4]), hCm = H.pick([50, 60, 80]);
      var areaCm2 = Math.round((bM * 100 * hCm) / 2);
      return H.mkQ(2, 'Un panneau triangulaire a une base de ' + bM + ' m et une hauteur de ' + hCm + ' cm de large. Quelle est son aire en cm² ?',
        areaCm2 + ' cm²', [(areaCm2 * 2) + ' cm²', Math.round((bM * hCm) / 2) + ' cm²', (areaCm2 / 10) + ' cm²'],
        bM + ' m = ' + Math.round(bM * 100) + ' centimètres ; aire = ' + Math.round(bM * 100) + ' × ' + hCm + ' ÷ 2 = ' + areaCm2 + ' cm²。',
        { mode: 'fill', trap: 'Double piège : conversion d\'unités et division par 2' });
    },
    function () { // T19 [高階] 長方形布剪等腰直角小三角旗最多幾面（不可拼貼）
      var side = H.pick([20, 25, 30]);
      var nx = H.ri(3, 5), ny = H.ri(2, 4);
      var L = side * nx + 10, W = side * ny + 8;
      var maxFlags = nx * ny * 2;
      return H.mkQ(3, '(Problème avec calcul) Dans un tissu rectangulaire de longueur ' + L + ' cm de long et ' + W + ' cm, on veut découper des fanions en triangle rectangle isocèle dont les côtés de l\'angle droit mesurent ' + side + ' cm (sans assembler de chutes). Combien de fanions peut-on découper au maximum ?',
        maxFlags + ' fanions', [(nx * ny) + ' fanions', Math.floor((L * W) / ((side * side) / 2)) + ' fanions', (maxFlags + 2) + ' fanions'],
        'Chaque paire de 2 fanions forme 1 carré de côté ' + side + ' cm ! Sur la longueur on peut couper ' + L + ' ÷ ' + side + ' = ' + nx + ' carrés (reste 10 cm, insuffisant), sur la largeur ' + W + ' ÷ ' + side + ' = ' + ny + ' carrés (reste 8 cm, insuffisant), soit au total ' + nx + ' × ' + ny + ' = ' + (nx * ny) + ' carrés, c\'est-à-dire ' + (nx * ny) + ' × 2 = ' + maxFlags + ' fanions (ne jamais diviser par l\'aire totale !).',
        { mode: 'word', trap: 'Découpe sans assemblage de chutes (former des carrés puis arrondir par côté)' });
    },
    function () { // T20 [高階] 正方形減角（求陰影面積）
      var S = H.pick([12, 16, 20]);
      var cut = S / 2;
      var triArea = (cut * cut) / 2;
      var rem = S * S - triArea;
      return H.mkQ(3, '(Problème avec calcul) Dans une feuille carrée de côté ' + S + ' cm, on découpe à un coin un triangle rectangle le long des milieux des deux côtés adjacents. Quelle est l\'aire du papier restant en cm² ?',
        rem + ' cm²', [(S * S - cut * cut) + ' cm²', triArea + ' cm²', (S * S - S) + ' cm²'],
        'Aire du carré = ' + S + ' × ' + S + ' = ' + (S * S) + ' cm² ; les deux côtés de l\'angle droit du triangle découpé mesurent chacun ' + S + ' ÷ 2 = ' + cut + ' cm, aire = ' + cut + ' × ' + cut + ' ÷ 2 = ' + triArea + ' cm² ; reste = ' + (S * S) + ' − ' + triArea + ' = ' + rem + ' cm².',
        { mode: 'word', trap: 'Triangle découpé au coin : côtés égaux à la moitié du côté (milieu)' });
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
      return H.mkQ(1, 'Observe la figure et calcule l\'aire de ce trapèze :',
        area + ' cm²', [((top + bot) * h) + ' cm²', (top * bot * h / 2) + ' cm²', (area + h) + ' cm²'],
        'Aire du trapèze = (petite base + grande base) × hauteur ÷ 2 = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.trap(top, bot, h, null, 'cm') });
    },
    function () { // T02 附斜邊干擾求梯形面積（SVG）
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), h = H.ri(4, 8), slant = h + H.ri(2, 4);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Observe la figure et calcule l\'aire du trapèze (attention à distinguer la hauteur du côté oblique) :',
        area + ' cm²', [Math.round(((top + bot) * slant) / 2) + ' cm²', ((top + bot) * h) + ' cm²', (area + top) + ' cm²'],
        'La hauteur est le segment perpendiculaire aux bases de ' + h + ' cm (et non le côté oblique de ' + slant + ' cm), aire = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.trap(top, bot, h, slant, 'cm') });
    },
    function () { // T03 直角梯形面積
      var top = H.ri(5, 9), bot = top + H.ri(3, 7), h = H.ri(4, 8);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Un trapèze rectangle a une petite base de ' + top + ' m, une grande base de ' + bot + ' m, et son côté perpendiculaire mesure ' + h + ' m. Quelle est son aire en m² ?',
        area + ' m²', [((top + bot) * h) + ' m²', (bot * h) + ' m²', (area + 4) + ' m²'],
        'Dans un trapèze rectangle, le côté perpendiculaire aux bases est la hauteur : (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 梯形雙拼公式推導原理
      return H.mkQ(1, 'En retournant et en assemblant deux trapèzes identiques, on forme un parallélogramme. À quoi est égale la « base » de ce parallélogramme par rapport au trapèze d\'origine ?',
        'La somme de la petite base et de la grande base', ['La différence entre la grande base et la petite base', 'Le produit de la petite base par la grande base', 'Uniquement la grande base'],
        'Après retournement et assemblage, base du parallélogramme = petite base + grande base du trapèze, et la hauteur ne change pas, donc aire d\'un trapèze = (petite base + grande base) × hauteur ÷ 2.', { mode: 'mc' });
    },
    function () { // T05 已知上下底之和與高直接求面積
      var sum = H.ri(14, 28) * 2, h = H.ri(5, 11);
      var area = (sum * h) / 2;
      return H.mkQ(1, 'La somme des deux bases d\'un trapèze est de ' + sum + ' cm et sa hauteur est de ' + h + ' cm de large. Quelle est son aire en cm² ?',
        area + ' cm²', [(sum * h) + ' cm²', (sum + h) + ' cm²', (area / 2) + ' cm²'],
        'On remplace directement « petite base + grande base » par leur somme : ' + sum + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T06 梯形小數面積
      var top = H.pick([3.5, 4.5, 5.5]), bot = top + H.pick([3.5, 4.5, 5.5]), h = H.pick([4, 6, 8]);
      var area = H.rd(((top + bot) * h) / 2, 1);
      return H.mkQ(1, 'Un trapèze a une petite base de ' + top + ' cm, de base inférieure ' + bot + ' cm et de hauteur ' + h + ' cm. Quelle est son aire en cm² ?',
        H.fmt(area, 1) + ' cm²', [H.fmt(area * 2, 1) + ' cm²', H.fmt(area + h, 1) + ' cm²', H.fmt(area - 2, 1) + ' cm²'],
        '(' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + H.fmt(top + bot, 1) + ' × ' + h + ' ÷ 2 = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 組合圖形：長方形 ＋ 三角形（小屋形）
      var w = H.ri(8, 14), hRect = H.ri(5, 9), hRoof = H.ri(4, 8);
      if ((w * hRoof) % 2 !== 0) hRoof += 1;
      var ans = w * hRect + (w * hRoof) / 2;
      return H.mkQ(1, 'Un panneau en forme de maisonnette est composé d\'un rectangle en bas (longueur ' + w + ' cm et de hauteur ' + hRect + ' cm) et d\'un toit triangulaire en haut (base ' + w + ' cm et de hauteur ' + hRoof + ' cm). Quelle est l\'aire totale en cm² ?',
        ans + ' cm²', [(w * (hRect + hRoof)) + ' cm²', (w * hRect) + ' cm²', (ans + w) + ' cm²'],
        'Méthode par découpage : rectangle ' + (w * hRect) + ' + triangle ' + ((w * hRoof) / 2) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 組合圖形：L 形（分割法）
      var bigL = H.ri(12, 18), bigW = H.ri(10, 14), cutL = H.ri(5, 8), cutW = H.ri(4, 6);
      var ans = bigL * bigW - cutL * cutW;
      return H.mkQ(1, 'Dans une feuille rectangulaire de ' + bigL + ' cm de long et ' + bigW + ' cm, on découpe dans un coin un petit rectangle de longueur ' + cutL + ' cm de long et ' + cutW + ' cm. Quelle est l\'aire du carton en L restant en cm² ?',
        ans + ' cm²', [(bigL * bigW) + ' cm²', (bigL * bigW + cutL * cutW) + ' cm²', (ans - cutL) + ' cm²'],
        'Méthode par soustraction : grand rectangle - petit rectangle découpé = ' + (bigL * bigW) + ' − ' + (cutL * cutW) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 組合圖形：正方形內挖空小正方形（回字形）
      var big = H.ri(10, 16), sm = H.ri(4, 7);
      var ans = big * big - sm * sm;
      return H.mkQ(1, 'Un grand carré a un côté de ' + big + ' cm ; en son centre, on évide un petit carré de côté ' + sm + ' cm. Quelle est l\'aire du cadre restant en cm² ?',
        ans + ' cm²', [((big - sm) * (big - sm)) + ' cm²', (big * big + sm * sm) + ' cm²', (big * 4 - sm * 4) + ' cm²'],
        'Aire du cadre = ' + big + ' × ' + big + ' − ' + sm + ' × ' + sm + ' = ' + (big * big) + ' − ' + (sm * sm) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T10 梯形倒放（平行的兩條是左右邊）概念
      var top = H.ri(5, 9), bot = top + H.ri(4, 6), h = H.ri(6, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Un trapèze est posé horizontalement ; ses deux côtés parallèles gauche et droit mesurent ' + top + ' cm et ' + bot + ' cm, et la distance horizontale entre ces deux côtés parallèles est de ' + h + ' cm. Quelle est son aire en cm² ?',
        area + ' cm²', [((top + bot) * h) + ' cm²', (bot * h) + ' cm²', (area - h) + ' cm²'],
        'Les deux bases sont les côtés parallèles, et la distance perpendiculaire entre eux est la hauteur : (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 組合圖形：兩個梯形對稱拼成六邊形
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), h = H.ri(4, 7);
      var tot = (top + bot) * h; // 2 * ((top+bot)*h/2)
      return H.mkQ(1, 'Un hexagone est formé de deux trapèzes identiques assemblés le long de leur grande base ; chaque trapèze a une petite base de ' + top + ' cm, de base inférieure ' + bot + ' cm et de hauteur ' + h + ' cm. Quelle est l\'aire totale de l\'hexagone en cm² ?',
        tot + ' cm²', [Math.round(tot / 2) + ' cm²', (tot * 2) + ' cm²', (bot * h * 2) + ' cm²'],
        'Somme des aires des deux trapèzes identiques = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 × 2 = (' + top + ' + ' + bot + ') × ' + h + ' = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T12 梯形定義（香港標準：只有一組對邊平行）
      return H.mkQ(1, 'Selon le programme de mathématiques du primaire (Hong Kong), quelle propriété possède un trapèze ?',
        'Il n\'a qu\'une seule paire de côtés opposés parallèles', ['Il a deux paires de côtés opposés parallèles', 'Ses quatre côtés sont toujours égaux', 'Il a toujours deux angles droits'],
        'Dans le programme de Hong Kong, un trapèze est un quadrilatère qui a « une seule paire de côtés opposés parallèles » (le parallélogramme n\'est donc pas un trapèze).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 已知面積、上底、下底，反推高（必先乘 2！）
      var top = H.ri(5, 9), bot = top + H.ri(3, 7), h = H.ri(5, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(2, 'L\'aire d\'un trapèze est de ' + area + ' cm², sa petite base mesure ' + top + ' cm et sa grande base mesure ' + bot + ' cm. Quelle est sa hauteur en cm ?',
        h + ' cm', [H.fmt(area / (top + bot), 1) + ' cm', (h * 2) + ' cm', (h + 2) + ' cm'],
        'Hauteur = aire × 2 ÷ (petite base + grande base) = ' + area + ' × 2 ÷ (' + top + ' + ' + bot + ') = ' + (area * 2) + ' ÷ ' + (top + bot) + ' = ' + h + ' cm。',
        { mode: 'fill', trap: 'Oubli de multiplier par 2 en retrouvant la hauteur d\'un trapèze' });
    },
    function () { // T14 [陷阱] 已知面積、高、下底，反推上底
      var top = H.ri(4, 9), bot = top + H.ri(4, 8), h = H.ri(4, 8);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(2, 'L\'aire d\'un trapèze est de ' + area + ' cm², et sa hauteur est de ' + h + ' cm et sa grande base mesure ' + bot + ' cm. Quelle est la longueur de sa petite base en cm ?',
        top + ' cm', [Math.max(1, Math.round(area / h - bot)) + ' cm', (top + bot) + ' cm', (top + 2) + ' cm'],
        'Petite base + grande base = ' + area + ' × 2 ÷ ' + h + ' = ' + (top + bot) + ' cm ; petite base = ' + (top + bot) + ' − ' + bot + ' = ' + top + ' cm。',
        { mode: 'fill', trap: 'Oubli de soustraire la grande base ou de multiplier par 2 pour trouver la petite base' });
    },
    function () { // T15 [陷阱] 靠牆圍梯形菜園（周界減高得上下底之和！）
      var fence = H.pick([36, 40, 44, 48]), h = H.pick([10, 12, 14]);
      var sumBases = fence - h;
      var area = (sumBases * h) / 2;
      return H.mkQ(2, 'M. Martin utilise une clôture de ' + fence + ' m pour délimiter un potager en forme de trapèze rectangle adossé à un mur (le côté contre le mur n\'a pas besoin de clôture, et le côté perpendiculaire au mur mesure ' + h + ' m de hauteur). Quelle est l\'aire du potager en mètres carrés ?',
        area + ' m²', [((fence * h) / 2) + ' m²', (sumBases * h) + ' m²', ((fence - 2 * h) * h / 2) + ' m²'],
        'Petite base + grande base = longueur totale de la clôture - hauteur = ' + fence + ' − ' + h + ' = ' + sumBases + ' m ; aire = ' + sumBases + ' × ' + h + ' ÷ 2 = ' + area + ' m²。',
        { mode: 'fill', trap: 'Trapèze contre un mur : inutile de connaître séparément les deux bases' });
    },
    function () { // T16 [陷阱] 梯形中剪去最大平行四邊形，求餘下三角形面積
      var top = H.ri(6, 10), bot = top + H.ri(4, 10), h = H.ri(5, 9);
      if (((bot - top) * h) % 2 !== 0) bot += 1;
      var triArea = ((bot - top) * h) / 2;
      return H.mkQ(2, 'Dans un trapèze de petite base ' + top + ' cm, de base inférieure ' + bot + ' cm et de hauteur ' + h + ' cm, on découpe le plus grand parallélogramme possible. Quelle est l\'aire de la partie restante en cm² ?',
        triArea + ' cm²', [(top * h) + ' cm²', (((top + bot) * h) / 2) + ' cm²', ((bot - top) * h) + ' cm²'],
        'Base du plus grand parallélogramme = petite base ' + top + ' cm, le reste est un triangle (base ' + (bot - top) + ' cm et de hauteur ' + h + ' cm), aire = (' + bot + ' − ' + top + ') × ' + h + ' ÷ 2 = ' + triArea + ' cm²。',
        { mode: 'fill', trap: 'Découper le plus grand parallélogramme d\'un trapèze laisse un triangle' });
    },
    function () { // T17 [陷阱] 堆疊原木總數（借用梯形面積公式）
      var top = H.ri(4, 7), layers = H.ri(5, 8), bot = top + layers - 1;
      var tot = ((top + bot) * layers) / 2;
      return H.mkQ(2, 'Une scierie empile des rondins en trapèze : la rangée du haut compte ' + top + ' rondins, chaque rangée suivante en a 1 de plus, et la rangée du bas en compte ' + bot + ' rondins, pour un total de ' + layers + ' rangées. Combien y a-t-il de rondins en tout ?',
        tot + ' côtés', [((top + bot) * layers) + ' côtés', (((top + bot) * (layers - 1)) / 2) + ' côtés', (tot + layers) + ' côtés'],
        'Nombre total = (haut + bas) × rangées ÷ 2 = (' + top + ' + ' + bot + ') × ' + layers + ' ÷ 2 = ' + tot + ' pattes.',
        { mode: 'fill', trap: 'Erreur fréquente : calculer le nombre de rangées en faisant bas moins haut' });
    },
    function () { // T18 [陷阱] 兩個正方形並排重疊（扣減重疊區）
      var s1 = H.ri(8, 12), s2 = H.ri(6, 9), ov = H.ri(10, 20);
      var ans = s1 * s1 + s2 * s2 - ov;
      return H.mkQ(2, 'On place côte à côte (sans chevauchement) deux carrés de côté ' + s1 + ' cm et de côté ' + s2 + ' cm se chevauchent partiellement à plat, et l\'aire de la partie superposée est de ' + ov + ' cm². Quelle aire totale de la table recouvrent-elles en cm² ?',
        ans + ' cm²', [(s1 * s1 + s2 * s2) + ' cm²', (s1 * s1 + s2 * s2 - 2 * ov) + ' cm²', (s1 * s1 + s2 * s2 + ov) + ' cm²'],
        'Aire recouverte = somme des deux carrés - aire superposée (à soustraire 1 seule fois) = ' + (s1 * s1) + ' + ' + (s2 * s2) + ' − ' + ov + ' = ' + ans + ' cm²。',
        { mode: 'fill', trap: 'Oubli ou double soustraction de la zone de chevauchement' });
    },
    function () { // T19 [高階] 凸字形 / 箭咀組合多邊形面積（列式應用題）
      var bodyL = H.ri(10, 16), bodyW = H.ri(4, 8);
      var headBase = bodyW + H.ri(4, 8), headH = H.ri(6, 10);
      if ((headBase * headH) % 2 !== 0) headH += 1;
      var ans = bodyL * bodyW + (headBase * headH) / 2;
      return H.mkQ(3, '(Problème à résoudre) Une flèche indicatrice est formée sans chevauchement d\'un corps rectangulaire (longueur ' + bodyL + ' cm de long et ' + bodyW + ' cm) et d\'une pointe en triangle isocèle (base ' + headBase + ' cm et de hauteur ' + headH + ' cm). Calcule l\'aire totale de la flèche :',
        ans + ' cm²', [(bodyL * bodyW + headBase * headH) + ' cm²', (bodyL * headBase) + ' cm²', (ans - bodyW) + ' cm²'],
        'Corps rectangulaire = ' + bodyL + ' × ' + bodyW + ' = ' + (bodyL * bodyW) + ' cm² ; pointe triangulaire = ' + headBase + ' × ' + headH + ' ÷ 2 = ' + ((headBase * headH) / 2) + ' cm² ; aire totale = ' + (bodyL * bodyW) + ' + ' + ((headBase * headH) / 2) + ' = ' + ans + ' cm².',
        { mode: 'word', trap: 'Oubli de diviser par 2 l\'aire du triangle dans une figure composée' });
    },
    function () { // T20 [高階] 長方形內剪出梯形＋三角形留白（填補法）
      var L = H.ri(16, 22), W = H.ri(10, 14);
      var top = H.ri(6, 10), bot = L - 2;
      if (((top + bot) * W) % 2 !== 0) bot -= 1;
      var trapA = ((top + bot) * W) / 2;
      var leftA = L * W - trapA;
      return H.mkQ(3, '(Problème avec calcul) Dans un carton rectangulaire de longueur ' + L + ' cm de long et ' + W + ' cm, on découpe un motif en trapèze de petite base ' + top + ' cm, de base inférieure ' + bot + ' cm et de hauteur ' + W + ' cm. Quelle est l\'aire totale des chutes de papier restantes en centimètres carrés ?',
        leftA + ' cm²', [trapA + ' cm²', (L * W - (top + bot) * W) + ' cm²', (leftA + 10) + ' cm²'],
        'Aire du rectangle = ' + L + ' × ' + W + ' = ' + (L * W) + ' cm² ; aire du trapèze = (' + top + ' + ' + bot + ') × ' + W + ' ÷ 2 = ' + trapA + ' cm² ; reste = ' + (L * W) + ' − ' + trapA + ' = ' + leftA + ' cm².',
        { mode: 'word', trap: 'La question demande les chutes restantes, pas le trapèze découpé' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['fr'];
  B.P5 = B.P5 || {};

  // =========================================================================
  // 13. MATH-P5-13-VOL1：體積（一）：cm³、m³ 與分層點數（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-13-VOL1'] = [
    function () { // T01 1 立方厘米的定義
      return H.mkQ(1, 'Quelle est l\'arête d\'un cube dont le volume est exactement de 1 centimètre cube (1 cm³) ?',
        '1 centimètre', ['1 m', '10 cm', '1 millimètre'],
        '1 cm × 1 cm × 1 cm = 1 cm³, donc l\'arête mesure 1 centimètre.', { mode: 'mc' });
    },
    function () { // T02 1 立方米的定義
      return H.mkQ(1, 'Un grand conteneur cubique a une arête de 1 m. Quel est son volume ?',
        '1 mètre cube (1 m³)', ['1 mètre carré (1 m²)', '100 centimètres cubes (100 cm³)', '1000 centimètres cubes (1000 cm³)'],
        '1 m × 1 m × 1 m = 1 m³ (le volume se mesure en unités cubes, pas carrées).', { mode: 'mc' });
    },
    function () { // T03 選擇合適的體積單位（物件估計）
      var pack = H.pick([
        ['Le volume d\'une salle de classe', 'Mètre cube (m³)', 'Centimètre cube (cm³)', 'mètre carré (m²)', 'centimètre (cm)'],
        ['Le volume d\'une gomme', 'Centimètre cube (cm³)', 'Mètre cube (m³)', 'centimètre carré (cm²)', 'millimètres (mm)'],
        ['Le volume d\'un bus à impériale', 'Mètre cube (m³)', 'Centimètre cube (cm³)', 'mètre carré (m²)', 'kilomètres (km)'],
        ['Le volume d\'une brique de boisson', 'Centimètre cube (cm³)', 'Mètre cube (m³)', 'centimètre carré (cm²)', 'mètre (m)']
      ]);
      return H.mkQ(1, 'Pour mesurer « ' + pack[0] + ' », quelle est l\'unité la plus adaptée ?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Les grands espaces (classe, bus, conteneur) utilisent le mètre cube (m³) ; les petits objets (gomme, trousse, brique de boisson) utilisent le centimètre cube (cm³).', { mode: 'mc' });
    },
    function () { // T04 兩層積木分層點數
      var l1 = H.ri(6, 12), l2 = H.ri(2, l1 - 2), tot = l1 + l2;
      return H.mkQ(1, 'Un solide est construit avec des petits cubes de 1 cm³ : la couche du bas compte ' + l1 + ' cubes et la couche du haut compte ' + l2 + ' cubes. Quel est le volume de ce solide en cm³ ?',
        tot + ' cm³', [(l1 * l2) + ' cm³', l1 + ' cm³', (tot + 2) + ' cm³'],
        'Addition par couche : ' + l1 + ' + ' + l2 + ' = ' + tot + ' cubes = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T05 三層金字塔形積木點數
      var l1 = H.ri(8, 12), l2 = H.ri(4, 7), l3 = H.ri(1, 3), tot = l1 + l2 + l3;
      return H.mkQ(1, 'Un solide à trois couches fait de cubes de 1 cm³ compte, de bas en haut, ' + l1 + ' cubes, ' + l2 + ' cubes et ' + l3 + ' cubes. Quel est son volume total en cm³ ?',
        tot + ' cm³', [(l1 + l2) + ' cm³', (l1 * 3) + ' cm³', (tot - l3) + ' cm³'],
        'Volume total = ' + l1 + ' + ' + l2 + ' + ' + l3 + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T06 體積守恆（改變形狀不改體積）
      var n = H.ri(12, 24);
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' et ' + p[1] + ' utilisent chacun ' + n + ' cubes de 1 cm³ : ' + p[0] + ' construit un pavé droit, ' + p[1] + ' construit un escalier. Quel solide a le plus grand volume ?',
        'Identiques, tous deux de ' + n + ' cm³', [p[0] + ' a le plus grand volume', p[1] + ' a le plus grand volume', 'Impossible de comparer'],
        'Tant que le nombre de cubes de 1 cm³ est identique et sans chevauchement, quelle que soit la disposition, le volume est toujours de ' + n + ' cm³。', { mode: 'mc' });
    },
    function () { // T07 長方體行列層點數（每層排數 × 層數）
      var r = H.ri(3, 5), c = H.ri(2, 4), h = H.ri(2, 4);
      var tot = r * c * h;
      return H.mkQ(1, 'On construit un pavé droit avec des cubes de 1 cm³ : chaque rangée contient ' + r + ' cubes, disposés en ' + c + ' rangées par couche, sur ' + h + ' couches. Quel est le volume en cm³ ?',
        tot + ' cm³', [(r * c) + ' cm³', (r + c + h) + ' cm³', (tot + r) + ' cm³'],
        'Chaque couche compte ' + r + ' × ' + c + ' = ' + (r * c) + ' cubes, sur ' + h + ' couches = ' + (r * c) + ' × ' + h + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T08 2 cm 邊長小積木拼合（留意每粒不是 1 cm³！）
      var n = H.ri(4, 9);
      var ans = n * 8;
      return H.mkQ(1, 'Chaque petit cube a un volume de 8 cm³. Avec ' + n + ' de ces cubes assemblés en un solide, quel est le volume total en cm³ ?',
        ans + ' cm³', [n + ' cm³', (n * 2) + ' cm³', (n * 4) + ' cm³'],
        'Volume total = ' + n + ' × 8 = ' + ans + ' cm³。', { mode: 'fill' });
    },
    function () { // T09 補齊成大正方體還差多少粒（2×2×2 或 3×3×3）
      var side = H.pick([2, 3]);
      var full = side * side * side;
      var cur = H.ri(Math.floor(full / 2), full - 2);
      var need = full - cur;
      return H.mkQ(1, 'Il y a maintenant ' + cur + ' petits cubes de 1 cm³. Combien de cubes faut-il ajouter au minimum pour former un grand cube plein d\'arête ' + side + ' cm ?',
        need + ' points', [(side * side - cur > 0 ? side * side - cur : need + 3) + ' points', full + ' points', (need + 2) + ' points'],
        'Un cube d\'arête ' + side + ' cm nécessite ' + side + ' × ' + side + ' × ' + side + ' = ' + full + ' cubes ; il en manque ' + full + ' − ' + cur + ' = ' + need + ' points.', { mode: 'fill' });
    },
    function () { // T10 比較兩物件體積大小（單位統一）
      var v1 = H.ri(18, 35), v2 = v1 + H.ri(5, 14);
      return H.mkQ(1, 'Le solide A est formé de ' + v1 + ' cubes de 1 cm³, et le solide B de ' + v2 + ' cubes de 1 cm³. De combien de cm³ le volume de B dépasse-t-il celui de A ?',
        (v2 - v1) + ' cm³', [(v1 + v2) + ' cm³', v2 + ' cm³', (v2 - v1 + 2) + ' cm³'],
        'Différence = ' + v2 + ' − ' + v1 + ' = ' + (v2 - v1) + ' cm³。', { mode: 'fill' });
    },
    function () { // T11 拆開正方體每層相等
      var layer = H.pick([4, 9, 16]), h = H.ri(2, 4);
      var tot = layer * h;
      return H.mkQ(1, 'Un prisme plein compte ' + layer + ' cubes de 1 cm³ par couche, sur ' + h + ' couches. Quel est son volume total en cm³ ?',
        tot + ' cm³', [(layer + h) + ' cm³', layer + ' cm³', (tot + layer) + ' cm³'],
        'Volume total = ' + layer + ' × ' + h + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T12 區分體積與面積概念
      return H.mkQ(1, 'Laquelle des descriptions suivantes correspond au « volume » d\'un objet ?',
        'La place qu\'occupe un livre dans l\'espace', ['La surface de la couverture du livre', 'La longueur totale des quatre bords de la couverture du livre', 'La masse du livre'],
        'La place occupée par un objet dans l\'espace s\'appelle le « volume » ; la taille de la surface est l\'aire, et la longueur du contour est le périmètre.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 1 立方米 ＝ 1,000,000 立方厘米（百萬進率大陷阱！）
      var m3 = H.ri(2, 5);
      return H.mkQ(2, m3 + ' mètres cubes (' + m3 + ' m³) équivaut à combien de centimètres cubes (cm³) ? (Attention, le facteur n\'est pas 100 !)',
        (m3 * 1000000).toLocaleString('en-US') + ' cm³',
        [(m3 * 100).toLocaleString('en-US') + ' cm³', (m3 * 1000).toLocaleString('en-US') + ' cm³', (m3 * 10000).toLocaleString('en-US') + ' cm³'],
        '1 m = 100 cm, donc 1 m³ = 100 × 100 × 100 = 1 000 000 cm³ ; ' + m3 + ' m³ = ' + (m3 * 1000000).toLocaleString('en-US') + ' cm³。',
        { mode: 'mc', trap: 'Conversion de m³ en cm³ en multipliant à tort par 100 ou 1000' });
    },
    function () { // T14 [陷阱] 隱藏底層積木分層點數
      var top = H.ri(2, 4), visibleBase = H.ri(3, 5);
      var base = visibleBase + top; // 頂層下方必有被遮擋的底層積木
      var tot = base + top;
      return H.mkQ(2, 'Un solide plein à deux couches est fait de cubes de 1 cm³ (sans cube suspendu) : la couche du haut compte ' + top + ' cubes ; vus du dessus, les cubes visibles de la couche du bas (non cachés par la couche du haut) sont au nombre de ' + visibleBase + ' cubes. Quel est le volume total de ce solide en cm³ ?',
        tot + ' cm³', [(visibleBase + top) + ' cm³', (visibleBase + 2 * top + 1) + ' cm³', (base) + ' cm³'],
        'Sous les ' + top + ' cubes du haut se cachent obligatoirement ' + top + ' cubes en dessous ! La couche du bas compte donc ' + visibleBase + ' + ' + top + ' = ' + base + ' cubes, et le volume total = ' + base + ' + ' + top + ' = ' + tot + ' cm³。',
        { mode: 'fill', trap: 'Oubli de compter les cubes cachés sous la couche supérieure' });
    },
    function () { // T15 [陷阱] 從大長方體挖空核心（空心框體積）
      var L = 4, W = 4, Hh = H.pick([2, 3]);
      var full = L * W * Hh;
      var hole = 2 * 2 * Hh;
      var ans = full - hole;
      return H.mkQ(2, 'Un pavé droit en cubes de 4×4× ' + Hh + ' (en cm) est percé de haut en bas en son centre d\'un trou carré de 2×2× ' + Hh + ' . Quel est le volume des cubes restants en cm³ ?',
        ans + ' cm³', [full + ' cm³', (full - 4) + ' cm³', (ans - 4) + ' cm³'],
        'Total = 4 × 4 × ' + Hh + ' = ' + full + ' cm³ ; trou = 2 × 2 × ' + Hh + ' = ' + hole + ' cm³ ; reste = ' + full + ' − ' + hole + ' = ' + ans + ' cm³。',
        { mode: 'fill', trap: 'Oubli de multiplier le trou traversant par la hauteur' });
    },
    function () { // T16 [陷阱] 階梯形立體（3 級台階每級闊度相同）
      var w = H.ri(2, 4);
      var tot = (3 + 2 + 1) * w;
      return H.mkQ(2, 'Un escalier plein à 3 marches est formé de cubes de 1 cm³ : chaque marche a une largeur de ' + w + ' cubes ; la 1re marche a une hauteur de 1 cube, la 2e de 2 cubes et la 3e de 3 cubes. Quel est le volume total en cm³ ?',
        tot + ' cm³', [(3 * w) + ' cm³', (9 * w) + ' cm³', (tot + w) + ' cm³'],
        'Chaque tranche latérale compte 1 + 2 + 3 = 6 cubes, sur une largeur de ' + w + ' tranches, donc volume total = 6 × ' + w + ' = ' + tot + ' cm³。',
        { mode: 'fill', trap: 'Oubli de compter les cubes de soutien à l\'intérieur des marches' });
    },
    function () { // T17 [陷阱] 單位比較（0.5 m³ vs 50,000 cm³）
      return H.mkQ(2, 'Entre « 0.5 mètre cube » et « 50 000 centimètres cubes », lequel a le plus grand volume ?',
        '0.5 mètre cube est plus grand', ['50 000 centimètres cubes est plus grand', 'Les deux sont égaux', 'Impossible de comparer'],
        '0.5 m³ = 0.5 × 1 000 000 = 500 000 cm³, soit 10 fois 50 000 cm³ !',
        { mode: 'mc', trap: 'Croire à tort que 1 m³ = 100 000 cm³' });
    },
    function () { // T18 [陷阱] 每個小正方體邊長 2 cm（體積是 8 cm³ 而非 2 cm³）
      var cnt = H.ri(5, 11);
      var ans = cnt * 8;
      return H.mkQ(2, 'Avec ' + cnt + ' petits cubes « d\'arête 2 cm » forment un solide. Quel est son volume total en cm³ ? (Attention au volume de chaque cube !)',
        ans + ' cm³', [(cnt * 2) + ' cm³', (cnt * 4) + ' cm³', (cnt * 6) + ' cm³'],
        'Volume d\'un cube d\'arête 2 cm = 2 × 2 × 2 = 8 cm³ ; volume total = ' + cnt + ' × 8 = ' + ans + ' cm³。',
        { mode: 'fill', trap: 'Erreur : calculer le volume d\'un cube de 2 cm d\'arête comme 2 ou 4 cm³' });
    },
    function () { // T19 [高階] 已知分層格網頂視高度圖求總體積（列式應用題）
      var a = H.ri(2, 4), b = H.ri(1, 3), c = H.ri(2, 3), d = H.ri(1, 2);
      var sum = a + b + c + d;
      var unitVol = H.pick([1, 8]);
      var side = unitVol === 1 ? 1 : 2;
      var ans = sum * unitVol;
      return H.mkQ(3, '(Problème à résoudre) Avec des cubes d\'arête ' + side + ' cm empilés sur une grille 2×2, les quatre cases contiennent respectivement ' + a + ' cubes, ' + b + ' cubes, ' + c + ' cubes et ' + d + ' cubes. Quel est le volume total du solide en centimètres cubes ?',
        ans + ' centimètres cubes', [sum + ' centimètres cubes', (sum * side) + ' centimètres cubes', (ans + unitVol) + ' centimètres cubes'],
        'Nombre total de cubes = ' + a + ' + ' + b + ' + ' + c + ' + ' + d + ' = ' + sum + ' cubes ; volume d\'un cube = ' + side + ' × ' + side + ' × ' + side + ' = ' + unitVol + ' cm³ ; volume total = ' + sum + ' × ' + unitVol + ' = ' + ans + ' centimètres cubes.',
        { mode: 'word', trap: 'Empilement sur grille et multiplication par le volume d\'un cube' });
    },
    function () { // T20 [高階] 補滿 3×3×3 正方體所需積木費用
      var have = H.ri(14, 21), need = 27 - have, price = H.pick([2.5, 3.5, 4.5]);
      var cost = H.rd(need * price, 1);
      return H.mkQ(3, '(Problème à résoudre) Léo possède ' + have + ' cubes en bois de 1 cm³ et veut en acheter d\'autres pour former un grand cube plein de 3 cm × 3 cm × 3 cm. Si chaque cube coûte ' + price.toFixed(1) + ' €, combien doit-il payer au minimum ?',
        H.money(cost), [H.money(H.rd(27 * price, 1)), H.money(H.rd((9 - have > 0 ? 9 - have : need + 2) * price, 1)), H.money(H.rd(have * price, 1))],
        'Le grand cube nécessite 3 × 3 × 3 = 27 cubes ; il faut en acheter 27 - ' + have + ' = ' + need + ' cubes ; coût = ' + need + ' × ' + price.toFixed(1) + ' = ' + H.fmt(cost, 1) + ' €.',
        { mode: 'word', trap: 'Compléter un cube, calculer la différence puis multiplier par le prix unitaire' });
    }
  ];

  // =========================================================================
  // 14. MATH-P5-14-VOL2：長方體與正方體的體積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-14-VOL2'] = [
    function () { // T01 長方體體積基本計算（附 SVG）
      var L = H.ri(6, 12), W = H.ri(3, 7), Hh = H.ri(4, 8), vol = L * W * Hh;
      return H.mkQ(1, 'Observe la figure ci-contre et calcule le volume de ce pavé droit :',
        vol + ' cm³', [(L * W) + ' cm³', ((L + W + Hh) * 4) + ' cm³', (2 * (L * W + W * Hh + L * Hh)) + ' cm³'],
        'Volume du pavé droit = longueur × largeur × hauteur = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + vol + ' cm³。',
        { mode: 'fill', svg: H.SVG5.cuboid(L, W, Hh, 'cm') });
    },
    function () { // T02 正方體體積基本計算（附 SVG）
      var s = H.ri(3, 9), vol = s * s * s;
      return H.mkQ(1, 'L\'arête d\'une boîte cadeau cubique mesure ' + s + ' cm. Quel est son volume en cm³ ?',
        vol + ' cm³', [(s * s) + ' cm³', (s * s * 6) + ' cm³', (s * 12) + ' cm³'],
        'Volume du cube = arête × arête × arête = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' cm³ (attention à ne pas calculer l\'aire totale 6×arête² ni arête×3 !).',
        { mode: 'fill', svg: H.SVG5.cuboid(s, s, s, 'cm') });
    },
    function () { // T03 已知底面積與高求體積
      var baseA = H.ri(24, 65), Hh = H.ri(4, 9), vol = baseA * Hh;
      return H.mkQ(1, 'L\'aire de la base d\'un réservoir en forme de pavé droit est de ' + baseA + ' cm², et sa hauteur est de ' + Hh + ' cm. Quel est son volume en cm³ ?',
        vol + ' cm³', [(baseA + Hh) + ' cm³', (baseA * Hh * 2) + ' cm³', (vol + baseA) + ' cm³'],
        'Volume = aire de la base × hauteur = ' + baseA + ' × ' + Hh + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T04 已知體積、長、闊，反推高
      var L = H.ri(6, 10), W = H.ri(4, 7), Hh = H.ri(5, 9), vol = L * W * Hh;
      return H.mkQ(1, 'Le volume d\'une caisse en bois en forme de pavé droit est de ' + vol + ' cm³, sa longueur est de ' + L + ' cm, sa largeur est de ' + W + ' cm. Quelle est sa hauteur en cm ?',
        Hh + ' cm', [(vol / L) + ' cm', (Hh + 2) + ' cm', (vol - L * W) + ' cm'],
        'Hauteur = volume ÷ longueur ÷ largeur = ' + vol + ' ÷ (' + L + ' × ' + W + ') = ' + vol + ' ÷ ' + (L * W) + ' = ' + Hh + ' cm。', { mode: 'fill' });
    },
    function () { // T05 已知體積與底面積反推高
      var baseA = H.pick([25, 36, 40, 48, 50]), Hh = H.ri(6, 12), vol = baseA * Hh;
      return H.mkQ(1, 'Le volume d\'un bloc en forme de pavé droit est de ' + vol + ' cm³, l\'aire de sa base est de ' + baseA + ' cm². Quelle est sa hauteur en cm ?',
        Hh + ' cm', [(Hh * 2) + ' cm', (vol - baseA) + ' cm', (Hh + 3) + ' cm'],
        'Hauteur = volume ÷ aire de la base = ' + vol + ' ÷ ' + baseA + ' = ' + Hh + ' cm。', { mode: 'fill' });
    },
    function () { // T06 已知正方體體積反推邊長（常見立方數）
      var s = H.pick([3, 4, 5, 6, 7, 10]), vol = s * s * s;
      return H.mkQ(1, 'Le volume d\'un cube est de ' + vol + ' cm³. Quelle est la longueur de son arête en cm ?',
        s + ' cm', [Math.round(vol / 3) + ' cm', (s * s) + ' cm', (s + 1) + ' cm'],
        'Puisque ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ', donc l\'arête du cube mesure ' + s + ' cm (ne divisez surtout pas le volume par 3 !).', { mode: 'fill' });
    },
    function () { // T07 長方體貨櫃體積（立方米）
      var L = H.ri(5, 10), W = H.ri(2, 4), Hh = H.ri(2, 4), vol = L * W * Hh;
      return H.mkQ(1, 'Un conteneur en forme de pavé droit mesure ' + L + ' m de long et ' + W + ' mètres, hauteur ' + Hh + ' mètres. Quel est son volume en mètres cubes ?',
        vol + ' m³', [((L + W + Hh) * 4) + ' m³', (L * W) + ' m³', (vol + L) + ' m³'],
        'Volume = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + vol + ' m³。', { mode: 'fill' });
    },
    function () { // T08 小數邊長長方體體積
      var L = H.pick([4.5, 6.5, 8.5]), W = 4, Hh = H.pick([2.5, 3.5, 5]);
      var vol = H.rd(L * W * Hh, 1);
      return H.mkQ(1, 'Un pavé droit mesure ' + L + ' cm de long et ' + W + ' cm et de hauteur ' + Hh + ' cm. Calcule son volume :',
        H.fmt(vol, 1) + ' cm³', [H.fmt(L * W, 1) + ' cm³', H.fmt(vol * 2, 1) + ' cm³', H.fmt(vol + 10, 1) + ' cm³'],
        'Volume = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + H.fmt(L * W, 1) + ' × ' + Hh + ' = ' + H.fmt(vol, 1) + ' cm³。', { mode: 'fill' });
    },
    function () { // T09 已知正方體一面面積求體積
      var s = H.ri(4, 9), faceA = s * s, vol = s * s * s;
      return H.mkQ(1, 'L\'aire d\'une face d\'un cube est de ' + faceA + ' cm². Quel est son volume en cm³ ?',
        vol + ' cm³', [(faceA * 6) + ' cm³', (faceA * 4) + ' cm³', (s * 12) + ' cm³'],
        'Puisque ' + s + ' × ' + s + ' = ' + faceA + ', donc l\'arête mesure ' + s + ' cm ; volume = ' + faceA + ' × ' + s + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T10 體積比較（長方體 vs 正方體）
      var s = 6, L = 8, W = 5, Hh = 5; // 216 vs 200
      var diff = s * s * s - L * W * Hh;
      return H.mkQ(1, 'Le cube A a une arête de ' + s + ' cm, et le pavé droit B mesure ' + L + ' cm de long et ' + W + ' cm et de hauteur ' + Hh + ' cm. Quelle est la différence de volume entre les deux en cm³ ?',
        diff + ' cm³', [(s * s * s) + ' cm³', (L * W * Hh) + ' cm³', (diff + 10) + ' cm³'],
        'A = 6×6×6 = 216 cm³ ; B = 8×5×5 = 200 cm³ ; différence = 216 - 200 = ' + diff + ' cm³。', { mode: 'fill' });
    },
    function () { // T11 兩個相同長方體拼合總體積
      var L = H.ri(5, 9), W = H.ri(3, 6), Hh = H.ri(3, 5);
      var tot = 2 * L * W * Hh;
      return H.mkQ(1, 'En assemblant 2 briques identiques de longueur ' + L + ' cm de long et ' + W + ' cm et de hauteur ' + Hh + ' cm, quel est le volume total en cm³ ?',
        tot + ' cm³', [(L * W * Hh) + ' cm³', (tot * 2) + ' cm³', (tot + L * W) + ' cm³'],
        'Volume d\'une brique = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + (L * W * Hh) + ' cm³ ; les deux ensemble font ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T12 已知正方體底面周界求體積
      var s = H.ri(3, 8), perim = s * 4, vol = s * s * s;
      return H.mkQ(1, 'Le périmètre de la base d\'un cube est de ' + perim + ' cm. Quel est son volume en cm³ ?',
        vol + ' cm³', [(perim * perim * perim) + ' cm³', (s * s) + ' cm³', (vol + s) + ' cm³'],
        'Côté = ' + perim + ' ÷ 4 = ' + s + ' cm ; volume = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 裝正方體積木（逐邊取整，不可總體積相除！）
      var s = H.pick([2, 3]);
      var nx = H.ri(3, 4), ny = H.ri(2, 3), nz = H.ri(2, 3);
      var L = s * nx + 1, W = s * ny + 1, Hh = s * nz + 1;
      var exact = nx * ny * nz;
      var wrong = Math.floor((L * W * Hh) / (s * s * s));
      if (wrong === exact) wrong = exact + 3;
      return H.mkQ(2, 'L\'intérieur d\'une boîte en forme de pavé droit mesure ' + L + ' cm de long et ' + W + ' cm et de hauteur ' + Hh + ' cm. Combien de cubes d\'arête ' + s + ' cm peut-on y ranger au maximum ? (Les cubes ne peuvent pas être coupés.)',
        exact + ' points', [wrong + ' points', (nx * ny) + ' points', (exact + nx) + ' points'],
        'Il faut calculer par côté en arrondissant à l\'entier inférieur : en longueur ' + nx + ' cubes (reste 1 cm), en largeur ' + ny + ' cubes, en hauteur ' + nz + ' cubes, soit au maximum ' + nx + ' × ' + ny + ' × ' + nz + ' = ' + exact + ' cubes (il ne faut pas diviser les volumes totaux !).',
        { mode: 'fill', trap: 'Rangement de cubes : arrondir à l\'entier par côté' });
    },
    function () { // T14 [陷阱] 正方體邊長倍增（體積變 8 倍或 27 倍）
      var k = H.pick([2, 3]);
      var mult = k * k * k;
      return H.mkQ(2, 'Si l\'on multiplie l\'arête d\'un cube par ' + k + ' , par combien son volume est-il multiplié ?',
        mult + ' fois', [k + ' fois', (k * k) + ' fois', (k * 6) + ' fois'],
        'Nouveau volume = (' + k + 'a) × (' + k + 'a) × (' + k + 'a) = ' + mult + ' a³, soit ' + mult + ' fois l\'aire initiale !',
        { mode: 'mc', trap: 'Erreur : croire que multiplier l\'arête par k multiplie le volume par k' });
    },
    function () { // T15 [陷阱] 從長方體切出最大正方體，求餘下體積
      var s = H.ri(4, 7), L = s + H.ri(3, 6), W = s + H.ri(1, 3);
      var total = L * W * s, cube = s * s * s, rem = total - cube;
      return H.mkQ(2, 'Dans un bloc de bois en pavé droit de longueur ' + L + ' cm de long et ' + W + ' cm et de hauteur ' + s + ' cm, on découpe le plus grand cube possible. Quel est le volume du bois restant en cm³ ?',
        rem + ' cm³', [cube + ' cm³', total + ' cm³', (rem - s) + ' cm³'],
        'L\'arête du plus grand cube est limitée par le plus petit côté de ' + s + ' cm, volume = ' + s + '³ = ' + cube + ' cm³ ; reste = ' + total + ' − ' + cube + ' = ' + rem + ' cm³。',
        { mode: 'fill', trap: 'Plus grand cube : l\'arête égale le plus petit côté' });
    },
    function () { // T16 [陷阱] 單位不統一（米與厘米混用求長方體體積）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([20, 30, 40]), H_cm = H.pick([10, 15, 20]);
      var vol = Math.round(L_m * 100) * W_cm * H_cm;
      return H.mkQ(2, 'Une poutre en bois en forme de pavé droit mesure ' + L_m + ' m de long et ' + W_cm + ' cm et de hauteur ' + H_cm + ' centimètres. Quel est son volume en centimètres cubes ?',
        vol.toLocaleString('en-US') + ' cm³',
        [Math.round(L_m * W_cm * H_cm).toLocaleString('en-US') + ' cm³', (vol / 10).toLocaleString('en-US') + ' cm³', (vol * 10).toLocaleString('en-US') + ' cm³'],
        L_m + ' m = ' + Math.round(L_m * 100) + ' centimètres ; volume = ' + Math.round(L_m * 100) + ' × ' + W_cm + ' × ' + H_cm + ' = ' + vol.toLocaleString('en-US') + ' cm³。',
        { mode: 'mc', trap: 'Unités des trois dimensions du pavé droit non converties' });
    },
    function () { // T17 [陷阱] 長方體鐵塊熔鑄成另一長方體（體積守恆反推高）
      var L1 = 12, W1 = 8, H1 = 5; // 480
      var L2 = 10, W2 = 6; // 60 -> H2 = 8
      var scale = H.pick([1, 2]);
      var vol = (L1 * scale) * W1 * H1;
      var h2 = vol / ((L2 * scale) * W2);
      return H.mkQ(2, 'On remodèle un bloc de pâte à modeler en pavé droit de longueur ' + (L1 * scale) + ' cm de long et ' + W1 + ' cm et de hauteur ' + H1 + ' cm pour en faire un autre pavé droit de longueur ' + (L2 * scale) + ' cm de long et ' + W2 + ' cm. Quelle est la hauteur du nouveau pavé droit en cm ?',
        h2 + ' cm', [H1 + ' cm', (h2 + 2) + ' cm', (h2 * 2) + ' cm'],
        'Le volume reste constant = ' + (L1 * scale) + ' × ' + W1 + ' × ' + H1 + ' = ' + vol + ' cm³ ; nouvelle hauteur = ' + vol + ' ÷ (' + (L2 * scale) + ' × ' + W2 + ') = ' + h2 + ' cm。',
        { mode: 'fill', trap: 'Conservation du volume pour trouver la hauteur' });
    },
    function () { // T18 [陷阱] 無蓋厚木箱容量（高只減 1 倍厚度！）
      var t = 1;
      var L = H.ri(12, 18), W = H.ri(10, 14), Hh = H.ri(8, 12);
      var inL = L - 2 * t, inW = W - 2 * t, inH = Hh - t;
      var cap = inL * inW * inH;
      return H.mkQ(2, 'Une caisse en bois épais « sans couvercle » en forme de pavé droit mesure à l\'extérieur ' + L + ' cm de long et ' + W + ' cm et de hauteur ' + Hh + ' cm, et les planches ont une épaisseur de ' + t + ' cm. Quelle est la contenance intérieure de cette caisse en cm³ ?',
        cap + ' cm³',
        [(inL * inW * (Hh - 2 * t)) + ' cm³', (L * W * Hh) + ' cm³', ((L - t) * (W - t) * (Hh - t)) + ' cm³'],
        'Longueur intérieure = ' + L + ' − 2 = ' + inL + ' cm, largeur intérieure = ' + W + ' − 2 = ' + inW + ' cm ; comme elle est « sans couvercle », la hauteur intérieure ne perd que l\'épaisseur du fond (1 fois) : ' + Hh + ' − 1 = ' + inH + ' cm ; contenance = ' + inL + ' × ' + inW + ' × ' + inH + ' = ' + cap + ' cm³。',
        { mode: 'fill', trap: 'Caisse sans couvercle : ne soustraire qu\'une fois l\'épaisseur pour la hauteur' });
    },
    function () { // T19 [高階] 組合 L 形立體體積（分割法 / 填補法，列式應用題）
      var bigL = H.ri(10, 14), bigW = H.ri(6, 8), bigH = H.ri(7, 10);
      var cutL = H.ri(4, 6), cutH = H.ri(3, 5);
      var ans = bigL * bigW * bigH - cutL * bigW * cutH;
      return H.mkQ(3, '(Problème avec calcul) Une sculpture en pierre pleine en forme de L peut être vue comme un grand pavé droit de longueur ' + bigL + ' cm de long et ' + bigW + ' cm et de hauteur ' + bigH + ' cm auquel on a retiré, sur un côté du dessus, un petit pavé droit de longueur ' + cutL + ' cm de long et ' + bigW + ' cm et de hauteur ' + cutH + ' cm. Calcule le volume de la sculpture :',
        ans + ' centimètres cubes', [(bigL * bigW * bigH) + ' centimètres cubes', (bigL * bigW * bigH + cutL * bigW * cutH) + ' centimètres cubes', (ans - cutL * cutH) + ' centimètres cubes'],
        'Méthode par complétion : grand pavé droit - petit pavé droit retiré = ' + bigL + ' × ' + bigW + ' × ' + bigH + ' − ' + cutL + ' × ' + bigW + ' × ' + cutH + ' = ' + (bigL * bigW * bigH) + ' − ' + (cutL * bigW * cutH) + ' = ' + ans + ' centimètres cubes.',
        { mode: 'word', trap: 'Solide composé : soustraction par complétion' });
    },
    function () { // T20 [高階] 長方體切割增減高反推原體積
      var s = H.ri(5, 8), dh = H.ri(3, 5), dVol = s * s * dh;
      var origH = s + dh, origVol = s * s * origH;
      return H.mkQ(3, '(Problème avec calcul) On coupe la hauteur d\'un pavé droit à base carrée de ' + dh + ' cm, et l\'on obtient exactement un cube d\'arête ' + s + ' cm. Quel était le volume initial de ce pavé droit en centimètres cubes ?',
        origVol + ' centimètres cubes', [(s * s * s) + ' centimètres cubes', dVol + ' centimètres cubes', (origVol + s * s) + ' centimètres cubes'],
        'Les côtés de la base du pavé droit initial mesurent tous ' + s + ' cm, hauteur initiale = ' + s + ' + ' + dh + ' = ' + origH + ' cm ; volume initial = ' + s + ' × ' + s + ' × ' + origH + ' = ' + origVol + ' centimètres cubes.',
        { mode: 'word', trap: 'Retrouver d\'abord la hauteur initiale puis calculer le volume initial' });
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
      return H.mkQ(1, 'Observe le patron du cube ci-contre. Une fois plié en cube, quelle est la face opposée à « ' + letters[2] + ' » ?',
        letters[4], [letters[0], letters[1], letters[3]],
        'Deux faces séparées d\'une case sur une même ligne sont opposées : « ' + letters[2] + ' » et « ' + letters[4] + ' » est séparée par « ' + letters[3] + ' », elles sont donc opposées.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T02 1-4-1 上下蓋找對面（SVG）
      var nums = H.shuffle(['1', '2', '3', '4', '5', '6']);
      var cells = [
        { r: 0, c: 0, t: nums[0] },
        { r: 1, c: 0, t: nums[1] }, { r: 1, c: 1, t: nums[2] }, { r: 1, c: 2, t: nums[3] }, { r: 1, c: 3, t: nums[4] },
        { r: 2, c: 2, t: nums[5] }
      ];
      return H.mkQ(1, 'Observe le patron du cube ci-contre. Une fois plié en cube, quelle est la face opposée à « ' + nums[0] + ' » ?',
        nums[5], [nums[1], nums[2], nums[4]],
        'Dans un patron de type 1-4-1, les deux faces situées sur la rangée du haut et celle du bas (' + nums[0] + ' et ' + nums[5] + ') sont toujours opposées l\'une à l\'autre une fois pliées.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T03 正方體基本性質（面、棱、頂點）
      return H.mkQ(1, 'Combien de faces, d\'arêtes et de sommets un cube possède-t-il au total ?',
        '6 faces, 12 arêtes, 8 sommets',
        ['6 faces, 8 arêtes, 12 sommets', '8 faces, 12 arêtes, 6 sommets', '6 faces, 12 arêtes, 6 sommets'],
        'Le cube et le pavé droit ont tous deux 6 faces, 12 arêtes et 8 sommets.', { mode: 'mc' });
    },
    function () { // T04 長方體的面的形狀
      return H.mkQ(1, 'Concernant les 6 faces d\'un pavé droit, laquelle des affirmations suivantes est « correcte » ?',
        'Il peut y avoir au maximum 2 faces opposées carrées, les 4 autres étant rectangulaires',
        ['Les 6 faces sont obligatoirement toutes des rectangles différents', 'Il ne peut y avoir au maximum qu\'une seule face carrée', 'Il peut y avoir exactement 4 faces carrées et 2 faces rectangulaires'],
        'Un pavé droit peut avoir 6 faces rectangulaires, ou 2 faces opposées carrées et 4 faces latérales rectangulaires identiques ; s\'il a 4 faces carrées, c\'est forcément un cube (6 faces carrées).', { mode: 'mc' });
    },
    function () { // T05 正方體棱長總和
      var s = H.ri(4, 15);
      return H.mkQ(1, 'Pour plier un fil de fer afin de former la structure d\'un cube d\'arête ' + s + ' centimètres, quelle longueur minimale de fil de fer faut-il en centimètres ?',
        (s * 12) + ' centimètres', [(s * 6) + ' centimètres', (s * 8) + ' centimètres', (s * 4) + ' centimètres'],
        'Un cube a 12 arêtes de même longueur, longueur totale = ' + s + ' × 12 = ' + (s * 12) + ' centimètres.', { mode: 'fill' });
    },
    function () { // T06 長方體棱長總和
      var L = H.ri(7, 14), W = H.ri(4, 6), Hh = H.ri(3, 5);
      var tot = 4 * (L + W + Hh);
      return H.mkQ(1, 'Avec des pailles et de la pâte à modeler, on construit le squelette d\'un pavé droit de longueur ' + L + ' cm de long et ' + W + ' cm et de hauteur ' + Hh + ' cm. Quelle est la longueur totale de toutes les arêtes en cm ?',
        tot + ' cm', [((L + W + Hh) * 2) + ' cm', (L + W + Hh) + ' cm', (L * W * Hh) + ' cm'],
        'Un pavé droit a 4 longueurs, 4 largeurs et 4 hauteurs : longueur totale = (' + L + ' + ' + W + ' + ' + Hh + ') × 4 = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T07 2-3-1 型展開圖找對面（SVG）
      var ch = H.shuffle(['A', 'B', 'C', 'D', 'E', 'F']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] }, { r: 1, c: 3, t: ch[4] },
        { r: 2, c: 2, t: ch[5] }
      ];
      return H.mkQ(1, 'Observe le patron du cube de type 2-3-1 ci-contre. Une fois plié en cube, quelle est la face opposée à « ' + ch[2] + ' » ?',
        ch[4], [ch[0], ch[1], ch[3]],
        'Dans la rangée horizontale du milieu « ' + ch[2] + ', ' + ch[3] + ', ' + ch[4] + ' », les faces séparées d\'une case « ' + ch[2] + ' » et « ' + ch[4] + ' » sont opposées.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T08 2-2-2 階梯形展開圖找對面（SVG）
      var ch = H.shuffle(['Est', 'Sud', 'Ouest', 'Nord', 'Haut', 'Bas']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] },
        { r: 2, c: 2, t: ch[4] }, { r: 2, c: 3, t: ch[5] }
      ];
      return H.mkQ(1, 'Ci-contre figure un patron de cube en escalier de type 2-2-2. Une fois plié en cube, quelle est la face opposée à « ' + ch[0] + ' » ?',
        ch[3], [ch[1], ch[2], ch[5]],
        'Dans le patron en escalier, selon la règle des deux extrémités du Z : « ' + ch[0] + ' » fait face à « ' + ch[3] + '", "' + ch[1] + ' » fait face à « ' + ch[4] + '", "' + ch[2] + ' » fait face à « ' + ch[5] + '"。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T09 正方體展開圖共有多少種（冷知識基礎）
      return H.mkQ(1, 'Sans compter les rotations et symétries, combien de patrons différents un cube possède-t-il au total ?',
        '11 patrons', ['6 façons', '8 patrons', '12 patrons'],
        'Un cube possède 11 patrons différents : type 1-4-1 (6), type 2-3-1 (3), type 2-2-2 (1) et type 3-3 (1).', { mode: 'mc' });
    },
    function () { // T10 已知正方體棱長總和反推邊長
      var s = H.ri(4, 12), tot = s * 12;
      return H.mkQ(1, 'Une ficelle de ' + tot + ' cm de fil de fer permettent de former exactement l\'armature d\'un cube. Quelle est la longueur d\'une arête de ce cube en cm ?',
        s + ' cm', [(tot / 6) + ' cm', (tot / 4) + ' cm', (tot / 8) + ' cm'],
        'Un cube a 12 arêtes, arête = ' + tot + ' ÷ 12 = ' + s + ' cm。', { mode: 'fill' });
    },
    function () { // T11 正方體與長方體的包含關係
      return H.mkQ(1, 'Concernant le lien entre le cube et le pavé droit, laquelle des phrases suivantes est « correcte » ?',
        'Le cube est un pavé droit particulier', ['Le pavé droit est un cube particulier', 'Le cube a plus d\'arêtes que le pavé droit', 'Le cube a moins de sommets que le pavé droit'],
        'Le cube remplit toutes les conditions du pavé droit (6 faces rectangulaires, faces opposées égales), avec en plus longueur = largeur = hauteur ; le cube est donc un pavé droit particulier.', { mode: 'mc' });
    },
    function () { // T12 長方體組裝所需長短竹籤
      var L = H.ri(8, 12), W = H.ri(5, 7), Hh = H.ri(3, 4);
      return H.mkQ(1, 'Pour construire avec des bâtonnets un pavé droit de longueur ' + L + ' cm de long et ' + W + ' cm et de hauteur ' + Hh + ' cm, combien de bâtonnets faut-il de chacune des trois longueurs ?',
        '4 de chaque, soit 12 au total', ['2 de chaque, soit 6 au total', '3 de chaque, soit 9 au total', '6 de chaque, soit 18 au total'],
        'Un pavé droit a 3 groupes d\'arêtes parallèles (longueur, largeur, hauteur), avec 4 arêtes par groupe, soit 12 arêtes au total.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 判別「田字格 / 一線超 4 格」無效假展開圖（SVG）
      var cells = [
        { r: 0, c: 0, t: '1' }, { r: 0, c: 1, t: '2' },
        { r: 1, c: 0, t: '3' }, { r: 1, c: 1, t: '4' }, { r: 1, c: 2, t: '5' }, { r: 1, c: 3, t: '6' }
      ];
      return H.mkQ(2, 'La figure ci-contre est composée de 6 carrés égaux. Peut-elle se plier pour former un cube complet ? Pourquoi ?',
        'Non, car la figure contient un carré 2×2 dont les faces vont se chevaucher',
        ['Oui, car il y a exactement 6 carrés', 'Non, car il manque une face', 'Oui, une fois plié, 1 et 6 sont opposés'],
        'Dès qu\'un patron contient un carré 2×2, une forme en U ou 5 carrés alignés, des faces se chevauchent au pliage : il est impossible de former un cube !',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells), trap: 'Repérer un faux patron de cube contenant un carré 2×2' });
    },
    function () { // T14 [陷阱] 骰子對面之和等於 7（附展開圖 SVG）
      var cells = [
        { r: 0, c: 1, t: '2' },
        { r: 1, c: 0, t: '1' }, { r: 1, c: 1, t: '3' }, { r: 1, c: 2, t: '?' }, { r: 1, c: 3, t: '4' },
        { r: 2, c: 1, t: '5' }
      ];
      return H.mkQ(2, 'Sur un dé standard, la somme des points de deux faces opposées vaut toujours 7. Observe le patron ci-contre : quel chiffre faut-il inscrire sur la face marquée « ? » ?',
        '6', ['1', '4', '2'],
        '« ? » et « 1 » sont séparés d\'une case sur la ligne horizontale, ils sont donc opposés : « ? » = 7 - 1 = 6.',
        { mode: 'fill', svg: H.SVG5.cubeNet(cells), trap: 'Déduire la face opposée grâce à la somme égale à 7' });
    },
    function () { // T15 [陷阱] 無蓋正方體紙盒（只有 5 個面，附展開圖找底面）
      var ch = H.shuffle(['A', 'B', 'C', 'D', 'E']);
      var cells = [
        { r: 0, c: 1, t: ch[0] },
        { r: 1, c: 0, t: ch[1] }, { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] },
        { r: 2, c: 1, t: ch[4] }
      ];
      return H.mkQ(2, 'La figure montre le patron d\'une boîte cubique sans couvercle (en forme de croix à 5 carrés). Une fois pliée, quelle face forme le « fond » (sans face opposée) ?',
        ch[2], [ch[0], ch[1], ch[4]],
        ch[0] + ' est en face de ' + ch[4] + '，' + ch[1] + ' est en face de ' + ch[3] + ', et la face centrale « ' + ch[2] + ' » n\'a pas de face opposée : c\'est le fond de la boîte sans couvercle !',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells), trap: 'Trouver l\'unique fond d\'un cube sans couvercle' });
    },
    function () { // T16 [陷阱] 已知長方體棱長總和、長、闊，反推高（忘先除 4！）
      var L = H.ri(9, 14), W = H.ri(5, 8), Hh = H.ri(4, 7);
      var tot = 4 * (L + W + Hh);
      return H.mkQ(2, 'Avec des autocollants rectangulaires de longueur ' + tot + ' cm de fil de fer forment exactement l\'armature d\'un pavé droit. Sachant que la longueur est de ' + L + ' cm de long et ' + W + ' cm. Quelle est sa hauteur en cm ?',
        Hh + ' cm', [(tot - L - W) + ' cm', (Hh * 4) + ' cm', (Hh + 2) + ' cm'],
        'Un groupe (longueur + largeur + hauteur) = ' + tot + ' ÷ 4 = ' + (L + W + Hh) + ' cm ; hauteur = ' + (L + W + Hh) + ' − ' + L + ' − ' + W + ' = ' + Hh + ' cm (erreur fréquente : oublier de diviser d\'abord par 4 !).',
        { mode: 'fill', trap: 'Oublier de diviser par 4 en cherchant la hauteur depuis la somme des arêtes d\'un pavé droit' });
    },
    function () { // T17 [陷阱] 長方體絲帶十字包裝打結長度
      var L = H.ri(14, 20), W = H.ri(10, 14), Hh = H.ri(6, 10), bow = H.pick([20, 25, 30]);
      var tot = 2 * L + 2 * W + 4 * Hh + bow;
      return H.mkQ(2, 'On noue un ruban en croix autour d\'une boîte cadeau en pavé droit de longueur ' + L + ' cm de long et ' + W + ' cm et de hauteur ' + Hh + ' cm (en croix sur le dessous et le dessus). Pour le nœud, on utilise encore ' + bow + ' cm. Quelle longueur totale de ruban faut-il (en cm) ?',
        tot + ' cm', [(2 * (L + W + Hh) + bow) + ' cm', (4 * (L + W + Hh) + bow) + ' cm', (2 * L + 2 * W + 4 * Hh) + ' cm'],
        'Le ruban en croix passe par 2 longueurs, 2 largeurs et 4 hauteurs ! Longueur totale = 2× ' + L + ' + 2×' + W + ' + 4×' + Hh + ' + ' + bow + ' = ' + tot + ' cm。',
        { mode: 'fill', trap: 'Ruban en croix sur une boîte : la hauteur est comptée 4 fois' });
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
      return H.mkQ(2, 'Observe le patron du cube ci-contre. Une fois plié en cube, quelle face est opposée à « ' + ch[0] + ' » ?',
        ch[3], [ch[1], ch[2], ch[5]],
        'On associe d\'abord les opposées en colonne : ' + ch[2] + ' est en face de ' + ch[4] + '; les rabats haut et bas : ' + ch[1] + ' est en face de ' + ch[5] + '; il reste ' + ch[0] + ' qui est obligatoirement opposé à ' + ch[3] + '。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells2), trap: 'Trouver les faces opposées par la règle du Z' });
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
      return H.mkQ(3, '(Problème avec calcul) On déplie l\'armature en fil de fer d\'un pavé droit de longueur ' + pack[0] + ' cm de long et ' + pack[1] + ' cm et de hauteur ' + pack[2] + ' cm, puis on utilise tout le fil de fer pour former l\'armature d\'un cube. Quel est le volume de ce cube en centimètres cubes ?',
        vol + ' centimètres cubes', [(pack[0] * pack[1] * pack[2]) + ' centimètres cubes', (tot) + ' centimètres cubes', (s * s * 6) + ' centimètres cubes'],
        'Longueur totale du fil = (' + pack[0] + ' + ' + pack[1] + ' + ' + pack[2] + ') × 4 = ' + tot + ' cm ; arête du cube = ' + tot + ' ÷ 12 = ' + s + ' cm ; volume du cube = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' centimètres cubes.',
        { mode: 'word', trap: 'Conservation de la longueur totale des arêtes (et non du volume) pour trouver le nouveau volume' });
    },
    function () { // T20 [高階] 6 張卡紙選配砌長方體（表面配對推理）
      var L = H.ri(8, 12), W = H.ri(5, 7), Hh = H.ri(3, 4);
      var surf = 2 * (L * W + W * Hh + L * Hh);
      return H.mkQ(3, '(Problème avec calcul) En arts plastiques, on fabrique une boîte avec couvercle en pavé droit de longueur ' + L + ' cm de long et ' + W + ' cm et de hauteur ' + Hh + ' cm (sans compter les languettes). Quelle aire minimale de carton, en centimètres carrés, faut-il pour découper son patron ?',
        surf + ' cm²', [(L * W + W * Hh + L * Hh) + ' cm²', (L * W * Hh) + ' cm²', (surf - L * W) + ' cm²'],
        'Les 6 faces sont égales deux à deux : aire = (' + L + ' × ' + W + ' + ' + W + ' × ' + Hh + ' + ' + L + ' × ' + Hh + ') × 2 = (' + (L * W) + ' + ' + (W * Hh) + ' + ' + (L * Hh) + ') × 2 = ' + surf + ' cm².',
        { mode: 'word', trap: 'Oublier de multiplier par 2 l\'aire totale du patron d\'un pavé droit' });
    }
  ];

  // =========================================================================
  // 16. MATH-P5-16-PRISMPYR：角柱與角錐的頂點、棱和面（20 種題型）
  // =========================================================================
  var PRISM_NAMES = { 3: 'à base triangulaire', 4: 'à base quadrangulaire', 5: 'à base pentagonale', 6: 'à base hexagonale', 7: 'à base heptagonale', 8: 'à base octogonale', 9: 'à base ennéagonale', 10: 'à base décagonale' };

  B.P5['MATH-P5-16-PRISMPYR'] = [
    function () { // T01 n 角柱的頂點數（2n）
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Un solide « ' + PRISM_NAMES[n] + ' (prisme) » a combien de sommets au total ?',
        (2 * n) + ' pommes', [(n + 1) + ' pommes', (3 * n) + ' pommes', (n + 2) + ' pommes'],
        'Un prisme à n côtés a n sommets sur chaque base (haut et bas), soit 2n = 2 × ' + n + ' = ' + (2 * n) + ' sommets.', { mode: 'fill' });
    },
    function () { // T02 n 角柱的棱數（3n）
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Un solide « ' + PRISM_NAMES[n] + ' (prisme) » a combien d\'arêtes au total ?',
        (3 * n) + ' côtés', [(2 * n) + ' côtés', (n + 2) + ' côtés', (3 * n + 1) + ' côtés'],
        'Un prisme à n côtés a n arêtes en haut, n en bas et n latérales, soit 3n = 3 × ' + n + ' = ' + (3 * n) + ' arêtes.', { mode: 'fill' });
    },
    function () { // T03 n 角柱的面數（n + 2）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Un solide « ' + PRISM_NAMES[n] + ' (prisme) » a combien de faces au total ?',
        (n + 2) + ' pommes', [(n + 1) + ' pommes', (2 * n) + ' pommes', n + ' pommes'],
        'Un prisme à n côtés a 2 bases + n faces latérales = ' + n + ' + 2 = ' + (n + 2) + ' faces.', { mode: 'fill' });
    },
    function () { // T04 n 角錐的頂點數（n + 1）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Un solide « ' + PRISM_NAMES[n] + ' (pyramide) » a combien de sommets au total ?',
        (n + 1) + ' pommes', [(2 * n) + ' pommes', n + ' pommes', (n + 2) + ' pommes'],
        'Une pyramide à n côtés a n sommets à la base + 1 sommet principal en haut = ' + n + ' + 1 = ' + (n + 1) + ' sommets.', { mode: 'fill' });
    },
    function () { // T05 n 角錐的棱數（2n）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Un solide « ' + PRISM_NAMES[n] + ' (pyramide) » a combien d\'arêtes au total ?',
        (2 * n) + ' côtés', [(3 * n) + ' côtés', (n + 1) + ' côtés', (2 * n + 1) + ' côtés'],
        'Une pyramide à n côtés a n arêtes à la base + n arêtes latérales = 2 × ' + n + ' = ' + (2 * n) + ' arêtes.', { mode: 'fill' });
    },
    function () { // T06 n 角錐的面數（n + 1）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Un solide « ' + PRISM_NAMES[n] + ' (pyramide) » a combien de faces au total ?',
        (n + 1) + ' pommes', [(n + 2) + ' pommes', (2 * n) + ' pommes', n + ' pommes'],
        'Une pyramide à n côtés a 1 base + n faces latérales triangulaires = ' + n + ' + 1 = ' + (n + 1) + ' faces.', { mode: 'fill' });
    },
    function () { // T07 角柱側面的形狀
      return H.mkQ(1, 'Quelle est la forme des « faces latérales » de tous les prismes droits ?',
        'Un rectangle (ou un carré)', ['Triangle', 'Un trapèze', 'Cercle'],
        'Toutes les faces latérales d\'un prisme droit sont des rectangles (ou des carrés dans un cas particulier), tandis que celles des pyramides sont des triangles.', { mode: 'mc' });
    },
    function () { // T08 角錐側面的形狀
      return H.mkQ(1, 'Quelle est la forme des « faces latérales » de toutes les pyramides ?',
        'Triangle', ['Rectangle', 'Un parallélogramme', 'Pentagone'],
        'Les faces latérales d\'une pyramide convergent toutes vers un même sommet : chaque face latérale est donc forcément un triangle.', { mode: 'mc' });
    },
    function () { // T09 由面數反推幾角柱
      var n = H.ri(4, 9);
      return H.mkQ(1, 'Un prisme possède au total ' + (n + 2) + ' faces. Quel est ce prisme ?',
        PRISM_NAMES[n] + ' (prisme)', [PRISM_NAMES[Math.min(10, n + 1)] + ' (prisme)', PRISM_NAMES[n - 1] + ' (prisme)', PRISM_NAMES[n] + ' (pyramide)'],
        'Nombre de faces d\'un prisme = n + 2, donc le nombre de côtés de la base est n = ' + (n + 2) + ' − 2 = ' + n + ', c\'est un solide ' + PRISM_NAMES[n] + ' (prisme).', { mode: 'mc' });
    },
    function () { // T10 由棱數反推幾角錐
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Une pyramide possède au total ' + (2 * n) + ' arêtes. Quelle est cette pyramide ?',
        PRISM_NAMES[n] + ' (pyramide)', [PRISM_NAMES[Math.min(10, n + 1)] + ' (pyramide)', PRISM_NAMES[Math.max(3, n - 1)] + ' (pyramide)', PRISM_NAMES[n] + ' (prisme)'],
        'Nombre d\'arêtes d\'une pyramide = 2n, donc le nombre de côtés de la base est n = ' + (2 * n) + ' ÷ 2 = ' + n + ', c\'est un solide ' + PRISM_NAMES[n] + ' (pyramide).', { mode: 'mc' });
    },
    function () { // T11 由總棱數反推幾角柱
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Un prisme possède au total ' + (3 * n) + ' arêtes. Quel polygone forme la base de ce prisme ?',
        n + ' côtés (polygone)', [(n + 2) + ' côtés (polygone)', (n - 1) + ' côtés (polygone)', (2 * n) + ' côtés (polygone)'],
        'Nombre d\'arêtes d\'un prisme = 3n ; la base a donc ' + (3 * n) + ' ÷ 3 = ' + n + ', soit ' + n + ' côtés.', { mode: 'mc' });
    },
    function () { // T12 由頂點數反推幾角柱
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Un prisme possède au total ' + (2 * n) + ' sommets. Combien de faces possède-t-il au total ?',
        (n + 2) + ' pommes', [(n + 1) + ' pommes', (2 * n) + ' pommes', (3 * n) + ' pommes'],
        'Sommets = 2n → n = ' + n + '; nombre de faces = n + 2 = ' + (n + 2) + ' pommes.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 唯一「所有面都是三角形」的立體（三角錐）
      return H.mkQ(2, 'Parmi les solides suivants, lequel a « toutes ses faces (y compris la base) » en forme de triangles ?',
        'pyramide à base triangulaire', ['prisme à base triangulaire', 'pyramide à base quadrangulaire', 'prisme à base quadrangulaire'],
        'La pyramide à base triangulaire a une base et 3 faces latérales toutes triangulaires (4 faces triangulaires au total) ; la pyramide à base quadrangulaire a une base quadrilatère, et le prisme à base triangulaire a des faces latérales rectangulaires.',
        { mode: 'mc', trap: 'Confondre la forme des faces d\'un prisme et d\'une pyramide à base triangulaire' });
    },
    function () { // T14 [陷阱] 歐拉公式／性質排除（角柱總棱數必是 3 的倍數）
      var bad = H.pick([13, 14, 16, 17, 19, 20]);
      return H.mkQ(2, 'Parmi les nombres suivants, lequel « ne peut pas » être le nombre total d\'arêtes d\'un prisme ?',
        bad + ' côtés', ['12 axes', '15 arêtes', '18 arêtes'],
        'Le nombre total d\'arêtes de tout prisme à n côtés vaut 3n, c\'est donc toujours un multiple de 3 ; or ' + bad + ' n\'est pas divisible par 3 !',
        { mode: 'mc', trap: 'Le nombre d\'arêtes d\'un prisme est toujours un multiple de 3' });
    },
    function () { // T15 [陷阱] 角錐的頂點數 ＝ 面數（獨特規律！）
      var v = H.ri(5, 10);
      return H.mkQ(2, 'Un solide possède ' + v + ' faces et ' + v + ' sommets (autant de faces que de sommets). Quel est ce solide ?',
        PRISM_NAMES[v - 1] + ' (pyramide)', [PRISM_NAMES[v] + ' (pyramide)', PRISM_NAMES[v - 2] + ' (prisme)', PRISM_NAMES[v - 1] + ' (prisme)'],
        'Seule la pyramide a autant de faces (n + 1) que de sommets (n + 1) ! n = ' + v + ' − 1 = ' + (v - 1) + ', c\'est donc un solide ' + PRISM_NAMES[v - 1] + ' (pyramide).',
        { mode: 'mc', trap: 'Pour une pyramide, le nombre de faces égale celui des sommets (enlever 1 donne les côtés de la base)' });
    },
    function () { // T16 [陷阱] 用膠泥球（頂點）與竹籤（棱）做模型
      var n = H.ri(4, 7), isPrism = H.ri(0, 1) === 1;
      var balls = isPrism ? 2 * n : n + 1;
      var sticks = isPrism ? 3 * n : 2 * n;
      var name = PRISM_NAMES[n] + (isPrism ? '(prisme)' : '(pyramide)');
      return H.mkQ(2, 'En bricolage, on utilise des boules de pâte à modeler pour les sommets et des bâtonnets pour les arêtes pour construire l\'armature d\'un solide « ' + name + ' ». Combien faut-il de pièces au total (boules et bâtonnets) ?',
        (balls + sticks) + ' pièces', [sticks + ' pièces', balls + ' pièces', (balls + sticks + n) + ' pièces'],
        name + ' Il faut : boules (sommets) ' + balls + ' + bâtonnets (arêtes) ' + sticks + ' = ' + (balls + sticks) + ' pièces.',
        { mode: 'fill', trap: 'Calculer le nombre total de boules et de bâtonnets' });
    },
    function () { // T17 [陷阱] 角柱棱數比頂點數多多少（3n － 2n ＝ n）
      var n = H.ri(4, 9);
      return H.mkQ(2, 'Un prisme a un nombre d\'arêtes supérieur à son nombre de sommets de ' + n + '. Combien de faces possède ce prisme au total ?',
        (n + 2) + ' pommes', [(n + 1) + ' pommes', (2 * n) + ' pommes', n + ' pommes'],
        'Pour un prisme, arêtes - sommets = 3n - 2n = n, donc n = ' + n + '(' + PRISM_NAMES[n] + ' (prisme)), nombre de faces = ' + n + ' + 2 = ' + (n + 2) + ' fruits !',
        { mode: 'fill', trap: 'Trouver les côtés de la base par la différence arêtes - sommets, puis calculer le nombre de faces' });
    },
    function () { // T18 [陷阱] 同底面的角柱與角錐棱數差
      var n = H.ri(4, 8);
      return H.mkQ(2, 'Combien de côtés droits possède un ' + PRISM_NAMES[n] + ' (prisme) et un solide ' + PRISM_NAMES[n] + ' (pyramide) : quelle est la différence entre leurs nombres totaux d\'arêtes ?',
        n + ' côtés', [(n + 1) + ' côtés', (2 * n) + ' côtés', (n - 1) + ' côtés'],
        PRISM_NAMES[n] + ' (prisme) a ' + (3 * n) + ' arêtes, ' + PRISM_NAMES[n] + ' (pyramide) a ' + (2 * n) + ' arêtes, soit une différence de ' + (3 * n) + ' − ' + (2 * n) + ' = ' + n + ' pattes.',
        { mode: 'fill', trap: 'Confondre les formules d\'arêtes du prisme et de la pyramide' });
    },
    function () { // T19 [高階] 已知頂點＋棱＋面總和反推立體（列式應用題）
      var n = H.ri(4, 7);
      // n 角柱：2n + 3n + (n+2) = 6n + 2
      var tot = 6 * n + 2;
      return H.mkQ(3, '(Problème avec calcul) Pour un prisme, la somme des sommets, des arêtes et des faces vaut ' + tot + '. Quel est ce prisme et combien d\'arêtes possède-t-il au total ?',
        PRISM_NAMES[n] + ' (prisme), ' + (3 * n) + ' arêtes',
        [PRISM_NAMES[n + 1] + ' (prisme), ' + (3 * (n + 1)) + ' arêtes', PRISM_NAMES[n - 1] + ' (prisme), ' + (3 * (n - 1)) + ' arêtes', PRISM_NAMES[n] + ' (pyramide), ' + (2 * n) + ' arêtes'],
        'Pour un prisme, sommets + arêtes + faces = 2n + 3n + (n + 2) = 6n + 2 = ' + tot + ' → 6n = ' + (tot - 2) + ' → n = ' + n + '(' + PRISM_NAMES[n] + ' (prisme)), nombre d\'arêtes = 3 × ' + n + ' = ' + (3 * n) + ' pattes.',
        { mode: 'word', trap: 'Retrouver le prisme à l\'aide de 6n + 2' });
    },
    function () { // T20 [高階] 把角柱與角錐底面完全貼合（歐拉複合體算面數與棱數）
      var n = H.ri(4, 7);
      // 貼合後：面數 = (n+2-1) + (n+1-1) = 2n+1，棱數 = 3n + 2n - n = 4n，頂點 = 2n + 1
      var faces = 2 * n + 1, edges = 4 * n;
      return H.mkQ(3, '(Problème avec calcul) On colle la base d\'une pyramide ' + PRISM_NAMES[n] + ' exactement sur la face supérieure d\'un prisme de même base (' + PRISM_NAMES[n] + ') pour former une tour. Combien de faces visibles et combien d\'arêtes cette tour possède-t-elle au total ?',
        faces + ' faces, ' + edges + ' arêtes',
        [(2 * n + 3) + ' faces, ' + (5 * n) + ' arêtes', (2 * n + 1) + ' faces, ' + (5 * n) + ' arêtes', (2 * n + 2) + ' faces, ' + edges + ' arêtes'],
        'Après collage, 2 faces jointives sont cachées : nombre de faces = (' + (n + 2) + ' + ' + (n + 1) + ') − 2 = ' + faces + ' faces ; les ' + n + ' arêtes de la base commune ne sont comptées qu\'une fois : nombre d\'arêtes = ' + (3 * n) + ' + ' + (2 * n) + ' − ' + n + ' = ' + edges + ' pattes.',
        { mode: 'word', trap: 'Solides collés : soustraire les faces cachées et les arêtes communes' });
    }
  ];

  // =========================================================================
  // 17. MATH-P5-17-BEARING：方向與位置（三）：八方向角度轉向（20 種題型）
  // =========================================================================
  var DIRS8 = ['nord', 'nord-est', 'est', 'sud-est', 'sud', 'sud-ouest', 'ouest', 'nord-ouest'];
  function turnDir(idx, steps) {
    return ((idx + steps) % 8 + 8) % 8;
  }

  B.P5['MATH-P5-17-BEARING'] = [
    function () { // T01 順時針轉 90°（2 格，附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 2);
      return H.mkQ(1, name + ' Au départ, tu fais face au « ' + DIRS8[start] + ' ». Après avoir tourné de 90° dans le sens des aiguilles d\'une montre, vers quelle direction fais-tu face maintenant ?',
        DIRS8[end], [DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 1)], DIRS8[turnDir(start, 4)]],
        'Sur les 8 directions, chaque pas vaut 45°. Tourner de 90° dans le sens des aiguilles d\'une montre correspond à 2 pas : ' + DIRS8[start] + ' → ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T02 逆時針轉 90°（附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -2);
      return H.mkQ(1, name + ' Au départ, tu fais face au « ' + DIRS8[start] + ' ». Après avoir tourné de 90° dans le sens inverse des aiguilles d\'une montre, vers quelle direction fais-tu face maintenant ?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -1)], DIRS8[turnDir(start, 4)]],
        'Tourner de 90° dans le sens inverse des aiguilles d\'une montre correspond à reculer de 2 pas : ' + DIRS8[start] + ' → ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T03 順時針轉 45°（1 格）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 1);
      return H.mkQ(1, name + ' Au départ, tu fais face au « ' + DIRS8[start] + ' ». Après avoir tourné de 45° dans le sens des aiguilles d\'une montre, vers quelle direction fais-tu face maintenant ?',
        DIRS8[end], [DIRS8[turnDir(start, -1)], DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 3)]],
        'Chaque rotation de 45° vaut 1 pas ; en partant de ' + DIRS8[start] + ' et en tournant d\'1 pas dans le sens des aiguilles d\'une montre, on obtient ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T04 逆時針轉 45°
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -1);
      return H.mkQ(1, name + ' Au départ, tu fais face au « ' + DIRS8[start] + ' ». Après avoir tourné de 45° dans le sens inverse des aiguilles d\'une montre, vers quelle direction fais-tu face maintenant ?',
        DIRS8[end], [DIRS8[turnDir(start, 1)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        'Tourner de 45° dans le sens inverse des aiguilles d\'une montre correspond à reculer d\'1 pas : ' + DIRS8[start] + ' → ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T05 順時針轉 135°（3 格，附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 3);
      return H.mkQ(1, name + ' Au départ, tu fais face au « ' + DIRS8[start] + ' ». Après avoir tourné de 135° dans le sens des aiguilles d\'une montre, vers quelle direction fais-tu face maintenant ?',
        DIRS8[end], [DIRS8[turnDir(start, -3)], DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 4)]],
        '135° ÷ 45° = 3 pas ; en partant de ' + DIRS8[start] + ' et en comptant 3 pas dans le sens des aiguilles d\'une montre, on arrive à ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T06 逆時針轉 135°
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -3);
      return H.mkQ(1, name + ' Au départ, tu fais face au « ' + DIRS8[start] + ' ». Après avoir tourné de 135° dans le sens inverse des aiguilles d\'une montre, vers quelle direction fais-tu face maintenant ?',
        DIRS8[end], [DIRS8[turnDir(start, 3)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        '135° vaut 3 pas ; en partant de ' + DIRS8[start] + ' et en comptant 3 pas dans le sens inverse des aiguilles d\'une montre, on arrive à ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T07 向後轉 180°（相反方向）
      var start = H.ri(0, 7), end = turnDir(start, 4);
      return H.mkQ(1, 'L\'aiguille de la boussole indiquait d\'abord « ' + DIRS8[start] + ' », dans quelle direction pointe-t-on après une rotation de 180° (un demi-tour) ?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 3)]],
        'Tourner de 180° correspond à 4 graduations, soit exactement la direction opposée : ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T08 相反方向速答（四偶方向）
      var start = H.pick([1, 3, 5, 7]), end = turnDir(start, 4);
      return H.mkQ(1, 'Quelle est la direction opposée à « ' + DIRS8[start] + ' », quelle est la direction exactement opposée ?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 1)]],
        'L\'Est est opposé à l\'Ouest et le Sud au Nord, donc ' + DIRS8[start] + ' a pour direction opposée ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T09 轉多少個直角（1/4 圈、1/2 圈、3/4 圈）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 6); // 3 個直角 = 270° 順 = 90° 逆
      return H.mkQ(1, name + ' Face à « ' + DIRS8[start] + ' », après avoir tourné de 3 angles droits (270°) dans le sens des aiguilles d\'une montre, dans quelle direction fait-on face maintenant ?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, 5)]],
        'Tourner de 270° (6 graduations) dans le sens horaire équivaut à tourner de 90° (2 graduations) dans le sens antihoraire ; on fait donc face à ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T10 兩方向之間順時針夾角
      var start = H.ri(0, 7), steps = H.pick([1, 2, 3, 5]);
      var end = turnDir(start, steps), deg = steps * 45;
      return H.mkQ(1, 'En partant de « ' + DIRS8[start] + ' » dans le sens horaire jusqu\'à « ' + DIRS8[end] + ' », de combien de degrés a-t-on tourné au total ?',
        deg + '°', [(360 - deg) + '°', (deg + 45) + '°', (Math.max(45, deg - 45)) + '°'],
        'À partir de ' + DIRS8[start] + ' En comptant dans le sens horaire jusqu\'à ' + DIRS8[end] + ', on parcourt ' + steps + ' cases : ' + steps + ' × 45° = ' + deg + '°。', { mode: 'mc' });
    },
    function () { // T11 向右轉 / 向左轉（生活指令對應 90°）
      var name = H.pick(H.NAMES), start = H.ri(0, 7), right = H.ri(0, 1) === 1;
      var end = turnDir(start, right ? 2 : -2);
      return H.mkQ(1, name + ' Face à « ' + DIRS8[start] + ' », en entendant l\'ordre « tourne à ' + (right ? 'droite' : 'gauche') + ' » (rotation de 90°), dans quelle direction fait-on face maintenant ?',
        DIRS8[end], [DIRS8[turnDir(start, right ? -2 : 2)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, right ? 1 : -1)]],
        'Tourner à droite = tourner de 90° dans le sens horaire ; tourner à gauche = tourner de 90° dans le sens antihoraire, donc on se tourne vers ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T12 225° 順時針轉向
      var start = H.ri(0, 7), end = turnDir(start, 5);
      return H.mkQ(1, 'Le robot faisait au départ face à « ' + DIRS8[start] + ' », après une rotation de 225° dans le sens horaire, dans quelle direction fait-il face maintenant ?',
        DIRS8[end], [DIRS8[turnDir(start, -5)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, 3)]],
        '225° ÷ 45° = 5 graduations ; à partir de ' + DIRS8[start] + ', compter 5 graduations dans le sens horaire mène à ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 參考點對調：「A 在 B 的 X 方 → B 在 A 的哪一方？」
      var pl = H.pickTwo(H.PLACES), d = H.pick([1, 3, 5, 7]);
      var opp = turnDir(d, 4);
      return H.mkQ(2, 'Sur la carte, ' + pl[0] + ' Quel jour est entre ' + pl[1] + ', direction « ' + DIRS8[d] + ' ». Alors, ' + pl[1] + ' Quel jour est entre ' + pl[0] + ' dans quelle direction ?',
        DIRS8[opp], [DIRS8[d], DIRS8[turnDir(d, 2)], DIRS8[turnDir(d, -2)]],
        'Le point de repère passe de « ' + pl[1] + ' » à « ' + pl[0] + ' », la direction est donc forcément opposée : ' + DIRS8[d] + ' a pour opposé ' + DIRS8[opp] + '!',
        { mode: 'mc', trap: 'En inversant le point de repère, la direction s\'inverse' });
    },
    function () { // T14 [陷阱] 已知轉向後的方向，倒推「原來」面向（逆向思考）
      var name = H.pick(H.NAMES), orig = H.ri(0, 7), steps = H.pick([2, 3, 5]);
      var end = turnDir(orig, steps), deg = steps * 45;
      return H.mkQ(2, name + ' a tourné dans le sens horaire de ' + deg + ' ° et fait maintenant face à « ' + DIRS8[end] + ' ». Dans quelle direction faisait-il face « au départ » ?',
        DIRS8[orig], [DIRS8[turnDir(end, steps)], DIRS8[turnDir(orig, 4)], DIRS8[turnDir(orig, 1)]],
        'Pour trouver la direction d\'origine, il faut « tourner en sens inverse » : à partir de ' + DIRS8[end] + ' tourner dans le sens antihoraire de ' + deg + '°(' + steps + ' graduations), ce qui ramène à ' + DIRS8[orig] + '。',
        { mode: 'mc', trap: 'Erreur en cherchant la direction d\'origine : avoir retourné dans le même sens' });
    },
    function () { // T15 [陷阱] 先順後逆兩步連續轉向
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var s1 = H.pick([3, 4, 5]), s2 = H.pick([1, 2]);
      var end = turnDir(start, s1 - s2);
      return H.mkQ(2, name + ' Au départ, tu fais face au « ' + DIRS8[start] + ' », tourne d\'abord dans le sens horaire de ' + (s1 * 45) + ' °, puis dans le sens antihoraire de ' + (s2 * 45) + ' °. Dans quelle direction fait-il face à la fin ?',
        DIRS8[end], [DIRS8[turnDir(start, s1 + s2)], DIRS8[turnDir(start, s2 - s1)], DIRS8[turnDir(start, s1)]],
        'Rotation nette = sens horaire ' + (s1 * 45) + '° − ' + (s2 * 45) + ' ° = sens horaire ' + ((s1 - s2) * 45) + '°(' + (s1 - s2) + ' graduations), on arrive à ' + DIRS8[end] + '。',
        { mode: 'mc', trap: 'Erreur : additionner les rotations horaire et antihoraire au lieu de les soustraire' });
    },
    function () { // T16 [陷阱] 指南針北方向旋轉（非標準上北地圖！）
      var pack = H.pick([
        ['la droite', 'sud', 'nord', 'ouest', 'est'],
        ['le bas', 'ouest', 'est', 'sud', 'nord']
      ]);
      // 若地圖「北方」指向右方（順轉 90°）：原本東(右)→下，南(下)→左，西(左)→上；問「下方」是哪一方？答案南方！
      // 若北方指向下方（轉 180°）：右方是西方！
      var qStem = pack[0] === 'la droite'
        ? 'Sur une carte à orientation particulière, le « Nord » pointe vers [la droite] de la feuille. Quelle direction représente alors [le bas] de la feuille ?'
        : 'Sur une carte à orientation particulière, le « Nord » pointe vers [le bas] de la feuille. Quelle direction représente alors [la droite] de la feuille ?';
      return H.mkQ(2, qStem, pack[1], [pack[2], pack[3], pack[4]],
        'D\'après l\'ordre horaire « Nord → Est → Sud → Ouest » : si le Nord est à droite, l\'Est est en bas, le Sud à gauche... Attention, vérifie bien !',
        { mode: 'mc', trap: 'Détermination des directions sur une carte dont le Nord n\'est pas en haut' });
    },
    function () { // T17 [陷阱] 逆時針轉超過半圈（225° 或 270°）
      var start = H.ri(0, 7), steps = H.pick([5, 6]);
      var end = turnDir(start, -steps), deg = steps * 45;
      return H.mkQ(2, 'La girouette pointait au départ vers « ' + DIRS8[start] + ' », après avoir tourné dans le sens antihoraire de ' + deg + ' °, vers quelle direction pointe-t-elle ?',
        DIRS8[end], [DIRS8[turnDir(start, steps)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        'tourner dans le sens antihoraire de ' + deg + '°(' + steps + ' graduations) = tourner dans le sens horaire de ' + (360 - deg) + '°(' + (8 - steps) + ' graduations), pointant vers ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45), trap: 'Grande rotation dans le sens antihoraire' });
    },
    function () { // T18 [陷阱] 問「最小」旋轉角度與方向
      var start = H.ri(0, 7), steps = H.pick([-1, -2, -3]);
      var end = turnDir(start, steps), deg = Math.abs(steps) * 45;
      return H.mkQ(2, 'Pour passer de « ' + DIRS8[start] + ' » à « ' + DIRS8[end] + ' », comment tourner du « plus petit » angle possible ?',
        'tourner dans le sens antihoraire de ' + deg + '°', ['Tourner dans le sens horaire de ' + deg + '°', 'Tourner dans le sens horaire de ' + (360 - deg) + '°', 'tourner dans le sens antihoraire de ' + (360 - deg) + '°'],
        'À partir de ' + DIRS8[start] + ' Dans le sens antihoraire, il suffit de ' + Math.abs(steps) + ' graduations (' + deg + ' °), ce qui est moins que ' + (360 - deg) + ' ° dans le sens horaire !',
        { mode: 'mc', trap: 'Il faut choisir le plus petit angle plutôt que le grand angle horaire' });
    },
    function () { // T19 [高階] 行程路線原路折返方向描述（列式／文字題）
      var pl = H.pickN(H.PLACES, 3);
      var d1 = H.pick([1, 2, 3]), d2 = H.pick([0, 4, 7]);
      var r2 = turnDir(d2, 4), r1 = turnDir(d1, 4);
      return H.mkQ(3, '(Problème) Léo part de ' + pl[0] + ', marche d\'abord vers « ' + DIRS8[d1] + ' » jusqu\'à ' + pl[1] + ', puis vers « ' + DIRS8[d2] + ' » jusqu\'à ' + pl[2] + '. S\'il revient par le même chemin de ' + pl[2] + ' à ' + pl[0] + ', dans quelle direction doit-il d\'abord marcher jusqu\'à ' + pl[1] + ', puis dans quelle direction pour revenir à ' + pl[0] + '?',
        'D\'abord direction ' + DIRS8[r2] + ', puis direction ' + DIRS8[r1],
        ['D\'abord direction ' + DIRS8[r1] + ', puis direction ' + DIRS8[r2], 'D\'abord direction ' + DIRS8[d2] + ', puis direction ' + DIRS8[d1], 'D\'abord direction ' + DIRS8[d1] + ', puis direction ' + DIRS8[d2]],
        'Pour faire demi-tour par le même chemin, il faut non seulement « inverser chaque direction », mais aussi « inverser l\'ordre des étapes » : ' + pl[2] + '→' + pl[1] + '(' + DIRS8[r2] + '), puis ' + pl[1] + '→' + pl[0] + '(' + DIRS8[r1] + ')。',
        { mode: 'mc', trap: 'Trajet de retour : directions opposées et ordre inversé' });
    },
    function () { // T20 [高階] 九宮格網格多步座標方向定位
      var name = H.pick(H.NAMES);
      var pack = H.pick([
        ['avancer de 2 cases vers le Nord, puis de 2 cases vers l\'Est', 'nord-est', 'nord-ouest', 'sud-est', 'sud-ouest'],
        ['avancer de 3 cases vers le Sud, puis de 3 cases vers l\'Ouest', 'sud-ouest', 'sud-est', 'nord-ouest', 'nord-est'],
        ['avancer de 2 cases vers le Nord, puis de 2 cases vers l\'Ouest', 'nord-ouest', 'nord-est', 'sud-ouest', 'sud-est'],
        ['avancer de 2 cases vers le Sud, puis de 2 cases vers l\'Est', 'sud-est', 'sud-ouest', 'nord-est', 'nord-ouest']
      ]);
      return H.mkQ(3, '(Problème) Sur un quadrillage, ' + name + ' part du point de départ O, commence par ' + pack[0] + ' pour arriver au point d\'arrivée P. Dans quelle direction se trouve P par rapport à O ? (Indique la direction en regardant depuis O vers P)',
        pack[1], [pack[2], pack[3], pack[4]],
        'Le nombre de cases parcourues vers le Nord/Sud et vers l\'Est/Ouest est égal, formant une diagonale à 45° : le point P se trouve par rapport à O au ' + pack[1] + '。',
        { mode: 'mc', trap: 'Distinguer « la direction de P par rapport à O » de « la direction de O par rapport à P »' });
    }
  ];

  // 修正 T16 數學嚴謹性（重寫 T16 確保順時針 北→東→南→西 100% 精準無誤）
  B.P5['MATH-P5-17-BEARING'][15] = function () {
    var pack = H.pick([
      ['la droite', 'le bas', 'est', 'sud', 'ouest', 'nord'],
      ['la droite', 'la gauche', 'sud', 'est', 'ouest', 'nord'],
      ['le bas', 'la droite', 'ouest', 'est', 'sud', 'nord'],
      ['la gauche', 'le haut', 'est', 'ouest', 'sud', 'nord']
    ]);
    return H.mkQ(2, 'Sur une carte pivotée, la flèche d\'orientation indique que le « Nord » pointe vers [' + pack[0] + ']. Selon l\'ordre horaire « Nord → Est → Sud → Ouest », que représente [' + pack[1] + '] sur la feuille ?',
      pack[2], [pack[3], pack[4], pack[5]],
      'Associer les points cardinaux dans le sens horaire (Nord → Est → Sud → Ouest) : quand le Nord pointe vers ' + pack[0] + ', ' + pack[1] + ' correspond forcément à ' + pack[2] + '!',
      { mode: 'mc', trap: 'Association horaire sur une carte dont le Nord n\'est pas en haut' });
  };

  // =========================================================================
  // 18. MATH-P5-18-COMPBAR：複合棒形圖（20 種題型，全數附動態無劇透雙棒 SVG！）
  // =========================================================================
  function genCompData() {
    var cats = H.pickN(['chorale', 'équipe de basket', 'cours de programmation', 'cours de dessin', 'équipe d\'athlétisme', 'équipe de natation'], 3);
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
    var svg = H.SVG5.compBar(cats, 'Garçons', v1, 'Filles', v2, 50, 10, 'Effectif');
    return { cats: cats, v1: v1, v2: v2, svg: svg };
  }

  B.P5['MATH-P5-18-COMPBAR'] = [
    function () { // T01 讀取單項男生人數
      var d = genCompData(), idx = H.ri(0, 2);
      return H.mkQ(1, 'D\'après le diagramme en barres groupées ci-contre, pour « ' + d.cats[idx] + ' », combien y a-t-il de garçons ?',
        d.v1[idx] + ' personnes', [d.v2[idx] + ' personnes', (d.v1[idx] + d.v2[idx]) + ' personnes', (d.v1[idx] + 5) + ' personnes'],
        'Selon la légende, les barres bleues représentent les garçons ; pour ' + d.cats[idx] + ' la barre bleue s\'aligne sur ' + d.v1[idx] + ' élèves.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T02 讀取單項女生人數
      var d = genCompData(), idx = H.ri(0, 2);
      return H.mkQ(1, 'D\'après le diagramme en barres groupées ci-contre, pour « ' + d.cats[idx] + ' », combien y a-t-il de filles ?',
        d.v2[idx] + ' personnes', [d.v1[idx] + ' personnes', (d.v1[idx] + d.v2[idx]) + ' personnes', (d.v2[idx] + 5) + ' personnes'],
        'Selon la légende, les barres rouges représentent les filles ; pour ' + d.cats[idx] + ' la barre rouge s\'aligne sur ' + d.v2[idx] + ' élèves.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T03 單一興趣班男女合共人數
      var d = genCompData(), idx = H.ri(0, 2);
      var sum = d.v1[idx] + d.v2[idx];
      return H.mkQ(1, 'D\'après le diagramme en barres groupées ci-contre, pour « ' + d.cats[idx] + ' », combien y a-t-il de garçons et de filles au total ?',
        sum + ' personnes', [Math.abs(d.v1[idx] - d.v2[idx]) + ' personnes', d.v1[idx] + ' personnes', (sum + 10) + ' personnes'],
        d.cats[idx] + ' Total = ' + d.v1[idx] + ' + ' + d.v2[idx] + ' = ' + sum + ' élèves.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T04 單一興趣班男女相差人數
      var d = genCompData(), idx = H.ri(0, 2);
      var diff = Math.abs(d.v1[idx] - d.v2[idx]);
      return H.mkQ(1, 'D\'après le diagramme en barres groupées ci-contre, pour « ' + d.cats[idx] + ' », quelle est la différence entre le nombre de garçons et le nombre de filles ?',
        diff + ' personnes', [(d.v1[idx] + d.v2[idx]) + ' personnes', (diff + 5) + ' personnes', Math.max(d.v1[idx], d.v2[idx]) + ' personnes'],
        'Différence = ' + Math.max(d.v1[idx], d.v2[idx]) + ' − ' + Math.min(d.v1[idx], d.v2[idx]) + ' = ' + diff + ' élèves.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T05 三組男生合共總人數
      var d = genCompData();
      var s1 = d.v1[0] + d.v1[1] + d.v1[2], s2 = d.v2[0] + d.v2[1] + d.v2[2];
      return H.mkQ(1, 'D\'après le graphique ci-contre, combien y a-t-il de [garçons] au total dans les trois clubs ?',
        s1 + ' personnes', [s2 + ' personnes', (s1 + s2) + ' personnes', (s1 + 10) + ' personnes'],
        'Somme des garçons des trois clubs = ' + d.v1[0] + ' + ' + d.v1[1] + ' + ' + d.v1[2] + ' = ' + s1 + ' élèves.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T06 三組女生合共總人數
      var d = genCompData();
      var s1 = d.v1[0] + d.v1[1] + d.v1[2], s2 = d.v2[0] + d.v2[1] + d.v2[2];
      return H.mkQ(1, 'D\'après le graphique ci-contre, combien y a-t-il de [filles] au total dans les trois clubs ?',
        s2 + ' personnes', [s1 + ' personnes', (s1 + s2) + ' personnes', (s2 + 10) + ' personnes'],
        'Somme des filles des trois clubs = ' + d.v2[0] + ' + ' + d.v2[1] + ' + ' + d.v2[2] + ' = ' + s2 + ' élèves.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T07 縱軸每一大格代表多少人
      var step = H.pick([10, 20, 50]);
      var cats = ['lundi', 'mardi', 'mercredi'];
      var v1 = [step * 2, step * 3, step * 4], v2 = [step * 1, step * 4, step * 3];
      return H.mkQ(1, 'Observe le diagramme en barres groupées ci-contre : combien de livres empruntés représente « 1 grande graduation » sur l\'axe vertical ?',
        step + ' livre(s)', [(step * 2) + ' livre(s)', (step / 2) + ' livre(s)', (step * 5) + ' livre(s)'],
        'Sur l\'axe vertical, la graduation passe de 0 à ' + step + '; chaque grande graduation représente donc ' + step + ' livre(s).',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Livres en chinois', v1, 'Livres en anglais', v2, step * 5, step, 'Nombre de livres') });
    },
    function () { // T08 找出男生最多的組別
      var cats = H.pickN(H.CLUBS, 3);
      var vals = H.shuffle([20, 35, 45]);
      var v2 = [30, 25, 40];
      var bestIdx = vals.indexOf(45);
      return H.mkQ(1, 'D\'après le graphique ci-contre, quel club compte le plus de [garçons] ?',
        cats[bestIdx], [cats[(bestIdx + 1) % 3], cats[(bestIdx + 2) % 3], 'Les trois ont le même nombre'],
        'En comparant les trois barres bleues, la plus haute est ' + cats[bestIdx] + ' (45 élèves).',
        { mode: 'mc', svg: H.SVG5.compBar(cats, 'Garçons', vals, 'Filles', v2, 50, 10, 'Effectif') });
    },
    function () { // T09 找出總人數最多的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [20, 40, 25], v2 = [25, 35, 30]; // sums: 45, 75, 55
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(1);
      return H.mkQ(1, 'D\'après le graphique ci-contre, quel club a le [nombre total d\'élèves] le plus élevé ?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'Les trois ont le même nombre'],
        c2[bestIdx] + ' Il y a au total ' + a2[bestIdx] + ' + ' + b2[bestIdx] + ' = 75 élèves, soit le plus élevé des trois groupes.',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Garçons', a2, 'Filles', b2, 50, 10, 'Effectif') });
    },
    function () { // T10 兩組同性別比較（甲班男生比乙班男生多幾人）
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [45, 25, 35], v2 = [30, 40, 20];
      return H.mkQ(1, 'D\'après le graphique ci-contre, le nombre de garçons de ' + cats[0] + ' dépasse celui de ' + cats[1] + ' de combien ?',
        '20 élèves', ['15 élèves', '10 élèves', '70 élèves'],
        cats[0] + ': 45 garçons - ' + cats[1] + ': 25 garçons = 20 élèves.',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Garçons', v1, 'Filles', v2, 50, 10, 'Effectif') });
    },
    function () { // T11 全部男女生總人數（6 支棒總和）
      var d = genCompData();
      var tot = d.v1[0] + d.v1[1] + d.v1[2] + d.v2[0] + d.v2[1] + d.v2[2];
      var s1 = d.v1[0] + d.v1[1] + d.v1[2];
      return H.mkQ(1, 'D\'après le graphique ci-contre, quel est le nombre [total] de participations (garçons et filles confondus) aux trois clubs ?',
        tot + ' participations', [s1 + ' participations', (tot - s1) + ' participations', (tot + 10) + ' participations'],
        'Garçons au total : ' + s1 + ' + Filles au total : ' + (tot - s1) + ' = ' + tot + ' participations.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T12 複合棒形圖的用途概念
      return H.mkQ(1, 'En statistiques, quel est le principal avantage d\'utiliser un « diagramme en barres groupées » (doubles barres côte à côte) par rapport à un diagramme en barres simple ?',
        'Il permet de comparer côte à côte les différences entre deux séries de données liées au sein d\'une même catégorie',
        ['Il permet de montrer l\'évolution continue de la température au cours d\'une journée', 'Il permet d\'afficher avec précision l\'angle au centre de chaque part par rapport au total', 'Il évite d\'avoir à tracer les graduations de l\'axe vertical'],
        'Le diagramme en barres groupées convient pour comparer deux séries de données côte à côte (par exemple garçons et filles, 1er et 2e semestre) ; pour une évolution continue, on utilise un graphique linéaire, et pour des proportions, un diagramme circulaire.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 找出男女生人數「相差最多」的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [45, 30, 35], v2 = [20, 25, 45]; // diffs: 25, 5, 10
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(0);
      return H.mkQ(2, 'D\'après le graphique ci-contre, dans quel club [l\'écart entre le nombre de garçons et de filles est-il le plus grand] ?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'L\'écart est le même dans les trois groupes'],
        c2[bestIdx] + ' 45 garçons et 20 filles, soit un écart de 25 élèves, le plus grand des trois groupes (il ne faut pas se fier uniquement à la barre la plus haute !).',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Garçons', a2, 'Filles', b2, 50, 10, 'Effectif'), trap: 'Erreur fréquente : choisir le total le plus élevé au lieu du plus grand écart' });
    },
    function () { // T14 [陷阱] 找出男女生人數「最接近（相差最少）」的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [40, 35, 20], v2 = [15, 30, 45]; // diffs: 25, 5, 25
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(1);
      return H.mkQ(2, 'D\'après le graphique ci-contre, dans quel club les nombres de garçons et de filles sont-ils [les plus proches] ?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'Aucune différence'],
        c2[bestIdx] + ' L\'écart entre garçons et filles n\'est que de 35 - 30 = 5 élèves ; les hauteurs des deux barres sont les plus proches.',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Garçons', a2, 'Filles', b2, 50, 10, 'Effectif'), trap: 'Les plus proches signifie la plus petite différence de hauteur' });
    },
    function () { // T15 [陷阱] 全部男生總數比全部女生總數多幾人（動態數據）
      var grp = H.pick([['Classe 4A', 'Classe 4B', 'Classe 4C'], ['Classe 5A', 'Classe 5B', 'Classe 5C'], ['Groupe A', 'Groupe B', 'Groupe C']]);
      var v1 = [H.pick([25, 30, 35]), H.pick([30, 35, 40]), H.pick([30, 35, 45])];
      var v2 = [v1[0] - 5, v1[1] - H.pick([5, 10]), v1[2] - 5];
      var s1 = v1[0] + v1[1] + v1[2], s2 = v2[0] + v2[1] + v2[2], diff = s1 - s2;
      return H.mkQ(2, 'D\'après le graphique ci-contre, combien de garçons y a-t-il de plus au total que de filles dans les trois groupes ?',
        diff + ' personnes', [(diff - 5) + ' personnes', (diff + 10) + ' personnes', (s1 + s2) + ' personnes'],
        'Garçons au total : ' + v1.join('+') + ' = ' + s1 + ' personnes ; filles au total : ' + v2.join('+') + ' = ' + s2 + ' personnes ; de plus : ' + s1 + ' − ' + s2 + ' = ' + diff + ' élèves.',
        { mode: 'fill', svg: H.SVG5.compBar(grp, 'Garçons', v1, 'Filles', v2, 50, 10, 'Effectif'), trap: 'Comparaison des totaux : erreur de ne soustraire qu\'un groupe' });
    },
    function () { // T16 [陷阱] 複合棒形圖結合分數（求甲佔總數幾分之幾，約至最簡）
      var set = H.pick([
        [['pomme', 'orange', 'poire'], [20, 30, 10], [30, 10, 20], 1, '1/3', ['1/4', '3/10', '5/12']],
        [['pomme', 'Mangue', 'la pastèque'], [15, 25, 20], [15, 15, 10], 0, '3/10', ['1/4', '2/5', '1/3']],
        [['raisin', 'orange', 'la fraise'], [20, 10, 30], [20, 20, 20], 0, '1/3', ['1/4', '5/12', '1/6']]
      ]);
      var idx = set[3], sumItem = set[1][idx] + set[2][idx];
      var tot = set[1][0] + set[1][1] + set[1][2] + set[2][0] + set[2][1] + set[2][2];
      return H.mkQ(2, 'Le diagramme en barres composées ci-contre présente les ventes du matin et de l\'après-midi d\'un marchand de fruits. Sur toute la journée, les ventes de « ' + set[0][idx] + ' » représentent quelle fraction des ventes totales des trois fruits ? (Donner la fraction irréductible.)',
        set[4], set[5],
        'Toute la journée ' + set[0][idx] + ' = ' + set[1][idx] + '+' + set[2][idx] + ' = ' + sumItem + ' ; total = ' + tot + ' ; représente ' + sumItem + '/' + tot + ' = ' + set[4] + '。',
        { mode: 'fill', svg: H.SVG5.compBar(set[0], 'Matin', set[1], 'Après-midi', set[2], 40, 10, 'Quantité'), trap: 'Oubli d\'additionner le matin et l\'après-midi avant de simplifier' });
    },
    function () { // T17 [陷阱] 銷量金額計算（兩產品單價不同，動態月與單價）
      var cats = ['Janvier', 'Février', 'Mars'];
      var v1 = [H.pick([15, 20, 25]), H.pick([20, 25, 30]), H.pick([20, 25, 35])];
      var v2 = [H.pick([10, 15, 20]), H.pick([15, 20, 25]), H.pick([20, 30, 35])];
      var mIdx = H.ri(0, 2), p1 = H.pick([8, 10, 12]), p2 = H.pick([15, 20, 25]);
      var rev = v1[mIdx] * p1 + v2[mIdx] * p2;
      return H.mkQ(2, 'Le graphique ci-contre montre les ventes d\'une papeterie de janvier à mars : cahiers ( ' + p1 + ' $ l\'unité) et chemises ( ' + p2 + ' $ l\'unité). ' + cats[mIdx] + ': quelle somme totale (en $) a été encaissée pour les deux articles ?',
        rev + ' €', [((v1[mIdx] + v2[mIdx]) * p1) + ' €', ((v1[mIdx] + v2[mIdx]) * p2) + ' €', (rev + 50) + ' €'],
        cats[mIdx] + ' Cahiers : ' + v1[mIdx] + ' × ' + p1 + ' $ = ' + (v1[mIdx] * p1) + ' $ ; chemises : ' + v2[mIdx] + ' × ' + p2 + ' $ = ' + (v2[mIdx] * p2) + ' $ ; total : ' + rev + ' $ (attention : les prix unitaires sont différents !).',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Cahiers', v1, 'classeur', v2, 40, 10, 'Quantité'), trap: 'Prix unitaires différents pour les deux barres : ne pas additionner avant de multiplier' });
    },
    function () { // T18 [陷阱] 女生人數比男生多的組別共有多少個
      var cats = H.pickN(['Club de maths', 'Club de sciences', 'Club d\'art', 'Club de musique', 'Club de théâtre'], 3);
      var a = H.pick([25, 30, 35]), b = H.pick([30, 35, 40]), c = H.pick([35, 40, 45]);
      var v1 = [a + 10, b - 10, c - 15], v2 = [a, b, c];
      var sumF = b + c;
      return H.mkQ(2, 'D\'après le graphique ci-contre, dans combien de clubs [le nombre de filles est-il supérieur à celui des garçons] ? Combien de filles y a-t-il au total dans ces clubs ?',
        '2 clubs, total : ' + sumF + ' personnes', ['1 club, total : ' + c + ' personnes', '2 clubs, total : ' + (a + b + c) + ' personnes', '3 clubs, total : ' + (a + b + c) + ' personnes'],
        'Les clubs comptant plus de filles que de garçons sont ' + cats[1] + '(' + b + '＞' + v1[1] + ') et ' + cats[2] + '(' + c + '＞' + v1[2] + '), soit 2 clubs ; total des filles : ' + b + ' + ' + c + ' = ' + sumF + ' élèves.',
        { mode: 'mc', svg: H.SVG5.compBar(cats, 'Garçons', v1, 'Filles', v2, 50, 10, 'Effectif'), trap: 'Additionner uniquement les clubs correspondant au critère' });
    },
    function () { // T19 [高階] 複合棒形圖平均數與總和比較（列式應用題）
      var cats = ['1er trimestre', '2e trimestre', '3e trimestre'];
      var baseA = H.pick([20, 25, 30]), dAvg = H.pick([5, 10]);
      var v1 = [baseA - 5, baseA + 10, baseA - 5]; // avg = baseA
      var v2 = [baseA + dAvg - 5, baseA + dAvg, baseA + dAvg + 5]; // avg = baseA + dAvg
      var s1 = baseA * 3, s2 = (baseA + dAvg) * 3;
      return H.mkQ(3, '(Problème avec calcul détaillé) Le graphique ci-contre montre les ventes de vélos des succursales A et B pour les trois premiers trimestres. En moyenne par trimestre, combien de vélos de plus la succursale B a-t-elle vendus par rapport à la succursale A ?',
        dAvg + ' taxis', [(dAvg * 3) + ' taxis', (dAvg * 2) + ' taxis', (baseA + dAvg) + ' taxis'],
        'Ventes totales de la succursale A = ' + v1.join('+') + ' = ' + s1 + ' vélos, moyenne : ' + baseA + ' vélos ; ventes totales de la succursale B = ' + v2.join('+') + ' = ' + s2 + ' vélos, moyenne : ' + (baseA + dAvg) + ' vélos ; différence = ' + dAvg + ' autocars.',
        { mode: 'word', svg: H.SVG5.compBar(cats, 'Succursale A', v1, 'Succursale B', v2, 50, 10, 'Ventes (vélos)'), trap: 'Oubli de diviser par les 3 trimestres et réponse erronée avec l\'écart total de ' + (dAvg * 3) + ' taxis' });
    },
    function () { // T20 [高階] 目標差距反推（第四組需要多少人，列式應用題）
      var cats = ['P4', 'P5', 'P6'];
      var v1 = [H.pick([20, 25, 30]), H.pick([25, 30, 35]), H.pick([20, 25, 30])];
      var v2 = [H.pick([25, 30]), H.pick([35, 40]), H.pick([30, 35])];
      var s1 = v1[0] + v1[1] + v1[2], s2 = v2[0] + v2[1] + v2[2];
      var need = H.pick([25, 30, 35]), target = s1 + need;
      return H.mkQ(3, '(Problème avec calcul détaillé) Le graphique ci-contre indique le nombre de garçons et de filles des trois niveaux supérieurs participant à la journée sportive. L\'école prévoit qu\'en incluant la 3e année, il y aura au total ' + target + ' garçons participants. Combien de garçons de 3e année participent ? (Attention à ne pas ajouter le nombre de filles !)',
        need + ' élèves', [Math.abs(target - s2) + ' élèves', (need + 10) + ' élèves', (need + 5) + ' élèves'],
        'Total des garçons des niveaux supérieurs = ' + v1.join(' + ') + ' = ' + s1 + ' garçons ; garçons de 3e année = ' + target + ' − ' + s1 + ' = ' + need + ' garçons.',
        { mode: 'word', svg: H.SVG5.compBar(cats, 'Garçons', v1, 'Filles', v2, 50, 10, 'Effectif'), trap: 'Le graphique contient des données distractrices sur les filles' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
