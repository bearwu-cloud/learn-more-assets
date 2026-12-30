(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['ru']=r.LM_MATH_BANKS_BY_LANG['ru']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 1 Math Bank (15 Topics x 20 Templates = 300 Parameterized HK Exam Templates) */

/* ============================================================================
   LearnMore HK Primary Math Question Bank — Shared Engine & Vector SVG Kit
   嚴格遵守香港小學數學科擬題規範（香港繁體中文地道術語、60/30/10 比例、
   港式審題陷阱、約至最簡、完整教師詳解與無劇透考卷附圖）
   ============================================================================ */
(function (root) {
  'use strict';

  var NAMES = ['Саша', 'Маша', 'Дима', 'Аня', 'Максим', 'Соня', 'Артём', 'Даша', 'Никита', 'Катя', 'Егор', 'Лиза', 'Илья', 'Полина', 'Кирилл', 'Вика'];
  var ADULTS = ['Учитель Смирнов', 'Учитель Волков', 'Завуч Морозов', 'Мама', 'Папа', 'Елена Сергеевна', 'Тётя Оля', 'Дедушка Коля', 'Дядя Саша', 'Андрей Петрович'];
  var SHOPS = ['Канцелярский магазин', 'Супермаркет', 'Спортивный магазин', 'Книжный магазин', 'Магазин игрушек', 'Универмаг', 'Магазин электроники', 'Булочная', 'Фруктовый магазин', 'Магазин одежды'];
  var PLACES = ['Школа', 'Библиотека', 'Спортзал', 'Парк', 'Станция метро', 'Общественный центр', 'Бассейн', 'Торговый центр', 'Велопарк', 'Причал'];
  var ITEMS_STATIONERY = ['шариковая ручка', 'тетрадь', 'маркер', 'линейка', 'пенал', 'фломастер', 'папка', 'ластик'];
  var ITEMS_SNACK = ['печенье', 'шоколадка', 'сок', 'молоко', 'пирожное', 'булочка', 'яблоко', 'апельсин', 'мороженое', 'бутерброд'];
  var ITEMS_SPORT = ['кроссовки', 'рюкзак', 'футбольный мяч', 'ракетка для бадминтона', 'спортивная футболка', 'бутылка для воды', 'велосипедный шлем', 'очки для плавания'];
  var CLUBS = ['Хор', 'Баскетбольная команда', 'Кружок программирования', 'Математическая олимпиадная команда', 'Кружок рисования', 'Команда по лёгкой атлетике', 'Команда по плаванию', 'Шахматный клуб'];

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
      return r ? (w + ' целых ' + r + '/' + d) : String(w);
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
    return Number.isInteger(v) ? (v + ' руб.') : (v.toFixed(1).replace(/\.0$/, '') + ' руб.');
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
    var DIRS8 = ['север', 'северо-восток', 'восток', 'юго-восток', 'юг', 'юго-запад', 'запад', 'северо-запад'];
    var SOLIDS8 = ['треугольная пирамида', 'четырёхугольная пирамида', 'пятиугольная пирамида', 'шестиугольная пирамида', 'треугольная призма', 'четырёхугольная призма', 'пятиугольная призма', 'шестиугольная призма'];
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
          cand = 'Сначала на ' + DIRS8[(i1 + guard) % 8] + ', затем на ' + DIRS8[(i2 + guard + 1) % 8];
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
        '<text x="74" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">До погружения</text>' +
        '<text x="74" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E293B">Длина ' + L + ' cm × Ширина ' + W + ' cm</text>' +
        '<text x="127" y="' + (y1 + 4) + '" font-size="10.5" font-weight="800" fill="#0369A1">' + h1 + ' cm</text>' +
        // 箭咀
        '<path d="M160 62 L182 62 M176 56 L183 62 L176 68" stroke="#64748B" stroke-width="2" fill="none"/>' +
        // 右箱：放入後
        '<rect x="196" y="24" width="96" height="74" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>' +
        '<rect x="197" y="' + y2 + '" width="94" height="' + (97 - y2) + '" fill="#7DD3FC" opacity="0.85"/>' +
        '<line x1="196" y1="' + y2 + '" x2="292" y2="' + y2 + '" stroke="#0284C7" stroke-width="1.8"/>' +
        '<ellipse cx="244" cy="84" rx="18" ry="10" fill="#64748B" stroke="#1E293B" stroke-width="1.4"/>' +
        '<text x="244" y="87" text-anchor="middle" font-size="9" font-weight="800" fill="#FFF">' + (labelObj || 'Предмет') + '</text>' +
        '<text x="244" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">После погружения (полное погружение)</text>' +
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
            '<text x="105" y="53" text-anchor="middle" font-size="12" font-weight="800" fill="#DC2626">Диаметр ' + val + ' ' + u + '</text>'
          : '<line x1="105" y1="60" x2="151" y2="60" stroke="#0284C7" stroke-width="2"/>' +
            '<text x="128" y="53" text-anchor="middle" font-size="12" font-weight="800" fill="#0284C7">' + val + ' ' + u + '</text>') +
        '<text x="97" y="72" font-size="11" font-weight="800" fill="#1E293B">O</text>' +
      '</svg>';
    },

    // 3. 半圓 / 四分一圓 / 跑道
    semiOrTrack: function (kind, rOrD, straightLen, unit) {
      var u = unit || 'cm';
      if (kind === 'semi_d' || kind === 'semi_r') {
        var lbl = kind === 'semi_d' ? ('Диаметр ' + rOrD + ' ' + u) : ('Радиус ' + rOrD + ' ' + u);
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
        '<text x="140" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Прямой участок ' + straightLen + ' ' + u + '</text>' +
        '<text x="140" y="60" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">Ширина (диаметр) ' + rOrD + ' ' + u + '</text>' +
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
          '<text x="64" y="28" font-size="10.5" font-weight="800" fill="#DC2626">Радиус большого круга ' + big + u + '</text>' +
        '</svg>';
      }
      return '<svg viewBox="0 0 180 120" width="168" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="44" y="14" width="84" height="84" fill="#CBD5E1" stroke="#1E293B" stroke-width="2"/>' +
        '<circle cx="86" cy="56" r="42" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.8"/>' +
        '<text x="86" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Сторона квадрата ' + big + ' ' + u + '</text>' +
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
        '<text x="' + (x0 - 4) + '" y="14" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">Расстояние(' + (dUnit || 'km') + ')</text>' +
        '<text x="' + (x0 + w / 2) + '" y="126" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">Время(' + (tUnit || 'ч') + ')</text>' +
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
          '<text x="' + (cx - 34) + '" y="' + (cy + 30) + '" font-size="12" font-weight="900" fill="#DC2626">невыпуклый угол a</text>' +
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Продажи') + '</text>' +
      '</svg>';
    },

    // 10. 圓柱展開圖 / 立體截面
    cylinderNet: function (d, h) {
      return '<svg viewBox="0 0 260 118" width="245" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="52" y="34" width="144" height="50" fill="#E0F2FE" stroke="#1E293B" stroke-width="1.8"/>' +
        '<circle cx="124" cy="18" r="15" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.6"/>' +
        '<circle cx="124" cy="100" r="15" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.6"/>' +
        '<line x1="109" y1="18" x2="139" y2="18" stroke="#DC2626" stroke-width="1.5"/>' +
        '<text x="148" y="21" font-size="10.5" font-weight="800" fill="#DC2626">Диаметр ' + d + ' cm</text>' +
        '<text x="204" y="63" font-size="10.5" font-weight="800" fill="#0F172A">Высота ' + h + ' cm</text>' +
        '<text x="124" y="63" text-anchor="middle" font-size="11" font-weight="800" fill="#0369A1">Боковая грань (прямоугольник)</text>' +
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
  root.LM_MATH_BANKS_BY_LANG = root.LM_MATH_BANKS_BY_LANG || {}; root.LM_MATH_BANKS_BY_LANG['ru'] = root.LM_MATH_BANKS_BY_LANG['ru'] || {};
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
      var vals = [tens, ones], lbls = ['Дес.', 'Ед.'];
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
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="37" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">' + (objName || 'восковой мелок') + '</text>' +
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
        '<text x="14" y="14" font-size="10" font-weight="800" fill="#0284C7">← Лево</text>' +
        '<text x="270" y="14" text-anchor="end" font-size="10" font-weight="800" fill="#DC2626">Право →</text>' +
        cells +
      '</svg>';
    },

    // 9. 精簡月曆表（3 星期顯示 1–14 日，清晰易讀）
    miniCal: function (title, startDow) {
      var dows = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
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
  var B = root.LM_MATH_BANKS_BY_LANG['ru'];
  B.P1 = B.P1 || {};

  // =========================================================================
  // 01. MATH-P1-01-NUM20：1 至 20 的認識（順倒數與單雙數，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-01-NUM20'] = [
    function () { // T01 看十格盒點數（11–19，附 SVG）
      var n = H.ri(11, 19);
      return H.mkQ(1, 'Посмотри на рамку на 10 клеток на рисунке. Сколько всего точек?',
        n + ' шт.', [(n + 1) + ' шт.', (n - 1) + ' шт.', (n - 10) + ' шт.'],
        'В левой рамке заполнено 10 шт., в правой рамке — ' + (n - 10) + ' шт., всего ' + n + ' шт.',
        { mode: 'fill', svg: H.SVG1.tenFrame(n) });
    },
    function () { // T02 順數填漏空（1–20）
      var start = H.ri(8, 16);
      return H.mkQ(1, 'Заполни пропуск при счёте в прямом порядке: ' + start + ', ' + (start + 1) + ', □, ' + (start + 3) + ', какое число должно быть вместо □?',
        String(start + 2), [String(start + 1), String(start + 3), String(start + 4)],
        'Прибавляем по 1 в прямом порядке: ' + (start + 1) + ' — дальше идёт ' + (start + 2) + '。', { mode: 'fill' });
    },
    function () { // T03 倒數填漏空
      var start = H.ri(12, 20);
      return H.mkQ(1, 'Заполни пропуск при счёте в обратном порядке: ' + start + ', ' + (start - 1) + ', ' + (start - 2) + ', □. Какое число должно быть вместо □?',
        String(start - 3), [String(start - 1), String(start - 4), String(start + 1)],
        'Считаем в обратном порядке, каждый раз вычитая 1, получаем ' + (start - 3) + '。', { mode: 'fill' });
    },
    function () { // T04 辨認單數（附十格盒概念）
      var odd = H.pick([7, 9, 11, 13, 15, 17, 19]);
      return H.mkQ(1, 'Какое из следующих чисел «нечётное»?',
        String(odd), [String(odd + 1), String(odd - 1), String(odd === 19 ? 14 : odd + 3)],
        'Если разложить по 2 и остаётся 1 лишний, это нечётное число (оканчивается на 1, 3, 5, 7, 9), поэтому ' + odd + ' — нечётное число.', { mode: 'mc' });
    },
    function () { // T05 辨認雙數
      var even = H.pick([6, 8, 10, 12, 14, 16, 18, 20]);
      return H.mkQ(1, 'Какое из следующих чисел «чётное»?',
        String(even), [String(even - 1), String(even === 20 ? 17 : even + 1), String(even === 6 ? 9 : even - 3)],
        'Если разложить по 2 и ничего не остаётся, это чётное число (оканчивается на 0, 2, 4, 6, 8), поэтому ' + even + ' — чётное число.', { mode: 'mc' });
    },
    function () { // T06 兩個兩個順數（雙數跳數）
      var start = H.pick([4, 6, 8, 10, 12]);
      return H.mkQ(1, 'Считаем по 2 в прямом порядке: ' + start + ', ' + (start + 2) + ', ' + (start + 4) + ', □. Какое число должно быть вместо □?',
        String(start + 6), [String(start + 5), String(start + 8), String(start + 7)],
        'Каждый раз прибавляем 2: ' + (start + 4) + ' + 2 = ' + (start + 6) + '。', { mode: 'fill' });
    },
    function () { // T07 兩個兩個順數（單數跳數）
      var start = H.pick([3, 5, 7, 9, 11]);
      return H.mkQ(1, 'Заполни пропуски, следуя ряду нечётных чисел: ' + start + ', ' + (start + 2) + ', ' + (start + 4) + ', □. Какое число должно быть вместо □?',
        String(start + 6), [String(start + 5), String(start + 7), String(start + 8)],
        'Каждое следующее нечётное число на 2 больше: ' + (start + 4) + ' + 2 = ' + (start + 6) + '。', { mode: 'fill' });
    },
    function () { // T08 比較兩數大小（20 以內）
      var a = H.ri(11, 16), b = a + H.ri(2, 4);
      return H.mkQ(1, 'Среди четырёх чисел « ' + a + ', ' + b + ', 9, ' + (a - 2) + ' » какое число САМОЕ БОЛЬШОЕ?',
        String(b), [String(a), '9', String(a - 2)],
        'Чем дальше число при прямом счёте, тем оно больше, поэтому ' + b + ' — самое большое.', { mode: 'mc' });
    },
    function () { // T09 找相鄰的「前面一個數」和「後面一個數」
      var n = H.ri(11, 19);
      return H.mkQ(1, 'Какие два соседних числа стоят сразу перед и после числа « ' + n + ' »?',
        (n - 1) + ' и ' + (n + 1), [(n - 2) + ' и ' + (n + 2), n + ' и ' + (n + 1), (n - 1) + ' и ' + (n + 2)],
        'Предыдущее число — ' + n + ' − 1 = ' + (n - 1) + ', а следующее число — ' + n + ' + 1 = ' + (n + 1) + '。', { mode: 'mc' });
    },
    function () { // T10 1 個十和幾個一組成 11–19
      var u = H.ri(2, 9);
      return H.mkQ(1, '1 десяток и ' + u + ' ед. вместе — какое это число?',
        String(10 + u), [String(u * 10 + 1), String(1 + u), String(20 - u)],
        '10 + ' + u + ' = ' + (10 + u) + '。', { mode: 'fill' });
    },
    function () { // T11 20 裏面有幾個十
      return H.mkQ(1, 'Из скольких десятков состоит число «20»?',
        '2 десятка', ['20 десятков', '1 десяток', '10 десятков'],
        '10 + 10 = 20, поэтому 20 состоит из 2 десятков.', { mode: 'mc' });
    },
    function () { // T12 中國數字讀寫 11–19
      var pack = H.pick([['14', 'четырнадцать', 'сорок', 'один-десять-четыре', 'одиннадцать'], ['17', 'семнадцать', 'семьдесят', 'один-семь', 'одиннадцать'], ['19', 'девятнадцать', 'девяносто', 'один-девять', 'двенадцать']]);
      return H.mkQ(1, 'Запиши число « ' + pack[0] + ' » словами:',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[0] + ' читается как « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 數一數介乎 A 與 B 之間有幾個單數／雙數
      return H.mkQ(2, 'Сколько всего «чётных чисел» от 1 до 10 (включая 1 и 10)?',
        '5 чисел', ['4 числа', '6 чисел', '10 чисел'],
        'Чётные числа: 2, 4, 6, 8, 10 — ровно 5 чисел!',
        { mode: 'fill', trap: 'Пропущено последнее чётное число 10 в промежутке' });
    },
    function () { // T14 [陷阱] 「比 15 大、比 19 小」的單數是哪一個？
      return H.mkQ(2, 'Есть число, которое больше 15, но меньше 19, и оно «нечётное». Что это за число?',
        '17', ['16', '18', '15'],
        'Между 15 и 19 находятся числа 16, 17, 18, и только 17 из них нечётное!',
        { mode: 'fill', trap: 'Отбор чётных/нечётных чисел в заданном промежутке по нескольким условиям' });
    },
    function () { // T15 [陷阱] 區分「基數（共有幾個）」與「序數（第幾個）」！（附十格盒／排隊概念）
      return H.mkQ(2, '8 детей встали в очередь за мороженым. Саша стоит «5-м». Сколько детей стоит ПЕРЕД Сашей?',
        '4 ребёнка', ['5 детей', '3 ребёнка', '8 детей'],
        'Быть 5-м означает, что впереди стоят 5 - 1 = 4 ребёнка (1-й, 2-й, 3-й и 4-й)!',
        { mode: 'fill', trap: 'Перед стоящим на N-м месте находятся N - 1 человек' });
    },
    function () { // T16 [陷阱] 排隊後面有幾人（共 12 人排第 5，後面有 12－5 ＝ 7 人！）
      var tot = H.ri(11, 15), pos = H.ri(4, 7), behind = tot - pos;
      return H.mkQ(2, tot + ' детей встали в очередь. Если считать с начала, Аня стоит ' + pos + ' -й. Сколько детей стоит ПОСЛЕ Ани?',
        behind + ' чел.', [(behind + 1) + ' чел.', (pos - 1) + ' чел.', pos + ' чел.'],
        'Вычтем Аню и стоящих перед ней ' + pos + ' чел.: ' + tot + ' − ' + pos + ' = ' + behind + ' чел.!',
        { mode: 'fill', trap: 'Число людей позади = всего минус место в очереди' });
    },
    function () { // T17 [陷阱] 兩個兩個倒數（如 18、16、14、□）
      var start = H.pick([16, 18, 20]);
      return H.mkQ(2, 'Считай двойками В ОБРАТНОМ ПОРЯДКЕ: ' + start + ', ' + (start - 2) + ', ' + (start - 4) + ', □. Какое число должно быть вместо □?',
        String(start - 6), [String(start - 5), String(start - 2 + 4), String(start - 8)],
        'При обратном счёте каждый раз вычитаем 2: ' + (start - 4) + ' − 2 = ' + (start - 6) + ' (осторожно, не прибавляй 2, как при прямом счёте!).',
        { mode: 'fill', trap: 'Счёт шагами в обратном порядке перепутан с прямым счётом' });
    },
    function () { // T18 [陷阱] 排序：四個數由【大至小】排（全對才給分）
      return H.mkQ(2, 'Расположи числа «13, 9, 20, 16» ОТ БОЛЬШЕГО К МЕНЬШЕМУ (балл даётся только за полностью верный порядок):',
        '20 ＞ 16 ＞ 13 ＞ 9', ['9 ＜ 13 ＜ 16 ＜ 20', '20 ＞ 13 ＞ 16 ＞ 9', '16 ＞ 20 ＞ 13 ＞ 9'],
        'От большего к меньшему: 20 > 16 > 13 > 9 (внимательно: в задании требуется от большего к меньшему!).',
        { mode: 'mc', trap: 'Не замечено направление «от большего к меньшему»' });
    },
    function () { // T19 [高階] 排隊求總人數（前面有 a 人、後面有 b 人，勿忘加主角自己 1 人！）
      var front = H.ri(4, 7), back = H.ri(5, 8), tot = front + back + 1;
      return H.mkQ(3, '(Задача на смекалку) Дети выстроились в очередь за наградой. Перед Димой стоит ' + front + ' ребят, а после него — ' + back + ' ребят. Сколько ВСЕГО учеников в этой очереди? (Не забудь посчитать и самого Диму!)',
        tot + ' чел.', [(front + back) + ' чел.', (front + back - 1) + ' чел.', (tot + 1) + ' чел.'],
        front + ' + ' + back + ' + 1 (сам Дима) = ' + tot + ' чел.!',
        { mode: 'word', trap: 'При подсчёте всех в очереди забыли прибавить самого участника' });
    },
    function () { // T20 [高階] 從左數排第 a、從右數排第 b 求總人數（減去重複算的主角 1 次！）
      var L = H.ri(5, 8), R = H.ri(4, 7), tot = L + R - 1;
      return H.mkQ(3, '(Задача на смекалку) Ученики встали в один ряд для фото. Если считать слева, Маша стоит ' + L + ' -й, а если считать справа — Маша стоит ' + R + ' -й. Сколько всего учеников в этом ряду? (Осторожно: Машу посчитали дважды!)',
        tot + ' чел.', [(L + R) + ' чел.', (L + R + 1) + ' чел.', (tot - 1) + ' чел.'],
        L + ' + ' + R + ' − 1 = ' + tot + ' чел. (Машу посчитали лишний раз, нужно вычесть 1!).',
        { mode: 'word', trap: 'При сложении порядковых номеров слева и справа нужно вычесть 1 за дважды посчитанного человека' });
    }
  ];

  // =========================================================================
  // 02. MATH-P1-02-BONDS：數的組合與分解（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-02-BONDS'] = [
    function () { // T01 10 的分與合（湊十好朋友！）
      var a = H.ri(2, 8), b = 10 - a;
      return H.mkQ(1, 'Разбей 10 на две части: 10 можно разбить на ' + a + ' и □. Чему равно □?',
        String(b), [String(b + 1), String(b - 1), String(a)],
        a + ' и ' + b + ' составляют 10.', { mode: 'fill' });
    },
    function () { // T02 10 以內合成（a 和 b 合成幾）
      var a = H.ri(3, 6), b = H.ri(2, 4), tot = a + b;
      return H.mkQ(1, a + ' и ' + b + ' вместе составляют сколько?',
        String(tot), [String(tot + 1), String(tot - 1), String(Math.abs(a - b) || 2)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T03 10 以內分解（tot 分成 a 和 □）
      var tot = H.ri(7, 9), a = H.ri(2, tot - 2), b = tot - a;
      return H.mkQ(1, tot + ' можно разбить на ' + a + ' и сколько?',
        String(b), [String(b + 1), String(b - 1), String(tot + a)],
        tot + ' − ' + a + ' = ' + b + '。', { mode: 'fill' });
    },
    function () { // T04 11 至 18 的分解
      var tot = H.ri(11, 17), a = H.ri(4, 9), b = tot - a;
      return H.mkQ(1, tot + ' можно разбить на ' + a + ' и сколько?',
        String(b), [String(b + 1), String(b - 1), String(b + 2)],
        a + ' + ' + b + ' = ' + tot + ', поэтому разбивается на ' + a + ' и ' + b + '。', { mode: 'fill' });
    },
    function () { // T05 雙數拆成兩個相同的數（如 14 ＝ 7 和 7）
      var half = H.ri(4, 9), tot = half * 2;
      return H.mkQ(1, tot + ' можно разделить поровну на два одинаковых числа: ' + tot + ' = □ + □. Чему равно □?',
        String(half), [String(half + 1), String(half - 1), String(tot - 2)],
        half + ' + ' + half + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T06 10 加上個位數的組合
      var u = H.ri(3, 8);
      return H.mkQ(1, '10 и ' + u + ' вместе составляют сколько?',
        String(10 + u), [String(10 - u), String(u * 10), String(11 + u)],
        '10 + ' + u + ' = ' + (10 + u) + '。', { mode: 'fill' });
    },
    function () { // T07 蘋果分裝兩個籃子
      var tot = H.ri(9, 14), a = H.ri(3, 6), b = tot - a;
      return H.mkQ(1, 'Есть ' + tot + ' яблок, их разложили в красную и жёлтую корзины. В красную положили ' + a + ' шт. Сколько яблок положили в жёлтую корзину?',
        b + ' шт.', [(b + 1) + ' шт.', (b - 1) + ' шт.', (tot + a) + ' шт.'],
        tot + ' разбивается на ' + a + ' и ' + b + ', значит, в жёлтой корзине ' + b + ' шт.', { mode: 'fill' });
    },
    function () { // T08 辨認哪一組合成指定數
      var tot = H.pick([12, 13, 15, 16]), a = H.ri(5, 8), b = tot - a;
      return H.mkQ(1, 'Какая из следующих пар чисел в сумме равна « ' + tot + '"?',
        a + ' и ' + b, [a + ' и ' + (b + 1), (a - 1) + ' и ' + b, (a + 1) + ' и ' + (b + 1)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'mc' });
    },
    function () { // T09 看十格盒找還差多少粒才湊滿 10（附 SVG）
      var n = H.ri(3, 8), need = 10 - n;
      return H.mkQ(1, 'Посмотри на рамку на 10 клеток: в ней уже есть ' + n + ' кружков. Сколько ещё нужно добавить, чтобы заполнить все 10 клеток?',
        need + ' шт.', [n + ' шт.', (need + 1) + ' шт.', (need - 1) + ' шт.'],
        'Посчитай пустые клетки (или вычисли 10 - ' + n + ')= ' + need + ' шт.',
        { mode: 'fill', svg: H.SVG1.tenFrame(n) });
    },
    function () { // T10 18 拆成 9 和 9
      var a = H.ri(6, 9), b = H.ri(6, 9), tot = a + b;
      return H.mkQ(1, a + ' и ' + b + ' вместе — сколько это?',
        String(tot), [String(tot - 1), String(tot + 1), String(tot - 2)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T11 連續拆兩份中的其中一份
      var tot = 15, a = H.ri(6, 9), b = tot - a;
      return H.mkQ(1, '15 конфет разделили между братом и сестрой. Брат получил ' + a + ' шт. Сколько конфет досталось сестре?',
        b + ' шт.', [(b + 1) + ' шт.', (b - 1) + ' шт.', (tot + a) + ' шт.'],
        '15 разбивается на ' + a + ' и ' + b + ', значит, сестре досталось ' + b + ' шт.', { mode: 'fill' });
    },
    function () { // T12 判斷哪一組不能合成 10
      return H.mkQ(1, 'Какая из следующих пар чисел НЕ даёт в сумме 10?',
        '4 и 7', ['3 и 7', '2 и 8', '4 и 6'],
        '4 + 7 = 11 ≠ 10, а остальные три пары дают в сумме 10.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 把數分成 3 份（12 ＝ 3 ＋ 4 ＋ □）
      var tot = H.ri(12, 16), a = H.ri(3, 5), b = H.ri(3, 5), c = tot - a - b;
      return H.mkQ(2, 'Разбей ' + tot + ' на три части: ' + a + ', ' + b + ' и □. Какое число нужно вписать в клеточку □?',
        String(c), [String(tot - a), String(a + b), String(c + 1)],
        'Сначала сложим две известные части: ' + a + ' + ' + b + ' = ' + (a + b) + '; третья часть = ' + tot + ' − ' + (a + b) + ' = ' + c + '。',
        { mode: 'fill', trap: 'При разложении на три части забыли вычесть вторую часть' });
    },
    function () { // T14 [陷阱] 「5 分成兩份（每份至少 1）」共有幾種分法（計次序 vs 不計次序清楚說明）
      return H.mkQ(2, '6 конфет делят между старшим и младшим братьями (каждый должен получить хотя бы 1 конфету). Сколькими разными способами это можно сделать?',
        '5 способами (1 и 5, 2 и 4, 3 и 3, 4 и 2, 5 и 1)', ['3 способами', '6 способами', '4 способами'],
        'Старший брат может взять 1, 2, 3, 4 или 5 конфет — всего 5 способов!',
        { mode: 'mc', trap: 'Учёт всех упорядоченных способов раздачи двум людям' });
    },
    function () { // T15 [陷阱] 單數能不能平均分成兩個相等的整數？
      var odd = H.pick([9, 11, 13, 15]);
      return H.mkQ(2, 'Можно ли ' + odd + ' шариков разделить поровну между двумя людьми (не разрезая шарики), чтобы у обоих было одинаковое количество?',
        'Нельзя, потому что ' + odd + ' — нечётное число, при делении пополам обязательно останется 1 лишний шарик',
        ['Можно, каждый получит по ' + Math.floor(odd / 2) + ' шт. без остатка', 'Можно, потому что любое число больше 10 делится пополам', 'Можно, каждый получит по 5 шариков'],
        'Только чётное число можно разделить на два равных целых числа; у нечётного всегда остаётся 1!',
        { mode: 'mc', trap: 'Нечётное число нельзя разделить нацело на две равные части' });
    },
    function () { // T16 [陷阱] 拆數橋接：從 16 倒扣求原來拆前的數
      var a = H.ri(6, 9), b = H.ri(5, 8), tot = a + b;
      return H.mkQ(2, 'Число можно разбить на ' + a + ' и ' + b + '. Если разбить его по-другому — на 10 и □, чему равно число в клеточке □?',
        String(tot - 10), [String(tot), String(a), String(b)],
        'Изначально это число равно ' + a + ' + ' + b + ' = ' + tot + ', поэтому при разбиении на 10 и ' + (tot - 10) + '!',
        { mode: 'fill', trap: 'Сначала найти исходное число, затем разбить его заново' });
    },
    function () { // T17 [陷阱] 0 參與的組合（8 可以分成 8 和 0）
      var n = H.ri(6, 12);
      return H.mkQ(2, 'В коробке было ' + n + ' карандашей, их все разложили в красный и синий мешочки. Если в красный положили ' + n + ' шт., то сколько карандашей в синем мешочке?',
        '0 шт.', ['1 шт.', n + ' шт.', (n - 1) + ' шт.'],
        n + ' можно разбить на ' + n + ' и 0, значит, синий мешочек пуст (0 шт.).',
        { mode: 'fill', trap: 'Состав числа с участием 0' });
    },
    function () { // T18 [陷阱] 兩盒蘋果一盒多 2 個（和差初步：10 拆成 6 和 4！）
      return H.mkQ(2, '10 конфет разделили между Сашей и Аней так, чтобы у Саши было «на 2 конфеты больше», чем у Ани. Сколько конфет получил каждый?',
        'У Саши 6 конфет, у Ани 4 конфеты', ['У Саши 7 конфет, у Ани 3 конфеты', 'У Саши 5 конфет, у Ани 5 конфет', 'У Саши 8 конфет, у Ани 2 конфеты'],
        '6 + 4 = 10 и 6 - 4 = 2 — оба условия выполнены!',
        { mode: 'mc', trap: 'Разложение числа по условию (сумма 10 и разность 2)' });
    },
    function () { // T19 [高階] 12 拆成三個連續整數（3＋4＋5 ＝ 12！）
      var pack = H.pick([[9, '2, 3, 4', '1, 3, 5', '2, 2, 5', '3, 3, 3'], [12, '3, 4, 5', '2, 4, 6', '4, 4, 4', '2, 5, 5'], [15, '4, 5, 6', '3, 5, 7', '5, 5, 5', '3, 4, 8']]);
      return H.mkQ(3, '(Задача на смекалку) « ' + pack[0] + ' » разложить в сумму трёх «последовательных целых чисел» (отличающихся на 1). Какие это три числа?',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[1] + ' идут подряд с разницей в 1, и в сумме как раз дают ' + pack[0] + '!',
        { mode: 'mc', trap: 'Разложение на три последовательных целых числа' });
    },
    function () { // T20 [高階] 雙重數字樹填數（A＋B＝13，B＋C＝11，知 B＝6 求 A＋C）
      var b = H.ri(4, 7), a = H.ri(4, 8), c = H.ri(3, 7);
      return H.mkQ(3, '(Задача на смекалку) Известно, что ☆ + ● = ' + (a + b) + '，● + ▲ = ' + (b + c) + ', а ● = ' + b + '. Чему равно ☆ + ▲?',
        String(a + c), [String(a), String(c), String(a + b + c)],
        '☆ = ' + (a + b) + ' − ' + b + ' = ' + a + '；▲ = ' + (b + c) + ' − ' + b + ' = ' + c + '；☆ + ▲ = ' + a + ' + ' + c + ' = ' + (a + c) + '!',
        { mode: 'word', trap: 'Двухшаговая подстановка символов' });
    }
  ];

  // =========================================================================
  // 03. MATH-P1-03-ADD20：18 以內的加減法（湊十法與破十法，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-03-ADD20'] = [
    function () { // T01 9 加幾（湊十法）
      var b = H.ri(3, 9), ans = 9 + b;
      return H.mkQ(1, 'Вычисли: 9 + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Дополнение до 10: разложим ' + b + ' на 1 и ' + (b - 1) + '，9 + 1 = 10，10 + ' + (b - 1) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 8 加幾或 7 加幾（進位加）
      var a = H.pick([7, 8]), b = H.ri(5, 9), ans = a + b;
      return H.mkQ(1, 'Вычисли: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Дополнение до 10: ' + a + ' + ' + (10 - a) + ' = 10, плюс ' + (b - (10 - a)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 十幾減 9（破十法）
      var a = H.ri(11, 18), ans = a - 9;
      return H.mkQ(1, 'Вычисли: ' + a + ' − 9 =',
        String(ans), [String(ans + 1), String(ans - 1), String(ans + 2)],
        'Вычитание через 10: разложим ' + a + ' на 10 и ' + (a - 10) + '，10 − 9 = 1，1 + ' + (a - 10) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 十幾減 8 或減 7（破十法）
      var b = H.pick([7, 8]), a = H.ri(11, 16), ans = a - b;
      return H.mkQ(1, 'Вычисли: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(ans + 2)],
        'Вычитание через 10: 10 - ' + b + ' = ' + (10 - b) + ', плюс единицы ' + (a - 10) + ' равно ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 十幾減 6 或減 5（退位減）
      var b = H.pick([5, 6]), a = H.ri(11, 14), ans = a - b;
      return H.mkQ(1, 'Вычисли: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(a + b)],
        a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 不進位加法（如 12 ＋ 5）
      var a = H.ri(11, 15), b = H.ri(2, 18 - a), ans = a + b;
      return H.mkQ(1, 'Вычисли: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(a - b)],
        'Складываем единицы: ' + (a - 10) + ' + ' + b + ' = ' + (ans - 10) + ', прибавляем 10, получаем ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 不退位減法（如 17 － 4）
      var a = H.ri(14, 18), b = H.ri(2, a - 11), ans = a - b;
      return H.mkQ(1, 'Вычисли: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(a - 10 - b)],
        'Вычитаем единицы, десяток 1 остаётся: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 連加（先湊 10 再加第三數）
      var a = H.ri(3, 8), c = 10 - a, b = H.ri(4, 8), ans = 10 + b;
      return H.mkQ(1, 'Вычисли: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Сначала считаем ' + a + ' + ' + c + ' = 10, плюс ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 連減（先減至 10 再減）
      var a = H.ri(13, 18), b = a - 10, c = H.ri(3, 7), ans = 10 - c;
      return H.mkQ(1, 'Вычисли: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 1), String(ans + 2), String(10 + c)],
        'Сначала считаем ' + a + ' − ' + b + ' = 10, затем 10 - ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 湊十法步驟填空
      var b = H.ri(4, 8);
      return H.mkQ(1, 'При вычислении 8 + ' + b + ' способом «дополнение до 10», на какие два числа нужно разложить ' + b + ' , чтобы дополнить 8 до 10?',
        '2 и ' + (b - 2), ['1 и ' + (b - 1), '3 и ' + (b - 3), '8 и ' + b],
        'Чтобы дополнить 8 до 10, нужно прибавить 2, поэтому разложим ' + b + ' на 2 и ' + (b - 2) + '。', { mode: 'mc' });
    },
    function () { // T11 購物合共（生活應用）
      var a = H.ri(6, 9), b = H.ri(5, 8), tot = a + b;
      return H.mkQ(1, H.pick(H.NAMES) + ' имела ' + a + ' конфет, мама дала ей ещё ' + b + ' конфет. Сколько всего конфет у неё теперь?',
        tot + ' шт.', [(tot - 1) + ' шт.', (tot + 1) + ' шт.', Math.abs(a - b) + ' шт.'],
        a + ' + ' + b + ' = ' + tot + ' шт.', { mode: 'fill' });
    },
    function () { // T12 吃去後剩下（生活應用）
      var a = H.ri(13, 17), b = H.ri(6, 9), rem = a - b;
      return H.mkQ(1, 'На тарелке было ' + a + ' печений, щенок съел ' + b + ' шт. Сколько печений осталось на тарелке?',
        rem + ' шт.', [(rem + 1) + ' шт.', (rem - 1) + ' шт.', (a + b) + ' шт.'],
        a + ' − ' + b + ' = ' + rem + ' шт.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 求未知加數（8 ＋ □ ＝ 15）
      var a = H.ri(6, 9), x = H.ri(5, 9), tot = a + x;
      return H.mkQ(2, 'Заполни пропуск: ' + a + ' + □ = ' + tot + ', какое число нужно вписать в клеточку □?',
        String(x), [String(x + 1), String(x - 1), String(tot + a)],
        '□ = ' + tot + ' − ' + a + ' = ' + x + '。', { mode: 'fill', trap: 'Нахождение неизвестного слагаемого вычитанием' });
    },
    function () { // T14 [陷阱] 求未知減數（15 － □ ＝ 7）
      var x = H.ri(5, 9), b = H.ri(4, 8), a = x + b;
      return H.mkQ(2, 'Заполни пропуск: ' + a + ' − □ = ' + b + ', какое число нужно вписать в клеточку □? (Осторожно: не используй сложение по ошибке!)',
        String(x), [String(a + b), String(x + 1), String(x - 1)],
        'Вычитаемое = ' + a + ' − ' + b + ' = ' + x + '。', { mode: 'fill', trap: 'Ошибка: сложение при поиске неизвестного вычитаемого' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 5，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(13, 17), diff = H.ri(5, 8), b = a - diff;
      return H.mkQ(2, p[0] + ' Есть ' + a + ' наклеек (по сравнению с тем, сколько имеет ' + p[1] + ', «больше» на ' + diff + ' шт.). ' + p[1] + ' сколько наклеек имеет?',
        b + ' шт.', [(a + diff) + ' шт.', (b + 1) + ' шт.', (b - 1) + ' шт.'],
        p[0] + ' имеет больше, значит ' + p[1] + ' имеет меньше: ' + a + ' − ' + diff + ' = ' + b + ' шт. (видя слово «больше», не спеши складывать!).',
        { mode: 'fill', trap: 'Обратное сравнение: слово «больше» требует вычитания' });
    },
    function () { // T16 [陷阱] 逆向比較（「甲比乙少 6，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(6, 9), diff = H.ri(5, 8), b = a + diff;
      return H.mkQ(2, p[0] + ' Есть ' + a + ' цветных карандашей (по сравнению с тем, сколько имеет ' + p[1] + ', «меньше» на ' + diff + ' шт.). ' + p[1] + ' сколько цветных карандашей имеет?',
        b + ' шт.', [Math.abs(a - diff) + ' шт.', (b - 1) + ' шт.', (b + 1) + ' шт.'],
        p[0] + ' имеет меньше, значит ' + p[1] + ' имеет больше: ' + a + ' + ' + diff + ' = ' + b + ' шт. (видя слово «меньше», не спеши вычитать!).',
        { mode: 'fill', trap: 'Обратное сравнение: слово «меньше» требует сложения' });
    },
    function () { // T17 [陷阱] 多餘資訊干擾（水果混入玩具）
      var a = H.ri(6, 9), b = H.ri(5, 8), c = H.ri(4, 7), tot = a + b;
      return H.mkQ(2, 'На столе лежат ' + a + ' яблок, ' + b + ' апельсинов и ' + c + ' игрушечных машинок. Сколько всего 【фруктов】 на столе?',
        tot + ' шт.', [(tot + c) + ' шт.', (a + c) + ' шт.', (b + c) + ' шт.'],
        'Игрушечные машинки — не фрукты! Всего фруктов: ' + a + ' + ' + b + ' = ' + tot + ' шт.',
        { mode: 'fill', trap: 'Лишние данные (отвлекающая информация)' });
    },
    function () { // T18 [陷阱] 兩邊等式平衡（8 ＋ 7 ＝ 9 ＋ □）
      var a = 8, b = H.ri(5, 8), sum = a + b, c = 9, x = sum - c;
      return H.mkQ(2, 'Уравняй левую и правую части: ' + a + ' + ' + b + ' = ' + c + ' + □. Какое число нужно вписать в клеточку □?',
        String(x), [String(sum), String(x + 1), String(x - 1)],
        'Левая часть = ' + sum + ', правая часть ' + c + ' + □ = ' + sum + ' → □ = ' + x + ' (нельзя просто вписать сумму ' + sum + ' прямо в □!).',
        { mode: 'fill', trap: 'Баланс равенства: сумма слева ошибочно вписана справа' });
    },
    function () { // T19 [高階] 巴士上落客加減混合（列式應用題）
      var start = H.ri(12, 16), off = H.ri(5, 8), on = H.ri(4, 7), ans = start - off + on;
      return H.mkQ(3, '(Текстовая задача) В школьном автобусе ехало ' + start + ' учеников. На остановке вышли ' + off + ' чел., а затем вошли ' + on + ' чел. Сколько учеников стало в автобусе?',
        ans + ' чел.', [(start - off) + ' чел.', (start + off + on) + ' чел.', (ans + 1) + ' чел.'],
        start + ' − ' + off + ' + ' + on + ' = ' + (start - off) + ' + ' + on + ' = ' + ans + ' чел.',
        { mode: 'word', trap: 'Двухшаговая задача: сначала вычитание, потом сложение' });
    },
    function () { // T20 [高階] 倒推原來有多少顆糖
      var eaten = H.ri(6, 9), left = H.ri(5, 8), orig = eaten + left;
      return H.mkQ(3, '(Задача на смекалку) Саша съел ' + eaten + ' клубничек, и на тарелке осталось ' + left + ' шт. Сколько клубничек было на тарелке 【сначала】?',
        orig + ' шт.', [Math.abs(eaten - left) + ' шт.', (orig - 1) + ' шт.', (orig + 1) + ' шт.'],
        'Сложим съеденные и оставшиеся: ' + eaten + ' + ' + left + ' = ' + orig + ' шт. (видя «съел», не спеши вычитать!).',
        { mode: 'word', trap: 'Обратный ход: поиск исходного количества сложением' });
    }
  ];

  // =========================================================================
  // 04. MATH-P1-04-ZERO：0 的認識（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-04-ZERO'] = [
    function () { // T01 0 表示「沒有」
      return H.mkQ(1, 'На тарелке было 5 печений, все их съели. Сколько печений осталось на тарелке?',
        '0 шт.', ['1 шт.', '5 шт.', '10 шт.'],
        'Всё съели, значит «ничего не осталось», это обозначается цифрой 0.', { mode: 'fill' });
    },
    function () { // T02 任何數加 0 不變
      var a = H.ri(6, 18);
      return H.mkQ(1, 'Вычисли: ' + a + ' + 0 =',
        String(a), ['0', String(a + 1), String(a * 10)],
        'При сложении любого числа с 0 получается то же самое число ' + a + '。', { mode: 'fill' });
    },
    function () { // T03 0 加任何數不變
      var a = H.ri(5, 17);
      return H.mkQ(1, 'Вычисли: 0 + ' + a + ' =',
        String(a), ['0', '1', String(a - 1)],
        '0 + ' + a + ' = ' + a + '。', { mode: 'fill' });
    },
    function () { // T04 任何數減 0 不變
      var a = H.ri(6, 18);
      return H.mkQ(1, 'Вычисли: ' + a + ' − 0 =',
        String(a), ['0', String(a - 1), String(a + 1)],
        'Вычитание 0 означает, что ничего не забрали, ответ остаётся ' + a + '。', { mode: 'fill' });
    },
    function () { // T05 相同兩數相減得 0
      var a = H.ri(5, 19);
      return H.mkQ(1, 'Вычисли: ' + a + ' − ' + a + ' =',
        '0', ['1', String(a), String(a + a)],
        'При вычитании двух одинаковых чисел всегда получается 0.', { mode: 'fill' });
    },
    function () { // T06 0 在直尺上的意義（起點）
      return H.mkQ(1, 'Что означает отметка «0» на самом левом краю линейки?',
        '«Начало отсчёта» при измерении длины', ['Эта линейка сломана', 'Длина равна 10 см', 'Место, которое не нужно выравнивать'],
        'Кроме значения «ничего», на линейке 0 также означает «начало отсчёта» длины.', { mode: 'mc' });
    },
    function () { // T07 0 比所有正整數小
      return H.mkQ(1, 'Какое из четырёх чисел «0, 3, 1, 5» 【наименьшее】?',
        '0', ['1', '3', '5'],
        '0 меньше 1, поэтому 0 — наименьшее число.', { mode: 'mc' });
    },
    function () { // T08 0 ＋ 0 與 0 － 0
      return H.mkQ(1, 'Вычисли: 0 + 0 - 0 =',
        '0', ['1', '2', '3'],
        '0 плюс 0 минус 0 всё равно 0.', { mode: 'fill' });
    },
    function () { // T09 數線上 0 的後一個整數是 1
      return H.mkQ(1, 'Заполни пропуск по порядку: 0, □, 2, 3, 4. Какое число нужно вписать в клеточку □?',
        '1', ['0', '5', '10'],
        'Следующее число после 0 — это 1.', { mode: 'fill' });
    },
    function () { // T10 10 與 20 中「0」的作用（佔位！）
      return H.mkQ(1, 'Какую роль играет цифра «0» в разряде единиц числа «20»?',
        'Показывает отсутствие единиц и занимает разряд единиц (если убрать, получится 2!)',
        ['Никакой роли, её можно просто убрать', 'Означает 20 единиц', 'Означает, что не хватает 1'],
        '0 в разряде единиц служит «заполнителем разряда», чтобы 2 оставалась в десятках и означала 20.', { mode: 'mc' });
    },
    function () { // T11 0 是雙數！
      return H.mkQ(1, 'К каким числам в математике относится «0» — к нечётным или чётным?',
        'Чётное число', ['Нечётное число', 'И нечётное, и чётное', 'Число больше 1'],
        '0 делится на 2 без остатка и отстоит на 2 от 2, 4, 6, поэтому 0 — чётное число!', { mode: 'mc' });
    },
    function () { // T12 兩個相同數相減情境（付剛剛好錢，找回 0 元）
      var p = H.ri(8, 18);
      return H.mkQ(1, 'Ручка стоит ' + p + ' руб., Саша заплатил ровно ' + p + ' руб. Сколько сдачи должен дать продавец?',
        '0 руб.', ['1 руб.', p + ' руб.', '10 руб.'],
        p + ' − ' + p + ' = 0 руб.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 填括號使等式得 0（a － □ ＝ 0）
      var a = H.ri(7, 16);
      return H.mkQ(2, 'Заполни пропуск: ' + a + ' - □ = 0. Какое число нужно вписать в клеточку □?',
        String(a), ['0', '1', String(a - 1)],
        'Вычитая число из самого себя, получаем 0: ' + a + ' − ' + a + ' = 0 (не вписывай 0 по ошибке!).',
        { mode: 'fill', trap: 'Ошибка: вписан 0 в a - □ = 0' });
    },
    function () { // T14 [陷阱] 填括號（a － □ ＝ a）
      var a = H.ri(6, 15);
      return H.mkQ(2, 'Заполни пропуск: ' + a + ' − □ = ' + a + ', какое число нужно вписать в клеточку □?',
        '0', [String(a), '1', String(a - 1)],
        'Значение не меняется только при вычитании 0: ' + a + ' − 0 = ' + a + '。',
        { mode: 'fill', trap: 'Ошибка: вписано a в a - □ = a' });
    },
    function () { // T15 [陷阱] 「0」的溫度計意義（0°C 是冰點，不是沒有溫度！）
      return H.mkQ(2, 'Зимой температура на снежной горе показывает «0°C». Что это означает?',
        'Температура достигла нуля градусов, при котором замерзает вода (очень холодно)',
        ['Температуры вообще нет', 'Погода очень жаркая', 'Термометр сломался'],
        'Отметка 0°C на термометре — это точка замерзания (начало шкалы), а не «отсутствие температуры»!',
        { mode: 'mc', trap: '0 на термометре — точка отсчёта, а не «отсутствие»' });
    },
    function () { // T16 [陷阱] 比較「9 － 9」與「0 ＋ 1」
      return H.mkQ(2, 'Сравни «9 - 9» и «0 + 1». У какого выражения ответ больше?',
        '0 + 1 больше', ['9 - 9 больше', 'Они равны', 'Оба равны 0'],
        '9 - 9 = 0, а 0 + 1 = 1, поэтому 0 + 1 больше.',
        { mode: 'mc', trap: 'Сравнение результатов выражений с 0' });
    },
    function () { // T17 [陷阱] 連減至 0（12 － 5 － □ ＝ 0）
      var a = H.ri(11, 16), b = H.ri(4, 7), c = a - b;
      return H.mkQ(2, 'Заполни пропуск: ' + a + ' − ' + b + ' - □ = 0. Какое число нужно вписать в клеточку □?',
        String(c), ['0', String(b), String(a)],
        a + ' − ' + b + ' = ' + c + ', затем вычитаем ' + c + ' и как раз получится 0!',
        { mode: 'fill', trap: 'Ошибка при вычитании до 0' });
    },
    function () { // T18 [陷阱] 0 至 10 之間共有幾個數？（包含 0 和 10 是 11 個數！）
      return H.mkQ(2, 'Сколько всего целых чисел мы назовём, если посчитаем от «0» до «10» (включая 0 и 10)?',
        '11 чисел', ['10 чисел', '9 чисел', '12 чисел'],
        '0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 — здесь есть ещё и 0, поэтому всего 11 чисел!',
        { mode: 'fill', trap: 'При счёте от 0 до 10 пропущен сам 0' });
    },
    function () { // T19 [高階] 數字卡 0、3、5 組兩位數（0 不能放十位！）
      return H.mkQ(3, '(Задача на смекалку) Какое единственное двузначное число можно составить из карточек с цифрами «0» и «6»? Почему нельзя записать «06»?',
        'Можно составить только 60, потому что на месте десятков (первая цифра) в двузначном числе не может быть 0',
        ['Можно составить два двузначных числа: 60 и 06', 'Можно составить только 06', 'Нельзя составить ни одного двузначного числа'],
        'Запись «06» с нулём впереди — это на самом деле однозначное число 6, а не двузначное, поэтому можно составить только 60!',
        { mode: 'mc', trap: 'В двузначном числе в разряде десятков нельзя ставить 0' });
    },
    function () { // T20 [高階] 三籃球全部移走餘 0 計算
      var a = 7, b = 8, tot = a + b;
      return H.mkQ(3, '(Текстовая задача) В коробке было ' + a + ' красных мячей и ' + b + ' жёлтых мячей. Учитель физкультуры забрал все мячи на урок и положил обратно 0 мячей. Сколько мячей осталось в коробке и сколько всего мячей забрал учитель?',
        'Осталось 0, забрал ' + tot + ' шт.', ['Осталось ' + tot + ' , забрал 0', 'Осталось 0, забрал ' + a + ' шт.', 'Осталось 1, забрал ' + (tot - 1) + ' шт.'],
        'Всего мячей = ' + a + ' + ' + b + ' = ' + tot + ' мячей забрали полностью, осталось 0.',
        { mode: 'mc', trap: 'Двойной вопрос: сколько осталось и сколько всего забрали' });
    }
  ];

  // =========================================================================
  // 05. MATH-P1-05-NUM100：100 以內的數（20 種題型，附 2 柱算柱 SVG！）
  // =========================================================================
  B.P1['MATH-P1-05-NUM100'] = [
    function () { // T01 看兩柱算柱寫兩位數（附 SVG）
      var t = H.ri(2, 8), u = H.ri(0, 7), num = t * 10 + u;
      return H.mkQ(1, 'Посмотри на косточки на счётах на рисунке и запиши двузначное число, которое они обозначают:',
        String(num), [String(u * 10 + t), String(num + 10), String(num - 1)],
        'В разряде десятков ' + t + ' косточек, в разряде единиц ' + u + ' косточек, это обозначает ' + num + '。',
        { mode: 'fill', svg: H.SVG1.abacus2(t, u) });
    },
    function () { // T02 幾個十和幾個一合成兩位數
      var t = H.ri(3, 9), u = H.ri(1, 9), num = t * 10 + u;
      return H.mkQ(1, t + ' дес. и ' + u + ' ед. вместе — какое это число?',
        String(num), [String(u * 10 + t), String(t + u), String(num + 10)],
        (t * 10) + ' + ' + u + ' = ' + num + '。', { mode: 'fill' });
    },
    function () { // T03 指出十位和個位數字
      var t = H.ri(2, 9), u = (t % 9) + 1, num = t * 10 + u;
      return H.mkQ(1, 'В двузначном числе « ' + num + ' » какие цифры стоят в разряде десятков и в разряде единиц?',
        'В разряде десятков — ' + t + ', в разряде единиц — ' + u, ['В разряде десятков — ' + u + ', в разряде единиц — ' + t, 'В разряде десятков — ' + (t * 10) + ', в разряде единиц — ' + u, 'В разряде десятков — 1, в разряде единиц — ' + u],
        'Слева десятки (' + t + '), справа единицы (' + u + ')。', { mode: 'mc' });
    },
    function () { // T04 指出十位數字所代表的數值
      var t = H.ri(3, 9), u = (t % 9) + 1, num = t * 10 + u;
      return H.mkQ(1, 'Среди четырёх чисел « ' + num + ' » цифра « ' + t + ' » — какое число она обозначает?',
        String(t * 10), [String(t), String(u), String(t * 100)],
        t + ' стоит в разряде десятков и обозначает ' + t + ' дес., то есть ' + (t * 10) + '。', { mode: 'fill' });
    },
    function () { // T05 十個十個順數（每 10 一數）
      var start = H.pick([20, 30, 40, 50]);
      return H.mkQ(1, 'Считаем десятками: ' + start + ', ' + (start + 10) + ', ' + (start + 20) + ', □. Какое число должно быть вместо □?',
        String(start + 30), [String(start + 21), String(start + 25), String(start + 40)],
        'Каждый раз прибавляем 10: ' + (start + 20) + ' + 10 = ' + (start + 30) + '。', { mode: 'fill' });
    },
    function () { // T06 五個五個順數（每 5 一數）
      var start = H.pick([25, 35, 45, 55, 65]);
      return H.mkQ(1, 'Считаем пятёрками: ' + start + ', ' + (start + 5) + ', ' + (start + 10) + ', □. Какое число должно быть вместо □?',
        String(start + 15), [String(start + 11), String(start + 20), String(start + 12)],
        'Каждый раз прибавляем 5: ' + (start + 10) + ' + 5 = ' + (start + 15) + '。', { mode: 'fill' });
    },
    function () { // T07 10 個十等於 100
      return H.mkQ(1, 'Сколько всего получится, если взять 10 «десятков»?',
        '100', ['10', '20', '1 000'],
        '10 десятков = 100.', { mode: 'fill' });
    },
    function () { // T08 比較兩位數大小
      var a = H.ri(3, 7) * 10 + 9, b = a + 2; // 如 49 vs 51
      return H.mkQ(1, 'Сравни « ' + a + ' » и « ' + b + ' »: какое число больше?',
        String(b), [String(a), 'Они равны', 'Невозможно сравнить'],
        'Сначала сравним десятки: ' + Math.floor(b / 10) + ' ＞ ' + Math.floor(a / 10) + ', поэтому ' + b + ' больше (не смотри только на 9 в единицах!).', { mode: 'mc' });
    },
    function () { // T09 99 加 1 等於 100
      return H.mkQ(1, 'Какое число следует сразу за «99»?',
        '100', ['98', '90', '101'],
        '99 + 1 = 100 (наименьшее трёхзначное число).', { mode: 'fill' });
    },
    function () { // T10 100 以內辨認單雙數
      var odd = H.ri(21, 48) * 2 + 1;
      return H.mkQ(1, 'Какое из следующих чисел «нечётное»?',
        String(odd), [String(odd - 1), String(odd + 1), String(odd + 3)],
        'Числа, оканчивающиеся на 1, 3, 5, 7, 9, — нечётные, поэтому ' + odd + ' — нечётное число.', { mode: 'mc' });
    },
    function () { // T11 中國數字讀寫（如 68 → 六十八）
      var pack = H.pick([['47', 'Сорок семь', 'Семьдесят четыре', 'Четыре семь', 'Четыреста семь'], ['80', 'Восемьдесят', 'Ноль восемь', 'Восемь ноль', 'Восемьсот'], ['93', 'Девяносто три', 'Тридцать девять', 'Девять три', 'Девятьсот три']]);
      return H.mkQ(1, 'Запиши число « ' + pack[0] + ' » словами:',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[0] + ' читается как « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T12 最大兩位數與最小兩位數
      return H.mkQ(1, 'Чему равны «наибольшее двузначное число» и «наименьшее двузначное число»?',
        '99 и 10', ['100 и 10', '99 и 11', '98 и 10'],
        'Наименьшее двузначное число — 10, наибольшее двузначное число — 99.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 倒數跨十位（如 60 前面一個數是 59，不是 50！）
      var tens = H.ri(4, 9) * 10;
      return H.mkQ(2, 'Какие два соседних числа стоят сразу перед и после числа « ' + tens + ' » какое целое число стоит ПЕРЕД ним? (Осторожно с переходом через десяток!)',
        String(tens - 1), [String(tens - 10), String(tens + 1), String(tens - 2)],
        tens + ' − 1 = ' + (tens - 1) + ' (Не ответь по ошибке ' + (tens - 10) + '!)。',
        { mode: 'fill', trap: 'Ошибка: вычитание 10 вместо 1 перед круглым десятком' });
    },
    function () { // T14 [陷阱] 兩個數字交換位置（如 37 和 73 比較）
      var a = H.ri(2, 5), b = H.ri(6, 9);
      return H.mkQ(2, 'Из карточек с цифрами « ' + a + ' » и « ' + b + ' » составь двузначные числа. На сколько «наибольшее двузначное число» больше «наименьшего двузначного числа»?',
        String((b * 10 + a) - (a * 10 + b)),
        [String(b * 10 + a), String(a * 10 + b), String(b - a)],
        'Наибольшее — ' + (b * 10 + a) + ', наименьшее — ' + (a * 10 + b) + ', разность равна ' + ((b * 10 + a) - (a * 10 + b)) + '。',
        { mode: 'fill', trap: 'Составление наибольшего и наименьшего двузначного числа и нахождение разности' });
    },
    function () { // T15 [陷阱] 數字 66 中兩個 6 代表的意思完全不同！
      var d = H.ri(3, 8);
      return H.mkQ(2, 'В двузначном числе « ' + d + '' + d + ' » на сколько значение левой цифры « ' + d + ' » больше значения правой цифры « ' + d + ' »?',
        String(d * 10 - d), ['0', String(d * 10), String(d)],
        'Левая цифра ' + d + ' в разряде десятков обозначает ' + (d * 10) + ', правая цифра ' + d + ' в разряде единиц обозначает ' + d + ', больше на ' + (d * 10) + ' − ' + d + ' = ' + (d * 10 - d) + '!',
        { mode: 'fill', trap: 'Одинаковая цифра имеет разное значение в десятках и единицах' });
    },
    function () { // T16 [陷阱] 算柱用 5 粒算珠表示兩位數（附算柱思考）
      return H.mkQ(2, 'На счётах со стержнями десятков и единиц разместили все 5 косточек. Какое «наименьшее двузначное число» можно получить?',
        '14', ['50', '05', '23'],
        'В двузначном числе в разряде десятков должна быть хотя бы 1 косточка, оставшиеся 4 ставим в разряд единиц — получаем наименьшее двузначное число 14 (05 — не двузначное число!).',
        { mode: 'fill', trap: 'Для наименьшего двузначного числа на счётах в десятках нужна хотя бы 1 косточка' });
    },
    function () { // T17 [陷阱] 估計整十數（最接近 70 的數是哪一個？）
      return H.mkQ(2, 'Какое из следующих чисел ближе всего к 70?',
        '68', ['62', '75', '80'],
        '68 отличается от 70 всего на 2 (ближе, чем 75 с разницей 5 и 62 с разницей 8!).',
        { mode: 'mc', trap: 'Чтобы найти ближайшее число, нужно сравнить разность с заданным числом' });
    },
    function () { // T18 [陷阱] 四個數由小至大排列（全對才給分）
      return H.mkQ(2, 'Расположи числа «58, 85, 50, 80» в порядке возрастания (от меньшего к большему; балл только за полностью верный ответ):',
        '50 ＜ 58 ＜ 80 ＜ 85', ['50 ＜ 80 ＜ 58 ＜ 85', '85 ＞ 80 ＞ 58 ＞ 50', '58 ＜ 50 ＜ 80 ＜ 85'],
        'Сначала сравниваем десятки, затем единицы: 50 < 58 < 80 < 85.',
        { mode: 'mc', trap: 'Сортировка двузначных чисел с переставленными цифрами' });
    },
    function () { // T19 [高階] 百數表規律（正下方一格加 10、正右方加 1！）
      var n = H.ri(23, 66);
      return H.mkQ(3, '(Задача на смекалку) В «таблице чисел от 1 до 100», где в каждой строке по 10 чисел, под числом ' + n + ' прямо в нижней клетке находится число ' + (n + 10) + '. Какое число находится от числа ' + n + ' в клетке «по диагонали вправо и вниз»?',
        String(n + 11), [String(n + 10), String(n + 1), String(n + 9)],
        'Сдвиг на 1 клетку вниз прибавляет 10 (' + (n + 10) + '), а сдвиг на 1 клетку вправо прибавляет 1, получаем ' + (n + 11) + '!',
        { mode: 'fill', trap: 'Таблица до 100: вниз +10, вправо +1' });
    },
    function () { // T20 [高階] 個位比十位大 3 的最大兩位數
      return H.mkQ(3, '(Задача на смекалку) В двузначном числе «цифра единиц на 3 больше цифры десятков». Какое наибольшее двузначное число удовлетворяет этому условию?',
        '69', ['96', '58', '79'],
        'Наибольшая возможная цифра единиц — 9, тогда цифра десятков = 9 - 3 = 6, поэтому наибольшее число — 69 (в 96 десятки на 3 больше единиц — это наоборот!).',
        { mode: 'mc', trap: 'Единицы на 3 больше десятков: не перепутать с 96' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ru'];
  B.P1 = B.P1 || {};

  // =========================================================================
  // 06. MATH-P1-06-ADD2D：兩位數加法（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-06-ADD2D'] = [
    function () { // T01 兩位數加兩位數（不進位）
      var t1 = H.ri(2, 5), u1 = H.ri(1, 4), t2 = H.ri(1, 3), u2 = H.ri(1, 4);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Вычисли: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 1), String(ans + 1)],
        'Складываем единицы с единицами, десятки с десятками: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數加一位數（不進位）
      var t = H.ri(3, 8), u = H.ri(1, 4), b = H.ri(2, 5), a = t * 10 + u, ans = a + b;
      return H.mkQ(1, 'Вычисли: ' + a + ' + ' + b + ' =',
        String(ans), [String(a + b * 10), String(ans + 1), String(ans - 1)],
        'Складываем единицы с единицами (выравнивая по разряду единиц): ' + a + ' + ' + b + ' = ' + ans + ' (не прибавляй к десяткам!).', { mode: 'fill' });
    },
    function () { // T03 兩位數加整十數
      var a = H.ri(23, 58), b = H.ri(2, 4) * 10, ans = a + b;
      return H.mkQ(1, 'Вычисли: ' + a + ' + ' + b + ' =',
        String(ans), [String(a + b / 10), String(ans + 10), String(ans - 10)],
        'Складываем только десятки, единицы не меняются: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數加一位數（滿十進一）
      var t = H.ri(2, 7), u = H.ri(5, 9), b = H.ri(6, 9), a = t * 10 + u, ans = a + b;
      return H.mkQ(1, 'Вычисли: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 1), String(ans - 1)],
        'Единицы: ' + u + ' + ' + b + ' = ' + (u + b) + ' (10 единиц дают 1 десяток в разряд десятков), получаем ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 兩位數加兩位數（滿十進一）
      var t1 = H.ri(2, 5), u1 = H.ri(6, 9), t2 = H.ri(1, 3), u2 = H.ri(5, 8);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Вычисли: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Сумма единиц не меньше 10, переносим 1 в десятки: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 相加剛好等於整十（如 36 ＋ 24 ＝ 60）
      var u1 = H.ri(2, 8), u2 = 10 - u1, t1 = H.ri(2, 5), t2 = H.ri(1, 3);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Вычисли: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Единицы: ' + u1 + ' + ' + u2 + ' = 10, в единицы пишем 0 и переносим 1 в десятки, получаем ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 加法交換律（a ＋ b ＝ b ＋ a）
      var a = H.ri(24, 48), b = H.ri(15, 39);
      return H.mkQ(1, 'Не вычисляя, определи: результат какого из следующих выражений равен « ' + a + ' + ' + b + ' »?',
        b + ' + ' + a, [a + ' − ' + b, (a + 1) + ' + ' + (b + 1), b + ' − ' + a],
        'Переместительное свойство сложения: от перестановки слагаемых сумма не меняется.', { mode: 'mc' });
    },
    function () { // T08 三個數連加（兩個先湊整十）
      var a = H.ri(14, 28), c = 40 - a, b = H.ri(15, 35), ans = 40 + b;
      return H.mkQ(1, 'Вычисли: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Сначала дополним до круглого десятка: ' + a + ' + ' + c + ' = 40, затем прибавим ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物合計生活題
      var p1 = H.ri(26, 48), p2 = H.ri(18, 37), tot = p1 + p2;
      return H.mkQ(1, 'Книга стоит ' + p1 + ' руб., а пенал — ' + p2 + ' руб. Сколько рублей они стоят вместе?',
        tot + ' руб.', [(tot - 10) + ' руб.', Math.abs(p1 - p2) + ' руб.', (tot + 10) + ' руб.'],
        p1 + ' + ' + p2 + ' = ' + tot + ' руб.', { mode: 'fill' });
    },
    function () { // T10 兩班合共人數
      var c1 = H.ri(26, 35), c2 = H.ri(26, 35), tot = c1 + c2;
      return H.mkQ(1, 'В 1А классе ' + c1 + ' учеников, а в 1Б классе — ' + c2 + ' учеников. Сколько всего учеников в обоих классах?',
        tot + ' чел.', [(tot - 10) + ' чел.', (tot + 10) + ' чел.', (tot - 1) + ' чел.'],
        c1 + ' + ' + c2 + ' = ' + tot + ' чел.', { mode: 'fill' });
    },
    function () { // T11 兩個相同兩位數相加
      var a = H.ri(16, 44), ans = a + a;
      return H.mkQ(1, 'В одной коробке ' + a + ' шт. печенья. Сколько всего печенья в 2 таких коробках?',
        ans + ' шт.', [(a + 2) + ' шт.', (ans - 10) + ' шт.', (ans + 2) + ' шт.'],
        a + ' + ' + a + ' = ' + ans + ' шт.', { mode: 'fill' });
    },
    function () { // T12 相加滿 100
      var a = H.ri(34, 68), b = 100 - a;
      return H.mkQ(1, 'Вычисли: ' + a + ' + ' + b + ' =',
        '100', ['90', '99', '110'],
        'Последовательный перенос через разряд в единицах и десятках — получается ровно 100.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 直式數位沒對齊錯誤辨析（45 ＋ 3 ≠ 75！）
      var a = H.ri(32, 65), b = H.ri(2, 4), ans = a + b, wrong = a + b * 10;
      return H.mkQ(2, 'Саша, вычисляя « ' + a + ' + ' + b + ' », по ошибке посчитал как « ' + wrong + ' », потому что он прибавил ' + b + ' к десяткам вместо единиц! Какой правильный ответ?',
        String(ans), [String(wrong), String(ans + 10), String(ans - 1)],
        b + ' — однозначное число, которое выравнивается по единицам, ' + a + ' + ' + b + ' = ' + ans + '!',
        { mode: 'fill', trap: 'Ошибка: однозначное число сложено с десятками' });
    },
    function () { // T14 [陷阱] 進位加法漏加進上來的 1！
      var t1 = H.ri(2, 5), u1 = H.ri(7, 9), t2 = H.ri(1, 3), u2 = H.ri(6, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(2, 'Вычисли: ' + a + ' + ' + b + ' = (не забудь прибавить к десяткам 1, перенесённую из единиц!)',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Единицы: ' + u1 + ' + ' + u2 + ' = ' + (u1 + u2) + ' (перенос 1); десятки: ' + t1 + ' + ' + t2 + ' + 1 = ' + (t1 + t2 + 1) + ', получаем ' + ans + '。',
        { mode: 'fill', trap: 'К десяткам забыли прибавить перенесённую 1' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙少 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(28, 46), diff = H.ri(15, 28), b = a + diff;
      return H.mkQ(2, p[0] + ' Есть ' + a + ' наклеек-звёздочек, по сравнению с ' + p[1] + ', «меньше» на ' + diff + ' шт. ' + p[1] + ' — сколько наклеек?',
        b + ' шт.', [(a - diff) + ' шт.', (b - 10) + ' шт.', (b + 10) + ' шт.'],
        p[0] + ' имеет меньше, значит ' + p[1] + ' — больше, используем сложение: ' + a + ' + ' + diff + ' = ' + b + ' шт. (не вычитай, увидев слово «меньше»!).',
        { mode: 'fill', trap: 'Обратное сравнение: слово «меньше» требует сложения' });
    },
    function () { // T16 [陷阱] 倒推原有數（用去／送出後剩下，問原來！）
      var out = H.ri(18, 36), left = H.ri(25, 48), orig = out + left;
      return H.mkQ(2, 'В цветочном магазине продали ' + out + ' подсолнухов, и осталось ' + left + ' шт. Сколько подсолнухов было в магазине сначала?',
        orig + ' шт.', [Math.abs(left - out) + ' шт.', (orig - 10) + ' шт.', (orig + 10) + ' шт.'],
        'Сложи проданные и оставшиеся: ' + out + ' + ' + left + ' = ' + orig + ' шт.!',
        { mode: 'fill', trap: 'Вычитание при слове «продали» (для нахождения исходного числа нужно сложить)' });
    },
    function () { // T17 [陷阱] 找未知被減數（□ － a ＝ b）
      var a = H.ri(18, 35), b = H.ri(26, 48), x = a + b;
      return H.mkQ(2, 'Вставь пропущенное число: □ - ' + a + ' = ' + b + ', какое число нужно вписать в клеточку □?',
        String(x), [String(Math.abs(b - a)), String(x - 10), String(x + 10)],
        'Уменьшаемое = разность + вычитаемое = ' + b + ' + ' + a + ' = ' + x + '。',
        { mode: 'fill', trap: 'Чтобы найти уменьшаемое, нужно сложить' });
    },
    function () { // T18 [陷阱] 隱藏數量「一打＝12」＋ 兩位數
      var a = H.ri(19, 45), tot = a + 12;
      return H.mkQ(2, 'У мамы было ' + a + ' яиц. Сегодня она купила ещё «дюжину» яиц. Сколько яиц стало всего?',
        tot + ' шт.', [(a + 6) + ' шт.', (a + 10) + ' шт.', (tot - 10) + ' шт.'],
        'Дюжина = 12 шт.; ' + a + ' + 12 = ' + tot + ' шт.!',
        { mode: 'fill', trap: 'Скрытое число (дюжина = 12)' });
    },
    function () { // T19 [高階] 三樣物件連加購物（應用題）
      var a = H.ri(16, 28), b = H.ri(18, 29), c = H.ri(15, 26), tot = a + b + c;
      return H.mkQ(3, '(Задача) Саша купил коробку мелков за ' + a + ' руб., альбом для рисования за ' + b + ' руб. и ластик за ' + c + ' руб. Сколько всего рублей нужно заплатить?',
        tot + ' руб.', [(a + b) + ' руб.', (tot - 10) + ' руб.', (tot + 10) + ' руб.'],
        a + ' + ' + b + ' + ' + c + ' = ' + (a + b) + ' + ' + c + ' = ' + tot + ' руб.',
        { mode: 'word', trap: 'Сложение трёх двузначных чисел с несколькими переходами через десяток' });
    },
    function () { // T20 [高階] 直式字謎填方格（3□ ＋ □7 ＝ 85）
      return H.mkQ(3, '(Логическая задача) В примере на сложение «3★ + ▲7 = 85» (★ и ▲ обозначают цифры) найди, чему равны ★ и ▲.',
        '★ = 8，▲ = 4', ['★ = 8，▲ = 5', '★ = 2，▲ = 5', '★ = 8，▲ = 3'],
        'Смотрим на единицы: ★ + 7 оканчивается на 5, значит ★ = 8 (8 + 7 = 15, 1 запоминаем); смотрим на десятки: 3 + ▲ + 1 = 8 → ▲ = 4 (проверка: 38 + 47 = 85)!',
        { mode: 'mc', trap: 'Ребус на сложение в столбик: забыта 1 в десятках' });
    }
  ];

  // =========================================================================
  // 07. MATH-P1-07-SUB2D：兩位數減法（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-07-SUB2D'] = [
    function () { // T01 兩位數減兩位數（不退位）
      var t1 = H.ri(5, 9), u1 = H.ri(5, 9), t2 = H.ri(1, t1 - 2), u2 = H.ri(1, u1 - 1);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      return H.mkQ(1, 'Вычисли: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 1)],
        'Вычитаем единицы из единиц, десятки из десятков: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數減一位數（不退位）
      var t = H.ri(3, 9), u = H.ri(6, 9), b = H.ri(2, u - 1), a = t * 10 + u, ans = a - b;
      return H.mkQ(1, 'Вычисли: ' + a + ' − ' + b + ' =',
        String(ans), [String(a - b * 10 > 0 ? a - b * 10 : ans + 10), String(ans + 1), String(ans - 1)],
        'Вычитаем единицы из единиц, десятки не меняются: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 兩位數減整十數
      var a = H.ri(54, 98), b = H.ri(2, 4) * 10, ans = a - b;
      return H.mkQ(1, 'Вычисли: ' + a + ' − ' + b + ' =',
        String(ans), [String(a - b / 10), String(ans + 10), String(ans - 10)],
        'Вычитаем только десятки, единицы сохраняем: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數減一位數（退位拆十！）
      var t = H.ri(3, 8), u = H.ri(1, 4), b = H.ri(6, 9), a = t * 10 + u, ans = a - b;
      return H.mkQ(1, 'Вычисли: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(t * 10 + (b - u)), String(ans - 1)],
        'Единиц не хватает, занимаем 1 десяток (10 единиц): ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 兩位數減兩位數（退位拆十！）
      var t1 = H.ri(5, 9), u1 = H.ri(1, 4), t2 = H.ri(1, t1 - 2), u2 = H.ri(6, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      return H.mkQ(1, 'Вычисли: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String((t1 - t2) * 10 + (u2 - u1)), String(ans - 1)],
        'В единицах занимаем десяток, получаем ' + (u1 + 10) + ' − ' + u2 + ' = ' + (u1 + 10 - u2) + ', в десятках после заёма остаётся ' + (t1 - 1) + ' − ' + t2 + ' = ' + (t1 - 1 - t2) + ', получаем ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 整十減一位數（如 50 － 7 ＝ 43）
      var t = H.ri(4, 9) * 10, b = H.ri(3, 9), ans = t - b;
      return H.mkQ(1, 'Вычисли: ' + t + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(t - 10 + b), String(ans - 1)],
        'Занимаем 1 десяток: 10 - ' + b + ' = ' + (10 - b) + ', в десятках уменьшаем на 1, получаем ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 整十減兩位數（如 70 － 28 ＝ 42）
      var t = H.ri(6, 9) * 10, b = H.ri(14, 48);
      if (b % 10 === 0) b += 4;
      var ans = t - b;
      return H.mkQ(1, 'Вычисли: ' + t + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 2)],
        t + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 比較相差多少（誰比誰多幾）
      var a = H.ri(52, 84), b = H.ri(26, 48), diff = a - b;
      return H.mkQ(1, 'Красных шариков ' + a + ' шт., а синих шариков ' + b + ' шт. На сколько красных шариков больше, чем синих?',
        diff + ' шт.', [(a + b) + ' шт.', (diff + 10) + ' шт.', (diff - 10) + ' шт.'],
        a + ' − ' + b + ' = ' + diff + ' шт.', { mode: 'fill' });
    },
    function () { // T09 購物找回（50 元買物）
      var p = H.ri(16, 38), change = 50 - p;
      return H.mkQ(1, 'Книжка с картинками стоит ' + p + ' руб. Если заплатить 50 руб., сколько сдачи нужно получить?',
        change + ' руб.', [(change + 10) + ' руб.', p + ' руб.', (change - 1) + ' руб.'],
        '50 − ' + p + ' = ' + change + ' руб.', { mode: 'fill' });
    },
    function () { // T10 兩位數減兩位數得一位數（十位變 0 不寫！）
      var t = H.ri(4, 8), a = t * 10 + 3, b = (t - 1) * 10 + 8, ans = a - b;
      return H.mkQ(1, 'Вычисли: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans + 2), String(ans - 1)],
        'В десятках после заёма получается 0, его не пишем, ответ — однозначное число ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 連減兩數
      var a = H.ri(65, 89), b = H.ri(15, 28), c = H.ri(14, 26), ans = a - b - c;
      return H.mkQ(1, 'Вычисли: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        a + ' − ' + b + ' = ' + (a - b) + ', затем вычитаем ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 還差多少頁看完一本書
      var tot = H.ri(62, 90), read = H.ri(26, 48), rem = tot - read;
      return H.mkQ(1, 'В книге сказок всего ' + tot + ' стр. Саша уже прочитал ' + read + ' стр. Сколько страниц осталось прочитать?',
        rem + ' стр.', [(rem + 10) + ' стр.', (tot + read) + ' стр.', (rem - 1) + ' стр.'],
        tot + ' − ' + read + ' = ' + rem + ' стр.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 經典退位錯誤辨析（62 － 28 切勿倒轉用 8 － 2 ＝ 6 算出 46！）
      var t1 = H.ri(6, 9), u1 = H.ri(1, 3), t2 = H.ri(2, 4), u2 = H.ri(7, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      var wrong = (t1 - t2) * 10 + (u2 - u1);
      return H.mkQ(2, 'Вычисли: ' + a + ' − ' + b + ' = (Частая ловушка: если единиц не хватает, нужно занять десяток, нельзя вычитать наоборот: ' + u2 + ' − ' + u1 + '!)',
        String(ans), [String(wrong), String(ans + 10), String(ans - 10)],
        'Единицы: ' + u1 + ' меньше ' + u2 + ', нужно занять 1 десяток: ' + a + ' − ' + b + ' = ' + ans + ' (если вычитать наоборот, ошибочно получится ' + wrong + '!)。',
        { mode: 'fill', trap: 'Вычитание с переходом: вычитали меньшее из большего наоборот' });
    },
    function () { // T14 [陷阱] 100 減兩位數（連續退位！）
      var b = H.ri(24, 78);
      if (b % 10 === 0) b += 6;
      var ans = 100 - b;
      return H.mkQ(2, 'Вычисли: 100 - ' + b + ' = (Внимание: в десятках после заёма остаётся 9!)',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 1)],
        '100 раскладываем как 90 + 10; в единицах 10 - ' + (b % 10) + ', в десятках 9 - ' + Math.floor(b / 10) + ', получаем ' + ans + '。',
        { mode: 'fill', trap: 'Вычитание из 100: забыли заменить 0 в десятках на 9' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(52, 74), diff = H.ri(18, 29), b = a - diff;
      return H.mkQ(2, p[0] + ' Есть ' + a + ' руб., по сравнению с ' + p[1] + ', «больше» на ' + diff + ' руб. ' + p[1] + ' сколько рублей?',
        b + ' руб.', [(a + diff) + ' руб.', (b + 10) + ' руб.', (b - 10) + ' руб.'],
        p[0] + ' имеет больше, значит ' + p[1] + ' имеет меньше: ' + a + ' − ' + diff + ' = ' + b + ' руб. (увидев слово «больше», не спеши складывать!).',
        { mode: 'fill', trap: 'Обратное сравнение: слово «больше» требует вычитания' });
    },
    function () { // T16 [陷阱] 求未知減數（a － □ ＝ b）
      var x = H.ri(18, 36), b = H.ri(24, 45), a = x + b;
      return H.mkQ(2, 'Заполни пропуск: ' + a + ' − □ = ' + b + ', какое число нужно вписать в клеточку □?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '□ = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Ошибочное сложение при неизвестном вычитаемом' });
    },
    function () { // T17 [陷阱] 年齡差永遠不變（5 年後仍相差一樣！）
      var mom = H.ri(34, 42), kid = H.ri(6, 8), diff = mom - kid;
      return H.mkQ(2, 'Маме сейчас ' + mom + ' лет, а Маше сейчас ' + kid + ' лет. На сколько лет мама будет старше Маши через 5 лет?',
        diff + ' лет', [(diff + 5) + ' лет', (diff - 5) + ' лет', (diff + 10) + ' лет'],
        'Оба вырастут на 5 лет одновременно, поэтому разница в возрасте никогда не меняется! ' + mom + ' − ' + kid + ' = ' + diff + ' лет (не прибавляй 5!).',
        { mode: 'fill', trap: 'Разница в возрасте не меняется со временем' });
    },
    function () { // T18 [陷阱] 付 50 元買兩件東西還餘幾元（兩步連減）
      var p1 = H.ri(14, 22), p2 = H.ri(15, 23), rem = 50 - p1 - p2;
      return H.mkQ(2, 'Папа заплатил 50 руб. за кофе стоимостью ' + p1 + ' руб. и сэндвич стоимостью ' + p2 + ' руб. Сколько сдачи он должен получить?',
        rem + ' руб.', [(p1 + p2) + ' руб.', (50 - p1) + ' руб.', (rem + 10) + ' руб.'],
        '50 − ' + p1 + ' − ' + p2 + ' = ' + rem + ' руб.',
        { mode: 'fill', trap: 'Последовательное вычитание цен двух покупок для расчёта сдачи' });
    },
    function () { // T19 [高階] 100 減兩樣物品應用題（列式應用題）
      var p1 = H.ri(34, 46), p2 = H.ri(26, 38), rem = 100 - p1 - p2;
      return H.mkQ(3, '(Задача) В магазине канцтоваров рюкзак стоит ' + p1 + ' руб., а бутылка для воды — ' + p2 + ' руб. Мама взяла 100 руб. и купила оба товара. Сколько сдачи она должна получить?',
        rem + ' руб.', [(p1 + p2) + ' руб.', (100 - p1) + ' руб.', (rem + 10) + ' руб.'],
        '100 − ' + p1 + ' − ' + p2 + ' = ' + (100 - p1) + ' − ' + p2 + ' = ' + rem + ' руб.',
        { mode: 'word', trap: 'Вычитание цен двух покупок из 100 руб.' });
    },
    function () { // T20 [高階] 減法直式字謎（7★ － 28 ＝ ▲5）
      return H.mkQ(3, '(Логическая задача) В примере на вычитание «7★ - 28 = ▲5» какие цифры обозначают ★ и ▲?',
        '★ = 3，▲ = 4', ['★ = 3，▲ = 5', '★ = 2，▲ = 4', '★ = 3，▲ = 6'],
        'Смотрим на единицы: ★ - 8 даёт 5, значит нужно занять 1 десяток: 13 - 8 = 5, отсюда ★ = 3; в десятках от 7 остаётся 6, 6 - 2 = 4, отсюда ▲ = 4 (проверка: 73 - 28 = 45)!',
        { mode: 'mc', trap: 'Ребус на вычитание: забыли вычесть занятую 1 из десятков' });
    }
  ];

  // =========================================================================
  // 08. MATH-P1-08-LENGTH：厘米（cm）與斷尺量度（20 種題型，附直尺 SVG！）
  // =========================================================================
  B.P1['MATH-P1-08-LENGTH'] = [
    function () { // T01 由 0 cm 起讀直尺長度（附 SVG）
      var len = H.ri(3, 8);
      return H.mkQ(1, 'Посмотри на линейку на рисунке. Какова длина этого мелка в сантиметрах (cm)?',
        len + ' cm', [(len + 1) + ' cm', (len - 1) + ' cm', (len + 2) + ' cm'],
        'Левый край совпадает с 0 cm, правый — с ' + len + ' cm, длина равна ' + len + ' cm。',
        { mode: 'fill', svg: H.SVG1.rulerCm(0, len, 'восковой мелок') });
    },
    function () { // T02 認識厘米英文縮寫
      return H.mkQ(1, 'Какое английское сокращение используется для единицы длины «сантиметр»?',
        'cm', ['kg', 'mL', 'km'],
        'Сокращение для сантиметра — cm (centimetre).', { mode: 'mc' });
    },
    function () { // T03 選擇合適物件約長（常識估量）
      return H.mkQ(1, 'Длина какого из следующих предметов ближе всего к «1 сантиметру (1 cm)»?',
        'Ширина ногтя школьника', ['Длина автобуса', 'Длина школьной доски', 'Высота письменного стола'],
        'Ширина ногтя около 1 сантиметра — отличный ориентир для 1 cm!', { mode: 'mc' });
    },
    function () { // T04 量度鉛筆長（0 起，附 SVG）
      var len = H.ri(4, 7);
      return H.mkQ(1, 'Посмотри на линейку на рисунке. Какова длина этого карандаша в сантиметрах?',
        len + ' см', [(len + 1) + ' см', (len - 1) + ' см', '9 см'],
        'Измеряем от 0 cm до ' + len + ' cm, то есть ' + len + ' см.',
        { mode: 'fill', svg: H.SVG1.rulerCm(0, len, 'Карандаш') });
    },
    function () { // T05 兩條紙條合共長度
      var a = H.ri(6, 14), b = H.ri(5, 12), tot = a + b;
      return H.mkQ(1, 'Длина красной полоски бумаги ' + a + ' cm, длина жёлтой полоски ' + b + ' cm. Какова их общая длина, если приложить их друг к другу (без наложения), в cm?',
        tot + ' cm', [Math.abs(a - b) + ' cm', (tot + 1) + ' cm', (tot - 1) + ' cm'],
        a + ' + ' + b + ' = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T06 兩條絲帶相差長度
      var a = H.ri(14, 25), b = H.ri(6, 12), diff = a - b;
      return H.mkQ(1, 'Первая лента длиной ' + a + ' см, а вторая лента длиной ' + b + ' см. На сколько сантиметров первая лента длиннее второй?',
        diff + ' см', [(a + b) + ' см', (diff + 1) + ' см', (diff - 1) + ' см'],
        a + ' − ' + b + ' = ' + diff + ' см.', { mode: 'fill' });
    },
    function () { // T07 剪去一段後剩餘長度
      var a = H.ri(15, 28), cut = H.ri(6, 12), rem = a - cut;
      return H.mkQ(1, 'Первоначальная длина ленты ' + a + ' cm. После того как отрезали ' + cut + ' cm, сколько cm осталось?',
        rem + ' cm', [(a + cut) + ' cm', cut + ' cm', (rem + 2) + ' cm'],
        a + ' − ' + cut + ' = ' + rem + ' cm。', { mode: 'fill' });
    },
    function () { // T08 正確用直尺量度方法
      return H.mkQ(1, 'К какой отметке на линейке удобнее всего приложить один конец карандаша при измерении длины, чтобы сразу прочитать результат?',
        'Совместить с делением «0» (и приложить линейку ровно к карандашу)',
        ['Совместить с делением «1» и сразу прочитать число у правого конца', 'Положить линейку наискосок', 'Совместить с самым краем линейки, где нет делений'],
        'При измерении нужно совместить один край предмета с делением «0» и положить линейку ровно!', { mode: 'mc' });
    },
    function () { // T09 直接比較三枝筆長短
      return H.mkQ(1, 'Красная ручка длиной 12 cm, синяя — 9 cm, зелёная — 15 cm. Какая ручка самая длинная, а какая самая короткая?',
        'Зелёная самая длинная, синяя самая короткая', ['Зелёная самая длинная, красная самая короткая', 'Красная самая длинная, синяя самая короткая', 'Синяя самая длинная, зелёная самая короткая'],
        '15 cm ＞ 12 cm ＞ 9 cm。', { mode: 'mc' });
    },
    function () { // T10 永距（步距／拃）與標準單位概念
      return H.mkQ(1, 'Саша измерил стол «пядями» (ладонями) — получилось 5 пядей, а папа измерил тот же стол своей пядью — получилось 3 пяди. Почему результаты разные?',
        'Потому что размер ладони у всех разный, поэтому нужна единая стандартная единица измерения (например, сантиметр)',
        ['Потому что стол уменьшился', 'Потому что папа ошибся при счёте', 'Потому что Саша неправильно измерил'],
        'Нестандартные мерки у всех разные, поэтому нужно использовать стандартные единицы, такие как «сантиметр (cm)»!', { mode: 'mc' });
    },
    function () { // T11 用萬字夾（每個 3 cm）量度物件
      var n = H.ri(3, 6), tot = n * 3;
      return H.mkQ(1, 'Длина каждой скрепки 3 cm. Выложенные в ряд ' + n + ' скрепок по длине точно равны зубной щётке. Какова длина этой зубной щётки в cm?',
        tot + ' cm', [n + ' cm', (n + 3) + ' cm', (tot + 3) + ' cm'],
        n + ' раз по 3 cm = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T12 估計文具長度（選擇合理數值）
      return H.mkQ(1, 'Какова примерная длина обычного маленького ластика в сантиметрах?',
        '4 см', ['40 см', '100 см', '0 см'],
        'Обычный ластик имеет длину примерно от 3 до 5 см.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 斷尺量度！（物件由 2 cm 開始量！附 SVG）
      var start = H.pick([2, 3]), len = H.ri(3, 5), end = start + len;
      return H.mkQ(2, 'Посмотри на рисунок: у этой линейки отломан левый край! Ластик начинается от отметки « ' + start + ' cm», а правый край совпадает с отметкой « ' + end + ' cm». Какова настоящая длина ластика в cm?',
        len + ' cm', [end + ' cm', (end + start) + ' cm', (len + 1) + ' cm'],
        'При измерении сломанной линейкой нужно вычесть «конец минус начало»: ' + end + ' − ' + start + ' = ' + len + ' cm (не читай сразу правую отметку ' + end + ' cm!)。',
        { mode: 'fill', svg: H.SVG1.rulerCm(start, len, 'ластик'), trap: 'Измерение сломанной линейкой: ошибочно взята конечная отметка' });
    },
    function () { // T14 [陷阱] 從「1 cm」開始量也必須減 1！（附 SVG）
      var len = H.ri(4, 6), end = 1 + len;
      return H.mkQ(2, 'Посмотри на рисунок: Дима приложил отметку «1 cm» линейки к левому концу карандаша, а правый конец остановился на « ' + end + ' cm». Какова настоящая длина этого карандаша в cm?',
        len + ' cm', [end + ' cm', (end + 1) + ' cm', (len - 1) + ' cm'],
        'Измерение начинается с 1 cm, а не с 0! Настоящая длина = ' + end + ' − 1 = ' + len + ' cm!',
        { mode: 'fill', svg: H.SVG1.rulerCm(1, len, 'Карандаш'), trap: 'Измерение от 1 cm: забыли вычесть 1' });
    },
    function () { // T15 [陷阱] 彎曲繩子 vs 拉直繩子比較長短
      return H.mkQ(2, 'Концы двух верёвок совпадают с отметками 0 cm и 8 cm, но первая верёвка «натянута ровно», а вторая «извилистая». Какая верёвка на самом деле длиннее?',
        'Вторая верёвка (извилистая) длиннее', ['Обе одинаковой длины', 'Первая верёвка (натянутая) длиннее', 'Невозможно определить'],
        'Если выпрямить извилистую вторую верёвку, она точно будет длиннее 8 cm, значит вторая верёвка длиннее!',
        { mode: 'mc', trap: 'Концы совпадают, но изогнутая верёвка длиннее' });
    },
    function () { // T16 [陷阱] 兩點之間直線距離最短
      return H.mkQ(2, 'От школы до парка ведут 3 дороги: дорога A — прямая, а дороги B и C — извилистые. Какой путь самый короткий?',
        'Дорога A (прямая дорога)', ['Дорога B', 'Путь C', 'Все три одинаково короткие'],
        'Кратчайшее расстояние между двумя точками — по «прямой линии»!',
        { mode: 'mc', trap: 'Прямая — кратчайший путь между двумя точками' });
    },
    function () { // T17 [陷阱] 逆向比較長短（「紅繩比藍繩短 4 cm，知紅繩求藍繩」）
      var a = H.ri(9, 15), diff = H.ri(4, 7), b = a + diff;
      return H.mkQ(2, 'Длина красной верёвки ' + a + ' cm, и она «короче» синей на ' + diff + ' cm. Какова длина синей верёвки (в cm)?',
        b + ' cm', [(a - diff) + ' cm', (b + 1) + ' cm', (a + 1) + ' cm'],
        'Красная верёвка короче, значит, синяя длиннее: ' + a + ' + ' + diff + ' = ' + b + ' cm (увидев слово «короче», не вычитайте!).',
        { mode: 'fill', trap: 'Обратное сравнение: при слове «короче» нужно складывать' });
    },
    function () { // T18 [陷阱] 三物傳遞比較長短
      return H.mkQ(2, 'Карандаш длиннее ластика, а линейка длиннее карандаша. Какой из этих трёх предметов 【самый короткий】?',
        'ластик', ['Карандаш', 'линейка', 'Одинаковой длины'],
        'Линейка > карандаш > ластик, значит, ластик самый короткий.',
        { mode: 'mc', trap: 'Транзитивное сравнение трёх предметов: поиск самого короткого' });
    },
    function () { // T19 [高階] 斷尺兩件物品長度比較（應用題）
      var lenA = 6, lenB = 4, diff = lenA - lenB;
      return H.mkQ(3, '(Задача) Скрепка измерена от 2 cm до 6 cm, а восковой мелок — от 3 cm до 9 cm. На сколько cm мелок длиннее скрепки?',
        diff + ' cm', ['3 cm', '5 cm', '1 cm'],
        'Длина скрепки: 6 - 2 = 4 cm; длина мелка: 9 - 3 = 6 cm; мелок длиннее на 6 - 4 = 2 cm!',
        { mode: 'word', trap: 'Сломанная линейка для двух предметов: вычесть отдельно, затем сравнить' });
    },
    function () { // T20 [高階] 繩子對摺後量長還原原長
      var half = H.ri(7, 12), full = half + half;
      return H.mkQ(3, '(На смекалку) Ленту сложили пополам на две равные части и измерили линейкой — получилось ' + half + ' см. Какой длины была лента изначально в развёрнутом виде (в см)?',
        full + ' см', [half + ' см', (half + 2) + ' см', (half - 2) + ' см'],
        'При сгибании пополам каждая половина имеет длину ' + half + ' см, поэтому исходная длина = ' + half + ' + ' + half + ' = ' + full + ' см!',
        { mode: 'word', trap: 'Восстановление двойной длины ленты после сгибания пополам' });
    }
  ];

  // =========================================================================
  // 09. MATH-P1-09-COINS：香港貨幣（硬幣辨識、兌換與付款，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-09-COINS'] = [
    function () { // T01 1 元 ＝ 10 角
      return H.mkQ(1, 'На сколько монет по «1 цзяо» можно разменять 1 монету в «1 долл.»?',
        '10 чисел', ['2 монеты', '5 чисел', '100 монет'],
        '1 долл. = 10 цзяо, поэтому можно разменять на 10 монет по 1 цзяо.', { mode: 'fill' });
    },
    function () { // T02 1 元換 5 角（2 個）與換 2 角（5 個）
      var is5 = H.ri(0, 1) === 1;
      return H.mkQ(1, '1 монета в «1 долл.» — это сколько монет по « ' + (is5 ? '5 цзяо' : '2 цзяо') + ' »?',
        is5 ? '2 монеты' : '5 чисел', is5 ? ['5 чисел', '10 чисел', '1 монета'] : ['2 монеты', '10 чисел', '4 числа'],
        is5 ? '5 цзяо + 5 цзяо = 10 цзяо = 1 долл. (2 монеты).' : '5 монет по 2 цзяо = 10 цзяо = 1 долл.', { mode: 'fill' });
    },
    function () { // T03 辨認香港硬幣外形特徵（波浪邊＝2 元！）
      return H.mkQ(1, 'Какого номинала гонконгская монета имеет необычный «волнистый край (12-угольный волнистый гурт)»?',
        '2 долл.', ['1 руб.', '5 долл.', '10 руб.'],
        'Гонконгская монета в 2 долл. (а также 2 цзяо) имеет волнистый край, чтобы её было легко отличать!', { mode: 'mc' });
    },
    function () { // T04 辨認金銀雙色硬幣（10 元！）
      return H.mkQ(1, 'Какая гонконгская монета является «биметаллической» (серебристый ободок, золотистая середина) и имеет самый крупный номинал?',
        '10 руб.', ['5 долл.', '2 долл.', '1 руб.'],
        'Монета в 10 долл. — самая крупная биметаллическая монета Гонконга.', { mode: 'mc' });
    },
    function () { // T05 10 元硬幣兌換 2 元或 5 元
      var is5 = H.ri(0, 1) === 1;
      return H.mkQ(1, '1 монета в «10 долл.» — это сколько монет по « ' + (is5 ? '5 долл.' : '2 долл.') + ' »?',
        is5 ? '2 монеты' : '5 чисел', is5 ? ['5 чисел', '10 чисел', '4 числа'] : ['2 монеты', '10 чисел', '4 числа'],
        is5 ? '5 + 5 = 10 долл., получится 2 монеты.' : '5 монет по 2 долл. = 10 долл., получится 5 монет.', { mode: 'fill' });
    },
    function () { // T06 數元硬幣總值（5 元、2 元、1 元）
      var n5 = H.ri(1, 2), n2 = H.ri(1, 3), n1 = H.ri(1, 3), tot = n5 * 5 + n2 * 2 + n1;
      return H.mkQ(1, 'В копилке ' + n5 + ' шт. по 5 долл., ' + n2 + ' шт. по 2 долл. и ' + n1 + ' шт. по 1 долл. Сколько всего долл.?',
        tot + ' руб.', [(n5 + n2 + n1) + ' руб.', (tot + 2) + ' руб.', (tot - 1) + ' руб.'],
        (n5 * 5) + ' + ' + (n2 * 2) + ' + ' + n1 + ' = ' + tot + ' руб.', { mode: 'fill' });
    },
    function () { // T07 數角硬幣總值（5 角、2 角、1 角）
      var totC = 5 + 2 + 1;
      return H.mkQ(1, 'На столе лежат 1 монета по 5 цзяо, 1 по 2 цзяо и 1 по 1 цзяо. Сколько всего цзяо?',
        totC + ' цзяо', ['3 цзяо', '10 цзяо', '7 цзяо'],
        '5 + 2 + 1 = 8 цзяо.', { mode: 'fill' });
    },
    function () { // T08 付 10 元買文具找回
      var p = H.ri(3, 8), change = 10 - p;
      return H.mkQ(1, 'Ластик стоит ' + p + ' долл. Саша заплатил 1 монетой в 10 долл. Сколько долл. сдачи он должен получить?',
        change + ' руб.', [p + ' руб.', (change + 1) + ' руб.', (10 + p) + ' руб.'],
        '10 − ' + p + ' = ' + change + ' руб.', { mode: 'fill' });
    },
    function () { // T09 買兩樣小食合計（元）
      var p1 = H.ri(4, 9), p2 = H.ri(3, 8), tot = p1 + p2;
      return H.mkQ(1, 'Булочка стоит ' + p1 + ' долл., а пакет молока — ' + p2 + ' долл. Сколько всего долл. нужно заплатить?',
        tot + ' руб.', [Math.abs(p1 - p2) + ' руб.', (tot + 1) + ' руб.', (tot - 1) + ' руб.'],
        p1 + ' + ' + p2 + ' = ' + tot + ' руб.', { mode: 'fill' });
    },
    function () { // T10 認識香港沒有「3 元」或「5 仙」硬幣
      return H.mkQ(1, 'Какого из этих номиналов монет в Гонконге 【НЕТ】?',
        '3 долл.', ['2 долл.', '5 цзяо', '2 цзяо'],
        'В Гонконге есть монеты 1 цзяо, 2 цзяо, 5 цзяо, 1 долл., 2 долл., 5 долл. и 10 долл.; монеты в 3 долл. нет.', { mode: 'mc' });
    },
    function () { // T11 幾元幾角合併（如 1 個 2 元 ＋ 1 個 5 角）
      var d = H.pick([2, 5, 10]), c = H.pick([2, 5]);
      return H.mkQ(1, '1 монета в ' + d + ' долл. и 1 монета в ' + c + ' цзяо — сколько это вместе?',
        d + ' долл. ' + c + ' цзяо', [(d + c) + ' руб.', (d + c) + ' цзяо', c + ' долл. ' + d + ' цзяо'],
        'Долл. и цзяо записываются отдельно, всего ' + d + ' долл. ' + c + ' цзяо (не складывайте ' + d + ' + ' + c + ' напрямую!).', { mode: 'mc' });
    },
    function () { // T12 2 個 5 元換 1 個 10 元
      var n = H.pick([4, 6]);
      return H.mkQ(1, n + ' шт. монет по «5 долл.» — сколько это всего долл.?',
        (n * 5) + ' руб.', [(n + 5) + ' руб.', (n * 2) + ' руб.', (n * 10) + ' руб.'],
        n + ' раз(а) по 5 = ' + (n * 5) + ' руб.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 硬幣「個數多」不代表「錢多」！（4 個 1 角 vs 1 個 1 元！）
      return H.mkQ(2, 'У Саши «5 монет по 1 цзяо», а у Ани «1 монета в 1 долл.». У кого денег больше и на сколько цзяо?',
        'У Ани больше на 5 цзяо', ['У Саши больше, потому что у него 5 монет', 'У обоих поровну', 'У Ани больше на 1 цзяо'],
        'У Саши 5 цзяо, у Ани 1 долл. = 10 цзяо. У Ани больше на 10 - 5 = 5 цзяо (нельзя считать только количество монет!).',
        { mode: 'mc', trap: 'Ошибочное сравнение суммы по количеству монет' });
    },
    function () { // T14 [陷阱] 3 個 5 角合共 ＝ 1 元 5 角（滿 10 角進 1 元！）
      return H.mkQ(2, 'Сколько всего долл. и цзяо составят вместе 3 монеты по «5 цзяо»?',
        '1 долл. 5 цзяо', ['15 долл.', '3 долл. 5 цзяо', '8 цзяо'],
        '5 цзяо + 5 цзяо + 5 цзяо = 15 цзяо = 1 долл. 5 цзяо!',
        { mode: 'mc', trap: 'Перевод 15 цзяо в 1 долл. 5 цзяо' });
    },
    function () { // T15 [陷阱] 付 1 元買 6 角糖，應找回多少角？
      var c = H.pick([3, 4, 6, 7, 8]), ch = 10 - c;
      return H.mkQ(2, 'Конфета стоит ' + c + ' цзяо. Маша заплатила 1 монетой в «1 долл.». Сколько цзяо сдачи она должна получить?',
        ch + ' цзяо', [(c - 1) + ' цзяо', '1 долл. ' + c + ' цзяо', (10 + c) + ' цзяо'],
        'Разменяем 1 долл. на 10 цзяо: 10 цзяо - ' + c + ' цзяо = ' + ch + ' цзяо!',
        { mode: 'fill', trap: 'При вычитании цзяо из доллара сначала переведите 1 долл. в 10 цзяо' });
    },
    function () { // T16 [陷阱] 付 2 個 5 元（共 10 元）買物找回
      var p = H.ri(6, 9), ch = 10 - p;
      return H.mkQ(2, 'Тетрадь стоит ' + p + ' долл. Дима заплатил 【2 монетами по 5 долл.】. Сколько долл. сдачи он должен получить?',
        ch + ' руб.', [(p - 5) + ' руб.', (ch + 5) + ' руб.', p + ' руб.'],
        '2 монеты по 5 долл. = 10 долл.; сдача: 10 - ' + p + ' = ' + ch + ' руб.',
        { mode: 'fill', trap: 'Сначала сложите стоимость нескольких монет оплаты' });
    },
    function () { // T17 [陷阱] 剛好湊出 8 元（最少需要幾個硬幣？5＋2＋1 ＝ 3 個！）
      return H.mkQ(2, 'Какое 【наименьшее】 количество гонконгских монет нужно, чтобы набрать ровно «8 долл.»?',
        '3 монеты (по одной 5 долл., 2 долл. и 1 долл.)', ['4 монеты (4 по 2 долл.)', '8 монет (8 по 1 долл.)', '2 монеты (5 долл. и 3 долл.)'],
        'В Гонконге нет монеты в 3 долл., поэтому минимум: 5 долл. + 2 долл. + 1 долл. = 3 монеты!',
        { mode: 'mc', trap: 'Наименьшее число монет (нет монеты в 3 долл.)' });
    },
    function () { // T18 [陷阱] 夠不夠錢買兩件文具？還差幾元？
      var have = 15, p1 = 9, p2 = 8, need = p1 + p2 - have;
      return H.mkQ(2, 'У Максима есть 15 долл. Он хочет купить ручку за ' + p1 + ' долл. и ластик за ' + p2 + ' долл. Хватит ли ему денег? Сколько долл. не хватает?',
        'Не хватит, не хватает ' + need + ' руб.', ['Хватит, останется ' + need + ' руб.', 'Не хватит, не хватает 3 долл.', 'Ровно столько, сколько нужно'],
        '9 + 8 = 17 долл. > 15 долл., не хватает 17 - 15 = ' + need + ' руб.',
        { mode: 'mc', trap: 'Сравнение суммы двух покупок с имеющимися деньгами' });
    },
    function () { // T19 [高階] 用 1 個 5 元、2 個 2 元、1 個 1 元湊出不同付法
      return H.mkQ(3, '(На смекалку) В кошельке есть 1 монета по 5 долл., 3 по 2 долл. и 4 по 1 долл. Какой из способов заплатить ровно «7 долл.» без сдачи 【НЕВЕРНЫЙ】?',
        '1 по 5 долл. + 2 по 2 долл.',
        ['1 по 5 долл. + 1 по 2 долл.', '3 по 2 долл. + 1 по 1 долл.', '1 по 5 долл. + 2 по 1 долл.'],
        '1 по 5 долл. + 2 по 2 долл. = 9 долл. (а не 7 долл.!), остальные три способа дают ровно 7 долл.!',
        { mode: 'mc', trap: 'Разные комбинации монет для набора нужной суммы' });
    },
    function () { // T20 [高階] 買 2 件相同 4 元物品付 10 元找回（應用題）
      var p = 4, paid = 10, change = paid - p - p;
      return H.mkQ(3, '(Задача) Одна шпажка рыбных шариков стоит ' + p + ' долл. Аня купила 2 шпажки и заплатила 1 монетой в 10 долл. Сколько долл. сдачи она должна получить?',
        change + ' руб.', ['6 долл.', '8 долл.', '4 долл.'],
        'За 2 шпажки: 4 + 4 = 8 долл.; сдача: 10 - 8 = ' + change + ' руб.',
        { mode: 'word', trap: 'Покупка двух одинаковых предметов и вычисление сдачи' });
    }
  ];

  // =========================================================================
  // 10. MATH-P1-10-CLOCK：幾時正與幾時半（20 種題型，附鐘面 SVG！）
  // =========================================================================
  B.P1['MATH-P1-10-CLOCK'] = [
    function () { // T01 讀「幾時正」（附鐘面 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Посмотри на циферблат. Который сейчас час?',
        h + ' ч ровно', [h + ' ч 30 мин', '12 ч ровно', (h === 11 ? 10 : h + 1) + ' ч ровно'],
        'Длинная (минутная) стрелка показывает на 12, а короткая (часовая) — на ' + h + ', значит, сейчас ' + h + ' ч ровно.',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, false) });
    },
    function () { // T02 讀「幾時半」（附鐘面 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Посмотри на циферблат. Который сейчас час?',
        h + ' ч 30 мин', [h + ' ч ровно', (h + 1) + ' ч 30 мин', '6 ч ровно'],
        'Длинная стрелка показывает на 6, а короткая — ровно между ' + h + ' и ' + (h + 1) + ' , значит, сейчас ' + h + ' ч 30 мин!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true) });
    },
    function () { // T03 認識時針與分針（短針 vs 長針）
      return H.mkQ(1, 'Как называются более «короткая» и более «длинная» стрелки на обычных часах со стрелками?',
        'Короткая — часовая, длинная — минутная', ['Короткая — минутная, длинная — часовая', 'Обе называются часовыми', 'Короткая — секундная, длинная — часовая'],
        'Запомни правило: «короткая — часовая, длинная — минутная».', { mode: 'mc' });
    },
    function () { // T04 幾時正時分針指著哪個數字
      return H.mkQ(1, 'Когда часы показывают ровно целый час, на какое число всегда указывает минутная стрелка?',
        '12', ['6', '3', '9'],
        'В ровный час минутная стрелка всегда направлена прямо вверх — на 12.', { mode: 'fill' });
    },
    function () { // T05 幾時半時分針指著哪個數字
      return H.mkQ(1, 'Когда часы показывают половину часа (30 минут), на какое число всегда указывает минутная стрелка?',
        '6', ['12', '3', '9'],
        'В половину часа минутная стрелка проходит ровно полкруга и указывает прямо вниз — на 6.', { mode: 'fill' });
    },
    function () { // T06 12 時正兩針完全重合！（附 SVG）
      return H.mkQ(1, 'Посмотри на рисунок: часовая и минутная стрелки полностью совпали и вместе показывают на «12». Который сейчас час?',
        '12 ч ровно', ['12 ч 30 мин', '6 ч ровно', '1 ч ровно'],
        'Часовая и минутная стрелки вместе показывают на 12 — сейчас 12 ч ровно!',
        { mode: 'mc', svg: H.SVG1.clockHalf(12, false) });
    },
    function () { // T07 6 時正兩針成一直線（附 SVG）
      return H.mkQ(1, 'Посмотри на рисунок: минутная стрелка указывает на 12, а часовая — на 6, они образуют вертикальную прямую. Который сейчас час?',
        '6 ч ровно', ['12 ч 30 мин', '6 ч 30 мин', '12 ч ровно'],
        'Минутная стрелка указывает на 12 — это целый час, а часовая указывает на 6, значит, сейчас 6 ч ровно.',
        { mode: 'mc', svg: H.SVG1.clockHalf(6, false) });
    },
    function () { // T08 過 1 小時後是幾時（整點）
      var h = H.ri(2, 10);
      return H.mkQ(1, 'Сейчас ' + h + ' ч ровно. Который час будет через 1 час?',
        (h + 1) + ' ч ровно', [h + ' ч 30 мин', (h + 2) + ' ч ровно', (h - 1) + ' ч ровно'],
        h + ' + 1 = ' + (h + 1) + ' ч ровно.', { mode: 'mc' });
    },
    function () { // T09 過 2 小時後是幾時（半點）
      var h = H.ri(1, 9);
      return H.mkQ(1, 'Время чтения сказок начинается в ' + h + ' ч 30 мин и заканчивается через 2 часа. Во сколько оно закончится?',
        (h + 2) + ' ч 30 мин', [(h + 2) + ' ч ровно', (h + 1) + ' ч 30 мин', (h + 3) + ' ч 30 мин'],
        'Через 2 часа минутная стрелка не меняется, а часовая сдвигается на 2: ' + (h + 2) + ' ч 30 мин.', { mode: 'mc' });
    },
    function () { // T10 整點經過幾小時（如 3 時正至 6 時正）
      var h1 = H.ri(2, 6), dur = H.ri(2, 4), h2 = h1 + dur;
      return H.mkQ(1, 'Библиотека открыта с ' + h1 + ' ч ровно до ' + h2 + ' ч ровно. Сколько всего часов она открыта?',
        dur + ' ч', [(dur + 1) + ' ч', (dur - 1) + ' ч', h2 + ' ч'],
        h2 + ' − ' + h1 + ' = ' + dur + ' ч.', { mode: 'fill' });
    },
    function () { // T11 過半小時由整點變半點
      var h = H.ri(2, 10);
      return H.mkQ(1, 'Сейчас ' + h + ' ч ровно. Который час будет ещё через «полчаса»?',
        h + ' ч 30 мин', [(h + 1) + ' ч ровно', (h + 1) + ' ч 30 мин', (h - 1) + ' ч 30 мин'],
        h + ' ч ровно и ещё полчаса — это ' + h + ' ч 30 мин.', { mode: 'mc' });
    },
    function () { // T12 讀鐘面作息配對（早上 8 時正上學，附 SVG）
      return H.mkQ(1, 'На рисунке показано время, когда Саша утром вовремя приходит в школу на уроки. Который это час?',
        '8 ч ровно', ['8 ч 30 мин', '12 ч ровно', '9 ч ровно'],
        'Минутная стрелка указывает на 12, часовая — на 8, значит, это 8 ч ровно.',
        { mode: 'mc', svg: H.SVG1.clockHalf(8, false) });
    },
    function () { // T13 [陷阱] 幾時半時針在兩數中間——讀「較小」那個數！（附 SVG）
      var h = H.ri(4, 10);
      return H.mkQ(2, 'Посмотри на рисунок: короткая стрелка стоит ровно посередине между « ' + h + ' » и « ' + (h + 1) + ' », а длинная стрелка указывает на 6. Который сейчас час? (Осторожно, не прочитай как ' + (h + 1) + ' ч 30 мин!)',
        h + ' ч 30 мин', [(h + 1) + ' ч 30 мин', h + ' ч ровно', (h + 1) + ' ч ровно'],
        'Часовая стрелка только что прошла ' + h + ' и ещё не дошла до ' + (h + 1) + ', поэтому нужно называть число, которое она только что прошла — ' + h + ' ч 30 мин!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true), trap: 'Ошибочное чтение половины часа по следующему большему числу' });
    },
    function () { // T14 [陷阱] 12 時半的鐘面！（短針在 12 和 1 中間，易錯讀成 1 時半！附 SVG）
      return H.mkQ(2, 'Посмотри на рисунок: короткая стрелка между «12» и «1», а длинная стрелка указывает на 6. Который сейчас час? (Очень частая ловушка!)',
        '12 ч 30 мин', ['1 ч 30 мин', '6 ч ровно', '12 ч ровно'],
        'Часовая стрелка только что прошла 12 и ещё не дошла до 1, поэтому сейчас «12 ч 30 мин» (не читай «1 ч 30 мин» только потому, что число 1 меньше!).',
        { mode: 'mc', svg: H.SVG1.clockHalf(12, true), trap: 'Ошибочное чтение 12 ч 30 мин как 1 ч 30 мин' });
    },
    function () { // T15 [陷阱] 幾時半再過半小時 ＝ 下一個「幾時正」！
      var h = H.ri(3, 10);
      return H.mkQ(2, 'Сейчас ' + h + ' ч 30 мин. Который час будет ещё через «полчаса»?',
        (h + 1) + ' ч ровно', [h + ' ч ровно', (h + 1) + ' ч 30 мин', (h + 2) + ' ч ровно'],
        'Полчаса + полчаса = 1 час, минутная стрелка проходит от 6 до 12, и наступает целый час: ' + (h + 1) + ' ч ровно!',
        { mode: 'mc', trap: 'Прибавление получаса к половине часа даёт следующий целый час' });
    },
    function () { // T16 [陷阱] 6 時半兩針都在 6 附近（時針已過 6！附 SVG）
      return H.mkQ(2, 'Посмотри на циферблат на рисунке: длинная стрелка указывает на 6, а короткая — между 6 и 7. Который сейчас час?',
        '6 ч 30 мин', ['7 ч 30 мин', '6 ч ровно', '12 ч 30 мин'],
        'Часовая стрелка только что прошла 6, минутная указывает на 6 — это 6 ч 30 мин.',
        { mode: 'mc', svg: H.SVG1.clockHalf(6, true), trap: 'Путаница между 6 ч 30 мин и 6 ч ровно' });
    },
    function () { // T17 [陷阱] 倒推 1 小時前（如 1 時正的 1 小時前 ＝ 12 時正！）
      return H.mkQ(2, 'Сейчас «1 ч ровно». Скажи, который час был 【1 час назад】?',
        '12 ч ровно', ['0 ч ровно', '2 ч ровно', '11 ч ровно'],
        'На циферблате перед делением 1 стоит 12, поэтому 1 час назад было 12 ч ровно!',
        { mode: 'mc', trap: 'Переход через 12 на 1 час назад от 1 ч' });
    },
    function () { // T18 [陷阱] 誰最快到達（用時越少越快／越早到越快）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' и ' + p[1] + ' вышли в парк одновременно в 2 ч ровно, ' + p[0] + ' пришёл(ла) в 2 ч 30 мин, а ' + p[1] + ' пришёл(ла) в 3 ч ровно. Кто шёл быстрее?',
        p[0] + ' быстрее', [p[1] + ' быстрее', 'Оба шли с одинаковой скоростью', 'Невозможно сравнить'],
        p[0] + ' затратил(а) всего полчаса, а ' + p[1] + ' затратил(а) 1 час. Прийти раньше / затратить меньше времени — значит идти быстрее!',
        { mode: 'mc', trap: 'Более раннее прибытие означает более высокую скорость' });
    },
    function () { // T19 [高階] 跨 12 時推算（11 時半過 2 小時 ＝ 1 時半！）
      return H.mkQ(3, '(Задача) Дневной праздник начался в «11 ч 30 мин» и длился 2 часа. Во сколько закончится праздник?',
        '1 ч 30 мин', ['13 ч ровно', '12 ч 30 мин', '2 ч 30 мин'],
        '11 ч 30 мин → 12 ч 30 мин (прошёл 1 час) → 1 ч 30 мин (прошло 2 часа)!',
        { mode: 'mc', trap: 'Переход стрелок циферблата через 12 часов' });
    },
    function () { // T20 [高階] 鐘面快慢調整（慢了半小時求正確時間，附 SVG）
      var h = H.ri(3, 8);
      return H.mkQ(3, '(Задача на сообразительность) Часы на рисунке 【отстают на полчаса】. Какое сейчас должно быть точное время?',
        (h + 1) + ' ч ровно', [h + ' ч ровно', (h + 1) + ' ч 30 мин', (h - 1) + ' ч 30 мин'],
        'На циферблате показано ' + h + ' ч 30 мин. Так как часы отстают на полчаса, нужно перевести стрелки вперёд на полчаса → ' + (h + 1) + ' ч ровно!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true), trap: 'Если часы отстают, для нахождения точного времени нужно перевести их вперёд' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ru'];
  B.P1 = B.P1 || {};

  var DOWS = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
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
      return H.mkQ(1, 'Сколько всего дней в одной неделе?',
        '7 дней', ['5 дней', '6 дней', '10 дней'],
        'Неделя длится с воскресенья по субботу, всего в ней 7 дней.', { mode: 'fill' });
    },
    function () { // T02 一年有多少個月
      return H.mkQ(1, 'Сколько всего месяцев в одном году?',
        '12 месяцев', ['10 месяцев', '7 месяцев', '14 месяцев'],
        'В году месяцы с января по декабрь, всего 12 месяцев.', { mode: 'fill' });
    },
    function () { // T03 明天是星期幾
      var d = H.ri(0, 6), nxt = (d + 1) % 7;
      var wr = [(d + 2) % 7, (d + 6) % 7, d];
      return H.mkQ(1, 'Сегодня — ' + DOWS[d] + ', какой день недели будет завтра?',
        DOWS[nxt], [DOWS[wr[0]], DOWS[wr[1]], DOWS[wr[2]]],
        DOWS[d] + ' — следующий день: ' + DOWS[nxt] + '。', { mode: 'mc' });
    },
    function () { // T04 昨天是星期幾
      var d = H.ri(0, 6), prev = (d + 6) % 7;
      var wr = [(d + 1) % 7, (d + 5) % 7, d];
      return H.mkQ(1, 'Сегодня — ' + DOWS[d] + ', какой день недели был вчера?',
        DOWS[prev], [DOWS[wr[0]], DOWS[wr[1]], DOWS[wr[2]]],
        DOWS[d] + ' — предыдущий день: ' + DOWS[prev] + '。', { mode: 'mc' });
    },
    function () { // T05 星期順序（某日之前／之後）
      var d = H.ri(1, 5), before = (d + 6) % 7, after = (d + 1) % 7;
      return H.mkQ(1, 'Между днями: ' + DOWS[before] + ' и ' + DOWS[after] + ' — какой это день недели?',
        DOWS[d], [DOWS[before], DOWS[after], DOWS[(d + 2) % 7]],
        'Порядок такой: ' + DOWS[before] + ', ' + DOWS[d] + ', ' + DOWS[after] + '。', { mode: 'mc' });
    },
    function () { // T06 月份順序（下個月／上個月）
      var m = H.ri(2, 11), askNext = H.ri(0, 1) === 1;
      var ans = askNext ? (m + 1) : (m - 1);
      var w1 = askNext ? (m - 1) : (m + 1);
      var w2 = askNext ? (m === 11 ? 1 : m + 2) : (m === 2 ? 12 : m - 2);
      return H.mkQ(1, m + ' -й месяц: ' + (askNext ? 'следующий месяц' : 'предыдущий месяц') + ' — какой это месяц?',
        ans + ' -й месяц', [w1 + ' -й месяц', w2 + ' -й месяц', m + ' -й месяц'],
        m + ' -й месяц ' + (askNext ? '— после него идёт ' : '— перед ним идёт ') + ans + ' -й месяц.', { mode: 'fill' });
    },
    function () { // T07 認識大月（31 天）
      var bigM = H.pick([1, 3, 5, 7, 8, 10, 12]);
      return H.mkQ(1, bigM + ' -й месяц — длинный месяц. Сколько всего дней в этом месяце?',
        '31 день', ['30 дней', '28 дней', '29 дней'],
        'Январь, март, май, июль, август, октябрь и декабрь — длинные месяцы, в каждом по 31 дню.', { mode: 'mc' });
    },
    function () { // T08 認識小月（30 天）
      var smM = H.pick([4, 6, 9, 11]);
      return H.mkQ(1, smM + ' -й месяц — короткий месяц. Сколько всего дней в этом месяце?',
        '30 дней', ['31 день', '28 дней', '29 дней'],
        'Апрель, июнь, сентябрь и ноябрь — короткие месяцы, в каждом по 30 дней.', { mode: 'mc' });
    },
    function () { // T09 [SVG] 讀月曆：1 日是星期幾
      var m = H.ri(3, 11), sd = H.ri(0, 6);
      var wr = pickOtherDows(sd, 3);
      return H.mkQ(1, 'Посмотри ниже на календарь: ' + m + ' -й месяц, ' + m + ' -й месяц, 1-е число — какой это день недели?',
        DOWS[sd], wr,
        'Найди в календаре столбец с числом «1» — наверху над ним указан день: ' + DOWS[sd] + '。',
        { mode: 'mc', svg: H.SVG1.miniCal(m + ' -й месяц', sd) });
    },
    function () { // T10 [SVG] 讀月曆：指定日期是星期幾
      var m = H.ri(3, 11), sd = H.ri(0, 6), day = H.ri(5, 14);
      var ansDow = (sd + day - 1) % 7;
      var wr = pickOtherDows(ansDow, 3);
      return H.mkQ(1, 'Посмотри ниже на календарь: ' + m + ' -й месяц, ' + m + ' -й месяц, ' + day + ' -е число — какой это день недели?',
        DOWS[ansDow], wr,
        'Найди столбец, в котором находится ' + day + ' -е число; сверху над ним указан день: ' + DOWS[ansDow] + '。',
        { mode: 'mc', svg: H.SVG1.miniCal(m + ' -й месяц', sd) });
    },
    function () { // T11 [SVG] 讀月曆：第一個星期 X 是幾日
      var m = H.ri(3, 11), sd = H.ri(0, 6), targetDow = H.ri(0, 6);
      var firstDay = 1 + ((targetDow - sd + 7) % 7);
      return H.mkQ(1, 'Посмотри ниже на календарь: ' + m + ' -й месяц, какого числа в этом месяце первый день « ' + DOWS[targetDow] + ' »?',
        firstDay + ' -е число', [(firstDay + 7) + ' -е число', (firstDay + 1) + ' -е число', (firstDay === 1 ? 2 : firstDay - 1) + ' -е число'],
        'Посмотри на верхнюю дату в столбце « ' + DOWS[targetDow] + ' »: это ' + firstDay + ' -е число.',
        { mode: 'fill', svg: H.SVG1.miniCal(m + ' -й месяц', sd) });
    },
    function () { // T12 兩星期／一星期零幾天共多少天
      var extra = H.ri(1, 5), tot = 7 + extra;
      return H.mkQ(1, 'Выставка на переменах длилась 1 неделю и ещё ' + extra + ' дн. Сколько всего дней длилась выставка?',
        tot + ' дн.', [(extra + 5) + ' дн.', (tot + 1) + ' дн.', (tot - 1) + ' дн.'],
        '1 неделя = 7 дн., 7 + ' + extra + ' = ' + tot + ' дн.', { mode: 'fill' });
    },
    function () { // T13 [SVG][陷阱] 下星期同一天加 7 天（非加 6 或 10！）
      var m = H.ri(3, 10), sd = H.ri(0, 6), d1 = H.ri(2, 7);
      var dow = (sd + d1 - 1) % 7, d2 = d1 + 7;
      return H.mkQ(2, 'Посмотри на календарь ниже: ' + m + ' -й месяц, ' + d1 + ' -е число — это ' + DOWS[dow] + '; следующий день « ' + DOWS[dow] + ' » — это ' + m + ' -й месяц, какое число?',
        d2 + ' -е число', [(d1 + 6) + ' -е число', (d1 + 8) + ' -е число', (d1 + 10) + ' -е число'],
        'Каждую неделю прибавляем 7 дней: ' + d1 + ' + 7 = ' + d2 + ' -е число (не прибавляй по ошибке 6 или 10!).',
        { mode: 'fill', trap: 'При переходе к следующей неделе ошибочно прибавлено 6 или 10 дней', svg: H.SVG1.miniCal(m + ' -й месяц', sd) });
    },
    function () { // T14 [陷阱] 昨天是星期 X，問明天是星期幾（跨過今天！）
      var yest = H.ri(0, 6), today = (yest + 1) % 7, tom = (yest + 2) % 7;
      return H.mkQ(2, '【Вчера】 — ' + DOWS[yest] + ', какой день недели будет 【завтра】?',
        DOWS[tom], [DOWS[today], DOWS[(yest + 3) % 7], DOWS[(yest + 6) % 7]],
        'Вчера — ' + DOWS[yest] + ' → сегодня — ' + DOWS[today] + ' → завтра — ' + DOWS[tom] + ' (не прибавляй только 1 день, отвечая сегодняшним днём!).',
        { mode: 'mc', trap: 'При вопросе «вчера → завтра» пропущен сегодняшний день' });
    },
    function () { // T15 [陷阱] 明天是星期 X，問昨天是星期幾
      var tom = H.ri(0, 6), today = (tom + 6) % 7, yest = (tom + 5) % 7;
      return H.mkQ(2, '【Завтра】 — ' + DOWS[tom] + ', какой день недели был 【вчера】?',
        DOWS[yest], [DOWS[today], DOWS[(tom + 1) % 7], DOWS[(tom + 4) % 7]],
        'Завтра — ' + DOWS[tom] + ' → сегодня — ' + DOWS[today] + ' → вчера — ' + DOWS[yest] + ' (нужно отсчитать назад 2 дня!).',
        { mode: 'mc', trap: 'При вопросе «завтра → вчера» отсчитан назад только 1 день' });
    },
    function () { // T16 [陷阱] 二月天數特別少（平年 28 天／閏年 29 天）
      var isLeap = H.ri(0, 1) === 1;
      return H.mkQ(2, (isLeap ? 'Високосный год' : 'Невисокосный год') + ': сколько дней в феврале?',
        (isLeap ? '29 дней' : '28 дней'), [(isLeap ? '28 дней' : '29 дней'), '30 дней', '31 день'],
        'Февраль — самый короткий месяц: в обычном году в нём 28 дней, а в високосном — 29 дней (и никогда не 30!).',
        { mode: 'mc', trap: 'Ошибочное представление, что в феврале 30 дней, или путаница между обычным и високосным годом' });
    },
    function () { // T17 [陷阱] 連續活動日數包含第一天（植樹／頭尾計算）
      var sd = H.ri(1, 3), dur = H.ri(3, 4), endDow = (sd + dur - 1) % 7;
      var name = H.pick(H.NAMES);
      return H.mkQ(2, name + ' Начиная со дня ' + DOWS[sd] + ' (включая ' + DOWS[sd] + '), ходить в бассейн ' + dur + ' дн. подряд. Каким днём недели будет последний день?',
        DOWS[endDow], [DOWS[(sd + dur) % 7], DOWS[(sd + dur - 2 + 7) % 7], DOWS[(sd + dur + 1) % 7]],
        'Начиная со дня ' + DOWS[sd] + ' Считая с 1-го дня по очереди ' + dur + ' дн., последний день — ' + DOWS[endDow] + ' (осторожно: нельзя просто прибавлять ' + dur + '!)。',
        { mode: 'mc', trap: 'Не учтён первый день при подсчёте подряд идущих дней' });
    },
    function () { // T18 [陷阱] 跨年月份（12 月的下個月是 1 月；1 月的上個月是 12 月）
      var askDec = H.ri(0, 1) === 1;
      if (askDec) {
        return H.mkQ(2, 'Какой месяц следует за 12-м месяцем (декабрём)?',
          '1-й месяц (январь)', ['13-й месяц', '11-й месяц (ноябрь)', '2-й месяц (февраль)'],
          'В году всего 12 месяцев, после 12-го месяца наступает 1-й месяц (январь) нового года (13-го месяца не бывает!).',
          { mode: 'mc', trap: 'Ошибочный ответ «13-й месяц» после 12-го месяца' });
      }
      return H.mkQ(2, 'Какой месяц предшествует 1-му месяцу (январю)?',
        '12-й месяц (декабрь)', ['0-й месяц', '2-й месяц (февраль)', '11-й месяц (ноябрь)'],
        'Перед 1-м месяцем идёт 12-й месяц (декабрь) прошлого года (0-го месяца не бывает!).',
        { mode: 'mc', trap: 'Ошибочный ответ «0-й месяц» перед 1-м месяцем' });
    },
    function () { // T19 [高階][SVG] 一個 31 天的月份最多有幾個某星期？
      var m = H.pick([1, 3, 5, 7, 8, 10]), sd = H.ri(0, 6);
      var askFive = H.ri(0, 1) === 1;
      var target = askFive ? sd : (sd + 4) % 7;
      var ans = askFive ? '5 чисел' : '4 числа';
      return H.mkQ(3, m + ' -й месяц содержит 31 день, и 1-е число — это ' + DOWS[sd] + ' (см. рисунок ниже). За весь ' + m + ' -й месяц сколько всего раз выпадает ' + DOWS[target] + '?',
        ans, [askFive ? '4 числа' : '5 чисел', '3 раза', '6 чисел'],
        'Отсчитывая от 1-го числа по 7 дней вперёд: 1, 8, 15, 22, 29 числа — это ' + DOWS[sd] + ' (всего 5 раз), а ' + DOWS[(sd + 4) % 7] + ' выпадает на 5, 12, 19, 26 числа (всего 4 раза).',
        { mode: 'mc', trap: 'Продвинутый расчёт по календарю на весь месяц (5-й раз выпадает 29/30/31-го числа)', svg: H.SVG1.miniCal(m + ' -й месяц', sd) });
    },
    function () { // T20 [高階] 後天／大前天兩步星期推算
      var d = H.ri(0, 6), k = H.ri(3, 4);
      var today = (d + 5) % 7; // 後天是 d → 今天是 d-2
      var ans = (today + k) % 7;
      var wr = pickOtherDows(ans, 3);
      return H.mkQ(3, '«Послезавтра» — это ' + DOWS[d] + '. Какой день недели будет от «сегодня» через ' + k + ' дн.?',
        DOWS[ans], wr,
        'Послезавтра — ' + DOWS[d] + ' → сначала отсчитаем 2 дня назад и получим, что сегодня — ' + DOWS[today] + ', затем прибавим ' + k + ' дн. и получим ' + DOWS[ans] + '!',
        { mode: 'mc', trap: 'Счёт начат сразу от послезавтра без нахождения «сегодня»' });
    }
  ];

  // =========================================================================
  // 12. MATH-P1-12-SOLIDS：立體圖形（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-12-SOLIDS'] = [
    function () { // T01 [SVG] 辨認角柱
      return H.mkQ(1, 'Какая объёмная фигура изображена на рисунке?',
        'Призма', ['Цилиндр', 'Пирамида', 'Шар'],
        'Верхнее и нижнее основания одинаковы по форме и размеру, а боковые грани — плоские четырёхугольники: это призма.',
        { mode: 'mc', svg: H.SVG1.solidFig('prism') });
    },
    function () { // T02 [SVG] 辨認圓柱
      return H.mkQ(1, 'Какая объёмная фигура изображена на рисунке?',
        'Цилиндр', ['Призма', 'Конус', 'Шар'],
        'Верхнее и нижнее основания — одинаковые круги, а посередине кривая поверхность: это цилиндр.',
        { mode: 'mc', svg: H.SVG1.solidFig('cylinder') });
    },
    function () { // T03 [SVG] 辨認角錐
      return H.mkQ(1, 'Какая объёмная фигура изображена на рисунке?',
        'Пирамида', ['Призма', 'Конус', 'Цилиндр'],
        'Есть одна острая вершина, и все грани плоские (боковые грани — треугольники): это пирамида.',
        { mode: 'mc', svg: H.SVG1.solidFig('pyramid') });
    },
    function () { // T04 [SVG] 辨認圓錐
      return H.mkQ(1, 'Какая объёмная фигура изображена на рисунке?',
        'Конус', ['Пирамида', 'Цилиндр', 'Шар'],
        'Есть одна острая вершина, одно круглое основание и изогнутая боковая поверхность: это конус.',
        { mode: 'mc', svg: H.SVG1.solidFig('cone') });
    },
    function () { // T05 [SVG] 辨認球體
      return H.mkQ(1, 'Какая объёмная фигура изображена на рисунке?',
        'Шар', ['Цилиндр', 'Конус', 'Призма'],
        'Вся поверхность гладкая и кривая, нет ни плоских граней, ни острых вершин: это шар.',
        { mode: 'mc', svg: H.SVG1.solidFig('sphere') });
    },
    function () { // T06 生活實物：球體
      var obj = H.pick(['Баскетбольный мяч', 'Мяч для настольного тенниса', 'футбольный мяч', 'Стеклянный шарик']);
      return H.mkQ(1, '"' + obj + ' » ближе всего по форме к какой объёмной фигуре?',
        'Шар', ['Цилиндр', 'Конус', 'Призма'],
        obj + ' Круглый со всех сторон, относится к шарам.', { mode: 'mc' });
    },
    function () { // T07 生活實物：圓柱
      var obj = H.pick(['Банка газировки', 'Рулон туалетной бумаги', 'Тубус от чипсов', 'Круглая батарейка']);
      return H.mkQ(1, '"' + obj + ' » ближе всего по форме к какой объёмной фигуре?',
        'Цилиндр', ['Призма', 'Конус', 'Шар'],
        obj + ' Сверху и снизу плоские круги, а посередине кривая поверхность — относится к цилиндрам.', { mode: 'mc' });
    },
    function () { // T08 生活實物：角柱
      var obj = H.pick(['Коробка бумажных салфеток', 'Обувная коробка', 'Кубик Рубика', 'Прямоугольный кирпич']);
      return H.mkQ(1, '"' + obj + ' » ближе всего по форме к какой объёмной фигуре?',
        'Призма', ['Цилиндр', 'Пирамида', 'Конус'],
        obj + ' Все грани плоские, а верхнее и нижнее основания одинаковые — относится к призмам.', { mode: 'mc' });
    },
    function () { // T09 生活實物：圓錐
      var obj = H.pick(['Вафельный рожок', 'Праздничный колпак', 'Дорожный конус', 'Ёлочный колпачок']);
      return H.mkQ(1, '"' + obj + ' » ближе всего по форме к какой объёмной фигуре?',
        'Конус', ['Пирамида', 'Цилиндр', 'Шар'],
        obj + ' Основание круглое, а верхушка острая — относится к конусам.', { mode: 'mc' });
    },
    function () { // T10 最容易向任意方向滾動的立體
      return H.mkQ(1, 'Если слегка толкнуть на ровном столе, какая объёмная фигура легче всего покатится в любом направлении?',
        'Шар', ['Призма', 'Пирамида', 'Куб'],
        'Вся поверхность шара кривая, у него нет плоских граней, поэтому он легче всего катится во все стороны.', { mode: 'mc' });
    },
    function () { // T11 全都是平面的立體
      var pickPrism = H.ri(0, 1) === 1;
      var ans = pickPrism ? 'Призма' : 'Пирамида';
      return H.mkQ(1, 'У какой из следующих объёмных фигур все поверхности плоские и совсем нет кривых?',
        ans, ['Цилиндр', 'Конус', 'Шар'],
        ans + ' Все грани плоские; у цилиндра, конуса и шара есть кривые поверхности.', { mode: 'mc' });
    },
    function () { // T12 圓柱有多少個平面
      return H.mkQ(1, 'Сколько плоских граней у одного цилиндра?',
        '2 монеты', ['1 монета', '0 граней', '3 раза'],
        'У цилиндра есть только верхний и нижний круги — всего 2 плоские грани, а посередине 1 кривая поверхность.', { mode: 'fill' });
    },
    function () { // T13 [SVG][陷阱] 圓柱既可疊起又可滾動
      return H.mkQ(2, 'Какое из следующих утверждений о цилиндре на рисунке верное?',
        'Если поставить на плоскую грань, цилиндры можно устойчиво ставить друг на друга, а если положить на кривую поверхность — он покатится',
        ['Совсем не может катиться, можно только ставить друг на друга', 'Может только катиться, никак не может устойчиво стоять', 'Есть одна острая вершина'],
        'У цилиндра 2 плоские грани и 1 кривая поверхность: поставив вертикально, можно строить башню, а положив на бок — катить!',
        { mode: 'mc', trap: 'Ошибочное мнение, что цилиндр может только катиться или только стоять', svg: H.SVG1.solidFig('cylinder') });
    },
    function () { // T14 [SVG][陷阱] 角錐 vs 圓錐分別
      return H.mkQ(2, 'И у пирамиды, и у конуса есть одна острая вершина, но у какой из этих фигур совсем нет кривых поверхностей?',
        'Пирамида', ['Конус', 'Ни у одной нет кривой поверхности', 'У обеих есть кривая поверхность'],
        'Боковые грани и основание пирамиды полностью плоские, а у конуса боковая поверхность кривая!',
        { mode: 'mc', trap: 'Путаница в том, есть ли кривая поверхность у пирамиды и конуса', svg: H.SVG1.solidFig('pyramid') });
    },
    function () { // T15 [SVG][陷阱] 立體斜放／倒轉仍是原來的立體
      var pair = H.pick([
        ['Конус', 'cone', 'Перевернуть вафельный рожок (конус) острой вершиной вниз'],
        ['Цилиндр', 'cylinder', 'Положить банку газировки (цилиндр) на бок на стол'],
        ['Призма', 'prism', 'Поставить коробку салфеток (призму) вертикально']
      ]);
      var others = ['Призма', 'Цилиндр', 'Конус', 'Шар'].filter(function (x) { return x !== pair[0]; });
      return H.mkQ(2, pair[2] + ' — к какому виду объёмных фигур этот предмет теперь относится?',
        pair[0], others,
        'Изменение положения не меняет форму объёмной фигуры, это по-прежнему ' + pair[0] + '!',
        { mode: 'mc', trap: 'Ошибочное представление, что при изменении положения меняется вид объёмной фигуры', svg: H.SVG1.solidFig(pair[1]) });
    },
    function () { // T16 [陷阱] 球體有多少個平面？（0 個！）
      return H.mkQ(2, 'Сколько плоских граней у одного шара?',
        '0 граней', ['1 монета', '2 монеты', '4 числа'],
        'Вся поверхность шара кривая, у него нет ни одной плоской грани, поэтому их количество — 0!',
        { mode: 'mc', trap: 'Ошибочное принятие 1 кривой поверхности шара за 1 плоскую грань' });
    },
    function () { // T17 [陷阱] 疊高塔最底層哪一種不能穩穩承托？
      return H.mkQ(2, 'Ребята хотят сложить высокую башню из кубиков. Какую фигуру хуже всего ставить в самый низ, чтобы ставить на неё другие детали?',
        'Шар', ['Куб (призма)', 'Прямоугольный параллелепипед (призма)', 'Вертикально стоящий цилиндр'],
        'У шара нет плоских граней: если поставить его в самый низ, он укатится и не сможет устойчиво держать верхние детали!',
        { mode: 'mc', trap: 'Не учтено, что опорная поверхность должна быть плоской' });
    },
    function () { // T18 [陷阱] 圓柱和圓錐的共同特徵
      return H.mkQ(2, 'Что общего у цилиндра и конуса?',
        'У обоих есть круглое основание и кривая поверхность',
        ['У обоих есть острая вершина', 'У обоих есть 2 плоские грани', 'Оба состоят только из плоских граней'],
        'И у цилиндра, и у конуса есть кривая поверхность и плоское круглое основание (у цилиндра 2 круглых основания без острой вершины, у конуса — 1 круглое основание и 1 острая вершина).',
        { mode: 'mc', trap: 'Путаница в общих признаках цилиндра и конуса' });
    },
    function () { // T19 [高階] 組合模型中點數「有曲面」的立體（過濾干擾項！）
      var nPrism = H.ri(3, 6), nPyr = H.ri(1, 3), nCyl = H.ri(2, 5), nCone = H.ri(1, 4), nSph = H.ri(1, 3);
      var curved = nCyl + nCone + nSph;
      var tot = nPrism + nPyr + curved;
      var name = H.pick(H.NAMES);
      return H.mkQ(3, name + ' использовал(а) ' + nPrism + ' призм(ы), ' + nPyr + ' пирамид(ы), ' + nCyl + ' цилиндр(а/ов), ' + nCone + ' конус(а/ов) и ' + nSph + ' шар(а/ов) для постройки замка. Сколько всего фигур с кривой поверхностью?',
        curved + ' шт.', [tot + ' шт.', (nCyl + nSph) + ' шт.', (nPrism + nPyr) + ' шт.'],
        'Кривую поверхность имеют цилиндры, конусы и шары: ' + nCyl + ' + ' + nCone + ' + ' + nSph + ' = ' + curved + ' шт. (у призм и пирамид только плоские грани, их не считаем!).',
        { mode: 'fill', trap: 'Продвинутая сортировка: пропуск конусов или ошибочное добавление призм и пирамид' });
    },
    function () { // T20 [高階] 蒙眼摸立體推理（三維特徵配對）
      var riddles = [
        { clue: 'У неё 1 острая вершина, плоское круглое основание и изогнутая боковая поверхность', ans: 'Конус', wr: ['Пирамида', 'Цилиндр', 'Шар'] },
        { clue: 'У неё нет острой вершины, есть 2 одинаковых плоских круга, а если положить на бок — она катится', ans: 'Цилиндр', wr: ['Конус', 'Призма', 'Шар'] },
        { clue: 'У неё 1 острая вершина, на ощупь все грани плоские, кривых поверхностей совсем нет', ans: 'Пирамида', wr: ['Конус', 'Призма', 'Цилиндр'] }
      ];
      var r = H.pick(riddles);
      return H.mkQ(3, 'В волшебной коробке лежит объёмная фигура. Саша потрогал её и сказал: « ' + r.clue + ' ». Что это за фигура?',
        r.ans, r.wr,
        'По подсказке « ' + r.clue + ' » можно сделать вывод, что это точно ' + r.ans + '!',
        { mode: 'mc', trap: 'Продвинутое определение фигуры по совокупности признаков' });
    }
  ];

  // =========================================================================
  // 13. MATH-P1-13-SHAPES2D：平面圖形（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-13-SHAPES2D'] = [
    function () { // T01 [SVG] 辨認三角形
      return H.mkQ(1, 'Какая плоская фигура изображена на рисунке?',
        'Треугольник', ['Четырёхугольник', 'Пятиугольник', 'Круг'],
        'Фигура ограничена 3 прямыми линиями и имеет 3 угла — это треугольник.',
        { mode: 'mc', svg: H.SVG1.shape2D('tri') });
    },
    function () { // T02 [SVG] 辨認四邊形
      return H.mkQ(1, 'Какая плоская фигура изображена на рисунке?',
        'Четырёхугольник', ['Треугольник', 'Пятиугольник', 'Шестиугольник'],
        'Фигура ограничена 4 прямыми линиями — это четырёхугольник.',
        { mode: 'mc', svg: H.SVG1.shape2D('quad') });
    },
    function () { // T03 [SVG] 辨認五邊形
      return H.mkQ(1, 'Посчитай количество прямых сторон. Какая плоская фигура на рисунке?',
        'Пятиугольник', ['Четырёхугольник', 'Шестиугольник', 'Треугольник'],
        'Насчитывается 5 прямых сторон, значит, это пятиугольник.',
        { mode: 'mc', svg: H.SVG1.shape2D('pent') });
    },
    function () { // T04 [SVG] 辨認六邊形
      return H.mkQ(1, 'Посчитай количество прямых сторон. Какая плоская фигура на рисунке?',
        'Шестиугольник', ['Пятиугольник', 'Четырёхугольник', 'Треугольник'],
        'Насчитывается 6 прямых сторон, значит, это шестиугольник.',
        { mode: 'mc', svg: H.SVG1.shape2D('hex') });
    },
    function () { // T05 [SVG] 辨認圓形
      return H.mkQ(1, 'Какая плоская фигура изображена на рисунке?',
        'Круг', ['Шар', 'Треугольник', 'Четырёхугольник'],
        'Это плоский круг (обратите внимание: шар — объёмная фигура, а плоская называется кругом).',
        { mode: 'mc', svg: H.SVG1.shape2D('circle') });
    },
    function () { // T06 多邊形有幾條直邊
      var p = H.pick([['Треугольник', 3], ['Четырёхугольник', 4], ['Пятиугольник', 5], ['Шестиугольник', 6]]);
      var wr = [3, 4, 5, 6].filter(function (n) { return n !== p[1]; }).map(function (n) { return n + ' шт.'; });
      return H.mkQ(1, 'У фигуры « ' + p[0] + ' » сколько прямых сторон?',
        p[1] + ' шт.', wr,
        p[0] + ' имеет следующее количество прямых сторон: ' + p[1] + ' .', { mode: 'fill' });
    },
    function () { // T07 由邊數定形狀名稱
      var p = H.pick([['Треугольник', 3], ['Четырёхугольник', 4], ['Пятиугольник', 5], ['Шестиугольник', 6]]);
      var wr = ['Треугольник', 'Четырёхугольник', 'Пятиугольник', 'Шестиугольник'].filter(function (s) { return s !== p[0]; });
      return H.mkQ(1, 'Замкнутая плоская фигура ограничена ровно ' + p[1] + ' прямыми сторонами. Что это за фигура?',
        p[0], wr,
        'имеет следующее количество прямых сторон: ' + p[1] + ' прямыми сторонами ограничена замкнутая фигура: ' + p[0] + '。', { mode: 'mc' });
    },
    function () { // T08 圓形有多少條直邊
      return H.mkQ(1, 'Сколько прямых сторон у круга?',
        '0 шт.', ['1 сторона', '2 стороны', '4 стороны'],
        'Круг ограничен только 1 замкнутой кривой линией и не имеет прямых сторон (0 сторон).', { mode: 'fill' });
    },
    function () { // T09 生活物件平面形狀配對
      var items = [
        ['Поверхность карты «Октопус»', 'Четырёхугольник', ['Треугольник', 'Круг', 'Пятиугольник']],
        ['Поверхность монеты в 1 доллар', 'Круг', ['Четырёхугольник', 'Треугольник', 'Шестиугольник']],
        ['Поверхность чертёжного угольника', 'Треугольник', ['Четырёхугольник', 'Круг', 'Пятиугольник']],
        ['Каждая ячейка пчелиных сот', 'Шестиугольник', ['Четырёхугольник', 'Треугольник', 'Круг']]
      ];
      var it = H.pick(items);
      return H.mkQ(1, '"' + it[0] + ' » — какую форму имеет?',
        it[1], it[2],
        it[0] + ' — по форме это ' + it[1] + '。', { mode: 'mc' });
    },
    function () { // T10 飲管圍多邊形
      var n = H.pick([3, 4, 5, 6]);
      var map = { 3: 'Треугольник', 4: 'Четырёхугольник', 5: 'Пятиугольник', 6: 'Шестиугольник' };
      var wr = ['Треугольник', 'Четырёхугольник', 'Пятиугольник', 'Шестиугольник'].filter(function (s) { return s !== map[n]; });
      return H.mkQ(1, 'Из ' + n + ' прямых трубочек, соединённых концами в замкнутую фигуру, какая фигура получится?',
        map[n], wr,
        n + ' прямых трубочек — это ' + n + ' прямых сторон, из них можно сложить фигуру: ' + map[n] + '。', { mode: 'mc' });
    },
    function () { // T11 釘板橡筋數頂點（角）
      var p = H.pick([['Треугольник', 3], ['Пятиугольник', 5], ['Шестиугольник', 6]]);
      var wr = [3, 4, 5, 6].filter(function (x) { return x !== p[1]; }).map(function (x) { return x + ' шт.'; });
      return H.mkQ(1, 'На доске с гвоздиками (геоборде) резинкой выложили фигуру: ' + p[0] + '. Сколько всего у неё углов?',
        p[1] + ' шт.', wr,
        p[0] + ' Есть ' + p[1] + ' сторон и ' + p[1] + ' углов.', { mode: 'fill' });
    },
    function () { // T12 區分平面圖形與立體圖形
      var ans = H.pick(['Пятиугольник', 'Шестиугольник', 'Треугольник', 'Круг']);
      return H.mkQ(1, 'Какая из следующих фигур является 【плоской фигурой】 (а не объёмной)?',
        ans, ['Шар', 'Цилиндр', 'Пирамида'],
        ans + ' — это плоская фигура; шар, цилиндр и пирамида — объёмные фигуры.', { mode: 'mc' });
    },
    function () { // T13 [SVG][陷阱] 用立體底面印出平面圖形
      var cases = [
        ['Цилиндр', 'cylinder', 'Круг', ['Треугольник', 'Четырёхугольник', 'Пятиугольник']],
        ['Конус', 'cone', 'Круг', ['Треугольник', 'Четырёхугольник', 'Шестиугольник']],
        ['Прямоугольный параллелепипед (четырёхугольная призма)', 'prism', 'Четырёхугольник', ['Круг', 'Треугольник', 'Пятиугольник']]
      ];
      var c = H.pick(cases);
      return H.mkQ(2, 'Если плоское основание предмета « ' + c[0] + ' » обмакнуть в штемпельную краску и поставить отпечаток на белой бумаге, какая плоская фигура получится?',
        c[2], c[3],
        c[0] + ': его основание — ' + c[2] + ', поэтому отпечатается фигура: ' + c[2] + '!',
        { mode: 'mc', trap: 'Путаница между названием объёмной фигуры и плоской формой её основания', svg: H.SVG1.solidFig(c[1]) });
    },
    function () { // T14 [陷阱] 旋轉圖形形狀不變
      return H.mkQ(2, 'Если повернуть квадрат под наклоном (острым углом вверх), останется ли он четырёхугольником?',
        'Да, он по-прежнему квадрат (и четырёхугольник)',
        ['Нет, он стал треугольником', 'Нет, он стал пятиугольником', 'Нет, он стал кругом'],
        'Поворот фигуры не меняет количество её сторон и форму — это по-прежнему квадрат / четырёхугольник!',
        { mode: 'mc', trap: 'Ошибочное мнение, что повёрнутый квадрат перестаёт быть квадратом / четырёхугольником' });
    },
    function () { // T15 [陷阱] 沒有封閉（有缺口）不算多邊形
      return H.mkQ(2, 'Маша нарисовала 4 прямые линии, но две из них не соединились (остался разрыв). Является ли эта фигура четырёхугольником?',
        'Нет, потому что она незамкнутая',
        ['Да, потому что есть 4 прямые линии', 'Да, потому что есть прямые стороны', 'Да, это пятиугольник'],
        'Многоугольник должен быть ограничен прямыми линиями, 【соединёнными концами и полностью замкнутыми】; если есть разрыв, это не четырёхугольник!',
        { mode: 'mc', trap: 'Игнорирование условия замкнутости многоугольника' });
    },
    function () { // T16 [陷阱] 含曲線邊不算三角形／多邊形
      return H.mkQ(2, 'Кусочек пиццы имеет форму, ограниченную «2 прямыми и 1 кривой линией» (сектор). Является ли он треугольником?',
        'Нет, потому что все стороны треугольника должны быть прямыми линиями',
        ['Да, потому что у него ровно 3 стороны', 'Да, это четырёхугольник', 'Да, потому что у него есть острые углы'],
        'Все 3 стороны треугольника 【должны быть прямыми линиями】; если есть хотя бы одна кривая, это не треугольник!',
        { mode: 'mc', trap: 'Игнорирование того, что все стороны многоугольника должны быть прямыми' });
    },
    function () { // T17 [陷阱] 兩個正方形拼在一起變什麼形？
      return H.mkQ(2, 'Если вплотную сложить рядом 2 одинаковых квадрата, какая фигура получится по внешнему контуру?',
        'Прямоугольник (четырёхугольник)', ['Восьмиугольник', 'Шестиугольник', 'Треугольник'],
        'Если сложить два квадрата вместе, снаружи остаётся только 4 прямые стороны — это прямоугольник (четырёхугольник), а вовсе не восьмиугольник!',
        { mode: 'mc', trap: 'Ошибочное сложение количества сторон (ответ «восьмиугольник»)' });
    },
    function () { // T18 [陷阱] 香港集合包容概念：正方形與長方形均屬四邊形
      return H.mkQ(2, 'Согласно классификации в программе математики начальной школы Гонконга, какое из следующих утверждений 【верно】?',
        'И квадрат, и прямоугольник относятся к четырёхугольникам',
        ['Только прямоугольник относится к четырёхугольникам, а квадрат — нет', 'Только квадрат относится к четырёхугольникам, а прямоугольник — нет', 'Квадрат, прямоугольник и круг относятся к четырёхугольникам'],
        'Любая замкнутая плоская фигура, ограниченная 4 прямыми линиями, является четырёхугольником, поэтому и квадрат, и прямоугольник — четырёхугольники!',
        { mode: 'mc', trap: 'Упущение того, что и квадрат, и прямоугольник относятся к четырёхугольникам' });
    },
    function () { // T19 [高階] 長方形紙剪去 1 隻角變成五邊形！
      return H.mkQ(3, 'У прямоугольного листа цветной бумаги сначала было 4 угла. Если по прямой линии 【отрезать 1 маленький угол】, в какую фигуру превратится оставшийся лист?',
        'Пятиугольник', ['Треугольник', 'Четырёхугольник', 'Шестиугольник'],
        'Если отрезать 1 уголок, появится 1 новая косая сторона: вместо 4 сторон станет 5, значит, это пятиугольник!',
        { mode: 'mc', trap: 'Пространственное воображение (усложн.): ошибка — считать, что после отрезания 1 угла останется 3 угла и получится треугольник' });
    },
    function () { // T20 [高階] 數組合隱藏圖形（2 小拼 1 大 ＝ 3 個）
      var isSq = H.ri(0, 1) === 1;
      if (isSq) {
        return H.mkQ(3, 'Нарисовали 2 одинаковых маленьких квадрата вплотную друг к другу (как две клетки рядом, слева и справа). Сколько 【всего】 четырёхугольников можно сосчитать на рисунке?',
          '3 раза', ['2 монеты', '4 числа', '1 монета'],
          '1 левый маленький квадрат + 1 правый маленький квадрат + 1 большой прямоугольник из них обоих = всего 3 четырёхугольника!',
          { mode: 'fill', trap: 'Подсчёт составных фигур (усложн.): пропуск большого внешнего четырёхугольника' });
      }
      return H.mkQ(3, 'В большом треугольнике из вершины провели прямую линию к основанию, разделив его на 2 маленьких треугольника (левый и правый). Сколько 【всего】 треугольников можно сосчитать на рисунке?',
        '3 раза', ['2 монеты', '4 числа', '1 монета'],
        '1 левый маленький треугольник + 1 правый маленький треугольник + 1 большой треугольник целиком = всего 3 треугольника!',
        { mode: 'fill', trap: 'Подсчёт составных фигур (усложн.): пропуск большого внешнего треугольника' });
    }
  ];

  // =========================================================================
  // 14. MATH-P1-14-LINES：直線與曲線（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-14-LINES'] = [
    function () { // T01 [SVG] 辨認直線
      return H.mkQ(1, 'Какая линия нарисована на рисунке ниже?',
        'Прямая линия', ['Кривая линия', 'Круг', 'Пирамида'],
        'Эта линия ровная и не изгибается — это прямая линия.',
        { mode: 'mc', svg: H.SVG1.lineFig('straight') });
    },
    function () { // T02 [SVG] 辨認曲線
      return H.mkQ(1, 'Какая линия нарисована на рисунке ниже?',
        'Кривая линия', ['Прямая линия', 'Квадрат', 'Треугольник'],
        'Эта линия изогнутая — это кривая линия.',
        { mode: 'mc', svg: H.SVG1.lineFig('curve') });
    },
    function () { // T03 [SVG] 同時有直線和曲線的圖形
      return H.mkQ(1, 'Посмотри на контур полукруга ниже: из каких линий он состоит?',
        'Есть и прямая, и кривая линии', ['Только прямые линии', 'Только кривые линии', 'Нет линий'],
        'Нижняя часть полукруга — прямая линия, а верхняя дуга — кривая линия, поэтому здесь есть и прямая, и кривая.',
        { mode: 'mc', svg: H.SVG1.lineFig('both') });
    },
    function () { // T04 畫直線的文具
      return H.mkQ(1, 'Какую из следующих канцелярских принадлежностей нужно использовать, чтобы начертить в тетради ровную прямую линию?',
        'Линейка', ['Круглая монета', 'Ластик', 'Точилка для карандашей'],
        'По ровному краю линейки можно начертить ровную прямую линию.', { mode: 'mc' });
    },
    function () { // T05 生活物件找直線
      var straightObj = H.pick(['Ровный край книги', 'Ровный край школьной доски', 'Натянутый шнурок', 'Край дверной рамы']);
      return H.mkQ(1, 'Какой из следующих примеров из жизни больше всего похож на 【прямую линию】?',
        straightObj, ['Радуга на небе', 'Круглый обруч', 'Изогнутый контур банана'],
        straightObj + ' не имеет изгибов и является примером прямой линии.', { mode: 'mc' });
    },
    function () { // T06 生活物件找曲線
      var curveObj = H.pick(['Радуга на небе', 'Круглый обруч', 'Волнистая лента', 'Край банана']);
      return H.mkQ(1, 'Какой из следующих примеров из жизни больше всего похож на 【кривую линию】?',
        curveObj, ['Край линейки', 'Край учебника математики', 'Натянутая резинка'],
        curveObj + ' имеет изогнутую форму, это пример кривой линии.', { mode: 'mc' });
    },
    function () { // T07 圓形只有曲線
      return H.mkQ(1, 'Из каких линий состоит контур «круга»?',
        'Только кривые линии', ['Только прямые линии', 'Есть и прямая, и кривая линии', 'Только 4 прямые линии'],
        'Круг ограничен 1 плавной кривой линией и не имеет прямых линий.', { mode: 'mc' });
    },
    function () { // T08 三角形／正方形／長方形只有直線
      var shape = H.pick(['Треугольник', 'Квадрат', 'Прямоугольник', 'Пятиугольник']);
      return H.mkQ(1, '"' + shape + ' » — из каких линий состоит контур этой фигуры?',
        'Только прямые линии', ['Только кривые линии', 'Есть и прямая, и кривая линии', 'Нет прямых линий'],
        shape + ': все стороны этой фигуры — прямые линии.', { mode: 'mc' });
    },
    function () { // T09 大楷字母只有直線
      var ch = H.pick(['A', 'E', 'F', 'H', 'L', 'T', 'Z']);
      return H.mkQ(1, 'Стандартная печатная заглавная английская буква « ' + ch + ' » — из каких линий она состоит?',
        'Только прямые линии', ['Только кривые линии', 'Есть и прямая, и кривая линии', 'Только круги'],
        'Буква ' + ch + ' состоит только из ровных прямых линий.', { mode: 'mc' });
    },
    function () { // T10 大楷字母只有曲線
      var ch = H.pick(['C', 'O', 'S']);
      return H.mkQ(1, 'Стандартная печатная заглавная английская буква « ' + ch + ' » — из каких линий она состоит?',
        'Только кривые линии', ['Только прямые линии', 'Есть и прямая, и кривая линии', 'Только 2 прямые линии'],
        'Буква ' + ch + ' вся изогнутая, в ней только кривые линии.', { mode: 'mc' });
    },
    function () { // T11 阿拉伯數字線條分類
      var isCur = H.ri(0, 1) === 1;
      var num = isCur ? H.pick(['0', '3', '8']) : H.pick(['1', '4', '7']);
      return H.mkQ(1, 'Стандартная цифра « ' + num + ' » — из каких линий она состоит?',
        isCur ? 'Только кривые линии' : 'Только прямые линии',
        [isCur ? 'Только прямые линии' : 'Только кривые линии', 'Есть и прямая, и кривая линии', 'Вообще нет никаких линий'],
        'Цифра ' + num + (isCur ? ' состоит только из изогнутых кривых линий.' : ' состоит только из ровных прямых линий.'), { mode: 'mc' });
    },
    function () { // T12 兩點間直線最短
      var name = H.pick(H.NAMES);
      return H.mkQ(1, name + ' От дома до школы ведут две дороги: дорога А — 【прямая линия】, а дорога Б — изогнутая 【кривая линия】. Какая дорога короче?',
        'Дорога А (прямая короче)', ['Дорога Б (кривая короче)', 'Обе дороги одинаковой длины', 'Невозможно сравнить'],
        'Расстояние между двумя точками по прямой — самое короткое!', { mode: 'mc' });
    },
    function () { // T13 [SVG][陷阱] 斜放的線仍是直線！
      return H.mkQ(2, 'Линия на рисунке ниже расположена наклонно (ни горизонтально, ни вертикально). К какому виду линий она относится?',
        'Прямая линия', ['Кривая линия', 'Наполовину прямая, наполовину кривая', 'Дуга окружности'],
        'Если сама линия ровная и не изгибается, то неважно, расположена ли она горизонтально, вертикально или наклонно — это всё равно 【прямая линия】!',
        { mode: 'mc', trap: 'Ошибочное мнение, что наклонная линия не является прямой', svg: H.SVG1.lineFig('straight') });
    },
    function () { // T14 [陷阱] 同時有直線和曲線的大楷字母
      var ch = H.pick(['B', 'D', 'P', 'R']);
      return H.mkQ(2, 'Стандартная печатная заглавная английская буква « ' + ch + ' » — из каких линий она состоит?',
        'Есть и прямая, и кривая линии', ['Только кривые линии', 'Только прямые линии', 'Только 1 прямая линия'],
        'Буква ' + ch + ' Слева есть ровная прямая линия, а справа — изогнутая кривая, значит, есть обе!',
        { mode: 'mc', trap: 'Пропуск прямой части (ошибочный ответ «только кривые»)' });
    },
    function () { // T15 [陷阱] 折線（Z 字形／閃電形）全部都是直線！
      return H.mkQ(2, 'Соня с помощью линейки начертила ломаную линию в форме буквы «Z», похожую на молнию. Содержит ли эта фигура кривые линии?',
        'Не содержит, все линии прямые', ['Содержит, потому что у неё есть повороты', 'Все линии кривые', 'Есть 2 кривые и 1 прямая линия'],
        'Ломаная линия с острыми углами поворота состоит из нескольких соединённых прямых линий, в ней 【совсем нет кривых】!',
        { mode: 'mc', trap: 'Принятие ломаной линии с углами за кривую' });
    },
    function () { // T16 [陷阱] 繩子放鬆 vs 拉緊的變化
      return H.mkQ(2, 'На столе лежит шерстяная нитка, изогнутая волной (кривая линия). Если крепко натянуть оба конца нитки, в какую линию она теперь превратится?',
        'Прямая линия', ['По-прежнему кривая линия', 'Круг', 'Есть и прямая, и кривая линии'],
        'Когда мягкую нить натягивают до ровного состояния, кривая линия превращается в прямую!',
        { mode: 'mc', trap: 'Невнимание к тому, что при выпрямлении предмета меняется вид линии' });
    },
    function () { // T17 [SVG][陷阱] 數半圓有幾條直線和幾條曲線
      return H.mkQ(2, 'Посмотри на полукруг ниже: сколько всего прямых и сколько кривых линий в его контуре?',
        '1 прямая линия и 1 кривая линия', ['0 прямых линий и 1 кривая линия', '2 прямые линии и 1 кривая линия', '1 прямая линия и 2 кривые линии'],
        'Нижняя часть полукруга — это 1 прямая линия, а верхняя дуга — 1 кривая линия!',
        { mode: 'mc', trap: 'Забыли посчитать 1 прямую линию внизу полукруга', svg: H.SVG1.lineFig('both') });
    },
    function () { // T18 [陷阱] 操場跑道形（兩直道＋兩彎道）
      return H.mkQ(2, 'Беговая дорожка на школьном стадионе имеет два длинных прямых участка и два закруглённых поворота на концах. Из каких линий состоит внешний контур дорожки?',
        '2 прямые и 2 кривые линии', ['Только 1 кривая линия', '4 прямые линии', '1 прямая линия и 1 кривая линия'],
        'По бокам дорожки — 2 прямые линии, а с двух концов — 2 кривые линии. Вместе есть и прямые, и кривые линии!',
        { mode: 'mc', trap: 'Ошибочно приняли всю дорожку за круг, состоящий только из кривой линии' });
    },
    function () { // T19 [高階] 漢字筆畫純直線辨別
      var straightChar = H.pick(['Дес.', '工', '王', '土']);
      return H.mkQ(3, 'У какого из этих китайских иероглифов печатная форма 【состоит только из прямых линий】, совсем без изогнутых штрихов?',
        '"' + straightChar + '"', ['«九»', '«心»', '«乙»'],
        '"' + straightChar + ' » состоит только из прямых горизонтальных и вертикальных штрихов, а в иероглифах «九, 心, 乙» есть изогнутые кривые штрихи!',
        { mode: 'mc', trap: 'Продвинутое наблюдение за геометрией знаков' });
    },
    function () { // T20 [高階] 拱門外框（長方形上方接半圓，不計內部重疊邊！）
      return H.mkQ(3, '【Внешняя рамка】 окна имеет форму арки и состоит из «1 прямоугольника внизу» и «1 полукруга сверху», соединённых без линии на стыке. Сколько всего прямых и кривых линий во 【внешней рамке】 этой арки?',
        '3 прямые и 1 кривая линия', ['4 прямые и 1 кривая линия', '2 прямые и 2 кривые линии', '3 прямые и 2 кривые линии'],
        'Во внешней рамке арки только 3 прямые линии — слева, справа и снизу (верхняя сторона прямоугольника внутри, поэтому не входит во внешнюю рамку), плюс 1 кривая линия полукруга сверху!',
        { mode: 'mc', trap: 'Продвинутый составной контур: ошибочно посчитали внутреннюю скрытую сторону как 4-ю прямую линию' });
    }
  ];

  // =========================================================================
  // 15. MATH-P1-15-POSITION：基本方向與相對位置（20 種題型）
  // =========================================================================
  var ROW_SETS = [
    ['яблоко', 'Банан', 'апельсин', 'Груша', 'Виноград'],
    ['Котёнок', 'Щенок', 'Зайчик', 'Мишка', 'Утёнок'],
    ['Карандаш', 'Ластик', 'Линейка', 'Ножницы', 'рюкзак'],
    ['Автобус', 'Такси', 'Трамвай', 'Микроавтобус', 'Велосипед']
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
      return H.mkQ(1, 'Посмотри на рисунок ниже. Что находится 【левее всего】?',
        items[0], [items[4], items[1], items[2]],
        'Ближе всего к стрелке «← Лево» находится « ' + items[0] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T02 [SVG] 最右邊是哪一個
      var items = pickRow();
      return H.mkQ(1, 'Посмотри на рисунок ниже. Что находится 【правее всего】?',
        items[4], [items[0], items[3], items[2]],
        'Ближе всего к стрелке «Право →» находится « ' + items[4] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T03 [SVG] 某物品的左邊是哪一個
      var items = pickRow(), k = H.ri(1, 4);
      var wr = otherItems(items, k - 1);
      return H.mkQ(1, 'Посмотри на рисунок ниже. Что находится рядом с « ' + items[k] + ' » 【слева】?',
        items[k - 1], wr,
        'Среди четырёх чисел « ' + items[k] + ' » на одну клетку влево — это « ' + items[k - 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T04 [SVG] 某物品的右邊是哪一個
      var items = pickRow(), k = H.ri(0, 3);
      var wr = otherItems(items, k + 1);
      return H.mkQ(1, 'Посмотри на рисунок ниже. Что находится рядом с « ' + items[k] + ' » 【справа】?',
        items[k + 1], wr,
        'Среди четырёх чисел « ' + items[k] + ' » на одну клетку вправо — это « ' + items[k + 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T05 [SVG] 在 A 和 B 之間的是哪一個
      var items = pickRow(), k = H.ri(1, 3);
      var wr = otherItems(items, k);
      return H.mkQ(1, 'Посмотри на рисунок ниже. Что находится 【между】 « ' + items[k - 1] + ' » и « ' + items[k + 1] + ' »?',
        items[k], wr,
        'Между « ' + items[k - 1] + ' » и « ' + items[k + 1] + ' » находится « ' + items[k] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T06 [SVG] 正中間的是哪一個
      var items = pickRow();
      return H.mkQ(1, 'Посмотри на рисунок ниже. Какой из 5 предметов стоит 【ровно посередине】?',
        items[2], [items[1], items[3], items[0]],
        'Ровно посередине среди 5 предметов находится 3-й, то есть « ' + items[2] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T07 [SVG] 由左數起第 N 個
      var items = pickRow(), n = H.ri(2, 4);
      var wr = otherItems(items, n - 1);
      return H.mkQ(1, 'Посмотри на рисунок ниже. Если считать 【слева】, какой предмет ' + n + ' -й по счёту?',
        items[n - 1], wr,
        'Считаем слева направо до ' + n + ' -й клетки — это « ' + items[n - 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T08 [SVG] 由右數起第 N 個
      var items = pickRow(), n = H.ri(2, 4);
      var idx = 5 - n;
      var wr = otherItems(items, idx);
      return H.mkQ(1, 'Посмотри на рисунок ниже. Если считать 【справа】, какой предмет ' + n + ' -й по счёту?',
        items[idx], wr,
        'Считаем справа налево до ' + n + ' -й клетки — это « ' + items[idx] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T09 上、中、下三層書架位置
      var books = H.pick([['Книга сказок', 'Учебник математики', 'Книжка с картинками'], ['Игрушка', 'Кубики', 'футбольный мяч']]);
      var askTop = H.ri(0, 1) === 1;
      return H.mkQ(1, 'На полке для игрушек три яруса: « ' + books[0] + ' » стоит выше, чем « ' + books[1] + ' », и ниже, чем « ' + books[2] + ' » стоит выше, чем « ' + books[1] + ' ». Что находится 【 ' + (askTop ? 'на самом верху' : 'в самом низу') + ' 】?',
        askTop ? books[0] : books[2],
        [books[1], askTop ? books[2] : books[0], 'На одном уровне'],
        'Порядок сверху вниз: ' + books[0] + ', ' + books[1] + ', ' + books[2] + '。', { mode: 'mc' });
    },
    function () { // T10 前後排隊順序
      var ps = [H.NAMES[0], H.NAMES[1], H.NAMES[2]];
      var askFront = H.ri(0, 1) === 1;
      return H.mkQ(1, 'В очереди за билетами ' + ps[0] + ' стоит ближе к началу, чем ' + ps[1] + ', и дальше, чем ' + ps[2] + ' стоит ближе к началу, чем ' + ps[1] + '. Кто стоит 【 ' + (askFront ? 'в самом начале' : 'в самом конце') + '】?',
        askFront ? ps[0] : ps[2], [ps[1], askFront ? ps[2] : ps[0], 'Невозможно определить'],
        'Порядок от начала к концу: ' + ps[0] + ' → ' + ps[1] + ' → ' + ps[2] + '。', { mode: 'mc' });
    },
    function () { // T11 [SVG] 某物品的左邊共有多少個
      var items = pickRow(), k = H.ri(1, 4);
      var wr = [0, 1, 2, 3, 4].filter(function (x) { return x !== k; }).slice(0, 3).map(function (x) { return x + ' шт.'; });
      return H.mkQ(1, 'Посмотри на рисунок ниже. Сколько всего предметов от « ' + items[k] + ' » 【слева】?',
        k + ' шт.', wr,
        'Посчитай все клетки от « ' + items[k] + ' » налево (не считая самой этой клетки): всего ' + k + ' шт.',
        { mode: 'fill', svg: H.SVG1.posRow(items) });
    },
    function () { // T12 [SVG] 某物品的右邊共有多少個
      var items = pickRow(), k = H.ri(0, 3), ans = 4 - k;
      var wr = [0, 1, 2, 3, 4].filter(function (x) { return x !== ans; }).slice(0, 3).map(function (x) { return x + ' шт.'; });
      return H.mkQ(1, 'Посмотри на рисунок ниже. Сколько всего предметов от « ' + items[k] + ' » 【справа】?',
        ans + ' шт.', wr,
        'Посчитай все клетки от « ' + items[k] + ' » направо (не считая самой этой клетки): всего ' + ans + ' шт.',
        { mode: 'fill', svg: H.SVG1.posRow(items) });
    },
    function () { // T13 [SVG][陷阱] 「由右數起」方向混淆陷阱
      var items = pickRow(), n = H.pick([2, 4]);
      var rightIdx = 5 - n, leftTrap = n - 1;
      var rest = items.filter(function (_, i) { return i !== rightIdx && i !== leftTrap; });
      return H.mkQ(2, 'Внимательно проверь направление: посмотри на рисунок ниже. Если считать 【справа】, какой предмет ' + n + ' -й по счёту?',
        items[rightIdx], [items[leftTrap], rest[0], rest[1]],
        'Нужно считать с правого края от « ' + items[4] + ' » как с 1-го и двигаться влево: ' + n + ' -й — это « ' + items[rightIdx] + ' » (не ошибись, посчитав слева как « ' + items[leftTrap] + '"!)。',
        { mode: 'mc', trap: 'Не заметили «считать справа» и по привычке посчитали слева', svg: H.SVG1.posRow(items) });
    },
    function () { // T14 [SVG][陷阱] 逆向問句：「A 在誰的左邊？」
      var items = pickRow(), k = H.ri(1, 3);
      var ansIdx = k + 1, trapIdx = k - 1;
      var rest = items.filter(function (_, i) { return i !== ansIdx && i !== trapIdx && i !== k; });
      return H.mkQ(2, 'Внимательно читай условие! Посмотри на рисунок ниже: « ' + items[k] + ' » находится сразу 【слева】 от какого предмета?',
        items[ansIdx], [items[trapIdx], items[k], rest[0]],
        '"' + items[k] + ' » стоит от « ' + items[ansIdx] + ' » слева (внимание: спрашивается не что слева от « ' + items[k] + ' »!).',
        { mode: 'mc', trap: 'Перепутали обратный вопрос «Слева от кого стоит A?» с вопросом «Кто стоит слева от A?»', svg: H.SVG1.posRow(items) });
    },
    function () { // T15 [SVG][陷阱] 逆向問句：「A 在誰的右邊？」
      var items = pickRow(), k = H.ri(1, 3);
      var ansIdx = k - 1, trapIdx = k + 1;
      var rest = items.filter(function (_, i) { return i !== ansIdx && i !== trapIdx && i !== k; });
      return H.mkQ(2, 'Внимательно читай условие! Посмотри на рисунок ниже: « ' + items[k] + ' » находится сразу 【справа】 от какого предмета?',
        items[ansIdx], [items[trapIdx], items[k], rest[0]],
        '"' + items[k] + ' » стоит от « ' + items[ansIdx] + ' » справа (внимание: спрашивается не что справа от « ' + items[k] + ' »!).',
        { mode: 'mc', trap: 'Перепутали обратный вопрос «Справа от кого стоит A?» с вопросом «Кто стоит справа от A?»', svg: H.SVG1.posRow(items) });
    },
    function () { // T16 [陷阱] 排隊總人數（前面 a 人、後面 b 人 → 記得加上自己！）
      var name = H.pick(H.NAMES), a = H.ri(3, 7), b = H.ri(3, 7), tot = a + b + 1;
      return H.mkQ(2, 'Ребята стоят в очереди на школьный автобус. Там стоит ' + name + ': впереди ' + a + ' чел., а позади ' + b + ' чел. Сколько 【всего】 человек в этой очереди?',
        tot + ' чел.', [(a + b) + ' чел.', (tot + 1) + ' чел.', (a + b - 1) + ' чел.'],
        'Впереди ' + a + ' чел. + ' + name + ' сам(а) 1 чел. + позади ' + b + ' чел. = ' + tot + ' чел. (не забудь посчитать самого себя!).',
        { mode: 'fill', trap: 'При подсчёте всех в очереди забыли посчитать самого главного героя' });
    },
    function () { // T17 [陷阱] 排第 N 個 → 前面有 N－1 人！
      var name = H.pick(H.NAMES), n = H.ri(4, 9), ans = n - 1;
      return H.mkQ(2, 'Ребята стоят в очереди за наградами. Если считать с начала, ' + name + ' стоит на позиции № ' + n + ' шт. ' + name + ': сколько ребят стоит 【впереди】?',
        ans + ' чел.', [n + ' чел.', (n + 1) + ' чел.', (ans - 1) + ' чел.'],
        'стоит на позиции № ' + n + ' -е место означает, что вместе с собой это ' + n + ' чел., значит впереди ' + n + ' − 1 = ' + ans + ' чел.!',
        { mode: 'fill', trap: 'Перепутали «какой по счёту» и «сколько человек впереди»' });
    },
    function () { // T18 [陷阱] 樓層上下移動（由 1 樓或 2 樓往上走 k 層）
      var startF = H.ri(2, 4), up = H.ri(2, 4), endF = startF + up;
      var name = H.pick(H.NAMES);
      return H.mkQ(2, name + ' Сначала были на ' + startF + ' -м этаже, поднялись на лифте вверх на ' + up + ' эт. На какой этаж поднялись сейчас?',
        endF + ' -й этаж', [(endF - 1) + ' -й этаж', (endF + 1) + ' -й этаж', Math.abs(startF - up) + ' -й этаж'],
        'имеет следующее количество прямых сторон: ' + startF + ' -й этаж, вверх на ' + up + ' эт.: ' + startF + ' + ' + up + ' = ' + endF + ' -й этаж.',
        { mode: 'fill', trap: 'Путаница со сложением/вычитанием этажей или пропуск этажей при счёте' });
    },
    function () { // T19 [高階] 排隊兩端重複計算（由左第 a、由右第 b → a ＋ b － 1！）
      var name = H.pick(H.NAMES), a = H.ri(4, 7), b = H.ri(3, 6), tot = a + b - 1;
      return H.mkQ(3, 'Ряд ребят делает общее фото. Если считать слева, ' + name + ' стоит на позиции № ' + a + ' -й по счёту, а если считать справа, ' + name + ' стоит на позиции № ' + b + ' -й по счёту. Сколько 【всего】 ребят в этом ряду?',
        tot + ' чел.', [(a + b) + ' чел.', (a + b + 1) + ' чел.', (tot - 1) + ' чел.'],
        name + ' посчитали дважды (и слева, и справа), поэтому нужно вычесть 1 лишний раз: ' + a + ' + ' + b + ' − 1 = ' + tot + ' чел.!',
        { mode: 'fill', trap: 'Продвинутая задача на очередь: главного героя посчитали дважды и не вычли 1' });
    },
    function () { // T20 [高階] 面對面左右相反！
      var hand = H.ri(0, 1) === 1 ? 'правая рука' : 'левая рука';
      var opp = hand === 'правая рука' ? 'слева' : 'справа';
      var same = hand === 'правая рука' ? 'справа' : 'слева';
      return H.mkQ(3, 'Учитель стоит 【лицом】 к классу на утренней зарядке. Поднята его 【 ' + hand + ' 】. С точки зрения сидящих учеников, с какой стороны от них находится поднятая рука учителя?',
        opp, [same, 'спереди', 'сзади'],
        'Когда два человека стоят 【лицом друг к другу】, право и лево меняются местами: у учителя ' + hand + ' окажется для учеников ' + opp + '!',
        { mode: 'mc', trap: 'Продвинутая пространственная относительность: забыли, что при положении лицом друг к другу право и лево меняются местами' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
