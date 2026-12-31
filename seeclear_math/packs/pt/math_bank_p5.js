(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['pt']=r.LM_MATH_BANKS_BY_LANG['pt']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 5 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
        '<text x="126" y="19" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Base menor ' + top + ' ' + u + '</text>' +
        '<text x="126" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Base maior ' + bot + ' ' + u + '</text>' +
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
        '<text x="117" y="115" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">Comprimento ' + L + ' ' + u + '</text>' +
        '<text x="200" y="96" font-size="11.5" font-weight="800" fill="#0369A1">Largura ' + W + ' ' + u + '</text>' +
        '<text x="56" y="73" text-anchor="end" font-size="11.5" font-weight="800" fill="#047857">Altura ' + Hh + ' ' + u + '</text>' +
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
        [0, 'Norte'], [45, 'Nordeste'], [90, 'Este'], [135, 'Sudeste'],
        [180, 'Sul'], [225, 'Sudoeste'], [270, 'Oeste'], [315, 'Noroeste']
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
        '<text x="' + x0 + '" y="16" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Número de pessoas') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['pt'];
  B.P5 = B.P5 || {};

  // =========================================================================
  // 01. MATH-P5-01-LARGENUM：多位數與大數估算（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-01-LARGENUM'] = [
    function () { // T01 中國數字讀數（百萬位）
      var pack = H.pick([
        ['3 405 200', 'três milhões, quatrocentos e cinco mil e duzentos', 'três milhões, quatrocentos e cinquenta mil e duzentos', 'trinta e quatro milhões, cinquenta mil e duzentos', 'três milhões, quatrocentos mil e cinco mil e duzentos'],
        ['6 080 500', 'seis milhões, oitenta mil e quinhentos', 'seis milhões, oitocentos mil e quinhentos', 'sessenta milhões, oitocentos mil e quinhentos', 'seis milhões, oitenta e cinco mil'],
        ['8 500 040', 'oito milhões, quinhentos mil e quarenta', 'oito milhões, cinquenta mil e quarenta', 'oito milhões, quinhentos mil e quatrocentos', 'oitenta e cinco milhões e quarenta']
      ]);
      return H.mkQ(1, 'Escreve o número grande "' + pack[0] + '" por extenso:',
        pack[1], [pack[2], pack[3], pack[4]], 'Separa o número em grupos de quatro algarismos (classe dos dez milhares e classe simples); zeros seguidos no meio leem-se apenas uma vez e os do final não se leem.', { mode: 'mc' });
    },
    function () { // T02 中國數字寫作阿剌伯數字（千萬級）
      var pack = H.pick([
        ['vinte milhões, quinhentos mil e trezentos', '20 500 300', '20 050 300', '25 000 300', '2 050 300'],
        ['quarenta e três milhões e setenta', '43 000 070', '43 000 700', '40 300 070', '4 300 070'],
        ['setenta milhões, oitenta e quatro mil', '70 084 000', '70 804 000', '7 008 400', '70 080 400']
      ]);
      return H.mkQ(1, 'Escreva "' + pack[0] + ' » em algarismos árabes:',
        pack[1], [pack[2], pack[3], pack[4]], 'Escreve primeiro os algarismos da classe superior e completa as 4 ordens finais (preenchendo com 0 se faltar), obtendo ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 指出指定數字的數位（百萬位 / 十萬位 / 千萬位）
      var d = H.ri(2, 9);
      var num = d + ' 045 618';
      return H.mkQ(1, 'Entre os quatro números "' + num + '", em que ordem está o algarismo "' + d + '"?',
        'Unidades de milhão', ['Centenas de milhar', 'Dezenas de milhão', 'Dezenas de milhar'],
        'A 7.ª ordem a contar da direita é a das unidades de milhão, logo ' + d + ' representa ' + d + ' 000 000。', { mode: 'fill' });
    },
    function () { // T04 指出指定數字所代表的數值
      var d = H.ri(3, 8);
      var num = '1' + d + ' 402 900';
      return H.mkQ(1, 'Entre os quatro números "' + num + '", qual é o valor representado pelo algarismo "' + d + '" representa que valor?',
        d + ' 000 000', [d + '00 000', d + '0 000', d + '0 000 000'],
        d + ' está na ordem das unidades de milhão, logo representa ' + d + ' 000 000(' + d + ' milhões).', { mode: 'mc' });
    },
    function () { // T05 四捨五入取約數至「萬位」
      var m = H.ri(23, 86), th = H.pick([6, 7, 8, 9]);
      var num = m * 10000 + th * 1000 + H.ri(100, 899);
      var ans = (m + 1) * 10000;
      return H.mkQ(1, 'Decomponha ' + num.toLocaleString('en-US') + ' arredondado às [dezenas de milhar]:',
        ans.toLocaleString('en-US'), [(m * 10000).toLocaleString('en-US'), ((m + 1) * 1000).toLocaleString('en-US'), ((m + 10) * 10000).toLocaleString('en-US')],
        'Para arredondar às dezenas de milhar, observe o algarismo dos milhares « ' + th + ' » (≥ 5, arredonda por excesso); soma-se 1 às dezenas de milhar e os restantes algarismos passam a 0, obtendo-se ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T06 四捨五入取約數至「十萬位」（捨去情況）
      var hm = H.ri(14, 78), tm = H.pick([1, 2, 3, 4]);
      var num = hm * 100000 + tm * 10000 + H.ri(1200, 8900);
      var ans = hm * 100000;
      return H.mkQ(1, 'Decomponha ' + num.toLocaleString('en-US') + ' arredondado às [centenas de milhar]:',
        ans.toLocaleString('en-US'), [((hm + 1) * 100000).toLocaleString('en-US'), (hm * 10000).toLocaleString('en-US'), (num - tm * 10000).toLocaleString('en-US')],
        'Observe o algarismo das dezenas de milhar « ' + tm + ' » (< 5, arredonda por defeito); as centenas de milhar mantêm-se e os cinco últimos algarismos passam a 0, obtendo-se ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T07 四捨五入取約數至「百萬位」
      var mm = H.ri(2, 8), hm = H.pick([5, 6, 7, 8, 9]);
      var num = mm * 1000000 + hm * 100000 + H.ri(10000, 89000);
      var ans = (mm + 1) * 1000000;
      return H.mkQ(1, 'Num determinado ano, o número total de visitantes em Hong Kong foi de ' + num.toLocaleString('en-US') + ' entradas. Qual é o valor aproximado arredondado aos [milhões]?',
        ans.toLocaleString('en-US'), [(mm * 1000000).toLocaleString('en-US'), ((mm + 1) * 100000).toLocaleString('en-US'), ((mm + 2) * 1000000).toLocaleString('en-US')],
        'O algarismo das centenas de milhar é ' + hm + ' ≥ 5; soma-se 1 aos milhões e obtém-se ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T08 以「萬」為單位改寫整萬數
      var w = H.ri(125, 680);
      return H.mkQ(1, 'Decomponha ' + (w * 10000).toLocaleString('en-US') + ' expresso em unidades de «dezena de milhar»:',
        w + ' dezenas de milhar', [(w * 10) + ' dezenas de milhar', H.fmt(w / 10, 1) + ' dezenas de milhar', (w * 100) + ' dezenas de milhar'],
        'Retirando os últimos 4 zeros, fica expresso em dezenas de milhar: ' + w + ' dezenas de milhar.', { mode: 'fill' });
    },
    function () { // T09 以「億」為單位認識 9 位數
      var yi = H.ri(2, 9);
      return H.mkQ(1, 'A quantas dezenas de milhar equivale 100 milhões? Ao escrever « ' + yi + ' × 100 milhões» em algarismos árabes, depois do ' + yi + ' há quantos 0?',
        '10 000 dezenas de milhar, com 8 zeros depois', ['1000 dezenas de milhar, com 7 zeros depois', '100 dezenas de milhar, com 6 zeros depois', '100 000 dezenas de milhar, com 9 zeros depois'],
        '100 milhões = 100 000 000 = 10 000 dezenas de milhar, com um total de 8 zeros.', { mode: 'mc' });
    },
    function () { // T10 比較多位數大小（含位數不同）
      return H.mkQ(1, 'Ordene os quatro números seguintes do menor para o maior (só pontua se estiver tudo certo): 989 999, 1 002 000, 1 020 000, 998 999',
        '989 999 < 998 999 < 1 002 000 < 1 020 000',
        ['1 002 000 < 989 999 < 998 999 < 1 020 000', '989 999 < 998 999 < 1 020 000 < 1 002 000', '998 999 < 989 999 < 1 002 000 < 1 020 000'],
        'Compare primeiro o número de algarismos (6 algarismos < 7 algarismos); com o mesmo número de algarismos, compare da ordem mais elevada para a menor.', { mode: 'mc' });
    },
    function () { // T11 大數估算（估計一堆物件總數：先數一小格再乘格數）
      var perBox = H.ri(18, 28), boxes = H.pick([12, 16, 20, 25]);
      var est = perBox * boxes;
      return H.mkQ(1, 'A biblioteca dividiu uma parede de estantes em ' + boxes + ' secções de tamanho semelhante; uma secção tem cerca de ' + perBox + ' livros. Estime quantos livros há aproximadamente em toda a parede de estantes.',
        'Cerca de ' + est + ' livros', ['Cerca de ' + (perBox + boxes) + ' livros', 'Cerca de ' + (est * 10) + ' livros', 'Cerca de ' + Math.round(est / 2) + ' livros'],
        'Método de estimativa por amostragem de secções: ' + perBox + ' × ' + boxes + ' = ' + est + ' livros.', { mode: 'fill' });
    },
    function () { // T12 用指定數字卡排最大六位數
      return H.mkQ(1, 'Com os cartões de algarismos «0, 2, 5, 7, 8, 9», forme o [maior] número de 6 algarismos (cada cartão só pode ser usado uma vez):',
        '987 520', ['987 502', '987 250', '897 520'],
        'Coloque os algarismos do maior para o menor, da esquerda para a direita: 987 520.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 數字卡排「最小」六位數（最高位不可放 0！）
      return H.mkQ(2, 'Com os cartões de algarismos «0, 0, 3, 5, 7, 9», forme o [menor] número de 6 algarismos (cada cartão só pode ser usado uma vez):',
        '300 579', ['003 579', '305 079', '357 900'],
        'Não se pode colocar 0 na ordem mais elevada! Coloque primeiro o menor algarismo diferente de zero (3) e, logo a seguir, todos os zeros, obtendo 300 579.',
        { mode: 'mc', trap: 'O algarismo mais à esquerda do menor número não pode ser 0' });
    },
    function () { // T14 連續進位陷阱（例如 3 996 400 取至萬位 ＝ 4 000 000！）
      var lead = H.ri(2, 7);
      var num = lead * 1000000 + 996400;
      var ans = (lead + 1) * 1000000;
      return H.mkQ(2, 'Decomponha ' + num.toLocaleString('en-US') + ' arredondado às [dezenas de milhar]:',
        ans.toLocaleString('en-US'), [(lead * 1000000 + 990000).toLocaleString('en-US'), (lead * 1000000 + 100000).toLocaleString('en-US'), (ans + 10000).toLocaleString('en-US')],
        'Armadilha de transporte em cadeia! O algarismo dos milhares é 6 (arredonda por excesso), fazendo 9→10 nas dezenas de milhar e 9→10 nas centenas de milhar, até passar aos milhões e obter ' + ans.toLocaleString('en-US') + '!',
        { mode: 'fill', trap: 'Arredondamento em cadeia com o algarismo 9' });
    },
    function () { // T15 反推近似值的【最大】和【最小】可能原數！（小五必考王牌陷阱！）
      var k = H.pick([40, 50, 60, 80]);
      var maxOrig = k * 10000 + 4999;
      var minOrig = k * 10000 - 5000;
      return H.mkQ(2, 'Um número inteiro, após ser arredondado às [dezenas de milhar], é ' + (k * 10000).toLocaleString('en-US') + '. Qual é o [maior] valor possível que este número podia ter originalmente?',
        maxOrig.toLocaleString('en-US'), [minOrig.toLocaleString('en-US'), (k * 10000 + 4000).toLocaleString('en-US'), (k * 10000 + 5000).toLocaleString('en-US')],
        'Para obter ' + k + ' dezenas de milhar após arredondar por defeito, o algarismo dos milhares pode ser no máximo 4 e os restantes todos 9; logo, o maior é ' + maxOrig.toLocaleString('en-US') + ' (e o menor é ' + minOrig.toLocaleString('en-US') + ')!',
        { mode: 'mc', trap: 'Determinar o maior/menor número original a partir de um valor aproximado' });
    },
    function () { // T16 中國數字讀法「讀出兩個零 / 一個零都不讀」辨析
      return H.mkQ(2, 'Qual dos seguintes números, ao ser lido por extenso, [não precisa de ler nenhum «zero»]?',
        '5 400 3000'.replace('3000', '3000').replace('5 400 3000', '54 003 000'),
        ['50 403 000', '54 000 300', '54 030 000'],
        'Lendo por classes: 54 003 000 (cinquenta e quatro milhões e três mil — todos os zeros estão no fim das classes, pelo que não se lê nenhum «zero»!).',
        { mode: 'mc', trap: 'Regra de não ler os zeros no final das classes' });
    },
    function () { // T17 國際三位分節（逗號）vs 中文四位分節（萬、億）混淆！
      return H.mkQ(2, 'No número «12,340,000», o que representa o «12»?',
        'Doze milhões (1200 dezenas de milhar)', ['Cento e vinte mil (12 dezenas de milhar)', 'Cento e vinte milhões', 'Mil e duzentos'],
        'As vírgulas separam grupos de 3 algarismos; 12,340,000 tem 8 algarismos, o que em grupos de 4 corresponde a «1234 dezenas de milhar», logo 12 representa 12 milhões (não confunda com 120 mil por causa da vírgula!).',
        { mode: 'mc', trap: 'Armadilha entre agrupamento de 3 algarismos e de 4 algarismos' });
    },
    function () { // T18 同一數字「不同數位」所代表數值相差多少倍
      return H.mkQ(2, 'No número «4 840 000», o valor representado pelo «4» à esquerda é quantas vezes o do «4» à direita?',
        '100 vezes', ['10 vezes', '1000 vezes', '2 vezes'],
        'O 4 da esquerda está nos milhões (4 000 000) e o 4 da direita está nas dezenas de milhar (40 000); uma diferença de 2 ordens equivale a 100 vezes!',
        { mode: 'fill', trap: 'Relação de múltiplos do mesmo algarismo em ordens diferentes' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 近似值「最大與最小可能原數」相差多少？
      var base = H.pick([200000, 300000, 500000]);
      // 取至萬位：max = base + 4999, min = base - 5000 -> diff = 9999!
      return H.mkQ(3, 'Um número inteiro arredondado às [dezenas de milhar] é aproximadamente ' + base.toLocaleString('en-US') + '. Qual é a diferença entre o seu maior valor possível e o seu menor valor possível?',
        '9 999', ['10 000', '5 000', '9 000'],
        'O maior é ' + (base + 4999).toLocaleString('en-US') + ' e o menor é ' + (base - 5000).toLocaleString('en-US') + '; a diferença é 4999 + 5000 = 9 999!',
        { mode: 'word', trap: 'Diferença entre o maior e o menor número original = 9999' });
    },
    function () { // T20 同時滿足「最大雙數」與「約至十萬位為某數」的數字卡推理
      return H.mkQ(3, 'Com «0, 2, 4, 6, 7, 9», forme um número [ímpar] de 6 algarismos mais próximo de 700 000 (cada cartão é usado uma vez):',
        '702 469', ['697 420', '702 496', '697 240'],
        'Compare os números próximos de 700 000: 702 469 (diferença de 2 469) vs. 697 420 (é par, não serve! O maior ímpar começado por 6 é 694 207, diferença de 5 793); logo, o ímpar mais próximo é 702 469!',
        { mode: 'mc', trap: 'Considerar simultaneamente o valor mais próximo e a paridade (par/ímpar)' });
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
      return H.mkQ(1, 'Calcula: ' + n1 + '/' + d1 + ' + ' + n2 + '/' + d2 + ' = ? (simplifique até à fração irredutível)',
        ans, [H.frac(n1 + n2, d1 + d2), H.mixedFrac(n1 * 2 + n2 + 1, d2), H.frac(n1 + n2, d2)],
        'Reduzindo ao denominador comum ' + d2 + '：' + (n1 * 2) + '/' + d2 + ' + ' + n2 + '/' + d2 + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 基本異分母加法（互質分母）
      var pair = H.pick([[1, 2, 1, 3], [1, 3, 1, 4], [2, 3, 1, 4], [1, 4, 2, 5], [1, 3, 2, 5]]);
      var num = pair[0] * pair[3] + pair[2] * pair[1], den = pair[1] * pair[3];
      var ans = H.mixedFrac(num, den);
      return H.mkQ(1, 'Calcula: ' + pair[0] + '/' + pair[1] + ' + ' + pair[2] + '/' + pair[3] + ' = ? (simplifique até à fração irredutível)',
        ans, [H.frac(pair[0] + pair[2], pair[1] + pair[3]), H.mixedFrac(num + 1, den), H.mixedFrac(Math.abs(pair[0] * pair[3] - pair[2] * pair[1]), den)],
        'Usando o MMC = ' + den + ' para reduzir ao mesmo denominador: ' + (pair[0] * pair[3]) + '/' + den + ' + ' + (pair[2] * pair[1]) + '/' + den + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 基本異分母減法
      var pair = H.pick([[3, 4, 1, 3], [5, 6, 1, 4], [4, 5, 1, 2], [7, 8, 1, 3], [5, 6, 2, 5]]);
      var num = pair[0] * pair[3] - pair[2] * pair[1], den = pair[1] * pair[3];
      var ans = H.mixedFrac(num, den);
      return H.mkQ(1, 'Calcula: ' + pair[0] + '/' + pair[1] + ' − ' + pair[2] + '/' + pair[3] + ' = ? (simplifique até à fração irredutível)',
        ans, [H.frac(Math.max(1, pair[0] - pair[2]), Math.max(2, pair[1] - pair[3])), H.mixedFrac(num + 2, den), H.mixedFrac(pair[0] * pair[3] + pair[2] * pair[1], den)],
        'Reduza ao mesmo denominador, subtraia e simplifique até à fração irredutível para obter ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 異分母帶分數加法（不進位）
      var w1 = H.ri(1, 3), w2 = H.ri(1, 3);
      var ans = (w1 + w2) + ' 5/6';
      return H.mkQ(1, 'Calcula: ' + w1 + ' 1/2 + ' + w2 + ' 1/3 = ?',
        ans, [(w1 + w2) + ' 2/5', (w1 + w2 + 1) + ' 1/6', (w1 + w2) + ' 1/6'],
        'Somando as partes inteiras obtém-se ' + (w1 + w2) + ', e reduzindo as frações ao mesmo denominador 3/6 + 2/6 = 5/6, o total é ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 異分母帶分數加法（滿 1 進位）
      var w1 = H.ri(1, 3), w2 = H.ri(1, 2);
      // 3/4 + 2/3 = 17/12 = 1 又 5/12
      var ans = (w1 + w2 + 1) + ' 5/12';
      return H.mkQ(1, 'Calcula: ' + w1 + ' 3/4 + ' + w2 + ' 2/3 = ? (simplifique até à fração irredutível)',
        ans, [(w1 + w2) + ' 5/12', (w1 + w2) + ' 5/7', (w1 + w2 + 1) + ' 1/12'],
        '3/4 + 2/3 = 9/12 + 8/12 = 17/12 = 1 5/12; somando as partes inteiras (' + w1 + '+' + w2 + '), obtém-se ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 異分母帶分數減法（不退位）
      var w1 = H.ri(3, 6), w2 = H.ri(1, 2);
      // 5/6 - 1/4 = 7/12
      var ans = (w1 - w2) + ' 7/12';
      return H.mkQ(1, 'Calcula: ' + w1 + ' 5/6 − ' + w2 + ' 1/4 = ?',
        ans, [(w1 - w2) + ' 4/2', (w1 - w2) + ' 1/3', (w1 - w2 - 1) + ' 7/12'],
        'Denominador comum 12: 10/12 − 3/12 = 7/12; parte inteira ' + w1 + ' − ' + w2 + ' = ' + (w1 - w2) + ', obtendo-se ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 三個異分母分數連加
      // 1/2 + 1/3 + 1/6 = 1; or 1/2 + 1/4 + 1/8 = 7/8; or 1/3 + 1/4 + 1/6 = 3/4
      var pack = H.pick([
        ['1/2 + 1/4 + 1/8', '7/8', '3/14', '5/8', '1'],
        ['1/3 + 1/4 + 1/6', '3/4', '3/13', '5/6', '7/12'],
        ['1/2 + 1/3 + 1/4', '1 1/12', '3/9', '11/12', '1 1/6']
      ]);
      return H.mkQ(1, 'Calcula: ' + pack[0] + ' = ? (simplifique até à fração irredutível)', pack[1], [pack[2], pack[3], pack[4]],
        'Encontre primeiro o MMC dos três denominadores, reduza ao mesmo denominador, some e simplifique até à fração irredutível para obter ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T08 整數減分數（借 1 化假分數）
      var w = H.ri(3, 7), d = H.pick([5, 6, 8, 9]), n = H.ri(1, d - 1);
      var ans = (w - 1) + ' e ' + H.frac(d - n, d);
      return H.mkQ(1, 'Calcula: ' + w + ' − ' + H.frac(n, d) + ' = ? (simplifique até à fração irredutível)',
        ans, [w + ' e ' + H.frac(d - n, d), (w - 1) + ' e ' + H.frac(n, d), (w - 1) + ''],
        'Decomponha ' + w + ' empresta 1 unidade e escreve-se ' + (w - 1) + ' e ' + d + '/' + d + '; depois subtraindo obtém-se ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 找兩個分母的最小公分母（L.C.M.）
      var pair = H.pick([[6, 8, 24], [4, 6, 12], [6, 9, 18], [8, 12, 24], [9, 12, 36]]);
      return H.mkQ(1, 'Ao calcular «1/' + pair[0] + ' + 1/' + pair[1] + ' », qual é o [menor denominador comum] mais conveniente para reduzir as frações?',
        String(pair[2]), [String(pair[0] * pair[1]), String(pair[0] + pair[1]), String(H.gcd(pair[0], pair[1]))],
        pair[0] + ' e ' + pair[1] + ' , o mínimo múltiplo comum (MMC) é ' + pair[2] + '。', { mode: 'mc' });
    },
    function () { // T10 絲帶接駁總長度（米）
      var nm = H.pick(H.NAMES);
      var w1 = H.ri(1, 2), w2 = H.ri(1, 2);
      var ans = (w1 + w2) + ' 11/12 m';
      return H.mkQ(1, nm + ' Há uma fita vermelha de ' + w1 + ' 1/4 m e uma fita azul de ' + w2 + ' 2/3 m. Qual é o comprimento total das duas fitas, em metros?',
        ans, [(w1 + w2) + ' 3/7 m', (w1 + w2 + 1) + ' 1/12 m', (w1 + w2) + ' 5/12 m'],
        '1/4 + 2/3 = 3/12 + 8/12 = 11/12; no total, ' + ans + '。', { mode: 'word' });
    },
    function () { // T11 果汁飲用後餘下多少升
      var w = H.ri(2, 4);
      // w 又 3/4 - 2/5 = w 又 7/20
      var ans = w + ' 7/20 L';
      return H.mkQ(1, 'Havia no frigorífico ' + w + ' 3/4 L de leite fresco. ' + H.pick(H.NAMES) + ' bebeu 2/5 L ao pequeno-almoço. Quantos litros de leite restam?',
        ans, [w + ' 1/1 L', (w - 1) + ' 7/20 L', w + ' 11/20 L'],
        'Denominador comum 20: 15/20 − 8/20 = 7/20, restam ' + ans + '。', { mode: 'word' });
    },
    function () { // T12 異分母分數比較大小（差多少）
      return H.mkQ(1, 'Quanto é «5/6» maior do que «3/4»? (Simplifique a resposta até à fração irredutível)',
        '1/12', ['2/2', '1/6', '1/4'],
        '5/6 − 3/4 = 10/12 − 9/12 = 1/12。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 帶分數退位減法（分數不夠減須向整數借 1！）
      var w1 = H.ri(4, 7), w2 = H.ri(1, 2);
      // w1 又 1/4 - w2 又 2/3 = (w1-w2-1) 又 (15-8)/12 = (w1-w2-1) 又 7/12
      var ans = (w1 - w2 - 1) + ' 7/12';
      var wrong = (w1 - w2) + ' 5/12';
      return H.mkQ(2, 'Calcula: ' + w1 + ' 1/4 − ' + w2 + ' 2/3 = ? (simplifique até à fração irredutível)',
        ans, [wrong, (w1 - w2) + ' 7/12', (w1 - w2 - 1) + ' 5/12'],
        'Armadilha de subtração com empréstimo! Como 3/12 não chega para subtrair 8/12, é preciso pedir 1 emprestado à parte inteira e converter para 15/12 antes de subtrair (15/12 − 8/12 = 7/12); não inverta a ordem para obter erradamente ' + wrong + '!',
        { mode: 'mc', trap: 'Empréstimo de 1 unidade na subtração de números mistos com denominadores diferentes' });
    },
    function () { // T14 加減混合去括號變號陷阱（a - (b + c) vs a - (b - c)）
      // 4 - (1 又 1/2 + 3/4) = 4 - 2 又 1/4 = 1 又 3/4
      return H.mkQ(2, 'Calcule: 4 − (1 1/2 + 3/4) = ? (simplifique até à fração irredutível)',
        '1 3/4', ['3 1/4', '2 1/4', '1 1/4'],
        'Calcule primeiro dentro dos parênteses: 1 2/4 + 3/4 = 2 1/4; depois, 4 − 2 1/4 = 1 3/4 (não ignore os parênteses calculando erradamente 4 − 1 1/2 + 3/4 = 3 1/4!).',
        { mode: 'fill', trap: 'Prioridade dos parênteses e adição após o sinal menos' });
    },
    function () { // T15 逆向比較（A 比 B 少 X，已知 A 求 B！）
      var p = H.pickTwo(H.NAMES);
      // A = 2 又 3/5 kg，比 B 少 3/4 kg -> B = 2 又 3/5 + 3/4 = 3 又 7/20 kg
      return H.mkQ(2, p[0] + ' tem uma mochila com 2 3/5 kg, que em comparação com a mochila de ' + p[1] + ' é 3/4 kg [mais leve]. ' + p[1] + ' tem uma mochila que pesa quantos kg?',
        '3 7/20 kg', ['1 17/20 kg', '2 17/20 kg', '3 3/20 kg'],
        'Armadilha de comparação inversa! ' + p[0] + ' é mais leve, logo ' + p[1] + ' é mais pesado(a), devendo somar: 2 12/20 + 15/20 = 3 7/20 kg (não subtraia só por ver «mais leve»!).',
        { mode: 'word', trap: 'Comparação inversa: A é X mais leve do que B; calcular B' });
    },
    function () { // T16 分母相加常見錯法辨析（1/2 + 1/3 ≠ 2/5！）
      return H.mkQ(2, H.pick(H.NAMES) + ' Ao calcular «2/5 + 1/3», somaram-se diretamente os numeradores e os denominadores, obtendo «3/8». A resposta correta é maior ou menor do que «3/8»? Por quanto?',
        'Maior, por 43/120', ['São iguais', 'Menor, por 1/15', 'Maior, por 11/15'],
        'Correto: 2/5 + 1/3 = 6/15 + 5/15 = 11/15; 11/15 − 3/8 = 88/120 − 45/120 = 43/120! Não se podem somar os denominadores diretamente.',
        { mode: 'mc', trap: 'Desconstruir o erro de somar numeradores e denominadores separadamente' });
    },
    function () { // T17 帶分數單位混用（小時與分鐘：1 又 1/4 小時 ＋ 40 分鐘）
      return H.mkQ(2, H.pick(H.NAMES) + ' Estudou Chinês durante 1 1/4 horas e Matemática durante 40 minutos. Quantas [horas] estudou no total? (Apresente como número misto irredutível)',
        '1 11/12 horas', ['1 41/60 horas', '2 1/12 horas', '1 3/4 horas'],
        'Converta primeiro 40 minutos em horas: 40/60 = 2/3 de hora; 1 1/4 + 2/3 = 1 3/12 + 8/12 = 1 11/12 horas.',
        { mode: 'word', trap: 'Conversão entre frações de hora e minutos' });
    },
    function () { // T18 結果忘記「約至最簡」扣分陷阱！
      // 5/12 + 1/4 = 8/12 = 2/3
      return H.mkQ(2, 'Calcule: 5/12 + 1/4 = ? (a resposta fracionária tem de ser simplificada até à fração irredutível)',
        '2/3', ['8/12', '6/16', '3/4'],
        '5/12 + 3/12 = 8/12, mas a regra obrigatória a partir do 4.º ano exige simplificar até à fração irredutível: 2/3 (escrever 8/12 perde pontos ou dá 0).',
        { mode: 'mc', trap: 'O resultado fracionário tem de ser simplificado até à fração irredutível' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 兩段剪繩再比較（先算總用去再求餘下）
      // 原長 5 米，第一次剪 1 又 5/6 米，第二次比第一次多剪 1/4 米，還餘多少米？
      // 第2次 = 1 又 10/12 + 3/12 = 2 又 1/12；共用 = 3 又 11/12；餘 = 1 又 1/12 米
      return H.mkQ(3, 'Uma fita tem 5 m de comprimento. Na primeira vez cortou-se 1 5/6 m e na segunda vez cortou-se mais 1/4 m do que na primeira. Quantos metros de fita sobraram? (Usa parênteses na expressão)',
        '1 1/12 m', ['2 11/12 m', '1 11/12 m', '3 1/12 m'],
        'Na segunda vez cortou-se 1 5/6 + 1/4 = 2 1/12 m; sobra = 5 − (1 5/6 + 2 1/12) = 5 − 3 11/12 = 1 1/12 m.',
        { mode: 'word', trap: 'Comparação em vários passos + expressão com parênteses' });
    },
    function () { // T20 湊整巧算（交換律配同分母先加！）
      // (3 又 5/8 + 2 又 4/9) + (1 又 3/8 - 4/9) = 5 + 2 = 7!
      var w1 = H.ri(2, 4), w2 = H.ri(1, 3), w3 = H.ri(1, 2);
      var ans = w1 + w2 + w3 + 1;
      return H.mkQ(3, 'Cálculo rápido: ' + w1 + ' 5/8 + ' + w2 + ' 4/9 + ' + w3 + ' 3/8 − 4/9 = ?',
        String(ans), [String(ans - 1), ans + ' 1/8', String(ans + 1)],
        'Usar a propriedade comutativa da adição para agrupar denominadores iguais: (' + w1 + ' 5/8 + ' + w3 + ' 3/8) + (' + w2 + ' 4/9 − 4/9) = ' + (w1 + w3 + 1) + ' + ' + w2 + ' = ' + ans + '!',
        { mode: 'fill', trap: 'Cálculo rápido agrupando denominadores iguais' });
    }
  ];

  // =========================================================================
  // 03. MATH-P5-03-FRACMUL：分數乘法與交叉約分（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-03-FRACMUL'] = [
    function () { // T01 分數乘整數
      var d = H.pick([4, 5, 6, 8]), n = H.ri(1, d - 1), k = d * H.ri(2, 4);
      var ans = (n * k) / d;
      return H.mkQ(1, 'Calcula: ' + H.frac(n, d) + ' × ' + k + ' = ?',
        String(ans), [String(ans + n), H.frac(n, d * k), String(k - n)],
        'Simplificar primeiro o número inteiro com o denominador: ' + k + ' ÷ ' + d + ' = ' + (k / d) + ', e depois multiplicar pelo numerador para obter ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 真分數乘真分數（可交叉約分）
      var pack = H.pick([
        ['3/4 × 8/9', '2/3', '24/36', '1/3', '3/2'],
        ['5/6 × 3/10', '1/4', '15/60', '1/2', '3/4'],
        ['4/7 × 14/15', '8/15', '56/105', '4/15', '7/15'],
        ['6/11 × 22/27', '4/9', '132/297', '2/9', '8/9']
      ]);
      return H.mkQ(1, 'Calcula: ' + pack[0] + ' = ? (Simplifica em cruz primeiro e escreve como fração irredutível)',
        pack[1], [pack[2], pack[3], pack[4]],
        'Simplificar em cruz o numerador e o denominador antes de multiplicar; a fração irredutível é ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T03 帶分數乘整數（先化假分數！）
      var w = H.ri(1, 3), d = H.pick([4, 5, 6]), n = 1, k = d * 2;
      var ans = (w * d + n) * 2;
      return H.mkQ(1, 'Calcula: ' + w + ' e ' + n + '/' + d + ' × ' + k + ' = ?',
        String(ans), [String(w * k + n), String(ans - 2), String(ans + d)],
        'Converter primeiro o número misto em fração imprópria ' + (w * d + n) + '/' + d + ', e depois simplificar com ' + k + ' para obter ' + ans + ' (nunca multipliques apenas as partes inteiras!).', { mode: 'fill' });
    },
    function () { // T04 帶分數乘真分數
      // 2 又 2/5 × 5/8 = 12/5 × 5/8 = 3/2 = 1 又 1/2
      var pack = H.pick([
        ['2 2/5 × 5/8', '1 1/2', '2 1/4', '3/4', '1 1/4'],
        ['1 3/7 × 7/15', '2/3', '1 1/5', '1/3', '1 2/3'],
        ['3 1/3 × 3/5', '2', '3 1/5', '1 2/3', '3']
      ]);
      return H.mkQ(1, 'Calcula: ' + pack[0] + ' = ? (simplifique até à fração irredutível)', pack[1], [pack[2], pack[3], pack[4]],
        'Converter primeiro o número misto em fração imprópria e depois simplificar em cruz para obter ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數乘帶分數
      var pack = H.pick([
        ['1 1/2 × 1 1/3', '2', '1 1/6', '2 1/6', '1 2/3'],
        ['2 1/4 × 1 1/3', '3', '2 1/12', '2 1/3', '3 1/4'],
        ['1 3/5 × 1 1/4', '2', '1 3/20', '2 3/20', '1 4/5']
      ]);
      return H.mkQ(1, 'Calcula: ' + pack[0] + ' = ? (simplifique até à fração irredutível)', pack[1], [pack[2], pack[3], pack[4]],
        'É obrigatório converter ambos os números mistos em frações impróprias antes de simplificar em cruz e multiplicar (não multiplicar inteiro por inteiro e fração por fração!), obtendo ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T06 三個分數連乘
      var pack = H.pick([
        ['2/3 × 3/4 × 4/5', '2/5', '1/5', '3/5', '24/60'],
        ['3/5 × 5/7 × 7/9', '1/3', '3/9', '2/3', '1/9'],
        ['4/9 × 3/8 × 6/5', '1/5', '2/5', '3/10', '72/360']
      ]);
      return H.mkQ(1, 'Calcula: ' + pack[0] + ' = ? (simplifique até à fração irredutível)', pack[1], [pack[2], pack[3], pack[4]],
        'Na multiplicação de três frações seguidas, pode-se simplificar em cruz os fatores comuns de uma só vez, obtendo ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T07 求一個數的幾分之幾（一步應用題）
      var tot = H.pick([36, 48, 60, 72]);
      var num = H.pick([2, 3, 5]), den = H.pick([4, 6]);
      if (num >= den) num = den - 1;
      var ans = (tot * num) / den;
      return H.mkQ(1, 'O cantinho da leitura tem ' + tot + ' livros de histórias, dos quais ' + H.frac(num, den) + ' são livros em chinês. Quantos são livros em chinês?',
        ans + ' livros', [(tot - ans) + ' livros', (ans + 4) + ' livros', Math.round(tot / den) + ' livros'],
        tot + ' × ' + H.frac(num, den) + ' = ' + ans + ' livros.', { mode: 'fill' });
    },
    function () { // T08 分數單位換算（小時化分鐘 / 米化厘米）
      var f = H.pick([[3, 4, 45], [2, 3, 40], [5, 6, 50], [7, 12, 35], [4, 5, 48]]);
      return H.mkQ(1, f[0] + '/' + f[1] + ' horas equivalem a quantos minutos?',
        f[2] + ' minutos', [(f[2] + 10) + ' minutos', (60 - f[2]) + ' minutos', (f[0] * 10) + ' minutos'],
        '1 hora = 60 minutos: ' + f[0] + '/' + f[1] + ' × 60 = ' + f[2] + ' minutos.', { mode: 'fill' });
    },
    function () { // T09 長方形面積（分數長 × 分數闊）
      var ans = '3 3/4 m²';
      return H.mkQ(1, 'Uma tela retangular tem 2 1/2 m de comprimento e 1 1/2 m de largura. Qual é a sua área em m²?',
        ans, ['2 1/4 m²', '4 m²', '8 m²'],
        '5/2 × 3/2 = 15/4 = 3 3/4 m² (não calcules erradamente 2×1 e 1/2×1/2 obtendo 2 1/4!).', { mode: 'fill' });
    },
    function () { // T10 乘以真分數積變小、乘以大於 1 的假分數積變大
      return H.mkQ(1, 'Sem calcular, indica qual das seguintes expressões tem um produto "menor que" 3/5?',
        '3/5 × 4/7', ['3/5 × 7/4', '3/5 × 1 1/3', '3/5 × 5/5'],
        'Multiplicar por uma fração própria menor que 1 (4/7) dá um produto menor que o número original; multiplicar por um número maior que 1 torna-o maior.', { mode: 'mc' });
    },
    function () { // T11 求餘下數量（總數 × (1 − 用去分數)）
      var tot = H.pick([40, 48, 64, 80]);
      var ans = (tot * 5) / 8;
      return H.mkQ(1, H.pick(H.NAMES) + ' Há ' + tot + ' euros de mesada. Depois de gastar 3/8 do total em material escolar, quantos euros sobram?',
        ans + ' $', [(tot - ans) + ' $', (ans - 5) + ' $', (tot / 8) + ' $'],
        'O restante representa 1 − 3/8 = 5/8; sobram ' + tot + ' × 5/8 = ' + ans + ' euros.', { mode: 'word' });
    },
    function () { // T12 買幾包相同重量的食物（帶分數乘整數應用）
      var bags = H.pick([4, 6, 8]);
      var ans = (bags * 3) / 4; // 每包 3/4 kg
      return H.mkQ(1, 'Cada saco de arroz pesa 3/4 kg; com ' + H.pick(H.ADULTS) + ' comprou ' + bags + ' sacos, qual é o peso total em kg?',
        H.mixedFrac(bags * 3, 4) + ' kg', [H.mixedFrac(bags, 4) + ' kg', (bags + 3) + ' kg', (ans + 1) + ' kg'],
        '3/4 × ' + bags + ' = ' + H.mixedFrac(bags * 3, 4) + ' kg. Quanto pesa a mochila de', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 「吃去 1/4 公斤」vs「吃去整盒的 1/4」經典對比陷阱！
      var tot = H.pick([2, 3, 4]);
      var ans = (tot - 1) + ' 3/4 kg';
      var wrong = H.mixedFrac(tot * 3, 4) + ' kg';
      return H.mkQ(2, 'Uma caixa de morangos pesa ' + tot + ' kg. A família comeu "1/4 kg" (atenção à unidade!). Quantos kg sobraram?',
        ans, [wrong, '1/4 kg', (tot - 1) + ' 1/4 kg'],
        'Armadilha clássica de enunciado! "1/4 kg" tem unidade e representa um peso concreto, por isso usa-se a subtração: ' + tot + ' − 1/4 = ' + ans + ' (só se usa a multiplicação se não houver "kg", calculando ' + wrong + '!)。',
        { mode: 'mc', trap: 'Frações: "com unidade (subtração)" vs. "sem unidade (multiplicação)"' });
    },
    function () { // T14 帶分數乘帶分數切忌「整數乘整數、分數乘分數」！
      return H.mkQ(2, H.pick(H.NAMES) + ' Ao calcular "2 1/2 × 2 1/2", ela escreveu "2×2 + 1/2×1/2 = 4 1/4". Quanto é que a resposta correta é maior do que a resposta errada dela?',
        '2', ['0 (ela acertou)', '1 3/4', '1'],
        'Correto: 5/2 × 5/2 = 25/4 = 6 1/4; é maior que 4 1/4 por 2 (ao multiplicar números mistos, é obrigatório converter primeiro em frações impróprias!).',
        { mode: 'mc', trap: 'Na multiplicação de números mistos não se pode multiplicar inteiros e frações em separado' });
    },
    function () { // T15 連續「佔餘下的幾分之幾」（先算餘下再乘！）
      var tot = H.pick([60, 90, 120]);
      // 第一天看 1/3（餘 2/3），第二天看餘下的 1/4（= 2/3 × 1/4 = 1/6），問第二天看多少頁
      var day2 = tot / 6;
      return H.mkQ(2, H.pick(H.NAMES) + ' Há um livro de banda desenhada com ' + tot + ' páginas. No primeiro dia leu-se 1/3 do livro todo e no segundo dia leu-se 1/4 "do restante". Quantas páginas se leram no segundo dia?',
        day2 + ' páginas', [(tot / 4) + ' páginas', (tot / 3) + ' páginas', (tot / 2) + ' páginas'],
        'Após o primeiro dia sobram ' + tot + ' × (1 − 1/3) = ' + (tot * 2 / 3) + ' páginas; no segundo dia leem-se ' + (tot * 2 / 3) + ' × 1/4 = ' + day2 + ' páginas (não uses diretamente ' + tot + ' × 1/4!)。',
        { mode: 'word', trap: 'Frações: "fração do restante"' });
    },
    function () { // T16 隱藏數量（「半打」/「一打」乘分數重量）
      var ans = '4 1/2 kg'; // 12 × 3/8 = 9/2 = 4 又 1/2
      return H.mkQ(2, 'Cada lata pesa 3/8 kg. Quanto pesam no total "uma dúzia" de latas iguais em kg?',
        ans, ['2 1/4 kg', '3 3/8 kg', '9 kg'],
        'Quantidade oculta "uma dúzia = 12 unidades": 3/8 × 12 = 9/2 = 4 1/2 kg.',
        { mode: 'fill', trap: 'Quantidade oculta: uma dúzia = 12' });
    },
    function () { // T17 乘法分配律巧算（(3/4 + 2/5) × 20）
      var ans = 15 + 8; // 23
      return H.mkQ(2, 'Calcula: (3/4 + 2/5) × 20 = ?',
        String(ans), ['17', '20', '25'],
        'Usar a propriedade distributiva da multiplicação e simplificar separadamente: 3/4 × 20 + 2/5 × 20 = 15 + 8 = 23.',
        { mode: 'fill', trap: 'Propriedade distributiva na multiplicação de frações' });
    },
    function () { // T18 先乘後減 vs 括號優先（5/6 − 1/6 × 3）
      return H.mkQ(2, 'Calcula: 5/6 − 1/6 × 3 = ? (fração irredutível)',
        '1/3', ['2', '2/3', '1/2'],
        'Armadilha da ordem das operações (multiplicar/dividir antes de somar/subtrair)! Calcula primeiro 1/6 × 3 = 1/2, e depois 5/6 − 3/6 = 2/6 = 1/3 (não subtraias primeiro para obter 4/6 × 3 = 2!).',
        { mode: 'mc', trap: 'Multiplicar antes de subtrair para evitar calcular da esquerda para a direita' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 連續減去「餘下分數」求最後剩餘
      var tot = H.pick([80, 120, 160]);
      // 用去 1/4（餘 3/4），再用去餘下的 1/3（餘 3/4 × 2/3 = 1/2）
      var left = tot / 2;
      return H.mkQ(3, 'Um depósito tinha originalmente ' + tot + ' L de água. De manhã usou-se 1/4 do total e à tarde usou-se 1/3 "do restante". Quantos litros de água sobraram no final? (Usa parênteses na expressão)',
        left + ' L', [H.fmt(H.rd(tot * (1 - 1 / 4 - 1 / 3), 1)) + ' L', (tot / 4) + ' L', (tot * 3 / 4) + ' L'],
        'Expressão horizontal: ' + tot + ' × (1 − 1/4) × (1 − 1/3) = ' + tot + ' × 3/4 × 2/3 = ' + left + ' L.',
        { mode: 'word', trap: 'Multiplicação sucessiva de frações com dois níveis de "restante"' });
    },
    function () { // T20 提取公因數巧算（3/7 × 11 + 3/7 × 3）
      var a = H.ri(5, 11), b = 14 - a;
      var num = H.pick([2, 3, 4, 5]);
      var ans = num * 2;
      return H.mkQ(3, 'Cálculo rápido: ' + num + '/7 × ' + a + ' + ' + num + '/7 × ' + b + ' = ?',
        String(ans), [String(ans + num), String(num), String(ans - 1)],
        'Colocar em evidência o fator comum ' + num + '/7：' + num + '/7 × (' + a + ' + ' + b + ') = ' + num + '/7 × 14 = ' + ans + '!',
        { mode: 'fill', trap: 'Cálculo rápido colocando o fator comum em evidência com frações' });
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
      return H.mkQ(1, 'Calcula: ' + a + ' ÷ ' + n + '/' + d + ' = ?',
        String(ans), [H.mixedFrac(a * n, d), String(Math.round(ans / 2)), String(ans + d)],
        'Dividir por uma fração é igual a multiplicar pelo seu inverso: ' + a + ' × ' + d + '/' + n + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 真分數除以整數
      var n = H.pick([4, 6, 8, 9]), d = n + H.pick([1, 3, 5]);
      var g = H.gcd(n, d); n /= g; d /= g;
      var k = H.pick([2, 3]);
      var ans = H.frac(n, d * k);
      return H.mkQ(1, 'Calcula: ' + n + '/' + d + ' ÷ ' + k + ' = ? (simplifique até à fração irredutível)',
        ans, [H.mixedFrac(n * k, d), H.frac(n, d), H.frac(n + 1, d * k)],
        'Dividir por ' + k + ' é o mesmo que multiplicar por 1/' + k + '：' + n + '/' + d + ' × 1/' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 真分數除以真分數（倒數交叉約分）
      var pack = H.pick([
        ['3/4 ÷ 9/8', '2/3', '27/32', '3/2', '1/3'],
        ['5/6 ÷ 5/12', '2', '1/2', '25/72', '4'],
        ['4/9 ÷ 2/3', '2/3', '8/27', '3/2', '1/3'],
        ['7/8 ÷ 7/4', '1/2', '2', '49/32', '1/4']
      ]);
      return H.mkQ(1, 'Calcula: ' + pack[0] + ' = ? (simplifique até à fração irredutível)', pack[1], [pack[2], pack[3], pack[4]],
        'Mantém o dividendo igual, troca "÷" por "×", inverte o divisor (numerador e denominador) e simplifica para obter ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T04 帶分數除以整數
      var pack = H.pick([
        ['2 2/5 ÷ 4', '3/5', '2 1/10', '9 3/5', '2/5'],
        ['3 1/3 ÷ 5', '2/3', '16 2/3', '3/5', '1 2/3'],
        ['4 1/2 ÷ 3', '1 1/2', '13 1/2', '1 1/6', '2 1/2']
      ]);
      return H.mkQ(1, 'Calcula: ' + pack[0] + ' = ? (simplifique até à fração irredutível)', pack[1], [pack[2], pack[3], pack[4]],
        'Converter primeiro o número misto em fração imprópria, depois multiplicar pelo inverso do número inteiro e simplificar para obter ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數除以帶分數
      var pack = H.pick([
        ['2 1/4 ÷ 1 1/2', '1 1/2', '2 1/2', '3 3/8', '2/3'],
        ['3 1/3 ÷ 1 2/3', '2', '3', '1/2', '5 5/9'],
        ['2 2/5 ÷ 1 1/5', '2', '2 2/25', '1/2', '3']
      ]);
      return H.mkQ(1, 'Calcula: ' + pack[0] + ' = ? (simplifique até à fração irredutível)', pack[1], [pack[2], pack[3], pack[4]],
        'Converter primeiro ambos os números mistos em frações impróprias, depois multiplicar pelo inverso e simplificar para obter ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T06 認識「倒數」（哪個數的倒數是 3/7？）
      var pair = H.pick([['2 1/3', '3/7'], ['1 2/5', '5/7'], ['1 3/4', '4/7']]);
      return H.mkQ(1, 'Qual é o inverso do número misto "' + pair[0] + '"?',
        pair[1], ['2 3/1', '7/3', '1/2'],
        'Converter primeiro o número misto em fração imprópria e depois trocar o numerador com o denominador, obtendo o inverso ' + pair[1] + ' (o produto dos dois números é sempre igual a 1).', { mode: 'mc' });
    },
    function () { // T07 包含除法應用（每袋裝幾分之幾公斤，共可裝多少袋）
      var cap = H.pick([[3, 4], [2, 5], [3, 5]]);
      var bags = H.ri(6, 12);
      var tot = H.mixedFrac(cap[0] * bags, cap[1]);
      return H.mkQ(1, 'Uma mercearia tem ' + tot + ' kg de arroz. Se embalar cada saco com ' + cap[0] + '/' + cap[1] + ' kg, quantos sacos exatos se podem encher?',
        bags + ' sacos', [(bags + 2) + ' sacos', (bags - 1) + ' sacos', Math.round(bags / 2) + ' sacos'],
        'Número de sacos = ' + tot + ' ÷ ' + cap[0] + '/' + cap[1] + ' = ' + bags + ' sacos.', { mode: 'word' });
    },
    function () { // T08 分數乘除混合（3/4 × 2/5 ÷ 3/10）
      return H.mkQ(1, 'Calcula: 3/4 × 2/5 ÷ 3/10 = ? (fração irredutível)',
        '1', ['9/100', '2', '1/2'],
        'Converter tudo em multiplicação: 3/4 × 2/5 × 10/3 = 1.', { mode: 'fill' });
    },
    function () { // T09 分數四則混合（先除後加）
      // 1/2 + 3/4 ÷ 3/2 = 1/2 + 1/2 = 1
      return H.mkQ(1, 'Calcula: 1/2 + 3/4 ÷ 3/2 = ? (fração irredutível)',
        '1', ['5/6', '1 1/4', '3/4'],
        'Calcular primeiro a divisão 3/4 × 2/3 = 1/2, e depois 1/2 + 1/2 = 1.', { mode: 'fill' });
    },
    function () { // T10 括號優先的分數混合運算
      // (2/3 + 1/6) ÷ 5/6 = (5/6) × (6/5) = 1
      return H.mkQ(1, 'Calcula: (2/3 + 1/6) ÷ 5/6 = ?',
        '1', ['13/15', '25/36', '2'],
        'Calcular primeiro dentro dos parênteses 4/6 + 1/6 = 5/6, e depois dividir por 5/6 dá 1.', { mode: 'fill' });
    },
    function () { // T11 已知長方形面積與長，求闊（分數除法）
      // 面積 3 又 3/4 m²，長 2 又 1/2 m -> 闊 = 15/4 × 2/5 = 3/2 = 1 又 1/2 m
      return H.mkQ(1, 'A área de um canteiro retangular é 3 3/4 m² e o comprimento é 2 1/2 m. Qual é a sua largura em metros?',
        '1 1/2 m', ['1 1/4 m', '9 3/8 m', '2 m'],
        'Largura = Área ÷ Comprimento = 15/4 ÷ 5/2 = 15/4 × 2/5 = 1 1/2 m.', { mode: 'word' });
    },
    function () { // T12 商的大小規律判斷（除以真分數商變大！）
      return H.mkQ(1, 'Qual das seguintes expressões tem um resultado "maior que" 4/5?',
        '4/5 ÷ 2/3', ['4/5 × 2/3', '4/5 ÷ 3/2', '4/5 ÷ 1 1/4'],
        'Dividir por uma fração própria menor que 1 (2/3) equivale a multiplicar pelo seu inverso maior que 1 (3/2), logo o quociente é sempre maior que o número original!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 分數包含除法「餘下多少升」（切忌把分數商的小數／真分數部分當餘數！）
      // 2 升 ÷ 3/5 升 = 10/3 = 3 又 1/3 瓶 -> 最多 3 瓶，餘下 = 2 - 3 × 3/5 = 1/5 升（絕非 1/3 升！）
      return H.mkQ(2, H.pick(H.ADULTS) + ' Ao encher garrafas com 3/5 L de sumo cada uma a partir de 2 L de sumo, quantas garrafas cheias se obtêm no máximo? E quantos litros de sumo sobram?',
        '3 garrafas, sobram 1/5 L', ['3 garrafas, sobram 1/3 L', '4 garrafas, sobram 0 L', '3 garrafas, sobram 2/5 L'],
        'Armadilha clássica! 2 ÷ 3/5 = 3 1/3 garrafas, em que "1/3" significa 1/3 de garrafa e não 1/3 L! Na realidade sobram 2 − 3 × 3/5 = 1/5 L (ou 1/3 × 3/5 = 1/5 L)!',
        { mode: 'mc', trap: 'Armadilha do resto na divisão de frações (1/3 garrafa ≠ 1/3 L)' });
    },
    function () { // T14 連除陷阱：a ÷ b ÷ c（兩個除數都要翻轉，絕不可先把後面相除！）
      // 3/4 ÷ 1/2 ÷ 3/2 = 3/4 × 2 × 2/3 = 1 (vs wrong 3/4 ÷ (1/2÷3/2) = 9/4)
      return H.mkQ(2, 'Calcula: 3/4 ÷ 1/2 ÷ 3/2 = ? (fração irredutível)',
        '1', ['2 1/4', '9/16', '1/2'],
        'Da esquerda para a direita, converter ambos os divisores em multiplicação pelo inverso: 3/4 × 2/1 × 2/3 = 1 (a divisão não tem propriedade associativa, nunca calcules 1/2 ÷ 3/2 primeiro!).',
        { mode: 'mc', trap: 'Na divisão sucessiva de frações não se podem agrupar os dois últimos termos' });
    },
    function () { // T15 逆向求原總數（已知幾分之幾對應多少，求全部）
      var part = H.pick([18, 24, 30, 36]);
      var tot = (part * 5) / 3;
      return H.mkQ(2, H.pick(H.NAMES) + ' Leu-se 3/5 de um livro de histórias, o que corresponde a ' + part + ' páginas. Quantas páginas tem o livro ao todo?',
        tot + ' páginas', [H.fmt(H.rd(part * 3 / 5, 1)) + ' páginas', (tot - part) + ' páginas', (part + 20) + ' páginas'],
        'Para descobrir o todo inversamente, usa-se a divisão: ' + part + ' ÷ 3/5 = ' + part + ' × 5/3 = ' + tot + ' páginas (não multiplique diretamente por 3/5!).',
        { mode: 'fill', trap: 'Calcular o todo a partir de uma fração conhecida' });
    },
    function () { // T16 「0 沒有倒數，1 的倒數是 1」（概念辨析）
      return H.mkQ(2, 'Sobre o «inverso» de um número, qual das seguintes afirmações está [INCORRETA]?',
        'O inverso de 0 é 0',
        ['O inverso de 1 é 1', 'O inverso de uma fração própria é sempre maior do que 1', 'O produto de dois números inversos entre si é sempre 1'],
        'Nenhum número multiplicado por 0 dá 1 (e o denominador não pode ser 0), portanto 0 não tem inverso!',
        { mode: 'mc', trap: 'O zero não tem inverso' });
    },
    function () { // T17 陷阱：問「平均每小時走幾公里」vs「走 1 公里要幾小時」（誰是被除數！）
      // 3/4 小時走了 3 公里 -> 每小時 = 3 ÷ 3/4 = 4 公里；走 1 公里 = 3/4 ÷ 3 = 1/4 小時
      return H.mkQ(2, H.pick(H.NAMES) + ' Para caminhar 3 km foram necessárias 3/4 de hora. Em média, quantas horas são necessárias [para cada 1 km]?',
        '1/4 de hora', ['4 horas', '2 1/4 horas', '3/4 de hora'],
        'Leia com atenção: a unidade pedida é «horas»! Para achar as horas, coloque as «horas» como dividendo: 3/4 ÷ 3 = 1/4 de hora (3 ÷ 3/4 = 4 dá 4 km por hora!).',
        { mode: 'mc', trap: 'Redução à unidade com frações: distinguir dividendo e divisor' });
    },
    function () { // T18 忘記化簡或誤把被除數翻轉陷阱
      return H.mkQ(2, 'Ao calcular «2/3 ÷ 4/5», qual das seguintes expressões transformadas está [CORRETA]?',
        '2/3 × 5/4', ['3/2 × 4/5', '3/2 × 5/4', '2/3 × 4/5'],
        'Regra da divisão de frações: «mantém a primeira, muda ÷ para × e inverte a segunda» — só o divisor 4/5 se inverte para 5/4.',
        { mode: 'mc', trap: 'Nunca inverta o dividendo' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 已知「餘下數量」逆推原總量（除以 (1 − 3/8)！）
      var left = H.pick([25, 35, 45, 55]); // 餘下佔 5/8 -> 原 = left × 8 / 5
      var tot = (left * 8) / 5;
      return H.mkQ(3, 'Uma equipa de obras está a construir uma ciclovia. Já reparou 3/8 do comprimento total e ainda faltam ' + left + ' km por fazer. Qual é o comprimento total desta ciclovia em km? (Escreva a expressão usando parênteses)',
        tot + ' km', [H.fmt(H.rd(left * 8 / 3, 1)) + ' km', (left + 15) + ' km', (tot - left) + ' km'],
        'Os restantes ' + left + ' km correspondem a (1 − 3/8) = 5/8 do total; comprimento total = ' + left + ' ÷ (1 − 3/8) = ' + tot + ' km.',
        { mode: 'word', trap: 'Calcular o total a partir da parte restante' });
    },
    function () { // T20 複雜分數四則混合（括號＋先乘除後加減）
      // (3 又 1/2 - 1 又 3/4) ÷ 7/8 + 1/2 = (7/4 × 8/7) + 1/2 = 2 + 1/2 = 2 又 1/2
      return H.mkQ(3, 'Calcule: (3 1/2 − 1 3/4) ÷ 7/8 + 1/2 = ? (simplifique até à fração irredutível)',
        '2 1/2', ['2', '1 1/2', '3 1/2'],
        'Nos parênteses: 3 2/4 − 1 3/4 = 1 3/4 = 7/4; depois divide-se: 7/4 × 8/7 = 2; por fim soma-se 1/2 e obtém-se 2 1/2.',
        { mode: 'word', trap: 'Expressão com números mistos, divisão por inverso e adição' });
    }
  ];

  // =========================================================================
  // 05. MATH-P5-05-DEC3：千分位認識與小數、分數互化（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-05-DEC3'] = [
    function () { // T01 認識千分位數位
      var d = H.ri(2, 9);
      return H.mkQ(1, 'No número decimal «4.18 ' + d + '", qual é o valor representado pelo algarismo "' + d + '"?',
        'Milésimas', ['Centésimas', 'Décimas', 'Décimas de milésima'],
        'A 1.ª casa depois do ponto decimal é a das décimas, a 2.ª é a das centésimas e a 3.ª é a das milésimas.', { mode: 'fill' });
    },
    function () { // T02 千分位數字代表數值
      var d = H.ri(2, 9);
      return H.mkQ(1, 'Em «7.05 ' + d + '", qual é o valor representado pelo algarismo "' + d + '" representa que valor?',
        '0.00' + d, ['0.0' + d, '0.' + d, String(d * 1000)],
        d + ' está na ordem das milésimas, o que representa ' + d + '/1000 = 0.00' + d + '。', { mode: 'mc' });
    },
    function () { // T03 三位小數讀法（小數部分逐字讀！）
      return H.mkQ(1, 'Qual é a leitura correta do número decimal «12.045»?',
        'doze ponto zero quatro cinco', ['doze ponto zero quarenta e cinco', 'doze ponto quatro cinco', 'um dois ponto zero quatro cinco'],
        'A parte inteira lê-se normalmente como «doze», e a parte decimal deve ser lida dígito a dígito como «zero quatro cinco», e não «quarenta e cinco».', { mode: 'mc' });
    },
    function () { // T04 常見分數化小數（分母 8：1/8=0.125, 3/8=0.375...）
      var n = H.pick([1, 3, 5, 7]);
      var dec = (n / 8).toFixed(3);
      return H.mkQ(1, 'Converta a fração ' + n + '/8 para número decimal:', dec,
        [(n / 8 + 0.05).toFixed(3), '0.' + n + '8', (n * 0.12).toFixed(2)],
        n + ' ÷ 8 = ' + dec + ' (de memorizar: 1/8 = 0.125).', { mode: 'fill' });
    },
    function () { // T05 帶分數化小數
      var w = H.ri(2, 6), pair = H.pick([[3, 4, '75'], [3, 8, '375'], [7, 20, '35'], [9, 25, '36']]);
      var ans = w + '.' + pair[2];
      return H.mkQ(1, 'Converta o número misto ' + w + ' e ' + pair[0] + '/' + pair[1] + ' para número decimal:',
        ans, [w + '.' + pair[0] + pair[1], '0.' + pair[2], (w + 1) + '.' + pair[2]],
        'A parte inteira mantém-se; converta a parte fracionária em decimal e junte para obter ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 兩位小數化最簡分數
      var pair = H.pick([[0.24, '6/25'], [0.35, '7/20'], [0.45, '9/20'], [0.64, '16/25'], [0.85, '17/20']]);
      return H.mkQ(1, 'Converta o número decimal ' + pair[0] + ' em fração irredutível:', pair[1],
        [Math.round(pair[0] * 100) + '/100', '1/4', '3/5'],
        pair[0] + ' = ' + Math.round(pair[0] * 100) + '/100; simplificando à fração irredutível obtém-se ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T07 三位小數化最簡分數（0.125 = 1/8 等）
      var pair = H.pick([[0.125, '1/8'], [0.375, '3/8'], [0.625, '5/8'], [0.875, '7/8'], [0.025, '1/40']]);
      return H.mkQ(1, 'Converta o número decimal ' + pair[0] + ' em fração irredutível:', pair[1],
        [Math.round(pair[0] * 1000) + '/1000', '1/4', '3/10'],
        'Divida o numerador e o denominador pelo MDC para simplificar à fração irredutível, obtendo ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T08 大於 1 的小數化最簡帶分數
      var w = H.ri(2, 5), pair = H.pick([[0.4, '2/5'], [0.75, '3/4'], [0.125, '1/8'], [0.6, '3/5']]);
      return H.mkQ(1, 'Converta o número decimal ' + (w + pair[0]) + ' em número misto irredutível:',
        w + ' e ' + pair[1], [w + ' e 1/2', (w + 1) + ' e ' + pair[1], pair[1]],
        'A parte inteira escreve-se ' + w + ', e a parte decimal ' + pair[0] + ' converte-se em ' + pair[1] + ', juntando escreve-se ' + w + ' e ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T09 三位小數加減法（對齊小數點）
      var a = 4.325, b = 1.875;
      return H.mkQ(1, 'Calcule: 4.325 + 1.875 = ? (elimine os zeros finais desnecessários)',
        '6.2', ['6.200', '5.2', '6.19'],
        '4.325 + 1.875 = 6.200; eliminando os zeros finais escreve-se 6.2.', { mode: 'fill' });
    },
    function () { // T10 毫升化升（三位小數表示）
      var ml = H.pick([350, 425, 680, 1250, 2075]);
      var ans = H.fmt(ml / 1000, 3);
      return H.mkQ(1, 'Decomponha ' + ml + ' mL convertidos em L (em número decimal):',
        ans + ' L', [H.fmt(ml / 100, 2) + ' L', H.fmt(ml / 10, 1) + ' L', ml + ' L'],
        '1 L = 1000 mL: ' + ml + ' ÷ 1000 = ' + ans + ' L.', { mode: 'fill' });
    },
    function () { // T11 克化公斤（三位小數）
      var g = H.pick([250, 625, 1080, 3005]);
      var ans = H.fmt(g / 1000, 3);
      return H.mkQ(1, 'Um saco de maçãs pesa ' + g + ' g. Quantos kg pesa? (Em número decimal)',
        ans + ' kg', [H.fmt(g / 100, 2) + ' kg', (g * 1000) + ' kg', H.fmt(g / 10, 1) + ' kg'],
        g + ' ÷ 1000 = ' + ans + ' kg. Quanto pesa a mochila de', { mode: 'fill' });
    },
    function () { // T12 除不盡分數化小數取至兩位（例如 2/3 ≈ 0.67）
      var pair = H.pick([['2/3', '0.67', '0.66', '0.6', '0.7'], ['5/6', '0.83', '0.84', '0.8', '0.85'], ['4/7', '0.57', '0.58', '0.56', '0.6']]);
      return H.mkQ(1, 'Converta a fração ' + pair[0] + ' para número decimal (arredondado às centésimas):',
        pair[1], [pair[2], pair[3], pair[4]], 'Divida até à terceira casa decimal e arredonde, obtendo ' + pair[1] + '。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 小數比較大小（位數多 ≠ 數值大：0.4 > 0.399！）
      return H.mkQ(2, 'Ordene os seguintes quatro números decimais do maior para o menor (só pontua se estiver tudo certo): 0.4, 0.399, 0.405, 0.049',
        '0.405 > 0.4 > 0.399 > 0.049',
        ['0.405 > 0.399 > 0.049 > 0.4', '0.399 > 0.405 > 0.049 > 0.4', '0.4 > 0.405 > 0.399 > 0.049'],
        'Complete com três casas decimais para comparar: 0.405 > 0.400 > 0.399 > 0.049 (não pense que mais algarismos significa um número maior!).',
        { mode: 'mc', trap: 'Mais casas decimais não significa maior valor' });
    },
    function () { // T14 分數與小數混合排序（全對才給分！）
      return H.mkQ(2, 'Ordene «3/8, 0.38, 2/5, 0.308» do menor para o maior (só pontua se estiver tudo certo):',
        '0.308 < 3/8 < 0.38 < 2/5',
        ['3/8 < 0.308 < 0.38 < 2/5', '0.308 < 0.38 < 3/8 < 2/5', '0.308 < 2/5 < 3/8 < 0.38'],
        'Converta tudo para três casas decimais: 0.308 < 0.375 (3/8) < 0.380 < 0.400 (2/5).',
        { mode: 'mc', trap: 'Ordenação mista de frações e decimais com três casas' });
    },
    function () { // T15 近似值末尾的「0」不可刪去（例如 3.996 取至百分位 = 4.00！）
      return H.mkQ(2, 'Arredondando o número decimal «3.996» às [centésimas] (duas casas decimais), qual é a escrita correta?',
        '4.00', ['4', '3.99', '3.90'],
        'O 6 nas milésimas arredonda para cima em cadeia, dando 4.00; ao arredondar às centésimas, os dois zeros finais indicam a precisão e devem manter-se: 4.00!',
        { mode: 'mc', trap: 'Nos arredondamentos, mantenha os zeros finais significativos' });
    },
    function () { // T16 小數點退位減法（整數減三位小數：10 − 2.045）
      var ans = '7.955';
      return H.mkQ(2, 'Calcule: 10 − 2.045 = ?',
        ans, ['8.045', '7.055', '8.955'],
        'Escreva 10 como 10.000 e subtraia com empréstimos sucessivos: 10.000 − 2.045 = 7.955.',
        { mode: 'fill', trap: 'Subtração de inteiro por decimal de 3 casas completando com zeros' });
    },
    function () { // T17 複名數單位轉換陷阱（3 公斤 45 克 ＝ 3.045 公斤 ≠ 3.45 公斤！）
      var kg = H.ri(2, 6), g = H.pick([25, 45, 60, 85]);
      var ans = kg + '.0' + g;
      return H.mkQ(2, 'Escreva "' + kg + ' quilogramas e ' + g + ' g» em kg, na forma decimal:',
        ans + ' kg', [kg + '.' + g + ' kg', (kg * 1000 + g) + ' kg', kg + '.00' + g + ' kg'],
        g + ' g = ' + g + '/1000 kg = 0.0 ' + g + ' kg, logo no total dá ' + ans + ' kg (não se esqueça do 0 das décimas e não escreva ' + kg + '.' + g + '!)。',
        { mode: 'mc', trap: 'Conversão para decimal de 3 casas esquecendo o 0 das décimas' });
    },
    function () { // T18 問「0.45 裡面有多少個 0.001（千分之一）」？
      var d = H.pick([0.35, 0.45, 0.62, 1.2]);
      var cnt = Math.round(d * 1000);
      return H.mkQ(2, 'O número decimal "' + d + ' » contém quantos 0.001 (milésimas) ao todo?',
        cnt + ' maçãs', [Math.round(d * 100) + ' maçãs', Math.round(d * 10) + ' maçãs', '5 números'],
        d + ' ÷ 0.001 = ' + cnt + ' unidades (não olhe apenas para o algarismo das milésimas para responder 0 ou 5!).',
        { mode: 'fill', trap: 'Quantas milésimas existem no total (contagem global)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 介乎兩數之間的無限多個小數（找三位小數）
      return H.mkQ(3, 'Qual dos seguintes números está entre «3/8» e «2/5»?',
        '0.385', ['0.37', '0.405', '0.35'],
        '3/8 = 0.375 e 2/5 = 0.400; apenas 0.385 está entre 0.375 e 0.400.',
        { mode: 'mc', trap: 'Enquadramento de intervalos convertendo frações em decimais' });
    },
    function () { // T20 三位小數反推四捨五入至百分位後為 2.50 的最大與最小原數差
      return H.mkQ(3, 'Um número decimal com três casas arredondado às centésimas dá 2.50. Qual é a diferença entre o maior e o menor valor possível desse número?',
        '0.009', ['0.01', '0.005', '0.004'],
        'O maior é 2.504 e o menor é 2.495; a diferença é 2.504 − 2.495 = 0.009.',
        { mode: 'word', trap: 'Diferença entre os limites de arredondamento de um decimal' });
    }
  ];

  // =========================================================================
  // 06. MATH-P5-06-DECSHIFT：小數乘除 10、100、1000（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-06-DECSHIFT'] = [
    function () { // T01 小數乘 10
      var a = H.pick([0.48, 3.25, 12.06, 0.075]);
      var ans = H.fmt(a * 10, 3);
      return H.mkQ(1, 'Calcula: ' + a + ' × 10 = ?', ans, [H.fmt(a * 100, 3), H.fmt(a / 10, 4), String(a)],
        'Multiplicar por 10 desloca o ponto decimal 1 casa para a direita, obtendo ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 小數乘 100
      var a = H.pick([0.085, 2.4, 1.07, 0.63]);
      var ans = H.fmt(a * 100, 2);
      return H.mkQ(1, 'Calcula: ' + a + ' × 100 = ?', ans, [H.fmt(a * 10, 3), H.fmt(a * 1000, 1), H.fmt(a / 100, 4)],
        'Multiplicar por 100 desloca o ponto decimal 2 casas para a direita (acrescente 0 se faltarem casas), obtendo ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 小數乘 1000
      var a = H.pick([0.04, 1.25, 0.308, 4.5]);
      var ans = H.fmt(a * 1000, 1);
      return H.mkQ(1, 'Calcula: ' + a + ' × 1000 = ?', ans, [H.fmt(a * 100, 2), H.fmt(a * 10, 3), H.fmt(a * 10000, 1)],
        'Multiplicar por 1000 desloca o ponto decimal 3 casas para a direita (acrescente 0 se necessário), obtendo ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 小數除以 10
      var a = H.pick([4.6, 0.85, 32.4, 105]);
      var ans = H.fmt(a / 10, 3);
      return H.mkQ(1, 'Calcula: ' + a + ' ÷ 10 = ?', ans, [H.fmt(a * 10, 2), H.fmt(a / 100, 4), String(a)],
        'Dividir por 10 desloca o ponto decimal 1 casa para a esquerda, obtendo ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 小數除以 100
      var a = H.pick([6.5, 48, 0.9, 125.4]);
      var ans = H.fmt(a / 100, 4);
      return H.mkQ(1, 'Calcula: ' + a + ' ÷ 100 = ?', ans, [H.fmt(a / 10, 3), H.fmt(a / 1000, 5), H.fmt(a * 100, 1)],
        'Dividir por 100 desloca o ponto decimal 2 casas para a esquerda (acrescente 0 à esquerda se necessário), obtendo ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 小數除以 1000
      var a = H.pick([75, 420, 8.5, 1650]);
      var ans = H.fmt(a / 1000, 4);
      return H.mkQ(1, 'Calcula: ' + a + ' ÷ 1000 = ?', ans, [H.fmt(a / 100, 3), H.fmt(a / 10, 2), H.fmt(a * 1000, 1)],
        'Dividir por 1000 desloca o ponto decimal 3 casas para a esquerda, obtendo ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 單位換算：米化厘米（× 100）
      var m = H.pick([1.45, 0.08, 3.6, 2.05]);
      var ans = H.fmt(m * 100, 1);
      return H.mkQ(1, m + ' m = quantos cm?', ans + ' centímetros',
        [H.fmt(m * 10, 2) + ' centímetros', H.fmt(m * 1000, 1) + ' centímetros', H.fmt(m / 100, 4) + ' centímetros'],
        '1 m = 100 cm; de maior para menor multiplica-se por 100: ' + m + ' × 100 = ' + ans + ' centímetros.', { mode: 'fill' });
    },
    function () { // T08 單位換算：厘米化米（÷ 100）
      var cm = H.pick([45, 8, 136, 205]);
      var ans = H.fmt(cm / 100, 2);
      return H.mkQ(1, cm + ' cm = quantos m?', ans + ' metros',
        [H.fmt(cm / 10, 1) + ' metros', H.fmt(cm / 1000, 3) + ' metros', (cm * 100) + ' metros'],
        'De menor para maior divide-se por 100: ' + cm + ' ÷ 100 = ' + ans + ' metros.', { mode: 'fill' });
    },
    function () { // T09 單位換算：公里化米（× 1000）
      var km = H.pick([0.65, 2.08, 4.5, 0.09]);
      var ans = H.fmt(km * 1000, 1);
      return H.mkQ(1, 'Um trilho de caminhada mede ' + km + ' km; quantos m mede?', ans + ' metros',
        [H.fmt(km * 100, 1) + ' metros', H.fmt(km * 10, 2) + ' metros', H.fmt(km / 1000, 5) + ' metros'],
        '1 km = 1000 m: ' + km + ' × 1000 = ' + ans + ' metros.', { mode: 'fill' });
    },
    function () { // T10 100 張影印紙總厚求 1 張厚（÷ 100）
      var thick = H.pick([1.2, 0.9, 1.5, 0.8]); // cm -> 1張 mm or cm
      var ans = H.fmt(thick / 100, 4);
      return H.mkQ(1, '100 folhas de papel iguais empilhadas têm uma espessura total de ' + thick + ' cm. Em média, qual é a espessura de 1 folha em cm?',
        ans + ' cm', [H.fmt(thick / 10, 3) + ' cm', H.fmt(thick * 100, 1) + ' cm', H.fmt(thick / 1000, 5) + ' cm'],
        thick + ' ÷ 100 = ' + ans + ' cm。', { mode: 'fill' });
    },
    function () { // T11 填乘數／除數（3.45 × □ = 345）
      return H.mkQ(1, 'Complete com o número adequado: 0.72 × □ = 720. Quanto vale □?',
        '1000', ['100', '10', '10000'],
        'O ponto decimal de 0.72 desloca-se 3 casas para a direita para dar 720, logo multiplica-se por 1000.', { mode: 'fill' });
    },
    function () { // T12 買 100 件小文具總價
      var p = H.pick([2.5, 3.8, 4.2, 0.65]);
      var ans = H.money(p * 100);
      return H.mkQ(1, 'Cada capa custa ' + H.money(p) + '; quanto terá a escola de pagar ao encomendar 100 unidades?',
        ans, [H.money(p * 10), H.money(p * 1000), H.money(p + 100)],
        p + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 乘以 0.1 / 0.01 等同除以 10 / 100（方向極易搞反！）
      var a = H.pick([36.5, 4.8, 125, 0.7]);
      var ans = H.fmt(a * 0.01, 4);
      return H.mkQ(2, 'Calcula: ' + a + ' × 0.01 = ?', ans,
        [H.fmt(a * 100, 1), H.fmt(a * 0.1, 3), H.fmt(a * 0.001, 5)],
        'Armadilha: multiplicar por 0.01 (ou seja, 1/100) diminui o valor; o ponto decimal desloca-se 2 casas para a [ESQUERDA], dando ' + ans + ' (não desloque para a direita só por ver ×!).',
        { mode: 'mc', trap: 'Multiplicar por 0.01 desloca o ponto 2 casas à esquerda' });
    },
    function () { // T14 除以 0.1 / 0.01 等同乘以 10 / 100（反向右移！）
      var a = H.pick([2.45, 0.38, 6.4, 0.09]);
      var ans = H.fmt(a * 100, 2);
      return H.mkQ(2, 'Calcula: ' + a + ' ÷ 0.01 = ?', ans,
        [H.fmt(a / 100, 4), H.fmt(a * 10, 3), H.fmt(a * 1000, 1)],
        'Armadilha: dividir por 0.01 equivale a multiplicar por 100; o ponto decimal desloca-se 2 casas para a [DIREITA], dando ' + ans + '!',
        { mode: 'mc', trap: 'Dividir por 0.01 desloca o ponto 2 casas à direita' });
    },
    function () { // T15 連續移位：先乘 100 再除以 1000
      var a = H.pick([4.56, 12.8, 0.75]);
      var ans = H.fmt(a / 10, 4);
      return H.mkQ(2, 'Decomponha ' + a + ' multiplicado por 100 e depois dividido por 1000 dá que número no final?',
        ans, [H.fmt(a * 10, 3), H.fmt(a / 100, 4), String(a)],
        '2 casas à direita e depois 3 casas à esquerda = 1 casa à esquerda no total, obtendo ' + ans + '。',
        { mode: 'fill', trap: 'Deslocamento líquido do ponto decimal em operações seguidas' });
    },
    function () { // T16 「元」與「角／分」或「米」與「毫米」跨兩級換算（× 1000）
      var m = H.pick([0.05, 0.24, 1.3]);
      var ans = H.fmt(m * 1000, 1);
      return H.mkQ(2, 'Decomponha ' + m + ' m convertidos em [milímetros (mm)]:', ans + ' mm',
        [H.fmt(m * 100, 1) + ' mm', H.fmt(m * 10, 2) + ' mm', H.fmt(m / 1000, 5) + ' mm'],
        '1 m = 100 cm = 1000 mm! ' + m + ' × 1000 = ' + ans + ' mm (não multiplique apenas por 100!).',
        { mode: 'fill', trap: 'Converter metros diretamente em mm requer × 1000' });
    },
    function () { // T17 面積單位換算陷阱（1 m² = 10000 cm²，不是 100 cm²！！）
      var m2 = H.pick([0.35, 1.2, 2.5]);
      var ans = Math.round(m2 * 10000);
      return H.mkQ(2, 'Converta a área ' + m2 + ' m² para cm²:',
        ans + ' cm²', [H.fmt(m2 * 100) + ' cm²', H.fmt(m2 * 1000) + ' cm²', H.fmt(m2 / 100, 4) + ' cm²'],
        'O fator de conversão da área é 100 × 100 = 10000! ' + m2 + ' × 10000 = ' + ans + ' cm² (não multiplique por 100 por engano!).',
        { mode: 'mc', trap: '1 m² = 10000 cm² (não 100)' });
    },
    function () { // T18 除以 20 / 500 巧算轉化（÷ 500 = × 2 ÷ 1000）
      var a = H.pick([35, 45, 65, 85]);
      var ans = H.fmt(a / 500, 3);
      return H.mkQ(2, 'Calcula: ' + a + ' ÷ 500 = ?', ans,
        [H.fmt(a / 50, 2), H.fmt(a / 5000, 4), H.fmt(a * 2 / 100, 2)],
        'Multiplique o numerador e o denominador por 2: (' + a + ' × 2) ÷ 1000 = ' + (a * 2) + ' ÷ 1000 = ' + ans + '。',
        { mode: 'fill', trap: 'Transformar ÷ 500 em ÷ 1000 deslocando o ponto' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 小數點移位差倍問題（向右移一位比原數多 10.8，求原數！）
      var orig = H.pick([1.2, 1.5, 2.4, 3.6]);
      var diff = H.rd(orig * 9, 1);
      return H.mkQ(3, 'Ao deslocar o ponto decimal de um número 1 casa para a direita, o novo número fica maior do que o original em ' + H.fmt(diff) + '. Qual era o número original?',
        H.fmt(orig), [H.fmt(H.rd(diff / 10, 2)), H.fmt(H.rd(orig * 10, 1)), H.fmt(H.rd(diff / 11, 2))],
        'Deslocar o ponto decimal 1 casa à direita multiplica por 10, logo a diferença é (10 − 1) = 9 vezes o original! Original = ' + H.fmt(diff) + ' ÷ 9 = ' + H.fmt(orig) + '。',
        { mode: 'word', trap: 'Diferença ao deslocar o ponto 1 casa à direita (÷ 9)' });
    },
    function () { // T20 小數點向左移一位與原數之和求原數（÷ 11！）
      var orig = H.pick([12, 23, 35, 46]);
      var sum = H.rd(orig * 1.1, 1);
      return H.mkQ(3, 'Ao deslocar o ponto decimal de um número 1 casa para a esquerda, a soma do novo número com o original é ' + H.fmt(sum) + '. Qual era o número original?',
        String(orig), [H.fmt(orig / 10, 1), H.fmt(H.rd(sum / 10, 2)), String(orig + 1)],
        'Se o novo número for 1 parte, o original são 10 partes, somando 11 partes! Novo = ' + H.fmt(sum) + ' ÷ 11 = ' + H.fmt(orig / 10, 1) + ', original = ' + orig + '。',
        { mode: 'word', trap: 'Soma ao deslocar o ponto 1 casa à esquerda (÷ 11)' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['pt'];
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
      return H.mkQ(1, 'Calcula: ' + H.fmt(a / 10, 1) + ' × ' + k + ' =',
        H.fmt(v, 1), [H.fmt(v * 10, 0), H.fmt(v / 10, 2), H.fmt(H.rd(v + k * 0.1, 1), 1)],
        'Calcule primeiro com inteiros ' + a + ' × ' + k + ' = ' + (a * k) + ', o produto tem 1 casa decimal, dando ' + H.fmt(v, 1) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數 × 整數
      var a = H.ri(105, 395);
      if (a % 5 === 0) a += 2;
      var k = H.ri(3, 7);
      var v = H.rd((a / 100) * k, 2);
      return H.mkQ(1, 'Calcula: ' + (a / 100).toFixed(2) + ' × ' + k + ' =',
        H.fmt(v, 2), [H.fmt(v * 10, 1), H.fmt(v / 10, 3), H.fmt(H.rd(v + 0.1, 2), 2)],
        'Calcula primeiro ' + a + ' × ' + k + ' = ' + (a * k) + ', depois conte 2 casas decimais da direita para a esquerda, obtendo ' + H.fmt(v, 2) + '。', { mode: 'fill' });
    },
    function () { // T03 一位小數 × 一位小數
      var a = H.ri(11, 49), b = H.ri(12, 39);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      if ((a * b) % 10 === 0) b += 1;
      var v = H.rd((a / 10) * (b / 10), 2);
      return H.mkQ(1, 'Calcula: ' + H.fmt(a / 10, 1) + ' × ' + H.fmt(b / 10, 1) + ' =',
        H.fmt(v, 2), [H.fmt(v * 10, 1), H.fmt(v / 10, 3), H.fmt(H.rd(v + 0.2, 2), 2)],
        'Cada fator tem 1 casa decimal, logo o produto tem 1 + 1 = 2 casas decimais: ' + a + ' × ' + b + ' = ' + (a * b) + ' → ' + H.fmt(v, 2) + '。', { mode: 'fill' });
    },
    function () { // T04 判斷積的小數位數（末尾無 0）
      var a = H.pick([1.23, 2.47, 3.19, 4.37]), b = H.pick([0.3, 1.7, 2.9]);
      return H.mkQ(1, 'Sem calcular o valor exato, quantas casas decimais deve ter o produto « ' + a + ' × ' + b + ' »?',
        '3 casas decimais', ['2 casas decimais', '4 casas decimais', '1 casa decimal'],
        a + ' tem 2 casas decimais, ' + b + ' tem 1 casa decimal e o produto dos últimos algarismos não é 0, logo o produto tem 2 + 1 = 3 casas decimais.', { mode: 'mc' });
    },
    function () { // T05 已知整數積反推小數積
      var a = H.pick([23, 34, 46, 57]), b = H.pick([17, 19, 28, 39]);
      var prod = a * b;
      var ans = H.rd((a / 10) * (b / 100), 3);
      return H.mkQ(1, 'Sabendo que ' + a + ' × ' + b + ' = ' + prod + ', sem armar a conta, escreve o resultado de ' + H.fmt(a / 10, 1) + ' × ' + (b / 100).toFixed(2) + ' :',
        H.fmt(ans, 3), [H.fmt(ans * 10, 2), H.fmt(ans * 100, 1), H.fmt(ans / 10, 4)],
        'Os dois fatores têm no total 1 + 2 = 3 casas decimais; deslocando o ponto decimal de ' + prod + ' 3 casas para a esquerda obtém-se ' + H.fmt(ans, 3) + '。', { mode: 'fill' });
    },
    function () { // T06 購物總價（單價小數 × 數量）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var price = H.pick([4.5, 6.8, 8.4, 12.6, 15.5]);
      var qty = H.ri(3, 7);
      var tot = H.rd(price * qty, 1);
      return H.mkQ(1, name + ' comprou ' + qty + ' unidades de ' + item + ', cada uma a custar ' + price.toFixed(1) + ' dólares. Quanto é preciso pagar ao todo?',
        H.money(tot), [H.money(tot * 10), H.money(H.rd(tot - price, 1)), H.money(H.rd(tot + price, 1))],
        price.toFixed(1) + ' × ' + qty + ' = ' + H.fmt(tot, 1) + ' euros.', { mode: 'fill' });
    },
    function () { // T07 純小數相乘（前位補 0）
      var a = H.pick([2, 3, 4, 6, 7]), b = H.pick([3, 4, 7, 8]);
      if ((a * b) % 10 === 0) b = 7;
      var v = H.rd((a / 10) * (b / 100), 3);
      return H.mkQ(1, 'Calcula: 0. ' + a + ' × 0.0' + b + ' =',
        H.fmt(v, 3), [H.fmt(v * 10, 2), H.fmt(v * 100, 1), H.fmt(v / 10, 4)],
        a + ' × ' + b + ' = ' + (a * b) + ', o produto deve ter 1 + 2 = 3 casas decimais; faltando algarismos, acrescenta-se 0 à esquerda, obtendo ' + H.fmt(v, 3) + '。', { mode: 'fill' });
    },
    function () { // T08 長方形面積（小數邊長）
      var L = H.pick([3.5, 4.2, 5.4, 6.5]), W = H.pick([2.4, 1.8, 3.2, 2.6]);
      var area = H.rd(L * W, 2);
      return H.mkQ(1, 'Uma cartolina retangular mede ' + L + ' cm de comprimento e ' + W + ' cm de largura. Qual é a sua área em centímetros quadrados?',
        H.fmt(area, 2) + ' cm²', [H.fmt(H.rd((L + W) * 2, 1), 1) + ' cm²', H.fmt(H.rd(area * 10, 1), 1) + ' cm²', H.fmt(H.rd(area / 2, 2), 2) + ' cm²'],
        'Área do retângulo = comprimento × largura = ' + L + ' × ' + W + ' = ' + H.fmt(area, 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 積與原數的大小比較（乘以小於 1 或大於 1）
      var a = H.pick([3.8, 5.6, 7.4, 9.2]), b = H.pick([0.65, 0.82, 0.49]);
      return H.mkQ(1, 'Sem calcular, indica qual das expressões seguintes tem produto "menor que ' + a + '"?',
        a + ' × ' + b, [a + ' × 1.05', a + ' × 1.2', a + ' × 1'],
        'Um número positivo multiplicado por um decimal menor que 1 (' + b + ') dá um produto menor que o número original.', { mode: 'mc' });
    },
    function () { // T10 積取近似值至十分位
      var a = H.pick([2.34, 3.17, 4.28, 1.86]), b = H.pick([1.4, 2.3, 1.7]);
      var exact = H.rd(a * b, 3);
      var ans = H.rd(exact, 1);
      return H.mkQ(1, 'Calcula ' + a + ' × ' + b + ', arredondando o resultado às "décimas":',
        ans.toFixed(1), [H.rd(exact, 2).toFixed(2), H.rd(ans + 0.1, 1).toFixed(1), H.rd(ans - 0.1, 1).toFixed(1)],
        'O produto exato é ' + exact + ', observando as centésimas e arredondando às décimas obtém-se ' + ans.toFixed(1) + '。', { mode: 'fill' });
    },
    function () { // T11 估算小數乘法
      var a = H.pick([4.92, 6.08, 7.95, 8.12]), b = H.pick([3.04, 4.96, 5.02]);
      var est = Math.round(a) * Math.round(b);
      return H.mkQ(1, 'Qual dos seguintes números está mais próximo da estimativa de « ' + a + ' × ' + b + ' »?',
        String(est), [String(est + 10), String(Math.max(1, est - 10)), String(est * 10)],
        'Decomponha ' + a + ' ≈ ' + Math.round(a) + ', ' + b + ' ≈ ' + Math.round(b) + ', estima-se que o produto seja cerca de ' + Math.round(a) + ' × ' + Math.round(b) + ' = ' + est + '。', { mode: 'mc' });
    },
    function () { // T12 簡便計算（0.25 × 4 / 0.125 × 8）
      var pack = H.pick([
        ['0.25 × ' + H.pick([3.7, 5.3, 7.9]) + ' × 4', 1],
        ['0.125 × ' + H.pick([4.6, 6.2, 8.4]) + ' × 8', 1]
      ]);
      var mid = parseFloat(pack[0].split('×')[1].trim());
      return H.mkQ(1, 'Usa a propriedade comutativa da multiplicação para calcular facilmente: ' + pack[0] + ' =',
        H.fmt(mid, 1), [H.fmt(mid * 10, 0), H.fmt(H.rd(mid / 2, 2), 2), H.fmt(H.rd(mid * 2, 1), 1)],
        'Agrupa primeiro para formar 1 (0.25 × 4 = 1 ou 0.125 × 8 = 1) e depois multiplica por ' + mid + ', obtendo ' + H.fmt(mid, 1) + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 末尾出現 0 化簡後的實際小數位數
      var pack = H.pick([
        [1.25, 0.4, '0.5', '1 casa decimal'],
        [2.5, 0.4, '1', '0 casas decimais (número inteiro)'],
        [0.16, 0.25, '0.04', '2 casas decimais']
      ]);
      return H.mkQ(2, 'Calcula "' + pack[0] + ' × ' + pack[1] + '". Depois de eliminar os zeros finais desnecessários, qual é a resposta simplificada?',
        pack[2], [pack[2] + '00', H.fmt(parseFloat(pack[2]) * 10, 2), H.fmt(parseFloat(pack[2]) / 10, 3)],
        pack[0] + ' × ' + pack[1] + ' gera zeros no final; eliminando os zeros finais desnecessários fica ' + pack[2] + '(' + pack[3] + ')。', { mode: 'fill', trap: 'Casas decimais após eliminar zeros finais' });
    },
    function () { // T14 [陷阱] 付款找回（含混合購物）
      var name = H.pick(H.NAMES), s = H.pick(H.ITEMS_SNACK);
      var p = H.pick([6.8, 7.5, 8.6, 9.4]);
      var q = H.ri(3, 5);
      var paid = 50;
      var change = H.rd(paid - p * q, 1);
      return H.mkQ(2, name + ' comprou ' + q + ' pacotes ' + s + ', cada pacote custa ' + p.toFixed(1) + ' €. Ela pagou com uma nota de 50 €. Quanto deve receber de troco?',
        H.money(change), [H.money(H.rd(p * q, 1)), H.money(H.rd(change + 1, 1)), H.money(H.rd(change - 1, 1))],
        'Preço total = ' + p.toFixed(1) + ' × ' + q + ' = ' + H.fmt(p * q, 1) + ' €; troco = 50 - ' + H.fmt(p * q, 1) + ' = ' + H.fmt(change, 1) + ' € (não respondas apenas o total).',
        { mode: 'fill', trap: 'Esqueceu de subtrair o total para calcular o troco' });
    },
    function () { // T15 [陷阱] 隱藏數量「半打 / 一打」× 小數單價
      var adult = H.pick(H.ADULTS), snack = H.pick(['Pastel de nata', 'Pão', 'Sumo', 'Maçã']);
      var unitP = H.pick([4.5, 5.5, 6.5, 7.5]);
      var isDozen = H.ri(0, 1) === 1;
      var cnt = isDozen ? 12 : 6;
      var lbl = isDozen ? 'uma dúzia' : 'meia dúzia';
      var ans = H.rd(unitP * cnt, 1);
      return H.mkQ(2, adult + ' comprou na loja "' + lbl + '"' + snack + ', cada um custa ' + unitP.toFixed(1) + ' dólares. Quanto é preciso pagar ao todo?',
        H.money(ans), [H.money(H.rd(unitP * (isDozen ? 6 : 12), 1)), H.money(H.rd(unitP * 10, 1)), H.money(H.rd(ans + unitP, 1))],
        lbl + ' Isto é, ' + cnt + ' unidades, deve pagar ' + unitP.toFixed(1) + ' × ' + cnt + ' = ' + H.fmt(ans, 1) + ' euros.',
        { mode: 'fill', trap: 'Quantidade implícita (dúzia/meia dúzia)' });
    },
    function () { // T16 [陷阱] 單位換算混用（米/厘米 或 升/毫升）
      var lenM = H.pick([1.25, 1.45, 2.35, 1.85]);
      var n = H.ri(3, 6);
      var cmAns = Math.round(lenM * n * 100);
      return H.mkQ(2, 'Uma fita mede ' + lenM + ' m de comprimento. Para fazer 1 laço precisa-se de uma fita. Para fazer ' + n + ' laços, quantos "centímetros" de fita são necessários ao todo?',
        cmAns + ' centímetros', [H.fmt(H.rd(lenM * n, 2), 2) + ' centímetros', (cmAns / 10) + ' centímetros', (cmAns * 10) + ' centímetros'],
        'Calcula primeiro o comprimento total: ' + lenM + ' × ' + n + ' = ' + H.fmt(H.rd(lenM * n, 2), 2) + ' metros = ' + cmAns + ' cm (atenção: a pergunta pede em centímetros!).',
        { mode: 'fill', trap: 'Conversão de unidades entre metros e centímetros' });
    },
    function () { // T17 [陷阱] 小數乘法分配律逆用（a×c + b×c）
      var c = H.pick([3.6, 4.8, 6.4, 7.5]);
      var a = H.pick([2.7, 3.4, 4.3, 6.2]);
      var b = H.rd(10 - a, 1);
      var ans = H.rd(c * 10, 1);
      return H.mkQ(2, 'Cálculo rápido: ' + c + ' × ' + a + ' + ' + c + ' × ' + b + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(c * 20, 1), 1), H.fmt(c, 1), H.fmt(H.rd(ans + c, 1), 1)],
        'Coloca em evidência o fator comum ' + c + '：' + c + ' × (' + a + ' + ' + b + ') = ' + c + ' × 10 = ' + H.fmt(ans, 1) + '。',
        { mode: 'fill', trap: 'Agrupamento com a propriedade distributiva da multiplicação' });
    },
    function () { // T18 [陷阱] 價格含多餘資訊干擾
      var name = H.pick(H.NAMES);
      var pApple = H.pick([4.8, 5.4, 6.2]), pChoc = H.pick([12.5, 15.8]);
      var kg = H.pick([1.5, 2.5]);
      var ans = H.rd(pApple * kg, 2);
      return H.mkQ(2, 'Na frutaria, as maçãs custam ' + pApple.toFixed(1) + ' € por kg; na loja ao lado, os chocolates custam ' + pChoc.toFixed(1) + ' euros. ' + name + ' comprou apenas ' + kg + ' kg de maçãs. Quanto deve pagar?',
        H.money(ans), [H.money(H.rd(ans + pChoc, 2)), H.money(H.rd(pChoc * kg, 2)), H.money(H.rd(pApple + kg, 2))],
        'O preço do chocolate é informação extra; total das maçãs = ' + pApple.toFixed(1) + ' × ' + kg + ' = ' + H.fmt(ans, 2) + ' euros.',
        { mode: 'fill', trap: 'Informação irrelevante (distrator)' });
    },
    function () { // T19 [高階] 分段收費 / 套餐與散買比較（列式應用題）
      var name = H.pick(H.NAMES);
      var p1 = H.pick([14.5, 16.5, 18.5]), p2 = H.pick([8.4, 9.6, 10.8]);
      var n1 = 2, n2 = 3;
      var tot = H.rd(p1 * n1 + p2 * n2, 1);
      var paid = 100;
      var change = H.rd(paid - tot, 1);
      return H.mkQ(3, '(Problema com expressão) ' + name + ' comprou na livraria ' + n1 + ' livros de histórias (a ' + p1.toFixed(1) + ' € cada) e ' + n2 + ' cadernos (a ' + p2.toFixed(1) + ' € cada). Pagando com 100 €, quanto deve receber de troco? (Escreve a expressão usando parênteses)',
        H.money(change), [H.money(tot), H.money(H.rd(change + p2, 1)), H.money(H.rd(change - p2, 1))],
        'Expressão: 100 - (' + p1.toFixed(1) + ' × ' + n1 + ' + ' + p2.toFixed(1) + ' × ' + n2 + ') = 100 − (' + H.fmt(p1 * n1, 1) + ' + ' + H.fmt(p2 * n2, 1) + ') = 100 − ' + H.fmt(tot, 1) + ' = ' + H.fmt(change, 1) + ' euros.',
        { mode: 'word', trap: 'Multiplicação mista de decimais e troco com parênteses' });
    },
    function () { // T20 [高階] 的士／停車分段收費小數應用題
      var base = 29, extraRate = 1.9;
      var totalKm = H.pick([5, 6, 7]);
      var extraKm = totalKm - 2;
      var extraHalf = extraKm * 5; // 每 0.2 km 一跳
      var fare = H.rd(base + extraHalf * extraRate, 1);
      return H.mkQ(3, '(Problema com expressão) Um táxi cobra 29 € pelos primeiros 2 km e depois 1.9 € por cada 0.2 km adicionais (frações de 0.2 km contam como 0.2 km). O Sr. Silva viajou exatamente ' + totalKm + ' km. Quanto deve pagar pela viagem?',
        H.money(fare), [H.money(H.rd(base + extraKm * extraRate, 1)), H.money(H.rd(base + totalKm * 5 * extraRate, 1)), H.money(H.rd(fare + 1.9, 1))],
        'Distância excedente = ' + totalKm + ' − 2 = ' + extraKm + ' km, o que corresponde a ' + extraKm + ' ÷ 0.2 = ' + extraHalf + ' escalões de tarifa; valor da viagem = 29 + ' + extraHalf + ' × 1.9 = 29 + ' + H.fmt(extraHalf * extraRate, 1) + ' = ' + H.fmt(fare, 1) + ' euros.',
        { mode: 'word', trap: 'Tarifa por escalões: subtrair a distância inicial' });
    }
  ];

  // =========================================================================
  // 08. MATH-P5-08-ALGEXPR：代數符號與代數式（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-08-ALGEXPR'] = [
    function () { // T01 省略乘號標準寫法
      var k = H.ri(3, 9), v = H.pick(['a', 'b', 'm', 'x', 'y']);
      return H.mkQ(1, 'Escreve a expressão algébrica mais simples para "' + v + ' × ' + k + '": ',
        k + v, [v + k, k + '+' + v, v + '×' + k],
        'Na álgebra, escreve-se o número antes da letra e omite-se o sinal "×", ficando ' + k + v + '。', { mode: 'mc' });
    },
    function () { // T02 除以整數改寫成分數形式
      var k = H.ri(3, 8), v = H.pick(['a', 'n', 'p', 'x']);
      return H.mkQ(1, 'Escreve uma expressão algébrica para "dividir ' + v + ' doces são divididos igualmente por ' + k + ' colegas igualmente; quantas unidades recebe cada um?":',
        v + '/' + k, [k + '/' + v, k + v, v + '−' + k],
        'Na álgebra, a divisão escreve-se normalmente em forma de fração: ' + v + ' ÷ ' + k + ' = ' + v + '/' + k + '。', { mode: 'mc' });
    },
    function () { // T03 加法代數式（比某數多）
      var p = H.pickTwo(H.NAMES), d = H.ri(4, 15), v = H.pick(['x', 'y', 'a']);
      return H.mkQ(1, p[0] + ' Há ' + v + ' dólares, ' + p[1] + ' é mais alto(a) do que ' + p[0] + ' mais ' + d + ' euros. ' + p[1] + ' tem quantos dólares?',
        v + ' + ' + d, [v + ' − ' + d, d + v, d + ' − ' + v],
        'Maior que ' + v + ' em ' + d + ', escreve-se como ' + v + ' + ' + d + '。', { mode: 'mc' });
    },
    function () { // T04 減法代數式（原有減去用去）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_SNACK);
      var tot = H.ri(20, 50), v = H.pick(['m', 'k', 'n']);
      return H.mkQ(1, name + ' tinha ' + tot + ' unidades de ' + item + ', comeu ' + v + ' unidades; quantas restam?',
        tot + ' − ' + v, [v + ' − ' + tot, tot + ' + ' + v, tot + v],
        'Quantidade restante = inicial - comida = ' + tot + ' − ' + v + ' (não inverter para escrever ' + v + ' − ' + tot + ')。', { mode: 'mc' });
    },
    function () { // T05 乘法代數式（單價 × 數量）
      var item = H.pick(H.ITEMS_STATIONERY), p = H.ri(6, 18), v = H.pick(['n', 'p', 'x']);
      return H.mkQ(1, 'Cada ' + item + ' custa ' + p + ' €, comprando ' + v + ' unidades, quanto se paga ao todo?',
        p + v, [p + ' + ' + v, v + '/' + p, p + ' − ' + v],
        'Preço total = preço unitário × quantidade = ' + p + ' × ' + v + ' = ' + p + v + ' euros.', { mode: 'mc' });
    },
    function () { // T06 兩步代數式（乘加）
      var k = H.ri(2, 6), b = H.ri(3, 12), v = H.pick(['a', 'x', 'y']);
      return H.mkQ(1, '"' + v + ' multiplicado por ' + k + ' mais ' + b + '" pode ser escrito como que expressão algébrica?',
        k + v + ' + ' + b, [k + '(' + v + ' + ' + b + ')', b + v + ' + ' + k, v + ' + ' + (k + b)],
        'Multiplicar primeiro, depois somar: ' + v + ' × ' + k + ' + ' + b + ' = ' + k + v + ' + ' + b + '。', { mode: 'mc' });
    },
    function () { // T07 代入求值（一步乘法）
      var k = H.ri(4, 9), x = H.ri(5, 14);
      var ans = k * x;
      return H.mkQ(1, 'Se a = ' + x + ', calcula o valor da expressão algébrica ' + k + ' a:',
        String(ans), [String(k + x), String(k * 10 + x), String(ans + k)],
        k + ' a significa ' + k + ' × a = ' + k + ' × ' + x + ' = ' + ans + ' (não é juntar os algarismos para formar um número de dois dígitos!).', { mode: 'fill' });
    },
    function () { // T08 代入求值（乘減）
      var k = H.ri(3, 7), x = H.ri(4, 10), b = H.ri(2, 9);
      var ans = k * x - b;
      return H.mkQ(1, 'Se y = ' + x + ', calcula o valor de ' + k + 'y − ' + b + ' :',
        String(ans), [String(k * x + b), String(k * (x - b)), String(ans + 2)],
        'Substituindo y = ' + x + '：' + k + ' × ' + x + ' − ' + b + ' = ' + (k * x) + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 代入求值（分數除法形式）
      var d = H.ri(3, 6), q = H.ri(4, 12), b = H.ri(3, 9);
      var x = d * q;
      var ans = q + b;
      return H.mkQ(1, 'Se m = ' + x + ', calcula m/' + d + ' + ' + b + ' :',
        String(ans), [String(Math.round((x + b) / d)), String(x * d + b), String(ans + 1)],
        'Calcula primeiro a divisão: ' + x + ' ÷ ' + d + ' + ' + b + ' = ' + q + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 化簡同類項（加法）
      var a = H.ri(2, 7), b = H.ri(2, 6), v = H.pick(['x', 'a', 'n']);
      return H.mkQ(1, 'Simplifica a expressão algébrica: ' + a + v + ' + ' + b + v + ' =',
        (a + b) + v, [(a * b) + v, (a + b) + v + '²', a + b + ' + ' + v],
        a + ' vezes ' + v + ' mais ' + b + ' vezes ' + v + ' equivale a ' + (a + b) + ' vezes ' + v + ', ou seja, ' + (a + b) + v + '。', { mode: 'mc' });
    },
    function () { // T11 化簡含 1 個未知數（a ＋ 3a）
      var b = H.ri(2, 7), v = H.pick(['a', 'k', 'y']);
      return H.mkQ(1, 'Simplifica a expressão algébrica: ' + v + ' + ' + b + v + ' =',
        (b + 1) + v, [b + v, (b + 1) + v + '²', b + ' + ' + v],
        'Isolado, ' + v + ' equivale a 1 ' + v + ', logo 1 ' + v + ' + ' + b + v + ' = ' + (b + 1) + v + '。', { mode: 'mc' });
    },
    function () { // T12 正方形周界代數式
      var v = H.pick(['a', 's', 'k']);
      return H.mkQ(1, 'O lado de um quadrado mede ' + v + ' centímetros. Qual é o seu perímetro em centímetros?',
        '4' + v, [v + ' + 4', '2' + v, v + '²'],
        'Um quadrado tem 4 lados iguais; perímetro = ' + v + ' × 4 = 4' + v + ' centímetros.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 括號列式（先加減後乘除）
      var name = H.pick(H.NAMES), d = H.ri(4, 9), n = H.ri(3, 5), v = H.pick(['p', 'x']);
      return H.mkQ(2, name + ' tinha ' + v + ' rebuçados; depois compra mais ' + d + ' rebuçados e divide todos os rebuçados igualmente em ' + n + ' partes. Quantos rebuçados tem cada parte?',
        '(' + v + ' + ' + d + ') ÷ ' + n, [v + ' + ' + d + ' ÷ ' + n, v + ' ÷ ' + n + ' + ' + d, n + '(' + v + ' + ' + d + ')'],
        'É necessário somar primeiro entre parênteses antes de dividir por ' + n + '：(' + v + ' + ' + d + ') ÷ ' + n + '。', { mode: 'mc', trap: 'Falta de parênteses causa erro na ordem das operações' });
    },
    function () { // T14 [陷阱] 找回款項的代數式（100 － 3a）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var cnt = H.ri(3, 6), paid = H.pick([50, 100]), v = H.pick(['c', 'p', 'x']);
      return H.mkQ(2, name + ' comprou ' + cnt + ' unidades de ' + item + ', cada uma a custar ' + v + ' €, paga ' + paid + ' dólares. Quanto deve receber de troco?',
        paid + ' − ' + cnt + v, [cnt + v + ' − ' + paid, paid + ' − ' + v + ' × ' + cnt + ' + 1', '(' + paid + ' − ' + v + ') × ' + cnt],
        'O gasto total é ' + cnt + v + ' €; troco = pagamento - gasto total = ' + paid + ' − ' + cnt + v + ' euros.',
        { mode: 'mc', trap: 'Ordem inversa na subtração do troco' });
    },
    function () { // T15 [陷阱] 三個連續整數之和（設中間數為 n）
      var v = H.pick(['n', 'm', 'k']);
      return H.mkQ(2, 'De três números inteiros consecutivos, o número do "meio" é ' + v + '. Qual é a soma destes três números inteiros consecutivos?',
        '3' + v, ['3' + v + ' + 3', '3' + v + ' − 3', v + ' + 3'],
        'Os três números são (' + v + ' − 1), ' + v + ', (' + v + ' + 1); ao somar, -1 e +1 anulam-se, logo a soma = 3 ' + v + '。',
        { mode: 'mc', trap: 'Simplificação usando o termo central em números consecutivos' });
    },
    function () { // T16 [陷阱] 年齡差不變（N 年後歲數）
      var p = H.pickTwo(H.NAMES), diff = H.ri(3, 8), yrs = H.ri(4, 10), v = H.pick(['a', 'x']);
      return H.mkQ(2, p[0] + ' tem este ano ' + v + ' anos, ' + p[1] + ' é mais alto(a) do que ' + p[0] + ' tem mais ' + diff + ' anos. ' + yrs + ' anos depois, ' + p[1] + ' terá quantos anos?',
        v + ' + ' + (diff + yrs), [v + ' + ' + diff, v + ' + ' + yrs, v + ' + ' + (diff * yrs)],
        p[1] + ' tem este ano (' + v + ' + ' + diff + ') anos, e ' + yrs + ' anos depois soma-se mais ' + yrs + ', obtendo-se ' + v + ' + ' + (diff + yrs) + ' anos.',
        { mode: 'mc', trap: 'Combinação de diferença de idade e avanço no tempo' });
    },
    function () { // T17 [陷阱] 長方形周界（已知長與闊用代數式表示）
      var w = H.ri(4, 9), v = H.pick(['L', 'a', 'x']);
      return H.mkQ(2, 'Um retângulo mede ' + v + ' cm de comprimento e ' + w + ' cm de largura. Qual é o seu perímetro em centímetros?',
        '2' + v + ' + ' + (2 * w), ['2' + v + ' + ' + w, v + ' + ' + w, w + v],
        'Perímetro do retângulo = (' + v + ' + ' + w + ') × 2 = 2' + v + ' + ' + (2 * w) + ' cm (não multipliques apenas o comprimento por 2 esquecendo de multiplicar a largura por 2!).',
        { mode: 'mc', trap: 'Esqueceu de multiplicar a largura por 2 no perímetro do retângulo' });
    },
    function () { // T18 [陷阱] 雙變數代入求值（含括號）
      var x = H.ri(5, 11), y = H.ri(2, 4), k = H.ri(2, 4);
      var ans = k * (x - y);
      return H.mkQ(2, 'Se a = ' + x + ', b = ' + y + ', calcula o valor de ' + k + ' (a - b):',
        String(ans), [String(k * x - y), String(k * (x + y)), String(x - k * y)],
        'Calcula primeiro dentro dos parênteses: a - b = ' + x + ' − ' + y + ' = ' + (x - y) + ', e depois multiplica por ' + k + ' dá ' + ans + '。',
        { mode: 'fill', trap: 'Erro na distributiva ao esquecer de multiplicar o segundo termo' });
    },
    function () { // T19 [高階] 逆向比較代數式（甲是乙的 k 倍多 b）
      var k = H.ri(2, 4), b = H.ri(5, 12), x = H.ri(8, 15);
      var tot = x + (k * x + b);
      return H.mkQ(3, '(Problema com expressão) Numa caixa há y contas azuis, e a quantidade de contas vermelhas é ' + k + ' vezes a das azuis mais ' + b + ' contas. (1) Escreve a expressão algébrica mais simples para o total de contas na caixa; (2) quando y = ' + x + ' , quantas contas há ao todo? (Responde com o valor numérico da alínea (2))',
        tot + ' pontos', [(k * x + b) + ' pontos', ((k + 1) * x - b) + ' pontos', (k * (x + b) + x) + ' pontos'],
        '(1) Total = y + (' + k + 'y + ' + b + ') = ' + (k + 1) + 'y + ' + b + ' contas; (2) substituindo y = ' + x + '：' + (k + 1) + ' × ' + x + ' + ' + b + ' = ' + tot + ' pontos.',
        { mode: 'word', trap: 'Esqueceu de somar as contas azuis ao reduzir termos semelhantes' });
    },
    function () { // T20 [高階] 規律圖形火柴棒通項代入
      var n = H.ri(10, 20);
      var ans = 3 * n + 1;
      return H.mkQ(3, '(Problema com expressão) Formam-se quadrados ligados com fósforos: 1 quadrado usa 4 fósforos, 2 usam 7, 3 usam 10, e assim sucessivamente; para formar n quadrados precisam-se de (3n + 1) fósforos. Para formar ' + n + ' quadrados ligados, quantos fósforos são necessários ao todo?',
        ans + ' lápis', [(4 * n) + ' lápis', (3 * n) + ' lápis', (3 * n + 4) + ' lápis'],
        'Substituindo n = ' + n + '：3 × ' + n + ' + 1 = ' + (3 * n) + ' + 1 = ' + ans + ' fósforos (quadrados adjacentes partilham 1 lado, não se pode usar 4n diretamente).',
        { mode: 'word', trap: 'Erro ao calcular a sequência geométrica como 4n' });
    }
  ];

  // =========================================================================
  // 09. MATH-P5-09-EQUATION1：簡易方程（一）（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-09-EQUATION1'] = [
    function () { // T01 一步加法方程（天平圖）
      var a = H.ri(7, 25), x = H.ri(9, 32), rhs = x + a;
      return H.mkQ(1, 'Observando a balança em equilíbrio, resolve a equação: x + ' + a + ' = ' + rhs,
        'x = ' + x, ['x = ' + (rhs + a), 'x = ' + (x + 2), 'x = ' + Math.max(1, x - 2)],
        'Subtrai dos dois lados da balança ' + a + ': x = ' + rhs + ' − ' + a + ' = ' + x + '。',
        { mode: 'fill', svg: H.SVG5.balance('x + ' + a, String(rhs)) });
    },
    function () { // T02 一步減法方程（x － a ＝ b）
      var a = H.ri(8, 24), b = H.ri(15, 45), x = a + b;
      return H.mkQ(1, 'Resolve a equação: y - ' + a + ' = ' + b,
        'y = ' + x, ['y = ' + Math.abs(b - a), 'y = ' + (x + 1), 'y = ' + (x - 2)],
        'Adiciona a ambos os lados da equação: ' + a + ': y = ' + b + ' + ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T03 一步乘法方程（天平圖）
      var k = H.ri(3, 9), x = H.ri(6, 18), rhs = k * x;
      return H.mkQ(1, 'Observa a balança em equilíbrio e resolve a equação: ' + k + 'a = ' + rhs,
        'a = ' + x, ['a = ' + (rhs - k), 'a = ' + (rhs + k), 'a = ' + (x + 1)],
        'Divide os dois lados da balança por ' + k + ': a = ' + rhs + ' ÷ ' + k + ' = ' + x + '。',
        { mode: 'fill', svg: H.SVG5.balance(k + 'a', String(rhs)) });
    },
    function () { // T04 一步除法方程（m / k ＝ q）
      var k = H.ri(3, 8), q = H.ri(7, 16), x = k * q;
      return H.mkQ(1, 'Resolve a equação: m ÷ ' + k + ' = ' + q,
        'm = ' + x, ['m = ' + (q + k), 'm = ' + Math.max(1, q - k), 'm = ' + (x + k)],
        'Multiplica os dois lados da equação por ' + k + ': m = ' + q + ' × ' + k + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T05 辨別哪一個才是方程
      var a = H.ri(3, 9), b = H.ri(12, 30);
      return H.mkQ(1, 'Qual das seguintes opções é uma «equação»?',
        a + 'x = ' + b, [a + 'x + ' + b, a + ' + ' + b + ' = ' + (a + b), 'x + ' + a + ' ＞ ' + b],
        'Uma equação tem de ter uma «incógnita» e um «sinal de igual (=)»; apenas ' + a + 'x = ' + b + ' cumpre essa condição.', { mode: 'mc' });
    },
    function () { // T06 檢驗方程的解
      var k = H.ri(4, 8), x = H.ri(5, 12), rhs = k * x;
      return H.mkQ(1, 'Qual dos seguintes valores é a solução da equação « ' + k + 'n = ' + rhs + ' »?',
        'n = ' + x, ['n = ' + (x + 1), 'n = ' + (x - 1), 'n = ' + (rhs - k)],
        'Substituição para verificar: lado esquerdo = ' + k + ' × ' + x + ' = ' + rhs + ' = lado direito, logo n = ' + x + '。', { mode: 'mc' });
    },
    function () { // T07 加數在前的加法方程（a ＋ x ＝ b）
      var a = H.ri(14, 38), x = H.ri(11, 29), rhs = a + x;
      return H.mkQ(1, 'Resolve a equação: ' + a + ' + p = ' + rhs,
        'p = ' + x, ['p = ' + (a + rhs), 'p = ' + (x + 2), 'p = ' + Math.max(1, x - 3)],
        'Subtrai de ambos os lados: ' + a + ': p = ' + rhs + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T08 小數一步加法方程
      var a = H.pick([2.4, 3.5, 4.8, 5.6]), x = H.pick([3.2, 4.5, 6.1, 7.4]);
      var rhs = H.rd(a + x, 1);
      return H.mkQ(1, 'Resolve a equação: x + ' + a + ' = ' + rhs,
        'x = ' + x, ['x = ' + H.rd(rhs + a, 1), 'x = ' + H.rd(x + 1, 1), 'x = ' + H.rd(Math.max(0.5, x - 1), 1)],
        'Subtrai de ambos os lados: ' + a + ': x = ' + rhs + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T09 分數一步減法方程（同分母）
      var d = H.pick([5, 7, 8, 9]), a = H.ri(1, 2), b = H.ri(2, d - a - 1);
      var ans = H.frac(a + b, d);
      return H.mkQ(1, 'Resolve a equação: k - ' + H.frac(a, d) + ' = ' + H.frac(b, d) + ' (simplifica até à fração irredutível)',
        'k = ' + ans, ['k = ' + H.frac(Math.abs(b - a) || 1, d), 'k = ' + H.frac(a + b + 1, d), 'k = 1'],
        'Soma a ambos os lados: ' + H.frac(a, d) + ': k = ' + H.frac(b, d) + ' + ' + H.frac(a, d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 看圖列方程（天平兩側）
      var k = H.ri(3, 7), tot = k * H.ri(4, 11);
      return H.mkQ(1, 'Na figura à direita, a balança está em equilíbrio e cada cubo pesa w gramas. Qual das seguintes equações representa corretamente a relação na balança?',
        k + 'w = ' + tot, ['w + ' + k + ' = ' + tot, 'w ÷ ' + k + ' = ' + tot, tot + 'w = ' + k],
        'O prato esquerdo tem ' + k + ' w (ou seja, ' + k + ' w) e o prato direito pesa ' + tot + ' gramas, logo a equação é ' + k + 'w = ' + tot + '。',
        { mode: 'mc', svg: H.SVG5.balance(k + ' w', tot + ' g') });
    },
    function () { // T11 一步應用列方程（合共）
      var name = H.pick(H.NAMES), a = H.ri(18, 42), x = H.ri(15, 35), tot = a + x;
      return H.mkQ(1, name + ' Tinha y euros e a mãe deu-lhe mais ' + a + ' euros; agora tem um total de ' + tot + ' euros. Calcula o valor de y (escreve a equação):',
        x + ' $', [(tot + a) + ' $', (x + 4) + ' $', (x - 4) + ' $'],
        'Equação: y + ' + a + ' = ' + tot + ' → y = ' + tot + ' − ' + a + ' = ' + x + ' euros.', { mode: 'fill' });
    },
    function () { // T12 一步應用列方程（均分）
      var k = H.ri(4, 8), each = H.ri(6, 15), tot = k * each;
      return H.mkQ(1, 'Divide igualmente n berlindes por ' + k + ' crianças: depois de cada uma receber ' + each + ' berlindes. Quantos berlindes havia inicialmente? (escreve a equação)',
        tot + ' pontos', [(each + k) + ' pontos', (each - k) + ' pontos', (tot + k) + ' pontos'],
        'Equação: n ÷ ' + k + ' = ' + each + ' → n = ' + each + ' × ' + k + ' = ' + tot + ' pontos.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 未知數在減數位置（a － x ＝ b）
      var x = H.ri(12, 28), b = H.ri(15, 34), a = x + b;
      return H.mkQ(2, 'Resolve a equação: ' + a + ' − x = ' + b + ' (Atenção: a incógnita está na posição do subtrativo!)',
        'x = ' + x, ['x = ' + (a + b), 'x = ' + (b - 2), 'x = ' + (x + 2)],
        'Subtrativo = aditivo - diferença: x = ' + a + ' − ' + b + ' = ' + x + ' (não somes por engano ' + a + ' + ' + b + '!)。',
        { mode: 'fill', trap: 'Uso indevido da adição quando a incógnita é o subtrativo' });
    },
    function () { // T14 [陷阱] 未知數在除數位置（a ÷ x ＝ b）
      var x = H.ri(4, 9), b = H.ri(5, 12), a = x * b;
      return H.mkQ(2, 'Resolve a equação: ' + a + ' ÷ y = ' + b + ' (Atenção: a incógnita está na posição do divisor!)',
        'y = ' + x, ['y = ' + (a * b), 'y = ' + (a - b), 'y = ' + (x + 2)],
        'Divisor = dividendo ÷ quociente: y = ' + a + ' ÷ ' + b + ' = ' + x + ' (não calcules por engano ' + a + ' × ' + b + '!)。',
        { mode: 'fill', trap: 'Uso indevido da multiplicação quando a incógnita é o divisor' });
    },
    function () { // T15 [陷阱] 逆向比較列方程（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), d = H.ri(12, 26), b = H.ri(28, 55), a = b + d;
      return H.mkQ(2, p[0] + ' tem ' + a + ' autocolantes; em comparação com ' + p[1] + ' tem «mais» ' + d + ' autocolantes. Se ' + p[1] + ' tem k autocolantes, qual das seguintes equações permite calcular k e obter a resposta correta?',
        'k + ' + d + ' = ' + a + '；k = ' + b,
        ['k − ' + d + ' = ' + a + '；k = ' + (a + d), 'k + ' + a + ' = ' + d + '；k = ' + b, d + 'k = ' + a + '；k = ' + b],
        p[0] + ' é mais alto(a) do que ' + p[1] + ' tem mais, ou seja, ' + p[1] + ' tem menos: k + ' + d + ' = ' + a + ' → k = ' + b + ' (não uses automaticamente por veres «mais» ' + a + ' + ' + d + ')。',
        { mode: 'mc', trap: 'Comparação inversa (subtrair ao ver «mais»)' });
    },
    function () { // T16 [陷阱] 逆向倍數列方程（「甲是乙的 k 倍，知甲求乙」）
      var k = H.ri(3, 6), b = H.ri(12, 24), a = k * b;
      var club = H.pick(H.CLUBS);
      return H.mkQ(2, club + ' Há ' + a + ' alunos dos anos superiores, sendo ' + k + ' vezes o número de alunos dos anos iniciais. Se houver m alunos dos anos iniciais, calcula o valor de m (escreve a equação):',
        b + ' pessoas', [(a * k) + ' pessoas', (a - k) + ' pessoas', (b + k) + ' pessoas'],
        'Equação: ' + k + 'm = ' + a + ' → m = ' + a + ' ÷ ' + k + ' = ' + b + ' alunos.',
        { mode: 'fill', trap: 'Erro ao multiplicar em problemas inversos de múltiplos' });
    },
    function () { // T17 [陷阱] 先化簡再解一步方程（ax ＋ bx ＝ c）
      var a = H.ri(2, 4), b = H.ri(2, 5), x = H.ri(5, 13), c = (a + b) * x;
      return H.mkQ(2, 'Primeiro reduz os termos semelhantes e depois resolve a equação: ' + a + 'x + ' + b + 'x = ' + c,
        'x = ' + x, ['x = ' + Math.round(c / a), 'x = ' + (c - a - b), 'x = ' + (x + 1)],
        'Reduzindo os termos semelhantes obtém-se ' + (a + b) + 'x = ' + c + ' → x = ' + c + ' ÷ ' + (a + b) + ' = ' + x + '。',
        { mode: 'fill', trap: 'Esquecimento de somar os coeficientes ao reduzir termos semelhantes' });
    },
    function () { // T18 [陷阱] 單位不同的一步方程（米與厘米）
      var cutCm = H.pick([35, 45, 65, 75]);
      var leftM = H.pick([1.2, 1.5, 1.8]);
      var leftCm = Math.round(leftM * 100);
      var origCm = cutCm + leftCm;
      return H.mkQ(2, 'Uma corda tinha inicialmente y cm; depois de cortar ' + cutCm + ' cm, sobram ' + leftM + ' m. Escreve uma equação para calcular o valor de y:',
        origCm + ' centímetros', [H.fmt(H.rd(cutCm + leftM, 1), 1) + ' centímetros', (leftCm - cutCm) + ' centímetros', (origCm + 10) + ' centímetros'],
        'Primeiro uniformiza as unidades: ' + leftM + ' metros = ' + leftCm + ' cm; equação: y - ' + cutCm + ' = ' + leftCm + ' → y = ' + origCm + ' centímetros.',
        { mode: 'fill', trap: 'Unidades diferentes nos dois lados da equação' });
    },
    function () { // T19 [高階] 列方程求長方形未知邊長（已知面積）
      var W = H.ri(6, 12), L = H.ri(13, 22), area = L * W;
      return H.mkQ(3, '(Escreve a equação) A área de um canteiro retangular é ' + area + ' m² e a largura é ' + W + ' m. Seja y m o comprimento do canteiro; escreve uma equação para calcular o comprimento e escreve a resposta:',
        L + ' metros', [(area - W) + ' metros', Math.round(area / 2 - W) + ' metros', (L + 2) + ' metros'],
        'Seja y m o comprimento do canteiro. Equação: ' + W + 'y = ' + area + ' → y = ' + area + ' ÷ ' + W + ' = ' + L + '. Resposta: o comprimento do canteiro é ' + L + ' metros.',
        { mode: 'word', trap: 'Confusão entre a fórmula da área e a do perímetro' });
    },
    function () { // T20 [高階] 列方程解購物找回原價題
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_SPORT);
      var paid = 200, change = H.ri(32, 88), price = paid - change;
      return H.mkQ(3, '(Escreve a equação) ' + name + ' comprou numa loja de desporto um(a) ' + item + ', pagou 200 euros e recebeu de troco ' + change + ' euros. Se o preço original deste(a) ' + item + ' for p euros, escreve uma equação para calcular o valor de p:',
        price + ' $', [(paid + change) + ' $', (price + 10) + ' $', (price - 10) + ' $'],
        'Seja p euros o preço original. Equação: 200 - p = ' + change + ' (ou p + ' + change + ' = 200)→ p = 200 − ' + change + ' = ' + price + '. Resposta: o preço original deste(a) ' + item + ' é ' + price + ' euros.',
        { mode: 'word', trap: 'Incógnita na posição do subtrativo ao escrever a equação' });
    }
  ];

  // =========================================================================
  // 10. MATH-P5-10-PARAAREA：平行四邊形的面積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-10-PARAAREA'] = [
    function () { // T01 基本公式求面積（附 SVG 圖）
      var b = H.ri(7, 16), h = H.ri(4, 10), area = b * h;
      return H.mkQ(1, 'Observa a figura à direita e calcula a área deste paralelogramo:',
        area + ' cm²', [(area / 2) + ' cm²', ((b + h) * 2) + ' cm²', (area + b) + ' cm²'],
        'Área do paralelogramo = base × altura = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.para(b, h, null, 'cm') });
    },
    function () { // T02 附斜邊干擾求面積（SVG 必考陷阱）
      var b = H.ri(8, 15), h = H.ri(4, 8), slant = h + H.ri(2, 4);
      var area = b * h;
      return H.mkQ(1, 'Observa a figura e calcula a área do paralelogramo (atenção à diferença entre a altura e o lado inclinado):',
        area + ' cm²', [(b * slant) + ' cm²', ((b + slant) * 2) + ' cm²', (area / 2) + ' cm²'],
        'A altura tem de ser perpendicular à base, logo a altura é ' + h + ' cm(' + slant + ' cm é o lado inclinado), área = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.para(b, h, slant, 'cm') });
    },
    function () { // T03 面積單位（平方米）
      var b = H.ri(9, 18), h = H.ri(5, 11), area = b * h;
      return H.mkQ(1, 'Um relvado em forma de paralelogramo tem base de ' + b + ' m e altura correspondente de ' + h + ' m. Qual é a área do relvado em m²?',
        area + ' m²', [((b + h) * 2) + ' m²', (area / 2) + ' m²', (area + 10) + ' m²'],
        'Área = ' + b + ' × ' + h + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 割補法原理概念
      return H.mkQ(1, 'Corta-se um triângulo ao longo da altura de um paralelogramo e desloca-se para o outro lado para formar um retângulo. A «largura» deste retângulo é igual a quê no paralelogramo original?',
        'Altura', ['Lado inclinado', 'Base', 'Metade do perímetro'],
        'Após o corte e junção, o comprimento do retângulo = base do paralelogramo, a largura do retângulo = altura do paralelogramo, e a área mantém-se igual.', { mode: 'mc' });
    },
    function () { // T05 已知面積和底，反推高
      var b = H.ri(6, 14), h = H.ri(5, 11), area = b * h;
      return H.mkQ(1, 'A área de um paralelogramo é ' + area + ' cm² e a base é ' + b + ' cm. Qual é a altura correspondente em cm?',
        h + ' centímetros', [(h * 2) + ' centímetros', (area - b) + ' centímetros', (h + 2) + ' centímetros'],
        'Altura = área ÷ base = ' + area + ' ÷ ' + b + ' = ' + h + ' centímetros.', { mode: 'fill' });
    },
    function () { // T06 已知面積和高，反推底
      var b = H.ri(8, 17), h = H.ri(4, 9), area = b * h;
      return H.mkQ(1, 'A área de um paralelogramo é ' + area + ' cm² e a altura é ' + h + ' cm. Qual é a sua base em cm?',
        b + ' cm', [(b * 2) + ' cm', (area - h) + ' cm', (b + 3) + ' cm'],
        'Base = área ÷ altura = ' + area + ' ÷ ' + h + ' = ' + b + ' cm。', { mode: 'fill' });
    },
    function () { // T07 小數底或高求面積
      var b = H.pick([4.5, 6.5, 8.5, 7.2]), h = H.pick([4, 6, 8]);
      var area = H.rd(b * h, 1);
      return H.mkQ(1, 'Um paralelogramo tem base de ' + b + ' cm e altura de ' + h + ' cm, qual é a sua área em cm²?',
        H.fmt(area, 1) + ' cm²', [H.fmt(area / 2, 1) + ' cm²', H.fmt((b + h) * 2, 1) + ' cm²', H.fmt(area + h, 1) + ' cm²'],
        'Área = ' + b + ' × ' + h + ' = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 平行四邊形的高的條數
      return H.mkQ(1, 'Num paralelogramo, tomando o mesmo par de lados opostos como base, quantas alturas perpendiculares se podem traçar?',
        'Infinitos', ['Apenas 1', 'Apenas 2', 'Apenas 4'],
        'A distância perpendicular entre dois lados opostos paralelos é sempre igual em qualquer ponto, pelo que se podem traçar infinitas alturas de igual comprimento.', { mode: 'mc' });
    },
    function () { // T09 香港集合包容定義（正方形/長方形屬平行四邊形）
      return H.mkQ(1, 'De acordo com a classificação das figuras geométricas no ensino básico, qual das seguintes afirmações está «correta»?',
        'Todos os retângulos e quadrados são paralelogramos',
        ['Os quadrados não são paralelogramos', 'Todos os paralelogramos são retângulos', 'O trapézio é um paralelogramo'],
        'Qualquer quadrilátero com dois pares de lados opostos paralelos é um paralelogramo; logo, quadrados, retângulos e losangos são todos paralelogramos.', { mode: 'mc' });
    },
    function () { // T10 等底等高面積比較
      var b = H.ri(6, 12), h = H.ri(5, 9);
      return H.mkQ(1, 'Os paralelogramos A e B têm ambos base de ' + b + ' cm e altura de ' + h + ' cm, mas A é mais inclinado do que B. Qual deles tem maior área?',
        'Ambos têm a mesma área', ['A área de A é maior', 'A área de B é maior', 'Não é possível comparar'],
        'A área de um paralelogramo depende apenas da base e da altura (bases iguais e alturas iguais dão áreas iguais), independentemente da inclinação.', { mode: 'mc' });
    },
    function () { // T11 兩塊相同平行四邊形拼合面積
      var b = H.ri(6, 11), h = H.ri(4, 8), tot = 2 * b * h;
      return H.mkQ(1, 'Juntam-se sem sobreposição 2 ladrilhos em forma de paralelogramo iguais, com base de ' + b + ' cm e altura ' + h + ' cm. Qual é a área total em cm²?',
        tot + ' cm²', [(b * h) + ' cm²', (tot * 2) + ' cm²', ((b + h) * 4) + ' cm²'],
        'Área de um ladrilho = ' + b + ' × ' + h + ' = ' + (b * h) + ' cm²; área total dos dois = ' + (b * h) + ' × 2 = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T12 底和高同時擴大 2 倍
      var area = H.ri(12, 30);
      return H.mkQ(1, 'A área de um paralelogramo é ' + area + ' cm². Se tanto a base como a altura aumentarem para o dobro, qual é a nova área em cm²?',
        (area * 4) + ' cm²', [(area * 2) + ' cm²', (area * 8) + ' cm²', (area + 4) + ' cm²'],
        'Nova área = (base × 2) × (altura × 2) = área original × 4 = ' + area + ' × 4 = ' + (area * 4) + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 兩組不同底與高互相對應反推（核心名校題）
      var b1 = 12, h1 = 6, b2 = 9, h2 = 8; // 12*6=72, 9*8=72
      var scale = H.pick([1, 2]);
      b1 *= scale; h1 *= scale; b2 *= scale; h2 *= scale;
      return H.mkQ(2, 'Num paralelogramo, uma base mede ' + b1 + ' cm e a altura correspondente mede ' + h1 + ' cm; o outro lado inclinado (usado como base) mede ' + b2 + ' cm. Quanto mede a altura correspondente a esta base de ' + b2 + ' cm?',
        h2 + ' cm', [h1 + ' cm', Math.round((b1 * h2) / b2) + ' cm', (b1 - b2 + h1) + ' cm'],
        'A área do mesmo paralelogramo é igual: área = ' + b1 + ' × ' + h1 + ' = ' + (b1 * h1) + ' cm²; a outra altura = ' + (b1 * h1) + ' ÷ ' + b2 + ' = ' + h2 + ' cm。',
        { mode: 'fill', trap: 'Confusão na correspondência entre as duas bases e as duas alturas' });
    },
    function () { // T14 [陷阱] 長方形框架拉斜成平行四邊形（周界 vs 面積）
      return H.mkQ(2, 'Uma armação retangular articulada feita de palhinhas é inclinada suavemente, transformando-se num paralelogramo. O que acontece ao seu «perímetro» e à sua «área»?',
        'O perímetro mantém-se igual, a área diminui', ['O perímetro mantém-se igual, a área mantém-se igual', 'O perímetro aumenta, a área diminui', 'O perímetro diminui, a área diminui'],
        'O comprimento das 4 palhinhas não mudou, logo o perímetro mantém-se igual; mas ao inclinar, a altura vertical diminui, logo a área fica menor!',
        { mode: 'mc', trap: 'Pensar que a área se mantém igual ao inclinar a armação' });
    },
    function () { // T15 [陷阱] 單位不統一（米與厘米混用）
      var bM = H.pick([1.2, 1.5, 2.4]), hCm = H.pick([40, 50, 60]);
      var areaCm2 = Math.round(bM * 100 * hCm);
      return H.mkQ(2, 'Uma tábua em forma de paralelogramo tem base de ' + bM + ' m e altura de ' + hCm + ' cm de largura. Qual é a sua área em centímetros quadrados?',
        areaCm2 + ' cm²', [Math.round(bM * hCm) + ' cm²', (areaCm2 / 10) + ' cm²', (areaCm2 * 10) + ' cm²'],
        'Primeiro converte as unidades: ' + bM + ' metros = ' + Math.round(bM * 100) + ' centímetros; área = ' + Math.round(bM * 100) + ' × ' + hCm + ' = ' + areaCm2 + ' cm²。',
        { mode: 'fill', trap: 'Multiplicação direta de m por cm sem converter unidades' });
    },
    function () { // T16 [陷阱] 已知周界與一條邊長反推底再求面積
      var slant = H.ri(6, 10), b = H.ri(11, 16), perim = 2 * (b + slant), h = slant - 2;
      var area = b * h;
      return H.mkQ(2, 'O perímetro de um paralelogramo é ' + perim + ' cm, um dos lados inclinados mede ' + slant + ' cm e a altura relativa à base é ' + h + ' cm. Calcula a sua área:',
        area + ' cm²', [(slant * h) + ' cm²', ((perim - slant) * h) + ' cm²', (b * slant) + ' cm²'],
        'Primeiro calcula a base a partir do perímetro: base = ' + perim + ' ÷ 2 − ' + slant + ' = ' + b + ' cm; área = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', trap: 'Calcular o comprimento da base a partir do perímetro' });
    },
    function () { // T17 [陷阱] 面積與周界並考（用斜邊算周界，用高算面積）
      var b = H.ri(10, 16), h = H.ri(5, 7), slant = h + 3;
      var perim = 2 * (b + slant);
      return H.mkQ(2, 'Observa a figura e calcula o «perímetro» deste paralelogramo (cuidado para não usares a altura no cálculo!):',
        perim + ' cm', [(2 * (b + h)) + ' cm', (b * h) + ' cm', (b + slant) + ' cm'],
        'O perímetro é a soma dos quatro lados exteriores: (' + b + ' + ' + slant + ') × 2 = ' + perim + ' cm (a linha tracejada de ' + h + ' cm é a altura interior e não entra no perímetro).',
        { mode: 'fill', svg: H.SVG5.para(b, h, slant, 'cm'), trap: 'Uso indevido da altura interior ao calcular o perímetro' });
    },
    function () { // T18 [陷阱] 鋪設費用／種花數量（先求面積再乘單價）
      var b = H.ri(8, 14), h = H.ri(5, 8), rate = H.pick([15, 20, 25]);
      var area = b * h, cost = area * rate;
      return H.mkQ(2, 'Num parque há um canteiro em forma de paralelogramo com base de ' + b + ' metros, altura ' + h + ' metros. Em cada metro quadrado podem plantar-se ' + rate + ' tulipas. Quantas tulipas podem ser plantadas ao todo neste canteiro?',
        cost + ' flores', [(area + rate) + ' flores', Math.round(cost / 2) + ' flores', ((b + h) * 2 * rate) + ' flores'],
        'Área do canteiro = ' + b + ' × ' + h + ' = ' + area + ' m²; total = ' + area + ' × ' + rate + ' = ' + cost + ' tulipas.',
        { mode: 'fill', trap: 'Confusão entre aplicação de área e perímetro' });
    },
    function () { // T19 [高階] 長方形草地開平行四邊形小路（平移扣減法）
      var L = H.ri(18, 26), W = H.ri(10, 14), roadW = H.ri(2, 4);
      var grass = (L - roadW) * W;
      return H.mkQ(3, '(Problema com expressão numérica) Um relvado retangular tem ' + L + ' metros de comprimento e ' + W + ' metros de comprimento, com um caminho em forma de paralelogramo de ' + roadW + ' metros de largura no meio (atravessando de cima a baixo). Qual é a área total da relva restante, em metros quadrados?',
        grass + ' metros quadrados', [(L * W) + ' metros quadrados', ((L - roadW) * (W - roadW)) + ' metros quadrados', (L * W - roadW) + ' metros quadrados'],
        'Base do caminho = ' + roadW + ' metros, altura = ' + W + ' metros, área = ' + roadW + ' × ' + W + ' = ' + (roadW * W) + ' m²; relva restante = ' + L + ' × ' + W + ' − ' + roadW + ' × ' + W + ' = (' + L + ' − ' + roadW + ') × ' + W + ' = ' + grass + ' metros quadrados.',
        { mode: 'word', trap: 'Problema do caminho atravessado (método de translação)' });
    },
    function () { // T20 [高階] 等高雙平行四邊形合拼與剪裁
      var b1 = H.ri(9, 14), b2 = H.ri(5, 8), h = H.ri(6, 9);
      var diff = (b1 - b2) * h;
      return H.mkQ(3, '(Problema com expressão numérica) De uma folha colorida em forma de paralelogramo com ' + b1 + ' cm de base e ' + h + ' cm de altura, recorta-se um paralelogramo menor com a mesma altura e base de ' + b2 + ' cm. Qual é a área da parte restante, em centímetros quadrados? (Escreva a expressão usando parênteses)',
        diff + ' cm²', [(b1 * h) + ' cm²', ((b1 + b2) * h) + ' cm²', Math.round(diff / 2) + ' cm²'],
        'Expressão: (' + b1 + ' − ' + b2 + ') × ' + h + ' = ' + (b1 - b2) + ' × ' + h + ' = ' + diff + ' cm².',
        { mode: 'word', trap: 'Uso obrigatório de parênteses para simplificar o cálculo' });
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
      return H.mkQ(1, 'Observe a figura e calcule a área deste triângulo acutângulo:',
        area + ' cm²', [(b * h) + ' cm²', (b + h) + ' cm²', (area + b) + ' cm²'],
        'Área do triângulo = base × altura ÷ 2 = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm² (não se esqueça de dividir por 2!).',
        { mode: 'fill', svg: H.SVG5.tri('acute', b, h, null, 'cm') });
    },
    function () { // T02 直角三角形面積（附斜邊干擾 SVG）
      var triples = [[6, 8, 10], [8, 15, 17], [9, 12, 15], [5, 12, 13], [10, 24, 26]];
      var t = H.pick(triples);
      var area = (t[0] * t[1]) / 2;
      return H.mkQ(1, 'Observe a figura e calcule a área deste triângulo retângulo:',
        area + ' cm²', [(t[0] * t[1]) + ' cm²', ((t[1] * t[2]) / 2) + ' cm²', (t[0] + t[1] + t[2]) + ' cm²'],
        'Os dois catetos de um triângulo retângulo servem mutuamente de base e altura (' + t[2] + ' cm é o lado inclinado), área = ' + t[1] + ' × ' + t[0] + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('right', t[1], t[0], t[2], 'cm') });
    },
    function () { // T03 鈍角三角形外部高求面積（附 SVG 圖）
      var b = H.ri(6, 14), h = H.ri(5, 10);
      if ((b * h) % 2 !== 0) h += 1;
      var slant = h + H.ri(2, 4);
      var area = (b * h) / 2;
      return H.mkQ(1, 'Observe a figura: a altura deste triângulo obtusângulo está traçada fora da figura. Calcule a sua área:',
        area + ' cm²', [(b * h) + ' cm²', Math.round((b * slant) / 2) + ' cm²', (area + h) + ' cm²'],
        'Quer a altura esteja no interior do triângulo ou no prolongamento exterior, a fórmula continua a ser base × altura ÷ 2 = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('obtuse', b, h, slant, 'cm') });
    },
    function () { // T04 雙拼旋轉法原理概念
      return H.mkQ(1, 'Juntando dois triângulos «exatamente iguais», que figura se obtém sempre, permitindo deduzir a fórmula da área do triângulo?',
        'Paralelogramo', ['Quadrado', 'Trapézio', 'Círculo'],
        'Rodando e juntando dois triângulos congruentes quaisquer, obtém-se sempre um paralelogramo com a mesma base e altura; logo, área do triângulo = área do paralelogramo ÷ 2.', { mode: 'mc' });
    },
    function () { // T05 帶斜邊干擾的銳角三角形（SVG）
      var b = H.ri(8, 16), h = H.ri(4, 9);
      if ((b * h) % 2 !== 0) b += 1;
      var slant = h + H.ri(2, 5);
      var area = (b * h) / 2;
      return H.mkQ(1, 'Observe a figura e calcule a área do triângulo (tenha atenção ao escolher a altura perpendicular):',
        area + ' cm²', [Math.round((b * slant) / 2) + ' cm²', (b * h) + ' cm²', (area + 5) + ' cm²'],
        'A altura perpendicular à base de ' + b + ' cm é ' + h + ' cm, área = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('acute', b, h, slant, 'cm') });
    },
    function () { // T06 三角形面積小數結果
      var b = H.pick([5, 7, 9, 11]), h = H.pick([3, 5, 7]);
      var area = H.rd((b * h) / 2, 1);
      return H.mkQ(1, 'Um triângulo tem base de ' + b + ' cm e altura de ' + h + ' cm de largura. Qual é a sua área em centímetros quadrados?',
        H.fmt(area, 1) + ' cm²', [(b * h) + ' cm²', H.fmt(area + 0.5, 1) + ' cm²', H.fmt(area - 0.5, 1) + ' cm²'],
        'Área = ' + b + ' × ' + h + ' ÷ 2 = ' + (b * h) + ' ÷ 2 = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 等腰直角三角形面積
      var s = H.ri(4, 12) * 2;
      var area = (s * s) / 2;
      return H.mkQ(1, 'Um lenço em forma de triângulo retângulo isósceles tem os dois catetos com ' + s + ' cm de largura. Qual é a sua área em centímetros quadrados?',
        area + ' cm²', [(s * s) + ' cm²', (s * 2) + ' cm²', (area / 2) + ' cm²'],
        'Área = ' + s + ' × ' + s + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 等底等高的三角形與平行四邊形關係
      var pa = H.ri(24, 60) * 2;
      return H.mkQ(1, 'A área de um paralelogramo é ' + pa + ' cm², qual é a área, em cm², de um triângulo com «a mesma base e a mesma altura»?',
        (pa / 2) + ' cm²', [pa + ' cm²', (pa * 2) + ' cm²', (pa / 4) + ' cm²'],
        'A área de um triângulo com a mesma base e altura é metade da do paralelogramo: ' + pa + ' ÷ 2 = ' + (pa / 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 已知三角形面積求等底等高平行四邊形面積
      var ta = H.ri(14, 45);
      return H.mkQ(1, 'A área de um triângulo é ' + ta + ' m². Qual é a área, em m², de um paralelogramo com a mesma base e a mesma altura?',
        (ta * 2) + ' m²', [ta + ' m²', H.fmt(ta / 2, 1) + ' m²', (ta * 4) + ' m²'],
        'A área de um paralelogramo com a mesma base e altura é o dobro da do triângulo: ' + ta + ' × 2 = ' + (ta * 2) + ' m²。', { mode: 'fill' });
    },
    function () { // T10 三角形高的條數
      return H.mkQ(1, 'Quantas alturas diferentes tem cada triângulo (correspondentes aos três lados diferentes como base)?',
        '3 lados', ['1', '2', 'Infinitos'],
        'Um triângulo tem 3 lados, e cada lado tomado como base corresponde a 1 altura; logo, tem 3 alturas ao todo.', { mode: 'mc' });
    },
    function () { // T11 香港集合包容定義（等邊屬等腰）
      return H.mkQ(1, 'De acordo com a classificação geométrica do ensino básico de Hong Kong, qual das seguintes afirmações está «correta»?',
        'Todos os triângulos equiláteros são também triângulos isósceles',
        ['Os triângulos equiláteros não pertencem aos triângulos isósceles', 'Um triângulo retângulo tem sempre duas alturas no exterior', 'Um triângulo obtusângulo não tem altura'],
        'Um triângulo isósceles define-se como tendo «pelo menos dois lados iguais»; como um triângulo equilátero tem os três lados iguais, pertence sempre aos triângulos isósceles.', { mode: 'mc' });
    },
    function () { // T12 多面三角旗總面積
      var b = H.ri(10, 20), h = H.ri(12, 24);
      if ((b * h) % 2 !== 0) b += 1;
      var n = H.ri(4, 8), tot = ((b * h) / 2) * n;
      return H.mkQ(1, 'Para o aniversário da escola vão fazer-se ' + n + ' bandeirolas triangulares iguais, cada uma com base de ' + b + ' cm e altura ' + h + ' cm. Quantos cm² de tecido são necessários ao todo?',
        tot + ' cm²', [(tot * 2) + ' cm²', ((b * h) / 2) + ' cm²', (tot + b * h) + ' cm²'],
        'Área de cada bandeirola = ' + b + ' × ' + h + ' ÷ 2 = ' + ((b * h) / 2) + ' cm²；' + n + ' bandeirolas precisam ao todo de ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 已知面積和底，反推高（必先乘 2！）
      var b = H.ri(6, 14), h = H.ri(5, 11);
      if ((b * h) % 2 !== 0) b += 1;
      var area = (b * h) / 2;
      return H.mkQ(2, 'A área de um triângulo é ' + area + ' cm² e a sua base é ' + b + ' cm. Qual é a sua altura, em cm? (Cuidado para não esquecer de multiplicar por 2!)',
        h + ' cm', [H.fmt(area / b, 1) + ' cm', (h * 2) + ' cm', (area - b) + ' cm'],
        'Altura = área × 2 ÷ base = ' + area + ' × 2 ÷ ' + b + ' = ' + h + ' cm (erro mais comum: esquecer-se de multiplicar primeiro por 2!).',
        { mode: 'fill', trap: 'Esquecer-se de multiplicar por 2 ao calcular a altura do triângulo' });
    },
    function () { // T14 [陷阱] 已知面積和高，反推底（必先乘 2！）
      var b = H.ri(8, 16), h = H.ri(4, 10);
      if ((b * h) % 2 !== 0) h += 1;
      var area = (b * h) / 2;
      return H.mkQ(2, 'Um canteiro triangular tem área de ' + area + ' m² e altura de ' + h + ' m. Qual é a medida da sua base, em m?',
        b + ' m', [H.fmt(area / h, 1) + ' m', (b * 2) + ' m', (b + 2) + ' m'],
        'Base = área × 2 ÷ altura = ' + area + ' × 2 ÷ ' + h + ' = ' + b + ' m。',
        { mode: 'fill', trap: 'Esquecer-se de multiplicar por 2 ao calcular a base do triângulo' });
    },
    function () { // T15 [陷阱] 平行線間同底不同頂點三角形比較
      var b = H.ri(8, 14), h = H.ri(5, 9), area = (b * h) / 2;
      if ((b * h) % 2 !== 0) { b += 1; area = (b * h) / 2; }
      return H.mkQ(2, 'Entre duas retas paralelas distantes ' + h + ' cm entre si, desenharam-se dois triângulos ambos com base de ' + b + ' cm (um acutângulo e um obtusângulo). Qual é a diferença entre as áreas destes dois triângulos, em cm²?',
        '0 cm²', [area + ' cm²', (h) + ' cm²', (b) + ' cm²'],
        'A distância entre duas retas paralelas é igual em todo o lado; os dois triângulos têm «a mesma base e a mesma altura», tendo ambos área de ' + area + ' cm², logo a diferença é 0 cm²!',
        { mode: 'mc', trap: 'Mesma base e mesma altura entre paralelas dão áreas iguais' });
    },
    function () { // T16 [陷阱] 長方形內剪出最大三角形
      var L = H.ri(10, 20), W = H.ri(6, 12);
      var area = (L * W) / 2;
      return H.mkQ(2, 'Numa folha de desenho retangular com comprimento de ' + L + ' cm de comprimento e ' + W + ' cm, recorta-se o triângulo de maior área possível. Qual é a área desse triângulo, em cm²?',
        area + ' cm²', [(L * W) + ' cm²', ((W * W) / 2) + ' cm²', (area + W) + ' cm²'],
        'O maior triângulo tem o comprimento do retângulo como base e a largura como altura, sendo a sua área exatamente metade da do retângulo: ' + L + ' × ' + W + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', trap: 'O maior triângulo dentro de um retângulo tem metade da área' });
    },
    function () { // T17 [陷阱] 直角三角形利用面積反推斜邊上的高
      var triples = [[6, 8, 10], [12, 16, 20], [15, 20, 25]];
      var t = H.pick(triples);
      var area = (t[0] * t[1]) / 2;
      var hHyp = H.rd((area * 2) / t[2], 1);
      return H.mkQ(2, 'Um triângulo retângulo tem catetos de ' + t[0] + ' cm e ' + t[1] + ' cm e hipotenusa de ' + t[2] + ' cm. Calcule a altura perpendicular relativa a esta hipotenusa, em cm.',
        H.fmt(hHyp, 1) + ' cm', [H.fmt(hHyp / 2, 1) + ' cm', t[0] + ' cm', H.fmt(H.rd(hHyp + 1.2, 1), 1) + ' cm'],
        'Primeiro calcula-se a área pelos dois catetos = ' + t[0] + ' × ' + t[1] + ' ÷ 2 = ' + area + ' cm²; altura relativa à hipotenusa = ' + area + ' × 2 ÷ ' + t[2] + ' = ' + H.fmt(hHyp, 1) + ' cm。',
        { mode: 'fill', svg: H.SVG5.tri('right', t[1], t[0], t[2], 'cm'), trap: 'Calcular a altura da hipotenusa pela igualdade de áreas' });
    },
    function () { // T18 [陷阱] 單位換算（米與厘米）求三角形面積
      var bM = H.pick([1.2, 1.6, 2.4]), hCm = H.pick([50, 60, 80]);
      var areaCm2 = Math.round((bM * 100 * hCm) / 2);
      return H.mkQ(2, 'Uma placa de sinalização triangular tem base de ' + bM + ' metros e altura de ' + hCm + ' cm de largura. Qual é a sua área em centímetros quadrados?',
        areaCm2 + ' cm²', [(areaCm2 * 2) + ' cm²', Math.round((bM * hCm) / 2) + ' cm²', (areaCm2 / 10) + ' cm²'],
        bM + ' metros = ' + Math.round(bM * 100) + ' centímetros; área = ' + Math.round(bM * 100) + ' × ' + hCm + ' ÷ 2 = ' + areaCm2 + ' cm²。',
        { mode: 'fill', trap: 'Dupla armadilha: conversão de unidades e divisão por 2' });
    },
    function () { // T19 [高階] 長方形布剪等腰直角小三角旗最多幾面（不可拼貼）
      var side = H.pick([20, 25, 30]);
      var nx = H.ri(3, 5), ny = H.ri(2, 4);
      var L = side * nx + 10, W = side * ny + 8;
      var maxFlags = nx * ny * 2;
      return H.mkQ(3, '(Problema com expressão numérica) De um pedaço de tecido retangular com comprimento de ' + L + ' cm de comprimento e ' + W + ' cm, querem recortar-se bandeirinhas em forma de triângulo retângulo isósceles com catetos de ' + side + ' cm (não se podem juntar sobras). Quantas bandeirinhas se podem recortar no máximo?',
        maxFlags + ' bandeirinhas', [(nx * ny) + ' bandeirinhas', Math.floor((L * W) / ((side * side) / 2)) + ' bandeirinhas', (maxFlags + 2) + ' bandeirinhas'],
        'Cada 2 bandeirinhas formam 1 quadrado de lado ' + side + ' cm! No comprimento cabem ' + L + ' ÷ ' + side + ' = ' + nx + ' (sobram 10 cm, não chega), na largura cabem ' + W + ' ÷ ' + side + ' = ' + ny + ' (sobram 8 cm, não chega), num total de ' + nx + ' × ' + ny + ' = ' + (nx * ny) + ' quadrados, ou seja, ' + (nx * ny) + ' × 2 = ' + maxFlags + ' bandeirinhas (nunca divida as áreas totais!).',
        { mode: 'word', trap: 'Recorte sem juntar sobras (formar quadrados primeiro e arredondar por defeito em cada lado)' });
    },
    function () { // T20 [高階] 正方形減角（求陰影面積）
      var S = H.pick([12, 16, 20]);
      var cut = S / 2;
      var triArea = (cut * cut) / 2;
      var rem = S * S - triArea;
      return H.mkQ(3, '(Problema com expressão numérica) De uma folha de papel artesanal quadrada com lado de ' + S + ' cm, recorta-se num dos cantos um triângulo retângulo ligando os pontos médios de dois lados adjacentes. Qual é a área do papel restante, em centímetros quadrados?',
        rem + ' cm²', [(S * S - cut * cut) + ' cm²', triArea + ' cm²', (S * S - S) + ' cm²'],
        'Área do quadrado = ' + S + ' × ' + S + ' = ' + (S * S) + ' cm²; ambos os catetos do triângulo recortado medem ' + S + ' ÷ 2 = ' + cut + ' cm, área = ' + cut + ' × ' + cut + ' ÷ 2 = ' + triArea + ' cm²; restante = ' + (S * S) + ' − ' + triArea + ' = ' + rem + ' cm².',
        { mode: 'word', trap: 'Cateto do triângulo recortado no canto igual a metade do lado pelo ponto médio' });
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
      return H.mkQ(1, 'Observe a figura e calcule a área deste trapézio:',
        area + ' cm²', [((top + bot) * h) + ' cm²', (top * bot * h / 2) + ' cm²', (area + h) + ' cm²'],
        'Área do trapézio = (base menor + base maior) × altura ÷ 2 = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.trap(top, bot, h, null, 'cm') });
    },
    function () { // T02 附斜邊干擾求梯形面積（SVG）
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), h = H.ri(4, 8), slant = h + H.ri(2, 4);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Observe a figura e calcule a área do trapézio (atenção para distinguir a altura do lado oblíquo):',
        area + ' cm²', [Math.round(((top + bot) * slant) / 2) + ' cm²', ((top + bot) * h) + ' cm²', (area + top) + ' cm²'],
        'A altura é o segmento perpendicular às bases, de ' + h + ' cm (e não o lado oblíquo de ' + slant + ' cm); área = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.trap(top, bot, h, slant, 'cm') });
    },
    function () { // T03 直角梯形面積
      var top = H.ri(5, 9), bot = top + H.ri(3, 7), h = H.ri(4, 8);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Um trapézio retângulo tem base menor de ' + top + ' metros, base maior de ' + bot + ' metros e lado perpendicular de ' + h + ' metros. Qual é a sua área em metros quadrados?',
        area + ' m²', [((top + bot) * h) + ' m²', (bot * h) + ' m²', (area + 4) + ' m²'],
        'Num trapézio retângulo, o lado perpendicular às bases é a própria altura: (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 梯形雙拼公式推導原理
      return H.mkQ(1, 'Invertendo e juntando dois trapézios exatamente iguais, pode formar-se um paralelogramo. A «base» deste paralelogramo é igual a quê no trapézio original?',
        'À soma da base menor com a base maior', ['À diferença entre a base maior e a base menor', 'Ao produto da base menor pela base maior', 'Apenas à base maior'],
        'Ao inverter e juntar, a base do paralelogramo = base menor + base maior do trapézio, mantendo-se a altura; logo, a área de um trapézio = (base menor + base maior) × altura ÷ 2.', { mode: 'mc' });
    },
    function () { // T05 已知上下底之和與高直接求面積
      var sum = H.ri(14, 28) * 2, h = H.ri(5, 11);
      var area = (sum * h) / 2;
      return H.mkQ(1, 'A soma das duas bases de um trapézio é ' + sum + ' cm e a altura é ' + h + ' cm de largura. Qual é a sua área em centímetros quadrados?',
        area + ' cm²', [(sum * h) + ' cm²', (sum + h) + ' cm²', (area / 2) + ' cm²'],
        'Substitua diretamente «base menor + base maior» pelo valor dado: ' + sum + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T06 梯形小數面積
      var top = H.pick([3.5, 4.5, 5.5]), bot = top + H.pick([3.5, 4.5, 5.5]), h = H.pick([4, 6, 8]);
      var area = H.rd(((top + bot) * h) / 2, 1);
      return H.mkQ(1, 'Um trapézio tem base menor de ' + top + ' cm, base inferior de ' + bot + ' cm e altura ' + h + ' cm. Qual é a sua área em cm²?',
        H.fmt(area, 1) + ' cm²', [H.fmt(area * 2, 1) + ' cm²', H.fmt(area + h, 1) + ' cm²', H.fmt(area - 2, 1) + ' cm²'],
        '(' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + H.fmt(top + bot, 1) + ' × ' + h + ' ÷ 2 = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 組合圖形：長方形 ＋ 三角形（小屋形）
      var w = H.ri(8, 14), hRect = H.ri(5, 9), hRoof = H.ri(4, 8);
      if ((w * hRoof) % 2 !== 0) hRoof += 1;
      var ans = w * hRect + (w * hRoof) / 2;
      return H.mkQ(1, 'Um símbolo em forma de casinha é composto por um retângulo em baixo (comprimento ' + w + ' cm e altura ' + hRect + ' cm) e um telhado triangular em cima (base ' + w + ' cm e altura ' + hRoof + ' cm). Qual é a área total, em cm²?',
        ans + ' cm²', [(w * (hRect + hRoof)) + ' cm²', (w * hRect) + ' cm²', (ans + w) + ' cm²'],
        'Método de decomposição: retângulo ' + (w * hRect) + ' + triângulo ' + ((w * hRoof) / 2) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 組合圖形：L 形（分割法）
      var bigL = H.ri(12, 18), bigW = H.ri(10, 14), cutL = H.ri(5, 8), cutW = H.ri(4, 6);
      var ans = bigL * bigW - cutL * cutW;
      return H.mkQ(1, 'De uma folha retangular com ' + bigL + ' cm de comprimento e ' + bigW + ' cm de uma cartolina retangular, recorta-se num canto um pequeno retângulo com comprimento de ' + cutL + ' cm de comprimento e ' + cutW + ' cm. Qual é a área da cartolina em forma de L restante, em cm²?',
        ans + ' cm²', [(bigL * bigW) + ' cm²', (bigL * bigW + cutL * cutW) + ' cm²', (ans - cutL) + ' cm²'],
        'Método de preenchimento: retângulo grande − pequeno retângulo recortado = ' + (bigL * bigW) + ' − ' + (cutL * cutW) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 組合圖形：正方形內挖空小正方形（回字形）
      var big = H.ri(10, 16), sm = H.ri(4, 7);
      var ans = big * big - sm * sm;
      return H.mkQ(1, 'Um quadrado grande tem lado de ' + big + ' cm e no centro é recortado um pequeno quadrado de lado ' + sm + ' cm. Qual é a área da moldura restante, em cm²?',
        ans + ' cm²', [((big - sm) * (big - sm)) + ' cm²', (big * big + sm * sm) + ' cm²', (big * 4 - sm * 4) + ' cm²'],
        'Área da moldura = ' + big + ' × ' + big + ' − ' + sm + ' × ' + sm + ' = ' + (big * big) + ' − ' + (sm * sm) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T10 梯形倒放（平行的兩條是左右邊）概念
      var top = H.ri(5, 9), bot = top + H.ri(4, 6), h = H.ri(6, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Um trapézio está disposto horizontalmente; os dois lados paralelos à esquerda e à direita medem respetivamente ' + top + ' cm e ' + bot + ' cm, e a distância horizontal entre os dois lados paralelos é ' + h + ' cm. Qual é a sua área em cm²?',
        area + ' cm²', [((top + bot) * h) + ' cm²', (bot * h) + ' cm²', (area - h) + ' cm²'],
        'O par de lados paralelos é que são as bases do trapézio, e a distância perpendicular entre eles é a altura: (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 組合圖形：兩個梯形對稱拼成六邊形
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), h = H.ri(4, 7);
      var tot = (top + bot) * h; // 2 * ((top+bot)*h/2)
      return H.mkQ(1, 'Um hexágono é formado juntando dois trapézios iguais pelas suas bases maiores; cada trapézio tem base menor de ' + top + ' cm, base inferior de ' + bot + ' cm e altura ' + h + ' cm. Qual é a área total do hexágono, em cm²?',
        tot + ' cm²', [Math.round(tot / 2) + ' cm²', (tot * 2) + ' cm²', (bot * h * 2) + ' cm²'],
        'Soma das áreas dos dois trapézios iguais = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 × 2 = (' + top + ' + ' + bot + ') × ' + h + ' = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T12 梯形定義（香港標準：只有一組對邊平行）
      return H.mkQ(1, 'De acordo com o currículo de matemática do ensino básico de Hong Kong, qual das seguintes características tem um trapézio?',
        'Tem apenas um par de lados opostos paralelos', ['Tem dois pares de lados opostos paralelos', 'Os quatro lados são obrigatoriamente iguais', 'Tem obrigatoriamente dois ângulos retos'],
        'No currículo de Hong Kong, um trapézio é um quadrilátero com «apenas um par de lados opostos paralelos» (os paralelogramos não são trapézios).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 已知面積、上底、下底，反推高（必先乘 2！）
      var top = H.ri(5, 9), bot = top + H.ri(3, 7), h = H.ri(5, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(2, 'Um trapézio tem área de ' + area + ' cm², base menor de ' + top + ' cm e base maior de ' + bot + ' cm. Qual é a sua altura, em cm?',
        h + ' cm', [H.fmt(area / (top + bot), 1) + ' cm', (h * 2) + ' cm', (h + 2) + ' cm'],
        'Altura = Área × 2 ÷ (Base menor + Base maior) = ' + area + ' × 2 ÷ (' + top + ' + ' + bot + ') = ' + (area * 2) + ' ÷ ' + (top + bot) + ' = ' + h + ' cm。',
        { mode: 'fill', trap: 'Esquecer de multiplicar por 2 ao calcular a altura do trapézio' });
    },
    function () { // T14 [陷阱] 已知面積、高、下底，反推上底
      var top = H.ri(4, 9), bot = top + H.ri(4, 8), h = H.ri(4, 8);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(2, 'A área de um trapézio é ' + area + ' cm² e a altura é ' + h + ' cm e base maior de ' + bot + ' cm. Quanto mede a sua base menor em cm?',
        top + ' cm', [Math.max(1, Math.round(area / h - bot)) + ' cm', (top + bot) + ' cm', (top + 2) + ' cm'],
        'Base menor + Base maior = ' + area + ' × 2 ÷ ' + h + ' = ' + (top + bot) + ' cm; Base menor = ' + (top + bot) + ' − ' + bot + ' = ' + top + ' cm。',
        { mode: 'fill', trap: 'Esquecer de subtrair a base maior ou de multiplicar por 2 ao calcular a base menor' });
    },
    function () { // T15 [陷阱] 靠牆圍梯形菜園（周界減高得上下底之和！）
      var fence = H.pick([36, 40, 44, 48]), h = H.pick([10, 12, 14]);
      var sumBases = fence - h;
      var area = (sumBases * h) / 2;
      return H.mkQ(2, 'O Sr. João usou ' + fence + ' m de cerca encostada a um muro para formar uma horta em forma de trapézio retângulo (o lado do muro não precisa de cerca, e o lado perpendicular ao muro é a altura com ' + h + ' m). Qual é a área da horta em metros quadrados?',
        area + ' m²', [((fence * h) / 2) + ' m²', (sumBases * h) + ' m²', ((fence - 2 * h) * h / 2) + ' m²'],
        'Base menor + Base maior = Comprimento total da cerca - Altura = ' + fence + ' − ' + h + ' = ' + sumBases + ' m; Área = ' + sumBases + ' × ' + h + ' ÷ 2 = ' + area + ' m²。',
        { mode: 'fill', trap: 'No trapézio encostado ao muro não é preciso saber cada base separadamente' });
    },
    function () { // T16 [陷阱] 梯形中剪去最大平行四邊形，求餘下三角形面積
      var top = H.ri(6, 10), bot = top + H.ri(4, 10), h = H.ri(5, 9);
      if (((bot - top) * h) % 2 !== 0) bot += 1;
      var triArea = ((bot - top) * h) / 2;
      return H.mkQ(2, 'De um trapézio com base menor de ' + top + ' cm, base inferior de ' + bot + ' cm e altura ' + h + ' cm, recorta-se o maior paralelogramo possível. Qual é a área da parte restante em cm²?',
        triArea + ' cm²', [(top * h) + ' cm²', (((top + bot) * h) / 2) + ' cm²', ((bot - top) * h) + ' cm²'],
        'Base do maior paralelogramo = base menor de ' + top + ' cm; resta um triângulo (base de ' + (bot - top) + ' cm e altura ' + h + ' cm); área = (' + bot + ' − ' + top + ') × ' + h + ' ÷ 2 = ' + triArea + ' cm²。',
        { mode: 'fill', trap: 'Recortar o maior paralelogramo de um trapézio deixa um triângulo' });
    },
    function () { // T17 [陷阱] 堆疊原木總數（借用梯形面積公式）
      var top = H.ri(4, 7), layers = H.ri(5, 8), bot = top + layers - 1;
      var tot = ((top + bot) * layers) / 2;
      return H.mkQ(2, 'Uma serraria empilhou toros de madeira em forma de trapézio: a camada de cima tem ' + top + ' toros, cada camada seguinte tem 1 toro a mais do que a anterior, a camada de baixo tem ' + bot + ' toros e há ' + layers + ' camadas no total. Quantos toros há nesta pilha?',
        tot + ' lados', [((top + bot) * layers) + ' lados', (((top + bot) * (layers - 1)) / 2) + ' lados', (tot + layers) + ' lados'],
        'Total de toros = (camada de cima + camada de baixo) × camadas ÷ 2 = (' + top + ' + ' + bot + ') × ' + layers + ' ÷ 2 = ' + tot + ' patas.',
        { mode: 'fill', trap: 'Erro comum ao contar camadas de toros: calcular só base menos topo' });
    },
    function () { // T18 [陷阱] 兩個正方形並排重疊（扣減重疊區）
      var s1 = H.ri(8, 12), s2 = H.ri(6, 9), ov = H.ri(10, 20);
      var ans = s1 * s1 + s2 * s2 - ov;
      return H.mkQ(2, 'Juntam-se lado a lado (sem sobreposição) dois quadrados com lado ' + s1 + ' cm e lado ' + s2 + ' cm sobrepõem-se parcialmente sobre uma mesa; a área da parte sobreposta é ' + ov + ' cm². Que área da mesa cobrem no total, em cm²?',
        ans + ' cm²', [(s1 * s1 + s2 * s2) + ' cm²', (s1 * s1 + s2 * s2 - 2 * ov) + ' cm²', (s1 * s1 + s2 * s2 + ov) + ' cm²'],
        'Área coberta = Soma das áreas dos dois quadrados - Área sobreposta (subtrair só 1 vez) = ' + (s1 * s1) + ' + ' + (s2 * s2) + ' − ' + ov + ' = ' + ans + ' cm²。',
        { mode: 'fill', trap: 'Subtrair a mais ou esquecer de subtrair a área sobreposta' });
    },
    function () { // T19 [高階] 凸字形 / 箭咀組合多邊形面積（列式應用題）
      var bodyL = H.ri(10, 16), bodyW = H.ri(4, 8);
      var headBase = bodyW + H.ri(4, 8), headH = H.ri(6, 10);
      if ((headBase * headH) % 2 !== 0) headH += 1;
      var ans = bodyL * bodyW + (headBase * headH) / 2;
      return H.mkQ(3, '(Problema com expressão) Uma seta indicadora é formada sem sobreposição por um corpo retangular (comprimento de ' + bodyL + ' cm de comprimento e ' + bodyW + ' cm) e uma ponta em triângulo isósceles (base de ' + headBase + ' cm e altura ' + headH + ' cm). Calcula a área total da seta:',
        ans + ' cm²', [(bodyL * bodyW + headBase * headH) + ' cm²', (bodyL * headBase) + ' cm²', (ans - bodyW) + ' cm²'],
        'Corpo retangular = ' + bodyL + ' × ' + bodyW + ' = ' + (bodyL * bodyW) + ' cm²; Ponta triangular = ' + headBase + ' × ' + headH + ' ÷ 2 = ' + ((headBase * headH) / 2) + ' cm²; Área total = ' + (bodyL * bodyW) + ' + ' + ((headBase * headH) / 2) + ' = ' + ans + ' cm².',
        { mode: 'word', trap: 'Esquecer de dividir por 2 a área do triângulo ao decompor um polígono' });
    },
    function () { // T20 [高階] 長方形內剪出梯形＋三角形留白（填補法）
      var L = H.ri(16, 22), W = H.ri(10, 14);
      var top = H.ri(6, 10), bot = L - 2;
      if (((top + bot) * W) % 2 !== 0) bot -= 1;
      var trapA = ((top + bot) * W) / 2;
      var leftA = L * W - trapA;
      return H.mkQ(3, '(Problema com expressão) De uma cartolina retangular com ' + L + ' cm de comprimento e ' + W + ' cm, recorta-se uma figura em forma de trapézio com base menor de ' + top + ' cm, base inferior de ' + bot + ' cm e altura ' + W + ' cm. Qual é a área total do papel que sobra em centímetros quadrados?',
        leftA + ' cm²', [trapA + ' cm²', (L * W - (top + bot) * W) + ' cm²', (leftA + 10) + ' cm²'],
        'Área do retângulo = ' + L + ' × ' + W + ' = ' + (L * W) + ' cm²; Área do trapézio = (' + top + ' + ' + bot + ') × ' + W + ' ÷ 2 = ' + trapA + ' cm²; restante = ' + (L * W) + ' − ' + trapA + ' = ' + leftA + ' cm².',
        { mode: 'word', trap: 'A pergunta pede o papel que sobra e não o trapézio recortado' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['pt'];
  B.P5 = B.P5 || {};

  // =========================================================================
  // 13. MATH-P5-13-VOL1：體積（一）：cm³、m³ 與分層點數（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-13-VOL1'] = [
    function () { // T01 1 立方厘米的定義
      return H.mkQ(1, 'Qual é o comprimento da aresta de um cubo cujo volume é exatamente 1 centímetro cúbico (1 cm³)?',
        '1 centímetro', ['1 m', '10 centímetros', '1 milímetro'],
        '1 cm × 1 cm × 1 cm = 1 cm³, logo a aresta mede 1 centímetro.', { mode: 'mc' });
    },
    function () { // T02 1 立方米的定義
      return H.mkQ(1, 'Qual é o volume de um contentor cúbico grande com 1 metro de aresta?',
        '1 metro cúbico (1 m³)', ['1 metro quadrado (1 m²)', '100 centímetros cúbicos (100 cm³)', '1000 centímetros cúbicos (1000 cm³)'],
        '1 m × 1 m × 1 m = 1 m³ (a unidade de volume é cúbica, não quadrada).', { mode: 'mc' });
    },
    function () { // T03 選擇合適的體積單位（物件估計）
      var pack = H.pick([
        ['O espaço de uma sala de aula', 'Metro cúbico (m³)', 'Centímetro cúbico (cm³)', 'Metro quadrado (m²)', 'centímetro (cm)'],
        ['O volume de uma borracha', 'Centímetro cúbico (cm³)', 'Metro cúbico (m³)', 'Centímetro quadrado (cm²)', 'Milímetro (mm)'],
        ['O volume de um autocarro de dois andares', 'Metro cúbico (m³)', 'Centímetro cúbico (cm³)', 'Metro quadrado (m²)', 'Quilómetro (km)'],
        ['O volume de uma caixa de bebida', 'Centímetro cúbico (cm³)', 'Metro cúbico (m³)', 'Centímetro quadrado (cm²)', 'metro (m)']
      ]);
      return H.mkQ(1, 'Para medir "' + pack[0] + ' », qual das seguintes unidades é a mais adequada?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Espaços grandes (sala de aula, autocarro, contentor) usam metro cúbico (m³); objetos pequenos (borracha, estojo, caixa de bebida) usam centímetro cúbico (cm³).', { mode: 'mc' });
    },
    function () { // T04 兩層積木分層點數
      var l1 = H.ri(6, 12), l2 = H.ri(2, l1 - 2), tot = l1 + l2;
      return H.mkQ(1, 'Constrói-se um sólido com cubinhos de 1 cm³: a camada de baixo tem ' + l1 + ' cubinhos e a camada de cima tem ' + l2 + ' cubinhos. Qual é o volume deste sólido em cm³?',
        tot + ' cm³', [(l1 * l2) + ' cm³', l1 + ' cm³', (tot + 2) + ' cm³'],
        'Somar por camadas: ' + l1 + ' + ' + l2 + ' = ' + tot + ' cubinhos = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T05 三層金字塔形積木點數
      var l1 = H.ri(8, 12), l2 = H.ri(4, 7), l3 = H.ri(1, 3), tot = l1 + l2 + l3;
      return H.mkQ(1, 'Um sólido de três camadas feito com cubos de 1 cm³ tem, de baixo para cima, ' + l1 + ' cubos, ' + l2 + ' cubos e ' + l3 + ' cubos. Qual é o volume total em cm³?',
        tot + ' cm³', [(l1 + l2) + ' cm³', (l1 * 3) + ' cm³', (tot - l3) + ' cm³'],
        'Volume total = ' + l1 + ' + ' + l2 + ' + ' + l3 + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T06 體積守恆（改變形狀不改體積）
      var n = H.ri(12, 24);
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' e ' + p[1] + ' usaram cada um ' + n + ' cubos de 1 cm³; ' + p[0] + ' construiu um paralelepípedo e ' + p[1] + ' construiu uma escada. Qual dos sólidos tem maior volume?',
        'Têm o mesmo volume, ambos com ' + n + ' cm³', [p[0] + ' tem maior volume', p[1] + ' tem maior volume', 'Não é possível comparar'],
        'Desde que o número de cubos de 1 cm³ seja igual e não haja sobreposição, qualquer que seja a disposição, o volume é sempre ' + n + ' cm³。', { mode: 'mc' });
    },
    function () { // T07 長方體行列層點數（每層排數 × 層數）
      var r = H.ri(3, 5), c = H.ri(2, 4), h = H.ri(2, 4);
      var tot = r * c * h;
      return H.mkQ(1, 'Constrói-se um paralelepípedo com cubos de 1 cm³: colocam-se ' + r + ' cubos por fila, em ' + c + ' filas por camada, empilhando ' + h + ' camadas. Qual é o volume em cm³?',
        tot + ' cm³', [(r * c) + ' cm³', (r + c + h) + ' cm³', (tot + r) + ' cm³'],
        'Cada camada tem ' + r + ' × ' + c + ' = ' + (r * c) + ' cubos, em ' + h + ' camadas = ' + (r * c) + ' × ' + h + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T08 2 cm 邊長小積木拼合（留意每粒不是 1 cm³！）
      var n = H.ri(4, 9);
      var ans = n * 8;
      return H.mkQ(1, 'Cada cubinho tem um volume de 8 cm³. Qual é o volume total, em cm³, de um sólido formado por ' + n + ' cubinhos destes?',
        ans + ' cm³', [n + ' cm³', (n * 2) + ' cm³', (n * 4) + ' cm³'],
        'Volume total = ' + n + ' × 8 = ' + ans + ' cm³。', { mode: 'fill' });
    },
    function () { // T09 補齊成大正方體還差多少粒（2×2×2 或 3×3×3）
      var side = H.pick([2, 3]);
      var full = side * side * side;
      var cur = H.ri(Math.floor(full / 2), full - 2);
      var need = full - cur;
      return H.mkQ(1, 'Tem agora ' + cur + ' cubinhos de 1 cm³. Quantos cubinhos é preciso juntar, no mínimo, para formar um cubo maciço com aresta de ' + side + ' cm?',
        need + ' pontos', [(side * side - cur > 0 ? side * side - cur : need + 3) + ' pontos', full + ' pontos', (need + 2) + ' pontos'],
        'Um cubo com aresta de ' + side + ' cm precisa de ' + side + ' × ' + side + ' × ' + side + ' = ' + full + ' cubos; faltam ' + full + ' − ' + cur + ' = ' + need + ' pontos.', { mode: 'fill' });
    },
    function () { // T10 比較兩物件體積大小（單位統一）
      var v1 = H.ri(18, 35), v2 = v1 + H.ri(5, 14);
      return H.mkQ(1, 'O sólido A é feito com ' + v1 + ' cubos de 1 cm³ e o sólido B é feito com ' + v2 + ' cubos de 1 cm³. Quantos cm³ tem o sólido B a mais do que o sólido A?',
        (v2 - v1) + ' cm³', [(v1 + v2) + ' cm³', v2 + ' cm³', (v2 - v1 + 2) + ' cm³'],
        'Diferença = ' + v2 + ' − ' + v1 + ' = ' + (v2 - v1) + ' cm³。', { mode: 'fill' });
    },
    function () { // T11 拆開正方體每層相等
      var layer = H.pick([4, 9, 16]), h = H.ri(2, 4);
      var tot = layer * h;
      return H.mkQ(1, 'Um prisma maciço tem ' + layer + ' cubos de 1 cm³ em cada camada e ' + h + ' camadas no total. Qual é o volume total em cm³?',
        tot + ' cm³', [(layer + h) + ' cm³', layer + ' cm³', (tot + layer) + ' cm³'],
        'Volume total = ' + layer + ' × ' + h + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T12 區分體積與面積概念
      return H.mkQ(1, 'Qual das seguintes opções descreve o «volume» de um objeto?',
        'O espaço que o livro ocupa', ['O tamanho da capa do livro', 'O comprimento total dos quatro lados da capa do livro', 'O peso do livro'],
        'O espaço ocupado por um objeto chama-se «volume»; o tamanho da superfície é a área e o comprimento do contorno é o perímetro.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 1 立方米 ＝ 1,000,000 立方厘米（百萬進率大陷阱！）
      var m3 = H.ri(2, 5);
      return H.mkQ(2, m3 + ' metros cúbicos (' + m3 + ' m³) equivalem a quantos centímetros cúbicos (cm³)? (Atenção: o fator de conversão não é 100!)',
        (m3 * 1000000).toLocaleString('en-US') + ' cm³',
        [(m3 * 100).toLocaleString('en-US') + ' cm³', (m3 * 1000).toLocaleString('en-US') + ' cm³', (m3 * 10000).toLocaleString('en-US') + ' cm³'],
        '1 m = 100 cm, logo 1 m³ = 100 × 100 × 100 = 1 000 000 cm³; ' + m3 + ' m³ = ' + (m3 * 1000000).toLocaleString('en-US') + ' cm³。',
        { mode: 'mc', trap: 'Confundir a conversão de m³ para cm³ com 100 ou 1000 vezes' });
    },
    function () { // T14 [陷阱] 隱藏底層積木分層點數
      var top = H.ri(2, 4), visibleBase = H.ri(3, 5);
      var base = visibleBase + top; // 頂層下方必有被遮擋的底層積木
      var tot = base + top;
      return H.mkQ(2, 'Um sólido maciço de duas camadas é feito de cubos de 1 cm³ (sem cubos suspensos): a camada de cima tem ' + top + ' cubos e, vistos de cima, há ' + visibleBase + ' cubos visíveis na camada de baixo não tapados pela de cima. Qual é o volume total deste sólido em cm³?',
        tot + ' cm³', [(visibleBase + top) + ' cm³', (visibleBase + 2 * top + 1) + ' cm³', (base) + ' cm³'],
        'Por baixo dos ' + top + ' cubos da camada de cima há obrigatoriamente ' + top + ' cubos escondidos na camada de baixo! Assim, a camada de baixo tem ' + visibleBase + ' + ' + top + ' = ' + base + ' cubos e o volume total = ' + base + ' + ' + top + ' = ' + tot + ' cm³。',
        { mode: 'fill', trap: 'Esquecer de contar os cubos escondidos na camada inferior' });
    },
    function () { // T15 [陷阱] 從大長方體挖空核心（空心框體積）
      var L = 4, W = 4, Hh = H.pick([2, 3]);
      var full = L * W * Hh;
      var hole = 2 * 2 * Hh;
      var ans = full - hole;
      return H.mkQ(2, 'De um bloco em paralelepípedo de 4×4× ' + Hh + ' (em cm), escava-se no meio, de cima a baixo, um furo quadrado de 2×2× ' + Hh + ' . Qual é o volume do bloco restante em cm³?',
        ans + ' cm³', [full + ' cm³', (full - 4) + ' cm³', (ans - 4) + ' cm³'],
        'Total = 4 × 4 × ' + Hh + ' = ' + full + ' cm³; Parte retirada = 2 × 2 × ' + Hh + ' = ' + hole + ' cm³; Restante = ' + full + ' − ' + hole + ' = ' + ans + ' cm³。',
        { mode: 'fill', trap: 'Esquecer de multiplicar pela altura ao retirar o furo' });
    },
    function () { // T16 [陷阱] 階梯形立體（3 級台階每級闊度相同）
      var w = H.ri(2, 4);
      var tot = (3 + 2 + 1) * w;
      return H.mkQ(2, 'Constrói-se uma escada maciça de 3 degraus com cubos de 1 cm³: cada degrau tem largura de ' + w + ' cubos; o 1.º degrau tem 1 cubo de altura, o 2.º tem 2 cubos e o 3.º tem 3 cubos. Qual é o volume total em cm³?',
        tot + ' cm³', [(3 * w) + ' cm³', (9 * w) + ' cm³', (tot + w) + ' cm³'],
        'Cada fatia lateral tem 1 + 2 + 3 = 6 cubos e há ' + w + ' fatias de largura, logo volume total = 6 × ' + w + ' = ' + tot + ' cm³。',
        { mode: 'fill', trap: 'Esquecer de contar os cubos internos de suporte dos degraus' });
    },
    function () { // T17 [陷阱] 單位比較（0.5 m³ vs 50,000 cm³）
      return H.mkQ(2, 'Compara «0.5 metros cúbicos» com «50 000 centímetros cúbicos». Qual dos volumes é maior?',
        '0.5 metros cúbicos é maior', ['50 000 centímetros cúbicos é maior', 'São ambos iguais', 'Não é possível comparar'],
        '0.5 m³ = 0.5 × 1 000 000 = 500 000 cm³, que é 10 vezes 50 000 cm³!',
        { mode: 'mc', trap: 'Pensar que 1 m³ = 100 000 cm³' });
    },
    function () { // T18 [陷阱] 每個小正方體邊長 2 cm（體積是 8 cm³ 而非 2 cm³）
      var cnt = H.ri(5, 11);
      var ans = cnt * 8;
      return H.mkQ(2, 'Usando ' + cnt + ' cubinhos «com 2 cm de aresta» formam um sólido. Qual é o volume total deste sólido em cm³? (Atenção ao volume de cada cubinho!)',
        ans + ' cm³', [(cnt * 2) + ' cm³', (cnt * 4) + ' cm³', (cnt * 6) + ' cm³'],
        'Volume de cada cubo com 2 cm de aresta = 2 × 2 × 2 = 8 cm³; Volume total = ' + cnt + ' × 8 = ' + ans + ' cm³。',
        { mode: 'fill', trap: 'Calcular o volume de um cubo de 2 cm de aresta como 2 ou 4 cm³' });
    },
    function () { // T19 [高階] 已知分層格網頂視高度圖求總體積（列式應用題）
      var a = H.ri(2, 4), b = H.ri(1, 3), c = H.ri(2, 3), d = H.ri(1, 2);
      var sum = a + b + c + d;
      var unitVol = H.pick([1, 8]);
      var side = unitVol === 1 ? 1 : 2;
      var ans = sum * unitVol;
      return H.mkQ(3, '(Problema com expressão) Usam-se cubos com ' + side + ' cm de aresta para empilhar numa base quadriculada de 2×2; nas quatro quadrículas empilharam-se ' + a + ' cubos, ' + b + ' cubos, ' + c + ' cubos e ' + d + ' cubos, respetivamente. Qual é o volume total do sólido em centímetros cúbicos?',
        ans + ' centímetros cúbicos', [sum + ' centímetros cúbicos', (sum * side) + ' centímetros cúbicos', (ans + unitVol) + ' centímetros cúbicos'],
        'Total de cubos = ' + a + ' + ' + b + ' + ' + c + ' + ' + d + ' = ' + sum + ' cubos; Volume de cada cubo = ' + side + ' × ' + side + ' × ' + side + ' = ' + unitVol + ' cm³; Volume total = ' + sum + ' × ' + unitVol + ' = ' + ans + ' centímetros cúbicos.',
        { mode: 'word', trap: 'Empilhamento em várias quadrículas multiplicado pelo volume unitário' });
    },
    function () { // T20 [高階] 補滿 3×3×3 正方體所需積木費用
      var have = H.ri(14, 21), need = 27 - have, price = H.pick([2.5, 3.5, 4.5]);
      var cost = H.rd(need * price, 1);
      return H.mkQ(3, '(Problema com expressão) O Lucas tem ' + have + ' cubinhos de madeira de 1 cm³ e quer comprar os que faltam para construir um cubo maciço de 3 cm × 3 cm × 3 cm. Se cada cubinho custa ' + price.toFixed(1) + ' euros, quanto terá de pagar no mínimo?',
        H.money(cost), [H.money(H.rd(27 * price, 1)), H.money(H.rd((9 - have > 0 ? 9 - have : need + 2) * price, 1)), H.money(H.rd(have * price, 1))],
        'O cubo grande precisa de 3 × 3 × 3 = 27 cubos; precisa de comprar 27 - ' + have + ' = ' + need + ' cubos; Custo = ' + need + ' × ' + price.toFixed(1) + ' = ' + H.fmt(cost, 1) + ' euros.',
        { mode: 'word', trap: 'Completar o cubo, calcular a diferença e multiplicar pelo preço unitário' });
    }
  ];

  // =========================================================================
  // 14. MATH-P5-14-VOL2：長方體與正方體的體積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-14-VOL2'] = [
    function () { // T01 長方體體積基本計算（附 SVG）
      var L = H.ri(6, 12), W = H.ri(3, 7), Hh = H.ri(4, 8), vol = L * W * Hh;
      return H.mkQ(1, 'Observa a figura e calcula o volume deste paralelepípedo:',
        vol + ' cm³', [(L * W) + ' cm³', ((L + W + Hh) * 4) + ' cm³', (2 * (L * W + W * Hh + L * Hh)) + ' cm³'],
        'Volume do paralelepípedo = comprimento × largura × altura = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + vol + ' cm³。',
        { mode: 'fill', svg: H.SVG5.cuboid(L, W, Hh, 'cm') });
    },
    function () { // T02 正方體體積基本計算（附 SVG）
      var s = H.ri(3, 9), vol = s * s * s;
      return H.mkQ(1, 'A aresta de uma caixa de presente cúbica mede ' + s + ' cm. Qual é o seu volume em cm³?',
        vol + ' cm³', [(s * s) + ' cm³', (s * s * 6) + ' cm³', (s * 12) + ' cm³'],
        'Volume do cubo = aresta × aresta × aresta = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' cm³ (não confundir com a área da superfície 6 × aresta² nem com aresta × 3!).',
        { mode: 'fill', svg: H.SVG5.cuboid(s, s, s, 'cm') });
    },
    function () { // T03 已知底面積與高求體積
      var baseA = H.ri(24, 65), Hh = H.ri(4, 9), vol = baseA * Hh;
      return H.mkQ(1, 'A área da base de um tanque paralelepipédico é ' + baseA + ' cm² e a altura é ' + Hh + ' cm. Qual é o seu volume em cm³?',
        vol + ' cm³', [(baseA + Hh) + ' cm³', (baseA * Hh * 2) + ' cm³', (vol + baseA) + ' cm³'],
        'Volume = área da base × altura = ' + baseA + ' × ' + Hh + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T04 已知體積、長、闊，反推高
      var L = H.ri(6, 10), W = H.ri(4, 7), Hh = H.ri(5, 9), vol = L * W * Hh;
      return H.mkQ(1, 'O volume de uma caixa de madeira paralelepipédica é ' + vol + ' cm³, o comprimento é ' + L + ' cm, a largura é ' + W + ' cm. Qual é a sua altura, em cm?',
        Hh + ' cm', [(vol / L) + ' cm', (Hh + 2) + ' cm', (vol - L * W) + ' cm'],
        'Altura = volume ÷ comprimento ÷ largura = ' + vol + ' ÷ (' + L + ' × ' + W + ') = ' + vol + ' ÷ ' + (L * W) + ' = ' + Hh + ' cm。', { mode: 'fill' });
    },
    function () { // T05 已知體積與底面積反推高
      var baseA = H.pick([25, 36, 40, 48, 50]), Hh = H.ri(6, 12), vol = baseA * Hh;
      return H.mkQ(1, 'O volume de um bloco paralelepipédico é ' + vol + ' cm³ e a área da base é ' + baseA + ' cm². Qual é a sua altura em cm?',
        Hh + ' cm', [(Hh * 2) + ' cm', (vol - baseA) + ' cm', (Hh + 3) + ' cm'],
        'Altura = volume ÷ área da base = ' + vol + ' ÷ ' + baseA + ' = ' + Hh + ' cm。', { mode: 'fill' });
    },
    function () { // T06 已知正方體體積反推邊長（常見立方數）
      var s = H.pick([3, 4, 5, 6, 7, 10]), vol = s * s * s;
      return H.mkQ(1, 'O volume de um cubo é ' + vol + ' cm³. Quanto mede a sua aresta em cm?',
        s + ' cm', [Math.round(vol / 3) + ' cm', (s * s) + ' cm', (s + 1) + ' cm'],
        'Como ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ', logo a aresta do cubo é ' + s + ' cm (não divida o volume por 3!).', { mode: 'fill' });
    },
    function () { // T07 長方體貨櫃體積（立方米）
      var L = H.ri(5, 10), W = H.ri(2, 4), Hh = H.ri(2, 4), vol = L * W * Hh;
      return H.mkQ(1, 'Um contentor paralelepipédico tem comprimento de ' + L + ' metros de comprimento e ' + W + ' metros, altura ' + Hh + ' metros. Qual é o seu volume em metros cúbicos?',
        vol + ' m³', [((L + W + Hh) * 4) + ' m³', (L * W) + ' m³', (vol + L) + ' m³'],
        'Volume = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + vol + ' m³。', { mode: 'fill' });
    },
    function () { // T08 小數邊長長方體體積
      var L = H.pick([4.5, 6.5, 8.5]), W = 4, Hh = H.pick([2.5, 3.5, 5]);
      var vol = H.rd(L * W * Hh, 1);
      return H.mkQ(1, 'Um paralelepípedo tem comprimento de ' + L + ' cm de comprimento e ' + W + ' cm e altura ' + Hh + ' cm. Calcule o seu volume:',
        H.fmt(vol, 1) + ' cm³', [H.fmt(L * W, 1) + ' cm³', H.fmt(vol * 2, 1) + ' cm³', H.fmt(vol + 10, 1) + ' cm³'],
        'Volume = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + H.fmt(L * W, 1) + ' × ' + Hh + ' = ' + H.fmt(vol, 1) + ' cm³。', { mode: 'fill' });
    },
    function () { // T09 已知正方體一面面積求體積
      var s = H.ri(4, 9), faceA = s * s, vol = s * s * s;
      return H.mkQ(1, 'A área de uma das faces de um cubo é ' + faceA + ' cm². Qual é o seu volume em cm³?',
        vol + ' cm³', [(faceA * 6) + ' cm³', (faceA * 4) + ' cm³', (s * 12) + ' cm³'],
        'Como ' + s + ' × ' + s + ' = ' + faceA + ', logo a aresta mede ' + s + ' cm; volume = ' + faceA + ' × ' + s + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T10 體積比較（長方體 vs 正方體）
      var s = 6, L = 8, W = 5, Hh = 5; // 216 vs 200
      var diff = s * s * s - L * W * Hh;
      return H.mkQ(1, 'O cubo A tem aresta de ' + s + ' cm e o paralelepípedo B tem comprimento de ' + L + ' cm de comprimento e ' + W + ' cm e altura ' + Hh + ' cm. Qual é a diferença entre os dois volumes em cm³?',
        diff + ' cm³', [(s * s * s) + ' cm³', (L * W * Hh) + ' cm³', (diff + 10) + ' cm³'],
        'A = 6 × 6 × 6 = 216 cm³; B = 8 × 5 × 5 = 200 cm³; diferença = 216 - 200 = ' + diff + ' cm³。', { mode: 'fill' });
    },
    function () { // T11 兩個相同長方體拼合總體積
      var L = H.ri(5, 9), W = H.ri(3, 6), Hh = H.ri(3, 5);
      var tot = 2 * L * W * Hh;
      return H.mkQ(1, 'Juntando 2 tijolos iguais com comprimento de ' + L + ' cm de comprimento e ' + W + ' cm e altura ' + Hh + ' cm, qual é o volume total em cm³?',
        tot + ' cm³', [(L * W * Hh) + ' cm³', (tot * 2) + ' cm³', (tot + L * W) + ' cm³'],
        'Volume de um bloco = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + (L * W * Hh) + ' cm³; os dois juntos têm ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T12 已知正方體底面周界求體積
      var s = H.ri(3, 8), perim = s * 4, vol = s * s * s;
      return H.mkQ(1, 'O perímetro da base de um cubo é ' + perim + ' cm. Qual é o seu volume em cm³?',
        vol + ' cm³', [(perim * perim * perim) + ' cm³', (s * s) + ' cm³', (vol + s) + ' cm³'],
        'Comprimento do lado = ' + perim + ' ÷ 4 = ' + s + ' cm; volume = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 裝正方體積木（逐邊取整，不可總體積相除！）
      var s = H.pick([2, 3]);
      var nx = H.ri(3, 4), ny = H.ri(2, 3), nz = H.ri(2, 3);
      var L = s * nx + 1, W = s * ny + 1, Hh = s * nz + 1;
      var exact = nx * ny * nz;
      var wrong = Math.floor((L * W * Hh) / (s * s * s));
      if (wrong === exact) wrong = exact + 3;
      return H.mkQ(2, 'O interior de uma caixa paralelepipédica tem comprimento de ' + L + ' cm de comprimento e ' + W + ' cm e altura ' + Hh + ' cm. No máximo, quantos cubinhos de aresta ' + s + ' cm cabem lá dentro? (Os cubinhos não podem ser cortados.)',
        exact + ' pontos', [wrong + ' pontos', (nx * ny) + ' pontos', (exact + nx) + ' pontos'],
        'Deve arredondar-se por defeito em cada dimensão: no comprimento cabem ' + nx + ' (sobra 1 cm), na largura cabem ' + ny + ' e na altura cabem ' + nz + ' ; no máximo cabem ' + nx + ' × ' + ny + ' × ' + nz + ' = ' + exact + ' cubinhos (não se pode dividir o volume total!).',
        { mode: 'fill', trap: 'Arredondar por defeito em cada lado ao encaixar cubinhos' });
    },
    function () { // T14 [陷阱] 正方體邊長倍增（體積變 8 倍或 27 倍）
      var k = H.pick([2, 3]);
      var mult = k * k * k;
      return H.mkQ(2, 'Se multiplicarmos a aresta de um cubo por ' + k + ' , quantas vezes maior ficará o seu volume?',
        mult + ' vezes', [k + ' vezes', (k * k) + ' vezes', (k * 6) + ' vezes'],
        'Novo volume = (' + k + 'a) × (' + k + 'a) × (' + k + 'a) = ' + mult + ' a³, ou seja, ' + mult + ' vezes a original!',
        { mode: 'mc', trap: 'Erro ao multiplicar o volume apenas por k quando a aresta aumenta k vezes' });
    },
    function () { // T15 [陷阱] 從長方體切出最大正方體，求餘下體積
      var s = H.ri(4, 7), L = s + H.ri(3, 6), W = s + H.ri(1, 3);
      var total = L * W * s, cube = s * s * s, rem = total - cube;
      return H.mkQ(2, 'De um bloco de madeira paralelepipédico com comprimento de ' + L + ' cm de comprimento e ' + W + ' cm e altura ' + s + ' cm, corta-se o maior cubo possível. Qual é o volume da madeira restante em cm³?',
        rem + ' cm³', [cube + ' cm³', total + ' cm³', (rem - s) + ' cm³'],
        'A aresta do maior cubo é limitada pelo lado mais curto de ' + s + ' cm; volume = ' + s + '³ = ' + cube + ' cm³; Restante = ' + total + ' − ' + cube + ' = ' + rem + ' cm³。',
        { mode: 'fill', trap: 'A aresta do maior cubo é igual ao lado mais curto' });
    },
    function () { // T16 [陷阱] 單位不統一（米與厘米混用求長方體體積）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([20, 30, 40]), H_cm = H.pick([10, 15, 20]);
      var vol = Math.round(L_m * 100) * W_cm * H_cm;
      return H.mkQ(2, 'Uma viga de madeira paralelepipédica tem comprimento de ' + L_m + ' metros de comprimento e ' + W_cm + ' cm de base e ' + H_cm + ' centímetros. Qual é o seu volume em centímetros cúbicos?',
        vol.toLocaleString('en-US') + ' cm³',
        [Math.round(L_m * W_cm * H_cm).toLocaleString('en-US') + ' cm³', (vol / 10).toLocaleString('en-US') + ' cm³', (vol * 10).toLocaleString('en-US') + ' cm³'],
        L_m + ' metros = ' + Math.round(L_m * 100) + ' centímetros; volume = ' + Math.round(L_m * 100) + ' × ' + W_cm + ' × ' + H_cm + ' = ' + vol.toLocaleString('en-US') + ' cm³。',
        { mode: 'mc', trap: 'Unidades das três dimensões do paralelepípedo não uniformizadas' });
    },
    function () { // T17 [陷阱] 長方體鐵塊熔鑄成另一長方體（體積守恆反推高）
      var L1 = 12, W1 = 8, H1 = 5; // 480
      var L2 = 10, W2 = 6; // 60 -> H2 = 8
      var scale = H.pick([1, 2]);
      var vol = (L1 * scale) * W1 * H1;
      var h2 = vol / ((L2 * scale) * W2);
      return H.mkQ(2, 'Uma massa de modelar paralelepipédica com comprimento de ' + (L1 * scale) + ' cm de comprimento e ' + W1 + ' cm e altura ' + H1 + ' cm é remodelada num novo paralelepípedo com comprimento de ' + (L2 * scale) + ' cm de comprimento e ' + W2 + ' cm. Qual é a altura do novo paralelepípedo em cm?',
        h2 + ' cm', [H1 + ' cm', (h2 + 2) + ' cm', (h2 * 2) + ' cm'],
        'O volume mantém-se = ' + (L1 * scale) + ' × ' + W1 + ' × ' + H1 + ' = ' + vol + ' cm³; nova altura = ' + vol + ' ÷ (' + (L2 * scale) + ' × ' + W2 + ') = ' + h2 + ' cm。',
        { mode: 'fill', trap: 'Conservação do volume para calcular a altura' });
    },
    function () { // T18 [陷阱] 無蓋厚木箱容量（高只減 1 倍厚度！）
      var t = 1;
      var L = H.ri(12, 18), W = H.ri(10, 14), Hh = H.ri(8, 12);
      var inL = L - 2 * t, inW = W - 2 * t, inH = Hh - t;
      var cap = inL * inW * inH;
      return H.mkQ(2, 'Uma caixa de madeira espessa «sem tampa» mede por fora ' + L + ' cm de comprimento e ' + W + ' cm e altura ' + Hh + ' cm, com tábuas de espessura de ' + t + ' cm. Qual é a capacidade interior desta caixa em cm³?',
        cap + ' cm³',
        [(inL * inW * (Hh - 2 * t)) + ' cm³', (L * W * Hh) + ' cm³', ((L - t) * (W - t) * (Hh - t)) + ' cm³'],
        'Comprimento interior = ' + L + ' − 2 = ' + inL + ' cm, largura interior = ' + W + ' − 2 = ' + inW + ' cm; por ser «sem tampa», a altura interior subtrai apenas 1 espessura do fundo: ' + Hh + ' − 1 = ' + inH + ' cm; capacidade = ' + inL + ' × ' + inW + ' × ' + inH + ' = ' + cap + ' cm³。',
        { mode: 'fill', trap: 'Caixa espessa sem tampa: a altura subtrai apenas 1 vez a espessura' });
    },
    function () { // T19 [高階] 組合 L 形立體體積（分割法 / 填補法，列式應用題）
      var bigL = H.ri(10, 14), bigW = H.ri(6, 8), bigH = H.ri(7, 10);
      var cutL = H.ri(4, 6), cutH = H.ri(3, 5);
      var ans = bigL * bigW * bigH - cutL * bigW * cutH;
      return H.mkQ(3, '(Problema de cálculo) Uma escultura maciça em forma de L pode ser vista como um paralelepípedo grande com comprimento de ' + bigL + ' cm de comprimento e ' + bigW + ' cm e altura ' + bigH + ' cm do qual se retirou, de um lado do topo, um paralelepípedo menor com comprimento de ' + cutL + ' cm de comprimento e ' + bigW + ' cm e altura ' + cutH + ' cm. Calcule o volume da escultura:',
        ans + ' centímetros cúbicos', [(bigL * bigW * bigH) + ' centímetros cúbicos', (bigL * bigW * bigH + cutL * bigW * cutH) + ' centímetros cúbicos', (ans - cutL * cutH) + ' centímetros cúbicos'],
        'Método de preenchimento: paralelepípedo grande - paralelepípedo retirado = ' + bigL + ' × ' + bigW + ' × ' + bigH + ' − ' + cutL + ' × ' + bigW + ' × ' + cutH + ' = ' + (bigL * bigW * bigH) + ' − ' + (cutL * bigW * cutH) + ' = ' + ans + ' centímetros cúbicos.',
        { mode: 'word', trap: 'Preenchimento e subtração em sólidos compostos' });
    },
    function () { // T20 [高階] 長方體切割增減高反推原體積
      var s = H.ri(5, 8), dh = H.ri(3, 5), dVol = s * s * dh;
      var origH = s + dh, origVol = s * s * origH;
      return H.mkQ(3, '(Problema de cálculo) Ao cortar ' + dh + ' cm da altura de um paralelepípedo de base quadrada, obtém-se um cubo com aresta de ' + s + ' cm. Qual era o volume original desse paralelepípedo em centímetros cúbicos?',
        origVol + ' centímetros cúbicos', [(s * s * s) + ' centímetros cúbicos', dVol + ' centímetros cúbicos', (origVol + s * s) + ' centímetros cúbicos'],
        'Os lados da base do paralelepípedo original medem ambos ' + s + ' cm; altura original = ' + s + ' + ' + dh + ' = ' + origH + ' cm; volume original = ' + s + ' × ' + s + ' × ' + origH + ' = ' + origVol + ' centímetros cúbicos.',
        { mode: 'word', trap: 'Recuperar primeiro a altura original para calcular o volume original' });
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
      return H.mkQ(1, 'Observe a planificação do cubo na figura. Depois de dobrada em cubo, qual é a face oposta à face « ' + letters[2] + ' »?',
        letters[4], [letters[0], letters[1], letters[3]],
        'Na mesma fila, duas faces separadas por um quadrado são opostas: « ' + letters[2] + ' » e « ' + letters[4] + ' » está separada por « ' + letters[3] + ' », pelo que são opostas.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T02 1-4-1 上下蓋找對面（SVG）
      var nums = H.shuffle(['1', '2', '3', '4', '5', '6']);
      var cells = [
        { r: 0, c: 0, t: nums[0] },
        { r: 1, c: 0, t: nums[1] }, { r: 1, c: 1, t: nums[2] }, { r: 1, c: 2, t: nums[3] }, { r: 1, c: 3, t: nums[4] },
        { r: 2, c: 2, t: nums[5] }
      ];
      return H.mkQ(1, 'Observe a planificação do cubo na figura. Depois de dobrada em cubo, qual é a face oposta à face « ' + nums[0] + ' »?',
        nums[5], [nums[1], nums[2], nums[4]],
        'Na planificação do tipo 1-4-1, as duas faces situadas na linha superior e na linha inferior (' + nums[0] + ' e ' + nums[5] + ') ficam sempre opostas (topo e fundo) após dobrar.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T03 正方體基本性質（面、棱、頂點）
      return H.mkQ(1, 'Quantas faces, quantas arestas e quantos vértices tem um cubo?',
        '6 faces, 12 arestas e 8 vértices',
        ['6 faces, 8 arestas e 12 vértices', '8 faces, 12 arestas e 6 vértices', '6 faces, 12 arestas e 6 vértices'],
        'Tanto o cubo como o paralelepípedo têm 6 faces, 12 arestas e 8 vértices.', { mode: 'mc' });
    },
    function () { // T04 長方體的面的形狀
      return H.mkQ(1, 'Sobre as 6 faces de um paralelepípedo, qual das seguintes afirmações é «verdadeira»?',
        'Pode ter no máximo 2 faces opostas quadradas e as restantes 4 faces retangulares',
        ['As 6 faces têm de ser todas retângulos diferentes', 'Só pode ter no máximo 1 face quadrada', 'Pode ter exatamente 4 faces quadradas e 2 faces retangulares'],
        'Um paralelepípedo pode ter todas as 6 faces retangulares, ou 2 faces opostas quadradas e 4 faces laterais retangulares iguais; se tiver 4 faces quadradas, torna-se obrigatoriamente um cubo (todas as 6 faces quadradas).', { mode: 'mc' });
    },
    function () { // T05 正方體棱長總和
      var s = H.ri(4, 15);
      return H.mkQ(1, 'Para dobrar um arame e formar a armação de um cubo com aresta de ' + s + ' centímetros, qual é o comprimento mínimo de arame necessário em centímetros?',
        (s * 12) + ' centímetros', [(s * 6) + ' centímetros', (s * 8) + ' centímetros', (s * 4) + ' centímetros'],
        'Um cubo tem 12 arestas iguais; comprimento total = ' + s + ' × 12 = ' + (s * 12) + ' centímetros.', { mode: 'fill' });
    },
    function () { // T06 長方體棱長總和
      var L = H.ri(7, 14), W = H.ri(4, 6), Hh = H.ri(3, 5);
      var tot = 4 * (L + W + Hh);
      return H.mkQ(1, 'Com palhinhas e plasticina constrói-se a armação de um paralelepípedo com comprimento de ' + L + ' cm de comprimento e ' + W + ' cm e altura ' + Hh + ' cm. Qual é o comprimento total de todas as arestas em cm?',
        tot + ' cm', [((L + W + Hh) * 2) + ' cm', (L + W + Hh) + ' cm', (L * W * Hh) + ' cm'],
        'O paralelepípedo tem 4 arestas para comprimento, largura e altura: total = (' + L + ' + ' + W + ' + ' + Hh + ') × 4 = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T07 2-3-1 型展開圖找對面（SVG）
      var ch = H.shuffle(['A', 'B', 'C', 'D', 'E', 'F']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] }, { r: 1, c: 3, t: ch[4] },
        { r: 2, c: 2, t: ch[5] }
      ];
      return H.mkQ(1, 'Observe a planificação do cubo do tipo 2-3-1 na figura. Depois de dobrada em cubo, qual é a face oposta à face « ' + ch[2] + ' »?',
        ch[4], [ch[0], ch[1], ch[3]],
        'Na fila horizontal do meio « ' + ch[2] + ', ' + ch[3] + ', ' + ch[4] + ' », as faces separadas por um quadrado « ' + ch[2] + ' » e « ' + ch[4] + ' » são opostas.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T08 2-2-2 階梯形展開圖找對面（SVG）
      var ch = H.shuffle(['Este', 'Sul', 'Oeste', 'Norte', 'Cima', 'Baixo']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] },
        { r: 2, c: 2, t: ch[4] }, { r: 2, c: 3, t: ch[5] }
      ];
      return H.mkQ(1, 'A figura mostra uma planificação em escada 2-2-2 de um cubo. Depois de dobrada em cubo, qual é a face oposta à face « ' + ch[0] + ' »?',
        ch[3], [ch[1], ch[2], ch[5]],
        'Na forma em escada, pela regra das extremidades em Z: « ' + ch[0] + ' » fica oposta a « ' + ch[3] + '", "' + ch[1] + ' » fica oposta a « ' + ch[4] + '", "' + ch[2] + ' » fica oposta a « ' + ch[5] + '"。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T09 正方體展開圖共有多少種（冷知識基礎）
      return H.mkQ(1, 'Sem contar rotações nem reflexões, quantas planificações diferentes tem um cubo no total?',
        '11 tipos', ['6 maneiras', '8 tipos', '12 tipos'],
        'O cubo tem 11 planificações: tipo 1-4-1 (6), tipo 2-3-1 (3), tipo 2-2-2 (1) e tipo 3-3 (1).', { mode: 'mc' });
    },
    function () { // T10 已知正方體棱長總和反推邊長
      var s = H.ri(4, 12), tot = s * 12;
      return H.mkQ(1, 'Um fio com ' + tot + ' cm de arame formam exatamente a armação de um cubo. Quanto mede a aresta desse cubo em cm?',
        s + ' cm', [(tot / 6) + ' cm', (tot / 4) + ' cm', (tot / 8) + ' cm'],
        'O cubo tem 12 arestas; aresta = ' + tot + ' ÷ 12 = ' + s + ' cm。', { mode: 'fill' });
    },
    function () { // T11 正方體與長方體的包含關係
      return H.mkQ(1, 'Sobre a relação entre o cubo e o paralelepípedo, qual das afirmações é «verdadeira»?',
        'O cubo é um caso especial de paralelepípedo', ['O paralelepípedo é um caso especial de cubo', 'O cubo tem mais arestas do que o paralelepípedo', 'O cubo tem menos vértices do que o paralelepípedo'],
        'O cubo cumpre todas as condições de um paralelepípedo (6 faces retangulares, faces opostas iguais) e tem comprimento = largura = altura, pelo que é um caso especial de paralelepípedo.', { mode: 'mc' });
    },
    function () { // T12 長方體組裝所需長短竹籤
      var L = H.ri(8, 12), W = H.ri(5, 7), Hh = H.ri(3, 4);
      return H.mkQ(1, 'Para construir com palitos um paralelepípedo com comprimento de ' + L + ' cm de comprimento e ' + W + ' cm e altura ' + Hh + ' cm, quantos palitos são necessários de cada um dos três comprimentos?',
        '4 de cada, 12 no total', ['2 de cada, 6 no total', '3 de cada, 9 no total', '6 de cada, 18 no total'],
        'O paralelepípedo tem 3 conjuntos de arestas paralelas (comprimento, largura e altura), com 4 arestas em cada conjunto, perfazendo 12 arestas.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 判別「田字格 / 一線超 4 格」無效假展開圖（SVG）
      var cells = [
        { r: 0, c: 0, t: '1' }, { r: 0, c: 1, t: '2' },
        { r: 1, c: 0, t: '3' }, { r: 1, c: 1, t: '4' }, { r: 1, c: 2, t: '5' }, { r: 1, c: 3, t: '6' }
      ];
      return H.mkQ(2, 'A figura é formada por 6 quadrados iguais. Pode ser dobrada para formar um cubo completo? Porquê?',
        'Não, porque forma uma grelha 2×2 que se sobrepõe ao dobrar',
        ['Sim, porque tem exatamente 6 quadrados', 'Não, porque falta uma face', 'Sim, após dobrar, o 1 e o 6 ficam opostos'],
        'Qualquer padrão com um «bloco 2×2», «forma em U» ou «5 quadrados em linha» terá faces sobrepostas ao dobrar e não pode formar um cubo!',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells), trap: 'Identificar planificações falsas (bloco 2×2)' });
    },
    function () { // T14 [陷阱] 骰子對面之和等於 7（附展開圖 SVG）
      var cells = [
        { r: 0, c: 1, t: '2' },
        { r: 1, c: 0, t: '1' }, { r: 1, c: 1, t: '3' }, { r: 1, c: 2, t: '?' }, { r: 1, c: 3, t: '4' },
        { r: 2, c: 1, t: '5' }
      ];
      return H.mkQ(2, 'Num dado padrão, a soma dos pontos de duas faces opostas é sempre 7. Observa a planificação na figura: que número deve ser escrito na face marcada com «?»?',
        '6', ['1', '4', '2'],
        '«?» e «1» estão separados por uma casa na horizontal, sendo faces opostas, logo «?» = 7 - 1 = 6.',
        { mode: 'fill', svg: H.SVG5.cubeNet(cells), trap: 'Raciocínio da soma 7 em faces opostas' });
    },
    function () { // T15 [陷阱] 無蓋正方體紙盒（只有 5 個面，附展開圖找底面）
      var ch = H.shuffle(['A', 'B', 'C', 'D', 'E']);
      var cells = [
        { r: 0, c: 1, t: ch[0] },
        { r: 1, c: 0, t: ch[1] }, { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] },
        { r: 2, c: 1, t: ch[4] }
      ];
      return H.mkQ(2, 'A figura mostra a planificação de uma caixa cúbica «sem tampa» (cruz de 5 quadrados). Após dobrar, qual face é a «base» (sem face oposta)?',
        ch[2], [ch[0], ch[1], ch[4]],
        ch[0] + ' oposta a ' + ch[4] + '，' + ch[1] + ' oposta a ' + ch[3] + ', a face central « ' + ch[2] + ' » não tem face oposta; é a base da caixa sem tampa!',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells), trap: 'Encontrar a base única num cubo sem tampa' });
    },
    function () { // T16 [陷阱] 已知長方體棱長總和、長、闊，反推高（忘先除 4！）
      var L = H.ri(9, 14), W = H.ri(5, 8), Hh = H.ri(4, 7);
      var tot = 4 * (L + W + Hh);
      return H.mkQ(2, 'Usando autocolantes retangulares com ' + tot + ' cm de arame formam exatamente a armação de um paralelepípedo. Sabendo que o comprimento é ' + L + ' cm de comprimento e ' + W + ' cm. Qual é a sua altura, em cm?',
        Hh + ' cm', [(tot - L - W) + ' cm', (Hh * 4) + ' cm', (Hh + 2) + ' cm'],
        'Um conjunto (comprimento + largura + altura) = ' + tot + ' ÷ 4 = ' + (L + W + Hh) + ' cm; altura = ' + (L + W + Hh) + ' − ' + L + ' − ' + W + ' = ' + Hh + ' cm (erro comum: esquecer de dividir por 4 primeiro!).',
        { mode: 'fill', trap: 'Esquecer de dividir por 4 ao calcular a altura a partir do total de arestas' });
    },
    function () { // T17 [陷阱] 長方體絲帶十字包裝打結長度
      var L = H.ri(14, 20), W = H.ri(10, 14), Hh = H.ri(6, 10), bow = H.pick([20, 25, 30]);
      var tot = 2 * L + 2 * W + 4 * Hh + bow;
      return H.mkQ(2, 'Temos uma caixa com comprimento de ' + L + ' cm de comprimento e ' + W + ' cm e altura ' + Hh + ' cm em forma de paralelepípedo para atar em cruz com fita (cruz no topo e na base), usando mais ' + bow + ' cm para o laço. Quantos cm de fita são necessários no total?',
        tot + ' cm', [(2 * (L + W + Hh) + bow) + ' cm', (4 * (L + W + Hh) + bow) + ' cm', (2 * L + 2 * W + 4 * Hh) + ' cm'],
        'A amarração em cruz passa por 2 comprimentos, 2 larguras e 4 alturas! Total = 2× ' + L + ' + 2×' + W + ' + 4×' + Hh + ' + ' + bow + ' = ' + tot + ' cm。',
        { mode: 'fill', trap: 'Fita em cruz na caixa passa 4 vezes pela altura' });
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
      return H.mkQ(2, 'Observa a planificação do cubo na figura. Após dobrar num cubo, qual face fica oposta a « ' + ch[0] + ' »?',
        ch[3], [ch[1], ch[2], ch[5]],
        'Emparelhar primeiro as faces opostas na vertical: ' + ch[2] + ' oposta a ' + ch[4] + '; abas superior e inferior: ' + ch[1] + ' oposta a ' + ch[5] + '; a restante ' + ch[0] + ' fica oposta a ' + ch[3] + '。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells2), trap: 'Encontrar faces opostas pela regra do Z' });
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
      return H.mkQ(3, '(Problema) Desmonta-se uma armação de arame em forma de paralelepípedo com comprimento de ' + pack[0] + ' cm de comprimento e ' + pack[1] + ' cm e altura ' + pack[2] + ' cm, e usa-se todo o arame para dobrar uma armação cúbica. Qual é o volume dessa armação cúbica em centímetros cúbicos?',
        vol + ' centímetros cúbicos', [(pack[0] * pack[1] * pack[2]) + ' centímetros cúbicos', (tot) + ' centímetros cúbicos', (s * s * 6) + ' centímetros cúbicos'],
        'Comprimento total do arame = (' + pack[0] + ' + ' + pack[1] + ' + ' + pack[2] + ') × 4 = ' + tot + ' cm; aresta do cubo = ' + tot + ' ÷ 12 = ' + s + ' cm; volume do cubo = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' centímetros cúbicos.',
        { mode: 'word', trap: 'Conservação do comprimento das arestas (não do volume) para calcular novo volume' });
    },
    function () { // T20 [高階] 6 張卡紙選配砌長方體（表面配對推理）
      var L = H.ri(8, 12), W = H.ri(5, 7), Hh = H.ri(3, 4);
      var surf = 2 * (L * W + W * Hh + L * Hh);
      return H.mkQ(3, '(Problema) Na aula de artes, quer-se fazer uma caixa com tampa em forma de paralelepípedo com comprimento de ' + L + ' cm de comprimento e ' + W + ' cm e altura ' + Hh + ' cm (sem contar as abas). Qual é a área mínima de cartolina necessária para recortar a planificação, em centímetros quadrados?',
        surf + ' cm²', [(L * W + W * Hh + L * Hh) + ' cm²', (L * W * Hh) + ' cm²', (surf - L * W) + ' cm²'],
        '6 faces iguais duas a duas: área = (' + L + ' × ' + W + ' + ' + W + ' × ' + Hh + ' + ' + L + ' × ' + Hh + ') × 2 = (' + (L * W) + ' + ' + (W * Hh) + ' + ' + (L * Hh) + ') × 2 = ' + surf + ' cm².',
        { mode: 'word', trap: 'Esquecer de multiplicar por 2 na área total da planificação do paralelepípedo' });
    }
  ];

  // =========================================================================
  // 16. MATH-P5-16-PRISMPYR：角柱與角錐的頂點、棱和面（20 種題型）
  // =========================================================================
  var PRISM_NAMES = { 3: 'triangular', 4: 'quadrangular', 5: 'pentagonal', 6: 'hexagonal', 7: 'heptagonal', 8: 'octogonal', 9: 'eneagonal', 10: 'decagonal' };

  B.P5['MATH-P5-16-PRISMPYR'] = [
    function () { // T01 n 角柱的頂點數（2n）
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Num sólido de base « ' + PRISM_NAMES[n] + ' » (prisma), quantos vértices há no total?',
        (2 * n) + ' maçãs', [(n + 1) + ' maçãs', (3 * n) + ' maçãs', (n + 2) + ' maçãs'],
        'Um prisma de n lados tem n vértices em cada base, totalizando 2n = 2 × ' + n + ' = ' + (2 * n) + ' vértices.', { mode: 'fill' });
    },
    function () { // T02 n 角柱的棱數（3n）
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Num sólido de base « ' + PRISM_NAMES[n] + ' » (prisma), quantas arestas há no total?',
        (3 * n) + ' lados', [(2 * n) + ' lados', (n + 2) + ' lados', (3 * n + 1) + ' lados'],
        'Um prisma de n lados tem n arestas na base superior, n na inferior e n laterais, totalizando 3n = 3 × ' + n + ' = ' + (3 * n) + ' arestas.', { mode: 'fill' });
    },
    function () { // T03 n 角柱的面數（n + 2）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Num sólido de base « ' + PRISM_NAMES[n] + ' » (prisma), quantas faces há no total?',
        (n + 2) + ' maçãs', [(n + 1) + ' maçãs', (2 * n) + ' maçãs', n + ' maçãs'],
        'Um prisma de n lados tem 2 bases + n faces laterais = ' + n + ' + 2 = ' + (n + 2) + ' faces.', { mode: 'fill' });
    },
    function () { // T04 n 角錐的頂點數（n + 1）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Num sólido de base « ' + PRISM_NAMES[n] + ' » (pirâmide), quantos vértices há no total?',
        (n + 1) + ' maçãs', [(2 * n) + ' maçãs', n + ' maçãs', (n + 2) + ' maçãs'],
        'Uma pirâmide de n lados tem n vértices na base + 1 vértice no topo = ' + n + ' + 1 = ' + (n + 1) + ' vértices.', { mode: 'fill' });
    },
    function () { // T05 n 角錐的棱數（2n）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Num sólido de base « ' + PRISM_NAMES[n] + ' » (pirâmide), quantas arestas há no total?',
        (2 * n) + ' lados', [(3 * n) + ' lados', (n + 1) + ' lados', (2 * n + 1) + ' lados'],
        'Uma pirâmide de n lados tem n arestas na base + n arestas laterais = 2 × ' + n + ' = ' + (2 * n) + ' arestas.', { mode: 'fill' });
    },
    function () { // T06 n 角錐的面數（n + 1）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Num sólido de base « ' + PRISM_NAMES[n] + ' » (pirâmide), quantas faces há no total?',
        (n + 1) + ' maçãs', [(n + 2) + ' maçãs', (2 * n) + ' maçãs', n + ' maçãs'],
        'Uma pirâmide de n lados tem 1 base + n faces laterais triangulares = ' + n + ' + 1 = ' + (n + 1) + ' faces.', { mode: 'fill' });
    },
    function () { // T07 角柱側面的形狀
      return H.mkQ(1, 'Qual é a forma de todas as «faces laterais» de um prisma reto?',
        'Retângulo (ou quadrado)', ['Triângulo', 'Trapézio', 'Círculo'],
        'Todas as faces laterais de um prisma reto são retângulos (ou quadrados em casos especiais), enquanto todas as faces laterais de uma pirâmide são triângulos.', { mode: 'mc' });
    },
    function () { // T08 角錐側面的形狀
      return H.mkQ(1, 'Qual é a forma de todas as «faces laterais» de uma pirâmide?',
        'Triângulo', ['retângulo', 'Paralelogramo', 'Pentágono'],
        'As faces laterais de uma pirâmide encontram-se todas num único vértice superior, por isso cada face lateral é sempre um triângulo.', { mode: 'mc' });
    },
    function () { // T09 由面數反推幾角柱
      var n = H.ri(4, 9);
      return H.mkQ(1, 'Um prisma tem no total ' + (n + 2) + ' faces. Que tipo de prisma é?',
        PRISM_NAMES[n] + ' (prisma)', [PRISM_NAMES[Math.min(10, n + 1)] + ' (prisma)', PRISM_NAMES[n - 1] + ' (prisma)', PRISM_NAMES[n] + ' (pirâmide)'],
        'Faces do prisma = n + 2, logo lados da base n = ' + (n + 2) + ' − 2 = ' + n + ', é um sólido de base ' + PRISM_NAMES[n] + ' (prisma).', { mode: 'mc' });
    },
    function () { // T10 由棱數反推幾角錐
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Uma pirâmide tem no total ' + (2 * n) + ' arestas. Que tipo de pirâmide é?',
        PRISM_NAMES[n] + ' (pirâmide)', [PRISM_NAMES[Math.min(10, n + 1)] + ' (pirâmide)', PRISM_NAMES[Math.max(3, n - 1)] + ' (pirâmide)', PRISM_NAMES[n] + ' (prisma)'],
        'Arestas da pirâmide = 2n, logo lados da base n = ' + (2 * n) + ' ÷ 2 = ' + n + ', é um sólido de base ' + PRISM_NAMES[n] + ' (pirâmide).', { mode: 'mc' });
    },
    function () { // T11 由總棱數反推幾角柱
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Um prisma tem no total ' + (3 * n) + ' arestas. Que polígono é a base deste prisma?',
        n + ' lados', [(n + 2) + ' lados', (n - 1) + ' lados', (2 * n) + ' lados'],
        'Arestas do prisma = 3n, lados da base = ' + (3 * n) + ' ÷ 3 = ' + n + ', ou seja, ' + n + ' lados.', { mode: 'mc' });
    },
    function () { // T12 由頂點數反推幾角柱
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Um prisma tem no total ' + (2 * n) + ' vértices. Quantas faces tem no total?',
        (n + 2) + ' maçãs', [(n + 1) + ' maçãs', (2 * n) + ' maçãs', (3 * n) + ' maçãs'],
        'Vértices = 2n → n = ' + n + '; faces = n + 2 = ' + (n + 2) + ' maçãs.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 唯一「所有面都是三角形」的立體（三角錐）
      return H.mkQ(2, 'Qual dos seguintes sólidos geométricos tem «todas as faces (incluindo a base)» triangulares?',
        'Pirâmide triangular', ['Prisma triangular', 'Pirâmide quadrangular', 'Prisma quadrangular'],
        'A pirâmide triangular tem a base e as 3 faces laterais todas triangulares (4 faces triangulares ao todo); a pirâmide quadrangular tem base quadrangular e o prisma triangular tem faces laterais retangulares.',
        { mode: 'mc', trap: 'Confundir a forma das faces do prisma triangular e da pirâmide triangular' });
    },
    function () { // T14 [陷阱] 歐拉公式／性質排除（角柱總棱數必是 3 的倍數）
      var bad = H.pick([13, 14, 16, 17, 19, 20]);
      return H.mkQ(2, 'Qual dos seguintes números «não pode» ser o total de arestas de nenhum prisma?',
        bad + ' lados', ['12 eixos', '15 arestas', '18 arestas'],
        'O total de arestas de qualquer prisma de n lados é 3n, sempre múltiplo de 3, mas ' + bad + ' não é divisível por 3!',
        { mode: 'mc', trap: 'O número de arestas de um prisma é sempre múltiplo de 3' });
    },
    function () { // T15 [陷阱] 角錐的頂點數 ＝ 面數（獨特規律！）
      var v = H.ri(5, 10);
      return H.mkQ(2, 'Um sólido geométrico tem ' + v + ' faces e ' + v + ' vértices (o número de faces é igual ao de vértices). Que sólido é este?',
        PRISM_NAMES[v - 1] + ' (pirâmide)', [PRISM_NAMES[v] + ' (pirâmide)', PRISM_NAMES[v - 2] + ' (prisma)', PRISM_NAMES[v - 1] + ' (prisma)'],
        'Apenas a pirâmide tem o mesmo número de faces (n+1) e vértices (n+1)! n = ' + v + ' − 1 = ' + (v - 1) + ', portanto é de base ' + PRISM_NAMES[v - 1] + ' (pirâmide).',
        { mode: 'mc', trap: 'Na pirâmide, faces = vértices (subtrair 1 para obter os lados da base)' });
    },
    function () { // T16 [陷阱] 用膠泥球（頂點）與竹籤（棱）做模型
      var n = H.ri(4, 7), isPrism = H.ri(0, 1) === 1;
      var balls = isPrism ? 2 * n : n + 1;
      var sticks = isPrism ? 3 * n : 2 * n;
      var name = PRISM_NAMES[n] + (isPrism ? '(prisma)' : '(pirâmide)');
      return H.mkQ(2, 'Na aula de trabalhos manuais, usam-se bolinhas de plasticina para os vértices e palitos para as arestas para construir uma armação de base « ' + name + ' ». Quantas bolinhas e palitos são necessários no total?',
        (balls + sticks) + ' unidades de', [sticks + ' unidades de', balls + ' unidades de', (balls + sticks + n) + ' unidades de'],
        name + ' São necessárias bolinhas de plasticina (vértices): ' + balls + ' + palitos (arestas): ' + sticks + ' = ' + (balls + sticks) + ' unidades.',
        { mode: 'fill', trap: 'Calcular o total conjunto de bolinhas de plasticina e palitos' });
    },
    function () { // T17 [陷阱] 角柱棱數比頂點數多多少（3n － 2n ＝ n）
      var n = H.ri(4, 9);
      return H.mkQ(2, 'Um prisma tem ' + n + ' arestas a mais do que vértices. Quantas faces tem este prisma no total?',
        (n + 2) + ' maçãs', [(n + 1) + ' maçãs', (2 * n) + ' maçãs', n + ' maçãs'],
        'Arestas - vértices do prisma = 3n - 2n = n, logo n = ' + n + '(' + PRISM_NAMES[n] + ' (prisma)), faces = ' + n + ' + 2 = ' + (n + 2) + ' frutas!',
        { mode: 'fill', trap: 'Calcular os lados da base pela diferença entre arestas e vértices e depois achar as faces' });
    },
    function () { // T18 [陷阱] 同底面的角柱與角錐棱數差
      var n = H.ri(4, 8);
      return H.mkQ(2, 'Quantos lados retos tem um ' + PRISM_NAMES[n] + ' (prisma) e uma de base ' + PRISM_NAMES[n] + ' (pirâmide): qual é a diferença no total de arestas?',
        n + ' lados', [(n + 1) + ' lados', (2 * n) + ' lados', (n - 1) + ' lados'],
        PRISM_NAMES[n] + ' (prisma) tem ' + (3 * n) + ' arestas, ' + PRISM_NAMES[n] + ' (pirâmide) tem ' + (2 * n) + ' arestas, diferença de ' + (3 * n) + ' − ' + (2 * n) + ' = ' + n + ' patas.',
        { mode: 'fill', trap: 'Confundir as fórmulas de arestas de prismas e pirâmides' });
    },
    function () { // T19 [高階] 已知頂點＋棱＋面總和反推立體（列式應用題）
      var n = H.ri(4, 7);
      // n 角柱：2n + 3n + (n+2) = 6n + 2
      var tot = 6 * n + 2;
      return H.mkQ(3, '(Problema) A soma dos vértices, arestas e faces de um prisma é ' + tot + '. Que prisma é este? Quantas arestas tem no total?',
        PRISM_NAMES[n] + ' (prisma), ' + (3 * n) + ' arestas',
        [PRISM_NAMES[n + 1] + ' (prisma), ' + (3 * (n + 1)) + ' arestas', PRISM_NAMES[n - 1] + ' (prisma), ' + (3 * (n - 1)) + ' arestas', PRISM_NAMES[n] + ' (pirâmide), ' + (2 * n) + ' arestas'],
        'Vértices + arestas + faces do prisma = 2n + 3n + (n + 2) = 6n + 2 = ' + tot + ' → 6n = ' + (tot - 2) + ' → n = ' + n + '(' + PRISM_NAMES[n] + ' (prisma)), arestas = 3 × ' + n + ' = ' + (3 * n) + ' patas.',
        { mode: 'word', trap: 'Usar 6n + 2 para identificar o prisma' });
    },
    function () { // T20 [高階] 把角柱與角錐底面完全貼合（歐拉複合體算面數與棱數）
      var n = H.ri(4, 7);
      // 貼合後：面數 = (n+2-1) + (n+1-1) = 2n+1，棱數 = 3n + 2n - n = 4n，頂點 = 2n + 1
      var faces = 2 * n + 1, edges = 4 * n;
      return H.mkQ(3, '(Problema) Cola-se exatamente a base de uma pirâmide de base ' + PRISM_NAMES[n] + ' sobre o topo de um prisma de igual base ' + PRISM_NAMES[n] + ', formando uma pequena torre. Quantas faces visíveis e quantas arestas tem esta torre no total?',
        faces + ' faces, ' + edges + ' arestas',
        [(2 * n + 3) + ' faces, ' + (5 * n) + ' arestas', (2 * n + 1) + ' faces, ' + (5 * n) + ' arestas', (2 * n + 2) + ' faces, ' + edges + ' arestas'],
        'Após colar, 2 faces coincidentes ficam ocultas: faces = (' + (n + 2) + ' + ' + (n + 1) + ') − 2 = ' + faces + ' ; as ' + n + ' arestas coincidentes da base contam apenas uma vez: arestas = ' + (3 * n) + ' + ' + (2 * n) + ' − ' + n + ' = ' + edges + ' patas.',
        { mode: 'word', trap: 'Ao unir sólidos, subtrair as faces ocultas e as arestas sobrepostas' });
    }
  ];

  // =========================================================================
  // 17. MATH-P5-17-BEARING：方向與位置（三）：八方向角度轉向（20 種題型）
  // =========================================================================
  var DIRS8 = ['Norte', 'Nordeste', 'Este', 'Sudeste', 'Sul', 'Sudoeste', 'Oeste', 'Noroeste'];
  function turnDir(idx, steps) {
    return ((idx + steps) % 8 + 8) % 8;
  }

  B.P5['MATH-P5-17-BEARING'] = [
    function () { // T01 順時針轉 90°（2 格，附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 2);
      return H.mkQ(1, name + ' Estava virado para « ' + DIRS8[start] + ' ». Depois de rodar 90° no sentido horário, para que direção está virado agora?',
        DIRS8[end], [DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 1)], DIRS8[turnDir(start, 4)]],
        'Nos 8 pontos cardeais, cada passo adjacente vale 45°; rodar 90° no sentido horário equivale a 2 passos: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T02 逆時針轉 90°（附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -2);
      return H.mkQ(1, name + ' Estava virado para « ' + DIRS8[start] + ' ». Depois de rodar 90° no sentido anti-horário, para que direção está virado agora?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -1)], DIRS8[turnDir(start, 4)]],
        'Rodar 90° no sentido anti-horário equivale a recuar 2 passos: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T03 順時針轉 45°（1 格）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 1);
      return H.mkQ(1, name + ' Estava virado para « ' + DIRS8[start] + ' ». Depois de rodar 45° no sentido horário, para que direção está virado agora?',
        DIRS8[end], [DIRS8[turnDir(start, -1)], DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 3)]],
        'Cada rotação de 45° equivale a 1 passo; a partir de ' + DIRS8[start] + ', rodar 1 passo no sentido horário dá ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T04 逆時針轉 45°
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -1);
      return H.mkQ(1, name + ' Estava virado para « ' + DIRS8[start] + ' ». Depois de rodar 45° no sentido anti-horário, para que direção está virado agora?',
        DIRS8[end], [DIRS8[turnDir(start, 1)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        'Rodar 45° no sentido anti-horário equivale a recuar 1 passo: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T05 順時針轉 135°（3 格，附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 3);
      return H.mkQ(1, name + ' Estava virado para « ' + DIRS8[start] + ' ». Depois de rodar 135° no sentido horário, para que direção está virado agora?',
        DIRS8[end], [DIRS8[turnDir(start, -3)], DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 4)]],
        '135° ÷ 45° = 3 passos; a partir de ' + DIRS8[start] + ', contando 3 passos no sentido horário chega-se a ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T06 逆時針轉 135°
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -3);
      return H.mkQ(1, name + ' Estava virado para « ' + DIRS8[start] + ' ». Depois de rodar 135° no sentido anti-horário, para que direção está virado agora?',
        DIRS8[end], [DIRS8[turnDir(start, 3)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        '135° equivale a 3 passos; a partir de ' + DIRS8[start] + ', contando 3 passos no sentido anti-horário chega-se a ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T07 向後轉 180°（相反方向）
      var start = H.ri(0, 7), end = turnDir(start, 4);
      return H.mkQ(1, 'A agulha da bússola apontava inicialmente para « ' + DIRS8[start] + ' », para que direção apontará depois de rodar 180° (meia volta)?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 3)]],
        'Rodar 180° equivale a rodar 4 divisões, apontando exatamente para o lado oposto: ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T08 相反方向速答（四偶方向）
      var start = H.pick([1, 3, 5, 7]), end = turnDir(start, 4);
      return H.mkQ(1, 'Qual é a direção diretamente oposta a « ' + DIRS8[start] + ' » — qual é a direção exatamente oposta?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 1)]],
        'Este opõe-se a Oeste e Sul a Norte, logo a direção oposta a ' + DIRS8[start] + ' é ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T09 轉多少個直角（1/4 圈、1/2 圈、3/4 圈）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 6); // 3 個直角 = 270° 順 = 90° 逆
      return H.mkQ(1, name + ' Está virado para « ' + DIRS8[start] + ' ». Depois de rodar 3 ângulos retos (270°) no sentido horário, para que direção está virado agora?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, 5)]],
        'Rodar 270° no sentido horário (6 divisões) equivale a rodar 90° no sentido anti-horário (2 divisões), ficando virado para ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T10 兩方向之間順時針夾角
      var start = H.ri(0, 7), steps = H.pick([1, 2, 3, 5]);
      var end = turnDir(start, steps), deg = steps * 45;
      return H.mkQ(1, 'Começando em « ' + DIRS8[start] + ' » no sentido horário até « ' + DIRS8[end] + ' », quantos graus rodou ao todo?',
        deg + '°', [(360 - deg) + '°', (deg + 45) + '°', (Math.max(45, deg - 45)) + '°'],
        'A partir de ' + DIRS8[start] + ' Contando no sentido horário até ' + DIRS8[end] + ' passa por ' + steps + ' casas: ' + steps + ' × 45° = ' + deg + '°。', { mode: 'mc' });
    },
    function () { // T11 向右轉 / 向左轉（生活指令對應 90°）
      var name = H.pick(H.NAMES), start = H.ri(0, 7), right = H.ri(0, 1) === 1;
      var end = turnDir(start, right ? 2 : -2);
      return H.mkQ(1, name + ' Está virado para « ' + DIRS8[start] + ' » e ouve a ordem «virar à ' + (right ? 'direita' : 'esquerda') + ' » (rodar 90°). Para que direção está virado agora?',
        DIRS8[end], [DIRS8[turnDir(start, right ? -2 : 2)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, right ? 1 : -1)]],
        'Virar à direita = rodar 90° no sentido horário; virar à esquerda = rodar 90° no sentido anti-horário, logo vira para ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T12 225° 順時針轉向
      var start = H.ri(0, 7), end = turnDir(start, 5);
      return H.mkQ(1, 'O robô estava inicialmente virado para « ' + DIRS8[start] + ' ». Depois de rodar 225° no sentido horário, para que direção está virado agora?',
        DIRS8[end], [DIRS8[turnDir(start, -5)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, 3)]],
        '225° ÷ 45° = 5 divisões; a partir de ' + DIRS8[start] + ' contando 5 divisões no sentido horário chega-se a ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 參考點對調：「A 在 B 的 X 方 → B 在 A 的哪一方？」
      var pl = H.pickTwo(H.PLACES), d = H.pick([1, 3, 5, 7]);
      var opp = turnDir(d, 4);
      return H.mkQ(2, 'No mapa, ' + pl[0] + ' Entre ' + pl[1] + ' fica a « ' + DIRS8[d] + ' ». Então, ' + pl[1] + ' Entre ' + pl[0] + ' fica em que direção?',
        DIRS8[opp], [DIRS8[d], DIRS8[turnDir(d, 2)], DIRS8[turnDir(d, -2)]],
        'Quando o ponto de observação muda de « ' + pl[1] + ' » para « ' + pl[0] + ' », a direção é exatamente a oposta: ' + DIRS8[d] + ' tem como oposto ' + DIRS8[opp] + '!',
        { mode: 'mc', trap: 'Ao trocar o ponto de referência, inverte-se a direção' });
    },
    function () { // T14 [陷阱] 已知轉向後的方向，倒推「原來」面向（逆向思考）
      var name = H.pick(H.NAMES), orig = H.ri(0, 7), steps = H.pick([2, 3, 5]);
      var end = turnDir(orig, steps), deg = steps * 45;
      return H.mkQ(2, name + ' rodou no sentido horário ' + deg + ' ° e agora está virado para « ' + DIRS8[end] + ' ». Para que direção estava virado inicialmente?',
        DIRS8[orig], [DIRS8[turnDir(end, steps)], DIRS8[turnDir(orig, 4)], DIRS8[turnDir(orig, 1)]],
        'Para encontrar a direção inicial, deve-se rodar no sentido inverso: a partir de ' + DIRS8[end] + ' rodar no sentido anti-horário ' + deg + '°(' + steps + ' divisões), voltando para ' + DIRS8[orig] + '。',
        { mode: 'mc', trap: 'Erro ao voltar atrás na mesma direção em vez de inverter o sentido' });
    },
    function () { // T15 [陷阱] 先順後逆兩步連續轉向
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var s1 = H.pick([3, 4, 5]), s2 = H.pick([1, 2]);
      var end = turnDir(start, s1 - s2);
      return H.mkQ(2, name + ' Estava virado para « ' + DIRS8[start] + ' », rodou primeiro no sentido horário ' + (s1 * 45) + ' ° e depois no sentido anti-horário ' + (s2 * 45) + ' °. Para que direção ficou virado no final?',
        DIRS8[end], [DIRS8[turnDir(start, s1 + s2)], DIRS8[turnDir(start, s2 - s1)], DIRS8[turnDir(start, s1)]],
        'Rotação líquida = sentido horário ' + (s1 * 45) + '° − ' + (s2 * 45) + ' ° = sentido horário ' + ((s1 - s2) * 45) + '°(' + (s1 - s2) + ' divisões), chegando a ' + DIRS8[end] + '。',
        { mode: 'mc', trap: 'Somou rotações opostas em vez de as subtrair' });
    },
    function () { // T16 [陷阱] 指南針北方向旋轉（非標準上北地圖！）
      var pack = H.pick([
        ['direita', 'Sul', 'Norte', 'Oeste', 'Este'],
        ['baixo', 'Oeste', 'Este', 'Sul', 'Norte']
      ]);
      // 若地圖「北方」指向右方（順轉 90°）：原本東(右)→下，南(下)→左，西(左)→上；問「下方」是哪一方？答案南方！
      // 若北方指向下方（轉 180°）：右方是西方！
      var qStem = pack[0] === 'direita'
        ? 'Num mapa especial com rosa dos ventos, o «Norte» aponta para a [direita] da folha. Que direção representa a parte de [baixo] da folha?'
        : 'Num mapa especial com rosa dos ventos, o «Norte» aponta para [baixo] da folha. Que direção representa a [direita] da folha?';
      return H.mkQ(2, qStem, pack[1], [pack[2], pack[3], pack[4]],
        'Seguindo a ordem horária «Norte → Este → Sul → Oeste»: se o Norte está à direita, então Este está em baixo, Sul à esquerda... Verifica com atenção!',
        { mode: 'mc', trap: 'Determinação de direções em mapa sem o Norte para cima' });
    },
    function () { // T17 [陷阱] 逆時針轉超過半圈（225° 或 270°）
      var start = H.ri(0, 7), steps = H.pick([5, 6]);
      var end = turnDir(start, -steps), deg = steps * 45;
      return H.mkQ(2, 'O cata-vento apontava inicialmente para « ' + DIRS8[start] + ' ». Depois de rodar no sentido anti-horário ' + deg + ' °, para que direção aponta?',
        DIRS8[end], [DIRS8[turnDir(start, steps)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        'rodar no sentido anti-horário ' + deg + '°(' + steps + ' divisões) = rodar no sentido horário ' + (360 - deg) + '°(' + (8 - steps) + ' divisões), apontando para ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45), trap: 'Rotação anti-horária de ângulo grande' });
    },
    function () { // T18 [陷阱] 問「最小」旋轉角度與方向
      var start = H.ri(0, 7), steps = H.pick([-1, -2, -3]);
      var end = turnDir(start, steps), deg = Math.abs(steps) * 45;
      return H.mkQ(2, 'Para ir de « ' + DIRS8[start] + ' » até « ' + DIRS8[end] + ' », qual é a rotação com o menor número de graus?',
        'rodar no sentido anti-horário ' + deg + '°', ['Rodar no sentido horário ' + deg + '°', 'Rodar no sentido horário ' + (360 - deg) + '°', 'rodar no sentido anti-horário ' + (360 - deg) + '°'],
        'A partir de ' + DIRS8[start] + ' No sentido anti-horário são apenas ' + Math.abs(steps) + ' divisões (' + deg + ' °), menos do que no sentido horário ' + (360 - deg) + ' °!',
        { mode: 'mc', trap: 'Escolher o menor ângulo em vez do maior no sentido horário' });
    },
    function () { // T19 [高階] 行程路線原路折返方向描述（列式／文字題）
      var pl = H.pickN(H.PLACES, 3);
      var d1 = H.pick([1, 2, 3]), d2 = H.pick([0, 4, 7]);
      var r2 = turnDir(d2, 4), r1 = turnDir(d1, 4);
      return H.mkQ(3, '(Problema) O Lucas parte de ' + pl[0] + ', vai primeiro para « ' + DIRS8[d1] + ' » até ' + pl[1] + ', e depois vai para « ' + DIRS8[d2] + ' » até ' + pl[2] + '. Se ele voltar pelo mesmo caminho de ' + pl[2] + ' para ' + pl[0] + ', em que direção deve ir primeiro até ' + pl[1] + ', e depois em que direção volta para ' + pl[0] + '?',
        'Primeiro para ' + DIRS8[r2] + ', depois para ' + DIRS8[r1],
        ['Primeiro para ' + DIRS8[r1] + ', depois para ' + DIRS8[r2], 'Primeiro para ' + DIRS8[d2] + ', depois para ' + DIRS8[d1], 'Primeiro para ' + DIRS8[d1] + ', depois para ' + DIRS8[d2]],
        'No caminho de volta, além de inverter cada direção, também é preciso inverter a ordem dos trajetos: ' + pl[2] + '→' + pl[1] + '(' + DIRS8[r2] + '), e depois ' + pl[1] + '→' + pl[0] + '(' + DIRS8[r1] + ')。',
        { mode: 'mc', trap: 'No regresso, as direções e a ordem dos passos invertem-se' });
    },
    function () { // T20 [高階] 九宮格網格多步座標方向定位
      var name = H.pick(H.NAMES);
      var pack = H.pick([
        ['andar 2 quadrículas para norte e depois 2 quadrículas para este', 'Nordeste', 'Noroeste', 'Sudeste', 'Sudoeste'],
        ['andar 3 quadrículas para sul e depois 3 quadrículas para oeste', 'Sudoeste', 'Sudeste', 'Noroeste', 'Nordeste'],
        ['andar 2 quadrículas para norte e depois 2 quadrículas para oeste', 'Noroeste', 'Nordeste', 'Sudoeste', 'Sudeste'],
        ['andar 2 quadrículas para sul e depois 2 quadrículas para este', 'Sudeste', 'Sudoeste', 'Nordeste', 'Noroeste']
      ]);
      return H.mkQ(3, '(Problema) Numa folha quadriculada, ' + name + ' parte do ponto inicial O, começa por ' + pack[0] + ' e chega ao ponto final P. Em que direção fica o ponto P em relação ao ponto O? (Indica a direção de O para P)',
        pack[1], [pack[2], pack[3], pack[4]],
        'O número de quadrículas para Norte/Sul e para Este/Oeste é igual, formando uma diagonal de 45°: o ponto P fica a ' + pack[1] + '。',
        { mode: 'mc', trap: 'Distinguir «direção de P em relação a O» de «direção de O em relação a P»' });
    }
  ];

  // 修正 T16 數學嚴謹性（重寫 T16 確保順時針 北→東→南→西 100% 精準無誤）
  B.P5['MATH-P5-17-BEARING'][15] = function () {
    var pack = H.pick([
      ['direita', 'baixo', 'Este', 'Sul', 'Oeste', 'Norte'],
      ['direita', 'esquerda', 'Sul', 'Este', 'Oeste', 'Norte'],
      ['baixo', 'direita', 'Oeste', 'Este', 'Sul', 'Norte'],
      ['esquerda', 'cima', 'Este', 'Oeste', 'Sul', 'Norte']
    ]);
    return H.mkQ(2, 'Num mapa rodado, a rosa dos ventos mostra o «Norte» a apontar para [' + pack[0] + '] da folha. Seguindo a ordem horária «Norte → Este → Sul → Oeste», que direção representa [' + pack[1] + '] da folha?',
      pack[2], [pack[3], pack[4], pack[5]],
      'Fazendo corresponder os pontos cardeais no sentido horário (Norte → Este → Sul → Oeste): quando o Norte aponta para ' + pack[0] + ', o lado ' + pack[1] + ' é obrigatoriamente ' + pack[2] + '!',
      { mode: 'mc', trap: 'Correspondência horária em mapa sem o Norte para cima' });
  };

  // =========================================================================
  // 18. MATH-P5-18-COMPBAR：複合棒形圖（20 種題型，全數附動態無劇透雙棒 SVG！）
  // =========================================================================
  function genCompData() {
    var cats = H.pickN(['Coro', 'Equipa de basquetebol', 'Clube de programação', 'Aula de desenho', 'Equipa de atletismo', 'Equipa de natação'], 3);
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
    var svg = H.SVG5.compBar(cats, 'Rapazes', v1, 'Raparigas', v2, 50, 10, 'Número de pessoas');
    return { cats: cats, v1: v1, v2: v2, svg: svg };
  }

  B.P5['MATH-P5-18-COMPBAR'] = [
    function () { // T01 讀取單項男生人數
      var d = genCompData(), idx = H.ri(0, 2);
      return H.mkQ(1, 'De acordo com o gráfico de barras duplas, em « ' + d.cats[idx] + ' », quantos rapazes participam?',
        d.v1[idx] + ' pessoas', [d.v2[idx] + ' pessoas', (d.v1[idx] + d.v2[idx]) + ' pessoas', (d.v1[idx] + 5) + ' pessoas'],
        'Pela legenda, a barra azul representa os rapazes; ' + d.cats[idx] + ' a altura da barra azul alinha-se com ' + d.v1[idx] + ' alunos.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T02 讀取單項女生人數
      var d = genCompData(), idx = H.ri(0, 2);
      return H.mkQ(1, 'De acordo com o gráfico de barras duplas, em « ' + d.cats[idx] + ' », quantas raparigas participam?',
        d.v2[idx] + ' pessoas', [d.v1[idx] + ' pessoas', (d.v1[idx] + d.v2[idx]) + ' pessoas', (d.v2[idx] + 5) + ' pessoas'],
        'Pela legenda, a barra vermelha representa as raparigas; ' + d.cats[idx] + ' a altura da barra vermelha alinha-se com ' + d.v2[idx] + ' alunos.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T03 單一興趣班男女合共人數
      var d = genCompData(), idx = H.ri(0, 2);
      var sum = d.v1[idx] + d.v2[idx];
      return H.mkQ(1, 'De acordo com o gráfico de barras duplas, em « ' + d.cats[idx] + ' », quantos rapazes e raparigas participam no total?',
        sum + ' pessoas', [Math.abs(d.v1[idx] - d.v2[idx]) + ' pessoas', d.v1[idx] + ' pessoas', (sum + 10) + ' pessoas'],
        d.cats[idx] + ' Total = ' + d.v1[idx] + ' + ' + d.v2[idx] + ' = ' + sum + ' alunos.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T04 單一興趣班男女相差人數
      var d = genCompData(), idx = H.ri(0, 2);
      var diff = Math.abs(d.v1[idx] - d.v2[idx]);
      return H.mkQ(1, 'De acordo com o gráfico de barras duplas, em « ' + d.cats[idx] + ' », qual é a diferença entre o número de rapazes e de raparigas?',
        diff + ' pessoas', [(d.v1[idx] + d.v2[idx]) + ' pessoas', (diff + 5) + ' pessoas', Math.max(d.v1[idx], d.v2[idx]) + ' pessoas'],
        'Diferença = ' + Math.max(d.v1[idx], d.v2[idx]) + ' − ' + Math.min(d.v1[idx], d.v2[idx]) + ' = ' + diff + ' alunos.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T05 三組男生合共總人數
      var d = genCompData();
      var s1 = d.v1[0] + d.v1[1] + d.v1[2], s2 = d.v2[0] + d.v2[1] + d.v2[2];
      return H.mkQ(1, 'De acordo com o gráfico, quantos [rapazes] há no total nos três clubes?',
        s1 + ' pessoas', [s2 + ' pessoas', (s1 + s2) + ' pessoas', (s1 + 10) + ' pessoas'],
        'Soma dos rapazes nos três grupos = ' + d.v1[0] + ' + ' + d.v1[1] + ' + ' + d.v1[2] + ' = ' + s1 + ' alunos.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T06 三組女生合共總人數
      var d = genCompData();
      var s1 = d.v1[0] + d.v1[1] + d.v1[2], s2 = d.v2[0] + d.v2[1] + d.v2[2];
      return H.mkQ(1, 'De acordo com o gráfico, quantas [raparigas] há no total nos três clubes?',
        s2 + ' pessoas', [s1 + ' pessoas', (s1 + s2) + ' pessoas', (s2 + 10) + ' pessoas'],
        'Soma das raparigas nos três grupos = ' + d.v2[0] + ' + ' + d.v2[1] + ' + ' + d.v2[2] + ' = ' + s2 + ' alunos.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T07 縱軸每一大格代表多少人
      var step = H.pick([10, 20, 50]);
      var cats = ['segunda-feira', 'terça-feira', 'quarta-feira'];
      var v1 = [step * 2, step * 3, step * 4], v2 = [step * 1, step * 4, step * 3];
      return H.mkQ(1, 'Observando o gráfico de barras duplas, quantos livros requisitados representa «1 divisão grande» no eixo vertical?',
        step + ' livros', [(step * 2) + ' livros', (step / 2) + ' livros', (step * 5) + ' livros'],
        'Observando o eixo vertical, a marca adjacente passa de 0 para ' + step + ', logo cada divisão grande representa ' + step + ' livros.',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Livros em chinês', v1, 'Livros em inglês', v2, step * 5, step, 'N.º de livros') });
    },
    function () { // T08 找出男生最多的組別
      var cats = H.pickN(H.CLUBS, 3);
      var vals = H.shuffle([20, 35, 45]);
      var v2 = [30, 25, 40];
      var bestIdx = vals.indexOf(45);
      return H.mkQ(1, 'De acordo com o gráfico, qual clube tem mais [rapazes]?',
        cats[bestIdx], [cats[(bestIdx + 1) % 3], cats[(bestIdx + 2) % 3], 'Os três têm o mesmo número'],
        'Comparando as três barras azuis, a mais alta é ' + cats[bestIdx] + ' (45 alunos).',
        { mode: 'mc', svg: H.SVG5.compBar(cats, 'Rapazes', vals, 'Raparigas', v2, 50, 10, 'Número de pessoas') });
    },
    function () { // T09 找出總人數最多的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [20, 40, 25], v2 = [25, 35, 30]; // sums: 45, 75, 55
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(1);
      return H.mkQ(1, 'De acordo com o gráfico, qual clube tem o maior [número total de alunos]?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'Os três têm o mesmo número'],
        c2[bestIdx] + ' No total há ' + a2[bestIdx] + ' + ' + b2[bestIdx] + ' = 75 alunos, o maior entre os três grupos.',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Rapazes', a2, 'Raparigas', b2, 50, 10, 'Número de pessoas') });
    },
    function () { // T10 兩組同性別比較（甲班男生比乙班男生多幾人）
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [45, 25, 35], v2 = [30, 40, 20];
      return H.mkQ(1, 'De acordo com o gráfico, quantos rapazes tem ' + cats[0] + ' a mais do que os rapazes de ' + cats[1] + '?',
        '20 alunos', ['15 pessoas', '10 alunos', '70 alunos'],
        cats[0] + ' (rapazes: 45) - ' + cats[1] + ' (rapazes: 25) = 20 alunos.',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Rapazes', v1, 'Raparigas', v2, 50, 10, 'Número de pessoas') });
    },
    function () { // T11 全部男女生總人數（6 支棒總和）
      var d = genCompData();
      var tot = d.v1[0] + d.v1[1] + d.v1[2] + d.v2[0] + d.v2[1] + d.v2[2];
      var s1 = d.v1[0] + d.v1[1] + d.v1[2];
      return H.mkQ(1, 'De acordo com o gráfico, quantas participações de rapazes e raparigas há [no total] nos três clubes?',
        tot + ' participações', [s1 + ' participações', (tot - s1) + ' participações', (tot + 10) + ' participações'],
        'Rapazes no total: ' + s1 + ' + raparigas no total: ' + (tot - s1) + ' = ' + tot + ' participações.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T12 複合棒形圖的用途概念
      return H.mkQ(1, 'Em estatística, qual é a principal vantagem de usar um «gráfico de barras duplas» (barras lado a lado) em comparação com um gráfico de barras simples?',
        'Permite comparar lado a lado a diferença entre dois conjuntos de dados relacionados na mesma categoria',
        ['Permite mostrar a tendência contínua da variação da temperatura ao longo de um dia', 'Permite mostrar com precisão o ângulo central de cada parte em relação ao total', 'Permite dispensar a escala no eixo vertical'],
        'O gráfico de barras duplas é ideal para comparar lado a lado dois conjuntos de dados (por exemplo, rapazes e raparigas, 1.º e 2.º semestre); para variações contínuas usa-se o gráfico de linhas e para proporções usa-se o gráfico circular.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 找出男女生人數「相差最多」的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [45, 30, 35], v2 = [20, 25, 45]; // diffs: 25, 5, 10
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(0);
      return H.mkQ(2, 'De acordo com o gráfico, qual clube tem a [maior diferença entre o número de rapazes e de raparigas]?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'A diferença é igual nos três grupos'],
        c2[bestIdx] + ' 45 rapazes e 20 raparigas, diferença de 25 alunos, a maior entre os três grupos (não olhar apenas para a barra mais alta!).',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Rapazes', a2, 'Raparigas', b2, 50, 10, 'Número de pessoas'), trap: 'Confusão entre a maior diferença e o maior total' });
    },
    function () { // T14 [陷阱] 找出男女生人數「最接近（相差最少）」的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [40, 35, 20], v2 = [15, 30, 45]; // diffs: 25, 5, 25
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(1);
      return H.mkQ(2, 'De acordo com o gráfico, em qual clube o número de rapazes e de raparigas é [mais próximo]?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'Não há diferença'],
        c2[bestIdx] + ' A diferença entre rapazes e raparigas é apenas 35 - 30 = 5 alunos; as duas barras têm alturas mais próximas.',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Rapazes', a2, 'Raparigas', b2, 50, 10, 'Número de pessoas'), trap: 'Mais próximo significa menor diferença de altura' });
    },
    function () { // T15 [陷阱] 全部男生總數比全部女生總數多幾人（動態數據）
      var grp = H.pick([['Turma 4A', 'Turma 4B', 'Turma 4C'], ['Turma 5A', 'Turma 5B', 'Turma 5C'], ['Grupo A', 'Grupo B', 'Grupo C']]);
      var v1 = [H.pick([25, 30, 35]), H.pick([30, 35, 40]), H.pick([30, 35, 45])];
      var v2 = [v1[0] - 5, v1[1] - H.pick([5, 10]), v1[2] - 5];
      var s1 = v1[0] + v1[1] + v1[2], s2 = v2[0] + v2[1] + v2[2], diff = s1 - s2;
      return H.mkQ(2, 'De acordo com o gráfico, quantos alunos a mais tem o [total de rapazes] em relação ao [total de raparigas] nos três grupos?',
        diff + ' pessoas', [(diff - 5) + ' pessoas', (diff + 10) + ' pessoas', (s1 + s2) + ' pessoas'],
        'Rapazes no total: ' + v1.join('+') + ' = ' + s1 + ' alunos; total de meninas: ' + v2.join('+') + ' = ' + s2 + ' alunos; mais ' + s1 + ' − ' + s2 + ' = ' + diff + ' alunos.',
        { mode: 'fill', svg: H.SVG5.compBar(grp, 'Rapazes', v1, 'Raparigas', v2, 50, 10, 'Número de pessoas'), trap: 'Erro ao subtrair apenas um grupo na comparação do total do gráfico' });
    },
    function () { // T16 [陷阱] 複合棒形圖結合分數（求甲佔總數幾分之幾，約至最簡）
      var set = H.pick([
        [['Maçã', 'Laranja', 'Pera'], [20, 30, 10], [30, 10, 20], 1, '1/3', ['1/4', '3/10', '5/12']],
        [['Maçã', 'Manga', 'Melancia'], [15, 25, 20], [15, 15, 10], 0, '3/10', ['1/4', '2/5', '1/3']],
        [['Uvas', 'Laranja', 'Morango'], [20, 10, 30], [20, 20, 20], 0, '1/3', ['1/4', '5/12', '1/6']]
      ]);
      var idx = set[3], sumItem = set[1][idx] + set[2][idx];
      var tot = set[1][0] + set[1][1] + set[1][2] + set[2][0] + set[2][1] + set[2][2];
      return H.mkQ(2, 'O gráfico ao lado é um gráfico de barras composto das vendas de manhã e à tarde de uma frutaria. As vendas totais do dia de « ' + set[0][idx] + ' » correspondem a que fração das vendas totais do dia das três frutas? (Simplifica até à fração irredutível)',
        set[4], set[5],
        'Dia inteiro ' + set[0][idx] + ' = ' + set[1][idx] + '+' + set[2][idx] + ' = ' + sumItem + ' unidades; total = ' + tot + ' unidades; fração: ' + sumItem + '/' + tot + ' = ' + set[4] + '。',
        { mode: 'fill', svg: H.SVG5.compBar(set[0], 'Manhã', set[1], 'Tarde', set[2], 40, 10, 'Quantidade'), trap: 'Esqueceu-se de somar a manhã e a tarde antes de simplificar' });
    },
    function () { // T17 [陷阱] 銷量金額計算（兩產品單價不同，動態月與單價）
      var cats = ['Janeiro', 'Fevereiro', 'Março'];
      var v1 = [H.pick([15, 20, 25]), H.pick([20, 25, 30]), H.pick([20, 25, 35])];
      var v2 = [H.pick([10, 15, 20]), H.pick([15, 20, 25]), H.pick([20, 30, 35])];
      var mIdx = H.ri(0, 2), p1 = H.pick([8, 10, 12]), p2 = H.pick([15, 20, 25]);
      var rev = v1[mIdx] * p1 + v2[mIdx] * p2;
      return H.mkQ(2, 'O gráfico ao lado mostra as vendas da papelaria de janeiro a março de cadernos ( ' + p1 + ' $ cada) e pastas ( ' + p2 + ' $ cada). ' + cats[mIdx] + ', quanto se recebeu no total pelos dois artigos?',
        rev + ' $', [((v1[mIdx] + v2[mIdx]) * p1) + ' $', ((v1[mIdx] + v2[mIdx]) * p2) + ' $', (rev + 50) + ' $'],
        cats[mIdx] + ' Cadernos: ' + v1[mIdx] + ' unid. × ' + p1 + ' $ = ' + (v1[mIdx] * p1) + ' $; pastas: ' + v2[mIdx] + ' unid. × ' + p2 + ' $ = ' + (v2[mIdx] * p2) + ' $; total: ' + rev + ' $ (atenção aos preços unitários diferentes!).',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Cadernos', v1, 'Pasta', v2, 40, 10, 'Quantidade'), trap: 'Os dois artigos têm preços unitários diferentes; não somar antes de multiplicar' });
    },
    function () { // T18 [陷阱] 女生人數比男生多的組別共有多少個
      var cats = H.pickN(['Clube de Matemática', 'Clube de Ciências', 'Clube de Artes', 'Clube de Música', 'Clube de Teatro'], 3);
      var a = H.pick([25, 30, 35]), b = H.pick([30, 35, 40]), c = H.pick([35, 40, 45]);
      var v1 = [a + 10, b - 10, c - 15], v2 = [a, b, c];
      var sumF = b + c;
      return H.mkQ(2, 'De acordo com o gráfico, em quantos clubes há [mais meninas do que meninos]? Quantas meninas há no total nesses clubes?',
        '2 clubes, total de ' + sumF + ' pessoas', ['1 clube, total de ' + c + ' pessoas', '2 clubes, total de ' + (a + b + c) + ' pessoas', '3 clubes, total de ' + (a + b + c) + ' pessoas'],
        'Os clubes com mais meninas do que meninos são ' + cats[1] + '(' + b + '＞' + v1[1] + ') e ' + cats[2] + '(' + c + '＞' + v1[2] + '), num total de 2 clubes; total de meninas: ' + b + ' + ' + c + ' = ' + sumF + ' alunos.',
        { mode: 'mc', svg: H.SVG5.compBar(cats, 'Rapazes', v1, 'Raparigas', v2, 50, 10, 'Número de pessoas'), trap: 'Somar apenas os clubes que cumprem a condição' });
    },
    function () { // T19 [高階] 複合棒形圖平均數與總和比較（列式應用題）
      var cats = ['1.º Trimestre', '2.º Trimestre', '3.º Trimestre'];
      var baseA = H.pick([20, 25, 30]), dAvg = H.pick([5, 10]);
      var v1 = [baseA - 5, baseA + 10, baseA - 5]; // avg = baseA
      var v2 = [baseA + dAvg - 5, baseA + dAvg, baseA + dAvg + 5]; // avg = baseA + dAvg
      var s1 = baseA * 3, s2 = (baseA + dAvg) * 3;
      return H.mkQ(3, '(Problema com expressão) O gráfico mostra as vendas de bicicletas das lojas A e B nos primeiros três trimestres. Quantas bicicletas, em média por trimestre, vendeu a loja B a mais do que a loja A?',
        dAvg + ' táxis', [(dAvg * 3) + ' táxis', (dAvg * 2) + ' táxis', (baseA + dAvg) + ' táxis'],
        'Total da loja A = ' + v1.join('+') + ' = ' + s1 + ' bicicletas, média de ' + baseA + ' bicicletas; total da loja B = ' + v2.join('+') + ' = ' + s2 + ' bicicletas, média de ' + (baseA + dAvg) + ' bicicletas; diferença = ' + dAvg + ' autocarros.',
        { mode: 'word', svg: H.SVG5.compBar(cats, 'Loja A', v1, 'Loja B', v2, 50, 10, 'Vendas (bicicletas)'), trap: 'Esqueceu-se de dividir pelos 3 trimestres e respondeu com a diferença total ' + (dAvg * 3) + ' táxis' });
    },
    function () { // T20 [高階] 目標差距反推（第四組需要多少人，列式應用題）
      var cats = ['P4', 'P5', 'P6'];
      var v1 = [H.pick([20, 25, 30]), H.pick([25, 30, 35]), H.pick([20, 25, 30])];
      var v2 = [H.pick([25, 30]), H.pick([35, 40]), H.pick([30, 35])];
      var s1 = v1[0] + v1[1] + v1[2], s2 = v2[0] + v2[1] + v2[2];
      var need = H.pick([25, 30, 35]), target = s1 + need;
      return H.mkQ(3, '(Problema com expressão) O gráfico mostra o número de meninos e meninas dos três anos superiores que participaram no dia do desporto. Incluindo o 3.º ano, a escola prevê um total de ' + target + ' meninos participantes. Quantos meninos do 3.º ano participaram? (Atenção para não somar as meninas!)',
        need + ' meninos', [Math.abs(target - s2) + ' meninos', (need + 10) + ' meninos', (need + 5) + ' meninos'],
        'Total de meninos dos anos superiores = ' + v1.join(' + ') + ' = ' + s1 + ' meninos; meninos do 3.º ano = ' + target + ' − ' + s1 + ' = ' + need + ' meninos.',
        { mode: 'word', svg: H.SVG5.compBar(cats, 'Rapazes', v1, 'Raparigas', v2, 50, 10, 'Número de pessoas'), trap: 'O gráfico contém dados distratores sobre as meninas' });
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
  B["P5"] = B["P5"] || {};
  var ADDON = {"MATH-P5-01-LARGENUM":[[1,"Escreve \"600 741 000\" por extenso: ______","seiscentos milhões, setecentos e quarenta e um mil",[],"Agrupa os algarismos de três em três a partir da direita: 600 | 741 | 000 -> seiscentos milhões, setecentos e quarenta e um mil (os zeros finais não se lêem). | Critério de correção: 0 pontos se alguma palavra de ordem de grandeza for omitida ou se forem acrescentados zeros finais indevidamente.","fill","Leitura de números com vários algarismos e vários zeros entre os milhões e os milhares",null],[1,"Escreve \"quatrocentos milhões, vinte e oito mil e trezentos\" em algarismos árabes: ______","400 028 300 (ou 400028300)",[],"Classe dos milhões: 400, classe dos milhares: 028, classe das unidades: 300, formando 400 028 300. | Critério de correção: 0 pontos se algum zero de posição for omitido.","fill","Conversão de números por extenso para algarismos árabes com zeros intercalados",null],[1,"Escreve \"vinte milhões, sessenta e sete mil e quatro\" em algarismos árabes: ______","20 067 004 (ou 20067004)",[],"Classe dos milhões: 20, classe dos milhares: 067, classe das unidades: 004, escrevendo-se 20 067 004. | Critério de correção: Atribuir pontuação pelo numeral correto.","fill","Zeros internos tanto na classe dos milhares como na das unidades",null],[1,"Qual dos seguintes números tem o algarismo 4 na ordem das dezenas de milhão e o algarismo 3 na ordem das dezenas de milhar?","45 039 000",["4 930 000","38 740 000","4 238 000"],"45 039 000 é um número de 8 algarismos com 4 nas dezenas de milhão, 5 nas unidades de milhão, 0 nas centenas de milhar e 3 nas dezenas de milhar; 4 930 000 e 4 238 000 têm apenas 7 algarismos (a ordem mais elevada é a das unidades de milhão). | Critério de correção: Atribuir pontuação pela escolha de 45 039 000.","mc","Dupla verificação do valor posicional nas dezenas de milhão e dezenas de milhar",null],[1,"(a) Arredonda 84 783 324 ao milhão mais próximo: ______; (b) Arredonda 217 763 à dezena de milhar mais próxima: ______.","(a) 85 000 000; (b) 220 000",[],"(a) O algarismo das centenas de milhar é 7 >= 5, pelo que se arredonda para cima para 85 000 000; (b) O algarismo das unidades de milhar é 7 >= 5, pelo que se arredonda para cima para 220 000. | Critério de correção: 1 ponto por cada espaço; não omitir os zeros finais.","fill","Arredondamento de números com vários algarismos à dezena de milhar e ao milhão mais próximos",null],[1,"Preenche os espaços de acordo com a sequência (todos têm de estar corretos para obter pontuação): 388 000 -> 389 000 -> ______ -> ______ -> 392 000","390 000, 391 000",[],"Soma-se 1000 de cada vez, passando pela ordem das dezenas de milhar de 389 000 para 390 000 e 391 000. | Critério de correção: Todas as respostas têm de estar corretas para obter pontuação.","fill","Contagem crescente de 1000 em 1000 através da mudança de dezena de milhar",null],[1,"Escreve o \"menor número ímpar de 7 algarismos\" por extenso: ______","um milhão e um",[],"O menor número de 7 algarismos é 1 000 000 (par); somando 1 obtém-se o menor número ímpar de 7 algarismos, 1 000 001, que se lê \"um milhão e um\". | Critério de correção: 0 pontos se responder \"um milhão\" (par).","fill","Escrita por extenso do menor número ímpar de 7 algarismos",null],[2,"Seleciona 7 cartões dos seguintes 8 cartões numéricos \"5, 8, 4, 7, 1, 3, 2, 9\" para formar o maior número ímpar de 7 algarismos: ______","9 875 431",[],"Para maximizar o número de 7 algarismos, coloca os maiores algarismos 9, 8, 7, 5, 4, 3 nas primeiras seis posições (descartando o algarismo par 2) e coloca o menor algarismo ímpar 1 na ordem das unidades, obtendo 9 875 431 (que é maior do que 9 875 423 obtido ao descartar 1!). | Critério de correção: Erro comum: descartar por hábito o menor algarismo 1 para obter 9 875 423 (esquecendo que descartar o 2 permite colocar o 3 nas dezenas), 0 pontos.","fill","Escolha de 7 de 8 cartões para formar o maior número ímpar de 7 algarismos",null],[2,"Qual é o menor número que deve ser somado a \"9 999 997\" para obter um número ímpar de 8 algarismos? ______","4",[],"O menor número de 8 algarismos é 10 000 000 (par), logo o menor número ímpar de 8 algarismos é 10 000 001; 10 000 001 - 9 999 997 = 4. | Critério de correção: É fácil não reparar em \"ímpar\" e responder 3 (dando o número par 10 000 000), 0 pontos!","fill","Armadilha dupla: mudança de ordem para um número \"ímpar\" de 8 algarismos",null],[2,"Observa atentamente o ábaco de 6 colunas (que mostra 235 904). Neste número, o valor representado pelo algarismo das dezenas de milhar é ______ vezes o valor representado pelo algarismo das unidades de milhar.","6",[],"O \"3\" na ordem das dezenas de milhar representa 30 000, e o \"5\" na ordem das unidades de milhar representa 5000; 30 000 ÷ 5000 = 6 vezes! | Critério de correção: Muitos alunos decoram que \"ordens adjacentes diferem 10 vezes\" e respondem erradamente 10, 0 pontos!","fill","Razão entre os valores do algarismo das dezenas de milhar e do das unidades de milhar (30000 ÷ 5000 = 6, não 10!)",{"kind":"abacus_6col","columns":["CM","DM","UM","C","D","U"],"beads":[2,3,5,9,0,4]}],[2,"A despesa da Empresa A no ano passado foi de $635 694. Quando arredondada ao \"milhar\" mais próximo, a Empresa A e a Empresa B tiveram exatamente a mesma despesa. Qual das seguintes opções pode ser a despesa real da Empresa B?","$636 423",["$635 204","$636 647","$634 780"],"Arredondar os $635 694 da Empresa A ao milhar mais próximo dá $636 000. Verificando cada opção: $635 204 -> $635 000, $636 647 -> $637 000, $636 423 -> $636 000, $634 780 -> $635 000. | Critério de correção: Atribuir pontuação pela escolha de $636 423.","mc","Dedução do valor real a partir de um valor arredondado idêntico ao milhar mais próximo",null],[3,"Ordena os quatro números seguintes do maior para o menor (escreve as letras; todas têm de estar corretas para obter pontuação):\nA. duzentos e quarenta milhões e nove   B. o menor número ímpar de 9 algarismos   C. 231 500 000   D. noventa e oito milhões","A > C > B > D",[],"Converte para algarismos árabes para comparar: A = 240 000 009, B = 100 000 001, C = 231 500 000, D = 98 000 000; portanto A > C > B > D. | Critério de correção: Todas têm de estar corretas; os alunos colocam muitas vezes noventa e oito milhões (8 algarismos) à frente do menor número ímpar de 9 algarismos.","fill","Ordenação mista de números por extenso, algarismos árabes e definições verbais (tudo ou nada)",null],[2,"Sabendo que um número inteiro positivo K tem exatamente 3 divisores, nomeadamente 1, 5 e K, então K = ______.","25",[],"Ter apenas um divisor (5) além de 1 e de si próprio significa que K = 5 × 5 = 25 (os seus 3 divisores são 1, 5 e 25). | Critério de correção: Atribuir pontuação pela resposta correta.","fill","Revisão de divisores: um número com exatamente 3 divisores tem de ser o quadrado de um número primo",null]],"MATH-P5-02-FRACADD":[[1,"3 7/9 + 5 1/4 + 1/2 = ? (Apresenta a tua resposta na forma irredutível)","9 19/36",[],"Encontra o denominador comum 36: 3 28/36 + 5 9/36 + 18/36 = 8 55/36 = 9 19/36. | Critério de correção: A resposta deve ser reduzida a um número misto na forma irredutível.","fill","Adição de números mistos com denominadores diferentes e simplificação",null],[1,"7 - 2 5/7 - 1/6 = ?","4 5/42",[],"Junta primeiro os dois subtrativos: 2 30/42 + 7/42 = 2 37/42; 7 - 2 37/42 = 6 42/42 - 2 37/42 = 4 5/42. | Critério de correção: Atribuir pontuação pela resposta correta.","fill","Subtração consecutiva de duas frações heterogéneas a um número inteiro",null],[1,"11 1/4 - 8 3/8 + 5 1/2 = ?","8 3/8",[],"Converte para denominador 8: 11 2/8 - 8 3/8 + 5 4/8 = (11 - 8 + 5) + (2 - 3 + 4)/8 = 8 3/8. | Critério de correção: Atribuir pontuação pela resposta correta.","fill","Adição e subtração mista de números mistos heterogéneos com reagrupamento",null],[1,"Entre 3 9/11, 2 1/2 e 2 3/8, a menor fração é ______.","2 3/8",[],"Compara primeiro as partes inteiras: 3 9/11 é o maior; depois compara 1/2 (= 4/8) e 3/8: 3/8 é menor, logo 2 3/8 é a menor. | Critério de correção: Atribuir pontuação pela resposta correta.","fill","Comparação do valor de três números mistos",null],[1,"O irmão mais velho participa numa maratona de 42 km. Ele corre 15 5/6 km até ao primeiro posto de abastecimento de água e depois corre mais 7 3/4 km até ao segundo posto de abastecimento. Quantos km faltam para terminar a corrida?","18 5/12 km",[],"Distância restante: 42 - 15 5/6 - 7 3/4 = 42 - (15 10/12 + 7 9/12) = 42 - 23 7/12 = 18 5/12 (km)\nResposta: Faltam 18 5/12 km para terminar a corrida. | Critério de correção: São obrigatórios a expressão completa, os passos, a resposta simplificada e a frase de conclusão.","word","Problema de cálculo da distância restante em km por subtração",null]],"MATH-P5-03-FRACMUL":[[1,"6 2/9 × 1 3/8 = ? (Apresenta a tua resposta na forma irredutível)","8 5/9",[],"Converte para frações impróprias: (56/9) × (11/8) = (7/9) × (11/1) = 77/9 = 8 5/9. | Critério de correção: Erro comum: multiplicar separadamente as partes inteiras e as partes fracionárias (escrevendo 6×1 + 2/9×3/8), 0 pontos!","fill","Multiplicação de números mistos convertendo para frações impróprias e simplificando cruzado",null],[1,"5/12 × (3 - 1 1/5) = ? (Apresenta a tua resposta na forma irredutível)","3/4",[],"Dentro dos parênteses: 3 - 1 1/5 = 1 4/5 = 9/5; 5/12 × 9/5 = 9/12 = 3/4. | Critério de correção: Descontar pontos se não for reduzida à forma irredutível (escrever 9/12).","fill","Cálculo dentro dos parênteses antes de multiplicar frações",null],[2,"Um romance é composto pelo Livro 1 e pelo Livro 2. O Livro 1 tem 240 páginas e o Livro 2 tem 1 1/15 vezes o número de páginas do Livro 1. Quantas páginas têm os dois livros \"no total\"?","496 páginas",[],"Total de páginas: 240 + 240 × 1 1/15 = 240 + 256 = 496 (páginas) (ou 240 × (1 + 1 1/15) = 496 páginas)\nResposta: Os dois livros têm 496 páginas no total. | Critério de correção: Calcular apenas o Livro 2 (256 páginas) e esquecer de somar o Livro 1 (240 páginas) resulta numa expressão horizontal errada e 0 pontos.","word","O Livro 2 tem 1 1/15 vezes o Livro 1; cálculo do total de páginas dos dois livros",null],[2,"Cada pacote de chá de limão tem 250 mL. Uma garrafa de chá de limão tem \"9/10 a mais\" de capacidade do que um pacote (isto é, mais 9/10 da capacidade de um pacote). Uma garrafa de chá de limão tem ______ mL.","475",[],"250 × (1 + 9/10) = 250 × (19/10) = 475 mL (ou 250 + 250 × 9/10 = 250 + 225 = 475 mL). | Critério de correção: Não calcular erradamente 250 + 9/10 = 250 9/10 mL (esquecendo-se de multiplicar pela base de 250 mL).","fill","\"9/10 a mais\" é uma proporção fracionária, não uma quantidade real em mL",null],[3,"Fazer um laço de fita requer 1 1/6 m de fita. A mãe tem 12 1/2 m de fita e quer fazer 10 laços.\n(a) Ela tem fita suficiente? (Sim / Não): ______;\n(b) Porquê? (Explica usando uma expressão): ______.","(a) Sim; (b) Fazer 10 laços requer apenas 1 1/6 × 10 = 11 2/3 m, o que é menos do que 12 1/2 m (sobrando 5/6 m)",[],"Fita necessária = (7/6) × 10 = 70/6 = 11 2/3 m; como 11 2/3 < 12 1/2, ela tem fita suficiente. | Critério de correção: A conclusão e a justificação matemática têm de concordar totalmente para obter a pontuação máxima.","fill","Questão aberta de justificação estilo HK: \"É suficiente? Porquê?\"",null],[1,"Um cachorrinho come 1/6 kg de ração por dia. Quantos kg de ração come numa semana? (Apresenta a tua resposta como número misto)","1 1/6 kg",[],"Há 7 dias numa semana.\nTotal de ração comida: 1/6 × 7 = 7/6 = 1 1/6 (kg)\nResposta: Come 1 1/6 kg de ração numa semana. | Critério de correção: Tem de ser expresso como o número misto 1 1/6 (não deixar como a fração imprópria 7/6).","word","Multiplicação de frações combinada com 1 semana (7 dias)",null],[1,"Um saco de arroz vermelho pesa 2 kg e um saco de arroz branco pesa 4 1/2 vezes o saco de arroz vermelho. A família do Sr. Chan comeu 1/6 de um saco de arroz branco na semana passada, o que significa que comeu ______ kg de arroz branco.","1 1/2 (ou 1.5)",[],"Um saco de arroz branco pesa 2 × 4 1/2 = 9 kg; quantidade comida = 9 × 1/6 = 9/6 = 1 1/2 kg. | Critério de correção: Descontar pontos se não for simplificada.","fill","Multiplicação de frações em dois passos (calcular o peso do arroz branco e depois multiplicar pela fração comida)",null]],"MATH-P5-04-FRACDIV":[[1,"9/10 ÷ 6 = ? (Apresenta a tua resposta na forma irredutível)","3/20",[],"9/10 × 1/6 = (3/10) × (1/2) = 3/20. | Critério de correção: Descontar pontos se não for reduzida à forma irredutível (escrever 9/60).","fill","Divisão de uma fração por um número inteiro usando o inverso e simplificação",null],[1,"24 ÷ 3 3/13 = ? (Apresenta a tua resposta na forma irredutível)","7 3/7",[],"3 3/13 = 42/13; 24 × (13/42) = (4 × 13) / 7 = 52/7 = 7 3/7. | Critério de correção: A resposta tem de ser um número misto na forma irredutível.","fill","Divisão de um número inteiro por um número misto através do inverso da fração imprópria",null],[1,"3/4 × 2 2/5 ÷ 6/7 = ? (Apresenta a tua resposta na forma irredutível)","2 1/10",[],"(3/4) × (12/5) × (7/6) = (3 × 12 × 7) / (4 × 5 × 6) = 21/10 = 2 1/10. | Critério de correção: Atribuir pontuação pela resposta simplificada correta.","fill","Multiplicação e divisão mistas de frações (inverter apenas o divisor)",null],[1,"12 ÷ 1 1/5 ÷ 2 2/3 = ? (Apresenta a tua resposta na forma irredutível)","3 3/4",[],"12 × (5/6) × (3/8) = 10 × (3/8) = 30/8 = 15/4 = 3 3/4. | Critério de correção: Os alunos esquecem-se muitas vezes de usar também o inverso do segundo divisor.","fill","Divisão consecutiva de frações multiplicando pelos inversos de todos os divisores",null],[1,"2 1/12 × 4/5 + 3 2/3 ÷ 2 4/9 = ? (Apresenta a tua resposta na forma irredutível)","3 1/6",[],"Parte esquerda: (25/12) × (4/5) = 5/3 = 1 2/3; parte direita: (11/3) × (9/22) = 3/2 = 1 1/2; soma = 1 4/6 + 1 3/6 = 3 1/6. | Critério de correção: A resposta deve ser um número misto na forma irredutível.","fill","Ordem das operações: multiplicação e divisão antes da adição com frações",null],[1,"Qual das seguintes expressões é a mais adequada para estimar o valor de \"5 7/10 ÷ 2 3/4\"?","6 ÷ 3",["5 ÷ 2","5 ÷ 3","6 ÷ 2"],"5 7/10 está próximo de 6 (7/10 > 1/2); 2 3/4 está próximo de 3 (3/4 > 1/2); logo 6 ÷ 3 é a estimativa mais adequada. | Critério de correção: Atribuir pontuação pela escolha de 6 ÷ 3.","mc","Estimativa da divisão de números mistos por arredondamento ao número inteiro mais próximo",null],[1,"Quantos \"5/7\" somados entre si dão uma soma de 8 4/7?","12",["4","8","10"],"8 4/7 = 60/7; (60/7) ÷ (5/7) = 60 ÷ 5 = 12. | Critério de correção: Atribuir pontuação pela escolha de 12.","mc","Adição repetida para divisão: quantos 5/7 somam 8 4/7",null],[1,"Uma caixa de morangos pesa 10 1/2 kg. Um lojista divide 1/2 da caixa igualmente em 3 porções. Quantos kg pesa cada porção? (Apresenta a tua resposta na forma irredutível)","1 3/4 kg",[],"Peso de cada porção: 10 1/2 × 1/2 ÷ 3 = (21/2) × (1/2) × (1/3) = 7/4 = 1 3/4 (kg)\nResposta: Cada porção pesa 1 3/4 kg. | Critério de correção: São obrigatórios a expressão completa, os passos, a forma irredutível e a frase de resposta.","word","Problema de partilha equitativa usando divisão de frações",null],[2,"Se 6/11 ÷ □ = 1/33, então □ = ______.","18",[],"Divisor = Dividendo ÷ Quociente = (6/11) ÷ (1/33) = (6/11) × 33 = 6 × 3 = 18. | Critério de correção: Erro comum: calcular (6/11) × (1/33), 0 pontos.","fill","Determinação do divisor desconhecido numa divisão de frações",null],[2,"Uma mercearia tem 3 caixas de aletria de arroz de igual peso, pesando 14 2/5 kg no total. Se cada pacote de aletria de arroz pesa 2/5 kg, quantos pacotes há numa \"caixa\"?","12 pacotes",[],"Pacotes numa caixa: 14 2/5 ÷ 3 ÷ 2/5 = (72/5) × (1/3) × (5/2) = 12 (pacotes)\nResposta: Há 12 pacotes numa caixa. | Critério de correção: Erro comum: esquecer-se de dividir por 3 e obter 36 pacotes para as 3 caixas (expressão errada, 0 pontos!).","word","Divisão em dois passos: do peso total de 3 caixas para pacotes numa \"caixa\"",null],[2,"Um empregado de mesa verte 3 4/5 L de molho de soja para garrafas com capacidade de 3/8 L cada. \"No máximo\", quantas garrafas podem ficar completamente cheias?","10 garrafas",["9 garrafas","11 garrafas","12 garrafas"],"(3 4/5) ÷ (3/8) = (19/5) × (8/3) = 152/15 = 10 2/15 (garrafas); o resto não chega para encher outra garrafa, pelo que no máximo podem ficar cheias 10 garrafas. | Critério de correção: Atribuir pontuação pela escolha de 10 garrafas.","mc","Arredondamento por defeito na divisão de frações (no máximo quantas garrafas podem ser enchidas)",null],[2,"A capacidade de um aquário é de 30 L e cada balde leva no máximo 8 1/2 L de água. Para encher o aquário vazio usando o balde, de \"pelo menos\" quantos baldes de água se precisa?","4 baldes",[],"30 ÷ 8 1/2 = 30 × (2/17) = 60/17 = 3 9/17 (baldes)\n3 baldes não chegam para encher o aquário, pelo que são necessários pelo menos 4 baldes.\nResposta: São necessários pelo menos 4 baldes de água. | Critério de correção: Escrever 3 9/17 baldes ou 3 baldes perde o ponto da resposta.","word","Arredondamento por excesso na divisão de frações (pelo menos quantos baldes são necessários)",null],[3,"A mãe verte 2 1/2 L de leite de soja para garrafas com capacidade de 4/5 L cada:\n(a) Podem encher-se no máximo ______ garrafas;\n(b) Depois de encher as garrafas, sobram ______ L de leite de soja;\n(c) Se a mãe quiser encher \"mais uma garrafa\", precisa de acrescentar pelo menos ______ L de leite de soja.","(a) 3; (b) 1/10; (c) 7/10",[],"(a) (5/2) ÷ (4/5) = 25/8 = 3 1/8 garrafas, logo podem encher-se no máximo 3 garrafas;\n(b) Leite de soja restante = 2 1/2 - 3 × (4/5) = 5/2 - 12/5 = 1/10 L (Nota: NÃO é 1/8 L! 1/8 significa \"1/8 de garrafa\");\n(c) Quantidade ainda necessária = 4/5 - 1/10 = 8/10 - 1/10 = 7/10 L. | Critério de correção: Em (b), o erro mais frequente em HK é escrever 1/8 L (confundir fração de garrafa com litros), 0 pontos!","fill","Problema clássico de exame: resto real em litros e quantidade necessária para encher mais uma garrafa",null],[3,"O Ming Hin passou 1 3/4 horas a fazer os trabalhos de casa. Se começou às `4:00 p.m.`, terminou às ______. (Apresenta a tua resposta no \"formato de 24 horas\")","17:45",[],"1 3/4 horas = 1 hora e 45 minutos; 4:00 p.m. = 16:00; 16:00 + 1 hora e 45 minutos = 17:45. | Critério de correção: Escrever 5:45 p.m. (sem ser formato de 24 horas) recebe 0 pontos; tratar 3/4 de hora como 34 min ou 75 min recebe 0 pontos.","fill","Conversão de horas fracionárias em minutos e de formato de 12 horas para 24 horas",null],[1,"Exprime cada quociente como uma fração na sua forma irredutível: (a) 4 ÷ 12 = ______; (b) 16 ÷ 14 = ______ (como número misto na forma irredutível).","(a) 1/3; (b) 1 1/7",[],"(a) 4/12 = 1/3; (b) 16/14 = 8/7 = 1 1/7. | Critério de correção: Descontar pontos se não for reduzida à forma irredutível.","fill","Expressão da divisão de dois números inteiros como fração na forma irredutível",null],[1,"A turma 5A tem 14 rapazes e 16 raparigas.\n(a) O número de raparigas é ______ vezes o número de rapazes (número misto na forma irredutível);\n(b) Os rapazes representam ______ de toda a turma (fração na forma irredutível).","(a) 1 1/7; (b) 7/15",[],"(a) 16 ÷ 14 = 1 1/7 vezes; (b) Toda a turma = 14 + 16 = 30 alunos, logo os rapazes representam 14/30 = 7/15. | Critério de correção: 1 ponto por cada espaço; descontar pontos se não for simplificada.","fill","Determinação da fração de toda a turma (somar primeiro o total de alunos e simplificar)",null],[2,"A mãe divide 2 5/8 kg de gomas igualmente em 7 partes. O irmão mais novo tira uma parte e come \"meia parte\". O irmão mais novo come ______ kg de gomas. (Na forma irredutível)","3/16",[],"Cada parte pesa: 2 5/8 ÷ 7 = (21/8) × (1/7) = 3/8 kg; meia parte = (3/8) × (1/2) = 3/16 kg. | Critério de correção: Esquecer-se de calcular \"meia parte\" (escrever 3/8) recebe 0 pontos.","fill","Divisão de frações em dois passos: dividir em 7 partes e depois calcular \"meia parte\"",null],[2,"O depósito de combustível do carro do pai tem 33 1/2 L de gasolina. Ir e voltar do escritório todos os dias gasta 3 3/10 L de gasolina. No máximo, quantas viagens de ida e volta ao escritório consegue suportar a gasolina do depósito? ______","10",[],"(33 1/2) ÷ (3 3/10) = (67/2) × (10/33) = 335/33 = 10 5/33 (viagens); a gasolina restante não chega para outra viagem de ida e volta, logo no máximo 10 vezes. | Critério de correção: Atribuir pontuação pela resposta correta.","fill","Arredondamento por defeito na divisão de frações para o número máximo de viagens de ida e volta",null]],"MATH-P5-07-DECMUL":[[1,"1.06 × 3.2 = ?","3.392",[],"106 × 32 = 3392; os dois números têm 2 + 1 = 3 casas decimais no total, dando 3.392. | Critério de correção: Atribuir pontuação pela resposta correta.","fill","Colocação da vírgula decimal ao multiplicar um número de 2 c.d. por um número de 1 c.d.",null],[1,"0.02 × 0.05 = ?","0.001",[],"2 × 5 = 10; os dois números têm 2 + 2 = 4 casas decimais no total, dando primeiro 0.0010 e depois retirando o 0 final para obter 0.001. | Critério de correção: É muito fácil escrever erradamente 0.01 ou 0.0001 (0 pontos).","fill","Multiplicação de decimais exigindo zeros iniciais e remoção do zero final",null],[1,"24.8 × 25 = ?","620",[],"Decompõe 24.8 em 6.2 × 4; 6.2 × (4 × 25) = 6.2 × 100 = 620. | Critério de correção: Retirar o .0 final e escrever o número inteiro 620.","fill","Cálculo inteligente: multiplicar um decimal por 25 fatorizando 4 para obter 100",null],[1,"8.3 × 0.14 = ? (Arredonda a tua resposta às décimas)","1.2",[],"8.3 × 0.14 = 1.162; arredondando às décimas, o algarismo das centésimas é 6 >= 5, pelo que se arredonda para cima para 1.2. | Critério de correção: Descontar pontos se não for arredondada (escrever 1.162).","fill","Arredondamento do produto de decimais às décimas",null],[1,"Qual das seguintes expressões é a mais adequada para estimar o valor de \"21.49 × 9.9\"?","21 × 10",["21 × 9","22 × 9","22 × 10"],"21.49 tem 4 nas décimas, pelo que arredonda para baixo para cerca de 21; 9.9 tem 9 nas décimas, pelo que arredonda para cima para cerca de 10; assim, 21 × 10 é a mais adequada. | Critério de correção: Atribuir pontuação pela escolha de 21 × 10.","mc","Estimativa de multiplicação decimal",null],[1,"A sala de trabalhos manuais tinha originalmente 5 rolos de fita, cada um com 4.83 m de comprimento. Depois de usar 13.45 m, quantos m de fita restam?","10.7 m",["1.7 m","17.7 m","24.15 m"],"4.83 × 5 - 13.45 = 24.15 - 13.45 = 10.7 m. | Critério de correção: Atribuir pontuação pela escolha de 10.7 m.","mc","Aplicação de multiplicação e subtração decimal",null],[2,"Uma loja de marisco seco embala lula desfiada em sacos de 0.6 kg cada. A lula desfiada custa $32.4 por kg. A mãe compra 7 sacos de lula desfiada. Quanto tem de pagar no total? (Arredonda a tua resposta às décimas)","$136.1",[],"Valor total a pagar: 32.4 × 0.6 × 7 = 19.44 × 7 = 136.08 (dólares) ≈ 136.1 (dólares)\nResposta: Tem de pagar cerca de $136.1 no total. | Critério de correção: Expressão horizontal correta; a resposta final tem de ser arredondada às décimas ($136.1).","word","Multiplicação decimal em cadeia para o preço total e arredondamento às décimas",null],[1,"1.25 × 9 = ?","11.25",[],"125 × 9 = 1125, colocando duas casas decimais obtém-se 11.25 (ou 1.25 × 8 + 1.25 = 10 + 1.25 = 11.25). | Critério de correção: Atribuir pontuação pela resposta correta.","fill","Multiplicação de um número com 2 casas decimais por um número inteiro de 1 algarismo",null]],"MATH-P5-06-DECSHIFT":[[1,"Qual das seguintes expressões tem o mesmo valor que \"0.54 × 5.3\"?","5.4 × 0.53",["5.4 × 5.3","54 × 5.3","54 × 0.0053"],"0.54 × 5.3 tem 2 + 1 = 3 casas decimais no total; 5.4 × 0.53 também tem 1 + 2 = 3 casas decimais com os mesmos algarismos significativos, pelo que o produto não se altera. | Critério de correção: Atribuir pontuação pela escolha de 5.4 × 0.53.","mc","Invariância do produto sob deslocamentos complementares da vírgula decimal",null]],"MATH-P5-05-DEC3":[[1,"Qual dos seguintes números é o menor?","8.523",["8.53","9","8.8"],"Compara unidades, décimas e depois centésimas por ordem: 8.523 < 8.53 < 8.8 < 9. | Critério de correção: Atribuir pontuação pela escolha de 8.523.","mc","Comparação de decimais (ter mais algarismos decimais não significa ser maior)",null],[2,"O peso do irmão mais velho é 59.5997 kg. Qual é o resultado ao arredondar o seu peso à \"centésima\" mais próxima?","59.60 kg",["59 kg","59.59 kg","59.6 kg"],"Arredondando às centésimas, o algarismo das milésimas 9 arredonda para cima; 9 + 1 = 10 nas centésimas transporta 1 para as décimas perfazendo 6, e o \"0 nas centésimas tem de ser mantido\" para mostrar a precisão, escrevendo-se 59.60 kg! | Critério de correção: Escolher 59.6 kg é uma armadilha escolar clássica de HK (nunca retirar o 0 final na casa arredondada)!","mc","Arredondamento às centésimas: regra obrigatória de manter o 0 final!",null],[2,"No número \"42.573\", a diferença entre os valores representados pelo algarismo \"5\" e pelo algarismo \"3\" é ______.","0.497",[],"\"5\" nas décimas representa 0.5 e \"3\" nas milésimas representa 0.003; diferença = 0.500 - 0.003 = 0.497. | Critério de correção: Atribuir pontuação pela resposta correta; os alunos calculam muitas vezes erradamente 0.5 - 0.3 = 0.2 ou 5 - 3 = 2.","fill","Diferença entre dois valores posicionais num decimal (acrescentar zeros para subtrair)",null],[2,"A capacidade de um balde é 2.3 L e já contém 1.25 L de água. Verte-se água de uma garrafa de 1.8 L para o balde até o balde ficar completamente cheio. Quantos L de água sobram na garrafa?","0.75 L",[],"Água necessária para encher o balde: 2.3 - 1.25 = 1.05 (L)\nÁgua que sobra na garrafa: 1.8 - (2.3 - 1.25) = 1.8 - 1.05 = 0.75 (L)\nResposta: Sobram 0.75 L de água na garrafa. | Critério de correção: Usar parênteses 1.8 - (2.3 - 1.25) ou mostrar claramente os dois passos.","word","Cálculo da água restante numa garrafa depois de encher um balde parcialmente cheio",null],[3,"A irmã mais velha usa os cartões numéricos \"6, 8, 4, 2\" e uma vírgula decimal para formar o \"maior número com 2 casas decimais\", enquanto o irmão mais novo usa os mesmos quatro cartões para formar o \"menor número com 2 casas decimais\". A diferença entre os dois números é ______.","61.56",[],"O maior número com 2 casas decimais é 86.42 e o menor número com 2 casas decimais é 24.86; diferença = 86.42 - 24.86 = 61.56. | Critério de correção: Verificar cuidadosamente os empréstimos tanto nas centésimas como nas décimas durante a subtração decimal.","fill","Diferença entre o maior e o menor número com 2 casas decimais formados com 4 cartões",null],[1,"50 - 1.49 = ?","48.51",[],"50.00 - 1.49 = 48.51. | Critério de correção: Atribuir pontuação pela resposta correta.","fill","Subtração de um número com 2 casas decimais a um número inteiro com empréstimo",null]],"MATH-P5-10-PARAAREA":[[2,"Calcula a área do paralelogramo. A sua área é ______ cm².","126",[],"Área do paralelogramo = base × altura correspondente = 14 × 9 = 126 cm² (o lado oblíquo de 11 cm não é a altura; é um distrator!). | Critério de correção: Multiplicar pelo lado oblíquo 14 × 11 = 154 recebe 0 pontos.","fill","Área do paralelogramo com lado oblíquo como distrator redundante",{"kind":"parallelogram_area","baseCm":14,"heightCm":9,"slantCm":11}],[1,"Um paralelogramo tem uma área de 702 m², uma altura de 26 m e um lado oblíquo de 30 m. O comprimento da sua base correspondente é ______ m.","27",[],"Base = Área ÷ Altura = 702 ÷ 26 = 27 m (o lado oblíquo de 30 m é um distrator). | Critério de correção: Descontar pontos por unidade em falta ou errada.","fill","Determinação da base de um paralelogramo dada a área e a altura (com distrator de lado oblíquo)",{"kind":"parallelogram_find_base","areaM2":702,"heightM":26,"slantM":30}],[1,"Um paralelogramo tem uma base de 20 cm, um lado oblíquo de 25 cm e uma área de 440 cm². Qual é a sua altura em cm?","22 cm",["20 cm","25 cm","44 cm"],"Altura = Área ÷ Base = 440 ÷ 20 = 22 cm. | Critério de correção: Atribuir pontuação pela escolha de 22 cm.","mc","Determinação da altura de um paralelogramo dada a área e a base",{"kind":"parallelogram_find_h","areaCm2":440,"baseCm":20,"slantCm":25}],[2,"Dois lados adjacentes de um paralelogramo medem 15 cm e 10 cm de comprimento, respetivamente. Sabendo que a altura correspondente ao lado de 15 cm é 8 cm, a altura correspondente ao lado de 10 cm é ______ cm.","12",[],"Calcula primeiro a área do paralelogramo = 15 × 8 = 120 cm²; depois divide a mesma área pela outra base de 10 cm: altura correspondente = 120 ÷ 10 = 12 cm. | Critério de correção: Atribuir pontuação pela resposta correta; problema clássico de conversão de dupla base-altura!","fill","Base e altura correspondentes de um paralelogramo: usar área igual para encontrar a outra altura",null],[3,"Atravessando um relvado retangular com 25 m de comprimento e 16 m de largura, é construído um caminho inclinado de seixos em forma de paralelogramo com 3 m de largura (cortando do bordo superior ao bordo inferior, com base 3 m e altura perpendicular 16 m). A área total do relvado restante é ______ m².","352",[],"Área do caminho = 3 × 16 = 48 m²; deslizando as partes esquerda e direita do relvado juntas forma-se um retângulo de comprimento (25 - 3) = 22 m e largura 16 m, logo área = 22 × 16 = 352 m². | Critério de correção: Atribuir pontuação pela resposta correta.","fill","Área avançada: remoção de um caminho em paralelogramo de um retângulo (mesma base e altura)",null]],"MATH-P5-11-TRIAREA":[[1,"Um triângulo tem uma base de 16 cm e uma altura correspondente de 11 cm. A sua área é ______ cm².","88",[],"Área do triângulo = base × altura ÷ 2 = 16 × 11 ÷ 2 = 88 cm². | Critério de correção: Esquecer-se de dividir por 2 e escrever 176 recebe 0 pontos.","fill","Área do triângulo: esquecimento da divisão por 2",{"kind":"triangle_area_basic","baseCm":16,"heightCm":11}],[2,"Observa atentamente o triângulo obtusângulo. A área deste triângulo é ______ cm².","300",[],"A base de um triângulo obtusângulo conta apenas o lado sólido de 25 cm (nunca somes o prolongamento a tracejado de 20 cm!). Área = 25 × 24 ÷ 2 = 300 cm². | Critério de correção: Tomar a base como 25 + 20 = 45 cm (dando 540 cm²) recebe 0 pontos! Armadilha superclássica de exames em HK.","fill","Altura externa de triângulo obtusângulo: não incluir o prolongamento a tracejado da base!",{"kind":"obtuse_triangle_ext_height","baseCm":25,"extCm":20,"heightCm":24}],[1,"Os três lados de um triângulo retângulo medem 6 cm, 8 cm e 10 cm de comprimento. A sua área é ______ cm².","24",[],"Os dois lados menores adjacentes ao ângulo reto (6 cm e 8 cm) são perpendiculares e servem de base e altura; a hipotenusa de 10 cm não é usada. Área = 6 × 8 ÷ 2 = 24 cm². | Critério de correção: Usar a hipotenusa de 10 cm recebe 0 pontos.","fill","Triângulo retângulo: os dois lados perpendiculares são base e altura (hipotenusa como distrator)",null],[1,"Um triângulo tem uma área de 108 cm² e uma base de 18 cm. A sua altura é ______ cm.","12",[],"Altura = Área × 2 ÷ Base = 108 × 2 ÷ 18 = 12 cm. | Critério de correção: O erro mais comum é esquecer-se de multiplicar por 2 (calculando 108 ÷ 18 = 6 cm), 0 pontos!","fill","Determinação da altura de um triângulo a partir da área e da base (multiplicar primeiro por 2)",null],[1,"Dois triângulos encontram-se entre um par de retas paralelas. Ambos têm as suas bases sobre a mesma reta paralela com igual comprimento de 12 cm, e as duas retas paralelas distam 7 cm uma da outra. A diferença de área entre os dois triângulos é ______ cm².","0",[],"Retas paralelas estão à mesma distância em toda a extensão, logo ambos os triângulos têm a mesma base (12 cm) e altura igual (7 cm), cada um com área de 42 cm²; a diferença é 0 cm². | Critério de correção: Atribuir pontuação pela resposta correta.","fill","Conceito de que triângulos com base igual e altura igual têm área igual",null]],"MATH-P5-12-TRAPAREA":[[1,"Um trapézio tem uma base superior de 12 m, uma base inferior de 18 m e uma altura de 10 m. A área deste trapézio é ______ m².","150",[],"Área do trapézio = (12 + 18) × 10 ÷ 2 = 30 × 10 ÷ 2 = 150 m². | Critério de correção: Atribuir pontuação pela resposta correta.","fill","Fórmula da área do trapézio: (base maior + base menor) × altura ÷ 2",{"kind":"trapezium_area","topM":12,"bottomM":18,"heightM":10}],[1,"A figura à direita é formada pela junção de um trapézio superior e um inferior ao longo de um lado partilhado de 10 cm: o trapézio superior tem base superior de 15 cm, base inferior de 10 cm e altura de 6 cm; o trapézio inferior tem base superior de 10 cm, base inferior de 20 cm e altura de 8 cm. A área de toda a figura é ______ cm².","195",[],"Trapézio superior = (15 + 10) × 6 ÷ 2 = 75 cm²; trapézio inferior = (10 + 20) × 8 ÷ 2 = 120 cm²; área total = 75 + 120 = 195 cm². | Critério de correção: Atribuir pontuação pela resposta correta.","fill","Área de figura composta por dois trapézios sobrepostos",{"kind":"double_trapezium_area","top1":15,"mid":10,"h1":6,"bot2":20,"h2":8}],[2,"A figura à direita é formada colocando dois quadrados idênticos lado a lado. O perímetro de toda a figura é 48 cm. Qual é a área de \"um\" quadrado em cm²?","64 cm²",["36 cm²","128 cm²","144 cm²"],"Dois quadrados lado a lado têm 6 lados exteriores (não 8!); cada lado = 48 ÷ 6 = 8 cm; área de um quadrado = 8 × 8 = 64 cm². | Critério de correção: Atribuir pontuação pela escolha de 64 cm²; dividir por 8 para obter lado 6 cm leva à escolha errada de 36 cm².","mc","Dois quadrados idênticos lado a lado: o perímetro tem 6 lados (não 8!) para deduzir a área",{"kind":"two_squares_perim","totalPerimCm":48}],[2,"A figura à direita é um trapézio com base superior de 14 cm e base inferior de 38 cm. O triângulo sombreado com base de 38 cm e vértice na base superior tem uma área de 380 cm².\n(a) A altura deste trapézio é ______ cm;\n(b) A área de todo o trapézio é ______ cm².","(a) 20; (b) 520",[],"(a) O triângulo e o trapézio partilham a \"mesma altura\": altura = 380 × 2 ÷ 38 = 20 cm;\n(b) Área do trapézio = (14 + 38) × 20 ÷ 2 = 52 × 10 = 520 cm². | Critério de correção: 1 ponto por cada espaço; problema de geometria muito frequente em exames!","fill","Dedução da altura e área total do trapézio a partir da área de um triângulo sombreado inscrito",{"kind":"trapezium_shaded_tri_height","topCm":14,"bottomCm":38,"triAreaCm2":380}],[1,"Um recorte triangular com base de 16 cm e altura de 6 cm é cortado do bordo inferior de um cartão retangular com 16 cm de comprimento e 10 cm de largura. A área da parte sombreada restante é ______ cm².","112",[],"Área do retângulo = 16 × 10 = 160 cm²; recorte triangular = 16 × 6 ÷ 2 = 48 cm²; área restante = 160 - 48 = 112 cm². | Critério de correção: Atribuir pontuação pela resposta correta.","fill","Método de preenchimento/subtração para área sombreada de figura composta",{"kind":"rect_minus_tri","rectL":16,"rectW":10,"triBase":16,"triH":6}],[1,"Um trapézio tem uma área de 120 cm², uma altura de 10 cm e uma base superior de 9 cm. A sua base inferior mede ______ cm de comprimento.","15",[],"Base superior + base inferior = Área × 2 ÷ Altura = 120 × 2 ÷ 10 = 24 cm; base inferior = 24 - 9 = 15 cm. | Critério de correção: Atribuir pontuação pela resposta correta.","fill","Determinação da base inferior de um trapézio dadas a área, altura e base superior",null],[2,"Um padrão de seta é desenhado em papel quadriculado (composto por uma haste retangular com 8 cm de comprimento e 4 cm de largura unida a uma ponta triangular com base de 8 cm e altura de 5 cm). A área de todo o padrão de seta é ______ cm².","52",[],"Área da haste = 8 × 4 = 32 cm²; área da ponta = 8 × 5 ÷ 2 = 20 cm²; área total = 32 + 20 = 52 cm². | Critério de correção: Atribuir pontuação pela resposta correta.","fill","Decomposição de uma figura composta em forma de seta num retângulo e num triângulo",{"kind":"arrow_polygon_area","rectL":8,"rectW":4,"triBase":8,"triH":5}],[3,"Um agricultor usa 46 m de vedação de arame encostada a um muro de pedra reto para cercar uma horta em forma de trapézio retângulo (o lado oblíquo fica encostado ao muro de pedra, enquanto a vedação forma a base superior, a base inferior e a altura perpendicular de 14 m). A área desta horta é ______ m².","224",[],"Base superior + base inferior = 46 - 14 = 32 m (não é necessário saber os comprimentos individuais das duas bases!); área do trapézio = 32 × 14 ÷ 2 = 224 m². | Critério de correção: Substituir \"base superior + base inferior = 32\" diretamente como um todo.","fill","Trapézio cercado contra um muro (vedação total menos altura dá a soma das bases)",null],[1,"Na figura à direita, o ponto O é o centro da circunferência, OE é um raio de 8 cm e o segmento de reta CF passa pelo centro O com ambas as extremidades na circunferência. O comprimento de CF é ______ cm.","16",[],"O segmento de reta CF passa pelo centro com ambas as extremidades na circunferência, logo é um diâmetro; diâmetro = raio × 2 = 8 × 2 = 16 cm. | Critério de correção: Atribuir pontuação pela resposta correta.","fill","O diâmetro é igual a 2 vezes o raio",{"kind":"circle_parts","center":"O","radiusCm":8,"diameterSeg":"CF","radiusSeg":"OE"}],[1,"Relativamente às propriedades de um círculo, qual das seguintes afirmações é \"incorreta\"?","Um segmento de reta que une dois pontos da circunferência pode ser mais comprido do que o diâmetro",["O diâmetro é o segmento de reta mais comprido num círculo","Podem traçar-se infinitos diâmetros num círculo","A soma dos comprimentos de dois raios é igual a um diâmetro"],"Nenhum segmento de reta que una quaisquer dois pontos da circunferência (corda) pode ser mais comprido do que o diâmetro, pelo que essa afirmação é incorreta. | Critério de correção: Atribuir pontuação pela escolha da afirmação incorreta.","mc","Identificação de que o diâmetro é o segmento de reta mais comprido num círculo",null],[1,"Dois círculos tangentes idênticos encaixam-se perfeitamente lado a lado dentro do retângulo ABCD. A largura BC do retângulo é 12 cm. O comprimento AB do retângulo é ______ cm e o raio de cada círculo é ______ cm.","24, 6",[],"A largura do retângulo é igual ao diâmetro de um círculo (12 cm), logo raio = 12 ÷ 2 = 6 cm; o comprimento é igual a dois diâmetros = 12 × 2 = 24 cm. | Critério de correção: 1 ponto por cada espaço.","fill","Dois círculos idênticos inscritos lado a lado num retângulo (comprimento = 2 × largura)",{"kind":"rect_two_circles","rectWidthBC":12}],[1,"De um cartão em forma de trapézio com base superior de 30 cm, base inferior de 60 cm e altura de 30 cm, recorta-se o \"maior\" círculo possível. Qual é o diâmetro deste círculo em cm?","30 cm",["15 cm","45 cm","60 cm"],"O diâmetro do círculo não pode exceder a altura do trapézio (30 cm), e a base superior é suficientemente larga para o conter, pelo que o diâmetro máximo é 30 cm. | Critério de correção: Atribuir pontuação pela escolha de 30 cm.","mc","O maior círculo recortado de um trapézio ou retângulo é limitado pela menor altura/largura",{"kind":"trapezium_max_circle","topCm":30,"bottomCm":60,"heightCm":30}],[2,"O quadrado à direita tem 4 círculos idênticos perfeitamente encaixados no seu interior (2 linhas × 2 colunas), cada um com 5 cm de raio. Qual é a área deste quadrado em cm²?","400 cm²",["100 cm²","200 cm²","80 cm²"],"Diâmetro de cada círculo = 5 × 2 = 10 cm; 2 círculos alinham-se ao longo de cada lado, logo o lado do quadrado = 10 × 2 = 20 cm; área = 20 × 20 = 400 cm². | Critério de correção: Atribuir pontuação pela escolha de 400 cm²; é muito fácil esquecer-se de multiplicar por 2 e confundir diâmetro com raio, escolhendo erradamente 100 cm².","mc","4 círculos idênticos inscritos num quadrado (comprimento do lado = 4 raios!)",{"kind":"square_four_circles","radiusCm":5}],[2,"Um círculo de raio 4 cm está perfeitamente inscrito dentro de um quadrado inclinado ABCD (a circunferência toca os quatro lados). A área do quadrado ABCD é ______ cm².","64",[],"Quer o quadrado esteja inclinado ou não, o comprimento do seu lado é igual ao diâmetro do círculo = 4 × 2 = 8 cm; área = 8 × 8 = 64 cm². | Critério de correção: Atribuir pontuação pela resposta correta.","fill","Quadrado circunscrito a um círculo (mesmo inclinado) tem lado igual ao diâmetro",{"kind":"circle_inscribed_square_outer","radiusCm":4}],[2,"Três círculos (grande, médio e pequeno) tocam-se externamente, com raios de 15 cm, 10 cm e 5 cm respetivamente. X, Y e Z são os centros dos três círculos, ligados para formar o triângulo XYZ. Qual é o perímetro do triângulo XYZ em cm?","60 cm",[],"Os comprimentos dos três lados são (15 + 10), (10 + 5) e (15 + 5), pelo que cada raio é contado duas vezes:\nPerímetro: (15 + 10 + 5) × 2 = 30 × 2 = 60 (cm)\nResposta: O perímetro do triângulo XYZ é 60 cm. | Critério de correção: São obrigatórios a expressão horizontal, a unidade e a frase de resposta; esquecer-se de multiplicar por 2 (30 cm) perde pontos.","word","Perímetro do triângulo dos centros de três círculos mutuamente tangentes = 2(r1 + r2 + r3)",{"kind":"three_tangent_circles_triangle","r1":15,"r2":10,"r3":5}],[2,"A Siu Ching quer usar um compasso para desenhar uma circunferência de diâmetro 9 cm em papel de desenho. As duas pernas do compasso devem estar abertas a ______ cm de distância.","4.5 (ou 4 1/2)",[],"A distância entre as duas pernas do compasso é igual ao raio da circunferência: 9 ÷ 2 = 4.5 cm. | Critério de correção: Escrever 9 cm (confundir diâmetro com raio) recebe 0 pontos.","fill","A abertura do compasso é igual ao \"raio\", não ao diâmetro",null],[3,"A figura à direita mostra 4 círculos idênticos dispostos em fila, onde a circunferência de cada círculo adjacente passa exatamente pelo centro do círculo vizinho. Sabendo que o comprimento total AB do ponto mais à esquerda A até ao ponto mais à direita B é 80 cm, qual é o raio de cada círculo em cm?","16 cm",["10 cm","20 cm","12 cm"],"Os 4 círculos têm 3 intervalos de centro a centro (cada um com 1r), mais o raio esquerdo do círculo mais à esquerda (1r) e o raio direito do círculo mais à direita (1r), logo AB = 3r + 2r = 5r! Portanto r = 80 ÷ 5 = 16 cm. | Critério de correção: Atribuir pontuação pela escolha de 16 cm; muitos alunos assumem erradamente 4 diâmetros (8r) ou 4 raios (4r)!","mc","Questão avançada de exame: 4 círculos sobrepostos passando pelos centros vizinhos têm comprimento total 5r!",{"kind":"four_overlapping_circles_line","count":4,"totalLenCm":80}],[3,"Um quadrado tem um círculo grande (centro M) inscrito nele; um círculo médio (centro N) está inscrito no círculo grande e passa por M; um círculo pequeno (centro O) está inscrito no círculo médio e passa por N. Sabendo que o raio do círculo pequeno é 3 cm, o perímetro do quadrado é ______ cm.","96",[],"Raio do círculo pequeno 3 cm -> diâmetro 6 cm = raio do círculo médio; diâmetro do círculo médio 12 cm = raio do círculo grande; diâmetro do círculo grande 24 cm = lado do quadrado! Perímetro do quadrado = 24 × 4 = 96 cm. | Critério de correção: Duplicação passo a passo (3 -> 6 -> 12 -> 24 -> ×4 = 96), um desafio clássico de exame!","fill","Três círculos encaixados duplicando passo a passo (diâmetro pequeno = raio médio, diâmetro médio = raio grande)",{"kind":"nested_3_circles_in_square","smallRadiusCm":3}],[1,"Juntando dois \"trapézios\" exatamente com a mesma forma e o mesmo tamanho formar-se-á sempre um ______.","paralelogramo",["quadrado","retângulo","losango"],"Rodar um trapézio 180° e uni-lo ao longo de um lado oblíquo produz dois lados horizontais paralelos cada um igual a (base superior + base inferior), formando sempre um paralelogramo (que é como se deduz a fórmula da área do trapézio). | Critério de correção: Atribuir pontuação pela escolha de paralelogramo.","mc","Dois trapézios idênticos podem sempre juntar-se para formar um paralelogramo",null]],"MATH-P5-16-PRISMPYR":[[1,"Uma esfera tem centro O e os pontos A, B, C, D e E estão todos na superfície da esfera. A distância entre que par de pontos não é \"necessariamente\" igual às outras?","D e E",["A e O","B e O","C e O"],"A distância do centro O a qualquer ponto da superfície da esfera é igual ao raio (OA = OB = OC); contudo, a distância entre dois pontos da superfície D e E depende das suas posições e não é necessariamente igual ao raio. | Critério de correção: Atribuir pontuação pela escolha de D e E.","mc","As distâncias do centro da esfera aos pontos da superfície são iguais (mas não necessariamente entre dois pontos da superfície)",{"kind":"sphere_points","center":"O","surfacePoints":["A","B","C","D","E"]}],[1,"Uma esfera é cortada horizontalmente para obter três secções circulares X, Y e Z, em que apenas a secção Y passa pelo centro O. (a) Qual secção tem a maior área? Secção ______; (b) Todas as secções têm forma ______.","(a) Y; (b) circular (ou círculos)",[],"Toda a secção transversal de uma esfera é um círculo, e a que passa pelo centro tem o maior raio e, portanto, a maior área. | Critério de correção: 1 ponto por cada espaço.","fill","A secção que passa pelo centro de uma esfera tem a maior área",{"kind":"sphere_cross_sections","sections":["X (perto do topo)","Y (pelo centro)","Z (perto da base)"]}],[1,"Um cubo tem ______ vértices, ______ faces e ______ arestas no total. (Todos têm de estar corretos para obter pontuação)","8, 6, 12",[],"Um cubo (um prisma quadrangular especial) tem 8 vértices, 6 faces quadradas e 12 arestas iguais. | Critério de correção: Todas as respostas têm de estar corretas para obter pontuação.","fill","Propriedades básicas de um cubo (vértices, faces, arestas; tudo ou nada)",null],[1,"Um prisma hexagonal tem ______ arestas, ______ faces e ______ vértices no total.","18, 8, 12",[],"Para um prisma de base n-gonal: arestas = 3n = 18, faces = n + 2 = 8, vértices = 2n = 12. | Critério de correção: 1 ponto por cada espaço.","fill","Fórmulas do prisma hexagonal para arestas, faces e vértices (3n, n+2, 2n)",null],[1,"Um sólido geométrico tem 12 arestas e 7 vértices. O nome deste sólido geométrico é ______.","pirâmide hexagonal",[],"Verifica as fórmulas: um prisma quadrangular tem 12 arestas mas 8 vértices; uma pirâmide hexagonal tem 2 × 6 = 12 arestas e 6 + 1 = 7 vértices, logo é uma pirâmide hexagonal! | Critério de correção: Responder paralelepípedo / cubo (12 arestas mas 8 vértices) recebe 0 pontos.","fill","Identificação de uma pirâmide a partir de 12 arestas e 7 vértices",null],[1,"Quando um cilindro reto é cortado uma vez \"paralelamente à sua base\", que figura plana 2-D é a secção obtida?","Círculo",["Retângulo","Quadrado","Triângulo"],"Cortar um cilindro paralelamente à sua base produz uma secção idêntica em forma e tamanho à sua base, que é um círculo. | Critério de correção: Atribuir pontuação pela escolha de Círculo.","mc","Secção horizontal de um cilindro (paralela à base)",null],[1,"Quando um cone é cortado horizontalmente em paralelo à sua base, qual das seguintes opções descreve melhor a secção obtida em comparação com a base original?","Também um círculo, mas com uma área menor",["Também um círculo, com a mesma área","Um triângulo","Uma oval"],"Um cone afunila em direção ao vértice, pelo que uma secção paralela à base tem a mesma forma que a base (um círculo), mas uma área menor mais perto do vértice. | Critério de correção: Atribuir pontuação pela escolha de \"Também um círculo, mas com uma área menor\".","mc","A secção horizontal de um cone tem a mesma forma da base mas área menor",null],[1,"Uma caixa de trabalhos manuais contém 5 retângulos e 2 pentágonos, que são exatamente todas as faces de um sólido geométrico. Este sólido geométrico é um ______.","prisma pentagonal",[],"2 pentágonos como as duas bases + 5 retângulos como faces laterais = prisma pentagonal. | Critério de correção: Deve indicar claramente \"prisma pentagonal\".","fill","Identificação de um sólido geométrico a partir de 7 peças de faces (5 retângulos + 2 pentágonos)",null],[1,"Traçando apenas \"uma linha reta\" num retângulo e cortando ao longo dela, qual dos seguintes pares de figuras é \"impossível\" de obter?","Dois círculos",["Dois triângulos","Dois retângulos","Um triângulo e um trapézio"],"Cortar um polígono ao longo de uma linha reta só produz polígonos de lados retos e nunca pode produzir círculos curvos; dois triângulos (ao longo de uma diagonal), dois retângulos (paralelamente a um lado) e um triângulo mais um trapézio (de um vértice a um lado oposto) são todos possíveis. | Critério de correção: Atribuir pontuação pela escolha de Dois círculos.","mc","Divisão de um polígono com um corte reto",null],[2,"Sobre uma mesa há 10 palhinhas de plástico idênticas (como arestas) e 6 contas de plástico (como vértices). Usando estes materiais (não é preciso usar todos), qual das seguintes estruturas 3-D pode ser construída?\nI. Pirâmide hexagonal  II. Pirâmide quadrangular  III. Prisma triangular","Apenas II e III",["Apenas I","Apenas II","I, II e III"],"Verifica os requisitos: I. Pirâmide hexagonal precisa de 12 palhinhas e 7 contas (não chega!); II. Pirâmide quadrangular precisa de 8 palhinhas e 5 contas (chega); III. Prisma triangular precisa de 9 palhinhas e 6 contas (chega). Logo apenas II e III. | Critério de correção: Listar sempre as arestas e vértices necessários para cada opção para comparar!","mc","Suficiência de palhinhas de plástico (arestas) e contas (vértices) para estruturas 3-D (I/II/III)",null],[2,"Para uma pirâmide quadrangular regular: (a) a secção obtida ao cortar paralelamente à base é um ______; (b) a secção obtida ao cortar verticalmente pelo vértice perpendicularmente à base é um ______.","(a) quadrado (ou quadrilátero); (b) triângulo",[],"A base de uma pirâmide quadrangular é um quadrado, logo cortar paralelamente à base produz um quadrado menor; cortar verticalmente pelo vértice dá um triângulo isósceles. | Critério de correção: 1 ponto por cada espaço.","fill","Diferentes secções de uma pirâmide quadrangular: paralela à base vs vertical pelo vértice",null]],"MATH-P5-15-CUBENET":[[1,"Qual das seguintes planificações feitas com 6 quadrados \"pode\" ser dobrada para formar um cubo?","Figura A",["Figura B","Figura C","Figura D"],"O padrão 1-4-1 pode ser dobrado para formar um cubo; planificações com um bloco 2×2, faces sobrepostas do mesmo lado ou 5 quadrados em linha não conseguem formar um cubo fechado. | Critério de correção: Atribuir pontuação pela escolha da Figura A.","mc","Planificação válida de cubo (1-4-1 válida; bloco 2x2, 4-2 do mesmo lado, cinco em linha inválidas)",{"kind":"cube_nets_mc","options":[{"label":"A","pattern":"1-4-1","valid":true},{"label":"B","pattern":"2x2_block","valid":false},{"label":"C","pattern":"same_side_4_2","valid":false},{"label":"D","pattern":"five_in_row","valid":false}]}],[1,"Para fazer uma planificação completa de um \"cilindro\", qual dos seguintes conjuntos de figuras planas 2-D é necessário?","1 retângulo e 2 círculos idênticos",["1 retângulo e 1 círculo","1 setor e 1 círculo","2 retângulos e 2 círculos"],"Desdobrar a superfície curva de um cilindro dá 1 retângulo, e as bases superior e inferior são 2 círculos idênticos. | Critério de correção: Atribuir pontuação pela escolha de 1 retângulo e 2 círculos idênticos.","mc","Partes da planificação de um cilindro (1 retângulo + 2 círculos idênticos)",null],[2,"Para construir uma armação de paralelepípedo retângulo com 8 cm de comprimento, 5 cm de largura e 3 cm de altura, qual é o comprimento total de arame necessário?","64 cm",["16 cm","32 cm","120 cm"],"Um paralelepípedo retângulo tem 4 arestas cada para o comprimento, a largura e a altura: comprimento total = (8 + 5 + 3) × 4 = 16 × 4 = 64 cm. | Critério de correção: Atribuir pontuação pela escolha de 64 cm; 120 cm é um distrator por calcular erradamente o volume!","mc","Comprimento total das 12 arestas da armação de um paralelepípedo retângulo (3 grupos de 4 arestas)",null],[2,"Uma caixa de cartão em forma de paralelepípedo retângulo sem tampa (10 cm de comprimento, 6 cm de largura, 4 cm de altura) tem ______ faces no total; fazê-la requer 1 base de 10×6, 2 faces laterais de 10×4 e ______ faces laterais de 6×4.","5, 2",[],"Um paralelepípedo retângulo sem tampa não tem face superior, dando 5 faces no total: 1 base (10×6) + 2 faces frente/trás (10×4) + 2 faces esquerda/direita (6×4). | Critério de correção: 1 ponto por cada espaço.","fill","Correspondência das dimensões das faces opostas numa planificação de paralelepípedo sem tampa",null],[3,"Quando uma planificação \"1-4-1\" de um cubo (quadrado superior A; linha do meio da esquerda para a direita B, C, D, E; quadrado inferior F) é dobrada para formar um cubo:\n(a) A face oposta a \"A\" é a face ______;\n(b) A face oposta a \"B\" é a face ______;\n(c) A face oposta a \"C\" é a face ______.","(a) F; (b) D; (c) E",[],"Numa planificação 1-4-1, faces separadas por um quadrado na mesma linha são opostas (B oposta a D, C oposta a E), e as abas superior e inferior A e F são opostas uma à outra. | Critério de correção: Todas as respostas têm de estar corretas para obter pontuação.","fill","Determinação das faces opostas numa planificação de cubo (saltar um quadrado para a face oposta)",{"kind":"cube_net_opposite_face","pattern":"1-4-1","labels":{"top":"A","row":["B","C","D","E"],"bottom":"F"}}]],"MATH-P5-08-ALGEXPR":[[1,"Qual das seguintes expressões algébricas é a forma simplificada de \"y + y + y\"?","3y",["y + 3","y/3","3 - y"],"Somar 3 y idênticos equivale a 3 × y; em álgebra o sinal de multiplicação omite-se, escrevendo-se 3y. | Critério de correção: Atribuir pontuação pela escolha de 3y.","mc","Simplificação de expressão algébrica: y + y + y = 3y (não y + 3)",null],[1,"Responde usando expressões algébricas: (a) Havia 12 garrafas de refrigerante no frigorífico. O pai e a mãe beberam F garrafas no total. Restam ______ garrafas de refrigerante; (b) O mealheiro do Ming Ming está vazio. Ele coloca lá $m todos os dias. Ao fim de 5 dias, tem $______ no total.","(a) 12 - F; (b) 5m",[],"(a) Original menos bebidas = 12 - F; (b) $m por dia × 5 dias = 5m. | Critério de correção: 1 ponto por cada espaço; escrever F - 12 em (a) recebe 0 pontos; omitir o sinal de multiplicação para escrever 5m em (b).","fill","Representação de subtração e multiplicação do quotidiano com expressões algébricas",null],[1,"Qual das seguintes expressões algébricas representa \"6 a dividir por y, depois subtrair 2\"?","6/y - 2",["6/(y - 2)","(y - 2)/6","y/6 - 2"],"\"6 a dividir por y\" escreve-se 6/y, e \"depois subtrair 2\" subtrai 2 fora da fração, dando 6/y - 2; 6/(y - 2) significa 6 a dividir por (y - 2). | Critério de correção: Atribuir pontuação pela escolha de 6/y - 2.","mc","Dividir primeiro e depois subtrair vs subtrair primeiro e depois dividir (efeito de agrupamento do traço de fração)",null],[1,"Calcula o valor de \"m / 5\" de acordo com o valor de m: (a) Quando m = 45, m / 5 = ______; (b) Quando m = 70, m / 5 = ______.","(a) 9; (b) 14",[],"45 ÷ 5 = 9; 70 ÷ 5 = 14. | Critério de correção: 1 ponto por cada espaço.","fill","Substituição numa expressão algébrica",null],[2,"Quais das seguintes são \"equações\"? (Escreve todas as letras que representam as respostas; todas têm de estar corretas para obter pontuação)\nA. 4W < 10   B. 12 ÷ 4 = 3   C. 6B = 2   D. 7 ≠ y/6   E. 5/k - 9   F. 8 = (Q - 3)/2","C, F",[],"Uma equação tem de conter tanto uma incógnita como um sinal de igual \"=\". A e D são inequações; B não tem incógnita; E não tem sinal de igual (é apenas uma expressão algébrica); apenas C e F são equações! | Critério de correção: Todas têm de estar corretas; os alunos ignoram muitas vezes F porque a incógnita está no lado direito.","fill","Definição de equação: tem de ter tanto uma incógnita como um sinal de igual (tudo ou nada)",null],[1,"Um trapézio isósceles tem uma base superior de 8 cm, uma base inferior de 12 cm e cada lado oblíquo mede B cm de comprimento. Exprime o seu perímetro como uma expressão algébrica na sua forma mais simples: ______ cm.","20 + 2B (ou 2B + 20)",[],"Perímetro = 8 + 12 + B + B = 20 + 2B cm. | Critério de correção: Descontar pontos / 0 pontos se não estiver simplificada (8 + 12 + B + B) ou se faltar um lado oblíquo (20 + B).","fill","Expressão algébrica para o perímetro de um trapézio isósceles (dois lados oblíquos = 2B)",{"kind":"isosceles_trapezium_alg","topCm":8,"bottomCm":12,"legExpr":"B"}],[2,"Um paralelogramo tem uma base de 9 m, uma altura de Y m e um lado oblíquo de 6 m. Exprime a sua área como uma expressão algébrica: ______ m².","9Y",[],"Área do paralelogramo = base × altura = 9 × Y = 9Y m² (o lado oblíquo de 6 m é redundante). | Critério de correção: Escrever 6Y ou 54 recebe 0 pontos.","fill","Expressão algébrica para a área de um paralelogramo com lado oblíquo como distrator",{"kind":"parallelogram_alg_area","baseM":9,"heightExpr":"Y","slantM":6}],[2,"Uma professora reparte igualmente um frasco com K estrelas da sorte entre a Tsz Ching e 3 colegas. Exprime o número de estrelas da sorte que cada pessoa recebe como uma expressão algébrica: ______.","K / 4",[],"A Tsz Ching mais 3 colegas perfazem 1 + 3 = 4 pessoas no total, logo cada pessoa recebe K / 4 estrelas da sorte. | Critério de correção: Escrever K / 3 (esquecer-se de incluir a Tsz Ching) recebe 0 pontos!","fill","Contagem oculta de pessoas em expressão algébrica: protagonista mais 3 colegas (dividir por 4, não por 3!)",null],[3,"O índice UV de hoje é P, que é exatamente 2 vezes o índice UV de ontem; a previsão do índice UV de amanhã é mais 3 do que o de ontem. Exprime a previsão do índice UV de amanhã como uma expressão algébrica: ______.","P / 2 + 3",[],"Hoje é 2 vezes ontem, logo o índice UV de ontem era P / 2; amanhã é mais 3 do que ontem, dando P / 2 + 3. | Critério de correção: Erro comum de inversão do múltiplo é escrever 2P + 3 (0 pontos).","fill","Inversão de um múltiplo para exprimir algebricamente a quantidade de ontem (P ÷ 2, não 2P)",null],[1,"Cada caixa de lápis contém Y lápis. A professora Lee compra 8 caixas e dá 5 dos lápis aos seus alunos. A professora Lee tem agora ______ lápis.","8Y - 5",[],"8 caixas contêm 8Y lápis no total; depois de dar 5 lápis, restam 8Y - 5 lápis. | Critério de correção: Atribuir pontuação pela resposta correta.","fill","Expressão algébrica de dois passos: comprar 8 caixas de Y lápis e dar 5",null]],"MATH-P5-09-EQUATION1":[[1,"Resolve as seguintes equações: (a) 4w = 72, w = ______; (b) y / 12 = 24, y = ______.","(a) 18; (b) 288",[],"(a) w = 72 ÷ 4 = 18; (b) y = 24 × 12 = 288. | Critério de correção: Erro comum em (b): calcular 24 ÷ 12 = 2 (0 pontos).","fill","Resolução de equações de um passo com multiplicação e divisão",null],[1,"Resolve a equação: y / 24 = 1 / 4, y = ______.","6",[],"Multiplica ambos os membros por 24: y = (1/4) × 24 = 6. | Critério de correção: Atribuir pontuação pela resposta correta.","fill","Resolução de uma equação de um passo envolvendo uma fração",null],[1,"Resolve as seguintes equações: (a) 4H - 22 = 22, H = ______; (b) 2w - 60 = 34, w = ______.","(a) 11; (b) 47",[],"(a) 4H = 22 + 22 = 44, H = 11; (b) 2w = 34 + 60 = 94, w = 47. | Critério de correção: 1 ponto por cada espaço; erro comum em (a): ver dois 22 e cancelá-los erradamente para 0!","fill","Resolução de equações de dois passos: passar primeiro o termo constante e depois dividir pelo coeficiente",null],[1,"O irmão mais velho tem k autocolantes. A irmã mais nova tem mais 5 do que 2 vezes o número de autocolantes do irmão mais velho. Sabendo que a irmã mais nova tem 31 autocolantes, qual das seguintes equações pode ser usada para descobrir o número de autocolantes do irmão mais velho?","2k + 5 = 31",["2k - 5 = 31","k/2 - 5 = 31","k/2 + 5 = 31"],"Mais 5 do que 2 vezes os autocolantes do irmão mais velho é 2k + 5, o que é igual aos 31 autocolantes da irmã mais nova, logo a equação é 2k + 5 = 31. | Critério de correção: Atribuir pontuação pela escolha de 2k + 5 = 31.","mc","Seleção da equação correta a partir de uma descrição verbal",null],[1,"O Sr. Wong compra 2 pastas idênticas e uma caixa de canetas esferográficas que custa $30, pagando $100 no total. Quanto custa cada pasta? (Resolve pelo método da equação)","$35",[],"Seja $y o preço de cada pasta.\n2y + 30 = 100\n2y = 70\ny = 35\nResposta: Cada pasta custa $35. | Critério de correção: Regra obrigatória de correção: tem de definir uma incógnita e montar uma equação; usar aritmética (100 - 30) ÷ 2 recebe 0 pontos em toda a questão!","word","Resolução obrigatória por equação (definir incógnita, montar equação, resolver, frase de conclusão)",null],[2,"A mãe compra uma caixa de rebuçados e divide-os igualmente por dois frascos de vidro. Depois de a irmã mais velha colocar mais 10 rebuçados em cada frasco de vidro, cada frasco fica com 38 rebuçados. Quantos rebuçados havia originalmente na caixa? (Resolve pelo método da equação)","56 rebuçados",[],"Seja x o número original de rebuçados na caixa.\nx / 2 + 10 = 38\nx / 2 = 28\nx = 56\nResposta: Havia originalmente 56 rebuçados na caixa. | Critério de correção: Tem de resolver por equação; subtrair 10 primeiro antes de multiplicar por 2 (multiplicar primeiro por 2 sem multiplicar o 10 para obter x + 10 = 76 recebe 0 pontos).","word","Problema com equação de divisão em dois passos (x/2 + 10 = 38)",null],[3,"Um retângulo tem um comprimento de y cm, uma largura de 7 cm e um perímetro de 38 cm. Monta uma equação para encontrar o comprimento do retângulo: y = ______ cm.","12",[],"Equação: 2(y + 7) = 38 -> y + 7 = 19 -> y = 12 (cm). | Critério de correção: Atribuir pontuação por uma equação válida e resolução correta de y = 12.","fill","Equação de dois passos com parênteses (2(y + 7) = 38) ligada ao perímetro do retângulo",null],[1,"Resolve a equação: 5m + 18 = 63, m = ______.","9",[],"5m = 63 - 18 = 45; m = 45 ÷ 5 = 9. | Critério de correção: Atribuir pontuação pela resposta correta.","fill","Resolução de uma equação de adição em dois passos",null]],"MATH-P5-18-COMPBAR":[[1,"Observa atentamente o gráfico de barras compostas lado a lado \"Vendas de Sopas Doces da Loja de Sobremesas (Jan–Abr)\" (Sopa de Feijão Vermelho vs Sopa de Feijão Verde, em tigelas): Jan (120, 100), Fev (90, 140), Mar (160, 200), Abr (150, 110).\n(a) O número de tigelas de Sopa de Feijão Verde vendidas em março é 2 vezes o vendido em ______;\n(b) Os meses em que foram vendidas menos tigelas de Sopa de Feijão Verde do que de Sopa de Feijão Vermelho são ______ e ______ (ambos têm de estar corretos para obter pontuação);\n(c) De janeiro a abril, foram vendidas ______ tigelas de Sopa de Feijão Vermelho no total.","(a) janeiro (ou Jan); (b) janeiro, abril (ou Jan, Abr); (c) 520",[],"(a) 200 tigelas de Sopa de Feijão Verde em março são 2 vezes 100 tigelas em janeiro; (b) janeiro (100 < 120) e abril (110 < 150); (c) 120 + 90 + 160 + 150 = 520 tigelas. | Critério de correção: Todas as respostas em (b) têm de estar corretas para obter pontuação.","fill","Comparação de duas séries num gráfico de barras compostas lado a lado",{"kind":"compound_bar_chart","style":"side_by_side","title":"Vendas de Sopas Doces da Loja de Sobremesas (Jan–Abr)","series":["Sopa de Feijão Vermelho","Sopa de Feijão Verde"],"items":[{"label":"Jan","v1":120,"v2":100},{"label":"Fev","v1":90,"v2":140},{"label":"Mar","v1":160,"v2":200},{"label":"Abr","v1":150,"v2":110}]}],[1,"Observa atentamente o gráfico de barras compostas empilhadas \"Produção Anual de Smartphones (10 000 unidades)\" (1.º Semestre, 2.º Semestre): 2021 (40, 35), 2022 (50, 0), 2023 (45, 55), 2024 (60, 60).\n(a) No 2.º semestre de ______, a empresa não produziu quaisquer smartphones;\n(b) A produção do 1.º semestre de 2023 representa ______ da produção total desse ano (na forma irredutível).","(a) 2022; (b) 9/20",[],"(a) A produção do 2.º semestre de 2022 é 0; (b) Produção total em 2023 = 45 + 55 = 100 (dez mil unidades), logo 1.º semestre = 45/100 = 9/20. | Critério de correção: Descontar pontos se (b) não for simplificada (45/100).","fill","Leitura de totais e ano de produção zero num gráfico de barras compostas empilhadas",{"kind":"compound_bar_chart","style":"stacked","title":"Produção Anual de Smartphones (10 000 unidades)","series":["1.º Semestre","2.º Semestre"],"items":[{"label":"2021","v1":40,"v2":35},{"label":"2022","v1":50,"v2":0},{"label":"2023","v1":45,"v2":55},{"label":"2024","v1":60,"v2":60}]}],[1,"De acordo com o gráfico de barras compostas lado a lado \"Utilização das Instalações Escolares no Mês Passado (Visitas)\": Biblioteca (Rapazes 60, Raparigas 90), Sala de Informática (Rapazes 80, Raparigas 70), Sala de Música (Rapazes 40, Raparigas 50), Auditório (Rapazes 75, Raparigas 45).\n(a) Que duas instalações tiveram o mesmo \"número total de visitas\"? (Ambas têm de estar corretas para obter pontuação) ______ e ______;\n(b) As raparigas fizeram mais ______ visitas à Biblioteca do que à Sala de Música.","(a) Biblioteca, Sala de Informática; (b) 40",[],"(a) Biblioteca: 60 + 90 = 150, Sala de Informática: 80 + 70 = 150, que são iguais; (b) 90 - 50 = 40 visitas. | Critério de correção: Todas as respostas em (a) têm de estar corretas para obter pontuação.","fill","Soma de rapazes e raparigas num gráfico de barras compostas para encontrar instalações com totais iguais",{"kind":"compound_bar_chart","style":"side_by_side","title":"Utilização das Instalações Escolares no Mês Passado (Visitas)","series":["Rapazes","Raparigas"],"items":[{"label":"Biblioteca","v1":60,"v2":90},{"label":"Sala de Informática","v1":80,"v2":70},{"label":"Sala de Música","v1":40,"v2":50},{"label":"Auditório","v1":75,"v2":45}]}],[1,"Um restaurante chinês vendeu dim sum no mês passado: Pequenos 8588 pratos, Médios 2262 pratos, Grandes 4896 pratos, Especiais 6933 pratos. Primeiro \"arredonda todos os dados ao milhar mais próximo\" e depois desenha um pictograma usando 1 ● para representar 1000 pratos. Quantos ● devem ser desenhados para os dim sum Pequenos e Grandes no total? ______","14",[],"Pequenos: 8588 -> 9000 (9 ●); Grandes: 4896 -> 5000 (5 ●); ao todo 9 + 5 = 14 ●. | Critério de correção: Arredondar primeiro cada categoria antes de contar os símbolos (não somar primeiro e arredondar depois).","fill","Arredondamento de dados ao milhar mais próximo para elaborar um pictograma em que 1 símbolo representa 1000",null],[1,"Um empregado de loja trabalhou 8 1/5 horas na segunda-feira, 7 horas na terça-feira e 9 1/10 horas na quarta-feira. Qual foi o seu tempo médio de trabalho por dia durante estes três dias? (Apresenta a tua resposta na forma irredutível)","8 1/10 horas",[],"Média por dia: (8 1/5 + 7 + 9 1/10) ÷ 3 = 24 3/10 ÷ 3 = (243/10) × (1/3) = 81/10 = 8 1/10 (horas)\nResposta: O seu tempo médio de trabalho foi de 8 1/10 horas por dia. | Critério de correção: São obrigatórios a expressão completa, a forma irredutível e a frase de conclusão.","word","Média de números mistos (total de horas de trabalho em 3 dias a dividir por 3)",null],[2,"Em outubro, a Gelataria Filial A vendeu 4 sabores de gelado: Baunilha 240 copos, Chocolate 310 copos, Morango 190 copos e Manga 260 copos; a Filial B vendeu 920 copos dos mesmos 4 sabores no total.\n(a) A Filial A vendeu em média ______ copos por sabor;\n(b) A diferença nas vendas totais entre as duas filiais em outubro foi de ______ copos.","(a) 250; (b) 80",[],"(a) Total da Filial A = 240 + 310 + 190 + 260 = 1000 copos, média por sabor = 1000 ÷ 4 = 250 copos; (b) 1000 - 920 = 80 copos. | Critério de correção: 1 ponto por cada espaço.","fill","Cálculo da média de vendas por sabor para a Filial A e da diferença total de vendas",null],[2,"As notas dos exames finais da Siu Mei em quatro disciplinas (nota máxima de 100 por disciplina): Chinês 82, Inglês 74, Matemática 91, Estudos Gerais 78. Se 75–84 pontos corresponde ao Grau B:\n(a) A Siu Mei obteve Grau B em ______ disciplinas;\n(b) Em todas as quatro disciplinas, a Siu Mei perdeu ______ pontos no total.","(a) 2; (b) 75",[],"(a) As notas entre 75–84 são Chinês (82) e Estudos Gerais (78), 2 disciplinas (Inglês 74 está abaixo de 75); (b) Nota máxima nas 4 disciplinas = 400, total obtido = 82 + 74 + 91 + 78 = 325, total de pontos perdidos = 400 - 325 = 75. | Critério de correção: 1 ponto por cada espaço.","fill","Interpretação de intervalos de notas (75-84) e cálculo do total de pontos perdidos nos exames",null],[3,"Na semana passada, duas filiais de uma pastelaria venderam bolos de queijo ($45 cada) e bolos de manga ($38 cada): a filial Central vendeu 60 bolos de queijo e 50 bolos de manga; a filial de Causeway Bay vendeu 48 bolos de queijo e 65 bolos de manga. A receita total destes dois tipos de bolos nas duas filiais diferiu em $______.","30",[],"Filial Central = 60 × 45 + 50 × 38 = 2700 + 1900 = $4600; Filial de Causeway Bay = 48 × 45 + 65 × 38 = 2160 + 2470 = $4630; diferença = 4630 - 4600 = $30. | Critério de correção: Calcular com precisão cada soma ponderada antes de subtrair.","fill","Combinação de dados de vendas com preços unitários para calcular a diferença de receita entre duas filiais",null]],"MATH-P5-17-BEARING":[[2,"A Siu Mei está de pé voltada para Sudeste. Depois de rodar um ângulo reto para a esquerda, para que direção estão voltadas agora as suas \"costas\"?","Sudoeste",["Sudeste","Nordeste","Noroeste"],"Estando voltada para Sudeste e rodando 90° para a esquerda (sentido anti-horário), fica voltada para Nordeste; quando está voltada para Nordeste, as suas \"costas\" ficam voltadas para Sudoeste! | Critério de correção: Atribuir pontuação pela escolha de Sudoeste; ignorar \"costas\" leva a escolher erradamente Nordeste.","mc","Revisão dos 8 pontos cardeais da bússola: rodar um ângulo reto e depois perguntar a direção das costas",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P5"][tid] = B["P5"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P5"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "pt") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
