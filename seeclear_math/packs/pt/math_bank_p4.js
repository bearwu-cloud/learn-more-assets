(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['pt']=r.LM_MATH_BANKS_BY_LANG['pt']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 4 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
        '<text x="130" y="122" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Comprimento ' + L + ' ' + u + '</text>' +
        '<text x="38" y="68" text-anchor="end" font-size="11.5" font-weight="800" fill="#0F172A">' + W + ' ' + u + '</text>' +
        '<text x="130" y="74" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369A1">Largura da reentrância ' + notchW + ' ' + u + '</text>' +
        '<text x="105" y="45" font-size="10.5" font-weight="800" fill="#DC2626">, profundidade ' + notchD + ' ' + u + '</text>' +
      '</svg>';
    },

    // 4. 3x3 八方向地圖（items: { NW, N, NE, W, C, E, SW, S, SE }，附正北方向標）
    compassGrid: function (items) {
      var order = [
        [items.NW || '', items.N || '', items.NE || ''],
        [items.W || '', items.C || 'Centro', items.E || ''],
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
        '<text x="264" y="14" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">Norte</text>';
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Quantidade') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['pt'];
  B.P4 = B.P4 || {};

  function lcm(a, b) { return Math.round((a * b) / H.gcd(a, b)); }

  // =========================================================================
  // 01. MATH-P4-01-MUL2D：兩位數乘兩／三位數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-01-MUL2D'] = [
    function () { // T01 兩位數 × 整十數
      var a = H.ri(23, 79), b = H.ri(2, 9) * 10, ans = a * b;
      return H.mkQ(1, 'Calcula: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans / 10), String(ans + b), String(ans - a)],
        'Calcula primeiro ' + a + ' × ' + (b / 10) + ' = ' + (a * b / 10) + ', e depois acrescenta-se um 0 no final do produto, obtendo ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數 × 兩位數（基本直式）
      var a = H.ri(21, 59), b = H.ri(13, 38);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      var ans = a * b;
      return H.mkQ(1, 'Calcula: ' + a + ' × ' + b + ' =',
        String(ans), [String(a * (b % 10) + a * Math.floor(b / 10)), String(ans + 10), String(ans - 10)],
        'Decomposição pelo algoritmo vertical: ' + a + ' × ' + (b % 10) + ' = ' + (a * (b % 10)) + '；' + a + ' × ' + (Math.floor(b / 10) * 10) + ' = ' + (a * Math.floor(b / 10) * 10) + '; somando, obtém-se ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 三位數 × 兩位數（基本）
      var a = H.ri(123, 349), b = H.ri(12, 34);
      if (b % 10 === 0) b += 3;
      var ans = a * b;
      return H.mkQ(1, 'Calcula: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans + 100), String(ans - 100), String(ans + b)],
        a + ' × ' + (b % 10) + ' = ' + (a * (b % 10)) + ', mais ' + a + ' × ' + (Math.floor(b / 10) * 10) + ' = ' + (a * Math.floor(b / 10) * 10) + ', dando no total ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 中間有 0 的三位數 × 兩位數
      var h = H.ri(2, 6), u = H.ri(3, 9), a = h * 100 + u, b = H.ri(14, 36);
      if (b % 10 === 0) b += 2;
      var ans = a * b;
      return H.mkQ(1, 'Calcula: ' + a + ' × ' + b + ' =',
        String(ans), [String((h * 10 + u) * b), String(ans + 100), String(ans - 10)],
        'O algarismo das dezenas é 0 e 0 vezes qualquer número dá 0; lembra-te de somar o transporte das unidades: ' + a + ' × ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 末尾有 0 的簡便計算（兩因數尾均有 0）
      var a = H.ri(12, 45) * 10, b = H.ri(2, 8) * 10, ans = a * b;
      return H.mkQ(1, 'Calcula: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans / 10), String(ans * 10), String(ans + 100)],
        'Calcula primeiro ' + (a / 10) + ' × ' + (b / 10) + ' = ' + ((a / 10) * (b / 10)) + ', e depois acrescentam-se dois 0, obtendo ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 兩位數乘兩位數估算
      var a = H.pick([29, 31, 49, 51, 69]), b = H.pick([19, 21, 39, 41]);
      var est = Math.round(a / 10) * 10 * Math.round(b / 10) * 10;
      return H.mkQ(1, 'Qual dos seguintes números está mais próximo da estimativa de « ' + a + ' × ' + b + ' »?',
        String(est), [String(est / 10), String(est + 400), String(Math.max(100, est - 300))],
        a + ' ≈ ' + (Math.round(a / 10) * 10) + '，' + b + ' ≈ ' + (Math.round(b / 10) * 10) + ', estimando aproximadamente ' + est + '。', { mode: 'mc' });
    },
    function () { // T07 乘法直式第二行代表意義（十位補 0 概念）
      var a = H.ri(32, 68), b = H.ri(23, 47);
      if (b % 10 === 0) b += 4;
      var tens = Math.floor(b / 10);
      return H.mkQ(1, 'Ao calcular « ' + a + ' × ' + b + ' » pelo algoritmo vertical, quando se multiplica pelo algarismo das dezenas do multiplicador « ' + tens + ' » o número ' + a + ', qual é a expressão que se está realmente a calcular?',
        a + ' × ' + (tens * 10), [a + ' × ' + tens, a + ' × ' + (b % 10), a + ' + ' + (tens * 10)],
        'O algarismo das dezenas do multiplicador ' + tens + ' representa ' + (tens * 10) + ', portanto o segundo produto parcial é ' + a + ' × ' + (tens * 10) + ' = ' + (a * tens * 10) + '。', { mode: 'mc' });
    },
    function () { // T08 乘法結合律巧算（25 × 4 / 125 × 8）
      var pack = H.pick([
        [25, 4, H.ri(13, 37)],
        [125, 8, H.ri(11, 29)]
      ]);
      var ans = pack[0] * pack[1] * pack[2];
      return H.mkQ(1, 'Cálculo rápido: ' + pack[0] + ' × ' + pack[2] + ' × ' + pack[1] + ' =',
        String(ans), [String(ans / 10), String(ans + 100), String(pack[2] * 10)],
        'Calcula primeiro ' + pack[0] + ' × ' + pack[1] + ' = ' + (pack[0] * pack[1]) + ', e depois multiplica por ' + pack[2] + ' dá ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物總價（單價 × 數量）
      var item = H.pick(H.ITEMS_STATIONERY), p = H.ri(14, 38), q = H.ri(12, 28);
      var tot = p * q;
      return H.mkQ(1, 'A escola encomendou ' + q + ' conjuntos de ' + item + ', e cada conjunto custa ' + p + ' dólares. Quanto é preciso pagar ao todo?',
        tot + ' $', [(tot + p) + ' $', (tot - q) + ' $', (p + q) + ' $'],
        'Preço total = ' + p + ' × ' + q + ' = ' + tot + ' euros.', { mode: 'fill' });
    },
    function () { // T10 座位排數總人數
      var rows = H.ri(16, 28), seats = H.ri(18, 32), tot = rows * seats;
      return H.mkQ(1, 'No auditório foram organizadas ' + rows + ' filas de cadeiras, com ' + seats + ' cadeiras em cada fila. Quantas cadeiras há ao todo no auditório?',
        tot + ' autocolantes', [(rows + seats) + ' autocolantes', (tot + seats) + ' autocolantes', (tot - rows) + ' autocolantes'],
        'Total = ' + seats + ' × ' + rows + ' = ' + tot + ' autocolantes.', { mode: 'fill' });
    },
    function () { // T11 兩位數乘兩位數積的位數
      return H.mkQ(1, 'Ao multiplicar qualquer «número de dois algarismos» por outro «número de dois algarismos», quantos algarismos pode ter o produto?',
        'Três ou quatro algarismos', ['Tem de ter três algarismos', 'Tem de ter quatro algarismos', 'Dois ou três algarismos'],
        'Mínimo: 10 × 10 = 100 (três algarismos); máximo: 99 × 99 = 9801 (quatro algarismos), logo só pode ter três ou quatro algarismos.', { mode: 'mc' });
    },
    function () { // T12 四格面積法拆解對應
      var a = H.pick([23, 34, 42, 53]), b = H.pick([16, 27, 38]);
      var a1 = Math.floor(a / 10) * 10, a2 = a % 10, b1 = Math.floor(b / 10) * 10, b2 = b % 10;
      var ans = a * b;
      return H.mkQ(1, 'Usando o método da grelha (quatro partes) para calcular ' + a + ' × ' + b + ', decompondo ' + a + ' em (' + a1 + ' + ' + a2 + ') e ' + b + ' em (' + b1 + ' + ' + b2 + '), qual é o produto total ao somar as quatro partes?',
        String(ans), [String(a1 * b1 + a2 * b2), String(ans + 10), String(ans - 10)],
        'As quatro partes são respetivamente ' + (a1 * b1) + ' + ' + (a1 * b2) + ' + ' + (a2 * b1) + ' + ' + (a2 * b2) + ' = ' + ans + ' (não te esqueças das duas partes cruzadas!).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 乘積末尾有多少個 0（25×40 / 150×40）
      var pack = H.pick([
        [25, 40, '3 vezes', '1000'],
        [50, 60, '3 vezes', '3000'],
        [125, 80, '4 números', '10000'],
        [250, 40, '4 números', '10000']
      ]);
      return H.mkQ(2, 'Na expressão « ' + pack[0] + ' × ' + pack[1] + ' » tem quantos «0» no final? (Atenção: a multiplicação pode gerar zeros adicionais!)',
        pack[2], ['1 moeda', '2 moedas', '5 números'],
        pack[0] + ' × ' + pack[1] + ' = ' + pack[3] + ', tendo no final ' + pack[2] + ' zeros (não contes apenas os zeros originais dos dois fatores!).',
        { mode: 'mc', trap: 'Fatores que geram zeros finais extras ao multiplicar' });
    },
    function () { // T14 [陷阱] 隱藏數量「一打 / 一星期 / 半年 / 來回」
      var name = H.pick(H.NAMES), perDay = H.ri(18, 35);
      var weeks = H.ri(2, 4), days = weeks * 7, tot = perDay * days;
      return H.mkQ(2, name + ' Praticando a escrita de ' + perDay + ' caracteres chineses por dia, durante ' + weeks + ' semanas seguidas, quantos caracteres foram escritos no total?',
        tot + ' maçãs', [(perDay * weeks) + ' maçãs', (perDay * weeks * 5) + ' maçãs', (tot + perDay) + ' maçãs'],
        '1 semana = 7 dias, ' + weeks + ' semanas = ' + days + ' dias; no total foram escritos ' + perDay + ' × ' + days + ' = ' + tot + ' caracteres.',
        { mode: 'fill', trap: 'Quantidade implícita (1 semana = 7 dias)' });
    },
    function () { // T15 [陷阱] 買 12 套送 1 套 / 每盒 12 件（一打半＝18）
      var price = H.ri(14, 28), ans = price * 18;
      var snack = H.pick(['Pastel de nata', 'Pão', 'Maçã', 'Laranja']);
      return H.mkQ(2, 'Quantos lados retos tem um ' + snack + ' custa ' + price + ' euros. A tia Helena comprou «uma dúzia e meia». Quanto terá de pagar no total?',
        ans + ' $', [(price * 12) + ' $', (price * 6) + ' $', (price * 15) + ' $'],
        '«Uma dúzia e meia» = 12 + 6 = 18 unidades; preço total = ' + price + ' × 18 = ' + ans + ' euros.',
        { mode: 'fill', trap: 'Quantidade implícita (uma dúzia e meia = 18)' });
    },
    function () { // T16 [陷阱] 單程與來回距離（每天來回 × 星期）
      var dist = H.ri(125, 245), days = H.pick([12, 14, 15]);
      var ans = dist * 2 * days;
      return H.mkQ(2, 'A casa do Miguel fica a ' + dist + ' m da escola. Todos os dias ele vai e volta a pé «ida e volta uma vez». ' + days + ' dias de aulas, quantos metros caminhou no total?',
        ans + ' metros', [(dist * days) + ' metros', (ans + dist) + ' metros', (dist * 4 * days) + ' metros'],
        'Distância diária de ida e volta = ' + dist + ' × 2 = ' + (dist * 2) + ' m; ' + days + ' dias, caminhou no total ' + (dist * 2) + ' × ' + days + ' = ' + ans + ' m (não te esqueças de multiplicar por 2!).',
        { mode: 'fill', trap: 'Esquecer de multiplicar por 2 na ida e volta' });
    },
    function () { // T17 [陷阱] 多餘資訊干擾（人數與單價）
      var books = H.ri(16, 28), pBook = H.ri(32, 48), pBag = H.ri(120, 180);
      var ans = books * pBook;
      return H.mkQ(2, 'Numa livraria, cada enciclopédia custa ' + pBook + ' euros e cada mochila custa ' + pBag + ' euros. A biblioteca comprou apenas ' + books + ' enciclopédias. Quanto terá de pagar no total?',
        ans + ' $', [(ans + pBag) + ' $', (books * pBag) + ' $', (books * (pBook + pBag)) + ' $'],
        'O preço da mochila é informação supérflua; preço total = ' + pBook + ' × ' + books + ' = ' + ans + ' euros.',
        { mode: 'fill', trap: 'Informação irrelevante (distrator)' });
    },
    function () { // T18 [陷阱] 積的變化規律（一個因數看錯位或擴大）
      var a = H.ri(16, 34), wrongB = 21, rightB = 12;
      var diff = a * (wrongB - rightB);
      return H.mkQ(2, 'Quando a Sofia calculou « ' + a + ' × 12», enganou-se e leu 12 como 21. Quanto obteve a mais do que a resposta correta?',
        String(diff), [String(a * 12), String(a * 21), String(9)],
        'Calculou a mais (21 - 12) = 9 vezes ' + a + ', logo obteve a mais ' + a + ' × 9 = ' + diff + '。',
        { mode: 'fill', trap: 'Engano no multiplicador: calcular a diferença' });
    },
    function () { // T19 [高階] 團體購票（主角和 N 位朋友 + 成人票，列式應用題）
      var name = H.pick(H.NAMES), friends = H.ri(11, 17);
      var kids = friends + 1; // 主角 + 朋友！
      var pKid = H.ri(24, 38), pAdult = H.ri(55, 75), adults = 2;
      var tot = kids * pKid + adults * pAdult;
      return H.mkQ(3, '(Problema com expressão) O bilhete do parque custa para adulto ' + pAdult + ' euros e para criança ' + pKid + ' euros. 2 professores levaram ' + name + ' e ' + friends + ' alunos ao parque. Quanto terão de pagar todos pelos bilhetes?',
        tot + ' $', [(friends * pKid + adults * pAdult) + ' $', (kids * pKid) + ' $', ((kids + adults) * pKid) + ' $'],
        'Número total de crianças = ' + name + ' (1 pessoa) + ' + friends + ' alunos = ' + kids + ' pessoas! Expressão: ' + pAdult + ' × ' + adults + ' + ' + pKid + ' × (' + friends + ' + 1) = ' + (adults * pAdult) + ' + ' + (kids * pKid) + ' = ' + tot + ' euros.',
        { mode: 'word', trap: 'O protagonista e N colegas (esquecer de somar +1 pelo protagonista)' });
    },
    function () { // T20 [高階] 四位數數字卡拼最大積（高階思維）
      var pack = H.pick([
        ['2, 4, 6, 8', '82 × 64', 82 * 64, 84 * 62],
        ['3, 5, 7, 9', '93 × 75', 93 * 75, 95 * 73],
        ['1, 4, 6, 9', '91 × 64', 91 * 64, 94 * 61]
      ]);
      var best = Math.max(pack[2], pack[3]);
      var bestExpr = pack[2] >= pack[3] ? pack[1] : pack[1].replace(/(\d)(\d) × (\d)(\d)/, '$1$4 × $3$2');
      return H.mkQ(3, '(Desafio) Usando os cartões com os algarismos « ' + pack[0] + ' » uma vez cada, forma dois números de dois algarismos para multiplicar. Para obter o «maior produto», qual é esse produto máximo?',
        String(best), [String(Math.min(pack[2], pack[3])), String(best - 100), String(best + 20)],
        'Colocar os dois maiores algarismos nas dezenas e tornar os dois números o mais próximos possível para maximizar o produto: ' + bestExpr + ' = ' + best + ' (comparar as duas combinações trocando as unidades: ' + pack[2] + ' e ' + pack[3] + ', escolhe-se o maior: ' + best + ')。',
        { mode: 'word', trap: 'Para o maior produto, a diferença entre os dois números deve ser mínima' });
    }
  ];

  // =========================================================================
  // 02. MATH-P4-02-DIV2D：兩位數除兩／三位數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-02-DIV2D'] = [
    function () { // T01 整十數除整百數（口算消零）
      var d = H.ri(3, 9) * 10, q = H.ri(4, 12), n = d * q;
      return H.mkQ(1, 'Calcula: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q * 10), String(q + 1), String(Math.max(1, q - 1))],
        'Corta-se um 0 no final do dividendo e do divisor: ' + (n / 10) + ' ÷ ' + (d / 10) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數除兩位數（整除）
      var d = H.ri(12, 24), q = H.ri(3, 4), n = d * q;
      return H.mkQ(1, 'Calcula: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 2)],
        d + ' × ' + q + ' = ' + n + ', por isso o quociente é ' + q + '。', { mode: 'fill' });
    },
    function () { // T03 兩位數除三位數（商為一位數，整除）
      var d = H.ri(24, 48), q = H.ri(4, 9), n = d * q;
      return H.mkQ(1, 'Calcula: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q * 10)],
        'Decomponha ' + d + ' arredonda-se à dezena para estimar o quociente; verifica-se ' + d + ' × ' + q + ' = ' + n + ', o quociente é ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數除三位數（商為兩位數，整除）
      var d = H.ri(14, 34), q = H.ri(12, 27), n = d * q;
      return H.mkQ(1, 'Calcula: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 10)],
        'Primeiro dividem-se os dois primeiros algarismos por ' + d + ' para obter o algarismo das dezenas do quociente e baixa-se o das unidades para continuar: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T05 有餘數的除法
      var d = H.ri(16, 32), q = H.ri(11, 24), r = H.ri(3, d - 3), n = d * q + r;
      return H.mkQ(1, 'Calcula: ' + n + ' ÷ ' + d + ' = (escreva o quociente e o resto)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        d + ' × ' + q + ' = ' + (d * q) + ', resto = ' + n + ' − ' + (d * q) + ' = ' + r + ' (o resto tem de ser menor que o divisor ' + d + ')。', { mode: 'fill' });
    },
    function () { // T06 商中間有 0 的除法（如 624 ÷ 12 ＝ 52？改 416 ÷ 13? 用 q = 20+r 不對，三位數除以兩位數商最多兩位，所以做 4 位或 3 位末尾 0！）
      var d = H.ri(15, 29), q = H.ri(2, 4) * 10, r = H.ri(2, d - 3), n = d * q + r;
      return H.mkQ(1, 'Calcula: ' + n + ' ÷ ' + d + ' = (Atenção: se não der para dividir nas unidades, coloca-se 0 no quociente!)',
        q + ' … ' + r, [(q / 10) + ' … ' + r, (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        'Com ' + (q / 10) + ' nas dezenas, o resto ' + r + ' é menor que o divisor ' + d + ' , logo coloca-se 0 nas unidades, obtendo-se ' + q + ' … ' + r + '。', { mode: 'fill' });
    },
    function () { // T07 判斷商是幾位數
      var d = H.ri(26, 45), n = H.ri(180, d * 10 - 15);
      return H.mkQ(1, 'Sem fazer o cálculo vertical, quantos algarismos tem o quociente de « ' + n + ' ÷ ' + d + ' »?',
        'Um algarismo', ['Dois algarismos', 'Três algarismos', 'Quatro algarismos'],
        'Os dois primeiros algarismos do dividendo: ' + Math.floor(n / 10) + ' , é menor que o divisor ' + d + ', não chega para 1 nas dezenas, pelo que o quociente tem 1 algarismo.', { mode: 'mc' });
    },
    function () { // T08 試商方向概念（四捨法把除數看小，初商易偏大）
      var d = H.pick([21, 32, 41, 52]);
      return H.mkQ(1, 'Ao dividir por « ' + d + ' », arredonda-se por defeito considerando ' + d + ' como ' + (Math.floor(d / 10) * 10) + ' para estimar o quociente. Se o quociente estimado × divisor for maior que o dividendo, como se deve ajustar o quociente?',
        'Diminuir o quociente inicial em 1', ['Aumentar o quociente inicial em 1', 'Somar o resto ao quociente', 'Recalcular arredondando por excesso'],
        'Ao arredondar o divisor por defeito, ele fica menor e o quociente inicial tende a ficar grande demais; se o produto for excessivo, diminui-se o quociente em 1.', { mode: 'mc' });
    },
    function () { // T09 除法驗算（商 × 除數 ＋ 餘數 ＝ 被除數）
      var d = H.ri(18, 35), q = H.ri(12, 22), r = H.ri(4, 15), n = d * q + r;
      return H.mkQ(1, 'Um número é dividido por ' + d + ', e o quociente é ' + q + ', o resto é ' + r + '. Qual é esse dividendo?',
        String(n), [String(d * q), String(d * q - r), String(d * (q + r))],
        'Dividendo = divisor × quociente + resto = ' + d + ' × ' + q + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T10 餘數與除數的關係（最大餘數）
      var d = H.ri(19, 46);
      return H.mkQ(1, 'Na expressão «□ ÷ ' + d + ' = 15 … ★», qual é o maior valor possível para o resto ★?',
        String(d - 1), [String(d), String(d + 1), '14'],
        'O resto tem de ser menor que o divisor, logo o resto máximo = divisor - 1 = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T11 均分應用題（整除）
      var perBox = H.ri(15, 28), boxes = H.ri(12, 25), tot = perBox * boxes;
      return H.mkQ(1, 'Uma fábrica produziu ' + tot + ' bolos lunares e colocou ' + perBox + ' em cada caixa. Quantas caixas completas se conseguem encher exatamente?',
        boxes + ' pacotes', [(boxes + 1) + ' pacotes', (boxes - 1) + ' pacotes', (boxes + 10) + ' pacotes'],
        tot + ' ÷ ' + perBox + ' = ' + boxes + ' caixas.', { mode: 'fill' });
    },
    function () { // T12 求單價（總價 ÷ 數量）
      var item = H.pick(H.ITEMS_STATIONERY), qty = H.ri(14, 26), price = H.ri(12, 29), tot = qty * price;
      return H.mkQ(1, 'O professor Silva comprou ' + qty + ' unidades de ' + item + ', pagando no total ' + tot + ' euros. Em média, quanto custou cada ' + item + '?',
        price + ' $', [(price + 2) + ' $', (price - 2) + ' $', (qty) + ' $'],
        'Preço unitário = ' + tot + ' ÷ ' + qty + ' = ' + price + ' euros.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 餘數邏輯：進一法（「最少需要」旅遊巴／箱子）
      var cap = H.pick([28, 36, 42, 45]), full = H.ri(4, 8), rem = H.ri(5, cap - 5);
      var people = cap * full + rem, need = full + 1;
      return H.mkQ(2, 'Numa visita de estudo participam ' + people + ' alunos e professores; cada autocarro transporta no máximo ' + cap + ' pessoas. Quantos autocarros é preciso alugar no mínimo?',
        need + ' táxis', [full + ' táxis', (need + 1) + ' táxis', rem + ' táxis'],
        people + ' ÷ ' + cap + ' = ' + full + ' (táxis) ... ' + rem + ' (pessoas); as restantes ' + rem + ' pessoas ainda precisam de mais 1 autocarro (arredondamento por excesso), sendo necessários ' + full + ' + 1 = ' + need + ' autocarros.',
        { mode: 'fill', trap: 'Lógica do resto: arredondamento por excesso (mínimo necessário)' });
    },
    function () { // T14 [陷阱] 餘數邏輯：去尾法（「最多可買／可做」）
      var price = H.ri(24, 39), q = H.ri(6, 12), rem = H.ri(8, price - 3);
      var budget = price * q + rem;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(2, 'Cada ' + item + ' custa ' + price + ' euros. O orçamento do dia desportivo é de ' + budget + ' euros. Quantas unidades se podem comprar no máximo de ' + item + '?',
        q + ' unidades de', [(q + 1) + ' unidades de', rem + ' unidades de', (q - 1) + ' unidades de'],
        budget + ' ÷ ' + price + ' = ' + q + ' (un.) … ' + rem + ' (euros); o valor restante não chega para mais uma unidade (arredondamento por defeito), comprando-se no máximo ' + q + ' unidades.',
        { mode: 'fill', trap: 'Lógica do resto: truncar (máximo que se pode comprar)' });
    },
    function () { // T15 [陷阱] 末尾同時劃 0 後，餘數忘記補回 0！
      var d = H.pick([20, 30, 40, 50]), q = H.ri(12, 19), r = H.pick([10, 20]);
      if (r >= d) r = 10;
      var n = d * q + r;
      return H.mkQ(2, 'Calcula de forma simplificada « ' + n + ' ÷ ' + d + ' ». Quais são o quociente e o resto obtidos? (Atenção ao resto!)',
        q + ' … ' + r, [q + ' … ' + (r / 10), (q * 10) + ' … ' + r, (q + 1) + ' … ' + (r / 10)],
        'Ao cortar um 0 ao dividendo e ao divisor, o quociente mantém-se (continua a ser ' + q + '), mas o resto ficou 10 vezes menor, pelo que se deve repor um 0; logo o resto é ' + r + ' (e não ' + (r / 10) + '!)。',
        { mode: 'mc', trap: 'Esquecer de repor o zero no resto após cortar zeros' });
    },
    function () { // T16 [陷阱] 還差多少才能裝滿最後一盒（除數 － 餘數）
      var box = H.ri(18, 28), full = H.ri(11, 18), rem = H.ri(5, box - 4);
      var tot = box * full + rem, need = box - rem;
      return H.mkQ(2, 'Uma pastelaria assou ' + tot + ' bolachas e cada frasco leva ' + box + ' bolachas. Quantas bolachas é preciso assar a mais, no mínimo, para encher um número exato de frascos sem sobrar nenhuma?',
        need + ' bolachas', [rem + ' bolachas', (full + 1) + ' bolachas', (box + rem) + ' bolachas'],
        tot + ' ÷ ' + box + ' = ' + full + ' (frascos) … ' + rem + ' (bolachas); para completar o último frasco faltam ' + box + ' − ' + rem + ' = ' + need + ' bolachas.',
        { mode: 'fill', trap: 'Completar o resto (divisor menos resto)' });
    },
    function () { // T17 [陷阱] 使商是兩位數的方格最小填法
      var d = H.pick([34, 45, 56, 63]);
      var tens = Math.floor(d / 10);
      var unit = d % 10;
      // □28 ÷ 34: 若前兩位 □2 >= 34，□ 最小要填 4（因 32 < 34！）
      var mid = unit - 2; // 確保 tens*10 + mid < d
      var minDigit = tens + 1;
      return H.mkQ(2, 'Para que o quociente de «□ ' + mid + '8 ÷ ' + d + ' » tenha [2 algarismos], qual é o menor algarismo que se deve colocar no quadrado □?',
        String(minDigit), [String(tens), String(minDigit + 1), '9'],
        'Para o quociente ter 2 algarismos, os dois primeiros algarismos «□ ' + mid + ' » têm de ser maiores ou iguais a ' + d + '. Se colocarmos ' + tens + '，' + tens + '' + mid + ' ＜ ' + d + ' não chega para dividir, logo o menor valor é ' + minDigit + '!',
        { mode: 'fill', trap: 'Erro no limiar do número de algarismos do quociente' });
    },
    function () { // T18 [陷阱] 逆向倍數（甲是乙的 N 倍，知甲求乙）
      var club = H.pick(H.CLUBS), k = H.ri(12, 18), b = H.ri(14, 25), a = k * b;
      return H.mkQ(2, 'Na biblioteca escolar, há ' + a + ' livros de histórias, que são exatamente ' + k + ' vezes o número de obras de referência. Quantas obras de referência há?',
        b + ' livros', [(a * k) + ' livros', (a - k) + ' livros', (b + 2) + ' livros'],
        'Os livros de histórias são ' + k + ' vezes as obras de referência; para calcular a quantidade menor (obras de referência) usa-se a divisão: ' + a + ' ÷ ' + k + ' = ' + b + ' livros.',
        { mode: 'fill', trap: 'Erro ao multiplicar em problemas inversos de múltiplos' });
    },
    function () { // T19 [高階] 雙重餘數邏輯（包成箱，餘下再散賣求總收入，列式應用題）
      var perBox = 24, boxes = H.ri(11, 16), rem = H.ri(6, 18), tot = perBox * boxes + rem;
      var pBox = 120, pOne = 6;
      var rev = boxes * pBox + rem * pOne;
      return H.mkQ(3, '(Problema de expressão numérica) Uma quinta colheu ' + tot + ' laranjas. Se colocarmos ' + perBox + ' em cada caixa (cada caixa custa ' + pBox + ' euros), e as laranjas que sobraram foram vendidas avulso (cada uma a ' + pOne + ' euros). Quanto se recebeu no total ao vender tudo?',
        rev + ' $', [(boxes * pBox) + ' $', ((boxes + 1) * pBox) + ' $', (tot * pOne) + ' $'],
        tot + ' ÷ ' + perBox + ' = ' + boxes + ' (caixas) … ' + rem + ' (un.); receita total = ' + pBox + ' × ' + boxes + ' + ' + pOne + ' × ' + rem + ' = ' + (boxes * pBox) + ' + ' + (rem * pOne) + ' = ' + rev + ' euros.',
        { mode: 'word', trap: 'Calcular receita total redistribuindo o resto' });
    },
    function () { // T20 [高階] 兩步除法比較性價比（哪間更便宜）
      var p1 = H.pick([15, 18, 22]), n1 = H.pick([12, 16]), tot1 = p1 * n1;
      var p2 = p1 - 2, n2 = H.pick([18, 24]), tot2 = p2 * n2;
      return H.mkQ(3, '(Problema de expressão numérica) O supermercado A vende ' + n1 + ' pacotes de leite por ' + tot1 + ' euros, e o supermercado B vende ' + n2 + ' pacotes do mesmo leite por ' + tot2 + ' euros. Em qual dos supermercados cada pacote é mais barato em média? Quanto é mais barato por pacote?',
        'Supermercado B, 2 euros mais barato por pacote', ['Supermercado A, 2 euros mais barato por pacote', 'Supermercado B, 4 euros mais barato por pacote', 'Ambos têm o mesmo preço'],
        'Supermercado A por pacote = ' + tot1 + ' ÷ ' + n1 + ' = ' + p1 + ' euros; Supermercado B por pacote = ' + tot2 + ' ÷ ' + n2 + ' = ' + p2 + ' euros; no Supermercado B cada pacote é mais barato em ' + p1 + ' − ' + p2 + ' = 2 euros.',
        { mode: 'word', trap: 'Comparar o preço unitário e nunca apenas o preço total' });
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
      return H.mkQ(1, n + ' — qual é o ' + k + ' .º múltiplo?',
        String(n * k), [String(n * (k - 1)), String(n * (k + 1)), String(n + k)],
        'O ' + k + ' .º múltiplo = ' + n + ' × ' + k + ' = ' + (n * k) + '。', { mode: 'fill' });
    },
    function () { // T02 列出所有因數（全對才給分）
      var pack = H.pick([
        [18, '1, 2, 3, 6, 9, 18', '1, 2, 3, 6, 18', '2, 3, 6, 9, 18', '1, 2, 3, 6, 8, 18'],
        [24, '1, 2, 3, 4, 6, 8, 12, 24', '1, 2, 3, 4, 6, 12, 24', '1, 2, 4, 6, 8, 12, 24', '2, 3, 4, 6, 8, 12, 24'],
        [28, '1, 2, 4, 7, 14, 28', '1, 2, 4, 7, 28', '1, 2, 4, 14, 28', '2, 4, 7, 14, 28'],
        [30, '1, 2, 3, 5, 6, 10, 15, 30', '1, 2, 3, 5, 6, 15, 30', '1, 3, 5, 6, 10, 15, 30', '1, 2, 5, 6, 10, 15, 30']
      ]);
      return H.mkQ(1, 'Lista todos os divisores de ' + pack[0] + ' (só pontua se estiver tudo certo):',
        pack[1], [pack[2], pack[3], pack[4]],
        'Usa o método dos pares em arco-íris para encontrar todos os números que dividem exatamente ' + pack[0] + ' , sem esquecer o 1 e o próprio número: ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 數因數個數
      var n = H.pick([16, 20, 24, 32, 36]);
      var fs = getFactors(n);
      return H.mkQ(1, 'O algarismo ' + n + ' tem quantos divisores diferentes?',
        fs.length + ' maçãs', [(fs.length - 1) + ' maçãs', (fs.length + 1) + ' maçãs', (fs.length - 2) + ' maçãs'],
        n + ' tem os seguintes divisores: ' + fs.join(', ') + ', o que dá ' + fs.length + ' maçãs.', { mode: 'fill' });
    },
    function () { // T04 判斷哪個是倍數
      var n = H.pick([7, 8, 9, 12, 13]), good = n * H.ri(5, 9);
      return H.mkQ(1, 'Qual dos seguintes números é, de ' + n + ' , múltiplo(s)?',
        String(good), [String(good + 2), String(good - 3), String(good + 5)],
        good + ' ÷ ' + n + ' = ' + (good / n) + ', sem resto, logo ' + good + ' são ' + n + ' — múltiplo.', { mode: 'mc' });
    },
    function () { // T05 判斷哪個是因數
      var n = H.pick([48, 56, 60, 72]), fs = getFactors(n).filter(function (x) { return x > 3 && x < n; });
      var good = H.pick(fs);
      var bads = [7, 11, 13, 17, 19, 23].filter(function (x) { return n % x !== 0; }).slice(0, 3);
      return H.mkQ(1, 'Qual dos seguintes números é, de ' + n + ' , divisor?',
        String(good), bads.map(String),
        n + ' ÷ ' + good + ' = ' + (n / good) + ' (divisão exata), logo ' + good + ' são ' + n + ' — divisor.', { mode: 'mc' });
    },
    function () { // T06 最大因數與最小倍數概念
      var n = H.ri(17, 65);
      return H.mkQ(1, 'O número ' + n + ' : quais são o seu «maior divisor» e o seu «menor múltiplo»?',
        'Todos medem ' + n, ['1 e ' + n, n + ' e ' + (2 * n), '1 e ' + (2 * n)],
        'Para qualquer número inteiro positivo, o menor divisor é 1 e o maior divisor é o próprio número (' + n + '); o menor múltiplo também é o próprio número (' + n + ')。', { mode: 'mc' });
    },
    function () { // T07 因數與倍數的相互關係
      var a = H.ri(6, 9), b = H.ri(4, 8), prod = a * b;
      return H.mkQ(1, 'Como ' + a + ' × ' + b + ' = ' + prod + ', qual das seguintes afirmações está «correta»?',
        prod + ' são ' + a + ' (múltiplo), e ' + a + ' são ' + prod + ' (divisor)',
        [a + ' são ' + prod + ' (múltiplo), e ' + prod + ' são ' + a + ' (divisor)',
         prod + ' são ' + a + ' e ' + b + ' (divisor)',
         a + ' são ' + b + ' (múltiplo)'],
        'Lembra-te da regra: «O número maior é múltiplo do menor, e o número menor é divisor do maior».', { mode: 'mc' });
    },
    function () { // T08 2 的倍數（雙數）判別
      var odd1 = H.ri(10, 49) * 2 + 1, odd2 = H.ri(50, 99) * 2 + 1, odd3 = H.ri(100, 199) * 2 + 1;
      var even = H.ri(20, 90) * 2;
      return H.mkQ(1, 'Qual dos seguintes números é múltiplo de 2 (número par)?',
        String(even), [String(odd1), String(odd2), String(odd3)],
        'Os números terminados em 0, 2, 4, 6 ou 8 são múltiplos de 2; apenas ' + even + ' cumpre essa condição.', { mode: 'mc' });
    },
    function () { // T09 5 的倍數判別
      var good = H.ri(11, 39) * 5;
      return H.mkQ(1, 'Qual dos seguintes números é «divisível por 5»?',
        String(good), [String(good + 2), String(good + 3), String(good - 1)],
        'Os números terminados em 0 ou 5 são múltiplos de 5; ' + good + ' cumpre essa condição.', { mode: 'mc' });
    },
    function () { // T10 3 的倍數判別（各位數字之和）
      var good = H.pick([123, 246, 357, 468, 519, 624, 735]);
      return H.mkQ(1, 'Sem dividir, usando a soma dos algarismos, qual dos seguintes números é «múltiplo de 3»?',
        String(good), [String(good + 1), String(good + 2), String(good - 1)],
        'Se a soma dos algarismos for divisível por 3, o número é múltiplo de 3: ' + good + ' : a soma dos seus algarismos é divisível por 3.', { mode: 'mc' });
    },
    function () { // T11 某範圍內某數的倍數個數
      var n = H.pick([6, 7, 8, 9]), limit = 50;
      var cnt = Math.floor(limit / n);
      return H.mkQ(1, 'De 1 a ' + limit + ' , quantos são, de ' + n + ' , múltiplo(s)?',
        cnt + ' maçãs', [(cnt - 1) + ' maçãs', (cnt + 1) + ' maçãs', (cnt + 2) + ' maçãs'],
        limit + ' ÷ ' + n + ' = ' + cnt + ' … ' + (limit % n) + ', logo há no total ' + cnt + ' maçãs.', { mode: 'fill' });
    },
    function () { // T12 排長方形陣列（因數配對數）
      var n = H.pick([12, 18, 20, 24]);
      var pairs = Math.ceil(getFactors(n).length / 2);
      return H.mkQ(1, 'Decomponha ' + n + ' cartões quadrados iguais, sem deixar espaços, para formar um retângulo (sem contar rotações repetidas, como 2×6 e 6×2 que contam como a mesma), quantas maneiras diferentes há de os montar?',
        pairs + ' formas', [(pairs * 2) + ' formas', (pairs + 1) + ' formas', (pairs - 1) + ' formas'],
        'O número de formas equivale aos pares de divisores do número ' + n + ' (que tem ' + getFactors(n).length + ' divisores, formando ' + pairs + ' pares), isto é, ' + pairs + ' formas.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 某數同時是「A 的倍數」也是「A 的因數」
      var k = H.ri(14, 48);
      return H.mkQ(2, 'Um número misterioso é, do número ' + k + ' , um divisor e, ao mesmo tempo, do número ' + k + ' , um múltiplo. Qual é esse número misterioso?',
        String(k), ['1', String(2 * k), String(k * k)],
        'O maior divisor e o menor múltiplo de um número são ambos o próprio número, pelo que o único número que satisfaz ambos é ' + k + '!',
        { mode: 'fill', trap: 'Maior divisor igual ao menor múltiplo' });
    },
    function () { // T14 [陷阱] 完全平方數的因數個數是單數（如 36 有 9 個，不是 10 個！）
      var s = H.pick([4, 6, 8, 9]), n = s * s, fs = getFactors(n);
      return H.mkQ(2, 'O número ' + n + ' tem quantos divisores diferentes? (Atenção ao par repetido ' + s + ' × ' + s + '!)',
        fs.length + ' maçãs', [(fs.length + 1) + ' maçãs', (fs.length - 1) + ' maçãs', (fs.length + 2) + ' maçãs'],
        n + ' — divisores: ' + fs.join(', ') + '. Como ' + s + ' × ' + s + ' = ' + n + '，' + s + ' só conta uma vez, há um número ímpar (' + fs.length + ' ) de divisores!',
        { mode: 'fill', trap: 'Em quadrados perfeitos, o divisor repetido conta apenas uma vez' });
    },
    function () { // T15 [陷阱] 同時是 2、3、5 的倍數（最小兩位/三位數）
      var min2 = 30, min3 = 120;
      var ask3 = H.ri(0, 1) === 1;
      return H.mkQ(2, 'Qual é o «menor número de ' + (ask3 ? 'Qua' : 'dois') + ' algarismos» que é simultaneamente múltiplo de 2, 3 e 5?',
        String(ask3 ? min3 : min2),
        ask3 ? ['105', '110', '150'] : ['15', '20', '60'],
        'Por ser múltiplo de 2 e de 5, o algarismo das unidades tem de ser 0; como também tem de ser divisível por 3, é múltiplo de 30, e o menor ' + (ask3 ? 'O número de três algarismos é 120' : 'O número de dois algarismos é 30') + '。',
        { mode: 'fill', trap: 'Múltiplos comuns de 2/3/5 têm sempre 0 nas unidades' });
    },
    function () { // T16 [陷阱] 某區間內（如 30 至 60 之間）的倍數
      var n = H.pick([7, 8, 9]), lo = 30, hi = 60;
      var list = [];
      for (var v = lo; v <= hi; v++) if (v % n === 0) list.push(v);
      return H.mkQ(2, 'em ' + lo + ' a ' + hi + ' , qual é a soma de todos os múltiplos de ' + n + ' nesse intervalo?',
        String(list.reduce(function (a, b) { return a + b; }, 0)),
        [String(list[0] + list[list.length - 1]), String(list.reduce(function (a, b) { return a + b; }, 0) - list[0]), String(list.length)],
        'Os múltiplos correspondentes são ' + list.join(', ') + ', soma = ' + list.join(' + ') + ' = ' + list.reduce(function (a, b) { return a + b; }, 0) + '。',
        { mode: 'fill', trap: 'Omissão dos extremos no intervalo ou resposta com a quantidade em vez da soma' });
    },
    function () { // T17 [陷阱] 質數概念預熱（只有 2 個因數的數 vs 1 只有 1 個因數）
      return H.mkQ(2, 'Sobre o número de divisores do algarismo «1», qual das seguintes afirmações está «correta»?',
        '1 tem apenas 1 divisor (o próprio 1)', ['1 tem 2 divisores', '1 não tem nenhum divisor', '1 não é divisor de outros números inteiros'],
        '1 tem apenas 1 divisor; além disso, 1 é o menor divisor de todos os números inteiros positivos.', { mode: 'mc', trap: 'Erro ao pensar que todos os números têm pelo menos 2 divisores' });
    },
    function () { // T18 [陷阱] 既是 A 的因數，又是 B 的倍數
      var pack = H.pick([
        [36, 6, '6, 12, 18, 36', '6, 12, 18', '12, 18, 36', '1, 6, 12, 18, 36'],
        [48, 8, '8, 16, 24, 48', '8, 16, 24', '8, 16, 32, 48', '1, 8, 16, 24, 48'],
        [40, 5, '5, 10, 20, 40', '5, 10, 15, 20, 40', '5, 10, 20', '1, 5, 10, 20, 40']
      ]);
      return H.mkQ(2, 'Indica todos os números que «são ' + pack[0] + ' , um divisor e, ao mesmo tempo, do número ' + pack[1] + ' como múltiplos» (só conta se acertar todos):',
        pack[2], [pack[3], pack[4], pack[5]],
        'Primeiro considera ' + pack[0] + ' (os seus divisores) e seleciona os divisíveis por ' + pack[1] + ' : ' + pack[2] + ' (não te esqueças do próprio ' + pack[1] + ' e ' + pack[0] + ' !).',
        { mode: 'mc', trap: 'Seleção com dupla condição (incluindo os próprios extremos)' });
    },
    function () { // T19 [高階] 數字卡組 3 的倍數（填方格求所有可能值之和）
      var d1 = H.ri(2, 7), d2 = H.ri(1, 8);
      var rem = (d1 + d2) % 3;
      var cands = [];
      for (var x = 0; x <= 9; x++) if ((d1 + d2 + x) % 3 === 0) cands.push(x);
      var maxX = cands[cands.length - 1];
      return H.mkQ(3, '(Desafio) O número de três algarismos « ' + d1 + '□' + d2 + ' » é múltiplo de 3. Qual é o «maior» algarismo que se pode colocar no quadrado □? Quantos algarismos possíveis existem ao todo?',
        'O maior é ' + maxX + ', o que dá ' + cands.length + ' maçãs',
        ['O maior é ' + (maxX - 3) + ', o que dá ' + (cands.length - 1) + ' maçãs', 'O maior é 9, são 3 ao todo', 'O maior é ' + maxX + ', o que dá ' + (cands.length - 1) + ' maçãs'],
        'Soma dos algarismos = ' + d1 + ' + ' + d2 + ' + □ tem de ser múltiplo de 3; pode colocar-se ' + cands.join(', ') + ', o maior é ' + maxX + ', o que dá ' + cands.length + ' ao todo (atenção: o 0 pode ficar nas dezenas!).',
        { mode: 'mc', trap: 'Esquecimento do 0 no quadrado das dezenas' });
    },
    function () { // T20 [高階] 分組活動因數篩選應用題
      var tot = H.pick([36, 42, 48]);
      var valid = getFactors(tot).filter(function (x) { return x >= 4 && x <= 10; });
      return H.mkQ(3, '(Problema de cálculo) Na aula de Educação Física há ' + tot + ' alunos. O professor quer dividi-los em grupos iguais, com 4 a 10 alunos por grupo (inclusive), sem que ninguém fique de fora. De quantas maneiras diferentes pode fazê-lo?',
        valid.length + ' formas', [(valid.length + 1) + ' formas', (valid.length - 1) + ' formas', getFactors(tot).length + ' formas'],
        'O número de alunos por grupo tem de ser divisor de ' + tot + ' ; os divisores entre 4 e 10 são: ' + valid.join(', ') + ', logo há no total ' + valid.length + ' maneiras diferentes.',
        { mode: 'word', trap: 'Problema de agrupamento por divisores num intervalo' });
    }
  ];

  // =========================================================================
  // 04. MATH-P4-04-HCFLCM：公倍數與公因數（L.C.M. 與 H.C.F.，20 種題型）
  // =========================================================================
  B.P4['MATH-P4-04-HCFLCM'] = [
    function () { // T01 求兩數的 H.C.F.（最大公因數）
      var pack = H.pick([[12, 18], [16, 24], [18, 27], [20, 30], [24, 36], [28, 42]]);
      var h = H.gcd(pack[0], pack[1]);
      return H.mkQ(1, 'Dados os números ' + pack[0] + ' e ' + pack[1] + ' , calcula o máximo divisor comum (MDC):',
        String(h), [String(lcm(pack[0], pack[1])), String(h / 2 || 1), String(h * 2)],
        pack[0] + ' e ' + pack[1] + ' : o maior dos divisores comuns é ' + h + ' (não confundas com o MMC!).', { mode: 'fill' });
    },
    function () { // T02 求兩數的 L.C.M.（最小公倍數）
      var pack = H.pick([[6, 8], [6, 9], [8, 12], [9, 12], [10, 15], [12, 18]]);
      var l = lcm(pack[0], pack[1]);
      return H.mkQ(1, 'Dados os números ' + pack[0] + ' e ' + pack[1] + ' , calcula o mínimo múltiplo comum (MMC):',
        String(l), [String(H.gcd(pack[0], pack[1])), String(pack[0] * pack[1]), String(l * 2)],
        pack[0] + ' e ' + pack[1] + ' : o primeiro múltiplo comum é ' + l + '。', { mode: 'fill' });
    },
    function () { // T03 列出所有公因數（全對才給分）
      var pack = H.pick([
        [12, 18, '1, 2, 3, 6', '1, 2, 3', '2, 3, 6', '1, 2, 3, 6, 9'],
        [16, 24, '1, 2, 4, 8', '1, 2, 4', '2, 4, 8', '1, 2, 4, 8, 16'],
        [18, 30, '1, 2, 3, 6', '1, 2, 3, 5, 6', '2, 3, 6', '1, 3, 6']
      ]);
      return H.mkQ(1, 'Lista todos os divisores de ' + pack[0] + ' e ' + pack[1] + ' , indica «todos os divisores comuns» (só conta se acertar todos):',
        pack[2], [pack[3], pack[4], pack[5]],
        'Encontra primeiro o MDC; todos os divisores do MDC são todos os divisores comuns: ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T04 求頭三個公倍數（全對才給分）
      var pack = H.pick([[4, 6, 12], [6, 9, 18], [8, 12, 24], [6, 10, 30]]);
      var l = pack[2];
      return H.mkQ(1, 'Lista todos os divisores de ' + pack[0] + ' e ' + pack[1] + ' , indica os «três primeiros múltiplos comuns» (só conta se acertar todos):',
        l + ', ' + (l * 2) + ', ' + (l * 3),
        [(pack[0] * pack[1]) + ', ' + (pack[0] * pack[1] * 2) + ', ' + (pack[0] * pack[1] * 3),
         l + ', ' + (l + pack[1]) + ', ' + (l + 2 * pack[1]),
         (l / 2) + ', ' + l + ', ' + (l * 2)],
        'Todos os múltiplos comuns são múltiplos do MMC (' + l + '): ' + l + ', ' + (l * 2) + ', ' + (l * 3) + '。', { mode: 'mc' });
    },
    function () { // T05 倍數關係的兩數（直接秒殺 H.C.F. 與 L.C.M.）
      var sm = H.pick([6, 8, 9, 12, 15]), bg = sm * H.ri(2, 4);
      return H.mkQ(1, 'Sabendo que ' + bg + ' são ' + sm + ' (múltiplo), então para ' + sm + ' e ' + bg + ' , quais são, respetivamente, o MDC e o MMC?',
        'H.C.F. = ' + sm + '，L.C.M. = ' + bg,
        ['H.C.F. = ' + bg + '，L.C.M. = ' + sm, 'H.C.F. = 1，L.C.M. = ' + (sm * bg), 'H.C.F. = ' + (sm / 2) + '，L.C.M. = ' + bg],
        'Quando o número maior é múltiplo do menor: o menor é o MDC (' + sm + ') e o maior é o MMC (' + bg + ')!', { mode: 'mc' });
    },
    function () { // T06 互質兩數（如 7 與 9，H.C.F.=1，L.C.M.=積）
      var pack = H.pick([[5, 8], [7, 9], [4, 9], [8, 9], [5, 12]]);
      return H.mkQ(1, pack[0] + ' e ' + pack[1] + ' , quais são, respetivamente, o MDC e o MMC?',
        'H.C.F. = 1，L.C.M. = ' + (pack[0] * pack[1]),
        ['H.C.F. = 0，L.C.M. = ' + (pack[0] * pack[1]), 'H.C.F. = ' + pack[0] + '，L.C.M. = ' + pack[1], 'H.C.F. = 1，L.C.M. = ' + (pack[0] + pack[1])],
        pack[0] + ' e ' + pack[1] + ' não têm divisor comum maior que 1 (primos entre si), logo MDC = 1 e MMC = produto dos dois números = ' + (pack[0] * pack[1]) + '。', { mode: 'mc' });
    },
    function () { // T07 求某範圍內最大的公倍數
      var pack = H.pick([[6, 8, 24, 100], [8, 12, 24, 100], [6, 9, 18, 100], [10, 15, 30, 100]]);
      var l = pack[2], maxV = Math.floor(pack[3] / l) * l;
      return H.mkQ(1, 'Entre 1 e 100, para ' + pack[0] + ' e ' + pack[1] + ' , qual é o maior múltiplo comum?',
        String(maxV), [String(l), String(maxV - l), String(maxV + l)],
        'L.C.M. = ' + l + '；100 ÷ ' + l + ' = ' + Math.floor(100 / l) + ' … ' + (100 % l) + ', maior múltiplo comum = ' + l + ' × ' + Math.floor(100 / l) + ' = ' + maxV + '。', { mode: 'fill' });
    },
    function () { // T08 已知 L.C.M. 求第 k 個公倍數
      var l = H.pick([12, 15, 18, 24]), k = H.ri(3, 6);
      return H.mkQ(1, 'O mínimo múltiplo comum (MMC) de dois números é ' + l + '; qual é o ' + k + ' .º múltiplo comum destes dois números?',
        String(l * k), [String(l + k), String(l * (k - 1)), String(l * (k + 1))],
        'O ' + k + ' .º múltiplo comum = MMC × ' + k + ' = ' + l + ' × ' + k + ' = ' + (l * k) + '。', { mode: 'fill' });
    },
    function () { // T09 已知 H.C.F. 求所有公因數個數
      var h = H.pick([12, 16, 18, 20]), fs = getFactors(h);
      return H.mkQ(1, 'O máximo divisor comum (MDC) dos números A e B é ' + h + '; quantos divisores comuns têm A e B ao todo?',
        fs.length + ' maçãs', [(fs.length - 1) + ' maçãs', (fs.length + 1) + ' maçãs', '1 moeda'],
        'Todos os divisores comuns dos dois números são os divisores do MDC (' + h + '): ' + fs.join(', ') + ', num total de ' + fs.length + ' maçãs.', { mode: 'fill' });
    },
    function () { // T10 同時開出巴士（L.C.M. 基本應用）
      var pack = H.pick([[12, 18, 36], [10, 15, 30], [8, 12, 24], [15, 20, 60]]);
      return H.mkQ(1, 'O autocarro A parte a cada ' + pack[0] + ' minutos e o autocarro B parte a cada ' + pack[1] + ' minutos. Os dois partiram juntos às 8:00 da manhã; daqui a quantos minutos voltarão a partir juntos pela primeira vez?',
        pack[2] + ' minutos', [H.gcd(pack[0], pack[1]) + ' minutos', (pack[0] + pack[1]) + ' minutos', (pack[2] * 2) + ' minutos'],
        'Para saber quando voltam a partir juntos, calcula-se MMC(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' minutos.', { mode: 'fill' });
    },
    function () { // T11 剪成最長等長小段（H.C.F. 基本應用）
      var pack = H.pick([[24, 36, 12], [18, 30, 6], [20, 28, 4], [32, 48, 16]]);
      return H.mkQ(1, 'Há duas fitas, uma vermelha e uma azul, com comprimentos de ' + pack[0] + ' cm e ' + pack[1] + ' cm, respetivamente. Querem cortar-se ambas em pedaços iguais sem sobrar nada; qual é o comprimento máximo, em cm, de cada pedaço?',
        pack[2] + ' cm', [lcm(pack[0], pack[1]) + ' cm', (pack[2] / 2) + ' cm', (pack[1] - pack[0]) + ' cm'],
        'Para achar o comprimento máximo de cada pedaço, calcula-se MDC(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' cm。', { mode: 'fill' });
    },
    function () { // T12 判斷是否公倍數／公因數概念
      return H.mkQ(1, 'Para quaisquer dois números inteiros positivos, qual das seguintes afirmações é sempre verdadeira?',
        'O menor divisor comum é sempre 1 e não existe maior múltiplo comum',
        ['O maior múltiplo comum é sempre o produto dos dois números', 'O mínimo múltiplo comum é sempre menor que o máximo divisor comum', 'Os dois números nunca têm o divisor comum 1'],
        '1 é divisor de qualquer número, pelo que o menor divisor comum é sempre 1; os múltiplos estendem-se infinitamente, logo não há maior múltiplo comum.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] H.C.F. 應用問「共可剪成多少段」而非「每段幾長」！
      var pack = H.pick([[24, 36, 12], [18, 27, 9], [30, 45, 15], [20, 32, 4]]);
      var seg = (pack[0] / pack[2]) + (pack[1] / pack[2]);
      return H.mkQ(2, 'Cortando duas ripas de madeira com comprimentos de ' + pack[0] + ' cm e ' + pack[1] + ' cm no maior comprimento igual possível (sem desperdício), «quantos pedaços se obtêm ao todo»? (Atenção: pergunta-se o número de pedaços!)',
        seg + ' pedaços', [pack[2] + ' pedaços', (pack[0] / pack[2]) + ' pedaços', (pack[1] / pack[2]) + ' pedaços'],
        'Comprimento máximo de cada pedaço = MDC(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' cm; total de pedaços = ' + pack[0] + ' ÷ ' + pack[2] + ' + ' + pack[1] + ' ÷ ' + pack[2] + ' = ' + (pack[0] / pack[2]) + ' + ' + (pack[1] / pack[2]) + ' = ' + seg + ' pedaços (não respondas apenas o MDC!).',
        { mode: 'fill', trap: 'Erro comum em problemas de MDC: responder o tamanho do pedaço em vez do total de pedaços' });
    },
    function () { // T14 [陷阱] L.C.M. 結合具體鐘面時間（幾時幾分再次同時響）
      var pack = H.pick([[12, 15, 60, '9:00'], [10, 12, 60, '9:00'], [15, 20, 60, '9:00'], [15, 18, 90, '9:30']]);
      return H.mkQ(2, 'O relógio A toca a cada ' + pack[0] + ' minutos e o relógio B toca a cada ' + pack[1] + ' minutos. Os dois tocaram juntos às 8:00 da manhã; a que horas da manhã voltarão a tocar juntos?',
        'Manhã: ' + pack[3], ['8: ' + (pack[0] + pack[1]), '8: ' + pack[1], '10:00'],
        'L.C.M.(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' minutos; às 8:00 somam-se ' + pack[2] + ' minutos = ' + pack[3] + '。',
        { mode: 'mc', trap: 'Conversão do MMC em horas no relógio' });
    },
    function () { // T15 [陷阱] 用長方形瓷磚拼最小正方形（L.C.M. 求邊長 vs 所需塊數！）
      var pack = H.pick([[6, 8, 24], [6, 9, 18], [4, 6, 12], [8, 12, 24]]);
      var side = pack[2], blocks = (side / pack[0]) * (side / pack[1]);
      return H.mkQ(2, 'Usando autocolantes retangulares com ' + pack[1] + ' cm de comprimento e ' + pack[0] + ' cm, sem sobreposição, para formar o menor quadrado possível, quantos autocolantes são necessários no mínimo?',
        blocks + ' autocolantes', [side + ' autocolantes', ((side / pack[0]) + (side / pack[1])) + ' autocolantes', (blocks * 2) + ' autocolantes'],
        'Lado mínimo do quadrado = MMC(' + pack[0] + ', ' + pack[1] + ') = ' + side + ' cm; no comprimento são precisos ' + (side / pack[1]) + ' e na largura são precisos ' + (side / pack[0]) + ' , num total de ' + (side / pack[1]) + ' × ' + (side / pack[0]) + ' = ' + blocks + ' autocolantes (não respondas diretamente o lado de ' + side + '!)。',
        { mode: 'fill', trap: 'Esquecimento de multiplicar as quantidades de comprimento e largura ao formar um quadrado com MMC' });
    },
    function () { // T16 [陷阱] 同時分兩種禮物（問最多分給幾位小朋友，以及每人分得幾件）
      var pack = H.pick([[24, 32, 8], [18, 24, 6], [30, 42, 6], [28, 35, 7]]);
      var kids = pack[2], each = (pack[0] / kids) + (pack[1] / kids);
      return H.mkQ(2, 'A professora distribui igualmente ' + pack[0] + ' rebuçados e ' + pack[1] + ' bolachas pelo maior número possível de crianças, sem sobrar nada. Quantos doces (rebuçados e bolachas) recebe cada criança ao todo?',
        each + ' unidades de', [kids + ' unidades de', (pack[0] / kids) + ' unidades de', (pack[1] / kids) + ' unidades de'],
        'Número máximo de crianças = MDC(' + pack[0] + ', ' + pack[1] + ') = ' + kids + ' crianças; cada uma recebe ' + (pack[0] / kids) + ' rebuçados + ' + (pack[1] / kids) + ' bolachas = ' + each + ' unidades.',
        { mode: 'fill', trap: 'Pergunta-se o total de itens por pessoa e não o número de pessoas' });
    },
    function () { // T17 [陷阱] 餘數相同（除以 A 和 B 均餘 1，求最小數）
      var pack = H.pick([[4, 6, 12], [6, 8, 24], [5, 6, 30], [6, 9, 18]]);
      var ans = pack[2] + 1;
      return H.mkQ(2, 'Um saco tem mais de 10 berlindes; quer sejam divididos igualmente por ' + pack[0] + ' pessoas quer por ' + pack[1] + ' pessoas, «sobra sempre 1 berlinde». Quantos berlindes tem o saco no mínimo?',
        ans + ' pontos', [pack[2] + ' pontos', (pack[2] - 1) + ' pontos', (pack[0] * pack[1] + 1) + ' pontos'],
        'Primeiro calcula-se MMC(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' e soma-se 1 berlinde que sobra, obtendo ' + ans + ' pontos.',
        { mode: 'fill', trap: 'Problemas de resto igual exigem MMC + resto' });
    },
    function () { // T18 [陷阱] 兩數都是大於 1 的數，已知其中一數和 H.C.F.／L.C.M. 反推另一數
      var pack = H.pick([[12, 18, 6, 36], [8, 12, 4, 24], [10, 15, 5, 30], [16, 24, 8, 48]]);
      return H.mkQ(2, 'O número A é ' + pack[0] + ', o máximo divisor comum de A e B é ' + pack[2] + ' e o mínimo múltiplo comum é ' + pack[3] + '. Qual é o número B?',
        String(pack[1]), [String(pack[3] - pack[0]), String(pack[2] * 2), String(pack[3] / 2)],
        'Usando a propriedade «A × B = MDC × MMC»: B = ' + pack[2] + ' × ' + pack[3] + ' ÷ ' + pack[0] + ' = ' + pack[1] + '。',
        { mode: 'fill', trap: 'Cálculo do valor desconhecido (produto dos dois números = MDC × MMC)' });
    },
    function () { // T19 [高階] 日曆值日遇合（每隔 N 天 ＝ 週期 N＋1？小心港式「每 N 天一次」語意）
      var pack = H.pick([[4, 6, 12], [6, 8, 24], [3, 5, 15], [4, 5, 20]]);
      var startDay = H.ri(1, 5), nextDay = startDay + pack[2];
      return H.mkQ(3, '(Problema de cálculo) O Lucas vai à biblioteca a cada ' + pack[0] + ' dias e a Sofia vai a cada ' + pack[1] + ' dias. Foram juntos à biblioteca no dia ' + startDay + ' de maio; em que dia de maio voltarão a encontrar-se na biblioteca?',
        'Maio, dia ' + nextDay + ' do mês', ['Maio, dia ' + pack[2] + ' do mês', 'Maio, dia ' + (startDay + pack[0] + pack[1]) + ' do mês', 'Maio, dia ' + (nextDay - 1) + ' do mês'],
        'L.C.M.(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' dias; a partir de maio, dia ' + startDay + ' , somam-se ' + pack[2] + ' dias = maio, dia ' + nextDay + ' (não respondas diretamente dia ' + pack[2] + ' esquecendo-te de somar a data inicial ' + startDay + '!)。',
        { mode: 'word', trap: 'Cálculo de data esquecendo-se de somar o dia inicial' });
    },
    function () { // T20 [高階] 長方形剪成最大相同正方形（無剩餘，求剪出個數）
      var pack = H.pick([[36, 24, 12], [45, 30, 15], [40, 24, 8], [48, 36, 12]]);
      var side = pack[2], cnt = (pack[0] / side) * (pack[1] / side);
      return H.mkQ(3, '(Problema de cálculo) Corta-se uma folha retangular de papel colorido com ' + pack[0] + ' cm de comprimento e ' + pack[1] + ' cm em vários quadrados do mesmo tamanho e com a maior área possível, sem sobrar papel. Quantos quadrados se podem recortar ao todo?',
        cnt + ' autocolantes', [side + ' autocolantes', ((pack[0] / side) + (pack[1] / side)) + ' autocolantes', (cnt * 2) + ' autocolantes'],
        'Lado máximo do quadrado = MDC(' + pack[0] + ', ' + pack[1] + ') = ' + side + ' cm; no comprimento cortam-se ' + (pack[0] / side) + ' e na largura cortam-se ' + (pack[1] / side) + ' , num total de ' + (pack[0] / side) + ' × ' + (pack[1] / side) + ' = ' + cnt + ' autocolantes.',
        { mode: 'word', trap: 'Recortar quadrados máximos de um retângulo (MDC e depois quantidade)' });
    }
  ];

  // =========================================================================
  // 05. MATH-P4-05-DISTRIB：四則混合計算（二）與乘法分配性質（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-05-DISTRIB'] = [
    function () { // T01 先乘後加
      var a = H.ri(18, 45), b = H.ri(6, 12), c = H.ri(4, 9), ans = a + b * c;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' × ' + c + ' =',
        String(ans), [String((a + b) * c), String(ans + 10), String(ans - b)],
        'Primeiro multiplicação e divisão, depois adição e subtração: ' + a + ' + ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 先除後減
      var d = H.ri(4, 9), q = H.ri(6, 14), b = d * q, a = H.ri(q + 15, q + 45), ans = a - q;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(Math.round((a - b) / d) || ans + 5), String(a + q), String(ans + 2)],
        'Calcula primeiro a divisão ' + b + ' ÷ ' + d + ' = ' + q + ', e depois calcula ' + a + ' − ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 括號優先（先加後乘）
      var a = H.ri(12, 26), b = H.ri(8, 19), c = H.ri(4, 8), ans = (a + b) * c;
      return H.mkQ(1, 'Calcula: (' + a + ' + ' + b + ') × ' + c + ' =',
        String(ans), [String(a + b * c), String(a * c + b), String(ans + c)],
        'Calcula primeiro dentro dos parênteses: ' + a + ' + ' + b + ' = ' + (a + b) + ', e depois multiplica por ' + c + ' dá ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 括號優先（先減後除）
      var d = H.ri(4, 9), q = H.ri(7, 16), b = H.ri(14, 32), a = d * q + b;
      return H.mkQ(1, 'Calcula: (' + a + ' − ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(Math.max(1, q - 2)), String(d * q)],
        'Calcula primeiro dentro dos parênteses: ' + a + ' − ' + b + ' = ' + (a - b) + ', depois divide por ' + d + ' dá ' + q + '。', { mode: 'fill' });
    },
    function () { // T05 雙乘相加（兩組乘法同時算）
      var a = H.ri(6, 12), b = H.ri(5, 9), c = H.ri(4, 11), d = H.ri(3, 8);
      var ans = a * b + c * d;
      return H.mkQ(1, 'Calcula: ' + a + ' × ' + b + ' + ' + c + ' × ' + d + ' =',
        String(ans), [String((a * b + c) * d), String(ans + 10), String(Math.abs(a * b - c * d))],
        'Calcula primeiro as multiplicações de ambos os lados: ' + (a * b) + ' + ' + (c * d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 乘法分配律正向展開 (a + b) × c
      var a = H.pick([20, 30, 40, 50]), b = H.ri(2, 6), c = H.ri(4, 8);
      return H.mkQ(1, 'Pela propriedade distributiva da multiplicação, (' + a + ' + ' + b + ') × ' + c + ' é igual a qual das seguintes expressões?',
        a + ' × ' + c + ' + ' + b + ' × ' + c,
        [a + ' × ' + c + ' + ' + b, a + ' + ' + b + ' × ' + c, a + ' × ' + b + ' + ' + c],
        'Propriedade distributiva: cada termo dentro dos parênteses multiplica-se por ' + c + ', ou seja, ' + a + ' × ' + c + ' + ' + b + ' × ' + c + '。', { mode: 'mc' });
    },
    function () { // T07 乘法分配律逆向抽出公因數（加法湊 100）
      var c = H.ri(13, 39), a = H.ri(23, 67), b = 100 - a, ans = c * 100;
      return H.mkQ(1, 'Cálculo rápido usando a propriedade distributiva da multiplicação: ' + c + ' × ' + a + ' + ' + c + ' × ' + b + ' =',
        String(ans), [String(c * 10), String(ans + c), String(c * (a - b) > 0 ? c * (a - b) : ans - 100)],
        'Coloca em evidência o fator comum ' + c + '：' + c + ' × (' + a + ' + ' + b + ') = ' + c + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 乘法分配律逆向抽出公因數（減法湊 100）
      var c = H.ri(14, 48), b = H.ri(17, 45), a = 100 + b, ans = c * 100;
      return H.mkQ(1, 'Cálculo rápido usando a propriedade distributiva da multiplicação: ' + c + ' × ' + a + ' − ' + c + ' × ' + b + ' =',
        String(ans), [String(c * 10), String(ans + 100), String(c * (a + b))],
        'Coloca em evidência o fator comum ' + c + '：' + c + ' × (' + a + ' − ' + b + ') = ' + c + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 拆數巧算（× 101 或 × 102）
      var k = H.pick([101, 102]), a = H.ri(23, 68), ans = a * k;
      return H.mkQ(1, 'Calcule com inteligência usando a propriedade distributiva da multiplicação: ' + a + ' × ' + k + ' =',
        String(ans), [String(a * 100 + 1), String(a * 100 + (k - 100)), String(ans + 10)],
        'Decomponha ' + k + ' decompõe-se em (100 + ' + (k - 100) + ')：' + a + ' × 100 + ' + a + ' × ' + (k - 100) + ' = ' + (a * 100) + ' + ' + (a * (k - 100)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 拆數巧算（× 99 或 × 98）
      var k = H.pick([99, 98]), a = H.ri(21, 56), ans = a * k;
      return H.mkQ(1, 'Calcule com inteligência usando a propriedade distributiva da multiplicação: ' + a + ' × ' + k + ' =',
        String(ans), [String(a * 100 - 1), String(a * 100 + a * (100 - k)), String(ans - 10)],
        'Decomponha ' + k + ' escreve-se como (100 - ' + (100 - k) + ')：' + a + ' × 100 − ' + a + ' × ' + (100 - k) + ' = ' + (a * 100) + ' − ' + (a * (100 - k)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 連減性質（a － b － c ＝ a － (b ＋ c)）
      var b = H.ri(34, 68), c = 100 - b, a = H.ri(235, 485), ans = a - 100;
      return H.mkQ(1, 'Cálculo rápido: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        'Subtrair dois números seguidos equivale a subtrair a soma dos dois números: ' + a + ' − (' + b + ' + ' + c + ') = ' + a + ' − 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 兩步購物綜合列式
      var name = H.pick(H.NAMES), p1 = H.ri(14, 28), p2 = H.ri(8, 16), qty = H.ri(3, 6);
      var tot = (p1 + p2) * qty;
      return H.mkQ(1, name + ' comprou ' + qty + ' conjuntos de material escolar; cada conjunto inclui um caderno de ' + p1 + ' € e uma caneta de ' + p2 + ' €. Quanto deve pagar no total? (Escreva a expressão com parênteses)',
        tot + ' $', [(p1 + p2 * qty) + ' $', (p1 * qty + p2) + ' $', (tot + p2) + ' $'],
        'Expressão: (' + p1 + ' + ' + p2 + ') × ' + qty + ' = ' + (p1 + p2) + ' × ' + qty + ' = ' + tot + ' euros.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 隱藏「× 1」的分配律（a × 99 ＋ a）
      var a = H.ri(24, 69), ans = a * 100;
      return H.mkQ(2, 'Cálculo rápido: ' + a + ' × 99 + ' + a + ' = (atenção que o ' + a + ' equivale a ' + a + ' × 1!)',
        String(ans), [String(a * 99), String(a * 99 + 1), String(a * 101)],
        a + ' × 99 + ' + a + ' × 1 = ' + a + ' × (99 + 1) = ' + a + ' × 100 = ' + ans + '。',
        { mode: 'fill', trap: 'Termo × 1 oculto na propriedade distributiva' });
    },
    function () { // T14 [陷阱] 同級乘除切勿亂加括號湊整！（如 72 ÷ 8 × 9 ≠ 72 ÷ 72）
      var a = H.pick([48, 56, 64, 72]), b = 8, c = H.ri(3, 6);
      var ans = (a / b) * c;
      return H.mkQ(2, 'Calcula: ' + a + ' ÷ ' + b + ' × ' + c + ' = (lembre-se: multiplicação e divisão têm a mesma prioridade, calcule da esquerda para a direita!)',
        String(ans), [String(Math.max(1, Math.round(a / (b * c)))), String(a * c / b + 2), String(a / b + c)],
        'Multiplicação e divisão têm a mesma prioridade e devem ser calculadas da esquerda para a direita: ' + a + ' ÷ ' + b + ' = ' + (a / b) + ', e depois multiplica por ' + c + ' dá ' + ans + ' (não multiplique antes de dividir!).',
        { mode: 'fill', trap: 'Erro ao calcular a multiplicação da direita primeiro em multiplicação/divisão da mesma prioridade' });
    },
    function () { // T15 [陷阱] 加減同級湊整陷阱（a － b ＋ c ≠ a － (b ＋ c)）
      var a = H.ri(140, 190), b = H.ri(35, 55), c = H.ri(25, 45);
      var ans = a - b + c;
      return H.mkQ(2, 'Calcula: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - (b + c)), String(a + b + c), String(ans + 10)],
        'Adição e subtração têm a mesma prioridade, calcule da esquerda para a direita: ' + a + ' − ' + b + ' = ' + (a - b) + '; somando mais ' + c + ' dá ' + ans + ' (não coloque + ' + c + ' dentro dos parênteses após o sinal de menos, transformando-o em subtração!).',
        { mode: 'fill', trap: 'Confundir a - b + c com a - (b + c)' });
    },
    function () { // T16 [陷阱] 除法沒有「除數分配律」！
      return H.mkQ(2, 'Em qual das seguintes expressões os dois lados NÃO são iguais? (Lembre-se: na divisão, não se pode distribuir o divisor!)',
        '120 ÷ (4 + 6) = 120 ÷ 4 + 120 ÷ 6',
        ['(40 + 60) ÷ 5 = 40 ÷ 5 + 60 ÷ 5', '25 × (4 + 8) = 25 × 4 + 25 × 8', '180 ÷ 6 ÷ 3 = 180 ÷ (6 × 3)'],
        '120 ÷ (4 + 6) = 120 ÷ 10 = 12, mas 120 ÷ 4 + 120 ÷ 6 = 30 + 20 = 50; os dois resultados são totalmente diferentes!',
        { mode: 'mc', trap: 'Aplicar incorretamente a propriedade distributiva ao divisor' });
    },
    function () { // T17 [陷阱] 連除性質巧算（a ÷ b ÷ c ＝ a ÷ (b × c)）
      var k = H.ri(4, 15), a = k * 20;
      return H.mkQ(2, 'Calcule com inteligência usando a propriedade das divisões sucessivas: ' + a + ' ÷ 4 ÷ 5 =',
        String(k), [String(k * 5), String(k * 4), String(k * 20)],
        'Dividir sucessivamente por dois números equivale a dividir pelo produto dos dois números: ' + a + ' ÷ (4 × 5) = ' + a + ' ÷ 20 = ' + k + '。',
        { mode: 'fill', trap: 'Subtrair divisores ou dividir primeiro pelo último em divisões sucessivas' });
    },
    function () { // T18 [陷阱] 括號決定結果（問哪道列式才正確）
      var tot = H.ri(80, 120), spent = H.ri(24, 44), days = 4;
      return H.mkQ(2, 'O Lucas tinha ' + tot + ' €, gastou ' + spent + ' € em livros e dividiu o dinheiro restante igualmente por ' + days + ' dias para a sua mesada. Qual expressão calcula corretamente a mesada diária?',
        '(' + tot + ' − ' + spent + ') ÷ ' + days,
        [tot + ' − ' + spent + ' ÷ ' + days, tot + ' ÷ ' + days + ' − ' + spent, '(' + tot + ' + ' + spent + ') ÷ ' + days],
        'Deve calcular primeiro o valor restante (colocando a subtração entre parênteses) e depois dividir por ' + days + '：(' + tot + ' − ' + spent + ') ÷ ' + days + '。',
        { mode: 'mc', trap: 'Falta de parênteses na expressão numérica (0 pontos se a expressão estiver errada)' });
    },
    function () { // T19 [高階] 必須用括號列式的兩步找回／均分應用題
      var name = H.pick(H.NAMES), paid = 200, p = H.ri(18, 28), q = H.ri(4, 6);
      var rem = paid - p * q;
      var friends = 2;
      if (rem % 2 !== 0) { p += 1; rem = paid - p * q; }
      var each = rem / friends;
      return H.mkQ(3, '(Problema com expressão; é obrigatório usar parênteses na expressão) ' + name + ' levou 200 € e comprou lápis de cor de ' + q + ' caixas de bolachas a ' + p + ' €, repartindo depois o restante igualmente por 2 irmãs mais novas. Quanto recebeu cada irmã?',
        each + ' $', [rem + ' $', (paid - p * q / 2) + ' $', (each + 5) + ' $'],
        'Expressão: (200 - ' + p + ' × ' + q + ') ÷ 2 = (200 − ' + (p * q) + ') ÷ 2 = ' + rem + ' ÷ 2 = ' + each + ' euros.',
        { mode: 'word', trap: 'É obrigatório usar parênteses na expressão (caso contrário, divide-se antes de subtrair e dá erro)' });
    },
    function () { // T20 [高階] 乘法分配律變式（雙倍轉換：36×28 ＋ 72×36）
      var c = H.ri(12, 29), a = H.ri(24, 46), halfB = (100 - a) / 2;
      if ((100 - a) % 2 !== 0) { a += 1; halfB = (100 - a) / 2; }
      var ans = c * 100;
      return H.mkQ(3, '(Cálculo avançado) Sem fazer contas diretas, calcule usando a propriedade distributiva da multiplicação: ' + c + ' × ' + a + ' + ' + (2 * c) + ' × ' + halfB + ' =',
        String(ans), [String(c * (a + halfB)), String(ans + c), String(ans * 2)],
        'Decomponha ' + (2 * c) + ' × ' + halfB + ' reescreve-se como ' + c + ' × (2 × ' + halfB + ') = ' + c + ' × ' + (2 * halfB) + '; depois coloca-se em evidência ' + c + '：' + c + ' × (' + a + ' + ' + (2 * halfB) + ') = ' + c + ' × 100 = ' + ans + '!',
        { mode: 'word', trap: 'Transformação de múltiplos seguida da propriedade distributiva' });
    }
  ];

  // =========================================================================
  // 06. MATH-P4-06-IMPROPER：真分數、假分數與帶分數互化（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-06-IMPROPER'] = [
    function () { // T01 分類真分數
      var d = H.ri(5, 11), n = H.ri(2, d - 1);
      return H.mkQ(1, 'Qual das seguintes frações é uma «fração própria»?',
        n + '/' + d, [d + '/' + d, (d + 2) + '/' + d, '1 e 1/' + d],
        'Numa fração própria, o numerador é menor que o denominador (valor menor que 1); apenas ' + n + '/' + d + ' cumpre essa condição.', { mode: 'mc' });
    },
    function () { // T02 分類假分數（含分子等於分母！）
      var d = H.ri(4, 9), n = d + H.ri(1, 5);
      return H.mkQ(1, 'Qual das seguintes frações é uma «fração imprópria»?',
        n + '/' + d, [(d - 1) + '/' + d, '2 e 1/' + d, '1/' + d],
        'Numa fração imprópria, o numerador é maior ou igual ao denominador (valor ≥ 1), logo ' + n + '/' + d + ' é uma fração imprópria.', { mode: 'mc' });
    },
    function () { // T03 帶分數化假分數
      var w = H.ri(2, 6), d = H.ri(3, 9), r = H.ri(1, d - 1);
      var num = w * d + r;
      return H.mkQ(1, 'Converta o número misto « ' + w + ' e ' + r + '/' + d + ' » em fração imprópria:',
        num + '/' + d, [(w * r + d) + '/' + d, (w + r) + '/' + d, (num + 1) + '/' + d],
        'Numerador = parte inteira × denominador + numerador original = ' + w + ' × ' + d + ' + ' + r + ' = ' + num + ', mantendo o denominador, obtém-se ' + num + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T04 假分數化帶分數
      var d = H.ri(4, 9), w = H.ri(2, 6), r = H.ri(1, d - 1);
      while (H.gcd(r, d) !== 1) r = 1;
      var num = w * d + r;
      return H.mkQ(1, 'Converta a fração imprópria « ' + num + '/' + d + ' » em número misto:',
        w + ' e ' + r + '/' + d, [(w - 1) + ' e ' + (r + d) + '/' + d, r + ' e ' + w + '/' + d, (w + 1) + ' e ' + r + '/' + d],
        num + ' ÷ ' + d + ' = ' + w + ' … ' + r + '; o quociente é a parte inteira e o resto é o numerador, obtendo-se ' + w + ' e ' + r + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T05 假分數化整數（剛好整除）
      var d = H.ri(3, 9), w = H.ri(3, 8), num = d * w;
      return H.mkQ(1, 'Converta a fração imprópria « ' + num + '/' + d + ' » em número inteiro:',
        String(w), [w + '/' + d, String(w + 1), String(w - 1)],
        num + ' ÷ ' + d + ' = ' + w + ' (sem resto), sendo exatamente igual ao número inteiro ' + w + '。', { mode: 'fill' });
    },
    function () { // T06 整數化指定分母的假分數
      var w = H.ri(3, 7), d = H.ri(4, 9);
      return H.mkQ(1, 'Escreva o número inteiro « ' + w + ' » como uma fração imprópria com denominador ' + d + ' :',
        (w * d) + '/' + d, [w + '/' + d, (w + d) + '/' + d, (w * d + 1) + '/' + d],
        '1 = ' + d + '/' + d + ', logo ' + w + ' = ' + (w * d) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T07 帶分數包含多少個單位分數（1/d）
      var w = H.ri(2, 5), d = H.ri(4, 8), r = H.ri(1, d - 1);
      var cnt = w * d + r;
      return H.mkQ(1, '"' + w + ' e ' + r + '/' + d + ' » equivale a quantos 1/' + d + '?',
        cnt + ' maçãs', [(w + r) + ' maçãs', (w * d) + ' maçãs', r + ' maçãs'],
        'Converta primeiro em fração imprópria ' + cnt + '/' + d + ', ou seja, há no total ' + cnt + ' partes de 1/' + d + '。', { mode: 'fill' });
    },
    function () { // T08 帶分數拆分成「整數 ＋ 真分數」
      var w = H.ri(3, 8), d = H.ri(5, 9), r = H.ri(1, d - 1);
      return H.mkQ(1, '"' + w + ' e ' + r + '/' + d + ' » é igual a qual das seguintes expressões?',
        w + ' + ' + r + '/' + d, [w + ' × ' + r + '/' + d, w + ' − ' + r + '/' + d, w + ' ÷ ' + r + '/' + d],
        'Um número misto representa a parte inteira «somada» à parte fracionária própria, ou seja, ' + w + ' + ' + r + '/' + d + ' (não multiplicada!).', { mode: 'mc' });
    },
    function () { // T09 數線上假分數的位置（兩整數之間）
      var d = H.ri(4, 7), w = H.ri(2, 5), r = H.ri(1, d - 1), num = w * d + r;
      return H.mkQ(1, 'A fração imprópria « ' + num + '/' + d + ' » está entre quais dois números inteiros consecutivos?',
        w + ' e ' + (w + 1), [(w - 1) + ' e ' + w, (w + 1) + ' e ' + (w + 2), '0 e 1'],
        num + '/' + d + ' = ' + w + ' e ' + r + '/' + d + ', sendo maior que ' + w + ' e menor que ' + (w + 1) + '。', { mode: 'mc' });
    },
    function () { // T10 比較帶分數與假分數大小
      var d = H.ri(4, 7), w = H.ri(2, 5), r = H.ri(1, d - 2);
      var leftNum = w * d + r, rightNum = leftNum + 1;
      return H.mkQ(1, 'Compare os valores: « ' + w + ' e ' + r + '/' + d + ' » e « ' + rightNum + '/' + d + ' », qual é maior?',
        rightNum + '/' + d + ' é maior', [w + ' e ' + r + '/' + d + ' é maior', 'São iguais', 'Não é possível comparar'],
        w + ' e ' + r + '/' + d + ' = ' + leftNum + '/' + d + ' ＜ ' + rightNum + '/' + d + '。', { mode: 'mc' });
    },
    function () { // T11 假分數化帶分數並約至最簡
      var w = H.ri(2, 5), half = H.ri(2, 5), d = half * 2, num = w * d + half;
      return H.mkQ(1, 'Converta a fração imprópria « ' + num + '/' + d + ' » em número misto e simplifique até à fração irredutível:',
        w + ' e 1/2', [w + ' e ' + half + '/' + d, (w + 1) + ' e 1/2', w + ' e 1/' + d],
        num + ' ÷ ' + d + ' = ' + w + ' … ' + half + ' → ' + w + ' e ' + half + '/' + d + '; simplificando ao máximo obtém-se ' + w + ' e 1/2.', { mode: 'fill' });
    },
    function () { // T12 除法寫成分數形式（a ÷ b ＝ a/b）
      var d = H.ri(4, 7), w = H.ri(2, 4), r = 1, a = w * d + r;
      return H.mkQ(1, 'Decomponha ' + a + ' pizzas são divididas igualmente por ' + d + ' colegas. Quantas pizzas recebe cada um? (Responda com um número misto)',
        w + ' e ' + r + '/' + d + ' bolachas', [d + '/' + a + ' bolachas', (w + 1) + ' bolachas', w + ' e ' + d + '/' + r + ' bolachas'],
        a + ' ÷ ' + d + ' = ' + a + '/' + d + ' = ' + w + ' e ' + r + '/' + d + ' bolachas.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 分子等於分母（如 7/7）是真分數還是假分數？
      var d = H.ri(5, 12);
      return H.mkQ(2, 'Como se lê corretamente a fração « ' + d + '/' + d + ' » pertence a que tipo de fração?',
        'Fração imprópria', ['Fração própria', 'Número misto', 'Não é fração própria nem fração imprópria'],
        'A definição de fração imprópria é «numerador maior ou IGUAL ao denominador» (valor ≥ 1), logo ' + d + '/' + d + ' (= 1) é uma fração imprópria!',
        { mode: 'mc', trap: 'Confundir fração com numerador igual ao denominador com fração própria' });
    },
    function () { // T14 [陷阱] 未知數使分數成真／假分數（最大真分數與最小假分數）
      var d = H.ri(6, 13);
      return H.mkQ(2, 'Se «a/' + d + ' » é a maior fração própria e «b/' + d + ' » é a menor fração imprópria (sendo a e b inteiros positivos), calcule o valor de a + b:',
        String(2 * d - 1), [String(2 * d), String(2 * d + 1), String(d)],
        'Numerador da maior fração própria: a = ' + (d - 1) + '; numerador da menor fração imprópria: b = ' + d + ' (não confunda com ' + (d + 1) + '!)；a + b = ' + (2 * d - 1) + '。',
        { mode: 'fill', trap: 'Achar que o numerador da menor fração imprópria é d + 1' });
    },
    function () { // T15 [陷阱] 整數拆借 1 改寫（用於退位減法：5 ＝ 4 又 8/8）
      var w = H.ri(4, 9), d = H.ri(5, 11);
      return H.mkQ(2, 'Do número inteiro ' + w + ' , peça 1 emprestado e reescreva em forma de fração: ' + w + ' = ' + (w - 1) + ' e □/' + d + ', que número deve ficar no quadrado □?',
        String(d), [String(w), '1', String(d - 1)],
        'O 1 emprestado = ' + d + '/' + d + ', portanto ' + w + ' = ' + (w - 1) + ' e ' + d + '/' + d + '。',
        { mode: 'fill', trap: 'Pedir 1 emprestado e transformar em fração com numerador e denominador iguais' });
    },
    function () { // T16 [陷阱] 帶分數借 1 化假分數分子（如 3 又 2/7 ＝ 2 又 9/7）
      var w = H.ri(3, 8), d = H.ri(5, 10), r = H.ri(1, d - 2);
      var newR = d + r;
      return H.mkQ(2, 'Reescrever pedindo 1 emprestado: « ' + w + ' e ' + r + '/' + d + ' = ' + (w - 1) + ' e □/' + d + ' ». Que número deve preencher □?',
        String(newR), [String(r + 1), String(d - r), String(10 + r)],
        'Pede-se 1 emprestado à parte inteira, transformando-o em ' + d + '/' + d + ', e soma-se ao valor original ' + r + '/' + d + ' dá ' + newR + '/' + d + ' (não se soma 10!).',
        { mode: 'fill', trap: 'Ao pedir 1 emprestado num número misto, somar 10 por engano' });
    },
    function () { // T17 [陷阱] 排序：混合真分數、假分數、帶分數與整數（全對才給分）
      var d = 5;
      // 9/5 (=1 4/5), 2, 1 又 3/5 (=8/5), 11/5 (=2 1/5)
      return H.mkQ(2, 'Ordene os quatro números do MENOR para o MAIOR: 2, 9/5, 1 e 3/5, 11/5 (só pontua se estiver tudo certo):',
        '1 e 3/5 < 9/5 < 2 < 11/5',
        ['9/5 < 1 e 3/5 < 2 < 11/5', '1 e 3/5 < 2 < 9/5 < 11/5', '11/5 < 2 < 9/5 < 1 e 3/5'],
        'Converta todos em frações impróprias com o mesmo denominador: 1 e 3/5 = 8/5, 9/5, 2 = 10/5, 11/5; do menor para o maior fica 1 e 3/5 < 9/5 < 2 < 11/5.',
        { mode: 'mc', trap: 'Comparação e ordenação de frações em formas mistas' });
    },
    function () { // T18 [陷阱] 帶分數分子反比大於分母之非標準寫法整理
      var w = H.ri(2, 5), d = H.ri(4, 7), extra = d + H.ri(1, d - 1);
      var trueW = w + 1, trueR = extra - d;
      while (H.gcd(trueR, d) !== 1) { extra = d + 1; trueR = 1; }
      return H.mkQ(2, 'Converta o número misto irregular « ' + w + ' e ' + extra + '/' + d + ' » num número misto padrão (a parte fracionária deve ser uma fração própria irredutível):',
        trueW + ' e ' + trueR + '/' + d,
        [w + ' e ' + trueR + '/' + d, (trueW + 1) + ' e ' + trueR + '/' + d, trueW + ' e ' + extra + '/' + d],
        extra + '/' + d + ' = 1 e ' + trueR + '/' + d + '; somando a parte inteira ' + w + ' dá ' + trueW + ' e ' + trueR + '/' + d + '。',
        { mode: 'fill', trap: 'Converter a parte de fração imprópria para a parte inteira' });
    },
    function () { // T19 [高階] 單位分數補滿至下一個整數
      var w = H.ri(2, 5), d = H.ri(5, 9), r = H.ri(1, d - 1);
      var num = w * d + r, need = d - r, nextW = w + 1;
      return H.mkQ(3, '(Desafio) À fração imprópria « ' + num + '/' + d + ' », quantos «1/' + d + ' » é preciso somar no mínimo para obter o menor número inteiro possível? Qual é esse número inteiro?',
        'Some ' + need + ' , obtendo o número inteiro ' + nextW,
        ['Some ' + r + ' , obtendo o número inteiro ' + nextW, 'Some ' + need + ' , obtendo o número inteiro ' + w, 'Some ' + (need + d) + ' , obtendo o número inteiro ' + (nextW + 1)],
        num + '/' + d + ' = ' + w + ' e ' + r + '/' + d + ', faltando para o próximo número inteiro ' + nextW + ' apenas ' + need + '/' + d + ', ou seja, ' + need + ' partes de 1/' + d + '。',
        { mode: 'mc', trap: 'Completar até ao próximo número inteiro' });
    },
    function () { // T20 [高階] 分數的實物重量分配應用題（列式應用題）
      var kg = H.ri(11, 19), bags = H.pick([4, 6, 8]);
      while (kg % bags === 0) kg += 1;
      var ans = H.mixedFrac(kg, bags);
      return H.mkQ(3, '(Problema com cálculo) Colocam-se ' + kg + ' kg de arroz são divididos igualmente em ' + bags + ' sacos. Quanto pesa cada saco em kg? (Responda com um número misto irredutível)',
        ans + ' kg', [H.frac(bags, kg) + ' kg', Math.floor(kg / bags) + ' kg', (Math.floor(kg / bags) + 1) + ' kg'],
        'Expressão horizontal: ' + kg + ' ÷ ' + bags + ' = ' + kg + '/' + bags + ' = ' + ans + ' kg (lembre-se de simplificar até à fração irredutível!).',
        { mode: 'word', trap: 'Divisão convertida em número misto e simplificada ao máximo' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['pt'];
  B.P4 = B.P4 || {};

  // =========================================================================
  // 07. MATH-P4-07-EQUIV：擴分、約分與最簡等值分數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-07-EQUIV'] = [
    function () { // T01 看分數條寫最簡分數（附 SVG）
      var pack = H.pick([[8, 4, '1/2'], [8, 6, '3/4'], [10, 4, '2/5'], [12, 4, '1/3'], [12, 9, '3/4'], [10, 6, '3/5']]);
      return H.mkQ(1, 'O retângulo na figura está dividido em partes iguais. Que fração da figura total está pintada? (Simplifique até à fração irredutível)',
        pack[2], [pack[1] + '/' + pack[0], H.frac(pack[0] - pack[1], pack[0]), '1/' + pack[1]],
        'A figura está dividida em ' + pack[0] + ' partes, pintadas ' + pack[1] + ' partes, obtém-se ' + pack[1] + '/' + pack[0] + '; simplificando até à fração irredutível obtém-se ' + pack[2] + '。',
        { mode: 'fill', svg: H.SVG4.fracBar(pack[0], pack[1]) });
    },
    function () { // T02 基本擴分填分子
      var d = H.pick([3, 4, 5, 7]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var k = H.ri(2, 6);
      return H.mkQ(1, 'Complete a ampliação da fração: ' + n + '/' + d + ' = □/' + (d * k) + ', que número deve ficar no quadrado □?',
        String(n * k), [String(n + k), String(n * (k - 1) || 1), String(d * k - n)],
        'O denominador ' + d + ' multiplicado por ' + k + ' passa a ' + (d * k) + ', pelo que o numerador também é multiplicado por ' + k + '：' + n + ' × ' + k + ' = ' + (n * k) + '。', { mode: 'fill' });
    },
    function () { // T03 基本擴分填分母
      var d = H.pick([4, 5, 6, 7]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var k = H.ri(3, 7);
      return H.mkQ(1, 'Complete a ampliação da fração: ' + n + '/' + d + ' = ' + (n * k) + '/□. Que número deve preencher □?',
        String(d * k), [String(d + k), String(d * (k - 1)), String(n * k + d)],
        'O numerador foi multiplicado por ' + k + ', logo o denominador também é multiplicado por ' + k + '：' + d + ' × ' + k + ' = ' + (d * k) + '。', { mode: 'fill' });
    },
    function () { // T04 基本約分至最簡
      var base = H.pick([[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [5, 6], [3, 7]]);
      var k = H.ri(3, 8);
      var nn = base[0] * k, dd = base[1] * k;
      return H.mkQ(1, 'Simplifique a fração « ' + nn + '/' + dd + ' » até à fração irredutível:',
        base[0] + '/' + base[1], [H.frac(base[0], base[1] + 1), (base[0] * 2) + '/' + (base[1] * 2), base[1] + '/' + base[0]],
        'Divida o numerador e o denominador pelo máximo divisor comum (MDC) ' + k + '：' + nn + '/' + dd + ' = ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T05 判斷哪一個是最簡分數
      var base = H.pick(['5/8', '7/9', '4/7', '5/12', '7/10']);
      return H.mkQ(1, 'Qual das seguintes frações já é uma «fração irredutível»?',
        base, ['6/9', '8/12', '10/15'],
        base + ' tem como único divisor comum do numerador e do denominador o 1, não podendo ser mais simplificada; as outras três podem ser simplificadas.', { mode: 'mc' });
    },
    function () { // T06 辨別等值分數
      var base = H.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      var k = H.ri(3, 6);
      var eq = (base[0] * k) + '/' + (base[1] * k);
      return H.mkQ(1, 'Qual das seguintes frações é equivalente a « ' + base[0] + '/' + base[1] + ' »?',
        eq, [(base[0] + k) + '/' + (base[1] + k), (base[0] * k) + '/' + (base[1] * (k + 1)), (base[0] * 2) + '/' + (base[1] * 3)],
        'Multiplique o numerador e o denominador por ' + k + ' dá ' + eq + ' (nunca «some» o mesmo número ao numerador e ao denominador!).', { mode: 'mc' });
    },
    function () { // T07 連續等式擴分
      var n = 2, d = 5;
      var k1 = H.pick([2, 3]), k2 = H.pick([4, 6]);
      return H.mkQ(1, 'Complete a fração equivalente: ' + n + '/' + d + ' = ' + (n * k1) + '/' + (d * k1) + ' = □/' + (d * k2) + ', que número deve estar em □?',
        String(n * k2), [String(n * k1 + k2), String(d * k2 - n), String(n * k2 + 1)],
        'é formado por ' + n + '/' + d + ' ampliada por ' + k2 + ' vezes: ' + n + ' × ' + k2 + ' = ' + (n * k2) + '。', { mode: 'fill' });
    },
    function () { // T08 用通分（擴分）比較兩個異分母分數
      var pack = H.pick([
        ['2/3', '3/4', '3/4 é maior', '2/3 = 8/12，3/4 = 9/12'],
        ['3/5', '7/10', '7/10 é maior', '3/5 = 6/10 ＜ 7/10'],
        ['5/6', '7/8', '7/8 é maior', '5/6 = 20/24，7/8 = 21/24'],
        ['4/5', '7/10', '4/5 é maior', '4/5 = 8/10 ＞ 7/10']
      ]);
      return H.mkQ(1, 'Compara por ampliação "' + pack[0] + '" e "' + pack[1] + ' », qual é maior?',
        pack[2], [pack[2] === pack[0] + ' é maior' ? pack[1] + ' é maior' : pack[0] + ' é maior', 'São iguais', 'Não é possível comparar'],
        'Comparação reduzindo ao mesmo denominador: ' + pack[3] + ', portanto ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T09 帶分數部分約簡
      var w = H.ri(2, 6), base = H.pick([[1, 2], [2, 3], [3, 4], [2, 5]]), k = H.ri(2, 5);
      return H.mkQ(1, 'Converta o número misto « ' + w + ' e ' + (base[0] * k) + '/' + (base[1] * k) + ' » até à fração irredutível:',
        w + ' e ' + base[0] + '/' + base[1],
        [(w / k > 1 ? Math.floor(w / k) : 1) + ' e ' + base[0] + '/' + base[1], w + ' e ' + (base[0] * 2) + '/' + (base[1] * 2), (w + 1) + ' e ' + base[0] + '/' + base[1]],
        'Para simplificar, divide apenas o numerador e o denominador da parte fracionária por ' + k + ', mantendo a parte inteira ' + w + ' igual, obtendo ' + w + ' e ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T10 大數約簡（雙重公因數）
      var base = H.pick([[3, 4], [2, 3], [3, 5], [5, 6]]), k = H.pick([6, 8, 9, 12]);
      return H.mkQ(1, 'Escreva "' + (base[0] * k) + '/' + (base[1] * k) + '" até à fração irredutível:',
        base[0] + '/' + base[1], [(base[0] * 2) + '/' + (base[1] * 2), (base[0] * 3) + '/' + (base[1] * 3), base[1] + '/' + base[0]],
        'O MDC do numerador e do denominador é ' + k + ', dividindo ambos por ' + k + ' dá ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T11 幾分之幾生活題（約至最簡）
      var tot = H.pick([24, 30, 36, 40]), part = H.pick([12, 15, 18, 20]);
      if (part >= tot) part = tot / 2;
      var ans = H.frac(part, tot);
      return H.mkQ(1, 'A turma 4A tem ' + tot + ' alunos, dos quais ' + part + ' usam óculos. Que fração da turma usa óculos? (Simplifica até à fração irredutível)',
        ans, [part + '/' + tot, H.frac(tot - part, tot), '1/2' === ans ? '1/3' : '1/2'],
        part + '/' + tot + ' simplificado fica ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 等值分數概念（分子分母同加一數值會變）
      return H.mkQ(1, 'Ao somar 2 tanto ao numerador como ao denominador da fração própria "2/3", obtém-se "4/5". O que acontece ao valor da fração?',
        'Ficou maior', ['Não muda', 'Ficou menor', 'Fica 2 vezes maior'],
        'Para ampliar uma fração, só se pode multiplicar, nunca somar! 2/3 = 10/15 e 4/5 = 12/15; somar o mesmo número positivo aumenta a fração própria.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 分子加上某數，分母要乘多少／加多少才保持等值？
      var n = H.pick([2, 3]), d = H.pick([5, 7]), k = H.pick([3, 4]);
      var addN = n * (k - 1), addD = d * (k - 1);
      return H.mkQ(2, 'Na fração "' + n + '/' + d + '", soma-se ' + addN + ' ao numerador. Para que o valor da fração não mude, quanto se deve [somar] ao denominador?',
        String(addD), [String(addN), String(d * k), String(k)],
        'O numerador passa de ' + n + ' passa a ' + (n + addN) + ' (multiplicado por ' + k + ' ), logo o denominador também deve ser multiplicado por ' + k + ' passa a ' + (d * k) + ', ou seja, somar ' + (d * k) + ' − ' + d + ' = ' + addD + ' (não somes apenas ' + addN + '!)。',
        { mode: 'fill', trap: 'Calcular quanto somar ao denominador ao somar ao numerador (converter primeiro em fator multiplicativo)' });
    },
    function () { // T14 [陷阱] 單位換算分數化最簡（如 45 分鐘佔 1 小時幾分之幾）
      var pack = H.pick([
        ['45 minutos', '1 hora', '3/4', '45/60', '9/20', '4/5'],
        ['40 minutos', '1 hora', '2/3', '4/10', '2/5', '3/5'],
        ['25 cm', '1 m', '1/4', '1/40', '25/100', '1/5'],
        ['600 mL', '1 L', '3/5', '3/50', '6/10', '2/3'],
        ['750 g', '1 kg', '3/4', '3/40', '7/10', '4/5']
      ]);
      return H.mkQ(2, '"' + pack[0] + '" corresponde a que fração de "' + pack[1] + '"? (Simplifica até à fração irredutível)',
        pack[2], [pack[3], pack[4], pack[5]],
        'Converte primeiro para a mesma unidade e depois simplifica: ' + pack[0] + ' ÷ ' + pack[1] + ' = ' + pack[2] + '。',
        { mode: 'fill', trap: 'Conversão de unidades e simplificação de frações' });
    },
    function () { // T15 [陷阱] 找出分數之間的中間分數（把兩邊擴分）
      var pack = H.pick([
        ['1/3', '1/2', '5/12', '1/4', '2/3', '7/12'],
        ['2/5', '3/5', '1/2', '1/3', '2/3', '3/4'],
        ['1/4', '1/3', '7/24', '1/5', '1/2', '5/12']
      ]);
      return H.mkQ(2, 'Qual das seguintes frações está entre "' + pack[0] + '" e "' + pack[1] + '"?',
        pack[2], [pack[3], pack[4], pack[5]],
        'Ampliando ambos os extremos para o mesmo denominador, vê-se logo que a fração intermédia é ' + pack[2] + '。',
        { mode: 'mc', trap: 'Encontrar uma fração entre duas frações por ampliação' });
    },
    function () { // T16 [陷阱] 多個分數由大至小排列（含 1/2 基準比較，全對才給分）
      return H.mkQ(2, 'Ordena "2/3, 5/8, 7/12" do maior para o menor (só pontua se estiver tudo certo):',
        '2/3 ＞ 5/8 ＞ 7/12', ['5/8 ＞ 2/3 ＞ 7/12', '7/12 ＞ 5/8 ＞ 2/3', '2/3 ＞ 7/12 ＞ 5/8'],
        'Reduzindo ao denominador 24: 2/3 = 16/24, 5/8 = 15/24, 7/12 = 14/24, logo 2/3 > 5/8 > 7/12.',
        { mode: 'mc', trap: 'Ordenação de três frações com denominadores diferentes (denominador comum)' });
    },
    function () { // T17 [陷阱] 沒塗色部分（反向問法！）附 SVG
      var pack = H.pick([[8, 2, '3/4', '1/4'], [10, 4, '3/5', '2/5'], [12, 3, '3/4', '1/4'], [12, 8, '1/3', '2/3']]);
      return H.mkQ(2, 'Observa a figura: que fração representa a parte em branco (não pintada)? (Simplifica até à fração irredutível; atenção que pergunta pela parte em branco!)',
        pack[2], [pack[3], (pack[0] - pack[1]) + '/' + pack[0], '1/2'],
        'Há ' + (pack[0] - pack[1]) + ' partes em branco, representando ' + (pack[0] - pack[1]) + '/' + pack[0] + ' = ' + pack[2] + ' (não respondas com a parte pintada ' + pack[3] + '!)。',
        { mode: 'fill', svg: H.SVG4.fracBar(pack[0], pack[1]), trap: 'Pergunta inversa sobre a parte em branco (não pintada)' });
    },
    function () { // T18 [陷阱] 假分數約分後再化帶分數
      var base = H.pick([[5, 3, '1 2/3'], [7, 4, '1 3/4'], [9, 4, '2 1/4'], [11, 5, '2 1/5']]);
      var k = H.ri(3, 6);
      return H.mkQ(2, 'Converta a fração imprópria « ' + (base[0] * k) + '/' + (base[1] * k) + '" até à fração irredutível e converte em número misto:',
        base[2], [base[0] + '/' + base[1], '1 e 1/' + base[1], '3 1/' + base[1]],
        'Divide primeiro ambos por ' + k + ' dá ' + base[0] + '/' + base[1] + ', e depois converte em número misto, obtendo ' + base[2] + '。',
        { mode: 'fill', trap: 'Esquecer-se de converter fração imprópria em número misto ou de simplificar' });
    },
    function () { // T19 [高階] 已知最簡分數及分子分母之和反推原分數
      var base = H.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      var k = H.ri(3, 6), n = base[0] * k, d = base[1] * k, sum = n + d;
      return H.mkQ(3, '(Desafio) Uma fração simplificada até à forma irredutível é "' + base[0] + '/' + base[1] + '", e a soma original do seu numerador com o denominador era ' + sum + '. Qual era a fração original?',
        n + '/' + d, [base[0] + '/' + base[1], (n + 2) + '/' + (d - 2), d + '/' + n],
        'A soma do numerador e do denominador da fração irredutível é ' + (base[0] + base[1]) + '; o fator de ampliação = ' + sum + ' ÷ ' + (base[0] + base[1]) + ' = ' + k + '; a fração original = (' + base[0] + '×' + k + ')/(' + base[1] + '×' + k + ') = ' + n + '/' + d + '。',
        { mode: 'word', trap: 'Reconstituir a fração original a partir da soma e razão' });
    },
    function () { // T20 [高階] 兩桶水取用後比較誰吃得多（不同分數等值比較應用題）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(3, '(Problema) Com pizzas do mesmo tamanho, ' + p[0] + ' comeu 3/4 de pizza, ' + p[1] + ' comeu 9/12 de pizza e Lucas comeu 5/6 de pizza. Quem comeu mais? Quais os dois que comeram a mesma quantidade?',
        'Lucas comeu mais; ' + p[0] + ' e ' + p[1] + ' comeram a mesma quantidade',
        [p[1] + ' comeu mais; ' + p[0] + ' e Lucas comeram a mesma quantidade', p[0] + ' comeu mais; todos comeram quantidades diferentes', 'Os três comeram a mesma quantidade'],
        'Reduzindo ao denominador 12: 3/4 = 9/12 (logo ' + p[0] + ' e ' + p[1] + ' comeram a mesma quantidade), e 5/6 = 10/12 é o maior, logo o Lucas comeu mais!',
        { mode: 'mc', trap: 'Identificação de frações equivalentes e comparação a três' });
    }
  ];

  // =========================================================================
  // 08. MATH-P4-08-FRACMIX：同分母分數加減混合（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-08-FRACMIX'] = [
    function () { // T01 同分母真分數加法（結果約至最簡）
      var pack = H.pick([[8, 1, 5, '3/4'], [10, 3, 5, '4/5'], [12, 1, 7, '2/3'], [9, 2, 4, '2/3'], [12, 5, 5, '5/6']]);
      return H.mkQ(1, 'Calcula: ' + pack[1] + '/' + pack[0] + ' + ' + pack[2] + '/' + pack[0] + ' = (simplifica até à fração irredutível)',
        pack[3], [(pack[1] + pack[2]) + '/' + (pack[0] * 2), (pack[1] + pack[2]) + '/' + pack[0], H.frac(Math.abs(pack[2] - pack[1]), pack[0])],
        'Na adição com o mesmo denominador, mantém-se o denominador e somam-se os numeradores: (' + pack[1] + '+' + pack[2] + ')/' + pack[0] + ' = ' + (pack[1] + pack[2]) + '/' + pack[0] + ' = ' + pack[3] + '。', { mode: 'fill' });
    },
    function () { // T02 同分母減法（約至最簡）
      var pack = H.pick([[8, 7, 3, '1/2'], [10, 9, 3, '3/5'], [12, 11, 5, '1/2'], [12, 11, 3, '2/3'], [9, 8, 2, '2/3']]);
      return H.mkQ(1, 'Calcula: ' + pack[1] + '/' + pack[0] + ' − ' + pack[2] + '/' + pack[0] + ' = (simplifica até à fração irredutível)',
        pack[3], [(pack[1] - pack[2]) + '/' + pack[0], (pack[1] - pack[2]) + '/0', H.frac(pack[1] - pack[2] + 1, pack[0])],
        '(' + pack[1] + ' − ' + pack[2] + ')/' + pack[0] + ' = ' + (pack[1] - pack[2]) + '/' + pack[0] + ' = ' + pack[3] + '。', { mode: 'fill' });
    },
    function () { // T03 1 減去真分數
      var d = H.ri(5, 11), n = H.ri(2, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var ans = H.frac(d - n, d);
      return H.mkQ(1, 'Calcula: 1 - ' + n + '/' + d + ' =',
        ans, [n + '/' + d, '1 ' + n + '/' + d, H.frac(d - n + 1, d)],
        'Transforma 1 em ' + d + '/' + d + '：' + d + '/' + d + ' − ' + n + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 同分母真分數相加進位成帶分數
      var d = H.pick([5, 7, 8, 9]), a = H.ri(Math.ceil(d / 2), d - 1), b = H.ri(Math.ceil(d / 2), d - 1);
      var ans = H.mixedFrac(a + b, d);
      return H.mkQ(1, 'Calcula: ' + a + '/' + d + ' + ' + b + '/' + d + ' = (responde com um número misto na forma irredutível)',
        ans, [(a + b) + '/' + (2 * d), H.mixedFrac(a + b + 1, d), H.frac(Math.abs(a - b) || 1, d)],
        'Somando os numeradores obtém-se ' + (a + b) + '/' + d + ', que em número misto irredutível dá ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數加帶分數（不進位）
      var d = H.pick([5, 7, 9]), w1 = H.ri(1, 3), w2 = H.ri(1, 3), a = 1, b = H.ri(2, d - 2);
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'Calcula: ' + w1 + ' e ' + a + '/' + d + ' + ' + w2 + ' e ' + b + '/' + d + ' = (simplifica até à fração irredutível)',
        ans, [(w1 + w2) + ' e ' + (a + b) + '/' + (2 * d), H.mixedFrac((w1 + w2 + 1) * d + a + b, d), H.mixedFrac((w1 + w2) * d + b, d)],
        'Soma-se inteiro com inteiro e fração com fração: (' + w1 + '+' + w2 + ') + (' + a + '+' + b + ')/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 帶分數加帶分數（分子滿 1 進位）
      var d = H.pick([5, 6, 7, 8]), w1 = H.ri(1, 3), w2 = H.ri(1, 3);
      var a = d - 1, b = H.ri(2, d - 1);
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'Calcula: ' + w1 + ' e ' + a + '/' + d + ' + ' + w2 + ' e ' + b + '/' + d + ' = (responde com um número misto na forma irredutível)',
        ans, [(w1 + w2) + ' e ' + (a + b) + '/' + d, (w1 + w2) + ' e ' + (a + b - d) + '/' + d, H.mixedFrac((w1 + w2) * d + a + b - 1, d)],
        'Parte inteira dá ' + (w1 + w2) + ', parte fracionária dá ' + (a + b) + '/' + d + ' (ao atingir 1, transporta para a parte inteira!); organizando e simplificando obtém-se ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 帶分數減帶分數（不退位）
      var d = H.pick([5, 7, 8, 9]), w1 = H.ri(4, 7), w2 = H.ri(1, 3), b = H.ri(1, 2), a = H.ri(b + 2, d - 1);
      var ans = H.mixedFrac((w1 - w2) * d + (a - b), d);
      return H.mkQ(1, 'Calcula: ' + w1 + ' e ' + a + '/' + d + ' − ' + w2 + ' e ' + b + '/' + d + ' = (simplifica até à fração irredutível)',
        ans, [H.mixedFrac((w1 - w2) * d + (a + b), d), H.mixedFrac((w1 - w2 - 1) * d + (a - b), d), H.mixedFrac((w1 + w2) * d + (a - b), d)],
        'Subtraindo os inteiros obtém-se ' + (w1 - w2) + ', subtraindo os numeradores obtém-se ' + (a - b) + '/' + d + ', e após simplificar obtém-se ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 整數減帶分數（拆 1 退位！）
      var w1 = H.ri(5, 9), w2 = H.ri(1, 3), d = H.pick([5, 7, 8, 9]), r = H.ri(1, d - 1);
      while (H.gcd(r, d) !== 1) r = 1;
      var ans = (w1 - w2 - 1) + ' e ' + (d - r) + '/' + d;
      return H.mkQ(1, 'Calcula: ' + w1 + ' − ' + w2 + ' e ' + r + '/' + d + ' =',
        ans, [(w1 - w2) + ' e ' + r + '/' + d, (w1 - w2) + ' e ' + (d - r) + '/' + d, (w1 - w2 - 1) + ' e ' + r + '/' + d],
        'Decomponha ' + w1 + ' decompõe-se em ' + (w1 - 1) + ' e ' + d + '/' + d + ', e depois subtrai-se ' + w2 + ' e ' + r + '/' + d + ' = ' + ans + ' (não te esqueças de pedir 1 emprestado!).', { mode: 'fill' });
    },
    function () { // T09 同分母三個真分數連加
      var d = H.pick([7, 9, 10]), a = 2, b = 3, c = 4;
      var ans = H.mixedFrac(a + b + c, d);
      return H.mkQ(1, 'Calcula: ' + a + '/' + d + ' + ' + b + '/' + d + ' + ' + c + '/' + d + ' = (responde com um número misto na forma irredutível)',
        ans, [(a + b + c) + '/' + (3 * d), H.mixedFrac(a + b + c + 1, d), H.mixedFrac(a + b + c - 1, d)],
        '(' + a + ' + ' + b + ' + ' + c + ')/' + d + ' = ' + (a + b + c) + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 同分母加減混合（無括號）
      var d = H.pick([7, 8, 9]), a = H.ri(4, d - 1), b = H.ri(1, 3), c = H.ri(2, d - 1);
      var totN = a - b + c;
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(1, 'Calcula: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' = (simplifica até à fração irredutível)',
        ans, [H.mixedFrac(a + b + c, d), H.mixedFrac(Math.max(1, Math.abs(a - b - c)), d), H.mixedFrac(totN + 1, d)],
        'Calcula da esquerda para a direita: (' + a + ' − ' + b + ' + ' + c + ')/' + d + ' = ' + totN + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 繩長接駁生活題
      var d = 8, w1 = H.ri(1, 3), a = 3, w2 = H.ri(1, 2), b = 3;
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'A corda vermelha mede ' + w1 + ' e ' + a + '/' + d + ' m e a corda azul mede ' + w2 + ' e ' + b + '/' + d + ' m. Qual é o comprimento total das duas cordas, em metros? (Simplifica até à fração irredutível)',
        ans + ' metros', [(w1 + w2) + ' 6/8 m', H.mixedFrac((w1 + w2) * d + a + b + 1, d) + ' metros', (w1 + w2 + 1) + ' metros'],
        '(' + w1 + '+' + w2 + ') + (3+3)/8 = ' + (w1 + w2) + ' 6/8 = ' + ans + ' metros.', { mode: 'fill' });
    },
    function () { // T12 果汁飲用剩餘量
      var d = 5, w = H.ri(2, 4), r = 4, drink = 2;
      return H.mkQ(1, 'Numa garrafa há ' + w + ' e ' + r + '/' + d + ' L de sumo de laranja. Depois de beber ' + drink + '/' + d + ' L, quantos litros de sumo de laranja sobram?',
        w + ' e ' + (r - drink) + '/' + d + ' L', [(w - 1) + ' e ' + (r - drink) + '/' + d + ' L', w + ' e ' + (r + drink) + '/' + d + ' L', (r - drink) + '/' + d + ' L'],
        w + ' e ' + r + '/' + d + ' − ' + drink + '/' + d + ' = ' + w + ' e ' + (r - drink) + '/' + d + ' L.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 帶分數拆餅退位減法（分子不夠減！）
      var d = H.pick([5, 7, 8, 9]), w1 = H.ri(4, 7), w2 = H.ri(1, 2);
      var a = H.ri(1, 2), b = H.ri(d - 2, d - 1);
      var tot = (w1 - w2) * d + (a - b);
      var ans = H.mixedFrac(tot, d);
      return H.mkQ(2, 'Calcula: ' + w1 + ' e ' + a + '/' + d + ' − ' + w2 + ' e ' + b + '/' + d + ' = (atenção: se o numerador não chegar para subtrair, decompõe uma unidade!)',
        ans, [(w1 - w2) + ' e ' + (b - a) + '/' + d, H.mixedFrac(tot + d, d), H.mixedFrac(tot + 1, d)],
        'O numerador ' + a + ' ＜ ' + b + ', pelo que é preciso pedir 1 emprestado e decompor: ' + w1 + ' e ' + a + '/' + d + ' = ' + (w1 - 1) + ' e ' + (a + d) + '/' + d + ', menos ' + w2 + ' e ' + b + '/' + d + ' dá ' + ans + ' (não invertas para ' + b + ' − ' + a + '!)。',
        { mode: 'fill', trap: 'Erro ao inverter a subtração de numeradores na subtração de números mistos com empréstimo' });
    },
    function () { // T14 [陷阱] 含括號的同分母加減混合（先算括號內！）
      var d = 7, w = 5, a = 1, b = 3, c = 2; // 5 - (1 3/7 + 2/7) = 5 - 1 5/7 = 3 2/7
      var wTot = H.ri(4, 7), wSub = H.ri(1, 2);
      var totN = wTot * d - (wSub * d + b + c);
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(2, 'Calcula: ' + wTot + ' − (' + wSub + ' e ' + b + '/' + d + ' + ' + c + '/' + d + ') =',
        ans, [H.mixedFrac(wTot * d - wSub * d - b + c, d), H.mixedFrac(totN + d, d), H.mixedFrac(totN - 1, d)],
        'Calcula primeiro o que está dentro de parênteses = ' + wSub + ' e ' + (b + c) + '/' + d + ', e depois subtrai-se de ' + wTot + ' com empréstimo, obtendo ' + ans + '。',
        { mode: 'fill', trap: 'Não trocar o sinal ao tirar os parênteses com um sinal de menos fora' });
    },
    function () { // T15 [陷阱] 加減先後次序陷阱（a － b ＋ c 不可先加 b＋c！）
      var d = 9, a = H.ri(7, 8), b = H.ri(4, 5), c = H.ri(2, 3);
      var ans = H.frac(a - b + c, d);
      var wrongN = Math.max(1, a - (b + c));
      return H.mkQ(2, 'Calcula: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' = (atenção: não podes calcular primeiro ' + b + '/' + d + ' + ' + c + '/' + d + '!)',
        ans, [H.frac(wrongN, d), H.frac(a + b + c, d), H.frac(a - b, d)],
        'Adição e subtração têm a mesma prioridade, calcule da esquerda para a direita: ' + a + '/' + d + ' − ' + b + '/' + d + ' = ' + (a - b) + '/' + d + '; somando mais ' + c + '/' + d + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Erro ao calcular primeiro a adição da direita em operações do mesmo nível' });
    },
    function () { // T16 [陷阱] 逆向比較分數減法（「甲比乙重 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), d = 8;
      var w1 = H.ri(3, 5), a = 3, b = 5; // 退位減！
      var diffN = w1 * d + a - (1 * d + b);
      var ans = H.mixedFrac(diffN, d);
      return H.mkQ(2, p[0] + ' tem uma mochila que pesa ' + w1 + ' e ' + a + '/' + d + ' kg; em relação à mochila de ' + p[1] + ', é "mais pesada" 1 ' + b + '/' + d + ' kg. Quanto pesa a mochila de ' + p[1] + '? (Simplifica até à fração irredutível)',
        ans + ' kg', [H.mixedFrac(w1 * d + a + d + b, d) + ' kg', H.mixedFrac(diffN + d, d) + ' kg', (w1 - 1) + ' 1/4 kg'],
        p[0] + ' tem a mochila mais pesada, logo ' + p[1] + ' tem a mais leve; usa a subtração: ' + w1 + ' e ' + a + '/' + d + ' - 1 ' + b + '/' + d + ' = ' + ans + ' kg (vendo "mais pesada", não somes por engano!).',
        { mode: 'fill', trap: 'Comparação inversa: subtrair com empréstimo ao ver "mais pesada"' });
    },
    function () { // T17 [陷阱] 減去兩次後餘下（帶分數連減退位）
      var d = 6, orig = H.ri(4, 6), u1 = 5, u2 = 5; // orig - 5/6 - 5/6 = orig - 10/6 = orig - 1 2/3
      var remN = orig * d - u1 - u2;
      var ans = H.mixedFrac(remN, d);
      return H.mkQ(2, 'Um fio com ' + orig + ' m de fita: corta-se primeiro ' + u1 + '/' + d + ' m e depois corta-se mais ' + u2 + '/' + d + ' m. Quantos metros sobram? (Simplifica até à fração irredutível)',
        ans + ' metros', [H.mixedFrac(orig * d - u1, d) + ' metros', H.mixedFrac(remN + d, d) + ' metros', (orig - 1) + ' 2/3 m'],
        'No total cortou-se 10/6 = 1 2/3 m; sobram ' + orig + ' - 1 2/3 = ' + ans + ' metros.',
        { mode: 'fill', trap: 'Subtração sucessiva de duas frações com empréstimo e simplificação' });
    },
    function () { // T18 [陷阱] 帶分數巧算交換位置（先加湊整再減）
      var d = 7, w1 = H.ri(2, 4), w2 = H.ri(1, 2), w3 = H.ri(1, 3);
      var a = 2, b = 4, c = 5; // a+c = 7 = 1整！
      var totN = (w1 - w2 + w3) * d + (a - b + c);
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(2, 'Cálculo rápido: ' + w1 + ' e ' + a + '/' + d + ' − ' + w2 + ' e ' + b + '/' + d + ' + ' + w3 + ' e ' + c + '/' + d + ' =',
        ans, [H.mixedFrac(totN + d, d), H.mixedFrac(Math.max(1, totN - d), d), H.mixedFrac(totN + 1, d)],
        'Reagrupa com os sinais para formar um inteiro primeiro: (' + w1 + ' 2/7 + ' + w3 + ' 5/7) - ' + w2 + ' 4/7 = ' + (w1 + w3 + 1) + ' − ' + w2 + ' 4/7 = ' + ans + '。',
        { mode: 'fill', trap: 'Troca com sinal para formar inteiro e subtração com empréstimo' });
    },
    function () { // T19 [高階] 兩桶水倒入大缸，問離滿缸還差多少（列式應用題）
      var cap = H.ri(6, 9), d = 10, w1 = 2, a = 7, w2 = 1, b = 9; // sum = 4 6/10 = 4 3/5
      var remN = cap * d - (w1 * d + a + w2 * d + b);
      var ans = H.mixedFrac(remN, d);
      return H.mkQ(3, '(Problema) A capacidade de um balde vazio é de ' + cap + ' L. A mãe deitou primeiro ' + w1 + ' e ' + a + '/' + d + ' L de água e depois mais ' + w2 + ' e ' + b + '/' + d + ' L de água. Para encher o balde exatamente até cima, quantos litros de água falta deitar? (Escreve a expressão com parênteses e simplifica até à fração irredutível)',
        ans + ' L', [H.mixedFrac(w1 * d + a + w2 * d + b, d) + ' L', H.mixedFrac(remN + d, d) + ' L', H.mixedFrac(remN + 2, d) + ' L'],
        'Expressão horizontal: ' + cap + ' − (' + w1 + ' e ' + a + '/' + d + ' + ' + w2 + ' e ' + b + '/' + d + ') = ' + cap + ' - 4 3/5 = ' + ans + ' L.',
        { mode: 'word', trap: 'Adição entre parênteses, subtração com empréstimo e simplificação' });
    },
    function () { // T20 [高階] 繩子打結重疊求總長（扣減打結消耗）
      var d = 8, w1 = 2, a = 5, w2 = 1, b = 7, knot = 3; // 2 5/8 + 1 7/8 - 3/8 = 4 1/8
      var totN = (w1 + w2) * d + a + b - knot;
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(3, '(Problema) Juntam-se com um nó uma corda de cânhamo de ' + w1 + ' e ' + a + '/' + d + ' m e outra de ' + w2 + ' e ' + b + '/' + d + ' m, gastando no nó ' + knot + '/' + d + ' m. Qual é o comprimento total da corda depois de atada, em metros? (Simplifica até à fração irredutível)',
        ans + ' metros', [H.mixedFrac((w1 + w2) * d + a + b, d) + ' metros', H.mixedFrac(totN - knot, d) + ' metros', H.mixedFrac(totN + d, d) + ' metros'],
        'Expressão horizontal: ' + w1 + ' e ' + a + '/' + d + ' + ' + w2 + ' e ' + b + '/' + d + ' − ' + knot + '/' + d + ' = ' + ans + ' m (não te esqueças de subtrair o comprimento gasto no nó!).',
        { mode: 'word', trap: 'Subtrair o comprimento gasto no nó ao juntar cordas' });
    }
  ];

  // =========================================================================
  // 09. MATH-P4-09-DEC1：小數（一）：十分位、百分位位值與末尾零（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-09-DEC1'] = [
    function () { // T01 小數讀法（小數部分逐個數字讀！）
      var w = H.ri(3, 15), d1 = H.ri(1, 9), d2 = H.ri(1, 9);
      var ch = ['zero', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'sete', '八', 'nove'];
      var wRead = w >= 10 ? ('D ' + (w % 10 ? ch[w % 10] : '')) : ch[w];
      var ans = wRead + ' ponto ' + ch[d1] + ch[d2];
      var bad1 = wRead + ' ponto ' + ch[d1] + ' D ' + ch[d2];
      return H.mkQ(1, 'O número decimal "' + w + '.' + d1 + d2 + ' »?',
        ans, [bad1, wRead + ' ponto zero ' + ch[d1] + ch[d2], ch[d1] + ch[d2] + ' ponto ' + wRead],
        'Os algarismos após o ponto decimal devem ser lidos um a um (não como dezenas): lê-se "' + ans + '"。', { mode: 'mc' });
    },
    function () { // T02 指出十分位數字
      var a = H.ri(1, 9), b = H.ri(1, 9), c = H.ri(1, 9);
      while (b === a || b === c) b = (b % 9) + 1;
      return H.mkQ(1, 'No número decimal "' + a + '.' + b + c + '", qual algarismo está na «ordem das décimas»?',
        String(b), [String(c), String(a), '0'],
        'A 1.ª casa à direita do ponto decimal é a das décimas, logo é o algarismo ' + b + '。', { mode: 'fill' });
    },
    function () { // T03 指出百分位數字的數值
      var a = H.ri(2, 8), b = H.ri(1, 9), c = H.ri(1, 9);
      while (c === a || c === b) c = (c % 9) + 1;
      return H.mkQ(1, 'No número decimal "' + a + '.' + b + c + '", qual é o valor representado pelo algarismo "' + c + ' » representa que valor?',
        '0.0' + c, ['0.' + c, String(c), String(c * 100)],
        c + ' está nas centésimas (2.ª casa após o ponto decimal), representando ' + c + ' vezes 0.01, ou seja, 0.0 ' + c + '。', { mode: 'fill' });
    },
    function () { // T04 展開式合成小數
      var t = H.ri(2, 7), u = H.ri(1, 9), d1 = H.ri(1, 8), d2 = H.ri(1, 9);
      var ans = t + '' + u + '.' + d1 + d2;
      return H.mkQ(1, 'é formado por ' + t + ' dezenas, ' + u + ' unidades, ' + d1 + ' unidades de 0.1 e ' + d2 + ' unidades de 0.01 formam que número?',
        ans, [t + '' + u + '.' + d2 + d1, t + '.' + u + d1 + d2, u + '' + t + '.' + d1 + d2],
        'Escreve alinhando pelo valor posicional: ' + (t * 10) + ' + ' + u + ' + 0.' + d1 + ' + 0.0' + d2 + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 末尾補零與刪零性質（3.5 ＝ 3.50）
      var w = H.ri(2, 9), d1 = H.ri(1, 9);
      return H.mkQ(1, 'Qual dos seguintes números decimais tem o mesmo valor que "' + w + '.' + d1 + '"?',
        w + '.' + d1 + '0', [w + '.0' + d1, w + '0.' + d1, '0.' + w + d1],
        'Acrescentar ou retirar «0» no final de um número decimal não altera o seu valor (' + w + '.' + d1 + ' = ' + w + '.' + d1 + ' 0); mas inserir um 0 no meio altera o valor!', { mode: 'mc' });
    },
    function () { // T06 化簡小數（刪去多餘尾零）
      var w = H.ri(4, 19), d1 = H.ri(1, 9);
      return H.mkQ(1, 'Escreve o número decimal "' + w + '.' + d1 + ' 00" na forma decimal mais simples:',
        w + '.' + d1, [w + '.' + d1 + '0', String(w) + String(d1), w + '.0' + d1],
        'Retirando os zeros desnecessários no final do número decimal, obtém-se ' + w + '.' + d1 + '。', { mode: 'fill' });
    },
    function () { // T07 兩位小數化為分母 100 的分數（並約簡）
      var pack = H.pick([['0.25', '1/4'], ['0.75', '3/4'], ['0.2', '1/5'], ['0.4', '2/5'], ['0.6', '3/5'], ['0.8', '4/5'], ['0.5', '1/2']]);
      return H.mkQ(1, 'Escreve o número decimal "' + pack[0] + '" na forma de fração irredutível:',
        pack[1], ['1/3', '2/3', '1/8'],
        pack[0] + ' escrito como fração e simplificado ao máximo dá ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T08 港幣角／元轉寫兩位小數
      var dollars = H.ri(5, 38), cents = H.pick([5, 10, 20, 50, 80]);
      var ans = dollars + '.' + (cents < 10 ? '0' + cents : String(cents));
      return H.mkQ(1, 'Escreva "' + dollars + ' dólar(es) e ' + cents + ' cêntimos» como número decimal em «euros» (com duas casas decimais):',
        ans + ' $', [dollars + '.' + cents + ' $', (dollars + cents / 10).toFixed(2) + ' $', (dollars * 10 + cents / 10).toFixed(2) + ' $'],
        '1 euro = 100 cêntimos, ' + cents + ' cêntimos = ' + (cents / 100).toFixed(2) + ' euros, logo no total são ' + ans + ' euros.', { mode: 'mc' });
    },
    function () { // T09 厘米化米（兩位小數）
      var m = H.ri(1, 5), cm = H.pick([8, 15, 25, 40, 75]);
      var ans = H.fmt(m + cm / 100, 2);
      return H.mkQ(1, 'Escreva "' + m + ' metros e ' + cm + ' cm» como número decimal em «m»:',
        ans + ' metros', [H.fmt(m + cm / 10, 2) + ' metros', (m * 100 + cm) + ' metros', H.fmt(m + cm / 1000, 3) + ' metros'],
        '1 m = 100 cm, ' + cm + ' centímetros = ' + (cm / 100) + ' m, no total ' + ans + ' metros.', { mode: 'fill' });
    },
    function () { // T10 比較一位小數與兩位小數大小
      var w = H.ri(3, 8), a = H.ri(4, 8), b = a - 1;
      var x = w + '.' + a, y = w + '.' + b + '9';
      return H.mkQ(1, 'Compara "' + x + ' » e « ' + y + ' », qual dos números decimais é maior?',
        x + ' é maior', [y + ' é maior', 'São ambos iguais', 'Não é possível comparar'],
        'Compara primeiro as décimas: ' + x + ' = ' + x + ' 0; nas décimas, ' + a + ' ＞ ' + b + ', portanto ' + x + ' é maior (não penses que ter mais algarismos significa ser maior!).', { mode: 'mc' });
    },
    function () { // T11 0.01 的個數
      var w = H.ri(1, 4), d1 = H.ri(2, 8), d2 = H.ri(1, 9);
      var cnt = w * 100 + d1 * 10 + d2;
      return H.mkQ(1, 'O número decimal "' + w + '.' + d1 + d2 + ' » contém quantas unidades de 0.01 ao todo?',
        cnt + ' maçãs', [d2 + ' maçãs', (d1 * 10 + d2) + ' maçãs', (cnt * 10) + ' maçãs'],
        '1 = 100 unidades de 0.01 e 0.1 = 10 unidades de 0.01, logo há no total ' + cnt + ' unidades de 0.01.', { mode: 'fill' });
    },
    function () { // T12 十分位為 0 的寫法（如 5 個一與 7 個百分之一）
      var w = H.ri(3, 9), c = H.ri(2, 9);
      return H.mkQ(1, 'Um número é formado por ' + w + ' unidades e ' + c + ' unidades de 0.01. Como se escreve em número decimal?',
        w + '.0' + c, [w + '.' + c, w + '.' + c + '0', '0.' + w + c],
        'Se não houver algarismo nas décimas, é obrigatório colocar 0 para guardar a posição: ' + w + '.0' + c + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 哪個「0」刪去後小數值會改變？
      var w = H.ri(2, 8), d = H.ri(3, 9);
      return H.mkQ(2, 'Em qual dos seguintes números decimais o valor «muda» se retirarmos todos os «0»?',
        w + '.0' + d, [w + '.' + d + '0', w + '.' + d + '00', (w + 1) + '.50'],
        w + '.0' + d + ' tem o 0 nas décimas (no meio, a guardar a posição); se o retirarmos, passa a ' + w + '.' + d + ', e o valor aumenta! Nas outras três opções, os zeros estão todos no final.',
        { mode: 'mc', trap: 'Não se pode retirar zeros do meio, apenas os zeros do final' });
    },
    function () { // T14 [陷阱] 小數排序（含整數、一位、兩位小數，全對才給分）
      var w = H.ri(4, 7);
      var a = w + '.09', b = w + '.19', c = w + '.2', d = w + '.25';
      return H.mkQ(2, 'Escreva "' + c + ', ' + a + ', ' + d + ', ' + b + ' » do 【menor para o maior】 (só pontua se acertar tudo):',
        a + ' ＜ ' + b + ' ＜ ' + c + ' ＜ ' + d,
        [c + ' ＜ ' + a + ' ＜ ' + b + ' ＜ ' + d, a + ' ＜ ' + c + ' ＜ ' + b + ' ＜ ' + d, d + ' ＜ ' + c + ' ＜ ' + b + ' ＜ ' + a],
        'Decomponha ' + c + ' com zero acrescentado lê-se como ' + c + ' 0; comparando casa a casa, obtém-se ' + a + ' ＜ ' + b + ' ＜ ' + c + ' ＜ ' + d + '。',
        { mode: 'mc', trap: 'Confundir um decimal de 1 casa com menor do que um de 2 casas' });
    },
    function () { // T15 [陷阱] 跑步計時比賽（時間越短越快＝冠軍！）
      var p = H.pickN(H.NAMES, 3);
      var t1 = '13.85', t2 = '13.9', t3 = '14.02';
      return H.mkQ(2, 'Na final dos 100 m de velocidade, ' + p[0] + ' correu em ' + t2 + ' segundos, ' + p[1] + ' correu em ' + t1 + ' segundos, ' + p[2] + ' correu em ' + t3 + ' segundos. Quem ficou em 1.º lugar?',
        p[1], [p[0], p[2], p[0] + ' e ' + p[1] + ' Empate no 1.º lugar'],
        'Na corrida, menor tempo significa mais rápido! 13.85 < 13.90 < 14.02, logo ' + p[1] + ' ficou em 1.º lugar (não escolhas o número maior!).',
        { mode: 'mc', trap: 'Na corrida, quanto menor o tempo, mais rápido' });
    },
    function () { // T16 [陷阱] 兩位小數之間有多少個兩位小數 vs 無限多個小數
      return H.mkQ(2, 'Entre «0.5» e «0.6» (excluindo 0.5 e 0.6), quantos «números decimais com duas casas» existem?',
        '9 números', ['0', '10 números', 'Infinitos'],
        '0.51, 0.52, 0.53, 0.54, 0.55, 0.56, 0.57, 0.58, 0.59: exatamente 9 números decimais com duas casas (sem limite de casas decimais, seriam infinitos).',
        { mode: 'mc', trap: 'Contagem de decimais de 2 casas (9, não confundir com 0 ou 10)' });
    },
    function () { // T17 [陷阱] 1 米 5 厘米誤寫成 1.5 米陷阱
      var m = H.ri(2, 6), cm = H.ri(3, 9);
      return H.mkQ(2, 'Escreva "' + m + ' metros e ' + cm + ' cm» escrito como número decimal em «m», qual é a resposta correta?',
        m + '.0' + cm + ' metros', [m + '.' + cm + ' metros', m + '.' + cm + ' 0 m', '0.' + m + cm + ' metros'],
        cm + ' centímetros = ' + cm + '/100 m = 0.0 ' + cm + ' m; é necessário colocar 0 nas décimas, obtendo ' + m + '.0' + cm + ' m (' + m + '.' + cm + ' m equivale a ' + m + ' metros e ' + (cm * 10) + ' cm!).',
        { mode: 'mc', trap: 'Falta do 0 nas décimas ao converter cm de um algarismo para m' });
    },
    function () { // T18 [陷阱] 同一數字在不同位值的倍數關係
      var d = H.ri(3, 8);
      return H.mkQ(2, 'No número decimal "' + d + '.0' + d + ' », o « ' + d + ' » das unidades é quantas vezes o « ' + d + ' » das centésimas?',
        '100 vezes', ['10 vezes', '1000 vezes', '1 vez'],
        'As unidades representam ' + d + ', e as centésimas representam 0.0 ' + d + ', duas casas de diferença (10 × 10), logo é 100 vezes maior!',
        { mode: 'mc', trap: 'Diferença de duas ordens vale 100 vezes, e não 10 vezes' });
    },
    function () { // T19 [高階] 用數字卡組大於某數的最小兩位小數（思考題）
      return H.mkQ(3, '(Desafio) Usando os cartões «0, 3, 5, 8» e o ponto decimal uma vez cada, forma o «menor número decimal com duas casas maior que 3». Qual é esse número?',
        '30.58', ['3.058', '35.08', '3.58'],
        'Tem de ser um «decimal com duas casas» (exatamente dois algarismos após o ponto) usando os quatro cartões, logo a parte inteira tem dois algarismos. Para ser maior que 3 e o menor possível, a parte inteira é o menor número de dois algarismos, 30, e a decimal é 58, dando 30.58 (3.058 tem três casas decimais, por isso não serve!).',
        { mode: 'mc', trap: 'Limitar a duas casas decimais usando todos os 4 cartões' });
    },
    function () { // T20 [高階] 跳遠與跑步雙向比較應用題
      var p = H.pickN(H.NAMES, 3);
      return H.mkQ(3, '(Problema) Na prova de salto em comprimento parado, ' + p[0] + ' saltou 1.65 m, ' + p[1] + ' saltou 1.7 m, ' + p[2] + ' saltou 1 m e 68 cm. Ordena do 1.º ao 3.º lugar (só conta se estiver tudo certo):',
        p[1] + ' (1.º), ' + p[2] + ' (2.º), ' + p[0] + ' (3.º)',
        [p[2] + ' (1.º), ' + p[0] + ' (2.º), ' + p[1] + ' (3.º)', p[0] + ' (1.º), ' + p[2] + ' (2.º), ' + p[1] + ' (3.º)', p[1] + ' (1.º), ' + p[0] + ' (2.º), ' + p[2] + ' (3.º)'],
        'Converte tudo para metros: ' + p[1] + ' 1.70 m > ' + p[2] + ' 1.68 m > ' + p[0] + ' 1.65 m (quanto maior a distância do salto, melhor a classificação!).',
        { mode: 'mc', trap: 'Unificação de unidades e comparação acrescentando zero a decimais de 1 casa' });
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
      return H.mkQ(1, 'Calcula: ' + a.toFixed(1) + ' + ' + b.toFixed(1) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(ans - 1, 1), 1), H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(ans + 0.1, 1), 1)],
        'Alinha os pontos decimais e soma: ' + a.toFixed(1) + ' + ' + b.toFixed(1) + ' = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數加法
      var a = H.ri(125, 485) / 100, b = H.ri(135, 395) / 100;
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Calcula: ' + a.toFixed(2) + ' + ' + b.toFixed(2) + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 0.1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'Alinha os pontos decimais e soma ordem a ordem; se houver 0 no final podes simplificar, obtendo ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T03 一位小數減法（退位）
      var b = H.ri(16, 48) / 10, a = H.rd(b + H.ri(14, 39) / 10, 1);
      if (Math.round(a * 10) % 10 >= Math.round(b * 10) % 10) { a = H.rd(Math.floor(a) + 0.2, 1); b = H.rd(Math.floor(b) + 0.7, 1); if (a <= b) a = H.rd(b + 2.5, 1); }
      var ans = H.rd(a - b, 1);
      return H.mkQ(1, 'Calcula: ' + a.toFixed(1) + ' − ' + b.toFixed(1) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(Math.abs(ans - 0.5), 1), 1), H.fmt(H.rd(a + b, 1), 1)],
        'Alinha os pontos decimais; como as décimas não chegam para subtrair, pede 1 emprestado às unidades: ' + a.toFixed(1) + ' − ' + b.toFixed(1) + ' = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T04 兩位小數減法
      var a = H.pick([8.42, 9.35, 7.24, 6.53]), b = H.pick([2.68, 3.79, 4.86]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(1, 'Calcula: ' + a.toFixed(2) + ' − ' + b.toFixed(2) + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 0.1, 2), 2), H.fmt(H.rd(ans + 0.2, 2), 2)],
        'Alinha os pontos decimais e subtrai com empréstimo, obtendo ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T05 異位小數加法（一位加兩位，小數點對齊！）
      var a = H.pick([4.6, 5.8, 7.4, 8.9]), b = H.pick([2.35, 3.47, 1.86]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' = (tem cuidado para alinhar os pontos decimais, não o último algarismo!)',
        H.fmt(ans, 2), [H.fmt(H.rd(a / 10 + b, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'Decomponha ' + a + ' escreve-se como ' + a.toFixed(2) + ' alinhando os pontos decimais para somar: ' + a.toFixed(2) + ' + ' + b + ' = ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T06 整數加小數
      var a = H.ri(8, 25), b = H.pick([3.45, 4.78, 6.25, 2.85]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(a / 100 + b, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'O ponto decimal de um número inteiro fica à direita das unidades (' + a + '.00); alinhando e somando, obtém-se ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T07 購物總價（兩件小數標價）
      var name = H.pick(H.NAMES), i1 = H.pick(H.ITEMS_STATIONERY), i2 = H.pick(H.ITEMS_SNACK);
      var p1 = H.pick([12.5, 16.8, 18.4]), p2 = H.pick([6.8, 9.5, 7.6]);
      var ans = H.rd(p1 + p2, 1);
      return H.mkQ(1, name + ' comprou, por ' + p1.toFixed(1) + ' euros, ' + i1 + ' e, por ' + p2.toFixed(1) + ' euros, ' + i2 + '. Quantos dólares deve pagar ao todo?',
        H.money(ans), [H.money(H.rd(p1 - p2, 1)), H.money(H.rd(ans + 1, 1)), H.money(H.rd(ans - 1, 1))],
        p1.toFixed(1) + ' + ' + p2.toFixed(1) + ' = ' + H.fmt(ans, 1) + ' euros.', { mode: 'fill' });
    },
    function () { // T08 身高差距
      var p = H.pickTwo(H.NAMES), h1 = H.pick([1.48, 1.52, 1.56]), h2 = H.pick([1.34, 1.39, 1.41]);
      var diff = H.rd(h1 - h2, 2);
      return H.mkQ(1, p[0] + ' Altura ' + h1.toFixed(2) + ' m, ' + p[1] + ' Altura ' + h2.toFixed(2) + ' metros. ' + p[0] + ' é mais alto(a) do que ' + p[1] + ' por quantos metros?',
        H.fmt(diff, 2) + ' metros', [H.fmt(H.rd(h1 + h2, 2), 2) + ' metros', H.fmt(H.rd(diff + 0.1, 2), 2) + ' metros', H.fmt(H.rd(diff + 0.02, 2), 2) + ' metros'],
        h1.toFixed(2) + ' − ' + h2.toFixed(2) + ' = ' + H.fmt(diff, 2) + ' metros.', { mode: 'fill' });
    },
    function () { // T09 小數連加巧算（湊整法）
      var a = H.pick([3.4, 4.7, 5.6, 6.8]), c = H.rd(10 - a, 1), b = H.pick([2.85, 4.35, 3.75]);
      var ans = H.rd(10 + b, 2);
      return H.mkQ(1, 'Cálculo rápido: ' + a + ' + ' + b + ' + ' + c + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2)],
        'Primeiro completa ' + a + ' + ' + c + ' para formar 10 e depois soma ' + b + ' dá ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T10 兩位小數相加化簡去尾零
      var a = H.pick([2.35, 3.45, 4.65]), b = H.pick([1.65, 2.55, 3.35]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Calcula: ' + a.toFixed(2) + ' + ' + b.toFixed(2) + ' = (retira o 0 desnecessário no final)',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        a.toFixed(2) + ' + ' + b.toFixed(2) + ' = ' + ans.toFixed(2) + '; retirando o 0 do final, obtém-se ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T11 兩位小數連減性質（a － b － c ＝ a － (b ＋ c)）
      var b = H.pick([1.35, 2.48, 3.64]), c = H.rd(5 - b, 2), a = H.pick([12.7, 15.8, 18.6]);
      var ans = H.rd(a - 5, 1);
      return H.mkQ(1, 'Cálculo rápido: ' + a + ' − ' + b.toFixed(2) + ' − ' + c.toFixed(2) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(a - b + c, 2), 2), H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(ans - 1, 1), 1)],
        'Subtrair dois números seguidos = subtrair a soma dos dois números: ' + a + ' − (' + b.toFixed(2) + ' + ' + c.toFixed(2) + ') = ' + a + ' − 5 = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T12 估算小數加減
      var a = H.pick([19.85, 29.92, 39.78]), b = H.pick([10.15, 20.08, 14.95]);
      var est = Math.round(a) + Math.round(b);
      return H.mkQ(1, 'Qual dos seguintes números inteiros está mais próximo de "' + a + ' + ' + b + ' »?',
        String(est), [String(est - 10), String(est + 10), String(Math.round(a) - Math.round(b))],
        a + ' ≈ ' + Math.round(a) + '，' + b + ' ≈ ' + Math.round(b) + '; a soma é aproximadamente ' + est + '。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 整數減兩位小數（補 .00 連續退位！）
      var a = H.pick([10, 20, 50]), b = H.pick([3.48, 6.75, 8.26, 4.59]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(2, 'Calcula: ' + a + ' − ' + b.toFixed(2) + ' = (atenção ao acrescentar .00 e fazer empréstimos seguidos!)',
        H.fmt(ans, 2), [H.fmt(H.rd(a - Math.floor(b) + (b % 1), 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2)],
        'É necessário escrever ' + a + ' com zeros como ' + a + '.00 antes de subtrair: ' + a + '.00 − ' + b.toFixed(2) + ' = ' + H.fmt(ans, 2) + ' (erro mais comum: copiar logo a parte decimal sem pedir emprestado!).',
        { mode: 'fill', trap: 'Subtração de inteiro por decimal sem acrescentar .00 nem pedir emprestado' });
    },
    function () { // T14 [陷阱] 一位小數減兩位小數（百分位須補 0 退位！）
      var a = H.pick([8.2, 9.4, 7.3, 6.5]), b = H.pick([2.68, 3.75, 4.86]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(2, 'Calcula: ' + a.toFixed(1) + ' − ' + b.toFixed(2) + ' = (lembra-te de acrescentar primeiro um 0 nas centésimas do aditivo!)',
        H.fmt(ans, 2), [H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans + 0.08, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        'Decomponha ' + a.toFixed(1) + ' escreve-se como ' + a.toFixed(2) + ' antes de subtrair com empréstimo: ' + a.toFixed(2) + ' − ' + b.toFixed(2) + ' = ' + H.fmt(ans, 2) + '。',
        { mode: 'fill', trap: '1 casa menos 2 casas sem acrescentar 0 nas centésimas' });
    },
    function () { // T15 [陷阱] 逆向比較小數加減（「甲比乙少 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.pick([14.6, 18.5, 22.8]), diff = H.pick([3.75, 4.65, 5.45]);
      var b = H.rd(a + diff, 2);
      return H.mkQ(2, p[0] + ' Há ' + a.toFixed(1) + ' dólares, em comparação com ' + p[1] + ' tem «menos» ' + diff.toFixed(2) + ' euros. ' + p[1] + ' tem quantos dólares?',
        H.money(b), [H.money(H.rd(a - diff, 2)), H.money(H.rd(b - 1, 2)), H.money(H.rd(b + 1, 2))],
        p[0] + ' é mais alto(a) do que ' + p[1] + ' menos, ou seja, ' + p[1] + ' tem mais, por isso usa-se a adição: ' + a.toFixed(1) + ' + ' + diff.toFixed(2) + ' = ' + H.fmt(b, 2) + ' euros (cuidado para não subtrair por ver a palavra «menos»!).',
        { mode: 'fill', trap: 'Comparação inversa: ver «menos» e somar' });
    },
    function () { // T16 [陷阱] 單位不統一（元與角／升與毫升／米與厘米）
      var L = H.pick([1.45, 2.35, 1.85]), ml = H.pick([650, 750, 850]);
      var ans = H.rd(L + ml / 1000, 2);
      return H.mkQ(2, 'Uma garrafa de sumo tinha inicialmente ' + L + ' L, e a mãe juntou mais ' + ml + ' mL. Quantos «L» de sumo há agora na garrafa?',
        H.fmt(ans, 2) + ' L', [H.fmt(H.rd(L + ml, 2), 2) + ' L', H.fmt(H.rd(L + ml / 100, 2), 2) + ' L', H.fmt(H.rd(L - ml / 1000, 2), 2) + ' L'],
        'Primeiro uniformiza as unidades: ' + ml + ' mililitros = ' + (ml / 1000) + ' L; no total há ' + L + ' + ' + (ml / 1000) + ' = ' + H.fmt(ans, 2) + ' L.',
        { mode: 'fill', trap: 'Somar L e mL diretamente sem converter' });
    },
    function () { // T17 [陷阱] 含括號小數加減混合
      var a = 20, b = H.pick([6.45, 7.85, 8.35]), c = H.pick([4.6, 5.4, 3.8]);
      var ans = H.rd(a - (b + c), 2);
      return H.mkQ(2, 'Calcula: ' + a + ' − (' + b.toFixed(2) + ' + ' + c.toFixed(1) + ') =',
        H.fmt(ans, 2), [H.fmt(H.rd(a - b + c, 2), 2), H.fmt(H.rd(b + c, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        'Calcula primeiro dentro dos parênteses: ' + b.toFixed(2) + ' + ' + c.toFixed(2) + ' = ' + H.fmt(b + c, 2) + '; depois calcula ' + a + '.00 − ' + H.fmt(b + c, 2) + ' = ' + H.fmt(ans, 2) + '。',
        { mode: 'fill', trap: 'Retirar parênteses sem mudar o sinal e erro no empréstimo de inteiro' });
    },
    function () { // T18 [陷阱] 看錯小數點／算錯一位反推正確答案
      var a = H.pick([4.5, 6.2, 7.8]), b = H.pick([2.35, 3.45]);
      var wrong = H.rd(a + b * 10, 1); // 把小數點看右移了一位
      var right = H.rd(a + b, 2);
      return H.mkQ(2, 'Quando a Sofia calculou « ' + a + ' + ' + b + ' » e, sem querer, leu o algarismo das dezenas de ' + b + ' deslocando o ponto decimal uma casa para a direita por descuido, lendo-o como ' + (b * 10).toFixed(1) + ' ao somar. Quanto maior foi a resposta errada dela em comparação com a resposta correta?',
        H.fmt(H.rd(wrong - right, 2), 2), [H.fmt(right, 2), H.fmt(wrong, 2), H.fmt(H.rd(b * 10, 1), 1)],
        'Resposta errada = ' + wrong + ', resposta correta = ' + right + '; a diferença para maior é de ' + wrong + ' − ' + right + ' = ' + H.fmt(H.rd(wrong - right, 2), 2) + '。',
        { mode: 'fill', trap: 'Erro na posição do ponto decimal e cálculo da diferença' });
    },
    function () { // T19 [高階] 購物兩項並用優惠券減免，付 100 元找回（列式應用題）
      var name = H.pick(H.NAMES), p1 = H.pick([38.5, 42.8, 46.5]), p2 = H.pick([26.4, 29.6, 31.8]);
      var coupon = 10, paid = 100;
      var net = H.rd(p1 + p2 - coupon, 1), change = H.rd(paid - net, 1);
      return H.mkQ(3, '(Problema com expressão) ' + name + ' comprou numa livraria um livro de histórias de ' + p1.toFixed(1) + ' euros e um estojo de ' + p2.toFixed(1) + ' euros, usando um vale de 10 euros no pagamento (desconto de 10 euros no total). Se ela pagou com uma nota de 100 euros, quanto deve receber de troco? (Escreve a expressão usando parênteses)',
        H.money(change), [H.money(net), H.money(H.rd(paid - p1 - p2, 1)), H.money(H.rd(change - coupon, 1))],
        'Expressão: 100 - (' + p1.toFixed(1) + ' + ' + p2.toFixed(1) + ' − 10) = 100 − ' + H.fmt(net, 1) + ' = ' + H.fmt(change, 1) + ' euros.',
        { mode: 'word', trap: 'Desconto com vale e troco usando parênteses' });
    },
    function () { // T20 [高階] 連油桶稱重求淨油重與空桶重（經典港式奧數/名校題）
      var oil = H.pick([4.6, 5.2, 6.4]), empty = H.pick([0.85, 0.95, 1.15]);
      var full = H.rd(oil + empty, 2), half = H.rd(oil / 2 + empty, 2);
      return H.mkQ(3, '(Problema de expressão) Um bidão de óleo com a embalagem pesa ao todo ' + full.toFixed(2) + ' kg; depois de gastar «metade» do óleo, o conjunto passa a pesar ' + half.toFixed(2) + ' quilogramas. Quantos quilogramas de óleo de amendoim havia originalmente no balde? Quanto pesa o balde vazio?',
        'Óleo de amendoim ' + H.fmt(oil, 1) + ' quilogramas, balde vazio ' + empty.toFixed(2) + ' kg',
        ['Óleo de amendoim ' + H.fmt(oil / 2, 1) + ' quilogramas, balde vazio ' + empty.toFixed(2) + ' kg',
         'Óleo de amendoim ' + H.fmt(oil, 1) + ' quilogramas, balde vazio ' + H.fmt(H.rd(full - oil / 2, 2), 2) + ' kg',
         'Óleo de amendoim ' + H.fmt(H.rd(full - empty * 2, 2), 2) + ' quilogramas, balde vazio ' + empty.toFixed(2) + ' kg'],
        'Peso de metade do óleo = ' + full.toFixed(2) + ' − ' + half.toFixed(2) + ' = ' + H.fmt(oil / 2, 1) + ' quilogramas; peso total do óleo = ' + H.fmt(oil / 2, 1) + ' + ' + H.fmt(oil / 2, 1) + ' = ' + H.fmt(oil, 1) + ' quilogramas; balde vazio = ' + full.toFixed(2) + ' − ' + H.fmt(oil, 1) + ' = ' + empty.toFixed(2) + ' kg. Quanto pesa a mochila de',
        { mode: 'word', trap: 'Ao subtrair metade do óleo com o balde, não descontar o balde' });
    }
  ];

  // =========================================================================
  // 11. MATH-P4-11-PERIM：周界（一）：長方形、正方形與凹角平移（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-11-PERIM'] = [
    function () { // T01 長方形周界基本計算（附 SVG）
      var L = H.ri(9, 18), W = H.ri(4, 8), p = 2 * (L + W);
      return H.mkQ(1, 'Observa a figura e calcula o perímetro deste retângulo:',
        p + ' cm', [(L + W) + ' cm', (L * W) + ' cm', (2 * L + W) + ' cm'],
        'Perímetro do retângulo = (comprimento + largura) × 2 = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.rect(L, W, 'cm') });
    },
    function () { // T02 正方形周界基本計算（附 SVG）
      var s = H.ri(6, 16), p = 4 * s;
      return H.mkQ(1, 'Observa a figura e calcula o perímetro deste quadrado:',
        p + ' cm', [(s * s) + ' cm', (s * 2) + ' cm', (s + 4) + ' cm'],
        'Perímetro do quadrado = lado × 4 = ' + s + ' × 4 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.rect(s, s, 'cm') });
    },
    function () { // T03 已知正方形周界反推邊長
      var s = H.ri(7, 19), p = 4 * s;
      return H.mkQ(1, 'O perímetro de um lenço quadrado é ' + p + ' centímetros. Quanto mede o seu lado em centímetros?',
        s + ' centímetros', [(p / 2) + ' centímetros', (p - 4) + ' centímetros', (s * s) + ' centímetros'],
        'Lado do quadrado = perímetro ÷ 4 = ' + p + ' ÷ 4 = ' + s + ' centímetros.', { mode: 'fill' });
    },
    function () { // T04 已知長方形周界與長，反推闊（先除以 2！）
      var L = H.ri(11, 20), W = H.ri(5, 10), p = 2 * (L + W);
      return H.mkQ(1, 'O perímetro de uma moldura retangular é ' + p + ' cm e o comprimento é ' + L + ' cm. Qual é a sua largura em cm?',
        W + ' cm', [(p - L) + ' cm', (p - 2 * L) + ' cm', (W * 2) + ' cm'],
        'Comprimento + largura = ' + p + ' ÷ 2 = ' + (L + W) + ' cm; largura = ' + (L + W) + ' − ' + L + ' = ' + W + ' cm (não te esqueças de dividir por 2!).', { mode: 'fill' });
    },
    function () { // T05 L 形凹角平移求周界（附 SVG）
      var L = H.ri(12, 20), W = H.ri(8, 14), p = 2 * (L + W);
      return H.mkQ(1, 'Observa o polígono em forma de L na figura (todos os ângulos são retos) e usa o método de translação dos lados para calcular o seu perímetro:',
        p + ' cm', [(L + W) + ' cm', (p + 8) + ' cm', (L * W) + ' cm'],
        'Ao deslocar para fora os lados curtos horizontal e vertical do canto reentrante, forma-se exatamente um retângulo completo de comprimento ' + L + ' cm de comprimento e ' + W + ' cm! Perímetro = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.lShape(L, W, null, null, 'cm') });
    },
    function () { // T06 操場跑多圈（周界 × 圈數）
      var L = H.pick([60, 80, 100]), W = H.pick([40, 50]), laps = H.ri(3, 5);
      var p = 2 * (L + W), tot = p * laps;
      return H.mkQ(1, 'Um campo de basquetebol retangular tem ' + L + ' metros de comprimento e ' + W + ' metros de largura. O Lucas correu à volta do campo por ' + laps + ' voltas. Quantos metros correu ao todo?',
        tot + ' metros', [p + ' metros', ((L + W) * laps) + ' metros', (L * W * laps) + ' metros'],
        'Perímetro de 1 volta = (' + L + ' + ' + W + ') × 2 = ' + p + ' m; ' + laps + ' voltas = ' + p + ' × ' + laps + ' = ' + tot + ' metros.', { mode: 'fill' });
    },
    function () { // T07 兩倍關係長方形求周界
      var W = H.ri(5, 11), L = W * 2, p = 2 * (L + W);
      return H.mkQ(1, 'Um retângulo tem ' + W + ' centímetros de largura e o comprimento é o dobro da largura. Qual é o seu perímetro em centímetros?',
        p + ' centímetros', [(L + W) + ' centímetros', (W * 4) + ' centímetros', (L * W) + ' centímetros'],
        'Comprimento = ' + W + ' × 2 = ' + L + ' centímetros; perímetro = (' + L + ' + ' + W + ') × 2 = ' + p + ' centímetros.', { mode: 'fill' });
    },
    function () { // T08 三角形／不規則多邊形周界（各邊相加）
      var a = H.ri(7, 13), b = H.ri(8, 14), c = H.ri(9, 15), d = H.ri(6, 12);
      var p = a + b + c + d;
      return H.mkQ(1, 'Os quatro lados de um quadrilátero irregular medem, respetivamente, ' + a + ' cm, ' + b + ' cm, ' + c + ' cm e ' + d + ' cm. Qual é o seu perímetro em cm?',
        p + ' cm', [(p * 2) + ' cm', (p - d) + ' cm', (a + b + c) + ' cm'],
        'Soma os comprimentos dos quatro lados exteriores: ' + a + ' + ' + b + ' + ' + c + ' + ' + d + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T09 等邊多邊形周界（正六邊形／正五邊形）
      var sides = H.pick([5, 6, 8]), len = H.ri(6, 14), p = sides * len;
      var sName = sides === 5 ? 'Pentágono regular' : (sides === 6 ? 'Hexágono regular' : 'Octógono regular');
      return H.mkQ(1, 'Quantos lados retos tem um ' + sName + ' tem cada lado com ' + len + ' cm. Qual é o seu perímetro em cm?',
        p + ' cm', [(len * 4) + ' cm', (p + len) + ' cm', (len + sides) + ' cm'],
        sName + ' Há ' + sides + ' lados iguais, perímetro = ' + len + ' × ' + sides + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T10 周界概念（封閉圖形外圍總長度）
      return H.mkQ(1, 'Sobre o conceito de «perímetro», qual das seguintes afirmações está «correta»?',
        'O perímetro é o comprimento total do contorno exterior de uma figura plana fechada, medido em unidades de comprimento (como cm, m).',
        ['O perímetro é a medida da superfície interior da figura, medido em cm².', 'Um retângulo com maior perímetro tem obrigatoriamente maior área.', 'As linhas divisórias no interior da figura também contam para o perímetro.'],
        'O perímetro calcula apenas o comprimento total do contorno «mais exterior» da figura, em cm ou m (não em cm²), e não inclui linhas interiores.', { mode: 'mc' });
    },
    function () { // T11 給定長比闊多 X 求周界
      var W = H.ri(6, 12), d = H.ri(4, 9), L = W + d, p = 2 * (L + W);
      return H.mkQ(1, 'Uma secretária retangular tem ' + W + ' cm de largura e o comprimento tem mais ' + d + ' cm do que a largura. Qual é o perímetro do tampo da secretária em cm?',
        p + ' cm', [(2 * (W + d)) + ' cm', (L + W) + ' cm', (2 * (W + W - d)) + ' cm'],
        'Comprimento = ' + W + ' + ' + d + ' = ' + L + ' cm; perímetro = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T12 兩個正方形並排拼成長方形求周界（少掉 2 條內邊！）
      var s = H.ri(5, 11), p = 6 * s;
      return H.mkQ(1, 'Juntam-se lado a lado dois quadrados, cada um com ' + s + ' cm de lado, para formar um retângulo grande. Qual é o perímetro desse retângulo grande em cm?',
        p + ' cm', [(8 * s) + ' cm', (4 * s) + ' cm', (7 * s) + ' cm'],
        'O novo retângulo tem comprimento ' + (2 * s) + ' cm de comprimento e ' + s + ' cm, perímetro = (' + (2 * s) + ' + ' + s + ') × 2 = ' + p + ' cm (os 2 lados que se juntam ficam no interior e não contam para o perímetro!).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 凹字形周界（必加回兩條垂直凹入邊！附 SVG）
      var L = H.ri(14, 20), W = H.ri(10, 14), nw = H.ri(4, 6), nd = H.ri(3, 5);
      var p = 2 * (L + W) + 2 * nd;
      return H.mkQ(2, 'Observa o polígono em forma de «U» na figura (todos os ângulos são retos) e calcula o seu perímetro: (atenção aos dois lados verticais reentrantes no topo!)',
        p + ' cm', [(2 * (L + W)) + ' cm', (2 * (L + W) + nd) + ' cm', (2 * (L + W) + 2 * nw) + ' cm'],
        'Perímetro do retângulo exterior = (' + L + ' + ' + W + ') × 2 = ' + (2 * (L + W)) + ' cm; depois de subir a base horizontal superior para alinhar, ainda sobram 2 lados reentrantes à esquerda e à direita com profundidade de ' + nd + ' cm, pelo que o perímetro total = ' + (2 * (L + W)) + ' + 2 × ' + nd + ' = ' + p + ' cm!',
        { mode: 'fill', svg: H.SVG4.uShape(L, W, nw, nd, 'cm'), trap: 'Esquecer-se de somar os dois lados reentrantes no perímetro em forma de U' });
    },
    function () { // T14 [陷阱] 靠牆圍長方形花圃（只圍 3 邊，最短籬笆長邊靠牆！）
      var L = H.ri(12, 20), W = H.ri(6, 10);
      var minFence = L + 2 * W;
      return H.mkQ(2, 'Um floricultor vedou junto a um muro comprido um canteiro retangular com ' + L + ' metros de comprimento e ' + W + ' metros (o lado encostado ao muro não precisa de rede). Qual é o mínimo de metros de rede necessários?',
        minFence + ' metros', [(2 * (L + W)) + ' metros', (2 * L + W) + ' metros', (L + W) + ' metros'],
        'Encostar o lado mais comprido (' + L + ' metros) ao muro poupa mais rede: no mínimo é preciso vedar 1 comprimento + 2 larguras = ' + L + ' + ' + W + ' × 2 = ' + minFence + ' m!',
        { mode: 'fill', trap: 'Vedação encostada ao muro: vedar apenas 3 lados (encostar o lado maior poupa mais)' });
    },
    function () { // T15 [陷阱] 鐵線由長方形改摺成正方形（周界守恆！）
      var L = H.ri(10, 16), W = L - H.pick([4, 6, 8]);
      var p = 2 * (L + W), s = p / 4;
      return H.mkQ(2, 'Desfaz-se um arame que formava exatamente um retângulo de comprimento ' + L + ' cm de comprimento e ' + W + ' cm e volta-se a dobrá-lo para formar um quadrado. Quanto mede o lado desse quadrado em cm?',
        s + ' cm', [p + ' cm', (L + W) + ' cm', (s + 2) + ' cm'],
        'O comprimento total do arame (perímetro) mantém-se igual = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm; lado do quadrado = ' + p + ' ÷ 4 = ' + s + ' cm。',
        { mode: 'fill', trap: 'Ao remodelar a figura, o perímetro mantém-se' });
    },
    function () { // T16 [陷阱] 正方形角上剪去一個小正方形（周界不變！）
      var big = H.ri(12, 20), cut = H.ri(3, 5), p = 4 * big;
      return H.mkQ(2, 'De uma folha quadrada com ' + big + ' cm de lado, corta-se num canto um quadrado pequeno com ' + cut + ' cm de lado. Qual é o «perímetro» da folha em forma de L que resta, em cm?',
        p + ' cm', [(p - 2 * cut) + ' cm', (p - 4 * cut) + ' cm', (p + 2 * cut) + ' cm'],
        'Depois de cortar o quadrado pequeno no canto, os dois novos lados do corte são iguais aos dois lados exteriores cortados; por translação, o perímetro não muda e continua a ser ' + big + ' × 4 = ' + p + ' cm!',
        { mode: 'fill', trap: 'Cortar um canto e pensar que o perímetro diminui' });
    },
    function () { // T17 [陷阱] 單位不統一求周界（米與厘米混用）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([60, 75, 80]);
      var L_cm = Math.round(L_m * 100), p = 2 * (L_cm + W_cm);
      return H.mkQ(2, 'Um painel de avisos retangular tem comprimento ' + L_m + ' metros de comprimento e ' + W_cm + ' centímetros. Para colar uma fita decorativa à volta da moldura exterior, quantos «centímetros» de fita são necessários ao todo?',
        p + ' centímetros', [Math.round(2 * (L_m + W_cm)) + ' centímetros', (L_cm + W_cm) + ' centímetros', (p / 100) + ' centímetros'],
        L_m + ' metros = ' + L_cm + ' centímetros; perímetro = (' + L_cm + ' + ' + W_cm + ') × 2 = ' + p + ' centímetros.',
        { mode: 'fill', trap: 'Calcular o perímetro sem converter metros e centímetros' });
    },
    function () { // T18 [陷阱] 一張長方形對摺剪成兩個完全相同長方形，周界總和變化
      var L = H.ri(12, 20), W = H.ri(6, 10);
      return H.mkQ(2, 'Corta-se uma folha retangular de comprimento ' + L + ' cm de comprimento e ' + W + ' cm ao meio, ao longo da linha paralela à «largura», obtendo dois retângulos menores. Em quantos cm aumentou a soma dos perímetros dos dois retângulos menores em relação ao original?',
        (2 * W) + ' cm', [W + ' cm', (2 * L) + ' cm', '0 cm'],
        'Um corte cria mais 2 novos lados de corte com ' + W + ' cm cada, logo o perímetro total aumenta ' + W + ' × 2 = ' + (2 * W) + ' cm!',
        { mode: 'fill', trap: 'Cortar acrescenta o comprimento de dois lados de corte' });
    },
    function () { // T19 [高階] 長方形剪出最大正方形，求餘下長方形的周界（列式應用題）
      var L = H.ri(16, 24), W = H.ri(9, 13);
      var remL = W, remW = L - W;
      var remP = 2 * (remL + remW); // 奇妙規律：2*(W + L - W) = 2L！
      return H.mkQ(3, '(Problema com expressão) De uma cartolina retangular com ' + L + ' cm de comprimento e ' + W + ' cm, corta-se o maior quadrado possível. Calcula o perímetro do retângulo pequeno que resta em cm.',
        remP + ' cm', [(4 * W) + ' cm', (2 * (L + W) - 4 * W) + ' cm', (remL + remW) + ' cm'],
        'Lado do maior quadrado = ' + W + ' cm; os dois lados do retângulo pequeno restante são ' + W + ' cm e (' + L + ' − ' + W + ') = ' + remW + ' cm; perímetro = (' + W + ' + ' + remW + ') × 2 = ' + remP + ' cm。',
        { mode: 'word', trap: 'O perímetro do retângulo restante não se calcula subtraindo o perímetro menor ao maior' });
    },
    function () { // T20 [高階] 3 個小長方形拼大正方形反推周界
      var w = H.ri(3, 6), L = w * 3, bigP = 4 * L, smallP = 2 * (L + w);
      return H.mkQ(3, '(Desafio) Usam-se 3 retângulos pequenos iguais (comprimento ' + L + ' cm de comprimento e ' + w + ' cm) lado a lado para formar um quadrado grande. Qual é a diferença, em cm, entre o perímetro de cada retângulo pequeno e o do quadrado grande formado?',
        (bigP - smallP) + ' cm', [bigP + ' cm', smallP + ' cm', (3 * smallP - bigP) + ' cm'],
        'Lado do quadrado grande = ' + L + ' cm cada um, perímetro = ' + L + ' × 4 = ' + bigP + ' cm; perímetro do retângulo pequeno = (' + L + ' + ' + w + ') × 2 = ' + smallP + ' cm; diferença = ' + bigP + ' − ' + smallP + ' = ' + (bigP - smallP) + ' cm。',
        { mode: 'word', trap: 'Relação entre comprimento e largura na composição e comparação de perímetros' });
    }
  ];

  // =========================================================================
  // 12. MATH-P4-12-AREA1：面積（一）：cm²、m² 與長正方形面積逆算（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-12-AREA1'] = [
    function () { // T01 長方形面積基本計算（附 SVG）
      var L = H.ri(8, 17), W = H.ri(4, 9), area = L * W;
      return H.mkQ(1, 'Observa a figura e calcula a área deste retângulo:',
        area + ' cm²', [(2 * (L + W)) + ' cm²', (L + W) + ' cm²', (area + L) + ' cm²'],
        'Área do retângulo = comprimento × largura = ' + L + ' × ' + W + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.rect(L, W, 'cm') });
    },
    function () { // T02 正方形面積基本計算（附 SVG）
      var s = H.ri(5, 14), area = s * s;
      return H.mkQ(1, 'Observa a figura e calcula a área deste quadrado:',
        area + ' cm²', [(4 * s) + ' cm²', (2 * s) + ' cm²', (area + s) + ' cm²'],
        'Área do quadrado = lado × lado = ' + s + ' × ' + s + ' = ' + area + ' cm² (não multipliques por 4!).',
        { mode: 'fill', svg: H.SVG4.rect(s, s, 'cm') });
    },
    function () { // T03 選擇合適的面積單位（cm² 或 m²）
      var pack = H.pick([
        ['A área do chão de uma sala de aula', 'Metro quadrado (m²)', 'Centímetro quadrado (cm²)', 'metro (m)', 'centímetro (cm)'],
        ['A área de um cartão de passe', 'Centímetro quadrado (cm²)', 'Metro quadrado (m²)', 'centímetro (cm)', 'metro (m)'],
        ['A área de um campo de basquetebol', 'Metro quadrado (m²)', 'Centímetro quadrado (cm²)', 'metro (m)', 'Quilómetro (km)'],
        ['A área da capa de um caderno de Matemática', 'Centímetro quadrado (cm²)', 'Metro quadrado (m²)', 'centímetro (cm)', 'Milímetro (mm)']
      ]);
      return H.mkQ(1, 'Para medir "' + pack[0] + ' », qual é a unidade mais adequada?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Para áreas grandes como salas ou campos usa-se o metro quadrado (m²); para cartões ou capas de livros usa-se o centímetro quadrado (cm²).', { mode: 'mc' });
    },
    function () { // T04 已知長方形面積和長，反推闊
      var L = H.ri(8, 16), W = H.ri(4, 10), area = L * W;
      return H.mkQ(1, 'A área de um cartaz retangular é ' + area + ' cm² e o comprimento é ' + L + ' cm. Qual é a sua largura em cm?',
        W + ' cm', [(area - L) + ' cm', (W * 2) + ' cm', (area / 2 - L) + ' cm'],
        'Largura = área ÷ comprimento = ' + area + ' ÷ ' + L + ' = ' + W + ' cm。', { mode: 'fill' });
    },
    function () { // T05 已知正方形面積反推邊長（常見平方數）
      var s = H.pick([6, 7, 8, 9, 11, 12]), area = s * s;
      return H.mkQ(1, 'A área de um azulejo quadrado é ' + area + ' centímetros quadrados. Quanto mede o seu lado em centímetros?',
        s + ' centímetros', [(area / 4) + ' centímetros', (area / 2) + ' centímetros', (s + 1) + ' centímetros'],
        'Como ' + s + ' × ' + s + ' = ' + area + ', logo o lado mede ' + s + ' centímetros (não dividas a área por 4!).', { mode: 'fill' });
    },
    function () { // T06 平方米計算（課室／草地）
      var L = H.ri(9, 16), W = H.ri(6, 9), area = L * W;
      return H.mkQ(1, 'Uma sala de informática retangular tem comprimento ' + L + ' metros de comprimento e ' + W + ' metros. Qual é a área do chão em metros quadrados?',
        area + ' m²', [(2 * (L + W)) + ' m²', (area + L) + ' m²', (area - W) + ' m²'],
        'Área = ' + L + ' × ' + W + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T07 數格仔面積（每個方格邊長 1 cm）
      var cnt = H.ri(14, 29);
      return H.mkQ(1, 'Num papel quadriculado em que cada quadrícula tem 1 cm² de área, uma figura ocupa ' + cnt + ' quadrículas inteiras e 4 meias quadrículas. Qual é a área desta figura em cm²?',
        (cnt + 2) + ' cm²', [(cnt + 4) + ' cm²', cnt + ' cm²', (cnt + 8) + ' cm²'],
        '4 meias quadrículas formam 2 quadrículas inteiras, área total = ' + cnt + ' + 2 = ' + (cnt + 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 邊長倍數長方形求面積
      var W = H.ri(4, 9), L = W * 3, area = L * W;
      return H.mkQ(1, 'Um retângulo tem ' + W + ' cm e o comprimento é o triplo da largura. Qual é a sua área em cm²?',
        area + ' cm²', [(2 * (L + W)) + ' cm²', (W * 3) + ' cm²', (W * W) + ' cm²'],
        'Comprimento = ' + W + ' × 3 = ' + L + ' cm; área = ' + L + ' × ' + W + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 兩塊相同長方形拼合面積
      var L = H.ri(7, 12), W = H.ri(4, 7), tot = 2 * L * W;
      return H.mkQ(1, 'Juntam-se sem sobreposição 2 autocolantes retangulares de comprimento ' + L + ' cm de comprimento e ' + W + ' cm. Qual é a área total em cm²?',
        tot + ' cm²', [(L * W) + ' cm²', (tot * 2) + ' cm²', (2 * (L + W)) + ' cm²'],
        'Sem sobreposição, somam-se diretamente as áreas: ' + (L * W) + ' × 2 = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T10 鋪地毯／油漆收費計算
      var L = H.ri(6, 10), W = H.ri(4, 7), rate = H.pick([40, 50, 60]);
      var area = L * W, cost = area * rate;
      return H.mkQ(1, 'Uma sala de estar tem comprimento ' + L + ' metros de comprimento e ' + W + ' metros; colocar pavimento de madeira custa por metro quadrado ' + rate + ' dólares. Quanto é preciso pagar ao todo?',
        cost + ' $', [(2 * (L + W) * rate) + ' $', (area + rate) + ' $', (cost + rate) + ' $'],
        'Área = ' + L + ' × ' + W + ' = ' + area + ' m²; custo = ' + area + ' × ' + rate + ' = ' + cost + ' euros.', { mode: 'fill' });
    },
    function () { // T11 比較正方形與長方形面積
      var s = 8, L = 10, W = 6; // 64 vs 60 (same perimeter 32!)
      return H.mkQ(1, 'Um quadrado com 8 cm de lado e um retângulo com 10 cm de comprimento e 6 cm de largura têm o mesmo perímetro (ambos 32 cm). Qual tem maior área? Por quantos cm²?',
        'O quadrado é maior, por 4 cm²', ['O retângulo é maior, por 4 cm²', 'Ambos têm a mesma área', 'O quadrado é maior, por 8 cm²'],
        'Área do quadrado = 8 × 8 = 64 cm²; área do retângulo = 10 × 6 = 60 cm²; com perímetros iguais, o quadrado tem a maior área (maior em 4 cm²).', { mode: 'mc' });
    },
    function () { // T12 正方形邊長擴大 2 倍面積變幾倍
      var k = H.pick([2, 3]);
      return H.mkQ(1, 'Ao ampliar o lado de um quadrado para ' + k + ' vezes o original, quantas vezes fica a sua área em relação à original?',
        (k * k) + ' vezes', [k + ' vezes', (k * 4) + ' vezes', (k * 2) + ' vezes'],
        'Nova área = (' + k + 'a) × (' + k + 'a) = ' + (k * k) + ' a², ou seja, ' + (k * k) + ' vezes a original!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 1 平方米 ＝ 10,000 平方厘米（萬倍進率大陷阱！）
      var m2 = H.ri(2, 6);
      return H.mkQ(2, m2 + ' metros quadrados (' + m2 + ' m²) equivalem a quantos centímetros quadrados (cm²)? (Cuidado: o fator de conversão não é 100!)',
        (m2 * 10000).toLocaleString('en-US') + ' cm²',
        [(m2 * 100).toLocaleString('en-US') + ' cm²', (m2 * 1000).toLocaleString('en-US') + ' cm²', (m2 * 100000).toLocaleString('en-US') + ' cm²'],
        '1 m = 100 cm, logo 1 m² = 100 × 100 = 10,000 cm²; ' + m2 + ' m² = ' + (m2 * 10000).toLocaleString('en-US') + ' cm²。',
        { mode: 'mc', trap: 'Converter m² para cm² multiplicando por 100 por engano' });
    },
    function () { // T14 [陷阱] 周界反推面積（高年級必考陷阱！）
      var s = H.ri(6, 13), p = 4 * s, area = s * s;
      return H.mkQ(2, 'O «perímetro» de um canteiro quadrado é ' + p + ' metros. Qual é a sua «área» em metros quadrados?',
        area + ' m²', [(p * p) + ' m²', (p * 4) + ' m²', (s * 2) + ' m²'],
        'Primeiro calcula-se o lado a partir do perímetro = ' + p + ' ÷ 4 = ' + s + ' metros; depois calcula-se a área = ' + s + ' × ' + s + ' = ' + area + ' m²。',
        { mode: 'fill', trap: 'Calcular a área do quadrado a partir do perímetro' });
    },
    function () { // T15 [陷阱] 已知長方形周界與長，反推闊再求面積
      var L = H.ri(11, 18), W = H.ri(5, 9), p = 2 * (L + W), area = L * W;
      return H.mkQ(2, 'O perímetro de um retângulo é ' + p + ' cm e o comprimento é ' + L + ' cm, qual é a sua área em cm²?',
        area + ' cm²', [(L * (p - L)) + ' cm²', (L * (p - 2 * L)) + ' cm²', p + ' cm²'],
        'largura = ' + p + ' ÷ 2 − ' + L + ' = ' + W + ' cm; área = ' + L + ' × ' + W + ' = ' + area + ' cm²。',
        { mode: 'fill', trap: 'Esquecer de dividir por 2 ao calcular a largura a partir do perímetro do retângulo antes de calcular a área' });
    },
    function () { // T16 [陷阱] 面積反推正方形周界
      var s = H.pick([6, 7, 8, 9, 11, 12]), area = s * s, p = 4 * s;
      return H.mkQ(2, 'A área de uma folha quadrada de papel de trabalhos manuais é ' + area + ' centímetros quadrados, qual é o seu «perímetro» em centímetros?',
        p + ' centímetros', [s + ' centímetros', (area / 2) + ' centímetros', (area) + ' centímetros'],
        'Primeiro, a partir de ' + s + ' × ' + s + ' = ' + area + ' encontra-se o lado ' + s + ' cm; perímetro = ' + s + ' × 4 = ' + p + ' centímetros.',
        { mode: 'fill', trap: 'Calcular o perímetro a partir da área' });
    },
    function () { // T17 [陷阱] 單位不統一求面積（米與厘米混用）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([40, 50, 60]);
      var areaCm2 = Math.round(L_m * 100) * W_cm;
      return H.mkQ(2, 'Uma mesa retangular tem comprimento ' + L_m + ' metros de comprimento e ' + W_cm + ' centímetros, qual é a área do tampo da mesa em centímetros quadrados?',
        areaCm2.toLocaleString('en-US') + ' cm²',
        [Math.round(L_m * W_cm) + ' cm²', (areaCm2 / 10).toLocaleString('en-US') + ' cm²', (areaCm2 * 10).toLocaleString('en-US') + ' cm²'],
        L_m + ' metros = ' + Math.round(L_m * 100) + ' centímetros; área = ' + Math.round(L_m * 100) + ' × ' + W_cm + ' = ' + areaCm2.toLocaleString('en-US') + ' cm²。',
        { mode: 'mc', trap: 'Calcular a área sem uniformizar metros e centímetros' });
    },
    function () { // T18 [陷阱] 從長方形剪出最大正方形，求餘下部分面積
      var L = H.ri(14, 22), W = H.ri(7, 12);
      var sq = W * W, rem = L * W - sq;
      return H.mkQ(2, 'De uma folha retangular com ' + L + ' cm de comprimento e ' + W + ' cm, recorta-se o maior quadrado possível. Qual é a área em cm² do papel restante?',
        rem + ' cm²', [sq + ' cm²', (L * W) + ' cm²', ((L - W) * (L - W)) + ' cm²'],
        'Lado do maior quadrado = largura ' + W + ' cm; área restante = ' + L + ' × ' + W + ' − ' + W + ' × ' + W + ' = (' + L + ' − ' + W + ') × ' + W + ' = ' + rem + ' cm²。',
        { mode: 'fill', trap: 'Recortar o maior quadrado e calcular a área restante' });
    },
    function () { // T19 [高階] 鋪方磚所需塊數（米化厘米再計算！列式應用題）
      var L_m = H.pick([4, 5, 6]), W_m = H.pick([3, 4]), tileCm = H.pick([20, 25, 50]);
      var tiles = ((L_m * 100) / tileCm) * ((W_m * 100) / tileCm);
      return H.mkQ(3, '(Problema de expressão numérica) Uma cozinha retangular tem comprimento ' + L_m + ' metros de comprimento e ' + W_m + ' metros, e pretende-se pavimentar o chão com ladrilhos quadrados de lado ' + tileCm + ' centímetros. Quantos ladrilhos são necessários no total?',
        tiles + ' bolachas', [(L_m * W_m) + ' bolachas', (tiles / 100) + ' bolachas', Math.round((L_m * W_m * 100) / tileCm) + ' bolachas'],
        'Primeiro uniformizam-se as unidades: comprimento ' + (L_m * 100) + ' cm leva ' + ((L_m * 100) / tileCm) + ' ladrilhos, largura ' + (W_m * 100) + ' cm leva ' + ((W_m * 100) / tileCm) + ' ladrilhos; no total são necessários ' + ((L_m * 100) / tileCm) + ' × ' + ((W_m * 100) / tileCm) + ' = ' + tiles + ' bolachas.',
        { mode: 'word', trap: 'Conversão de unidades ao pavimentar (1 m² = 10 000 cm²)' });
    },
    function () { // T20 [高階] 靠牆用 24 米籬笆圍最大面積（正方形 vs 長方形思考題）
      var len = H.pick([20, 24, 28, 32]);
      // 獨立四邊圍成最大面積長方形（邊長整數）：正方形 s = len/4
      var s = len / 4, maxA = s * s;
      return H.mkQ(3, '(Desafio) Um floricultor tem uma cerca com ' + len + ' metros de comprimento e quer cercar um canteiro retangular (incluindo o quadrado) cujos lados sejam números inteiros em metros. Qual pode ser a área máxima desse canteiro em metros quadrados?',
        maxA + ' metros quadrados', [(len * len) + ' metros quadrados', ((s + 1) * (s - 1)) + ' metros quadrados', ((s + 2) * (s - 2)) + ' metros quadrados'],
        'Com o perímetro fixo em ' + len + ' metros, comprimento + largura = ' + (len / 2) + ' metros; quanto mais próximos os dois números, maior é o produto; quando comprimento = largura = ' + s + ' metros (quadrado), a área é máxima: ' + s + ' × ' + s + ' = ' + maxA + ' metros quadrados!',
        { mode: 'word', trap: 'Para perímetros iguais, o quadrado tem a maior área' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['pt'];
  B.P4 = B.P4 || {};

  // =========================================================================
  // 13. MATH-P4-13-AREA2：分割法與填補法求多邊形面積（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-13-AREA2'] = [
    function () { // T01 L 形面積（分割／填補法，附 SVG）
      var L = H.ri(12, 18), W = H.ri(9, 13), topW = H.ri(5, 8), rightH = H.ri(4, 6);
      var area = L * W - (L - topW) * (W - rightH);
      return H.mkQ(1, 'Observa o polígono em forma de L na figura (todos os ângulos são retos) e calcula a sua área:',
        area + ' cm²', [(L * W) + ' cm²', (topW * W + L * rightH) + ' cm²', (2 * (L + W)) + ' cm²'],
        'Método de preenchimento: retângulo grande ' + L + ' × ' + W + ' = ' + (L * W) + ' cm², menos o recorte superior direito (' + L + '−' + topW + ') × (' + W + '−' + rightH + ') = ' + ((L - topW) * (W - rightH)) + ' cm², obtendo-se ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.lShape(L, W, topW, rightH, 'cm') });
    },
    function () { // T02 凹字形面積（填補法，附 SVG）
      var L = H.ri(14, 20), W = H.ri(9, 13), nw = H.ri(4, 6), nd = H.ri(3, 5);
      var area = L * W - nw * nd;
      return H.mkQ(1, 'Observa a figura em forma de U na figura (todos os ângulos são retos) e calcula a sua área:',
        area + ' cm²', [(L * W) + ' cm²', (L * W + nw * nd) + ' cm²', (2 * (L + W) + 2 * nd) + ' cm²'],
        'Método de preenchimento: retângulo exterior ' + L + ' × ' + W + ' - recorte ' + nw + ' × ' + nd + ' = ' + (L * W) + ' − ' + (nw * nd) + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.uShape(L, W, nw, nd, 'cm') });
    },
    function () { // T03 回字形相框面積（大長方形減小長方形）
      var L = H.ri(14, 20), W = H.ri(10, 14), inL = H.ri(8, 11), inW = H.ri(5, 7);
      var area = L * W - inL * inW;
      return H.mkQ(1, 'Uma moldura retangular de madeira tem comprimento exterior ' + L + ' cm e largura exterior ' + W + ' cm, com uma abertura retangular no centro de comprimento ' + inL + ' cm de comprimento e ' + inW + ' cm para colocar a fotografia. Qual é a área da moldura de madeira em cm²?',
        area + ' cm²', [(L * W) + ' cm²', (inL * inW) + ' cm²', (L * W + inL * inW) + ' cm²'],
        'Área da moldura = ' + L + ' × ' + W + ' − ' + inL + ' × ' + inW + ' = ' + (L * W) + ' − ' + (inL * inW) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T04 T 字形面積（上下兩長方形相加）
      var topL = H.ri(12, 18), topW = H.ri(3, 5), stemW = H.ri(4, 6), stemH = H.ri(6, 10);
      var area = topL * topW + stemW * stemH;
      return H.mkQ(1, 'Uma placa em forma de «T» é formada, sem sobreposição, por uma barra horizontal superior com comprimento ' + topL + ' cm e altura ' + topW + ' cm, e uma coluna vertical inferior com largura ' + stemW + ' cm e altura ' + stemH + ' cm. Qual é a área total em cm²?',
        area + ' cm²', [(topL * (topW + stemH)) + ' cm²', (topL * topW) + ' cm²', (area + stemW * topW) + ' cm²'],
        'Método de decomposição: barra horizontal ' + (topL * topW) + ' + coluna vertical ' + (stemW * stemH) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T05 凸字形面積（兩長方形無重疊拼合）
      var botL = H.ri(12, 18), botH = H.ri(5, 8), topS = H.ri(4, 6);
      var area = botL * botH + topS * topS;
      return H.mkQ(1, 'Uma plataforma em forma de «T invertido» é composta por um retângulo inferior de comprimento ' + botL + ' metros de comprimento e ' + botH + ' metros e um quadrado saliente na parte superior com lado de ' + topS + ' metros. Qual é a área total em metros quadrados?',
        area + ' m²', [(botL * (botH + topS)) + ' m²', (botL * botH - topS * topS) + ' m²', (area + topS) + ' m²'],
        'Método de decomposição: ' + botL + ' × ' + botH + ' + ' + topS + ' × ' + topS + ' = ' + (botL * botH) + ' + ' + (topS * topS) + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T06 兩個大小不同正方形並排拼合面積
      var s1 = H.ri(7, 12), s2 = H.ri(4, 6), area = s1 * s1 + s2 * s2;
      return H.mkQ(1, 'Juntam-se lado a lado (sem sobreposição) dois quadrados com lado ' + s1 + ' cm e lado ' + s2 + ' cm. Qual é a área total em cm²?',
        area + ' cm²', [((s1 + s2) * (s1 + s2)) + ' cm²', (s1 * s1 - s2 * s2) + ' cm²', ((s1 + s2) * s1) + ' cm²'],
        'Área total = ' + s1 + ' × ' + s1 + ' + ' + s2 + ' × ' + s2 + ' = ' + (s1 * s1) + ' + ' + (s2 * s2) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 三級實心階梯形面積
      var w = H.ri(3, 5), h1 = H.ri(2, 4);
      var area = w * h1 + w * (2 * h1) + w * (3 * h1);
      return H.mkQ(1, 'Na vista lateral de uma escada de três degraus, cada degrau tem largura ' + w + ' cm, e as alturas dos três degraus são sucessivamente ' + h1 + ' cm, ' + (2 * h1) + ' cm e ' + (3 * h1) + ' cm. Qual é a sua área total em cm²?',
        area + ' cm²', [(3 * w * 3 * h1) + ' cm²', (w * 3 * h1) + ' cm²', (area + w * h1) + ' cm²'],
        'Cortar verticalmente em três retângulos e somar: ' + (w * h1) + ' + ' + (w * 2 * h1) + ' + ' + (w * 3 * h1) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 大正方形四個角各剪去一個小正方形
      var big = H.ri(12, 18), cut = H.ri(2, 4);
      var area = big * big - 4 * cut * cut;
      return H.mkQ(1, 'De uma folha quadrada com ' + big + ' cm, recorta-se em cada um dos quatro cantos um pequeno quadrado de lado ' + cut + ' cm. Qual é a área em cm² da cartolina restante em forma de cruz?',
        area + ' cm²', [(big * big - cut * cut) + ' cm²', (big * big) + ' cm²', ((big - 2 * cut) * (big - 2 * cut)) + ' cm²'],
        'Método de preenchimento: ' + big + ' × ' + big + ' − 4 × (' + cut + ' × ' + cut + ') = ' + (big * big) + ' − ' + (4 * cut * cut) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 長方形草地中央有正方形魚池（求草地面積）
      var L = H.ri(15, 22), W = H.ri(10, 14), pool = H.ri(4, 6);
      var area = L * W - pool * pool;
      return H.mkQ(1, 'Um parque retangular tem comprimento ' + L + ' metros de comprimento e ' + W + ' metros, com um lago quadrado no meio de lado ' + pool + ' metros, e o restante está todo coberto de relva. Qual é a área relvada em metros quadrados?',
        area + ' m²', [(L * W) + ' m²', (L * W + pool * pool) + ' m²', (area + pool) + ' m²'],
        'Área relvada = ' + L + ' × ' + W + ' − ' + pool + ' × ' + pool + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T10 H 字形面積（填補上下兩缺口）
      var L = H.ri(12, 16), W = H.ri(10, 14), nw = H.ri(4, 6), nd = H.ri(3, 4);
      var area = L * W - 2 * nw * nd;
      return H.mkQ(1, 'Um letreiro simétrico em forma de «H» tem comprimento exterior ' + L + ' cm e altura ' + W + ' cm, e tem no centro superior e no centro inferior um recorte retangular de largura ' + nw + ' cm e profundidade ' + nd + ' cm. Qual é a área do letreiro em cm²?',
        area + ' cm²', [(L * W - nw * nd) + ' cm²', (L * W) + ' cm²', (area - nw) + ' cm²'],
        'Método de preenchimento: ' + L + ' × ' + W + ' − 2 × (' + nw + ' × ' + nd + ') = ' + (L * W) + ' − ' + (2 * nw * nd) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 分割法與填補法概念比較
      return H.mkQ(1, 'Ao calcular a área do mesmo polígono em forma de L usando o «método de decomposição» e o «método de preenchimento», qual dos métodos dá um resultado maior?',
        'Os dois métodos dão exatamente a mesma área', ['O método de decomposição dá uma área maior', 'O método de preenchimento dá uma área maior', 'Depende do tamanho da figura'],
        'Quer se divida para somar ou se preencha para subtrair, mede-se o mesmo polígono, pelo que a área final é sempre igual!', { mode: 'mc' });
    },
    function () { // T12 五個相同正方形拼成十字形
      var s = H.ri(4, 9), area = 5 * s * s;
      return H.mkQ(1, 'Um símbolo de cruz simétrica é formado, sem sobreposição, por 5 quadrados cada um com lado de ' + s + ' cm. Qual é a sua área total em cm²?',
        area + ' cm²', [(4 * s * s) + ' cm²', (9 * s * s) + ' cm²', (12 * s) + ' cm²'],
        'Área total = 5 × (' + s + ' × ' + s + ') = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 十字形小路貫穿草地（重疊中心正方形只減 1 次！）
      var L = H.ri(16, 24), W = H.ri(10, 14), rw = H.ri(2, 3);
      var grass = (L - rw) * (W - rw);
      var wrong = L * W - L * rw - W * rw;
      return H.mkQ(2, 'Um relvado retangular tem comprimento ' + L + ' metros de comprimento e ' + W + ' metros, com dois caminhos em cruz no meio (um horizontal e um vertical), cada um com largura de ' + rw + ' metros. Qual é a área total da relva restante em metros quadrados? (Cuidado para não subtrair duas vezes o cruzamento!)',
        grass + ' m²', [wrong + ' m²', (L * W - L * rw) + ' m²', (L * W - rw * rw) + ' m²'],
        'Deslocando os caminhos para as margens, a relva junta-se exatamente num retângulo de comprimento (' + L + '−' + rw + ') metros e largura (' + W + '−' + rw + ') metros: ' + (L - rw) + ' × ' + (W - rw) + ' = ' + grass + ' m² (se subtraires diretamente os dois caminhos, o cruzamento é subtraído uma vez a mais!).',
        { mode: 'fill', trap: 'Não subtrair duas vezes o cruzamento sobreposto dos caminhos' });
    },
    function () { // T14 [陷阱] 均勻邊框外包（相框外圍闊 d，外長要加 2d！）
      var inL = H.ri(10, 16), inW = H.ri(6, 10), d = H.ri(2, 3);
      var outL = inL + 2 * d, outW = inW + 2 * d;
      var border = outL * outW - inL * inW;
      return H.mkQ(2, 'Um parque retangular tem comprimento ' + inL + ' metros de comprimento e ' + inW + ' metros, à volta do qual se constrói um caminho de gravilha de largura uniforme de ' + d + ' metros. Qual é a área desse caminho de gravilha em metros quadrados?',
        border + ' m²', [((inL + d) * (inW + d) - inL * inW) + ' m²', (outL * outW) + ' m²', (2 * (inL + inW) * d) + ' m²'],
        'No contorno exterior, soma-se à esquerda, à direita, em cima e em baixo ' + d + ' metros: comprimento exterior = ' + inL + '+2×' + d + ' = ' + outL + ' metros, largura exterior = ' + inW + '+2×' + d + ' = ' + outW + ' metros; caminho de gravilha = ' + outL + '×' + outW + ' − ' + inL + '×' + inW + ' = ' + border + ' m² (nunca somar apenas 1 vez ' + d + '!)。',
        { mode: 'fill', trap: 'No caminho exterior, o comprimento e a largura devem somar 2 vezes a largura do caminho' });
    },
    function () { // T15 [陷阱] 兩張長方形紙重疊（求總覆蓋面積，只減 1 次重疊）
      var L1 = H.ri(10, 14), W1 = H.ri(6, 8), L2 = H.ri(8, 12), W2 = H.ri(5, 7), ov = H.ri(12, 20);
      var cov = L1 * W1 + L2 * W2 - ov;
      return H.mkQ(2, 'Colocam-se sobre a mesa, parcialmente sobrepostas, duas cartolinas retangulares com áreas de ' + (L1 * W1) + ' cm² e ' + (L2 * W2) + ' cm², sendo a área da parte sobreposta de ' + ov + ' cm². Qual é a área total da mesa coberta em cm²?',
        cov + ' cm²', [(L1 * W1 + L2 * W2) + ' cm²', (L1 * W1 + L2 * W2 - 2 * ov) + ' cm²', (L1 * W1 + L2 * W2 + ov) + ' cm²'],
        'Área coberta = soma das duas áreas - área sobreposta = ' + (L1 * W1) + ' + ' + (L2 * W2) + ' − ' + ov + ' = ' + cov + ' cm²。',
        { mode: 'fill', trap: 'Na área coberta, subtrai-se a sobreposição apenas 1 vez' });
    },
    function () { // T16 [陷阱] 兩張卡紙重疊問「非重疊部分總面積」（要減 2 次！）
      var a1 = H.ri(50, 80), a2 = H.ri(40, 70), ov = H.ri(10, 20);
      var nonOv = a1 + a2 - 2 * ov;
      return H.mkQ(2, 'Continuando com a sobreposição: as cartolinas A e B têm áreas de ' + a1 + ' cm² e ' + a2 + ' cm², e a área da parte sobreposta é ' + ov + ' cm². Qual é a área total em cm² das partes de camada única «não sobrepostas» das duas cartolinas?',
        nonOv + ' cm²', [(a1 + a2 - ov) + ' cm²', (a1 + a2) + ' cm²', (a1 - ov) + ' cm²'],
        'Camada única de A = ' + a1 + '−' + ov + ', camada única de B = ' + a2 + '−' + ov + ', total = ' + a1 + ' + ' + a2 + ' − 2 × ' + ov + ' = ' + nonOv + ' cm² (para a camada única não sobreposta, deve subtrair-se 2 vezes!).',
        { mode: 'fill', trap: 'Para a área de camada única não sobreposta, subtrair 2 vezes a sobreposição' });
    },
    function () { // T17 [陷阱] L 形已知總面積反推未知邊長
      var L = H.ri(14, 18), W = H.ri(10, 12), topW = H.ri(5, 7), rightH = H.ri(4, 6);
      var area = topW * W + (L - topW) * rightH;
      return H.mkQ(2, 'Uma divisão em forma de L é formada por um retângulo à esquerda (largura ' + topW + ' metros, altura ' + W + ' metros) e uma extensão à direita (comprimento ' + (L - topW) + ' metros, altura y metros). Sabendo que a área total da divisão é ' + area + ' metros quadrados, calcula a altura y à direita:',
        rightH + ' metros', [(W - rightH) + ' metros', (rightH + 2) + ' metros', Math.round(area / L) + ' metros'],
        'Área da esquerda = ' + topW + ' × ' + W + ' = ' + (topW * W) + ' m²; área da direita = ' + area + ' − ' + (topW * W) + ' = ' + (area - topW * W) + ' m²；y = ' + (area - topW * W) + ' ÷ ' + (L - topW) + ' = ' + rightH + ' metros.',
        { mode: 'fill', trap: 'Calcular o lado em falta a partir da área composta' });
    },
    function () { // T18 [陷阱] 牆壁開窗油漆面積（減去門與窗！）
      var wallL = H.ri(6, 9), wallH = H.ri(3, 4), doorA = 2, winA = 3;
      var paintA = wallL * wallH - doorA - winA;
      return H.mkQ(2, 'Uma parede retangular tem comprimento ' + wallL + ' metros, altura ' + wallH + ' metros, e tem uma porta com área de ' + doorA + ' m² e uma janela com área de ' + winA + ' m² (a porta e a janela não precisam de ser pintadas). Qual é a área da parede que precisa de ser pintada em metros quadrados?',
        paintA + ' m²', [(wallL * wallH) + ' m²', (wallL * wallH - doorA) + ' m²', (wallL * wallH + doorA + winA) + ' m²'],
        'Área a pintar = ' + wallL + ' × ' + wallH + ' − ' + doorA + ' − ' + winA + ' = ' + paintA + ' m²。',
        { mode: 'fill', trap: 'A área real a pintar deve descontar portas e janelas' });
    },
    function () { // T19 [高階] L 形同時求面積與周界並比較費用（列式應用題）
      var L = 16, W = 12, topW = 6, rightH = 5;
      var area = L * W - (L - topW) * (W - rightH); // 192 - 70 = 122
      var rate = H.pick([20, 25, 30]), cost = area * rate;
      return H.mkQ(3, '(Problema de expressão numérica) A figura mostra a planta de uma sala comunitária em forma de L (unidades em metros). Pretende-se colocar pavimento antiderrapante em toda a sala, com um custo por metro quadrado de ' + rate + ' dólares. Quanto é preciso pagar ao todo?',
        cost + ' $', [(L * W * rate) + ' $', (2 * (L + W) * rate) + ' $', ((area + 10) * rate) + ' $'],
        'Área da sala = 16 × 12 - (16 - 6) × (12 - 5) = 192 - 70 = 122 metros quadrados; custo total = 122 × ' + rate + ' = ' + cost + ' euros.',
        { mode: 'word', svg: H.SVG4.lShape(L, W, topW, rightH, 'm'), trap: 'Calcular a área pelo método de preenchimento e multiplicar pelo preço unitário' });
    },
    function () { // T20 [高階] 雙重回字形／田字形四格花圃（橫直各兩條路）
      var L = 22, W = 16, rw = 2;
      // 兩條直路、一條橫路：(22 - 2*2) * (16 - 2) = 18 * 14 = 252
      var ans = (L - 2 * rw) * (W - rw);
      return H.mkQ(3, '(Problema de expressão numérica) Num terreno agrícola retangular com 22 metros de comprimento e 16 metros de largura, abriram-se «2 caminhos verticais» e «1 caminho horizontal», cada um com 2 metros de largura (dividindo o terreno em 6 pequenos retângulos). Qual é a área total do terreno agrícola restante em metros quadrados?',
        ans + ' metros quadrados', [((L - rw) * (W - rw)) + ' metros quadrados', (L * W - 2 * rw * W - rw * L) + ' metros quadrados', (L * W) + ' metros quadrados'],
        'Método de translação e junção: comprimento menos 2 caminhos verticais = 22 - 2 × 2 = 18 metros; largura menos 1 caminho horizontal = 16 - 2 = 14 metros; terreno restante = 18 × 14 = ' + ans + ' metros quadrados!',
        { mode: 'word', trap: 'Método de translação e junção para vários caminhos verticais e horizontais' });
    }
  ];

  // =========================================================================
  // 14. MATH-P4-14-COMPASS8：八個主要方向（20 種題型，附動態 3×3 地圖 SVG！）
  // =========================================================================
  var DIR_MAP = [
    { key: 'N', name: 'Norte', opp: 'Sul' },
    { key: 'NE', name: 'Nordeste', opp: 'Sudoeste' },
    { key: 'E', name: 'Este', opp: 'Oeste' },
    { key: 'SE', name: 'Sudeste', opp: 'Noroeste' },
    { key: 'S', name: 'Sul', opp: 'Norte' },
    { key: 'SW', name: 'Sudoeste', opp: 'Nordeste' },
    { key: 'W', name: 'Oeste', opp: 'Este' },
    { key: 'NW', name: 'Noroeste', opp: 'Sudeste' }
  ];
  function genGridMap() {
    var ps = H.pickN(['Escola', 'Biblioteca', 'Pavilhão Desportivo', 'Parque', 'Estação de Metro', 'Centro Comercial', 'Piscina', 'Correios', 'Coreto'], 9);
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
      return H.mkQ(1, 'Observa o mapa da comunidade na figura: tomando « ' + place + '" em relação a "' + m.items.C + ' » fica em que direção?',
        d.name, [d.opp, 'Norte', 'Este'],
        'com ' + m.items.C + ' como ponto central e olhando para ' + place + ', fica a ' + d.name + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 讀九宮格地圖：由中心出發找指定方向的建築物（SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      var others = DIR_MAP.filter(function (x) { return x.key !== d.key; });
      var bads = H.pickN(others, 3).map(function (x) { return m.items[x.key]; });
      return H.mkQ(1, 'Observa a figura. A partir de « ' + m.items.C + '" — que lugar corresponde a [' + d.name + ']?',
        m.items[d.key], bads,
        'A partir de ' + m.items.C + ', olhando para ' + d.name + ', vê-se exatamente ' + m.items[d.key] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 四偶方向命名規範（先東西、後南北）
      return H.mkQ(1, 'Qual é o nome em chinês da direção exatamente entre «Este» e «Sul»?',
        'Sudeste', ['Sul-Este', 'Sudoeste', 'Nordeste'],
        'Em chinês, os quatro pontos colaterais colocam primeiro «Este/Oeste» e depois «Norte/Sul»: 東北 (Nordeste), 東南 (Sudeste), 西北 (Noroeste), 西南 (Sudoeste) (ao contrário do inglês e do português: NE, SE, NW, SW).', { mode: 'mc' });
    },
    function () { // T04 找出與指定四偶方向相反的方向
      var d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      return H.mkQ(1, 'Qual é a direção diretamente oposta a « ' + d.name + ' » — qual é a direção exatamente oposta?',
        d.opp, [d.name, 'Norte', 'Oeste'],
        'Este opõe-se a Oeste e Sul a Norte, logo a direção oposta a ' + d.name + ' é ' + d.opp + '。', { mode: 'mc' });
    },
    function () { // T05 指南針順時針順序（北→東北→東→…）
      var idx = H.ri(0, 7), next = DIR_MAP[(idx + 1) % 8];
      return H.mkQ(1, 'Entre os oito pontos principais da rosa dos ventos, a partir de « ' + DIR_MAP[idx].name + ' », qual é a direção adjacente seguinte no sentido dos ponteiros do relógio?',
        next.name, [DIR_MAP[(idx + 7) % 8].name, DIR_MAP[(idx + 2) % 8].name, DIR_MAP[(idx + 4) % 8].name],
        'Pela ordem no sentido dos ponteiros do relógio: Norte → Nordeste → Este → Sudeste → Sul → Sudoeste → Oeste → Noroeste, o seguinte é ' + next.name + '。', { mode: 'mc' });
    },
    function () { // T06 地圖上正北／正南／正東／正西讀圖（SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[0], DIR_MAP[2], DIR_MAP[4], DIR_MAP[6]]);
      return H.mkQ(1, 'Observa a figura: partindo de "' + m.items.C + ' » para « ' + m.items[d.key] + ' », em que direção se deve ir?',
        d.name, [d.opp, 'Nordeste', 'Sudoeste'],
        'A partir de ' + m.items.C + ', olhando para ' + d.name + ' Seguir em frente ' + m.items[d.key] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T07 日出與日落方向
      var isRise = H.ri(0, 1) === 1;
      return H.mkQ(1, 'De manhã, o Sol nasce a Este; se ' + H.pick(H.NAMES) + ' De manhã, ao estar de costas para o Sol, para que direção está virado?',
        isRise ? 'Oeste' : 'Oeste', ['Este', 'Sul', 'Norte'],
        'O Sol está a Leste; estar de costas para Leste significa estar virado para a direção oposta, que é Oeste.', { mode: 'mc' });
    },
    function () { // T08 面向某方時，左邊／右邊是哪一方
      var pack = H.pick([
        ['Norte', 'direita', 'Este', 'Oeste', 'Sul', 'Nordeste'],
        ['Norte', 'esquerda', 'Oeste', 'Este', 'Sul', 'Noroeste'],
        ['Este', 'direita', 'Sul', 'Norte', 'Oeste', 'Sudeste'],
        ['Sul', 'direita', 'Oeste', 'Este', 'Norte', 'Sudoeste']
      ]);
      return H.mkQ(1, 'Quando estás virado para « ' + pack[0] + ' », qual é a direção do lado [' + pack[1] + ']?',
        pack[2], [pack[3], pack[4], pack[5]],
        'Imagina rodar segundo "Norte em cima, Sul em baixo, Oeste à esquerda, Este/Leste à direita": ao olhar para ' + pack[0] + ', o lado ' + pack[1] + ' fica a ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T09 介乎「西」和「北」之間的方向
      return H.mkQ(1, 'Qual é a direção que fica exatamente a meio entre «Oeste» e «Norte»?',
        'Noroeste', ['Oeste-Norte', 'Nordeste', 'Sudoeste'],
        'A direção situada entre Oeste e Norte chama-se Noroeste.', { mode: 'mc' });
    },
    function () { // T10 兩格同行方向讀圖（如 NW 在 SW 的正北方，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Observa a figura: « ' + m.items.NW + '" em relação a "' + m.items.SW + ' » fica em que direção?',
        'Norte', ['Sul', 'Noroeste', 'Sudoeste'],
        m.items.NW + ' e ' + m.items.SW + ' estão na mesma coluna vertical e ' + m.items.NW + ' está mesmo por cima, logo fica a Norte!',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T11 兩格同排方向讀圖（如 NE 在 NW 的東方，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Observa a figura: « ' + m.items.NE + '" em relação a "' + m.items.NW + ' » fica em que direção?',
        'Este', ['Oeste', 'Nordeste', 'Noroeste'],
        m.items.NE + ' e ' + m.items.NW + ' estão na mesma linha horizontal e ' + m.items.NE + ' está mesmo à direita, logo fica a Leste.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T12 四個對角方位直讀（NW 與 SE 的相對方位，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Observa a figura: partindo de "' + m.items.NW + ' » na diagonal até « ' + m.items.SE + ' », em que direção está a caminhar?',
        'Sudeste', ['Noroeste', 'Nordeste', 'Sudoeste'],
        'Ao caminhar na diagonal do canto superior esquerdo (Noroeste) para o canto inferior direito (Sudeste), a direção é Sudeste.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 觀測中心不在九宮格中央！（「A 在 B 的哪一方」，SVG）
      var m = genGridMap();
      // 問 m.items.N 在 m.items.W 的東北方！
      return H.mkQ(2, 'Observa a figura: « ' + m.items.N + '" em relação a "' + m.items.W + ' »? (Atenção: o ponto central é « ' + m.items.W + '"!)',
        'Nordeste', ['Noroeste', 'Norte', 'Sudoeste'],
        'Coloca o ponto de observação em « ' + m.items.W + ' » e olha para o canto superior direito, onde vês « ' + m.items.N + ' », logo fica a Nordeste (não cometas o erro de usar ' + m.items.C + ' como centro!).',
        { mode: 'mc', svg: m.svg, trap: 'Ponto de referência fora do centro (usar como centro o local de referência)' });
    },
    function () { // T14 [陷阱] 「在」字主客倒置（甲在乙的 X 方 → 乙在甲的哪一方）
      var pl = H.pickTwo(H.PLACES), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      return H.mkQ(2, pl[0] + ' Entre ' + pl[1] + ' fica a « ' + d.name + ' ». Então, ' + pl[1] + ' Entre ' + pl[0] + ' fica em que direção?',
        d.opp, [d.name, 'Norte', 'Este'],
        'Regra das direções opostas: ao trocar a referência, a direção inverte-se completamente; ' + d.name + ' tem como oposto ' + d.opp + '。',
        { mode: 'mc', trap: 'Esquecer-se de inverter a direção na relação inversa' });
    },
    function () { // T15 [陷阱] 反向提問：「哪個地方在 A 的西南方？」（即以 A 為中心找西南，SVG）
      var m = genGridMap();
      // m.items.S 在 m.items.E 的西南方！
      return H.mkQ(2, 'Observa a figura. A partir de « ' + m.items.E + ' », que local fica a [Sudoeste]?',
        m.items.S, [m.items.SW, m.items.SE, m.items.NE],
        'Tomando « ' + m.items.E + ' » como centro e olhando para o canto inferior esquerdo (Sudoeste), encontra-se exatamente « ' + m.items.S + ' » (e não o canto inferior esquerdo de toda a figura ' + m.items.SW + '!)。',
        { mode: 'mc', svg: m.svg, trap: 'Confundir o canto da figura toda com o Sudoeste de um ponto' });
    },
    function () { // T16 [陷阱] 連續兩步路線描述（由 A 經 B 到 C，SVG）
      var m = genGridMap();
      return H.mkQ(2, 'Observa a figura. O Lucas parte de « ' + m.items.SW + ' », vai primeiro até « ' + m.items.C + ' » e depois até « ' + m.items.N + ' ». Em que direções caminhou sucessivamente nestes dois troços?',
        'Primeiro para Nordeste e depois para Norte', ['Primeiro para Sudoeste e depois para Norte', 'Primeiro para Leste e depois para Norte', 'Primeiro para Nordeste e depois para Sul'],
        'A partir de ' + m.items.SW + ' Ir na diagonal para cima e para a direita até ' + m.items.C + ' é Nordeste; depois, subir até ' + m.items.N + ' é Norte.',
        { mode: 'mc', svg: m.svg, trap: 'Combinação de direções em percursos de vários troços' });
    },
    function () { // T17 [陷阱] 指南針非標準擺放（方向標「北」指向左方！）
      return H.mkQ(2, 'Num mapa especial, a rosa dos ventos indica que o «Norte» aponta para o lado [esquerdo] da folha. Então, que direção corresponde à parte [superior] da folha?',
        'Este', ['Oeste', 'Sul', 'Norte'],
        'Roda a folha até o Norte ficar em cima, ou segue a ordem dos ponteiros do relógio «Norte → Leste → Sul → Oeste»: Norte à esquerda → Leste fica em cima → Sul à direita → Oeste em baixo!',
        { mode: 'mc', trap: 'Raciocínio no sentido horário em mapas sem o Norte em cima' });
    },
    function () { // T18 [陷阱] 影子方向與太陽方向相反
      return H.mkQ(2, 'Ao entardecer, o Sol está a pôr-se a Oeste. Para que direção aponta a sombra do mastro da bandeira no recreio?',
        'Este', ['Oeste', 'Norte', 'Sul'],
        'A luz do Sol vem de Oeste, por isso a sombra do objeto projeta-se sempre na direção oposta — para Leste!',
        { mode: 'mc', trap: 'Direção da sombra oposta à fonte de luz' });
    },
    function () { // T19 [高階] 根據線索推理三地點相對方位（文字推理題）
      var pl = H.pickN(H.PLACES, 3);
      return H.mkQ(3, '(Raciocínio) Sabe-se que: ' + pl[0] + ' Entre ' + pl[1] + ' — 100 m exatamente a Norte; ' + pl[2] + ' Entre ' + pl[1] + ' — 100 m exatamente a Leste. Pergunta: ' + pl[2] + ' Entre ' + pl[0] + ' fica em que direção?',
        'Sudeste', ['Nordeste', 'Noroeste', 'Sudoeste'],
        'Faz um esboço: ' + pl[1] + ' fica no vértice inferior esquerdo do ângulo reto, ' + pl[0] + ' fica em cima (Norte) e ' + pl[2] + ' fica à direita (Leste). Olhando de ' + pl[0] + ' e olhando para ' + pl[2] + ' fica para baixo e para a direita, ou seja, Sudeste!',
        { mode: 'mc', trap: 'Raciocínio de direção com três pontos em ângulo reto' });
    },
    function () { // T20 [高階] 折返路線＋九宮格終點定位（SVG）
      var m = genGridMap();
      return H.mkQ(3, '(Problema) Observa a figura. O Miguel parte de « ' + m.items.SE + ' », avança 1 quadrícula para Norte, depois 1 quadrícula para Noroeste e, por fim, 1 quadrícula para Sul. A que local chega no final?',
        m.items.C, [m.items.N, m.items.W, m.items.E],
        'Segue passo a passo: ' + m.items.SE + ' → (para Norte) ' + m.items.E + ' → (para Noroeste) ' + m.items.N + ' → (para Sul) ' + m.items.C + '!',
        { mode: 'mc', svg: m.svg, trap: 'Localização após três deslocamentos consecutivos' });
    }
  ];

  // =========================================================================
  // 15. MATH-P4-15-RHOMBUS：菱形的特性與四邊形家族包含關係（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-15-RHOMBUS'] = [
    function () { // T01 菱形核心定義（四邊相等）附 SVG
      return H.mkQ(1, 'Observa o losango da figura. Qual das seguintes características um losango possui «sempre» obrigatoriamente?',
        'Os quatro lados têm todos o mesmo comprimento e os dois pares de lados opostos são paralelos',
        ['Os quatro ângulos têm de ser todos retos', 'Tem apenas um par de lados opostos paralelos', 'Os quatro lados têm comprimentos todos diferentes entre si'],
        'Um losango tem os quatro lados todos iguais, dois pares de lados opostos paralelos e ângulos opostos iguais; porém, os quatro ângulos não são necessariamente retos (só o quadrado tem os quatro lados iguais e os quatro ângulos retos).',
        { mode: 'mc', svg: H.SVG4.quadFig('rhombus', '') });
    },
    function () { // T02 菱形周界計算（附 SVG）
      var s = H.ri(6, 17), p = 4 * s;
      return H.mkQ(1, 'Observa a figura. Um dos lados de um losango mede ' + s + ' cm. Qual é o seu perímetro em cm?',
        p + ' cm', [(s * 2) + ' cm', (s * s) + ' cm', (s + 4) + ' cm'],
        'Os quatro lados do losango têm o mesmo comprimento, logo perímetro = ' + s + ' × 4 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.quadFig('rhombus', s + ' cm') });
    },
    function () { // T03 已知菱形周界反推邊長
      var s = H.ri(7, 19), p = 4 * s;
      return H.mkQ(1, 'O perímetro de um papagaio de papel em forma de losango é ' + p + ' cm. Qual é o comprimento de cada um dos seus lados, em cm?',
        s + ' centímetros', [(p / 2) + ' centímetros', (p - 4) + ' centímetros', (s + 2) + ' centímetros'],
        'Os quatro lados do losango são iguais, logo lado = ' + p + ' ÷ 4 = ' + s + ' centímetros.', { mode: 'fill' });
    },
    function () { // T04 辨認圖形名稱（平行四邊形 / 菱形 / 梯形，SVG）
      var pack = H.pick([
        ['rhombus', 'Losango', 'Trapézio', 'retângulo', 'Quadrado'],
        ['trap', 'Trapézio', 'Paralelogramo', 'Losango', 'Quadrado'],
        ['para', 'Paralelogramo', 'Trapézio', 'Quadrado', 'retângulo']
      ]);
      return H.mkQ(1, 'Observando as características geométricas da figura, qual é o tipo de quadrilátero mais provável?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Pelo número de pares de lados opostos paralelos e pela igualdade dos quatro lados, a figura é um ' + pack[1] + '。',
        { mode: 'mc', svg: H.SVG4.quadFig(pack[0], '') });
    },
    function () { // T05 正方形與菱形的共同點與不同點
      return H.mkQ(1, 'O que têm em «comum» um quadrado e um losango comum?',
        'Ambos têm os quatro lados iguais e dois pares de lados opostos paralelos',
        ['Os quatro ângulos são sempre retos', 'Ambos têm apenas 1 eixo de simetria', 'Ambos têm apenas um par de lados opostos paralelos'],
        'Ambos têm os quatro lados iguais e dois pares de lados opostos paralelos; a diferença é que o quadrado tem sempre quatro ângulos retos, enquanto um losango comum tem dois ângulos obtusos e dois ângulos agudos.', { mode: 'mc' });
    },
    function () { // T06 香港集合包含定義：正方形屬菱形！
      return H.mkQ(1, 'De acordo com a definição escolar de classificação dos quadriláteros, qual das seguintes afirmações está «correta»?',
        'Todos os quadrados são losangos',
        ['Os quadrados não são losangos', 'Todos os losangos são quadrados', 'Todos os paralelogramos são losangos'],
        'O losango define-se como um «quadrilátero com os quatro lados iguais»; como o quadrado tem os quatro lados iguais, todos os quadrados são casos especiais de losango!', { mode: 'mc' });
    },
    function () { // T07 香港集合包含定義：菱形屬平行四邊形！
      return H.mkQ(1, 'Segundo a definição da matemática escolar, a que grande família de quadriláteros pertence o losango?',
        'Paralelogramo', ['retângulo', 'Trapézio', 'Quadrado'],
        'O losango possui a característica de ter «dois pares de lados opostos paralelos», pelo que todos os losangos pertencem à família dos paralelogramos!', { mode: 'mc' });
    },
    function () { // T08 梯形與平行四邊形的區別
      return H.mkQ(1, 'Porque é que o paralelogramo «não pertence» aos trapézios?',
        'Porque o trapézio tem apenas um par de lados opostos paralelos, enquanto o paralelogramo tem dois pares de lados opostos paralelos',
        ['Porque o paralelogramo não tem ângulos retos', 'Porque os quatro lados do trapézio não são iguais', 'Porque os lados opostos do paralelogramo não são iguais'],
        'A matemática escolar adota a definição estrita: o trapézio tem «apenas» um par de lados opostos paralelos; o paralelogramo tem dois pares de lados opostos paralelos, pelo que um conjunto não contém o outro.', { mode: 'mc' });
    },
    function () { // T09 菱形的對角特徵
      return H.mkQ(1, 'Num losango em que nenhum dos quatro ângulos é reto, que tipos de ângulos formam os seus quatro ângulos internos?',
        'Dois ângulos agudos e dois ângulos obtusos (sendo os ângulos opostos iguais)',
        ['Três ângulos agudos e um ângulo obtuso', 'Dois ângulos retos e dois ângulos agudos', 'Todos os quatro são ângulos obtusos'],
        'Num losango comum, os ângulos opostos são iguais e os ângulos adjacentes são suplementares, tendo obrigatoriamente um par de ângulos agudos iguais e um par de ângulos obtusos iguais.', { mode: 'mc' });
    },
    function () { // T10 鷂形（箏形）與菱形的區別
      return H.mkQ(1, 'O papagaio (deltoide) tem dois pares de «lados adjacentes» iguais; qual é a maior diferença entre ele e o losango?',
        'O losango tem os quatro lados todos iguais e lados opostos paralelos; um papagaio comum não tem os quatro lados todos iguais nem lados opostos paralelos',
        ['O papagaio tem dois pares de lados opostos paralelos', 'O losango não tem quaisquer lados iguais', 'O papagaio é sempre um retângulo'],
        'O papagaio tem apenas dois pares de lados adjacentes respetivamente iguais e, em geral, não tem lados opostos paralelos; o losango tem os quatro lados iguais e dois pares de lados opostos paralelos.', { mode: 'mc', svg: H.SVG4.quadFig('kite', '') });
    },
    function () { // T11 菱形對角線垂直特性
      return H.mkQ(1, 'Ao desenhar as duas diagonais de um losango, que propriedade especial têm quando se cruzam?',
        'São perpendiculares entre si e dividem-se ao meio mutuamente', ['Têm obrigatoriamente o mesmo comprimento', 'São paralelas entre si e não se cruzam', 'Nunca se cruzam no centro'],
        'As diagonais do losango são sempre «perpendiculares entre si (90°)» e dividem-se ao meio mutuamente (mas em geral não têm o mesmo comprimento; só no quadrado são iguais).', { mode: 'mc' });
    },
    function () { // T12 選棒砌四邊形（4 支相同長飲管）
      return H.mkQ(1, 'Ligando ponta com ponta 4 palhinhas exatamente do mesmo comprimento, que dois tipos de quadriláteros se podem formar?',
        'Quadrado ou losango', ['Retângulo ou trapézio', 'Paralelogramo comum ou trapézio', 'Trapézio ou papagaio'],
        'Com quatro lados iguais é sempre um losango; se os quatro ângulos forem ajustados para ângulos retos, forma-se um quadrado!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 同時滿足「長方形」和「菱形」條件的圖形（溫氏圖交集！）
      return H.mkQ(2, 'Se um quadrilátero é ao mesmo tempo um «retângulo» e um «losango», que figura é obrigatoriamente?',
        'Quadrado', ['Paralelogramo comum', 'Trapézio', 'Papagaio'],
        'Retângulo (quatro ângulos retos) ∩ Losango (quatro lados iguais) = Quadrado! Esta é uma questão clássica de diagrama de Venn.',
        { mode: 'mc', trap: 'A interseção entre retângulo e losango é o quadrado' });
    },
    function () { // T14 [陷阱] 多項分類（全對才給分）：以下哪些必屬平行四邊形？
      return H.mkQ(2, 'Entre as cinco figuras «quadrado, retângulo, losango, trapézio, papagaio», quais pertencem «obrigatoriamente» aos paralelogramos? (Só pontua se acertar todas)',
        'Quadrado, retângulo, losango',
        ['Apenas quadrado e retângulo', 'Quadrado, retângulo, losango, trapézio', 'Retângulo, losango, papagaio'],
        'O quadrado, o retângulo e o losango têm todos «dois pares de lados opostos paralelos», pelo que todos são paralelogramos; o trapézio tem apenas um par e o papagaio em geral não tem nenhum.',
        { mode: 'mc', trap: 'Inclusão entre conjuntos na classificação dos quadriláteros' });
    },
    function () { // T15 [陷阱] 「四條邊相等的四邊形一定是正方形」辨偽
      return H.mkQ(2, 'Indica se a seguinte afirmação é verdadeira: «Um quadrilátero com os quatro lados do mesmo comprimento é sempre um quadrado.»',
        'Falso, também pode ser um losango comum (sem ângulos retos)',
        ['Verdadeiro, só o quadrado tem os quatro lados iguais', 'Falso, é sempre um trapézio', 'Verdadeiro, com quatro lados iguais os quatro ângulos são sempre retos'],
        'Ter os quatro lados iguais só garante que é um «losango»; tem de ter também «quatro ângulos retos» para ser obrigatoriamente um quadrado!',
        { mode: 'mc', trap: 'Esquecer a condição dos ângulos retos ao identificar um quadrado' });
    },
    function () { // T16 [陷阱] 活動正方形框架推斜後變成甚麼圖形？
      return H.mkQ(2, 'Ao empurrar ligeiramente de lado uma moldura articulada em forma de «quadrado» feita de palhinhas (deixando os ângulos internos de ser 90°), em que tipo de quadrilátero se transforma?',
        'Losango', ['retângulo', 'Trapézio', 'Papagaio'],
        'Depois de inclinar, os quatro lados mantêm o mesmo comprimento e os dois pares de lados opostos continuam paralelos, mas deixa de haver ângulos retos, pelo que se transforma num «losango» (atenção: inclinar um retângulo é que dá um paralelogramo comum!).',
        { mode: 'mc', trap: 'Inclinar um quadrado forma um losango (não um retângulo)' });
    },
    function () { // T17 [陷阱] 兩個完全相同的等邊三角形拼成的四邊形
      return H.mkQ(2, 'Ao juntar dois «triângulos equiláteros» exatamente iguais ao longo de um lado, que figura é obrigatoriamente o quadrilátero grande formado?',
        'Losango', ['Quadrado', 'Trapézio', 'retângulo'],
        'Os 4 lados exteriores têm todos o comprimento do lado do triângulo equilátero (quatro lados iguais) e os ângulos internos são de 60° e 120°, logo é obrigatoriamente um losango!',
        { mode: 'mc', trap: 'Dois triângulos equiláteros juntos formam um losango' });
    },
    function () { // T18 [陷阱] 釘板上只有「一個」直角的四邊形能否是長方形或平行四邊形？
      return H.mkQ(2, 'Se um paralelogramo tiver «um ângulo reto», como serão os seus outros três ângulos?',
        'Os outros três ângulos também serão todos retos (formando um retângulo ou um quadrado)',
        ['Terá apenas um ângulo reto e três ângulos obtusos', 'Terá dois ângulos retos e dois ângulos agudos', 'Não é possível determinar'],
        'Num paralelogramo, os ângulos opostos são iguais e os ângulos adjacentes somam 180°. Basta haver um ângulo de 90° para que os outros três sejam obrigatoriamente de 90°!',
        { mode: 'mc', trap: 'Um paralelogramo com um ângulo de 90° tem todos os ângulos retos' });
    },
    function () { // T19 [高階] 用鐵線由菱形改圍長方形求闊（列式應用題）
      var s = H.ri(9, 15), p = 4 * s, L = s + H.ri(3, 6), W = p / 2 - L;
      return H.mkQ(3, '(Problema) Desmancha-se um arame que formava exatamente um quadrado de lado ' + s + ' cm de um losango é desdobrado para formar um retângulo com ' + L + ' cm de comprimento. Qual é a largura desse retângulo, em cm?',
        W + ' cm', [(p - L) + ' cm', (p - 2 * L) + ' cm', s + ' cm'],
        'Comprimento total do arame = perímetro do losango = ' + s + ' × 4 = ' + p + ' cm; largura do retângulo = ' + p + ' ÷ 2 − ' + L + ' = ' + W + ' cm。',
        { mode: 'word', trap: 'Usar os lados iguais do losango para achar o perímetro e calcular a largura do retângulo' });
    },
    function () { // T20 [高階] 四邊形特徵猜謎（結合對稱軸與包含關係）
      return H.mkQ(3, '(Raciocínio avançado) Adivinha o quadrilátero: ① Tem dois pares de lados paralelos; ② Os seus quatro lados têm o mesmo comprimento; ③ Tem exatamente apenas 2 eixos de simetria. Que quadrilátero é este?',
        'Losango (não quadrado)', ['Quadrado', 'retângulo', 'Trapézio'],
        'O quadrado tem 4 eixos de simetria, logo não cumpre ③; o retângulo não tem os quatro lados iguais, logo não cumpre ②; apenas o losango comum cumpre as três condições!',
        { mode: 'mc', trap: 'Usar o número de eixos de simetria para excluir o quadrado' });
    }
  ];

  // =========================================================================
  // 16. MATH-P4-16-DISSECT：圖形的分割與拼砌（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-16-DISSECT'] = [
    function () { // T01 沿正方形一條對角線剪一刀
      return H.mkQ(1, 'Se cortarmos uma folha de papel quadrada ao longo de uma das suas diagonais, que duas figuras obtemos?',
        'Dois triângulos retângulos isósceles', ['Dois triângulos equiláteros', 'Dois retângulos', 'Dois paralelogramos'],
        'Num quadrado, os lados adjacentes são iguais e formam um ângulo reto, por isso, ao cortar pela diagonal, obtêm-se sempre dois triângulos retângulos isósceles idênticos.', { mode: 'mc' });
    },
    function () { // T02 沿長方形一條對角線剪一刀
      return H.mkQ(1, 'Se cortarmos uma folha de papel retangular (comprimento diferente da largura) com um corte ao longo da diagonal, que duas figuras obtemos?',
        'Dois triângulos retângulos idênticos', ['Dois triângulos retângulos isósceles', 'Dois triângulos equiláteros', 'Dois trapézios'],
        'O retângulo tem ângulos retos, mas o comprimento e a largura são diferentes; por isso, ao cortar pela diagonal obtêm-se dois triângulos retângulos congruentes e não isósceles.', { mode: 'mc' });
    },
    function () { // T03 兩個相同直角三角形最多可拼出哪種圖形
      return H.mkQ(1, 'Ao juntar dois «triângulos retângulos isósceles» idênticos, qual das seguintes figuras 【NÃO é possível】 formar?',
        'Trapézio', ['Quadrado', 'Um triângulo retângulo isósceles grande', 'Paralelogramo'],
        'Juntando as hipotenusas forma-se um quadrado; juntando os catetos pode formar-se um triângulo retângulo isósceles grande ou um paralelogramo, mas com dois não é possível formar um trapézio (que tem apenas um par de lados paralelos).', { mode: 'mc' });
    },
    function () { // T04 平行四邊形剪一刀（垂直於底）拼成長方形
      return H.mkQ(1, 'Se cortarmos um paralelogramo com um corte ao longo da sua «altura», obtemos um triângulo e que outra figura?',
        'Trapézio retângulo', ['Quadrado', 'Losango', 'Triângulo equilátero'],
        'Ao cortar ao longo da altura (sem passar por dois vértices opostos), corta-se um triângulo retângulo de um lado e sobra um trapézio retângulo do outro (se passar exatamente pelo vértice oposto, obtêm-se dois triângulos retângulos).', { mode: 'mc' });
    },
    function () { // T05 正方形沿中線對摺剪開
      return H.mkQ(1, 'Se cortarmos uma folha de papel quadrada pela linha que une os pontos médios de dois lados opostos, em que duas figuras fica dividida?',
        'Dois retângulos idênticos', ['Dois quadrados', 'Dois triângulos', 'Dois losangos'],
        'A largura reduz-se a metade enquanto o comprimento se mantém, obtendo-se sempre dois retângulos idênticos cujo comprimento é o dobro da largura.', { mode: 'mc' });
    },
    function () { // T06 兩個完全相同的梯形必可拼成甚麼？
      return H.mkQ(1, 'Se juntarmos dois «trapézios» idênticos invertendo um deles, que quadrilátero conseguimos formar sempre?',
        'Paralelogramo', ['Quadrado', 'Losango', 'Pentágono'],
        'Juntando dois trapézios congruentes de forma invertida obtém-se sempre um paralelogramo (e se forem trapézios retângulos, pode até formar-se um retângulo).', { mode: 'mc' });
    },
    function () { // T07 正六邊形由中心分割成多少個等邊三角形
      return H.mkQ(1, 'Se dividirmos um «hexágono regular» ligando o centro aos 6 vértices, em quantos triângulos equiláteros idênticos fica dividido?',
        '6 números', ['3 vezes', '4 números', '8'],
        'Um hexágono regular divide-se a partir do centro em 6 triângulos equiláteros congruentes (cada ângulo ao centro mede 360° ÷ 6 = 60°).', { mode: 'mc' });
    },
    function () { // T08 一個正方形最少分成幾個小正方形？
      return H.mkQ(1, 'Para cortar um quadrado grande em vários quadrados pequenos «de tamanho exatamente igual», qual é o número mínimo de quadrados pequenos?',
        '4 números', ['2 moedas', '3 vezes', '6 números'],
        '2 × 2 = 4 quadrados pequenos iguais (com 2 ou 3 não é possível formar um quadrado!).', { mode: 'mc' });
    },
    function () { // T09 兩個相同直角梯形拼成長方形
      return H.mkQ(1, 'Se juntarmos dois «trapézios retângulos» idênticos invertendo um deles e encostando os lados oblíquos, que figura se forma sempre?',
        'Retângulo (ou quadrado)', ['Losango', 'Triângulo', 'Pentágono'],
        'Um trapézio retângulo já tem dois ângulos retos; ao encostar os lados oblíquos, os quatro ângulos ficam retos, formando sempre um retângulo (ou um quadrado num caso especial).', { mode: 'mc' });
    },
    function () { // T10 菱形沿兩條對角線剪開
      return H.mkQ(1, 'Se cortarmos um losango ao longo das «duas diagonais», quantos triângulos obtemos e de que tipo?',
        '4 triângulos retângulos idênticos', ['4 triângulos equiláteros', '2 triângulos isósceles', '4 triângulos obtusângulos'],
        'As diagonais do losango são perpendiculares entre si e bissetam-se, por isso ao cortar obtêm-se sempre 4 triângulos retângulos congruentes!', { mode: 'mc' });
    },
    function () { // T11 三角形剪一刀平行於底邊
      return H.mkQ(1, 'Se cortarmos um triângulo com um corte reto paralelo à base, ele divide-se num triângulo pequeno e em que outra figura?',
        'Trapézio', ['Paralelogramo', 'retângulo', 'Losango'],
        'Como a linha de corte é paralela à base, o quadrilátero de baixo tem apenas um par de lados paralelos, logo é um trapézio!', { mode: 'mc' });
    },
    function () { // T12 七巧板組成（基本認知）
      return H.mkQ(1, 'Que figuras planas fazem parte de um conjunto tradicional chinês de «tangram»?',
        '5 triângulos retângulos isósceles, 1 quadrado e 1 paralelogramo',
        ['4 triângulos, 2 quadrados e 1 trapézio', '5 triângulos equiláteros, 1 retângulo e 1 losango', '6 triângulos e 1 quadrado'],
        'O tangram tem 7 peças ao todo: 2 triângulos retângulos isósceles grandes, 1 médio e 2 pequenos + 1 quadrado + 1 paralelogramo.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 三角形剪去一個角，餘下可能是甚麼多邊形？
      return H.mkQ(2, 'Se «cortarmos um canto» em linha reta de uma folha triangular, quantos lados terá no máximo o pedaço restante (que polígono é)?',
        'Quadrilátero (4 lados)', ['Triângulo (3 lados)', 'Pentágono (5 lados)', 'Hexágono (6 lados)'],
        'Ao cortar um canto, 1 vértice original transforma-se em 2 novos vértices, por isso 3 lados passam a 4 lados (quadrilátero); se o corte passar pelo vértice oposto, continua a ser um triângulo.',
        { mode: 'mc', trap: 'Cortar um canto acrescenta um lado em vez de diminuir' });
    },
    function () { // T14 [陷阱] 長方形剪去一個角，餘下可能是幾邊形？（3／4／5 邊！）
      return H.mkQ(2, 'Se fizermos «um corte reto» numa folha retangular para retirar um dos seus cantos, em quantos lados pode ficar no máximo a parte restante?',
        'Pentágono', ['Triângulo', 'Quadrilátero', 'Hexágono'],
        'Cortando um canto pelo meio dos lados adjacentes, dos 4 cantos tira-se 1 e ganham-se 2 = 5 cantos (pentágono)! Conforme o corte, pode obter-se um triângulo, um quadrilátero ou um pentágono.',
        { mode: 'mc', trap: 'Um corte num retângulo origina no máximo um pentágono' });
    },
    function () { // T15 [陷阱] 最少用多少個相同的等邊三角形可拼成一個梯形？
      return H.mkQ(2, 'Qual é o número mínimo de «triângulos equiláteros» idênticos necessários para formar um 【trapézio】 sem sobreposição?',
        '3 vezes', ['2 moedas', '4 números', '6 números'],
        'Com 2 triângulos equiláteros forma-se um «losango» (dois pares de lados paralelos); são necessários 3 (colocados normal, invertido e normal lado a lado) para formar um trapézio isósceles com apenas um par de lados paralelos!',
        { mode: 'mc', trap: 'Com 2 forma-se um losango e não um trapézio; são precisos 3' });
    },
    function () { // T16 [陷阱] 兩個相同長方形拼成正方形的長闊條件
      var w = H.ri(4, 9);
      return H.mkQ(2, 'Para juntar dois retângulos idênticos e formar um quadrado, se a largura de cada retângulo for ' + w + ' cm, qual deve ser o comprimento de cada retângulo, em cm?',
        (2 * w) + ' cm', [w + ' cm', (4 * w) + ' cm', (w + 2) + ' cm'],
        'Ao colocar as duas larguras lado a lado, formam o lado do novo quadrado (2 × ' + w + ' = ' + (2 * w) + ' cm), logo o comprimento original tem de ser exatamente o dobro da largura!',
        { mode: 'fill', trap: 'Para dois retângulos formarem um quadrado, o comprimento tem de ser = 2 × largura' });
    },
    function () { // T17 [陷阱] 連續剪出最大正方形（輾轉分割！）
      var L = 18, W = 12; // 剪 12x12 -> 餘 12x6 -> 再剪 2 個 6x6！共 3 個正方形
      return H.mkQ(2, 'Há uma folha retangular com 18 cm de comprimento e 12 cm de largura. De cada vez, corta-se o «maior quadrado possível» do papel restante até gastar toda a folha. Quantos quadrados se podem cortar ao todo?',
        '3 vezes', ['2 moedas', '4 números', '6 números'],
        'Na 1.ª vez corta-se 1 quadrado de 12×12 (sobra 12×6); na 2.ª e 3.ª vezes corta-se o pedaço de 12×6 em 2 quadrados de 6×6, num total de 1 + 2 = 3 quadrados!',
        { mode: 'fill', trap: 'Acompanhar passo a passo o corte consecutivo do maior quadrado' });
    },
    function () { // T18 [陷阱] 任何四邊形沿一條對角線剪開必得兩個甚麼？
      return H.mkQ(2, 'Se cortarmos um trapézio de «forma arbitrária» ao longo de uma diagonal, ele divide-se sempre em que duas figuras?',
        'Dois triângulos (geralmente com áreas diferentes)', ['Dois triângulos idênticos', 'Um triângulo e um paralelogramo', 'Dois trapézios pequenos'],
        'Como as bases superior e inferior do trapézio têm comprimentos diferentes, os dois triângulos formados pela diagonal têm a mesma altura mas bases diferentes, logo são dois triângulos de áreas diferentes!',
        { mode: 'mc', trap: 'Pensar erradamente que a diagonal do trapézio o divide em dois triângulos congruentes' });
    },
    function () { // T19 [高階] 用 4 個相同直角三角形拼大正方形（趙爽弦圖留空小正方形）
      var a = 8, b = 6; // 大正方形外邊由？改用經典：4 個長 10 闊 4 長方形圍成回字大正方形！
      var L = H.ri(9, 13), W = H.ri(3, 5);
      var bigS = L + W, holeS = L - W, holeA = holeS * holeS;
      return H.mkQ(3, '(Desafio) Usando 4 retângulos idênticos (cada um com comprimento ' + L + ' cm de comprimento e ' + W + ' cm) encaixados ponta a ponta em forma de cata-vento, forma-se um quadrado grande de lado (' + L + ' + ' + W + ') cm, deixando exatamente um quadrado pequeno vazio no centro. Qual é a área desse quadrado pequeno, em cm²?',
        holeA + ' cm²', [(W * W) + ' cm²', (L * L) + ' cm²', (bigS * bigS - 4 * L * W + 10) + ' cm²'],
        'Lado do quadrado pequeno central = comprimento − largura = ' + L + ' − ' + W + ' = ' + holeS + ' cm, área = ' + holeS + ' × ' + holeS + ' = ' + holeA + ' cm² (também se pode usar ' + bigS + '² − 4×' + L + '×' + W + ' para verificar).',
        { mode: 'word', trap: 'No encaixe em cata-vento, o lado do quadrado vazio central é o comprimento menos a largura' });
    },
    function () { // T20 [高階] 拼出全部不重複長方形並求最小周界（面積 24 cm²）
      return H.mkQ(3, '(Desafio) Com 12 quadrados pequenos de 1 cm de lado formamos um retângulo grande completo (usando todos). Qual das disposições dá o «menor perímetro»? Qual é esse perímetro mínimo, em cm?',
        '3 cm × 4 cm, perímetro 14 cm', ['2 cm × 6 cm, perímetro 16 cm', '1 cm × 12 cm, perímetro 26 cm', '3 cm × 4 cm, perímetro 12 cm'],
        '12 = 1×12 (perímetro 26) = 2×6 (perímetro 16) = 3×4 (perímetro 14); quanto mais próxima a forma estiver de um quadrado, menor é o perímetro!',
        { mode: 'mc', trap: 'Com a mesma área, quanto mais próximos forem o comprimento e a largura, menor é o perímetro' });
    }
  ];

  // =========================================================================
  // 17. MATH-P4-17-SYMMETRY：對稱圖形與對稱軸數量（20 種題型，附純輪廓 SVG！）
  // =========================================================================
  B.P4['MATH-P4-17-SYMMETRY'] = [
    function () { // T01 正方形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Observa o quadrado na imagem. Quantos eixos de simetria tem ao todo?',
        '4', ['2', '1', '8 eixos'],
        'O quadrado tem eixos horizontal, vertical e duas diagonais, num total de 4 eixos de simetria.',
        { mode: 'mc', svg: H.SVG4.symShape('square') });
    },
    function () { // T02 長方形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Observa o retângulo na imagem (comprimento diferente da largura). Quantos eixos de simetria tem ao todo?',
        '2', ['4', '1', '0 lados'],
        'O retângulo tem apenas 2 eixos de simetria (as linhas médias horizontal e vertical; ao dobrar pela diagonal, os lados não coincidem!).',
        { mode: 'mc', svg: H.SVG4.symShape('rect') });
    },
    function () { // T03 等邊三角形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Observa o triângulo equilátero na imagem. Quantos eixos de simetria tem ao todo?',
        '3 lados', ['1', '2', '6 eixos'],
        'As três alturas do triângulo equilátero são eixos de simetria, logo tem 3 eixos.',
        { mode: 'mc', svg: H.SVG4.symShape('equiTri') });
    },
    function () { // T04 一般等腰三角形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Observa o triângulo isósceles comum (não equilátero) na imagem. Quantos eixos de simetria tem ao todo?',
        '1', ['2', '3 lados', '0 lados'],
        'Apenas a reta que passa pelo vértice principal e é perpendicular ao ponto médio da base é eixo de simetria (1 eixo).',
        { mode: 'mc', svg: H.SVG4.symShape('isoTri') });
    },
    function () { // T05 菱形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Observa o losango comum (não quadrado) na imagem. Quantos eixos de simetria tem ao todo?',
        '2', ['4', '1', '0 lados'],
        'As 2 diagonais do losango são os seus 2 eixos de simetria.',
        { mode: 'mc', svg: H.SVG4.symShape('rhombus') });
    },
    function () { // T06 正五邊形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Observa o pentágono regular na imagem. Quantos eixos de simetria tem ao todo?',
        '5 eixos', ['1', '2', '10 eixos'],
        'Um polígono regular de n lados tem sempre n eixos de simetria, logo um pentágono regular tem 5 eixos.',
        { mode: 'mc', svg: H.SVG4.symShape('regPent') });
    },
    function () { // T07 正六邊形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Observa o hexágono regular na imagem. Quantos eixos de simetria tem ao todo?',
        '6 eixos', ['3 lados', '2', '12 eixos'],
        'O hexágono regular tem 3 retas que unem vértices opostos + 3 retas que unem pontos médios de lados opostos = 6 eixos de simetria.',
        { mode: 'mc', svg: H.SVG4.symShape('regHex') });
    },
    function () { // T08 圓形的對稱軸數量
      return H.mkQ(1, 'Quantos eixos de simetria tem um círculo ao todo?',
        'Infinitos', ['1', '2', '4'],
        'Qualquer reta que passe pelo centro do círculo (contendo um diâmetro) é um eixo de simetria, por isso há infinitos eixos!', { mode: 'mc' });
    },
    function () { // T09 大寫英文字母軸對稱判別
      var good = H.pick(['A', 'M', 'T', 'U', 'V', 'W', 'Y']);
      return H.mkQ(1, 'Qual das seguintes letras maiúsculas é uma «figura com simetria axial»? (Considerando a fonte de imprensa padrão)',
        good, ['F', 'N', 'Z'],
        'A letra ' + good + ' coincide perfeitamente ao dobrar pela linha vertical central; F, N e Z não têm eixo de simetria (N e Z só têm simetria rotacional).', { mode: 'mc' });
    },
    function () { // T10 漢字軸對稱判別
      var good = H.pick(['中', '田', '木', '王', 'dias', '大', 'Dom']);
      return H.mkQ(1, 'Qual dos seguintes caracteres chineses (em tipografia simétrica) tem simetria axial?',
        good, ['水', '心', '少'],
        '"' + good + '" coincide perfeitamente à esquerda e à direita ao dobrar pela linha vertical central, tendo simetria axial.', { mode: 'mc' });
    },
    function () { // T11 半圓形的對稱軸數量
      return H.mkQ(1, 'Quantos eixos de simetria tem um «semicírculo» ao todo?',
        '1', ['2', '0 lados', 'Infinitos'],
        'Apenas a linha média perpendicular ao diâmetro que passa pelo ponto médio é eixo de simetria do semicírculo (não confundir com o círculo, que tem infinitos!).', { mode: 'mc' });
    },
    function () { // T12 等腰梯形的對稱軸數量
      return H.mkQ(1, 'Quantos eixos de simetria tem um «trapézio isósceles» ao todo?',
        '1', ['2', '0 lados', '4'],
        'O trapézio isósceles tem apenas 1 eixo de simetria vertical, que liga o ponto médio da base superior ao ponto médio da base inferior.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 一般平行四邊形不是軸對稱圖形！（頭號香港必考大伏！附 SVG）
      return H.mkQ(2, 'Observa o paralelogramo comum na imagem (lados não todos iguais e sem ângulos retos). Quantos eixos de simetria tem ao todo? (Armadilha muito frequente!)',
        '0 eixos (não é uma figura com simetria axial)', ['2', '1', '4'],
        'Um paralelogramo comum não coincide consigo mesmo ao dobrar por nenhuma reta! Tem 0 eixos de simetria (não confundir com simetria rotacional nem com o retângulo!).',
        { mode: 'mc', svg: H.SVG4.symShape('para'), trap: 'Pensar erradamente que o paralelogramo tem 2 eixos de simetria' });
    },
    function () { // T14 [陷阱] 長方形的對角線是不是對稱軸？
      return H.mkQ(2, 'O Lucas disse: «A diagonal do retângulo divide-o em dois triângulos iguais, por isso a diagonal também é um eixo de simetria do retângulo.» A afirmação dele está correta?',
        'Incorreta, pois ao dobrar pela diagonal os dois triângulos não coincidem perfeitamente',
        ['Correta, porque os dois lados têm a mesma área', 'Correta, o retângulo tem 4 eixos de simetria ao todo', 'Incorreta, o retângulo tem apenas 1 eixo de simetria'],
        'Ter a mesma área não significa coincidir ao dobrar! Ao dobrar um retângulo pela diagonal, os vértices ficam desalinhados, pelo que a diagonal «não é» um eixo de simetria (só no quadrado é que é).',
        { mode: 'mc', trap: 'Confundir a diagonal do retângulo com um eixo de simetria' });
    },
    function () { // T15 [陷阱] 哪些字母同時有「2 條」對稱軸（橫＋直）？
      var good = H.pick(['H', 'I', 'O', 'X']);
      return H.mkQ(2, 'Entre as letras maiúsculas de imprensa abaixo, qual delas tem simultaneamente «2 eixos» de simetria (horizontal e vertical)?',
        good, ['A', 'E', 'S'],
        'A letra ' + good + ' coincide perfeitamente ao dobrar na vertical e na horizontal (2 eixos de simetria); A e E têm apenas 1, e S tem 0!',
        { mode: 'mc', trap: 'Confundir S/N/Z como tendo simetria axial' });
    },
    function () { // T16 [陷阱] 鏡子／對摺剪紙還原圖形
      return H.mkQ(2, 'Depois de dobrar uma folha quadrada «1 vez ao meio», recorta-se um semicírculo junto à dobra e abre-se totalmente a folha. Que forma terá o buraco no centro?',
        'Círculo', ['Semicírculo', 'Quadrado', 'Triângulo'],
        'Ao abrir após 1 dobra, os dois semicírculos juntam-se simetricamente ao longo da dobra, formando um círculo completo!',
        { mode: 'mc', trap: 'Reconstruir simetria ao desdobrar papel recortado' });
    },
    function () { // T17 [陷阱] 四邊形依對稱軸數目由多至少排序（全對才給分）
      return H.mkQ(2, 'Ordena «paralelogramo comum, quadrado, trapézio isósceles, retângulo» pelo número de eixos de simetria, do [maior para o menor] (só pontua se acertares tudo):',
        'Quadrado > Retângulo > Trapézio isósceles > Paralelogramo comum',
        ['Quadrado > Retângulo > Paralelogramo comum > Trapézio isósceles',
         'Quadrado > Trapézio isósceles > Retângulo > Paralelogramo comum',
         'Retângulo > Quadrado > Trapézio isósceles > Paralelogramo comum'],
        'Número de eixos de simetria: quadrado (4) > retângulo (2) > trapézio isósceles (1) > paralelogramo comum (0).',
        { mode: 'mc', trap: 'Ordenação de eixos de simetria em quadriláteros (paralelogramo = 0)' });
    },
    function () { // T18 [陷阱] 軸對稱性質：對應點到對稱軸距離相等
      var d = H.ri(3, 9);
      return H.mkQ(2, 'Numa figura com simetria axial, os pontos A e B são simétricos. Se a distância perpendicular do ponto A ao eixo de simetria for ' + d + ' cm, qual é a distância entre o ponto A e o ponto B, em cm?',
        (2 * d) + ' cm', [d + ' cm', (d / 2) + ' cm', (d + 2) + ' cm'],
        'Os dois pontos simétricos estão em lados opostos do eixo à mesma distância, logo a distância AB = ' + d + ' + ' + d + ' = ' + (2 * d) + ' cm!',
        { mode: 'fill', trap: 'Distância entre pontos simétricos é o dobro da distância ao eixo' });
    },
    function () { // T19 [高階] 對摺兩次剪洞（展開有幾個洞？）
      return H.mkQ(3, '(Desafio) Dobra uma folha quadrada primeiro ao meio na horizontal e depois na vertical (duas dobras no total) e corta um pequeno triângulo no «canto sem dobras». Ao abrir totalmente a folha, o que acontece?',
        'Falta um pequeno triângulo em cada um dos quatro cantos exteriores (fica um octógono)',
        ['Aparece um buraco em forma de losango mesmo no centro', 'Apenas a dois cantos falta um triângulo', 'Aparecem quatro pequenos buracos no centro'],
        'O canto sem dobras corresponde aos «quatro cantos exteriores» do quadrado aberto, pelo que os quatro cantos são cortados; só se cortares no «cruzamento das duas dobras (canto central)» é que se forma um losango no centro!',
        { mode: 'mc', trap: 'Duas dobras: cortar canto exterior vs. canto central' });
    },
    function () { // T20 [高階] 軸對稱圖形周界推算（只給一半邊長，列式應用題）
      var top = H.ri(6, 10), side = H.ri(8, 12), bot = H.ri(10, 14);
      // 沿垂直對稱軸畫出左半邊（不含對稱軸線本身）：上橫 top/2、左斜 side、下橫 bot/2 -> 完整周界 = top + bot + 2*side
      var halfPerimEdge = top + side + bot; // 左半邊外圍三段（假設 top, bot 是半邊長）
      var fullP = 2 * halfPerimEdge;
      return H.mkQ(3, '(Problema) Um hexágono com simetria axial é dividido ao meio por um eixo de simetria vertical. Os três lados exteriores da metade esquerda (sem contar com o próprio eixo) medem ' + top + ' cm, ' + side + ' cm e ' + bot + ' cm. Qual é o perímetro de toda a figura simétrica completa, em cm?',
        fullP + ' cm', [halfPerimEdge + ' cm', (fullP + 2 * side) + ' cm', (halfPerimEdge + side) + ' cm'],
        'As metades esquerda e direita são simétricas, logo o contorno exterior da direita é igual ao da esquerda: (' + top + ' + ' + side + ' + ' + bot + ') × 2 = ' + halfPerimEdge + ' × 2 = ' + fullP + ' cm。',
        { mode: 'word', trap: 'O eixo de simetria é interior e não conta para o perímetro' });
    }
  ];

  // =========================================================================
  // 18. MATH-P4-18-BAR2：棒形圖（二）：一格代表 10/50/100 與四捨五入（20 種題型）
  // =========================================================================
  function genBigBar(step) {
    var cats = H.pickN(['Livro de histórias', 'Banda desenhada', 'Livros de ciências', 'Enciclopédias', 'Livros de História'], 4);
    var mults = H.shuffle([2, 3, 4, 5]);
    var vals = mults.map(function (m) { return m * step; });
    var yMax = step * 6;
    return { cats: cats, vals: vals, yMax: yMax, step: step, svg: H.SVG4.barBig(cats, vals, yMax, step, 'N.º de livros') };
  }

  B.P4['MATH-P4-18-BAR2'] = [
    function () { // T01 讀取一格代表 10 的棒形圖數值（SVG）
      var b = genBigBar(10), idx = H.ri(0, 3);
      return H.mkQ(1, 'De acordo com o gráfico de barras ao lado, quantos livros da categoria "' + b.cats[idx] + '" tem a biblioteca?',
        b.vals[idx] + ' livros', [(b.vals[idx] / 10) + ' livros', (b.vals[idx] + 10) + ' livros', (b.vals[idx] - 10) + ' livros'],
        'Cada divisão do eixo vertical representa 10 livros, ' + b.cats[idx] + ' ocupa ' + (b.vals[idx] / 10) + ' divisões = ' + b.vals[idx] + ' livros.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T02 讀取一格代表 50 的棒形圖數值（SVG）
      var b = genBigBar(50), idx = H.ri(0, 3);
      return H.mkQ(1, 'De acordo com o gráfico de barras, onde cada divisão do eixo vertical representa 50 livros, quantos livros há de "' + b.cats[idx] + '"?',
        b.vals[idx] + ' livros', [(b.vals[idx] / 50) + ' livros', (b.vals[idx] + 50) + ' livros', (b.vals[idx] / 5) + ' livros'],
        b.cats[idx] + ' Alinhado no eixo vertical com ' + b.vals[idx] + ' livros.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T03 讀取一格代表 100 的棒形圖數值（SVG）
      var b = genBigBar(100), idx = H.ri(0, 3);
      return H.mkQ(1, 'De acordo com o gráfico de barras ao lado, quantos livros há de "' + b.cats[idx] + '"?',
        b.vals[idx] + ' livros', [(b.vals[idx] / 100) + ' livros', (b.vals[idx] / 10) + ' livros', (b.vals[idx] + 100) + ' livros'],
        'Cada divisão do eixo vertical representa 100 livros, logo são ' + b.vals[idx] + ' livros.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T04 判斷縱軸每 1 格代表多少（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      return H.mkQ(1, 'Observa o gráfico de barras ao lado. Quantos livros representa cada «1 divisão grande» do eixo vertical?',
        step + ' livros', [(step * 2) + ' livros', (step / 2) + ' livros', (step * 5) + ' livros'],
        'Vendo o eixo vertical de 0 até à primeira linha da escala, o valor é ' + step + ', logo cada divisão representa ' + step + ' livros.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T05 找出最多與最少之差（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      var mx = Math.max.apply(null, b.vals), mn = Math.min.apply(null, b.vals), diff = mx - mn;
      return H.mkQ(1, 'De acordo com o gráfico, qual é a diferença entre o tipo de livro com [mais] exemplares e o com [menos] exemplares?',
        diff + ' livros', [(mx + mn) + ' livros', mx + ' livros', (diff / step) + ' livros'],
        'Maior quantidade ' + mx + ' livros - menor quantidade ' + mn + ' livros = ' + diff + ' livros.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T06 計算四種圖書總數（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      var sum = b.vals.reduce(function (a, c) { return a + c; }, 0);
      return H.mkQ(1, 'De acordo com o gráfico, quantos livros há [no total] entre estes quatro tipos?',
        sum + ' livros', [(sum - b.vals[0]) + ' livros', (sum + step) + ' livros', (sum / step) + ' livros'],
        'Total = ' + b.vals.join(' + ') + ' = ' + sum + ' livros.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T07 四捨五入至十位（為一格代表 10 作歸納）
      var n = H.pick([124, 136, 247, 353, 468, 572]);
      var ans = Math.round(n / 10) * 10;
      return H.mkQ(1, 'Antes de fazer um gráfico de barras em que «cada divisão vale 10», arredonda o dado "' + n + '" às [dezenas]. Qual é o resultado?',
        String(ans), [String(ans + 10), String(ans - 10), String(Math.round(n / 100) * 100)],
        'Observa o algarismo das unidades para arredondar às dezenas: ' + n + ' ≈ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 四捨五入至百位（為一格代表 100 作歸納）
      var n = H.pick([348, 352, 629, 764, 845, 951]);
      var ans = Math.round(n / 100) * 100;
      return H.mkQ(1, 'Antes de fazer um gráfico de barras em que «cada divisão vale 100», arredonda o dado "' + n + '" às [centenas]. Qual é o resultado?',
        String(ans), [String(ans === Math.floor(n / 100) * 100 ? ans + 100 : ans - 100), String(Math.round(n / 10) * 10), String(ans + 200)],
        'Observa o algarismo das dezenas (5 ou mais arredonda para cima; menos de 5 para baixo): ' + n + ' ≈ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 某數據佔多少格（一格代表 50 或 100）
      var step = H.pick([50, 100]), grids = H.ri(4, 9), val = step * grids;
      return H.mkQ(1, 'Num gráfico de barras em que «cada divisão representa ' + step + ' pessoas», para representar ' + val + ' pessoas, quantos quadrados de altura deve ter a barra?',
        grids + ' unidades', [(grids * 2) + ' unidades', (grids + 1) + ' unidades', (val / 10) + ' unidades'],
        val + ' ÷ ' + step + ' = ' + grids + ' unidades.', { mode: 'fill' });
    },
    function () { // T10 兩指定類別合共（SVG）
      var b = genBigBar(50);
      var sum = b.vals[0] + b.vals[2];
      return H.mkQ(1, 'De acordo com o gráfico, quantos livros há ao todo de "' + b.cats[0] + '" e "' + b.cats[2] + '"?',
        sum + ' livros', [Math.abs(b.vals[0] - b.vals[2]) + ' livros', (sum + 50) + ' livros', (b.vals[1] + b.vals[3]) + ' livros'],
        b.vals[0] + ' + ' + b.vals[2] + ' = ' + sum + ' livros.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T11 選擇合適的縱軸單位（一格代表 10 / 50 / 100）
      return H.mkQ(1, 'Se os quatro dados forem 280, 420, 590 e 710, e o eixo vertical do gráfico tiver apenas 8 divisões de altura, qual é a escala mais adequada?',
        '1 divisão representa 100', ['1 divisão representa 10', '1 divisão representa 20', '1 divisão representa 50'],
        'O maior valor é 710, logo 8 divisões têm de alcançar pelo menos 800: 8 × 100 = 800 (com 50 por divisão só chegaria a 400, não chegava!).', { mode: 'mc' });
    },
    function () { // T12 棒形圖倍數比較（甲是乙的幾倍，SVG）
      var cats = ['segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira'];
      var vals = [100, 300, 200, 400];
      return H.mkQ(1, 'De acordo com o gráfico de barras de visitantes, o número de visitantes na quinta-feira é quantas vezes o de segunda-feira?',
        '4 vezes', ['3 vezes', '2 vezes', '300 vezes'],
        'Quinta-feira 400 pessoas ÷ segunda-feira 100 pessoas = 4 vezes.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 500, 100, 'Número de pessoas') });
    },
    function () { // T13 [陷阱] 半格讀數（一格代表 50 → 半格 ＝ 25；一格代表 100 → 半格 ＝ 50！SVG）
      var cats = ['Maçã', 'Laranja', 'Pera', 'Uvas'];
      var vals = [150, 250, 200, 350];
      var idx = H.pick([0, 1, 3]);
      return H.mkQ(2, 'De acordo com o gráfico (cada divisão grande vertical representa 100 unidades), a barra de "' + cats[idx] + '" fica exatamente a meio entre duas linhas horizontais (meia divisão). Quantas unidades representa?',
        vals[idx] + ' maçãs', [(vals[idx] - 45) + ' maçãs', (vals[idx] + 50) + ' maçãs', (vals[idx] - 50) + ' maçãs'],
        'Cada divisão representa 100 unidades, logo «meia divisão» representa 50 unidades (não 5!), ' + cats[idx] + ' é em que dia do ' + vals[idx] + ' maçãs.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 400, 100, 'Quantidade'), trap: 'Ler meia divisão numa escala grande como 5 ou 0.5' });
    },
    function () { // T14 [陷阱] 湊整至最接近的五十（一格代表 50 之四捨五入！）
      var pack = H.pick([
        [178, '200', '150', '180', '100'],
        [223, '200', '250', '220', '300'],
        [336, '350', '300', '340', '400'],
        [462, '450', '500', '460', '400']
      ]);
      return H.mkQ(2, 'Ao construir um gráfico de barras onde «cada divisão vale 50», arredonda o dado "' + pack[0] + '" para o múltiplo de [cinquenta] mais próximo. Que valor deve ser desenhado?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Compara a distância de ' + pack[0] + ' aos dois múltiplos de 50 vizinhos; o mais próximo é ' + pack[1] + '。',
        { mode: 'mc', trap: 'Arredondar ao múltiplo de cinquenta (não às dezenas/centenas)' });
    },
    function () { // T15 [陷阱] 四捨五入「連續進位」陷阱（如 296 取十位 ＝ 300！）
      var n = H.pick([296, 398, 495, 597]);
      var ans = Math.round(n / 10) * 10;
      return H.mkQ(2, 'Arredonda o dado "' + n + '" às [dezenas]. Qual é o resultado? (Atenção aos transportes seguidos!)',
        String(ans), [String(ans - 10), String(ans - 100), String(ans + 10)],
        'Como o algarismo das unidades é ≥ 5, soma-se 1 às dezenas; 9 + 1 = 10 passa 1 às centenas, obtendo ' + ans + '!',
        { mode: 'fill', trap: 'Arredondamento com transporte sucessivo no 9' });
    },
    function () { // T16 [陷阱] 橫向棒形圖／縱軸數值問「佔總數幾分之幾（約至最簡）」（SVG）
      var cats = ['Miniautocarro', 'Autocarro', 'Metro', 'A pé'];
      var vals = [50, 150, 200, 100]; // 總數 = 500
      return H.mkQ(2, 'O gráfico de barras mostra o meio de transporte dos alunos para a escola. Que fração do total de alunos inquiridos vai de «metro»? (Simplifica para fração irredutível)',
        '2/5', ['1/2', '3/10', '2/3'],
        'Total = 50 + 150 + 200 + 100 = 500 alunos; metro são 200 alunos, ou seja, 200/500 = 2/5.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 250, 50, 'Número de pessoas'), trap: 'Esquecer de calcular o total antes de simplificar' });
    },
    function () { // T17 [陷阱] 已知四項總數與圖中三項，反推漏畫的第四項（SVG）
      var cats = ['Turma A', 'Turma B', 'Turma C'];
      var v = [H.pick([100, 150]), H.pick([200, 250]), H.pick([150, 200])];
      var dVal = H.pick([100, 150, 200]);
      var tot = v[0] + v[1] + v[2] + dVal;
      return H.mkQ(2, 'O gráfico mostra os donativos das turmas A, B e C do 4.º ano. Sabendo que as quatro turmas A, B, C e D angariaram no total ' + tot + ' euros, quantos euros angariou a turma D, que falta no gráfico?',
        dVal + ' $', [(tot - v[0] - v[1]) + ' $', (dVal + 50) + ' $', (v[0] + v[1] + v[2]) + ' $'],
        'Total das turmas A, B e C = ' + v.join(' + ') + ' = ' + (v[0] + v[1] + v[2]) + ' euros; Turma D = ' + tot + ' − ' + (v[0] + v[1] + v[2]) + ' = ' + dVal + ' euros.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, v, 300, 50, 'Valor (euros)'), trap: 'Calcular o valor da barra em falta' });
    },
    function () { // T18 [陷阱] 問「少於某數的項目合共多少」（條件篩選，SVG）
      var cats = ['Janeiro', 'Fevereiro', 'Março', 'Abril'];
      var vals = [150, 300, 200, 350];
      return H.mkQ(2, 'De acordo com o gráfico, quantas unidades foram vendidas no total nos meses com vendas [inferiores a 250 unidades]?',
        '350 unidades', ['650 unidades', '1000 unidades', '200 unidades'],
        'Inferiores a 250 unidades são janeiro (150) e março (200), num total de 150 + 200 = 350 unidades.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 400, 100, 'Unidades'), trap: 'Somar apenas os meses que cumprem a condição' });
    },
    function () { // T19 [高階] 棒形圖結合單價求總營業額（列式應用題，SVG）
      var cats = ['Chocolate', 'Morango', 'Matcha', 'Baunilha'];
      var vals = [200, 150, 100, 250]; // 總數 700
      var price = H.pick([8, 12, 15]), tot = 700 * price;
      return H.mkQ(3, '(Problema com expressão) O gráfico mostra quantos copos de quatro sabores de gelado uma gelataria vendeu numa semana. Cada copo custa ' + price + ' euros. Quanto recebeu a gelataria no total pelos gelados vendidos esta semana?',
        tot.toLocaleString('en-US') + ' $',
        [(250 * price).toLocaleString('en-US') + ' $', (700 + price) + ' $', ((700 - 100) * price).toLocaleString('en-US') + ' $'],
        'Total de copos = 200 + 150 + 100 + 250 = 700 copos; receita total = 700 × ' + price + ' = ' + tot.toLocaleString('en-US') + ' euros.',
        { mode: 'word', svg: H.SVG4.barBig(cats, vals, 300, 50, 'N.º de copos'), trap: 'Ler gráfico de números grandes e multiplicar pelo preço unitário' });
    },
    function () { // T20 [高階] 四捨五入誤差分析（原數可能的最大與最小值）
      var r = H.pick([300, 400, 500, 600]);
      var maxOrig = r + 49, minOrig = r - 50;
      return H.mkQ(3, '(Desafio) O número de visitantes de uma escola foi arredondado às [centenas] e representado no gráfico de barras como ' + r + ' pessoas. Qual pode ser o número real «máximo» e «mínimo» de visitantes?',
        'Maior quantidade ' + maxOrig + ' pessoas, mínimo ' + minOrig + ' pessoas',
        ['Maior quantidade ' + (r + 50) + ' pessoas, mínimo ' + (r - 50) + ' pessoas',
         'Maior quantidade ' + (r + 40) + ' pessoas, mínimo ' + (r - 40) + ' pessoas',
         'Maior quantidade ' + (r + 49) + ' pessoas, mínimo ' + (r - 49) + ' pessoas'],
        'Ao arredondar às centenas olha-se para as dezenas: o mínimo é ' + minOrig + ' (o 5 nas dezenas arredonda para ' + r + '); o máximo é ' + maxOrig + ' (o 4 nas dezenas arredonda para ' + r + ', não ' + (r + 50) + '!)。',
        { mode: 'mc', trap: 'Determinar limites a partir do arredondamento (+49 / -50)' });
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
  B["P4"] = B["P4"] || {};
  var ADDON = {"MATH-P4-01-MUL2D":[[1,"64 × 48 = ?","3072",[],"64 × 8 = 512; 64 × 40 = 2560; 512 + 2560 = 3072. | Critério de Correção: Atribuir cotação pela resposta correta.","fill","Multiplicação de 2 algarismos por 2 algarismos com transporte",null],[1,"70 × 136 = ?","9520",[],"Primeiro calcula-se 7 × 136 = 952 e depois acrescenta-se um 0 para obter 9520. | Critério de Correção: Omitir o 0 final vale 0 pontos.","fill","Multiplicação de um número de 3 algarismos por um múltiplo de 10 (zero final)",null],[2,"Usa um método de cálculo rápido na multiplicação para preencher os espaços: 32 × 125 = ( ___ ) × ( 8 × 125 ) = ______","4, 4000",[],"Decompõe-se 32 em 4 × 8, calcula-se primeiro 8 × 125 = 1000 e depois multiplica-se por 4 para obter 4000. | Critério de Correção: 1 ponto por cada espaço.","fill","Propriedade associativa da multiplicação (formar 1000)",null],[1,"O Chi Chung poupa $45 todos os meses. Ele usa todas as suas poupanças de um ano para comprar um carro telecomandado. Quanto custa o carro telecomandado?","$540",[],"Um ano tem 12 meses.\nCusto do carro telecomandado: 45 × 12 = 540 (dólares)\nResposta: O carro telecomandado custa $540. | Critério de Correção: É necessária a expressão numérica horizontal, a resposta e a frase conclusiva.","word","Quantidade oculta: 1 ano = 12 meses",null],[1,"Uma loja de conveniência aberta 24 horas tem uma receita média de $265 por hora. Qual é a receita total desta loja em «meio dia»?","$3180",[],"Um dia tem 24 horas, pelo que meio dia corresponde a 12 horas.\nReceita de meio dia: 265 × 12 = 3180 (dólares)\nResposta: A receita total de meio dia é $3180. | Critério de Correção: Multiplicar por 24 (por ler mal «meio dia») vale 0 pontos em toda a questão.","word","Quantidade oculta: meio dia = 12 horas",null],[1,"Um empregado de cafetaria ganha $55 por hora e trabalha 8 horas por dia. No mês passado trabalhou 22 dias. Quanto ganhou no total?","$9680",[],"Salário total: 55 × 8 × 22 = 440 × 22 = 9680 (dólares)\nResposta: O empregado ganhou $9680 no total. | Critério de Correção: Atribuir cotação pela expressão numérica horizontal correta.","word","Multiplicação continuada de 3 números para cálculo de salário",null],[1,"Cada caixa de leite fresco contém 25 pacotes, e cada pacote tem 236 mL de leite. Quantos mL de leite fresco há ao todo em 4 caixas?","23600 mL",[],"Volume total de leite: 236 × 25 × 4 = 236 × 100 = 23600 (mL)\nResposta: Há ao todo 23600 mL de leite fresco em 4 caixas. | Critério de Correção: Atribuir cotação pela expressão horizontal correta; calcular primeiro 25 × 4 = 100 minimiza erros.","word","Multiplicação de 3 números (agrupar 25 × 4 = 100)",null]],"MATH-P4-02-DIV2D":[[1,"756 ÷ 28 = ?","27",[],"28 × 20 = 560; 756 - 560 = 196; 196 ÷ 28 = 7; portanto, o quociente é 27. | Critério de Correção: Atribuir cotação pela resposta correta.","fill","Divisão exata por um divisor de 2 algarismos",null],[1,"943 ÷ 26 = ? (Escreve o quociente e o resto)","36 … 7",[],"26 × 36 = 936; 943 - 936 = 7, pelo que a resposta é 36 … 7. | Critério de Correção: Tanto o quociente como o resto têm de estar corretos.","fill","Divisão por um divisor de 2 algarismos com resto",null],[1,"689 ÷ 34 = ? (Escreve o quociente e o resto)","20 … 9",[],"34 × 20 = 680 com resto 9. Depois de obter 2 na casa das dezenas, 9 não pode ser dividido por 34, pelo que se deve colocar um 0 na casa das unidades, dando 20 … 9. | Critério de Correção: Omitir o 0 na casa das unidades (escrever 2 … 9) vale 0 pontos.","fill","Número de 3 algarismos dividido por 2 algarismos com 0 nas unidades do quociente",null],[2,"A mãe usa 4 notas de $50 para comprar toalhas que custam $18 cada. No máximo, quantas toalhas pode comprar? (Apresenta a expressão horizontal, os cálculos, a resposta e a frase conclusiva)","11 toalhas",[],"Número máximo de toalhas: 50 × 4 ÷ 18 = 200 ÷ 18 = 11 (toalhas) … 2 (dólares)\nOs $2 restantes não chegam para comprar mais uma toalha.\nResposta: Ela pode comprar no máximo 11 toalhas. | Critério de Correção: Arredondar por defeito dá 11 toalhas; arredondar incorretamente por excesso para 12 desconta o ponto da resposta.","word","Lógica do resto: arredondar por defeito («no máximo»), total oculto (4 × $50)",null],[3,"Divide 490 pelo «maior número par de 2 algarismos». O quociente é ______.","5",[],"O maior número de 2 algarismos é 99 (ímpar), logo o maior número par de 2 algarismos é 98; 490 ÷ 98 = 5. | Critério de Correção: Dividir por 99 ou 90 vale 0 pontos.","fill","Conhecimento implícito: maior número par de 2 algarismos = 98",null]],"MATH-P4-05-DISTRIB":[[1,"520 - 864 ÷ 18 = ?","472",[],"Divide-se primeiro: 864 ÷ 18 = 48; depois subtrai-se: 520 - 48 = 472. | Critério de Correção: Atribuir cotação pela resposta correta.","fill","Prioridade das operações: divisão antes da subtração",null],[1,"315 - 216 ÷ (12 × 3) = ?","309",[],"Calcula-se primeiro dentro de parênteses: 12 × 3 = 36; depois divide-se: 216 ÷ 36 = 6; por fim, 315 - 6 = 309. | Critério de Correção: Ignorar os parênteses e fazer 216 ÷ 12 × 3 = 54 vale 0 pontos.","fill","Operações mistas com vários passos e parênteses",null],[1,"175 + (14 × 9 ÷ 21) - 46 = ?","135",[],"Dentro de parênteses: 14 × 9 = 126, 126 ÷ 21 = 6; depois 175 + 6 - 46 = 135. | Critério de Correção: Atribuir cotação pela resposta correta.","fill","Multiplicação e divisão dentro de parênteses seguidas de adição e subtração",null],[2,"Cada caixa de mangas tem 16 mangas e cada caixa de kiwis tem 28 kiwis. A tia distribui igualmente 1 caixa de mangas e 2 caixas de kiwis por 4 famílias. Quantas peças de fruta recebe cada família? (Tem de escrever uma única expressão com parênteses)","18 peças",[],"Fruta por família: (16 + 28 × 2) ÷ 4 = (16 + 56) ÷ 4 = 72 ÷ 4 = 18 (peças)\nResposta: Cada família recebe 18 peças de fruta. | Critério de Correção: Omitir os parênteses (escrever 16 + 28 × 2 ÷ 4) torna a expressão horizontal errada e vale 0 pontos em toda a questão!","word","Parênteses obrigatórios em expressão combinada (juntar primeiro e depois dividir igualmente)",null],[2,"O preço original de uma lancheira é $38, e a Yan Yee tem dinheiro exato para comprar 3 lancheiras. Hoje, as lancheiras estão em promoção a $29 cada. Depois de comprar 2 lancheiras ao preço promocional, a Yan Yee fica com $______.","56",[],"Dinheiro que a Yan Yee tinha inicialmente: 38 × 3 = $114; gasto em 2 lancheiras em promoção: 29 × 2 = $58; restante: 114 - 58 = $56. | Critério de Correção: Atribuir cotação pela resposta correta.","fill","Calcular o orçamento inicial pelo preço original e depois o troco ao preço promocional",null],[2,"O irmão mais novo tem um frasco com 320 rebuçados de fruta. Depois de comer 264 rebuçados, termina o resto em exatamente duas semanas. Durante essas duas semanas, ele come em média ______ rebuçados por dia.","4",[],"Duas semanas = 14 dias; rebuçados restantes = 320 - 264 = 56; média comida por dia = 56 ÷ 14 = 4 rebuçados. | Critério de Correção: Dividir por 2 ou por 7 vale 0 pontos.","fill","Subtrair primeiro e depois dividir por duas semanas (14 dias)",null],[3,"Sabendo que 2008 foi um ano bissexto, quantos dias há ao todo nos cinco anos «2008, 2012, 2016, 2020, 2024»? ______","1830",[],"Todos os cinco anos são múltiplos de 4 (todos são anos bissextos), tendo cada um 366 dias; total de dias = 366 × 5 = 1830 dias. | Critério de Correção: Usar 365 × 5 = 1825 vale 0 pontos.","fill","Armadilha do total de dias em cinco anos bissextos consecutivos",null],[1,"O preço original de uma coleção de enciclopédias é $420, e o preço promocional da Feira do Livro é $355. O irmão mais velho e o irmão mais novo dividem igualmente o custo para comprar uma coleção ao preço promocional. Em média, cada um paga ______ dólares ______ cêntimos.","177, 50",[],"O preço original de $420 é informação supérflua. 355 ÷ 2 = $177.5, o que corresponde a 177 dólares e 50 cêntimos. | Critério de Correção: Cotação total apenas se ambos os espaços estiverem corretos; escrever $0.5 como 5 cêntimos vale 0 pontos.","fill","Dividir igualmente uma coleção promocional em dólares e cêntimos (preço original distrator)",null],[2,"A couve chinesa (choy sum) custa $16 por kg, e a acelga chinesa (pak choi) custa metade por kg do que a couve chinesa. A mãe compra «2 kg de cada» uma. Quanto tem de pagar no total?","$48",[],"Preço da acelga chinesa por kg: 16 ÷ 2 = $8; Pagamento total: (16 + 16 ÷ 2) × 2 = 24 × 2 = 48 (dólares)\nResposta: Ela tem de pagar $48 no total. | Critério de Correção: Ignorar «2 kg de cada» e responder $24 vale 0 pontos em toda a questão.","word","Compra de 2 kg de cada + metade do preço unitário (cálculo em dois passos)",null]],"MATH-P4-03-FACTORS":[[1,"Quais dos seguintes números são divisíveis por 3? (Escreve todas as letras corretas; todas têm de estar certas para obter pontuação)\nA. 1245   B. 2468   C. 5070   D. 6214","A, C",[],"A: 1+2+4+5=12 (sim); B: 2+4+6+8=20 (não); C: 5+0+7+0=12 (sim); D: 6+2+1+4=13 (não). | Critério de Correção: Todas têm de estar corretas para obter pontuação.","fill","Divisibilidade por 3 (a soma dos algarismos é múltiplo de 3); tudo ou nada",null],[1,"(a) Qual é o menor número que se deve somar a 782 para que seja divisível por 5? ______; (b) Qual é o menor número que se deve subtrair a 3067 para que seja divisível por 10? ______.","(a) 3; (b) 7",[],"(a) Somando 3 ao algarismo das unidades 2 obtém-se 5 (785), que é divisível por 5; (b) Subtraindo 7 ao algarismo das unidades obtém-se 0 (3060), que é divisível por 10. | Critério de Correção: 1 ponto por cada espaço.","fill","Menor número a somar/subtrair para divisibilidade por 5 e 10",null],[2,"Escreve o menor número ímpar de 4 algarismos que seja «divisível por 5»: ______","1005",[],"Um número divisível por 5 termina em 0 ou 5. Como tem de ser ímpar, o algarismo das unidades tem de ser 5. Para obter o menor número de 4 algarismos, coloca-se 1 nos milhares e 0 nas centenas e dezenas, dando 1005. | Critério de Correção: Escrever 1000 (par) ou 1025 vale 0 pontos.","fill","Menor número ímpar de 4 algarismos divisível por 5",null],[2,"O número de 3 algarismos «★52» é divisível por 3. O maior valor possível de ★ é ______.","8",[],"A soma dos algarismos ★ + 5 + 2 = ★ + 7 tem de ser múltipla de 3. ★ pode ser 2, 5 ou 8, pelo que o maior é 8 (852 ÷ 3 = 284). | Critério de Correção: Responder 2 ou 5 (não o maior) vale 0 pontos.","fill","Algarismo em falta num número de 3 algarismos divisível por 3 (encontrar o máximo)",null],[3,"O número de 4 algarismos «2 □ 4 △» é divisível simultaneamente por 2 e por 3. Preenche os algarismos adequados para tornar este número de 4 algarismos o maior possível: 2 ______ 4 ______","2946",[],"Para maximizar o valor, coloca-se primeiro o maior algarismo 9 na casa das centenas □. A soma dos algarismos é 2 + 9 + 4 + △ = 15 + △. Para ser divisível por 2 (par) e por 3, △ tem de ser par e tornar 15 + △ múltiplo de 3, logo △ pode ser 0 ou 6. Tomando o maior obtém-se 6, ou seja, 2946. | Critério de Correção: Escrever 2848 (não divisível por 3) ou 2940 (não é o maior) vale 0 pontos.","fill","Maior número de 4 algarismos divisível por 2 e por 3",null],[2,"Qual é a diferença entre o maior número de 2 algarismos e o menor número de 2 algarismos que são divisíveis por 3? ______","87",[],"O maior número de 2 algarismos divisível por 3 é 99, e o menor número de 2 algarismos divisível por 3 é 12; a diferença é 99 - 12 = 87. | Critério de Correção: Tomar 3 como o menor número de 2 algarismos (99 - 3 = 96) vale 0 pontos.","fill","Diferença entre o maior e o menor múltiplo de 3 de 2 algarismos",null],[1,"Indica todos os divisores de 24 (todos têm de estar corretos para obter pontuação): ______","1, 2, 3, 4, 6, 8, 12, 24",[],"Pares de divisores: 1×24, 2×12, 3×8, 4×6 — 8 divisores no total. | Critério de Correção: Omitir qualquer divisor (especialmente 1 ou 24) vale 0 pontos em toda a questão.","fill","Listar todos os divisores sem omitir 1 nem o próprio número; tudo ou nada",null],[1,"O 7.º múltiplo de um certo número é 63. Entre todos os divisores desse número, o menor é ______ e o maior é ______.","1, 9",[],"Esse número é 63 ÷ 7 = 9. Para qualquer número inteiro positivo, o menor divisor é sempre 1 e o maior divisor é sempre o próprio número (9). | Critério de Correção: 1 ponto por cada espaço.","fill","Encontrar um número a partir do seu k-ésimo múltiplo e indicar o menor e o maior divisor",null],[1,"Indica todos os números primos entre 10 e 25 (todos têm de estar corretos para obter pontuação): ______","11, 13, 17, 19, 23",[],"Verifica-se um a um: 11, 13, 17, 19 e 23 têm apenas dois divisores (1 e eles próprios); 15 = 3×5 e 21 = 3×7 são números compostos. | Critério de Correção: Todos têm de estar corretos; os alunos confundem frequentemente 21 com um número primo.","fill","Listar números primos num intervalo (evitar a armadilha 15/21/27); tudo ou nada",null],[2,"Se P é um número primo, qual das seguintes afirmações é «INCORRETA»?","P tem de ser um número ímpar",["P tem apenas dois divisores","1 é divisor de P","2 vezes P é um número composto"],"2 é um número primo e no entanto é par, logo «P tem de ser um número ímpar» é incorreta! Todas as outras afirmações são verdadeiras. | Critério de Correção: Atribuir cotação por escolher «P tem de ser um número ímpar».","mc","2 é o único número primo par (quebrando o mito de que todos os primos são ímpares)",null],[1,"Quando se multiplicam dois números primos quaisquer entre si, o produto tem de ser que tipo de número?","Número composto",["Número primo","Número par","Número ímpar"],"Sejam p e q os dois números primos. O seu produto p×q tem pelo menos os divisores 1, p, q e p×q (ou, se p = q, tem ainda 3 divisores: 1, p, p²), pelo que é obrigatoriamente um número composto. | Critério de Correção: Atribuir cotação por escolher «Número composto».","mc","O produto de dois números primos é sempre um número composto",null]],"MATH-P4-04-HCFLCM":[[1,"Usa o método da listagem para determinar o Máximo Divisor Comum (M.D.C.) de 18 e 24:\n(a) Todos os divisores de 18: ______; (b) Todos os divisores de 24: ______; (c) O M.D.C. de 18 e 24 é ______.","(a) 1, 2, 3, 6, 9, 18; (b) 1, 2, 3, 4, 6, 8, 12, 24; (c) 6",[],"Os divisores comuns são 1, 2, 3 e 6, pelo que o Máximo Divisor Comum (M.D.C.) é 6. | Critério de Correção: Todos os divisores em (a) e (b) têm de estar corretos para pontuar nessas alíneas.","fill","Determinar o M.D.C. por listagem",null],[1,"Usa a divisão sucessiva para determinar o M.D.C. de 24 e 36: ______","12",[],"Divide-se 24 e 36 por 2 para obter 12 e 18; divide-se novamente por 2 para obter 6 e 9; divide-se por 3 para obter 2 e 3 (primos entre si). M.D.C. = 2 × 2 × 3 = 12. | Critério de Correção: Atribuir cotação pela resposta correta; os alunos esquecem frequentemente de dividir pelo último divisor comum 3 e respondem 4.","fill","Determinar o M.D.C. por divisão sucessiva",null],[1,"Determina o Mínimo Múltiplo Comum (M.M.C.) de 12 e 18: ______","36",[],"O M.D.C. de 12 e 18 é 6, com quocientes restantes 2 e 3, logo M.M.C. = 6 × 2 × 3 = 36. | Critério de Correção: Atribuir cotação pela resposta correta.","fill","Determinar o M.M.C. por divisão sucessiva",null],[1,"Sabendo que 45 é múltiplo de 9: (a) O M.D.C. de 9 e 45 é ______; (b) O M.M.C. de 9 e 45 é ______.","(a) 9; (b) 45",[],"Quando o número maior é múltiplo do menor, M.D.C. = número menor (9) e M.M.C. = número maior (45). | Critério de Correção: 1 ponto por cada espaço.","fill","Atalho para M.D.C. e M.M.C. quando um número é múltiplo do outro",null],[1,"(a) O M.D.C. de 8 e 9 é ______; (b) O M.M.C. de 8 e 9 é ______.","(a) 1; (b) 72",[],"Dois números inteiros positivos consecutivos (8 e 9) são primos entre si: o seu M.D.C. é 1 e o seu M.M.C. é o produto 8 × 9 = 72. | Critério de Correção: 1 ponto por cada espaço; os alunos escrevem frequentemente 0 para o M.D.C. de números primos entre si.","fill","Números primos entre si: M.D.C. = 1 e M.M.C. = produto",null],[1,"O primeiro múltiplo comum (M.M.C.) de 14 e 9 é 126. O seu terceiro múltiplo comum é ______.","378",[],"Todos os múltiplos comuns são múltiplos do M.M.C., logo o terceiro múltiplo comum = 126 × 3 = 378. | Critério de Correção: Atribuir cotação pela resposta correta.","fill","Encontrar o k-ésimo múltiplo comum a partir do M.M.C.",null],[2,"O autocarro da carreira A parte a cada 12 minutos e o autocarro da carreira B parte a cada 15 minutos. Ambos partem juntos às 8:00 da manhã. Voltarão a partir juntos às ______ : ______ da manhã.","9:00 da manhã (9 h 0 min)",[],"O M.M.C. de 12 e 15 é 60 minutos (ou seja, 1 hora); 8:00 da manhã + 1 hora = 9:00 da manhã. | Critério de Correção: Atribuir cotação pela resposta correta.","fill","Aplicação real do M.M.C.: autocarros que partem juntos",null],[2,"Uma professora tem 30 lápis e 45 borrachas. Ela quer distribuir igualmente todo o material escolar por vários pacotes de oferta idênticos, sem sobrar nada. No máximo, quantos pacotes de oferta pode fazer? ______","15",[],"O número máximo de pacotes de oferta é o M.D.C. de 30 e 45 = 15 pacotes (contendo cada um 2 lápis e 3 borrachas). | Critério de Correção: Confundir M.D.C. com M.M.C. e responder 90 vale 0 pontos.","fill","Aplicação real do M.D.C.: número máximo de pacotes de oferta idênticos",null],[3,"O M.D.C. de dois números é 6 e o seu M.M.C. é 36. Sabendo que um dos números é 12, o outro número é ______.","18",[],"Usando a propriedade «Primeiro número × Segundo número = M.D.C. × M.M.C.»: 6 × 36 = 216, logo o outro número = 216 ÷ 12 = 18. Verificação: M.D.C.(12, 18) = 6, M.M.C.(12, 18) = 36. | Critério de Correção: Atribuir cotação pela resposta correta.","fill","Encontrar o número desconhecido a partir do M.D.C. e M.M.C.",null]],"MATH-P4-06-IMPROPER":[[1,"Qual das seguintes frações «NÃO» é uma fração imprópria?","7/8",["8/8","19/7","15/6"],"Uma fração imprópria tem o numerador maior ou igual ao denominador (logo 8/8 também é uma fração imprópria). Apenas 7/8 tem o numerador menor que o denominador, sendo uma fração própria. | Critério de Correção: Atribuir cotação por escolher 7/8; os alunos confundem frequentemente 8/8 com uma fração própria.","mc","Fração com numerador igual ao denominador (8/8) é uma fração imprópria",null],[1,"Converte 12 5/8 numa fração imprópria: ______","101/8",[],"Numerador = 12 × 8 + 5 = 96 + 5 = 101; o denominador mantém-se 8, resultando em 101/8. | Critério de Correção: Atribuir cotação pela resposta correta.","fill","Conversão de um número misto para fração imprópria",null],[1,"Converte 42/8 num número misto na sua forma irredutível: ______","5 1/4",[],"42 ÷ 8 = 5 … 2, o que dá 5 2/8. Divide-se o numerador e o denominador por 2 para reduzir à forma irredutível: 5 1/4. | Critério de Correção: Não reduzir à forma irredutível (escrever 5 2/8) desconta pontos ou vale 0 (regra rigorosa a partir do 4.º ano!).","fill","Conversão de fração imprópria para número misto na forma irredutível",null],[1,"Compara e preenche com «>», «<» ou «=»: (a) 6 ___ 48/8; (b) 13/13 ___ 5/6.","(a) =; (b) >",[],"(a) 48 ÷ 8 = 6, logo são iguais; (b) 13/13 = 1, que é maior do que a fração própria 5/6. | Critério de Correção: 1 ponto por cada espaço.","fill","Reconhecer a equivalência entre números inteiros e frações impróprias",null],[3,"Ordena 7/8, 9/10 e 5/6 por ordem decrescente (todas têm de estar corretas para obter pontuação): ______ > ______ > ______","9/10 > 7/8 > 5/6",[],"Cada fração está a 1 parte de distância de 1: 9/10 está a 1/10 de 1 (menor distância), 7/8 está a 1/8 de 1 e 5/6 está a 1/6 de 1 (maior distância). Quanto mais próxima de 1, maior é a fração, logo 9/10 > 7/8 > 5/6. | Critério de Correção: Todas têm de estar corretas; questão clássica de sentido numérico avançado.","fill","Comparar frações com denominadores diferentes pela distância até 1",null]],"MATH-P4-07-EQUIV":[[1,"Preenche os espaços com os números adequados: (a) 5/9 = ( ___ )/18 = ( ___ )/54; (b) 7 = ( ___ )/4.","(a) 10, 30; (b) 28",[],"(a) Multiplica-se o numerador e o denominador por 2 para obter 10/18, e por 6 para obter 30/54; (b) 7 × 4 = 28, ou seja, 28/4. | Critério de Correção: 1 ponto por cada espaço.","fill","Frações equivalentes por ampliação; número inteiro como fração imprópria",null],[1,"Simplifica 36/48 até à sua forma irredutível: ______","3/4",[],"O M.D.C. de 36 e 48 é 12; dividindo o numerador e o denominador por 12 obtém-se 3/4. | Critério de Correção: Não reduzir à forma irredutível (ex.: 6/8 ou 9/12) vale 0 pontos.","fill","Simplificar uma fração até à forma irredutível",null],[2,"Ordena 0.28, 1.105 e 1 2/10 por ordem decrescente (todos têm de estar corretos para obter pontuação): ______ > ______ > ______","1 2/10 > 1.105 > 0.28",[],"Converte-se 1 2/10 no número decimal 1.2 (ou seja, 1.200). Comparando o algarismo das décimas: 1.200 > 1.105 > 0.28. | Critério de Correção: Todos têm de estar corretos; um erro comum é pensar que 1.105 é maior por ter mais casas decimais.","fill","Ordenar números mistos e decimais; tudo ou nada",null],[2,"Fevereiro deste ano tem 28 dias, dos quais 1/4 são feriados e férias escolares, e os restantes dias são dias letivos. Quantos dias letivos há em fevereiro deste ano? ______","21",[],"Número de dias de férias/feriados: 28 ÷ 4 = 7 dias; dias letivos: 28 - 7 = 21 dias (ou os dias letivos correspondem a 3/4: 28 ÷ 4 × 3 = 21 dias). | Critério de Correção: Responder 7 dias (por não ler «dias letivos») vale 0 pontos.","fill","Encontrar a fração complementar (dias letivos quando os feriados são 1/4)",null],[3,"A figura à direita é uma grelha quadrada 3×3 (9 quadradinhos idênticos no total), com 3 quadradinhos completos e 2 meios quadradinhos divididos ao longo de uma diagonal sombreados. Que fração da figura inteira está sombreada?","4/9",[],"2 meios quadradinhos juntam-se para formar 1 quadradinho completo; área total sombreada = 3 + 1 = 4 quadradinhos, o que representa 4/9 da figura inteira. | Critério de Correção: Contar meios quadradinhos como quadradinhos completos (responder 5/9) vale 0 pontos.","fill","Combinar meios quadradinhos diagonais numa grelha para obter a fração mais simples",{"kind":"fraction_grid_diagonal","size":3,"fullCells":3,"halfCells":2}],[1,"Se 4/7 = 8/14 = y/21, então y = ______.","12",[],"O denominador aumenta de 7 para 21 (× 3), logo multiplica-se o numerador 4 por 3 para obter y = 12. | Critério de Correção: Atribuir cotação pela resposta correta.","fill","Determinar um numerador desconhecido usando frações equivalentes",null]],"MATH-P4-08-FRACMIX":[[1,"7/16 + 13/16 = ? (Apresenta a resposta na forma irredutível)","1 1/4",[],"7/16 + 13/16 = 20/16 = 1 4/16 = 1 1/4. | Critério de Correção: Responder 20/16 ou 1 4/16 (não irredutível) desconta pontos.","fill","Adição de frações com o mesmo denominador, conversão para número misto e simplificação",null],[1,"5 5/9 + 4 7/9 = ? (Apresenta a resposta na forma irredutível)","10 1/3",[],"Partes inteiras: 5 + 4 = 9; frações: 5/9 + 7/9 = 12/9 = 1 3/9 = 1 1/3; total = 9 + 1 1/3 = 10 1/3. | Critério de Correção: Responder 9 12/9 ou 10 3/9 (não simplificado) desconta pontos.","fill","Adição de números mistos com transporte e simplificação",null],[1,"8 - 2 3/10 = ?","5 7/10",[],"Reescreve-se 8 como 7 10/10; 7 - 2 = 5 e 10/10 - 3/10 = 7/10, dando 5 7/10. | Critério de Correção: Erro comum: fazer 8 - 2 = 6 sem pedir emprestado 1 e escrever 6 3/10 (vale 0 pontos).","fill","Subtração de um número misto a um número inteiro com empréstimo",null],[1,"3 5/14 + 9/14 - 6/14 = ? (Apresenta a resposta na forma irredutível)","3 4/7",[],"Parte fracionária: 5/14 + 9/14 - 6/14 = 8/14 = 4/7; somando a parte inteira 3 obtém-se 3 4/7. | Critério de Correção: Deixar como 3 8/14 sem simplificar desconta pontos.","fill","Adição e subtração mista de frações com o mesmo denominador e simplificação",null],[2,"6 1/12 - 2 7/12 = ? (Apresenta a resposta na forma irredutível)","3 1/2",[],"1/12 é menor do que 7/12, pelo que se pede 1 emprestado a 6 para reescrever como 5 13/12; 5 - 2 = 3 e 13/12 - 7/12 = 6/12 = 1/2, dando 3 1/2. | Critério de Correção: Escrever 3 6/12 (não simplificado) desconta pontos.","fill","Subtração de números mistos com empréstimo e simplificação",null],[1,"A irmã mais nova pesa 34 3/8 kg e a irmã mais velha pesa 41 3/8 kg. Qual é o peso total das duas em kg? (Apresenta a resposta na forma irredutível)","75 3/4 kg",[],"Peso total: 34 3/8 + 41 3/8 = 75 6/8 = 75 3/4 (kg)\nResposta: O peso total das duas é 75 3/4 kg. | Critério de Correção: Não simplificar (75 6/8) desconta o ponto da resposta.","word","Problema de adição de números mistos com o mesmo denominador",null],[2,"Uma fita verde tem 5 3/10 m de comprimento. Uma fita cor de laranja é 3 7/10 m mais curta do que a fita verde. Qual é o comprimento total das duas fitas em m? (Apresenta os cálculos; escreve a resposta na forma irredutível)","6 9/10 m",[],"Comprimento da fita cor de laranja: 5 3/10 - 3 7/10 = 1 6/10 (m)\nComprimento total: 5 3/10 + 1 6/10 = 6 9/10 (m)\nResposta: O comprimento total das duas fitas é 6 9/10 m. | Critério de Correção: Erro comum: parar depois de calcular a fita cor de laranja e esquecer-se de somar a fita verde!","word","Problema de dois passos com números mistos (subtrair e depois somar); forma irredutível",null],[2,"Uma equipa de engenharia está a reparar uma estrada de 40 m. Reparou 18 5/8 m de manhã e 19 7/8 m à tarde. Quantos metros da estrada continuam por reparar? (Apresenta a resposta na forma irredutível)","1 1/2 m",[],"Comprimento por reparar: 40 - (18 5/8 + 19 7/8) = 40 - 38 4/8 = 1 4/8 = 1 1/2 (m)\nResposta: Continuam por reparar 1 1/2 m da estrada. | Critério de Correção: Não simplificar (1 4/8) desconta pontos.","word","Número inteiro menos a soma de dois números mistos; tem de simplificar",null]],"MATH-P4-09-DEC1":[[1,"Cada grelha quadrada grande representa 1.\n(a) Expressa a parte sombreada na forma decimal: ______; (b) Escreve este número decimal por extenso: ______.","(a) 2.06; (b) dois vírgula zero seis",[],"2 quadrados inteiros representam 2, e 6 em 100 quadradinhos representam 0.06, resultando em 2.06, que se lê «dois vírgula zero seis». | Critério de Correção: Escrever 2.6 vale 0 pontos; os algarismos após o ponto decimal devem ser lidos individualmente.","fill","Representação em grelha de cem de um número com 2 casas decimais e zero intercalar",{"kind":"decimal_hundred_grid","wholeGrids":2,"shadedHundredths":6}],[1,"No número «364.287»: (a) o algarismo «8» está na casa das ______; (b) o algarismo «2» representa ______.","(a) centésimas; (b) 0.2 (ou 2/10)",[],"As ordens após o ponto decimal são décimas, centésimas e milésimas. «8» está na casa das centésimas; «2» está na casa das décimas e representa 0.2. | Critério de Correção: 1 ponto por cada espaço; escrever «centenas» em (a) vale 0 pontos.","fill","Valor posicional decimal e valor de um algarismo",null],[1,"Expressa as seguintes frações como números decimais: (a) 9/10 = ______; (b) 7 5/100 = ______; (c) 3 24/1000 = ______.","(a) 0.9; (b) 7.05; (c) 3.024",[],"O denominador 100 ocupa 2 casas decimais (5/100 = 0.05); o denominador 1000 ocupa 3 casas decimais (24/1000 = 0.024). | Critério de Correção: 1 ponto por cada espaço; escrever 7.5 em (b) ou 3.24 em (c) vale 0 pontos.","fill","Conversão de frações decimais em decimais com zeros intercalares",null],[2,"Converte as unidades usando decimais ou números inteiros: (a) 3 m 8 cm = ______ m; (b) 6.07 L = ______ mL; (c) 7 km 5 m = ______ km.","(a) 3.08; (b) 6070; (c) 7.005",[],"(a) 8 cm = 0.08 m, logo 3.08 m; (b) 6.07 × 1000 = 6070 mL; (c) 5 m = 0.005 km, logo 7.005 km. | Critério de Correção: 1 ponto por cada espaço; armadilhas comuns: escrever 6007 ou 670 em (b), ou 7.05 em (c).","fill","Conversão de unidades compostas para unidades simples em decimal com zeros",null],[1,"Usa os cartões numéricos «5, 0, 3» e o cartão do ponto decimal «.» uma vez cada um para formar o menor número possível com 2 casas decimais: ______","0.35",[],"Coloca-se 0 na casa das unidades para minimizar a parte inteira, o algarismo menor 3 nas décimas e 5 nas centésimas, obtendo 0.35. | Critério de Correção: Escrever 3.05 vale 0 pontos (0 pode ser colocado na casa das unidades de um número decimal!).","fill","Formar o menor número de 2 casas decimais a partir de cartões com algarismos",null],[1,"Arredonda os seguintes números: (a) Arredonda 96 às dezenas: ______; (b) Arredonda 581 às centenas: ______.","(a) 100; (b) 600",[],"(a) O algarismo das unidades 6 ≥ 5 arredonda por excesso, logo 90 + 10 = 100; (b) O algarismo das dezenas 8 ≥ 5 arredonda por excesso para 600. | Critério de Correção: 1 ponto por cada espaço.","fill","Arredondamento às dezenas e às centenas",null],[2,"Qual dos seguintes números dá 35000 quando arredondado às «centenas»?","34991",["35711","34063","35528"],"Observa o algarismo das dezenas ao arredondar às centenas: 35711 → 35700; 34063 → 34100; 35528 → 35500; em 34991, o algarismo das dezenas 9 arredonda por excesso, transportando para as centenas (9 + 1 = 10) e depois para os milhares, dando 35000! | Critério de Correção: Atribuir cotação por escolher 34991.","mc","Armadilha de arredondamento com transportes consecutivos (34991 → 35000)",null],[3,"O registo de uma loja mostra que foram vendidas cerca de 60 unidades de um artigo (arredondado às dezenas). Qual é a diferença entre o «maior» e o «menor» número possível de vendas reais?","9 unidades",["5 unidades","10 unidades","11 unidades"],"Os números inteiros que arredondam para 60 às dezenas vão de 55 a 64. A diferença entre o maior (64) e o menor (55) é 64 - 55 = 9 unidades. | Critério de Correção: Atribuir cotação por escolher 9 unidades; muitos alunos incluem erradamente 65 e respondem 10 unidades.","mc","Determinar os limites superior e inferior a partir de um número arredondado às dezenas",null]],"MATH-P4-10-DEC2":[[1,"8 + 7.65 = ?","15.65",[],"Considera-se 8 como 8.00 e alinham-se os pontos decimais: 8.00 + 7.65 = 15.65. | Critério de Correção: Desalinhar o 8 com a casa das centésimas (escrever 7.73) vale 0 pontos.","fill","Adição de um número inteiro com um decimal (alinhamento dos pontos decimais)",null],[1,"6.04 + 8.16 = ?","14.2",[],"6.04 + 8.16 = 14.20; retira-se o 0 final desnecessário para escrever 14.2. | Critério de Correção: A correção de exames exige eliminar zeros finais sem significado em decimais (salvo indicação contrária sobre o número de casas decimais).","fill","Adição de números com 2 casas decimais e eliminação do zero final",null],[1,"12 - 4.78 = ?","7.22",[],"12.00 - 4.78 = 7.22. | Critério de Correção: Erro comum: baixar diretamente .78 e responder 8.78 (vale 0 pontos).","fill","Subtração de um número de 2 casas decimais a um número inteiro com empréstimo",null],[2,"No número «15.56», qual é a diferença entre os valores representados pelos dois «5»? ______","4.5",[],"O «5» na casa das unidades representa 5, e o «5» na casa das décimas representa 0.5; a diferença é 5 - 0.5 = 4.5. | Critério de Correção: Atribuir cotação pela resposta correta.","fill","Diferença entre os valores do mesmo algarismo em diferentes casas decimais",null],[2,"18.45 - 21.6 + 3.21 = ?","0.06",[],"Soma-se primeiro antes de subtrair para evitar números negativos: (18.45 + 3.21) - 21.6 = 21.66 - 21.6 = 0.06. | Critério de Correção: Atribuir cotação pela resposta correta.","fill","Reorganizar parcelas na adição/subtração decimal para evitar números negativos",null],[3,"Se 20.54 - 15.7 + ▲ = 24.1, então ▲ = ______.","19.26",[],"Calcula-se primeiro a parte conhecida à esquerda: 20.54 - 15.7 = 4.84; assim 4.84 + ▲ = 24.1, logo ▲ = 24.1 - 4.84 = 19.26. | Critério de Correção: Atribuir cotação pela resposta correta.","fill","Cálculo inverso para determinar uma incógnita em operações decimais mistas",null],[2,"O Sr. Chan percorreu de bicicleta 2400 m da Vila A até à Vila B, e depois percorreu 2 km 850 m até à Vila C. Ele percorreu ______ km no total (apresenta a resposta na forma decimal).","5.25",[],"2400 m = 2.4 km; 2 km 850 m = 2.85 km; 2.4 + 2.85 = 5.25 km. | Critério de Correção: Dar a resposta em decimal em km (eliminar qualquer zero final).","fill","Conversão de unidades decimais e adição (m e km)",null]],"MATH-P4-12-AREA1":[[1,"A área de uma nota de $20 de Hong Kong é cerca de 98 ______.","centímetros quadrados",["centímetros","metros","metros quadrados"],"A área tem de ser medida em unidades «quadradas»; uma nota mede cerca de 14 cm × 7 cm ≈ 98 centímetros quadrados. | Critério de Correção: Atribuir cotação por escolher centímetros quadrados.","mc","Distinguir unidades de comprimento de unidades de área",null],[1,"Uma tábua de madeira quadrada tem 8 m de lado. Qual é a sua área em m²?","64 m²",["16 m²","32 m²","80 m²"],"Área do quadrado = lado × lado = 8 × 8 = 64 m² (32 m é o perímetro, não a área). | Critério de Correção: Atribuir cotação por escolher 64 m².","mc","Confundir área e perímetro de um quadrado (8×8 vs 8×4)",null],[1,"Um cartão retangular tem uma área de 96 cm² e uma largura de 8 cm. O seu comprimento é ______ cm.","12",[],"Comprimento = Área ÷ Largura = 96 ÷ 8 = 12 cm. | Critério de Correção: Atribuir cotação pela resposta correta.","fill","Determinar o comprimento de um retângulo a partir da área e da largura",null],[1,"Um relvado retangular tem 36 m de comprimento, e a sua largura é metade do comprimento. Qual é a área deste relvado em m²?","648 m²",[],"Largura = 36 ÷ 2 = 18 (m)\nÁrea do relvado: 36 × (36 ÷ 2) = 36 × 18 = 648 (m²)\nResposta: A área deste relvado é 648 m². | Critério de Correção: São necessárias a expressão horizontal, as unidades e a frase conclusiva.","word","A largura é metade do comprimento e depois calcular a área",null],[1,"Observa a figura sombreada no papel quadriculado (cada quadradinho tem 1 cm de lado e 1 cm² de área): há 11 quadrados completos e 4 triângulos de meio quadrado. A área da parte sombreada é ______ cm².","13",[],"4 meios quadrados formam 2 quadrados completos; área total = 11 + 2 = 13 cm². | Critério de Correção: Atribuir cotação pela resposta correta.","fill","Contagem de quadrados em papel quadriculado (2 meios quadrados = 1 quadrado completo)",{"kind":"grid_count_area","cellCm":1,"fullCells":11,"halfCells":4}],[1,"Uma professora corta igualmente uma folha grande de papel de desenho em 4 partes, sendo cada parte um quadrado com 9 cm de lado. Qual era a área original da folha grande de papel de desenho em cm²?","324 cm²",[],"Área original da folha de papel: 9 × 9 × 4 = 81 × 4 = 324 (cm²)\nResposta: A área original da folha grande de papel de desenho era 324 cm². | Critério de Correção: Erro comum: calcular 9 × 4 = 36 (calculando erradamente o perímetro).","word","Determinar a área original de papel cortado em 4 quadrados iguais",null],[2,"Um tapete retangular tem 4 m de comprimento e 200 cm de largura. A área deste tapete é ______ m².","8",[],"Primeiro uniformizam-se as unidades para metros: 200 cm = 2 m; Área = 4 × 2 = 8 m². | Critério de Correção: Calcular diretamente 4 × 200 = 800 vale 0 pontos!","fill","Unidades de comprimento mistas no cálculo da área (converter cm para m primeiro)",null],[2,"Um arame com 1 m de comprimento é dobrado para formar exatamente um quadrado. A área deste quadrado é ______ cm².","625",[],"1 m = 100 cm; comprimento do lado do quadrado = 100 ÷ 4 = 25 cm; Área = 25 × 25 = 625 cm². | Critério de Correção: Atribuir cotação pela resposta correta; armadilha dupla (converter para 100 cm, dividir por 4 para obter o lado e depois elevar ao quadrado).","fill","Arame de 1 m dobrado num quadrado: conversão de unidades + perímetro para área",null],[2,"Um relvado retangular tem um perímetro de 256 m e uma largura de 58 m. Qual é a área deste relvado em m²? (Apresenta a expressão horizontal, os cálculos, a resposta e a frase conclusiva)","4060 m²",[],"Comprimento do retângulo = 256 ÷ 2 - 58 = 128 - 58 = 70 (m)\nÁrea do relvado: 70 × 58 = 4060 (m²)\nResposta: A área deste relvado é 4060 m². | Critério de Correção: Determinar o comprimento (2 pontos), calcular a área (2 pontos), unidades e frase conclusiva (2 pontos).","word","Determinar a área a partir do perímetro (clássico de exame)",null],[2,"De uma cartolina retangular com 18 cm de comprimento e 11 cm de largura, recorta-se o «maior» quadrado possível. A área da parte restante é ______ cm².","77",[],"O lado do maior quadrado é igual à largura do retângulo (11 cm). A parte restante tem 11 cm de comprimento e 18 - 11 = 7 cm de largura, pelo que a sua área = 11 × 7 = 77 cm² (ou 18×11 - 11×11 = 77). | Critério de Correção: Atribuir cotação pela resposta correta.","fill","Recortar o maior quadrado de um retângulo e determinar a área restante",null],[1,"(a) 9 L 34 mL = ______ mL; (b) 50 cm 1 mm = ______ mm.","(a) 9034; (b) 501",[],"(a) 9000 + 34 = 9034 mL; (b) 50 × 10 + 1 = 501 mm. | Critério de Correção: 1 ponto por cada espaço.","fill","Revisão de conversões de unidades de capacidade e comprimento",null],[1,"O voo HX101 parte de Hong Kong às `10:20`, e o voo HX102 parte às `16:55`. A diferença entre as horas de partida dos dois voos é ______ horas ______ minutos.","6, 35",[],"16:55 menos 10:20 = 6 horas e 35 minutos. | Critério de Correção: Ambos os espaços têm de estar corretos para obter pontuação.","fill","Calcular o intervalo de tempo entre partidas de voos",null],[2,"As férias de Natal e Ano Novo da escola começam a 23 de dezembro e terminam a 3 de janeiro do ano seguinte (ambos os dias incluídos). Quantos dias duram as férias ao todo? ______","12",[],"Dezembro tem 31 dias: dias em dezembro = 31 - 23 + 1 = 9 dias; dias em janeiro = 3 dias; total = 9 + 3 = 12 dias. | Critério de Correção: Esquecer-se de somar 1 (calculando 31 - 23 = 8) ou esquecer que dezembro tem 31 dias vale 0 pontos.","fill","Contagem inclusiva de dias entre dois anos (dezembro tem 31 dias)",null]],"MATH-P4-11-PERIM":[[1,"Determina o perímetro das seguintes figuras:\n(a) Um quadrado com 7 cm de lado tem um perímetro de ______ cm;\n(b) Um retângulo com 23 m de comprimento e 11 m de largura tem um perímetro de ______ m.","(a) 28; (b) 68",[],"(a) 7 × 4 = 28 cm; (b) (23 + 11) × 2 = 34 × 2 = 68 m. | Critério de Correção: 1 ponto por cada espaço; erro comum em (b) é esquecer-se de multiplicar por 2 e escrever 34 m.","fill","Perímetro do quadrado e do retângulo",{"kind":"rect_square_perim","squareSideCm":7,"rectLenM":23,"rectWidM":11}],[1,"Um canteiro retangular tem um perímetro de 72 m e um comprimento de 22 m. Qual é a sua largura em m?","14 m",["28 m","36 m","50 m"],"Comprimento + Largura = 72 ÷ 2 = 36 m; Largura = 36 - 22 = 14 m. | Critério de Correção: Atribuir cotação por escolher 14 m; o distrator 50 m = 72 - 22 (esquecer-se de dividir por 2).","mc","Determinar a largura de um retângulo a partir do perímetro e do comprimento",null],[2,"Determina o perímetro da figura em escada à direita (todos os cantos são ângulos retos). O perímetro desta figura é ______ cm.","84",[],"Usando o método de translação, deslocam-se os degraus horizontais superiores direitos para cima e os degraus verticais para a direita para formar um retângulo completo de 24 cm por 18 cm! Perímetro = (24 + 18) × 2 = 84 cm. | Critério de Correção: Atribuir cotação pela resposta correta; os alunos desistem frequentemente por não serem dados todos os comprimentos individuais dos degraus.","fill","Método de translação para o perímetro em escada",{"kind":"staircase_perimeter","totalH":24,"totalW":18,"stepTopW":6,"stepRightH":8}],[3,"Recorta-se um entalhe retangular com 6 cm de largura e 5 cm de profundidade no meio do bordo superior de uma folha retangular com 20 cm de comprimento por 14 cm de largura (formando um U). O perímetro da figura restante é ______ cm.","78",[],"Deslocar o bordo inferior do entalhe (6 cm) para cima repõe o bordo superior original, mas os dois bordos verticais interiores de 5 cm cada não se anulam e têm de ser somados! Perímetro = (20 + 14) × 2 + 5 × 2 = 68 + 10 = 78 cm. | Critério de Correção: Aplicar cegamente o atalho da escada e responder 68 cm (esquecendo os dois bordos interiores de 5 cm) vale 0 pontos!","fill","Perímetro em forma de U côncava (tem de incluir os dois bordos verticais interiores)",{"kind":"concaved_u_perimeter","outerL":20,"outerW":14,"cutW":6,"cutDepth":5}],[3,"3 quadrados idênticos, cada um com 6 cm de lado, são colocados lado a lado em linha para formar um retângulo grande. O perímetro deste retângulo grande é ______ cm.","48",[],"Comprimento do retângulo grande = 6 × 3 = 18 cm, largura = 6 cm; Perímetro = (18 + 6) × 2 = 48 cm (não se pode fazer 24 × 3 = 72 cm porque 4 lados em contacto ficam escondidos no interior). | Critério de Correção: Somar os perímetros dos 3 quadrados (72 cm) vale 0 pontos.","fill","Alteração do perímetro ao juntar quadrados lado a lado (lados interiores ocultos)",null]],"MATH-P4-13-AREA2":[[1,"A figura à direita é formada colocando lado a lado (sem sobreposição) um retângulo de 7 cm por 5 cm e um quadrado de 4 cm de lado. A área total da figura é ______ cm².","51",[],"Área do retângulo = 7 × 5 = 35 cm²; Área do quadrado = 4 × 4 = 16 cm²; Área total = 35 + 16 = 51 cm². | Critério de Correção: Atribuir cotação pela resposta correta.","fill","Método de decomposição para área composta em L",{"kind":"composite_l_area","rectA":[7,5],"rectB":[4,4]}],[2,"Dois cartões retangulares idênticos (cada um com 8 cm de comprimento e 2 cm de largura) sobrepõem-se parcialmente em ângulo reto para formar uma cruz. Qual é a área total coberta por toda a figura em cm²?","28 cm²",["16 cm²","24 cm²","32 cm²"],"Soma das áreas dos dois cartões = 8 × 2 × 2 = 32 cm²; a região sobreposta ao meio é um quadrado de lado 2 cm (área = 2 × 2 = 4 cm²); área líquida coberta = 32 - 4 = 28 cm². | Critério de Correção: Atribuir cotação por escolher 28 cm²; o distrator 32 cm² testa o esquecimento de subtrair a área sobreposta!","mc","Área de figuras sobrepostas (tem de subtrair o quadrado sobreposto)",{"kind":"overlapping_rects_cross","rectLen":8,"rectWid":2}],[1,"Uma moldura retangular mede 14 cm de comprimento e 10 cm de largura, com uma abertura retangular interior de 8 cm de comprimento e 6 cm de largura para a fotografia. A área da borda de madeira (parte sombreada) é ______ cm².","92",[],"Área do retângulo grande = 14 × 10 = 140 cm²; Área da abertura interior vazia = 8 × 6 = 48 cm²; Área sombreada = 140 - 48 = 92 cm². | Critério de Correção: Atribuir cotação pela resposta correta.","fill","Método da subtração (exterior menos interior) para área de moldura oca",{"kind":"hollow_frame_area","outerL":14,"outerW":10,"innerL":8,"innerW":6}]],"MATH-P4-15-RHOMBUS":[[1,"De acordo com a classificação inclusiva dos quadriláteros, qual dos seguintes quadriláteros é um «tipo de retângulo»?","Quadrado",["Losango","Trapézio","Paralelogramo geral"],"Um quadrado tem quatro ângulos retos e lados opostos iguais e paralelos, cumprindo integralmente a definição de retângulo. Portanto, um quadrado é um tipo de retângulo (assim como um losango e um paralelogramo). | Critério de Correção: Atribuir cotação por escolher Quadrado.","mc","Hierarquia inclusiva de quadriláteros: um quadrado é um tipo de retângulo",null],[1,"Quais das seguintes são propriedades «comuns» a um paralelogramo geral e a um losango?\nI. Dois pares de lados opostos têm o mesmo comprimento  II. Dois pares de lados opostos são paralelos  III. Todos os quatro lados têm o mesmo comprimento","Apenas I e II",["Apenas I e III","Apenas II e III","I, II e III"],"Ambos têm dois pares de lados opostos paralelos e iguais em comprimento (I e II); contudo, apenas um losango tem necessariamente todos os quatro lados iguais (III não se aplica a um paralelogramo geral). | Critério de Correção: Atribuir cotação por escolher «Apenas I e II».","mc","Propriedades comuns do paralelogramo e do losango (escolha múltipla I/II/III)",null],[1,"O Tsz Lok tem 3 paus de bambu que medem 5 cm, 5 cm e 8 cm. Para formar um paralelogramo, precisa de mais um pau de bambu com ______ cm de comprimento.","8",[],"Os lados opostos de um paralelogramo têm o mesmo comprimento. Ele já tem dois paus de 5 cm e um pau de 8 cm, pelo que precisa de mais um pau de 8 cm. | Critério de Correção: Atribuir cotação pela resposta correta.","fill","Encontrar o pau em falta para formar um paralelogramo",null],[1,"Numa folha quadriculada 5×5, unir por ordem os quatro vértices (2, 4), (4, 2), (2, 0) e (0, 2) forma um quadrado. Se os vértices esquerdo e direito forem deslocados para dentro para (3, 2) e (1, 2), a figura resultante tem quatro lados iguais e nenhum ângulo reto. É um ______.","losango",[],"As diagonais bissetam-se perpendicularmente mas têm comprimentos desiguais (4 unidades na vertical, 2 unidades na horizontal). Todos os quatro lados inclinados são iguais e sem ângulos retos, pelo que tem de ser um losango. | Critério de Correção: Atribuir cotação pela resposta correta.","fill","Desenhar um losango em geoplano/papel quadriculado (4 lados iguais, sem ângulos retos)",{"kind":"pinboard_rhombus","grid":5,"points":[[2,4],[4,2],[2,0],[0,2]]}],[1,"O Ho Hin tem duas varetas de madeira que medem 5 cm e 8 cm. Qual das seguintes varetas tem de juntar para conseguir formar um triângulo?","8 cm",["3 cm","13 cm","15 cm"],"O terceiro lado tem de ser maior do que a diferença dos dois lados (8 - 5 = 3 cm) e menor do que a sua soma (8 + 5 = 13 cm), ou seja, entre 4 cm e 12 cm, logo 8 cm está correto. | Critério de Correção: Atribuir cotação por escolher 8 cm; 3 cm (3+5=8) e 13 cm (5+8=13) ficam no limite e não formam triângulo.","mc","Desigualdade triangular: intervalo de comprimentos válidos para o terceiro lado",null]],"MATH-P4-16-DISSECT":[[2,"Juntando dois «triângulos retângulos isósceles» idênticos pelos lados iguais, qual das seguintes figuras «NÃO» pode ser formada?","Trapézio",["Quadrado","Paralelogramo","Triângulo retângulo isósceles maior"],"Juntando pelas hipotenusas obtém-se um quadrado; juntando pelos catetos obtém-se um triângulo retângulo isósceles maior ou um paralelogramo; nenhuma disposição forma um trapézio com apenas um par de lados paralelos. | Critério de Correção: Atribuir cotação por escolher Trapézio.","mc","Junção de dois triângulos retângulos isósceles idênticos (não forma trapézio)",null],[1,"Quando dois losangos idênticos (que não sejam quadrados) são juntados ao longo de um lado, formam certamente um ______.","Paralelogramo",["Quadrado","Retângulo","Trapézio"],"Um losango tem lados opostos paralelos e quatro lados iguais; colocando dois losangos idênticos lado a lado mantêm-se os bordos superior/inferior paralelos e os bordos esquerdo/direito paralelos, formando um paralelogramo. | Critério de Correção: Atribuir cotação por escolher Paralelogramo.","mc","Junção de dois losangos idênticos",null],[1,"(a) 4 triângulos equiláteros idênticos podem ser montados para formar uma ______; (b) 2 triângulos e 3 retângulos podem ser montados para formar um ______.","(a) pirâmide triangular; (b) prisma triangular",[],"(a) 1 base triangular + 3 faces laterais triangulares = pirâmide triangular; (b) 2 bases triangulares + 3 faces laterais retangulares = prisma triangular. | Critério de Correção: 1 ponto por cada espaço.","fill","Identificar sólidos geométricos (3D) a partir das suas faces planas (2D)",null],[3,"A figura à direita é formada por 4 pequenos triângulos equiláteros idênticos compondo um grande triângulo equilátero (1 em cima, 3 na fila de baixo: direito-esquerda, invertido-meio, direito-direita). Quantos «losangos» se podem contar ao todo nesta figura?","3",[],"O triângulo equilátero invertido do meio pode emparelhar separadamente com o «triângulo de cima», o «triângulo inferior esquerdo» e o «triângulo inferior direito», formando 3 losangos em orientações diferentes! | Critério de Correção: Omitir os losangos inclinados e responder 1 ou 2 vale 0 pontos.","fill","Contar todos os losangos numa figura triangular composta sem omissões",{"kind":"equilateral_4_count_rhombus","totalSmallTriangles":4}]],"MATH-P4-17-SYMMETRY":[[2,"Qual das seguintes figuras 2D «NÃO» tem simetria axial (ou seja, tem 0 eixos de simetria)?","Paralelogramo geral (nem retângulo nem losango)",["Retângulo","Losango","Trapézio isósceles"],"Um retângulo tem 2 eixos de simetria, um losango tem 2 e um trapézio isósceles tem 1. Um paralelogramo geral não pode ser dobrado ao longo de nenhuma linha reta de modo que as duas metades coincidam totalmente, pelo que tem 0 eixos de simetria! | Critério de Correção: Atribuir cotação por escolher Paralelogramo geral; a armadilha de simetria n.º 1 nos exames primários!","mc","O paralelogramo geral tem 0 eixos de simetria",null],[1,"Escreve o número de eixos de simetria de cada figura 2D: (a) Um quadrado tem ______; (b) Um triângulo equilátero tem ______; (c) Um retângulo (não quadrado) tem ______.","(a) 4; (b) 3; (c) 2",[],"Um quadrado tem 4 (2 medianas e 2 diagonais); um triângulo equilátero tem 3; um retângulo tem apenas 2 (dobrar ao longo de uma diagonal não coincide!). | Critério de Correção: 1 ponto por cada espaço; (c) é frequentemente respondido por erro como 4.","fill","Número de eixos de simetria de polígonos comuns",null],[1,"Quais das seguintes letras têm simetria axial? (Todas têm de estar corretas para obter pontuação) `A  F  H  M  N  S  T`","A, H, M, T",[],"A, M e T têm cada uma 1 eixo de simetria vertical; H tem 2 eixos de simetria; F, N e S não têm eixos de simetria (nota: N e S têm apenas simetria rotacional, não axial). | Critério de Correção: Todas têm de estar corretas; os alunos confundem frequentemente simetria rotacional (N, S) com simetria axial.","fill","Identificar letras com simetria axial; tudo ou nada",null]],"MATH-P4-14-COMPASS8":[[1,"Se a Sze Ki está atualmente virada para «sudeste (SE)», que direção fica atrás dela?","Noroeste (NO)",["Sudoeste (SO)","Nordeste (NE)","Oeste (O)"],"Este é oposto a Oeste e Sul é oposto a Norte, pelo que a direção oposta a sudeste (SE) é noroeste (NO). | Critério de Correção: Atribuir cotação por escolher Noroeste (NO).","mc","Direções opostas entre os 8 pontos cardeais e colaterais",null],[1,"O Tsz Lok está virado para nordeste (NE). (a) Depois de rodar para a direita um ângulo reto, ficará virado para ______; (b) Se, em vez disso, rodar para a esquerda dois ângulos retos, ficará virado para ______.","(a) Sudeste (SE); (b) Sudoeste (SO)",[],"Sentido horário nos 8 pontos da bússola: N → NE → E → SE → S → SO → O → NO. Cada ângulo reto (90°) avança 2 passos: rodar 90° para a direita a partir de NE chega a SE; rodar 180° chega à direção oposta SO. | Critério de Correção: 1 ponto por cada espaço.","fill","Rodar por ângulos retos (90°/180° horário/anti-horário) na rosa dos ventos de 8 pontos",null],[1,"Consulta o mapa do Parque Animal (Norte fica em cima; grelha 3×3: fila de cima «Escola, Pavilhão dos Tubarões, Teatro» | fila do meio «Pavilhão dos Pandas, Terminal de Autocarros, Casa de Banho» | fila de baixo «Bar, Pavilhão dos Pinguins, Correios»):\n(a) Os Correios ficam a ______ do Terminal de Autocarros;\n(b) A Escola fica a ______ do Terminal de Autocarros;\n(c) O ______ fica a sudoeste (SO) do Terminal de Autocarros.","(a) Sudeste (SE); (b) Noroeste (NO); (c) Bar",[],"Tomando o Terminal de Autocarros como centro de referência: os Correios (inferior direito) ficam a SE; a Escola (superior esquerdo) fica a NO; o Bar (inferior esquerdo) fica a SO. | Critério de Correção: 1 ponto por cada espaço.","fill","Posicionamento relativo num mapa em grelha com 8 direções",{"kind":"grid_map_8dir","northArrow":"up","grid":[["Escola","Pavilhão dos Tubarões","Teatro"],["Pavilhão dos Pandas","Terminal de Autocarros","Casa de Banho"],["Bar","Pavilhão dos Pinguins","Correios"]]}],[2,"No mapa em grelha 3×3 do recreio (Norte fica em cima: fila de cima «Bar, Canteiro, Estufa» | fila do meio «Ponto A, Ponto B, Ponto C» | fila de baixo «Entrada, Ponto D, Salão»), a Summer está «a sudeste (SE) do Bar» e também «a sudoeste (SO) da Estufa». Em que ponto está a Summer? ______","Ponto B",[],"A diagonal SE a partir do Bar (superior esquerdo) passa por «Ponto B, Salão»; a diagonal SO a partir da Estufa (superior direito) passa por «Ponto B, Entrada»; a sua interseção é o «Ponto B». | Critério de Correção: Atribuir cotação pela resposta correta.","fill","Encontrar um ponto de interseção a partir de duas pistas de direção",{"kind":"grid_map_8dir","northArrow":"up","grid":[["Bar","Canteiro","Estufa"],["Ponto A","Ponto B","Ponto C"],["Entrada","Ponto D","Salão"]]}],[2,"Observa a planta do centro comercial (Nota: a seta do Norte N aponta «45° para cima e para a esquerda»! Grelha 3×3: fila de cima «Joalharia, Restaurante, Boutique» | fila do meio «Balcão de Informações, Átrio, Roupa» | fila de baixo «Livraria, Casa de Banho, Café»):\n(a) A Joalharia fica a ______ do Átrio;\n(b) O Restaurante fica a ______ do Átrio;\n(c) A Roupa fica a ______ do Átrio.","(a) Norte (N); (b) Nordeste (NE); (c) Sudeste (SE)",[],"Como N aponta para cima-esquerda: cima-esquerda = N, cima = NE, cima-direita = E, direita = SE, baixo-direita = S, baixo = SO, baixo-esquerda = O, esquerda = NO. Assim, a Joalharia (cima-esquerda) fica a N, o Restaurante (cima) fica a NE e a Roupa (direita) fica a SE. | Critério de Correção: 1 ponto por cada espaço; armadilha clássica da seta Norte inclinada!","fill","Reorientar as 8 direções com uma seta Norte inclinada (45° cima-esquerda)",{"kind":"grid_map_8dir","northArrow":"up_left","grid":[["Joalharia","Restaurante","Boutique"],["Balcão de Informações","Átrio","Roupa"],["Livraria","Casa de Banho","Café"]]}],[2,"Num mapa de bairro 3×3 (Norte fica em cima: fila de cima «Correios, Parque, Escola» | fila do meio «Livraria, Praça, Mercado» | fila de baixo «Clínica, Estação, Banco»):\n(a) A Livraria fica a sudoeste (SO) de ______;\n(b) A Clínica fica a sul (S) de ______.","(a) Parque; (b) Livraria (ou Correios)",[],"(a) «A Livraria fica a SO de X» significa que X fica a NE da Livraria — a NE da Livraria (meio-esquerda) fica o Parque (cima-meio)!\n(b) A Clínica (baixo-esquerda) fica a sul da Livraria (meio-esquerda) e dos Correios (cima-esquerda). | Critério de Correção: 1 ponto por cada espaço; erro comum em (a) é procurar a SO da Livraria (direção invertida)!","fill","Formulações invertidas de direções: «A fica a SO de ___»",null],[1,"O autocarro 45A parte do Terminal de Autocarros (0, 2), segue primeiro para nordeste (NE) até ao Parque (1, 1), depois para este (E) até ao Centro Comercial (2, 1) e finalmente para norte (N) até à Piscina (2, 0). Na «viagem de regresso» pelo mesmo percurso, da Piscina de volta ao Terminal de Autocarros, segue primeiro para ______, depois para ______ e finalmente para ______.","Sul (S), Oeste (O), Sudoeste (SO)",[],"Cada troço da viagem de regresso tem exatamente a direção oposta: N → S, E → O, NE → SO. | Critério de Correção: Todas as três direções têm de estar corretas para obter pontuação.","fill","Direções de regresso num percurso de autocarro com vários troços",{"kind":"bus_route_8dir","northArrow":"up","stops":[{"name":"Terminal de Autocarros","pos":[0,2]},{"name":"Parque","pos":[1,1]},{"name":"Centro Comercial","pos":[2,1]},{"name":"Piscina","pos":[2,0]}]}],[3,"Não há seta do Norte num mapa, mas o Ponto A está diretamente acima do Ponto B, e sabemos que «o Ponto A fica a sudeste (SE) do Ponto B». Se o Ponto C está diretamente à direita do Ponto B, então o Ponto C fica a ______ do Ponto B.","Sudoeste (SO)",[],"Se diretamente para cima é SE, então rodar 90° no sentido horário (diretamente para a direita) corresponde a 90° no sentido horário a partir de SE: SE → S → SO! Assim, o Ponto C fica a sudoeste (SO) do Ponto B. | Critério de Correção: Atribuir cotação pela resposta correta; raciocínio avançado de rotação espacial.","fill","Deduzir a direção de um terceiro ponto sem seta do Norte",null]],"MATH-P4-18-BAR2":[[1,"Observa o gráfico de barras horizontais «Petiscos Vendidos Hoje no Bar» (cada divisão representa 10 porções): Sandes 30, Salsicha 20, Asinhas 60, Siu Mai 70, Bolas de Peixe 100.\n(a) O número de Asinhas vendidas é ______ vezes o de Sandes;\n(b) Siu Mai representa ______ de todos os petiscos vendidos (apresenta na forma irredutível).","(a) 2; (b) 1/4",[],"(a) 60 ÷ 30 = 2 vezes; (b) Total = 30 + 20 + 60 + 70 + 100 = 280 porções; Siu Mai = 70/280 = 1/4. | Critério de Correção: Não simplificar (b) (escrever 70/280) desconta pontos.","fill","Leitura de gráfico de barras horizontais + simplificação de fração",{"kind":"bar_chart","orientation":"horizontal","title":"Petiscos Vendidos Hoje no Bar","unitPerGrid":10,"items":[{"label":"Sandes","value":30},{"label":"Salsicha","value":20},{"label":"Asinhas","value":60},{"label":"Siu Mai","value":70},{"label":"Bolas de Peixe","value":100}]}],[1,"Consulta o gráfico de barras «Disciplinas Favoritas dos Alunos» (1 divisão representa 50 alunos): Chinês 100, Inglês 50, Matemática 150, Estudo do Meio 150, Informática 250.\n(a) Quantos alunos votaram no total? ______;\n(b) O número de alunos que gostam de Informática é ______ vezes o de Inglês.","(a) 700; (b) 5",[],"(a) 100 + 50 + 150 + 150 + 250 = 700 alunos; (b) 250 ÷ 50 = 5 vezes. | Critério de Correção: 1 ponto por cada espaço.","fill","Gráfico de barras de grande escala (1 divisão = 50)",{"kind":"bar_chart","orientation":"vertical","title":"Disciplinas Favoritas dos Alunos","unitPerGrid":50,"items":[{"label":"Chinês","value":100},{"label":"Inglês","value":50},{"label":"Matemática","value":150},{"label":"Estudo do Meio","value":150},{"label":"Informática","value":250}]}],[2,"Uma escola regista o número de alunos inscritos em atividades extracurriculares: Dança Latina 118, Banda Sinfónica 104, Ténis de Mesa 135, Futebol 109. Se todos os valores forem «arredondados às dezenas» antes de desenhar um gráfico de barras onde 1 divisão representa 10 alunos:\n(a) Ténis de Mesa deve ser desenhado com ______ divisões; (b) Banda Sinfónica deve ser desenhada com ______ divisões.","(a) 14; (b) 10",[],"135 arredonda para 140 (140 ÷ 10 = 14 divisões); 104 arredonda para 100 (100 ÷ 10 = 10 divisões). | Critério de Correção: 1 ponto por cada espaço; 135 tem algarismo das unidades 5 e deve arredondar por excesso para 140!","fill","Arredondar dados às dezenas antes de construir um gráfico de barras",null],[2,"Uma loja de roupa arredonda as vendas de diferentes camisolas «às dezenas» para fazer um gráfico de barras, que mostra cerca de 60 camisolas de senhora vendidas. Qual dos seguintes valores pode corresponder às vendas «reais» de camisolas de senhora?","64 unidades",["54 unidades","65 unidades","49 unidades"],"Os números que arredondam para 60 às dezenas vão de 55 a 64: 54 → 50, 65 → 70, 49 → 50; apenas 64 unidades arredonda para 60. | Critério de Correção: Atribuir cotação por escolher 64 unidades.","mc","Deduzir possíveis valores reais a partir de uma leitura arredondada no gráfico de barras (60)",null],[1,"Bebidas vendidas por uma máquina automática na última hora: Sumo de Maçã 5 pacotes, Sumo de Laranja 6 pacotes, Chá de Crisântemo (Chá Cris.) 3 pacotes, Sumo de Uva 4 pacotes, Chá Verde 2 pacotes.\n(a) Quantos pacotes de «sumo» foram vendidos na última hora? ______;\n(b) O sumo representou ______ de todas as bebidas vendidas (apresenta na forma irredutível).","(a) 15; (b) 3/4",[],"(a) Os sumos incluem Sumo de Maçã, Sumo de Laranja e Sumo de Uva: 5 + 6 + 4 = 15 pacotes (excluir chás); (b) Total de bebidas = 20 pacotes, logo 15/20 = 3/4. | Critério de Correção: Incluir Chá de Crisântemo ou Chá Verde como sumo está errado; não simplificar (b) desconta pontos.","fill","Filtrar categorias antes de somar (contar apenas sumos, excluir chás)",{"kind":"bar_chart","orientation":"vertical","title":"Bebidas Vendidas na Máquina Automática (Última Hora)","unitPerGrid":1,"items":[{"label":"Sumo de Maçã","value":5},{"label":"Sumo de Laranja","value":6},{"label":"Chá Cris.","value":3},{"label":"Sumo de Uva","value":4},{"label":"Chá Verde","value":2}]}],[1,"Observa o gráfico de barras «Poupanças Mensais de Quatro Alunos» (1 divisão representa $20): Alex $120, Chloe $160, Ryan $90 (4.5 divisões), Sonia $140.\n(a) O Alex e a Chloe pouparam $______ juntos;\n(b) O Ryan poupou menos $______ do que a Sonia.","(a) 280; (b) 50",[],"(a) 120 + 160 = $280; (b) 140 - 90 = $50. | Critério de Correção: 1 ponto por cada espaço.","fill","Gráfico de barras com 1 divisão = $20 e leitura de meia divisão ($90)",{"kind":"bar_chart","orientation":"vertical","title":"Poupanças Mensais de Quatro Alunos","unitPerGrid":20,"items":[{"label":"Alex","value":120},{"label":"Chloe","value":160},{"label":"Ryan","value":90},{"label":"Sonia","value":140}]}],[3,"Continuando com os dados do gráfico de barras da loja de roupa: as vendas reais foram 68 camisolas de homem e 54 camisolas de senhora. Cada caixa de cartão comporta no máximo 8 peças de vestuário. Para embalar todas as camisolas de homem para entrega, são necessárias pelo menos ______ caixas de cartão.","9",[],"Embalar apenas as camisolas de homem (54 camisolas de senhora é informação supérflua): 68 ÷ 8 = 8 (caixas) … 4 (peças). As 4 peças restantes precisam de mais 1 caixa, pelo que são necessárias pelo menos 8 + 1 = 9 caixas. | Critério de Correção: Somar as camisolas de senhora ou esquecer-se de arredondar por excesso (responder 8) vale 0 pontos.","fill","Dados de gráfico de barras com informação supérflua + lógica de arredondamento por excesso do resto",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P4"][tid] = B["P4"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P4"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "pt") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
