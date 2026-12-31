(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['pt']=r.LM_MATH_BANKS_BY_LANG['pt']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 3 Math Bank (17 Topics x 20 Templates = 340 Parameterized HK Exam Templates) */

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
   P3 Dedicated Vector SVG Diagram Kit (Zero-Spoiler Exam Diagrams)
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var SVG3 = {
    // 1. 五位數算柱圖（萬、千、百、十、個，零數字劇透）
    abacus5: function (digits) {
      var labels = ['Dezenas de milhar', 'mil', 'centena', 'D', 'U'];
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
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="39" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">' + (objName || 'Borracha') + '</text>' +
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
            '<text x="108" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">Em cima A</text>' +
            '<text x="108" y="100" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">Em baixo C</text>' +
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
        '<text x="262" y="14" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">Norte</text>';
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Número de pessoas') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['pt'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 01. MATH-P3-01-NUM5D：五位數的認識（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-01-NUM5D'] = [
    function () { // T01 看五柱算柱寫五位數（附 SVG）
      var d = [H.ri(1, 6), H.ri(0, 5), H.ri(1, 6), H.ri(0, 5), H.ri(1, 6)];
      var num = d[0] * 10000 + d[1] * 1000 + d[2] * 100 + d[3] * 10 + d[4];
      return H.mkQ(1, 'Observa as contas nas hastes do ábaco ao lado e escreve o número de 5 algarismos representado (em algarismos árabes):',
        String(num), [String(num + 100), String(num - 10), String(d[4] * 10000 + d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0])],
        'Da esquerda para a direita, conta as contas nas ordens das dezenas de milhar, milhares, centenas, dezenas e unidades (coloca 0 na haste vazia), obtendo ' + num + '。',
        { mode: 'fill', svg: H.SVG3.abacus5(d) });
    },
    function () { // T02 中國數字讀寫（中間有 0）
      var pack = H.pick([
        ['30 405', 'trinta mil, quatrocentos e cinco', 'três mil, quatrocentos e cinco', 'trinta mil, quatrocentos e cinquenta', 'trinta e quatro mil e cinco'],
        ['50 082', 'cinquenta mil e oitenta e dois', 'cinquenta mil, zero e oitenta e dois', 'cinquenta mil, oitocentos e dois', 'cinquenta e oito mil e dois'],
        ['74 006', 'setenta e quatro mil e seis', 'setenta e quatro mil, zero e seis', 'setenta mil, quatrocentos e seis', 'sete mil, quatrocentos e seis'],
        ['80 310', 'oitenta mil, trezentos e dez', 'oito mil, trezentos e dez', 'oitenta mil, trezentos e um', 'oitenta e três mil e dez']
      ]);
      return H.mkQ(1, 'Lê o número de 5 algarismos "' + pack[0] + '" por extenso:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Zeros consecutivos no meio não se repetem e zeros no final não se leem, portanto lê-se "' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['quarenta mil e sessenta', '40 060', '40 600', '4 060', '40 006'],
        ['sessenta e cinco mil e três', '65 003', '65 030', '60 503', '6 503'],
        ['noventa mil, oitocentos e um', '90 801', '90 081', '98 001', '90 810']
      ]);
      return H.mkQ(1, 'Escreva "' + pack[0] + ' » em algarismos árabes:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Alinha as cinco ordens (dezenas de milhar, milhares, centenas, dezenas e unidades), completa os espaços vazios com 0 e obténs ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T04 指出萬位數字
      var d1 = H.ri(2, 9), d2 = (d1 % 9) + 1, num = d1 * 10000 + d2 * 1000 + 345;
      return H.mkQ(1, 'Entre os quatro números "' + num + '", qual é o valor representado pelo algarismo "' + d1 + ' » ocupa que ordem?',
        'Dezenas de milhar', ['Milhares', 'Centenas', 'Centenas de milhar'],
        'Contando da direita para a esquerda, a 5.ª ordem é a das dezenas de milhar, portanto ' + d1 + ' está nas dezenas de milhar.', { mode: 'fill' });
    },
    function () { // T05 指出指定數字所代表的數值
      var a = H.ri(2, 8), b = H.ri(1, 9);
      while (b === a) b = (b % 9) + 1;
      var num = a * 10000 + b * 1000 + 506;
      return H.mkQ(1, 'Entre os quatro números "' + num + '", qual é o valor representado pelo algarismo "' + a + '"?',
        String(a * 10000), [String(a * 1000), String(a), String(a * 100)],
        a + ' está nas dezenas de milhar, representando ' + a + ' dezenas de milhar, ou seja, ' + (a * 10000) + '。', { mode: 'fill' });
    },
    function () { // T06 展開式合成五位數
      var a = H.ri(2, 8), b = H.ri(1, 9), c = H.ri(2, 9);
      var ans = a * 10000 + b * 100 + c;
      return H.mkQ(1, 'Calcula: ' + (a * 10000) + ' + ' + (b * 100) + ' + ' + c + ' =',
        String(ans), [String(a * 10000 + b * 1000 + c), String(a * 1000 + b * 100 + c), String(a * 10000 + b * 100 + c * 10)],
        'Não há algarismos nos milhares nem nas dezenas, por isso completa-se com 0 e obtém-se ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 一萬等於多少個一千／一百
      var isHun = H.ri(0, 1) === 1;
      return H.mkQ(1, '10 000 equivale a quantos "' + (isHun ? '100' : '1 000') + '"?',
        isHun ? '100 moedas' : '10 números', isHun ? ['10 números', '1 000', '10 000'] : ['100 moedas', '1 000', '1 moeda'],
        isHun ? '100 × 100 = 10 000, portanto há 100 grupos de 100.' : '10 × 1 000 = 10 000, portanto há 10 grupos de 1 000.', { mode: 'mc' });
    },
    function () { // T08 順數／倒數（加 1000 或減 1000）
      var start = H.ri(25, 68) * 1000 + H.ri(100, 800);
      return H.mkQ(1, 'Seguindo o padrão, conta de 1 000 em 1 000 para a frente: ' + start + ', ' + (start + 1000) + ', ' + (start + 2000) + ', □. Que número deve ser colocado no quadrado?',
        String(start + 3000), [String(start + 2100), String(start + 4000), String(start + 12000)],
        'Soma 1 ao algarismo dos milhares e obténs ' + (start + 3000) + '。', { mode: 'fill' });
    },
    function () { // T09 五位數大小比較
      var a = H.ri(3, 7) * 10000 + 890, b = (a - 890) + 1020;
      return H.mkQ(1, 'Compara "' + a + '" e "' + b + '": qual dos números é maior?',
        String(b), [String(a), 'Os dois números são iguais', 'Não é possível comparar'],
        'As dezenas de milhar são iguais; compara os milhares: ' + b + ' tem 1 nos milhares, que é maior do que ' + a + ' com 0 nos milhares, portanto ' + b + ' é maior.', { mode: 'mc' });
    },
    function () { // T10 最小五位數與最大四位數相差
      return H.mkQ(1, 'Qual é a diferença entre «o menor número de 5 algarismos» e «o maior número de 4 algarismos»?',
        '1', ['10', '100', '1 000'],
        'O menor número de 5 algarismos é 10 000 e o maior número de 4 algarismos é 9 999; a diferença é 10 000 - 9 999 = 1.', { mode: 'fill' });
    },
    function () { // T11 最大五位數與最小五位數
      return H.mkQ(1, 'Qual é o maior número par de 5 algarismos?',
        '99 998', ['99 999', '98 764', '10 000'],
        'O maior número de 5 algarismos é 99 999 (ímpar); subtraindo 1 obtém-se o maior número par de 5 algarismos, 99 998.', { mode: 'fill' });
    },
    function () { // T12 由幾個一萬和幾個一百組成
      var w = H.ri(3, 8), h = H.ri(12, 35);
      // 避免進位混亂，h 取 2..9
      h = H.ri(2, 9);
      var ans = w * 10000 + h * 100;
      return H.mkQ(1, 'Um número é formado por ' + w + ' dezenas de milhar e ' + h + ' centenas. Qual é esse número?',
        String(ans), [String(w * 10000 + h * 1000), String(w * 1000 + h * 100), String(w * 10000 + h * 10)],
        w + ' dezenas de milhar são ' + (w * 10000) + '，' + h + ' centenas são ' + (h * 100) + ', totalizando ' + ans + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 讀數中「只讀出一個零」vs「不讀出零」的五位數
      return H.mkQ(2, 'Qual dos seguintes números de cinco algarismos NÃO precisa de ler nenhum «zero» ao ser lido por extenso?',
        '45 000', ['40 500', '45 005', '40 050'],
        'Apenas os zeros finais não se leem: 45 000 lê-se «quarenta e cinco mil»; os outros três números têm 0 no meio, pelo que é obrigatório ler «zero»!',
        { mode: 'mc', trap: 'Zeros no meio leem-se; zeros no final não se leem' });
    },
    function () { // T14 [陷阱] 數字卡組最小五位數（0 不能放萬位！）
      return H.mkQ(2, 'Usando os cartões com os algarismos «0, 2, 5, 7, 9» uma vez cada, qual é o MENOR número de cinco algarismos que se pode formar? (Atenção: o primeiro algarismo não pode ser 0!)',
        '20 579', ['02 579', '25 790', '20 759'],
        'Não se pode pôr 0 nas dezenas de milhar, por isso coloca-se primeiro o menor algarismo diferente de zero, 2, nas dezenas de milhar, logo depois 0 nos milhares, e ordenam-se os restantes do menor para o maior, obtendo 20 579!',
        { mode: 'fill', trap: 'Ao formar o menor número de 5 algarismos, o primeiro não pode ser 0' });
    },
    function () { // T15 [陷阱] 數字卡組最大五位單數／雙數
      return H.mkQ(2, 'Usando os cartões com os algarismos «0, 3, 4, 7, 8» uma vez cada, qual é o MAIOR número ímpar de cinco algarismos que se pode formar?',
        '87 403', ['87 430', '87 340', '84 703'],
        'Primeiro ordena-se do maior para o menor para obter 87 430 (par), mas o problema pede um número «ímpar», por isso move-se o menor algarismo ímpar, 3, para as unidades, obtendo 87 403!',
        { mode: 'fill', trap: 'Ajustar o algarismo das unidades ao formar o maior ímpar de 5 algarismos' });
    },
    function () { // T16 [陷阱] 算柱上用 6 粒算珠表示最大／最小五位數（附算柱概念）
      return H.mkQ(2, 'Num ábaco de 5 hastes (DM, M, C, D, U), colocando todas as 5 contas, qual é o «menor número de cinco algarismos» que se pode representar?',
        '10 004', ['50 000', '10 040', '00 005'],
        'Num número de cinco algarismos, as dezenas de milhar têm de ter pelo menos 1 conta; colocando as restantes 4 nas unidades obtém-se o menor número: 10 004!',
        { mode: 'fill', trap: 'Menor número de 5 algarismos no ábaco (deixar 1 conta nas dezenas de milhar)' });
    },
    function () { // T17 [陷阱] 三個五位數由大至小排序（全對才給分）
      return H.mkQ(2, 'Ordena «60 509, 65 009, 60 590, 65 090» do MAIOR para o MENOR (só pontua se estiver tudo certo):',
        '65 090 ＞ 65 009 ＞ 60 590 ＞ 60 509',
        ['65 090 ＞ 60 590 ＞ 65 009 ＞ 60 509', '65 009 ＞ 65 090 ＞ 60 590 ＞ 60 509', '60 509 ＞ 60 590 ＞ 65 009 ＞ 65 090'],
        'Compara primeiro os milhares (5 > 0) e depois as dezenas e as unidades, obtendo 65 090 > 65 009 > 60 590 > 60 509.',
        { mode: 'mc', trap: 'Ordenação de números de 5 algarismos com dígitos semelhantes' });
    },
    function () { // T18 [陷阱] 同一數字在不同數位相差多少（如 68 620 中兩個 6 相差）
      var d = H.ri(3, 8);
      var num = d * 10000 + 4 * 1000 + d * 100 + 25;
      var diff = d * 10000 - d * 100;
      return H.mkQ(2, 'Entre os quatro números "' + num + ' », o algarismo das dezenas de milhar « ' + d + ' » e o das centenas « ' + d + ' » têm que diferença de valor?',
        String(diff), [String(d * 10000 + d * 100), '0', String(d * 99)],
        'Nas dezenas de milhar, ' + d + ' representa ' + (d * 10000) + ', nas centenas, ' + d + ' representa ' + (d * 100) + ', e a diferença é ' + (d * 10000) + ' − ' + (d * 100) + ' = ' + diff + '!',
        { mode: 'fill', trap: 'Diferença de valor posicional do mesmo algarismo (não é 0!)' });
    },
    function () { // T19 [高階] 跨萬位進位倒數／順數（如 20 003 倒數 5 個數）
      var w = H.ri(2, 6), n = w * 10000 + 3, back = 5, ans = n - back;
      return H.mkQ(3, '(Desafio) A partir de « ' + n + ' », contando para trás de 1 em 1, ' + back + ' vezes (ou seja, ' + n + ' − ' + back + '), a que número de cinco algarismos se chega?',
        String(ans), [String(w * 10000 - 2 + 100), String((w - 1) * 10000 + 998), String(n + back)],
        'Empréstimos sucessivos através das dezenas de milhar: ' + n + ' → ' + (n - 1) + ' → ' + (n - 2) + ' → ' + (w * 10000) + ' → ' + (w * 10000 - 1) + ' → ' + ans + '。',
        { mode: 'word', trap: 'Empréstimo sucessivo através das dezenas de milhar (completando 999)' });
    },
    function () { // T20 [高階] 條件組數推理（最接近 50 000 的五位數）
      return H.mkQ(3, '(Desafio) Usando os cartões com os algarismos «1, 4, 6, 8, 9» uma vez cada, qual é o número de cinco algarismos MAIS PRÓXIMO de 50 000 que se pode formar?',
        '49 861', ['61 489', '48 961', '49 681'],
        'O menor e mais próximo de 50 000 é 49 861 (diferença de apenas 139); o maior e mais próximo é 61 489 (diferença de 11 489), logo 49 861 é o mais próximo!',
        { mode: 'mc', trap: 'Para achar o número mais próximo do alvo, deve-se comparar os candidatos acima e abaixo' });
    }
  ];

  // =========================================================================
  // 02. MATH-P3-02-EST4D：四位數加減與估算（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-02-EST4D'] = [
    function () { // T01 四位數加法（含進位）
      var a = H.ri(1456, 4879), b = H.ri(1235, 3968), ans = a + b;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 100), String(ans - 100)],
        'Alinha pelas unidades, soma e faz o transporte: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 四位數減法（含退位）
      var b = H.ri(1345, 3678), a = b + H.ri(1256, 4125), ans = a - b;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 100), String(ans + 100)],
        'Alinhando as ordens, subtrai a partir das unidades com empréstimo: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 四位數連加
      var a = H.ri(1120, 2340), b = H.ri(1250, 2450), c = H.ri(1080, 2190), ans = a + b + c;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 100), String(ans + 100), String(ans + 10)],
        a + ' + ' + b + ' = ' + (a + b) + '; somando mais ' + c + ' dá ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 四位數加減混合
      var a = H.ri(3500, 5800), b = H.ri(1200, 2400), c = H.ri(1100, 2300), ans = a - b + c;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - b - c > 0 ? a - b - c : ans - 200), String(a + b + c), String(ans + 100)],
        'Da esquerda para a direita: ' + a + ' − ' + b + ' = ' + (a - b) + '; somando mais ' + c + ' dá ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 整百估算加法
      var a = H.pick([1985, 2978, 3015, 4022]), b = H.pick([1018, 1992, 2985]);
      var est = Math.round(a / 100) * 100 + Math.round(b / 100) * 100;
      return H.mkQ(1, 'Qual dos seguintes milhares exatos está mais próximo do resultado de « ' + a + ' + ' + b + ' »?',
        String(est), [String(est + 1000), String(est - 1000), String(est + 2000)],
        a + ' ≈ ' + (Math.round(a / 100) * 100) + '，' + b + ' ≈ ' + (Math.round(b / 100) * 100) + ', aproximadamente ' + est + '。', { mode: 'mc' });
    },
    function () { // T06 整千估算減法
      var a = H.pick([6980, 7015, 8025, 8990]), b = H.pick([2995, 3012, 3988]);
      var est = Math.round(a / 1000) * 1000 - Math.round(b / 1000) * 1000;
      return H.mkQ(1, 'Estima « ' + a + ' − ' + b + ' »: qual é o número mais próximo do resultado?',
        String(est), [String(est + 1000), String(est - 1000), String(Math.round(a / 1000) * 1000 + Math.round(b / 1000) * 1000)],
        a + ' ≈ ' + (Math.round(a / 1000) * 1000) + '，' + b + ' ≈ ' + (Math.round(b / 1000) * 1000) + ', a diferença é aproximadamente ' + est + '。', { mode: 'mc' });
    },
    function () { // T07 四位數加三位數（數位對齊！）
      var a = H.ri(2340, 5680), b = H.ri(456, 895), ans = a + b;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' = (atenção: alinhe as unidades com as unidades!)',
        String(ans), [String(a + b * 10), String(ans + 100), String(ans - 100)],
        'Alinha as centenas do número de 3 algarismos com as centenas do número de 4 algarismos para somar: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 補湊整百巧算（如 2450 ＋ 998）
      var a = H.ri(1345, 4565), ans = a + 998;
      return H.mkQ(1, 'Cálculo rápido: ' + a + ' + 998 =',
        String(ans), [String(a + 1002), String(a + 990), String(a + 1000)],
        'Considera primeiro 998 como 1000 para somar e, como se somou 2 a mais, subtrai 2: ' + a + ' + 1000 − 2 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物兩件電器總價
      var p1 = H.ri(1280, 2890), p2 = H.ri(1150, 2480), tot = p1 + p2;
      return H.mkQ(1, 'O pai comprou um tablet de ' + p1 + ' dólares e uma impressora de ' + p2 + ' dólares. Quanto tem de pagar no total?',
        tot + ' $', [(tot - 100) + ' $', (tot + 100) + ' $', Math.abs(p1 - p2) + ' $'],
        p1 + ' + ' + p2 + ' = ' + tot + ' euros.', { mode: 'fill' });
    },
    function () { // T10 展覽參觀人數相差
      var sat = H.ri(3450, 5890), sun = sat - H.ri(850, 1650), diff = sat - sun;
      return H.mkQ(1, 'Na feira do livro, entraram ' + sat + ' pessoas no sábado e ' + sun + ' pessoas no domingo. Quantas pessoas a mais entraram no sábado do que no domingo?',
        diff + ' pessoas', [(sat + sun) + ' pessoas', (diff + 100) + ' pessoas', (diff - 100) + ' pessoas'],
        sat + ' − ' + sun + ' = ' + diff + ' alunos.', { mode: 'fill' });
    },
    function () { // T11 找未知加數（□ ＋ a ＝ b）
      var x = H.ri(1230, 2850), a = H.ri(1140, 2450), b = x + a;
      return H.mkQ(1, 'Complete: □ + ' + a + ' = ' + b + ', que número deve ficar no quadrado □?',
        String(x), [String(a + b), String(x + 100), String(x - 100)],
        '□ = ' + b + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T12 判斷是否夠錢（估算應用）
      var p1 = 1890, p2 = 2050, budget = 4000;
      return H.mkQ(1, 'A mãe levou 4 000 dólares para comprar uma secretária de ' + p1 + ' dólares e uma estante de ' + p2 + ' dólares. Fazendo uma estimativa, o dinheiro que ela levou chega? Sobra ou falta quanto?',
        'Chega, sobram 60 dólares', ['Não chega, faltam 60 dólares', 'Chega, sobram 160 dólares', 'Não chega, faltam 140 dólares'],
        '1 890 + 2 050 = 3 940 dólares < 4 000 dólares, chega e sobram 4 000 - 3 940 = 60 dólares.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 整千跨位連續退位減法（如 5000 － 1648！）
      var th = H.ri(4, 9) * 1000, sub = H.ri(1234, 3489), ans = th - sub;
      return H.mkQ(2, 'Calcula: ' + th + ' − ' + sub + ' = (Atenção aos empréstimos sucessivos com vários 0 no meio!)',
        String(ans), [String(ans + 100), String(ans + 110), String(ans - 100)],
        'Pede 1 emprestado aos milhares, ficando 990 + 10 (9 nas centenas, 9 nas dezenas, 10 nas unidades), e subtrai ordem a ordem: ' + th + ' − ' + sub + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Esquecer que os zeros do meio viram 9 no empréstimo sucessivo de milhares exatos' });
    },
    function () { // T14 [陷阱] 被減數中間雙零退位（如 6004 － 2358）
      var a = H.ri(5, 8) * 1000 + H.ri(2, 6), b = H.ri(1457, 3689), ans = a - b;
      return H.mkQ(2, 'Calcula: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 100), String(ans + 10), String(ans - 10)],
        'As unidades não chegam para subtrair, sendo preciso pedir 1 aos milhares; as centenas e as dezenas passam de 0 a 9: ' + a + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Empréstimo através de dois zeros seguidos no meio' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var a = H.ri(3400, 5600), diff = H.ri(680, 1250), b = a - diff;
      return H.mkQ(2, 'O pomar colheu este ano ' + a + ' maçãs, o que são «mais» ' + diff + ' maçãs do que no ano passado. Quantas maçãs colheu no ano passado?',
        b + ' maçãs', [(a + diff) + ' maçãs', (b + 100) + ' maçãs', (b - 100) + ' maçãs'],
        'Este ano houve mais do que no ano passado, logo no ano passado houve menos; usa-se a subtração: ' + a + ' − ' + diff + ' = ' + b + ' maçãs (não somes só por ver a palavra «mais»!).',
        { mode: 'fill', trap: 'Comparação inversa: ver «mais» e subtrair' });
    },
    function () { // T16 [陷阱] 連減含括號陷阱（a － (b ＋ c)）
      var a = 5000, b = H.ri(1240, 1890), c = H.ri(1150, 1680), ans = a - (b + c);
      return H.mkQ(2, 'Calcula: ' + a + ' − (' + b + ' + ' + c + ') =',
        String(ans), [String(a - b + c), String(ans + 100), String(b + c)],
        'Calcula primeiro dentro dos parênteses ' + b + ' + ' + c + ' = ' + (b + c) + ', e depois calcula ' + a + ' − ' + (b + c) + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Não trocar o sinal ao tirar os parênteses com um sinal de menos fora' });
    },
    function () { // T17 [陷阱] 找未知減數（a － □ ＝ b）
      var b = H.ri(1250, 2450), x = H.ri(1340, 2650), a = b + x;
      return H.mkQ(2, 'Completa: ' + a + ' − □ = ' + b + ', que número deve ficar no quadrado □?',
        String(x), [String(a + b), String(x + 100), String(x - 10)],
        'Subtraendo = Minuendo - Diferença: ' + a + ' − ' + b + ' = ' + x + ' (não uses a adição por engano!).',
        { mode: 'fill', trap: 'Uso incorreto da adição ao achar o subtraendo' });
    },
    function () { // T18 [陷阱] 估算夠不夠錢時，必須「全部向上估」還是「向下估」？
      return H.mkQ(2, 'Um carrinho de brinquedo custa 1 820 dólares e um barco em miniatura custa 2 140 dólares. Para confirmar rapidamente se 4 000 dólares «chegam de certeza», como se deve arredondar os dois preços para ficar seguro?',
        'Arredondar ambos por excesso (1 900 + 2 200 = 4 100, ou somar exatamente até às dezenas 1 820 + 2 140 = 3 960)',
        ['Arredondar ambos por defeito para 1 000 + 2 000 = 3 000 já garante que chega', 'Basta estimar um número qualquer', 'Somar apenas os algarismos dos milhares'],
        'Ao verificar se «o dinheiro chega de certeza», arredondar às cegas por defeito subestima o total e pode fazer faltar dinheiro; arredondar por excesso (ou calcular com exatidão) é que é seguro!',
        { mode: 'mc', trap: 'Sentido do arredondamento no orçamento (por defeito leva a erro)' });
    },
    function () { // T19 [高階] 兩店優惠滿額減價後找回（列式應用題）
      var p1 = H.ri(1480, 1980), p2 = H.ri(1250, 1650), disc = 300, paid = 4000;
      var net = p1 + p2 - disc, change = paid - net;
      return H.mkQ(3, '(Problema de expressão) Numa loja de eletrodomésticos, em compras de 2 500 dólares ou mais, há um desconto de ' + disc + ' dólares. O Sr. Silva comprou um aspirador de ' + p1 + ' dólares e uma ventoinha de ' + p2 + ' dólares, pagando com 4 000 dólares. Quanto deve receber de troco? (Deves usar parênteses na expressão)',
        change + ' $', [net + ' $', (paid - p1 - p2) + ' $', (change - disc) + ' $'],
        'Expressão: 4 000 - (' + p1 + ' + ' + p2 + ' − ' + disc + ') = 4 000 − ' + net + ' = ' + change + ' euros.',
        { mode: 'word', trap: 'Desconto por valor mínimo e troco com parênteses' });
    },
    function () { // T20 [高階] 三間學校籌款（甲知、乙比甲少、丙比乙多，求總和）
      var a = H.ri(2400, 3200), d1 = H.ri(350, 650), d2 = H.ri(450, 750);
      var b = a - d1, c = b + d2, tot = a + b + c;
      return H.mkQ(3, '(Problema de expressão) Numa caminhada solidária, a escola A angariou ' + a + ' dólares, a escola B angariou menos ' + d1 + ' dólares do que a escola A, e a escola C angariou mais ' + d2 + ' dólares do que a escola B. Quanto angariaram as três escolas no total?',
        tot + ' $', [(a + b) + ' $', (a + (a - d1) + (a + d2)) + ' $', (tot - d1) + ' $'],
        'Escola B = ' + a + ' − ' + d1 + ' = ' + b + ' dólares; Escola C = ' + b + ' + ' + d2 + ' = ' + c + ' dólares; Total das três escolas = ' + a + ' + ' + b + ' + ' + c + ' = ' + tot + ' dólares (repara que a escola C tem mais do que a «Escola B», e não do que a escola A!).',
        { mode: 'word', trap: 'Em comparações encadeadas, verifica bem o termo de comparação' });
    }
  ];

  // =========================================================================
  // 03. MATH-P3-03-MUL1：一位數乘兩位數／三位數（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-03-MUL1'] = [
    function () { // T01 一位數 × 兩位數（基本）
      var a = H.ri(23, 89), k = H.ri(3, 8), ans = a * k;
      return H.mkQ(1, 'Calcula: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans + 10), String(ans - k), String(ans + k)],
        'Cálculo vertical por decomposição: ' + (Math.floor(a / 10) * 10) + ' × ' + k + ' + ' + (a % 10) + ' × ' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 一位數 × 三位數（連續進位）
      var a = H.ri(136, 487), k = H.ri(4, 9), ans = a * k;
      return H.mkQ(1, 'Calcula: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans - 100), String(ans + 10), String(ans - 10)],
        'Multiplica ordem a ordem a partir das unidades e soma o transporte: ' + a + ' × ' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 整百數 × 一位數
      var h = H.ri(3, 9) * 100, k = H.ri(3, 8), ans = h * k;
      return H.mkQ(1, 'Calcula: ' + h + ' × ' + k + ' =',
        String(ans), [String(ans / 10), String(ans + 100), String(ans - 100)],
        'Calcula primeiro ' + (h / 100) + ' × ' + k + ' = ' + ((h / 100) * k) + ', e acrescenta os 2 zeros de volta para obter ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 被乘數中間有 0（如 307 × 6）
      var h = H.ri(2, 7), u = H.ri(3, 9), a = h * 100 + u, k = H.ri(4, 8), ans = a * k;
      return H.mkQ(1, 'Calcula: ' + a + ' × ' + k + ' = (Atenção: as dezenas têm 0, não te esqueças de somar o transporte das unidades!)',
        String(ans), [String((h * 10 + u) * k), String(h * k * 100 + (u * k % 10)), String(ans + 10)],
        'Unidades: ' + u + ' × ' + k + ' = ' + (u * k) + ' (vai ' + Math.floor(u * k / 10) + '), nas dezenas 0 × ' + k + ' + ' + Math.floor(u * k / 10) + ' = ' + Math.floor(u * k / 10) + ', nas centenas ' + h + ' × ' + k + ' = ' + (h * k) + ', obtendo-se ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 被乘數末尾有 0（如 240 × 5）
      var a = H.ri(14, 48) * 10, k = H.ri(3, 8), ans = a * k;
      return H.mkQ(1, 'Calcula: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans / 10), String(ans * 10), String(ans + 10)],
        'Calcula primeiro ' + (a / 10) + ' × ' + k + ' = ' + ((a / 10) * k) + ', acrescentando 0 no final obtém-se ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 任何數乘 0 與乘 1 性質
      var a = H.ri(235, 895);
      return H.mkQ(1, 'Calcula: ' + a + ' × 0 + ' + a + ' × 1 =',
        String(a), ['0', String(a * 2), '1'],
        'Qualquer número multiplicado por 0 é igual a 0, e qualquer número multiplicado por 1 é igual a si próprio, logo 0 + ' + a + ' = ' + a + '。', { mode: 'fill' });
    },
    function () { // T07 三個一位數連乘
      var a = H.ri(15, 35), b = H.ri(2, 4), c = H.ri(2, 5), ans = a * b * c;
      return H.mkQ(1, 'Calcula: ' + a + ' × ' + b + ' × ' + c + ' =',
        String(ans), [String(a * (b + c)), String(ans + a), String(ans - b)],
        'Calcula primeiro ' + a + ' × ' + b + ' = ' + (a * b) + ', e depois multiplica por ' + c + ' dá ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 估算三位數 × 一位數
      var a = H.pick([198, 297, 304, 496, 503]), k = H.ri(4, 8);
      var est = Math.round(a / 100) * 100 * k;
      return H.mkQ(1, 'Estima « ' + a + ' × ' + k + ' »: qual é o número mais próximo do resultado?',
        String(est), [String(est / 10), String(est + 500), String(Math.max(100, est - 500))],
        a + ' ≈ ' + (Math.round(a / 100) * 100) + ', estimando aproximadamente ' + (Math.round(a / 100) * 100) + ' × ' + k + ' = ' + est + '。', { mode: 'mc' });
    },
    function () { // T09 購物總價（單價三位數 × 件數）
      var item = H.pick(H.ITEMS_SPORT), p = H.ri(128, 268), q = H.ri(3, 6), tot = p * q;
      return H.mkQ(1, 'A equipa de Educação Física comprou ' + q + ' unidades de ' + item + ', cada uma a custar ' + p + ' dólares. Quanto é preciso pagar ao todo?',
        tot + ' $', [(tot + p) + ' $', (tot - 10) + ' $', (p + q) + ' $'],
        p + ' × ' + q + ' = ' + tot + ' euros.', { mode: 'fill' });
    },
    function () { // T10 每日頁數 × 一星期
      var pages = H.ri(24, 58), tot = pages * 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' Ao ler ' + pages + ' páginas de um livro de histórias por dia, quantas páginas são lidas numa semana (7 dias)?',
        tot + ' páginas', [(pages * 5) + ' páginas', (tot + pages) + ' páginas', (pages + 7) + ' páginas'],
        pages + ' × 7 = ' + tot + ' páginas.', { mode: 'fill' });
    },
    function () { // T11 分拆法理解
      var a = H.pick([46, 57, 68, 74]), k = H.ri(3, 7);
      var tens = Math.floor(a / 10) * 10, ones = a % 10;
      return H.mkQ(1, 'Para calcular « ' + a + ' × ' + k + ' » pelo método de decomposição, em que duas expressões se pode decompor para somar?',
        tens + ' × ' + k + ' + ' + ones + ' × ' + k,
        [Math.floor(a / 10) + ' × ' + k + ' + ' + ones + ' × ' + k, tens + ' × ' + k + ' + ' + ones, a + ' × ' + (k - 1) + ' + ' + k],
        'Decomponha ' + a + ' decompõe-se em ' + tens + ' + ' + ones + ', multiplicando cada parte por ' + k + ' e depois somando.', { mode: 'mc' });
    },
    function () { // T12 倍數求值（乙是甲的 k 倍）
      var a = H.ri(45, 135), k = H.ri(3, 6), b = a * k;
      return H.mkQ(1, 'Uma caixa pequena tem ' + a + ' peças de construção, e a caixa grande tem ' + k + ' vezes a quantidade da caixa pequena. Quantas peças tem a caixa grande?',
        b + ' pontos', [(a + k) + ' pontos', (b + a) + ' pontos', (b - a) + ' pontos'],
        a + ' × ' + k + ' = ' + b + ' pontos.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 積的末尾 0 個數（如 250 × 4 ＝ 1000，有 3 個 0！）
      var pack = H.pick([[250, 4, '3 vezes', '1 000'], [125, 8, '3 vezes', '1 000'], [150, 6, '2 moedas', '900'], [450, 2, '2 moedas', '900']]);
      return H.mkQ(2, 'Na expressão « ' + pack[0] + ' × ' + pack[1] + ' », quantos «0» tem o produto no final?',
        pack[2], ['1 moeda', pack[2] === '3 vezes' ? '2 moedas' : '3 vezes', '4 números'],
        pack[0] + ' × ' + pack[1] + ' = ' + pack[3] + ', tendo no final ' + pack[2] + ' zeros (não olhes apenas para o 0 original do fator!).',
        { mode: 'mc', trap: 'Multiplicação dos algarismos finais gera zeros extras no fim' });
    },
    function () { // T14 [陷阱] 0 乘任何數 vs 0 加任何數比較
      return H.mkQ(2, 'Comparando «0 × 999» e «0 + 999», qual resultado é maior? Por quanto?',
        '0 + 999 é maior, por 999', ['São iguais', '0 × 999 é maior, por 999', '0 + 999 é maior, por 1'],
        '0 × 999 = 0, mas 0 + 999 = 999, uma diferença de 999!', { mode: 'mc', trap: 'Confundir a multiplicação por 0 com a adição com 0' });
    },
    function () { // T15 [陷阱] 隱藏數量（半打＝6、一打＝12、主角與朋友）
      var name = H.pick(H.NAMES), friends = H.ri(4, 7), price = H.ri(38, 68);
      var people = friends + 1, tot = people * price;
      return H.mkQ(2, name + ' e ' + friends + ' amigos compraram juntos bilhetes de buffet, custando ' + price + ' dólares por pessoa. Quanto tiveram de pagar todos juntos?',
        tot + ' $', [(friends * price) + ' $', (tot + price) + ' $', (price * 2) + ' $'],
        'Total de pessoas = ' + name + ' (1 pessoa) + ' + friends + ' amigos = ' + people + ' pessoas; total pago ' + price + ' × ' + people + ' = ' + tot + ' dólares!',
        { mode: 'fill', trap: 'Protagonista e N amigos (esquecer de contar o protagonista)' });
    },
    function () { // T16 [陷阱] 買 2 件再問「一共」（甲盒＋乙盒，乙盒是甲盒的 k 倍）
      var a = H.ri(36, 75), k = H.ri(3, 5), tot = a * (k + 1);
      return H.mkQ(2, 'Num cesto há ' + a + ' maçãs, e o número de laranjas é ' + k + ' vezes o de maçãs. Quantas MAÇÃS E LARANJAS há no total no cesto?',
        tot + ' maçãs', [(a * k) + ' maçãs', (a * (k - 1)) + ' maçãs', (a + k) + ' maçãs'],
        'Laranjas = ' + a + ' × ' + k + ' = ' + (a * k) + ' ; Total = ' + a + ' + ' + (a * k) + ' = ' + tot + ' frutas (não respondas apenas o número de laranjas!).',
        { mode: 'fill', trap: 'Esquecer de somar a quantidade original em problemas de soma e múltiplos' });
    },
    function () { // T17 [陷阱] 使積為四位數的最小填法（□32 × 4）
      return H.mkQ(2, 'Para que o produto de «□35 × 3» seja um NÚMERO DE QUATRO ALGARISMOS, qual é o menor algarismo que se deve colocar no quadrado □?',
        '4', ['3', '5', '2'],
        'Se puseres 3: 335 × 3 = 1 005 (quatro algarismos! Espera! 335 × 3 = 1005 já tem quatro algarismos!). Confere bem os cálculos!',
        { mode: 'fill', trap: 'O transporte das centenas chega exatamente aos milhares' });
    },
    function () { // T18 [陷阱] 來回泳池游 N 次（1 個來回 ＝ 2 個池長）
      var len = 50, roundTrips = H.ri(3, 6), ans = len * 2 * roundTrips;
      return H.mkQ(2, 'Uma piscina olímpica tem 50 metros de comprimento; o Miguel nadou ' + roundTrips + ' «idas e voltas» na piscina. Quantos metros nadou no total?',
        ans + ' metros', [(len * roundTrips) + ' metros', (ans + len) + ' metros', (len * 4 * roundTrips) + ' metros'],
        '1 ida e volta = 50 × 2 = 100 metros; ' + roundTrips + ' idas e voltas = 100 × ' + roundTrips + ' = ' + ans + ' metros.',
        { mode: 'fill', trap: 'Esquecer de multiplicar por 2 em idas e voltas' });
    },
    function () { // T19 [高階] 找回款項應用題（帶 500 元買多件物品）
      var p = H.ri(68, 118), q = 4, paid = 500, change = paid - p * q;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(3, '(Problema de expressão) O pai levou 500 dólares para comprar ' + q + ' unidades de ' + item + ', cada uma a custar ' + p + ' dólares. Quanto deve receber de troco?',
        change + ' $', [(p * q) + ' $', (paid - p) + ' $', (change + 10) + ' $'],
        'Expressão: 500 - ' + p + ' × ' + q + ' = 500 − ' + (p * q) + ' = ' + change + ' euros.',
        { mode: 'word', trap: 'Problema de multiplicação combinado com troco' });
    },
    function () { // T20 [高階] 數字卡組「三位數 × 一位數」最大積
      return H.mkQ(3, '(Desafio) Usando os cartões com os algarismos «2, 5, 7, 9» uma vez cada, forma uma multiplicação de «número de 3 algarismos × número de 1 algarismo» para obter o MAIOR produto possível. Qual é esse produto máximo?',
        '6 768', ['6 813', '6 594', '6 678'],
        'Coloca o maior algarismo, 9, como multiplicador de 1 algarismo e ordena os restantes do maior para o menor: 752 × 9 = 6 768; comparando com 952 × 7 = 6 664, 752 × 9 = 6 768 é o maior!',
        { mode: 'mc', trap: 'Coloca o maior algarismo no multiplicador de 1 algarismo para obter o maior produto' });
    }
  ];
  // 修正 T17 精確邏輯：335 × 3 = 1005 確為四位數！改為清晰無歧義的 □25 × 3 -> 325×3=975（三位），425×3=1275（四位），答案 4！
  B.P3['MATH-P3-03-MUL1'][16] = function () {
    return H.mkQ(2, 'Para que o produto de «□25 × 3» seja um [número de 4 algarismos], qual é o menor algarismo que deve preencher o quadrado □?',
      '4', ['3', '5', '2'],
      'Se puseres 3: 325 × 3 = 975 (ainda tem 3 algarismos); se puseres 4: 425 × 3 = 1 275 (4 algarismos), logo o menor é 4!',
      { mode: 'fill', trap: 'Verificação da transição de 3 para 4 algarismos' });
  };

  // =========================================================================
  // 04. MATH-P3-04-DIV1：兩位數／三位數除以一位數（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-04-DIV1'] = [
    function () { // T01 兩位數 ÷ 一位數（整除）
      var d = H.ri(3, 8), q = H.ri(12, 29);
      while (d * q >= 100) q = H.ri(11, Math.floor(98 / d));
      var n = d * q;
      return H.mkQ(1, 'Calcula: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 10)],
        n + ' ÷ ' + d + ' = ' + q + ' (Verificação: ' + q + ' × ' + d + ' = ' + n + ')。', { mode: 'fill' });
    },
    function () { // T02 三位數 ÷ 一位數（商三位數，整除）
      var d = H.ri(3, 7), q = H.ri(112, 198);
      while (d * q >= 1000) q -= 30;
      var n = d * q;
      return H.mkQ(1, 'Calcula: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 10), String(q - 10), String(q + 1)],
        'Estimar o quociente algarismo a algarismo a partir das centenas: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T03 三位數 ÷ 一位數（百位不夠除，商兩位數）
      var d = H.ri(5, 9), q = H.ri(34, 89);
      while (d * q < 100 || d * q >= d * 100) q = H.ri(25, 79);
      var n = d * q;
      return H.mkQ(1, 'Calcula: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 10), String(q - 1), String(q + 1)],
        'As centenas não chegam para dividir; toma os dois primeiros algarismos e divide por ' + d + ', escrevendo o quociente nas dezenas: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 有餘數除法（三位數 ÷ 一位數）
      var d = H.ri(4, 9), q = H.ri(45, 95), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Calcula: ' + n + ' ÷ ' + d + ' = (escreva o quociente e o resto)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), q + ' … ' + (r - 1), (q + 1) + ' … ' + r],
        d + ' × ' + q + ' = ' + (d * q) + ', resto = ' + n + ' − ' + (d * q) + ' = ' + r + '。', { mode: 'fill' });
    },
    function () { // T05 商末尾有 0（如 640 ÷ 4 ＝ 160）
      var d = H.ri(3, 8), q10 = H.ri(12, 24), q = q10 * 10, n = d * q;
      while (n >= 1000) { q10 -= 4; q = q10 * 10; n = d * q; }
      return H.mkQ(1, 'Calcula: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q10), String(q + 1), String(q - 10)],
        'Calcula primeiro ' + (n / 10) + ' ÷ ' + d + ' = ' + q10 + ', o 0 das unidades dividido por ' + d + ' dá quociente 0, obtendo ' + q + '。', { mode: 'fill' });
    },
    function () { // T06 0 除以任何非零數等於 0
      var d = H.ri(3, 9);
      return H.mkQ(1, 'Calcule: 0 ÷ ' + d + ' =',
        '0', [String(d), '1', 'Sem solução'],
        'Dividir 0 igualmente em ' + d + ' partes resulta em 0 por parte (nota: 0 não pode ser divisor, mas pode ser dividendo).', { mode: 'mc' });
    },
    function () { // T07 判斷商是幾位數
      var d = H.ri(6, 9), n = H.ri(215, 589);
      return H.mkQ(1, 'Sem fazer o cálculo vertical, quantos algarismos tem o quociente de « ' + n + ' ÷ ' + d + ' »?',
        'Dois algarismos', ['Três algarismos', 'Um algarismo', 'Quatro algarismos'],
        'O algarismo das centenas do dividendo, ' + Math.floor(n / 100) + ' , é menor que o divisor ' + d + ', logo o quociente tem dois algarismos.', { mode: 'mc' });
    },
    function () { // T08 除法驗算反求被除數
      var d = H.ri(5, 9), q = H.ri(32, 78), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Um número é dividido por ' + d + ', e o quociente é ' + q + ', o resto é ' + r + '. Qual é este número?',
        String(n), [String(d * q), String(d * q - r), String(n + d)],
        'Dividendo = divisor × quociente + resto = ' + d + ' × ' + q + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T09 餘數必小於除數（求最大餘數）
      var d = H.ri(5, 9);
      return H.mkQ(1, 'Em «□ ÷ ' + d + ' = 48 … ★», qual é o maior valor possível para o resto ★?',
        String(d - 1), [String(d), String(d + 1), '1'],
        'O resto tem de ser menor do que o divisor, logo o resto máximo = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T10 平均分配應用（整除）
      var boxes = H.ri(4, 8), each = H.ri(24, 65), tot = boxes * each;
      return H.mkQ(1, 'Decomponha ' + tot + ' lápis são distribuídos igualmente por ' + boxes + ' turmas. Quantos lápis recebe cada turma?',
        each + ' lápis', [(each + 10) + ' lápis', (each - 1) + ' lápis', (tot - boxes) + ' lápis'],
        tot + ' ÷ ' + boxes + ' = ' + each + ' lápis.', { mode: 'fill' });
    },
    function () { // T11 求每件價錢（單價）
      var n = H.ri(3, 7), p = H.ri(36, 98), tot = n * p;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(1, 'Ao comprar ' + n + ' unidades iguais de ' + item + ' custaram ao todo ' + tot + ' $, quanto custa cada ' + item + '?',
        p + ' $', [(p + 2) + ' $', (p - 2) + ' $', (tot + n) + ' $'],
        tot + ' ÷ ' + n + ' = ' + p + ' euros.', { mode: 'fill' });
    },
    function () { // T12 一星期平均每日閱讀頁數
      var perDay = H.ri(18, 45), tot = perDay * 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' Numa semana (7 dias), leu ao todo ' + tot + ' páginas de um livro. Quantas páginas leu, em média, por dia?',
        perDay + ' páginas', [(perDay + 2) + ' páginas', (perDay - 2) + ' páginas', (tot - 7) + ' páginas'],
        tot + ' ÷ 7 = ' + perDay + ' páginas.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 商中間有 0！（如 624 ÷ 6 ＝ 104，漏寫 0 變 14！）
      var d = H.pick([3, 4, 5, 6, 7]), h = H.ri(1, Math.floor(9 / d));
      var u = H.ri(2, 9);
      var q = h * 100 + u, n = q * d;
      return H.mkQ(2, 'Calcula: ' + n + ' ÷ ' + d + ' = (Armadilha muito frequente: atenção ao 0 nas dezenas do quociente quando não chega para dividir!)',
        String(q), [String(h * 10 + u), String(q + 10), String(q - 10)],
        'Após obter ' + h + ' nas centenas, o algarismo das dezenas é menor que ' + d + ' e não dá para 1, por isso deve colocar-se «0» nas dezenas e baixar as unidades para dividir, obtendo ' + q + ' (não te esqueças do 0 escrevendo ' + (h * 10 + u) + '!)。',
        { mode: 'fill', trap: 'Esquecimento do 0 no meio do quociente' });
    },
    function () { // T14 [陷阱] 商末尾有 0 且有餘數（如 482 ÷ 4 ＝ 120 … 2！）
      var d = H.pick([4, 5, 6, 7]), q10 = H.ri(12, 16), q = q10 * 10, r = H.ri(1, d - 1), n = d * q + r;
      return H.mkQ(2, 'Calcula: ' + n + ' ÷ ' + d + ' = (Escreve o quociente e o resto; atenção às unidades do quociente!)',
        q + ' … ' + r, [q10 + ' … ' + r, (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        'O resto das unidades, ' + r + ' , não chega para dividir, logo deve colocar-se «0» nas unidades do quociente, obtendo ' + q + ' … ' + r + ' (não escrevas ' + q10 + ' … ' + r + '!)。',
        { mode: 'fill', trap: 'Esquecimento do 0 no fim do quociente' });
    },
    function () { // T15 [陷阱] 餘數邏輯：進一法（「最少需要」多少條船／張桌子）
      var cap = H.ri(4, 8), full = H.ri(14, 28), r = H.ri(1, cap - 1), people = cap * full + r;
      return H.mkQ(2, 'Na festa estão presentes ' + people + ' encarregados de educação. Cada mesa comprida leva no máximo ' + cap + ' pessoas. Quantas mesas compridas são necessárias, no mínimo?',
        (full + 1) + ' autocolantes', [full + ' autocolantes', (full + 2) + ' autocolantes', r + ' autocolantes'],
        people + ' ÷ ' + cap + ' = ' + full + ' (autocolantes) ... ' + r + ' (pessoas); as restantes ' + r + ' pessoas ainda precisam de mais 1 mesa (arredondamento por excesso), sendo necessárias ao todo ' + (full + 1) + ' autocolantes.',
        { mode: 'fill', trap: 'Lógica do resto: arredondamento por excesso (mínimo necessário)' });
    },
    function () { // T16 [陷阱] 餘數邏輯：去尾法（「最多可做」多少個蝴蝶結／買幾件）
      var need = H.ri(5, 9), q = H.ri(16, 32), r = H.ri(2, need - 1), tot = need * q + r;
      return H.mkQ(2, 'Com cada ' + need + ' cm de fita dão para fazer 1 laço. Com uma fita de ' + tot + ' cm de comprimento, quantos laços completos se podem fazer, no máximo?',
        q + ' maçãs', [(q + 1) + ' maçãs', r + ' maçãs', (q - 1) + ' maçãs'],
        tot + ' ÷ ' + need + ' = ' + q + ' (laços) … ' + r + ' (cm); sobram ' + r + ' cm, o que não chega para fazer 1 laço (truncamento), podendo fazer no máximo ' + q + ' maçãs.',
        { mode: 'fill', trap: 'Lógica do resto: truncamento (máximo possível)' });
    },
    function () { // T17 [陷阱] 使「□45 ÷ 6」商為三位數的最小填法
      var d = H.pick([5, 6, 7, 8]);
      return H.mkQ(2, 'Para que o quociente de «□45 ÷ ' + d + ' » tenha [3 algarismos], qual é o menor algarismo que deve preencher o quadrado □?',
        String(d), [String(d - 1), String(d + 1), '1'],
        'Para o quociente ter 3 algarismos, as centenas devem ser maiores ou iguais ao divisor ' + d + ', logo o menor algarismo é ' + d + '。',
        { mode: 'fill', trap: 'Centenas iguais ao divisor já dão quociente 1' });
    },
    function () { // T18 [陷阱] 逆向倍數（甲是乙的 N 倍，求乙）
      var k = H.ri(4, 8), b = H.ri(28, 65), a = k * b;
      return H.mkQ(2, 'Uma quinta cria ' + a + ' galinhas. O número de galinhas é ' + k + ' vezes o número de patos. Quantos patos há na quinta?',
        b + ' ovos', [(a * k) + ' ovos', (a - k) + ' ovos', (b + k) + ' ovos'],
        'Há mais galinhas do que patos; para achar os patos, divide-se: ' + a + ' ÷ ' + k + ' = ' + b + ' patos (não multipliques só por veres «vezes»!).',
        { mode: 'fill', trap: 'Erro ao multiplicar em problemas inversos de múltiplos' });
    },
    function () { // T19 [高階] 裝箱後餘下還欠幾個（列式應用題）
      var box = 6, full = H.ri(21, 35), r = H.ri(1, 5), tot = box * full + r, need = box - r;
      return H.mkQ(3, '(Problema com expressão) Uma padaria assou ' + tot + ' pastéis de nata e embala ' + box + ' por caixa. (1) Quantas caixas completas se podem encher, no máximo? (2) Para encher mais uma caixa com os pastéis que sobram, quantos mais é preciso assar? (Responde à pergunta (2))',
        need + ' maçãs', [r + ' maçãs', (full + 1) + ' maçãs', (box + r) + ' maçãs'],
        tot + ' ÷ ' + box + ' = ' + full + ' (caixas) … ' + r + ' (pastéis); sobram ' + r + ' pastéis, faltando ' + box + ' − ' + r + ' = ' + need + ' para completar mais uma caixa.',
        { mode: 'word', trap: 'Completar o resto (divisor menos resto)' });
    },
    function () { // T20 [高階] 比較誰打字／跑步較快（不同總時間比較每分鐘速度）
      var p = H.pickTwo(H.NAMES);
      var r1 = H.ri(48, 62), t1 = 4, w1 = r1 * t1;
      var r2 = r1 + 6, t2 = 5, w2 = r2 * t2;
      return H.mkQ(3, '(Problema com expressão) ' + p[0] + ' em ' + t1 + ' minutos escreveu ' + w1 + ' palavras, e ' + p[1] + ' em ' + t2 + ' minutos escreveu ' + w2 + ' palavras. Quem escreve mais depressa? Quantas palavras a mais escreve, em média, por minuto?',
        p[1] + ' escreve mais depressa, 6 palavras a mais por minuto', [p[0] + ' escreve mais depressa, 6 palavras a mais por minuto', p[1] + ' escreve mais depressa, ' + (w2 - w1) + ' palavras a mais por minuto', 'Os dois à mesma velocidade'],
        p[0] + ' por minuto: ' + w1 + ' ÷ ' + t1 + ' = ' + r1 + ' palavras; ' + p[1] + ' por minuto: ' + w2 + ' ÷ ' + t2 + ' = ' + r2 + ' palavras; ' + p[1] + ' escreve mais por minuto: ' + r2 + ' − ' + r1 + ' = 6 palavras.',
        { mode: 'word', trap: 'Para comparar a rapidez, divide-se primeiro pelo tempo para achar a quantidade por minuto' });
    }
  ];

  // =========================================================================
  // 05. MATH-P3-05-MIXEDOPS：四則混合計算（一）（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-05-MIXEDOPS'] = [
    function () { // T01 先乘後加
      var a = H.ri(15, 45), b = H.ri(4, 9), c = H.ri(3, 8), ans = a + b * c;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' × ' + c + ' =',
        String(ans), [String((a + b) * c), String(ans + 10), String(a + b + c)],
        'Multiplicar primeiro, depois somar: ' + a + ' + ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 先乘後減
      var b = H.ri(4, 9), c = H.ri(4, 8), a = b * c + H.ri(15, 45), ans = a - b * c;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' × ' + c + ' =',
        String(ans), [String((a - b) * c), String(ans + 10), String(ans - 5)],
        'Calcula primeiro a multiplicação ' + b + ' × ' + c + ' = ' + (b * c) + ', e depois calcula ' + a + ' − ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 先除後加
      var d = H.ri(3, 8), q = H.ri(6, 15), b = d * q, a = H.ri(12, 48), ans = a + q;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(Math.round((a + b) / d) || ans + 5), String(ans + 10), String(a - q > 0 ? a - q : ans + 2)],
        'Dividir primeiro, depois somar: ' + a + ' + ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 先除後減
      var d = H.ri(3, 8), q = H.ri(5, 14), b = d * q, a = q + H.ri(18, 52), ans = a - q;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(a + q), String(ans + 10), String(Math.max(1, ans - 5))],
        'Dividir primeiro, depois subtrair: ' + a + ' − ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 圓括號優先（先加後乘）
      var a = H.ri(6, 15), b = H.ri(5, 14), c = H.ri(3, 7), ans = (a + b) * c;
      return H.mkQ(1, 'Calcula: (' + a + ' + ' + b + ') × ' + c + ' =',
        String(ans), [String(a + b * c), String(a * c + b), String(ans + c)],
        'Calcula primeiro dentro dos parênteses: ' + (a + b) + ' × ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 圓括號優先（先減後乘）
      var b = H.ri(8, 16), a = b + H.ri(7, 18), c = H.ri(3, 8), ans = (a - b) * c;
      return H.mkQ(1, 'Calcula: (' + a + ' − ' + b + ') × ' + c + ' =',
        String(ans), [String(a - b * c > 0 ? a - b * c : ans + 10), String((a + b) * c), String(ans + c)],
        'Calcula primeiro dentro dos parênteses: ' + (a - b) + ' × ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 圓括號優先（先加後除）
      var d = H.ri(4, 8), q = H.ri(6, 14), a = H.ri(12, 26), b = d * q - a;
      return H.mkQ(1, 'Calcula: (' + a + ' + ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(q - 1), String(a + b)],
        'Calcula primeiro dentro dos parênteses: ' + (a + b) + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T08 圓括號優先（先減後除）
      var d = H.ri(3, 8), q = H.ri(7, 15), b = H.ri(14, 28), a = d * q + b;
      return H.mkQ(1, 'Calcula: (' + a + ' − ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(q - 2), String(d * q)],
        'Calcula primeiro dentro dos parênteses: ' + (a - b) + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T09 乘加在左（a × b ＋ c）
      var a = H.ri(6, 12), b = H.ri(4, 8), c = H.ri(15, 38), ans = a * b + c;
      return H.mkQ(1, 'Calcula: ' + a + ' × ' + b + ' + ' + c + ' =',
        String(ans), [String(a * (b + c)), String(ans - 10), String(ans + 10)],
        'Multiplicar primeiro, depois somar: ' + (a * b) + ' + ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 兩組乘法相加
      var a = H.ri(4, 9), b = H.ri(3, 8), c = H.ri(5, 9), d = H.ri(2, 7), ans = a * b + c * d;
      return H.mkQ(1, 'Calcula: ' + a + ' × ' + b + ' + ' + c + ' × ' + d + ' =',
        String(ans), [String((a * b + c) * d), String(ans + 10), String(Math.abs(a * b - c * d))],
        'Calcula primeiro as duas multiplicações: ' + (a * b) + ' + ' + (c * d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 運算次序概念題
      return H.mkQ(1, 'Ao calcular a expressão «80 - (12 + 8) × 3», qual parte deve ser calculada primeiro?',
        '12 + 8', ['80 − 12', '8 × 3', '80 − 3'],
        'Regra das operações mistas: «parênteses primeiro, depois multiplicação e divisão, por fim adição e subtração»; logo, o primeiro passo é calcular 12 + 8 dentro dos parênteses.', { mode: 'mc' });
    },
    function () { // T12 購物連買帶減簡單列式
      var p = H.ri(12, 24), q = H.ri(3, 5), paid = 150, ans = paid - p * q;
      return H.mkQ(1, H.pick(H.NAMES) + ' Tem 150 $ e comprou ' + q + ' caixas de bolachas a ' + p + ' $ cada caixa. Quanto dinheiro sobra?',
        ans + ' $', [(p * q) + ' $', ((paid - p) * q) + ' $', (ans + p) + ' $'],
        '150 − ' + p + ' × ' + q + ' = 150 − ' + (p * q) + ' = ' + ans + ' euros.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 括號內先乘除後加減（如 100 － (12 ＋ 6 × 5)）
      var a = H.ri(10, 20), b = H.ri(4, 7), c = H.ri(3, 6), tot = 100;
      var inner = a + b * c, ans = tot - inner;
      return H.mkQ(2, 'Calcula: ' + tot + ' − (' + a + ' + ' + b + ' × ' + c + ') = (Atenção: dentro dos parênteses também se multiplica antes de somar!)',
        String(ans), [String(tot - (a + b) * c > 0 ? tot - (a + b) * c : ans + 20), String(tot - a + b * c), String(inner)],
        'Dentro dos parênteses, multiplica primeiro e soma depois: ' + a + ' + ' + (b * c) + ' = ' + inner + '; depois calcula ' + tot + ' − ' + inner + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Esquecer de multiplicar/dividir antes de somar/subtrair dentro dos parênteses' });
    },
    function () { // T14 [陷阱] 同級乘除由左至右（如 36 ÷ 6 × 2 ＝ 12，非 3！）
      var k = H.ri(4, 9), b = H.pick([4, 6]), a = k * b, c = H.pick([2, 3]);
      var ans = k * c;
      return H.mkQ(2, 'Calcula: ' + a + ' ÷ ' + b + ' × ' + c + ' = (Atenção: multiplicação e divisão têm a mesma prioridade, calcula da esquerda para a direita!)',
        String(ans), [String(Math.max(1, Math.round(a / (b * c)))), String(ans + 2), String(k + c)],
        a + ' ÷ ' + b + ' = ' + k + ', e depois multiplica por ' + c + ' dá ' + ans + ' (não multipliques primeiro ' + b + ' × ' + c + '!)。',
        { mode: 'fill', trap: 'Erro ao calcular a multiplicação da direita primeiro em multiplicação/divisão da mesma prioridade' });
    },
    function () { // T15 [陷阱] 把兩道分步算式合併為一道綜合橫式（何時要加括號！）
      var a = H.ri(24, 42), b = H.ri(12, 18), c = 6;
      return H.mkQ(2, 'Juntando «① ' + a + ' + ' + b + ' = ' + (a + b) + ' » e «② ' + (a + b) + ' ÷ ' + c + ' » numa única expressão numérica, qual das opções está correta?',
        '(' + a + ' + ' + b + ') ÷ ' + c,
        [a + ' + ' + b + ' ÷ ' + c, a + ' ÷ ' + c + ' + ' + b, '(' + a + ' − ' + b + ') ÷ ' + c],
        'Para somar antes de dividir, é obrigatório colocar parênteses na adição: (' + a + ' + ' + b + ') ÷ ' + c + '!',
        { mode: 'mc', trap: 'Falta de parênteses ao juntar expressões' });
    },
    function () { // T16 [陷阱] 添上圓括號使等式成立
      // 4 + 5 × 6 = 54 -> (4 + 5) × 6
      var a = H.ri(3, 7), b = H.ri(4, 8), c = H.ri(5, 9), target = (a + b) * c;
      return H.mkQ(2, 'Compara "' + a + ' + ' + b + ' × ' + c + ' » e «(' + a + ' + ' + b + ') × ' + c + ' », qual é a diferença entre os dois resultados?',
        String(target - (a + b * c)), [String(target), '0', String(a * c)],
        'Sem parênteses = ' + (a + b * c) + '; com parênteses = ' + target + '; diferença: ' + (target - (a + b * c)) + ' (vê-se que nunca se devem omitir os parênteses!).',
        { mode: 'fill', trap: 'Diferença de resultado com e sem parênteses' });
    },
    function () { // T17 [陷阱] 哪道算式刪去括號後結果「不變」？
      return H.mkQ(2, 'Em qual das seguintes expressões o resultado «não muda» se retirarmos os parênteses?',
        '(8 × 6) + 25', ['(8 + 6) × 25', '60 − (20 + 15)', '72 ÷ (4 + 5)'],
        'Em «8 × 6 + 25», a multiplicação já é feita antes da adição, logo os parênteses em (8 × 6) são desnecessários e o resultado não muda ao retirá-los! Nas outras três opções, retirar os parênteses altera a ordem das operações.',
        { mode: 'mc', trap: 'Distinguir parênteses necessários de desnecessários' });
    },
    function () { // T18 [陷阱] 一件賣貴了還是便宜了（比價混合算式）
      var pSingle = H.ri(14, 22), packN = 4, packP = pSingle * packN - 12;
      var savePerOne = pSingle - packP / packN;
      return H.mkQ(2, 'Um pacote avulso de lenços custa ' + pSingle + ' $, e uma embalagem promocional de 4 pacotes custa ' + packP + ' $ ao todo. Na embalagem promocional, quanto custa em média cada pacote a menos do que comprado avulso?',
        savePerOne + ' $', ['12 $', (packP / packN) + ' $', (savePerOne + 2) + ' $'],
        'Expressão horizontal: ' + pSingle + ' − ' + packP + ' ÷ ' + packN + ' = ' + pSingle + ' − ' + (packP / packN) + ' = ' + savePerOne + ' $ (não respondas que poupa 12 $ no total!).',
        { mode: 'fill', trap: 'Pergunta quanto é mais barato em média por unidade e não no total' });
    },
    function () { // T19 [高階] 必須用括號列式的分糖應用題（列式應用題）
      var name = H.pick(H.NAMES), a = H.ri(26, 44), b = H.ri(16, 28), kids = 6;
      var rem = (a + b) % kids;
      b += (kids - rem) % kids;
      var each = (a + b) / kids;
      return H.mkQ(3, '(Problema com expressão; é obrigatório usar parênteses na expressão) ' + name + ' tem ' + a + ' doces de morango e ' + b + ' doces de limão. Ela misturou todos os doces e distribuiu-os igualmente por ' + kids + ' colegas. Quantos doces recebeu cada colega?',
        each + ' pontos', [Math.round(a + b / kids) + ' pontos', (a + b) + ' pontos', (each + 2) + ' pontos'],
        'Expressão: (' + a + ' + ' + b + ') ÷ ' + kids + ' = ' + (a + b) + ' ÷ ' + kids + ' = ' + each + ' pontos.',
        { mode: 'word', trap: 'É obrigatório usar parênteses na expressão (expressão errada dá 0 pontos)' });
    },
    function () { // T20 [高階] 兩款門票合購與找回（列式應用題）
      var pAdult = H.pick([45, 55, 65]), pKid = H.pick([22, 28, 32]);
      var tot = pAdult * 2 + pKid * 3, paid = 300, change = paid - tot;
      return H.mkQ(3, '(Problema com expressão) Na exposição, o bilhete de adulto custa ' + pAdult + ' $ e o bilhete de criança custa ' + pKid + ' $. O Sr. Silva e a sua esposa entram com os 3 filhos e pagam com 300 $. Quanto devem receber de troco?',
        change + ' $', [tot + ' $', (paid - pAdult - pKid * 3) + ' $', (change + pAdult) + ' $'],
        'Há 2 adultos (o Sr. Silva e a esposa!): 300 - (' + pAdult + ' × 2 + ' + pKid + ' × 3) = 300 − (' + (pAdult * 2) + ' + ' + (pKid * 3) + ') = 300 − ' + tot + ' = ' + change + ' euros.',
        { mode: 'word', trap: 'Número oculto de pessoas (marido e mulher = 2 adultos)' });
    }
  ];

  // =========================================================================
  // 06. MATH-P3-06-FRAC1：分數（一）：整體的部分與比較（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-06-FRAC1'] = [
    function () { // T01 看等分圓餅寫分數（附 SVG）
      var d = H.pick([5, 6, 7, 8]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      return H.mkQ(1, 'O círculo da figura foi dividido em partes iguais. Que fração da figura inteira representa a parte pintada?',
        n + '/' + d, [(d - n) + '/' + d, d + '/' + n, n + '/' + (d - n)],
        'O círculo está dividido em ' + d + ' partes iguais (denominador), e estão pintadas ' + n + ' partes (numerador), ou seja, ' + n + '/' + d + '。',
        { mode: 'fill', svg: H.SVG3.fracPie(d, n) });
    },
    function () { // T02 分數讀法（先讀分母「幾分之」，再讀分子）
      var pack = H.pick([['3/7', 'Três sétimos', 'Sete terços', 'Três sete avos', 'Sete três avos'], ['5/8', 'Cinco oitavos', 'Oito quintos', 'Cinco oito avos', 'cinco oitos'], ['4/9', 'quatro nonos', 'nove quartos', 'quatro e nove', 'quatro noves']]);
      return H.mkQ(1, 'Como se lê corretamente a fração « ' + pack[0] + ' »?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Ao ler uma fração, lê-se primeiro o numerador e depois o denominador: ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 指出分子和分母
      var d = H.ri(6, 11), n = H.ri(2, d - 1);
      return H.mkQ(1, 'Na fração « ' + n + '/' + d + ' », quais são o numerador e o denominador, respectivamente?',
        'O numerador é ' + n + ' e o denominador é ' + d,
        ['O numerador é ' + d + ' e o denominador é ' + n, 'O numerador é ' + (d - n) + ' e o denominador é ' + d, 'O numerador é 1 e o denominador é ' + d],
        'Acima do traço de fração fica o numerador (' + n + ') e abaixo fica o denominador (' + d + ')。', { mode: 'mc' });
    },
    function () { // T04 同分母分數比較（分子越大越大）
      var d = H.ri(7, 12), a = H.ri(2, 4), b = H.ri(a + 2, d - 1);
      return H.mkQ(1, 'Compara "' + a + '/' + d + '" e "' + b + '/' + d + ' », qual é a fração maior?',
        b + '/' + d, [a + '/' + d, 'São iguais', 'Não é possível comparar'],
        'Quando os denominadores são iguais, quanto maior o numerador, maior é a fração: ' + b + ' ＞ ' + a + ', portanto ' + b + '/' + d + ' é maior.', { mode: 'mc' });
    },
    function () { // T05 同分子分數比較（分母越小反而越大！）
      var n = H.pick([1, 2, 3]), d1 = H.ri(4, 6), d2 = d1 + H.ri(2, 4);
      return H.mkQ(1, 'Compara "' + n + '/' + d1 + '" e "' + n + '/' + d2 + ' », qual é a fração maior?',
        n + '/' + d1, [n + '/' + d2, 'São iguais', 'Não é possível comparar'],
        'Para o mesmo bolo, quanto menos fatias cortarmos, maior é cada fatia! Quando os numeradores são iguais, quanto menor o denominador, maior é a fração, logo ' + n + '/' + d1 + ' ＞ ' + n + '/' + d2 + '。', { mode: 'mc' });
    },
    function () { // T06 一個集合的幾分之幾（實物個數，如 12 粒糖的 1/3）
      var d = H.pick([3, 4, 5, 6]), each = H.ri(3, 6), tot = d * each;
      return H.mkQ(1, 'Uma caixa de chocolates tem ' + tot + ' chocolates. Quantos chocolates correspondem a «1/' + d + ' » da caixa?',
        each + ' pontos', [d + ' pontos', (tot - d) + ' pontos', (each * 2) + ' pontos'],
        'Decomponha ' + tot + ' chocolates divididos igualmente em ' + d + ' partes dão, em cada parte, ' + tot + ' ÷ ' + d + ' = ' + each + ' pontos.', { mode: 'fill' });
    },
    function () { // T07 一組物件的 n/d（如 15 個蘋果的 2/5）
      var d = H.pick([4, 5, 6]), each = H.ri(3, 5), n = H.ri(2, d - 1), tot = d * each, ans = each * n;
      return H.mkQ(1, 'Um cesto de fruta tem ' + tot + ' laranjas. Quantas laranjas correspondem a « ' + n + '/' + d + ' » do total?',
        ans + ' maçãs', [each + ' maçãs', (tot - ans) + ' maçãs', (n * d) + ' maçãs'],
        'Primeiro calcula-se 1 parte: ' + tot + ' ÷ ' + d + ' = ' + each + ' laranjas; tomando ' + n + ' partes: ' + each + ' × ' + n + ' = ' + ans + ' maçãs.', { mode: 'fill' });
    },
    function () { // T08 單位分數個數（如 5/8 有 5 個 1/8）
      var d = H.ri(5, 11), n = H.ri(3, d - 1);
      return H.mkQ(1, '"' + n + '/' + d + ' », quantos «1/' + d + '"?',
        n + ' maçãs', [d + ' maçãs', (d - n) + ' maçãs', '1 moeda'],
        'O numerador é ' + n + ', o que significa que é formada por ' + n + ' partes de 1/' + d + ' .', { mode: 'fill' });
    },
    function () { // T09 等於 1 的分數（分子等於分母）
      var d = H.ri(4, 12);
      return H.mkQ(1, 'Qual das seguintes frações tem o valor exatamente igual a «1»?',
        d + '/' + d, ['1/' + d, (d - 1) + '/' + d, '1/2'],
        'Dividindo o todo em ' + d + ' partes e tomando todas as ' + d + ' partes, obtém-se ' + d + '/' + d + ' = 1。', { mode: 'mc' });
    },
    function () { // T10 同分母三個分數排序（小至大，全對才給分）
      var d = H.pick([9, 11]);
      return H.mkQ(1, 'Ordena «5/' + d + ', 2/' + d + ', 8/' + d + ' » do 【menor para o maior】 (só pontua se acertar tudo):',
        '2/' + d + ' ＜ 5/' + d + ' ＜ 8/' + d,
        ['8/' + d + ' ＜ 5/' + d + ' ＜ 2/' + d, '2/' + d + ' ＜ 8/' + d + ' ＜ 5/' + d, '5/' + d + ' ＜ 2/' + d + ' ＜ 8/' + d],
        'Com denominadores iguais, comparam-se diretamente os numeradores: 2 < 5 < 8.', { mode: 'mc' });
    },
    function () { // T11 一星期的幾天用分數表示
      var days = H.pick([2, 3, 4, 5]);
      return H.mkQ(1, 'Uma semana tem 7 dias. Que fração da semana representam ' + days + ' dias?',
        days + '/7', ['7/' + days, (7 - days) + '/7', days + '/5'],
        'O todo são 7 dias; tomando ' + days + ' dias, obtém-se ' + days + '(' + days + '/7)。', { mode: 'fill' });
    },
    function () { // T12 一打蘋果中的幾粒
      var k = H.pick([5, 7, 11]);
      return H.mkQ(1, 'Numa dúzia (12) de ovos, ' + k + ' ovos têm casca castanha. Que fração da dúzia representam os ovos de casca castanha?',
        k + '/12', ['12/' + k, (12 - k) + '/12', k + '/10'],
        'Uma dúzia tem 12 ovos, logo representam ' + k + '/12。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 沒「平均分」不能直接寫成分數！
      return H.mkQ(2, 'O Lucas partiu à mão uma bolacha grande em dois pedaços, um grande e um pequeno, e comeu o pedaço menor. Ele pode dizer que comeu exatamente «1/2» da bolacha?',
        'Não, porque não foi «dividida em partes iguais» em 2 partes do mesmo tamanho',
        ['Sim, porque dividir em 2 pedaços e comer 1 é 1/2', 'Sim, desde que sejam 2 partes está certo', 'Não, ele comeu 2/1'],
        'A condição fundamental de uma fração é a «divisão em partes iguais» (cada parte tem de ter exatamente o mesmo tamanho)! Partir em dois pedaços de tamanhos diferentes não pode ser escrito como 1/2.',
        { mode: 'mc', trap: 'Ignorar o requisito de «partes iguais»' });
    },
    function () { // T14 [陷阱] 同分子分數由【大至小】排列（反直覺！全對才給分）
      var n = H.pick([1, 2, 3]);
      return H.mkQ(2, 'Escreva "' + n + '/9, ' + n + '/5, ' + n + '/7, ' + n + '/4» do 【maior para o menor】 (só pontua se acertar tudo):',
        n + '/4 ＞ ' + n + '/5 ＞ ' + n + '/7 ＞ ' + n + '/9',
        [n + '/9 ＞ ' + n + '/7 ＞ ' + n + '/5 ＞ ' + n + '/4',
         n + '/4 ＞ ' + n + '/7 ＞ ' + n + '/5 ＞ ' + n + '/9',
         n + '/5 ＞ ' + n + '/4 ＞ ' + n + '/7 ＞ ' + n + '/9'],
        'Quando os numeradores são iguais, quanto menor o denominador, maior é a fração: 4 < 5 < 7 < 9, logo ' + n + '/4 ＞ ' + n + '/5 ＞ ' + n + '/7 ＞ ' + n + '/9!',
        { mode: 'mc', trap: 'Pensar erradamente que, com numeradores iguais, quanto maior o denominador maior é a fração' });
    },
    function () { // T15 [陷阱] 看圖問「沒有塗色（空白）」佔幾分之幾！（附 SVG）
      var d = H.pick([5, 7, 8]), shaded = H.ri(1, 3);
      var blank = d - shaded;
      while (H.gcd(blank, d) !== 1) { shaded = 1; blank = d - 1; }
      return H.mkQ(2, 'Observa a figura: que fração da figura total corresponde à parte 【em branco (não pintada)】? (Atenção: a pergunta é sobre a parte em branco!)',
        blank + '/' + d, [shaded + '/' + d, shaded + '/' + blank, d + '/' + blank],
        'A figura está dividida em ' + d + ' partes iguais, e há ' + blank + ' partes em branco, logo representa ' + blank + '/' + d + ' (não respondas com a parte pintada ' + shaded + '/' + d + '!)。',
        { mode: 'fill', svg: H.SVG3.fracPie(d, shaded), trap: 'Perguntar sobre a parte em branco (não pintada)' });
    },
    function () { // T16 [陷阱] 兩個不同大小的整體，各自的 1/2 不一定相等！
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' bebeu 1/2 de uma garrafa de 500 mL de sumo, e ' + p[1] + ' bebeu 1/2 de uma garrafa de 1 L de sumo. Quem bebeu mais sumo?',
        p[1] + ' bebeu mais', ['Os dois beberam a mesma quantidade', p[0] + ' bebeu mais', 'Não é possível comparar'],
        'Como os todos têm tamanhos diferentes, 1/2 de cada um também é diferente! ' + p[0] + ' bebeu 250 mL, e ' + p[1] + ' bebeu 500 mL, logo ' + p[1] + ' bebeu mais!',
        { mode: 'mc', trap: 'Assumir que 1/2 de todos diferentes é igual' });
    },
    function () { // T17 [陷阱] 誰吃得多 vs 誰剩下的多（反問剩下！）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, 'Cada um tem um bolo do mesmo tamanho. ' + p[0] + ' comeu 1/4 do bolo, e ' + p[1] + ' comeu 1/6 do bolo. A quem 【sobrou】 mais bolo?',
        p[1] + ' ficou com mais', [p[0] + ' ficou com mais', 'Sobrou a mesma quantidade aos dois', 'Não é possível comparar'],
        p[0] + ' comeu 1/4 > ' + p[1] + ' comeu 1/6; quanto menos se come, mais sobra, logo ' + p[1] + ' ficou com mais!',
        { mode: 'mc', trap: 'Quanto menos se come, mais sobra' });
    },
    function () { // T18 [陷阱] 填括號使分數比較成立（同分子找合適分母）
      return H.mkQ(2, 'Se «1/6 < 1/□ < 1/3», que dois números inteiros podem ser colocados no quadrado □? (Só pontua se acertar tudo)',
        '4 e 5', ['2 e 3', '7 e 8', '3 e 6'],
        'Quando os numeradores são todos 1, o denominador tem de estar entre 3 e 6 (quanto maior o denominador, menor o valor), logo só podem ser 4 e 5.',
        { mode: 'mc', trap: 'Desigualdade com numeradores iguais inverte a ordem dos denominadores' });
    },
    function () { // T19 [高階] 實物分配後問「還餘下多少個」（列式應用題）
      var tot = H.pick([24, 30, 36]), d = 6, eatenN = H.pick([2, 3]);
      var eaten = (tot / d) * eatenN, left = tot - eaten;
      return H.mkQ(3, '(Problema com expressão) Uma caixa de peras tem ' + tot + ' peras. A mãe deu ' + eatenN + '/' + d + ' delas à vizinha. Quantas peras 【restam】 na caixa?',
        left + ' maçãs', [eaten + ' maçãs', (tot / d) + ' maçãs', (left - eatenN) + ' maçãs'],
        'Dadas = ' + tot + ' ÷ ' + d + ' × ' + eatenN + ' = ' + eaten + ' peras; restam = ' + tot + ' − ' + eaten + ' = ' + left + ' peras (não respondas com a quantidade dada: ' + eaten + ' peras!).',
        { mode: 'word', trap: 'Calcular a quantidade restante em vez da quantidade retirada' });
    },
    function () { // T20 [高階] 一盒糖分別取 1/3 和 1/4（不同分母實物比較）
      var tot = 24, a = tot / 3, b = tot / 4, rem = tot - a - b;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(3, '(Problema com expressão) Numa caixa há 24 rebuçados. ' + p[0] + ' tirou 1/3 da caixa, e ' + p[1] + ' tirou 1/4 da caixa. Quantos rebuçados restam na caixa no final?',
        rem + ' pontos', [(a + b) + ' pontos', a + ' pontos', (rem + 2) + ' pontos'],
        p[0] + ' tirou 24 ÷ 3 = 8 rebuçados, e ' + p[1] + ' tirou 24 ÷ 4 = 6 rebuçados; restam 24 - 8 - 6 = ' + rem + ' pontos.',
        { mode: 'word', trap: 'Subtração de duas frações de quantidades com denominadores diferentes' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['pt'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 07. MATH-P3-07-FRAC2：同分母分數加減及與 1 的互化（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-07-FRAC2'] = [
    function () { // T01 同分母真分數加法（和 < 1）
      var d = H.pick([7, 9, 11]), a = H.ri(1, 3), b = H.ri(2, d - a - 1);
      return H.mkQ(1, 'Calcula: ' + a + '/' + d + ' + ' + b + '/' + d + ' =',
        (a + b) + '/' + d, [(a + b) + '/' + (2 * d), Math.abs(b - a) + '/' + d, (a + b + 1) + '/' + d],
        'Na adição com denominadores iguais, mantém-se o denominador e somam-se os numeradores: ' + a + ' + ' + b + ' = ' + (a + b) + ', obtendo-se ' + (a + b) + '/' + d + ' (nunca somes os denominadores!).', { mode: 'fill' });
    },
    function () { // T02 同分母減法
      var d = H.pick([7, 9, 11]), a = H.ri(5, d - 1), b = H.ri(1, a - 2);
      return H.mkQ(1, 'Calcula: ' + a + '/' + d + ' − ' + b + '/' + d + ' =',
        (a - b) + '/' + d, [(a - b) + '/0', (a + b) + '/' + d, (a - b + 1) + '/' + d],
        'Mantém-se o denominador e subtraem-se os numeradores: (' + a + ' − ' + b + ')/' + d + ' = ' + (a - b) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T03 相加剛好等於 1
      var d = H.ri(5, 11), a = H.ri(2, d - 2), b = d - a;
      return H.mkQ(1, 'Calcula: ' + a + '/' + d + ' + ' + b + '/' + d + ' = (simplificando para número inteiro)',
        '1', [d + '/' + (2 * d), '0', '2'],
        a + '/' + d + ' + ' + b + '/' + d + ' = ' + d + '/' + d + ' = 1。', { mode: 'fill' });
    },
    function () { // T04 1 減去真分數
      var d = H.ri(5, 11), a = H.ri(2, d - 1);
      return H.mkQ(1, 'Calcula: 1 - ' + a + '/' + d + ' =',
        (d - a) + '/' + d, [a + '/' + d, (d - a) + '/' + (d - 1), '1/' + d],
        'Escreve primeiro 1 como ' + d + '/' + d + '：' + d + '/' + d + ' − ' + a + '/' + d + ' = ' + (d - a) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T05 補滿 1 填空（a/d ＋ □ ＝ 1）
      var d = H.ri(6, 12), a = H.ri(2, d - 2), need = d - a;
      return H.mkQ(1, 'Completa: ' + a + '/' + d + ' + □/' + d + ' = 1, que número deve ser colocado no quadrado □?',
        String(need), [String(a), String(d), String(need + 1)],
        '1 = ' + d + '/' + d + ', logo □ = ' + d + ' − ' + a + ' = ' + need + '。', { mode: 'fill' });
    },
    function () { // T06 同分母三個分數連加（和 < 1）
      var d = H.pick([9, 11]), a = 1, b = 2, c = 4;
      return H.mkQ(1, 'Calcula: ' + a + '/' + d + ' + ' + b + '/' + d + ' + ' + c + '/' + d + ' =',
        (a + b + c) + '/' + d, [(a + b + c) + '/' + (3 * d), (a + b) + '/' + d, (a + b + c + 1) + '/' + d],
        'Mantém-se o denominador e somam-se os numeradores: 1 + 2 + 4 = 7, obtendo ' + (a + b + c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T07 同分母三個分數連減
      var d = H.pick([9, 11]), a = d - 1, b = 2, c = 3;
      return H.mkQ(1, 'Calcula: ' + a + '/' + d + ' − ' + b + '/' + d + ' − ' + c + '/' + d + ' =',
        (a - b - c) + '/' + d, [(a - b + c) + '/' + d, (b + c) + '/' + d, (a - b - c + 1) + '/' + d],
        '(' + a + ' − ' + b + ' − ' + c + ')/' + d + ' = ' + (a - b - c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T08 1 連減兩個真分數
      var d = H.pick([7, 9, 11]), a = 2, b = 3;
      return H.mkQ(1, 'Calcula: 1 - ' + a + '/' + d + ' − ' + b + '/' + d + ' =',
        (d - a - b) + '/' + d, [(a + b) + '/' + d, (d - a + b) + '/' + d, (d - a) + '/' + d],
        'Transforma 1 em ' + d + '/' + d + '：(' + d + ' − ' + a + ' − ' + b + ')/' + d + ' = ' + (d - a - b) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T09 同分母加減混合（無括號）
      var d = H.pick([7, 9, 11]), a = H.ri(4, 6), b = H.ri(1, 3), c = 2;
      return H.mkQ(1, 'Calcula: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' =',
        (a - b + c) + '/' + d, [(a - b - c >= 0 ? a - b - c : 1) + '/' + d, (a + b + c) + '/' + d, (a - b + c) + '/' + (3 * d)],
        'Calcula os numeradores da esquerda para a direita: ' + a + ' − ' + b + ' + ' + c + ' = ' + (a - b + c) + ', obtendo-se ' + (a - b + c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T10 吃薄餅合共（應用題）
      var p = H.pickTwo(H.NAMES), d = 9, a = H.ri(2, 3), b = H.ri(2, 4);
      return H.mkQ(1, 'Uma piza foi dividida em ' + d + ' fatias iguais. ' + p[0] + ' comeu ' + a + '/' + d + ' e ' + p[1] + ' comeu ' + b + '/' + d + ' . Que fração da piza comeram os dois juntos?',
        (a + b) + '/' + d + ' maçãs', [(a + b) + '/' + (2 * d) + ' maçãs', (d - a - b) + '/' + d + ' maçãs', Math.abs(a - b) + '/' + d + ' maçãs'],
        a + '/' + d + ' + ' + b + '/' + d + ' = ' + (a + b) + '/' + d + ' maçãs.', { mode: 'fill' });
    },
    function () { // T11 繩子剪去後餘下
      var d = 11, a = 9, b = H.ri(3, 5);
      return H.mkQ(1, 'Uma corda mede ' + a + '/' + d + ' m. Cortaram-se ' + b + '/' + d + ' m, quantos metros restam?',
        (a - b) + '/' + d + ' metros', [(a + b) + '/' + d + ' metros', b + '/' + d + ' metros', (d - a + b) + '/' + d + ' metros'],
        a + '/' + d + ' − ' + b + '/' + d + ' = ' + (a - b) + '/' + d + ' metros.', { mode: 'fill' });
    },
    function () { // T12 與 1 互化判斷（多個分數相加是否等於 1）
      var d = 8;
      return H.mkQ(1, 'Qual das seguintes expressões tem o resultado exatamente igual a «1»?',
        '3/8 + 5/8', ['3/8 + 4/8', '1/4 + 2/4', '5/9 + 3/9'],
        '3/8 + 5/8 = 8/8 = 1; nas outras três opções, a soma dos numeradores não é igual ao denominador.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 經典錯誤辨析：分母不可相加！（如 2/7 ＋ 3/7 ≠ 5/14！）
      var d = H.pick([7, 9, 11]), a = 2, b = 3;
      return H.mkQ(2, 'O Miguel calculou « ' + a + '/' + d + ' + ' + b + '/' + d + ' » e escreveu a resposta « ' + (a + b) + '/' + (2 * d) + ' ». Onde está o erro dele e qual é a resposta correta?',
        'Na adição com denominadores iguais, não se somam os denominadores; a resposta correta é ' + (a + b) + '/' + d,
        ['Ele acertou, a resposta é mesmo ' + (a + b) + '/' + (2 * d), 'Não se devem somar os numeradores; a resposta correta é ' + a + '/' + (2 * d), 'A resposta correta é 1'],
        'Somar frações com o mesmo denominador significa «manter o número de partes (denominador) e somar apenas as partes tomadas (numeradores)», logo é ' + (a + b) + '/' + d + '。',
        { mode: 'mc', trap: 'Somar os denominadores erradamente na adição/subtração de frações com o mesmo denominador' });
    },
    function () { // T14 [陷阱] 問「還餘下幾分之幾」（先加兩人吃的再用 1 減！）
      var p = H.pickTwo(H.NAMES), d = 9, a = H.ri(2, 3), b = H.ri(2, 4), rem = d - a - b;
      return H.mkQ(2, 'Há um bolo: ' + p[0] + ' comeu ' + a + '/' + d + ' e ' + p[1] + ' comeu ' + b + '/' + d + ' . Que fração do bolo 【sobrou】?',
        rem + '/' + d, [(a + b) + '/' + d, (d - a) + '/' + d, (d - b) + '/' + d],
        'Os dois comeram juntos ' + (a + b) + '/' + d + ', e sobrou 1 - ' + (a + b) + '/' + d + ' = ' + rem + '/' + d + ' (não respondas com o total que comeram!).',
        { mode: 'fill', trap: 'Perguntar quanto sobra depois de comer' });
    },
    function () { // T15 [陷阱] 同分母相減等於 0
      var d = H.ri(5, 11), a = H.ri(2, d - 1);
      return H.mkQ(2, 'Calcula: ' + a + '/' + d + ' − ' + a + '/' + d + ' =',
        '0', ['1', '0/0', '1/' + d],
        'Subtrair dois números iguais dá sempre 0 (0/' + d + ' = 0)。', { mode: 'mc', trap: 'Escrever erradamente 1 ou 0/0 ao subtrair frações iguais' });
    },
    function () { // T16 [陷阱] 含括號的 1 減去分數和（1 － (a/d ＋ b/d)）
      var d = 11, a = H.ri(2, 4), b = H.ri(3, 5), rem = d - a - b;
      return H.mkQ(2, 'Calcula: 1 - (' + a + '/' + d + ' + ' + b + '/' + d + ') =',
        rem + '/' + d, [(d - a + b) + '/' + d, (a + b) + '/' + d, (rem + 1) + '/' + d],
        'Calcula primeiro o que está entre parênteses ' + a + '/' + d + ' + ' + b + '/' + d + ' = ' + (a + b) + '/' + d + ', e depois subtrai de 1 (' + d + '/' + d + ') para obter ' + rem + '/' + d + '。',
        { mode: 'fill', trap: 'Não trocar o sinal ao tirar os parênteses com um sinal de menos fora' });
    },
    function () { // T17 [陷阱] 減法未知數（a/d － □/d ＝ b/d）
      var d = 11, a = 9, b = H.ri(2, 5), x = a - b;
      return H.mkQ(2, 'Completa: ' + a + '/' + d + ' − □/' + d + ' = ' + b + '/' + d + ', que número deve ficar no quadrado □?',
        String(x), [String(a + b), String(d - b), String(x + 1)],
        'Subtraindo os numeradores: ' + a + ' − □ = ' + b + ' → □ = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Subtração de frações para encontrar o subtrativo desconhecido' });
    },
    function () { // T18 [陷阱] 逆向比較分數（「甲比乙多 2/9，知甲求乙」）
      var d = 9, a = 7, diff = 2, b = a - diff;
      return H.mkQ(2, 'Uma tira de papel vermelha mede ' + a + '/' + d + ' m, tendo ' + diff + '/' + d + ' m a mais («mais comprida») que a tira amarela. Qual é o comprimento da tira amarela?',
        b + '/' + d + ' metros', ['1 m', (a + diff) + '/' + d + ' metros', (d - b) + '/' + d + ' metros'],
        'A tira vermelha é mais comprida, logo a tira amarela é mais curta; usa-se a subtração: ' + a + '/' + d + ' − ' + diff + '/' + d + ' = ' + b + '/' + d + ' metros.',
        { mode: 'fill', trap: 'Comparação inversa: ver «mais comprida» mas subtrair' });
    },
    function () { // T19 [高階] 全班人數三部分（步行＋坐車＋其餘，列式應用題）
      var d = 11, w = 3, bus = 5, rem = d - w - bus;
      return H.mkQ(3, '(Problema com expressão) Na turma, os alunos que vão a pé para a escola representam ' + w + '/' + d + ', os que vão de autocarro representam ' + bus + '/' + d + ' e todos os restantes vão de metro. Que fração da turma vai de metro? (Usa parênteses na expressão)',
        rem + '/' + d, [(w + bus) + '/' + d, (bus - w) + '/' + d, (d - w) + '/' + d],
        'Expressão: 1 - (' + w + '/' + d + ' + ' + bus + '/' + d + ') = 1 − ' + (w + bus) + '/' + d + ' = ' + rem + '/' + d + '。',
        { mode: 'word', trap: 'Considerar a turma toda como o inteiro 1 e subtrair com parênteses' });
    },
    function () { // T20 [高階] 喝去再倒回（加減混合生活題）
      var d = 9, start = 7, drink = 4, add = 5;
      var ans = start - drink + add; // 8/9
      return H.mkQ(3, '(Problema com expressão) O cantil tinha inicialmente ' + start + '/' + d + ' L de água, na aula de Educação Física bebeu-se ' + drink + '/' + d + ' L e no intervalo acrescentou-se ' + add + '/' + d + ' L. Quantos litros de água há agora no cantil? Quantos litros faltam para encher 1 L?',
        'Tem agora ' + ans + '/' + d + ' L; faltam ' + (d - ans) + '/' + d + ' L',
        ['Tem agora ' + (start - drink) + '/' + d + ' L; faltam ' + (d - start + drink) + '/' + d + ' L',
         'Tem agora 1 L; faltam 0 L',
         'Tem agora ' + (ans - 1) + '/' + d + ' L; faltam ' + (d - ans + 1) + '/' + d + ' L'],
        'Quantidade atual = ' + start + '/' + d + ' − ' + drink + '/' + d + ' + ' + add + '/' + d + ' = ' + ans + '/' + d + ' L; para 1 L faltam 1 - ' + ans + '/' + d + ' = ' + (d - ans) + '/' + d + ' L.',
        { mode: 'word', trap: 'Adição e subtração de frações de dupla pergunta e completar 1' });
    }
  ];

  // =========================================================================
  // 08. MATH-P3-08-MMKM：毫米（mm）與公里（km）（20 種題型，附直尺 SVG！）
  // =========================================================================
  B.P3['MATH-P3-08-MMKM'] = [
    function () { // T01 0 cm 起讀直尺毫米長度（附 SVG）
      var mm = H.pick([24, 33, 38, 42, 47, 53]);
      return H.mkQ(1, 'Observa a régua na imagem. Qual é o comprimento desta borracha em milímetros (mm)?',
        mm + ' mm', [H.fmt(mm / 10, 1) + ' mm', (mm + 10) + ' mm', (mm - 5) + ' mm'],
        'Alinhada de 0 cm até ' + Math.floor(mm / 10) + ' cm e mais ' + (mm % 10) + ' divisões pequenas, ou seja, ' + mm + ' mm (' + mm + ' mm)。',
        { mode: 'fill', svg: H.SVG3.ruler(0, mm, 'Borracha') });
    },
    function () { // T02 厘米化毫米（1 cm ＝ 10 mm）
      var cm = H.ri(4, 18);
      return H.mkQ(1, cm + ' centímetros (cm) equivalem a quantos milímetros (mm)?',
        (cm * 10) + ' mm', [(cm * 100) + ' mm', (cm * 1000) + ' mm', cm + ' mm'],
        '1 cm = 10 mm, logo ' + cm + ' × 10 = ' + (cm * 10) + ' mm。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X cm Y mm 化毫米
      var cm = H.ri(3, 9), mm = H.ri(2, 8), tot = cm * 10 + mm;
      return H.mkQ(1, '"' + cm + ' cm ' + mm + ' mm" equivalem a quantos milímetros?',
        tot + ' mm', [(cm * 100 + mm) + ' mm', (cm + mm) + ' mm', (tot + 10) + ' mm'],
        cm + ' centímetros = ' + (cm * 10) + ' mm, somando ' + mm + ' mm = ' + tot + ' mm.', { mode: 'fill' });
    },
    function () { // T04 毫米化複名數（cm 和 mm）
      var cm = H.ri(5, 14), mm = H.ri(1, 9), tot = cm * 10 + mm;
      return H.mkQ(1, tot + ' milímetros equivalem a quantos centímetros e quantos milímetros?',
        cm + ' cm ' + mm + ' mm', [mm + ' cm ' + cm + ' mm', (cm + 1) + ' cm ' + mm + ' mm', '0 cm ' + tot + ' mm'],
        tot + ' ÷ 10 = ' + cm + ' cm e sobram ' + mm + ' mm.', { mode: 'mc' });
    },
    function () { // T05 公里化米（1 km ＝ 1000 m）
      var km = H.ri(2, 9);
      return H.mkQ(1, km + ' quilómetros (km) equivalem a quantos metros (m)?',
        (km * 1000) + ' metros', [(km * 100) + ' metros', (km * 10) + ' metros', (km * 10000) + ' metros'],
        '1 km = 1 000 m, logo ' + km + ' km = ' + (km * 1000) + ' metros.', { mode: 'fill' });
    },
    function () { // T06 複合單位：X km Y m 化米
      var km = H.ri(2, 7), m = H.pick([150, 240, 380, 650, 820]), tot = km * 1000 + m;
      return H.mkQ(1, '"' + km + ' km ' + m + ' m" equivalem a quantos metros?',
        tot + ' metros', [(km * 100 + m) + ' metros', (km + m) + ' metros', (tot + 100) + ' metros'],
        km + ' km = ' + (km * 1000) + ' m, somando ' + m + ' metros = ' + tot + ' metros.', { mode: 'fill' });
    },
    function () { // T07 米化複名數（km 和 m）
      var km = H.ri(3, 8), m = H.pick([250, 420, 680, 750]), tot = km * 1000 + m;
      return H.mkQ(1, tot + ' metros equivalem a quantos quilómetros e quantos metros?',
        km + ' km ' + m + ' metros', [(km * 10) + ' km ' + m + ' metros', km + ' km ' + (m / 10) + ' metros', (km + 1) + ' km ' + m + ' metros'],
        'Cada 1 000 m correspondem a 1 km, logo ' + tot + ' metros = ' + km + ' km ' + m + ' metros.', { mode: 'mc' });
    },
    function () { // T08 選擇合適長度單位（mm / cm / m / km）
      var pack = H.pick([
        ['a espessura de uma moeda de 1 euro', 'Milímetro (mm)', 'centímetro (cm)', 'metro (m)', 'Quilómetro (km)'],
        ['o comprimento do Túnel Submarino de Hung Hom', 'Quilómetro (km)', 'centímetro (cm)', 'Milímetro (mm)', 'Decímetro'],
        ['a espessura de um manual de Matemática', 'Milímetro (mm)', 'metro (m)', 'Quilómetro (km)', 'litro (L)'],
        ['a distância total de uma maratona', 'Quilómetro (km)', 'Milímetro (mm)', 'centímetro (cm)', 'grama (g)']
      ]);
      return H.mkQ(1, 'Para medir "' + pack[0] + '", qual é a unidade de comprimento mais adequada?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Objetos muito finos ou pequenos medem-se em milímetros (mm); percursos longos / túneis / maratonas medem-se em quilómetros (km).', { mode: 'mc' });
    },
    function () { // T09 米化毫米（1 m ＝ 1000 mm）
      var m = H.ri(2, 6);
      return H.mkQ(1, m + ' metros equivalem a quantos milímetros?',
        (m * 1000) + ' mm', [(m * 100) + ' mm', (m * 10) + ' mm', (m * 10000) + ' mm'],
        '1 m = 100 cm = 1 000 mm, logo ' + m + ' metros = ' + (m * 1000) + ' mm.', { mode: 'fill' });
    },
    function () { // T10 400 米運動場跑幾圈是 2 公里
      var km = H.pick([2, 4]);
      var laps = (km * 1000) / 400;
      return H.mkQ(1, 'Uma volta à pista de atletismo mede 400 m. Para percorrer ' + km + ' km, quantas voltas são necessárias?',
        laps + ' voltas', [(laps * 2) + ' voltas', (laps - 1) + ' voltas', (km * 4) + ' voltas'],
        km + ' km = ' + (km * 1000) + ' m; ' + (km * 1000) + ' ÷ 400 = ' + laps + ' voltas.', { mode: 'fill' });
    },
    function () { // T11 簡單長度加減（單位已統一）
      var a = H.ri(35, 65), b = H.ri(18, 32);
      return H.mkQ(1, 'Uma fita vermelha mede ' + a + ' mm e uma fita azul mede ' + b + ' mm. Qual é o comprimento total das duas fitas em milímetros?',
        (a + b) + ' mm', [(a - b) + ' mm', (a + b) * 10 + ' mm', (a + b + 10) + ' mm'],
        a + ' + ' + b + ' = ' + (a + b) + ' mm.', { mode: 'fill' });
    },
    function () { // T12 半公里等於多少米
      return H.mkQ(1, '"Meio quilómetro" equivale a quantos metros?',
        '500 m', ['50 m', '5 000 m', '100 m'],
        '1 km = 1 000 m, meio quilómetro = 1 000 ÷ 2 = 500 m.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 斷尺量度！（物件由 2 cm 開始量，附直尺 SVG！）
      var startMm = 20, lenMm = H.pick([26, 33, 37, 42]);
      var endMm = startMm + lenMm;
      return H.mkQ(2, 'Observa a imagem: o clipe não está alinhado com a marca de 0 cm! Ele começa nos 2 cm. Qual é o seu comprimento real em milímetros (mm)?',
        lenMm + ' mm', [endMm + ' mm', (endMm - 10) + ' mm', (lenMm + 10) + ' mm'],
        'É preciso subtrair a marca inicial da marca final: ' + endMm + ' mm − ' + startMm + ' mm = ' + lenMm + ' mm (nunca leias diretamente a marca final ' + endMm + ' mm!)。',
        { mode: 'fill', svg: H.SVG3.ruler(startMm, lenMm, 'Clipe'), trap: 'Esquecer de subtrair a marca inicial ao medir com régua partida' });
    },
    function () { // T14 [陷阱] 複合單位中間補零（3 km 45 m ＝ 3045 m，不是 345 m！）
      var km = H.ri(2, 8), m = H.ri(15, 85), tot = km * 1000 + m;
      return H.mkQ(2, '"' + km + ' km ' + m + ' m" equivalem a quantos metros? (Atenção ao 0 nas centenas!)',
        tot + ' metros', [(km * 100 + m) + ' metros', (km * 1000 + m * 10) + ' metros', (km + m) + ' metros'],
        km + ' km = ' + (km * 1000) + ' m, somando ' + m + ' metros = ' + tot + ' m (e não ' + (km * 100 + m) + ' m!).',
        { mode: 'fill', trap: 'Esquecer o 0 nas centenas ao converter km em m' });
    },
    function () { // T15 [陷阱] 混合單位由短至長排序（mm, cm, m, km，全對才給分）
      return H.mkQ(2, 'Ordena "800 mm, 2 m, 150 cm, 1 km" do [mais curto para o mais comprido] (só pontua se estiver tudo certo):',
        '800 mm < 150 cm < 2 m < 1 km',
        ['150 cm < 800 mm < 2 m < 1 km', '2 m < 150 cm < 800 mm < 1 km', '1 km < 2 m < 150 cm < 800 mm'],
        'Converte tudo para centímetros para comparar: 800 mm = 80 cm < 150 cm < 2 m = 200 cm < 1 km = 100 000 cm.',
        { mode: 'mc', trap: 'Ao ordenar unidades mistas, nunca olhes apenas para os números' });
    },
    function () { // T16 [陷阱] 混合單位減法（1 km － 350 m 或 5 cm － 18 mm）
      var cm = H.ri(5, 9), mm = H.ri(14, 38), ans = cm * 10 - mm;
      return H.mkQ(2, 'Um lápis media inicialmente ' + cm + ' cm; depois de se gastar ' + mm + ' mm, quantos "milímetros" restam?',
        ans + ' mm', [(cm - mm > 0 ? cm - mm : mm - cm) + ' mm', (cm * 100 - mm) + ' mm', (ans + 10) + ' mm'],
        cm + ' centímetros = ' + (cm * 10) + ' mm; ' + (cm * 10) + ' − ' + mm + ' = ' + ans + ' mm.',
        { mode: 'fill', trap: 'Subtrair diretamente centímetros e milímetros sem converter' });
    },
    function () { // T17 [陷阱] 比較「3 km 80 m」與「3 800 m」
      var km = H.ri(2, 6), m = H.pick([50, 60, 80]);
      var v1 = km * 1000 + m, v2 = km * 1000 + m * 10;
      return H.mkQ(2, 'Compara "' + km + ' km ' + m + ' m" e "' + v2 + ' m", qual é o mais comprido? Qual é a diferença em metros?',
        v2 + ' m é mais comprido, com uma diferença de ' + (v2 - v1) + ' metros',
        ['Ambos têm o mesmo comprimento', km + ' km ' + m + ' m é mais comprido, com uma diferença de ' + (v2 - v1) + ' metros', v2 + ' m é mais comprido, com uma diferença de ' + m + ' metros'],
        km + ' km ' + m + ' metros = ' + v1 + ' m, comparado com ' + v2 + ' m, é mais curto em ' + v2 + ' − ' + v1 + ' = ' + (v2 - v1) + ' m!',
        { mode: 'mc', trap: 'Confundir 3 km 80 m com 3800 m' });
    },
    function () { // T18 [陷阱] 疊書厚度計算（mm 化 cm）
      var mm = H.pick([15, 25, 35]), n = 4, totMm = mm * n, totCm = totMm / 10;
      return H.mkQ(2, 'Cada livro de banda desenhada tem ' + mm + ' mm de espessura. Empilhando ' + n + ' livros iguais, qual é a espessura total em "centímetros"?',
        totCm + ' centímetros', [totMm + ' centímetros', (totMm * 10) + ' centímetros', (totCm + 1) + ' centímetros'],
        'Espessura total = ' + mm + ' × ' + n + ' = ' + totMm + ' mm = ' + totCm + ' cm (atenção que a pergunta pede centímetros!).',
        { mode: 'fill', trap: 'Esquecer de converter o resultado de milímetros para centímetros' });
    },
    function () { // T19 [高階] 行山總距離與還差幾米達目標（列式應用題）
      var targetKm = 3, walked = H.pick([1450, 1680, 1850]), rem = targetKm * 1000 - walked;
      return H.mkQ(3, '(Problema com expressão) Um trilho tem um comprimento total de ' + targetKm + ' km. O Lucas já percorreu ' + walked + ' m. Quantos metros ainda precisa de percorrer para chegar ao fim?',
        rem + ' metros', [(walked - targetKm) + ' metros', (rem + 1000) + ' metros', (targetKm * 100 - walked > 0 ? targetKm * 100 - walked : rem - 100) + ' metros'],
        targetKm + ' km = ' + (targetKm * 1000) + ' m; faltam ' + (targetKm * 1000) + ' − ' + walked + ' = ' + rem + ' metros.',
        { mode: 'word', trap: 'Converter km em m antes de subtrair com empréstimo' });
    },
    function () { // T20 [高階] 三段接駁長度（含重疊 8 mm 貼合）
      var len = 45, ov = 8; // 兩條各長 45 mm 的紙條重疊 8 mm 貼成一條長紙條
      var ans = len * 2 - ov;
      return H.mkQ(3, '(Problema com expressão) Colam-se duas tiras de papel colorido com ' + len + ' mm cada uma para formar uma tira comprida, ficando a parte sobreposta com ' + ov + ' mm. Qual é o comprimento total da tira colada em milímetros?',
        ans + ' mm', [(len * 2) + ' mm', (len * 2 + ov) + ' mm', (len * 2 - 2 * ov) + ' mm'],
        'Expressão horizontal: ' + len + ' × 2 − ' + ov + ' = 90 − ' + ov + ' = ' + ans + ' mm (a sobreposição subtrai-se apenas 1 vez!).',
        { mode: 'word', trap: 'Na colagem sobreposta deve subtrair-se 1 vez o comprimento sobreposto' });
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
      return H.mkQ(1, 'Converte "de tarde: ' + h + ':' + pad2(m) + '" para o formato de 24 horas (só pontua se estiver tudo certo):',
        ans, [pad2(h) + ':' + pad2(m), pad2(h + 10) + ':' + pad2(m), 'Tarde: ' + ans],
        'Para a tarde, soma 12 às horas e remove a indicação da tarde: ' + h + ' + 12 = ' + (h + 12) + ', obtendo-se ' + ans + '。', { mode: 'mc' });
    },
    function () { // T02 上午 12 小時制轉 24 小時制（補前導 0！）
      var h = H.ri(6, 9), m = H.pick([8, 15, 30, 42]);
      var ans = pad2(h) + ':' + pad2(m);
      return H.mkQ(1, 'Converte "de manhã: ' + h + ':' + pad2(m) + '" para o formato de 24 horas (só pontua se estiver tudo certo):',
        ans, [pad2(h + 12) + ':' + pad2(m), 'Manhã: ' + ans, h + ':' + pad2(m) + '0'],
        'Para a manhã (1 h às 11 h), mantém a hora (acrescenta 0 à esquerda se tiver um dígito) e remove a indicação da manhã, escrevendo ' + ans + '。', { mode: 'mc' });
    },
    function () { // T03 看電子鐘（24 小時制）轉 12 小時制（附 SVG）
      var h24 = H.ri(13, 22), m = H.pick([10, 25, 40, 55]);
      var h12 = h24 - 12;
      var tStr = pad2(h24) + ':' + pad2(m);
      return H.mkQ(1, 'Observa o relógio digital de 24 horas na imagem e escreve no formato de 12 horas (indica manhã/tarde; só pontua se estiver tudo certo):',
        'Tarde: ' + h12 + ':' + pad2(m),
        ['Manhã: ' + h12 + ':' + pad2(m), 'Tarde: ' + h24 + ':' + pad2(m), 'Tarde: ' + (h12 + 2) + ':' + pad2(m)],
        h24 + ' > 12; subtraindo 12 obtém-se de tarde ' + h12 + ':' + pad2(m) + '。',
        { mode: 'mc', svg: H.SVG3.clockDigital(tStr) });
    },
    function () { // T04 分化秒（1 分鐘 ＝ 60 秒）
      var min = H.ri(2, 6);
      return H.mkQ(1, min + ' minutos equivalem a quantos segundos?',
        (min * 60) + ' s', [(min * 100) + ' s', (min * 10) + ' s', (min + 60) + ' s'],
        '1 minuto = 60 segundos, logo ' + min + ' × 60 = ' + (min * 60) + ' s.', { mode: 'fill' });
    },
    function () { // T05 分和秒化秒（如 2 分 25 秒）
      var min = H.ri(1, 4), sec = H.ri(12, 48), tot = min * 60 + sec;
      return H.mkQ(1, '"' + min + ' min ' + sec + ' s" equivalem a quantos segundos no total?',
        tot + ' s', [(min * 100 + sec) + ' s', (min + sec) + ' s', (tot + 60) + ' s'],
        min + ' × 60 + ' + sec + ' = ' + (min * 60) + ' + ' + sec + ' = ' + tot + ' s.', { mode: 'fill' });
    },
    function () { // T06 秒化分和秒（如 145 秒）
      var min = H.ri(2, 4), sec = H.ri(10, 50), tot = min * 60 + sec;
      return H.mkQ(1, tot + ' segundos equivalem a quantos minutos e quantos segundos?',
        min + ' min ' + sec + ' s', [(min - 1) + ' min ' + (sec + 60) + ' s', (min + 1) + ' min ' + sec + ' s', '1 min ' + (tot - 100) + ' s'],
        tot + ' ÷ 60 = ' + min + ' min e sobram ' + sec + ' s.', { mode: 'mc' });
    },
    function () { // T07 秒針走 1 大格是幾秒
      var big = H.ri(2, 7);
      return H.mkQ(1, 'No mostrador do relógio, o ponteiro dos segundos anda no sentido horário do 12 até ao ' + big + '. Quantos segundos passaram no total?',
        (big * 5) + ' s', [big + ' s', (big * 10) + ' s', (big * 60) + ' s'],
        'Cada número avançado pelo ponteiro dos segundos equivale a 5 s; ao avançar ' + big + ' divisões grandes = ' + big + ' × 5 = ' + (big * 5) + ' s.', { mode: 'fill' });
    },
    function () { // T08 24 小時制計算經過時間（整小時／分鐘）
      var h1 = H.ri(9, 13), m1 = 15, dh = H.ri(2, 4), dm = 20;
      var h2 = h1 + dh, m2 = m1 + dm;
      return H.mkQ(1, 'O filme começa às ' + pad2(h1) + ':' + pad2(m1) + ' e termina às ' + pad2(h2) + ':' + pad2(m2) + ' . Quanto tempo dura o filme?',
        dh + ' h ' + dm + ' minutos', [(dh + 1) + ' h ' + dm + ' minutos', dh + ' h ' + (dm + 15) + ' minutos', (dh - 1) + ' h ' + dm + ' minutos'],
        pad2(h2) + ':' + pad2(m2) + ' − ' + pad2(h1) + ':' + pad2(m1) + ' = ' + dh + ' h ' + dm + ' minutos.', { mode: 'mc' });
    },
    function () { // T09 24 小時制推算結束時間
      var h1 = H.ri(14, 17), m1 = 20, dh = 2, dm = 35;
      return H.mkQ(1, 'Um concerto começa às ' + pad2(h1) + ':' + pad2(m1) + ' e tem a duração de ' + dh + ' h ' + dm + ' minutos. A que horas termina o concerto? (Responde no formato de 24 horas)',
        pad2(h1 + dh) + ':' + pad2(m1 + dm),
        [pad2(h1 + dh - 12) + ':' + pad2(m1 + dm), pad2(h1 + dh + 1) + ':' + pad2(m1 + dm), pad2(h1 + dh) + ':' + pad2(m1)],
        'Soma horas com horas e minutos com minutos: ' + pad2(h1 + dh) + ':' + pad2(m1 + dm) + '。', { mode: 'fill' });
    },
    function () { // T10 選擇合適時間單位（秒 / 分 / 時）
      var pack = H.pick([
        ['correr uma corrida de 100 m', 'Segundo', 'minuto', 'horas', 'dias'],
        ['bater uma palma', 'Segundo', 'minuto', 'horas', 'Semana'],
        ['ter uma aula de Matemática', 'minuto', 'Segundo', 'horas', 'dias']
      ]);
      return H.mkQ(1, 'Para medir "' + pack[0] + '", qual é a unidade de tempo mais adequada?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Para ações muito breves ou corridas curtas usam-se "segundos"; para uma aula de cerca de 35 minutos usam-se "minutos".', { mode: 'mc' });
    },
    function () { // T11 24 小時制比較先後
      return H.mkQ(1, 'No mesmo dia, qual das seguintes horas é a mais «cedo»?',
        '08:45', ['13:10', '09:05', '18:00'],
        'No formato de 24 horas compara-se diretamente o valor numérico: 08:45 é o menor, logo o mais cedo.', { mode: 'mc' });
    },
    function () { // T12 一天等於 24 小時
      return H.mkQ(1, 'Quando o ponteiro das horas dá "2 voltas" completas no mostrador do relógio, quanto tempo passou exatamente?',
        '1 dia (24 horas)', ['12 horas', '2 horas', '60 minutos'],
        '1 volta do ponteiro das horas são 12 horas; 2 voltas = 24 horas = 1 dia.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 午夜 12:15（上午 12:15）轉 24 小時制 ＝ 00:15！（頭號香港必考大伏！）
      var m = H.pick([10, 15, 25, 40]);
      return H.mkQ(2, 'Converta da madrugada "AM 12: ' + pad2(m) + '" para o formato de 24 horas (só pontua se tudo estiver certo; atenção à meia-noite!):',
        '00:' + pad2(m), ['12:' + pad2(m), '24:' + pad2(m), '01:' + pad2(m)],
        'A meia-noite (12 h) é o início do dia e no formato de 24 horas indica-se "00"! Assim, AM 12: ' + pad2(m) + ' = 00:' + pad2(m) + '(12:' + pad2(m) + ' é meio-dia!).',
        { mode: 'mc', trap: 'Meia-noite (AM 12 h) para formato de 24 horas é 00 h' });
    },
    function () { // T14 [陷阱] 中午「下午 12:30」轉 24 小時制 ＝ 12:30（不可加 12 變 24:30！）
      var m = H.pick([15, 20, 30, 45]);
      return H.mkQ(2, 'Converta do meio-dia "PM 12: ' + pad2(m) + '" para o formato de 24 horas (só pontua se estiver tudo certo):',
        '12:' + pad2(m), ['24:' + pad2(m), '00:' + pad2(m), 'PM 12: ' + pad2(m)],
        'Do meio-dia (12 h) às 12 h 59 min, no formato de 24 horas mantém-se "12" sem somar 12, ou seja, 12: ' + pad2(m) + ' (não existe 24: ' + pad2(m) + '!)。',
        { mode: 'mc', trap: 'Erro ao somar 12 ao meio-dia (PM 12 h) obtendo 24 h' });
    },
    function () { // T15 [陷阱] 電子鐘 00:35 轉 12 小時制 ＝ 上午 12:35（附 SVG）
      var m = H.pick([18, 25, 35, 50]);
      return H.mkQ(2, 'Observe o relógio digital na figura e escreva esta hora no formato de 12 horas (só pontua se tudo estiver certo):',
        'AM 12: ' + pad2(m), ['PM 12: ' + pad2(m), 'AM 00: ' + pad2(m), 'Noite 00: ' + pad2(m)],
        '00:' + pad2(m) + ' é logo após a meia-noite; no formato de 12 horas escreve-se "AM 12: ' + pad2(m) + '"。',
        { mode: 'mc', svg: H.SVG3.clockDigital('00:' + pad2(m)), trap: '00:XX no formato de 12 horas passa a AM 12:XX' });
    },
    function () { // T16 [陷阱] 橫跨中午的 12 小時制經過時間（先轉 24 小時制最不易錯！）
      var h1 = H.ri(9, 11), h2 = H.ri(2, 4);
      var diffH = (h2 + 12) - h1;
      return H.mkQ(2, 'A exposição abre das " ' + h1 + ':30 da manhã" às " ' + h2 + ':30 da tarde". Quantas horas fica aberta?',
        diffH + ' horas', [Math.abs(h1 - h2) + ' horas', (diffH - 1) + ' horas', (diffH + 1) + ' horas'],
        'Converta primeiro para 24 h: manhã ' + h1 + ':30 = ' + pad2(h1) + ':30, tarde ' + h2 + ':30 = ' + (h2 + 12) + ':30; subtraindo obtém-se ' + diffH + ' horas (não faça ' + h1 + ' − ' + h2 + '!)。',
        { mode: 'fill', trap: 'Esqueceu-se de converter para 24 h ao calcular o tempo decorrido após o meio-dia' });
    },
    function () { // T17 [陷阱] 減法退位（1 小時 ＝ 60 分鐘，不是 100 分鐘！）
      var h1 = 14, m1 = 45, h2 = 16, m2 = 20; // 16:20 - 14:45 = 1 小時 35 分鐘
      return H.mkQ(2, 'O concurso de matemática começou às 14:45 e terminou às 16:20. Quanto tempo durou o concurso? (Atenção: 1 hora = 60 minutos!)',
        '1 hora e 35 minutos', ['2 horas e 25 minutos', '1 hora e 75 minutos', '1 hora e 25 minutos'],
        'Como 20 min não chega para subtrair 45 min, pede-se 1 hora emprestada e converte-se em 60 min: 15:80 - 14:45 = 1 hora e 35 minutos (não se pode pedir 100!).',
        { mode: 'mc', trap: 'Erro ao usar base 100 em vez de base 60 na subtração de horas' });
    },
    function () { // T18 [陷阱] 賽跑時間越短越快（秒與分秒比較）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, 'Numa corrida de 400 metros, ' + p[0] + ' demorou 1 min 15 s, e ' + p[1] + ' demorou 80 s. Quem correu mais depressa? Por quantos segundos?',
        p[0] + ' foi mais rápido(a), por 5 segundos', [p[1] + ' foi mais rápido(a), por 5 segundos', p[0] + ' foi mais rápido(a), por 35 segundos', 'Os dois à mesma velocidade'],
        '1 min 15 s = 60 + 15 = 75 s < 80 s; quanto menos tempo demora, mais rápido é, logo ' + p[0] + ' foi 80 - 75 = 5 segundos mais rápido(a)!',
        { mode: 'mc', trap: 'Converter minutos em segundos e saber que menor tempo significa maior rapidez' });
    },
    function () { // T19 [高階] 已知結束時間和時長，倒推開始時間（跨整點退位，列式應用題）
      return H.mkQ(3, '(Problema) Uma peça de teatro durou 1 hora e 45 minutos e terminou às 20:15. A que horas começou a peça? (Responda no formato de 24 horas)',
        '18:30', ['19:30', '18:70', '22:00'],
        '20:15 pede 1 hora emprestada e passa a 19:75; subtraindo 1 hora e 45 minutos = começa às 18:30.',
        { mode: 'word', trap: 'Calcular a hora de início recuando no tempo com empréstimo na base 60' });
    },
    function () { // T20 [高階] 跨午夜經過時間計算（22:30 至翌日 06:15）
      return H.mkQ(3, '(Problema) O Lucas deitou-se às 22:30 da noite e acordou às 06:15 da manhã seguinte. Quanto tempo dormiu ao todo?',
        '7 horas e 45 minutos', ['8 horas e 15 minutos', '16 horas e 15 minutos', '8 horas e 45 minutos'],
        'Cálculo por partes: das 22:30 às 24:00 (meia-noite) = 1 hora e 30 minutos; mais das 00:00 às 06:15 = 6 horas e 15 minutos; no total, 7 horas e 45 minutos!',
        { mode: 'word', trap: 'Cálculo por partes do tempo que atravessa a meia-noite' });
    }
  ];

  // =========================================================================
  // 10. MATH-P3-10-CAPACITY：升（L）與毫升（mL）與量杯讀數（20 種題型，附量杯 SVG！）
  // =========================================================================
  B.P3['MATH-P3-10-CAPACITY'] = [
    function () { // T01 讀量杯液面刻度（1 L 量杯，每格 100 mL，附 SVG）
      var val = H.pick([300, 400, 600, 700, 800, 900]);
      return H.mkQ(1, 'Observe o copo medidor na figura. Quantos mililitros (mL) de água há no copo?',
        val + ' mL', [(val + 100) + ' mL', (val - 100) + ' mL', (val / 10) + ' mL'],
        'O nível do líquido está exatamente na marca ' + val + ' mL。',
        { mode: 'fill', svg: H.SVG3.beaker(1000, 200, val) });
    },
    function () { // T02 升化毫升（1 L ＝ 1000 mL）
      var L = H.ri(2, 9);
      return H.mkQ(1, L + ' litros (L) equivalem a quantos mililitros (mL)?',
        (L * 1000) + ' mL', [(L * 100) + ' mL', (L * 10) + ' mL', (L * 10000) + ' mL'],
        '1 litro = 1 000 mililitros, logo ' + L + ' litros = ' + (L * 1000) + ' mL。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X 升 Y 毫升化毫升
      var L = H.ri(2, 6), ml = H.pick([150, 250, 480, 650, 820]), tot = L * 1000 + ml;
      return H.mkQ(1, '"' + L + ' litros e ' + ml + ' mililitros" equivalem a quantos mililitros?',
        tot + ' mililitros', [(L * 100 + ml) + ' mililitros', (L + ml) + ' mililitros', (tot + 100) + ' mililitros'],
        L + ' litros = ' + (L * 1000) + ' mililitros, mais ' + ml + ' mililitros = ' + tot + ' mililitros.', { mode: 'fill' });
    },
    function () { // T04 毫升化升和毫升
      var L = H.ri(2, 7), ml = H.pick([350, 420, 680, 750]), tot = L * 1000 + ml;
      return H.mkQ(1, tot + ' mL equivalem a quantos litros e quantos mililitros?',
        L + ' litros e ' + ml + ' mililitros', [(L * 10) + ' litros e ' + ml + ' mililitros', L + ' litros e ' + (ml / 10) + ' mililitros', (L + 1) + ' litros e ' + ml + ' mililitros'],
        tot + ' mL = ' + (L * 1000) + ' mL + ' + ml + ' mL = ' + L + ' litros e ' + ml + ' mililitros.', { mode: 'mc' });
    },
    function () { // T05 選擇合適容量單位（L 或 mL）
      var pack = H.pick([
        ['Um pacote de chá de limão (250 unidades)', 'mililitro (mL)', 'litro (L)', 'grama (g)', 'Milímetro (mm)'],
        ['A água de um aquário (40 unidades)', 'litro (L)', 'mililitro (mL)', 'quilograma (kg)', 'metro (m)'],
        ['Um frasco de colírio (15 unidades)', 'mililitro (mL)', 'litro (L)', 'centímetro (cm)', 'quilograma (kg)'],
        ['A capacidade de uma banheira (180 unidades)', 'litro (L)', 'mililitro (mL)', 'Quilómetro (km)', 'Milímetro (mm)']
      ]);
      return H.mkQ(1, '"' + pack[0] + '", qual é a unidade de capacidade mais adequada para preencher os parênteses?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Bebidas pequenas e colírios usam mililitros (mL); aquários, baldes e banheiras usam litros (L).', { mode: 'mc' });
    },
    function () { // T06 500 mL 量杯讀數（每格 100 mL，附 SVG）
      var val = H.pick([200, 300, 400]);
      return H.mkQ(1, 'Observe o copo medidor de 500 mL na figura. Quantos mililitros de líquido contém?',
        val + ' mL', [(val + 50) + ' mL', (val - 50) + ' mL', (val * 2) + ' mL'],
        'O nível do líquido aponta exatamente para a marca de ' + val + ' mL.',
        { mode: 'fill', svg: H.SVG3.beaker(500, 100, val) });
    },
    function () { // T07 1 升可倒滿幾杯 250 mL（或 200 mL）
      var cup = H.pick([200, 250, 500]), cnt = 1000 / cup;
      return H.mkQ(1, 'Quantos copos de ' + cup + ' mililitros podem ser enchidos exatamente com 1 litro de leite fresco?',
        cnt + ' maçãs', [(cnt * 2) + ' maçãs', (cnt + 1) + ' maçãs', '10 números'],
        '1 litro = 1 000 mililitros; 1 000 ÷ ' + cup + ' = ' + cnt + ' maçãs.', { mode: 'fill' });
    },
    function () { // T08 毫升直接加法（多瓶合共）
      var each = H.pick([250, 330, 350, 375]), n = H.ri(3, 5), tot = each * n;
      return H.mkQ(1, 'Cada lata de refrigerante tem ' + each + ' mL. Comprando ' + n + ' latas, quantos mL de refrigerante há no total?',
        tot + ' mL', [(tot + each) + ' mL', (each + n) + ' mL', (tot - each) + ' mL'],
        each + ' × ' + n + ' = ' + tot + ' mL。', { mode: 'fill' });
    },
    function () { // T09 兩杯水相加湊滿 1 升
      var a = H.pick([350, 420, 640, 730]), need = 1000 - a;
      return H.mkQ(1, 'Um copo medidor já tinha ' + a + ' mililitros de água. Quantos mililitros mais é preciso despejar para completar exatamente 1 litro?',
        need + ' mililitros', [(100 - a > 0 ? 100 - a : need + 100) + ' mililitros', (need - 100) + ' mililitros', (1000 + a) + ' mililitros'],
        '1 litro = 1 000 mililitros; 1 000 - ' + a + ' = ' + need + ' mililitros.', { mode: 'fill' });
    },
    function () { // T10 容量比較（L 與 mL 互比）
      var a = 2500, b = 3; // 2500 mL vs 3 L
      return H.mkQ(1, 'O cantil A tem capacidade de 2 500 mililitros e o cantil B tem capacidade de 3 litros. Qual dos cantis tem maior capacidade? Por quantos mililitros?',
        'O cantil B é maior, por 500 mililitros', ['O cantil A é maior, por 500 mililitros', 'Ambos têm a mesma capacidade', 'O cantil B é maior, por 1 500 mililitros'],
        '3 litros = 3 000 mililitros > 2 500 mililitros; diferença de 3 000 - 2 500 = 500 mililitros.', { mode: 'mc' });
    },
    function () { // T11 半升等於多少毫升
      return H.mkQ(1, '"Meio litro" de sumo equivale a quantos mililitros?',
        '500 mililitros', ['50 mililitros', '5 mililitros', '250 mililitros'],
        '1 litro = 1 000 mililitros, meio litro = 1 000 ÷ 2 = 500 mililitros.', { mode: 'fill' });
    },
    function () { // T12 容量概念（容器本身能盛載的最大水量）
      return H.mkQ(1, 'Ao despejar 500 mL de água num jarro vazio, o jarro fica exatamente cheio. Se despejarmos toda essa água numa bacia grande, a bacia fica apenas pela metade. Qual é a [capacidade] desta bacia grande?',
        '1 litro (1 000 mL)', ['500 mL', '250 mL', '2 litros'],
        '500 mL correspondem a apenas metade da bacia grande, logo a bacia cheia leva 500 × 2 = 1 000 mL = 1 litro!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 量杯刻度在兩線正中間（半格讀數！附 SVG）
      var val = H.pick([300, 500, 700, 900]); // max 1000, step 200 -> 300/500/700/900 正好在兩刻度中線！
      return H.mkQ(2, 'Observe o copo medidor na figura (cada divisão maior representa 200 mL). A superfície da água está exatamente a meio caminho entre duas marcas. Quantos mL de água há no copo?',
        val + ' mL', [(val - 50) + ' mL', (val + 50) + ' mL', (val - 90) + ' mL'],
        'Cada divisão maior representa 200 mL e meia divisão representa 100 mL, logo o nível da água indica ' + val + ' mL!',
        { mode: 'fill', svg: H.SVG3.beaker(1000, 200, val), trap: 'Leitura de meia divisão no copo medidor (metade de 200 é 100)' });
    },
    function () { // T14 [陷阱] 複合單位中間補零（2 L 50 mL ＝ 2050 mL，不是 250 mL！）
      var L = H.ri(2, 7), ml = H.pick([25, 40, 60, 80]), tot = L * 1000 + ml;
      return H.mkQ(2, '"' + L + ' litros e ' + ml + ' mililitros" equivalem a quantos mililitros? (Atenção ao 0 nas centenas!)',
        tot + ' mL', [(L * 100 + ml) + ' mL', (L * 1000 + ml * 10) + ' mL', (L + ml) + ' mL'],
        L + ' litros = ' + (L * 1000) + ' mL, mais ' + ml + ' mL = ' + tot + ' mL (não ' + (L * 100 + ml) + ' mL!)。',
        { mode: 'fill', trap: 'Esqueceu-se de colocar o 0 nas centenas ao converter litros em mililitros' });
    },
    function () { // T15 [陷阱] 升減毫升跨位退位（3 L － 650 mL）
      var L = H.ri(2, 5), drink = H.pick([450, 650, 750, 820]), rem = L * 1000 - drink;
      return H.mkQ(2, 'Um garrafão de água mineral tinha inicialmente ' + L + ' litros. Depois de retirar ' + drink + ' mililitros, quantos mililitros restam no garrafão?',
        rem + ' mL', [(rem + 1000) + ' mL', (L * 100 - drink > 0 ? L * 100 - drink : rem - 100) + ' mL', (drink - L) + ' mL'],
        L + ' litros = ' + (L * 1000) + ' mililitros; ' + (L * 1000) + ' − ' + drink + ' = ' + rem + ' mL。',
        { mode: 'fill', trap: 'Converter litros em mililitros antes de subtrair com empréstimo nos milhares' });
    },
    function () { // T16 [陷阱] 問「還差多少毫升才倒滿」（量杯倒滿問題，附 SVG）
      var val = H.pick([250, 350, 450]);
      var need = 500 - val;
      return H.mkQ(2, 'Observe o copo medidor de 500 mL na figura (cada divisão maior é 100 mL). O copo tem atualmente ' + val + ' mL de água. [Quanto falta acrescentar] em mL para encher exatamente até aos 500 mL?',
        need + ' mL', [val + ' mL', (1000 - val) + ' mL', (need + 100) + ' mL'],
        '500 − ' + val + ' = ' + need + ' mL (atenção: a marca máxima do copo medidor é 500 mL, não 1 L!).',
        { mode: 'fill', svg: H.SVG3.beaker(500, 100, val), trap: 'Confundiu o copo medidor de 500 mL com 1 L no cálculo' });
    },
    function () { // T17 [陷阱] 倒進幾個容器需要多少次（餘數進一法！）
      var cup = 300, tot = 1000; // 1000 ÷ 300 = 3 ... 100 -> 最少要 4 個杯！
      return H.mkQ(2, 'A mãe quer distribuir 1 litro de sopa por tigelas com capacidade de 300 mililitros. Qual é o número mínimo de tigelas necessárias para guardar toda a sopa?',
        '4 números', ['3 vezes', '5 números', '10 números'],
        '1 000 ÷ 300 = 3 (tigelas) ... resto 100 (mL); os 100 mL restantes ainda precisam de mais 1 tigela (arredondamento por excesso), portanto são necessárias 4 tigelas!',
        { mode: 'fill', trap: 'Arredondamento por excesso do resto ao dividir capacidades' });
    },
    function () { // T18 [陷阱] 排序：混合 L 與 mL 由大至小（全對才給分）
      return H.mkQ(2, 'Ordene "1 litro e 80 mililitros; 1 800 mililitros; 2 litros; 950 mililitros" por ordem [decrescente] (só pontua se tudo estiver certo):',
        '2 litros > 1 800 mililitros > 1 litro e 80 mililitros > 950 mililitros',
        ['2 litros > 1 litro e 80 mililitros > 1 800 mililitros > 950 mililitros', '1 800 mililitros > 950 mililitros > 2 litros > 1 litro e 80 mililitros', '950 mililitros > 1 litro e 80 mililitros > 1 800 mililitros > 2 litros'],
        'Tudo em mililitros: 2 000 mL > 1 800 mL > 1 080 mL > 950 mL.',
        { mode: 'mc', trap: '1 litro e 80 mililitros (1 080 mL) é menor do que 1 800 mL' });
    },
    function () { // T19 [高階] 混合果汁調配（升與毫升並用，列式應用題）
      var orange = 1, apple = 650, cup = 250, n = 4; // 1000 + 650 - 4*250 = 650 mL
      var tot = orange * 1000 + apple, rem = tot - cup * n;
      return H.mkQ(3, '(Problema com expressão) A mãe misturou 1 litro de sumo de laranja e ' + apple + ' mililitros de sumo de maçã para fazer ponche de frutas e serviu a ' + n + ' crianças. Cada criança bebeu ' + cup + ' mililitros. Quantos mililitros de ponche de frutas restaram?',
        rem + ' mililitros', [(cup * n) + ' mililitros', tot + ' mililitros', (rem + 250) + ' mililitros'],
        'Total = 1 000 + ' + apple + ' = ' + tot + ' mL; consumido = ' + cup + ' × ' + n + ' = ' + (cup * n) + ' mL; resta = ' + tot + ' − ' + (cup * n) + ' = ' + rem + ' mililitros.',
        { mode: 'word', trap: 'Converter litros em mililitros, somar primeiro, depois multiplicar e subtrair' });
    },
    function () { // T20 [高階] 兩桶水互相傾倒（經典倒水差額題）
      var a = 2400, b = 1200, move = 600;
      return H.mkQ(3, '(Desafio) O balde A tem 2 litros e 400 mililitros de água e o balde B tem 1 litro e 200 mililitros de água. Quantos mililitros de água devem ser passados do balde A para o balde B para que ambos fiquem com a mesma quantidade?',
        move + ' mililitros', ['1 200 mililitros', '1 800 mililitros', '400 mililitros'],
        'A tem mais do que B em 2 400 - 1 200 = 1 200 mL; passando metade da diferença para B os dois baldes ficam iguais: 1 200 ÷ 2 = 600 mililitros (não passe 1 200 mL!).',
        { mode: 'word', trap: 'Para igualar quantidades, transfere-se apenas metade da diferença' });
    }
  ];

  // =========================================================================
  // 11. MATH-P3-11-WEIGHT2：公斤（kg）與克（g）複合換算（20 種題型，附磅秤 SVG！）
  // =========================================================================
  B.P3['MATH-P3-11-WEIGHT2'] = [
    function () { // T01 讀磅秤指針（2 kg 磅，每小格 100 g，附 SVG）
      var g = H.pick([600, 800, 1200, 1400, 1700]);
      return H.mkQ(1, 'Observe a balança na figura (cada divisão maior representa 1 kg e cada divisão menor representa 100 g). Quantos gramas (g) pesa o objeto?',
        g + ' g', [(g + 100) + ' g', (g - 100) + ' g', (g / 10) + ' g'],
        'O ponteiro aponta para ' + Math.floor(g / 1000) + ' kg mais ' + ((g % 1000) / 100) + ' divisões menores = ' + g + ' g。',
        { mode: 'fill', svg: H.SVG3.scaleDial(2, g) });
    },
    function () { // T02 公斤化克（1 kg ＝ 1000 g）
      var kg = H.ri(2, 9);
      return H.mkQ(1, kg + ' quilogramas (kg) equivalem a quantos gramas (g)?',
        (kg * 1000) + ' g', [(kg * 100) + ' g', (kg * 10) + ' g', (kg * 10000) + ' g'],
        '1 quilograma = 1 000 gramas, logo ' + kg + ' quilogramas = ' + (kg * 1000) + ' g。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X 公斤 Y 克化克
      var kg = H.ri(2, 6), g = H.pick([180, 250, 420, 650, 875]), tot = kg * 1000 + g;
      return H.mkQ(1, '"' + kg + ' quilogramas e ' + g + ' gramas" equivalem a quantos gramas?',
        tot + ' gramas', [(kg * 100 + g) + ' gramas', (kg + g) + ' gramas', (tot + 100) + ' gramas'],
        kg + ' quilogramas = ' + (kg * 1000) + ' gramas, mais ' + g + ' gramas = ' + tot + ' gramas.', { mode: 'fill' });
    },
    function () { // T04 克化公斤和克
      var kg = H.ri(2, 7), g = H.pick([240, 380, 560, 720]), tot = kg * 1000 + g;
      return H.mkQ(1, tot + ' gramas equivalem a quantos quilogramas e quantos gramas?',
        kg + ' quilogramas e ' + g + ' gramas', [(kg * 10) + ' quilogramas e ' + g + ' gramas', kg + ' quilogramas e ' + (g / 10) + ' gramas', (kg + 1) + ' quilogramas e ' + g + ' gramas'],
        tot + ' gramas = ' + (kg * 1000) + ' gramas + ' + g + ' gramas = ' + kg + ' quilogramas e ' + g + ' gramas.', { mode: 'mc' });
    },
    function () { // T05 選擇合適重量單位（kg 或 g）
      var pack = H.pick([
        ['O peso de um aluno do 3.º ano do ensino básico (cerca de 30 unidades)', 'quilograma (kg)', 'grama (g)', 'Milímetro (mm)', 'mililitro (mL)'],
        ['O peso de um morango (cerca de 20 unidades)', 'grama (g)', 'quilograma (kg)', 'litro (L)', 'metro (m)'],
        ['Um pacote familiar de arroz branco (5 unidades)', 'quilograma (kg)', 'grama (g)', 'centímetro (cm)', 'mililitro (mL)'],
        ['O peso de um lápis (cerca de 8 unidades)', 'grama (g)', 'quilograma (kg)', 'litro (L)', 'Quilómetro (km)']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' », qual é a unidade de massa mais adequada para colocar nos parênteses?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Objetos mais leves (morango, lápis, bolacha) usam gramas (g); objetos mais pesados (peso corporal, saco de arroz, melancia) usam quilogramas (kg).', { mode: 'mc' });
    },
    function () { // T06 5 kg 磅秤讀整數／半公斤（附 SVG）
      var g = H.pick([1500, 2500, 3500, 4000]);
      var lbl = (g % 1000 === 0) ? ((g / 1000) + ' kg') : (Math.floor(g / 1000) + ' quilogramas e ' + (g % 1000) + ' gramas');
      return H.mkQ(1, 'Observe a balança de 5 kg na figura (cada divisão vale 100 g). Quanto pesa este saco de fruta?',
        lbl, [(g / 100) + ' kg', (Math.floor(g / 1000) + 1) + ' kg', g + ' kg'],
        'O ponteiro aponta para ' + lbl + ' (ou seja, ' + g + ' g)。',
        { mode: 'mc', svg: H.SVG3.scaleDial(5, g) });
    },
    function () { // T07 1 公斤等於幾包 200 g / 250 g / 500 g
      var packG = H.pick([200, 250, 500]), cnt = 1000 / packG;
      return H.mkQ(1, 'Cada pacote de farinha pesa ' + packG + ' g. Quantos pacotes iguais a este pesam exatamente 1 kg no total?',
        cnt + ' pacotes', [(cnt * 2) + ' pacotes', (cnt + 1) + ' pacotes', '10 pacotes'],
        '1 kg = 1 000 g; 1 000 ÷ ' + packG + ' = ' + cnt + ' pacotes.', { mode: 'fill' });
    },
    function () { // T08 相同物件總重（單重 × 個數）
      var g = H.pick([180, 220, 240, 260]), n = H.ri(3, 5), tot = g * n;
      return H.mkQ(1, 'Cada maçã pesa ' + g + ' g, e ' + n + ' maçãs do mesmo peso pesam quantos gramas no total?',
        tot + ' gramas', [(tot + g) + ' gramas', (g + n) + ' gramas', (tot - g) + ' gramas'],
        g + ' × ' + n + ' = ' + tot + ' gramas.', { mode: 'fill' });
    },
    function () { // T09 兩袋貨品總重（g 加 g 進位成 kg 和 g）
      var a = H.pick([650, 750, 850]), b = H.pick([550, 650, 750]), tot = a + b;
      return H.mkQ(1, 'Um pacote de açúcar pesa ' + a + ' g e um pacote de sal pesa ' + b + ' g. Quanto pesam os dois pacotes juntos, em quilogramas e gramas?',
        '1 kg ' + (tot - 1000) + ' gramas', ['1 kg ' + tot + ' gramas', '2 kg ' + (tot - 1000) + ' gramas', (tot - 1000) + ' gramas'],
        a + ' + ' + b + ' = ' + tot + ' g = 1 kg ' + (tot - 1000) + ' gramas.', { mode: 'mc' });
    },
    function () { // T10 1 公斤減去若干克
      var sub = H.pick([280, 360, 450, 640]), rem = 1000 - sub;
      return H.mkQ(1, 'De um pacote de 1 kg de feijão vermelho, usaram-se ' + sub + ' g para fazer sopa doce de feijão. Quantos gramas restam?',
        rem + ' gramas', [(100 - sub > 0 ? 100 - sub : rem + 100) + ' gramas', (rem - 100) + ' gramas', (1000 + sub) + ' gramas'],
        '1 000 − ' + sub + ' = ' + rem + ' gramas.', { mode: 'fill' });
    },
    function () { // T11 比較重量（kg 與 g）
      return H.mkQ(1, 'Comparando «1 kg de ferro» e «1 000 g de algodão», qual é mais pesado?',
        'Ambas têm o mesmo peso', ['1 kg de ferro é mais pesado', '1 000 g de algodão é mais pesado', 'Não é possível comparar'],
        '1 kg = 1 000 g. Seja ferro ou algodão, o peso é exatamente igual!', { mode: 'mc' });
    },
    function () { // T12 半公斤等於多少克
      return H.mkQ(1, '«Meio quilograma» de carne de porco equivale a quantos gramas?',
        '500 gramas', ['50 gramas', '5 gramas', '250 gramas'],
        '1 kg = 1 000 g, meio kg = 500 g.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 複合單位中間補零（3 kg 50 g ＝ 3050 g！）
      var kg = H.ri(2, 7), g = H.pick([20, 35, 65, 85]), tot = kg * 1000 + g;
      return H.mkQ(2, '"' + kg + ' quilogramas e ' + g + ' g» equivale a quantos gramas? (Atenção ao 0 nas centenas!)',
        tot + ' gramas', [(kg * 100 + g) + ' gramas', (kg * 1000 + g * 10) + ' gramas', (kg + g) + ' gramas'],
        kg + ' quilogramas = ' + (kg * 1000) + ' g, mais ' + g + ' gramas = ' + tot + ' g (não se esqueça do 0 das centenas, tornando-o ' + (kg * 100 + g) + ' g!).',
        { mode: 'fill', trap: 'Esquecer o 0 das centenas ao converter kg para g' });
    },
    function () { // T14 [陷阱] 連籃稱重求淨重（必須減去空籃重！）
      var tot = H.pick([1850, 2150, 2350]), basket = H.pick([350, 450]), net = tot - basket;
      return H.mkQ(2, 'Um cesto com laranjas pesa no total ' + tot + ' g. Sabendo que o cesto vazio pesa ' + basket + ' g, qual é o peso líquido das laranjas neste cesto em gramas?',
        net + ' gramas', [(tot + basket) + ' gramas', tot + ' gramas', (net - basket) + ' gramas'],
        'Peso líquido = peso total com o cesto - peso do cesto vazio = ' + tot + ' − ' + basket + ' = ' + net + ' gramas.',
        { mode: 'fill', trap: 'Calcular o peso líquido descontando o recipiente' });
    },
    function () { // T15 [陷阱] 磅秤讀出兩件物件總重，反推其中一件重量（附 SVG）
      var totG = 1600, known = 950, ans = totG - known;
      return H.mkQ(2, 'Coloca-se uma melancia com ' + known + ' g e um cacho de uvas juntos na balança da figura (cada divisão vale 100 g), e a balança mostra o peso total. Quantos gramas pesa este cacho de uvas?',
        ans + ' g', [totG + ' g', (totG + known) + ' g', (ans + 100) + ' g'],
        'Peso total lido na balança = ' + totG + ' g; peso das uvas = ' + totG + ' − ' + known + ' = ' + ans + ' g。',
        { mode: 'fill', svg: H.SVG3.scaleDial(2, totG), trap: 'Ler a balança e subtrair o objeto conhecido' });
    },
    function () { // T16 [陷阱] 重量排序（混合 kg 與 g，全對才給分）
      return H.mkQ(2, 'Ordene «2 kg 40 g, 2 400 g, 3 kg, 980 g» do [mais leve para o mais pesado] (só pontua se estiver tudo certo):',
        '980 g < 2 kg 40 g < 2 400 g < 3 kg',
        ['980 g < 2 400 g < 2 kg 40 g < 3 kg', '3 kg < 2 kg 40 g < 980 g < 2 400 g', '2 kg 40 g < 980 g < 2 400 g < 3 kg'],
        'Converter tudo para gramas para comparar: 980 g < 2 040 g < 2 400 g < 3 000 g.',
        { mode: 'mc', trap: '2 kg 40 g (2040 g) é menor que 2400 g' });
    },
    function () { // T17 [陷阱] 電梯／橋樑限重判斷（單位換算比較）
      var limitKg = 2, boxG = 450, n = 5, totG = boxG * n; // 2250 g > 2000 g 超重！
      return H.mkQ(2, 'Um saco reutilizável suporta no máximo ' + limitKg + ' kg. Colocando ' + n + ' caixas de bolachas com ' + boxG + ' g cada uma lá dentro, o saco vai ficar com excesso de peso? Quanto excede ou quantos gramas ainda pode levar?',
        'Vai exceder, por ' + (totG - limitKg * 1000) + ' gramas',
        ['Não vai exceder, ainda pode levar mais 250 g', 'É exatamente igual a 2 kg', 'Vai exceder, por 450 g'],
        '5 × 450 = 2 250 g > 2 000 g (2 kg), excedendo em 2 250 - 2 000 = 250 g!',
        { mode: 'mc', trap: 'Converter para gramas ao comparar o limite de peso' });
    },
    function () { // T18 [陷阱] 逆向比較重量（「甲比乙輕 450 g，知甲求乙」）
      var a = 1250, diff = 450, b = a + diff;
      return H.mkQ(2, 'A encomenda A pesa 1 kg 250 g e é «mais leve» do que a encomenda B por ' + diff + ' g. Quantos gramas pesa a encomenda B?',
        b + ' gramas', [(a - diff) + ' gramas', (b + 100) + ' gramas', (a + 1000) + ' gramas'],
        'Se A é mais leve, B é mais pesada; usamos adição: 1 250 + ' + diff + ' = ' + b + ' g (não subtraia por engano ao ver «mais leve»!).',
        { mode: 'fill', trap: 'Comparação inversa: somar ao ver «mais leve»' });
    },
    function () { // T19 [高階] 1 盒連 6 粒蘋果總重，知空盒重求每粒蘋果重（列式應用題）
      var box = 160, each = H.pick([180, 210, 220]), n = 6, tot = box + each * n;
      return H.mkQ(3, '(Problema com expressão) Uma caixa de oferta tem ' + n + ' maçãs do mesmo tamanho, pesando no total com a caixa ' + tot + ' g. Sabendo que a caixa vazia pesa ' + box + ' g, qual é o peso médio de cada maçã em gramas? (Deve usar parênteses na expressão)',
        each + ' gramas', [Math.round(tot / n) + ' gramas', (tot - box) + ' gramas', (each + 20) + ' gramas'],
        'Expressão: (' + tot + ' − ' + box + ') ÷ ' + n + ' = ' + (tot - box) + ' ÷ ' + n + ' = ' + each + ' g (não se esqueça de subtrair a caixa vazia antes de dividir!).',
        { mode: 'word', trap: 'Subtrair a caixa vazia antes de dividir (usar parênteses)' });
    },
    function () { // T20 [高階] 天平兩邊代換求物件重量（1 西瓜 ＝ 4 蘋果）
      var apple = H.pick([180, 220, 250]), melon = apple * 4, tot = melon + apple * 2;
      return H.mkQ(3, '(Desafio) Uma balança mostra que o peso de 1 melancia é exatamente igual ao peso de 4 maçãs iguais. Se cada maçã pesa ' + apple + ' g, quantos gramas pesam juntos 1 melancia e 2 maçãs?',
        tot + ' gramas', [melon + ' gramas', (apple * 5) + ' gramas', (apple * 8) + ' gramas'],
        '1 melancia + 2 maçãs = peso de 4 + 2 = 6 maçãs: ' + apple + ' × 6 = ' + tot + ' g!',
        { mode: 'word', trap: 'Substituição de quantidades iguais para achar o peso total' });
    }
  ];

  // =========================================================================
  // 12. MATH-P3-12-MONEY3：香港貨幣（三）：元與毫小數對齊加減（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-12-MONEY3'] = [
    function () { // T01 元和角寫成「$」標價
      var d = H.ri(6, 48), c = H.pick([1, 2, 5, 8]);
      var ans = '$' + d + '.' + c + '0';
      return H.mkQ(1, 'Escreva "' + d + ' dólar(es) e ' + c + ' décimos» na forma comum de etiqueta de preço em Hong Kong (duas casas decimais):',
        ans, ['$' + d + '.0' + c, '$' + d + c + '.00', '$' + c + '.' + d + '0'],
        '1 décimo (10 cêntimos) = $0.10, logo ' + d + ' dólar(es) e ' + c + ' décimos escreve-se ' + ans + '。', { mode: 'mc' });
    },
    function () { // T02 標價轉讀「幾元幾角」
      var d = H.ri(12, 65), c = H.pick([2, 3, 5, 7, 8]);
      return H.mkQ(1, 'A etiqueta da papelaria diz «$' + d + '.' + c + ' 0», ou seja, quantos dólares e quantos décimos?',
        d + ' dólar(es) e ' + c + ' décimo(s)', [d + ' dólar(es) e ' + (c * 10) + ' décimo(s)', c + ' dólar(es) e ' + d + ' décimo(s)', d + ' dólar(es) e ' + c + ' cêntimos'],
        'A primeira casa decimal representa os «décimos», portanto são ' + d + ' dólar(es) e ' + c + ' décimos.', { mode: 'mc' });
    },
    function () { // T03 兩件貨品標價相加（無進位）
      var d1 = H.ri(12, 35), c1 = H.ri(1, 4), d2 = H.ri(10, 28), c2 = H.ri(1, 4);
      var tot = H.rd(d1 + d2 + (c1 + c2) / 10, 1);
      return H.mkQ(1, 'Uma caneta custa ' + d1 + ' dólar(es) e ' + c1 + ' décimos, e um caderno custa ' + d2 + ' dólar(es) e ' + c2 + ' décimos. Quantos dólares deve pagar ao todo?',
        tot.toFixed(1) + ' $', [H.rd(tot + 1, 1).toFixed(1) + ' $', H.rd(tot - 1, 1).toFixed(1) + ' $', H.rd(tot + 0.2, 1).toFixed(1) + ' $'],
        'Somar dólares com dólares e décimos com décimos: ' + d1 + '.' + c1 + ' + ' + d2 + '.' + c2 + ' = ' + tot.toFixed(1) + ' euros.', { mode: 'fill' });
    },
    function () { // T04 兩件貨品相加（角滿 10 進 1 元！）
      var d1 = H.ri(15, 38), c1 = H.ri(6, 9), d2 = H.ri(11, 29), c2 = H.ri(5, 8);
      var tot = H.rd(d1 + d2 + (c1 + c2) / 10, 1);
      return H.mkQ(1, 'Cálculo: $' + d1 + '.' + c1 + '0 + $' + d2 + '.' + c2 + '0 =',
        '$' + tot.toFixed(2), ['$' + H.rd(tot - 1, 2).toFixed(2), '$' + H.rd(tot + 1, 2).toFixed(2), '$' + H.rd(tot + 0.1, 2).toFixed(2)],
        c1 + ' décimos + ' + c2 + ' décimos = ' + (c1 + c2) + ' décimos (vai 1 dólar e sobram ' + (c1 + c2 - 10) + ' décimos), totalizando $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T05 標價減法（退 1 元變 10 角！）
      var d1 = H.ri(25, 58), c1 = H.ri(1, 4), d2 = H.ri(10, 20), c2 = H.ri(6, 9);
      var diff = H.rd((d1 + c1 / 10) - (d2 + c2 / 10), 1);
      return H.mkQ(1, 'Cálculo: $' + d1 + '.' + c1 + '0 − $' + d2 + '.' + c2 + '0 =',
        '$' + diff.toFixed(2), ['$' + H.rd(diff + 1, 2).toFixed(2), '$' + H.rd(diff - 0.1, 2).toFixed(2), '$' + H.rd(diff + 0.2, 2).toFixed(2)],
        c1 + ' décimos não chega para subtrair ' + c2 + ' décimos; empresta-se 1 dólar como 10 décimos: $' + d1 + '.' + c1 + '0 − $' + d2 + '.' + c2 + '0 = $' + diff.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T06 硬幣換算（幾個 5 角／2 元湊成某元）
      var dollars = H.ri(4, 12);
      return H.mkQ(1, 'Quantas moedas de «50 cêntimos ($0.50)» juntas equivalem exatamente a ' + dollars + ' dólares?',
        (dollars * 2) + ' maçãs', [dollars + ' maçãs', (dollars * 5) + ' maçãs', (dollars * 10) + ' maçãs'],
        '2 moedas de 50 cêntimos = 1 dólar, portanto ' + dollars + ' dólares precisam de ' + dollars + ' × 2 = ' + (dollars * 2) + ' moedas de 50 cêntimos.', { mode: 'fill' });
    },
    function () { // T07 香港紙幣找換（一張 100 元可換幾張 20 元）
      var note = H.pick([100, 500]), small = H.pick([20, 50]);
      var cnt = note / small;
      return H.mkQ(1, 'Uma nota de ' + note + ' dólares de Hong Kong pode ser trocada exatamente por quantas notas de ' + small + ' dólares?',
        cnt + ' autocolantes', [(cnt * 2) + ' autocolantes', (cnt + 1) + ' autocolantes', (cnt - 1) + ' autocolantes'],
        note + ' ÷ ' + small + ' = ' + cnt + ' autocolantes.', { mode: 'fill' });
    },
    function () { // T08 數香港硬幣總值
      var n5 = H.ri(2, 4), n2 = H.ri(2, 4), n50c = H.pick([1, 3]);
      var tot = H.rd(n5 * 5 + n2 * 2 + n50c * 0.5, 1);
      return H.mkQ(1, 'Na carteira há ' + n5 + ' moeda(s) de 5 dólares, ' + n2 + ' moeda(s) de 2 dólares e ' + n50c + ' moedas de 50 cêntimos. Quantos dólares há ao todo?',
        '$' + tot.toFixed(2), ['$' + H.rd(tot + 1, 2).toFixed(2), '$' + H.rd(tot - 0.5, 2).toFixed(2), '$' + H.rd(tot + 2, 2).toFixed(2)],
        (n5 * 5) + ' + ' + (n2 * 2) + ' + ' + (n50c * 0.5).toFixed(1) + ' = $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T09 付款找回（整十元減元角）
      var paid = 50, price = H.pick([23.5, 28.4, 34.8, 37.2]);
      var change = H.rd(paid - price, 1);
      return H.mkQ(1, 'Na compra de um livro de histórias que custa $' + price.toFixed(2) + ', pagando com uma nota de 50 dólares, quantos dólares deve receber de troco?',
        '$' + change.toFixed(2), ['$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2), '$' + price.toFixed(2)],
        '$50.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T10 比較兩店價錢相差
      var p1 = H.pick([18.8, 22.5, 26.4]), p2 = H.rd(p1 - H.pick([2.9, 3.6, 4.7]), 1);
      var diff = H.rd(p1 - p2, 1);
      return H.mkQ(1, 'A mesma garrafa custa na loja A $' + p1.toFixed(2) + ', e na loja B custa $' + p2.toFixed(2) + '. Quantos dólares mais barato é na loja B do que na loja A?',
        '$' + diff.toFixed(2), ['$' + H.rd(diff + 1, 2).toFixed(2), '$' + H.rd(p1 + p2, 2).toFixed(2), '$' + H.rd(diff - 0.2, 2).toFixed(2)],
        '$' + p1.toFixed(2) + ' − $' + p2.toFixed(2) + ' = $' + diff.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T11 香港流通硬幣種類常識
      return H.mkQ(1, 'Entre as moedas legais em circulação atualmente em Hong Kong, qual dos seguintes valores [NÃO] existe?',
        '3 dólares', ['2 dólares', '5 décimos', '10 €'],
        'As moedas em circulação em Hong Kong são de 10 cêntimos, 20 cêntimos, 50 cêntimos, 1 dólar, 2 dólares, 5 dólares e 10 dólares; não existe moeda de 3 dólares.', { mode: 'mc' });
    },
    function () { // T12 三件小食合計
      var a = 6.5, b = 8.8, c = 4.7, tot = H.rd(a + b + c, 1);
      return H.mkQ(1, 'A Sofia comprou tartes de ovo por $' + a.toFixed(2) + ', sumo por $' + b.toFixed(2) + ' e pão por $' + c.toFixed(2) + '. Quantos dólares deve pagar ao todo?',
        '$' + tot.toFixed(2), ['$19.00', '$21.00', '$18.50'],
        '6.50 + 8.80 + 4.70 = $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 整元減元角退位（$100 － $36.40 易錯算 $64.40！）
      var price = H.pick([36.4, 42.7, 58.6, 63.8]);
      var change = H.rd(100 - price, 1);
      var wrong = H.rd(100 - Math.floor(price) + (price % 1), 1);
      return H.mkQ(2, 'Na compra de uma mochila que custa $' + price.toFixed(2) + ', pagando com uma nota de 100 dólares, quantos dólares deve receber de troco? (Cuidado com o empréstimo dos dólares para os décimos!)',
        '$' + change.toFixed(2), ['$' + wrong.toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2)],
        'Escreva $100 como $100.00 e empreste 1 da casa dos dólares: $100.00 - $' + price.toFixed(2) + ' = $' + change.toFixed(2) + ' (não calcular erradamente $' + wrong.toFixed(2) + '!)。',
        { mode: 'fill', trap: 'Esquecer de emprestar 1 dólar ao subtrair dólares e décimos de dólares inteiros' });
    },
    function () { // T14 [陷阱] 小數點不對齊陷阱（$12 ＋ $4.50 ≠ $16.05！）
      var a = H.ri(14, 28), b = H.pick([3.5, 4.8, 6.2, 7.5]), ans = H.rd(a + b, 1);
      return H.mkQ(2, 'Um livro de ilustrações custa ' + a + ' dólares, e uma caixa de lápis de cor custa $' + b.toFixed(2) + '. Quanto custam os dois artigos juntos em dólares?',
        '$' + ans.toFixed(2), ['$' + H.rd(a / 10 + b, 2).toFixed(2), '$' + H.rd(ans + 1, 2).toFixed(2), '$' + H.rd(ans - 0.5, 2).toFixed(2)],
        a + ' dólares equivale a $' + a + '.00; alinhar o ponto decimal para somar: $' + a + '.00 + $' + b.toFixed(2) + ' = $' + ans.toFixed(2) + '。',
        { mode: 'fill', trap: 'Desalinhamento do ponto decimal entre dólares inteiros e com décimos' });
    },
    function () { // T15 [陷阱] 「差多少元才夠買」（還欠款項）
      var have = H.pick([34.5, 42.8, 56.4]), price = H.rd(have + H.pick([15.8, 17.6, 23.9]), 1);
      var shortAmt = H.rd(price - have, 1);
      return H.mkQ(2, 'Um modelo de brinquedo custa $' + price.toFixed(2) + '，' + H.pick(H.NAMES) + ' agora só tem $' + have.toFixed(2) + '. Quantos dólares ainda lhe faltam para poder comprar?',
        '$' + shortAmt.toFixed(2), ['$' + H.rd(shortAmt + 1, 2).toFixed(2), '$' + H.rd(price + have, 2).toFixed(2), '$' + H.rd(shortAmt - 0.2, 2).toFixed(2)],
        'Falta = $' + price.toFixed(2) + ' − $' + have.toFixed(2) + ' = $' + shortAmt.toFixed(2) + '。',
        { mode: 'fill', trap: 'Empréstimo com dólares e décimos para calcular o valor em falta' });
    },
    function () { // T16 [陷阱] 價目表多餘資訊干擾
      var p1 = 12.8, p2 = 9.5, p3 = 25.0;
      var tot = H.rd(p1 + p2, 1);
      return H.mkQ(2, 'Tabela de preços da cantina: sanduíche $12.80, chocolate quente $9.50, salada $25.00. O Pedro comprou apenas uma sanduíche e um chocolate quente. Quantos dólares deve pagar ao todo?',
        '$' + tot.toFixed(2), ['$47.30', '$37.80', '$34.50'],
        'O preço da salada é informação supérflua; preço total = $12.80 + $9.50 = $' + tot.toFixed(2) + '。',
        { mode: 'fill', trap: 'Informação supérflua na tabela de preços' });
    },
    function () { // T17 [陷阱] 4 元 5 仙（$4.05）vs 4 元 5 角（$4.50）！
      var d = H.ri(3, 9), c = H.pick([2, 5, 8]);
      return H.mkQ(2, 'Escreva "' + d + ' dólar(es) e ' + c + ' décimos» como preço, o Lucas escreveu «$' + d + '.0' + c + ' ». Está escrito corretamente? Como se deve escrever?',
        'Incorreto, deve escrever-se $' + d + '.' + c + '0',
        ['Correto, é exatamente $' + d + '.0' + c, 'Incorreto, deve escrever-se $' + d + '.00' + c, 'Incorreto, deve escrever-se $0. ' + d + c],
        c + ' décimos = ' + (c * 10) + ' cêntimos; deve ser escrito na casa dos décimos como $' + d + '.' + c + '0($' + d + '.0' + c + ' são ' + c + ' cêntimos!).',
        { mode: 'mc', trap: 'Confundir décimos com cêntimos ($X.0Y vs $X.Y0)' });
    },
    function () { // T18 [陷阱] 付兩張紙幣（例如兩張 20 元 ＝ 40 元）求找回
      var price = H.pick([28.6, 31.4, 33.8]), paid = 40, change = H.rd(paid - price, 1);
      return H.mkQ(2, 'A compra de material escolar custa ao todo $' + price.toFixed(2) + '. A Beatriz pagou com [duas notas de 20 dólares]. Quantos dólares deve receber de troco?',
        '$' + change.toFixed(2), ['$' + H.rd(Math.abs(20 - price), 2).toFixed(2), '$' + H.rd(50 - price, 2).toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2)],
        'Duas notas de 20 dólares perfazem $40.00; troco = $40.00 - $' + price.toFixed(2) + ' = $' + change.toFixed(2) + '。',
        { mode: 'fill', trap: 'Cálculo do pagamento total com várias notas' });
    },
    function () { // T19 [高階] 買兩件貨品加「買滿 50 元減 5 元」優惠找回（列式應用題）
      var p1 = 28.5, p2 = 26.8, disc = 5, paid = 100;
      var net = H.rd(p1 + p2 - disc, 1), change = H.rd(paid - net, 1);
      return H.mkQ(3, '(Problema com expressão) Promoção do supermercado: «Desconto imediato de $5 em compras a partir de $50». A mãe comprou $28.50 de fruta e $26.80 de leite fresco, e pagou com uma nota de 100 dólares. Quantos dólares deve receber de troco? (Deve usar parênteses na expressão)',
        '$' + change.toFixed(2), ['$' + net.toFixed(2), '$' + H.rd(paid - p1 - p2, 2).toFixed(2), '$' + H.rd(change - 5, 2).toFixed(2)],
        'Expressão: 100 - (28.50 + 26.80 - 5) = 100 - 50.30 = $' + change.toFixed(2) + '。',
        { mode: 'word', trap: 'Desconto por valor mínimo e troco de 100 dólares com decimais' });
    },
    function () { // T20 [高階] 買 2 件相同貨品總價找回（小數連加＋退位）
      var p = H.pick([16.8, 18.5, 22.4]), paid = 50;
      var tot = H.rd(p * 2, 1), change = H.rd(paid - tot, 1);
      return H.mkQ(3, '(Problema com expressão) Cada caixa de chocolates custa $' + p.toFixed(2) + ', o pai comprou 2 caixas e pagou com uma nota de $50. Quanto deve receber de troco?',
        '$' + change.toFixed(2), ['$' + tot.toFixed(2), '$' + H.rd(paid - p, 2).toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2)],
        '2 caixas custam ao todo $' + p.toFixed(2) + ' + $' + p.toFixed(2) + ' = $' + tot.toFixed(2) + '; troco: $50.00 - $' + tot.toFixed(2) + ' = $' + change.toFixed(2) + '。',
        { mode: 'word', trap: 'Total de dois artigos ao mesmo preço e cálculo do troco' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['pt'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 13. MATH-P3-13-PARALLEL：平行線（20 種題型，附線段 SVG！）
  // =========================================================================
  B.P3['MATH-P3-13-PARALLEL'] = [
    function () { // T01 辨認平行線（附 SVG）
      return H.mkQ(1, 'Observa as duas retas A e B na figura. Qual é a relação entre elas?',
        'São paralelas entre si (formam um par de retas paralelas)', ['São perpendiculares entre si', 'Cruzam-se formando um ângulo agudo', 'Linhas curvas'],
        'Por mais que se prolonguem as retas A e B para ambos os lados, nunca se cruzam e a distância perpendicular entre elas é sempre igual; portanto, são retas paralelas.',
        { mode: 'mc', svg: H.SVG3.parallelLines('parallel') });
    },
    function () { // T02 辨認垂直線與平行線區別（附 SVG）
      return H.mkQ(1, 'Na figura, duas retas cruzam-se formando um ângulo reto (90°). Como se chamam essas duas retas?',
        'Retas perpendiculares (perpendiculares entre si)', ['Retas paralelas (paralelas entre si)', 'Linha curva', 'Linhas curvas (arcos)'],
        'Duas retas que se cruzam formando um ângulo reto chamam-se «retas perpendiculares»; as que nunca se cruzam chamam-se «retas paralelas».',
        { mode: 'mc', svg: H.SVG3.parallelLines('perp') });
    },
    function () { // T03 平行線的核心定義
      return H.mkQ(1, 'Num mesmo plano, qual das seguintes opções define melhor um «par de retas paralelas»?',
        'Duas retas que nunca se cruzam e cuja distância perpendicular entre elas é igual em toda a extensão',
        ['Dois segmentos de reta são paralelos desde que não se toquem de momento', 'Dois segmentos de reta que têm de ter exatamente o mesmo comprimento', 'Duas retas que têm de estar na posição horizontal'],
        'A característica essencial das retas paralelas é «nunca se cruzarem quando prolongadas indefinidamente» e manterem «a mesma distância perpendicular em todo o lado», independentemente do comprimento ou de serem horizontais.', { mode: 'mc' });
    },
    function () { // T04 生活中的平行線實例
      var good = H.pick(['Os dois carris retos de uma linha do metro', 'As duas bordas retas, superior e inferior, de uma régua', 'As faixas brancas retas de uma passadeira', 'As duas bordas, superior e inferior, de um quadro retangular']);
      return H.mkQ(1, 'Qual dos seguintes exemplos do dia a dia representa melhor «retas paralelas»?',
        good, ['As duas lâminas de uma tesoura aberta', 'Os ponteiros das horas e dos minutos às 3 horas em ponto', 'Os dois traços da letra «V»'],
        good + ' mantêm sempre a mesma distância entre si e não se cruzam, sendo um exemplo de retas paralelas.', { mode: 'mc' });
    },
    function () { // T05 數長方形有多少組平行線
      return H.mkQ(1, 'Quantos pares de lados opostos paralelos tem um retângulo?',
        '2 pares', ['1 par', '4 pares', '0 pares'],
        'Um retângulo tem 1 par de lados «superior e inferior» e 1 par «esquerdo e direito», totalizando 2 pares de lados opostos paralelos.', { mode: 'mc' });
    },
    function () { // T06 數梯形有多少組平行線（附 SVG）
      return H.mkQ(1, 'Observa o trapézio da figura. Quantos pares de lados paralelos tem e quais são?',
        'Apenas 1 par (o lado superior A e o lado inferior C)', ['Tem 2 pares (A com C, e B com D)', 'Tem 4 pares', 'Não tem lados paralelos'],
        'Um trapézio tem apenas um par de lados opostos paralelos (A // C); os dois lados oblíquos B e D acabam por se cruzar se forem prolongados para cima.',
        { mode: 'mc', svg: H.SVG3.parallelLines('trap') });
    },
    function () { // T07 數三角形有沒有平行邊
      return H.mkQ(1, 'No máximo, quantos pares de lados paralelos pode ter um triângulo?',
        '0 pares (não tem lados paralelos)', ['1 par', '2 pares', '3 pares'],
        'Num triângulo, quaisquer dois lados cruzam-se num vértice, pelo que nunca pode ter lados paralelos!', { mode: 'mc' });
    },
    function () { // T08 正六邊形有多少組平行對邊
      return H.mkQ(1, 'Quantos pares de lados opostos paralelos tem um «hexágono regular»?',
        '3 pares', ['2 pares', '6 pares', '1 par'],
        'Num hexágono regular, os 6 lados são paralelos dois a dois (opostos), formando 6 ÷ 2 = 3 pares de lados paralelos.', { mode: 'mc' });
    },
    function () { // T09 平行線間垂直距離處處相等（數值題）
      var d = H.ri(3, 9);
      return H.mkQ(1, 'As retas A e B são paralelas entre si. Se na extremidade esquerda a distância perpendicular entre elas medir ' + d + ' cm, depois de deslocar 20 cm para a direita, qual é a distância perpendicular entre as duas retas (em cm)?',
        d + ' cm', [(d + 20) + ' cm', (d * 2) + ' cm', '20 cm'],
        'A distância entre retas paralelas é igual em toda a extensão; por mais que se desloque para a direita, a distância perpendicular continua a ser ' + d + ' cm!', { mode: 'fill' });
    },
    function () { // T10 畫平行線的工具方法
      return H.mkQ(1, 'Para traçar com precisão uma reta paralela a uma reta dada, que conjunto de instrumentos geométricos se costuma usar fazendo deslizar um sobre o outro?',
        'Uma régua e um esquadro', ['Apenas um compasso', 'Apenas uma borracha', 'Apenas um transferidor'],
        'Encostando um dos catetos do esquadro à régua e fazendo-o deslizar, consegue-se traçar retas paralelas com precisão.', { mode: 'mc' });
    },
    function () { // T11 英文字母找平行線
      var good = H.pick(['H', 'E', 'F', 'N', 'Z']);
      return H.mkQ(1, 'Entre as letras maiúsculas impressas padrão, qual das seguintes letras contém um par de «linhas paralelas»?',
        good, ['L', 'T', 'V'],
        'A letra ' + good + ' contém traços paralelos entre si; L e T têm apenas linhas perpendiculares, e os dois lados do V cruzam-se.', { mode: 'mc' });
    },
    function () { // T12 判斷是否平行（斜放的平行線仍是平行線！）
      return H.mkQ(1, 'Duas retas inclinadas a 45° para cima e para a direita mantêm sempre a mesma distância entre si. São retas paralelas?',
        'Sim, as retas paralelas podem ser horizontais, verticais ou inclinadas em qualquer direção',
        ['Não, as retas paralelas têm de ser horizontais', 'Não, retas inclinadas nunca são paralelas', 'Apenas retas verticais contam como paralelas'],
        'Desde que estejam no mesmo plano e nunca se cruzem, podem ser paralelas em qualquer direção (horizontal, vertical ou inclinada)!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 視覺看起來未相交但延長後會相交的線段！（附 SVG）
      return H.mkQ(2, 'Observa os dois segmentos de reta verdes na figura. De momento não se cruzam; são paralelos? Porquê?',
        'Não, porque a distância entre eles vai diminuindo e, se forem prolongados para a direita, vão cruzar-se',
        ['Sim, porque na figura as duas linhas não se tocam', 'Sim, porque ambas são linhas retas', 'Não é possível determinar'],
        'Para saber se são paralelas, é preciso ver se se cruzam ao «prolongar indefinidamente»! Na figura, a distância é maior à esquerda e menor à direita; ao prolongar, cruzam-se, logo não são paralelas!',
        { mode: 'mc', svg: H.SVG3.parallelLines('converge'), trap: 'Confundir segmentos curtos que ainda não se cruzam com retas paralelas' });
    },
    function () { // T14 [陷阱] 兩條長度不同的線段能否互相平行？
      return H.mkQ(2, 'O segmento A mede 3 cm e o segmento B mede 10 cm. Ambos estão na horizontal e mantêm sempre 4 cm de distância entre si. São paralelos?',
        'São paralelos entre si (o paralelismo não depende do comprimento)', ['Não são paralelos, porque têm comprimentos diferentes', 'Não são paralelos, porque um é demasiado curto', 'Só podem ser considerados perpendiculares'],
        'O paralelismo depende apenas de terem a mesma direção e nunca se cruzarem ao prolongar, não tendo nada a ver com o comprimento dos segmentos!',
        { mode: 'mc', trap: 'Pensar erradamente que segmentos paralelos têm de ter o mesmo comprimento' });
    },
    function () { // T15 [陷阱] 同垂直於第三條直線的兩條直線互相平行！
      return H.mkQ(2, 'Num mesmo plano, a reta A é perpendicular à reta C, e a reta B também é perpendicular à reta C (sendo A e B retas distintas). Qual é a relação entre as retas A e B?',
        'São paralelas entre si', ['São perpendiculares entre si', 'Cruzam-se formando um ângulo agudo', 'Não têm nenhuma relação'],
        'Num mesmo plano, duas retas perpendiculares à mesma reta são necessariamente «paralelas entre si» (tal como os dois montantes de uma escada são perpendiculares aos degraus).',
        { mode: 'mc', trap: 'Duas retas perpendiculares a uma terceira reta são sempre paralelas entre si' });
    },
    function () { // T16 [陷阱] 平行線間的「垂線段最短」（斜線比垂直距離長！）
      var d = H.ri(4, 8);
      return H.mkQ(2, 'A distância perpendicular entre duas retas paralelas é de ' + d + ' cm. Se traçarmos um «segmento inclinado» ligando as duas retas paralelas, o que podemos afirmar sobre o comprimento desse segmento?',
        'Maior que ' + d + ' cm', ['Igual a ' + d + ' cm', 'Menor que ' + d + ' cm', 'É certamente ' + (d * 2) + ' cm'],
        'Entre duas retas paralelas, «o segmento perpendicular é o mais curto»; qualquer segmento inclinado que as ligue é necessariamente mais comprido do que a distância perpendicular de ' + d + ' cm!',
        { mode: 'mc', trap: 'O segmento perpendicular entre retas paralelas é o mais curto' });
    },
    function () { // T17 [陷阱] 字母「E」有幾組平行線？（3 條橫線兩兩平行 ＝ 3 對！）
      return H.mkQ(2, 'Na letra maiúscula «E», os três segmentos horizontais (superior, do meio e inferior) são paralelos entre si. Quantos pares de segmentos paralelos formam ao todo?',
        '3 pares (superior com meio, meio com inferior, superior com inferior)', ['1 par', '2 pares', '6 pares'],
        'Agrupando 3 retas paralelas duas a duas: a 1.ª com a 2.ª, a 2.ª com a 3.ª e a 1.ª com a 3.ª — são 3 pares ao todo!',
        { mode: 'mc', trap: '3 retas paralelas formam 3 pares e não 2 pares' });
    },
    function () { // T18 [陷阱] 同一組平行線之間畫出所有垂直線段，它們的關係是？
      return H.mkQ(2, 'Entre duas retas paralelas horizontais, traçam-se 3 segmentos perpendiculares que ligam a reta superior à inferior. Qual é a relação de comprimento e posição entre estes 3 segmentos?',
        'Têm exatamente o mesmo comprimento e são paralelos entre si',
        ['Têm comprimentos diferentes, mas são paralelos entre si', 'Têm o mesmo comprimento, mas cruzam-se entre si', 'Apenas o segmento do meio é o mais comprido'],
        'A distância entre retas paralelas é igual em toda a extensão, e segmentos perpendiculares à mesma reta são paralelos entre si; logo, os 3 segmentos perpendiculares têm igual comprimento e são paralelos!',
        { mode: 'mc', trap: 'Todos os segmentos perpendiculares entre retas paralelas têm igual comprimento e são paralelos' });
    },
    function () { // T19 [高階] 兩組平行線相交圍成甚麼圖形？
      return H.mkQ(3, '(Desafio) Num mesmo plano, ao cruzar «dois pares de retas paralelas com direções diferentes», que tipo de figura é «necessariamente» o quadrilátero formado no centro?',
        'Paralelogramo', ['Trapézio', 'Quadrado', 'Triângulo'],
        'O quadrilátero formado tem exatamente «dois pares de lados opostos paralelos», pelo que é necessariamente um paralelogramo (se os dois pares forem perpendiculares, será um retângulo ou quadrado, que também são paralelogramos)!',
        { mode: 'mc', trap: 'A interseção de dois pares de retas paralelas forma sempre um paralelogramo' });
    },
    function () { // T20 [高階] 數方格／漢字「田」或「井」的平行線對數
      return H.mkQ(3, '(Desafio) Quantos pares de lados paralelos existem num pentágono regular? (Atenção aos polígonos regulares com número ímpar de lados!)',
        '0 pares (não tem lados paralelos)', ['1 par', '2 pares', '5 pares'],
        'Apenas os polígonos regulares com número «par» de lados (quadrado, hexágono regular, octógono regular…) têm lados opostos paralelos; um pentágono regular não tem quaisquer lados paralelos!',
        { mode: 'mc', trap: 'Polígonos regulares com número ímpar de lados não têm lados opostos paralelos' });
    }
  ];

  // =========================================================================
  // 14. MATH-P3-14-QUADS2：平行四邊形與梯形的特性（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-14-QUADS2'] = [
    function () { // T01 平行四邊形定義
      return H.mkQ(1, 'Sobre o «paralelogramo», qual das seguintes propriedades tem ele necessariamente?',
        'Tem dois pares de lados opostos paralelos e os lados opostos têm o mesmo comprimento',
        ['Tem apenas um par de lados opostos paralelos', 'Os quatro lados têm de ser todos iguais', 'Os quatro ângulos têm de ser todos retos'],
        'Um paralelogramo tem dois pares de lados opostos paralelos e iguais, e ângulos opostos iguais; mas não tem necessariamente ângulos retos nem os quatro lados iguais.', { mode: 'mc' });
    },
    function () { // T02 梯形定義（香港標準：只有一組對邊平行！）
      return H.mkQ(1, 'Como se chama um quadrilátero que tem «apenas um par de lados opostos paralelos»?',
        'Trapézio', ['Paralelogramo', 'retângulo', 'Quadrado'],
        'Um quadrilátero com apenas um par de lados opostos paralelos é um trapézio.', { mode: 'mc', svg: H.SVG3.parallelLines('trap') });
    },
    function () { // T03 平行四邊形對邊相等求未知邊長
      var a = H.ri(7, 15), b = H.ri(4, 6);
      return H.mkQ(1, 'Dois lados adjacentes de um paralelogramo medem ' + a + ' cm e ' + b + ' cm, respetivamente. Quanto medem os outros dois lados (em cm)?',
        a + ' cm e ' + b + ' cm', [a + ' cm e ' + a + ' cm', b + ' cm e ' + b + ' cm', (a + b) + ' cm e ' + b + ' cm'],
        'Os lados opostos de um paralelogramo são iguais, pelo que os outros dois lados medem igualmente ' + a + ' cm e ' + b + ' cm。', { mode: 'mc' });
    },
    function () { // T04 平行四邊形周界（四邊相加）
      var a = H.ri(8, 15), b = H.ri(4, 7), p = 2 * (a + b);
      return H.mkQ(1, 'Dois lados adjacentes de um paralelogramo medem ' + a + ' centímetros e ' + b + ' centímetros. Qual é o comprimento total dos seus quatro lados (perímetro), em centímetros?',
        p + ' centímetros', [(a + b) + ' centímetros', (a * b) + ' centímetros', (2 * a + b) + ' centímetros'],
        'Os lados opostos são iguais; comprimento total = (' + a + ' + ' + b + ') × 2 = ' + p + ' centímetros.', { mode: 'fill' });
    },
    function () { // T05 直角梯形的直角數量
      return H.mkQ(1, 'Quantos ângulos retos tem um «trapézio retângulo»?',
        '2 moedas', ['1 moeda', '3 vezes', '4 números'],
        'Num trapézio, as bases superior e inferior são paralelas; se um lado oblíquo for perpendicular a uma base, forma um ângulo reto com cada base, num total de 2 ângulos retos!', { mode: 'mc' });
    },
    function () { // T06 等腰梯形的特性
      return H.mkQ(1, 'Além de ter apenas um par de lados opostos paralelos, que outra propriedade especial tem o «trapézio isósceles»?',
        'Os dois lados não paralelos têm o mesmo comprimento', ['A base superior e a base inferior têm o mesmo comprimento', 'Os quatro lados são todos iguais', 'Os quatro ângulos são retos'],
        'Num trapézio isósceles, os dois lados oblíquos têm o mesmo comprimento (mas as duas bases não podem ser iguais, senão seria um paralelogramo!).', { mode: 'mc' });
    },
    function () { // T07 香港集合包容定義：正方形與長方形均屬平行四邊形！
      return H.mkQ(1, 'Segundo a classificação da matemática escolar de Hong Kong, qual dos seguintes quadriláteros [é] um paralelogramo?',
        'Tanto o retângulo como o quadrado são paralelogramos',
        ['Só figuras inclinadas são paralelogramos; o retângulo não conta', 'O trapézio é um paralelogramo', 'Só o quadrado conta; o retângulo não'],
        'Tanto o retângulo como o quadrado têm dois pares de lados opostos paralelos, cumprindo perfeitamente a definição de paralelogramo!', { mode: 'mc' });
    },
    function () { // T08 飲管選材砌平行四邊形
      return H.mkQ(1, 'O Lucas quer usar 4 palhinhas para formar um paralelogramo. Qual dos seguintes conjuntos de comprimentos [pode] formar um paralelogramo?',
        '6 cm, 6 cm, 9 cm, 9 cm', ['5 cm, 6 cm, 7 cm, 8 cm', '4 cm, 4 cm, 4 cm, 8 cm', '5 cm, 5 cm, 6 cm, 9 cm'],
        'Os lados opostos de um paralelogramo têm de ser iguais, pelo que as 4 palhinhas devem formar dois pares de comprimentos iguais (6, 6, 9, 9).', { mode: 'mc' });
    },
    function () { // T09 飲管選材砌梯形
      return H.mkQ(1, 'Para construir um «trapézio isósceles», qual dos seguintes conjuntos de comprimentos de lados é o mais adequado?',
        'Base superior 5 cm, base inferior 9 cm, cada lado oblíquo 6 cm',
        ['Base superior 7 cm, base inferior 7 cm, cada lado oblíquo 6 cm', 'Todos os quatro lados com 6 cm', 'Base superior 5 cm, base inferior 9 cm, lados oblíquos de 4 cm e 7 cm'],
        'Num trapézio isósceles, os dois lados oblíquos têm de ser iguais e as bases superior e inferior têm de ser diferentes (se ambas as bases medirem 7 cm, forma-se um paralelogramo!).', { mode: 'mc' });
    },
    function () { // T10 梯形的上底、下底與腰
      return H.mkQ(1, 'Num trapézio, como se chama o par de lados opostos que são paralelos entre si?',
        'Base superior e base inferior', ['Os dois lados não paralelos', 'Diagonais', 'Altura e hipotenusa'],
        'Num trapézio, o par de lados paralelos entre si são a «base superior» e a «base inferior» (mesmo que o trapézio esteja na horizontal, os lados opostos paralelos continuam a ser as bases!).', { mode: 'mc' });
    },
    function () { // T11 平行四邊形活動易變形特性（生活應用）
      return H.mkQ(1, 'Os portões extensíveis e alguns cabides são desenhados com grelhas em forma de «paralelogramo». Que propriedade do paralelogramo é aproveitada?',
        'Deforma-se facilmente ao ser puxado (não tem rigidez)', ['Nunca se deforma (tem rigidez)', 'Tem apenas um par de lados paralelos', 'Os quatro ângulos são sempre retos'],
        'Os triângulos são rígidos e não se deformam facilmente; os paralelogramos deformam-se e articulam-se com facilidade, sendo ideais para portões extensíveis.', { mode: 'mc' });
    },
    function () { // T12 判斷是否屬於四邊形
      return H.mkQ(1, 'Quantos lados e quantos ângulos têm tanto o paralelogramo como o trapézio?',
        '4 lados e 4 ângulos', ['3 lados e 3 ângulos', '4 lados e 2 ângulos', '5 lados e 5 ângulos'],
        'Ambos são quadriláteros, pelo que cada um tem 4 lados retos e 4 ângulos.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 釘板上把平行四邊形其中一個頂點移動一格變梯形
      return H.mkQ(2, 'Num geoplano, formou-se um retângulo (base superior com 5 unidades e base inferior com 5 unidades). Se esticarmos apenas o vértice superior direito 2 unidades para a direita (ficando a base superior com 7 unidades e a inferior com 5 unidades), em que quadrilátero se transforma?',
        'Trapézio retângulo', ['Paralelogramo', 'Quadrado', 'Losango'],
        'As bases superior e inferior continuam paralelas, mas já não têm o mesmo comprimento (7 ≠ 5), e do lado esquerdo mantêm-se dois ângulos retos; logo, transforma-se num «trapézio retângulo»!',
        { mode: 'mc', trap: 'Mover um vértice no geoplano transforma um paralelogramo num trapézio' });
    },
    function () { // T14 [陷阱] 一個梯形【最多】可以有多少個直角？（2 個，不可能是 3 個！）
      return H.mkQ(2, 'Quantos ângulos retos pode ter «no máximo» um trapézio?',
        '2 moedas', ['1 moeda', '3 vezes', '4 números'],
        'Se um quadrilátero tiver 3 ângulos retos, o 4.º ângulo também será reto e passará a ser um retângulo (dois pares de lados paralelos, já não é um trapézio!). Logo, um trapézio pode ter no máximo 2 ângulos retos!',
        { mode: 'mc', trap: 'Um trapézio não pode ter 3 nem 4 ângulos retos' });
    },
    function () { // T15 [陷阱] 一個梯形【最多】可以有多少條邊相等？（3 條！）
      return H.mkQ(2, 'Quantos lados com o mesmo comprimento pode ter «no máximo» um trapézio?',
        '3 lados', ['2', '4', '0 lados'],
        'Se os 4 lados forem todos iguais, é um losango ou quadrado (dois pares de lados paralelos, não é trapézio); mas um trapézio isósceles com «base superior = lado esquerdo = lado direito» pode ter 3 lados iguais!',
        { mode: 'mc', trap: 'Um trapézio tem no máximo 3 lados iguais (com 4 passa a losango)' });
    },
    function () { // T16 [陷阱] 橫放的梯形辨別（平行對邊在左右！）
      return H.mkQ(2, 'Rodando um trapézio 90° para ficar na horizontal, os lados opostos paralelos passam a ficar à esquerda e à direita. Continua a ser um trapézio?',
        'Sim, a forma da figura não muda por causa da rotação', ['Não, os lados paralelos de um trapézio têm de estar em cima e em baixo', 'Transforma-se num paralelogramo', 'Transforma-se num retângulo'],
        'Desde que continue a ter «apenas um par de lados opostos paralelos», rode o ângulo que rodar, continua a ser um trapézio!',
        { mode: 'mc', trap: 'A forma da figura mantém-se após a rotação' });
    },
    function () { // T17 [陷阱] 長方形框架拉斜成平行四邊形，邊長與角怎變？
      return H.mkQ(2, 'Ao inclinar uma armação retangular para formar um paralelogramo comum, o que acontece ao comprimento dos quatro lados e aos quatro ângulos?',
        'O comprimento dos quatro lados mantém-se; os quatro ângulos retos passam a dois ângulos agudos e dois ângulos obtusos',
        ['Os quatro lados ficam mais curtos; os quatro ângulos continuam retos', 'Os lados opostos deixam de ser iguais; transforma-se num trapézio', 'Os quatro lados ficam mais compridos; aparecem dois ângulos retos'],
        'O comprimento dos lados da armação não mudou, pelo que os lados opostos continuam iguais e paralelos; porém, os 4 ângulos de 90° passam a 2 ângulos agudos e 2 ângulos obtusos.',
        { mode: 'mc', trap: 'Ao inclinar a armação, os lados mantêm o comprimento mas os ângulos mudam' });
    },
    function () { // T18 [陷阱] 多項分類（全對才給分）：以下哪些有兩組平行邊？
      return H.mkQ(2, 'Entre «quadrado, retângulo, paralelogramo comum, trapézio retângulo, trapézio isósceles», quantas figuras têm «dois pares de lados opostos paralelos»? (Só pontua se acertar totalmente)',
        '3 tipos (quadrado, retângulo, paralelogramo comum)', ['1 tipo (apenas o paralelogramo comum)', '2 tipos (retângulo e quadrado)', 'Todos os 5 tipos'],
        'Ambos os tipos de trapézio têm apenas um par de lados paralelos; o quadrado, o retângulo e o paralelogramo comum perfazem 3 tipos com dois pares de lados paralelos.',
        { mode: 'mc', trap: 'Na classificação dos quadriláteros, é comum esquecer o quadrado e o retângulo' });
    },
    function () { // T19 [高階] 用等腰梯形與平行四邊形拼圖求周界（應用題）
      var top = 5, bot = 9, leg = 6;
      var p = top + bot + 2 * leg;
      return H.mkQ(3, '(Problema) Num trapézio isósceles, a base superior mede ' + top + ' cm, a base inferior mede ' + bot + ' cm e um dos lados não paralelos mede ' + leg + ' cm. Se rodearmos este trapézio isósceles com uma fita de 30 cm de comprimento, a fita chega? Quantos cm sobram ou faltam?',
        'Chega, sobram ' + (30 - p) + ' cm', ['Não chega, faltam ' + (30 - p) + ' cm', 'Chega, sobram ' + (30 - top - bot - leg) + ' cm', 'Dá exatamente'],
        'Os dois lados não paralelos do trapézio isósceles medem ' + leg + ' cm cada um, perímetro = ' + top + ' + ' + bot + ' + ' + leg + ' + ' + leg + ' = ' + p + ' cm < 30 cm, sobram 30 - ' + p + ' = ' + (30 - p) + ' cm。',
        { mode: 'word', trap: 'No trapézio isósceles, é preciso somar os dois lados não paralelos para calcular o perímetro' });
    },
    function () { // T20 [高階] 從梯形剪一刀分出最大平行四邊形（邊長推理）
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), leg = H.ri(5, 9);
      return H.mkQ(3, '(Desafio) Num trapézio com base superior de ' + top + ' cm, base inferior de ' + bot + ' cm e lado esquerdo de ' + leg + ' cm, faz-se um corte paralelo ao lado esquerdo para o dividir num paralelogramo e num triângulo. Quanto mede, em cm, a base desse triângulo?',
        (bot - top) + ' cm', [top + ' cm', bot + ' cm', leg + ' cm'],
        'As bases superior e inferior do paralelogramo obtido medem ambas ' + top + ' cm, logo a parte restante da base inferior original (ou seja, a base do triângulo) = ' + bot + ' − ' + top + ' = ' + (bot - top) + ' cm!',
        { mode: 'word', trap: 'Relação entre a divisão do trapézio num paralelogramo e a base do triângulo' });
    }
  ];

  // =========================================================================
  // 15. MATH-P3-15-TRIS：三角形分類與重疊身分（20 種題型，附三角形 SVG！）
  // =========================================================================
  B.P3['MATH-P3-15-TRIS'] = [
    function () { // T01 辨認等邊三角形（附 SVG）
      var s = H.ri(5, 11);
      return H.mkQ(1, 'Observa os comprimentos dos três lados do triângulo na figura. Que tipo de triângulo é?',
        'Triângulo equilátero', ['Triângulo escaleno', 'Triângulo retângulo', 'Triângulo obtusângulo'],
        'Os três lados medem todos ' + s + ' cm (três lados iguais), logo é um triângulo equilátero.',
        { mode: 'mc', svg: H.SVG3.triFig('equi', s, s, s) });
    },
    function () { // T02 辨認等腰三角形（附 SVG）
      var leg = H.ri(7, 12), base = H.ri(4, 6);
      return H.mkQ(1, 'Observa os comprimentos dos lados do triângulo na figura. Que tipo de triângulo é?',
        'Triângulo isósceles', ['Triângulo equilátero', 'Triângulo escaleno', 'Triângulo retângulo'],
        'Tem dois lados com o mesmo comprimento ( ' + leg + ' cm cada) e outro diferente; é um triângulo isósceles.',
        { mode: 'mc', svg: H.SVG3.triFig('iso', leg, leg, base) });
    },
    function () { // T03 辨認直角三角形（附 SVG）
      return H.mkQ(1, 'Observa a figura: este triângulo tem um ângulo reto e os três lados têm comprimentos diferentes (6 cm, 8 cm, 10 cm). Como se chama este triângulo?',
        'Triângulo retângulo', ['Triângulo equilátero', 'Triângulo isósceles', 'Triângulo retângulo isósceles'],
        'Tem um ângulo reto e três lados diferentes; é um triângulo retângulo (não isósceles).',
        { mode: 'mc', svg: H.SVG3.triFig('right', 6, 8, 10) });
    },
    function () { // T04 辨認等腰直角三角形（雙重身分！附 SVG）
      var s = H.ri(5, 10);
      return H.mkQ(1, 'Observa a figura: este triângulo tem um ângulo reto e os dois lados que formam esse ângulo reto medem ambos ' + s + ' cm. Que dois tipos de triângulo é este ao mesmo tempo?',
        'Triângulo retângulo isósceles (é simultaneamente isósceles e retângulo)',
        ['Triângulo retângulo equilátero', 'Triângulo retângulo escaleno', 'É apenas um triângulo isósceles, não é retângulo'],
        'Como tem dois lados iguais e um ângulo reto, chama-se «triângulo retângulo isósceles».',
        { mode: 'mc', svg: H.SVG3.triFig('isoRight', s, s, '') });
    },
    function () { // T05 等邊三角形求周界
      var s = H.ri(6, 18), p = 3 * s;
      return H.mkQ(1, 'Um lado de um triângulo equilátero mede ' + s + ' centímetros. Qual é o seu perímetro em centímetros?',
        p + ' centímetros', [(s * 4) + ' centímetros', (s * 2) + ' centímetros', (s + 3) + ' centímetros'],
        'Num triângulo equilátero, os três lados são iguais: ' + s + ' × 3 = ' + p + ' centímetros.', { mode: 'fill' });
    },
    function () { // T06 已知等邊三角形周界反推邊長
      var s = H.ri(7, 19), p = 3 * s;
      return H.mkQ(1, 'Com um arame de ' + p + ' cm de comprimento, forma-se exatamente um triângulo equilátero. Quanto mede cada lado, em cm?',
        s + ' cm', [(p / 2) + ' cm', (p - 3) + ' cm', (s + 2) + ' cm'],
        'Comprimento do lado = ' + p + ' ÷ 3 = ' + s + ' cm。', { mode: 'fill' });
    },
    function () { // T07 等腰三角形已知腰與底求周界
      var leg = H.ri(8, 14), base = H.ri(5, 9), p = 2 * leg + base;
      return H.mkQ(1, 'A base de um triângulo isósceles mede ' + base + ' cm e um dos lados não paralelos mede ' + leg + ' cm. Qual é o seu perímetro em cm?',
        p + ' cm', [(leg + base) + ' cm', (2 * base + leg) + ' cm', (3 * leg) + ' cm'],
        'Os dois lados iguais medem ambos ' + leg + ' cm cada um, perímetro = ' + leg + ' + ' + leg + ' + ' + base + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T08 已知等腰三角形周界與底求腰長
      var base = H.ri(6, 12), leg = H.ri(8, 15), p = base + 2 * leg;
      return H.mkQ(1, 'O perímetro de um triângulo isósceles é ' + p + ' cm e a base mede ' + base + ' cm. Quanto mede cada um dos outros dois lados, em cm?',
        leg + ' cm', [(p - base) + ' cm', (leg + 2) + ' cm', Math.round(p / 3) + ' cm'],
        'Comprimento de cada lado igual = (' + p + ' − ' + base + ') ÷ 2 = ' + (p - base) + ' ÷ 2 = ' + leg + ' cm。', { mode: 'fill' });
    },
    function () { // T09 三角形穩定性生活應用
      return H.mkQ(1, 'Os quadros de bicicleta e as estruturas metálicas de pontes são frequentemente feitos em forma de «triângulo». Que propriedade do triângulo é aproveitada?',
        'Firmeza e resistência à deformação (rigidez)', ['Fácil de esticar e encurtar', 'Os três lados têm sempre o mesmo comprimento', 'Tem sempre um ângulo reto'],
        'Quando os comprimentos dos três lados de um triângulo são fixos, a sua forma não pode mudar, tendo uma elevada rigidez.', { mode: 'mc' });
    },
    function () { // T10 數一個三角形有多少條邊和頂點
      return H.mkQ(1, 'Que propriedade têm os três ângulos internos de um triângulo equilátero?',
        'Os três ângulos são todos iguais (são todos agudos)', ['Tem um ângulo reto e dois ângulos agudos', 'Tem um ângulo obtuso e dois ângulos agudos', 'Os três ângulos têm medidas diferentes'],
        'Num triângulo equilátero, os três lados são iguais e os três ângulos também são exatamente iguais (todos ângulos agudos de 60°).', { mode: 'mc' });
    },
    function () { // T11 不等邊三角形判斷
      return H.mkQ(1, 'Qual dos seguintes conjuntos de comprimentos de lados forma um «triângulo escaleno»?',
        '5 cm, 7 cm, 9 cm', ['6 cm, 6 cm, 8 cm', '7 cm, 7 cm, 7 cm', '5 cm, 5 cm, 8 cm'],
        'Os três lados medem 5, 7 e 9, todos diferentes entre si; logo, é um triângulo escaleno.', { mode: 'mc' });
    },
    function () { // T12 用飲管拼等腰三角形
      return H.mkQ(1, 'Sobre a mesa há quatro palhinhas de 4 cm, 7 cm, 7 cm e 10 cm. Para escolher 3 e formar um triângulo isósceles, quais se podem escolher?',
        'Escolher 7 cm, 7 cm e 4 cm (ou 7 cm, 7 cm e 10 cm)',
        ['Escolher 4 cm, 7 cm e 10 cm', 'Só se podem usar as 4 juntas', 'Não é possível formar um triângulo isósceles'],
        'Tem de incluir as duas palhinhas iguais de 7 cm como lados iguais, podendo combinar com a de 4 cm ou com a de 10 cm como base (7 + 7 > 10).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 香港集合包含定義：等邊三角形屬於等腰三角形！（核心必考！）
      return H.mkQ(2, 'De acordo com a definição de classificação da matemática escolar de Hong Kong, qual das seguintes afirmações está «correta»?',
        'Todos os triângulos equiláteros são também triângulos isósceles',
        ['Os triângulos equiláteros não pertencem aos triângulos isósceles', 'Todos os triângulos isósceles são triângulos equiláteros', 'Um triângulo equilátero pode ser um triângulo retângulo'],
        'Um triângulo isósceles define-se como tendo «pelo menos dois lados iguais»; como o triângulo equilátero tem três lados iguais, cumpre obviamente a condição de ter «pelo menos dois lados iguais», pelo que é necessariamente um triângulo isósceles!',
        { mode: 'mc', trap: 'Definição por inclusão de conjuntos (HK): equilátero é isósceles' });
    },
    function () { // T14 [陷阱] 一個三角形最多有多少個直角？（只能有 1 個！）
      return H.mkQ(2, 'Quantos ângulos retos pode ter «no máximo» um triângulo?',
        '1 moeda', ['2 moedas', '3 vezes', '0'],
        'Se tivesse 2 ângulos retos, dois lados seriam paralelos entre si e nunca se cruzariam para formar o terceiro vértice (além de a soma dos ângulos internos ultrapassar 180°); logo, só pode ter no máximo 1 ângulo reto!',
        { mode: 'mc', trap: 'Um triângulo tem no máximo 1 ângulo reto' });
    },
    function () { // T15 [陷阱] 等邊三角形能否同時是「直角三角形」？
      return H.mkQ(2, 'A Sofia diz: «Consigo desenhar um [triângulo retângulo equilátero].» Concordas? Porquê?',
        'Não concordo; num triângulo equilátero os três ângulos são iguais (são todos agudos), pelo que é impossível ter um ângulo reto',
        ['Concordo; basta endireitar o triângulo equilátero para ter um ângulo reto', 'Concordo; cortar um quadrado ao meio dá um triângulo retângulo equilátero', 'Não concordo; o triângulo equilátero tem um ângulo obtuso'],
        'Cortar um quadrado ao meio dá um triângulo retângulo «isósceles» (a hipotenusa é maior do que os catetos), nunca um triângulo retângulo equilátero! Num triângulo equilátero, os três ângulos são obrigatoriamente ângulos agudos de 60°!',
        { mode: 'mc', trap: 'Confundir triângulo retângulo isósceles com retângulo equilátero' });
    },
    function () { // T16 [陷阱] 三角形三邊不等式（兩短邊之和必須「大於」最長邊！）
      return H.mkQ(2, 'Qual dos seguintes conjuntos de palhinhas «não consegue» formar um triângulo? (Atenção à soma dos dois lados mais curtos!)',
        '3 cm, 4 cm, 8 cm', ['4 cm, 5 cm, 6 cm', '5 cm, 5 cm, 8 cm', '6 cm, 7 cm, 10 cm'],
        '3 + 4 = 7 < 8; a soma dos dois lados mais curtos não chega ao comprimento do lado mais comprido, pelo que não fecha para formar um triângulo!',
        { mode: 'mc', trap: 'A soma dos dois lados mais curtos tem de ser maior do que o terceiro lado' });
    },
    function () { // T17 [陷阱] 兩短邊之和「剛好等於」最長邊也不能圍成三角形！
      return H.mkQ(2, 'Ligando ponta com ponta três palhinhas de 4 cm, 5 cm e 9 cm, é possível formar um triângulo?',
        'Não, porque 4 + 5 = 9, ficando apenas sobrepostas numa linha reta',
        ['Sim, forma um triângulo escaleno', 'Sim, forma um triângulo retângulo', 'Sim, forma um triângulo isósceles'],
        'A soma dos dois lados mais curtos tem de ser «estritamente maior» do que o terceiro lado (com 4 + 5 = 9 apenas ficam esticadas numa linha reta, sem formar triângulo!).',
        { mode: 'mc', trap: 'Quando a soma dos dois lados mais curtos é igual ao terceiro lado, também não forma triângulo' });
    },
    function () { // T18 [陷阱] 已知等腰三角形兩邊長（如 3 cm 和 7 cm），求周界！（腰必是 7 cm！）
      return H.mkQ(2, 'Dois dos lados de um triângulo isósceles medem 3 cm e 7 cm. Qual é o perímetro deste triângulo isósceles, em cm? (Verifica com cuidado se é possível formá-lo!)',
        '17 cm', ['13 cm', 'Tanto 13 cm como 17 cm servem', '10 cm'],
        'Se os lados iguais medissem 3 cm: 3 + 3 = 6 < 7, não formaria triângulo! Logo, os lados iguais têm de medir 7 cm, os três lados são 7, 7 e 3, e o perímetro = 7 + 7 + 3 = 17 cm!',
        { mode: 'fill', trap: 'Usar a desigualdade triangular para excluir soluções impossíveis ao calcular o perímetro de um triângulo isósceles a partir de dois lados' });
    },
    function () { // T19 [高階] 用鐵線由正方形改圍等邊三角形（列式應用題）
      var sqS = H.pick([6, 9, 12, 15]), p = 4 * sqS, triS = p / 3;
      return H.mkQ(3, '(Problema) Desmancha-se um arame que formava exatamente um quadrado de lado ' + sqS + ' cm e dobra-se para formar um triângulo equilátero. Qual é o comprimento do lado desse triângulo equilátero, em cm?',
        triS + ' cm', [sqS + ' cm', p + ' cm', (triS + 2) + ' cm'],
        'Comprimento total do arame = ' + sqS + ' × 4 = ' + p + ' cm; lado do triângulo equilátero = ' + p + ' ÷ 3 = ' + triS + ' cm。',
        { mode: 'word', trap: 'Conservação do perímetro entre figuras diferentes' });
    },
    function () { // T20 [高階] 遮蓋露出一角猜三角形類型
      return H.mkQ(3, '(Desafio) Há um triângulo dentro de um envelope e vê-se apenas "um ângulo agudo". Que tipo de triângulo pode ser?',
        'Pode ser um triângulo acutângulo, retângulo ou obtusângulo',
        ['Tem de ser um triângulo acutângulo', 'Tem de ser um triângulo equilátero', 'Não pode ser um triângulo obtusângulo'],
        'Qualquer triângulo tem pelo menos 2 ângulos agudos! Por isso, ver apenas 1 ângulo agudo não determina os outros dois ângulos: todos os três tipos de triângulo são possíveis!',
        { mode: 'mc', trap: 'Qualquer triângulo tem pelo menos dois ângulos agudos' });
    }
  ];

  // =========================================================================
  // 16. MATH-P3-16-GRIDMAP：地圖與位置進階（多步方向路線追蹤，20 種題型）
  // =========================================================================
  function genMap3() {
    var ps = H.pickN(['Portão da escola', 'Pátio', 'Biblioteca', 'Sala de música', 'Coreto', 'Refeitório', 'Sala de artes', 'Auditório', 'Jardim'], 9);
    return { items: ps, svg: H.SVG3.gridMap(ps) };
  }

  B.P3['MATH-P3-16-GRIDMAP'] = [
    function () { // T01 單步讀圖：正北／正南／正東／正西（附 SVG）
      var m = genMap3();
      var pack = H.pick([[1, 'Norte'], [7, 'Sul'], [5, 'Este'], [3, 'Oeste']]);
      return H.mkQ(1, 'Observa o mapa da escola na figura: "' + m.items[pack[0]] + '" em relação a "' + m.items[4] + ' » fica em que direção?',
        pack[1], ['Norte', 'Sul', 'Este', 'Oeste'].filter(function (x) { return x !== pack[1]; }),
        'com ' + m.items[4] + ' como centro, ' + m.items[pack[0]] + ' fica a ' + pack[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 單步讀圖：由中心出發找指定方向地點（附 SVG）
      var m = genMap3();
      var pack = H.pick([[1, 'Norte'], [7, 'Sul'], [5, 'Este'], [3, 'Oeste']]);
      var bads = [1, 7, 5, 3].filter(function (i) { return i !== pack[0]; }).map(function (i) { return m.items[i]; });
      return H.mkQ(1, 'Observa a figura. A partir de « ' + m.items[4] + '" — que lugar corresponde a [' + pack[1] + ']?',
        m.items[pack[0]], bads,
        'A partir de ' + m.items[4] + ' e olhando para ' + pack[1] + ' É exatamente ' + m.items[pack[0]] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 四個主要方向口訣（上北、下南、左西、右東）
      return H.mkQ(1, 'Num mapa padrão, se a parte de cima indica o "Norte", que direções ficam exatamente à esquerda e à direita, respetivamente?',
        'À esquerda fica o Oeste e à direita fica o Este', ['À esquerda fica o Este e à direita fica o Oeste', 'À esquerda fica o Sul e à direita fica o Norte', 'À esquerda fica o Norte e à direita fica o Sul'],
        'Regra padrão dos mapas: "Norte em cima, Sul em baixo, Oeste à esquerda, Este à direita".', { mode: 'mc' });
    },
    function () { // T04 相反方向速答
      var pack = H.pick([['Este', 'Oeste'], ['Oeste', 'Este'], ['Norte', 'Sul'], ['Sul', 'Norte']]);
      return H.mkQ(1, 'Qual é a direção diretamente oposta a « ' + pack[0] + '" — qual é a direção exatamente oposta?',
        pack[1], [pack[0], pack[0] === 'Este' || pack[0] === 'Oeste' ? 'Norte' : 'Este', pack[0] === 'Este' || pack[0] === 'Oeste' ? 'Sul' : 'Oeste'],
        'Este opõe-se a Oeste e Sul opõe-se a Norte; portanto, a direção oposta é ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T05 兩步直線路線追蹤（由左上出發，附 SVG）
      var m = genMap3();
      // items[0] -> 向東 1 格 items[1] -> 向南 1 格 items[4]
      return H.mkQ(1, 'Observa a figura. O Lucas vai primeiro de « ' + m.items[0] + '", anda primeiro 1 casa para Este e depois 1 casa para Sul. A que lugar chega?',
        m.items[4], [m.items[1], m.items[3], m.items[5]],
        m.items[0] + ' → (para Este) ' + m.items[1] + ' → (para Sul) ' + m.items[4] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T06 兩步路線追蹤（由左下出發，附 SVG）
      var m = genMap3();
      // items[6] -> 向北 2 格 items[0] -> 向東 1 格 items[1]
      return H.mkQ(1, 'Observa a figura. A Sofia parte de « ' + m.items[6] + '", anda primeiro 2 casas para Norte e depois 1 casa para Este. A que lugar chega?',
        m.items[1], [m.items[0], m.items[4], m.items[2]],
        m.items[6] + ' 2 casas para Norte até ' + m.items[0] + ', e depois 1 casa para Este até ' + m.items[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T07 選擇正確兩步路線（由左下到右上，附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Observa a figura: partindo de "' + m.items[6] + '" e seguindo pelas linhas da grelha (sem andar na diagonal), para chegar a "' + m.items[2] + '", qual dos seguintes percursos está correto?',
        'Andar 2 casas para Este e depois 2 casas para Norte',
        ['Andar 2 casas para Oeste e depois 2 casas para Norte', 'Andar 2 casas para Este e depois 2 casas para Sul', 'Andar 1 casa para Este e depois 2 casas para Norte'],
        m.items[6] + ' fica no canto inferior esquerdo e ' + m.items[2] + ' fica no canto superior direito; é preciso andar 2 casas para Este e 2 casas para Norte.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T08 指南針紅色指針永遠指向哪一方？
      return H.mkQ(1, 'Ao usar uma bússola ao ar livre para identificar direções, para que direção aponta sempre a extremidade da agulha marcada com "N"?',
        'Norte', ['Sul', 'Este', 'Oeste'],
        'Em inglês, N representa North (Norte), S representa South (Sul), E representa East (Este) e W representa West (Oeste).', { mode: 'mc' });
    },
    function () { // T09 格數換算實際距離（每格 50 米）
      var stepM = H.pick([50, 100]), steps = H.ri(3, 5), dist = stepM * steps;
      return H.mkQ(1, 'Num mapa quadriculado, cada casa percorrida representa uma distância real de ' + stepM + ' metros. A Beatriz andou primeiro 2 casas para Norte e depois mais ' + (steps - 2) + ' casas para Este. Quantos metros andou ao todo?',
        dist + ' metros', [(stepM * 2) + ' metros', steps + ' metros', (dist + stepM) + ' metros'],
        'Andou ao todo ' + steps + ' casas: ' + stepM + ' × ' + steps + ' = ' + dist + ' metros.', { mode: 'fill' });
    },
    function () { // T10 順時針四方向順序
      var pack = H.pick([['Norte', 'Este'], ['Este', 'Sul'], ['Sul', 'Oeste'], ['Oeste', 'Norte']]);
      return H.mkQ(1, 'Estavas virado para "' + pack[0] + '". Depois de rodares um ângulo reto para a direita, para que direção estás virado agora?',
        pack[1] + ' quadrado', [pack[0] + ' quadrado', pack[1] === 'Este' || pack[1] === 'Oeste' ? 'Sul' : 'Oeste', pack[1] === 'Este' ? 'Oeste' : 'Este'],
        'Rodar para a direita = rodar 90° no sentido dos ponteiros do relógio (Norte→Este→Sul→Oeste→Norte), passando de ' + pack[0] + ' para ' + pack[1] + '.', { mode: 'mc' });
    },
    function () { // T11 邊格讀圖：同豎列上下關係（附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Observa a figura: « ' + m.items[8] + '" em relação a "' + m.items[2] + ' » fica em que direção?',
        'Sul', ['Norte', 'Este', 'Oeste'],
        m.items[8] + ' Entre ' + m.items[2] + ' (logo abaixo), portanto fica a Sul.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T12 邊格讀圖：同橫排左右關係（附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Observa a figura: « ' + m.items[3] + '" em relação a "' + m.items[5] + ' » fica em que direção?',
        'Oeste', ['Este', 'Norte', 'Sul'],
        m.items[3] + ' Entre ' + m.items[5] + ' (logo à esquerda), portanto fica a Oeste.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 三步折返路線（先東後西抵消！附 SVG）
      var m = genMap3();
      // 從 items[0] 出發：向東 2 格(2) -> 向南 2 格(8) -> 向西 1 格(7)
      return H.mkQ(2, 'Observa a figura: o Miguel parte de "' + m.items[0] + '", anda primeiro 2 casas para Este, depois 2 casas para Sul e por fim 1 casa para Oeste. Em que lugar para?',
        m.items[7], [m.items[8], m.items[6], m.items[4]],
        m.items[0] + ' → (Este 2) ' + m.items[2] + ' → (Sul 2) ' + m.items[8] + ' → (Oeste 1) ' + m.items[7] + '。',
        { mode: 'mc', svg: m.svg, trap: 'Seguir um percurso de três passos para determinar a posição' });
    },
    function () { // T14 [陷阱] 倒推起點！（已知走法與終點，反推原本在哪裏！附 SVG）
      var m = genMap3();
      // 終點 items[5]，走法是「向東 1 格，再向南 1 格」-> 倒推：向北 1 格(2) -> 向西 1 格(1)！
      return H.mkQ(2, 'Observa a figura: o Lucas partiu de um certo lugar, andou primeiro 1 casa para Este, depois 1 casa para Sul e acabou por chegar a "' + m.items[5] + '". De que lugar partiu ele [originalmente]?',
        m.items[1], [m.items[8], m.items[4], m.items[2]],
        'Para andar para trás, invertem-se a ordem e as direções: a partir de ' + m.items[5] + ' anda-se 1 casa para Norte até ' + m.items[2] + ', e depois 1 casa para Oeste para regressar ao ponto de partida ' + m.items[1] + '!',
        { mode: 'mc', svg: m.svg, trap: 'Para descobrir o ponto de partida, inverter a ordem e as direções' });
    },
    function () { // T15 [陷阱] 回程路線描述（方向相反＋次序倒轉！）
      return H.mkQ(2, 'Ao ir para a escola, o Pedro sai de casa, anda primeiro 300 metros para [Norte] e depois 200 metros para [Este] até chegar à escola. Depois das aulas, ao voltar para casa pelo mesmo caminho, como deve andar?',
        'Primeiro andar 200 metros para Oeste e depois 300 metros para Sul',
        ['Primeiro andar 300 metros para Sul e depois 200 metros para Oeste', 'Primeiro andar 200 metros para Este e depois 300 metros para Norte', 'Primeiro andar 300 metros para Oeste e depois 200 metros para Sul'],
        'Para regressar pelo mesmo caminho, é preciso "fazer primeiro o último troço e depois o primeiro" com "a direção oposta em cada troço": primeiro 200 metros para Oeste e depois 300 metros para Sul!',
        { mode: 'mc', trap: 'Esquecer-se de inverter a ordem no regresso' });
    },
    function () { // T16 [陷阱] 參考點對調：「A 在 B 的東方 → B 在 A 的西方」
      var pl = H.pickTwo(H.PLACES);
      return H.mkQ(2, pl[0] + ' Entre ' + pl[1] + ' (400 metros a Sul deste). Então, ' + pl[1] + ' Entre ' + pl[0] + ' fica em que direção?',
        'Exatamente a Norte', ['Exatamente a Sul', 'Exatamente a Este', 'Exatamente a Oeste'],
        'Ao trocar o ponto de referência, a direção inverte-se: ' + pl[1] + ' Entre ' + pl[0] + ' — exatamente a Norte.',
        { mode: 'mc', trap: 'Inversão da direção ao trocar o ponto de referência' });
    },
    function () { // T17 [陷阱] 面向「南方」時，左面是「東方」！（容易搞反！）
      return H.mkQ(2, 'Quando estás de pé virado para "Sul", qual é a direção à tua [esquerda]? (Cuidado para não decorares mecanicamente Oeste à esquerda e Este à direita!)',
        'Este', ['Oeste', 'Norte', 'Sul'],
        '"Oeste à esquerda e Este à direita" só se aplica quando estás virado para Norte! Quando estás virado para Sul, o corpo rodou 180°, pelo que a esquerda passa a ser Este e a direita passa a ser Oeste!',
        { mode: 'mc', trap: 'Aplicar erradamente "Oeste à esquerda e Este à direita" quando virado para Sul' });
    },
    function () { // T18 [陷阱] 走一圈回到起點（缺少的最後一步！）
      return H.mkQ(2, 'Um robô parte do início, anda primeiro 4 casas para Norte, depois 3 casas para Este e a seguir 4 casas para Sul. Para voltar diretamente ao ponto de partida, como deve andar por último?',
        'Andar 3 casas para Oeste', ['Andar 3 casas para Este', 'Andar 4 casas para Sul', 'Andar 4 casas para Norte'],
        'As 4 casas para Norte e as 4 casas para Sul anulam-se mutuamente; agora encontra-se 3 casas a Este do ponto de partida, logo deve andar 3 casas para Oeste para regressar ao início!',
        { mode: 'mc', trap: 'Vetor de regresso ao início após anulação Norte-Sul' });
    },
    function () { // T19 [高階] 淨位移計算（東 500 m，西 200 m，現距起點多遠及方向）
      var e = 500, w = 200, net = e - w;
      return H.mkQ(3, '(Problema) Num passeio marítimo reto orientado de Este para Oeste, o Tiago parte do cais e corre primeiro para Este ' + e + ' metros; depois vira-se e corre para Oeste ' + w + ' metros. A que distância está agora do cais? Em que direção fica em relação ao cais?',
        'A ' + net + ' metros do cais, a Este do cais',
        ['A ' + (e + w) + ' metros do cais, a Este do cais', 'A ' + net + ' metros do cais, a Oeste do cais', 'A 200 metros do cais, a Oeste do cais'],
        'Primeiro ' + e + ' metros para Este e depois volta ' + w + ' metros para Oeste: deslocamento resultante = ' + e + ' − ' + w + ' = ' + net + ' metros, ainda a Este do cais (repara que a pergunta pede "a que distância está do cais", e não a distância total corrida de 700 metros!).',
        { mode: 'mc', trap: 'Distinguir entre "distância ao ponto de partida" e "distância total percorrida"' });
    },
    function () { // T20 [高階] 四步路線找最短繞道距離（附 SVG，每格 40 m）
      var m = genMap3();
      return H.mkQ(3, '(Problema) Observa a figura: cada casa adjacente representa 40 metros (não se pode andar na diagonal). A Maria quer ir de "' + m.items[0] + ' » e vai até « ' + m.items[8] + '", mas tem de passar primeiro por "' + m.items[4] + '" para ir buscar um objeto. Quantas casas tem de andar, no mínimo? Quantos metros são ao todo?',
        'No mínimo 4 casas, ao todo 160 metros', ['No mínimo 2 casas, ao todo 80 metros', 'No mínimo 3 casas, ao todo 120 metros', 'No mínimo 5 casas, ao todo 200 metros'],
        'Do canto superior esquerdo até ao centro são no mínimo 2 casas (1 para Este, 1 para Sul), e do centro até ao canto inferior direito são no mínimo 2 casas (1 para Este, 1 para Sul), ao todo 4 casas = 4 × 40 = 160 metros.',
        { mode: 'word', svg: m.svg, trap: 'Converter o número mínimo de passos numa grelha (distância de Manhattan) em metros' });
    }
  ];

  // =========================================================================
  // 17. MATH-P3-17-BARCHART：棒形圖（一）：一格代表 1、2、5 及半格讀數（20 種題型）
  // =========================================================================
  function genBar3(step, halfIdx) {
    var cats = H.pickN(['Maçã', 'Laranja', 'Banana', 'Uvas', 'Melancia', 'Manga'], 4);
    var mults = H.shuffle([2, 3, 4, 5]);
    var vals = mults.map(function (m) { return m * step; });
    if (halfIdx != null && step === 2) vals[halfIdx] = vals[halfIdx] - 1; // 半格 = 1！
    var yMax = step * 6;
    return { cats: cats, vals: vals, yMax: yMax, step: step, svg: H.SVG3.barSmall(cats, vals, yMax, step, 'Número de pessoas', false) };
  }

  B.P3['MATH-P3-17-BARCHART'] = [
    function () { // T01 讀取一格代表 1 的棒形圖（SVG）
      var b = genBar3(1, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Observa o gráfico de barras na figura (cada divisão representa 1 aluno): quantos alunos gostam mais de comer "' + b.cats[idx] + '"?',
        b.vals[idx] + ' pessoas', [(b.vals[idx] + 1) + ' pessoas', (b.vals[idx] - 1) + ' pessoas', (b.vals[idx] * 2) + ' pessoas'],
        b.cats[idx] + ': a altura da barra alinha-se com ' + b.vals[idx] + ' alunos.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T02 讀取一格代表 2 的棒形圖（SVG）
      var b = genBar3(2, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Observa o gráfico de barras na figura (cada divisão representa 2 alunos): quantos alunos gostam de "' + b.cats[idx] + ' »?',
        b.vals[idx] + ' pessoas', [(b.vals[idx] / 2) + ' pessoas', (b.vals[idx] + 2) + ' pessoas', (b.vals[idx] - 2) + ' pessoas'],
        'No eixo vertical, cada divisão representa 2 alunos; ' + b.cats[idx] + ' ocupa ' + (b.vals[idx] / 2) + ' divisões = ' + b.vals[idx] + ' alunos.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T03 讀取一格代表 5 的棒形圖（SVG）
      var b = genBar3(5, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Observa o gráfico de barras na figura (cada divisão representa 5 alunos): quantos alunos gostam de "' + b.cats[idx] + ' »?',
        b.vals[idx] + ' pessoas', [(b.vals[idx] / 5) + ' pessoas', (b.vals[idx] + 5) + ' pessoas', (b.vals[idx] - 5) + ' pessoas'],
        'Cada divisão representa 5 alunos, portanto ' + b.cats[idx] + ' tem ' + b.vals[idx] + ' alunos.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T04 判斷縱軸每 1 格代表幾個單位（SVG）
      var step = H.pick([1, 2, 5]), b = genBar3(step, null);
      return H.mkQ(1, 'Observa o gráfico de barras na figura: quantos alunos representa cada "1 divisão" no eixo vertical?',
        step + ' pessoas', [step === 1 ? '2 pessoas' : '1 aluno', step === 5 ? '10 alunos' : '5 alunos', (step * 4) + ' pessoas'],
        'Olhando para o eixo vertical, o valor de 0 até à primeira linha da grelha é ' + step + ', logo cada divisão representa ' + step + ' alunos.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T05 找出最受歡迎的項目（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mx = Math.max.apply(null, b.vals), idx = b.vals.indexOf(mx);
      return H.mkQ(1, 'De acordo com a figura, qual é a fruta mais popular entre os alunos?',
        b.cats[idx], b.cats.filter(function (_, i) { return i !== idx; }),
        b.cats[idx] + ' tem a barra mais alta (' + mx + ' alunos), logo é a mais popular.',
        { mode: 'mc', svg: b.svg });
    },
    function () { // T06 找出最少人選擇的項目（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mn = Math.min.apply(null, b.vals), idx = b.vals.indexOf(mn);
      return H.mkQ(1, 'De acordo com a figura, qual é a fruta escolhida por menos alunos?',
        b.cats[idx], b.cats.filter(function (_, i) { return i !== idx; }),
        b.cats[idx] + ' tem a barra mais baixa (' + mn + ' alunos).',
        { mode: 'mc', svg: b.svg });
    },
    function () { // T07 計算四組受訪總人數（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var tot = b.vals.reduce(function (a, c) { return a + c; }, 0);
      return H.mkQ(1, 'De acordo com a figura, quantos alunos foram entrevistados ao todo neste inquérito?',
        tot + ' crianças', [(tot - b.vals[0]) + ' crianças', (tot + step) + ' crianças', (tot / step) + ' crianças'],
        'Somando o número de alunos dos quatro grupos: ' + b.vals.join(' + ') + ' = ' + tot + ' alunos.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T08 最多與最少相差人數（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mx = Math.max.apply(null, b.vals), mn = Math.min.apply(null, b.vals);
      return H.mkQ(1, 'De acordo com a figura, qual é a diferença entre o número de pessoas que gostam da fruta mais popular e da menos popular?',
        (mx - mn) + ' pessoas', [(mx + mn) + ' pessoas', mx + ' pessoas', ((mx - mn) / step) + ' pessoas'],
        mx + ' − ' + mn + ' = ' + (mx - mn) + ' alunos.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T09 某數據需要畫多少格（一格代表 5）
      var grids = H.ri(3, 8), val = grids * 5;
      return H.mkQ(1, 'Num gráfico de barras em que «1 quadrado representa 5 livros», para representar ' + val + ' livros de histórias, quantos quadrados deve ter a barra?',
        grids + ' unidades', [val + ' unidades', (grids + 1) + ' unidades', (grids * 2) + ' unidades'],
        val + ' ÷ 5 = ' + grids + ' unidades.', { mode: 'fill' });
    },
    function () { // T10 兩指定類別合共（SVG）
      var b = genBar3(5, null), sum = b.vals[0] + b.vals[1];
      return H.mkQ(1, 'De acordo com a figura, considerando quem gosta de « ' + b.cats[0] + '" e "' + b.cats[1] + ' » ao todo, quantos alunos há?',
        sum + ' pessoas', [Math.abs(b.vals[0] - b.vals[1]) + ' pessoas', (sum + 5) + ' pessoas', (b.vals[2] + b.vals[3]) + ' pessoas'],
        b.vals[0] + ' + ' + b.vals[1] + ' = ' + sum + ' alunos.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T11 棒形圖必備要素常識
      return H.mkQ(1, 'Para construir um gráfico de barras completo, é necessário incluir o título, os nomes das categorias e a escala do eixo vertical. Como deve ser a «largura» de cada barra?',
        'Todas as barras devem ter a mesma largura e o mesmo espaçamento entre si',
        ['A barra com mais pessoas deve ser desenhada mais larga', 'Podem ser desenhadas com larguras diferentes à vontade', 'O gráfico de barras não precisa de título'],
        'Um gráfico de barras só pode usar o «comprimento (altura)» para representar valores; a largura e o espaçamento de todas as barras devem ser uniformes para não induzir o leitor em erro.', { mode: 'mc' });
    },
    function () { // T12 倍數比較（甲是乙的 2 倍，SVG）
      var cats = ['Bola de basquete', 'Bola de futebol', 'Natação', 'Atletismo'];
      var vals = [10, 20, 15, 25];
      return H.mkQ(1, 'Observando a figura, o número de participantes em «Futebol» é quantas vezes o de «Basquetebol»?',
        '2 vezes', ['10 vezes', '3 vezes', '4 vezes'],
        'Futebol: 20 pessoas ÷ Basquetebol: 10 pessoas = 2 vezes.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 30, 5, 'Número de pessoas', false) });
    },
    function () { // T13 [陷阱] 一格代表 2 的「半格讀數」（無柱頂數字！附 SVG）
      var cats = ['segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira'];
      var vals = [4, 7, 6, 9]; // 7 和 9 是半格！
      var idx = H.pick([1, 3]);
      return H.mkQ(2, 'Observa o gráfico de barras da figura (no eixo vertical, cada 1 quadrado representa 2 livros; o topo das barras não tem números). A barra de « ' + cats[idx] + ' » para exatamente a meio caminho entre duas linhas (meio quadrado). Quantos livros emprestados representa?',
        vals[idx] + ' livros', [(vals[idx] - 1) + ' livros', (vals[idx] + 1) + ' livros', ((vals[idx] - 1) / 2) + ' livros'],
        'Um quadrado representa 2 livros, portanto «meio quadrado» representa 1 livro! ' + cats[idx] + ' Altura ' + ((vals[idx] - 1) / 2) + ' quadrados e meio = ' + vals[idx] + ' livros.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'N.º de livros', true), trap: 'Leitura de meio quadrado quando 1 quadrado representa 2' });
    },
    function () { // T14 [陷阱] 問「畫多少格」而非「有多少人」（反問格數！一格代表 2）
      var val = H.pick([7, 9, 11, 13]);
      var whole = Math.floor(val / 2);
      return H.mkQ(2, 'Num gráfico de barras em que «1 quadrado representa 2 pessoas», para representar ' + val + ' pessoas, quantos quadrados de altura deve ter a barra?',
        whole + ' quadrados e meio', [val + ' unidades', (whole + 1) + ' unidades', whole + ' unidades'],
        val + ' ÷ 2 = ' + whole + ' quadrados e sobra 1 pessoa; 1 pessoa ocupa meio quadrado, logo deve ter ' + whole + ' quadrados e meio!',
        { mode: 'mc', trap: 'Números ímpares exigem meio quadrado quando 1 quadrado representa 2' });
    },
    function () { // T15 [陷阱] 「某項再加 N 人就跟最多的一樣多」（SVG）
      var cats = ['Desenho', 'Caligrafia', 'Go', 'Canto'];
      var vals = [10, 25, 15, 20];
      return H.mkQ(2, 'De acordo com a figura, quantas pessoas precisam de entrar na oficina de «Desenho» para ficar com o mesmo número de participantes da oficina mais concorrida?',
        '15 pessoas', ['10 alunos', '25 pessoas', '35 pessoas'],
        'O máximo é Caligrafia com 25 pessoas; Desenho tem atualmente 10 pessoas, pelo que faltam 25 - 10 = 15 pessoas.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 30, 5, 'Número de pessoas', false), trap: 'Completar a diferença até ao grupo maior' });
    },
    function () { // T16 [陷阱] 兩組之和與另一組比較（甲＋乙比丙多多少，SVG）
      var cats = ['Vermelho', 'Azul', 'Amarelo', 'Verde'];
      var vals = [15, 10, 20, 5];
      return H.mkQ(2, 'De acordo com a figura, quantas pessoas a mais gostam de «Vermelho e Azul» no total em comparação com «Amarelo»?',
        '5 alunos', ['25 pessoas', '10 alunos', '15 pessoas'],
        'Vermelho + Azul = 15 + 10 = 25 pessoas; em relação ao Amarelo (20 pessoas), há mais 25 - 20 = 5 pessoas.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Número de pessoas', false), trap: 'Leitura de gráfico em dois passos: somar e depois subtrair' });
    },
    function () { // T17 [陷阱] 一格代表 2 時，誤把「格數」當「人數」相加！（無柱頂數字，SVG）
      var cats = ['Autocarro', 'Metro', 'Miniautocarro', 'A pé'];
      var vals = [6, 10, 4, 8]; // 總人數 = 28（格數共 14）
      return H.mkQ(2, 'Observa o gráfico de barras da figura (no eixo vertical, cada 1 quadrado representa 2 pessoas). Quantos alunos foram contabilizados [no total] nos quatro meios de transporte? (Atenção: cada quadrado representa 2 pessoas!)',
        '28 alunos', ['14 alunos', '24 alunos', '30 alunos'],
        'Os valores de cada grupo são 6 + 10 + 4 + 8 = 28 alunos (não contes apenas os quadrados: 3 + 5 + 2 + 4 = 14!).',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Número de pessoas', true), trap: 'Contar diretamente os quadrados esquecendo que cada quadrado representa 2' });
    },
    function () { // T18 [陷阱] 條件篩選（超過 12 人共有幾組？合共幾人？SVG）
      var cats = ['3A', '3B', '3C', '3D'];
      var vals = [10, 15, 20, 10];
      return H.mkQ(2, 'De acordo com a figura, quantos livros requisitaram no total as turmas que requisitaram [mais de 12 livros]?',
        '35 livros', ['55 livros', '20 livros', '25 livros'],
        'As turmas com mais de 12 livros são o 3.º B (15) e o 3.º C (20), num total de 15 + 20 = 35 livros.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'N.º de livros', false), trap: 'Filtragem por condição seguida de adição' });
    },
    function () { // T19 [高階] 棒形圖結合單價計算總收入（列式應用題，SVG）
      var cats = ['Pastel de nata', 'Pão de ananás', 'Pão de coco', 'Pão com salsicha'];
      var vals = [20, 15, 10, 15]; // 總計 60 個
      var p = H.pick([6, 8, 9]), tot = 60 * p;
      return H.mkQ(3, '(Problema com expressão) A figura mostra a quantidade de quatro tipos de pão vendidos numa padaria em uma hora. Todos os pães custam ' + p + ' euros cada. Quanto recebeu a padaria nesta hora?',
        tot + ' $', [(20 * p) + ' $', (60 + p) + ' $', ((60 - 10) * p) + ' $'],
        'Total de pães = 20 + 15 + 10 + 15 = 60 pães; receita total = 60 × ' + p + ' = ' + tot + ' euros.',
        { mode: 'word', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Quantidade', false), trap: 'Ler o gráfico para somar o total e multiplicar pelo preço unitário' });
    },
    function () { // T20 [高階] 已知全班總人數反推漏畫一組的格數（列式應用題，SVG）
      var cats = ['Primavera', 'Verão', 'Outono'];
      var vals = [6, 10, 8]; // 總 24，全班 32 -> 冬天 8 人（4 格）
      var totalClass = 34, winter = totalClass - 24; // 10 人 = 5 格
      return H.mkQ(3, '(Problema com expressão) A turma 3.º A tem ao todo ' + totalClass + ' alunos, e cada um escolheu apenas a sua estação favorita. A figura já mostra o número de alunos para a Primavera, o Verão e o Outono (cada 1 quadrado representa 2 pessoas). Quantos alunos escolheram o «Inverno»? Quantos quadrados de altura deve ter essa barra no gráfico?',
        winter + ' alunos, desenhar ' + (winter / 2) + ' unidades',
        [winter + ' alunos, desenhar ' + winter + ' unidades', '8 alunos, desenhar 4 quadrados', '12 alunos, desenhar 6 quadrados'],
        'Primavera + Verão + Outono = 6 + 10 + 8 = 24 alunos; Inverno = ' + totalClass + ' − 24 = ' + winter + ' alunos; como 1 quadrado representa 2 pessoas, devem desenhar-se ' + winter + ' ÷ 2 = ' + (winter / 2) + ' quadrados!',
        { mode: 'word', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Número de pessoas', false), trap: 'Calcular o grupo em falta e converter em número de quadrados' });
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
  B["P3"] = B["P3"] || {};
  var ADDON = {"MATH-P3-01-NUM5D":[[1,"Escreve \"60028\" por extenso: ______","sessenta mil e vinte e oito",[],"O algarismo das dezenas de milhar é 6 (sessenta mil), os algarismos das unidades de milhar e das centenas são ambos 0, e os algarismos das dezenas e das unidades formam vinte e oito, pelo que se lê \"sessenta mil e vinte e oito\". | Nota de correção: Ortografia incorreta ou omissão/colocação errada de \"e\" recebe 0 pontos.","fill","Leitura e escrita de números com zeros internos consecutivos",null],[1,"Escreve \"noventa e três mil e quarenta\" em algarismos: ______","93040",[],"9 na ordem das dezenas de milhar, 3 na ordem das unidades de milhar, 0 na ordem das centenas, 4 na ordem das dezenas e 0 na ordem das unidades dão 93040. | Nota de correção: 0 pontos se algum algarismo estiver errado.","fill","Zeros internos e finais na escrita de números em algarismos",null],[1,"No número \"74815\": (a) o algarismo \"4\" ocupa a ordem das ______; (b) o algarismo \"7\" representa ______.","(a) unidades de milhar; (b) 70000",[],"Da direita para a esquerda, as ordens são unidades, dezenas, centenas, unidades de milhar e dezenas de milhar. O \"4\" está na ordem das unidades de milhar; o \"7\" está na ordem das dezenas de milhar e representa 70000. | Nota de correção: Na alínea (b), escrever \"dezenas de milhar\" em vez de \"70000\" recebe 0 pontos.","fill","Distinguir o nome da ordem do valor posicional",null],[1,"Qual dos seguintes números tem \"8\" nas dezenas de milhar e \"0\" nas centenas?","83045",["80345","38045","83405"],"83045 tem 8 nas dezenas de milhar e 0 nas centenas; 80345 tem 0 nas unidades de milhar; 38045 tem 3 nas dezenas de milhar; 83405 tem 0 nas dezenas. | Nota de correção: Atribuir pontuação a 83045.","mc","Filtrar números por duas condições de valor posicional",null],[1,"Ordena os seguintes números por ordem crescente (todos têm de estar corretos): 76420, 9986, 76240, 78015","9986 < 76240 < 76420 < 78015",[],"Primeiro compara o número de algarismos: o número de 4 algarismos 9986 é o menor. Depois compara os algarismos das unidades de milhar e das centenas dos três números de 5 algarismos: 76240 < 76420 < 78015. | Nota de correção: Tudo ou nada; um erro comum é olhar apenas para o primeiro algarismo \"9\" e colocar 9986 como o maior.","fill","Distrator de 4 algarismos na ordenação de números de 5 algarismos; tudo ou nada",null],[1,"Lê o ábaco e escreve o número representado:\n(a) Em algarismos: ______; (b) Por extenso: ______.","(a) 40520; (b) quarenta mil, quinhentos e vinte",[],"Dezenas de milhar: 4, unidades de milhar: 0, centenas: 5, dezenas: 2, unidades: 0, obtendo-se 40520, que se lê \"quarenta mil, quinhentos e vinte\". | Nota de correção: (a) e (b) valem metade dos pontos cada.","fill","Zeros como marcadores de posição num ábaco de 5 colunas",{"kind":"abacus_5col","columns":["DM","UM","C","D","U"],"beads":[4,0,5,2,0]}],[2,"Conta de trás para a frente de acordo com o padrão e preenche os espaços: 50002, 50001, 50000, ______, ______, ______","49999, 49998, 49997",[],"Subtrai 1 de cada vez; 50000 menos 1 passa pela ordem das dezenas de milhar para 49999, seguido de 49998 e 49997. | Nota de correção: Todos têm de estar corretos; erros comuns incluem 59999 ou 4999.","fill","Contagem decrescente através das dezenas de milhar / unidades de milhar com empréstimo",null],[2,"Usa os cartões numéricos \"0, 3, 5, 7, 8\" uma vez cada para formar o menor número par de 5 algarismos: ______","30578",[],"O algarismo das dezenas de milhar não pode ser 0, portanto escolhe o menor algarismo diferente de zero, 3. O algarismo das unidades tem de ser par: colocar 0 nas unidades dá 35780, que é maior do que colocar 8 nas unidades e 0 nas unidades de milhar para obter 30578. | Nota de correção: Escrever 35780 ou 03578 recebe 0 pontos.","fill","0 não pode ficar nas dezenas de milhar; restrição de algarismo par nas unidades",null],[2,"Usa os cartões numéricos \"0, 2, 4, 6, 9\" para formar um número ímpar de 5 algarismos maior que 60000 e menor que 62000: ______","60249 (ou 60429)",[],"Para ser maior que 60000 e menor que 62000, o algarismo das dezenas de milhar tem de ser 6 e o das unidades de milhar tem de ser 0. Para ser um número ímpar de 5 algarismos, o algarismo das unidades tem de ser o único algarismo ímpar, 9. Os restantes algarismos 2 e 4 vão para as centenas e dezenas, dando 60249 ou 60429. | Nota de correção: Atribuir pontuação a 60249 ou 60429.","fill","Restrição de intervalo combinada com restrição de número ímpar",null],[3,"Triângulos equiláteros ligados entre si são formados com fósforos: a Figura 1 usa 3 fósforos, a Figura 2 usa 5 fósforos, a Figura 3 usa 7 fósforos e a Figura 4 usa 9 fósforos. Seguindo este padrão, a Figura 8 precisa de ______ fósforos no total.","17",[],"Cada triângulo adicional precisa apenas de mais 2 fósforos (partilhando 1 lado). A Figura n precisa de 2 × n + 1 fósforos, logo a Figura 8 precisa de 2 × 8 + 1 = 17 fósforos. | Nota de correção: Responder 3 × 8 = 24 recebe 0 pontos.","fill","Raciocínio sobre padrões numéricos com lados partilhados",{"kind":"matchstick_triangles","figures":[1,2,3,4],"sticksPerFig":[3,5,7,9]}],[1,"Preenche os espaços com os números adequados: 42059 = 40000 + ______ + 50 + ______","2000, 9",[],"42059 é composto por 4 dezenas de milhar, 2 unidades de milhar, 5 dezenas e 9 unidades, pelo que os números em falta são 2000 e 9. | Nota de correção: 1 ponto por cada espaço.","fill","Forma expandida de um número de 5 algarismos",null],[2,"Usa os cartões numéricos \"0, 2, 4, 7, 9\" uma vez cada para formar o maior número ímpar de 5 algarismos: ______","94207",[],"Para tornar o número o maior possível, coloca o maior algarismo 9 nas dezenas de milhar. Como o algarismo das unidades tem de ser ímpar, reserva o menor algarismo ímpar 7 para as unidades, e ordena 4, 2, 0 do maior para o menor nas unidades de milhar, centenas e dezenas, obtendo 94207. | Nota de correção: Escrever 74209 ou ignorar a condição de ímpar (97420) recebe 0 pontos.","fill","Formar o maior número ímpar de 5 algarismos a partir de cinco cartões",null]],"MATH-P3-02-EST4D":[[1,"3867 + 2594 = ?","6461",[],"Soma coluna a coluna a partir das unidades com transporte: 3867 + 2594 = 6461. | Nota de correção: Atribuir pontuação à resposta correta.","fill","Adição de números de 4 algarismos com transportes consecutivos",null],[1,"5003 - 1768 = ?","3235",[],"Subtrai com empréstimos consecutivos através dos zeros: 5003 - 1768 = 3235. | Nota de correção: Atribuir pontuação à resposta correta; os alunos esquecem-se frequentemente de reduzir as centenas e dezenas após o empréstimo.","fill","Subtração através de zeros internos consecutivos",null],[1,"1425 - 678 - 349 = ?","398",[],"Calcula da esquerda para a direita: 1425 - 678 = 747; 747 - 349 = 398. | Nota de correção: Atribuir pontuação à resposta correta.","fill","Subtração repetida com empréstimo",null]],"MATH-P3-03-MUL1":[[1,"408 × 7 = ?","2856",[],"Unidades: 8 × 7 = 56 (vai 5); dezenas: 0 × 7 + 5 = 5; centenas: 4 × 7 = 28, dando 2856. | Nota de correção: Atribuir pontuação à resposta correta.","fill","Multiplicação de número de 3 algarismos por 1 algarismo com zero interno",null],[1,"7000 × 6 = ?","42000",[],"7 × 6 = 42, depois acrescenta 3 zeros para obter 42000. | Nota de correção: Zeros em falta ou a mais recebem 0 pontos.","fill","Multiplicar um múltiplo de 1000 por um número de 1 algarismo",null]],"MATH-P3-04-DIV1":[[1,"856 ÷ 8 = ?","107",[],"Centenas: 8 ÷ 8 = 1; dezenas: 5 não se divide por 8, portanto escreve 0; 56 ÷ 8 = 7. O quociente é 107. | Nota de correção: O erro comum 17 (omitir o 0 nas dezenas) recebe 0 pontos.","fill","Esquecer o zero interno no quociente",null],[1,"619 ÷ 6 = ? (Indica o quociente e o resto)","103 … 1",[],"600 ÷ 6 = 100; 19 ÷ 6 = 3 com resto 1, logo 619 ÷ 6 = 103 … 1. | Nota de correção: Tanto o quociente como o resto têm de estar corretos; omitir o 0 no quociente (13 … 1) recebe 0 pontos.","fill","Formato da divisão com resto",null],[2,"Qual das seguintes divisões não tem \"resto\"?","512 ÷ 8",["314 ÷ 5","429 ÷ 4","265 ÷ 3"],"512 ÷ 8 = 64 (divisão exata); 314 ÷ 5 tem resto 4; 429 ÷ 4 tem resto 1; 265 ÷ 3 tem resto 1. | Nota de correção: Atribuir pontuação a 512 ÷ 8.","mc","Verificar divisibilidade e resto zero",null],[3,"Na divisão \"★ ÷ 7 = 28 … ▲\", se o resto ▲ for o maior número inteiro possível, então o dividendo ★ = ______.","202",[],"O resto tem de ser menor que o divisor 7, portanto o maior resto é ▲ = 6. O dividendo é ★ = 28 × 7 + 6 = 196 + 6 = 202. | Nota de correção: Usar 7 como resto para obter 203 recebe 0 pontos.","fill","Encontrar o maior dividendo usando resto < divisor",null],[2,"Cada página de uma caderneta de selos leva no máximo 8 selos. O Anson quer colocar todos os 139 selos na caderneta. De quantas páginas precisa, no mínimo? (Apresenta a expressão horizontal, a resposta e a frase de conclusão)","18 páginas",[],"139 ÷ 8 = 17 (páginas) … 3 (selos)\nOs 3 selos restantes ainda precisam de mais 1 página: 17 + 1 = 18 (páginas)\nEle precisa de, no mínimo, 18 páginas. | Nota de correção: Expressão horizontal 139 ÷ 8 = 17 … 3 (1 ponto), somar 1 página e frase de conclusão para 18 páginas (2 pontos); responder apenas 17 páginas perde os pontos da resposta.","word","Lógica do resto: arredondamento por excesso (mínimo necessário)",null],[2,"Um professor de trabalhos manuais corta uma fita de 1 m em pedaços curtos de 8 cm cada. Podem ser cortados no máximo ______ pedaços e sobram ______ cm de fita.","12, 4",[],"Primeiro converte para a mesma unidade: 1 m = 100 cm; 100 ÷ 8 = 12 (pedaços) … 4 (cm). Os 4 cm restantes não chegam para outro pedaço. | Nota de correção: Tudo tem de estar correto; esquecer de converter 1 m em 100 cm é um erro comum.","fill","Lógica do resto: arredondamento por defeito com conversão de unidades (m para cm)",null],[3,"A professora de Educação Visual tem 189 lápis de cor. Depois de os distribuir igualmente por 8 grupos, dá todos os lápis de cor restantes ao Grupo 1. Quantos lápis de cor tem o Grupo 1 no total? ______","28",[],"189 ÷ 8 = 23 (lápis) … 5 (lápis). O Grupo 1 recebe 23 lápis mais os 5 lápis restantes: 23 + 5 = 28 lápis. | Nota de correção: Indicar apenas o quociente 23 ou o resto 5 recebe 0 pontos.","fill","Lógica do resto: entregar todos os itens que sobram a um grupo",null],[1,"Um fruticultor embala 144 peras em sacos de 6 peras cada e depois coloca cada 4 sacos numa caixa. De quantas caixas precisa o fruticultor no total? (Apresenta a expressão horizontal, a resposta e a frase de conclusão)","6 caixas",[],"Número de caixas necessárias: 144 ÷ 6 ÷ 4 = 24 ÷ 4 = 6 (caixas)\nO fruticultor precisa de 6 caixas no total. | Nota de correção: Aceita-se 144 ÷ 6 ÷ 4 ou 144 ÷ (6 × 4); uma expressão horizontal incorreta recebe 0 pontos.","word","Embalagem em dois passos com divisão sucessiva",null],[2,"Uma banca de jogos de feira tem uma promoção \"Especial Grupo de 4 por $76\". O Jayden e 3 colegas jogam juntos. Em média, cada pessoa tem de pagar $______.","19",[],"O Jayden e 3 colegas perfazem 1 + 3 = 4 pessoas no total, correspondendo à promoção de grupo de 4: 76 ÷ 4 = $19. | Nota de correção: Dividir por 3 recebe 0 pontos.","fill","Quantidade oculta: protagonista mais 3 amigos",null]],"MATH-P3-05-MIXEDOPS":[[1,"620 - 48 × 9 = ?","188",[],"Multiplica antes de subtrair: 48 × 9 = 432; 620 - 432 = 188. | Nota de correção: Calcular da esquerda para a direita como (620 - 48) × 9 recebe 0 pontos.","fill","Ordem das operações: multiplicação antes da subtração",null],[1,"850 - 7 × (134 - 58) = ?","318",[],"Calcula primeiro dentro dos parênteses: 134 - 58 = 76; depois multiplica: 7 × 76 = 532; por fim subtrai: 850 - 532 = 318. | Nota de correção: Atribuir pontuação à resposta correta.","fill","Parênteses primeiro, depois multiplicação",null],[2,"2348 - 3000 + 852 = ?","200",[],"Reordena os termos com os respetivos sinais para somar antes de subtrair: (2348 + 852) - 3000 = 3200 - 3000 = 200. | Nota de correção: Números negativos não são ensinados no 3.º ano; junta as duas parcelas antes de subtrair 3000.","fill","Reordenar termos com sinais para evitar valores intermédios negativos",null],[2,"36 × 7 + 64 × 7 = ?","700",[],"Coloca o fator comum 7 em evidência: (36 + 64) × 7 = 100 × 7 = 700. | Nota de correção: Atribuir pontuação à resposta correta.","fill","Usar a propriedade distributiva para obter um número redondo",null],[1,"Um tablet custa $4280. O Kelvin poupou $1895 e a sua irmã mais nova poupou $1460. Se juntarem as suas poupanças para comprar este tablet, de quanto dinheiro mais precisam? (Deve usar parênteses para escrever uma expressão combinada)","$925",[],"Quantia ainda necessária: 4280 - (1895 + 1460) = 4280 - 3355 = 925 (dólares)\nEles precisam de mais $925. | Nota de correção: A pergunta exige parênteses; escrever subtração sucessiva sem parênteses perde pontos de método segundo os critérios de correção de Hong Kong.","word","Deve usar parênteses; encontrar o valor em falta após juntar poupanças",null],[2,"Umas sapatilhas custavam originalmente $385 por par e agora estão em promoção a $298 por par. A equipa de basquetebol compra 6 pares de sapatilhas. Quanto poupa no total? (Deve usar parênteses para escrever a expressão)","$522",[],"Quantia total poupada: (385 - 298) × 6 = 87 × 6 = 522 (dólares)\nFica $522 mais barato no total. | Nota de correção: Expressão (385 - 298) × 6 (1 ponto), cálculo e frase de conclusão (2 pontos); calcular o preço total em promoção 298 × 6 recebe 0 pontos.","word","Diferença de preço vezes quantidade (quanto mais barato); parênteses obrigatórios",null],[1,"Uma caneca de cerâmica custa $58. Um jarro elétrico custa menos $45 do que 4 canecas de cerâmica. Quanto custa o jarro elétrico?","$187",[],"Preço do jarro elétrico: 58 × 4 - 45 = 232 - 45 = 187 (dólares)\nO jarro elétrico custa $187. | Nota de correção: Atribuir pontuação à expressão e resposta corretas.","word","Multiplicação e subtração mistas (múltiplo menos diferença)",null],[2,"Uma caixa de laranjas tem 54 laranjas, o que é mais 38 do que uma caixa de meloas. Uma frutaria compra 7 caixas de meloas. Quantas meloas há no total?","112",["266","378","644"],"Uma caixa de laranjas tem mais 38 do que uma caixa de meloas, logo uma caixa de meloas tem menos: 54 - 38 = 16 meloas. 7 caixas têm 16 × 7 = 112 meloas. | Nota de correção: Atribuir pontuação a 112; o distrator 644 = (54 + 38) × 7 testa a armadilha de \"ver 'mais', somar imediatamente\".","mc","Comparação inversa combinada com multiplicação",null],[1,"Um auditório escolar está dividido em 5 secções, com 125 lugares em cada secção. Durante o Dia dos Pais, ficam 48 lugares vazios no auditório. Quantos pais estão no auditório?","577 pais",[],"Número de pais: 125 × 5 - 48 = 625 - 48 = 577 (pais)\nEstão 577 pais no auditório. | Nota de correção: Atribuir pontuação à expressão, resposta e unidade corretas.","word","Multiplicar e depois subtrair para encontrar lugares ocupados",null],[2,"Um carrinho de brincar custa $95, o que é $25 mais barato do que um peluche. Uma loja de presentes vende em média 5 peluches por dia. Quanto recebe a loja com a venda de peluches numa semana? $______","4200",[],"Um carrinho é $25 mais barato do que um peluche, portanto um peluche custa mais: 95 + 25 = $120. Há 7 dias numa semana, logo a receita total é 120 × 5 × 7 = $4200. | Nota de correção: Erros comuns incluem calcular 95 - 25 ou esquecer que uma semana tem 7 dias.","fill","Comparação inversa mais quantidade oculta (7 dias numa semana)",null],[3,"Se ♥ - 18 + 35 = 82, quanto vale ♥?","65",["47","99","135"],"Trabalha de trás para a frente: 82 - 35 = 47; 47 + 18 = 65. Verificação: 65 - 18 + 35 = 47 + 35 = 82. | Nota de correção: Atribuir pontuação a 65.","mc","Trabalhar de trás para a frente para resolver uma equação com símbolo",null],[3,"Os refrigerantes custam $9 por lata numa loja de conveniência, com uma promoção \"Compre 3, Leve 1 Grátis\". O pai quer obter 12 latas de refrigerante. Qual é a quantia mínima que ele precisa de pagar? $______","81",[],"Cada conjunto \"Compre 3, Leve 1 Grátis\" dá 4 latas. 12 ÷ 4 = 3 conjuntos, e o pai só paga por 3 latas por conjunto, portanto paga por 3 × 3 = 9 latas: 9 × 9 = $81. | Nota de correção: Responder 9 × 12 = 108 ou subtrair apenas 1 lata (99) recebe 0 pontos.","fill","Lógica de agrupamento para promoções \"Compre N, Leve 1 Grátis\"",null],[1,"(145 + 55) × 6 = ?","1200",[],"Calcula primeiro dentro dos parênteses: 145 + 55 = 200; depois multiplica por 6: 200 × 6 = 1200. | Nota de correção: Atribuir pontuação à resposta correta.","fill","Adição dentro de parênteses seguida de multiplicação por 1 algarismo",null],[1,"1800 - (1120 + 295) = ?","385",[],"Calcula primeiro dentro dos parênteses: 1120 + 295 = 1415; depois subtrai: 1800 - 1415 = 385. | Nota de correção: Atribuir pontuação à resposta correta.","fill","Subtração com parênteses calculados primeiro",null],[1,"Cada caixa grande de bolachas contém 8 caixas pequenas, e cada caixa pequena contém 15 bolachas. Um supermercado compra 5 caixas grandes de bolachas. Quantas bolachas há no total?","600 bolachas",[],"Número total de bolachas: 15 × 8 × 5 = 15 × 40 = 600 (bolachas)\nHá 600 bolachas no total. | Nota de correção: Atribuir pontuação à expressão correta; agrupar 8 × 5 = 40 simplifica o cálculo mental.","word","Multiplicação repetida para encontrar o total",null],[2,"Num supermercado, 6 latas de carne enlatada custam $138 no total. A mãe compra 4 latas da mesma carne enlatada. Quanto precisa de pagar no total?","$92",[],"Quantia total a pagar: 138 ÷ 6 × 4 = 23 × 4 = 92 (dólares)\nEla precisa de pagar $92 no total. | Nota de correção: Expressão 138 ÷ 6 × 4 (1 ponto), cálculo e frase de conclusão (2 pontos).","word","Método da redução à unidade: encontrar o preço unitário primeiro, depois multiplicar",null]],"MATH-P3-12-MONEY3":[[2,"Um menu de lanche num restaurante de comida rápida custa $42. Há uma oferta especial: \"Compre um menu e leve o segundo menu a metade do preço\". A Sonia e a sua prima compram 2 menus de lanche juntas. Quanto precisam de pagar no total? $______","63",[],"O primeiro menu custa $42, e o segundo menu a metade do preço custa 42 ÷ 2 = $21. Custo total = 42 + 21 = $63. | Nota de correção: Responder apenas metade do preço ($21) ou 42 × 2 = $84 recebe 0 pontos.","fill","Lógica da promoção \"segundo artigo a metade do preço\"",null],[1,"(a) 2 notas de $50 podem ser trocadas por ______ moedas de $5; (b) 1 nota de $1000 pode ser trocada por ______ notas de $20.","(a) 20; (b) 50",[],"(a) 50 × 2 = $100, e 100 ÷ 5 = 20 moedas; (b) 1000 ÷ 20 = 50 notas. | Nota de correção: 1 ponto por cada espaço.","fill","Troca de notas de valor elevado",null]],"MATH-P3-06-FRAC1":[[1,"(a) 7/12 são ______ partes de 1/12; (b) 9 partes de 1/9 equivalem ao número inteiro ______.","(a) 7; (b) 1",[],"7/12 é composto por 7 partes de 1/12; uma fração cujo numerador é igual ao denominador, 9/9, equivale a 1. | Nota de correção: 1 ponto por cada espaço.","fill","Conceito de frações unitárias",null],[2,"O retângulo à direita está dividido em 10 partes iguais, das quais 3 partes estão sombreadas. Que fração de toda a figura é a parte \"não sombreada (branca)\"? ______ (Dá a tua resposta em forma de fração)","7/10",[],"Há 10 partes iguais no total e 3 partes estão sombreadas. A pergunta pede a parte branca (não sombreada): 10 - 3 = 7 partes, o que corresponde a 7/10 de toda a figura. | Nota de correção: Ler mal a pergunta e escrever a fração sombreada 3/10 recebe 0 pontos.","fill","Pedir a parte não sombreada em vez da parte sombreada",{"kind":"fraction_grid","rows":2,"cols":5,"shaded":3,"askPart":"unshaded"}],[1,"Em qual das seguintes figuras a parte sombreada representa 1/3 de toda a figura?","Figura B",["Figura A","Figura C","Figura D"],"Uma fração exige que o todo seja dividido em partes iguais. Apenas a Figura B está dividida em 3 partes iguais com 1 parte sombreada. | Nota de correção: Atribuir pontuação à Figura B.","mc","Requisito de partes iguais para uma fração válida",{"kind":"fraction_equal_parts_mc","options":[{"label":"A","equal":false,"parts":3,"shaded":1},{"label":"B","equal":true,"parts":3,"shaded":1},{"label":"C","equal":true,"parts":4,"shaded":1},{"label":"D","equal":false,"parts":3,"shaded":1}]}],[1,"Há 5 autocolantes de estrelas e 8 autocolantes de luas numa gaveta. Que fração de todos os autocolantes são autocolantes de estrelas? ______ (Dá a tua resposta em forma de fração)","5/13",[],"Há 5 + 8 = 13 autocolantes no total, logo os autocolantes de estrelas representam 5/13 de todos os autocolantes. | Nota de correção: Usar 8 como denominador (5/8) recebe 0 pontos.","fill","Parte de um conjunto total (deve somar para encontrar o denominador)",null],[1,"Qual das seguintes comparações de frações está correta?","3/5 > 3/11",["1/7 > 1/4","5/9 > 7/9","12/13 < 9/13"],"Para frações com o mesmo numerador, quanto menor o denominador, maior a fração, portanto 3/5 > 3/11 está correto. Os sinais de desigualdade nas outras três opções estão todos invertidos. | Nota de correção: Atribuir pontuação a 3/5 > 3/11.","mc","Mesmo numerador: maior denominador significa fração menor",null],[1,"Ordena as seguintes frações por ordem crescente (todas têm de estar corretas): 4/7, 4/11, 4/5","4/11 < 4/7 < 4/5",[],"Os numeradores são todos iguais (4). Quanto maior o denominador, menor a fração, portanto 4/11 < 4/7 < 4/5. | Nota de correção: Todas têm de estar corretas.","fill","Ordenar frações com o mesmo numerador; tudo ou nada",null],[2,"Preenche com um número inteiro adequado nos parênteses de modo que \"5 / ( ___ ) > 5 / 9\" seja verdadeiro (tem de ser uma fração própria): ______","6, 7 ou 8 (qualquer um)",[],"Com o mesmo numerador 5, para que a fração seja maior que 5/9, o denominador tem de ser menor que 9. Para continuar a ser uma fração própria, o denominador tem de ser maior que 5, logo 6, 7 ou 8 são todos válidos. | Nota de correção: Atribuir pontuação a 6, 7 ou 8; números >= 9 recebem 0 pontos.","fill","Encontrar um denominador válido para frações com o mesmo numerador",null],[1,"As duas tiras de papel de igual comprimento abaixo representam o mesmo todo. Escreve a fração equivalente de acordo com as partes sombreadas: 4/6 = ( ___ ) / 3.","2",[],"Os comprimentos sombreados das duas tiras são idênticos: a tira de cima mostra 4/6 e a tira de baixo mostra 2/3, logo 4/6 = 2/3. | Nota de correção: Atribuir pontuação à resposta correta.","fill","Identificar frações equivalentes a partir de diagramas de barras",{"kind":"equivalent_fraction_bars","bar1":{"parts":6,"shaded":4},"bar2":{"parts":3,"shaded":2}}],[2,"Uma florista tem 24 tulipas, das quais 5/8 são vermelhas. Quantas tulipas vermelhas há? ______","15",[],"Divide 24 tulipas em 8 grupos iguais: 24 ÷ 8 = 3 tulipas por grupo. As tulipas vermelhas representam 5 grupos: 3 × 5 = 15 tulipas. | Nota de correção: Atribuir pontuação à resposta correta.","fill","Encontrar uma fração de um conjunto de objetos",null],[3,"Uma caixa de chocolates tem 20 bombons. Os chocolates negros representam 2/5 de toda a caixa, e os chocolates brancos representam 3/4 \"do restante\". Quantos chocolates brancos há? ______","9",[],"Chocolates negros: 20 ÷ 5 × 2 = 8 bombons. Chocolates restantes: 20 - 8 = 12 bombons. Os chocolates brancos são 3/4 do restante: 12 ÷ 4 × 3 = 9 bombons. | Nota de correção: Calcular 3/4 de 20 (15 bombons) por ignorar \"do restante\" recebe 0 pontos.","fill","Armadilha em dois passos de \"fração do restante\"",null],[3,"O Marcus comeu 1/2 da sua pizza, e a Chloe também comeu 1/2 da sua pizza. As quantidades de pizza que comeram têm de ser necessariamente iguais?","Não necessariamente; depende de as duas pizzas originais terem ou não o mesmo tamanho",["Sim, têm de ser iguais porque 1/2 = 1/2","O Marcus comeu mais","A Chloe comeu mais"],"Uma fração representa uma parte de um todo. Se as duas pizzas originais (os todos) forem de tamanhos diferentes, 1/2 de cada pizza será diferente no tamanho real. | Nota de correção: Questão conceptual central do ensino primário de Hong Kong sobre frações de todos diferentes.","mc","A mesma fração de todos diferentes não pode ser comparada diretamente em tamanho",null]],"MATH-P3-07-FRAC2":[[1,"3/11 + 2/11 + 4/11 = ?","9/11",[],"Ao somar frações com o mesmo denominador, mantém o denominador 11 inalterado e soma os numeradores: 3 + 2 + 4 = 9, dando 9/11. | Nota de correção: Somar os denominadores para obter 9/33 recebe 0 pontos.","fill","Adição de frações com o mesmo denominador (nunca somar denominadores)",null],[2,"Um irmão mais velho comprou uma pizza para partilhar com a sua irmã mais nova. Eles \"comeram cada um\" 2/7 da pizza. Que fração da pizza sobrou?","3/7 de uma pizza",[],"\"Comeram cada um 2/7\" significa subtrair 2/7 duas vezes.\nPizza restante: 1 - 2/7 - 2/7 = 7/7 - 2/7 - 2/7 = 3/7 (de uma pizza)\nSobraram 3/7 da pizza. | Nota de correção: Subtrair 2/7 apenas uma vez (esquecendo \"cada um\") recebe 0 pontos.","word","Subtrair frações com o mesmo denominador a 1 unidade; expressão oculta \"cada um\" (duas porções)",null],[1,"13/15 - 6/15 = ?","7/15",[],"Mantém o denominador comum 15 inalterado e subtrai os numeradores: 13 - 6 = 7, dando 7/15. | Nota de correção: Atribuir pontuação à resposta correta.","fill","Subtração de frações com o mesmo denominador",null],[1,"O Hayden passou 5/12 de hora a correr e depois 7/12 de hora a saltar à corda. Quantas horas passou a fazer exercício no total?","1 hora",[],"Tempo total gasto: 5/12 + 7/12 = 12/12 = 1 (hora)\nEle passou 1 hora a fazer exercício no total. | Nota de correção: 12/12 tem de ser simplificado para 1 hora para obter a pontuação máxima.","word","Soma de frações igual a 1 hora inteira",null]],"MATH-P3-08-MMKM":[[2,"Conversão de unidades: (a) 6 km 35 m = ______ m; (b) 4 kg 8 g = ______ g; (c) 70 mm = ______ cm.","(a) 6035; (b) 4008; (c) 7",[],"1 km = 1000 m, logo 6000 + 35 = 6035 m; 1 kg = 1000 g, logo 4000 + 8 = 4008 g; 1 cm = 10 mm, logo 70 ÷ 10 = 7 cm. | Nota de correção: 1 ponto por cada espaço; escrever 635 em (a) ou 408 / 48 em (b) recebe 0 pontos.","fill","Armadilha do zero interno como marcador de posição em conversões de base 1000",null],[1,"Preenche os espaços com as unidades de medida adequadas (mm / cm / m / km / g / kg):\n(a) A espessura de uma moeda de $10 é cerca de 3 ______;\n(b) O comprimento total da Ponte Hong Kong-Zhuhai-Macau é cerca de 55 ______;\n(c) O peso de um aluno do 3.º ano é cerca de 28 ______.","(a) mm; (b) km; (c) kg",[],"A espessura de uma moeda é muito pequena, medida em milímetros (mm); o comprimento de uma ponte marítima é medido em quilómetros (km); o peso de um aluno é medido em quilogramas (kg). | Nota de correção: 1 ponto por cada espaço; devem ser usadas unidades métricas padrão.","fill","Noção de unidades de medida do quotidiano em Hong Kong",null],[2,"Qual dos seguintes comprimentos é o maior?","3 km 450 m",["3 km 45 m","3405 m","345 m"],"Converte tudo para metros para comparar: 3 km 45 m = 3045 m; 3405 m = 3405 m; 3 km 450 m = 3450 m; 345 m = 345 m. Assim, 3 km 450 m é o maior. | Nota de correção: Atribuir pontuação a 3 km 450 m.","mc","Comparar comprimentos dados em unidades compostas",null],[2,"Observa o diagrama da régua (cada divisão grande é 1 cm; cada divisão pequena é 1 mm):\n(a) O marcador tem ______ mm de comprimento; (b) O clipe é ______ mm mais curto do que o marcador.","(a) 72; (b) 45",[],"Comprimento do marcador = 82 - 10 = 72 mm; comprimento do clipe = 82 - 55 = 27 mm; diferença = 72 - 27 = 45 mm. | Nota de correção: 1 ponto por cada espaço; esquecer de subtrair a marca inicial ou responder em cm recebe 0 pontos.","fill","Ponto de partida diferente de zero na régua; converter leitura em cm para mm",{"kind":"ruler_measure_mm","rulerMaxCm":10,"items":[{"name":"Marcador","startMm":10,"endMm":82},{"name":"Clipe","startMm":55,"endMm":82}]}],[1,"Qual instrumento de medição é mais adequado para medir com precisão a espessura de uma borracha?","Régua em centímetros",["Roda de medição","Fita métrica","Régua de um metro"],"Uma borracha tem apenas alguns a pouco mais de dez milímetros de espessura. Uma régua em centímetros tem marcas finas em milímetros e é a mais adequada. | Nota de correção: Atribuir pontuação a Régua em centímetros.","mc","Selecionar o instrumento de medição certo para pequenas espessuras",null],[1,"Observa o mapa de distâncias de percurso (em km): Existem dois caminhos do Bairro Residencial até à Piscina — passando pela Paragem de Autocarro (4 km + 5 km), ou passando pelo Parque (6 km + 4 km). O pai conduz do Bairro Residencial até à Piscina. A distância mais curta é ______ km.","9",[],"Pela Paragem de Autocarro: 4 + 5 = 9 km; pelo Parque: 6 + 4 = 10 km; a distância mais curta é 9 km. | Nota de correção: Atribuir pontuação à resposta correta.","fill","Comparar distâncias de vários percursos para encontrar o caminho mais curto",{"kind":"route_distance_map","nodes":["Bairro Residencial","Paragem de Autocarro","Parque","Piscina"],"edges":[["Bairro Residencial","Paragem de Autocarro",4],["Paragem de Autocarro","Piscina",5],["Bairro Residencial","Parque",6],["Parque","Piscina",4]]}],[1,"(a) 8 m 60 cm = ______ cm; (b) 35 km = ______ m.","(a) 860; (b) 35000",[],"1 m = 100 cm, logo 800 + 60 = 860 cm; 1 km = 1000 m, logo 35 × 1000 = 35000 m. | Nota de correção: 1 ponto por cada espaço.","fill","Converter unidades compostas (m e cm) e km em unidades simples",null]],"MATH-P3-11-WEIGHT2":[[1,"5084 g = ______ kg ______ g (todos têm de estar corretos)","5, 84",[],"5084 g = 5000 g + 84 g = 5 kg 84 g. | Nota de correção: Tudo ou nada.","fill","Converter unidade simples de massa em unidades compostas",null],[1,"Uma papaia pesa 1680 g. É 1450 g mais leve do que uma melancia. Quantos gramas pesa a melancia?","3130 g",[],"A papaia é mais leve do que a melancia, logo a melancia é mais pesada.\nPeso da melancia: 1680 + 1450 = 3130 (g)\nA melancia pesa 3130 g. | Nota de correção: Subtrair ao ver a expressão \"mais leve\" recebe 0 pontos.","word","Comparação inversa de massa (mais leve que)",null],[3,"Observa o diagrama da balança equilibrada. Cada pera pesa ______ g.","120",[],"Massa total dos pesos = 200 + 100 + 50 + 10 = 360 g; cada pera pesa 360 ÷ 3 = 120 g. | Nota de correção: Dar o peso total 360 g sem dividir por 3 recebe 0 pontos.","fill","Somar pesos da balança e depois dividir para encontrar o peso unitário",{"kind":"balance_scale","left":[{"item":"Pera","count":3}],"rightWeightsG":[200,100,50,10]}],[1,"De acordo com o diagrama da balança equilibrada, o peso de 1 ▲ equivale ao peso de ______ ■.","4",[],"2 ▲ = 8 ■, logo 1 ▲ = 8 ÷ 2 = 4 ■. | Nota de correção: Atribuir pontuação à resposta correta.","fill","Substituição de massa equivalente com símbolos numa balança",{"kind":"balance_symbols","left":{"symbol":"▲","count":2},"right":{"symbol":"■","count":8}}],[2,"Uma lata de bolos lunares (incluindo a lata) pesa 1 kg 250 g numa balança. Sabendo que a lata vazia pesa 380 g, o peso líquido dos bolos lunares lá dentro é ______ g.","870",[],"1 kg 250 g = 1250 g; peso líquido dos bolos lunares = 1250 - 380 = 870 g. | Nota de correção: Converter primeiro as unidades compostas para gramas antes de subtrair.","fill","Peso bruto menos peso do recipiente vazio",null]],"MATH-P3-10-CAPACITY":[[2,"(a) 8 L 5 mL = ______ mL; (b) 3 L 40 mL = ______ mL; (c) 2007 mL = ______ L ______ mL.","(a) 8005; (b) 3040; (c) 2, 7",[],"1 L = 1000 mL. (a) 8000 + 5 = 8005; (b) 3000 + 40 = 3040; (c) 2007 = 2000 + 7 = 2 L 7 mL. | Nota de correção: Cada alínea tem de estar completamente correta; escrever 805 ou 85 em (a) recebe 0 pontos.","fill","Duplo zero interno ao converter L para mL",null],[1,"Preenche os espaços com as unidades de capacidade adequadas (L / mL):\n(a) Um pacote de chá de limão contém cerca de 250 ______;\n(b) A capacidade de uma panela de sopa doméstica é cerca de 4 ______;\n(c) A capacidade de uma chaleira elétrica é cerca de 2000 ______.","(a) mL; (b) L; (c) mL",[],"Uma bebida em pacote mede-se em mL; uma panela de sopa leva cerca de 4 L; 2000 mL equivalem a 2 L, o que corresponde a uma chaleira elétrica (2000 L seria demasiado grande). | Nota de correção: 1 ponto por cada espaço; (c) usa intencionalmente 2000 para testar a correspondência entre a ordem de grandeza do número e a unidade.","fill","Unidades padrão de capacidade (L / mL) com sentido de grandeza",null],[1,"Qual dos seguintes recipientes do dia a dia tem uma capacidade superior a 1 L?","Balde de casa de banho",["Chávena de café","Lata de refrigerante","Tigela de arroz"],"Uma chávena de café, uma lata de refrigerante (cerca de 330 mL) e uma tigela de arroz levam menos de 1 L; um balde de casa de banho leva cerca de 8–10 L, o que é superior a 1 L. | Nota de correção: Atribuir pontuação a Balde de casa de banho.","mc","Noção quotidiana de comparação de capacidade com 1 L",null],[1,"Observa o diagrama do copo medidor de 500 mL (cada divisão grande é 100 mL, dividida em 2 divisões pequenas de 50 mL cada). Há ______ mL de água no copo medidor.","350",[],"300 mL mais 1 divisão pequena (50 mL) = 350 mL. | Nota de correção: Atribuir pontuação à resposta correta.","fill","Leitura de divisões menores da escala num copo medidor",{"kind":"measuring_cup","maxMl":500,"stepMl":50,"waterMl":350}],[2,"Um jarro e uma garrafa térmica são ambos cheios de água até à borda, e toda a água é vertida para copos medidores. A diferença de capacidade entre o jarro e a garrafa térmica é ______ mL.","750",[],"Capacidade do jarro = 1400 mL; capacidade da garrafa térmica = 650 mL; diferença = 1400 - 650 = 750 mL. | Nota de correção: Presta atenção às diferentes escalas máximas e intervalos de divisão dos dois copos medidores.","fill","Subtrair leituras de dois copos medidores com escalas diferentes",{"kind":"measuring_cup_compare","cupA":{"name":"Jarro","maxMl":2000,"waterMl":1400},"cupB":{"name":"Garrafa térmica","maxMl":1000,"waterMl":650}}],[1,"Um balde grande é cheio de água até à borda e toda a água é vertida para dois copos medidores de 2 L. O primeiro copo medidor fica completamente cheio, e o nível da água no segundo copo atinge a marca dos 800 mL. A capacidade do balde grande é ______ mL.","2800",[],"2 L = 2000 mL; 2000 + 800 = 2800 mL. | Nota de correção: Responder \"2 L 800 mL\" em vez de converter para a unidade única \"mL\" conforme pedido perde pontos.","fill","Capacidade total distribuída por mais de um copo medidor",{"kind":"measuring_cup_multi","cups":[{"maxMl":2000,"waterMl":2000},{"maxMl":2000,"waterMl":800}]}],[1,"1 L de sumo de fruta enche completamente 4 copos idênticos. A capacidade de cada copo é ______ mL.","250",[],"1 L = 1000 mL; 1000 ÷ 4 = 250 mL. | Nota de correção: Atribuir pontuação à resposta correta.","fill","Divisão igual da capacidade de 1 L",null],[3,"A chávena P, que tem uma capacidade \"inferior a 1 L\", é cheia de água e toda a água é vertida para um jarro Q vazio. O jarro Q ainda não fica cheio. Qual das seguintes conclusões \"tem de estar correta\"?","A capacidade da chávena P é menor do que a do jarro Q",["A capacidade do jarro Q é superior a 1 L","A capacidade do jarro Q é inferior a 1 L","A chávena P e o jarro Q têm a mesma capacidade"],"Como toda a água de P não consegue encher Q, a capacidade de Q tem de ser maior que a de P (logo P é menor). Contudo, Q pode ter 800 mL (menos de 1 L) ou 1500 mL (mais de 1 L), pelo que nenhuma comparação com 1 L é garantida. | Nota de correção: Armadilha clássica de raciocínio lógico avançado de Hong Kong.","mc","Inferência lógica quando um recipiente não fica cheio",null],[1,"Uma garrafa de sumo de laranja contém 2 L. O Ethan bebeu 450 mL. Quantos mililitros de sumo de laranja restam na garrafa?","1550 mL",[],"2 L = 2000 mL.\nSumo de laranja restante: 2000 - 450 = 1550 (mL)\nRestam 1550 mL de sumo de laranja na garrafa. | Nota de correção: Não converter 2 L em 2000 mL e calcular 450 - 2 recebe 0 pontos.","word","Uniformizar L e mL antes de subtrair",null]],"MATH-P3-09-TIME24":[[1,"Quando o ponteiro dos segundos num mostrador de relógio avança 60 divisões pequenas (1 volta completa), quanto tempo passou?","1 minuto",["1 segundo","1 hora","60 minutos"],"1 divisão pequena para o ponteiro dos segundos equivale a 1 segundo, portanto 60 divisões pequenas são 60 segundos = 1 minuto. | Nota de correção: Atribuir pontuação a 1 minuto.","mc","O ponteiro dos segundos a dar 1 volta completa equivale a 1 minuto",null],[1,"O Cyrus começou a atar os atacadores quando o cronómetro marcava `00:14` e terminou quando marcava `00:41`. Ele demorou ______ segundos a atar os atacadores.","27",[],"41 - 14 = 27 segundos. | Nota de correção: Atribuir pontuação à resposta correta.","fill","Segundos decorridos num cronómetro",null],[1,"Qual das seguintes horas é igual a `21:08` no formato de 24 horas?","9:08 p.m.",["9:08 a.m.","1:08 p.m.","11:08 p.m."],"21 - 12 = 9, que é à noite (p.m.), portanto são 9:08 p.m. | Nota de correção: Atribuir pontuação a 9:08 p.m.","mc","Converter hora no formato de 24 horas para o formato de 12 horas",null],[2,"Escreve as seguintes horas no \"formato de 24 horas\" (todas têm de estar corretas):\n(a) 4:05 p.m. = ______;\n(b) 12:25 a.m. (depois da meia-noite) = ______;\n(c) 12:30 p.m. = ______.","(a) 16:05; (b) 00:25; (c) 12:30",[],"Soma 12 a 4 p.m. para obter 16:05; 12:25 a.m. depois da meia-noite escreve-se 00:25 no formato de 24 horas; 12:30 p.m. depois do meio-dia mantém-se 12:30 sem somar 12. | Nota de correção: Tudo ou nada; escrever 12:25 em (b), ou 24:30 / 00:30 em (c), recebe 0 pontos.","fill","Conversões da meia-noite 00:xx e do meio-dia 12:xx; tudo ou nada",null],[1,"Uma biblioteca comunitária está aberta das `09:30` às `20:30`. Quantas horas está a biblioteca aberta por dia? ______ horas","11",[],"20:30 menos 09:30 = 11 horas. | Nota de correção: Atribuir pontuação à resposta correta.","fill","Total de horas de funcionamento passando pelo meio-dia",null],[1,"Os horários de partida do ferry de Central para a Ilha de Lamma são: `07:15, 07:45, 08:15, 08:45`. Um ferry parte a cada ______ minutos. O próximo ferry partirá às ______ (dá a tua resposta no formato de 24 horas).","30, 09:15",[],"Ferrys consecutivos têm um intervalo de 30 minutos; 08:45 mais 30 minutos dá 09:15. | Nota de correção: 1 ponto por cada espaço; o formato de 24 horas deve ser escrito com 4 dígitos (09:15).","fill","Horário de ferry com intervalo fixo",null],[2,"O horário do autocarro do aeroporto é: `19:46, 20:20, 21:18, 22:05, 23:02`.\n(a) O intervalo entre os autocarros das `21:18` e das `22:05` é de ______ minutos;\n(b) O pai chega à paragem de autocarro às 9:25 p.m. Ele tem de esperar no mínimo ______ minutos pelo próximo autocarro.","(a) 47; (b) 40",[],"(a) Das 21:18 às 22:00 são 42 minutos, mais 5 minutos dá 47 minutos; (b) 9:25 p.m. corresponde a 21:25, logo o pai perdeu o autocarro das 21:18 e tem de esperar pelo das 22:05: 35 + 5 = 40 minutos. | Nota de correção: 1 ponto por cada espaço; na alínea (b), converte para formato de 24 horas e reconhece que o autocarro das 21:18 já partiu.","fill","Intervalo de horário de autocarro mudando de hora e cálculo do tempo de espera",null],[2,"Um filme dura 1 hora e 50 minutos e termina às `15:20`. A que horas começou o filme no formato de 12 horas (inclui a.m. ou p.m.)? ______ (Tudo tem de estar correto)","1:30 p.m.",[],"15:20 menos 1 hora e 50 minutos = 13:30, o que equivale a 1:30 p.m. no formato de 12 horas. | Nota de correção: Tudo ou nada; omitir \"p.m.\" ou não converter para o formato de 12 horas recebe 0 pontos.","fill","Trabalhar de trás para a frente para encontrar a hora de início no formato de 12 horas",null],[3,"Um autocarro noturno parte da cidade às `23:35` e a viagem demora 50 minutos. A que horas chega o autocarro ao terminal? ______ (Dá a tua resposta no formato de 24 horas)","00:25",[],"23:35 mais 25 minutos chega à meia-noite 00:00, mais os restantes 25 minutos dá 00:25. | Nota de correção: Escrever 24:25 recebe 0 pontos segundo a convenção do formato de 24 horas do ensino primário de Hong Kong (00:00–23:59).","fill","Cálculo no formato de 24 horas atravessando a meia-noite",null],[1,"(a) 2026 é um ano comum. O mês de fevereiro deste ano tem ______ dias; (b) O primeiro dia de cada semana é ______.","(a) 28; (b) domingo",[],"Fevereiro tem 28 dias num ano comum; no currículo de Hong Kong, o primeiro dia da semana é domingo. | Nota de correção: 1 ponto por cada espaço.","fill","Ano comum vs. ano bissexto e primeiro dia da semana",null]],"MATH-P3-13-PARALLEL":[[1,"Entre as letras maiúsculas `E  H  K  M  V  Z`, quais letras contêm \"linhas paralelas\"? ______ (Todas têm de estar corretas)","E, H, M, Z",[],"E tem três linhas horizontais paralelas; H tem duas linhas verticais paralelas; M tem dois lados exteriores paralelos; Z tem linhas superior e inferior paralelas; K e V não têm linhas paralelas. | Nota de correção: Tudo ou nada.","fill","Identificar linhas paralelas em letras; tudo ou nada",null]],"MATH-P3-15-TRIS":[[1,"Um fio de lã de 24 cm é cortado em três pedaços iguais. Juntando esses três pedaços pelas pontas, forma-se que tipo de triângulo?","Triângulo equilátero",["Triângulo retângulo","Triângulo escaleno","Triângulo retângulo isósceles"],"Cortar em 3 pedaços iguais dá três lados de 8 cm cada. Um triângulo com três lados iguais é um triângulo equilátero. | Nota de correção: Atribuir pontuação a Triângulo equilátero.","mc","Cortar um fio em três pedaços iguais para formar um triângulo",null],[1,"Observa os quatro triângulos.\n(a) Triângulo retângulo isósceles: ______; (b) Triângulo escaleno: ______; (c) Triângulo equilátero: ______.","(a) B; (b) C; (c) A",[],"B tem dois lados iguais e um ângulo reto; C tem três lados de comprimentos todos diferentes; A tem três lados iguais. | Nota de correção: 1 ponto por cada espaço.","fill","Classificar triângulos incluindo retângulo isósceles e definições inclusivas de Hong Kong",{"kind":"triangle_classify","shapes":[{"label":"A","type":"equilateral"},{"label":"B","type":"isosceles_right"},{"label":"C","type":"scalene"},{"label":"D","type":"isosceles"}]}],[2,"Qual dos seguintes conjuntos de palhinhas \"não consegue\" formar um triângulo?","3 cm, 4 cm, 8 cm",["5 cm, 5 cm, 5 cm","4 cm, 6 cm, 7 cm","6 cm, 6 cm, 9 cm"],"A soma dos dois lados mais curtos de um triângulo tem de ser maior que o lado mais comprido. Para 3 cm, 4 cm, 8 cm, 3 + 4 = 7 < 8, pelo que não conseguem formar um triângulo. | Nota de correção: Atribuir pontuação a 3 cm, 4 cm, 8 cm.","mc","Desigualdade triangular: soma de quaisquer dois lados > terceiro lado",null],[3,"Cortar um quadrado ao longo de uma das suas diagonais produz dois triângulos de que tipo?","Triângulos retângulos isósceles",["Triângulos equiláteros","Triângulos retângulos escalenos","Triângulos obtusângulos"],"Um quadrado tem quatro lados iguais e quatro ângulos retos. Cortar ao longo de uma diagonal dá dois triângulos, cada um com dois lados iguais a formar um ângulo reto, ou seja, triângulos retângulos isósceles. | Nota de correção: Atribuir pontuação a Triângulos retângulos isósceles; cortar um retângulo ao longo de uma diagonal dá triângulos retângulos escalenos.","mc","Cortar um quadrilátero ao longo da sua diagonal em dois triângulos congruentes",null]],"MATH-P3-14-QUADS2":[[1,"A figura à direita é um paralelogramo ABCD com AB = 7 cm e BC = 5 cm (não desenhada à escala). Sem usar régua, o comprimento de AD é ______ cm e o comprimento de CD é ______ cm.","5, 7",[],"Os lados opostos de um paralelogramo têm comprimentos iguais, logo AD = BC = 5 cm e CD = AB = 7 cm. | Nota de correção: 1 ponto por cada espaço.","fill","Os lados opostos de um paralelogramo são iguais",{"kind":"parallelogram_sides","vertices":["A","B","C","D"],"ab":7,"bc":5}],[2,"Observa os seguintes quadriláteros (todos têm de estar corretos):\n(a) Todos os paralelogramos: ______;\n(b) Paralelogramos sem ângulos retos: ______;\n(c) Quadrilátero com apenas um par de lados opostos paralelos (trapézio): ______.","(a) A, B, C, E; (b) C, E; (c) D",[],"Segundo a classificação inclusiva do Departamento de Educação de Hong Kong (EDB), quadrados, retângulos e losangos têm todos dois pares de lados opostos paralelos e são, por isso, paralelogramos. Entre eles, C e E não têm ângulos retos; o trapézio D tem apenas um par de lados opostos paralelos. | Nota de correção: Cada alínea tem de estar completamente correta; omitir o quadrado A, o retângulo B ou o losango E em (a) recebe 0 pontos.","fill","Hierarquia inclusiva de Hong Kong: quadrados, retângulos e losangos são paralelogramos",{"kind":"quadrilateral_classify","shapes":[{"label":"A","type":"square"},{"label":"B","type":"rectangle"},{"label":"C","type":"parallelogram"},{"label":"D","type":"trapezium"},{"label":"E","type":"rhombus"}]}],[1,"Um trapézio isósceles tem uma base menor (superior) de 4 cm, um lado oblíquo de 5 cm e uma base maior (inferior) que é 3 vezes mais comprida do que a base superior. O seu outro lado oblíquo mede ______ cm e a sua base inferior mede ______ cm.","5, 12",[],"Os dois lados oblíquos de um trapézio isósceles são iguais, logo o outro lado oblíquo mede 5 cm; base inferior = 4 × 3 = 12 cm. | Nota de correção: 1 ponto por cada espaço.","fill","Lados oblíquos iguais num trapézio isósceles mais múltiplo para a base inferior",{"kind":"isosceles_trapezium","topCm":4,"legCm":5,"bottomRatio":3}],[1,"A professora dá à Kylie duas tiras geométricas de 8 cm e duas tiras geométricas de 5 cm. Que quadrilátero ela \"não consegue\" formar ao juntar estas quatro tiras pelas extremidades?","Losango",["Retângulo","Paralelogramo","Papagaio (deltoide)"],"Todos os quatro lados de um losango têm de ter o mesmo comprimento, enquanto estas tiras têm dois comprimentos diferentes (8 cm e 5 cm), pelo que não é possível formar um losango. | Nota de correção: Atribuir pontuação a Losango.","mc","Formar quadriláteros a partir de 4 tiras geométricas",null],[2,"Num geoplano 5×5, três vértices A(1,3), B(3,3) e C(2,1) estão ligados para formar dois lados AB e AC. Para acrescentar duas linhas retas e completar um paralelogramo ABDC, em que ponto da grelha deve ser colocado o quarto vértice D? (Desloca-te horizontalmente o mesmo número de unidades)","(4, 1) (2 unidades à direita de C)",[],"O lado AB avança 2 unidades para a direita de (1,3) até (3,3). O lado oposto CD tem de ser paralelo e igual a AB, logo avançando 2 unidades para a direita a partir de C(2,1) obtém-se D(4,1). | Nota de correção: Atribuir pontuação por marcar D(4,1) e ligar as linhas com régua no geoplano/ficha.","fill","Completar um vértice de paralelogramo num geoplano / grelha",{"kind":"pinboard_complete","grid":5,"shape":"parallelogram","givenPoints":[[1,3],[3,3],[2,1]],"missingPoint":[4,1]}],[1,"Um sólido geométrico (figura 3D) tem 7 faces no total. Qual dos seguintes \"pode ser\" o seu nome?","Prisma pentagonal",["Pirâmide quadrangular","Pirâmide pentagonal","Prisma hexagonal"],"Um prisma pentagonal tem 5 + 2 = 7 faces (uma pirâmide hexagonal também tem 6 + 1 = 7 faces). Uma pirâmide quadrangular tem 5 faces, uma pirâmide pentagonal tem 6 faces e um prisma hexagonal tem 8 faces. | Nota de correção: Atribuir pontuação a Prisma pentagonal.","mc","Identificar um prisma ou pirâmide a partir do seu número total de faces",null],[1,"Um sólido geométrico tem 8 faces no total: (a) se for uma pirâmide, é uma pirâmide ______; (b) se for um prisma, é um prisma ______.","(a) heptagonal; (b) hexagonal",[],"Número de lados da base de uma pirâmide = faces - 1 = 7 (pirâmide heptagonal); número de lados da base de um prisma = faces - 2 = 6 (prisma hexagonal). | Nota de correção: 1 ponto por cada espaço.","fill","Distinguir regras de contagem de faces para prismas e pirâmides",null],[1,"Qual dos seguintes sólidos geométricos \"não tem quaisquer superfícies curvas\"?","Prisma triangular",["Cilindro","Cone","Esfera"],"Um cilindro, um cone e uma esfera têm todos superfícies curvas; um prisma triangular é formado por 2 triângulos e 3 retângulos, sendo todas as faces planas. | Nota de correção: Atribuir pontuação a Prisma triangular.","mc","Distinguir superfícies curvas de faces planas em sólidos geométricos",null],[1,"A base de uma pirâmide heptagonal é um ______, e ela tem ______ faces laterais triangulares.","heptágono, 7",[],"Uma pirâmide de base com n lados tem um polígono de n lados como base e n faces laterais triangulares, portanto uma pirâmide heptagonal tem um heptágono como base e 7 faces laterais triangulares. | Nota de correção: 1 ponto por cada espaço.","fill","Identificar a forma da base e as faces laterais de uma pirâmide",null],[1,"Um quadrado tem ______ pares de lados opostos paralelos, ______ lados iguais e ______ ângulos retos.","2, 4, 4",[],"Um quadrado tem 2 pares de lados opostos paralelos, 4 lados iguais e 4 ângulos retos. | Nota de correção: 1 ponto por cada espaço.","fill","Propriedades de quadrados e retângulos",null],[2,"Uma lata de refrigerante \"cilíndrica\" é colocada na vertical sobre uma folha de papel branco e contorna-se a sua base. Que figura plana (2D) será desenhada?","Círculo",["Quadrado","Retângulo","Óvalo"],"Ambas as bases de um cilindro são círculos idênticos, pelo que contornar a borda inferior produz um círculo. | Nota de correção: Atribuir pontuação a Círculo.","mc","Deduzir uma figura plana traçada a partir da base de um sólido geométrico",null]],"MATH-P3-16-GRIDMAP":[[2,"A Winnie estava originalmente virada para Este. Depois de rodar para a esquerda dois ângulos retos, que direção está \"atrás dela\"?","Este",["Sul","Oeste","Norte"],"Virada para Este e rodando 1 ângulo reto para a esquerda fica virada para Norte; rodando 2 ângulos retos para a esquerda (180°) fica virada para Oeste. A pergunta pede a direção atrás dela: quando está virada para Oeste, Este fica atrás dela! | Nota de correção: Atribuir pontuação a Este; muitos alunos ignoram \"atrás dela\" e escolhem erradamente Oeste.","mc","Armadilha dupla: rodar para a esquerda dois ângulos retos e depois perguntar a direção atrás",null],[2,"Observa o mapa do bairro (Nota: a seta do Norte aponta para a \"esquerda\"!):\n[Linha superior: Cais, Fonte, Paragem de Minibus | Linha do meio: Loja de Conveniência, Parque, Casa de Banho | Linha inferior: Praça de Táxis, Escola, Correios]\n(a) A Fonte fica a ______ do Parque;\n(b) A Loja de Conveniência fica a ______ do Parque;\n(c) A Casa de Banho fica a ______ do Parque.","(a) Este; (b) Norte; (c) Sul",[],"Como a seta do Norte aponta para a esquerda (Esquerda = Norte, Direita = Sul, Cima = Este, Baixo = Oeste): a Fonte está acima do Parque (Este); a Loja de Conveniência está à esquerda do Parque (Norte); a Casa de Banho está à direita do Parque (Sul). | Nota de correção: 1 ponto por cada espaço; assumir que \"para cima é Norte\" torna todas as respostas erradas!","fill","Reorientar os pontos cardeais quando o Norte aponta para a esquerda",{"kind":"grid_map_4dir","northArrow":"left","grid":[["Cais","Fonte","Paragem de Minibus"],["Loja de Conveniência","Parque","Casa de Banho"],["Praça de Táxis","Escola","Correios"]]}],[1,"A Hillary está de pé virada para Sul, e o seu primo mais novo está à sua esquerda. O seu primo está a ______ da Hillary.","Este",[],"Quando se está virado para Sul, Este fica à esquerda, Oeste fica à direita e Norte fica atrás. | Nota de correção: Atribuir pontuação à resposta correta.","fill","Determinar direções cardeais à esquerda/direita quando se está virado para Sul",null]],"MATH-P3-17-BARCHART":[[1,"Observa o gráfico de barras horizontais \"Programas Preferidos do Dia Aberto dos Alunos do 3.º Ano\" (cada divisão representa 2 alunos): Canto 12, Teatro 24, Magia 18, Dança 16.\n(a) O número de alunos que gostam de Teatro é ______ vezes o número dos que gostam de Canto;\n(b) Há mais ______ alunos a gostar de Magia do que de Dança;\n(c) Votaram ______ alunos do 3.º ano no total.","(a) 2; (b) 2; (c) 70",[],"(a) 24 ÷ 12 = 2 vezes; (b) 18 - 16 = 2 alunos; (c) 12 + 24 + 18 + 16 = 70 alunos. | Nota de correção: 1 ponto por cada espaço.","fill","Gráfico de barras horizontais com 1 divisão = 2 alunos e comparação múltipla",{"kind":"bar_chart","orientation":"horizontal","title":"Programas Preferidos do Dia Aberto dos Alunos do 3.º Ano","unitPerGrid":2,"items":[{"label":"Canto","value":12},{"label":"Teatro","value":24},{"label":"Magia","value":18},{"label":"Dança","value":16}]}],[2,"De acordo com o gráfico de barras \"Destinos de Viagem Preferidos dos Alunos da Turma 3C\" (1 voto por aluno: Japão 10, Coreia do Sul 5, Taiwan 6, Singapura 5):\n(a) Que dois destinos têm o mesmo número de votos? (Ambos têm de estar corretos) ______ e ______;\n(b) Sabendo que a Turma 3C tem 30 alunos no total, ______ alunos não votaram nesse dia.","(a) Coreia do Sul, Singapura; (b) 4",[],"(a) A Coreia do Sul e Singapura têm ambos 5 votos; (b) Total de votos = 10 + 5 + 6 + 5 = 26 alunos, pelo que 30 - 26 = 4 alunos não votaram. | Nota de correção: (a) Tudo ou nada; (b) somar todas as 4 barras e depois subtrair a 30.","fill","Encontrar ausentes a partir do total da turma menos os votos; valores empatados (tudo ou nada)",{"kind":"bar_chart","orientation":"vertical","title":"Destinos de Viagem Preferidos dos Alunos da Turma 3C","unitPerGrid":1,"items":[{"label":"Japão","value":10},{"label":"Coreia do Sul","value":5},{"label":"Taiwan","value":6},{"label":"Singapura","value":5}]}],[1,"Observa o gráfico de barras \"Bebidas Vendidas no Bar da Escola Ontem\" (cada divisão representa 5 pacotes): Leite Fresco 25, Leite de Soja 35, Sumo de Laranja 15, Água 40.\n(a) O total de pacotes vendidos de ______ e ______ iguala as vendas de Água (ambos têm de estar corretos);\n(b) A diferença entre a bebida mais vendida e a menos vendida é de ______ pacotes.","(a) Leite Fresco, Sumo de Laranja; (b) 25",[],"(a) Leite Fresco (25) + Sumo de Laranja (15) = 40 pacotes, igualando Água (40 pacotes); (b) 40 - 15 = 25 pacotes. | Nota de correção: (a) Tudo ou nada.","fill","Gráfico de barras com 1 divisão = 5 unidades e soma de duas barras igual a outra",{"kind":"bar_chart","orientation":"vertical","title":"Bebidas Vendidas no Bar da Escola Ontem","unitPerGrid":5,"items":[{"label":"Leite Fresco","value":25},{"label":"Leite de Soja","value":35},{"label":"Sumo de Laranja","value":15},{"label":"Água","value":40}]}],[2,"O regulamento da escola estabelece que uma atividade extracurricular abrirá uma turma adicional apenas se a inscrição for \"superior a 15 alunos\". De acordo com o gráfico de barras (cada divisão representa 2 alunos): Coro 14, Olimpíadas de Matemática 18, Natação 15 (7 divisões e meia), Dança 22. Que atividades abrirão uma turma adicional? (Todas têm de estar corretas)","Olimpíadas de Matemática, Dança",[],"\"Superior a 15 alunos\" não inclui Natação, que tem exatamente 15 alunos. Portanto, apenas Olimpíadas de Matemática (18) e Dança (22) se qualificam. | Nota de correção: Tudo ou nada; incluir Natação (15 alunos) recebe 0 pontos.","fill","\"Superior a 15\" exclui 15; leitura de meias divisões (1 divisão = 2)",{"kind":"bar_chart","orientation":"vertical","title":"Inscrições nas Atividades Extracurriculares","unitPerGrid":2,"items":[{"label":"Coro","value":14},{"label":"Olimpíadas de Matemática","value":18},{"label":"Natação","value":15},{"label":"Dança","value":22}]}],[1,"Inquérito sobre como os alunos da Turma 3B vão para a escola: Autocarro Escolar 9, MTR 7, Autocarro 6, A Pé 5.\n(a) Se 1 ícone representa 1 aluno, devem ser desenhados ______ ícones para Autocarro Escolar;\n(b) ______ alunos utilizam transportes públicos (MTR e Autocarro) no total;\n(c) Um título adequado para este pictograma é: \"______\".","(a) 9; (b) 13; (c) Formas como os Alunos da Turma 3B Vão para a Escola (qualquer título equivalente)",[],"(a) 9 alunos para Autocarro Escolar significa 9 ícones; (b) 7 + 6 = 13 alunos; (c) O título deve especificar o grupo-alvo (alunos da Turma 3B) e o tema do inquérito (formas de ir para a escola). | Nota de correção: Correção exata em (a) e (b); descontar pontos em (c) se faltar o grupo-alvo ou o tema.","fill","Construir um pictograma 1 para 1 e escrever um título adequado para o gráfico",{"kind":"pictogram_1to1","title":"Formas como os Alunos da Turma 3B Vão para a Escola","unitPerIcon":1,"items":[{"label":"Autocarro Escolar","count":9},{"label":"MTR","count":7},{"label":"Autocarro","count":6},{"label":"A Pé","count":5}]}],[1,"Observa o gráfico de barras \"Livros Requisitados na Biblioteca numa Semana\" (cada divisão representa 10 livros): Livros de Histórias 60, Livros de Ciências 40, Banda Desenhada 80, Livros de Referência 20.\n(a) O tipo mais requisitado é ______, com ______ livros;\n(b) O número de livros de Banda Desenhada requisitados é ______ vezes o de Livros de Referência.","(a) Banda Desenhada, 80; (b) 4",[],"(a) Banda Desenhada tem a barra mais alta com 80 livros; (b) 80 ÷ 20 = 4 vezes. | Nota de correção: 1 ponto por cada espaço.","fill","Gráfico de barras com 1 divisão = 10 livros e comparação múltipla",{"kind":"bar_chart","orientation":"vertical","title":"Livros Requisitados na Biblioteca numa Semana","unitPerGrid":10,"items":[{"label":"Livros de Histórias","value":60},{"label":"Livros de Ciências","value":40},{"label":"Banda Desenhada","value":80},{"label":"Livros de Referência","value":20}]}]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P3"][tid] = B["P3"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P3"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "pt") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
