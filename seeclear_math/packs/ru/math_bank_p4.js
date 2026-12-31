(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['ru']=r.LM_MATH_BANKS_BY_LANG['ru']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 4 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
        '<text x="130" y="122" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Длина ' + L + ' ' + u + '</text>' +
        '<text x="38" y="68" text-anchor="end" font-size="11.5" font-weight="800" fill="#0F172A">' + W + ' ' + u + '</text>' +
        '<text x="130" y="74" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369A1">ширина выреза ' + notchW + ' ' + u + '</text>' +
        '<text x="105" y="45" font-size="10.5" font-weight="800" fill="#DC2626">глубина ' + notchD + ' ' + u + '</text>' +
      '</svg>';
    },

    // 4. 3x3 八方向地圖（items: { NW, N, NE, W, C, E, SW, S, SE }，附正北方向標）
    compassGrid: function (items) {
      var order = [
        [items.NW || '', items.N || '', items.NE || ''],
        [items.W || '', items.C || 'центр', items.E || ''],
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
        '<text x="264" y="14" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">Север</text>';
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'количество') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['ru'];
  B.P4 = B.P4 || {};

  function lcm(a, b) { return Math.round((a * b) / H.gcd(a, b)); }

  // =========================================================================
  // 01. MATH-P4-01-MUL2D：兩位數乘兩／三位數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-01-MUL2D'] = [
    function () { // T01 兩位數 × 整十數
      var a = H.ri(23, 79), b = H.ri(2, 9) * 10, ans = a * b;
      return H.mkQ(1, 'Вычисли: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans / 10), String(ans + b), String(ans - a)],
        'Сначала считаем ' + a + ' × ' + (b / 10) + ' = ' + (a * b / 10) + ', затем допишем в конец произведения один 0 и получим ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數 × 兩位數（基本直式）
      var a = H.ri(21, 59), b = H.ri(13, 38);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      var ans = a * b;
      return H.mkQ(1, 'Вычисли: ' + a + ' × ' + b + ' =',
        String(ans), [String(a * (b % 10) + a * Math.floor(b / 10)), String(ans + 10), String(ans - 10)],
        'Разложим по действиям в столбик: ' + a + ' × ' + (b % 10) + ' = ' + (a * (b % 10)) + '；' + a + ' × ' + (Math.floor(b / 10) * 10) + ' = ' + (a * Math.floor(b / 10) * 10) + '; сложим и получим ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 三位數 × 兩位數（基本）
      var a = H.ri(123, 349), b = H.ri(12, 34);
      if (b % 10 === 0) b += 3;
      var ans = a * b;
      return H.mkQ(1, 'Вычисли: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans + 100), String(ans - 100), String(ans + b)],
        a + ' × ' + (b % 10) + ' = ' + (a * (b % 10)) + ', прибавим ' + a + ' × ' + (Math.floor(b / 10) * 10) + ' = ' + (a * Math.floor(b / 10) * 10) + ', итого получим ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 中間有 0 的三位數 × 兩位數
      var h = H.ri(2, 6), u = H.ri(3, 9), a = h * 100 + u, b = H.ri(14, 36);
      if (b % 10 === 0) b += 2;
      var ans = a * b;
      return H.mkQ(1, 'Вычисли: ' + a + ' × ' + b + ' =',
        String(ans), [String((h * 10 + u) * b), String(ans + 100), String(ans - 10)],
        'В разряде десятков 0 при умножении даёт 0, не забудь прибавить перенос из единиц: ' + a + ' × ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 末尾有 0 的簡便計算（兩因數尾均有 0）
      var a = H.ri(12, 45) * 10, b = H.ri(2, 8) * 10, ans = a * b;
      return H.mkQ(1, 'Вычисли: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans / 10), String(ans * 10), String(ans + 100)],
        'Сначала считаем ' + (a / 10) + ' × ' + (b / 10) + ' = ' + ((a / 10) * (b / 10)) + ', затем допишем два 0 и получим ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 兩位數乘兩位數估算
      var a = H.pick([29, 31, 49, 51, 69]), b = H.pick([19, 21, 39, 41]);
      var est = Math.round(a / 10) * 10 * Math.round(b / 10) * 10;
      return H.mkQ(1, 'Какое из следующих чисел ближе всего к результату оценки « ' + a + ' × ' + b + ' »?',
        String(est), [String(est / 10), String(est + 400), String(Math.max(100, est - 300))],
        a + ' ≈ ' + (Math.round(a / 10) * 10) + '，' + b + ' ≈ ' + (Math.round(b / 10) * 10) + ', прикидка около ' + est + '。', { mode: 'mc' });
    },
    function () { // T07 乘法直式第二行代表意義（十位補 0 概念）
      var a = H.ri(32, 68), b = H.ri(23, 47);
      if (b % 10 === 0) b += 4;
      var tens = Math.floor(b / 10);
      return H.mkQ(1, 'При вычислении в столбик « ' + a + ' × ' + b + ' », когда умножаем на цифру десятков множителя « ' + tens + ' » число ' + a + ', какое выражение на самом деле вычисляется?',
        a + ' × ' + (tens * 10), [a + ' × ' + tens, a + ' × ' + (b % 10), a + ' + ' + (tens * 10)],
        'Цифра в разряде десятков множителя ' + tens + ' обозначает ' + (tens * 10) + ', поэтому второе неполное произведение равно ' + a + ' × ' + (tens * 10) + ' = ' + (a * tens * 10) + '。', { mode: 'mc' });
    },
    function () { // T08 乘法結合律巧算（25 × 4 / 125 × 8）
      var pack = H.pick([
        [25, 4, H.ri(13, 37)],
        [125, 8, H.ri(11, 29)]
      ]);
      var ans = pack[0] * pack[1] * pack[2];
      return H.mkQ(1, 'Удобный способ: ' + pack[0] + ' × ' + pack[2] + ' × ' + pack[1] + ' =',
        String(ans), [String(ans / 10), String(ans + 100), String(pack[2] * 10)],
        'Сначала считаем ' + pack[0] + ' × ' + pack[1] + ' = ' + (pack[0] * pack[1]) + ', затем умножьте на ' + pack[2] + ' равно ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物總價（單價 × 數量）
      var item = H.pick(H.ITEMS_STATIONERY), p = H.ri(14, 38), q = H.ri(12, 28);
      var tot = p * q;
      return H.mkQ(1, 'Школа заказала ' + q + ' комплектов ' + item + ', каждый комплект стоит ' + p + ' долл. Сколько всего долл. нужно заплатить?',
        tot + ' руб.', [(tot + p) + ' руб.', (tot - q) + ' руб.', (p + q) + ' руб.'],
        'Общая стоимость = ' + p + ' × ' + q + ' = ' + tot + ' руб.', { mode: 'fill' });
    },
    function () { // T10 座位排數總人數
      var rows = H.ri(16, 28), seats = H.ri(18, 32), tot = rows * seats;
      return H.mkQ(1, 'В актовом зале расставили ' + rows + ' рядов стульев, в каждом ряду по ' + seats + ' стульев. Сколько всего стульев в актовом зале?',
        tot + ' шт.', [(rows + seats) + ' шт.', (tot + seats) + ' шт.', (tot - rows) + ' шт.'],
        'Всего = ' + seats + ' × ' + rows + ' = ' + tot + ' шт.).', { mode: 'fill' });
    },
    function () { // T11 兩位數乘兩位數積的位數
      return H.mkQ(1, 'Сколько цифр может быть в произведении двух любых двузначных чисел?',
        'Трёхзначное или четырёхзначное число', ['Обязательно трёхзначное число', 'Обязательно четырёхзначное число', 'Двузначное или трёхзначное число'],
        'Наименьшее: 10 × 10 = 100 (трёхзначное); наибольшее: 99 × 99 = 9801 (четырёхзначное), поэтому возможны только трёхзначные или четырёхзначные числа.', { mode: 'mc' });
    },
    function () { // T12 四格面積法拆解對應
      var a = H.pick([23, 34, 42, 53]), b = H.pick([16, 27, 38]);
      var a1 = Math.floor(a / 10) * 10, a2 = a % 10, b1 = Math.floor(b / 10) * 10, b2 = b % 10;
      var ans = a * b;
      return H.mkQ(1, 'При вычислении способом разложения на четыре части ' + a + ' × ' + b + ', разложим ' + a + ' как (' + a1 + ' + ' + a2 + '), а ' + b + ' как (' + b1 + ' + ' + b2 + '). Чему равна сумма всех четырёх произведений?',
        String(ans), [String(a1 * b1 + a2 * b2), String(ans + 10), String(ans - 10)],
        'Четыре части равны ' + (a1 * b1) + ' + ' + (a1 * b2) + ' + ' + (a2 * b1) + ' + ' + (a2 * b2) + ' = ' + ans + ' (не забудь перекрёстные произведения!).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 乘積末尾有多少個 0（25×40 / 150×40）
      var pack = H.pick([
        [25, 40, '3 раза', '1000'],
        [50, 60, '3 раза', '3000'],
        [125, 80, '4 числа', '10000'],
        [250, 40, '4 числа', '10000']
      ]);
      return H.mkQ(2, 'В выражении « ' + pack[0] + ' × ' + pack[1] + ' » сколько всего «0» на конце произведения? (Осторожно: при умножении могут появиться дополнительные 0!)',
        pack[2], ['1 монета', '2 монеты', '5 чисел'],
        pack[0] + ' × ' + pack[1] + ' = ' + pack[3] + ', в конце всего ' + pack[2] + ' нулей (нужно считать не только исходные нули в множителях!).',
        { mode: 'mc', trap: 'Умножение множителей даёт дополнительные нули в конце' });
    },
    function () { // T14 [陷阱] 隱藏數量「一打 / 一星期 / 半年 / 來回」
      var name = H.pick(H.NAMES), perDay = H.ri(18, 35);
      var weeks = H.ri(2, 4), days = weeks * 7, tot = perDay * days;
      return H.mkQ(2, name + ' Каждый день записывали по ' + perDay + ' иероглифов и занимались ' + weeks + ' недель подряд. Сколько всего иероглифов написано?',
        tot + ' шт.', [(perDay * weeks) + ' шт.', (perDay * weeks * 5) + ' шт.', (tot + perDay) + ' шт.'],
        '1 неделя = 7 дней, ' + weeks + ' нед. = ' + days + ' дн.; всего написано ' + perDay + ' × ' + days + ' = ' + tot + ' иероглифов.',
        { mode: 'fill', trap: 'Скрытая величина (1 неделя = 7 дней)' });
    },
    function () { // T15 [陷阱] 買 12 套送 1 套 / 每盒 12 件（一打半＝18）
      var price = H.ri(14, 28), ans = price * 18;
      var snack = H.pick(['пирожное', 'булочка', 'яблоко', 'апельсин']);
      return H.mkQ(2, 'У фигуры « ' + snack + ' стоит ' + price + ' руб. Тётя Лена купила «полторы дюжины». Сколько всего рублей нужно заплатить?',
        ans + ' руб.', [(price * 12) + ' руб.', (price * 6) + ' руб.', (price * 15) + ' руб.'],
        '«Полторы дюжины» = 12 + 6 = 18 шт.; стоимость = ' + price + ' × 18 = ' + ans + ' руб.',
        { mode: 'fill', trap: 'Скрытая величина (полторы дюжины = 18)' });
    },
    function () { // T16 [陷阱] 單程與來回距離（每天來回 × 星期）
      var dist = H.ri(125, 245), days = H.pick([12, 14, 15]);
      var ans = dist * 2 * days;
      return H.mkQ(2, 'От дома Димы до школы ' + dist + ' м. Каждый день он ходит в школу и обратно пешком. За ' + days + ' учебных дней сколько всего метров он прошёл?',
        ans + ' м', [(dist * days) + ' м', (ans + dist) + ' м', (dist * 4 * days) + ' м'],
        'Расстояние туда и обратно за день = ' + dist + ' × 2 = ' + (dist * 2) + ' м; ' + days + ' дней всего прошёл ' + (dist * 2) + ' × ' + days + ' = ' + ans + ' м (не забудь умножить на 2!).',
        { mode: 'fill', trap: 'Забыто умножение на 2 для пути туда и обратно' });
    },
    function () { // T17 [陷阱] 多餘資訊干擾（人數與單價）
      var books = H.ri(16, 28), pBook = H.ri(32, 48), pBag = H.ri(120, 180);
      var ans = books * pBook;
      return H.mkQ(2, 'В книжном магазине одна энциклопедия стоит ' + pBook + ' руб., а один рюкзак стоит ' + pBag + ' руб. Библиотека купила только ' + books + ' энциклопедий. Сколько всего рублей нужно заплатить?',
        ans + ' руб.', [(ans + pBag) + ' руб.', (books * pBag) + ' руб.', (books * (pBook + pBag)) + ' руб.'],
        'Цена рюкзака — лишнее условие, стоимость = ' + pBook + ' × ' + books + ' = ' + ans + ' руб.',
        { mode: 'fill', trap: 'Лишние данные (отвлекающая информация)' });
    },
    function () { // T18 [陷阱] 積的變化規律（一個因數看錯位或擴大）
      var a = H.ri(16, 34), wrongB = 21, rightB = 12;
      var diff = a * (wrongB - rightB);
      return H.mkQ(2, 'Маша, вычисляя « ' + a + ' × 12», по ошибке приняла 12 за 21. На сколько её ответ оказался больше правильного?',
        String(diff), [String(a * 12), String(a * 21), String(9)],
        'Было прибавлено лишних (21 − 12) = 9 раз по ' + a + ', поэтому получилось больше на ' + a + ' × 9 = ' + diff + '。',
        { mode: 'fill', trap: 'Ошибка в прочтении множителя и поиск разницы' });
    },
    function () { // T19 [高階] 團體購票（主角和 N 位朋友 + 成人票，列式應用題）
      var name = H.pick(H.NAMES), friends = H.ri(11, 17);
      var kids = friends + 1; // 主角 + 朋友！
      var pKid = H.ri(24, 38), pAdult = H.ri(55, 75), adults = 2;
      var tot = kids * pKid + adults * pAdult;
      return H.mkQ(3, '(Текстовая задача с записью решения) Взрослый билет в парк аттракционов стоит ' + pAdult + ' руб., детский — ' + pKid + ' руб. 2 учителя повели в парк ' + name + ' и ' + friends + ' учеников. Сколько всего рублей нужно заплатить за билеты для всех?',
        tot + ' руб.', [(friends * pKid + adults * pAdult) + ' руб.', (kids * pKid) + ' руб.', ((kids + adults) * pKid) + ' руб.'],
        'Всего детей = ' + name + ' (1 чел.) + ' + friends + ' учеников = ' + kids + ' чел.! Решение: ' + pAdult + ' × ' + adults + ' + ' + pKid + ' × (' + friends + ' + 1) = ' + (adults * pAdult) + ' + ' + (kids * pKid) + ' = ' + tot + ' руб.',
        { mode: 'word', trap: 'Главный герой и N одноклассников (забыли прибавить 1)' });
    },
    function () { // T20 [高階] 四位數數字卡拼最大積（高階思維）
      var pack = H.pick([
        ['2, 4, 6, 8', '82 × 64', 82 * 64, 84 * 62],
        ['3, 5, 7, 9', '93 × 75', 93 * 75, 95 * 73],
        ['1, 4, 6, 9', '91 × 64', 91 * 64, 94 * 61]
      ]);
      var best = Math.max(pack[2], pack[3]);
      var bestExpr = pack[2] >= pack[3] ? pack[1] : pack[1].replace(/(\d)(\d) × (\d)(\d)/, '$1$4 × $3$2');
      return H.mkQ(3, '(Задача на смекалку) Используя карточки с цифрами « ' + pack[0] + ' » по одному разу, составь два двузначных числа так, чтобы их произведение было «наибольшим». Чему равно это наибольшее произведение?',
        String(best), [String(Math.min(pack[2], pack[3])), String(best - 100), String(best + 20)],
        'В старшие разряды ставим наибольшие две цифры, и чем ближе числа друг к другу, тем больше произведение: ' + bestExpr + ' = ' + best + ' (сравним две пары, поменяв местами единицы: ' + pack[2] + ' и ' + pack[3] + ', берём большее ' + best + ')。',
        { mode: 'word', trap: 'Для наибольшего произведения разность между числами должна быть минимальной' });
    }
  ];

  // =========================================================================
  // 02. MATH-P4-02-DIV2D：兩位數除兩／三位數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-02-DIV2D'] = [
    function () { // T01 整十數除整百數（口算消零）
      var d = H.ri(3, 9) * 10, q = H.ri(4, 12), n = d * q;
      return H.mkQ(1, 'Вычисли: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q * 10), String(q + 1), String(Math.max(1, q - 1))],
        'Зачеркнём по одному 0 на конце делимого и делителя: ' + (n / 10) + ' ÷ ' + (d / 10) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數除兩位數（整除）
      var d = H.ri(12, 24), q = H.ri(3, 4), n = d * q;
      return H.mkQ(1, 'Вычисли: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 2)],
        d + ' × ' + q + ' = ' + n + ', значит частное равно ' + q + '。', { mode: 'fill' });
    },
    function () { // T03 兩位數除三位數（商為一位數，整除）
      var d = H.ri(24, 48), q = H.ri(4, 9), n = d * q;
      return H.mkQ(1, 'Вычисли: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q * 10)],
        'Разбей ' + d + ' округляем до круглого десятка для подбора частного, проверяем: ' + d + ' × ' + q + ' = ' + n + ', частное равно ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數除三位數（商為兩位數，整除）
      var d = H.ri(14, 34), q = H.ri(12, 27), n = d * q;
      return H.mkQ(1, 'Вычисли: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 10)],
        'Сначала берём первые две цифры и делим на ' + d + ' — получаем десятки частного, затем сносим единицы и продолжаем деление: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T05 有餘數的除法
      var d = H.ri(16, 32), q = H.ri(11, 24), r = H.ri(3, d - 3), n = d * q + r;
      return H.mkQ(1, 'Вычисли: ' + n + ' ÷ ' + d + ' = (запиши частное и остаток)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        d + ' × ' + q + ' = ' + (d * q) + ', остаток = ' + n + ' − ' + (d * q) + ' = ' + r + ' (остаток всегда меньше делителя ' + d + ')。', { mode: 'fill' });
    },
    function () { // T06 商中間有 0 的除法（如 624 ÷ 12 ＝ 52？改 416 ÷ 13? 用 q = 20+r 不對，三位數除以兩位數商最多兩位，所以做 4 位或 3 位末尾 0！）
      var d = H.ri(15, 29), q = H.ri(2, 4) * 10, r = H.ri(2, d - 3), n = d * q + r;
      return H.mkQ(1, 'Вычисли: ' + n + ' ÷ ' + d + ' = (обрати внимание: если единиц не хватает для деления, в частном нужно дописать 0!)',
        q + ' … ' + r, [(q / 10) + ' … ' + r, (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        'В десятках частного ' + (q / 10) + ' , после чего остаток единиц ' + r + ' меньше делителя ' + d + ' , поэтому в разряд единиц нужно записать 0, получаем ' + q + ' … ' + r + '。', { mode: 'fill' });
    },
    function () { // T07 判斷商是幾位數
      var d = H.ri(26, 45), n = H.ri(180, d * 10 - 15);
      return H.mkQ(1, 'Не выполняя деление столбиком, определите, сколько цифр будет в частном выражения « ' + n + ' ÷ ' + d + ' »?',
        'Однозначное число', ['Двузначное число', 'Трёхзначное число', 'Четырёхзначное число'],
        'Первые две цифры делимого ' + Math.floor(n / 10) + ' ) меньше делителя ( ' + d + ', на десятки не делится (меньше делителя), поэтому частное — однозначное число.', { mode: 'mc' });
    },
    function () { // T08 試商方向概念（四捨法把除數看小，初商易偏大）
      var d = H.pick([21, 32, 41, 52]);
      return H.mkQ(1, 'При делении на « ' + d + ' » для подбора частного мы обычно округляем делитель в меньшую сторону, заменяя ' + d + ' на ' + (Math.floor(d / 10) * 10) + ' . Если произведение пробного частного и делителя оказалось больше делимого, как нужно скорректировать частное?',
        'Уменьшить пробное частное на 1', ['Увеличить пробное частное на 1', 'Прибавить остаток к частному', 'Пересчитать, округлив в большую сторону'],
        'При округлении в меньшую сторону делитель уменьшается, поэтому пробное частное может оказаться велико; если произведение слишком большое, нужно уменьшить частное на 1.', { mode: 'mc' });
    },
    function () { // T09 除法驗算（商 × 除數 ＋ 餘數 ＝ 被除數）
      var d = H.ri(18, 35), q = H.ri(12, 22), r = H.ri(4, 15), n = d * q + r;
      return H.mkQ(1, 'Число разделили на ' + d + ', частное — ' + q + ', остаток ' + r + '. Чему равно делимое?',
        String(n), [String(d * q), String(d * q - r), String(d * (q + r))],
        'Делимое = делитель × частное + остаток = ' + d + ' × ' + q + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T10 餘數與除數的關係（最大餘數）
      var d = H.ri(19, 46);
      return H.mkQ(1, 'В примере «□ ÷ ' + d + ' = 15 (ост. ★)» чему может быть равен наибольший остаток ★?',
        String(d - 1), [String(d), String(d + 1), '14'],
        'Остаток должен быть меньше делителя, поэтому наибольший остаток = делитель - 1 = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T11 均分應用題（整除）
      var perBox = H.ri(15, 28), boxes = H.ri(12, 25), tot = perBox * boxes;
      return H.mkQ(1, 'На фабрике изготовили ' + tot + ' пряников, по ' + perBox + ' шт. в каждой коробке. Сколько всего коробок получилось?',
        boxes + ' пач.', [(boxes + 1) + ' пач.', (boxes - 1) + ' пач.', (boxes + 10) + ' пач.'],
        tot + ' ÷ ' + perBox + ' = ' + boxes + ' кор.', { mode: 'fill' });
    },
    function () { // T12 求單價（總價 ÷ 數量）
      var item = H.pick(H.ITEMS_STATIONERY), qty = H.ri(14, 26), price = H.ri(12, 29), tot = qty * price;
      return H.mkQ(1, 'Анна Петровна купила ' + qty + ' шт.: ' + item + ', и заплатила за всё ' + tot + ' руб. Сколько в среднем стоит 1 ' + item + ')?',
        price + ' руб.', [(price + 2) + ' руб.', (price - 2) + ' руб.', (qty) + ' руб.'],
        'Цена за штуку = ' + tot + ' ÷ ' + qty + ' = ' + price + ' руб.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 餘數邏輯：進一法（「最少需要」旅遊巴／箱子）
      var cap = H.pick([28, 36, 42, 45]), full = H.ri(4, 8), rem = H.ri(5, cap - 5);
      var people = cap * full + rem, need = full + 1;
      return H.mkQ(2, 'На школьную экскурсию отправляются ' + people + ' учителей и учеников. В один автобус помещается не более ' + cap + ' человек. Какое наименьшее количество автобусов нужно заказать?',
        need + ' такси', [full + ' такси', (need + 1) + ' такси', rem + ' такси'],
        people + ' ÷ ' + cap + ' = ' + full + ' (такси) … ' + rem + ' (чел.); оставшимся ' + rem + ' чел. всё равно нужен ещё 1 автобус (округление с избытком), всего нужно ' + full + ' + 1 = ' + need + ' авт.',
        { mode: 'fill', trap: 'Логика остатка: округление в большую сторону (наименьшее количество)' });
    },
    function () { // T14 [陷阱] 餘數邏輯：去尾法（「最多可買／可做」）
      var price = H.ri(24, 39), q = H.ri(6, 12), rem = H.ri(8, price - 3);
      var budget = price * q + rem;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(2, 'Цена 1 ' + item + ' стоит ' + price + ' руб., бюджет на день спорта — ' + budget + ' руб. Какое наибольшее количество можно купить: ' + item + '?',
        q + ' шт.:', [(q + 1) + ' шт.:', rem + ' шт.:', (q - 1) + ' шт.:'],
        budget + ' ÷ ' + price + ' = ' + q + ' (шт.), ост. ' + rem + ' (руб.); остатка денег не хватит ещё на одну покупку (округление с недостатком), можно купить максимум ' + q + ' шт.',
        { mode: 'fill', trap: 'Логика остатка: округление с недостатком (максимум покупок)' });
    },
    function () { // T15 [陷阱] 末尾同時劃 0 後，餘數忘記補回 0！
      var d = H.pick([20, 30, 40, 50]), q = H.ri(12, 19), r = H.pick([10, 20]);
      if (r >= d) r = 10;
      var n = d * q + r;
      return H.mkQ(2, 'Вычисли удобным способом « ' + n + ' ÷ ' + d + ' ». Чему равны частное и остаток? (Будь внимателен с остатком!)',
        q + ' … ' + r, [q + ' … ' + (r / 10), (q * 10) + ' … ' + r, (q + 1) + ' … ' + (r / 10)],
        'Если зачеркнуть по одному 0 в делимом и делителе, частное не изменится (останется ' + q + '), но остаток уменьшится в 10 раз, поэтому нужно дописать один 0 — остаток равен ' + r + ' (а не ' + (r / 10) + '!)。',
        { mode: 'mc', trap: 'Забыли дописать ноль к остатку после сокращения нулей' });
    },
    function () { // T16 [陷阱] 還差多少才能裝滿最後一盒（除數 － 餘數）
      var box = H.ri(18, 28), full = H.ri(11, 18), rem = H.ri(5, box - 4);
      var tot = box * full + rem, need = box - rem;
      return H.mkQ(2, 'В пекарне испекли ' + tot + ' шт. печенья, в одну банку помещается ' + box + ' шт. Сколько ещё минимум нужно испечь печений, чтобы разложить всё по полным банкам без остатка?',
        need + ' шт.', [rem + ' шт.', (full + 1) + ' шт.', (box + rem) + ' шт.'],
        tot + ' ÷ ' + box + ' = ' + full + ' (банок), ост. ' + rem + ' (шт.); в последней банке не хватает ' + box + ' − ' + rem + ' = ' + need + ' шт.',
        { mode: 'fill', trap: 'Дополнение остатка (делитель минус остаток)' });
    },
    function () { // T17 [陷阱] 使商是兩位數的方格最小填法
      var d = H.pick([34, 45, 56, 63]);
      var tens = Math.floor(d / 10);
      var unit = d % 10;
      // □28 ÷ 34: 若前兩位 □2 >= 34，□ 最小要填 4（因 32 < 34！）
      var mid = unit - 2; // 確保 tens*10 + mid < d
      var minDigit = tens + 1;
      return H.mkQ(2, 'Чтобы при делении трёхзначного числа «□ ' + mid + '8 ÷ ' + d + ' » в частном получилось «двузначное число», какую наименьшую цифру нужно поставить в окошко □?',
        String(minDigit), [String(tens), String(minDigit + 1), '9'],
        'Чтобы частное было двузначным, первые две цифры «□ ' + mid + ' » должны быть больше или равны ' + d + '. Если поставить ' + tens + '，' + tens + '' + mid + ' ＜ ' + d + ' , то не разделится, поэтому наименьшая цифра — ' + minDigit + '!',
        { mode: 'fill', trap: 'Ошибка на границе разрядности частного' });
    },
    function () { // T18 [陷阱] 逆向倍數（甲是乙的 N 倍，知甲求乙）
      var club = H.pick(H.CLUBS), k = H.ri(12, 18), b = H.ri(14, 25), a = k * b;
      return H.mkQ(2, 'В школьной библиотеке ' + a + ' книг со сказками, что ровно в ' + k + ' раз(а) больше, чем справочников. Сколько в библиотеке справочников?',
        b + ' кн.', [(a * k) + ' кн.', (a - k) + ' кн.', (b + 2) + ' кн.'],
        'Книг со сказками в ' + k + ' раз(а) больше, чем справочников; чтобы найти меньшее количество справочников, используем деление: ' + a + ' ÷ ' + k + ' = ' + b + ' кн.',
        { mode: 'fill', trap: 'Обратная задача на кратность: ошибочное умножение' });
    },
    function () { // T19 [高階] 雙重餘數邏輯（包成箱，餘下再散賣求總收入，列式應用題）
      var perBox = 24, boxes = H.ri(11, 16), rem = H.ri(6, 18), tot = perBox * boxes + rem;
      var pBox = 120, pOne = 6;
      var rev = boxes * pBox + rem * pOne;
      return H.mkQ(3, '(Текстовая задача с решением) На ферме собрали ' + tot + ' апельсинов разложили по ' + perBox + ' шт. в один ящик (цена за ящик — ' + pBox + ' руб.), а оставшиеся апельсины продали поштучно (по ' + pOne + ' руб. за штуку). Сколько рублей выручили за все апельсины?',
        rev + ' руб.', [(boxes * pBox) + ' руб.', ((boxes + 1) * pBox) + ' руб.', (tot * pOne) + ' руб.'],
        tot + ' ÷ ' + perBox + ' = ' + boxes + ' (ящ.), ост. ' + rem + ' (шт.); общая выручка = ' + pBox + ' × ' + boxes + ' + ' + pOne + ' × ' + rem + ' = ' + (boxes * pBox) + ' + ' + (rem * pOne) + ' = ' + rev + ' руб.',
        { mode: 'word', trap: 'Распределение остатка и расчёт общей выручки' });
    },
    function () { // T20 [高階] 兩步除法比較性價比（哪間更便宜）
      var p1 = H.pick([15, 18, 22]), n1 = H.pick([12, 16]), tot1 = p1 * n1;
      var p2 = p1 - 2, n2 = H.pick([18, 24]), tot2 = p2 * n2;
      return H.mkQ(3, '(Текстовая задача с решением) В магазине «А» продают ' + n1 + ' пачек молока за ' + tot1 + ' руб., а в магазине «Б» ' + n2 + ' таких же пачек молока стоят ' + tot2 + ' руб. В каком магазине одна пачка дешевле и на сколько рублей?',
        'Магазин «Б», на 2 руб. за пачку дешевле', ['Магазин «А», на 2 руб. за пачку дешевле', 'Магазин «Б», на 4 руб. за пачку дешевле', 'Цена в обоих магазинах одинаковая'],
        'В магазине «А» за пачку = ' + tot1 + ' ÷ ' + n1 + ' = ' + p1 + ' руб.; в магазине «Б» за пачку = ' + tot2 + ' ÷ ' + n2 + ' = ' + p2 + ' руб.; в магазине «Б» пачка дешевле на ' + p1 + ' − ' + p2 + ' = 2 руб.',
        { mode: 'word', trap: 'При сравнении цен за штуку нельзя сравнивать только общую стоимость' });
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
      return H.mkQ(1, n + ' — чему равно ' + k + ' -е по счёту кратное этого числа?',
        String(n * k), [String(n * (k - 1)), String(n * (k + 1)), String(n + k)],
        'Кратное № ' + k + ' = ' + n + ' × ' + k + ' = ' + (n * k) + '。', { mode: 'fill' });
    },
    function () { // T02 列出所有因數（全對才給分）
      var pack = H.pick([
        [18, '1, 2, 3, 6, 9, 18', '1, 2, 3, 6, 18', '2, 3, 6, 9, 18', '1, 2, 3, 6, 8, 18'],
        [24, '1, 2, 3, 4, 6, 8, 12, 24', '1, 2, 3, 4, 6, 12, 24', '1, 2, 4, 6, 8, 12, 24', '2, 3, 4, 6, 8, 12, 24'],
        [28, '1, 2, 4, 7, 14, 28', '1, 2, 4, 7, 28', '1, 2, 4, 14, 28', '2, 4, 7, 14, 28'],
        [30, '1, 2, 3, 5, 6, 10, 15, 30', '1, 2, 3, 5, 6, 15, 30', '1, 3, 5, 6, 10, 15, 30', '1, 2, 5, 6, 10, 15, 30']
      ]);
      return H.mkQ(1, 'Перечисли ' + pack[0] + ' — «все делители» этого числа (балл ставится только за полный верный список):',
        pack[1], [pack[2], pack[3], pack[4]],
        'С помощью пар («радуги») найди все числа, на которые делится ' + pack[0] + ' без остатка, не забудь 1 и само число: ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 數因數個數
      var n = H.pick([16, 20, 24, 32, 36]);
      var fs = getFactors(n);
      return H.mkQ(1, 'Цифра ' + n + ' — сколько всего различных делителей у этого числа?',
        fs.length + ' шт.', [(fs.length - 1) + ' шт.', (fs.length + 1) + ' шт.', (fs.length - 2) + ' шт.'],
        n + ' — все делители этого числа: ' + fs.join(', ') + ', всего ' + fs.length + ' шт.', { mode: 'fill' });
    },
    function () { // T04 判斷哪個是倍數
      var n = H.pick([7, 8, 9, 12, 13]), good = n * H.ri(5, 9);
      return H.mkQ(1, 'Какое из следующих чисел для числа ' + n + ' является кратным?',
        String(good), [String(good + 2), String(good - 3), String(good + 5)],
        good + ' ÷ ' + n + ' = ' + (good / n) + ', без остатка, значит ' + good + ' означает ' + n + ' (кратно этому числу).', { mode: 'mc' });
    },
    function () { // T05 判斷哪個是因數
      var n = H.pick([48, 56, 60, 72]), fs = getFactors(n).filter(function (x) { return x > 3 && x < n; });
      var good = H.pick(fs);
      var bads = [7, 11, 13, 17, 19, 23].filter(function (x) { return n % x !== 0; }).slice(0, 3);
      return H.mkQ(1, 'Какое из следующих чисел для числа ' + n + ' является делителем?',
        String(good), bads.map(String),
        n + ' ÷ ' + good + ' = ' + (n / good) + ' (делится нацело), значит ' + good + ' означает ' + n + ' (является делителем этого числа).', { mode: 'mc' });
    },
    function () { // T06 最大因數與最小倍數概念
      var n = H.ri(17, 65);
      return H.mkQ(1, 'Для числа ' + n + ' чему равны «наибольший делитель» и «наименьшее кратное»?',
        'Все по ' + n, ['1 и ' + n, n + ' и ' + (2 * n), '1 и ' + (2 * n)],
        'Наименьший делитель любого натурального числа — 1, а наибольший — само это число (' + n + '); наименьшее кратное — также само это число (' + n + ')。', { mode: 'mc' });
    },
    function () { // T07 因數與倍數的相互關係
      var a = H.ri(6, 9), b = H.ri(4, 8), prod = a * b;
      return H.mkQ(1, 'Поскольку ' + a + ' × ' + b + ' = ' + prod + ', какое из следующих утверждений «верно»?',
        prod + ' означает ' + a + ' (кратно этому числу), ' + a + ' означает ' + prod + ' (делитель этого числа)',
        [a + ' означает ' + prod + ' (кратно этому числу), ' + prod + ' означает ' + a + ' (делитель этого числа)',
         prod + ' означает ' + a + ' и ' + b + ' (делитель этого числа)',
         a + ' означает ' + b + ' (кратно этому числу)'],
        'Запомни правило: «большее число — кратное меньшего, меньшее число — делитель большего».', { mode: 'mc' });
    },
    function () { // T08 2 的倍數（雙數）判別
      var odd1 = H.ri(10, 49) * 2 + 1, odd2 = H.ri(50, 99) * 2 + 1, odd3 = H.ri(100, 199) * 2 + 1;
      var even = H.ri(20, 90) * 2;
      return H.mkQ(1, 'Какое из следующих чисел кратно 2 (чётное)?',
        String(even), [String(odd1), String(odd2), String(odd3)],
        'Числа, оканчивающиеся на 0, 2, 4, 6 или 8, кратны 2; здесь это только ' + even + ' подходит.', { mode: 'mc' });
    },
    function () { // T09 5 的倍數判別
      var good = H.ri(11, 39) * 5;
      return H.mkQ(1, 'Какое из следующих чисел «делится на 5 без остатка»?',
        String(good), [String(good + 2), String(good + 3), String(good - 1)],
        'Числа, оканчивающиеся на 0 или 5, кратны 5, ' + good + ' подходит.', { mode: 'mc' });
    },
    function () { // T10 3 的倍數判別（各位數字之和）
      var good = H.pick([123, 246, 357, 468, 519, 624, 735]);
      return H.mkQ(1, 'Не выполняя деления, по сумме цифр определи, какое из следующих чисел «кратно 3»?',
        String(good), [String(good + 1), String(good + 2), String(good - 1)],
        'Если сумма цифр числа делится на 3, то и само число кратно 3: ' + good + ' — сумма цифр этого числа делится на 3.', { mode: 'mc' });
    },
    function () { // T11 某範圍內某數的倍數個數
      var n = H.pick([6, 7, 8, 9]), limit = 50;
      var cnt = Math.floor(limit / n);
      return H.mkQ(1, 'От 1 до ' + limit + ' сколько всего чисел для числа ' + n + ' является кратным?',
        cnt + ' шт.', [(cnt - 1) + ' шт.', (cnt + 1) + ' шт.', (cnt + 2) + ' шт.'],
        limit + ' ÷ ' + n + ' = ' + cnt + ' … ' + (limit % n) + ', поэтому всего ' + cnt + ' шт.', { mode: 'fill' });
    },
    function () { // T12 排長方形陣列（因數配對數）
      var n = H.pick([12, 18, 20, 24]);
      var pairs = Math.ceil(getFactors(n).length / 2);
      return H.mkQ(1, 'Разбей ' + n + ' одинаковых квадратных карточек, сложенных без зазоров в прямоугольник (повороты не считаются разными, например 2×6 и 6×2 — один и тот же способ): сколько всего разных способов получится?',
        pairs + ' сп.', [(pairs * 2) + ' сп.', (pairs + 1) + ' сп.', (pairs - 1) + ' сп.'],
        'Число способов равно количеству пар делителей числа ' + n + ' (всего ' + getFactors(n).length + ' делителей, которые образуют ' + pairs + ' пар(ы)), то есть ' + pairs + ' сп.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 某數同時是「A 的倍數」也是「A 的因數」
      var k = H.ri(14, 48);
      return H.mkQ(2, 'Загаданное число одновременно является для числа ' + k + ' делителем и для числа ' + k + ' кратным. Чему равно это загаданное число?',
        String(k), ['1', String(2 * k), String(k * k)],
        'Наибольший делитель и наименьшее кратное числа — это само число, поэтому обоим условиям удовлетворяет только ' + k + '!',
        { mode: 'fill', trap: 'Наибольший делитель равен наименьшему кратному' });
    },
    function () { // T14 [陷阱] 完全平方數的因數個數是單數（如 36 有 9 個，不是 10 個！）
      var s = H.pick([4, 6, 8, 9]), n = s * s, fs = getFactors(n);
      return H.mkQ(2, 'Для числа ' + n + ' — сколько всего различных делителей у этого числа? (Осторожно с повторяющимся делителем ' + s + ' × ' + s + '!)',
        fs.length + ' шт.', [(fs.length + 1) + ' шт.', (fs.length - 1) + ' шт.', (fs.length + 2) + ' шт.'],
        n + ' — делители этого числа: ' + fs.join(', ') + '. Поскольку ' + s + ' × ' + s + ' = ' + n + '，' + s + ' учитывается только один раз, всего получается нечётное число (' + fs.length + ' ) делителей!',
        { mode: 'fill', trap: 'У полного квадрата повторяющийся делитель учитывается только один раз' });
    },
    function () { // T15 [陷阱] 同時是 2、3、5 的倍數（最小兩位/三位數）
      var min2 = 30, min3 = 120;
      var ask3 = H.ri(0, 1) === 1;
      return H.mkQ(2, 'Какое «наименьшее ' + (ask3 ? 'Ср' : 'дву') + ' значное число» одновременно кратно 2, 3 и 5?',
        String(ask3 ? min3 : min2),
        ask3 ? ['105', '110', '150'] : ['15', '20', '60'],
        'Число, кратное одновременно 2 и 5, должно оканчиваться на 0; чтобы оно ещё делилось на 3, оно должно быть кратно 30; наименьшее ' + (ask3 ? 'Трёхзначное число — 120' : 'Двузначное число — 30') + '。',
        { mode: 'fill', trap: 'Общее кратное 2, 3 и 5 всегда оканчивается на 0' });
    },
    function () { // T16 [陷阱] 某區間內（如 30 至 60 之間）的倍數
      var n = H.pick([7, 8, 9]), lo = 30, hi = 60;
      var list = [];
      for (var v = lo; v <= hi; v++) if (v % n === 0) list.push(v);
      return H.mkQ(2, 'за ' + lo + ' — ' + hi + ' : чему равна сумма всех чисел, кратных ' + n + ' ?',
        String(list.reduce(function (a, b) { return a + b; }, 0)),
        [String(list[0] + list[list.length - 1]), String(list.reduce(function (a, b) { return a + b; }, 0) - list[0]), String(list.length)],
        'Подходящие кратные: ' + list.join(', ') + ', сумма = ' + list.join(' + ') + ' = ' + list.reduce(function (a, b) { return a + b; }, 0) + '。',
        { mode: 'fill', trap: 'Пропущены граничные числа в промежутке или указано их количество вместо суммы' });
    },
    function () { // T17 [陷阱] 質數概念預熱（只有 2 個因數的數 vs 1 只有 1 個因數）
      return H.mkQ(2, 'Какое из следующих утверждений о количестве делителей числа «1» является «верным»?',
        'У числа 1 только 1 делитель (само число 1)', ['У числа 1 есть 2 делителя', 'У числа 1 нет ни одного делителя', '1 не является делителем других целых чисел'],
        'У числа 1 только 1 делитель; кроме того, 1 — наименьший делитель любого натурального числа.', { mode: 'mc', trap: 'Ошибочное мнение, что у каждого числа не менее 2 делителей' });
    },
    function () { // T18 [陷阱] 既是 A 的因數，又是 B 的倍數
      var pack = H.pick([
        [36, 6, '6, 12, 18, 36', '6, 12, 18', '12, 18, 36', '1, 6, 12, 18, 36'],
        [48, 8, '8, 16, 24, 48', '8, 16, 24', '8, 16, 32, 48', '1, 8, 16, 24, 48'],
        [40, 5, '5, 10, 20, 40', '5, 10, 15, 20, 40', '5, 10, 20', '1, 5, 10, 20, 40']
      ]);
      return H.mkQ(2, 'Выпишите все числа, которые « ' + pack[0] + ' делителем и для числа ' + pack[1] + ' , кратны ему» (засчитывается только полностью верный ответ):',
        pack[2], [pack[3], pack[4], pack[5]],
        'Сначала найдите ' + pack[0] + ' (его делители), затем выберите числа, делящиеся на ' + pack[1] + ' без остатка: ' + pack[2] + ' (не забудьте само число ' + pack[1] + ' и ' + pack[0] + ' !).',
        { mode: 'mc', trap: 'Отбор по двум условиям (включая само число и границы)' });
    },
    function () { // T19 [高階] 數字卡組 3 的倍數（填方格求所有可能值之和）
      var d1 = H.ri(2, 7), d2 = H.ri(1, 8);
      var rem = (d1 + d2) % 3;
      var cands = [];
      for (var x = 0; x <= 9; x++) if ((d1 + d2 + x) % 3 === 0) cands.push(x);
      var maxX = cands[cands.length - 1];
      return H.mkQ(3, '(Задача на размышление) Трёхзначное число « ' + d1 + '□' + d2 + ' » кратно 3. Какую «наибольшую» цифру можно вписать в клеточку □? Сколько всего подходящих цифр можно вписать?',
        'Наибольшая цифра — ' + maxX + ', всего ' + cands.length + ' шт.',
        ['Наибольшая цифра — ' + (maxX - 3) + ', всего ' + (cands.length - 1) + ' шт.', 'Наибольшая — 9, всего 3', 'Наибольшая цифра — ' + maxX + ', всего ' + (cands.length - 1) + ' шт.'],
        'Сумма цифр = ' + d1 + ' + ' + d2 + ' + □ должна быть кратна 3, можно вписать ' + cands.join(', ') + ', наибольшая — ' + maxX + ', всего ' + cands.length + ' цифр (помните: 0 можно вписать в разряд десятков!).',
        { mode: 'mc', trap: 'В клеточке десятков пропущен 0' });
    },
    function () { // T20 [高階] 分組活動因數篩選應用題
      var tot = H.pick([36, 42, 48]);
      var valid = getFactors(tot).filter(function (x) { return x >= 4 && x <= 10; });
      return H.mkQ(3, '(Текстовая задача с решением) На уроке физкультуры ' + tot + ' учеников. Учитель хочет разделить их на равные группы по 4–10 человек в каждой (включая 4 и 10), чтобы никто не остался без группы. Сколькими различными способами это можно сделать?',
        valid.length + ' сп.', [(valid.length + 1) + ' сп.', (valid.length - 1) + ' сп.', getFactors(tot).length + ' сп.'],
        'Количество человек в группе должно быть делителем числа ' + tot + ' . Делители от 4 до 10: ' + valid.join(', ') + ', поэтому всего ' + valid.length + ' способов.',
        { mode: 'word', trap: 'Задача на разбиение на группы с помощью делителей в заданном промежутке' });
    }
  ];

  // =========================================================================
  // 04. MATH-P4-04-HCFLCM：公倍數與公因數（L.C.M. 與 H.C.F.，20 種題型）
  // =========================================================================
  B.P4['MATH-P4-04-HCFLCM'] = [
    function () { // T01 求兩數的 H.C.F.（最大公因數）
      var pack = H.pick([[12, 18], [16, 24], [18, 27], [20, 30], [24, 36], [28, 42]]);
      var h = H.gcd(pack[0], pack[1]);
      return H.mkQ(1, 'Найдите для ' + pack[0] + ' и ' + pack[1] + ' наибольший общий делитель (НОД):',
        String(h), [String(lcm(pack[0], pack[1])), String(h / 2 || 1), String(h * 2)],
        pack[0] + ' и ' + pack[1] + ' : наибольший из их общих делителей — ' + h + ' (не перепутайте и не найдите НОК!).', { mode: 'fill' });
    },
    function () { // T02 求兩數的 L.C.M.（最小公倍數）
      var pack = H.pick([[6, 8], [6, 9], [8, 12], [9, 12], [10, 15], [12, 18]]);
      var l = lcm(pack[0], pack[1]);
      return H.mkQ(1, 'Найдите для ' + pack[0] + ' и ' + pack[1] + ' наименьшее общее кратное (НОК):',
        String(l), [String(H.gcd(pack[0], pack[1])), String(pack[0] * pack[1]), String(l * 2)],
        pack[0] + ' и ' + pack[1] + ' : первое совпадающее кратное — ' + l + '。', { mode: 'fill' });
    },
    function () { // T03 列出所有公因數（全對才給分）
      var pack = H.pick([
        [12, 18, '1, 2, 3, 6', '1, 2, 3', '2, 3, 6', '1, 2, 3, 6, 9'],
        [16, 24, '1, 2, 4, 8', '1, 2, 4', '2, 4, 8', '1, 2, 4, 8, 16'],
        [18, 30, '1, 2, 3, 6', '1, 2, 3, 5, 6', '2, 3, 6', '1, 3, 6']
      ]);
      return H.mkQ(1, 'Перечисли ' + pack[0] + ' и ' + pack[1] + ' «все общие делители» (засчитывается только полностью верный ответ):',
        pack[2], [pack[3], pack[4], pack[5]],
        'Сначала найдите НОД, затем выпишите все делители НОД — это и будут все общие делители: ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T04 求頭三個公倍數（全對才給分）
      var pack = H.pick([[4, 6, 12], [6, 9, 18], [8, 12, 24], [6, 10, 30]]);
      var l = pack[2];
      return H.mkQ(1, 'Перечисли ' + pack[0] + ' и ' + pack[1] + ' «первые три общих кратных» (засчитывается только полностью верный ответ):',
        l + ', ' + (l * 2) + ', ' + (l * 3),
        [(pack[0] * pack[1]) + ', ' + (pack[0] * pack[1] * 2) + ', ' + (pack[0] * pack[1] * 3),
         l + ', ' + (l + pack[1]) + ', ' + (l + 2 * pack[1]),
         (l / 2) + ', ' + l + ', ' + (l * 2)],
        'Все общие кратные являются кратными НОК (' + l + '): ' + l + ', ' + (l * 2) + ', ' + (l * 3) + '。', { mode: 'mc' });
    },
    function () { // T05 倍數關係的兩數（直接秒殺 H.C.F. 與 L.C.M.）
      var sm = H.pick([6, 8, 9, 12, 15]), bg = sm * H.ri(2, 4);
      return H.mkQ(1, 'Известно, что ' + bg + ' означает ' + sm + ' , то чему равны для ' + sm + ' и ' + bg + ' их НОД и НОК соответственно?',
        'H.C.F. = ' + sm + '，L.C.M. = ' + bg,
        ['H.C.F. = ' + bg + '，L.C.M. = ' + sm, 'H.C.F. = 1，L.C.M. = ' + (sm * bg), 'H.C.F. = ' + (sm / 2) + '，L.C.M. = ' + bg],
        'Если большее число кратно меньшему, то меньшее число — это НОД (' + sm + '), а большее число — это НОК (' + bg + ')!', { mode: 'mc' });
    },
    function () { // T06 互質兩數（如 7 與 9，H.C.F.=1，L.C.M.=積）
      var pack = H.pick([[5, 8], [7, 9], [4, 9], [8, 9], [5, 12]]);
      return H.mkQ(1, pack[0] + ' и ' + pack[1] + ' их НОД и НОК соответственно?',
        'H.C.F. = 1，L.C.M. = ' + (pack[0] * pack[1]),
        ['H.C.F. = 0，L.C.M. = ' + (pack[0] * pack[1]), 'H.C.F. = ' + pack[0] + '，L.C.M. = ' + pack[1], 'H.C.F. = 1，L.C.M. = ' + (pack[0] + pack[1])],
        pack[0] + ' и ' + pack[1] + ' не имеют общих делителей больше 1 (взаимно простые числа), поэтому НОД = 1, НОК = произведение этих чисел = ' + (pack[0] * pack[1]) + '。', { mode: 'mc' });
    },
    function () { // T07 求某範圍內最大的公倍數
      var pack = H.pick([[6, 8, 24, 100], [8, 12, 24, 100], [6, 9, 18, 100], [10, 15, 30, 100]]);
      var l = pack[2], maxV = Math.floor(pack[3] / l) * l;
      return H.mkQ(1, 'Между 1 и 100 для чисел ' + pack[0] + ' и ' + pack[1] + ' чему равно наибольшее общее кратное?',
        String(maxV), [String(l), String(maxV - l), String(maxV + l)],
        'L.C.M. = ' + l + '；100 ÷ ' + l + ' = ' + Math.floor(100 / l) + ' … ' + (100 % l) + ', наибольшее общее кратное = ' + l + ' × ' + Math.floor(100 / l) + ' = ' + maxV + '。', { mode: 'fill' });
    },
    function () { // T08 已知 L.C.M. 求第 k 個公倍數
      var l = H.pick([12, 15, 18, 24]), k = H.ri(3, 6);
      return H.mkQ(1, 'Наименьшее общее кратное (НОК) двух чисел равно ' + l + '. Чему равно ' + k + ' -е по счёту общее кратное этих двух чисел?',
        String(l * k), [String(l + k), String(l * (k - 1)), String(l * (k + 1))],
        'Кратное № ' + k + ' -е общее кратное = НОК × ' + k + ' = ' + l + ' × ' + k + ' = ' + (l * k) + '。', { mode: 'fill' });
    },
    function () { // T09 已知 H.C.F. 求所有公因數個數
      var h = H.pick([12, 16, 18, 20]), fs = getFactors(h);
      return H.mkQ(1, 'Наибольший общий делитель (НОД) чисел А и Б равен ' + h + '. Сколько всего общих делителей у чисел А и Б?',
        fs.length + ' шт.', [(fs.length - 1) + ' шт.', (fs.length + 1) + ' шт.', '1 монета'],
        'Все общие делители двух чисел — это все делители их НОД (' + h + '): ' + fs.join(', ') + ', всего ' + fs.length + ' шт.', { mode: 'fill' });
    },
    function () { // T10 同時開出巴士（L.C.M. 基本應用）
      var pack = H.pick([[12, 18, 36], [10, 15, 30], [8, 12, 24], [15, 20, 60]]);
      return H.mkQ(1, 'Автобус A отправляется каждые ' + pack[0] + ' минут, а автобус B — каждые ' + pack[1] + ' минут. Оба автобуса отправились одновременно в 8:00 утра. Через сколько минут самое раннее они снова отправятся одновременно?',
        pack[2] + ' мин', [H.gcd(pack[0], pack[1]) + ' мин', (pack[0] + pack[1]) + ' мин', (pack[2] * 2) + ' мин'],
        'Чтобы узнать время следующей одновременной отправки, нужно найти НОК(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' минут.', { mode: 'fill' });
    },
    function () { // T11 剪成最長等長小段（H.C.F. 基本應用）
      var pack = H.pick([[24, 36, 12], [18, 30, 6], [20, 28, 4], [32, 48, 16]]);
      return H.mkQ(1, 'Есть красная и синяя ленты длиной ' + pack[0] + ' cm и ' + pack[1] + ' cm соответственно. Обе ленты нужно разрезать на равные кусочки без остатка. Какой наибольшей длины (в cm) может быть каждый кусочек?',
        pack[2] + ' cm', [lcm(pack[0], pack[1]) + ' cm', (pack[2] / 2) + ' cm', (pack[1] - pack[0]) + ' cm'],
        'Чтобы найти наибольшую длину каждого кусочка, нужно найти НОД(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' cm。', { mode: 'fill' });
    },
    function () { // T12 判斷是否公倍數／公因數概念
      return H.mkQ(1, 'Какое из следующих утверждений всегда верно для любых двух натуральных чисел?',
        'Наименьший общий делитель всегда равен 1, а наибольшего общего кратного не существует',
        ['Наибольшее общее кратное всегда равно произведению двух чисел', 'Наименьшее общее кратное всегда меньше наибольшего общего делителя', 'У двух чисел точно нет общего делителя 1'],
        '1 является делителем любого числа, поэтому наименьший общий делитель всегда равен 1; ряд кратных бесконечен, поэтому наибольшего общего кратного не существует.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] H.C.F. 應用問「共可剪成多少段」而非「每段幾長」！
      var pack = H.pick([[24, 36, 12], [18, 27, 9], [30, 45, 15], [20, 32, 4]]);
      var seg = (pack[0] / pack[2]) + (pack[1] / pack[2]);
      return H.mkQ(2, 'Две деревянные рейки длиной ' + pack[0] + ' cm и ' + pack[1] + ' cm соответственно распилили на равные кусочки наибольшей возможной длины без остатка. «Сколько всего кусочков получилось?» (Будьте внимательны: спрашивается количество кусочков!)',
        seg + ' кусочков', [pack[2] + ' кусочков', (pack[0] / pack[2]) + ' кусочков', (pack[1] / pack[2]) + ' кусочков'],
        'Наибольшая длина каждого кусочка = НОД(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' cm; общее количество кусочков = ' + pack[0] + ' ÷ ' + pack[2] + ' + ' + pack[1] + ' ÷ ' + pack[2] + ' = ' + (pack[0] / pack[2]) + ' + ' + (pack[1] / pack[2]) + ' = ' + seg + ' кусочков (не указывайте в ответе только НОД!).',
        { mode: 'fill', trap: 'Частая ошибка в задачах на НОД: в ответе пишут длину кусочка вместо общего числа кусочков' });
    },
    function () { // T14 [陷阱] L.C.M. 結合具體鐘面時間（幾時幾分再次同時響）
      var pack = H.pick([[12, 15, 60, '9:00'], [10, 12, 60, '9:00'], [15, 20, 60, '9:00'], [15, 18, 90, '9:30']]);
      return H.mkQ(2, 'Часы А звонят каждые ' + pack[0] + ' минут, а часы Б — каждые ' + pack[1] + ' минут. Оба прозвенели одновременно в 8:00 утра. В котором часу утра они снова прозвенят одновременно?',
        'До полудня, ' + pack[3], ['8: ' + (pack[0] + pack[1]), '8: ' + pack[1], '10:00 утра'],
        'L.C.M.(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' мин; 8:00 утра плюс ' + pack[2] + ' мин = ' + pack[3] + '。',
        { mode: 'mc', trap: 'Перевод НОК в часы и минуты на циферблате' });
    },
    function () { // T15 [陷阱] 用長方形瓷磚拼最小正方形（L.C.M. 求邊長 vs 所需塊數！）
      var pack = H.pick([[6, 8, 24], [6, 9, 18], [4, 6, 12], [8, 12, 24]]);
      var side = pack[2], blocks = (side / pack[0]) * (side / pack[1]);
      return H.mkQ(2, 'Из наклеек длиной ' + pack[1] + ' cm, ширина ' + pack[0] + ' cm прямоугольной формы без наложения составили наименьший квадрат. Сколько минимум таких наклеек для этого нужно?',
        blocks + ' шт.', [side + ' шт.', ((side / pack[0]) + (side / pack[1])) + ' шт.', (blocks * 2) + ' шт.'],
        'Наименьшая сторона квадрата = НОК(' + pack[0] + ', ' + pack[1] + ') = ' + side + ' cm; вдоль длины нужно ' + (side / pack[1]) + ' шт., вдоль ширины — ' + (side / pack[0]) + ' шт., всего нужно ' + (side / pack[1]) + ' × ' + (side / pack[0]) + ' = ' + blocks + ' шт. (не пишите в ответ длину стороны ' + side + '!)。',
        { mode: 'fill', trap: 'В задачах на НОК по составлению квадрата забыли перемножить количество по длине и ширине' });
    },
    function () { // T16 [陷阱] 同時分兩種禮物（問最多分給幾位小朋友，以及每人分得幾件）
      var pack = H.pick([[24, 32, 8], [18, 24, 6], [30, 42, 6], [28, 35, 7]]);
      var kids = pack[2], each = (pack[0] / kids) + (pack[1] / kids);
      return H.mkQ(2, 'Учитель разделил ' + pack[0] + ' конфет и ' + pack[1] + ' штук печенья поровну между наибольшим возможным числом детей без остатка. Сколько всего конфет и печенья вместе получил каждый ребёнок?',
        each + ' шт.:', [kids + ' шт.:', (pack[0] / kids) + ' шт.:', (pack[1] / kids) + ' шт.:'],
        'Наибольшее число детей = НОД(' + pack[0] + ', ' + pack[1] + ') = ' + kids + ' чел.; каждый получил ' + (pack[0] / kids) + ' конфет + ' + (pack[1] / kids) + ' шт. печенья = ' + each + ' шт.',
        { mode: 'fill', trap: 'Спрашивается общее количество предметов у каждого ребёнка, а не число детей' });
    },
    function () { // T17 [陷阱] 餘數相同（除以 A 和 B 均餘 1，求最小數）
      var pack = H.pick([[4, 6, 12], [6, 8, 24], [5, 6, 30], [6, 9, 18]]);
      var ans = pack[2] + 1;
      return H.mkQ(2, 'В мешочке больше 10 стеклянных шариков. Если разделить их поровну между ' + pack[0] + ' детьми или ' + pack[1] + ' детьми, всегда «остаётся 1 шарик». Какое наименьшее количество шариков может быть в этом мешочке?',
        ans + ' шт.', [pack[2] + ' шт.', (pack[2] - 1) + ' шт.', (pack[0] * pack[1] + 1) + ' шт.'],
        'Сначала найдём НОК(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + '), затем прибавим оставшийся 1 шарик и получим ' + ans + ' шт.',
        { mode: 'fill', trap: 'В задачах с одинаковым остатком нужно найти НОК + остаток' });
    },
    function () { // T18 [陷阱] 兩數都是大於 1 的數，已知其中一數和 H.C.F.／L.C.M. 反推另一數
      var pack = H.pick([[12, 18, 6, 36], [8, 12, 4, 24], [10, 15, 5, 30], [16, 24, 8, 48]]);
      return H.mkQ(2, 'Число А равно ' + pack[0] + ', наибольший общий делитель чисел А и Б равен ' + pack[2] + ', а их наименьшее общее кратное равно ' + pack[3] + '. Чему равно число Б?',
        String(pack[1]), [String(pack[3] - pack[0]), String(pack[2] * 2), String(pack[3] / 2)],
        'Используем свойство «А × Б = НОД × НОК»: Б = ' + pack[2] + ' × ' + pack[3] + ' ÷ ' + pack[0] + ' = ' + pack[1] + '。',
        { mode: 'fill', trap: 'Нахождение неизвестного числа (произведение двух чисел = НОД × НОК)' });
    },
    function () { // T19 [高階] 日曆值日遇合（每隔 N 天 ＝ 週期 N＋1？小心港式「每 N 天一次」語意）
      var pack = H.pick([[4, 6, 12], [6, 8, 24], [3, 5, 15], [4, 5, 20]]);
      var startDay = H.ri(1, 5), nextDay = startDay + pack[2];
      return H.mkQ(3, '(Текстовая задача с решением) Саша каждые ' + pack[0] + ' дн. ходит в библиотеку, а Маша каждые ' + pack[1] + ' дн. ходит в библиотеку. Они вместе были в библиотеке в мае, ' + startDay + ' -го числа. Какого числа в мае они снова встретятся в библиотеке?',
        'Май, ' + nextDay + ' -е число', ['Май, ' + pack[2] + ' -е число', 'Май, ' + (startDay + pack[0] + pack[1]) + ' -е число', 'Май, ' + (nextDay - 1) + ' -е число'],
        'L.C.M.(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' дн.; от ' + startDay + ' -го мая прибавляем ' + pack[2] + ' дн. = ' + nextDay + ' -е мая (не отвечайте сразу ' + pack[2] + ' -е число, забыв прибавить начальную дату ' + startDay + '!)。',
        { mode: 'word', trap: 'При вычислении даты забыли прибавить начальное число' });
    },
    function () { // T20 [高階] 長方形剪成最大相同正方形（無剩餘，求剪出個數）
      var pack = H.pick([[36, 24, 12], [45, 30, 15], [40, 24, 8], [48, 36, 12]]);
      var side = pack[2], cnt = (pack[0] / side) * (pack[1] / side);
      return H.mkQ(3, '(Текстовая задача с решением) Лист цветной бумаги длиной ' + pack[0] + ' cm, ширина ' + pack[1] + ' cm прямоугольной формы разрезали без остатка на несколько одинаковых квадратов наибольшей возможной площади. Сколько всего квадратов получилось?',
        cnt + ' шт.', [side + ' шт.', ((pack[0] / side) + (pack[1] / side)) + ' шт.', (cnt * 2) + ' шт.'],
        'Наибольшая сторона квадрата = НОД(' + pack[0] + ', ' + pack[1] + ') = ' + side + ' cm; по длине можно вырезать ' + (pack[0] / side) + ' шт., по ширине — ' + (pack[1] / side) + ' шт., всего ' + (pack[0] / side) + ' × ' + (pack[1] / side) + ' = ' + cnt + ' шт.).',
        { mode: 'word', trap: 'Разрезание прямоугольника на наибольшие квадраты (сначала НОД, затем число квадратов)' });
    }
  ];

  // =========================================================================
  // 05. MATH-P4-05-DISTRIB：四則混合計算（二）與乘法分配性質（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-05-DISTRIB'] = [
    function () { // T01 先乘後加
      var a = H.ri(18, 45), b = H.ri(6, 12), c = H.ri(4, 9), ans = a + b * c;
      return H.mkQ(1, 'Вычисли: ' + a + ' + ' + b + ' × ' + c + ' =',
        String(ans), [String((a + b) * c), String(ans + 10), String(ans - b)],
        'Сначала умножение и деление, затем сложение и вычитание: ' + a + ' + ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 先除後減
      var d = H.ri(4, 9), q = H.ri(6, 14), b = d * q, a = H.ri(q + 15, q + 45), ans = a - q;
      return H.mkQ(1, 'Вычисли: ' + a + ' − ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(Math.round((a - b) / d) || ans + 5), String(a + q), String(ans + 2)],
        'Сначала выполните деление ' + b + ' ÷ ' + d + ' = ' + q + ', затем вычислите ' + a + ' − ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 括號優先（先加後乘）
      var a = H.ri(12, 26), b = H.ri(8, 19), c = H.ri(4, 8), ans = (a + b) * c;
      return H.mkQ(1, 'Вычислите: (' + a + ' + ' + b + ') × ' + c + ' =',
        String(ans), [String(a + b * c), String(a * c + b), String(ans + c)],
        'Сначала вычисляем в скобках: ' + a + ' + ' + b + ' = ' + (a + b) + ', затем умножьте на ' + c + ' равно ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 括號優先（先減後除）
      var d = H.ri(4, 9), q = H.ri(7, 16), b = H.ri(14, 32), a = d * q + b;
      return H.mkQ(1, 'Вычислите: (' + a + ' − ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(Math.max(1, q - 2)), String(d * q)],
        'Сначала вычисляем в скобках: ' + a + ' − ' + b + ' = ' + (a - b) + ', затем разделите на ' + d + ' равно ' + q + '。', { mode: 'fill' });
    },
    function () { // T05 雙乘相加（兩組乘法同時算）
      var a = H.ri(6, 12), b = H.ri(5, 9), c = H.ri(4, 11), d = H.ri(3, 8);
      var ans = a * b + c * d;
      return H.mkQ(1, 'Вычисли: ' + a + ' × ' + b + ' + ' + c + ' × ' + d + ' =',
        String(ans), [String((a * b + c) * d), String(ans + 10), String(Math.abs(a * b - c * d))],
        'Сначала выполните умножение с обеих сторон: ' + (a * b) + ' + ' + (c * d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 乘法分配律正向展開 (a + b) × c
      var a = H.pick([20, 30, 40, 50]), b = H.ri(2, 6), c = H.ri(4, 8);
      return H.mkQ(1, 'По распределительному свойству умножения выражение (' + a + ' + ' + b + ') × ' + c + ' равно какому из следующих выражений?',
        a + ' × ' + c + ' + ' + b + ' × ' + c,
        [a + ' × ' + c + ' + ' + b, a + ' + ' + b + ' × ' + c, a + ' × ' + b + ' + ' + c],
        'Распределительное свойство умножения: каждое число в скобках нужно отдельно умножить на ' + c + ', то есть ' + a + ' × ' + c + ' + ' + b + ' × ' + c + '。', { mode: 'mc' });
    },
    function () { // T07 乘法分配律逆向抽出公因數（加法湊 100）
      var c = H.ri(13, 39), a = H.ri(23, 67), b = 100 - a, ans = c * 100;
      return H.mkQ(1, 'Удобное вычисление с помощью распределительного свойства умножения: ' + c + ' × ' + a + ' + ' + c + ' × ' + b + ' =',
        String(ans), [String(c * 10), String(ans + c), String(c * (a - b) > 0 ? c * (a - b) : ans - 100)],
        'Вынесите общий множитель ' + c + '：' + c + ' × (' + a + ' + ' + b + ') = ' + c + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 乘法分配律逆向抽出公因數（減法湊 100）
      var c = H.ri(14, 48), b = H.ri(17, 45), a = 100 + b, ans = c * 100;
      return H.mkQ(1, 'Удобное вычисление с помощью распределительного свойства умножения: ' + c + ' × ' + a + ' − ' + c + ' × ' + b + ' =',
        String(ans), [String(c * 10), String(ans + 100), String(c * (a + b))],
        'Вынесите общий множитель ' + c + '：' + c + ' × (' + a + ' − ' + b + ') = ' + c + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 拆數巧算（× 101 或 × 102）
      var k = H.pick([101, 102]), a = H.ri(23, 68), ans = a * k;
      return H.mkQ(1, 'Удобный счёт с помощью распределительного свойства умножения: ' + a + ' × ' + k + ' =',
        String(ans), [String(a * 100 + 1), String(a * 100 + (k - 100)), String(ans + 10)],
        'Разбей ' + k + ' разложим на (100 + ' + (k - 100) + ')：' + a + ' × 100 + ' + a + ' × ' + (k - 100) + ' = ' + (a * 100) + ' + ' + (a * (k - 100)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 拆數巧算（× 99 或 × 98）
      var k = H.pick([99, 98]), a = H.ri(21, 56), ans = a * k;
      return H.mkQ(1, 'Удобный счёт с помощью распределительного свойства умножения: ' + a + ' × ' + k + ' =',
        String(ans), [String(a * 100 - 1), String(a * 100 + a * (100 - k)), String(ans - 10)],
        'Разбей ' + k + ' запишем как (100 - ' + (100 - k) + ')：' + a + ' × 100 − ' + a + ' × ' + (100 - k) + ' = ' + (a * 100) + ' − ' + (a * (100 - k)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 連減性質（a － b － c ＝ a － (b ＋ c)）
      var b = H.ri(34, 68), c = 100 - b, a = H.ri(235, 485), ans = a - 100;
      return H.mkQ(1, 'Удобный способ: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        'Вычитание двух чисел подряд равно вычитанию их суммы: ' + a + ' − (' + b + ' + ' + c + ') = ' + a + ' − 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 兩步購物綜合列式
      var name = H.pick(H.NAMES), p1 = H.ri(14, 28), p2 = H.ri(8, 16), qty = H.ri(3, 6);
      var tot = (p1 + p2) * qty;
      return H.mkQ(1, name + ' Купили ' + qty + ' наборов канцтоваров, в каждом — блокнот за ' + p1 + ' руб. и ручка за ' + p2 + ' руб. Сколько всего рублей нужно заплатить? (Составьте выражение со скобками)',
        tot + ' руб.', [(p1 + p2 * qty) + ' руб.', (p1 * qty + p2) + ' руб.', (tot + p2) + ' руб.'],
        'Выражение: (' + p1 + ' + ' + p2 + ') × ' + qty + ' = ' + (p1 + p2) + ' × ' + qty + ' = ' + tot + ' руб.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 隱藏「× 1」的分配律（a × 99 ＋ a）
      var a = H.ri(24, 69), ans = a * 100;
      return H.mkQ(2, 'Удобный способ: ' + a + ' × 99 + ' + a + ' = (обратите внимание на стоящее далее ' + a + ' равно ' + a + ' × 1!)',
        String(ans), [String(a * 99), String(a * 99 + 1), String(a * 101)],
        a + ' × 99 + ' + a + ' × 1 = ' + a + ' × (99 + 1) = ' + a + ' × 100 = ' + ans + '。',
        { mode: 'fill', trap: 'Скрытый множитель ×1 в распределительном законе' });
    },
    function () { // T14 [陷阱] 同級乘除切勿亂加括號湊整！（如 72 ÷ 8 × 9 ≠ 72 ÷ 72）
      var a = H.pick([48, 56, 64, 72]), b = 8, c = H.ri(3, 6);
      var ans = (a / b) * c;
      return H.mkQ(2, 'Вычисли: ' + a + ' ÷ ' + b + ' × ' + c + ' = (помните: умножение и деление равноправны и выполняются слева направо!)',
        String(ans), [String(Math.max(1, Math.round(a / (b * c)))), String(a * c / b + 2), String(a / b + c)],
        'Умножение и деление имеют одинаковый приоритет и выполняются слева направо: ' + a + ' ÷ ' + b + ' = ' + (a / b) + ', затем умножьте на ' + c + ' равно ' + ans + ' (нельзя сначала умножать, а потом делить!).',
        { mode: 'fill', trap: 'Ошибка: при равноправных умножении и делении сначала выполнили умножение справа' });
    },
    function () { // T15 [陷阱] 加減同級湊整陷阱（a － b ＋ c ≠ a － (b ＋ c)）
      var a = H.ri(140, 190), b = H.ri(35, 55), c = H.ri(25, 45);
      var ans = a - b + c;
      return H.mkQ(2, 'Вычисли: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - (b + c)), String(a + b + c), String(ans + 10)],
        'Сложение и вычитание выполняются слева направо: ' + a + ' − ' + b + ' = ' + (a - b) + ', затем прибавим ' + c + ' равно ' + ans + ' (не переносите ошибочно + ' + c + ' внутрь скобок после минуса со сменой знака!).',
        { mode: 'fill', trap: 'Ошибка: принимать a - b + c за a - (b + c)' });
    },
    function () { // T16 [陷阱] 除法沒有「除數分配律」！
      return H.mkQ(2, 'В каком из следующих выражений левая и правая части «не равны»? (Помните: делить на сумму по частям нельзя!)',
        '120 ÷ (4 + 6) = 120 ÷ 4 + 120 ÷ 6',
        ['(40 + 60) ÷ 5 = 40 ÷ 5 + 60 ÷ 5', '25 × (4 + 8) = 25 × 4 + 25 × 8', '180 ÷ 6 ÷ 3 = 180 ÷ (6 × 3)'],
        '120 ÷ (4 + 6) = 120 ÷ 10 = 12, а 120 ÷ 4 + 120 ÷ 6 = 30 + 20 = 50 — они совсем не равны!',
        { mode: 'mc', trap: 'Ошибочное применение распределительного закона к делителю' });
    },
    function () { // T17 [陷阱] 連除性質巧算（a ÷ b ÷ c ＝ a ÷ (b × c)）
      var k = H.ri(4, 15), a = k * 20;
      return H.mkQ(2, 'Удобный счёт с помощью свойства последовательного деления: ' + a + ' ÷ 4 ÷ 5 =',
        String(k), [String(k * 5), String(k * 4), String(k * 20)],
        'Последовательное деление на два числа равно делению на их произведение: ' + a + ' ÷ (4 × 5) = ' + a + ' ÷ 20 = ' + k + '。',
        { mode: 'fill', trap: 'Ошибка при последовательном делении: вычитание делителей или деление с конца' });
    },
    function () { // T18 [陷阱] 括號決定結果（問哪道列式才正確）
      var tot = H.ri(80, 120), spent = H.ri(24, 44), days = 4;
      return H.mkQ(2, 'У Саши было ' + tot + ' руб., на покупку книги он потратил ' + spent + ' руб., а оставшиеся деньги разделил поровну на ' + days + ' дней на карманные расходы. Какое выражение верно находит сумму на каждый день?',
        '(' + tot + ' − ' + spent + ') ÷ ' + days,
        [tot + ' − ' + spent + ' ÷ ' + days, tot + ' ÷ ' + days + ' − ' + spent, '(' + tot + ' + ' + spent + ') ÷ ' + days],
        'Сначала нужно найти остаток (взять вычитание в скобки), а затем разделить на ' + days + '：(' + tot + ' − ' + spent + ') ÷ ' + days + '。',
        { mode: 'mc', trap: 'Пропущены скобки в составном выражении (неверное выражение — 0 баллов)' });
    },
    function () { // T19 [高階] 必須用括號列式的兩步找回／均分應用題
      var name = H.pick(H.NAMES), paid = 200, p = H.ri(18, 28), q = H.ri(4, 6);
      var rem = paid - p * q;
      var friends = 2;
      if (rem % 2 !== 0) { p += 1; rem = paid - p * q; }
      var each = rem / friends;
      return H.mkQ(3, '(Текстовая задача, обязательно запишите выражение со скобками) ' + name + ' Из 200 руб. потратили ' + q + ' кор. печенья по ' + p + ' руб. на цветные карандаши, а остаток разделили поровну между 2 сёстрами. Сколько рублей получила каждая сестра?',
        each + ' руб.', [rem + ' руб.', (paid - p * q / 2) + ' руб.', (each + 5) + ' руб.'],
        'Выражение: (200 - ' + p + ' × ' + q + ') ÷ 2 = (200 − ' + (p * q) + ') ÷ 2 = ' + rem + ' ÷ 2 = ' + each + ' руб.',
        { mode: 'word', trap: 'Нужно поставить скобки (иначе сначала выполнится деление, а затем вычитание)' });
    },
    function () { // T20 [高階] 乘法分配律變式（雙倍轉換：36×28 ＋ 72×36）
      var c = H.ri(12, 29), a = H.ri(24, 46), halfB = (100 - a) / 2;
      if ((100 - a) % 2 !== 0) { a += 1; halfB = (100 - a) / 2; }
      var ans = c * 100;
      return H.mkQ(3, '(Продвинутый приём) Вычислите устно, используя распределительное свойство умножения: ' + c + ' × ' + a + ' + ' + (2 * c) + ' × ' + halfB + ' =',
        String(ans), [String(c * (a + halfB)), String(ans + c), String(ans * 2)],
        'Разбей ' + (2 * c) + ' × ' + halfB + ' запишем как ' + c + ' × (2 × ' + halfB + ') = ' + c + ' × ' + (2 * halfB) + '; затем вынесем ' + c + '：' + c + ' × (' + a + ' + ' + (2 * halfB) + ') = ' + c + ' × 100 = ' + ans + '!',
        { mode: 'word', trap: 'Преобразование кратных чисел с последующим распределительным законом' });
    }
  ];

  // =========================================================================
  // 06. MATH-P4-06-IMPROPER：真分數、假分數與帶分數互化（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-06-IMPROPER'] = [
    function () { // T01 分類真分數
      var d = H.ri(5, 11), n = H.ri(2, d - 1);
      return H.mkQ(1, 'Какая из следующих дробей является «правильной дробью»?',
        n + '/' + d, [d + '/' + d, (d + 2) + '/' + d, '1 целая 1/' + d],
        'У правильной дроби числитель меньше знаменателя (значение меньше 1), подходит только ' + n + '/' + d + ' подходит.', { mode: 'mc' });
    },
    function () { // T02 分類假分數（含分子等於分母！）
      var d = H.ri(4, 9), n = d + H.ri(1, 5);
      return H.mkQ(1, 'Какая из следующих дробей является «неправильной дробью»?',
        n + '/' + d, [(d - 1) + '/' + d, '2 целых 1/' + d, '1/' + d],
        'У неправильной дроби числитель больше или равен знаменателю (значение ≥ 1), поэтому ' + n + '/' + d + ' — неправильная дробь.', { mode: 'mc' });
    },
    function () { // T03 帶分數化假分數
      var w = H.ri(2, 6), d = H.ri(3, 9), r = H.ri(1, d - 1);
      var num = w * d + r;
      return H.mkQ(1, 'Переведите смешанное число « ' + w + ' целых ' + r + '/' + d + ' » в неправильную дробь:',
        num + '/' + d, [(w * r + d) + '/' + d, (w + r) + '/' + d, (num + 1) + '/' + d],
        'Числитель = целая часть × знаменатель + прежний числитель = ' + w + ' × ' + d + ' + ' + r + ' = ' + num + ', знаменатель остаётся прежним, получаем ' + num + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T04 假分數化帶分數
      var d = H.ri(4, 9), w = H.ri(2, 6), r = H.ri(1, d - 1);
      while (H.gcd(r, d) !== 1) r = 1;
      var num = w * d + r;
      return H.mkQ(1, 'Переведите неправильную дробь « ' + num + '/' + d + ' » в смешанное число:',
        w + ' целых ' + r + '/' + d, [(w - 1) + ' целых ' + (r + d) + '/' + d, r + ' целых ' + w + '/' + d, (w + 1) + ' целых ' + r + '/' + d],
        num + ' ÷ ' + d + ' = ' + w + ' … ' + r + ', частное — целая часть, остаток — числитель, получаем ' + w + ' целых ' + r + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T05 假分數化整數（剛好整除）
      var d = H.ri(3, 9), w = H.ri(3, 8), num = d * w;
      return H.mkQ(1, 'Переведите неправильную дробь « ' + num + '/' + d + ' » в целое число:',
        String(w), [w + '/' + d, String(w + 1), String(w - 1)],
        num + ' ÷ ' + d + ' = ' + w + ' (без остатка), это точно равно целому числу ' + w + '。', { mode: 'fill' });
    },
    function () { // T06 整數化指定分母的假分數
      var w = H.ri(3, 7), d = H.ri(4, 9);
      return H.mkQ(1, 'Запишите целое число « ' + w + ' » со знаменателем ' + d + ' в виде неправильной дроби:',
        (w * d) + '/' + d, [w + '/' + d, (w + d) + '/' + d, (w * d + 1) + '/' + d],
        '1 = ' + d + '/' + d + ', поэтому ' + w + ' = ' + (w * d) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T07 帶分數包含多少個單位分數（1/d）
      var w = H.ri(2, 5), d = H.ri(4, 8), r = H.ri(1, d - 1);
      var cnt = w * d + r;
      return H.mkQ(1, '"' + w + ' целых ' + r + '/' + d + ' » — сколько всего долей 1/' + d + '?',
        cnt + ' шт.', [(w + r) + ' шт.', (w * d) + ' шт.', r + ' шт.'],
        'Сначала переведём в неправильную дробь ' + cnt + '/' + d + ', то есть всего ' + cnt + ' долей по 1/' + d + '。', { mode: 'fill' });
    },
    function () { // T08 帶分數拆分成「整數 ＋ 真分數」
      var w = H.ri(3, 8), d = H.ri(5, 9), r = H.ri(1, d - 1);
      return H.mkQ(1, '"' + w + ' целых ' + r + '/' + d + ' » равно какому из следующих выражений?',
        w + ' + ' + r + '/' + d, [w + ' × ' + r + '/' + d, w + ' − ' + r + '/' + d, w + ' ÷ ' + r + '/' + d],
        'Смешанное число означает целую часть «плюс» дробную часть, то есть ' + w + ' + ' + r + '/' + d + ' (а не умножение!).', { mode: 'mc' });
    },
    function () { // T09 數線上假分數的位置（兩整數之間）
      var d = H.ri(4, 7), w = H.ri(2, 5), r = H.ri(1, d - 1), num = w * d + r;
      return H.mkQ(1, 'Неправильная дробь « ' + num + '/' + d + ' » находится между какими двумя соседними целыми числами?',
        w + ' и ' + (w + 1), [(w - 1) + ' и ' + w, (w + 1) + ' и ' + (w + 2), '0 и 1'],
        num + '/' + d + ' = ' + w + ' целых ' + r + '/' + d + ', больше ' + w + ' и меньше ' + (w + 1) + '。', { mode: 'mc' });
    },
    function () { // T10 比較帶分數與假分數大小
      var d = H.ri(4, 7), w = H.ri(2, 5), r = H.ri(1, d - 2);
      var leftNum = w * d + r, rightNum = leftNum + 1;
      return H.mkQ(1, 'Сравните: « ' + w + ' целых ' + r + '/' + d + ' » и « ' + rightNum + '/' + d + ' », какое из чисел больше?',
        rightNum + '/' + d + ' больше', [w + ' целых ' + r + '/' + d + ' больше', 'Они равны', 'Невозможно сравнить'],
        w + ' целых ' + r + '/' + d + ' = ' + leftNum + '/' + d + ' ＜ ' + rightNum + '/' + d + '。', { mode: 'mc' });
    },
    function () { // T11 假分數化帶分數並約至最簡
      var w = H.ri(2, 5), half = H.ri(2, 5), d = half * 2, num = w * d + half;
      return H.mkQ(1, 'Переведите неправильную дробь « ' + num + '/' + d + ' » переведите в смешанное число и сократите дробь:',
        w + ' цел. 1/2', [w + ' целых ' + half + '/' + d, (w + 1) + ' цел. 1/2', w + ' цел. 1/' + d],
        num + ' ÷ ' + d + ' = ' + w + ' … ' + half + ' → ' + w + ' целых ' + half + '/' + d + ', после сокращения получаем ' + w + ' цел. 1/2.', { mode: 'fill' });
    },
    function () { // T12 除法寫成分數形式（a ÷ b ＝ a/b）
      var d = H.ri(4, 7), w = H.ri(2, 4), r = 1, a = w * d + r;
      return H.mkQ(1, 'Разбей ' + a + ' пиццы разделили поровну между ' + d + ' учениками. Сколько пиццы досталось каждому? (Ответ запишите смешанным числом)',
        w + ' целых ' + r + '/' + d + ' шт.', [d + '/' + a + ' шт.', (w + 1) + ' шт.', w + ' целых ' + d + '/' + r + ' шт.'],
        a + ' ÷ ' + d + ' = ' + a + '/' + d + ' = ' + w + ' целых ' + r + '/' + d + ' шт.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 分子等於分母（如 7/7）是真分數還是假分數？
      var d = H.ri(5, 12);
      return H.mkQ(2, 'Как правильно читается дробь « ' + d + '/' + d + ' » — к какому виду дробей относится?',
        'Неправильная дробь', ['Правильная дробь', 'Смешанное число', 'Ни правильная, ни неправильная дробь'],
        'По определению у неправильной дроби числитель больше или РАВЕН знаменателю (значение ≥ 1), поэтому ' + d + '/' + d + ' (= 1) — неправильная дробь!',
        { mode: 'mc', trap: 'Ошибочное отнесение дроби с равными числителем и знаменателем к правильным' });
    },
    function () { // T14 [陷阱] 未知數使分數成真／假分數（最大真分數與最小假分數）
      var d = H.ri(6, 13);
      return H.mkQ(2, 'Если «a/' + d + ' » — наибольшая правильная дробь, а «b/' + d + ' » — наименьшая неправильная дробь (a и b — натуральные числа), найдите a + b:',
        String(2 * d - 1), [String(2 * d), String(2 * d + 1), String(d)],
        'Числитель наибольшей правильной дроби a = ' + (d - 1) + '; числитель наименьшей неправильной дроби b = ' + d + ' (не перепутайте с ' + (d + 1) + '!)；a + b = ' + (2 * d - 1) + '。',
        { mode: 'fill', trap: 'Ошибка: считать числителем наименьшей неправильной дроби d + 1' });
    },
    function () { // T15 [陷阱] 整數拆借 1 改寫（用於退位減法：5 ＝ 4 又 8/8）
      var w = H.ri(4, 9), d = H.ri(5, 11);
      return H.mkQ(2, 'Заняв 1 у целого числа ' + w + ' , запишите его в виде дроби: ' + w + ' = ' + (w - 1) + ' цел. □/' + d + ', какое число нужно вписать в клеточку □?',
        String(d), [String(w), '1', String(d - 1)],
        'Занятая 1 = ' + d + '/' + d + ', поэтому ' + w + ' = ' + (w - 1) + ' целых ' + d + '/' + d + '。',
        { mode: 'fill', trap: 'Заём 1 с записью дроби с равными числителем и знаменателем' });
    },
    function () { // T16 [陷阱] 帶分數借 1 化假分數分子（如 3 又 2/7 ＝ 2 又 9/7）
      var w = H.ri(3, 8), d = H.ri(5, 10), r = H.ri(1, d - 2);
      var newR = d + r;
      return H.mkQ(2, 'Преобразование с займом единицы: « ' + w + ' целых ' + r + '/' + d + ' = ' + (w - 1) + ' цел. □/' + d + ' » — какое число нужно вписать в окошко □?',
        String(newR), [String(r + 1), String(d - r), String(10 + r)],
        'Занимаем 1 у целой части, превращая в ' + d + '/' + d + ', и прибавляем исходные ' + r + '/' + d + ' равно ' + newR + '/' + d + ' (а не прибавляем 10!).',
        { mode: 'fill', trap: 'Ошибка при займе 1 у смешанного числа: прибавление 10' });
    },
    function () { // T17 [陷阱] 排序：混合真分數、假分數、帶分數與整數（全對才給分）
      var d = 5;
      // 9/5 (=1 4/5), 2, 1 又 3/5 (=8/5), 11/5 (=2 1/5)
      return H.mkQ(2, 'Расположите числа в порядке ВОЗРАСТАНИЯ: 2, 9/5, 1 целая 3/5, 11/5 (засчитывается только полностью верный порядок):',
        '1 целая 3/5 < 9/5 < 2 < 11/5',
        ['9/5 < 1 целая 3/5 < 2 < 11/5', '1 целая 3/5 < 2 < 9/5 < 11/5', '11/5 < 2 < 9/5 < 1 целая 3/5'],
        'Приведём всё к неправильным дробям с одним знаменателем: 1 целая 3/5 = 8/5, 9/5, 2 = 10/5, 11/5. По возрастанию: 1 целая 3/5 < 9/5 < 2 < 11/5.',
        { mode: 'mc', trap: 'Сравнение и упорядочение чисел в разной записи' });
    },
    function () { // T18 [陷阱] 帶分數分子反比大於分母之非標準寫法整理
      var w = H.ri(2, 5), d = H.ri(4, 7), extra = d + H.ri(1, d - 1);
      var trueW = w + 1, trueR = extra - d;
      while (H.gcd(trueR, d) !== 1) { extra = d + 1; trueR = 1; }
      return H.mkQ(2, 'Приведите нестандартное смешанное число « ' + w + ' целых ' + extra + '/' + d + ' » к стандартному виду (дробная часть должна быть несократимой правильной дробью):',
        trueW + ' целых ' + trueR + '/' + d,
        [w + ' целых ' + trueR + '/' + d, (trueW + 1) + ' целых ' + trueR + '/' + d, trueW + ' целых ' + extra + '/' + d],
        extra + '/' + d + ' = 1 целая ' + trueR + '/' + d + ', прибавляем целую часть ' + w + ' равно ' + trueW + ' целых ' + trueR + '/' + d + '。',
        { mode: 'fill', trap: 'Перенос целой части из неправильной дробной части' });
    },
    function () { // T19 [高階] 單位分數補滿至下一個整數
      var w = H.ri(2, 5), d = H.ri(5, 9), r = H.ri(1, d - 1);
      var num = w * d + r, need = d - r, nextW = w + 1;
      return H.mkQ(3, '(Задача на смекалку) К неправильной дроби « ' + num + '/' + d + ' » сколько как минимум нужно прибавить долей «1/' + d + ' », чтобы получить ближайшее целое число? Что это за целое число?',
        'Прибавить ' + need + ' долей, получится целое число ' + nextW,
        ['Прибавить ' + r + ' долей, получится целое число ' + nextW, 'Прибавить ' + need + ' долей, получится целое число ' + w, 'Прибавить ' + (need + d) + ' долей, получится целое число ' + (nextW + 1)],
        num + '/' + d + ' = ' + w + ' целых ' + r + '/' + d + ', до следующего целого числа ' + nextW + ' не хватает ' + need + '/' + d + ', то есть ' + need + ' долей по 1/' + d + '。',
        { mode: 'mc', trap: 'Дополнение до следующего целого числа' });
    },
    function () { // T20 [高階] 分數的實物重量分配應用題（列式應用題）
      var kg = H.ri(11, 19), bags = H.pick([4, 6, 8]);
      while (kg % bags === 0) kg += 1;
      var ans = H.mixedFrac(kg, bags);
      return H.mkQ(3, '(Текстовая задача с записью выражения) На весы положили ' + kg + ' кг риса разложили поровну в ' + bags + ' пакетов. Сколько кг весит каждый пакет? (Ответ запишите смешанным числом с несократимой дробью)',
        ans + ' кг', [H.frac(bags, kg) + ' кг', Math.floor(kg / bags) + ' кг', (Math.floor(kg / bags) + 1) + ' кг'],
        'Выражение: ' + kg + ' ÷ ' + bags + ' = ' + kg + '/' + bags + ' = ' + ans + ' кг (не забудьте сократить дробь!).',
        { mode: 'word', trap: 'Деление с записью в виде несократимого смешанного числа' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ru'];
  B.P4 = B.P4 || {};

  // =========================================================================
  // 07. MATH-P4-07-EQUIV：擴分、約分與最簡等值分數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-07-EQUIV'] = [
    function () { // T01 看分數條寫最簡分數（附 SVG）
      var pack = H.pick([[8, 4, '1/2'], [8, 6, '3/4'], [10, 4, '2/5'], [12, 4, '1/3'], [12, 9, '3/4'], [10, 6, '3/5']]);
      return H.mkQ(1, 'Прямоугольник на рисунке разделён на равные части. Какую долю всей фигуры составляет закрашенная часть? (Дробь нужно сократить до несократимой)',
        pack[2], [pack[1] + '/' + pack[0], H.frac(pack[0] - pack[1], pack[0]), '1/' + pack[1]],
        'Фигура разделена на ' + pack[0] + ' равных частей, закрашено ' + pack[1] + ' частей, то есть ' + pack[1] + '/' + pack[0] + ', после сокращения получаем ' + pack[2] + '。',
        { mode: 'fill', svg: H.SVG4.fracBar(pack[0], pack[1]) });
    },
    function () { // T02 基本擴分填分子
      var d = H.pick([3, 4, 5, 7]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var k = H.ri(2, 6);
      return H.mkQ(1, 'Приведение к большему знаменателю (заполните пропуск): ' + n + '/' + d + ' = □/' + (d * k) + ', какое число нужно вписать в клеточку □?',
        String(n * k), [String(n + k), String(n * (k - 1) || 1), String(d * k - n)],
        'Знаменатель ' + d + ' умножили на ' + k + ' и получили ' + (d * k) + ', значит, числитель тоже умножаем на ' + k + '：' + n + ' × ' + k + ' = ' + (n * k) + '。', { mode: 'fill' });
    },
    function () { // T03 基本擴分填分母
      var d = H.pick([4, 5, 6, 7]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var k = H.ri(3, 7);
      return H.mkQ(1, 'Приведение к большему знаменателю (заполните пропуск): ' + n + '/' + d + ' = ' + (n * k) + '/□ — какое число нужно вписать в окошко □?',
        String(d * k), [String(d + k), String(d * (k - 1)), String(n * k + d)],
        'Числитель умножили на ' + k + ', значит, знаменатель тоже умножаем на ' + k + '：' + d + ' × ' + k + ' = ' + (d * k) + '。', { mode: 'fill' });
    },
    function () { // T04 基本約分至最簡
      var base = H.pick([[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [5, 6], [3, 7]]);
      var k = H.ri(3, 8);
      var nn = base[0] * k, dd = base[1] * k;
      return H.mkQ(1, 'Сократите дробь « ' + nn + '/' + dd + ' » до несократимой:',
        base[0] + '/' + base[1], [H.frac(base[0], base[1] + 1), (base[0] * 2) + '/' + (base[1] * 2), base[1] + '/' + base[0]],
        'Разделим числитель и знаменатель на их НОД ' + k + '：' + nn + '/' + dd + ' = ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T05 判斷哪一個是最簡分數
      var base = H.pick(['5/8', '7/9', '4/7', '5/12', '7/10']);
      return H.mkQ(1, 'Какая из следующих дробей «уже является несократимой»?',
        base, ['6/9', '8/12', '10/15'],
        base + ' имеет у числителя и знаменателя только общий делитель 1, её нельзя сократить; остальные три дроби можно сократить.', { mode: 'mc' });
    },
    function () { // T06 辨別等值分數
      var base = H.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      var k = H.ri(3, 6);
      var eq = (base[0] * k) + '/' + (base[1] * k);
      return H.mkQ(1, 'Какая из следующих дробей равна дроби « ' + base[0] + '/' + base[1] + ' »?',
        eq, [(base[0] + k) + '/' + (base[1] + k), (base[0] * k) + '/' + (base[1] * (k + 1)), (base[0] * 2) + '/' + (base[1] * 3)],
        'Умножим числитель и знаменатель на ' + k + ' равно ' + eq + ' (ни в коем случае не прибавляйте одно и то же число к числителю и знаменателю!).', { mode: 'mc' });
    },
    function () { // T07 連續等式擴分
      var n = 2, d = 5;
      var k1 = H.pick([2, 3]), k2 = H.pick([4, 6]);
      return H.mkQ(1, 'Дополните до равной дроби: ' + n + '/' + d + ' = ' + (n * k1) + '/' + (d * k1) + ' = □/' + (d * k2) + ', какое число должно быть вместо □?',
        String(n * k2), [String(n * k1 + k2), String(d * k2 - n), String(n * k2 + 1)],
        'имеет следующее количество прямых сторон: ' + n + '/' + d + ' приводим к большему знаменателю ' + k2 + ' раз(а): ' + n + ' × ' + k2 + ' = ' + (n * k2) + '。', { mode: 'fill' });
    },
    function () { // T08 用通分（擴分）比較兩個異分母分數
      var pack = H.pick([
        ['2/3', '3/4', '3/4 больше', '2/3 = 8/12，3/4 = 9/12'],
        ['3/5', '7/10', '7/10 больше', '3/5 = 6/10 ＜ 7/10'],
        ['5/6', '7/8', '7/8 больше', '5/6 = 20/24，7/8 = 21/24'],
        ['4/5', '7/10', '4/5 больше', '4/5 = 8/10 ＞ 7/10']
      ]);
      return H.mkQ(1, 'Сравним с помощью расширения дроби « ' + pack[0] + ' » и « ' + pack[1] + ' », какое из чисел больше?',
        pack[2], [pack[2] === pack[0] + ' больше' ? pack[1] + ' больше' : pack[0] + ' больше', 'Они равны', 'Невозможно сравнить'],
        'Сравним, приведя к общему знаменателю: ' + pack[3] + ', поэтому ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T09 帶分數部分約簡
      var w = H.ri(2, 6), base = H.pick([[1, 2], [2, 3], [3, 4], [2, 5]]), k = H.ri(2, 5);
      return H.mkQ(1, 'Переведите смешанное число « ' + w + ' целых ' + (base[0] * k) + '/' + (base[1] * k) + ' » до несократимой:',
        w + ' целых ' + base[0] + '/' + base[1],
        [(w / k > 1 ? Math.floor(w / k) : 1) + ' целых ' + base[0] + '/' + base[1], w + ' целых ' + (base[0] * 2) + '/' + (base[1] * 2), (w + 1) + ' целых ' + base[0] + '/' + base[1]],
        'При сокращении делим только числитель и знаменатель дробной части на ' + k + ', целая часть ' + w + ' остаётся без изменений, получаем ' + w + ' целых ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T10 大數約簡（雙重公因數）
      var base = H.pick([[3, 4], [2, 3], [3, 5], [5, 6]]), k = H.pick([6, 8, 9, 12]);
      return H.mkQ(1, 'Запиши число « ' + (base[0] * k) + '/' + (base[1] * k) + ' » сократить до несократимой дроби:',
        base[0] + '/' + base[1], [(base[0] * 2) + '/' + (base[1] * 2), (base[0] * 3) + '/' + (base[1] * 3), base[1] + '/' + base[0]],
        'НОД числителя и знаменателя равен ' + k + ', делим оба на ' + k + ' равно ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T11 幾分之幾生活題（約至最簡）
      var tot = H.pick([24, 30, 36, 40]), part = H.pick([12, 15, 18, 20]);
      if (part >= tot) part = tot / 2;
      var ans = H.frac(part, tot);
      return H.mkQ(1, 'В 4А классе всего ' + tot + ' учеников, из них ' + part + ' носят очки. Какую часть всего класса составляют ученики в очках? (сократите до несократимой дроби)',
        ans, [part + '/' + tot, H.frac(tot - part, tot), '1/2' === ans ? '1/3' : '1/2'],
        part + '/' + tot + ' после сокращения до несократимой дроби даёт ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 等值分數概念（分子分母同加一數值會變）
      return H.mkQ(1, 'К числителю и знаменателю правильной дроби «2/3» 【прибавили по 2】, получив «4/5». Как изменилось значение дроби?',
        'Увеличится', ['Не изменилось', 'Уменьшится', 'Увеличилось в 2 раза'],
        'Расширять дробь можно только «умножением», но не «сложением»! 2/3 = 10/15, 4/5 = 12/15 — прибавление положительного числа увеличило правильную дробь.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 分子加上某數，分母要乘多少／加多少才保持等值？
      var n = H.pick([2, 3]), d = H.pick([5, 7]), k = H.pick([3, 4]);
      var addN = n * (k - 1), addD = d * (k - 1);
      return H.mkQ(2, 'К числителю дроби « ' + n + '/' + d + ' » прибавили ' + addN + '. Чтобы значение дроби не изменилось, сколько нужно 【прибавить】 к знаменателю?',
        String(addD), [String(addN), String(d * k), String(k)],
        'Числитель изменился с ' + n + ' и получили ' + (n + addN) + ' (увеличился в ' + k + ' раз(а)), значит, знаменатель тоже нужно умножить на ' + k + ' и получили ' + (d * k) + ', то есть прибавить ' + (d * k) + ' − ' + d + ' = ' + addD + ' (ни в коем случае не прибавляйте ' + addN + '!)。',
        { mode: 'fill', trap: 'Поиск прибавляемого к знаменателю по прибавляемому к числителю (через кратность)' });
    },
    function () { // T14 [陷阱] 單位換算分數化最簡（如 45 分鐘佔 1 小時幾分之幾）
      var pack = H.pick([
        ['45 минут', '1 час', '3/4', '45/60', '9/20', '4/5'],
        ['40 минут', '1 час', '2/3', '4/10', '2/5', '3/5'],
        ['25 см', '1 m', '1/4', '1/40', '25/100', '1/5'],
        ['600 мл', '1 л', '3/5', '3/50', '6/10', '2/3'],
        ['750 г', '1 кг', '3/4', '3/40', '7/10', '4/5']
      ]);
      return H.mkQ(2, '"' + pack[0] + ' » составляет от « ' + pack[1] + ' » какую часть? (обязательно сократите до несократимой дроби)',
        pack[2], [pack[3], pack[4], pack[5]],
        'Сначала переведём в одинаковые единицы, затем сократим: ' + pack[0] + ' ÷ ' + pack[1] + ' = ' + pack[2] + '。',
        { mode: 'fill', trap: 'Перевод единиц измерения и сокращение дроби до несократимой' });
    },
    function () { // T15 [陷阱] 找出分數之間的中間分數（把兩邊擴分）
      var pack = H.pick([
        ['1/3', '1/2', '5/12', '1/4', '2/3', '7/12'],
        ['2/5', '3/5', '1/2', '1/3', '2/3', '3/4'],
        ['1/4', '1/3', '7/24', '1/5', '1/2', '5/12']
      ]);
      return H.mkQ(2, 'Какая из следующих дробей находится между « ' + pack[0] + ' » и « ' + pack[1] + ' »?',
        pack[2], [pack[3], pack[4], pack[5]],
        'Приведя обе границы к общему знаменателю, сразу видим дробь посередине: ' + pack[2] + '。',
        { mode: 'mc', trap: 'Поиск промежуточной дроби через приведение к общему знаменателю' });
    },
    function () { // T16 [陷阱] 多個分數由大至小排列（含 1/2 基準比較，全對才給分）
      return H.mkQ(2, 'Расположите «2/3, 5/8, 7/12» в порядке 【убывания】 (балл ставится только за полностью верный ответ):',
        '2/3 ＞ 5/8 ＞ 7/12', ['5/8 ＞ 2/3 ＞ 7/12', '7/12 ＞ 5/8 ＞ 2/3', '2/3 ＞ 7/12 ＞ 5/8'],
        'Приведём к знаменателю 24: 2/3 = 16/24, 5/8 = 15/24, 7/12 = 14/24, значит, 2/3 > 5/8 > 7/12.',
        { mode: 'mc', trap: 'Упорядочивание трёх дробей с разными знаменателями (приведение к общему знаменателю)' });
    },
    function () { // T17 [陷阱] 沒塗色部分（反向問法！）附 SVG
      var pack = H.pick([[8, 2, '3/4', '1/4'], [10, 4, '3/5', '2/5'], [12, 3, '3/4', '1/4'], [12, 8, '1/3', '2/3']]);
      return H.mkQ(2, 'Посмотрите на рисунок: какую часть всей фигуры составляет 【незакрашенная (пустая)】 часть? (сократите до несократимой дроби; внимание: спрашивается о незакрашенной части!)',
        pack[2], [pack[3], (pack[0] - pack[1]) + '/' + pack[0], '1/2'],
        'Незакрашенных частей: ' + (pack[0] - pack[1]) + ' , что составляет от всей фигуры ' + (pack[0] - pack[1]) + '/' + pack[0] + ' = ' + pack[2] + ' (не перепутайте с закрашенной частью ' + pack[3] + '!)。',
        { mode: 'fill', svg: H.SVG4.fracBar(pack[0], pack[1]), trap: 'Обратный вопрос о незакрашенной части' });
    },
    function () { // T18 [陷阱] 假分數約分後再化帶分數
      var base = H.pick([[5, 3, '1 2/3'], [7, 4, '1 3/4'], [9, 4, '2 1/4'], [11, 5, '2 1/5']]);
      var k = H.ri(3, 6);
      return H.mkQ(2, 'Переведите неправильную дробь « ' + (base[0] * k) + '/' + (base[1] * k) + ' » сократить до несократимой и преобразовать в смешанное число:',
        base[2], [base[0] + '/' + base[1], '1 целая 1/' + base[1], '3 1/' + base[1]],
        'Сначала разделим оба на ' + k + ' равно ' + base[0] + '/' + base[1] + ', затем преобразуем в смешанное число и получим ' + base[2] + '。',
        { mode: 'fill', trap: 'Забыто преобразование неправильной дроби в смешанное число или сокращение' });
    },
    function () { // T19 [高階] 已知最簡分數及分子分母之和反推原分數
      var base = H.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      var k = H.ri(3, 6), n = base[0] * k, d = base[1] * k, sum = n + d;
      return H.mkQ(3, '(Задание на смекалку) После сокращения до несократимой дробь равна « ' + base[0] + '/' + base[1] + ' », а сумма её исходных числителя и знаменателя равна ' + sum + '. Какой была исходная дробь?',
        n + '/' + d, [base[0] + '/' + base[1], (n + 2) + '/' + (d - 2), d + '/' + n],
        'Сумма числителя и знаменателя несократимой дроби равна ' + (base[0] + base[1]) + '; множитель расширения = ' + sum + ' ÷ ' + (base[0] + base[1]) + ' = ' + k + '; исходная дробь = (' + base[0] + '×' + k + ')/(' + base[1] + '×' + k + ') = ' + n + '/' + d + '。',
        { mode: 'word', trap: 'Восстановление дроби до сокращения по сумме и отношению' });
    },
    function () { // T20 [高階] 兩桶水取用後比較誰吃得多（不同分數等值比較應用題）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(3, '(Задача с записью решения) Есть по одной одинаковой пицце: ' + p[0] + ' съел(а) 3/4 пиццы, ' + p[1] + ' съел(а) 9/12 пиццы, а Костя съел 5/6 пиццы. Кто съел больше всех? Какие двое съели поровну?',
        'Костя — больше всех; ' + p[0] + ' и ' + p[1] + ' — поровну',
        [p[1] + ' — больше всех; ' + p[0] + ' и Костя — поровну', p[0] + ' — больше всех; у всех троих по-разному', 'Все трое съели поровну'],
        'Приводим к знаменателю 12: 3/4 = 9/12 (значит, ' + p[0] + ' и ' + p[1] + ' — поровну), а 5/6 = 10/12 — наибольшая, значит, Костя съел больше всех!',
        { mode: 'mc', trap: 'Распознавание равных дробей и сравнение трёх величин' });
    }
  ];

  // =========================================================================
  // 08. MATH-P4-08-FRACMIX：同分母分數加減混合（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-08-FRACMIX'] = [
    function () { // T01 同分母真分數加法（結果約至最簡）
      var pack = H.pick([[8, 1, 5, '3/4'], [10, 3, 5, '4/5'], [12, 1, 7, '2/3'], [9, 2, 4, '2/3'], [12, 5, 5, '5/6']]);
      return H.mkQ(1, 'Вычисли: ' + pack[1] + '/' + pack[0] + ' + ' + pack[2] + '/' + pack[0] + ' = (сократите до несократимой дроби)',
        pack[3], [(pack[1] + pack[2]) + '/' + (pack[0] * 2), (pack[1] + pack[2]) + '/' + pack[0], H.frac(Math.abs(pack[2] - pack[1]), pack[0])],
        'При сложении дробей с одинаковым знаменателем знаменатель остаётся прежним, а числители складываются: (' + pack[1] + '+' + pack[2] + ')/' + pack[0] + ' = ' + (pack[1] + pack[2]) + '/' + pack[0] + ' = ' + pack[3] + '。', { mode: 'fill' });
    },
    function () { // T02 同分母減法（約至最簡）
      var pack = H.pick([[8, 7, 3, '1/2'], [10, 9, 3, '3/5'], [12, 11, 5, '1/2'], [12, 11, 3, '2/3'], [9, 8, 2, '2/3']]);
      return H.mkQ(1, 'Вычисли: ' + pack[1] + '/' + pack[0] + ' − ' + pack[2] + '/' + pack[0] + ' = (сократите до несократимой дроби)',
        pack[3], [(pack[1] - pack[2]) + '/' + pack[0], (pack[1] - pack[2]) + '/0', H.frac(pack[1] - pack[2] + 1, pack[0])],
        '(' + pack[1] + ' − ' + pack[2] + ')/' + pack[0] + ' = ' + (pack[1] - pack[2]) + '/' + pack[0] + ' = ' + pack[3] + '。', { mode: 'fill' });
    },
    function () { // T03 1 減去真分數
      var d = H.ri(5, 11), n = H.ri(2, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var ans = H.frac(d - n, d);
      return H.mkQ(1, 'Вычислите: 1 - ' + n + '/' + d + ' =',
        ans, [n + '/' + d, '1 ' + n + '/' + d, H.frac(d - n + 1, d)],
        'Представьте 1 как ' + d + '/' + d + '：' + d + '/' + d + ' − ' + n + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 同分母真分數相加進位成帶分數
      var d = H.pick([5, 7, 8, 9]), a = H.ri(Math.ceil(d / 2), d - 1), b = H.ri(Math.ceil(d / 2), d - 1);
      var ans = H.mixedFrac(a + b, d);
      return H.mkQ(1, 'Вычисли: ' + a + '/' + d + ' + ' + b + '/' + d + ' = (ответ запишите в виде несократимого смешанного числа)',
        ans, [(a + b) + '/' + (2 * d), H.mixedFrac(a + b + 1, d), H.frac(Math.abs(a - b) || 1, d)],
        'Сложив числители, получаем ' + (a + b) + '/' + d + ', в виде несократимого смешанного числа получаем ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數加帶分數（不進位）
      var d = H.pick([5, 7, 9]), w1 = H.ri(1, 3), w2 = H.ri(1, 3), a = 1, b = H.ri(2, d - 2);
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'Вычисли: ' + w1 + ' целых ' + a + '/' + d + ' + ' + w2 + ' целых ' + b + '/' + d + ' = (сократите до несократимой дроби)',
        ans, [(w1 + w2) + ' целых ' + (a + b) + '/' + (2 * d), H.mixedFrac((w1 + w2 + 1) * d + a + b, d), H.mixedFrac((w1 + w2) * d + b, d)],
        'Целые складываем с целыми, дроби с дробями: (' + w1 + '+' + w2 + ') + (' + a + '+' + b + ')/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 帶分數加帶分數（分子滿 1 進位）
      var d = H.pick([5, 6, 7, 8]), w1 = H.ri(1, 3), w2 = H.ri(1, 3);
      var a = d - 1, b = H.ri(2, d - 1);
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'Вычисли: ' + w1 + ' целых ' + a + '/' + d + ' + ' + w2 + ' целых ' + b + '/' + d + ' = (ответ запишите в виде несократимого смешанного числа)',
        ans, [(w1 + w2) + ' целых ' + (a + b) + '/' + d, (w1 + w2) + ' целых ' + (a + b - d) + '/' + d, H.mixedFrac((w1 + w2) * d + a + b - 1, d)],
        'Целая часть даёт ' + (w1 + w2) + ', дробная — ' + (a + b) + '/' + d + ' (если получилось ≥ 1, переносим в целую часть!), упрощаем и сокращаем: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 帶分數減帶分數（不退位）
      var d = H.pick([5, 7, 8, 9]), w1 = H.ri(4, 7), w2 = H.ri(1, 3), b = H.ri(1, 2), a = H.ri(b + 2, d - 1);
      var ans = H.mixedFrac((w1 - w2) * d + (a - b), d);
      return H.mkQ(1, 'Вычисли: ' + w1 + ' целых ' + a + '/' + d + ' − ' + w2 + ' целых ' + b + '/' + d + ' = (сократите до несократимой дроби)',
        ans, [H.mixedFrac((w1 - w2) * d + (a + b), d), H.mixedFrac((w1 - w2 - 1) * d + (a - b), d), H.mixedFrac((w1 + w2) * d + (a - b), d)],
        'При вычитании целых частей получаем ' + (w1 - w2) + ', при вычитании числителей получаем ' + (a - b) + '/' + d + ', после сокращения получаем ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 整數減帶分數（拆 1 退位！）
      var w1 = H.ri(5, 9), w2 = H.ri(1, 3), d = H.pick([5, 7, 8, 9]), r = H.ri(1, d - 1);
      while (H.gcd(r, d) !== 1) r = 1;
      var ans = (w1 - w2 - 1) + ' целых ' + (d - r) + '/' + d;
      return H.mkQ(1, 'Вычисли: ' + w1 + ' − ' + w2 + ' целых ' + r + '/' + d + ' =',
        ans, [(w1 - w2) + ' целых ' + r + '/' + d, (w1 - w2) + ' целых ' + (d - r) + '/' + d, (w1 - w2 - 1) + ' целых ' + r + '/' + d],
        'Разбей ' + w1 + ' разложите на ' + (w1 - 1) + ' целых ' + d + '/' + d + ', затем вычитаем ' + w2 + ' целых ' + r + '/' + d + ' = ' + ans + ' (не забудьте про заём 1!).', { mode: 'fill' });
    },
    function () { // T09 同分母三個真分數連加
      var d = H.pick([7, 9, 10]), a = 2, b = 3, c = 4;
      var ans = H.mixedFrac(a + b + c, d);
      return H.mkQ(1, 'Вычисли: ' + a + '/' + d + ' + ' + b + '/' + d + ' + ' + c + '/' + d + ' = (ответ запишите в виде несократимого смешанного числа)',
        ans, [(a + b + c) + '/' + (3 * d), H.mixedFrac(a + b + c + 1, d), H.mixedFrac(a + b + c - 1, d)],
        '(' + a + ' + ' + b + ' + ' + c + ')/' + d + ' = ' + (a + b + c) + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 同分母加減混合（無括號）
      var d = H.pick([7, 8, 9]), a = H.ri(4, d - 1), b = H.ri(1, 3), c = H.ri(2, d - 1);
      var totN = a - b + c;
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(1, 'Вычисли: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' = (сократите до несократимой дроби)',
        ans, [H.mixedFrac(a + b + c, d), H.mixedFrac(Math.max(1, Math.abs(a - b - c)), d), H.mixedFrac(totN + 1, d)],
        'Вычисляем слева направо: (' + a + ' − ' + b + ' + ' + c + ')/' + d + ' = ' + totN + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 繩長接駁生活題
      var d = 8, w1 = H.ri(1, 3), a = 3, w2 = H.ri(1, 2), b = 3;
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'Длина красной верёвки ' + w1 + ' целых ' + a + '/' + d + ' м, длина синей верёвки — ' + w2 + ' целых ' + b + '/' + d + ' м. Какова общая длина двух верёвок в метрах? (сократите до несократимой дроби)',
        ans + ' м', [(w1 + w2) + ' 6/8 м', H.mixedFrac((w1 + w2) * d + a + b + 1, d) + ' м', (w1 + w2 + 1) + ' м'],
        '(' + w1 + '+' + w2 + ') + (3+3)/8 = ' + (w1 + w2) + ' 6/8 = ' + ans + ' м.', { mode: 'fill' });
    },
    function () { // T12 果汁飲用剩餘量
      var d = 5, w = H.ri(2, 4), r = 4, drink = 2;
      return H.mkQ(1, 'В бутылке ' + w + ' целых ' + r + '/' + d + ' л апельсинового сока. После того как выпили ' + drink + '/' + d + ' л, сколько литров сока осталось?',
        w + ' целых ' + (r - drink) + '/' + d + ' л', [(w - 1) + ' целых ' + (r - drink) + '/' + d + ' л', w + ' целых ' + (r + drink) + '/' + d + ' л', (r - drink) + '/' + d + ' л'],
        w + ' целых ' + r + '/' + d + ' − ' + drink + '/' + d + ' = ' + w + ' целых ' + (r - drink) + '/' + d + ' л.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 帶分數拆餅退位減法（分子不夠減！）
      var d = H.pick([5, 7, 8, 9]), w1 = H.ri(4, 7), w2 = H.ri(1, 2);
      var a = H.ri(1, 2), b = H.ri(d - 2, d - 1);
      var tot = (w1 - w2) * d + (a - b);
      var ans = H.mixedFrac(tot, d);
      return H.mkQ(2, 'Вычисли: ' + w1 + ' целых ' + a + '/' + d + ' − ' + w2 + ' целых ' + b + '/' + d + ' = (внимание: если числитель мал для вычитания, займите единицу из целой части!)',
        ans, [(w1 - w2) + ' целых ' + (b - a) + '/' + d, H.mixedFrac(tot + d, d), H.mixedFrac(tot + 1, d)],
        'Числитель ' + a + ' ＜ ' + b + ', нужно занять 1 из целой части: ' + w1 + ' целых ' + a + '/' + d + ' = ' + (w1 - 1) + ' целых ' + (a + d) + '/' + d + ', вычитаем ' + w2 + ' целых ' + b + '/' + d + ' равно ' + ans + ' (ни в коем случае не меняйте местами: ' + b + ' − ' + a + '!)。',
        { mode: 'fill', trap: 'Ошибка перестановки числителей при вычитании смешанных чисел с займом' });
    },
    function () { // T14 [陷阱] 含括號的同分母加減混合（先算括號內！）
      var d = 7, w = 5, a = 1, b = 3, c = 2; // 5 - (1 3/7 + 2/7) = 5 - 1 5/7 = 3 2/7
      var wTot = H.ri(4, 7), wSub = H.ri(1, 2);
      var totN = wTot * d - (wSub * d + b + c);
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(2, 'Вычисли: ' + wTot + ' − (' + wSub + ' целых ' + b + '/' + d + ' + ' + c + '/' + d + ') =',
        ans, [H.mixedFrac(wTot * d - wSub * d - b + c, d), H.mixedFrac(totN + d, d), H.mixedFrac(totN - 1, d)],
        'Сначала вычисляем в скобках = ' + wSub + ' целых ' + (b + c) + '/' + d + ', затем из ' + wTot + ' вычитаем с займом и получаем ' + ans + '。',
        { mode: 'fill', trap: 'Не сменили знак при раскрытии скобок с минусом перед ними' });
    },
    function () { // T15 [陷阱] 加減先後次序陷阱（a － b ＋ c 不可先加 b＋c！）
      var d = 9, a = H.ri(7, 8), b = H.ri(4, 5), c = H.ri(2, 3);
      var ans = H.frac(a - b + c, d);
      var wrongN = Math.max(1, a - (b + c));
      return H.mkQ(2, 'Вычисли: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' = (обратите внимание: нельзя сначала вычислять ' + b + '/' + d + ' + ' + c + '/' + d + '!)',
        ans, [H.frac(wrongN, d), H.frac(a + b + c, d), H.frac(a - b, d)],
        'Сложение и вычитание выполняются слева направо: ' + a + '/' + d + ' − ' + b + '/' + d + ' = ' + (a - b) + '/' + d + ', затем прибавим ' + c + '/' + d + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Ошибка: выполнение правого сложения раньше левого при действиях одной ступени' });
    },
    function () { // T16 [陷阱] 逆向比較分數減法（「甲比乙重 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), d = 8;
      var w1 = H.ri(3, 5), a = 3, b = 5; // 退位減！
      var diffN = w1 * d + a - (1 * d + b);
      var ans = H.mixedFrac(diffN, d);
      return H.mkQ(2, p[0] + ' несёт рюкзак массой ' + w1 + ' целых ' + a + '/' + d + ' кг, и он «тяжелее», чем несёт ' + p[1] + ', на 1 ' + b + '/' + d + ' кг. ' + p[1] + ' — какова масса этого рюкзака в килограммах? (сократите до несократимой дроби)',
        ans + ' кг', [H.mixedFrac(w1 * d + a + d + b, d) + ' кг', H.mixedFrac(diffN + d, d) + ' кг', (w1 - 1) + ' 1/4 кг'],
        p[0] + ' имеет больший вес, значит, ' + p[1] + ' имеет меньший вес, используем вычитание: ' + w1 + ' целых ' + a + '/' + d + ' - 1 ' + b + '/' + d + ' = ' + ans + ' кг (увидев слово «тяжелее», не спешите складывать!).',
        { mode: 'fill', trap: 'Обратное сравнение: «тяжелее» требует вычитания с займом' });
    },
    function () { // T17 [陷阱] 減去兩次後餘下（帶分數連減退位）
      var d = 6, orig = H.ri(4, 6), u1 = 5, u2 = 5; // orig - 5/6 - 5/6 = orig - 10/6 = orig - 1 2/3
      var remN = orig * d - u1 - u2;
      var ans = H.mixedFrac(remN, d);
      return H.mkQ(2, 'Верёвкой длиной ' + orig + ' м ленты: сначала отрезали ' + u1 + '/' + d + ' м, затем ещё ' + u2 + '/' + d + ' м. Сколько метров ленты осталось? (сократите до несократимой дроби)',
        ans + ' м', [H.mixedFrac(orig * d - u1, d) + ' м', H.mixedFrac(remN + d, d) + ' м', (orig - 1) + ' 2/3 м'],
        'Всего отрезали 10/6 = 1 2/3 м; осталось ' + orig + ' - 1 2/3 = ' + ans + ' м.',
        { mode: 'fill', trap: 'Последовательное вычитание двух дробей с займом и сокращением' });
    },
    function () { // T18 [陷阱] 帶分數巧算交換位置（先加湊整再減）
      var d = 7, w1 = H.ri(2, 4), w2 = H.ri(1, 2), w3 = H.ri(1, 3);
      var a = 2, b = 4, c = 5; // a+c = 7 = 1整！
      var totN = (w1 - w2 + w3) * d + (a - b + c);
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(2, 'Удобный способ: ' + w1 + ' целых ' + a + '/' + d + ' − ' + w2 + ' целых ' + b + '/' + d + ' + ' + w3 + ' целых ' + c + '/' + d + ' =',
        ans, [H.mixedFrac(totN + d, d), H.mixedFrac(Math.max(1, totN - d), d), H.mixedFrac(totN + 1, d)],
        'Переносим слагаемые со знаками для получения целого: (' + w1 + ' 2/7 + ' + w3 + ' 5/7) - ' + w2 + ' 4/7 = ' + (w1 + w3 + 1) + ' − ' + w2 + ' 4/7 = ' + ans + '。',
        { mode: 'fill', trap: 'Перестановка со знаками до целого и вычитание с займом' });
    },
    function () { // T19 [高階] 兩桶水倒入大缸，問離滿缸還差多少（列式應用題）
      var cap = H.ri(6, 9), d = 10, w1 = 2, a = 7, w2 = 1, b = 9; // sum = 4 6/10 = 4 3/5
      var remN = cap * d - (w1 * d + a + w2 * d + b);
      var ans = H.mixedFrac(remN, d);
      return H.mkQ(3, '(Задача с записью решения) Вместимость пустого ведра — ' + cap + ' л. Мама сначала налила ' + w1 + ' целых ' + a + '/' + d + ' л воды, а затем ещё ' + w2 + ' целых ' + b + '/' + d + ' л воды. Сколько ещё литров воды нужно долить, чтобы наполнить ведро до краёв? (обязательно запишите решение со скобками и сократите до несократимой дроби)',
        ans + ' л', [H.mixedFrac(w1 * d + a + w2 * d + b, d) + ' л', H.mixedFrac(remN + d, d) + ' л', H.mixedFrac(remN + 2, d) + ' л'],
        'Выражение: ' + cap + ' − (' + w1 + ' целых ' + a + '/' + d + ' + ' + w2 + ' целых ' + b + '/' + d + ') = ' + cap + ' - 4 3/5 = ' + ans + ' л.',
        { mode: 'word', trap: 'Сложение в скобках, вычитание с займом и сокращение' });
    },
    function () { // T20 [高階] 繩子打結重疊求總長（扣減打結消耗）
      var d = 8, w1 = 2, a = 5, w2 = 1, b = 7, knot = 3; // 2 5/8 + 1 7/8 - 3/8 = 4 1/8
      var totN = (w1 + w2) * d + a + b - knot;
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(3, '(Задача с записью решения) Одну верёвку длиной ' + w1 + ' целых ' + a + '/' + d + ' м и другую верёвку длиной ' + w2 + ' целых ' + b + '/' + d + ' м связали вместе; на узел ушло ' + knot + '/' + d + ' м. Какова общая длина получившейся верёвки в метрах? (сократите до несократимой дроби)',
        ans + ' м', [H.mixedFrac((w1 + w2) * d + a + b, d) + ' м', H.mixedFrac(totN - knot, d) + ' м', H.mixedFrac(totN + d, d) + ' м'],
        'Выражение: ' + w1 + ' целых ' + a + '/' + d + ' + ' + w2 + ' целых ' + b + '/' + d + ' − ' + knot + '/' + d + ' = ' + ans + ' м (не забудьте вычесть длину, ушедшую на узел!).',
        { mode: 'word', trap: 'Вычитание длины на узел при связывании' });
    }
  ];

  // =========================================================================
  // 09. MATH-P4-09-DEC1：小數（一）：十分位、百分位位值與末尾零（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-09-DEC1'] = [
    function () { // T01 小數讀法（小數部分逐個數字讀！）
      var w = H.ri(3, 15), d1 = H.ri(1, 9), d2 = H.ri(1, 9);
      var ch = ['ноль', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'семь', '八', 'девять'];
      var wRead = w >= 10 ? ('Дес. ' + (w % 10 ? ch[w % 10] : '')) : ch[w];
      var ans = wRead + ' точка ' + ch[d1] + ch[d2];
      var bad1 = wRead + ' точка ' + ch[d1] + ' Дес. ' + ch[d2];
      return H.mkQ(1, 'Десятичная дробь « ' + w + '.' + d1 + d2 + ' » словами?',
        ans, [bad1, wRead + ' точка ноль ' + ch[d1] + ch[d2], ch[d1] + ch[d2] + ' точка ' + wRead],
        'Цифры после десятичной точки нужно читать по одной (не как целое число): читается « ' + ans + '"。', { mode: 'mc' });
    },
    function () { // T02 指出十分位數字
      var a = H.ri(1, 9), b = H.ri(1, 9), c = H.ri(1, 9);
      while (b === a || b === c) b = (b % 9) + 1;
      return H.mkQ(1, 'В десятичной дроби « ' + a + '.' + b + c + ' » какая цифра стоит в разряде «десятых»?',
        String(b), [String(c), String(a), '0'],
        'Первая цифра справа от десятичной точки — разряд десятых, поэтому это цифра ' + b + '。', { mode: 'fill' });
    },
    function () { // T03 指出百分位數字的數值
      var a = H.ri(2, 8), b = H.ri(1, 9), c = H.ri(1, 9);
      while (c === a || c === b) c = (c % 9) + 1;
      return H.mkQ(1, 'В десятичной дроби « ' + a + '.' + b + c + ' » цифра « ' + c + ' » какое значение обозначает?',
        '0.0' + c, ['0.' + c, String(c), String(c * 100)],
        c + ' стоит в разряде сотых (2-я цифра после точки) и обозначает ' + c + ' по 0.01, то есть 0.0 ' + c + '。', { mode: 'fill' });
    },
    function () { // T04 展開式合成小數
      var t = H.ri(2, 7), u = H.ri(1, 9), d1 = H.ri(1, 8), d2 = H.ri(1, 9);
      var ans = t + '' + u + '.' + d1 + d2;
      return H.mkQ(1, 'имеет следующее количество прямых сторон: ' + t + ' дес., ' + u + ' ед., ' + d1 + ' по 0.1 и ' + d2 + ' по 0.01 — какое это число?',
        ans, [t + '' + u + '.' + d2 + d1, t + '.' + u + d1 + d2, u + '' + t + '.' + d1 + d2],
        'Запишите по разрядам: ' + (t * 10) + ' + ' + u + ' + 0.' + d1 + ' + 0.0' + d2 + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 末尾補零與刪零性質（3.5 ＝ 3.50）
      var w = H.ri(2, 9), d1 = H.ri(1, 9);
      return H.mkQ(1, 'Какая из следующих десятичных дробей равна « ' + w + '.' + d1 + ' »?',
        w + '.' + d1 + '0', [w + '.0' + d1, w + '0.' + d1, '0.' + w + d1],
        'Добавление или удаление «0» в конце десятичной дроби не меняет её значения (' + w + '.' + d1 + ' = ' + w + '.' + d1 + ' 0); но вставка 0 в середину меняет значение!', { mode: 'mc' });
    },
    function () { // T06 化簡小數（刪去多餘尾零）
      var w = H.ri(4, 19), d1 = H.ri(1, 9);
      return H.mkQ(1, 'Запишите десятичную дробь « ' + w + '.' + d1 + ' 00» в простейшем виде:',
        w + '.' + d1, [w + '.' + d1 + '0', String(w) + String(d1), w + '.0' + d1],
        'Убрав лишние нули в конце десятичной дроби, получаем ' + w + '.' + d1 + '。', { mode: 'fill' });
    },
    function () { // T07 兩位小數化為分母 100 的分數（並約簡）
      var pack = H.pick([['0.25', '1/4'], ['0.75', '3/4'], ['0.2', '1/5'], ['0.4', '2/5'], ['0.6', '3/5'], ['0.8', '4/5'], ['0.5', '1/2']]);
      return H.mkQ(1, 'Запишите десятичную дробь « ' + pack[0] + ' » в виде несократимой дроби:',
        pack[1], ['1/3', '2/3', '1/8'],
        pack[0] + ' запишите в виде дроби и сократите до несократимой: ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T08 港幣角／元轉寫兩位小數
      var dollars = H.ri(5, 38), cents = H.pick([5, 10, 20, 50, 80]);
      var ans = dollars + '.' + (cents < 10 ? '0' + cents : String(cents));
      return H.mkQ(1, 'Запиши число « ' + dollars + ' долл. ' + cents + ' цент.» в виде десятичной дроби в долл. (с двумя знаками после точки):',
        ans + ' руб.', [dollars + '.' + cents + ' руб.', (dollars + cents / 10).toFixed(2) + ' руб.', (dollars * 10 + cents / 10).toFixed(2) + ' руб.'],
        '1 долл. = 100 цент., ' + cents + ' цент. = ' + (cents / 100).toFixed(2) + ' долл., поэтому всего ' + ans + ' руб.', { mode: 'mc' });
    },
    function () { // T09 厘米化米（兩位小數）
      var m = H.ri(1, 5), cm = H.pick([8, 15, 25, 40, 75]);
      var ans = H.fmt(m + cm / 100, 2);
      return H.mkQ(1, 'Запиши число « ' + m + ' м ' + cm + ' см» в виде десятичной дроби в «м»:',
        ans + ' м', [H.fmt(m + cm / 10, 2) + ' м', (m * 100 + cm) + ' м', H.fmt(m + cm / 1000, 3) + ' м'],
        '1 м = 100 см, ' + cm + ' см = ' + (cm / 100) + ' м, итого ' + ans + ' м.', { mode: 'fill' });
    },
    function () { // T10 比較一位小數與兩位小數大小
      var w = H.ri(3, 8), a = H.ri(4, 8), b = a - 1;
      var x = w + '.' + a, y = w + '.' + b + '9';
      return H.mkQ(1, 'Сравни « ' + x + ' » и « ' + y + ' », какая десятичная дробь больше?',
        x + ' больше', [y + ' больше', 'Обе равны', 'Невозможно сравнить'],
        'Сначала сравним разряд десятых: ' + x + ' = ' + x + ' 0, в разряде десятых ' + a + ' ＞ ' + b + ', поэтому ' + x + ' больше (не думайте, что больше то число, где больше цифр!).', { mode: 'mc' });
    },
    function () { // T11 0.01 的個數
      var w = H.ri(1, 4), d1 = H.ri(2, 8), d2 = H.ri(1, 9);
      var cnt = w * 100 + d1 * 10 + d2;
      return H.mkQ(1, 'Десятичная дробь « ' + w + '.' + d1 + d2 + ' » сколько всего содержит 0.01?',
        cnt + ' шт.', [d2 + ' шт.', (d1 * 10 + d2) + ' шт.', (cnt * 10) + ' шт.'],
        '1 = 100 по 0.01, 0.1 = 10 по 0.01, поэтому всего ' + cnt + ' по 0.01.', { mode: 'fill' });
    },
    function () { // T12 十分位為 0 的寫法（如 5 個一與 7 個百分之一）
      var w = H.ri(3, 9), c = H.ri(2, 9);
      return H.mkQ(1, 'Число состоит из ' + w + ' ед. и ' + c + ' по 0.01. Запишите это в виде десятичной дроби:',
        w + '.0' + c, [w + '.' + c, w + '.' + c + '0', '0.' + w + c],
        'Если в разряде десятых нет цифры, нужно поставить 0 для сохранения разряда: ' + w + '.0' + c + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 哪個「0」刪去後小數值會改變？
      var w = H.ri(2, 8), d = H.ri(3, 9);
      return H.mkQ(2, 'В какой из следующих десятичных дробей после удаления всех «0» её значение «изменится»?',
        w + '.0' + d, [w + '.' + d + '0', w + '.' + d + '00', (w + 1) + '.50'],
        w + '.0' + d + ' нуль стоит в разряде десятых (в середине), при удалении получится ' + w + '.' + d + ', значение увеличится! В остальных трёх вариантах нули стоят в конце.',
        { mode: 'mc', trap: 'Нули в середине удалять нельзя, можно удалять только нули в конце' });
    },
    function () { // T14 [陷阱] 小數排序（含整數、一位、兩位小數，全對才給分）
      var w = H.ri(4, 7);
      var a = w + '.09', b = w + '.19', c = w + '.2', d = w + '.25';
      return H.mkQ(2, 'Запиши число « ' + c + ', ' + a + ', ' + d + ', ' + b + ' » в порядке 【возрастания】 (баллы начисляются только за полностью верный ответ):',
        a + ' ＜ ' + b + ' ＜ ' + c + ' ＜ ' + d,
        [c + ' ＜ ' + a + ' ＜ ' + b + ' ＜ ' + d, a + ' ＜ ' + c + ' ＜ ' + b + ' ＜ ' + d, d + ' ＜ ' + c + ' ＜ ' + b + ' ＜ ' + a],
        'Разбей ' + c + ' дополним нулём до ' + c + ' 0 и, сравнивая поразрядно, получаем ' + a + ' ＜ ' + b + ' ＜ ' + c + ' ＜ ' + d + '。',
        { mode: 'mc', trap: 'Ошибка: считать десятичную дробь с 1 знаком меньше дроби с 2 знаками' });
    },
    function () { // T15 [陷阱] 跑步計時比賽（時間越短越快＝冠軍！）
      var p = H.pickN(H.NAMES, 3);
      var t1 = '13.85', t2 = '13.9', t3 = '14.02';
      return H.mkQ(2, 'В финале бега на 100 м ' + p[0] + ' пробежал(а) за ' + t2 + ' с, ' + p[1] + ' пробежал(а) за ' + t1 + ' с, ' + p[2] + ' пробежал(а) за ' + t3 + ' с. Кто победил?',
        p[1], [p[0], p[2], p[0] + ' и ' + p[1] + ' Разделили 1-е место (ничья)'],
        'В беге чем меньше время, тем быстрее! 13.85 < 13.90 < 14.02, поэтому ' + p[1] + ' — победитель (не выберите по ошибке самое большое число!).',
        { mode: 'mc', trap: 'В беге чем меньше время, тем быстрее' });
    },
    function () { // T16 [陷阱] 兩位小數之間有多少個兩位小數 vs 無限多個小數
      return H.mkQ(2, 'Сколько всего «десятичных дробей с двумя знаками после точки» находится между «0.5» и «0.6» (не включая 0.5 и 0.6)?',
        '9 чисел', ['0 граней', '10 чисел', 'Бесконечно много'],
        '0.51, 0.52, 0.53, 0.54, 0.55, 0.56, 0.57, 0.58, 0.59 — ровно 9 дробей с двумя знаками после точки (если количество знаков не ограничено, то бесконечно много).',
        { mode: 'mc', trap: 'Количество дробей с двумя знаками (9, не ошибитесь с 0 или 10)' });
    },
    function () { // T17 [陷阱] 1 米 5 厘米誤寫成 1.5 米陷阱
      var m = H.ri(2, 6), cm = H.ri(3, 9);
      return H.mkQ(2, 'Запиши число « ' + m + ' м ' + cm + ' см» в виде десятичной дроби в «м» — какой правильный ответ?',
        m + '.0' + cm + ' м', [m + '.' + cm + ' м', m + '.' + cm + ' 0 м', '0.' + m + cm + ' м'],
        cm + ' см = ' + cm + '/100 м = 0.0 ' + cm + ' м, в разряде десятых нужно дописать 0, получаем ' + m + '.0' + cm + ' м (' + m + '.' + cm + ' м — это ' + m + ' м ' + (cm * 10) + ' см!).',
        { mode: 'mc', trap: 'Ошибка: при переводе см (однозначного числа) в м забыт 0 в разряде десятых' });
    },
    function () { // T18 [陷阱] 同一數字在不同位值的倍數關係
      var d = H.ri(3, 8);
      return H.mkQ(2, 'В десятичной дроби « ' + d + '.0' + d + ' » во сколько раз цифра « ' + d + ' » в разряде единиц больше цифры « ' + d + ' » в разряде сотых?',
        'В 100 раз', ['В 10 раз', 'В 1000 раз', 'В 1 раз'],
        'Разряд единиц обозначает ' + d + ', разряд сотых обозначает 0.0 ' + d + ', разница в два разряда (10 × 10), поэтому в 100 раз!',
        { mode: 'mc', trap: 'Через два разряда — в 100 раз, а не в 10 раз' });
    },
    function () { // T19 [高階] 用數字卡組大於某數的最小兩位小數（思考題）
      return H.mkQ(3, '(Задача на смекалку) Используя карточки с цифрами «0, 3, 5, 8» и десятичную точку по одному разу, составьте «наименьшую десятичную дробь с двумя знаками после точки, большую 3». Какая это дробь?',
        '30.58', ['3.058', '35.08', '3.58'],
        'Должна быть «дробь с двумя знаками после точки» (ровно 2 цифры после точки), и нужно использовать все 4 карточки, поэтому в целой части 2 цифры. Чтобы число было больше 3 и наименьшим, берём наименьшее двузначное целое 30 и дробную часть 58, получаем 30.58 (3.058 — дробь с тремя знаками, не подходит!).',
        { mode: 'mc', trap: 'Ограничение: 2 знака после точки и все 4 карточки' });
    },
    function () { // T20 [高階] 跳遠與跑步雙向比較應用題
      var p = H.pickN(H.NAMES, 3);
      return H.mkQ(3, '(Текстовая задача) На соревнованиях по прыжкам в длину с места ' + p[0] + ' прыгнул(а) на 1.65 м, ' + p[1] + ' прыгнул(а) на 1.7 м, ' + p[2] + ' прыгнул(а) на 1 м 68 см. Расставьте 1-е, 2-е и 3-е места от лучшего результата к худшему (балл даётся только за полностью верный порядок):',
        p[1] + ' (1-е), ' + p[2] + ' (2-е), ' + p[0] + ' (3-е)',
        [p[2] + ' (1-е), ' + p[0] + ' (2-е), ' + p[1] + ' (3-е)', p[0] + ' (1-е), ' + p[2] + ' (2-е), ' + p[1] + ' (3-е)', p[1] + ' (1-е), ' + p[0] + ' (2-е), ' + p[2] + ' (3-е)'],
        'Переведём всё в метры: ' + p[1] + ' 1.70 м > ' + p[2] + ' 1.68 м > ' + p[0] + ' 1.65 м (чем дальше прыжок, тем выше место!).',
        { mode: 'mc', trap: 'Приведение к одним единицам и сравнение с дописыванием нуля' });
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
      return H.mkQ(1, 'Вычисли: ' + a.toFixed(1) + ' + ' + b.toFixed(1) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(ans - 1, 1), 1), H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(ans + 0.1, 1), 1)],
        'Сложите, выровняв по десятичной точке: ' + a.toFixed(1) + ' + ' + b.toFixed(1) + ' = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數加法
      var a = H.ri(125, 485) / 100, b = H.ri(135, 395) / 100;
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Вычисли: ' + a.toFixed(2) + ' + ' + b.toFixed(2) + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 0.1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'Сложите поразрядно, выровняв по десятичной точке; если в конце есть 0, его можно убрать — получим ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T03 一位小數減法（退位）
      var b = H.ri(16, 48) / 10, a = H.rd(b + H.ri(14, 39) / 10, 1);
      if (Math.round(a * 10) % 10 >= Math.round(b * 10) % 10) { a = H.rd(Math.floor(a) + 0.2, 1); b = H.rd(Math.floor(b) + 0.7, 1); if (a <= b) a = H.rd(b + 2.5, 1); }
      var ans = H.rd(a - b, 1);
      return H.mkQ(1, 'Вычисли: ' + a.toFixed(1) + ' − ' + b.toFixed(1) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(Math.abs(ans - 0.5), 1), 1), H.fmt(H.rd(a + b, 1), 1)],
        'Выровняйте по десятичной точке; в разряде десятых не хватает для вычитания, занимаем 1 из разряда единиц: ' + a.toFixed(1) + ' − ' + b.toFixed(1) + ' = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T04 兩位小數減法
      var a = H.pick([8.42, 9.35, 7.24, 6.53]), b = H.pick([2.68, 3.79, 4.86]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(1, 'Вычисли: ' + a.toFixed(2) + ' − ' + b.toFixed(2) + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 0.1, 2), 2), H.fmt(H.rd(ans + 0.2, 2), 2)],
        'Вычтите с заёмом, выровняв по десятичной точке, получим ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T05 異位小數加法（一位加兩位，小數點對齊！）
      var a = H.pick([4.6, 5.8, 7.4, 8.9]), b = H.pick([2.35, 3.47, 1.86]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Вычисли: ' + a + ' + ' + b + ' = (выравнивайте по десятичной точке, а не по последней цифре!)',
        H.fmt(ans, 2), [H.fmt(H.rd(a / 10 + b, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'Разбей ' + a + ' запишем как ' + a.toFixed(2) + ' сложим, выровняв по десятичной точке: ' + a.toFixed(2) + ' + ' + b + ' = ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T06 整數加小數
      var a = H.ri(8, 25), b = H.pick([3.45, 4.78, 6.25, 2.85]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Вычисли: ' + a + ' + ' + b + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(a / 100 + b, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'У целого числа десятичная точка стоит справа от разряда единиц (' + a + '.00), выровняв и сложив, получим ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T07 購物總價（兩件小數標價）
      var name = H.pick(H.NAMES), i1 = H.pick(H.ITEMS_STATIONERY), i2 = H.pick(H.ITEMS_SNACK);
      var p1 = H.pick([12.5, 16.8, 18.4]), p2 = H.pick([6.8, 9.5, 7.6]);
      var ans = H.rd(p1 + p2, 1);
      return H.mkQ(1, name + ' купил(а): за ' + p1.toFixed(1) + ' долл. — ' + i1 + ', а за ' + p2.toFixed(1) + ' долл. — ' + i2 + '. Сколько всего долларов нужно заплатить?',
        H.money(ans), [H.money(H.rd(p1 - p2, 1)), H.money(H.rd(ans + 1, 1)), H.money(H.rd(ans - 1, 1))],
        p1.toFixed(1) + ' + ' + p2.toFixed(1) + ' = ' + H.fmt(ans, 1) + ' руб.', { mode: 'fill' });
    },
    function () { // T08 身高差距
      var p = H.pickTwo(H.NAMES), h1 = H.pick([1.48, 1.52, 1.56]), h2 = H.pick([1.34, 1.39, 1.41]);
      var diff = H.rd(h1 - h2, 2);
      return H.mkQ(1, p[0] + ' Высота ' + h1.toFixed(2) + ' м, ' + p[1] + ' Высота ' + h2.toFixed(2) + ' м. ' + p[0] + ' выше, чем ' + p[1] + ', на сколько метров?',
        H.fmt(diff, 2) + ' м', [H.fmt(H.rd(h1 + h2, 2), 2) + ' м', H.fmt(H.rd(diff + 0.1, 2), 2) + ' м', H.fmt(H.rd(diff + 0.02, 2), 2) + ' м'],
        h1.toFixed(2) + ' − ' + h2.toFixed(2) + ' = ' + H.fmt(diff, 2) + ' м.', { mode: 'fill' });
    },
    function () { // T09 小數連加巧算（湊整法）
      var a = H.pick([3.4, 4.7, 5.6, 6.8]), c = H.rd(10 - a, 1), b = H.pick([2.85, 4.35, 3.75]);
      var ans = H.rd(10 + b, 2);
      return H.mkQ(1, 'Удобный способ: ' + a + ' + ' + b + ' + ' + c + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2)],
        'Сначала дополним ' + a + ' + ' + c + ' до 10, затем прибавим ' + b + ' равно ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T10 兩位小數相加化簡去尾零
      var a = H.pick([2.35, 3.45, 4.65]), b = H.pick([1.65, 2.55, 3.35]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Вычисли: ' + a.toFixed(2) + ' + ' + b.toFixed(2) + ' = (уберите лишние нули в конце)',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        a.toFixed(2) + ' + ' + b.toFixed(2) + ' = ' + ans.toFixed(2) + ', после удаления лишнего нуля в конце получаем ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T11 兩位小數連減性質（a － b － c ＝ a － (b ＋ c)）
      var b = H.pick([1.35, 2.48, 3.64]), c = H.rd(5 - b, 2), a = H.pick([12.7, 15.8, 18.6]);
      var ans = H.rd(a - 5, 1);
      return H.mkQ(1, 'Удобный способ: ' + a + ' − ' + b.toFixed(2) + ' − ' + c.toFixed(2) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(a - b + c, 2), 2), H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(ans - 1, 1), 1)],
        'Последовательное вычитание двух чисел = вычитание их суммы: ' + a + ' − (' + b.toFixed(2) + ' + ' + c.toFixed(2) + ') = ' + a + ' − 5 = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T12 估算小數加減
      var a = H.pick([19.85, 29.92, 39.78]), b = H.pick([10.15, 20.08, 14.95]);
      var est = Math.round(a) + Math.round(b);
      return H.mkQ(1, 'Какое из следующих целых чисел ближе всего к « ' + a + ' + ' + b + ' »?',
        String(est), [String(est - 10), String(est + 10), String(Math.round(a) - Math.round(b))],
        a + ' ≈ ' + Math.round(a) + '，' + b + ' ≈ ' + Math.round(b) + ', сумма примерно равна ' + est + '。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 整數減兩位小數（補 .00 連續退位！）
      var a = H.pick([10, 20, 50]), b = H.pick([3.48, 6.75, 8.26, 4.59]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(2, 'Вычисли: ' + a + ' − ' + b.toFixed(2) + ' = (не забудьте дописать .00 и сделать последовательный заём!)',
        H.fmt(ans, 2), [H.fmt(H.rd(a - Math.floor(b) + (b % 1), 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2)],
        'Нужно записать ' + a + ' как ' + a + '.00, а затем вычесть: ' + a + '.00 − ' + b.toFixed(2) + ' = ' + H.fmt(ans, 2) + ' (частая ошибка: просто переписать дробную часть без заёма!).',
        { mode: 'fill', trap: 'Вычитание десятичной дроби из целого числа без дописывания .00 и заёма' });
    },
    function () { // T14 [陷阱] 一位小數減兩位小數（百分位須補 0 退位！）
      var a = H.pick([8.2, 9.4, 7.3, 6.5]), b = H.pick([2.68, 3.75, 4.86]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(2, 'Вычисли: ' + a.toFixed(1) + ' − ' + b.toFixed(2) + ' = (не забудьте сначала дописать 0 в разряд сотых уменьшаемого!)',
        H.fmt(ans, 2), [H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans + 0.08, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        'Разбей ' + a.toFixed(1) + ' запишем как ' + a.toFixed(2) + ' и вычтем с заёмом: ' + a.toFixed(2) + ' − ' + b.toFixed(2) + ' = ' + H.fmt(ans, 2) + '。',
        { mode: 'fill', trap: 'При вычитании 2 знаков из 1 знака забыт 0 в разряде сотых' });
    },
    function () { // T15 [陷阱] 逆向比較小數加減（「甲比乙少 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.pick([14.6, 18.5, 22.8]), diff = H.pick([3.75, 4.65, 5.45]);
      var b = H.rd(a + diff, 2);
      return H.mkQ(2, p[0] + ' Есть ' + a.toFixed(1) + ' руб., по сравнению с ' + p[1] + ', «меньше» на ' + diff.toFixed(2) + ' руб. ' + p[1] + ' сколько рублей?',
        H.money(b), [H.money(H.rd(a - diff, 2)), H.money(H.rd(b - 1, 2)), H.money(H.rd(b + 1, 2))],
        p[0] + ' выше, чем ' + p[1] + ' меньше, то есть ' + p[1] + ' — больше, используем сложение: ' + a.toFixed(1) + ' + ' + diff.toFixed(2) + ' = ' + H.fmt(b, 2) + ' долл. (увидев «меньше», не вычитайте по ошибке!).',
        { mode: 'fill', trap: 'Обратное сравнение: слово «меньше» требует сложения' });
    },
    function () { // T16 [陷阱] 單位不統一（元與角／升與毫升／米與厘米）
      var L = H.pick([1.45, 2.35, 1.85]), ml = H.pick([650, 750, 850]);
      var ans = H.rd(L + ml / 1000, 2);
      return H.mkQ(2, 'В бутылке с соком сначала было ' + L + ' л, мама долила ещё ' + ml + ' мл. Сколько «литров» сока теперь в бутылке?',
        H.fmt(ans, 2) + ' л', [H.fmt(H.rd(L + ml, 2), 2) + ' л', H.fmt(H.rd(L + ml / 100, 2), 2) + ' л', H.fmt(H.rd(L - ml / 1000, 2), 2) + ' л'],
        'Сначала приведём к одним единицам: ' + ml + ' мл = ' + (ml / 1000) + ' л; всего ' + L + ' + ' + (ml / 1000) + ' = ' + H.fmt(ans, 2) + ' л.',
        { mode: 'fill', trap: 'Сложение л и мл без перевода единиц' });
    },
    function () { // T17 [陷阱] 含括號小數加減混合
      var a = 20, b = H.pick([6.45, 7.85, 8.35]), c = H.pick([4.6, 5.4, 3.8]);
      var ans = H.rd(a - (b + c), 2);
      return H.mkQ(2, 'Вычисли: ' + a + ' − (' + b.toFixed(2) + ' + ' + c.toFixed(1) + ') =',
        H.fmt(ans, 2), [H.fmt(H.rd(a - b + c, 2), 2), H.fmt(H.rd(b + c, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        'Сначала вычислим в скобках: ' + b.toFixed(2) + ' + ' + c.toFixed(2) + ' = ' + H.fmt(b + c, 2) + '; затем вычисляем ' + a + '.00 − ' + H.fmt(b + c, 2) + ' = ' + H.fmt(ans, 2) + '。',
        { mode: 'fill', trap: 'Раскрытие скобок без смены знака и заём из целого числа' });
    },
    function () { // T18 [陷阱] 看錯小數點／算錯一位反推正確答案
      var a = H.pick([4.5, 6.2, 7.8]), b = H.pick([2.35, 3.45]);
      var wrong = H.rd(a + b * 10, 1); // 把小數點看右移了一位
      var right = H.rd(a + b, 2);
      return H.mkQ(2, 'Маша, вычисляя « ' + a + ' + ' + b + ' », но случайно принял в числе ' + b + ' — пропустила десятичную точку (сдвиг на 1 знак вправо) и взяла как ' + (b * 10).toFixed(1) + ' при сложении. На сколько её ошибочный ответ больше правильного?',
        H.fmt(H.rd(wrong - right, 2), 2), [H.fmt(right, 2), H.fmt(wrong, 2), H.fmt(H.rd(b * 10, 1), 1)],
        'Ошибочный ответ = ' + wrong + ', правильный ответ = ' + right + '; больше на ' + wrong + ' − ' + right + ' = ' + H.fmt(H.rd(wrong - right, 2), 2) + '。',
        { mode: 'fill', trap: 'Неверно прочитанная десятичная точка: нахождение разности' });
    },
    function () { // T19 [高階] 購物兩項並用優惠券減免，付 100 元找回（列式應用題）
      var name = H.pick(H.NAMES), p1 = H.pick([38.5, 42.8, 46.5]), p2 = H.pick([26.4, 29.6, 31.8]);
      var coupon = 10, paid = 100;
      var net = H.rd(p1 + p2 - coupon, 1), change = H.rd(paid - net, 1);
      return H.mkQ(3, '(Задача с записью выражения) ' + name + ' купила в книжном магазине книгу рассказов за ' + p1.toFixed(1) + ' долл. и пенал за ' + p2.toFixed(1) + ' долл., а на кассе использовала купон на 10 долл. (минус 10 долл. от общей суммы). Она заплатила купюрой 100 долл. Сколько долл. сдачи она должна получить? (Обязательно запишите выражение со скобками)',
        H.money(change), [H.money(net), H.money(H.rd(paid - p1 - p2, 1)), H.money(H.rd(change - coupon, 1))],
        'Выражение: 100 - (' + p1.toFixed(1) + ' + ' + p2.toFixed(1) + ' − 10) = 100 − ' + H.fmt(net, 1) + ' = ' + H.fmt(change, 1) + ' руб.',
        { mode: 'word', trap: 'Скидка по купону и сдача со скобками' });
    },
    function () { // T20 [高階] 連油桶稱重求淨油重與空桶重（經典港式奧數/名校題）
      var oil = H.pick([4.6, 5.2, 6.4]), empty = H.pick([0.85, 0.95, 1.15]);
      var full = H.rd(oil + empty, 2), half = H.rd(oil / 2 + empty, 2);
      return H.mkQ(3, '(Задача с записью выражения) Бидон с арахисовым маслом весит вместе с бидоном ' + full.toFixed(2) + ' кг, а после того как израсходовали «половину» масла, бидон с оставшимся маслом весит ' + half.toFixed(2) + ' кг. Сколько килограммов арахисового масла было в ведре сначала? Сколько килограммов весит пустое ведро?',
        'Арахисовое масло: ' + H.fmt(oil, 1) + ' кг, пустое ведро: ' + empty.toFixed(2) + ' кг',
        ['Арахисовое масло: ' + H.fmt(oil / 2, 1) + ' кг, пустое ведро: ' + empty.toFixed(2) + ' кг',
         'Арахисовое масло: ' + H.fmt(oil, 1) + ' кг, пустое ведро: ' + H.fmt(H.rd(full - oil / 2, 2), 2) + ' кг',
         'Арахисовое масло: ' + H.fmt(H.rd(full - empty * 2, 2), 2) + ' кг, пустое ведро: ' + empty.toFixed(2) + ' кг'],
        'Масса половины масла = ' + full.toFixed(2) + ' − ' + half.toFixed(2) + ' = ' + H.fmt(oil / 2, 1) + ' кг; масса всего масла = ' + H.fmt(oil / 2, 1) + ' + ' + H.fmt(oil / 2, 1) + ' = ' + H.fmt(oil, 1) + ' кг; пустое ведро = ' + full.toFixed(2) + ' − ' + H.fmt(oil, 1) + ' = ' + empty.toFixed(2) + ' кг.',
        { mode: 'word', trap: 'Вычитание половины масла из массы с ведром без учёта веса ведра' });
    }
  ];

  // =========================================================================
  // 11. MATH-P4-11-PERIM：周界（一）：長方形、正方形與凹角平移（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-11-PERIM'] = [
    function () { // T01 長方形周界基本計算（附 SVG）
      var L = H.ri(9, 18), W = H.ri(4, 8), p = 2 * (L + W);
      return H.mkQ(1, 'Посмотрите на рисунок и вычислите периметр этого прямоугольника:',
        p + ' cm', [(L + W) + ' cm', (L * W) + ' cm', (2 * L + W) + ' cm'],
        'Периметр прямоугольника = (длина + ширина) × 2 = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.rect(L, W, 'cm') });
    },
    function () { // T02 正方形周界基本計算（附 SVG）
      var s = H.ri(6, 16), p = 4 * s;
      return H.mkQ(1, 'Посмотрите на рисунок и вычислите периметр этого квадрата:',
        p + ' cm', [(s * s) + ' cm', (s * 2) + ' cm', (s + 4) + ' cm'],
        'Периметр квадрата = сторона × 4 = ' + s + ' × 4 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.rect(s, s, 'cm') });
    },
    function () { // T03 已知正方形周界反推邊長
      var s = H.ri(7, 19), p = 4 * s;
      return H.mkQ(1, 'Периметр квадратного носового платка равен ' + p + ' см. Чему равна длина его стороны в сантиметрах?',
        s + ' см', [(p / 2) + ' см', (p - 4) + ' см', (s * s) + ' см'],
        'Сторона квадрата = периметр ÷ 4 = ' + p + ' ÷ 4 = ' + s + ' см.', { mode: 'fill' });
    },
    function () { // T04 已知長方形周界與長，反推闊（先除以 2！）
      var L = H.ri(11, 20), W = H.ri(5, 10), p = 2 * (L + W);
      return H.mkQ(1, 'Периметр прямоугольной рамки для картины равен ' + p + ' cm, а длина — ' + L + ' cm. Чему равна её ширина (в cm)?',
        W + ' cm', [(p - L) + ' cm', (p - 2 * L) + ' cm', (W * 2) + ' cm'],
        'Длина + ширина = ' + p + ' ÷ 2 = ' + (L + W) + ' cm; ширина = ' + (L + W) + ' − ' + L + ' = ' + W + ' cm (не забудьте разделить на 2!).', { mode: 'fill' });
    },
    function () { // T05 L 形凹角平移求周界（附 SVG）
      var L = H.ri(12, 20), W = H.ri(8, 14), p = 2 * (L + W);
      return H.mkQ(1, 'Посмотрите на L-образный многоугольник на рисунке (все углы прямые). Найдите его периметр методом переноса сторон:',
        p + ' cm', [(L + W) + ' cm', (p + 8) + ' cm', (L * W) + ' cm'],
        'Перенесём короткие стороны вогнутого угла наружу — получится целый прямоугольник с длиной ' + L + ' cm, ширина ' + W + ' cm! Периметр = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.lShape(L, W, null, null, 'cm') });
    },
    function () { // T06 操場跑多圈（周界 × 圈數）
      var L = H.pick([60, 80, 100]), W = H.pick([40, 50]), laps = H.ri(3, 5);
      var p = 2 * (L + W), tot = p * laps;
      return H.mkQ(1, 'Длина прямоугольной баскетбольной площадки ' + L + ' м, ширина ' + W + ' м. Дима пробежал вдоль края площадки ' + laps + ' круга(-ов). Сколько всего метров он пробежал?',
        tot + ' м', [p + ' м', ((L + W) * laps) + ' м', (L * W * laps) + ' м'],
        'Периметр 1 круга = (' + L + ' + ' + W + ') × 2 = ' + p + ' м; ' + laps + ' круга(-ов) = ' + p + ' × ' + laps + ' = ' + tot + ' м.', { mode: 'fill' });
    },
    function () { // T07 兩倍關係長方形求周界
      var W = H.ri(5, 11), L = W * 2, p = 2 * (L + W);
      return H.mkQ(1, 'Ширина прямоугольника ' + W + ' см, а длина в 2 раза больше ширины. Чему равен его периметр в см?',
        p + ' см', [(L + W) + ' см', (W * 4) + ' см', (L * W) + ' см'],
        'Длина = ' + W + ' × 2 = ' + L + ' см; периметр = (' + L + ' + ' + W + ') × 2 = ' + p + ' см.', { mode: 'fill' });
    },
    function () { // T08 三角形／不規則多邊形周界（各邊相加）
      var a = H.ri(7, 13), b = H.ri(8, 14), c = H.ri(9, 15), d = H.ri(6, 12);
      var p = a + b + c + d;
      return H.mkQ(1, 'Четыре стороны неправильного четырёхугольника имеют длины ' + a + ' cm, ' + b + ' cm, ' + c + ' cm и ' + d + ' cm. Чему равен его периметр (в cm)?',
        p + ' cm', [(p * 2) + ' cm', (p - d) + ' cm', (a + b + c) + ' cm'],
        'Сложим длины всех четырёх внешних сторон: ' + a + ' + ' + b + ' + ' + c + ' + ' + d + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T09 等邊多邊形周界（正六邊形／正五邊形）
      var sides = H.pick([5, 6, 8]), len = H.ri(6, 14), p = sides * len;
      var sName = sides === 5 ? 'Правильный пятиугольник' : (sides === 6 ? 'Правильный шестиугольник' : 'Правильный восьмиугольник');
      return H.mkQ(1, 'У фигуры « ' + sName + ' имеет стороны длиной по ' + len + ' cm. Чему равен его периметр (в cm)?',
        p + ' cm', [(len * 4) + ' cm', (p + len) + ' cm', (len + sides) + ' cm'],
        sName + ' Есть ' + sides + ' равных сторон, периметр = ' + len + ' × ' + sides + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T10 周界概念（封閉圖形外圍總長度）
      return H.mkQ(1, 'Какое из следующих утверждений о понятии «периметр» является ВЕРНЫМ?',
        'Периметр — это общая длина внешней границы замкнутой плоской фигуры, измеряется в единицах длины (например, cm, m)',
        ['Периметр — это размер области внутри фигуры, измеряется в cm²', 'У прямоугольника с большим периметром площадь обязательно больше', 'Внутренние разделительные линии фигуры тоже входят в периметр'],
        'Периметр — это только общая длина «самого внешнего» контура фигуры; он измеряется в cm или m (не в cm²), и внутренние линии не учитываются.', { mode: 'mc' });
    },
    function () { // T11 給定長比闊多 X 求周界
      var W = H.ri(6, 12), d = H.ri(4, 9), L = W + d, p = 2 * (L + W);
      return H.mkQ(1, 'Ширина прямоугольного письменного стола ' + W + ' cm, а длина больше ширины на ' + d + ' cm. Чему равен периметр поверхности стола (в cm)?',
        p + ' cm', [(2 * (W + d)) + ' cm', (L + W) + ' cm', (2 * (W + W - d)) + ' cm'],
        'Длина = ' + W + ' + ' + d + ' = ' + L + ' cm; периметр = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T12 兩個正方形並排拼成長方形求周界（少掉 2 條內邊！）
      var s = H.ri(5, 11), p = 6 * s;
      return H.mkQ(1, 'Два квадрата со стороной ' + s + ' cm сложили вплотную в один большой прямоугольник. Чему равен периметр этого большого прямоугольника (в cm)?',
        p + ' cm', [(8 * s) + ' cm', (4 * s) + ' cm', (7 * s) + ' cm'],
        'Длина нового прямоугольника ' + (2 * s) + ' cm, ширина ' + s + ' cm, периметр = (' + (2 * s) + ' + ' + s + ') × 2 = ' + p + ' cm (2 стороны на стыке оказались внутри и в периметр не входят!).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 凹字形周界（必加回兩條垂直凹入邊！附 SVG）
      var L = H.ri(14, 20), W = H.ri(10, 14), nw = H.ri(4, 6), nd = H.ri(3, 5);
      var p = 2 * (L + W) + 2 * nd;
      return H.mkQ(2, 'Посмотрите на П-образный (вогнутый) многоугольник на рисунке (все углы прямые). Найдите его периметр (внимание на две вогнутые вертикальные стороны сверху!):',
        p + ' cm', [(2 * (L + W)) + ' cm', (2 * (L + W) + nd) + ' cm', (2 * (L + W) + 2 * nw) + ' cm'],
        'Периметр внешнего прямоугольника = (' + L + ' + ' + W + ') × 2 = ' + (2 * (L + W)) + ' cm; после поднятия верхнего горизонтального дна до выравнивания остаются ещё 2 вертикальные вогнутые стороны глубиной по ' + nd + ' cm, поэтому общий периметр = ' + (2 * (L + W)) + ' + 2 × ' + nd + ' = ' + p + ' cm!',
        { mode: 'fill', svg: H.SVG4.uShape(L, W, nw, nd, 'cm'), trap: 'В периметре вогнутой фигуры забыли прибавить две вогнутые стороны' });
    },
    function () { // T14 [陷阱] 靠牆圍長方形花圃（只圍 3 邊，最短籬笆長邊靠牆！）
      var L = H.ri(12, 20), W = H.ri(6, 10);
      var minFence = L + 2 * W;
      return H.mkQ(2, 'Цветовод огородил вдоль длинной стены прямоугольную клумбу длиной ' + L + ' м, ширина ' + W + ' м (сторону вдоль стены огораживать не нужно). Какова наименьшая длина сетки (в м)?',
        minFence + ' м', [(2 * (L + W)) + ' м', (2 * L + W) + ' м', (L + W) + ' м'],
        'Выгоднее прислонить к стене более длинную сторону (' + L + ' м): нужно огородить минимум 1 длину + 2 ширины = ' + L + ' + ' + W + ' × 2 = ' + minFence + ' м!',
        { mode: 'fill', trap: 'Ограждение вдоль стены: только 3 стороны (длинную сторону — к стене)' });
    },
    function () { // T15 [陷阱] 鐵線由長方形改摺成正方形（周界守恆！）
      var L = H.ri(10, 16), W = L - H.pick([4, 6, 8]);
      var p = 2 * (L + W), s = p / 4;
      return H.mkQ(2, 'Проволоку, из которой был согнут прямоугольник длиной ' + L + ' cm, ширина ' + W + ' cm, разогнули и согнули из неё квадрат. Чему равна сторона этого квадрата (в cm)?',
        s + ' cm', [p + ' cm', (L + W) + ' cm', (s + 2) + ' cm'],
        'Общая длина проволоки (периметр) не меняется = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm; сторона квадрата = ' + p + ' ÷ 4 = ' + s + ' cm。',
        { mode: 'fill', trap: 'При перегибании фигуры периметр не меняется' });
    },
    function () { // T16 [陷阱] 正方形角上剪去一個小正方形（周界不變！）
      var big = H.ri(12, 20), cut = H.ri(3, 5), p = 4 * big;
      return H.mkQ(2, 'От угла квадратного листа бумаги со стороной ' + big + ' cm отрезали маленький квадрат со стороной ' + cut + ' cm. Чему равен периметр оставшегося L-образного листа (в cm)?',
        p + ' cm', [(p - 2 * cut) + ' cm', (p - 4 * cut) + ' cm', (p + 2 * cut) + ' cm'],
        'После вырезания маленького квадрата в углу две новые стороны выреза равны двум отрезанным внешним сторонам; после переноса периметр совсем не меняется и по-прежнему равен ' + big + ' × 4 = ' + p + ' cm!',
        { mode: 'fill', trap: 'Ошибка: считать, что при отрезании угла периметр уменьшается' });
    },
    function () { // T17 [陷阱] 單位不統一求周界（米與厘米混用）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([60, 75, 80]);
      var L_cm = Math.round(L_m * 100), p = 2 * (L_cm + W_cm);
      return H.mkQ(2, 'Длина прямоугольной доски объявлений ' + L_m + ' м, ширина ' + W_cm + ' см. По краю нужно приклеить декоративную кайму. Сколько сантиметров каймы потребуется всего?',
        p + ' см', [Math.round(2 * (L_m + W_cm)) + ' см', (L_cm + W_cm) + ' см', (p / 100) + ' см'],
        L_m + ' м = ' + L_cm + ' см; периметр = (' + L_cm + ' + ' + W_cm + ') × 2 = ' + p + ' см.',
        { mode: 'fill', trap: 'Не переведены метры в сантиметры при нахождении периметра' });
    },
    function () { // T18 [陷阱] 一張長方形對摺剪成兩個完全相同長方形，周界總和變化
      var L = H.ri(12, 20), W = H.ri(6, 10);
      return H.mkQ(2, 'Прямоугольный лист бумаги длиной ' + L + ' cm, ширина ' + W + ' cm разрезали пополам по средней линии, параллельной ширине, и получили два маленьких прямоугольника. На сколько cm сумма периметров двух маленьких прямоугольников больше исходного?',
        (2 * W) + ' cm', [W + ' cm', (2 * L) + ' cm', '0 cm'],
        'Один разрез добавляет 2 новые стороны длиной по ' + W + ' cm, поэтому общий периметр увеличивается на ' + W + ' × 2 = ' + (2 * W) + ' cm!',
        { mode: 'fill', trap: 'При разрезании добавляется длина двух новых сторон разреза' });
    },
    function () { // T19 [高階] 長方形剪出最大正方形，求餘下長方形的周界（列式應用題）
      var L = H.ri(16, 24), W = H.ri(9, 13);
      var remL = W, remW = L - W;
      var remP = 2 * (remL + remW); // 奇妙規律：2*(W + L - W) = 2L！
      return H.mkQ(3, '(Текстовая задача с записью решения) Из прямоугольного листа картона длиной ' + L + ' cm, ширина ' + W + ' cm вырезали наибольший возможный квадрат. Найдите периметр оставшегося маленького прямоугольника (в cm).',
        remP + ' cm', [(4 * W) + ' cm', (2 * (L + W) - 4 * W) + ' cm', (remL + remW) + ' cm'],
        'Сторона наибольшего квадрата = ' + W + ' cm; стороны оставшегося прямоугольника равны ' + W + ' cm и (' + L + ' − ' + W + ') = ' + remW + ' cm; периметр = (' + W + ' + ' + remW + ') × 2 = ' + remP + ' cm。',
        { mode: 'word', trap: 'Периметр оставшегося прямоугольника нельзя находить вычитанием малого периметра из большого' });
    },
    function () { // T20 [高階] 3 個小長方形拼大正方形反推周界
      var w = H.ri(3, 6), L = w * 3, bigP = 4 * L, smallP = 2 * (L + w);
      return H.mkQ(3, '(Задача на смекалку) Из 3 одинаковых маленьких прямоугольников (длиной ' + L + ' cm, ширина ' + w + ' cm) сложили вплотную один большой квадрат. На сколько cm периметр каждого маленького прямоугольника отличается от периметра получившегося большого квадрата?',
        (bigP - smallP) + ' cm', [bigP + ' cm', smallP + ' cm', (3 * smallP - bigP) + ' cm'],
        'Сторона большого квадрата = ' + L + ' cm, периметр = ' + L + ' × 4 = ' + bigP + ' cm; периметр маленького прямоугольника = (' + L + ' + ' + w + ') × 2 = ' + smallP + ' cm; разность = ' + bigP + ' − ' + smallP + ' = ' + (bigP - smallP) + ' cm。',
        { mode: 'word', trap: 'Связь длины и ширины при составлении фигур и сравнение периметров' });
    }
  ];

  // =========================================================================
  // 12. MATH-P4-12-AREA1：面積（一）：cm²、m² 與長正方形面積逆算（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-12-AREA1'] = [
    function () { // T01 長方形面積基本計算（附 SVG）
      var L = H.ri(8, 17), W = H.ri(4, 9), area = L * W;
      return H.mkQ(1, 'Посмотрите на рисунок и вычислите площадь этого прямоугольника:',
        area + ' cm²', [(2 * (L + W)) + ' cm²', (L + W) + ' cm²', (area + L) + ' cm²'],
        'Площадь прямоугольника = длина × ширина = ' + L + ' × ' + W + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.rect(L, W, 'cm') });
    },
    function () { // T02 正方形面積基本計算（附 SVG）
      var s = H.ri(5, 14), area = s * s;
      return H.mkQ(1, 'Посмотрите на рисунок и вычислите площадь этого квадрата:',
        area + ' cm²', [(4 * s) + ' cm²', (2 * s) + ' cm²', (area + s) + ' cm²'],
        'Площадь квадрата = сторона × сторона = ' + s + ' × ' + s + ' = ' + area + ' cm² (не умножайте на 4!).',
        { mode: 'fill', svg: H.SVG4.rect(s, s, 'cm') });
    },
    function () { // T03 選擇合適的面積單位（cm² 或 m²）
      var pack = H.pick([
        ['площадь пола классной комнаты', 'Квадратный метр (m²)', 'Квадратный сантиметр (cm²)', 'метр (m)', 'сантиметр (cm)'],
        ['площадь транспортной карты', 'Квадратный сантиметр (cm²)', 'Квадратный метр (m²)', 'сантиметр (cm)', 'метр (m)'],
        ['площадь баскетбольной площадки', 'Квадратный метр (m²)', 'Квадратный сантиметр (cm²)', 'метр (m)', 'километры (km)'],
        ['площадь обложки тетради по математике', 'Квадратный сантиметр (cm²)', 'Квадратный метр (m²)', 'сантиметр (cm)', 'миллиметры (mm)']
      ]);
      return H.mkQ(1, 'Чтобы измерить величину « ' + pack[0] + ' » какая единица измерения подходит лучше всего?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Для больших площадей (комната / площадка) используют квадратные метры (m²); для карточек / обложек книг — квадратные сантиметры (cm²).', { mode: 'mc' });
    },
    function () { // T04 已知長方形面積和長，反推闊
      var L = H.ri(8, 16), W = H.ri(4, 10), area = L * W;
      return H.mkQ(1, 'Площадь прямоугольного плаката равна ' + area + ' cm², а длина — ' + L + ' cm. Чему равна её ширина (в cm)?',
        W + ' cm', [(area - L) + ' cm', (W * 2) + ' cm', (area / 2 - L) + ' cm'],
        'Ширина = площадь ÷ длина = ' + area + ' ÷ ' + L + ' = ' + W + ' cm。', { mode: 'fill' });
    },
    function () { // T05 已知正方形面積反推邊長（常見平方數）
      var s = H.pick([6, 7, 8, 9, 11, 12]), area = s * s;
      return H.mkQ(1, 'Площадь квадратной напольной плитки равна ' + area + ' см². Чему равна длина её стороны в сантиметрах?',
        s + ' см', [(area / 4) + ' см', (area / 2) + ' см', (s + 1) + ' см'],
        'Поскольку ' + s + ' × ' + s + ' = ' + area + ', поэтому сторона равна ' + s + ' см (ни в коем случае не делите площадь на 4!).', { mode: 'fill' });
    },
    function () { // T06 平方米計算（課室／草地）
      var L = H.ri(9, 16), W = H.ri(6, 9), area = L * W;
      return H.mkQ(1, 'Длина прямоугольного компьютерного класса ' + L + ' м, ширина ' + W + ' м. Чему равна площадь его пола в квадратных метрах?',
        area + ' m²', [(2 * (L + W)) + ' m²', (area + L) + ' m²', (area - W) + ' m²'],
        'Площадь = ' + L + ' × ' + W + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T07 數格仔面積（每個方格邊長 1 cm）
      var cnt = H.ri(14, 29);
      return H.mkQ(1, 'На клетчатой бумаге с площадью одной клетки 1 cm² фигура занимает ' + cnt + ' целых клеток и 4 половинки клетки. Чему равна площадь этой фигуры (в cm²)?',
        (cnt + 2) + ' cm²', [(cnt + 4) + ' cm²', cnt + ' cm²', (cnt + 8) + ' cm²'],
        '4 половинки образуют 2 целые клетки, общая площадь = ' + cnt + ' + 2 = ' + (cnt + 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 邊長倍數長方形求面積
      var W = H.ri(4, 9), L = W * 3, area = L * W;
      return H.mkQ(1, 'Ширина прямоугольника ' + W + ' cm, а длина в 3 раза больше ширины. Чему равна его площадь (в cm²)?',
        area + ' cm²', [(2 * (L + W)) + ' cm²', (W * 3) + ' cm²', (W * W) + ' cm²'],
        'Длина = ' + W + ' × 3 = ' + L + ' cm; площадь = ' + L + ' × ' + W + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 兩塊相同長方形拼合面積
      var L = H.ri(7, 12), W = H.ri(4, 7), tot = 2 * L * W;
      return H.mkQ(1, '2 прямоугольные наклейки длиной ' + L + ' cm, ширина ' + W + ' cm приложили друг к другу без наложения. Чему равна их общая площадь (в cm²)?',
        tot + ' cm²', [(L * W) + ' cm²', (tot * 2) + ' cm²', (2 * (L + W)) + ' cm²'],
        'Без наложения площади просто складываются: ' + (L * W) + ' × 2 = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T10 鋪地毯／油漆收費計算
      var L = H.ri(6, 10), W = H.ri(4, 7), rate = H.pick([40, 50, 60]);
      var area = L * W, cost = area * rate;
      return H.mkQ(1, 'Длина гостиной ' + L + ' м, ширина ' + W + ' м. Укладка деревянного пола стоит ' + rate + ' долл. Сколько всего долл. нужно заплатить?',
        cost + ' руб.', [(2 * (L + W) * rate) + ' руб.', (area + rate) + ' руб.', (cost + rate) + ' руб.'],
        'Площадь = ' + L + ' × ' + W + ' = ' + area + ' m²; стоимость = ' + area + ' × ' + rate + ' = ' + cost + ' руб.', { mode: 'fill' });
    },
    function () { // T11 比較正方形與長方形面積
      var s = 8, L = 10, W = 6; // 64 vs 60 (same perimeter 32!)
      return H.mkQ(1, 'У квадрата со стороной 8 cm и прямоугольника длиной 10 cm и шириной 6 cm одинаковый периметр (по 32 cm). У какой фигуры площадь больше и на сколько cm²?',
        'У квадрата больше на 4 cm²', ['У прямоугольника больше на 4 cm²', 'Их площади равны', 'У квадрата больше на 8 cm²'],
        'Площадь квадрата = 8 × 8 = 64 cm²; площадь прямоугольника = 10 × 6 = 60 cm²; при равном периметре наибольшая площадь у квадрата (больше на 4 cm²).', { mode: 'mc' });
    },
    function () { // T12 正方形邊長擴大 2 倍面積變幾倍
      var k = H.pick([2, 3]);
      return H.mkQ(1, 'Если сторону квадрата увеличить в ' + k + ' раз(а), во сколько раз увеличится его площадь?',
        (k * k) + ' раз(а)', [k + ' раз(а)', (k * 4) + ' раз(а)', (k * 2) + ' раз(а)'],
        'Новая площадь = (' + k + 'a) × (' + k + 'a) = ' + (k * k) + ' a², то есть больше исходной в ' + (k * k) + ' раз(а)!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 1 平方米 ＝ 10,000 平方厘米（萬倍進率大陷阱！）
      var m2 = H.ri(2, 6);
      return H.mkQ(2, m2 + ' квадратных метров (' + m2 + ' m²) равны скольким квадратным сантиметрам (cm²)? (Осторожно: коэффициент перевода не 100!)',
        (m2 * 10000).toLocaleString('en-US') + ' cm²',
        [(m2 * 100).toLocaleString('en-US') + ' cm²', (m2 * 1000).toLocaleString('en-US') + ' cm²', (m2 * 100000).toLocaleString('en-US') + ' cm²'],
        '1 m = 100 cm, поэтому 1 m² = 100 × 100 = 10 000 cm²; ' + m2 + ' m² = ' + (m2 * 10000).toLocaleString('en-US') + ' cm²。',
        { mode: 'mc', trap: 'Ошибка: перевод квадратных метров в квадратные сантиметры умножением на 100' });
    },
    function () { // T14 [陷阱] 周界反推面積（高年級必考陷阱！）
      var s = H.ri(6, 13), p = 4 * s, area = s * s;
      return H.mkQ(2, '«Периметр» квадратной клумбы равен ' + p + ' м. Чему равна её «площадь» в квадратных метрах?',
        area + ' m²', [(p * p) + ' m²', (p * 4) + ' m²', (s * 2) + ' m²'],
        'Сначала найдём сторону по периметру = ' + p + ' ÷ 4 = ' + s + ' м; затем найдём площадь = ' + s + ' × ' + s + ' = ' + area + ' m²。',
        { mode: 'fill', trap: 'Нахождение площади квадрата по его периметру' });
    },
    function () { // T15 [陷阱] 已知長方形周界與長，反推闊再求面積
      var L = H.ri(11, 18), W = H.ri(5, 9), p = 2 * (L + W), area = L * W;
      return H.mkQ(2, 'Периметр прямоугольника равен ' + p + ' cm, а длина — ' + L + ' cm, чему равна площадь в cm²?',
        area + ' cm²', [(L * (p - L)) + ' cm²', (L * (p - 2 * L)) + ' cm²', p + ' cm²'],
        'Ширина = ' + p + ' ÷ 2 − ' + L + ' = ' + W + ' cm; площадь = ' + L + ' × ' + W + ' = ' + area + ' cm²。',
        { mode: 'fill', trap: 'Поиск ширины по периметру прямоугольника (забыли разделить на 2 перед вычислением площади)' });
    },
    function () { // T16 [陷阱] 面積反推正方形周界
      var s = H.pick([6, 7, 8, 9, 11, 12]), area = s * s, p = 4 * s;
      return H.mkQ(2, 'Площадь квадратного листа цветной бумаги равна ' + area + ' см², чему равен его «периметр» в см?',
        p + ' см', [s + ' см', (area / 2) + ' см', (area) + ' см'],
        'Сначала из ' + s + ' × ' + s + ' = ' + area + ' находим длину стороны ' + s + ' cm; периметр = ' + s + ' × 4 = ' + p + ' см.',
        { mode: 'fill', trap: 'Нахождение периметра по площади' });
    },
    function () { // T17 [陷阱] 單位不統一求面積（米與厘米混用）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([40, 50, 60]);
      var areaCm2 = Math.round(L_m * 100) * W_cm;
      return H.mkQ(2, 'Длина прямоугольного стола равна ' + L_m + ' м, ширина ' + W_cm + ' см, чему равна площадь столешницы в см²?',
        areaCm2.toLocaleString('en-US') + ' cm²',
        [Math.round(L_m * W_cm) + ' cm²', (areaCm2 / 10).toLocaleString('en-US') + ' cm²', (areaCm2 * 10).toLocaleString('en-US') + ' cm²'],
        L_m + ' м = ' + Math.round(L_m * 100) + ' см; площадь = ' + Math.round(L_m * 100) + ' × ' + W_cm + ' = ' + areaCm2.toLocaleString('en-US') + ' cm²。',
        { mode: 'mc', trap: 'Единицы (м и см) не приведены к одной при вычислении площади' });
    },
    function () { // T18 [陷阱] 從長方形剪出最大正方形，求餘下部分面積
      var L = H.ri(14, 22), W = H.ri(7, 12);
      var sq = W * W, rem = L * W - sq;
      return H.mkQ(2, 'Из прямоугольного листа бумаги размером ' + L + ' cm, ширина ' + W + ' cm вырезали самый большой квадрат. Чему равна площадь оставшейся части листа в cm²?',
        rem + ' cm²', [sq + ' cm²', (L * W) + ' cm²', ((L - W) * (L - W)) + ' cm²'],
        'Сторона наибольшего квадрата = ширина ' + W + ' cm; оставшаяся площадь = ' + L + ' × ' + W + ' − ' + W + ' × ' + W + ' = (' + L + ' − ' + W + ') × ' + W + ' = ' + rem + ' cm²。',
        { mode: 'fill', trap: 'Вырезание наибольшего квадрата и поиск оставшейся площади' });
    },
    function () { // T19 [高階] 鋪方磚所需塊數（米化厘米再計算！列式應用題）
      var L_m = H.pick([4, 5, 6]), W_m = H.pick([3, 4]), tileCm = H.pick([20, 25, 50]);
      var tiles = ((L_m * 100) / tileCm) * ((W_m * 100) / tileCm);
      return H.mkQ(3, '(Задача с записью решения) Длина прямоугольной кухни равна ' + L_m + ' м, ширина ' + W_m + ' м, пол нужно выложить квадратной плиткой со стороной ' + tileCm + ' см. Сколько всего плиток потребуется?',
        tiles + ' шт.', [(L_m * W_m) + ' шт.', (tiles / 100) + ' шт.', Math.round((L_m * W_m * 100) / tileCm) + ' шт.'],
        'Сначала приведём единицы: длина ' + (L_m * 100) + ' cm вмещает ' + ((L_m * 100) / tileCm) + ' шт., ширина ' + (W_m * 100) + ' cm вмещает ' + ((W_m * 100) / tileCm) + ' шт.; всего нужно ' + ((L_m * 100) / tileCm) + ' × ' + ((W_m * 100) / tileCm) + ' = ' + tiles + ' шт.',
        { mode: 'word', trap: 'Перевод единиц при укладке плитки (1 m² = 10 000 cm²)' });
    },
    function () { // T20 [高階] 靠牆用 24 米籬笆圍最大面積（正方形 vs 長方形思考題）
      var len = H.pick([20, 24, 28, 32]);
      // 獨立四邊圍成最大面積長方形（邊長整數）：正方形 s = len/4
      var s = len / 4, maxA = s * s;
      return H.mkQ(3, '(Задача на смекалку) У садовника есть изгородь длиной ' + len + ' м. Он хочет огородить ею прямоугольную (или квадратную) клумбу со сторонами в целых метрах. Какой наибольшей может быть площадь этой клумбы в м²?',
        maxA + ' м²', [(len * len) + ' м²', ((s + 1) * (s - 1)) + ' м²', ((s + 2) * (s - 2)) + ' м²'],
        'Периметр равен ' + len + ' м, длина + ширина = ' + (len / 2) + ' м; чем ближе два числа друг к другу, тем больше их произведение; при длине = ширине = ' + s + ' м (квадрат) площадь наибольшая: ' + s + ' × ' + s + ' = ' + maxA + ' м²!',
        { mode: 'word', trap: 'При равном периметре наибольшую площадь имеет квадрат' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ru'];
  B.P4 = B.P4 || {};

  // =========================================================================
  // 13. MATH-P4-13-AREA2：分割法與填補法求多邊形面積（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-13-AREA2'] = [
    function () { // T01 L 形面積（分割／填補法，附 SVG）
      var L = H.ri(12, 18), W = H.ri(9, 13), topW = H.ri(5, 8), rightH = H.ri(4, 6);
      var area = L * W - (L - topW) * (W - rightH);
      return H.mkQ(1, 'Посмотрите на Г-образный многоугольник на рисунке (все углы прямые) и найдите его площадь:',
        area + ' cm²', [(L * W) + ' cm²', (topW * W + L * rightH) + ' cm²', (2 * (L + W)) + ' cm²'],
        'Способ дополнения: большой прямоугольник ' + L + ' × ' + W + ' = ' + (L * W) + ' cm², вычитаем вырез справа сверху (' + L + '−' + topW + ') × (' + W + '−' + rightH + ') = ' + ((L - topW) * (W - rightH)) + ' cm², получаем ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.lShape(L, W, topW, rightH, 'cm') });
    },
    function () { // T02 凹字形面積（填補法，附 SVG）
      var L = H.ri(14, 20), W = H.ri(9, 13), nw = H.ri(4, 6), nd = H.ri(3, 5);
      var area = L * W - nw * nd;
      return H.mkQ(1, 'Посмотрите на П-образную фигуру на рисунке (все углы прямые) и найдите её площадь:',
        area + ' cm²', [(L * W) + ' cm²', (L * W + nw * nd) + ' cm²', (2 * (L + W) + 2 * nd) + ' cm²'],
        'Способ дополнения: внешний прямоугольник ' + L + ' × ' + W + ' - вырез ' + nw + ' × ' + nd + ' = ' + (L * W) + ' − ' + (nw * nd) + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.uShape(L, W, nw, nd, 'cm') });
    },
    function () { // T03 回字形相框面積（大長方形減小長方形）
      var L = H.ri(14, 20), W = H.ri(10, 14), inL = H.ri(8, 11), inW = H.ri(5, 7);
      var area = L * W - inL * inW;
      return H.mkQ(1, 'Внешняя длина прямоугольной деревянной фоторамки равна ' + L + ' cm, внешняя ширина — ' + W + ' cm, а в центре вырезан прямоугольник длиной ' + inL + ' cm, ширина ' + inW + ' cm для фотографии. Чему равна площадь деревянной части рамки в cm²?',
        area + ' cm²', [(L * W) + ' cm²', (inL * inW) + ' cm²', (L * W + inL * inW) + ' cm²'],
        'Площадь рамки = ' + L + ' × ' + W + ' − ' + inL + ' × ' + inW + ' = ' + (L * W) + ' − ' + (inL * inW) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T04 T 字形面積（上下兩長方形相加）
      var topL = H.ri(12, 18), topW = H.ri(3, 5), stemW = H.ri(4, 6), stemH = H.ri(6, 10);
      var area = topL * topW + stemW * stemH;
      return H.mkQ(1, 'Т-образный указатель состоит из верхней горизонтальной планки длиной ' + topL + ' cm, высотой ' + topW + ' cm и нижней вертикальной стойки шириной ' + stemW + ' cm, высотой ' + stemH + ' cm, соединённых без наложения. Чему равна общая площадь в cm²?',
        area + ' cm²', [(topL * (topW + stemH)) + ' cm²', (topL * topW) + ' cm²', (area + stemW * topW) + ' cm²'],
        'Способ разбиения: горизонтальная планка ' + (topL * topW) + ' + вертикальная стойка ' + (stemW * stemH) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T05 凸字形面積（兩長方形無重疊拼合）
      var botL = H.ri(12, 18), botH = H.ri(5, 8), topS = H.ri(4, 6);
      var area = botL * botH + topS * topS;
      return H.mkQ(1, 'Площадка с выступом состоит из нижнего прямоугольника длиной ' + botL + ' м, ширина ' + botH + ' м и выступающего сверху квадрата со стороной ' + topS + ' м. Чему равна общая площадь в м²?',
        area + ' m²', [(botL * (botH + topS)) + ' m²', (botL * botH - topS * topS) + ' m²', (area + topS) + ' m²'],
        'Способ разбиения: ' + botL + ' × ' + botH + ' + ' + topS + ' × ' + topS + ' = ' + (botL * botH) + ' + ' + (topS * topS) + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T06 兩個大小不同正方形並排拼合面積
      var s1 = H.ri(7, 12), s2 = H.ri(4, 6), area = s1 * s1 + s2 * s2;
      return H.mkQ(1, 'Два квадрата со сторонами ' + s1 + ' cm и ' + s2 + ' cm приложили вплотную друг к другу (без наложения). Чему равна общая площадь в cm²?',
        area + ' cm²', [((s1 + s2) * (s1 + s2)) + ' cm²', (s1 * s1 - s2 * s2) + ' cm²', ((s1 + s2) * s1) + ' cm²'],
        'Общая площадь = ' + s1 + ' × ' + s1 + ' + ' + s2 + ' × ' + s2 + ' = ' + (s1 * s1) + ' + ' + (s2 * s2) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 三級實心階梯形面積
      var w = H.ri(3, 5), h1 = H.ri(2, 4);
      var area = w * h1 + w * (2 * h1) + w * (3 * h1);
      return H.mkQ(1, 'Вид сбоку трёхступенчатой лестницы: ширина каждой ступеньки равна ' + w + ' cm, а высоты трёх ступенек последовательно равны ' + h1 + ' cm, ' + (2 * h1) + ' cm и ' + (3 * h1) + ' cm. Чему равна её общая площадь в cm²?',
        area + ' cm²', [(3 * w * 3 * h1) + ' cm²', (w * 3 * h1) + ' cm²', (area + w * h1) + ' cm²'],
        'Разрезаем вертикально на три прямоугольника и складываем: ' + (w * h1) + ' + ' + (w * 2 * h1) + ' + ' + (w * 3 * h1) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 大正方形四個角各剪去一個小正方形
      var big = H.ri(12, 18), cut = H.ri(2, 4);
      var area = big * big - 4 * cut * cut;
      return H.mkQ(1, 'От угла квадратного листа бумаги со стороной ' + big + ' cm с четырёх углов вырезали по одному маленькому квадрату со стороной ' + cut + ' cm. Чему равна площадь оставшегося креста в cm²?',
        area + ' cm²', [(big * big - cut * cut) + ' cm²', (big * big) + ' cm²', ((big - 2 * cut) * (big - 2 * cut)) + ' cm²'],
        'Способ дополнения: ' + big + ' × ' + big + ' − 4 × (' + cut + ' × ' + cut + ') = ' + (big * big) + ' − ' + (4 * cut * cut) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 長方形草地中央有正方形魚池（求草地面積）
      var L = H.ri(15, 22), W = H.ri(10, 14), pool = H.ri(4, 6);
      var area = L * W - pool * pool;
      return H.mkQ(1, 'Длиной ' + L + ' м, ширина ' + W + ' м — прямоугольный парк, посередине которого построен квадратный пруд со стороной ' + pool + ' м, а остальная часть покрыта газоном. Чему равна площадь газона в м²?',
        area + ' m²', [(L * W) + ' m²', (L * W + pool * pool) + ' m²', (area + pool) + ' m²'],
        'Площадь газона = ' + L + ' × ' + W + ' − ' + pool + ' × ' + pool + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T10 H 字形面積（填補上下兩缺口）
      var L = H.ri(12, 16), W = H.ri(10, 14), nw = H.ri(4, 6), nd = H.ri(3, 4);
      var area = L * W - 2 * nw * nd;
      return H.mkQ(1, 'Внешняя длина симметричной Н-образной вывески равна ' + L + ' cm, высотой ' + W + ' cm; сверху и снизу посередине есть прямоугольный вырез шириной ' + nw + ' cm и глубиной ' + nd + ' cm. Чему равна площадь вывески в cm²?',
        area + ' cm²', [(L * W - nw * nd) + ' cm²', (L * W) + ' cm²', (area - nw) + ' cm²'],
        'Способ дополнения: ' + L + ' × ' + W + ' − 2 × (' + nw + ' × ' + nd + ') = ' + (L * W) + ' − ' + (2 * nw * nd) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 分割法與填補法概念比較
      return H.mkQ(1, 'Если вычислить площадь одного и того же Г-образного многоугольника способом разбиения и способом дополнения, какой способ даст больший результат?',
        'Оба способа дают абсолютно одинаковую площадь', ['Способ разбиения даёт большую площадь', 'Способ дополнения даёт большую площадь', 'Зависит от размера фигуры'],
        'Независимо от того, разбиваем ли мы фигуру на части и складываем или дополняем и вычитаем, мы измеряем один и тот же многоугольник, поэтому итоговая площадь всегда будет одинаковой!', { mode: 'mc' });
    },
    function () { // T12 五個相同正方形拼成十字形
      var s = H.ri(4, 9), area = 5 * s * s;
      return H.mkQ(1, 'Симметричный знак в форме креста составлен без наложения из 5 квадратов со стороной ' + s + ' cm каждый. Чему равна его общая площадь в cm²?',
        area + ' cm²', [(4 * s * s) + ' cm²', (9 * s * s) + ' cm²', (12 * s) + ' cm²'],
        'Общая площадь = 5 × (' + s + ' × ' + s + ') = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 十字形小路貫穿草地（重疊中心正方形只減 1 次！）
      var L = H.ri(16, 24), W = H.ri(10, 14), rw = H.ri(2, 3);
      var grass = (L - rw) * (W - rw);
      var wrong = L * W - L * rw - W * rw;
      return H.mkQ(2, 'Длиной ' + L + ' м, ширина ' + W + ' м — прямоугольный луг, посередине которого проложены одна горизонтальная и одна вертикальная дорожки шириной ' + rw + ' м, образующие крест. Чему равна общая площадь оставшегося луга в м²? (Осторожно: не вычтите пересечение дважды!)',
        grass + ' m²', [wrong + ' m²', (L * W - L * rw) + ' m²', (L * W - rw * rw) + ' m²'],
        'Если сдвинуть дорожки к краям, луг сложится в прямоугольник длиной (' + L + '−' + rw + ') м и шириной (' + W + '−' + rw + ') м: ' + (L - rw) + ' × ' + (W - rw) + ' = ' + grass + ' m² (если просто вычесть обе дорожки, место их пересечения вычтется лишний раз!).',
        { mode: 'fill', trap: 'Пересечение крестообразных дорожек нельзя вычитать дважды' });
    },
    function () { // T14 [陷阱] 均勻邊框外包（相框外圍闊 d，外長要加 2d！）
      var inL = H.ri(10, 16), inW = H.ri(6, 10), d = H.ri(2, 3);
      var outL = inL + 2 * d, outW = inW + 2 * d;
      var border = outL * outW - inL * inW;
      return H.mkQ(2, 'Длиной ' + inL + ' м, ширина ' + inW + ' м — прямоугольная клумба, вокруг которой снаружи проложена гравийная дорожка постоянной ширины ' + d + ' м. Чему равна площадь этой гравийной дорожки в м²?',
        border + ' m²', [((inL + d) * (inW + d) - inL * inW) + ' m²', (outL * outW) + ' m²', (2 * (inL + inW) * d) + ' m²'],
        'Снаружи слева, справа, сверху и снизу прибавляется по ' + d + ' м: внешняя длина = ' + inL + '+2×' + d + ' = ' + outL + ' м, внешняя ширина = ' + inW + '+2×' + d + ' = ' + outW + ' м; гравийная дорожка = ' + outL + '×' + outW + ' − ' + inL + '×' + inW + ' = ' + border + ' m² (ни в коем случае не прибавляйте только 1 раз ' + d + '!)。',
        { mode: 'fill', trap: 'К длине и ширине внешней дорожки нужно прибавлять удвоенную ширину' });
    },
    function () { // T15 [陷阱] 兩張長方形紙重疊（求總覆蓋面積，只減 1 次重疊）
      var L1 = H.ri(10, 14), W1 = H.ri(6, 8), L2 = H.ri(8, 12), W2 = H.ri(5, 7), ov = H.ri(12, 20);
      var cov = L1 * W1 + L2 * W2 - ov;
      return H.mkQ(2, 'Два прямоугольных листа картона площадью ' + (L1 * W1) + ' cm² и ' + (L2 * W2) + ' cm² положили на стол с частичным наложением; площадь наложения равна ' + ov + ' cm². Какую общую площадь стола они закрывают (в cm²)?',
        cov + ' cm²', [(L1 * W1 + L2 * W2) + ' cm²', (L1 * W1 + L2 * W2 - 2 * ov) + ' cm²', (L1 * W1 + L2 * W2 + ov) + ' cm²'],
        'Закрытая площадь = сумма площадей двух листов - площадь наложения = ' + (L1 * W1) + ' + ' + (L2 * W2) + ' − ' + ov + ' = ' + cov + ' cm²。',
        { mode: 'fill', trap: 'Для закрытой площади наложение вычитается только 1 раз' });
    },
    function () { // T16 [陷阱] 兩張卡紙重疊問「非重疊部分總面積」（要減 2 次！）
      var a1 = H.ri(50, 80), a2 = H.ri(40, 70), ov = H.ri(10, 20);
      var nonOv = a1 + a2 - 2 * ov;
      return H.mkQ(2, 'Продолжение задачи о наложении: площади листов картона А и Б равны соответственно ' + a1 + ' cm² и ' + a2 + ' cm², а площадь области наложения равна ' + ov + ' cm². Чему равна общая площадь «неналожившихся» однослойных частей обоих листов в cm²?',
        nonOv + ' cm²', [(a1 + a2 - ov) + ' cm²', (a1 + a2) + ' cm²', (a1 - ov) + ' cm²'],
        'Один слой А = ' + a1 + '−' + ov + ', один слой Б = ' + a2 + '−' + ov + ', всего = ' + a1 + ' + ' + a2 + ' − 2 × ' + ov + ' = ' + nonOv + ' cm² (для однослойной части без наложения нужно вычесть 2 раза!).',
        { mode: 'fill', trap: 'Для площади однослойной части без наложения нужно вычитать наложение 2 раза' });
    },
    function () { // T17 [陷阱] L 形已知總面積反推未知邊長
      var L = H.ri(14, 18), W = H.ri(10, 12), topW = H.ri(5, 7), rightH = H.ri(4, 6);
      var area = topW * W + (L - topW) * rightH;
      return H.mkQ(2, 'Г-образная комната состоит из левого прямоугольника (ширина ' + topW + ' м, высота ' + W + ' м) и правого выступа (длина ' + (L - topW) + ' м, высота y м). Известно, что общая площадь всей комнаты равна ' + area + ' м². Найдите высоту правой части y:',
        rightH + ' м', [(W - rightH) + ' м', (rightH + 2) + ' м', Math.round(area / L) + ' м'],
        'Площадь слева = ' + topW + ' × ' + W + ' = ' + (topW * W) + ' m²; площадь справа = ' + area + ' − ' + (topW * W) + ' = ' + (area - topW * W) + ' m²；y = ' + (area - topW * W) + ' ÷ ' + (L - topW) + ' = ' + rightH + ' м.',
        { mode: 'fill', trap: 'Нахождение неизвестной стороны по площади составной фигуры' });
    },
    function () { // T18 [陷阱] 牆壁開窗油漆面積（減去門與窗！）
      var wallL = H.ri(6, 9), wallH = H.ri(3, 4), doorA = 2, winA = 3;
      var paintA = wallL * wallH - doorA - winA;
      return H.mkQ(2, 'Длина прямоугольной стены равна ' + wallL + ' м, высота ' + wallH + ' м. На стене есть дверь площадью ' + doorA + ' m² и окно площадью ' + winA + ' m² (дверь и окно красить не нужно). Какую площадь стены нужно покрасить (в м²)?',
        paintA + ' m²', [(wallL * wallH) + ' m²', (wallL * wallH - doorA) + ' m²', (wallL * wallH + doorA + winA) + ' m²'],
        'Площадь покраски = ' + wallL + ' × ' + wallH + ' − ' + doorA + ' − ' + winA + ' = ' + paintA + ' m²。',
        { mode: 'fill', trap: 'Из площади под покраску нужно вычесть дверь и окно' });
    },
    function () { // T19 [高階] L 形同時求面積與周界並比較費用（列式應用題）
      var L = 16, W = 12, topW = 6, rightH = 5;
      var area = L * W - (L - topW) * (W - rightH); // 192 - 70 = 122
      var rate = H.pick([20, 25, 30]), cost = area * rate;
      return H.mkQ(3, '(Задача с записью решения) На рисунке показан план Г-образного общественного зала (единицы измерения — метры). Весь зал нужно покрыть противоскользящим покрытием; стоимость 1 м² — ' + rate + ' долл. Сколько всего долл. нужно заплатить?',
        cost + ' руб.', [(L * W * rate) + ' руб.', (2 * (L + W) * rate) + ' руб.', ((area + 10) * rate) + ' руб.'],
        'Площадь зала = 16 × 12 - (16 - 6) × (12 - 5) = 192 - 70 = 122 м²; общая стоимость = 122 × ' + rate + ' = ' + cost + ' руб.',
        { mode: 'word', svg: H.SVG4.lShape(L, W, topW, rightH, 'm'), trap: 'Сначала находим площадь способом дополнения, затем умножаем на цену за единицу' });
    },
    function () { // T20 [高階] 雙重回字形／田字形四格花圃（橫直各兩條路）
      var L = 22, W = 16, rw = 2;
      // 兩條直路、一條橫路：(22 - 2*2) * (16 - 2) = 18 * 14 = 252
      var ans = (L - 2 * rw) * (W - rw);
      return H.mkQ(3, '(Задача с записью решения) На прямоугольном участке длиной 22 м и шириной 16 м проложили «2 вертикальные дороги» и «1 горизонтальную дорогу» шириной по 2 м каждая (разделив участок на 6 маленьких прямоугольников). Чему равна общая площадь оставшегося участка в м²?',
        ans + ' м²', [((L - rw) * (W - rw)) + ' м²', (L * W - 2 * rw * W - rw * L) + ' м²', (L * W) + ' м²'],
        'Способ сдвига и объединения: из длины вычитаем 2 вертикальные дороги: 22 - 2 × 2 = 18 м; из ширины вычитаем 1 горизонтальную дорогу: 16 - 2 = 14 м; оставшийся участок = 18 × 14 = ' + ans + ' м²!',
        { mode: 'word', trap: 'Способ сдвига и объединения нескольких продольных и поперечных дорог' });
    }
  ];

  // =========================================================================
  // 14. MATH-P4-14-COMPASS8：八個主要方向（20 種題型，附動態 3×3 地圖 SVG！）
  // =========================================================================
  var DIR_MAP = [
    { key: 'N', name: 'север', opp: 'юг' },
    { key: 'NE', name: 'северо-восток', opp: 'юго-запад' },
    { key: 'E', name: 'восток', opp: 'запад' },
    { key: 'SE', name: 'юго-восток', opp: 'северо-запад' },
    { key: 'S', name: 'юг', opp: 'север' },
    { key: 'SW', name: 'юго-запад', opp: 'северо-восток' },
    { key: 'W', name: 'запад', opp: 'восток' },
    { key: 'NW', name: 'северо-запад', opp: 'юго-восток' }
  ];
  function genGridMap() {
    var ps = H.pickN(['Школа', 'Библиотека', 'Спортзал', 'Парк', 'Станция метро', 'Торговый центр', 'Бассейн', 'Почта', 'Беседка'], 9);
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
      return H.mkQ(1, 'Посмотрите на карту района на рисунке: приняв « ' + place + ' » стоит от « ' + m.items.C + ' » — в каком направлении?',
        d.name, [d.opp, 'север', 'восток'],
        'если центр — ' + m.items.C + ' за центр и глядя в сторону ' + place + ', находится на ' + d.name + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 讀九宮格地圖：由中心出發找指定方向的建築物（SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      var others = DIR_MAP.filter(function (x) { return x.key !== d.key; });
      var bads = H.pickN(others, 3).map(function (x) { return m.items[x.key]; });
      return H.mkQ(1, 'Посмотрите на рисунок: какое место находится от « ' + m.items.C + ' » — какое место обозначено как 【 ' + d.name + ' 】?',
        m.items[d.key], bads,
        'Начиная со дня ' + m.items.C + ' в сторону ' + d.name + ', там как раз ' + m.items[d.key] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 四偶方向命名規範（先東西、後南北）
      return H.mkQ(1, 'Как в китайском языке называется направление ровно посередине между «востоком» и «югом»?',
        'юго-восток', ['Юго-восток (南東)', 'юго-запад', 'северо-восток'],
        'В китайском языке для четырёх промежуточных сторон света сначала указывают «восток/запад», а затем «север/юг»: северо-восток (東北), юго-восток (東南), северо-запад (西北), юго-запад (西南) — в отличие от английского (NE, SE, NW, SW).', { mode: 'mc' });
    },
    function () { // T04 找出與指定四偶方向相反的方向
      var d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      return H.mkQ(1, 'Какое направление прямо противоположно направлению « ' + d.name + ' » — какое направление ему прямо противоположно?',
        d.opp, [d.name, 'север', 'запад'],
        'Восток противоположен западу, а юг — северу, поэтому направлению ' + d.name + ' противоположно направление ' + d.opp + '。', { mode: 'mc' });
    },
    function () { // T05 指南針順時針順序（北→東北→東→…）
      var idx = H.ri(0, 7), next = DIR_MAP[(idx + 1) % 8];
      return H.mkQ(1, 'Среди восьми основных направлений, от « ' + DIR_MAP[idx].name + ' » какое соседнее направление идёт следующим по часовой стрелке?',
        next.name, [DIR_MAP[(idx + 7) % 8].name, DIR_MAP[(idx + 2) % 8].name, DIR_MAP[(idx + 4) % 8].name],
        'По часовой стрелке: С → СВ → В → ЮВ → Ю → ЮЗ → З → СЗ, следующее — ' + next.name + '。', { mode: 'mc' });
    },
    function () { // T06 地圖上正北／正南／正東／正西讀圖（SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[0], DIR_MAP[2], DIR_MAP[4], DIR_MAP[6]]);
      return H.mkQ(1, 'Посмотри на рисунок. Чтобы от объекта « ' + m.items.C + ' » отправиться к « ' + m.items[d.key] + ' », в каком направлении нужно идти?',
        d.name, [d.opp, 'северо-восток', 'юго-запад'],
        'Начиная со дня ' + m.items.C + ' в сторону ' + d.name + ' Идти прямо ' + m.items[d.key] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T07 日出與日落方向
      var isRise = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Утром солнце встаёт на востоке. Если ' + H.pick(H.NAMES) + ' Утром он стоит спиной к солнцу. В какую сторону он смотрит лицом?',
        isRise ? 'запад' : 'запад', ['восток', 'юг', 'север'],
        'Солнце на востоке, значит, стоя спиной к востоку, он смотрит прямо в противоположную сторону — на запад.', { mode: 'mc' });
    },
    function () { // T08 面向某方時，左邊／右邊是哪一方
      var pack = H.pick([
        ['север', 'Справа', 'восток', 'запад', 'юг', 'северо-восток'],
        ['север', 'Слева', 'запад', 'восток', 'юг', 'северо-запад'],
        ['восток', 'Справа', 'юг', 'север', 'запад', 'юго-восток'],
        ['юг', 'Справа', 'запад', 'восток', 'север', 'юго-запад']
      ]);
      return H.mkQ(1, 'Если ты стоишь лицом на « ' + pack[0] + ' », то 【 ' + pack[1] + ' 】 — это какое направление?',
        pack[2], [pack[3], pack[4], pack[5]],
        'Представь поворот по схеме «север сверху, юг снизу, запад слева, восток справа»: если стоять лицом на ' + pack[0] + ', то ' + pack[1] + ' — это ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T09 介乎「西」和「北」之間的方向
      return H.mkQ(1, 'Какое направление находится ровно посередине между «западом» и «севером»?',
        'северо-запад', ['Западо-север', 'северо-восток', 'юго-запад'],
        'Направление между западом и севером называется северо-западом.', { mode: 'mc' });
    },
    function () { // T10 兩格同行方向讀圖（如 NW 在 SW 的正北方，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Посмотрите на рисунок: « ' + m.items.NW + ' » стоит от « ' + m.items.SW + ' » — в каком направлении?',
        'север', ['юг', 'северо-запад', 'юго-запад'],
        m.items.NW + ' и ' + m.items.SW + ' находятся в одном столбце, ' + m.items.NW + ' — прямо сверху, значит, на севере!',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T11 兩格同排方向讀圖（如 NE 在 NW 的東方，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Посмотрите на рисунок: « ' + m.items.NE + ' » стоит от « ' + m.items.NW + ' » — в каком направлении?',
        'восток', ['запад', 'северо-восток', 'северо-запад'],
        m.items.NE + ' и ' + m.items.NW + ' находятся в одном ряду, ' + m.items.NE + ' — прямо справа, значит, на востоке.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T12 四個對角方位直讀（NW 與 SE 的相對方位，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Посмотри на рисунок. Чтобы от объекта « ' + m.items.NW + ' » пройти по диагонали к « ' + m.items.SE + ' », в каком направлении нужно идти?',
        'юго-восток', ['северо-запад', 'северо-восток', 'юго-запад'],
        'Движение по диагонали из левого верхнего угла (северо-запад) в правый нижний угол (юго-восток) — это юго-восточное направление.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 觀測中心不在九宮格中央！（「A 在 B 的哪一方」，SVG）
      var m = genGridMap();
      // 問 m.items.N 在 m.items.W 的東北方！
      return H.mkQ(2, 'Посмотрите на рисунок: « ' + m.items.N + ' » стоит от « ' + m.items.W + ' »? В каком направлении? (Внимание: точка отсчёта — « ' + m.items.W + '"!)',
        'северо-восток', ['северо-запад', 'север', 'юго-запад'],
        'Поставим точку наблюдения в « ' + m.items.W + ' » и посмотрим в правый верхний угол — там видно « ' + m.items.N + ' », значит, это северо-восток (не ошибись, приняв ' + m.items.C + ' за центр!).',
        { mode: 'mc', svg: m.svg, trap: 'Нецентральная точка отсчёта (центр — место, от которого определяют направление)' });
    },
    function () { // T14 [陷阱] 「在」字主客倒置（甲在乙的 X 方 → 乙在甲的哪一方）
      var pl = H.pickTwo(H.PLACES), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      return H.mkQ(2, pl[0] + ' Между днями: ' + pl[1] + ' на « ' + d.name + ' ». Тогда ' + pl[1] + ' Между днями: ' + pl[0] + ' — в каком направлении?',
        d.opp, [d.name, 'север', 'восток'],
        'Правило обратных направлений: при смене точки отсчёта направление меняется на прямо противоположное; ' + d.name + ' имеет противоположное направление — ' + d.opp + '。',
        { mode: 'mc', trap: 'Забыто обратное направление при смене точки отсчёта' });
    },
    function () { // T15 [陷阱] 反向提問：「哪個地方在 A 的西南方？」（即以 A 為中心找西南，SVG）
      var m = genGridMap();
      // m.items.S 在 m.items.E 的西南方！
      return H.mkQ(2, 'Посмотри на рисунок: какое место от « ' + m.items.E + ' » находится в направлении 【юго-запад】?',
        m.items.S, [m.items.SW, m.items.SE, m.items.NE],
        'Если взять за центр « ' + m.items.E + ' » и посмотреть в левый нижний угол (на юго-запад), там находится « ' + m.items.S + ' » (а не левый нижний угол всего рисунка ' + m.items.SW + '!)。',
        { mode: 'mc', svg: m.svg, trap: 'Угол всего рисунка ошибочно принят за юго-запад от точки' });
    },
    function () { // T16 [陷阱] 連續兩步路線描述（由 A 經 B 到 C，SVG）
      var m = genGridMap();
      return H.mkQ(2, 'Посмотри на рисунок: Саша выходит из « ' + m.items.SW + ' » и сначала идёт к « ' + m.items.C + ' », а затем к « ' + m.items.N + ' ». В каких направлениях он шёл на этих двух участках пути по порядку?',
        'Сначала на северо-восток, затем на север', ['Сначала на юго-запад, затем на север', 'Сначала на восток, затем на север', 'Сначала на северо-восток, затем на юг'],
        'Начиная со дня ' + m.items.SW + ' По диагонали вверх и вправо к ' + m.items.C + ' — это северо-восток, а затем вверх к ' + m.items.N + ' — это север.',
        { mode: 'mc', svg: m.svg, trap: 'Комбинация направлений на многоэтапном маршруте' });
    },
    function () { // T17 [陷阱] 指南針非標準擺放（方向標「北」指向左方！）
      return H.mkQ(2, 'На необычной карте стрелка компаса показывает, что «север» направлен 【влево】 на листе. Какая сторона света тогда находится 【сверху】 на листе?',
        'восток', ['запад', 'юг', 'север'],
        'Поверни лист так, чтобы север оказался сверху, или посчитай по часовой стрелке «север → восток → юг → запад»: север слева → восток обязательно сверху → юг справа → запад снизу!',
        { mode: 'mc', trap: 'Определение по часовой стрелке на карте, где север не сверху' });
    },
    function () { // T18 [陷阱] 影子方向與太陽方向相反
      return H.mkQ(2, 'Вечером солнце на западе уже садится. В какую сторону будет указывать тень от флагштока на школьном дворе?',
        'восток', ['запад', 'север', 'юг'],
        'Солнечный свет падает с запада, значит, тень от предмета обязательно падает в противоположную сторону — на восток!',
        { mode: 'mc', trap: 'Направление тени противоположно источнику света' });
    },
    function () { // T19 [高階] 根據線索推理三地點相對方位（文字推理題）
      var pl = H.pickN(H.PLACES, 3);
      return H.mkQ(3, '(Задача на логику) Известно: ' + pl[0] + ' Между днями: ' + pl[1] + ' — в 100 м строго к северу, ' + pl[2] + ' Между днями: ' + pl[1] + ' — в 100 м строго к востоку. Вопрос: ' + pl[2] + ' Между днями: ' + pl[0] + ' — в каком направлении?',
        'юго-восток', ['северо-восток', 'северо-запад', 'юго-запад'],
        'Нарисуем схему: ' + pl[1] + ' — в левом нижнем прямом углу, ' + pl[0] + ' — сверху (на севере), ' + pl[2] + ' — справа (на востоке). Если от ' + pl[0] + ' и глядя на ' + pl[2] + ' — это правый нижний угол, то есть юго-восток!',
        { mode: 'mc', trap: 'Определение направления по прямоугольному треугольнику из трёх точек' });
    },
    function () { // T20 [高階] 折返路線＋九宮格終點定位（SVG）
      var m = genGridMap();
      return H.mkQ(3, '(Текстовая задача) Посмотри на рисунок: Саша выходит из « ' + m.items.SE + ' », сначала идёт на 1 клетку на север, затем на 1 клетку на северо-запад и в конце на 1 клетку на юг. Куда он в итоге приходит?',
        m.items.C, [m.items.N, m.items.W, m.items.E],
        'Проследим по клеткам: ' + m.items.SE + ' → (на север) ' + m.items.E + ' → (на северо-запад) ' + m.items.N + ' → (на юг) ' + m.items.C + '!',
        { mode: 'mc', svg: m.svg, trap: 'Определение положения после трёх последовательных шагов' });
    }
  ];

  // =========================================================================
  // 15. MATH-P4-15-RHOMBUS：菱形的特性與四邊形家族包含關係（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-15-RHOMBUS'] = [
    function () { // T01 菱形核心定義（四邊相等）附 SVG
      return H.mkQ(1, 'Посмотри на ромб на рисунке. Каким свойством ромб обладает «обязательно»?',
        'Все четыре стороны равны по длине, а две пары противоположных сторон параллельны',
        ['Все четыре угла обязательно прямые', 'Параллельна только одна пара противоположных сторон', 'Длины всех четырёх сторон попарно различны'],
        'У ромба все четыре стороны равны, две пары противоположных сторон параллельны, противоположные углы равны; но углы не обязательно прямые (только у квадрата все стороны равны и все четыре угла прямые).',
        { mode: 'mc', svg: H.SVG4.quadFig('rhombus', '') });
    },
    function () { // T02 菱形周界計算（附 SVG）
      var s = H.ri(6, 17), p = 4 * s;
      return H.mkQ(1, 'Посмотри на рисунок: длина одной из сторон ромба равна ' + s + ' cm. Чему равен его периметр (в cm)?',
        p + ' cm', [(s * 2) + ' cm', (s * s) + ' cm', (s + 4) + ' cm'],
        'У ромба все четыре стороны равны по длине, периметр = ' + s + ' × 4 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.quadFig('rhombus', s + ' cm') });
    },
    function () { // T03 已知菱形周界反推邊長
      var s = H.ri(7, 19), p = 4 * s;
      return H.mkQ(1, 'Периметр воздушного змея в форме ромба равен ' + p + ' см. Чему равна длина каждой его стороны в см?',
        s + ' см', [(p / 2) + ' см', (p - 4) + ' см', (s + 2) + ' см'],
        'У ромба все четыре стороны равны, длина стороны = ' + p + ' ÷ 4 = ' + s + ' см.', { mode: 'fill' });
    },
    function () { // T04 辨認圖形名稱（平行四邊形 / 菱形 / 梯形，SVG）
      var pack = H.pick([
        ['rhombus', 'Ромб', 'Трапеция', 'Прямоугольник', 'Квадрат'],
        ['trap', 'Трапеция', 'Параллелограмм', 'Ромб', 'Квадрат'],
        ['para', 'Параллелограмм', 'Трапеция', 'Квадрат', 'Прямоугольник']
      ]);
      return H.mkQ(1, 'Рассмотри геометрические свойства фигуры на рисунке. Какой это четырёхугольник скорее всего?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Судя по числу пар параллельных сторон и равенству всех четырёх сторон, на рисунке изображён ' + pack[1] + '。',
        { mode: 'mc', svg: H.SVG4.quadFig(pack[0], '') });
    },
    function () { // T05 正方形與菱形的共同點與不同點
      return H.mkQ(1, 'Что «общего» у квадрата и обычного ромба?',
        'Все четыре стороны равны и есть две пары параллельных противоположных сторон',
        ['Все четыре угла обязательно прямые', 'У обоих только 1 ось симметрии', 'У обоих только одна пара параллельных сторон'],
        'У обоих все четыре стороны равны и две пары противоположных сторон параллельны; отличие в том, что у квадрата все углы обязательно прямые, а у обычного ромба два тупых и два острых угла.', { mode: 'mc' });
    },
    function () { // T06 香港集合包含定義：正方形屬菱形！
      return H.mkQ(1, 'Согласно классификации четырёхугольников в начальной школе Гонконга, какое из следующих утверждений «верно»?',
        'Все квадраты являются ромбами',
        ['Квадраты не являются ромбами', 'Все ромбы являются квадратами', 'Все параллелограммы являются ромбами'],
        'Ромб определяется как «четырёхугольник, у которого все четыре стороны равны». У квадрата все четыре стороны равны, поэтому все квадраты — это особые ромбы!', { mode: 'mc' });
    },
    function () { // T07 香港集合包含定義：菱形屬平行四邊形！
      return H.mkQ(1, 'Согласно определению в программе начальной школы Гонконга, к какому из следующих семейств четырёхугольников относится ромб?',
        'Параллелограмм', ['Прямоугольник', 'Трапеция', 'Квадрат'],
        'Ромб обладает свойством «две пары параллельных противоположных сторон», поэтому все ромбы относятся к параллелограммам!', { mode: 'mc' });
    },
    function () { // T08 梯形與平行四邊形的區別
      return H.mkQ(1, 'Почему параллелограмм «не относится» к трапециям?',
        'Потому что у трапеции параллельна только одна пара противоположных сторон, а у параллелограмма — две пары',
        ['Потому что у параллелограмма нет прямых углов', 'Потому что у трапеции все четыре стороны не равны', 'Потому что у параллелограмма противоположные стороны не равны'],
        'В программе начальной школы Гонконга используется строгое определение: у трапеции «только» одна пара параллельных сторон; у параллелограмма две пары параллельных сторон, поэтому эти множества не включают друг друга.', { mode: 'mc' });
    },
    function () { // T09 菱形的對角特徵
      return H.mkQ(1, 'Какие виды углов входят в четыре внутренних угла ромба, у которого ни один угол не является прямым?',
        'Два острых угла и два тупых угла (причём противоположные углы равны)',
        ['Три острых угла и один тупой угол', 'Два прямых угла и два острых угла', 'Все четыре угла тупые'],
        'У обычного ромба противоположные углы равны, а соседние углы дополняют друг друга до 180°, поэтому он обязательно содержит пару равных острых и пару равных тупых углов.', { mode: 'mc' });
    },
    function () { // T10 鷂形（箏形）與菱形的區別
      return H.mkQ(1, 'У дельтоида («воздушного змея») две пары равных «соседних сторон». В чём его главное отличие от ромба?',
        'У ромба все четыре стороны равны и противоположные стороны параллельны, а у обычного дельтоида не все стороны равны и противоположные стороны не параллельны',
        ['У дельтоида две пары параллельных противоположных сторон', 'У ромба нет равных сторон', 'Дельтоид обязательно является прямоугольником'],
        'У дельтоида равны только две пары соседних сторон, и обычно нет параллельных противоположных сторон; у ромба же все четыре стороны равны и две пары противоположных сторон параллельны.', { mode: 'mc', svg: H.SVG4.quadFig('kite', '') });
    },
    function () { // T11 菱形對角線垂直特性
      return H.mkQ(1, 'Если провести две диагонали ромба, каким особым свойством они обладают при пересечении?',
        'Взаимно перпендикулярны и делят друг друга пополам', ['Их длины обязательно полностью равны', 'Они параллельны и не пересекаются', 'Они никогда не пересекаются в центре'],
        'Диагонали ромба обязательно «взаимно перпендикулярны (90°)» и делят друг друга пополам (но по длине обычно не равны — они равны только у квадрата).', { mode: 'mc' });
    },
    function () { // T12 選棒砌四邊形（4 支相同長飲管）
      return H.mkQ(1, 'Какие два вида четырёхугольников можно сложить, соединив концами 4 соломинки абсолютно одинаковой длины?',
        'Квадрат или ромб', ['Прямоугольник или трапецию', 'Обычный параллелограмм или трапецию', 'Трапецию или дельтоид'],
        'Если все четыре стороны равны, обязательно получится ромб; если сделать все четыре угла прямыми, получится квадрат!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 同時滿足「長方形」和「菱形」條件的圖形（溫氏圖交集！）
      return H.mkQ(2, 'Если четырёхугольник одновременно является и «прямоугольником», и «ромбом», какая это фигура?',
        'Квадрат', ['Обычный параллелограмм', 'Трапеция', 'Дельтоид'],
        'Прямоугольник (все четыре угла прямые) ∩ ромб (все четыре стороны равны) = квадрат! Это частая задача с диаграммами Венна в школах Гонконга.',
        { mode: 'mc', trap: 'Пересечение прямоугольника и ромба — это квадрат' });
    },
    function () { // T14 [陷阱] 多項分類（全對才給分）：以下哪些必屬平行四邊形？
      return H.mkQ(2, 'Среди пяти фигур: «квадрат, прямоугольник, ромб, трапеция, дельтоид» — какие из них «обязательно являются» параллелограммами? (Балл ставится только за полностью верный ответ)',
        'Квадрат, прямоугольник, ромб',
        ['Только квадрат и прямоугольник', 'Квадрат, прямоугольник, ромб, трапеция', 'Прямоугольник, ромб, дельтоид'],
        'У квадрата, прямоугольника и ромба есть «две пары параллельных противоположных сторон», поэтому все они являются параллелограммами; у трапеции только одна пара, а у дельтоида их обычно нет.',
        { mode: 'mc', trap: 'Множество четырёхугольников включает несколько видов фигур' });
    },
    function () { // T15 [陷阱] 「四條邊相等的四邊形一定是正方形」辨偽
      return H.mkQ(2, 'Определи, верно ли следующее утверждение: «Четырёхугольник, у которого все четыре стороны равны по длине, обязательно является квадратом.»',
        'Неверно, это может быть обычный ромб (без прямых углов)',
        ['Верно, только у квадрата все четыре стороны равны', 'Неверно, это обязательно трапеция', 'Верно, при равных сторонах все четыре угла обязательно прямые'],
        'Равенство четырёх сторон гарантирует только то, что это «ромб»; для того чтобы фигура обязательно была квадратом, нужны ещё и «четыре прямых угла»!',
        { mode: 'mc', trap: 'Пропущено условие прямых углов при определении квадрата' });
    },
    function () { // T16 [陷阱] 活動正方形框架推斜後變成甚麼圖形？
      return H.mkQ(2, 'Если слегка наклонить подвижную рамку в форме «квадрата», собранную из соломинок (внутренние углы перестают быть 90°), в какой четырёхугольник она превратится?',
        'Ромб', ['Прямоугольник', 'Трапеция', 'Дельтоид'],
        'После наклона длины всех четырёх сторон остаются равными и две пары противоположных сторон параллельны, но прямых углов больше нет, поэтому получается «ромб» (обрати внимание: при наклоне прямоугольника получается обычный параллелограмм!).',
        { mode: 'mc', trap: 'При наклоне квадрат превращается в ромб (не в прямоугольник)' });
    },
    function () { // T17 [陷阱] 兩個完全相同的等邊三角形拼成的四邊形
      return H.mkQ(2, 'Если сложить два одинаковых «равносторонних треугольника» вдоль одной стороны, какой большой четырёхугольник обязательно получится?',
        'Ромб', ['Квадрат', 'Трапеция', 'Прямоугольник'],
        'Все 4 внешние стороны равны стороне равностороннего треугольника (четыре стороны равны), а внутренние углы равны 60° и 120°, значит, это обязательно ромб!',
        { mode: 'mc', trap: 'Два равносторонних треугольника образуют ромб' });
    },
    function () { // T18 [陷阱] 釘板上只有「一個」直角的四邊形能否是長方形或平行四邊形？
      return H.mkQ(2, 'Если у параллелограмма «один угол прямой», то какими будут остальные три угла?',
        'Остальные три угла также обязательно будут прямыми (получится прямоугольник или квадрат)',
        ['Будет только один прямой угол и три тупых угла', 'Будут два прямых угла и два острых угла', 'Невозможно определить'],
        'У параллелограмма противоположные углы равны, а сумма соседних углов равна 180°. Если хотя бы один угол равен 90°, то все остальные три угла обязательно равны 90°!',
        { mode: 'mc', trap: 'Параллелограмм с углом 90° всегда имеет все прямые углы' });
    },
    function () { // T19 [高階] 用鐵線由菱形改圍長方形求闊（列式應用題）
      var s = H.ri(9, 15), p = 4 * s, L = s + H.ri(3, 6), W = p / 2 - L;
      return H.mkQ(3, '(Текстовая задача) Проволоку, из которой сложили квадрат со стороной ' + s + ' cm в форме ромба распрямили и согнули в прямоугольник длиной ' + L + ' cm. Чему равна ширина этого прямоугольника в cm?',
        W + ' cm', [(p - L) + ' cm', (p - 2 * L) + ' cm', s + ' cm'],
        'Общая длина проволоки = периметр ромба = ' + s + ' × 4 = ' + p + ' cm; ширина прямоугольника = ' + p + ' ÷ 2 − ' + L + ' = ' + W + ' cm。',
        { mode: 'word', trap: 'Равенство сторон ромба, перевод в периметр и нахождение ширины прямоугольника' });
    },
    function () { // T20 [高階] 四邊形特徵猜謎（結合對稱軸與包含關係）
      return H.mkQ(3, '(Повышенная сложность) Угадайте четырёхугольник: ① у него две пары параллельных противоположных сторон; ② все четыре стороны равны по длине; ③ у него ровно 2 оси симметрии. Что это за четырёхугольник?',
        'Ромб (не являющийся квадратом)', ['Квадрат', 'Прямоугольник', 'Трапеция'],
        'У квадрата 4 оси симметрии — не подходит под условие ③; у прямоугольника стороны не равны — не подходит под условие ②; только обычный ромб удовлетворяет всем трём условиям!',
        { mode: 'mc', trap: 'Исключение квадрата по количеству осей симметрии' });
    }
  ];

  // =========================================================================
  // 16. MATH-P4-16-DISSECT：圖形的分割與拼砌（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-16-DISSECT'] = [
    function () { // T01 沿正方形一條對角線剪一刀
      return H.mkQ(1, 'Если разрезать квадратный лист бумаги по одной из диагоналей, какие две фигуры получатся?',
        'Два равнобедренных прямоугольных треугольника', ['Два равносторонних треугольника', 'Два прямоугольника', 'Два параллелограмма'],
        'У квадрата соседние стороны равны и образуют прямой угол, поэтому при разрезании по диагонали обязательно получатся два равных равнобедренных прямоугольных треугольника.', { mode: 'mc' });
    },
    function () { // T02 沿長方形一條對角線剪一刀
      return H.mkQ(1, 'Если разрезать прямоугольный лист бумаги (длина не равна ширине) по диагонали одним разрезом, какие две фигуры получатся?',
        'Два одинаковых прямоугольных треугольника', ['Два равнобедренных прямоугольных треугольника', 'Два равносторонних треугольника', 'Две трапеции'],
        'У прямоугольника углы прямые, но длина и ширина не равны, поэтому при разрезании по диагонали получатся два равных неравнобедренных прямоугольных треугольника.', { mode: 'mc' });
    },
    function () { // T03 兩個相同直角三角形最多可拼出哪種圖形
      return H.mkQ(1, 'Какую из следующих фигур 【невозможно】 сложить из двух одинаковых «равнобедренных прямоугольных треугольников»?',
        'Трапеция', ['Квадрат', 'Большой равнобедренный прямоугольный треугольник', 'Параллелограмм'],
        'Если сложить гипотенузами, получится квадрат; если сложить катетами — большой равнобедренный прямоугольный треугольник или параллелограмм. Но из двух таких треугольников невозможно сложить трапецию, у которой параллельна только одна пара сторон.', { mode: 'mc' });
    },
    function () { // T04 平行四邊形剪一刀（垂直於底）拼成長方形
      return H.mkQ(1, 'Если разрезать параллелограмм по «высоте» одним прямым разрезом, получатся треугольник и какая ещё фигура?',
        'Прямоугольная трапеция', ['Квадрат', 'Ромб', 'Равносторонний треугольник'],
        'При разрезании по высоте (не проходящей через противоположную вершину) слева отрезается прямоугольный треугольник, а справа остаётся прямоугольная трапеция (если разрез проходит точно через вершину, получатся два прямоугольных треугольника).', { mode: 'mc' });
    },
    function () { // T05 正方形沿中線對摺剪開
      return H.mkQ(1, 'Если разрезать квадратный лист бумаги по линии, соединяющей середины противоположных сторон, какие две фигуры получатся?',
        'Два одинаковых прямоугольника', ['Два квадрата', 'Два треугольника', 'Два ромба'],
        'Ширина уменьшится вдвое, а длина не изменится — обязательно получатся два одинаковых прямоугольника, у которых длина в 2 раза больше ширины.', { mode: 'mc' });
    },
    function () { // T06 兩個完全相同的梯形必可拼成甚麼？
      return H.mkQ(1, 'Если сложить две одинаковые «трапеции», перевернув одну из них, какой четырёхугольник обязательно получится?',
        'Параллелограмм', ['Квадрат', 'Ромб', 'Пятиугольник'],
        'Если сложить две равные трапеции, перевернув одну из них, обязательно получится параллелограмм (а из прямоугольных трапеций может получиться прямоугольник).', { mode: 'mc' });
    },
    function () { // T07 正六邊形由中心分割成多少個等邊三角形
      return H.mkQ(1, 'Если разделить «правильный шестиугольник», проведя отрезки из центра ко всем 6 вершинам, сколько одинаковых равносторонних треугольников получится?',
        '6 чисел', ['3 раза', '4 числа', '8 углов'],
        'Правильный шестиугольник делится из центра на 6 равных равносторонних треугольников (каждый центральный угол 360° ÷ 6 = 60°).', { mode: 'mc' });
    },
    function () { // T08 一個正方形最少分成幾個小正方形？
      return H.mkQ(1, 'На какое наименьшее число «одинаковых по размеру» маленьких квадратов можно разрезать большой квадрат?',
        '4 числа', ['2 монеты', '3 раза', '6 чисел'],
        '2 × 2 = 4 одинаковых маленьких квадрата (из 2 или 3 квадратов невозможно составить квадрат!).', { mode: 'mc' });
    },
    function () { // T09 兩個相同直角梯形拼成長方形
      return H.mkQ(1, 'Если сложить две одинаковые «прямоугольные трапеции», приложив друг к другу их наклонные боковые стороны (одна перевёрнута), какая фигура обязательно получится?',
        'Прямоугольник (или квадрат)', ['Ромб', 'Треугольник', 'Пятиугольник'],
        'У прямоугольной трапеции уже есть два прямых угла, а при соединении наклонных сторон все четыре угла станут прямыми — обязательно получится прямоугольник (в частном случае квадрат).', { mode: 'mc' });
    },
    function () { // T10 菱形沿兩條對角線剪開
      return H.mkQ(1, 'Если разрезать ромб по «обеим диагоналям», сколько и каких треугольников получится?',
        '4 одинаковых прямоугольных треугольника', ['4 равносторонних треугольника', '2 равнобедренных треугольника', '4 тупоугольных треугольника'],
        'Диагонали ромба взаимно перпендикулярны и точкой пересечения делятся пополам, поэтому при разрезании обязательно получатся 4 равных прямоугольных треугольника!', { mode: 'mc' });
    },
    function () { // T11 三角形剪一刀平行於底邊
      return H.mkQ(1, 'Если разрезать треугольник одним прямым разрезом параллельно основанию, получатся маленький треугольник и какая ещё фигура?',
        'Трапеция', ['Параллелограмм', 'Прямоугольник', 'Ромб'],
        'Линия разреза параллельна основанию, поэтому у нижнего четырёхугольника параллельна только одна пара противоположных сторон — значит, это трапеция!', { mode: 'mc' });
    },
    function () { // T12 七巧板組成（基本認知）
      return H.mkQ(1, 'Какие плоские фигуры входят в традиционный китайский набор «танграм»?',
        '5 равнобедренных прямоугольных треугольников, 1 квадрат и 1 параллелограмм',
        ['4 треугольника, 2 квадрата и 1 трапеция', '5 равносторонних треугольников, 1 прямоугольник и 1 ромб', '6 треугольников и 1 квадрат'],
        'В танграме всего 7 деталей: 2 больших, 1 средний и 2 маленьких равнобедренных прямоугольных треугольника + 1 квадрат + 1 параллелограмм.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 三角形剪去一個角，餘下可能是甚麼多邊形？
      return H.mkQ(2, 'Если у треугольного листа бумаги отрезать «один угол» по прямой линии, какое наибольшее число сторон может иметь оставшаяся часть (какой это многоугольник)?',
        'Четырёхугольник (4 стороны)', ['Треугольник (3 стороны)', 'Пятиугольник (5 сторон)', 'Шестиугольник (6 сторон)'],
        'Отрезание одного угла превращает 1 исходную вершину в 2 новые, поэтому 3 стороны превращаются в 4 (четырёхугольник); если же разрез проходит через противоположную вершину, останется треугольник.',
        { mode: 'mc', trap: 'Отрезали один угол, а сторон стало больше' });
    },
    function () { // T14 [陷阱] 長方形剪去一個角，餘下可能是幾邊形？（3／4／5 邊！）
      return H.mkQ(2, 'Если у прямоугольного листа бумаги одним прямым разрезом отрезать один из углов, сколько сторон максимум может быть у оставшейся части?',
        'Пятиугольник', ['Треугольник', 'Четырёхугольник', 'Шестиугольник'],
        'Если отрезать угол через две соседние стороны, из 4 углов убирается 1 и добавляются 2: 4 − 1 + 2 = 5 углов (пятиугольник)! В зависимости от линии разреза может получиться треугольник, четырёхугольник или пятиугольник.',
        { mode: 'mc', trap: 'После одного разреза прямоугольника максимум получается пятиугольник' });
    },
    function () { // T15 [陷阱] 最少用多少個相同的等邊三角形可拼成一個梯形？
      return H.mkQ(2, 'Какое наименьшее число одинаковых «равносторонних треугольников» нужно, чтобы без наложений сложить 【трапецию】?',
        '3 раза', ['2 монеты', '4 числа', '6 чисел'],
        'Из 2 равносторонних треугольников получается «ромб» (две пары параллельных сторон); нужно не менее 3 (чередуя вершиной вверх, вниз и вверх), чтобы получить равнобедренную трапецию с одной парой параллельных сторон!',
        { mode: 'mc', trap: 'Из 2 получается ромб, а не трапеция; нужно 3' });
    },
    function () { // T16 [陷阱] 兩個相同長方形拼成正方形的長闊條件
      var w = H.ri(4, 9);
      return H.mkQ(2, 'Чтобы сложить квадрат из двух одинаковых прямоугольников, если ширина каждого прямоугольника равна ' + w + ' cm, то какой должна быть длина каждого прямоугольника (в cm)?',
        (2 * w) + ' cm', [w + ' cm', (4 * w) + ' cm', (w + 2) + ' cm'],
        'Две ширины рядом образуют сторону нового квадрата (2 × ' + w + ' = ' + (2 * w) + ' cm), поэтому исходная длина должна быть ровно в 2 раза больше ширины!',
        { mode: 'fill', trap: 'Чтобы из двух прямоугольников сложить квадрат, длина должна быть равна 2 × ширина' });
    },
    function () { // T17 [陷阱] 連續剪出最大正方形（輾轉分割！）
      var L = 18, W = 12; // 剪 12x12 -> 餘 12x6 -> 再剪 2 個 6x6！共 3 個正方形
      return H.mkQ(2, 'Есть прямоугольный лист бумаги длиной 18 cm и шириной 12 cm. Каждый раз от оставшегося листа отрезают «наибольший возможный квадрат», пока весь лист не будет использован. Сколько всего квадратов получится?',
        '3 раза', ['2 монеты', '4 числа', '6 чисел'],
        '1-й раз отрезаем 1 квадрат 12×12 (остаётся 12×6); 2-й и 3-й раз прямоугольник 12×6 точно делится на 2 квадрата 6×6. Итого 1 + 2 = 3 квадрата!',
        { mode: 'fill', trap: 'Пошаговое отслеживание вырезания наибольших квадратов' });
    },
    function () { // T18 [陷阱] 任何四邊形沿一條對角線剪開必得兩個甚麼？
      return H.mkQ(2, 'Если разрезать трапецию «произвольной формы» по одной диагонали одним разрезом, какие две фигуры обязательно получатся?',
        'Два треугольника (обычно с разными площадями)', ['Два одинаковых треугольника', 'Один треугольник и один параллелограмм', 'Две маленькие трапеции'],
        'Основания трапеции не равны по длине, поэтому два треугольника, полученные разрезом по диагонали, имеют одинаковую высоту, но разные основания — значит, их площади не равны!',
        { mode: 'mc', trap: 'Ошибочное мнение, что диагональ трапеции делит её на два равных треугольника' });
    },
    function () { // T19 [高階] 用 4 個相同直角三角形拼大正方形（趙爽弦圖留空小正方形）
      var a = 8, b = 6; // 大正方形外邊由？改用經典：4 個長 10 闊 4 長方形圍成回字大正方形！
      var L = H.ri(9, 13), W = H.ri(3, 5);
      var bigS = L + W, holeS = L - W, holeA = holeS * holeS;
      return H.mkQ(3, '(Задача на смекалку) Из 4 одинаковых прямоугольников (каждый длиной ' + L + ' cm, ширина ' + W + ' cm), сложенных «вертушкой» друг за другом, образован большой квадрат со стороной (' + L + ' + ' + W + ') cm, а в центре остался пустой маленький квадрат. Чему равна площадь этого маленького квадрата в cm²?',
        holeA + ' cm²', [(W * W) + ' cm²', (L * L) + ' cm²', (bigS * bigS - 4 * L * W + 10) + ' cm²'],
        'Сторона пустого маленького квадрата в центре = длина − ширина = ' + L + ' − ' + W + ' = ' + holeS + ' cm, площадь = ' + holeS + ' × ' + holeS + ' = ' + holeA + ' cm² (также можно проверить с помощью ' + bigS + '² − 4×' + L + '×' + W + ' ).',
        { mode: 'word', trap: 'Сторона пустого квадрата в центре «вертушки» равна разности длины и ширины' });
    },
    function () { // T20 [高階] 拼出全部不重複長方形並求最小周界（面積 24 cm²）
      return H.mkQ(3, '(Задача на смекалку) Из 12 маленьких квадратов со стороной 1 cm сложили целый большой прямоугольник (использовав все квадраты). При каком способе укладки «периметр будет наименьшим»? Чему равен этот наименьший периметр в cm?',
        '3 cm × 4 cm, периметр 14 cm', ['2 cm × 6 cm, периметр 16 cm', '1 cm × 12 cm, периметр 26 cm', '3 cm × 4 cm, периметр 12 cm'],
        '12 = 1×12 (периметр 26) = 2×6 (периметр 16) = 3×4 (периметр 14); чем ближе форма к квадрату, тем меньше периметр!',
        { mode: 'mc', trap: 'При равной площади периметр тем меньше, чем ближе длина и ширина друг к другу' });
    }
  ];

  // =========================================================================
  // 17. MATH-P4-17-SYMMETRY：對稱圖形與對稱軸數量（20 種題型，附純輪廓 SVG！）
  // =========================================================================
  B.P4['MATH-P4-17-SYMMETRY'] = [
    function () { // T01 正方形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Посмотрите на квадрат на рисунке. Сколько всего у него осей симметрии?',
        '4 стороны', ['2 стороны', '1 сторона', '8 осей'],
        'У квадрата есть горизонтальная, вертикальная и две диагональные оси — всего 4 оси симметрии.',
        { mode: 'mc', svg: H.SVG4.symShape('square') });
    },
    function () { // T02 長方形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Посмотрите на прямоугольник на рисунке (длина не равна ширине). Сколько всего у него осей симметрии?',
        '2 стороны', ['4 стороны', '1 сторона', '0 шт.'],
        'У прямоугольника есть только 2 оси симметрии — горизонтальная и вертикальная средние линии (при сгибании по диагонали стороны не совпадают!).',
        { mode: 'mc', svg: H.SVG4.symShape('rect') });
    },
    function () { // T03 等邊三角形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Посмотрите на равносторонний треугольник на рисунке. Сколько всего у него осей симметрии?',
        '3 стороны', ['1 сторона', '2 стороны', '6 осей'],
        'Все три высоты равностороннего треугольника являются осями симметрии — всего 3.',
        { mode: 'mc', svg: H.SVG4.symShape('equiTri') });
    },
    function () { // T04 一般等腰三角形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Посмотрите на обычный равнобедренный треугольник (не равносторонний) на рисунке. Сколько всего у него осей симметрии?',
        '1 сторона', ['2 стороны', '3 стороны', '0 шт.'],
        'Осью симметрии является только 1 прямая, проходящая из вершины перпендикулярно к середине основания.',
        { mode: 'mc', svg: H.SVG4.symShape('isoTri') });
    },
    function () { // T05 菱形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Посмотрите на обычный ромб (не квадрат) на рисунке. Сколько всего у него осей симметрии?',
        '2 стороны', ['4 стороны', '1 сторона', '0 шт.'],
        '2 диагонали ромба и есть его 2 оси симметрии.',
        { mode: 'mc', svg: H.SVG4.symShape('rhombus') });
    },
    function () { // T06 正五邊形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Посмотрите на правильный пятиугольник на рисунке. Сколько всего у него осей симметрии?',
        '5 осей', ['1 сторона', '2 стороны', '10 осей'],
        'У правильного n-угольника всегда n осей симметрии, поэтому у правильного пятиугольника их 5.',
        { mode: 'mc', svg: H.SVG4.symShape('regPent') });
    },
    function () { // T07 正六邊形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Посмотрите на правильный шестиугольник на рисунке. Сколько всего у него осей симметрии?',
        '6 осей', ['3 стороны', '2 стороны', '12 осей'],
        'У правильного шестиугольника 3 оси соединяют противоположные вершины и 3 оси соединяют середины противоположных сторон: 3 + 3 = 6 осей симметрии.',
        { mode: 'mc', svg: H.SVG4.symShape('regHex') });
    },
    function () { // T08 圓形的對稱軸數量
      return H.mkQ(1, 'Сколько всего осей симметрии у круга?',
        'Бесконечно много', ['1 сторона', '2 стороны', '4 стороны'],
        'Любая прямая, проходящая через центр круга (прямая, содержащая диаметр), является осью симметрии круга, поэтому их бесконечно много!', { mode: 'mc' });
    },
    function () { // T09 大寫英文字母軸對稱判別
      var good = H.pick(['A', 'M', 'T', 'U', 'V', 'W', 'Y']);
      return H.mkQ(1, 'Какая из следующих заглавных латинских букв является «осесимметричной фигурой»? (по стандартному печатному шрифту)',
        good, ['F', 'N', 'Z'],
        'Буква ' + good + ' при сгибании по вертикальной средней линии полностью совпадает; у F, N и Z нет осей симметрии (у N и Z есть только поворотная симметрия).', { mode: 'mc' });
    },
    function () { // T10 漢字軸對稱判別
      var good = H.pick(['中', '田', '木', '王', 'дн.', '大', 'Вс']);
      return H.mkQ(1, 'Какой из следующих китайских иероглифов (в симметричном печатном начертании) является осесимметричной фигурой?',
        good, ['水', '心', '少'],
        '"' + good + ' » при сгибании по вертикальной средней линии левая и правая части полностью совпадают — это осесимметричный иероглиф.', { mode: 'mc' });
    },
    function () { // T11 半圓形的對稱軸數量
      return H.mkQ(1, 'Сколько всего осей симметрии у «полукруга»?',
        '1 сторона', ['2 стороны', '0 шт.', 'Бесконечно много'],
        'Только 1 средняя линия, перпендикулярная диаметру в его середине, является осью симметрии полукруга (не путайте с кругом, где их бесконечно много!).', { mode: 'mc' });
    },
    function () { // T12 等腰梯形的對稱軸數量
      return H.mkQ(1, 'Сколько всего осей симметрии у «равнобедренной трапеции»?',
        '1 сторона', ['2 стороны', '0 шт.', '4 стороны'],
        'У равнобедренной трапеции есть только 1 вертикальная ось симметрии, соединяющая середины верхнего и нижнего оснований.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 一般平行四邊形不是軸對稱圖形！（頭號香港必考大伏！附 SVG）
      return H.mkQ(2, 'Посмотрите на обычный параллелограмм на рисунке (стороны не все равны, прямых углов нет). Сколько всего у него осей симметрии? (Очень частая ловушка!)',
        '0 осей (он не является осесимметричной фигурой)', ['2 стороны', '1 сторона', '4 стороны'],
        'Обычный параллелограмм нельзя согнуть ни по какой прямой так, чтобы половины совпали! У него 0 осей симметрии (не путайте с поворотной симметрией или прямоугольником!).',
        { mode: 'mc', svg: H.SVG4.symShape('para'), trap: 'Ошибочное мнение, что у параллелограмма 2 оси симметрии' });
    },
    function () { // T14 [陷阱] 長方形的對角線是不是對稱軸？
      return H.mkQ(2, 'Саша сказал: «Диагональ прямоугольника делит его на два одинаковых треугольника, значит, диагональ тоже является осью симметрии прямоугольника». Верно ли его утверждение?',
        'Неверно, при сгибании по диагонали два треугольника не совпадут полностью',
        ['Верно, так как площади обеих частей равны', 'Верно, у прямоугольника всего 4 оси симметрии', 'Неверно, у прямоугольника только 1 ось симметрии'],
        'Равенство площадей не означает совпадения при сгибании! При сгибании прямоугольника по диагонали его вершины не совпадут, поэтому диагональ «не является» осью симметрии (у квадрата — является).',
        { mode: 'mc', trap: 'Ошибочное принятие диагонали прямоугольника за ось симметрии' });
    },
    function () { // T15 [陷阱] 哪些字母同時有「2 條」對稱軸（橫＋直）？
      var good = H.pick(['H', 'I', 'O', 'X']);
      return H.mkQ(2, 'Какая из следующих заглавных печатных латинских букв имеет одновременно и горизонтальную, и вертикальную (2) оси симметрии?',
        good, ['A', 'E', 'S'],
        'Буква ' + good + ' при сгибании пополам как по вертикали, так и по горизонтали стороны полностью совпадают (2 оси симметрии); у букв A и E только по 1 оси, а у S — 0!',
        { mode: 'mc', trap: 'Буквы S/N/Z легко ошибочно принять за осесимметричные' });
    },
    function () { // T16 [陷阱] 鏡子／對摺剪紙還原圖形
      return H.mkQ(2, 'Квадратный лист бумаги сложили пополам 1 раз, вырезали на линии сгиба полукруг, а затем полностью развернули лист. Какой формы отверстие получится посередине?',
        'Круг', ['Полукруг', 'Квадрат', 'Треугольник'],
        'После разворачивания сложенного 1 раз листа два полукруга симметрично соединяются вдоль линии сгиба, образуя целый круг!',
        { mode: 'mc', trap: 'Вырезание по сгибу и симметрия при разворачивании' });
    },
    function () { // T17 [陷阱] 四邊形依對稱軸數目由多至少排序（全對才給分）
      return H.mkQ(2, 'Расположите фигуры «обычный параллелограмм, квадрат, равнобедренная трапеция, прямоугольник» по количеству осей симметрии от большего к меньшему (балл ставится только за полностью верный порядок):',
        'Квадрат > Прямоугольник > Равнобедренная трапеция > Обычный параллелограмм',
        ['Квадрат > Прямоугольник > Обычный параллелограмм > Равнобедренная трапеция',
         'Квадрат > Равнобедренная трапеция > Прямоугольник > Обычный параллелограмм',
         'Прямоугольник > Квадрат > Равнобедренная трапеция > Обычный параллелограмм'],
        'Количество осей симметрии: квадрат (4) > прямоугольник (2) > равнобедренная трапеция (1) > обычный параллелограмм (0).',
        { mode: 'mc', trap: 'Сортировка четырёхугольников по числу осей симметрии (у параллелограмма 0)' });
    },
    function () { // T18 [陷阱] 軸對稱性質：對應點到對稱軸距離相等
      var d = H.ri(3, 9);
      return H.mkQ(2, 'В осесимметричной фигуре точки A и B симметричны друг другу. Если расстояние от точки A до оси симметрии равно ' + d + ' cm, чему равно расстояние между точками A и B в cm?',
        (2 * d) + ' cm', [d + ' cm', (d / 2) + ' cm', (d + 2) + ' cm'],
        'Две симметричные точки лежат по разные стороны от оси симметрии на равном расстоянии от неё, поэтому длина AB = ' + d + ' + ' + d + ' = ' + (2 * d) + ' cm!',
        { mode: 'fill', trap: 'Расстояние между симметричными точками в 2 раза больше расстояния до оси' });
    },
    function () { // T19 [高階] 對摺兩次剪洞（展開有幾個洞？）
      return H.mkQ(3, '(Задача на смекалку) Квадратный лист бумаги сначала сложили пополам слева направо, затем сверху вниз (всего 2 сгиба), а потом отрезали маленький треугольник у угла «без сгибов». Что получится, когда лист полностью развернут?',
        'Все четыре внешних угла окажутся срезанными на маленький треугольник (получится восьмиугольник)',
        ['Посередине появится ромбовидное отверстие', 'Треугольник будет отрезан только у двух углов', 'Посередине появятся четыре маленьких отверстия'],
        'Угол без сгибов соответствует четырём внешним углам развёрнутого квадрата, поэтому срезаются сразу все четыре угла; а ромбовидное отверстие посередине получилось бы, если бы отрезали угол на пересечении двух линий сгиба (в центре)!',
        { mode: 'mc', trap: 'Двойной сгиб: срез внешнего угла и центрального угла' });
    },
    function () { // T20 [高階] 軸對稱圖形周界推算（只給一半邊長，列式應用題）
      var top = H.ri(6, 10), side = H.ri(8, 12), bot = H.ri(10, 14);
      // 沿垂直對稱軸畫出左半邊（不含對稱軸線本身）：上橫 top/2、左斜 side、下橫 bot/2 -> 完整周界 = top + bot + 2*side
      var halfPerimEdge = top + side + bot; // 左半邊外圍三段（假設 top, bot 是半邊長）
      var fullP = 2 * halfPerimEdge;
      return H.mkQ(3, '(Текстовая задача) Осесимметричный шестиугольник разделён вертикальной осью симметрии на две равные половины — левую и правую. Известно, что три внешние стороны левой половины (не считая самой оси симметрии) имеют длины ' + top + ' cm, ' + side + ' cm и ' + bot + ' cm. Чему равен периметр всей целой симметричной фигуры в cm?',
        fullP + ' cm', [halfPerimEdge + ' cm', (fullP + 2 * side) + ' cm', (halfPerimEdge + side) + ' cm'],
        'Левая и правая половины полностью симметричны, поэтому длина внешней границы справа равна длине слева: (' + top + ' + ' + side + ' + ' + bot + ') × 2 = ' + halfPerimEdge + ' × 2 = ' + fullP + ' cm。',
        { mode: 'word', trap: 'Сама ось симметрии проходит внутри и не входит в периметр' });
    }
  ];

  // =========================================================================
  // 18. MATH-P4-18-BAR2：棒形圖（二）：一格代表 10/50/100 與四捨五入（20 種題型）
  // =========================================================================
  function genBigBar(step) {
    var cats = H.pickN(['Книга сказок', 'Комиксы', 'Научные книги', 'Энциклопедии', 'Книги по истории'], 4);
    var mults = H.shuffle([2, 3, 4, 5]);
    var vals = mults.map(function (m) { return m * step; });
    var yMax = step * 6;
    return { cats: cats, vals: vals, yMax: yMax, step: step, svg: H.SVG4.barBig(cats, vals, yMax, step, 'Количество книг') };
  }

  B.P4['MATH-P4-18-BAR2'] = [
    function () { // T01 讀取一格代表 10 的棒形圖數值（SVG）
      var b = genBigBar(10), idx = H.ri(0, 3);
      return H.mkQ(1, 'По столбчатой диаграмме на рисунке, сколько книг в разделе « ' + b.cats[idx] + ' » имеется в библиотеке?',
        b.vals[idx] + ' кн.', [(b.vals[idx] / 10) + ' кн.', (b.vals[idx] + 10) + ' кн.', (b.vals[idx] - 10) + ' кн.'],
        'Одно деление вертикальной оси обозначает 10 книг, ' + b.cats[idx] + ' занимает ' + (b.vals[idx] / 10) + ' кл. = ' + b.vals[idx] + ' кн.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T02 讀取一格代表 50 的棒形圖數值（SVG）
      var b = genBigBar(50), idx = H.ri(0, 3);
      return H.mkQ(1, 'По столбчатой диаграмме на рисунке (1 деление вертикальной оси = 50 книг), сколько книг в разделе « ' + b.cats[idx] + ' »?',
        b.vals[idx] + ' кн.', [(b.vals[idx] / 50) + ' кн.', (b.vals[idx] + 50) + ' кн.', (b.vals[idx] / 5) + ' кн.'],
        b.cats[idx] + ' На вертикальной оси это соответствует отметке ' + b.vals[idx] + ' кн.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T03 讀取一格代表 100 的棒形圖數值（SVG）
      var b = genBigBar(100), idx = H.ri(0, 3);
      return H.mkQ(1, 'По столбчатой диаграмме на рисунке, сколько книг в разделе « ' + b.cats[idx] + ' »?',
        b.vals[idx] + ' кн.', [(b.vals[idx] / 100) + ' кн.', (b.vals[idx] / 10) + ' кн.', (b.vals[idx] + 100) + ' кн.'],
        '1 деление вертикальной оси обозначает 100 книг, поэтому получается ' + b.vals[idx] + ' кн.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T04 判斷縱軸每 1 格代表多少（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      return H.mkQ(1, 'Посмотрите на столбчатую диаграмму на рисунке: сколько книг обозначает «1 большое деление» вертикальной оси?',
        step + ' кн.', [(step * 2) + ' кн.', (step / 2) + ' кн.', (step * 5) + ' кн.'],
        'Отметка от 0 до первой линии сетки на вертикальной оси равна ' + step + ', значит, каждое деление обозначает ' + step + ' кн.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T05 找出最多與最少之差（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      var mx = Math.max.apply(null, b.vals), mn = Math.min.apply(null, b.vals), diff = mx - mn;
      return H.mkQ(1, 'По диаграмме на рисунке, на сколько книг отличается количество книг в самом большом и самом маленьком разделах?',
        diff + ' кн.', [(mx + mn) + ' кн.', mx + ' кн.', (diff / step) + ' кн.'],
        'Максимум ' + mx + ' книг - минимум ' + mn + ' книг = ' + diff + ' кн.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T06 計算四種圖書總數（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      var sum = b.vals.reduce(function (a, c) { return a + c; }, 0);
      return H.mkQ(1, 'По диаграмме на рисунке, сколько всего книг этих четырёх видов вместе?',
        sum + ' кн.', [(sum - b.vals[0]) + ' кн.', (sum + step) + ' кн.', (sum / step) + ' кн.'],
        'Всего = ' + b.vals.join(' + ') + ' = ' + sum + ' кн.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T07 四捨五入至十位（為一格代表 10 作歸納）
      var n = H.pick([124, 136, 247, 353, 468, 572]);
      var ans = Math.round(n / 10) * 10;
      return H.mkQ(1, 'Перед построением столбчатой диаграммы с масштабом «1 деление = 10» округлите число « ' + n + ' » до десятков. Какой результат получится?',
        String(ans), [String(ans + 10), String(ans - 10), String(Math.round(n / 100) * 100)],
        'Округляем до десятков по цифре единиц: ' + n + ' ≈ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 四捨五入至百位（為一格代表 100 作歸納）
      var n = H.pick([348, 352, 629, 764, 845, 951]);
      var ans = Math.round(n / 100) * 100;
      return H.mkQ(1, 'Перед построением столбчатой диаграммы с масштабом «1 деление = 100» округлите число « ' + n + ' » до сотен. Какой результат получится?',
        String(ans), [String(ans === Math.floor(n / 100) * 100 ? ans + 100 : ans - 100), String(Math.round(n / 10) * 10), String(ans + 200)],
        'Смотрим на цифру десятков (если 5 и больше — прибавляем 1, если меньше 5 — отбрасываем): ' + n + ' ≈ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 某數據佔多少格（一格代表 50 或 100）
      var step = H.pick([50, 100]), grids = H.ri(4, 9), val = step * grids;
      return H.mkQ(1, 'На столбчатой диаграмме, где «1 деление соответствует ' + step + ' чел.», чтобы изобразить ' + val + ' чел., высотой в сколько клеток нужно нарисовать столбик?',
        grids + ' кл.', [(grids * 2) + ' кл.', (grids + 1) + ' кл.', (val / 10) + ' кл.'],
        val + ' ÷ ' + step + ' = ' + grids + ' кл.', { mode: 'fill' });
    },
    function () { // T10 兩指定類別合共（SVG）
      var b = genBigBar(50);
      var sum = b.vals[0] + b.vals[2];
      return H.mkQ(1, 'По рисунку, сколько всего книг « ' + b.cats[0] + ' » и « ' + b.cats[2] + ' » вместе?',
        sum + ' кн.', [Math.abs(b.vals[0] - b.vals[2]) + ' кн.', (sum + 50) + ' кн.', (b.vals[1] + b.vals[3]) + ' кн.'],
        b.vals[0] + ' + ' + b.vals[2] + ' = ' + sum + ' кн.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T11 選擇合適的縱軸單位（一格代表 10 / 50 / 100）
      return H.mkQ(1, 'Если четыре значения равны 280, 420, 590 и 710, а на вертикальной оси столбчатой диаграммы всего 8 делений в высоту, какой масштаб выбрать лучше всего?',
        '1 деление = 100', ['1 деление = 10', '1 деление = 20', '1 деление = 50'],
        'Наибольшее значение — 710, поэтому 8 делений должны вмещать хотя бы 800: 8 × 100 = 800 (при масштабе 1 деление = 50 максимум будет только 400, этого не хватит!).', { mode: 'mc' });
    },
    function () { // T12 棒形圖倍數比較（甲是乙的幾倍，SVG）
      var cats = ['понедельник', 'вторник', 'среда', 'четверг'];
      var vals = [100, 300, 200, 400];
      return H.mkQ(1, 'По столбчатой диаграмме посещаемости на рисунке, во сколько раз число посетителей в четверг больше, чем в понедельник?',
        'В 4 раза', ['В 3 раза', 'В 2 раза', 'В 300 раз'],
        'В четверг 400 чел. ÷ в понедельник 100 чел. = в 4 раза.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 500, 100, 'Количество человек') });
    },
    function () { // T13 [陷阱] 半格讀數（一格代表 50 → 半格 ＝ 25；一格代表 100 → 半格 ＝ 50！SVG）
      var cats = ['яблоко', 'апельсин', 'Груша', 'Виноград'];
      var vals = [150, 250, 200, 350];
      var idx = H.pick([0, 1, 3]);
      return H.mkQ(2, 'По рисунку (1 большое деление вертикальной оси = 100 шт.) столбик для « ' + cats[idx] + ' » заканчивается ровно посередине между двумя линиями (полделения). Сколько штук это обозначает?',
        vals[idx] + ' шт.', [(vals[idx] - 45) + ' шт.', (vals[idx] + 50) + ' шт.', (vals[idx] - 50) + ' шт.'],
        '1 деление обозначает 100 шт., поэтому «полделения» обозначает 50 шт. (а не 5 шт.!), ' + cats[idx] + ' » — это ' + vals[idx] + ' шт.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 400, 100, 'Количество (шт.)'), trap: 'Ошибочное чтение половины крупного деления как 5 или 0.5' });
    },
    function () { // T14 [陷阱] 湊整至最接近的五十（一格代表 50 之四捨五入！）
      var pack = H.pick([
        [178, '200', '150', '180', '100'],
        [223, '200', '250', '220', '300'],
        [336, '350', '300', '340', '400'],
        [462, '450', '500', '460', '400']
      ]);
      return H.mkQ(2, 'При построении столбчатой диаграммы с масштабом «1 деление = 50» округлите число « ' + pack[0] + ' » до ближайшего числа, кратного 50. Какое значение нужно изобразить?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Сравним расстояние от ' + pack[0] + ' до двух соседних чисел, кратных 50: ближайшее — это ' + pack[1] + '。',
        { mode: 'mc', trap: 'Округление до кратного 50 (не до десятков/сотен)' });
    },
    function () { // T15 [陷阱] 四捨五入「連續進位」陷阱（如 296 取十位 ＝ 300！）
      var n = H.pick([296, 398, 495, 597]);
      var ans = Math.round(n / 10) * 10;
      return H.mkQ(2, 'Округлите число « ' + n + ' » до десятков. Какой результат получится? (Осторожно с переносом в следующий разряд!)',
        String(ans), [String(ans - 10), String(ans - 100), String(ans + 10)],
        'Цифра единиц не меньше 5, добавляем 1 к десяткам; в десятках 9 + 1 = 10, поэтому переносим 1 в сотни и получаем ' + ans + '!',
        { mode: 'fill', trap: 'Округление с цифрой 9 и последовательным переносом разряда' });
    },
    function () { // T16 [陷阱] 橫向棒形圖／縱軸數值問「佔總數幾分之幾（約至最簡）」（SVG）
      var cats = ['Микроавтобус', 'Автобус', 'Метро', 'Пешком'];
      var vals = [50, 150, 200, 100]; // 總數 = 500
      return H.mkQ(2, 'На рисунке показана столбчатая диаграмма транспорта, на котором ученики едут в школу. Какую часть от всех опрошенных составляют ученики, которые едут на метро? (Сократите дробь до несократимой.)',
        '2/5', ['1/2', '3/10', '2/3'],
        'Всего опрошено = 50 + 150 + 200 + 100 = 500 чел.; на метро — 200 чел., что составляет 200/500 = 2/5.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 250, 50, 'Количество человек'), trap: 'После чтения диаграммы забыли сначала найти общее количество, а потом сократить дробь' });
    },
    function () { // T17 [陷阱] 已知四項總數與圖中三項，反推漏畫的第四項（SVG）
      var cats = ['Класс A', 'Класс B', 'Класс C'];
      var v = [H.pick([100, 150]), H.pick([200, 250]), H.pick([150, 200])];
      var dVal = H.pick([100, 150, 200]);
      var tot = v[0] + v[1] + v[2] + dVal;
      return H.mkQ(2, 'На рисунке показаны суммы пожертвований, собранные классами 4A, 4B и 4C. Известно, что все четыре четвёртых класса A, B, C и D вместе собрали ' + tot + ' руб. Сколько рублей собрал не показанный на диаграмме класс D?',
        dVal + ' руб.', [(tot - v[0] - v[1]) + ' руб.', (dVal + 50) + ' руб.', (v[0] + v[1] + v[2]) + ' руб.'],
        'Классы A, B и C вместе = ' + v.join(' + ') + ' = ' + (v[0] + v[1] + v[2]) + ' руб.; класс D = ' + tot + ' − ' + (v[0] + v[1] + v[2]) + ' = ' + dVal + ' руб.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, v, 300, 50, 'Сумма (руб.)'), trap: 'Нахождение значения пропущенного столбца' });
    },
    function () { // T18 [陷阱] 問「少於某數的項目合共多少」（條件篩選，SVG）
      var cats = ['1-й месяц (январь)', '2-й месяц (февраль)', 'Март', 'Апрель'];
      var vals = [150, 300, 200, 350];
      return H.mkQ(2, 'По диаграмме на рисунке, сколько всего штук было продано за те месяцы, когда продажи были меньше 250 штук?',
        '350 шт.', ['650 шт.', '1000 шт.', '200 шт.'],
        'Меньше 250 штук было в январе (150) и марте (200), всего 150 + 200 = 350 шт.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 400, 100, 'Количество (шт.)'), trap: 'Отбор по условию и сложение только подходящих месяцев' });
    },
    function () { // T19 [高階] 棒形圖結合單價求總營業額（列式應用題，SVG）
      var cats = ['шоколадка', 'Клубника', 'Матча', 'Ваниль'];
      var vals = [200, 150, 100, 250]; // 總數 700
      var price = H.pick([8, 12, 15]), tot = 700 * price;
      return H.mkQ(3, '(Текстовая задача с записью решения) На рисунке показано количество стаканчиков мороженого четырёх вкусов, проданных в кафе за неделю. Каждый стаканчик стоит ' + price + ' руб. Сколько всего рублей выручило кафе за мороженое, проданное за эту неделю?',
        tot.toLocaleString('en-US') + ' руб.',
        [(250 * price).toLocaleString('en-US') + ' руб.', (700 + price) + ' руб.', ((700 - 100) * price).toLocaleString('en-US') + ' руб.'],
        'Всего стаканчиков = 200 + 150 + 100 + 250 = 700 стаканчиков; общая выручка = 700 × ' + price + ' = ' + tot.toLocaleString('en-US') + ' руб.',
        { mode: 'word', svg: H.SVG4.barBig(cats, vals, 300, 50, 'Количество стаканчиков'), trap: 'Чтение больших значений на диаграмме и умножение на цену' });
    },
    function () { // T20 [高階] 四捨五入誤差分析（原數可能的最大與最小值）
      var r = H.pick([300, 400, 500, 600]);
      var maxOrig = r + 49, minOrig = r - 50;
      return H.mkQ(3, '(Задача на смекалку) Число посетителей школы округлили до сотен и изобразили на столбчатой диаграмме как ' + r + ' чел. Каким могло быть наибольшее и наименьшее действительное число посетителей?',
        'Максимум ' + maxOrig + ' чел., наименьшее — ' + minOrig + ' чел.',
        ['Максимум ' + (r + 50) + ' чел., наименьшее — ' + (r - 50) + ' чел.',
         'Максимум ' + (r + 40) + ' чел., наименьшее — ' + (r - 40) + ' чел.',
         'Максимум ' + (r + 49) + ' чел., наименьшее — ' + (r - 49) + ' чел.'],
        'При округлении до сотен смотрим на десятки: наименьшее число — ' + minOrig + ' (в десятках 5, округляется до ' + r + '); наибольшее число — ' + maxOrig + ' (в десятках 4, округляется до ' + r + ', а не ' + (r + 50) + '!)。',
        { mode: 'mc', trap: 'Определение границ числа по округлённому значению (+49 / -50)' });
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
  var B = root.LM_MATH_BANKS_BY_LANG["ru"] = root.LM_MATH_BANKS_BY_LANG["ru"] || {};
  B["P4"] = B["P4"] || {};
  var ADDON = {"MATH-P4-01-MUL2D":[[1,"64 × 48 = ?","3072",[],"64 × 8 = 512; 64 × 40 = 2560; 512 + 2560 = 3072. | Критерии оценивания: балл выставляется за правильный ответ.","fill","Умножение двузначного числа на двузначное с переходом через разряд",null],[1,"70 × 136 = ?","9520",[],"Сначала вычислим 7 × 136 = 952, затем допишем один 0 и получим 9520. | Критерии оценивания: пропуск 0 в конце даёт 0 баллов.","fill","Умножение трёхзначного числа на число, кратное 10 (ноль в конце)",null],[2,"Используя удобный способ умножения, заполните пропуски: 32 × 125 = ( ___ ) × ( 8 × 125 ) = ______","4, 4000",[],"Разложим 32 на 4 × 8, сначала вычислим 8 × 125 = 1000, затем умножим на 4 и получим 4000. | Критерии оценивания: по 1 баллу за каждый пропуск.","fill","Сочетательное свойство умножения (получение 1000)",null],[1,"Чи Чун откладывает по $45 каждый месяц. На все свои сбережения за один год он покупает машинку на радиоуправлении. Сколько стоит машинка на радиоуправлении?","$540",[],"В одном году 12 месяцев.\nСтоимость машинки на радиоуправлении: 45 × 12 = 540 (долларов)\nОтвет: Машинка на радиоуправлении стоит $540. | Критерии оценивания: требуются выражение в строчку, ответ и итоговое предложение.","word","Скрытая величина: 1 год = 12 месяцев",null],[1,"Средняя выручка круглосуточного магазина составляет $265 в час. Какова общая выручка этого магазина за «полдня»?","$3180",[],"В сутках 24 часа, значит полдня — это 12 часов.\nВыручка за полдня: 265 × 12 = 3180 (долларов)\nОтвет: Общая выручка за полдня составляет $3180. | Критерии оценивания: умножение на 24 (невнимательное чтение «полдня») даёт 0 баллов за всю задачу.","word","Скрытая величина: полдня = 12 часов",null],[1,"Помощник в кофейне зарабатывает $55 в час и работает по 8 часов в день. В прошлом месяце он отработал 22 дня. Сколько всего он заработал?","$9680",[],"Общий заработок: 55 × 8 × 22 = 440 × 22 = 9680 (долларов)\nОтвет: Всего помощник заработал $9680. | Критерии оценивания: баллы выставляются за правильное выражение в строчку.","word","Последовательное умножение трёх чисел для расчёта заработка",null],[1,"В каждом ящике свежего молока по 25 пакетов, и каждый пакет вмещает 236 mL молока. Сколько mL свежего молока всего в 4 ящиках?","23600 mL",[],"Общий объём молока: 236 × 25 × 4 = 236 × 100 = 23600 (mL)\nОтвет: Всего в 4 ящиках 23600 mL свежего молока. | Критерии оценивания: баллы выставляются за правильное выражение в строчку; вычисление 25 × 4 = 100 в первую очередь снижает вероятность ошибки.","word","Умножение трёх чисел (группировка 25 × 4 = 100)",null]],"MATH-P4-02-DIV2D":[[1,"756 ÷ 28 = ?","27",[],"28 × 20 = 560; 756 - 560 = 196; 196 ÷ 28 = 7; значит, частное равно 27. | Критерии оценивания: балл выставляется за правильный ответ.","fill","Деление нацело на двузначный делитель",null],[1,"943 ÷ 26 = ? (Запишите частное и остаток)","36 … 7",[],"26 × 36 = 936; 943 - 936 = 7, поэтому ответ: 36 … 7. | Критерии оценивания: должны быть верны и частное, и остаток.","fill","Деление на двузначный делитель с остатком",null],[1,"689 ÷ 34 = ? (Запишите частное и остаток)","20 … 9",[],"34 × 20 = 680 и остаток 9. После получения 2 в разряде десятков 9 не делится на 34, поэтому в разряд единиц нужно поставить 0, что даёт 20 … 9. | Критерии оценивания: пропуск 0 в разряде единиц (запись 2 … 9) даёт 0 баллов.","fill","Деление трёхзначного числа на двузначное с нулём в разряде единиц частного",null],[2,"Мама использует 4 банкноты по $50, чтобы купить полотенца по цене $18 за штуку. Какое наибольшее количество полотенец она может купить? (Запишите выражение в строчку, вычисления, ответ и итоговое предложение)","11 полотенец",[],"Наибольшее количество полотенец: 50 × 4 ÷ 18 = 200 ÷ 18 = 11 (полотенец) … 2 (доллара)\nОставшихся $2 недостаточно для покупки ещё одного полотенца.\nОтвет: Она может купить не более 11 полотенец. | Критерии оценивания: округление с недостатком даёт 11 полотенец; ошибочное округление с избытком до 12 лишает балла за ответ.","word","Логика остатка: округление в меньшую сторону («не более»), скрытая сумма (4 × $50)",null],[3,"Разделите 490 на «наибольшее двузначное чётное число». Частное равно ______.","5",[],"Наибольшее двузначное число — 99 (нечётное), значит наибольшее двузначное чётное число — 98; 490 ÷ 98 = 5. | Критерии оценивания: деление на 99 или 90 даёт 0 баллов.","fill","Скрытое знание: наибольшее двузначное чётное число = 98",null]],"MATH-P4-05-DISTRIB":[[1,"520 - 864 ÷ 18 = ?","472",[],"Сначала делим: 864 ÷ 18 = 48; затем вычитаем: 520 - 48 = 472. | Критерии оценивания: балл выставляется за правильный ответ.","fill","Порядок действий: деление перед вычитанием",null],[1,"315 - 216 ÷ (12 × 3) = ?","309",[],"Сначала вычисляем в скобках: 12 × 3 = 36; затем делим: 216 ÷ 36 = 6; наконец 315 - 6 = 309. | Критерии оценивания: игнорирование скобок и вычисление 216 ÷ 12 × 3 = 54 даёт 0 баллов.","fill","Многошаговые смешанные действия со скобками",null],[1,"175 + (14 × 9 ÷ 21) - 46 = ?","135",[],"В скобках: 14 × 9 = 126, 126 ÷ 21 = 6; затем 175 + 6 - 46 = 135. | Критерии оценивания: балл выставляется за правильный ответ.","fill","Умножение и деление в скобках, затем сложение и вычитание",null],[2,"В каждой коробке манго по 16 манго, а в каждой коробке киви по 28 киви. Тётя делит 1 коробку манго и 2 коробки киви поровну между 4 семьями. Сколько плодов получит каждая семья? (Необходимо записать одно выражение со скобками)","18 плодов",[],"Плодов на одну семью: (16 + 28 × 2) ÷ 4 = (16 + 56) ÷ 4 = 72 ÷ 4 = 18 (плодов)\nОтвет: Каждая семья получит 18 плодов. | Критерии оценивания: пропуск скобок (запись 16 + 28 × 2 ÷ 4) делает выражение в строчку неверным и даёт 0 баллов за всю задачу!","word","Обязательные скобки в составном выражении (сложить, затем разделить поровну)",null],[2,"Обычная цена ланч-бокса — $38, и у Янь И как раз хватает денег на покупку 3 ланч-боксов. Сегодня ланч-боксы продаются со скидкой по $29 за штуку. После покупки 2 ланч-боксов по цене со скидкой у Янь И останется $______.","56",[],"Сколько денег было у Янь И сначала: 38 × 3 = $114; потрачено на 2 ланч-бокса со скидкой: 29 × 2 = $58; осталось: 114 - 58 = $56. | Критерии оценивания: балл выставляется за правильный ответ.","fill","Найти исходный бюджет по обычной цене, затем найти сдачу по цене со скидкой",null],[2,"У младшего брата есть банка с 320 фруктовыми конфетами. Съев 264 конфеты, остальные он доедает ровно за две недели. В течение этих двух недель он съедает в среднем по ______ конфеты в день.","4",[],"Две недели = 14 дней; оставшиеся конфеты = 320 - 264 = 56; в среднем в день съедается = 56 ÷ 14 = 4 конфеты. | Критерии оценивания: деление на 2 или на 7 даёт 0 баллов.","fill","Сначала вычесть, затем разделить на две недели (14 дней)",null],[3,"Известно, что 2008 год был високосным. Сколько всего дней в пяти годах: «2008, 2012, 2016, 2020, 2024»? ______","1830",[],"Все пять лет кратны 4 (все являются високосными), в каждом по 366 дней; всего дней = 366 × 5 = 1830 дней. | Критерии оценивания: использование 365 × 5 = 1825 даёт 0 баллов.","fill","Ловушка на общее число дней в пяти последовательных високосных годах",null],[1,"Обычная цена набора энциклопедий — $420, а специальная цена на книжной ярмарке — $355. Старший и младший братья делят расходы поровну, чтобы купить один набор по специальной цене. В среднем каждый из них платит ______ долларов ______ центов.","177, 50",[],"Обычная цена $420 — лишнее условие. 355 ÷ 2 = $177.5, то есть 177 долларов 50 центов. | Критерии оценивания: полный балл ставится только если оба пропуска заполнены верно; запись $0.5 как 5 центов даёт 0 баллов.","fill","Разделение стоимости набора по специальной цене поровну в долларах и центах (лишнее данное — обычная цена)",null],[2,"Чой-сум стоит $16 за 1 kg, а бок-чой стоит вдвое дешевле за 1 kg, чем чой-сум. Мама покупает «по 2 kg» чой-сума и бок-чоя. Сколько всего ей нужно заплатить?","$48",[],"Цена бок-чоя за 1 kg: 16 ÷ 2 = $8; Общая стоимость: (16 + 16 ÷ 2) × 2 = 24 × 2 = 48 (долларов)\nОтвет: Всего ей нужно заплатить $48. | Критерии оценивания: пропуск условия «по 2 kg» и ответ $24 даёт 0 баллов за всю задачу.","word","Покупка по 2 kg каждого вида + половинная цена за единицу (двухшаговое вычисление)",null]],"MATH-P4-03-FACTORS":[[1,"Какие из следующих чисел делятся на 3? (Запишите все правильные буквы; для получения балла должны быть указаны все верные буквы)\nA. 1245   B. 2468   C. 5070   D. 6214","A, C",[],"A: 1+2+4+5=12 (да); B: 2+4+6+8=20 (нет); C: 5+0+7+0=12 (да); D: 6+2+1+4=13 (нет). | Критерии оценивания: для получения балла все ответы должны быть верными.","fill","Признак делимости на 3 (сумма цифр кратна 3); всё или ничего",null],[1,"(a) Какое наименьшее число нужно прибавить к 782, чтобы оно делилось на 5? ______; (b) Какое наименьшее число нужно вычесть из 3067, чтобы оно делилось на 10? ______.","(a) 3; (b) 7",[],"(a) Прибавление 3 к цифре единиц 2 даёт 5 (785), что делится на 5; (b) Вычитание 7 из цифры единиц даёт 0 (3060), что делится на 10. | Критерии оценивания: по 1 баллу за каждый пропуск.","fill","Наименьшее число для прибавления/вычитания для делимости на 5 и 10",null],[2,"Запишите наименьшее четырёхзначное нечётное число, которое «делится на 5»: ______","1005",[],"Число, делящееся на 5, оканчивается на 0 или 5. Поскольку оно должно быть нечётным, цифра единиц равна 5. Для наименьшего четырёхзначного числа поставим 1 в разряд тысяч и 0 в разряды сотен и десятков, получим 1005. | Критерии оценивания: запись 1000 (чётное) или 1025 даёт 0 баллов.","fill","Наименьшее четырёхзначное нечётное число, делящееся на 5",null],[2,"Трёхзначное число «★52» делится на 3. Наибольшее возможное значение ★ равно ______.","8",[],"Сумма цифр ★ + 5 + 2 = ★ + 7 должна быть кратна 3. ★ может быть равно 2, 5 или 8, значит наибольшее — 8 (852 ÷ 3 = 284). | Критерии оценивания: ответ 2 или 5 (не наибольшее) даёт 0 баллов.","fill","Неизвестная цифра в трёхзначном числе, делящемся на 3 (найти максимум)",null],[3,"Четырёхзначное число «2 □ 4 △» делится одновременно на 2 и на 3. Вставьте подходящие цифры так, чтобы это четырёхзначное число было как можно больше: 2 ______ 4 ______","2946",[],"Чтобы сделать число наибольшим, сначала поставим в разряд сотен □ наибольшую цифру 9. Сумма цифр равна 2 + 9 + 4 + △ = 15 + △. Чтобы число делилось и на 2 (чётное), и на 3, цифра △ должна быть чётной и делать 15 + △ кратным 3, поэтому △ может быть 0 или 6. Выбирая наибольшую, получаем 6, то есть 2946. | Критерии оценивания: запись 2848 (не делится на 3) или 2940 (не наибольшее) даёт 0 баллов.","fill","Наибольшее четырёхзначное число, делящееся на 2 и на 3",null],[2,"Чему равна разность между наибольшим двузначным числом и наименьшим двузначным числом, которые делятся на 3? ______","87",[],"Наибольшее двузначное число, делящееся на 3, равно 99, а наименьшее двузначное число, делящееся на 3, равно 12; разность равна 99 - 12 = 87. | Критерии оценивания: ошибочный выбор 3 как наименьшего двузначного числа (99 - 3 = 96) даёт 0 баллов.","fill","Разность между наибольшим и наименьшим двузначными кратными 3",null],[1,"Перечислите все делители числа 24 (для получения балла должны быть указаны все): ______","1, 2, 3, 4, 6, 8, 12, 24",[],"Пары делителей: 1×24, 2×12, 3×8, 4×6 — всего 8 делителей. | Критерии оценивания: пропуск любого делителя (особенно 1 или 24) даёт 0 баллов за всю задачу.","fill","Перечисление всех делителей без пропуска 1 или самого числа; всё или ничего",null],[1,"7-е кратное некоторого числа равно 63. Среди всех делителей этого числа наименьшим является ______, а наибольшим — ______.","1, 9",[],"Это число равно 63 ÷ 7 = 9. Для любого натурального числа наименьшим делителем всегда является 1, а наибольшим делителем — само это число (9). | Критерии оценивания: по 1 баллу за каждый пропуск.","fill","Нахождение числа по его k-му кратному, затем его наименьшего и наибольшего делителей",null],[1,"Перечислите все простые числа между 10 и 25 (для получения балла должны быть указаны все): ______","11, 13, 17, 19, 23",[],"Проверим по порядку: 11, 13, 17, 19 и 23 имеют только по два делителя (1 и само число); 15 = 3×5 и 21 = 3×7 — составные числа. | Критерии оценивания: для получения балла должны быть указаны все верные числа; ученики часто ошибочно считают 21 простым числом.","fill","Перечисление простых чисел в диапазоне (избегая ловушки 15/21/27); всё или ничего",null],[2,"Если P — простое число, какое из следующих утверждений является «НЕВЕРНЫМ»?","P обязательно является нечётным числом",["У P ровно два делителя","1 является делителем P","Число 2 × P — составное число"],"2 — простое число, но при этом 2 является чётным числом, поэтому утверждение «P обязательно является нечётным числом» неверно! Все остальные утверждения верны. | Критерии оценивания: балл выставляется за выбор «P обязательно является нечётным числом».","mc","2 — единственное чётное простое число (разрушение мифа «все простые числа нечётные»)",null],[1,"Если перемножить любые два простых числа, каким числом обязательно будет произведение?","Составным числом",["Простым числом","Чётным числом","Нечётным числом"],"Пусть два простых числа — p и q. Их произведение p×q имеет как минимум делители 1, p, q и p×q (а если p = q, то всё равно 3 делителя: 1, p, p²), поэтому оно обязательно является составным числом. | Критерии оценивания: балл выставляется за выбор «Составным числом».","mc","Произведение двух простых чисел всегда является составным числом",null]],"MATH-P4-04-HCFLCM":[[1,"Найдите методом перечисления наибольший общий делитель (НОД) чисел 18 и 24:\n(a) Все делители числа 18: ______; (b) Все делители числа 24: ______; (c) НОД чисел 18 и 24 равен ______.","(a) 1, 2, 3, 6, 9, 18; (b) 1, 2, 3, 4, 6, 8, 12, 24; (c) 6",[],"Их общие делители — 1, 2, 3 и 6, поэтому наибольший общий делитель (НОД) равен 6. | Критерии оценивания: для получения баллов за пункты (a) и (b) должны быть указаны все делители.","fill","Нахождение НОД методом перечисления",null],[1,"Найдите коротким делением НОД чисел 24 и 36: ______","12",[],"Разделим 24 и 36 на 2, получим 12 и 18; ещё раз разделим на 2, получим 6 и 9; разделим на 3, получим 2 и 3 (взаимно простые). НОД = 2 × 2 × 3 = 12. | Критерии оценивания: балл выставляется за правильный ответ; ученики часто забывают разделить на последний общий делитель 3 и пишут 4.","fill","Нахождение НОД коротким делением",null],[1,"Найдите наименьшее общее кратное (НОК) чисел 12 и 18: ______","36",[],"НОД чисел 12 и 18 равен 6, оставшиеся частные — 2 и 3, поэтому НОК = 6 × 2 × 3 = 36. | Критерии оценивания: балл выставляется за правильный ответ.","fill","Нахождение НОК коротким делением",null],[1,"Известно, что 45 кратно 9: (a) НОД чисел 9 и 45 равен ______; (b) НОК чисел 9 и 45 равно ______.","(a) 9; (b) 45",[],"Когда большее число кратно меньшему, НОД = меньшему числу (9), а НОК = большему числу (45). | Критерии оценивания: по 1 баллу за каждый пропуск.","fill","Быстрый способ нахождения НОД и НОК, когда одно число кратно другому",null],[1,"(a) НОД чисел 8 и 9 равен ______; (b) НОК чисел 8 и 9 равно ______.","(a) 1; (b) 72",[],"Два последовательных натуральных числа (8 и 9) взаимно просты: их НОД равен 1, а НОК равно их произведению 8 × 9 = 72. | Критерии оценивания: по 1 баллу за каждый пропуск; ученики часто пишут 0 для НОД взаимно простых чисел.","fill","Взаимно простые числа: НОД = 1 и НОК = произведение",null],[1,"Первое общее кратное (НОК) чисел 14 и 9 равно 126. Их третье общее кратное равно ______.","378",[],"Все общие кратные являются кратными НОК, поэтому третье общее кратное = 126 × 3 = 378. | Критерии оценивания: балл выставляется за правильный ответ.","fill","Нахождение k-го общего кратного через НОК",null],[2,"Автобус маршрута A отправляется каждые 12 минут, а автобус маршрута B — каждые 15 минут. Оба автобуса отправляются вместе в 8:00 утра. В следующий раз они отправятся вместе в ______ : ______ утра.","9:00 утра (9 ч 0 мин)",[],"НОК чисел 12 и 15 равно 60 минутам (то есть 1 часу); 8:00 утра + 1 час = 9:00 утра. | Критерии оценивания: балл выставляется за правильный ответ.","fill","Практическая задача на НОК: совместное отправление автобусов",null],[2,"У учительницы есть 30 карандашей и 45 ластиков. Она хочет разложить все канцтовары поровну в несколько одинаковых подарочных наборов без остатка. Какое наибольшее количество подарочных наборов можно составить? ______","15",[],"Наибольшее число подарочных наборов равно НОД чисел 30 и 45 = 15 наборов (в каждом по 2 карандаша и 3 ластика). | Критерии оценивания: путаница между НОД и НОК с ответом 90 даёт 0 баллов.","fill","Практическая задача на НОД: наибольшее число одинаковых подарочных наборов",null],[3,"НОД двух чисел равен 6, а их НОК равно 36. Известно, что одно из чисел равно 12. Другое число равно ______.","18",[],"Используя свойство «Первое число × Второе число = НОД × НОК»: 6 × 36 = 216, значит другое число = 216 ÷ 12 = 18. Проверка: НОД(12, 18) = 6, НОК(12, 18) = 36. | Критерии оценивания: балл выставляется за правильный ответ.","fill","Нахождение неизвестного числа по известным НОД и НОК",null]],"MATH-P4-06-IMPROPER":[[1,"Какая из следующих дробей «НЕ» является неправильной дробью?","7/8",["8/8","19/7","15/6"],"У неправильной дроби числитель больше или равен знаменателю (поэтому 8/8 тоже неправильная дробь). Только у дроби 7/8 числитель меньше знаменателя, что делает её правильной дробью. | Критерии оценивания: балл выставляется за выбор 7/8; ученики часто ошибочно считают 8/8 правильной дробью.","mc","Дробь с числителем, равным знаменателю (8/8), является неправильной дробью",null],[1,"Преобразуйте смешанное число 12 5/8 в неправильную дробь: ______","101/8",[],"Числитель = 12 × 8 + 5 = 96 + 5 = 101; знаменатель остаётся 8, получаем 101/8. | Критерии оценивания: балл выставляется за правильный ответ.","fill","Преобразование смешанного числа в неправильную дробь",null],[1,"Преобразуйте дробь 42/8 в смешанное число в несократимом виде: ______","5 1/4",[],"42 ÷ 8 = 5 … 2, что даёт 5 2/8. Разделим числитель и знаменатель на 2, чтобы привести к несократимому виду: 5 1/4. | Критерии оценивания: отсутствие сокращения (запись 5 2/8) приводит к снижению баллов или 0 баллов (строгое правило P4+!).","fill","Преобразование неправильной дроби в смешанное число в несократимом виде",null],[1,"Сравните и поставьте «>», «<» или «=»: (a) 6 ___ 48/8; (b) 13/13 ___ 5/6.","(a) =; (b) >",[],"(a) 48 ÷ 8 = 6, поэтому они равны; (b) 13/13 = 1, что больше правильной дроби 5/6. | Критерии оценивания: по 1 баллу за каждый пропуск.","fill","Распознавание равенства между натуральными числами и неправильными дробями",null],[3,"Расположите 7/8, 9/10 и 5/6 в порядке убывания (для получения балла всё должно быть верно): ______ > ______ > ______","9/10 > 7/8 > 5/6",[],"Каждой дроби не хватает 1 части до 1: 9/10 отличается от 1 на 1/10 (наименьший недостаток), 7/8 — на 1/8, а 5/6 — на 1/6 (наибольший недостаток). Чем ближе к 1, тем больше дробь, поэтому 9/10 > 7/8 > 5/6. | Критерии оценивания: для получения балла всё должно быть верно; классическая гонконгская задача повышенного уровня на чувство числа.","fill","Сравнение дробей с разными знаменателями по расстоянию до 1",null]],"MATH-P4-07-EQUIV":[[1,"Вставьте подходящие числа в пропуски: (a) 5/9 = ( ___ )/18 = ( ___ )/54; (b) 7 = ( ___ )/4.","(a) 10, 30; (b) 28",[],"(a) Умножим числитель и знаменатель на 2, получим 10/18, и на 6, получим 30/54; (b) 7 × 4 = 28, то есть 28/4. | Критерии оценивания: по 1 баллу за каждый пропуск.","fill","Равные дроби путём умножения; представление натурального числа в виде неправильной дроби",null],[1,"Сократите дробь 36/48 до несократимого вида: ______","3/4",[],"НОД чисел 36 и 48 равен 12; разделив числитель и знаменатель на 12, получаем 3/4. | Критерии оценивания: несокращённый до конца ответ (например, 6/8 или 9/12) даёт 0 баллов.","fill","Сокращение дроби до несократимого вида",null],[2,"Расположите 0.28, 1.105 и 1 2/10 в порядке убывания (для получения балла всё должно быть верно): ______ > ______ > ______","1 2/10 > 1.105 > 0.28",[],"Преобразуем 1 2/10 в десятичную дробь 1.2 (то есть 1.200). Сравнивая цифру десятых: 1.200 > 1.105 > 0.28. | Критерии оценивания: для получения балла всё должно быть верно; частая ошибка — считать 1.105 больше из-за большего числа знаков после запятой.","fill","Упорядочивание смешанных дробей и десятичных дробей; всё или ничего",null],[2,"В феврале этого года 28 дней, из которых 1/4 составляют государственные и школьные праздники, а остальные дни — учебные. Сколько учебных дней в феврале этого года? ______","21",[],"Количество выходных дней: 28 ÷ 4 = 7 дней; учебных дней: 28 - 7 = 21 день (или учебные дни составляют 3/4: 28 ÷ 4 × 3 = 21 день). | Критерии оценивания: ответ 7 дней (невнимательное чтение «учебных дней») даёт 0 баллов.","fill","Нахождение дополняющей дроби (учебные дни, если выходные составляют 1/4)",null],[3,"На рисунке справа изображена квадратная сетка 3×3 (всего 9 одинаковых маленьких квадратов), в которой закрашены 3 целых маленьких квадрата и 2 половинки квадрата, разделённых по диагонали. Какая часть всей фигуры закрашена?","4/9",[],"2 половинки квадрата образуют 1 целый маленький квадрат; общая закрашенная площадь = 3 + 1 = 4 квадрата, что составляет 4/9 всей фигуры. | Критерии оценивания: подсчёт половинок как целых квадратов (ответ 5/9) даёт 0 баллов.","fill","Соединение диагональных половинок квадрата на сетке для нахождения несократимой дроби",{"kind":"fraction_grid_diagonal","size":3,"fullCells":3,"halfCells":2}],[1,"Если 4/7 = 8/14 = y/21, то y = ______.","12",[],"Знаменатель увеличивается с 7 до 21 (× 3), поэтому умножаем числитель 4 на 3 и получаем y = 12. | Критерии оценивания: балл выставляется за правильный ответ.","fill","Нахождение неизвестного числителя с помощью равных дробей",null]],"MATH-P4-08-FRACMIX":[[1,"7/16 + 13/16 = ? (Запишите ответ в несократимом виде)","1 1/4",[],"7/16 + 13/16 = 20/16 = 1 4/16 = 1 1/4. | Критерии оценивания: ответ 20/16 или 1 4/16 (не в несократимом виде) снижает баллы.","fill","Сложение дробей с одинаковыми знаменателями, перевод в смешанное число и сокращение",null],[1,"5 5/9 + 4 7/9 = ? (Запишите ответ в несократимом виде)","10 1/3",[],"Целые части: 5 + 4 = 9; дробные части: 5/9 + 7/9 = 12/9 = 1 3/9 = 1 1/3; итого = 9 + 1 1/3 = 10 1/3. | Критерии оценивания: ответ 9 12/9 или 10 3/9 (без сокращения) снижает баллы.","fill","Сложение смешанных чисел с переносом единицы и сокращением",null],[1,"8 - 2 3/10 = ?","5 7/10",[],"Представим 8 как 7 10/10; 7 - 2 = 5 и 10/10 - 3/10 = 7/10, получаем 5 7/10. | Критерии оценивания: частая ошибка — вычитать 8 - 2 = 6 без заимствования 1 и писать 6 3/10 (даёт 0 баллов).","fill","Вычитание смешанного числа из целого числа с заимствованием",null],[1,"3 5/14 + 9/14 - 6/14 = ? (Запишите ответ в несократимом виде)","3 4/7",[],"Дробная часть: 5/14 + 9/14 - 6/14 = 8/14 = 4/7; добавляя целую часть 3, получаем 3 4/7. | Критерии оценивания: запись 3 8/14 без сокращения снижает баллы.","fill","Смешанное сложение и вычитание дробей с одинаковыми знаменателями и сокращением",null],[2,"6 1/12 - 2 7/12 = ? (Запишите ответ в несократимом виде)","3 1/2",[],"1/12 меньше 7/12, поэтому займём 1 у 6 и запишем как 5 13/12; 5 - 2 = 3 и 13/12 - 7/12 = 6/12 = 1/2, получаем 3 1/2. | Критерии оценивания: запись 3 6/12 (без сокращения) снижает баллы.","fill","Вычитание смешанных чисел с заимствованием и сокращением",null],[1,"Младшая сестра весит 34 3/8 kg, а старшая сестра весит 41 3/8 kg. Каков их общий вес в kg? (Запишите ответ в несократимом виде)","75 3/4 kg",[],"Общий вес: 34 3/8 + 41 3/8 = 75 6/8 = 75 3/4 (kg)\nОтвет: Их общий вес составляет 75 3/4 kg. | Критерии оценивания: отсутствие сокращения (75 6/8) лишает балла за ответ.","word","Текстовая задача на сложение смешанных чисел с одинаковыми знаменателями",null],[2,"Зелёная лента имеет длину 5 3/10 m. Оранжевая лента на 3 7/10 m короче зелёной ленты. Какова общая длина двух лент в m? (Покажите вычисления; запишите ответ в несократимом виде)","6 9/10 m",[],"Длина оранжевой ленты: 5 3/10 - 3 7/10 = 1 6/10 (m)\nОбщая длина: 5 3/10 + 1 6/10 = 6 9/10 (m)\nОтвет: Общая длина двух лент составляет 6 9/10 m. | Критерии оценивания: частая ошибка — остановиться после нахождения длины оранжевой ленты и забыть прибавить зелёную ленту!","word","Двухшаговая текстовая задача со смешанными числами (вычитание, затем сложение); несократимый вид",null],[2,"Строительная бригада ремонтирует дорогу длиной 40 m. Утром отремонтировали 18 5/8 m, а днём — 19 7/8 m. Сколько метров дороги ещё не отремонтировано? (Запишите ответ в несократимом виде)","1 1/2 m",[],"Неотремонтированная длина: 40 - (18 5/8 + 19 7/8) = 40 - 38 4/8 = 1 4/8 = 1 1/2 (m)\nОтвет: Не отремонтировано ещё 1 1/2 m дороги. | Критерии оценивания: отсутствие сокращения (1 4/8) снижает баллы.","word","Вычитание суммы двух смешанных чисел из целого числа; обязательное сокращение",null]],"MATH-P4-09-DEC1":[[1,"Каждая большая квадратная сетка обозначает 1.\n(a) Запишите закрашенную часть в виде десятичной дроби: ______; (b) Запишите эту десятичную дробь словами: ______.","(a) 2.06; (b) две целых шесть сотых",[],"2 целых квадрата обозначают 2, а 6 из 100 маленьких квадратов обозначают 0.06, что даёт 2.06, словами: «две целых шесть сотых». | Критерии оценивания: запись 2.6 даёт 0 баллов; разряды после десятичной точки нужно различать точно.","fill","Представление на сетке из ста долей десятичной дроби с двумя знаками после точки и нулём-заполнителем",{"kind":"decimal_hundred_grid","wholeGrids":2,"shadedHundredths":6}],[1,"В числе «364.287»: (a) цифра «8» стоит в разряде ______; (b) цифра «2» обозначает ______.","(a) сотых; (b) 0.2 (или 2/10)",[],"Разряды после десятичной точки — это десятые, сотые и тысячные. «8» стоит в разряде сотых; «2» стоит в разряде десятых и обозначает 0.2. | Критерии оценивания: по 1 баллу за каждый пропуск; ответ «сотен» в пункте (a) даёт 0 баллов.","fill","Разряды десятичной дроби и значение цифры",null],[1,"Запишите следующие дроби в виде десятичных дробей: (a) 9/10 = ______; (b) 7 5/100 = ______; (c) 3 24/1000 = ______.","(a) 0.9; (b) 7.05; (c) 3.024",[],"Знаменатель 100 требует 2 знака после точки (5/100 = 0.05); знаменатель 1000 требует 3 знака после точки (24/1000 = 0.024). | Критерии оценивания: по 1 баллу за каждый пропуск; запись 7.5 в (b) или 3.24 в (c) даёт 0 баллов.","fill","Преобразование десятичных обыкновенных дробей в десятичные с нулями-заполнителями",null],[2,"Переведите единицы измерения, используя десятичные дроби или целые числа: (a) 3 m 8 cm = ______ m; (b) 6.07 L = ______ mL; (c) 7 km 5 m = ______ km.","(a) 3.08; (b) 6070; (c) 7.005",[],"(a) 8 cm = 0.08 m, значит 3.08 m; (b) 6.07 × 1000 = 6070 mL; (c) 5 m = 0.005 km, значит 7.005 km. | Критерии оценивания: по 1 баллу за каждый пропуск; частые ловушки: запись 6007 или 670 в (b), либо 7.05 в (c).","fill","Перевод составных единиц измерения в десятичные одиночные единицы с нулями",null],[1,"Используя карточки с цифрами «5, 0, 3» и карточку с точкой «.» по одному разу каждую, составьте наименьшую возможную десятичную дробь с двумя знаками после точки: ______","0.35",[],"Поставим 0 в разряд единиц, чтобы минимизировать целую часть, меньшую цифру 3 в разряд десятых и 5 в разряд сотых, получим 0.35. | Критерии оценивания: запись 3.05 даёт 0 баллов (0 можно ставить в разряд единиц десятичной дроби!).","fill","Составление наименьшей десятичной дроби с двумя знаками после точки из карточек с цифрами",null],[1,"Округлите следующие числа: (a) Округлите 96 до десятков: ______; (b) Округлите 581 до сотен: ______.","(a) 100; (b) 600",[],"(a) Цифра единиц 6 ≥ 5 округляется вверх, поэтому 90 + 10 = 100; (b) Цифра десятков 8 ≥ 5 округляется вверх до 600. | Критерии оценивания: по 1 баллу за каждый пропуск.","fill","Округление до ближайших десятков и ближайших сотен",null],[2,"Какое из следующих чисел при округлении до «ближайших сотен» даёт 35000?","34991",["35711","34063","35528"],"Смотрим на цифру десятков при округлении до сотен: 35711 → 35700; 34063 → 34100; 35528 → 35500; у числа 34991 цифра десятков 9 округляется вверх, перенося единицу в разряд сотен (9 + 1 = 10) и далее в разряд тысяч, что даёт 35000! | Критерии оценивания: балл выставляется за выбор 34991.","mc","Ловушка округления с последовательным переносом через разряд (34991 → 35000)",null],[3,"По записям магазина было продано около 60 единиц товара (округлено до ближайших десятков). Чему равна разность между «наибольшим» и «наименьшим» возможным фактическим количеством продаж?","9 штук",["5 штук","10 штук","11 штук"],"Целые числа, которые округляются до 60 с точностью до десятков, лежат от 55 до 64. Разность между наибольшим (64) и наименьшим (55) составляет 64 - 55 = 9 штук. | Критерии оценивания: балл выставляется за выбор 9 штук; многие ученики ошибочно включают 65 и отвечают 10 штук.","mc","Нахождение верхней и нижней границ по числу, округлённому до десятков",null]],"MATH-P4-10-DEC2":[[1,"8 + 7.65 = ?","15.65",[],"Представим 8 как 8.00 и выровняем десятичные точки: 8.00 + 7.65 = 15.65. | Критерии оценивания: неверное выравнивание 8 с разрядом сотых (запись 7.73) даёт 0 баллов.","fill","Сложение целого числа и десятичной дроби (выравнивание десятичных точек)",null],[1,"6.04 + 8.16 = ?","14.2",[],"6.04 + 8.16 = 14.20; убираем лишний ноль в конце и пишем 14.2. | Критерии оценивания: на экзаменах в начальной школе Гонконга требуется отбрасывать незначащие нули в конце десятичной дроби (если не задано точное число знаков после точки).","fill","Сложение десятичных дробей с двумя знаками после точки и отбрасывание нуля в конце",null],[1,"12 - 4.78 = ?","7.22",[],"12.00 - 4.78 = 7.22. | Критерии оценивания: частая ошибка — сносить .78 без вычитания и писать 8.78 (даёт 0 баллов).","fill","Вычитание десятичной дроби с двумя знаками из целого числа с заимствованием",null],[2,"Чему равна разность между значениями, которые обозначают две цифры «5» в числе «15.56»? ______","4.5",[],"Цифра «5» в разряде единиц обозначает 5, а цифра «5» в разряде десятых обозначает 0.5; их разность равна 5 - 0.5 = 4.5. | Критерии оценивания: балл выставляется за правильный ответ.","fill","Разность между значениями одной и той же цифры в разных разрядах десятичной дроби",null],[2,"18.45 - 21.6 + 3.21 = ?","0.06",[],"Сначала выполним сложение, чтобы избежать отрицательных чисел: (18.45 + 3.21) - 21.6 = 21.66 - 21.6 = 0.06. | Критерии оценивания: балл выставляется за правильный ответ.","fill","Перестановка слагаемых/вычитаемых в десятичных дробях во избежание отрицательных чисел",null],[3,"Если 20.54 - 15.7 + ▲ = 24.1, то ▲ = ______.","19.26",[],"Сначала вычислим известную часть слева: 20.54 - 15.7 = 4.84; значит 4.84 + ▲ = 24.1, откуда ▲ = 24.1 - 4.84 = 19.26. | Критерии оценивания: балл выставляется за правильный ответ.","fill","Обратное вычисление для нахождения неизвестного в смешанных действиях с десятичными дробями",null],[2,"Г-н Чань проехал на велосипеде 2400 m из города A в город B, а затем проехал 2 km 850 m до города C. Всего он проехал ______ km (запишите ответ в виде десятичной дроби).","5.25",[],"2400 m = 2.4 km; 2 km 850 m = 2.85 km; 2.4 + 2.85 = 5.25 km. | Критерии оценивания: запишите ответ десятичной дробью в km (отбросьте лишний ноль в конце).","fill","Перевод единиц длины в десятичные дроби и сложение (m и km)",null]],"MATH-P4-12-AREA1":[[1,"Площадь гонконгской банкноты достоинством $20 составляет около 98 ______.","квадратных сантиметров",["сантиметров","метров","квадратных метров"],"Площадь должна измеряться в «квадратных» единицах; размер банкноты около 14 cm × 7 cm ≈ 98 квадратных сантиметров. | Критерии оценивания: балл выставляется за выбор «квадратных сантиметров».","mc","Различение единиц длины и единиц площади",null],[1,"Квадратная деревянная доска имеет длину стороны 8 m. Чему равна её площадь в m²?","64 m²",["16 m²","32 m²","80 m²"],"Площадь квадрата = сторона × сторона = 8 × 8 = 64 m² (32 m — это периметр, а не площадь). | Критерии оценивания: балл выставляется за выбор 64 m².","mc","Путаница между площадью и периметром квадрата (8×8 против 8×4)",null],[1,"Прямоугольный картон имеет площадь 96 cm² и ширину 8 cm. Его длина равна ______ cm.","12",[],"Длина = Площадь ÷ Ширина = 96 ÷ 8 = 12 cm. | Критерии оценивания: балл выставляется за правильный ответ.","fill","Нахождение длины прямоугольника по площади и ширине",null],[1,"Прямоугольный газон имеет длину 36 m, а его ширина равна половине его длины. Чему равна площадь этого газона в m²?","648 m²",[],"Ширина = 36 ÷ 2 = 18 (m)\nПлощадь газона: 36 × (36 ÷ 2) = 36 × 18 = 648 (m²)\nОтвет: Площадь этого газона составляет 648 m². | Критерии оценивания: требуются выражение в строчку, единицы измерения и итоговое предложение.","word","Ширина равна половине длины, затем вычисление площади",null],[1,"Посмотрите на закрашенную фигуру на клетчатой бумаге (каждый маленький квадрат имеет сторону 1 cm и площадь 1 cm²): всего закрашено 11 целых квадратов и 4 треугольника-половинки квадрата. Площадь закрашенной части равна ______ cm².","13",[],"4 половинки квадрата образуют 2 целых квадрата; общая площадь = 11 + 2 = 13 cm². | Критерии оценивания: балл выставляется за правильный ответ.","fill","Подсчёт квадратов на клетчатой бумаге (2 половинки = 1 целый квадрат)",{"kind":"grid_count_area","cellCm":1,"fullCells":11,"halfCells":4}],[1,"Учитель разрезает большой лист бумаги для рисования поровну на 4 части, и каждая часть представляет собой квадрат со стороной 9 cm. Какова была первоначальная площадь большого листа бумаги в cm²?","324 cm²",[],"Первоначальная площадь листа бумаги: 9 × 9 × 4 = 81 × 4 = 324 (cm²)\nОтвет: Первоначальная площадь большого листа бумаги составляла 324 cm². | Критерии оценивания: частая ошибка — вычисление 9 × 4 = 36 (ошибочное нахождение периметра).","word","Нахождение первоначальной площади листа, разрезанного на 4 равных квадрата",null],[2,"Прямоугольный напольный коврик имеет длину 4 m и ширину 200 cm. Площадь этого коврика равна ______ m².","8",[],"Сначала приведём единицы к метрам: 200 cm = 2 m; Площадь = 4 × 2 = 8 m². | Критерии оценивания: прямое вычисление 4 × 200 = 800 даёт 0 баллов!","fill","Разные единицы длины при вычислении площади (сначала перевести cm в m)",null],[2,"Проволоку длиной 1 m согнули так, что получился квадрат. Площадь этого квадрата равна ______ cm².","625",[],"1 m = 100 cm; длина стороны квадрата = 100 ÷ 4 = 25 cm; Площадь = 25 × 25 = 625 cm². | Критерии оценивания: балл выставляется за правильный ответ; двойная ловушка (перевести в 100 cm, разделить на 4 для нахождения стороны, затем возвести в квадрат).","fill","Проволока 1 m согнута в квадрат: перевод единиц + от периметра к площади",null],[2,"Прямоугольный газон имеет периметр 256 m и ширину 58 m. Чему равна площадь этого газона в m²? (Запишите выражение в строчку, вычисления, ответ и итоговое предложение)","4060 m²",[],"Длина прямоугольника = 256 ÷ 2 - 58 = 128 - 58 = 70 (m)\nПлощадь газона: 70 × 58 = 4060 (m²)\nОтвет: Площадь этого газона составляет 4060 m². | Критерии оценивания: нахождение длины (2 балла), нахождение площади (2 балла), единицы измерения и итоговое предложение (2 балла).","word","Нахождение площади по периметру (классическая экзаменационная задача Гонконга)",null],[2,"Из прямоугольного листа цветной бумаги длиной 18 cm и шириной 11 cm вырезали «наибольший» возможный квадрат. Площадь оставшейся части равна ______ cm².","77",[],"Длина стороны наибольшего квадрата равна ширине прямоугольника (11 cm). Оставшаяся часть имеет длину 11 cm и ширину 18 - 11 = 7 cm, поэтому её площадь = 11 × 7 = 77 cm² (или 18×11 - 11×11 = 77). | Критерии оценивания: балл выставляется за правильный ответ.","fill","Вырезание наибольшего квадрата из прямоугольника и нахождение оставшейся площади",null],[1,"(a) 9 L 34 mL = ______ mL; (b) 50 cm 1 mm = ______ mm.","(a) 9034; (b) 501",[],"(a) 9000 + 34 = 9034 mL; (b) 50 × 10 + 1 = 501 mm. | Критерии оценивания: по 1 баллу за каждый пропуск.","fill","Повторение перевода единиц объёма и длины",null],[1,"Рейс HX101 вылетает из Гонконга в `10:20`, а рейс HX102 вылетает в `16:55`. Разница между временем вылета двух рейсов составляет ______ часов ______ минут.","6, 35",[],"16:55 минус 10:20 = 6 часов 35 минут. | Критерии оценивания: для получения баллов оба пропуска должны быть заполнены верно.","fill","Вычисление интервала времени между вылетами рейсов",null],[2,"Школьные рождественские и новогодние каникулы начинаются 23 декабря и заканчиваются 3 января следующего года (оба дня включительно). Сколько дней длятся каникулы целиком? ______","12",[],"В декабре 31 день: дней в декабре = 31 - 23 + 1 = 9 дней; дней в январе = 3 дня; всего = 9 + 3 = 12 дней. | Критерии оценивания: забыть прибавить 1 (вычислить 31 - 23 = 8) или забыть, что в декабре 31 день, даёт 0 баллов.","fill","Подсчёт дней включительно через смену года (в декабре 31 день)",null]],"MATH-P4-11-PERIM":[[1,"Найдите периметр следующих фигур:\n(a) Периметр квадрата со стороной 7 cm равен ______ cm;\n(b) Периметр прямоугольника длиной 23 m и шириной 11 m равен ______ m.","(a) 28; (b) 68",[],"(a) 7 × 4 = 28 cm; (b) (23 + 11) × 2 = 34 × 2 = 68 m. | Критерии оценивания: по 1 баллу за каждый пропуск; частая ошибка в (b) — забыть умножить на 2 и написать 34 m.","fill","Периметр квадрата и прямоугольника",{"kind":"rect_square_perim","squareSideCm":7,"rectLenM":23,"rectWidM":11}],[1,"Прямоугольная клумба имеет периметр 72 m и длину 22 m. Чему равна её ширина в m?","14 m",["28 m","36 m","50 m"],"Длина + Ширина = 72 ÷ 2 = 36 m; Ширина = 36 - 22 = 14 m. | Критерии оценивания: балл выставляется за выбор 14 m; отвлекающий вариант 50 m = 72 - 22 (забыли разделить на 2).","mc","Нахождение ширины прямоугольника по периметру и длине",null],[2,"Найдите периметр ступенчатой фигуры справа (все углы прямые). Периметр этой фигуры равен ______ cm.","84",[],"Используя метод переноса, сдвинем правые верхние горизонтальные ступеньки вверх, а вертикальные вправо — получится полный прямоугольник 24 cm на 18 cm! Периметр = (24 + 18) × 2 = 84 cm. | Критерии оценивания: балл выставляется за правильный ответ; ученики часто сдаются, так как даны не все длины отдельных ступенек.","fill","Метод переноса для периметра ступенчатой фигуры",{"kind":"staircase_perimeter","totalH":24,"totalW":18,"stepTopW":6,"stepRightH":8}],[3,"Из середины верхнего края прямоугольного листа бумаги длиной 20 cm и шириной 14 cm вырезали прямоугольную выемку шириной 6 cm и глубиной 5 cm (образовалась П-образная фигура). Периметр оставшейся фигуры равен ______ cm.","78",[],"Сдвиг нижнего края выемки (6 cm) вверх восстанавливает исходный верхний край, однако два внутренних вертикальных ребра по 5 cm каждое не компенсируются и их нужно прибавить! Периметр = (20 + 14) × 2 + 5 × 2 = 68 + 10 = 78 cm. | Критерии оценивания: слепое применение приёма для ступенек и ответ 68 cm (пропуск двух внутренних рёбер по 5 cm) даёт 0 баллов!","fill","Периметр вогнутой П-образной фигуры (нужно учитывать два внутренних вертикальных ребра)",{"kind":"concaved_u_perimeter","outerL":20,"outerW":14,"cutW":6,"cutDepth":5}],[3,"3 одинаковых квадрата со стороной 6 cm каждый положили вплотную друг к другу в один ряд, получив большой прямоугольник. Периметр этого большого прямоугольника равен ______ cm.","48",[],"Длина большого прямоугольника = 6 × 3 = 18 cm, ширина = 6 cm; Периметр = (18 + 6) × 2 = 48 cm (нельзя считать 24 × 3 = 72 cm, так как 4 соприкасающиеся стороны скрыты внутри). | Критерии оценивания: сложение периметров 3 квадратов (72 cm) даёт 0 баллов.","fill","Изменение периметра при прикладывании квадратов вплотную (скрытые внутренние стороны)",null]],"MATH-P4-13-AREA2":[[1,"Фигура справа образована прямоугольником 7 cm на 5 cm и квадратом со стороной 4 cm, приложенными друг к другу (без наложения). Общая площадь фигуры равна ______ cm².","51",[],"Площадь прямоугольника = 7 × 5 = 35 cm²; Площадь квадрата = 4 × 4 = 16 cm²; Общая площадь = 35 + 16 = 51 cm². | Критерии оценивания: балл выставляется за правильный ответ.","fill","Метод разбиения для площади Г-образной составной фигуры",{"kind":"composite_l_area","rectA":[7,5],"rectB":[4,4]}],[2,"Две одинаковые прямоугольные карточки (каждая длиной 8 cm и шириной 2 cm) частично перекрываются под прямым углом, образуя крест. Какова общая площадь, покрытая всей фигурой, в cm²?","28 cm²",["16 cm²","24 cm²","32 cm²"],"Сумма площадей двух карточек = 8 × 2 × 2 = 32 cm²; перекрывающаяся область посередине — квадрат со стороной 2 cm (площадь = 2 × 2 = 4 cm²); чистая покрытая площадь = 32 - 4 = 28 cm². | Критерии оценивания: балл выставляется за выбор 28 cm²; отвлекающий вариант 32 cm² проверяет, не забыли ли вычесть площадь перекрытия!","mc","Площадь перекрывающихся фигур (нужно вычесть перекрывающийся квадрат)",{"kind":"overlapping_rects_cross","rectLen":8,"rectWid":2}],[1,"Прямоугольная фоторамка имеет внешние размеры 14 cm в длину и 10 cm в ширину, а внутреннее прямоугольное отверстие для фотографии — 8 cm в длину и 6 cm в ширину. Площадь деревянной рамки (закрашенная часть) равна ______ cm².","92",[],"Площадь большого прямоугольника = 14 × 10 = 140 cm²; Площадь внутреннего пустого отверстия = 8 × 6 = 48 cm²; Закрашенная площадь = 140 - 48 = 92 cm². | Критерии оценивания: балл выставляется за правильный ответ.","fill","Метод вычитания (внешнее минус внутреннее) для площади полой фоторамки",{"kind":"hollow_frame_area","outerL":14,"outerW":10,"innerL":8,"innerW":6}]],"MATH-P4-15-RHOMBUS":[[1,"Согласно включающей классификации четырёхугольников, какой из следующих четырёхугольников является «разновидностью прямоугольника»?","Квадрат",["Ромб","Трапеция","Обычный параллелограмм"],"У квадрата четыре прямых угла, а противоположные стороны равны и параллельны, что полностью соответствует определению прямоугольника. Следовательно, квадрат является разновидностью прямоугольника (а также ромба и параллелограмма). | Критерии оценивания: балл выставляется за выбор «Квадрат».","mc","Включающая иерархия четырёхугольников: квадрат является разновидностью прямоугольника",null],[1,"Какие из следующих свойств являются «общими» для обычного параллелограмма и ромба?\nI. Две пары противоположных сторон равны по длине  II. Две пары противоположных сторон параллельны  III. Все четыре стороны равны по длине","Только I и II",["Только I и III","Только II и III","I, II и III"],"Обе фигуры имеют две пары противоположных сторон, которые параллельны и равны по длине (I и II); однако только у ромба обязательно равны все четыре стороны (III не относится к обычному параллелограмму). | Критерии оценивания: балл выставляется за выбор «Только I и II».","mc","Общие свойства параллелограмма и ромба (выбор I/II/III)",null],[1,"У Цзы Лока есть 3 бамбуковые палочки длиной 5 cm, 5 cm и 8 cm. Чтобы сложить параллелограмм, ему нужна ещё одна бамбуковая палочка длиной ______ cm.","8",[],"Противоположные стороны параллелограмма равны по длине. У него уже есть две палочки по 5 cm и одна палочка 8 cm, поэтому ему нужна ещё одна палочка длиной 8 cm. | Критерии оценивания: балл выставляется за правильный ответ.","fill","Нахождение недостающей палочки-стороны для построения параллелограмма",null],[1,"На сетке 5×5 последовательное соединение четырёх вершин (2, 4), (4, 2), (2, 0) и (0, 2) образует квадрат. Если вместо этого левую и правую вершины сдвинуть внутрь в точки (3, 2) и (1, 2), получится фигура с четырьмя равными сторонами и без прямых углов. Это ______.","ромб",[],"Диагонали делят друг друга пополам под прямым углом, но имеют разную длину (4 единицы по вертикали и 2 единицы по горизонтали). Все четыре наклонные стороны равны, а прямых углов нет, значит это ромб. | Критерии оценивания: балл выставляется за правильный ответ.","fill","Построение ромба на геоборде/сетке (4 равные стороны, без прямых углов)",{"kind":"pinboard_rhombus","grid":5,"points":[[2,4],[4,2],[2,0],[0,2]]}],[1,"У Хоу Хиня есть две деревянные палочки длиной 5 cm и 8 cm. Какую из следующих палочек он должен добавить, чтобы сложить треугольник?","8 cm",["3 cm","13 cm","15 cm"],"Третья сторона должна быть больше разности двух сторон (8 - 5 = 3 cm) и меньше их суммы (8 + 5 = 13 cm), то есть от 4 cm до 12 cm, поэтому подходит 8 cm. | Критерии оценивания: балл выставляется за выбор 8 cm; 3 cm (3+5=8) и 13 cm (5+8=13) лежат на границе и не могут образовать треугольник.","mc","Неравенство треугольника: допустимый диапазон длины третьей стороны",null]],"MATH-P4-16-DISSECT":[[2,"Прикладывая два одинаковых «равнобедренных прямоугольных треугольника» друг к другу равными сторонами, какую из следующих фигур «НЕЛЬЗЯ» получить?","Трапеция",["Квадрат","Параллелограмм","Больший равнобедренный прямоугольный треугольник"],"Прикладывание по гипотенузам даёт квадрат; прикладывание по катетам (сторонам при прямом угле) даёт больший равнобедренный прямоугольный треугольник или параллелограмм; ни при каком расположении нельзя получить трапецию только с одной парой параллельных сторон. | Критерии оценивания: балл выставляется за выбор «Трапеция».","mc","Соединение двух одинаковых равнобедренных прямоугольных треугольников (нельзя получить трапецию)",null],[1,"Если два одинаковых ромба (не являющихся квадратами) соединить вдоль одной стороны, они обязательно образуют ______.","Параллелограмм",["Квадрат","Прямоугольник","Трапеция"],"У ромба противоположные стороны параллельны, а все четыре стороны равны; при прикладывании двух одинаковых ромбов друг к другу верхний/нижний края остаются параллельными и левый/правый края остаются параллельными, образуя параллелограмм. | Критерии оценивания: балл выставляется за выбор «Параллелограмм».","mc","Соединение двух одинаковых ромбов",null],[1,"(a) Из 4 одинаковых равносторонних треугольников можно сложить ______; (b) Из 2 треугольников и 3 прямоугольников можно сложить ______.","(a) треугольная пирамида; (b) треугольная призма",[],"(a) 1 треугольное основание + 3 треугольные боковые грани = треугольная пирамида; (b) 2 треугольных основания + 3 прямоугольные боковые грани = треугольная призма. | Критерии оценивания: по 1 баллу за каждый пропуск.","fill","Определение объёмных фигур по их плоским граням",null],[3,"Фигура справа составлена из 4 одинаковых маленьких равносторонних треугольников, образующих один большой равносторонний треугольник (1 сверху, 3 в нижнем ряду: вершиной вверх слева, перевёрнутый посередине, вершиной вверх справа). Сколько всего «ромбов» можно насчитать в этой фигуре?","3",[],"Перевёрнутый равносторонний треугольник посередине может образовать пару отдельно с «верхним треугольником», с «нижним левым треугольником» и с «нижним правым треугольником», давая 3 ромба в разных положениях! | Критерии оценивания: пропуск наклонных ромбов и ответ 1 или 2 даёт 0 баллов.","fill","Подсчёт всех ромбов в составной треугольной фигуре без пропусков",{"kind":"equilateral_4_count_rhombus","totalSmallTriangles":4}]],"MATH-P4-17-SYMMETRY":[[2,"Какая из следующих плоских фигур «НЕ» является осесимметричной фигурой (то есть имеет 0 осей симметрии)?","Обычный параллелограмм (не прямоугольник и не ромб)",["Прямоугольник","Ромб","Равнобедренная трапеция"],"У прямоугольника 2 оси симметрии, у ромба — 2, а у равнобедренной трапеции — 1. Обычный параллелограмм нельзя согнуть ни по какой прямой так, чтобы две половины полностью совпали, поэтому у него 0 осей симметрии! | Критерии оценивания: балл выставляется за выбор «Обычный параллелограмм»; ловушка №1 на симметрию в экзаменах начальной школы Гонконга!","mc","Обычный параллелограмм имеет 0 осей симметрии",null],[1,"Запишите количество осей симметрии для каждой плоской фигуры: (a) У квадрата ______; (b) У равностороннего треугольника ______; (c) У прямоугольника (не квадрата) ______.","(a) 4; (b) 3; (c) 2",[],"У квадрата 4 (2 средние линии и 2 диагонали); у равностороннего треугольника 3; у прямоугольника только 2 (при сгибании по диагонали половины не совпадают!). | Критерии оценивания: по 1 баллу за каждый пропуск; на (c) часто ошибочно отвечают 4.","fill","Количество осей симметрии у распространённых многоугольников",null],[1,"Какие из следующих английских букв являются осесимметричными фигурами? (Для получения балла все ответы должны быть верными) `A  F  H  M  N  S  T`","A, H, M, T",[],"У A, M и T по 1 вертикальной оси симметрии; у H 2 оси симметрии; у F, N и S нет осей симметрии (примечание: N и S обладают только поворотной симметрией, но не осевой симметрией). | Критерии оценивания: для получения балла все ответы должны быть верными; ученики часто путают поворотную симметрию (N, S) с осевой симметрией.","fill","Определение осесимметричных английских букв; всё или ничего",null]],"MATH-P4-14-COMPASS8":[[1,"Если Сы Ки сейчас смотрит на «юго-восток (SE)», какое направление находится позади неё?","Северо-запад (NW)",["Юго-запад (SW)","Северо-восток (NE)","Запад (W)"],"Восток противоположен западу, а юг противоположен северу, поэтому направление, противоположное юго-востоку (SE), — северо-запад (NW). | Критерии оценивания: балл выставляется за выбор «Северо-запад (NW)».","mc","Противоположные направления среди 8 сторон горизонта",null],[1,"Цзы Лок смотрит на северо-восток (NE). (a) Повернувшись направо на один прямой угол, он будет смотреть на ______; (b) Если вместо этого он повернётся налево на два прямых угла, он будет смотреть на ______.","(a) Юго-восток (SE); (b) Юго-запад (SW)",[],"8 сторон горизонта по часовой стрелке: N → NE → E → SE → S → SW → W → NW. Каждый прямой угол (90°) сдвигает на 2 шага: поворот на 90° направо от NE приводит к SE; поворот на 180° приводит к противоположному направлению SW. | Критерии оценивания: по 1 баллу за каждый пропуск.","fill","Повороты на прямые углы (90°/180° по часовой и против часовой стрелки) по 8-точечному компасу",null],[1,"Посмотрите на карту Парка животных (север вверху; сетка 3×3: верхний ряд «Школа, Зал акул, Театр» | средний ряд «Зал панд, Автовокзал, Туалет» | нижний ряд «Буфет, Зал пингвинов, Почта»):\n(a) Почта находится к ______ от Автовокзала;\n(b) Школа находится к ______ от Автовокзала;\n(c) К юго-западу (SW) от Автовокзала находится ______.","(a) Юго-востоку (SE); (b) Северо-западу (NW); (c) Буфет",[],"Принимая Автовокзал за центр отсчёта: Почта (внизу справа) находится к SE; Школа (вверху слева) — к NW; Буфет (внизу слева) — к SW. | Критерии оценивания: по 1 баллу за каждый пропуск.","fill","Относительное расположение на карте-сетке по 8 сторонам горизонта",{"kind":"grid_map_8dir","northArrow":"up","grid":[["Школа","Зал акул","Театр"],["Зал панд","Автовокзал","Туалет"],["Буфет","Зал пингвинов","Почта"]]}],[2,"На карте-сетке игровой площадки 3×3 (север вверху: верхний ряд «Буфет, Клумба, Теплица» | средний ряд «Точка A, Точка B, Точка C» | нижний ряд «Вход, Точка D, Зал») Саммер стоит к «юго-востоку (SE) от Буфета» и одновременно к «юго-западу (SW) от Теплицы». В какой точке стоит Саммер? ______","Точка B",[],"Диагональ SE от Буфета (вверху слева) проходит через «Точку B, Зал»; диагональ SW от Теплицы (вверху справа) проходит через «Точку B, Вход»; их пересечение — «Точка B». | Критерии оценивания: балл выставляется за правильный ответ.","fill","Нахождение точки пересечения по двум подсказкам направлений компаса",{"kind":"grid_map_8dir","northArrow":"up","grid":[["Буфет","Клумба","Теплица"],["Точка A","Точка B","Точка C"],["Вход","Точка D","Зал"]]}],[2,"Посмотрите на план этажа торгового центра (обратите внимание: стрелка севера N направлена под углом «45° влево вверх»! Сетка 3×3: верхний ряд «Ювелирный, Ресторан, Бутик» | средний ряд «Стойка инфо, Атриум, Одежда» | нижний ряд «Книжный, Туалет, Кафе»):\n(a) Ювелирный находится к ______ от Атриума;\n(b) Ресторан находится к ______ от Атриума;\n(c) Одежда находится к ______ от Атриума.","(a) Северу (N); (b) Северо-востоку (NE); (c) Юго-востоку (SE)",[],"Так как N направлена влево вверх: влево вверх = N, вверх = NE, вправо вверх = E, вправо = SE, вправо вниз = S, вниз = SW, влево вниз = W, влево = NW. Следовательно, Ювелирный (влево вверх) — на N, Ресторан (вверх) — на NE, а Одежда (вправо) — на SE. | Критерии оценивания: по 1 баллу за каждый пропуск; классическая гонконгская ловушка P4 с наклонной стрелкой севера!","fill","Переориентация 8 сторон горизонта при наклонной стрелке севера (45° влево вверх)",{"kind":"grid_map_8dir","northArrow":"up_left","grid":[["Ювелирный","Ресторан","Бутик"],["Стойка инфо","Атриум","Одежда"],["Книжный","Туалет","Кафе"]]}],[2,"На карте района 3×3 (север вверху: верхний ряд «Почта, Парк, Школа» | средний ряд «Книжный, Площадь, Рынок» | нижний ряд «Клиника, Станция, Банк»):\n(a) Книжный находится к юго-западу (SW) от ______;\n(b) Клиника находится к югу (S) от ______.","(a) Парка; (b) Книжного (или Почты)",[],"(a) «Книжный к SW от X» означает, что X находится к NE от Книжного — к NE от Книжного (слева в среднем ряду) находится Парк (посередине в верхнем ряду)!\n(b) Клиника (слева внизу) находится к югу от Книжного (слева в среднем ряду) и Почты (слева вверху). | Критерии оценивания: по 1 баллу за каждый пропуск; частая ошибка в (a) — смотреть на SW от Книжного (обратное направление)!","fill","Обратная формулировка направления: «A находится к SW от ___»",null],[1,"Автобус 45A отправляется от Автовокзала (0, 2), сначала едет на северо-восток (NE) к Парку (1, 1), затем на восток (E) к Торговому центру (2, 1) и наконец на север (N) к Бассейну (2, 0). На «обратном пути» по тому же маршруту от Бассейна обратно к Автовокзалу он едет сначала на ______, затем на ______ и наконец на ______.","Юг (S), Запад (W), Юго-запад (SW)",[],"На каждом участке обратного пути направление ровно противоположное: N → S, E → W, NE → SW. | Критерии оценивания: для получения баллов все три направления должны быть верными.","fill","Обратные направления на многоэтапном автобусном маршруте",{"kind":"bus_route_8dir","northArrow":"up","stops":[{"name":"Автовокзал","pos":[0,2]},{"name":"Парк","pos":[1,1]},{"name":"Торговый центр","pos":[2,1]},{"name":"Бассейн","pos":[2,0]}]}],[3,"На карте нет стрелки севера, но Точка A находится прямо над Точкой B, и известно, что «Точка A находится к юго-востоку (SE) от Точки B». Если Точка C находится прямо справа от Точки B, то Точка C находится к ______ от Точки B.","Юго-западу (SW)",[],"Если направление прямо вверх — это SE, то поворот на 90° по часовой стрелке (прямо вправо) соответствует повороту на 90° по часовой стрелке от SE: SE → S → SW! Значит, Точка C находится к юго-западу (SW) от Точки B. | Критерии оценивания: балл выставляется за правильный ответ; задача повышенного уровня на пространственное вращение.","fill","Определение направления к третьей точке без стрелки севера",null]],"MATH-P4-18-BAR2":[[1,"Посмотрите на горизонтальную столбчатую диаграмму «Закуски, проданные сегодня в буфете» (одно деление обозначает 10 порций): Сэндвич — 30, Сосиска — 20, Крылышки — 60, Сюмай — 70, Рыбные шарики — 100.\n(a) Количество проданных порций Крылышек в ______ раза больше, чем Сэндвичей;\n(b) Сюмай составляют ______ от всех проданных закусок (запишите в несократимом виде).","(a) 2; (b) 1/4",[],"(a) 60 ÷ 30 = 2 раза; (b) Всего = 30 + 20 + 60 + 70 + 100 = 280 порций; Сюмай = 70/280 = 1/4. | Критерии оценивания: отсутствие сокращения в (b) (запись 70/280) снижает баллы.","fill","Чтение горизонтальной столбчатой диаграммы + сокращение дроби",{"kind":"bar_chart","orientation":"horizontal","title":"Закуски, проданные сегодня в буфете","unitPerGrid":10,"items":[{"label":"Сэндвич","value":30},{"label":"Сосиска","value":20},{"label":"Крылышки","value":60},{"label":"Сюмай","value":70},{"label":"Рыбные шарики","value":100}]}],[1,"Посмотрите на столбчатую диаграмму «Любимые предметы учеников» (1 деление обозначает 50 учеников): Китайский — 100, Английский — 50, Математика — 150, Окр. мир — 150, Информатика — 250.\n(a) Сколько всего учеников проголосовало? ______;\n(b) Число учеников, которым нравится Информатика, в ______ раз больше, чем Английский.","(a) 700; (b) 5",[],"(a) 100 + 50 + 150 + 150 + 250 = 700 учеников; (b) 250 ÷ 50 = 5 раз. | Критерии оценивания: по 1 баллу за каждый пропуск.","fill","Столбчатая диаграмма с крупным масштабом (1 деление = 50)",{"kind":"bar_chart","orientation":"vertical","title":"Любимые предметы учеников","unitPerGrid":50,"items":[{"label":"Китайский","value":100},{"label":"Английский","value":50},{"label":"Математика","value":150},{"label":"Окр. мир","value":150},{"label":"Информатика","value":250}]}],[2,"Школа ведёт учёт учеников, записавшихся в кружки: Латиноамериканские танцы — 118, Духовой оркестр — 104, Настольный теннис — 135, Футбол — 109. Если все числа «округлить до ближайших десятков» перед построением столбчатой диаграммы, где 1 деление обозначает 10 учеников:\n(a) Для Настольного тенниса нужно начертить ______ делений; (b) Для Духового оркестра нужно начертить ______ делений.","(a) 14; (b) 10",[],"135 округляется до 140 (140 ÷ 10 = 14 делений); 104 округляется до 100 (100 ÷ 10 = 10 делений). | Критерии оценивания: по 1 баллу за каждый пропуск; у 135 цифра единиц 5, поэтому нужно округлить вверх до 140!","fill","Округление данных до десятков перед построением столбчатой диаграммы",null],[2,"Магазин одежды округляет продажи разных блузок и рубашек «до ближайших десятков» для составления столбчатой диаграммы, на которой показано около 60 проданных женских блузок. Каким могло быть «фактическое» число проданных женских блузок?","64 штуки",["54 штуки","65 штук","49 штук"],"Числа, округляющиеся до 60 с точностью до десятков, лежат от 55 до 64: 54 → 50, 65 → 70, 49 → 50; только 64 штуки округляются до 60. | Критерии оценивания: балл выставляется за выбор «64 штуки».","mc","Определение возможных фактических значений по округлённому значению на столбчатой диаграмме (60)",null],[1,"Напитки, проданные торговым автоматом за последний час: Яблочный сок — 5 пакетов, Апельсиновый сок — 6 пакетов, Хризантемовый чай (Хриз. чай) — 3 пакета, Виноградный сок — 4 пакета, Зелёный чай — 2 пакета.\n(a) Сколько пакетов «сока» было продано за последний час? ______;\n(b) Сок составил ______ от всех проданных напитков (запишите в несократимом виде).","(a) 15; (b) 3/4",[],"(a) К сокам относятся Яблочный сок, Апельсиновый сок и Виноградный сок: 5 + 6 + 4 = 15 пакетов (чаи не учитываем); (b) Всего напитков = 20 пакетов, поэтому 15/20 = 3/4. | Критерии оценивания: включение Хризантемового чая или Зелёного чая в соки неверно; отсутствие сокращения в (b) снижает баллы.","fill","Отбор категорий перед суммированием (считать только соки, исключая чаи)",{"kind":"bar_chart","orientation":"vertical","title":"Напитки, проданные торговым автоматом (за последний час)","unitPerGrid":1,"items":[{"label":"Яблочный сок","value":5},{"label":"Апельсиновый сок","value":6},{"label":"Хриз. чай","value":3},{"label":"Виноградный сок","value":4},{"label":"Зелёный чай","value":2}]}],[1,"Посмотрите на столбчатую диаграмму «Ежемесячные сбережения четырёх учеников» (1 деление обозначает $20): Алекс $120, Хлоя $160, Райан $90 (4.5 деления), Соня $140.\n(a) Алекс и Хлоя вместе отложили $______;\n(b) Райан отложил на $______ меньше, чем Соня.","(a) 280; (b) 50",[],"(a) 120 + 160 = $280; (b) 140 - 90 = $50. | Критерии оценивания: по 1 баллу за каждый пропуск.","fill","Столбчатая диаграмма с ценой деления $20 и чтением половины деления ($90)",{"kind":"bar_chart","orientation":"vertical","title":"Ежемесячные сбережения четырёх учеников","unitPerGrid":20,"items":[{"label":"Алекс","value":120},{"label":"Хлоя","value":160},{"label":"Райан","value":90},{"label":"Соня","value":140}]}],[3,"Продолжая задачу по данным диаграммы магазина одежды: фактические продажи составили 68 мужских рубашек и 54 женских блузок. Каждая картонная коробка вмещает не более 8 изделий. Чтобы упаковать все мужские рубашки для доставки, понадобится не менее ______ картонных коробок.","9",[],"Упаковываем только мужские рубашки (54 женские блузки — лишнее условие): 68 ÷ 8 = 8 (коробок) … 4 (изделия). Для оставшихся 4 изделий нужна ещё 1 коробка, поэтому понадобится не менее 8 + 1 = 9 коробок. | Критерии оценивания: прибавление женских блузок или отсутствие округления в большую сторону (ответ 8) даёт 0 баллов.","fill","Данные столбчатой диаграммы с лишним условием + логика округления остатка в большую сторону",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P4"][tid] = B["P4"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P4"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "ru") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
