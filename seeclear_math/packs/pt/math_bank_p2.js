(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['pt']=r.LM_MATH_BANKS_BY_LANG['pt']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 2 Math Bank (17 Topics x 20 Templates = 340 Parameterized HK Exam Templates) */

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
        '<text x="' + cx + '" y="' + (cy + 14) + '" text-anchor="middle" font-size="9" font-weight="800" fill="#475569">g (máx. 1kg)</text>' +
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
        '<line x1="248" y1="50" x2="248" y2="22" stroke="#DC2626" stroke-width="2.2"/><polygon points="248,16 243,26 253,26" fill="#DC2626"/><text x="248" y="13" text-anchor="middle" font-size="10.5" font-weight="900" fill="#DC2626">Norte</text>' +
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
        '<text x="144" y="119" text-anchor="middle" font-size="10" font-weight="800" fill="#334155">Cada ● representa 1 ' + (legendTxt || 'pessoa') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['pt'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 01. MATH-P2-01-NUM3D：三位數的認識（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-01-NUM3D'] = [
    function () { // T01 看三柱算柱寫三位數（附 SVG）
      var d = [H.ri(1, 7), H.ri(0, 6), H.ri(1, 7)];
      var num = d[0] * 100 + d[1] * 10 + d[2];
      return H.mkQ(1, 'Observa as contas no ábaco da figura e escreve o número de três algarismos representado:',
        String(num), [String(d[2] * 100 + d[1] * 10 + d[0]), String(num + 10), String(num - 1)],
        'Centenas ' + d[0] + ' contas, nas dezenas ' + d[1] + ' contas, nas unidades ' + d[2] + ' contas, formando no total ' + num + '。',
        { mode: 'fill', svg: H.SVG2.abacus(d, ['centena', 'D', 'U']) });
    },
    function () { // T02 讀出中間有 0 的三位數
      var pack = H.pick([
        ['305', 'trezentos e cinco', 'trezentos cinco', 'trezentos e cinquenta', 'trinta e cinco'],
        ['608', 'seiscentos e oito', 'seiscentos oito', 'seiscentos e oitenta', 'sessenta e oito'],
        ['409', 'quatrocentos e nove', 'quatrocentos nove', 'quatrocentos e noventa', 'quarenta e nove'],
        ['702', 'setecentos e dois', 'setecentos dois', 'setecentos e vinte', 'setenta e dois']
      ]);
      return H.mkQ(1, 'Escreva o número de três algarismos « ' + pack[0] + '" por extenso:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Como o algarismo das dezenas é 0, lê-se diretamente « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['quinhentos e sete', '507', '570', '57', '5007'],
        ['oitocentos e quarenta', '840', '804', '84', '480'],
        ['novecentos e doze', '912', '921', '902', '9102']
      ]);
      return H.mkQ(1, 'Escreva "' + pack[0] + ' » em algarismos árabes:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Alinhe as ordens das centenas, dezenas e unidades e preencha os lugares vazios com 0, obtendo ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T04 指出百位數字
      var a = H.ri(2, 9), b = (a % 9) + 1, c = ((a + 2) % 9) + 1;
      var num = a * 100 + b * 10 + c;
      return H.mkQ(1, 'Entre os quatro números "' + num + '", qual é o valor representado pelo algarismo "' + a + ' » ocupa que ordem?',
        'Centenas', ['Dezenas', 'Unidades', 'Milhares'],
        'Contando da direita para a esquerda, a 3.ª ordem é a das centenas, portanto ' + a + ' representa ' + (a * 100) + '。', { mode: 'fill' });
    },
    function () { // T05 指出指定數字所代表的數值
      var a = H.ri(2, 8), b = (a % 8) + 1, c = ((a + 3) % 8) + 1;
      var num = a * 100 + b * 10 + c;
      return H.mkQ(1, 'Entre os quatro números "' + num + '", qual é o valor representado pelo algarismo "' + b + ' » representa que valor?',
        String(b * 10), [String(b), String(b * 100), String(a * 100)],
        b + ' está nas dezenas, representando ' + b + ' dezenas, ou seja, ' + (b * 10) + '。', { mode: 'fill' });
    },
    function () { // T06 展開式合成三位數
      var h = H.ri(2, 9), t = H.ri(1, 8), u = H.ri(1, 9), ans = h * 100 + t * 10 + u;
      return H.mkQ(1, 'é formado por ' + h + ' centenas, ' + t + ' dezena(s) e ' + u + ' unidades formam que número?',
        String(ans), [String(t * 100 + h * 10 + u), String(h * 100 + u * 10 + t), String(h + t + u)],
        (h * 100) + ' + ' + (t * 10) + ' + ' + u + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 三位數比較大小
      var h = H.ri(3, 8), a = h * 100 + 49, b = h * 100 + 51;
      return H.mkQ(1, 'Compara "' + a + '" e "' + b + '": qual dos números é maior?',
        String(b), [String(a), 'São iguais', 'Não é possível comparar'],
        'O algarismo das centenas é igual, ambos são ' + h + ', comparando as dezenas: 5 > 4, logo ' + b + ' é maior.', { mode: 'mc' });
    },
    function () { // T08 每 50 一數（順數規律）
      var start = H.pick([200, 350, 450, 600]);
      return H.mkQ(1, 'Complete a sequência numérica: ' + start + ', ' + (start + 50) + ', ' + (start + 100) + ', □. Que número deve estar em □?',
        String(start + 150), [String(start + 110), String(start + 200), String(start + 120)],
        'Somando 50 de cada vez: ' + (start + 100) + ' + 50 = ' + (start + 150) + '。', { mode: 'fill' });
    },
    function () { // T09 每 100 一數（倒數規律）
      var start = H.pick([840, 760, 920, 680]);
      return H.mkQ(1, 'Conte de trás para a frente seguindo o padrão: ' + start + ', ' + (start - 100) + ', ' + (start - 200) + ', □. Que número deve estar em □?',
        String(start - 300), [String(start - 210), String(start - 400), String(start - 250)],
        'Subtraindo 100 de cada vez, o algarismo das centenas diminui 1, obtendo ' + (start - 300) + '。', { mode: 'fill' });
    },
    function () { // T10 10 個一百等於 1000
      return H.mkQ(1, 'Quanto valem 10 grupos de «100» juntos?',
        '1 000', ['100', '110', '10 000'],
        '10 centenas formam exatamente um milhar (1 000).', { mode: 'fill' });
    },
    function () { // T11 辨認三位單數與雙數
      var even = H.ri(120, 480) * 2;
      return H.mkQ(1, 'Qual dos seguintes números de três algarismos é «par»?',
        String(even), [String(even + 1), String(even + 3), String(even - 1)],
        'Observe o algarismo das unidades: os números terminados em 0, 2, 4, 6 ou 8 são pares; apenas ' + even + ' cumpre essa condição.', { mode: 'mc' });
    },
    function () { // T12 最大三位數與最小三位數
      return H.mkQ(1, 'Quais são, respetivamente, o «maior número de três algarismos» e o «menor número de três algarismos»?',
        '999 e 100', ['999 e 101', '998 e 100', '1000 e 100'],
        'O menor número de três algarismos é 100 e o maior é 999.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 數字卡含 0 組最小三位數（0 不能放百位！）
      return H.mkQ(2, 'Usando os cartões com os algarismos «0, 4, 7» uma vez cada, forme o [menor número de três algarismos]. Qual é a resposta? (Atenção: não pode colocar o 0 nas centenas!)',
        '407', ['047', '470', '704'],
        'As centenas não podem ser 0; coloca-se o menor algarismo diferente de zero (4) e o 0 vai logo para as dezenas, obtendo 407!',
        { mode: 'fill', trap: 'Ao formar o menor número de três algarismos, as centenas não podem ser 0' });
    },
    function () { // T14 [陷阱] 數字卡組最大三位單數／雙數
      return H.mkQ(2, 'Usando os cartões com os algarismos «2, 5, 8» uma vez cada, forme o [maior número ímpar de três algarismos]. Qual é a resposta?',
        '825', ['852', '582', '285'],
        'Para ser ímpar, o algarismo ímpar 5 tem de ficar nas unidades; os restantes (8 e 2) ordenam-se do maior para o menor nas ordens superiores, obtendo 825 (852 é par, por isso não serve!).',
        { mode: 'fill', trap: 'Para o maior número ímpar, fixe primeiro um algarismo ímpar nas unidades' });
    },
    function () { // T15 [陷阱] 跨百位倒數／順數（如 402 倒數 4 個數 ＝ 398！）
      var h = H.ri(3, 8), start = h * 100 + 2, ans = start - 4;
      return H.mkQ(2, 'Começando em « ' + start + ' », conte para trás subtraindo 1 de cada vez, 4 vezes. A que número chega?',
        String(ans), [String(h * 100 - 2 + 10), String(start + 4), String((h - 1) * 100 + 89)],
        start + ' → ' + (start - 1) + ' → ' + (h * 100) + ' → ' + (h * 100 - 1) + ' → ' + ans + '。',
        { mode: 'fill', trap: 'Erro nas dezenas ao contar para trás passando por uma centena' });
    },
    function () { // T16 [陷阱] 算柱放 4 粒珠能表示的最大／最小三位數
      return H.mkQ(2, 'Num ábaco de três hastes (centenas, dezenas e unidades), colocando todas as [4 contas], qual é o «menor número de três algarismos» que pode representar?',
        '103', ['400', '130', '004'],
        'Para ter três algarismos, as centenas precisam de pelo menos 1 conta; as restantes 3 ficam todas nas unidades para ser o menor possível: 103!',
        { mode: 'fill', trap: 'No ábaco, o menor número de 3 algarismos tem de ter 1 conta nas centenas' });
    },
    function () { // T17 [陷阱] 三位數由大至小排序（全對才給分）
      return H.mkQ(2, 'Ordene «508, 580, 805, 850» do [maior para o menor] (só pontua se acertar todos):',
        '850 ＞ 805 ＞ 580 ＞ 508',
        ['850 ＞ 580 ＞ 805 ＞ 508', '805 ＞ 850 ＞ 580 ＞ 508', '508 ＜ 580 ＜ 805 ＜ 850'],
        'Atenção ao enunciado, que pede do «maior para o menor»: 850 > 805 > 580 > 508.',
        { mode: 'mc', trap: 'Ordene do maior para o menor, não do menor para o maior' });
    },
    function () { // T18 [陷阱] 某數裏面共有多少個「10」（如 430 有 43 個 10！）
      var tens = H.ri(24, 68), num = tens * 10;
      return H.mkQ(2, 'Contando em relação a "' + num + ' » há quantos grupos de «10» [no total]? (Atenção: as centenas também se decompõem em dezenas!)',
        tens + ' maçãs', [(tens % 10) + ' maçãs', Math.floor(tens / 10) + ' maçãs', num + ' maçãs'],
        'Cada 100 tem 10 grupos de 10, logo ' + num + ' tem no total ' + tens + ' grupos de 10 (não olhe apenas para o algarismo das dezenas ' + (tens % 10) + '!)。',
        { mode: 'fill', trap: 'Olhou apenas para as dezenas e esqueceu as dezenas contidas nas centenas' });
    },
    function () { // T19 [高階] 50 個一包買滿 320 個最少買幾包（每 50 一數）
      return H.mkQ(3, '(Problema) Cada pacote de papel colorido tem 50 folhas. A professora precisa de 320 folhas para distribuir pelos alunos. Quantos pacotes terá de comprar no mínimo? Quantas folhas vão sobrar?',
        'No mínimo 7 pacotes, sobram 30 folhas', ['No mínimo 6 pacotes, sobram 20 folhas', 'No mínimo 7 pacotes, sobram 20 folhas', 'No mínimo 8 pacotes, sobram 80 folhas'],
        '6 pacotes têm apenas 300 folhas, não chega; 7 pacotes dão 350 folhas, o que chega, sobrando 350 - 320 = 30 folhas!',
        { mode: 'mc', trap: 'Quando a compra em pacotes inteiros não chega, deve comprar-se mais 1 pacote' });
    },
    function () { // T20 [高階] 數字謎題推理三位數
      return H.mkQ(3, '(Desafio) Adivinhe um número de três algarismos: ① É par; ② O algarismo das centenas é o maior algarismo de um dígito; ③ O algarismo das dezenas é maior que o das unidades em 2; ④ A soma dos seus algarismos é igual a 15. Qual é este número?',
        '942', ['924', '951', '960'],
        'As centenas são 9, logo dezenas + unidades = 15 - 9 = 6; como as dezenas têm mais 2 do que as unidades, as dezenas são 4 e as unidades 2 (par). Resposta: 942!',
        { mode: 'mc', trap: 'Raciocínio lógico com várias condições sobre algarismos' });
    }
  ];

  // =========================================================================
  // 02. MATH-P2-02-ADDSUB3D：三位數加減法（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-02-ADDSUB3D'] = [
    function () { // T01 三位數加法（單次進位）
      var a = H.ri(125, 458), b = H.ri(134, 389), ans = a + b;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 100)],
        'Alinhe pelas unidades, some e faça o transporte: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 三位數加法（兩次連續進位）
      var a = H.ri(268, 489), b = H.ri(256, 378), ans = a + b;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 100), String(ans - 10), String(ans + 10)],
        'Quando as unidades atingem 10, transporta-se 1 para as dezenas; quando as dezenas atingem 10, transporta-se 1 para as centenas, obtendo ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 三位數減法（單次退位）
      var b = H.ri(124, 348), a = b + H.ri(135, 396), ans = a - b;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 100)],
        'Alinhe as ordens e subtraia com empréstimo: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 三位數減兩位數（數位對齊！）
      var a = H.ri(215, 585), b = H.ri(38, 89), ans = a - b;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' = (atenção: alinhe as unidades com as unidades!)',
        String(ans), [String(ans + 10), String(ans - 10), String(a - b * 10 > 0 ? a - b * 10 : ans + 100)],
        'Alinhe as unidades com as unidades e as dezenas com as dezenas: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 整百加減口算
      var a = H.ri(3, 6) * 100, b = H.ri(2, 3) * 100;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' =',
        String(a + b), [String(a - b), String((a + b) / 10), String(a + b + 100)],
        (a / 100) + ' centenas mais ' + (b / 100) + ' centenas = ' + ((a + b) / 100) + ' centenas = ' + (a + b) + '。', { mode: 'fill' });
    },
    function () { // T06 兩位數加三位數進位
      var a = H.ri(46, 98), b = H.ri(245, 578), ans = a + b;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 100), String(a * 10 + b)],
        a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 加減互逆驗算
      var a = H.ri(148, 365), b = H.ri(126, 284), sum = a + b;
      return H.mkQ(1, 'Sabendo que ' + a + ' + ' + b + ' = ' + sum + ', então ' + sum + ' − ' + b + ' é igual a quanto?',
        String(a), [String(b), String(sum), String(a + 10)],
        'A adição e a subtração são operações inversas; subtraindo uma parcela à soma obtém-se sempre a outra parcela: ' + a + '。', { mode: 'fill' });
    },
    function () { // T08 購物合計（兩件玩具／書本）
      var p1 = H.ri(128, 285), p2 = H.ri(115, 248), tot = p1 + p2;
      return H.mkQ(1, 'Um carrinho de brinquedo custa ' + p1 + ' euros e uma caixa de blocos custa ' + p2 + ' euros. Quanto custam os dois brinquedos juntos?',
        tot + ' $', [Math.abs(p1 - p2) + ' $', (tot - 10) + ' $', (tot + 100) + ' $'],
        p1 + ' + ' + p2 + ' = ' + tot + ' euros.', { mode: 'fill' });
    },
    function () { // T09 求相差數量（比多少）
      var a = H.ri(345, 580), b = H.ri(168, 289), diff = a - b;
      return H.mkQ(1, 'Na prateleira de cima há ' + a + ' livros de histórias e na de baixo há ' + b + ' livros. Quantos livros há a mais na prateleira de cima do que na de baixo?',
        diff + ' livros', [(a + b) + ' livros', (diff + 10) + ' livros', (diff - 10) + ' livros'],
        a + ' − ' + b + ' = ' + diff + ' livros.', { mode: 'fill' });
    },
    function () { // T10 找未知加數（□ ＋ a ＝ b）
      var x = H.ri(125, 295), a = H.ri(140, 280), b = x + a;
      return H.mkQ(1, 'Complete: □ + ' + a + ' = ' + b + ', que número deve ficar no quadrado □?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '□ = ' + b + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T11 滿百進位加法（如 365 ＋ 135 ＝ 500）
      var a = H.ri(145, 385), b = 500 - a;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' =',
        '500', ['400', '490', '510'],
        'As unidades e as dezenas completam 10 sucessivamente com transporte, perfazendo exatamente 500.', { mode: 'fill' });
    },
    function () { // T12 三位數減三位數得兩位數（百位相減為 0 不寫！）
      var b = H.ri(325, 465), a = b + H.ri(45, 88), ans = a - b;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 100), String(ans + 10), String(ans - 10)],
        'Após subtrair as centenas, obtém-se 0, que não se escreve; a resposta tem dois algarismos: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 整百跨位連續退位減法（如 500 － 168！小二必考！）
      var h = H.ri(4, 9) * 100, b = H.ri(124, h - 135), ans = h - b;
      return H.mkQ(2, 'Calcula: ' + h + ' − ' + b + ' = (atenção: as dezenas são 0, por isso é preciso pedir 1 emprestado às centenas, ficando com 9!)',
        String(ans), [String(ans + 10), String(ans + 100), String(ans - 10)],
        h + ' não tem unidades suficientes para subtrair; após pedir 1 emprestado às centenas, as dezenas ficam 9 e as unidades ficam 10: ' + h + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Ao pedir emprestado numa centena exata, esqueceu-se de que as dezenas passam a 9' });
    },
    function () { // T14 [陷阱] 被減數十位是 0 的跨位退位（如 603 － 248！）
      var a = H.ri(5, 8) * 100 + H.ri(2, 6), b = H.ri(157, 389), ans = a - b;
      return H.mkQ(2, 'Calcula: ' + a + ' − ' + b + ' = (atenção ao empréstimo com 0 nas dezenas!)',
        String(ans), [String(ans + 10), String(ans + 100), String(ans - 10)],
        'As unidades não chegam para subtrair, pede-se 1 às dezenas (como as dezenas são 0, pede-se 1 às centenas e ficam 9): ' + a + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Empréstimo através de um zero intermédio' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(310, 480), diff = H.ri(65, 135), b = a - diff;
      return H.mkQ(2, p[0] + ' tem poupados ' + a + ' dólares, em comparação com ' + p[1] + ' tem «mais» ' + diff + ' euros. ' + p[1] + ' tem quantos euros poupados?',
        b + ' $', [(a + diff) + ' $', (b + 10) + ' $', (b - 10) + ' $'],
        p[0] + ' tem mais, ou seja, ' + p[1] + ' tem menos; usa-se a subtração: ' + a + ' − ' + diff + ' = ' + b + ' euros (não some só porque vê a palavra «mais»!).',
        { mode: 'fill', trap: 'Comparação inversa: ver «mais» e subtrair' });
    },
    function () { // T16 [陷阱] 逆向比較（「甲比乙少 X，知甲求乙」）
      var a = H.ri(185, 325), diff = H.ri(78, 145), b = a + diff;
      return H.mkQ(2, 'Há ' + a + ' rapazes, «menos» ' + diff + ' do que as raparigas. Quantas raparigas há?',
        b + ' pessoas', [(a - diff) + ' pessoas', (b - 10) + ' pessoas', (a + b) + ' pessoas'],
        'Há menos rapazes, logo há mais raparigas; usa-se a adição: ' + a + ' + ' + diff + ' = ' + b + ' raparigas (não subtraia só porque vê a palavra «menos»!).',
        { mode: 'fill', trap: 'Comparação inversa: ver «menos» e somar' });
    },
    function () { // T17 [陷阱] 找未知減數（a － □ ＝ b）
      var b = H.ri(135, 265), x = H.ri(128, 245), a = b + x;
      return H.mkQ(2, 'Completa: ' + a + ' − □ = ' + b + ', que número deve ficar no quadrado □?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        'Subtrativo = Aditivo - Diferença = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Uso incorreto da adição para encontrar um subtraendo desconhecido' });
    },
    function () { // T18 [陷阱] 多餘資訊干擾（只問水果總數卻混入朱古力）
      var apples = H.ri(135, 225), oranges = H.ri(118, 195), chocs = H.ri(80, 140);
      var tot = apples + oranges;
      return H.mkQ(2, 'Na loja há ' + apples + ' maçãs, ' + oranges + ' laranjas e ' + chocs + ' caixas de chocolates. Quantas [frutas] há no total na loja?',
        tot + ' maçãs', [(tot + chocs) + ' maçãs', (apples + chocs) + ' maçãs', (oranges + chocs) + ' maçãs'],
        'Os chocolates não são fruta (informação supérflua); total de frutas = ' + apples + ' + ' + oranges + ' = ' + tot + ' frutas!',
        { mode: 'fill', trap: 'Distrator com informação supérflua (chocolates não são fruta)' });
    },
    function () { // T19 [高階] 付 500 元買兩件物品找回（列式應用題）
      var p1 = H.ri(165, 215), p2 = H.ri(138, 185), tot = p1 + p2, change = 500 - tot;
      return H.mkQ(3, '(Problema com expressão numérica) O pai levou 500 euros e comprou um par de sapatilhas de ' + p1 + ' euros e uma mochila de ' + p2 + ' euros. Quanto troco deve receber?',
        change + ' $', [tot + ' $', (500 - p1) + ' $', (change + 10) + ' $'],
        'Expressão: 500 - ' + p1 + ' − ' + p2 + ' = ' + (500 - p1) + ' − ' + p2 + ' = ' + change + ' euros.',
        { mode: 'word', trap: 'Troco com duas subtrações sucessivas em compras' });
    },
    function () { // T20 [高階] 兩數之和與其中一數變化（看錯十位求正確答案）
      var a = 246, b = 158, ans = a + b; // 404
      return H.mkQ(3, '(Desafio) O Lucas estava a calcular « ' + a + ' + ' + b + ' » e, sem querer, leu o algarismo das dezenas de ' + b + ' , que era «5», como «8». Quanto é que o resultado errado ficou maior do que a resposta correta?',
        '30', ['3', '300', '80'],
        'Nas dezenas leu 8 - 5 = 3 dezenas a mais, por isso o resultado aumentou 30!',
        { mode: 'mc', trap: 'Erro ao ler as dezenas altera o valor em dezenas e não em unidades' });
    }
  ];

  // =========================================================================
  // 03. MATH-P2-03-MIXEDAS：加減混合計算（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-03-MIXEDAS'] = [
    function () { // T01 三個數連加
      var a = H.ri(115, 245), b = H.ri(108, 225), c = H.ri(105, 195), ans = a + b + c;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 100)],
        a + ' + ' + b + ' = ' + (a + b) + '; somando mais ' + c + ' dá ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 三個數連減
      var a = H.ri(520, 780), b = H.ri(135, 225), c = H.ri(115, 195), ans = a - b - c;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        'Subtraia da esquerda para a direita: ' + a + ' − ' + b + ' = ' + (a - b) + ', e depois subtrai-se ' + c + ' dá ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 先加後減
      var a = H.ri(235, 395), b = H.ri(125, 245), c = H.ri(140, 260), ans = a + b - c;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 10), String(a + b + c), String(ans - 10)],
        'Da esquerda para a direita: ' + a + ' + ' + b + ' = ' + (a + b) + ', e depois subtrai-se ' + c + ' dá ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 先減後加
      var a = H.ri(360, 580), b = H.ri(145, 265), c = H.ri(120, 240), ans = a - b + c;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - b - c > 0 ? a - b - c : ans - 50), String(ans + 10), String(a + b + c)],
        'Da esquerda para a direita: ' + a + ' − ' + b + ' = ' + (a - b) + '; somando mais ' + c + ' dá ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 巴士上落客加減混合
      var start = H.ri(32, 58), off = H.ri(12, 24), on = H.ri(15, 28), ans = start - off + on;
      return H.mkQ(1, 'No autocarro seguiam ' + start + ' passageiros; na paragem saíram ' + off + ' e entraram ' + on + ' passageiros. Quantos passageiros estão agora no autocarro?',
        ans + ' crianças', [(start - off - on > 0 ? start - off - on : start) + ' crianças', (start + off + on) + ' crianças', (ans + 2) + ' crianças'],
        start + ' − ' + off + ' + ' + on + ' = ' + ans + ' alunos.', { mode: 'fill' });
    },
    function () { // T06 兩位數湊整連加（先湊 100）
      var a = H.ri(26, 68), c = 100 - a, b = H.ri(35, 85), ans = 100 + b;
      return H.mkQ(1, 'Cálculo rápido: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans + 100)],
        'Completar a dezena primeiro: ' + a + ' + ' + c + ' = 100, e somando ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 圖書借出再歸還
      var orig = H.ri(240, 420), out = H.ri(65, 125), ret = H.ri(45, 95), ans = orig - out + ret;
      return H.mkQ(1, 'Na biblioteca havia inicialmente ' + orig + ' livros; de manhã foram emprestados ' + out + ' livros e, à tarde, os colegas devolveram ' + ret + ' livros. Quantos livros há agora no total?',
        ans + ' livros', [(orig - out - ret) + ' livros', (orig + out + ret) + ' livros', (ans + 10) + ' livros'],
        orig + ' − ' + out + ' + ' + ret + ' = ' + ans + ' livros.', { mode: 'fill' });
    },
    function () { // T08 連減兩次購物餘額
      var tot = 300, p1 = H.ri(68, 128), p2 = H.ri(55, 115), ans = tot - p1 - p2;
      return H.mkQ(1, 'A mãe levou 300 dólares, gastou ' + p1 + ' dólares em legumes e gastou ' + p2 + ' dólares em fruta. Quantos dólares sobraram?',
        ans + ' $', [(p1 + p2) + ' $', (tot - p1 + p2) + ' $', (ans + 10) + ' $'],
        '300 − ' + p1 + ' − ' + p2 + ' = ' + ans + ' euros.', { mode: 'fill' });
    },
    function () { // T09 連加求三個班總人數
      var c1 = H.ri(26, 34), c2 = H.ri(26, 34), c3 = H.ri(26, 34), ans = c1 + c2 + c3;
      return H.mkQ(1, 'A turma 2A tem ' + c1 + ' alunos, a turma 2B tem ' + c2 + ' alunos e a turma 2C tem ' + c3 + ' alunos. Quantos alunos têm estas três turmas do 2.º ano no total?',
        ans + ' pessoas', [(c1 + c2) + ' pessoas', (ans + 10) + ' pessoas', (ans - 10) + ' pessoas'],
        c1 + ' + ' + c2 + ' + ' + c3 + ' = ' + ans + ' alunos.', { mode: 'fill' });
    },
    function () { // T10 由左至右順序概念
      return H.mkQ(1, 'Ao calcular «120 - 40 + 30», qual é a ordem correta de cálculo?',
        'Da esquerda para a direita: primeiro calcula-se 120 - 40 = 80 e depois 80 + 30 = 110',
        ['Primeiro calcula-se 40 + 30 = 70 e depois 120 - 70 = 50', 'Primeiro calcula-se 120 + 30 = 150 e depois subtrair 40 tem de passar a subtrair 70', 'O que for mais fácil calcula-se primeiro no fim'],
        'Nas operações mistas de adição e subtração sem parênteses, deve-se calcular «da esquerda para a direita» por ordem! Calcular primeiro 40 + 30 dá a resposta errada 50.', { mode: 'mc' });
    },
    function () { // T11 賣出再補貨（整百計算）
      var start = 400, sold = H.ri(145, 235), restock = H.ri(120, 210), ans = start - sold + restock;
      return H.mkQ(1, 'A florista tinha 400 rosas; de manhã vendeu ' + sold + ' rosas e, ao meio-dia, chegaram mais ' + restock + ' rosas. Quantas rosas tem agora a florista?',
        ans + ' lápis', [(start - sold) + ' lápis', (start + sold - restock) + ' lápis', (ans + 10) + ' lápis'],
        '400 − ' + sold + ' + ' + restock + ' = ' + ans + ' lápis.', { mode: 'fill' });
    },
    function () { // T12 兩個小朋友合買後剩餘
      var a = H.ri(65, 95), b = H.ri(55, 85), price = H.ri(85, 115), ans = a + b - price;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' Há ' + a + ' dólares, ' + p[1] + ' Há ' + b + ' dólares. Depois de os dois comprarem juntos um presente de aniversário que custa ' + price + ' dólares, quantos dólares sobram?',
        ans + ' $', [(a + b) + ' $', (a + b + price) + ' $', (ans + 10) + ' $'],
        a + ' + ' + b + ' − ' + price + ' = ' + ans + ' euros.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 同級加減湊整誤區（a － b ＋ c ≠ a － (b ＋ c)！）
      var a = H.ri(240, 360), b = H.ri(55, 75), c = 100 - b;
      var ans = a - b + c;
      return H.mkQ(2, 'Calcula: ' + a + ' − ' + b + ' + ' + c + ' = (armadilha muito frequente: nunca calcular primeiro ' + b + ' + ' + c + ' = 100!)',
        String(ans), [String(a - 100), String(a + 100), String(ans + 10)],
        'Calcular da esquerda para a direita: ' + a + ' − ' + b + ' = ' + (a - b) + '; somando mais ' + c + ' dá ' + ans + ' (somar por engano primeiro ' + b + '+' + c + ' dá o resultado errado ' + (a - 100) + '!)。',
        { mode: 'fill', trap: 'Em a - b + c, agrupar por engano b + c primeiro' });
    },
    function () { // T14 [陷阱] 不夠減需先加再減（交換帶符號搬家！）
      var a = H.ri(45, 78), b = H.ri(110, 145), c = H.ri(135, 185);
      var ans = a + c - b;
      return H.mkQ(2, 'Calcula: ' + a + ' − ' + b + ' + ' + c + ' = (Dica: pode mover «+ ' + c + ' » juntamente com o sinal de adição para a frente e calcular primeiro!)',
        String(ans), [String(a + b + c), String(Math.abs(a - b) + c), String(ans + 10)],
        'Mover com o respetivo sinal: ' + a + ' + ' + c + ' − ' + b + ' = ' + (a + c) + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Mover com o sinal para ajustar a ordem' });
    },
    function () { // T15 [陷阱] 倒推原來有多少（先減後加反推！）
      var off = H.ri(14, 24), on = H.ri(18, 28), now = H.ri(38, 56);
      var orig = now - on + off;
      return H.mkQ(2, 'Quando o autocarro chegou à paragem, saíram ' + off + ' pessoas e entraram ' + on + ' pessoas. Agora há ' + now + ' pessoas no autocarro. Quantos passageiros havia [inicialmente] no autocarro?',
        orig + ' crianças', [(now - off + on) + ' crianças', (now + off + on) + ' crianças', (orig + 2) + ' crianças'],
        'Calcular de trás para a frente: subtrair quem entrou e somar de volta quem saiu: ' + now + ' − ' + on + ' + ' + off + ' = ' + orig + ' crianças!',
        { mode: 'fill', trap: 'Inverter os sinais de + e - ao calcular o número inicial de trás para a frente' });
    },
    function () { // T16 [陷阱] 連減兩數剛好湊整百（500 － 136 － 64）
      var b = H.ri(124, 168), c = 200 - b, a = 500, ans = 300;
      return H.mkQ(2, 'Cálculo rápido: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(310), String(290)],
        'Subtrair dois números seguidos = subtrair a soma dos dois: 500 - (' + b + ' + ' + c + ') = 500 − 200 = 300!',
        { mode: 'fill', trap: 'Distinguir entre agrupar subtrações seguidas e a - b + c' });
    },
    function () { // T17 [陷阱] 連環比較（甲比乙多、丙比甲少）
      var b = H.ri(120, 180), d1 = H.ri(35, 65), d2 = H.ri(25, 55);
      var a = b + d1, c = a - d2;
      return H.mkQ(2, 'A caixa B tem ' + b + ' berlindes, a caixa A tem mais ' + d1 + ' berlindes do que a caixa B, e a caixa C tem menos ' + d2 + ' berlindes do que a caixa A. Quantos berlindes tem a caixa C?',
        c + ' pontos', [(b - d2) + ' pontos', (b + d1 + d2) + ' pontos', a + ' pontos'],
        'Primeiro calcular a caixa A = ' + b + ' + ' + d1 + ' = ' + a + ' berlindes; depois calcular a caixa C = ' + a + ' − ' + d2 + ' = ' + c + ' pontos.',
        { mode: 'fill', trap: 'Comparação em dois passos: identificar bem a referência' });
    },
    function () { // T18 [陷阱] 賣掉一半／連減跨百位（400 － 158 － 96）
      var b = H.ri(135, 178), c = H.ri(85, 118), ans = 400 - b - c;
      return H.mkQ(2, 'Calcular: 400 - ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 10), String(ans + 100), String(400 - b + c)],
        '400 − ' + b + ' = ' + (400 - b) + ', e depois subtrai-se ' + c + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Empréstimo na centena seguido de subtração sucessiva' });
    },
    function () { // T19 [高階] 比較兩盒合共與第三盒相差（列式應用題）
      var a = H.ri(135, 185), b = H.ri(125, 175), c = H.ri(190, 230), diff = a + b - c;
      return H.mkQ(3, '(Problema de expressão numérica) O 1.º ano tem ' + a + ' alunos, o 2.º ano tem ' + b + ' alunos e o 3.º ano tem ' + c + ' alunos. Quantos alunos a mais têm o 1.º e o 2.º anos juntos em relação ao 3.º ano?',
        diff + ' pessoas', [(a + b) + ' pessoas', (a + b + c) + ' pessoas', (diff + 10) + ' pessoas'],
        'Expressão horizontal: ' + a + ' + ' + b + ' − ' + c + ' = ' + (a + b) + ' − ' + c + ' = ' + diff + ' alunos.',
        { mode: 'word', trap: 'Soma de dois grupos e diferença com o terceiro grupo' });
    },
    function () { // T20 [高階] 兩箱互相移動物品求原來相差（經典思維題）
      var move = H.ri(12, 25), diff = move * 2;
      return H.mkQ(3, '(Desafio) O cesto A tinha inicialmente mais maçãs do que o cesto B. Depois de a mãe tirar ' + move + ' maçãs do cesto A e as pôr no cesto B, os dois cestos ficaram com exatamente a mesma quantidade de maçãs. Quantas maçãs a mais tinha o cesto A [inicialmente] do que o cesto B?',
        diff + ' maçãs', [move + ' maçãs', (move + 10) + ' maçãs', (move * 4) + ' maçãs'],
        'A fica com menos ' + move + ' e B com mais ' + move + ' , pelo que a diferença entre os dois cestos diminuiu ' + move + ' + ' + move + ' = ' + diff + ' , logo inicialmente tinha a mais ' + diff + ' frutas!',
        { mode: 'mc', trap: 'Igualar quantidades: a diferença inicial é o dobro da quantidade movida' });
    }
  ];

  // =========================================================================
  // 04. MATH-P2-04-MULT：基本乘法與乘法表（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-04-MULT'] = [
    function () { // T01 連加改寫成乘法算式
      var n = H.ri(4, 9), times = H.ri(3, 7);
      var expr = Array(times + 1).join(n + ' + ').slice(0, -3);
      return H.mkQ(1, 'Transforma a adição sucessiva « ' + expr + ' » numa multiplicação e escreve a resposta:',
        n + ' × ' + times + ' = ' + (n * times),
        [n + ' + ' + times + ' = ' + (n + times), n + ' × ' + (times - 1) + ' = ' + (n * (times - 1)), n + ' × ' + (times + 1) + ' = ' + (n * (times + 1))],
        'Há ' + times + ' vezes ' + n + ' em adição, escreve-se ' + n + ' × ' + times + ' = ' + (n * times) + '。', { mode: 'mc' });
    },
    function () { // T02 乘數表基本口算（6 至 9 段）
      var a = H.ri(6, 9), b = H.ri(4, 9), ans = a * b;
      return H.mkQ(1, 'Calcula: ' + a + ' × ' + b + ' =',
        String(ans), [String(a + b), String(ans + a), String(ans - b)],
        a + ' × ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 乘數表反推未知因數（□ × a ＝ prod）
      var a = H.ri(4, 9), x = H.ri(3, 9), prod = a * x;
      return H.mkQ(1, 'Completa: □ × ' + a + ' = ' + prod + ', que número deve ficar no quadrado □?',
        String(x), [String(x + 1), String(x - 1), String(prod - a)],
        'Consulta a tabuada do ' + a + ' : ' + x + ' × ' + a + ' = ' + prod + '。', { mode: 'fill' });
    },
    function () { // T04 乘法交換律（a × b ＝ b × a）
      var a = H.ri(4, 9), b = H.ri(3, 8);
      while (a === b) b = (b % 8) + 2;
      return H.mkQ(1, 'Qual das seguintes expressões tem a mesma resposta que « ' + a + ' × ' + b + ' »?',
        b + ' × ' + a, [a + ' + ' + b, (a + 1) + ' × ' + (b - 1), a + ' × ' + (b + 1)],
        'Propriedade comutativa da multiplicação: ao trocar a ordem dos fatores, o produto não se altera (' + a + ' × ' + b + ' = ' + b + ' × ' + a + ')。', { mode: 'mc' });
    },
    function () { // T05 任何數乘 0 都等於 0
      var a = H.ri(5, 9);
      return H.mkQ(1, 'Calcula: ' + a + ' × 0 =',
        '0', [String(a), '1', String(a * 10)],
        '0 vezes ' + a + ' em adição é igual a 0; qualquer número multiplicado por 0 é 0.', { mode: 'fill' });
    },
    function () { // T06 任何數乘 1 都等於原數
      var a = H.ri(4, 9);
      return H.mkQ(1, 'Calcula: 1 × ' + a + ' =',
        String(a), ['1', '0', String(a + 1)],
        '1 moeda de ' + a + ' é exatamente ' + a + '。', { mode: 'fill' });
    },
    function () { // T07 每盒數量 × 盒數（基本生活題）
      var per = H.ri(4, 9), boxes = H.ri(3, 8), tot = per * boxes;
      return H.mkQ(1, 'Cada caixa de pastéis de nata tem ' + per + ' pastéis. A mãe comprou ' + boxes + ' caixas. Quantos pastéis de nata há no total?',
        tot + ' maçãs', [(per + boxes) + ' maçãs', (tot + per) + ' maçãs', (tot - boxes) + ' maçãs'],
        per + ' × ' + boxes + ' = ' + tot + ' maçãs.', { mode: 'fill' });
    },
    function () { // T08 動物腳數計算（每隻 4 條腿／每隻昆蟲 6 條腿）
      var isBug = H.ri(0, 1) === 1, legs = isBug ? 6 : 4, n = H.ri(5, 9);
      var ani = isBug ? 'formigas (6 patas cada)' : 'cães (4 patas cada)';
      return H.mkQ(1, 'Na relva há ' + n + ' ovos ' + ani + '. Quantas patas têm no total?',
        (legs * n) + ' lados', [(legs + n) + ' lados', (legs * (n + 1)) + ' lados', (legs * (n - 1)) + ' lados'],
        legs + ' × ' + n + ' = ' + (legs * n) + ' patas.', { mode: 'fill' });
    },
    function () { // T09 一星期 7 天乘法
      var weeks = H.ri(3, 8), days = weeks * 7;
      return H.mkQ(1, weeks + ' semanas têm quantos dias no total?',
        days + ' dias', [(weeks * 5) + ' dias', (weeks + 7) + ' dias', (days + 7) + ' dias'],
        '1 semana = 7 dias, ' + weeks + ' × 7 = ' + days + ' dias.', { mode: 'fill' });
    },
    function () { // T10 10 的乘法
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Cada caderno de autocolantes leva 10 autocolantes. ' + n + ' cadernos de autocolantes levam quantos autocolantes no total?',
        (n * 10) + ' autocolantes', [(n + 10) + ' autocolantes', (n * 5) + ' autocolantes', (n * 10 + 10) + ' autocolantes'],
        '10 × ' + n + ' = ' + (n * 10) + ' autocolantes.', { mode: 'fill' });
    },
    function () { // T11 求某數的幾倍
      var base = H.ri(4, 9), k = H.ri(3, 8), ans = base * k;
      return H.mkQ(1, 'Há ' + base + ' contas vermelhas e o número de contas azuis é ' + k + ' vezes o das contas vermelhas. Quantas contas azuis há?',
        ans + ' pontos', [(base + k) + ' pontos', (ans + base) + ' pontos', (ans - k) + ' pontos'],
        base + ' × ' + k + ' = ' + ans + ' pontos.', { mode: 'fill' });
    },
    function () { // T12 排隊陣列（行 × 列）
      var r = H.ri(4, 8), c = H.ri(5, 9), tot = r * c;
      return H.mkQ(1, 'Na assembleia da manhã, os alunos formaram ' + r + ' filas, com ' + c + ' alunos em cada fila. Quantos alunos há no total?',
        tot + ' pessoas', [(r + c) + ' pessoas', (tot + r) + ' pessoas', (tot - c) + ' pessoas'],
        c + ' × ' + r + ' = ' + tot + ' alunos.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 7 × 5 ＋ 7 ＝ 7 × □（乘數表拆併概念！）
      var a = H.ri(6, 9), b = H.ri(4, 7);
      return H.mkQ(2, '"' + a + ' × ' + b + ' + ' + a + ' » é igual a « ' + a + ' × □». Que número deve preencher o quadrado □?',
        String(b + 1), [String(b), String(a + b), String(b + 2)],
        b + ' vezes ' + a + ' mais 1 vez ' + a + ', o que dá ' + (b + 1) + ' vezes ' + a + ', ou seja, ' + a + ' × ' + (b + 1) + '!',
        { mode: 'fill', trap: 'Significado da multiplicação: somar mais 1 grupo aumenta o multiplicador em 1' });
    },
    function () { // T14 [陷阱] 比較 0 × 8 與 0 ＋ 8！
      var n = H.ri(5, 9);
      return H.mkQ(2, 'Compara «0 × ' + n + ' » com «0 + ' + n + ' ». Qual tem o resultado maior?',
        '0 + ' + n + ' é maior', ['0 × ' + n + ' é maior', 'São iguais', 'Ambas são 0'],
        '0 × ' + n + ' = 0, mas 0 + ' + n + ' = ' + n + ', logo 0 + ' + n + ' é maior!',
        { mode: 'mc', trap: '0 multiplicado por qualquer número é 0; 0 somado a qualquer número mantém-no' });
    },
    function () { // T15 [陷阱] 隱藏數量「主角和 N 位朋友」（漏加主角 1 人！）
      var name = H.pick(H.NAMES), friends = H.ri(3, 6), each = H.ri(4, 8);
      var people = friends + 1, tot = people * each;
      return H.mkQ(2, name + ' e ' + friends + ' amigos compraram cada um ' + each + ' bolinhas de peixe. Quantas bolinhas de peixe compraram no total?',
        tot + ' pontos', [(friends * each) + ' pontos', (each + friends) + ' pontos', (tot + each) + ' pontos'],
        'Total de pessoas = ' + name + ' (1 pessoa) + ' + friends + ' amigos = ' + people + ' pessoas! Compraram no total ' + each + ' × ' + people + ' = ' + tot + ' pontos.',
        { mode: 'fill', trap: 'Protagonista e N amigos (esquecer de contar o protagonista)' });
    },
    function () { // T16 [陷阱] 「一對／一雙」＝ 2 隻（如 7 對波鞋共有幾隻）
      var pairs = H.ri(5, 9), tot = pairs * 2;
      return H.mkQ(2, 'Na sapateira há ' + pairs + ' pares de sapatilhas. Quantas [sapatilhas individuais] há na sapateira?',
        tot + ' ovos', [pairs + ' ovos', (pairs + 2) + ' ovos', (pairs * 4) + ' ovos'],
        '1 par = 2 unidades, ' + pairs + ' pares = 2 × ' + pairs + ' = ' + tot + ' ovos!',
        { mode: 'fill', trap: 'Quantidade oculta (1 par = 2 unidades)' });
    },
    function () { // T17 [陷阱] 乘加混合（買幾件再多 1 件／付 50 元找回）
      var p = H.ri(6, 9), q = H.ri(4, 6), paid = 60, change = paid - p * q;
      return H.mkQ(2, 'Cada caneta custa ' + p + ' dólares. O Lucas comprou ' + q + ' canetas e pagou com 60 dólares. Quanto deve receber de troco?',
        change + ' $', [(p * q) + ' $', (paid - p) + ' $', (change + p) + ' $'],
        'Preço total = ' + p + ' × ' + q + ' = ' + (p * q) + ' dólares; troco = 60 - ' + (p * q) + ' = ' + change + ' dólares (não responder diretamente com o preço total!).',
        { mode: 'fill', trap: 'Esquecer de subtrair ao valor pago após multiplicar para calcular o troco' });
    },
    function () { // T18 [陷阱] 隱藏數量「半打＝6」
      var p = H.ri(4, 9), tot = p * 6;
      return H.mkQ(2, 'Cada pão doce custa ' + p + ' dólares. O pai comprou «meia dúzia» de pães doces. Quanto tem de pagar no total?',
        tot + ' $', [(p * 12) + ' $', (p * 5) + ' $', (p + 6) + ' $'],
        'Meia dúzia = 6 unidades, logo tem de pagar ' + p + ' × 6 = ' + tot + ' euros.',
        { mode: 'fill', trap: 'Quantidade oculta (meia dúzia = 6)' });
    },
    function () { // T19 [高階] 植樹間隔問題（排成一行 6 棵樹，只有 5 個間隔！）
      var trees = H.ri(5, 8), gap = H.ri(4, 7), dist = (trees - 1) * gap;
      return H.mkQ(3, '(Desafio) Numa rua reta em frente à escola foram plantadas ' + trees + ' árvores, com uma distância de ' + gap + ' metros entre cada duas árvores consecutivas. Qual é a distância da 1.ª árvore até à última (a ' + trees + ' .ª) árvore? (Cuidado ao contar os intervalos!)',
        dist + ' metros', [(trees * gap) + ' metros', ((trees + 1) * gap) + ' metros', (trees + gap) + ' metros'],
        trees + ' árvores há apenas (' + trees + ' − 1) = ' + (trees - 1) + ' intervalos! Distância = ' + gap + ' × ' + (trees - 1) + ' = ' + dist + ' metros (nunca multiplicar diretamente por ' + trees + '!)。',
        { mode: 'word', trap: 'Problema das árvores: n.º de intervalos = n.º de árvores menos 1' });
    },
    function () { // T20 [高階] 乘積相等的兩組不同口訣（如 2×6 ＝ 3×4 ＝ 12）
      var pack = H.pick([
        [12, '2 × 6 e 3 × 4', '2 × 5 e 3 × 4', '2 × 6 e 3 × 5', '2 × 7 e 3 × 4'],
        [18, '2 × 9 e 3 × 6', '2 × 8 e 3 × 6', '2 × 9 e 4 × 5', '3 × 5 e 2 × 9'],
        [24, '3 × 8 e 4 × 6', '3 × 7 e 4 × 6', '3 × 8 e 4 × 5', '4 × 7 e 3 × 8']
      ]);
      return H.mkQ(3, '(Desafio) Qual dos seguintes pares de multiplicações tem ambos os produtos iguais a "' + pack[0] + '"?',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[1] + ' têm ambos o produto igual a ' + pack[0] + '。',
        { mode: 'mc', trap: 'Pares de tabuadas diferentes com o mesmo produto' });
    }
  ];

  // =========================================================================
  // 05. MATH-P2-05-DIV1：基本除法（一）：整除與乘除互逆（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-05-DIV1'] = [
    function () { // T01 基本整除口算
      var d = H.ri(3, 9), q = H.ri(3, 9), n = d * q;
      return H.mkQ(1, 'Calcula: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(n - d)],
        'Pense na tabuada: ' + d + ' × ' + q + ' = ' + n + ', por isso o quociente é ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 均分概念（把 N 個平均分給 k 人）
      var d = H.ri(3, 8), q = H.ri(4, 9), n = d * q;
      return H.mkQ(1, 'Decomponha ' + n + ' doces são divididos igualmente por ' + d + ' crianças. Quantos doces recebe cada uma?',
        q + ' pontos', [(q + 1) + ' pontos', (n - d) + ' pontos', (q - 1) + ' pontos'],
        n + ' ÷ ' + d + ' = ' + q + ' pontos.', { mode: 'fill' });
    },
    function () { // T03 包含概念（每 k 個裝一袋，可裝幾袋）
      var per = H.ri(4, 9), bags = H.ri(3, 8), tot = per * bags;
      return H.mkQ(1, 'Há ' + tot + ' maçãs; se colocarmos ' + per + ' em cada saco, quantos sacos ficam exatamente cheios?',
        bags + ' sacos', [per + ' sacos', (bags + 1) + ' sacos', (tot - per) + ' sacos'],
        tot + ' ÷ ' + per + ' = ' + bags + ' sacos.', { mode: 'fill' });
    },
    function () { // T04 乘除互逆寫出對應除法
      var a = H.ri(4, 9), b = H.ri(3, 8);
      while (a === b) b = (b % 8) + 2;
      var prod = a * b;
      return H.mkQ(1, 'De acordo com a multiplicação "' + a + ' × ' + b + ' = ' + prod + '", qual divisão podemos escrever?',
        prod + ' ÷ ' + a + ' = ' + b,
        [a + ' ÷ ' + b + ' = ' + prod, prod + ' ÷ ' + a + ' = ' + a, b + ' ÷ ' + a + ' = ' + prod],
        'O produto dividido por um dos fatores é igual ao outro fator: ' + prod + ' ÷ ' + a + ' = ' + b + '。', { mode: 'mc' });
    },
    function () { // T05 辨認被除數、除數與商
      var d = H.ri(4, 8), q = H.ri(3, 7), n = d * q;
      return H.mkQ(1, 'Na divisão "' + n + ' ÷ ' + d + ' = ' + q + '", quais são respetivamente o divisor e o quociente?',
        'O divisor é ' + d + ', e o quociente é ' + q,
        ['O divisor é ' + n + ', e o quociente é ' + d, 'O divisor é ' + q + ', e o quociente é ' + d, 'O divisor é ' + d + ', e o quociente é ' + n],
        n + ' é o dividendo, ' + d + ' é o divisor, e ' + q + ' é o quociente.', { mode: 'mc' });
    },
    function () { // T06 任何非零數除以自己等於 1
      var a = H.ri(4, 9);
      return H.mkQ(1, 'Calcula: ' + a + ' ÷ ' + a + ' =',
        '1', ['0', String(a), String(a * a)],
        'Decomponha ' + a + ' objetos divididos igualmente por ' + a + ' pessoas: cada pessoa recebe 1 objeto!', { mode: 'fill' });
    },
    function () { // T07 任何數除以 1 等於自己
      var a = H.ri(5, 9);
      return H.mkQ(1, 'Calcula: ' + a + ' ÷ 1 =',
        String(a), ['1', '0', String(a - 1)],
        'Qualquer número dividido por 1 é igual a ele próprio ' + a + '。', { mode: 'fill' });
    },
    function () { // T08 0 除以非零數等於 0
      var d = H.ri(3, 9);
      return H.mkQ(1, 'Calcule: 0 ÷ ' + d + ' =',
        '0', [String(d), '1', String(d - 1)],
        'Num prato vazio há 0 doces; ao dividir por ' + d + ' pessoas, cada uma recebe 0 doces.', { mode: 'fill' });
    },
    function () { // T09 求單價（總價 ÷ 件數）
      var q = H.ri(3, 8), p = H.ri(4, 9), tot = q * p;
      return H.mkQ(1, 'Ao comprar ' + q + ' canetas iguais, pagou-se ' + tot + ' euros no total. Quanto custa, em média, cada caneta?',
        p + ' $', [(p + 1) + ' $', (tot - q) + ' $', (p - 1) + ' $'],
        tot + ' ÷ ' + q + ' = ' + p + ' euros.', { mode: 'fill' });
    },
    function () { // T10 連減幾次剛好減完變 0
      var d = H.ri(4, 9), q = H.ri(4, 8), n = d * q;
      return H.mkQ(1, 'Partindo de ' + n + ' , subtraindo sucessivamente ' + d + ', quantas vezes é preciso subtrair até chegar exatamente a 0?',
        q + ' vezes', [d + ' vezes', (q + 1) + ' vezes', (n - d) + ' vezes'],
        'A divisão é uma forma abreviada de subtração sucessiva: ' + n + ' ÷ ' + d + ' = ' + q + ' vezes.', { mode: 'fill' });
    },
    function () { // T11 求倍數（甲是乙的幾倍）
      var b = H.ri(3, 8), k = H.ri(3, 8), a = b * k;
      return H.mkQ(1, 'Num cesto há ' + a + ' laranjas e ' + b + ' maçãs; o número de laranjas é quantas vezes o de maçãs?',
        k + ' vezes', [(a - b) + ' vezes', (k + 1) + ' vezes', b + ' vezes'],
        a + ' ÷ ' + b + ' = ' + k + ' vezes.', { mode: 'fill' });
    },
    function () { // T12 每星期 7 天求幾星期
      var w = H.ri(3, 9), days = w * 7;
      return H.mkQ(1, days + ' dias equivalem a quantas semanas?',
        w + ' semanas', [(w + 1) + ' semanas', (days - 7) + ' semanas', (w - 1) + ' semanas'],
        days + ' ÷ 7 = ' + w + ' semanas.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 未知被除數（□ ÷ a ＝ b）
      var a = H.ri(4, 9), b = H.ri(4, 9), x = a * b;
      return H.mkQ(2, 'Complete: □ ÷ ' + a + ' = ' + b + '. Que número deve estar no quadrado □? (Atenção: não use a divisão!)',
        String(x), [String(a + b), String(Math.abs(a - b) || 2), String(x + a)],
        'Dividendo = Divisor × Quociente = ' + a + ' × ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Para encontrar o dividendo, deve-se usar a multiplicação' });
    },
    function () { // T14 [陷阱] 未知除數（a ÷ □ ＝ b）
      var x = H.ri(3, 9), b = H.ri(4, 9), a = x * b;
      return H.mkQ(2, 'Completa: ' + a + ' ÷ □ = ' + b + ', que número deve ficar no quadrado □?',
        String(x), [String(a - b), String(x + 1), String(b)],
        'Divisor = Dividendo ÷ Quociente = ' + a + ' ÷ ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Erro ao usar subtração ou multiplicação para encontrar o divisor desconhecido' });
    },
    function () { // T15 [陷阱] 隱藏人數「主角和 N 位朋友平分」！（漏計主角 1 人！）
      var name = H.pick(H.NAMES), friends = H.ri(3, 6), people = friends + 1, each = H.ri(4, 9), tot = people * each;
      return H.mkQ(2, name + ' e ' + friends + ' amigos dividem igualmente ' + tot + ' autocolantes. Quantos autocolantes recebe cada pessoa?',
        each + ' autocolantes', [Math.round(tot / friends) + ' autocolantes', (each + 1) + ' autocolantes', (tot - friends) + ' autocolantes'],
        'No total há ' + name + ' (1 pessoa) + ' + friends + ' amigos = ' + people + ' pessoas! Cada pessoa recebe ' + tot + ' ÷ ' + people + ' = ' + each + ' autocolantes.',
        { mode: 'fill', trap: 'O protagonista e N amigos dividem igualmente (o divisor é N + 1)' });
    },
    function () { // T16 [陷阱] 逆向倍數（甲是乙的 k 倍，知甲求乙）
      var k = H.ri(3, 8), b = H.ri(4, 9), a = k * b;
      return H.mkQ(2, 'Há ' + a + ' livros de histórias, e a quantidade de livros de histórias é ' + k + ' vezes a de livros de banda desenhada. Quantos livros de banda desenhada há?',
        b + ' livros', [(a - k) + ' livros', (a + k) + ' livros', (b + 1) + ' livros'],
        'Há mais livros de histórias e menos de banda desenhada; para calcular os de banda desenhada, usa-se a divisão: ' + a + ' ÷ ' + k + ' = ' + b + ' livros (não multiplique só porque vê "vezes"!).',
        { mode: 'fill', trap: 'Erro ao multiplicar em problemas inversos de múltiplos' });
    },
    function () { // T17 [陷阱] 0 不能作除數概念
      return H.mkQ(2, 'Qual das seguintes expressões tem significado e dá resultado igual a 0?',
        '0 ÷ 6', ['6 ÷ 0', '6 ÷ 6', '6 − 0'],
        'O 0 pode ser dividendo (0 ÷ 6 = 0), mas o 0 nunca pode ser divisor (6 ÷ 0 não faz sentido)!',
        { mode: 'mc', trap: 'O 0 não pode ser divisor' });
    },
    function () { // T18 [陷阱] 繩子對摺兩次變成 4 等份！
      var len = H.pick([20, 24, 28, 32, 36]), ans = len / 4;
      return H.mkQ(2, 'Uma fita com ' + len + ' centímetros de comprimento é dobrada ao meio uma vez e depois outra vez (duas dobras ao todo). Depois de cortada, quantos centímetros mede cada pedaço?',
        ans + ' centímetros', [(len / 2) + ' centímetros', (len - 2) + ' centímetros', (ans + 2) + ' centímetros'],
        'Dobrar 1 vez dá 2 pedaços, dobrar 2 vezes dá 2 × 2 = 4 pedaços! Cada pedaço mede ' + len + ' ÷ 4 = ' + ans + ' centímetros (não se divide por 2!).',
        { mode: 'fill', trap: 'Dobrar duas vezes dá 4 pedaços e não 2' });
    },
    function () { // T19 [高階] 先加總再平分（列式應用題）
      var d = H.ri(4, 7), each = H.ri(5, 9), tot = d * each;
      var a = H.ri(10, tot - 10), b = tot - a;
      return H.mkQ(3, '(Problema) A professora tem ' + a + ' maçãs vermelhas e ' + b + ' maçãs verdes. Se distribuir todas as maçãs igualmente por ' + d + ' pratos, quantas maçãs ficam em cada prato?',
        each + ' maçãs', [tot + ' maçãs', (each + 1) + ' maçãs', (each - 1) + ' maçãs'],
        'Total = ' + a + ' + ' + b + ' = ' + tot + ' maçãs; por prato = ' + tot + ' ÷ ' + d + ' = ' + each + ' maçãs.',
        { mode: 'word', trap: 'Problema em dois passos: primeiro somar tudo e depois dividir igualmente' });
    },
    function () { // T20 [高階] 剪繩子刀數 vs 段數（剪 3 刀變 4 段！）
      var cuts = 3, segs = cuts + 1, each = H.ri(4, 9), tot = segs * each;
      return H.mkQ(3, '(Desafio) Uma tábua de madeira com ' + tot + ' centímetros de comprimento é serrada uniformemente com " ' + cuts + ' cortes". Quantos centímetros mede cada pequeno pedaço? (Atenção: com ' + cuts + ' cortes, quantos pedaços se obtêm?)',
        each + ' centímetros', [Math.round(tot / cuts) + ' centímetros', (each + 1) + ' centímetros', (tot - cuts) + ' centímetros'],
        'Com ' + cuts + ' cortes, obtêm-se ' + cuts + ' + 1 = ' + segs + ' pedaços! Cada pedaço mede ' + tot + ' ÷ ' + segs + ' = ' + each + ' centímetros (não divida diretamente por ' + cuts + '!)。',
        { mode: 'word', trap: 'Número de pedaços = número de cortes + 1' });
    }
  ];

  // =========================================================================
  // 06. MATH-P2-06-DIV2：有餘數的除法（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-06-DIV2'] = [
    function () { // T01 基本有餘數除法
      var d = H.ri(4, 9), q = H.ri(3, 8), r = H.ri(1, d - 1), n = d * q + r;
      return H.mkQ(1, 'Calcula: ' + n + ' ÷ ' + d + ' = (escreva o quociente e o resto)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), (q + 1) + ' … ' + r, q + ' … ' + (r === 1 ? 2 : r - 1)],
        d + ' × ' + q + ' = ' + (d * q) + ', resto ' + n + ' − ' + (d * q) + ' = ' + r + '(' + r + ' ＜ ' + d + ')。', { mode: 'fill' });
    },
    function () { // T02 餘數必小於除數（求最大餘數）
      var d = H.ri(4, 9);
      return H.mkQ(1, 'Na divisão com resto "□ ÷ ' + d + ' = 6 ... ★", qual é o maior valor possível para o resto ★?',
        String(d - 1), [String(d), String(d + 1), '1'],
        'O resto tem de ser menor do que o divisor, logo o resto máximo = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T03 辨別哪道有餘數除法算錯了（餘數大於或等於除數！）
      var d = 6;
      return H.mkQ(1, 'Qual das seguintes divisões com resto está [ERRADA]?',
        '31 ÷ 6 = 4 … 7', ['31 ÷ 6 = 5 … 1', '29 ÷ 6 = 4 … 5', '25 ÷ 6 = 4 … 1'],
        'Em 31 ÷ 6 = 4 ... 7, o resto 7 é maior do que o divisor 6, o que significa que o quociente é demasiado pequeno (deveria ser 5 com resto 1)!', { mode: 'mc' });
    },
    function () { // T04 均分問餘下幾個
      var d = H.ri(4, 8), q = H.ri(4, 8), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Decomponha ' + n + ' berlindes divididos igualmente por ' + d + ' crianças: depois de cada uma receber ' + q + ' berlindes, quantos berlindes sobram?',
        r + ' pontos', [q + ' pontos', (d - r) + ' pontos', (r + 1) + ' pontos'],
        n + ' ÷ ' + d + ' = ' + q + ' … ' + r + ', sobrando ' + r + ' pontos.', { mode: 'fill' });
    },
    function () { // T05 裝袋問可裝滿幾袋、餘幾個
      var per = H.ri(5, 9), q = H.ri(4, 8), r = H.ri(1, per - 1), n = per * q + r;
      return H.mkQ(1, 'Há ' + n + ' laranjas. Se colocarmos ' + per + ' em cada saco, quantos sacos completos podemos encher no máximo e quantas laranjas sobram?',
        q + ' sacos, resto ' + r + ' maçãs', [r + ' sacos, resto ' + q + ' maçãs', (q + 1) + ' sacos, resto 0', (q - 1) + ' sacos, resto ' + (r + per) + ' maçãs'],
        n + ' ÷ ' + per + ' = ' + q + ' (sacos) ... ' + r + ' (unidades).', { mode: 'mc' });
    },
    function () { // T06 驗算求被除數（除數 × 商 ＋ 餘數）
      var d = H.ri(4, 9), q = H.ri(4, 8), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Um número é dividido por ' + d + ', e o quociente é ' + q + ', o resto é ' + r + '. Qual é este número?',
        String(n), [String(d * q), String(d * q - r), String(d * (q + 1))],
        'Dividendo = ' + d + ' × ' + q + ' + ' + r + ' = ' + (d * q) + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T07 一星期 7 天換算幾星期餘幾天
      var w = H.ri(3, 6), r = H.ri(2, 6), days = w * 7 + r;
      return H.mkQ(1, days + ' dias equivalem a quantas semanas e quantos dias?',
        w + ' semanas e ' + r + ' dias', [(w + 1) + ' semanas e ' + r + ' dias', r + ' semanas e ' + w + ' dias', w + ' semanas e ' + (7 - r) + ' dias'],
        days + ' ÷ 7 = ' + w + ' … ' + r + '。', { mode: 'mc' });
    },
    function () { // T08 判斷哪個數除以某數沒有餘數
      var d = H.pick([6, 7, 8, 9]), good = d * H.ri(4, 8);
      return H.mkQ(1, 'Qual dos seguintes números, ao ser dividido por ' + d + ' , "não deixa resto"?',
        String(good), [String(good + 1), String(good + 3), String(good - 2)],
        good + ' ÷ ' + d + ' = ' + (good / d) + ', divisão exata sem resto.', { mode: 'mc' });
    },
    function () { // T09 除數的最小值（已知餘數是 r，除數最少是 r ＋ 1）
      var r = H.ri(4, 7);
      return H.mkQ(1, 'Em "□ ÷ ▲ = 5 ... ' + r + '", qual é o [menor] valor possível para o divisor ▲?',
        String(r + 1), [String(r), String(r - 1), '1'],
        'O divisor tem de ser maior do que o resto ' + r + ', logo o divisor mínimo é ' + r + ' + 1 = ' + (r + 1) + '!', { mode: 'fill' });
    },
    function () { // T10 雙數與單數除以 2 的餘數
      var odd = H.ri(11, 39) * 2 + 1;
      return H.mkQ(1, 'Ao dividir qualquer "número ímpar" (por exemplo, ' + odd + ') por 2, qual é sempre o resto?',
        '1', ['0', '2', '3'],
        'Os números pares divididos por 2 dão resto 0; os números ímpares divididos por 2 dão sempre resto 1.', { mode: 'mc' });
    },
    function () { // T11 括號最大填幾（□ × d ＜ n）
      var d = H.ri(5, 9), q = H.ri(4, 8), n = d * q + H.ri(1, d - 1);
      return H.mkQ(1, 'Qual é o maior número inteiro que pode colocar no quadrado □ para que "□ × ' + d + ' ＜ ' + n + '" seja verdadeiro?',
        String(q), [String(q + 1), String(q - 1), String(d)],
        q + ' × ' + d + ' = ' + (d * q) + ' ＜ ' + n + ', enquanto ' + (q + 1) + ' × ' + d + ' = ' + (d * (q + 1)) + ' ＞ ' + n + ', logo o maior valor é ' + q + '。', { mode: 'fill' });
    },
    function () { // T12 買貼紙最多買幾張、餘幾元
      var p = H.ri(6, 9), q = H.ri(4, 7), r = H.ri(2, p - 1), money = p * q + r;
      return H.mkQ(1, 'Cada autocolante custa ' + p + ' euros. A Sofia tem ' + money + ' euros. Quantos autocolantes pode comprar no máximo e quantos euros sobram?',
        q + ' autocolantes, resto ' + r + ' $', [(q + 1) + ' autocolantes, resto 0 euros', r + ' autocolantes, resto ' + q + ' $', q + ' autocolantes, resto ' + (p - r) + ' $'],
        money + ' ÷ ' + p + ' = ' + q + ' (autocolantes) ... ' + r + ' (euros).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 進一法（「最少需要」多少架車／張枱！）
      var cap = H.ri(4, 7), full = H.ri(4, 8), r = H.ri(1, cap - 1), people = cap * full + r;
      return H.mkQ(2, 'Há ' + people + ' crianças vão de táxi ao parque; cada táxi leva no máximo ' + cap + ' pessoas. Quantos táxis são necessários no mínimo?',
        (full + 1) + ' táxis', [full + ' táxis', (full + 2) + ' táxis', r + ' táxis'],
        people + ' ÷ ' + cap + ' = ' + full + ' (táxis) ... ' + r + ' (pessoas); as restantes ' + r + ' pessoas ainda precisam de mais 1 táxi (arredondamento por excesso), logo são necessários no mínimo ' + (full + 1) + ' táxis!',
        { mode: 'fill', trap: 'Arredondamento por excesso com resto (mínimo necessário)' });
    },
    function () { // T14 [陷阱] 去尾法（「最多可買／可紮」）
      var need = H.ri(5, 8), q = H.ri(4, 8), r = H.ri(2, need - 1), tot = need * q + r;
      return H.mkQ(2, 'Com cada ' + need + ' flores faz-se um ramo. A florista tem ' + tot + ' flores; quantos ramos completos pode fazer no máximo?',
        q + ' ramos', [(q + 1) + ' ramos', r + ' ramos', (q - 1) + ' ramos'],
        tot + ' ÷ ' + need + ' = ' + q + ' (ramos) ... ' + r + ' (flores); as restantes ' + r + ' flores não chegam para fazer 1 ramo (truncamento), logo faz no máximo ' + q + ' ramos!',
        { mode: 'fill', trap: 'Descartar o resto / truncamento (máximo possível)' });
    },
    function () { // T15 [陷阱] 最少加多少個才剛好分完沒有餘數（除數 － 餘數！）
      var d = H.ri(5, 8), q = H.ri(4, 7), r = H.ri(1, d - 2), tot = d * q + r, add = d - r;
      return H.mkQ(2, 'A professora tem ' + tot + ' doces e quer dividi-los igualmente por ' + d + ' alunos sem que sobre nenhum. Quantos rebuçados tem a professora de «comprar a mais», no mínimo?',
        add + ' pontos', [r + ' pontos', d + ' pontos', (add + d) + ' pontos'],
        tot + ' ÷ ' + d + ' = ' + q + ' … ' + r + '; já há um resto de ' + r + ' rebuçados; comprando mais ' + d + ' − ' + r + ' = ' + add + ' rebuçados fica exato para distribuir mais uma ronda!',
        { mode: 'fill', trap: 'Completar o resto (divisor menos resto)' });
    },
    function () { // T16 [陷阱] 最少拿走多少個才剛好分完（等於餘數 r！）
      var d = H.ri(5, 9), q = H.ri(4, 8), r = H.ri(2, d - 1), tot = d * q + r;
      return H.mkQ(2, 'Há ' + tot + ' bolachas, embaladas a ' + d + ' por pacote. Quantas bolachas é preciso «tirar», no mínimo, para que as restantes encham exatamente pacotes inteiros?',
        r + ' bolachas', [(d - r) + ' bolachas', q + ' bolachas', d + ' bolachas'],
        tot + ' ÷ ' + d + ' = ' + q + ' … ' + r + '; tirando o resto a mais de ' + r + ' bolachas, a divisão fica exata!',
        { mode: 'fill', trap: 'Distinguir tirar (resto) de acrescentar (divisor menos resto)' });
    },
    function () { // T17 [陷阱] 同時求「最大被除數」（餘數取 d－1！）
      var d = H.ri(5, 8), q = H.ri(4, 7), maxR = d - 1, maxN = d * q + maxR;
      return H.mkQ(2, 'Em «□ ÷ ' + d + ' = ' + q + ' … ★», qual é o 【maior】 valor possível para o dividendo □?',
        String(maxN), [String(d * q), String(d * q + 1), String(d * q + d)],
        'Para o dividendo ser o maior possível, o resto tem de tomar o valor máximo (' + d + ' − 1) = ' + maxR + ': □ = ' + d + ' × ' + q + ' + ' + maxR + ' = ' + maxN + '!',
        { mode: 'fill', trap: 'O dividendo máximo exige o resto máximo d - 1' });
    },
    function () { // T18 [陷阱] 週期規律彩旗（紅、黃、藍、綠 4 色循環，第 N 面是甚麼色！）
      var colors = ['Vermelho', 'Amarelo', 'Azul', 'Verde'];
      var n = H.pick([17, 18, 19, 22, 23, 25, 26]);
      var r = n % 4;
      var ans = colors[r === 0 ? 3 : r - 1];
      return H.mkQ(2, 'As bandeirinhas do salão repetem-se pela ordem de 4 cores «Vermelho, Amarelo, Azul, Verde, Vermelho, Amarelo, Azul, Verde…». De que cor é a ' + n + ' .ª bandeirinha?',
        ans, colors.filter(function (c) { return c !== ans; }),
        'Cada grupo tem 4 bandeirinhas: ' + n + ' ÷ 4 = ' + Math.floor(n / 4) + ' grupos e resto ' + r + ' ; resto ' + r + ' corresponde à ' + (r || 4) + ' .ª cor de cada grupo — ' + ans + '!',
        { mode: 'mc', trap: 'Usar o resto para encontrar a posição num problema periódico' });
    },
    function () { // T19 [高階] 週期剛好整除（餘數為 0 代表該組最後一個！）
      var colors = ['Conta vermelha', 'Conta amarela', 'Conta azul', 'Conta branca', 'Conta verde'];
      var n = H.pick([20, 25, 30, 35]);
      return H.mkQ(3, '(Desafio) Uma pulseira é feita repetindo grupos de 5 contas «Vermelha, Amarela, Azul, Branca, Verde». De que cor é a ' + n + ' .ª conta? (Atenção quando não há resto!)',
        'Conta verde', ['Conta vermelha', 'Conta amarela', 'Conta branca'],
        n + ' ÷ 5 = ' + (n / 5) + ' grupos sem resto, o que significa que esta é exatamente a ' + (n / 5) + ' .ª e 【última conta】 do grupo — conta verde (não responder por engano a 1.ª conta vermelha!).',
        { mode: 'mc', trap: 'Divisão exata no ciclo (resto 0) corresponde ao último elemento do grupo' });
    },
    function () { // T20 [高階] 兩步除法進一法（先算總人數再租船，列式應用題）
      var boys = H.ri(14, 19), girls = H.ri(13, 18), tot = boys + girls, cap = 6;
      if (tot % cap === 0) girls += 1;
      tot = boys + girls;
      var boats = Math.ceil(tot / cap);
      return H.mkQ(3, '(Problema com expressão) A turma 2A tem ' + boys + ' rapazes e ' + girls + ' raparigas que vão andar de barco; cada barco leva no máximo ' + cap + ' pessoas. Quantos barcos precisa a turma de alugar, no mínimo?',
        boats + ' barcos', [Math.floor(tot / cap) + ' barcos', (boats + 1) + ' barcos', (tot % cap) + ' barcos'],
        'Total de pessoas = ' + boys + ' + ' + girls + ' = ' + tot + ' pessoas; ' + tot + ' ÷ ' + cap + ' = ' + Math.floor(tot / cap) + ' (barcos) … ' + (tot % cap) + ' (pessoas); arredondando por excesso, são precisos no mínimo ' + boats + ' barcos.',
        { mode: 'word', trap: 'Somar primeiro o total de pessoas e depois arredondar por excesso para alugar os barcos' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['pt'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 07. MATH-P2-07-NUM4D：四位數的認識（20 種題型，附 4 柱算柱 SVG！）
  // =========================================================================
  B.P2['MATH-P2-07-NUM4D'] = [
    function () { // T01 看四柱算柱寫四位數（附 SVG）
      var d = [H.ri(1, 6), H.ri(0, 5), H.ri(1, 6), H.ri(0, 6)];
      var num = d[0] * 1000 + d[1] * 100 + d[2] * 10 + d[3];
      return H.mkQ(1, 'Observa as contas nas hastes do ábaco da figura e escreve o número de quatro algarismos que representa:',
        String(num), [String(num + 100), String(num - 10), String(d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0])],
        'Milhares ' + d[0] + ', centenas ' + d[1] + ', dezenas ' + d[2] + ', unidades ' + d[3] + ', escreve-se ' + num + '。',
        { mode: 'fill', svg: H.SVG2.abacus(d, ['mil', 'centena', 'D', 'U']) });
    },
    function () { // T02 中間有一個零的讀法
      var pack = H.pick([
        ['3 045', 'três mil e quarenta e cinco', 'três mil quarenta e cinco', 'três mil e quatro cinco', 'trezentos e quarenta e cinco'],
        ['5 208', 'cinco mil duzentos e oito', 'cinco mil duzentos oito', 'cinco mil e duzentos e oito', 'cinco mil duzentos e oitenta'],
        ['7 060', 'sete mil e sessenta', 'sete mil sessenta', 'sete mil e seis', 'sete mil e seiscentos']
      ]);
      return H.mkQ(1, 'Ao ler o número de quatro algarismos « ' + pack[0] + '" por extenso:',
        pack[1], [pack[2], pack[3], pack[4]],
        'O 0 no meio deve ser lido como «zero» e o 0 no final não se lê; lê-se « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中間連續兩個零（只讀一個「零」！）
      var pack = H.pick([
        ['4 006', 'quatro mil e seis', 'quatro mil zero zero seis', 'quatro mil e sessenta', 'quatro mil e seiscentos'],
        ['6 009', 'seis mil e nove', 'seis mil zero zero nove', 'seis mil e noventa', 'seiscentos e nove'],
        ['8 003', 'oito mil e três', 'oito mil zero zero três', 'oito mil e trinta', 'oito mil e trezentos']
      ]);
      return H.mkQ(1, 'Ao ler o número de quatro algarismos « ' + pack[0] + '" por extenso:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Dois zeros seguidos no meio leem-se apenas como um «zero»; lê-se « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T04 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['dois mil e cinquenta', '2 050', '2 500', '2 005', '250'],
        ['cinco mil trezentos e quatro', '5 304', '5 340', '5 034', '534'],
        ['nove mil e oito', '9 008', '9 080', '9 800', '908']
      ]);
      return H.mkQ(1, 'Escreva "' + pack[0] + ' » em algarismos árabes:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Alinhando as ordens dos milhares, centenas, dezenas e unidades e completando com 0, obtém-se ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T05 指出千位數字
      var a = H.ri(2, 9), b = (a % 9) + 1;
      var num = a * 1000 + b * 100 + 35;
      return H.mkQ(1, 'Entre os quatro números "' + num + '", qual é o valor representado pelo algarismo "' + a + ' » ocupa que ordem?',
        'Milhares', ['Centenas', 'Dezenas', 'Dezenas de milhar'],
        'A 4.ª ordem a contar da direita é a dos milhares; ' + a + ' representa ' + (a * 1000) + '。', { mode: 'fill' });
    },
    function () { // T06 指出百位數字的數值
      var a = H.ri(2, 8), b = (a % 8) + 1;
      var num = a * 1000 + b * 100 + 42;
      return H.mkQ(1, 'Entre os quatro números "' + num + '", qual é o valor representado pelo algarismo "' + b + ' » representa que valor?',
        String(b * 100), [String(b), String(b * 10), String(b * 1000)],
        b + ' está nas centenas, representando ' + (b * 100) + '。', { mode: 'fill' });
    },
    function () { // T07 展開式合成四位數
      var th = H.ri(2, 8), t = H.ri(2, 9), u = H.ri(1, 9), ans = th * 1000 + t * 10 + u;
      return H.mkQ(1, 'Calcula: ' + (th * 1000) + ' + ' + (t * 10) + ' + ' + u + ' =',
        String(ans), [String(th * 1000 + t * 100 + u), String(th * 100 + t * 10 + u), String(ans + 100)],
        'Não há algarismo nas centenas, pelo que se completa com 0, obtendo ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 四位數大小比較
      var th = H.ri(3, 8), a = th * 1000 + 890, b = th * 1000 + 901;
      return H.mkQ(1, 'Compara "' + a + '" e "' + b + ' », qual é maior?',
        String(b), [String(a), 'São iguais', 'Não é possível comparar'],
        'Os milhares são iguais e nas centenas 9 > 8, logo ' + b + ' é maior.', { mode: 'mc' });
    },
    function () { // T09 每 500 一數
      var start = H.pick([1500, 2000, 3500, 4000]);
      return H.mkQ(1, 'Conta seguindo a regularidade em ordem crescente: ' + start + ', ' + (start + 500) + ', ' + (start + 1000) + ', □. Que número deve estar em □?',
        String(start + 1500), [String(start + 1050), String(start + 2000), String(start + 1100)],
        'Somar 500 de cada vez: ' + (start + 1000) + ' + 500 = ' + (start + 1500) + '。', { mode: 'fill' });
    },
    function () { // T10 1000 等於多少個 100／200／500
      var unit = H.pick([100, 200, 250, 500]), cnt = 1000 / unit;
      return H.mkQ(1, 'Quantos « ' + unit + ' » juntos perfazem exatamente 1 000?',
        cnt + ' maçãs', [(cnt * 2) + ' maçãs', (cnt + 1) + ' maçãs', (cnt === 10 ? 100 : 10) + ' maçãs'],
        unit + ' × ' + cnt + ' = 1 000。', { mode: 'fill' });
    },
    function () { // T11 最大四位數與最小四位數
      return H.mkQ(1, 'Quanto é o «menor número de quatro algarismos» maior do que o «maior número de três algarismos»?',
        '1', ['10', '100', '1 000'],
        '1 000 − 999 = 1。', { mode: 'fill' });
    },
    function () { // T12 由幾個一千和幾個十組成
      var th = H.ri(3, 8), t = H.ri(2, 9), ans = th * 1000 + t * 10;
      return H.mkQ(1, 'é formado por ' + th + ' milhares e ' + t + ' dezenas?',
        String(ans), [String(th * 1000 + t * 100), String(th * 1000 + t), String(th * 100 + t * 10)],
        (th * 1000) + ' + ' + (t * 10) + ' = ' + ans + ' (completar com 0 nas centenas e nas unidades).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 哪個四位數「一個零都不用讀」？
      return H.mkQ(2, 'Qual dos seguintes números de quatro algarismos, ao ser lido em numeração chinesa, 【não precisa de ler nenhum «zero»】?',
        '3 400', ['3 040', '3 404', '3 004'],
        'Em 3 400 ambos os 0 estão no final e não se leem (lê-se «três mil e quatrocentos»); os restantes três números têm 0 no meio e precisam de ler «zero»!',
        { mode: 'mc', trap: 'Zeros no final não se leem; zeros no meio leem-se' });
    },
    function () { // T14 [陷阱] 數字卡含 0 組最小四位數（0 不可放千位！）
      return H.mkQ(2, 'Usando cada um dos cartões «0, 3, 6, 8» uma única vez, qual é o 【menor número de quatro algarismos】 que se pode formar?',
        '3 068', ['0 368', '3 608', '3 680'],
        'Não se pode pôr 0 nos milhares; coloca-se primeiro o menor algarismo diferente de zero, 3, logo o 0 nas centenas e os restantes por ordem crescente: 3 068!',
        { mode: 'fill', trap: 'Ao formar o menor número de 4 algarismos, os milhares não podem ser 0' });
    },
    function () { // T15 [陷阱] 數字卡組最大四位雙數
      return H.mkQ(2, 'Usando cada um dos cartões «1, 4, 7, 9» uma única vez, qual é o 【maior número par de quatro algarismos】 que se pode formar?',
        '9 714', ['9 741', '9 471', '7 914'],
        'Um número par tem de terminar no algarismo par 4; os restantes 9, 7 e 1 colocam-se por ordem decrescente nas ordens maiores, obtendo 9 714 (9 741 é ímpar!).',
        { mode: 'fill', trap: 'Para o maior número par é preciso fixar um algarismo par nas unidades' });
    },
    function () { // T16 [陷阱] 跨千位倒數（如 5002 倒數 4 個數 ＝ 4998！）
      var th = H.ri(3, 8), start = th * 1000 + 2, ans = start - 4;
      return H.mkQ(2, 'Começando em « ' + start + ' », contando 4 vezes para trás de 1 em 1, a que número se chega?',
        String(ans), [String((th - 1) * 1000 + 989), String(th * 1000 - 2 + 100), String(start + 4)],
        start + ' → ' + (start - 1) + ' → ' + (th * 1000) + ' → ' + (th * 1000 - 1) + ' → ' + ans + '。',
        { mode: 'fill', trap: 'Contagem decrescente passando pelos milhares com empréstimos sucessivos' });
    },
    function () { // T17 [陷阱] 四位數排序（由小至大，全對才給分）
      return H.mkQ(2, 'Ordena «4 080, 4 008, 4 800, 4 088» do 【menor para o maior】 (só pontua se estiver tudo certo):',
        '4 008 ＜ 4 080 ＜ 4 088 ＜ 4 800',
        ['4 080 ＜ 4 008 ＜ 4 088 ＜ 4 800', '4 008 ＜ 4 088 ＜ 4 080 ＜ 4 800', '4 800 ＞ 4 088 ＞ 4 080 ＞ 4 008'],
        'Compara primeiro as centenas e depois as dezenas e as unidades: 4 008 < 4 080 < 4 088 < 4 800.',
        { mode: 'mc', trap: 'Ordenação de números de quatro algarismos com vários zeros' });
    },
    function () { // T18 [陷阱] 某數裏面共有多少個「100」（如 3 400 有 34 個 100！）
      var h = H.ri(23, 68), num = h * 100;
      return H.mkQ(2, 'Contando em relação a "' + num + ' » contém 【no total】 quantos grupos de «100»?',
        h + ' maçãs', [(h % 10) + ' maçãs', Math.floor(h / 10) + ' maçãs', (h * 10) + ' maçãs'],
        'Cada 1 000 tem 10 centenas (100), logo ' + num + ' contém ao todo ' + h + ' grupos de 100 (não olhes apenas para o algarismo das centenas!).',
        { mode: 'fill', trap: 'Olhar só para o algarismo das centenas esquecendo as centenas contidas nos milhares' });
    },
    function () { // T19 [高階] 算柱放 5 粒珠表示最大與最小四位數之差
      return H.mkQ(3, '(Desafio) Num ábaco de quatro hastes (milhares, centenas, dezenas e unidades), colocando todas as 【5 contas】, quais são respetivamente o «maior número de quatro algarismos» e o «menor número de quatro algarismos» que se podem representar?',
        'Maior 5 000, menor 1 004', ['Maior 5 000, menor 1 040', 'Maior 5 555, menor 1 004', 'Maior 4 100, menor 1 004'],
        'Pondo todas nos milhares obtém-se o maior, 5 000; deixando 1 conta nos milhares e pondo as restantes 4 nas unidades obtém-se o menor, 1 004!',
        { mode: 'mc', trap: 'Formar o maior e o menor número de 4 algarismos no ábaco com número fixo de contas' });
    },
    function () { // T20 [高階] 四張數字卡組最接近 6000 的數
      return H.mkQ(3, '(Desafio) Usando cada um dos cartões «1, 5, 8, 9» uma única vez, forma o número de quatro algarismos 【mais próximo de 6 000】. Qual é a resposta?',
        '5 981', ['5 891', '8 159', '5 918'],
        '5 981 difere apenas 19 de 6 000, sendo o mais próximo de 6 000 entre todas as combinações!',
        { mode: 'mc', trap: 'Para ficar mais próximo de 6000 deve usar-se 59XX o maior possível' });
    }
  ];

  // =========================================================================
  // 08. MATH-P2-08-METER：米（m）與厘米（cm）換算（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-08-METER'] = [
    function () { // T01 米化厘米（1 m ＝ 100 cm）
      var m = H.ri(2, 9);
      return H.mkQ(1, m + ' metros (m) são quantos centímetros (cm)?',
        (m * 100) + ' cm', [(m * 10) + ' cm', (m * 1000) + ' cm', m + ' cm'],
        '1 metro = 100 centímetros, logo ' + m + ' metros = ' + (m * 100) + ' cm。', { mode: 'fill' });
    },
    function () { // T02 厘米化米（整百）
      var m = H.ri(3, 9);
      return H.mkQ(1, (m * 100) + ' centímetros são quantos metros?',
        m + ' metros', [(m * 10) + ' metros', (m * 100) + ' metros', (m + 1) + ' metros'],
        'Cada 100 centímetros equivalem a 1 metro, logo ' + (m * 100) + ' centímetros = ' + m + ' metros.', { mode: 'fill' });
    },
    function () { // T03 複名數化厘米（X m Y cm）
      var m = H.ri(1, 5), cm = H.ri(15, 85), tot = m * 100 + cm;
      return H.mkQ(1, '"' + m + ' metros e ' + cm + ' centímetros» são quantos centímetros?',
        tot + ' centímetros', [(m * 10 + cm) + ' centímetros', (m + cm) + ' centímetros', (tot + 10) + ' centímetros'],
        m + ' metros = ' + (m * 100) + ' centímetros, mais ' + cm + ' centímetros = ' + tot + ' centímetros.', { mode: 'fill' });
    },
    function () { // T04 厘米化複名數（m 和 cm）
      var m = H.ri(2, 6), cm = H.ri(12, 88), tot = m * 100 + cm;
      return H.mkQ(1, tot + ' centímetros são quantos metros e quantos centímetros?',
        m + ' metros e ' + cm + ' centímetros', [cm + ' metros e ' + m + ' centímetros', (m * 10) + ' metros e ' + cm + ' centímetros', (m + 1) + ' metros e ' + cm + ' centímetros'],
        tot + ' cm = ' + (m * 100) + ' cm + ' + cm + ' cm = ' + m + ' metros e ' + cm + ' centímetros.', { mode: 'mc' });
    },
    function () { // T05 選擇合適長度單位（米或厘米）
      var pack = H.pick([
        ['O comprimento de um lápis (cerca de 16 unidades)', 'centímetro (cm)', 'metro (m)', 'grama (g)', 'litro (L)'],
        ['O comprimento do quadro da sala de aula (cerca de 4 unidades)', 'metro (m)', 'centímetro (cm)', 'quilograma (kg)', 'mililitro (mL)'],
        ['A altura de um autocarro de dois andares (cerca de 4 unidades)', 'metro (m)', 'centímetro (cm)', 'grama (g)', 'minuto'],
        ['A largura de um livro de histórias (cerca de 18 unidades)', 'centímetro (cm)', 'metro (m)', 'quilograma (kg)', 'horas']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' », qual é a unidade de comprimento mais adequada para preencher o espaço?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Para objetos mais curtos usam-se centímetros (cm); para quadro, autocarro, mastro e piscina usam-se metros (m).', { mode: 'mc' });
    },
    function () { // T06 半米等於多少厘米
      return H.mkQ(1, 'A quantos centímetros equivale «meio metro»?',
        '50 centímetros', ['5 centímetros', '500 centímetros', '10 centímetros'],
        '1 m = 100 cm; meio metro = 100 ÷ 2 = 50 cm.', { mode: 'fill' });
    },
    function () { // T07 兩段繩子相加（厘米進位成米）
      var a = H.pick([60, 70, 80]), b = H.pick([50, 60, 70]), tot = a + b;
      return H.mkQ(1, 'A corda vermelha mede ' + a + ' cm e a corda azul mede ' + b + ' cm. Qual é o comprimento total das duas cordas, em metros e centímetros?',
        '1 m ' + (tot - 100) + ' centímetros', ['1 m ' + tot + ' centímetros', '2 m ' + (tot - 100) + ' centímetros', (tot - 100) + ' centímetros'],
        a + ' + ' + b + ' = ' + tot + ' cm = 1 m ' + (tot - 100) + ' centímetros.', { mode: 'mc' });
    },
    function () { // T08 1 米減去若干厘米
      var cut = H.ri(25, 78), rem = 100 - cut;
      return H.mkQ(1, 'Uma fita tem 1 metro de comprimento. Cortando ' + cut + ' cm, quantos centímetros restam?',
        rem + ' centímetros', [(cut - 1) + ' centímetros', (rem + 10) + ' centímetros', (100 + cut) + ' centímetros'],
        '1 m = 100 cm; 100 - ' + cut + ' = ' + rem + ' centímetros.', { mode: 'fill' });
    },
    function () { // T09 身高比較（1 米 35 厘米 vs 128 厘米）
      var h1 = 135, h2 = 128, diff = h1 - h2;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' mede 1 m 35 cm de altura e ' + p[1] + ' mede 128 cm de altura. Quem é mais alto? Quantos centímetros mais alto?',
        p[0] + ' é mais alto por ' + diff + ' centímetros', [p[1] + ' é mais alto por ' + diff + ' centímetros', p[0] + ' é mais alto por 17 cm', 'Os dois têm a mesma altura'],
        '1 m 35 cm = 135 cm > 128 cm; diferença: 135 - 128 = ' + diff + ' centímetros.', { mode: 'mc' });
    },
    function () { // T10 量度工具配對（米尺／滾輪／軟尺）
      return H.mkQ(1, 'Para medir o comprimento da pista do pátio da escola, qual é o instrumento de medição mais prático?',
        'Roda de medição (ou fita métrica longa)', ['Régua curta de 15 cm', 'Esquadro', 'Balança'],
        'Distâncias maiores são mais adequadas para medir com uma roda de medição ou fita métrica longa.', { mode: 'mc' });
    },
    function () { // T11 連續相加達 2 米
      var a = H.pick([60, 75, 85]), b = H.pick([55, 65, 75]), need = 200 - a - b;
      return H.mkQ(1, 'A corda A mede ' + a + ' cm e a corda B mede ' + b + ' cm. Qual deve ser o comprimento, em cm, de uma corda C para que as três juntas tenham exatamente 2 m?',
        need + ' cm', [(100 - a > 0 ? 100 - a : need + 20) + ' cm', (a + b) + ' cm', (need + 100) + ' cm'],
        '2 m = 200 cm; 200 - ' + a + ' − ' + b + ' = ' + need + ' cm。', { mode: 'fill' });
    },
    function () { // T12 每步長 50 cm 走幾步是 3 米
      var m = H.pick([2, 3, 4]), steps = (m * 100) / 50;
      return H.mkQ(1, 'O Lucas dá passos de 50 cm cada. Quantos passos precisa de dar para percorrer exatamente ' + m + ' metros?',
        steps + ' passos', [m + ' passos', (steps * 2) + ' passos', (steps + 1) + ' passos'],
        m + ' metros = ' + (m * 100) + ' cm; ' + (m * 100) + ' ÷ 50 = ' + steps + ' passos.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 中間補零陷阱（2 米 5 厘米 ＝ 205 厘米，不是 25 厘米或 250 厘米！）
      var m = H.ri(2, 6), cm = H.ri(3, 9), tot = m * 100 + cm;
      return H.mkQ(2, '"' + m + ' metros e ' + cm + ' cm» equivale a quantos centímetros? (Atenção: não te esqueças do 0 nas dezenas!)',
        tot + ' centímetros', [(m * 10 + cm) + ' centímetros', (m * 100 + cm * 10) + ' centímetros', (m + cm) + ' centímetros'],
        m + ' metros = ' + (m * 100) + ' centímetros, mais ' + cm + ' centímetros = ' + tot + ' cm (e não ' + (m * 10 + cm) + ' ou ' + (m * 100 + cm * 10) + ' cm!).',
        { mode: 'fill', trap: 'Erro ao converter metros em centímetros: esquecer o 0 das dezenas' });
    },
    function () { // T14 [陷阱] 比較「3 米 8 厘米」與「380 厘米」！
      var m = H.ri(2, 5), cm = H.ri(4, 9);
      var v1 = m * 100 + cm, v2 = m * 100 + cm * 10;
      return H.mkQ(2, 'Compara "' + m + ' metros e ' + cm + ' cm» e « ' + v2 + ' cm», qual é o mais comprido?',
        v2 + ' cm é mais comprido', ['Ambos têm o mesmo comprimento', m + ' metros e ' + cm + ' cm é mais comprido', 'Não é possível comparar'],
        m + ' metros e ' + cm + ' centímetros = ' + v1 + ' cm < ' + v2 + ' centímetros!',
        { mode: 'mc', trap: 'Confundir X m Y cm com XY0 cm' });
    },
    function () { // T15 [陷阱] 混合單位排序（由短至長，全對才給分）
      return H.mkQ(2, 'Ordena «2 m 5 cm, 250 cm, 198 cm, 3 m» do [mais curto para o mais comprido] (só pontua se estiver tudo certo):',
        '198 cm < 2 m 5 cm < 250 cm < 3 m',
        ['198 cm < 250 cm < 2 m 5 cm < 3 m', '2 m 5 cm < 198 cm < 250 cm < 3 m', '3 m < 250 cm < 2 m 5 cm < 198 cm'],
        'Convertendo tudo para centímetros: 198 cm < 205 cm < 250 cm < 300 cm.',
        { mode: 'mc', trap: 'Ordenação mista de metros e centímetros' });
    },
    function () { // T16 [陷阱] 單位不統一減法（2 米 － 65 厘米）
      var m = H.ri(2, 4), cut = H.ri(45, 85), rem = m * 100 - cut;
      return H.mkQ(2, 'Uma peça de tecido mede ' + m + ' m. Cortaram-se ' + cut + ' cm para trabalhos manuais. Quantos «centímetros» sobraram?',
        rem + ' centímetros', [(cut - m) + ' centímetros', (rem + 100) + ' centímetros', (m * 10 - cut > 0 ? m * 10 - cut : rem - 100) + ' centímetros'],
        m + ' metros = ' + (m * 100) + ' cm; ' + (m * 100) + ' − ' + cut + ' = ' + rem + ' centímetros.',
        { mode: 'fill', trap: 'Subtração direta entre metros e centímetros sem conversão' });
    },
    function () { // T17 [陷阱] 逆向比較身高（「甲比乙矮 14 cm，知甲求乙」）
      var a = H.ri(115, 132), diff = H.ri(9, 16), b = a + diff;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' Altura ' + a + ' cm; comparado com ' + p[1] + ', é «mais baixo» por ' + diff + ' centímetros. ' + p[1] + ' tem quantos centímetros de altura?',
        b + ' centímetros', [(a - diff) + ' centímetros', (b + 10) + ' centímetros', (a + 100) + ' centímetros'],
        p[0] + ' é mais baixo, logo ' + p[1] + ' é mais alto; usa-se a adição: ' + a + ' + ' + diff + ' = ' + b + ' centímetros!',
        { mode: 'fill', trap: 'Comparação inversa: ver «mais baixo» e somar' });
    },
    function () { // T18 [陷阱] 50 厘米長紙條剪 3 次變 4 段？改用繩子對摺量度
      var half = H.ri(60, 85), full = half * 2;
      return H.mkQ(2, 'Depois de dobrar uma corda ao meio em duas partes iguais, o comprimento medido é ' + half + ' cm. Qual era o comprimento original desta corda, em metros e centímetros?',
        '1 m ' + (full - 100) + ' centímetros', [half + ' centímetros', '2 m ' + (full - 100) + ' centímetros', '1 m ' + half + ' centímetros'],
        'Comprimento original = ' + half + ' + ' + half + ' = ' + full + ' cm = 1 m ' + (full - 100) + ' centímetros.',
        { mode: 'mc', trap: 'Desdobrar para achar o comprimento original e converter em metros e centímetros' });
    },
    function () { // T19 [高階] 跳遠合共與 3 米比較（列式應用題）
      var j1 = 128, j2 = 135, tot = j1 + j2, rem = 300 - tot;
      return H.mkQ(3, '(Problema com cálculo) No primeiro salto, o Miguel saltou 1 m e 28 cm, e no segundo salto saltou 1 m e 35 cm. Quantos centímetros faltam para que os dois saltos juntos atinjam 3 m?',
        rem + ' centímetros', [tot + ' centímetros', (rem + 100) + ' centímetros', (300 - j1) + ' centímetros'],
        'Total dos dois saltos = 128 + 135 = 263 cm; para 300 cm faltam 300 - 263 = ' + rem + ' centímetros.',
        { mode: 'word', trap: 'Unificar medidas compostas em centímetros antes de subtrair' });
    },
    function () { // T20 [高階] 兩條木條重疊綁長求總長（扣重疊 15 cm）
      var a = 120, b = 110, ov = 15, ans = a + b - ov;
      return H.mkQ(3, '(Problema com cálculo) Atam-se duas canas de bambu, uma com 1 m e 20 cm e outra com 1 m e 10 cm, com uma sobreposição de 15 cm no meio. Qual é o comprimento total da cana depois de atada, em centímetros?',
        ans + ' centímetros', [(a + b) + ' centímetros', (a + b + ov) + ' centímetros', (a + b - 2 * ov) + ' centímetros'],
        '120 + 110 − 15 = ' + ans + ' cm (a parte sobreposta só se subtrai uma vez!).',
        { mode: 'word', trap: 'União com sobreposição: subtrair a sobreposição uma vez' });
    }
  ];

  // =========================================================================
  // 09. MATH-P2-09-TIME3：時、分與跨小時經過時間（20 種題型，附鐘面 SVG！）
  // =========================================================================
  B.P2['MATH-P2-09-TIME3'] = [
    function () { // T01 讀鐘面幾時幾分（5 分鐘刻度，附 SVG）
      var h = H.ri(2, 10), m = H.pick([10, 15, 20, 25, 35, 40, 45]);
      return H.mkQ(1, 'Observa o relógio na figura. Que horas são?',
        h + ' h ' + m + ' min', [(h + 1) + ' h ' + m + ' min', h + ' h ' + (m / 5) + ' min', Math.round(m / 5) + ' h ' + (h * 5) + ' min'],
        'O ponteiro pequeno (das horas) acabou de passar pelo ' + h + ', e o ponteiro grande (dos minutos) aponta para o número ' + (m / 5) + '(' + (m / 5) + ' × 5 = ' + m + ' min), portanto são ' + h + ' h ' + m + ' min.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T02 讀鐘面半點（X 時 30 分，附 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Observa o relógio na figura. Que horas são agora?',
        h + ' h 30 min', [h + ' h 6 min', (h + 1) + ' h 30 min', '6 h ' + (h * 5) + ' min'],
        'O ponteiro das horas está entre ' + h + ' e ' + (h === 12 ? 1 : h + 1) + ' exatamente a meio, e o ponteiro dos minutos aponta para o 6; são ' + h + ' h 30 min (' + h + ' horas e meia).',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 30) });
    },
    function () { // T03 1 小時 ＝ 60 分鐘
      var hrs = H.ri(2, 4);
      return H.mkQ(1, hrs + ' horas equivalem a quantos minutos?',
        (hrs * 60) + ' minutos', [(hrs * 100) + ' minutos', (hrs * 30) + ' minutos', (hrs + 60) + ' minutos'],
        '1 hora = 60 minutos, ' + hrs + ' × 60 = ' + (hrs * 60) + ' minutos.', { mode: 'fill' });
    },
    function () { // T04 幾時幾分化作分鐘（如 1 小時 25 分鐘）
      var m = H.ri(15, 45), tot = 60 + m;
      return H.mkQ(1, '«1 hora e ' + m + ' minutos» equivale a quantos minutos?',
        tot + ' minutos', [(100 + m) + ' minutos', (m + 1) + ' minutos', (tot + 10) + ' minutos'],
        '60 + ' + m + ' = ' + tot + ' minutos.', { mode: 'fill' });
    },
    function () { // T05 分鐘化小時和分鐘（如 85 分鐘）
      var m = H.ri(15, 45), tot = 60 + m;
      return H.mkQ(1, tot + ' minutos equivalem a quantas horas e quantos minutos?',
        '1 hora e ' + m + ' minutos', ['1 hora e ' + (tot - 100 > 0 ? tot - 100 : m + 10) + ' minutos', '2 horas e ' + m + ' minutos', '1 hora e ' + (60 - m) + ' minutos'],
        tot + ' − 60 = ' + m + ', logo é 1 hora e ' + m + ' minutos.', { mode: 'mc' });
    },
    function () { // T06 分針走一大格是 5 分鐘
      var g = H.ri(3, 9);
      return H.mkQ(1, 'O ponteiro dos minutos move-se no sentido dos ponteiros do relógio do número 12 até ao número ' + g + '. Quantos minutos se passaram ao todo?',
        (g * 5) + ' minutos', [g + ' minutos', (g * 10) + ' minutos', (g * 60) + ' minutos'],
        'Cada divisão grande do ponteiro dos minutos vale 5 minutos; ao percorrer ' + g + ' divisões grandes = ' + g + ' × 5 = ' + (g * 5) + ' minutos.', { mode: 'fill' });
    },
    function () { // T07 同小時內經過時間
      var h = H.ri(8, 11), m1 = 10, m2 = H.pick([35, 45, 50]);
      return H.mkQ(1, 'A aula de Chinês começa às ' + h + ' h ' + m1 + ' min e termina às ' + h + ' h ' + m2 + ' min. Quantos minutos dura esta aula?',
        (m2 - m1) + ' minutos', [(m2 + m1) + ' minutos', m2 + ' minutos', (m2 - m1 + 10) + ' minutos'],
        m2 + ' − ' + m1 + ' = ' + (m2 - m1) + ' minutos.', { mode: 'fill' });
    },
    function () { // T08 剛好過 1 小時（時針走 1 大格）
      var h = H.ri(2, 9), m = H.pick([15, 25, 40]);
      return H.mkQ(1, 'Agora são ' + h + ' h ' + m + ' min. Que horas serão daqui a 1 hora?',
        (h + 1) + ' h ' + m + ' min', [h + ' h ' + (m + 1) + ' min', (h + 2) + ' h ' + m + ' min', (h + 1) + ' h ' + (m + 10) + ' min'],
        'Passada 1 hora, o ponteiro das horas avança 1 divisão e os minutos mantêm-se iguais: ' + (h + 1) + ' h ' + m + ' min.', { mode: 'mc' });
    },
    function () { // T09 半小時＝30 分鐘，一刻鐘＝15 分鐘
      return H.mkQ(1, 'A quantos minutos equivalem «meia hora» e «uma hora», respetivamente?',
        '30 minutos e 60 minutos', ['50 minutos e 100 minutos', '15 minutos e 30 minutos', '20 minutos e 60 minutos'],
        '1 hora = 60 minutos; meia hora = 30 minutos.', { mode: 'mc' });
    },
    function () { // T10 推算結束時間（未跨整點）
      var h = H.ri(3, 8), m1 = 15, dur = H.pick([20, 30, 35]);
      return H.mkQ(1, 'O filme de animação começa às ' + h + ' h ' + m1 + ' min e dura ' + dur + ' minutos. A que horas termina?',
        h + ' h ' + (m1 + dur) + ' min', [(h + 1) + ' h ' + (m1 + dur) + ' min', h + ' h ' + dur + ' min', h + ' h ' + (m1 + dur - 10) + ' min'],
        m1 + ' + ' + dur + ' = ' + (m1 + dur) + ' min, portanto são ' + h + ' h ' + (m1 + dur) + ' min.', { mode: 'mc' });
    },
    function () { // T11 分針走一圈，時針走幾大格？
      return H.mkQ(1, 'Quando o ponteiro dos minutos dá «1 volta completa» no sentido dos ponteiros do relógio, quantas divisões grandes avança o ponteiro das horas?',
        '1 divisão grande (1 hora)', ['5 divisões grandes', '12 divisões grandes', '60 divisões grandes'],
        '1 volta do ponteiro dos minutos = 60 minutos = 1 hora; o ponteiro das horas move-se exatamente 1 divisão grande.', { mode: 'mc' });
    },
    function () { // T12 讀準 1 分鐘細刻度（如 3 時 17 分，附 SVG）
      var h = H.ri(2, 9), m = H.pick([12, 23, 38, 42]);
      return H.mkQ(1, 'Observa o relógio na figura. Qual das seguintes horas é a mais exata?',
        h + ' h ' + m + ' min', [(h + 1) + ' h ' + m + ' min', h + ' h ' + (m + 5) + ' min', h + ' h ' + (m - 5) + ' min'],
        'O ponteiro das horas acabou de passar pelo ' + h + ', e o ponteiro dos minutos passou dos ' + (Math.floor(m / 5) * 5) + ' min mais ' + (m % 5) + ' divisões pequenas, ou seja, ' + h + ' h ' + m + ' min.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T13 [陷阱] 快到整點鐘面！（如 3 時 55 分，時針很接近 4，易錯讀成 4 時 55 分！附 SVG）
      var h = H.ri(2, 9), m = 55;
      return H.mkQ(2, 'Observa o relógio na figura. Que horas são? (Armadilha muito frequente: atenção que o ponteiro pequeno ainda não chegou ao ' + (h + 1) + '!)',
        h + ' h 55 min', [(h + 1) + ' h 55 min', (h + 1) + ' h 11 min', h + ' h 11 min'],
        'O ponteiro dos minutos aponta para o 11 (55 min), quase na hora exata; embora o ponteiro pequeno esteja muito perto do ' + (h + 1) + ' , ainda não passou pelo ' + (h + 1) + ', por isso ainda são ' + h + ' h 55 min!',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m), trap: 'Aos 55 minutos, o ponteiro das horas fica perto do número seguinte e é fácil ler 1 hora a mais' });
    },
    function () { // T14 [陷阱] 跨小時經過時間（如 9:40 到 10:15 ＝ 35 分鐘！）
      var h = H.ri(8, 10), m1 = 40, m2 = 15;
      return H.mkQ(2, 'A hora da história começa às ' + h + ' h 40 min e termina às ' + (h + 1) + ' h 15 min. Quanto tempo dura, em minutos? (Atravessa a hora exata!)',
        '35 minutos', ['25 minutos', '55 minutos', '75 minutos'],
        'Contar por etapas até à hora exata: ' + h + ':40 → ' + (h + 1) + ':00 são 20 minutos; ' + (h + 1) + ':00 → ' + (h + 1) + ':15 são 15 minutos; no total, 20 + 15 = 35 minutos!',
        { mode: 'fill', trap: 'Ao calcular o tempo decorrido entre horas diferentes, não se pode subtrair diretamente os minutos' });
    },
    function () { // T15 [陷阱] 推算結束時間（跨過整點進位：60 分進 1 小時！）
      var h = H.ri(2, 8), m1 = 45, dur = 35; // 45+35 = 80 分 = 1 小時 20 分 -> (h+1) 時 20 分
      return H.mkQ(2, 'A aula de Artes começa às ' + h + ' h 45 min é a hora de início; com 35 minutos de aula, a que horas termina?',
        (h + 1) + ' h 20 min', [h + ' h 80 min', (h + 1) + ' h 10 min', (h + 1) + ' h 35 min'],
        '45 + 35 = 80 min = 1 hora e 20 min; somando às horas, dá ' + (h + 1) + ' h 20 min!',
        { mode: 'mc', trap: '60 minutos completam 1 hora (e não 100)' });
    },
    function () { // T16 [陷阱] 倒推開始時間（退位借 60 分鐘！）
      var h = H.ri(4, 10), m2 = 10, dur = 30; // (h-1) 時 40 分
      return H.mkQ(2, 'O autocarro chegou ao destino às ' + h + ' h 10 min, após uma viagem de 30 minutos. A que horas partiu o autocarro?',
        (h - 1) + ' h 40 min', [h + ' h 40 min', (h - 1) + ' h 20 min', (h - 1) + ' h 80 min'],
        '10 min não chega para subtrair 30 min; pede-se emprestada 1 hora (60 min): ' + (h - 1) + ' h 70 min - 30 min = ' + (h - 1) + ' h 40 min!',
        { mode: 'mc', trap: 'Recuar para achar a hora de início pedindo 60 min emprestados' });
    },
    function () { // T17 [陷阱] 鐘面快了／慢了幾分鐘求正確時間（附 SVG）
      var h = H.ri(3, 8), m = 25;
      return H.mkQ(2, 'O relógio de parede da imagem está «adiantado 10 minutos» em relação à hora certa. Que horas são na realidade?',
        h + ' h 15 min', [h + ' h 35 min', (h - 1) + ' h 15 min', h + ' h 25 min'],
        'O mostrador marca ' + h + ' h 25 min; como o relógio está «adiantado» 10 minutos, subtrai-se 10 minutos para obter a hora certa: ' + h + ' h 15 min (cuidado para não somar por engano!).',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m), trap: 'Relógio adiantado: subtrair para achar a hora certa' });
    },
    function () { // T18 [陷阱] 比較誰做功課用時較少（1 小時 10 分 vs 75 分鐘）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' estudou 1 hora e 10 minutos e ' + p[1] + ' estudou 75 minutos. Quem estudou mais tempo e quantos minutos a mais?',
        p[1] + ' estudou mais tempo, mais 5 minutos', [p[0] + ' estudou mais tempo, mais 35 minutos', p[1] + ' estudou mais tempo, mais 65 minutos', 'Os dois estudaram o mesmo tempo'],
        '1 hora e 10 min = 60 + 10 = 70 minutos < 75 minutos, logo ' + p[1] + ' estudou mais, 75 - 70 = 5 minutos a mais.',
        { mode: 'mc', trap: 'Confundir 1 hora e 10 min com 110 minutos' });
    },
    function () { // T19 [高階] 兩節課加小息總時間（應用題）
      return H.mkQ(3, '(Problema) A 1.ª aula começa às 8 h 30 min da manhã (35 minutos), depois há um intervalo de 15 minutos e segue-se a 2.ª aula (35 minutos). A que horas termina a 2.ª aula?',
        '9 h 55 min', ['9 h 40 min', '10 h 05 min', '9 h 15 min'],
        'Duração total = 35 + 15 + 35 = 85 minutos = 1 hora e 25 minutos; 8 h 30 min + 1 h 25 min = 9 h 55 min!',
        { mode: 'word', trap: 'Somar três intervalos de tempo convertendo minutos em horas' });
    },
    function () { // T20 [高階] 跨越多小時＋分鐘計算（8:45 到 11:20）
      return H.mkQ(3, '(Problema) Uma visita ao Museu da Ciência começou às 8 h 45 min da manhã e terminou às 11 h 20 min da manhã. Quanto tempo durou a visita?',
        '2 horas e 35 minutos', ['3 horas e 25 minutos', '2 horas e 25 minutos', '3 horas e 35 minutos'],
        '8:45 → 10:45 são 2 horas; 10:45 → 11:20 são 35 minutos; no total são 2 horas e 35 minutos!',
        { mode: 'word', trap: 'Passar por duas horas com empréstimo nos minutos' });
    }
  ];

  // =========================================================================
  // 10. MATH-P2-10-AMPM：上午（a.m.）、下午（p.m.）與一天 24 小時（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-10-AMPM'] = [
    function () { // T01 上午／下午英文縮寫對應
      return H.mkQ(1, 'Que períodos do dia representam as abreviaturas «a.m.» e «p.m.»?',
        'a.m. representa a manhã e p.m. representa a tarde/noite',
        ['a.m. representa a tarde e p.m. representa a manhã', 'Ambas representam a manhã', 'a.m. representa a noite e p.m. representa o meio-dia'],
        'De manhã (da meia-noite até antes do meio-dia) usa-se a.m.; à tarde/noite (do meio-dia até antes da meia-noite) usa-se p.m.', { mode: 'mc' });
    },
    function () { // T02 生活作息配對上午／下午（吃早餐）
      return H.mkQ(1, 'O Lucas toma o pequeno-almoço às 7 h 30 min da manhã todos os dias antes de ir para a escola. Como se deve escrever esta hora?',
        '7:30 a.m. (7 h 30 min da manhã)', ['7:30 p.m. (7 h 30 min da tarde)', '19:30 a.m.', '7 h 30 min da tarde'],
        'De manhã pertence ao período a.m.', { mode: 'mc' });
    },
    function () { // T03 生活作息配對上午／下午（吃晚飯）
      return H.mkQ(1, 'A família janta às 7 horas em ponto da noite. Como se escreve esta hora no formato de 12 horas?',
        '7:00 p.m. (7 horas da noite)', ['7:00 a.m. (7 horas da manhã)', '7 horas da manhã', '7:00 noon'],
        'Depois das 12 horas do meio-dia até antes da meia-noite é período p.m., logo 7 horas da noite escreve-se 7:00 p.m.', { mode: 'mc' });
    },
    function () { // T04 一天共有 24 小時（時針轉 2 圈）
      return H.mkQ(1, 'Quantas horas tem um dia inteiro e quantas voltas completas dá o ponteiro das horas no mostrador do relógio?',
        '24 horas, dá 2 voltas', ['12 horas, dá 1 volta', '24 horas, dá 1 volta', '60 horas, dá 2 voltas'],
        '12 horas da manhã + 12 horas da tarde/noite = 24 horas; o ponteiro das horas dá 2 voltas completas.', { mode: 'mc' });
    },
    function () { // T05 兩日共有多少小時
      var d = H.pick([2, 3]);
      return H.mkQ(1, d + ' dias têm quantas horas no total?',
        (d * 24) + ' horas', [(d * 12) + ' horas', (d * 60) + ' horas', (d + 24) + ' horas'],
        '1 dia = 24 horas, logo ' + d + ' dias = ' + d + ' × 24 = ' + (d * 24) + ' horas.', { mode: 'fill' });
    },
    function () { // T06 辨認一天之中最早的時刻
      return H.mkQ(1, 'No mesmo dia, qual das seguintes horas é a mais «cedo»?',
        '8:15 a.m.', ['9:00 a.m.', '1:30 p.m.', '7:45 p.m.'],
        'A manhã (a.m.) é mais cedo do que a tarde/noite (p.m.), logo 8:15 a.m. é a hora mais cedo.', { mode: 'mc' });
    },
    function () { // T07 辨認一天之中最遲的時刻
      return H.mkQ(1, 'No mesmo dia, qual das seguintes horas é a mais «tarde»?',
        '10:20 p.m.', ['11:50 a.m.', '4:30 p.m.', '8:40 p.m.'],
        '10:20 p.m. (noite) é a mais próxima da meia-noite, sendo a hora mais tarde.', { mode: 'mc' });
    },
    function () { // T08 鐘面加情境讀出 a.m. / p.m.（附 SVG）
      var h = 3, m = 45;
      return H.mkQ(1, 'Depois das aulas, a Sofia olha para o relógio da imagem antes de fazer os trabalhos de casa. Que hora deve escrever?',
        '3:45 p.m. (3 h 45 min da tarde)', ['3:45 a.m. (3 h 45 min da madrugada)', '4:45 p.m.', '3:09 p.m.'],
        'Depois das aulas é de tarde (p.m.); o relógio marca 3 h 45 min, ou seja, 3:45 p.m.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T09 上午經過幾小時仍在上午
      var h = H.ri(7, 9), add = 2;
      return H.mkQ(1, 'A biblioteca abre às ' + h + ' horas da manhã. Que horas serão daqui a ' + add + ' horas?',
        'Manhã: ' + (h + add) + ' horas', ['Tarde: ' + (h + add) + ' horas', 'Manhã: ' + (h + add + 1) + ' horas', 'Manhã: ' + (h - add) + ' horas'],
        h + ' + ' + add + ' = ' + (h + add) + ', ainda antes do meio-dia (12 h), logo é de manhã: ' + (h + add) + ' horas.', { mode: 'mc' });
    },
    function () { // T10 下午經過幾小時仍在下午
      var h = H.ri(2, 6), add = 3;
      return H.mkQ(1, 'Tarde: ' + h + ' horas em ponto começa o treino de natação. Que horas serão daqui a ' + add + ' horas?',
        'Tarde: ' + (h + add) + ' horas em ponto', ['Manhã: ' + (h + add) + ' horas em ponto', 'Tarde: ' + (h + add + 1) + ' horas em ponto', 'Tarde: ' + (h + 1) + ' horas em ponto'],
        'Tarde: ' + (h + add) + ' horas em ponto.', { mode: 'mc' });
    },
    function () { // T11 半日等於多少小時
      return H.mkQ(1, '«Meio dia» (metade de um dia) equivale a quantas horas?',
        '12 horas', ['6 horas', '24 horas', '30 horas'],
        '1 dia = 24 horas; metade de um dia = 24 ÷ 2 = 12 horas.', { mode: 'fill' });
    },
    function () { // T12 判斷「午夜」與「正午」
      return H.mkQ(1, 'A que horas começa exatamente um novo dia?',
        '12 horas da noite (meia-noite)', ['12 horas do dia (meio-dia)', '6 horas da manhã (nascer do sol)', '6 horas da tarde (pôr do sol)'],
        'Cada dia começa às 12 horas da noite (meia-noite) e termina às 12 horas da noite do dia seguinte (24 horas ao todo).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 正午 12:30 是「下午（p.m.）」！（頭號香港必考大伏！）
      return H.mkQ(2, 'Ao almoço, o relógio marca 12 h 30 min. Deve escrever-se com «a.m.» ou «p.m.»?',
        '12 h 30 min da tarde (12:30 p.m.)', ['12 h 30 min da madrugada (12:30 a.m.)', 'Nem a.m. nem p.m.', '1 h 30 min da tarde'],
        'Depois do meio-dia em ponto (12:00) já é período da tarde! As 12 h 30 min do almoço escrevem-se 12:30 p.m.; 12:30 a.m. é de madrugada!',
        { mode: 'mc', trap: 'Escrever 12:30 do almoço como a.m. por engano' });
    },
    function () { // T14 [陷阱] 深夜凌晨 12:15 是「上午（a.m.）」！
      return H.mkQ(2, 'A altas horas da noite, quando já todos dormem, 15 minutos depois da meia-noite (12 h 15 min), deve escrever-se com «a.m.» ou «p.m.»?',
        '12:15 a.m. (12 h 15 min da madrugada)', ['12:15 p.m. (12 h 15 min da tarde)', '1:15 p.m.', '12:15 noon'],
        'A meia-noite (12:00) marca o início de um novo dia, logo 15 minutos depois da meia-noite são 12:15 a.m.!',
        { mode: 'mc', trap: 'Escrever 12:15 da madrugada como p.m. por engano' });
    },
    function () { // T15 [陷阱] 跨越正午（上午 10 時過 4 小時 ＝ 下午 2 時！）
      var h = H.ri(9, 11), add = 4, end = (h + add) - 12;
      return H.mkQ(2, 'Agora são ' + h + ' horas da manhã em ponto. Que horas serão daqui a ' + add + ' horas? (Atenção: passa pelo meio-dia!)',
        'Tarde: ' + end + ' horas em ponto', ['Manhã: ' + end + ' horas em ponto', 'Tarde: ' + (h + add) + ' horas em ponto', 'Manhã: ' + (h + add) + ' horas em ponto'],
        'Das ' + h + ' horas da manhã até ao meio-dia (12 h) passam ' + (12 - h) + ' horas; restam ' + end + ' horas já no período da tarde, logo será de tarde: ' + end + ' horas em ponto!',
        { mode: 'mc', trap: 'Passar pelo meio-dia e esquecer de mudar de manhã (a.m.) para tarde (p.m.)' });
    },
    function () { // T16 [陷阱] 上午與下午相隔時間（上午 10 時至下午 3 時 ＝ 5 小時！）
      var h1 = H.ri(9, 11), h2 = H.ri(2, 5), diff = (12 - h1) + h2;
      return H.mkQ(2, 'Uma loja está aberta das ' + h1 + ' horas da manhã às ' + h2 + ' horas da tarde. Quantas horas está aberta no total?',
        diff + ' horas', [Math.abs(h1 - h2) + ' horas', (diff + 1) + ' horas', (diff - 1) + ' horas'],
        'Manhã: ' + h1 + ' horas da manhã até ao meio-dia (12 h) há ' + (12 - h1) + ' horas; do meio-dia (12 h) até às ' + h2 + ' horas da tarde há ' + h2 + ' horas, o que dá no total ' + diff + ' horas (não se pode simplesmente calcular ' + h1 + ' − ' + h2 + '!)。',
        { mode: 'fill', trap: 'Ao atravessar o meio-dia, não se podem subtrair diretamente as duas horas' });
    },
    function () { // T17 [陷阱] 同一天四個時間排序（含 12:30 a.m. 與 12:30 p.m.！全對才給分）
      return H.mkQ(2, 'Ordena estas quatro horas do mesmo dia «da mais cedo para a mais tarde» (só conta se acertares todas):',
        '12:30 a.m. → 9:00 a.m. → 12:30 p.m. → 3:00 p.m.',
        ['9:00 a.m. → 12:30 a.m. → 12:30 p.m. → 3:00 p.m.',
         '9:00 a.m. → 12:30 p.m. → 3:00 p.m. → 12:30 a.m.',
         '12:30 a.m. → 12:30 p.m. → 9:00 a.m. → 3:00 p.m.'],
        '12:30 a.m. é de madrugada, logo é a mais cedo! Depois vêm as 9:00 a.m., as 12:30 p.m. (meio-dia) e, por último, as 3:00 p.m.',
        { mode: 'mc', trap: '12:30 a.m. é a hora mais cedo do dia' });
    },
    function () { // T18 [陷阱] 剛好過 12 小時（上午變下午、下午變上午）
      var h = H.ri(3, 9);
      return H.mkQ(2, 'Se passarem exatamente 12 horas a partir das « ' + h + ' horas da manhã em ponto», que horas serão?',
        'Tarde: ' + h + ' horas em ponto', ['Manhã: ' + h + ' horas em ponto', 'Madrugada do dia seguinte: ' + h + ' horas em ponto', '12 horas da tarde'],
        'Passadas 12 horas, muda exatamente da manhã para a mesma hora da tarde: ' + h + ' horas em ponto!',
        { mode: 'mc', trap: 'Após 12 horas, o número da hora mantém-se igual, mas troca manhã/tarde' });
    },
    function () { // T19 [高階] 跨午夜睡眠時數（晚上 9 時至翌日早上 7 時）
      var bed = H.pick([9, 10]), wake = H.pick([6, 7]);
      var hrs = (12 - bed) + wake;
      return H.mkQ(3, '(Problema) A Maria foi dormir às ' + bed + ' horas em ponto da noite (' + bed + ':00 p.m.) e acordou na manhã seguinte às ' + wake + ' horas em ponto da noite (' + wake + ':00 a.m.). Quantas horas dormiu ao todo?',
        hrs + ' horas', [Math.abs(bed - wake) + ' horas', (hrs + 2) + ' horas', (hrs - 1) + ' horas'],
        'Das ' + bed + ' horas da noite até à meia-noite (12 h) há ' + (12 - bed) + ' horas, e da meia-noite até às ' + wake + ' horas da tarde há ' + wake + ' horas, o que dá no total ' + hrs + ' horas!',
        { mode: 'word', trap: 'Somar por partes o tempo de sono ao passar pela meia-noite' });
    },
    function () { // T20 [高階] 跨中午＋分鐘營業總時長（上午 10:30 至下午 2:00）
      return H.mkQ(3, '(Problema) Uma exposição está aberta das 10 h 30 min da manhã às 2 horas em ponto da tarde. Durante quantas horas e quantos minutos está aberta?',
        '3 horas e 30 minutos', ['4 horas e 30 minutos', '8 horas e 30 minutos', '2 horas e 30 minutos'],
        '10:30 a.m. → 12:00 (meio-dia) = 1 hora e 30 minutos; mais 12:00 → 2:00 p.m. = 2 horas; no total, 3 horas e 30 minutos!',
        { mode: 'word', trap: 'Duração total do horário de funcionamento com passagem pelo meio-dia e meias horas' });
    }
  ];

  // =========================================================================
  // 11. MATH-P2-11-NOTES：香港紙幣、小數價錢牌與找贖（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-11-NOTES'] = [
    function () { // T01 認識香港法定紙幣面值
      return H.mkQ(1, 'Qual dos seguintes é um valor facial válido de «nota» em circulação em Hong Kong?',
        '50 dólares', ['5 dólares', '2 dólares', '30 dólares'],
        'Os valores das notas de Hong Kong são 10, 20, 50, 100, 500 e 1000 dólares; 5 dólares e 2 dólares são moedas, e não existe nota de 30 dólares.', { mode: 'mc' });
    },
    function () { // T02 一張大紙幣換小紙幣（100 元換 20 元／50 元）
      var pack = H.pick([[100, 20, 5], [100, 50, 2], [50, 10, 5], [500, 100, 5], [1000, 500, 2]]);
      return H.mkQ(1, '1 nota de ' + pack[0] + ' dólares pode ser trocada exatamente por quantas notas de ' + pack[1] + ' dólares?',
        pack[2] + ' autocolantes', [(pack[2] * 2) + ' autocolantes', (pack[2] + 1) + ' autocolantes', (pack[2] - 1 || 10) + ' autocolantes'],
        pack[0] + ' ÷ ' + pack[1] + ' = ' + pack[2] + ' autocolantes.', { mode: 'fill' });
    },
    function () { // T03 點算多張紙幣總值
      var n100 = H.ri(1, 3), n50 = H.ri(1, 2), n20 = H.ri(1, 3);
      var tot = n100 * 100 + n50 * 50 + n20 * 20;
      return H.mkQ(1, 'Dentro do envelope vermelho há ' + n100 + ' nota(s) de 100 dólares, ' + n50 + ' nota(s) de 50 dólares e ' + n20 + ' nota(s) de 20 dólares. Quantos dólares há no total?',
        tot + ' $', [(tot + 20) + ' $', (tot - 50) + ' $', (n100 + n50 + n20) + ' $'],
        (n100 * 100) + ' + ' + (n50 * 50) + ' + ' + (n20 * 20) + ' = ' + tot + ' euros.', { mode: 'fill' });
    },
    function () { // T04 讀懂小數價錢牌（$28.50 ＝ 28 元 5 角）
      var d = H.ri(14, 68), c = H.pick([2, 5, 8]);
      return H.mkQ(1, 'A etiqueta de preço na prateleira dos brinquedos diz «$' + d + '.' + c + ' 0», quantos dólares e quantos décimos (10 cêntimos) representa?',
        d + ' dólar(es) e ' + c + ' décimo(s)', [d + ' dólar(es) e ' + (c * 10) + ' décimo(s)', c + ' dólar(es) e ' + d + ' décimo(s)', (d + c) + ' $'],
        'Antes do ponto decimal estão os dólares (' + d + ' dólares), e o primeiro algarismo após o ponto decimal são os décimos (' + c + ' × 10 cêntimos).', { mode: 'mc' });
    },
    function () { // T05 把幾元幾角寫成小數價錢牌
      var d = H.ri(9, 45), c = H.pick([1, 4, 5, 9]);
      return H.mkQ(1, 'Uma caixa de lápis de cor custa « ' + d + ' dólar(es) e ' + c + ' × 10 cêntimos», como deve ser escrito na etiqueta de preço?',
        '$' + d + '.' + c + '0', ['$' + d + '.0' + c, '$' + d + c + '.00', '$' + c + '.' + d + '0'],
        d + ' dólar(es) e ' + c + ' × 10 cêntimos escreve-se na etiqueta de preço como $' + d + '.' + c + '0。', { mode: 'mc' });
    },
    function () { // T06 整元購物找回（付 100 元）
      var price = H.ri(36, 84), change = 100 - price;
      return H.mkQ(1, 'Ao comprar um estojo por ' + price + ' dólares e pagar com 1 nota de 100 dólares, quantos dólares se deve receber de troco?',
        change + ' $', [(change + 10) + ' $', (change - 10) + ' $', price + ' $'],
        '100 − ' + price + ' = ' + change + ' euros.', { mode: 'fill' });
    },
    function () { // T07 兩件整元貨品合計
      var p1 = H.ri(28, 65), p2 = H.ri(18, 54), tot = p1 + p2;
      return H.mkQ(1, 'Um livro custa ' + p1 + ' dólares e um quebra-cabeça custa ' + p2 + ' dólares. Quantos dólares é preciso pagar no total pelos dois artigos?',
        tot + ' $', [Math.abs(p1 - p2) + ' $', (tot - 10) + ' $', (tot + 10) + ' $'],
        p1 + ' + ' + p2 + ' = ' + tot + ' euros.', { mode: 'fill' });
    },
    function () { // T08 付 50 元買含 5 角貨品找回（如 $18.50）
      var d = H.ri(14, 38), price = d + 0.5, change = 50 - price;
      return H.mkQ(1, 'A Sofia comprou uma caixa de sushi por $' + price.toFixed(2) + ' , e pagou com 1 nota de 50 dólares. Quantos dólares deve receber de troco?',
        '$' + change.toFixed(2), ['$' + (change + 1).toFixed(2), '$' + (change - 0.5).toFixed(2), '$' + price.toFixed(2)],
        'Primeiro subtrai-se ' + d + ' dólares de 50 dólares, restando ' + (50 - d) + ' dólares, e depois subtrai-se 50 cêntimos para obter $' + change.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T09 紙幣與硬幣合算
      var n50 = 1, n10 = H.ri(2, 4), n5 = H.ri(1, 3), tot = 50 + n10 * 10 + n5 * 5;
      return H.mkQ(1, 'Na carteira há 1 nota de 50 dólares, ' + n10 + ' moeda(s) de 10 dólares e ' + n5 + ' moeda(s) de 5 dólares. Quantos dólares há no total?',
        tot + ' $', [(tot + 5) + ' $', (tot - 10) + ' $', (50 + n10 + n5) + ' $'],
        '50 + ' + (n10 * 10) + ' + ' + (n5 * 5) + ' = ' + tot + ' euros.', { mode: 'fill' });
    },
    function () { // T10 1000 元大鈔認識
      return H.mkQ(1, 'Entre as notas atualmente em circulação em Hong Kong, qual tem o valor facial 【máximo】?',
        '1 000 dólares', ['500 dólares', '100 dólares', '2 000 dólares'],
        'A nota de maior valor facial em Hong Kong é a de 1 000 dólares (conhecida popularmente como «nota dourada»).', { mode: 'mc' });
    },
    function () { // T11 幾元幾角相加（無進位）
      var d1 = H.ri(12, 25), d2 = H.ri(8, 19);
      return H.mkQ(1, 'O pão custa $' + d1 + '.30 e o leite custa $' + d2 + '.50. Quantos dólares custam no total?',
        '$' + (d1 + d2) + '.80', ['$' + (d1 + d2 + 1) + '.80', '$' + (d1 + d2) + '.08', '$' + (d1 + d2) + '.20'],
        'Somando os dólares, obtém-se ' + (d1 + d2) + ' dólares; 30 cêntimos mais 50 cêntimos dão 80 cêntimos, num total de $' + (d1 + d2) + '.80。', { mode: 'fill' });
    },
    function () { // T12 比較價錢牌大小（$19.80 vs $20.10）
      return H.mkQ(1, 'Qual dos seguintes artigos tem o preço mais «barato»?',
        '$19.80', ['$20.10', '$21.00', '$19.90'],
        'Compara primeiro os dólares (19 < 20) e depois os cêntimos (80 cêntimos < 90 cêntimos), por isso $19.80 é o mais barato.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 價錢牌「$8.05」vs「$8.50」辨識！
      var d = H.ri(6, 15);
      return H.mkQ(2, 'Comparando os dois preços «$' + d + '.50» e «$' + d + '.05», qual das seguintes afirmações está «correta»?',
        '$' + d + '.50 é ' + d + ' dólares e 50 cêntimos, sendo mais caro do que $' + d + '.05(' + d + ' dólares e 5 cêntimos)',
        ['Os dois preços são iguais, ambos valem ' + d + ' dólares e 50 cêntimos', '$' + d + '.05 é mais caro', '$' + d + '.50 é ' + d + ' dólares e 5 cêntimos'],
        'O 1.º algarismo após o ponto decimal representa os décimos (50 cêntimos = 5 × 10 cêntimos) e o 2.º algarismo os cêntimos (05 cêntimos); a diferença entre ambos é de 45 cêntimos!',
        { mode: 'mc', trap: 'Confundir .50 (50 cêntimos) com .05 (5 cêntimos)' });
    },
    function () { // T14 [陷阱] 付 50 元找回含角退位（易忘退 1 元！）
      var d = H.ri(18, 36), c = H.pick([3, 6, 8]);
      var price = d + c / 10, change = H.rd(50 - price, 1);
      var wrong = H.rd((50 - d) + c / 10, 1);
      return H.mkQ(2, 'Na compra de um brinquedo que custa $' + price.toFixed(2) + ', pagando com uma nota de 50 dólares, quantos dólares se deve receber de troco? (Atenção: troca 1 dólar por 100 cêntimos!)',
        '$' + change.toFixed(2), ['$' + wrong.toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2)],
        '$50.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + ' (não calcular erradamente $' + wrong.toFixed(2) + '!)。',
        { mode: 'fill', trap: 'Esquecer de pedir 1 dólar emprestado ao subtrair dólares e cêntimos de um valor inteiro' });
    },
    function () { // T15 [陷阱] 最少要付幾張 20 元紙幣才夠買？
      var price = H.pick([45, 52, 68, 74]), notes = Math.ceil(price / 20);
      return H.mkQ(2, 'O Miguel só tem notas de «20 dólares». Ele quer comprar um brinquedo que custa ' + price + ' dólares. Qual é o número mínimo de notas de 20 dólares que ele tem de pagar?',
        notes + ' autocolantes', [(notes - 1) + ' autocolantes', (notes + 1) + ' autocolantes', price + ' autocolantes'],
        (notes - 1) + ' notas dão apenas ' + ((notes - 1) * 20) + ' dólares, o que não chega; é preciso pagar no mínimo ' + notes + ' notas (num total de ' + (notes * 20) + ' dólares)!',
        { mode: 'fill', trap: 'Arredondamento por excesso do número de notas para pagamento' });
    },
    function () { // T16 [陷阱] 付了 2 張 50 元買物找回（總付款 100 元）
      var p = H.ri(62, 88), change = 100 - p;
      return H.mkQ(2, 'Uma mochila custa ' + p + ' dólares. A mãe pagou com 【2 notas de 50 dólares】. Quantos dólares deve receber de troco?',
        change + ' $', [(p - 50) + ' $', (change + 10) + ' $', (50 + change) + ' $'],
        '2 notas de 50 dólares = 100 dólares; o troco é 100 - ' + p + ' = ' + change + ' euros.',
        { mode: 'fill', trap: 'Calcular primeiro o total pago quando há várias notas' });
    },
    function () { // T17 [陷阱] 兩件 5 角湊成 1 元進位（如 $12.50 ＋ $14.50 ＝ $27.00）
      var d1 = H.ri(11, 24), d2 = H.ri(12, 25), tot = d1 + d2 + 1;
      return H.mkQ(2, 'O sumo custa $' + d1 + '.50 e o bolo custa $' + d2 + '.50. Quantos dólares é preciso pagar pelos dois?',
        tot + ' $', [(d1 + d2) + ' $', '$' + (d1 + d2) + '.50', (tot + 1) + ' $'],
        '50 cêntimos + 50 cêntimos = 1 dólar, logo ' + d1 + ' + ' + d2 + ' + 1 = ' + tot + ' dólares!',
        { mode: 'fill', trap: 'Duas quantias de 50 cêntimos somam e passam a 1 dólar' });
    },
    function () { // T18 [陷阱] 夠不夠錢？還欠多少元？
      var have = 50, p1 = 28, p2 = 34, need = p1 + p2 - have;
      return H.mkQ(2, 'O Pedro só tem 1 nota de 50 dólares e quer comprar um livro de histórias de ' + p1 + ' dólares e uma caixa de blocos de construção de ' + p2 + ' dólares. O dinheiro que ele tem chega? Quantos dólares lhe faltam?',
        'Não chega, faltam ' + need + ' $', ['Chega, sobram ' + need + ' $', 'Não chega, faltam 22 dólares', 'Chega exatamente'],
        'Preço total = ' + p1 + ' + ' + p2 + ' = ' + (p1 + p2) + ' dólares > 50 dólares, pelo que faltam ' + (p1 + p2) + ' − 50 = ' + need + ' euros.',
        { mode: 'mc', trap: 'Verificar se o dinheiro chega e calcular a diferença' });
    },
    function () { // T19 [高階] 買 3 件相同物品付 100 元找回（列式應用題）
      var p = H.ri(18, 28), tot = p * 3, change = 100 - tot;
      return H.mkQ(3, '(Problema com expressão numérica) Cada caixa de plasticina custa ' + p + ' dólares. A tia Ana comprou 3 caixas e pagou com 1 nota de 100 dólares. Quantos dólares deve receber de troco?',
        change + ' $', [tot + ' $', (100 - p) + ' $', (change + 10) + ' $'],
        'Preço total das 3 caixas = ' + p + ' × 3 = ' + tot + ' dólares; troco = 100 - ' + tot + ' = ' + change + ' euros.',
        { mode: 'word', trap: 'Multiplicar primeiro para obter o preço total e depois calcular o troco de 100 dólares' });
    },
    function () { // T20 [高階] 湊出剛好 80 元的最少紙幣張數
      return H.mkQ(3, '(Questão de raciocínio) Usando as notas atualmente em circulação em Hong Kong (10, 20, 50 e 100 dólares) para perfazer exatamente «80 dólares», qual é o número 【mínimo】 de notas necessário e quais são?',
        '3 notas (1 de 50 dólares, 1 de 20 dólares e 1 de 10 dólares)',
        ['4 notas (4 notas de 20 dólares)', '2 notas (50 dólares e 30 dólares)', '8 notas (8 notas de 10 dólares)'],
        'Não existe nota de 30 dólares! São necessárias no mínimo 1 nota de 50 dólares + 1 nota de 20 dólares + 1 nota de 10 dólares = 3 notas.',
        { mode: 'mc', trap: 'Perfazer o valor com o menor número de notas (não há nota de 30 dólares)' });
    }
  ];

  // =========================================================================
  // 12. MATH-P2-12-WEIGHT：天平比較與克（g）、公斤（kg）讀磅（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-12-WEIGHT'] = [
    function () { // T01 看天平傾斜判斷哪個較重（附 SVG）
      var leftHeavy = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Observa a balança na figura: qual é «mais pesado», a maçã ou a pera?',
        leftHeavy ? 'A maçã é mais pesada' : 'A pera é mais pesada',
        [leftHeavy ? 'A pera é mais pesada' : 'A maçã é mais pesada', 'Ambas têm o mesmo peso', 'Não é possível comparar'],
        'O lado da balança que «desce» é mais pesado e o que sobe é mais leve, logo ' + (leftHeavy ? 'Maçã' : 'Pera') + ' pesa mais.',
        { mode: 'mc', svg: H.SVG2.balanceCompare('Maçã', 'Pera', leftHeavy ? -1 : 1) });
    },
    function () { // T02 讀 1000 g 磅秤（每大格 100 g，附 SVG）
      var g = H.pick([200, 300, 400, 600, 700, 800]);
      return H.mkQ(1, 'Observa a balança na figura (cada divisão grande representa 100 g). Quantos gramas (g) pesa este pacote de bolachas?',
        g + ' g', [(g + 100) + ' g', (g - 100) + ' g', (g / 10) + ' g'],
        'O ponteiro aponta exatamente para ' + g + ' g。',
        { mode: 'fill', svg: H.SVG2.scale1kg(g) });
    },
    function () { // T03 1 公斤 ＝ 1000 克
      return H.mkQ(1, '1 quilograma (kg) equivale a quantos gramas (g)?',
        '1 000 gramas', ['100 gramas', '10 gramas', '500 gramas'],
        '1 quilograma = 1 000 gramas.', { mode: 'fill' });
    },
    function () { // T04 幾公斤化克
      var kg = H.ri(2, 8);
      return H.mkQ(1, kg + ' quilograma(s) equivalem a quantos gramas?',
        (kg * 1000) + ' gramas', [(kg * 100) + ' gramas', (kg * 10) + ' gramas', (kg + 1000) + ' gramas'],
        kg + ' × 1 000 = ' + (kg * 1000) + ' gramas.', { mode: 'fill' });
    },
    function () { // T05 選擇合適重量單位（克或公斤）
      var pack = H.pick([
        ['Um pacote de batatas fritas (cerca de 60 unidades)', 'grama (g)', 'quilograma (kg)', 'centímetro (cm)', 'metro (m)'],
        ['Uma melancia grande (cerca de 4 unidades)', 'quilograma (kg)', 'grama (g)', 'centímetro (cm)', 'horas'],
        ['Uma moeda (cerca de 5 unidades)', 'grama (g)', 'quilograma (kg)', 'metro (m)', 'litro (L)'],
        ['O peso de um aluno do ensino básico (cerca de 25 unidades)', 'quilograma (kg)', 'grama (g)', 'centímetro (cm)', 'mililitro (mL)']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' », qual é a unidade de massa mais adequada para colocar nos parênteses?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Para objetos mais leves usa-se o grama (g); para objetos mais pesados ou para o peso corporal usa-se o quilograma (kg).', { mode: 'mc' });
    },
    function () { // T06 天平平衡表示一樣重（附 SVG）
      return H.mkQ(1, 'Observa a figura: os dois pratos da balança estão em equilíbrio horizontal; no prato esquerdo está 1 laranja e no prato direito está um peso de 200 g. Quantos gramas pesa esta laranja?',
        '200 gramas', ['100 gramas', '400 gramas', '0 gramas'],
        'A balança em equilíbrio horizontal significa que ambos os lados têm o mesmo peso, logo a laranja pesa 200 gramas.',
        { mode: 'fill', svg: H.SVG2.balanceCompare('1 laranja', '200 g', 0) });
    },
    function () { // T07 半公斤等於 500 克
      return H.mkQ(1, '«Meio quilograma» equivale a quantos gramas?',
        '500 gramas', ['50 gramas', '5 gramas', '250 gramas'],
        'Metade de 1 000 gramas é 500 gramas.', { mode: 'fill' });
    },
    function () { // T08 兩包食物總重（克）
      var a = H.pick([250, 320, 450]), b = H.pick([180, 240, 350]), tot = a + b;
      return H.mkQ(1, 'Um pacote de bolachas pesa ' + a + ' gramas e um pacote de amendoins pesa ' + b + ' gramas. Quantos gramas pesam os dois pacotes juntos?',
        tot + ' gramas', [Math.abs(a - b) + ' gramas', (tot + 100) + ' gramas', (tot - 100) + ' gramas'],
        a + ' + ' + b + ' = ' + tot + ' gramas.', { mode: 'fill' });
    },
    function () { // T09 幾包 250 克（或 500 克）湊成 1 公斤
      var g = H.pick([250, 500]), cnt = 1000 / g;
      return H.mkQ(1, 'Cada pacote de manteiga pesa ' + g + ' gramas. Quantos pacotes de manteiga pesam juntos exatamente 1 quilograma?',
        cnt + ' pacotes', [(cnt * 2) + ' pacotes', (cnt + 1) + ' pacotes', '10 pacotes'],
        '1 quilograma = 1 000 gramas, ' + cnt + ' × ' + g + ' = 1 000 gramas.', { mode: 'fill' });
    },
    function () { // T10 1000 克減去用去的克數
      var use = H.pick([350, 450, 620, 740]), rem = 1000 - use;
      return H.mkQ(1, 'De um pacote de 1 quilograma de açúcar, usaram-se ' + use + ' gramas para fazer um bolo. Quantos gramas restam?',
        rem + ' gramas', [(use - 100) + ' gramas', (rem + 100) + ' gramas', (1000 + use) + ' gramas'],
        '1 000 − ' + use + ' = ' + rem + ' gramas.', { mode: 'fill' });
    },
    function () { // T11 兩件物件重量相差
      var a = H.pick([650, 780, 840]), b = H.pick([320, 410, 490]), diff = a - b;
      return H.mkQ(1, 'Na mochila, o livro de histórias pesa ' + a + ' gramas e o caderno de exercícios pesa ' + b + ' gramas. Quantos gramas pesa o livro de histórias a mais do que o caderno de exercícios?',
        diff + ' gramas', [(a + b) + ' gramas', (diff + 100) + ' gramas', (diff - 10) + ' gramas'],
        a + ' − ' + b + ' = ' + diff + ' gramas.', { mode: 'fill' });
    },
    function () { // T12 比較 1 公斤與 950 克
      return H.mkQ(1, 'Comparando «1 quilograma» e «950 gramas», qual é mais pesado e por quantos gramas?',
        '1 kg é mais pesado, 50 g a mais', ['950 g é mais pesado, 949 g a mais', 'Ambas têm o mesmo peso', '1 kg é mais pesado, 150 g a mais'],
        '1 kg = 1 000 g > 950 g, é 1 000 - 950 = 50 g mais pesado.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 讀 1000 g 磅秤的「半格（50 g）」（附 SVG）
      var g = H.pick([250, 350, 550, 750]);
      return H.mkQ(2, 'Observa a balança na imagem (cada divisão grande representa 100 g e cada divisão pequena representa 50 g). O ponteiro está exatamente a meio entre duas divisões grandes. Quantos gramas pesa este cacho de bananas?',
        g + ' g', [(g - 50) + ' g', (g + 50) + ' g', (g - 45) + ' g'],
        'Cada divisão pequena representa 50 g, o ponteiro indica ' + g + ' g (cuidado, não é 5 g!).',
        { mode: 'fill', svg: H.SVG2.scale1kg(g), trap: 'Leitura de meia divisão na balança (metade de 100 g é 50 g)' });
    },
    function () { // T14 [陷阱] 1 公斤棉花 vs 1 000 克鐵塊（體積大不代表較重！）
      return H.mkQ(2, 'Se colocarmos «1 kg de algodão» e «1 000 g de ferro» nos dois pratos de uma balança de braços, o que acontece à balança?',
        'Mantém-se em equilíbrio horizontal (ambos têm o mesmo peso)', ['O lado do ferro desce', 'O lado do algodão desce', 'O algodão vai voar'],
        '1 kg = 1 000 g, os dois pesos são exatamente iguais, independentemente do volume ou do material!',
        { mode: 'mc', trap: 'Julgar o peso pelo material ou pelo volume' });
    },
    function () { // T15 [陷阱] 三物傳遞天平推理（甲比乙重、乙比丙重 → 誰最輕？）
      return H.mkQ(2, 'Medindo frutas numa balança: a maçã é mais pesada do que a laranja, e a pera é mais pesada do que a maçã. Qual é a fruta MAIS LEVE? (Atenção: pergunta pela mais leve!)',
        'Laranja', ['Maçã', 'Pera', 'Não é possível comparar'],
        'Do mais pesado para o mais leve: pera > maçã > laranja, logo a «laranja» é a mais leve (não escolhas a pera, que é a mais pesada!).',
        { mode: 'mc', trap: 'Comparação transitiva de três objetos perguntando pelo mais leve' });
    },
    function () { // T16 [陷阱] 1 個大球 ＝ 3 個小球，天平一對多代換！
      var sm = H.pick([100, 150, 200]), big = sm * 3;
      return H.mkQ(2, 'Observa a balança em equilíbrio na imagem: o peso de 1 ananás é igual ao peso de 3 limões iguais. Se cada limão pesa ' + sm + ' g, quantos gramas pesa 1 ananás?',
        big + ' gramas', [sm + ' gramas', (sm * 2) + ' gramas', (sm + 3) + ' gramas'],
        sm + ' × 3 = ' + big + ' gramas.',
        { mode: 'fill', svg: H.SVG2.balanceCompare('1 ananás', '3 limões', 0), trap: 'Substituição de quantidades equivalentes na balança' });
    },
    function () { // T17 [陷阱] 連碗稱重求食物淨重（減空碗重！）
      var tot = H.pick([650, 750, 850]), bowl = 200, net = tot - bowl;
      return H.mkQ(2, 'Uma taça com uvas pesa, no total, ' + tot + ' g na balança. Sabendo que a taça vazia pesa ' + bowl + ' g, qual é o peso líquido das uvas?',
        net + ' gramas', [(tot + bowl) + ' gramas', tot + ' gramas', (net - bowl) + ' gramas'],
        'Peso líquido = ' + tot + ' − ' + bowl + ' = ' + net + ' gramas.',
        { mode: 'fill', trap: 'Pesar com a taça e esquecer-se de subtrair o peso da taça vazia' });
    },
    function () { // T18 [陷阱] 逆向比較（書包甲比乙重 300 g，知甲求乙）
      var a = 900, diff = 300, b = a - diff;
      return H.mkQ(2, 'O saco A de fruta pesa ' + a + ' g, pesando mais ' + diff + ' g do que o saco B. Quantos gramas pesa o saco B de fruta?',
        b + ' gramas', [(a + diff) + ' gramas', (b + 100) + ' gramas', (a - 100) + ' gramas'],
        'Como A é mais pesado, B é mais leve; usa-se a subtração: ' + a + ' − ' + diff + ' = ' + b + ' gramas.',
        { mode: 'fill', trap: 'Comparação inversa: ver «mais pesado» e subtrair' });
    },
    function () { // T19 [高階] 磅秤上放 4 個相同蘋果共重 800 g，求每個重幾克（列式應用題）
      var n = 4, each = H.pick([150, 200, 220]), tot = n * each;
      return H.mkQ(3, '(Problema com cálculo) Colocam-se ' + n + ' laranjas com o mesmo peso numa balança, pesando no total ' + tot + ' g. Quantos gramas pesa cada laranja?',
        each + ' gramas', [(tot * n) + ' gramas', (tot - n) + ' gramas', (each + 50) + ' gramas'],
        'Peso de cada laranja = ' + tot + ' ÷ ' + n + ' = ' + each + ' gramas.',
        { mode: 'word', trap: 'Dividir o peso total igualmente para achar o peso unitário' });
    },
    function () { // T20 [高階] 雙天平連環代換（1 瓜 ＝ 2 梨，1 梨 ＝ 3 桃 → 1 瓜 ＝ 6 桃！）
      return H.mkQ(3, '(Desafio) A balança mostra: 1 melão tem o mesmo peso que 2 peras, e 1 pera tem o mesmo peso que 3 pêssegos. Quantos pêssegos têm o mesmo peso que 1 melão?',
        '6 números', ['5 números', '3 vezes', '4 números'],
        '2 peras = 2 × 3 = 6 pêssegos, logo 1 melão tem o mesmo peso que 6 pêssegos (não faças 2 + 3 = 5!).',
        { mode: 'mc', trap: 'Substituição dupla na balança exige multiplicação e não adição' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['pt'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 13. MATH-P2-13-ANGLES：角的大小、直角、銳角與鈍角（20 種題型，附角 SVG！）
  // =========================================================================
  B.P2['MATH-P2-13-ANGLES'] = [
    function () { // T01 辨認直角（附 SVG）
      return H.mkQ(1, 'Observa a imagem. Que tipo de ângulo é este?',
        'Ângulo reto', ['Ângulo agudo', 'Ângulo obtuso', 'Ângulo raso'],
        'Os dois lados são perpendiculares entre si (coincidem exatamente com o ângulo reto do esquadro); este é um ângulo reto.',
        { mode: 'mc', svg: H.SVG2.angleShow(90, true) });
    },
    function () { // T02 辨認銳角（附 SVG）
      var deg = H.pick([35, 45, 55]);
      return H.mkQ(1, 'Observa a imagem. Este ângulo é menor do que um ângulo reto. Como se chama?',
        'Ângulo agudo', ['Ângulo reto', 'Ângulo obtuso', 'Linha curva'],
        'Um ângulo com abertura menor do que um ângulo reto chama-se «ângulo agudo».',
        { mode: 'mc', svg: H.SVG2.angleShow(deg, false) });
    },
    function () { // T03 辨認鈍角（附 SVG）
      var deg = H.pick([120, 130, 140]);
      return H.mkQ(1, 'Observa a imagem. Este ângulo é maior do que um ângulo reto. Como se chama?',
        'Ângulo obtuso', ['Ângulo agudo', 'Ângulo reto', 'Ângulo raso'],
        'Um ângulo com abertura maior do que um ângulo reto (mas sem formar uma linha reta) chama-se «ângulo obtuso».',
        { mode: 'mc', svg: H.SVG2.angleShow(deg, false) });
    },
    function () { // T04 角的組成要素
      return H.mkQ(1, 'Por que elementos é formado um «ângulo»?',
        '1 vértice e 2 lados retos', ['2 vértices e 1 lado reto', '1 vértice e 2 linhas curvas', '3 vértices e 3 lados retos'],
        'Cada ângulo tem 1 vértice e 2 lados retos que partem desse vértice.', { mode: 'mc' });
    },
    function () { // T05 銳角、直角、鈍角大小排序（全對才給分）
      return H.mkQ(1, 'Ordena «ângulo obtuso, ângulo agudo, ângulo reto» do MENOR para o MAIOR (só pontua se tudo estiver certo):',
        'Ângulo agudo < Ângulo reto < Ângulo obtuso', ['Ângulo reto < Ângulo agudo < Ângulo obtuso', 'Ângulo obtuso < Ângulo reto < Ângulo agudo', 'Ângulo agudo < Ângulo obtuso < Ângulo reto'],
        'O ângulo agudo é menor do que o ângulo reto e o ângulo obtuso é maior do que o ângulo reto, logo Ângulo agudo < Ângulo reto < Ângulo obtuso.', { mode: 'mc' });
    },
    function () { // T06 鐘面 3 時正（或 9 時正）夾角是直角（附鐘面 SVG）
      var h = H.pick([3, 9]);
      return H.mkQ(1, 'Observa o mostrador do relógio na imagem (' + h + ' horas em ponto). Que tipo de ângulo é o menor ângulo formado entre o ponteiro das horas e o dos minutos?',
        'Ângulo reto', ['Ângulo agudo', 'Ângulo obtuso', 'Não é um ângulo'],
        'Às 3 horas em ponto e às 9 horas em ponto, os ponteiros das horas e dos minutos são exatamente perpendiculares, formando um ângulo reto!',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T07 鐘面 2 時正（或 1 時正）夾角是銳角（附 SVG）
      var h = H.pick([1, 2, 10, 11]);
      return H.mkQ(1, 'Observa o mostrador do relógio na imagem (' + h + ' horas em ponto). Que tipo de ângulo é o menor ângulo formado entre o ponteiro das horas e o dos minutos?',
        'Ângulo agudo', ['Ângulo reto', 'Ângulo obtuso', 'Círculo'],
        'A abertura é menor do que o ângulo reto das 3 horas em ponto, logo é um ângulo agudo.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T08 鐘面 4 時正（或 5 時正）夾角是鈍角（附 SVG）
      var h = H.pick([4, 5, 7, 8]);
      return H.mkQ(1, 'Observa o mostrador do relógio na imagem (' + h + ' horas em ponto). Que tipo de ângulo é o menor ângulo formado entre o ponteiro das horas e o dos minutos?',
        'Ângulo obtuso', ['Ângulo agudo', 'Ângulo reto', 'Não há ângulo'],
        'A abertura é maior do que o ângulo reto das 3 horas em ponto, logo é um ângulo obtuso.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T09 數長方形有多少個直角
      return H.mkQ(1, 'Quantos ângulos retos tem ao todo a capa retangular de um livro de Matemática?',
        '4 números', ['2 moedas', '3 vezes', '1 moeda'],
        'Todos os quatro ângulos de um retângulo são ângulos retos.', { mode: 'fill' });
    },
    function () { // T10 數三角尺上有幾個直角、幾個銳角
      return H.mkQ(1, 'Quais são os três ângulos do esquadro retângulo que está no nosso estojo?',
        '1 ângulo reto e 2 ângulos agudos', ['Todos os 3 são ângulos retos', '1 ângulo reto, 1 ângulo agudo e 1 ângulo obtuso', '2 ângulos retos e 1 ângulo agudo'],
        'Um esquadro retângulo tem sempre 1 ângulo reto e 2 ângulos agudos.', { mode: 'mc' });
    },
    function () { // T11 檢驗直角的方法
      return H.mkQ(1, 'Se não tiveres um transferidor à mão, qual é a forma mais rigorosa de verificar se um ângulo é um «ângulo reto»?',
        'Comparar sobrepondo o ângulo reto de um esquadro (ou o canto reto de uma folha de papel)',
        ['Medir o comprimento dos dois lados com uma régua', 'Adivinhar apenas a olho', 'Medir quanto pesa o ângulo'],
        'Alinha o vértice e os dois lados do ângulo reto do esquadro para comparar; se coincidirem totalmente, é um ângulo reto.', { mode: 'mc' });
    },
    function () { // T12 剪刀張開越大，角怎樣變化
      return H.mkQ(1, 'Ao abrir cada vez mais as duas lâminas de uma tesoura, o que acontece ao ângulo formado entre elas?',
        'Fica cada vez maior', ['Fica cada vez menor', 'Não muda nada', 'Transforma-se numa linha curva'],
        'O tamanho de um ângulo depende do «grau de abertura» entre os dois lados: quanto maior a abertura, maior o ângulo!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 角的大小與邊的長短「完全無關」！（頭號小二必考大伏！）
      return H.mkQ(2, 'Se prolongarmos cada um dos dois lados retos de um ângulo agudo em 5 cm com uma régua, o que acontece ao tamanho deste ângulo?',
        'Não muda nada', ['Ficou maior', 'Ficou menor', 'Transformou-se num ângulo reto'],
        'O tamanho de um ângulo depende apenas da «abertura entre os dois lados» e não tem nada a ver com o comprimento dos lados!',
        { mode: 'mc', trap: 'Pensar erradamente que quanto mais compridos os lados, maior o ângulo' });
    },
    function () { // T14 [陷阱] 放大鏡看直角，直角仍是直角！（不會變鈍角！）
      return H.mkQ(2, 'O Lucas usa uma «lupa que amplia 5 vezes» para observar um ângulo reto num livro. Que tipo de ângulo vê através da lupa?',
        'Continua a ser um ângulo reto', ['Transforma-se num ângulo obtuso', 'Transforma-se em 5 ângulos retos', 'Transforma-se num ângulo agudo'],
        'A lupa apenas faz as linhas parecerem mais grossas e compridas, não altera a abertura entre os dois lados, logo continua a ser um ângulo reto!',
        { mode: 'mc', trap: 'Pensar erradamente que o ângulo aumenta ao olhar pela lupa' });
    },
    function () { // T15 [陷阱] 黑板的大直角 vs 三角尺的小直角比較
      return H.mkQ(2, 'Comparando «um ângulo reto do quadro grande da sala de aula» com «o ângulo reto de um pequeno esquadro na mão», qual dos dois ângulos é maior?',
        'Os dois ângulos retos têm o mesmo tamanho', ['O ângulo reto do quadro grande é maior', 'O ângulo reto do pequeno esquadro é maior', 'Não é possível comparar'],
        'Todos os ângulos retos do mundo têm exatamente a mesma abertura: são todos do mesmo tamanho!',
        { mode: 'mc', trap: 'Todos os ângulos retos são iguais' });
    },
    function () { // T16 [陷阱] 紅領巾（等腰鈍角三角形）有幾個銳角、幾個鈍角？
      return H.mkQ(2, 'Nos 3 ângulos internos de um triângulo obtusângulo, quantos ângulos obtusos pode haver no máximo? E que tipos de ângulos são os restantes?',
        'Apenas 1 ângulo obtuso, e os outros 2 são ângulos agudos', ['Pode ter 2 ângulos obtusos', 'Tem 1 ângulo obtuso, 1 ângulo reto e 1 ângulo agudo', 'Todos os 3 são ângulos obtusos'],
        'Um triângulo só pode ter no máximo 1 ângulo obtuso (ou 1 ângulo reto); os outros 2 são obrigatoriamente ângulos agudos!',
        { mode: 'mc', trap: 'Um triângulo tem no máximo 1 ângulo obtuso' });
    },
    function () { // T17 [陷阱] 鐘面 3 時 30 分「不是」直角！（是銳角！附 SVG）
      return H.mkQ(2, 'Observa o mostrador do relógio às «3:30». O ângulo entre o ponteiro das horas e o dos minutos é reto, agudo ou obtuso? (Atenção: o ponteiro das horas já passou do 3!)',
        'Ângulo agudo', ['Ângulo reto', 'Ângulo obtuso', 'Ângulo raso'],
        'Às 3:30, o ponteiro das horas já está exatamente a meio entre o 3 e o 4, ficando apenas a 2.5 divisões grandes do ponteiro dos minutos no 6 (menos do que as 3 divisões grandes de um ângulo reto), por isso é um ângulo agudo!',
        { mode: 'mc', svg: H.SVG2.clockFace(3, 30), trap: 'Confundir as 3:30 com um ângulo reto (na realidade é agudo)' });
    },
    function () { // T18 [陷阱] 兩條曲邊圍成的尖口不是角！
      return H.mkQ(2, 'Qual das seguintes figuras «não tem» nenhum ângulo no sentido matemático?',
        'Círculo', ['Quadrado', 'Triângulo', 'retângulo'],
        'Os dois lados de um ângulo têm de ser «linhas retas»; o círculo tem apenas uma linha curva e nenhum lado reto, logo não tem ângulos.',
        { mode: 'mc', trap: 'Os lados de um ângulo têm de ser retos' });
    },
    function () { // T19 [高階] 數組合角（從同一頂點畫出 3 條射線共有 3 個角！）
      return H.mkQ(3, '(Desafio) A partir do mesmo vértice O, traçam-se 3 semirretas em direções diferentes (como um leque aberto com três varetas). Quantos ângulos ao todo se podem contar na figura? (Lembra-te de contar também o ângulo grande formado pela junção dos dois!)',
        '3 vezes', ['2 moedas', '1 moeda', '6 números'],
        '1 ângulo pequeno à esquerda + 1 ângulo pequeno à direita + 1 ângulo grande formado pelos dois juntos = 2 + 1 = 3 ângulos!',
        { mode: 'mc', trap: 'Ao contar ângulos, esquecer-se de contar o ângulo grande combinado' });
    },
    function () { // T20 [高階] 長方形紙剪去一個角後剩下多少個直角？（3 個！）
      return H.mkQ(3, '(Desafio) Corta-se em linha reta um dos cantos de uma folha retangular de papel (sem que o corte passe por outros vértices). Na folha pentagonal restante, quantos «ângulos retos» sobram?',
        '3 ângulos retos (e passam a existir mais 2 ângulos obtusos)', ['4 ângulos retos', '2 ângulos retos', '5 ângulos retos'],
        'Dos 4 ângulos retos originais, 1 foi cortado, sobrando 3 ângulos retos, enquanto no novo corte se formam 2 ângulos obtusos!',
        { mode: 'mc', trap: 'Sobram 3 ângulos retos após cortar um canto de um retângulo' });
    }
  ];

  // =========================================================================
  // 14. MATH-P2-14-PERP：垂直線（20 種題型，附垂直線 SVG！）
  // =========================================================================
  B.P2['MATH-P2-14-PERP'] = [
    function () { // T01 辨認垂直線（附 SVG）
      return H.mkQ(1, 'Observa a imagem. Como se chamam estas duas retas que se cruzam formando um ângulo reto?',
        'Retas perpendiculares (perpendiculares entre si)', ['Retas paralelas', 'Linha curva', 'Retas oblíquas'],
        'Duas retas que se cruzam formando um ângulo reto são retas perpendiculares entre si.',
        { mode: 'mc', svg: H.SVG2.perpFig('perp') });
    },
    function () { // T02 辨認非垂直的斜交線（附 SVG）
      return H.mkQ(1, 'Observa as duas retas que se cruzam na imagem. São perpendiculares entre si?',
        'Não, porque no cruzamento não formam um ângulo reto', ['Sim, basta cruzarem-se para serem perpendiculares', 'Sim, porque ambas são linhas retas', 'Não é possível determinar'],
        'Cruzam-se formando ângulos agudos e obtusos, e não ângulos retos, logo não são retas perpendiculares!',
        { mode: 'mc', svg: H.SVG2.perpFig('slanted') });
    },
    function () { // T03 生活中的垂直線實例
      var good = H.pick(['Dois lados retos adjacentes de um livro de Matemática', 'A borda horizontal e a borda vertical adjacentes de um quadro', 'O cruzamento da haste horizontal com a haste vertical de uma cruz', 'Dois lados adjacentes de um azulejo quadrado do chão']);
      return H.mkQ(1, 'Qual das seguintes opções representa melhor «retas perpendiculares entre si»?',
        good, ['Os dois carris paralelos de uma via-férrea reta', 'Os dois traços da letra «V»', 'Os dois corrimãos laterais do escorregador inclinado'],
        good + ' cruzam-se formando um ângulo reto, constituindo um par de retas perpendiculares.', { mode: 'mc' });
    },
    function () { // T04 長方形有多少對互相垂直的相鄰邊
      return H.mkQ(1, 'Quantos pares de lados adjacentes perpendiculares entre si (ou seja, quantos cantos com ângulo reto) tem um retângulo ao todo?',
        '4 pares', ['2 pares', '1 par', '8 pares'],
        'Um retângulo tem 4 ângulos retos; cada ângulo reto corresponde a 1 par de lados adjacentes perpendiculares entre si, num total de 4 pares.', { mode: 'fill' });
    },
    function () { // T05 辨認大寫字母中的垂直線
      var good = H.pick(['L', 'T', 'H', 'E', 'F']);
      return H.mkQ(1, 'Entre as letras maiúsculas impressas padrão do alfabeto, qual das seguintes letras contém "segmentos de reta perpendiculares entre si"?',
        good, ['V', 'W', 'Z'],
        'A letra ' + good + ' tem traços horizontais e verticais perpendiculares entre si formando ângulos retos; V, W e Z formam apenas ângulos agudos inclinados.', { mode: 'mc' });
    },
    function () { // T06 漢字中的垂直線
      var good = H.pick(['D', '工', '土', '王', '田']);
      return H.mkQ(1, 'Qual dos seguintes caracteres chineses (em fonte impressa padrão) contém traços perpendiculares entre si?',
        good, ['pessoa', '八', '入'],
        '"' + good + '" tem traços horizontais e verticais que se cruzam formando ângulos retos, sendo perpendiculares entre si.', { mode: 'mc' });
    },
    function () { // T07 畫垂直線的工具
      return H.mkQ(1, 'Para traçar uma reta perpendicular exata a uma reta dada passando por um ponto, qual é o instrumento mais adequado?',
        'Esquadro', ['Compasso', 'Borracha', 'Barbante'],
        'Alinhe um dos lados do ângulo reto do esquadro com a reta dada e trace a linha ao longo do outro lado do ângulo reto para obter a perpendicular.', { mode: 'mc' });
    },
    function () { // T08 直角記號的畫法
      return H.mkQ(1, 'Nas figuras matemáticas, que símbolo costumamos desenhar no cruzamento de duas retas para indicar que são perpendiculares entre si?',
        'Um pequeno quadrado (símbolo de ângulo reto)', ['Um círculo', 'Uma linha ondulada', 'Um asterisco'],
        'Desenhar o pequeno quadrado do ângulo reto no cruzamento indica que as duas retas formam um ângulo reto e são perpendiculares entre si.', { mode: 'mc' });
    },
    function () { // T09 兩條垂直線相交形成幾個直角（十字形）
      return H.mkQ(1, 'Quando duas retas se cruzam perpendicularmente como o caractere "十", quantos ângulos retos se formam ao todo à volta do ponto de cruzamento?',
        '4 números', ['1 moeda', '2 moedas', '3 vezes'],
        'Os quatro ângulos do cruzamento em forma de cruz são todos ângulos retos, num total de 4!', { mode: 'fill' });
    },
    function () { // T10 T 字形垂直線形成幾個直角
      return H.mkQ(1, 'Os traços horizontal e vertical da letra "T" são perpendiculares entre si. Quantos ângulos retos existem no cruzamento?',
        '2 moedas', ['1 moeda', '4 números', '0'],
        'No ponto de encontro da letra "T", há 1 ângulo reto à esquerda e 1 à direita, num total de 2 ângulos retos.', { mode: 'fill' });
    },
    function () { // T11 L 字形垂直線形成幾個直角
      return H.mkQ(1, 'Os traços vertical e horizontal da base da letra "L" são perpendiculares entre si. Quantos ângulos retos existem no canto?',
        '1 moeda', ['2 moedas', '4 números', '0'],
        'A letra "L" tem apenas 1 ângulo reto no lado interno.', { mode: 'fill' });
    },
    function () { // T12 等邊三角形有沒有垂直線
      return H.mkQ(1, 'Entre os três lados de um "triângulo equilátero", existem lados perpendiculares entre si?',
        'Não (porque os três ângulos são agudos)', ['Há 1 par', 'Há 2 pares', 'Há 3 pares'],
        'Um triângulo equilátero não tem ângulos retos, portanto não tem nenhum par de lados perpendiculares entre si.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 斜著擺放的兩條直線也可以互相垂直！（頭號小二必考大伏！附 SVG）
      return H.mkQ(2, 'Observe a figura: estas duas retas inclinadas cruzam-se formando um ângulo reto. Elas são "retas perpendiculares"?',
        'Sim, desde que se cruzem formando um ângulo reto são retas perpendiculares, não precisam ser uma horizontal e outra vertical',
        ['Não, retas perpendiculares têm de ser uma horizontal e outra vertical', 'Não, porque as linhas estão inclinadas', 'Só podem ser consideradas linhas de ângulo agudo'],
        '"Perpendiculares entre si" significa que o ângulo entre as duas retas é reto (90°); mesmo que a figura inteira esteja rodada ou inclinada, elas continuam perpendiculares entre si!',
        { mode: 'mc', svg: H.SVG2.perpFig('tiltedPerp'), trap: 'Confundir retas perpendiculares inclinadas com não perpendiculares' });
    },
    function () { // T14 [陷阱] 兩條線目前沒碰到，延長後垂直相交也是垂直線概念
      return H.mkQ(2, 'Um quadrado é dividido em quatro partes pelo cruzamento das suas duas diagonais. Qual é a relação entre as "duas diagonais" do quadrado?',
        'São perpendiculares entre si (cruzam-se formando 4 ângulos retos)', ['São paralelas entre si', 'Não se cruzam', 'Cruzam-se formando ângulos obtusos'],
        'As duas diagonais de um quadrado são perpendiculares entre si no centro!',
        { mode: 'mc', trap: 'Diagonais do quadrado são perpendiculares entre si' });
    },
    function () { // T15 [陷阱] 點到直線的最短距離是「垂直線段」！（過馬路走直線）
      return H.mkQ(2, 'A Sofia está a 3 metros fora da borda reta da piscina. Para ir até à borda pelo "caminho mais curto", que trajeto deve seguir?',
        'Seguir em linha reta perpendicular à borda da piscina', ['Caminhar na diagonal para a esquerda', 'Caminhar na diagonal para a direita', 'Seguir um caminho curvo'],
        'De todos os segmentos que ligam um ponto a uma reta, o "segmento perpendicular é o mais curto"!',
        { mode: 'mc', trap: 'O segmento perpendicular de um ponto a uma reta é o mais curto' });
    },
    function () { // T16 [陷阱] 字母「H」裏共有多少個直角（4 個！）
      return H.mkQ(2, 'Na letra maiúscula impressa padrão "H", o traço horizontal do meio é perpendicular aos dois traços verticais da esquerda e da direita. Quantos ângulos retos se formam ao todo?',
        '4 números', ['2 moedas', '1 moeda', '8'],
        'No cruzamento da esquerda há 1 ângulo reto em cima e 1 em baixo (2), e no da direita há 1 em cima e 1 em baixo (2), num total de 4 ângulos retos!',
        { mode: 'fill', trap: 'Esquecer de contar tanto o lado de cima como o de baixo dos ângulos retos na letra H' });
    },
    function () { // T17 [陷阱] 過直線外一點能畫多少條垂直線？（只能畫 1 條！）
      return H.mkQ(2, 'Passando por um ponto P fora de uma reta, no máximo quantas retas perpendiculares a essa reta se podem traçar?',
        'Apenas 1 reta', ['2 retas', 'Infinitas retas', 'Nenhuma reta'],
        'Por um ponto fora de uma reta passa uma, e apenas uma, reta perpendicular à reta dada!',
        { mode: 'mc', trap: 'Apenas 1 perpendicular por um ponto fora da reta' });
    },
    function () { // T18 [陷阱] 垂直是「互相」的（不能只說一條線是垂直線）
      return H.mkQ(2, 'A reta A e a reta B cruzam-se formando um ângulo reto. Qual das seguintes afirmações é a mais correta?',
        'A reta A é perpendicular à reta B, e a reta B também é perpendicular à reta A (são perpendiculares entre si)',
        ['Apenas a reta A é perpendicular, a reta B não é', 'Apenas a linha horizontal se chama reta perpendicular', 'As duas retas são paralelas entre si'],
        'A perpendicularidade é uma relação "mútua" entre duas retas; não se pode dizer que apenas uma delas é perpendicular isoladamente.',
        { mode: 'mc', trap: 'A relação de perpendicularidade é mútua e simétrica' });
    },
    function () { // T19 [高階] 漢字「田」字格共有多少個小直角？（思考題）
      return H.mkQ(3, '(Desafio) Usando uma régua, desenha-se uma grelha "田" formada por 4 quadrados pequenos. Quantos ângulos retos de 90° contêm os 4 quadrados pequenos ao todo? (Cada quadrado pequeno tem 4 ângulos)',
        '16', ['4 números', '8', '12 números'],
        'Cada quadrado pequeno tem 4 ângulos retos no interior: 4 × 4 = 16 ângulos retos!',
        { mode: 'fill', trap: 'Grelha 2×2 (田) com 4 × 4 = 16 ângulos retos internos' });
    },
    function () { // T20 [高階] 兩條垂直線與第三條線構成直角三角形
      return H.mkQ(3, '(Desafio) Desenham-se no papel dois segmentos de reta perpendiculares AB e BC (que se encontram no ponto B) e depois ligam-se os pontos A e C com uma linha reta. Que figura se forma?',
        'Triângulo retângulo', ['Quadrado', 'retângulo', 'Triângulo equilátero'],
        'Três lados retos fecham um triângulo e o ângulo B é reto, portanto forma-se obrigatoriamente um triângulo retângulo!',
        { mode: 'mc', trap: 'Ligar as extremidades de dois segmentos perpendiculares forma sempre um triângulo retângulo' });
    }
  ];

  // =========================================================================
  // 15. MATH-P2-15-QUADS：正方形與長方形的邊角特性（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-15-QUADS'] = [
    function () { // T01 正方形的核心特性
      return H.mkQ(1, 'Sobre o "quadrado", qual das seguintes descrições está totalmente correta?',
        'Os quatro lados têm todos o mesmo comprimento e os quatro ângulos são todos retos',
        ['Apenas dois lados opostos são iguais e os quatro ângulos são retos', 'Os quatro lados são iguais, mas não tem ângulos retos', 'Apenas três ângulos são retos'],
        'O quadrado cumpre simultaneamente: 4 lados todos iguais + 4 ângulos todos retos.', { mode: 'mc' });
    },
    function () { // T02 長方形的核心特性
      return H.mkQ(1, 'Sobre o "retângulo", qual das seguintes descrições está "correta"?',
        'Os lados opostos têm o mesmo comprimento e os quatro ângulos são todos retos',
        ['Os quatro lados são obrigatoriamente todos iguais', 'Apenas dois ângulos são retos', 'Não tem lados paralelos entre si'],
        'Um retângulo tem os dois pares de lados opostos iguais entre si e todos os quatro ângulos retos.', { mode: 'mc' });
    },
    function () { // T03 已知正方形一邊求另外三邊
      var s = H.ri(5, 16);
      return H.mkQ(1, 'Um dos lados de um quadrado mede ' + s + ' cm. Quanto mede cada um dos outros três lados em cm?',
        'Todos medem ' + s + ' cm', ['Todos medem ' + (s * 2) + ' cm', 'Não é possível saber', 'São respetivamente ' + s + ', ' + (s + 2) + ', ' + (s + 2) + ' cm'],
        'Os quatro lados de um quadrado têm todos o mesmo comprimento, logo cada lado mede ' + s + ' cm。', { mode: 'mc' });
    },
    function () { // T04 已知長方形長與闊求另外兩邊
      var L = H.ri(9, 18), W = H.ri(4, 8);
      return H.mkQ(1, 'O lado superior de um retângulo mede ' + L + ' cm e o lado esquerdo mede ' + W + ' cm. Quanto medem o lado inferior e o lado direito, respetivamente, em cm?',
        'Lado inferior ' + L + ' cm, lado direito ' + W + ' cm',
        ['Lado inferior ' + W + ' cm, lado direito ' + L + ' cm', 'Ambos medem ' + L + ' cm', 'Ambos medem ' + W + ' cm'],
        'Os lados opostos de um retângulo são iguais: lado inferior = lado superior = ' + L + ' cm, lado direito = lado esquerdo = ' + W + ' cm。', { mode: 'mc' });
    },
    function () { // T05 正方形與長方形的相同點
      return H.mkQ(1, 'O que têm "em comum" o quadrado e o retângulo?',
        'Ambos têm 4 lados retos, lados opostos iguais e 4 ângulos retos',
        ['Os 4 lados são sempre iguais', 'Ambos têm apenas 2 ângulos retos', 'Nenhum deles é um quadrilátero'],
        'Ambos são quadriláteros, têm 4 ângulos retos e lados opostos iguais e paralelos.', { mode: 'mc' });
    },
    function () { // T06 選飲管砌長方形
      return H.mkQ(1, 'Para formar um "retângulo" com 4 palhinhas, que conjunto de palhinhas se deve escolher?',
        '5 cm, 5 cm, 8 cm, 8 cm', ['5 cm, 6 cm, 7 cm, 8 cm', '4 cm, 4 cm, 4 cm, 7 cm', '3 cm, 5 cm, 8 cm, 8 cm'],
        'Os lados opostos de um retângulo são iguais, logo são necessários dois pares de palhinhas do mesmo comprimento (5, 5 e 8, 8).', { mode: 'mc' });
    },
    function () { // T07 選飲管砌正方形
      return H.mkQ(1, 'Para construir um quadrado com 4 palhinhas, como deve ser o comprimento dessas 4 palhinhas?',
        'As 4 com comprimento totalmente igual', ['2 compridas e 2 curtas', '3 iguais e 1 diferente', 'As 4 com comprimentos todos diferentes'],
        'Os quatro lados de um quadrado têm de ter exatamente o mesmo comprimento.', { mode: 'mc' });
    },
    function () { // T08 正方形四邊總長（周界概念預熱）
      var s = H.ri(4, 9);
      return H.mkQ(1, 'Para formar um quadrado de lado ' + s + ' cm com arame, quantos cm de arame são necessários ao todo?',
        (s * 4) + ' cm', [(s * 2) + ' cm', (s + 4) + ' cm', (s * 3) + ' cm'],
        'Os quatro lados são iguais: ' + s + ' × 4 = ' + (s * 4) + ' cm。', { mode: 'fill' });
    },
    function () { // T09 長方形四邊總長
      var L = H.ri(7, 12), W = H.ri(3, 6), tot = L + L + W + W;
      return H.mkQ(1, 'Um cartão retangular tem ' + L + ' cm de comprimento e ' + W + ' cm de largura. Qual é o comprimento total dos seus quatro lados em cm?',
        tot + ' cm', [(L + W) + ' cm', (L * W) + ' cm', (2 * L + W) + ' cm'],
        L + ' + ' + W + ' + ' + L + ' + ' + W + ' = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T10 釘板圍正方形（每邊格數相同）
      var g = H.ri(3, 6);
      return H.mkQ(1, 'Num geoplano quadrado, para formar um quadrado, se o lado superior ocupa ' + g + ' unidades, quantas unidades deve ocupar o lado esquerdo?',
        g + ' unidades', [(g * 2) + ' unidades', (g - 1) + ' unidades', (g + 1) + ' unidades'],
        'Os quatro lados de um quadrado têm o mesmo comprimento, logo cada lado ocupa ' + g + ' unidades.', { mode: 'fill' });
    },
    function () { // T11 四邊形基本邊與頂點數
      return H.mkQ(1, 'Quantos lados retos e quantos vértices têm obrigatoriamente todos os quadriláteros?',
        '4 lados retos e 4 vértices', ['3 lados retos e 3 vértices', '4 lados retos e 2 vértices', '5 lados retos e 5 vértices'],
        'Como o próprio nome indica, um quadrilátero tem 4 lados retos e 4 ângulos (vértices).', { mode: 'mc' });
    },
    function () { // T12 兩個相同正方形並排拼成甚麼圖形
      return H.mkQ(1, 'Juntando dois quadrados exatamente do mesmo tamanho lado a lado, que figura se forma?',
        'retângulo', ['Quadrado', 'Triângulo', 'Círculo'],
        'Ao colocá-los lado a lado, o comprimento passa a ser o dobro do original enquanto a largura se mantém, e os quatro ângulos continuam retos; portanto, forma-se um retângulo!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 香港集合包含定義：正方形是特殊的長方形！（核心必考！）
      return H.mkQ(2, 'De acordo com a classificação de quadriláteros da matemática do ensino básico de Hong Kong, qual das seguintes afirmações está "correta"?',
        'O quadrado é um retângulo especial (o quadrado pertence aos retângulos)',
        ['O quadrado não pertence aos retângulos', 'Todos os retângulos são quadrados', 'O retângulo não é um quadrilátero'],
        'A definição de retângulo é «quatro ângulos retos e lados opostos iguais». O quadrado cumpre totalmente esta condição, por isso o quadrado é um retângulo especial!',
        { mode: 'mc', trap: 'Definição por inclusão de conjuntos (HK): o quadrado é um retângulo' });
    },
    function () { // T14 [陷阱] 旋轉 45° 斜放的正方形「仍然是正方形」（不是變了菱形就不是正方形！）
      return H.mkQ(2, 'Se rodarmos uma folha quadrada em 45° para ficar com um vértice para cima (como um diamante), ela continua a ser um quadrado?',
        'Continua a ser um quadrado (a forma não muda após a rotação)',
        ['Não, transformou-se num triângulo', 'Não, um quadrado tem de estar assente na horizontal', 'Transformou-se numa figura sem ângulos retos'],
        'A rotação não altera o comprimento dos lados nem os ângulos retos! Continua a ter os 4 lados iguais e os 4 ângulos retos, pelo que ainda é um quadrado!',
        { mode: 'mc', trap: 'Um quadrado rodado 45° continua a ser um quadrado' });
    },
    function () { // T15 [陷阱] 從長方形紙剪出「最大」正方形，邊長等於長方形的「闊」！
      var L = H.ri(11, 18), W = H.ri(6, 10);
      return H.mkQ(2, 'De uma folha retangular com ' + L + ' cm de comprimento e ' + W + ' cm, recorta-se o «maior quadrado possível». Quanto mede o lado desse quadrado, em cm?',
        W + ' cm', [L + ' cm', (L - W) + ' cm', Math.round((L + W) / 2) + ' cm'],
        'Como os 4 lados do quadrado são iguais, o lado máximo só pode ter a medida da «largura» menor: ' + W + ' cm (com ' + L + ' cm, a folha não teria largura suficiente!).',
        { mode: 'fill', trap: 'O lado do maior quadrado recortado de um retângulo é igual à largura' });
    },
    function () { // T16 [陷阱] 承上：剪去最大正方形後，餘下的長方形長與闊是多少？
      var L = 14, W = 9; // 餘下 9 cm × 5 cm！
      return H.mkQ(2, 'De uma folha retangular com ' + L + ' cm de comprimento e ' + W + ' cm de comprimento, recorta-se o maior quadrado possível (lado de ' + W + ' cm). Quais são o comprimento e a largura, em cm, do retângulo que sobra?',
        W + ' cm e ' + (L - W) + ' cm',
        [L + ' cm e ' + (L - W) + ' cm', (L - W) + ' cm e ' + (L - W) + ' cm', W + ' cm e ' + W + ' cm'],
        'Comprimento original de ' + L + ' cm menos ' + W + ' cm dá ' + (L - W) + ' cm, e o outro lado mantém-se com ' + W + ' cm!',
        { mode: 'mc', trap: 'Dimensões do retângulo restante ao recortar o maior quadrado' });
    },
    function () { // T17 [陷阱] 最少用多少個相同的正方形才能拼成一個「更大」的正方形？（4 個，不是 2 個！）
      return H.mkQ(2, 'Qual é o número mínimo de cartões quadrados iguais necessários para formar um «quadrado maior», sem sobreposição?',
        '4 cartões (2 × 2)', ['2 cartões', '3 cartões', '6 cartões'],
        'Com 2 cartões forma-se um retângulo e com 3 forma-se um L ou uma tira; são necessários pelo menos 2 × 2 = 4 cartões para formar um quadrado maior!',
        { mode: 'mc', trap: 'Formar um quadrado maior requer pelo menos 4 peças (e não 2)' });
    },
    function () { // T18 [陷阱] 已知四邊總長求正方形邊長
      var s = H.ri(6, 12), tot = s * 4;
      return H.mkQ(2, 'Um fio com ' + tot + ' centímetros de comprimento forma exatamente um quadrado. Quanto mede o lado desse quadrado, em centímetros?',
        s + ' centímetros', [(tot / 2) + ' centímetros', (tot - 4) + ' centímetros', (s + 2) + ' centímetros'],
        'O quadrado tem 4 lados iguais: ' + tot + ' ÷ 4 = ' + s + ' centímetros.',
        { mode: 'fill', trap: 'Determinar o lado do quadrado a partir do perímetro' });
    },
    function () { // T19 [高階] 數「田」字格內共有多少個正方形（4 小 ＋ 1 大 ＝ 5 個！）
      return H.mkQ(3, '(Desafio) Com 4 quadrados pequenos iguais forma-se uma grelha 2 × 2. Quantos quadrados se podem contar ao todo na figura? (Não te esqueças do quadrado grande exterior!)',
        '5 números', ['4 números', '6 números', '8'],
        '4 quadrados pequenos + 1 quadrado grande exterior = 5 quadrados!',
        { mode: 'fill', trap: 'Esquecer o quadrado grande exterior ao contar figuras compostas' });
    },
    function () { // T20 [高階] 數 3 格並排長條中共有多少個長方形（3＋2＋1 ＝ 6 個！）
      return H.mkQ(3, '(Desafio) Juntando 3 retângulos pequenos lado a lado em fila (como 3 carruagens de comboio ligadas), quantos retângulos de todos os tamanhos se podem contar ao todo na figura?',
        '6 números', ['3 vezes', '4 números', '5 números'],
        '3 individuais + 2 pares ligados + 1 retângulo grande com os 3 juntos = 3 + 2 + 1 = 6 retângulos!',
        { mode: 'fill', trap: 'Esquecer os retângulos formados por 2 e 3 partes ao contar' });
    }
  ];

  // =========================================================================
  // 16. MATH-P2-16-COMPASS：四個主要方向（東、南、西、北，20 種題型）
  // =========================================================================
  function genMap2() {
    var ps = H.pickN(['Escola', 'Parque', 'Centro Comercial', 'Piscina', 'Biblioteca', 'Estação', 'Correios', 'Coreto'], 5);
    return { N: ps[0], S: ps[1], E: ps[2], W: ps[3], C: ps[4], svg: H.SVG2.compass4(ps[0], ps[1], ps[2], ps[3], ps[4]) };
  }

  B.P2['MATH-P2-16-COMPASS'] = [
    function () { // T01 看十字地圖讀北方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Observa a figura: « ' + m.N + '" em relação a "' + m.C + ' » fica em que direção?',
        'Norte', ['Sul', 'Este', 'Oeste'],
        'A rosa dos ventos mostra que cima é Norte; ' + m.N + ' Entre ' + m.C + ' está acima, ou seja, a Norte.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 看十字地圖讀南方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Observa a figura: « ' + m.S + '" em relação a "' + m.C + ' » fica em que direção?',
        'Sul', ['Norte', 'Este', 'Oeste'],
        'Norte em cima, Sul em baixo; ' + m.S + ' Entre ' + m.C + ' está abaixo, ou seja, a Sul.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 看十字地圖讀東方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Observa a figura: « ' + m.E + '" em relação a "' + m.C + ' » fica em que direção?',
        'Este', ['Oeste', 'Norte', 'Sul'],
        'Oeste à esquerda, Este à direita; ' + m.E + ' Entre ' + m.C + ' está à direita, ou seja, a Este.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T04 看十字地圖讀西方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Observa a figura: « ' + m.W + '" em relação a "' + m.C + ' » fica em que direção?',
        'Oeste', ['Este', 'Norte', 'Sul'],
        'Oeste à esquerda, Este à direita; ' + m.W + ' Entre ' + m.C + ' está à esquerda, ou seja, a Oeste.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T05 給方向找地點（附 SVG）
      var m = genMap2();
      var pack = H.pick([['Norte', m.N], ['Sul', m.S], ['Este', m.E], ['Oeste', m.W]]);
      var bads = [m.N, m.S, m.E, m.W].filter(function (x) { return x !== pack[1]; });
      return H.mkQ(1, 'Observa a figura. A partir de « ' + m.C + '"【' + pack[0] + ' », que lugar fica aí?',
        pack[1], bads,
        'De ' + m.C + ', olhando para ' + pack[0] + ', vê-se exatamente ' + pack[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T06 太陽升起與落下方向
      return H.mkQ(1, 'Todas as manhãs, em que direção nasce o Sol? E ao entardecer, em que direção se põe?',
        'Nasce a Este e põe-se a Oeste', ['Nasce a Oeste e põe-se a Este', 'Nasce a Norte e põe-se a Sul', 'Nasce a Sul e põe-se a Norte'],
        'O Sol nasce a Este e põe-se a Oeste.', { mode: 'mc' });
    },
    function () { // T07 東與西相對、南與北相對
      var pack = H.pick([['Este', 'Oeste'], ['Oeste', 'Este'], ['Norte', 'Sul'], ['Sul', 'Norte']]);
      return H.mkQ(1, 'Qual é a direção diretamente oposta a « ' + pack[0] + ' »?',
        pack[1], [pack[0], pack[0] === 'Este' || pack[0] === 'Oeste' ? 'Norte' : 'Este', pack[0] === 'Este' || pack[0] === 'Oeste' ? 'Sul' : 'Oeste'],
        'Este é oposto a Oeste, e Sul é oposto a Norte.', { mode: 'mc' });
    },
    function () { // T08 面向北方時的左右前後
      return H.mkQ(1, 'Quando estás virado para «Norte», quais são as direções atrás de ti, à tua esquerda e à tua direita?',
        'Atrás é Sul, à esquerda é Oeste e à direita é Este',
        ['Atrás é Sul, à esquerda é Este e à direita é Oeste', 'Atrás é Este, à esquerda é Oeste e à direita é Sul', 'Atrás é Oeste, à esquerda é Sul e à direita é Este'],
        'Virado para Norte: frente é Norte, atrás é Sul, esquerda é Oeste, direita é Este.', { mode: 'mc' });
    },
    function () { // T09 面向東方時的左右前後
      return H.mkQ(1, 'De manhã, o Lucas está virado para o Sol nascente (Este). Que direção fica atrás dele?',
        'Oeste', ['Este', 'Norte', 'Sul'],
        'Virado para Este, a direção diretamente atrás é a oposta: Oeste.', { mode: 'mc' });
    },
    function () { // T10 順時針四方向順序
      return H.mkQ(1, 'Numa bússola, partindo de «Norte» no «sentido dos ponteiros do relógio», por que direções se passa por ordem?',
        'Norte → Este → Sul → Oeste', ['Norte → Oeste → Sul → Este', 'Norte → Sul → Este → Oeste', 'Este → Norte → Oeste → Sul'],
        'Ordem no sentido dos ponteiros do relógio: «Norte, Este, Sul, Oeste».', { mode: 'mc' });
    },
    function () { // T11 辨別指南針工具用途
      return H.mkQ(1, 'Se nos perdermos numa caminhada, que instrumento nos ajuda a identificar as direções Este, Sul, Oeste e Norte?',
        'Bússola', ['Régua', 'Balança', 'Copo medidor'],
        'A bússola usa o campo magnético da Terra para indicar a direção Norte-Sul.', { mode: 'mc' });
    },
    function () { // T12 由南走到北（經過中心，附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Observa a figura. A Sofia parte de « ' + m.S + ' », passa por « ' + m.C + ' » e vai até « ' + m.N + ' ». Em que direção caminha sempre?',
        'Norte', ['Sul', 'Este', 'Oeste'],
        'Seguindo sempre de baixo para cima, a direção é Norte.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 參考點互換：「A 在 B 的東方 → B 在 A 的哪一方？」
      var pl = H.pickTwo(H.PLACES);
      return H.mkQ(2, pl[0] + ' Entre ' + pl[1] + ' fica a Este. Então, ' + pl[1] + ' Entre ' + pl[0] + ' fica em que direção?',
        'Oeste', ['Este', 'Norte', 'Sul'],
        'Ao trocar as posições de observação, a direção inverte-se: ' + pl[1] + ' Entre ' + pl[0] + ' fica a Oeste!',
        { mode: 'mc', trap: 'Inverter a direção ao trocar o ponto de referência' });
    },
    function () { // T14 [陷阱] 面向「南方」時，左面是東方、右面是西方！（勿套用左西右東！）
      return H.mkQ(2, 'A Beatriz está virada para «Sul». Qual é a direção à sua «direita»? (Atenção para não responder Este automaticamente!)',
        'Oeste', ['Este', 'Norte', 'Sul'],
        'Virada para Sul, rodou meia volta: à esquerda fica Este e à direita passa a ser Oeste!',
        { mode: 'mc', trap: 'Inversão de esquerda/direita ao estar virado para Sul' });
    },
    function () { // T15 [陷阱] 面向「西方」時，右面是北方！
      return H.mkQ(2, 'Ao entardecer, o Miguel está virado para o pôr do sol (Oeste). Qual é a direção à sua «direita»?',
        'Norte', ['Sul', 'Este', 'Oeste'],
        'Virado para Oeste, no sentido horário Oeste → Norte, a direita é precisamente Norte!',
        { mode: 'mc', trap: 'A direita é Norte quando virado para Oeste' });
    },
    function () { // T16 [陷阱] 非中心參考點問答（「中心在東邊建築的哪一方」，附 SVG）
      var m = genMap2();
      return H.mkQ(2, 'Observa a figura: « ' + m.C + '" em relação a "' + m.E + ' » fica em que direção? (Atenção: observa tendo « ' + m.E + ' » como centro!)',
        'Oeste', ['Este', 'Norte', 'Sul'],
        'Estando em ' + m.E + ' e olhando para ' + m.C + ', fica à esquerda, ou seja, a Oeste!',
        { mode: 'mc', svg: m.svg, trap: 'O ponto de referência não está no centro da figura' });
    },
    function () { // T17 [陷阱] 兩步路線（先向西、再向南，附 SVG）
      var m = genMap2();
      return H.mkQ(2, 'Observa a figura. O Lucas vai primeiro de « ' + m.E + ' » até « ' + m.C + ' » e depois até « ' + m.S + ' ». Em que duas direções caminha, por ordem?',
        'Primeiro para Oeste, depois para Sul', ['Primeiro para Este, depois para Sul', 'Primeiro para Oeste, depois para Norte', 'Primeiro para Sul, depois para Oeste'],
        m.E + ' → ' + m.C + ' vai para a esquerda (Oeste), e ' + m.C + ' → ' + m.S + ' vai para baixo (Sul).',
        { mode: 'mc', svg: m.svg, trap: 'Determinar duas direções consecutivas' });
    },
    function () { // T18 [陷阱] 吹「北風」是從北方吹向南方！
      return H.mkQ(2, 'No inverno sopra «vento norte» (vento que vem do Norte). Para que direção vai ondular a bandeira no pátio?',
        'Sul', ['Norte', 'Este', 'Oeste'],
        'O vento norte sopra de Norte para Sul, pelo que a bandeira vai ondular para Sul!',
        { mode: 'mc', trap: 'A direção do vento é de onde vem; a bandeira aponta na direção oposta' });
    },
    function () { // T19 [高階] 根據線索排列四座建築位置（推理題）
      return H.mkQ(3, '(Raciocínio) Quatro lojas estão alinhadas de Oeste para Este: a padaria fica a Oeste da livraria, a loja de brinquedos fica a Este da livraria e a florista fica a Oeste da padaria. Qual é a loja mais a Oeste?',
        'Florista', ['Padaria', 'Livraria', 'Loja de Brinquedos'],
        'De Oeste para Este: Florista → Padaria → Livraria → Loja de brinquedos. A mais a Oeste é a florista!',
        { mode: 'mc', trap: 'Raciocínio com várias condições numa linha Este-Oeste' });
    },
    function () { // T20 [高階] 兩次連續轉向定位
      return H.mkQ(3, '(Desafio) O Lucas está virado para «Norte». Primeiro vira «à direita» e depois dá «meia-volta para trás». Para que direção fica virado no final?',
        'Oeste', ['Este', 'Sul', 'Norte'],
        'Virado para Norte → vira à direita e fica para «Este» → dá meia-volta (direção oposta) e fica para «Oeste»!',
        { mode: 'mc', trap: 'Virar à direita seguido de meia-volta para trás' });
    }
  ];

  // =========================================================================
  // 17. MATH-P2-17-PICTO：象形圖（一格代表 1，20 種題型，全數附零劇透 SVG！）
  // =========================================================================
  function genPicto() {
    var cats = H.pickN(['Maçã', 'Laranja', 'Banana', 'Uvas', 'Melancia', 'Morango'], 4);
    var vals = H.shuffle([3, 5, 6, 8]);
    return { cats: cats, vals: vals, svg: H.SVG2.pictoChart(cats, vals, 'pessoa') };
  }

  B.P2['MATH-P2-17-PICTO'] = [
    function () { // T01 點數單項數量（附 SVG）
      var p = genPicto(), idx = H.ri(0, 3);
      return H.mkQ(1, 'Observa o pictograma (cada ● representa 1 pessoa). Quantas pessoas gostam de « ' + p.cats[idx] + ' »?',
        p.vals[idx] + ' pessoas', [(p.vals[idx] + 1) + ' pessoas', (p.vals[idx] - 1) + ' pessoas', (p.vals[idx] + 2) + ' pessoas'],
        'Contando os pontos na linha de « ' + p.cats[idx] + ' », há ao todo ' + p.vals[idx] + ' ● = ' + p.vals[idx] + ' alunos.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T02 找出最多人喜歡的項目（SVG）
      var p = genPicto(), mx = Math.max.apply(null, p.vals), idx = p.vals.indexOf(mx);
      return H.mkQ(1, 'Observa o pictograma. Qual é a fruta mais popular entre os alunos?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        p.cats[idx] + ' tem ' + mx + ' ●, sendo a maior quantidade entre as quatro.',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T03 找出最少人喜歡的項目（SVG）
      var p = genPicto(), mn = Math.min.apply(null, p.vals), idx = p.vals.indexOf(mn);
      return H.mkQ(1, 'Observa o pictograma. Qual é a fruta de que menos alunos gostam?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        p.cats[idx] + ' tem apenas ' + mn + ' ●, sendo a menor quantidade entre as quatro.',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T04 最多與最少相差多少人（SVG）
      var p = genPicto(), mx = Math.max.apply(null, p.vals), mn = Math.min.apply(null, p.vals);
      return H.mkQ(1, 'De acordo com a figura, qual é a diferença entre o número de pessoas que gostam da fruta mais popular e da menos popular?',
        (mx - mn) + ' pessoas', [(mx + mn) + ' pessoas', mx + ' pessoas', mn + ' pessoas'],
        mx + ' − ' + mn + ' = ' + (mx - mn) + ' alunos.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T05 計算全部總人數（SVG）
      var p = genPicto(), tot = p.vals[0] + p.vals[1] + p.vals[2] + p.vals[3];
      return H.mkQ(1, 'De acordo com a figura, quantos alunos foram entrevistados ao todo neste inquérito?',
        tot + ' crianças', [(tot - 2) + ' crianças', (tot + 2) + ' crianças', (tot - p.vals[0]) + ' crianças'],
        p.vals.join(' + ') + ' = ' + tot + ' alunos.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T06 兩指定項目合共人數（SVG）
      var p = genPicto(), sum = p.vals[0] + p.vals[1];
      return H.mkQ(1, 'De acordo com a figura, considerando quem gosta de « ' + p.cats[0] + '" e "' + p.cats[1] + ' » ao todo, quantos alunos há?',
        sum + ' pessoas', [Math.abs(p.vals[0] - p.vals[1]) + ' pessoas', (sum + 1) + ' pessoas', (p.vals[2] + p.vals[3]) + ' pessoas'],
        p.vals[0] + ' + ' + p.vals[1] + ' = ' + sum + ' alunos.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T07 兩指定項目相差人數（SVG）
      var p = genPicto(), diff = Math.abs(p.vals[1] - p.vals[2]);
      return H.mkQ(1, 'De acordo com a figura, considerando quem gosta de « ' + p.cats[1] + '" e "' + p.cats[2] + ' », qual é a diferença no número de pessoas?',
        diff + ' pessoas', [(p.vals[1] + p.vals[2]) + ' pessoas', (diff + 1) + ' pessoas', Math.max(p.vals[1], p.vals[2]) + ' pessoas'],
        Math.max(p.vals[1], p.vals[2]) + ' − ' + Math.min(p.vals[1], p.vals[2]) + ' = ' + diff + ' alunos.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T08 找出第 2 受歡迎的項目（SVG）
      var p = genPicto(), sorted = p.vals.slice().sort(function (a, b) { return b - a; });
      var secondV = sorted[1], idx = p.vals.indexOf(secondV);
      return H.mkQ(1, 'De acordo com a figura, qual é a fruta que está em «2.º lugar» em popularidade?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        'Do maior para o menor são 8, 6, 5, 3; em 2.º lugar, com 6 pessoas, está ' + p.cats[idx] + '。',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T09 象形圖繪製規則常識
      return H.mkQ(1, 'Ao desenhar um «pictograma», por que razão todos os símbolos devem ter o mesmo tamanho e o mesmo espaçamento entre si?',
        'Para poder comparar diretamente o comprimento de cada fila sem causar ilusão visual',
        ['Porque os símbolos em maior quantidade devem ser desenhados maiores', 'É só para ficar bonito; na verdade não precisa de estar alinhado', 'Desenhar com tamanhos diferentes torna mais fácil contar'],
        'Os símbolos devem ter o mesmo tamanho e espaçamento uniforme e alinhado, para que o comprimento da fila permita comparar as quantidades corretamente!', { mode: 'mc' });
    },
    function () { // T10 寵物統計象形圖讀數（SVG）
      var cats = ['Cachorrinho', 'Gatinho', 'Hamster', 'Peixe-dourado'], vals = H.shuffle([4, 6, 7, 2]);
      var idx = H.ri(0, 3);
      return H.mkQ(1, 'O gráfico ao lado regista o número de animais de estimação dos alunos da turma 2B (cada ● representa 1 animal). Quantos "' + cats[idx] + '"?',
        vals[idx] + ' ovos', [(vals[idx] + 1) + ' ovos', (vals[idx] - 1) + ' ovos', (vals[idx] + 2) + ' ovos'],
        'Contando em relação a "' + cats[idx] + '" tem um total de ' + vals[idx] + ' animais.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'animais') });
    },
    function () { // T11 兩組一樣多的象形圖辨識（SVG）
      var cats = ['Vermelho', 'Azul', 'Amarelo', 'Verde'], vals = [5, 7, 5, 3];
      return H.mkQ(1, 'Observa o pictograma ao lado. Que duas cores têm «exatamente a mesma» quantidade de preferências?',
        'Vermelho e amarelo', ['Vermelho e azul', 'Azul e verde', 'Amarelo e verde'],
        'Tanto o vermelho como o amarelo têm 5 ● (5 pessoas).',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'pessoa') });
    },
    function () { // T12 倍數比較（剛好是 2 倍，SVG）
      var cats = ['Bola de futebol', 'Bola de basquete', 'Natação', 'Corrida'], vals = [8, 4, 5, 7];
      return H.mkQ(1, 'Observa o gráfico ao lado. O número de pessoas que gostam de "Futebol" é quantas vezes o de "Basquetebol"?',
        '2 vezes', ['4 vezes', '3 vezes', '12 vezes'],
        'Futebol: 8 pessoas ÷ Basquetebol: 4 pessoas = 2 vezes.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'pessoa') });
    },
    function () { // T13 [陷阱] 轉投／新增後誰變最多？（SVG）
      var cats = ['Maçã', 'Laranja', 'Banana', 'Uvas'], vals = [6, 7, 4, 5];
      return H.mkQ(2, 'Observa o gráfico ao lado. Se chegarem hoje 3 novos alunos que gostam de "Maçã", qual passa a ser a fruta mais popular? Quantas pessoas gostam dela?',
        'Maçã, com 9 pessoas', ['Laranja, com 7 pessoas', 'Maçã, com 6 pessoas', 'Laranja, com 10 pessoas'],
        'A maçã tinha 6 pessoas + 3 pessoas = 9 pessoas, ultrapassando a laranja (7 pessoas) e passando a ser a maior!',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'pessoa'), trap: 'Alteração da classificação ao adicionar pessoas' });
    },
    function () { // T14 [陷阱] 問「還差幾人」才與最多的一樣多（SVG）
      var cats = ['Autocarro', 'Metro', 'Autocarro escolar', 'A pé'], vals = [5, 9, 6, 4];
      return H.mkQ(2, 'Observa o gráfico ao lado. Quantos mais alunos precisariam de ir de "Autocarro" para igualar o meio de transporte mais utilizado?',
        '4 alunos', ['5 alunos', '9 alunos', '14 alunos'],
        'O mais utilizado é o metro, com 9 alunos; o autocarro tem 5 alunos, portanto faltam 9 - 5 = 4 alunos.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'pessoa'), trap: 'Completar a diferença até ao grupo maior' });
    },
    function () { // T15 [陷阱] 條件篩選（超過 5 人的項目合共幾人？SVG）
      var cats = ['Desenho', 'Dança', 'Canto', 'Xadrez'], vals = [7, 4, 6, 5];
      return H.mkQ(2, 'Observa o gráfico ao lado. Quantos alunos há no total nos clubes com «mais de 5 alunos» (não inclui exatamente 5 alunos)?',
        '13 alunos', ['18 alunos', '22 alunos', '7 alunos'],
        '«Mais de 5 alunos» não inclui o xadrez, que tem exatamente 5 alunos! Apenas desenho (7) e canto (6), num total de 7 + 6 = 13 alunos!',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'pessoa'), trap: '«Mais de 5» não inclui o próprio 5' });
    },
    function () { // T16 [陷阱] 某組數量是 0 的象形圖（漏看 0 組！）
      var cats = ['Sol', 'Nublado', 'Chuva', 'Tufão'], vals = [8, 5, 3, 0];
      return H.mkQ(2, 'O gráfico ao lado regista o tempo dos últimos 16 dias. Quantos dias houve "Tufão" nestes 16 dias? Quantos dias de sol houve a mais do que dias de chuva?',
        'Tufão: 0 dias; 5 dias de sol a mais do que chuva',
        ['Tufão: 1 dia; 5 dias de sol a mais do que chuva', 'Tufão: 0 dias; 3 dias de sol a mais do que chuva', 'Tufão: 0 dias; 11 dias de sol a mais do que chuva'],
        'A fila de tufão não tem símbolos, o que representa 0 dias; sol (8) - chuva (3) = 5 dias a mais.',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'dias'), trap: 'Fila vazia representa 0' });
    },
    function () { // T17 [陷阱] 兩組之和比另一組多多少（SVG）
      var cats = ['Pastel de nata', 'Pão', 'Bolo', 'Bolachas'], vals = [6, 5, 8, 4];
      return H.mkQ(2, 'Observa o gráfico ao lado. O total de pessoas que compraram "Pastel de nata" e "Pão" é quantas pessoas a mais do que as que compraram "Bolo"?',
        '3 pessoas', ['11 pessoas', '19 pessoas', '2 pessoas'],
        'Pastel de nata (6) + Pão (5) = 11 pessoas; em relação ao bolo (8 pessoas), são 11 - 8 = 3 pessoas a mais.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'pessoa'), trap: 'Somar dois grupos primeiro e depois calcular a diferença para o terceiro' });
    },
    function () { // T18 [陷阱] 反推缺席人數（全班 28 人，圖中只訪問了 22 人！）
      var cats = ['Primavera', 'Verão', 'Outono', 'Inverno'], vals = [5, 7, 4, 6]; // sum = 22
      return H.mkQ(2, 'A turma 2A tem 26 alunos ao todo. O gráfico ao lado mostra a estação preferida dos alunos que vieram hoje à escola (cada aluno escolheu apenas 1). Quantos alunos estiveram «ausentes» hoje e não votaram?',
        '4 crianças', ['22 alunos', '5 crianças', '6 alunos'],
        'Já votaram = 5 + 7 + 4 + 6 = 22 alunos; ausentes = 26 - 22 = 4 alunos!',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'pessoa'), trap: 'Subtrair o total do gráfico ao total da turma para encontrar os ausentes' });
    },
    function () { // T19 [高階] 象形圖結合單價計算（每件 5 元，列式應用題，SVG）
      var cats = ['Caneta', 'Lápis', 'Régua', 'Borracha'], vals = [4, 6, 3, 5]; // sum = 18
      var p = H.pick([4, 5, 6]), tot = 18 * p;
      return H.mkQ(3, '(Problema com expressão) O gráfico ao lado regista a quantidade de quatro artigos de papelaria vendidos de manhã (cada ● representa 1 artigo). Se cada artigo estiver em promoção a ' + p + ' euros, quanto se recebeu ao todo de manhã?',
        tot + ' $', ['18 euros', (6 * p) + ' $', (tot + p) + ' $'],
        'Total de artigos = 4 + 6 + 3 + 5 = 18 artigos; receita total = ' + p + ' × 18 = ' + tot + ' euros.',
        { mode: 'word', svg: H.SVG2.pictoChart(cats, vals, 'artigos'), trap: 'Contar o total de artigos e multiplicar pelo preço unitário' });
    },
    function () { // T20 [高階] 象形圖按總數反推隱藏第四項（列式應用題，SVG）
      var cats = ['Livro de histórias', 'Banda desenhada', 'Livros de ciências'];
      var vals = [7, 6, 5]; // sum = 18
      var tot = 25, fourth = tot - 18; // 7
      return H.mkQ(3, '(Problema com expressão) A Sofia tem 25 livros ao todo, divididos em quatro categorias: livros de histórias, banda desenhada, livros de ciências e enciclopédias. O gráfico ao lado já mostra as quantidades das três primeiras categorias (cada ● representa 1 livro). Quantas "enciclopédias" tem a Sofia?',
        fourth + ' livros', ['18 livros', (fourth + 1) + ' livros', (fourth - 1) + ' livros'],
        'As três primeiras categorias somam 7 + 6 + 5 = 18 livros; enciclopédias = 25 - 18 = ' + fourth + ' livros!',
        { mode: 'word', svg: H.SVG2.pictoChart(cats, vals, 'livros'), trap: 'Subtrair os três grupos do gráfico ao total para encontrar o quarto grupo' });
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
  B["P2"] = B["P2"] || {};
  var ADDON = {"MATH-P2-01-NUM3D":[[1,"Escreve 608 por extenso: ______","seiscentos e oito",[],"O algarismo das centenas é 6 (seiscentos), o das dezenas é 0 e o das unidades é 8 (oito), formando «seiscentos e oito». | Critério de correção: Erros ortográficos ou a omissão do «e» valem 0 pontos.","fill","Leitura e escrita de números com zero na ordem das dezenas",null],[1,"Escreve «oitocentos e cinquenta» em algarismos: ______","850",[],"Oitocentos significa 8 na ordem das centenas, cinquenta significa 5 na ordem das dezenas e coloca-se 0 na ordem das unidades, obtendo-se 850. | Critério de correção: Atribuir a pontuação máxima pela resposta exata correta.","fill","Zero à direita como marcador de posição",null],[1,"No número 839: (a) o algarismo «3» está na ordem das ______; (b) o algarismo «8» representa ______.","(a) dezenas; (b) 800",[],"Da direita para a esquerda, as ordens são unidades, dezenas e centenas. O «3» está na ordem das dezenas; o «8» está na ordem das centenas, pelo que o seu valor é 800. | Critério de correção: (a) e (b) têm a mesma cotação; escrever «centenas» em vez de «800» em (b) vale 0 pontos.","fill","Confundir o nome da ordem com o valor posicional",null],[1,"Preenche os espaços em branco com os números adequados: 574 = 70 + ______ + ______","500, 4 (por qualquer ordem)",[],"574 é composto por 500, 70 e 4. Como 70 já está indicado, as partes restantes são 500 e 4. | Critério de correção: Ambos os espaços têm de estar corretos para pontuar; as duas respostas podem surgir por qualquer ordem.","fill","Decomposição numérica por ordem trocada",null],[1,"Ordena os seguintes números do maior para o menor: 472, 742, 427, 724 (todos têm de estar corretos para pontuar)","742 > 724 > 472 > 427",[],"Compara primeiro os algarismos das centenas (7 > 4) e depois compara os algarismos das dezenas (742 > 724; 472 > 427). | Critério de correção: Tem de estar totalmente ordenado do maior para o menor; qualquer número errado ou ordem invertida vale 0 pontos.","fill","Ordenação tudo-ou-nada",null],[1,"Preenche os espaços em branco de acordo com o padrão: (a) 350, 400, ______, 500, ______; (b) 900, ______, 700, ______, 500","(a) 450, 550; (b) 800, 600",[],"(a) Conta para a frente somando 50 de cada vez; (b) Conta para trás subtraindo 100 de cada vez. | Critério de correção: 1 ponto por cada espaço.","fill","Misturar contagem crescente com contagem decrescente",null],[1,"Qual é o maior número par de 3 algarismos?","998",["900","990","999"],"O maior número de 3 algarismos é 999 (ímpar). Subtraindo 1 obtém-se o maior número par de 3 algarismos, 998. | Critério de correção: Atribuir a pontuação máxima por escolher 998.","mc","Conceito de maior/menor número par e ímpar",null],[2,"Usa os cartões numéricos «0, 4, 7» para formar o menor número ímpar de 3 algarismos: ______","407",[],"O 0 não pode ficar na ordem das centenas e um número ímpar tem de ter um algarismo ímpar nas unidades (apenas o 7 é ímpar). Assim, coloca-se 4 nas centenas, 0 nas dezenas e 7 nas unidades, obtendo-se 407. | Critério de correção: Escrever «047» ou «470» vale 0 pontos.","fill","Zero não pode ficar nas centenas; restrição de paridade",null],[1,"Observa o ábaco:\n(a) Escreve o número representado no ábaco por extenso: ______; (b) O algarismo na ordem das dezenas é ______, que representa ______.","(a) seiscentos e cinco; (b) 0, 0",[],"Há 6 contas na coluna das centenas, 0 contas na coluna das dezenas e 5 contas na coluna das unidades, mostrando 605, que se lê «seiscentos e cinco». | Critério de correção: (a) Tem de ser escrito por extenso; (b) ambos os espaços têm de estar corretos para pontuar.","fill","Haste das dezenas vazia com zero marcador de posição",{"kind":"abacus_3col","columns":["C","D","U"],"beads":[6,0,5]}],[3,"Adiciona mais 2 contas ao ábaco (que mostra atualmente 524) para formar o maior número ímpar possível de 3 algarismos. Esse número é ______.","625",[],"Para tornar o número o maior possível, colocam-se primeiro contas na ordem das centenas. No entanto, o algarismo das unidades é atualmente 4 (par), pelo que devemos adicionar 1 conta às unidades para passar a 5 (ímpar) e adicionar a 1 conta restante às centenas para passar a 6, obtendo 625. | Critério de correção: Responder 724 (ignorando a condição de número ímpar) vale 0 pontos.","fill","Adicionar contas num ábaco para obter o maior número ímpar",{"kind":"abacus_3col","columns":["C","D","U"],"beads":[5,2,4],"addBeads":2}]],"MATH-P2-02-ADDSUB3D":[[1,"487 + 356 = ?","843",[],"Unidades: 7 + 6 = 13 (vai 1); Dezenas: 8 + 5 + 1 = 14 (vai 1); Centenas: 4 + 3 + 1 = 8, resultando em 843. | Critério de correção: Atribuir a pontuação máxima pela resposta correta.","fill","Transporte consecutivo (vai um sucessivo)",null],[1,"268 + 195 + 347 = ?","810",[],"268 + 195 = 463; 463 + 347 = 810. | Critério de correção: Atribuir a pontuação máxima pela resposta correta.","fill","Adição sucessiva de três números de 3 algarismos",null],[1,"82 - 37 = ?","45",[],"Na ordem das unidades, 2 é menor do que 7, pelo que se pede 1 dezena emprestada às dezenas: 12 - 7 = 5; nas dezenas, 7 - 3 = 4, resultando em 45. | Critério de correção: Atribuir a pontuação máxima pela resposta correta.","fill","Subtração com empréstimo",null],[1,"91 - 36 - 28 = ?","27",[],"Calcula da esquerda para a direita: 91 - 36 = 55; 55 - 28 = 27. | Critério de correção: Atribuir a pontuação máxima pela resposta correta; os alunos enganam-se frequentemente calculando 36 - 28 primeiro.","fill","Subtração sucessiva de números de 2 algarismos",null],[2,"348 + □ = 523, □ = ______","175",[],"Subtrai a parcela conhecida à soma: 523 - 348 = 175. | Critério de correção: Atribuir a pontuação máxima pela resposta correta.","fill","Determinar uma parcela em falta",null],[2,"Qual das seguintes expressões é a mais adequada para estimar o resultado de 289 + 412?","300 + 400",["200 + 400","300 + 500","200 + 500"],"289 está mais próximo de 300 e 412 está mais próximo de 400, pelo que 300 + 400 é a estimativa mais adequada. | Critério de correção: Atribuir a pontuação máxima por escolher 300 + 400.","mc","Arredondamento à centena mais próxima para estimativa",null],[3,"Preenche os algarismos em falta na adição vertical para que o cálculo fique correto: 2□7 + △68 = 645. Então □ = ______, △ = ______.","□ = 7, △ = 3",[],"Unidades: 7 + 8 = 15 (escreve 5, vai 1); Dezenas: □ + 6 + 1 termina em 4, logo □ = 7 (vai 1); Centenas: 2 + △ + 1 = 6, logo △ = 3. Verificação: 277 + 368 = 645. | Critério de correção: Ambos os espaços têm de estar corretos para a pontuação máxima; um erro comum é esquecer de somar o 1 transportado das unidades.","fill","Trabalhar de trás para a frente numa adição vertical com transporte",{"kind":"vertical_fill_add","top":["2","?","7"],"bot":["?","6","8"],"sum":["6","4","5"]}],[1,"Uma pastelaria vendeu 368 pastéis de nata ontem e 275 pastéis de nata hoje. Quantos pastéis de nata foram vendidos nos dois dias ao todo?","643 pastéis de nata",[],"Número total de pastéis de nata vendidos nos dois dias:\n368 + 275 = 643 (pastéis de nata)\nResposta: Foram vendidos 643 pastéis de nata nos dois dias ao todo. | Critério de correção: Expressão horizontal 1,5 pontos, resposta 1 ponto, frase de resposta e unidade 0,5 pontos; uma expressão horizontal errada vale 0 pontos na questão toda.","word","Critério de correção de problemas escritos",null],[1,"Uma florista tinha inicialmente 94 tulipas. Vendeu 28 tulipas de manhã e 37 tulipas à tarde. Quantas tulipas restam na florista?","29 tulipas",[],"Número de tulipas restantes:\n94 - 28 - 37 = 29 (tulipas)\nResposta: Restam 29 tulipas na florista. | Critério de correção: Atribuir pontos por uma expressão horizontal correta; calcular primeiro o total vendido e depois subtrair também é aceite.","word","Determinar o resto após duas vendas",null],[2,"Num cesto de fruta há 24 bolachas, 38 morangos e 126 uvas. Quantas peças de fruta há no cesto ao todo?","164 peças",[],"Bolachas não são fruta, pelo que 24 é informação redundante.\nTotal de peças de fruta: 38 + 126 = 164 (peças)\nResposta: Há 164 peças de fruta no cesto ao todo. | Critério de correção: Incluir as 24 bolachas torna a expressão horizontal errada e vale 0 pontos na questão toda!","word","Distrator de informação redundante: filtragem por categoria",null]],"MATH-P2-03-MIXEDAS":[[1,"420 - 38 + 75 = ?","457",[],"Calcula da esquerda para a direita: 420 - 38 = 382; 382 + 75 = 457. | Critério de correção: Atribuir a pontuação máxima pela resposta correta; os alunos enganam-se frequentemente calculando 38 + 75 primeiro.","fill","Adição e subtração mista da esquerda para a direita",null],[2,"84 - □ = 39, □ = ______","45",[],"Subtrativo = Aditivo - Diferença = 84 - 39 = 45. | Critério de correção: Atribuir a pontuação máxima pela resposta correta; os alunos somam frequentemente os dois números por engano.","fill","Determinar um subtrativo em falta",null],[2,"Uma loja de maquetes vendeu 178 caixas de blocos de construção ontem, o que foi menos 36 caixas do que hoje. Quantas caixas de blocos de construção foram vendidas hoje?","214 caixas",[],"Ontem foi menos do que hoje, o que significa que hoje foi mais do que ontem, pelo que usamos a adição.\nNúmero de caixas vendidas hoje:\n178 + 36 = 214 (caixas)\nResposta: Foram vendidas 214 caixas de blocos de construção hoje. | Critério de correção: Uma expressão horizontal errada (escrever 178 - 36) vale 0 pontos na questão toda!","word","Comparação inversa",null],[2,"Depois de a Wing Sze gastar $245 num par de sapatilhas, ficou com $168. Quanto dinheiro tinha a Wing Sze inicialmente?","$413",[],"Quantia inicial = Quantia gasta + Quantia restante.\nQuantia que a Wing Sze tinha inicialmente:\n245 + 168 = 413 (dólares)\nResposta: A Wing Sze tinha $413 inicialmente. | Critério de correção: Escrever 245 - 168 na expressão horizontal vale 0 pontos na questão toda.","word","Trabalhar de trás para a frente para encontrar a quantia inicial",null],[2,"O primo comprou 45 ovos. Depois de usar duas dúzias de ovos para fazer pudins, quantos ovos restam?","21 ovos",[],"Uma dúzia = 12 ovos, logo duas dúzias = 24 ovos.\nNúmero de ovos restantes: 45 - 24 = 21 (ovos)\nResposta: Restam 21 ovos. | Critério de correção: Tratar duas dúzias como 2 ou 20 torna a expressão horizontal errada e vale 0 pontos.","word","Quantidade oculta: meia dúzia / duas dúzias",null],[3,"Se ★ + ★ = 16 e ★ + ▲ = 15, então ▲ = ?","7",["6","8","9"],"De ★ + ★ = 16, obtemos ★ = 8. Substituindo em 8 + ▲ = 15, dá ▲ = 7. | Critério de correção: Atribuir a pontuação máxima por escolher 7.","mc","Pensamento algébrico pictórico",null]],"MATH-P2-04-MULT":[[1,"8 × 7 = ?","56",[],"Pela tabuada do 8: 8 × 7 = 56. | Critério de correção: Atribuir a pontuação máxima pela resposta correta.","fill","Fluência na tabuada da multiplicação",null],[1,"9 × 0 = ______; se 100 × □ = 0, então □ = ______.","0; 0",[],"Qualquer número multiplicado por 0 é igual a 0; 100 multiplicado por 0 é igual a 0. | Critério de correção: 1 ponto por cada espaço; os alunos respondem frequentemente 9 ou 1 por engano.","fill","Multiplicar qualquer número por 0 dá 0",null],[1,"(a) 6 × □ = 48; (b) □ × 9 = 63","(a) 8; (b) 7",[],"(a) 6 × 8 = 48, logo preenche com 8; (b) 7 × 9 = 63, logo preenche com 7. | Critério de correção: 1 ponto por cada espaço.","fill","Tabuada inversa da multiplicação",null],[1,"Qual das seguintes expressões tem o mesmo resultado que 7 × 4?","7 + 7 + 7 + 7",["7 + 4","4 + 4 + 4 + 4","7 + 7 + 7"],"7 × 4 significa somar 7 quatro vezes, ou seja, 7 + 7 + 7 + 7 = 28. | Critério de correção: Atribuir a pontuação máxima por escolher 7 + 7 + 7 + 7.","mc","Conversão entre adição repetida e multiplicação",null],[1,"Preenche o espaço em branco com o número adequado: 9 × 4 = 4 × □, □ = ______.","9",[],"Pela propriedade comutativa da multiplicação, 9 × 4 = 4 × 9 = 36, logo preenche com 9. | Critério de correção: Responder 36 (escrever o produto em vez do fator) vale 0 pontos.","fill","Propriedade comutativa da multiplicação",null],[1,"Observa a imagem e preenche os espaços em branco:\n(a) ______ grupos de ______; (b) Multiplicação: ______ × ______ = ______ estrelas.","(a) 5 grupos de 6; (b) 6 × 5 = 30 estrelas (5 × 6 também é aceite em HK)",[],"Há 6 estrelas em cada prato e 5 pratos ao todo, o que faz 5 grupos de 6: 6 × 5 = 30 estrelas. | Critério de correção: Todos os espaços têm de estar corretos para pontuar.","fill","Conceito de elementos por grupo × número de grupos",{"kind":"equal_groups","groups":5,"perGroup":6,"item":"star"}],[2,"Preenche os espaços em branco com dois números adequados (não podem ser 0): 8 × ______ = 4 × ______","ex.: 1 e 2 (ou 2 e 4, 3 e 6, 4 e 8, etc., em que o segundo número é o dobro do primeiro)",[],"Como 8 é o dobro de 4, quando o fator da esquerda é k, o fator da direita tem de ser 2k (ex.: 8 × 3 = 4 × 6 = 24). | Critério de correção: Atribuir pontos por qualquer par não nulo que torne ambos os lados iguais.","fill","Equivalência de duplicar e reduzir a metade",null],[1,"Cada caixa de lápis de cera tem 50 lápis. A biblioteca comprou 6 caixas. Há ______ grupos de 50, o que dá ______ lápis de cera no total.","6; 300",[],"6 caixas significam 6 grupos de 50; 50 × 6 = 300 lápis de cera. | Critério de correção: 1 ponto por cada espaço.","fill","Múltiplos de 50 e 100",null],[2,"Um livro de histórias científicas tem 135 páginas. Um livro de histórias policiais tem mais 48 páginas do que o livro de histórias científicas. Quantas páginas têm os dois livros juntos?","318 páginas",[],"Primeiro encontra o número de páginas do livro de histórias policiais: 135 + 48 = 183 (páginas)\nTotal de páginas dos dois livros: 135 + 183 = 318 (páginas)\n(Ou expressão horizontal: 135 + 48 + 135 = 318)\nResposta: Os dois livros têm 318 páginas juntos. | Critério de correção: Os alunos esquecem-se com muita frequência de somar o primeiro livro (respondendo apenas 183 páginas), perdendo pontos na expressão horizontal ou recebendo apenas pontos parciais pelos passos.","word","Comparação em dois passos seguida de soma",null],[2,"O Chun Hei e 5 colegas compram cada um um pacote de sumo que custa $8. Têm de pagar $______ no total.","48",[],"O Chun Hei mais 5 colegas perfazem 1 + 5 = 6 pessoas no total; $8 × 6 = $48. | Critério de correção: Responder 40 (esquecendo-se de contar o próprio Chun Hei) vale 0 pontos.","fill","Quantidade oculta: protagonista e N amigos",null],[2,"A Lok Yi pratica 6 peças de piano todos os dias. Quantas peças pratica numa semana?","42 peças",[],"Uma semana tem 7 dias.\nNúmero de peças praticadas numa semana: 6 × 7 = 42 (peças)\nResposta: Ela pratica 42 peças numa semana. | Critério de correção: Expressão horizontal 6 × 7 = 42 (peças), com frase de resposta completa e unidade.","word","Quantidade oculta: uma semana",null],[2,"Uma caixa de rolinhos de ovo contém 8 rolinhos e custa $15. O pai comprou 4 caixas. Quantos rolinhos de ovo comprou ao todo?","32 rolinhos de ovo",[],"A pergunta pede «quantos rolinhos de ovo», pelo que o preço $15 é informação redundante.\nTotal de rolinhos de ovo comprados: 8 × 4 = 32 (rolinhos de ovo)\nResposta: Ele comprou 32 rolinhos de ovo ao todo. | Critério de correção: Calcular erradamente 15 × 4 vale 0 pontos na questão toda.","word","Distrator de informação redundante: preço vs. quantidade",null],[3,"Há uma fila de 9 candeeiros de rua ao longo de um caminho no parque, com 5 metros entre cada dois candeeiros adjacentes. A distância do 1.º candeeiro ao 9.º candeeiro é de ______ metros.","40",[],"Existem 9 - 1 = 8 intervalos entre 9 candeeiros de rua; 5 × 8 = 40 metros. | Critério de correção: O erro mais comum é calcular 5 × 9 = 45 metros (0 pontos).","fill","Problema de intervalos tipo plantação de árvores (N - 1)",null]],"MATH-P2-11-NOTES":[[2,"O Tsz Long, de 8 anos, visita um aquário com o pai e a mãe. Um bilhete de adulto custa $295 e um bilhete de criança custa $160. Quanto tem de pagar a família do Tsz Long pelos bilhetes ao todo?","$750",[],"«8 anos» apenas indica que o Tsz Long precisa de um bilhete de criança; o pai e a mãe são 2 adultos.\nQuantia total a pagar: 295 + 295 + 160 = 750 (dólares)\nResposta: A família do Tsz Long tem de pagar $750 pelos bilhetes ao todo. | Critério de correção: Erros comuns incluem somar apenas 1 bilhete de adulto (295 + 160) ou somar 8 por engano.","word","Quantidade oculta: membros da família; informação redundante: idade",null],[3,"Um pão de ananás custa $6. Há agora uma promoção «Compre 5, leve 1 grátis». O irmão mais velho quer comprar 6 pães de ananás. Só precisa de pagar $______.","30",[],"Comprar 5 pães dá direito a 1 pão grátis (6 pães no total), pelo que só precisa de pagar por 5 pães: $6 × 5 = $30. | Critério de correção: Responder 36 vale 0 pontos.","fill","Lógica de promoção Compre N, Leve 1 Grátis",null],[1,"$24.60 é igual a ______ dólares e ______ moedas de 10 cêntimos.","24, 6",[],"O número antes do ponto decimal é 24 dólares e o primeiro algarismo após o ponto decimal (.60 = 60 cêntimos) equivale a 6 moedas de 10 cêntimos. | Critério de correção: Escrever 60 em vez de 6 para as moedas de 10 cêntimos vale 0 pontos.","fill","Conversão de etiquetas decimais de preço para dólares e unidades de 10 cêntimos",null],[1,"Um pacote de leite custa $20. A Siu Ki paga usando apenas moedas de $5. Ela precisa de pagar com ______ moedas de $5.","4",[],"5 × 4 = 20, pelo que precisa de pagar com 4 moedas de $5. | Critério de correção: Atribuir a pontuação máxima pela resposta correta.","fill","Contagem de moedas necessárias",null],[1,"Um pacote de leite fresco custa $14 e uma sanduíche custa $19 cada. A mãe paga $50 para comprar um pacote de leite fresco e uma sanduíche. Quanto troco deve receber?","$17",[],"Troco que deve receber:\n50 - 14 - 19 = 17 (dólares)\nResposta: Ela deve receber $17 de troco. | Critério de correção: Tem de referir «troco»; a expressão horizontal tem de estar correta para pontuar.","word","Subtração sucessiva em dois passos para calcular o troco",null],[2,"Uma mochila custa $288, uma garrafa de água custa $165 e uma lancheira custa $215. O Tsz Hin tem $400. Quais os dois artigos que pode comprar ao mesmo tempo?","Garrafa de água e lancheira",[],"Verifica cada par: mochila + garrafa de água = $453 (ultrapassa $400); mochila + lancheira = $503 (ultrapassa $400); garrafa de água + lancheira = $165 + $215 = $380 (≤ $400). | Critério de correção: Ambos os artigos têm de estar corretos para pontuar.","fill","Verificação de combinação dentro do orçamento",null]],"MATH-P2-08-METER":[[2,"Preenche os espaços em branco usando unidades simples ou compostas: (a) 4 m 7 cm = ______ cm; (b) 325 cm = ______ m ______ cm.","(a) 407; (b) 3, 25",[],"1 m = 100 cm. (a) 400 + 7 = 407 cm; (b) 325 = 300 + 25 = 3 m 25 cm. | Critério de correção: Em (a), os alunos escrevem muito facilmente 47 cm (esquecendo o zero marcador de posição); todas as partes de cada alínea têm de estar corretas.","fill","Conversão de unidades mistas com zero marcador de posição",null],[1,"Preenche os espaços em branco com unidades de comprimento adequadas (cm / m): (a) A porta da sala de aula tem cerca de 210 ______ de altura; (b) Um campo de basquetebol oficial tem cerca de 28 ______ de comprimento.","(a) cm; (b) m",[],"Uma porta tem cerca de 2 m de altura, o que equivale a cerca de 210 cm (210 m seria demasiado alto); um campo de basquetebol tem cerca de 28 m de comprimento. | Critério de correção: 1 ponto por cada espaço; devem ser usadas unidades métricas padrão (centímetros / metros).","fill","Noção real de comprimento (centímetros vs. metros)",null],[1,"Qual dos seguintes instrumentos de medição é o mais adequado para medir o comprimento da pista de atletismo do recreio da escola?","Roda de medição (odómetro manual)",["Régua de centímetros","Régua de um metro","Fita métrica"],"A pista de atletismo de um recreio é comprida e tem curvas, pelo que uma roda de medição (odómetro manual) é o instrumento mais adequado para a medir. | Critério de correção: Atribuir a pontuação máxima por escolher Roda de medição (odómetro manual).","mc","Escolha do instrumento de medição adequado",null],[2,"Observa atentamente o esquema da régua:\n(a) A caneta de feltro mede ______ cm de comprimento; (b) O clipe é ______ cm mais curto do que a caneta de feltro.","(a) 9; (b) 5",[],"A caneta de feltro começa nos 2 cm em vez de 0 cm, pelo que o seu comprimento é 11 - 2 = 9 cm; a diferença é 9 - 4 = 5 cm. | Critério de correção: Ler diretamente a marca final de 11 cm em (a) vale 0 pontos.","fill","Medição a partir de uma marca diferente de zero numa régua",{"kind":"ruler_measure","rulerMaxCm":15,"items":[{"name":"Caneta de feltro","startCm":2,"endCm":11},{"name":"Clipe","startCm":0,"endCm":4}]}],[1,"Um dos pés do Ming Hin mede cerca de 18 cm de comprimento. Ele mede o comprimento de uma sapateira usando os pés e obtém exatamente 5 comprimentos de pé. A sapateira mede cerca de ______ cm de comprimento.","90",[],"18 × 5 = 90 (ou 18 + 18 + 18 + 18 + 18 = 90) cm. | Critério de correção: Atribuir a pontuação máxima pela resposta correta.","fill","Estimar comprimentos usando uma unidade improvisada",null],[1,"Ordena os seguintes objetos do mais espesso para o mais fino pela sua espessura real (escreve as letras; todos têm de estar corretos para pontuar):\nA. Caixa de lenços  B. Cartão Octopus  C. Manual de Matemática","A > C > B",[],"Uma caixa de lenços é a mais espessa, seguida de um manual de Matemática, e um cartão Octopus é o mais fino. | Critério de correção: Todos têm de estar corretos para pontuar.","fill","Ordenação por espessura real; tudo-ou-nada",null]],"MATH-P2-09-TIME3":[[1,"Escreve as horas mostradas no mostrador do relógio:\n______ : ______ (em horas e minutos)","4:48 (4 horas e 48 minutos)",[],"O ponteiro das horas já passou do 4 mas ainda não chegou ao 5, logo a hora é 4; o ponteiro dos minutos está 3 pequenas divisões depois do 9 (45 minutos), o que corresponde a 48 minutos. | Critério de correção: Os alunos leem muito facilmente 5:48 por engano (0 pontos na questão toda).","fill","Ler erradamente a hora seguinte quando o ponteiro dos minutos está perto do 12",{"kind":"analog_clock","hour":4,"minute":48}],[1,"A Sze Wing começou a tomar o pequeno-almoço às 7:16 a.m. e terminou às 7:49 a.m. Ela demorou ______ minutos a tomar o pequeno-almoço.","33",[],"49 - 16 = 33 minutos. | Critério de correção: Atribuir a pontuação máxima pela resposta correta.","fill","Intervalo de tempo dentro da mesma hora",null],[1,"1 hora e 35 minutos é igual a ______ minutos no total.","95",[],"1 hora = 60 minutos; 60 + 35 = 95 minutos. | Critério de correção: Usar erradamente a base 100 e escrever 135 minutos vale 0 pontos.","fill","Conversão de horas para minutos (base 60)",null]],"MATH-P2-10-AMPM":[[2,"Um concerto começa às `11:25 a.m.` e dura 1 hora e 45 minutos. O concerto termina às ______ (inclui a.m. ou p.m.).","1:10 p.m.",[],"25 min + 45 min = 70 min = 1 hora e 10 minutos; 11:00 a.m. + 1 hora + 1 hora e 10 minutos = 1:10 p.m. | Critério de correção: Todas as partes têm de estar corretas; esquecer de mudar a.m. para p.m. perde pontos ou vale 0.","fill","Passagem pelo meio-dia (a.m. para p.m.) e transporte em base 60",null],[1,"(a) 2024 é um ano bissexto. Este ano tem ______ dias, fevereiro tem ______ dias e o próximo ano bissexto é ______.\n(b) O primeiro dia da semana é ______; o fim do dia ocorre às 12 horas da ______ (preenche com «meio-dia» ou «meia-noite»).","(a) 366, 29, 2028; (b) domingo, meia-noite",[],"Um ano bissexto tem 366 dias (29 dias em fevereiro) e ocorre de 4 em 4 anos (2024 + 4 = 2028); o primeiro dia da semana é domingo; as 12 horas da meia-noite marcam o fim do dia. | Critério de correção: 1 ponto por cada espaço.","fill","Ano comum, ano bissexto e factos do calendário",null],[2,"A escola realiza uma feira do livro de 4 dias com início a 14 de maio. O último dia da feira do livro é ______.","17 de maio",[],"Contando inclusivamente: 14, 15, 16 e 17 de maio perfazem 4 dias (14 + 4 - 1 = 17). | Critério de correção: Os alunos respondem mais frequentemente 18 de maio (14 + 4), o que vale 0 pontos.","fill","Contagem inclusiva de dias (somar dias menos 1)",null],[3,"O Museu da Ciência está encerrado para manutenção de 30 de julho a 2 de agosto. O Museu da Ciência está encerrado durante ______ dias no total.","4",[],"Julho é um mês de 31 dias, pelo que as datas de encerramento são 30 de julho, 31 de julho, 1 de agosto e 2 de agosto, perfazendo 4 dias no total. | Critério de correção: Lembra-te de que julho tem 31 dias (tratá-lo como tendo 30 dias faz faltar 1 dia).","fill","Contagem inclusiva de dias entre meses diferentes",null],[2,"Observa o calendário de maio de 2026 (1 de maio é uma sexta-feira, com 31 dias no mês):\n(a) O segundo sábado deste mês é ______;\n(b) Há ______ sextas-feiras em maio.","(a) 9 de maio; (b) 5",[],"1 de maio é sexta-feira, pelo que os sábados são 2, 9, 16, 23 e 30 de maio (o segundo é 9 de maio); as sextas-feiras são 1, 8, 15, 22 e 29 de maio, perfazendo 5 sextas-feiras no total. | Critério de correção: Cada alínea tem de estar totalmente correta para pontuar.","fill","Raciocínio de dias da semana no calendário; tudo-ou-nada",{"kind":"calendar_month","year":2026,"month":5,"firstWeekday":5,"days":31}]],"MATH-P2-14-PERP":[[1,"Observa atentamente as seguintes letras: `H  O  P  T  S  B` (todas têm de estar corretas para pontuar)\n(a) Letras formadas apenas por linhas retas: ______; (b) Letras formadas por linhas retas e linhas curvas: ______.","(a) H, T; (b) P, B",[],"H e T são formadas apenas por linhas retas; O e S são formadas apenas por linhas curvas; P e B contêm tanto linhas retas como linhas curvas. | Critério de correção: Faltar ou acrescentar qualquer letra extra numa alínea vale 0 pontos.","fill","Classificação tudo-ou-nada",null],[1,"Escreve todas as letras abaixo que contêm linhas perpendiculares (todas têm de estar corretas para pontuar): `A  E  L  N  H  S`","E, L, H",[],"E, L e H contêm todas linhas horizontais e verticais que se encontram em ângulo reto (linhas perpendiculares); A e N têm linhas inclinadas que se encontram, e S é curva. | Critério de correção: Todas têm de estar corretas para pontuar.","fill","Identificar linhas perpendiculares",null]],"MATH-P2-13-ANGLES":[[1,"Compara as amplitudes dos três ângulos abaixo e ordena-os do maior para o menor (escreve as letras; todos têm de estar corretos para pontuar):\n______ > ______ > ______","B > C > A",[],"A amplitude de um ângulo depende da abertura entre os dois lados, e não do comprimento dos lados. Ângulo obtuso B (125°) > ângulo reto C (90°) > ângulo agudo A (55°). | Critério de correção: Todos têm de estar corretos para pontuar; o ângulo agudo é intencionalmente desenhado com lados mais compridos para testar a verdadeira compreensão conceptual.","fill","A amplitude do ângulo é independente do comprimento dos lados; tudo-ou-nada",{"kind":"angle_compare","angles":[{"label":"A","deg":55},{"label":"B","deg":125},{"label":"C","deg":90}]}],[1,"Observa o quadrilátero na figura:\nEsta figura tem ______ ângulo(s) reto(s), ______ ângulo(s) agudo(s) e ______ ângulo(s) obtuso(s).","2, 1, 1",[],"Os ângulos superior esquerdo e inferior esquerdo são ângulos retos (2), o ângulo superior direito é um ângulo obtuso (1) e o ângulo inferior direito é um ângulo agudo (1). | Critério de correção: 1 ponto por cada espaço.","fill","Contagem de ângulos internos por tipo num polígono",{"kind":"polygon_angles","shape":"right_trapezium","rightAngles":2,"obtuse":1,"acute":1}],[2,"A qual das seguintes horas certas é que o ponteiro das horas e o ponteiro dos minutos de um relógio formam um ângulo agudo?","2 horas",["3 horas","5 horas","6 horas"],"Às 2 horas, os ponteiros estão separados por 2 divisões grandes (60°, ângulo agudo); às 3 horas formam um ângulo reto de 90°; às 5 horas formam um ângulo obtuso de 150°; às 6 horas formam um ângulo raso de 180°. | Critério de correção: Atribuir a pontuação máxima por escolher 2 horas.","mc","Ângulos agudos, retos e obtusos formados pelos ponteiros do relógio",{"kind":"clock_angle_mc","clocks":["2:00","3:00","5:00","6:00"]}]],"MATH-P2-15-QUADS":[[1,"Uma pirâmide pentagonal tem ______ faces no total. A sua base é um ______ e todas as suas faces laterais são ______.","6, pentágono, triângulos",[],"Uma pirâmide de n lados na base tem n + 1 faces (1 base poligonal de n lados + n faces laterais triangulares), pelo que uma pirâmide pentagonal tem 6 faces. | Critério de correção: 1 ponto por cada espaço.","fill","Número de faces e forma da base de uma pirâmide",null],[1,"Um prisma hexagonal tem ______ faces no total. Ambas as suas bases são ______ e as suas faces laterais são ______.","8, hexágonos, retângulos (ou quadriláteros)",[],"Um prisma de n lados na base tem n + 2 faces (2 bases poligonais de n lados + n faces laterais retangulares), pelo que um prisma hexagonal tem 8 faces. | Critério de correção: 1 ponto por cada espaço.","fill","Número de faces e propriedades das bases/faces laterais de um prisma",null],[2,"Numa aula de trabalhos manuais, há 1 cartão hexagonal e 6 cartões triangulares. Juntando-os exatamente, que sólido geométrico (figura 3D) formam? Uma ______.","pirâmide hexagonal",[],"1 hexágono como base e 6 triângulos como faces laterais formam uma pirâmide hexagonal. | Critério de correção: Tem de escrever claramente «pirâmide hexagonal» (escrever apenas «pirâmide» não obtém a pontuação máxima).","fill","Identificar um sólido geométrico a partir das suas faces planas",{"kind":"net_parts_3d","faces":["hexagon","triangle","triangle","triangle","triangle","triangle","triangle"]}],[1,"Qual dos seguintes sólidos geométricos (figuras 3D) tem «apenas uma superfície curva e nenhuma face plana» e pode rolar em qualquer direção?","Esfera",["Cilindro","Cone","Prisma triangular"],"Um cilindro tem 2 faces planas e 1 superfície curva; um cone tem 1 face plana e 1 superfície curva; apenas uma esfera tem unicamente uma superfície curva. | Critério de correção: Atribuir a pontuação máxima por escolher Esfera.","mc","Superfícies curvas e propriedades de rolamento de sólidos 3D",null],[1,"Observa as figuras e classifica-as (todas têm de estar corretas para pontuar):\n(a) Quadriláteros: ______; (b) Pentágonos: ______; (c) Hexágonos: ______.","(a) B, E; (b) C; (c) D",[],"Tanto um quadrado como um retângulo têm 4 lados retos, pelo que ambos são quadriláteros (seguindo a definição inclusiva de HK). | Critério de correção: Omitir o quadrado B em (a) vale 0 pontos.","fill","Definição inclusiva de conjunto: um quadrado é um quadrilátero",{"kind":"shape_classify","shapes":["circle","square","pentagon","hexagon","rectangle","triangle"]}]],"MATH-P2-16-COMPASS":[[1,"A Sum Yu está de pé virada para oeste. As suas costas estão viradas para ______.","este",[],"Este é oposto a oeste, e sul é oposto a norte; ao estar virada para oeste, as suas costas ficam viradas para este. | Critério de correção: Atribuir a pontuação máxima pela resposta correta.","fill","Pontos cardeais opostos",null],[2,"O Long Hin está virado para este. Depois de rodar um ângulo reto para a sua direita, ficará virado para ______.","sul",[],"A ordem no sentido dos ponteiros do relógio é norte → este → sul → oeste. Virado para este e rodando para a direita (sentido horário) 90°, passa a ficar virado para sul. | Critério de correção: Atribuir a pontuação máxima pela resposta correta; os alunos confundem frequentemente virar à esquerda com virar à direita.","fill","Ponto cardeal após um quarto de volta à esquerda/direita",null],[2,"Observa o mapa do bairro (o norte fica em cima):\n[Fila superior: Biblioteca, Parque, Piscina | Fila do meio: Correios, Praça Central, Escola | Fila inferior: Padaria, Estação de Metro, Supermercado]\n(a) A Escola fica a ______ da Praça Central;\n(b) A Praça Central fica a ______ da Estação de Metro;\n(c) A Siu Ching parte da Padaria, anda 1 quadrícula para este e depois 2 quadrículas para norte. Ela chega ao ______.","(a) este; (b) norte; (c) Parque",[],"(a) Tomando a Praça Central como referência, a Escola fica à direita, ou seja, a este; (b) Tomando a Estação de Metro como referência, a Praça Central fica acima, ou seja, a norte; (c) A partir da Padaria, andando para este chega à Estação de Metro e depois andando 2 quadrículas para norte passa pela Praça Central e chega ao Parque. | Critério de correção: 1 ponto por cada alínea; em (b), um erro comum é inverter o ponto de referência e responder «sul».","fill","Armadilha de inversão do ponto de referência",{"kind":"grid_map_4dir","northArrow":"up","grid":[["Biblioteca","Parque","Piscina"],["Correios","Praça Central","Escola"],["Padaria","Estação de Metro","Supermercado"]]}]],"MATH-P2-17-PICTO":[[1,"Observa atentamente o pictograma «Atividades Extracurriculares Favoritas da Turma 2B» (cada ícone representa 1 aluno): Badminton 7, Desenho 9, Natação 6, Xadrez 4, Ciclismo 5.\n(a) A atividade mais popular é ______, com ______ alunos;\n(b) Há mais ______ alunos a gostar de Desenho do que de Xadrez;\n(c) Há ______ alunos na Turma 2B no total.","(a) Desenho, 9; (b) 5; (c) 31",[],"(a) A atividade mais popular é Desenho (9 alunos); (b) 9 - 4 = 5 alunos; (c) 7 + 9 + 6 + 4 + 5 = 31 alunos. | Critério de correção: 1 ponto por cada espaço.","fill","Somar a frequência total sem omitir nenhuma categoria",{"kind":"pictogram_1to1","title":"Atividades Extracurriculares Favoritas da Turma 2B","unitPerIcon":1,"items":[{"label":"Badminton","count":7},{"label":"Desenho","count":9},{"label":"Natação","count":6},{"label":"Xadrez","count":4},{"label":"Ciclismo","count":5}]}],[3,"Observa o pictograma da banca de fruta (cada ícone representa 1 fruta: Maçãs 8, Laranjas 6, Peras 5, Mangas 9). Se forem vendidas mais 4 laranjas à tarde, que tipo de fruta tem o maior total de vendas em todo o dia? Quantas são vendidas no total?","Laranjas, 10",[],"Foram vendidas inicialmente 6 laranjas; somando mais 4 à tarde obtêm-se 10 laranjas, ultrapassando as mangas (9) para se tornar a mais vendida. | Critério de correção: Ambas as partes têm de estar corretas para pontuar.","fill","Pictograma combinado com raciocínio condicional",{"kind":"pictogram_1to1","title":"Frutas Vendidas na Banca de Fruta de Manhã","unitPerIcon":1,"items":[{"label":"Maçãs","count":8},{"label":"Laranjas","count":6},{"label":"Peras","count":5},{"label":"Mangas","count":9}]}]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P2"][tid] = B["P2"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P2"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "pt") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
