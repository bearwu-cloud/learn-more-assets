(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['pt']=r.LM_MATH_BANKS_BY_LANG['pt']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 1 Math Bank (15 Topics x 20 Templates = 300 Parameterized HK Exam Templates) */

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
      var vals = [tens, ones], lbls = ['D', 'U'];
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
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="37" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">' + (objName || 'Lápis de cera') + '</text>' +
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
        '<text x="14" y="14" font-size="10" font-weight="800" fill="#0284C7">← Esquerda</text>' +
        '<text x="270" y="14" text-anchor="end" font-size="10" font-weight="800" fill="#DC2626">Direita →</text>' +
        cells +
      '</svg>';
    },

    // 9. 精簡月曆表（3 星期顯示 1–14 日，清晰易讀）
    miniCal: function (title, startDow) {
      var dows = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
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
  var B = root.LM_MATH_BANKS_BY_LANG['pt'];
  B.P1 = B.P1 || {};

  // =========================================================================
  // 01. MATH-P1-01-NUM20：1 至 20 的認識（順倒數與單雙數，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-01-NUM20'] = [
    function () { // T01 看十格盒點數（11–19，附 SVG）
      var n = H.ri(11, 19);
      return H.mkQ(1, 'Observa o quadro de 10 na figura. Quantos pontos há no total?',
        n + ' pontos', [(n + 1) + ' pontos', (n - 1) + ' pontos', (n - 10) + ' pontos'],
        'O quadro da esquerda tem 10 pontos completos e o da direita tem ' + (n - 10) + ' pontos, perfazendo ' + n + ' pontos.',
        { mode: 'fill', svg: H.SVG1.tenFrame(n) });
    },
    function () { // T02 順數填漏空（1–20）
      var start = H.ri(8, 16);
      return H.mkQ(1, 'Completa a sequência crescente: ' + start + ', ' + (start + 1) + ', □, ' + (start + 3) + ', que número deve estar em □?',
        String(start + 2), [String(start + 1), String(start + 3), String(start + 4)],
        'Contando de 1 em 1 (crescente): ' + (start + 1) + ' é seguido por ' + (start + 2) + '。', { mode: 'fill' });
    },
    function () { // T03 倒數填漏空
      var start = H.ri(12, 20);
      return H.mkQ(1, 'Completa a sequência decrescente: ' + start + ', ' + (start - 1) + ', ' + (start - 2) + ', □. Que número deve estar em □?',
        String(start - 3), [String(start - 1), String(start - 4), String(start + 1)],
        'Contando regressivamente de 1 em 1, obtém-se ' + (start - 3) + '。', { mode: 'fill' });
    },
    function () { // T04 辨認單數（附十格盒概念）
      var odd = H.pick([7, 9, 11, 13, 15, 17, 19]);
      return H.mkQ(1, 'Qual dos seguintes números é «ímpar»?',
        String(odd), [String(odd + 1), String(odd - 1), String(odd === 19 ? 14 : odd + 3)],
        'Um número ímpar deixa 1 de resto ao agrupar de 2 em 2 (algarismo das unidades é 1, 3, 5, 7 ou 9), logo ' + odd + ' é ímpar.', { mode: 'mc' });
    },
    function () { // T05 辨認雙數
      var even = H.pick([6, 8, 10, 12, 14, 16, 18, 20]);
      return H.mkQ(1, 'Qual dos seguintes números é «par»?',
        String(even), [String(even - 1), String(even === 20 ? 17 : even + 1), String(even === 6 ? 9 : even - 3)],
        'Um número par não deixa resto ao agrupar de 2 em 2 (algarismo das unidades é 0, 2, 4, 6 ou 8), logo ' + even + ' é par.', { mode: 'mc' });
    },
    function () { // T06 兩個兩個順數（雙數跳數）
      var start = H.pick([4, 6, 8, 10, 12]);
      return H.mkQ(1, 'Conta de 2 em 2 (crescente): ' + start + ', ' + (start + 2) + ', ' + (start + 4) + ', □. Que número deve estar em □?',
        String(start + 6), [String(start + 5), String(start + 8), String(start + 7)],
        'Somando 2 de cada vez: ' + (start + 4) + ' + 2 = ' + (start + 6) + '。', { mode: 'fill' });
    },
    function () { // T07 兩個兩個順數（單數跳數）
      var start = H.pick([3, 5, 7, 9, 11]);
      return H.mkQ(1, 'Complete seguindo o padrão dos números ímpares: ' + start + ', ' + (start + 2) + ', ' + (start + 4) + ', □. Que número deve estar em □?',
        String(start + 6), [String(start + 5), String(start + 7), String(start + 8)],
        'Números ímpares consecutivos aumentam de 2 em 2: ' + (start + 4) + ' + 2 = ' + (start + 6) + '。', { mode: 'fill' });
    },
    function () { // T08 比較兩數大小（20 以內）
      var a = H.ri(11, 16), b = a + H.ri(2, 4);
      return H.mkQ(1, 'Entre os quatro números "' + a + ', ' + b + ', 9, ' + (a - 2) + '", qual é o 【maior】?',
        String(b), [String(a), '9', String(a - 2)],
        'Na contagem crescente, quanto mais à frente está o número, maior ele é; ' + b + ' é o maior.', { mode: 'mc' });
    },
    function () { // T09 找相鄰的「前面一個數」和「後面一個數」
      var n = H.ri(11, 19);
      return H.mkQ(1, 'Quais são os dois números consecutivos imediatamente antes e depois de "' + n + '"?',
        (n - 1) + ' e ' + (n + 1), [(n - 2) + ' e ' + (n + 2), n + ' e ' + (n + 1), (n - 1) + ' e ' + (n + 2)],
        'O número anterior é ' + n + ' − 1 = ' + (n - 1) + ' e o número seguinte é ' + n + ' + 1 = ' + (n + 1) + '。', { mode: 'mc' });
    },
    function () { // T10 1 個十和幾個一組成 11–19
      var u = H.ri(2, 9);
      return H.mkQ(1, 'Quanto formam 1 dezena e ' + u + ' unidades?',
        String(10 + u), [String(u * 10 + 1), String(1 + u), String(20 - u)],
        '10 + ' + u + ' = ' + (10 + u) + '。', { mode: 'fill' });
    },
    function () { // T11 20 裏面有幾個十
      return H.mkQ(1, 'Quantas "dezenas" formam o número "20"?',
        '2 dezenas', ['20 dezenas', '1 dezena', '10 dezenas'],
        '10 + 10 = 20, logo 20 é formado por 2 dezenas.', { mode: 'mc' });
    },
    function () { // T12 中國數字讀寫 11–19
      var pack = H.pick([['14', 'catorze', 'quarenta', 'um dez quatro', 'onze'], ['17', 'dezessete', 'setenta', 'um sete', 'onze'], ['19', 'dezenove', 'noventa', 'um nove', 'doze']]);
      return H.mkQ(1, 'Escreva "' + pack[0] + '" por extenso:',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[0] + ' lê-se "' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 數一數介乎 A 與 B 之間有幾個單數／雙數
      return H.mkQ(2, 'Entre 1 e 10 (incluindo 1 e 10), quantos números "pares" existem?',
        '5 números', ['4 números', '6 números', '10 números'],
        'Os números pares são 2, 4, 6, 8 e 10 — exatamente 5 números!',
        { mode: 'fill', trap: 'Esqueceu de contar o último número (10) ao contar pares no intervalo' });
    },
    function () { // T14 [陷阱] 「比 15 大、比 19 小」的單數是哪一個？
      return H.mkQ(2, 'Há um número maior que 15 e menor que 19 que é "ímpar". Qual é esse número?',
        '17', ['16', '18', '15'],
        'Entre 15 e 19 estão 16, 17 e 18; apenas 17 é ímpar!',
        { mode: 'fill', trap: 'Filtrar números pares/ímpares dentro de um intervalo' });
    },
    function () { // T15 [陷阱] 區分「基數（共有幾個）」與「序數（第幾個）」！（附十格盒／排隊概念）
      return H.mkQ(2, '8 crianças estão na fila para comprar sorvete. Lucas está em "5.º lugar". Quantas crianças estão 【na frente】 de Lucas?',
        '4 crianças', ['5 crianças', '3 crianças', '8 crianças'],
        'Estar em 5.º lugar significa que há 5 - 1 = 4 crianças na frente (1.ª, 2.ª, 3.ª e 4.ª)!',
        { mode: 'fill', trap: 'Na posição N, há N - 1 pessoas na frente' });
    },
    function () { // T16 [陷阱] 排隊後面有幾人（共 12 人排第 5，後面有 12－5 ＝ 7 人！）
      var tot = H.ri(11, 15), pos = H.ri(4, 7), behind = tot - pos;
      return H.mkQ(2, tot + ' crianças estão em fila. Sofia está na posição ' + pos + ' contando da frente. Quantas crianças estão 【atrás】 de Sofia?',
        behind + ' crianças', [(behind + 1) + ' crianças', (pos - 1) + ' crianças', pos + ' crianças'],
        'Subtraia Sofia e as ' + pos + ' pessoas na frente dela: ' + tot + ' − ' + pos + ' = ' + behind + ' crianças!',
        { mode: 'fill', trap: 'Pessoas atrás na fila = total menos a posição' });
    },
    function () { // T17 [陷阱] 兩個兩個倒數（如 18、16、14、□）
      var start = H.pick([16, 18, 20]);
      return H.mkQ(2, '【Contar de trás para frente】 de 2 em 2: ' + start + ', ' + (start - 2) + ', ' + (start - 4) + ', □. Que número deve estar em □?',
        String(start - 6), [String(start - 5), String(start - 2 + 4), String(start - 8)],
        'Na contagem regressiva, subtrai-se 2 a cada passo: ' + (start - 4) + ' − 2 = ' + (start - 6) + ' (cuidado para não somar 2 como na contagem crescente!).',
        { mode: 'fill', trap: 'Confundiu contagem regressiva de saltos com contagem crescente' });
    },
    function () { // T18 [陷阱] 排序：四個數由【大至小】排（全對才給分）
      return H.mkQ(2, 'Ordene "13, 9, 20, 16" do 【maior para o menor】 (só pontua se acertar tudo):',
        '20 ＞ 16 ＞ 13 ＞ 9', ['9 ＜ 13 ＜ 16 ＜ 20', '20 ＞ 13 ＞ 16 ＞ 9', '16 ＞ 20 ＞ 13 ＞ 9'],
        'Do maior para o menor: 20 > 16 > 13 > 9 (atenção: a questão pede do maior para o menor!).',
        { mode: 'mc', trap: 'Não observou a ordem do maior para o menor' });
    },
    function () { // T19 [高階] 排隊求總人數（前面有 a 人、後面有 b 人，勿忘加主角自己 1 人！）
      var front = H.ri(4, 7), back = H.ri(5, 8), tot = front + back + 1;
      return H.mkQ(3, '(Desafio) Crianças estão na fila para receber prêmios. Na frente de Miguel há ' + front + ' colegas e atrás dele há ' + back + ' colegas. Quantos colegas há 【ao todo】 nessa fila? (Não se esqueça de contar o próprio Miguel!)',
        tot + ' crianças', [(front + back) + ' crianças', (front + back - 1) + ' crianças', (tot + 1) + ' crianças'],
        front + ' + ' + back + ' + 1 (o próprio Miguel) = ' + tot + ' crianças!',
        { mode: 'word', trap: 'Esqueceu de somar o próprio personagem ao total da fila' });
    },
    function () { // T20 [高階] 從左數排第 a、從右數排第 b 求總人數（減去重複算的主角 1 次！）
      var L = H.ri(5, 8), R = H.ri(4, 7), tot = L + R - 1;
      return H.mkQ(3, '(Desafio) Os colegas estão em fila para uma foto. Contando da esquerda, Beatriz está na posição ' + L + ' e, contando da direita, Beatriz está na posição ' + R + ' . Quantos colegas há ao todo nessa fila? (Cuidado: Beatriz foi contada duas vezes!)',
        tot + ' crianças', [(L + R) + ' crianças', (L + R + 1) + ' crianças', (tot - 1) + ' crianças'],
        L + ' + ' + R + ' − 1 = ' + tot + ' colegas (Beatriz foi contada duas vezes, então subtraímos 1!).',
        { mode: 'word', trap: 'Ao somar posições da esquerda e da direita, subtrair 1 pela contagem dupla' });
    }
  ];

  // =========================================================================
  // 02. MATH-P1-02-BONDS：數的組合與分解（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-02-BONDS'] = [
    function () { // T01 10 的分與合（湊十好朋友！）
      var a = H.ri(2, 8), b = 10 - a;
      return H.mkQ(1, 'Decomponha 10 em duas partes: 10 pode ser decomposto em ' + a + ' e □. Quanto vale □?',
        String(b), [String(b + 1), String(b - 1), String(a)],
        a + ' e ' + b + ' formam 10.', { mode: 'fill' });
    },
    function () { // T02 10 以內合成（a 和 b 合成幾）
      var a = H.ri(3, 6), b = H.ri(2, 4), tot = a + b;
      return H.mkQ(1, a + ' e ' + b + ' formam quanto?',
        String(tot), [String(tot + 1), String(tot - 1), String(Math.abs(a - b) || 2)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T03 10 以內分解（tot 分成 a 和 □）
      var tot = H.ri(7, 9), a = H.ri(2, tot - 2), b = tot - a;
      return H.mkQ(1, tot + ' pode ser decomposto em ' + a + ' e quanto?',
        String(b), [String(b + 1), String(b - 1), String(tot + a)],
        tot + ' − ' + a + ' = ' + b + '。', { mode: 'fill' });
    },
    function () { // T04 11 至 18 的分解
      var tot = H.ri(11, 17), a = H.ri(4, 9), b = tot - a;
      return H.mkQ(1, tot + ' pode ser decomposto em ' + a + ' e quanto?',
        String(b), [String(b + 1), String(b - 1), String(b + 2)],
        a + ' + ' + b + ' = ' + tot + ', logo decompõe-se em ' + a + ' e ' + b + '。', { mode: 'fill' });
    },
    function () { // T05 雙數拆成兩個相同的數（如 14 ＝ 7 和 7）
      var half = H.ri(4, 9), tot = half * 2;
      return H.mkQ(1, tot + ' pode ser dividido igualmente em dois números iguais: ' + tot + ' = □ + □. Quanto vale □?',
        String(half), [String(half + 1), String(half - 1), String(tot - 2)],
        half + ' + ' + half + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T06 10 加上個位數的組合
      var u = H.ri(3, 8);
      return H.mkQ(1, '10 e ' + u + ' formam quanto?',
        String(10 + u), [String(10 - u), String(u * 10), String(11 + u)],
        '10 + ' + u + ' = ' + (10 + u) + '。', { mode: 'fill' });
    },
    function () { // T07 蘋果分裝兩個籃子
      var tot = H.ri(9, 14), a = H.ri(3, 6), b = tot - a;
      return H.mkQ(1, 'Há ' + tot + ' maçãs divididas entre uma cesta vermelha e uma amarela. Na cesta vermelha há ' + a + ' maçãs; quantas há na cesta amarela?',
        b + ' maçãs', [(b + 1) + ' maçãs', (b - 1) + ' maçãs', (tot + a) + ' maçãs'],
        tot + ' decompõe-se em ' + a + ' e ' + b + '; a cesta amarela tem ' + b + ' maçãs.', { mode: 'fill' });
    },
    function () { // T08 辨認哪一組合成指定數
      var tot = H.pick([12, 13, 15, 16]), a = H.ri(5, 8), b = tot - a;
      return H.mkQ(1, 'Qual dos pares de números abaixo soma exatamente "' + tot + '"?',
        a + ' e ' + b, [a + ' e ' + (b + 1), (a - 1) + ' e ' + b, (a + 1) + ' e ' + (b + 1)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'mc' });
    },
    function () { // T09 看十格盒找還差多少粒才湊滿 10（附 SVG）
      var n = H.ri(3, 8), need = 10 - n;
      return H.mkQ(1, 'Observe o quadro de 10 na figura: já há ' + n + ' bolinhas. Quantas faltam para completar 10?',
        need + ' pontos', [n + ' pontos', (need + 1) + ' pontos', (need - 1) + ' pontos'],
        'Conte os espaços vazios (ou calcule 10 - ' + n + ')= ' + need + ' pontos.',
        { mode: 'fill', svg: H.SVG1.tenFrame(n) });
    },
    function () { // T10 18 拆成 9 和 9
      var a = H.ri(6, 9), b = H.ri(6, 9), tot = a + b;
      return H.mkQ(1, a + ' e ' + b + ' juntos formam quanto?',
        String(tot), [String(tot - 1), String(tot + 1), String(tot - 2)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T11 連續拆兩份中的其中一份
      var tot = 15, a = H.ri(6, 9), b = tot - a;
      return H.mkQ(1, 'Divida 15 balas entre dois irmãos. O irmão mais velho fica com ' + a + ' balas; quantas balas a irmã mais nova recebe?',
        b + ' pontos', [(b + 1) + ' pontos', (b - 1) + ' pontos', (tot + a) + ' pontos'],
        '15 decompõe-se em ' + a + ' e ' + b + '; a irmã mais nova recebe ' + b + ' pontos.', { mode: 'fill' });
    },
    function () { // T12 判斷哪一組不能合成 10
      return H.mkQ(1, 'Qual dos pares de números abaixo 【não】 forma 10?',
        '4 e 7', ['3 e 7', '2 e 8', '4 e 6'],
        '4 + 7 = 11 ≠ 10; os outros três pares formam 10.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 把數分成 3 份（12 ＝ 3 ＋ 4 ＋ □）
      var tot = H.ri(12, 16), a = H.ri(3, 5), b = H.ri(3, 5), c = tot - a - b;
      return H.mkQ(2, 'Decomponha ' + tot + ' em três partes: ' + a + ', ' + b + ' e □. Que número deve ir no quadrado □?',
        String(c), [String(tot - a), String(a + b), String(c + 1)],
        'Primeiro some as duas partes conhecidas: ' + a + ' + ' + b + ' = ' + (a + b) + '; a terceira parte = ' + tot + ' − ' + (a + b) + ' = ' + c + '。',
        { mode: 'fill', trap: 'Esqueceu de subtrair a segunda parte na decomposição em três números' });
    },
    function () { // T14 [陷阱] 「5 分成兩份（每份至少 1）」共有幾種分法（計次序 vs 不計次序清楚說明）
      return H.mkQ(2, 'De quantas maneiras diferentes podemos dividir 6 balas entre o irmão mais velho e o irmão mais novo (cada um recebendo pelo menos 1 bala)?',
        '5 maneiras (1 e 5, 2 e 4, 3 e 3, 4 e 2, 5 e 1)', ['3 maneiras', '6 maneiras', '4 maneiras'],
        'O irmão mais velho pode ficar com 1, 2, 3, 4 ou 5 balas — 5 maneiras ao todo!',
        { mode: 'mc', trap: 'Distinguir todas as combinações ordenadas para duas pessoas' });
    },
    function () { // T15 [陷阱] 單數能不能平均分成兩個相等的整數？
      var odd = H.pick([9, 11, 13, 15]);
      return H.mkQ(2, 'É possível dividir ' + odd + ' bolinhas de gude igualmente entre duas pessoas (sem partir nenhuma), para que ambos fiquem com a mesma quantidade?',
        'Não, porque ' + odd + ' é ímpar e sempre sobrará 1 bolinha após dividir igualmente',
        ['Sim, cada pessoa recebe ' + Math.floor(odd / 2) + ' bolinhas sem sobrar nenhuma', 'Sim, porque números maiores que 10 podem ser divididos igualmente', 'Sim, cada pessoa recebe 5 bolinhas'],
        'Apenas números pares podem ser divididos em dois inteiros iguais; números ímpares sempre deixam resto 1!',
        { mode: 'mc', trap: 'Um número ímpar não pode ser dividido em duas partes inteiras iguais' });
    },
    function () { // T16 [陷阱] 拆數橋接：從 16 倒扣求原來拆前的數
      var a = H.ri(6, 9), b = H.ri(5, 8), tot = a + b;
      return H.mkQ(2, 'Um número pode ser decomposto em ' + a + ' e ' + b + '. Se o decompusermos em 10 e □, quanto vale □?',
        String(tot - 10), [String(tot), String(a), String(b)],
        'O número original é ' + a + ' + ' + b + ' = ' + tot + ', que se decompõe em 10 e ' + (tot - 10) + '!',
        { mode: 'fill', trap: 'Primeiro recompor o número original e depois decompor novamente' });
    },
    function () { // T17 [陷阱] 0 參與的組合（8 可以分成 8 和 0）
      var n = H.ri(6, 12);
      return H.mkQ(2, 'Há ' + n + ' lápis na caixa, todos guardados em uma bolsa vermelha e uma azul. Se na bolsa vermelha há ' + n + ' lápis, quantos há na bolsa azul?',
        '0 lápis', ['1 lápis', n + ' lápis', (n - 1) + ' lápis'],
        n + ' pode ser decomposto em ' + n + ' e 0; a bolsa azul está vazia (0 lápis).',
        { mode: 'fill', trap: 'Decomposição envolvendo o 0' });
    },
    function () { // T18 [陷阱] 兩盒蘋果一盒多 2 個（和差初步：10 拆成 6 和 4！）
      return H.mkQ(2, 'Divida 10 balas entre Lucas e Sofia, de modo que Lucas tenha "2 balas a mais" que Sofia. Quantas balas cada um recebe?',
        'Lucas 6 balas, Sofia 4 balas', ['Lucas 7 balas, Sofia 3 balas', 'Lucas 5 balas, Sofia 5 balas', 'Lucas 8 balas, Sofia 2 balas'],
        '6 + 4 = 10 e 6 - 4 = 2, cumprindo exatamente as condições!',
        { mode: 'mc', trap: 'Decomposição com condições (soma 10 e diferença 2)' });
    },
    function () { // T19 [高階] 12 拆成三個連續整數（3＋4＋5 ＝ 12！）
      var pack = H.pick([[9, '2, 3, 4', '1, 3, 5', '2, 2, 5', '3, 3, 3'], [12, '3, 4, 5', '2, 4, 6', '4, 4, 4', '2, 5, 5'], [15, '4, 5, 6', '3, 5, 7', '5, 5, 5', '3, 4, 8']]);
      return H.mkQ(3, '(Desafio) Usando "' + pack[0] + ' » como a soma de três «números inteiros consecutivos» (que diferem de 1 em 1). Quais são esses três números?',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[1] + ' têm diferença consecutiva de 1 e a soma é exatamente ' + pack[0] + '!',
        { mode: 'mc', trap: 'Decomposição em três inteiros consecutivos' });
    },
    function () { // T20 [高階] 雙重數字樹填數（A＋B＝13，B＋C＝11，知 B＝6 求 A＋C）
      var b = H.ri(4, 7), a = H.ri(4, 8), c = H.ri(3, 7);
      return H.mkQ(3, '(Desafio) Sabendo que ☆ + ● = ' + (a + b) + '，● + ▲ = ' + (b + c) + ', e ● = ' + b + '. Quanto vale ☆ + ▲?',
        String(a + c), [String(a), String(c), String(a + b + c)],
        '☆ = ' + (a + b) + ' − ' + b + ' = ' + a + '；▲ = ' + (b + c) + ' − ' + b + ' = ' + c + '；☆ + ▲ = ' + a + ' + ' + c + ' = ' + (a + c) + '!',
        { mode: 'word', trap: 'Substituição de símbolos em dois passos' });
    }
  ];

  // =========================================================================
  // 03. MATH-P1-03-ADD20：18 以內的加減法（湊十法與破十法，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-03-ADD20'] = [
    function () { // T01 9 加幾（湊十法）
      var b = H.ri(3, 9), ans = 9 + b;
      return H.mkQ(1, 'Calcula: 9 + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Fazer 10: decompõe ' + b + ' em 1 e ' + (b - 1) + '，9 + 1 = 10，10 + ' + (b - 1) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 8 加幾或 7 加幾（進位加）
      var a = H.pick([7, 8]), b = H.ri(5, 9), ans = a + b;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Fazer 10: ' + a + ' + ' + (10 - a) + ' = 10, mais ' + (b - (10 - a)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 十幾減 9（破十法）
      var a = H.ri(11, 18), ans = a - 9;
      return H.mkQ(1, 'Calcula: ' + a + ' − 9 =',
        String(ans), [String(ans + 1), String(ans - 1), String(ans + 2)],
        'Decompor a dezena: separa ' + a + ' em 10 e ' + (a - 10) + '，10 − 9 = 1，1 + ' + (a - 10) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 十幾減 8 或減 7（破十法）
      var b = H.pick([7, 8]), a = H.ri(11, 16), ans = a - b;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(ans + 2)],
        'Decompor a dezena: 10 - ' + b + ' = ' + (10 - b) + ', mais a unidade ' + (a - 10) + ' dá ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 十幾減 6 或減 5（退位減）
      var b = H.pick([5, 6]), a = H.ri(11, 14), ans = a - b;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(a + b)],
        a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 不進位加法（如 12 ＋ 5）
      var a = H.ri(11, 15), b = H.ri(2, 18 - a), ans = a + b;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(a - b)],
        'Soma das unidades: ' + (a - 10) + ' + ' + b + ' = ' + (ans - 10) + ', mais 10 dá ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 不退位減法（如 17 － 4）
      var a = H.ri(14, 18), b = H.ri(2, a - 11), ans = a - b;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(a - 10 - b)],
        'Subtrai as unidades, mantendo o 1 das dezenas: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 連加（先湊 10 再加第三數）
      var a = H.ri(3, 8), c = 10 - a, b = H.ri(4, 8), ans = 10 + b;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Calcula primeiro ' + a + ' + ' + c + ' = 10, mais ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 連減（先減至 10 再減）
      var a = H.ri(13, 18), b = a - 10, c = H.ri(3, 7), ans = 10 - c;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 1), String(ans + 2), String(10 + c)],
        'Calcula primeiro ' + a + ' − ' + b + ' = 10, depois calcula 10 - ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 湊十法步驟填空
      var b = H.ri(4, 8);
      return H.mkQ(1, 'Ao calcular 8 + ' + b + ' usando «fazer 10», em que dois números deves decompor ' + b + ' para que 8 chegue a 10?',
        '2 e ' + (b - 2), ['1 e ' + (b - 1), '3 e ' + (b - 3), '8 e ' + b],
        '8 precisa de mais 2 para fazer 10, por isso decompõe-se ' + b + ' em 2 e ' + (b - 2) + '。', { mode: 'mc' });
    },
    function () { // T11 購物合共（生活應用）
      var a = H.ri(6, 9), b = H.ri(5, 8), tot = a + b;
      return H.mkQ(1, H.pick(H.NAMES) + ' tinha ' + a + ' rebuçados, a mãe deu-lhe mais ' + b + ' rebuçados. Quantos rebuçados tem ela agora?',
        tot + ' pontos', [(tot - 1) + ' pontos', (tot + 1) + ' pontos', Math.abs(a - b) + ' pontos'],
        a + ' + ' + b + ' = ' + tot + ' pontos.', { mode: 'fill' });
    },
    function () { // T12 吃去後剩下（生活應用）
      var a = H.ri(13, 17), b = H.ri(6, 9), rem = a - b;
      return H.mkQ(1, 'No prato há ' + a + ' bolachas, o cãozinho comeu às escondidas ' + b + ' bolachas. Quantas restam no prato?',
        rem + ' bolachas', [(rem + 1) + ' bolachas', (rem - 1) + ' bolachas', (a + b) + ' bolachas'],
        a + ' − ' + b + ' = ' + rem + ' bolachas.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 求未知加數（8 ＋ □ ＝ 15）
      var a = H.ri(6, 9), x = H.ri(5, 9), tot = a + x;
      return H.mkQ(2, 'Completa: ' + a + ' + □ = ' + tot + ', que número deve ficar no quadrado □?',
        String(x), [String(x + 1), String(x - 1), String(tot + a)],
        '□ = ' + tot + ' − ' + a + ' = ' + x + '。', { mode: 'fill', trap: 'Subtração para achar parcela desconhecida' });
    },
    function () { // T14 [陷阱] 求未知減數（15 － □ ＝ 7）
      var x = H.ri(5, 9), b = H.ri(4, 8), a = x + b;
      return H.mkQ(2, 'Completa: ' + a + ' − □ = ' + b + ', que número deve ficar no quadrado □? (Atenção: não uses adição por engano!)',
        String(x), [String(a + b), String(x + 1), String(x - 1)],
        'Subtraendo = ' + a + ' − ' + b + ' = ' + x + '。', { mode: 'fill', trap: 'Uso incorreto da adição ao achar o subtraendo' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 5，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(13, 17), diff = H.ri(5, 8), b = a - diff;
      return H.mkQ(2, p[0] + ' Há ' + a + ' autocolantes; em relação a ' + p[1] + ' tem «mais» ' + diff + ' autocolantes. ' + p[1] + ' tem quantos autocolantes?',
        b + ' autocolantes', [(a + diff) + ' autocolantes', (b + 1) + ' autocolantes', (b - 1) + ' autocolantes'],
        p[0] + ' tem mais, logo ' + p[1] + ' tem menos: ' + a + ' − ' + diff + ' = ' + b + ' autocolantes (não somes só por veres «mais»!).',
        { mode: 'fill', trap: 'Comparação inversa: ver «mais» e subtrair' });
    },
    function () { // T16 [陷阱] 逆向比較（「甲比乙少 6，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(6, 9), diff = H.ri(5, 8), b = a + diff;
      return H.mkQ(2, p[0] + ' Há ' + a + ' lápis de cor; em relação a ' + p[1] + ' tem «menos» ' + diff + ' lápis. ' + p[1] + ' tem quantos lápis de cor?',
        b + ' lápis', [Math.abs(a - diff) + ' lápis', (b - 1) + ' lápis', (b + 1) + ' lápis'],
        p[0] + ' tem menos, logo ' + p[1] + ' tem mais: ' + a + ' + ' + diff + ' = ' + b + ' lápis (não subtraias só por veres «menos»!).',
        { mode: 'fill', trap: 'Comparação inversa: ver «menos» e somar' });
    },
    function () { // T17 [陷阱] 多餘資訊干擾（水果混入玩具）
      var a = H.ri(6, 9), b = H.ri(5, 8), c = H.ri(4, 7), tot = a + b;
      return H.mkQ(2, 'Sobre a mesa há ' + a + ' maçãs, ' + b + ' laranjas e ' + c + ' carrinhos de brincar. Quantas 【frutas】 há ao todo sobre a mesa?',
        tot + ' maçãs', [(tot + c) + ' maçãs', (a + c) + ' maçãs', (b + c) + ' maçãs'],
        'Os carrinhos não são frutas! Ao todo há ' + a + ' + ' + b + ' = ' + tot + ' maçãs.',
        { mode: 'fill', trap: 'Informação irrelevante (distrator)' });
    },
    function () { // T18 [陷阱] 兩邊等式平衡（8 ＋ 7 ＝ 9 ＋ □）
      var a = 8, b = H.ri(5, 8), sum = a + b, c = 9, x = sum - c;
      return H.mkQ(2, 'Iguala os dois lados: ' + a + ' + ' + b + ' = ' + c + ' + □. Que número deve ficar no quadrado □?',
        String(x), [String(sum), String(x + 1), String(x - 1)],
        'Lado esquerdo = ' + sum + ', lado direito ' + c + ' + □ = ' + sum + ' → □ = ' + x + ' (não coloques a soma ' + sum + ' diretamente em □!).',
        { mode: 'fill', trap: 'Equilíbrio da igualdade: copiar a soma para o outro lado' });
    },
    function () { // T19 [高階] 巴士上落客加減混合（列式應用題）
      var start = H.ri(12, 16), off = H.ri(5, 8), on = H.ri(4, 7), ans = start - off + on;
      return H.mkQ(3, '(Problema) Num autocarro escolar havia ' + start + ' alunos; na paragem saíram ' + off + ' e entraram ' + on + ' . Quantos alunos há agora no autocarro?',
        ans + ' crianças', [(start - off) + ' crianças', (start + off + on) + ' crianças', (ans + 1) + ' crianças'],
        start + ' − ' + off + ' + ' + on + ' = ' + (start - off) + ' + ' + on + ' = ' + ans + ' alunos.',
        { mode: 'word', trap: 'Problema de dois passos: subtrair e depois somar' });
    },
    function () { // T20 [高階] 倒推原來有多少顆糖
      var eaten = H.ri(6, 9), left = H.ri(5, 8), orig = eaten + left;
      return H.mkQ(3, '(Desafio) O Lucas comeu ' + eaten + ' morangos e ainda restaram ' + left + ' no prato. Quantos morangos havia 【inicialmente】 no prato?',
        orig + ' pontos', [Math.abs(eaten - left) + ' pontos', (orig - 1) + ' pontos', (orig + 1) + ' pontos'],
        'Junta os que comeu com os que restaram: ' + eaten + ' + ' + left + ' = ' + orig + ' morangos (não subtraias automaticamente por veres «comeu»!).',
        { mode: 'word', trap: 'Calcular quantidade inicial invertendo a operação (adição)' });
    }
  ];

  // =========================================================================
  // 04. MATH-P1-04-ZERO：0 的認識（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-04-ZERO'] = [
    function () { // T01 0 表示「沒有」
      return H.mkQ(1, 'Havia 5 bolachas no prato e foram todas comidas. Quantas bolachas restam agora no prato?',
        '0 bolachas', ['1 bolacha', '5 bolachas', '10 bolachas'],
        'Comer tudo significa «nada», representado pelo algarismo 0.', { mode: 'fill' });
    },
    function () { // T02 任何數加 0 不變
      var a = H.ri(6, 18);
      return H.mkQ(1, 'Calcula: ' + a + ' + 0 =',
        String(a), ['0', String(a + 1), String(a * 10)],
        'Qualquer número somado a 0 continua igual a si próprio ' + a + '。', { mode: 'fill' });
    },
    function () { // T03 0 加任何數不變
      var a = H.ri(5, 17);
      return H.mkQ(1, 'Calcula: 0 + ' + a + ' =',
        String(a), ['0', '1', String(a - 1)],
        '0 + ' + a + ' = ' + a + '。', { mode: 'fill' });
    },
    function () { // T04 任何數減 0 不變
      var a = H.ri(6, 18);
      return H.mkQ(1, 'Calcula: ' + a + ' − 0 =',
        String(a), ['0', String(a - 1), String(a + 1)],
        'Subtrair 0 é não tirar nada, por isso o resultado continua a ser ' + a + '。', { mode: 'fill' });
    },
    function () { // T05 相同兩數相減得 0
      var a = H.ri(5, 19);
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + a + ' =',
        '0', ['1', String(a), String(a + a)],
        'A diferença entre dois números iguais é sempre 0.', { mode: 'fill' });
    },
    function () { // T06 0 在直尺上的意義（起點）
      return H.mkQ(1, 'O que representa a marca «0» na extremidade esquerda da régua?',
        'O «ponto de partida» para medir comprimentos', ['A régua está estragada', 'O comprimento é 10 cm', 'Um ponto que não precisa de alinhamento'],
        'Além de indicar «nada», o 0 na régua marca o «ponto de partida» da medição.', { mode: 'mc' });
    },
    function () { // T07 0 比所有正整數小
      return H.mkQ(1, 'Entre os números «0, 3, 1, 5», qual é o 【menor】?',
        '0', ['1', '3', '5'],
        '0 é menor do que 1, logo 0 é o menor.', { mode: 'mc' });
    },
    function () { // T08 0 ＋ 0 與 0 － 0
      return H.mkQ(1, 'Calcula: 0 + 0 - 0 =',
        '0', ['1', '2', '3'],
        '0 mais 0 menos 0 continua a ser 0.', { mode: 'fill' });
    },
    function () { // T09 數線上 0 的後一個整數是 1
      return H.mkQ(1, 'Completa a sequência crescente: 0, □, 2, 3, 4. Que número deve ficar no quadrado □?',
        '1', ['0', '5', '10'],
        'O número seguinte a 0 é 1.', { mode: 'fill' });
    },
    function () { // T10 10 與 20 中「0」的作用（佔位！）
      return H.mkQ(1, 'No número «20», qual é o papel do «0» na casa das unidades?',
        'Indica zero unidades e ocupa o lugar das unidades (sem ele seria 2!)',
        ['Não tem função e pode ser apagado', 'Indica que há 20 unidades', 'Indica menos 1 unidade'],
        'O 0 nas unidades serve de «marcador de posição», mantendo o 2 nas dezenas para representar 20.', { mode: 'mc' });
    },
    function () { // T11 0 是雙數！
      return H.mkQ(1, 'Em matemática, o número «0» é ímpar ou par?',
        'Par', ['Ímpar', 'Tanto ímpar como par', 'Um número maior que 1'],
        '0 é divisível por 2 e segue o intervalo de 2 em 2 com 2, 4, 6, logo 0 é par!', { mode: 'mc' });
    },
    function () { // T12 兩個相同數相減情境（付剛剛好錢，找回 0 元）
      var p = H.ri(8, 18);
      return H.mkQ(1, 'Uma caneta custa ' + p + ' €, o Lucas pagou exatamente ' + p + ' €. Quanto troco deve dar o empregado?',
        '0 €', ['1 €', p + ' $', '10 €'],
        p + ' − ' + p + ' = 0 €.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 填括號使等式得 0（a － □ ＝ 0）
      var a = H.ri(7, 16);
      return H.mkQ(2, 'Completa: ' + a + ' - □ = 0. Que número deve ficar no quadrado □?',
        String(a), ['0', '1', String(a - 1)],
        'Para obter 0, subtrai o próprio número: ' + a + ' − ' + a + ' = 0 (não escrevas 0 por engano!).',
        { mode: 'fill', trap: 'Erro: escrever 0 em a - □ = 0' });
    },
    function () { // T14 [陷阱] 填括號（a － □ ＝ a）
      var a = H.ri(6, 15);
      return H.mkQ(2, 'Completa: ' + a + ' − □ = ' + a + ', que número deve ficar no quadrado □?',
        '0', [String(a), '1', String(a - 1)],
        'Só ao subtrair 0 o valor não muda: ' + a + ' − 0 = ' + a + '。',
        { mode: 'fill', trap: 'Erro: escrever a em a - □ = a' });
    },
    function () { // T15 [陷阱] 「0」的溫度計意義（0°C 是冰點，不是沒有溫度！）
      return H.mkQ(2, 'No inverno, a temperatura na montanha de neve marca «0°C». O que significa isto?',
        'A temperatura atingiu o ponto de congelamento da água (muito frio)',
        ['Não há temperatura nenhuma', 'O tempo está muito quente', 'O termómetro está avariado'],
        '0°C no termómetro é o ponto de congelamento (escala de referência), não «ausência de temperatura»!',
        { mode: 'mc', trap: '0 no termómetro é ponto de referência, não «nada»' });
    },
    function () { // T16 [陷阱] 比較「9 － 9」與「0 ＋ 1」
      return H.mkQ(2, 'Compara «9 - 9» e «0 + 1». Qual das expressões tem o resultado maior?',
        '0 + 1 é maior', ['9 - 9 é maior', 'São iguais', 'Ambas são 0'],
        '9 - 9 = 0 e 0 + 1 = 1, logo 0 + 1 é maior.',
        { mode: 'mc', trap: 'Comparação de resultados com 0' });
    },
    function () { // T17 [陷阱] 連減至 0（12 － 5 － □ ＝ 0）
      var a = H.ri(11, 16), b = H.ri(4, 7), c = a - b;
      return H.mkQ(2, 'Completa: ' + a + ' − ' + b + ' - □ = 0. Que número deve ficar no quadrado □?',
        String(c), ['0', String(b), String(a)],
        a + ' − ' + b + ' = ' + c + ', e depois subtrai ' + c + ' para chegar exatamente a 0!',
        { mode: 'fill', trap: 'Erro na subtração sucessiva até 0: escrever 0 por engano' });
    },
    function () { // T18 [陷阱] 0 至 10 之間共有幾個數？（包含 0 和 10 是 11 個數！）
      return H.mkQ(2, 'Contando de "0" até "10" (incluindo 0 e 10), quantos números inteiros se contam ao todo?',
        '11 números', ['10 números', '9 números', '12 números'],
        '0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 — há mais o 0, por isso são 11 números ao todo!',
        { mode: 'fill', trap: 'Esquecer-se de contar o próprio 0 ao contar de 0 a 10' });
    },
    function () { // T19 [高階] 數字卡 0、3、5 組兩位數（0 不能放十位！）
      return H.mkQ(3, '(Desafio) Usando os cartões com os algarismos "0" e "6" para formar um número de dois algarismos, qual é o único número que se pode formar? Por que não se pode escrever "06"?',
        'Só se pode formar 60, porque o algarismo das dezenas (primeiro algarismo) de um número de dois algarismos não pode ser 0',
        ['Podem-se formar dois números de dois algarismos: 60 e 06', 'Só se pode formar 06', 'Não se pode formar nenhum número de dois algarismos'],
        '"06", começado por 0, na verdade é apenas o número de um algarismo 6, não um número de dois algarismos; por isso só se pode formar 60!',
        { mode: 'mc', trap: 'Nas dezenas de um número de dois algarismos não pode estar 0' });
    },
    function () { // T20 [高階] 三籃球全部移走餘 0 計算
      var a = 7, b = 8, tot = a + b;
      return H.mkQ(3, '(Problema) Numa caixa havia ' + a + ' bolas vermelhas e ' + b + ' bolas amarelas. O professor de Educação Física levou todas as bolas para a aula e depois voltou a pôr 0 bolas. Quantas bolas ficaram no fim na caixa? Quantas bolas levou o professor ao todo?',
        'Ficaram 0 bolas, levou ' + tot + ' maçãs', ['Ficaram ' + tot + ' bolas, levou 0 bolas', 'Ficaram 0 bolas, levou ' + a + ' maçãs', 'Ficou 1 bola, levou ' + (tot - 1) + ' maçãs'],
        'Total de bolas = ' + a + ' + ' + b + ' = ' + tot + ' bolas foram todas levadas, ficando 0 bolas.',
        { mode: 'mc', trap: 'Pergunta dupla: quantidade restante e total retirado' });
    }
  ];

  // =========================================================================
  // 05. MATH-P1-05-NUM100：100 以內的數（20 種題型，附 2 柱算柱 SVG！）
  // =========================================================================
  B.P1['MATH-P1-05-NUM100'] = [
    function () { // T01 看兩柱算柱寫兩位數（附 SVG）
      var t = H.ri(2, 8), u = H.ri(0, 7), num = t * 10 + u;
      return H.mkQ(1, 'Observa as contas nas hastes do ábaco na figura e escreve o número de dois algarismos que representa:',
        String(num), [String(u * 10 + t), String(num + 10), String(num - 1)],
        'Nas dezenas há ' + t + ' conta(s) e nas unidades há ' + u + ' conta(s), representando ' + num + '。',
        { mode: 'fill', svg: H.SVG1.abacus2(t, u) });
    },
    function () { // T02 幾個十和幾個一合成兩位數
      var t = H.ri(3, 9), u = H.ri(1, 9), num = t * 10 + u;
      return H.mkQ(1, t + ' dezena(s) e ' + u + ' unidades?',
        String(num), [String(u * 10 + t), String(t + u), String(num + 10)],
        (t * 10) + ' + ' + u + ' = ' + num + '。', { mode: 'fill' });
    },
    function () { // T03 指出十位和個位數字
      var t = H.ri(2, 9), u = (t % 9) + 1, num = t * 10 + u;
      return H.mkQ(1, 'No número de dois algarismos "' + num + '", quais são o algarismo das dezenas e o algarismo das unidades, respetivamente?',
        'Dezenas: ' + t + ', unidades: ' + u, ['Dezenas: ' + u + ', unidades: ' + t, 'Dezenas: ' + (t * 10) + ', unidades: ' + u, 'Dezenas: 1, unidades: ' + u],
        'À esquerda estão as dezenas (' + t + '), à direita estão as unidades (' + u + ')。', { mode: 'mc' });
    },
    function () { // T04 指出十位數字所代表的數值
      var t = H.ri(3, 9), u = (t % 9) + 1, num = t * 10 + u;
      return H.mkQ(1, 'Entre os quatro números "' + num + '", qual é o valor representado pelo algarismo "' + t + '"?',
        String(t * 10), [String(t), String(u), String(t * 100)],
        t + ' está nas dezenas, representando ' + t + ' dezenas, ou seja, ' + (t * 10) + '。', { mode: 'fill' });
    },
    function () { // T05 十個十個順數（每 10 一數）
      var start = H.pick([20, 30, 40, 50]);
      return H.mkQ(1, 'Contar de dez em dez: ' + start + ', ' + (start + 10) + ', ' + (start + 20) + ', □. Que número deve estar em □?',
        String(start + 30), [String(start + 21), String(start + 25), String(start + 40)],
        'Somar 10 de cada vez: ' + (start + 20) + ' + 10 = ' + (start + 30) + '。', { mode: 'fill' });
    },
    function () { // T06 五個五個順數（每 5 一數）
      var start = H.pick([25, 35, 45, 55, 65]);
      return H.mkQ(1, 'Contar de cinco em cinco: ' + start + ', ' + (start + 5) + ', ' + (start + 10) + ', □. Que número deve estar em □?',
        String(start + 15), [String(start + 11), String(start + 20), String(start + 12)],
        'Somar 5 de cada vez: ' + (start + 10) + ' + 5 = ' + (start + 15) + '。', { mode: 'fill' });
    },
    function () { // T07 10 個十等於 100
      return H.mkQ(1, 'Quanto são 10 "dezenas" juntas?',
        '100', ['10', '20', '1 000'],
        '10 dezenas = 100.', { mode: 'fill' });
    },
    function () { // T08 比較兩位數大小
      var a = H.ri(3, 7) * 10 + 9, b = a + 2; // 如 49 vs 51
      return H.mkQ(1, 'Compara "' + a + '" e "' + b + '": qual dos números é maior?',
        String(b), [String(a), 'São iguais', 'Não é possível comparar'],
        'Compara primeiro as dezenas: ' + Math.floor(b / 10) + ' ＞ ' + Math.floor(a / 10) + ', portanto ' + b + ' é maior (não olhes apenas para o 9 das unidades!).', { mode: 'mc' });
    },
    function () { // T09 99 加 1 等於 100
      return H.mkQ(1, 'Qual é o número imediatamente a seguir a "99"?',
        '100', ['98', '90', '101'],
        '99 + 1 = 100 (o menor número de três algarismos).', { mode: 'fill' });
    },
    function () { // T10 100 以內辨認單雙數
      var odd = H.ri(21, 48) * 2 + 1;
      return H.mkQ(1, 'Qual dos seguintes números é «ímpar»?',
        String(odd), [String(odd - 1), String(odd + 1), String(odd + 3)],
        'Os números terminados em 1, 3, 5, 7 ou 9 são ímpares, portanto ' + odd + ' é ímpar.', { mode: 'mc' });
    },
    function () { // T11 中國數字讀寫（如 68 → 六十八）
      var pack = H.pick([['47', 'quarenta e sete', 'setenta e quatro', 'quatro sete', 'quatrocentos e sete'], ['80', 'oitenta', 'zero oito', 'oito zero', 'oitocentos'], ['93', 'noventa e três', 'trinta e nove', 'nove três', 'novecentos e três']]);
      return H.mkQ(1, 'Escreva "' + pack[0] + '" escreve-se por extenso:',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[0] + ' lê-se "' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T12 最大兩位數與最小兩位數
      return H.mkQ(1, 'Quais são, respetivamente, o "maior número de dois algarismos" e o "menor número de dois algarismos"?',
        '99 e 10', ['100 e 10', '99 e 11', '98 e 10'],
        'O menor número de dois algarismos é 10 e o maior é 99.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 倒數跨十位（如 60 前面一個數是 59，不是 50！）
      var tens = H.ri(4, 9) * 10;
      return H.mkQ(2, 'Quais são os dois números consecutivos imediatamente antes e depois de "' + tens + '", qual é o número inteiro imediatamente ANTES? (Cuidado ao mudar de dezena!)',
        String(tens - 1), [String(tens - 10), String(tens + 1), String(tens - 2)],
        tens + ' − 1 = ' + (tens - 1) + ' (Não respondas por engano ' + (tens - 10) + '!)。',
        { mode: 'fill', trap: 'Subtrair 10 por engano ao procurar o antecessor de uma dezena exata' });
    },
    function () { // T14 [陷阱] 兩個數字交換位置（如 37 和 73 比較）
      var a = H.ri(2, 5), b = H.ri(6, 9);
      return H.mkQ(2, 'Com os cartões de algarismos "' + a + '" e "' + b + '" para formar números de dois algarismos, quanto maior é o "maior número de dois algarismos" em relação ao "menor número de dois algarismos"?',
        String((b * 10 + a) - (a * 10 + b)),
        [String(b * 10 + a), String(a * 10 + b), String(b - a)],
        'O maior é ' + (b * 10 + a) + ', o menor é ' + (a * 10 + b) + ', e a diferença é ' + ((b * 10 + a) - (a * 10 + b)) + '。',
        { mode: 'fill', trap: 'Formar o maior e o menor número de dois algarismos e calcular a diferença' });
    },
    function () { // T15 [陷阱] 數字 66 中兩個 6 代表的意思完全不同！
      var d = H.ri(3, 8);
      return H.mkQ(2, 'No número de dois algarismos "' + d + '' + d + '", quanto maior é o valor representado pelo "' + d + '" à esquerda em relação ao "' + d + '" à direita?',
        String(d * 10 - d), ['0', String(d * 10), String(d)],
        'O ' + d + ' à esquerda está nas dezenas e representa ' + (d * 10) + '; o ' + d + ' à direita está nas unidades e representa ' + d + ', sendo maior em ' + (d * 10) + ' − ' + d + ' = ' + (d * 10 - d) + '!',
        { mode: 'fill', trap: 'O mesmo algarismo tem valores diferentes nas dezenas e nas unidades' });
    },
    function () { // T16 [陷阱] 算柱用 5 粒算珠表示兩位數（附算柱思考）
      return H.mkQ(2, 'Colocando todas as 5 contas nas hastes das dezenas e das unidades do ábaco, qual é o "menor número de dois algarismos" que se pode representar?',
        '14', ['50', '05', '23'],
        'Um número de dois algarismos precisa de pelo menos 1 conta nas dezenas; colocando as restantes 4 nas unidades, obtém-se o menor número de dois algarismos, 14 (05 não é um número de dois algarismos!).',
        { mode: 'fill', trap: 'Para formar o menor número de dois algarismos no ábaco, é preciso deixar 1 conta nas dezenas' });
    },
    function () { // T17 [陷阱] 估計整十數（最接近 70 的數是哪一個？）
      return H.mkQ(2, 'Qual dos seguintes números está MAIS PRÓXIMO de 70?',
        '68', ['62', '75', '80'],
        'A diferença entre 68 e 70 é apenas 2 (mais próximo do que 75, que dista 5, e 62, que dista 8!).',
        { mode: 'mc', trap: 'Para achar o número mais próximo do alvo, deve-se calcular a diferença absoluta' });
    },
    function () { // T18 [陷阱] 四個數由小至大排列（全對才給分）
      return H.mkQ(2, 'Ordena "58, 85, 50, 80" por ordem CRESCENTE (do menor para o maior):',
        '50 ＜ 58 ＜ 80 ＜ 85', ['50 ＜ 80 ＜ 58 ＜ 85', '85 ＞ 80 ＞ 58 ＞ 50', '58 ＜ 50 ＜ 80 ＜ 85'],
        'Compara primeiro as dezenas e depois as unidades: 50 < 58 < 80 < 85.',
        { mode: 'mc', trap: 'Ordenar números de dois algarismos com algarismos trocados' });
    },
    function () { // T19 [高階] 百數表規律（正下方一格加 10、正右方加 1！）
      var n = H.ri(23, 66);
      return H.mkQ(3, '(Desafio) Numa "tabela de 1 a 100" com 10 números por linha, a casa imediatamente abaixo do número ' + n + ' é ' + (n + 10) + '. Qual é o número na casa "diagonal inferior direita" do número ' + n + ' ?',
        String(n + 11), [String(n + 10), String(n + 1), String(n + 9)],
        'Descer 1 casa soma 10 (' + (n + 10) + '), e avançar 1 casa para a direita soma 1, obtendo-se ' + (n + 11) + '!',
        { mode: 'fill', trap: 'Na tabela de 100: descer soma 10, ir para a direita soma 1' });
    },
    function () { // T20 [高階] 個位比十位大 3 的最大兩位數
      return H.mkQ(3, '(Desafio) Num número de dois algarismos, o "algarismo das unidades é 3 unidades maior do que o das dezenas". Qual é o MAIOR número de dois algarismos que cumpre esta condição?',
        '69', ['96', '58', '79'],
        'O algarismo das unidades pode ser no máximo 9, logo o das dezenas = 9 - 3 = 6; portanto o maior é 69 (96 tem as dezenas maiores do que as unidades, é o contrário!).',
        { mode: 'mc', trap: 'Unidades 3 maiores que dezenas: não inverter para 96' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['pt'];
  B.P1 = B.P1 || {};

  // =========================================================================
  // 06. MATH-P1-06-ADD2D：兩位數加法（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-06-ADD2D'] = [
    function () { // T01 兩位數加兩位數（不進位）
      var t1 = H.ri(2, 5), u1 = H.ri(1, 4), t2 = H.ri(1, 3), u2 = H.ri(1, 4);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 1), String(ans + 1)],
        'Somar unidades com unidades e dezenas com dezenas: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數加一位數（不進位）
      var t = H.ri(3, 8), u = H.ri(1, 4), b = H.ri(2, 5), a = t * 10 + u, ans = a + b;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' =',
        String(ans), [String(a + b * 10), String(ans + 1), String(ans - 1)],
        'Alinhar as unidades com as unidades ao somar: ' + a + ' + ' + b + ' = ' + ans + ' (não somar às dezenas!).', { mode: 'fill' });
    },
    function () { // T03 兩位數加整十數
      var a = H.ri(23, 58), b = H.ri(2, 4) * 10, ans = a + b;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' =',
        String(ans), [String(a + b / 10), String(ans + 10), String(ans - 10)],
        'Somar apenas as dezenas, mantendo as unidades: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數加一位數（滿十進一）
      var t = H.ri(2, 7), u = H.ri(5, 9), b = H.ri(6, 9), a = t * 10 + u, ans = a + b;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 1), String(ans - 1)],
        'Unidades: ' + u + ' + ' + b + ' = ' + (u + b) + ' (vai 1 para as dezenas ao completar 10), obtendo-se ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 兩位數加兩位數（滿十進一）
      var t1 = H.ri(2, 5), u1 = H.ri(6, 9), t2 = H.ri(1, 3), u2 = H.ri(5, 8);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'As unidades completam 10 e vai 1 para as dezenas: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 相加剛好等於整十（如 36 ＋ 24 ＝ 60）
      var u1 = H.ri(2, 8), u2 = 10 - u1, t1 = H.ri(2, 5), t2 = H.ri(1, 3);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Unidades: ' + u1 + ' + ' + u2 + ' = 10, escreve-se 0 nas unidades e vai 1 para as dezenas, obtendo-se ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 加法交換律（a ＋ b ＝ b ＋ a）
      var a = H.ri(24, 48), b = H.ri(15, 39);
      return H.mkQ(1, 'Sem fazer contas, qual das seguintes expressões tem o mesmo resultado que "' + a + ' + ' + b + '"?',
        b + ' + ' + a, [a + ' − ' + b, (a + 1) + ' + ' + (b + 1), b + ' − ' + a],
        'Propriedade comutativa da adição: trocando a ordem das parcelas, a soma não se altera.', { mode: 'mc' });
    },
    function () { // T08 三個數連加（兩個先湊整十）
      var a = H.ri(14, 28), c = 40 - a, b = H.ri(15, 35), ans = 40 + b;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Completar a dezena primeiro: ' + a + ' + ' + c + ' = 40, e depois somar ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物合計生活題
      var p1 = H.ri(26, 48), p2 = H.ri(18, 37), tot = p1 + p2;
      return H.mkQ(1, 'Um livro custa ' + p1 + ' euros e um estojo custa ' + p2 + ' euros. Quanto custam os dois juntos?',
        tot + ' $', [(tot - 10) + ' $', Math.abs(p1 - p2) + ' $', (tot + 10) + ' $'],
        p1 + ' + ' + p2 + ' = ' + tot + ' euros.', { mode: 'fill' });
    },
    function () { // T10 兩班合共人數
      var c1 = H.ri(26, 35), c2 = H.ri(26, 35), tot = c1 + c2;
      return H.mkQ(1, 'A turma 1.º A tem ' + c1 + ' alunos e a turma 1.º B tem ' + c2 + ' alunos. Quantos alunos têm as duas turmas ao todo?',
        tot + ' crianças', [(tot - 10) + ' crianças', (tot + 10) + ' crianças', (tot - 1) + ' crianças'],
        c1 + ' + ' + c2 + ' = ' + tot + ' alunos.', { mode: 'fill' });
    },
    function () { // T11 兩個相同兩位數相加
      var a = H.ri(16, 44), ans = a + a;
      return H.mkQ(1, 'Uma caixa de bolachas tem ' + a + ' bolachas. Comprando 2 caixas, quantas bolachas há ao todo?',
        ans + ' bolachas', [(a + 2) + ' bolachas', (ans - 10) + ' bolachas', (ans + 2) + ' bolachas'],
        a + ' + ' + a + ' = ' + ans + ' bolachas.', { mode: 'fill' });
    },
    function () { // T12 相加滿 100
      var a = H.ri(34, 68), b = 100 - a;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' =',
        '100', ['90', '99', '110'],
        'Vai 1 nas unidades e depois nas dezenas seguidamente, dando exatamente 100.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 直式數位沒對齊錯誤辨析（45 ＋ 3 ≠ 75！）
      var a = H.ri(32, 65), b = H.ri(2, 4), ans = a + b, wrong = a + b * 10;
      return H.mkQ(2, 'O Lucas calculou "' + a + ' + ' + b + '" e enganou-se, obtendo "' + wrong + '", porque somou o ' + b + ' às dezenas por engano! Qual é a resposta correta?',
        String(ans), [String(wrong), String(ans + 10), String(ans - 1)],
        b + ' é um algarismo das unidades e deve alinhar-se com as unidades; ' + a + ' + ' + b + ' = ' + ans + '!',
        { mode: 'fill', trap: 'Alinhar por engano um número de um algarismo com as dezenas ao somar' });
    },
    function () { // T14 [陷阱] 進位加法漏加進上來的 1！
      var t1 = H.ri(2, 5), u1 = H.ri(7, 9), t2 = H.ri(1, 3), u2 = H.ri(6, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(2, 'Calcula: ' + a + ' + ' + b + ' = (cuidado para somar às dezenas o 1 que veio das unidades!)',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Unidades: ' + u1 + ' + ' + u2 + ' = ' + (u1 + u2) + ' e vai 1; dezenas: ' + t1 + ' + ' + t2 + ' + 1 = ' + (t1 + t2 + 1) + ', obtendo-se ' + ans + '。',
        { mode: 'fill', trap: 'Esquecer-se de somar o 1 que vai às dezenas' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙少 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(28, 46), diff = H.ri(15, 28), b = a + diff;
      return H.mkQ(2, p[0] + ' Há ' + a + ' autocolantes de estrela, em comparação com ' + p[1] + ' tem «menos» ' + diff + ' pontos. ' + p[1] + ' tem quantos autocolantes?',
        b + ' pontos', [(a - diff) + ' pontos', (b - 10) + ' pontos', (b + 10) + ' pontos'],
        p[0] + ' tem menos, logo ' + p[1] + ' tem mais, por isso usa-se a adição: ' + a + ' + ' + diff + ' = ' + b + ' unidades (cuidado: não subtraia só por ver «menos»!).',
        { mode: 'fill', trap: 'Comparação inversa: ver «menos» e somar' });
    },
    function () { // T16 [陷阱] 倒推原有數（用去／送出後剩下，問原來！）
      var out = H.ri(18, 36), left = H.ri(25, 48), orig = out + left;
      return H.mkQ(2, 'Uma floricultura vendeu ' + out + ' girassóis e ainda restam ' + left + ' girassóis. Quantos girassóis tinha a loja 【inicialmente】?',
        orig + ' flores', [Math.abs(left - out) + ' flores', (orig - 10) + ' flores', (orig + 10) + ' flores'],
        'Somar os vendidos com os que restaram: ' + out + ' + ' + left + ' = ' + orig + ' flores!',
        { mode: 'fill', trap: 'Erro ao subtrair por ver «vendidos» (para achar o total inicial, deve-se somar)' });
    },
    function () { // T17 [陷阱] 找未知被減數（□ － a ＝ b）
      var a = H.ri(18, 35), b = H.ri(26, 48), x = a + b;
      return H.mkQ(2, 'Preenche a lacuna: □ − ' + a + ' = ' + b + ', que número deve ficar no quadrado □?',
        String(x), [String(Math.abs(b - a)), String(x - 10), String(x + 10)],
        'Minuendo = Diferença + Subtraendo = ' + b + ' + ' + a + ' = ' + x + '。',
        { mode: 'fill', trap: 'Para encontrar o minuendo, usa-se a adição' });
    },
    function () { // T18 [陷阱] 隱藏數量「一打＝12」＋ 兩位數
      var a = H.ri(19, 45), tot = a + 12;
      return H.mkQ(2, 'A mãe tinha inicialmente ' + a + ' ovos e hoje comprou «uma dúzia» de ovos. Quantos ovos tem agora no total?',
        tot + ' ovos', [(a + 6) + ' ovos', (a + 10) + ' ovos', (tot - 10) + ' ovos'],
        'Uma dúzia = 12 ovos; ' + a + ' + 12 = ' + tot + ' ovos!',
        { mode: 'fill', trap: 'Quantidade oculta (uma dúzia = 12)' });
    },
    function () { // T19 [高階] 三樣物件連加購物（應用題）
      var a = H.ri(16, 28), b = H.ri(18, 29), c = H.ri(15, 26), tot = a + b + c;
      return H.mkQ(3, '(Problema) O Lucas comprou uma caixa de lápis de cera de ' + a + ' dólares, um caderno de desenho de ' + b + ' dólares e uma borracha de ' + c + ' dólares. Quanto deve pagar no total?',
        tot + ' $', [(a + b) + ' $', (tot - 10) + ' $', (tot + 10) + ' $'],
        a + ' + ' + b + ' + ' + c + ' = ' + (a + b) + ' + ' + c + ' = ' + tot + ' euros.',
        { mode: 'word', trap: 'Adição de três números de dois algarismos com múltiplos transportes' });
    },
    function () { // T20 [高階] 直式字謎填方格（3□ ＋ □7 ＝ 85）
      return H.mkQ(3, '(Desafio) Na adição «3★ + ▲7 = 85» (em que ★ e ▲ representam um algarismo cada), quais são os valores de ★ e ▲, respetivamente?',
        '★ = 8，▲ = 4', ['★ = 8，▲ = 5', '★ = 2，▲ = 5', '★ = 8，▲ = 3'],
        'Olha para as unidades: ★ + 7 termina em 5, logo ★ = 8 (8 + 7 = 15, vai 1); olha para as dezenas: 3 + ▲ + 1 = 8 → ▲ = 4 (verificação: 38 + 47 = 85)!',
        { mode: 'mc', trap: 'Criptograma vertical: esquecer o transporte 1 nas dezenas' });
    }
  ];

  // =========================================================================
  // 07. MATH-P1-07-SUB2D：兩位數減法（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-07-SUB2D'] = [
    function () { // T01 兩位數減兩位數（不退位）
      var t1 = H.ri(5, 9), u1 = H.ri(5, 9), t2 = H.ri(1, t1 - 2), u2 = H.ri(1, u1 - 1);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 1)],
        'Unidades menos unidades, dezenas menos dezenas: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數減一位數（不退位）
      var t = H.ri(3, 9), u = H.ri(6, 9), b = H.ri(2, u - 1), a = t * 10 + u, ans = a - b;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' =',
        String(ans), [String(a - b * 10 > 0 ? a - b * 10 : ans + 10), String(ans + 1), String(ans - 1)],
        'Subtrair as unidades alinhadas às unidades; as dezenas mantêm-se: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 兩位數減整十數
      var a = H.ri(54, 98), b = H.ri(2, 4) * 10, ans = a - b;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' =',
        String(ans), [String(a - b / 10), String(ans + 10), String(ans - 10)],
        'Subtrair apenas as dezenas e manter as unidades: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數減一位數（退位拆十！）
      var t = H.ri(3, 8), u = H.ri(1, 4), b = H.ri(6, 9), a = t * 10 + u, ans = a - b;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(t * 10 + (b - u)), String(ans - 1)],
        'Se as unidades não chegarem para subtrair, pede-se 1 dezena emprestada (que vale 10): ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 兩位數減兩位數（退位拆十！）
      var t1 = H.ri(5, 9), u1 = H.ri(1, 4), t2 = H.ri(1, t1 - 2), u2 = H.ri(6, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String((t1 - t2) * 10 + (u2 - u1)), String(ans - 1)],
        'As unidades pedem 1 emprestado e ficam ' + (u1 + 10) + ' − ' + u2 + ' = ' + (u1 + 10 - u2) + ', e as dezenas diminuem 1 e ficam ' + (t1 - 1) + ' − ' + t2 + ' = ' + (t1 - 1 - t2) + ', obtendo-se ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 整十減一位數（如 50 － 7 ＝ 43）
      var t = H.ri(4, 9) * 10, b = H.ri(3, 9), ans = t - b;
      return H.mkQ(1, 'Calcula: ' + t + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(t - 10 + b), String(ans - 1)],
        'Pede-se 1 dezena emprestada, ficando 10 − ' + b + ' = ' + (10 - b) + ', e as dezenas diminuem 1, obtendo ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 整十減兩位數（如 70 － 28 ＝ 42）
      var t = H.ri(6, 9) * 10, b = H.ri(14, 48);
      if (b % 10 === 0) b += 4;
      var ans = t - b;
      return H.mkQ(1, 'Calcula: ' + t + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 2)],
        t + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 比較相差多少（誰比誰多幾）
      var a = H.ri(52, 84), b = H.ri(26, 48), diff = a - b;
      return H.mkQ(1, 'Há ' + a + ' balões vermelhos e ' + b + ' balões azuis. Quantos balões vermelhos há a mais do que balões azuis?',
        diff + ' maçãs', [(a + b) + ' maçãs', (diff + 10) + ' maçãs', (diff - 10) + ' maçãs'],
        a + ' − ' + b + ' = ' + diff + ' maçãs.', { mode: 'fill' });
    },
    function () { // T09 購物找回（50 元買物）
      var p = H.ri(16, 38), change = 50 - p;
      return H.mkQ(1, 'Um livro ilustrado custa ' + p + ' dólares. Pagando com 50 dólares, quanto deve receber de troco?',
        change + ' $', [(change + 10) + ' $', p + ' $', (change - 1) + ' $'],
        '50 − ' + p + ' = ' + change + ' euros.', { mode: 'fill' });
    },
    function () { // T10 兩位數減兩位數得一位數（十位變 0 不寫！）
      var t = H.ri(4, 8), a = t * 10 + 3, b = (t - 1) * 10 + 8, ans = a - b;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans + 2), String(ans - 1)],
        'Após diminuir 1 nas dezenas, a subtração dá 0 e não é preciso escrevê-lo; a resposta tem um algarismo: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 連減兩數
      var a = H.ri(65, 89), b = H.ri(15, 28), c = H.ri(14, 26), ans = a - b - c;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        a + ' − ' + b + ' = ' + (a - b) + ', e depois subtrai-se ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 還差多少頁看完一本書
      var tot = H.ri(62, 90), read = H.ri(26, 48), rem = tot - read;
      return H.mkQ(1, 'Um livro de histórias tem ao todo ' + tot + ' páginas. O Pedro já leu ' + read + ' páginas. Quantas páginas faltam ler?',
        rem + ' páginas', [(rem + 10) + ' páginas', (tot + read) + ' páginas', (rem - 1) + ' páginas'],
        tot + ' − ' + read + ' = ' + rem + ' páginas.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 經典退位錯誤辨析（62 － 28 切勿倒轉用 8 － 2 ＝ 6 算出 46！）
      var t1 = H.ri(6, 9), u1 = H.ri(1, 3), t2 = H.ri(2, 4), u2 = H.ri(7, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      var wrong = (t1 - t2) * 10 + (u2 - u1);
      return H.mkQ(2, 'Calcula: ' + a + ' − ' + b + ' = (Armadilha muito frequente: quando as unidades não chegam, é preciso pedir uma dezena emprestada; nunca inverta fazendo ' + u2 + ' − ' + u1 + '!)',
        String(ans), [String(wrong), String(ans + 10), String(ans - 10)],
        'Unidades: ' + u1 + ' não chega para subtrair ' + u2 + ', é preciso pedir 1 emprestado às dezenas: ' + a + ' − ' + b + ' = ' + ans + ' (se subtrair ao contrário, calcula-se erradamente ' + wrong + '!)。',
        { mode: 'fill', trap: 'Subtração com empréstimo: erro de subtrair o menor do maior ao contrário' });
    },
    function () { // T14 [陷阱] 100 減兩位數（連續退位！）
      var b = H.ri(24, 78);
      if (b % 10 === 0) b += 6;
      var ans = 100 - b;
      return H.mkQ(2, 'Calcula: 100 − ' + b + ' = (Cuidado: depois do empréstimo, as dezenas passam a 9!)',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 1)],
        'Decompondo 100 com empréstimo em 90 + 10: nas unidades, 10 − ' + (b % 10) + ', e nas dezenas, 9 − ' + Math.floor(b / 10) + ', obtendo-se ' + ans + '。',
        { mode: 'fill', trap: 'Subtrair um número de dois algarismos a 100 esquecendo de passar as dezenas a 9' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(52, 74), diff = H.ri(18, 29), b = a - diff;
      return H.mkQ(2, p[0] + ' Há ' + a + ' dólares, em comparação com ' + p[1] + ' tem «mais» ' + diff + ' euros. ' + p[1] + ' tem quantos dólares?',
        b + ' $', [(a + diff) + ' $', (b + 10) + ' $', (b - 10) + ' $'],
        p[0] + ' tem mais, logo ' + p[1] + ' tem menos: ' + a + ' − ' + diff + ' = ' + b + ' dólares (não some só por ver «mais»!).',
        { mode: 'fill', trap: 'Comparação inversa: ver «mais» e subtrair' });
    },
    function () { // T16 [陷阱] 求未知減數（a － □ ＝ b）
      var x = H.ri(18, 36), b = H.ri(24, 45), a = x + b;
      return H.mkQ(2, 'Completa: ' + a + ' − □ = ' + b + ', que número deve ficar no quadrado □?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '□ = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Uso incorreto da adição para encontrar um subtraendo desconhecido' });
    },
    function () { // T17 [陷阱] 年齡差永遠不變（5 年後仍相差一樣！）
      var mom = H.ri(34, 42), kid = H.ri(6, 8), diff = mom - kid;
      return H.mkQ(2, 'A mãe tem este ano ' + mom + ' anos e a Sofia tem este ano ' + kid + ' anos. 【Daqui a 5 anos】, quantos anos a mãe terá a mais do que a Sofia?',
        diff + ' anos', [(diff + 5) + ' anos', (diff - 5) + ' anos', (diff + 10) + ' anos'],
        'Ambas envelhecem 5 anos ao mesmo tempo, por isso a diferença de idades nunca muda! ' + mom + ' − ' + kid + ' = ' + diff + ' anos (não some mais 5!).',
        { mode: 'fill', trap: 'A diferença de idades não muda com o passar dos anos' });
    },
    function () { // T18 [陷阱] 付 50 元買兩件東西還餘幾元（兩步連減）
      var p1 = H.ri(14, 22), p2 = H.ri(15, 23), rem = 50 - p1 - p2;
      return H.mkQ(2, 'O pai pagou com 50 dólares um café de ' + p1 + ' dólares e uma sanduíche de ' + p2 + ' dólares. Quanto deve receber de troco?',
        rem + ' $', [(p1 + p2) + ' $', (50 - p1) + ' $', (rem + 10) + ' $'],
        '50 − ' + p1 + ' − ' + p2 + ' = ' + rem + ' euros.',
        { mode: 'fill', trap: 'Subtrair dois artigos seguidos para calcular o troco' });
    },
    function () { // T19 [高階] 100 減兩樣物品應用題（列式應用題）
      var p1 = H.ri(34, 46), p2 = H.ri(26, 38), rem = 100 - p1 - p2;
      return H.mkQ(3, '(Problema) Numa papelaria, uma mochila custa ' + p1 + ' dólares e uma garrafa de água custa ' + p2 + ' dólares. A mãe levou 100 dólares para comprar estes dois artigos. Quanto deve receber de troco?',
        rem + ' $', [(p1 + p2) + ' $', (100 - p1) + ' $', (rem + 10) + ' $'],
        '100 − ' + p1 + ' − ' + p2 + ' = ' + (100 - p1) + ' − ' + p2 + ' = ' + rem + ' euros.',
        { mode: 'word', trap: 'Subtrair dois artigos seguidos de 100 dólares' });
    },
    function () { // T20 [高階] 減法直式字謎（7★ － 28 ＝ ▲5）
      return H.mkQ(3, '(Desafio) Na subtração «7★ − 28 = ▲5», que algarismos representam ★ e ▲?',
        '★ = 3，▲ = 4', ['★ = 3，▲ = 5', '★ = 2，▲ = 4', '★ = 3，▲ = 6'],
        'Olha para as unidades: ★ − 8 dá 5, logo tem de pedir 1 às dezenas e fica 13 − 8 = 5, portanto ★ = 3; nas dezenas, 7 diminui 1 para 6 e 6 − 2 = 4, portanto ▲ = 4 (verificação: 73 − 28 = 45)!',
        { mode: 'mc', trap: 'Criptograma de subtração: esquecer de subtrair o empréstimo 1 nas dezenas' });
    }
  ];

  // =========================================================================
  // 08. MATH-P1-08-LENGTH：厘米（cm）與斷尺量度（20 種題型，附直尺 SVG！）
  // =========================================================================
  B.P1['MATH-P1-08-LENGTH'] = [
    function () { // T01 由 0 cm 起讀直尺長度（附 SVG）
      var len = H.ri(3, 8);
      return H.mkQ(1, 'Observa a régua na figura. Qual é o comprimento deste lápis de cera, em centímetros (cm)?',
        len + ' cm', [(len + 1) + ' cm', (len - 1) + ' cm', (len + 2) + ' cm'],
        'A extremidade esquerda está alinhada no 0 cm e a direita no ' + len + ' cm, pelo que o comprimento é ' + len + ' cm。',
        { mode: 'fill', svg: H.SVG1.rulerCm(0, len, 'Lápis de cera') });
    },
    function () { // T02 認識厘米英文縮寫
      return H.mkQ(1, 'Qual é o símbolo da unidade de comprimento «centímetro»?',
        'cm', ['kg', 'mL', 'km'],
        'O símbolo de centímetro é cm (centimetre).', { mode: 'mc' });
    },
    function () { // T03 選擇合適物件約長（常識估量）
      return H.mkQ(1, 'Qual dos seguintes objetos tem um comprimento mais próximo de «1 centímetro (1 cm)»?',
        'A largura da unha de uma criança', ['O comprimento de um autocarro', 'O comprimento do quadro da sala de aula', 'A altura de uma secretária'],
        'A largura de uma unha mede cerca de 1 centímetro, sendo uma ótima referência para 1 cm!', { mode: 'mc' });
    },
    function () { // T04 量度鉛筆長（0 起，附 SVG）
      var len = H.ri(4, 7);
      return H.mkQ(1, 'Observa a régua na figura. Qual é o comprimento deste lápis, em centímetros?',
        len + ' centímetros', [(len + 1) + ' centímetros', (len - 1) + ' centímetros', '9 centímetros'],
        'Medindo de 0 cm até ' + len + ' cm, obtém-se ' + len + ' centímetros.',
        { mode: 'fill', svg: H.SVG1.rulerCm(0, len, 'Lápis') });
    },
    function () { // T05 兩條紙條合共長度
      var a = H.ri(6, 14), b = H.ri(5, 12), tot = a + b;
      return H.mkQ(1, 'Uma tira de papel vermelha mede ' + a + ' cm e uma tira de papel amarela mede ' + b + ' cm. Ligando as duas tiras (sem sobreposição), qual é o comprimento total em cm?',
        tot + ' cm', [Math.abs(a - b) + ' cm', (tot + 1) + ' cm', (tot - 1) + ' cm'],
        a + ' + ' + b + ' = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T06 兩條絲帶相差長度
      var a = H.ri(14, 25), b = H.ri(6, 12), diff = a - b;
      return H.mkQ(1, 'A fita A mede ' + a + ' centímetros e a fita B mede ' + b + ' centímetros. Quantos centímetros a fita A tem a mais do que a fita B?',
        diff + ' centímetros', [(a + b) + ' centímetros', (diff + 1) + ' centímetros', (diff - 1) + ' centímetros'],
        a + ' − ' + b + ' = ' + diff + ' centímetros.', { mode: 'fill' });
    },
    function () { // T07 剪去一段後剩餘長度
      var a = H.ri(15, 28), cut = H.ri(6, 12), rem = a - cut;
      return H.mkQ(1, 'Uma fita tinha inicialmente ' + a + ' cm de comprimento. Depois de cortar ' + cut + ' cm, quantos cm restam?',
        rem + ' cm', [(a + cut) + ' cm', cut + ' cm', (rem + 2) + ' cm'],
        a + ' − ' + cut + ' = ' + rem + ' cm。', { mode: 'fill' });
    },
    function () { // T08 正確用直尺量度方法
      return H.mkQ(1, 'Ao medir o comprimento de um lápis com uma régua, onde deve ser alinhada uma das extremidades do lápis para facilitar a leitura direta?',
        'Na marca do «0» (com a régua direita e encostada ao lápis)',
        ['Na marca do «1» e ler diretamente o número da extremidade direita', 'Colocar a régua inclinada', 'Na borda da régua onde não há marcas de escala'],
        'Regra geral, deve alinhar-se uma extremidade do objeto com a marca do «0» e manter a régua direita!', { mode: 'mc' });
    },
    function () { // T09 直接比較三枝筆長短
      return H.mkQ(1, 'A caneta vermelha mede 12 cm, a azul mede 9 cm e a verde mede 15 cm. Qual é a mais comprida e qual é a mais curta?',
        'A verde é a mais comprida e a azul é a mais curta', ['A verde é a mais comprida e a vermelha é a mais curta', 'A vermelha é a mais comprida e a azul é a mais curta', 'A azul é a mais comprida e a verde é a mais curta'],
        '15 cm ＞ 12 cm ＞ 9 cm。', { mode: 'mc' });
    },
    function () { // T10 永距（步距／拃）與標準單位概念
      return H.mkQ(1, 'O Lucas mediu a secretária usando «palmos» e obteve 5 palmos; o pai mediu a mesma secretária em palmos e obteve 3 palmos. Porque é que os resultados são diferentes?',
        'Porque o tamanho da mão varia de pessoa para pessoa, sendo necessário usar uma unidade padrão uniforme (como o centímetro)',
        ['Porque a secretária encolheu', 'Porque o pai contou mal', 'Porque o Lucas mediu mal'],
        'As unidades não padronizadas variam de pessoa para pessoa, por isso é necessário usar unidades padrão como o «centímetro (cm)»!', { mode: 'mc' });
    },
    function () { // T11 用萬字夾（每個 3 cm）量度物件
      var n = H.ri(3, 6), tot = n * 3;
      return H.mkQ(1, 'Cada clipe mede 3 cm de comprimento. Colocando ' + n + ' clipes em fila, ficam exatamente com o mesmo comprimento de uma escova de dentes. Qual é o comprimento da escova de dentes, em cm?',
        tot + ' cm', [n + ' cm', (n + 3) + ' cm', (tot + 3) + ' cm'],
        n + ' grupos de 3 cm somados = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T12 估計文具長度（選擇合理數值）
      return H.mkQ(1, 'Qual é aproximadamente o comprimento, em centímetros, de uma borracha pequena comum?',
        '4 centímetros', ['40 centímetros', '100 centímetros', '0 centímetros'],
        'Uma borracha comum mede cerca de 3 a 5 centímetros.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 斷尺量度！（物件由 2 cm 開始量！附 SVG）
      var start = H.pick([2, 3]), len = H.ri(3, 5), end = start + len;
      return H.mkQ(2, 'Observa a figura: esta régua está partida do lado esquerdo! A borracha começa nos « ' + start + ' cm» e a extremidade direita alinha-se nos « ' + end + ' cm». Qual é o comprimento real da borracha, em cm?',
        len + ' cm', [end + ' cm', (end + start) + ' cm', (len + 1) + ' cm'],
        'Ao medir com uma régua partida, calcula-se «ponto final menos ponto inicial»: ' + end + ' − ' + start + ' = ' + len + ' cm (nunca leias diretamente o número da extremidade direita ' + end + ' cm!)。',
        { mode: 'fill', svg: H.SVG1.rulerCm(start, len, 'Borracha'), trap: 'Leitura errada da marca final ao medir com régua partida' });
    },
    function () { // T14 [陷阱] 從「1 cm」開始量也必須減 1！（附 SVG）
      var len = H.ri(4, 6), end = 1 + len;
      return H.mkQ(2, 'Observa a figura: a Beatriz alinhou a marca «1 cm» da régua com a extremidade esquerda do lápis, e a extremidade direita ficou nos « ' + end + ' cm». Qual é o comprimento real deste lápis, em cm?',
        len + ' cm', [end + ' cm', (end + 1) + ' cm', (len - 1) + ' cm'],
        'Medir a partir de 1 cm não é o mesmo que medir a partir de 0! Comprimento real = ' + end + ' − 1 = ' + len + ' cm!',
        { mode: 'fill', svg: H.SVG1.rulerCm(1, len, 'Lápis'), trap: 'Esquecer de subtrair 1 ao medir a partir de 1 cm' });
    },
    function () { // T15 [陷阱] 彎曲繩子 vs 拉直繩子比較長短
      return H.mkQ(2, 'As extremidades de dois fios estão alinhadas entre 0 cm e 8 cm, mas o fio A está «esticado» e o fio B está «ondulado». Qual dos fios é realmente mais comprido?',
        'O fio B (ondulado) é mais comprido', ['Têm o mesmo comprimento', 'O fio A (esticado) é mais comprido', 'Não é possível determinar'],
        'Se o fio B (ondulado) fosse esticado, ultrapassaria os 8 cm; logo, o fio B é realmente mais comprido!',
        { mode: 'mc', trap: 'Com as extremidades alinhadas, o fio ondulado é mais comprido' });
    },
    function () { // T16 [陷阱] 兩點之間直線距離最短
      return H.mkQ(2, 'Há 3 caminhos da escola até ao parque: o caminho A é reto, enquanto o caminho B e o caminho C têm curvas. Qual é o caminho mais curto?',
        'Caminho A (caminho reto)', ['Caminho B', 'Caminho C', 'Os três são igualmente curtos'],
        'Entre dois pontos, a «linha reta» é a distância mais curta!',
        { mode: 'mc', trap: 'Menor distância em linha reta entre dois pontos' });
    },
    function () { // T17 [陷阱] 逆向比較長短（「紅繩比藍繩短 4 cm，知紅繩求藍繩」）
      var a = H.ri(9, 15), diff = H.ri(4, 7), b = a + diff;
      return H.mkQ(2, 'A corda vermelha mede ' + a + ' cm e é mais «curta» do que a corda azul em ' + diff + ' cm. Quanto mede a corda azul em cm?',
        b + ' cm', [(a - diff) + ' cm', (b + 1) + ' cm', (a + 1) + ' cm'],
        'A corda vermelha é mais curta, logo a corda azul é mais comprida: ' + a + ' + ' + diff + ' = ' + b + ' cm (ao ver «mais curta», não subtraia!).',
        { mode: 'fill', trap: 'Comparação inversa: somar quando indica «mais curta»' });
    },
    function () { // T18 [陷阱] 三物傳遞比較長短
      return H.mkQ(2, 'O lápis é mais comprido do que a borracha e a régua é mais comprida do que o lápis. Qual destes três materiais é o 【mais curto】?',
        'Borracha', ['Lápis', 'Régua', 'Têm o mesmo comprimento'],
        'Régua > Lápis > Borracha, portanto a borracha é a mais curta.',
        { mode: 'mc', trap: 'Comparação transitiva de três objetos (encontrar o mais curto)' });
    },
    function () { // T19 [高階] 斷尺兩件物品長度比較（應用題）
      var lenA = 6, lenB = 4, diff = lenA - lenB;
      return H.mkQ(3, '(Problema) Um clipe é medido dos 2 cm aos 6 cm e um lápis de cera dos 3 cm aos 9 cm. Quantos cm tem o lápis de cera a mais do que o clipe?',
        diff + ' cm', ['3 cm', '5 cm', '1 cm'],
        'O clipe mede 6 - 2 = 4 cm; o lápis de cera mede 9 - 3 = 6 cm; o lápis de cera é 6 - 4 = 2 cm mais comprido!',
        { mode: 'word', trap: 'Subtrair separadamente em réguas partidas e comparar' });
    },
    function () { // T20 [高階] 繩子對摺後量長還原原長
      var half = H.ri(7, 12), full = half + half;
      return H.mkQ(3, '(Desafio) Ao dobrar uma fita ao meio em duas partes iguais e medir com a régua, obtém-se ' + half + ' centímetros. Qual era o comprimento original da fita esticada em centímetros?',
        full + ' centímetros', [half + ' centímetros', (half + 2) + ' centímetros', (half - 2) + ' centímetros'],
        'Dobrada ao meio, cada metade mede ' + half + ' centímetros, logo o comprimento original = ' + half + ' + ' + half + ' = ' + full + ' centímetros!',
        { mode: 'word', trap: 'Fita dobrada ao meio: duplicar para obter o comprimento original' });
    }
  ];

  // =========================================================================
  // 09. MATH-P1-09-COINS：香港貨幣（硬幣辨識、兌換與付款，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-09-COINS'] = [
    function () { // T01 1 元 ＝ 10 角
      return H.mkQ(1, '1 moeda de «1 dólar» pode ser trocada por quantas moedas de «1 décimo (10 cêntimos)»?',
        '10 números', ['2 moedas', '5 números', '100 moedas'],
        '1 dólar = 10 décimos, portanto pode ser trocada por 10 moedas de 1 décimo.', { mode: 'fill' });
    },
    function () { // T02 1 元換 5 角（2 個）與換 2 角（5 個）
      var is5 = H.ri(0, 1) === 1;
      return H.mkQ(1, '1 moeda de «1 dólar» pode ser trocada exatamente por quantas moedas de « ' + (is5 ? '5 décimos' : '2 décimos') + ' »?',
        is5 ? '2 moedas' : '5 números', is5 ? ['5 números', '10 números', '1 moeda'] : ['2 moedas', '10 números', '4 números'],
        is5 ? '5 décimos + 5 décimos = 10 décimos = 1 dólar (2 moedas).' : '5 moedas de 2 décimos = 10 décimos = 1 dólar.', { mode: 'fill' });
    },
    function () { // T03 辨認香港硬幣外形特徵（波浪邊＝2 元！）
      return H.mkQ(1, 'Entre as moedas em circulação em Hong Kong, qual tem o rebordo especial «ondulado (12 ondas)»?',
        '2 dólares', ['1 €', '5 dólares', '10 €'],
        'A moeda de 2 dólares de Hong Kong (bem como a de 2 décimos / 20 cêntimos) tem rebordo ondulado para facilitar a identificação!', { mode: 'mc' });
    },
    function () { // T04 辨認金銀雙色硬幣（10 元！）
      return H.mkQ(1, 'Qual moeda de Hong Kong é «bimetálica» com anel exterior prateado e centro dourado, e tem o maior valor facial?',
        '10 €', ['5 dólares', '2 dólares', '1 €'],
        'A moeda de 10 dólares é a moeda bimetálica dourada e prateada de maior valor em Hong Kong.', { mode: 'mc' });
    },
    function () { // T05 10 元硬幣兌換 2 元或 5 元
      var is5 = H.ri(0, 1) === 1;
      return H.mkQ(1, '1 moeda de «10 dólares» pode ser trocada por quantas moedas de « ' + (is5 ? '5 dólares' : '2 dólares') + ' »?',
        is5 ? '2 moedas' : '5 números', is5 ? ['5 números', '10 números', '4 números'] : ['2 moedas', '10 números', '4 números'],
        is5 ? '5 + 5 = 10 dólares, troca-se por 2 moedas.' : '5 moedas de 2 dólares = 10 dólares, troca-se por 5 moedas.', { mode: 'fill' });
    },
    function () { // T06 數元硬幣總值（5 元、2 元、1 元）
      var n5 = H.ri(1, 2), n2 = H.ri(1, 3), n1 = H.ri(1, 3), tot = n5 * 5 + n2 * 2 + n1;
      return H.mkQ(1, 'No mealheiro há ' + n5 + ' moeda(s) de 5 dólares, ' + n2 + ' moeda(s) de 2 dólares e ' + n1 + ' moeda(s) de 1 dólar. Quantos dólares há ao todo?',
        tot + ' $', [(n5 + n2 + n1) + ' $', (tot + 2) + ' $', (tot - 1) + ' $'],
        (n5 * 5) + ' + ' + (n2 * 2) + ' + ' + n1 + ' = ' + tot + ' euros.', { mode: 'fill' });
    },
    function () { // T07 數角硬幣總值（5 角、2 角、1 角）
      var totC = 5 + 2 + 1;
      return H.mkQ(1, 'Há na mesa 1 moeda de 5 décimos, 1 moeda de 2 décimos e 1 moeda de 1 décimo. Quantos décimos há ao todo?',
        totC + ' décimo(s)', ['3 décimos', '10 décimos', '7 décimos'],
        '5 + 2 + 1 = 8 décimos.', { mode: 'fill' });
    },
    function () { // T08 付 10 元買文具找回
      var p = H.ri(3, 8), change = 10 - p;
      return H.mkQ(1, 'Uma borracha custa ' + p + ' dólares. O Lucas pagou com 1 moeda de 10 dólares. Quantos dólares deve receber de troco?',
        change + ' $', [p + ' $', (change + 1) + ' $', (10 + p) + ' $'],
        '10 − ' + p + ' = ' + change + ' euros.', { mode: 'fill' });
    },
    function () { // T09 買兩樣小食合計（元）
      var p1 = H.ri(4, 9), p2 = H.ri(3, 8), tot = p1 + p2;
      return H.mkQ(1, 'Um pão custa ' + p1 + ' dólares e um pacote de leite custa ' + p2 + ' dólares. Quanto é preciso pagar ao todo?',
        tot + ' $', [Math.abs(p1 - p2) + ' $', (tot + 1) + ' $', (tot - 1) + ' $'],
        p1 + ' + ' + p2 + ' = ' + tot + ' euros.', { mode: 'fill' });
    },
    function () { // T10 認識香港沒有「3 元」或「5 仙」硬幣
      return H.mkQ(1, 'Qual dos seguintes valores 【não】 existe nas moedas de Hong Kong?',
        '3 dólares', ['2 dólares', '5 décimos', '2 décimos'],
        'As moedas de Hong Kong são de 1 décimo, 2 décimos, 5 décimos, 1 dólar, 2 dólares, 5 dólares e 10 dólares; não existe moeda de 3 dólares.', { mode: 'mc' });
    },
    function () { // T11 幾元幾角合併（如 1 個 2 元 ＋ 1 個 5 角）
      var d = H.pick([2, 5, 10]), c = H.pick([2, 5]);
      return H.mkQ(1, '1 moeda de ' + d + ' dólar(es) e 1 moeda de ' + c + ' décimo(s) valem quanto ao todo?',
        d + ' dólar(es) e ' + c + ' décimo(s)', [(d + c) + ' $', (d + c) + ' décimo(s)', c + ' dólar(es) e ' + d + ' décimo(s)'],
        'Dólares e décimos leem-se e escrevem-se em separado, totalizando ' + d + ' dólar(es) e ' + c + ' décimo(s) (nunca some ' + d + ' + ' + c + ' diretamente!).', { mode: 'mc' });
    },
    function () { // T12 2 個 5 元換 1 個 10 元
      var n = H.pick([4, 6]);
      return H.mkQ(1, n + ' moedas de «5 dólares» equivalem a quantos dólares ao todo?',
        (n * 5) + ' $', [(n + 5) + ' $', (n * 2) + ' $', (n * 10) + ' $'],
        n + ' grupos de 5 somados = ' + (n * 5) + ' euros.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 硬幣「個數多」不代表「錢多」！（4 個 1 角 vs 1 個 1 元！）
      return H.mkQ(2, 'O Lucas tem «5 moedas de 1 décimo» e a Sofia tem «1 moeda de 1 dólar». Quem tem mais dinheiro? Quantos décimos a mais?',
        'A Sofia tem mais, 5 décimos a mais', ['O Lucas tem mais, porque tem 5 moedas', 'Têm ambos a mesma quantia', 'A Sofia tem mais, 1 décimo a mais'],
        'O Lucas tem 5 décimos, a Sofia tem 1 dólar = 10 décimos; a Sofia tem 10 - 5 = 5 décimos a mais do que o Lucas (não conte apenas o número de moedas!).',
        { mode: 'mc', trap: 'Confundir a quantidade de moedas com o valor total' });
    },
    function () { // T14 [陷阱] 3 個 5 角合共 ＝ 1 元 5 角（滿 10 角進 1 元！）
      return H.mkQ(2, 'Quanto valem ao todo 3 moedas de «5 décimos» em dólares e décimos?',
        '1 dólar e 5 décimos', ['15 dólares', '3 dólares e 5 décimos', '8 décimos'],
        '5 décimos + 5 décimos + 5 décimos = 15 décimos = 1 dólar e 5 décimos!',
        { mode: 'mc', trap: '15 décimos convertem-se em 1 dólar e 5 décimos' });
    },
    function () { // T15 [陷阱] 付 1 元買 6 角糖，應找回多少角？
      var c = H.pick([3, 4, 6, 7, 8]), ch = 10 - c;
      return H.mkQ(2, 'Um rebuçado custa ' + c + ' décimos. A Beatriz pagou com 1 moeda de «1 dólar». Quantos décimos deve receber de troco?',
        ch + ' décimo(s)', [(c - 1) + ' décimo(s)', '1 dólar ' + c + ' décimo(s)', (10 + c) + ' décimo(s)'],
        'Converter 1 dólar em 10 décimos: 10 décimos - ' + c + ' décimos = ' + ch + ' décimos!',
        { mode: 'fill', trap: 'Converter dólares em 10 décimos antes de subtrair' });
    },
    function () { // T16 [陷阱] 付 2 個 5 元（共 10 元）買物找回
      var p = H.ri(6, 9), ch = 10 - p;
      return H.mkQ(2, 'Um caderno de exercícios custa ' + p + ' dólares. O Miguel pagou com 【2 moedas de 5 dólares】. Quantos dólares deve receber de troco?',
        ch + ' $', [(p - 5) + ' $', (ch + 5) + ' $', p + ' $'],
        '2 moedas de 5 dólares = 10 dólares; troco: 10 - ' + p + ' = ' + ch + ' euros.',
        { mode: 'fill', trap: 'Somar primeiro o valor de várias moedas pagas' });
    },
    function () { // T17 [陷阱] 剛好湊出 8 元（最少需要幾個硬幣？5＋2＋1 ＝ 3 個！）
      return H.mkQ(2, 'Para formar exatamente «8 dólares» com moedas de Hong Kong, qual é o número 【mínimo】 de moedas necessário?',
        '3 moedas (1 de 5 dólares, 1 de 2 dólares e 1 de 1 dólar)', ['4 moedas (4 de 2 dólares)', '8 moedas (8 de 1 dólar)', '2 moedas (5 dólares e 3 dólares)'],
        'Não existe moeda de 3 dólares em Hong Kong, pelo que o mínimo é 5 dólares + 2 dólares + 1 dólar = 3 moedas!',
        { mode: 'mc', trap: 'Formar quantia com o menor número de moedas (sem moeda de 3 dólares)' });
    },
    function () { // T18 [陷阱] 夠不夠錢買兩件文具？還差幾元？
      var have = 15, p1 = 9, p2 = 8, need = p1 + p2 - have;
      return H.mkQ(2, 'O Pedro tem 15 dólares e quer comprar uma caneta de ' + p1 + ' dólares e uma caixa de borrachas de ' + p2 + ' dólares. O dinheiro que trouxe chega? Quanto falta?',
        'Não chega, faltam ' + need + ' $', ['Chega, sobram ' + need + ' $', 'Não chega, faltam 3 dólares', 'Chega exatamente'],
        '9 + 8 = 17 dólares > 15 dólares, faltam 17 - 15 = ' + need + ' euros.',
        { mode: 'mc', trap: 'Somar dois artigos e comparar com o dinheiro disponível' });
    },
    function () { // T19 [高階] 用 1 個 5 元、2 個 2 元、1 個 1 元湊出不同付法
      return H.mkQ(3, '(Desafio) Na carteira há 1 moeda de 5 dólares, 3 moedas de 2 dólares e 4 moedas de 1 dólar. Para pagar exatamente «7 dólares» sem troco, qual das seguintes formas está 【incorreta】?',
        '1 de 5 dólares + 2 de 2 dólares',
        ['1 de 5 dólares + 1 de 2 dólares', '3 de 2 dólares + 1 de 1 dólar', '1 de 5 dólares + 2 de 1 dólar'],
        '1 de 5 dólares + 2 de 2 dólares = 9 dólares (não é 7 dólares!); as outras três dão exatamente 7 dólares!',
        { mode: 'mc', trap: 'Combinar diferentes moedas para formar um valor exato' });
    },
    function () { // T20 [高階] 買 2 件相同 4 元物品付 10 元找回（應用題）
      var p = 4, paid = 10, change = paid - p - p;
      return H.mkQ(3, '(Problema) Cada espetada de bolinhas de peixe custa ' + p + ' dólares. A Sofia comprou 2 espetadas e pagou com 1 moeda de 10 dólares. Quantos dólares deve receber de troco?',
        change + ' $', ['6 dólares', '8 dólares', '4 dólares'],
        '2 espetadas custam 4 + 4 = 8 dólares; troco: 10 - 8 = ' + change + ' euros.',
        { mode: 'word', trap: 'Comprar dois artigos iguais e calcular o troco' });
    }
  ];

  // =========================================================================
  // 10. MATH-P1-10-CLOCK：幾時正與幾時半（20 種題型，附鐘面 SVG！）
  // =========================================================================
  B.P1['MATH-P1-10-CLOCK'] = [
    function () { // T01 讀「幾時正」（附鐘面 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Observa o relógio da imagem. Que horas são agora?',
        h + ' horas em ponto', [h + ' horas e meia', '12 horas em ponto', (h === 11 ? 10 : h + 1) + ' horas em ponto'],
        'O ponteiro grande (dos minutos) aponta para o 12 e o ponteiro pequeno (das horas) aponta para o ' + h + ', logo são ' + h + ' horas em ponto.',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, false) });
    },
    function () { // T02 讀「幾時半」（附鐘面 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Observa o relógio da imagem. Que horas são agora?',
        h + ' horas e meia', [h + ' horas em ponto', (h + 1) + ' horas e meia', '6 horas em ponto'],
        'O ponteiro grande aponta para o 6 e o ponteiro pequeno está exatamente a meio entre ' + h + ' e ' + (h + 1) + ' , logo são ' + h + ' horas e meia!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true) });
    },
    function () { // T03 認識時針與分針（短針 vs 長針）
      return H.mkQ(1, 'Num relógio analógico de ponteiros, como se chamam o ponteiro mais «curto» e o ponteiro mais «comprido», respetivamente?',
        'O curto é o ponteiro das horas e o comprido é o ponteiro dos minutos', ['O curto é o ponteiro dos minutos e o comprido é o ponteiro das horas', 'Ambos se chamam ponteiro das horas', 'O curto é o ponteiro dos segundos e o comprido é o ponteiro das horas'],
        'Dica para memorizar: «O curto e largo é das horas; o comprido e fino é dos minutos».', { mode: 'mc' });
    },
    function () { // T04 幾時正時分針指著哪個數字
      return H.mkQ(1, 'Sempre que o relógio marca «horas em ponto» (hora exata), para que número aponta sempre o ponteiro dos minutos?',
        '12', ['6', '3', '9'],
        'Na hora exata, o ponteiro dos minutos aponta sempre para o 12, bem no topo.', { mode: 'fill' });
    },
    function () { // T05 幾時半時分針指著哪個數字
      return H.mkQ(1, 'Sempre que o relógio marca «meia hora» (horas e meia), para que número aponta sempre o ponteiro dos minutos?',
        '6', ['12', '3', '9'],
        'Na meia hora, o ponteiro dos minutos completa meia volta e aponta para o 6, bem em baixo.', { mode: 'fill' });
    },
    function () { // T06 12 時正兩針完全重合！（附 SVG）
      return H.mkQ(1, 'Observa a imagem: o ponteiro das horas e o ponteiro dos minutos estão completamente sobrepostos a apontar para o «12». Que horas são agora?',
        '12 horas em ponto', ['12 horas e meia', '6 horas em ponto', '1 hora em ponto'],
        'Ambos os ponteiros (horas e minutos) apontam para o 12: são 12 horas em ponto!',
        { mode: 'mc', svg: H.SVG1.clockHalf(12, false) });
    },
    function () { // T07 6 時正兩針成一直線（附 SVG）
      return H.mkQ(1, 'Observa a figura: o ponteiro dos minutos aponta para o 12 e o das horas para o 6, formando uma linha vertical. Que horas são agora?',
        '6 horas em ponto', ['12 horas e meia', '6 horas e meia', '12 horas em ponto'],
        'O ponteiro dos minutos aponta para o 12 (hora exata) e o das horas para o 6, logo são 6 horas em ponto.',
        { mode: 'mc', svg: H.SVG1.clockHalf(6, false) });
    },
    function () { // T08 過 1 小時後是幾時（整點）
      var h = H.ri(2, 10);
      return H.mkQ(1, 'Agora são ' + h + ' horas em ponto. Que horas serão daqui a 1 hora?',
        (h + 1) + ' horas em ponto', [h + ' horas e meia', (h + 2) + ' horas em ponto', (h - 1) + ' horas em ponto'],
        h + ' + 1 = ' + (h + 1) + ' horas em ponto.', { mode: 'mc' });
    },
    function () { // T09 過 2 小時後是幾時（半點）
      var h = H.ri(1, 9);
      return H.mkQ(1, 'A hora do conto começa às ' + h + ' horas e meia e termina 2 horas depois. A que horas termina?',
        (h + 2) + ' horas e meia', [(h + 2) + ' horas em ponto', (h + 1) + ' horas e meia', (h + 3) + ' horas e meia'],
        'Passadas 2 horas, o ponteiro dos minutos não muda e o das horas avança 2: ' + (h + 2) + ' horas e meia.', { mode: 'mc' });
    },
    function () { // T10 整點經過幾小時（如 3 時正至 6 時正）
      var h1 = H.ri(2, 6), dur = H.ri(2, 4), h2 = h1 + dur;
      return H.mkQ(1, 'A biblioteca está aberta das ' + h1 + ' horas em ponto às ' + h2 + ' horas em ponto. Quantas horas fica aberta ao todo?',
        dur + ' horas', [(dur + 1) + ' horas', (dur - 1) + ' horas', h2 + ' horas'],
        h2 + ' − ' + h1 + ' = ' + dur + ' horas.', { mode: 'fill' });
    },
    function () { // T11 過半小時由整點變半點
      var h = H.ri(2, 10);
      return H.mkQ(1, 'Agora são ' + h + ' horas em ponto. Que horas serão daqui a "meia hora"?',
        h + ' horas e meia', [(h + 1) + ' horas em ponto', (h + 1) + ' horas e meia', (h - 1) + ' horas e meia'],
        h + ' horas em ponto mais meia hora são ' + h + ' horas e meia.', { mode: 'mc' });
    },
    function () { // T12 讀鐘面作息配對（早上 8 時正上學，附 SVG）
      return H.mkQ(1, 'A figura mostra a hora a que o Lucas chegou pontualmente à escola de manhã. Que horas são?',
        '8 horas em ponto', ['8 horas e meia', '12 horas em ponto', '9 horas em ponto'],
        'O ponteiro dos minutos aponta para o 12 e o das horas para o 8: são 8 horas em ponto.',
        { mode: 'mc', svg: H.SVG1.clockHalf(8, false) });
    },
    function () { // T13 [陷阱] 幾時半時針在兩數中間——讀「較小」那個數！（附 SVG）
      var h = H.ri(4, 10);
      return H.mkQ(2, 'Observa a figura: o ponteiro pequeno está mesmo a meio de "' + h + '" e "' + (h + 1) + '" e o ponteiro grande aponta para o 6. Que horas são agora? (Cuidado para não leres ' + (h + 1) + ' horas e meia!)',
        h + ' horas e meia', [(h + 1) + ' horas e meia', h + ' horas em ponto', (h + 1) + ' horas em ponto'],
        'O ponteiro das horas acabou de passar pelo ' + h + ' e ainda não chegou ao ' + (h + 1) + ', por isso deve ler-se o número pelo qual acabou de passar — ' + h + ' horas e meia!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true), trap: 'Ler a meia hora como o número maior seguinte' });
    },
    function () { // T14 [陷阱] 12 時半的鐘面！（短針在 12 和 1 中間，易錯讀成 1 時半！附 SVG）
      return H.mkQ(2, 'Observa a figura: o ponteiro pequeno está entre o "12" e o "1" e o ponteiro grande aponta para o 6. Que horas são agora? (Armadilha muito frequente!)',
        '12 horas e meia', ['1 hora e meia', '6 horas em ponto', '12 horas em ponto'],
        'O ponteiro das horas acabou de passar pelo 12 e ainda não chegou ao 1, por isso são "12 horas e meia" (não leias 1 hora e meia só porque 1 é menor!).',
        { mode: 'mc', svg: H.SVG1.clockHalf(12, true), trap: 'Confundir 12 horas e meia com 1 hora e meia' });
    },
    function () { // T15 [陷阱] 幾時半再過半小時 ＝ 下一個「幾時正」！
      var h = H.ri(3, 10);
      return H.mkQ(2, 'Agora são ' + h + ' horas e meia. Que horas serão daqui a "meia hora"?',
        (h + 1) + ' horas em ponto', [h + ' horas em ponto', (h + 1) + ' horas e meia', (h + 2) + ' horas em ponto'],
        'Meia hora + meia hora = 1 hora; o ponteiro dos minutos vai do 6 ao 12, passando a hora exata: ' + (h + 1) + ' horas em ponto!',
        { mode: 'mc', trap: 'Somar meia hora à meia hora avança para a hora exata seguinte' });
    },
    function () { // T16 [陷阱] 6 時半兩針都在 6 附近（時針已過 6！附 SVG）
      return H.mkQ(2, 'Observa o mostrador do relógio na figura: o ponteiro grande aponta para o 6 e o pequeno está entre o 6 e o 7. Que horas são agora?',
        '6 horas e meia', ['7 horas e meia', '6 horas em ponto', '12 horas e meia'],
        'O ponteiro das horas acabou de passar pelo 6 e o dos minutos aponta para o 6: são 6 horas e meia.',
        { mode: 'mc', svg: H.SVG1.clockHalf(6, true), trap: 'Confundir 6 horas e meia com 6 horas em ponto' });
    },
    function () { // T17 [陷阱] 倒推 1 小時前（如 1 時正的 1 小時前 ＝ 12 時正！）
      return H.mkQ(2, 'Agora é "1 hora em ponto". Que horas eram [1 hora antes]?',
        '12 horas em ponto', ['0 horas em ponto', '2 horas em ponto', '11 horas em ponto'],
        'No mostrador do relógio, o número anterior ao 1 é o 12, logo 1 hora antes eram 12 horas em ponto!',
        { mode: 'mc', trap: '1 hora antes da 1 hora passa pelo 12 no ciclo' });
    },
    function () { // T18 [陷阱] 誰最快到達（用時越少越快／越早到越快）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' e ' + p[1] + ' partiram juntos para o parque às 2 horas em ponto; ' + p[0] + ' chegou às 2 horas e meia e ' + p[1] + ' chegou às 3 horas em ponto. Quem andou mais depressa?',
        p[0] + ' andou mais depressa', [p[1] + ' andou mais depressa', 'Os dois à mesma velocidade', 'Não é possível comparar'],
        p[0] + ' demorou apenas meia hora a chegar e ' + p[1] + ' demorou 1 hora; chegar mais cedo / demorar menos tempo significa ser mais rápido!',
        { mode: 'mc', trap: 'Chegar mais cedo significa maior velocidade' });
    },
    function () { // T19 [高階] 跨 12 時推算（11 時半過 2 小時 ＝ 1 時半！）
      return H.mkQ(3, '(Problema) Uma festa à hora de almoço começa às "11 horas e meia" e dura 2 horas. A que horas termina a festa?',
        '1 hora e meia', ['13 horas em ponto', '12 horas e meia', '2 horas e meia'],
        '11 horas e meia → 12 horas e meia (passou 1 hora) → 1 hora e meia (passaram 2 horas)!',
        { mode: 'mc', trap: 'Passagem pelas 12 horas no mostrador do relógio' });
    },
    function () { // T20 [高階] 鐘面快慢調整（慢了半小時求正確時間，附 SVG）
      var h = H.ri(3, 8);
      return H.mkQ(3, '(Desafio) O relógio da figura [está atrasado meia hora]. Qual deve ser a hora certa agora?',
        (h + 1) + ' horas em ponto', [h + ' horas em ponto', (h + 1) + ' horas e meia', (h - 1) + ' horas e meia'],
        'O mostrador marca ' + h + ' horas e meia; como está atrasado meia hora, devemos adiantar meia hora para obter a hora certa → ' + (h + 1) + ' horas em ponto!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true), trap: 'Quando o relógio está atrasado, é preciso adiantar para achar a hora certa' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['pt'];
  B.P1 = B.P1 || {};

  var DOWS = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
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
      return H.mkQ(1, 'Quantos dias tem uma semana ao todo?',
        '7 dias', ['5 dias', '6 dias', '10 dias'],
        'Uma semana vai de domingo a sábado e tem 7 dias ao todo.', { mode: 'fill' });
    },
    function () { // T02 一年有多少個月
      return H.mkQ(1, 'Quantos meses tem um ano ao todo?',
        '12 meses', ['10 meses', '7 meses', '14 meses'],
        'Um ano vai de janeiro a dezembro e tem 12 meses ao todo.', { mode: 'fill' });
    },
    function () { // T03 明天是星期幾
      var d = H.ri(0, 6), nxt = (d + 1) % 7;
      var wr = [(d + 2) % 7, (d + 6) % 7, d];
      return H.mkQ(1, 'Hoje é ' + DOWS[d] + '. Que dia da semana é amanhã?',
        DOWS[nxt], [DOWS[wr[0]], DOWS[wr[1]], DOWS[wr[2]]],
        DOWS[d] + ': o dia seguinte é ' + DOWS[nxt] + '。', { mode: 'mc' });
    },
    function () { // T04 昨天是星期幾
      var d = H.ri(0, 6), prev = (d + 6) % 7;
      var wr = [(d + 1) % 7, (d + 5) % 7, d];
      return H.mkQ(1, 'Hoje é ' + DOWS[d] + '. Que dia da semana foi ontem?',
        DOWS[prev], [DOWS[wr[0]], DOWS[wr[1]], DOWS[wr[2]]],
        DOWS[d] + ': o dia anterior é ' + DOWS[prev] + '。', { mode: 'mc' });
    },
    function () { // T05 星期順序（某日之前／之後）
      var d = H.ri(1, 5), before = (d + 6) % 7, after = (d + 1) % 7;
      return H.mkQ(1, 'Entre ' + DOWS[before] + ' e ' + DOWS[after] + ', que dia fica no meio?',
        DOWS[d], [DOWS[before], DOWS[after], DOWS[(d + 2) % 7]],
        'A ordem é ' + DOWS[before] + ', ' + DOWS[d] + ', ' + DOWS[after] + '。', { mode: 'mc' });
    },
    function () { // T06 月份順序（下個月／上個月）
      var m = H.ri(2, 11), askNext = H.ri(0, 1) === 1;
      var ans = askNext ? (m + 1) : (m - 1);
      var w1 = askNext ? (m - 1) : (m + 1);
      var w2 = askNext ? (m === 11 ? 1 : m + 2) : (m === 2 ? 12 : m - 2);
      return H.mkQ(1, m + ' .º mês — qual é o ' + (askNext ? 'mês seguinte' : 'mês anterior') + '?',
        ans + ' .º mês', [w1 + ' .º mês', w2 + ' .º mês', m + ' .º mês'],
        m + ' .º mês ' + (askNext ? ': depois vem o ' : ': antes vem o ') + ans + ' .º mês.', { mode: 'fill' });
    },
    function () { // T07 認識大月（31 天）
      var bigM = H.pick([1, 3, 5, 7, 8, 10, 12]);
      return H.mkQ(1, bigM + ' .º mês é um mês longo. Quantos dias tem este mês ao todo?',
        '31 dias', ['30 dias', '28 dias', '29 dias'],
        'Os meses 1, 3, 5, 7, 8, 10 e 12 são meses longos; cada um tem 31 dias.', { mode: 'mc' });
    },
    function () { // T08 認識小月（30 天）
      var smM = H.pick([4, 6, 9, 11]);
      return H.mkQ(1, smM + ' .º mês é um mês curto. Quantos dias tem este mês ao todo?',
        '30 dias', ['31 dias', '28 dias', '29 dias'],
        'Os meses 4, 6, 9 e 11 são meses curtos; cada um tem 30 dias.', { mode: 'mc' });
    },
    function () { // T09 [SVG] 讀月曆：1 日是星期幾
      var m = H.ri(3, 11), sd = H.ri(0, 6);
      var wr = pickOtherDows(sd, 3);
      return H.mkQ(1, 'Observa abaixo o calendário do ' + m + ' .º mês. No ' + m + ' .º mês, que dia da semana é o dia 1?',
        DOWS[sd], wr,
        'Encontra no calendário a coluna do número "1"; mesmo por cima está ' + DOWS[sd] + '。',
        { mode: 'mc', svg: H.SVG1.miniCal(m + ' .º mês', sd) });
    },
    function () { // T10 [SVG] 讀月曆：指定日期是星期幾
      var m = H.ri(3, 11), sd = H.ri(0, 6), day = H.ri(5, 14);
      var ansDow = (sd + day - 1) % 7;
      var wr = pickOtherDows(ansDow, 3);
      return H.mkQ(1, 'Observa abaixo o calendário do ' + m + ' .º mês. No ' + m + ' .º mês, dia ' + day + ' , que dia da semana é?',
        DOWS[ansDow], wr,
        'Encontra a coluna vertical do dia ' + day + ' ; lá em cima corresponde a ' + DOWS[ansDow] + '。',
        { mode: 'mc', svg: H.SVG1.miniCal(m + ' .º mês', sd) });
    },
    function () { // T11 [SVG] 讀月曆：第一個星期 X 是幾日
      var m = H.ri(3, 11), sd = H.ri(0, 6), targetDow = H.ri(0, 6);
      var firstDay = 1 + ((targetDow - sd + 7) % 7);
      return H.mkQ(1, 'Observa abaixo o calendário do ' + m + ' .º mês: em que dia do mês cai o(a) primeiro(a) ' + DOWS[targetDow] + ' deste mês?',
        firstDay + ' do mês', [(firstDay + 7) + ' do mês', (firstDay + 1) + ' do mês', (firstDay === 1 ? 2 : firstDay - 1) + ' do mês'],
        'Observa a data mais no topo da coluna de ' + DOWS[targetDow] + ': é o dia ' + firstDay + ' do mês.',
        { mode: 'fill', svg: H.SVG1.miniCal(m + ' .º mês', sd) });
    },
    function () { // T12 兩星期／一星期零幾天共多少天
      var extra = H.ri(1, 5), tot = 7 + extra;
      return H.mkQ(1, 'A exposição do intervalo dura 1 semana e mais ' + extra + ' dias. Quantos dias dura ao todo?',
        tot + ' dias', [(extra + 5) + ' dias', (tot + 1) + ' dias', (tot - 1) + ' dias'],
        '1 semana = 7 dias; 7 + ' + extra + ' = ' + tot + ' dias.', { mode: 'fill' });
    },
    function () { // T13 [SVG][陷阱] 下星期同一天加 7 天（非加 6 或 10！）
      var m = H.ri(3, 10), sd = H.ri(0, 6), d1 = H.ri(2, 7);
      var dow = (sd + d1 - 1) % 7, d2 = d1 + 7;
      return H.mkQ(2, 'Observa o calendário abaixo: o dia ' + m + ' .º mês, dia ' + d1 + ' é ' + DOWS[dow] + '; o(a) próximo(a) ' + DOWS[dow] + ' é em que dia do ' + m + ' .º mês?',
        d2 + ' do mês', [(d1 + 6) + ' do mês', (d1 + 8) + ' do mês', (d1 + 10) + ' do mês'],
        'Por cada semana que passa, soma-se 7 dias: ' + d1 + ' + 7 = ' + d2 + ' (não somes por engano 6 nem 10!).',
        { mode: 'fill', trap: 'Somar por engano 6 ou 10 dias para a semana seguinte', svg: H.SVG1.miniCal(m + ' .º mês', sd) });
    },
    function () { // T14 [陷阱] 昨天是星期 X，問明天是星期幾（跨過今天！）
      var yest = H.ri(0, 6), today = (yest + 1) % 7, tom = (yest + 2) % 7;
      return H.mkQ(2, '[Ontem] foi ' + DOWS[yest] + '. Qual é o dia da semana [amanhã]?',
        DOWS[tom], [DOWS[today], DOWS[(yest + 3) % 7], DOWS[(yest + 6) % 7]],
        'Ontem foi ' + DOWS[yest] + ' → hoje é ' + DOWS[today] + ' → amanhã é ' + DOWS[tom] + ' (não somes apenas 1 dia respondendo hoje!).',
        { mode: 'mc', trap: 'Perguntar por amanhã a partir de ontem e esquecer de passar por hoje' });
    },
    function () { // T15 [陷阱] 明天是星期 X，問昨天是星期幾
      var tom = H.ri(0, 6), today = (tom + 6) % 7, yest = (tom + 5) % 7;
      return H.mkQ(2, '[Amanhã] é ' + DOWS[tom] + '. Qual foi o dia da semana [ontem]?',
        DOWS[yest], [DOWS[today], DOWS[(tom + 1) % 7], DOWS[(tom + 4) % 7]],
        'Amanhã é ' + DOWS[tom] + ' → hoje é ' + DOWS[today] + ' → ontem foi ' + DOWS[yest] + ' (é preciso recuar 2 dias!).',
        { mode: 'mc', trap: 'Perguntar por ontem a partir de amanhã e recuar apenas 1 dia' });
    },
    function () { // T16 [陷阱] 二月天數特別少（平年 28 天／閏年 29 天）
      var isLeap = H.ri(0, 1) === 1;
      return H.mkQ(2, (isLeap ? 'Ano bissexto' : 'Ano comum') + ': quantos dias tem o mês de fevereiro (2.º mês)?',
        (isLeap ? '29 dias' : '28 dias'), [(isLeap ? '28 dias' : '29 dias'), '30 dias', '31 dias'],
        'Fevereiro é o mês mais curto: nos anos comuns tem 28 dias e nos anos bissextos tem 29 dias (nunca 30 dias!).',
        { mode: 'mc', trap: 'Pensar que fevereiro tem 30 dias ou confundir ano comum com ano bissexto' });
    },
    function () { // T17 [陷阱] 連續活動日數包含第一天（植樹／頭尾計算）
      var sd = H.ri(1, 3), dur = H.ri(3, 4), endDow = (sd + dur - 1) % 7;
      var name = H.pick(H.NAMES);
      return H.mkQ(2, name + ' A partir de ' + DOWS[sd] + ' (incluindo ' + DOWS[sd] + '), indo nadar durante ' + dur + ' dias seguidos, que dia da semana é o último dia?',
        DOWS[endDow], [DOWS[(sd + dur) % 7], DOWS[(sd + dur - 2 + 7) % 7], DOWS[(sd + dur + 1) % 7]],
        'A partir de ' + DOWS[sd] + ' como o 1.º dia e contando ' + dur + ' dias seguidos, o último dia é ' + DOWS[endDow] + ' (cuidado: não basta somar diretamente ' + dur + '!)。',
        { mode: 'mc', trap: 'Não incluir o primeiro dia ao contar dias consecutivos' });
    },
    function () { // T18 [陷阱] 跨年月份（12 月的下個月是 1 月；1 月的上個月是 12 月）
      var askDec = H.ri(0, 1) === 1;
      if (askDec) {
        return H.mkQ(2, 'Qual é o mês seguinte a dezembro?',
          'Janeiro', ['Mês 13', 'Novembro', 'Fevereiro'],
          'Um ano tem apenas 12 meses; depois de dezembro começa janeiro do novo ano (não existe mês 13!).',
          { mode: 'mc', trap: 'Responder mês 13 depois de dezembro' });
      }
      return H.mkQ(2, 'Qual é o mês anterior a janeiro?',
        'Dezembro', ['Mês 0', 'Fevereiro', 'Novembro'],
        'Antes de janeiro vem dezembro do ano anterior (não existe mês 0!).',
        { mode: 'mc', trap: 'Responder mês 0 antes de janeiro' });
    },
    function () { // T19 [高階][SVG] 一個 31 天的月份最多有幾個某星期？
      var m = H.pick([1, 3, 5, 7, 8, 10]), sd = H.ri(0, 6);
      var askFive = H.ri(0, 1) === 1;
      var target = askFive ? sd : (sd + 4) % 7;
      var ans = askFive ? '5 números' : '4 números';
      return H.mkQ(3, m + ' — este mês tem 31 dias e o dia 1 é ' + DOWS[sd] + ' (ver figura abaixo). Durante todo o mês ' + m + ' , quantas vezes ocorre ' + DOWS[target] + '?',
        ans, [askFive ? '4 números' : '5 números', '3 vezes', '6 números'],
        'A partir do dia 1, somando 7 dias de cada vez: os dias 1, 8, 15, 22 e 29 são todos ' + DOWS[sd] + ' (5 ao todo), enquanto ' + DOWS[(sd + 4) % 7] + ' cai nos dias 5, 12, 19 e 26 (4 ao todo).',
        { mode: 'mc', trap: 'Cálculo avançado de calendário mensal completo (os dias 29/30/31 dão origem ao 5.º dia)', svg: H.SVG1.miniCal(m + ' .º mês', sd) });
    },
    function () { // T20 [高階] 後天／大前天兩步星期推算
      var d = H.ri(0, 6), k = H.ri(3, 4);
      var today = (d + 5) % 7; // 後天是 d → 今天是 d-2
      var ans = (today + k) % 7;
      var wr = pickOtherDows(ans, 3);
      return H.mkQ(3, '[Depois de amanhã] é ' + DOWS[d] + '. A partir de [hoje], daqui a ' + k + ' dias, que dia da semana será?',
        DOWS[ans], wr,
        'Depois de amanhã é ' + DOWS[d] + ' → recuando 2 dias, hoje é ' + DOWS[today] + '; somando mais ' + k + ' dias, será ' + DOWS[ans] + '!',
        { mode: 'mc', trap: 'Contar diretamente a partir de depois de amanhã sem descobrir primeiro qual é o dia de «hoje»' });
    }
  ];

  // =========================================================================
  // 12. MATH-P1-12-SOLIDS：立體圖形（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-12-SOLIDS'] = [
    function () { // T01 [SVG] 辨認角柱
      return H.mkQ(1, 'Que sólido geométrico representa a figura abaixo?',
        'Prisma', ['Cilindro', 'Pirâmide', 'Esfera'],
        'Tem duas bases (superior e inferior) iguais na forma e no tamanho, e faces laterais planas em forma de quadrilátero: é um prisma.',
        { mode: 'mc', svg: H.SVG1.solidFig('prism') });
    },
    function () { // T02 [SVG] 辨認圓柱
      return H.mkQ(1, 'Que sólido geométrico representa a figura abaixo?',
        'Cilindro', ['Prisma', 'Cone', 'Esfera'],
        'Tem duas bases circulares do mesmo tamanho e uma superfície curva no meio: é um cilindro.',
        { mode: 'mc', svg: H.SVG1.solidFig('cylinder') });
    },
    function () { // T03 [SVG] 辨認角錐
      return H.mkQ(1, 'Que sólido geométrico representa a figura abaixo?',
        'Pirâmide', ['Prisma', 'Cone', 'Cilindro'],
        'Tem um vértice pontiagudo e todas as faces são planas (as faces laterais são triângulos): é uma pirâmide.',
        { mode: 'mc', svg: H.SVG1.solidFig('pyramid') });
    },
    function () { // T04 [SVG] 辨認圓錐
      return H.mkQ(1, 'Que sólido geométrico representa a figura abaixo?',
        'Cone', ['Pirâmide', 'Cilindro', 'Esfera'],
        'Tem um vértice pontiagudo, uma base circular e uma superfície lateral curva: é um cone.',
        { mode: 'mc', svg: H.SVG1.solidFig('cone') });
    },
    function () { // T05 [SVG] 辨認球體
      return H.mkQ(1, 'Que sólido geométrico representa a figura abaixo?',
        'Esfera', ['Cilindro', 'Cone', 'Prisma'],
        'Toda a superfície é curva e lisa, sem faces planas nem vértices pontiagudos: é uma esfera.',
        { mode: 'mc', svg: H.SVG1.solidFig('sphere') });
    },
    function () { // T06 生活實物：球體
      var obj = H.pick(['Bola de basquete', 'Bola de pingue-pongue', 'Bola de futebol', 'Bolinha de gude']);
      return H.mkQ(1, '"' + obj + ' » tem a forma mais parecida com qual sólido geométrico?',
        'Esfera', ['Cilindro', 'Cone', 'Prisma'],
        obj + ' É totalmente redondo, por isso é uma esfera.', { mode: 'mc' });
    },
    function () { // T07 生活實物：圓柱
      var obj = H.pick(['Lata de refrigerante', 'Rolo de papel higiênico', 'Tubo cilíndrico de batatas fritas', 'Pilha cilíndrica']);
      return H.mkQ(1, '"' + obj + ' » tem a forma mais parecida com qual sólido geométrico?',
        'Cilindro', ['Prisma', 'Cone', 'Esfera'],
        obj + ' Tem bases circulares planas em cima e em baixo e uma superfície curva no meio: é um cilindro.', { mode: 'mc' });
    },
    function () { // T08 生活實物：角柱
      var obj = H.pick(['Caixa de lenços de papel', 'Caixa de sapatos', 'Cubo mágico', 'Tijolo em forma de paralelepípedo']);
      return H.mkQ(1, '"' + obj + ' » tem a forma mais parecida com qual sólido geométrico?',
        'Prisma', ['Cilindro', 'Pirâmide', 'Cone'],
        obj + ' Todas as faces são planas e as bases superior e inferior são iguais: é um prisma.', { mode: 'mc' });
    },
    function () { // T09 生活實物：圓錐
      var obj = H.pick(['Cone de sorvete', 'Chapéu de festa em cone', 'Cone de trânsito', 'Chapéu pontiagudo de Natal']);
      return H.mkQ(1, '"' + obj + ' » tem a forma mais parecida com qual sólido geométrico?',
        'Cone', ['Pirâmide', 'Cilindro', 'Esfera'],
        obj + ' Tem base circular e ponta afiada no topo: é um cone.', { mode: 'mc' });
    },
    function () { // T10 最容易向任意方向滾動的立體
      return H.mkQ(1, 'Ao empurrar levemente sobre uma mesa plana, qual sólido geométrico rola mais facilmente em [qualquer direção]?',
        'Esfera', ['Prisma', 'Pirâmide', 'Cubo'],
        'A esfera tem toda a superfície curva, sem faces planas, por isso rola facilmente para todas as direções.', { mode: 'mc' });
    },
    function () { // T11 全都是平面的立體
      var pickPrism = H.ri(0, 1) === 1;
      var ans = pickPrism ? 'Prisma' : 'Pirâmide';
      return H.mkQ(1, 'Qual dos seguintes sólidos geométricos tem [apenas faces planas], sem nenhuma superfície curva?',
        ans, ['Cilindro', 'Cone', 'Esfera'],
        ans + ' Todas as faces são planas; o cilindro, o cone e a esfera têm superfícies curvas.', { mode: 'mc' });
    },
    function () { // T12 圓柱有多少個平面
      return H.mkQ(1, 'Quantas [faces planas] tem um cilindro?',
        '2 moedas', ['1 moeda', '0', '3 vezes'],
        'O cilindro tem apenas 2 faces circulares planas (no topo e na base) e 1 superfície curva no meio.', { mode: 'fill' });
    },
    function () { // T13 [SVG][陷阱] 圓柱既可疊起又可滾動
      return H.mkQ(2, 'Sobre o «cilindro» da figura abaixo, qual das seguintes afirmações está [correta]?',
        'Apoiado numa face plana pode ser empilhado com firmeza; deitado sobre a superfície curva pode rolar',
        ['Não pode rolar de jeito nenhum, só pode ser empilhado', 'Só pode rolar, nunca consegue ficar em pé com firmeza', 'Tem uma ponta afiada no topo'],
        'O cilindro tem 2 faces planas e 1 superfície curva: em pé pode ser empilhado e deitado pode rolar!',
        { mode: 'mc', trap: 'Pensar que o cilindro só pode rolar ou só pode ser empilhado', svg: H.SVG1.solidFig('cylinder') });
    },
    function () { // T14 [SVG][陷阱] 角錐 vs 圓錐分別
      return H.mkQ(2, 'Tanto a pirâmide como o cone têm um vértice pontiagudo, mas qual destes sólidos [não tem nenhuma superfície curva]?',
        'Pirâmide', ['Cone', 'Nenhum dos dois tem superfície curva', 'Ambos têm superfície curva'],
        'As faces laterais e a base da pirâmide são todas planas; a superfície lateral do cone é curva!',
        { mode: 'mc', trap: 'Confundir se a pirâmide e o cone têm superfície curva', svg: H.SVG1.solidFig('pyramid') });
    },
    function () { // T15 [SVG][陷阱] 立體斜放／倒轉仍是原來的立體
      var pair = H.pick([
        ['Cone', 'cone', 'Segurar um cone de sorvete (cone) virado ao contrário, com a ponta para baixo'],
        ['Cilindro', 'cylinder', 'Colocar uma lata de refrigerante (cilindro) deitada na mesa'],
        ['Prisma', 'prism', 'Colocar uma caixa de lenços (prisma) em pé na vertical']
      ]);
      var others = ['Prisma', 'Cilindro', 'Cone', 'Esfera'].filter(function (x) { return x !== pair[0]; });
      return H.mkQ(2, pair[2] + ', a que tipo de sólido geométrico pertence agora?',
        pair[0], others,
        'Mudar a posição não altera a forma do sólido; ele continua a ser ' + pair[0] + '!',
        { mode: 'mc', trap: 'Pensar que mudar a posição altera o tipo de sólido geométrico', svg: H.SVG1.solidFig(pair[1]) });
    },
    function () { // T16 [陷阱] 球體有多少個平面？（0 個！）
      return H.mkQ(2, 'Quantas [faces planas] tem uma esfera?',
        '0', ['1 moeda', '2 moedas', '4 números'],
        'Toda a superfície da esfera é curva, sem nenhuma face plana, portanto o número de faces planas é 0!',
        { mode: 'mc', trap: 'Confundir a superfície curva da esfera com 1 face plana' });
    },
    function () { // T17 [陷阱] 疊高塔最底層哪一種不能穩穩承托？
      return H.mkQ(2, 'Uma criança quer empilhar blocos para construir uma torre alta. Qual dos seguintes sólidos é [o menos adequado] para colocar na base e apoiar outros blocos em cima?',
        'Esfera', ['Cubo (prisma)', 'Paralelepípedo (prisma)', 'Cilindro em pé'],
        'A esfera não tem faces planas; se for colocada na base, vai rolar e não consegue sustentar os blocos de cima com firmeza!',
        { mode: 'mc', trap: 'Não considerar que a superfície de apoio precisa ser plana' });
    },
    function () { // T18 [陷阱] 圓柱和圓錐的共同特徵
      return H.mkQ(2, 'O que têm em comum o «cilindro» e o «cone»?',
        'Ambos têm base circular e superfície curva',
        ['Ambos têm vértice pontiagudo', 'Ambos têm 2 faces planas', 'Ambos são formados apenas por faces planas'],
        'Tanto o cilindro como o cone têm superfície curva e base circular plana (o cilindro tem 2 bases circulares e nenhum vértice pontiagudo; o cone tem 1 base circular e 1 vértice pontiagudo).',
        { mode: 'mc', trap: 'Confundir as características comuns de prismas/cilindros e pirâmides/cones' });
    },
    function () { // T19 [高階] 組合模型中點數「有曲面」的立體（過濾干擾項！）
      var nPrism = H.ri(3, 6), nPyr = H.ri(1, 3), nCyl = H.ri(2, 5), nCone = H.ri(1, 4), nSph = H.ri(1, 3);
      var curved = nCyl + nCone + nSph;
      var tot = nPrism + nPyr + curved;
      var name = H.pick(H.NAMES);
      return H.mkQ(3, name + ' usou ' + nPrism + ' prismas, ' + nPyr + ' pirâmides, ' + nCyl + ' cilindros, ' + nCone + ' cones e ' + nSph + ' esferas para construir um castelo. Quantos desses sólidos [têm superfície curva] no total?',
        curved + ' maçãs', [tot + ' maçãs', (nCyl + nSph) + ' maçãs', (nPrism + nPyr) + ' maçãs'],
        'Os que têm superfície curva são cilindros, cones e esferas: ' + nCyl + ' + ' + nCone + ' + ' + nSph + ' = ' + curved + ' no total (prismas e pirâmides têm apenas faces planas, por isso não contam!).',
        { mode: 'fill', trap: 'Classificação avançada: esquecer o cone ou somar por engano prismas e pirâmides' });
    },
    function () { // T20 [高階] 蒙眼摸立體推理（三維特徵配對）
      var riddles = [
        { clue: 'Tem 1 vértice pontiagudo, uma base circular plana e uma superfície lateral curva', ans: 'Cone', wr: ['Pirâmide', 'Cilindro', 'Esfera'] },
        { clue: 'Não tem vértice pontiagudo, tem 2 faces circulares planas do mesmo tamanho e rola quando deitado', ans: 'Cilindro', wr: ['Cone', 'Prisma', 'Esfera'] },
        { clue: 'Tem 1 vértice pontiagudo e ao toque todas as faces são planas, sem nenhuma superfície curva', ans: 'Pirâmide', wr: ['Cone', 'Prisma', 'Cilindro'] }
      ];
      var r = H.pick(riddles);
      return H.mkQ(3, 'Dentro da caixa misteriosa há um sólido geométrico. Lucas colocou a mão lá dentro, apalpou e disse: « ' + r.clue + '.» Que sólido é esse?',
        r.ans, r.wr,
        'Pela pista « ' + r.clue + ' », podemos concluir que é: ' + r.ans + '!',
        { mode: 'mc', trap: 'Dedução avançada combinando várias características' });
    }
  ];

  // =========================================================================
  // 13. MATH-P1-13-SHAPES2D：平面圖形（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-13-SHAPES2D'] = [
    function () { // T01 [SVG] 辨認三角形
      return H.mkQ(1, 'Que figura plana é a da imagem abaixo?',
        'Triângulo', ['Quadrilátero', 'Pentágono', 'Círculo'],
        'A figura é formada por 3 linhas retas e tem 3 ângulos: é um triângulo.',
        { mode: 'mc', svg: H.SVG1.shape2D('tri') });
    },
    function () { // T02 [SVG] 辨認四邊形
      return H.mkQ(1, 'Que figura plana é a da imagem abaixo?',
        'Quadrilátero', ['Triângulo', 'Pentágono', 'Hexágono'],
        'A figura é formada por 4 linhas retas: é um quadrilátero.',
        { mode: 'mc', svg: H.SVG1.shape2D('quad') });
    },
    function () { // T03 [SVG] 辨認五邊形
      return H.mkQ(1, 'Conte o número de lados retos: que figura plana é a da imagem abaixo?',
        'Pentágono', ['Quadrilátero', 'Hexágono', 'Triângulo'],
        'Contando, há 5 lados retos, por isso é um pentágono.',
        { mode: 'mc', svg: H.SVG1.shape2D('pent') });
    },
    function () { // T04 [SVG] 辨認六邊形
      return H.mkQ(1, 'Conte o número de lados retos: que figura plana é a da imagem abaixo?',
        'Hexágono', ['Pentágono', 'Quadrilátero', 'Triângulo'],
        'Contando, há 6 lados retos, por isso é um hexágono.',
        { mode: 'mc', svg: H.SVG1.shape2D('hex') });
    },
    function () { // T05 [SVG] 辨認圓形
      return H.mkQ(1, 'Que figura plana é a da imagem abaixo?',
        'Círculo', ['Esfera', 'Triângulo', 'Quadrilátero'],
        'Este é um círculo plano (atenção: a esfera é um sólido 3D; a figura plana chama-se círculo).',
        { mode: 'mc', svg: H.SVG1.shape2D('circle') });
    },
    function () { // T06 多邊形有幾條直邊
      var p = H.pick([['Triângulo', 3], ['Quadrilátero', 4], ['Pentágono', 5], ['Hexágono', 6]]);
      var wr = [3, 4, 5, 6].filter(function (n) { return n !== p[1]; }).map(function (n) { return n + ' lados'; });
      return H.mkQ(1, 'Quantos lados retos tem um ' + p[0] + '?',
        p[1] + ' lados', wr,
        p[0] + ' é formado por ' + p[1] + ' lados retos.', { mode: 'fill' });
    },
    function () { // T07 由邊數定形狀名稱
      var p = H.pick([['Triângulo', 3], ['Quadrilátero', 4], ['Pentágono', 5], ['Hexágono', 6]]);
      var wr = ['Triângulo', 'Quadrilátero', 'Pentágono', 'Hexágono'].filter(function (s) { return s !== p[0]; });
      return H.mkQ(1, 'Uma figura plana fechada é formada exatamente por ' + p[1] + ' linhas retas. Que figura é?',
        p[0], wr,
        'é formado por ' + p[1] + ' linhas retas formam a figura fechada: ' + p[0] + '。', { mode: 'mc' });
    },
    function () { // T08 圓形有多少條直邊
      return H.mkQ(1, 'Quantos [lados retos] tem um círculo?',
        '0 lados', ['1', '2', '4'],
        'O círculo é formado apenas por 1 linha curva fechada e não tem lados retos (0).', { mode: 'fill' });
    },
    function () { // T09 生活物件平面形狀配對
      var items = [
        ['superfície de um cartão Octopus', 'Quadrilátero', ['Triângulo', 'Círculo', 'Pentágono']],
        ['face de uma moeda de 1 dólar', 'Círculo', ['Quadrilátero', 'Triângulo', 'Hexágono']],
        ['superfície de um esquadro', 'Triângulo', ['Quadrilátero', 'Círculo', 'Pentágono']],
        ['cada célula de um favo de mel', 'Hexágono', ['Quadrilátero', 'Triângulo', 'Círculo']]
      ];
      var it = H.pick(items);
      return H.mkQ(1, '"' + it[0] + ' » tem que forma?',
        it[1], it[2],
        it[0] + ' tem a forma de ' + it[1] + '。', { mode: 'mc' });
    },
    function () { // T10 飲管圍多邊形
      var n = H.pick([3, 4, 5, 6]);
      var map = { 3: 'Triângulo', 4: 'Quadrilátero', 5: 'Pentágono', 6: 'Hexágono' };
      var wr = ['Triângulo', 'Quadrilátero', 'Pentágono', 'Hexágono'].filter(function (s) { return s !== map[n]; });
      return H.mkQ(1, 'Usando ' + n + ' palhinhas retas ligadas ponta a ponta para formar uma figura fechada, que figura se forma?',
        map[n], wr,
        n + ' palhinhas retas correspondem a ' + n + ' lados retos, que formam um ' + map[n] + '。', { mode: 'mc' });
    },
    function () { // T11 釘板橡筋數頂點（角）
      var p = H.pick([['Triângulo', 3], ['Pentágono', 5], ['Hexágono', 6]]);
      var wr = [3, 4, 5, 6].filter(function (x) { return x !== p[1]; }).map(function (x) { return x + ' ovos'; });
      return H.mkQ(1, 'No geoplano, forma-se com um elástico um ' + p[0] + '. Quantos ângulos tem ao todo?',
        p[1] + ' ovos', wr,
        p[0] + ' Há ' + p[1] + ' lados e ' + p[1] + ' ângulos.', { mode: 'fill' });
    },
    function () { // T12 區分平面圖形與立體圖形
      var ans = H.pick(['Pentágono', 'Hexágono', 'Triângulo', 'Círculo']);
      return H.mkQ(1, 'Qual das seguintes opções é uma «figura plana» (e não um sólido geométrico)?',
        ans, ['Esfera', 'Cilindro', 'Pirâmide'],
        ans + ' é uma figura plana; a esfera, o cilindro e a pirâmide são sólidos geométricos.', { mode: 'mc' });
    },
    function () { // T13 [SVG][陷阱] 用立體底面印出平面圖形
      var cases = [
        ['Cilindro', 'cylinder', 'Círculo', ['Triângulo', 'Quadrilátero', 'Pentágono']],
        ['Cone', 'cone', 'Círculo', ['Triângulo', 'Quadrilátero', 'Hexágono']],
        ['paralelepípedo (prisma quadrangular)', 'prism', 'Quadrilátero', ['Círculo', 'Triângulo', 'Pentágono']]
      ];
      var c = H.pick(cases);
      return H.mkQ(2, 'Se molharmos a base plana de « ' + c[0] + ' » em tinta de carimbo e a carimbarmos numa folha branca, que figura plana se obtém?',
        c[2], c[3],
        c[0] + ' tem como base ' + c[2] + ', pelo que a figura obtida é ' + c[2] + '!',
        { mode: 'mc', trap: 'Confundir o nome do sólido geométrico com a forma plana da sua base', svg: H.SVG1.solidFig(c[1]) });
    },
    function () { // T14 [陷阱] 旋轉圖形形狀不變
      return H.mkQ(2, 'Se rodarmos um quadrado de forma inclinada (com um bico virado para cima), continua a ser um quadrilátero?',
        'Sim, continua a ser um quadrado (e também um quadrilátero)',
        ['Não, passou a ser um triângulo', 'Não, passou a ser um pentágono', 'Não, passou a ser um círculo'],
        'Rodar uma figura não altera o número de lados nem a sua forma: continua a ser um quadrado / quadrilátero!',
        { mode: 'mc', trap: 'Pensar erradamente que um quadrado inclinado deixa de ser um quadrado / quadrilátero' });
    },
    function () { // T15 [陷阱] 沒有封閉（有缺口）不算多邊形
      return H.mkQ(2, 'A Sofia desenhou 4 linhas retas, mas duas delas não se tocaram (ficou uma abertura). Esta figura é um quadrilátero?',
        'Não, porque não está fechada',
        ['Sim, porque tem 4 linhas retas', 'Sim, porque tem lados retos', 'Sim, é um pentágono'],
        'Um polígono tem de ser formado por linhas retas ligadas ponta a ponta e completamente fechadas; se houver uma abertura, não é um quadrilátero!',
        { mode: 'mc', trap: 'Ignorar a condição de que um polígono tem de ser fechado' });
    },
    function () { // T16 [陷阱] 含曲線邊不算三角形／多邊形
      return H.mkQ(2, 'Uma fatia de pizza tem a forma delimitada por «2 linhas retas e 1 linha curva» (um setor circular). É um triângulo?',
        'Não, porque um triângulo tem de ser formado apenas por linhas retas',
        ['Sim, porque tem exatamente 3 lados', 'Sim, é um quadrilátero', 'Sim, porque tem pontas agudas'],
        'Os 3 lados de um triângulo têm de ser todos linhas retas; se houver alguma linha curva, não é um triângulo!',
        { mode: 'mc', trap: 'Ignorar que todos os lados de um polígono têm de ser linhas retas' });
    },
    function () { // T17 [陷阱] 兩個正方形拼在一起變什麼形？
      return H.mkQ(2, 'Juntando lado a lado 2 quadrados iguais bem encostados, que figura forma o contorno exterior?',
        'Retângulo (quadrilátero)', ['Octógono', 'Hexágono', 'Triângulo'],
        'Quando se juntam dois quadrados, o contorno exterior continua a ter apenas 4 lados retos, formando um retângulo (quadrilátero), e nunca um octógono!',
        { mode: 'mc', trap: 'Somar erradamente o número de lados e responder octógono' });
    },
    function () { // T18 [陷阱] 香港集合包容概念：正方形與長方形均屬四邊形
      return H.mkQ(2, 'De acordo com a classificação da matemática escolar, qual das seguintes afirmações está correta?',
        'Tanto o quadrado como o retângulo pertencem aos quadriláteros',
        ['Apenas o retângulo pertence aos quadriláteros; o quadrado não', 'Apenas o quadrado pertence aos quadriláteros; o retângulo não', 'O quadrado, o retângulo e o círculo pertencem todos aos quadriláteros'],
        'Qualquer figura plana fechada formada por 4 linhas retas é um quadrilátero, pelo que tanto o quadrado como o retângulo são quadriláteros!',
        { mode: 'mc', trap: 'Ignorar que tanto o quadrado como o retângulo são quadriláteros' });
    },
    function () { // T19 [高階] 長方形紙剪去 1 隻角變成五邊形！
      return H.mkQ(3, 'Uma folha retangular de papel tem originalmente 4 cantos. Se cortarmos em linha reta 1 desses cantos pequenos, que figura fica a parte maior restante?',
        'Pentágono', ['Triângulo', 'Quadrilátero', 'Hexágono'],
        'Cortar 1 canto pequeno cria 1 novo lado inclinado, passando de 4 lados para 5 lados, pelo que passa a ser um pentágono!',
        { mode: 'mc', trap: 'Visualização espacial avançada: pensar erradamente que ao cortar 1 canto ficam 3 cantos e se torna um triângulo' });
    },
    function () { // T20 [高階] 數組合隱藏圖形（2 小拼 1 大 ＝ 3 個）
      var isSq = H.ri(0, 1) === 1;
      if (isSq) {
        return H.mkQ(3, 'Desenham-se 2 quadrados pequenos iguais lado a lado bem encostados (1 à esquerda e 1 à direita, como uma janela de 2 quadrados). Quantos quadriláteros se podem contar ao todo na figura?',
          '3 vezes', ['2 moedas', '4 números', '1 moeda'],
          '1 quadrado pequeno à esquerda + 1 quadrado pequeno à direita + 1 retângulo grande formado pelos dois juntos = 3 quadriláteros ao todo!',
          { mode: 'fill', trap: 'Contagem combinada avançada: esquecer-se de contar o quadrilátero grande exterior' });
      }
      return H.mkQ(3, 'Num triângulo grande, traça-se uma linha reta do vértice superior até à base, dividindo-o em 2 triângulos pequenos (esquerdo e direito). Quantos triângulos se podem contar ao todo na figura?',
        '3 vezes', ['2 moedas', '4 números', '1 moeda'],
        '1 triângulo pequeno à esquerda + 1 triângulo pequeno à direita + 1 triângulo grande completo = 3 triângulos ao todo!',
        { mode: 'fill', trap: 'Contagem combinada avançada: esquecer-se de contar o triângulo grande exterior' });
    }
  ];

  // =========================================================================
  // 14. MATH-P1-14-LINES：直線與曲線（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-14-LINES'] = [
    function () { // T01 [SVG] 辨認直線
      return H.mkQ(1, 'Que tipo de linha está desenhada na figura abaixo?',
        'Linha reta', ['Linha curva', 'Círculo', 'Pirâmide'],
        'Esta linha é direita e não se dobra, portanto é uma linha reta.',
        { mode: 'mc', svg: H.SVG1.lineFig('straight') });
    },
    function () { // T02 [SVG] 辨認曲線
      return H.mkQ(1, 'Que tipo de linha está desenhada na figura abaixo?',
        'Linha curva', ['Linha reta', 'Quadrado', 'Triângulo'],
        'Esta linha é curvada, portanto é uma linha curva.',
        { mode: 'mc', svg: H.SVG1.lineFig('curve') });
    },
    function () { // T03 [SVG] 同時有直線和曲線的圖形
      return H.mkQ(1, 'Observa o contorno do semicírculo abaixo. Por que tipo de linhas é formado?',
        'Tem tanto linha reta como linha curva', ['Tem apenas linhas retas', 'Tem apenas linhas curvas', 'Não tem linhas'],
        'A parte inferior do semicírculo é uma linha reta e a parte superior arqueada é uma linha curva, logo tem tanto linha reta como linha curva.',
        { mode: 'mc', svg: H.SVG1.lineFig('both') });
    },
    function () { // T04 畫直線的文具
      return H.mkQ(1, 'Para desenhar uma linha bem reta no caderno, qual dos seguintes materiais escolares deves usar?',
        'Régua', ['Moeda redonda', 'Borracha', 'Afia-lápis'],
        'Com o bordo reto da régua pode desenhar-se uma linha bem reta.', { mode: 'mc' });
    },
    function () { // T05 生活物件找直線
      var straightObj = H.pick(['O bordo reto de um livro', 'O bordo reto do quadro', 'Um atacador esticado', 'O bordo da moldura da porta']);
      return H.mkQ(1, 'Qual dos seguintes exemplos do dia a dia se parece mais com uma «linha reta»?',
        straightObj, ['Um arco-íris no céu', 'Um arco de ginástica redondo', 'O contorno curvado de uma banana'],
        straightObj + ' é bem direito e sem curvas, sendo um exemplo de linha reta.', { mode: 'mc' });
    },
    function () { // T06 生活物件找曲線
      var curveObj = H.pick(['Um arco-íris no céu', 'Um arco de ginástica redondo', 'Uma fita ondulada', 'O contorno de uma banana']);
      return H.mkQ(1, 'Qual dos seguintes exemplos do dia a dia se parece mais com uma «linha curva»?',
        curveObj, ['O bordo de uma régua', 'O bordo do manual de Matemática', 'Um elástico bem esticado'],
        curveObj + ' é curvado, pertencendo a uma linha curva.', { mode: 'mc' });
    },
    function () { // T07 圓形只有曲線
      return H.mkQ(1, 'Por que tipo de linhas é formado o contorno de um «círculo»?',
        'Tem apenas linhas curvas', ['Tem apenas linhas retas', 'Tem tanto linha reta como linha curva', 'Apenas por 4 linhas retas'],
        'O círculo é formado por 1 linha curva suave, sem linhas retas.', { mode: 'mc' });
    },
    function () { // T08 三角形／正方形／長方形只有直線
      var shape = H.pick(['Triângulo', 'Quadrado', 'retângulo', 'Pentágono']);
      return H.mkQ(1, '"' + shape + ' » é formado por que tipo de linhas?',
        'Tem apenas linhas retas', ['Tem apenas linhas curvas', 'Tem tanto linha reta como linha curva', 'Não tem linhas retas'],
        shape + ' tem todos os lados em linha reta.', { mode: 'mc' });
    },
    function () { // T09 大楷字母只有直線
      var ch = H.pick(['A', 'E', 'F', 'H', 'L', 'T', 'Z']);
      return H.mkQ(1, 'A letra maiúscula de imprensa « ' + ch + ' » é formada por que tipo de linhas?',
        'Tem apenas linhas retas', ['Tem apenas linhas curvas', 'Tem tanto linha reta como linha curva', 'Apenas por círculos'],
        'A letra ' + ch + ' tem todos os traços em linha reta.', { mode: 'mc' });
    },
    function () { // T10 大楷字母只有曲線
      var ch = H.pick(['C', 'O', 'S']);
      return H.mkQ(1, 'A letra maiúscula de imprensa « ' + ch + ' » é formada por que tipo de linhas?',
        'Tem apenas linhas curvas', ['Tem apenas linhas retas', 'Tem tanto linha reta como linha curva', 'Tem apenas 2 linhas retas'],
        'A letra ' + ch + ' é toda curvada, tendo apenas linhas curvas.', { mode: 'mc' });
    },
    function () { // T11 阿拉伯數字線條分類
      var isCur = H.ri(0, 1) === 1;
      var num = isCur ? H.pick(['0', '3', '8']) : H.pick(['1', '4', '7']);
      return H.mkQ(1, 'O algarismo padrão « ' + num + ' » é formada por que tipo de linhas?',
        isCur ? 'Tem apenas linhas curvas' : 'Tem apenas linhas retas',
        [isCur ? 'Tem apenas linhas retas' : 'Tem apenas linhas curvas', 'Tem tanto linha reta como linha curva', 'Não tem linha nenhuma'],
        'O algarismo ' + num + (isCur ? ' é todo curvado, formado apenas por linhas curvas.' : ' é todo direito, formado apenas por linhas retas.'), { mode: 'mc' });
    },
    function () { // T12 兩點間直線最短
      var name = H.pick(H.NAMES);
      return H.mkQ(1, name + ' De casa até à escola há dois caminhos: o caminho A é uma linha reta e o caminho B é uma linha curva sinuosa. Qual dos caminhos é mais curto?',
        'Caminho A (a linha reta é mais curta)', ['Caminho B (a linha curva é mais curta)', 'Os dois caminhos têm o mesmo comprimento', 'Não é possível comparar'],
        'Entre dois pontos, a distância em linha reta é a mais curta!', { mode: 'mc' });
    },
    function () { // T13 [SVG][陷阱] 斜放的線仍是直線！
      return H.mkQ(2, 'A linha na figura abaixo está inclinada (não está nem na horizontal nem na vertical). A que tipo de linha pertence?',
        'Linha reta', ['Linha curva', 'Meia linha reta e meia linha curva', 'Arco de circunferência'],
        'Desde que a linha seja direita e sem curvas, quer esteja na horizontal, na vertical ou inclinada, é sempre uma linha reta!',
        { mode: 'mc', trap: 'Pensar erradamente que uma linha inclinada não é uma linha reta', svg: H.SVG1.lineFig('straight') });
    },
    function () { // T14 [陷阱] 同時有直線和曲線的大楷字母
      var ch = H.pick(['B', 'D', 'P', 'R']);
      return H.mkQ(2, 'A letra maiúscula de imprensa « ' + ch + ' » é formada por que tipo de linhas?',
        'Tem tanto linha reta como linha curva', ['Tem apenas linhas curvas', 'Tem apenas linhas retas', 'Tem apenas 1 linha reta'],
        'A letra ' + ch + ' tem uma linha reta à esquerda e uma linha curva à direita: tem ambos!',
        { mode: 'mc', trap: 'Não reparar na parte reta e responder erradamente que tem apenas linhas curvas' });
    },
    function () { // T15 [陷阱] 折線（Z 字形／閃電形）全部都是直線！
      return H.mkQ(2, 'A Beatriz usou uma régua para desenhar uma linha poligonal em forma de «Z», parecida com um relâmpago. Esta figura contém alguma linha curva?',
        'Não contém; são todas linhas retas', ['Contém, porque tem cantos onde muda de direção', 'São todas linhas curvas', 'Tem 2 linhas curvas e 1 linha reta'],
        'Uma linha poligonal com cantos bicudos é formada por várias linhas retas ligadas entre si — não há qualquer linha curva!',
        { mode: 'mc', trap: 'Confundir erradamente uma linha poligonal com cantos com uma linha curva' });
    },
    function () { // T16 [陷阱] 繩子放鬆 vs 拉緊的變化
      return H.mkQ(2, 'Um fio de lã está pousado na mesa em forma de onda (linha curva). Se puxarmos bem as duas pontas do fio até ficar esticado, em que tipo de linha se transforma?',
        'Linha reta', ['Continua a ser uma linha curva', 'Círculo', 'Tem tanto linha reta como linha curva'],
        'Ao esticar bem um fio mole até ficar direito, ele passa de linha curva a linha reta!',
        { mode: 'mc', trap: 'Não notar que a natureza da linha muda depois de o objeto ser esticado' });
    },
    function () { // T17 [SVG][陷阱] 數半圓有幾條直線和幾條曲線
      return H.mkQ(2, 'Observa o semicírculo abaixo. Quantas linhas retas e quantas linhas curvas tem o seu contorno ao todo?',
        '1 linha reta e 1 linha curva', ['0 linhas retas e 1 linha curva', '2 linhas retas e 1 linha curva', '1 linha reta e 2 linhas curvas'],
        'A base do semicírculo é 1 linha reta e o arco superior é 1 linha curva!',
        { mode: 'mc', trap: 'Esqueceu-se de contar 1 linha reta na base do semicírculo', svg: H.SVG1.lineFig('both') });
    },
    function () { // T18 [陷阱] 操場跑道形（兩直道＋兩彎道）
      return H.mkQ(2, 'A pista de atletismo da escola tem duas retas compridas e duas curvas nas extremidades. Por que linhas é formado o contorno da pista?',
        '2 linhas retas e 2 linhas curvas', ['Apenas 1 linha curva', '4 linhas retas', '1 linha reta e 1 linha curva'],
        'Os dois lados da pista são 2 linhas retas e as duas extremidades são 2 linhas curvas; juntos, há linhas retas e linhas curvas!',
        { mode: 'mc', trap: 'Confundiu toda a pista com um círculo formado apenas por linhas curvas' });
    },
    function () { // T19 [高階] 漢字筆畫純直線辨別
      var straightChar = H.pick(['D', '工', '王', '土']);
      return H.mkQ(3, 'Qual dos seguintes carateres chineses impressos é formado 【apenas por linhas retas】, sem nenhum traço curvo?',
        '"' + straightChar + '"', ['"九"', '"心"', '"乙"'],
        '"' + straightChar + '" é formado apenas por traços retos horizontais e verticais; já "九, 心, 乙" têm todos traços curvos!',
        { mode: 'mc', trap: 'Observação geométrica avançada de carateres' });
    },
    function () { // T20 [高階] 拱門外框（長方形上方接半圓，不計內部重疊邊！）
      return H.mkQ(3, 'O 【contorno】 de uma janela é formado por "1 retângulo em baixo" e "1 semicírculo no topo" unidos perfeitamente em forma de arco (sem linha na junção intermédia). Quantas linhas retas e quantas linhas curvas tem o 【contorno】 deste arco ao todo?',
        '3 linhas retas e 1 linha curva', ['4 linhas retas e 1 linha curva', '2 linhas retas e 2 linhas curvas', '3 linhas retas e 2 linhas curvas'],
        'O contorno do arco tem apenas 3 linhas retas (esquerda, direita e base; o lado superior do retângulo é interior e não faz parte do contorno), mais 1 linha curva semicircular no topo!',
        { mode: 'mc', trap: 'Contorno composto avançado: contou por engano o lado interior oculto como 4 linhas retas' });
    }
  ];

  // =========================================================================
  // 15. MATH-P1-15-POSITION：基本方向與相對位置（20 種題型）
  // =========================================================================
  var ROW_SETS = [
    ['Maçã', 'Banana', 'Laranja', 'Pera', 'Uvas'],
    ['Gatinho', 'Cachorrinho', 'Coelhinho', 'Ursinho', 'Patinho'],
    ['Lápis', 'Borracha', 'Régua', 'Tesoura', 'Mochila'],
    ['Autocarro', 'Táxi', 'Elétrico', 'Miniautocarro', 'Bicicleta']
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
      return H.mkQ(1, 'Observa a imagem abaixo: qual está 【mais à esquerda】?',
        items[0], [items[4], items[1], items[2]],
        'A casa mais próxima da seta "← Esquerda" é "' + items[0] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T02 [SVG] 最右邊是哪一個
      var items = pickRow();
      return H.mkQ(1, 'Observa a imagem abaixo: qual está 【mais à direita】?',
        items[4], [items[0], items[3], items[2]],
        'A casa mais próxima da seta "Direita →" é "' + items[4] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T03 [SVG] 某物品的左邊是哪一個
      var items = pickRow(), k = H.ri(1, 4);
      var wr = otherItems(items, k - 1);
      return H.mkQ(1, 'Observa a imagem abaixo: em relação a "' + items[k] + '", qual está imediatamente à 【esquerda】?',
        items[k - 1], wr,
        'Entre os quatro números "' + items[k] + '", movendo uma casa para a esquerda fica "' + items[k - 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T04 [SVG] 某物品的右邊是哪一個
      var items = pickRow(), k = H.ri(0, 3);
      var wr = otherItems(items, k + 1);
      return H.mkQ(1, 'Observa a imagem abaixo: em relação a "' + items[k] + '", qual está imediatamente à 【direita】?',
        items[k + 1], wr,
        'Entre os quatro números "' + items[k] + '", movendo uma casa para a direita fica "' + items[k + 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T05 [SVG] 在 A 和 B 之間的是哪一個
      var items = pickRow(), k = H.ri(1, 3);
      var wr = otherItems(items, k);
      return H.mkQ(1, 'Observa a imagem abaixo: considerando "' + items[k - 1] + '" e "' + items[k + 1] + '", qual está 【entre】 eles?',
        items[k], wr,
        'Entre "' + items[k - 1] + '" e "' + items[k + 1] + '" está "' + items[k] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T06 [SVG] 正中間的是哪一個
      var items = pickRow();
      return H.mkQ(1, 'Observa a imagem abaixo: qual dos 5 objetos está 【bem no meio】?',
        items[2], [items[1], items[3], items[0]],
        'O objeto bem no meio de 5 objetos é o 3.º, ou seja, "' + items[2] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T07 [SVG] 由左數起第 N 個
      var items = pickRow(), n = H.ri(2, 4);
      var wr = otherItems(items, n - 1);
      return H.mkQ(1, 'Observa a imagem abaixo: contando da 【esquerda】, qual é o ' + n + ' .º?',
        items[n - 1], wr,
        'Contando da esquerda para a direita até à ' + n + ' .ª casa, é "' + items[n - 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T08 [SVG] 由右數起第 N 個
      var items = pickRow(), n = H.ri(2, 4);
      var idx = 5 - n;
      var wr = otherItems(items, idx);
      return H.mkQ(1, 'Observa a imagem abaixo: contando da 【direita】, qual é o ' + n + ' .º?',
        items[idx], wr,
        'Contando da direita para a esquerda até à ' + n + ' .ª casa, é "' + items[idx] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T09 上、中、下三層書架位置
      var books = H.pick([['Livro de histórias', 'Livro de matemática', 'Livro ilustrado'], ['Boneco', 'Blocos de construção', 'Bola de futebol']]);
      var askTop = H.ri(0, 1) === 1;
      return H.mkQ(1, 'A estante de brinquedos tem três prateleiras: "' + books[0] + '" fica em cima de "' + books[1] + '" e em baixo de "' + books[2] + '" fica em cima de "' + books[1] + '". O que fica 【 ' + (askTop ? 'mais em cima' : 'mais em baixo') + ' 】?',
        askTop ? books[0] : books[2],
        [books[1], askTop ? books[2] : books[0], 'Mesma altura'],
        'A ordem de cima para baixo é: ' + books[0] + ', ' + books[1] + ', ' + books[2] + '。', { mode: 'mc' });
    },
    function () { // T10 前後排隊順序
      var ps = [H.NAMES[0], H.NAMES[1], H.NAMES[2]];
      var askFront = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Na fila para comprar bilhetes, ' + ps[0] + ' está à frente de ' + ps[1] + ' e atrás de ' + ps[2] + ' está à frente de ' + ps[1] + '. Quem está 【 ' + (askFront ? 'mais à frente' : 'mais atrás') + '】?',
        askFront ? ps[0] : ps[2], [ps[1], askFront ? ps[2] : ps[0], 'Não é possível determinar'],
        'A ordem da frente para trás é: ' + ps[0] + ' → ' + ps[1] + ' → ' + ps[2] + '。', { mode: 'mc' });
    },
    function () { // T11 [SVG] 某物品的左邊共有多少個
      var items = pickRow(), k = H.ri(1, 4);
      var wr = [0, 1, 2, 3, 4].filter(function (x) { return x !== k; }).slice(0, 3).map(function (x) { return x + ' maçãs'; });
      return H.mkQ(1, 'Observa a imagem abaixo: em relação a "' + items[k] + '", quantos objetos há à 【esquerda】?',
        k + ' maçãs', wr,
        'Contando em relação a "' + items[k] + '" todas as casas à esquerda (sem contar o próprio), há ' + k + ' maçãs.',
        { mode: 'fill', svg: H.SVG1.posRow(items) });
    },
    function () { // T12 [SVG] 某物品的右邊共有多少個
      var items = pickRow(), k = H.ri(0, 3), ans = 4 - k;
      var wr = [0, 1, 2, 3, 4].filter(function (x) { return x !== ans; }).slice(0, 3).map(function (x) { return x + ' maçãs'; });
      return H.mkQ(1, 'Observa a imagem abaixo: em relação a "' + items[k] + '", quantos objetos há à 【direita】?',
        ans + ' maçãs', wr,
        'Contando em relação a "' + items[k] + '" todas as casas à direita (sem contar o próprio), há ' + ans + ' maçãs.',
        { mode: 'fill', svg: H.SVG1.posRow(items) });
    },
    function () { // T13 [SVG][陷阱] 「由右數起」方向混淆陷阱
      var items = pickRow(), n = H.pick([2, 4]);
      var rightIdx = 5 - n, leftTrap = n - 1;
      var rest = items.filter(function (_, i) { return i !== rightIdx && i !== leftTrap; });
      return H.mkQ(2, 'Atenção à direção! Observa a imagem abaixo: contando da 【direita】, qual é o ' + n + ' .º?',
        items[rightIdx], [items[leftTrap], rest[0], rest[1]],
        'Deves começar da extremidade direita "' + items[4] + '" como o 1.º e contar para a esquerda; o ' + n + ' .º é "' + items[rightIdx] + '" (não contes por engano da esquerda obtendo "' + items[leftTrap] + '"!)。',
        { mode: 'mc', trap: 'Ignorou "contando da direita" e contou da esquerda por hábito', svg: H.SVG1.posRow(items) });
    },
    function () { // T14 [SVG][陷阱] 逆向問句：「A 在誰的左邊？」
      var items = pickRow(), k = H.ri(1, 3);
      var ansIdx = k + 1, trapIdx = k - 1;
      var rest = items.filter(function (_, i) { return i !== ansIdx && i !== trapIdx && i !== k; });
      return H.mkQ(2, 'Lê com atenção! Observa a imagem abaixo: "' + items[k] + '" está imediatamente à 【esquerda】 de qual objeto?',
        items[ansIdx], [items[trapIdx], items[k], rest[0]],
        '"' + items[k] + '" em relação a "' + items[ansIdx] + '" está à esquerda (cuidado: não pergunta o que está à esquerda de "' + items[k] + '"!).',
        { mode: 'mc', trap: 'Confundiu a frase inversa "A está à esquerda de quem?" com "Quem está à esquerda de A?"', svg: H.SVG1.posRow(items) });
    },
    function () { // T15 [SVG][陷阱] 逆向問句：「A 在誰的右邊？」
      var items = pickRow(), k = H.ri(1, 3);
      var ansIdx = k - 1, trapIdx = k + 1;
      var rest = items.filter(function (_, i) { return i !== ansIdx && i !== trapIdx && i !== k; });
      return H.mkQ(2, 'Lê com atenção! Observa a imagem abaixo: "' + items[k] + '" está imediatamente à 【direita】 de qual objeto?',
        items[ansIdx], [items[trapIdx], items[k], rest[0]],
        '"' + items[k] + '" em relação a "' + items[ansIdx] + '" está à direita (cuidado: não pergunta o que está à direita de "' + items[k] + '"!).',
        { mode: 'mc', trap: 'Confundiu a frase inversa "A está à direita de quem?" com "Quem está à direita de A?"', svg: H.SVG1.posRow(items) });
    },
    function () { // T16 [陷阱] 排隊總人數（前面 a 人、後面 b 人 → 記得加上自己！）
      var name = H.pick(H.NAMES), a = H.ri(3, 7), b = H.ri(3, 7), tot = a + b + 1;
      return H.mkQ(2, 'Os alunos fazem fila para o autocarro escolar; ' + name + ' tem à sua frente ' + a + ' pessoas e atrás de si ' + b + ' pessoas. Quantas pessoas há 【ao todo】 nesta fila?',
        tot + ' pessoas', [(a + b) + ' pessoas', (tot + 1) + ' pessoas', (a + b - 1) + ' pessoas'],
        'À frente ' + a + ' pessoas + ' + name + ' 1 (o próprio) + atrás ' + b + ' pessoas = ' + tot + ' pessoas (não te esqueças de contar o próprio!).',
        { mode: 'fill', trap: 'Esqueceu-se de contar o próprio ao calcular o total da fila' });
    },
    function () { // T17 [陷阱] 排第 N 個 → 前面有 N－1 人！
      var name = H.pick(H.NAMES), n = H.ri(4, 9), ans = n - 1;
      return H.mkQ(2, 'Os alunos fazem fila para receber prémios. Contando da frente, ' + name + ' está em ' + n + ' maçãs. ' + name + ' tem quantos colegas à 【frente】?',
        ans + ' crianças', [n + ' crianças', (n + 1) + ' crianças', (ans - 1) + ' crianças'],
        'está em ' + n + ' .º lugar significa que, contando consigo próprio, há ' + n + ' pessoas, logo à frente há ' + n + ' − 1 = ' + ans + ' colegas!',
        { mode: 'fill', trap: 'Confundiu a "posição ordinal" com "quantas pessoas estão à frente"' });
    },
    function () { // T18 [陷阱] 樓層上下移動（由 1 樓或 2 樓往上走 k 層）
      var startF = H.ri(2, 4), up = H.ri(2, 4), endF = startF + up;
      var name = H.pick(H.NAMES);
      return H.mkQ(2, name + ' Estava inicialmente no ' + startF + ' .º andar e subiu de elevador ' + up + ' andares. A que andar chegou agora?',
        endF + ' .º andar', [(endF - 1) + ' .º andar', (endF + 1) + ' .º andar', Math.abs(startF - up) + ' .º andar'],
        'é formado por ' + startF + ' .º andar a subir ' + up + ' andares: ' + startF + ' + ' + up + ' = ' + endF + ' .º andar.',
        { mode: 'fill', trap: 'Confundiu adição/subtração de andares ou contou mal os pisos' });
    },
    function () { // T19 [高階] 排隊兩端重複計算（由左第 a、由右第 b → a ＋ b － 1！）
      var name = H.pick(H.NAMES), a = H.ri(4, 7), b = H.ri(3, 6), tot = a + b - 1;
      return H.mkQ(3, 'Numa fila de crianças para uma foto de grupo, contando da esquerda ' + name + ' está em ' + a + ' .º, e contando da direita ' + name + ' está em ' + b + ' .º. Quantas crianças há 【ao todo】 nesta fila?',
        tot + ' crianças', [(a + b) + ' crianças', (a + b + 1) + ' crianças', (tot - 1) + ' crianças'],
        name + ' foi contado duas vezes (da esquerda e da direita), por isso é preciso subtrair 1 vez repetida: ' + a + ' + ' + b + ' − 1 = ' + tot + ' crianças!',
        { mode: 'fill', trap: 'Problema avançado de fila: contou a pessoa duas vezes sem subtrair 1' });
    },
    function () { // T20 [高階] 面對面左右相反！
      var hand = H.ri(0, 1) === 1 ? 'mão direita' : 'mão esquerda';
      var opp = hand === 'mão direita' ? 'lado esquerdo' : 'lado direito';
      var same = hand === 'mão direita' ? 'lado direito' : 'lado esquerdo';
      return H.mkQ(3, 'O professor Silva está de pé 【de frente para】 a turma a fazer ginástica matinal. O professor levanta a sua 【 ' + hand + ' 】; para os alunos sentados a olhar para ele, de que lado dos alunos está a mão levantada do professor?',
        opp, [same, 'à frente', 'atrás'],
        'Quando duas pessoas estão 【frente a frente】, a esquerda e a direita ficam completamente invertidas: a ' + hand + ' do professor fica do ' + opp + '!',
        { mode: 'mc', trap: 'Relatividade espacial avançada: esqueceu-se de que frente a frente a esquerda e a direita se invertem' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
