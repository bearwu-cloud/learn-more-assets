(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['fr']=r.LM_MATH_BANKS_BY_LANG['fr']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 1 Math Bank (15 Topics x 20 Templates = 300 Parameterized HK Exam Templates) */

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
      var vals = [tens, ones], lbls = ['Dizaines', 'Unités'];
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
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="37" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">' + (objName || 'Crayons de cire') + '</text>' +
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
        '<text x="14" y="14" font-size="10" font-weight="800" fill="#0284C7">← Gauche</text>' +
        '<text x="270" y="14" text-anchor="end" font-size="10" font-weight="800" fill="#DC2626">Droite →</text>' +
        cells +
      '</svg>';
    },

    // 9. 精簡月曆表（3 星期顯示 1–14 日，清晰易讀）
    miniCal: function (title, startDow) {
      var dows = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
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
  var B = root.LM_MATH_BANKS_BY_LANG['fr'];
  B.P1 = B.P1 || {};

  // =========================================================================
  // 01. MATH-P1-01-NUM20：1 至 20 的認識（順倒數與單雙數，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-01-NUM20'] = [
    function () { // T01 看十格盒點數（11–19，附 SVG）
      var n = H.ri(11, 19);
      return H.mkQ(1, 'Observe les boîtes de 10 ci-contre. Combien y a-t-il de points en tout ?',
        n + ' points', [(n + 1) + ' points', (n - 1) + ' points', (n - 10) + ' points'],
        'La boîte de gauche contient 10 points, celle de droite en a ' + (n - 10) + ' points, soit au total ' + n + ' points.',
        { mode: 'fill', svg: H.SVG1.tenFrame(n) });
    },
    function () { // T02 順數填漏空（1–20）
      var start = H.ri(8, 16);
      return H.mkQ(1, 'Complète la suite croissante : ' + start + ', ' + (start + 1) + ', □, ' + (start + 3) + ', quel nombre doit remplacer □ ?',
        String(start + 2), [String(start + 1), String(start + 3), String(start + 4)],
        'En comptant de 1 en 1 (ordre croissant) : ' + (start + 1) + ' est suivi de ' + (start + 2) + '。', { mode: 'fill' });
    },
    function () { // T03 倒數填漏空
      var start = H.ri(12, 20);
      return H.mkQ(1, 'Complète la suite décroissante : ' + start + ', ' + (start - 1) + ', ' + (start - 2) + ', □ ; quel nombre doit remplacer □ ?',
        String(start - 3), [String(start - 1), String(start - 4), String(start + 1)],
        'En comptant à rebours de 1 en 1, on obtient ' + (start - 3) + '。', { mode: 'fill' });
    },
    function () { // T04 辨認單數（附十格盒概念）
      var odd = H.pick([7, 9, 11, 13, 15, 17, 19]);
      return H.mkQ(1, 'Lequel des nombres suivants est un « nombre impair » ?',
        String(odd), [String(odd + 1), String(odd - 1), String(odd === 19 ? 14 : odd + 3)],
        'En groupant par deux, un nombre qui laisse 1 élément seul est un nombre impair (chiffre des unités : 1, 3, 5, 7 ou 9) ; donc ' + odd + ' est un nombre impair.', { mode: 'mc' });
    },
    function () { // T05 辨認雙數
      var even = H.pick([6, 8, 10, 12, 14, 16, 18, 20]);
      return H.mkQ(1, 'Lequel des nombres suivants est un « nombre pair » ?',
        String(even), [String(even - 1), String(even === 20 ? 17 : even + 1), String(even === 6 ? 9 : even - 3)],
        'En groupant par deux sans qu\'il n\'en reste aucun, on obtient un nombre pair (chiffre des unités : 0, 2, 4, 6 ou 8) ; donc ' + even + ' est un nombre pair.', { mode: 'mc' });
    },
    function () { // T06 兩個兩個順數（雙數跳數）
      var start = H.pick([4, 6, 8, 10, 12]);
      return H.mkQ(1, 'Compter de 2 en 2 (ordre croissant) : ' + start + ', ' + (start + 2) + ', ' + (start + 4) + ', □ ; quel nombre doit remplacer □ ?',
        String(start + 6), [String(start + 5), String(start + 8), String(start + 7)],
        'Ajouter 2 à chaque fois : ' + (start + 4) + ' + 2 = ' + (start + 6) + '。', { mode: 'fill' });
    },
    function () { // T07 兩個兩個順數（單數跳數）
      var start = H.pick([3, 5, 7, 9, 11]);
      return H.mkQ(1, 'Complète la suite de nombres impairs : ' + start + ', ' + (start + 2) + ', ' + (start + 4) + ', □ ; quel nombre doit remplacer □ ?',
        String(start + 6), [String(start + 5), String(start + 7), String(start + 8)],
        'Chaque nombre impair suivant augmente de 2 : ' + (start + 4) + ' + 2 = ' + (start + 6) + '。', { mode: 'fill' });
    },
    function () { // T08 比較兩數大小（20 以內）
      var a = H.ri(11, 16), b = a + H.ri(2, 4);
      return H.mkQ(1, 'Parmi les quatre nombres « ' + a + ', ' + b + ', 9, ' + (a - 2) + ' », lequel est le PLUS GRAND ?',
        String(b), [String(a), '9', String(a - 2)],
        'En comptant dans l\'ordre croissant, plus un nombre est loin, plus il est grand ; ' + b + ' est donc le plus grand.', { mode: 'mc' });
    },
    function () { // T09 找相鄰的「前面一個數」和「後面一個數」
      var n = H.ri(11, 19);
      return H.mkQ(1, 'Quels sont les deux nombres voisins qui précèdent et suivent immédiatement « ' + n + ' » ?',
        (n - 1) + ' et ' + (n + 1), [(n - 2) + ' et ' + (n + 2), n + ' et ' + (n + 1), (n - 1) + ' et ' + (n + 2)],
        'Le nombre précédent est ' + n + ' − 1 = ' + (n - 1) + ', et le nombre suivant est ' + n + ' + 1 = ' + (n + 1) + '。', { mode: 'mc' });
    },
    function () { // T10 1 個十和幾個一組成 11–19
      var u = H.ri(2, 9);
      return H.mkQ(1, 'Combien font 1 dizaine et ' + u + ' unités ensemble ?',
        String(10 + u), [String(u * 10 + 1), String(1 + u), String(20 - u)],
        '10 + ' + u + ' = ' + (10 + u) + '。', { mode: 'fill' });
    },
    function () { // T11 20 裏面有幾個十
      return H.mkQ(1, 'De combien de « dizaines » le nombre « 20 » est-il composé ?',
        '2 dizaines', ['20 dizaines', '1 dizaine', '10 dizaines'],
        '10 + 10 = 20, donc 20 est composé de 2 dizaines.', { mode: 'mc' });
    },
    function () { // T12 中國數字讀寫 11–19
      var pack = H.pick([['14', 'quatorze', 'quarante', 'dix-quatre', 'onze'], ['17', 'dix-sept', 'soixante-dix', 'un-sept', 'onze'], ['19', 'dix-neuf', 'quatre-vingt-dix', 'un-neuf', 'douze']]);
      return H.mkQ(1, 'Écris « ' + pack[0] + ' » en toutes lettres (en français) :',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[0] + ' se lit « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 數一數介乎 A 與 B 之間有幾個單數／雙數
      return H.mkQ(2, 'Entre 1 et 10 (1 et 10 inclus), combien y a-t-il de « nombres pairs » ?',
        '5', ['4', '6', '10'],
        'Les nombres pairs sont 2, 4, 6, 8, 10 : il y en a exactement 5 !',
        { mode: 'fill', trap: 'Oubli du dernier nombre pair 10 dans l\'intervalle' });
    },
    function () { // T14 [陷阱] 「比 15 大、比 19 小」的單數是哪一個？
      return H.mkQ(2, 'Un nombre est plus grand que 15, mais plus petit que 19, et c\'est un « nombre impair ». Quel est ce nombre ?',
        '17', ['16', '18', '15'],
        'Entre 15 et 19, il y a 16, 17 et 18 ; seul 17 est impair !',
        { mode: 'fill', trap: 'Sélection parité et intervalle à conditions multiples' });
    },
    function () { // T15 [陷阱] 區分「基數（共有幾個）」與「序數（第幾個）」！（附十格盒／排隊概念）
      return H.mkQ(2, '8 enfants font la queue pour acheter une glace. Léo est en « 5e position ». Combien d\'enfants y a-t-il DEVANT Léo ?',
        '4 enfants', ['5 enfants', '3 enfants', '8 enfants'],
        'Être en 5e position signifie qu\'il y a 5 - 1 = 4 enfants devant lui (les 1er, 2e, 3e et 4e) !',
        { mode: 'fill', trap: 'Être N-ième signifie qu\'il y a N - 1 personnes devant' });
    },
    function () { // T16 [陷阱] 排隊後面有幾人（共 12 人排第 5，後面有 12－5 ＝ 7 人！）
      var tot = H.ri(11, 15), pos = H.ri(4, 7), behind = tot - pos;
      return H.mkQ(2, tot + ' enfants font la queue. En comptant depuis le début, Emma est en position ' + pos + ' . Combien d\'enfants y a-t-il DERRIÈRE Emma ?',
        behind + ' enfants', [(behind + 1) + ' enfants', (pos - 1) + ' enfants', pos + ' enfants'],
        'Enlève Emma et les ' + pos + ' enfants devant elle : ' + tot + ' − ' + pos + ' = ' + behind + ' enfants !',
        { mode: 'fill', trap: 'Nombre de personnes derrière = total moins le rang' });
    },
    function () { // T17 [陷阱] 兩個兩個倒數（如 18、16、14、□）
      var start = H.pick([16, 18, 20]);
      return H.mkQ(2, 'Compte À REBOURS de 2 en 2 : ' + start + ', ' + (start - 2) + ', ' + (start - 4) + ', □ ; quel nombre doit remplacer □ ?',
        String(start - 6), [String(start - 5), String(start - 2 + 4), String(start - 8)],
        'À rebours, on soustrait 2 à chaque fois : ' + (start - 4) + ' − 2 = ' + (start - 6) + ' (attention à ne pas ajouter 2 comme en comptant à l\'endroit !).',
        { mode: 'fill', trap: 'Compter à l\'endroit au lieu de compter à rebours par bonds' });
    },
    function () { // T18 [陷阱] 排序：四個數由【大至小】排（全對才給分）
      return H.mkQ(2, 'Range « 13, 9, 20, 16 » du PLUS GRAND au PLUS PETIT (tout doit être exact) :',
        '20 ＞ 16 ＞ 13 ＞ 9', ['9 ＜ 13 ＜ 16 ＜ 20', '20 ＞ 13 ＞ 16 ＞ 9', '16 ＞ 20 ＞ 13 ＞ 9'],
        'Du plus grand au plus petit : 20 > 16 > 13 > 9 (attention, l\'énoncé demande du plus grand au plus petit !).',
        { mode: 'mc', trap: 'Ne pas avoir vérifié l\'ordre décroissant (du plus grand au plus petit)' });
    },
    function () { // T19 [高階] 排隊求總人數（前面有 a 人、後面有 b 人，勿忘加主角自己 1 人！）
      var front = H.ri(4, 7), back = H.ri(5, 8), tot = front + back + 1;
      return H.mkQ(3, '(Défi) Des enfants font la queue pour recevoir un prix. Devant Lucas, il y a ' + front + ' camarades, et derrière lui, il y a ' + back + ' camarades. Combien d\'élèves y a-t-il EN TOUT dans la file ? (N\'oublie pas de compter Lucas lui-même !)',
        tot + ' enfants', [(front + back) + ' enfants', (front + back - 1) + ' enfants', (tot + 1) + ' enfants'],
        front + ' + ' + back + ' + 1 (Lucas lui-même) = ' + tot + ' enfants !',
        { mode: 'word', trap: 'Oubli d\'inclure la personne elle-même dans le total de la file' });
    },
    function () { // T20 [高階] 從左數排第 a、從右數排第 b 求總人數（減去重複算的主角 1 次！）
      var L = H.ri(5, 8), R = H.ri(4, 7), tot = L + R - 1;
      return H.mkQ(3, '(Défi) Les élèves s\'alignent en rang pour une photo. En comptant depuis la gauche, Chloé est en position ' + L + ' , et en comptant depuis la droite, Chloé est en position ' + R + ' . Combien d\'élèves y a-t-il en tout dans ce rang ? (Attention, Chloé a été comptée deux fois !)',
        tot + ' enfants', [(L + R) + ' enfants', (L + R + 1) + ' enfants', (tot - 1) + ' enfants'],
        L + ' + ' + R + ' − 1 = ' + tot + ' élèves (Chloé a été comptée deux fois, il faut donc soustraire 1 !).',
        { mode: 'word', trap: 'En additionnant les rangs gauche et droite, soustraire 1 pour le doublon' });
    }
  ];

  // =========================================================================
  // 02. MATH-P1-02-BONDS：數的組合與分解（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-02-BONDS'] = [
    function () { // T01 10 的分與合（湊十好朋友！）
      var a = H.ri(2, 8), b = 10 - a;
      return H.mkQ(1, 'Décompose 10 en deux parts : 10 peut se décomposer en ' + a + ' et □. Que vaut □ ?',
        String(b), [String(b + 1), String(b - 1), String(a)],
        a + ' et ' + b + ' font 10.', { mode: 'fill' });
    },
    function () { // T02 10 以內合成（a 和 b 合成幾）
      var a = H.ri(3, 6), b = H.ri(2, 4), tot = a + b;
      return H.mkQ(1, a + ' et ' + b + ' font combien ?',
        String(tot), [String(tot + 1), String(tot - 1), String(Math.abs(a - b) || 2)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T03 10 以內分解（tot 分成 a 和 □）
      var tot = H.ri(7, 9), a = H.ri(2, tot - 2), b = tot - a;
      return H.mkQ(1, tot + ' peut se décomposer en ' + a + ' et combien ?',
        String(b), [String(b + 1), String(b - 1), String(tot + a)],
        tot + ' − ' + a + ' = ' + b + '。', { mode: 'fill' });
    },
    function () { // T04 11 至 18 的分解
      var tot = H.ri(11, 17), a = H.ri(4, 9), b = tot - a;
      return H.mkQ(1, tot + ' peut se décomposer en ' + a + ' et combien ?',
        String(b), [String(b + 1), String(b - 1), String(b + 2)],
        a + ' + ' + b + ' = ' + tot + ', donc on le décompose en ' + a + ' et ' + b + '。', { mode: 'fill' });
    },
    function () { // T05 雙數拆成兩個相同的數（如 14 ＝ 7 和 7）
      var half = H.ri(4, 9), tot = half * 2;
      return H.mkQ(1, tot + ' peut être partagé en deux nombres égaux : ' + tot + ' = □ + □. Que vaut □ ?',
        String(half), [String(half + 1), String(half - 1), String(tot - 2)],
        half + ' + ' + half + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T06 10 加上個位數的組合
      var u = H.ri(3, 8);
      return H.mkQ(1, '10 et ' + u + ' font combien ?',
        String(10 + u), [String(10 - u), String(u * 10), String(11 + u)],
        '10 + ' + u + ' = ' + (10 + u) + '。', { mode: 'fill' });
    },
    function () { // T07 蘋果分裝兩個籃子
      var tot = H.ri(9, 14), a = H.ri(3, 6), b = tot - a;
      return H.mkQ(1, 'Il y a ' + tot + ' pommes réparties dans deux paniers, un rouge et un jaune. Le panier rouge contient ' + a + ' pommes. Combien y en a-t-il dans le panier jaune ?',
        b + ' pommes', [(b + 1) + ' pommes', (b - 1) + ' pommes', (tot + a) + ' pommes'],
        tot + ' se décompose en ' + a + ' et ' + b + ', le panier jaune contient donc ' + b + ' pommes.', { mode: 'fill' });
    },
    function () { // T08 辨認哪一組合成指定數
      var tot = H.pick([12, 13, 15, 16]), a = H.ri(5, 8), b = tot - a;
      return H.mkQ(1, 'Laquelle des paires suivantes donne exactement « ' + tot + '"?',
        a + ' et ' + b, [a + ' et ' + (b + 1), (a - 1) + ' et ' + b, (a + 1) + ' et ' + (b + 1)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'mc' });
    },
    function () { // T09 看十格盒找還差多少粒才湊滿 10（附 SVG）
      var n = H.ri(3, 8), need = 10 - n;
      return H.mkQ(1, 'Regarde la boîte de 10 ci-contre : il y a déjà ' + n + ' jetons. Combien faut-il en ajouter pour la remplir complètement jusqu\'à 10 ?',
        need + ' points', [n + ' points', (need + 1) + ' points', (need - 1) + ' points'],
        'Compte les cases vides (ou calcule 10 - ' + n + ')= ' + need + ' points.',
        { mode: 'fill', svg: H.SVG1.tenFrame(n) });
    },
    function () { // T10 18 拆成 9 和 9
      var a = H.ri(6, 9), b = H.ri(6, 9), tot = a + b;
      return H.mkQ(1, a + ' et ' + b + ' font combien ensemble ?',
        String(tot), [String(tot - 1), String(tot + 1), String(tot - 2)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T11 連續拆兩份中的其中一份
      var tot = 15, a = H.ri(6, 9), b = tot - a;
      return H.mkQ(1, 'On partage 15 bonbons entre un grand frère et sa petite sœur. Le grand frère reçoit ' + a + ' bonbons. Combien la petite sœur en reçoit-elle ?',
        b + ' points', [(b + 1) + ' points', (b - 1) + ' points', (tot + a) + ' points'],
        '15 se décompose en ' + a + ' et ' + b + ', la petite sœur reçoit donc ' + b + ' points.', { mode: 'fill' });
    },
    function () { // T12 判斷哪一組不能合成 10
      return H.mkQ(1, 'Laquelle des paires suivantes NE fait PAS 10 ?',
        '4 et 7', ['3 et 7', '2 et 8', '4 et 6'],
        '4 + 7 = 11 ≠ 10 ; les trois autres paires font toutes 10.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 把數分成 3 份（12 ＝ 3 ＋ 4 ＋ □）
      var tot = H.ri(12, 16), a = H.ri(3, 5), b = H.ri(3, 5), c = tot - a - b;
      return H.mkQ(2, 'Décompose ' + tot + ' en trois parts : ' + a + ', ' + b + ' et □. Quel nombre doit-on écrire dans la case □ ?',
        String(c), [String(tot - a), String(a + b), String(c + 1)],
        'Additionne d\'abord les deux parts connues : ' + a + ' + ' + b + ' = ' + (a + b) + '; la troisième part = ' + tot + ' − ' + (a + b) + ' = ' + c + '。',
        { mode: 'fill', trap: 'Oubli de soustraire la deuxième part lors d\'une décomposition en trois nombres' });
    },
    function () { // T14 [陷阱] 「5 分成兩份（每份至少 1）」共有幾種分法（計次序 vs 不計次序清楚說明）
      return H.mkQ(2, 'On partage 6 bonbons entre un grand frère et son petit frère (chacun doit recevoir au moins 1 bonbon). Combien y a-t-il de façons différentes de faire ce partage ?',
        '5 façons (1 et 5, 2 et 4, 3 et 3, 4 et 2, 5 et 1)', ['3 façons', '6 façons', '4 façons'],
        'Le grand frère peut prendre 1, 2, 3, 4 ou 5 bonbons, soit 5 façons en tout !',
        { mode: 'mc', trap: 'Toutes les combinaisons ordonnées de partage entre deux personnes' });
    },
    function () { // T15 [陷阱] 單數能不能平均分成兩個相等的整數？
      var odd = H.pick([9, 11, 13, 15]);
      return H.mkQ(2, 'Peut-on partager équitablement ' + odd + ' billes entre deux personnes (sans couper aucune bille) pour que chacune en ait exactement le même nombre ?',
        'Non, car ' + odd + ' est un nombre impair : après partage en deux, il restera toujours 1 bille',
        ['Oui, chacun reçoit ' + Math.floor(odd / 2) + ' billes sans reste', 'Oui, car tout nombre supérieur à 10 peut être partagé équitablement', 'Oui, chacun reçoit 5 billes'],
        'Seuls les nombres pairs peuvent se partager en deux entiers égaux ; un nombre impair laisse toujours un reste de 1 bille !',
        { mode: 'mc', trap: 'Un nombre impair ne peut pas être divisé en deux parts entières égales' });
    },
    function () { // T16 [陷阱] 拆數橋接：從 16 倒扣求原來拆前的數
      var a = H.ri(6, 9), b = H.ri(5, 8), tot = a + b;
      return H.mkQ(2, 'Un nombre peut se décomposer en ' + a + ' et ' + b + '. Si on le décompose plutôt en 10 et □, que vaut □ ?',
        String(tot - 10), [String(tot), String(a), String(b)],
        'Ce nombre est au départ ' + a + ' + ' + b + ' = ' + tot + ', et on le décompose en 10 et ' + (tot - 10) + '!',
        { mode: 'fill', trap: 'Recomposer d\'abord le nombre d\'origine avant de le décomposer à nouveau' });
    },
    function () { // T17 [陷阱] 0 參與的組合（8 可以分成 8 和 0）
      var n = H.ri(6, 12);
      return H.mkQ(2, 'Une boîte contient ' + n + ' crayons, tous rangés dans un sac rouge et un sac bleu. Si le sac rouge contient ' + n + ' crayons, combien y en a-t-il dans le sac bleu ?',
        '0 crayon', ['1 crayon', n + ' crayons', (n - 1) + ' crayons'],
        n + ' peut se décomposer en ' + n + ' et 0 : le sac bleu est vide (0 crayon).',
        { mode: 'fill', trap: 'Décomposition contenant 0' });
    },
    function () { // T18 [陷阱] 兩盒蘋果一盒多 2 個（和差初步：10 拆成 6 和 4！）
      return H.mkQ(2, 'On partage 10 bonbons entre Léo et Emma de sorte que Léo ait « 2 bonbons de plus » qu\'Emma. Combien de bonbons chacun reçoit-il ?',
        'Léo : 6 bonbons, Emma : 4 bonbons', ['Léo : 7 bonbons, Emma : 3 bonbons', 'Léo : 5 bonbons, Emma : 5 bonbons', 'Léo : 8 bonbons, Emma : 2 bonbons'],
        '6 + 4 = 10 et 6 - 4 = 2, ce qui respecte parfaitement les conditions !',
        { mode: 'mc', trap: 'Décomposition sous contraintes (somme de 10 et différence de 2)' });
    },
    function () { // T19 [高階] 12 拆成三個連續整數（3＋4＋5 ＝ 12！）
      var pack = H.pick([[9, '2, 3, 4', '1, 3, 5', '2, 2, 5', '3, 3, 3'], [12, '3, 4, 5', '2, 4, 6', '4, 4, 4', '2, 5, 5'], [15, '4, 5, 6', '3, 5, 7', '5, 5, 5', '3, 4, 8']]);
      return H.mkQ(3, '(Défi) Décompose « ' + pack[0] + ' » en une somme de trois « nombres entiers consécutifs » (qui se suivent avec un écart de 1). Quels sont ces trois nombres ?',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[1] + ' se suivent avec un écart de 1 et leur somme est exactement égale à ' + pack[0] + '!',
        { mode: 'mc', trap: 'Décomposition en trois entiers consécutifs' });
    },
    function () { // T20 [高階] 雙重數字樹填數（A＋B＝13，B＋C＝11，知 B＝6 求 A＋C）
      var b = H.ri(4, 7), a = H.ri(4, 8), c = H.ri(3, 7);
      return H.mkQ(3, '(Défi) Sachant que ☆ + ● = ' + (a + b) + '，● + ▲ = ' + (b + c) + ', et que ● = ' + b + '. Combien vaut ☆ + ▲ ?',
        String(a + c), [String(a), String(c), String(a + b + c)],
        '☆ = ' + (a + b) + ' − ' + b + ' = ' + a + '；▲ = ' + (b + c) + ' − ' + b + ' = ' + c + '；☆ + ▲ = ' + a + ' + ' + c + ' = ' + (a + c) + '!',
        { mode: 'word', trap: 'Substitution symbolique en deux étapes' });
    }
  ];

  // =========================================================================
  // 03. MATH-P1-03-ADD20：18 以內的加減法（湊十法與破十法，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-03-ADD20'] = [
    function () { // T01 9 加幾（湊十法）
      var b = H.ri(3, 9), ans = 9 + b;
      return H.mkQ(1, 'Calcule : 9 + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Passage à la dizaine : décompose ' + b + ' en 1 et ' + (b - 1) + '，9 + 1 = 10，10 + ' + (b - 1) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 8 加幾或 7 加幾（進位加）
      var a = H.pick([7, 8]), b = H.ri(5, 9), ans = a + b;
      return H.mkQ(1, 'Calcule : ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Passage à la dizaine : ' + a + ' + ' + (10 - a) + ' = 10, puis ajoute ' + (b - (10 - a)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 十幾減 9（破十法）
      var a = H.ri(11, 18), ans = a - 9;
      return H.mkQ(1, 'Calcule : ' + a + ' − 9 =',
        String(ans), [String(ans + 1), String(ans - 1), String(ans + 2)],
        'Passage par 10 : décompose ' + a + ' en 10 et ' + (a - 10) + '，10 − 9 = 1，1 + ' + (a - 10) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 十幾減 8 或減 7（破十法）
      var b = H.pick([7, 8]), a = H.ri(11, 16), ans = a - b;
      return H.mkQ(1, 'Calcule : ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(ans + 2)],
        'Passage par 10 : 10 - ' + b + ' = ' + (10 - b) + ', puis ajoute le chiffre des unités ' + (a - 10) + ' pour obtenir ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 十幾減 6 或減 5（退位減）
      var b = H.pick([5, 6]), a = H.ri(11, 14), ans = a - b;
      return H.mkQ(1, 'Calcule : ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(a + b)],
        a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 不進位加法（如 12 ＋ 5）
      var a = H.ri(11, 15), b = H.ri(2, 18 - a), ans = a + b;
      return H.mkQ(1, 'Calcule : ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(a - b)],
        'Additionne les unités : ' + (a - 10) + ' + ' + b + ' = ' + (ans - 10) + ', ajoute 10 pour obtenir ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 不退位減法（如 17 － 4）
      var a = H.ri(14, 18), b = H.ri(2, a - 11), ans = a - b;
      return H.mkQ(1, 'Calcule : ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(a - 10 - b)],
        'Soustrais les unités et garde 1 dizaine : ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 連加（先湊 10 再加第三數）
      var a = H.ri(3, 8), c = 10 - a, b = H.ri(4, 8), ans = 10 + b;
      return H.mkQ(1, 'Calcule : ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Calcule d\'abord ' + a + ' + ' + c + ' = 10, puis ajoute ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 連減（先減至 10 再減）
      var a = H.ri(13, 18), b = a - 10, c = H.ri(3, 7), ans = 10 - c;
      return H.mkQ(1, 'Calcule : ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 1), String(ans + 2), String(10 + c)],
        'Calcule d\'abord ' + a + ' − ' + b + ' = 10, puis calcule 10 - ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 湊十法步驟填空
      var b = H.ri(4, 8);
      return H.mkQ(1, 'Pour calculer 8 + ' + b + ' par passage à la dizaine, en quels deux nombres faut-il d\'abord décomposer ' + b + ' pour que 8 atteigne 10 ?',
        '2 et ' + (b - 2), ['1 et ' + (b - 1), '3 et ' + (b - 3), '8 et ' + b],
        'Il faut ajouter 2 à 8 pour faire 10, donc on décompose ' + b + ' en 2 et ' + (b - 2) + '。', { mode: 'mc' });
    },
    function () { // T11 購物合共（生活應用）
      var a = H.ri(6, 9), b = H.ri(5, 8), tot = a + b;
      return H.mkQ(1, H.pick(H.NAMES) + ' avait ' + a + ' bonbons. Sa maman lui en donne ' + b + ' de plus. Combien de bonbons a-t-elle maintenant ?',
        tot + ' points', [(tot - 1) + ' points', (tot + 1) + ' points', Math.abs(a - b) + ' points'],
        a + ' + ' + b + ' = ' + tot + ' points.', { mode: 'fill' });
    },
    function () { // T12 吃去後剩下（生活應用）
      var a = H.ri(13, 17), b = H.ri(6, 9), rem = a - b;
      return H.mkQ(1, 'Sur l\'assiette, il y a ' + a + ' biscuits. Le petit chien en mange en cachette ' + b + ' . Combien de biscuits reste-t-il sur l\'assiette ?',
        rem + ' biscuits', [(rem + 1) + ' biscuits', (rem - 1) + ' biscuits', (a + b) + ' biscuits'],
        a + ' − ' + b + ' = ' + rem + ' biscuits.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 求未知加數（8 ＋ □ ＝ 15）
      var a = H.ri(6, 9), x = H.ri(5, 9), tot = a + x;
      return H.mkQ(2, 'Complète : ' + a + ' + □ = ' + tot + '. Quel nombre faut-il écrire dans la case □ ?',
        String(x), [String(x + 1), String(x - 1), String(tot + a)],
        '□ = ' + tot + ' − ' + a + ' = ' + x + '。', { mode: 'fill', trap: 'Trouver un terme manquant par soustraction' });
    },
    function () { // T14 [陷阱] 求未知減數（15 － □ ＝ 7）
      var x = H.ri(5, 9), b = H.ri(4, 8), a = x + b;
      return H.mkQ(2, 'Complète : ' + a + ' − □ = ' + b + '. Quel nombre faut-il écrire dans la case □ ? (Attention à ne pas additionner par erreur !)',
        String(x), [String(a + b), String(x + 1), String(x - 1)],
        'Terme à soustraire = ' + a + ' − ' + b + ' = ' + x + '。', { mode: 'fill', trap: 'Addition par erreur pour trouver le terme soustrait' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 5，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(13, 17), diff = H.ri(5, 8), b = a - diff;
      return H.mkQ(2, p[0] + ' Il y a ' + a + ' autocollants ; par rapport à ' + p[1] + ', il y en a « plus » : ' + diff + ' autocollants. ' + p[1] + ' a combien d\'autocollants ?',
        b + ' autocollants', [(a + diff) + ' autocollants', (b + 1) + ' autocollants', (b - 1) + ' autocollants'],
        p[0] + ' en a plus, donc ' + p[1] + ' en a moins : ' + a + ' − ' + diff + ' = ' + b + ' autocollants (attention : ne pas additionner en voyant « plus » !).',
        { mode: 'fill', trap: 'Comparaison inversée : soustraire face à « plus »' });
    },
    function () { // T16 [陷阱] 逆向比較（「甲比乙少 6，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(6, 9), diff = H.ri(5, 8), b = a + diff;
      return H.mkQ(2, p[0] + ' Il y a ' + a + ' crayons de couleur ; par rapport à ' + p[1] + ', il y en a « moins » : ' + diff + ' crayons. ' + p[1] + ' a combien de crayons de couleur ?',
        b + ' crayons', [Math.abs(a - diff) + ' crayons', (b - 1) + ' crayons', (b + 1) + ' crayons'],
        p[0] + ' en a moins, donc ' + p[1] + ' en a plus : ' + a + ' + ' + diff + ' = ' + b + ' crayons (attention : ne pas soustraire en voyant « moins » !).',
        { mode: 'fill', trap: 'Comparaison inversée : additionner face à « moins »' });
    },
    function () { // T17 [陷阱] 多餘資訊干擾（水果混入玩具）
      var a = H.ri(6, 9), b = H.ri(5, 8), c = H.ri(4, 7), tot = a + b;
      return H.mkQ(2, 'Sur la table, il y a ' + a + ' pommes, ' + b + ' oranges et ' + c + ' petites voitures. Combien de 【FRUITS】 y a-t-il en tout sur la table ?',
        tot + ' pommes', [(tot + c) + ' pommes', (a + c) + ' pommes', (b + c) + ' pommes'],
        'Les petites voitures ne sont pas des fruits ! Il y a en tout ' + a + ' + ' + b + ' = ' + tot + ' pommes.',
        { mode: 'fill', trap: 'Information superflue (distracteur)' });
    },
    function () { // T18 [陷阱] 兩邊等式平衡（8 ＋ 7 ＝ 9 ＋ □）
      var a = 8, b = H.ri(5, 8), sum = a + b, c = 9, x = sum - c;
      return H.mkQ(2, 'Égalise les deux côtés : ' + a + ' + ' + b + ' = ' + c + ' + □. Quel nombre faut-il écrire dans la case □ ?',
        String(x), [String(sum), String(x + 1), String(x - 1)],
        'Côté gauche = ' + sum + ', côté droit ' + c + ' + □ = ' + sum + ' → □ = ' + x + ' (ne mets surtout pas la somme ' + sum + ' directement dans □ !).',
        { mode: 'fill', trap: 'Équilibre d\'égalité : copier la somme de gauche directement à droite' });
    },
    function () { // T19 [高階] 巴士上落客加減混合（列式應用題）
      var start = H.ri(12, 16), off = H.ri(5, 8), on = H.ri(4, 7), ans = start - off + on;
      return H.mkQ(3, '(Problème) Il y avait ' + start + ' élèves dans le bus scolaire. À l\'arrêt, ' + off + ' descendent et ' + on + ' montent. Combien d\'élèves y a-t-il maintenant dans le bus scolaire ?',
        ans + ' enfants', [(start - off) + ' enfants', (start + off + on) + ' enfants', (ans + 1) + ' enfants'],
        start + ' − ' + off + ' + ' + on + ' = ' + (start - off) + ' + ' + on + ' = ' + ans + ' élèves.',
        { mode: 'word', trap: 'Problème en deux étapes (soustraction puis addition)' });
    },
    function () { // T20 [高階] 倒推原來有多少顆糖
      var eaten = H.ri(6, 9), left = H.ri(5, 8), orig = eaten + left;
      return H.mkQ(3, '(Défi) Léo a mangé ' + eaten + ' fraises, et il en reste encore ' + left + ' sur l\'assiette. Combien de fraises y avait-il 【AU DÉPART】 sur l\'assiette ?',
        orig + ' points', [Math.abs(eaten - left) + ' points', (orig - 1) + ' points', (orig + 1) + ' points'],
        'Additionne celles qui ont été mangées et celles qui restent : ' + eaten + ' + ' + left + ' = ' + orig + ' fraises (attention : « mangé » ne veut pas dire qu\'il faut soustraire !).',
        { mode: 'word', trap: 'Retrouver la quantité initiale (additionner malgré « mangé »)' });
    }
  ];

  // =========================================================================
  // 04. MATH-P1-04-ZERO：0 的認識（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-04-ZERO'] = [
    function () { // T01 0 表示「沒有」
      return H.mkQ(1, 'Il y avait 5 biscuits sur une assiette et ils ont tous été mangés. Combien de biscuits reste-t-il sur l\'assiette maintenant ?',
        '0 biscuit', ['1 biscuit', '5 biscuits', '10 biscuits'],
        'Tout manger signifie qu\'il n\'y en a « plus aucun », ce qui s\'écrit avec le chiffre 0.', { mode: 'fill' });
    },
    function () { // T02 任何數加 0 不變
      var a = H.ri(6, 18);
      return H.mkQ(1, 'Calcule : ' + a + ' + 0 =',
        String(a), ['0', String(a + 1), String(a * 10)],
        'N\'importe quel nombre plus 0 est toujours égal au nombre de départ ' + a + '。', { mode: 'fill' });
    },
    function () { // T03 0 加任何數不變
      var a = H.ri(5, 17);
      return H.mkQ(1, 'Calcule : 0 + ' + a + ' =',
        String(a), ['0', '1', String(a - 1)],
        '0 + ' + a + ' = ' + a + '。', { mode: 'fill' });
    },
    function () { // T04 任何數減 0 不變
      var a = H.ri(6, 18);
      return H.mkQ(1, 'Calcule : ' + a + ' − 0 =',
        String(a), ['0', String(a - 1), String(a + 1)],
        'Soustraire 0 revient à ne rien enlever ; la réponse reste ' + a + '。', { mode: 'fill' });
    },
    function () { // T05 相同兩數相減得 0
      var a = H.ri(5, 19);
      return H.mkQ(1, 'Calcule : ' + a + ' − ' + a + ' =',
        '0', ['1', String(a), String(a + a)],
        'Quand on soustrait deux nombres identiques, la réponse est toujours 0.', { mode: 'fill' });
    },
    function () { // T06 0 在直尺上的意義（起點）
      return H.mkQ(1, 'Que représente la graduation « 0 » tout à gauche d\'une règle ?',
        'Le « point de départ » de la mesure', ['Cette règle est cassée', 'La longueur est de 10 centimètres', 'Un endroit qu\'on n\'a pas besoin d\'aligner'],
        'En plus de signifier « rien », le 0 sur une règle indique le « point de départ » de la mesure.', { mode: 'mc' });
    },
    function () { // T07 0 比所有正整數小
      return H.mkQ(1, 'Parmi les quatre nombres « 0, 3, 1, 5 », lequel est 【le plus petit】 ?',
        '0', ['1', '3', '5'],
        '0 est plus petit que 1, donc 0 est le plus petit.', { mode: 'mc' });
    },
    function () { // T08 0 ＋ 0 與 0 － 0
      return H.mkQ(1, 'Calcule : 0 + 0 - 0 =',
        '0', ['1', '2', '3'],
        '0 plus 0 moins 0 donne toujours 0.', { mode: 'fill' });
    },
    function () { // T09 數線上 0 的後一個整數是 1
      return H.mkQ(1, 'Complète dans l\'ordre croissant : 0, □, 2, 3, 4. Quel nombre faut-il écrire dans la case □ ?',
        '1', ['0', '5', '10'],
        'Le nombre qui suit 0 est 1.', { mode: 'fill' });
    },
    function () { // T10 10 與 20 中「0」的作用（佔位！）
      return H.mkQ(1, 'Dans le nombre « 20 », à quoi sert le « 0 » des unités ?',
        'Il indique qu\'il n\'y a pas d\'unités et garde la place des unités (si on l\'enlève, cela devient 2 !)',
        ['Il ne sert à rien, on peut l\'enlever', 'Il signifie qu\'il y a 20 unités', 'Il indique qu\'il en manque 1'],
        'Le 0 des unités sert à garder la place, afin que le 2 reste au rang des dizaines et représente 20.', { mode: 'mc' });
    },
    function () { // T11 0 是雙數！
      return H.mkQ(1, 'En mathématiques, le nombre « 0 » est-il pair ou impair ?',
        'Nombre pair', ['Nombre impair', 'À la fois pair et impair', 'Un nombre plus grand que 1'],
        '0 est divisible par 2 et est séparé de 2 par un écart de 2, tout comme 2, 4 et 6 : 0 est donc un nombre pair !', { mode: 'mc' });
    },
    function () { // T12 兩個相同數相減情境（付剛剛好錢，找回 0 元）
      var p = H.ri(8, 18);
      return H.mkQ(1, 'Un stylo coûte ' + p + ' €, et Léo paie exactement ' + p + ' €. Combien de monnaie le vendeur doit-il lui rendre ?',
        '0 €', ['1 €', p + ' €', '10 €'],
        p + ' − ' + p + ' = 0 €.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 填括號使等式得 0（a － □ ＝ 0）
      var a = H.ri(7, 16);
      return H.mkQ(2, 'Complète : ' + a + ' - □ = 0. Quel nombre faut-il écrire dans la case □ ?',
        String(a), ['0', '1', String(a - 1)],
        'On obtient 0 en soustrayant le même nombre : ' + a + ' − ' + a + ' = 0 (attention à ne pas écrire 0 par erreur !).',
        { mode: 'fill', trap: 'Écrire 0 par erreur dans a - □ = 0' });
    },
    function () { // T14 [陷阱] 填括號（a － □ ＝ a）
      var a = H.ri(6, 15);
      return H.mkQ(2, 'Complète : ' + a + ' − □ = ' + a + '. Quel nombre faut-il écrire dans la case □ ?',
        '0', [String(a), '1', String(a - 1)],
        'La valeur ne change pas quand on soustrait 0 : ' + a + ' − 0 = ' + a + '。',
        { mode: 'fill', trap: 'Écrire a par erreur dans a - □ = a' });
    },
    function () { // T15 [陷阱] 「0」的溫度計意義（0°C 是冰點，不是沒有溫度！）
      return H.mkQ(2, 'En hiver, le thermomètre d\'une montagne enneigée affiche « 0°C ». Qu\'est-ce que cela signifie ?',
        'La température atteint exactement le point de congélation de l\'eau (il fait très froid)',
        ['Il n\'y a aucune température', 'Il fait très chaud', 'Le thermomètre est cassé'],
        'Sur un thermomètre, 0°C est le point de congélation (un repère), pas « l\'absence de température » !',
        { mode: 'mc', trap: '0°C sur un thermomètre est un repère, pas « rien »' });
    },
    function () { // T16 [陷阱] 比較「9 － 9」與「0 ＋ 1」
      return H.mkQ(2, 'Compare « 9 - 9 » et « 0 + 1 ». Quel calcul donne la plus grande réponse ?',
        '0 + 1 est plus grand', ['9 - 9 est plus grand', 'Les deux sont égaux', 'Les deux valent 0'],
        '9 - 9 = 0 et 0 + 1 = 1, donc 0 + 1 est plus grand.',
        { mode: 'mc', trap: 'Comparer les résultats de calculs avec 0' });
    },
    function () { // T17 [陷阱] 連減至 0（12 － 5 － □ ＝ 0）
      var a = H.ri(11, 16), b = H.ri(4, 7), c = a - b;
      return H.mkQ(2, 'Complète : ' + a + ' − ' + b + ' - □ = 0. Quel nombre faut-il écrire dans la case □ ?',
        String(c), ['0', String(b), String(a)],
        a + ' − ' + b + ' = ' + c + ', puis soustrais ' + c + ' pour obtenir exactement 0 !',
        { mode: 'fill', trap: 'Soustractions successives jusqu\'à 0 : erreur fréquente d\'écrire 0' });
    },
    function () { // T18 [陷阱] 0 至 10 之間共有幾個數？（包含 0 和 10 是 11 個數！）
      return H.mkQ(2, 'En comptant de « 0 » à « 10 » (0 et 10 compris), combien de nombres entiers compte-t-on en tout ?',
        '11 nombres', ['10', '9 nombres', '12 nombres'],
        '0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 : comme il y a le 0 en plus, cela fait 11 nombres en tout !',
        { mode: 'fill', trap: 'Compter de 0 à 10 en oubliant le 0' });
    },
    function () { // T19 [高階] 數字卡 0、3、5 組兩位數（0 不能放十位！）
      return H.mkQ(3, '(Question de réflexion) Avec les cartes chiffres « 0 » et « 6 », quel est le seul nombre à deux chiffres que l\'on peut former ? Pourquoi ne peut-on pas écrire « 06 » ?',
        'On ne peut former que 60, car le chiffre des dizaines (le premier chiffre) d\'un nombre à deux chiffres ne peut pas être 0',
        ['On peut former deux nombres à deux chiffres : 60 et 06', 'On ne peut former que 06', 'On ne peut former aucun nombre à deux chiffres'],
        '« 06 », qui commence par 0, est en fait le nombre à un chiffre 6, et non un nombre à deux chiffres. On ne peut donc former que 60 !',
        { mode: 'mc', trap: 'Pas de 0 aux dizaines d\'un nombre à deux chiffres' });
    },
    function () { // T20 [高階] 三籃球全部移走餘 0 計算
      var a = 7, b = 8, tot = a + b;
      return H.mkQ(3, '(Problème) Il y avait au départ ' + a + ' balles rouges et ' + b + ' balles jaunes dans la caisse. Le professeur de sport prend toutes les balles pour son cours, puis remet 0 balle. Combien de balles reste-t-il dans la caisse à la fin ? Combien de balles le professeur a-t-il prises en tout ?',
        'Reste 0, il en a pris ' + tot + ' pommes', ['Reste ' + tot + ' balles, il en a pris 0', 'Reste 0, il en a pris ' + a + ' pommes', 'Reste 1, il en a pris ' + (tot - 1) + ' pommes'],
        'Nombre total de balles = ' + a + ' + ' + b + ' = ' + tot + ' balles, toutes prises, il en reste donc 0.',
        { mode: 'mc', trap: 'Double question : nombre restant et total pris' });
    }
  ];

  // =========================================================================
  // 05. MATH-P1-05-NUM100：100 以內的數（20 種題型，附 2 柱算柱 SVG！）
  // =========================================================================
  B.P1['MATH-P1-05-NUM100'] = [
    function () { // T01 看兩柱算柱寫兩位數（附 SVG）
      var t = H.ri(2, 8), u = H.ri(0, 7), num = t * 10 + u;
      return H.mkQ(1, 'Observe les perles sur le boulier ci-contre et écris le nombre à deux chiffres représenté :',
        String(num), [String(u * 10 + t), String(num + 10), String(num - 1)],
        'Dizaines : ' + t + ' perle(s), unités : ' + u + ' perle(s), ce qui représente ' + num + '。',
        { mode: 'fill', svg: H.SVG1.abacus2(t, u) });
    },
    function () { // T02 幾個十和幾個一合成兩位數
      var t = H.ri(3, 9), u = H.ri(1, 9), num = t * 10 + u;
      return H.mkQ(1, t + ' dizaine(s) et ' + u + ' unités ensemble ?',
        String(num), [String(u * 10 + t), String(t + u), String(num + 10)],
        (t * 10) + ' + ' + u + ' = ' + num + '。', { mode: 'fill' });
    },
    function () { // T03 指出十位和個位數字
      var t = H.ri(2, 9), u = (t % 9) + 1, num = t * 10 + u;
      return H.mkQ(1, 'Dans le nombre à deux chiffres « ' + num + ' », quels sont respectivement le chiffre des dizaines et le chiffre des unités ?',
        'Le chiffre des dizaines est ' + t + ', et celui des unités est ' + u, ['Le chiffre des dizaines est ' + u + ', et celui des unités est ' + t, 'Le chiffre des dizaines est ' + (t * 10) + ', et celui des unités est ' + u, 'Le chiffre des dizaines est 1, et celui des unités est ' + u],
        'À gauche se trouvent les dizaines (' + t + '), et à droite les unités (' + u + ')。', { mode: 'mc' });
    },
    function () { // T04 指出十位數字所代表的數值
      var t = H.ri(3, 9), u = (t % 9) + 1, num = t * 10 + u;
      return H.mkQ(1, 'Parmi les quatre nombres « ' + num + ' », quelle est la valeur représentée par le chiffre « ' + t + ' » ?',
        String(t * 10), [String(t), String(u), String(t * 100)],
        t + ' est aux dizaines et représente ' + t + ' dizaine(s), soit ' + (t * 10) + '。', { mode: 'fill' });
    },
    function () { // T05 十個十個順數（每 10 一數）
      var start = H.pick([20, 30, 40, 50]);
      return H.mkQ(1, 'Compter de 10 en 10 : ' + start + ', ' + (start + 10) + ', ' + (start + 20) + ', □ ; quel nombre doit remplacer □ ?',
        String(start + 30), [String(start + 21), String(start + 25), String(start + 40)],
        'Ajouter 10 à chaque fois : ' + (start + 20) + ' + 10 = ' + (start + 30) + '。', { mode: 'fill' });
    },
    function () { // T06 五個五個順數（每 5 一數）
      var start = H.pick([25, 35, 45, 55, 65]);
      return H.mkQ(1, 'Compter de 5 en 5 : ' + start + ', ' + (start + 5) + ', ' + (start + 10) + ', □ ; quel nombre doit remplacer □ ?',
        String(start + 15), [String(start + 11), String(start + 20), String(start + 12)],
        'Ajouter 5 à chaque fois : ' + (start + 10) + ' + 5 = ' + (start + 15) + '。', { mode: 'fill' });
    },
    function () { // T07 10 個十等於 100
      return H.mkQ(1, 'Combien font 10 « dizaines » ensemble ?',
        '100', ['10', '20', '1 000'],
        '10 dizaines = 100.', { mode: 'fill' });
    },
    function () { // T08 比較兩位數大小
      var a = H.ri(3, 7) * 10 + 9, b = a + 2; // 如 49 vs 51
      return H.mkQ(1, 'Compare « ' + a + ' » et « ' + b + ' » : quel nombre est le plus grand ?',
        String(b), [String(a), 'Ils sont égaux', 'Impossible de comparer'],
        'On compare d\'abord les dizaines : ' + Math.floor(b / 10) + ' ＞ ' + Math.floor(a / 10) + ', donc ' + b + ' est plus grand (ne regarde pas seulement le 9 des unités !).', { mode: 'mc' });
    },
    function () { // T09 99 加 1 等於 100
      return H.mkQ(1, 'Quel est le nombre qui suit juste après « 99 » ?',
        '100', ['98', '90', '101'],
        '99 + 1 = 100 (le plus petit nombre à trois chiffres).', { mode: 'fill' });
    },
    function () { // T10 100 以內辨認單雙數
      var odd = H.ri(21, 48) * 2 + 1;
      return H.mkQ(1, 'Lequel des nombres suivants est un « nombre impair » ?',
        String(odd), [String(odd - 1), String(odd + 1), String(odd + 3)],
        'Un nombre dont le chiffre des unités est 1, 3, 5, 7 ou 9 est impair, donc ' + odd + ' est un nombre impair.', { mode: 'mc' });
    },
    function () { // T11 中國數字讀寫（如 68 → 六十八）
      var pack = H.pick([['47', 'quarante-sept', 'soixante-quatorze', 'quatre-sept', 'quatre cent sept'], ['80', 'quatre-vingts', 'zéro-huit', 'huit-zéro', 'huit cents'], ['93', 'quatre-vingt-treize', 'trente-neuf', 'neuf-trois', 'neuf cent trois']]);
      return H.mkQ(1, 'Écris « ' + pack[0] + ' » s\'écrit en lettres :',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[0] + ' se lit « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T12 最大兩位數與最小兩位數
      return H.mkQ(1, 'Quels sont respectivement « le plus grand nombre à deux chiffres » et « le plus petit nombre à deux chiffres » ?',
        '99 et 10', ['100 et 10', '99 et 11', '98 et 10'],
        'Le plus petit nombre à deux chiffres est 10, et le plus grand est 99.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 倒數跨十位（如 60 前面一個數是 59，不是 50！）
      var tens = H.ri(4, 9) * 10;
      return H.mkQ(2, 'Quels sont les deux nombres voisins qui précèdent et suivent immédiatement « ' + tens + ' » : quel est le nombre entier juste [avant] ? (Attention au changement de dizaine !)',
        String(tens - 1), [String(tens - 10), String(tens + 1), String(tens - 2)],
        tens + ' − 1 = ' + (tens - 1) + ' (Ne réponds pas par erreur ' + (tens - 10) + '!)。',
        { mode: 'fill', trap: 'Enlever 10 par erreur au nombre avant une dizaine entière' });
    },
    function () { // T14 [陷阱] 兩個數字交換位置（如 37 和 73 比較）
      var a = H.ri(2, 5), b = H.ri(6, 9);
      return H.mkQ(2, 'Avec les cartes chiffres « ' + a + ' » et « ' + b + ' », de combien « le plus grand nombre à deux chiffres » formé est-il plus grand que « le plus petit nombre à deux chiffres » ?',
        String((b * 10 + a) - (a * 10 + b)),
        [String(b * 10 + a), String(a * 10 + b), String(b - a)],
        'Le plus grand est ' + (b * 10 + a) + ', le plus petit est ' + (a * 10 + b) + ', et la différence est de ' + ((b * 10 + a) - (a * 10 + b)) + '。',
        { mode: 'fill', trap: 'Former le plus grand et le plus petit nombre à 2 chiffres puis calculer leur différence' });
    },
    function () { // T15 [陷阱] 數字 66 中兩個 6 代表的意思完全不同！
      var d = H.ri(3, 8);
      return H.mkQ(2, 'Dans le nombre à deux chiffres « ' + d + '' + d + ' », de combien la valeur du « ' + d + ' » de gauche est-elle plus grande que celle du « ' + d + ' » de droite ?',
        String(d * 10 - d), ['0', String(d * 10), String(d)],
        'Le ' + d + ' de gauche est aux dizaines et représente ' + (d * 10) + ', et le ' + d + ' de droite est aux unités et représente ' + d + ', il est plus grand de ' + (d * 10) + ' − ' + d + ' = ' + (d * 10 - d) + '!',
        { mode: 'fill', trap: 'Un même chiffre a une valeur différente aux dizaines et aux unités' });
    },
    function () { // T16 [陷阱] 算柱用 5 粒算珠表示兩位數（附算柱思考）
      return H.mkQ(2, 'Sur les deux tiges (dizaines et unités) d\'un boulier, en plaçant toutes les [5 perles], quel est « le plus petit nombre à deux chiffres » que l\'on peut représenter ?',
        '14', ['50', '05', '23'],
        'Un nombre à deux chiffres doit avoir au moins 1 perle aux dizaines ; on place les 4 restantes aux unités, ce qui donne le plus petit nombre à deux chiffres : 14 (05 n\'est pas un nombre à deux chiffres !).',
        { mode: 'fill', trap: 'Sur un boulier, garder au moins 1 perle aux dizaines pour le plus petit nombre à 2 chiffres' });
    },
    function () { // T17 [陷阱] 估計整十數（最接近 70 的數是哪一個？）
      return H.mkQ(2, 'Lequel des nombres suivants est [le plus proche de 70] ?',
        '68', ['62', '75', '80'],
        'L\'écart entre 68 et 70 n\'est que de 2 (plus proche que 75 avec un écart de 5, ou 62 avec un écart de 8 !).',
        { mode: 'mc', trap: 'Pour trouver le nombre le plus proche, il faut calculer l\'écart absolu' });
    },
    function () { // T18 [陷阱] 四個數由小至大排列（全對才給分）
      return H.mkQ(2, 'Range « 58, 85, 50, 80 » [du plus petit au plus grand] (tout doit être juste pour avoir le point) :',
        '50 ＜ 58 ＜ 80 ＜ 85', ['50 ＜ 80 ＜ 58 ＜ 85', '85 ＞ 80 ＞ 58 ＞ 50', '58 ＜ 50 ＜ 80 ＜ 85'],
        'On compare d\'abord les dizaines puis les unités : 50 < 58 < 80 < 85.',
        { mode: 'mc', trap: 'Ordonner des nombres à deux chiffres aux chiffres inversés' });
    },
    function () { // T19 [高階] 百數表規律（正下方一格加 10、正右方加 1！）
      var n = H.ri(23, 66);
      return H.mkQ(3, '(Question de réflexion) Sur une « grille des nombres de 1 à 100 » de 10 nombres par ligne, le nombre ' + n + ' a juste en dessous de lui la case ' + (n + 10) + '. Quel nombre se trouve dans la case en diagonale « en bas à droite » de ' + n + ' ?',
        String(n + 11), [String(n + 10), String(n + 1), String(n + 9)],
        'Descendre d\'1 case ajoute 10 (' + (n + 10) + '), puis aller d\'1 case à droite ajoute 1, ce qui donne ' + (n + 11) + '!',
        { mode: 'fill', trap: 'Grille de 100 : descendre ajoute 10, aller à droite ajoute 1' });
    },
    function () { // T20 [高階] 個位比十位大 3 的最大兩位數
      return H.mkQ(3, '(Question de réflexion) Dans un nombre à deux chiffres, « le chiffre des unités est plus grand de 3 que celui des dizaines ». Quel est le [plus grand] nombre à deux chiffres qui respecte cette condition ?',
        '69', ['96', '58', '79'],
        'Le chiffre des unités peut être au maximum 9, donc le chiffre des dizaines = 9 - 3 = 6. Le plus grand nombre est donc 69 (pour 96, ce sont les dizaines qui dépassent les unités de 3, c\'est l\'inverse !).',
        { mode: 'mc', trap: 'Unités = dizaines + 3 : ne pas inverser en écrivant 96' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['fr'];
  B.P1 = B.P1 || {};

  // =========================================================================
  // 06. MATH-P1-06-ADD2D：兩位數加法（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-06-ADD2D'] = [
    function () { // T01 兩位數加兩位數（不進位）
      var t1 = H.ri(2, 5), u1 = H.ri(1, 4), t2 = H.ri(1, 3), u2 = H.ri(1, 4);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Calcule : ' + a + ' + ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 1), String(ans + 1)],
        'On additionne les unités avec les unités, et les dizaines avec les dizaines : ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數加一位數（不進位）
      var t = H.ri(3, 8), u = H.ri(1, 4), b = H.ri(2, 5), a = t * 10 + u, ans = a + b;
      return H.mkQ(1, 'Calcule : ' + a + ' + ' + b + ' =',
        String(ans), [String(a + b * 10), String(ans + 1), String(ans - 1)],
        'On aligne les unités pour les additionner : ' + a + ' + ' + b + ' = ' + ans + ' (ne pas ajouter aux dizaines !).', { mode: 'fill' });
    },
    function () { // T03 兩位數加整十數
      var a = H.ri(23, 58), b = H.ri(2, 4) * 10, ans = a + b;
      return H.mkQ(1, 'Calcule : ' + a + ' + ' + b + ' =',
        String(ans), [String(a + b / 10), String(ans + 10), String(ans - 10)],
        'On additionne seulement les dizaines, les unités ne changent pas : ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數加一位數（滿十進一）
      var t = H.ri(2, 7), u = H.ri(5, 9), b = H.ri(6, 9), a = t * 10 + u, ans = a + b;
      return H.mkQ(1, 'Calcule : ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 1), String(ans - 1)],
        'Unités : ' + u + ' + ' + b + ' = ' + (u + b) + ' (retenue de 1 aux dizaines dès qu\'on atteint 10), ce qui donne ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 兩位數加兩位數（滿十進一）
      var t1 = H.ri(2, 5), u1 = H.ri(6, 9), t2 = H.ri(1, 3), u2 = H.ri(5, 8);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Calcule : ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Les unités atteignent 10, on retient 1 aux dizaines : ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 相加剛好等於整十（如 36 ＋ 24 ＝ 60）
      var u1 = H.ri(2, 8), u2 = 10 - u1, t1 = H.ri(2, 5), t2 = H.ri(1, 3);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Calcule : ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Unités : ' + u1 + ' + ' + u2 + ' = 10, on écrit 0 aux unités et on retient 1 aux dizaines, ce qui donne ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 加法交換律（a ＋ b ＝ b ＋ a）
      var a = H.ri(24, 48), b = H.ri(15, 39);
      return H.mkQ(1, 'Sans calculer, « ' + a + ' + ' + b + ' » donne le même résultat que laquelle des expressions suivantes ?',
        b + ' + ' + a, [a + ' − ' + b, (a + 1) + ' + ' + (b + 1), b + ' − ' + a],
        'Commutativité de l\'addition : si on échange l\'ordre des deux termes, la somme ne change pas.', { mode: 'mc' });
    },
    function () { // T08 三個數連加（兩個先湊整十）
      var a = H.ri(14, 28), c = 40 - a, b = H.ri(15, 35), ans = 40 + b;
      return H.mkQ(1, 'Calcule : ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'On complète d\'abord à la dizaine : ' + a + ' + ' + c + ' = 40, puis on ajoute ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物合計生活題
      var p1 = H.ri(26, 48), p2 = H.ri(18, 37), tot = p1 + p2;
      return H.mkQ(1, 'Un livre coûte ' + p1 + ' €, et une trousse coûte ' + p2 + ' €. Combien coûtent-ils en tout ?',
        tot + ' €', [(tot - 10) + ' €', Math.abs(p1 - p2) + ' €', (tot + 10) + ' €'],
        p1 + ' + ' + p2 + ' = ' + tot + ' €.', { mode: 'fill' });
    },
    function () { // T10 兩班合共人數
      var c1 = H.ri(26, 35), c2 = H.ri(26, 35), tot = c1 + c2;
      return H.mkQ(1, 'La classe 1A compte ' + c1 + ' élèves, et la classe 1B compte ' + c2 + ' élèves. Combien d\'élèves y a-t-il dans les deux classes en tout ?',
        tot + ' enfants', [(tot - 10) + ' enfants', (tot + 10) + ' enfants', (tot - 1) + ' enfants'],
        c1 + ' + ' + c2 + ' = ' + tot + ' élèves.', { mode: 'fill' });
    },
    function () { // T11 兩個相同兩位數相加
      var a = H.ri(16, 44), ans = a + a;
      return H.mkQ(1, 'Une boîte contient ' + a + ' biscuits. Si on achète 2 boîtes, combien de biscuits a-t-on en tout ?',
        ans + ' biscuits', [(a + 2) + ' biscuits', (ans - 10) + ' biscuits', (ans + 2) + ' biscuits'],
        a + ' + ' + a + ' = ' + ans + ' biscuits.', { mode: 'fill' });
    },
    function () { // T12 相加滿 100
      var a = H.ri(34, 68), b = 100 - a;
      return H.mkQ(1, 'Calcule : ' + a + ' + ' + b + ' =',
        '100', ['90', '99', '110'],
        'Il y a une retenue aux unités puis aux dizaines, ce qui donne exactement 100.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 直式數位沒對齊錯誤辨析（45 ＋ 3 ≠ 75！）
      var a = H.ri(32, 65), b = H.ri(2, 4), ans = a + b, wrong = a + b * 10;
      return H.mkQ(2, 'Léo a calculé « ' + a + ' + ' + b + ' » et s\'est trompé en calculant « ' + wrong + ' », car il a ajouté ' + b + ' aux dizaines par erreur ! Quelle est la bonne réponse ?',
        String(ans), [String(wrong), String(ans + 10), String(ans - 1)],
        b + ' est un chiffre des unités qui s\'aligne avec les unités, ' + a + ' + ' + b + ' = ' + ans + '!',
        { mode: 'fill', trap: 'Aligner par erreur un nombre à 1 chiffre avec les dizaines lors de l\'addition' });
    },
    function () { // T14 [陷阱] 進位加法漏加進上來的 1！
      var t1 = H.ri(2, 5), u1 = H.ri(7, 9), t2 = H.ri(1, 3), u2 = H.ri(6, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(2, 'Calcule : ' + a + ' + ' + b + ' = (attention, il faut ajouter aux dizaines la retenue de 1 venant des unités !)',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Unités : ' + u1 + ' + ' + u2 + ' = ' + (u1 + u2) + ' et on retient 1 ; aux dizaines : ' + t1 + ' + ' + t2 + ' + 1 = ' + (t1 + t2 + 1) + ', ce qui donne ' + ans + '。',
        { mode: 'fill', trap: 'Oubli d\'ajouter la retenue de 1 aux dizaines' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙少 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(28, 46), diff = H.ri(15, 28), b = a + diff;
      return H.mkQ(2, p[0] + ' Il y a ' + a + ' autocollants étoiles ; par rapport à ' + p[1] + ', il y en a « moins » : ' + diff + ' points. ' + p[1] + ' en a combien ?',
        b + ' points', [(a - diff) + ' points', (b - 10) + ' points', (b + 10) + ' points'],
        p[0] + ' en a moins, donc ' + p[1] + ' en a plus, on utilise l\'addition : ' + a + ' + ' + diff + ' = ' + b + ' (attention : ne pas soustraire dès qu\'on voit « moins » !).',
        { mode: 'fill', trap: 'Comparaison inversée : additionner face à « moins »' });
    },
    function () { // T16 [陷阱] 倒推原有數（用去／送出後剩下，問原來！）
      var out = H.ri(18, 36), left = H.ri(25, 48), orig = out + left;
      return H.mkQ(2, 'Un fleuriste a vendu ' + out + ' tournesols, et il lui en reste ' + left + ' . Combien de tournesols le fleuriste avait-il [au départ] ?',
        orig + ' tournesols', [Math.abs(left - out) + ' tournesols', (orig - 10) + ' tournesols', (orig + 10) + ' tournesols'],
        'Additionne ceux qui ont été vendus et ceux qui restent : ' + out + ' + ' + left + ' = ' + orig + ' tournesols !',
        { mode: 'fill', trap: 'Soustraction par erreur au mot « vendu » (additionner pour trouver le nombre initial)' });
    },
    function () { // T17 [陷阱] 找未知被減數（□ － a ＝ b）
      var a = H.ri(18, 35), b = H.ri(26, 48), x = a + b;
      return H.mkQ(2, 'Complète : □ - ' + a + ' = ' + b + '. Quel nombre faut-il écrire dans la case □ ?',
        String(x), [String(Math.abs(b - a)), String(x - 10), String(x + 10)],
        'Nombre de départ = différence + nombre retranché = ' + b + ' + ' + a + ' = ' + x + '。',
        { mode: 'fill', trap: 'Additionner pour trouver le nombre de départ' });
    },
    function () { // T18 [陷阱] 隱藏數量「一打＝12」＋ 兩位數
      var a = H.ri(19, 45), tot = a + 12;
      return H.mkQ(2, 'Maman avait ' + a + ' œufs. Aujourd\'hui, elle achète « une douzaine » d\'œufs en plus. Combien d\'œufs a-t-elle maintenant ?',
        tot + ' œufs', [(a + 6) + ' œufs', (a + 10) + ' œufs', (tot - 10) + ' œufs'],
        'Une douzaine = 12 œufs ; ' + a + ' + 12 = ' + tot + ' œufs !',
        { mode: 'fill', trap: 'Quantité cachée (une douzaine = 12)' });
    },
    function () { // T19 [高階] 三樣物件連加購物（應用題）
      var a = H.ri(16, 28), b = H.ri(18, 29), c = H.ri(15, 26), tot = a + b + c;
      return H.mkQ(3, '(Problème) Lucas a acheté une boîte de crayons de cire à ' + a + ' €, un cahier de dessin à ' + b + ' € et une gomme à ' + c + ' €. Combien doit-il payer en tout ?',
        tot + ' €', [(a + b) + ' €', (tot - 10) + ' €', (tot + 10) + ' €'],
        a + ' + ' + b + ' + ' + c + ' = ' + (a + b) + ' + ' + c + ' = ' + tot + ' €.',
        { mode: 'word', trap: 'Addition de trois nombres à 2 chiffres avec plusieurs retenues' });
    },
    function () { // T20 [高階] 直式字謎填方格（3□ ＋ □7 ＝ 85）
      return H.mkQ(3, '(Défi) Dans l\'addition « 3★ + ▲7 = 85 » (où ★ et ▲ représentent chacun un chiffre), quelles sont les valeurs de ★ et ▲ ?',
        '★ = 8，▲ = 4', ['★ = 8，▲ = 5', '★ = 2，▲ = 5', '★ = 8，▲ = 3'],
        'Regarde les unités : ★ + 7 se termine par 5, donc ★ = 8 (8 + 7 = 15, je retiens 1). Regarde les dizaines : 3 + ▲ + 1 = 8 → ▲ = 4 (vérification : 38 + 47 = 85) !',
        { mode: 'mc', trap: 'Oubli de la retenue 1 aux dizaines dans une addition à trous' });
    }
  ];

  // =========================================================================
  // 07. MATH-P1-07-SUB2D：兩位數減法（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-07-SUB2D'] = [
    function () { // T01 兩位數減兩位數（不退位）
      var t1 = H.ri(5, 9), u1 = H.ri(5, 9), t2 = H.ri(1, t1 - 2), u2 = H.ri(1, u1 - 1);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      return H.mkQ(1, 'Calcule : ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 1)],
        'Unités moins unités, dizaines moins dizaines : ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數減一位數（不退位）
      var t = H.ri(3, 9), u = H.ri(6, 9), b = H.ri(2, u - 1), a = t * 10 + u, ans = a - b;
      return H.mkQ(1, 'Calcule : ' + a + ' − ' + b + ' =',
        String(ans), [String(a - b * 10 > 0 ? a - b * 10 : ans + 10), String(ans + 1), String(ans - 1)],
        'Soustrais les unités entre elles, les dizaines ne changent pas : ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 兩位數減整十數
      var a = H.ri(54, 98), b = H.ri(2, 4) * 10, ans = a - b;
      return H.mkQ(1, 'Calcule : ' + a + ' − ' + b + ' =',
        String(ans), [String(a - b / 10), String(ans + 10), String(ans - 10)],
        'Soustrais seulement les dizaines, garde les unités : ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數減一位數（退位拆十！）
      var t = H.ri(3, 8), u = H.ri(1, 4), b = H.ri(6, 9), a = t * 10 + u, ans = a - b;
      return H.mkQ(1, 'Calcule : ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(t * 10 + (b - u)), String(ans - 1)],
        'Unités insuffisantes : on emprunte 1 dizaine pour faire 10 : ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 兩位數減兩位數（退位拆十！）
      var t1 = H.ri(5, 9), u1 = H.ri(1, 4), t2 = H.ri(1, t1 - 2), u2 = H.ri(6, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      return H.mkQ(1, 'Calcule : ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String((t1 - t2) * 10 + (u2 - u1)), String(ans - 1)],
        'Les unités empruntent 1 dizaine et deviennent ' + (u1 + 10) + ' − ' + u2 + ' = ' + (u1 + 10 - u2) + ', et les dizaines diminuent de 1 pour devenir ' + (t1 - 1) + ' − ' + t2 + ' = ' + (t1 - 1 - t2) + ', ce qui donne ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 整十減一位數（如 50 － 7 ＝ 43）
      var t = H.ri(4, 9) * 10, b = H.ri(3, 9), ans = t - b;
      return H.mkQ(1, 'Calcule : ' + t + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(t - 10 + b), String(ans - 1)],
        'En empruntant 1 dizaine, on obtient 10 - ' + b + ' = ' + (10 - b) + ', les dizaines diminuent de 1, ce qui donne ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 整十減兩位數（如 70 － 28 ＝ 42）
      var t = H.ri(6, 9) * 10, b = H.ri(14, 48);
      if (b % 10 === 0) b += 4;
      var ans = t - b;
      return H.mkQ(1, 'Calcule : ' + t + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 2)],
        t + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 比較相差多少（誰比誰多幾）
      var a = H.ri(52, 84), b = H.ri(26, 48), diff = a - b;
      return H.mkQ(1, 'Il y a ' + a + ' ballons rouges et ' + b + ' ballons bleus. Combien de ballons rouges y a-t-il de plus que de ballons bleus ?',
        diff + ' pommes', [(a + b) + ' pommes', (diff + 10) + ' pommes', (diff - 10) + ' pommes'],
        a + ' − ' + b + ' = ' + diff + ' pommes.', { mode: 'fill' });
    },
    function () { // T09 購物找回（50 元買物）
      var p = H.ri(16, 38), change = 50 - p;
      return H.mkQ(1, 'Un livre d\'images coûte ' + p + ' €. Si on paie avec 50 €, combien doit-on rendre de monnaie ?',
        change + ' €', [(change + 10) + ' €', p + ' €', (change - 1) + ' €'],
        '50 − ' + p + ' = ' + change + ' €.', { mode: 'fill' });
    },
    function () { // T10 兩位數減兩位數得一位數（十位變 0 不寫！）
      var t = H.ri(4, 8), a = t * 10 + 3, b = (t - 1) * 10 + 8, ans = a - b;
      return H.mkQ(1, 'Calcule : ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans + 2), String(ans - 1)],
        'Après avoir retiré 1 aux dizaines, la différence est 0 et ne s\'écrit pas ; la réponse est le nombre à 1 chiffre ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 連減兩數
      var a = H.ri(65, 89), b = H.ri(15, 28), c = H.ri(14, 26), ans = a - b - c;
      return H.mkQ(1, 'Calcule : ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        a + ' − ' + b + ' = ' + (a - b) + ', puis soustrais ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 還差多少頁看完一本書
      var tot = H.ri(62, 90), read = H.ri(26, 48), rem = tot - read;
      return H.mkQ(1, 'Un livre d\'histoires compte ' + tot + ' pages. Léo en a déjà lu ' + read + ' pages. Combien de pages lui reste-t-il à lire ?',
        rem + ' pages', [(rem + 10) + ' pages', (tot + read) + ' pages', (rem - 1) + ' pages'],
        tot + ' − ' + read + ' = ' + rem + ' pages.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 經典退位錯誤辨析（62 － 28 切勿倒轉用 8 － 2 ＝ 6 算出 46！）
      var t1 = H.ri(6, 9), u1 = H.ri(1, 3), t2 = H.ri(2, 4), u2 = H.ri(7, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      var wrong = (t1 - t2) * 10 + (u2 - u1);
      return H.mkQ(2, 'Calcule : ' + a + ' − ' + b + ' = (piège très fréquent : si les unités sont trop petites, il faut emprunter une dizaine ; n\'inverse surtout pas en faisant ' + u2 + ' − ' + u1 + '!)',
        String(ans), [String(wrong), String(ans + 10), String(ans - 10)],
        'Unités : ' + u1 + ' est plus petit que ' + u2 + ', il faut emprunter 1 aux dizaines : ' + a + ' − ' + b + ' = ' + ans + ' (inverser donnerait à tort ' + wrong + '!)。',
        { mode: 'fill', trap: 'Inversion grand moins petit lors d\'une soustraction avec retenue' });
    },
    function () { // T14 [陷阱] 100 減兩位數（連續退位！）
      var b = H.ri(24, 78);
      if (b % 10 === 0) b += 6;
      var ans = 100 - b;
      return H.mkQ(2, 'Calcule : 100 - ' + b + ' = (attention : après l\'emprunt, les dizaines deviennent 9 !)',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 1)],
        '100 se décompose en 90 + 10 ; unités : 10 - ' + (b % 10) + ', dizaines : 9 - ' + Math.floor(b / 10) + ', ce qui donne ' + ans + '。',
        { mode: 'fill', trap: 'Oubli que les dizaines deviennent 9 en soustrayant de 100' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(52, 74), diff = H.ri(18, 29), b = a - diff;
      return H.mkQ(2, p[0] + ' Il y a ' + a + ' €. Par rapport à ' + p[1] + ', il y en a « plus » : ' + diff + ' €. ' + p[1] + ' a combien d\'euros ?',
        b + ' €', [(a + diff) + ' €', (b + 10) + ' €', (b - 10) + ' €'],
        p[0] + ' en a plus, donc ' + p[1] + ' en a moins : ' + a + ' − ' + diff + ' = ' + b + ' € (attention : ne pas additionner dès qu\'on voit « plus » !).',
        { mode: 'fill', trap: 'Comparaison inversée : soustraire face à « plus »' });
    },
    function () { // T16 [陷阱] 求未知減數（a － □ ＝ b）
      var x = H.ri(18, 36), b = H.ri(24, 45), a = x + b;
      return H.mkQ(2, 'Complète : ' + a + ' − □ = ' + b + '. Quel nombre faut-il écrire dans la case □ ?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '□ = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Addition par erreur pour trouver un terme inconnu' });
    },
    function () { // T17 [陷阱] 年齡差永遠不變（5 年後仍相差一樣！）
      var mom = H.ri(34, 42), kid = H.ri(6, 8), diff = mom - kid;
      return H.mkQ(2, 'Maman a ' + mom + ' ans cette année, et Chloé a ' + kid + ' ans. Dans [5 ans], combien d\'années Maman aura-t-elle de plus que Chloé ?',
        diff + ' ans', [(diff + 5) + ' ans', (diff - 5) + ' ans', (diff + 10) + ' ans'],
        'Elles vieillissent toutes les deux de 5 ans en même temps, donc la différence d\'âge ne change jamais ! ' + mom + ' − ' + kid + ' = ' + diff + ' ans (surtout ne pas ajouter 5 !).',
        { mode: 'fill', trap: 'La différence d\'âge ne change pas avec les années' });
    },
    function () { // T18 [陷阱] 付 50 元買兩件東西還餘幾元（兩步連減）
      var p1 = H.ri(14, 22), p2 = H.ri(15, 23), rem = 50 - p1 - p2;
      return H.mkQ(2, 'Papa paie avec 50 € pour un café à ' + p1 + ' € et un sandwich à ' + p2 + ' €. Combien doit-on lui rendre de monnaie ?',
        rem + ' €', [(p1 + p2) + ' €', (50 - p1) + ' €', (rem + 10) + ' €'],
        '50 − ' + p1 + ' − ' + p2 + ' = ' + rem + ' €.',
        { mode: 'fill', trap: 'Rendu de monnaie en soustrayant deux articles' });
    },
    function () { // T19 [高階] 100 減兩樣物品應用題（列式應用題）
      var p1 = H.ri(34, 46), p2 = H.ri(26, 38), rem = 100 - p1 - p2;
      return H.mkQ(3, '(Problème) À la papeterie, un cartable coûte ' + p1 + ' € et une gourde coûte ' + p2 + ' €. Maman a 100 € pour acheter ces deux articles. Combien doit-on lui rendre ?',
        rem + ' €', [(p1 + p2) + ' €', (100 - p1) + ' €', (rem + 10) + ' €'],
        '100 − ' + p1 + ' − ' + p2 + ' = ' + (100 - p1) + ' − ' + p2 + ' = ' + rem + ' €.',
        { mode: 'word', trap: 'Soustraire deux articles de 100 €' });
    },
    function () { // T20 [高階] 減法直式字謎（7★ － 28 ＝ ▲5）
      return H.mkQ(3, '(Défi) Dans la soustraction « 7★ - 28 = ▲5 », quels chiffres représentent ★ et ▲ ?',
        '★ = 3，▲ = 4', ['★ = 3，▲ = 5', '★ = 2，▲ = 4', '★ = 3，▲ = 6'],
        'Regarde les unités : ★ - 8 donne 5, donc il faut emprunter 1 aux dizaines pour avoir 13 - 8 = 5, d\'où ★ = 3 ; aux dizaines, 7 devient 6, et 6 - 2 = 4, d\'où ▲ = 4 (vérification : 73 - 28 = 45) !',
        { mode: 'mc', trap: 'Oubli de retirer la retenue 1 aux dizaines dans une soustraction à trous' });
    }
  ];

  // =========================================================================
  // 08. MATH-P1-08-LENGTH：厘米（cm）與斷尺量度（20 種題型，附直尺 SVG！）
  // =========================================================================
  B.P1['MATH-P1-08-LENGTH'] = [
    function () { // T01 由 0 cm 起讀直尺長度（附 SVG）
      var len = H.ri(3, 8);
      return H.mkQ(1, 'Observe la règle sur l\'image : combien de centimètres (cm) mesure ce crayon de cire ?',
        len + ' cm', [(len + 1) + ' cm', (len - 1) + ' cm', (len + 2) + ' cm'],
        'L\'extrémité gauche est alignée sur 0 cm et l\'extrémité droite sur ' + len + ' cm, donc sa longueur est de ' + len + ' cm。',
        { mode: 'fill', svg: H.SVG1.rulerCm(0, len, 'Crayons de cire') });
    },
    function () { // T02 認識厘米英文縮寫
      return H.mkQ(1, 'Quelle est l\'abréviation internationale de l\'unité de longueur « centimètre » ?',
        'cm', ['kg', 'mL', 'km'],
        'L\'abréviation de centimètre est cm (centimetre).', { mode: 'mc' });
    },
    function () { // T03 選擇合適物件約長（常識估量）
      return H.mkQ(1, 'La longueur de quel objet ci-dessous est la plus proche de « 1 centimètre (1 cm) » ?',
        'La largeur de l\'ongle d\'un élève de primaire', ['La longueur d\'un bus', 'La longueur du tableau de la classe', 'La hauteur d\'un bureau'],
        'La largeur d\'un ongle mesure environ 1 centimètre : c\'est un bon repère pour connaître 1 cm !', { mode: 'mc' });
    },
    function () { // T04 量度鉛筆長（0 起，附 SVG）
      var len = H.ri(4, 7);
      return H.mkQ(1, 'Observe la règle sur l\'image : quelle est la longueur de ce crayon en centimètres ?',
        len + ' centimètres', [(len + 1) + ' centimètres', (len - 1) + ' centimètres', '9 centimètres'],
        'En mesurant de 0 cm à ' + len + ' cm, on obtient ' + len + ' centimètres.',
        { mode: 'fill', svg: H.SVG1.rulerCm(0, len, 'Crayon') });
    },
    function () { // T05 兩條紙條合共長度
      var a = H.ri(6, 14), b = H.ri(5, 12), tot = a + b;
      return H.mkQ(1, 'La bande de papier rouge mesure ' + a + ' cm et la bande jaune mesure ' + b + ' cm. Mises bout à bout (sans se chevaucher), quelle est leur longueur totale en cm ?',
        tot + ' cm', [Math.abs(a - b) + ' cm', (tot + 1) + ' cm', (tot - 1) + ' cm'],
        a + ' + ' + b + ' = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T06 兩條絲帶相差長度
      var a = H.ri(14, 25), b = H.ri(6, 12), diff = a - b;
      return H.mkQ(1, 'Le ruban A mesure ' + a + ' centimètres et le ruban B mesure ' + b + ' centimètres. Combien de centimètres le ruban A mesure-t-il de plus que le ruban B ?',
        diff + ' centimètres', [(a + b) + ' centimètres', (diff + 1) + ' centimètres', (diff - 1) + ' centimètres'],
        a + ' − ' + b + ' = ' + diff + ' centimètres.', { mode: 'fill' });
    },
    function () { // T07 剪去一段後剩餘長度
      var a = H.ri(15, 28), cut = H.ri(6, 12), rem = a - cut;
      return H.mkQ(1, 'Un ruban mesurait ' + a + ' cm au départ. Après en avoir coupé ' + cut + ' cm, combien de cm reste-t-il ?',
        rem + ' cm', [(a + cut) + ' cm', cut + ' cm', (rem + 2) + ' cm'],
        a + ' − ' + cut + ' = ' + rem + ' cm。', { mode: 'fill' });
    },
    function () { // T08 正確用直尺量度方法
      return H.mkQ(1, 'Pour mesurer la longueur d\'un crayon avec une règle graduée, où faut-il aligner une extrémité du crayon pour lire directement la mesure ?',
        'Sur la graduation « 0 » (en posant la règle bien droite contre le crayon)',
        ['Sur la graduation « 1 » et lire directement le nombre à droite', 'Poser la règle en biais', 'Sur le bord en plastique sans graduation de la règle'],
        'En général, pour mesurer, il faut aligner une extrémité de l\'objet sur la graduation « 0 » et poser la règle bien droite !', { mode: 'mc' });
    },
    function () { // T09 直接比較三枝筆長短
      return H.mkQ(1, 'Le stylo rouge mesure 12 cm, le stylo bleu 9 cm et le stylo vert 15 cm. Quel stylo est le plus long ? Lequel est le plus court ?',
        'Le stylo vert est le plus long, le bleu est le plus court', ['Le stylo vert est le plus long, le rouge est le plus court', 'Le stylo rouge est le plus long, le bleu est le plus court', 'Le stylo bleu est le plus long, le vert est le plus court'],
        '15 cm ＞ 12 cm ＞ 9 cm。', { mode: 'mc' });
    },
    function () { // T10 永距（步距／拃）與標準單位概念
      return H.mkQ(1, 'Léo mesure un bureau avec son « empan » (largeur de la main) et trouve 5 empans. Papa mesure le même bureau avec son empan et trouve 3 empans. Pourquoi les résultats sont-ils différents ?',
        'Parce que la taille de la main varie d\'une personne à l\'autre ; il faut utiliser une unité standard uniforme (comme le centimètre)',
        ['Parce que le bureau a rétréci', 'Parce que Papa s\'est trompé en comptant', 'Parce que Léo s\'est trompé en mesurant'],
        'Les unités personnelles varient selon chacun, il faut donc utiliser des unités standard comme le « centimètre (cm) » !', { mode: 'mc' });
    },
    function () { // T11 用萬字夾（每個 3 cm）量度物件
      var n = H.ri(3, 6), tot = n * 3;
      return H.mkQ(1, 'Chaque trombone mesure 3 cm. Une rangée de ' + n + ' trombones alignés a exactement la même longueur qu\'une brosse à dents. Quelle est la longueur de cette brosse à dents en cm ?',
        tot + ' cm', [n + ' cm', (n + 3) + ' cm', (tot + 3) + ' cm'],
        n + ' groupes de 3 cm additionnés = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T12 估計文具長度（選擇合理數值）
      return H.mkQ(1, 'Quelle est environ la longueur d\'une petite gomme ordinaire en centimètres ?',
        '4 centimètres', ['40 centimètres', '100 centimètres', '0 centimètre'],
        'Une gomme ordinaire mesure environ 3 à 5 centimètres.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 斷尺量度！（物件由 2 cm 開始量！附 SVG）
      var start = H.pick([2, 3]), len = H.ri(3, 5), end = start + len;
      return H.mkQ(2, 'Observe l\'image : cette règle est cassée à gauche ! La gomme commence à « ' + start + ' cm » et son extrémité droite est alignée sur « ' + end + ' cm ». Quelle est la longueur réelle de la gomme en cm ?',
        len + ' cm', [end + ' cm', (end + start) + ' cm', (len + 1) + ' cm'],
        'Avec une règle cassée, calcule « fin moins début » : ' + end + ' − ' + start + ' = ' + len + ' cm (ne lis surtout pas directement le nombre de droite ' + end + ' cm!)。',
        { mode: 'fill', svg: H.SVG1.rulerCm(start, len, 'gomme'), trap: 'Lecture directe de la graduation de fin sur une règle cassée' });
    },
    function () { // T14 [陷阱] 從「1 cm」開始量也必須減 1！（附 SVG）
      var len = H.ri(4, 6), end = 1 + len;
      return H.mkQ(2, 'Observe l\'image : Gabriel aligne le « 1 cm » de la règle sur le bout gauche du crayon, et le bout droit s\'arrête à « ' + end + ' cm ». Quelle est la longueur réelle de ce crayon en cm ?',
        len + ' cm', [end + ' cm', (end + 1) + ' cm', (len - 1) + ' cm'],
        'On mesure à partir de 1 cm et non de 0 ! Longueur réelle = ' + end + ' − 1 = ' + len + ' cm!',
        { mode: 'fill', svg: H.SVG1.rulerCm(1, len, 'Crayon'), trap: 'Oubli de soustraire 1 en mesurant à partir de 1 cm' });
    },
    function () { // T15 [陷阱] 彎曲繩子 vs 拉直繩子比較長短
      return H.mkQ(2, 'Deux ficelles ont leurs extrémités alignées sur 0 cm et 8 cm, mais la ficelle A est « tendue bien droite » et la ficelle B est « sinueuse ». Quelle ficelle est réellement la plus longue ?',
        'La ficelle B (sinueuse) est plus longue', ['Les deux ont la même longueur', 'La ficelle A (tendue droite) est plus longue', 'Impossible à déterminer'],
        'Si on tendait la ficelle B sinueuse, elle dépasserait 8 cm, donc la ficelle B est réellement plus longue !',
        { mode: 'mc', trap: 'Une ficelle sinueuse alignée aux deux bouts est plus longue' });
    },
    function () { // T16 [陷阱] 兩點之間直線距離最短
      return H.mkQ(2, 'Il y a 3 chemins pour aller de l\'école au parc : le chemin A est tout droit, tandis que les chemins B et C sont sinueux. Quel chemin a la distance la plus courte ?',
        'Le chemin A (le chemin droit)', ['Le chemin B', 'Chemin C', 'Les trois sont aussi courts'],
        'Entre deux points, la « ligne droite » est le chemin le plus court !',
        { mode: 'mc', trap: 'La ligne droite est la plus courte entre deux points' });
    },
    function () { // T17 [陷阱] 逆向比較長短（「紅繩比藍繩短 4 cm，知紅繩求藍繩」）
      var a = H.ri(9, 15), diff = H.ri(4, 7), b = a + diff;
      return H.mkQ(2, 'La corde rouge mesure ' + a + ' cm et est « plus courte » que la corde bleue de ' + diff + ' cm. Quelle est la longueur de la corde bleue en cm ?',
        b + ' cm', [(a - diff) + ' cm', (b + 1) + ' cm', (a + 1) + ' cm'],
        'La corde rouge est plus courte, donc la corde bleue est plus longue : ' + a + ' + ' + diff + ' = ' + b + ' cm (attention au mot « courte », il ne faut pas soustraire !).',
        { mode: 'fill', trap: 'Comparaison inversée : additionner malgré le mot « courte »' });
    },
    function () { // T18 [陷阱] 三物傳遞比較長短
      return H.mkQ(2, 'Le crayon est plus long que la gomme, et la règle est plus longue que le crayon. Laquelle de ces trois fournitures est la PLUS COURTE ?',
        'gomme', ['Crayon', 'règle', 'Même longueur'],
        'Règle > crayon > gomme, donc la gomme est la plus courte.',
        { mode: 'mc', trap: 'Comparaison transitive de trois objets (trouver le plus court)' });
    },
    function () { // T19 [高階] 斷尺兩件物品長度比較（應用題）
      var lenA = 6, lenB = 4, diff = lenA - lenB;
      return H.mkQ(3, '(Problème) Un trombone est mesuré de 2 cm à 6 cm, et un pastel de 3 cm à 9 cm. De combien de cm le pastel est-il plus long que le trombone ?',
        diff + ' cm', ['3 cm', '5 cm', '1 cm'],
        'Trombone : 6 - 2 = 4 cm ; pastel : 9 - 3 = 6 cm ; différence : 6 - 4 = 2 cm !',
        { mode: 'word', trap: 'Soustraire séparément sur une règle cassée puis comparer' });
    },
    function () { // T20 [高階] 繩子對摺後量長還原原長
      var half = H.ri(7, 12), full = half + half;
      return H.mkQ(3, '(Défi) Après avoir plié un ruban en deux moitiés égales, on mesure avec une règle une longueur de ' + half + ' centimètres. Quelle était la longueur du ruban déplié au départ ?',
        full + ' centimètres', [half + ' centimètres', (half + 2) + ' centimètres', (half - 2) + ' centimètres'],
        'Plié en deux, chaque moitié mesure ' + half + ' centimètres, donc déplié = ' + half + ' + ' + half + ' = ' + full + ' centimètres !',
        { mode: 'word', trap: 'Ruban plié en deux : doubler pour retrouver la longueur initiale' });
    }
  ];

  // =========================================================================
  // 09. MATH-P1-09-COINS：香港貨幣（硬幣辨識、兌換與付款，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-09-COINS'] = [
    function () { // T01 1 元 ＝ 10 角
      return H.mkQ(1, 'Combien de pièces de « 10 cents » peut-on échanger contre 1 pièce de « 1 $ » ?',
        '10', ['2 pièces', '5', '100 pièces'],
        '1 $ = 100 cents, donc on peut l\'échanger contre 10 pièces de 10 cents.', { mode: 'fill' });
    },
    function () { // T02 1 元換 5 角（2 個）與換 2 角（5 個）
      var is5 = H.ri(0, 1) === 1;
      return H.mkQ(1, '1 pièce de « 1 $ » s\'échange contre combien de pièces de « ' + (is5 ? '50 cents' : '20 cents') + ' » ?',
        is5 ? '2 pièces' : '5', is5 ? ['5', '10', '1 pièce'] : ['2 pièces', '10', '4'],
        is5 ? '50 cents + 50 cents = 100 cents = 1 $ (2 pièces).' : '5 pièces de 20 cents = 100 cents = 1 $.', { mode: 'fill' });
    },
    function () { // T03 辨認香港硬幣外形特徵（波浪邊＝2 元！）
      return H.mkQ(1, 'Parmi les pièces de Hong Kong, laquelle a un bord spécial « ondulé (à douze lobes) » ?',
        '2 $', ['1 €', '5 $', '10 €'],
        'La pièce de 2 $ de Hong Kong (ainsi que celle de 20 cents) a un bord ondulé pour la reconnaître facilement !', { mode: 'mc' });
    },
    function () { // T04 辨認金銀雙色硬幣（10 元！）
      return H.mkQ(1, 'Quelle pièce de Hong Kong est « bicolore » (bord argenté, centre doré) et a la plus grande valeur ?',
        '10 €', ['5 $', '2 $', '1 €'],
        'La pièce de 10 $ est la pièce bicolore (or et argent) de plus grande valeur à Hong Kong.', { mode: 'mc' });
    },
    function () { // T05 10 元硬幣兌換 2 元或 5 元
      var is5 = H.ri(0, 1) === 1;
      return H.mkQ(1, '1 pièce de « 10 $ » s\'échange contre combien de pièces de « ' + (is5 ? '5 $' : '2 $') + ' » ?',
        is5 ? '2 pièces' : '5', is5 ? ['5', '10', '4'] : ['2 pièces', '10', '4'],
        is5 ? '5 + 5 = 10 $, donc 2 pièces.' : '5 pièces de 2 $ = 10 $, donc 5 pièces.', { mode: 'fill' });
    },
    function () { // T06 數元硬幣總值（5 元、2 元、1 元）
      var n5 = H.ri(1, 2), n2 = H.ri(1, 3), n1 = H.ri(1, 3), tot = n5 * 5 + n2 * 2 + n1;
      return H.mkQ(1, 'Dans la tirelire, il y a ' + n5 + ' pièce(s) de 5 $, ' + n2 + ' pièce(s) de 2 $ et ' + n1 + ' pièce(s) de 1 $. Combien y a-t-il en tout (en $) ?',
        tot + ' €', [(n5 + n2 + n1) + ' €', (tot + 2) + ' €', (tot - 1) + ' €'],
        (n5 * 5) + ' + ' + (n2 * 2) + ' + ' + n1 + ' = ' + tot + ' €.', { mode: 'fill' });
    },
    function () { // T07 數角硬幣總值（5 角、2 角、1 角）
      var totC = 5 + 2 + 1;
      return H.mkQ(1, 'Sur la table, il y a 1 pièce de 50 cents, 1 pièce de 20 cents et 1 pièce de 10 cents. Combien cela fait-il de cents au total ?',
        totC + ' 0 cents', ['30 cents', '100 cents', '70 cents'],
        '50 + 20 + 10 = 80 cents.', { mode: 'fill' });
    },
    function () { // T08 付 10 元買文具找回
      var p = H.ri(3, 8), change = 10 - p;
      return H.mkQ(1, 'Une gomme coûte ' + p + ' $. Léo paie avec 1 pièce de 10 $. Combien doit-on lui rendre ?',
        change + ' €', [p + ' €', (change + 1) + ' €', (10 + p) + ' €'],
        '10 − ' + p + ' = ' + change + ' €.', { mode: 'fill' });
    },
    function () { // T09 買兩樣小食合計（元）
      var p1 = H.ri(4, 9), p2 = H.ri(3, 8), tot = p1 + p2;
      return H.mkQ(1, 'Un pain coûte ' + p1 + ' $ et une brique de lait coûte ' + p2 + ' $. Combien faut-il payer au total ?',
        tot + ' €', [Math.abs(p1 - p2) + ' €', (tot + 1) + ' €', (tot - 1) + ' €'],
        p1 + ' + ' + p2 + ' = ' + tot + ' €.', { mode: 'fill' });
    },
    function () { // T10 認識香港沒有「3 元」或「5 仙」硬幣
      return H.mkQ(1, 'Laquelle de ces valeurs de pièce N\'EXISTE PAS à Hong Kong ?',
        '3 $', ['2 $', '50 cents', '20 cents'],
        'Les pièces de Hong Kong sont 10 cents, 20 cents, 50 cents, 1 $, 2 $, 5 $ et 10 $ ; il n\'y a pas de pièce de 3 $.', { mode: 'mc' });
    },
    function () { // T11 幾元幾角合併（如 1 個 2 元 ＋ 1 個 5 角）
      var d = H.pick([2, 5, 10]), c = H.pick([2, 5]);
      return H.mkQ(1, '1 pièce de ' + d + ' $ et 1 pièce de ' + c + ' 0 cents font combien ensemble ?',
        d + ' $ ' + c + ' 0 cents', [(d + c) + ' €', (d + c) + ' 0 cents', c + ' $ ' + d + ' 0 cents'],
        'On lit séparément les dollars et les cents, soit ' + d + ' $ ' + c + ' 0 cents (ne pas additionner directement ' + d + ' + ' + c + ' !).', { mode: 'mc' });
    },
    function () { // T12 2 個 5 元換 1 個 10 元
      var n = H.pick([4, 6]);
      return H.mkQ(1, n + ' pièces de « 5 $ » font combien en tout ?',
        (n * 5) + ' €', [(n + 5) + ' €', (n * 2) + ' €', (n * 10) + ' €'],
        n + ' fois 5 additionnés = ' + (n * 5) + ' €.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 硬幣「個數多」不代表「錢多」！（4 個 1 角 vs 1 個 1 元！）
      return H.mkQ(2, 'Léo a « 5 pièces de 10 cents » et Emma a « 1 pièce de 1 $ ». Qui a le plus d\'argent ? Combien de cents en plus ?',
        'Emma a plus, 50 cents en plus', ['Léo a plus, car il a 5 pièces', 'Ils ont la même somme', 'Emma a plus, 10 cents en plus'],
        'Léo a 50 cents, Emma a 1 $ = 100 cents, donc Emma a 100 - 50 = 50 cents de plus que Léo (il ne faut pas seulement compter le nombre de pièces !).',
        { mode: 'mc', trap: 'Confondre le nombre de pièces et la valeur totale' });
    },
    function () { // T14 [陷阱] 3 個 5 角合共 ＝ 1 元 5 角（滿 10 角進 1 元！）
      return H.mkQ(2, 'Combien font 3 pièces de « 50 cents » en dollars et en cents ?',
        '1 $ 50 cents', ['15 $', '3 $ 50 cents', '80 cents'],
        '50 cents + 50 cents + 50 cents = 150 cents = 1 $ 50 cents !',
        { mode: 'mc', trap: '150 cents s\'écrit 1 $ 50 cents avec retenue' });
    },
    function () { // T15 [陷阱] 付 1 元買 6 角糖，應找回多少角？
      var c = H.pick([3, 4, 6, 7, 8]), ch = 10 - c;
      return H.mkQ(2, 'Un bonbon coûte ' + c + ' 0 cents. Chloé paie avec 1 pièce de « 1 $ ». Combien doit-on lui rendre ?',
        ch + ' 0 cents', [(c - 1) + ' 0 cents', '1 $ ' + c + ' 0 cents', (10 + c) + ' 0 cents'],
        'On change 1 $ en 100 cents : 100 cents - ' + c + ' 0 cents = ' + ch + ' 0 cents !',
        { mode: 'fill', trap: 'Convertir 1 $ en 100 cents avant de soustraire' });
    },
    function () { // T16 [陷阱] 付 2 個 5 元（共 10 元）買物找回
      var p = H.ri(6, 9), ch = 10 - p;
      return H.mkQ(2, 'Un cahier d\'exercices coûte ' + p + ' $. Lucas paie avec « 2 pièces de 5 $ ». Combien doit-on lui rendre ?',
        ch + ' €', [(p - 5) + ' €', (ch + 5) + ' €', p + ' €'],
        '2 pièces de 5 $ = 10 $ ; monnaie rendue : 10 - ' + p + ' = ' + ch + ' €.',
        { mode: 'fill', trap: 'Calculer d\'abord la somme totale payée avec plusieurs pièces' });
    },
    function () { // T17 [陷阱] 剛好湊出 8 元（最少需要幾個硬幣？5＋2＋1 ＝ 3 個！）
      return H.mkQ(2, 'Avec des pièces de Hong Kong, quel est le nombre MINIMUM de pièces pour obtenir exactement « 8 $ » ?',
        '3 pièces (une de 5 $, une de 2 $ et une de 1 $)', ['4 pièces (quatre pièces de 2 $)', '8 pièces (huit pièces de 1 $)', '2 pièces (5 $ et 3 $)'],
        'Il n\'existe pas de pièce de 3 $ à Hong Kong, donc le minimum est 5 $ + 2 $ + 1 $ = 3 pièces !',
        { mode: 'mc', trap: 'Nombre minimum de pièces (pas de pièce de 3 $)' });
    },
    function () { // T18 [陷阱] 夠不夠錢買兩件文具？還差幾元？
      var have = 15, p1 = 9, p2 = 8, need = p1 + p2 - have;
      return H.mkQ(2, 'Gabriel a 15 $ et veut acheter un stylo à ' + p1 + ' $ et une boîte de gommes à ' + p2 + ' $. A-t-il assez d\'argent ? Combien lui manque-t-il ?',
        'Non, il manque ' + need + ' €', ['Oui, il reste ' + need + ' €', 'Non, il manque 3 $', 'Juste assez'],
        '9 + 8 = 17 $ > 15 $, il manque 17 - 15 = ' + need + ' €.',
        { mode: 'mc', trap: 'Comparer le total de deux articles à l\'argent disponible' });
    },
    function () { // T19 [高階] 用 1 個 5 元、2 個 2 元、1 個 1 元湊出不同付法
      return H.mkQ(3, '(Défi) Dans un porte-monnaie, il y a 1 pièce de 5 $, 3 pièces de 2 $ et 4 pièces de 1 $. Pour payer exactement « 7 $ » sans monnaie à rendre, quelle façon est INCORRECTE ?',
        '1 pièce de 5 $ + 2 pièces de 2 $',
        ['1 pièce de 5 $ + 1 pièce de 2 $', '3 pièces de 2 $ + 1 pièce de 1 $', '1 pièce de 5 $ + 2 pièces de 1 $'],
        '1 pièce de 5 $ + 2 pièces de 2 $ = 9 $ (pas 7 $ !), les trois autres font exactement 7 $ !',
        { mode: 'mc', trap: 'Différentes combinaisons de pièces pour une somme donnée' });
    },
    function () { // T20 [高階] 買 2 件相同 4 元物品付 10 元找回（應用題）
      var p = 4, paid = 10, change = paid - p - p;
      return H.mkQ(3, '(Problème) Chaque brochette de boulettes de poisson coûte ' + p + ' $. Emma en achète 2 et paie avec 1 pièce de 10 $. Combien doit-on lui rendre ?',
        change + ' €', ['6 $', '8 $', '4 $'],
        '2 brochettes coûtent 4 + 4 = 8 $ ; monnaie rendue : 10 - 8 = ' + change + ' €.',
        { mode: 'word', trap: 'Acheter deux articles identiques puis calculer la monnaie rendue' });
    }
  ];

  // =========================================================================
  // 10. MATH-P1-10-CLOCK：幾時正與幾時半（20 種題型，附鐘面 SVG！）
  // =========================================================================
  B.P1['MATH-P1-10-CLOCK'] = [
    function () { // T01 讀「幾時正」（附鐘面 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Observe l\'horloge. Quelle heure est-il ?',
        h + ' h', [h + ' h 30', '12 h', (h === 11 ? 10 : h + 1) + ' h'],
        'La grande aiguille (des minutes) montre le 12, et la petite aiguille (des heures) montre le ' + h + ', il est ' + h + ' h.',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, false) });
    },
    function () { // T02 讀「幾時半」（附鐘面 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Observe l\'horloge. Quelle heure est-il ?',
        h + ' h 30', [h + ' h', (h + 1) + ' h 30', '6 h'],
        'La grande aiguille montre le 6, et la petite aiguille est juste au milieu entre ' + h + ' et ' + (h + 1) + ' , il est ' + h + ' h 30 !',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true) });
    },
    function () { // T03 認識時針與分針（短針 vs 長針）
      return H.mkQ(1, 'Sur une horloge à aiguilles classique, comment s\'appellent respectivement la « petite » aiguille et la « grande » aiguille ?',
        'La petite est l\'aiguille des heures, la grande est l\'aiguille des minutes', ['La petite est l\'aiguille des minutes, la grande est l\'aiguille des heures', 'Les deux s\'appellent l\'aiguille des heures', 'La petite est l\'aiguille des secondes, la grande est l\'aiguille des heures'],
        'Astuce à retenir : « La petite montre les heures, la grande montre les minutes ».', { mode: 'mc' });
    },
    function () { // T04 幾時正時分針指著哪個數字
      return H.mkQ(1, 'Quand l\'horloge indique une « heure pile », sur quel nombre la grande aiguille pointe-t-elle toujours ?',
        '12', ['6', '3', '9'],
        'À l\'heure pile, la grande aiguille pointe toujours tout en haut sur le 12.', { mode: 'fill' });
    },
    function () { // T05 幾時半時分針指著哪個數字
      return H.mkQ(1, 'Quand l\'horloge indique « et demie », sur quel nombre la grande aiguille pointe-t-elle toujours ?',
        '6', ['12', '3', '9'],
        'À la demie, la grande aiguille a fait un demi-tour et pointe tout en bas sur le 6.', { mode: 'fill' });
    },
    function () { // T06 12 時正兩針完全重合！（附 SVG）
      return H.mkQ(1, 'Observe l\'image : l\'aiguille des heures et l\'aiguille des minutes sont superposées et pointent toutes les deux sur « 12 ». Quelle heure est-il ?',
        '12 h', ['12 h 30', '6 h', '1 h'],
        'Les deux aiguilles pointent vers le 12 : il est 12 h !',
        { mode: 'mc', svg: H.SVG1.clockHalf(12, false) });
    },
    function () { // T07 6 時正兩針成一直線（附 SVG）
      return H.mkQ(1, 'Regarde l\'image : la grande aiguille indique 12, la petite aiguille indique 6, et les deux aiguilles forment une ligne verticale. Quelle heure est-il ?',
        '6 h', ['12 h 30', '6 h 30', '12 h'],
        'Lorsque la grande aiguille indique 12, c\'est une heure pile ; la petite aiguille indique 6, il est donc 6 h 00.',
        { mode: 'mc', svg: H.SVG1.clockHalf(6, false) });
    },
    function () { // T08 過 1 小時後是幾時（整點）
      var h = H.ri(2, 10);
      return H.mkQ(1, 'Il est ' + h + ' h 00. Quelle heure sera-t-il dans 1 heure ?',
        (h + 1) + ' h', [h + ' h 30', (h + 2) + ' h', (h - 1) + ' h'],
        h + ' + 1 = ' + (h + 1) + ' h.', { mode: 'mc' });
    },
    function () { // T09 過 2 小時後是幾時（半點）
      var h = H.ri(1, 9);
      return H.mkQ(1, 'L\'heure du conte commence à ' + h + ' h 30 et se termine 2 heures plus tard. À quelle heure se termine-t-elle ?',
        (h + 2) + ' h 30', [(h + 2) + ' h', (h + 1) + ' h 30', (h + 3) + ' h 30'],
        'Après 2 heures, la grande aiguille ne bouge pas et la petite aiguille avance de 2 : ' + (h + 2) + ' h 30.', { mode: 'mc' });
    },
    function () { // T10 整點經過幾小時（如 3 時正至 6 時正）
      var h1 = H.ri(2, 6), dur = H.ri(2, 4), h2 = h1 + dur;
      return H.mkQ(1, 'La bibliothèque est ouverte de ' + h1 + ' h 00 à ' + h2 + ' h 00. Pendant combien d\'heures est-elle ouverte en tout ?',
        dur + ' h', [(dur + 1) + ' h', (dur - 1) + ' h', h2 + ' h'],
        h2 + ' − ' + h1 + ' = ' + dur + ' h.', { mode: 'fill' });
    },
    function () { // T11 過半小時由整點變半點
      var h = H.ri(2, 10);
      return H.mkQ(1, 'Il est ' + h + ' h 00. Quelle heure sera-t-il dans « une demi-heure » ?',
        h + ' h 30', [(h + 1) + ' h', (h + 1) + ' h 30', (h - 1) + ' h 30'],
        h + ' h 00 plus une demi-heure donne ' + h + ' h 30.', { mode: 'mc' });
    },
    function () { // T12 讀鐘面作息配對（早上 8 時正上學，附 SVG）
      return H.mkQ(1, 'L\'image montre l\'heure à laquelle Léo arrive à l\'heure à l\'école le matin. Quelle heure est-il ?',
        '8 h 00', ['8 h 30', '12 h', '9 h 00'],
        'La grande aiguille indique 12 et la petite aiguille indique 8 : il est 8 h 00.',
        { mode: 'mc', svg: H.SVG1.clockHalf(8, false) });
    },
    function () { // T13 [陷阱] 幾時半時針在兩數中間——讀「較小」那個數！（附 SVG）
      var h = H.ri(4, 10);
      return H.mkQ(2, 'Regarde l\'image : la petite aiguille se trouve juste au milieu entre « ' + h + ' » et « ' + (h + 1) + ' » et la grande aiguille indique 6. Quelle heure est-il ? (Attention à ne pas lire ' + (h + 1) + ' h 30 !)',
        h + ' h 30', [(h + 1) + ' h 30', h + ' h', (h + 1) + ' h'],
        'La petite aiguille vient de dépasser ' + h + ' et n\'a pas encore atteint ' + (h + 1) + ', il faut donc lire le nombre qu\'elle vient de dépasser : ' + h + ' h 30 !',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true), trap: 'Lire par erreur le plus grand nombre suivant à la demie' });
    },
    function () { // T14 [陷阱] 12 時半的鐘面！（短針在 12 和 1 中間，易錯讀成 1 時半！附 SVG）
      return H.mkQ(2, 'Regarde l\'image : la petite aiguille est entre « 12 » et « 1 », et la grande aiguille indique 6. Quelle heure est-il ? (Piège très fréquent !)',
        '12 h 30', ['1 h 30', '6 h', '12 h'],
        'La petite aiguille vient de dépasser 12 et n\'a pas encore atteint 1 : il est donc « 12 h 30 » (ne lis pas 1 h 30 juste parce que 1 est plus petit !).',
        { mode: 'mc', svg: H.SVG1.clockHalf(12, true), trap: 'Confondre 12 h 30 avec 1 h 30' });
    },
    function () { // T15 [陷阱] 幾時半再過半小時 ＝ 下一個「幾時正」！
      var h = H.ri(3, 10);
      return H.mkQ(2, 'Il est ' + h + ' h 30. Quelle heure sera-t-il dans « une demi-heure » ?',
        (h + 1) + ' h', [h + ' h', (h + 1) + ' h 30', (h + 2) + ' h'],
        'Une demi-heure + une demi-heure = 1 heure, la grande aiguille passe de 6 à 12 pour former une heure pile : ' + (h + 1) + ' h 00 !',
        { mode: 'mc', trap: 'Passer à l\'heure pile suivante après une demie' });
    },
    function () { // T16 [陷阱] 6 時半兩針都在 6 附近（時針已過 6！附 SVG）
      return H.mkQ(2, 'Regarde le cadran : la grande aiguille indique 6 et la petite aiguille est entre 6 et 7. Quelle heure est-il ?',
        '6 h 30', ['7 h 30', '6 h', '12 h 30'],
        'La petite aiguille vient de dépasser 6 et la grande aiguille indique 6 : il est 6 h 30.',
        { mode: 'mc', svg: H.SVG1.clockHalf(6, true), trap: 'Confondre 6 h 30 et 6 h 00' });
    },
    function () { // T17 [陷阱] 倒推 1 小時前（如 1 時正的 1 小時前 ＝ 12 時正！）
      return H.mkQ(2, 'Il est actuellement « 1 h 00 ». Quelle heure était-il 【1 heure plus tôt】 ?',
        '12 h', ['0 h 00', '2 h 00', '11 h 00'],
        'Sur le cadran, le nombre avant 1 est 12 : 1 heure avant 1 h 00, il était donc 12 h 00 !',
        { mode: 'mc', trap: '1 heure avant 1 h 00 : passage par 12' });
    },
    function () { // T18 [陷阱] 誰最快到達（用時越少越快／越早到越快）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' et ' + p[1] + ' partent en même temps pour le parc à 2 h 00, ' + p[0] + ' arrive à 2 h 30, et ' + p[1] + ' arrive à 3 h 00. Qui marche le plus vite ?',
        p[0] + ' est plus rapide', [p[1] + ' est plus rapide', 'Les deux vont à la même vitesse', 'Impossible de comparer'],
        p[0] + ' n\'a mis qu\'une demi-heure pour arriver, tandis que ' + p[1] + ' a mis 1 heure : arriver plus tôt / mettre moins de temps signifie aller plus vite !',
        { mode: 'mc', trap: 'Arriver plus tôt signifie être plus rapide' });
    },
    function () { // T19 [高階] 跨 12 時推算（11 時半過 2 小時 ＝ 1 時半！）
      return H.mkQ(3, '(Problème) Une fête de midi commence à « 11 h 30 » et dure 2 heures. À quelle heure la fête se terminera-t-elle ?',
        '1 h 30', ['13 h 00', '12 h 30', '2 h 30'],
        '11 h 30 → 12 h 30 (après 1 heure) → 1 h 30 (après 2 heures) !',
        { mode: 'mc', trap: 'Passage par 12 sur le cadran' });
    },
    function () { // T20 [高階] 鐘面快慢調整（慢了半小時求正確時間，附 SVG）
      var h = H.ri(3, 8);
      return H.mkQ(3, '(Défi) L\'horloge sur l\'image 【retarde d\'une demi-heure】. Quelle devrait être l\'heure exacte maintenant ?',
        (h + 1) + ' h', [h + ' h', (h + 1) + ' h 30', (h - 1) + ' h 30'],
        'L\'horloge affiche ' + h + ' h 30 ; comme elle retarde d\'une demi-heure, il faut avancer l\'heure d\'une demi-heure → ' + (h + 1) + ' h 00 !',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true), trap: 'Horloge en retard : avancer pour trouver l\'heure exacte' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['fr'];
  B.P1 = B.P1 || {};

  var DOWS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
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
      return H.mkQ(1, 'Combien de jours y a-t-il dans une semaine ?',
        '7 jours', ['5 jours', '6 jours', '10 jours'],
        'Une semaine va du dimanche au samedi, elle compte 7 jours en tout.', { mode: 'fill' });
    },
    function () { // T02 一年有多少個月
      return H.mkQ(1, 'Combien de mois y a-t-il dans une année ?',
        '12 mois', ['10 mois', '7 mois', '14 mois'],
        'Une année va de janvier à décembre, elle compte 12 mois en tout.', { mode: 'fill' });
    },
    function () { // T03 明天是星期幾
      var d = H.ri(0, 6), nxt = (d + 1) % 7;
      var wr = [(d + 2) % 7, (d + 6) % 7, d];
      return H.mkQ(1, 'Aujourd\'hui, c\'est ' + DOWS[d] + ', quel jour serons-nous demain ?',
        DOWS[nxt], [DOWS[wr[0]], DOWS[wr[1]], DOWS[wr[2]]],
        DOWS[d] + ' est suivi de ' + DOWS[nxt] + '。', { mode: 'mc' });
    },
    function () { // T04 昨天是星期幾
      var d = H.ri(0, 6), prev = (d + 6) % 7;
      var wr = [(d + 1) % 7, (d + 5) % 7, d];
      return H.mkQ(1, 'Aujourd\'hui, c\'est ' + DOWS[d] + ', quel jour étions-nous hier ?',
        DOWS[prev], [DOWS[wr[0]], DOWS[wr[1]], DOWS[wr[2]]],
        DOWS[d] + ' est précédé de ' + DOWS[prev] + '。', { mode: 'mc' });
    },
    function () { // T05 星期順序（某日之前／之後）
      var d = H.ri(1, 5), before = (d + 6) % 7, after = (d + 1) % 7;
      return H.mkQ(1, 'Quel jour est entre ' + DOWS[before] + ' et ' + DOWS[after] + '?',
        DOWS[d], [DOWS[before], DOWS[after], DOWS[(d + 2) % 7]],
        'L\'ordre est : ' + DOWS[before] + ', ' + DOWS[d] + ', ' + DOWS[after] + '。', { mode: 'mc' });
    },
    function () { // T06 月份順序（下個月／上個月）
      var m = H.ri(2, 11), askNext = H.ri(0, 1) === 1;
      var ans = askNext ? (m + 1) : (m - 1);
      var w1 = askNext ? (m - 1) : (m + 1);
      var w2 = askNext ? (m === 11 ? 1 : m + 2) : (m === 2 ? 12 : m - 2);
      return H.mkQ(1, m + ' e mois : quel est ' + (askNext ? 'le mois suivant' : 'le mois précédent') + '?',
        ans + ' e mois', [w1 + ' e mois', w2 + ' e mois', m + ' e mois'],
        m + ' e mois ' + (askNext ? 'e mois : juste après vient le ' : 'e mois : juste avant vient le ') + ans + ' e mois.', { mode: 'fill' });
    },
    function () { // T07 認識大月（31 天）
      var bigM = H.pick([1, 3, 5, 7, 8, 10, 12]);
      return H.mkQ(1, bigM + ' e mois est un mois long. Combien de jours compte-t-il ?',
        '31 jours', ['30 jours', '28 jours', '29 jours'],
        'Les 1er, 3e, 5e, 7e, 8e, 10e et 12e mois (janvier, mars, mai, juillet, août, octobre et décembre) sont des mois longs : chacun compte 31 jours.', { mode: 'mc' });
    },
    function () { // T08 認識小月（30 天）
      var smM = H.pick([4, 6, 9, 11]);
      return H.mkQ(1, smM + ' e mois est un mois court. Combien de jours compte-t-il ?',
        '30 jours', ['31 jours', '28 jours', '29 jours'],
        'Les 4e, 6e, 9e et 11e mois (avril, juin, septembre et novembre) sont des mois courts : chacun compte 30 jours.', { mode: 'mc' });
    },
    function () { // T09 [SVG] 讀月曆：1 日是星期幾
      var m = H.ri(3, 11), sd = H.ri(0, 6);
      var wr = pickOtherDows(sd, 3);
      return H.mkQ(1, 'Regarde le calendrier du ' + m + ' e mois ci-dessous : ' + m + ' e mois, quel jour est le 1er ?',
        DOWS[sd], wr,
        'Sur le calendrier, trouve la colonne du chiffre « 1 » : l\'en-tête tout en haut indique ' + DOWS[sd] + '。',
        { mode: 'mc', svg: H.SVG1.miniCal(m + ' e mois', sd) });
    },
    function () { // T10 [SVG] 讀月曆：指定日期是星期幾
      var m = H.ri(3, 11), sd = H.ri(0, 6), day = H.ri(5, 14);
      var ansDow = (sd + day - 1) % 7;
      var wr = pickOtherDows(ansDow, 3);
      return H.mkQ(1, 'Regarde le calendrier du ' + m + ' e mois ci-dessous : ' + m + ' e mois, le ' + day + ' est quel jour de la semaine ?',
        DOWS[ansDow], wr,
        'Trouve la colonne du ' + day + ' : l\'en-tête tout en haut indique ' + DOWS[ansDow] + '。',
        { mode: 'mc', svg: H.SVG1.miniCal(m + ' e mois', sd) });
    },
    function () { // T11 [SVG] 讀月曆：第一個星期 X 是幾日
      var m = H.ri(3, 11), sd = H.ri(0, 6), targetDow = H.ri(0, 6);
      var firstDay = 1 + ((targetDow - sd + 7) % 7);
      return H.mkQ(1, 'Regarde le calendrier du ' + m + ' e mois : quelle est la date du premier ' + DOWS[targetDow] + ' de ce mois ?',
        firstDay + ' du mois', [(firstDay + 7) + ' du mois', (firstDay + 1) + ' du mois', (firstDay === 1 ? 2 : firstDay - 1) + ' du mois'],
        'Regarde la colonne du ' + DOWS[targetDow] + ': la date tout en haut est le ' + firstDay + ' du mois.',
        { mode: 'fill', svg: H.SVG1.miniCal(m + ' e mois', sd) });
    },
    function () { // T12 兩星期／一星期零幾天共多少天
      var extra = H.ri(1, 5), tot = 7 + extra;
      return H.mkQ(1, 'L\'exposition de la récréation dure 1 semaine et ' + extra + ' jours de plus. Combien de jours dure-t-elle en tout ?',
        tot + ' jours', [(extra + 5) + ' jours', (tot + 1) + ' jours', (tot - 1) + ' jours'],
        '1 semaine = 7 jours, 7 + ' + extra + ' = ' + tot + ' jours.', { mode: 'fill' });
    },
    function () { // T13 [SVG][陷阱] 下星期同一天加 7 天（非加 6 或 10！）
      var m = H.ri(3, 10), sd = H.ri(0, 6), d1 = H.ri(2, 7);
      var dow = (sd + d1 - 1) % 7, d2 = d1 + 7;
      return H.mkQ(2, 'Regarde le calendrier ci-dessous : le ' + m + ' e mois, le ' + d1 + ' du mois est un ' + DOWS[dow] + ', quelle est la date du ' + DOWS[dow] + ' suivant au ' + m + ' e mois ?',
        d2 + ' du mois', [(d1 + 6) + ' du mois', (d1 + 8) + ' du mois', (d1 + 10) + ' du mois'],
        'Chaque semaine, on ajoute 7 jours : le ' + d1 + ' + 7 = ' + d2 + ' du mois (attention à ne pas ajouter 6 ou 10 par erreur !).',
        { mode: 'fill', trap: 'Ajouter par erreur 6 ou 10 jours pour la semaine prochaine', svg: H.SVG1.miniCal(m + ' e mois', sd) });
    },
    function () { // T14 [陷阱] 昨天是星期 X，問明天是星期幾（跨過今天！）
      var yest = H.ri(0, 6), today = (yest + 1) % 7, tom = (yest + 2) % 7;
      return H.mkQ(2, '【Hier】, c\'était ' + DOWS[yest] + '. Quel jour serons-nous 【demain】 ?',
        DOWS[tom], [DOWS[today], DOWS[(yest + 3) % 7], DOWS[(yest + 6) % 7]],
        'Hier, c\'était ' + DOWS[yest] + ' → aujourd\'hui, c\'est ' + DOWS[today] + ' → demain, ce sera ' + DOWS[tom] + ' (attention à ne pas ajouter seulement 1 jour pour répondre aujourd\'hui !).',
        { mode: 'mc', trap: 'D\'hier à demain : oublier d\'ajouter aujourd\'hui' });
    },
    function () { // T15 [陷阱] 明天是星期 X，問昨天是星期幾
      var tom = H.ri(0, 6), today = (tom + 6) % 7, yest = (tom + 5) % 7;
      return H.mkQ(2, '【Demain】, ce sera ' + DOWS[tom] + '. Quel jour étions-nous 【hier】 ?',
        DOWS[yest], [DOWS[today], DOWS[(tom + 1) % 7], DOWS[(tom + 4) % 7]],
        'Demain, ce sera ' + DOWS[tom] + ' → aujourd\'hui, c\'est ' + DOWS[today] + ' → hier, c\'était ' + DOWS[yest] + ' (il faut reculer de 2 jours !).',
        { mode: 'mc', trap: 'De demain à hier : ne reculer que d\'un jour' });
    },
    function () { // T16 [陷阱] 二月天數特別少（平年 28 天／閏年 29 天）
      var isLeap = H.ri(0, 1) === 1;
      return H.mkQ(2, (isLeap ? 'Une année bissextile' : 'Une année non bissextile') + ': combien de jours compte le mois de février ?',
        (isLeap ? '29 jours' : '28 jours'), [(isLeap ? '28 jours' : '29 jours'), '30 jours', '31 jours'],
        'Février est le mois le plus court : une année normale compte 28 jours et une année bissextile 29 jours (jamais 30 jours !).',
        { mode: 'mc', trap: 'Croire à tort que février compte 30 jours ou confondre année normale et bissextile' });
    },
    function () { // T17 [陷阱] 連續活動日數包含第一天（植樹／頭尾計算）
      var sd = H.ri(1, 3), dur = H.ri(3, 4), endDow = (sd + dur - 1) % 7;
      var name = H.pick(H.NAMES);
      return H.mkQ(2, name + ' À partir de ' + DOWS[sd] + ' (en incluant ' + DOWS[sd] + '), si on va nager pendant ' + dur + ' jours consécutifs, quel jour de la semaine est le dernier jour ?',
        DOWS[endDow], [DOWS[(sd + dur) % 7], DOWS[(sd + dur - 2 + 7) % 7], DOWS[(sd + dur + 1) % 7]],
        'À partir de ' + DOWS[sd] + ' étant le 1er jour, en comptant jour par jour pendant ' + dur + ' jours, le dernier jour est ' + DOWS[endDow] + ' (attention à ne pas simplement ajouter ' + dur + '!)。',
        { mode: 'mc', trap: 'Ne pas inclure le premier jour lors du comptage de jours consécutifs' });
    },
    function () { // T18 [陷阱] 跨年月份（12 月的下個月是 1 月；1 月的上個月是 12 月）
      var askDec = H.ri(0, 1) === 1;
      if (askDec) {
        return H.mkQ(2, 'Quel est le mois qui suit décembre ?',
          'Janvier', ['Mois 13', 'Novembre', 'Février'],
          'Une année ne compte que 12 mois ; après décembre vient janvier de la nouvelle année (il n\'y a pas de mois 13 !).',
          { mode: 'mc', trap: 'Répondre à tort « Mois 13 » après décembre' });
      }
      return H.mkQ(2, 'Quel est le mois qui précède janvier ?',
        'Décembre', ['Mois 0', 'Février', 'Novembre'],
        'Avant janvier, c\'est décembre de l\'année précédente (il n\'y a pas de mois 0 !).',
        { mode: 'mc', trap: 'Répondre à tort « Mois 0 » avant janvier' });
    },
    function () { // T19 [高階][SVG] 一個 31 天的月份最多有幾個某星期？
      var m = H.pick([1, 3, 5, 7, 8, 10]), sd = H.ri(0, 6);
      var askFive = H.ri(0, 1) === 1;
      var target = askFive ? sd : (sd + 4) % 7;
      var ans = askFive ? '5' : '4';
      return H.mkQ(3, m + ' (mois) compte 31 jours, et le 1er est un ' + DOWS[sd] + ' (voir ci-dessous). Dans tout le mois ' + m + ' , combien y a-t-il de ' + DOWS[target] + '?',
        ans, [askFive ? '4' : '5', '3', '6'],
        'En ajoutant 7 jours à partir du 1er : les 1, 8, 15, 22 et 29 sont tous des ' + DOWS[sd] + ' (soit 5 au total), tandis que les ' + DOWS[(sd + 4) % 7] + ' tombent les 5, 12, 19 et 26 (soit 4 au total).',
        { mode: 'mc', trap: 'Calcul avancé sur calendrier complet (un 5e jour apparaît les 29, 30 ou 31)', svg: H.SVG1.miniCal(m + ' e mois', sd) });
    },
    function () { // T20 [高階] 後天／大前天兩步星期推算
      var d = H.ri(0, 6), k = H.ri(3, 4);
      var today = (d + 5) % 7; // 後天是 d → 今天是 d-2
      var ans = (today + k) % 7;
      var wr = pickOtherDows(ans, 3);
      return H.mkQ(3, '【Après-demain】est ' + DOWS[d] + '. À partir d\'【aujourd\'hui】, dans ' + k + ' jours, quel jour de la semaine sera-t-on ?',
        DOWS[ans], wr,
        'Après-demain est ' + DOWS[d] + ' → en reculant de 2 jours, aujourd\'hui est ' + DOWS[today] + ', puis en ajoutant ' + k + ' jours, on obtient ' + DOWS[ans] + '!',
        { mode: 'mc', trap: 'Compter directement à partir d\'après-demain sans d\'abord trouver « aujourd\'hui »' });
    }
  ];

  // =========================================================================
  // 12. MATH-P1-12-SOLIDS：立體圖形（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-12-SOLIDS'] = [
    function () { // T01 [SVG] 辨認角柱
      return H.mkQ(1, 'Quel est le solide représenté ci-dessous ?',
        'Prisme', ['Cylindre', 'Pyramide', 'Sphère'],
        'Les deux bases (haut et bas) ont la même forme et la même taille, et les faces latérales sont des quadrilatères plats : c\'est un prisme.',
        { mode: 'mc', svg: H.SVG1.solidFig('prism') });
    },
    function () { // T02 [SVG] 辨認圓柱
      return H.mkQ(1, 'Quel est le solide représenté ci-dessous ?',
        'Cylindre', ['Prisme', 'Cône', 'Sphère'],
        'Les deux bases (haut et bas) sont des disques de même taille et le milieu est une surface courbe : c\'est un cylindre.',
        { mode: 'mc', svg: H.SVG1.solidFig('cylinder') });
    },
    function () { // T03 [SVG] 辨認角錐
      return H.mkQ(1, 'Quel est le solide représenté ci-dessous ?',
        'Pyramide', ['Prisme', 'Cône', 'Cylindre'],
        'Il a un sommet pointu et toutes ses faces sont planes (les faces latérales sont des triangles) : c\'est une pyramide.',
        { mode: 'mc', svg: H.SVG1.solidFig('pyramid') });
    },
    function () { // T04 [SVG] 辨認圓錐
      return H.mkQ(1, 'Quel est le solide représenté ci-dessous ?',
        'Cône', ['Pyramide', 'Cylindre', 'Sphère'],
        'Il a un sommet pointu, une base circulaire et une surface latérale courbe : c\'est un cône.',
        { mode: 'mc', svg: H.SVG1.solidFig('cone') });
    },
    function () { // T05 [SVG] 辨認球體
      return H.mkQ(1, 'Quel est le solide représenté ci-dessous ?',
        'Sphère', ['Cylindre', 'Cône', 'Prisme'],
        'Toute sa surface est courbe et lisse, sans aucune face plane ni sommet pointu : c\'est une sphère.',
        { mode: 'mc', svg: H.SVG1.solidFig('sphere') });
    },
    function () { // T06 生活實物：球體
      var obj = H.pick(['Un ballon de basket', 'Une balle de ping-pong', 'ballon de foot', 'Une bille en verre']);
      return H.mkQ(1, '"' + obj + ' » ressemble le plus à quel solide ?',
        'Sphère', ['Cylindre', 'Cône', 'Prisme'],
        obj + ' a une forme toute ronde : c\'est une sphère.', { mode: 'mc' });
    },
    function () { // T07 生活實物：圓柱
      var obj = H.pick(['Une canette de soda', 'Un rouleau de papier toilette', 'Une boîte cylindrique de chips', 'Une pile cylindrique']);
      return H.mkQ(1, '"' + obj + ' » ressemble le plus à quel solide ?',
        'Cylindre', ['Prisme', 'Cône', 'Sphère'],
        obj + ' a deux faces planes circulaires (haut et bas) et une surface courbe au milieu : c\'est un cylindre.', { mode: 'mc' });
    },
    function () { // T08 生活實物：角柱
      var obj = H.pick(['Une boîte de mouchoirs', 'Une boîte à chaussures', 'Un Rubik\'s Cube', 'Une brique rectangulaire']);
      return H.mkQ(1, '"' + obj + ' » ressemble le plus à quel solide ?',
        'Prisme', ['Cylindre', 'Pyramide', 'Cône'],
        obj + ' n\'a que des faces planes et deux bases identiques : c\'est un prisme.', { mode: 'mc' });
    },
    function () { // T09 生活實物：圓錐
      var obj = H.pick(['Un cornet de glace', 'Un chapeau d\'anniversaire pointu', 'Un cône de signalisation routière', 'Un chapeau de sapin de Noël pointu']);
      return H.mkQ(1, '"' + obj + ' » ressemble le plus à quel solide ?',
        'Cône', ['Pyramide', 'Cylindre', 'Sphère'],
        obj + ' a une base circulaire et un sommet pointu : c\'est un cône.', { mode: 'mc' });
    },
    function () { // T10 最容易向任意方向滾動的立體
      return H.mkQ(1, 'Si on le pousse doucement sur une table plate, quel solide roule le plus facilement dans 【toutes les directions】 ?',
        'Sphère', ['Prisme', 'Pyramide', 'Cube'],
        'La sphère n\'a qu\'une surface courbe et aucune face plane : elle roule très facilement dans toutes les directions.', { mode: 'mc' });
    },
    function () { // T11 全都是平面的立體
      var pickPrism = H.ri(0, 1) === 1;
      var ans = pickPrism ? 'Prisme' : 'Pyramide';
      return H.mkQ(1, 'Lequel des solides suivants n\'a 【que des faces planes】, sans aucune surface courbe ?',
        ans, ['Cylindre', 'Cône', 'Sphère'],
        ans + ': toutes ses faces sont planes ; le cylindre, le cône et la sphère ont une surface courbe.', { mode: 'mc' });
    },
    function () { // T12 圓柱有多少個平面
      return H.mkQ(1, 'Combien de 【faces planes】 possède un cylindre ?',
        '2 pièces', ['1 pièce', '0', '3'],
        'Le cylindre n\'a que 2 faces planes circulaires (en haut et en bas) et 1 surface courbe au milieu.', { mode: 'fill' });
    },
    function () { // T13 [SVG][陷阱] 圓柱既可疊起又可滾動
      return H.mkQ(2, 'À propos du « cylindre » ci-dessous, quelle affirmation est 【exacte】 ?',
        'On peut l\'empiler de façon stable sur sa face plane et le faire rouler sur le côté sur sa surface courbe',
        ['Il ne peut pas rouler du tout, il peut seulement être empilé', 'Il peut seulement rouler et ne peut jamais tenir debout de façon stable', 'Il a un sommet pointu'],
        'Le cylindre a 2 faces planes et 1 surface courbe : debout, on peut l\'empiler ; couché, il peut rouler !',
        { mode: 'mc', trap: 'Croire qu\'un cylindre ne peut que rouler ou ne peut qu\'être empilé', svg: H.SVG1.solidFig('cylinder') });
    },
    function () { // T14 [SVG][陷阱] 角錐 vs 圓錐分別
      return H.mkQ(2, 'La pyramide et le cône ont tous deux un sommet pointu, mais quel solide 【n\'a aucune surface courbe】 ?',
        'Pyramide', ['Cône', 'Aucun des deux n\'a de surface courbe', 'Tous les deux ont une surface courbe'],
        'Les faces latérales et la base d\'une pyramide sont toutes planes ; la surface latérale d\'un cône est courbe !',
        { mode: 'mc', trap: 'Confondre si la pyramide et le cône ont une surface courbe', svg: H.SVG1.solidFig('pyramid') });
    },
    function () { // T15 [SVG][陷阱] 立體斜放／倒轉仍是原來的立體
      var pair = H.pick([
        ['Cône', 'cone', 'Si l\'on tient un cornet de glace (cône) à l\'envers, la pointe vers le bas'],
        ['Cylindre', 'cylinder', 'Si l\'on pose une canette de soda (cylindre) couchée à plat sur la table'],
        ['Prisme', 'prism', 'Si l\'on pose une boîte de mouchoirs (prisme) debout à la verticale']
      ]);
      var others = ['Prisme', 'Cylindre', 'Cône', 'Sphère'].filter(function (x) { return x !== pair[0]; });
      return H.mkQ(2, pair[2] + ', à quel solide appartient-il maintenant ?',
        pair[0], others,
        'Changer l\'orientation ne change pas la forme du solide ; cela reste le solide suivant : ' + pair[0] + '!',
        { mode: 'mc', trap: 'Croire à tort que changer l\'orientation change la catégorie du solide', svg: H.SVG1.solidFig(pair[1]) });
    },
    function () { // T16 [陷阱] 球體有多少個平面？（0 個！）
      return H.mkQ(2, 'Combien de 【faces planes】 possède une sphère ?',
        '0', ['1 pièce', '2 pièces', '4'],
        'Toute la surface d\'une sphère est courbe, sans aucune face plane : le nombre de faces planes est donc 0 !',
        { mode: 'mc', trap: 'Confondre l\'unique surface courbe d\'une sphère avec 1 face plane' });
    },
    function () { // T17 [陷阱] 疊高塔最底層哪一種不能穩穩承托？
      return H.mkQ(2, 'Des enfants veulent empiler des blocs pour faire une haute tour. Lequel des solides suivants est 【le moins adapté】 pour être placé tout en bas et supporter d\'autres blocs ?',
        'Sphère', ['Cube (prisme)', 'Pavé droit (prisme)', 'Cylindre posé debout'],
        'La sphère n\'a pas de face plane : placée tout en bas, elle va rouler et ne pourra pas supporter de façon stable les blocs au-dessus !',
        { mode: 'mc', trap: 'Ne pas tenir compte du fait que la surface d\'appui doit être plane' });
    },
    function () { // T18 [陷阱] 圓柱和圓錐的共同特徵
      return H.mkQ(2, 'Qu\'ont en commun le « cylindre » et le « cône » ?',
        'Tous deux ont une base circulaire et une surface courbe',
        ['Tous deux ont un sommet pointu', 'Tous deux ont 2 faces planes', 'Tous deux sont uniquement composés de faces planes'],
        'Le cylindre et le cône ont tous deux une surface courbe et une base plane circulaire (le cylindre a 2 bases circulaires sans sommet pointu ; le cône a 1 base circulaire et 1 sommet pointu).',
        { mode: 'mc', trap: 'Confondre les caractéristiques communes aux solides à deux bases et aux solides à sommet pointu' });
    },
    function () { // T19 [高階] 組合模型中點數「有曲面」的立體（過濾干擾項！）
      var nPrism = H.ri(3, 6), nPyr = H.ri(1, 3), nCyl = H.ri(2, 5), nCone = H.ri(1, 4), nSph = H.ri(1, 3);
      var curved = nCyl + nCone + nSph;
      var tot = nPrism + nPyr + curved;
      var name = H.pick(H.NAMES);
      return H.mkQ(3, name + ' a utilisé ' + nPrism + ' prisme(s), ' + nPyr + ' pyramide(s), ' + nCyl + ' cylindre(s), ' + nCone + ' cône(s) et ' + nSph + ' sphère(s) pour construire un château. Combien de ces solides 【ont une surface courbe】 au total ?',
        curved + ' pommes', [tot + ' pommes', (nCyl + nSph) + ' pommes', (nPrism + nPyr) + ' pommes'],
        'Les solides ayant une surface courbe sont le cylindre, le cône et la sphère : ' + nCyl + ' + ' + nCone + ' + ' + nSph + ' = ' + curved + ' au total (les prismes et les pyramides n\'ont que des faces planes, on ne les compte pas !).',
        { mode: 'fill', trap: 'Tri et classification avancés : oublier le cône ou compter à tort les prismes et pyramides' });
    },
    function () { // T20 [高階] 蒙眼摸立體推理（三維特徵配對）
      var riddles = [
        { clue: 'Il a 1 sommet pointu, une base circulaire plane et une surface latérale courbe', ans: 'Cône', wr: ['Pyramide', 'Cylindre', 'Sphère'] },
        { clue: 'Il n\'a pas de sommet pointu, il a 2 faces planes circulaires de même taille et il roule quand on le couche', ans: 'Cylindre', wr: ['Cône', 'Prisme', 'Sphère'] },
        { clue: 'Il a 1 sommet pointu et, au toucher, toutes ses faces sont planes, sans aucune surface courbe', ans: 'Pyramide', wr: ['Cône', 'Prisme', 'Cylindre'] }
      ];
      var r = H.pick(riddles);
      return H.mkQ(3, 'Il y a un solide dans la boîte mystère. Léo y glisse la main pour le toucher et dit : « ' + r.clue + '. » Quel est ce solide ?',
        r.ans, r.wr,
        'D\'après l\'indice « ' + r.clue + ' », on peut en déduire qu\'il s\'agit forcément de : ' + r.ans + '!',
        { mode: 'mc', trap: 'Raisonnement avancé par synthèse des propriétés' });
    }
  ];

  // =========================================================================
  // 13. MATH-P1-13-SHAPES2D：平面圖形（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-13-SHAPES2D'] = [
    function () { // T01 [SVG] 辨認三角形
      return H.mkQ(1, 'Quelle est la figure plane représentée ci-dessous ?',
        'Triangle', ['Quadrilatère', 'Pentagone', 'Cercle'],
        'La figure est délimitée par 3 lignes droites et possède 3 angles : c\'est un triangle.',
        { mode: 'mc', svg: H.SVG1.shape2D('tri') });
    },
    function () { // T02 [SVG] 辨認四邊形
      return H.mkQ(1, 'Quelle est la figure plane représentée ci-dessous ?',
        'Quadrilatère', ['Triangle', 'Pentagone', 'Hexagone'],
        'La figure est délimitée par 4 lignes droites : c\'est un quadrilatère.',
        { mode: 'mc', svg: H.SVG1.shape2D('quad') });
    },
    function () { // T03 [SVG] 辨認五邊形
      return H.mkQ(1, 'Compte le nombre de côtés droits : quelle est la figure plane ci-dessous ?',
        'Pentagone', ['Quadrilatère', 'Hexagone', 'Triangle'],
        'On compte 5 côtés droits, donc c\'est un pentagone.',
        { mode: 'mc', svg: H.SVG1.shape2D('pent') });
    },
    function () { // T04 [SVG] 辨認六邊形
      return H.mkQ(1, 'Compte le nombre de côtés droits : quelle est la figure plane ci-dessous ?',
        'Hexagone', ['Pentagone', 'Quadrilatère', 'Triangle'],
        'On compte 6 côtés droits, donc c\'est un hexagone.',
        { mode: 'mc', svg: H.SVG1.shape2D('hex') });
    },
    function () { // T05 [SVG] 辨認圓形
      return H.mkQ(1, 'Quelle est la figure plane représentée ci-dessous ?',
        'Cercle', ['Sphère', 'Triangle', 'Quadrilatère'],
        'C\'est un cercle plat (attention : la sphère est un solide en 3D, la figure plane s\'appelle un cercle).',
        { mode: 'mc', svg: H.SVG1.shape2D('circle') });
    },
    function () { // T06 多邊形有幾條直邊
      var p = H.pick([['Triangle', 3], ['Quadrilatère', 4], ['Pentagone', 5], ['Hexagone', 6]]);
      var wr = [3, 4, 5, 6].filter(function (n) { return n !== p[1]; }).map(function (n) { return n + ' côtés'; });
      return H.mkQ(1, 'Combien de côtés droits possède un ' + p[0] + '?',
        p[1] + ' côtés', wr,
        p[0] + ' est formé de ' + p[1] + ' côtés droits.', { mode: 'fill' });
    },
    function () { // T07 由邊數定形狀名稱
      var p = H.pick([['Triangle', 3], ['Quadrilatère', 4], ['Pentagone', 5], ['Hexagone', 6]]);
      var wr = ['Triangle', 'Quadrilatère', 'Pentagone', 'Hexagone'].filter(function (s) { return s !== p[0]; });
      return H.mkQ(1, 'Une figure plane fermée est délimitée par exactement ' + p[1] + ' lignes droites. Quelle est cette figure ?',
        p[0], wr,
        'est formé de ' + p[1] + ' lignes droites forment une figure fermée qui est un ' + p[0] + '。', { mode: 'mc' });
    },
    function () { // T08 圓形有多少條直邊
      return H.mkQ(1, 'Combien de 【côtés droits】 possède un cercle ?',
        '0', ['1 côté', '2 côtés', '4 côtés'],
        'Un cercle est délimité par 1 seule ligne courbe fermée et n\'a aucun côté droit (0).', { mode: 'fill' });
    },
    function () { // T09 生活物件平面形狀配對
      var items = [
        ['La face d\'une carte Octopus', 'Quadrilatère', ['Triangle', 'Cercle', 'Pentagone']],
        ['La face d\'une pièce de 1 dollar', 'Cercle', ['Quadrilatère', 'Triangle', 'Hexagone']],
        ['La surface d\'une équerre', 'Triangle', ['Quadrilatère', 'Cercle', 'Pentagone']],
        ['Chaque alvéole d\'une ruche', 'Hexagone', ['Quadrilatère', 'Triangle', 'Cercle']]
      ];
      var it = H.pick(items);
      return H.mkQ(1, '"' + it[0] + ' » : quelle est sa forme ?',
        it[1], it[2],
        it[0] + ' a pour forme : ' + it[1] + '。', { mode: 'mc' });
    },
    function () { // T10 飲管圍多邊形
      var n = H.pick([3, 4, 5, 6]);
      var map = { 3: 'Triangle', 4: 'Quadrilatère', 5: 'Pentagone', 6: 'Hexagone' };
      var wr = ['Triangle', 'Quadrilatère', 'Pentagone', 'Hexagone'].filter(function (s) { return s !== map[n]; });
      return H.mkQ(1, 'Avec ' + n + ' pailles droites reliées bout à bout pour former une figure fermée, quelle figure obtient-on ?',
        map[n], wr,
        n + ' pailles droites correspondent à ' + n + ' côtés droits, ce qui forme : ' + map[n] + '。', { mode: 'mc' });
    },
    function () { // T11 釘板橡筋數頂點（角）
      var p = H.pick([['Triangle', 3], ['Pentagone', 5], ['Hexagone', 6]]);
      var wr = [3, 4, 5, 6].filter(function (x) { return x !== p[1]; }).map(function (x) { return x + ' œufs'; });
      return H.mkQ(1, 'Sur un géoplan, on forme avec un élastique : ' + p[0] + '. Combien d\'angles cette figure possède-t-elle au total ?',
        p[1] + ' œufs', wr,
        p[0] + ' Il y a ' + p[1] + ' côtés et ' + p[1] + ' angles.', { mode: 'fill' });
    },
    function () { // T12 區分平面圖形與立體圖形
      var ans = H.pick(['Pentagone', 'Hexagone', 'Triangle', 'Cercle']);
      return H.mkQ(1, 'Lequel des éléments suivants est une figure plane (et non un solide) ?',
        ans, ['Sphère', 'Cylindre', 'Pyramide'],
        ans + ' est une figure plane ; la sphère, le cylindre et la pyramide sont des solides.', { mode: 'mc' });
    },
    function () { // T13 [SVG][陷阱] 用立體底面印出平面圖形
      var cases = [
        ['Cylindre', 'cylinder', 'Cercle', ['Triangle', 'Quadrilatère', 'Pentagone']],
        ['Cône', 'cone', 'Cercle', ['Triangle', 'Quadrilatère', 'Hexagone']],
        ['Pavé droit (prisme quadrangulaire)', 'prism', 'Quadrilatère', ['Cercle', 'Triangle', 'Pentagone']]
      ];
      var c = H.pick(cases);
      return H.mkQ(2, 'Si l\'on trempe la base plate d\'un « ' + c[0] + ' » dans de l\'encre et qu\'on l\'applique sur une feuille blanche, quelle figure plane obtient-on ?',
        c[2], c[3],
        c[0] + ' a pour base : ' + c[2] + ', donc la figure imprimée est : ' + c[2] + '!',
        { mode: 'mc', trap: 'Confusion entre le nom du solide et la forme plane de sa base', svg: H.SVG1.solidFig(c[1]) });
    },
    function () { // T14 [陷阱] 旋轉圖形形狀不變
      return H.mkQ(2, 'Si l\'on fait pivoter un carré en biais (un sommet pointé vers le haut), est-ce toujours un quadrilatère ?',
        'Oui, c\'est toujours un carré (et donc un quadrilatère)',
        ['Non, il est devenu un triangle', 'Non, il est devenu un pentagone', 'Non, il est devenu un cercle'],
        'Faire pivoter une figure ne change ni le nombre de côtés ni sa forme : cela reste un carré et un quadrilatère !',
        { mode: 'mc', trap: 'Croit à tort qu\'un carré incliné n\'est plus un carré ni un quadrilatère' });
    },
    function () { // T15 [陷阱] 沒有封閉（有缺口）不算多邊形
      return H.mkQ(2, 'Chloé a tracé 4 lignes droites, mais deux d\'entre elles ne se rejoignent pas (il reste une ouverture). Cette figure est-elle un quadrilatère ?',
        'Non, parce qu\'elle n\'est pas fermée',
        ['Oui, parce qu\'il y a 4 lignes droites', 'Oui, parce qu\'elle a des côtés droits', 'Oui, c\'est un pentagone'],
        'Un polygone doit être formé de lignes droites reliées bout à bout et entièrement fermées ; s\'il y a une ouverture, ce n\'est pas un quadrilatère !',
        { mode: 'mc', trap: 'Oublie qu\'un polygone doit obligatoirement être fermé' });
    },
    function () { // T16 [陷阱] 含曲線邊不算三角形／多邊形
      return H.mkQ(2, 'Une part de pizza est délimitée par « 2 lignes droites et 1 ligne courbe » (un secteur circulaire). Est-ce un triangle ?',
        'Non, parce qu\'un triangle doit être entièrement formé de lignes droites',
        ['Oui, parce qu\'il y a exactement 3 côtés', 'Oui, c\'est un quadrilatère', 'Oui, parce qu\'elle a des angles pointus'],
        'Les 3 côtés d\'un triangle doivent tous être des lignes droites : dès qu\'il y a une ligne courbe, ce n\'est plus un triangle !',
        { mode: 'mc', trap: 'Oublie que tous les côtés d\'un polygone doivent être des lignes droites' });
    },
    function () { // T17 [陷阱] 兩個正方形拼在一起變什麼形？
      return H.mkQ(2, 'En collant 2 carrés identiques côte à côte, quelle figure forme le contour extérieur ?',
        'Un rectangle (quadrilatère)', ['Un octogone', 'Hexagone', 'Triangle'],
        'En assemblant deux carrés côte à côte, le contour extérieur n\'a toujours que 4 côtés droits : c\'est un rectangle (quadrilatère), et en aucun cas un octogone !',
        { mode: 'mc', trap: 'Additionne à tort le nombre de côtés pour répondre octogone' });
    },
    function () { // T18 [陷阱] 香港集合包容概念：正方形與長方形均屬四邊形
      return H.mkQ(2, 'Selon la classification mathématique du primaire à Hong Kong, laquelle de ces affirmations est exacte ?',
        'Les carrés et les rectangles sont tous deux des quadrilatères',
        ['Seuls les rectangles sont des quadrilatères, pas les carrés', 'Seuls les carrés sont des quadrilatères, pas les rectangles', 'Les carrés, les rectangles et les cercles sont tous des quadrilatères'],
        'Toute figure plane fermée formée de 4 lignes droites est un quadrilatère, donc les carrés et les rectangles sont bien des quadrilatères !',
        { mode: 'mc', trap: 'Oublie que les carrés et les rectangles appartiennent tous deux aux quadrilatères' });
    },
    function () { // T19 [高階] 長方形紙剪去 1 隻角變成五邊形！
      return H.mkQ(3, 'Une feuille de papier rectangulaire a 4 angles à l\'origine. Si l\'on coupe droit un de ses petits coins, quelle figure obtient-on avec le grand morceau restant ?',
        'Pentagone', ['Triangle', 'Quadrilatère', 'Hexagone'],
        'En coupant 1 petit coin, on crée 1 nouveau côté oblique : on passe de 4 côtés à 5 côtés, c\'est donc un pentagone !',
        { mode: 'mc', trap: 'Repérage spatial avancé : croit à tort qu\'en coupant 1 angle il n\'en reste que 3 (triangle)' });
    },
    function () { // T20 [高階] 數組合隱藏圖形（2 小拼 1 大 ＝ 3 個）
      var isSq = H.ri(0, 1) === 1;
      if (isSq) {
        return H.mkQ(3, 'On dessine 2 petits carrés identiques collés côte à côte (1 case à gauche et 1 case à droite). Combien de quadrilatères peut-on compter au total dans cette figure ?',
          '3', ['2 pièces', '4', '1 pièce'],
          '1 petit carré à gauche + 1 petit carré à droite + 1 grand rectangle formé par l\'ensemble = 3 quadrilatères au total !',
          { mode: 'fill', trap: 'Dénombrement combiné avancé : oublie de compter le grand quadrilatère extérieur' });
      }
      return H.mkQ(3, 'Dans un grand triangle, on trace un segment du sommet jusqu\'à la base pour le diviser en 2 petits triangles (gauche et droite). Combien de triangles peut-on compter au total sur la figure ?',
        '3', ['2 pièces', '4', '1 pièce'],
        '1 petit triangle à gauche + 1 petit triangle à droite + 1 grand triangle entier = 3 triangles au total !',
        { mode: 'fill', trap: 'Dénombrement combiné avancé : oublie de compter le grand triangle extérieur' });
    }
  ];

  // =========================================================================
  // 14. MATH-P1-14-LINES：直線與曲線（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-14-LINES'] = [
    function () { // T01 [SVG] 辨認直線
      return H.mkQ(1, 'Quelle sorte de ligne est dessinée ci-dessous ?',
        'Ligne droite', ['Ligne courbe', 'Cercle', 'Pyramide'],
        'Cette ligne est bien droite et sans courbure : c\'est une ligne droite.',
        { mode: 'mc', svg: H.SVG1.lineFig('straight') });
    },
    function () { // T02 [SVG] 辨認曲線
      return H.mkQ(1, 'Quelle sorte de ligne est dessinée ci-dessous ?',
        'Ligne courbe', ['Ligne droite', 'Carré', 'Triangle'],
        'Cette ligne est courbée et ondulée : c\'est une ligne courbe.',
        { mode: 'mc', svg: H.SVG1.lineFig('curve') });
    },
    function () { // T03 [SVG] 同時有直線和曲線的圖形
      return H.mkQ(1, 'Observe le contour du demi-cercle ci-dessous : de quelles lignes est-il composé ?',
        'À la fois une ligne droite et une ligne courbe', ['Uniquement des lignes droites', 'Uniquement des lignes courbes', 'Aucune ligne'],
        'Le bas du demi-cercle est une ligne droite et le dessus arqué est une ligne courbe : il y a donc les deux.',
        { mode: 'mc', svg: H.SVG1.lineFig('both') });
    },
    function () { // T04 畫直線的文具
      return H.mkQ(1, 'Pour tracer une ligne bien droite dans un cahier, quel objet de papeterie faut-il utiliser ?',
        'Une règle', ['Une pièce de monnaie ronde', 'Une gomme', 'Un taille-crayon'],
        'Le bord droit d\'une règle permet de tracer une ligne bien droite.', { mode: 'mc' });
    },
    function () { // T05 生活物件找直線
      var straightObj = H.pick(['Le bord droit d\'un livre', 'Le bord droit d\'un tableau noir', 'Un lacet bien tendu', 'Le bord d\'un cadre de porte']);
      return H.mkQ(1, 'Lequel de ces exemples du quotidien ressemble le plus à une ligne droite ?',
        straightObj, ['Un arc-en-ciel dans le ciel', 'Un cerceau rond', 'Le contour courbé d\'une banane'],
        straightObj + ' est bien droit et sans courbure : c\'est un exemple de ligne droite.', { mode: 'mc' });
    },
    function () { // T06 生活物件找曲線
      var curveObj = H.pick(['Un arc-en-ciel dans le ciel', 'Un cerceau rond', 'Un ruban ondulé', 'Le bord d\'une banane']);
      return H.mkQ(1, 'Lequel de ces exemples du quotidien ressemble le plus à une ligne courbe ?',
        curveObj, ['Le bord d\'une règle', 'Le bord d\'un manuel de mathématiques', 'Un élastique bien tendu'],
        curveObj + ' est courbé : il s\'agit d\'une ligne courbe.', { mode: 'mc' });
    },
    function () { // T07 圓形只有曲線
      return H.mkQ(1, 'De quelles lignes le contour d\'un « cercle » est-il composé ?',
        'Uniquement des lignes courbes', ['Uniquement des lignes droites', 'À la fois une ligne droite et une ligne courbe', 'Uniquement 4 lignes droites'],
        'Un cercle est délimité par 1 ligne courbe régulière, sans aucune ligne droite.', { mode: 'mc' });
    },
    function () { // T08 三角形／正方形／長方形只有直線
      var shape = H.pick(['Triangle', 'Carré', 'Rectangle', 'Pentagone']);
      return H.mkQ(1, '"' + shape + ' » : de quelles lignes son contour est-il composé ?',
        'Uniquement des lignes droites', ['Uniquement des lignes courbes', 'À la fois une ligne droite et une ligne courbe', 'Aucune ligne droite'],
        shape + ': tous ses côtés sont des lignes droites.', { mode: 'mc' });
    },
    function () { // T09 大楷字母只有直線
      var ch = H.pick(['A', 'E', 'F', 'H', 'L', 'T', 'Z']);
      return H.mkQ(1, 'La lettre majuscule d\'imprimerie « ' + ch + ' » est composée de quelles lignes ?',
        'Uniquement des lignes droites', ['Uniquement des lignes courbes', 'À la fois une ligne droite et une ligne courbe', 'Uniquement des cercles'],
        'La lettre ' + ch + ' est tracée uniquement avec des lignes droites.', { mode: 'mc' });
    },
    function () { // T10 大楷字母只有曲線
      var ch = H.pick(['C', 'O', 'S']);
      return H.mkQ(1, 'La lettre majuscule d\'imprimerie « ' + ch + ' » est composée de quelles lignes ?',
        'Uniquement des lignes courbes', ['Uniquement des lignes droites', 'À la fois une ligne droite et une ligne courbe', 'Uniquement 2 lignes droites'],
        'La lettre ' + ch + ' a une forme entièrement courbée, uniquement avec des lignes courbes.', { mode: 'mc' });
    },
    function () { // T11 阿拉伯數字線條分類
      var isCur = H.ri(0, 1) === 1;
      var num = isCur ? H.pick(['0', '3', '8']) : H.pick(['1', '4', '7']);
      return H.mkQ(1, 'Le chiffre standard « ' + num + ' » est composée de quelles lignes ?',
        isCur ? 'Uniquement des lignes courbes' : 'Uniquement des lignes droites',
        [isCur ? 'Uniquement des lignes droites' : 'Uniquement des lignes courbes', 'À la fois une ligne droite et une ligne courbe', 'Aucune ligne du tout'],
        'Le chiffre ' + num + (isCur ? ' est uniquement composé de lignes courbes.' : ' est uniquement composé de lignes droites.'), { mode: 'mc' });
    },
    function () { // T12 兩點間直線最短
      var name = H.pick(H.NAMES);
      return H.mkQ(1, name + ' Pour aller de la maison à l\'école, il y a deux chemins : le chemin A est une ligne droite, et le chemin B est une ligne courbe sinueuse. Quel chemin est le plus court ?',
        'Le chemin A (la ligne droite est plus courte)', ['Le chemin B (la ligne courbe est plus courte)', 'Les deux chemins ont la même longueur', 'Impossible de comparer'],
        'Entre deux points, la ligne droite est le chemin le plus court !', { mode: 'mc' });
    },
    function () { // T13 [SVG][陷阱] 斜放的線仍是直線！
      return H.mkQ(2, 'La ligne ci-dessous est tracée en biais (elle n\'est ni horizontale ni verticale). De quel type de ligne s\'agit-il ?',
        'Ligne droite', ['Ligne courbe', 'Mi-droite, mi-courbe', 'Un arc de cercle'],
        'Tant qu\'une ligne est bien droite et sans courbure, qu\'elle soit horizontale, verticale ou oblique, c\'est toujours une ligne droite !',
        { mode: 'mc', trap: 'Croit à tort qu\'une ligne oblique n\'est pas une ligne droite', svg: H.SVG1.lineFig('straight') });
    },
    function () { // T14 [陷阱] 同時有直線和曲線的大楷字母
      var ch = H.pick(['B', 'D', 'P', 'R']);
      return H.mkQ(2, 'La lettre majuscule d\'imprimerie « ' + ch + ' » est composée de quelles lignes ?',
        'À la fois une ligne droite et une ligne courbe', ['Uniquement des lignes courbes', 'Uniquement des lignes droites', 'Uniquement 1 ligne droite'],
        'La lettre ' + ch + ' possède une ligne droite à gauche et une ligne courbe à droite : il y a les deux !',
        { mode: 'mc', trap: 'A manqué la partie droite et a répondu à tort uniquement des lignes courbes' });
    },
    function () { // T15 [陷阱] 折線（Z 字形／閃電形）全部都是直線！
      return H.mkQ(2, 'Emma a tracé avec une règle une ligne brisée en forme de « Z » comme un éclair. Cette figure contient-elle des lignes courbes ?',
        'Non, ce sont uniquement des lignes droites', ['Oui, parce qu\'elle change de direction', 'Ce sont uniquement des lignes courbes', 'Il y a 2 lignes courbes et 1 ligne droite'],
        'Une ligne brisée avec des angles pointus est formée de plusieurs lignes droites reliées entre elles : il n\'y a aucune ligne courbe !',
        { mode: 'mc', trap: 'Confond à tort une ligne brisée avec une ligne courbe' });
    },
    function () { // T16 [陷阱] 繩子放鬆 vs 拉緊的變化
      return H.mkQ(2, 'Un fil de laine posé sur la table forme des vagues (ligne courbe). Si on tire fort sur ses deux extrémités pour le tendre, quelle sorte de ligne devient-il ?',
        'Ligne droite', ['C\'est toujours une ligne courbe', 'Cercle', 'À la fois une ligne droite et une ligne courbe'],
        'En tendant un fil souple pour qu\'il soit bien droit, la ligne courbe devient une ligne droite !',
        { mode: 'mc', trap: 'N\'a pas remarqué que la nature de la ligne change quand l\'objet est tendu' });
    },
    function () { // T17 [SVG][陷阱] 數半圓有幾條直線和幾條曲線
      return H.mkQ(2, 'Observe le demi-cercle ci-dessous : combien de lignes droites et combien de lignes courbes composent son contour au total ?',
        '1 ligne droite et 1 ligne courbe', ['0 ligne droite et 1 ligne courbe', '2 lignes droites et 1 ligne courbe', '1 ligne droite et 2 lignes courbes'],
        'Le bas du demi-cercle est 1 ligne droite, et l\'arc du haut est 1 ligne courbe !',
        { mode: 'mc', trap: 'Oubli de compter la ligne droite au bas du demi-cercle', svg: H.SVG1.lineFig('both') });
    },
    function () { // T18 [陷阱] 操場跑道形（兩直道＋兩彎道）
      return H.mkQ(2, 'La piste du terrain de sport de l\'école a deux longues lignes droites et deux virages courbes aux extrémités. De quelles lignes est composé le contour de la piste ?',
        '2 lignes droites et 2 lignes courbes', ['Seulement 1 ligne courbe', '4 lignes droites', '1 ligne droite et 1 ligne courbe'],
        'Les côtés gauche et droit de la piste sont 2 lignes droites, et les deux extrémités sont 2 lignes courbes : ensemble, il y a des lignes droites et des lignes courbes !',
        { mode: 'mc', trap: 'Confusion entre toute la piste et un cercle composé uniquement de lignes courbes' });
    },
    function () { // T19 [高階] 漢字筆畫純直線辨別
      var straightChar = H.pick(['Dizaines', '工', '王', '土']);
      return H.mkQ(3, 'Parmi les caractères chinois imprimés suivants, lequel est entièrement composé de lignes droites, sans aucun trait courbe ?',
        '"' + straightChar + '"', ['« 九 »', '« 心 »', '« 乙 »'],
        '"' + straightChar + ' » est uniquement composé de traits horizontaux et verticaux droits ; tandis que « 九, 心, 乙 » ont tous des traits courbes !',
        { mode: 'mc', trap: 'Observation géométrique avancée de caractères' });
    },
    function () { // T20 [高階] 拱門外框（長方形上方接半圓，不計內部重疊邊！）
      return H.mkQ(3, 'Le contour d\'une fenêtre en arche est formé en assemblant « 1 rectangle en bas » et « 1 demi-cercle en haut » sans ligne de séparation au milieu. Combien de lignes droites et de lignes courbes compte le contour de cette arche ?',
        '3 lignes droites et 1 ligne courbe', ['4 lignes droites et 1 ligne courbe', '2 lignes droites et 2 lignes courbes', '3 lignes droites et 2 lignes courbes'],
        'Le contour de l\'arche n\'a que 3 lignes droites (gauche, droite et bas, car le haut du rectangle est à l\'intérieur et ne fait pas partie du contour), plus 1 ligne courbe en demi-cercle en haut !',
        { mode: 'mc', trap: 'Contour composé avancé : erreur en comptant le côté caché intérieur pour obtenir 4 lignes droites' });
    }
  ];

  // =========================================================================
  // 15. MATH-P1-15-POSITION：基本方向與相對位置（20 種題型）
  // =========================================================================
  var ROW_SETS = [
    ['pomme', 'banane', 'orange', 'poire', 'raisin'],
    ['chaton', 'chiot', 'lapin', 'ourson', 'caneton'],
    ['Crayon', 'Une gomme', 'Une règle', 'ciseaux', 'cartable'],
    ['bus', 'taxi', 'tramway', 'minibus', 'vélo']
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
      return H.mkQ(1, 'Observe l\'image ci-dessous : lequel est tout à gauche ?',
        items[0], [items[4], items[1], items[2]],
        'La case la plus proche de la flèche « ← Gauche » est « ' + items[0] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T02 [SVG] 最右邊是哪一個
      var items = pickRow();
      return H.mkQ(1, 'Observe l\'image ci-dessous : lequel est tout à droite ?',
        items[4], [items[0], items[3], items[2]],
        'La case la plus proche de la flèche « Droite → » est « ' + items[4] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T03 [SVG] 某物品的左邊是哪一個
      var items = pickRow(), k = H.ri(1, 4);
      var wr = otherItems(items, k - 1);
      return H.mkQ(1, 'Observe l\'image ci-dessous : par rapport à « ' + items[k] + ' », lequel est juste à gauche ?',
        items[k - 1], wr,
        'Parmi les quatre nombres « ' + items[k] + ' », une case à gauche, c\'est « ' + items[k - 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T04 [SVG] 某物品的右邊是哪一個
      var items = pickRow(), k = H.ri(0, 3);
      var wr = otherItems(items, k + 1);
      return H.mkQ(1, 'Observe l\'image ci-dessous : par rapport à « ' + items[k] + ' », lequel est juste à droite ?',
        items[k + 1], wr,
        'Parmi les quatre nombres « ' + items[k] + ' », une case à droite, c\'est « ' + items[k + 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T05 [SVG] 在 A 和 B 之間的是哪一個
      var items = pickRow(), k = H.ri(1, 3);
      var wr = otherItems(items, k);
      return H.mkQ(1, 'Observe l\'image ci-dessous : lequel est placé entre « ' + items[k - 1] + ' » et « ' + items[k + 1] + ' » ?',
        items[k], wr,
        'Entre « ' + items[k - 1] + ' » et « ' + items[k + 1] + ' », celui du milieu est « ' + items[k] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T06 [SVG] 正中間的是哪一個
      var items = pickRow();
      return H.mkQ(1, 'Observe l\'image ci-dessous : parmi les 5 objets, lequel est exactement au milieu ?',
        items[2], [items[1], items[3], items[0]],
        'Le milieu de 5 objets est le 3e, soit « ' + items[2] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T07 [SVG] 由左數起第 N 個
      var items = pickRow(), n = H.ri(2, 4);
      var wr = otherItems(items, n - 1);
      return H.mkQ(1, 'Observe l\'image ci-dessous : en comptant depuis la gauche, quel est l\'objet en position ' + n + ' ?',
        items[n - 1], wr,
        'En comptant de gauche à droite jusqu\'à la case ' + n + ' , c\'est « ' + items[n - 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T08 [SVG] 由右數起第 N 個
      var items = pickRow(), n = H.ri(2, 4);
      var idx = 5 - n;
      var wr = otherItems(items, idx);
      return H.mkQ(1, 'Observe l\'image ci-dessous : en comptant depuis la droite, quel est l\'objet en position ' + n + ' ?',
        items[idx], wr,
        'En comptant de la droite vers la gauche jusqu\'à la case ' + n + ' , c\'est « ' + items[idx] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T09 上、中、下三層書架位置
      var books = H.pick([['livre d\'histoires', 'livre de maths', 'album illustré'], ['peluche', 'cubes', 'ballon de foot']]);
      var askTop = H.ri(0, 1) === 1;
      return H.mkQ(1, 'L\'étagère à jouets a trois niveaux : « ' + books[0] + ' » est placé au-dessus de « ' + books[1] + ' » et en dessous de « ' + books[2] + ' » est placé au-dessus de « ' + books[1] + ' ». Qu\'est-ce qui est placé ' + (askTop ? 'tout en haut' : 'tout en bas') + '?',
        askTop ? books[0] : books[2],
        [books[1], askTop ? books[2] : books[0], 'même hauteur'],
        'L\'ordre de haut en bas est : ' + books[0] + ', ' + books[1] + ', ' + books[2] + '。', { mode: 'mc' });
    },
    function () { // T10 前後排隊順序
      var ps = [H.NAMES[0], H.NAMES[1], H.NAMES[2]];
      var askFront = H.ri(0, 1) === 1;
      return H.mkQ(1, 'En faisant la queue pour acheter des billets, ' + ps[0] + ' est devant ' + ps[1] + ' et derrière ' + ps[2] + ' est devant ' + ps[1] + '. Qui est ' + (askFront ? 'tout devant' : 'tout derrière') + '】?',
        askFront ? ps[0] : ps[2], [ps[1], askFront ? ps[2] : ps[0], 'Impossible à déterminer'],
        'L\'ordre de l\'avant vers l\'arrière est : ' + ps[0] + ' → ' + ps[1] + ' → ' + ps[2] + '。', { mode: 'mc' });
    },
    function () { // T11 [SVG] 某物品的左邊共有多少個
      var items = pickRow(), k = H.ri(1, 4);
      var wr = [0, 1, 2, 3, 4].filter(function (x) { return x !== k; }).slice(0, 3).map(function (x) { return x + ' pommes'; });
      return H.mkQ(1, 'Observe l\'image ci-dessous : par rapport à « ' + items[k] + ' », combien d\'objets y a-t-il à gauche ?',
        k + ' pommes', wr,
        'Pour « ' + items[k] + ' », compte toutes les cases à sa gauche (sans le compter) : il y en a ' + k + ' pommes.',
        { mode: 'fill', svg: H.SVG1.posRow(items) });
    },
    function () { // T12 [SVG] 某物品的右邊共有多少個
      var items = pickRow(), k = H.ri(0, 3), ans = 4 - k;
      var wr = [0, 1, 2, 3, 4].filter(function (x) { return x !== ans; }).slice(0, 3).map(function (x) { return x + ' pommes'; });
      return H.mkQ(1, 'Observe l\'image ci-dessous : par rapport à « ' + items[k] + ' », combien d\'objets y a-t-il à droite ?',
        ans + ' pommes', wr,
        'Pour « ' + items[k] + ' », compte toutes les cases à sa droite (sans le compter) : il y en a ' + ans + ' pommes.',
        { mode: 'fill', svg: H.SVG1.posRow(items) });
    },
    function () { // T13 [SVG][陷阱] 「由右數起」方向混淆陷阱
      var items = pickRow(), n = H.pick([2, 4]);
      var rightIdx = 5 - n, leftTrap = n - 1;
      var rest = items.filter(function (_, i) { return i !== rightIdx && i !== leftTrap; });
      return H.mkQ(2, 'Lis bien la direction : observe l\'image ci-dessous, en comptant depuis la droite, quel est l\'objet en position ' + n + ' ?',
        items[rightIdx], [items[leftTrap], rest[0], rest[1]],
        'Il faut partir de l\'extrémité droite « ' + items[4] + ' » comme 1er et compter vers la gauche : le n° ' + n + ' est « ' + items[rightIdx] + ' » (ne te trompe pas en comptant depuis la gauche pour trouver « ' + items[leftTrap] + '"!)。',
        { mode: 'mc', trap: 'Oubli de « en comptant depuis la droite » et comptage par habitude depuis la gauche', svg: H.SVG1.posRow(items) });
    },
    function () { // T14 [SVG][陷阱] 逆向問句：「A 在誰的左邊？」
      var items = pickRow(), k = H.ri(1, 3);
      var ansIdx = k + 1, trapIdx = k - 1;
      var rest = items.filter(function (_, i) { return i !== ansIdx && i !== trapIdx && i !== k; });
      return H.mkQ(2, 'Lis bien la question ! Observe l\'image ci-dessous : « ' + items[k] + ' » est juste à gauche de quel objet ?',
        items[ansIdx], [items[trapIdx], items[k], rest[0]],
        '"' + items[k] + ' » est, par rapport à « ' + items[ansIdx] + ' », à gauche (attention, on ne demande pas ce qui est à gauche de « ' + items[k] + ' » !).',
        { mode: 'mc', trap: 'Phrase inversée : confusion entre « A est à gauche de qui » et « qui est à gauche de A »', svg: H.SVG1.posRow(items) });
    },
    function () { // T15 [SVG][陷阱] 逆向問句：「A 在誰的右邊？」
      var items = pickRow(), k = H.ri(1, 3);
      var ansIdx = k - 1, trapIdx = k + 1;
      var rest = items.filter(function (_, i) { return i !== ansIdx && i !== trapIdx && i !== k; });
      return H.mkQ(2, 'Lis bien la question ! Observe l\'image ci-dessous : « ' + items[k] + ' » est juste à droite de quel objet ?',
        items[ansIdx], [items[trapIdx], items[k], rest[0]],
        '"' + items[k] + ' » est, par rapport à « ' + items[ansIdx] + ' », à droite (attention, on ne demande pas ce qui est à droite de « ' + items[k] + ' » !).',
        { mode: 'mc', trap: 'Phrase inversée : confusion entre « A est à droite de qui » et « qui est à droite de A »', svg: H.SVG1.posRow(items) });
    },
    function () { // T16 [陷阱] 排隊總人數（前面 a 人、後面 b 人 → 記得加上自己！）
      var name = H.pick(H.NAMES), a = H.ri(3, 7), b = H.ri(3, 7), tot = a + b + 1;
      return H.mkQ(2, 'Les élèves font la queue pour monter dans le bus scolaire : ' + name + ' a ' + a + ' personnes devant et ' + b + ' personnes derrière. Combien de personnes y a-t-il en tout dans cette file ?',
        tot + ' personnes', [(a + b) + ' personnes', (tot + 1) + ' personnes', (a + b - 1) + ' personnes'],
        'Devant : ' + a + ' personnes + ' + name + ' soi-même 1 personne + derrière : ' + b + ' personnes = ' + tot + ' personnes (n\'oublie pas de te compter !).',
        { mode: 'fill', trap: 'Oubli de compter le personnage principal lors du calcul du total de la file' });
    },
    function () { // T17 [陷阱] 排第 N 個 → 前面有 N－1 人！
      var name = H.pick(H.NAMES), n = H.ri(4, 9), ans = n - 1;
      return H.mkQ(2, 'Les élèves font la queue pour recevoir un prix ; en comptant depuis l\'avant, ' + name + ' est en position ' + n + ' pommes. ' + name + ': combien d\'élèves sont devant ?',
        ans + ' enfants', [n + ' enfants', (n + 1) + ' enfants', (ans - 1) + ' enfants'],
        'est en position ' + n + ' signifie qu\'en se comptant soi-même, il y a ' + n + ' personnes, donc devant il y a ' + n + ' − 1 = ' + ans + ' élèves !',
        { mode: 'fill', trap: 'Confusion entre « le rang » et « le nombre de personnes devant »' });
    },
    function () { // T18 [陷阱] 樓層上下移動（由 1 樓或 2 樓往上走 k 層）
      var startF = H.ri(2, 4), up = H.ri(2, 4), endF = startF + up;
      var name = H.pick(H.NAMES);
      return H.mkQ(2, name + ' Au départ au ' + startF + ' e étage, l\'ascenseur monte de ' + up + ' étages : à quel étage arrive-t-on maintenant ?',
        endF + ' e étage', [(endF - 1) + ' e étage', (endF + 1) + ' e étage', Math.abs(startF - up) + ' e étage'],
        'est formé de ' + startF + ' e étage en montant de ' + up + ' étages : ' + startF + ' + ' + up + ' = ' + endF + ' e étage.',
        { mode: 'fill', trap: 'Confusion entre addition et soustraction d\'étages ou oubli de compter des étages' });
    },
    function () { // T19 [高階] 排隊兩端重複計算（由左第 a、由右第 b → a ＋ b － 1！）
      var name = H.pick(H.NAMES), a = H.ri(4, 7), b = H.ri(3, 6), tot = a + b - 1;
      return H.mkQ(3, 'Une rangée d\'enfants prend une photo de groupe : en comptant depuis la gauche, ' + name + ' est en position ' + a + ' , et en comptant depuis la droite, ' + name + ' est en position ' + b + ' . Combien d\'enfants y a-t-il en tout dans cette rangée ?',
        tot + ' enfants', [(a + b) + ' enfants', (a + b + 1) + ' enfants', (tot - 1) + ' enfants'],
        name + ' a été compté(e) deux fois (de gauche à droite et de droite à gauche), il faut donc soustraire 1 fois le doublon : ' + a + ' + ' + b + ' − 1 = ' + tot + ' enfants !',
        { mode: 'fill', trap: 'Problème de file avancé : le personnage principal est compté deux fois sans soustraire 1' });
    },
    function () { // T20 [高階] 面對面左右相反！
      var hand = H.ri(0, 1) === 1 ? 'main droite' : 'main gauche';
      var opp = hand === 'main droite' ? 'côté gauche' : 'côté droit';
      var same = hand === 'main droite' ? 'côté droit' : 'côté gauche';
      return H.mkQ(3, 'M. Chan se tient debout face à toute la classe pour faire la gymnastique du matin. Le professeur lève sa ' + hand + '; pour les élèves assis qui le regardent, de quel côté des élèves se trouve la main levée du professeur ?',
        opp, [same, 'devant', 'derrière'],
        'Lorsque deux personnes sont face à face, la gauche et la droite sont complètement inversées : la ' + hand + ' du professeur se trouvera du ' + opp + '!',
        { mode: 'mc', trap: 'Relativité spatiale avancée : oubli que la gauche et la droite sont inversées face à face' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
