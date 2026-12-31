(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['pt']=r.LM_MATH_BANKS_BY_LANG['pt']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 6 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

/* ============================================================================
   LearnMore HK Primary Math Question Bank — Shared Engine & Vector SVG Kit
   嚴格遵守香港小學數學科擬題規範（香港繁體中文地道術語、60/30/10 比例、
   港式審題陷阱、約至最簡、完整教師詳解與無劇透考卷附圖）
   ============================================================================ */
(function (root) {
  'use strict';

  var NAMES = ['Lucas', 'Sofia', 'Miguel', 'Beatriz', 'Tiago', 'Inês', 'Gonçalo', 'Matilde', 'Diogo', 'Mariana', 'Afonso', 'Leonor', 'Rodrigo', 'Clara', 'Tomás', 'Carolina'];
  var ADULTS = ['Professor Carlos', 'Professora Ana', 'Coordenador Luís', 'Mãe', 'Pai', 'Sra. Silva', 'Tia Helena', 'Sr. António', 'Tio Pedro', 'Sr. Manuel'];
  var SHOPS = ['Papelaria', 'Supermercado', 'Loja de Desporto', 'Livraria', 'Loja de Brinquedos', 'Grande Armazém', 'Loja de Eletrónica', 'Padaria', 'Frutaria', 'Loja de Roupa'];
  var PLACES = ['Escola', 'Biblioteca', 'Pavilhão Desportivo', 'Parque', 'Estação de Metro', 'Centro Comunitário', 'Piscina', 'Centro Comercial', 'Parque de Ciclismo', 'Cais'];
  var ITEMS_STATIONERY = ['Caneta', 'Caderno de exercícios', 'Marcador', 'Régua', 'Estojo', 'Canetas de feltro', 'Pasta', 'Borracha'];
  var ITEMS_SNACK = ['Bolachas', 'Chocolate', 'Sumo', 'Leite', 'Pastel de nata', 'Pão', 'Maçã', 'Laranja', 'Gelado', 'Sandes'];
  var ITEMS_SPORT = ['Ténis', 'Mochila', 'Bola de futebol', 'Raquete de badminton', 'Camisola de desporto', 'Cantil', 'Capacete de ciclismo', 'Óculos de natação'];
  var CLUBS = ['Coro', 'Equipa de basquetebol', 'Clube de programação', 'Equipa de Olimpíadas de Matemática', 'Aula de desenho', 'Equipa de atletismo', 'Equipa de natação', 'Clube de xadrez'];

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
      return r ? (w + ' e ' + r + '/' + d) : String(w);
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
    return Number.isInteger(v) ? (v + ' $') : (v.toFixed(1).replace(/\.0$/, '') + ' $');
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
    var DIRS8 = ['Norte', 'Nordeste', 'Este', 'Sudeste', 'Sul', 'Sudoeste', 'Oeste', 'Noroeste'];
    var SOLIDS8 = ['Pirâmide triangular', 'Pirâmide quadrangular', 'Pirâmide pentagonal', 'Pirâmide hexagonal', 'Prisma triangular', 'Prisma quadrangular', 'Prisma pentagonal', 'Prisma hexagonal'];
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
          cand = 'Primeiro para ' + DIRS8[(i1 + guard) % 8] + ', depois para ' + DIRS8[(i2 + guard + 1) % 8];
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
        '<text x="74" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">Antes de colocar</text>' +
        '<text x="74" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E293B">Comprimento ' + L + ' cm × Largura ' + W + ' cm</text>' +
        '<text x="127" y="' + (y1 + 4) + '" font-size="10.5" font-weight="800" fill="#0369A1">' + h1 + ' cm</text>' +
        // 箭咀
        '<path d="M160 62 L182 62 M176 56 L183 62 L176 68" stroke="#64748B" stroke-width="2" fill="none"/>' +
        // 右箱：放入後
        '<rect x="196" y="24" width="96" height="74" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>' +
        '<rect x="197" y="' + y2 + '" width="94" height="' + (97 - y2) + '" fill="#7DD3FC" opacity="0.85"/>' +
        '<line x1="196" y1="' + y2 + '" x2="292" y2="' + y2 + '" stroke="#0284C7" stroke-width="1.8"/>' +
        '<ellipse cx="244" cy="84" rx="18" ry="10" fill="#64748B" stroke="#1E293B" stroke-width="1.4"/>' +
        '<text x="244" y="87" text-anchor="middle" font-size="9" font-weight="800" fill="#FFF">' + (labelObj || 'Objeto') + '</text>' +
        '<text x="244" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">Depois de colocar (totalmente submerso)</text>' +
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
            '<text x="105" y="53" text-anchor="middle" font-size="12" font-weight="800" fill="#DC2626">Diâmetro ' + val + ' ' + u + '</text>'
          : '<line x1="105" y1="60" x2="151" y2="60" stroke="#0284C7" stroke-width="2"/>' +
            '<text x="128" y="53" text-anchor="middle" font-size="12" font-weight="800" fill="#0284C7">' + val + ' ' + u + '</text>') +
        '<text x="97" y="72" font-size="11" font-weight="800" fill="#1E293B">O</text>' +
      '</svg>';
    },

    // 3. 半圓 / 四分一圓 / 跑道
    semiOrTrack: function (kind, rOrD, straightLen, unit) {
      var u = unit || 'cm';
      if (kind === 'semi_d' || kind === 'semi_r') {
        var lbl = kind === 'semi_d' ? ('Diâmetro ' + rOrD + ' ' + u) : ('Raio ' + rOrD + ' ' + u);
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
        '<text x="140" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Pista reta ' + straightLen + ' ' + u + '</text>' +
        '<text x="140" y="60" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">Largura (diâmetro) ' + rOrD + ' ' + u + '</text>' +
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
          '<text x="64" y="28" font-size="10.5" font-weight="800" fill="#DC2626">Raio do círculo maior ' + big + u + '</text>' +
        '</svg>';
      }
      return '<svg viewBox="0 0 180 120" width="168" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="44" y="14" width="84" height="84" fill="#CBD5E1" stroke="#1E293B" stroke-width="2"/>' +
        '<circle cx="86" cy="56" r="42" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.8"/>' +
        '<text x="86" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Lado do quadrado ' + big + ' ' + u + '</text>' +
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
        '<text x="' + (x0 - 4) + '" y="14" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">Distância(' + (dUnit || 'km') + ')</text>' +
        '<text x="' + (x0 + w / 2) + '" y="126" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">Tempo(' + (tUnit || 'horas') + ')</text>' +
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
          '<text x="' + (cx - 34) + '" y="' + (cy + 30) + '" font-size="12" font-weight="900" fill="#DC2626">Ângulo côncavo a</text>' +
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Vendas') + '</text>' +
      '</svg>';
    },

    // 10. 圓柱展開圖 / 立體截面
    cylinderNet: function (d, h) {
      return '<svg viewBox="0 0 260 118" width="245" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="52" y="34" width="144" height="50" fill="#E0F2FE" stroke="#1E293B" stroke-width="1.8"/>' +
        '<circle cx="124" cy="18" r="15" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.6"/>' +
        '<circle cx="124" cy="100" r="15" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.6"/>' +
        '<line x1="109" y1="18" x2="139" y2="18" stroke="#DC2626" stroke-width="1.5"/>' +
        '<text x="148" y="21" font-size="10.5" font-weight="800" fill="#DC2626">Diâmetro ' + d + ' cm</text>' +
        '<text x="204" y="63" font-size="10.5" font-weight="800" fill="#0F172A">Altura ' + h + ' cm</text>' +
        '<text x="124" y="63" text-anchor="middle" font-size="11" font-weight="800" fill="#0369A1">Face lateral (retângulo)</text>' +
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
  root.LM_MATH_BANKS_BY_LANG = root.LM_MATH_BANKS_BY_LANG || {}; root.LM_MATH_BANKS_BY_LANG['pt'] = root.LM_MATH_BANKS_BY_LANG['pt'] || {};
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
  var B = root.LM_MATH_BANKS_BY_LANG['pt'];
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
      return H.mkQ(1, 'Calcula: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(q), [H.fmt(q / 10), H.fmt(q * 10), H.fmt(q + 2)],
        'Multiplica o divisor e o dividendo por 10 para transformar numa divisão de inteiros: ' + H.fmt(a * 10) + ' ÷ ' + H.fmt(d * 10) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數除以一位小數
      var d = H.pick([0.3, 0.6, 0.7, 0.9]);
      var q = H.rd(H.ri(12, 48) / 10, 1);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, 'Calcula: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(q), [H.fmt(q * 10), H.fmt(q / 10), H.fmt(H.rd(q + 0.5, 1))],
        'Desloca o ponto decimal uma casa para a direita em ambos: ' + H.fmt(a * 10) + ' ÷ ' + H.fmt(d * 10) + ' = ' + H.fmt(q) + '。', { mode: 'fill' });
    },
    function () { // T03 小數除以兩位小數
      var d = H.pick([0.12, 0.15, 0.25, 0.35]);
      var q = H.ri(6, 28);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, 'Calcula: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', String(q), [H.fmt(q / 10), String(q * 10), String(q + 4)],
        'O divisor tem duas casas decimais; multiplica o dividendo e o divisor por 100: ' + H.fmt(a * 100) + ' ÷ ' + H.fmt(d * 100) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 商中間補 0（小數除法常考位值）
      var d = H.pick([4, 5, 6, 8]);
      var q = H.rd(H.ri(2, 6) + H.ri(1, 9) / 100, 2); // e.g. 3.04
      var a = H.rd(d * q, 2);
      var noZero = H.fmt(Math.floor(q) + (Math.round((q % 1) * 100)) / 10, 1);
      return H.mkQ(1, 'Calcula: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', q.toFixed(2), [noZero, H.fmt(q * 10, 1), H.fmt(H.rd(q + 0.1, 2), 2)],
        'Quando os décimos não chegam para dividir, deve colocar-se «0» como marcador de posição; não se pode saltar os décimos e escrever ' + noZero + ', o quociente correto é ' + q.toFixed(2) + '。', { mode: 'mc' });
    },
    function () { // T05 近似值（取至小數點後兩個位）
      var a = H.ri(11, 29);
      var d = H.pick([3, 6, 7]);
      if (a % d === 0) a += 1;
      var ans = (a / d).toFixed(2);
      var trunc = (Math.floor((a / d) * 100) / 100).toFixed(2);
      return H.mkQ(1, 'Calcula ' + a + ' ÷ ' + d + ' (arredonda a duas casas decimais):', ans,
        [trunc === ans ? (Number(ans) + 0.01).toFixed(2) : trunc, (a / d).toFixed(1), (Number(ans) + 0.1).toFixed(2)],
        'Divide até à terceira casa decimal (' + (a / d).toFixed(3) + ') e arredonda às centésimas para obter ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 小數四則混合（先除後加）
      var d = H.pick([0.5, 0.4, 0.8]);
      var q = H.ri(6, 18);
      var a = H.rd(d * q, 2);
      var b = H.rd(H.ri(15, 65) / 10, 1);
      var ans = H.rd(b + q, 1);
      return H.mkQ(1, 'Calcula: ' + H.fmt(b) + ' + ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(ans),
        [H.fmt(H.rd((b + a) / d, 1)), H.fmt(H.rd(ans + 1, 1)), H.fmt(H.rd(q - b, 1))],
        'Pela ordem das operações (multiplicação e divisão antes da adição e subtração), calcula primeiro ' + H.fmt(a) + ' ÷ ' + d + ' = ' + q + '; somando mais ' + H.fmt(b) + ' dá ' + H.fmt(ans) + '。', { mode: 'fill' });
    },
    function () { // T07 括號優先的小數混合運算
      var a = H.rd(H.ri(45, 95) / 10, 1);
      var b = H.rd(H.ri(11, 35) / 10, 1);
      var diff = H.rd(a - b, 1);
      var d = H.pick([0.2, 0.5]);
      var ans = H.rd(diff / d, 1);
      return H.mkQ(1, 'Calcula: (' + H.fmt(a) + ' − ' + H.fmt(b) + ') ÷ ' + d + ' = ?', H.fmt(ans),
        [H.fmt(H.rd(a - b / d, 1)), H.fmt(H.rd(ans / 10, 2)), H.fmt(H.rd(diff * d, 2))],
        'Calcula primeiro dentro dos parênteses ' + H.fmt(a) + ' − ' + H.fmt(b) + ' = ' + H.fmt(diff) + ', depois divide por ' + d + ' dá ' + H.fmt(ans) + '。', { mode: 'fill' });
    },
    function () { // T08 飲品平分應用（升）
      var nm = H.pick(H.NAMES);
      var cap = H.pick([0.25, 0.3, 0.35, 0.4]);
      var cups = H.ri(6, 15);
      var total = H.rd(cap * cups, 2);
      return H.mkQ(1, nm + ' Decomponha ' + H.fmt(total) + ' L de sumo são distribuídos igualmente por copos com capacidade de ' + cap + ' L cada. Quantos copos cheios se conseguem encher exatamente?',
        cups + ' copos', [(cups - 1) + ' copos', (cups + 2) + ' copos', (cups * 10) + ' copos'],
        'Expressão horizontal: ' + H.fmt(total) + ' ÷ ' + cap + ' = ' + cups + ' (copos).', { mode: 'word' });
    },
    function () { // T09 購買單價計算（港元）
      var nm = H.pick(H.ADULTS);
      var item = H.pick(H.ITEMS_STATIONERY);
      var qty = H.ri(4, 9);
      var unit = H.rd(H.ri(35, 125) / 10, 1);
      var total = H.rd(unit * qty, 1);
      return H.mkQ(1, nm + ' Entre ' + H.pick(H.SHOPS) + ' comprou ' + qty + ' unidades iguais de ' + item + ', pagou no total ' + H.money(total) + ', em média, cada unidade ' + item + '?',
        H.money(unit), [H.money(unit + 0.5), H.money(unit * 10), H.money(H.rd(total - qty, 1))],
        'Preço unitário = Preço total ÷ Quantidade = ' + H.fmt(total) + ' ÷ ' + qty + ' = ' + H.money(unit) + '。', { mode: 'word' });
    },
    function () { // T10 絲帶剪段（整除）
      var lenEach = H.pick([0.45, 0.6, 0.75, 0.8]);
      var segs = H.ri(5, 14);
      var total = H.rd(lenEach * segs, 2);
      return H.mkQ(1, 'Na aula de trabalhos manuais há uma fita com ' + H.fmt(total) + ' m de comprimento. Corta-se em pedaços de ' + lenEach + ' m cada para fazer laços. Quantos pedaços se podem cortar no total?',
        segs + ' pedaços', [(segs + 1) + ' pedaços', (segs - 2) + ' pedaços', (segs * 10) + ' pedaços'],
        'Número de pedaços = ' + H.fmt(total) + ' ÷ ' + lenEach + ' = ' + segs + ' (pedaços).', { mode: 'fill' });
    },
    function () { // T11 商的大小規律判斷（概念選擇）
      var a = H.rd(H.ri(24, 88) / 10, 1);
      return H.mkQ(1, 'Qual das seguintes expressões tem resultado maior do que ' + H.fmt(a) + '?',
        H.fmt(a) + ' ÷ 0.8',
        [H.fmt(a) + ' ÷ 1.2', H.fmt(a) + ' × 0.8', H.fmt(a) + ' ÷ 2.5'],
        'Ao dividir um número positivo por um decimal positivo menor que 1 (como 0.8), o quociente é maior do que o número original; ao dividir por um número maior que 1 ou multiplicar por um menor que 1, fica menor.', { mode: 'mc' });
    },
    function () { // T12 小數點等值變換（概念選擇）
      var a = H.rd(H.ri(14, 68) / 10, 1);
      var b = H.pick([0.12, 0.16, 0.24, 0.32]);
      return H.mkQ(1, 'Qual das seguintes expressões tem o mesmo quociente que « ' + H.fmt(a) + ' ÷ ' + b + ' »?',
        H.fmt(a * 100) + ' ÷ ' + H.fmt(b * 100),
        [H.fmt(a * 10) + ' ÷ ' + H.fmt(b * 100), H.fmt(a * 100) + ' ÷ ' + H.fmt(b * 10), H.fmt(a) + ' ÷ ' + H.fmt(b * 100)],
        'Propriedade da invariância do quociente: o dividendo e o divisor devem ser multiplicados pelo mesmo número (× 100) para que o quociente se mantenha igual.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 餘數邏輯（去尾法：最多可裝滿）＋ 問餘下多少（注意小數點位置！）
      var cap = H.pick([0.4, 0.6, 0.8]);
      var full = H.ri(6, 14);
      var rem = H.rd(H.pick([0.1, 0.2, 0.3]), 1);
      if (rem >= cap) rem = 0.2;
      var total = H.rd(cap * full + rem, 2);
      return H.mkQ(2, H.pick(H.ADULTS) + ' Decomponha ' + H.fmt(total) + ' L de leite de soja são engarrafados em garrafas de ' + cap + ' L cada. Quantas garrafas cheias se conseguem encher no máximo? Quantos litros de leite de soja sobram?',
        full + ' garrafas, sobram ' + H.fmt(rem) + ' L',
        [full + ' garrafas, sobram ' + H.fmt(rem * 10) + ' L', (full + 1) + ' garrafas, sobram 0 L', (full - 1) + ' garrafas, sobram ' + H.fmt(H.rd(rem + cap, 1)) + ' L'],
        'Por truncamento, obtém-se no máximo ' + full + ' garrafas; erro comum: esquecer de repor o ponto decimal no resto após converter para inteiros, escrevendo por engano resto ' + H.fmt(rem * 10) + ' L! O resto correto é ' + H.fmt(total) + ' − ' + cap + ' × ' + full + ' = ' + H.fmt(rem) + ' L.',
        { mode: 'mc', trap: 'Repor o ponto decimal no resto da divisão decimal' });
    },
    function () { // T14 餘數邏輯（進一法：最少需要多少個盒）
      var cap = H.pick([0.45, 0.6, 0.75]);
      var full = H.ri(5, 11);
      var extra = H.rd(cap * 0.4, 2);
      var total = H.rd(cap * full + extra, 2);
      var need = full + 1;
      return H.mkQ(2, 'O supermercado vai embalar ' + H.fmt(total) + ' kg de frutos secos em sacos, cabendo no máximo ' + cap + ' kg em cada saco. Quantos sacos são necessários no mínimo para embalar tudo?',
        need + ' maçãs', [full + ' maçãs', (need + 1) + ' maçãs', (full - 1) + ' maçãs'],
        H.fmt(total) + ' ÷ ' + cap + ' = ' + full + ' sacos e sobram ' + H.fmt(extra) + ' kg; os frutos secos que sobram ainda precisam de mais 1 saco (arredondamento por excesso), logo são necessários no mínimo ' + need + ' maçãs.',
        { mode: 'word', trap: 'Lógica do resto: arredondamento por excesso' });
    },
    function () { // T15 單位混用陷阱（升與毫升 / 米與厘米）
      var totalL = H.rd(H.ri(18, 42) / 10, 1);
      var cupMl = H.pick([200, 250, 300]);
      var full = Math.floor((totalL * 1000) / cupMl);
      return H.mkQ(2, H.pick(H.NAMES) + ' Há um jarro grande com ' + H.fmt(totalL) + ' L de chá de limão. Se em cada copo se deitar ' + cupMl + ' mL, quantos copos cheios se conseguem encher no máximo?',
        full + ' copos', [Math.floor(totalL / cupMl) + ' copos', (full + 1) + ' copos', (full * 10) + ' copos'],
        'Primeiro é preciso uniformizar as unidades: ' + H.fmt(totalL) + ' L = ' + Math.round(totalL * 1000) + ' mL (ou ' + cupMl + ' mL = ' + (cupMl / 1000) + ' L), depois dividir e tomar a parte inteira para obter ' + full + ' copos.',
        { mode: 'fill', trap: 'Mistura das unidades L e mL' });
    },
    function () { // T16 隱藏數量陷阱（一打 / 半打 ＋ 找回）
      var nm = H.pick(H.NAMES);
      var unit = H.rd(H.ri(22, 48) / 10, 1);
      var cost = H.rd(unit * 12, 1);
      var pay = Math.ceil(cost / 50) * 50;
      if (pay === cost) pay += 50;
      var change = H.rd(pay - cost, 1);
      return H.mkQ(2, nm + ' comprou uma dúzia de esferográficas iguais e pagou com uma nota de ' + pay + ' $ e recebeu de troco ' + H.money(change) + '. Qual é o preço médio de cada esferográfica? (Usa parênteses na expressão)',
        H.money(unit), [H.money(H.rd(pay / 12, 1)), H.money(H.rd(cost / 6, 1)), H.money(H.rd(unit + 1, 1))],
        'Quantidade implícita «uma dúzia = 12 unidades». Expressão: (' + pay + ' − ' + H.fmt(change) + ') ÷ 12 = ' + H.fmt(cost) + ' ÷ 12 = ' + H.money(unit) + '。',
        { mode: 'word', trap: 'Quantidade implícita (1 dúzia = 12) + troco' });
    },
    function () { // T17 逆向倍數比較（A 是 B 的 1.5/2.5 倍，求 B）
      var p = H.pickTwo(H.NAMES);
      var mult = H.pick([1.5, 2.5, 1.2, 1.6]);
      var b = H.rd(H.ri(15, 40) / 10, 1);
      var a = H.rd(b * mult, 2);
      return H.mkQ(2, p[0] + ': a ficha indica que a sua bagagem pesa ' + H.fmt(a) + ' kg, que em relação à bagagem de ' + p[1] + ' é de ' + mult + ' vezes. ' + p[1] + ': quantos kg pesa a sua bagagem?',
        H.fmt(b) + ' kg', [H.fmt(H.rd(a * mult, 2)) + ' kg', H.fmt(H.rd(a - mult, 2)) + ' kg', H.fmt(H.rd(b + 1, 1)) + ' kg'],
        'Comparação inversa de múltiplos: sabe-se que o maior (' + H.fmt(a) + ') é ' + mult + ' vezes o menor; para calcular o menor usa-se a divisão: ' + H.fmt(a) + ' ÷ ' + mult + ' = ' + H.fmt(b) + ' kg (não multipliques só por veres «vezes»!).',
        { mode: 'fill', trap: 'Comparação inversa de múltiplos' });
    },
    function () { // T18 多餘資訊干擾（價目表混入無關項目）
      var nm = H.pick(H.NAMES);
      var each = H.rd(H.ri(35, 75) / 10, 1);
      var qty = H.ri(4, 8);
      var total = H.rd(each * qty, 1);
      var extraPrice = H.rd(H.ri(125, 245) / 10, 1);
      return H.mkQ(2, 'Numa pastelaria, cada pacote de bolachas pesa 0.25 kg e cada caixa de chocolates custa ' + H.money(extraPrice) + '。' + nm + ' comprou ' + qty + ' pacotes de bolachas e pagou no total ' + H.money(total) + '. Quanto custa, em média, cada pacote de bolachas?',
        H.money(each), [H.money(H.rd(total / 0.25, 1)), H.money(H.rd((total + extraPrice) / qty, 1)), H.money(H.rd(each + 0.5, 1))],
        '«0.25 kg» e o «preço do chocolate» são informações supérfluas. Divide diretamente o preço total pelo número de pacotes: ' + H.fmt(total) + ' ÷ ' + qty + ' = ' + H.money(each) + '。',
        { mode: 'fill', trap: 'Informação irrelevante (distrator)' });
    },

    // --- Stage 3: 2 種高階思維／呈分試挑戰 ---
    function () { // T19 比較兩款包裝「哪款較划算」（單價比較＋節省金額）
      var priceA = H.rd(H.ri(18, 28) * 1.2, 1); // 6盒裝
      var unitA = H.rd(priceA / 6, 2);
      var unitB = H.rd(unitA - H.pick([0.3, 0.4, 0.5]), 2);
      var priceB = H.rd(unitB * 8, 2);
      var diff = H.rd(unitA - unitB, 2);
      return H.mkQ(3, 'Um supermercado vende duas embalagens de leite fresco da mesma marca: o conjunto A com 6 caixas custa ' + H.money(priceA) + ', e o conjunto B com 8 caixas custa ' + H.money(priceB) + '. Comprando a opção mais barata, quanto se poupa, em média, por caixa?',
        H.money(diff), [H.money(H.rd(Math.abs(priceB - priceA), 2)), H.money(unitB), H.money(H.rd(diff * 2, 2))],
        'Conjunto A por caixa: ' + H.fmt(priceA) + ' ÷ 6 = ' + H.money(unitA) + '; conjunto B por caixa: ' + H.fmt(priceB) + ' ÷ 8 = ' + H.money(unitB) + '; poupança por caixa: ' + H.fmt(unitA) + ' − ' + H.fmt(unitB) + ' = ' + H.money(diff) + '。',
        { mode: 'word', trap: 'Comparação de preço unitário entre embalagens' });
    },
    function () { // T20 兩段式餘料再分裝（先扣已用再除）
      var nm = H.pick(H.ADULTS);
      var total = H.rd(H.ri(52, 88) / 10, 1);
      var used = H.rd(H.ri(12, 24) / 10, 1);
      var rem = H.rd(total - used, 1);
      var pack = 0.4;
      var bags = Math.floor(rem / pack + 1e-9);
      var left = H.rd(rem - bags * pack, 2);
      return H.mkQ(3, nm + ' tinha ' + H.fmt(total) + ' kg de farinha. Depois de usar ' + H.fmt(used) + ' kg para fazer um bolo, o restante foi embalado em saquinhos de 0.4 kg cada. Quantos saquinhos se conseguem encher no máximo? Quantos kg de farinha sobram?',
        bags + ' saquinhos, sobram ' + H.fmt(left) + ' kg',
        [(bags + 1) + ' saquinhos, sobram 0 kg', bags + ' saquinhos, sobram ' + H.fmt(H.rd(left * 10, 1)) + ' kg', Math.floor(total / pack) + ' saquinhos, sobram ' + H.fmt(left) + ' kg'],
        'Subtrai primeiro o que foi usado: ' + H.fmt(total) + ' − ' + H.fmt(used) + ' = ' + H.fmt(rem) + ' kg; depois divide: ' + H.fmt(rem) + ' ÷ 0.4 = ' + bags + ' sacos e sobram ' + H.fmt(left) + ' kg. Quanto pesa a mochila de',
        { mode: 'word', trap: 'Subtrair depois dividir + repor o ponto decimal no resto' });
    }
  ];

  // =========================================================================
  // 02. MATH-P6-02-PCT1：百分數認識及與小數、分數互化（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-02-PCT1'] = [
    function () { // T01 兩位百分數化小數
      var p = H.pick([18, 24, 36, 45, 62, 78, 84, 95]);
      return H.mkQ(1, 'Decomponha ' + p + '% para número decimal:', H.fmt(p / 100, 2), [H.fmt(p / 10, 1), H.fmt(p / 1000, 3), String(p)],
        'Retira «%» e desloca o ponto decimal duas casas para a esquerda: ' + p + '% = ' + H.fmt(p / 100, 2) + '。', { mode: 'fill' });
    },
    function () { // T02 小數化百分數
      var d = H.pick([0.15, 0.34, 0.56, 0.72, 0.85, 0.92]);
      return H.mkQ(1, 'Converta o número decimal ' + d + ' para percentagem:', Math.round(d * 100) + '%', [H.fmt(d * 10) + '%', Math.round(d * 1000) + '%', d + '%'],
        'Desloca o ponto decimal duas casas para a direita e acrescenta «%»: ' + d + ' × 100% = ' + Math.round(d * 100) + '%。', { mode: 'fill' });
    },
    function () { // T03 常見分數化百分數
      var pair = H.pick([[1, 4, 25], [3, 4, 75], [2, 5, 40], [3, 5, 60], [4, 5, 80], [3, 20, 15], [7, 20, 35], [9, 25, 36]]);
      return H.mkQ(1, 'Converta a fração ' + pair[0] + '/' + pair[1] + ' para percentagem:', pair[2] + '%',
        [(pair[2] + 5) + '%', (pair[0] * 10) + '%', (100 - pair[2]) + '%'],
        pair[0] + '/' + pair[1] + ' × 100% = ' + pair[2] + '%。', { mode: 'fill' });
    },
    function () { // T04 百分數化最簡分數
      var p = H.pick([15, 24, 35, 45, 64, 72, 85]);
      var ans = H.frac(p, 100);
      return H.mkQ(1, 'Decomponha ' + p + '% para fração (a resposta deve ser simplificada até à fração irredutível):', ans,
        [p + '/100', H.frac(100 - p, 100), p + '/10'],
        p + '% = ' + p + '/100; divide o numerador e o denominador pelo MDC ' + H.gcd(p, 100) + '; simplificando ao máximo obtém-se ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 八分之幾化百分數（必背 12.5% 倍數）
      var n = H.pick([1, 3, 5, 7]);
      var pct = H.rd((n * 100) / 8, 1);
      return H.mkQ(1, 'Converta a fração ' + n + '/8 para percentagem:', H.fmt(pct) + '%',
        [(n * 12) + '%', H.fmt(pct + 10) + '%', H.fmt(pct / 10, 2) + '%'],
        'Lembra-te de que 1/8 = 12.5%, logo ' + n + '/8 = ' + n + ' × 12.5% = ' + H.fmt(pct) + '%。', { mode: 'mc' });
    },
    function () { // T06 帶分數化百分數（大於 100%）
      var w = H.ri(1, 3);
      var pair = H.pick([[1, 4, 25], [1, 2, 50], [3, 4, 75], [2, 5, 40], [3, 5, 60]]);
      var pct = w * 100 + pair[2];
      return H.mkQ(1, 'Converta o número misto ' + w + ' e ' + pair[0] + '/' + pair[1] + ' para percentagem:', pct + '%',
        [(w * 10 + pair[2]) + '%', pair[2] + '%', (pct + 10) + '%'],
        'Parte inteira ' + w + ' = ' + (w * 100) + '%, somada a ' + pair[0] + '/' + pair[1] + ' = ' + pair[2] + '%, perfaz ' + pct + '%。', { mode: 'fill' });
    },
    function () { // T07 大於 1 的小數化百分數
      var d = H.pick([1.05, 1.2, 1.35, 2.08, 2.4, 3.15]);
      var pct = Math.round(d * 100);
      return H.mkQ(1, 'Converta o número decimal ' + d + ' para percentagem:', pct + '%',
        [H.fmt(d * 10) + '%', (pct % 100) + '%', (pct * 10) + '%'],
        d + ' × 100% = ' + pct + '% (deslocando o ponto decimal duas casas para a direita).', { mode: 'fill' });
    },
    function () { // T08 含小數的百分數化小數（例如 37.5%）
      var p = H.pick([12.5, 37.5, 62.5, 87.5, 4.5, 6.5]);
      var ans = H.fmt(p / 100, 4);
      return H.mkQ(1, 'Decomponha ' + p + '% para número decimal:', ans,
        [H.fmt(p / 10, 3), H.fmt(p / 1000, 5), String(p)],
        'Move o ponto decimal duas casas para a esquerda: ' + p + '% = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 百格圖陰影比例概念
      var shaded = H.ri(18, 86);
      return H.mkQ(1, 'Numa grelha de 100 quadrados iguais, ' + shaded + ' quadrados estão pintados. Que percentagem da figura inteira está em branco?',
        (100 - shaded) + '%', [shaded + '%', (shaded - 10) + '%', (100 - shaded) + '/10'],
        'Lê com atenção que a pergunta pede a «parte em branco»: 100 − ' + shaded + ' = ' + (100 - shaded) + ' quadrados, ou seja, ' + (100 - shaded) + '%。', { mode: 'mc' });
    },
    function () { // T10 整數與百分數互化（1 = 100%）
      var k = H.ri(2, 6);
      return H.mkQ(1, 'Do número inteiro ' + k + ' em percentagem é:', (k * 100) + '%', [k + '%', (k * 10) + '%', (k * 1000) + '%'],
        '1 = 100%, portanto ' + k + ' = ' + (k * 100) + '%。', { mode: 'mc' });
    },
    function () { // T11 百分數加減基本運算
      var a = H.ri(25, 65);
      var b = H.ri(12, 30);
      var ans = a + b;
      return H.mkQ(1, 'Calcula: ' + a + '% + ' + b + '% = ?', ans + '%', [(a - b) + '%', H.fmt(ans / 100, 2) + '%', (ans + 10) + '%'],
        'Como ambos são percentagens, podes somar os números diretamente: ' + a + '% + ' + b + '% = ' + ans + '%。', { mode: 'fill' });
    },
    function () { // T12 1 減去百分數
      var p = H.pick([18, 27, 34, 46, 58, 63, 72]);
      return H.mkQ(1, 'Calcula: 1 − ' + p + '% = ? (Apresenta a resposta em percentagem)', (100 - p) + '%',
        [(p - 1) + '%', (90 - p) + '%', H.fmt((100 - p) / 100, 2) + '%'],
        'Converte primeiro 1 em 100%, 100% − ' + p + '% = ' + (100 - p) + '%。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 個位百分數化小數（漏補十分位 0 的經典陷阱）
      var p = H.ri(2, 9);
      var ans = '0.0' + p;
      return H.mkQ(2, 'Quanto é a percentagem de um dígito « ' + p + '%» convertida em número decimal?', ans,
        ['0.' + p, '0.00' + p, String(p)],
        'Armadilha frequente: ' + p + '% = ' + p + '/100 = 0.0' + p + ', não movas apenas uma casa escrevendo erradamente 0. ' + p + '(0.' + p + ' são ' + (p * 10) + '%)。',
        { mode: 'mc', trap: 'Percentagem de um dígito: mover o ponto decimal e acrescentar 0' });
    },
    function () { // T14 小於 1% 的百分數化小數（例如 0.5% = 0.005）
      var p = H.pick([0.2, 0.4, 0.5, 0.8]);
      var ans = H.fmt(p / 100, 3);
      return H.mkQ(2, 'Decomponha ' + p + '% para número decimal:', ans,
        [H.fmt(p / 10, 2), String(p), H.fmt(p / 1000, 4)],
        'Move o ponto decimal duas casas para a esquerda: ' + p + '% = ' + ans + ' (não confundir com ' + H.fmt(p / 10, 2) + ')。',
        { mode: 'fill', trap: 'Menor que 1% para decimal: acrescentar dois zeros seguidos' });
    },
    function () { // T15 除不盡分數化百分數（以帶分數表示，約至最簡）
      var pair = H.pick([[1, 3, '33 1/3%'], [2, 3, '66 2/3%'], [1, 6, '16 2/3%'], [5, 6, '83 1/3%'], [1, 7, '14 2/7%']]);
      return H.mkQ(2, 'Converta a fração ' + pair[0] + '/' + pair[1] + ' em percentagem (como número misto e fração irredutível):', pair[2],
        ['33%', '66%', '16 4/6%'],
        pair[0] + '/' + pair[1] + ' × 100% = ' + (pair[0] * 100) + '/' + pair[1] + '% = ' + pair[2] + ' (a parte fracionária tem de ser reduzida à fração irredutível).',
        { mode: 'fill', trap: 'Fração com divisão não exata para percentagem em número misto e fração irredutível' });
    },
    function () { // T16 分數、小數、百分數混合排序（全對才給分！）
      var pack = H.pick([
        { arr: ['0.62', '5/8', '60%'], sorted: '60% < 0.62 < 5/8', w1: '60% < 5/8 < 0.62', w2: '0.62 < 60% < 5/8', w3: '5/8 < 0.62 < 60%', note: 'Converte tudo em percentagens: 60% < 62% < 62.5% (5/8)' },
        { arr: ['7/20', '38%', '0.308'], sorted: '0.308 < 7/20 < 38%', w1: '7/20 < 0.308 < 38%', w2: '0.308 < 38% < 7/20', w3: '38% < 7/20 < 0.308', note: 'Converte tudo em percentagens: 30.8% < 35% (7/20) < 38%' },
        { arr: ['1.08', '1 1/5', '115%'], sorted: '1.08 < 115% < 1 1/5', w1: '1.08 < 1 1/5 < 115%', w2: '115% < 1.08 < 1 1/5', w3: '1 1/5 < 115% < 1.08', note: 'Converte tudo em percentagens: 108% < 115% < 120% (1 1/5)' }
      ]);
      return H.mkQ(2, 'Escreva "' + pack.arr.join(', ') + ' » por ordem crescente (só conta se estiver tudo certo):', pack.sorted,
        [pack.w1, pack.w2, pack.w3], pack.note + ', e depois ordena pela escrita original.',
        { mode: 'mc', trap: 'Ordenação mista de frações, decimais e percentagens (só conta se estiver tudo certo)' });
    },
    function () { // T17 含小數的百分數化最簡分數（例如 12.5% = 1/8, 37.5% = 3/8）
      var pair = H.pick([[12.5, '1/8'], [37.5, '3/8'], [62.5, '5/8'], [87.5, '7/8'], [2.5, '1/40'], [7.5, '3/40']]);
      return H.mkQ(2, 'Decomponha ' + pair[0] + '% como fração irredutível:', pair[1],
        [pair[0] + '/100', '1/4', '3/20'],
        pair[0] + '% = ' + (pair[0] * 10) + '/1000; simplificando o numerador e o denominador obtém-se ' + pair[1] + '。',
        { mode: 'fill', trap: 'Percentagem decimal: expandir e simplificar até à fração irredutível' });
    },
    function () { // T18 概念判斷：哪一個數與指定值「不相等」（反問陷阱！）
      var pack = H.pick([
        { q: '3/4', eq: ['75%', '0.75', '15/20'], neq: '7.5%' },
        { q: '2/5', eq: ['40%', '0.4', '4/10'], neq: '0.04' },
        { q: '1 1/4', eq: ['125%', '1.25', '5/4'], neq: '12.5%' }
      ]);
      return H.mkQ(2, 'Qual dos seguintes números, em relação a « ' + pack.q + ' », [NÃO É IGUAL]?', pack.neq, pack.eq,
        'Atenção ao enunciado: [NÃO É IGUAL]! ' + pack.eq.join(', ') + ' são todos iguais a ' + pack.q + ', apenas ' + pack.neq + ' não é igual.',
        { mode: 'mc', trap: 'Armadilha de leitura com a negação «não é igual»' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 找介乎兩數之間的百分數
      var lo = H.pick([['1/3', 33.33], ['3/8', 37.5], ['5/8', 62.5]]);
      var ans = lo[0] === '1/3' ? '35%' : (lo[0] === '3/8' ? '39%' : '65%');
      var hi = lo[0] === '1/3' ? '0.38' : (lo[0] === '3/8' ? '2/5' : '0.68');
      return H.mkQ(3, 'Qual das seguintes percentagens tem um valor entre ' + lo[0] + ' e ' + hi + ' ?', ans,
        [lo[0] === '1/3' ? '32%' : '36%', lo[0] === '1/3' ? '38.5%' : '70%', '3.5%'],
        'Converte ambos os extremos em percentagens para comparar: ' + lo[0] + ' ≈ ' + lo[1] + '%，' + hi + ' = ' + (hi === '2/5' ? '40%' : Math.round(parseFloat(hi) * 100) + '%') + ', apenas ' + ans + ' fica dentro do intervalo.',
        { mode: 'mc', trap: 'Estimativa por intervalo' });
    },
    function () { // T20 帶分數與百分數混合算式（先統一形式再計）
      var w = H.pick([1, 2]);
      var p = H.pick([25, 40, 60, 75]);
      var addDec = H.pick([0.2, 0.35, 0.5]);
      var ansPct = Math.round((w + p / 100 + addDec) * 100);
      return H.mkQ(3, 'Calcula: ' + w + ' e ' + H.frac(p, 100) + ' + ' + addDec + ' − 50% = ? (Apresenta a resposta em percentagem)',
        (ansPct - 50) + '%', [(ansPct + 50) + '%', (ansPct - 5) + '%', H.fmt((ansPct - 50) / 100, 2) + '%'],
        'Converte tudo em percentagens para calcular: ' + (w * 100 + p) + '% + ' + Math.round(addDec * 100) + '% − 50% = ' + (ansPct - 50) + '%。',
        { mode: 'word', trap: 'Cálculo misto com frações, decimais e percentagens' });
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
      return H.mkQ(1, H.pick(H.CLUBS) + ' Há ao todo ' + tot + ' membros na equipa, dos quais os alunos mais velhos representam ' + pct + '%. Quantos membros são alunos mais velhos?',
        H.fmt(ans) + ' pessoas', [H.fmt(tot - ans) + ' pessoas', H.fmt(ans + 10) + ' pessoas', H.fmt(H.rd(tot / pct, 1)) + ' pessoas'],
        'Parte = Total × Percentagem = ' + tot + ' × ' + pct + '% = ' + H.fmt(ans) + ' alunos.', { mode: 'fill' });
    },
    function () { // T02 求 A 佔 B 的百分之幾
      var tot = H.pick([25, 40, 50, 80, 200]);
      var part = H.rd((tot * H.pick([20, 30, 35, 45, 60, 75])) / 100, 0);
      var pct = H.rd((part / tot) * 100, 1);
      return H.mkQ(1, 'Uma turma do 6.º ano tem ' + tot + ' alunos; hoje ' + part + ' alunos participaram na leitura matinal. Que percentagem da turma participou?',
        H.fmt(pct) + '%', [H.fmt(100 - pct) + '%', H.fmt(pct / 10) + '%', part + '%'],
        'Percentagem = (' + part + ' ÷ ' + tot + ') × 100% = ' + H.fmt(pct) + '%。', { mode: 'fill' });
    },
    function () { // T03 求餘下部分（先減百分率再乘）
      var tot = H.pick([120, 160, 200, 250, 400]);
      var used = H.pick([20, 30, 35, 45, 60]);
      var ans = H.rd(tot * (100 - used) / 100, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' Há um livro de banda desenhada com ' + tot + ' páginas, já leu ' + used + '% do livro. Quantas páginas faltam ler?',
        H.fmt(ans) + ' páginas', [H.fmt(tot - ans) + ' páginas', (100 - used) + ' páginas', H.fmt(ans + 20) + ' páginas'],
        'Páginas por ler = ' + tot + ' × (1 − ' + used + '%) = ' + tot + ' × ' + (100 - used) + '% = ' + H.fmt(ans) + ' páginas.', { mode: 'word' });
    },
    function () { // T04 增加了 X% 後的新數值
      var orig = H.pick([80, 120, 150, 200, 250, 400]);
      var inc = H.pick([10, 15, 20, 25, 30]);
      var ans = H.rd(orig * (1 + inc / 100), 1);
      return H.mkQ(1, 'No mês passado, a biblioteca emprestou ' + orig + ' livros; este mês os empréstimos aumentaram ' + inc + '% em relação ao mês passado. Quantos livros foram emprestados este mês?',
        H.fmt(ans) + ' livros', [H.fmt(orig + inc) + ' livros', H.fmt(H.rd(orig * inc / 100, 1)) + ' livros', H.fmt(H.rd(orig * (1 - inc / 100), 1)) + ' livros'],
        'Novo valor = Valor inicial × (1 + ' + inc + '%) = ' + orig + ' × ' + (100 + inc) + '% = ' + H.fmt(ans) + ' livros.', { mode: 'word' });
    },
    function () { // T05 減少了 X% 後的新數值
      var orig = H.pick([100, 150, 200, 240, 300, 500]);
      var dec = H.pick([10, 15, 20, 25, 30]);
      var ans = H.rd(orig * (1 - dec / 100), 1);
      return H.mkQ(1, 'Este mês, o consumo de eletricidade da escola em relação aos ' + orig + ' kWh do mês passado diminuiu ' + dec + '%. Qual foi o consumo de eletricidade deste mês?',
        H.fmt(ans) + ' kWh', [H.fmt(orig - dec) + ' kWh', H.fmt(H.rd(orig * dec / 100, 1)) + ' kWh', H.fmt(H.rd(orig * (1 + dec / 100), 1)) + ' kWh'],
        'Consumo deste mês = ' + orig + ' × (1 − ' + dec + '%) = ' + H.fmt(ans) + ' kWh.', { mode: 'fill' });
    },
    function () { // T06 求增加了百分之幾
      var orig = H.pick([40, 50, 80, 100, 200]);
      var pct = H.pick([15, 20, 25, 30, 40]);
      var now = orig + (orig * pct) / 100;
      return H.mkQ(1, 'O preço de uma revista aumentou de ' + orig + ' € para ' + now + ' €. Em que percentagem aumentou o preço?',
        pct + '%', [(now - orig) + '%', H.fmt(H.rd(((now - orig) / now) * 100, 1)) + '%', (100 + pct) + '%'],
        'Percentagem de aumento = (Novo valor − Valor inicial) ÷ Valor inicial × 100% = (' + now + ' − ' + orig + ') ÷ ' + orig + ' × 100% = ' + pct + '% (o denominador tem de ser o valor inicial!).', { mode: 'fill' });
    },
    function () { // T07 求減少了百分之幾
      var orig = H.pick([50, 80, 100, 200, 250]);
      var pct = H.pick([10, 20, 25, 30, 40]);
      var now = orig - (orig * pct) / 100;
      return H.mkQ(1, 'O volume de água da albufeira diminuiu de ' + orig + ' dezenas de milhares de m³ para ' + now + ' dezenas de milhares de m³. Qual foi a percentagem de redução?',
        pct + '%', [(orig - now) + '%', (100 - pct) + '%', H.fmt(H.rd(((orig - now) / now) * 100, 1)) + '%'],
        'Percentagem de redução = (' + orig + ' − ' + now + ') ÷ ' + orig + ' × 100% = ' + pct + '%。', { mode: 'fill' });
    },
    function () { // T08 及格率／出席率計算
      var tot = H.pick([40, 50, 80, 200]);
      var absent = H.pick([2, 4, 6, 8]);
      var present = tot - absent;
      var rate = H.rd((present / tot) * 100, 1);
      return H.mkQ(1, 'O 6.º ano tem ao todo ' + tot + ' alunos; hoje ' + absent + ' alunos faltaram hoje. Qual é a taxa de assiduidade de hoje?',
        H.fmt(rate) + '%', [H.fmt(100 - rate) + '%', present + '%', H.fmt(rate - 5) + '%'],
        'Calcula primeiro o número de alunos presentes: ' + tot + ' − ' + absent + ' = ' + present + ' alunos; taxa de assiduidade = ' + present + ' ÷ ' + tot + ' × 100% = ' + H.fmt(rate) + '%。', { mode: 'fill' });
    },
    function () { // T09 兩項佔比相加
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = H.pick([25, 30, 35]);
      var p2 = H.pick([15, 20, 25]);
      var ans = H.rd(tot * (p1 + p2) / 100, 0);
      return H.mkQ(1, 'Uma banca da feira do livro tem ao todo ' + tot + ' livros; os livros de histórias representam ' + p1 + '% e os de divulgação científica representam ' + p2 + '%. Quantos livros há ao todo destes dois tipos?',
        ans + ' livros', [H.rd(tot * p1 / 100, 0) + ' livros', H.rd(tot * (100 - p1 - p2) / 100, 0) + ' livros', (ans + 20) + ' livros'],
        'No total representam (' + p1 + '% + ' + p2 + '%) = ' + (p1 + p2) + '%, perfazendo ' + tot + ' × ' + (p1 + p2) + '% = ' + ans + ' livros.', { mode: 'fill' });
    },
    function () { // T10 兩項佔比之差
      var tot = H.pick([200, 250, 300, 400]);
      var p1 = H.pick([45, 50, 55, 60]);
      var p2 = H.pick([20, 25, 30]);
      var ans = H.rd(tot * (p1 - p2) / 100, 0);
      return H.mkQ(1, 'No dia da plantação da escola há ao todo ' + tot + ' vasos de plantas; as rosas representam ' + p1 + '% e os girassóis representam ' + p2 + '%. Quantos vasos de rosas há a mais do que de girassóis?',
        ans + ' vasos', [(p1 - p2) + ' vasos', H.rd(tot * (p1 + p2) / 100, 0) + ' vasos', (ans + 10) + ' vasos'],
        'Diferença: ' + tot + ' × (' + p1 + '% − ' + p2 + '%) = ' + tot + ' × ' + (p1 - p2) + '% = ' + ans + ' vasos.', { mode: 'word' });
    },
    function () { // T11 已知部分與百分率求總數（基本逆推）
      var pct = H.pick([20, 25, 40, 50]);
      var tot = H.pick([80, 120, 160, 200, 240]);
      var part = (tot * pct) / 100;
      return H.mkQ(1, H.pick(H.NAMES) + ' colecionou ' + part + ' autocolantes, o que corresponde exatamente a ' + pct + '% da coleção completa. Quantos autocolantes tem a coleção completa?',
        tot + ' autocolantes', [H.rd(part * pct / 100, 1) + ' autocolantes', (part + pct) + ' autocolantes', (tot + 40) + ' autocolantes'],
        'Total = Parte ÷ Percentagem = ' + part + ' ÷ ' + pct + '% = ' + tot + ' autocolantes.', { mode: 'fill' });
    },
    function () { // T12 男生女生比例轉化
      var boysPct = H.pick([42, 45, 48, 55, 58, 62]);
      var tot = H.pick([100, 200, 300]);
      var girls = (tot * (100 - boysPct)) / 100;
      return H.mkQ(1, 'O coro tem ao todo ' + tot + ' elementos; os rapazes representam ' + boysPct + '%. Quantas raparigas há?',
        girls + ' pessoas', [(tot - girls) + ' pessoas', (100 - boysPct) + ' pessoas', (girls + 10) + ' pessoas'],
        'As raparigas representam 100% − ' + boysPct + '% = ' + (100 - boysPct) + '%, logo há ' + tot + ' × ' + (100 - boysPct) + '% = ' + girls + ' alunos.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 逆向求原值：A 比 B 多 X%，已知 A 求 B！
      var p = H.pickTwo(H.NAMES);
      var pct = H.pick([20, 25, 50]);
      var b = H.pick([60, 80, 100, 120, 160]);
      var a = b * (1 + pct / 100);
      return H.mkQ(2, p[0] + ' tem de mesada ' + a + ' dólares, em comparação com ' + p[1] + ' mais ' + pct + '%。' + p[1] + ' tem quantos euros de mesada?',
        b + ' $', [H.fmt(a * (1 - pct / 100)) + ' $', (a - pct) + ' $', H.fmt(a * (1 + pct / 100)) + ' $'],
        'Armadilha clássica de comparação inversa! A base (100%) é ' + p[1] + ', portanto ' + p[0] + ' é (1 + ' + pct + '%); para calcular ' + p[1] + ' deve usar-se a divisão: ' + a + ' ÷ (1 + ' + pct + '%) = ' + b + ' € (não calcules ' + a + ' × (1 − ' + pct + '%)!)。',
        { mode: 'mc', trap: 'Comparação inversa: A tem mais X% do que B, calcular B' });
    },
    function () { // T14 逆向求原值：A 比 B 少 X%，已知 A 求 B！
      var pct = H.pick([20, 25, 40]);
      var b = H.pick([100, 150, 200, 250]);
      var a = b * (1 - pct / 100);
      return H.mkQ(2, 'Um modelo de sapatilhas custa agora ' + a + ' €, sendo ' + pct + '% mais barato do que o preço original. Qual é o preço original destas sapatilhas?',
        b + ' $', [H.fmt(a * (1 + pct / 100)) + ' $', (a + pct) + ' $', H.fmt(a / (pct / 100)) + ' $'],
        'O preço atual corresponde a (1 − ' + pct + '%) = ' + (100 - pct) + '%) do preço original; Preço original = ' + a + ' ÷ ' + (100 - pct) + '% = ' + b + ' € (não multipliques o preço atual diretamente por 1 + ' + pct + '%)。',
        { mode: 'word', trap: 'Comparação inversa: menos X% do que o preço original, calcular o preço original' });
    },
    function () { // T15 「佔餘下的 X%」高年級王牌陷阱！
      var nm = H.pick(H.NAMES);
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = H.pick([20, 25, 40]);
      var p2 = H.pick([25, 50, 60]);
      var rem1 = tot * (100 - p1) / 100;
      var day2 = H.rd(rem1 * p2 / 100, 1);
      var wrong = H.rd(tot * p2 / 100, 1);
      return H.mkQ(2, nm + ' tinha ' + tot + ' €. No primeiro dia gastou ' + p1 + '% do total e, no segundo dia, gastou [DO RESTANTE] ' + p2 + '%. Quanto gastou no segundo dia?',
        H.fmt(day2) + ' $', [H.fmt(wrong) + ' $', H.fmt(rem1 - day2) + ' $', H.fmt(tot - rem1 + day2) + ' $'],
        'Armadilha clássica « ' + p2 + '% do restante»! Após o primeiro dia restam ' + tot + ' × (1 − ' + p1 + '%) = ' + rem1 + ' €, e no segundo dia gasta ' + rem1 + ' × ' + p2 + '% = ' + H.fmt(day2) + ' € (não uses diretamente ' + tot + ' × ' + p2 + '%)。',
        { mode: 'word', trap: 'Percentagem «X% do restante»' });
    },
    function () { // T16 「A 比 B 多 25%，則 B 比 A 少百分之幾？」（基準量轉換！）
      var pack = H.pick([
        { up: 25, down: '20%', w1: '25%', w2: '15%', w3: '75%' },
        { up: 20, down: '16 2/3%', w1: '20%', w2: '25%', w3: '80%' },
        { up: 50, down: '33 1/3%', w1: '50%', w2: '25%', w3: '66 2/3%' }
      ]);
      return H.mkQ(2, 'O número A é maior do que o número B em ' + pack.up + '%. Então, o número B é menor do que o número A em que percentagem?', pack.down,
        [pack.w1, pack.w2, pack.w3],
        'Se B = 100, então A = ' + (100 + pack.up) + '; B é menor do que A em ' + pack.up + ' ÷ ' + (100 + pack.up) + ' × 100% = ' + pack.down + ' (o denominador passou a ser A, por isso a resposta não é ' + pack.up + '%!)。',
        { mode: 'mc', trap: 'Armadilha da troca do valor de referência' });
    },
    function () { // T17 多餘資訊干擾 ＋ 求部分百分比
      var apples = H.pick([30, 45, 60]);
      var oranges = H.pick([20, 35, 40]);
      var choc = H.ri(15, 35);
      var fruitTot = apples + oranges;
      var pct = H.rd((apples / fruitTot) * 100, 1);
      return H.mkQ(2, 'Na mesa da festa há ' + apples + ' maçãs, ' + oranges + ' laranjas e ' + choc + ' chocolates. Que percentagem de todas as [FRUTAS] são maçãs?',
        H.fmt(pct) + '%', [H.fmt(H.rd((apples / (fruitTot + choc)) * 100, 1)) + '%', H.fmt(100 - pct) + '%', apples + '%'],
        'Informação distrativa: os chocolates não são fruta! Total de frutas = ' + apples + ' + ' + oranges + ' = ' + fruitTot + ' frutos, e as maçãs representam ' + apples + ' ÷ ' + fruitTot + ' × 100% = ' + H.fmt(pct) + '%。',
        { mode: 'fill', trap: 'Distrator com informação supérflua (chocolates não são fruta)' });
    },
    function () { // T18 隱藏數量（兩打 / 一打半）＋ 損壞率
      var dozens = H.pick([2, 3, 4]);
      var total = dozens * 12;
      var badPct = 25;
      var good = (total * 75) / 100;
      return H.mkQ(2, 'Uma frutaria recebeu ' + dozens + ' dúzias de ovos; após verificação, descobriu-se que ' + badPct + '% estavam partidos. Quantos ovos inteiros há?',
        good + ' ovos', [(total - good) + ' ovos', (dozens * 3) + ' ovos', (good + 6) + ' ovos'],
        'Converte primeiro a quantidade oculta: ' + dozens + ' dúzia(s) = ' + total + ' unidades; as intactas representam 1 − 25% = 75%, num total de ' + total + ' × 75% = ' + good + ' animais.',
        { mode: 'fill', trap: 'Quantidade oculta (dúzia = 12) + pergunta pelas intactas, não partidas' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 先加價 X% 再減價 X%（必定比原價低！）
      var orig = H.pick([200, 400, 500, 1000]);
      var pct = H.pick([10, 20]);
      var finalP = orig * (1 + pct / 100) * (1 - pct / 100);
      var diffPct = (pct * pct) / 100;
      return H.mkQ(3, 'Um par de ténis com preço original de ' + orig + ' dólares teve primeiro um aumento de ' + pct + '% e, um mês depois, teve um desconto sobre o novo preço de ' + pct + '%. Quantos dólares ficou mais barato o preço final em relação ao preço original?',
        H.fmt(orig - finalP) + ' $', ['0 dólares (igual ao preço original)', H.fmt(orig * pct / 100) + ' $', H.fmt(orig - finalP + 10) + ' $'],
        'Após o aumento: ' + orig + ' × (1 + ' + pct + '%) = ' + (orig * (1 + pct / 100)) + ' dólares; depois o desconto: × (1 − ' + pct + '%) = ' + finalP + ' dólares, ficando mais barato em ' + (orig - finalP) + ' dólares (descida líquida de ' + diffPct + '%, nunca fica igual!).',
        { mode: 'word', trap: 'Aumentar e depois diminuir na mesma percentagem resulta sempre numa descida' });
    },
    function () { // T20 兩次「餘下百分比」逆推原總數
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = 20; // 餘 80%
      var p2 = 25; // 餘 80% * 75% = 60%
      var left = (tot * 60) / 100;
      return H.mkQ(3, H.pick(H.NAMES) + ' Gastou ' + p1 + '% da sua mesada em livros e depois ' + p2 + '% do restante em material escolar, sobrando ainda ' + left + ' dólares. Quanto dinheiro tinha ela originalmente? (Mostra os cálculos)',
        tot + ' $', [H.fmt(H.rd(left / 0.55, 1)) + ' $', (left * 2) + ' $', (tot + 50) + ' $'],
        'O restante representa (1 − 20%) × (1 − 25%) = 80% × 75% = 60% do total; valor original = ' + left + ' ÷ 60% = ' + tot + ' dólares (não subtraias erradamente 1 − 20% − 25% = 55%).',
        { mode: 'word', trap: 'Calcular o total a partir de «X% do restante»' });
    }
  ];

  // =========================================================================
  // 04. MATH-P6-04-DISCOUNT：折扣與日常百分比應用（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-04-DISCOUNT'] = [
    function () { // T01 基本幾折求售價（八折 / 七折 / 九折）
      var disc = H.pick([[8, '20% de desconto', 0.8], [7, '30% de desconto', 0.7], [9, '10% de desconto', 0.9], [6, '40% de desconto', 0.6]]);
      var mp = H.pick([120, 150, 200, 250, 320, 400]);
      var sp = H.rd(mp * disc[2], 1);
      return H.mkQ(1, 'Quantos lados retos tem um ' + H.pick(H.ITEMS_SPORT) + ' Com preço de tabela de ' + mp + ' dólares, agora vendido com ' + disc[1] + ', qual é o preço com desconto em dólares?',
        H.money(sp), [H.money(mp - sp), H.money(mp - disc[0] * 10), H.money(sp + 20)],
        disc[1] + ' Ou seja, vendido a ' + (disc[2] * 100) + '% do preço de tabela: ' + mp + ' × ' + (disc[2] * 100) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位折扣（八五折 / 七五折 / 九五折）
      var disc = H.pick([['15% de desconto', 0.85], ['25% de desconto', 0.75], ['5% de desconto', 0.95], ['35% de desconto', 0.65]]);
      var mp = H.pick([160, 200, 240, 320, 400]);
      var sp = H.rd(mp * disc[1], 1);
      return H.mkQ(1, H.pick(H.SHOPS) + ' Em grande liquidação, todos os artigos com preço original de ' + mp + ' dólares são vendidos com ' + disc[0] + '. Qual é o preço atual em dólares?',
        H.money(sp), [H.money(mp - sp), H.money(H.rd(mp * (disc[1] - 0.1), 1)), H.money(sp + 15)],
        disc[0] + ' = ' + Math.round(disc[1] * 100) + '%; preço de venda = ' + mp + ' × ' + Math.round(disc[1] * 100) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T03 求便宜了（節省了）多少元
      var disc = H.pick([['20% de desconto', 0.8], ['30% de desconto', 0.7], ['15% de desconto', 0.85], ['25% de desconto', 0.75]]);
      var mp = H.pick([120, 200, 280, 360, 400]);
      var save = H.rd(mp * (1 - disc[1]), 1);
      return H.mkQ(1, 'Um par de ténis com preço original de ' + mp + ' dólares é o preço de um casaco agora vendido com ' + disc[0] + '. Quantos dólares pode o cliente poupar ao comprar este casaco?',
        H.money(save), [H.money(mp - save), H.money(save + 10), H.money(H.rd(save / 2, 1))],
        'Valor poupado = preço de tabela × (1 − ' + Math.round(disc[1] * 100) + '%) = ' + mp + ' × ' + Math.round((1 - disc[1]) * 100) + '% = ' + H.money(save) + '。', { mode: 'fill' });
    },
    function () { // T04 已知原價與售價求折扣（幾折）
      var pair = H.pick([[0.8, '20% de desconto'], [0.7, '30% de desconto'], [0.75, '25% de desconto'], [0.85, '15% de desconto'], [0.6, '40% de desconto']]);
      var mp = H.pick([100, 200, 400]);
      var sp = mp * pair[0];
      return H.mkQ(1, 'Um par de ténis com preço original de ' + mp + ' dólares foi reduzido para ' + sp + ' dólares. Com que desconto foi vendido este par de ténis?',
        pair[1], ['80% de desconto', '70% de desconto', pair[1] === '20% de desconto' ? '25% de desconto' : '20% de desconto'],
        'Percentagem paga = preço de venda ÷ preço original × 100% = ' + sp + ' ÷ ' + mp + ' × 100% = ' + Math.round(pair[0] * 100) + '%, ou seja, ' + pair[1] + '。', { mode: 'mc' });
    },
    function () { // T05 買多件折實總價
      var nm = H.pick(H.NAMES);
      var item = H.pick(H.ITEMS_STATIONERY);
      var mp = H.pick([20, 25, 30, 40]);
      var qty = H.ri(3, 6);
      var disc = H.pick([['20% de desconto', 0.8], ['10% de desconto', 0.9]]);
      var ans = H.rd(mp * qty * disc[1], 1);
      return H.mkQ(1, 'Cada ' + item + ' Com preço de tabela de ' + mp + ' dólares, ' + nm + ' comprou ' + qty + ' artigo(s) com ' + disc[0] + ' de promoção, quanto se deve pagar no total?',
        H.money(ans), [H.money(mp * qty), H.money(mp * qty - ans), H.money(ans + mp)],
        'Preço total = ' + mp + ' × ' + qty + ' × ' + Math.round(disc[1] * 100) + '% = ' + H.money(ans) + '。', { mode: 'word' });
    },
    function () { // T06 銀行單利息（1 年）
      var p = H.pick([2000, 4000, 5000, 8000, 10000]);
      var r = H.pick([2, 3, 4, 5]);
      var inter = (p * r) / 100;
      return H.mkQ(1, H.pick(H.ADULTS) + ' Decomponha ' + p + ' dólares são depositados no banco a uma taxa de juro anual de ' + r + '%. Após 1 ano de depósito, quantos dólares de juros se podem obter?',
        inter + ' $', [(p + inter) + ' $', (inter * 10) + ' $', (inter / 2) + ' $'],
        'Juro simples = capital × taxa de juro anual × anos = ' + p + ' × ' + r + '% × 1 = ' + inter + ' euros.', { mode: 'fill' });
    },
    function () { // T07 銀行本利和（2 年）
      var p = H.pick([5000, 6000, 8000, 10000]);
      var r = H.pick([2, 3, 4]);
      var inter = (p * r * 2) / 100;
      return H.mkQ(1, H.pick(H.ADULTS) + ' Decomponha ' + p + ' dólares são colocados num depósito a prazo de 2 anos no banco, com taxa de juro anual de ' + r + '%. No vencimento, quantos dólares se podem levantar no total (capital e juros)?',
        (p + inter) + ' $', [inter + ' $', (p + inter / 2) + ' $', (p + inter * 2) + ' $'],
        'Juros de 2 anos = ' + p + ' × ' + r + '% × 2 = ' + inter + ' dólares; montante total = ' + p + ' + ' + inter + ' = ' + (p + inter) + ' euros.', { mode: 'word' });
    },
    function () { // T08 盈利與成本（賺 X%）
      var cost = H.pick([80, 120, 150, 200, 300]);
      var prof = H.pick([15, 20, 25, 30]);
      var sp = H.rd(cost * (1 + prof / 100), 1);
      return H.mkQ(1, 'Uma loja de brinquedos comprou uma caixa de maquete ao preço de custo de ' + cost + ' dólares e vendeu-a com um lucro de ' + prof + '%. Qual é o preço de venda em dólares?',
        H.money(sp), [H.money(sp - cost), H.money(cost + prof), H.money(H.rd(cost * (1 - prof / 100), 1))],
        'Preço de venda = custo × (1 + ' + prof + '%) = ' + cost + ' × ' + (100 + prof) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T09 虧蝕計算（蝕 X%）
      var cost = H.pick([100, 150, 200, 250, 400]);
      var loss = H.pick([10, 15, 20, 30]);
      var sp = H.rd(cost * (1 - loss / 100), 1);
      return H.mkQ(1, 'O lojista comprou um artigo por ' + cost + ' dólares e, na liquidação, vendeu-o com prejuízo de ' + loss + '%. Qual é o preço de venda deste artigo?',
        H.money(sp), [H.money(cost - sp), H.money(cost - loss), H.money(H.rd(cost * (1 + loss / 100), 1))],
        'Preço de venda = ' + cost + ' × (1 − ' + loss + '%) = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T10 餐廳加一服務費（香港日常必考！）
      var bill = H.pick([120, 150, 180, 240, 300, 360]);
      var total = H.rd(bill * 1.1, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' Uma família almoçou num restaurante e o preço original da comida totalizou ' + bill + ' dólares, sendo cobrada uma «taxa de serviço de 10%». Quanto devem pagar no total?',
        H.money(total), [H.money(bill * 0.1), H.money(bill + 1), H.money(bill + 10)],
        'Taxa de serviço (10%) = ' + bill + ' × 10% = ' + (bill * 0.1) + ' dólares; total da conta = ' + bill + ' × (1 + 10%) = ' + H.money(total) + '。', { mode: 'fill' });
    },
    function () { // T11 折扣後找回金額
      var mp = H.pick([120, 160, 180, 220]);
      var sp = H.rd(mp * 0.75, 1);
      var pay = 200;
      var chg = H.rd(pay - sp, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' Comprou uma mochila com preço de tabela de ' + mp + ' dólares, vendida com 25% de desconto (75% do preço), e pagou com uma nota de 200 dólares. Quanto deve receber de troco?',
        H.money(chg), [H.money(sp), H.money(200 - mp), H.money(chg + 10)],
        'Preço com desconto = ' + mp + ' × 75% = ' + H.money(sp) + '; troco = 200 − ' + H.fmt(sp) + ' = ' + H.money(chg) + '。', { mode: 'word' });
    },
    function () { // T12 買二送一 / 買三送一相等於幾折
      var pack = H.pick([
        { txt: 'Compre 3, leve 4', ans: '25% de desconto', w: ['70% de desconto', '75% de desconto', '33% de desconto'], note: 'Paga 3 e leva 4: 3 ÷ 4 = 75% do preço = 25% de desconto' },
        { txt: 'Compre 4, leve 5', ans: '20% de desconto', w: ['80% de desconto', '25% de desconto', '15% de desconto'], note: 'Paga 4 e leva 5: 4 ÷ 5 = 80% do preço = 20% de desconto' },
        { txt: 'Compre 1, leve 2', ans: '50% de desconto', w: ['90% de desconto', '10% de desconto', '25% de desconto'], note: 'Paga 1 e leva 2: 1 ÷ 2 = 50% do preço = 50% de desconto' }
      ]);
      return H.mkQ(1, 'No supermercado, as bebidas têm a promoção « ' + pack.txt + ' » (todas ao mesmo preço). A que desconto equivale esta promoção?',
        pack.ans, pack.w, pack.note + '。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 中文「八折」vs 英文「20% OFF」混淆陷阱！
      var offPct = H.pick([20, 25, 30, 15]);
      var mp = H.pick([200, 300, 400]);
      var sp = H.rd(mp * (100 - offPct) / 100, 1);
      return H.mkQ(2, 'O cartaz do centro comercial diz «Toda a loja com ' + offPct + '% OFF». Numa camisola desportiva com preço de tabela de ' + mp + ' dólares, qual é o preço final com desconto?',
        H.money(sp), [H.money(mp - sp), H.money(mp - offPct), H.money(sp + 20)],
        'Armadilha comum de descontos! « ' + offPct + '% OFF» significa subtrair ' + offPct + '% (ou seja, pagar ' + (100 - offPct) + '%), e nunca multiplicar por ' + offPct + '%! Preço de venda = ' + mp + ' × (1 − ' + offPct + '%) = ' + H.money(sp) + '。',
        { mode: 'mc', trap: 'Diferença entre «% do preço» e «% OFF»' });
    },
    function () { // T14 已知折實價反推標價（除法！）
      var disc = H.pick([['20% de desconto', 0.8], ['25% de desconto', 0.75], ['40% de desconto', 0.6]]);
      var mp = H.pick([160, 200, 240, 320, 400]);
      var sp = H.rd(mp * disc[1], 1);
      return H.mkQ(2, 'Uma mala de viagem é vendida com ' + disc[0] + ' e o preço com desconto é ' + H.money(sp) + ' dólares. Qual é o seu preço original (preço de tabela)?',
        mp + ' $', [H.money(H.rd(sp * (2 - disc[1]), 1)), H.money(H.rd(sp * disc[1], 1)), (mp + 40) + ' $'],
        'Preço original = preço com desconto ÷ percentagem paga = ' + H.fmt(sp) + ' ÷ ' + Math.round(disc[1] * 100) + '% = ' + mp + ' euros.',
        { mode: 'fill', trap: 'Calcular o preço de tabela a partir do preço com desconto' });
    },
    function () { // T15 已知「便宜了多少元」反推標價！
      var disc = H.pick([['20% de desconto', 0.8, 20], ['25% de desconto', 0.75, 25], ['30% de desconto', 0.7, 30]]);
      var mp = H.pick([200, 300, 400, 500]);
      var save = (mp * disc[2]) / 100;
      return H.mkQ(2, 'Um dicionário de capa dura é vendido com ' + disc[0] + ', ficando mais barato em relação ao preço de tabela em ' + save + ' dólares. Qual é o preço de tabela deste dicionário?',
        mp + ' $', [H.fmt(H.rd(save / disc[1], 1)) + ' $', (save * 2) + ' $', (mp - save) + ' $'],
        'Ponto-chave: ' + save + ' dólares é o «valor poupado», que corresponde à redução (1 − ' + Math.round(disc[1] * 100) + '%) = ' + disc[2] + '%! Preço de tabela = ' + save + ' ÷ ' + disc[2] + '% = ' + mp + ' euros.',
        { mode: 'word', trap: 'Calcular o preço original a partir do valor poupado' });
    },
    function () { // T16 疊加折扣「折上折」（八折後會員再九折 ≠ 七折！）
      var mp = H.pick([200, 300, 400, 500]);
      var sp = H.rd(mp * 0.8 * 0.9, 1);
      var wrong = H.rd(mp * 0.7, 1);
      return H.mkQ(2, 'Um casaco de penas com preço de tabela de ' + mp + ' dólares é vendido primeiro com 20% de desconto (80% do preço), e os membros têm ainda 10% de desconto adicional («desconto sobre desconto»). Quanto deve pagar um membro no final?',
        H.money(sp), [H.money(wrong), H.money(mp * 0.8), H.money(mp - sp)],
        'Armadilha de descontos sucessivos: 20% de desconto e depois 10% de desconto é × 80% × 90% = 72% (28% de desconto), nunca 30% de desconto (70%)! Preço de venda = ' + mp + ' × 80% × 90% = ' + H.money(sp) + '。',
        { mode: 'mc', trap: 'Descontos sucessivos («desconto sobre desconto»)' });
    },
    function () { // T17 隱藏時間單位（半年 = 0.5 年）單利息計算
      var p = H.pick([4000, 6000, 8000, 12000]);
      var r = H.pick([3, 4, 5]);
      var inter = (p * r * 0.5) / 100;
      return H.mkQ(2, H.pick(H.ADULTS) + ' Decomponha ' + p + ' dólares são depositados no banco a uma taxa de juro anual de ' + r + '%. Após «meio ano» de depósito, quantos dólares de juros se podem obter?',
        inter + ' $', [(inter * 2) + ' $', (inter * 12) + ' $', (p + inter) + ' $'],
        'Armadilha de tempo oculto: «meio ano» = 0.5 anos (6/12 anos)! Juros = ' + p + ' × ' + r + '% × 0.5 = ' + inter + ' dólares (não te esqueças de multiplicar por 0.5).',
        { mode: 'fill', trap: 'Quantidade oculta: meio ano = 0.5 anos' });
    },
    function () { // T18 比較哪個優惠較抵（「七五折」vs「20% OFF」vs「滿額減」）
      var mp = 400;
      return H.mkQ(2, 'A mesma mochila com preço de tabela de 400 dólares tem promoções diferentes em quatro lojas. Em qual loja o preço com desconto é [o mais barato]?',
        'Loja C: 30% OFF',
        ['Loja A: 25% de desconto (75% do preço)', 'Loja B: 20% OFF', 'Loja D: 20% de desconto (80% do preço) e menos 25 dólares'],
        'Cálculo um a um: Loja A: 400×75%=300 dólares; Loja B: 400×80%=320 dólares; Loja C: 400×70%=280 dólares; Loja D: 400×80%−25=295 dólares; logo, a Loja C é a mais barata!',
        { mode: 'mc', trap: 'Comparação de descontos em quatro lojas' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 標價、折扣與成本盈利綜合（呈分試壓軸題！）
      var cost = H.pick([100, 150, 200, 250]);
      var mp = cost * 1.5; // 標價比成本高 50%
      var sp = mp * 0.8;   // 八折出售 -> 1.2 * cost = 賺 20%
      var profit = sp - cost;
      return H.mkQ(3, 'O lojista comprou uns auscultadores ao custo de ' + cost + ' dólares, aumentou primeiro o custo em 50% para definir o preço de tabela e depois vendeu-os com 20% de desconto (80% do preço). Quantos dólares lucrou no final ao vender estes auscultadores? (Ou qual foi a percentagem de lucro?)',
        'Lucro de ' + profit + ' dólares (20%)',
        ['Lucro de ' + (mp - cost) + ' dólares (30%)', 'Prejuízo de ' + profit + ' $', 'Sem lucro nem prejuízo (0 dólares)'],
        'Passos: (1) Preço de tabela = ' + cost + ' × (1 + 50%) = ' + mp + ' dólares; (2) Preço de venda = ' + mp + ' × 80% = ' + sp + ' dólares; (3) Lucro = ' + sp + ' − ' + cost + ' = ' + profit + ' dólares (20%).',
        { mode: 'word', trap: 'Custo → Preço de tabela → Desconto → Lucro líquido' });
    },
    function () { // T20 先折扣再加一服務費（香港酒樓／餐廳實戰題）
      var bill = H.pick([200, 300, 400, 500]);
      var discSp = bill * 0.8;
      var svc = bill * 0.1; // 香港餐廳常見按原價計加一！
      var total = discSp + svc;
      return H.mkQ(3, 'O preço original da comida no restaurante é ' + bill + ' dólares; os membros têm 20% de desconto (pagam 80%) na comida, mas a «taxa de serviço de 10%» deve ser calculada sobre o [preço original]. Qual é o total da conta?',
        total + ' $', [(discSp * 1.1) + ' $', (bill * 0.9) + ' $', (discSp + 10) + ' $'],
        'Armadilha clássica: a taxa de serviço é calculada sobre o preço original! Comida com desconto = ' + bill + ' × 80% = ' + discSp + ' dólares, taxa de serviço (10%) = ' + bill + ' × 10% = ' + svc + ' dólares, total = ' + total + ' euros.',
        { mode: 'word', trap: 'Taxa de serviço de 10% sobre o preço original' });
    }
  ];

  // =========================================================================
  // 05. MATH-P6-05-EQUATION2：簡易方程（二）（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-05-EQUATION2'] = [
    function () { // T01 ax + b = c
      var a = H.ri(2, 7), x = H.ri(4, 15), b = H.ri(3, 19), c = a * x + b;
      return H.mkQ(1, 'Resolve a equação: ' + a + 'x + ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + (x + 2), 'x = ' + Math.round((c + b) / a), 'x = ' + (c - b)],
        'Primeiro, elimina a adição/subtração: ' + a + 'x = ' + c + ' − ' + b + ' = ' + (c - b) + '; depois, elimina a multiplicação/divisão: x = ' + (c - b) + ' ÷ ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T02 ax - b = c
      var a = H.ri(2, 8), x = H.ri(5, 16), b = H.ri(4, 18), c = a * x - b;
      return H.mkQ(1, 'Resolve a equação: ' + a + 'x − ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + Math.max(1, Math.round((c - b) / a)), 'x = ' + (x + 3), 'x = ' + (c + b)],
        'Soma aos dois lados ' + b + ' dá ' + a + 'x = ' + (c + b) + ', e depois divide ambos os lados por ' + a + ' para obter x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T03 x / a + b = c
      var a = H.ri(2, 6), q = H.ri(3, 10), x = a * q, b = H.ri(4, 15), c = q + b;
      return H.mkQ(1, 'Resolver a equação: x/' + a + ' + ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + q, 'x = ' + ((c + b) * a), 'x = ' + (x + a)],
        'Primeiro, subtrai ' + b + ' para obter x/' + a + ' = ' + q + ', e depois multiplica por ' + a + ' para obter x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T04 x / a - b = c
      var a = H.ri(3, 7), q = H.ri(6, 12), x = a * q, b = H.ri(2, 5), c = q - b;
      return H.mkQ(1, 'Resolver a equação: x/' + a + ' − ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + ((c - b) * a), 'x = ' + q, 'x = ' + (x - a)],
        'Primeiro, soma ' + b + ' para obter x/' + a + ' = ' + q + ', e depois multiplica por ' + a + ' para obter x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T05 a(x + b) = c（括號方程）
      var a = H.ri(2, 6), x = H.ri(4, 14), b = H.ri(2, 9), c = a * (x + b);
      return H.mkQ(1, 'Resolve a equação: ' + a + '(x + ' + b + ') = ' + c, 'x = ' + x,
        ['x = ' + (x + b), 'x = ' + Math.round((c - b) / a), 'x = ' + (x + 2)],
        'Primeiro, trata os parênteses como um grupo e divide ambos os lados por ' + a + ' para obter x + ' + b + ' = ' + (x + b) + ', logo x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T06 a(x - b) = c（括號方程）
      var a = H.ri(3, 7), x = H.ri(8, 18), b = H.ri(2, 6), c = a * (x - b);
      return H.mkQ(1, 'Resolve a equação: ' + a + '(x − ' + b + ') = ' + c, 'x = ' + x,
        ['x = ' + (x - b), 'x = ' + (x - 2 * b), 'x = ' + Math.round((c + b) / a)],
        'Dividindo ambos os lados por ' + a + ' obtém-se x - ' + b + ' = ' + (x - b) + '; somando mais ' + b + ' para obter x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T07 合併同類項 ax + bx = c
      var a = H.ri(2, 5), b = H.ri(2, 4), x = H.ri(4, 14), c = (a + b) * x;
      return H.mkQ(1, 'Resolve a equação: ' + a + 'x + ' + b + 'x = ' + c, 'x = ' + x,
        ['x = ' + (x + 2), 'x = ' + Math.round(c / a), 'x = ' + (a + b)],
        'Primeiro juntam-se os termos semelhantes: (' + a + ' + ' + b + ')x = ' + (a + b) + 'x = ' + c + ', logo x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T08 合併同類項 ax - bx = c
      var b = H.ri(2, 4), a = b + H.ri(2, 4), x = H.ri(5, 16), c = (a - b) * x;
      return H.mkQ(1, 'Resolve a equação: ' + a + 'x − ' + b + 'x = ' + c, 'x = ' + x,
        ['x = ' + Math.round(c / (a + b)), 'x = ' + (x + 3), 'x = ' + (a - b)],
        'Primeiro, junta-se: ' + (a - b) + 'x = ' + c + '，x = ' + c + ' ÷ ' + (a - b) + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T09 含分數系數的方程 (2/3)x = c
      var num = H.pick([2, 3, 4]), den = num + H.pick([1, 2, 3]);
      var g = H.gcd(num, den); num /= g; den /= g;
      var k = H.ri(3, 9), x = den * k, c = num * k;
      return H.mkQ(1, 'Resolve a equação: ' + num + '/' + den + ' x = ' + c, 'x = ' + x,
        ['x = ' + Math.round((c * num) / den), 'x = ' + (c + den), 'x = ' + (x + den)],
        'Multiplicando ambos os lados pelo inverso ' + den + '/' + num + '：x = ' + c + ' × ' + den + ' ÷ ' + num + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T10 含百分數的方程 (1 + 20%)x = c
      var p = H.pick([20, 25, 50]);
      var x = H.pick([40, 60, 80, 120]);
      var c = x * (1 + p / 100);
      return H.mkQ(1, 'Resolve a equação: (1 + ' + p + '%) y = ' + c, 'y = ' + x,
        ['y = ' + H.rd(c * (1 - p / 100), 1), 'y = ' + (c - p), 'y = ' + (x + 20)],
        (100 + p) + '% y = ' + c + '，y = ' + c + ' ÷ ' + ((100 + p) / 100) + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T11 購物列方程應用題
      var nm = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var qty = H.ri(3, 6), unit = H.ri(8, 24), extra = H.ri(12, 35), tot = qty * unit + extra;
      return H.mkQ(1, nm + ' comprou ' + qty + ' unidades iguais de ' + item + ' e um estojo que custa ' + extra + ' euros, pagando no total ' + tot + ' euros. Quanto custa cada ' + item + ' (em euros)? (Obrigatório resolver por equação)',
        unit + ' $', [Math.round((tot + extra) / qty) + ' $', (unit + 2) + ' $', (tot - extra) + ' $'],
        'Seja x o preço de cada ' + item + ' em euros: ' + qty + 'x + ' + extra + ' = ' + tot + ', obtendo x = ' + unit + '. Resposta: cada um custa ' + unit + ' euros.', { mode: 'word' });
    },
    function () { // T12 長方形周界列方程求闊
      var L = H.ri(12, 24), W = H.ri(5, 11), P = 2 * (L + W);
      return H.mkQ(1, 'O perímetro de um canteiro retangular é ' + P + ' m e o comprimento é ' + L + ' m. Qual é a sua largura, em metros? (Obrigatório resolver por equação)',
        W + ' metros', [(P - L) + ' metros', (P / 2 + L) + ' metros', (W + 2) + ' metros'],
        'Seja y a largura, em metros: 2(' + L + ' + y) = ' + P + '，' + L + ' + y = ' + (P / 2) + '，y = ' + W + '。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 陷阱：題目求「2x + 3」或「x + 5」而非 x！
      var a = H.ri(3, 6), x = H.ri(4, 12), b = H.ri(5, 14), c = a * x - b;
      var askAdd = H.ri(4, 9);
      var ans = x + askAdd;
      return H.mkQ(2, 'Se ' + a + 'x − ' + b + ' = ' + c + ', então qual é o valor de "x + ' + askAdd + '"?',
        String(ans), [String(x), String(ans + 2), String(Math.max(1, x - askAdd))],
        'Atenção ao enunciado! Primeiro calcula-se x = ' + x + ', mas a pergunta pede x + ' + askAdd + ', por isso não pares ao encontrar x! Resposta = ' + x + ' + ' + askAdd + ' = ' + ans + '。',
        { mode: 'mc', trap: 'Depois de calcular x, substituir na expressão algébrica' });
    },
    function () { // T14 逆向方程：減數是未知數（c - ax = b）
      var a = H.ri(2, 5), x = H.ri(3, 9), b = H.ri(8, 22), c = a * x + b;
      return H.mkQ(2, 'Resolve a equação: ' + c + ' − ' + a + 'k = ' + b, 'k = ' + x,
        ['k = ' + Math.round((c + b) / a), 'k = ' + (x + 2), 'k = ' + (c - b)],
        'Quando a incógnita está após o sinal de menos, nunca somes ' + c + ' e ' + b + ' ! ' + a + 'k = ' + c + ' − ' + b + ' = ' + (c - b) + ', logo k = ' + x + '。',
        { mode: 'fill', trap: 'Incógnita na posição do subtraendo' });
    },
    function () { // T15 逆向比較倍數應用題（必須列方程）
      var p = H.pickTwo(H.NAMES);
      var m = H.ri(2, 4), less = H.ri(5, 15), b = H.ri(14, 30), a = m * b - less;
      return H.mkQ(2, p[0] + ' Há ' + a + ' autocolantes; em relação a ' + p[1] + ' vezes ' + m + ' menos ' + less + ' autocolantes. ' + p[1] + ' quantos autocolantes tem? (Obrigatório resolver por equação)',
        b + ' autocolantes', [Math.round((a - less) / m) + ' autocolantes', (a * m - less) + ' autocolantes', (b + 4) + ' autocolantes'],
        'Considerando que ' + p[1] + ' tem x autocolantes: ' + m + 'x − ' + less + ' = ' + a + '，' + m + 'x = ' + (a + less) + '，x = ' + b + ' (não subtraias só porque vês «menos»!).',
        { mode: 'word', trap: 'Comparação inversa: menos X do que N vezes B, calcular B' });
    },
    function () { // T16 隱藏數量（主角和 N 位朋友 ＝ N+1 人！）
      var nm = H.pick(H.NAMES), friends = H.ri(3, 5), people = friends + 1;
      var each = H.ri(28, 55), disc = H.ri(12, 30), paid = people * each - disc;
      return H.mkQ(2, nm + ' e ' + friends + ' amigos pediram juntos o mesmo menu de almoço e, após usar um vale de desconto de ' + disc + ' euros, pagaram no total ' + paid + ' euros. Qual era o preço original de cada menu? (Obrigatório resolver por equação)',
        each + ' $', [Math.round((paid + disc) / friends) + ' $', Math.round((paid - disc) / people) + ' $', (each + 5) + ' $'],
        'Armadilha do número escondido: « ' + nm + ' e ' + friends + ' amigos» são no total ' + people + ' pessoas! Seja x o preço original de cada menu (em euros): ' + people + 'x − ' + disc + ' = ' + paid + ', obtendo x = ' + each + '。',
        { mode: 'word', trap: 'Quantidade escondida: protagonista e N amigos são N+1 pessoas no total' });
    },
    function () { // T17 梯形面積列方程求上底（忘乘 2 陷阱）
      var a = H.ri(6, 12), b = H.ri(14, 22), h = H.pick([6, 8, 10]), area = ((a + b) * h) / 2;
      return H.mkQ(2, 'Um trapézio tem área de ' + area + ' cm², a base inferior é ' + b + ' cm e altura de ' + h + ' cm. Quanto mede a base superior, em cm? (Obrigatório resolver por equação)',
        a + ' cm', [Math.max(1, Math.round(area / h - b)) + ' cm', (a + 4) + ' cm', (b - a) + ' cm'],
        'Seja y a base superior, em cm: (y + ' + b + ') × ' + h + ' ÷ 2 = ' + area + ', primeiro multiplica-se por 2 obtendo (y + ' + b + ') × ' + h + ' = ' + (area * 2) + ', obtendo y = ' + a + ' cm。',
        { mode: 'word', trap: 'Esquecer-se de multiplicar por 2 ao inverter a fórmula do trapézio' });
    },
    function () { // T18 和倍問題（x + nx = 總數）
      var p = H.pickTwo(H.NAMES);
      var m = H.ri(2, 4), b = H.ri(12, 28), tot = (m + 1) * b;
      return H.mkQ(2, p[0] + ' e ' + p[1] + ' têm no total ' + tot + ' berlindes, e ' + p[0] + ' tem uma quantidade que é a de ' + p[1] + ' vezes ' + m + ' vezes. ' + p[0] + ' quantos berlindes tem?',
        (m * b) + ' pontos', [b + ' pontos', Math.round(tot / m) + ' pontos', (m * b - b) + ' pontos'],
        'Considerando que ' + p[1] + ' tem x berlindes, então ' + p[0] + ' Há ' + m + ' x berlindes; x + ' + m + 'x = ' + tot + ' para obter x = ' + b + '. Atenção: a pergunta pede [' + p[0] + '], logo é ' + m + ' × ' + b + ' = ' + (m * b) + ' berlindes!',
        { mode: 'mc', trap: 'Equação de soma e múltiplo + pergunta pelo maior em vez de x' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 連分數加減方程 (x/2 + x/3 = c)
      var k = H.ri(4, 12), x = 6 * k, c = 5 * k;
      return H.mkQ(3, 'Resolve a equação: x/2 + x/3 = ' + c, 'x = ' + x,
        ['x = ' + (c * 5), 'x = ' + (k * 3), 'x = ' + (x + 6)],
        'Reduzindo ao mesmo denominador e juntando: 3x/6 + 2x/6 = 5x/6 = ' + c + '，x = ' + c + ' × 6 ÷ 5 = ' + x + '。',
        { mode: 'fill', trap: 'Equação com frações de denominadores diferentes: reduzir ao mesmo denominador' });
    },
    function () { // T20 連續偶數之和（或年齡差方程）
      var mid = H.pick([14, 16, 18, 20, 22, 24, 26]);
      var tot = mid * 3;
      return H.mkQ(3, 'A soma de três números pares consecutivos é ' + tot + '. Qual é o [maior] desses números pares? (Obrigatório resolver por equação)',
        String(mid + 2), [String(mid), String(mid - 2), String(mid + 1)],
        'Seja x o menor número par, sendo os outros dois (x + 2) e (x + 4): x + (x+2) + (x+4) = ' + tot + '，3x + 6 = ' + tot + '，x = ' + (mid - 2) + '; o maior número é ' + (mid + 2) + '。',
        { mode: 'word', trap: 'Números pares consecutivos diferem em 2 e pede-se o maior' });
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
      return H.mkQ(1, 'Como mostra a figura, um tanque em forma de paralelepípedo tem comprimento ' + L + ' cm de comprimento e ' + W + ' cm e profundidade inicial da água de ' + h1 + ' cm. Depois de colocar uma pedra totalmente submersa, o nível da água subiu para ' + h2 + ' cm. Qual é o volume da pedra em cm³?',
        vol + ' cm³', [(L * W * h2) + ' cm³', (L * W * h1) + ' cm³', (vol + L * W) + ' cm³'],
        'Volume da pedra = área da base do tanque × subida do nível da água = ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + vol + ' cm³。',
        { mode: 'fill', svg: H.SVG.tank(L, W, h1, h2, 'pedra') });
    },
    function () { // T02 放入 N 粒相同彈珠求單粒體積（附圖）
      var L = H.pick([10, 12, 15]), W = H.pick([8, 10]);
      var n = H.pick([3, 4, 5]);
      var dh = H.pick([2, 3]);
      var totalV = L * W * dh;
      while (totalV % n !== 0) { dh += 1; totalV = L * W * dh; }
      var h1 = 6, h2 = h1 + dh, eachV = totalV / n;
      return H.mkQ(1, 'Um tanque em forma de paralelepípedo tem comprimento ' + L + ' cm de comprimento e ' + W + ' cm. Depois de colocar ' + n + ' berlindes de vidro do mesmo tamanho (todos totalmente submersos), a profundidade da água passou de ' + h1 + ' cm para ' + h2 + ' cm. Qual é o volume médio de cada berlinde em cm³?',
        eachV + ' cm³', [totalV + ' cm³', (eachV * 2) + ' cm³', (L * W * h2 / n) + ' cm³'],
        'Primeiro, o volume total de ' + n + ' berlindes: ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + totalV + ' cm³; depois divide-se por ' + n + ' para obter por cada berlinde ' + eachV + ' cm³。',
        { mode: 'word', svg: H.SVG.tank(L, W, h1, h2, n + ' berlindes') });
    },
    function () { // T03 量杯刻度法求物體體積（mL ↔ cm³）
      var v1 = H.pick([250, 300, 350, 400]);
      var dv = H.pick([85, 120, 145, 175, 210]);
      var v2 = v1 + dv;
      return H.mkQ(1, 'Um copo graduado continha inicialmente ' + v1 + ' mL de água; após colocar uma esfera de ferro totalmente submersa, o nível da água subiu até ' + v2 + ' mL. Qual é o volume desta esfera de ferro em cm³?',
        dv + ' cm³', [v2 + ' cm³', v1 + ' cm³', (dv * 10) + ' cm³'],
        '1 mL = 1 cm³, volume da esfera de ferro = ' + v2 + ' − ' + v1 + ' = ' + dv + ' cm³。', { mode: 'fill' });
    },
    function () { // T04 升與立方厘米單位換算
      var L = H.pick([1.5, 2.4, 3.2, 4.5, 0.75]);
      var cm3 = Math.round(L * 1000);
      return H.mkQ(1, 'Decomponha ' + L + ' litros (L) em centímetros cúbicos (cm³):', cm3 + ' cm³',
        [(L * 100) + ' cm³', (L * 10) + ' cm³', (cm3 * 10) + ' cm³'],
        '1 litro = 1000 mililitros = 1000 cm³, logo ' + L + ' L = ' + cm3 + ' cm³。', { mode: 'fill' });
    },
    function () { // T05 立方厘米化升
      var cm3 = H.pick([1200, 2500, 3600, 4800, 750]);
      var L = H.fmt(cm3 / 1000, 2);
      return H.mkQ(1, 'A capacidade de um aquário é ' + cm3 + ' cm³. A quantos litros (L) equivale?', L + ' L',
        [H.fmt(cm3 / 100, 1) + ' L', H.fmt(cm3 / 10, 1) + ' L', cm3 + ' L'],
        cm3 + ' ÷ 1000 = ' + L + ' L.', { mode: 'fill' });
    },
    function () { // T06 已知容器內部尺寸求容量（升）
      var L = H.pick([20, 25, 30]), W = H.pick([10, 20]), Hh = H.pick([15, 20, 25]);
      var capL = H.fmt((L * W * Hh) / 1000, 1);
      return H.mkQ(1, 'As dimensões internas de um tanque paralelepipédico são comprimento ' + L + ' cm de comprimento e ' + W + ' cm e altura ' + Hh + ' cm. Quantos litros de água pode conter no máximo?',
        capL + ' L', [(L * W * Hh) + ' L', H.fmt((L * W * Hh) / 100, 1) + ' L', H.fmt((L * W * Hh) / 1000 + 2, 1) + ' L'],
        'Capacidade = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + (L * W * Hh) + ' cm³ = ' + capL + ' L.', { mode: 'fill' });
    },
    function () { // T07 取出物體後水位下降求體積
      var L = H.pick([12, 15, 20]), W = H.pick([10, 12]);
      var h2 = H.ri(10, 14), dh = H.ri(2, 4), h1 = h2 - dh;
      var vol = L * W * dh;
      return H.mkQ(1, 'Um aquário paralelepipédico tem comprimento ' + L + ' cm de comprimento e ' + W + ' cm e contém um coral totalmente submerso, sendo a profundidade da água ' + h2 + ' cm. Após retirar o coral, a profundidade da água baixou para ' + h1 + ' cm. Qual é o volume do coral em cm³?',
        vol + ' cm³', [(L * W * h1) + ' cm³', (L * W * h2) + ' cm³', (vol / 2) + ' cm³'],
        'O volume da água que baixou é o volume do coral: ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T08 已知物體體積反推水位上升高度
      var L = H.pick([10, 12, 15, 20]), W = H.pick([8, 10]);
      var dh = H.ri(2, 5), vol = L * W * dh;
      return H.mkQ(1, 'Comprimento ' + L + ' cm de comprimento e ' + W + ' cm contém água suficiente; ao colocar um bloco metálico de volume ' + vol + ' cm³ (totalmente submerso e sem transbordar), quantos cm subiu o nível da água?',
        dh + ' cm', [(dh + 2) + ' cm', (vol / L) + ' cm', (dh * 2) + ' cm'],
        'Altura da subida = volume do objeto ÷ área da base = ' + vol + ' ÷ (' + L + ' × ' + W + ') = ' + dh + ' cm。', { mode: 'fill' });
    },
    function () { // T09 滿水箱溢水法求體積
      var overflow = H.pick([180, 240, 320, 450]);
      return H.mkQ(1, 'Num vaso de transbordamento [cheio de água], após colocar um boneco maciço de madeira (totalmente submerso), a água que transbordou encheu exatamente um copo graduado de ' + overflow + ' mL. Qual é o volume deste boneco em cm³?',
        overflow + ' cm³', [(overflow * 2) + ' cm³', (overflow / 10) + ' cm³', (overflow + 100) + ' cm³'],
        'Com o recipiente cheio, o volume da água transbordada = volume do objeto submerso = ' + overflow + ' mL = ' + overflow + ' cm³。', { mode: 'mc' });
    },
    function () { // T10 倒入固定升數的水求水深
      var L = H.pick([20, 25]), W = H.pick([10, 20]);
      var h = H.ri(4, 12);
      var Ltr = H.fmt((L * W * h) / 1000, 1);
      return H.mkQ(1, 'Decomponha ' + Ltr + ' litros de água limpa são deitados num aquário paralelepipédico vazio com comprimento ' + L + ' cm de comprimento e ' + W + ' cm. Qual é a profundidade da água no aquário em cm?',
        h + ' cm', [(h * 10) + ' cm', H.fmt(h / 10, 1) + ' cm', (h + 2) + ' cm'],
        Ltr + ' L = ' + (L * W * h) + ' cm³; profundidade da água = ' + (L * W * h) + ' ÷ (' + L + ' × ' + W + ') = ' + h + ' cm。', { mode: 'word' });
    },
    function () { // T11 正方體容器容量（立方分米 / 升）
      var s = H.pick([10, 20, 30]);
      var capL = (s * s * s) / 1000;
      return H.mkQ(1, 'Uma caixa de plástico cúbica tem aresta interna de ' + s + ' cm. Quantos litros de água pode conter no máximo?',
        capL + ' L', [(s * s * s) + ' L', (s * 3) + ' L', (capL * 10) + ' L'],
        s + ' × ' + s + ' × ' + s + ' = ' + (s * s * s) + ' cm³ = ' + capL + ' L.', { mode: 'fill' });
    },
    function () { // T12 排水法基本條件判斷（概念選擇）
      return H.mkQ(1, 'Ao usar o «método de deslocamento de água» para medir com precisão o volume de uma pedra irregular, qual das seguintes condições [tem de] ser cumprida?',
        'A pedra tem de estar totalmente submersa na água',
        ['A pedra tem de flutuar à superfície da água', 'O tanque tem de estar previamente cheio até à borda', 'O tanque tem de ser um cubo', ],
        'Se o objeto estiver apenas metade submerso, a água deslocada equivale apenas ao volume da parte submersa, não medindo o volume total; por isso tem de ficar totalmente submerso.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 無蓋厚木箱容量（高只減 1 倍厚度！香港呈分試必考！）
      var th = H.pick([1, 2]);
      var outL = 20 + 2 * th, outW = 15 + 2 * th, outH = 10 + th;
      var cap = 20 * 15 * 10; // 3000 cm³ = 3 L
      var wrongH = 20 * 15 * (10 - th);
      return H.mkQ(2, 'Uma caixa de madeira espessa [sem tampa] é feita com tábuas de ' + th + ' cm de espessura e mede exteriormente de comprimento ' + outL + ' cm de comprimento e ' + outW + ' cm e altura ' + outH + ' cm. Qual é a sua capacidade em cm³?',
        cap + ' cm³', [wrongH + ' cm³', (outL * outW * outH) + ' cm³', ((outL - th) * (outW - th) * (outH - th)) + ' cm³'],
        'Armadilha clássica! «Sem tampa» significa que só há tábua no fundo e não no topo: comprimento interno = ' + outL + ' − 2×' + th + ' = 20 cm, largura interna = ' + outW + ' − 2×' + th + ' = 15 cm, altura interna subtrai apenas 1 vez a espessura = ' + outH + ' − ' + th + ' = 10 cm! Capacidade = 20×15×10 = ' + cap + ' cm³。',
        { mode: 'word', trap: 'Caixa espessa sem tampa (altura subtrai apenas 1 vez a espessura)' });
    },
    function () { // T14 裝正方體積木「逐邊取整」（切勿用總體積直接除！）
      var s = 3;
      var L = 11, W = 7, Hh = 8; // 3 * 2 * 2 = 12 塊 (vs floor(616/27)=22!)
      var ans = Math.floor(L / s) * Math.floor(W / s) * Math.floor(Hh / s);
      var wrong = Math.floor((L * W * Hh) / (s * s * s));
      return H.mkQ(2, 'Uma caixa de cartão paralelepipédica tem dimensões internas de comprimento ' + L + ' cm de comprimento e ' + W + ' cm e altura ' + Hh + ' cm. Quantos cubos de madeira com aresta de ' + s + ' cm cabem lá dentro no máximo?',
        ans + ' maçãs', [wrong + ' maçãs', (ans + 4) + ' maçãs', (ans * 2) + ' maçãs'],
        'Armadilha frequente de «arredondar por defeito em cada aresta»! Não se pode dividir os volumes diretamente (daria erradamente ' + wrong + ' cubos); tem de se ver quantos cabem em cada dimensão: comprimento 11÷3=3, largura 7÷3=2, altura 8÷3=2 camadas, no máximo 3 × 2 × 2 = ' + ans + ' maçãs.',
        { mode: 'mc', trap: 'Arredondar por defeito em cada lado ao encaixar cubinhos' });
    },
    function () { // T15 水未滿但放入大物體導致「滿箱後再溢出」！
      var L = 20, W = 10, boxH = 15, h1 = 12;
      var overflow = H.pick([150, 250, 350]);
      var emptySpace = L * W * (boxH - h1); // 600
      var vol = emptySpace + overflow;
      return H.mkQ(2, 'Comprimento ' + L + ' cm de comprimento e ' + W + ' cm e altura ' + boxH + ' cm tinha inicialmente uma profundidade de água de ' + h1 + ' cm. Após colocar uma pedra grande totalmente submersa, o tanque encheu e transbordaram ' + overflow + ' mL de água. Qual é o volume da pedra grande em cm³?',
        vol + ' cm³', [overflow + ' cm³', emptySpace + ' cm³', (L * W * h1 + overflow) + ' cm³'],
        'Armadilha da soma em duas etapas (encher + transbordar): volume da pedra = espaço restante preenchido + água transbordada = ' + L + '×' + W + '×(' + boxH + '−' + h1 + ') + ' + overflow + ' = ' + emptySpace + ' + ' + overflow + ' = ' + vol + ' cm³!',
        { mode: 'word', trap: 'Objeto colocado num tanque não cheio causando transbordamento' });
    },
    function () { // T16 單位混用（長 0.5 米、闊 20 厘米、水位上升 40 毫米）
      var Lcm = 50, Wcm = 20, dhCm = H.pick([3, 4, 5]);
      var vol = Lcm * Wcm * dhCm;
      return H.mkQ(2, 'Um tanque paralelepipédico tem interiormente «0.5 metros de comprimento» e «20 centímetros de largura»; após colocar uma maquete totalmente submersa, o nível da água subiu « ' + (dhCm * 10) + ' milímetros». Qual é o volume da maquete em cm³?',
        vol + ' cm³', [(0.5 * 20 * dhCm * 10) + ' cm³', (vol * 10) + ' cm³', (vol / 10) + ' cm³'],
        'Primeiro converter tudo para centímetros: 0.5 metros = 50 cm, ' + (dhCm * 10) + ' milímetros = ' + dhCm + ' cm; volume = 50 × 20 × ' + dhCm + ' = ' + vol + ' cm³。',
        { mode: 'fill', trap: 'Mistura de três unidades: metros, centímetros e milímetros' });
    },
    function () { // T17 問「上升至多少 cm」vs「上升了多少 cm」（審題關鍵字！）
      var L = 20, W = 10, h1 = H.ri(6, 9), dh = H.ri(2, 4), vol = L * W * dh;
      return H.mkQ(2, 'Comprimento ' + L + ' cm de comprimento e ' + W + ' cm tinha inicialmente uma profundidade de água de ' + h1 + ' cm; após colocar uma pedra decorativa de volume ' + vol + ' cm³ (totalmente submersa e sem transbordar), para quantos cm [subiu] a profundidade da água?',
        (h1 + dh) + ' cm', [dh + ' cm', (h1 + dh + 2) + ' cm', (h1 - dh) + ' cm'],
        'Armadilha do enunciado: «subiu» corresponde a ' + dh + ' cm, mas a pergunta pede «subiu para», logo a profundidade atual = ' + h1 + ' + ' + dh + ' = ' + (h1 + dh) + ' cm!',
        { mode: 'mc', trap: 'Armadilha das palavras-chave: «subiu» vs «subiu para»' });
    },
    function () { // T18 一大一小兩件物體先後放入（分步相減求第二件）
      var L = 10, W = 10, h0 = 6, h1 = 9, h2 = H.pick([11, 12, 13]);
      var vB = L * W * (h2 - h1);
      return H.mkQ(2, 'Um tanque com área da base de 100 cm² tinha inicialmente uma profundidade de água de ' + h0 + ' cm. Primeiro colocou-se a bola grande e a água subiu para ' + h1 + ' cm; depois colocou-se a bola pequena (ambas submersas) e a água subiu para ' + h2 + ' cm. Qual é o volume da esfera pequena, em cm³?',
        vB + ' cm³', [(L * W * (h2 - h0)) + ' cm³', (L * W * (h1 - h0)) + ' cm³', (L * W * h2) + ' cm³'],
        'A esfera pequena apenas fez o nível da água subir de ' + h1 + ' cm para ' + h2 + ' cm, logo o volume da esfera pequena = 100 × (' + h2 + ' − ' + h1 + ') = ' + vB + ' cm³ (não subtraia a profundidade inicial ' + h0 + ' cm)。',
        { mode: 'fill', trap: 'Ao colocar dois objetos sucessivamente, considere apenas a segunda diferença do nível da água' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 一個大球＋兩個小球 vs 一個大球＋五個小球（消元比較求單球體積！）
      var vSmall = H.pick([30, 40, 50, 60]);
      var vBig = H.pick([120, 150, 180]);
      var w1 = vBig + 2 * vSmall;
      var w2 = vBig + 5 * vSmall;
      return H.mkQ(3, 'Num recipiente de transbordamento cheio de água, ao colocar 1 esfera de ferro grande e 2 pequenas, transbordam ' + w1 + ' mL de água; se colocar 1 esfera de ferro grande e 5 pequenas, transbordam ' + w2 + ' mL de água. Qual é o volume de cada esfera de ferro grande, em cm³?',
        vBig + ' cm³', [vSmall + ' cm³', (w1 - vSmall) + ' cm³', (vBig + vSmall) + ' cm³'],
        'A diferença entre as duas situações é de 3 esferas pequenas: (' + w2 + ' − ' + w1 + ') ÷ 3 = ' + vSmall + ' cm³; esfera grande = ' + w1 + ' − 2 × ' + vSmall + ' = ' + vBig + ' cm³。',
        { mode: 'word', trap: 'Método de deslocamento de água com eliminação para calcular o volume das esferas' });
    },
    function () { // T20 水箱倒水轉換容器（體積不變求新水深）
      var L1 = 20, W1 = 15, h1 = H.pick([8, 10, 12]);
      var L2 = 25, W2 = 12;
      var h2 = (L1 * W1 * h1) / (L2 * W2);
      return H.mkQ(3, 'O tanque A tem comprimento de ' + L1 + ' cm de comprimento e ' + W1 + ' cm e profundidade de água de ' + h1 + ' cm. Despejando toda a água do tanque A para o tanque B vazio, de comprimento ' + L2 + ' cm de comprimento e ' + W2 + ' cm, qual é a profundidade da água no tanque B, em cm?',
        h2 + ' cm', [h1 + ' cm', (h2 + 2) + ' cm', (h2 * 2) + ' cm'],
        'O volume de água mantém-se constante: ' + L1 + ' × ' + W1 + ' × ' + h1 + ' = ' + (L1 * W1 * h1) + ' cm³; profundidade no tanque B = ' + (L1 * W1 * h1) + ' ÷ (' + L2 + ' × ' + W2 + ') = ' + h2 + ' cm。',
        { mode: 'word', trap: 'Volume constante da água ao transferir de recipiente' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['pt'];
  B.P6 = B.P6 || {};

  // =========================================================================
  // 07. MATH-P6-07-CIRCUM：圓周（一）（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-07-CIRCUM'] = [
    function () { // T01 已知直徑求圓周（π = 3.14，附圖）
      var d = H.pick([6, 8, 10, 12, 15, 20]);
      var c = H.rd(d * 3.14, 2);
      return H.mkQ(1, 'Como mostra a figura, o diâmetro do círculo é ' + d + ' cm. Calcule a circunferência deste círculo. (Use π = 3.14)',
        H.fmt(c) + ' cm', [H.fmt(H.rd(c * 2, 2)) + ' cm', H.fmt(H.rd(c / 2, 2)) + ' cm', H.fmt(H.rd(3.14 * (d / 2) * (d / 2), 2)) + ' cm'],
        'Circunferência = π × diâmetro = 3.14 × ' + d + ' = ' + H.fmt(c) + ' cm。', { mode: 'fill', svg: H.SVG.circle(d, true, 'cm') });
    },
    function () { // T02 已知半徑求圓周（π = 3.14，附圖）
      var r = H.pick([4, 5, 6, 8, 10, 12]);
      var c = H.rd(2 * r * 3.14, 2);
      return H.mkQ(1, 'Como mostra a figura, o raio do círculo é ' + r + ' cm. Calcule a circunferência deste círculo. (Use π = 3.14)',
        H.fmt(c) + ' cm', [H.fmt(H.rd(r * 3.14, 2)) + ' cm', H.fmt(H.rd(r * r * 3.14, 2)) + ' cm', H.fmt(H.rd(c + 3.14, 2)) + ' cm'],
        'Primeiro, obtenha o diâmetro a partir do raio: ' + r + ' × 2 = ' + (2 * r) + ' cm; circunferência = 3.14 × ' + (2 * r) + ' = ' + H.fmt(c) + ' cm。',
        { mode: 'fill', svg: H.SVG.circle(r, false, 'cm') });
    },
    function () { // T03 已知 7 的倍數直徑求圓周（π = 22/7）
      var d = H.pick([7, 14, 21, 28, 35, 42]);
      var c = (d * 22) / 7;
      return H.mkQ(1, 'O diâmetro de um prato circular é ' + d + ' cm. Qual é a sua circunferência, em cm? (Use π = 22/7)',
        c + ' cm', [(c * 2) + ' cm', (c / 2) + ' cm', (d * 3) + ' cm'],
        'O diâmetro é múltiplo de 7; usar π = 22/7 para simplificar é mais preciso: ' + d + ' × 22/7 = ' + c + ' cm。', { mode: 'fill' });
    },
    function () { // T04 已知 7 的倍數半徑求圓周（π = 22/7）
      var r = H.pick([7, 14, 21, 35]);
      var c = (2 * r * 22) / 7;
      return H.mkQ(1, 'O raio de um canteiro circular é ' + r + ' m. Para cercar a borda do canteiro com uma rede de arame, qual é o comprimento da rede, em metros? (Use π = 22/7)',
        c + ' metros', [(c / 2) + ' metros', (r * 2) + ' metros', (c + 22) + ' metros'],
        'Circunferência = 2 × ' + r + ' × 22/7 = ' + c + ' metros.', { mode: 'word' });
    },
    function () { // T05 已知圓周反求直徑（π = 3.14）
      var d = H.pick([5, 8, 10, 12, 15, 20]);
      var c = H.rd(d * 3.14, 2);
      return H.mkQ(1, 'A circunferência de um círculo é ' + H.fmt(c) + ' cm. Qual é o seu diâmetro, em cm? (Use π = 3.14)',
        d + ' cm', [(d / 2) + ' cm', (d * 2) + ' cm', H.fmt(H.rd(c * 3.14, 1)) + ' cm'],
        'Diâmetro = circunferência ÷ π = ' + H.fmt(c) + ' ÷ 3.14 = ' + d + ' cm。', { mode: 'fill' });
    },
    function () { // T06 已知圓周反求半徑（π = 22/7）
      var r = H.pick([7, 14, 21, 28]);
      var c = (2 * r * 22) / 7;
      return H.mkQ(1, 'Um fio com ' + c + ' cm de arame formam exatamente um círculo. Qual é o raio desse círculo, em cm? (Use π = 22/7)',
        r + ' cm', [(r * 2) + ' cm', (r / 2) + ' cm', (c / 2) + ' cm'],
        'Diâmetro = ' + c + ' ÷ 22/7 = ' + (r * 2) + ' cm; raio = ' + (r * 2) + ' ÷ 2 = ' + r + ' cm。', { mode: 'fill' });
    },
    function () { // T07 車輪滾動 N 圈的距離（米）
      var d = H.pick([50, 60, 70]);
      var turns = H.pick([10, 20, 50]);
      var pi = d === 70 ? (22 / 7) : 3.14;
      var distM = H.rd((d * pi * turns) / 100, 2);
      var piLbl = d === 70 ? '22/7' : '3.14';
      return H.mkQ(1, 'O diâmetro da roda de uma bicicleta é ' + d + ' cm. A roda girou para a frente ' + turns + ' voltas. Quantos metros avançou no total? (Use π = ' + piLbl + ')',
        H.fmt(distM) + ' metros', [H.fmt(H.rd(distM * 100, 1)) + ' metros', H.fmt(H.rd(distM / 2, 2)) + ' metros', H.fmt(H.rd(distM * 2, 2)) + ' metros'],
        'Distância de 1 volta = ' + d + ' × ' + piLbl + ' = ' + H.fmt(H.rd(d * pi, 1)) + ' cm；' + turns + ' voltas = ' + H.fmt(H.rd(d * pi * turns, 1)) + ' cm = ' + H.fmt(distM) + ' m (lembre-se de converter para metros!).',
        { mode: 'word' });
    },
    function () { // T08 圓的性質概念判斷（最長弦、無數條對稱軸）
      return H.mkQ(1, 'Sobre as propriedades do círculo, qual das seguintes afirmações está [CORRETA]?',
        'No mesmo círculo, o diâmetro é 2 vezes o raio e o círculo tem infinitos eixos de simetria',
        ['O valor exato de π é exatamente igual a 3.14', 'O valor de π de um círculo grande é maior do que o de um círculo pequeno', 'O círculo tem apenas 4 eixos de simetria'],
        'Independentemente do tamanho do círculo, π é sempre uma dízima infinita não periódica fixa (aprox. 3.14159…); 3.14 é apenas um valor aproximado; o círculo tem infinitos eixos de simetria.', { mode: 'mc' });
    },
    function () { // T09 兩個圓的圓周相差（直徑差 × π）
      var d1 = H.pick([14, 21, 28]), d2 = d1 - 7;
      var diff = ((d1 - d2) * 22) / 7;
      return H.mkQ(1, 'O diâmetro do círculo grande é ' + d1 + ' cm e o diâmetro do círculo pequeno é ' + d2 + ' cm. Quantos cm a circunferência do círculo grande tem a mais que a do pequeno? (Use π = 22/7)',
        diff + ' cm', [(diff * 2) + ' cm', '7 cm', (diff + 7) + ' cm'],
        'Diferença das circunferências = (' + d1 + ' − ' + d2 + ') × 22/7 = 7 × 22/7 = ' + diff + ' cm。', { mode: 'fill' });
    },
    function () { // T10 時鐘分針針尖 1 小時走過距離
      var r = H.pick([7, 10, 14]);
      var pi = r === 10 ? 3.14 : (22 / 7);
      var piLbl = r === 10 ? '3.14' : '22/7';
      var ans = H.rd(2 * r * pi, 2);
      return H.mkQ(1, 'O ponteiro dos minutos de um relógio de parede mede ' + r + ' cm. Após 1 hora, quantos cm percorreu a ponta do ponteiro dos minutos? (Use π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(r * pi, 2)) + ' cm', H.fmt(H.rd(ans * 12, 1)) + ' cm', H.fmt(H.rd(r * r * pi, 1)) + ' cm'],
        'O comprimento do ponteiro é o raio ' + r + ' cm; em 1 hora dá exatamente 1 volta completa: 2 × ' + r + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T11 圓周與半徑倍數變化規律
      var k = H.pick([2, 3, 4]);
      return H.mkQ(1, 'Ao ampliar o raio de um círculo para ' + k + ' vezes o original, a sua circunferência aumenta para quantas vezes a original?',
        k + ' vezes', [(k * k) + ' vezes', (k * 2) + ' vezes', 'Não muda'],
        'Como C = 2πr, a circunferência é diretamente proporcional ao raio; se o raio aumenta ' + k + ' vezes, a circunferência também aumenta ' + k + ' vezes (a área é que aumenta ' + (k * k) + ' vezes!).', { mode: 'mc' });
    },
    function () { // T12 繩子繞樹幹 N 圈求樹幹直徑
      var d = H.pick([20, 30, 40]);
      var wraps = H.pick([3, 4, 5]);
      var rope = H.rd(d * 3.14 * wraps, 2);
      return H.mkQ(1, 'Com um arame de ' + H.fmt(rope) + ' cm de corda dão exatamente ' + wraps + ' voltas ao redor de um tronco circular. Qual é o diâmetro da secção transversal do tronco, em cm? (Use π = 3.14)',
        d + ' cm', [(d * wraps) + ' cm', (d / 2) + ' cm', (d + 10) + ' cm'],
        'Primeiro, calcule a circunferência de 1 volta: ' + H.fmt(rope) + ' ÷ ' + wraps + ' = ' + H.fmt(H.rd(d * 3.14, 2)) + ' cm; diâmetro = ÷ 3.14 = ' + d + ' cm。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 繩子繞圓柱後還「餘下」一段（先減餘繩再求直徑）
      var d = H.pick([14, 21, 28]), wraps = 2, extra = H.ri(6, 18);
      var total = (d * 22 / 7) * wraps + extra;
      return H.mkQ(2, H.pick(H.NAMES) + ' Com um arame de ' + total + ' cm de fio dão ' + wraps + ' voltas em torno de uma lata cilíndrica e ainda sobram ' + extra + ' cm. Qual é o diâmetro da base da lata, em cm? (Use π = 22/7)',
        d + ' cm', [H.fmt(H.rd(total / wraps / (22 / 7), 1)) + ' cm', (d * 2) + ' cm', (d / 2) + ' cm'],
        'Primeiro, subtraia os ' + extra + ' cm：(' + total + ' − ' + extra + ') ÷ ' + wraps + ' = ' + (d * 22 / 7) + ' cm que sobraram; diâmetro = ÷ 22/7 = ' + d + ' cm。',
        { mode: 'word', trap: 'Subtrair o fio restante e depois dividir pelo número de voltas' });
    },
    function () { // T14 長方形紙剪出【最大】的圓求圓周（直徑 = 闊，非長！）
      var W = H.pick([14, 20, 28]), L = W + H.pick([6, 10, 12]);
      var pi = W === 20 ? 3.14 : (22 / 7);
      var piLbl = W === 20 ? '3.14' : '22/7';
      var ans = H.rd(W * pi, 2);
      return H.mkQ(2, 'De uma folha retangular com ' + L + ' cm de comprimento e ' + W + ' cm, recorta-se o [MAIOR] círculo possível. Qual é a circunferência desse círculo, em cm? (Use π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(L * pi, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm', (2 * (L + W)) + ' cm'],
        'O diâmetro do maior círculo é limitado pelo lado mais curto do retângulo (largura ' + W + ' cm, nunca pelo comprimento ' + L + ' cm)! Circunferência = ' + W + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'mc', trap: 'Recortar o maior círculo de um retângulo (diâmetro = largura)' });
    },
    function () { // T15 滾輪測距離（已知距離「米」求轉動圈數 — 單位混用！）
      var r = 35; // d = 70 cm -> C = 220 cm = 2.2 m
      var turns = H.pick([20, 30, 50, 100]);
      var distM = H.rd(2.2 * turns, 1);
      return H.mkQ(2, 'O raio de uma roda medidora (odómetro de roda) é ' + r + ' cm. Ao rolar em linha reta por uma pista de ' + H.fmt(distM) + ' m, quantas voltas deu a roda no total? (Use π = 22/7)',
        turns + ' voltas', [(turns * 2) + ' voltas', H.fmt(turns / 100) + ' voltas', (turns + 10) + ' voltas'],
        'Circunferência de 1 volta = 2 × 35 × 22/7 = 220 cm = 2.2 m; número de voltas = ' + H.fmt(distM) + ' ÷ 2.2 = ' + turns + ' voltas (dupla armadilha: dado o raio + conversão m/cm).',
        { mode: 'word', trap: 'Raio × 2 + mistura de unidades m e cm' });
    },
    function () { // T16 時鐘分針經過「半小時」或「45 分鐘」走過弧長
      var r = H.pick([14, 28]);
      var mins = H.pick([15, 30, 45]);
      var ans = (2 * r * 22 / 7) * (mins / 60);
      return H.mkQ(2, 'O ponteiro dos minutos de um relógio grande mede ' + r + ' cm. Das 14:00 às 14: ' + mins + ' , quantos cm se moveu a ponta do ponteiro dos minutos? (Use π = 22/7)',
        ans + ' cm', [(2 * r * 22 / 7) + ' cm', (ans / 2) + ' cm', (r * 22 / 7) + ' cm'],
        'Passaram ' + mins + ' minutos, ou seja, ' + H.frac(mins, 60) + ' de volta; distância = 2 × ' + r + ' × 22/7 × ' + H.frac(mins, 60) + ' = ' + ans + ' cm。',
        { mode: 'fill', trap: 'Proporção de minutos no mostrador para número de voltas' });
    },
    function () { // T17 鐵線由正方形改圍成圓形（周界不變反求直徑）
      var d = H.pick([14, 28]);
      var c = (d * 22) / 7; // 44 or 88 -> divisible by 4!
      var side = c / 4;
      return H.mkQ(2, 'Um arame que forma exatamente um quadrado de lado ' + side + ' cm é esticado e dobrado novamente para formar um círculo. Qual é o diâmetro desse círculo, em cm? (Use π = 22/7)',
        d + ' cm', [(d / 2) + ' cm', (side * 2) + ' cm', c + ' cm'],
        'O comprimento total do arame não muda = ' + side + ' × 4 = ' + c + ' cm; diâmetro do círculo = ' + c + ' ÷ 22/7 = ' + d + ' cm。',
        { mode: 'fill', trap: 'Quadrado transformado em círculo mantém o perímetro' });
    },
    function () { // T18 問「圓周」卻給「正方形內切圓」提示誤導
      var s = H.pick([10, 14, 20]);
      var pi = s === 14 ? (22 / 7) : 3.14;
      var piLbl = s === 14 ? '22/7' : '3.14';
      var ans = H.rd(s * pi, 2);
      return H.mkQ(2, 'Como mostra a figura, um círculo está inscrito num quadrado de lado ' + s + ' cm. Calcule a circunferência deste círculo. (Use π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [(s * 4) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm', H.fmt(H.rd((s / 2) * (s / 2) * pi, 2)) + ' cm'],
        'O diâmetro do círculo inscrito é igual ao lado do quadrado ' + s + ' cm (não o raio!), circunferência = ' + s + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.ringOrSquare('square', s, 0, 'cm'), trap: 'Lado do quadrado = diâmetro do círculo inscrito' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 捆綁兩個相同圓柱罐子一圈所需繩長（1 個圓周 ＋ 2 條直徑！）
      var d = H.pick([7, 10, 14]);
      var pi = d === 10 ? 3.14 : (22 / 7);
      var piLbl = d === 10 ? '3.14' : '22/7';
      var ans = H.rd(d * pi + 2 * d, 2);
      return H.mkQ(3, 'Para atar bem juntos com um cordel 2 latas cilíndricas de bebida, ambas com secção de diâmetro ' + d + ' cm, dando uma volta (sem contar o nó), qual é o comprimento mínimo de cordel necessário, em cm? (Use π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(2 * d * pi, 2)) + ' cm', H.fmt(H.rd(d * pi, 2)) + ' cm', H.fmt(H.rd(d * pi + 4 * d, 2)) + ' cm'],
        'Os dois semicírculos das extremidades formam juntos 1 circunferência completa (' + H.fmt(H.rd(d * pi, 2)) + ' cm), e os dois segmentos retos medem 1 diâmetro cada (2 × ' + d + ' = ' + (2 * d) + ' cm), perfazendo ' + H.fmt(ans) + ' cm!',
        { mode: 'word', trap: 'Atar duas latas = 1 circunferência + 2 diâmetros' });
    },
    function () { // T20 兩個同心圓跑道內外圈起跑線相差（2π × 跑道闊度）
      var gap = H.pick([1, 1.5, 2]);
      var diff = H.rd(2 * 3.14 * gap, 2);
      return H.mkQ(3, 'Um estádio circular tem duas pistas concêntricas, interior e exterior, distanciadas por ' + gap + ' m (raio interior de 20 m). Após correr uma volta, quantos metros a pista exterior é mais comprida do que a interior? (Use π = 3.14)',
        H.fmt(diff) + ' metros', [H.fmt(H.rd(3.14 * gap, 2)) + ' metros', gap + ' metros', H.fmt(H.rd(2 * 3.14 * 20, 2)) + ' metros'],
        'O raio exterior excede o interior em ' + gap + ' m; diferença dos perímetros = 2 × 3.14 × ' + gap + ' = ' + H.fmt(diff) + ' m (não depende do raio interior de 20 m!).',
        { mode: 'word', trap: 'Diferença de perímetros de círculos concêntricos = 2π × largura' });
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
      return H.mkQ(1, 'O diâmetro de um semicírculo é ' + d + ' cm. Calcule o [comprimento do arco] deste semicírculo (sem incluir o diâmetro, use π = ' + piLbl + '): ',
        H.fmt(arc) + ' cm', [H.fmt(H.rd(arc + d, 2)) + ' cm', H.fmt(H.rd(arc * 2, 2)) + ' cm', H.fmt(H.rd(arc + d / 2, 2)) + ' cm'],
        'Atenção: a pergunta pede apenas o "comprimento do arco": arco do semicírculo = ' + d + ' × ' + piLbl + ' ÷ 2 = ' + H.fmt(arc) + ' cm。', { mode: 'fill' });
    },
    function () { // T02 半圓周界（已知直徑，附圖）
      var d = H.pick([10, 14, 20, 28]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      var ans = H.rd(arc + d, 2);
      return H.mkQ(1, 'Como mostra a figura, calcule o [perímetro] deste semicírculo de diâmetro ' + d + ' cm. (Use π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + d / 2, 2)) + ' cm', H.fmt(H.rd(d * pi, 2)) + ' cm'],
        'Perímetro do semicírculo = arco do semicírculo + diâmetro = ' + H.fmt(arc) + ' + ' + d + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_d', d, 0, 'cm') });
    },
    function () { // T03 半圓周界（已知半徑，附圖）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd(r * pi, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Como mostra a figura, o raio do semicírculo é ' + r + ' cm. Calcule o perímetro deste semicírculo. (Use π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * arc, 2)) + ' cm'],
        'Perímetro do semicírculo = πr + 2r = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm (lembre-se de somar os dois raios, isto é, o diâmetro!).',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_r', r, 0, 'cm') });
    },
    function () { // T04 四分一圓周界（附圖）
      var r = H.pick([7, 10, 14, 20]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 4, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Como mostra a figura, calcule o perímetro deste quarto de círculo de raio ' + r + ' cm. (Use π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        'Perímetro do quarto de círculo = 1/4 da circunferência + dois raios = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('quarter', r, 0, 'cm') });
    },
    function () { // T05 跑道周界（兩半圓 + 兩直道，附圖）
      var d = H.pick([28, 42, 70]), straight = H.pick([50, 80, 100]);
      var c = (d * 22) / 7;
      var ans = c + 2 * straight;
      return H.mkQ(1, 'Como mostra a figura, uma pista de atletismo é formada por um retângulo central e dois semicírculos nas extremidades. Os trechos retos medem ' + straight + ' m e a largura (diâmetro do semicírculo) é ' + d + ' m. Qual é o comprimento total de uma volta na pista, em metros? (Use π = 22/7)',
        ans + ' metros', [(c + straight) + ' metros', (c + 2 * straight + 2 * d) + ' metros', (2 * (straight + d)) + ' metros'],
        'Os dois semicírculos juntos formam 1 circunferência completa (' + d + ' × 22/7 = ' + c + ' m), mais os dois trechos retos (' + straight + ' × 2 = ' + (2 * straight) + ' m), totalizando ' + ans + ' m (não some os diâmetros tracejados!).',
        { mode: 'word', svg: H.SVG.semiOrTrack('track', d, straight, 'm') });
    },
    function () { // T06 3/4 圓（缺一角食鬼）周界
      var r = H.pick([7, 14, 20]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) * 0.75, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'De uma pizza circular (raio ' + r + ' cm) foi retirado 1/4. Qual é o perímetro dos 3/4 de pizza restantes, em cm? (Use π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        'Perímetro = 3/4 da circunferência + dois raios do corte = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T07 60° 扇形弧長
      var r = H.pick([6, 12, 21]);
      var pi = r === 21 ? (22 / 7) : 3.14;
      var piLbl = r === 21 ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 6, 2);
      return H.mkQ(1, 'Um setor circular com ângulo central de 60° e raio de ' + r + ' cm tem qual comprimento de arco, em cm? (Use π = ' + piLbl + ')',
        H.fmt(arc) + ' cm', [H.fmt(H.rd(arc + 2 * r, 2)) + ' cm', H.fmt(H.rd(arc * 2, 2)) + ' cm', H.fmt(H.rd(arc / 2, 2)) + ' cm'],
        '60° ÷ 360° = 1/6 de círculo; comprimento do arco = 2 × ' + r + ' × ' + piLbl + ' × 1/6 = ' + H.fmt(arc) + ' cm。', { mode: 'fill' });
    },
    function () { // T08 120° 扇形周界
      var r = H.pick([6, 15, 21]);
      var pi = r === 21 ? (22 / 7) : 3.14;
      var piLbl = r === 21 ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 3, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Um setor circular com ângulo central de 120° e raio de ' + r + ' cm tem qual [perímetro], em cm? (Use π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        '120°/360° = 1/3 da circunferência = ' + H.fmt(arc) + ' cm, somando os dois raios ' + (2 * r) + ' cm cada um, perímetro = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T09 拱門形（上方半圓 + 下方長方形 3 條邊）
      var d = H.pick([14, 20]), sideH = H.pick([12, 15, 20]);
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      var ans = H.rd(arc + d + 2 * sideH, 2);
      return H.mkQ(1, 'Um portal em arco é formado por um retângulo inferior de largura ' + d + ' cm e altura ' + sideH + ' cm e por um semicírculo superior de diâmetro ' + d + ' cm. Calcule o perímetro exterior de todo o portal. (Use π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans + d, 2)) + ' cm', H.fmt(H.rd(arc + 2 * sideH, 2)) + ' cm', H.fmt(H.rd(d * pi + 2 * sideH, 2)) + ' cm'],
        'O perímetro exterior inclui: arco do semicírculo (' + H.fmt(arc) + ') + dois lados retos laterais (' + (2 * sideH) + ') + base (' + d + ')= ' + H.fmt(ans) + ' cm (as junções internas não devem ser contadas novamente).', { mode: 'word' });
    },
    function () { // T10 靠牆圍半圓形菜園（直徑靠牆不需圍欄！）
      var d = H.pick([14, 21, 28]);
      var ans = (d * 22 / 7) / 2;
      return H.mkQ(1, 'Um agricultor cerca uma horta semicircular junto a um muro reto, com diâmetro de ' + d + ' m (o lado encostado ao muro não precisa de cerca). Quantos metros de cerca são necessários? (Considere π = 22/7)',
        ans + ' metros', [(ans + d) + ' metros', (ans * 2) + ' metros', (ans + d / 2) + ' metros'],
        'O diâmetro já está encostado ao muro, basta calcular o arco do semicírculo: ' + d + ' × 22/7 ÷ 2 = ' + ans + ' metros.', { mode: 'fill' });
    },
    function () { // T11 兩個相等半圓背對背拼合（S 形波浪弧長）
      var d = H.pick([14, 20]);
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var ans = H.rd(d * pi, 2);
      return H.mkQ(1, 'Juntando pelas pontas dois arcos semicirculares, ambos com diâmetro de ' + d + ' cm, para formar uma curva em «S», qual é o comprimento total dessa curva em cm? (Considere π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans / 2, 2)) + ' cm', H.fmt(H.rd(ans + 2 * d, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm'],
        'Dois arcos semicirculares iguais juntos equivalem exatamente a 1 circunferência completa: ' + d + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T12 概念辨析：圓切成兩個半圓，周界總和增加了多少？
      var d = H.pick([10, 12, 16, 20]);
      return H.mkQ(1, 'Cortando um cartão circular de diâmetro ' + d + ' cm ao longo do diâmetro em dois semicírculos, em quantos cm 【aumenta】 a soma dos perímetros dos dois semicírculos em relação ao perímetro original?',
        (d * 2) + ' cm', [d + ' cm', '0 cm (a soma dos perímetros não muda)', (d / 2) + ' cm'],
        'Um corte acrescenta «dois diâmetros» nas bordas do corte, por isso a soma dos perímetros aumenta 2 × ' + d + ' = ' + (d * 2) + ' cm!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 忘加直徑陷阱（半圓周界標準選擇題）
      var r = H.pick([7, 14]);
      var arc = (r * 22) / 7;
      var ans = arc + 2 * r;
      return H.mkQ(2, 'O raio de uma tábua semicircular é ' + r + ' cm. Qual é o seu perímetro em cm? (Considere π = 22/7)',
        ans + ' cm', [arc + ' cm', (arc + r) + ' cm', (2 * arc) + ' cm'],
        'Armadilha n.º 1 do 6.º ano! Ao perímetro do semicírculo é obrigatório somar o «diâmetro (2r = ' + (2 * r) + ' cm)": ' + arc + ' + ' + (2 * r) + ' = ' + ans + ' cm (somar só 1 raio ou esquecer o diâmetro faz perder toda a questão).',
        { mode: 'mc', trap: 'No perímetro do semicírculo deve somar-se o diâmetro (2r)' });
    },
    function () { // T14 已知半圓周界反推半徑／直徑（高頻名校題！）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var p = H.rd(r * pi + 2 * r, 2); // e.g. r=7 -> 36; r=10 -> 51.4
      return H.mkQ(2, 'O perímetro de um semicírculo é ' + H.fmt(p) + ' cm. Calcula o raio desse semicírculo. (Considere π = ' + piLbl + ')',
        r + ' cm', [(r * 2) + ' cm', H.fmt(H.rd(p / pi, 1)) + ' cm', (r + 2) + ' cm'],
        'Perímetro do semicírculo = (π + 2) × r; r = ' + H.fmt(p) + ' ÷ (' + piLbl + ' + 2) = ' + r + ' cm (nunca dividas diretamente por π!).',
        { mode: 'word', trap: 'Dado o perímetro do semicírculo, achar o raio (÷(π+2))' });
    },
    function () { // T15 跑道「跑 N 圈」＋ 單位混用（直道米、闊厘米或總距離公里）
      var d = 70, straight = 90; // 1 圈 = 220 + 180 = 400 m!
      var laps = H.pick([3, 4, 5]);
      var totalKm = H.fmt((400 * laps) / 1000, 1);
      return H.mkQ(2, H.pick(H.NAMES) + ' Correu ao redor de uma pista padrão com trechos retos de 90 m e semicírculos nas pontas de 70 m de diâmetro, dando ' + laps + ' voltas. Quantos 【quilómetros】 ela correu ao todo? (Considere π = 22/7)',
        totalKm + ' km', [(400 * laps) + ' km', H.fmt((400 * laps + 140 * laps) / 1000, 2) + ' km', H.fmt((400 * laps) / 100, 1) + ' km'],
        '1 volta = 70 × 22/7 + 90 × 2 = 220 + 180 = 400 m; ' + laps + ' voltas = ' + (400 * laps) + ' metros = ' + totalKm + ' km (cuidado ao converter m para km: ÷ 1000!).',
        { mode: 'word', trap: 'Várias voltas na pista + armadilha de conversão m para km' });
    },
    function () { // T16 雙半圓太極／大小半圓組合周界（大弧 ＋ 兩小弧，無直邊！）
      var D = H.pick([14, 28]); // 大半圓直徑 D，底下兩個直徑 D/2 的小半圓 -> 總周界剛好 = πD！
      var ans = (D * 22) / 7;
      return H.mkQ(2, 'Uma figura é formada em cima por 1 arco semicircular grande de diâmetro ' + D + ' cm e embaixo por 2 arcos semicirculares pequenos, cada um de diâmetro ' + (D / 2) + ' cm (sem lados retos). Qual é o perímetro dessa figura em cm? (Considere π = 22/7)',
        ans + ' cm', [(ans + D) + ' cm', (ans / 2) + ' cm', (ans * 1.5) + ' cm'],
        'Arco semicircular grande = ' + (ans / 2) + ' cm; os dois arcos semicirculares pequenos juntos equivalem a 1 circunferência de diâmetro ' + (D / 2) + ' cm = ' + (ans / 2) + ' cm; perímetro total = ' + ans + ' cm!',
        { mode: 'mc', trap: 'Arco semicircular grande + dois arcos semicirculares pequenos (sem diâmetros)' });
    },
    function () { // T17 扇形周界給「圓心角 90°」與「直徑」混淆陷阱！
      var d = H.pick([20, 28]);
      var r = d / 2;
      var pi = d === 28 ? (22 / 7) : 3.14;
      var piLbl = d === 28 ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 4, 2);
      var ans = H.rd(arc + d, 2);
      return H.mkQ(2, 'De uma pizza circular de 【diâmetro】 ' + d + ' cm corta-se um setor circular com ângulo central de 90°. Qual é o perímetro dessa fatia em cm? (Considere π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(arc + 2 * d, 2)) + ' cm', H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm'],
        'O enunciado dá o diâmetro ' + d + ' cm (raio ' + r + ' cm): comprimento do arco = ' + d + ' × ' + piLbl + ' ÷ 4 = ' + H.fmt(arc) + ' cm, somando dois raios (total ' + d + ' cm)= ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', trap: 'Dado o diâmetro, calcular o perímetro do setor de 90°' });
    },
    function () { // T18 跑道內加兩條虛線直徑是多餘干擾（概念判斷）
      return H.mkQ(2, 'Ao calcular o 【perímetro exterior】 de uma pista padrão formada por um retângulo e dois semicírculos à esquerda e à direita, qual expressão está correta? (Seja L o comprimento do trecho reto e D o diâmetro dos semicírculos)',
        'π × D + 2 × L',
        ['π × D + 2 × L + 2 × D', 'π × D + L', '2 × π × D + 2 × L'],
        'Os dois diâmetros internos da pista ficam dentro da figura e não fazem parte do perímetro exterior; portanto, basta somar «1 circunferência completa (πD) + 2 trechos retos (2L)».',
        { mode: 'mc', trap: 'Não incluir junções internas no perímetro exterior' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓環扇形（同心圓 1/4 圓環周界）
      var R = 14, r = 7; // outer arc = 22, inner arc = 11, two straight segments = 2*(14-7)=14 -> 47 cm!
      var ans = 22 + 11 + 2 * (R - r);
      return H.mkQ(3, 'Um leque de papel tem a forma de «um quarto de coroa circular», com raio maior de 14 cm e raio menor de 7 cm. Calcula o perímetro desse leque. (Considere π = 22/7)',
        ans + ' cm', ['33 cm', '40 cm', '61 cm'],
        'Arco externo = 2×14×22/7÷4 = 22 cm; arco interno = 2×7×22/7÷4 = 11 cm; cada um dos dois lados retos mede (14 − 7) = 7 cm, totalizando 22 + 11 + 7×2 = ' + ans + ' cm!',
        { mode: 'word', trap: 'Perímetro de setor de coroa circular = arco externo + arco interno + 2 × largura da coroa' });
    },
    function () { // T20 正方形四邊各向外貼一個半圓（四葉花周界）
      var s = H.pick([7, 10, 14]);
      var pi = s === 10 ? 3.14 : (22 / 7);
      var piLbl = s === 10 ? '3.14' : '22/7';
      var ans = H.rd(2 * s * pi, 2); // 4 個半圓 = 2 個完整圓周！
      return H.mkQ(3, 'Tomando como diâmetros os quatro lados de um quadrado de lado ' + s + ' cm, desenham-se 4 semicírculos para fora, formando uma flor de quatro pétalas. Calcula o 【perímetro exterior】 dessa flor. (Considere π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans + 4 * s, 2)) + ' cm', H.fmt(H.rd(ans / 2, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm'],
        'O perímetro exterior é formado apenas pelos 4 arcos semicirculares (= 2 circunferências completas); os quatro lados do quadrado ficam no interior e não contam! Perímetro = 2 × ' + s + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'word', trap: 'Perímetro exterior da flor de 4 pétalas = 2 circunferências (sem o quadrado interno)' });
    }
  ];

  // =========================================================================
  // 09. MATH-P6-09-CIRCAREA：圓面積與圓環面積（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-09-CIRCAREA'] = [
    function () { // T01 已知半徑求圓面積（π = 3.14，附圖）
      var r = H.pick([3, 4, 5, 6, 8, 10]);
      var area = H.rd(3.14 * r * r, 2);
      return H.mkQ(1, 'Como mostra a figura, o raio do círculo é ' + r + ' cm. Calcula a área deste círculo. (Considere π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(2 * 3.14 * r, 2)) + ' cm²', H.fmt(H.rd(3.14 * r, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²'],
        'Área do círculo = π × raio × raio = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' cm² (nunca escreva cm).',
        { mode: 'fill', svg: H.SVG.circle(r, false, 'cm') });
    },
    function () { // T02 已知直徑求圓面積（π = 3.14，附圖）
      var d = H.pick([8, 10, 12, 16, 20]);
      var r = d / 2, area = H.rd(3.14 * r * r, 2);
      return H.mkQ(1, 'Como mostra a figura, o diâmetro do círculo é ' + d + ' cm. Calcula a área deste círculo. (Considere π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * d * d, 2)) + ' cm²', H.fmt(H.rd(3.14 * d, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²'],
        'Primeiro, calcula o raio: ' + d + ' ÷ 2 = ' + r + ' cm; área = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' cm²。',
        { mode: 'fill', svg: H.SVG.circle(d, true, 'cm') });
    },
    function () { // T03 半徑是 7 的倍數求圓面積（π = 22/7）
      var r = H.pick([7, 14, 21]);
      var area = (22 * r * r) / 7;
      return H.mkQ(1, 'O raio de um tanque circular é ' + r + ' m. Qual é a área da superfície da água em m²? (Considere π = 22/7)',
        area + ' m²', [((2 * 22 * r) / 7) + ' m²', (area / 2) + ' m²', (area * 2) + ' m²'],
        'Área = 22/7 × ' + r + ' × ' + r + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 半圓面積（π = 22/7 或 3.14，附圖）
      var r = H.pick([7, 10, 14]);
      var pi = r === 10 ? 3.14 : (22 / 7);
      var piLbl = r === 10 ? '3.14' : '22/7';
      var area = H.rd((pi * r * r) / 2, 2);
      return H.mkQ(1, 'Como mostra a figura, o raio do semicírculo é ' + r + ' cm. Calcula a área deste semicírculo. (Considere π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(pi * r + 2 * r, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'Área do semicírculo = ' + piLbl + ' × ' + r + ' × ' + r + ' ÷ 2 = ' + H.fmt(area) + ' cm² (na área não se soma o diâmetro!).',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_r', r, 0, 'cm') });
    },
    function () { // T05 四分一圓面積（附圖）
      var r = H.pick([4, 8, 10, 14]);
      var pi = r === 14 ? (22 / 7) : 3.14;
      var piLbl = r === 14 ? '22/7' : '3.14';
      var area = H.rd((pi * r * r) / 4, 2);
      return H.mkQ(1, 'Como mostra a figura, calcula a área deste quarto de círculo de raio ' + r + ' cm. (Considere π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(area * 4, 2)) + ' cm²', H.fmt(H.rd((2 * pi * r) / 4 + 2 * r, 2)) + ' cm²'],
        'Área do quarto de círculo = ' + piLbl + ' × ' + r + ' × ' + r + ' ÷ 4 = ' + H.fmt(area) + ' cm²。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('quarter', r, 0, 'cm') });
    },
    function () { // T06 圓環面積（大圓減小圓，附圖）
      var pair = H.pick([[10, 6, 3.14, '3.14'], [10, 8, 3.14, '3.14'], [14, 7, 22 / 7, '22/7'], [21, 14, 22 / 7, '22/7']]);
      var R = pair[0], r = pair[1], pi = pair[2], piLbl = pair[3];
      var area = H.rd(pi * (R * R - r * r), 2);
      var wrongDiffSq = H.rd(pi * (R - r) * (R - r), 2);
      return H.mkQ(1, 'Como mostra a figura, o raio do círculo maior de uma coroa circular concêntrica é ' + R + ' cm e o raio do círculo menor é ' + r + ' cm. Calcula a área da coroa circular sombreada. (Considere π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(wrongDiffSq) + ' cm²', H.fmt(H.rd(pi * R * R, 2)) + ' cm²', H.fmt(H.rd(pi * (R + r), 2)) + ' cm²'],
        'Área da coroa circular = π × (R² − r²) = ' + piLbl + ' × (' + (R * R) + ' − ' + (r * r) + ') = ' + H.fmt(area) + ' cm² (não cometas o erro de calcular π × (R − r)² = ' + H.fmt(wrongDiffSq) + '!)。',
        { mode: 'word', svg: H.SVG.ringOrSquare('ring', R, r, 'cm') });
    },
    function () { // T07 切餅拼長方形公式原理（概念選擇）
      var r = H.pick([5, 7, 10]);
      return H.mkQ(1, 'Divide-se um círculo de raio ' + r + ' cm em muitos setores iguais e juntam-se para formar um retângulo aproximado. A que se aproximam, respetivamente, o «comprimento» e a «largura» desse retângulo?',
        'Comprimento = metade da circunferência (πr), largura = raio (r)',
        ['Comprimento = circunferência inteira (2πr), largura = raio (r)', 'Comprimento = diâmetro (2r), largura = raio (r)', 'Comprimento = metade da circunferência (πr), largura = diâmetro (2r)'],
        'Depois de formar o retângulo, os lados superior e inferior são formados cada um por metade da circunferência, logo comprimento = πr e largura = r, deduzindo-se assim Área = πr × r = πr².', { mode: 'mc' });
    },
    function () { // T08 已知圓周反求圓面積（兩步必考題！）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var c = H.rd(2 * pi * r, 2);
      var area = H.rd(pi * r * r, 2);
      return H.mkQ(1, 'A circunferência de um canteiro circular é ' + H.fmt(c) + ' m. Qual é a sua área em m²? (Considere π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(area * 4, 2)) + ' m²', H.fmt(H.rd(c * r, 2)) + ' m²', H.fmt(H.rd(area / 2, 2)) + ' m²'],
        'Passos: (1) raio = ' + H.fmt(c) + ' ÷ ' + piLbl + ' ÷ 2 = ' + r + ' m; (2) área = ' + piLbl + ' × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' m²。',
        { mode: 'word' });
    },
    function () { // T09 正方形減內接圓陰影面積（附圖）
      var s = H.pick([10, 14, 20]);
      var r = s / 2;
      var pi = s === 14 ? (22 / 7) : 3.14;
      var piLbl = s === 14 ? '22/7' : '3.14';
      var ans = H.rd(s * s - pi * r * r, 2);
      return H.mkQ(1, 'Como mostra a figura, um quadrado tem lado de ' + s + ' cm e tem inscrito o maior círculo possível. Calcula a área da parte sombreada a cinzento. (Considere π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(pi * r * r, 2)) + ' cm²', (s * s) + ' cm²', H.fmt(H.rd(s * s - pi * s, 2)) + ' cm²'],
        'Área sombreada = área do quadrado − área do círculo = ' + (s * s) + ' − ' + H.fmt(H.rd(pi * r * r, 2)) + ' = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', svg: H.SVG.ringOrSquare('square', s, 0, 'cm') });
    },
    function () { // T10 60° / 120° 扇形面積
      var r = H.pick([6, 12]);
      var deg = H.pick([60, 120]);
      var area = H.rd(3.14 * r * r * (deg / 360), 2);
      return H.mkQ(1, 'Calcula a área de um setor circular de raio ' + r + ' cm e ângulo central de ' + deg + ' °. (Considere π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * r * r, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'Área do setor circular = 3.14 × ' + r + ' × ' + r + ' × (' + deg + '° ÷ 360°) = ' + H.fmt(area) + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 跑道總面積（中間長方形 ＋ 兩端半圓拼一圓）
      var d = 14, L = H.pick([20, 30, 40]);
      var area = L * d + (22 * 7 * 7) / 7; // 154 + L*14
      return H.mkQ(1, 'Como mostra a figura, um campo desportivo é formado por um retângulo central de comprimento ' + L + ' metros de comprimento e ' + d + ' m e dois semicírculos à esquerda e à direita. Calcula a área total do campo. (Considere π = 22/7)',
        area + ' m²', [(L * d + 22 * 14 * 14 / 7) + ' m²', (L * d + 44) + ' m²', (L * d) + ' m²'],
        'Os dois semicírculos das pontas formam 1 círculo de raio 7 m (154 m²) + o retângulo central (' + L + ' × 14 = ' + (L * d) + ' m²)= ' + area + ' m²。',
        { mode: 'word', svg: H.SVG.semiOrTrack('track', d, L, 'm') });
    },
    function () { // T12 羊綁在草地木樁能吃到的最大面積
      var rope = H.pick([7, 10, 14]);
      var pi = rope === 10 ? 3.14 : (22 / 7);
      var piLbl = rope === 10 ? '3.14' : '22/7';
      var area = H.rd(pi * rope * rope, 2);
      return H.mkQ(1, 'Uma ovelha está amarrada por uma corda de ' + rope + ' m a uma estaca no centro de um grande relvado plano. Qual é a área máxima de relva que a ovelha consegue alcançar? (Considere π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(2 * pi * rope, 2)) + ' m²', H.fmt(H.rd(area / 4, 2)) + ' m²', H.fmt(H.rd(area / 2, 2)) + ' m²'],
        'O comprimento da corda, ' + rope + ' m, é o raio do círculo: área = ' + piLbl + ' × ' + rope + ' × ' + rope + ' = ' + H.fmt(area) + ' m²。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 半徑擴大 N 倍，面積擴大 N² 倍！（高頻概念陷阱）
      var k = H.pick([2, 3, 4]);
      return H.mkQ(2, 'Se o diâmetro de um círculo aumentar para ' + k + ' vezes o original, a sua 【área】 passará a ser quantas vezes a original?',
        (k * k) + ' vezes', [k + ' vezes', (k * 2) + ' vezes', (k * k * k) + ' vezes'],
        'A área é proporcional ao quadrado do raio (ou diâmetro)! Ao aumentar para ' + k + ' vezes, a área aumenta para ' + k + ' × ' + k + ' = ' + (k * k) + ' vezes (não confundas com a circunferência escolhendo ' + k + ' vezes).',
        { mode: 'mc', trap: 'A área varia com o quadrado do raio (k² vezes)' });
    },
    function () { // T14 圓環題給「內圓半徑」與「小路闊度」（非直接給外半徑！）
      var r = H.pick([5, 7, 10]), road = H.pick([2, 3, 7]);
      var R = r + road;
      var pi = (r % 7 === 0 && road % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0 && road % 7 === 0) ? '22/7' : '3.14';
      var area = H.rd(pi * (R * R - r * r), 2);
      return H.mkQ(2, 'À volta de um lago circular de raio ' + r + ' m foi construído um caminho em coroa circular de largura ' + road + ' m. Qual é a área desse caminho em m²? (Considere π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(pi * road * road, 2)) + ' m²', H.fmt(H.rd(pi * (r * r - road * road), 2)) + ' m²', H.fmt(H.rd(pi * R * R, 2)) + ' m²'],
        'Primeiro calcula-se o raio externo R = ' + r + ' + ' + road + ' = ' + R + ' m; área do caminho = ' + piLbl + ' × (' + R + '² − ' + r + '²) = ' + H.fmt(area) + ' m²。',
        { mode: 'word', trap: 'Raio externo da coroa = raio interno + largura do caminho' });
    },
    function () { // T15 圓面積公式誤用 r×2 代替 r²（反辨識陷阱）
      var r = H.pick([6, 8, 9]);
      var ans = H.rd(3.14 * r * r, 2);
      var wrong = H.rd(3.14 * r * 2, 2);
      return H.mkQ(2, 'Ao calcular a área de um círculo de raio ' + r + ' cm, ' + H.pick(H.NAMES) + ' enganou-se e calculou «3.14 × ' + r + ' × 2 = ' + H.fmt(wrong) + ' ». Quanto é a resposta correta maior do que a dela em cm²? (Considere π = 3.14)',
        H.fmt(H.rd(ans - wrong, 2)) + ' cm²', [H.fmt(ans) + ' cm²', H.fmt(wrong) + ' cm²', '0 cm²'],
        'Área correta do círculo = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(ans) + ' cm², que é maior do que a circunferência calculada por engano em ' + H.fmt(H.rd(ans - wrong, 2)) + ' cm²。',
        { mode: 'fill', trap: 'Distinguir r² (área) de 2r (circunferência)' });
    },
    function () { // T16 切餅拼長方形後「周界比圓周多出 2r」（經典名校陷阱！）
      var r = H.pick([5, 7, 8, 10]);
      var area = H.rd(3.14 * r * r, 2);
      return H.mkQ(2, 'Depois de dividir um círculo em partes iguais e juntá-las num retângulo aproximado, verifica-se que o perímetro desse retângulo é 【maior em ' + (2 * r) + ' cm】 do que a circunferência original. Qual era a área do círculo original em cm²? (Considere π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * (2 * r) * (2 * r), 2)) + ' cm²', H.fmt(H.rd(2 * 3.14 * r, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'As duas larguras extras ao formar o retângulo correspondem exatamente a «2 raios»! Logo, r = ' + (2 * r) + ' ÷ 2 = ' + r + ' cm e área do círculo = 3.14 × ' + r + '² = ' + H.fmt(area) + ' cm²。',
        { mode: 'word', trap: 'Excesso no perímetro do retângulo = 2r para achar a área' });
    },
    function () { // T17 圓內最大正方形（直徑作對角線！）或給直徑求圓面積單位陷阱
      var d = H.pick([10, 14, 20]);
      var r = d / 2;
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var sqArea = (d * d) / 2; // 兩條垂直對角線 d × d ÷ 2
      var ans = H.rd(pi * r * r - sqArea, 2);
      return H.mkQ(2, 'Dentro de um círculo de diâmetro ' + d + ' cm, desenha-se o 【maior】 quadrado possível (cuja diagonal é o diâmetro). Qual é a área da parte restante do círculo fora do quadrado, em cm²? (Considere π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(pi * r * r, 2)) + ' cm²', sqArea + ' cm²', H.fmt(H.rd(d * d - pi * r * r, 2)) + ' cm²'],
        'Área do círculo = ' + H.fmt(H.rd(pi * r * r, 2)) + ' cm²; o quadrado inscrito divide-se em dois triângulos de base ' + d + ' e altura ' + r + ' , logo a sua área = ' + d + ' × ' + r + ' = ' + sqArea + ' cm²; restante = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', trap: 'Área do maior quadrado inscrito no círculo = d × r' });
    },
    function () { // T18 周界相同比面積（圓 > 正方形 > 長方形，概念必考！）
      return H.mkQ(2, 'Com três fios de comprimento exatamente igual, formam-se um círculo, um quadrado e um retângulo. Qual figura tem a 【maior】 área?',
        'Círculo', ['Quadrado', 'retângulo', 'As três figuras têm a mesma área'],
        'Teorema isoperimétrico: com o mesmo perímetro, quanto mais lados tem o polígono regular, maior é a área, e o círculo tem a maior área (círculo > quadrado > retângulo).',
        { mode: 'mc', trap: 'Comparar áreas com perímetros iguais (o círculo é maior)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 葉片陰影（兩個四分一圓重疊減正方形：2 × 1/4πr² − r²）
      var r = H.pick([10, 14]);
      var pi = r === 14 ? (22 / 7) : 3.14;
      var piLbl = r === 14 ? '22/7' : '3.14';
      var ans = H.rd((pi * r * r) / 2 - r * r, 2);
      return H.mkQ(3, 'Dentro de um quadrado de lado ' + r + ' cm, traçam-se dois quartos de círculo com centros em dois vértices opostos e raio ' + r + ' cm, sobrepondo-se numa zona sombreada em forma de «folha». Calcula a área sombreada da folha. (Considere π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(r * r - (pi * r * r) / 4, 2)) + ' cm²', H.fmt(H.rd((pi * r * r) / 4, 2)) + ' cm²', (r * r) + ' cm²'],
        'Questão clássica de áreas sobrepostas! Folha sobreposta = área de 2 quartos de círculo − área do quadrado = área do semicírculo − área do quadrado = ' + H.fmt(H.rd((pi * r * r) / 2, 2)) + ' − ' + (r * r) + ' = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', trap: 'Área da folha sobreposta (semicírculo − quadrado)' });
    },
    function () { // T20 已知「以 r 為邊長的正方形面積」（即 r²）直接求圓面積（不需開方！）
      var sq = H.pick([20, 30, 40, 50]);
      var ans = H.rd(3.14 * sq, 2);
      return H.mkQ(3, 'A área de um quadrado é ' + sq + ' cm². Se traçarmos um círculo usando o lado desse quadrado como raio, qual será a área desse círculo em cm²? (Considere π = 3.14)',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(3.14 * sq * sq, 1)) + ' cm²', H.fmt(H.rd(3.14 * sq / 4, 2)) + ' cm²', H.fmt(H.rd(2 * 3.14 * sq, 2)) + ' cm²'],
        'Substituição direta: área do quadrado = lado × lado = r² = ' + sq + ' cm²! Não é preciso achar r; substitui-se diretamente em Área do círculo = πr² = 3.14 × ' + sq + ' = ' + H.fmt(ans) + ' cm²!',
        { mode: 'mc', trap: 'Substituir r² diretamente para achar a área do círculo' });
    }
  ];

  // =========================================================================
  // 10. MATH-P6-10-SPEED：速率與行程圖（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-10-SPEED'] = [
    function () { // T01 基本求速率（km/h）
      var t = H.ri(2, 5), v = H.pick([40, 45, 50, 60, 75]), d = v * t;
      return H.mkQ(1, 'Um autocarro percorreu ' + d + ' km numa autoestrada durante ' + t + ' horas. Qual é a velocidade média do autocarro em km/h?',
        v + ' km/h', [(v + 10) + ' km/h', (d * t) + ' km/h', Math.round(v / 2) + ' km/h'],
        'Velocidade = distância ÷ tempo = ' + d + ' ÷ ' + t + ' = ' + v + ' km/h。', { mode: 'fill' });
    },
    function () { // T02 基本求距離（m/s）
      var v = H.ri(4, 9), t = H.pick([15, 20, 25, 30, 40]), d = v * t;
      return H.mkQ(1, H.pick(H.NAMES) + ' Correndo numa pista de atletismo à velocidade de ' + v + ' m/s durante ' + t + ' segundos, quantos metros percorreu ao todo?',
        d + ' metros', [(d + v) + ' metros', H.fmt(H.rd(t / v, 1)) + ' metros', (v + t) + ' metros'],
        'Distância = velocidade × tempo = ' + v + ' × ' + t + ' = ' + d + ' metros.', { mode: 'fill' });
    },
    function () { // T03 基本求時間（小時）
      var v = H.pick([50, 60, 75, 80]), t = H.pick([1.5, 2, 2.5, 3, 4]), d = H.rd(v * t, 1);
      return H.mkQ(1, 'Um ferryboat navega a ' + v + ' km/h para percorrer ' + H.fmt(d) + ' km, quantas horas são necessárias?',
        H.fmt(t) + ' horas', [H.fmt(t + 1) + ' horas', H.fmt(d * v) + ' horas', H.fmt(H.rd(t / 2, 2)) + ' horas'],
        'Tempo = distância ÷ velocidade = ' + H.fmt(d) + ' ÷ ' + v + ' = ' + H.fmt(t) + ' horas.', { mode: 'fill' });
    },
    function () { // T04 行程圖讀圖：靜止休息時間（附動態行程圖）
      var t1 = 1, t2 = H.pick([1.5, 2]), t3 = t2 + 1, d1 = H.pick([12, 16, 20]);
      var restMin = Math.round((t2 - t1) * 60);
      return H.mkQ(1, 'A figura mostra o gráfico de percurso de ' + H.pick(H.NAMES) + ' a andar de bicicleta. Quantos minutos descansou (esteve parado) a meio do caminho?',
        restMin + ' minutos', [Math.round(t1 * 60) + ' minutos', Math.round(t3 * 60) + ' minutos', '0 minutos'],
        'No gráfico de percurso, o segmento horizontal representa distância constante (parado a descansar): de ' + t1 + ' h a ' + t2 + ' h, num total de ' + H.fmt(t2 - t1) + ' h = ' + restMin + ' minutos.',
        { mode: 'fill', svg: H.SVG.travelGraph([[0, 0], [t1, d1], [t2, d1], [t3, d1 * 2]], t3, d1 * 2, 'horas', 'km') });
    },
    function () { // T05 行程圖讀圖：求某段平均速率（附圖）
      var t1 = 2, d1 = H.pick([16, 20, 24, 30]), v = d1 / t1;
      return H.mkQ(1, 'Com base no gráfico de percurso abaixo, qual é a velocidade média nas primeiras ' + t1 + ' horas, em km/h?',
        v + ' km/h', [d1 + ' km/h', (v / 2) + ' km/h', (v * 2) + ' km/h'],
        'Nas primeiras ' + t1 + ' horas percorreu ' + d1 + ' km, velocidade = ' + d1 + ' ÷ ' + t1 + ' = ' + v + ' km/h。',
        { mode: 'fill', svg: H.SVG.travelGraph([[0, 0], [t1, d1], [3, d1], [4, d1 + 10]], 4, d1 + 10, 'horas', 'km') });
    },
    function () { // T06 速率單位換算：m/s → km/h（× 3.6）
      var ms = H.pick([5, 10, 15, 20, 25]);
      var kmh = ms * 3.6;
      return H.mkQ(1, 'Converte a velocidade de ' + ms + ' m/s para km/h:', kmh + ' km/h',
        [(ms * 60) + ' km/h', (ms * 10) + ' km/h', H.fmt(H.rd(ms / 3.6, 1)) + ' km/h'],
        '1 hora = 3600 segundos, 1 quilómetro = 1000 metros: ' + ms + ' × 3600 ÷ 1000 = ' + ms + ' × 3.6 = ' + kmh + ' km/h。', { mode: 'fill' });
    },
    function () { // T07 速率單位換算：km/h → m/s（÷ 3.6）
      var kmh = H.pick([18, 36, 54, 72, 90, 108]);
      var ms = kmh / 3.6;
      return H.mkQ(1, 'Um comboio do metro desloca-se à velocidade de ' + kmh + ' km/h. Quantos metros percorre por segundo (m/s)?',
        ms + ' m/s', [(kmh / 60) + ' m/s', (kmh * 3.6) + ' m/s', (ms * 10) + ' m/s'],
        kmh + ' × 1000 ÷ 3600 = ' + kmh + ' ÷ 3.6 = ' + ms + ' m/s。', { mode: 'fill' });
    },
    function () { // T08 時間為分鐘（30 分鐘 / 45 分鐘）求距離
      var v = H.pick([40, 60, 80]);
      var mins = H.pick([15, 30, 45]);
      var d = (v * mins) / 60;
      return H.mkQ(1, 'Um automóvel circula à velocidade de ' + v + ' km/h durante ' + mins + ' minutos. Quantos quilómetros percorreu no total?',
        d + ' km', [(v * mins) + ' km', (d * 2) + ' km', (v / mins) + ' km'],
        'Primeiro completa ' + mins + ' minutos convertidos em horas: ' + mins + '/60 = ' + H.frac(mins, 60) + ' horas; distância = ' + v + ' × ' + H.frac(mins, 60) + ' = ' + d + ' km.', { mode: 'fill' });
    },
    function () { // T09 兩者相向而行（相遇問題）
      var v1 = H.pick([40, 45, 50]), v2 = H.pick([50, 55, 60]), t = H.ri(2, 4), d = (v1 + v2) * t;
      return H.mkQ(1, 'Os carros A e B partem ao mesmo tempo de duas vilas separadas por ' + d + ' km, em sentidos opostos. A velocidade do carro A é de ' + v1 + ' km/h e a do carro B é de ' + v2 + ' km/h. Ao fim de quantas horas se encontram os dois carros?',
        t + ' horas', [(t + 1) + ' horas', H.fmt(H.rd(d / v1, 1)) + ' horas', H.fmt(H.rd(d / Math.abs(v2 - v1 + 1), 1)) + ' horas'],
        'Tempo até ao encontro = distância total ÷ soma das velocidades = ' + d + ' ÷ (' + v1 + ' + ' + v2 + ') = ' + t + ' horas.', { mode: 'word' });
    },
    function () { // T10 同向而行求相距距離
      var v1 = H.pick([65, 70, 80]), v2 = H.pick([45, 50, 55]), t = H.ri(2, 4), gap = (v1 - v2) * t;
      return H.mkQ(1, 'Um camião e um automóvel partem ao mesmo tempo da mesma estação no mesmo sentido. A velocidade do automóvel é de ' + v1 + ' km/h e a do camião é de ' + v2 + ' km/h，' + t + ' horas depois, qual é a distância entre os dois veículos em quilómetros?',
        gap + ' km', [((v1 + v2) * t) + ' km', (v1 - v2) + ' km', (gap + 10) + ' km'],
        'Distância no mesmo sentido = (diferença de velocidades) × tempo = (' + v1 + ' − ' + v2 + ') × ' + t + ' = ' + gap + ' km.', { mode: 'word' });
    },
    function () { // T11 比較誰跑得最快（相同距離時間越短越快）
      return H.mkQ(1, 'Quatro alunos participaram na final dos 100 metros rasos, com os resultados abaixo. Qual aluno teve a velocidade mais rápida?',
        'Miguel: 14.8 segundos',
        ['Lucas: 15.4 segundos', 'Pedro: 16.1 segundos', 'Tiago: 15.05 segundos'],
        'Para a mesma distância, quanto menor o tempo gasto, maior é a velocidade! 14.8 segundos é o menor tempo, logo o Miguel foi o mais rápido.', { mode: 'mc' });
    },
    function () { // T12 出發與到達時間差求速率
      var v = H.pick([48, 56, 60, 72]), d = v * 1.5;
      return H.mkQ(1, 'Um autocarro turístico partiu da escola às 9h15 da manhã e chegou ao destino às 10h45 da manhã, percorrendo um total de ' + d + ' km. Qual foi a velocidade média em km/h?',
        v + ' km/h', [(d / 2) + ' km/h', H.fmt(H.rd(d / 1.3, 1)) + ' km/h', (v + 12) + ' km/h'],
        'Tempo de viagem = 10:45 − 9:15 = 1 hora e 30 minutos = 1.5 horas (não confundir com 1.3 horas!); velocidade = ' + d + ' ÷ 1.5 = ' + v + ' km/h。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 往返平均速率（絕不可把兩速率加起來除以 2！！王牌陷阱！）
      var pack = H.pick([
        { d: 120, v1: 60, v2: 40, ans: 48, wrong: 50 },
        { d: 60, v1: 30, v2: 20, ans: 24, wrong: 25 },
        { d: 180, v1: 90, v2: 60, ans: 72, wrong: 75 }
      ]);
      return H.mkQ(2, 'Um automóvel vai do local A até ao local B, a uma distância de ' + pack.d + ' km, a uma velocidade de ida de ' + pack.v1 + ' km/h, e regressa pelo mesmo caminho a ' + pack.v2 + ' km/h até ao local A. Qual é a velocidade média de todo o percurso de ida e volta, em km/h?',
        pack.ans + ' km/h', [pack.wrong + ' km/h', (pack.ans / 2) + ' km/h', (pack.v1 - pack.v2) + ' km/h'],
        'Armadilha clássica do 6.º ano! Velocidade média = distância total ÷ tempo total; nunca faças simplesmente (' + pack.v1 + '+' + pack.v2 + ')÷2 = ' + pack.wrong + '! Distância total = ' + (pack.d * 2) + ' km, tempo total = ' + (pack.d / pack.v1) + ' + ' + (pack.d / pack.v2) + ' = ' + (pack.d / pack.v1 + pack.d / pack.v2) + ' horas, velocidade média = ' + pack.ans + ' km/h!',
        { mode: 'mc', trap: 'Velocidade média de ida e volta = distância total ÷ tempo total' });
    },
    function () { // T14 隱藏數量：「來回」忘記乘 2！
      var d = H.pick([600, 750, 900]), tMin = H.pick([10, 12, 15]);
      var ans = (d * 2) / tMin;
      return H.mkQ(2, H.pick(H.NAMES) + ' Caminhou de casa, percorrendo ' + d + ' m até ' + H.pick(H.PLACES) + ' para ir buscar um livro, e voltou logo pelo mesmo caminho. A ida e volta demorou no total ' + tMin + ' minutos. Quantos metros caminhou em média por minuto?',
        ans + ' m/minuto', [(ans / 2) + ' m/minuto', (d * 2) + ' m/minuto', (ans + 20) + ' m/minuto'],
        'Dado implícito: "ida e volta" = 2 percursos! Distância total = ' + d + ' × 2 = ' + (d * 2) + ' m; velocidade = ' + (d * 2) + ' ÷ ' + tMin + ' = ' + ans + ' m/minuto.',
        { mode: 'fill', trap: 'Dado implícito: distância de ida e volta × 2' });
    },
    function () { // T15 行程圖問「全程平均速率（含中途休息時間）」！（休息時間必須計入總時間！）
      var d = 24, tTotal = 3; // 0->1h: 12km, 1->2h: 12km(rest), 2->3h: 24km -> avg = 24/3 = 8 km/h (NOT 24/2=12!)
      return H.mkQ(2, 'Com base no gráfico de percurso abaixo (com uma paragem de 1 hora a meio), qual é a velocidade média de todo o percurso (da partida à chegada), em km/h?',
        '8 km/h', ['12 km/h', '6 km/h', '24 km/h'],
        'O denominador da velocidade média total tem de incluir o tempo de descanso! Distância total 24 km ÷ tempo total 3 horas = 8 km/h (se descontares o tempo de descanso, obterias erradamente 12 km/h).',
        { mode: 'mc', svg: H.SVG.travelGraph([[0, 0], [1, 12], [2, 12], [3, 24]], 3, 24, 'horas', 'km'), trap: 'A velocidade média total deve incluir o tempo de descanso' });
    },
    function () { // T16 時間寫作「1 小時 15 分鐘 ≠ 1.15 小時」陷阱！
      var v = H.pick([40, 60, 80]);
      var d = v * 1.25;
      return H.mkQ(2, 'Um automóvel circulou à velocidade de ' + v + ' km/h durante 1 hora e 15 minutos. Quantos quilómetros percorreu no total?',
        H.fmt(d) + ' km', [H.fmt(H.rd(v * 1.15, 1)) + ' km', (v + 15) + ' km', H.fmt(v * 1.5) + ' km'],
        'Armadilha da base 60 do tempo! 1 hora e 15 minutos = 1 e 15/60 = 1.25 horas (nunca 1.15 horas!); distância = ' + v + ' × 1.25 = ' + H.fmt(d) + ' km.',
        { mode: 'fill', trap: '1 hora e 15 min = 1.25 horas (não 1.15)' });
    },
    function () { // T17 比較不同單位的速率（km/h vs m/s）
      return H.mkQ(2, 'Uma chita corre a 25 m/s e uma lancha navega a 72 km/h. Qual é mais rápida e qual é a diferença em km/h?',
        'A chita é mais rápida por 18 km/h',
        ['A lancha é mais rápida por 47 km/h', 'Ambos têm a mesma velocidade', 'A chita é mais rápida por 10 km/h'],
        'Primeiro converte-se tudo para km/h: chita = 25 × 3.6 = 90 km/h, lancha = 72 km/h; logo a chita é mais rápida por 90 − 72 = 18 km/h.',
        { mode: 'mc', trap: 'Comparação entre unidades mistas km/h e m/s' });
    },
    function () { // T18 追及問題（慢車先走一段，快車追上）
      var vSlow = 40, vFast = 60, leadH = H.pick([1, 1.5, 2]);
      var gap = vSlow * leadH;
      var catchT = gap / (vFast - vSlow);
      return H.mkQ(2, 'Um camião parte primeiro a 40 km/h; ' + H.fmt(leadH) + ' horas depois, um automóvel parte a 60 km/h do mesmo local e pelo mesmo caminho para o alcançar. De quantas horas precisa o automóvel para alcançar o camião?',
        H.fmt(catchT) + ' horas', [H.fmt(H.rd(gap / vFast, 1)) + ' horas', H.fmt(catchT + leadH) + ' horas', H.fmt(H.rd(gap / (vFast + vSlow), 1)) + ' horas'],
        'O camião adiantou-se 40 × ' + H.fmt(leadH) + ' = ' + gap + ' km; aproxima-se (60 − 40) = 20 km por hora; tempo de alcance = ' + gap + ' ÷ 20 = ' + H.fmt(catchT) + ' horas.',
        { mode: 'word', trap: 'Problema de alcance = distância de avanço ÷ diferença de velocidades' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 火車過橋（總距離 ＝ 橋長 ＋ 車長！）
      var bridge = H.pick([320, 420, 560]), train = H.pick([120, 140, 180]), v = 20;
      var t = (bridge + train) / v;
      return H.mkQ(3, 'Um comboio com ' + train + ' m de comprimento desloca-se a ' + v + ' m/s e atravessa completamente uma ponte com ' + bridge + ' m de comprimento (desde a entrada da frente na ponte até à saída da traseira). Quantos segundos demora no total?',
        t + ' s', [(bridge / v) + ' s', ((bridge - train) / v) + ' s', (t + 5) + ' s'],
        'Problema clássico do comboio na ponte: para atravessar completamente, percorre "comprimento da ponte + comprimento do comboio" = ' + bridge + ' + ' + train + ' = ' + (bridge + train) + ' m; tempo = ÷ ' + v + ' = ' + t + ' s.',
        { mode: 'word', trap: 'Distância do comboio na ponte = comprimento da ponte + comprimento do comboio' });
    },
    function () { // T20 兩車相向而行，中途已知速率與時間求另一車速率（列方程／逆推）
      var d = 300, t = 2.5, v1 = H.pick([52, 56, 64]);
      var v2 = d / t - v1; // 120 - v1
      return H.mkQ(3, 'As cidades A e B ficam a 300 km de distância. Dois carros partem ao mesmo tempo das duas cidades, em sentidos opostos, e encontram-se após 2.5 horas. Sabendo que a velocidade média do carro A é de ' + v1 + ' km/h, qual é a velocidade média do carro B, em km/h?',
        v2 + ' km/h', [(120 + v1) + ' km/h', (v2 - 10) + ' km/h', (d / t) + ' km/h'],
        'Soma das velocidades dos dois carros = 300 ÷ 2.5 = 120 km/h; velocidade do carro B = 120 − ' + v1 + ' = ' + v2 + ' km/h。',
        { mode: 'word', trap: 'Problema de encontro inverso para calcular a velocidade de um veículo' });
    }
  ];

  // =========================================================================
  // 11. MATH-P6-11-PROTRACTOR：角（二）量角器、平角、周角與反角（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-11-PROTRACTOR'] = [
    function () { // T01 辨認反角（180° < θ < 360°）
      var ref = H.pick([195, 215, 240, 265, 310]);
      return H.mkQ(1, 'Qual dos seguintes ângulos é um ângulo côncavo (reflexo)?',
        ref + '°', ['90°', '135°', '180°'],
        'Um ângulo côncavo (reflexo) é maior que 180° e menor que 360°; 180° é um ângulo raso, 135° é um ângulo obtuso e 90° é um ângulo reto.', { mode: 'mc' });
    },
    function () { // T02 已知銳角求對應反角（360° − θ，附圖）
      var deg = H.pick([45, 55, 65, 75, 110, 125]);
      var ans = 360 - deg;
      return H.mkQ(1, 'Como mostra a figura, o ângulo menor entre as duas semirretas mede ' + deg + ' °. Calcula a amplitude do ângulo côncavo exterior a:',
        ans + '°', [(180 - deg) + '°', (270 - deg) + '°', (ans - 10) + '°'],
        'Ângulo giro = 360°, ângulo côncavo a = 360° − ' + deg + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('reflex', deg) });
    },
    function () { // T03 平角求未知角（180° − θ，附圖）
      var deg = H.pick([38, 46, 54, 62, 118, 126]);
      var ans = 180 - deg;
      return H.mkQ(1, 'Como mostra a figura, dois ângulos adjacentes sobre uma reta medem ' + deg + ' ° e a. Calcula a amplitude do ângulo a:',
        ans + '°', [(90 - Math.min(deg, 80)) + '°', (360 - deg) + '°', (ans + 10) + '°'],
        'A soma de ângulos adjacentes sobre uma reta forma um ângulo raso de 180°: a = 180° − ' + deg + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('straight', deg) });
    },
    function () { // T04 周角（同頂點三角之和 360°，附圖）
      var d1 = H.pick([105, 115, 125, 135]), d2 = H.pick([85, 95, 110]);
      var ans = 360 - d1 - d2;
      return H.mkQ(1, 'Como mostra a figura, três semirretas encontram-se num ponto. Sabendo que dois dos ângulos medem ' + d1 + ' ° e ' + d2 + ' °, calcula a amplitude do ângulo a:',
        ans + '°', [(180 - Math.abs(d1 - d2)) + '°', (ans + 20) + '°', (d1 + d2) + '°'],
        'Soma dos ângulos à volta de um ponto = 360° (ângulo giro): a = 360° − ' + d1 + '° − ' + d2 + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('point', d1, d2) });
    },
    function () { // T05 直角內分兩角（餘角 90° − θ）
      var d = H.pick([24, 32, 37, 48, 56, 63]);
      return H.mkQ(1, 'Um ângulo reto é dividido por uma semirreta em dois ângulos. Se um deles mede ' + d + ' °, quantos graus mede o outro ângulo?',
        (90 - d) + '°', [(180 - d) + '°', (90 + d) + '°', (100 - d) + '°'],
        'Ângulo reto = 90°, o outro ângulo = 90° − ' + d + '° = ' + (90 - d) + '°。', { mode: 'fill' });
    },
    function () { // T06 鐘面整時夾角（每小時大格 = 30°）
      var hr = H.pick([2, 4, 5, 7, 8, 10]);
      var small = Math.min(hr * 30, 360 - hr * 30);
      return H.mkQ(1, 'Tarde: ' + hr + ' horas em ponto, quantos graus mede o ângulo menor formado pelos ponteiros das horas e dos minutos no relógio?',
        small + '°', [(360 - small) + '°', (hr * 15) + '°', (small + 15) + '°'],
        'Cada divisão horária do mostrador = 360° ÷ 12 = 30°, ' + hr + ' horas em ponto formam ' + Math.min(hr, 12 - hr) + ' divisões = ' + small + '°。', { mode: 'fill' });
    },
    function () { // T07 角的分類（銳角、直角、鈍角、平角、反角、周角排序）
      return H.mkQ(1, 'Ordena os seguintes ângulos do menor para o maior (só pontua se estiver tudo certo): ângulo raso, ângulo côncavo, ângulo obtuso, ângulo reto',
        'Ângulo reto < Ângulo obtuso < Ângulo raso < Ângulo côncavo',
        ['Ângulo reto < Ângulo raso < Ângulo obtuso < Ângulo côncavo', 'Ângulo obtuso < Ângulo reto < Ângulo raso < Ângulo côncavo', 'Ângulo reto < Ângulo obtuso < Ângulo côncavo < Ângulo raso'],
        'Ângulo reto = 90° < Ângulo obtuso (90°–180°) < Ângulo raso = 180° < Ângulo côncavo (180°–360°).', { mode: 'mc' });
    },
    function () { // T08 三角形內角和求第三角
      var a = H.ri(35, 75), b = H.ri(35, 70), c = 180 - a - b;
      return H.mkQ(1, 'Dois dos ângulos internos de um triângulo medem ' + a + ' ° e ' + b + ' °. Quantos graus mede o terceiro ângulo interno?',
        c + '°', [(360 - a - b) + '°', (a + b) + '°', (c + 10) + '°'],
        'Soma dos ângulos internos de um triângulo = 180°: 180° − ' + a + '° − ' + b + '° = ' + c + '°。', { mode: 'fill' });
    },
    function () { // T09 等腰三角形已知頂角求底角
      var top = H.pick([40, 50, 70, 80, 100, 110]);
      var base = (180 - top) / 2;
      return H.mkQ(1, 'O ângulo do vértice de um triângulo isósceles mede ' + top + ' °. Quantos graus mede cada ângulo da base?',
        base + '°', [(180 - top) + '°', top + '°', (base - 10) + '°'],
        'Os dois ângulos da base são iguais: (180° − ' + top + '°) ÷ 2 = ' + base + '°。', { mode: 'fill' });
    },
    function () { // T10 四邊形內角和（360°）求第四角
      var a = H.pick([75, 85, 95]), b = H.pick([80, 90, 100]), c = H.pick([70, 85, 105]);
      var d = 360 - a - b - c;
      return H.mkQ(1, 'Três dos ângulos internos de um quadrilátero medem ' + a + '°, ' + b + ' ° e ' + c + ' °. Quantos graus mede o quarto ângulo interno?',
        d + '°', [(180 - Math.abs(a - b)) + '°', (d + 15) + '°', (d - 15) + '°'],
        'Soma dos ângulos internos de um quadrilátero = 360°: 360° − ' + a + '° − ' + b + '° − ' + c + '° = ' + d + '°。', { mode: 'fill' });
    },
    function () { // T11 直角與周角換算
      var k = H.pick([2, 3, 4]);
      var nm = k === 2 ? 'Ângulo raso (180°)' : (k === 3 ? '270° (ângulo côncavo)' : 'Ângulo giro (360°)');
      return H.mkQ(1, k + ' ângulos retos juntos equivalem a quantos graus?', (k * 90) + '°',
        [(k * 45) + '°', (k * 60) + '°', (k * 180) + '°'],
        'Cada ângulo reto mede 90°, ' + k + ' × 90° = ' + (k * 90) + '°(' + nm + ')。', { mode: 'fill' });
    },
    function () { // T12 方向旋轉角度（順時針轉 135° / 225°）
      var pack = H.pick([
        { from: 'Norte', deg: 135, dir: 'sentido horário', ans: 'Sudeste', w: ['Nordeste', 'Sudoeste', 'Este'] },
        { from: 'Este', deg: 225, dir: 'sentido horário', ans: 'Noroeste', w: ['Sudoeste', 'Nordeste', 'Oeste'] },
        { from: 'Sul', deg: 135, dir: 'sentido anti-horário', ans: 'Nordeste', w: ['Noroeste', 'Sudeste', 'Este'] }
      ]);
      return H.mkQ(1, H.pick(H.NAMES) + ' Estava virado para ' + pack.from + '，' + pack.dir + ' rodou ' + pack.deg + '°(' + (pack.deg / 45) + ' oitavos de ângulo giro), para que direção fica virado agora?',
        pack.ans, pack.w, 'Cada rotação de 45° avança 1 das 8 direções; rodar ' + pack.deg + ' ° significa avançar ' + (pack.deg / 45) + ' casas até ' + pack.ans + '。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 量角器內外圈讀數看錯陷阱（鈍角看成銳角！）
      var real = H.pick([125, 130, 140, 145, 155]);
      var wrong = 180 - real;
      return H.mkQ(2, H.pick(H.NAMES) + ' Ao medir com um transferidor um ângulo obtuso claramente maior que um ângulo reto, leu-se por engano a outra escala e escreveu-se "' + wrong + ' °". Qual deve ser a medida correta deste ângulo?',
        real + '°', [(360 - wrong) + '°', (wrong + 90) + '°', (real - 10) + '°'],
        'As escalas interna e externa do transferidor são suplementares (somam 180°)! Como a figura é um ângulo obtuso, a leitura correta = 180° − ' + wrong + '° = ' + real + '°。',
        { mode: 'mc', trap: 'Erro de leitura entre as escalas suplementares do transferidor' });
    },
    function () { // T14 量角器「不從 0° 開始」量度（須相減！）
      var s = H.pick([20, 25, 30, 35]), e = H.pick([115, 125, 140, 150]), ans = e - s;
      return H.mkQ(2, 'Alinha-se um lado do ângulo na escala interna do transferidor nos ' + s + ' °, e o outro lado aponta na escala interna para os ' + e + ' °. Quantos graus mede este ângulo?',
        ans + '°', [e + '°', (e + s) + '°', (180 - e) + '°'],
        'Quando não está alinhado com 0°, não se pode ler diretamente ' + e + ' °! A amplitude do ângulo = ' + e + '° − ' + s + '° = ' + ans + '°。',
        { mode: 'fill', trap: 'Quando o transferidor não parte de zero, é necessário subtrair' });
    },
    function () { // T15 問鐘面「反角」（大於 180° 那一邊！）
      var hr = H.pick([2, 3, 4, 5]);
      var small = hr * 30, reflex = 360 - small;
      return H.mkQ(2, 'Manhã: ' + hr + ' horas em ponto, quantos graus mede o ângulo côncavo formado pelos ponteiros das horas e dos minutos?',
        reflex + '°', [small + '°', (180 + small) + '°', (reflex - 30) + '°'],
        'Atenção ao enunciado: pede o ângulo côncavo (>180°)! Ângulo menor = ' + hr + ' × 30° = ' + small + ' °, ângulo côncavo = 360° − ' + small + '° = ' + reflex + '°。',
        { mode: 'mc', trap: 'Calcular o «ângulo reflexo» no relógio em vez do ângulo menor' });
    },
    function () { // T16 用 180° 量角器量度反角的正確方法
      var small = H.pick([55, 70, 85, 115]);
      return H.mkQ(2, 'Ao medir um ângulo reflexo com um transferidor semicircular comum, mede-se primeiro o ângulo menor interior de ' + small + ' °. Quantos graus mede esse ângulo reflexo?',
        (360 - small) + '°', [(180 + small) + '°', (180 - small) + '°', (270 - small) + '°'],
        'Método correto para o ângulo reflexo: 360° − ângulo menor = 360° − ' + small + '° = ' + (360 - small) + ' ° (não somar 180° por engano!).',
        { mode: 'fill', trap: 'Ângulo reflexo = 360° − ângulo menor (não 180° + ângulo menor)' });
    },
    function () { // T17 鐘面「半時」（例如 3 時 30 分 ≠ 90°！時針已走半格！）
      var pack = H.pick([
        { t: '3h30', ans: '75°', w: ['90°', '60°', '105°'], note: 'Às 3:30, o ponteiro dos minutos aponta para o 6 (180°) e o das horas está a meio caminho entre o 3 e o 4 (105°); ângulo = 180° − 105° = 75° (nunca 90°!)' },
        { t: '2h30', ans: '105°', w: ['120°', '90°', '115°'], note: 'Às 2:30, o ponteiro dos minutos aponta para o 6 (180°) e o das horas está a meio caminho entre o 2 e o 3 (75°); ângulo = 180° − 75° = 105°' },
        { t: '1h30', ans: '135°', w: ['150°', '120°', '145°'], note: 'Às 1:30, o ponteiro dos minutos aponta para o 6 (180°) e o das horas está a meio caminho entre o 1 e o 2 (45°); ângulo = 180° − 45° = 135°' }
      ]);
      return H.mkQ(2, 'Quando o relógio marca « ' + pack.t + ' », quantos graus mede o menor ângulo entre o ponteiro das horas e o dos minutos?',
        pack.ans, pack.w, pack.note + '。',
        { mode: 'mc', trap: 'À meia hora, o ponteiro das horas já avançou 15°' });
    },
    function () { // T18 直線上含代數倍數角（a + 2a + 30° = 180°）
      var a = H.pick([25, 30, 35, 40]);
      var extra = 180 - 3 * a;
      return H.mkQ(2, 'Numa linha reta, três ângulos adjacentes medem a, 2a e ' + extra + ' °. Calcula a medida do ângulo «2a»:',
        (2 * a) + '°', [a + '°', (a + extra) + '°', (180 - a) + '°'],
        '3a + ' + extra + ' ° = 180°, obtém-se a = ' + a + ' °; atenção, a pergunta pede 2a = ' + (2 * a) + '°!',
        { mode: 'fill', trap: 'Equação do ângulo raso + pede-se 2a e não a' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 兩條直線相交（對頂角相等 ＋ 鄰角互補）
      var a = H.pick([48, 56, 64, 72]);
      return H.mkQ(3, 'Duas retas cruzam-se num ponto, formando quatro ângulos. Sabendo que um dos ângulos agudos mede ' + a + ' °, quantos graus medem respetivamente o seu ângulo obtuso adjacente e o seu ângulo oposto pelo vértice?',
        'Ângulo obtuso adjacente ' + (180 - a) + ' °, ângulo oposto pelo vértice ' + a + '°',
        ['Ângulo obtuso adjacente ' + a + ' °, ângulo oposto pelo vértice ' + (180 - a) + '°', 'Ângulo obtuso adjacente ' + (90 + a) + ' °, ângulo oposto pelo vértice ' + a + '°', 'Ambos medem ' + (180 - a) + '°'],
        'Duas retas que se cruzam: ângulos opostos pelo vértice são iguais (' + a + ' °), e dois ângulos adjacentes na mesma reta são suplementares (180° − ' + a + '° = ' + (180 - a) + '°)。',
        { mode: 'mc', trap: 'Ângulos opostos pelo vértice e adjacentes suplementares' });
    },
    function () { // T20 紙張摺角問題（摺疊造成兩個相等角！）
      var fold = H.pick([35, 40, 50, 55]);
      var ans = 180 - 2 * fold;
      return H.mkQ(3, 'Dobra-se uma tira de papel retangular para cima ao longo de uma linha de dobra, formando um ângulo de ' + fold + ' ° com a base. Como os dois ângulos sobrepostos na dobra são iguais, quantos graus mede a parte restante não coberta do ângulo raso?',
        ans + '°', [(180 - fold) + '°', (90 - fold) + '°', (2 * fold) + '°'],
        'A dobra cria na base dois ângulos iguais de ' + fold + ' °, ângulo restante = 180° − 2 × ' + fold + '° = ' + ans + '°。',
        { mode: 'word', trap: 'Dobra de papel com ângulos iguais ocultos (subtrair 2× o ângulo)' });
    }
  ];

  // =========================================================================
  // 12. MATH-P6-12-TESSELLATION：圖形密鋪（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-12-TESSELLATION'] = [
    function () { // T01 密鋪兩大條件（無空隙、不重疊）
      return H.mkQ(1, 'Sobre a definição de «pavimentação» (tesselação), qual das seguintes opções é a mais exata?',
        'Ao cobrir o plano com figuras, não há espaços vazios nem sobreposições entre elas',
        ['Pode haver pequenos espaços entre as figuras, desde que estejam alinhadas', 'Todas as figuras têm de ser quadrados', 'As figuras podem sobrepor-se umas às outras'],
        'Duas condições básicas da pavimentação: sem espaços vazios e sem sobreposições.', { mode: 'mc' });
    },
    function () { // T02 哪種正多邊形「不能」單獨密鋪？
      var bad = H.pick(['Pentágono regular', 'Heptágono regular', 'Octógono regular', 'Decágono regular']);
      return H.mkQ(1, 'Qual dos seguintes polígonos regulares 【NÃO】 consegue pavimentar o plano sozinho?',
        bad, ['Triângulo equilátero', 'Quadrado', 'Hexágono regular'],
        'Apenas os polígonos regulares cujo ângulo interno divide 360° exatamente (triângulo equilátero 60°, quadrado 90°, hexágono regular 120°) conseguem pavimentar sozinhos!', { mode: 'mc' });
    },
    function () { // T03 密鋪頂點內角和條件（360°）
      return H.mkQ(1, 'Ao pavimentar com polígonos iguais, a soma de todos os ângulos internos que se juntam em cada vértice comum deve ser igual a quantos graus?',
        '360°', ['180°', '270°', '90°'],
        'Para fechar uma volta completa num vértice comum sem espaços nem sobreposições, a soma dos ângulos internos tem de ser exatamente igual a um ângulo giro de 360°.', { mode: 'mc' });
    },
    function () { // T04 等邊三角形密鋪一個頂點需多少個？
      return H.mkQ(1, 'Cada ângulo interno de um triângulo equilátero mede 60°. Ao pavimentar o plano com ele, quantos triângulos equiláteros se juntam em cada vértice comum?',
        '6 números', ['3 vezes', '4 números', '5 números'],
        '360° ÷ 60° = 6.', { mode: 'fill' });
    },
    function () { // T05 正六邊形密鋪（蜂巢結構）一個頂點需多少個？
      return H.mkQ(1, 'Um favo de mel é uma pavimentação de hexágonos regulares. Cada ângulo interno de um hexágono regular mede 120°. Quantos hexágonos regulares se juntam em cada vértice?',
        '3 vezes', ['4 números', '6 números', '5 números'],
        '360° ÷ 120° = 3 (3 × 120° = 360°).', { mode: 'fill' });
    },
    function () { // T06 任意三角形能否密鋪？
      return H.mkQ(1, 'Qual das seguintes afirmações sobre a pavimentação com triângulos está correta?',
        'Qualquer triângulo (incluindo o triângulo escaleno) pode pavimentar sozinho',
        ['Apenas o triângulo equilátero pode pavimentar sozinho', 'Apenas os triângulos retângulos e equiláteros podem pavimentar', 'O triângulo obtusângulo não pode pavimentar sozinho'],
        'Dois triângulos quaisquer iguais, invertidos e encaixados, formam um paralelogramo, e todo paralelogramo pavimenta; logo, «qualquer triângulo» pode pavimentar (soma dos ângulos 180° × 2 = 360°)!', { mode: 'mc' });
    },
    function () { // T07 任意四邊形能否密鋪？
      return H.mkQ(1, 'Das quatro figuras seguintes, qual 【NÃO】 consegue pavimentar o plano sozinha?',
        'Círculo', ['Quadrilátero convexo irregular', 'Trapézio', 'Paralelogramo'],
        'Qualquer quadrilátero (soma dos ângulos 360°) pode juntar os seus quatro ângulos num ponto para pavimentar; o círculo tem bordo curvo e deixa sempre espaços vazios, não podendo pavimentar.', { mode: 'mc' });
    },
    function () { // T08 正五邊形為何不能單獨密鋪（108° 計算）
      return H.mkQ(1, 'Cada ângulo interno de um pentágono regular mede 108°. Ao juntar 3 pentágonos regulares no mesmo vértice, fica um espaço vazio de quantos graus?',
        '36°', ['54°', '72°', '108°'],
        '3 × 108° = 324°; faltam 360° − 324° = 36° para 360° (colocar um 4.º ultrapassaria 360° e haveria sobreposição), logo não consegue pavimentar sozinho!', { mode: 'fill' });
    },
    function () { // T09 組合密鋪：正方形 ＋ 等邊三角形（頂點算 360°）
      return H.mkQ(1, 'Numa pavimentação combinada, juntando 2 quadrados (90° cada) e alguns triângulos equiláteros (60° cada) no mesmo vértice, quantos triângulos equiláteros são necessários nesse vértice?',
        '3 vezes', ['2 moedas', '4 números', '1 moeda'],
        '2 × 90° = 180°, restam 360° − 180° = 180°, 180° ÷ 60° = 3 triângulos equiláteros.', { mode: 'fill' });
    },
    function () { // T10 組合密鋪：正八邊形（135°）＋ 正方形（90°）
      return H.mkQ(1, 'Cada ângulo interno de um octógono regular mede 135°. Numa pavimentação combinada de mosaicos, cada vértice tem 2 octógonos regulares e 1 outro polígono regular. Que polígono regular é esse?',
        'Quadrado (ângulo interno 90°)', ['Triângulo equilátero (ângulo interno 60°)', 'Pentágono regular (ângulo interno 108°)', 'Hexágono regular (ângulo interno 120°)'],
        '360° − 2 × 135° = 360° − 270° = 90°; 90° corresponde ao quadrado!', { mode: 'mc' });
    },
    function () { // T11 組合密鋪：正六邊形（120°）＋ 等邊三角形（60°）
      return H.mkQ(1, 'Num vértice de pavimentação combinada, já se colocaram 2 hexágonos regulares (120° cada). Quantos triângulos equiláteros (60° cada) faltam para completar 360°?',
        '2 moedas', ['1 moeda', '3 vezes', '4 números'],
        '360° − 2 × 120° = 120°, 120° ÷ 60° = 2 triângulos equiláteros.', { mode: 'fill' });
    },
    function () { // T12 正方形改造平移密鋪（艾雪藝術原理）
      return H.mkQ(1, 'Corta-se uma peça curva do lado esquerdo de um quadrado e 【translada-se】 para o lado direito, formando uma nova figura. Esta nova figura consegue pavimentar o plano sozinha?',
        'Sim, porque os bordos esquerdo e direito encaixam perfeitamente sem espaços',
        ['Não, porque deixou de ser um polígono regular', 'Não, porque curvas nunca podem pavimentar', 'Só pode pavimentar em combinação com triângulos'],
        'Uma figura feita por recorte e translação mantém a área e encaixa perfeitamente dos lados esquerdo e direito, podendo pavimentar sozinha (princípio da arte de pavimentação de Escher).', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 香港集合包容定義陷阱（菱形、梯形、平行四邊形皆可密鋪！）
      return H.mkQ(2, 'O professor distribuiu quatro tipos de mosaicos: A (losango), B (trapézio retângulo), C (triângulo escaleno) e D (pentágono regular). 【Quantos】 destes tipos conseguem pavimentar o plano sozinhos?',
        '3 tipos (A, B, C)', ['1 tipo (apenas A)', '2 tipos (A, B)', '4 tipos (todos)'],
        'Qualquer triângulo e qualquer quadrilátero (incluindo losango e trapézio) podem pavimentar sozinhos! Apenas o pentágono regular (108° não divide 360°) não pode, logo são 3 tipos.',
        { mode: 'mc', trap: 'Qualquer triângulo e quadrilátero pode pavimentar' });
    },
    function () { // T14 正十二邊形（150°）配等邊三角形（60°）組合密鋪
      return H.mkQ(2, 'Cada ângulo interno de um dodecágono regular mede 150°. Se juntarmos 2 dodecágonos regulares no mesmo vértice e completarmos com 1 polígono regular para pavimentar exatamente, qual é esse polígono?',
        'Triângulo equilátero (60°)', ['Quadrado (90°)', 'Hexágono regular (120°)', 'Não é possível pavimentar'],
        '360° − 2 × 150° = 60°; cabe exatamente 1 triângulo equilátero!',
        { mode: 'mc', trap: 'Pavimentação combinada 150° × 2 + 60° = 360°' });
    },
    function () { // T15 迷思拆解：「只有正多邊形才能密鋪」是錯的！
      return H.mkQ(2, 'Qual das seguintes afirmações sobre pavimentação é 【FALSA】?',
        'Apenas polígonos regulares com todos os lados iguais conseguem pavimentar o plano sozinhos',
        ['Hexágonos regulares e triângulos equiláteros podem pavimentar em combinação', 'Os triângulos retângulos obtidos ao cortar um retângulo pela diagonal podem pavimentar', 'Os círculos não conseguem pavimentar um plano sem espaços'],
        'Atenção: procura-se a opção 【FALSA】! Retângulos, paralelogramos, trapézios quaisquer e triângulos quaisquer não são polígonos regulares, mas todos conseguem pavimentar sozinhos!',
        { mode: 'mc', trap: 'Leitura atenta da negação («qual é falsa»)' });
    },
    function () { // T16 用地磚鋪滿長方形地面計總塊數（密鋪面積計算）
      var L = H.pick([240, 300, 360]), W = H.pick([180, 240]), s = 30;
      var cnt = (L / s) * (W / s);
      return H.mkQ(2, 'Um corredor tem comprimento de ' + (L / 100) + ' metros de comprimento e ' + (W / 100) + ' m, usando mosaicos quadrados de ' + s + ' cm de lado para pavimentar todo o chão, quantos mosaicos são necessários no total?',
        cnt + ' bolachas', [((L * W) / s) + ' bolachas', (cnt / 10) + ' bolachas', (cnt * 10) + ' bolachas'],
        'Converter primeiro metros em centímetros: comprimento ' + L + ' cm ÷ 30 = ' + (L / s) + ' ladrilhos, largura ' + W + ' cm ÷ 30 = ' + (W / s) + ' mosaicos, total de ' + cnt + ' mosaicos (cuidado com a mistura de m/cm!).',
        { mode: 'word', trap: 'Pavimentação com mosaicos + conversão de m e cm' });
    },
    function () { // T17 正六邊形(120°) + 正方形(90°) + 等邊三角形(60°) 三種混合密鋪
      return H.mkQ(2, 'Num tipo de mosaico colorido, cada vértice é formado sem espaços por 1 hexágono regular (120°), 2 quadrados (90° cada) e 1 polígono regular desconhecido. Quantos graus mede cada ângulo interno desse polígono?',
        '60° (triângulo equilátero)', ['90° (quadrado)', '120° (hexágono regular)', '45°'],
        '360° − 120° − 90° × 2 = 60°, é um triângulo equilátero!',
        { mode: 'fill', trap: 'Pavimentação combinada de 3 figuras: descobrir ângulo interno' });
    },
    function () { // T18 平行四邊形兩個內角為 70° 及 110°，拼點需幾隻角
      var a = H.pick([65, 70, 75, 80]), b = 180 - a;
      return H.mkQ(2, 'Os ângulos internos de um paralelogramo medem ' + a + ' ° e ' + b + ' °. Ao pavimentar com ele, cada vértice é formado exatamente por 2 ângulos de ' + a + ' ° e quantos ângulos de ' + b + ' °?',
        '2 moedas', ['1 moeda', '3 vezes', '4 números'],
        '2 × ' + a + '° + 2 × ' + b + ' ° = 2 × 180° = 360°, logo são necessários 2 ângulos de ' + b + ' °.',
        { mode: 'fill', trap: 'Ângulos adjacentes suplementares do paralelogramo somam 360°' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 判斷多組正多邊形組合哪組「不能」圍成 360°
      return H.mkQ(3, 'Qual dos seguintes conjuntos de polígonos regulares 【NÃO】 consegue somar exatamente 360° num único vértice para pavimentar?',
        '2 pentágonos regulares (108°) + 1 octógono regular (135°)',
        ['1 hexágono regular (120°) + 4 triângulos equiláteros (60°)', '2 octógonos regulares (135°) + 1 quadrado (90°)', '2 dodecágonos regulares (150°) + 1 triângulo equilátero (60°)'],
        'Verificando a soma em cada opção: 2 × 108° + 135° = 351° ≠ 360° (falta 9°, há espaço vazio); as outras três somam exatamente 360°!',
        { mode: 'mc', trap: 'Verificação de 360° na soma de ângulos de polígonos regulares' });
    },
    function () { // T20 兩款全等直角三角形拼滿長方形地磚數量計算
      var L = 120, W = 90, a = 30, b = 15;
      var cnt = (L * W) / ((a * b) / 2);
      return H.mkQ(3, 'Um painel com 120 cm de comprimento e 90 cm de largura é totalmente pavimentado sem espaços com cartolinas triangulares retângulas congruentes de catetos 30 cm e 15 cm. Quantas cartolinas triangulares são necessárias no total?',
        cnt + ' autocolantes', [(cnt / 2) + ' autocolantes', (cnt * 2) + ' autocolantes', '24 folhas'],
        '2 triângulos retângulos formam 1 retângulo de 30 cm × 15 cm (450 cm²); área total 10800 ÷ 225 = ' + cnt + ' autocolantes.',
        { mode: 'word', trap: 'Contagem de pavimentação juntando pares de triângulos retângulos em retângulos' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['pt'];
  B.P6 = B.P6 || {};

  // =========================================================================
  // 13. MATH-P6-13-CROSSSEC：立體截面與圓柱展開圖（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-13-CROSSSEC'] = [
    function () { // T01 平行底面橫切圓柱得圓形
      return H.mkQ(1, 'Ao cortar um cilindro horizontalmente 【paralelo à base】, qual é a forma da secção obtida?',
        'Um círculo do mesmo tamanho da base', ['retângulo', 'Elipse', 'Triângulo'],
        'Ao cortar um prisma ou cilindro paralelamente à base, a secção tem sempre exatamente a mesma forma e tamanho da base (círculo).', { mode: 'mc' });
    },
    function () { // T02 垂直底面沿軸線縱切圓柱得長方形
      return H.mkQ(1, 'Ao cortar um cilindro verticalmente 【perpendicular à base】, qual é a forma da secção obtida?',
        'Retângulo (ou quadrado)', ['Círculo', 'Triângulo', 'Trapézio'],
        'Cortando perpendicularmente à base do cilindro, a secção é um retângulo com lados opostos iguais e quatro ângulos retos (ou um quadrado, se a altura for igual à corda).', { mode: 'mc' });
    },
    function () { // T03 平行底面橫切角柱（五角柱 / 六角柱）
      var p = H.pick([['Prisma triangular', 'Triângulo'], ['Prisma pentagonal', 'Pentágono'], ['Prisma hexagonal', 'Hexágono']]);
      return H.mkQ(1, 'Ao cortar um ' + p[0] + ' paralelamente à base, qual é a forma e o tamanho da secção obtida?',
        'Com o mesmo tamanho da base: ' + p[1], ['Menor que a base: ' + p[1], 'retângulo', 'Círculo'],
        'O prisma tem a mesma espessura de cima a baixo; um corte paralelo à base dá sempre uma secção congruente à base: ' + p[1] + '。', { mode: 'mc' });
    },
    function () { // T04 平行底面橫切圓錐／角錐（越近頂點越小！）
      var p = H.pick([['cone', 'Círculo'], ['Pirâmide quadrangular', 'Quadrilátero'], ['Pirâmide triangular', 'Triângulo']]);
      return H.mkQ(1, 'Ao cortar um ' + p[0] + ' paralelamente à base, qual é a forma da secção obtida e como se compara o seu tamanho com o da base?',
        'Com a mesma forma da base — ' + p[1] + ', mas com área menor que a base',
        ['Exatamente igual em tamanho à base: ' + p[1], 'Maior que a base: ' + p[1], 'retângulo'],
        'A pirâmide ou o cone estreita para cima: o corte paralelo à base mantém a mesma forma, mas quanto mais perto do vértice, menor é a secção!', { mode: 'mc' });
    },
    function () { // T05 切球體（任何角度必得圓形！）
      return H.mkQ(1, 'Cortando uma esfera maciça em linha reta de qualquer ângulo, qual é sempre a forma da secção obtida?',
        'Círculo', ['Elipse', 'Semicírculo', 'Triângulo'],
        'Qualquer secção plana de uma esfera é um círculo, sendo a maior área a do corte que passa pelo centro da esfera.', { mode: 'mc' });
    },
    function () { // T06 圓柱展開圖的組成（2 圓 + 1 長方形，附圖）
      var d = H.pick([7, 10, 14]), h = H.pick([8, 10, 12]);
      return H.mkQ(1, 'A figura mostra a planificação de um cilindro. O «comprimento» do retângulo da superfície lateral planificada é igual a quê na base do cilindro?',
        'Circunferência da base', ['Diâmetro da base', 'Raio da base', 'Altura do cilindro'],
        'Ao enrolar o retângulo lateral, o seu comprimento envolve exatamente uma volta completa da base circular, sendo por isso igual ao perímetro da base (πd).',
        { mode: 'mc', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T07 計算圓柱展開圖側面長方形的長（附圖）
      var d = H.pick([7, 10, 14, 20]), h = H.pick([8, 12, 15]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var len = H.rd(d * pi, 2);
      return H.mkQ(1, 'Como mostra a figura, o diâmetro da base do cilindro é ' + d + ' cm e a altura é ' + h + ' cm. Cortando a superfície lateral ao longo da altura e planificando-a, qual é o comprimento deste retângulo em cm? (Considere π = ' + piLbl + ')',
        H.fmt(len) + ' cm', [d + ' cm', (d * 2) + ' cm', H.fmt(H.rd(len * h, 1)) + ' cm'],
        'Comprimento do retângulo lateral = Perímetro da base = ' + d + ' × ' + piLbl + ' = ' + H.fmt(len) + ' cm。',
        { mode: 'fill', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T08 計算圓柱側面積（招紙面積，附圖）
      var d = H.pick([7, 10, 14]), h = H.pick([6, 8, 10]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var sideA = H.rd(d * pi * h, 2);
      return H.mkQ(1, 'Uma lata cilíndrica de refrigerante tem diâmetro da base de ' + d + ' cm e altura ' + h + ' cm. Um rótulo envolve toda a superfície lateral (sem sobreposição). Qual é a área do rótulo em cm²? (Considere π = ' + piLbl + ')',
        H.fmt(sideA) + ' cm²', [H.fmt(H.rd(d * pi, 2)) + ' cm²', (d * h) + ' cm²', H.fmt(H.rd(sideA * 2, 2)) + ' cm²'],
        'Área lateral = Perímetro da base × Altura = ' + d + ' × ' + piLbl + ' × ' + h + ' = ' + H.fmt(sideA) + ' cm²。',
        { mode: 'word', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T09 垂直底面經過圓錐頂點縱切得等腰三角形
      return H.mkQ(1, 'Ao cortar um cone reto verticalmente desde o vértice até ao centro da base, qual é a forma da secção obtida?',
        'Triângulo isósceles', ['Círculo', 'retângulo', 'Trapézio'],
        'Ao cortar um cone verticalmente pelo vértice, os dois lados oblíquos têm o mesmo comprimento e a base é o diâmetro, obtendo-se sempre um triângulo isósceles.', { mode: 'mc' });
    },
    function () { // T10 圓柱體的側面展開成正方形時（高 = 底面圓周）
      var d = H.pick([7, 10, 14]);
      var pi = d === 10 ? 3.14 : (22 / 7);
      var piLbl = d === 10 ? '3.14' : '22/7';
      var h = H.rd(d * pi, 2);
      return H.mkQ(1, 'O diâmetro da base de um cilindro é ' + d + ' cm. A sua superfície lateral planificada forma exatamente um 【quadrado】. Qual é a altura deste cilindro em cm? (Considere π = ' + piLbl + ')',
        H.fmt(h) + ' cm', [d + ' cm', (d / 2) + ' cm', H.fmt(H.rd(h / 2, 2)) + ' cm'],
        'A planificação lateral ser um quadrado significa «Altura = Perímetro da base» = ' + d + ' × ' + piLbl + ' = ' + H.fmt(h) + ' cm。', { mode: 'fill' });
    },
    function () { // T11 圓錐展開圖組成（1 個扇形 ＋ 1 個圓形）
      return H.mkQ(1, 'Depois de cortar e planificar um cone, por que duas figuras planas é formada a sua planificação?',
        '1 setor circular e 1 círculo', ['1 triângulo e 1 círculo', '1 retângulo e 2 círculos', '2 setores circulares'],
        'A superfície lateral curva do cone planifica-se num setor circular, e a base é um círculo.', { mode: 'mc' });
    },
    function () { // T12 識別哪些立體橫切必得相同大小截面
      return H.mkQ(1, 'Qual dos seguintes sólidos geométricos, ao ser cortado paralelamente à base a diferentes alturas, produz sempre secções 【exatamente do mesmo tamanho】?',
        'Prisma hexagonal', ['Pirâmide quadrangular', 'cone', 'Esfera'],
        'Todos os prismas e cilindros são uniformes de cima a baixo, pelo que cortes paralelos à base a qualquer altura são congruentes; nas pirâmides, cones e esferas o tamanho muda.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 斜切圓柱體得「橢圓形」（不是圓形！）
      return H.mkQ(2, 'Ao fazer um 【corte oblíquo】 num fiambre cilíndrico (sem ser paralelo à base e sem tocar nas bases), qual é a forma da secção?',
        'Elipse', ['Círculo', 'retângulo', 'Trapézio'],
        'Armadilha frequente: só um corte paralelo à base de um cilindro produz um círculo; um corte oblíquo produz sempre uma elipse!',
        { mode: 'mc', trap: 'Corte oblíquo num cilindro dá elipse (não círculo)' });
    },
    function () { // T14 切正方體可切出三角形、正方形、長方形、梯形、五邊形、六邊形，但「切不出圓形／七邊形」！
      return H.mkQ(2, 'Com um único corte plano num cubo, qual das seguintes formas de secção é 【impossível】 obter?',
        'Círculo (ou heptágono)', ['Triângulo equilátero', 'retângulo', 'Hexágono'],
        'Um cubo tem apenas 6 faces planas, pelo que um corte plano atravessa no máximo 6 faces (no máximo um hexágono), sempre com lados retos — nunca um círculo nem um heptágono!',
        { mode: 'mc', trap: 'Secção do cubo: máximo 6 lados e sempre retos' });
    },
    function () { // T15 判斷哪張長方形紙＋圓片能摺成圓柱（檢查長 ≈ πd！）
      return H.mkQ(2, 'Para montar um cilindro com uma cartolina retangular e dois círculos (sem sobreposições nem folgas), se o diâmetro de cada círculo for 10 cm, que dimensões deve ter a cartolina retangular? (Considere π = 3.14)',
        'Comprimento 31.4 cm × Largura 15 cm',
        ['Comprimento 10 cm × Largura 15 cm', 'Comprimento 20 cm × Largura 10 cm', 'Comprimento 78.5 cm × Largura 10 cm'],
        'Um lado do retângulo tem de ser exatamente igual ao perímetro do círculo: 10 × 3.14 = 31.4 cm (78.5 é a armadilha da área e 10 é a do diâmetro!).',
        { mode: 'mc', trap: 'Verificação da planificação do cilindro: comprimento = πd' });
    },
    function () { // T16 把長方體切成兩段後「表面積增加 2 個截面」！
      var w = H.pick([6, 8, 10]), h = H.pick([4, 5, 6]), L = H.pick([15, 20]);
      var inc = 2 * w * h;
      return H.mkQ(2, 'Uma fita com ' + L + ' cm de comprimento e ' + w + ' cm e altura ' + h + ' cm de comprimento é serrada transversalmente em 2 partes, perpendicularmente ao comprimento. Em quantos cm² 【aumentou】 a área total da superfície?',
        inc + ' cm²', [(w * h) + ' cm²', (L * w * 2) + ' cm²', '0 cm²'],
        'Cada corte cria «2 novas secções»! Área da secção = ' + w + ' × ' + h + ' = ' + (w * h) + ' cm², aumentando em 2 × ' + (w * h) + ' = ' + inc + ' cm² (o comprimento de ' + L + ' cm é informação distrativa desnecessária).',
        { mode: 'fill', trap: '1 corte aumenta 2 áreas de secção' });
    },
    function () { // T17 圓柱體「橫切」變 3 段（切 2 刀，增加 4 個底面！）
      var r = 7; // 底面積 = 154 cm²
      return H.mkQ(2, 'Um tronco cilíndrico com 7 cm de raio da base é serrado transversalmente em 【3 partes】 cilíndricas menores. Em quantos cm² aumentou a área total da superfície? (Considere π = 22/7)',
        '616 cm²', ['308 cm²', '462 cm²', '154 cm²'],
        'Dupla armadilha! Para dividir em 3 partes são precisos «2 cortes», e cada corte cria 2 faces circulares, num total de 4 bases extras: 4 × (22/7 × 7 × 7) = 4 × 154 = 616 cm²!',
        { mode: 'word', trap: '3 partes = 2 cortes = +4 secções' });
    },
    function () { // T18 斜切圓錐體（不過頂點且不平行底面）vs 切四角錐
      return H.mkQ(2, 'Um bolo cilíndrico tem 10 cm de raio da base e 12 cm de altura. Se for cortado verticalmente pelo centro da base, qual é a área da secção (retângulo) em cm²?',
        '240 cm²', ['120 cm²', '314 cm²', '628 cm²'],
        'Armadilha na leitura! Ao cortar pelo centro, a largura do retângulo é o «diâmetro» de 20 cm (não o raio de 10 cm!), com altura de 12 cm. Área da secção = 20 × 12 = 240 cm²!',
        { mode: 'fill', trap: 'Corte pelo centro do cilindro: largura = diâmetro (2r)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓柱展開圖求「總表面積」（側面積 ＋ 2 個圓底，附圖）
      var r = 7, d = 14, h = H.pick([6, 10, 12]);
      var side = 44 * h, tops = 154 * 2, tot = side + tops;
      return H.mkQ(3, 'Como mostra a figura, uma lata cilíndrica com tampa tem 14 cm de diâmetro da base e altura de ' + h + ' cm. Quantos cm² de folha metálica são necessários para fazer esta lata? (Considere π = 22/7)',
        tot + ' cm²', [side + ' cm²', (side + 154) + ' cm²', (tot + 154) + ' cm²'],
        'Área lateral = 14 × 22/7 × ' + h + ' = ' + side + ' cm²; as duas bases = 2 × (22/7 × 7²) = 308 cm²; área total = ' + tot + ' cm²。',
        { mode: 'word', svg: H.SVG.cylinderNet(d, h), trap: 'Área total do cilindro = Área lateral + 2 × Área da base' });
    },
    function () { // T20 無蓋圓柱形筆筒表面積（只計 1 個圓底！）
      var r = 5, d = 10, h = H.pick([10, 12, 15]);
      var side = H.rd(3.14 * d * h, 1), base = 78.5, tot = H.rd(side + base, 1);
      return H.mkQ(3, H.pick(H.NAMES) + ' Faz-se de cartolina um porta-lápis cilíndrico 【sem tampa】 com 10 cm de diâmetro da base e altura de ' + h + ' cm. Qual é a área mínima de cartolina necessária em cm²? (Considere π = 3.14)',
        H.fmt(tot) + ' cm²', [H.fmt(H.rd(side + 2 * base, 1)) + ' cm²', H.fmt(side) + ' cm²', H.fmt(H.rd(base * h, 1)) + ' cm²'],
        '«Sem tampa» conta apenas 1 base! Área lateral = 31.4 × ' + h + ' = ' + H.fmt(side) + ' cm², mais 1 base de 78.5 cm² = ' + H.fmt(tot) + ' cm²。',
        { mode: 'word', trap: 'Cilindro sem tampa soma apenas 1 área da base' });
    }
  ];

  // =========================================================================
  // 14. MATH-P6-14-ROTSYM：對稱進階與旋轉對稱（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-14-ROTSYM'] = [
    function () { // T01 正方形旋轉對稱折數（4 折）
      return H.mkQ(1, 'Ao rodar um quadrado uma volta completa (360°) em torno do centro, quantas vezes coincide com a figura original (qual é a ordem de simetria de rotação)?',
        'Ordem 4', ['Ordem 2', 'Ordem 1', 'Ordem 8'],
        'O quadrado coincide com a figura original a cada 90° de rotação: 360° ÷ 90° = simetria de rotação de ordem 4.', { mode: 'fill' });
    },
    function () { // T02 長方形（非正方形）旋轉對稱折數（2 折）與軸對稱（2 條）
      return H.mkQ(1, 'Um retângulo com comprimento e largura diferentes tem quantos eixos de simetria e que ordem de simetria de rotação?',
        '2 eixos de simetria, simetria de rotação de ordem 2',
        ['4 eixos de simetria, simetria de rotação de ordem 4', '2 eixos de simetria, simetria de rotação de ordem 4', '4 eixos de simetria, simetria de rotação de ordem 2'],
        'As diagonais de um retângulo (não quadrado) não são eixos de simetria! Tem apenas 2 eixos de simetria e coincide a cada 180°, sendo de ordem 2 na simetria de rotação.', { mode: 'mc' });
    },
    function () { // T03 正 N 邊形對稱軸與旋轉對稱折數均為 N
      var p = H.pick([['Triângulo equilátero', 3], ['Pentágono regular', 5], ['Hexágono regular', 6], ['Octógono regular', 8]]);
      return H.mkQ(1, p[0] + ' tem que ordem de simetria de rotação? Quantos eixos de simetria tem?',
        p[1] + ' ª ordem de simetria de rotação, ' + p[1] + ' eixos de simetria',
        [p[1] + ' ª ordem de simetria de rotação, ' + (p[1] * 2) + ' eixos de simetria', 'Simetria de rotação de ordem 2, ' + p[1] + ' eixos de simetria', 'Ordem 1, ' + p[1] + ' eixos de simetria'],
        'Um polígono regular de n lados tem sempre n eixos de simetria e simetria de rotação de ordem n (ângulo mínimo de rotação = 360° ÷ n).', { mode: 'mc' });
    },
    function () { // T04 最小旋轉重合角度計算（360° ÷ n）
      var n = H.pick([3, 4, 5, 6, 8]);
      var ang = 360 / n;
      return H.mkQ(1, 'Uma figura com simetria de rotação de ordem ' + n + ' , qual é o ângulo mínimo de rotação no sentido horário em torno do centro para coincidir pela primeira vez com a figura original?',
        ang + '°', [(180 / n) + '°', (ang * 2) + '°', '360°'],
        'Ângulo mínimo de coincidência = 360° ÷ ordem = 360° ÷ ' + n + ' = ' + ang + '°。', { mode: 'fill' });
    },
    function () { // T05 已知最小重合角反求折數
      var ang = H.pick([45, 60, 72, 90, 120, 180]);
      var fold = 360 / ang;
      return H.mkQ(1, 'Um cata-vento coincide exatamente consigo mesmo a cada rotação de ' + ang + ' ° no sentido horário em torno do centro. Qual é a sua ordem de simetria de rotação?',
        fold + ' ª ordem', [(180 / ang) + ' ª ordem', (fold * 2) + ' ª ordem', ang + ' ª ordem'],
        'Ordem = 360° ÷ ' + ang + '° = ' + fold + ' ª ordem.', { mode: 'fill' });
    },
    function () { // T06 菱形（非正方形）對稱性
      return H.mkQ(1, 'Relativamente a um «losango» cujos quatro ângulos não são retos, quais são as suas propriedades de simetria?',
        '2 eixos de simetria, simetria de rotação de ordem 2',
        ['4 eixos de simetria, simetria de rotação de ordem 4', '0 eixos de simetria, simetria de rotação de ordem 2', '2 eixos de simetria, sem simetria de rotação'],
        'As duas diagonais do losango são os seus 2 eixos de simetria, e coincide após rodar 180°, tendo simetria de rotação de ordem 2.', { mode: 'mc' });
    },
    function () { // T07 英文字母「既有軸對稱又有旋轉對稱」（H, I, O, X）
      var good = H.pick(['H', 'I', 'X', 'O']);
      return H.mkQ(1, 'Qual das seguintes letras maiúsculas tem 【simultaneamente】 simetria axial e simetria de rotação?',
        good, ['A', 'M', 'S'],
        'A e M têm apenas simetria axial; S tem apenas simetria de rotação de ordem 2; ' + good + ' tem simultaneamente simetria axial e simetria de rotação de ordem 2 (O tem ordem infinita).', { mode: 'mc' });
    },
    function () { // T08 英文字母「只有旋轉對稱，沒有軸對稱」（N, S, Z）
      var good = H.pick(['N', 'S', 'Z']);
      return H.mkQ(1, 'Qual das seguintes letras maiúsculas 【tem simetria de rotação, mas não tem eixo de simetria】?',
        good, ['H', 'T', 'B'],
        good + ' coincide consigo mesma ao rodar 180° (simetria de rotação de ordem 2), mas ao dobrar em qualquer direção os lados nunca coincidem (0 eixos de simetria)!', { mode: 'mc' });
    },
    function () { // T09 等腰梯形對稱性（1 條對稱軸，非旋轉對稱！）
      return H.mkQ(1, 'Sobre as propriedades de simetria de um «trapézio isósceles», qual afirmação está correta?',
        'Tem 1 eixo de simetria e não tem simetria de rotação',
        ['Tem 2 eixos de simetria e simetria de rotação de ordem 2', 'Não tem eixos de simetria e tem simetria de rotação de ordem 2', 'Tem 1 eixo de simetria e simetria de rotação de ordem 2'],
        'O trapézio isósceles coincide ao dobrar pela linha que une os pontos médios das bases (1 eixo de simetria), mas fica invertido ao rodar 180°, não tendo simetria de rotação.', { mode: 'mc' });
    },
    function () { // T10 圓形的旋轉對稱與軸對稱
      return H.mkQ(1, 'Quantos eixos de simetria tem um círculo?',
        'Infinitos', ['4', '2', '360'],
        'Qualquer reta que passe pelo centro do círculo é um eixo de simetria, existindo infinitos.', { mode: 'mc' });
    },
    function () { // T11 識別「沒有旋轉對稱」的圖形（等腰三角形 / 半圓 / 箭頭）
      var bad = H.pick(['Triângulo isósceles (não equilátero)', 'Semicírculo', 'Trapézio isósceles', 'Estrela regular de 5 pontas com uma ponta cortada']);
      return H.mkQ(1, 'Qual das seguintes figuras planas 【não】 tem simetria de rotação?',
        bad, ['Paralelogramo', 'Hexágono regular', 'retângulo'],
        bad + ' precisa de rodar 360° completos para coincidir pela primeira vez com a figura original (apenas 1 vez), pelo que por definição não tem simetria de rotação.', { mode: 'mc' });
    },
    function () { // T12 香港洋紫荊區徽（5 瓣旋轉對稱）
      return H.mkQ(1, 'O emblema da bauínia de Hong Kong é formado por 5 pétalas idênticas dispostas no sentido horário. Qual é a sua ordem de simetria de rotação e tem eixos de simetria?',
        'Simetria de rotação de ordem 5, 0 eixos de simetria',
        ['Simetria de rotação de ordem 5, 5 eixos de simetria', 'Ordem 1, 5 eixos de simetria', 'Simetria de rotação de ordem 10, 5 eixos de simetria'],
        'As 5 pétalas curvadas no mesmo sentido coincidem a cada 72° (ordem 5); como curvam todas para o mesmo lado, não coincidem ao dobrar (0 eixos de simetria)!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 平行四邊形必考陷阱（0 條對稱軸，但有 2 折旋轉對稱！）
      return H.mkQ(2, 'Um «paralelogramo» comum (com lados adjacentes diferentes e sem ângulos retos) tem respetivamente quantos eixos de simetria e que ordem de simetria de rotação?',
        '0 eixos de simetria, simetria de rotação de ordem 2',
        ['2 eixos de simetria, simetria de rotação de ordem 2', '2 eixos de simetria, sem simetria de rotação', '0 eixos de simetria, sem simetria de rotação'],
        'Armadilha clássica de geometria! O paralelogramo comum «não tem nenhum eixo de simetria» (não coincide ao dobrar), mas coincide ao rodar 180° (simetria de rotação de ordem 2)!',
        { mode: 'mc', trap: 'Paralelogramo: 0 eixos de simetria, ordem 2 de rotação' });
    },
    function () { // T14 旋轉 360° 才重合一次「不算」旋轉對稱！
      return H.mkQ(2, H.pick(H.NAMES) + ' diz: «Qualquer figura volta à posição inicial ao rodar 360°, portanto todas as figuras têm simetria de rotação.» A afirmação dela está correta?',
        'Incorreta, uma figura com simetria de rotação tem de coincidir 【pelo menos 2 vezes】 numa volta completa',
        ['Correta, todas as figuras têm pelo menos simetria de rotação de ordem 1', 'Incorreta, é preciso ter eixo de simetria para ter simetria de rotação', 'Correta, basta a área manter-se igual para ter simetria de rotação'],
        'Definição matemática: uma figura só tem simetria de rotação se coincidir com a original 【2 ou mais vezes】 ao rodar uma volta completa (360°) em torno de um ponto fixo.',
        { mode: 'mc', trap: 'Definição de simetria de rotação: >= 2 coincidências em 360°' });
    },
    function () { // T15 兩條對稱軸的圖形（長方形）切記對角線不是對稱軸！
      return H.mkQ(2, 'Ao dobrar um retângulo de 10 cm de comprimento e 6 cm de largura ao longo de uma diagonal, as duas partes coincidem totalmente? Essa diagonal é um eixo de simetria?',
        'Não coincidem totalmente; a diagonal 【não é】 eixo de simetria do retângulo',
        ['Coincidem totalmente, porque os dois triângulos são congruentes', 'Coincidem totalmente; o retângulo tem 4 eixos de simetria', 'Não coincidem, porque o retângulo não tem eixos de simetria'],
        'Embora a diagonal divida o retângulo em dois triângulos congruentes, ao dobrar os vértices não coincidem! Só as diagonais do quadrado são eixos de simetria.',
        { mode: 'mc', trap: 'Diagonal do retângulo não é eixo de simetria' });
    },
    function () { // T16 集合包容定義陷阱（正方形與長方形均屬平行四邊形！）
      return H.mkQ(2, 'Qual das seguintes afirmações sobre a classificação e simetria dos quadriláteros (ensino básico de Hong Kong) é 【correta】?',
        'Todos os quadrados são retângulos e losangos especiais, e têm simetria de rotação de ordem 4',
        ['Nenhum paralelogramo tem eixo de simetria', 'Todos os triângulos isósceles têm apenas 1 eixo de simetria', 'O retângulo não é um paralelogramo'],
        'Segundo a definição inclusiva de conjuntos (Hong Kong): o quadrado pertence aos paralelogramos (tem 4 eixos de simetria) e o triângulo equilátero pertence aos triângulos isósceles (tem 3 eixos de simetria), logo apenas a primeira afirmação está totalmente correta!',
        { mode: 'mc', trap: 'Definição inclusiva de geometria (Hong Kong)' });
    },
    function () { // T17 數字時鐘鏡像 / 倒轉讀數（2 折旋轉對稱數字 0, 1, 6/9, 8）
      var code = H.pick(['808', '181', '609', '986', '818']);
      return H.mkQ(2, 'Qual dos seguintes cartões com dígitos de relógio digital continua a ler-se exatamente igual ao ser rodado 180° (simetria de rotação de ordem 2)?',
        code, ['828', '151', '639'],
        '0, 1 e 8 não mudam ao rodar 180°, e 6 e 9 trocam entre si; por isso, ' + code + ' continua a ler-se, após rodar 180°, como ' + code + '!',
        { mode: 'mc', trap: 'Dígitos com simetria de rotação de 180°' });
    },
    function () { // T18 風車／車輪塗色破壞對稱（本來 4 折，塗紅 1 格變不對稱或 2 折！）
      return H.mkQ(2, 'Num quadrado branco com 4 quadrículas (originalmente com simetria de rotação de ordem 4), pintam-se de preto 2 quadrículas opostas diagonalmente e deixam-se as outras 2 brancas. Qual passa a ser a ordem de simetria de rotação?',
        'Ordem 2', ['Ordem 4', 'Sem simetria de rotação', 'Ordem 3'],
        'Ao pintar de preto 2 quadrículas opostas, uma rotação de 90° troca o preto e o branco sem coincidir; só coincide ao rodar 180°, passando da ordem 4 para a ordem 2!',
        { mode: 'mc', trap: 'Alterar a ordem de simetria rotacional pintando' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 組合圖案最小公倍／公因折數（內層 4 折 + 外層 6 折 -> gcd(4,6) = 2 折！）
      return H.mkQ(3, 'O interior de um emblema é um quadrado (simetria rotacional de ordem 4) e o exterior é um hexágono regular concêntrico (simetria rotacional de ordem 6). Qual é a ordem de simetria rotacional do emblema completo?',
        'Ordem 2', ['Ordem 4', 'Ordem 6', 'Ordem 12'],
        'Para que todo o padrão coincida simultaneamente nas camadas interior e exterior, a ordem é o máximo divisor comum MDC(4, 6) = ordem 2 (coincide a cada rotação de 180°)!',
        { mode: 'mc', trap: 'Ordem de padrão concêntrico duplo = MDC' });
    },
    function () { // T20 補最少格子使其成為 2 折旋轉對稱（空間推理）
      return H.mkQ(3, 'Numa grelha 3×3, já estão pintados de preto 2 quadrados: o canto superior esquerdo (linha 1, coluna 1) e o superior central (linha 1, coluna 2). Qual é o número mínimo de quadrados que faltam pintar de preto para que toda a grelha forme um padrão com «simetria rotacional de ordem 2»?',
        '2 quadrados (canto inferior direito e inferior central)', ['1 quadrado (quadrado central)', '3 quadrados', '4 quadrados'],
        'Na simetria rotacional de ordem 2, o quadrado correspondente a 180° em relação ao centro (2,2) de cada quadrado preto também tem de ser pintado: (1,1)→(3,3), (1,2)→(3,2). Faltam pintar no mínimo 2 quadrados!',
        { mode: 'mc', trap: 'Pares de simetria central numa grelha 3×3' });
    }
  ];

  // =========================================================================
  // 15. MATH-P6-15-AVERAGE：平均數（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-15-AVERAGE'] = [
    function () { // T01 基本 4 個數求平均數
      var avg = H.ri(72, 92);
      var a = avg - 4, b = avg + 6, c = avg - 2, d = avg;
      return H.mkQ(1, H.pick(H.NAMES) + ' As notas de quatro minitestes de matemática foram ' + a + ' pontos, ' + b + ' pontos, ' + c + ' pontos e ' + d + ' pontos. Qual é a média dele?',
        avg + ' min', [(avg + 2) + ' min', (avg - 2) + ' min', (a + b + c + d) + ' min'],
        'Média = Soma ÷ Quantidade = (' + a + ' + ' + b + ' + ' + c + ' + ' + d + ') ÷ 4 = ' + avg + ' min.', { mode: 'fill' });
    },
    function () { // T02 5 個數求平均數（小數結果）
      var base = H.ri(14, 30);
      var arr = [base, base + 2, base - 1, base + 3, base - 1]; // sum = 5*base + 3 -> avg = base + 0.6
      var ans = H.rd(arr.reduce(function (s, x) { return s + x; }, 0) / 5, 1);
      return H.mkQ(1, 'De segunda a sexta-feira, uma livraria vendeu, respetivamente, ' + arr.join(', ') + ' revistas infantis. Qual foi a média diária de revistas vendidas nestes cinco dias?',
        H.fmt(ans) + ' livros', [base + ' livros', H.fmt(ans + 1) + ' livros', String(arr.reduce(function (s, x) { return s + x; }, 0)) + ' livros'],
        'Soma ' + arr.reduce(function (s, x) { return s + x; }, 0) + ' ÷ 5 = ' + H.fmt(ans) + ' livros.', { mode: 'fill' });
    },
    function () { // T03 已知平均數和項數求總和
      var n = H.ri(4, 7), avg = H.ri(65, 88), tot = n * avg;
      return H.mkQ(1, n + ' alunos têm um peso médio de ' + avg + ' kg (ou nota média de ' + avg + ' pontos). Qual é a soma destes ' + n + ' alunos?',
        String(tot), [String(tot + avg), String(Math.round(avg / n)), String(tot - avg)],
        'Soma = Média × Quantidade = ' + avg + ' × ' + n + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T04 已知平均數逆求其中 1 個未知項（4 項）
      var avg = H.ri(78, 90);
      var s1 = avg - 5, s2 = avg + 3, s3 = avg - 4;
      var s4 = avg * 4 - s1 - s2 - s3;
      return H.mkQ(1, H.pick(H.NAMES) + ' A média dos testes das quatro disciplinas (Chinês, Inglês, Matemática e Estudos Gerais) é ' + avg + ' pontos. Sabendo que obteve em Chinês ' + s1 + ' pontos, em Inglês ' + s2 + ' pontos e em Estudos Gerais ' + s3 + ' pontos, quantos pontos obteve em Matemática?',
        s4 + ' min', [(s4 - 4) + ' min', (s4 + 4) + ' min', avg + ' min'],
        'Total das 4 disciplinas = ' + avg + ' × 4 = ' + (avg * 4) + ' pontos; Matemática = ' + (avg * 4) + ' − ' + s1 + ' − ' + s2 + ' − ' + s3 + ' = ' + s4 + ' min.', { mode: 'word' });
    },
    function () { // T05 已知前 3 次平均，求第 4 次要考幾分才能達目標平均
      var curAvg = H.ri(76, 84), targetAvg = curAvg + 3;
      var need = targetAvg * 4 - curAvg * 3;
      return H.mkQ(1, H.pick(H.NAMES) + ' A média dos primeiros 3 ditados é ' + curAvg + ' pontos. Ele quer aumentar a média total dos 4 ditados para ' + targetAvg + ' pontos. Quantos pontos tem de obter no 4.º ditado?',
        need + ' min', [(targetAvg + 3) + ' min', (need - 3) + ' min', (targetAvg * 2 - curAvg) + ' min'],
        'Total pretendido nos 4 ditados = ' + targetAvg + ' × 4 = ' + (targetAvg * 4) + '; no 4.º ditado precisa de obter ' + (targetAvg * 4) + ' − ' + (curAvg * 3) + ' = ' + need + ' min.', { mode: 'word' });
    },
    function () { // T06 合併兩組求整體加權平均數
      var n1 = 3, a1 = 80, n2 = 2, a2 = 90;
      var ans = (n1 * a1 + n2 * a2) / (n1 + n2); // 84
      return H.mkQ(1, 'Os 3 alunos do grupo A doaram em média 80 € e os 2 alunos do grupo B doaram em média 90 €. Qual é a média doada por cada um destes 5 alunos no total?',
        ans + ' $', ['85 €', '82 €', '86 €'],
        'Doação total = 3 × 80 + 2 × 90 = 420 €; média global = 420 ÷ 5 = 84 € (nunca calcular (80+90)÷2 = 85 €!).', { mode: 'mc' });
    },
    function () { // T07 平均數範圍性質判斷（必介乎最大與最小之間）
      return H.mkQ(1, 'As alturas de cinco alunos situam-se entre 138 cm e 156 cm. Qual dos seguintes valores 【pode ser】 a altura média deles?',
        '147 cm', ['135 cm', '158 cm', 'Abaixo de 138 cm'],
        'A média situa-se sempre entre o valor mínimo e o valor máximo desse conjunto de dados (entre 138 cm e 156 cm).', { mode: 'mc' });
    },
    function () { // T08 表格／星期平均消費（隱藏數量：一星期 = 7 天）
      var tot = H.pick([140, 175, 210, 245, 280]);
      var avg = tot / 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' Durante 【uma semana】 gastou-se em transportes um total de ' + tot + ' €. Qual foi o gasto médio diário em transportes?',
        avg + ' $', [H.fmt(H.rd(tot / 5, 1)) + ' $', (avg + 5) + ' $', (avg - 5) + ' $'],
        'Quantidade oculta «uma semana = 7 dias»: ' + tot + ' ÷ 7 = ' + avg + ' € (não dividir por 5 dias por engano).', { mode: 'fill' });
    },
    function () { // T09 加入一個新數後的平均數
      var n = 4, avg = H.ri(18, 28), add = avg + 5 * 2;
      var newAvg = (n * avg + add) / (n + 1);
      return H.mkQ(1, 'A média de 4 números é ' + avg + '. Ao acrescentar mais um número ' + add + ' , qual é a nova média destes 5 números?',
        H.fmt(newAvg), [H.fmt((avg + add) / 2), H.fmt(avg + 1), H.fmt(newAvg + 2)],
        'Nova soma = ' + avg + ' × 4 + ' + add + ' = ' + (n * avg + add) + '; nova média = ÷ 5 = ' + H.fmt(newAvg) + '。', { mode: 'fill' });
    },
    function () { // T10 移走一個最高分後的平均數
      var n = 5, avg = 82, top = 98;
      var newAvg = (n * avg - top) / (n - 1); // (410-98)/4 = 78
      return H.mkQ(1, 'A média atribuída por 5 jurados a uma atuação foi de 82 pontos. Se for eliminada a nota mais alta de 98 pontos, qual é a média dos restantes 4 jurados?',
        newAvg + ' min', ['80 pontos', '79 pontos', '86 pontos'],
        'Soma dos 5 jurados: 410 − 98 = 312 pontos; média dos restantes 4 = 312 ÷ 4 = 78 pontos.', { mode: 'fill' });
    },
    function () { // T11 移多補少思維（概念選擇）
      var a = H.ri(14, 24), b = a + 8;
      return H.mkQ(1, 'O cesto A tem ' + b + ' maçãs e o cesto B tem ' + a + ' maçãs. Quantas maçãs se devem passar do cesto A para o cesto B para que ambos os cestos fiquem exatamente com a mesma quantidade (igual à média)?',
        '4 números', ['8', '2 moedas', '6 números'],
        'A diferença é de 8 maçãs; passando metade da diferença (8 ÷ 2 = 4 maçãs), ambos os cestos ficam com ' + (a + 4) + ' frutas!', { mode: 'mc' });
    },
    function () { // T12 小數平均數（重量／升）
      var a = 1.4, b = 1.8, c = 2.2;
      return H.mkQ(1, 'As capacidades de três garrafas de sumo são 1.4 L, 1.8 L e 2.2 L. Qual é a capacidade média de cada garrafa de sumo em litros?',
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
      return H.mkQ(2, H.pick(H.NAMES) + ' O registo de saltos à corda de segunda a quinta-feira foi: ' + n1 + ' vezes, 0 vezes (descanso), ' + n2 + ' vezes, ' + n3 + ' vezes. Qual foi a média diária de saltos à corda nestes 【quatro dias】?',
        ans + ' vezes', [wrong + ' vezes', (ans + 4) + ' vezes', sum + ' vezes'],
        'Armadilha clássica de exame! «0» é um dado válido, portanto o denominador tem de dividir por 4 (quatro dias) e não por 3! (' + n1 + ' + 0 + ' + n2 + ' + ' + n3 + ') ÷ 4 = ' + ans + ' vezes.',
        { mode: 'mc', trap: 'Média com «0» tem de ser incluída no denominador' });
    },
    function () { // T14 「缺席不計」vs「0 分計入」對比辨析！
      var a = 80, b = 86, c = 92; // 3 人平均 86（缺席 1 人不計）
      return H.mkQ(2, 'Num grupo de 4 alunos inscritos num teste, 1 faltou por doença 【não participou】 e as notas dos restantes 3 foram 80, 86 e 92 pontos. Qual foi a média dos alunos que participaram no teste?',
        '86 pontos', ['64.5 pontos', '84 pontos', '88 pontos'],
        'Quem faltou por doença não entra no denominador! Divide-se apenas pelos 3 que participaram: (80 + 86 + 92) ÷ 3 = 86 pontos (distinguir «0 pontos» de «ausente sem dados»).',
        { mode: 'mc', trap: 'Distinguir «ausente sem dados» de «0 pontos»' });
    },
    function () { // T15 兩組人數不等的加權平均陷阱（不可直接平均兩個平均數！）
      var boys = 20, bAvg = 75, girls = 30, gAvg = 85;
      var ans = (boys * bAvg + girls * gAvg) / (boys + girls); // (1500+2550)/50 = 81
      return H.mkQ(2, 'No 6.º ano há 20 rapazes (média de matemática 75 pontos) e 30 raparigas (média de matemática 85 pontos). Qual é a média de matemática de todo o ano?',
        ans + ' min', ['80 pontos', '82 pontos', '79 pontos'],
        'Com quantidades diferentes nunca se pode fazer (75+85)÷2 = 80! Soma total = 20×75 + 30×85 = 4050 pontos; média global = 4050 ÷ 50 = 81 pontos.',
        { mode: 'word', trap: 'Na média ponderada não se pode calcular diretamente o valor intermédio das duas médias' });
    },
    function () { // T16 隱藏人數（「主角和 3 位朋友」共 4 人！）
      var nm = H.pick(H.NAMES), avg = H.ri(36, 52), sum = avg * 4;
      return H.mkQ(2, nm + ' e 3 amigos juntaram ' + sum + ' € para comprar um presente de aniversário. Quanto tem de pagar cada pessoa em média?',
        avg + ' $', [H.fmt(H.rd(sum / 3, 1)) + ' $', (avg - 4) + ' $', (avg + 6) + ' $'],
        'Armadilha do número oculto de pessoas: ' + nm + ' e 3 amigos são 4 pessoas no total! Média por pessoa = ' + sum + ' ÷ 4 = ' + avg + ' € (não dividir por 3 por engano).',
        { mode: 'fill', trap: 'Número oculto de pessoas: protagonista e N amigos = N+1 pessoas' });
    },
    function () { // T17 抄錯一個數後的正確平均數（差值 ÷ 項數）
      var n = 5, wrongAvg = 78, diff = 15; // 89 誤抄成 74（少計了 15）-> 正確平均 78 + 15/5 = 81
      return H.mkQ(2, 'O professor calculou a média de 5 alunos e obteve 78 pontos. Ao rever, descobriu que tinha copiado por engano 89 pontos de um aluno como 74 pontos. Depois de corrigido, qual é a média correta destes 5 alunos?',
        '81 pontos', ['75 pontos', '93 pontos', '80 pontos'],
        'Faltaram 89 − 74 = 15 pontos; dividindo pelos 5 alunos, cada um recebe mais 15 ÷ 5 = 3 pontos; média correta = 78 + 3 = 81 pontos!',
        { mode: 'word', trap: 'Corrigir a média após erro de cópia nos dados' });
    },
    function () { // T18 未知數同時出現在平均數算式中（含兩個相等未知數）
      var avg = 24, a = 18, b = 22; // 4 個數平均 24 -> 總和 96 -> 餘下兩相同數各 (96-40)/2 = 28
      return H.mkQ(2, 'A média de quatro números é 24. Sabendo que dois deles são 18 e 22 e que os outros dois números são iguais, qual é o valor de cada um desses dois números iguais?',
        '28', ['56', '24', '26'],
        'Soma dos quatro números = 24 × 4 = 96; soma dos dois restantes = 96 − 18 − 22 = 56; cada número = 56 ÷ 2 = 28.',
        { mode: 'fill', trap: 'Determinar duas incógnitas iguais a partir da média' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 比賽「去掉 1 個最高分和 1 個最低分」反推餘下平均
      var scores = [94, 88, 86, 84, 72];
      var trimAvg = (88 + 86 + 84) / 3; // 86
      return H.mkQ(3, 'Num concurso de declamação há 5 jurados, cujas pontuações foram 94, 88, 86, 84 e 72 pontos. Segundo o regulamento, retiram-se a nota mais alta e a nota mais baixa antes de calcular a média final. Qual é a pontuação final do concorrente?',
        trimAvg + ' min', ['84.8 pontos', '85 pontos', '87 pontos'],
        'Retirando a mais alta (94) e a mais baixa (72), restam 3 pontuações: (88 + 86 + 84) ÷ 3 = 86 pontos (atenção: o denominador passa a ser 3).',
        { mode: 'word', trap: 'Ao retirar os dois extremos o denominador diminui em 2' });
    },
    function () { // T20 兩組重疊一項（前 3 數平均 + 後 3 數平均 − 5 數總和 ＝ 中間第 3 數！）
      // 5 數：10, 14, 18, 22, 26 -> 全平均 18(總90)；前3平均14(總42)；後3平均22(總66)；42+66-90 = 18!
      var mid = H.pick([16, 18, 20, 24]);
      var tot5 = mid * 5, sumF3 = (mid - 4) * 3, sumL3 = (mid + 4) * 3;
      return H.mkQ(3, 'A média de 5 números é ' + mid + ', a média dos 3 primeiros números é ' + (mid - 4) + ' e a média dos 3 últimos números é ' + (mid + 4) + '. Qual é o número do meio (o 3.º número)?',
        String(mid), [String(mid - 4), String(mid + 4), String(mid * 2)],
        'Questão avançada: soma dos 3 primeiros (' + sumF3 + ') + soma dos 3 últimos (' + sumL3 + ') contou o número do meio uma vez a mais! Número do meio = ' + sumF3 + ' + ' + sumL3 + ' − ' + tot5 + ' = ' + mid + '。',
        { mode: 'word', trap: 'Cálculo inverso do termo sobreposto (soma dos 3 primeiros + soma dos 3 últimos − soma dos 5)' });
    }
  ];

  // =========================================================================
  // 16. MATH-P6-16-LINEDESC：折線圖（20 種題型，全附動態 SVG 折線圖！）
  // =========================================================================
  B.P6['MATH-P6-16-LINEDESC'] = [
    function () { // T01 讀出最高值與月份
      var labs = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio'];
      var vals = [20, 35, 30, 50, 40];
      return H.mkQ(1, 'De acordo com o gráfico de linhas abaixo, qual foi o mês com 【maior】 volume de vendas? Quantas unidades foram vendidas?',
        'Abril, 50 unidades', ['Maio, 40 unidades', 'Fevereiro, 35 unidades', 'Abril, 45 unidades'],
        'O ponto mais alto do gráfico de linhas situa-se em abril, correspondendo no eixo vertical a 50 unidades.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Vendas (unidades)', 60, 10) });
    },
    function () { // T02 讀出最低值
      var labs = ['segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira'];
      var vals = [26, 22, 18, 24, 28];
      return H.mkQ(1, 'O gráfico de linhas abaixo regista a temperatura de cinco dias de uma semana. Em que dia a temperatura foi 【mais baixa】?',
        'Quarta-feira (18°C)', ['Terça-feira (22°C)', 'Quinta-feira (24°C)', 'Sexta-feira (28°C)'],
        'O ponto mais baixo está na quarta-feira, com temperatura de 18°C.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Temperatura (°C)', 32, 8) });
    },
    function () { // T03 求兩點相差（增幅）
      var labs = ['Março', 'Abril', 'Maio', 'Junho', 'Julho'];
      var v1 = H.pick([15, 20]), v2 = v1 + H.pick([20, 25, 30]);
      var vals = [v1, v1 + 10, v1 + 5, v2, v2 - 5];
      return H.mkQ(1, 'De acordo com o gráfico de linhas abaixo, quantos livros foram requisitados 【a mais】 em junho do que em março?',
        (v2 - v1) + ' livros', [v2 + ' livros', (v2 + v1) + ' livros', (v2 - v1 - 5) + ' livros'],
        'Junho: ' + v2 + ' livros − Março: ' + v1 + ' livros = a mais ' + (v2 - v1) + ' livros.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Livros requisitados (unidades)', 60, 15) });
    },
    function () { // T04 找出「升幅最大（最陡峭上升）」的時段
      var labs = ['9h', '10h', '11h', '12h', '13h'];
      var vals = [10, 15, 45, 50, 40];
      return H.mkQ(1, 'De acordo com o gráfico de linhas abaixo sobre o fluxo de pessoas num centro comercial, em que período o fluxo 【subiu mais depressa】 (segmento mais inclinado)?',
        'Das 10h às 11h', ['Das 9h às 10h', 'Das 11h às 12h', 'Das 12h às 13h'],
        'Das 10h às 11h subiu rapidamente de 15 para 45 (aumento de 30); o segmento de reta é o mais inclinado!',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Pessoas (centenas)', 60, 15) });
    },
    function () { // T05 找出「跌幅最大」的時段
      var labs = ['Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro'];
      var vals = [55, 50, 20, 25, 15];
      return H.mkQ(1, 'De acordo com o gráfico de linhas das vendas de gelados abaixo, entre que dois meses consecutivos as vendas 【desceram mais】?',
        'De agosto a setembro', ['De julho a agosto', 'De setembro a outubro', 'De outubro a novembro'],
        'De agosto a setembro caiu de 50 para 20 (descida de 30), a maior queda.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Vendas (caixas)', 60, 15) });
    },
    function () { // T06 讀出「保持不變（水平線段）」的時段
      var labs = ['Semana 1', 'Semana 2', 'Semana 3', 'Semana 4', 'Semana 5'];
      var vals = [20, 30, 30, 45, 50];
      return H.mkQ(1, 'De acordo com o gráfico de linhas da altura da planta abaixo, em que período a altura da planta 【permaneceu constante】?',
        'Da Semana 2 à Semana 3', ['Da Semana 1 à Semana 2', 'Da Semana 3 à Semana 4', 'Da Semana 4 à Semana 5'],
        'O segmento horizontal no gráfico de linhas indica que o valor não mudou (tanto na Semana 2 como na Semana 3 foi de 30 cm).',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Altura (cm)', 60, 15) });
    },
    function () { // T07 求五個月總和
      var labs = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio'];
      var vals = [10, 20, 15, 25, 30];
      return H.mkQ(1, 'De acordo com o gráfico de linhas abaixo, quantos guarda-chuvas foram vendidos no total de janeiro a maio?',
        '100 guarda-chuvas', ['90 guarda-chuvas', '110 guarda-chuvas', '20 guarda-chuvas'],
        'Total = 10 + 20 + 15 + 25 + 30 = 100 guarda-chuvas.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Vendas (unidades)', 40, 10) });
    },
    function () { // T08 結合折線圖求 5 個月平均數
      var labs = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio'];
      var vals = [12, 18, 20, 24, 26]; // sum 100, avg 20
      return H.mkQ(1, 'De acordo com o gráfico de linhas abaixo, qual é a média mensal de vendas nestes 5 meses?',
        '20 unidades', ['100 unidades', '22 unidades', '18 unidades'],
        'Soma: 12 + 18 + 20 + 24 + 26 = 100 unidades; Média = 100 ÷ 5 = 20 unidades.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Vendas (unidades)', 32, 8) });
    },
    function () { // T09 整體趨勢描述（上升 / 下降 / 先升後降）
      var labs = ['2021', '2022', '2023', '2024', '2025'];
      var vals = [15, 25, 35, 42, 55];
      return H.mkQ(1, 'Observando o gráfico de linhas dos empréstimos de livros digitais abaixo, qual é a tendência geral de 2021 a 2025?',
        'Subida contínua', ['Descida contínua', 'Sobe primeiro e depois desce', 'Mantém-se constante'],
        'Os valores aumentam de ano para ano (15→25→35→42→55), mostrando uma clara tendência de subida contínua.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Empréstimos (milhares)', 60, 15) });
    },
    function () { // T10 折線圖的中間值估計（線性內插！）
      var labs = ['8h', '10h', '12h', '14h'];
      var vals = [20, 30, 34, 28];
      return H.mkQ(1, 'De acordo com o gráfico de linhas da temperatura abaixo, estima a temperatura aproximada às «9h» (exatamente a meio entre as 8h e as 10h), em °C.',
        '25°C', ['20°C', '30°C', '22°C'],
        'Às 8h era 20°C e às 10h era 30°C; no ponto médio do segmento (9h), estima-se (20 + 30) ÷ 2 = 25°C.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Temperatura (°C)', 40, 10) });
    },
    function () { // T11 最高與最低相差（極差）
      var labs = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex'];
      var vals = [18, 42, 30, 54, 36];
      return H.mkQ(1, 'De acordo com o gráfico de linhas abaixo, qual é a diferença entre o registo mais alto e o mais baixo nestes cinco dias?',
        '36', ['54', '18', '24'],
        'Máximo 54 − Mínimo 18 = Diferença de 36.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Número de pessoas', 60, 15) });
    },
    function () { // T12 判斷折線圖的適用用途
      return H.mkQ(1, 'Para que tipo de dados estatísticos é mais adequado um gráfico de linhas?',
        'Tendência de variação dos dados ao longo do tempo',
        ['Percentagem de cada parte em relação ao todo', 'Comparação dos tipos de fruta preferidos por diferentes turmas', 'Comparação do número de rapazes e raparigas na escola'],
        'A principal vantagem do gráfico de linhas é mostrar claramente subidas, descidas e a velocidade de variação (inclinação) ao longo de um tempo contínuo.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 結合百分率計算（某月比上月增加了百分之幾！）
      var labs = ['Janeiro', 'Fevereiro', 'Março', 'Abril'];
      var vals = [40, 50, 45, 60];
      return H.mkQ(2, 'De acordo com o gráfico de linhas abaixo, em 【quantos por cento aumentaram】 as vendas de fevereiro em comparação com janeiro?',
        '25%', ['10%', '20%', '125%'],
        'Percentagem de aumento = (50 − 40) ÷ 40 × 100% = 25% (não respondas 10% por ter aumentado 10 unidades, nem uses 50 como denominador!).',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Vendas (unidades)', 60, 15), trap: 'Gráfico de linhas + percentagem de aumento (valor inicial como denominador)' });
    },
    function () { // T14 縱軸單位是「（千人）」忘記乘 1000！（香港考卷最陰險陷阱！）
      var labs = ['Março', 'Abril', 'Maio', 'Junho'];
      var vals = [12, 18, 25, 20];
      return H.mkQ(2, 'Observa o gráfico de linhas do número de visitantes da exposição abaixo (atenção: a unidade do eixo vertical é «milhares de pessoas»). Quantas pessoas visitaram em maio?',
        '25000 pessoas', ['25 pessoas', '2500 pessoas', '250 pessoas'],
        'O título do eixo vertical indica «(milhares de pessoas)», logo o valor 25 representa 25 × 1000 = 25000 pessoas! Ignorar a unidade entre parênteses faz perder pontos.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Visitantes (milhares)', 30, 10), trap: 'Armadilha da escala do eixo vertical «(milhares)»' });
    },
    function () { // T15 問「由 3 月至 6 月淨上升」vs「最高點」混淆
      var labs = ['Março', 'Abril', 'Maio', 'Junho'];
      var vals = [20, 45, 50, 35];
      return H.mkQ(2, 'De acordo com o gráfico de linhas abaixo, qual foi o aumento líquido de vendas em junho comparado com março?',
        '15 unidades', ['30 unidades', '35 unidades', '50 unidades'],
        'O enunciado compara apenas junho (35) com março (20): 35 − 20 = 15 unidades (o pico de 50 em maio é um distrator).',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Vendas (unidades)', 60, 15), trap: 'Ignorar extremos intermédios e comparar apenas os dois meses pedidos' });
    },
    function () { // T16 估計折線圖「某兩個數值之間首次超過 X 的時間」
      var labs = ['10h', '11h', '12h', '13h'];
      var vals = [20, 30, 50, 40];
      return H.mkQ(2, 'De acordo com o gráfico de linhas abaixo, a temperatura da água sobe uniformemente de 30°C às 11h para 50°C às 12h. A que horas atinge aproximadamente os 40°C?',
        '11h30', ['11h15', '11h45', '12h30'],
        '40°C fica exatamente a meio entre 30°C e 50°C, correspondendo exatamente ao meio entre as 11h e as 12h = 11h30.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Temp. da água (°C)', 60, 15), trap: 'Determinar a hora no eixo horizontal a partir do valor médio vertical' });
    },
    function () { // T17 橫軸不是連續時間卻畫折線圖（辨錯題！）
      return H.mkQ(2, H.pick(H.NAMES) + ' Ao representar as vendas de quatro frutas («Maçã, Laranja, Banana, Melancia») num gráfico de linhas, a professora disse que não é adequado. Porquê?',
        'As frutas são categorias independentes e não uma variação contínua no tempo; deve usar-se um gráfico de barras',
        ['As vendas de fruta não podem ser representadas por números', 'Um gráfico de linhas só pode mostrar 3 itens', 'É obrigatório usar um gráfico circular para mostrar vendas'],
        'O gráfico de linhas só é adequado para dados contínuos com ordem sequencial (como anos, meses, horas); para comparar categorias independentes deve usar-se um gráfico de barras.',
        { mode: 'mc', trap: 'Não usar gráfico de linhas para dados categóricos' });
    },
    function () { // T18 折線圖求「佔五個月總銷量的百分之幾」
      var labs = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio'];
      var vals = [15, 25, 20, 10, 30]; // sum 100
      return H.mkQ(2, 'De acordo com o gráfico de linhas abaixo, que percentagem das 【vendas totais】 destes cinco meses representam as vendas de fevereiro?',
        '25%', ['20%', '30%', '15%'],
        'Total dos cinco meses = 15 + 25 + 20 + 10 + 30 = 100 unidades; fevereiro representa 25 ÷ 100 × 100% = 25%.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Vendas (unidades)', 40, 10), trap: 'Gráfico de linhas + percentagem em relação ao total' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 折線圖＋預測下一月（依穩定升幅推算）
      var labs = ['Janeiro', 'Fevereiro', 'Março', 'Abril'];
      var vals = [16, 24, 32, 40];
      return H.mkQ(3, 'O gráfico de linhas abaixo mostra as vendas de sacos ecológicos nos primeiros 4 meses de uma loja. Se continuar a crescer ao mesmo ritmo mensal, quantos sacos serão vendidos em junho?',
        '56 sacos', ['48 sacos', '50 sacos', '64 sacos'],
        'Aumenta sempre 8 por mês! Atenção que a pergunta salta para 【junho】 (e não maio, que é 48): maio = 48 → junho = 48 + 8 = 56!',
        { mode: 'word', svg: H.SVG.lineGraph(labs, vals, 'Vendas (unid.)', 48, 12), trap: 'Previsão com salto de mês (pede junho, não maio)' });
    },
    function () { // T20 折線圖＋已知全年/六個月平均反推缺漏月份
      var labs = ['Janeiro', 'Fevereiro', 'Março', 'Abril'];
      var vals = [30, 40, 35, 45]; // 4月總150；若5個月平均38 -> 總190 -> 5月 = 40
      return H.mkQ(3, 'O gráfico de linhas abaixo regista as poupanças de janeiro a abril (em $). Se a 【poupança média dos 5 meses】 de janeiro a maio for $38, quanto deve poupar em maio?',
        '$40', ['$38', '$45', '$35'],
        'Total dos 5 meses = 38 × 5 = $190; primeiros 4 meses = 30 + 40 + 35 + 45 = $150; maio = 190 − 150 = $40.',
        { mode: 'word', svg: H.SVG.lineGraph(labs, vals, 'Poupança ($)', 50, 10), trap: 'Gráfico de linhas e média (cálculo inverso)' });
    }
  ];

  // =========================================================================
  // 17. MATH-P6-17-PIECHART：圓形圖（20 種題型，附精確動態 SVG 圓形圖！）
  // =========================================================================
  B.P6['MATH-P6-17-PIECHART'] = [
    function () { // T01 圓形圖求缺少的百分率（100% − 其餘，附圖）
      var a = 35, b = 25, c = 15, x = 100 - a - b - c; // 25%
      return H.mkQ(1, 'O gráfico circular abaixo mostra os desportos preferidos dos alunos do 6.º ano. Que percentagem dos alunos prefere «Badminton»?',
        x + '%', ['20%', '30%', '75%'],
        'O gráfico circular completo representa 100%: Badminton = 100% − 35% − 25% − 15% = 25%.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'Bola de futebol', val: a, txt: a + '%' }, { name: 'Bola de basquete', val: b, txt: b + '%' }, { name: 'Natação', val: c, txt: c + '%' }, { name: 'Badminton', val: x, txt: '?%' }]) });
    },
    function () { // T02 已知總人數求某扇形人數（附圖）
      var tot = H.pick([200, 300, 400]);
      var p1 = 40, p2 = 25, p3 = 20, p4 = 15;
      var ans = (tot * p2) / 100;
      return H.mkQ(1, 'O gráfico circular abaixo mostra o meio de transporte escolar de ' + tot + ' alunos. Quantos alunos vão de «Autocarro»?',
        ans + ' pessoas', [(tot * p1 / 100) + ' pessoas', p2 + ' pessoas', (ans + 20) + ' pessoas'],
        'Autocarro representa 25%: ' + tot + ' × 25% = ' + ans + ' alunos.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'A pé', val: p1, txt: '40%' }, { name: 'Autocarro', val: p2, txt: '25%' }, { name: 'Metro', val: p3, txt: '20%' }, { name: 'Autocarro escolar', val: p4, txt: '15%' }]) });
    },
    function () { // T03 百分率化圓心角度數（360° × pct%）
      var pct = H.pick([10, 15, 20, 25, 30, 35, 40]);
      var deg = Math.round(360 * pct / 100);
      return H.mkQ(1, 'Num gráfico circular, qual é o ângulo ao centro de um setor que representa ' + pct + '% do total?',
        deg + '°', [(180 * pct / 100) + '°', pct + '°', (360 - deg) + '°'],
        'Ângulo ao centro = 360° × ' + pct + '% = ' + deg + '°。', { mode: 'fill' });
    },
    function () { // T04 圓心角度數化百分率（deg ÷ 360° × 100%）
      var pair = H.pick([[36, 10], [54, 15], [72, 20], [90, 25], [108, 30], [144, 40], [180, 50]]);
      return H.mkQ(1, 'Num gráfico circular, um setor tem um ângulo ao centro de ' + pair[0] + ' °. Que percentagem do total representa este item?',
        pair[1] + '%', [pair[0] + '%', (100 - pair[1]) + '%', (pair[1] * 2) + '%'],
        pair[0] + '° ÷ 360° × 100% = ' + pair[1] + '%。', { mode: 'fill' });
    },
    function () { // T05 圓心角形式圓形圖求未知角（360° − 其餘，附圖）
      var a = 120, b = 90, c = 60, x = 360 - a - b - c; // 90°
      return H.mkQ(1, 'O gráfico circular abaixo mostra a distribuição dos livros da biblioteca através dos ângulos ao centro. Qual é o ângulo ao centro do setor de «Banda Desenhada»?',
        x + '°', ['60°', '120°', '100°'],
        'A soma dos ângulos ao centro é 360°: 360° − 120° − 90° − 60° = 90°.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'Contos', val: a, txt: '120°' }, { name: 'Ciência', val: b, txt: '90°' }, { name: 'História', val: c, txt: '60°' }, { name: 'Banda Desenhada', val: x, txt: '?°' }]) });
    },
    function () { // T06 已知某扇形為直角（90° = 25% = 1/4）求數量
      var tot = H.pick([80, 120, 160, 240, 320]);
      var ans = tot / 4;
      return H.mkQ(1, 'Num gráfico circular que mostra as atividades extracurriculares de ' + tot + ' alunos, o setor de «Pintura» tem um ângulo reto (90°). Quantos alunos frequentam Pintura?',
        ans + ' pessoas', [(tot / 2) + ' pessoas', '90 alunos', (ans + 10) + ' pessoas'],
        '90° ÷ 360° = 1/4 (25%), logo são ' + tot + ' × 1/4 = ' + ans + ' alunos.', { mode: 'fill' });
    },
    function () { // T07 兩項目相差人數（附圖）
      var tot = H.pick([200, 400]);
      var diff = (tot * (45 - 20)) / 100;
      return H.mkQ(1, 'O gráfico circular abaixo regista as bebidas escolhidas por ' + tot + ' clientes. Quantos clientes escolheram «Chá com Leite» a mais do que «Café»?',
        diff + ' pessoas', ['25 pessoas', (tot * 0.45) + ' pessoas', (tot * 0.65) + ' pessoas'],
        'A diferença é 45% − 20% = 25%, diferença = ' + tot + ' × 25% = ' + diff + ' alunos.',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'Chá com Leite', val: 45, txt: '45%' }, { name: 'Chá de Limão', val: 25, txt: '25%' }, { name: 'Café', val: 20, txt: '20%' }, { name: 'Outros', val: 10, txt: '10%' }]) });
    },
    function () { // T08 分數型圓形圖（1/2, 1/4, 1/8...，約至最簡）
      return H.mkQ(1, 'Um gráfico circular está dividido em três partes: A representa 1/2, B representa 1/3 e C representa o restante. Que fração do gráfico circular representa C? (fração irredutível)',
        '1/6', ['1/5', '2/5', '1/4'],
        '1 − 1/2 − 1/3 = 6/6 − 3/6 − 2/6 = 1/6。', { mode: 'fill' });
    },
    function () { // T09 已知圓心角與總數求該項數量（例如 72° / 360° = 1/5）
      var deg = H.pick([72, 108, 144]);
      var tot = H.pick([100, 150, 200]);
      var ans = (tot * deg) / 360;
      return H.mkQ(1, 'Num gráfico circular com um total de ' + tot + ' questionários, «Muito Satisfeito» tem um ângulo ao centro de ' + deg + ' °. Quantos questionários responderam «Muito Satisfeito»?',
        ans + ' questionários', [deg + ' questionários', (tot - ans) + ' questionários', (ans * 2) + ' questionários'],
        tot + ' × (' + deg + '° ÷ 360°) = ' + ans + ' questionários.', { mode: 'fill' });
    },
    function () { // T10 已知各類別真實數量求某類圓心角（繪製圓形圖前置步驟）
      var a = 15, b = 25, c = 20; // tot = 60 -> a: 90°, b: 150°, c: 120°
      return H.mkQ(1, 'Num gráfico circular para representar 60 vasos de flores (15 rosas, 25 tulipas, 20 crisântemos), quantos graus deve ter o ângulo ao centro do setor das «Tulipas»?',
        '150°', ['90°', '120°', '25°'],
        '(25 ÷ 60) × 360° = 150°。', { mode: 'fill' });
    },
    function () { // T11 兩項合共佔幾分之幾
      return H.mkQ(1, 'Num gráfico circular, os livros de contos representam 35% e a banda desenhada 25%. Que fração do total de livros representam estes dois tipos juntos? (fração irredutível)',
        '3/5', ['60/100', '2/5', '3/4'],
        '35% + 25% = 60% = 60/100 = 3/5。', { mode: 'fill' });
    },
    function () { // T12 圓形圖最適用用途
      return H.mkQ(1, 'Qual é a principal função de um gráfico circular?',
        'A proporção de cada parte em relação ao todo (percentagem ou fração)',
        ['A tendência de variação diária da temperatura', 'Listar com exatidão a altura de cada pessoa', 'Comparar o número total de alunos de duas escolas diferentes'],
        'O gráfico circular representa o todo (100%) com um círculo inteiro, permitindo ver claramente a proporção de cada categoria.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 已知某扇形實際人數，反推全級【總人數】！（附圖）
      var p = 25, part = H.pick([45, 60, 75]);
      var tot = (part * 100) / p;
      return H.mkQ(2, 'Com base no gráfico circular abaixo, se ' + part + ' alunos vão de metro para a escola, quantos alunos há no total neste ano?',
        tot + ' pessoas', [(part * 3) + ' pessoas', H.fmt(part * 0.25) + ' pessoas', (tot + part) + ' pessoas'],
        'Cálculo inverso do total: o metro corresponde a 25%, ou seja, ' + part + ' alunos; total de alunos = ' + part + ' ÷ 25% = ' + tot + ' alunos!',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'A pé', val: 40, txt: '40%' }, { name: 'Metro', val: 25, txt: '25%' }, { name: 'Autocarro', val: 20, txt: '20%' }, { name: 'Autocarro escolar', val: 15, txt: '15%' }]), trap: 'Calcular o total a partir de um único setor' });
    },
    function () { // T14 已知「A 比 B 多 X 人」，反推總人數！（名校必考！）
      var diff = H.pick([20, 30, 40]); // 45% - 25% = 20% -> tot = diff / 0.2
      var tot = diff * 5;
      return H.mkQ(2, 'No gráfico circular abaixo, há mais ' + diff + ' alunos que escolheram «Livros de histórias» (45%) do que «Livros de ciências» (25%). Quantos alunos foram entrevistados no total?',
        tot + ' pessoas', [(diff * 4) + ' pessoas', (diff * 2) + ' pessoas', (tot / 2) + ' pessoas'],
        'Diferença percentual = 45% − 25% = 20%, o que corresponde a ' + diff + ' alunos; total = ' + diff + ' ÷ 20% = ' + tot + ' alunos!',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'Livro de histórias', val: 45, txt: '45%' }, { name: 'Livros de ciências', val: 25, txt: '25%' }, { name: 'Banda Desenhada', val: 20, txt: '20%' }, { name: 'Outros', val: 10, txt: '10%' }]), trap: 'Calcular o total pela diferença entre dois setores' });
    },
    function () { // T15 陷阱：兩個不同總數的圓形圖「不可直接用百分率比真實人數」！
      return H.mkQ(2, 'O gráfico circular da Escola A mostra que as raparigas representam 60%, e o da Escola B mostra que representam 50%. ' + H.pick(H.NAMES) + ' afirma que «a Escola A tem certamente mais raparigas do que a Escola B». A afirmação dela está correta?',
        'Incorreta, porque não se conhece o número total de alunos de cada escola',
        ['Correta, porque 60% é maior do que 50%', 'Correta, porque a área dos gráficos circulares é igual', 'Incorreta, a Escola B tem certamente mais raparigas'],
        'Armadilha clássica! Se a Escola A tiver 100 alunos (60 raparigas) e a Escola B tiver 500 alunos (250 raparigas), a Escola B terá mais raparigas! Sem o total, não é possível comparar as quantidades reais.',
        { mode: 'mc', trap: 'Sem o total, não se pode comparar quantidades reais por percentagens' });
    },
    function () { // T16 半圓（50% = 180°）內含兩項，隱藏條件 50%！
      var p = H.pick([18, 22, 28, 32]), other = 50 - p;
      return H.mkQ(2, 'Um gráfico circular é dividido por um diâmetro em dois semicírculos: o superior é todo «Alimentação» (50%) e o inferior divide-se em «Transportes (' + p + '%)» e «Poupança». Qual é a percentagem de «Poupança» no total?',
        other + '%', [(100 - p) + '%', (p + 50) + '%', (other + 10) + '%'],
        'Um diâmetro divide o círculo ao meio, logo o semicírculo inferior vale 50%. Assim, Poupança = 50% − ' + p + '% = ' + other + '%。',
        { mode: 'fill', trap: 'O diâmetro revela o valor oculto de 50%' });
    },
    function () { // T17 混用「分數＋百分率＋圓心角」三種標示求最後一塊！
      // 1/4 (25%) + 35% + 72° (20%) = 80% -> 餘下 20%
      return H.mkQ(2, 'Um gráfico circular tem quatro partes: A vale 1/4, B vale 35%, C tem um ângulo ao centro de 72° e D ocupa o restante. Qual é a percentagem de D no total?',
        '20%', ['25%', '18%', '30%'],
        'Converter tudo para percentagem: A = 1/4 = 25%, C = 72° ÷ 360° = 20%; D = 100% − 25% − 35% − 20% = 20%!',
        { mode: 'mc', trap: 'Conversão entre frações, percentagens e ângulos ao centro' });
    },
    function () { // T18 已知某項人數求「另一項」人數（不問總數直接跨項求！）
      var pA = 20, pB = 35, cntA = H.pick([24, 36, 48]);
      var cntB = (cntA / pA) * pB;
      return H.mkQ(2, 'Num gráfico circular, «Natação» representa 20% e «Jogos com bola» representa 35%. Sabe-se que ' + cntA + ' alunos escolheram «Natação». Quantos alunos escolheram «Jogos com bola»?',
        cntB + ' pessoas', [(cntA * 5) + ' pessoas', (cntA + 15) + ' pessoas', (cntB + 10) + ' pessoas'],
        'Calcular primeiro o total: ' + cntA + ' ÷ 20% = ' + (cntA * 5) + ' alunos; depois calcular «Jogos com bola»: ' + (cntA * 5) + ' × 35% = ' + cntB + ' alunos.',
        { mode: 'word', trap: 'Calcular o setor B a partir do setor A' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓形圖「支出分配」＋ 已知月薪求儲蓄金額及圓心角
      var salary = H.pick([20000, 24000, 30000]);
      var rent = 40, food = 30, misc = 15, save = 15;
      var saveAmt = (salary * save) / 100;
      return H.mkQ(3, 'O salário mensal do pai é de ' + salary + ' euros. No gráfico circular de despesas: renda 40%, alimentação 30%, despesas diversas 15% e o restante é poupado. Quanto poupa o pai por mês e qual é o ângulo ao centro do setor da poupança?',
        saveAmt + ' euros, 54°', [(saveAmt * 2) + ' euros, 108°', saveAmt + ' euros, 15°', (salary * 0.25) + ' euros, 90°'],
        'A poupança corresponde a 100% − 40% − 30% − 15% = 15%; valor poupado = ' + salary + ' × 15% = ' + saveAmt + ' euros; ângulo ao centro = 360° × 15% = 54°.',
        { mode: 'word', trap: 'Calcular valor monetário e ângulo ao centro' });
    },
    function () { // T20 兩校圓形圖各自給總人數，比較真實人數差距！
      var aTot = 400, aPct = 35; // 140
      var bTot = 500, bPct = 30; // 150 -> 乙校反多 10 人！
      return H.mkQ(3, 'A Escola A tem 400 alunos e o gráfico circular mostra 35% com óculos; a Escola B tem 500 alunos e 30% com óculos. Qual das escolas tem mais alunos com óculos e quantos a mais?',
        'A Escola B tem mais, mais 10 alunos', ['A Escola A tem mais, mais 5 alunos', 'A Escola A tem mais, mais 20 alunos', 'As duas escolas têm o mesmo número'],
        'Escola A: 400 × 35% = 140 alunos; Escola B: 500 × 30% = 150 alunos. Embora a Escola B tenha menor percentagem, tem um total maior, somando mais 10 alunos!',
        { mode: 'word', trap: 'Comparar quantidades reais entre dois gráficos circulares' });
    }
  ];

  // =========================================================================
  // 18. MATH-P6-18-STATMIS：統計圖的選用與誤導性統計圖辨析（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-18-STATMIS'] = [
    function () { // T01 縱軸不從 0 開始造成的視覺誇大（附誤導性動態 SVG 圖！）
      return H.mkQ(1, 'Observa o gráfico de barras de vendas abaixo. A Marca A parece muito mais alta do que a Marca B. O que há de 【enganador】 neste gráfico?',
        'O eixo vertical não começa no 0 (começa no 90), exagerando a diferença entre ambas',
        ['Faltam os rótulos numéricos', 'As cores das barras são demasiado vivas', 'Há poucos itens no eixo horizontal'],
        'O eixo vertical começa em 90, fazendo com que 98 e 92 (diferença real de apenas 6) pareçam 4 vezes diferentes visualmente!',
        { mode: 'mc', svg: H.SVG.misleadingBar(['Marca A', 'Marca B', 'Marca C'], [98, 92, 95], 90, 100, 'Satisfação') });
    },
    function () { // T02 選用統計圖：比較 5 個班級籌款總額 → 棒形圖
      return H.mkQ(1, 'A escola quer comparar o total angariado para caridade nas cinco turmas de 6.º A a 6.º E. Qual é o gráfico mais adequado?',
        'Gráfico de barras', ['Gráfico de linhas', 'Gráfico circular', 'Pictograma (não mostra valores exatos)'],
        'O gráfico de barras é ideal para comparar com clareza os valores exatos de categorias distintas.', { mode: 'mc' });
    },
    function () { // T03 選用統計圖：顯示香港 1 至 12 月平均氣溫變化 → 折線圖
      return H.mkQ(1, 'O observatório quer mostrar a tendência da temperatura média mensal em Hong Kong de janeiro a dezembro. Qual é o gráfico mais adequado?',
        'Gráfico de linhas', ['Gráfico circular', 'Gráfico de barras múltiplas', 'Pictograma'],
        'Para mostrar tendências de subida ou descida ao longo do tempo, a melhor escolha é o gráfico de linhas.', { mode: 'mc' });
    },
    function () { // T04 選用統計圖：展示家庭每月開支各項目所佔百分比 → 圓形圖
      return H.mkQ(1, 'O pai quer ver de imediato a percentagem do rendimento mensal gasta em renda, alimentação, transportes e poupança. Qual é o gráfico mais adequado?',
        'Gráfico circular', ['Gráfico de linhas', 'Pictograma', 'Histograma'],
        'O gráfico circular serve especificamente para mostrar a distribuição de cada parte em relação ao todo (100%).', { mode: 'mc' });
    },
    function () { // T05 選用統計圖：同時比較五個年級「男生與女生」的人數 → 複合棒形圖
      return H.mkQ(1, 'A escola quer comparar no mesmo gráfico o número de «rapazes» e «raparigas» do 1.º ao 6.º ano em atividades extracurriculares. Qual é o gráfico mais adequado?',
        'Gráfico de barras múltiplas', ['Gráfico de linhas simples', 'Gráfico circular', 'Pictograma simples'],
        'O gráfico de barras múltiplas mostra lado a lado os dados dos rapazes e das raparigas em cada ano, facilitando a comparação entre grupos.', { mode: 'mc' });
    },
    function () { // T06 讀出誤導圖中的「真實差距」（不被視覺欺騙，附圖）
      var v1 = H.pick([108, 110]), v2 = H.pick([102, 104]);
      return H.mkQ(1, 'Observa o gráfico de barras abaixo cujo eixo vertical começa em 100. Qual é a diferença real de unidades vendidas entre a Loja A e a Loja B?',
        (v1 - v2) + ' unidades de', [v1 + ' unidades de', ((v1 - v2) * 3) + ' unidades de', '100 unidades'],
        'Não te deixes enganar pela diferença de altura das barras! Lê diretamente os valores reais: ' + v1 + ' − ' + v2 + ' = ' + (v1 - v2) + ' unidades.',
        { mode: 'fill', svg: H.SVG.misleadingBar(['Loja A', 'Loja B', 'Loja C'], [v1, v2, v2 + 2], 100, 112, 'Vendas (unidades)') });
    },
    function () { // T07 象形圖圖案大小不一造成的誤導
      return H.mkQ(1, 'Num pictograma publicitário, o ícone de carro para «Vendas da nossa empresa» tem o dobro do tamanho do da «Concorrência», com a legenda «Cada carro representa 100 veículos». Qual é o problema deste gráfico?',
        'Os ícones têm tamanhos diferentes, exagerando visualmente a área das vendas da empresa',
        ['Cada carro representar 100 veículos é um valor demasiado grande', 'Deveria estar disposto na horizontal', 'O ícone do carro é demasiado complexo'],
        'Num pictograma, todos os ícones devem ter exatamente o mesmo tamanho; caso contrário, induz o leitor a pensar que o ícone maior representa maior quantidade.', { mode: 'mc' });
    },
    function () { // T08 3D 立體圓形圖的透視誤導
      return H.mkQ(1, 'Um anúncio inclina um gráfico circular em efeito 3D, colocando o setor do seu próprio produto na frente. Que ilusão visual provoca isto?',
        'Amplia visualmente o setor da frente, fazendo-o parecer maior do que é na realidade',
        ['Faz com que a soma das percentagens seja superior a 100%', 'Torna impossível medir o ângulo ao centro', 'Não causa qualquer engano'],
        'A perspetiva 3D faz o setor em primeiro plano parecer mais espesso e com maior área, sendo frequentemente usada na publicidade para exagerar a quota de mercado.', { mode: 'mc' });
    },
    function () { // T09 橫軸時間間距不均勻（例如：2015, 2020, 2021, 2022 等距排列）
      return H.mkQ(1, 'Um gráfico de linhas marca com espaçamento igual os anos «2015, 2020, 2021, 2022» no eixo horizontal. Qual é o problema desta marcação?',
        'Os intervalos de tempo no eixo horizontal não são uniformes (5 anos no início e 1 ano depois), distorcendo a inclinação da variação',
        ['Há poucos anos para fazer um gráfico de linhas', 'Deveria estar por ordem decrescente a partir de 2022', 'Está totalmente correto, sem problemas'],
        'O eixo horizontal de um gráfico de linhas deve seguir uma escala temporal uniforme; caso contrário, a inclinação não reflete o ritmo real de crescimento.', { mode: 'mc' });
    },
    function () { // T10 缺少圖例／標題／單位的統計圖缺陷
      return H.mkQ(1, 'Um gráfico de barras múltiplas tem barras azuis e vermelhas, mas não tem «legenda» nem unidade no eixo vertical. Que problema enfrentará o leitor?',
        'Não consegue distinguir o que representam as barras azuis e vermelhas nem a unidade real dos dados',
        ['Não consegue ver qual barra é mais alta', 'A largura das barras está certamente errada', 'Não consegue usar a calculadora'],
        'Um gráfico completo deve incluir título, rótulos dos eixos (com unidades) e legenda (nos gráficos múltiplos).', { mode: 'mc' });
    },
    function () { // T11 數據非常大（例如萬人級）應設「一格代表大數」棒形圖
      return H.mkQ(1, 'Para apresentar o número anual de visitantes em cinco grandes parques de diversões de Hong Kong (entre 120 000 e 480 000), qual é a melhor opção?',
        'Gráfico de barras em que cada divisão representa 50 000 ou 100 000', ['Pictograma em que cada símbolo representa 1 pessoa', 'Gráfico de barras em que cada divisão representa 10 pessoas', 'Gráfico circular sem marcações'],
        'Quando os valores são elevados, deve usar-se um gráfico de barras com uma escala adequada (ex.: cada divisão = 50 000 pessoas).', { mode: 'mc' });
    },
    function () { // T12 縱軸刻度不均（0, 10, 20, 50, 100）
      return H.mkQ(1, 'O eixo vertical de um gráfico de barras tem, de baixo para cima, a mesma distância entre «0, 10, 20, 50, 100». Qual é o erro deste gráfico?',
        'Cada divisão do eixo vertical representa valores diferentes (escala não uniforme)',
        ['O eixo vertical não deveria começar em 0', 'O valor máximo não deve ultrapassar 50', 'Falta o 0 no eixo horizontal'],
        'Cada divisão igual do eixo vertical deve representar o mesmo valor (por exemplo, 20 por divisão); caso contrário, a proporção das barras fica distorcida.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 計算「視覺倍數」vs「真實倍數」拆穿誇大廣告！（附圖）
      return H.mkQ(2, 'Observa o gráfico de barras abaixo com o eixo vertical a começar em 80: a barra da Marca A (96 pontos) tem 【4 vezes】 a altura da Marca B (84 pontos), mas na realidade a Marca A é apenas quantos por cento superior à Marca B? (arredondado às unidades)',
        'Cerca de 14% (na realidade apenas mais 12 pontos)', ['300% (4 vezes)', '400%', '12%'],
        'Armadilha visual! As barras têm 16 divisões contra 4 (parecem 4 vezes maiores), mas os valores reais são 96 contra 84: diferença de (96 − 84) ÷ 84 × 100% ≈ 14.3%!',
        { mode: 'mc', svg: H.SVG.misleadingBar(['Marca A', 'Marca B', 'Marca C'], [96, 84, 88], 80, 100, 'Pontuação'), trap: 'Eixo vertical truncado: múltiplo visual vs. aumento real' });
    },
    function () { // T14 寬度變 2 倍、高度也變 2 倍的平面圖示 → 面積變 4 倍！（誇大陷阱）
      return H.mkQ(2, 'O lucro deste ano de uma empresa é 2 vezes o do ano passado. Num cartaz, desenhou-se um saco quadrado com o dobro do lado para representar o lucro deste ano. Em termos de área, este gráfico faz o lucro parecer quantas vezes maior?',
        '4 vezes', ['2 vezes', '3 vezes', '8 vezes'],
        'Ao duplicar o lado, a área aumenta 2 × 2 = 4 vezes! Ampliar todo o ícone em vez de aumentar a quantidade de ícones exagera gravemente a proporção.',
        { mode: 'mc', trap: 'Duplicar comprimento e largura quadruplica a área' });
    },
    function () { // T15 兩幅折線圖「縱軸比例尺不同」並列比較（高頻名校陷阱！）
      return H.mkQ(2, 'Um jornal publica lado a lado os gráficos de linhas das vendas das lojas A e B: no gráfico A cada divisão vale 10 unidades, no gráfico B cada divisão vale 100 unidades, e a inclinação parece igual nos dois. Qual loja cresceu mais depressa?',
        'A Loja B cresceu muito mais depressa (cada divisão vale 10 vezes mais que na A)',
        ['As duas lojas cresceram exatamente ao mesmo ritmo', 'A Loja A cresceu mais depressa', 'Não é possível comparar'],
        'Ao comparar dois gráficos, verifica sempre a escala vertical! Com a mesma inclinação, a Loja B (100 unidades por divisão) cresce 10 vezes mais do que a Loja A (10 unidades por divisão)!',
        { mode: 'mc', trap: 'Com escalas verticais diferentes, não se comparam inclinações diretamente' });
    },
    function () { // T16 樣本偏頗／人數太少造成的統計誤導
      return H.mkQ(2, 'O anúncio de um novo refrigerante afirma «80% dos cidadãos preferem a nossa marca!», mas em letras pequenas vê-se que só entrevistaram 5 pessoas (4 delas funcionários da empresa). Qual é o problema grave desta sondagem?',
        'A amostra é demasiado pequena e enviesada, não representando toda a população',
        ['4 ÷ 5 não é igual a 80%', 'Não se deve apresentar o resultado em percentagem', 'Bastaria entrevistar 6 pessoas'],
        'Embora 4/5 = 80% esteja aritmeticamente certo, uma amostra tão pequena (apenas 5 pessoas) de funcionários próprios não é representativa — é uma estatística enganadora típica!',
        { mode: 'mc', trap: 'Engano por amostra pequena e enviesada' });
    },
    function () { // T17 圓形圖百分率總和 ≠ 100%（複選題硬畫圓形圖！）
      return H.mkQ(2, 'Num inquérito de «escolha múltipla» sobre passatempos: Leitura 60%, Desporto 55%, Música 45% (total 160%). Porque 【não se pode】 representar estes dados num gráfico circular?',
        'Porque a escolha múltipla faz o total ultrapassar 100%, e num gráfico circular a soma dos setores tem de ser exatamente 100%',
        ['Porque não há mais de 4 categorias', 'Porque uma percentagem não pode ser maior do que 50%', 'Porque se deveria dividir tudo por 2 primeiro'],
        'O gráfico circular só se aplica a dados mutuamente exclusivos que somam 100%; para escolhas múltiplas deve usar-se um gráfico de barras!',
        { mode: 'mc', trap: 'Não usar gráfico circular se a escolha múltipla exceder 100%' });
    },
    function () { // T18 省略「波浪斷軸符號」與正確修正方法
      return H.mkQ(2, 'Para tornar 【objetivo e não enganador】 um gráfico de barras cujo eixo vertical começa em 50, qual é a correção mais direta?',
        'Fazer o eixo vertical começar em 0 com uma escala uniforme',
        ['Pintar todas as barras da mesma cor', 'Trocar o eixo horizontal com o eixo vertical', 'Eliminar a barra com o menor valor'],
        'Para que um gráfico de barras represente fielmente a proporção dos valores pelo comprimento das barras, o eixo vertical deve começar em 0 e ter intervalos uniformes.',
        { mode: 'mc', trap: 'Como corrigir gráficos enganosos com eixo vertical truncado' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 實戰綜合：看誤導圖反駁廣告聲稱（附圖）
      return H.mkQ(3, 'Um centro de explicações imprimiu o gráfico de barras abaixo com o anúncio «Após usar este material, as notas triplicaram!». Com base nos dados reais do gráfico (antes 82 pontos, agora 88 pontos), indica o motivo pelo qual o anúncio é enganoso e calcula quantos pontos subiram na realidade.',
        'O eixo vertical começa em 80, exagerando a altura visual; na realidade só subiu 6 pontos (cerca de 7.3%)',
        ['A escala do eixo vertical está totalmente correta e subiu mesmo 3 vezes', 'Na realidade subiu 24 pontos', 'O intervalo de tempo no eixo horizontal está errado e na realidade desceu 6 pontos'],
        'A altura da barra passa de 2 para 8 divisões, parecendo 4 vezes maior, mas é um truque visual por começar em 80; o aumento real é apenas 88 − 82 = 6 pontos (6 ÷ 82 ≈ 7.3%).',
        { mode: 'word', svg: H.SVG.misleadingBar(['Antes', 'Depois', 'Meta'], [82, 88, 90], 80, 92, 'Média'), trap: 'Desmascarar exageros publicitários com dados reais' });
    },
    function () { // T20 同時比較三種情境為每項配對最適合統計圖（全對才給分）
      return H.mkQ(3, 'Faz a correspondência entre os três estudos seguintes e o gráfico estatístico mais adequado, pela ordem dada (só pontua se acertares em tudo): (A) Tendência anual do número de finalistas da escola nos últimos 10 anos; (B) Percentagem de finalistas do 6.º ano por distrito na passagem para o ensino secundário este ano; (C) Quantidade de livros requisitados por rapazes e raparigas em quatro turmas do 6.º ano.',
        '(A) Gráfico de linhas, (B) Gráfico circular, (C) Gráfico de barras múltiplas',
        ['(A) Gráfico de barras, (B) Gráfico de linhas, (C) Gráfico circular', '(A) Gráfico circular, (B) Gráfico de barras, (C) Gráfico de linhas', '(A) Gráfico de linhas, (B) Gráfico de barras múltiplas, (C) Gráfico circular'],
        'Tendência temporal → gráfico de linhas; percentagem do total → gráfico circular; comparação dupla entre rapazes e raparigas por grupo → gráfico de barras múltiplas.',
        { mode: 'mc', trap: 'Correspondência dos três principais gráficos estatísticos (só pontua com tudo certo)' });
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
  var B = root.LM_MATH_BANKS_BY_LANG["pt"] = root.LM_MATH_BANKS_BY_LANG["pt"] || {};
  B["P6"] = B["P6"] || {};
  var ADDON = {"MATH-P6-01-DECDIV":[[1,"3.63 ÷ 1.1 = ?","3.3",[],"Multiplique o dividendo e o divisor por 10 para obter 36.3 ÷ 11 = 3.3. | Critério de correção: Cotação total pela resposta correta.","fill","Deslocar a vírgula decimal tanto no dividendo como no divisor para tornar o divisor um número inteiro",null],[1,"0.07 ÷ 0.1 ÷ 0.1 = ?","7",[],"Dividir por 0.1 é o mesmo que multiplicar por 10; 0.07 × 10 × 10 = 7. | Critério de correção: Confunde-se facilmente com multiplicar por 0.1 e obter 0.0007 (0 pontos).","fill","Dividir por 0.1 equivale a multiplicar por 10",null],[1,"7.2 ÷ 0.09 × 2 = ?","160",[],"7.2 ÷ 0.09 = 720 ÷ 9 = 80; 80 × 2 = 160. | Critério de correção: Cotação total pela resposta correta.","fill","Dividir por um divisor com duas casas decimais (acrescentar zero) e depois multiplicar",null],[1,"57 ÷ 0.13 × 5 × 0.13 = ?","285",[],"Cancele primeiro ÷ 0.13 e × 0.13: 57 × 5 = 285. | Critério de correção: Calcular 57 ÷ 0.13 diretamente produz uma dízima infinita; use o cancelamento para um cálculo inteligente!","fill","Reordenar multiplicações/divisões com os sinais para cancelar 0.13",null],[1,"(2.37 + 2.73) × 7.77 = ? (Apresente a resposta arredondada às 2 casas decimais)","39.63",[],"2.37 + 2.73 = 5.1; 5.1 × 7.77 = 39.627 ≈ 39.63. | Critério de correção: Deve arredondar às 2 casas decimais.","fill","Somar dentro dos parênteses, multiplicar e arredondar às 2 casas decimais",null],[1,"Qual das seguintes expressões é a mais adequada para estimar o valor de '15.97 ÷ 4.28'?","16 ÷ 4",["16 ÷ 5","15 ÷ 5","17 ÷ 4"],"15.97 é próximo de 16, 4.28 é próximo de 4, e 16 é divisível por 4, logo 16 ÷ 4 é a melhor estimativa. | Critério de correção: Cotação total por selecionar 16 ÷ 4.","mc","Estimativa na divisão decimal",null],[1,"Qual das seguintes expressões tem um valor igual a 0.78?","78 ÷ 100",["78 ÷ 0.1","78 ÷ 0.01","78 ÷ 10"],"78 ÷ 100 = 0.78; dividir por 0.1 ou 0.01 aumenta o número para 780 ou 7800. | Critério de correção: Cotação total por selecionar 78 ÷ 100.","mc","Dividir por 100 desloca a vírgula decimal 2 casas para a esquerda",null],[1,"Uma loja de chá vende 1.8 kg de folhas de chá por $50.4. Qual é o preço médio das folhas de chá por kg?","$28",[],"Preço médio por kg: 50.4 ÷ 1.8 = 504 ÷ 18 = 28 (dólares)\nResposta: O preço médio das folhas de chá é $28 por kg. | Critério de correção: É necessária a expressão horizontal completa, unidade e frase de resposta final.","word","Divisão decimal para encontrar o preço unitário",null],[1,"Uma fita com 4.14 m de comprimento é cortada em pedaços de 0.23 m cada. No máximo, podem ser cortados ______ pedaços.","18",[],"4.14 ÷ 0.23 = 414 ÷ 23 = 18 pedaços. | Critério de correção: Cotação total pela resposta correta.","fill","Divisão decimal com arredondamento por defeito (número de pedaços de fita)",null],[1,"O preço original de uma garrafa de leite de soja é $39.8. Está agora em promoção com menos $7.5 por garrafa. A mãe paga $100 para comprar 2 garrafas de leite de soja em promoção. Quanto troco deve receber?","$35.4",[],"Troco: 100 - (39.8 - 7.5) × 2 = 100 - 32.3 × 2 = 100 - 64.6 = 35.4 (dólares)\nResposta: Ela deve receber $35.4 de troco. | Critério de correção: Os parênteses devem ser usados corretamente na expressão horizontal.","word","Desconto em 2 garrafas e cálculo do troco",null],[2,"O bilhete de autocarro de estudante para o Museu da Ciência custa $4.7 por aluno. O professor tem $147.7. No máximo, ______ alunos podem apanhar o autocarro e sobrarão $______.","31, 2",[],"147.7 ÷ 4.7 = 1477 ÷ 47 = 31 ... 20 (divida o resto por 10 para obter o resto real de $2.0); no máximo 31 alunos podem apanhar o autocarro, sobrando $2. | Critério de correção: Um erro muito comum é esquecer-se de dividir o resto por 10 e escrever que sobram $20 (0 pontos)!","fill","Divisão decimal com ajuste do resto (quantos alunos no máximo)",null],[2,"A Siu Fong tem $155.3 em poupanças. Ela quer comprar uma coleção de enciclopédias que custa $500. Se poupar $8.5 todos os dias a partir de amanhã, de quantos dias precisa, no mínimo, para poupar?","41 dias",[],"Valor ainda necessário: 500 - 155.3 = 344.7 (dólares)\nDias necessários: 344.7 ÷ 8.5 ≈ 40.55 (dias)\n40 dias não chegam, portanto precisa de poupar pelo menos 41 dias.\nResposta: Ela precisa de poupar durante pelo menos 41 dias. | Critério de correção: Deve arredondar por excesso para 41 dias; responder 40 dias perde a cotação da resposta.","word","Divisão decimal com arredondamento por excesso (quantos dias no mínimo)",null],[2,"Um frasco de vidro cheio de contas coloridas pesa 1.4 kg no total. Depois de retirar metade das contas, as contas restantes e o frasco pesam 0.8 kg no total. As contas que estavam originalmente no frasco pesavam ______ kg e o frasco de vidro vazio pesa ______ kg.","1.2, 0.2",[],"A metade das contas retirada pesa 1.4 - 0.8 = 0.6 kg; logo, as contas originais pesavam 0.6 × 2 = 1.2 kg; o frasco de vidro vazio pesa 1.4 - 1.2 = 0.2 kg. | Critério de correção: 1 ponto por cada espaço.","fill","Trabalhar de trás para a frente a partir do peso após retirar metade para encontrar o peso líquido original e a tara do recipiente",null],[2,"Converta 27.536 num número misto na sua forma mais simples: ______","27 67/125",[],"0.536 = 536/1000; divida o numerador e o denominador por 8 (M.D.C.) para obter 67/125, portanto a resposta é 27 67/125. | Critério de correção: Desconte pontos se não estiver reduzido à forma mais simples.","fill","Conversão de decimal para fração: número com 3 casas decimais para número misto na forma mais simples",null],[3,"As tarifas postais de uma empresa de entregas são as seguintes: $16 pelos primeiros 0.5 kg e $4.50 por cada 0.1 kg adicional (qualquer peso inferior a 0.1 kg conta como 0.1 kg). O Sr. Chan envia uma encomenda com 0.86 kg. Ele tem de pagar $______ de portes.","34",[],"Peso acima dos primeiros 0.5 kg = 0.86 - 0.5 = 0.36 kg; como qualquer fração inferior a 0.1 kg conta como 0.1 kg, 0.36 kg é cobrado como 0.4 kg (ou seja, 4 unidades de 0.1 kg): 16 + 4.5 × 4 = 16 + 18 = $34! | Critério de correção: Não arredondar por excesso e calcular 3.6 unidades dá $32.2 (0 pontos)! Problema da vida real muito frequente nas avaliações internas de HK.","fill","Tarifa postal escalonada com arredondamento por excesso (fração de 0.1 kg contada como 0.1 kg)",null],[3,"A Loja A vende máscaras faciais a $120 por caixa com a promoção 'Compre 2, Leve 1 Grátis'. A Loja B vende as mesmas máscaras a $149 por caixa com a promoção 'Adicione $1 para 1 Caixa Extra'. O tio precisa de comprar 6 caixas de máscaras. Ele escolhe a loja com o preço médio mais baixo e paga $500. Ele deve receber $______ de troco.","50",[],"Comparando 6 caixas: Loja A 'Compre 2, Leve 1 Grátis' (3 caixas por conjunto a $240), 6 caixas precisam de 2 conjuntos = 240 × 2 = $480; Loja B 'Adicione $1 para 1 extra' (2 caixas por $150), 6 caixas precisam de 3 conjuntos = 150 × 3 = $450 (mais barato!). Pagar $500 dá um troco de 500 - 450 = $50. | Critério de correção: Escolher a Loja A e responder $20 de troco recebe 0 pontos.","fill","Comparar duas ofertas promocionais e calcular o troco (Compre 2 Leve 1 Grátis vs +$1 por 1 extra)",null],[1,"3 3/5 - 1 4/5 ÷ 3/5 = ? (Apresente a resposta na sua forma mais simples)","3/5",[],"Faça primeiro a divisão: (9/5) ÷ (3/5) = 3; depois subtraia: 3 3/5 - 3 = 3/5. | Critério de correção: Dividir antes de subtrair; simplificar a resposta.","fill","Operações mistas com frações (dividir antes de subtrair)",null],[1,"2.3 × 51 ÷ 3 = ?","39.1",[],"Calcule primeiro 51 ÷ 3 = 17, depois 2.3 × 17 = 39.1. | Critério de correção: Cotação total pela resposta correta.","fill","Multiplicação/divisão decimal inteligente: dividir primeiro 51 ÷ 3 = 17",null],[1,"Para qual dos seguintes pares de números o seu produto é igual ao seu Mínimo Múltiplo Comum (M.M.C.)?","13 e 15",["2 e 4","6 e 9","14 e 21"],"Apenas números primos entre si (M.D.C. = 1) têm um produto igual ao seu M.M.C. 13 e 15 são primos entre si, enquanto os outros três pares têm todos um divisor comum maior do que 1. | Critério de correção: Cotação total por selecionar 13 e 15.","mc","O produto de números primos entre si é igual ao seu M.M.C.",null],[2,"A altura recomendada para uma secretária de estudo infantil é metade da altura do aluno. O Siu Shing tem 135.4 cm de altura e a secretária que utiliza atualmente tem 69.5 cm de altura. A sua secretária é ______ cm mais alta do que a altura recomendada.","1.8",[],"Altura recomendada = 135.4 ÷ 2 = 67.7 cm; mais alta em 69.5 - 67.7 = 1.8 cm. | Critério de correção: Cotação total pela resposta correta.","fill","Diferença entre a altura real da secretária e a altura recomendada (metade da altura corporal)",null]],"MATH-P6-02-PCT1":[[1,"(a) Converta 2 7/10 numa percentagem: ______; (b) Converta 24% numa fração na sua forma mais simples: ______.","(a) 270%; (b) 6/25",[],"(a) 2.7 × 100% = 270%; (b) 24/100 = 6/25. | Critério de correção: 1 ponto por cada espaço; desconte pontos se (b) não estiver simplificada.","fill","Conversão entre números mistos, percentagens e frações na forma mais simples",null],[1,"Qual dos seguintes números tem o MENOR valor?","0.2%",["0.02","2%","0.2"],"Converta todos para decimais: 0.2% = 0.002, 0.02 = 0.02, 2% = 0.02, 0.2 = 0.2; portanto 0.2% é o menor. | Critério de correção: Cotação total por selecionar 0.2%.","mc","Comparar 0.2% vs 0.02 vs 2%",null],[1,"Sabendo que A = 7 19/25 e C = 779%, e o valor de B está entre A e C, qual dos seguintes pode ser o valor de B?","7.77",["7.73","7.79","7.8"],"A = 7.76 e C = 7.79; estritamente entre 7.76 e 7.79, apenas 7.77 serve. | Critério de correção: Cotação total por selecionar 7.77.","mc","Encontrar um decimal entre um número misto e uma percentagem",null],[1,"1.76 × 50% ÷ 3/5 = ? (Apresente a resposta como um número misto na sua forma mais simples)","1 7/15",[],"1.76 × 0.5 = 0.88 = 22/25; (22/25) × (5/3) = 22/15 = 1 7/15. | Critério de correção: A resposta deve estar na sua forma mais simples.","fill","Multiplicação e divisão mistas de decimais, percentagens e frações",null],[1,"(a) 1 + 30% = ______ %; (b) 150% de 38 é ______.","(a) 130; (b) 57",[],"(a) 100% + 30% = 130%; (b) 38 × 1.5 = 57. | Critério de correção: 1 ponto por cada espaço.","fill","Somar 1 + 30% e multiplicar por uma percentagem superior a 100%",null]],"MATH-P6-03-PCT2":[[1,"Há 12 rapazes e 13 raparigas na Turma 6A. As raparigas representam ______ % de toda a turma.","52",[],"Número total de alunos = 12 + 13 = 25; percentagem de raparigas = (13 / 25) × 100% = 52%. | Critério de correção: Cotação total pela resposta correta.","fill","Calcular a percentagem da parte em relação ao todo (somar primeiro o total de alunos)",null],[1,"A Ka Lam mistura 160 mL de leite de coco e 90 mL de leite de soja para fazer um copo de leite de soja com coco. Que percentagem de toda a bebida é leite de coco?","64%",["36%","56.25%","70%"],"Volume total da bebida = 160 + 90 = 250 mL; o leite de coco representa (160 / 250) × 100% = 64%. | Critério de correção: Cotação total por selecionar 64%.","mc","Bebida mista: calcular primeiro o volume total antes de calcular a percentagem",null],[1,"Uma recarga de detergente para a roupa tem originalmente uma capacidade de 2 L. Uma embalagem promocional oferece 200 mL extra grátis. O detergente extra gratuito corresponde a ______ % da capacidade original.","10",[],"2 L = 2000 mL; percentagem extra = (200 / 2000) × 100% = 10%. | Critério de correção: Não converter L para mL e calcular 200 ÷ 2 recebe 0 pontos.","fill","Converter primeiro as unidades e depois calcular a quantidade extra como percentagem da original",null],[1,"Um pacote de sumo de laranja contém originalmente 1.6 L. Após o lançamento de uma embalagem bónus com mais 25% de sumo, cada pacote passa a conter ______ L de sumo de laranja.","2",[],"1.6 × (1 + 25%) = 1.6 × 1.25 = 2 L. | Critério de correção: Cotação total pela resposta correta.","fill","Aumento percentual de 25% para calcular a nova capacidade",null],[1,"Uma fita tem 500 cm de comprimento. 40% do seu comprimento total é usado para fazer bolas de flores e 35% do seu comprimento total é usado para embrulhar presentes. Quantos cm de fita sobram?","125 cm",[],"Fita restante: 500 × (1 - 40% - 35%) = 500 × 25% = 125 (cm)\nResposta: Sobram 125 cm de fita. | Critério de correção: É necessária a expressão horizontal completa, unidade e frase de resposta final.","word","Subtrair duas percentagens do todo para encontrar a quantidade real restante",null],[1,"O salário mensal da Sra. Lam é de $25 000. Ela gasta $12 000 todos os meses e poupa todo o resto. Que percentagem do seu salário mensal ela poupa por mês?","52%",[],"Percentagem poupada: (25000 - 12000) ÷ 25000 × 100% = 13000 ÷ 25000 × 100% = 52%\nResposta: Ela poupa 52% do seu salário mensal por mês. | Critério de correção: Calcular antes a percentagem gasta (48%) recebe 0 pontos.","word","Calcular primeiro o valor poupado restante e depois a percentagem do salário mensal",null],[2,"O professor comprou cinco dúzias de pastéis de nata e os alunos comeram 28 deles. Que percentagem de todos os pastéis de nata foi comida?","46 2/3 %",["17 6/7 %","50%","53 1/3 %"],"Cinco dúzias = 12 × 5 = 60 pastéis de nata; percentagem comida = (28 / 60) × 100% = (7 / 15) × 100% = 140/3 % = 46 2/3 %. | Critério de correção: Cotação total por selecionar 46 2/3 %; mantenha a percentagem em número misto na sua forma mais simples.","mc","Quantidade oculta 'cinco dúzias' + percentagem em número misto (46 2/3 %)",null],[2,"Há 25 blocos vermelhos numa caixa e há menos 5 blocos azuis do que vermelhos. O número de blocos vermelhos é ______ % do número de blocos AZUIS.","125",[],"Blocos azuis = 25 - 5 = 20; usando os blocos azuis (20) como base (denominador): (25 / 20) × 100% = 125%. | Critério de correção: Usar os blocos vermelhos (25) como denominador e responder 80% recebe 0 pontos.","fill","Calcular A como percentagem de B (colocar a quantidade base B no denominador)",null],[2,"O pai tem $1000. Dá 33% ao irmão mais velho e 7/20 ao irmão mais novo. A irmã mais velha diz: 'O irmão mais novo recebe mais dinheiro do que o irmão mais velho.' A afirmação dela é (correta / incorreta): ______, porque o irmão mais novo recebe mais $______ do que o irmão mais velho.","correta, 20",[],"O irmão mais velho recebe 1000 × 33% = $330; o irmão mais novo recebe 1000 × 7/20 = $350 (ou seja, 35%); 350 - 330 = $20, logo a afirmação é correta. | Critério de correção: 1 ponto por cada espaço.","fill","Comparar percentagem e fração de um montante e avaliar uma afirmação",null],[2,"Em 1 L de uma bebida mista, 70% é água e 15% é sumo de laranja concentrado. Quantos mL de água há a mais do que sumo de laranja concentrado?","550 mL",["55 mL","5.5 mL","75 mL"],"1 L = 1000 mL; a água excede o sumo de laranja em 1000 × (70% - 15%) = 1000 × 55% = 550 mL. | Critério de correção: Cotação total por selecionar 550 mL.","mc","Converter 1 L em mL combinado com a diferença de duas percentagens",null],[3,"Um livro tem 200 páginas. O Tsz Hin lê 25% de todo o livro no primeiro dia e lê 40% das páginas RESTANTES no segundo dia. Faltam ler ______ páginas neste livro.","90",[],"Restantes após o dia 1: 200 × (1 - 25%) = 150 páginas; no dia 2 ele lê 40% das páginas restantes, logo sobram 150 × (1 - 40%) = 90 páginas! | Critério de correção: Muitos alunos calculam erradamente 200 × (1 - 25% - 40%) = 70 páginas (ignorando 'das páginas restantes'), recebendo 0 pontos!","fill","Armadilha avançada em duas etapas de 'percentagem do restante'",null],[1,"Há 5000 pacotes de sumo de maçã num armazém, dos quais 5% expiraram. Que percentagem de todos os pacotes de sumo de maçã NÃO expirou? ______ %.","95",[],"100% - 5% = 95% (5000 pacotes é informação distratora extra). | Critério de correção: Cotação total pela resposta correta.","fill","Percentagem não expirada (5000 pacotes são dados redundantes)",null],[2,"O pai tem $100. Ele gasta 23 dólares e 50 cêntimos em lanches e $37.2 em papelaria. Que percentagem do seu montante original representa o dinheiro restante?","39.3%",[],"23 dólares e 50 cêntimos = $23.5; dinheiro restante = 100 - 23.5 - 37.2 = $39.3; percentagem do original = 39.3 ÷ 100 × 100% = 39.3%.\nResposta: O dinheiro restante é 39.3% do montante original. | Critério de correção: Deve incluir o símbolo %.","word","Dólares/cêntimos e subtração decimal para encontrar o dinheiro restante como percentagem do original",null]],"MATH-P6-04-DISCOUNT":[[1,"A Sra. Chan comprou um par de sapatos de pele com preço marcado de $800 a um preço especial de venda de $520. Que percentagem do preço marcado pagou ela, e que percentagem de desconto (% de desconto) foi dada?","65% do preço marcado (35% de desconto)",[],"520 ÷ 800 × 100% = 65% do preço marcado, o que equivale a um desconto de 100% - 65% = 35% de desconto.\nResposta: Os sapatos foram vendidos a 65% do preço marcado (35% de desconto). | Critério de correção: No currículo de Hong Kong, pagar 65% do preço marcado equivale a 35% de desconto (nunca escreva 65% de desconto).","word","Calcular a taxa de desconto (% de desconto vs % do preço marcado) a partir do preço marcado e do preço de venda",null],[1,"Durante uma liquidação de encerramento, uma livraria vende todos os livros com 70% de desconto (ou seja, a 30% do preço marcado). Quanto mais barato fica um livro de capa dura com um preço marcado de $180?","$126",[],"Valor poupado (desconto): 180 × (1 - 30%) = 180 × 70% = 126 (dólares)\nResposta: Fica $126 mais barato. | Critério de correção: Calcular o preço de venda 180 × 30% = $54 (interpretando mal 'quanto mais barato') recebe 0 pontos!","word","Calcular o valor do desconto ('quanto mais barato') em vez do preço de venda",null],[2,"Qual dos seguintes cartazes de desconto dá aos clientes o MAIOR desconto (ou seja, a maior redução de preço)?","55% DE DESCONTO",["Vendido a 55% do preço marcado","50% DE DESCONTO","Menos 5%"],"Converta todos para a percentagem efetivamente paga: 'Vendido a 55% do preço marcado' = paga 55% (45% de desconto); '55% DE DESCONTO' = 55% de desconto, paga apenas 45%; '50% DE DESCONTO' = paga 50%; 'Menos 5%' = paga 95%. Portanto, '55% DE DESCONTO' dá o maior desconto! | Critério de correção: Cotação total por selecionar 55% DE DESCONTO; armadilha clássica de redação de descontos do 6.º ano em HK!","mc","Linha vermelha de descontos em HK: '% DE DESCONTO' vs 'vendido a % do preço marcado'",null],[2,"O secador de cabelo A tem um preço marcado de $220 e é vendido com 10% de desconto (90% do preço marcado). O secador de cabelo B tem um preço marcado de $240 e é vendido com 20% de desconto (80% do preço marcado). O secador de cabelo ______ (A / B) tem um preço de venda mais baixo, e o seu preço de venda é de $______.","B, 192",[],"Secador A = 220 × 90% = $198; Secador B = 240 × 80% = $192; o Secador B é mais barato, com um preço de venda de $192. | Critério de correção: Ambos os espaços devem estar corretos para obter cotação.","fill","Comparar preços de venda reais de dois artigos com preços marcados e descontos diferentes",null],[3,"Uma mala é vendida com 30% de desconto (70% do seu preço marcado), o que é $297 mais barato do que o seu preço marcado. O PREÇO DE VENDA desta mala é de $______.","693",[],"Um desconto de 30% (1 - 70% = 30%) corresponde a $297 poupados;\nPreço marcado = 297 ÷ 30% = $990;\nA pergunta pede o PREÇO DE VENDA: 990 - 297 = $693 (ou 990 × 70% = $693)! | Critério de correção: Dupla armadilha: (1) calcular erradamente 297 ÷ 70%; (2) encontrar o preço marcado $990 e esquecer-se de subtrair $297 para obter o preço de venda!","fill","Desafio clássico de exame: dado que 30% de desconto poupa $297, trabalhar de trás para a frente para encontrar o preço de venda",null]],"MATH-P6-07-CIRCUM":[[1,"(a) O diâmetro de um círculo é 4 cm. O seu perímetro é ______ cm (Considere π = 3.14); (b) Uma folha circular de papel vegetal tem um raio de 7 cm. O seu perímetro é ______ cm (Considere π = 22/7).","(a) 12.56; (b) 44",[],"(a) 4 × 3.14 = 12.56 cm; (b) 7 × 2 × 22/7 = 44 cm. | Critério de correção: Deve usar o valor de π especificado para cada alínea.","fill","Calcular o perímetro do círculo usando o valor especificado de π (3.14 vs 22/7)",null],[1,"A Tsz Tung abre as pernas de um compasso a uma distância de 3 cm para desenhar um círculo. Qual é o perímetro deste círculo em cm? (Considere π = 3.14)","18.84 cm",["6 cm","9.42 cm","28.26 cm"],"Abertura entre as pernas do compasso = raio r = 3 cm; perímetro = 3 × 2 × 3.14 = 18.84 cm. | Critério de correção: Cotação total por selecionar 18.84 cm; 9.42 trata erradamente a abertura como diâmetro e 28.26 calcula erradamente a área.","mc","A distância entre as pernas do compasso é o raio, não o diâmetro",null],[1,"Qual das seguintes fórmulas sobre um círculo está CORRETA?","Circunferência = Raio × 2 × π",["Raio = Diâmetro × 2","Raio = Circunferência ÷ π","π = Diâmetro ÷ Circunferência"],"Circunferência C = Diâmetro × π = Raio × 2 × π; todas as outras opções estão invertidas ou falta-lhes × 2 / ÷ 2. | Critério de correção: Cotação total por selecionar Circunferência = Raio × 2 × π.","mc","Verificação conceptual das fórmulas da circunferência e de π",null],[1,"O perímetro de uma folha circular de papel é 31.4 cm. O seu raio é ______ cm. (Considere π = 3.14)","5",[],"Diâmetro = 31.4 ÷ 3.14 = 10 cm; raio = 10 ÷ 2 = 5 cm. | Critério de correção: Esquecer-se de dividir por 2 e responder o diâmetro 10 cm recebe 0 pontos.","fill","Calcular o raio a partir do perímetro (lembrar-se de dividir por 2 depois de dividir por π)",null],[1,"Uma roda de bicicleta com um diâmetro de 58 cm dá 5 voltas completas em terreno plano. Ela avança ______ cm. (Considere π = 3.14)","910.6",[],"Distância percorrida = 58 × 3.14 × 5 = 290 × 3.14 = 910.6 cm. | Critério de correção: Cotação total pela resposta correta.","fill","Distância percorrida por uma roda que dá 5 voltas",null],[1,"Um fio de cobre tem 62.8 cm de comprimento. Quantos anéis circulares de cobre de raio 5 cm podem ser feitos exatamente com ele? (Considere π = 3.14)","2 anéis",[],"Número de anéis: 62.8 ÷ (5 × 2 × 3.14) = 62.8 ÷ 31.4 = 2 (anéis)\nResposta: Podem ser feitos exatamente 2 anéis circulares de cobre. | Critério de correção: Deve usar parênteses ao dividir pelo perímetro de um anel.","word","Dividir o comprimento total do fio pelo perímetro de um círculo para encontrar o número de anéis",null],[1,"Se cada lado de um quadrado (ou o raio de um círculo) for ampliado para 2 vezes o seu comprimento original, a sua área passa a ser quantas vezes a sua área original?","4 vezes",["2 vezes","6 vezes","8 vezes"],"A área é proporcional ao quadrado do comprimento do lado (ou do raio): 2 × 2 = 4 vezes. | Critério de correção: Cotação total por selecionar 4 vezes.","mc","Duplicar o lado / raio quadruplica a área",null],[1,"Um trapézio tem uma base menor de 5 cm e uma base maior de 6 cm (a altura do trapézio não é apresentada). Qual é a área deste trapézio?","Não pode ser calculado",["5.5 cm²","11 cm²","22 cm²"],"Área de um trapézio = (base menor + base maior) × altura ÷ 2. Sem a altura, a área não pode ser calculada. | Critério de correção: Cotação total por selecionar Não pode ser calculado; os exames de HK testam frequentemente 'informação insuficiente'.","mc","Verificação lógica: falta a altura do trapézio significa que a área não pode ser calculada",null],[2,"A figura à direita é um quadrado que contém um triângulo cuja base coincide com o lado inferior do quadrado e cujo vértice superior assenta no lado oposto. Sabendo que a área do triângulo é 390 cm² e a sua altura é 26 cm, qual é o comprimento do lado do quadrado em cm?","30 cm",[],"A base do triângulo é igual ao comprimento do lado do quadrado: 390 × 2 ÷ 26 = 780 ÷ 26 = 30 (cm)\nResposta: O comprimento do lado do quadrado é 30 cm. | Critério de correção: Esquecer-se de multiplicar por 2 e responder 15 cm recebe 0 pontos.","word","Trabalhar de trás para a frente a partir da área do triângulo inscrito para encontrar o lado do quadrado",{"kind":"square_with_inscribed_tri","triAreaCm2":390,"triHeightCm":26}],[1,"O perímetro de um quadrado é 44 cm. A sua área é ______ cm².","121",[],"Comprimento do lado = 44 ÷ 4 = 11 cm; área = 11 × 11 = 121 cm². | Critério de correção: Cotação total pela resposta correta.","fill","Revisão: calcular a área de um quadrado a partir do seu perímetro",null],[2,"Um quadrado tem lado de 16 cm. Um par dos seus lados paralelos é encurtado para 0.25 vezes o seu comprimento original (enquanto o outro par permanece inalterado). O perímetro do retângulo resultante é ______ cm.","40",[],"Par de lados encurtado = 16 × 0.25 = 4 cm; o outro par mantém-se com 16 cm; perímetro do novo retângulo = (16 + 4) × 2 = 40 cm. | Critério de correção: Multiplicar erradamente os quatro lados por 0.25 (respondendo 16 cm) recebe 0 pontos!","fill","Novo perímetro após encurtar apenas um par de lados paralelos de um quadrado para 0.25 vezes",null]],"MATH-P6-09-CIRCAREA":[[1,"Um jardim circular tem um diâmetro de 56 m. É colocada relva artificial que custa $30 por metro quadrado sobre todo o jardim. Quanto custa no total? (Considere π = 22/7)","$73 920",[],"Raio = 56 ÷ 2 = 28 (m)\nÁrea do círculo = 28 × 28 × 22/7 = 2464 (m²)\nCusto total: 2464 × 30 = 73 920 (dólares)\nResposta: Custa $73 920 no total. | Critério de correção: Elevar diretamente ao quadrado o diâmetro 56 (56 × 56 × 22/7) recebe 0 pontos!","word","Fórmula da área do círculo (dividir primeiro o diâmetro por 2 para obter o raio) combinada com o custo da relva",null],[2,"Na figura à direita, a parte central é um quadrado de lado 10 cm, e um quarto de círculo de raio 10 cm está unido tanto ao lado esquerdo como ao lado direito. A área total da figura sombreada é ______ cm². (Considere π = 3.14)","257",[],"Dois quartos de círculo combinam-se para formar 1 semicírculo: área do semicírculo = 10 × 10 × 3.14 ÷ 2 = 157 cm²; área do quadrado = 10 × 10 = 100 cm²; área total = 100 + 157 = 257 cm². | Critério de correção: Cotação total pela resposta correta.","fill","Área total de quadrado mais dois quartos de círculo (formando um semicírculo)",{"kind":"square_plus_two_quarters_area","sideCm":10,"pi":"3.14"}],[3,"Um canteiro circular tem um raio de 6 m. Um caminho circular de gravilha com 4 m de largura é construído à volta do exterior do canteiro (formando uma coroa circular). A área deste caminho de gravilha é ______ m². (Considere π = 3.14)","200.96",[],"Raio exterior R = 6 + 4 = 10 m, raio interior r = 6 m;\nÁrea da coroa circular = (10² - 6²) × 3.14 = (100 - 36) × 3.14 = 64 × 3.14 = 200.96 m²! | Critério de correção: O erro mais comum é calcular (10 - 6)² × 3.14 = 50.24 (0 pontos)!","fill","Área da coroa circular: π(R² - r²), NÃO π(R - r)²!",{"kind":"concentric_ring_area","outerRCm":10,"innerRCm":6,"pi":"3.14"}],[3,"O maior círculo possível (círculo inscrito) é recortado de um cartão quadrado de lado 20 cm (Considere π = 3.14):\n(a) A área total dos quatro cantos restantes (região sombreada) é ______ cm²;\n(b) O perímetro total da região sombreada restante é ______ cm.","(a) 86; (b) 142.8",[],"(a) Área do quadrado = 20 × 20 = 400 cm²; raio do círculo = 10 cm, área do círculo = 10 × 10 × 3.14 = 314 cm²; área sombreada = 400 - 314 = 86 cm².\n(b) O perímetro sombreado é constituído pelos 4 lados exteriores do quadrado MAIS o perímetro do círculo interior: 20 × 4 + 20 × 3.14 = 80 + 62.8 = 142.8 cm! | Critério de correção: A alínea (b) é uma armadilha clássica de exames de escolas de topo: recortar o círculo interior aumenta o perímetro em toda uma circunferência!","fill","Quadrado menos círculo inscrito: tanto a área dos cantos sombreados como o perímetro sombreado",{"kind":"square_minus_circle_corners","squareSideCm":20,"pi":"3.14"}]],"MATH-P6-08-SEMIARC":[[2,"Calcule o perímetro do semicírculo à direita (diâmetro = 28 m, considere π = 22/7): o perímetro é ______ m.","72",[],"Perímetro do semicírculo = metade do perímetro do círculo + 1 diâmetro = 28 × (22/7) ÷ 2 + 28 = 44 + 28 = 72 m! | Critério de correção: Esquecer-se de somar o diâmetro e escrever apenas o comprimento do arco 44 m recebe 0 pontos! (Principal linha vermelha de geometria em HK)","fill","Linha vermelha do perímetro do semicírculo: tem de voltar a somar o diâmetro!",{"kind":"semicircle_perimeter","diameterM":28,"pi":"22/7"}],[2,"Calcule o perímetro de um quarto de círculo (setor de 90°) com um raio de 10 cm (Considere π = 3.14): o perímetro é ______ cm.","35.7",[],"Comprimento do arco de um quarto de círculo = 10 × 2 × 3.14 ÷ 4 = 15.7 cm; tem de somar os dois raios: 15.7 + 10 + 10 = 35.7 cm! | Critério de correção: Esquecer ambos os raios (15.7) ou somar apenas um raio (25.7) recebe 0 pontos.","fill","Perímetro do quarto de círculo: tem de voltar a somar AMBOS os raios!",{"kind":"quarter_circle_perimeter","radiusCm":10,"pi":"3.14"}],[2,"A figura à direita é formada por um quadrado de lado 10 m e um semicírculo unido ao seu lado superior. O perímetro de toda a figura composta é ______ m. (Considere π = 3.14)","45.7",[],"O lado de união de 10 m fica no interior da figura e NÃO é contado! O contorno exterior é composto pelo arco semicircular mais 3 lados do quadrado: 10 × 3.14 ÷ 2 + 10 × 3 = 15.7 + 30 = 45.7 m. | Critério de correção: Erro comum: contar 4 lados do quadrado (incluindo a linha interna de união) para obter 55.7 m (0 pontos)!","fill","Perímetro de semicírculo unido a quadrado: não conte o diâmetro interno de união!",{"kind":"semicircle_plus_square_perim","sideM":10,"pi":"3.14"}]],"MATH-P6-06-VOLWATER":[[1,"Uma caixa de cartão com forma de paralelepípedo tem 30 cm de comprimento, 25 cm de largura e 10 cm de altura. O seu volume é ______ cm³, o que equivale a ______ L.","7500, 7.5",[],"Volume = 30 × 25 × 10 = 7500 cm³; como 1000 cm³ = 1 L, equivale a 7.5 L. | Critério de correção: 1 ponto por cada espaço.","fill","Volume do paralelepípedo e conversão para litros (1000 cm³ = 1 L)",null],[1,"A figura à direita é um sólido em degrau 3-D: a camada inferior tem 6 cm de comprimento, 6 cm de largura e 6 cm de altura; a camada superior tem 6 cm de comprimento, 4 cm de largura e 3 cm de altura. O volume de todo o sólido é ______ cm³.","288",[],"Volume da camada inferior = 6 × 6 × 6 = 216 cm³; volume da camada superior = 6 × 4 × 3 = 72 cm³; volume total = 216 + 72 = 288 cm³. | Critério de correção: Cotação total pela resposta correta.","fill","Método da decomposição para calcular o volume de um sólido em degrau 3-D",{"kind":"stepped_3d_volume","baseL":6,"baseW":6,"lowerH":6,"upperW":4,"upperH":3}],[1,"Um copo graduado de 1000 mL contém originalmente 450 mL de água. Depois de 2 ursinhos de peluche idênticos serem completamente submersos na água, o nível da água sobe até à marca dos 790 mL. Usando o método de deslocamento de água, o volume de CADA ursinho de peluche é ______ cm³.","170",[],"1 mL = 1 cm³; volume total de 2 ursinhos de peluche = 790 - 450 = 340 cm³; volume de 1 ursinho de peluche = 340 ÷ 2 = 170 cm³. | Critério de correção: Esquecer-se de dividir por 2 e responder 340 cm³ recebe 0 pontos.","fill","Método de deslocamento de água num copo graduado: calcular o volume de 1 objeto (tem de dividir por 2)",{"kind":"displacement_cup","maxMl":1000,"beforeMl":450,"afterMl":790,"itemCount":2,"itemName":"ursinho de peluche"}],[1,"São despejados 4.5 L de água num aquário vazio em forma de paralelepípedo com comprimento interno de 30 cm, largura de 20 cm e altura de 15 cm. A profundidade da água é ______ cm.","7.5",[],"4.5 L = 4500 cm³; profundidade da água = 4500 ÷ (30 × 20) = 4500 ÷ 600 = 7.5 cm (a altura do aquário de 15 cm é um dado distrator, servindo apenas para confirmar que não transborda). | Critério de correção: Cotação total pela resposta correta.","fill","Calcular a profundidade da água a partir da área da base do aquário e do volume de água em litros",null],[1,"Uma barra de madeira em forma de paralelepípedo com uma secção transversal de 2 cm × 2 cm pode ser cortada exatamente em 56 cubos de madeira, cada um com um volume de 8 cm³. Qual é o comprimento desta barra de madeira em cm?","112 cm",["56 cm","98 cm","224 cm"],"Cada cubo tem volume 8 cm³ (aresta de 2 cm), logo 56 cubos têm volume total 56 × 8 = 448 cm³; comprimento da barra = 448 ÷ (2 × 2) = 112 cm (ou simplesmente 2 × 56 = 112 cm). | Critério de correção: Cotação total por selecionar 112 cm.","mc","Barra em forma de paralelepípedo cortada em 56 cubos de volume 8 cm³ para encontrar o comprimento da barra",{"kind":"wood_bar_cut_cubes","crossSection":[2,2],"cubeCount":56,"cubeVol":8}],[1,"Uma caixa cúbica de madeira tem um volume de 64 cm³. O comprimento da sua aresta é ______ cm, e a área total da superfície das suas 6 faces é ______ cm².","4, 96",[],"Como 4 × 4 × 4 = 64, o comprimento da aresta é 4 cm; cada face tem 4 × 4 = 16 cm², logo as 6 faces têm uma área total de 16 × 6 = 96 cm². | Critério de correção: 1 ponto por cada espaço.","fill","Encontrar o comprimento da aresta a partir do volume do cubo (64 = 4 × 4 × 4) e a área total da superfície",null],[1,"Um sólido de duas camadas é construído com cubos unitários de 1 cm³: a camada inferior tem 4 filas × 3 colunas e a camada superior cobre apenas a metade esquerda da camada inferior com 2 filas × 3 colunas. O volume deste sólido é ______ cm³.","18",[],"A camada inferior tem 4 × 3 = 12 cubos, a camada superior tem 2 × 3 = 6 cubos, volume total = 18 cm³. | Critério de correção: Cotação total pela resposta correta.","fill","Contagem de cubos unitários num sólido 3-D de duas camadas",null],[1,"As capacidades de três garrafas de água são: Garrafa P (1 1/10 L), Garrafa Q (1.18 L) e Garrafa R (4/5 L). Qual garrafa tem a capacidade MAIS PRÓXIMA de 1 L? Garrafa ______.","P",[],"Diferenças em relação a 1 L: P difere em 0.1 L, Q difere em 0.18 L, R (0.8 L) difere em 0.2 L; portanto, a Garrafa P é a mais próxima de 1 L. | Critério de correção: Cotação total pela resposta correta.","fill","Comparar capacidades fracionárias e decimais mais próximas de 1 L",null],[2,"Um aquário em forma de paralelepípedo tem comprimento interno da base de 15 cm e largura de 12 cm, e contém água até uma profundidade de 10 cm. Depois de retirar uma bola de cristal completamente submersa com volume de 216 cm³, o nível da água no aquário DESCE PARA ______ cm.","8.8",[],"Descida do nível da água = 216 ÷ (15 × 12) = 216 ÷ 180 = 1.2 cm;\nA pergunta pede a que profundidade DESCE PARA: 10 - 1.2 = 8.8 cm! | Critério de correção: Confunde-se facilmente com 'desce em 1.2 cm' sem subtrair de 10 (0 pontos)!","fill","Método de deslocamento de água: distinguir entre 'desce em' e 'desce para'!",null],[2,"Um aquário com comprimento interno de 20 cm, largura de 15 cm e altura de 12 cm contém água até uma profundidade de 10 cm. Depois de um grande bloco de ferro ficar completamente submerso no aquário, transbordam 250 mL de água. Qual é o volume deste bloco de ferro em cm³?","850 cm³",[],"Altura do espaço vazio acima da água = 12 - 10 = 2 cm, volume do espaço vazio = 20 × 15 × 2 = 600 cm³;\nVolume do bloco de ferro = espaço vazio preenchido + água transbordada = 600 + 250 = 850 (cm³)\nResposta: O volume deste bloco de ferro é 850 cm³. | Critério de correção: Responder apenas a água transbordada 250 cm³ recebe 0 pontos!","word","Deslocamento com transbordo: volume do objeto = espaço vazio + água transbordada!",null],[2,"Cada uma das 6 faces de um cubo de madeira tem 1 ponto desenhado. Agora, 3 desses cubos são colados em fila para formar um paralelepípedo. Quantos pontos ficam visíveis na superfície exterior do novo sólido? ______ pontos.","14",[],"3 cubos têm originalmente 3 × 6 = 18 faces; colá-los em fila cria 2 junções que cobrem 2 × 2 = 4 faces; pontos visíveis = 18 - 4 = 14. | Critério de correção: Calcular 18 - 2 = 16 (cada junção cobre 2 faces, não 1) recebe 0 pontos.","fill","Colar cubos reduz as faces da superfície em 2 faces por junção",null],[2,"Um tanque de água em forma de paralelepípedo tem uma área da base interna de 240 cm². Depois de colocar várias esferas de aço com volume de 40 cm³ cada uma no tanque (todas completamente submersas sem transbordar), o nível da água sobe 1.5 cm. Foram colocadas no tanque um total de ______ esferas de aço.","9",[],"Volume de água deslocada = 240 × 1.5 = 360 cm³; número de esferas de aço = 360 ÷ 40 = 9. | Critério de correção: Cotação total pela resposta correta.","fill","Trabalhar de trás para a frente a partir da subida do nível da água para encontrar o número de objetos submersos",null],[3,"Uma caixa de madeira em forma de paralelepípedo ABERTA NO TOPO (sem tampa) é feita de tábuas de madeira com 2 cm de espessura. Medida pelo exterior, a caixa tem 34 cm de comprimento, 24 cm de largura e 17 cm de altura. Qual é a capacidade desta caixa de madeira sem tampa em mL?","9000 mL",[],"Dimensões internas: comprimento interno = 34 - 2 × 2 = 30 cm, largura interna = 24 - 2 × 2 = 20 cm;\nComo a caixa NÃO TEM TAMPA, não há tábua no topo, pelo que se subtrai a espessura apenas UMA VEZ para a altura interna: 17 - 2 = 15 cm!\nCapacidade = 30 × 20 × 15 = 9000 cm³ = 9000 mL.\nResposta: A capacidade desta caixa de madeira sem tampa é 9000 mL. | Critério de correção: Subtrair duas vezes a espessura à altura (17 - 4 = 13 → 7800 mL) recebe 0 pontos!","word","Linha vermelha crítica de exame: caixa espessa sem tampa (subtrair 2× a espessura no comprimento e largura, apenas 1× na altura!)",null],[3,"Uma caixa de cartão em forma de paralelepípedo tem dimensões internas de 17 cm de comprimento, 13 cm de largura e 10 cm de altura. Cubos de madeira com 3 cm de aresta são arrumados dentro da caixa (os cubos não podem ser cortados). No máximo, podem ser arrumados ______ cubos de madeira lá dentro.","60",[],"Deve arredondar por defeito ao longo de cada dimensão separadamente:\nAo longo do comprimento: 17 ÷ 3 = 5 cubos (sobram 2 cm, não cabe outro);\nAo longo da largura: 13 ÷ 3 = 4 cubos (sobra 1 cm);\nAo longo da altura: 10 ÷ 3 = 3 cubos (sobra 1 cm);\nNúmero máximo = 5 × 4 × 3 = 60 cubos! | Critério de correção: Dividir o volume grande pelo volume pequeno (17 × 13 × 10) ÷ 27 ≈ 81 cubos recebe 0 pontos!","fill","Linha vermelha crítica de exame: empacotar cubos exige arredondar por defeito em cada dimensão, nunca dividir volumes!",null]],"MATH-P6-10-SPEED":[[1,"Complete o seguinte: (a) Tempo = 2 h, velocidade = 17 km/h → distância = ______ km; (b) Distância = 96 km, velocidade = 32 km/h → tempo = ______ h; (c) Distância = 18 m, tempo = 4.5 s → velocidade = ______ m/s.","(a) 34; (b) 3; (c) 4",[],"(a) 17 × 2 = 34 km; (b) 96 ÷ 32 = 3 h; (c) 18 ÷ 4.5 = 4 m/s. | Critério de correção: 1 ponto por cada espaço.","fill","Fórmula básica de velocidade-distância-tempo (Distância = Velocidade × Tempo)",null],[1,"Qual das seguintes unidades é a mais adequada para expressar a velocidade de um camião a circular numa autoestrada?","km/h",["m/s","h/km","km/s"],"As velocidades de veículos são expressas em quilómetros por hora (km/h); corrida ou natação usam normalmente metros por segundo (m/s). | Critério de correção: Cotação total por selecionar km/h.","mc","Noção das unidades de velocidade comuns para veículos",null],[1,"A Hei Ching terminou uma prova de natação de 50 m mariposa em 40 segundos. Qual foi a sua velocidade média em m/s?","1.25 m/s",["0.8 m/s","1.5 m/s","2 m/s"],"Velocidade = Distância ÷ Tempo = 50 ÷ 40 = 1.25 m/s. | Critério de correção: Cotação total por selecionar 1.25 m/s; o distrator 0.8 vem de 40 ÷ 50 (fórmula invertida!).","mc","Velocidade média (50 m ÷ 40 s = 1.25 m/s)",null],[1,"Converta as unidades de tempo: (a) 0.6 horas = ______ minutos; (b) 190 minutos = ______ horas (apresente a resposta como um número misto na sua forma mais simples); (c) 672 minutos = ______ horas (apresente a resposta como um decimal).","(a) 36; (b) 3 1/6; (c) 11.2",[],"(a) 0.6 × 60 = 36 minutos; (b) 190 ÷ 60 = 3 10/60 = 3 1/6 horas; (c) 672 ÷ 60 = 11.2 horas. | Critério de correção: Usar base 100 em (a) e escrever 60 min ou 6 min recebe 0 pontos.","fill","Converter horas decimais e fracionárias para minutos (base 60, não base 100!)",null],[1,"O irmão mais novo passou 8/15 de hora a fazer os trabalhos de casa hoje e terminou às `5:15 p.m.` A que horas começou a fazer os trabalhos de casa?","4:43 p.m.",["5:47 p.m.","4:45 p.m.","4:37 p.m."],"8/15 de hora = (8/15) × 60 = 32 minutos; 5:15 p.m. menos 32 minutos = 4:43 p.m. | Critério de correção: Cotação total por selecionar 4:43 p.m.","mc","Converter horas fracionárias para minutos e trabalhar de trás para a frente para encontrar a hora de início",null],[1,"O Sr. Chan conduz de casa para a escola, uma distância total de 13 km 200 m, a uma velocidade média de 44 km/h. Quantas horas demora todo o percurso?","0.3 horas (ou 3/10 de hora / 18 minutos)",[],"13 km 200 m = 13.2 km.\nTempo gasto: 13.2 ÷ 44 = 0.3 (horas)\nResposta: Todo o percurso demora 0.3 horas. | Critério de correção: Não converter para 13.2 km (por exemplo, usar 13.02 ou 13200 ÷ 44) recebe 0 pontos.","word","Converter distância composta (13 km 200 m) para km decimais antes de calcular o tempo",null],[1,"A Sum Yuet anda de bicicleta do museu para o parque passando pelo centro desportivo (museu ao centro desportivo: 1.4 km; centro desportivo ao parque: 2.6 km; há também uma estrada direta de 2.7 km entre o parque e o museu). A sua velocidade média em todo o passeio é de 16 km/h. Quantas horas demora neste passeio de bicicleta?","0.25 horas (ou 1/4 de hora)",[],"2.7 km é informação redundante porque ela não seguiu por essa estrada; distância real = 1.4 + 2.6 = 4 km.\nTempo gasto: (1.4 + 2.6) ÷ 16 = 4 ÷ 16 = 0.25 (horas)\nResposta: Ela demora 0.25 horas no total. | Critério de correção: Somar a estrada não usada de 2.7 km recebe 0 pontos.","word","Distrator de percurso redundante: contar apenas o percurso efetivamente percorrido",null],[1,"Um caracol rasteja 7.1 m ao longo da borda de um vaso de flores a uma velocidade de 0.1 m/s. Ele rasteja durante ______ segundos no total.","71",[],"Tempo = 7.1 ÷ 0.1 = 71 segundos. | Critério de correção: Cotação total pela resposta correta.","fill","Dividir a distância decimal por 0.1 m/s para encontrar o tempo",null],[1,"Os tempos gastos por quatro alunos para montar um carro modelo são: Ho Ching 1 hora, Wing Hei 98 minutos, Ngo Ka 1 1/2 horas e Miu Yan 56 minutos. Qual aluno demorou mais tempo?","Wing Hei",["Ho Ching","Ngo Ka","Miu Yan"],"Converta todos para minutos: Ho Ching 60 min, Wing Hei 98 min, Ngo Ka 90 min, Miu Yan 56 min; portanto, Wing Hei demorou mais tempo. | Critério de correção: Cotação total por selecionar Wing Hei.","mc","Comparar tempos dados numa mistura de horas e minutos",null],[2,"O Yuen Pan e o Chi Wang participam juntos numa corrida de longa distância às velocidades médias de 12 km/h e 8.5 km/h, respetivamente. O Yuen Pan termina primeiro em 2 horas. A quantos km está o Chi Wang da linha de chegada nesse momento?","7 km",["3.5 km","17 km","24 km"],"Distância total da corrida = 12 × 2 = 24 km; após 2 horas, o Chi Wang correu 8.5 × 2 = 17 km; distância até à linha de chegada = 24 - 17 = 7 km (ou (12 - 8.5) × 2 = 7 km). | Critério de correção: Cotação total por selecionar 7 km; 17 km é a distância já percorrida, não a distância restante!","mc","Dois corredores na mesma corrida: distância restante para o mais lento quando o mais rápido termina",null],[2,"Observe o gráfico de viagem do Sr. Chan entre casa e o parque: sai de casa (0 km) às 09:00 → chega aos 6 km às 09:30 → fica nos 6 km das 09:30 às 09:45 → chega ao parque (12 km) às 10:15 → sai do parque às 10:45 → chega de volta a casa (0 km) às 11:45.\n(a) O Sr. Chan parou durante ______ minutos no caminho para o parque;\n(b) A velocidade média do Sr. Chan de casa até ao parque (incluindo a paragem) foi de ______ km/h;\n(c) A velocidade média do Sr. Chan no regresso a casa a partir do parque foi de ______ km/h.","(a) 15; (b) 9.6; (c) 12",[],"(a) Das 09:30 às 09:45 há uma paragem de 15 minutos;\n(b) Distância total de casa ao parque = 12 km, tempo total das 09:00 às 10:15 = 1.25 horas, velocidade média = 12 ÷ 1.25 = 9.6 km/h (o currículo de HK exige que o tempo de descanso seja incluído no tempo total para a velocidade média!);\n(c) Distância de regresso = 12 km, tempo das 10:45 às 11:45 = 1 hora, velocidade = 12 ÷ 1 = 12 km/h. | Critério de correção: Subtrair o tempo de descanso em (b) e dividir por 1 hora para obter 12 km/h recebe 0 pontos!","fill","Gráfico de viagem: segmento horizontal significa descanso; a velocidade média TEM de incluir o tempo de descanso!",{"kind":"travel_graph","title":"Gráfico de Viagem do Sr. Chan (Casa e Parque)","points":[["09:00",0],["09:30",6],["09:45",6],["10:15",12],["10:45",12],["11:45",0]]}],[2,"Uma chita corre a uma velocidade de 25 m/s e um automóvel circula a uma velocidade de 80 km/h. Qual é mais rápido? (Chita / Automóvel) ______, e a diferença na distância que percorrem por hora é de ______ km.","Chita, 10",[],"Converta 25 m/s para km/h: 25 m por segundo significa que em 1 hora (3600 segundos) percorre 25 × 3600 = 90 000 m = 90 km/h; 90 > 80, logo a chita é mais rápida em 90 - 80 = 10 km por hora. | Critério de correção: 1 ponto por cada espaço; o fator de conversão rápido é × 3.6 (25 × 3.6 = 90 km/h).","fill","Conversão de unidades entre m/s e km/h para comparar velocidades",null],[2,"A distância de casa a Tsing Yi é de 36 km. Se o Sr. Luk conduzir a uma velocidade média de 50 km/h sem parar, conseguirá chegar a Tsing Yi em 40 minutos? Explique porquê.","Não, porque em 40 minutos (2/3 de hora) ele pode percorrer no máximo 50 × 2/3 = 33 1/3 km, que é menos do que 36 km (ou precisa de 36 ÷ 50 = 0.72 horas = 43.2 minutos > 40 minutos)",[],"40 minutos = 40/60 = 2/3 de hora; distância máxima = 50 × 2/3 = 33 1/3 km < 36 km, portanto não consegue. | Critério de correção: A conclusão e a justificação matemática devem ser consistentes para obter a cotação total.","fill","Questão aberta de explicação: 'Consegue chegar em 40 minutos? Porquê?'",null],[3,"Um ciclista pedala da Vila A para a Vila B, que fica a 24 km de distância. A sua velocidade na subida à ida é de 12 km/h, e a sua velocidade na descida na viagem de regresso é de 24 km/h. Qual é a sua velocidade média em km/h para TODA a viagem de ida e volta?","16 km/h",[],"Tempo de ida = 24 ÷ 12 = 2 (horas); tempo de regresso = 24 ÷ 24 = 1 (hora);\nDistância total de ida e volta = 24 × 2 = 48 (km), tempo total = 2 + 1 = 3 (horas);\nVelocidade média de toda a viagem = 48 ÷ 3 = 16 (km/h)!\nResposta: A sua velocidade média em toda a viagem de ida e volta é de 16 km/h. | Critério de correção: Armadilha mais famosa dos exames de HK: calcular a média (12 + 24) ÷ 2 = 18 km/h recebe 0 pontos!","word","Grande armadilha de exame: a velocidade média de ida e volta NÃO é a média aritmética das duas velocidades!",null],[3,"A Vila A e a Vila B estão separadas por 150 km. Às 9:00 a.m., um camião (velocidade 55 km/h) parte da Vila A, e um automóvel (velocidade 70 km/h) parte da Vila B ao mesmo tempo, viajando um em direção ao outro. Eles vão encontrar-se às ______:______ a.m.","10:12",[],"Velocidade combinada = 55 + 70 = 125 km/h; tempo até ao encontro = 150 ÷ 125 = 1.2 horas = 1 hora 12 minutos; 9:00 a.m. + 1 hora 12 minutos = 10:12 a.m. | Critério de correção: Todas as partes devem estar corretas; 0.2 hora = 12 minutos (nunca escreva 20 minutos!).","fill","Problema de encontro viajando um em direção ao outro (distância total ÷ soma das velocidades)",null],[1,"O Wai Hung chegou à escola às 7:55 a.m. e saiu da escola às 3:30 p.m. Ele permaneceu na escola durante ______ horas ______ minutos no total. (Todos os espaços devem estar corretos)","7, 35",[],"3:30 p.m. = 15:30; 15:30 - 07:55 = 7 horas 35 minutos. | Critério de correção: Todos os espaços devem estar corretos para obter cotação.","fill","Calcular o tempo decorrido na escola de a.m. para p.m.",null],[2,"A mãe começou a carregar o telemóvel às 8:27 p.m. Quando verificou o telemóvel às 11:03 p.m. do mesmo dia, verificou que JÁ estava totalmente carregado. Qual dos seguintes PODERIA ser o tempo real necessário para carregar o telemóvel?","2 horas 31 minutos",["2 horas 42 minutos","3 horas 06 minutos","3 horas 24 minutos"],"Das 8:27 p.m. às 11:03 p.m. são 2 horas 36 minutos; como já estava totalmente carregado quando foi verificado, o tempo real de carregamento deve ser ≤ 2 horas 36 minutos, pelo que apenas 2 horas 31 minutos é possível! | Critério de correção: Cotação total por selecionar 2 horas 31 minutos; questão inteligente de raciocínio temporal da vida real de HK!","mc","Raciocínio temporal lógico: o tempo real de carregamento deve ser menor ou igual ao tempo decorrido",null]],"MATH-P6-05-EQUATION2":[[1,"Resolva a equação: 5r - 10.2 = 3.3, r = ______.","2.7",[],"5r = 3.3 + 10.2 = 13.5; r = 13.5 ÷ 5 = 2.7. | Critério de correção: Cotação total pela resposta correta.","fill","Equação de dois passos com decimais",null],[1,"Resolva a equação: p / 5 - 8.1 = 1.4, p = ______.","47.5",[],"p / 5 = 1.4 + 8.1 = 9.5; p = 9.5 × 5 = 47.5. | Critério de correção: Cotação total pela resposta correta.","fill","Equação decimal envolvendo divisão",null],[1,"Resolva as seguintes equações: (a) M × 15% = 6, M = ______; (b) k × 120% + 6 = 66, k = ______.","(a) 40; (b) 50",[],"(a) M = 6 ÷ 0.15 = 40; (b) 1.2k = 60, k = 60 ÷ 1.2 = 50. | Critério de correção: 1 ponto por cada espaço.","fill","Equações de um passo e de dois passos com percentagens",null],[1,"Resolva a equação: (B - 100) × 70% = 350, B = ______.","600",[],"B - 100 = 350 ÷ 0.7 = 500; B = 500 + 100 = 600. | Critério de correção: Cotação total pela resposta correta.","fill","Equação de percentagem com parênteses",null],[1,"Resolva a equação: (57 - T) / 3 = 9, T = ______.","30",[],"57 - T = 9 × 3 = 27; T = 57 - 27 = 30. | Critério de correção: Erro comum de sinal dá 57 + 27 = 84 (0 pontos).","fill","Equação fracionária em que a incógnita é o subtrativo",null],[1,"Resolva a equação: 7(w + 14.5) / 5 = 28, w = ______.","5.5",[],"7(w + 14.5) = 28 × 5 = 140; w + 14.5 = 140 ÷ 7 = 20; w = 20 - 14.5 = 5.5. | Critério de correção: Cotação total pela resposta correta.","fill","Equação fracionária com parênteses e constante decimal",null],[1,"Resolva a equação: 3w - 24/25 = 45, w = ?","15.32",["15.33","15.34","16.57"],"24/25 = 0.96; 3w = 45 + 0.96 = 45.96; w = 45.96 ÷ 3 = 15.32. | Critério de correção: Cotação total por selecionar 15.32.","mc","Resolver equação com fração convertida em decimal (24/25 = 0.96)",null],[1,"Um pacote de meias contém 3 pares e custa originalmente $30 por pacote. Após um desconto, cada pacote é vendido por $k, tornando o preço médio de $6 por par. Qual das seguintes equações pode ser usada para encontrar o preço de venda com desconto k de cada pacote de meias?","k / 3 = 6",["30 - k = 6","3k = 6","6k = 30"],"O preço original $30 é um dado distrator; cada pacote com desconto custa $k para 3 pares, logo o preço médio por par é k / 3 = 6. | Critério de correção: Cotação total por selecionar k / 3 = 6.","mc","Selecionar a equação correta ignorando o preço original redundante",null],[1,"Cada caderno custa $23.5 e cada lápis custa $4.5. O Siu Chun comprou 1 caderno e vários lápis, pagando $50.5 no total. Quantos lápis comprou o Siu Chun? (Deve resolver montando uma equação)","6 lápis",[],"Seja y o número de lápis que o Siu Chun comprou.\n23.5 + 4.5y = 50.5\n4.5y = 27\ny = 6\nResposta: O Siu Chun comprou 6 lápis. | Critério de correção: Deve definir uma incógnita e montar uma equação; método aritmético recebe 0 pontos.","word","Problema de texto por equação: 1 caderno e vários lápis",null],[1,"Num cinema, o número de espectadores do sexo masculino é 125% do número de espectadores do sexo feminino. Sabendo que há 120 espectadores do sexo masculino, quantos espectadores do sexo feminino há no cinema? (Deve resolver montando uma equação)","96 pessoas",[],"Seja x o número de espectadores do sexo feminino no cinema.\n125% x = 120\n1.25x = 120\nx = 96\nResposta: Há 96 espectadores do sexo feminino no cinema. | Critério de correção: Deve definir uma incógnita e montar uma equação; calcular erradamente 120 × 125% = 150 recebe 0 pontos.","word","Equação de percentagem inversa: público masculino é 125% do público feminino",null],[2,"Se 2(R + 8) / 5 = 8, qual é o valor de '1.5R'?","18",["12","32","48"],"Resolva primeiro para R: 2(R + 8) = 40 → R + 8 = 20 → R = 12;\nA pergunta pede 1.5R = 1.5 × 12 = 18! | Critério de correção: Cotação total por selecionar 18; muitos alunos param depois de encontrar R = 12 e escolhem 12!","mc","Resolver para R e depois substituir para encontrar 1.5R (armadilha de dois passos!)",null],[2,"A irmã mais nova tinha originalmente Y rebuçados. Deu 2/3 deles ao irmão mais novo e depois comeu 3 dos rebuçados restantes. Expresse o número de rebuçados que lhe restam na forma algébrica mais simples: ______ rebuçados.","Y / 3 - 3 (ou 1/3 Y - 3)",[],"Depois de dar 2/3, sobra 1 - 2/3 = 1/3, ou seja, Y/3 rebuçados; depois de comer mais 3, restam Y/3 - 3 rebuçados. | Critério de correção: Escrever 2Y/3 - 3 (usando a quantidade dada em vez da restante) recebe 0 pontos!","fill","Expressão algébrica de dois passos com resto fracionário (dar 2/3 deixa 1/3!)",null],[2,"A base menor de um trapézio mede 5 cm, a base maior mede 1.5 vezes a base menor e a área do trapézio é 37.5 cm². Qual é a altura deste trapézio em cm? (Deve resolver montando uma equação)","6 cm",[],"Base maior = 5 × 1.5 = 7.5 cm; seja h cm a altura do trapézio.\n(5 + 7.5) × h ÷ 2 = 37.5\n12.5h = 75\nh = 6\nResposta: A altura deste trapézio é 6 cm. | Critério de correção: Deve resolver usando uma equação; desconte pontos se esquecer de multiplicar por 2.","word","Geometria por equação: encontrar a altura do trapézio quando a base maior é 1.5× a base menor",null],[2,"O Siu Ming tem $P. Ele divide o dinheiro igualmente em três partes, dá uma parte ao irmão mais novo, fica com duas partes para si e gasta $50 da sua parte para comprar fruta. Qual expressão algébrica representa a quantia de dinheiro que resta ao Siu Ming?","2P/3 - 50",["3P/2 - 50","P/3 - 50","(2P - 50)/3"],"Ele fica com 2/3 de P, que é $2P/3, e depois subtrai $50 para obter 2P/3 - 50. | Critério de correção: Cotação total por selecionar 2P/3 - 50.","mc","Expressão algébrica para dividir em partes e gastar (2P/3 - 50)",null],[3,"Sabendo que 67 = 7.7 + (★ / 11) ÷ (5 / 11), qual é o valor de ★?","296.5",["373.5","343.5","303"],"Simplifique primeiro (★/11) ÷ (5/11) = ★/5;\n★/5 = 67 - 7.7 = 59.3;\n★ = 59.3 × 5 = 296.5! | Critério de correção: Cotação total por selecionar 296.5; cancelar o denominador 11 é o passo-chave.","mc","Equação mista de decimal e divisão de frações para encontrar o símbolo desconhecido",null],[3,"A receita de uma loja de brinquedos este ano aumentou 25% em comparação com o ano passado. A sua receita este ano é de $150 000. Qual foi a sua receita no ano passado? (Deve resolver montando uma equação)","$120 000",[],"Seja $x a receita do ano passado.\nx × (1 + 25%) = 150 000\n1.25x = 150 000\nx = 120 000\nResposta: A sua receita no ano passado foi de $120 000. | Critério de correção: Calcular erradamente 150 000 × (1 - 25%) = $112 500 recebe 0 pontos!","word","Aumento percentual inverso por equação combinando termos semelhantes (x + 25%x = 1.25x)",null],[1,"Resolva a equação: 1.8E + 1.2 = 10.2, E = ______.","5",[],"1.8E = 10.2 - 1.2 = 9; E = 9 ÷ 1.8 = 5. Verificação: 1.8 × 5 + 1.2 = 9 + 1.2 = 10.2. | Critério de correção: Cotação total pela resposta correta.","fill","Resolver equação decimal de dois passos e verificar",null]],"MATH-P6-15-AVERAGE":[[1,"(a) Calcule a média de 33, 34, 35, 36 e 37: ______; (b) Calcule a média de 24, 26, 28 e 30: ______.","(a) 35; (b) 27",[],"A média de uma sequência aritmética é igual a (primeiro + último) ÷ 2: (a) (33 + 37) ÷ 2 = 35; (b) (24 + 30) ÷ 2 = 27. | Critério de correção: 1 ponto por cada espaço.","fill","Média rápida de números igualmente espaçados (o valor do meio é a média)",null],[2,"(a) Calcule a média de 11, 17, 12, 0, 14 e 6: ______; (b) Calcule a média de 86, 90, 0 e 76: ______.","(a) 10; (b) 63",[],"(a) Há 6 números (o 0 TEM de ser contado!): (11 + 17 + 12 + 0 + 14 + 6) ÷ 6 = 60 ÷ 6 = 10;\n(b) Há 4 números: (86 + 90 + 0 + 76) ÷ 4 = 252 ÷ 4 = 63. | Critério de correção: Omitir o 0 da contagem (dividir por 5 ou 3) recebe 0 pontos!","fill","Linha vermelha de média em exames de HK: '0' TEM de ser incluído na contagem (denominador)!",null],[1,"Calcule a média dos seguintes seis números: 22, 0, 5.5, 5.5, 9, 9. A média é ______.","8.5",[],"Soma = 22 + 0 + 5.5 + 5.5 + 9 + 9 = 51; média = 51 ÷ 6 = 8.5. | Critério de correção: Ignorar o 0 e dividir por 5 dá 10.2 (0 pontos).","fill","Média de decimais incluindo 0 no denominador",null],[1,"A nota média da Siu Ling em cinco ditados de Inglês é de 89 pontos. As suas notas nos primeiros quatro ditados são 82, 95, 92 e 86. Quantos pontos obteve no seu quinto ditado?","90 pontos",[],"Nota do quinto ditado: 89 × 5 - (82 + 95 + 92 + 86) = 445 - 355 = 90 (pontos)\nResposta: Ela obteve 90 pontos no seu quinto ditado. | Critério de correção: É necessária a expressão horizontal completa, passos e frase de resposta final.","word","Encontrar a quinta nota dada a média de cinco notas e as primeiras quatro notas",null],[1,"Há 3765 residentes idosos numa comunidade, e a sua idade média é de 65 anos. Supondo que todos os 3765 residentes ainda vivem na comunidade um ano depois, como mudará a sua idade média?","Aumentará 1 ano",["Permanecerá inalterada","Diminuirá 1 ano","Não pode ser calculado"],"Todos envelhecem 1 ano, logo somar 1 a cada valor dos dados aumenta a média em 1 ano (para 66 anos), independentemente do número total 3765. | Critério de correção: Cotação total por selecionar Aumentará 1 ano.","mc","Propriedade de translação da média (somar 1 a todos os valores soma 1 à média)",null],[2,"A altura média de seis alunos é 170 cm. As alturas de cinco deles são 150 cm, 165 cm, 165 cm, 175 cm e 175 cm. Qual é a diferença de altura em cm entre o mais alto e o mais baixo destes seis alunos?","40 cm",[],"Altura do 6.º aluno = 170 × 6 - (150 + 165 + 165 + 175 + 175) = 1020 - 830 = 190 (cm) (o mais alto!)\nDiferença entre o mais alto e o mais baixo: 190 - 150 = 40 (cm)\nResposta: A diferença de altura entre o aluno mais alto e o mais baixo é 40 cm. | Critério de correção: Depois de encontrar a altura do 6.º aluno (190 cm), não se esqueça de subtrair a do mais baixo (150 cm)!","word","Encontrar a altura do 6.º aluno e depois calcular a amplitude (mais alto menos mais baixo)",null],[2,"A média de 9 números é 1.5. Três dos números são todos 2, outros quatro números são todos 1.2, e um número é 0. O último número restante é ______.","2.7",[],"Soma de todos os 9 números = 1.5 × 9 = 13.5; soma dos 8 números conhecidos = 2 × 3 + 1.2 × 4 + 0 = 6 + 4.8 = 10.8; número restante = 13.5 - 10.8 = 2.7. | Critério de correção: Cotação total pela resposta correta.","fill","Subtrair a soma de 8 números agrupados (incluindo 0) do total de 9 números para encontrar o último",null],[2,"A despesa média diária do irmão mais velho de segunda a sexta-feira é de $85. Ele gastou $55 na segunda-feira, $79 na quarta-feira e $205 na sexta-feira, e a sua despesa na quinta-feira foi $12 maior do que na terça-feira.\n(a) A sua despesa na terça-feira foi de $______; (b) A sua despesa na quinta-feira foi de $______.","(a) 37; (b) 49",[],"Despesa total de 5 dias = 85 × 5 = $425; terça + quinta = 425 - (55 + 79 + 205) = $86;\nMétodo da soma e diferença: terça = (86 - 12) ÷ 2 = $37; quinta = 37 + 12 = $49. | Critério de correção: 1 ponto por cada espaço.","fill","Usar a média de 5 dias e a condição de soma-diferença (qui é $12 mais do que ter) para encontrar ambos os dias",null],[2,"A semanada de seis amigos é: Siu Ming $35, Siu Mei $50, Siu Keung $43, Tai Keung $27, Ah Wai $38 e Siu Wah (desconhecida). Se a semanada média dos seis amigos for MAIS de $43 e MENOS de $50, quanto de semanada poderá ter a Siu Wah?","$79",["$52","$115","$150"],"Soma dos 5 amigos conhecidos = 35 + 50 + 43 + 27 + 38 = $193;\nO total para os 6 tem de estar entre 43 × 6 = $258 e 50 × 6 = $300;\nA Siu Wah tem de ter entre 258 - 193 = $65 e 300 - 193 = $107, logo apenas $79 serve! | Critério de correção: Cotação total por selecionar $79.","mc","Trabalhar de trás para a frente a partir de um intervalo de média (entre $43 e $50) para encontrar o 6.º valor possível",null],[1,"As notas de teste de sete alunos são: 50, 63, 72, 41, 59, 0 e 33. Calcule a nota média destes sete alunos (apresente a resposta como um número misto na sua forma mais simples): ______ pontos.","45 3/7",[],"Total de pontos = 50 + 63 + 72 + 41 + 59 + 0 + 33 = 318; divida por 7 (deve contar os 0 pontos!): 318 ÷ 7 = 45 3/7 pontos. | Critério de correção: Omitir o 0 e dividir por 6 para obter 53 pontos recebe 0 pontos!","fill","Média decimal não finita expressa como número misto na forma mais simples (incluindo 0)",null],[3,"Há 42 membros num coro, e a sua idade média global é de 12.4 anos. Sabendo que há 30 rapazes cuja idade média é de 12 anos, qual é a idade média das raparigas?","13.4 anos",[],"Idade total de todos os membros = 12.4 × 42 = 520.8 (anos);\nIdade total dos rapazes = 12 × 30 = 360 (anos);\nNúmero de raparigas = 42 - 30 = 12;\nIdade média das raparigas = (520.8 - 360) ÷ 12 = 160.8 ÷ 12 = 13.4 (anos)\nResposta: A idade média das raparigas é de 13.4 anos. | Critério de correção: Nunca calcule 12.4 × 2 - 12 = 12.8 (ignorando tamanhos de grupos desiguais!), 0 pontos!","word","Média ponderada avançada: encontrar a idade média das raparigas a partir da média combinada e da dos rapazes",null],[3,"O rendimento mensal do pai de janeiro a junho foi: $30 050, $21 670, $22 690, $15 730, $30 000 e $42 000. Para elevar o rendimento médio mensal do primeiro semestre do ano para $30 000 (mantendo os outros cinco meses inalterados), o rendimento de abril tem de ser alterado para $______.","33 590",[],"Rendimento total pretendido nos 6 meses = 30 000 × 6 = $180 000; soma dos outros cinco meses = 30050 + 21670 + 22690 + 30000 + 42000 = $146 410;\nO rendimento de abril tem de ser alterado para 180 000 - 146 410 = $33 590. | Critério de correção: Repare que pergunta 'alterado para' e não 'aumentado em' (um aumento seria de $17 860).","fill","Trabalhar de trás para a frente a partir da média pretendida ($30 000) para ajustar o rendimento de um único mês",null],[2,"Uma pastelaria vende meia dúzia de pastéis de nata por $25.20, e cada tarte de fruta por $12.80.\n(a) Em média, cada pastel de nata é $______ mais barato do que cada tarte de fruta;\n(b) Hoje as tartes de fruta estão na promoção 'Compre 3, Leve 1 Grátis'. A mãe quer 8 tartes de fruta e paga $100. Ela deve receber $______ de troco.","(a) 8.6; (b) 23.2",[],"(a) Meia dúzia = 6 pastéis, logo cada pastel de nata custa 25.2 ÷ 6 = $4.2; mais barato em 12.8 - 4.2 = $8.6.\n(b) 'Compre 3, Leve 1 Grátis' (4 tartes por conjunto, paga 3), logo 8 tartes precisam de 2 conjuntos, pagando 6 tartes: 12.8 × 6 = $76.8; troco = 100 - 76.8 = $23.2. | Critério de correção: 1 ponto por cada espaço.","fill","Preço unitário a partir de meia dúzia + cálculo de troco na promoção 'Compre 3, Leve 1 Grátis'",null]],"MATH-P6-17-PIECHART":[[1,"De acordo com o gráfico de setores que mostra 'Cor de Fundo Preferida do Painel de Exposição de 120 Alunos do Ano': Vermelho 30%, Azul 25%, Amarelo 20%, Verde 20%, Outros 5%.\n(a) ______ alunos escolheram Vermelho;\n(b) ______ mais alunos escolheram Azul do que Outros.","(a) 36; (b) 24",[],"(a) 120 × 30% = 36 alunos; (b) 120 × (25% - 5%) = 120 × 20% = 24 alunos. | Critério de correção: 1 ponto por cada espaço.","fill","Multiplicar percentagens do gráfico de setores pelo número total de alunos",{"kind":"pie_chart","title":"Cor de Fundo Preferida do Painel de Exposição (120 Alunos)","total":120,"slices":[{"label":"Vermelho","pct":30},{"label":"Azul","pct":25},{"label":"Amarelo","pct":20},{"label":"Verde","pct":20},{"label":"Outros","pct":5}]}],[2,"Observe o gráfico de setores que mostra 'Como 180 Alunos Vão para a Escola' (marcado com ângulos ao centro): Metro 144°, Autocarro 90°, Autocarro Escolar 72°, A Pé 54°.\n(a) Os alunos que vão de Metro representam ______ % de todos os alunos;\n(b) ______ alunos vão de Autocarro Escolar.","(a) 40; (b) 36",[],"(a) (144° / 360°) × 100% = 40%; (b) 180 × (72° / 360°) = 180 × 1/5 = 36 alunos. | Critério de correção: 1 ponto por cada espaço.","fill","Calcular percentagens e contagens a partir dos ângulos ao centro (360°) de um gráfico de setores",{"kind":"pie_chart_angles","title":"Como os Alunos Vão para a Escola","total":180,"slices":[{"label":"Metro","deg":144},{"label":"Autocarro","deg":90},{"label":"Autocarro Escolar","deg":72},{"label":"A Pé","deg":54}]}]],"MATH-P6-16-LINEDESC":[[1,"De acordo com o gráfico de linhas do 'Consumo Mensal de Eletricidade da Família Tang nos Últimos 6 Meses' (eixo vertical: 1 divisão grande = 50 unidades, dividida em 5 divisões pequenas): Jan 240, Fev 210, Mar 210, Abr 260, Mai 320, Jun 380 unidades.\n(a) Cada divisão pequena no eixo vertical representa ______ unidades;\n(b) O consumo de eletricidade foi igual em ______ e ______;\n(c) O maior aumento entre dois meses consecutivos foi de ______ para ______ (um aumento de ______ unidades).","(a) 10; (b) Fev, Mar; (c) Abr a Mai (ou Mai a Jun, ambos 60 unidades)",[],"(a) 50 ÷ 5 = 10 unidades; (b) Fev e Mar têm ambos 210 unidades (segmento horizontal); (c) Abr→Mai e Mai→Jun aumentaram ambos em 60 unidades (o maior). | Critério de correção: (a) 1 ponto; (b) ambos corretos 1 ponto; (c) aceita-se Abr a Mai ou Mai a Jun com 60 unidades.","fill","Ler divisões principais/secundárias e tendências num gráfico de linhas",{"kind":"line_chart","title":"Consumo Mensal de Eletricidade da Família Tang (unidades)","majorStep":50,"minorStep":10,"items":[{"label":"Jan","value":240},{"label":"Fev","value":210},{"label":"Mar","value":210},{"label":"Abr","value":260},{"label":"Mai","value":320},{"label":"Jun","value":380}]}],[1,"De acordo com o gráfico de linhas do 'Uso de Pauzinhos Descartáveis do Restaurante na Segunda Metade do Ano' (unidade: milhares de pares): Jul 28, Ago 32, Set 26, Out 38, Nov 20, Dez 16.\n(a) O restaurante usou ______ pares de pauzinhos descartáveis no total na segunda metade do ano;\n(b) O uso de outubro foi ______ do uso total na segunda metade do ano (apresente a resposta como uma fração na sua forma mais simples).","(a) 160 000; (b) 19/80",[],"(a) (28 + 32 + 26 + 38 + 20 + 16) × 1000 = 160 000 pares; (b) 38/160 = 19/80. | Critério de correção: Esquecer-se de multiplicar por 'milhares de pares' em (a) e escrever 160 recebe 0 pontos!","fill","Gráfico de linhas com unidade de escala grande (milhares de pares): soma total e fração mais simples",{"kind":"line_chart","title":"Uso de Pauzinhos Descartáveis do Restaurante (milhares de pares)","majorStep":10,"minorStep":2,"items":[{"label":"Jul","value":28},{"label":"Ago","value":32},{"label":"Set","value":26},{"label":"Out","value":38},{"label":"Nov","value":20},{"label":"Dez","value":16}]}],[1,"No ano passado, uma editora publicou livros de várias disciplinas: Chinês 8000 exemplares, Inglês 6500 exemplares, Música 2000 exemplares, Informática 4500 exemplares.\n(a) O número de livros de Música publicados no ano passado foi ______ % do número de livros de Chinês;\n(b) Na primeira metade deste ano, o número de livros de Matemática publicados foi 40% dos livros de Inglês do ano passado, o que correspondeu a ______ exemplares.","(a) 25; (b) 2600",[],"(a) 2000 ÷ 8000 × 100% = 25%; (b) 6500 × 40% = 2600 exemplares. | Critério de correção: 1 ponto por cada espaço.","fill","Dados de gráfico estatístico combinados com cálculos de percentagens",null],[1,"Na semana passada, um restaurante de hotpot vendeu os seguintes ingredientes: Carne 944 pratos, Almôndegas 632 pratos, Legumes 698 pratos, Pastéis 377 pratos. Arredonde primeiro cada número à CENTENA mais próxima: Legumes ≈ ______ pratos, Pastéis ≈ ______ pratos.","700, 400",[],"698 tem o algarismo 9 nas dezenas, logo arredonda para 700; 377 tem o algarismo 7 nas dezenas, logo arredonda para 400. | Critério de correção: 1 ponto por cada espaço.","fill","Arredondar dados estatísticos à centena mais próxima",null]],"MATH-P6-11-PROTRACTOR":[[1,"1 ângulo giro = ______ ° = ______ ângulos rasos = ______ ângulos retos.","360, 2, 4",[],"Ângulo giro = 360°, ângulo raso = 180°, ângulo reto = 90°; 360 ÷ 180 = 2, 360 ÷ 90 = 4. | Critério de correção: 1 ponto por cada espaço.","fill","Relação entre ângulo giro, ângulo raso e ângulo reto",null],[1,"Qual das seguintes medidas de ângulo é um ÂNGULO CÔNCAVO?","245°",["90°","175°","180°"],"Um ângulo côncavo é maior do que 180° e menor do que 360° (180° é um ângulo raso; 175° é um ângulo obtuso), portanto 245° é um ângulo côncavo. | Critério de correção: Cotação total por selecionar 245°.","mc","Definição de ângulo côncavo (entre 180° e 360°)",null],[1,"Usando um transferidor, o ângulo obtuso interior PQR é medido como 115°. Qual é a amplitude do ÂNGULO CÔNCAVO PQR? ______ °.","245",[],"Ângulo côncavo PQR = 360° - 115° = 245°. | Critério de correção: Escrever o ângulo interior 115° recebe 0 pontos.","fill","Forma inteligente de medir um ângulo côncavo: 360° menos o ângulo interior",{"kind":"reflex_angle_measure","innerDeg":115,"reflexDeg":245,"label":"PQR"}],[1,"O Cheuk On está virado para sudeste. Depois de rodar 270° para a sua esquerda, ele ficará virado para ______.","sudoeste",[],"Rodar 270° para a esquerda (sentido anti-horário) é o mesmo que rodar 90° para a direita (sentido horário); rodar 90° no sentido horário a partir de sudeste dá sudoeste. | Critério de correção: Cotação total pela resposta correta.","fill","Rodar 270° para a esquerda (sentido anti-horário) equivale a rodar 90° para a direita (sentido horário)",null]],"MATH-P6-14-ROTSYM":[[1,"(a) Um pentágono regular tem ______ eixos de simetria; (b) Um hexágono regular tem ______ eixos de simetria; (c) Um círculo tem ______ eixos de simetria.","(a) 5; (b) 6; (c) infinitos",[],"Um polígono regular de n lados tem n eixos de simetria; qualquer linha reta que passe pelo centro de um círculo é um eixo de simetria, logo um círculo tem infinitos. | Critério de correção: 1 ponto por cada espaço.","fill","Número de eixos de simetria de polígonos regulares e círculos",null],[2,"Dentro de um retângulo, é desenhada uma linha curva do canto inferior esquerdo ao canto superior direito, dividindo o retângulo numa região superior esquerda X e numa região inferior direita Y. Qual das seguintes afirmações é correta?","X e Y têm o mesmo perímetro",["O perímetro de X é menor do que o de Y","O perímetro de X é maior do que o de Y","Não pode ser comparado"],"Perímetro de X = 1 comprimento + 1 largura + a curva partilhada; Perímetro de Y = 1 comprimento + 1 largura + exatamente a mesma curva partilhada! Portanto, X e Y têm perímetros iguais (embora as suas áreas difiram). | Critério de correção: Cotação total por selecionar X e Y têm o mesmo perímetro; os alunos são frequentemente enganados visualmente pelas áreas diferentes!","mc","Retângulo dividido por uma curva do canto inferior esquerdo ao superior direito: X e Y têm perímetros iguais!",{"kind":"rect_split_curve_perim","parts":["X","Y"]}]],"MATH-P6-13-CROSSSEC":[[1,"Num prisma hexagonal, o número de arestas é ______ vezes o número de vértices (apresente a resposta como um decimal ou fração).","1.5 (ou 1 1/2)",[],"Um prisma hexagonal tem 18 arestas e 12 vértices; 18 ÷ 12 = 1.5 vezes (para qualquer prisma n-gonal, 3n ÷ 2n = 1.5 vezes!). | Critério de correção: Cotação total pela resposta correta.","fill","Razão entre arestas e vértices num prisma hexagonal (18 ÷ 12 = 1.5 vezes)",null],[1,"Qual sólido 3-D tem exatamente 10 faces, 18 arestas e 10 vértices? Uma ______.","pirâmide eneagonal",[],"Número de vértices = número de faces = 10, logo é uma pirâmide de (10 - 1) = 9 lados (pirâmide eneagonal); confirme as arestas = 2 × 9 = 18, o que coincide. | Critério de correção: Deve indicar claramente 'pirâmide eneagonal' (ou 'pirâmide de 9 lados').","fill","Identificar pirâmide eneagonal a partir de 10 faces, 18 arestas e 10 vértices",null],[1,"Um cilindro tem ______ faces no total, incluindo ______ faces planas e ______ superfície curva.","3, 2, 1",[],"Um cilindro tem 2 faces planas circulares (topo e base) e 1 superfície lateral curva, perfazendo 3 faces no total. | Critério de correção: 1 ponto por cada espaço.","fill","Faces de um cilindro (2 faces planas + 1 superfície curva = 3 faces)",null],[2,"De acordo com o currículo de Matemática de Hong Kong, um cubo é um tipo especial de paralelepípedo. Portanto, um paralelepípedo pode ter NO MÁXIMO ______ faces quadradas; se o paralelepípedo NÃO for um cubo, pode ter no máximo ______ faces quadradas.","6, 2",[],"Como um cubo é um paralelepípedo especial, um paralelepípedo pode ter até 6 faces quadradas; se não for um cubo, um par de faces opostas podem ser quadrados (2 faces), enquanto as outras 4 faces laterais devem ser retângulos não quadrados. | Critério de correção: 1 ponto por cada espaço.","fill","Definição inclusiva de HK: um cubo é um paralelepípedo, logo um paralelepípedo tem no máximo 6 faces quadradas!",null],[2,"Um modelo de prisma triangular (6 esferas de plástico, 9 varetas) e um modelo de pirâmide quadrangular (5 esferas de plástico, 8 varetas) são desmontados. Os materiais são combinados para fazer uma pirâmide octogonal. No final, sobrarão ______ esferas de plástico e ______ vareta(s).","2, 1",[],"Materiais totais: 6 + 5 = 11 esferas, 9 + 8 = 17 varetas;\nUma pirâmide octogonal precisa de 8 + 1 = 9 esferas e 8 × 2 = 16 varetas;\nRestantes: 11 - 9 = 2 esferas e 17 - 16 = 1 vareta. | Critério de correção: 1 ponto por cada espaço.","fill","Desmontar dois modelos de armação 3-D (prisma triangular + pirâmide quadrangular) para construir uma pirâmide octogonal",null],[3,"Uma planificação de cubo '1-4-1' (4 quadrados de largura, 3 quadrados de altura) vai ser recortada de uma folha de cartão retangular com 1 m de comprimento e 60 cm de largura. Qual é o comprimento máximo possível do lado em cm do cubo dobrado a partir desta planificação? ______ cm.","20",[],"1 m = 100 cm;\nAjustando 4 quadrados ao longo do comprimento: cada quadrado pode ter no máximo 100 ÷ 4 = 25 cm;\nAjustando 3 quadrados ao longo da largura: cada quadrado pode ter no máximo 60 ÷ 3 = 20 cm;\nAmbas as restrições de comprimento e largura devem ser cumpridas, pelo que se toma o valor menor: 20 cm! | Critério de correção: Verificar apenas o comprimento 100 ÷ 4 = 25 cm (largura 3 × 25 = 75 > 60 excede a folha!) recebe 0 pontos!","fill","Problema avançado de recorte: planificação de cubo 1-4-1 numa folha de 1 m × 60 cm condicionada nas duas dimensões",{"kind":"paper_cut_cube_net","paperLenCm":100,"paperWidCm":60,"netCols":4,"netRows":3}],[3,"Escolha 6 cartões dentre os cartões numéricos '5, 6, 9, 1, 7, 3, 8' para formar o MAIOR número de 6 algarismos que seja DIVISÍVEL POR 6: ______","987 516",[],"Soma de todos os 7 cartões = 5 + 6 + 9 + 1 + 7 + 3 + 8 = 39 (múltiplo de 3). Para continuar divisível por 3 após descartar 1 cartão, temos de descartar um múltiplo de 3 (3, 6 ou 9). Para maximizar o número, descarte o menor, '3', ficando com 9, 8, 7, 6, 5, 1 (soma dos algarismos 36). Coloque o menor algarismo par, 6, na casa das unidades para ser divisível por 2, e organize os restantes por ordem decrescente para obter 987 516! | Critério de correção: Verificado por análise exaustiva de permutações como o máximo único 987 516.","fill","Escolher 6 de 7 cartões para formar o maior número de 6 algarismos divisível por 6 (divisível por 2 e por 3)",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P6"][tid] = B["P6"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P6"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "pt") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
