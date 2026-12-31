(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['ru']=r.LM_MATH_BANKS_BY_LANG['ru']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 6 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
  var B = root.LM_MATH_BANKS_BY_LANG['ru'];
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
      return H.mkQ(1, 'Вычисли: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(q), [H.fmt(q / 10), H.fmt(q * 10), H.fmt(q + 2)],
        'Умножим делимое и делитель на 10, чтобы получить деление целых чисел: ' + H.fmt(a * 10) + ' ÷ ' + H.fmt(d * 10) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數除以一位小數
      var d = H.pick([0.3, 0.6, 0.7, 0.9]);
      var q = H.rd(H.ri(12, 48) / 10, 1);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, 'Вычисли: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(q), [H.fmt(q * 10), H.fmt(q / 10), H.fmt(H.rd(q + 0.5, 1))],
        'Сдвинем десятичную точку вправо на 1 знак у обоих чисел: ' + H.fmt(a * 10) + ' ÷ ' + H.fmt(d * 10) + ' = ' + H.fmt(q) + '。', { mode: 'fill' });
    },
    function () { // T03 小數除以兩位小數
      var d = H.pick([0.12, 0.15, 0.25, 0.35]);
      var q = H.ri(6, 28);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, 'Вычисли: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', String(q), [H.fmt(q / 10), String(q * 10), String(q + 4)],
        'В делителе 2 знака после точки — умножим делимое и делитель на 100: ' + H.fmt(a * 100) + ' ÷ ' + H.fmt(d * 100) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 商中間補 0（小數除法常考位值）
      var d = H.pick([4, 5, 6, 8]);
      var q = H.rd(H.ri(2, 6) + H.ri(1, 9) / 100, 2); // e.g. 3.04
      var a = H.rd(d * q, 2);
      var noZero = H.fmt(Math.floor(q) + (Math.round((q % 1) * 100)) / 10, 1);
      return H.mkQ(1, 'Вычисли: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', q.toFixed(2), [noZero, H.fmt(q * 10, 1), H.fmt(H.rd(q + 0.1, 2), 2)],
        'В разряде десятых не хватает для деления — нужно поставить «0», нельзя пропускать десятые и писать ' + noZero + ', правильное частное равно ' + q.toFixed(2) + '。', { mode: 'mc' });
    },
    function () { // T05 近似值（取至小數點後兩個位）
      var a = H.ri(11, 29);
      var d = H.pick([3, 6, 7]);
      if (a % d === 0) a += 1;
      var ans = (a / d).toFixed(2);
      var trunc = (Math.floor((a / d) * 100) / 100).toFixed(2);
      return H.mkQ(1, 'Вычислите ' + a + ' ÷ ' + d + ' (округлите ответ до сотых):', ans,
        [trunc === ans ? (Number(ans) + 0.01).toFixed(2) : trunc, (a / d).toFixed(1), (Number(ans) + 0.1).toFixed(2)],
        'Делим до третьего знака после точки (' + (a / d).toFixed(3) + '), затем округляем до сотых и получаем ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 小數四則混合（先除後加）
      var d = H.pick([0.5, 0.4, 0.8]);
      var q = H.ri(6, 18);
      var a = H.rd(d * q, 2);
      var b = H.rd(H.ri(15, 65) / 10, 1);
      var ans = H.rd(b + q, 1);
      return H.mkQ(1, 'Вычисли: ' + H.fmt(b) + ' + ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(ans),
        [H.fmt(H.rd((b + a) / d, 1)), H.fmt(H.rd(ans + 1, 1)), H.fmt(H.rd(q - b, 1))],
        'По правилу порядка действий (сначала умножение и деление, затем сложение и вычитание) сначала вычислим ' + H.fmt(a) + ' ÷ ' + d + ' = ' + q + ', затем прибавим ' + H.fmt(b) + ' равно ' + H.fmt(ans) + '。', { mode: 'fill' });
    },
    function () { // T07 括號優先的小數混合運算
      var a = H.rd(H.ri(45, 95) / 10, 1);
      var b = H.rd(H.ri(11, 35) / 10, 1);
      var diff = H.rd(a - b, 1);
      var d = H.pick([0.2, 0.5]);
      var ans = H.rd(diff / d, 1);
      return H.mkQ(1, 'Вычислите: (' + H.fmt(a) + ' − ' + H.fmt(b) + ') ÷ ' + d + ' = ?', H.fmt(ans),
        [H.fmt(H.rd(a - b / d, 1)), H.fmt(H.rd(ans / 10, 2)), H.fmt(H.rd(diff * d, 2))],
        'Сначала вычислите в скобках: ' + H.fmt(a) + ' − ' + H.fmt(b) + ' = ' + H.fmt(diff) + ', затем разделите на ' + d + ' равно ' + H.fmt(ans) + '。', { mode: 'fill' });
    },
    function () { // T08 飲品平分應用（升）
      var nm = H.pick(H.NAMES);
      var cap = H.pick([0.25, 0.3, 0.35, 0.4]);
      var cups = H.ri(6, 15);
      var total = H.rd(cap * cups, 2);
      return H.mkQ(1, nm + ' Разбей ' + H.fmt(total) + ' л сока разлили поровну в стаканы вместимостью ' + cap + ' л каждый. Сколько полных стаканов получилось?',
        cups + ' стак.', [(cups - 1) + ' стак.', (cups + 2) + ' стак.', (cups * 10) + ' стак.'],
        'Выражение: ' + H.fmt(total) + ' ÷ ' + cap + ' = ' + cups + ' (стак.).', { mode: 'word' });
    },
    function () { // T09 購買單價計算（港元）
      var nm = H.pick(H.ADULTS);
      var item = H.pick(H.ITEMS_STATIONERY);
      var qty = H.ri(4, 9);
      var unit = H.rd(H.ri(35, 125) / 10, 1);
      var total = H.rd(unit * qty, 1);
      return H.mkQ(1, nm + ' Между днями: ' + H.pick(H.SHOPS) + ' Купили ' + qty + ' одинаковых (' + item + ', всего заплатили ' + H.money(total) + ', в среднем за 1 шт. ' + item + ')?',
        H.money(unit), [H.money(unit + 0.5), H.money(unit * 10), H.money(H.rd(total - qty, 1))],
        'Цена за шт. = общая стоимость ÷ количество = ' + H.fmt(total) + ' ÷ ' + qty + ' = ' + H.money(unit) + '。', { mode: 'word' });
    },
    function () { // T10 絲帶剪段（整除）
      var lenEach = H.pick([0.45, 0.6, 0.75, 0.8]);
      var segs = H.ri(5, 14);
      var total = H.rd(lenEach * segs, 2);
      return H.mkQ(1, 'На уроке труда есть лента длиной ' + H.fmt(total) + ' м; каждые ' + lenEach + ' м отрезали на один бантик. Сколько всего отрезков получится?',
        segs + ' кусочков', [(segs + 1) + ' кусочков', (segs - 2) + ' кусочков', (segs * 10) + ' кусочков'],
        'Количество отрезков = ' + H.fmt(total) + ' ÷ ' + lenEach + ' = ' + segs + ' (отр.).', { mode: 'fill' });
    },
    function () { // T11 商的大小規律判斷（概念選擇）
      var a = H.rd(H.ri(24, 88) / 10, 1);
      return H.mkQ(1, 'Результат какого из следующих выражений больше ' + H.fmt(a) + '?',
        H.fmt(a) + ' ÷ 0.8',
        [H.fmt(a) + ' ÷ 1.2', H.fmt(a) + ' × 0.8', H.fmt(a) + ' ÷ 2.5'],
        'При делении положительного числа на положительную десятичную дробь меньше 1 (например, 0.8) частное больше исходного числа; при делении на число больше 1 или умножении на число меньше 1 результат уменьшается.', { mode: 'mc' });
    },
    function () { // T12 小數點等值變換（概念選擇）
      var a = H.rd(H.ri(14, 68) / 10, 1);
      var b = H.pick([0.12, 0.16, 0.24, 0.32]);
      return H.mkQ(1, 'Частное какого из следующих выражений равно частному « ' + H.fmt(a) + ' ÷ ' + b + ' »?',
        H.fmt(a * 100) + ' ÷ ' + H.fmt(b * 100),
        [H.fmt(a * 10) + ' ÷ ' + H.fmt(b * 100), H.fmt(a * 100) + ' ÷ ' + H.fmt(b * 10), H.fmt(a) + ' ÷ ' + H.fmt(b * 100)],
        'Основное свойство деления: делимое и делитель нужно умножить на одно и то же число (на 100), чтобы частное не изменилось.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 餘數邏輯（去尾法：最多可裝滿）＋ 問餘下多少（注意小數點位置！）
      var cap = H.pick([0.4, 0.6, 0.8]);
      var full = H.ri(6, 14);
      var rem = H.rd(H.pick([0.1, 0.2, 0.3]), 1);
      if (rem >= cap) rem = 0.2;
      var total = H.rd(cap * full + rem, 2);
      return H.mkQ(2, H.pick(H.ADULTS) + ' Разбей ' + H.fmt(total) + ' л соевого молока разливают по ' + cap + ' л в каждую бутылку. Сколько полных бутылок получится самое большее и сколько литров соевого молока останется?',
        full + ' бут., останется ' + H.fmt(rem) + ' л',
        [full + ' бут., останется ' + H.fmt(rem * 10) + ' л', (full + 1) + ' бут., останется 0 л', (full - 1) + ' бут., останется ' + H.fmt(H.rd(rem + cap, 1)) + ' л'],
        'С отбрасыванием остатка получится не более ' + full + ' бут.; частая ошибка: после перевода в целые числа забыли вернуть десятичную точку в остатке и ошибочно записали остаток ' + H.fmt(rem * 10) + ' л! Правильный остаток — ' + H.fmt(total) + ' − ' + cap + ' × ' + full + ' = ' + H.fmt(rem) + ' л.',
        { mode: 'mc', trap: 'Возврат десятичной точки в остатке при делении десятичных дробей' });
    },
    function () { // T14 餘數邏輯（進一法：最少需要多少個盒）
      var cap = H.pick([0.45, 0.6, 0.75]);
      var full = H.ri(5, 11);
      var extra = H.rd(cap * 0.4, 2);
      var total = H.rd(cap * full + extra, 2);
      var need = full + 1;
      return H.mkQ(2, 'В супермаркете ' + H.fmt(total) + ' кг орехов расфасовывают в пакеты; в один пакет помещается не более ' + cap + ' кг. Какое наименьшее число пакетов понадобится, чтобы упаковать все орехи?',
        need + ' шт.', [full + ' шт.', (need + 1) + ' шт.', (full - 1) + ' шт.'],
        H.fmt(total) + ' ÷ ' + cap + ' = ' + full + ' пак., остаток ' + H.fmt(extra) + ' кг; для оставшихся орехов понадобится ещё 1 пакет (округление с избытком), поэтому нужно минимум ' + need + ' шт.',
        { mode: 'word', trap: 'Логика остатка: округление в большую сторону' });
    },
    function () { // T15 單位混用陷阱（升與毫升 / 米與厘米）
      var totalL = H.rd(H.ri(18, 42) / 10, 1);
      var cupMl = H.pick([200, 250, 300]);
      var full = Math.floor((totalL * 1000) / cupMl);
      return H.mkQ(2, H.pick(H.NAMES) + ' Есть большой кувшин лимонного чая объёмом ' + H.fmt(totalL) + ' л. Если в каждый стакан наливать по ' + cupMl + ' мл, сколько полных стаканов получится самое большее?',
        full + ' стак.', [Math.floor(totalL / cupMl) + ' стак.', (full + 1) + ' стак.', (full * 10) + ' стак.'],
        'Сначала нужно привести к одной единице измерения: ' + H.fmt(totalL) + ' л = ' + Math.round(totalL * 1000) + ' мл (или ' + cupMl + ' мл = ' + (cupMl / 1000) + ' л), затем разделить с отбрасыванием остатка и получить ' + full + ' стак.',
        { mode: 'fill', trap: 'Смешение единиц измерения: литры и миллилитры' });
    },
    function () { // T16 隱藏數量陷阱（一打 / 半打 ＋ 找回）
      var nm = H.pick(H.NAMES);
      var unit = H.rd(H.ri(22, 48) / 10, 1);
      var cost = H.rd(unit * 12, 1);
      var pay = Math.ceil(cost / 50) * 50;
      if (pay === cost) pay += 50;
      var change = H.rd(pay - cost, 1);
      return H.mkQ(2, nm + ' покупает дюжину одинаковых шариковых ручек и платит купюрой в ' + pay + ' руб., продавец даёт сдачу ' + H.money(change) + '. Сколько рублей стоит одна ручка в среднем? (Запишите выражение со скобками.)',
        H.money(unit), [H.money(H.rd(pay / 12, 1)), H.money(H.rd(cost / 6, 1)), H.money(H.rd(unit + 1, 1))],
        'Скрытое количество: «дюжина = 12 шт.». Выражение: (' + pay + ' − ' + H.fmt(change) + ') ÷ 12 = ' + H.fmt(cost) + ' ÷ 12 = ' + H.money(unit) + '。',
        { mode: 'word', trap: 'Скрытое количество (дюжина = 12) + сдача' });
    },
    function () { // T17 逆向倍數比較（A 是 B 的 1.5/2.5 倍，求 B）
      var p = H.pickTwo(H.NAMES);
      var mult = H.pick([1.5, 2.5, 1.2, 1.6]);
      var b = H.rd(H.ri(15, 40) / 10, 1);
      var a = H.rd(b * mult, 2);
      return H.mkQ(2, p[0] + ': по данным взвешивания, её багаж весит ' + H.fmt(a) + ' кг; по сравнению с багажом (' + p[1] + ') он тяжелее в ' + mult + ' раз(а). ' + p[1] + ': сколько кг весит этот багаж?',
        H.fmt(b) + ' кг', [H.fmt(H.rd(a * mult, 2)) + ' кг', H.fmt(H.rd(a - mult, 2)) + ' кг', H.fmt(H.rd(b + 1, 1)) + ' кг'],
        'Обратное сравнение кратности: известно, что большее значение (' + H.fmt(a) + ') больше меньшего в ' + mult + ' раз(а); чтобы найти меньшее, нужно разделить: ' + H.fmt(a) + ' ÷ ' + mult + ' = ' + H.fmt(b) + ' кг (не умножайте автоматически, увидев «в ... раз»).',
        { mode: 'fill', trap: 'Обратное сравнение кратности' });
    },
    function () { // T18 多餘資訊干擾（價目表混入無關項目）
      var nm = H.pick(H.NAMES);
      var each = H.rd(H.ri(35, 75) / 10, 1);
      var qty = H.ri(4, 8);
      var total = H.rd(each * qty, 1);
      var extraPrice = H.rd(H.ri(125, 245) / 10, 1);
      return H.mkQ(2, 'В пекарне каждая упаковка печенья весит 0.25 кг, коробка шоколада стоит ' + H.money(extraPrice) + '。' + nm + ' Купили ' + qty + ' уп. печенья, общая сумма оплаты — ' + H.money(total) + '. Сколько рублей в среднем стоит одна упаковка печенья?',
        H.money(each), [H.money(H.rd(total / 0.25, 1)), H.money(H.rd((total + extraPrice) / qty, 1)), H.money(H.rd(each + 0.5, 1))],
        '«0.25 кг» и «цена шоколада» — лишние данные. Сразу делим общую сумму на число упаковок: ' + H.fmt(total) + ' ÷ ' + qty + ' = ' + H.money(each) + '。',
        { mode: 'fill', trap: 'Лишние данные (отвлекающая информация)' });
    },

    // --- Stage 3: 2 種高階思維／呈分試挑戰 ---
    function () { // T19 比較兩款包裝「哪款較划算」（單價比較＋節省金額）
      var priceA = H.rd(H.ri(18, 28) * 1.2, 1); // 6盒裝
      var unitA = H.rd(priceA / 6, 2);
      var unitB = H.rd(unitA - H.pick([0.3, 0.4, 0.5]), 2);
      var priceB = H.rd(unitB * 8, 2);
      var diff = H.rd(unitA - unitB, 2);
      return H.mkQ(3, 'В супермаркете продаётся свежее молоко одной марки в двух упаковках: упаковка А (6 пакетов) стоит ' + H.money(priceA) + ', а упаковка Б (8 пакетов) стоит ' + H.money(priceB) + '. Сколько рублей в среднем можно сэкономить на каждом пакете, если купить более дешёвый вариант?',
        H.money(diff), [H.money(H.rd(Math.abs(priceB - priceA), 2)), H.money(unitB), H.money(H.rd(diff * 2, 2))],
        'Упаковка А за 1 пакет: ' + H.fmt(priceA) + ' ÷ 6 = ' + H.money(unitA) + '; упаковка Б за 1 пакет: ' + H.fmt(priceB) + ' ÷ 8 = ' + H.money(unitB) + '; экономия на 1 пакете: ' + H.fmt(unitA) + ' − ' + H.fmt(unitB) + ' = ' + H.money(diff) + '。',
        { mode: 'word', trap: 'Сравнение цены за штуку в разных упаковках' });
    },
    function () { // T20 兩段式餘料再分裝（先扣已用再除）
      var nm = H.pick(H.ADULTS);
      var total = H.rd(H.ri(52, 88) / 10, 1);
      var used = H.rd(H.ri(12, 24) / 10, 1);
      var rem = H.rd(total - used, 1);
      var pack = 0.4;
      var bags = Math.floor(rem / pack + 1e-9);
      var left = H.rd(rem - bags * pack, 2);
      return H.mkQ(3, nm + ' имела ' + H.fmt(total) + ' кг муки; на выпечку торта израсходовали ' + H.fmt(used) + ' кг, а остаток расфасовали в пакетики по 0.4 кг. Сколько полных пакетиков получится самое большее и сколько килограммов муки останется?',
        bags + ' пак., останется ' + H.fmt(left) + ' кг',
        [(bags + 1) + ' пак., останется 0 кг', bags + ' пак., останется ' + H.fmt(H.rd(left * 10, 1)) + ' кг', Math.floor(total / pack) + ' пак., останется ' + H.fmt(left) + ' кг'],
        'Сначала вычтем израсходованное: ' + H.fmt(total) + ' − ' + H.fmt(used) + ' = ' + H.fmt(rem) + ' кг; затем разделим: ' + H.fmt(rem) + ' ÷ 0.4 = ' + bags + ' пак., остаток ' + H.fmt(left) + ' кг.',
        { mode: 'word', trap: 'Сначала вычитание, затем деление + восстановление точки в остатке' });
    }
  ];

  // =========================================================================
  // 02. MATH-P6-02-PCT1：百分數認識及與小數、分數互化（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-02-PCT1'] = [
    function () { // T01 兩位百分數化小數
      var p = H.pick([18, 24, 36, 45, 62, 78, 84, 95]);
      return H.mkQ(1, 'Разбей ' + p + '% в десятичную дробь:', H.fmt(p / 100, 2), [H.fmt(p / 10, 1), H.fmt(p / 1000, 3), String(p)],
        'Уберите «%» и сдвиньте десятичную точку влево на 2 знака: ' + p + '% = ' + H.fmt(p / 100, 2) + '。', { mode: 'fill' });
    },
    function () { // T02 小數化百分數
      var d = H.pick([0.15, 0.34, 0.56, 0.72, 0.85, 0.92]);
      return H.mkQ(1, 'Переведите десятичную дробь ' + d + ' в проценты:', Math.round(d * 100) + '%', [H.fmt(d * 10) + '%', Math.round(d * 1000) + '%', d + '%'],
        'Сдвиньте десятичную точку вправо на 2 знака и допишите «%»: ' + d + ' × 100% = ' + Math.round(d * 100) + '%。', { mode: 'fill' });
    },
    function () { // T03 常見分數化百分數
      var pair = H.pick([[1, 4, 25], [3, 4, 75], [2, 5, 40], [3, 5, 60], [4, 5, 80], [3, 20, 15], [7, 20, 35], [9, 25, 36]]);
      return H.mkQ(1, 'Переведите дробь ' + pair[0] + '/' + pair[1] + ' в проценты:', pair[2] + '%',
        [(pair[2] + 5) + '%', (pair[0] * 10) + '%', (100 - pair[2]) + '%'],
        pair[0] + '/' + pair[1] + ' × 100% = ' + pair[2] + '%。', { mode: 'fill' });
    },
    function () { // T04 百分數化最簡分數
      var p = H.pick([15, 24, 35, 45, 64, 72, 85]);
      var ans = H.frac(p, 100);
      return H.mkQ(1, 'Разбей ' + p + '% в обыкновенную дробь (ответ сократите до несократимой дроби):', ans,
        [p + '/100', H.frac(100 - p, 100), p + '/10'],
        p + '% = ' + p + '/100; разделим числитель и знаменатель на НОД ' + H.gcd(p, 100) + ', после сокращения получаем ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 八分之幾化百分數（必背 12.5% 倍數）
      var n = H.pick([1, 3, 5, 7]);
      var pct = H.rd((n * 100) / 8, 1);
      return H.mkQ(1, 'Переведите дробь ' + n + '/8 в проценты:', H.fmt(pct) + '%',
        [(n * 12) + '%', H.fmt(pct + 10) + '%', H.fmt(pct / 10, 2) + '%'],
        'Помните, что 1/8 = 12.5%, поэтому ' + n + '/8 = ' + n + ' × 12.5% = ' + H.fmt(pct) + '%。', { mode: 'mc' });
    },
    function () { // T06 帶分數化百分數（大於 100%）
      var w = H.ri(1, 3);
      var pair = H.pick([[1, 4, 25], [1, 2, 50], [3, 4, 75], [2, 5, 40], [3, 5, 60]]);
      var pct = w * 100 + pair[2];
      return H.mkQ(1, 'Переведите смешанное число ' + w + ' целых ' + pair[0] + '/' + pair[1] + ' в проценты:', pct + '%',
        [(w * 10 + pair[2]) + '%', pair[2] + '%', (pct + 10) + '%'],
        'Целая часть ' + w + ' = ' + (w * 100) + '%, плюс ' + pair[0] + '/' + pair[1] + ' = ' + pair[2] + '%, всего ' + pct + '%。', { mode: 'fill' });
    },
    function () { // T07 大於 1 的小數化百分數
      var d = H.pick([1.05, 1.2, 1.35, 2.08, 2.4, 3.15]);
      var pct = Math.round(d * 100);
      return H.mkQ(1, 'Переведите десятичную дробь ' + d + ' в проценты:', pct + '%',
        [H.fmt(d * 10) + '%', (pct % 100) + '%', (pct * 10) + '%'],
        d + ' × 100% = ' + pct + '% (сдвигаем десятичную точку вправо на 2 знака).', { mode: 'fill' });
    },
    function () { // T08 含小數的百分數化小數（例如 37.5%）
      var p = H.pick([12.5, 37.5, 62.5, 87.5, 4.5, 6.5]);
      var ans = H.fmt(p / 100, 4);
      return H.mkQ(1, 'Разбей ' + p + '% в десятичную дробь:', ans,
        [H.fmt(p / 10, 3), H.fmt(p / 1000, 5), String(p)],
        'Перенесите десятичную точку на два знака влево: ' + p + '% = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 百格圖陰影比例概念
      var shaded = H.ri(18, 86);
      return H.mkQ(1, 'В сетке из 100 одинаковых клеток закрашено ' + shaded + ' клеток. Какой процент всей фигуры составляет незакрашенная часть?',
        (100 - shaded) + '%', [shaded + '%', (shaded - 10) + '%', (100 - shaded) + '/10'],
        'Внимательно прочтите вопрос о «незакрашенной части»: 100 − ' + shaded + ' = ' + (100 - shaded) + ' клеток, то есть составляет ' + (100 - shaded) + '%。', { mode: 'mc' });
    },
    function () { // T10 整數與百分數互化（1 = 100%）
      var k = H.ri(2, 6);
      return H.mkQ(1, 'Заняв 1 у целого числа ' + k + ' в процентах равно:', (k * 100) + '%', [k + '%', (k * 10) + '%', (k * 1000) + '%'],
        '1 = 100%, поэтому ' + k + ' = ' + (k * 100) + '%。', { mode: 'mc' });
    },
    function () { // T11 百分數加減基本運算
      var a = H.ri(25, 65);
      var b = H.ri(12, 30);
      var ans = a + b;
      return H.mkQ(1, 'Вычисли: ' + a + '% + ' + b + '% = ?', ans + '%', [(a - b) + '%', H.fmt(ans / 100, 2) + '%', (ans + 10) + '%'],
        'Поскольку оба числа в процентах, их можно сложить напрямую: ' + a + '% + ' + b + '% = ' + ans + '%。', { mode: 'fill' });
    },
    function () { // T12 1 減去百分數
      var p = H.pick([18, 27, 34, 46, 58, 63, 72]);
      return H.mkQ(1, 'Вычислите: 1 − ' + p + '% = ? (Ответ выразите в процентах)', (100 - p) + '%',
        [(p - 1) + '%', (90 - p) + '%', H.fmt((100 - p) / 100, 2) + '%'],
        'Сначала переведём 1 в 100%, 100% − ' + p + '% = ' + (100 - p) + '%。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 個位百分數化小數（漏補十分位 0 的經典陷阱）
      var p = H.ri(2, 9);
      var ans = '0.0' + p;
      return H.mkQ(2, 'Сколько получится, если однозначный процент « ' + p + '%» перевести в десятичную дробь?', ans,
        ['0.' + p, '0.00' + p, String(p)],
        'Частая ловушка: ' + p + '% = ' + p + '/100 = 0.0' + p + ', ни в коем случае не сдвигайте только на один знак (не пишите 0. ' + p + '(0.' + p + ' означает ' + (p * 10) + '%)。',
        { mode: 'mc', trap: 'Сдвиг десятичной точки и дописывание 0 для однозначных процентов' });
    },
    function () { // T14 小於 1% 的百分數化小數（例如 0.5% = 0.005）
      var p = H.pick([0.2, 0.4, 0.5, 0.8]);
      var ans = H.fmt(p / 100, 3);
      return H.mkQ(2, 'Разбей ' + p + '% в десятичную дробь:', ans,
        [H.fmt(p / 10, 2), String(p), H.fmt(p / 1000, 4)],
        'Переносим десятичную точку на два знака влево: ' + p + '% = ' + ans + ' (не путайте с ' + H.fmt(p / 10, 2) + ')。',
        { mode: 'fill', trap: 'Меньше 1% в десятичную дробь: дописываем два нуля' });
    },
    function () { // T15 除不盡分數化百分數（以帶分數表示，約至最簡）
      var pair = H.pick([[1, 3, '33 1/3%'], [2, 3, '66 2/3%'], [1, 6, '16 2/3%'], [5, 6, '83 1/3%'], [1, 7, '14 2/7%']]);
      return H.mkQ(2, 'Переведите дробь ' + pair[0] + '/' + pair[1] + ' переведите в проценты (в виде смешанного числа, сократив до несократимой дроби):', pair[2],
        ['33%', '66%', '16 4/6%'],
        pair[0] + '/' + pair[1] + ' × 100% = ' + (pair[0] * 100) + '/' + pair[1] + '% = ' + pair[2] + ' (дробную часть обязательно сократите до несократимой).',
        { mode: 'fill', trap: 'Перевод дроби в проценты (смешанное число, сократить)' });
    },
    function () { // T16 分數、小數、百分數混合排序（全對才給分！）
      var pack = H.pick([
        { arr: ['0.62', '5/8', '60%'], sorted: '60% < 0.62 < 5/8', w1: '60% < 5/8 < 0.62', w2: '0.62 < 60% < 5/8', w3: '5/8 < 0.62 < 60%', note: 'Переведём всё в проценты: 60% < 62% < 62.5% (5/8)' },
        { arr: ['7/20', '38%', '0.308'], sorted: '0.308 < 7/20 < 38%', w1: '7/20 < 0.308 < 38%', w2: '0.308 < 38% < 7/20', w3: '38% < 7/20 < 0.308', note: 'Переведём всё в проценты: 30.8% < 35% (7/20) < 38%' },
        { arr: ['1.08', '1 1/5', '115%'], sorted: '1.08 < 115% < 1 1/5', w1: '1.08 < 1 1/5 < 115%', w2: '115% < 1.08 < 1 1/5', w3: '1 1/5 < 115% < 1.08', note: 'Переведём всё в проценты: 108% < 115% < 120% (1 1/5)' }
      ]);
      return H.mkQ(2, 'Запиши число « ' + pack.arr.join(', ') + ' » в порядке возрастания (балл ставится только за весь верный порядок):', pack.sorted,
        [pack.w1, pack.w2, pack.w3], pack.note + ', затем расставьте их по порядку в исходной записи.',
        { mode: 'mc', trap: 'Сортировка дробей, десятичных дробей и процентов (засчитывается только полностью)' });
    },
    function () { // T17 含小數的百分數化最簡分數（例如 12.5% = 1/8, 37.5% = 3/8）
      var pair = H.pick([[12.5, '1/8'], [37.5, '3/8'], [62.5, '5/8'], [87.5, '7/8'], [2.5, '1/40'], [7.5, '3/40']]);
      return H.mkQ(2, 'Разбей ' + pair[0] + '% переведите в несократимую дробь:', pair[1],
        [pair[0] + '/100', '1/4', '3/20'],
        pair[0] + '% = ' + (pair[0] * 10) + '/1000, сократив числитель и знаменатель до несократимой дроби, получаем ' + pair[1] + '。',
        { mode: 'fill', trap: 'Расширение десятичного процента и сокращение дроби' });
    },
    function () { // T18 概念判斷：哪一個數與指定值「不相等」（反問陷阱！）
      var pack = H.pick([
        { q: '3/4', eq: ['75%', '0.75', '15/20'], neq: '7.5%' },
        { q: '2/5', eq: ['40%', '0.4', '4/10'], neq: '0.04' },
        { q: '1 1/4', eq: ['125%', '1.25', '5/4'], neq: '12.5%' }
      ]);
      return H.mkQ(2, 'Какое из следующих чисел при сравнении с « ' + pack.q + ' » [НЕ РАВНО] ему?', pack.neq, pack.eq,
        'Обратите внимание на [НЕ РАВНО]! ' + pack.eq.join(', ') + ' все равны ' + pack.q + ', и только ' + pack.neq + ' не равно.',
        { mode: 'mc', trap: 'Ловушка с отрицанием «не равно»' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 找介乎兩數之間的百分數
      var lo = H.pick([['1/3', 33.33], ['3/8', 37.5], ['5/8', 62.5]]);
      var ans = lo[0] === '1/3' ? '35%' : (lo[0] === '3/8' ? '39%' : '65%');
      var hi = lo[0] === '1/3' ? '0.38' : (lo[0] === '3/8' ? '2/5' : '0.68');
      return H.mkQ(3, 'Какой из следующих процентов находится между ' + lo[0] + ' и ' + hi + ' ?', ans,
        [lo[0] === '1/3' ? '32%' : '36%', lo[0] === '1/3' ? '38.5%' : '70%', '3.5%'],
        'Переведём обе границы в проценты для сравнения: ' + lo[0] + ' ≈ ' + lo[1] + '%，' + hi + ' = ' + (hi === '2/5' ? '40%' : Math.round(parseFloat(hi) * 100) + '%') + ', и только ' + ans + ' попадает в этот промежуток.',
        { mode: 'mc', trap: 'Оценка попадания в промежуток' });
    },
    function () { // T20 帶分數與百分數混合算式（先統一形式再計）
      var w = H.pick([1, 2]);
      var p = H.pick([25, 40, 60, 75]);
      var addDec = H.pick([0.2, 0.35, 0.5]);
      var ansPct = Math.round((w + p / 100 + addDec) * 100);
      return H.mkQ(3, 'Вычисли: ' + w + ' целых ' + H.frac(p, 100) + ' + ' + addDec + ' − 50% = ? (Ответ выразите в процентах)',
        (ansPct - 50) + '%', [(ansPct + 50) + '%', (ansPct - 5) + '%', H.fmt((ansPct - 50) / 100, 2) + '%'],
        'Переведём всё в проценты и вычислим: ' + (w * 100 + p) + '% + ' + Math.round(addDec * 100) + '% − 50% = ' + (ansPct - 50) + '%。',
        { mode: 'word', trap: 'Смешанные вычисления с дробями, десятичными дробями и процентами' });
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
      return H.mkQ(1, H.pick(H.CLUBS) + ' Всего в команде ' + tot + ' чел., из них старшеклассники составляют ' + pct + '%. Сколько старшеклассников в команде?',
        H.fmt(ans) + ' чел.', [H.fmt(tot - ans) + ' чел.', H.fmt(ans + 10) + ' чел.', H.fmt(H.rd(tot / pct, 1)) + ' чел.'],
        'Часть = Всего × Процент = ' + tot + ' × ' + pct + '% = ' + H.fmt(ans) + ' чел.', { mode: 'fill' });
    },
    function () { // T02 求 A 佔 B 的百分之幾
      var tot = H.pick([25, 40, 50, 80, 200]);
      var part = H.rd((tot * H.pick([20, 30, 35, 45, 60, 75])) / 100, 0);
      var pct = H.rd((part / tot) * 100, 1);
      return H.mkQ(1, 'В 6 классе всего ' + tot + ' учеников, сегодня ' + part + ' чел. участвуют в утреннем чтении. Какой процент всего класса составляют участники?',
        H.fmt(pct) + '%', [H.fmt(100 - pct) + '%', H.fmt(pct / 10) + '%', part + '%'],
        'Процент = (' + part + ' ÷ ' + tot + ') × 100% = ' + H.fmt(pct) + '%。', { mode: 'fill' });
    },
    function () { // T03 求餘下部分（先減百分率再乘）
      var tot = H.pick([120, 160, 200, 250, 400]);
      var used = H.pick([20, 30, 35, 45, 60]);
      var ans = H.rd(tot * (100 - used) / 100, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' В книге комиксов ' + tot + ' страниц в книге сказок; уже прочитано ' + used + '% всей книги. Сколько страниц осталось прочитать?',
        H.fmt(ans) + ' стр.', [H.fmt(tot - ans) + ' стр.', (100 - used) + ' стр.', H.fmt(ans + 20) + ' стр.'],
        'Непрочитанные страницы = ' + tot + ' × (1 − ' + used + '%) = ' + tot + ' × ' + (100 - used) + '% = ' + H.fmt(ans) + ' стр.', { mode: 'word' });
    },
    function () { // T04 增加了 X% 後的新數值
      var orig = H.pick([80, 120, 150, 200, 250, 400]);
      var inc = H.pick([10, 15, 20, 25, 30]);
      var ans = H.rd(orig * (1 + inc / 100), 1);
      return H.mkQ(1, 'В прошлом месяце библиотека выдала ' + orig + ' книг, а в этом месяце выдача увеличилась на ' + inc + '%. Сколько книг выдано в этом месяце?',
        H.fmt(ans) + ' кн.', [H.fmt(orig + inc) + ' кн.', H.fmt(H.rd(orig * inc / 100, 1)) + ' кн.', H.fmt(H.rd(orig * (1 - inc / 100), 1)) + ' кн.'],
        'Новое значение = Исходное × (1 + ' + inc + '%) = ' + orig + ' × ' + (100 + inc) + '% = ' + H.fmt(ans) + ' кн.', { mode: 'word' });
    },
    function () { // T05 減少了 X% 後的新數值
      var orig = H.pick([100, 150, 200, 240, 300, 500]);
      var dec = H.pick([10, 15, 20, 25, 30]);
      var ans = H.rd(orig * (1 - dec / 100), 1);
      return H.mkQ(1, 'Потребление электроэнергии школой в этом месяце по сравнению с прошлым месяцем ( ' + orig + ' кВт·ч) уменьшилось на ' + dec + '%. Каково потребление электроэнергии в этом месяце?',
        H.fmt(ans) + ' кВт·ч', [H.fmt(orig - dec) + ' кВт·ч', H.fmt(H.rd(orig * dec / 100, 1)) + ' кВт·ч', H.fmt(H.rd(orig * (1 + dec / 100), 1)) + ' кВт·ч'],
        'Потребление в этом месяце = ' + orig + ' × (1 − ' + dec + '%) = ' + H.fmt(ans) + ' кВт·ч.', { mode: 'fill' });
    },
    function () { // T06 求增加了百分之幾
      var orig = H.pick([40, 50, 80, 100, 200]);
      var pct = H.pick([15, 20, 25, 30, 40]);
      var now = orig + (orig * pct) / 100;
      return H.mkQ(1, 'Цена журнала выросла с прежних ' + orig + ' руб. до ' + now + ' руб. На сколько процентов увеличилась цена?',
        pct + '%', [(now - orig) + '%', H.fmt(H.rd(((now - orig) / now) * 100, 1)) + '%', (100 + pct) + '%'],
        'Процент увеличения = (Новое − Исходное) ÷ Исходное × 100% = (' + now + ' − ' + orig + ') ÷ ' + orig + ' × 100% = ' + pct + '% (в знаменателе обязательно исходное значение!).', { mode: 'fill' });
    },
    function () { // T07 求減少了百分之幾
      var orig = H.pick([50, 80, 100, 200, 250]);
      var pct = H.pick([10, 20, 25, 30, 40]);
      var now = orig - (orig * pct) / 100;
      return H.mkQ(1, 'Запас воды в водохранилище снизился с ' + orig + ' дес. тыс. м³ до ' + now + ' дес. тыс. м³. На сколько процентов уменьшился запас?',
        pct + '%', [(orig - now) + '%', (100 - pct) + '%', H.fmt(H.rd(((orig - now) / now) * 100, 1)) + '%'],
        'Процент уменьшения = (' + orig + ' − ' + now + ') ÷ ' + orig + ' × 100% = ' + pct + '%。', { mode: 'fill' });
    },
    function () { // T08 及格率／出席率計算
      var tot = H.pick([40, 50, 80, 200]);
      var absent = H.pick([2, 4, 6, 8]);
      var present = tot - absent;
      var rate = H.rd((present / tot) * 100, 1);
      return H.mkQ(1, 'В 6 классе всего ' + tot + ' учеников, сегодня ' + absent + ' чел. отсутствуют. Какова сегодняшняя посещаемость?',
        H.fmt(rate) + '%', [H.fmt(100 - rate) + '%', present + '%', H.fmt(rate - 5) + '%'],
        'Сначала найдём число присутствующих: ' + tot + ' − ' + absent + ' = ' + present + ' чел.; посещаемость = ' + present + ' ÷ ' + tot + ' × 100% = ' + H.fmt(rate) + '%。', { mode: 'fill' });
    },
    function () { // T09 兩項佔比相加
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = H.pick([25, 30, 35]);
      var p2 = H.pick([15, 20, 25]);
      var ans = H.rd(tot * (p1 + p2) / 100, 0);
      return H.mkQ(1, 'На стенде книжной ярмарки всего ' + tot + ' книг: книги сказок составляют ' + p1 + '%, научно-популярные — ' + p2 + '%. Сколько всего книг этих двух видов?',
        ans + ' кн.', [H.rd(tot * p1 / 100, 0) + ' кн.', H.rd(tot * (100 - p1 - p2) / 100, 0) + ' кн.', (ans + 20) + ' кн.'],
        'Вместе составляют (' + p1 + '% + ' + p2 + '%) = ' + (p1 + p2) + '%, итого ' + tot + ' × ' + (p1 + p2) + '% = ' + ans + ' кн.', { mode: 'fill' });
    },
    function () { // T10 兩項佔比之差
      var tot = H.pick([200, 250, 300, 400]);
      var p1 = H.pick([45, 50, 55, 60]);
      var p2 = H.pick([20, 25, 30]);
      var ans = H.rd(tot * (p1 - p2) / 100, 0);
      return H.mkQ(1, 'В день посадки растений в школе всего ' + tot + ' горшков с растениями: розы составляют ' + p1 + '%, подсолнухи — ' + p2 + '%. На сколько горшков с розами больше, чем с подсолнухами?',
        ans + ' горшк.', [(p1 - p2) + ' горшк.', H.rd(tot * (p1 + p2) / 100, 0) + ' горшк.', (ans + 10) + ' горшк.'],
        'Разница: ' + tot + ' × (' + p1 + '% − ' + p2 + '%) = ' + tot + ' × ' + (p1 - p2) + '% = ' + ans + ' горшк.', { mode: 'word' });
    },
    function () { // T11 已知部分與百分率求總數（基本逆推）
      var pct = H.pick([20, 25, 40, 50]);
      var tot = H.pick([80, 120, 160, 200, 240]);
      var part = (tot * pct) / 100;
      return H.mkQ(1, H.pick(H.NAMES) + ' собрал(а) ' + part + ' наклеек, что составляет ровно ' + pct + '% всего набора. Сколько всего наклеек в наборе?',
        tot + ' шт.', [H.rd(part * pct / 100, 1) + ' шт.', (part + pct) + ' шт.', (tot + 40) + ' шт.'],
        'Всего = Часть ÷ Процент = ' + part + ' ÷ ' + pct + '% = ' + tot + ' шт.).', { mode: 'fill' });
    },
    function () { // T12 男生女生比例轉化
      var boysPct = H.pick([42, 45, 48, 55, 58, 62]);
      var tot = H.pick([100, 200, 300]);
      var girls = (tot * (100 - boysPct)) / 100;
      return H.mkQ(1, 'В хоре всего ' + tot + ' чел., мальчики составляют ' + boysPct + '%. Сколько девочек в хоре?',
        girls + ' чел.', [(tot - girls) + ' чел.', (100 - boysPct) + ' чел.', (girls + 10) + ' чел.'],
        'Девочки составляют 100% − ' + boysPct + '% = ' + (100 - boysPct) + '%, девочек — ' + tot + ' × ' + (100 - boysPct) + '% = ' + girls + ' чел.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 逆向求原值：A 比 B 多 X%，已知 A 求 B！
      var p = H.pickTwo(H.NAMES);
      var pct = H.pick([20, 25, 50]);
      var b = H.pick([60, 80, 100, 120, 160]);
      var a = b * (1 + pct / 100);
      return H.mkQ(2, p[0] + ' имеет на карманные расходы ' + a + ' руб., по сравнению с ' + p[1] + ' больше на ' + pct + '%。' + p[1] + ' — сколько рублей на карманные расходы?',
        b + ' руб.', [H.fmt(a * (1 - pct / 100)) + ' руб.', (a - pct) + ' руб.', H.fmt(a * (1 + pct / 100)) + ' руб.'],
        'Ловушка с обратным сравнением! Базовая величина (100%) — это ' + p[1] + ', поэтому ' + p[0] + ' составляет (1 + ' + pct + '%); чтобы найти ' + p[1] + ', нужно использовать деление: ' + a + ' ÷ (1 + ' + pct + '%) = ' + b + ' руб. (не вычисляйте ' + a + ' × (1 − ' + pct + '%)!)。',
        { mode: 'mc', trap: 'Обратное сравнение: A больше B на X%, найти B' });
    },
    function () { // T14 逆向求原值：A 比 B 少 X%，已知 A 求 B！
      var pct = H.pick([20, 25, 40]);
      var b = H.pick([100, 150, 200, 250]);
      var a = b * (1 - pct / 100);
      return H.mkQ(2, 'Кроссовки сейчас продаются за ' + a + ' руб., что на ' + pct + '% дешевле исходной цены. Какова исходная цена этих кроссовок?',
        b + ' руб.', [H.fmt(a * (1 + pct / 100)) + ' руб.', (a + pct) + ' руб.', H.fmt(a / (pct / 100)) + ' руб.'],
        'Текущая цена составляет (1 − ' + pct + '%) = ' + (100 - pct) + '% от исходной; исходная цена = ' + a + ' ÷ ' + (100 - pct) + '% = ' + b + ' руб. (не умножайте текущую цену напрямую на 1 + ' + pct + '%)。',
        { mode: 'word', trap: 'Обратное сравнение: на X% меньше исходной цены, найти исходную' });
    },
    function () { // T15 「佔餘下的 X%」高年級王牌陷阱！
      var nm = H.pick(H.NAMES);
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = H.pick([20, 25, 40]);
      var p2 = H.pick([25, 50, 60]);
      var rem1 = tot * (100 - p1) / 100;
      var day2 = H.rd(rem1 * p2 / 100, 1);
      var wrong = H.rd(tot * p2 / 100, 1);
      return H.mkQ(2, nm + ' имела ' + tot + ' руб., в первый день потрачено ' + p1 + '% всей суммы, а во второй день — [от оставшегося] ' + p2 + '%. Сколько рублей потрачено во второй день?',
        H.fmt(day2) + ' руб.', [H.fmt(wrong) + ' руб.', H.fmt(rem1 - day2) + ' руб.', H.fmt(tot - rem1 + day2) + ' руб.'],
        'Главная ловушка «от оставшегося ' + p2 + '%»! После первого дня осталось ' + tot + ' × (1 − ' + p1 + '%) = ' + rem1 + ' руб., во второй день потрачено ' + rem1 + ' × ' + p2 + '% = ' + H.fmt(day2) + ' руб. (не берите сразу ' + tot + ' × ' + p2 + '%)。',
        { mode: 'word', trap: 'Проценты: «X% от остатка»' });
    },
    function () { // T16 「A 比 B 多 25%，則 B 比 A 少百分之幾？」（基準量轉換！）
      var pack = H.pick([
        { up: 25, down: '20%', w1: '25%', w2: '15%', w3: '75%' },
        { up: 20, down: '16 2/3%', w1: '20%', w2: '25%', w3: '80%' },
        { up: 50, down: '33 1/3%', w1: '50%', w2: '25%', w3: '66 2/3%' }
      ]);
      return H.mkQ(2, 'Число A больше числа B на ' + pack.up + '%. На сколько процентов число B меньше числа A?', pack.down,
        [pack.w1, pack.w2, pack.w3],
        'Пусть B = 100, тогда A = ' + (100 + pack.up) + '; B меньше A на ' + pack.up + ' ÷ ' + (100 + pack.up) + ' × 100% = ' + pack.down + ' (знаменателем стало число A, ответ точно не ' + pack.up + '%!)。',
        { mode: 'mc', trap: 'Ловушка со сменой базовой величины' });
    },
    function () { // T17 多餘資訊干擾 ＋ 求部分百分比
      var apples = H.pick([30, 45, 60]);
      var oranges = H.pick([20, 35, 40]);
      var choc = H.ri(15, 35);
      var fruitTot = apples + oranges;
      var pct = H.rd((apples / fruitTot) * 100, 1);
      return H.mkQ(2, 'На праздничном столе лежит ' + apples + ' яблок, ' + oranges + ' апельсинов и ' + choc + ' шоколадных конфет. Какой процент от всех [ФРУКТОВ] составляют яблоки?',
        H.fmt(pct) + '%', [H.fmt(H.rd((apples / (fruitTot + choc)) * 100, 1)) + '%', H.fmt(100 - pct) + '%', apples + '%'],
        'Лишнее условие: шоколад — не фрукт! Всего фруктов = ' + apples + ' + ' + oranges + ' = ' + fruitTot + ' шт., яблоки составляют ' + apples + ' ÷ ' + fruitTot + ' × 100% = ' + H.fmt(pct) + '%。',
        { mode: 'fill', trap: 'Лишние данные (шоколад — не фрукт)' });
    },
    function () { // T18 隱藏數量（兩打 / 一打半）＋ 損壞率
      var dozens = H.pick([2, 3, 4]);
      var total = dozens * 12;
      var badPct = 25;
      var good = (total * 75) / 100;
      return H.mkQ(2, 'Во фруктовый магазин привезли ' + dozens + ' дюжин яиц; при проверке оказалось, что ' + badPct + '% разбились. Сколько осталось целых яиц?',
        good + ' шт.', [(total - good) + ' шт.', (dozens * 3) + ' шт.', (good + 6) + ' шт.'],
        'Сначала переведём скрытую величину: ' + dozens + ' дюж. = ' + total + ' шт.; целые составляют 1 − 25% = 75%, итого ' + total + ' × 75% = ' + good + ' шт.',
        { mode: 'fill', trap: 'Скрытое число (дюжина = 12) + вопрос о целых, а не разбитых' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 先加價 X% 再減價 X%（必定比原價低！）
      var orig = H.pick([200, 400, 500, 1000]);
      var pct = H.pick([10, 20]);
      var finalP = orig * (1 + pct / 100) * (1 - pct / 100);
      var diffPct = (pct * pct) / 100;
      return H.mkQ(3, 'Кроссовки первоначальной ценой ' + orig + ' долл. сначала подорожали на ' + pct + '%, а через месяц подешевели от новой цены на ' + pct + '%. На сколько долл. итоговая цена ниже первоначальной?',
        H.fmt(orig - finalP) + ' руб.', ['0 долл. (равна первоначальной)', H.fmt(orig * pct / 100) + ' руб.', H.fmt(orig - finalP + 10) + ' руб.'],
        'После подорожания: ' + orig + ' × (1 + ' + pct + '%) = ' + (orig * (1 + pct / 100)) + ' долл.; после снижения: × (1 − ' + pct + '%) = ' + finalP + ' долл., что дешевле первоначальной цены на ' + (orig - finalP) + ' долл. (чистое снижение на ' + diffPct + '%, вовсе не без изменений!).',
        { mode: 'word', trap: 'Одинаковые + и − в % всегда дают снижение' });
    },
    function () { // T20 兩次「餘下百分比」逆推原總數
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = 20; // 餘 80%
      var p2 = 25; // 餘 80% * 75% = 60%
      var left = (tot * 60) / 100;
      return H.mkQ(3, H.pick(H.NAMES) + ' Потратила ' + p1 + '% карманных денег на книги, а от остатка ' + p2 + '% потратила на канцтовары, и в итоге осталось ' + left + ' долл. Сколько долл. у неё было сначала? (Запишите решение)',
        tot + ' руб.', [H.fmt(H.rd(left / 0.55, 1)) + ' руб.', (left * 2) + ' руб.', (tot + 50) + ' руб.'],
        'Остаток от всей суммы: (1 − 20%) × (1 − 25%) = 80% × 75% = 60%; было = ' + left + ' ÷ 60% = ' + tot + ' долл. (не вычитайте ошибочно 1 − 20% − 25% = 55%).',
        { mode: 'word', trap: 'Поиск целого по «X% от остатка»' });
    }
  ];

  // =========================================================================
  // 04. MATH-P6-04-DISCOUNT：折扣與日常百分比應用（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-04-DISCOUNT'] = [
    function () { // T01 基本幾折求售價（八折 / 七折 / 九折）
      var disc = H.pick([[8, '80% от цены (скидка 20%)', 0.8], [7, '70% от цены (скидка 30%)', 0.7], [9, '90% от цены (скидка 10%)', 0.9], [6, '60% от цены (скидка 40%)', 0.6]]);
      var mp = H.pick([120, 150, 200, 250, 320, 400]);
      var sp = H.rd(mp * disc[2], 1);
      return H.mkQ(1, 'У фигуры « ' + H.pick(H.ITEMS_SPORT) + ' Цена на ценнике ' + mp + ' долл., сейчас продаётся за ' + disc[1] + '. Какова цена со скидкой в долл.?',
        H.money(sp), [H.money(mp - sp), H.money(mp - disc[0] * 10), H.money(sp + 20)],
        disc[1] + ' То есть по ' + (disc[2] * 100) + '% от цены на ценнике: ' + mp + ' × ' + (disc[2] * 100) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位折扣（八五折 / 七五折 / 九五折）
      var disc = H.pick([['85% от цены (скидка 15%)', 0.85], ['75% от цены (скидка 25%)', 0.75], ['95% от цены (скидка 5%)', 0.95], ['65% от цены (скидка 35%)', 0.65]]);
      var mp = H.pick([160, 200, 240, 320, 400]);
      var sp = H.rd(mp * disc[1], 1);
      return H.mkQ(1, H.pick(H.SHOPS) + ' На распродаже товары первоначальной ценой ' + mp + ' долл. все продаются за ' + disc[0] + '. Сколько они стоят сейчас (в долл.)?',
        H.money(sp), [H.money(mp - sp), H.money(H.rd(mp * (disc[1] - 0.1), 1)), H.money(sp + 15)],
        disc[0] + ' = ' + Math.round(disc[1] * 100) + '%; цена со скидкой = ' + mp + ' × ' + Math.round(disc[1] * 100) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T03 求便宜了（節省了）多少元
      var disc = H.pick([['80% от цены (скидка 20%)', 0.8], ['70% от цены (скидка 30%)', 0.7], ['85% от цены (скидка 15%)', 0.85], ['75% от цены (скидка 25%)', 0.75]]);
      var mp = H.pick([120, 200, 280, 360, 400]);
      var save = H.rd(mp * (1 - disc[1]), 1);
      return H.mkQ(1, 'Кроссовки первоначальной ценой ' + mp + ' долл. (куртка) сейчас продаётся за ' + disc[0] + '. Сколько долл. сэкономит покупатель при покупке этой куртки?',
        H.money(save), [H.money(mp - save), H.money(save + 10), H.money(H.rd(save / 2, 1))],
        'Экономия = обычная цена × (1 − ' + Math.round(disc[1] * 100) + '%) = ' + mp + ' × ' + Math.round((1 - disc[1]) * 100) + '% = ' + H.money(save) + '。', { mode: 'fill' });
    },
    function () { // T04 已知原價與售價求折扣（幾折）
      var pair = H.pick([[0.8, '80% от цены (скидка 20%)'], [0.7, '70% от цены (скидка 30%)'], [0.75, '75% от цены (скидка 25%)'], [0.85, '85% от цены (скидка 15%)'], [0.6, '60% от цены (скидка 40%)']]);
      var mp = H.pick([100, 200, 400]);
      var sp = mp * pair[0];
      return H.mkQ(1, 'Пара кроссовок первоначальной ценой ' + mp + ' долл. сейчас уценена до ' + sp + ' долл. За какую долю от цены (с какой скидкой) продаются эти кроссовки?',
        pair[1], ['20% от цены (скидка 80%)', '30% от цены (скидка 70%)', pair[1] === '80% от цены (скидка 20%)' ? '75% от цены (скидка 25%)' : '80% от цены (скидка 20%)'],
        'Доля оплаты = цена продажи ÷ прежняя цена × 100% = ' + sp + ' ÷ ' + mp + ' × 100% = ' + Math.round(pair[0] * 100) + '%, то есть ' + pair[1] + '。', { mode: 'mc' });
    },
    function () { // T05 買多件折實總價
      var nm = H.pick(H.NAMES);
      var item = H.pick(H.ITEMS_STATIONERY);
      var mp = H.pick([20, 25, 30, 40]);
      var qty = H.ri(3, 6);
      var disc = H.pick([['80% от цены (скидка 20%)', 0.8], ['90% от цены (скидка 10%)', 0.9]]);
      var ans = H.rd(mp * qty * disc[1], 1);
      return H.mkQ(1, 'Цена 1 ' + item + ' Цена на ценнике ' + mp + ' руб., ' + nm + ' Купили ' + qty + ' шт. по акции « ' + disc[0] + ' », сколько всего долл. нужно заплатить?',
        H.money(ans), [H.money(mp * qty), H.money(mp * qty - ans), H.money(ans + mp)],
        'Общая стоимость = ' + mp + ' × ' + qty + ' × ' + Math.round(disc[1] * 100) + '% = ' + H.money(ans) + '。', { mode: 'word' });
    },
    function () { // T06 銀行單利息（1 年）
      var p = H.pick([2000, 4000, 5000, 8000, 10000]);
      var r = H.pick([2, 3, 4, 5]);
      var inter = (p * r) / 100;
      return H.mkQ(1, H.pick(H.ADULTS) + ' Разбей ' + p + ' долл. положено в банк под годовую ставку ' + r + '%. Сколько долл. процентов будет получено через 1 год?',
        inter + ' руб.', [(p + inter) + ' руб.', (inter * 10) + ' руб.', (inter / 2) + ' руб.'],
        'Простой процент = вклад × годовая ставка × число лет = ' + p + ' × ' + r + '% × 1 = ' + inter + ' руб.', { mode: 'fill' });
    },
    function () { // T07 銀行本利和（2 年）
      var p = H.pick([5000, 6000, 8000, 10000]);
      var r = H.pick([2, 3, 4]);
      var inter = (p * r * 2) / 100;
      return H.mkQ(1, H.pick(H.ADULTS) + ' Разбей ' + p + ' долл. положено в банк на срочный вклад на 2 года под годовую ставку ' + r + '%. Сколько всего долл. (вклад с процентами) можно забрать по окончании срока?',
        (p + inter) + ' руб.', [inter + ' руб.', (p + inter / 2) + ' руб.', (p + inter * 2) + ' руб.'],
        'Проценты за 2 года = ' + p + ' × ' + r + '% × 2 = ' + inter + ' долл.; сумма с процентами = ' + p + ' + ' + inter + ' = ' + (p + inter) + ' руб.', { mode: 'word' });
    },
    function () { // T08 盈利與成本（賺 X%）
      var cost = H.pick([80, 120, 150, 200, 300]);
      var prof = H.pick([15, 20, 25, 30]);
      var sp = H.rd(cost * (1 + prof / 100), 1);
      return H.mkQ(1, 'Магазин игрушек закупил набор моделей по себестоимости ' + cost + ' долл. и продаёт с прибылью ' + prof + '%. Какова цена продажи (в долл.)?',
        H.money(sp), [H.money(sp - cost), H.money(cost + prof), H.money(H.rd(cost * (1 - prof / 100), 1))],
        'Цена продажи = себестоимость × (1 + ' + prof + '%) = ' + cost + ' × ' + (100 + prof) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T09 虧蝕計算（蝕 X%）
      var cost = H.pick([100, 150, 200, 250, 400]);
      var loss = H.pick([10, 15, 20, 30]);
      var sp = H.rd(cost * (1 - loss / 100), 1);
      return H.mkQ(1, 'Продавец закупил товар за ' + cost + ' долл., а на распродаже продал с убытком ' + loss + '%. Какова цена продажи этого товара (в долл.)?',
        H.money(sp), [H.money(cost - sp), H.money(cost - loss), H.money(H.rd(cost * (1 + loss / 100), 1))],
        'Цена продажи = ' + cost + ' × (1 − ' + loss + '%) = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T10 餐廳加一服務費（香港日常必考！）
      var bill = H.pick([120, 150, 180, 240, 300, 360]);
      var total = H.rd(bill * 1.1, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' Семья пообедала в ресторане, стоимость блюд составила ' + bill + ' долл., дополнительно нужно оплатить обслуживание +10%. Сколько всего долл. по счёту?',
        H.money(total), [H.money(bill * 0.1), H.money(bill + 1), H.money(bill + 10)],
        'Плата за обслуживание (+10%) = ' + bill + ' × 10% = ' + (bill * 0.1) + ' долл.; итоговая сумма = ' + bill + ' × (1 + 10%) = ' + H.money(total) + '。', { mode: 'fill' });
    },
    function () { // T11 折扣後找回金額
      var mp = H.pick([120, 160, 180, 220]);
      var sp = H.rd(mp * 0.75, 1);
      var pay = 200;
      var chg = H.rd(pay - sp, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' Купили рюкзак с ценником ' + mp + ' долл. за 75% от цены (скидка 25%). Заплатили купюрой 200 долл., сколько долл. сдачи нужно получить?',
        H.money(chg), [H.money(sp), H.money(200 - mp), H.money(chg + 10)],
        'Цена со скидкой = ' + mp + ' × 75% = ' + H.money(sp) + '; сдача = 200 − ' + H.fmt(sp) + ' = ' + H.money(chg) + '。', { mode: 'word' });
    },
    function () { // T12 買二送一 / 買三送一相等於幾折
      var pack = H.pick([
        { txt: 'Купи 3, получи 1 в подарок', ans: '75% от цены (скидка 25%)', w: ['30% от цены (скидка 70%)', '25% от цены (скидка 75%)', '67% от цены (скидка 33%)'], note: 'Платишь за 3, получаешь 4: 3 ÷ 4 = 75% = 75% от цены (скидка 25%)' },
        { txt: 'Купи 4, получи 1 в подарок', ans: '80% от цены (скидка 20%)', w: ['20% от цены (скидка 80%)', '75% от цены (скидка 25%)', '85% от цены (скидка 15%)'], note: 'Платишь за 4, получаешь 5: 4 ÷ 5 = 80% = 80% от цены (скидка 20%)' },
        { txt: 'Купи 1, получи 1 в подарок', ans: '50% от цены (скидка 50%)', w: ['10% от цены (скидка 90%)', '90% от цены (скидка 10%)', '75% от цены (скидка 25%)'], note: 'Платишь за 1, получаешь 2: 1 ÷ 2 = 50% = 50% от цены (скидка 50%)' }
      ]);
      return H.mkQ(1, 'Напиток в супермаркете по акции « ' + pack.txt + ' » (все бутылки по одной цене). Какой доле от цены (или скидке) равна эта акция?',
        pack.ans, pack.w, pack.note + '。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 中文「八折」vs 英文「20% OFF」混淆陷阱！
      var offPct = H.pick([20, 25, 30, 15]);
      var mp = H.pick([200, 300, 400]);
      var sp = H.rd(mp * (100 - offPct) / 100, 1);
      return H.mkQ(2, 'На плакате в торговом центре написано: «На всё ' + offPct + '% OFF». Толстовка с ценником ' + mp + ' долл. — какова её цена со скидкой (в долл.)?',
        H.money(sp), [H.money(mp - sp), H.money(mp - offPct), H.money(sp + 20)],
        'Частая ловушка со скидками! « ' + offPct + '% OFF» означает вычесть ' + offPct + '% (то есть заплатить ' + (100 - offPct) + '%), а не умножать на ' + offPct + '%! Цена продажи = ' + mp + ' × (1 − ' + offPct + '%) = ' + H.money(sp) + '。',
        { mode: 'mc', trap: 'Отличие «% от цены» и «% OFF»' });
    },
    function () { // T14 已知折實價反推標價（除法！）
      var disc = H.pick([['80% от цены (скидка 20%)', 0.8], ['75% от цены (скидка 25%)', 0.75], ['60% от цены (скидка 40%)', 0.6]]);
      var mp = H.pick([160, 200, 240, 320, 400]);
      var sp = H.rd(mp * disc[1], 1);
      return H.mkQ(2, 'Чемодан продаётся за ' + disc[0] + ', цена со скидкой составляет ' + H.money(sp) + ' долл. Какова его первоначальная цена (на ценнике) в долл.?',
        mp + ' руб.', [H.money(H.rd(sp * (2 - disc[1]), 1)), H.money(H.rd(sp * disc[1], 1)), (mp + 40) + ' руб.'],
        'Первоначальная цена = цена со скидкой ÷ доля оплаты = ' + H.fmt(sp) + ' ÷ ' + Math.round(disc[1] * 100) + '% = ' + mp + ' руб.',
        { mode: 'fill', trap: 'Поиск прежней цены по цене со скидкой' });
    },
    function () { // T15 已知「便宜了多少元」反推標價！
      var disc = H.pick([['80% от цены (скидка 20%)', 0.8, 20], ['75% от цены (скидка 25%)', 0.75, 25], ['70% от цены (скидка 30%)', 0.7, 30]]);
      var mp = H.pick([200, 300, 400, 500]);
      var save = (mp * disc[2]) / 100;
      return H.mkQ(2, 'Словарь в твёрдом переплёте продаётся за ' + disc[0] + ', что дешевле цены на ценнике на ' + save + ' долл. Какова цена словаря на ценнике (в долл.)?',
        mp + ' руб.', [H.fmt(H.rd(save / disc[1], 1)) + ' руб.', (save * 2) + ' руб.', (mp - save) + ' руб.'],
        'Ключ к условию: ' + save + ' долл. — это «сумма скидки», она соответствует размеру скидки (1 − ' + Math.round(disc[1] * 100) + '%) = ' + disc[2] + '%! Цена на ценнике = ' + save + ' ÷ ' + disc[2] + '% = ' + mp + ' руб.',
        { mode: 'word', trap: 'Поиск прежней цены по сумме экономии' });
    },
    function () { // T16 疊加折扣「折上折」（八折後會員再九折 ≠ 七折！）
      var mp = H.pick([200, 300, 400, 500]);
      var sp = H.rd(mp * 0.8 * 0.9, 1);
      var wrong = H.rd(mp * 0.7, 1);
      return H.mkQ(2, 'Пуховик с ценой на ценнике ' + mp + ' долл. сначала продаётся за 80% от цены (скидка 20%), а участникам клуба даётся ещё 90% от новой цены (двойная скидка). Сколько долл. в итоге заплатит участник?',
        H.money(sp), [H.money(wrong), H.money(mp * 0.8), H.money(mp - sp)],
        'Ловушка двойной скидки: 80% затем 90% — это × 80% × 90% = 72%, а не 70%! Цена продажи = ' + mp + ' × 80% × 90% = ' + H.money(sp) + '。',
        { mode: 'mc', trap: 'Двойная скидка (скидка на скидку)' });
    },
    function () { // T17 隱藏時間單位（半年 = 0.5 年）單利息計算
      var p = H.pick([4000, 6000, 8000, 12000]);
      var r = H.pick([3, 4, 5]);
      var inter = (p * r * 0.5) / 100;
      return H.mkQ(2, H.pick(H.ADULTS) + ' Разбей ' + p + ' долл. положено в банк под годовую ставку ' + r + '%. Сколько долл. процентов будет получено через «полгода»?',
        inter + ' руб.', [(inter * 2) + ' руб.', (inter * 12) + ' руб.', (p + inter) + ' руб.'],
        'Ловушка со временем: «полгода» = 0.5 года (6/12 года)! Проценты = ' + p + ' × ' + r + '% × 0.5 = ' + inter + ' долл. (не забудьте умножить на 0.5).',
        { mode: 'fill', trap: 'Скрытое число: полгода = 0.5 года' });
    },
    function () { // T18 比較哪個優惠較抵（「七五折」vs「20% OFF」vs「滿額減」）
      var mp = 400;
      return H.mkQ(2, 'Один и тот же рюкзак с ценником 400 долл. в четырёх магазинах продаётся по разным акциям. В каком магазине цена со скидкой [самая низкая]?',
        'Магазин В: скидка 30% (30% OFF)',
        ['Магазин А: 75% от цены (скидка 25%)', 'Магазин Б: скидка 20% (20% OFF)', 'Магазин Г: 80% от цены, затем ещё −25 долл.'],
        'Вычислим для каждого: Магазин А: 400×75%=300 долл.; Магазин Б: 400×80%=320 долл.; Магазин В: 400×70%=280 долл.; Магазин Г: 400×80%−25=295 долл. Итак, в магазине В дешевле всего!',
        { mode: 'mc', trap: 'Сравнение видов скидок в 4 магазинах' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 標價、折扣與成本盈利綜合（呈分試壓軸題！）
      var cost = H.pick([100, 150, 200, 250]);
      var mp = cost * 1.5; // 標價比成本高 50%
      var sp = mp * 0.8;   // 八折出售 -> 1.2 * cost = 賺 20%
      var profit = sp - cost;
      return H.mkQ(3, 'Продавец закупил наушники по себестоимости ' + cost + ' долл., сначала повысил цену на 50% от себестоимости для ценника, а затем продал за 80% от цены (со скидкой 20%). Сколько долл. прибыли (или сколько процентов прибыли) он в итоге получил?',
        'Прибыль ' + profit + ' долл. (20%)',
        ['Прибыль ' + (mp - cost) + ' долл. (30%)', 'Убыток ' + profit + ' руб.', 'Ни прибыли, ни убытка (0 долл.)'],
        'Шаги: (1) цена на ценнике = ' + cost + ' × (1 + 50%) = ' + mp + ' долл.; (2) цена продажи = ' + mp + ' × 80% = ' + sp + ' долл.; (3) прибыль = ' + sp + ' − ' + cost + ' = ' + profit + ' долл. (20%).',
        { mode: 'word', trap: 'Себестоимость→ценник→скидка→чистая прибыль' });
    },
    function () { // T20 先折扣再加一服務費（香港酒樓／餐廳實戰題）
      var bill = H.pick([200, 300, 400, 500]);
      var discSp = bill * 0.8;
      var svc = bill * 0.1; // 香港餐廳常見按原價計加一！
      var total = discSp + svc;
      return H.mkQ(3, 'Первоначальная стоимость блюд в ресторане — ' + bill + ' долл. Участникам клуба даётся скидка 20% (оплата 80%) на блюда, но плата за обслуживание (+10%) начисляется на [первоначальную цену]. Какова итоговая сумма счёта (в долл.)?',
        total + ' руб.', [(discSp * 1.1) + ' руб.', (bill * 0.9) + ' руб.', (discSp + 10) + ' руб.'],
        'Типичная ловушка в условии: обслуживание считается от первоначальной цены! Блюда со скидкой = ' + bill + ' × 80% = ' + discSp + ' долл., обслуживание (+10%) = ' + bill + ' × 10% = ' + svc + ' долл., итого = ' + total + ' руб.',
        { mode: 'word', trap: 'Обслуживание +10% от первоначальной цены' });
    }
  ];

  // =========================================================================
  // 05. MATH-P6-05-EQUATION2：簡易方程（二）（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-05-EQUATION2'] = [
    function () { // T01 ax + b = c
      var a = H.ri(2, 7), x = H.ri(4, 15), b = H.ri(3, 19), c = a * x + b;
      return H.mkQ(1, 'Реши уравнение: ' + a + 'x + ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + (x + 2), 'x = ' + Math.round((c + b) / a), 'x = ' + (c - b)],
        'Сначала уберём сложение/вычитание: ' + a + 'x = ' + c + ' − ' + b + ' = ' + (c - b) + '; затем уберём умножение/деление: x = ' + (c - b) + ' ÷ ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T02 ax - b = c
      var a = H.ri(2, 8), x = H.ri(5, 16), b = H.ri(4, 18), c = a * x - b;
      return H.mkQ(1, 'Реши уравнение: ' + a + 'x − ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + Math.max(1, Math.round((c - b) / a)), 'x = ' + (x + 3), 'x = ' + (c + b)],
        'Прибавим к обеим частям ' + b + ' равно ' + a + 'x = ' + (c + b) + ', затем разделим обе части на ' + a + ' , получим x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T03 x / a + b = c
      var a = H.ri(2, 6), q = H.ri(3, 10), x = a * q, b = H.ri(4, 15), c = q + b;
      return H.mkQ(1, 'Решите уравнение: x/' + a + ' + ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + q, 'x = ' + ((c + b) * a), 'x = ' + (x + a)],
        'Сначала вычтем ' + b + ' , получим x/' + a + ' = ' + q + ', затем умножьте на ' + a + ' , получим x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T04 x / a - b = c
      var a = H.ri(3, 7), q = H.ri(6, 12), x = a * q, b = H.ri(2, 5), c = q - b;
      return H.mkQ(1, 'Решите уравнение: x/' + a + ' − ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + ((c - b) * a), 'x = ' + q, 'x = ' + (x - a)],
        'Сначала прибавим ' + b + ' , получим x/' + a + ' = ' + q + ', затем умножьте на ' + a + ' , получим x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T05 a(x + b) = c（括號方程）
      var a = H.ri(2, 6), x = H.ri(4, 14), b = H.ri(2, 9), c = a * (x + b);
      return H.mkQ(1, 'Реши уравнение: ' + a + '(x + ' + b + ') = ' + c, 'x = ' + x,
        ['x = ' + (x + b), 'x = ' + Math.round((c - b) / a), 'x = ' + (x + 2)],
        'Сначала примем всю скобку за одно целое, разделим обе части на ' + a + ' , получим x + ' + b + ' = ' + (x + b) + ', поэтому x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T06 a(x - b) = c（括號方程）
      var a = H.ri(3, 7), x = H.ri(8, 18), b = H.ri(2, 6), c = a * (x - b);
      return H.mkQ(1, 'Реши уравнение: ' + a + '(x − ' + b + ') = ' + c, 'x = ' + x,
        ['x = ' + (x - b), 'x = ' + (x - 2 * b), 'x = ' + Math.round((c + b) / a)],
        'Разделим обе части на ' + a + ' , получим x − ' + b + ' = ' + (x - b) + ', затем прибавим ' + b + ' , получим x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T07 合併同類項 ax + bx = c
      var a = H.ri(2, 5), b = H.ri(2, 4), x = H.ri(4, 14), c = (a + b) * x;
      return H.mkQ(1, 'Реши уравнение: ' + a + 'x + ' + b + 'x = ' + c, 'x = ' + x,
        ['x = ' + (x + 2), 'x = ' + Math.round(c / a), 'x = ' + (a + b)],
        'Сначала приведём подобные члены: (' + a + ' + ' + b + ')x = ' + (a + b) + 'x = ' + c + ', поэтому x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T08 合併同類項 ax - bx = c
      var b = H.ri(2, 4), a = b + H.ri(2, 4), x = H.ri(5, 16), c = (a - b) * x;
      return H.mkQ(1, 'Реши уравнение: ' + a + 'x − ' + b + 'x = ' + c, 'x = ' + x,
        ['x = ' + Math.round(c / (a + b)), 'x = ' + (x + 3), 'x = ' + (a - b)],
        'Сначала объединим: ' + (a - b) + 'x = ' + c + '，x = ' + c + ' ÷ ' + (a - b) + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T09 含分數系數的方程 (2/3)x = c
      var num = H.pick([2, 3, 4]), den = num + H.pick([1, 2, 3]);
      var g = H.gcd(num, den); num /= g; den /= g;
      var k = H.ri(3, 9), x = den * k, c = num * k;
      return H.mkQ(1, 'Реши уравнение: ' + num + '/' + den + ' x = ' + c, 'x = ' + x,
        ['x = ' + Math.round((c * num) / den), 'x = ' + (c + den), 'x = ' + (x + den)],
        'Умножим обе части на обратное число ' + den + '/' + num + '：x = ' + c + ' × ' + den + ' ÷ ' + num + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T10 含百分數的方程 (1 + 20%)x = c
      var p = H.pick([20, 25, 50]);
      var x = H.pick([40, 60, 80, 120]);
      var c = x * (1 + p / 100);
      return H.mkQ(1, 'Решите уравнение: (1 + ' + p + '%) y = ' + c, 'y = ' + x,
        ['y = ' + H.rd(c * (1 - p / 100), 1), 'y = ' + (c - p), 'y = ' + (x + 20)],
        (100 + p) + '% y = ' + c + '，y = ' + c + ' ÷ ' + ((100 + p) / 100) + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T11 購物列方程應用題
      var nm = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var qty = H.ri(3, 6), unit = H.ri(8, 24), extra = H.ri(12, 35), tot = qty * unit + extra;
      return H.mkQ(1, nm + ' Купили ' + qty + ' одинаковых (' + item + ' и пенал за ' + extra + ' руб., заплатив всего ' + tot + ' руб. Сколько стоит 1 ' + item + '? (Решите с помощью уравнения)',
        unit + ' руб.', [Math.round((tot + extra) / qty) + ' руб.', (unit + 2) + ' руб.', (tot - extra) + ' руб.'],
        'Пусть 1 ' + item + ' стоит x руб.: ' + qty + 'x + ' + extra + ' = ' + tot + ', откуда x = ' + unit + '. Ответ: цена за 1 шт. — ' + unit + ' руб.', { mode: 'word' });
    },
    function () { // T12 長方形周界列方程求闊
      var L = H.ri(12, 24), W = H.ri(5, 11), P = 2 * (L + W);
      return H.mkQ(1, 'Периметр прямоугольной клумбы равен ' + P + ' м, а длина — ' + L + ' м. Чему равна её ширина в м? (Решите с помощью уравнения)',
        W + ' м', [(P - L) + ' м', (P / 2 + L) + ' м', (W + 2) + ' м'],
        'Пусть ширина равна y м: 2(' + L + ' + y) = ' + P + '，' + L + ' + y = ' + (P / 2) + '，y = ' + W + '。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 陷阱：題目求「2x + 3」或「x + 5」而非 x！
      var a = H.ri(3, 6), x = H.ri(4, 12), b = H.ri(5, 14), c = a * x - b;
      var askAdd = H.ri(4, 9);
      var ans = x + askAdd;
      return H.mkQ(2, 'Если ' + a + 'x − ' + b + ' = ' + c + ', то чему равно значение выражения «x + ' + askAdd + ' »?',
        String(ans), [String(x), String(ans + 2), String(Math.max(1, x - askAdd))],
        'Ловушка в условии! Сначала найдём x = ' + x + ', но в задаче спрашивается x + ' + askAdd + ', не останавливайтесь на нахождении x! Ответ = ' + x + ' + ' + askAdd + ' = ' + ans + '。',
        { mode: 'mc', trap: 'После нахождения x нужно подставить его и найти значение выражения' });
    },
    function () { // T14 逆向方程：減數是未知數（c - ax = b）
      var a = H.ri(2, 5), x = H.ri(3, 9), b = H.ri(8, 22), c = a * x + b;
      return H.mkQ(2, 'Реши уравнение: ' + c + ' − ' + a + 'k = ' + b, 'k = ' + x,
        ['k = ' + Math.round((c + b) / a), 'k = ' + (x + 2), 'k = ' + (c - b)],
        'Если неизвестное стоит после знака минус, не складывайте ' + c + ' и ' + b + ' ! ' + a + 'k = ' + c + ' − ' + b + ' = ' + (c - b) + ', поэтому k = ' + x + '。',
        { mode: 'fill', trap: 'Неизвестное на месте вычитаемого' });
    },
    function () { // T15 逆向比較倍數應用題（必須列方程）
      var p = H.pickTwo(H.NAMES);
      var m = H.ri(2, 4), less = H.ri(5, 15), b = H.ri(14, 30), a = m * b - less;
      return H.mkQ(2, p[0] + ' Есть ' + a + ' наклеек (по сравнению с тем, сколько имеет ' + p[1] + ' в ' + m + ' раз(а) больше, минус ' + less + ' шт.). ' + p[1] + ' — сколько наклеек? (Решите с помощью уравнения)',
        b + ' шт.', [Math.round((a - less) / m) + ' шт.', (a * m - less) + ' шт.', (b + 4) + ' шт.'],
        'Пусть ' + p[1] + ' имеет x наклеек: ' + m + 'x − ' + less + ' = ' + a + '，' + m + 'x = ' + (a + less) + '，x = ' + b + ' (не вычитайте автоматически, увидев слово «меньше»!).',
        { mode: 'word', trap: 'Обратное сравнение: на X меньше, чем в N раз больше B; найти B' });
    },
    function () { // T16 隱藏數量（主角和 N 位朋友 ＝ N+1 人！）
      var nm = H.pick(H.NAMES), friends = H.ri(3, 5), people = friends + 1;
      var each = H.ri(28, 55), disc = H.ri(12, 30), paid = people * each - disc;
      return H.mkQ(2, nm + ' и ' + friends + ' друзей вместе заказали одинаковые обеденные комплексы; после использования купона на ' + disc + ' руб. всего заплатили ' + paid + ' руб. Сколько стоил один комплекс изначально? (Решите с помощью уравнения)',
        each + ' руб.', [Math.round((paid + disc) / friends) + ' руб.', Math.round((paid - disc) / people) + ' руб.', (each + 5) + ' руб.'],
        'Ловушка со скрытым числом людей: с « ' + nm + ' и ' + friends + ' друзьями» всего ' + people + ' чел.! Пусть первоначальная цена одного комплекса — x руб.: ' + people + 'x − ' + disc + ' = ' + paid + ', откуда x = ' + each + '。',
        { mode: 'word', trap: 'Скрытое количество: главный герой и N друзей — всего N+1 чел.' });
    },
    function () { // T17 梯形面積列方程求上底（忘乘 2 陷阱）
      var a = H.ri(6, 12), b = H.ri(14, 22), h = H.pick([6, 8, 10]), area = ((a + b) * h) / 2;
      return H.mkQ(2, 'Площадь трапеции равна ' + area + ' cm², нижнее основание равно ' + b + ' cm, а высота — ' + h + ' cm. Чему равно его верхнее основание в cm? (Решите с помощью уравнения)',
        a + ' cm', [Math.max(1, Math.round(area / h - b)) + ' cm', (a + 4) + ' cm', (b - a) + ' cm'],
        'Пусть верхнее основание равно y cm: (y + ' + b + ') × ' + h + ' ÷ 2 = ' + area + ', сначала умножим на 2 и получим (y + ' + b + ') × ' + h + ' = ' + (area * 2) + ', откуда y = ' + a + ' cm。',
        { mode: 'word', trap: 'Забыли умножить на 2 при обратном расчёте по формуле трапеции' });
    },
    function () { // T18 和倍問題（x + nx = 總數）
      var p = H.pickTwo(H.NAMES);
      var m = H.ri(2, 4), b = H.ri(12, 28), tot = (m + 1) * b;
      return H.mkQ(2, p[0] + ' и ' + p[1] + ' вместе имеют ' + tot + ' шариков; ' + p[0] + ' — количество составляет от ' + p[1] + ' в ' + m + ' раз(а). ' + p[0] + ': сколько имеет шариков?',
        (m * b) + ' шт.', [b + ' шт.', Math.round(tot / m) + ' шт.', (m * b - b) + ' шт.'],
        'Пусть ' + p[1] + ' имеет x шариков, тогда ' + p[0] + ' Есть ' + m + ' x шариков; x + ' + m + 'x = ' + tot + ' , получим x = ' + b + '. Обратите внимание, что спрашивается про [' + p[0] + '], поэтому это ' + m + ' × ' + b + ' = ' + (m * b) + ' шариков!',
        { mode: 'mc', trap: 'Уравнение на сумму и кратность + спрашивается большее число, а не x' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 連分數加減方程 (x/2 + x/3 = c)
      var k = H.ri(4, 12), x = 6 * k, c = 5 * k;
      return H.mkQ(3, 'Решите уравнение: x/2 + x/3 = ' + c, 'x = ' + x,
        ['x = ' + (c * 5), 'x = ' + (k * 3), 'x = ' + (x + 6)],
        'Приведём к общему знаменателю и сложим: 3x/6 + 2x/6 = 5x/6 = ' + c + '，x = ' + c + ' × 6 ÷ 5 = ' + x + '。',
        { mode: 'fill', trap: 'Приведение дробей с разными знаменателями к общему знаменателю в уравнении' });
    },
    function () { // T20 連續偶數之和（或年齡差方程）
      var mid = H.pick([14, 16, 18, 20, 22, 24, 26]);
      var tot = mid * 3;
      return H.mkQ(3, 'Сумма трёх последовательных чётных чисел равна ' + tot + '. Чему равно [наибольшее] из этих чётных чисел? (Решите с помощью уравнения)',
        String(mid + 2), [String(mid), String(mid - 2), String(mid + 1)],
        'Пусть наименьшее чётное число равно x, тогда два других — (x + 2) и (x + 4): x + (x+2) + (x+4) = ' + tot + '，3x + 6 = ' + tot + '，x = ' + (mid - 2) + '; наибольшее число равно ' + (mid + 2) + '。',
        { mode: 'word', trap: 'Последовательные чётные числа отличаются на 2; спрашивается наибольшее число' });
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
      return H.mkQ(1, 'Как показано на рисунке, аквариум в форме прямоугольного параллелепипеда имеет длину ' + L + ' cm, ширина ' + W + ' cm, первоначальная глубина воды — ' + h1 + ' cm. После того как в воду полностью погрузили камень, уровень воды поднялся до ' + h2 + ' cm. Чему равен объём камня в cm³?',
        vol + ' cm³', [(L * W * h2) + ' cm³', (L * W * h1) + ' cm³', (vol + L * W) + ' cm³'],
        'Объём камня = площадь дна × высота подъёма воды = ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + vol + ' cm³。',
        { mode: 'fill', svg: H.SVG.tank(L, W, h1, h2, 'Камень') });
    },
    function () { // T02 放入 N 粒相同彈珠求單粒體積（附圖）
      var L = H.pick([10, 12, 15]), W = H.pick([8, 10]);
      var n = H.pick([3, 4, 5]);
      var dh = H.pick([2, 3]);
      var totalV = L * W * dh;
      while (totalV % n !== 0) { dh += 1; totalV = L * W * dh; }
      var h1 = 6, h2 = h1 + dh, eachV = totalV / n;
      return H.mkQ(1, 'Аквариум в форме прямоугольного параллелепипеда имеет длину ' + L + ' cm, ширина ' + W + ' cm. После того как туда поместили ' + n + ' одинаковых стеклянных шариков (полностью под водой), уровень воды поднялся с ' + h1 + ' cm до ' + h2 + ' cm. Чему равен средний объём одного шарика в cm³?',
        eachV + ' cm³', [totalV + ' cm³', (eachV * 2) + ' cm³', (L * W * h2 / n) + ' cm³'],
        'Сначала найдём для ' + n + ' шариков общий объём: ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + totalV + ' cm³; затем разделим на ' + n + ' и получим для каждого шарика ' + eachV + ' cm³。',
        { mode: 'word', svg: H.SVG.tank(L, W, h1, h2, n + ' шариков') });
    },
    function () { // T03 量杯刻度法求物體體積（mL ↔ cm³）
      var v1 = H.pick([250, 300, 350, 400]);
      var dv = H.pick([85, 120, 145, 175, 210]);
      var v2 = v1 + dv;
      return H.mkQ(1, 'В мерном стакане было ' + v1 + ' mL воды. После полного погружения железного шара уровень воды поднялся до ' + v2 + ' mL. Чему равен объём этого железного шара в cm³?',
        dv + ' cm³', [v2 + ' cm³', v1 + ' cm³', (dv * 10) + ' cm³'],
        '1 mL = 1 cm³, объём железного шара = ' + v2 + ' − ' + v1 + ' = ' + dv + ' cm³。', { mode: 'fill' });
    },
    function () { // T04 升與立方厘米單位換算
      var L = H.pick([1.5, 2.4, 3.2, 4.5, 0.75]);
      var cm3 = Math.round(L * 1000);
      return H.mkQ(1, 'Разбей ' + L + ' L перевести в cm³:', cm3 + ' cm³',
        [(L * 100) + ' cm³', (L * 10) + ' cm³', (cm3 * 10) + ' cm³'],
        '1 L = 1000 mL = 1000 cm³, поэтому ' + L + ' л = ' + cm3 + ' cm³。', { mode: 'fill' });
    },
    function () { // T05 立方厘米化升
      var cm3 = H.pick([1200, 2500, 3600, 4800, 750]);
      var L = H.fmt(cm3 / 1000, 2);
      return H.mkQ(1, 'Вместимость аквариума равна ' + cm3 + ' cm³. Сколько это литров (L)?', L + ' л',
        [H.fmt(cm3 / 100, 1) + ' л', H.fmt(cm3 / 10, 1) + ' л', cm3 + ' л'],
        cm3 + ' ÷ 1000 = ' + L + ' л.', { mode: 'fill' });
    },
    function () { // T06 已知容器內部尺寸求容量（升）
      var L = H.pick([20, 25, 30]), W = H.pick([10, 20]), Hh = H.pick([15, 20, 25]);
      var capL = H.fmt((L * W * Hh) / 1000, 1);
      return H.mkQ(1, 'Внутренние размеры прямоугольного бака: длина ' + L + ' cm, ширина ' + W + ' cm, высотой ' + Hh + ' cm. Сколько литров воды максимум он может вместить?',
        capL + ' л', [(L * W * Hh) + ' л', H.fmt((L * W * Hh) / 100, 1) + ' л', H.fmt((L * W * Hh) / 1000 + 2, 1) + ' л'],
        'Вместимость = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + (L * W * Hh) + ' cm³ = ' + capL + ' л.', { mode: 'fill' });
    },
    function () { // T07 取出物體後水位下降求體積
      var L = H.pick([12, 15, 20]), W = H.pick([10, 12]);
      var h2 = H.ri(10, 14), dh = H.ri(2, 4), h1 = h2 - dh;
      var vol = L * W * dh;
      return H.mkQ(1, 'Прямоугольный аквариум имеет длину ' + L + ' cm, ширина ' + W + ' cm, внутри полностью погружён коралл, и глубина воды равна ' + h2 + ' cm. После извлечения коралла уровень воды опустился до ' + h1 + ' cm. Чему равен объём коралла в cm³?',
        vol + ' cm³', [(L * W * h1) + ' cm³', (L * W * h2) + ' cm³', (vol / 2) + ' cm³'],
        'Объём опустившейся воды равен объёму коралла: ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T08 已知物體體積反推水位上升高度
      var L = H.pick([10, 12, 15, 20]), W = H.pick([8, 10]);
      var dh = H.ri(2, 5), vol = L * W * dh;
      return H.mkQ(1, 'Длина ' + L + ' cm, ширина ' + W + ' cm налито немного воды. После полного погружения металлического бруска объёмом ' + vol + ' cm³ (вода не перелилась через край) на сколько cm поднялся уровень воды?',
        dh + ' cm', [(dh + 2) + ' cm', (vol / L) + ' cm', (dh * 2) + ' cm'],
        'Высота подъёма = объём тела ÷ площадь дна = ' + vol + ' ÷ (' + L + ' × ' + W + ') = ' + dh + ' cm。', { mode: 'fill' });
    },
    function () { // T09 滿水箱溢水法求體積
      var overflow = H.pick([180, 240, 320, 450]);
      return H.mkQ(1, 'В [доверху наполненный] отливной сосуд полностью погрузили деревянную фигурку, и вылившаяся вода доверху заполнила мерный стакан на ' + overflow + ' mL. Чему равен объём этой фигурки в cm³?',
        overflow + ' cm³', [(overflow * 2) + ' cm³', (overflow / 10) + ' cm³', (overflow + 100) + ' cm³'],
        'Когда сосуд полон, объём вылившейся воды = объёму погружённого тела = ' + overflow + ' mL = ' + overflow + ' cm³。', { mode: 'mc' });
    },
    function () { // T10 倒入固定升數的水求水深
      var L = H.pick([20, 25]), W = H.pick([10, 20]);
      var h = H.ri(4, 12);
      var Ltr = H.fmt((L * W * h) / 1000, 1);
      return H.mkQ(1, 'Разбей ' + Ltr + ' L чистой воды налили в пустой прямоугольный аквариум длиной ' + L + ' cm, ширина ' + W + ' cm. Какой будет глубина воды в аквариуме в cm?',
        h + ' cm', [(h * 10) + ' cm', H.fmt(h / 10, 1) + ' cm', (h + 2) + ' cm'],
        Ltr + ' л = ' + (L * W * h) + ' cm³; глубина воды = ' + (L * W * h) + ' ÷ (' + L + ' × ' + W + ') = ' + h + ' cm。', { mode: 'word' });
    },
    function () { // T11 正方體容器容量（立方分米 / 升）
      var s = H.pick([10, 20, 30]);
      var capL = (s * s * s) / 1000;
      return H.mkQ(1, 'Пластмассовый контейнер в форме куба имеет внутреннюю длину ребра ' + s + ' cm. Сколько литров воды максимум он может вместить?',
        capL + ' л', [(s * s * s) + ' л', (s * 3) + ' л', (capL * 10) + ' л'],
        s + ' × ' + s + ' × ' + s + ' = ' + (s * s * s) + ' cm³ = ' + capL + ' л.', { mode: 'fill' });
    },
    function () { // T12 排水法基本條件判斷（概念選擇）
      return H.mkQ(1, 'Какое условие [обязательно] должно выполняться при точном измерении объёма камня неправильной формы способом вытеснения воды?',
        'Камень должен быть полностью погружён в воду',
        ['Камень должен плавать на поверхности воды', 'Бак должен быть заранее наполнен водой до самых краёв', 'Бак обязательно должен быть кубическим', ],
        'Если тело погружено в воду только наполовину, вытесненная вода равна лишь объёму погружённой части, и нельзя измерить полный объём; поэтому погружение должно быть полным.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 無蓋厚木箱容量（高只減 1 倍厚度！香港呈分試必考！）
      var th = H.pick([1, 2]);
      var outL = 20 + 2 * th, outW = 15 + 2 * th, outH = 10 + th;
      var cap = 20 * 15 * 10; // 3000 cm³ = 3 L
      var wrongH = 20 * 15 * (10 - th);
      return H.mkQ(2, '[Открытый сверху (без крышки)] толстостенный деревянный ящик сделан из досок толщиной ' + th + ' cm. Снаружи его длина составляет ' + outL + ' cm, ширина ' + outW + ' cm, высотой ' + outH + ' cm. Чему равна его вместимость в cm³?',
        cap + ' cm³', [wrongH + ' cm³', (outL * outW * outH) + ' cm³', ((outL - th) * (outW - th) * (outH - th)) + ' cm³'],
        'Классическая ловушка! «Без крышки» означает, что доска есть только снизу, а сверху крышки нет: внутренняя длина = ' + outL + ' − 2×' + th + ' = 20 cm, внутренняя ширина = ' + outW + ' − 2×' + th + ' = 15 cm, а из внешней высоты вычитаем толщину только 1 раз = ' + outH + ' − ' + th + ' = 10 cm! Вместимость = 20×15×10 = ' + cap + ' cm³。',
        { mode: 'word', trap: 'Толстостенный ящик без крышки (толщина из высоты вычитается 1 раз)' });
    },
    function () { // T14 裝正方體積木「逐邊取整」（切勿用總體積直接除！）
      var s = 3;
      var L = 11, W = 7, Hh = 8; // 3 * 2 * 2 = 12 塊 (vs floor(616/27)=22!)
      var ans = Math.floor(L / s) * Math.floor(W / s) * Math.floor(Hh / s);
      var wrong = Math.floor((L * W * Hh) / (s * s * s));
      return H.mkQ(2, 'Внутренние размеры прямоугольной картонной коробки: длина ' + L + ' cm, ширина ' + W + ' cm, высотой ' + Hh + ' cm. Сколько максимум кубиков с ребром ' + s + ' cm можно уложить в эту коробку?',
        ans + ' шт.', [wrong + ' шт.', (ans + 4) + ' шт.', (ans * 2) + ' шт.'],
        'Важная ловушка «округления по каждому измерению»! Нельзя просто делить объём на объём (получится ошибочно ' + wrong + ' шт.), нужно посчитать, сколько помещается вдоль каждой стороны: по длине 11÷3=3 шт., по ширине 7÷3=2 шт., по высоте 8÷3=2 слоя, максимум поместится 3 × 2 × 2 = ' + ans + ' шт.',
        { mode: 'mc', trap: 'Укладка кубиков: округление по каждому измерению' });
    },
    function () { // T15 水未滿但放入大物體導致「滿箱後再溢出」！
      var L = 20, W = 10, boxH = 15, h1 = 12;
      var overflow = H.pick([150, 250, 350]);
      var emptySpace = L * W * (boxH - h1); // 600
      var vol = emptySpace + overflow;
      return H.mkQ(2, 'Длина ' + L + ' cm, ширина ' + W + ' cm, высотой ' + boxH + ' cm налита вода глубиной ' + h1 + ' cm. После полного погружения большого камня бак наполнился до краёв и перелилось ' + overflow + ' mL воды. Чему равен объём большого камня в cm³?',
        vol + ' cm³', [overflow + ' cm³', emptySpace + ' cm³', (L * W * h1 + overflow) + ' cm³'],
        'Ловушка с наполнением и переливом: объём камня = заполнение оставшегося пространства + вылившаяся вода = ' + L + '×' + W + '×(' + boxH + '−' + h1 + ') + ' + overflow + ' = ' + emptySpace + ' + ' + overflow + ' = ' + vol + ' cm³!',
        { mode: 'word', trap: 'Погружение тела в неполный бак с переливом воды' });
    },
    function () { // T16 單位混用（長 0.5 米、闊 20 厘米、水位上升 40 毫米）
      var Lcm = 50, Wcm = 20, dhCm = H.pick([3, 4, 5]);
      var vol = Lcm * Wcm * dhCm;
      return H.mkQ(2, 'Внутренние размеры прямоугольного бака: «длина 0.5 м», «ширина 20 см». После полного погружения модели уровень воды поднялся на « ' + (dhCm * 10) + ' мм». Чему равен объём модели в cm³?',
        vol + ' cm³', [(0.5 * 20 * dhCm * 10) + ' cm³', (vol * 10) + ' cm³', (vol / 10) + ' cm³'],
        'Сначала переведём всё в сантиметры: 0.5 м = 50 cm, ' + (dhCm * 10) + ' мм = ' + dhCm + ' cm; объём = 50 × 20 × ' + dhCm + ' = ' + vol + ' cm³。',
        { mode: 'fill', trap: 'Смешанное использование единиц измерения: метры, сантиметры, миллиметры' });
    },
    function () { // T17 問「上升至多少 cm」vs「上升了多少 cm」（審題關鍵字！）
      var L = 20, W = 10, h1 = H.ri(6, 9), dh = H.ri(2, 4), vol = L * W * dh;
      return H.mkQ(2, 'Длина ' + L + ' cm, ширина ' + W + ' cm первоначальная глубина воды была ' + h1 + ' cm. После полного погружения декоративного камня объёмом ' + vol + ' cm³ (вода не перелилась) до какой глубины в cm [поднялся] уровень воды?',
        (h1 + dh) + ' cm', [dh + ' cm', (h1 + dh + 2) + ' cm', (h1 - dh) + ' cm'],
        'Ловушка в условии: «поднялся на» ' + dh + ' cm, но в задаче спрашивается, «до какого уровня поднялся» — текущая глубина = ' + h1 + ' + ' + dh + ' = ' + (h1 + dh) + ' cm!',
        { mode: 'mc', trap: 'Ловушка с ключевыми словами: «поднялся на» против «поднялся до»' });
    },
    function () { // T18 一大一小兩件物體先後放入（分步相減求第二件）
      var L = 10, W = 10, h0 = 6, h1 = 9, h2 = H.pick([11, 12, 13]);
      var vB = L * W * (h2 - h1);
      return H.mkQ(2, 'В баке с площадью дна 100 cm² первоначальная глубина воды была ' + h0 + ' cm. Сначала в него опустили большой шар, и уровень воды поднялся до ' + h1 + ' cm; затем опустили маленький шар (оба шара полностью под водой), и уровень воды поднялся до ' + h2 + ' cm. Чему равен объём шарика (в cm³)?',
        vB + ' cm³', [(L * W * (h2 - h0)) + ' cm³', (L * W * (h1 - h0)) + ' cm³', (L * W * h2) + ' cm³'],
        'Шарик поднял уровень воды только с ' + h1 + ' cm до ' + h2 + ' cm, поэтому объём шарика = 100 × (' + h2 + ' − ' + h1 + ') = ' + vB + ' cm³ (не вычитайте исходную глубину ' + h0 + ' cm)。',
        { mode: 'fill', trap: 'При последовательном погружении двух тел учитывайте только вторую разность уровней воды' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 一個大球＋兩個小球 vs 一個大球＋五個小球（消元比較求單球體積！）
      var vSmall = H.pick([30, 40, 50, 60]);
      var vBig = H.pick([120, 150, 180]);
      var w1 = vBig + 2 * vSmall;
      var w2 = vBig + 5 * vSmall;
      return H.mkQ(3, 'В переливной сосуд, доверху наполненный водой, опустили 1 большой и 2 маленьких железных шара — вылилось ' + w1 + ' mL воды; если опустить 1 большой и 5 маленьких железных шаров, выльется ' + w2 + ' mL воды. Чему равен объём одного большого железного шара (в cm³)?',
        vBig + ' cm³', [vSmall + ' cm³', (w1 - vSmall) + ' cm³', (vBig + vSmall) + ' cm³'],
        'Разница между двумя опытами — 3 маленьких железных шара: (' + w2 + ' − ' + w1 + ') ÷ 3 = ' + vSmall + ' cm³; большой железный шар = ' + w1 + ' − 2 × ' + vSmall + ' = ' + vBig + ' cm³。',
        { mode: 'word', trap: 'Метод вытеснения воды: исключение и нахождение объёмов большого и маленького шаров' });
    },
    function () { // T20 水箱倒水轉換容器（體積不變求新水深）
      var L1 = 20, W1 = 15, h1 = H.pick([8, 10, 12]);
      var L2 = 25, W2 = 12;
      var h2 = (L1 * W1 * h1) / (L2 * W2);
      return H.mkQ(3, 'В баке А длиной ' + L1 + ' cm, ширина ' + W1 + ' cm глубина воды составляет ' + h1 + ' cm. Всю воду из бака А перелили в пустой бак Б длиной ' + L2 + ' cm, ширина ' + W2 + ' cm. Чему равна глубина воды в баке Б (в cm)?',
        h2 + ' cm', [h1 + ' cm', (h2 + 2) + ' cm', (h2 * 2) + ' cm'],
        'Объём воды не изменился: ' + L1 + ' × ' + W1 + ' × ' + h1 + ' = ' + (L1 * W1 * h1) + ' cm³; глубина воды в баке Б = ' + (L1 * W1 * h1) + ' ÷ (' + L2 + ' × ' + W2 + ') = ' + h2 + ' cm。',
        { mode: 'word', trap: 'При переливании в другой сосуд объём воды не меняется' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ru'];
  B.P6 = B.P6 || {};

  // =========================================================================
  // 07. MATH-P6-07-CIRCUM：圓周（一）（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-07-CIRCUM'] = [
    function () { // T01 已知直徑求圓周（π = 3.14，附圖）
      var d = H.pick([6, 8, 10, 12, 15, 20]);
      var c = H.rd(d * 3.14, 2);
      return H.mkQ(1, 'На рисунке диаметр окружности равен ' + d + ' cm. Найдите длину этой окружности. (Примите π = 3.14)',
        H.fmt(c) + ' cm', [H.fmt(H.rd(c * 2, 2)) + ' cm', H.fmt(H.rd(c / 2, 2)) + ' cm', H.fmt(H.rd(3.14 * (d / 2) * (d / 2), 2)) + ' cm'],
        'Длина окружности = π × диаметр = 3.14 × ' + d + ' = ' + H.fmt(c) + ' cm。', { mode: 'fill', svg: H.SVG.circle(d, true, 'cm') });
    },
    function () { // T02 已知半徑求圓周（π = 3.14，附圖）
      var r = H.pick([4, 5, 6, 8, 10, 12]);
      var c = H.rd(2 * r * 3.14, 2);
      return H.mkQ(1, 'На рисунке радиус окружности равен ' + r + ' cm. Найдите длину этой окружности. (Примите π = 3.14)',
        H.fmt(c) + ' cm', [H.fmt(H.rd(r * 3.14, 2)) + ' cm', H.fmt(H.rd(r * r * 3.14, 2)) + ' cm', H.fmt(H.rd(c + 3.14, 2)) + ' cm'],
        'Сначала найдём диаметр по радиусу: ' + r + ' × 2 = ' + (2 * r) + ' cm; длина окружности = 3.14 × ' + (2 * r) + ' = ' + H.fmt(c) + ' cm。',
        { mode: 'fill', svg: H.SVG.circle(r, false, 'cm') });
    },
    function () { // T03 已知 7 的倍數直徑求圓周（π = 22/7）
      var d = H.pick([7, 14, 21, 28, 35, 42]);
      var c = (d * 22) / 7;
      return H.mkQ(1, 'Диаметр круглой тарелки равен ' + d + ' cm. Чему равна длина её окружности (в cm)? (Примите π = 22/7)',
        c + ' cm', [(c * 2) + ' cm', (c / 2) + ' cm', (d * 3) + ' cm'],
        'Диаметр кратен 7, поэтому с π = 22/7 удобнее и точнее всего сократить: ' + d + ' × 22/7 = ' + c + ' cm。', { mode: 'fill' });
    },
    function () { // T04 已知 7 的倍數半徑求圓周（π = 22/7）
      var r = H.pick([7, 14, 21, 35]);
      var c = (2 * r * 22) / 7;
      return H.mkQ(1, 'Радиус круглой клумбы равен ' + r + ' м. Вокруг клумбы по краю поставили проволочную ограду. Какова длина ограды (в м)? (Примите π = 22/7)',
        c + ' м', [(c / 2) + ' м', (r * 2) + ' м', (c + 22) + ' м'],
        'Длина окружности = 2 × ' + r + ' × 22/7 = ' + c + ' м.', { mode: 'word' });
    },
    function () { // T05 已知圓周反求直徑（π = 3.14）
      var d = H.pick([5, 8, 10, 12, 15, 20]);
      var c = H.rd(d * 3.14, 2);
      return H.mkQ(1, 'Длина окружности равна ' + H.fmt(c) + ' cm. Чему равен её диаметр (в cm)? (Примите π = 3.14)',
        d + ' cm', [(d / 2) + ' cm', (d * 2) + ' cm', H.fmt(H.rd(c * 3.14, 1)) + ' cm'],
        'Диаметр = длина окружности ÷ π = ' + H.fmt(c) + ' ÷ 3.14 = ' + d + ' cm。', { mode: 'fill' });
    },
    function () { // T06 已知圓周反求半徑（π = 22/7）
      var r = H.pick([7, 14, 21, 28]);
      var c = (2 * r * 22) / 7;
      return H.mkQ(1, 'Верёвкой длиной ' + c + ' cm проволоки согнули в окружность. Чему равен радиус этой окружности (в cm)? (Примите π = 22/7)',
        r + ' cm', [(r * 2) + ' cm', (r / 2) + ' cm', (c / 2) + ' cm'],
        'Диаметр = ' + c + ' ÷ 22/7 = ' + (r * 2) + ' cm; радиус = ' + (r * 2) + ' ÷ 2 = ' + r + ' cm。', { mode: 'fill' });
    },
    function () { // T07 車輪滾動 N 圈的距離（米）
      var d = H.pick([50, 60, 70]);
      var turns = H.pick([10, 20, 50]);
      var pi = d === 70 ? (22 / 7) : 3.14;
      var distM = H.rd((d * pi * turns) / 100, 2);
      var piLbl = d === 70 ? '22/7' : '3.14';
      return H.mkQ(1, 'Диаметр колеса велосипеда равен ' + d + ' cm. Колесо сделало ' + turns + ' полных оборотов вперёд. Какое расстояние (в м) оно проехало? (Примите π = ' + piLbl + ')',
        H.fmt(distM) + ' м', [H.fmt(H.rd(distM * 100, 1)) + ' м', H.fmt(H.rd(distM / 2, 2)) + ' м', H.fmt(H.rd(distM * 2, 2)) + ' м'],
        'Расстояние за 1 оборот = ' + d + ' × ' + piLbl + ' = ' + H.fmt(H.rd(d * pi, 1)) + ' cm；' + turns + ' об. = ' + H.fmt(H.rd(d * pi * turns, 1)) + ' cm = ' + H.fmt(distM) + ' м (не забудьте перевести в метры!).',
        { mode: 'word' });
    },
    function () { // T08 圓的性質概念判斷（最長弦、無數條對稱軸）
      return H.mkQ(1, 'Какое из следующих утверждений о свойствах окружности (круга) является 【ВЕРНЫМ】?',
        'В одной и той же окружности диаметр в 2 раза больше радиуса, и у круга бесконечно много осей симметрии',
        ['Точное значение числа π равно ровно 3.14', 'Число π у большой окружности больше, чем у маленькой', 'У круга всего 4 оси симметрии'],
        'Независимо от размера окружности число π — постоянная бесконечная непериодическая десятичная дробь (около 3.14159…), а 3.14 — лишь приближённое значение; у круга бесконечно много осей симметрии.', { mode: 'mc' });
    },
    function () { // T09 兩個圓的圓周相差（直徑差 × π）
      var d1 = H.pick([14, 21, 28]), d2 = d1 - 7;
      var diff = ((d1 - d2) * 22) / 7;
      return H.mkQ(1, 'Диаметр большой окружности равен ' + d1 + ' cm, а диаметр маленькой — ' + d2 + ' cm. На сколько cm длина большой окружности больше длины маленькой? (Примите π = 22/7)',
        diff + ' cm', [(diff * 2) + ' cm', '7 cm', (diff + 7) + ' cm'],
        'Разность длин окружностей = (' + d1 + ' − ' + d2 + ') × 22/7 = 7 × 22/7 = ' + diff + ' cm。', { mode: 'fill' });
    },
    function () { // T10 時鐘分針針尖 1 小時走過距離
      var r = H.pick([7, 10, 14]);
      var pi = r === 10 ? 3.14 : (22 / 7);
      var piLbl = r === 10 ? '3.14' : '22/7';
      var ans = H.rd(2 * r * pi, 2);
      return H.mkQ(1, 'Длина минутной стрелки настенных часов равна ' + r + ' cm. Сколько cm пройдёт кончик минутной стрелки за 1 час? (Примите π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(r * pi, 2)) + ' cm', H.fmt(H.rd(ans * 12, 1)) + ' cm', H.fmt(H.rd(r * r * pi, 1)) + ' cm'],
        'Длина минутной стрелки — это радиус ' + r + ' cm; за 1 час стрелка делает ровно 1 полный оборот: 2 × ' + r + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T11 圓周與半徑倍數變化規律
      var k = H.pick([2, 3, 4]);
      return H.mkQ(1, 'Радиус окружности увеличили в ' + k + ' раз(а). Во сколько раз увеличится длина её окружности?',
        k + ' раз(а)', [(k * k) + ' раз(а)', (k * 2) + ' раз(а)', 'Не изменилось'],
        'Так как C = 2πr, длина окружности прямо пропорциональна радиусу: при увеличении радиуса в ' + k + ' раз(а) длина окружности также увеличится в ' + k + ' раз(а) (а площадь — в ' + (k * k) + ' раз(а)!).', { mode: 'mc' });
    },
    function () { // T12 繩子繞樹幹 N 圈求樹幹直徑
      var d = H.pick([20, 30, 40]);
      var wraps = H.pick([3, 4, 5]);
      var rope = H.rd(d * 3.14 * wraps, 2);
      return H.mkQ(1, 'Из проволоки длиной ' + H.fmt(rope) + ' cm бечёвки точно хватило, чтобы обмотать круглый ствол дерева ' + wraps + ' раз(а). Чему равен диаметр поперечного сечения ствола (в cm)? (Примите π = 3.14)',
        d + ' cm', [(d * wraps) + ' cm', (d / 2) + ' cm', (d + 10) + ' cm'],
        'Сначала найдём длину 1 витка (окружности): ' + H.fmt(rope) + ' ÷ ' + wraps + ' = ' + H.fmt(H.rd(d * 3.14, 2)) + ' cm; диаметр = ÷ 3.14 = ' + d + ' cm。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 繩子繞圓柱後還「餘下」一段（先減餘繩再求直徑）
      var d = H.pick([14, 21, 28]), wraps = 2, extra = H.ri(6, 18);
      var total = (d * 22 / 7) * wraps + extra;
      return H.mkQ(2, H.pick(H.NAMES) + ' Из проволоки длиной ' + total + ' cm верёвки обмотали вокруг цилиндрической банки ' + wraps + ' раз(а), и осталось ещё ' + extra + ' cm. Чему равен диаметр дна банки (в cm)? (Примите π = 22/7)',
        d + ' cm', [H.fmt(H.rd(total / wraps / (22 / 7), 1)) + ' cm', (d * 2) + ' cm', (d / 2) + ' cm'],
        'Сначала вычтем оставшиеся ' + extra + ' cm：(' + total + ' − ' + extra + ') ÷ ' + wraps + ' = ' + (d * 22 / 7) + ' cm; диаметр = ÷ 22/7 = ' + d + ' cm。',
        { mode: 'word', trap: 'Сначала вычесть остаток верёвки, затем разделить на число витков' });
    },
    function () { // T14 長方形紙剪出【最大】的圓求圓周（直徑 = 闊，非長！）
      var W = H.pick([14, 20, 28]), L = W + H.pick([6, 10, 12]);
      var pi = W === 20 ? 3.14 : (22 / 7);
      var piLbl = W === 20 ? '3.14' : '22/7';
      var ans = H.rd(W * pi, 2);
      return H.mkQ(2, 'Из прямоугольного листа бумаги размером ' + L + ' cm, ширина ' + W + ' cm прямоугольного листа бумаги вырезали 【наибольший】 круг. Чему равна длина его окружности (в cm)? (Примите π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(L * pi, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm', (2 * (L + W)) + ' cm'],
        'Диаметр наибольшего круга ограничен меньшей стороной прямоугольника (шириной ' + W + ' cm, а вовсе не длиной ' + L + ' cm)! Длина окружности = ' + W + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'mc', trap: 'Вырезание наибольшего круга из прямоугольника (диаметр = ширина)' });
    },
    function () { // T15 滾輪測距離（已知距離「米」求轉動圈數 — 單位混用！）
      var r = 35; // d = 70 cm -> C = 220 cm = 2.2 m
      var turns = H.pick([20, 30, 50, 100]);
      var distM = H.rd(2.2 * turns, 1);
      return H.mkQ(2, 'Радиус измерительного колеса равен ' + r + ' cm. Оно прокатилось по прямой дорожке на ' + H.fmt(distM) + ' м. Сколько полных оборотов сделало колесо? (Примите π = 22/7)',
        turns + ' кругов', [(turns * 2) + ' кругов', H.fmt(turns / 100) + ' кругов', (turns + 10) + ' кругов'],
        'Длина 1 оборота = 2 × 35 × 22/7 = 220 cm = 2.2 м; число оборотов = ' + H.fmt(distM) + ' ÷ 2.2 = ' + turns + ' об. (двойная ловушка: дан радиус + перевод м/см).',
        { mode: 'word', trap: 'Радиус × 2 + смешение единиц м и см' });
    },
    function () { // T16 時鐘分針經過「半小時」或「45 分鐘」走過弧長
      var r = H.pick([14, 28]);
      var mins = H.pick([15, 30, 45]);
      var ans = (2 * r * 22 / 7) * (mins / 60);
      return H.mkQ(2, 'Длина минутной стрелки больших часов равна ' + r + ' cm. С 2 ч 00 мин до 2 ч ' + mins + ' мин дня какой путь (в cm) прошёл кончик минутной стрелки? (Примите π = 22/7)',
        ans + ' cm', [(2 * r * 22 / 7) + ' cm', (ans / 2) + ' cm', (r * 22 / 7) + ' cm'],
        'Прошло ' + mins + ' мин, то есть ' + H.frac(mins, 60) + ' оборота; расстояние = 2 × ' + r + ' × 22/7 × ' + H.frac(mins, 60) + ' = ' + ans + ' cm。',
        { mode: 'fill', trap: 'Перевод минут на циферблате в долю оборота' });
    },
    function () { // T17 鐵線由正方形改圍成圓形（周界不變反求直徑）
      var d = H.pick([14, 28]);
      var c = (d * 22) / 7; // 44 or 88 -> divisible by 4!
      var side = c / 4;
      return H.mkQ(2, 'Проволоку, из которой был согнут квадрат со стороной ' + side + ' cm, распрямили и согнули в окружность. Чему равен диаметр этой окружности (в cm)? (Примите π = 22/7)',
        d + ' cm', [(d / 2) + ' cm', (side * 2) + ' cm', c + ' cm'],
        'Общая длина проволоки не изменилась = ' + side + ' × 4 = ' + c + ' cm; диаметр окружности = ' + c + ' ÷ 22/7 = ' + d + ' cm。',
        { mode: 'fill', trap: 'Квадрат перегнули в окружность — периметр не изменился' });
    },
    function () { // T18 問「圓周」卻給「正方形內切圓」提示誤導
      var s = H.pick([10, 14, 20]);
      var pi = s === 14 ? (22 / 7) : 3.14;
      var piLbl = s === 14 ? '22/7' : '3.14';
      var ans = H.rd(s * pi, 2);
      return H.mkQ(2, 'На рисунке круг вписан в квадрат со стороной ' + s + ' cm. Найдите длину окружности этого круга. (Примите π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [(s * 4) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm', H.fmt(H.rd((s / 2) * (s / 2) * pi, 2)) + ' cm'],
        'Диаметр вписанного круга равен стороне квадрата ' + s + ' cm (не радиусу!), длина окружности = ' + s + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.ringOrSquare('square', s, 0, 'cm'), trap: 'Сторона квадрата = диаметр вписанного круга' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 捆綁兩個相同圓柱罐子一圈所需繩長（1 個圓周 ＋ 2 條直徑！）
      var d = H.pick([7, 10, 14]);
      var pi = d === 10 ? 3.14 : (22 / 7);
      var piLbl = d === 10 ? '3.14' : '22/7';
      var ans = H.rd(d * pi + 2 * d, 2);
      return H.mkQ(3, 'Верёвкой туго обвязали в один оборот 2 цилиндрические банки, диаметр сечения каждой из которых равен ' + d + ' cm (без учёта длины узла). Сколько минимум cm верёвки потребуется? (Примите π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(2 * d * pi, 2)) + ' cm', H.fmt(H.rd(d * pi, 2)) + ' cm', H.fmt(H.rd(d * pi + 4 * d, 2)) + ' cm'],
        'Две полуокружности по краям вместе образуют ровно 1 целую окружность (' + H.fmt(H.rd(d * pi, 2)) + ' cm), а два прямых участка сверху и снизу — каждый по 1 диаметру (2 × ' + d + ' = ' + (2 * d) + ' cm), итого ' + H.fmt(ans) + ' cm!',
        { mode: 'word', trap: 'Обвязка двух круглых банок = 1 окружность + 2 диаметра' });
    },
    function () { // T20 兩個同心圓跑道內外圈起跑線相差（2π × 跑道闊度）
      var gap = H.pick([1, 1.5, 2]);
      var diff = H.rd(2 * 3.14 * gap, 2);
      return H.mkQ(3, 'На круглом стадионе есть внутренняя и внешняя концентрические беговые дорожки на расстоянии ' + gap + ' м друг от друга (радиус внутренней дорожки 20 м). На сколько м внешняя дорожка длиннее внутренней за один круг? (Примите π = 3.14)',
        H.fmt(diff) + ' м', [H.fmt(H.rd(3.14 * gap, 2)) + ' м', gap + ' м', H.fmt(H.rd(2 * 3.14 * 20, 2)) + ' м'],
        'Радиус внешней дорожки больше радиуса внутренней на ' + gap + ' м, разность длин = 2 × 3.14 × ' + gap + ' = ' + H.fmt(diff) + ' м (и не зависит от радиуса внутренней дорожки 20 м!).',
        { mode: 'word', trap: 'Разность длин концентрических окружностей = 2π × ширина' });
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
      return H.mkQ(1, 'Диаметр полукруга равен ' + d + ' cm. Найдите 【длину дуги】 этого полукруга (без учёта диаметра, примите π = ' + piLbl + '): ',
        H.fmt(arc) + ' cm', [H.fmt(H.rd(arc + d, 2)) + ' cm', H.fmt(H.rd(arc * 2, 2)) + ' cm', H.fmt(H.rd(arc + d / 2, 2)) + ' cm'],
        'Внимание: в задаче спрашивается только «длина дуги»: длина дуги полуокружности = ' + d + ' × ' + piLbl + ' ÷ 2 = ' + H.fmt(arc) + ' cm。', { mode: 'fill' });
    },
    function () { // T02 半圓周界（已知直徑，附圖）
      var d = H.pick([10, 14, 20, 28]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      var ans = H.rd(arc + d, 2);
      return H.mkQ(1, 'На рисунке дан полукруг диаметром ' + d + ' cm. Найдите 【периметр】 этого полукруга. (Примите π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + d / 2, 2)) + ' cm', H.fmt(H.rd(d * pi, 2)) + ' cm'],
        'Периметр полукруга = длина дуги полуокружности + диаметр = ' + H.fmt(arc) + ' + ' + d + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_d', d, 0, 'cm') });
    },
    function () { // T03 半圓周界（已知半徑，附圖）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd(r * pi, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'На рисунке радиус полукруга равен ' + r + ' cm. Найдите периметр этого полукруга. (Примите π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * arc, 2)) + ' cm'],
        'Периметр полукруга = πr + 2r = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm (не забудьте прибавить два радиуса, то есть диаметр!).',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_r', r, 0, 'cm') });
    },
    function () { // T04 四分一圓周界（附圖）
      var r = H.pick([7, 10, 14, 20]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 4, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'На рисунке дан сектор в 1/4 круга радиусом ' + r + ' cm. Найдите его периметр. (Примите π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        'Периметр четверти круга = 1/4 длины окружности + два радиуса = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('quarter', r, 0, 'cm') });
    },
    function () { // T05 跑道周界（兩半圓 + 兩直道，附圖）
      var d = H.pick([28, 42, 70]), straight = H.pick([50, 80, 100]);
      var c = (d * 22) / 7;
      var ans = c + 2 * straight;
      return H.mkQ(1, 'На рисунке беговая дорожка стадиона состоит из прямоугольника посередине и двух полукругов слева и справа. Длина прямого участка — ' + straight + ' м, ширина (диаметр полукруга) — ' + d + ' м. Какова полная длина одного круга дорожки (в м)? (Примите π = 22/7)',
        ans + ' м', [(c + straight) + ' м', (c + 2 * straight + 2 * d) + ' м', (2 * (straight + d)) + ' м'],
        'Левый и правый полукруги вместе образуют 1 полную окружность (' + d + ' × 22/7 = ' + c + ' м), плюс два прямых участка сверху и снизу (' + straight + ' × 2 = ' + (2 * straight) + ' м), итого ' + ans + ' м (не прибавляйте пунктирные диаметры!).',
        { mode: 'word', svg: H.SVG.semiOrTrack('track', d, straight, 'м') });
    },
    function () { // T06 3/4 圓（缺一角食鬼）周界
      var r = H.pick([7, 14, 20]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) * 0.75, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'От круглой пиццы (радиусом ' + r + ' cm) отрезали 1/4. Чему равен периметр оставшихся 3/4 пиццы (в cm)? (Примите π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        'Периметр = 3/4 длины окружности + два радиуса по линиям разреза = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T07 60° 扇形弧長
      var r = H.pick([6, 12, 21]);
      var pi = r === 21 ? (22 / 7) : 3.14;
      var piLbl = r === 21 ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 6, 2);
      return H.mkQ(1, 'Дан круговой сектор с центральным углом 60° и радиусом ' + r + ' cm. Чему равна длина его дуги (в cm)? (Примите π = ' + piLbl + ')',
        H.fmt(arc) + ' cm', [H.fmt(H.rd(arc + 2 * r, 2)) + ' cm', H.fmt(H.rd(arc * 2, 2)) + ' cm', H.fmt(H.rd(arc / 2, 2)) + ' cm'],
        '60° ÷ 360° = 1/6 круга; длина дуги = 2 × ' + r + ' × ' + piLbl + ' × 1/6 = ' + H.fmt(arc) + ' cm。', { mode: 'fill' });
    },
    function () { // T08 120° 扇形周界
      var r = H.pick([6, 15, 21]);
      var pi = r === 21 ? (22 / 7) : 3.14;
      var piLbl = r === 21 ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 3, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Дан круговой сектор с центральным углом 120° и радиусом ' + r + ' cm. Чему равен его 【периметр】 (в cm)? (Примите π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        '120°/360° = 1/3 длины окружности = ' + H.fmt(arc) + ' cm, прибавим два радиуса ' + (2 * r) + ' cm, периметр = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T09 拱門形（上方半圓 + 下方長方形 3 條邊）
      var d = H.pick([14, 20]), sideH = H.pick([12, 15, 20]);
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      var ans = H.rd(arc + d + 2 * sideH, 2);
      return H.mkQ(1, 'Арка состоит из прямоугольника снизу шириной ' + d + ' cm, высотой ' + sideH + ' cm и полукруга сверху диаметром ' + d + ' cm. Найдите внешний периметр всей арки. (Примите π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans + d, 2)) + ' cm', H.fmt(H.rd(arc + 2 * sideH, 2)) + ' cm', H.fmt(H.rd(d * pi + 2 * sideH, 2)) + ' cm'],
        'Внешний периметр включает: длину дуги полуокружности (' + H.fmt(arc) + ') + две боковые прямые стороны (' + (2 * sideH) + ') + нижнюю сторону (' + d + ')= ' + H.fmt(ans) + ' cm (внутренние швы повторно не учитываются).', { mode: 'word' });
    },
    function () { // T10 靠牆圍半圓形菜園（直徑靠牆不需圍欄！）
      var d = H.pick([14, 21, 28]);
      var ans = (d * 22 / 7) / 2;
      return H.mkQ(1, 'Фермер огородил забором у прямой стены полукруглый огород диаметром ' + d + ' м (сторона у стены в заборе не нуждается). Сколько метров забора понадобится? (примите π = 22/7)',
        ans + ' м', [(ans + d) + ' м', (ans * 2) + ' м', (ans + d / 2) + ' м'],
        'Диаметр проходит вдоль стены, поэтому нужна только длина дуги полукруга: ' + d + ' × 22/7 ÷ 2 = ' + ans + ' м.', { mode: 'fill' });
    },
    function () { // T11 兩個相等半圓背對背拼合（S 形波浪弧長）
      var d = H.pick([14, 20]);
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var ans = H.rd(d * pi, 2);
      return H.mkQ(1, 'Две полуокружности с одинаковым диаметром ' + d + ' cm соединили конец к концу в «S-образную» кривую. Какова общая длина этой кривой в cm? (примите π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans / 2, 2)) + ' cm', H.fmt(H.rd(ans + 2 * d, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm'],
        'Две одинаковые полуокружности вместе образуют ровно 1 полную окружность: ' + d + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T12 概念辨析：圓切成兩個半圓，周界總和增加了多少？
      var d = H.pick([10, 12, 16, 20]);
      return H.mkQ(1, 'Круглую карточку диаметром ' + d + ' cm разрезали по диаметру на два полукруга. На сколько cm 【увеличилась】 сумма периметров этих двух полукругов по сравнению с длиной исходной окружности?',
        (d * 2) + ' cm', [d + ' cm', '0 cm (сумма периметров не изменилась)', (d / 2) + ' cm'],
        'Один разрез добавляет «два диаметра» по линии разреза, поэтому сумма периметров увеличивается на 2 × ' + d + ' = ' + (d * 2) + ' cm!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 忘加直徑陷阱（半圓周界標準選擇題）
      var r = H.pick([7, 14]);
      var arc = (r * 22) / 7;
      var ans = arc + 2 * r;
      return H.mkQ(2, 'Радиус полукруглой деревянной дощечки равен ' + r + ' cm. Чему равен её периметр в cm? (примите π = 22/7)',
        ans + ' cm', [arc + ' cm', (arc + r) + ' cm', (2 * arc) + ' cm'],
        'Главная ловушка в 6 классе! К периметру полукруга обязательно нужно прибавить «диаметр (2r = ' + (2 * r) + ' cm)": ' + arc + ' + ' + (2 * r) + ' = ' + ans + ' cm (если прибавить только 1 радиус или забыть диаметр, баллы за всю задачу не засчитываются).',
        { mode: 'mc', trap: 'К периметру полукруга нужно прибавить диаметр (2r)' });
    },
    function () { // T14 已知半圓周界反推半徑／直徑（高頻名校題！）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var p = H.rd(r * pi + 2 * r, 2); // e.g. r=7 -> 36; r=10 -> 51.4
      return H.mkQ(2, 'Периметр полукруга равен ' + H.fmt(p) + ' cm. Найдите радиус этого полукруга. (примите π = ' + piLbl + ')',
        r + ' cm', [(r * 2) + ' cm', H.fmt(H.rd(p / pi, 1)) + ' cm', (r + 2) + ' cm'],
        'Периметр полукруга = (π + 2) × r; r = ' + H.fmt(p) + ' ÷ (' + piLbl + ' + 2) = ' + r + ' cm (ни в коем случае не делите сразу на π!).',
        { mode: 'word', trap: 'Нахождение радиуса по известному периметру полукруга (÷(π+2))' });
    },
    function () { // T15 跑道「跑 N 圈」＋ 單位混用（直道米、闊厘米或總距離公里）
      var d = 70, straight = 90; // 1 圈 = 220 + 180 = 400 m!
      var laps = H.pick([3, 4, 5]);
      var totalKm = H.fmt((400 * laps) / 1000, 1);
      return H.mkQ(2, H.pick(H.NAMES) + ' Спортсменка пробежала по стандартной беговой дорожке с прямой частью 90 м и полукругами диаметром 70 м на концах ' + laps + ' кругов. Сколько 【км】 она пробежала? (примите π = 22/7)',
        totalKm + ' км', [(400 * laps) + ' км', H.fmt((400 * laps + 140 * laps) / 1000, 2) + ' км', H.fmt((400 * laps) / 100, 1) + ' км'],
        '1 круг = 70 × 22/7 + 90 × 2 = 220 + 180 = 400 м; ' + laps + ' круга(-ов) = ' + (400 * laps) + ' м = ' + totalKm + ' км (внимательно переводите метры в километры: ÷ 1000!).',
        { mode: 'word', trap: 'Несколько кругов по дорожке + ловушка перевода м в км' });
    },
    function () { // T16 雙半圓太極／大小半圓組合周界（大弧 ＋ 兩小弧，無直邊！）
      var D = H.pick([14, 28]); // 大半圓直徑 D，底下兩個直徑 D/2 的小半圓 -> 總周界剛好 = πD！
      var ans = (D * 22) / 7;
      return H.mkQ(2, 'Узор состоит из 1 большой полуокружности сверху диаметром ' + D + ' cm и 2 маленьких полуокружностей снизу диаметром по ' + (D / 2) + ' cm каждая (без прямых сторон). Чему равен периметр этого узора в cm? (примите π = 22/7)',
        ans + ' cm', [(ans + D) + ' cm', (ans / 2) + ' cm', (ans * 1.5) + ' cm'],
        'Большая полуокружность = ' + (ans / 2) + ' cm; две маленькие полуокружности вместе равны 1 полной окружности диаметром ' + (D / 2) + ' cm = ' + (ans / 2) + ' cm; общий периметр = ' + ans + ' cm!',
        { mode: 'mc', trap: 'Большая полуокружность + две малые полуокружности (без диаметров)' });
    },
    function () { // T17 扇形周界給「圓心角 90°」與「直徑」混淆陷阱！
      var d = H.pick([20, 28]);
      var r = d / 2;
      var pi = d === 28 ? (22 / 7) : 3.14;
      var piLbl = d === 28 ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 4, 2);
      var ans = H.rd(arc + d, 2);
      return H.mkQ(2, 'От круглой пиццы 【диаметром】 ' + d + ' cm отрезали сектор с центральным углом 90°. Чему равен периметр этого сектора в cm? (примите π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(arc + 2 * d, 2)) + ' cm', H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm'],
        'По условию дан диаметр ' + d + ' cm (радиус ' + r + ' cm): длина дуги = ' + d + ' × ' + piLbl + ' ÷ 4 = ' + H.fmt(arc) + ' cm, плюс два радиуса (всего ' + d + ' cm)= ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', trap: 'Периметр сектора 90° по данному диаметру' });
    },
    function () { // T18 跑道內加兩條虛線直徑是多餘干擾（概念判斷）
      return H.mkQ(2, 'Какое из следующих выражений верно для вычисления 【внешнего периметра】 стандартной беговой дорожки, состоящей из прямоугольника и двух полукругов слева и справа? (пусть длина прямой части L, диаметр полукругов D)',
        'π × D + 2 × L',
        ['π × D + 2 × L + 2 × D', 'π × D + L', '2 × π × D + 2 × L'],
        'Два внутренних диаметра находятся внутри фигуры и не входят во внешний периметр, поэтому нужно сложить только «1 полную окружность (πD) + 2 прямые стороны (2L)».',
        { mode: 'mc', trap: 'Внешний периметр не включает внутренние швы' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓環扇形（同心圓 1/4 圓環周界）
      var R = 14, r = 7; // outer arc = 22, inner arc = 11, two straight segments = 2*(14-7)=14 -> 47 cm!
      var ans = 22 + 11 + 2 * (R - r);
      return H.mkQ(3, 'Бумажный веер имеет форму «четверти кольца» с радиусом большого круга 14 cm и радиусом малого круга 7 cm. Найдите периметр этого веера. (примите π = 22/7)',
        ans + ' cm', ['33 cm', '40 cm', '61 cm'],
        'Длина внешней дуги = 2×14×22/7÷4 = 22 cm; длина внутренней дуги = 2×7×22/7÷4 = 11 cm; длина каждой из двух прямых сторон равна (14 − 7) = 7 cm, всего 22 + 11 + 7×2 = ' + ans + ' cm!',
        { mode: 'word', trap: 'Периметр сектора кольца = внешняя дуга + внутренняя дуга + 2 × ширина кольца' });
    },
    function () { // T20 正方形四邊各向外貼一個半圓（四葉花周界）
      var s = H.pick([7, 10, 14]);
      var pi = s === 10 ? 3.14 : (22 / 7);
      var piLbl = s === 10 ? '3.14' : '22/7';
      var ans = H.rd(2 * s * pi, 2); // 4 個半圓 = 2 個完整圓周！
      return H.mkQ(3, 'На четырёх сторонах квадрата со стороной ' + s + ' cm как на диаметрах построили наружу 4 полукруга, получив четырёхлистный цветок. Найдите 【внешний периметр】 этого цветка. (примите π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans + 4 * s, 2)) + ' cm', H.fmt(H.rd(ans / 2, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm'],
        'Внешний периметр состоит из 4 полуокружностей (= 2 полные окружности); стороны квадрата находятся внутри и не учитываются! Периметр = 2 × ' + s + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'word', trap: 'Внешний периметр четырёхлистника = 2 окружности (без внутреннего квадрата)' });
    }
  ];

  // =========================================================================
  // 09. MATH-P6-09-CIRCAREA：圓面積與圓環面積（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-09-CIRCAREA'] = [
    function () { // T01 已知半徑求圓面積（π = 3.14，附圖）
      var r = H.pick([3, 4, 5, 6, 8, 10]);
      var area = H.rd(3.14 * r * r, 2);
      return H.mkQ(1, 'На рисунке радиус окружности равен ' + r + ' cm. Найдите площадь этого круга. (примите π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(2 * 3.14 * r, 2)) + ' cm²', H.fmt(H.rd(3.14 * r, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²'],
        'Площадь круга = π × радиус × радиус = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' cm² (не напишите cm).',
        { mode: 'fill', svg: H.SVG.circle(r, false, 'cm') });
    },
    function () { // T02 已知直徑求圓面積（π = 3.14，附圖）
      var d = H.pick([8, 10, 12, 16, 20]);
      var r = d / 2, area = H.rd(3.14 * r * r, 2);
      return H.mkQ(1, 'На рисунке диаметр окружности равен ' + d + ' cm. Найдите площадь этого круга. (примите π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * d * d, 2)) + ' cm²', H.fmt(H.rd(3.14 * d, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²'],
        'Сначала найдём радиус: ' + d + ' ÷ 2 = ' + r + ' cm; площадь = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' cm²。',
        { mode: 'fill', svg: H.SVG.circle(d, true, 'cm') });
    },
    function () { // T03 半徑是 7 的倍數求圓面積（π = 22/7）
      var r = H.pick([7, 14, 21]);
      var area = (22 * r * r) / 7;
      return H.mkQ(1, 'Радиус круглого пруда равен ' + r + ' м. Чему равна площадь водной поверхности в m²? (примите π = 22/7)',
        area + ' m²', [((2 * 22 * r) / 7) + ' m²', (area / 2) + ' m²', (area * 2) + ' m²'],
        'Площадь = 22/7 × ' + r + ' × ' + r + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 半圓面積（π = 22/7 或 3.14，附圖）
      var r = H.pick([7, 10, 14]);
      var pi = r === 10 ? 3.14 : (22 / 7);
      var piLbl = r === 10 ? '3.14' : '22/7';
      var area = H.rd((pi * r * r) / 2, 2);
      return H.mkQ(1, 'На рисунке радиус полукруга равен ' + r + ' cm. Найдите площадь этого полукруга. (примите π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(pi * r + 2 * r, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'Площадь полукруга = ' + piLbl + ' × ' + r + ' × ' + r + ' ÷ 2 = ' + H.fmt(area) + ' cm² (для площади диаметр прибавлять не нужно!).',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_r', r, 0, 'cm') });
    },
    function () { // T05 四分一圓面積（附圖）
      var r = H.pick([4, 8, 10, 14]);
      var pi = r === 14 ? (22 / 7) : 3.14;
      var piLbl = r === 14 ? '22/7' : '3.14';
      var area = H.rd((pi * r * r) / 4, 2);
      return H.mkQ(1, 'Как показано на рисунке, найдите площадь четверти круга радиусом ' + r + ' cm. (примите π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(area * 4, 2)) + ' cm²', H.fmt(H.rd((2 * pi * r) / 4 + 2 * r, 2)) + ' cm²'],
        'Площадь четверти круга = ' + piLbl + ' × ' + r + ' × ' + r + ' ÷ 4 = ' + H.fmt(area) + ' cm²。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('quarter', r, 0, 'cm') });
    },
    function () { // T06 圓環面積（大圓減小圓，附圖）
      var pair = H.pick([[10, 6, 3.14, '3.14'], [10, 8, 3.14, '3.14'], [14, 7, 22 / 7, '22/7'], [21, 14, 22 / 7, '22/7']]);
      var R = pair[0], r = pair[1], pi = pair[2], piLbl = pair[3];
      var area = H.rd(pi * (R * R - r * r), 2);
      var wrongDiffSq = H.rd(pi * (R - r) * (R - r), 2);
      return H.mkQ(1, 'Как показано на рисунке, у концентрического кольца радиус большого круга равен ' + R + ' cm, а радиус малого круга равен ' + r + ' cm. Найдите площадь закрашенного кольца. (примите π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(wrongDiffSq) + ' cm²', H.fmt(H.rd(pi * R * R, 2)) + ' cm²', H.fmt(H.rd(pi * (R + r), 2)) + ' cm²'],
        'Площадь кольца = π × (R² − r²) = ' + piLbl + ' × (' + (R * R) + ' − ' + (r * r) + ') = ' + H.fmt(area) + ' cm² (не путайте с π × (R − r)² = ' + H.fmt(wrongDiffSq) + '!)。',
        { mode: 'word', svg: H.SVG.ringOrSquare('ring', R, r, 'cm') });
    },
    function () { // T07 切餅拼長方形公式原理（概念選擇）
      var r = H.pick([5, 7, 10]);
      return H.mkQ(1, 'Круг радиусом ' + r + ' cm разделили на множество равных маленьких секторов и сложили из них фигуру, близкую к прямоугольнику. Чему примерно равны «длина» и «ширина» этого прямоугольника?',
        'Длина = половина окружности (πr), ширина = радиус (r)',
        ['Длина = вся окружность (2πr), ширина = радиус (r)', 'Длина = диаметр (2r), ширина = радиус (r)', 'Длина = половина окружности (πr), ширина = диаметр (2r)'],
        'После сложения в прямоугольник верхняя и нижняя стороны образуются половинами окружности, поэтому длина = πr, а ширина = r, откуда выводится формула площади круга: πr × r = πr².', { mode: 'mc' });
    },
    function () { // T08 已知圓周反求圓面積（兩步必考題！）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var c = H.rd(2 * pi * r, 2);
      var area = H.rd(pi * r * r, 2);
      return H.mkQ(1, 'Длина окружности круглой клумбы равна ' + H.fmt(c) + ' м. Чему равна её площадь в m²? (примите π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(area * 4, 2)) + ' m²', H.fmt(H.rd(c * r, 2)) + ' m²', H.fmt(H.rd(area / 2, 2)) + ' m²'],
        'Шаги: (1) радиус = ' + H.fmt(c) + ' ÷ ' + piLbl + ' ÷ 2 = ' + r + ' м; (2) площадь = ' + piLbl + ' × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' m²。',
        { mode: 'word' });
    },
    function () { // T09 正方形減內接圓陰影面積（附圖）
      var s = H.pick([10, 14, 20]);
      var r = s / 2;
      var pi = s === 14 ? (22 / 7) : 3.14;
      var piLbl = s === 14 ? '22/7' : '3.14';
      var ans = H.rd(s * s - pi * r * r, 2);
      return H.mkQ(1, 'Как показано на рисунке, сторона квадрата равна ' + s + ' cm, в него вписан наибольший возможный круг. Найдите площадь заштрихованной серой части. (примите π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(pi * r * r, 2)) + ' cm²', (s * s) + ' cm²', H.fmt(H.rd(s * s - pi * s, 2)) + ' cm²'],
        'Площадь заштрихованной части = площадь квадрата − площадь круга = ' + (s * s) + ' − ' + H.fmt(H.rd(pi * r * r, 2)) + ' = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', svg: H.SVG.ringOrSquare('square', s, 0, 'cm') });
    },
    function () { // T10 60° / 120° 扇形面積
      var r = H.pick([6, 12]);
      var deg = H.pick([60, 120]);
      var area = H.rd(3.14 * r * r * (deg / 360), 2);
      return H.mkQ(1, 'Найдите площадь сектора с радиусом ' + r + ' cm и центральным углом ' + deg + ' °. (примите π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * r * r, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'Площадь сектора = 3.14 × ' + r + ' × ' + r + ' × (' + deg + '° ÷ 360°) = ' + H.fmt(area) + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 跑道總面積（中間長方形 ＋ 兩端半圓拼一圓）
      var d = 14, L = H.pick([20, 30, 40]);
      var area = L * d + (22 * 7 * 7) / 7; // 154 + L*14
      return H.mkQ(1, 'Как показано на рисунке, спортивная площадка состоит из прямоугольника длиной ' + L + ' м, ширина ' + d + ' м посередине и двух полукругов слева и справа. Найдите площадь всей спортивной площадки. (примите π = 22/7)',
        area + ' m²', [(L * d + 22 * 14 * 14 / 7) + ' m²', (L * d + 44) + ' m²', (L * d) + ' m²'],
        'Два полукруга по краям образуют 1 круг радиусом 7 м (154 m²) + прямоугольник посередине (' + L + ' × 14 = ' + (L * d) + ' m²)= ' + area + ' m²。',
        { mode: 'word', svg: H.SVG.semiOrTrack('track', d, L, 'м') });
    },
    function () { // T12 羊綁在草地木樁能吃到的最大面積
      var rope = H.pick([7, 10, 14]);
      var pi = rope === 10 ? 3.14 : (22 / 7);
      var piLbl = rope === 10 ? '3.14' : '22/7';
      var area = H.rd(pi * rope * rope, 2);
      return H.mkQ(1, 'Овца привязана верёвкой длиной ' + rope + ' м к колышку посреди ровного луга. На какой наибольшей площади эта овца сможет щипать траву? (примите π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(2 * pi * rope, 2)) + ' m²', H.fmt(H.rd(area / 4, 2)) + ' m²', H.fmt(H.rd(area / 2, 2)) + ' m²'],
        'Длина верёвки ' + rope + ' м — это радиус круга: площадь = ' + piLbl + ' × ' + rope + ' × ' + rope + ' = ' + H.fmt(area) + ' m²。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 半徑擴大 N 倍，面積擴大 N² 倍！（高頻概念陷阱）
      var k = H.pick([2, 3, 4]);
      return H.mkQ(2, 'Если диаметр круга увеличить в ' + k + ' раз, во сколько раз увеличится его 【площадь】?',
        (k * k) + ' раз(а)', [k + ' раз(а)', (k * 2) + ' раз(а)', (k * k * k) + ' раз(а)'],
        'Площадь пропорциональна квадрату радиуса (диаметра)! При увеличении в ' + k + ' раз площадь увеличивается в ' + k + ' × ' + k + ' = ' + (k * k) + ' раз (не перепутайте с длиной окружности и не выберите ' + k + ' раз).',
        { mode: 'mc', trap: 'Площадь изменяется пропорционально квадрату радиуса (в k² раз)' });
    },
    function () { // T14 圓環題給「內圓半徑」與「小路闊度」（非直接給外半徑！）
      var r = H.pick([5, 7, 10]), road = H.pick([2, 3, 7]);
      var R = r + road;
      var pi = (r % 7 === 0 && road % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0 && road % 7 === 0) ? '22/7' : '3.14';
      var area = H.rd(pi * (R * R - r * r), 2);
      return H.mkQ(2, 'Вокруг круглого пруда радиусом ' + r + ' м проложили кольцевую дорожку шириной ' + road + ' м. Чему равна площадь этой дорожки в m²? (примите π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(pi * road * road, 2)) + ' m²', H.fmt(H.rd(pi * (r * r - road * road), 2)) + ' m²', H.fmt(H.rd(pi * R * R, 2)) + ' m²'],
        'Сначала найдём внешний радиус R = ' + r + ' + ' + road + ' = ' + R + ' м; площадь дорожки = ' + piLbl + ' × (' + R + '² − ' + r + '²) = ' + H.fmt(area) + ' m²。',
        { mode: 'word', trap: 'Внешний радиус кольца = внутренний радиус + ширина дорожки' });
    },
    function () { // T15 圓面積公式誤用 r×2 代替 r²（反辨識陷阱）
      var r = H.pick([6, 8, 9]);
      var ans = H.rd(3.14 * r * r, 2);
      var wrong = H.rd(3.14 * r * 2, 2);
      return H.mkQ(2, 'Вычисляя площадь круга радиусом ' + r + ' cm, ' + H.pick(H.NAMES) + ' по ошибке посчитала «3.14 × ' + r + ' × 2 = ' + H.fmt(wrong) + ' ». На сколько cm² правильный ответ больше её результата? (примите π = 3.14)',
        H.fmt(H.rd(ans - wrong, 2)) + ' cm²', [H.fmt(ans) + ' cm²', H.fmt(wrong) + ' cm²', '0 cm²'],
        'Правильная площадь круга = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(ans) + ' cm², что больше ошибочно вычисленной длины окружности на ' + H.fmt(H.rd(ans - wrong, 2)) + ' cm²。',
        { mode: 'fill', trap: 'Различие между r² (площадь) и 2r (длина окружности)' });
    },
    function () { // T16 切餅拼長方形後「周界比圓周多出 2r」（經典名校陷阱！）
      var r = H.pick([5, 7, 8, 10]);
      var area = H.rd(3.14 * r * r, 2);
      return H.mkQ(2, 'Круг разделили на равные части и сложили из них фигуру, близкую к прямоугольнику. Оказалось, что периметр этого прямоугольника 【больше длины исходной окружности на ' + (2 * r) + ' cm】. Чему равна площадь исходного круга в cm²? (примите π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * (2 * r) * (2 * r), 2)) + ' cm²', H.fmt(H.rd(2 * 3.14 * r, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'Две дополнительные боковые стороны полученного прямоугольника — это ровно «2 радиуса»! Значит, r = ' + (2 * r) + ' ÷ 2 = ' + r + ' cm, площадь круга = 3.14 × ' + r + '² = ' + H.fmt(area) + ' cm²。',
        { mode: 'word', trap: 'Нахождение площади по лишнему периметру (2r) при сложении в прямоугольник' });
    },
    function () { // T17 圓內最大正方形（直徑作對角線！）或給直徑求圓面積單位陷阱
      var d = H.pick([10, 14, 20]);
      var r = d / 2;
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var sqArea = (d * d) / 2; // 兩條垂直對角線 d × d ÷ 2
      var ans = H.rd(pi * r * r - sqArea, 2);
      return H.mkQ(2, 'Внутри круга диаметром ' + d + ' cm начертили 【наибольший】 квадрат (его диагональ равна диаметру). Чему равна площадь оставшейся части круга вне квадрата в cm²? (примите π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(pi * r * r, 2)) + ' cm²', sqArea + ' cm²', H.fmt(H.rd(d * d - pi * r * r, 2)) + ' cm²'],
        'Площадь круга = ' + H.fmt(H.rd(pi * r * r, 2)) + ' cm²; вписанный квадрат можно разбить на два треугольника с основанием ' + d + ' и высотой ' + r + ' , площадь = ' + d + ' × ' + r + ' = ' + sqArea + ' cm²; остаток = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', trap: 'Площадь наибольшего вписанного квадрата = d × r' });
    },
    function () { // T18 周界相同比面積（圓 > 正方形 > 長方形，概念必考！）
      return H.mkQ(2, 'Из трёх проволок одинаковой длины согнули круг, квадрат и прямоугольник. У какой фигуры площадь 【наибольшая】?',
        'Круг', ['Квадрат', 'Прямоугольник', 'Площади всех трёх фигур равны'],
        'Изопериметрическое свойство: при равном периметре чем больше сторон у правильного многоугольника, тем больше площадь, а наибольшая площадь — у круга (круг > квадрат > прямоугольник).',
        { mode: 'mc', trap: 'Сравнение площадей при равном периметре (круг наибольший)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 葉片陰影（兩個四分一圓重疊減正方形：2 × 1/4πr² − r²）
      var r = H.pick([10, 14]);
      var pi = r === 14 ? (22 / 7) : 3.14;
      var piLbl = r === 14 ? '22/7' : '3.14';
      var ans = H.rd((pi * r * r) / 2 - r * r, 2);
      return H.mkQ(3, 'Внутри квадрата со стороной ' + r + ' cm из двух противоположных вершин как из центров радиусом ' + r + ' cm провели по четверти окружности, которые пересеклись в заштрихованную фигуру в форме «листочка». Найдите площадь этого заштрихованного листочка. (примите π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(r * r - (pi * r * r) / 4, 2)) + ' cm²', H.fmt(H.rd((pi * r * r) / 4, 2)) + ' cm²', (r * r) + ' cm²'],
        'Классическая задача на перекрытие площадей! Площадь листочка = площадь 2 четвертей круга − площадь квадрата = площадь полукруга − площадь квадрата = ' + H.fmt(H.rd((pi * r * r) / 2, 2)) + ' − ' + (r * r) + ' = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', trap: 'Площадь пересекающейся фигуры «листочек» (полукруг − квадрат)' });
    },
    function () { // T20 已知「以 r 為邊長的正方形面積」（即 r²）直接求圓面積（不需開方！）
      var sq = H.pick([20, 30, 40, 50]);
      var ans = H.rd(3.14 * sq, 2);
      return H.mkQ(3, 'Площадь квадрата равна ' + sq + ' cm². Если начертить круг, радиус которого равен стороне этого квадрата, чему будет равна площадь этого круга в cm²? (примите π = 3.14)',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(3.14 * sq * sq, 1)) + ' cm²', H.fmt(H.rd(3.14 * sq / 4, 2)) + ' cm²', H.fmt(H.rd(2 * 3.14 * sq, 2)) + ' cm²'],
        'Приём подстановки целиком: площадь квадрата = сторона × сторона = r² = ' + sq + ' cm²! Находить r не нужно, сразу подставляем в площадь круга = πr² = 3.14 × ' + sq + ' = ' + H.fmt(ans) + ' cm²!',
        { mode: 'mc', trap: 'Подстановка r² целиком для нахождения площади круга' });
    }
  ];

  // =========================================================================
  // 10. MATH-P6-10-SPEED：速率與行程圖（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-10-SPEED'] = [
    function () { // T01 基本求速率（km/h）
      var t = H.ri(2, 5), v = H.pick([40, 45, 50, 60, 75]), d = v * t;
      return H.mkQ(1, 'Автобус проехал по скоростной трассе ' + d + ' км за ' + t + ' ч. Чему равна средняя скорость автобуса в km/h?',
        v + ' km/h', [(v + 10) + ' km/h', (d * t) + ' km/h', Math.round(v / 2) + ' km/h'],
        'Скорость = расстояние ÷ время = ' + d + ' ÷ ' + t + ' = ' + v + ' km/h。', { mode: 'fill' });
    },
    function () { // T02 基本求距離（m/s）
      var v = H.ri(4, 9), t = H.pick([15, 20, 25, 30, 40]), d = v * t;
      return H.mkQ(1, H.pick(H.NAMES) + ' Со скоростью ' + v + ' m/s спортсмен бежал по дорожке ' + t + ' с. Сколько метров он пробежал?',
        d + ' м', [(d + v) + ' м', H.fmt(H.rd(t / v, 1)) + ' м', (v + t) + ' м'],
        'Расстояние = скорость × время = ' + v + ' × ' + t + ' = ' + d + ' м.', { mode: 'fill' });
    },
    function () { // T03 基本求時間（小時）
      var v = H.pick([50, 60, 75, 80]), t = H.pick([1.5, 2, 2.5, 3, 4]), d = H.rd(v * t, 1);
      return H.mkQ(1, 'Паром идёт со скоростью ' + v + ' km/h и проплывает ' + H.fmt(d) + ' км. Сколько часов на это потребуется?',
        H.fmt(t) + ' ч', [H.fmt(t + 1) + ' ч', H.fmt(d * v) + ' ч', H.fmt(H.rd(t / 2, 2)) + ' ч'],
        'Время = Расстояние ÷ Скорость = ' + H.fmt(d) + ' ÷ ' + v + ' = ' + H.fmt(t) + ' ч.', { mode: 'fill' });
    },
    function () { // T04 行程圖讀圖：靜止休息時間（附動態行程圖）
      var t1 = 1, t2 = H.pick([1.5, 2]), t3 = t2 + 1, d1 = H.pick([12, 16, 20]);
      var restMin = Math.round((t2 - t1) * 60);
      return H.mkQ(1, 'На рисунке показан маршрут, по которому ' + H.pick(H.NAMES) + ' ехал на велосипеде. Сколько минут он 【отдыхал (стоял на месте)】 в пути?',
        restMin + ' мин', [Math.round(t1 * 60) + ' мин', Math.round(t3 * 60) + ' мин', '0 минут'],
        'Горизонтальный отрезок на графике означает, что расстояние не меняется (остановка/отдых): с ' + t1 + ' ч до ' + t2 + ' ч, всего ' + H.fmt(t2 - t1) + ' ч = ' + restMin + ' минут.',
        { mode: 'fill', svg: H.SVG.travelGraph([[0, 0], [t1, d1], [t2, d1], [t3, d1 * 2]], t3, d1 * 2, 'ч', 'km') });
    },
    function () { // T05 行程圖讀圖：求某段平均速率（附圖）
      var t1 = 2, d1 = H.pick([16, 20, 24, 30]), v = d1 / t1;
      return H.mkQ(1, 'По графику движения ниже определите, чему равна средняя скорость за первые ' + t1 + ' ч в km/h?',
        v + ' km/h', [d1 + ' km/h', (v / 2) + ' km/h', (v * 2) + ' km/h'],
        'За первые ' + t1 + ' ч пройдено ' + d1 + ' km, скорость = ' + d1 + ' ÷ ' + t1 + ' = ' + v + ' km/h。',
        { mode: 'fill', svg: H.SVG.travelGraph([[0, 0], [t1, d1], [3, d1], [4, d1 + 10]], 4, d1 + 10, 'ч', 'km') });
    },
    function () { // T06 速率單位換算：m/s → km/h（× 3.6）
      var ms = H.pick([5, 10, 15, 20, 25]);
      var kmh = ms * 3.6;
      return H.mkQ(1, 'Переведите скорость ' + ms + ' m/s в km/h:', kmh + ' km/h',
        [(ms * 60) + ' km/h', (ms * 10) + ' km/h', H.fmt(H.rd(ms / 3.6, 1)) + ' km/h'],
        '1 час = 3600 с, 1 км = 1000 м: ' + ms + ' × 3600 ÷ 1000 = ' + ms + ' × 3.6 = ' + kmh + ' km/h。', { mode: 'fill' });
    },
    function () { // T07 速率單位換算：km/h → m/s（÷ 3.6）
      var kmh = H.pick([18, 36, 54, 72, 90, 108]);
      var ms = kmh / 3.6;
      return H.mkQ(1, 'Поезд метро движется со скоростью ' + kmh + ' km/h. Сколько метров в секунду (m/s) он проезжает?',
        ms + ' m/s', [(kmh / 60) + ' m/s', (kmh * 3.6) + ' m/s', (ms * 10) + ' m/s'],
        kmh + ' × 1000 ÷ 3600 = ' + kmh + ' ÷ 3.6 = ' + ms + ' m/s。', { mode: 'fill' });
    },
    function () { // T08 時間為分鐘（30 分鐘 / 45 分鐘）求距離
      var v = H.pick([40, 60, 80]);
      var mins = H.pick([15, 30, 45]);
      var d = (v * mins) / 60;
      return H.mkQ(1, 'Легковой автомобиль ехал со скоростью ' + v + ' km/h в течение ' + mins + ' мин. Какое расстояние (в км) он проехал?',
        d + ' км', [(v * mins) + ' км', (d * 2) + ' км', (v / mins) + ' км'],
        'Сначала дополним ' + mins + ' мин переводим в часы: ' + mins + '/60 = ' + H.frac(mins, 60) + ' ч; расстояние = ' + v + ' × ' + H.frac(mins, 60) + ' = ' + d + ' км.', { mode: 'fill' });
    },
    function () { // T09 兩者相向而行（相遇問題）
      var v1 = H.pick([40, 45, 50]), v2 = H.pick([50, 55, 60]), t = H.ri(2, 4), d = (v1 + v2) * t;
      return H.mkQ(1, 'Два автомобиля, А и Б, одновременно выехали навстречу друг другу из двух городов, расстояние между которыми ' + d + ' км. Скорость автомобиля А — ' + v1 + ' km/h, а скорость автомобиля Б — ' + v2 + ' km/h. Через сколько часов они встретятся?',
        t + ' ч', [(t + 1) + ' ч', H.fmt(H.rd(d / v1, 1)) + ' ч', H.fmt(H.rd(d / Math.abs(v2 - v1 + 1), 1)) + ' ч'],
        'Время до встречи = Общее расстояние ÷ Сумма скоростей = ' + d + ' ÷ (' + v1 + ' + ' + v2 + ') = ' + t + ' ч.', { mode: 'word' });
    },
    function () { // T10 同向而行求相距距離
      var v1 = H.pick([65, 70, 80]), v2 = H.pick([45, 50, 55]), t = H.ri(2, 4), gap = (v1 - v2) * t;
      return H.mkQ(1, 'Грузовик и легковой автомобиль одновременно выехали с одной станции в одном направлении. Скорость легкового автомобиля — ' + v1 + ' km/h, а грузовика — ' + v2 + ' km/h，' + t + ' ч спустя: сколько километров будет между автомобилями?',
        gap + ' км', [((v1 + v2) * t) + ' км', (v1 - v2) + ' км', (gap + 10) + ' км'],
        'Расстояние при движении в одном направлении = (разность скоростей) × время = (' + v1 + ' − ' + v2 + ') × ' + t + ' = ' + gap + ' км.', { mode: 'word' });
    },
    function () { // T11 比較誰跑得最快（相同距離時間越短越快）
      return H.mkQ(1, 'Четверо учеников участвовали в финале забега на 100 м. Результаты показаны ниже. У кого из них 【самая высокая】 скорость?',
        'Дима: 14.8 с',
        ['Саша: 15.4 с', 'Максим: 16.1 с', 'Артём: 15.05 с'],
        'При одинаковом расстоянии чем меньше время, тем выше скорость! 14.8 с — наименьшее время, значит, Дима самый быстрый.', { mode: 'mc' });
    },
    function () { // T12 出發與到達時間差求速率
      var v = H.pick([48, 56, 60, 72]), d = v * 1.5;
      return H.mkQ(1, 'Экскурсионный автобус выехал от школы в 9:15 утра и прибыл к месту назначения в 10:45 утра. Весь путь составил ' + d + ' км. Чему равна средняя скорость (в km/h)?',
        v + ' km/h', [(d / 2) + ' km/h', H.fmt(H.rd(d / 1.3, 1)) + ' km/h', (v + 12) + ' km/h'],
        'Время в пути = 10:45 − 9:15 = 1 ч 30 мин = 1.5 ч (не путайте с 1.3 ч!); скорость = ' + d + ' ÷ 1.5 = ' + v + ' km/h。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 往返平均速率（絕不可把兩速率加起來除以 2！！王牌陷阱！）
      var pack = H.pick([
        { d: 120, v1: 60, v2: 40, ans: 48, wrong: 50 },
        { d: 60, v1: 30, v2: 20, ans: 24, wrong: 25 },
        { d: 180, v1: 90, v2: 60, ans: 72, wrong: 75 }
      ]);
      return H.mkQ(2, 'Автомобиль выехал из пункта А в пункт Б, расстояние между которыми ' + pack.d + ' км. Туда он ехал со скоростью ' + pack.v1 + ' km/h, а обратно по той же дороге возвращался со скоростью ' + pack.v2 + ' km/h. Чему равна средняя скорость на всём пути туда и обратно (в km/h)?',
        pack.ans + ' km/h', [pack.wrong + ' km/h', (pack.ans / 2) + ' km/h', (pack.v1 - pack.v2) + ' km/h'],
        'Частая ловушка! Средняя скорость = Общее расстояние ÷ Общее время, ни в коем случае нельзя просто (' + pack.v1 + '+' + pack.v2 + ')÷2 = ' + pack.wrong + '! Общее расстояние = ' + (pack.d * 2) + ' km, общее время = ' + (pack.d / pack.v1) + ' + ' + (pack.d / pack.v2) + ' = ' + (pack.d / pack.v1 + pack.d / pack.v2) + ' ч, средняя скорость = ' + pack.ans + ' km/h!',
        { mode: 'mc', trap: 'Средняя скорость туда и обратно = Общее расстояние ÷ Общее время' });
    },
    function () { // T14 隱藏數量：「來回」忘記乘 2！
      var d = H.pick([600, 750, 900]), tMin = H.pick([10, 12, 15]);
      var ans = (d * 2) / tMin;
      return H.mkQ(2, H.pick(H.NAMES) + ' От дома на расстоянии ' + d + ' м находится ' + H.pick(H.PLACES) + '. Сходив туда за книгой и сразу вернувшись домой тем же путём, на дорогу 【туда и обратно】 затратили ' + tMin + ' мин. Сколько метров в среднем проходили за минуту?',
        ans + ' м/мин', [(ans / 2) + ' м/мин', (d * 2) + ' м/мин', (ans + 20) + ' м/мин'],
        'Скрытое условие «туда и обратно» = 2 пути! Общее расстояние = ' + d + ' × 2 = ' + (d * 2) + ' м; скорость = ' + (d * 2) + ' ÷ ' + tMin + ' = ' + ans + ' м/мин.',
        { mode: 'fill', trap: 'Скрытое условие: путь туда и обратно × 2' });
    },
    function () { // T15 行程圖問「全程平均速率（含中途休息時間）」！（休息時間必須計入總時間！）
      var d = 24, tTotal = 3; // 0->1h: 12km, 1->2h: 12km(rest), 2->3h: 24km -> avg = 24/3 = 8 km/h (NOT 24/2=12!)
      return H.mkQ(2, 'По графику движения ниже (включая 1 час отдыха в пути) найдите среднюю скорость 【за весь путь (от старта до финиша)】 в km/h.',
        '8 km/h', ['12 km/h', '6 km/h', '24 km/h'],
        'В знаменатель средней скорости за весь путь обязательно включается время отдыха! Общее расстояние 24 km ÷ общее время 3 ч = 8 km/h (если вычесть время отдыха, получится ошибочные 12 km/h).',
        { mode: 'mc', svg: H.SVG.travelGraph([[0, 0], [1, 12], [2, 12], [3, 24]], 3, 24, 'ч', 'km'), trap: 'Средняя скорость за весь путь учитывает время отдыха' });
    },
    function () { // T16 時間寫作「1 小時 15 分鐘 ≠ 1.15 小時」陷阱！
      var v = H.pick([40, 60, 80]);
      var d = v * 1.25;
      return H.mkQ(2, 'Легковой автомобиль ехал со скоростью ' + v + ' km/h в течение 1 часа 15 минут. Сколько километров он проехал?',
        H.fmt(d) + ' км', [H.fmt(H.rd(v * 1.15, 1)) + ' км', (v + 15) + ' км', H.fmt(v * 1.5) + ' км'],
        'Ловушка 60-ричной системы времени! 1 ч 15 мин = 1 15/60 = 1.25 ч (ни в коем случае не 1.15 ч!); расстояние = ' + v + ' × 1.25 = ' + H.fmt(d) + ' км.',
        { mode: 'fill', trap: '1 ч 15 мин = 1.25 ч (а не 1.15)' });
    },
    function () { // T17 比較不同單位的速率（km/h vs m/s）
      return H.mkQ(2, 'Гепард бежит со скоростью 25 m/s, а катер плывёт со скоростью 72 km/h. Кто движется быстрее и на сколько km/h?',
        'Гепард быстрее на 18 km/h',
        ['Катер быстрее на 47 km/h', 'Одинаковая скорость', 'Гепард быстрее на 10 km/h'],
        'Сначала переведём всё в km/h: гепард = 25 × 3.6 = 90 km/h, катер = 72 km/h, поэтому гепард быстрее на 90 − 72 = 18 km/h.',
        { mode: 'mc', trap: 'Сравнение разных единиц: km/h и m/s' });
    },
    function () { // T18 追及問題（慢車先走一段，快車追上）
      var vSlow = 40, vFast = 60, leadH = H.pick([1, 1.5, 2]);
      var gap = vSlow * leadH;
      var catchT = gap / (vFast - vSlow);
      return H.mkQ(2, 'Грузовик выехал со скоростью 40 km/h, а спустя ' + H.fmt(leadH) + ' ч из того же места по той же дороге за ним выехал легковой автомобиль со скоростью 60 km/h. Через сколько часов легковой автомобиль догонит грузовик?',
        H.fmt(catchT) + ' ч', [H.fmt(H.rd(gap / vFast, 1)) + ' ч', H.fmt(catchT + leadH) + ' ч', H.fmt(H.rd(gap / (vFast + vSlow), 1)) + ' ч'],
        'Грузовик уехал вперёд на 40 × ' + H.fmt(leadH) + ' = ' + gap + ' km; каждый час расстояние сокращается на (60 − 40) = 20 km; время догона = ' + gap + ' ÷ 20 = ' + H.fmt(catchT) + ' ч.',
        { mode: 'word', trap: 'Задачи на движение вдогонку = Начальное расстояние ÷ Разность скоростей' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 火車過橋（總距離 ＝ 橋長 ＋ 車長！）
      var bridge = H.pick([320, 420, 560]), train = H.pick([120, 140, 180]), v = 20;
      var t = (bridge + train) / v;
      return H.mkQ(3, 'Поезд длиной ' + train + ' м движется со скоростью ' + v + ' m/s и полностью проезжает мост длиной ' + bridge + ' м (от въезда головы поезда на мост до съезда хвоста). Сколько секунд это займёт?',
        t + ' с', [(bridge / v) + ' с', ((bridge - train) / v) + ' с', (t + 5) + ' с'],
        'Классическая задача про поезд и мост: для полного проезда нужно пройти «длина моста + длина поезда» = ' + bridge + ' + ' + train + ' = ' + (bridge + train) + ' м; время = ÷ ' + v + ' = ' + t + ' с.',
        { mode: 'word', trap: 'Расстояние при проезде поезда по мосту = длина моста + длина поезда' });
    },
    function () { // T20 兩車相向而行，中途已知速率與時間求另一車速率（列方程／逆推）
      var d = 300, t = 2.5, v1 = H.pick([52, 56, 64]);
      var v2 = d / t - v1; // 120 - v1
      return H.mkQ(3, 'Расстояние между городами А и Б равно 300 км. Два автомобиля одновременно выехали из этих городов навстречу друг другу и встретились через 2.5 ч. Известно, что средняя скорость автомобиля А равна ' + v1 + ' km/h. Чему равна средняя скорость автомобиля Б (в km/h)?',
        v2 + ' km/h', [(120 + v1) + ' km/h', (v2 - 10) + ' km/h', (d / t) + ' km/h'],
        'Сумма скоростей двух автомобилей = 300 ÷ 2.5 = 120 km/h; скорость автомобиля Б = 120 − ' + v1 + ' = ' + v2 + ' km/h。',
        { mode: 'word', trap: 'Обратная задача на встречное движение: нахождение скорости одного автомобиля' });
    }
  ];

  // =========================================================================
  // 11. MATH-P6-11-PROTRACTOR：角（二）量角器、平角、周角與反角（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-11-PROTRACTOR'] = [
    function () { // T01 辨認反角（180° < θ < 360°）
      var ref = H.pick([195, 215, 240, 265, 310]);
      return H.mkQ(1, 'Какой из следующих углов является «невыпуклым» (reflex angle)?',
        ref + '°', ['90°', '135°', '180°'],
        'Невыпуклый угол больше 180° и меньше 360°; 180° — развёрнутый угол, 135° — тупой, 90° — прямой.', { mode: 'mc' });
    },
    function () { // T02 已知銳角求對應反角（360° − θ，附圖）
      var deg = H.pick([45, 55, 65, 75, 110, 125]);
      var ans = 360 - deg;
      return H.mkQ(1, 'На рисунке меньший угол между двумя лучами равен ' + deg + ' °. Найдите градусную меру внешнего невыпуклого угла a:',
        ans + '°', [(180 - deg) + '°', (270 - deg) + '°', (ans - 10) + '°'],
        'Полный угол = 360°, невыпуклый угол a = 360° − ' + deg + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('reflex', deg) });
    },
    function () { // T03 平角求未知角（180° − θ，附圖）
      var deg = H.pick([38, 46, 54, 62, 118, 126]);
      var ans = 180 - deg;
      return H.mkQ(1, 'На рисунке два смежных угла на прямой равны ' + deg + ' ° и a. Найдите угол a:',
        ans + '°', [(90 - Math.min(deg, 80)) + '°', (360 - deg) + '°', (ans + 10) + '°'],
        'Сумма смежных углов на прямой равна развёрнутому углу 180°: a = 180° − ' + deg + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('straight', deg) });
    },
    function () { // T04 周角（同頂點三角之和 360°，附圖）
      var d1 = H.pick([105, 115, 125, 135]), d2 = H.pick([85, 95, 110]);
      var ans = 360 - d1 - d2;
      return H.mkQ(1, 'На рисунке три луча выходят из одной точки. Известно, что два угла равны ' + d1 + ' ° и ' + d2 + ' °. Найдите угол a:',
        ans + '°', [(180 - Math.abs(d1 - d2)) + '°', (ans + 20) + '°', (d1 + d2) + '°'],
        'Сумма углов вокруг одной точки = 360° (полный угол): a = 360° − ' + d1 + '° − ' + d2 + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('point', d1, d2) });
    },
    function () { // T05 直角內分兩角（餘角 90° − θ）
      var d = H.pick([24, 32, 37, 48, 56, 63]);
      return H.mkQ(1, 'Прямой угол разделён лучом на два угла, один из них равен ' + d + ' °. Сколько градусов составляет другой угол?',
        (90 - d) + '°', [(180 - d) + '°', (90 + d) + '°', (100 - d) + '°'],
        'Прямой угол = 90°, другой угол = 90° − ' + d + '° = ' + (90 - d) + '°。', { mode: 'fill' });
    },
    function () { // T06 鐘面整時夾角（每小時大格 = 30°）
      var hr = H.pick([2, 4, 5, 7, 8, 10]);
      var small = Math.min(hr * 30, 360 - hr * 30);
      return H.mkQ(1, 'После полудня, ' + hr + ' ч ровно: какой 【меньший угол】 образуют часовая и минутная стрелки?',
        small + '°', [(360 - small) + '°', (hr * 15) + '°', (small + 15) + '°'],
        'Одно деление на циферблате = 360° ÷ 12 = 30°, в ' + hr + ' ч ровно между стрелками ' + Math.min(hr, 12 - hr) + ' кл. = ' + small + '°。', { mode: 'fill' });
    },
    function () { // T07 角的分類（銳角、直角、鈍角、平角、反角、周角排序）
      return H.mkQ(1, 'Расположите следующие углы в порядке возрастания (балл ставится только за полностью верный порядок): развёрнутый угол, невыпуклый угол, тупой угол, прямой угол',
        'Прямой угол < Тупой угол < Развёрнутый угол < Невыпуклый угол',
        ['Прямой угол < Развёрнутый угол < Тупой угол < Невыпуклый угол', 'Тупой угол < Прямой угол < Развёрнутый угол < Невыпуклый угол', 'Прямой угол < Тупой угол < Невыпуклый угол < Развёрнутый угол'],
        'Прямой угол = 90° < Тупой угол (90°–180°) < Развёрнутый угол = 180° < Невыпуклый угол (180°–360°).', { mode: 'mc' });
    },
    function () { // T08 三角形內角和求第三角
      var a = H.ri(35, 75), b = H.ri(35, 70), c = 180 - a - b;
      return H.mkQ(1, 'Два внутренних угла треугольника равны ' + a + ' ° и ' + b + ' °. Чему равен третий внутренний угол?',
        c + '°', [(360 - a - b) + '°', (a + b) + '°', (c + 10) + '°'],
        'Сумма углов треугольника = 180°: 180° − ' + a + '° − ' + b + '° = ' + c + '°。', { mode: 'fill' });
    },
    function () { // T09 等腰三角形已知頂角求底角
      var top = H.pick([40, 50, 70, 80, 100, 110]);
      var base = (180 - top) / 2;
      return H.mkQ(1, 'Угол при вершине равнобедренного треугольника равен ' + top + ' °. Чему равен каждый угол при основании?',
        base + '°', [(180 - top) + '°', top + '°', (base - 10) + '°'],
        'Два угла при основании равны: (180° − ' + top + '°) ÷ 2 = ' + base + '°。', { mode: 'fill' });
    },
    function () { // T10 四邊形內角和（360°）求第四角
      var a = H.pick([75, 85, 95]), b = H.pick([80, 90, 100]), c = H.pick([70, 85, 105]);
      var d = 360 - a - b - c;
      return H.mkQ(1, 'Три внутренних угла четырёхугольника равны ' + a + '°, ' + b + ' ° и ' + c + ' °. Чему равен четвёртый внутренний угол?',
        d + '°', [(180 - Math.abs(a - b)) + '°', (d + 15) + '°', (d - 15) + '°'],
        'Сумма углов четырёхугольника = 360°: 360° − ' + a + '° − ' + b + '° − ' + c + '° = ' + d + '°。', { mode: 'fill' });
    },
    function () { // T11 直角與周角換算
      var k = H.pick([2, 3, 4]);
      var nm = k === 2 ? 'Развёрнутый угол (180°)' : (k === 3 ? '270° (невыпуклый угол)' : 'Полный угол (360°)');
      return H.mkQ(1, k + ' прямых угла: сколько градусов они составляют вместе?', (k * 90) + '°',
        [(k * 45) + '°', (k * 60) + '°', (k * 180) + '°'],
        'Каждый прямой угол равен 90°, ' + k + ' × 90° = ' + (k * 90) + '°(' + nm + ')。', { mode: 'fill' });
    },
    function () { // T12 方向旋轉角度（順時針轉 135° / 225°）
      var pack = H.pick([
        { from: 'север', deg: 135, dir: 'по часовой стрелке', ans: 'юго-восток', w: ['северо-восток', 'юго-запад', 'восток'] },
        { from: 'восток', deg: 225, dir: 'по часовой стрелке', ans: 'северо-запад', w: ['юго-запад', 'северо-восток', 'запад'] },
        { from: 'юг', deg: 135, dir: 'против часовой стрелки', ans: 'северо-восток', w: ['северо-запад', 'юго-восток', 'восток'] }
      ]);
      return H.mkQ(1, H.pick(H.NAMES) + ' Изначально направление — ' + pack.from + '，' + pack.dir + ' поворот на ' + pack.deg + '°(' + (pack.deg / 45) + ' восьмых долей полного оборота). В какую сторону вы теперь смотрите?',
        pack.ans, pack.w, 'Каждый поворот на 45° сдвигает на 1 деление (из 8 направлений), поворот на ' + pack.deg + ' ° сдвигает на ' + (pack.deg / 45) + ' дел. до направления ' + pack.ans + '。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 量角器內外圈讀數看錯陷阱（鈍角看成銳角！）
      var real = H.pick([125, 130, 140, 145, 155]);
      var wrong = 180 - real;
      return H.mkQ(2, H.pick(H.NAMES) + ' При измерении транспортиром явно большего, чем прямой, 【тупого угла】 по ошибке посмотрели на другую шкалу и записали « ' + wrong + ' °». Какова правильная градусная мера этого угла?',
        real + '°', [(360 - wrong) + '°', (wrong + 90) + '°', (real - 10) + '°'],
        'Внутренняя и внешняя шкалы транспортира дополняют друг друга до 180°! Поскольку на рисунке тупой угол, верное значение = 180° − ' + wrong + '° = ' + real + '°。',
        { mode: 'mc', trap: 'Ошибка чтения противоположной шкалы транспортира' });
    },
    function () { // T14 量角器「不從 0° 開始」量度（須相減！）
      var s = H.pick([20, 25, 30, 35]), e = H.pick([115, 125, 140, 150]), ans = e - s;
      return H.mkQ(2, 'Одну сторону угла совместили с отметкой ' + s + ' ° на внутренней шкале транспортира, а другая сторона указывает на отметку ' + e + ' ° на внутренней шкале. Сколько градусов составляет этот угол?',
        ans + '°', [e + '°', (e + s) + '°', (180 - e) + '°'],
        'Если сторона не совмещена с 0°, нельзя просто считывать ' + e + ' °! Градусная мера угла = ' + e + '° − ' + s + '° = ' + ans + '°。',
        { mode: 'fill', trap: 'Измерение угла не от 0° на транспортире: нужно вычесть' });
    },
    function () { // T15 問鐘面「反角」（大於 180° 那一邊！）
      var hr = H.pick([2, 3, 4, 5]);
      var small = hr * 30, reflex = 360 - small;
      return H.mkQ(2, 'До полудня, ' + hr + ' ч ровно: какой 【невыпуклый угол】 образуют часовая и минутная стрелки?',
        reflex + '°', [small + '°', (180 + small) + '°', (reflex - 30) + '°'],
        'Внимательно читайте условие — нужен 【невыпуклый угол】 (>180°)! Меньший угол = ' + hr + ' × 30° = ' + small + ' °, невыпуклый угол = 360° − ' + small + '° = ' + reflex + '°。',
        { mode: 'mc', trap: 'Нахождение большего угла (> 180°) на циферблате вместо меньшего' });
    },
    function () { // T16 用 180° 量角器量度反角的正確方法
      var small = H.pick([55, 70, 85, 115]);
      return H.mkQ(2, 'При измерении угла больше 180° обычным полукруглым транспортиром сначала измерили внутренний меньший угол, который составил ' + small + ' °. Сколько градусов составляет этот больший угол?',
        (360 - small) + '°', [(180 + small) + '°', (180 - small) + '°', (270 - small) + '°'],
        'Правильный способ найти больший угол: 360° − меньший угол = 360° − ' + small + '° = ' + (360 - small) + ' ° (ни в коем случае не прибавляйте 180°!).',
        { mode: 'fill', trap: 'Больший угол (> 180°) = 360° − меньший угол (не 180° + меньший угол)' });
    },
    function () { // T17 鐘面「半時」（例如 3 時 30 分 ≠ 90°！時針已走半格！）
      var pack = H.pick([
        { t: '3 ч 30 мин', ans: '75°', w: ['90°', '60°', '105°'], note: 'В 3:30 минутная стрелка указывает на 6 (180°), часовая — ровно посередине между 3 и 4 (105°), угол = 180° − 105° = 75° (вовсе не 90°!)' },
        { t: '2 ч 30 мин', ans: '105°', w: ['120°', '90°', '115°'], note: 'В 2:30 минутная стрелка указывает на 6 (180°), часовая — ровно посередине между 2 и 3 (75°), угол = 180° − 75° = 105°' },
        { t: '1 ч 30 мин', ans: '135°', w: ['150°', '120°', '145°'], note: 'В 1:30 минутная стрелка указывает на 6 (180°), часовая — ровно посередине между 1 и 2 (45°), угол = 180° − 45° = 135°' }
      ]);
      return H.mkQ(2, 'Когда на часах « ' + pack.t + ' », сколько градусов составляет меньший угол между часовой и минутной стрелками?',
        pack.ans, pack.w, pack.note + '。',
        { mode: 'mc', trap: 'На циферблате за полчаса часовая стрелка сдвигается на 15°' });
    },
    function () { // T18 直線上含代數倍數角（a + 2a + 30° = 180°）
      var a = H.pick([25, 30, 35, 40]);
      var extra = 180 - 3 * a;
      return H.mkQ(2, 'Три смежных угла на прямой равны a, 2a и ' + extra + ' °. Найдите градусную меру угла «2a»:',
        (2 * a) + '°', [a + '°', (a + extra) + '°', (180 - a) + '°'],
        '3a + ' + extra + ' ° = 180°, откуда a = ' + a + ' °; обратите внимание, что в задаче спрашивается 2a = ' + (2 * a) + '°!',
        { mode: 'fill', trap: 'Уравнение с развёрнутым углом + вопрос про 2a, а не a' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 兩條直線相交（對頂角相等 ＋ 鄰角互補）
      var a = H.pick([48, 56, 64, 72]);
      return H.mkQ(3, 'Две прямые пересекаются в одной точке, образуя четыре угла. Известно, что один из острых углов равен ' + a + ' °. Сколько градусов составляют смежный с ним тупой угол и вертикальный ему угол соответственно?',
        'Смежный тупой угол ' + (180 - a) + ' °, вертикальный угол ' + a + '°',
        ['Смежный тупой угол ' + a + ' °, вертикальный угол ' + (180 - a) + '°', 'Смежный тупой угол ' + (90 + a) + ' °, вертикальный угол ' + a + '°', 'Оба равны ' + (180 - a) + '°'],
        'Пересечение двух прямых: вертикальные углы равны (' + a + ' °), а смежные углы на одной прямой в сумме дают 180° (180° − ' + a + '° = ' + (180 - a) + '°)。',
        { mode: 'mc', trap: 'Вертикальные и смежные углы' });
    },
    function () { // T20 紙張摺角問題（摺疊造成兩個相等角！）
      var fold = H.pick([35, 40, 50, 55]);
      var ans = 180 - 2 * fold;
      return H.mkQ(3, 'Прямоугольную полоску бумаги согнули вверх по линии сгиба, при этом линия сгиба образовала с нижним краем угол ' + fold + ' °. Поскольку два наложенных при сгибе угла полностью равны, найдите, сколько градусов составляет оставшаяся непокрытая часть развёрнутого угла.',
        ans + '°', [(180 - fold) + '°', (90 - fold) + '°', (2 * fold) + '°'],
        'Сгиб образует у нижнего края два равных угла по ' + fold + ' °, оставшийся угол = 180° − 2 × ' + fold + '° = ' + ans + '°。',
        { mode: 'word', trap: 'Скрытые равные углы при сгибании бумаги (вычитание двойного угла)' });
    }
  ];

  // =========================================================================
  // 12. MATH-P6-12-TESSELLATION：圖形密鋪（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-12-TESSELLATION'] = [
    function () { // T01 密鋪兩大條件（無空隙、不重疊）
      return H.mkQ(1, 'Какое из следующих определений «замощения плоскости фигурами» (тесселяции) наиболее точное?',
        'При заполнении плоскости фигурами между ними нет ни зазоров, ни наложений',
        ['Между фигурами могут быть небольшие зазоры, если они расположены ровно', 'Все фигуры обязательно должны быть квадратами', 'Фигуры могут накладываться друг на друга'],
        'Два основных условия замощения: без зазоров (без пустых мест) и без наложений.', { mode: 'mc' });
    },
    function () { // T02 哪種正多邊形「不能」單獨密鋪？
      var bad = H.pick(['Правильный пятиугольник', 'Правильный семиугольник', 'Правильный восьмиугольник', 'Правильный десятиугольник']);
      return H.mkQ(1, 'Какой из следующих правильных многоугольников 【не может】 самостоятельно замостить плоскость?',
        bad, ['Равносторонний треугольник', 'Квадрат', 'Правильный шестиугольник'],
        'Самостоятельно замостить плоскость могут только те правильные многоугольники, внутренний угол которых делит 360° нацело (равносторонний треугольник 60°, квадрат 90°, правильный шестиугольник 120°)!', { mode: 'mc' });
    },
    function () { // T03 密鋪頂點內角和條件（360°）
      return H.mkQ(1, 'При замощении одинаковыми многоугольниками скольким градусам должна быть равна сумма всех внутренних углов, сходящихся в каждой общей вершине?',
        '360°', ['180°', '270°', '90°'],
        'Чтобы вокруг общей вершины получился полный круг без зазоров и наложений, сумма внутренних углов должна точно равняться полному углу 360°.', { mode: 'mc' });
    },
    function () { // T04 等邊三角形密鋪一個頂點需多少個？
      return H.mkQ(1, 'Каждый внутренний угол равностороннего треугольника равен 60°. Сколько равносторонних треугольников сходится в каждой общей вершине при замощении ими плоскости?',
        '6 чисел', ['3 раза', '4 числа', '5 чисел'],
        '360° ÷ 60° = 6 треугольников.', { mode: 'fill' });
    },
    function () { // T05 正六邊形密鋪（蜂巢結構）一個頂點需多少個？
      return H.mkQ(1, 'Пчелиные соты образованы замощением из правильных шестиугольников. Каждый внутренний угол правильного шестиугольника равен 120°. Сколько правильных шестиугольников сходится в каждой вершине?',
        '3 раза', ['4 числа', '6 чисел', '5 чисел'],
        '360° ÷ 120° = 3 шестиугольника (3 × 120° = 360°).', { mode: 'fill' });
    },
    function () { // T06 任意三角形能否密鋪？
      return H.mkQ(1, 'Какое из следующих утверждений о замощении треугольниками верно?',
        'Треугольник любой формы (включая разносторонний) может самостоятельно замостить плоскость',
        ['Только равносторонний треугольник может самостоятельно замостить плоскость', 'Только прямоугольный и равносторонний треугольники могут замостить плоскость', 'Тупоугольный треугольник не может самостоятельно замостить плоскость'],
        'Два одинаковых произвольных треугольника, сложенных вместе с переворотом, образуют параллелограмм, а параллелограмм всегда может замостить плоскость, поэтому «любой треугольник» может замостить плоскость (сумма углов 180° × 2 = 360°)!', { mode: 'mc' });
    },
    function () { // T07 任意四邊形能否密鋪？
      return H.mkQ(1, 'Какая из следующих четырёх фигур 【не может】 самостоятельно замостить плоскость?',
        'Круг', ['Произвольный выпуклый четырёхугольник', 'Трапеция', 'Параллелограмм'],
        'Любой четырёхугольник (сумма углов 360°) можно замостить, соединив четыре разных его угла в одной точке; у круга край криволинейный, при касании неизбежно остаются зазоры, поэтому он не может замостить плоскость.', { mode: 'mc' });
    },
    function () { // T08 正五邊形為何不能單獨密鋪（108° 計算）
      return H.mkQ(1, 'Каждый внутренний угол правильного пятиугольника равен 108°. Если соединить 3 правильных пятиугольника в одной вершине, какой по величине (в градусах) зазор останется?',
        '36°', ['54°', '72°', '108°'],
        '3 × 108° = 324°, до полного угла 360° не хватает 360° − 324° = 36° (а 4-й уже выйдет за 360° и даст наложение), поэтому самостоятельно замостить плоскость нельзя!', { mode: 'fill' });
    },
    function () { // T09 組合密鋪：正方形 ＋ 等邊三角形（頂點算 360°）
      return H.mkQ(1, 'При комбинированном замощении в одной вершине соединили 2 квадрата (каждый угол 90°) и несколько равносторонних треугольников (каждый угол 60°). Сколько равносторонних треугольников нужно в этой вершине?',
        '3 раза', ['2 монеты', '4 числа', '1 монета'],
        '2 × 90° = 180°, остаётся 360° − 180° = 180°, 180° ÷ 60° = 3 равносторонних треугольника.', { mode: 'fill' });
    },
    function () { // T10 組合密鋪：正八邊形（135°）＋ 正方形（90°）
      return H.mkQ(1, 'Каждый внутренний угол правильного восьмиугольника равен 135°. В комбинированной укладке плитки в торговом центре в каждой вершине сходятся 2 правильных восьмиугольника и 1 правильный многоугольник. Какой это правильный многоугольник?',
        'Квадрат (внутренний угол 90°)', ['Равносторонний треугольник (внутренний угол 60°)', 'Правильный пятиугольник (внутренний угол 108°)', 'Правильный шестиугольник (внутренний угол 120°)'],
        '360° − 2 × 135° = 360° − 270° = 90°, а 90° соответствует квадрату!', { mode: 'mc' });
    },
    function () { // T11 組合密鋪：正六邊形（120°）＋ 等邊三角形（60°）
      return H.mkQ(1, 'В вершине комбинированного замощения уже уложены 2 правильных шестиугольника (каждый внутренний угол 120°). Сколько ещё равносторонних треугольников (каждый внутренний угол 60°) нужно добавить, чтобы заполнить 360°?',
        '2 монеты', ['1 монета', '3 раза', '4 числа'],
        '360° − 2 × 120° = 120°, 120° ÷ 60° = 2 равносторонних треугольника.', { mode: 'fill' });
    },
    function () { // T12 正方形改造平移密鋪（艾雪藝術原理）
      return H.mkQ(1, 'От левого края квадрата вырезали изогнутый фрагмент и с помощью 【параллельного переноса】 приклеили его к правому краю, получив новую фигуру. Может ли эта новая фигура самостоятельно замостить плоскость?',
        'Может, так как выемка и выступ слева и справа точно подходят друг к другу без зазоров',
        ['Не может, так как это больше не правильный многоугольник', 'Не может, так как кривые линии никогда не могут замостить плоскость', 'Может использоваться только в комбинированном замощении с треугольниками'],
        'У фигуры, полученной методом вырезания и переноса, площадь и шаг стыковки полностью сохраняются, а выступ и выемка слева и справа идеально дополняют друг друга, поэтому она может самостоятельно замостить плоскость (принцип мозаик Эшера).', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 香港集合包容定義陷阱（菱形、梯形、平行四邊形皆可密鋪！）
      return H.mkQ(2, 'Учитель раздал ученикам четыре вида плиток: А (ромб), Б (прямоугольная трапеция), В (разносторонний треугольник), Г (правильный пятиугольник). 【Сколько】 из них могут самостоятельно замостить плоскость?',
        '3 вида (А, Б, В)', ['1 вид (только А)', '2 вида (А, Б)', '4 вида (все подходят)'],
        'Любой треугольник и любой четырёхугольник (включая ромб и трапецию) могут самостоятельно замостить плоскость! Не может только правильный пятиугольник (108° не делит 360° нацело), значит всего 3 вида.',
        { mode: 'mc', trap: 'Любые треугольники и четырёхугольники могут замостить плоскость' });
    },
    function () { // T14 正十二邊形（150°）配等邊三角形（60°）組合密鋪
      return H.mkQ(2, 'Каждый внутренний угол правильного двенадцатиугольника равен 150°. Если в одной вершине соединить 2 правильных двенадцатиугольника и добавить 1 правильный многоугольник для точного замощения, то какой это многоугольник?',
        'Равносторонний треугольник (60°)', ['Квадрат (90°)', 'Правильный шестиугольник (120°)', 'Невозможно замостить'],
        '360° − 2 × 150° = 60°, как раз поместится 1 равносторонний треугольник!',
        { mode: 'mc', trap: 'Комбинированное замощение 150° × 2 + 60° = 360°' });
    },
    function () { // T15 迷思拆解：「只有正多邊形才能密鋪」是錯的！
      return H.mkQ(2, 'Какое из следующих утверждений о замощении 【неверно】?',
        'Самостоятельно замостить плоскость могут только правильные многоугольники, у которых все стороны равны',
        ['Правильные шестиугольники и равносторонние треугольники могут образовывать комбинированное замощение', 'Прямоугольный треугольник, полученный разрезанием прямоугольника по диагонали, может замостить плоскость', 'Круг не может замостить плоскость без зазоров'],
        'Внимательно читайте вопрос: нужно найти 【неверный】 вариант! Прямоугольник, параллелограмм, любая трапеция и любой треугольник не являются правильными многоугольниками, но все они могут самостоятельно замостить плоскость!',
        { mode: 'mc', trap: 'Внимание к отрицанию в вопросе «какое утверждение неверно»' });
    },
    function () { // T16 用地磚鋪滿長方形地面計總塊數（密鋪面積計算）
      var L = H.pick([240, 300, 360]), W = H.pick([180, 240]), s = 30;
      var cnt = (L / s) * (W / s);
      return H.mkQ(2, 'Длина коридора ' + (L / 100) + ' м, ширина ' + (W / 100) + ' м; весь пол вымостили квадратной плиткой со стороной ' + s + ' cm. Сколько всего плиток понадобится?',
        cnt + ' шт.', [((L * W) / s) + ' шт.', (cnt / 10) + ' шт.', (cnt * 10) + ' шт.'],
        'Сначала переведём метры в сантиметры: длина ' + L + ' cm ÷ 30 = ' + (L / s) + ' шт., ширина ' + W + ' cm ÷ 30 = ' + (W / s) + ' шт., всего ' + cnt + ' шт. (осторожнее с единицами м и см!).',
        { mode: 'word', trap: 'Замощение плиткой + перевод метров в сантиметры' });
    },
    function () { // T17 正六邊形(120°) + 正方形(90°) + 等邊三角形(60°) 三種混合密鋪
      return H.mkQ(2, 'В одном виде цветной плитки в каждой вершине без зазоров сходятся 1 правильный шестиугольник (120°), 2 квадрата (по 90° каждый) и 1 неизвестный правильный многоугольник. Сколько градусов составляет каждый внутренний угол этого неизвестного правильного многоугольника?',
        '60° (равносторонний треугольник)', ['90° (квадрат)', '120° (правильный шестиугольник)', '45°'],
        '360° − 120° − 90° × 2 = 60°, это равносторонний треугольник!',
        { mode: 'fill', trap: 'Нахождение внутреннего угла в комбинированном замощении из трёх фигур' });
    },
    function () { // T18 平行四邊形兩個內角為 70° 及 110°，拼點需幾隻角
      var a = H.pick([65, 70, 75, 80]), b = 180 - a;
      return H.mkQ(2, 'Внутренние углы параллелограмма равны ' + a + ' ° и ' + b + ' °. При замощении им в каждой вершине сходятся ровно 2 угла по ' + a + ' ° и сколько углов по ' + b + ' °?',
        '2 монеты', ['1 монета', '3 раза', '4 числа'],
        '2 × ' + a + '° + 2 × ' + b + ' ° = 2 × 180° = 360°, поэтому нужно 2 угла по ' + b + ' °.',
        { mode: 'fill', trap: 'Соседние углы параллелограмма дополняют друг друга до 180°, составляя 360°' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 判斷多組正多邊形組合哪組「不能」圍成 360°
      return H.mkQ(3, 'Какой из следующих наборов правильных многоугольников 【не может】 в одной вершине ровно составить 360° для замощения?',
        '2 правильных пятиугольника (108°) + 1 правильный восьмиугольник (135°)',
        ['1 правильный шестиугольник (120°) + 4 равносторонних треугольника (60°)', '2 правильных восьмиугольника (135°) + 1 квадрат (90°)', '2 правильных двенадцатиугольника (150°) + 1 равносторонний треугольник (60°)'],
        'Проверим сумму углов для каждого варианта: 2 × 108° + 135° = 351° ≠ 360° (остаётся зазор 9°), а остальные три варианта дают ровно 360°!',
        { mode: 'mc', trap: 'Проверка суммы 360° для разных наборов правильных многоугольников' });
    },
    function () { // T20 兩款全等直角三角形拼滿長方形地磚數量計算
      var L = 120, W = 90, a = 30, b = 15;
      var cnt = (L * W) / ((a * b) / 2);
      return H.mkQ(3, 'Стенгазету длиной 120 cm и шириной 90 cm без зазоров оклеивают одинаковыми прямоугольными треугольниками из цветной бумаги с катетами 30 cm и 15 cm. Сколько всего треугольных листков понадобится?',
        cnt + ' шт.', [(cnt / 2) + ' шт.', (cnt * 2) + ' шт.', '24 листка'],
        '2 прямоугольных треугольника образуют 1 прямоугольник 30 cm × 15 cm (450 cm²); общая площадь 10800 ÷ 225 = ' + cnt + ' шт.).',
        { mode: 'word', trap: 'Подсчёт прямоугольных треугольников при попарном сложении в прямоугольник' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ru'];
  B.P6 = B.P6 || {};

  // =========================================================================
  // 13. MATH-P6-13-CROSSSEC：立體截面與圓柱展開圖（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-13-CROSSSEC'] = [
    function () { // T01 平行底面橫切圓柱得圓形
      return H.mkQ(1, 'Цилиндр разрезали поперёк 【параллельно основанию】. Какой формы получится сечение?',
        'Круг такого же размера, как основание', ['Прямоугольник', 'Овал', 'Треугольник'],
        'При поперечном разрезе цилиндра или призмы параллельно основанию форма и размер сечения всегда полностью совпадают с основанием (круг).', { mode: 'mc' });
    },
    function () { // T02 垂直底面沿軸線縱切圓柱得長方形
      return H.mkQ(1, 'Цилиндр разрезали вдоль 【перпендикулярно основанию】. Какой формы получится сечение?',
        'Прямоугольник (или квадрат)', ['Круг', 'Треугольник', 'Трапеция'],
        'При разрезе цилиндра перпендикулярно основанию в сечении получается прямоугольник с попарно равными противоположными сторонами и четырьмя прямыми углами (если высота равна длине хорды, то квадрат).', { mode: 'mc' });
    },
    function () { // T03 平行底面橫切角柱（五角柱 / 六角柱）
      var p = H.pick([['треугольная призма', 'Треугольник'], ['пятиугольная призма', 'Пятиугольник'], ['шестиугольная призма', 'Шестиугольник']]);
      return H.mkQ(1, 'Дана фигура: ' + p[0] + '. При поперечном разрезе параллельно основанию какими будут форма и размер сечения?',
        'Фигура такого же размера, как основание — ' + p[1], ['Фигура меньшего размера, чем основание — ' + p[1], 'Прямоугольник', 'Круг'],
        'У призмы толщина одинакова сверху донизу, поэтому при поперечном разрезе параллельно основанию обязательно получается фигура, равная основанию — ' + p[1] + '。', { mode: 'mc' });
    },
    function () { // T04 平行底面橫切圓錐／角錐（越近頂點越小！）
      var p = H.pick([['конус', 'Круг'], ['четырёхугольная пирамида', 'Четырёхугольник'], ['треугольная пирамида', 'Треугольник']]);
      return H.mkQ(1, 'Дана фигура: ' + p[0] + '. При поперечном разрезе параллельно основанию какой формы получится сечение и как его размер соотносится с основанием?',
        'Фигура такой же формы, как основание — ' + p[1] + ', но меньшей площади',
        ['Фигура точно такого же размера, как основание — ' + p[1], 'Фигура большего размера, чем основание — ' + p[1], 'Прямоугольник'],
        'Конус или пирамида сужаются кверху: при поперечном разрезе параллельно основанию форма остаётся прежней, но чем ближе к вершине, тем меньше сечение!', { mode: 'mc' });
    },
    function () { // T05 切球體（任何角度必得圓形！）
      return H.mkQ(1, 'Под каким бы углом ни сделать прямой срез сплошного шара, какой формы обязательно получится сечение?',
        'Круг', ['Овал', 'Полукруг', 'Треугольник'],
        'Любое прямое сечение шара является кругом, причём сечение, проходящее через центр шара, имеет наибольшую площадь.', { mode: 'mc' });
    },
    function () { // T06 圓柱展開圖的組成（2 圓 + 1 長方形，附圖）
      var d = H.pick([7, 10, 14]), h = H.pick([8, 10, 12]);
      return H.mkQ(1, 'На рисунке показана развёртка цилиндра. Чему равна «длина» прямоугольника, получившегося при развёртывании боковой поверхности, по отношению к основанию цилиндра?',
        'Длине окружности основания', ['Диаметр основания', 'Радиус основания', 'Высота цилиндра'],
        'При сворачивании прямоугольника боковой поверхности его длина ровно один раз охватывает круг основания, поэтому она равна длине окружности основания (πd).',
        { mode: 'mc', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T07 計算圓柱展開圖側面長方形的長（附圖）
      var d = H.pick([7, 10, 14, 20]), h = H.pick([8, 12, 15]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var len = H.rd(d * pi, 2);
      return H.mkQ(1, 'На рисунке диаметр основания цилиндра — ' + d + ' cm, высота — ' + h + ' cm. Если разрезать боковую поверхность по высоте и развернуть её, чему равна длина получившегося прямоугольника (в cm)? (Примите π = ' + piLbl + ')',
        H.fmt(len) + ' cm', [d + ' cm', (d * 2) + ' cm', H.fmt(H.rd(len * h, 1)) + ' cm'],
        'Длина прямоугольника боковой поверхности = длина окружности основания = ' + d + ' × ' + piLbl + ' = ' + H.fmt(len) + ' cm。',
        { mode: 'fill', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T08 計算圓柱側面積（招紙面積，附圖）
      var d = H.pick([7, 10, 14]), h = H.pick([6, 8, 10]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var sideA = H.rd(d * pi * h, 2);
      return H.mkQ(1, 'У цилиндрической банки газировки диаметр основания — ' + d + ' cm, высотой ' + h + ' cm, а вся боковая поверхность обклеена этикеткой в один слой (без нахлёста). Чему равна площадь этикетки (в cm²)? (Примите π = ' + piLbl + ')',
        H.fmt(sideA) + ' cm²', [H.fmt(H.rd(d * pi, 2)) + ' cm²', (d * h) + ' cm²', H.fmt(H.rd(sideA * 2, 2)) + ' cm²'],
        'Площадь боковой поверхности = длина окружности основания × высота = ' + d + ' × ' + piLbl + ' × ' + h + ' = ' + H.fmt(sideA) + ' cm²。',
        { mode: 'word', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T09 垂直底面經過圓錐頂點縱切得等腰三角形
      return H.mkQ(1, 'Если прямой конус разрезать вертикально от вершины к центру основания, какая фигура получится в сечении?',
        'Равнобедренный треугольник', ['Круг', 'Прямоугольник', 'Трапеция'],
        'При вертикальном осевом разрезе конуса через вершину боковые стороны равны, а основанием служит диаметр, поэтому всегда получается равнобедренный треугольник.', { mode: 'mc' });
    },
    function () { // T10 圓柱體的側面展開成正方形時（高 = 底面圓周）
      var d = H.pick([7, 10, 14]);
      var pi = d === 10 ? 3.14 : (22 / 7);
      var piLbl = d === 10 ? '3.14' : '22/7';
      var h = H.rd(d * pi, 2);
      return H.mkQ(1, 'Диаметр основания цилиндра равен ' + d + ' cm, а развёртка его боковой поверхности является точным «квадратом». Чему равна высота этого цилиндра (в cm)? (Примите π = ' + piLbl + ')',
        H.fmt(h) + ' cm', [d + ' cm', (d / 2) + ' cm', H.fmt(H.rd(h / 2, 2)) + ' cm'],
        'Если развёртка боковой поверхности — квадрат, то «высота = длина окружности основания» = ' + d + ' × ' + piLbl + ' = ' + H.fmt(h) + ' cm。', { mode: 'fill' });
    },
    function () { // T11 圓錐展開圖組成（1 個扇形 ＋ 1 個圓形）
      return H.mkQ(1, 'Если конус разрезать и развернуть на плоскости, из каких двух плоских фигур состоит его развёртка?',
        '1 сектор и 1 круг', ['1 треугольник и 1 круг', '1 прямоугольник и 2 круга', '2 сектора'],
        'Боковая поверхность конуса разворачивается в сектор, а основание — это круг.', { mode: 'mc' });
    },
    function () { // T12 識別哪些立體橫切必得相同大小截面
      return H.mkQ(1, 'При разрезании какого из следующих объёмных тел параллельно основанию на разной высоте каждый раз получаются сечения «одинакового размера»?',
        'шестиугольная призма', ['четырёхугольная пирамида', 'конус', 'Шар'],
        'Все призмы и цилиндры имеют одинаковое сечение по всей высоте, поэтому параллельные основанию разрезы на любой высоте равны; у конусов, пирамид и шара размер сечения меняется.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 斜切圓柱體得「橢圓形」（不是圓形！）
      return H.mkQ(2, 'Цилиндрическую колбасу разрезали «наискосок» одним прямым ножом (не параллельно основанию и не задевая торцов). Какой формы получилось сечение?',
        'Овал', ['Круг', 'Прямоугольник', 'Трапеция'],
        'Частая ловушка: круг получается только при разрезе цилиндра параллельно основанию, а при косом разрезе всегда получается овал (эллипс)!',
        { mode: 'mc', trap: 'Косой разрез цилиндра даёт овал (не круг)' });
    },
    function () { // T14 切正方體可切出三角形、正方形、長方形、梯形、五邊形、六邊形，但「切不出圓形／七邊形」！
      return H.mkQ(2, 'Какую из следующих фигур «невозможно» получить в сечении куба одним прямым разрезом?',
        'Круг (или семиугольник)', ['Равносторонний треугольник', 'Прямоугольник', 'Шестиугольник'],
        'У куба всего 6 плоских граней, поэтому один прямой разрез может пересечь не более 6 граней (максимум шестиугольник), и все стороны будут прямыми — круг или семиугольник невозможны!',
        { mode: 'mc', trap: 'У сечения куба не более 6 сторон, и все они прямые' });
    },
    function () { // T15 判斷哪張長方形紙＋圓片能摺成圓柱（檢查長 ≈ πd！）
      return H.mkQ(2, 'Из прямоугольного листа картона и двух кругов нужно склеить цилиндр (без нахлёста и зазоров). Если диаметр круга равен 10 cm, какой размер прямоугольника нужно выбрать? (Примите π = 3.14)',
        'Длина 31.4 cm × ширина 15 cm',
        ['Длина 10 cm × ширина 15 cm', 'Длина 20 cm × ширина 10 cm', 'Длина 78.5 cm × ширина 10 cm'],
        'Одна из сторон прямоугольника должна быть точно равна длине окружности: 10 × 3.14 = 31.4 cm (78.5 — ловушка с площадью, 10 — ловушка с диаметром!).',
        { mode: 'mc', trap: 'Проверка развёртки цилиндра: длина = πd' });
    },
    function () { // T16 把長方體切成兩段後「表面積增加 2 個截面」！
      var w = H.pick([6, 8, 10]), h = H.pick([4, 5, 6]), L = H.pick([15, 20]);
      var inc = 2 * w * h;
      return H.mkQ(2, 'Ленту длиной ' + L + ' cm, ширина ' + w + ' cm, высотой ' + h + ' cm распилили поперёк (перпендикулярно длине) на 2 части. На сколько cm² «увеличилась» общая площадь поверхности?',
        inc + ' cm²', [(w * h) + ' cm²', (L * w * 2) + ' cm²', '0 cm²'],
        'При каждом распиле добавляются «2 новых сечения»! Площадь сечения = ' + w + ' × ' + h + ' = ' + (w * h) + ' cm², увеличение равно 2 × ' + (w * h) + ' = ' + inc + ' cm² (длина ' + L + ' cm — лишнее отвлекающее условие).',
        { mode: 'fill', trap: 'Один разрез добавляет 2 площади сечения' });
    },
    function () { // T17 圓柱體「橫切」變 3 段（切 2 刀，增加 4 個底面！）
      var r = 7; // 底面積 = 154 cm²
      return H.mkQ(2, 'Цилиндрическое бревно с радиусом основания 7 cm распилили поперёк на «3 части». На сколько cm² увеличилась общая площадь поверхности? (Примите π = 22/7)',
        '616 cm²', ['308 cm²', '462 cm²', '154 cm²'],
        'Двойная ловушка! Чтобы получить 3 части, нужно сделать «2 распила». Каждый распил добавляет 2 круга, итого добавляется 4 основания: 4 × (22/7 × 7 × 7) = 4 × 154 = 616 cm²!',
        { mode: 'word', trap: 'Распил на 3 части = 2 распила = +4 сечения' });
    },
    function () { // T18 斜切圓錐體（不過頂點且不平行底面）vs 切四角錐
      return H.mkQ(2, 'У цилиндрического торта радиус основания равен 10 cm, а высота — 12 cm. Если разрезать его вертикально через центр основания одним прямым ножом, чему равна площадь разреза (прямоугольника) в cm²?',
        '240 cm²', ['120 cm²', '314 cm²', '628 cm²'],
        'Ловушка в условии! При вертикальном разрезе через центр ширина прямоугольника равна «диаметру» 20 cm (а не радиусу 10 cm!), высота 12 cm, площадь сечения = 20 × 12 = 240 cm²!',
        { mode: 'fill', trap: 'Ширина вертикального разреза цилиндра через центр = диаметр (2r)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓柱展開圖求「總表面積」（側面積 ＋ 2 個圓底，附圖）
      var r = 7, d = 14, h = H.pick([6, 10, 12]);
      var side = 44 * h, tops = 154 * 2, tot = side + tops;
      return H.mkQ(3, 'На рисунке закрытая цилиндрическая жестяная банка с диаметром основания 14 cm и высотой ' + h + ' cm. Сколько всего cm² жести нужно для изготовления этой банки? (Примите π = 22/7)',
        tot + ' cm²', [side + ' cm²', (side + 154) + ' cm²', (tot + 154) + ' cm²'],
        'Площадь боковой поверхности = 14 × 22/7 × ' + h + ' = ' + side + ' cm²; два основания = 2 × (22/7 × 7²) = 308 cm²; общая площадь поверхности = ' + tot + ' cm²。',
        { mode: 'word', svg: H.SVG.cylinderNet(d, h), trap: 'Полная площадь поверхности цилиндра = боковая поверхность + 2 площади основания' });
    },
    function () { // T20 無蓋圓柱形筆筒表面積（只計 1 個圓底！）
      var r = 5, d = 10, h = H.pick([10, 12, 15]);
      var side = H.rd(3.14 * d * h, 1), base = 78.5, tot = H.rd(side + base, 1);
      return H.mkQ(3, H.pick(H.NAMES) + ' Из картона делают цилиндрическую подставку для ручек «без крышки» с диаметром основания 10 cm и высотой ' + h + ' cm. Сколько минимум cm² картона потребуется? (Примите π = 3.14)',
        H.fmt(tot) + ' cm²', [H.fmt(H.rd(side + 2 * base, 1)) + ' cm²', H.fmt(side) + ' cm²', H.fmt(H.rd(base * h, 1)) + ' cm²'],
        '«Без крышки» — считаем только 1 основание! Площадь боковой поверхности = 31.4 × ' + h + ' = ' + H.fmt(side) + ' cm², плюс 1 основание 78.5 cm² = ' + H.fmt(tot) + ' cm²。',
        { mode: 'word', trap: 'У цилиндра без крышки прибавляем только 1 площадь основания' });
    }
  ];

  // =========================================================================
  // 14. MATH-P6-14-ROTSYM：對稱進階與旋轉對稱（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-14-ROTSYM'] = [
    function () { // T01 正方形旋轉對稱折數（4 折）
      return H.mkQ(1, 'При повороте квадрата вокруг центра на полный оборот (360°) сколько раз он совпадает с исходной фигурой (то есть какого порядка у него поворотная симметрия)?',
        '4-го порядка', ['2-го порядка', '1-го порядка', '8-го порядка'],
        'Квадрат совпадает с собой при каждом повороте на 90°: 360° ÷ 90° = поворотная симметрия 4-го порядка.', { mode: 'fill' });
    },
    function () { // T02 長方形（非正方形）旋轉對稱折數（2 折）與軸對稱（2 條）
      return H.mkQ(1, 'Сколько осей симметрии у прямоугольника, у которого длина и ширина не равны? Какого порядка у него поворотная симметрия?',
        '2 оси симметрии, поворотная симметрия 2-го порядка',
        ['4 оси симметрии, поворотная симметрия 4-го порядка', '2 оси симметрии, поворотная симметрия 4-го порядка', '4 оси симметрии, поворотная симметрия 2-го порядка'],
        'Диагонали прямоугольника (не квадрата) не являются осями симметрии! У него только 2 оси симметрии, а совпадение происходит каждые 180°, то есть поворотная симметрия 2-го порядка.', { mode: 'mc' });
    },
    function () { // T03 正 N 邊形對稱軸與旋轉對稱折數均為 N
      var p = H.pick([['Равносторонний треугольник', 3], ['Правильный пятиугольник', 5], ['Правильный шестиугольник', 6], ['Правильный восьмиугольник', 8]]);
      return H.mkQ(1, p[0] + ' — фигура с поворотной симметрией какого порядка? Сколько у неё осей симметрии?',
        p[1] + ' -го порядка поворотной симметрии, ' + p[1] + ' осей симметрии',
        [p[1] + ' -го порядка поворотной симметрии, ' + (p[1] * 2) + ' осей симметрии', 'поворотная симметрия 2-го порядка, ' + p[1] + ' осей симметрии', '1-го порядка, ' + p[1] + ' осей симметрии'],
        'У правильного n-угольника всегда n осей симметрии и поворотная симметрия n-го порядка (наименьший угол поворота = 360° ÷ n).', { mode: 'mc' });
    },
    function () { // T04 最小旋轉重合角度計算（360° ÷ n）
      var n = H.pick([3, 4, 5, 6, 8]);
      var ang = 360 / n;
      return H.mkQ(1, 'Фигура с поворотной симметрией ' + n + ' -го порядка: на сколько градусов минимум нужно повернуть её по часовой стрелке вокруг центра, чтобы она впервые совпала с собой?',
        ang + '°', [(180 / n) + '°', (ang * 2) + '°', '360°'],
        'Наименьший угол совмещения = 360° ÷ порядок = 360° ÷ ' + n + ' = ' + ang + '°。', { mode: 'fill' });
    },
    function () { // T05 已知最小重合角反求折數
      var ang = H.pick([45, 60, 72, 90, 120, 180]);
      var fold = 360 / ang;
      return H.mkQ(1, 'Узор в виде вертушки при каждом повороте вокруг центра по часовой стрелке на ' + ang + ' ° полностью совпадает с собой. Какого порядка у него поворотная симметрия?',
        fold + ' -го порядка', [(180 / ang) + ' -го порядка', (fold * 2) + ' -го порядка', ang + ' -го порядка'],
        'Порядок = 360° ÷ ' + ang + '° = ' + fold + ' -го порядка.', { mode: 'fill' });
    },
    function () { // T06 菱形（非正方形）對稱性
      return H.mkQ(1, 'Какими свойствами симметрии обладает «ромб», у которого углы не прямые?',
        '2 оси симметрии, поворотная симметрия 2-го порядка',
        ['4 оси симметрии, поворотная симметрия 4-го порядка', '0 осей симметрии, поворотная симметрия 2-го порядка', '2 оси симметрии, нет поворотной симметрии'],
        'Две диагонали ромба являются его 2 осями симметрии, а при повороте на 180° он совпадает с собой — значит, поворотная симметрия 2-го порядка.', { mode: 'mc' });
    },
    function () { // T07 英文字母「既有軸對稱又有旋轉對稱」（H, I, O, X）
      var good = H.pick(['H', 'I', 'X', 'O']);
      return H.mkQ(1, 'Какая из следующих заглавных латинских букв «одновременно» обладает и осевой, и поворотной симметрией?',
        good, ['A', 'M', 'S'],
        'У A и M есть только осевая симметрия; у S — только поворотная симметрия 2-го порядка; у ' + good + ' есть и осевая симметрия, и поворотная симметрия 2-го порядка (у O — бесконечного порядка).', { mode: 'mc' });
    },
    function () { // T08 英文字母「只有旋轉對稱，沒有軸對稱」（N, S, Z）
      var good = H.pick(['N', 'S', 'Z']);
      return H.mkQ(1, 'Какая из следующих заглавных латинских букв «имеет поворотную симметрию, но не имеет осей симметрии»?',
        good, ['H', 'T', 'B'],
        good + ' при повороте на 180° совпадает с собой (поворотная симметрия 2-го порядка), но при любом сгибании пополам части не совпадают (0 осей симметрии)!', { mode: 'mc' });
    },
    function () { // T09 等腰梯形對稱性（1 條對稱軸，非旋轉對稱！）
      return H.mkQ(1, 'Какое из следующих утверждений о симметрии «равнобедренной трапеции» верно?',
        'Есть 1 ось симметрии, нет поворотной симметрии',
        ['Есть 2 оси симметрии, поворотная симметрия 2-го порядка', 'Нет осей симметрии, поворотная симметрия 2-го порядка', 'Есть 1 ось симметрии, поворотная симметрия 2-го порядка'],
        'Равнобедренная трапеция совпадает при сгибании по линии, соединяющей середины оснований (1 ось симметрии), но при повороте на 180° переворачивается, поэтому не имеет поворотной симметрии.', { mode: 'mc' });
    },
    function () { // T10 圓形的旋轉對稱與軸對稱
      return H.mkQ(1, 'Сколько осей симметрии у круга?',
        'Бесконечно много', ['4 стороны', '2 стороны', '360'],
        'Любая прямая, проходящая через центр круга, является его осью симметрии, поэтому их бесконечно много.', { mode: 'mc' });
    },
    function () { // T11 識別「沒有旋轉對稱」的圖形（等腰三角形 / 半圓 / 箭頭）
      var bad = H.pick(['Равнобедренный треугольник (не равносторонний)', 'Полукруг', 'Равнобедренная трапеция', 'Правильная пятиконечная звезда со срезанным лучом']);
      return H.mkQ(1, 'Какая из следующих плоских фигур «не» обладает поворотной симметрией?',
        bad, ['Параллелограмм', 'Правильный шестиугольник', 'Прямоугольник'],
        bad + ' нужно повернуть на полные 360°, чтобы она впервые совпала с собой (всего 1 раз), поэтому по определению она не имеет поворотной симметрии.', { mode: 'mc' });
    },
    function () { // T12 香港洋紫荊區徽（5 瓣旋轉對稱）
      return H.mkQ(1, 'Эмблема Гонконга (цветок баугинии) состоит из 5 одинаковых лепестков, закрученных по часовой стрелке. Какого порядка у неё поворотная симметрия и есть ли у неё оси симметрии?',
        'Поворотная симметрия 5-го порядка, 0 осей симметрии',
        ['Поворотная симметрия 5-го порядка, 5 осей симметрии', '1-го порядка, 5 осей симметрии', 'Поворотная симметрия 10-го порядка, 5 осей симметрии'],
        '5 одинаково изогнутых лепестков совпадают каждые 72° (5-й порядок), но из-за изгиба в одну сторону при сгибании пополам они не совпадут (0 осей симметрии)!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 平行四邊形必考陷阱（0 條對稱軸，但有 2 折旋轉對稱！）
      return H.mkQ(2, 'Сколько осей симметрии и какого порядка поворотная симметрия у обычного «параллелограмма» с разными соседними сторонами и непрямыми углами?',
        '0 осей симметрии, поворотная симметрия 2-го порядка',
        ['2 оси симметрии, поворотная симметрия 2-го порядка', '2 оси симметрии, нет поворотной симметрии', '0 осей симметрии, нет поворотной симметрии'],
        'Самая частая геометрическая ловушка! У обычного параллелограмма «совсем нет осей симметрии» (при сгибании не совпадает), но при повороте на 180° он совпадает с собой (поворотная симметрия 2-го порядка)!',
        { mode: 'mc', trap: 'Параллелограмм: 0 осей симметрии, поворотная симметрия 2-го порядка' });
    },
    function () { // T14 旋轉 360° 才重合一次「不算」旋轉對稱！
      return H.mkQ(2, H.pick(H.NAMES) + ' говорит: «Любая фигура при повороте на 360° возвращается на место, поэтому все фигуры обладают поворотной симметрией». Верно ли её утверждение?',
        'Неверно, фигура с поворотной симметрией за один полный оборот должна совпасть с собой «не менее 2 раз»',
        ['Верно, у любой фигуры поворотная симметрия минимум 1-го порядка', 'Неверно, чтобы быть поворотной симметрией, должна быть ось симметрии', 'Верно, если площадь не меняется, это поворотная симметрия'],
        'Математическое определение: фигура обладает поворотной симметрией, если при повороте вокруг точки на один оборот (360°) она совпадает с собой «2 раза или более».',
        { mode: 'mc', trap: 'Определение поворотной симметрии: совпадение >= 2 раз за оборот' });
    },
    function () { // T15 兩條對稱軸的圖形（長方形）切記對角線不是對稱軸！
      return H.mkQ(2, 'Прямоугольник длиной 10 cm и шириной 6 cm согнули по одной из диагоналей. Совпадут ли обе части полностью? Является ли эта диагональ осью симметрии?',
        'Не совпадут полностью; диагональ «не является» осью симметрии прямоугольника',
        ['Совпадут полностью, так как два треугольника равны', 'Совпадут полностью, у прямоугольника 4 оси симметрии', 'Не совпадут, так как у прямоугольника нет осей симметрии'],
        'Хотя диагональ делит прямоугольник на два равных треугольника, при сгибании вершины смещаются и не совпадают! Диагонали являются осями симметрии только у квадрата.',
        { mode: 'mc', trap: 'Диагональ прямоугольника не является осью симметрии' });
    },
    function () { // T16 集合包容定義陷阱（正方形與長方形均屬平行四邊形！）
      return H.mkQ(2, 'Какое из следующих утверждений о классификации четырёхугольников и их симметрии «верно»?',
        'Все квадраты являются частным случаем прямоугольника и ромба, а также обладают поворотной симметрией 4-го порядка',
        ['У всех параллелограммов нет осей симметрии', 'У всех равнобедренных треугольников только 1 ось симметрии', 'Прямоугольник не является параллелограммом'],
        'По определению включения множеств: квадрат является параллелограммом (у него 4 оси симметрии), равносторонний треугольник является равнобедренным (у него 3 оси симметрии), поэтому верно только первое утверждение!',
        { mode: 'mc', trap: 'Определение геометрических фигур через включение множеств' });
    },
    function () { // T17 數字時鐘鏡像 / 倒轉讀數（2 折旋轉對稱數字 0, 1, 6/9, 8）
      var code = H.pick(['808', '181', '609', '986', '818']);
      return H.mkQ(2, 'Какая из следующих карточек с цифрами электронных часов при перевороте на 180° читается точно так же, как и раньше (обладает поворотной симметрией 2-го порядка)?',
        code, ['828', '151', '639'],
        'Цифры 0, 1 и 8 при повороте на 180° не меняются, а 6 и 9 переходят друг в друга, поэтому ' + code + ' при перевороте на 180° всё равно читается как ' + code + '!',
        { mode: 'mc', trap: 'Определение чисел с поворотной симметрией 180°' });
    },
    function () { // T18 風車／車輪塗色破壞對稱（本來 4 折，塗紅 1 格變不對稱或 2 折！）
      return H.mkQ(2, 'Белый квадрат разделён на 4 клетки (изначально поворотная симметрия 4-го порядка). Две противоположные по диагонали клетки закрасили чёрным, а остальные 2 оставили белыми. Какого порядка поворотная симметрия получилась?',
        '2-го порядка', ['4-го порядка', 'Нет поворотной симметрии', '3-го порядка'],
        'После закрашивания 2 противоположных клеток при повороте на 90° чёрные и белые клетки меняются местами и не совпадают; совпадение происходит только при повороте на 180°, поэтому 4-й порядок снижается до 2-го!',
        { mode: 'mc', trap: 'Изменение порядка поворотной симметрии при закрашивании' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 組合圖案最小公倍／公因折數（內層 4 折 + 外層 6 折 -> gcd(4,6) = 2 折！）
      return H.mkQ(3, 'Внутренняя часть значка — квадрат (поворотная симметрия 4-го порядка), а внешняя концентрическая часть — правильный шестиугольник (поворотная симметрия 6-го порядка). Какого порядка поворотная симметрия у всего значка?',
        '2-го порядка', ['4-го порядка', '6-го порядка', '12-го порядка'],
        'Чтобы внутренняя и внешняя части совпали одновременно, порядок симметрии равен наибольшему общему делителю 4 и 6: НОД(4, 6) = 2 (совпадение при каждом повороте на 180°)!',
        { mode: 'mc', trap: 'Порядок симметрии двойного концентрического узора = НОД' });
    },
    function () { // T20 補最少格子使其成為 2 折旋轉對稱（空間推理）
      return H.mkQ(3, 'В сетке 3×3 закрашены 2 клетки: верхняя левая (1-я строка, 1-й столбец) и верхняя средняя (1-я строка, 2-й столбец). Сколько минимум ещё клеток нужно закрасить, чтобы узор имел «поворотную симметрию 2-го порядка»?',
        '2 клетки (нижняя правая и нижняя средняя)', ['1 клетка (центральная)', '3 клетки', '4 клетки'],
        'Поворотная симметрия 2-го порядка означает, что при повороте на 180° вокруг центра (2,2) симметричные клетки тоже должны быть закрашены: (1,1)→(3,3), (1,2)→(3,2). Минимум нужно закрасить ещё 2 клетки!',
        { mode: 'mc', trap: 'Центрально-симметричные пары в сетке 3×3' });
    }
  ];

  // =========================================================================
  // 15. MATH-P6-15-AVERAGE：平均數（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-15-AVERAGE'] = [
    function () { // T01 基本 4 個數求平均數
      var avg = H.ri(72, 92);
      var a = avg - 4, b = avg + 6, c = avg - 2, d = avg;
      return H.mkQ(1, H.pick(H.NAMES) + ' Оценки за четыре теста по математике: ' + a + ' б., ' + b + ' б., ' + c + ' б. и ' + d + ' б. Какой у него средний балл?',
        avg + ' мин', [(avg + 2) + ' мин', (avg - 2) + ' мин', (a + b + c + d) + ' мин'],
        'Среднее = Сумма ÷ Количество = (' + a + ' + ' + b + ' + ' + c + ' + ' + d + ') ÷ 4 = ' + avg + ' мин.', { mode: 'fill' });
    },
    function () { // T02 5 個數求平均數（小數結果）
      var base = H.ri(14, 30);
      var arr = [base, base + 2, base - 1, base + 3, base - 1]; // sum = 5*base + 3 -> avg = base + 0.6
      var ans = H.rd(arr.reduce(function (s, x) { return s + x; }, 0) / 5, 1);
      return H.mkQ(1, 'С понедельника по пятницу в книжном магазине продали детских журналов: ' + arr.join(', ') + ' шт. Сколько в среднем продавали каждый день за эти пять дней?',
        H.fmt(ans) + ' кн.', [base + ' кн.', H.fmt(ans + 1) + ' кн.', String(arr.reduce(function (s, x) { return s + x; }, 0)) + ' кн.'],
        'Сумма ' + arr.reduce(function (s, x) { return s + x; }, 0) + ' ÷ 5 = ' + H.fmt(ans) + ' кн.', { mode: 'fill' });
    },
    function () { // T03 已知平均數和項數求總和
      var n = H.ri(4, 7), avg = H.ri(65, 88), tot = n * avg;
      return H.mkQ(1, n + ' чел.: средний вес ' + avg + ' кг (или средний балл ' + avg + ' б.). Какова общая сумма у ' + n + ' чел.?',
        String(tot), [String(tot + avg), String(Math.round(avg / n)), String(tot - avg)],
        'Сумма = Среднее × Количество = ' + avg + ' × ' + n + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T04 已知平均數逆求其中 1 個未知項（4 項）
      var avg = H.ri(78, 90);
      var s1 = avg - 5, s2 = avg + 3, s3 = avg - 4;
      var s4 = avg * 4 - s1 - s2 - s3;
      return H.mkQ(1, H.pick(H.NAMES) + ' Средний балл по 4 предметам (кит., англ., мат., окр. мир) — ' + avg + ' б. Известно, что по китайскому ' + s1 + ' б., по английскому ' + s2 + ' б., по окр. миру ' + s3 + ' б. Сколько баллов по математике?',
        s4 + ' мин', [(s4 - 4) + ' мин', (s4 + 4) + ' мин', avg + ' мин'],
        'Сумма по 4 предметам = ' + avg + ' × 4 = ' + (avg * 4) + ' б.; математика = ' + (avg * 4) + ' − ' + s1 + ' − ' + s2 + ' − ' + s3 + ' = ' + s4 + ' мин.', { mode: 'word' });
    },
    function () { // T05 已知前 3 次平均，求第 4 次要考幾分才能達目標平均
      var curAvg = H.ri(76, 84), targetAvg = curAvg + 3;
      var need = targetAvg * 4 - curAvg * 3;
      return H.mkQ(1, H.pick(H.NAMES) + ' Средний балл за первые 3 диктанта — ' + curAvg + ' б. Он хочет повысить средний балл за 4 диктанта до ' + targetAvg + ' б. Сколько баллов нужно получить за 4-й диктант?',
        need + ' мин', [(targetAvg + 3) + ' мин', (need - 3) + ' мин', (targetAvg * 2 - curAvg) + ' мин'],
        'Нужная сумма за 4 раза = ' + targetAvg + ' × 4 = ' + (targetAvg * 4) + '; за 4-й раз нужно получить ' + (targetAvg * 4) + ' − ' + (curAvg * 3) + ' = ' + need + ' мин.', { mode: 'word' });
    },
    function () { // T06 合併兩組求整體加權平均數
      var n1 = 3, a1 = 80, n2 = 2, a2 = 90;
      var ans = (n1 * a1 + n2 * a2) / (n1 + n2); // 84
      return H.mkQ(1, 'В группе А 3 ученика пожертвовали в среднем по 80 руб., а в группе Б 2 ученика — в среднем по 90 руб. Сколько рублей в среднем пожертвовал каждый из этих 5 учеников?',
        ans + ' руб.', ['85 руб.', '82 руб.', '86 руб.'],
        'Общая сумма = 3 × 80 + 2 × 90 = 420 руб.; общее среднее = 420 ÷ 5 = 84 руб. (нельзя считать (80 + 90) ÷ 2 = 85 руб.!).', { mode: 'mc' });
    },
    function () { // T07 平均數範圍性質判斷（必介乎最大與最小之間）
      return H.mkQ(1, 'Рост пяти учеников составляет от 138 cm до 156 cm. Каким 【может быть】 их средний рост?',
        '147 cm', ['135 cm', '158 cm', 'Меньше 138 cm'],
        'Среднее значение всегда находится между наименьшим и наибольшим значением ряда (от 138 cm до 156 cm).', { mode: 'mc' });
    },
    function () { // T08 表格／星期平均消費（隱藏數量：一星期 = 7 天）
      var tot = H.pick([140, 175, 210, 245, 280]);
      var avg = tot / 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' За 【одну неделю】 на проезд потратили ' + tot + ' руб. Сколько рублей в среднем тратили на проезд каждый день?',
        avg + ' руб.', [H.fmt(H.rd(tot / 5, 1)) + ' руб.', (avg + 5) + ' руб.', (avg - 5) + ' руб.'],
        'Скрытое число «1 неделя = 7 дней»: ' + tot + ' ÷ 7 = ' + avg + ' руб. (не делите ошибочно на 5 дней).', { mode: 'fill' });
    },
    function () { // T09 加入一個新數後的平均數
      var n = 4, avg = H.ri(18, 28), add = avg + 5 * 2;
      var newAvg = (n * avg + add) / (n + 1);
      return H.mkQ(1, 'Среднее 4 чисел равно ' + avg + '. Если добавить ещё одно число ' + add + ' , чему будет равно новое среднее этих 5 чисел?',
        H.fmt(newAvg), [H.fmt((avg + add) / 2), H.fmt(avg + 1), H.fmt(newAvg + 2)],
        'Новая сумма = ' + avg + ' × 4 + ' + add + ' = ' + (n * avg + add) + '; новое среднее = ÷ 5 = ' + H.fmt(newAvg) + '。', { mode: 'fill' });
    },
    function () { // T10 移走一個最高分後的平均數
      var n = 5, avg = 82, top = 98;
      var newAvg = (n * avg - top) / (n - 1); // (410-98)/4 = 78
      return H.mkQ(1, 'Средний балл выступления от 5 судей — 82 балла. Если убрать наивысшую оценку 98 баллов, каким будет средний балл от оставшихся 4 судей?',
        newAvg + ' мин', ['80 баллов', '79 баллов', '86 баллов'],
        'Сумма 5 оценок: 410 − 98 = 312 баллов; среднее оставшихся 4 = 312 ÷ 4 = 78 баллов.', { mode: 'fill' });
    },
    function () { // T11 移多補少思維（概念選擇）
      var a = H.ri(14, 24), b = a + 8;
      return H.mkQ(1, 'В корзине А ' + b + ' ябл., а в корзине Б — ' + a + ' ябл. Сколько яблок нужно переложить из корзины А в корзину Б, чтобы в обеих корзинах стало поровну (равно среднему)?',
        '4 числа', ['8 углов', '2 монеты', '6 чисел'],
        'Разница — 8 ябл.; переложив половину разницы (8 ÷ 2 = 4 ябл.), получим в каждой корзине по ' + (a + 4) + ' шт.!', { mode: 'mc' });
    },
    function () { // T12 小數平均數（重量／升）
      var a = 1.4, b = 1.8, c = 2.2;
      return H.mkQ(1, 'Объём трёх бутылок сока: 1.4 L, 1.8 L и 2.2 L. Сколько литров сока в среднем в одной бутылке?',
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
      return H.mkQ(2, H.pick(H.NAMES) + ' Записи прыжков на скакалке с понедельника по четверг: ' + n1 + ' раз, 0 раз (отдых), ' + n2 + ' раз, ' + n3 + ' раз. Сколько раз в среднем прыгали каждый день за эти 【четыре дня】?',
        ans + ' раз', [wrong + ' раз', (ans + 4) + ' раз', sum + ' раз'],
        'Главная ловушка экзамена! «0» — это действительное значение, поэтому делить нужно на 4 (четыре дня), а не на 3! (' + n1 + ' + 0 + ' + n2 + ' + ' + n3 + ') ÷ 4 = ' + ans + ' раз.',
        { mode: 'mc', trap: 'Если в данных есть «0», его нужно учитывать в количестве' });
    },
    function () { // T14 「缺席不計」vs「0 分計入」對比辨析！
      var a = 80, b = 86, c = 92; // 3 人平均 86（缺席 1 人不計）
      return H.mkQ(2, 'В группе из 4 учеников 1 заболел и 【не участвовал】 в тесте, а оценки остальных 3 учеников — 80, 86 и 92 балла. Какой средний балл у учеников, писавших тест?',
        '86 баллов', ['64.5 балла', '84 балла', '88 баллов'],
        'Болевший ученик не учитывается! Делим только на 3 участников: (80 + 86 + 92) ÷ 3 = 86 баллов (отличайте «0 баллов» от «отсутствовал, нет данных»).',
        { mode: 'mc', trap: 'Отличие «отсутствия данных» от «0 баллов»' });
    },
    function () { // T15 兩組人數不等的加權平均陷阱（不可直接平均兩個平均數！）
      var boys = 20, bAvg = 75, girls = 30, gAvg = 85;
      var ans = (boys * bAvg + girls * gAvg) / (boys + girls); // (1500+2550)/50 = 81
      return H.mkQ(2, 'В 6-м классе 20 мальчиков (средний балл по математике — 75) и 30 девочек (средний балл — 85). Какой средний балл по математике во всей параллели?',
        ans + ' мин', ['80 баллов', '82 балла', '79 баллов'],
        'При разном количестве учеников нельзя считать (75 + 85) ÷ 2 = 80! Сумма = 20 × 75 + 30 × 85 = 4050 баллов, общее среднее = 4050 ÷ 50 = 81 балл.',
        { mode: 'word', trap: 'Среднее взвешенное нельзя брать как среднее двух средних' });
    },
    function () { // T16 隱藏人數（「主角和 3 位朋友」共 4 人！）
      var nm = H.pick(H.NAMES), avg = H.ri(36, 52), sum = avg * 4;
      return H.mkQ(2, nm + ' и 3 друзей вместе собрали ' + sum + ' руб. на подарок ко дню рождения. Сколько рублей в среднем заплатил каждый?',
        avg + ' руб.', [H.fmt(H.rd(sum / 3, 1)) + ' руб.', (avg - 4) + ' руб.', (avg + 6) + ' руб.'],
        'Ловушка со скрытым числом людей: ' + nm + ' и 3 друзей — это всего 4 человека! В среднем на каждого = ' + sum + ' ÷ 4 = ' + avg + ' руб. (не делите ошибочно на 3).',
        { mode: 'fill', trap: 'Скрытое количество: герой и N друзей = N + 1 чел.' });
    },
    function () { // T17 抄錯一個數後的正確平均數（差值 ÷ 項數）
      var n = 5, wrongAvg = 78, diff = 15; // 89 誤抄成 74（少計了 15）-> 正確平均 78 + 15/5 = 81
      return H.mkQ(2, 'Учитель посчитал средний балл 5 учеников и получил 78. При проверке выяснилось, что оценку 89 одного ученика по ошибке записали как 74. Какой верный средний балл у этих 5 учеников после исправления?',
        '81 балл', ['75 баллов', '93 балла', '80 баллов'],
        'Недосчитали 89 − 74 = 15 баллов. Разделив на 5 человек, прибавим каждому по 15 ÷ 5 = 3 балла; верное среднее = 78 + 3 = 81 балл!',
        { mode: 'word', trap: 'Исправление среднего при ошибке в записи' });
    },
    function () { // T18 未知數同時出現在平均數算式中（含兩個相等未知數）
      var avg = 24, a = 18, b = 22; // 4 個數平均 24 -> 總和 96 -> 餘下兩相同數各 (96-40)/2 = 28
      return H.mkQ(2, 'Среднее четырёх чисел равно 24. Два из них равны 18 и 22, а два оставшихся числа равны между собой. Чему равно каждое из этих двух чисел?',
        '28', ['56', '24', '26'],
        'Сумма 4 чисел = 24 × 4 = 96; сумма двух оставшихся = 96 − 18 − 22 = 56; каждое число = 56 ÷ 2 = 28.',
        { mode: 'fill', trap: 'Нахождение двух равных неизвестных чисел' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 比賽「去掉 1 個最高分和 1 個最低分」反推餘下平均
      var scores = [94, 88, 86, 84, 72];
      var trimAvg = (88 + 86 + 84) / 3; // 86
      return H.mkQ(3, 'На конкурсе чтецов 5 судей поставили оценки: 94, 88, 86, 84 и 72 балла. По правилам нужно отбросить 1 самую высокую и 1 самую низкую оценку, а затем найти среднее. Какой итоговый балл участника?',
        trimAvg + ' мин', ['84.8 балла', '85 баллов', '87 баллов'],
        'Убираем наивысшую 94 и наименьшую 72, остаётся 3 оценки: (88 + 86 + 84) ÷ 3 = 86 баллов (делим на 3).',
        { mode: 'word', trap: 'После удаления крайних значений делитель уменьшается на 2' });
    },
    function () { // T20 兩組重疊一項（前 3 數平均 + 後 3 數平均 − 5 數總和 ＝ 中間第 3 數！）
      // 5 數：10, 14, 18, 22, 26 -> 全平均 18(總90)；前3平均14(總42)；後3平均22(總66)；42+66-90 = 18!
      var mid = H.pick([16, 18, 20, 24]);
      var tot5 = mid * 5, sumF3 = (mid - 4) * 3, sumL3 = (mid + 4) * 3;
      return H.mkQ(3, 'Среднее 5 чисел равно ' + mid + ', среднее первых 3 чисел — ' + (mid - 4) + ', а среднее последних 3 чисел — ' + (mid + 4) + '. Чему равно среднее по счёту (3-е) число?',
        String(mid), [String(mid - 4), String(mid + 4), String(mid * 2)],
        'Задача повышенной сложности: сумма первых 3 чисел (' + sumF3 + ') + сумма последних 3 чисел (' + sumL3 + ') учитывает 3-е число дважды! 3-е число = ' + sumF3 + ' + ' + sumL3 + ' − ' + tot5 + ' = ' + mid + '。',
        { mode: 'word', trap: 'Перекрытие: сумма первых 3 + сумма последних 3 − сумма всех 5' });
    }
  ];

  // =========================================================================
  // 16. MATH-P6-16-LINEDESC：折線圖（20 種題型，全附動態 SVG 折線圖！）
  // =========================================================================
  B.P6['MATH-P6-16-LINEDESC'] = [
    function () { // T01 讀出最高值與月份
      var labs = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май'];
      var vals = [20, 35, 30, 50, 40];
      return H.mkQ(1, 'По линейному графику ниже определите, в каком месяце продажи были 【наивысшими】 и сколько штук продали?',
        'Апрель, 50 шт.', ['Май, 40 шт.', 'Февраль, 35 шт.', 'Апрель, 45 шт.'],
        'Самая высокая точка графика — в апреле, по вертикальной оси это 50 шт.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Продажи (шт.)', 60, 10) });
    },
    function () { // T02 讀出最低值
      var labs = ['понедельник', 'вторник', 'среда', 'четверг', 'пятница'];
      var vals = [26, 22, 18, 24, 28];
      return H.mkQ(1, 'На линейном графике показана температура за пять дней недели. В какой день температура была 【самой низкой】?',
        'Среда (18°C)', ['Вторник (22°C)', 'Четверг (24°C)', 'Пятница (28°C)'],
        'Самая низкая точка — в среду, температура 18°C.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Температура (°C)', 32, 8) });
    },
    function () { // T03 求兩點相差（增幅）
      var labs = ['Март', 'Апрель', 'Май', 'Июнь', 'Июль'];
      var v1 = H.pick([15, 20]), v2 = v1 + H.pick([20, 25, 30]);
      var vals = [v1, v1 + 10, v1 + 5, v2, v2 - 5];
      return H.mkQ(1, 'По линейному графику ниже определите, на сколько книг 【больше】 взяли в июне, чем в марте?',
        (v2 - v1) + ' кн.', [v2 + ' кн.', (v2 + v1) + ' кн.', (v2 - v1 - 5) + ' кн.'],
        'Июнь: ' + v2 + ' кн. − Март: ' + v1 + ' кн. = больше на ' + (v2 - v1) + ' кн.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Взято книг (шт.)', 60, 15) });
    },
    function () { // T04 找出「升幅最大（最陡峭上升）」的時段
      var labs = ['9:00', '10:00', '11:00', '12:00', '13:00'];
      var vals = [10, 15, 45, 50, 40];
      return H.mkQ(1, 'По линейному графику посещаемости торгового центра определите, в какой период поток людей 【рос быстрее всего】 (самый крутой отрезок)?',
        'С 10:00 до 11:00', ['С 9:00 до 10:00', 'С 11:00 до 12:00', 'С 12 ч до 13 ч'],
        'С 10 ч до 11 ч значение резко выросло с 15 до 45 (на 30) — этот отрезок самый крутой!',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Количество (сотни чел.)', 60, 15) });
    },
    function () { // T05 找出「跌幅最大」的時段
      var labs = ['Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь'];
      var vals = [55, 50, 20, 25, 15];
      return H.mkQ(1, 'По линейному графику продаж мороженого ниже определите, между какими двумя соседними месяцами продажи упали больше всего?',
        'С августа по сентябрь', ['С июля по август', 'С сентября по октябрь', 'С октября по ноябрь'],
        'С августа по сентябрь продажи резко упали с 50 до 20 (на 30) — это наибольшее падение.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Продажи (ящ.)', 60, 15) });
    },
    function () { // T06 讀出「保持不變（水平線段）」的時段
      var labs = ['1-я неделя', '2-я неделя', '3-я неделя', '4-я неделя', '5-я неделя'];
      var vals = [20, 30, 30, 45, 50];
      return H.mkQ(1, 'По линейному графику высоты растения ниже определите, в какой период высота растения оставалась без изменений?',
        'Со 2-й по 3-ю неделю', ['С 1-й по 2-ю неделю', 'С 3-й по 4-ю неделю', 'С 4-й по 5-ю неделю'],
        'Горизонтальный отрезок на линейном графике означает, что значение не меняется (на 2-й и 3-й неделях высота равна 30 cm).',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Высота (cm)', 60, 15) });
    },
    function () { // T07 求五個月總和
      var labs = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май'];
      var vals = [10, 20, 15, 25, 30];
      return H.mkQ(1, 'Сколько всего зонтов было продано с января по май по линейному графику ниже?',
        '100 зонтов', ['90 зонтов', '110 зонтов', '20 зонтов'],
        'Сумма = 10 + 20 + 15 + 25 + 30 = 100 зонтов.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Продажи (шт.)', 40, 10) });
    },
    function () { // T08 結合折線圖求 5 個月平均數
      var labs = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май'];
      var vals = [12, 18, 20, 24, 26]; // sum 100, avg 20
      return H.mkQ(1, 'Каковы средние ежемесячные продажи за эти 5 месяцев по линейному графику ниже?',
        '20 шт.', ['100 шт.', '22 шт.', '18 шт.'],
        'Сумма: 12 + 18 + 20 + 24 + 26 = 100 шт.; среднее значение = 100 ÷ 5 = 20 шт.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Продажи (шт.)', 32, 8) });
    },
    function () { // T09 整體趨勢描述（上升 / 下降 / 先升後降）
      var labs = ['2021', '2022', '2023', '2024', '2025'];
      var vals = [15, 25, 35, 42, 55];
      return H.mkQ(1, 'Рассмотрите линейный график выдачи электронных книг ниже. Какова общая тенденция с 2021 по 2025 год?',
        'Постоянный рост', ['Постоянное снижение', 'Сначала рост, затем снижение', 'Без изменений'],
        'Значения увеличиваются с каждым годом (15 → 25 → 35 → 42 → 55), наблюдается устойчивый рост.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Выдача (тыс. книг)', 60, 15) });
    },
    function () { // T10 折線圖的中間值估計（線性內插！）
      var labs = ['8 ч', '10:00', '12:00', '14 ч'];
      var vals = [20, 30, 34, 28];
      return H.mkQ(1, 'По линейному графику температуры ниже оцените, какая примерно температура воздуха была в «9 ч» утра (ровно посередине между 8 ч и 10 ч) в °C?',
        '25°C', ['20°C', '30°C', '22°C'],
        'В 8 ч было 20°C, в 10 ч — 30°C. Посередине отрезка (в 9 ч) температура примерно равна (20 + 30) ÷ 2 = 25°C.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Температура (°C)', 40, 10) });
    },
    function () { // T11 最高與最低相差（極差）
      var labs = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт'];
      var vals = [18, 42, 30, 54, 36];
      return H.mkQ(1, 'На сколько различаются наибольшее и наименьшее значения за эти пять дней по линейному графику ниже?',
        '36', ['54', '18', '24'],
        'Наибольшее 54 − наименьшее 18 = разница 36.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Количество человек', 60, 15) });
    },
    function () { // T12 判斷折線圖的適用用途
      return H.mkQ(1, 'Для каких статистических данных лучше всего подходит линейный график?',
        'Тенденция изменения данных во времени',
        ['Доля каждой части от целого в процентах', 'Сравнение любимых фруктов в разных классах', 'Сравнение количества мальчиков и девочек во всей школе'],
        'Главное преимущество линейного графика — наглядное отображение роста, падения и скорости изменения (наклона) во времени.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 結合百分率計算（某月比上月增加了百分之幾！）
      var labs = ['Январь', 'Февраль', 'Март', 'Апрель'];
      var vals = [40, 50, 45, 60];
      return H.mkQ(2, 'На сколько процентов продажи в феврале увеличились по сравнению с январём по линейному графику ниже?',
        '25%', ['10%', '20%', '125%'],
        'Процент прироста = (50 − 40) ÷ 40 × 100% = 25% (не перепутайте разницу в 10 шт. с 10% и не берите 50 в качестве делителя!).',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Продажи (шт.)', 60, 15), trap: 'Линейный график + процент прироста (деление на исходное значение)' });
    },
    function () { // T14 縱軸單位是「（千人）」忘記乘 1000！（香港考卷最陰險陷阱！）
      var labs = ['Март', 'Апрель', 'Май', 'Июнь'];
      var vals = [12, 18, 25, 20];
      return H.mkQ(2, 'Рассмотрите линейный график посещаемости выставки ниже (обратите внимание на единицу вертикальной оси: «тыс. чел.»). Сколько человек посетило выставку в мае?',
        '25000 чел.', ['25 чел.', '2500 чел.', '250 чел.'],
        'На вертикальной оси указано «(тыс. чел.)», поэтому значение 25 означает 25 × 1000 = 25000 чел.! Не забудьте про единицы измерения в скобках.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Посетители (тыс. чел.)', 30, 10), trap: 'Ловушка с единицей измерения оси «(тыс. чел.)»' });
    },
    function () { // T15 問「由 3 月至 6 月淨上升」vs「最高點」混淆
      var labs = ['Март', 'Апрель', 'Май', 'Июнь'];
      var vals = [20, 45, 50, 35];
      return H.mkQ(2, 'По линейному графику ниже определите, на сколько штук увеличились продажи в июне по сравнению с мартом?',
        '15 шт.', ['30 шт.', '35 шт.', '50 шт.'],
        'По условию нужно сравнить только июнь (35) и март (20): 35 − 20 = 15 шт. (максимум 50 в мае — лишнее отвлекающее значение).',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Продажи (шт.)', 60, 15), trap: 'Сравнение нужных месяцев без учёта промежуточного максимума' });
    },
    function () { // T16 估計折線圖「某兩個數值之間首次超過 X 的時間」
      var labs = ['10:00', '11:00', '12:00', '13:00'];
      var vals = [20, 30, 50, 40];
      return H.mkQ(2, 'По линейному графику ниже температура воды равномерно повышалась с 30°C в 11 ч до 50°C в 12 ч. Примерно в какое время она достигла 40°C?',
        '11 ч 30 мин', ['11 ч 15 мин', '11 ч 45 мин', '12 ч 30 мин'],
        '40°C находится ровно посередине между 30°C и 50°C, что соответствует середине между 11 ч и 12 ч = 11 ч 30 мин.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Температура (°C)', 60, 15), trap: 'Нахождение времени на горизонтальной оси по промежуточному значению на вертикальной' });
    },
    function () { // T17 橫軸不是連續時間卻畫折線圖（辨錯題！）
      return H.mkQ(2, H.pick(H.NAMES) + ' Ученик построил линейный график продаж четырёх видов фруктов: «яблоки, апельсины, бананы, арбузы». Учитель сказал, что так делать неправильно. Почему?',
        'Разные фрукты — это отдельные категории, а не непрерывное изменение во времени; нужно использовать столбчатую диаграмму',
        ['Продажи фруктов нельзя выразить числами', 'На линейном графике можно показать только 3 категории', 'Для показа продаж обязательно нужна круговая диаграмма'],
        'Линейный график подходит только для последовательных данных во времени (годы, месяцы, часы), а для сравнения отдельных категорий используют столбчатую диаграмму.',
        { mode: 'mc', trap: 'Нельзя использовать линейный график для категориальных данных' });
    },
    function () { // T18 折線圖求「佔五個月總銷量的百分之幾」
      var labs = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май'];
      var vals = [15, 25, 20, 10, 30]; // sum 100
      return H.mkQ(2, 'Сколько процентов от общих продаж за эти пять месяцев составляют продажи в феврале по линейному графику ниже?',
        '25%', ['20%', '30%', '15%'],
        'Общие продажи за 5 месяцев = 15 + 25 + 20 + 10 + 30 = 100 шт.; доля февраля: 25 ÷ 100 × 100% = 25%.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Продажи (шт.)', 40, 10), trap: 'Линейный график + нахождение процента от общей суммы' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 折線圖＋預測下一月（依穩定升幅推算）
      var labs = ['Январь', 'Февраль', 'Март', 'Апрель'];
      var vals = [16, 24, 32, 40];
      return H.mkQ(3, 'На линейном графике ниже показаны продажи экосумок в магазине за первые 4 месяца. Если продажи продолжат расти с тем же ежемесячным приростом, сколько сумок будет продано в июне?',
        '56 шт.', ['48 шт.', '50 шт.', '64 шт.'],
        'Каждый месяц продажи стабильно растут на 8 шт.! Осторожно: в вопросе спрашивается про июнь (а не май, где 48 шт.): май 48 шт. → июнь 48 + 8 = 56 шт.!',
        { mode: 'word', svg: H.SVG.lineGraph(labs, vals, 'Продажи (шт.)', 48, 12), trap: 'Прогноз через месяц (вопрос про июнь, а не май)' });
    },
    function () { // T20 折線圖＋已知全年/六個月平均反推缺漏月份
      var labs = ['Январь', 'Февраль', 'Март', 'Апрель'];
      var vals = [30, 40, 35, 45]; // 4月總150；若5個月平均38 -> 總190 -> 5月 = 40
      return H.mkQ(3, 'На линейном графике ниже показаны сбережения с января по апрель (в руб.). Если средние сбережения за все пять месяцев (с января по май) равны 38 руб., сколько нужно отложить в мае?',
        '40 руб.', ['38 руб.', '45 руб.', '35 руб.'],
        'Общие сбережения за 5 месяцев = 38 × 5 = 190 руб.; за первые 4 месяца: 30 + 40 + 35 + 45 = 150 руб.; май = 190 − 150 = 40 руб.',
        { mode: 'word', svg: H.SVG.lineGraph(labs, vals, 'Сбережения (руб.)', 50, 10), trap: 'Линейный график и обратная задача на среднее арифметическое' });
    }
  ];

  // =========================================================================
  // 17. MATH-P6-17-PIECHART：圓形圖（20 種題型，附精確動態 SVG 圓形圖！）
  // =========================================================================
  B.P6['MATH-P6-17-PIECHART'] = [
    function () { // T01 圓形圖求缺少的百分率（100% − 其餘，附圖）
      var a = 35, b = 25, c = 15, x = 100 - a - b - c; // 25%
      return H.mkQ(1, 'На круговой диаграмме ниже показано распределение любимых видов спорта шестиклассников. Сколько процентов всех учеников 6-х классов любят бадминтон?',
        x + '%', ['20%', '30%', '75%'],
        'Вся круговая диаграмма — 100%: бадминтон = 100% − 35% − 25% − 15% = 25%.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'футбольный мяч', val: a, txt: a + '%' }, { name: 'Баскетбольный мяч', val: b, txt: b + '%' }, { name: 'Плавание', val: c, txt: c + '%' }, { name: 'Бадминтон', val: x, txt: '?%' }]) });
    },
    function () { // T02 已知總人數求某扇形人數（附圖）
      var tot = H.pick([200, 300, 400]);
      var p1 = 40, p2 = 25, p3 = 20, p4 = 15;
      var ans = (tot * p2) / 100;
      return H.mkQ(1, 'На круговой диаграмме ниже показано, как ' + tot + ' учеников добираются в школу. Сколько человек ездят на автобусе?',
        ans + ' чел.', [(tot * p1 / 100) + ' чел.', p2 + ' чел.', (ans + 20) + ' чел.'],
        'На автобус приходится 25%: ' + tot + ' × 25% = ' + ans + ' чел.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'Пешком', val: p1, txt: '40%' }, { name: 'Автобус', val: p2, txt: '25%' }, { name: 'Метро', val: p3, txt: '20%' }, { name: 'Школьный автобус', val: p4, txt: '15%' }]) });
    },
    function () { // T03 百分率化圓心角度數（360° × pct%）
      var pct = H.pick([10, 15, 20, 25, 30, 35, 40]);
      var deg = Math.round(360 * pct / 100);
      return H.mkQ(1, 'На круговой диаграмме сектор составляет ' + pct + '% от целого. Сколько градусов составляет его центральный угол?',
        deg + '°', [(180 * pct / 100) + '°', pct + '°', (360 - deg) + '°'],
        'Центральный угол = 360° × ' + pct + '% = ' + deg + '°。', { mode: 'fill' });
    },
    function () { // T04 圓心角度數化百分率（deg ÷ 360° × 100%）
      var pair = H.pick([[36, 10], [54, 15], [72, 20], [90, 25], [108, 30], [144, 40], [180, 50]]);
      return H.mkQ(1, 'На круговой диаграмме центральный угол сектора некоторой категории равен ' + pair[0] + ' °. Сколько процентов от целого составляет эта категория?',
        pair[1] + '%', [pair[0] + '%', (100 - pair[1]) + '%', (pair[1] * 2) + '%'],
        pair[0] + '° ÷ 360° × 100% = ' + pair[1] + '%。', { mode: 'fill' });
    },
    function () { // T05 圓心角形式圓形圖求未知角（360° − 其餘，附圖）
      var a = 120, b = 90, c = 60, x = 360 - a - b - c; // 90°
      return H.mkQ(1, 'На круговой диаграмме ниже с помощью центральных углов показано распределение книг в библиотеке. Сколько градусов составляет центральный угол сектора «Комиксы»?',
        x + '°', ['60°', '120°', '100°'],
        'Сумма центральных углов равна 360°: 360° − 120° − 90° − 60° = 90°.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'Рассказы', val: a, txt: '120°' }, { name: 'Наука', val: b, txt: '90°' }, { name: 'История', val: c, txt: '60°' }, { name: 'Комиксы', val: x, txt: '?°' }]) });
    },
    function () { // T06 已知某扇形為直角（90° = 25% = 1/4）求數量
      var tot = H.pick([80, 120, 160, 240, 320]);
      var ans = tot / 4;
      return H.mkQ(1, 'На круговой диаграмме, показывающей внеклассные кружки ' + tot + ' учеников, центральный угол сектора «Рисование» является прямым (90°). Сколько учеников посещают кружок рисования?',
        ans + ' чел.', [(tot / 2) + ' чел.', '90 чел.', (ans + 10) + ' чел.'],
        '90° ÷ 360° = 1/4 (25%), поэтому ' + tot + ' × 1/4 = ' + ans + ' чел.', { mode: 'fill' });
    },
    function () { // T07 兩項目相差人數（附圖）
      var tot = H.pick([200, 400]);
      var diff = (tot * (45 - 20)) / 100;
      return H.mkQ(1, 'На круговой диаграмме ниже показан выбор напитков ' + tot + ' покупателей. На сколько больше человек выбрали «Чай с молоком», чем «Кофе»?',
        diff + ' чел.', ['25 чел.', (tot * 0.45) + ' чел.', (tot * 0.65) + ' чел.'],
        'Разница составляет 45% − 20% = 25%, разница в количестве = ' + tot + ' × 25% = ' + diff + ' чел.',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'Чай с молоком', val: 45, txt: '45%' }, { name: 'Чай с лимоном', val: 25, txt: '25%' }, { name: 'Кофе', val: 20, txt: '20%' }, { name: 'Другое', val: 10, txt: '10%' }]) });
    },
    function () { // T08 分數型圓形圖（1/2, 1/4, 1/8...，約至最簡）
      return H.mkQ(1, 'Круговая диаграмма разделена на три части: А составляет 1/2, Б — 1/3, В — оставшуюся часть. Какую часть всей диаграммы составляет В? (Сократите дробь до несократимой.)',
        '1/6', ['1/5', '2/5', '1/4'],
        '1 − 1/2 − 1/3 = 6/6 − 3/6 − 2/6 = 1/6。', { mode: 'fill' });
    },
    function () { // T09 已知圓心角與總數求該項數量（例如 72° / 360° = 1/5）
      var deg = H.pick([72, 108, 144]);
      var tot = H.pick([100, 150, 200]);
      var ans = (tot * deg) / 360;
      return H.mkQ(1, 'На круговой диаграмме по итогам ' + tot + ' анкет центральный угол варианта «Очень доволен» равен ' + deg + ' °. Сколько анкет с ответом «Очень доволен»?',
        ans + ' анкет', [deg + ' анкет', (tot - ans) + ' анкет', (ans * 2) + ' анкет'],
        tot + ' × (' + deg + '° ÷ 360°) = ' + ans + ' анкет.', { mode: 'fill' });
    },
    function () { // T10 已知各類別真實數量求某類圓心角（繪製圓形圖前置步驟）
      var a = 15, b = 25, c = 20; // tot = 60 -> a: 90°, b: 150°, c: 120°
      return H.mkQ(1, 'Для построения круговой диаграммы о 60 горшках цветов даны: 15 роз, 25 тюльпанов, 20 хризантем. Сколько градусов должен составлять центральный угол сектора «Тюльпаны»?',
        '150°', ['90°', '120°', '25°'],
        '(25 ÷ 60) × 360° = 150°。', { mode: 'fill' });
    },
    function () { // T11 兩項合共佔幾分之幾
      return H.mkQ(1, 'На круговой диаграмме рассказы составляют 35%, а комиксы — 25%. Какую часть всех книг составляют эти два вида вместе? (Сократите дробь до несократимой.)',
        '3/5', ['60/100', '2/5', '3/4'],
        '35% + 25% = 60% = 60/100 = 3/5。', { mode: 'fill' });
    },
    function () { // T12 圓形圖最適用用途
      return H.mkQ(1, 'Что главным образом показывает круговая диаграмма?',
        'Долю каждой части от целого (в процентах или дробях)',
        ['Тенденцию изменения температуры по дням', 'Точные значения роста каждого человека', 'Сравнение общего числа учеников двух разных школ'],
        'На круговой диаграмме весь круг обозначает целое (100%), что позволяет сразу увидеть долю каждого элемента.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 已知某扇形實際人數，反推全級【總人數】！（附圖）
      var p = 25, part = H.pick([45, 60, 75]);
      var tot = (part * 100) / p;
      return H.mkQ(2, 'Судя по круговой диаграмме ниже, известно, что на метро в школу ездят ' + part + ' чел. Сколько всего учеников в параллели?',
        tot + ' чел.', [(part * 3) + ' чел.', H.fmt(part * 0.25) + ' чел.', (tot + part) + ' чел.'],
        'Найдём общее число: метро составляет 25%, что соответствует ' + part + ' чел., общее число = ' + part + ' ÷ 25% = ' + tot + ' чел.!',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'Пешком', val: 40, txt: '40%' }, { name: 'Метро', val: 25, txt: '25%' }, { name: 'Автобус', val: 20, txt: '20%' }, { name: 'Школьный автобус', val: 15, txt: '15%' }]), trap: 'Нахождение целого по одному сектору' });
    },
    function () { // T14 已知「A 比 B 多 X 人」，反推總人數！（名校必考！）
      var diff = H.pick([20, 30, 40]); // 45% - 25% = 20% -> tot = diff / 0.2
      var tot = diff * 5;
      return H.mkQ(2, 'На круговой диаграмме ниже учеников, выбравших «Сказки» (45%), больше, чем выбравших «Научно-популярные книги» (25%), на ' + diff + ' чел. Сколько всего учеников было опрошено?',
        tot + ' чел.', [(diff * 4) + ' чел.', (diff * 2) + ' чел.', (tot / 2) + ' чел.'],
        'Разность процентов = 45% − 25% = 20%, что соответствует ' + diff + ' чел.; общее число = ' + diff + ' ÷ 20% = ' + tot + ' чел.!',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'Книга сказок', val: 45, txt: '45%' }, { name: 'Научно-популярные книги', val: 25, txt: '25%' }, { name: 'Комиксы', val: 20, txt: '20%' }, { name: 'Другое', val: 10, txt: '10%' }]), trap: 'Нахождение целого по разности двух секторов' });
    },
    function () { // T15 陷阱：兩個不同總數的圓形圖「不可直接用百分率比真實人數」！
      return H.mkQ(2, 'Круговая диаграмма школы А показывает, что девочки составляют 60%, а круговая диаграмма школы Б — что девочки составляют 50%. ' + H.pick(H.NAMES) + ' утверждает: «В школе А девочек обязательно больше, чем в школе Б». Верно ли её утверждение?',
        'Неверно, так как неизвестно общее число учеников в школах А и Б',
        ['Верно, так как 60% больше 50%', 'Верно, так как площади круговых диаграмм одинаковы', 'Неверно, в школе Б девочек обязательно больше'],
        'Коварная ловушка! Если в школе А всего 100 учеников (60 девочек), а в школе Б — 500 учеников (250 девочек), то в школе Б девочек окажется больше! Не зная общего числа, нельзя сравнивать реальное количество.',
        { mode: 'mc', trap: 'Без общего числа нельзя сравнивать количества по процентам' });
    },
    function () { // T16 半圓（50% = 180°）內含兩項，隱藏條件 50%！
      var p = H.pick([18, 22, 28, 32]), other = 50 - p;
      return H.mkQ(2, 'Круговая диаграмма разделена диаметром на верхний и нижний полукруги. Весь верхний полукруг занимает «Еда» (50%), а нижний разделён на «Транспорт (' + p + '%)» и «Сбережения». Какой процент от всего круга составляют «Сбережения»?',
        other + '%', [(100 - p) + '%', (p + 50) + '%', (other + 10) + '%'],
        'Диаметр делит круг пополам, значит нижний полукруг составляет 50%, поэтому «Сбережения» = 50% − ' + p + '% = ' + other + '%。',
        { mode: 'fill', trap: 'Диаметр скрывает условие в 50%' });
    },
    function () { // T17 混用「分數＋百分率＋圓心角」三種標示求最後一塊！
      // 1/4 (25%) + 35% + 72° (20%) = 80% -> 餘下 20%
      return H.mkQ(2, 'Круговая диаграмма состоит из четырёх частей: А составляет 1/4, Б — 35%, центральный угол В равен 72°, а Г — оставшуюся часть. Какой процент от целого составляет Г?',
        '20%', ['25%', '18%', '30%'],
        'Переведём всё в проценты: А: 1/4 = 25%, В: 72°÷360° = 20%; Г = 100% − 25% − 35% − 20% = 20%!',
        { mode: 'mc', trap: 'Перевод дробей, процентов и центральных углов' });
    },
    function () { // T18 已知某項人數求「另一項」人數（不問總數直接跨項求！）
      var pA = 20, pB = 35, cntA = H.pick([24, 36, 48]);
      var cntB = (cntA / pA) * pB;
      return H.mkQ(2, 'На круговой диаграмме «Плавание» составляет 20%, а «Игры с мячом» — 35%. Известно, что «Плавание» выбрали ' + cntA + ' чел. Сколько человек выбрали «Игры с мячом»?',
        cntB + ' чел.', [(cntA * 5) + ' чел.', (cntA + 15) + ' чел.', (cntB + 10) + ' чел.'],
        'Сначала найдём общее число: ' + cntA + ' ÷ 20% = ' + (cntA * 5) + ' чел.; затем найдём «Игры с мячом»: ' + (cntA * 5) + ' × 35% = ' + cntB + ' чел.',
        { mode: 'word', trap: 'Нахождение числа в секторе B по сектору A' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓形圖「支出分配」＋ 已知月薪求儲蓄金額及圓心角
      var salary = H.pick([20000, 24000, 30000]);
      var rent = 40, food = 30, misc = 15, save = 15;
      var saveAmt = (salary * save) / 100;
      return H.mkQ(3, 'Месячная зарплата папы составляет ' + salary + ' долл. На круговой диаграмме расходов: аренда — 40%, питание — 30%, прочие расходы — 15%, а всё остальное идёт в сбережения. Сколько долларов папа откладывает каждый месяц? Сколько градусов составляет центральный угол сектора сбережений?',
        saveAmt + ' долл., 54°', [(saveAmt * 2) + ' долл., 108°', saveAmt + ' долл., 15°', (salary * 0.25) + ' долл., 90°'],
        'Сбережения составляют 100% − 40% − 30% − 15% = 15%; сумма сбережений = ' + salary + ' × 15% = ' + saveAmt + ' долл.; центральный угол = 360° × 15% = 54°.',
        { mode: 'word', trap: 'Двойной вопрос: сумма и центральный угол' });
    },
    function () { // T20 兩校圓形圖各自給總人數，比較真實人數差距！
      var aTot = 400, aPct = 35; // 140
      var bTot = 500, bPct = 30; // 150 -> 乙校反多 10 人！
      return H.mkQ(3, 'В школе А всего 400 учеников, и круговая диаграмма показывает, что ученики в очках составляют 35%; в школе Б всего 500 учеников, и ученики в очках составляют 30%. В какой школе учеников в очках больше и на сколько человек?',
        'В школе Б больше, на 10 чел.', ['В школе А больше, на 5 чел.', 'В школе А больше, на 20 чел.', 'В обеих школах поровну'],
        'Школа А: 400 × 35% = 140 чел.; школа Б: 500 × 30% = 150 чел.; хотя в школе Б процент ниже, общее число учеников больше, поэтому на самом деле там на 10 чел. больше!',
        { mode: 'word', trap: 'Сравнение реальных чисел на двух диаграммах' });
    }
  ];

  // =========================================================================
  // 18. MATH-P6-18-STATMIS：統計圖的選用與誤導性統計圖辨析（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-18-STATMIS'] = [
    function () { // T01 縱軸不從 0 開始造成的視覺誇大（附誤導性動態 SVG 圖！）
      return H.mkQ(1, 'Посмотри на столбчатую диаграмму продаж ниже: столбик марки А кажется намного выше, чем у марки Б. В чём эта диаграмма вводит в заблуждение?',
        'Вертикальная ось начинается не с 0 (а с 90), что преувеличивает разницу между ними',
        ['Не подписаны числовые значения', 'Слишком яркие цвета столбиков', 'Слишком мало категорий на горизонтальной оси'],
        'Вертикальная ось начинается с 90, из-за чего 98 и 92 (разница всего 6) зрительно кажутся отличающимися в 4 раза!',
        { mode: 'mc', svg: H.SVG.misleadingBar(['Марка А', 'Марка Б', 'Марка В'], [98, 92, 95], 90, 100, 'Удовлетворённость') });
    },
    function () { // T02 選用統計圖：比較 5 個班級籌款總額 → 棒形圖
      return H.mkQ(1, 'Школа хочет сравнить общую сумму благотворительных сборов пяти классов с 6А по 6Е. Какая диаграмма подойдёт лучше всего?',
        'Столбчатая диаграмма', ['Линейный график', 'Круговая диаграмма', 'Пиктограмма (не показывает точные суммы)'],
        'Столбчатая диаграмма лучше всего подходит для наглядного сравнения точных значений разных независимых категорий.', { mode: 'mc' });
    },
    function () { // T03 選用統計圖：顯示香港 1 至 12 月平均氣溫變化 → 折線圖
      return H.mkQ(1, 'Обсерватория хочет показать изменение средней температуры в Гонконге с января по декабрь за весь год. Какая диаграмма подойдёт лучше всего?',
        'Линейный график', ['Круговая диаграмма', 'Составная столбчатая диаграмма', 'Пиктограмма'],
        'Для показа тенденции роста или падения со временем лучше всего выбрать линейный график.', { mode: 'mc' });
    },
    function () { // T04 選用統計圖：展示家庭每月開支各項目所佔百分比 → 圓形圖
      return H.mkQ(1, 'Папа хочет сразу увидеть, какой процент от общего месячного дохода составляют аренда, питание, транспорт и сбережения. Какая диаграмма подойдёт лучше всего?',
        'Круговая диаграмма', ['Линейный график', 'Пиктограмма', 'Гистограмма'],
        'Круговая диаграмма предназначена для показа долей каждой части от целого (100%).', { mode: 'mc' });
    },
    function () { // T05 選用統計圖：同時比較五個年級「男生與女生」的人數 → 複合棒形圖
      return H.mkQ(1, 'Учебная часть хочет на одной диаграмме сравнить число «мальчиков» и «девочек» с 1-го по 6-й класс, посещающих кружки. Что подойдёт лучше всего?',
        'Составная столбчатая диаграмма', ['Обычный линейный график', 'Круговая диаграмма', 'Обычная пиктограмма'],
        'Составная столбчатая диаграмма позволяет показать данные о мальчиках и девочках рядом для каждого класса, что удобно для сравнения.', { mode: 'mc' });
    },
    function () { // T06 讀出誤導圖中的「真實差距」（不被視覺欺騙，附圖）
      var v1 = H.pick([108, 110]), v2 = H.pick([102, 104]);
      return H.mkQ(1, 'Посмотри на столбчатую диаграмму ниже, где вертикальная ось начинается со 100. На сколько штук на самом деле отличаются продажи магазина А и магазина Б?',
        (v1 - v2) + ' шт.:', [v1 + ' шт.:', ((v1 - v2) * 3) + ' шт.:', '100 шт.'],
        'Не обманывайся разницей высоты столбиков! Прочитай реальные значения: ' + v1 + ' − ' + v2 + ' = ' + (v1 - v2) + ' шт.',
        { mode: 'fill', svg: H.SVG.misleadingBar(['Филиал А', 'Филиал Б', 'Магазин В'], [v1, v2, v2 + 2], 100, 112, 'Продажи (шт.)') });
    },
    function () { // T07 象形圖圖案大小不一造成的誤導
      return H.mkQ(1, 'На рекламной пиктограмме значок машины для «Наших продаж» нарисован вдвое больше, чем для «Конкурента», но рядом написано лишь: «Каждая машина обозначает 100 машин». В чём ошибка такого изображения?',
        'Размер значков разный, что зрительно по площади преувеличивает продажи компании',
        ['100 машин на один значок — это слишком много', 'Нужно расположить их горизонтально', 'Значок машины слишком сложный'],
        'Все значки на пиктограмме должны быть одинакового размера, иначе читатель может подумать, что большой значок означает большее количество.', { mode: 'mc' });
    },
    function () { // T08 3D 立體圓形圖的透視誤導
      return H.mkQ(1, 'В рекламе круговую диаграмму наклонили и сделали объёмной (3D), а сектор своего товара поместили на передний план. Какое зрительное искажение это создаёт?',
        'Передний сектор зрительно увеличивается и кажется больше своей реальной доли',
        ['Сумма процентов становится больше 100%', 'Становится невозможно измерить центральный угол', 'Никакого искажения нет'],
        'Объёмная перспектива делает ближний к зрителю сектор толще и крупнее по площади, чем часто пользуются в рекламе для преувеличения доли рынка.', { mode: 'mc' });
    },
    function () { // T09 橫軸時間間距不均勻（例如：2015, 2020, 2021, 2022 等距排列）
      return H.mkQ(1, 'На горизонтальной оси линейного графика на равном расстоянии отмечены «2015, 2020, 2021, 2022». В чём ошибка такой разметки?',
        'Неравномерные промежутки времени на горизонтальной оси (сначала 5 лет, затем по 1 году) искажают наклон линии',
        ['Слишком мало лет для построения линейного графика', 'Нужно расположить годы в обратном порядке, начиная с 2022', 'Всё абсолютно верно, ошибок нет'],
        'Деления на горизонтальной оси линейного графика должны идти с равным шагом времени, иначе наклон не показывает реальную скорость роста.', { mode: 'mc' });
    },
    function () { // T10 缺少圖例／標題／單位的統計圖缺陷
      return H.mkQ(1, 'На составной столбчатой диаграмме есть синие и красные столбики, но нет ни «легенды», ни единиц измерения на вертикальной оси. С какой проблемой столкнётся читатель?',
        'Невозможно понять, что означают синие и красные столбики и в каких единицах даны значения',
        ['Невозможно определить, какой столбик выше', 'Ширина столбиков точно указана неверно', 'Невозможно пользоваться калькулятором'],
        'Полная диаграмма должна содержать заголовок, подписи осей (с единицами измерения) и легенду (для составных диаграмм).', { mode: 'mc' });
    },
    function () { // T11 數據非常大（例如萬人級）應設「一格代表大數」棒形圖
      return H.mkQ(1, 'Чтобы показать годовую посещаемость пяти главных парков развлечений Гонконга (от 120 тыс. до 480 тыс. чел.), что подойдёт лучше всего?',
        'Столбчатая диаграмма, где 1 деление равно 50 тыс. или 100 тыс.', ['Пиктограмма, где 1 значок равен 1 человеку', 'Столбчатая диаграмма, где 1 деление равно 10 чел.', 'Круговая диаграмма без делений'],
        'При больших числах нужно использовать столбчатую диаграмму с подходящим масштабом (например, 1 деление = 50 тыс. чел.).', { mode: 'mc' });
    },
    function () { // T12 縱軸刻度不均（0, 10, 20, 50, 100）
      return H.mkQ(1, 'На вертикальной оси столбчатой диаграммы снизу вверх на равном расстоянии написаны числа «0, 10, 20, 50, 100». В чём ошибка этой диаграммы?',
        'Каждое деление вертикальной оси обозначает разное значение (шкала неравномерная)',
        ['Вертикальная ось не должна начинаться с 0', 'Максимальное значение не должно превышать 50', 'На горизонтальной оси не написано 0'],
        'Каждое равное деление вертикальной оси должно соответствовать одному и тому же числу (например, 20), иначе соотношение длин столбиков искажается.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 計算「視覺倍數」vs「真實倍數」拆穿誇大廣告！（附圖）
      return H.mkQ(2, 'Посмотри на столбчатую диаграмму ниже, где вертикальная ось начинается с 80: столбик марки А (96 баллов) по высоте в 4 раза выше столбика марки Б (84 балла), но на сколько процентов на самом деле марка А выше марки Б? (Округли до целых)',
        'Около 14% (на самом деле выше всего на 12 баллов)', ['300% (в 4 раза)', '400%', '12%'],
        'Зрительная ловушка! Высота столбиков 16 и 4 деления (кажется, что в 4 раза), но реальные значения 96 и 84: выше на (96 − 84) ÷ 84 × 100% ≈ 14.3%!',
        { mode: 'mc', svg: H.SVG.misleadingBar(['Марка А', 'Марка Б', 'Марка В'], [96, 84, 88], 80, 100, 'Оценка'), trap: 'Обрыв вертикальной оси: видимая кратность и реальный рост' });
    },
    function () { // T14 寬度變 2 倍、高度也變 2 倍的平面圖示 → 面積變 4 倍！（誇大陷阱）
      return H.mkQ(2, 'Прибыль компании в этом году в 2 раза больше прошлогодней. На плакате нарисовали квадратный мешок с деньгами, сторона которого в 2 раза больше прошлогоднего. Во сколько раз эта картинка преувеличила рост по площади?',
        'В 4 раза', ['В 2 раза', 'В 3 раза', 'В 8 раз'],
        'Если увеличить сторону в 2 раза, площадь увеличится в 2 × 2 = 4 раза! Увеличение размера значка вместо добавления новых значков сильно преувеличивает рост.',
        { mode: 'mc', trap: 'Удвоение длины и ширины увеличивает площадь в 4 раза' });
    },
    function () { // T15 兩幅折線圖「縱軸比例尺不同」並列比較（高頻名校陷阱！）
      return H.mkQ(2, 'В газете рядом напечатаны линейные графики продаж магазинов А и Б: на графике А каждое деление вертикальной оси равно 10 шт., а на графике Б — 100 шт. Наклон линий на обоих графиках выглядит одинаковым. Какой магазин растёт быстрее?',
        'Магазин Б растёт намного быстрее (цена деления в 10 раз больше, чем у магазина А)',
        ['Скорость роста обоих магазинов абсолютно одинакова', 'Магазин А растёт быстрее', 'Невозможно сравнить'],
        'Сравнивая два графика, сначала проверь шкалы вертикальных осей! При одинаковом наклоне реальный рост магазина Б (100 шт. за деление) в 10 раз больше, чем у магазина А (10 шт. за деление)!',
        { mode: 'mc', trap: 'При разных шкалах нельзя сравнивать наклон напрямую' });
    },
    function () { // T16 樣本偏頗／人數太少造成的統計誤導
      return H.mkQ(2, 'Реклама новой газировки заявляет: «Целых 80% горожан любят именно нашу марку!», но мелким шрифтом указано, что опросили всего 5 человек (4 из них — сотрудники этой компании). В чём серьёзная проблема этого опроса?',
        'Выборка слишком мала и предвзята, она не отражает мнение всех жителей',
        ['4 ÷ 5 не равно 80%', 'Нельзя выражать результат в процентах', 'Достаточно было бы опросить 6 человек'],
        'Хотя арифметически 4/5 = 80% верно, слишком малая выборка (всего 5 чел.) и опрос своих сотрудников делают данные непредставительными — это типичное искажение статистики!',
        { mode: 'mc', trap: 'Искажение из-за малой и предвзятой выборки' });
    },
    function () { // T17 圓形圖百分率總和 ≠ 100%（複選題硬畫圓形圖！）
      return H.mkQ(2, 'Результаты опроса об интересах с возможностью «нескольких ответов»: чтение — 60%, спорт — 55%, музыка — 45% (в сумме 160%). Почему эти данные нельзя представить в виде круговой диаграммы?',
        'Из-за нескольких вариантов ответа сумма частей превышает 100%, а сумма секторов круговой диаграммы должна быть ровно 100%',
        ['Потому что категорий меньше 4', 'Потому что проценты не могут быть больше 50%', 'Потому что сначала всё нужно разделить на 2'],
        'Круговая диаграмма подходит только для данных с одним вариантом ответа, где сумма равна 100%; для нескольких ответов лучше использовать столбчатую диаграмму!',
        { mode: 'mc', trap: 'При множественном выборе сумма больше 100% — круговая диаграмма не подходит' });
    },
    function () { // T18 省略「波浪斷軸符號」與正確修正方法
      return H.mkQ(2, 'Чтобы исправить вводящую в заблуждение столбчатую диаграмму, где вертикальная ось начинается с 50, и сделать её объективной, что проще всего изменить?',
        'Сделать так, чтобы вертикальная ось начиналась с 0 и имела равномерную шкалу',
        ['Закрасить все столбики одним цветом', 'Поменять местами горизонтальную и вертикальную оси', 'Удалить столбик с наименьшим значением'],
        'Столбчатая диаграмма должна точно отражать пропорции значений длиной столбцов: вертикальная ось обязана начинаться с 0, а цена деления должна быть равномерной.',
        { mode: 'mc', trap: 'Способ исправления вводящей в заблуждение диаграммы с обрезанной вертикальной осью' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 實戰綜合：看誤導圖反駁廣告聲稱（附圖）
      return H.mkQ(3, 'Некоторый учебный центр напечатал столбчатую диаграмму ниже с рекламой: «После использования этого пособия успеваемость взлетела втрое!». По реальным данным на диаграмме (было 82 балла, стало 88 баллов) укажите причину искажения в рекламе и вычислите, на сколько баллов на самом деле вырос результат?',
        'Вертикальная ось начинается с 80, что визуально преувеличивает высоту; на самом деле прирост составил всего 6 баллов (около 7.3%)',
        ['Шкала вертикальной оси абсолютно верна, результат действительно вырос в 3 раза', 'На самом деле результат вырос на 24 балла', 'Ошибка во временных интервалах на горизонтальной оси, на самом деле результат снизился на 6 баллов'],
        'Высота столбца выросла с 2 до 8 делений, что кажется ростом в 4 раза, но это лишь визуальная уловка из-за начала оси с 80; реальный прирост равен 88 − 82 = 6 баллов (6 ÷ 82 ≈ 7.3%).',
        { mode: 'word', svg: H.SVG.misleadingBar(['До использования', 'После использования', 'Цель'], [82, 88, 90], 80, 92, 'Средний балл'), trap: 'Разоблачение рекламного преувеличения реальными данными' });
    },
    function () { // T20 同時比較三種情境為每項配對最適合統計圖（全對才給分）
      return H.mkQ(3, 'Подберите по порядку наиболее подходящий вид диаграммы для каждого из трёх исследований (баллы начисляются только за все верные ответы): (А) динамика числа выпускников нашей школы по годам за последние 10 лет; (Б) процентное распределение выпускников 6-го класса этого года по районам поступления в среднюю школу; (В) количество книг, взятых в библиотеке мальчиками и девочками в четырёх 6-х классах.',
        '(А) линейный график, (Б) круговая диаграмма, (В) составная столбчатая диаграмма',
        ['(А) столбчатая диаграмма, (Б) линейный график, (В) круговая диаграмма', '(А) круговая диаграмма, (Б) столбчатая диаграмма, (В) линейный график', '(А) линейный график, (Б) составная столбчатая диаграмма, (В) круговая диаграмма'],
        'Динамика во времени → линейный график; доли в процентах от целого → круговая диаграмма; сравнение мальчиков и девочек по группам → составная столбчатая диаграмма.',
        { mode: 'mc', trap: 'Комплексное сопоставление трёх видов диаграмм (только при всех верных ответах)' });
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
  B["P6"] = B["P6"] || {};
  var ADDON = {"MATH-P6-01-DECDIV":[[1,"3.63 ÷ 1.1 = ?","3.3",[],"Умножьте делимое и делитель на 10, чтобы получить 36.3 ÷ 11 = 3.3. | Критерий оценивания: полный балл за правильный ответ.","fill","Перенос запятой в делимом и делителе, чтобы сделать делитель целым числом",null],[1,"0.07 ÷ 0.1 ÷ 0.1 = ?","7",[],"Деление на 0.1 равносильно умножению на 10; 0.07 × 10 × 10 = 7. | Критерий оценивания: часто путают с умножением на 0.1 и получают 0.0007 (0 баллов).","fill","Деление на 0.1 равно умножению на 10",null],[1,"7.2 ÷ 0.09 × 2 = ?","160",[],"7.2 ÷ 0.09 = 720 ÷ 9 = 80; 80 × 2 = 160. | Критерий оценивания: полный балл за правильный ответ.","fill","Деление на число с двумя знаками после запятой (добавление нуля) с последующим умножением",null],[1,"57 ÷ 0.13 × 5 × 0.13 = ?","285",[],"Сначала сократите ÷ 0.13 и × 0.13: 57 × 5 = 285. | Критерий оценивания: прямое деление 57 ÷ 0.13 даёт бесконечную десятичную дробь; используйте сокращение для удобного вычисления!","fill","Перестановка умножения и деления со знаками для сокращения 0.13",null],[1,"(2.37 + 2.73) × 7.77 = ? (Округлите ответ до 2 знаков после запятой)","39.63",[],"2.37 + 2.73 = 5.1; 5.1 × 7.77 = 39.627 ≈ 39.63. | Критерий оценивания: необходимо округлить до 2 знаков после запятой.","fill","Сложение в скобках, умножение и округление до 2 знаков после запятой",null],[1,"Какое из следующих выражений лучше всего подходит для приближённой оценки значения '15.97 ÷ 4.28'?","16 ÷ 4",["16 ÷ 5","15 ÷ 5","17 ÷ 4"],"15.97 близко к 16, 4.28 близко к 4, а 16 делится на 4 без остатка, поэтому 16 ÷ 4 — наилучшая оценка. | Критерий оценивания: полный балл за выбор 16 ÷ 4.","mc","Приближённая оценка деления десятичных дробей",null],[1,"Значение какого из следующих выражений равно 0.78?","78 ÷ 100",["78 ÷ 0.1","78 ÷ 0.01","78 ÷ 10"],"78 ÷ 100 = 0.78; деление на 0.1 или 0.01 увеличивает число до 780 или 7800. | Критерий оценивания: полный балл за выбор 78 ÷ 100.","mc","Деление на 100 сдвигает запятую на 2 знака влево",null],[1,"Чайная лавка продаёт 1.8 kg чайных листьев за $50.4. Какова средняя цена чайных листьев за 1 kg?","$28",[],"Средняя цена за 1 kg: 50.4 ÷ 1.8 = 504 ÷ 18 = 28 (долларов)\nОтвет: средняя цена чайных листьев составляет $28 за kg. | Критерий оценивания: требуется полная запись вычисления в строчку, единица измерения и итоговый ответ.","word","Деление десятичных дробей для нахождения цены за единицу",null],[1,"Ленту длиной 4.14 m разрезают на куски по 0.23 m каждый. Можно отрезать не более ______ кусков.","18",[],"4.14 ÷ 0.23 = 414 ÷ 23 = 18 кусков. | Критерий оценивания: полный балл за правильный ответ.","fill","Деление десятичных дробей с округлением вниз (количество кусков ленты)",null],[1,"Первоначальная цена бутылки соевого молока составляет $39.8. Сейчас на распродаже каждая бутылка стоит на $7.5 дешевле. Мама платит $100 за 2 бутылки соевого молока по скидке. Сколько сдачи она должна получить?","$35.4",[],"Сдача: 100 - (39.8 - 7.5) × 2 = 100 - 32.3 × 2 = 100 - 64.6 = 35.4 (доллара)\nОтвет: она должна получить $35.4 сдачи. | Критерий оценивания: в выражении должны быть правильно расставлены скобки.","word","Скидка на 2 бутылки и вычисление сдачи",null],[2,"Стоимость проезда на автобусе для школьника до Научного музея составляет $4.7 за ученика. У учителя есть $147.7. Не более ______ учеников смогут поехать на автобусе, и останется $______.","31, 2",[],"147.7 ÷ 4.7 = 1477 ÷ 47 = 31 ... 20 (разделите остаток на 10, чтобы получить фактический остаток $2.0); на автобусе смогут поехать не более 31 ученика, и останется $2. | Критерий оценивания: очень частая ошибка — забыть разделить остаток на 10 и написать $20 в остатке (0 баллов)!","fill","Деление десятичных дробей с масштабированием остатка (максимум учеников)",null],[2,"У Сю Фан есть $155.3 сбережений. Она хочет купить комплект энциклопедий стоимостью $500. Если она будет откладывать по $8.5 каждый день начиная с завтрашнего дня, минимум сколько дней ей понадобится копить?","41 день",[],"Недостающая сумма: 500 - 155.3 = 344.7 (доллара)\nНеобходимое число дней: 344.7 ÷ 8.5 ≈ 40.55 (дней)\n40 дней недостаточно, поэтому ей нужно копить минимум 41 день.\nОтвет: ей нужно копить минимум 41 день. | Критерий оценивания: необходимо округлить вверх до 41 дня; ответ 40 дней лишает балла за ответ.","word","Деление десятичных дробей с округлением вверх (минимум дней)",null],[2,"Стеклянная банка, полная цветных бусин, весит в сумме 1.4 kg. После того как вынули половину бусин, оставшиеся бусины вместе с банкой весят 0.8 kg. Первоначально бусины в банке весили ______ kg, а пустая стеклянная банка весит ______ kg.","1.2, 0.2",[],"Вынутая половина бусин весит 1.4 - 0.8 = 0.6 kg; значит, первоначально бусины весили 0.6 × 2 = 1.2 kg; пустая стеклянная банка весит 1.4 - 1.2 = 0.2 kg. | Критерий оценивания: по 1 баллу за каждый пропуск.","fill","Обратный ход от веса после удаления половины для нахождения веса нетто и тары",null],[2,"Преобразуйте 27.536 в несократимое смешанное число: ______","27 67/125",[],"0.536 = 536/1000; разделите числитель и знаменатель на 8 (НОД), чтобы получить 67/125, поэтому ответ 27 67/125. | Критерий оценивания: баллы снимаются, если дробь не сокращена до конца.","fill","Перевод десятичной дроби с 3 знаками после запятой в несократимое смешанное число",null],[3,"Тарифы курьерской компании на пересылку следующие: $16 за первые 0.5 kg и $4.50 за каждые дополнительные 0.1 kg (любой неполный вес менее 0.1 kg считается как 0.1 kg). Мистер Чан отправляет посылку весом 0.86 kg. Он должен заплатить $______ за пересылку.","34",[],"Вес сверх первых 0.5 kg = 0.86 - 0.5 = 0.36 kg; так как любая часть менее 0.1 kg считается как 0.1 kg, 0.36 kg оплачиваются как 0.4 kg (то есть 4 единицы по 0.1 kg): 16 + 4.5 × 4 = 16 + 18 = $34! | Критерий оценивания: без округления вверх при расчёте 3.6 единиц получается $32.2 (0 баллов)! Частая практическая задача на экзаменах.","fill","Ступенчатый почтовый тариф с округлением вверх (неполные 0.1 kg считаются за 0.1 kg)",null],[3,"Магазин A продаёт медицинские маски по $120 за коробку по акции «Купи 2 — получи 1 бесплатно». Магазин B продаёт такие же маски по $149 за коробку по акции «Доплати $1 за 1 дополнительную коробку». Дяде нужно купить 6 коробок масок. Он выбирает магазин с более низкой средней ценой и платит $500. Он должен получить $______ сдачи.","50",[],"Сравним покупку 6 коробок: в магазине A «Купи 2 — получи 1 бесплатно» (3 коробки в наборе за $240), для 6 коробок нужно 2 набора = 240 × 2 = $480; в магазине B «Доплати $1 за 1 дополнительную» (2 коробки за $150), для 6 коробок нужно 3 набора = 150 × 3 = $450 (дешевле!). При оплате $500 сдача составляет 500 - 450 = $50. | Критерий оценивания: выбор магазина A и ответ $20 сдачи дают 0 баллов.","fill","Сравнение двух акций и расчёт сдачи («Купи 2 + 1 бесплатно» против «+$1 за ещё 1»)",null],[1,"3 3/5 - 1 4/5 ÷ 3/5 = ? (Дайте ответ в несократимом виде)","3/5",[],"Сначала выполните деление: (9/5) ÷ (3/5) = 3; затем вычитание: 3 3/5 - 3 = 3/5. | Критерий оценивания: сначала делите, затем вычитайте; упростите ответ.","fill","Действия со смешанными числами (деление перед вычитанием)",null],[1,"2.3 × 51 ÷ 3 = ?","39.1",[],"Сначала вычислите 51 ÷ 3 = 17, затем 2.3 × 17 = 39.1. | Критерий оценивания: полный балл за правильный ответ.","fill","Удобное умножение и деление десятичных дробей: сначала 51 ÷ 3 = 17",null],[1,"Для какой из следующих пар чисел их произведение равно их наименьшему общему кратному (НОК)?","13 и 15",["2 и 4","6 и 9","14 и 21"],"Только у взаимно простых чисел (НОД = 1) произведение равно их НОК. 13 и 15 взаимно просты, тогда как все остальные три пары имеют общий делитель больше 1. | Критерий оценивания: полный балл за выбор 13 и 15.","mc","Произведение взаимно простых чисел равно их НОК",null],[2,"Рекомендуемая высота детского письменного стола равна половине роста ученика. Рост Сю Шин составляет 135.4 cm, а высота письменного стола, которым он сейчас пользуется, равна 69.5 cm. Его стол выше рекомендуемой высоты на ______ cm.","1.8",[],"Рекомендуемая высота = 135.4 ÷ 2 = 67.7 cm; выше на 69.5 - 67.7 = 1.8 cm. | Критерий оценивания: полный балл за правильный ответ.","fill","Разница между фактической высотой стола и рекомендуемой высотой (половиной роста)",null]],"MATH-P6-02-PCT1":[[1,"(a) Преобразуйте 2 7/10 в проценты: ______; (b) Преобразуйте 24% в несократимую дробь: ______.","(a) 270%; (b) 6/25",[],"(a) 2.7 × 100% = 270%; (b) 24/100 = 6/25. | Критерий оценивания: по 1 баллу за каждый пропуск; баллы снимаются, если в (b) дробь не сокращена.","fill","Перевод между смешанными числами, процентами и несократимыми дробями",null],[1,"Какое из следующих чисел имеет НАИМЕНЬШЕЕ значение?","0.2%",["0.02","2%","0.2"],"Переведите всё в десятичные дроби: 0.2% = 0.002, 0.02 = 0.02, 2% = 0.02, 0.2 = 0.2; следовательно, 0.2% — наименьшее. | Критерий оценивания: полный балл за выбор 0.2%.","mc","Сравнение 0.2% с 0.02 и 2%",null],[1,"Дано, что A = 7 19/25 и C = 779%, а значение B находится между A и C. Каким из следующих значений может быть B?","7.77",["7.73","7.79","7.8"],"A = 7.76 и C = 7.79; строго между 7.76 и 7.79 подходит только 7.77. | Критерий оценивания: полный балл за выбор 7.77.","mc","Нахождение десятичной дроби между смешанным числом и процентом",null],[1,"1.76 × 50% ÷ 3/5 = ? (Дайте ответ в виде несократимого смешанного числа)","1 7/15",[],"1.76 × 0.5 = 0.88 = 22/25; (22/25) × (5/3) = 22/15 = 1 7/15. | Критерий оценивания: ответ должен быть в несократимом виде.","fill","Смешанное умножение и деление десятичных дробей, процентов и обыкновенных дробей",null],[1,"(a) 1 + 30% = ______ %; (b) 150% от 38 равно ______.","(a) 130; (b) 57",[],"(a) 100% + 30% = 130%; (b) 38 × 1.5 = 57. | Критерий оценивания: по 1 баллу за каждый пропуск.","fill","Сложение 1 + 30% и умножение на процент больше 100%",null]],"MATH-P6-03-PCT2":[[1,"В классе 6A учатся 12 мальчиков и 13 девочек. Девочки составляют ______ % от всего класса.","52",[],"Общее число учеников = 12 + 13 = 25; процент девочек = (13 / 25) × 100% = 52%. | Критерий оценивания: полный балл за правильный ответ.","fill","Нахождение процента части от целого (сначала сложите всех учеников)",null],[1,"Ка Лам смешивает 160 mL кокосового молока и 90 mL соевого молока, чтобы приготовить стакан кокосово-соевого напитка. Сколько процентов всего напитка составляет кокосовое молоко?","64%",["36%","56.25%","70%"],"Общий объём напитка = 160 + 90 = 250 mL; кокосовое молоко составляет (160 / 250) × 100% = 64%. | Критерий оценивания: полный балл за выбор 64%.","mc","Смешанный напиток: сначала найдите общий объём, затем вычислите процент",null],[1,"Сменная упаковка стирального порошка первоначально имеет объём 2 L. В акционной упаковке бесплатно добавлено ещё 200 mL. Бесплатно добавленное средство составляет ______ % от первоначального объёма.","10",[],"2 L = 2000 mL; дополнительный процент = (200 / 2000) × 100% = 10%. | Критерий оценивания: без перевода L в mL и вычислении 200 ÷ 2 ставится 0 баллов.","fill","Сначала переведите единицы измерения, затем найдите добавленную часть в процентах от исходной",null],[1,"Пакет апельсинового сока первоначально содержит 1.6 L. После выпуска бонусной упаковки с увеличением объёма на 25% каждый пакет теперь содержит ______ L апельсинового сока.","2",[],"1.6 × (1 + 25%) = 1.6 × 1.25 = 2 L. | Критерий оценивания: полный балл за правильный ответ.","fill","Увеличение на 25% для нахождения нового объёма",null],[1,"Длина ленты равна 500 cm. 40% от её общей длины пошло на изготовление цветочных шаров, а 35% от её общей длины — на упаковку подарков. Сколько cm ленты осталось?","125 cm",[],"Оставшаяся лента: 500 × (1 - 40% - 35%) = 500 × 25% = 125 (cm)\nОтвет: осталось 125 cm ленты. | Критерий оценивания: требуется полная запись вычисления в строчку, единица измерения и итоговый ответ.","word","Вычитание двух процентов целого для нахождения оставшегося фактического количества",null],[1,"Месячная зарплата мисс Лам составляет $25 000. Каждый месяц она тратит $12 000, а все остальные деньги откладывает. Какой процент от своей месячной зарплаты она откладывает каждый месяц?","52%",[],"Процент сбережений: (25000 - 12000) ÷ 25000 × 100% = 13000 ÷ 25000 × 100% = 52%\nОтвет: она откладывает 52% своей месячной зарплаты каждый месяц. | Критерий оценивания: вычисление процента трат (48%) вместо сбережений даёт 0 баллов.","word","Сначала найдите сумму сбережений, затем вычислите процент от месячной зарплаты",null],[2,"Учитель купил пять дюжин яичных тартов, и ученики съели 28 из них. Сколько процентов от всех яичных тартов было съедено?","46 2/3 %",["17 6/7 %","50%","53 1/3 %"],"Пять дюжин = 12 × 5 = 60 яичных тартов; съеденный процент = (28 / 60) × 100% = (7 / 15) × 100% = 140/3 % = 46 2/3 %. | Критерий оценивания: полный балл за выбор 46 2/3 %; оставьте смешанное число процентов в несократимом виде.","mc","Скрытое количество «пять дюжин» + процент в виде смешанного числа (46 2/3 %)",null],[2,"В коробке лежит 25 красных кубиков, а синих кубиков на 5 меньше, чем красных. Количество красных кубиков составляет ______ % от количества СИНИХ кубиков.","125",[],"Синих кубиков = 25 - 5 = 20; принимая синие кубики (20) за базу (знаменатель): (25 / 20) × 100% = 125%. | Критерий оценивания: использование красных кубиков (25) в знаменателе и ответ 80% дают 0 баллов.","fill","Найти A в процентах от B (поместить базовую величину B в знаменатель)",null],[2,"У папы есть $1000. Он отдаёт 33% этой суммы старшему брату и 7/20 — младшему брату. Старшая сестра говорит: «Младший брат получает больше денег, чем старший брат». Её утверждение (верно / неверно): ______, потому что младший брат получает на $______ больше, чем старший брат.","верно, 20",[],"Старший брат получает 1000 × 33% = $330; младший брат получает 1000 × 7/20 = $350 (то есть 35%); 350 - 330 = $20, поэтому утверждение верно. | Критерий оценивания: по 1 баллу за каждый пропуск.","fill","Сравнение процента и дроби от суммы и оценка утверждения",null],[2,"В 1 L смешанного напитка 70% составляет вода и 15% — концентрированный апельсиновый сок. На сколько mL воды больше, чем концентрированного апельсинового сока?","550 mL",["55 mL","5.5 mL","75 mL"],"1 L = 1000 mL; воды больше, чем апельсинового сока, на 1000 × (70% - 15%) = 1000 × 55% = 550 mL. | Критерий оценивания: полный балл за выбор 550 mL.","mc","Перевод 1 L в mL в сочетании с разностью двух процентов",null],[3,"В книге 200 страниц. В первый день Цз Хин прочитал 25% всей книги, а во второй день — 40% от ОСТАВШИХСЯ страниц. В этой книге осталось непрочитанными ______ страниц.","90",[],"Осталось после 1-го дня: 200 × (1 - 25%) = 150 страниц; во 2-й день он прочитал 40% от оставшихся страниц, значит, осталось 150 × (1 - 40%) = 90 страниц! | Критерий оценивания: многие ученики ошибочно считают 200 × (1 - 25% - 40%) = 70 страниц (игнорируя «от оставшихся»), получая 0 баллов!","fill","Усложнённая двухэтапная ловушка «процент от оставшегося»",null],[1,"На складе хранится 5000 коробок яблочного сока, из которых у 5% истёк срок годности. У какого процента всех коробок яблочного сока срок годности НЕ истёк? ______ %.","95",[],"100% - 5% = 95% (5000 коробок — лишняя отвлекающая информация). | Критерий оценивания: полный балл за правильный ответ.","fill","Процент непросроченного товара (5000 коробок — избыточные данные)",null],[2,"У папы есть $100. Он тратит 23 доллара 50 центов на закуски и $37.2 на канцелярские товары. Какой процент от его первоначальной суммы составляют оставшиеся деньги?","39.3%",[],"23 доллара 50 центов = $23.5; оставшиеся деньги = 100 - 23.5 - 37.2 = $39.3; процент от первоначальной суммы = 39.3 ÷ 100 × 100% = 39.3%.\nОтвет: оставшиеся деньги составляют 39.3% от первоначальной суммы. | Критерий оценивания: обязательно укажите знак %.","word","Доллары/центы и вычитание десятичных дробей для нахождения остатка в процентах от исходной суммы",null]],"MATH-P6-04-DISCOUNT":[[1,"Мисс Чан купила пару кожаных туфель с ценой на ценнике $800 по специальной цене продажи $520. Какой процент от цены на ценнике она заплатила и какая процентная скидка (% off) была предоставлена?","65% от цены на ценнике (скидка 35%)",[],"520 ÷ 800 × 100% = 65% от цены на ценнике, что означает скидку 100% - 65% = 35%.\nОтвет: туфли были проданы за 65% от цены на ценнике (скидка 35%). | Критерий оценивания: оплата 65% от цены на ценнике означает скидку 35% (никогда не пишите «скидка 65%»).","word","Нахождение размера скидки (% скидки и % от цены на ценнике) по исходной и продажной цене",null],[1,"Во время ликвидационной распродажи книжный магазин продаёт все книги со скидкой 70% (то есть за 30% от цены на ценнике). На сколько дешевле обойдётся книга в твёрдом переплёте с ценой на ценнике $180?","$126",[],"Сэкономленная сумма (скидка): 180 × (1 - 30%) = 180 × 70% = 126 (долларов)\nОтвет: она обойдётся на $126 дешевле. | Критерий оценивания: вычисление продажной цены 180 × 30% = $54 (неверное прочтение «на сколько дешевле») даёт 0 баллов!","word","Нахождение суммы скидки («на сколько дешевле»), а не цены продажи",null],[2,"Какая из следующих вывесок со скидками даёт покупателям НАИБОЛЬШУЮ скидку (то есть наибольшее снижение цены)?","Скидка 55%",["Продаётся за 55% от цены на ценнике","Скидка 50%","Минус 5%"],"Переведите все варианты в фактически уплачиваемый процент: «Продаётся за 55% от цены на ценнике» = платят 55% (скидка 45%); «Скидка 55%» = скидка 55%, платят всего 45%; «Скидка 50%» = платят 50%; «Минус 5%» = платят 95%. Поэтому «Скидка 55%» даёт наибольшую скидку! | Критерий оценивания: полный балл за выбор «Скидка 55%»; классическая ловушка в формулировках скидок!","mc","Красная линия задач на скидки: «скидка %» против «продаётся за % от цены на ценнике»",null],[2,"Цена фена A на ценнике равна $220, и он продаётся со скидкой 10% (за 90% от цены на ценнике). Цена фена B на ценнике равна $240, и он продаётся со скидкой 20% (за 80% от цены на ценнике). У фена ______ (A / B) цена продажи ниже, и его цена продажи составляет $______.","B, 192",[],"Фен A = 220 × 90% = $198; Фен B = 240 × 80% = $192; Фен B дешевле, и его цена продажи составляет $192. | Критерий оценивания: для получения баллов оба пропуска должны быть заполнены верно.","fill","Сравнение фактических цен продажи двух товаров с разными ценами на ценнике и скидками",null],[3,"Сумочка продаётся со скидкой 30% (за 70% от цены на ценнике), что на $297 дешевле цены на ценнике. ЦЕНА ПРОДАЖИ этой сумочки составляет $______.","693",[],"Скидка 30% (1 - 70% = 30%) соответствует экономии $297;\nЦена на ценнике = 297 ÷ 30% = $990;\nВ вопросе спрашивается ЦЕНА ПРОДАЖИ: 990 - 297 = $693 (или 990 × 70% = $693)! | Критерий оценивания: двойная ловушка: (1) ошибочное вычисление 297 ÷ 70%; (2) нахождение цены на ценнике $990 и забывание вычесть $297 для получения цены продажи!","fill","Классическая экзаменационная задача: если скидка 30% экономит $297, найти цену продажи обратным ходом",null]],"MATH-P6-07-CIRCUM":[[1,"(a) Диаметр круга равен 4 cm. Длина его окружности равна ______ cm (примите π = 3.14); (b) Радиус круглой бумаги для выпечки равен 7 cm. Длина её окружности равна ______ cm (примите π = 22/7).","(a) 12.56; (b) 44",[],"(a) 4 × 3.14 = 12.56 cm; (b) 7 × 2 × 22/7 = 44 cm. | Критерий оценивания: в каждом пункте необходимо использовать указанное значение π.","fill","Нахождение длины окружности с заданным значением π (3.14 против 22/7)",null],[1,"Цз Тун раздвигает ножки циркуля на 3 cm, чтобы начертить окружность. Чему равна длина этой окружности в cm? (Примите π = 3.14)","18.84 cm",["6 cm","9.42 cm","28.26 cm"],"Расстояние между ножками циркуля = радиус r = 3 cm; длина окружности = 3 × 2 × 3.14 = 18.84 cm. | Критерий оценивания: полный балл за выбор 18.84 cm; 9.42 ошибочно принимает раствор циркуля за диаметр, а 28.26 ошибочно вычисляет площадь.","mc","Расстояние между ножками циркуля — это радиус, а не диаметр",null],[1,"Какая из следующих формул для круга ВЕРНА?","Длина окружности = Радиус × 2 × π",["Радиус = Диаметр × 2","Радиус = Длина окружности ÷ π","π = Диаметр ÷ Длина окружности"],"Длина окружности C = Диаметр × π = Радиус × 2 × π; все остальные варианты перевёрнуты или в них пропущено × 2 / ÷ 2. | Критерий оценивания: полный балл за выбор «Длина окружности = Радиус × 2 × π».","mc","Проверка понимания формул длины окружности и π",null],[1,"Длина окружности круглого листа бумаги равна 31.4 cm. Его радиус равен ______ cm. (Примите π = 3.14)","5",[],"Диаметр = 31.4 ÷ 3.14 = 10 cm; радиус = 10 ÷ 2 = 5 cm. | Критерий оценивания: если забыть разделить на 2 и указать диаметр 10 cm, ставится 0 баллов.","fill","Нахождение радиуса по длине окружности (не забудьте разделить на 2 после деления на π)",null],[1,"Велосипедное колесо диаметром 58 cm совершает 5 полных оборотов по ровной земле. Оно продвигается вперёд на ______ cm. (Примите π = 3.14)","910.6",[],"Пройденное расстояние = 58 × 3.14 × 5 = 290 × 3.14 = 910.6 cm. | Критерий оценивания: полный балл за правильный ответ.","fill","Расстояние, пройденное колесом за 5 полных оборотов",null],[1,"Длина медной проволоки составляет 62.8 cm. Сколько ровно круглых медных колец радиусом 5 cm можно из неё сделать? (Примите π = 3.14)","2 кольца",[],"Количество колец: 62.8 ÷ (5 × 2 × 3.14) = 62.8 ÷ 31.4 = 2 (кольца)\nОтвет: можно сделать ровно 2 круглых медных кольца. | Критерий оценивания: при делении на длину окружности одного кольца необходимо использовать скобки.","word","Деление общей длины проволоки на длину окружности одного кольца для нахождения числа колец",null],[1,"Если каждую сторону квадрата (или радиус круга) увеличить в 2 раза, во сколько раз увеличится его площадь?","в 4 раза",["в 2 раза","в 6 раз","в 8 раз"],"Площадь пропорциональна квадрату стороны (или радиуса): 2 × 2 = 4 раза. | Критерий оценивания: полный балл за выбор «в 4 раза».","mc","Удвоение стороны / радиуса увеличивает площадь в 4 раза",null],[1,"У трапеции верхнее основание равно 5 cm, а нижнее основание равно 6 cm (высота трапеции не указана). Чему равна площадь этой трапеции?","Вычислить невозможно",["5.5 cm²","11 cm²","22 cm²"],"Площадь трапеции = (верхнее основание + нижнее основание) × высота ÷ 2. Без высоты площадь вычислить невозможно. | Критерий оценивания: полный балл за выбор «Вычислить невозможно»; на экзаменах часто проверяют умение распознавать недостаток данных.","mc","Логическая проверка: при отсутствии высоты трапеции площадь вычислить невозможно",null],[2,"На рисунке справа изображён квадрат, внутри которого находится треугольник, основание которого совпадает с нижней стороной квадрата, а верхняя вершина лежит на противоположной стороне. Известно, что площадь треугольника равна 390 cm², а его высота равна 26 cm. Чему равна длина стороны квадрата в cm?","30 cm",[],"Основание треугольника равно длине стороны квадрата: 390 × 2 ÷ 26 = 780 ÷ 26 = 30 (cm)\nОтвет: длина стороны квадрата равна 30 cm. | Критерий оценивания: если забыть умножить на 2 и ответить 15 cm, ставится 0 баллов.","word","Обратный ход от площади вписанного треугольника к длине стороны квадрата",{"kind":"square_with_inscribed_tri","triAreaCm2":390,"triHeightCm":26}],[1,"Периметр квадрата равен 44 cm. Его площадь равна ______ cm².","121",[],"Длина стороны = 44 ÷ 4 = 11 cm; площадь = 11 × 11 = 121 cm². | Критерий оценивания: полный балл за правильный ответ.","fill","Повторение: нахождение площади квадрата по его периметру",null],[2,"Длина стороны квадрата равна 16 cm. Одну пару его параллельных сторон укоротили до 0.25 от первоначальной длины (при этом другая пара осталась неизменной). Периметр получившегося прямоугольника равен ______ cm.","40",[],"Укороченная пара сторон = 16 × 0.25 = 4 cm; другая пара остаётся 16 cm; периметр нового прямоугольника = (16 + 4) × 2 = 40 cm. | Критерий оценивания: ошибочное умножение всех четырёх сторон на 0.25 (ответ 16 cm) даёт 0 баллов!","fill","Новый периметр после укорочения только одной пары параллельных сторон квадрата до 0.25 от исходной длины",null]],"MATH-P6-09-CIRCAREA":[[1,"Круглый сад имеет диаметр 56 m. Весь сад покрывают искусственным газоном стоимостью $30 за квадратный метр. Сколько это стоит всего? (Примите π = 22/7)","$73 920",[],"Радиус = 56 ÷ 2 = 28 (m)\nПлощадь круга = 28 × 28 × 22/7 = 2464 (m²)\nОбщая стоимость: 2464 × 30 = 73 920 (долларов)\nОтвет: общая стоимость составляет $73 920. | Критерий оценивания: возведение в квадрат непосредственно диаметра 56 (56 × 56 × 22/7) даёт 0 баллов!","word","Формула площади круга (сначала разделите диаметр на 2, чтобы получить радиус) в сочетании со стоимостью газона",null],[2,"На рисунке справа средняя часть представляет собой квадрат со стороной 10 cm, а к его левой и правой сторонам примыкают по одной четверти круга радиусом 10 cm. Общая площадь закрашенной фигуры равна ______ cm². (Примите π = 3.14)","257",[],"Две четверти круга вместе образуют 1 полукруг: площадь полукруга = 10 × 10 × 3.14 ÷ 2 = 157 cm²; площадь квадрата = 10 × 10 = 100 cm²; общая площадь = 100 + 157 = 257 cm². | Критерий оценивания: полный балл за правильный ответ.","fill","Общая площадь квадрата и двух четвертей круга (образующих полукруг)",{"kind":"square_plus_two_quarters_area","sideCm":10,"pi":"3.14"}],[3,"Круглая клумба имеет радиус 6 m. Вокруг внешней стороны клумбы проложена круговая галечная дорожка шириной 4 m (образующая кольцо). Площадь этой галечной дорожки равна ______ m². (Примите π = 3.14)","200.96",[],"Внешний радиус R = 6 + 4 = 10 m, внутренний радиус r = 6 m;\nПлощадь кольца = (10² - 6²) × 3.14 = (100 - 36) × 3.14 = 64 × 3.14 = 200.96 m²! | Критерий оценивания: самая частая ошибка — вычисление (10 - 6)² × 3.14 = 50.24 (0 баллов)!","fill","Площадь кольца: π(R² - r²), а НЕ π(R - r)²!",{"kind":"concentric_ring_area","outerRCm":10,"innerRCm":6,"pi":"3.14"}],[3,"Из квадратного картона со стороной 20 cm вырезали максимально возможный круг (вписанный круг) (Примите π = 3.14):\n(a) Общая площадь оставшихся четырёх углов (закрашенной области) равна ______ cm²;\n(b) Общий периметр оставшейся закрашенной области равен ______ cm.","(a) 86; (b) 142.8",[],"(a) Площадь квадрата = 20 × 20 = 400 cm²; радиус круга = 10 cm, площадь круга = 10 × 10 × 3.14 = 314 cm²; закрашенная площадь = 400 - 314 = 86 cm².\n(b) Периметр закрашенной области состоит из 4 внешних сторон квадрата ПЛЮС внутренняя длина окружности: 20 × 4 + 20 × 3.14 = 80 + 62.8 = 142.8 cm! | Критерий оценивания: пункт (b) — классическая экзаменационная ловушка: вырезание внутреннего круга увеличивает периметр на полную длину окружности!","fill","Квадрат минус вписанный круг: площадь и периметр закрашенных углов",{"kind":"square_minus_circle_corners","squareSideCm":20,"pi":"3.14"}]],"MATH-P6-08-SEMIARC":[[2,"Найдите периметр полукруга справа (диаметр = 28 m, примите π = 22/7): периметр равен ______ m.","72",[],"Периметр полукруга = половина длины окружности + 1 диаметр = 28 × (22/7) ÷ 2 + 28 = 44 + 28 = 72 m! | Критерий оценивания: если забыть прибавить диаметр и написать только длину дуги 44 m, ставится 0 баллов! (Главная ловушка в геометрии)","fill","Красная линия периметра полукруга: обязательно прибавьте диаметр!",{"kind":"semicircle_perimeter","diameterM":28,"pi":"22/7"}],[2,"Найдите периметр четверти круга (сектора 90°) радиусом 10 cm (Примите π = 3.14): периметр равен ______ cm.","35.7",[],"Длина дуги четверти круга = 10 × 2 × 3.14 ÷ 4 = 15.7 cm; необходимо прибавить оба радиуса: 15.7 + 10 + 10 = 35.7 cm! | Критерий оценивания: пропуск обоих радиусов (15.7) или прибавление только одного радиуса (25.7) даёт 0 баллов.","fill","Периметр четверти круга: обязательно прибавьте ОБА радиуса!",{"kind":"quarter_circle_perimeter","radiusCm":10,"pi":"3.14"}],[2,"Фигура справа образована квадратом со стороной 10 m и полукругом, примыкающим к его верхней стороне. Периметр всей составной фигуры равен ______ m. (Примите π = 3.14)","45.7",[],"Соединительная сторона длиной 10 m находится внутри фигуры и НЕ учитывается! Внешняя граница состоит из дуги полукруга и 3 сторон квадрата: 10 × 3.14 ÷ 2 + 10 × 3 = 15.7 + 30 = 45.7 m. | Критерий оценивания: частая ошибка: учёт всех 4 сторон квадрата (включая внутреннюю линию стыка), дающий 55.7 m (0 баллов)!","fill","Периметр полукруга, присоединённого к квадрату: не считайте внутренний диаметр на стыке!",{"kind":"semicircle_plus_square_perim","sideM":10,"pi":"3.14"}]],"MATH-P6-06-VOLWATER":[[1,"Картонная коробка в форме прямоугольного параллелепипеда имеет длину 30 cm, ширину 25 cm и высоту 10 cm. Её объём равен ______ cm³, что равно ______ L.","7500, 7.5",[],"Объём = 30 × 25 × 10 = 7500 cm³; так как 1000 cm³ = 1 L, это равно 7.5 L. | Критерий оценивания: по 1 баллу за каждый пропуск.","fill","Объём прямоугольного параллелепипеда и перевод в литры (1000 cm³ = 1 L)",null],[1,"Фигура справа представляет собой ступенчатое объёмное тело: нижний слой имеет длину 6 cm, ширину 6 cm и высоту 6 cm; верхний слой имеет длину 6 cm, ширину 4 cm и высоту 3 cm. Объём всего тела равен ______ cm³.","288",[],"Объём нижнего слоя = 6 × 6 × 6 = 216 cm³; объём верхнего слоя = 6 × 4 × 3 = 72 cm³; общий объём = 216 + 72 = 288 cm³. | Критерий оценивания: полный балл за правильный ответ.","fill","Метод разбиения для нахождения объёма ступенчатого объёмного тела",{"kind":"stepped_3d_volume","baseL":6,"baseW":6,"lowerH":6,"upperW":4,"upperH":3}],[1,"Мерный стакан объёмом 1000 mL первоначально содержит 450 mL воды. После того как в воду полностью погрузили 2 одинаковых плюшевых мишек, уровень воды поднялся до отметки 790 mL. Методом вытеснения объём КАЖДОГО плюшевого мишки равен ______ cm³.","170",[],"1 mL = 1 cm³; общий объём 2 плюшевых мишек = 790 - 450 = 340 cm³; объём 1 плюшевого мишки = 340 ÷ 2 = 170 cm³. | Критерий оценивания: если забыть разделить на 2 и ответить 340 cm³, ставится 0 баллов.","fill","Метод вытеснения в мерном стакане: найти объём 1 предмета (необходимо разделить на 2)",{"kind":"displacement_cup","maxMl":1000,"beforeMl":450,"afterMl":790,"itemCount":2,"itemName":"плюшевый мишка"}],[1,"В пустой аквариум в форме прямоугольного параллелепипеда с внутренней длиной 30 cm, шириной 20 cm и высотой 15 cm налили 4.5 L воды. Глубина воды составляет ______ cm.","7.5",[],"4.5 L = 4500 cm³; глубина воды = 4500 ÷ (30 × 20) = 4500 ÷ 600 = 7.5 cm (высота аквариума 15 cm — лишние данные, подтверждающие лишь отсутствие перелива). | Критерий оценивания: полный балл за правильный ответ.","fill","Нахождение глубины воды по площади основания аквариума и объёму воды в литрах",null],[1,"Деревянный брусок в форме прямоугольного параллелепипеда с поперечным сечением 2 cm × 2 cm можно разрезать ровно на 56 деревянных кубиков, каждый объёмом 8 cm³. Чему равна длина этого деревянного бруска в cm?","112 cm",["56 cm","98 cm","224 cm"],"Каждый кубик имеет объём 8 cm³ (сторона 2 cm), поэтому 56 кубиков имеют общий объём 56 × 8 = 448 cm³; длина бруска = 448 ÷ (2 × 2) = 112 cm (или просто 2 × 56 = 112 cm). | Критерий оценивания: полный балл за выбор 112 cm.","mc","Деревянный брусок разрезан на 56 кубиков объёмом 8 cm³ для нахождения длины бруска",{"kind":"wood_bar_cut_cubes","crossSection":[2,2],"cubeCount":56,"cubeVol":8}],[1,"Деревянный ящик кубической формы имеет объём 64 cm³. Длина его ребра равна ______ cm, а общая площадь поверхности его 6 граней равна ______ cm².","4, 96",[],"Так как 4 × 4 × 4 = 64, длина ребра равна 4 cm; площадь каждой грани 4 × 4 = 16 cm², поэтому общая площадь поверхности 6 граней равна 16 × 6 = 96 cm². | Критерий оценивания: по 1 баллу за каждый пропуск.","fill","Нахождение длины ребра по объёму куба (64 = 4 × 4 × 4) и общей площади поверхности",null],[1,"Двухслойное тело сложено из единичных кубиков по 1 cm³: в нижнем слое 4 ряда × 3 столбца, а верхний слой покрывает только левую половину нижнего слоя в 2 ряда × 3 столбца. Объём этого тела равен ______ cm³.","18",[],"В нижнем слое 4 × 3 = 12 кубиков, в верхнем слое 2 × 3 = 6 кубиков, общий объём = 18 cm³. | Критерий оценивания: полный балл за правильный ответ.","fill","Подсчёт единичных кубиков в двухслойном объёмном теле",null],[1,"Ёмкость трёх бутылок для воды: бутылка P (1 1/10 L), бутылка Q (1.18 L) и бутылка R (4/5 L). У какой бутылки ёмкость БЛИЖЕ ВСЕГО к 1 L? Бутылка ______.","P",[],"Разница с 1 L: P отличается на 0.1 L, Q отличается на 0.18 L, R (0.8 L) отличается на 0.2 L; следовательно, ближе всего к 1 L бутылка P. | Критерий оценивания: полный балл за правильный ответ.","fill","Сравнение дробных и десятичных ёмкостей, наиболее близких к 1 L",null],[2,"Аквариум в форме прямоугольного параллелепипеда имеет внутреннюю длину основания 15 cm и ширину 12 cm и содержит воду глубиной 10 cm. После того как из него вынули полностью погружённый хрустальный шар объёмом 216 cm³, уровень воды в аквариуме ОПУСТИЛСЯ ДО ______ cm.","8.8",[],"Понижение уровня воды = 216 ÷ (15 × 12) = 216 ÷ 180 = 1.2 cm;\nВ вопросе спрашивается, до какой глубины уровень ОПУСТИЛСЯ: 10 - 1.2 = 8.8 cm! | Критерий оценивания: легко спутать с «опустился на 1.2 cm» и не вычесть из 10 (0 баллов)!","fill","Метод вытеснения: различайте «опустился на» и «опустился до»!",null],[2,"Аквариум с внутренними размерами: длина 20 cm, ширина 15 cm и высота 12 cm содержит воду глубиной 10 cm. После полного погружения в аквариум большого железного бруска из него вылилось 250 mL воды. Чему равен объём этого железного бруска в cm³?","850 cm³",[],"Высота пустого пространства над водой = 12 - 10 = 2 cm, объём пустого пространства = 20 × 15 × 2 = 600 cm³;\nОбъём железного бруска = заполненное пустое пространство + вылившаяся вода = 600 + 250 = 850 (cm³)\nОтвет: объём этого железного бруска равен 850 cm³. | Критерий оценивания: ответ только вылившейся воды 250 cm³ даёт 0 баллов!","word","Вытеснение с переливом: объём тела = пустое пространство + вылившаяся вода!",null],[2,"На каждой из 6 граней деревянного кубика нарисована 1 точка. Теперь 3 таких кубика склеили в ряд, получив прямоугольный параллелепипед. Сколько точек видно на внешней поверхности нового тела? ______ точек.","14",[],"У 3 кубиков первоначально 3 × 6 = 18 граней; при склеивании в ряд образуются 2 стыка, закрывающие 2 × 2 = 4 грани; видимых точек = 18 - 4 = 14. | Критерий оценивания: вычисление 18 - 2 = 16 (каждый стык закрывает 2 грани, а не 1) даёт 0 баллов.","fill","Склеивание кубиков уменьшает число видимых граней на 2 грани за каждый стык",null],[2,"Резервуар для воды в форме прямоугольного параллелепипеда имеет внутреннюю площадь основания 240 cm². После помещения в резервуар нескольких стальных шариков объёмом 40 cm³ каждый (все полностью погружены без перелива) уровень воды поднялся на 1.5 cm. Всего в резервуар положили ______ стальных шариков.","9",[],"Объём вытесненной воды = 240 × 1.5 = 360 cm³; количество стальных шариков = 360 ÷ 40 = 9. | Критерий оценивания: полный балл за правильный ответ.","fill","Обратный ход от подъёма уровня воды к количеству погружённых предметов",null],[3,"ОТКРЫТЫЙ СВЕРХУ (без крышки) деревянный ящик в форме прямоугольного параллелепипеда сделан из деревянных досок толщиной 2 cm. Снаружи длина ящика равна 34 cm, ширина 24 cm, а высота 17 cm. Чему равна вместимость этого открытого деревянного ящика в mL?","9000 mL",[],"Внутренние размеры: внутренняя длина = 34 - 2 × 2 = 30 cm, внутренняя ширина = 24 - 2 × 2 = 20 cm;\nТак как ящик БЕЗ КРЫШКИ, сверху доски нет, поэтому толщину из внешней высоты вычитаем только ОДИН раз: 17 - 2 = 15 cm!\nВместимость = 30 × 20 × 15 = 9000 cm³ = 9000 mL.\nОтвет: вместимость этого открытого сверху деревянного ящика равна 9000 mL. | Критерий оценивания: вычитание двойной толщины из высоты (17 - 4 = 13 → 7800 mL) даёт 0 баллов!","word","Критическая экзаменационная ловушка: толстостенный ящик без крышки (вычитаем 2× толщину для длины и ширины, но только 1× для высоты!)",null],[3,"Картонная коробка в форме прямоугольного параллелепипеда имеет внутренние размеры: длина 17 cm, ширина 13 cm и высота 10 cm. Внутрь коробки укладывают деревянные кубики со стороной 3 cm (кубики нельзя разрезать). Внутри можно уложить не более ______ деревянных кубиков.","60",[],"Необходимо округлять вниз по каждому измерению отдельно:\nПо длине: 17 ÷ 3 = 5 кубиков (остаётся 2 cm, ещё один не поместится);\nПо ширине: 13 ÷ 3 = 4 кубика (остаётся 1 cm);\nПо высоте: 10 ÷ 3 = 3 кубика (остаётся 1 cm);\nМаксимальное количество = 5 × 4 × 3 = 60 кубиков! | Критерий оценивания: деление большого объёма на малый (17 × 13 × 10) ÷ 27 ≈ 81 кубик даёт 0 баллов!","fill","Критическая экзаменационная ловушка: при укладке кубиков нужно округлять вниз по каждому измерению, а не делить объёмы!",null]],"MATH-P6-10-SPEED":[[1,"Заполните пропуски: (a) Время = 2 h, скорость = 17 km/h → расстояние = ______ km; (b) Расстояние = 96 km, скорость = 32 km/h → время = ______ h; (c) Расстояние = 18 m, время = 4.5 s → скорость = ______ m/s.","(a) 34; (b) 3; (c) 4",[],"(a) 17 × 2 = 34 km; (b) 96 ÷ 32 = 3 h; (c) 18 ÷ 4.5 = 4 m/s. | Критерий оценивания: по 1 баллу за каждый пропуск.","fill","Базовая формула «скорость — расстояние — время» (Расстояние = Скорость × Время)",null],[1,"Какая из следующих единиц измерения наиболее подходит для выражения скорости грузовика, едущего по шоссе?","km/h",["m/s","h/km","km/s"],"Скорость транспортных средств выражается в километрах в час (km/h); для бега или плавания обычно используются метры в секунду (m/s). | Критерий оценивания: полный балл за выбор km/h.","mc","Понимание привычных единиц измерения скорости для транспорта",null],[1,"Хэй Чин проплыла дистанцию 50 m баттерфляем за 40 секунд. Какой была её средняя скорость в m/s?","1.25 m/s",["0.8 m/s","1.5 m/s","2 m/s"],"Скорость = Расстояние ÷ Время = 50 ÷ 40 = 1.25 m/s. | Критерий оценивания: полный балл за выбор 1.25 m/s; дистрактор 0.8 получается при 40 ÷ 50 (перевёрнутая формула!).","mc","Средняя скорость (50 m ÷ 40 s = 1.25 m/s)",null],[1,"Переведите единицы времени: (a) 0.6 часа = ______ минут; (b) 190 минут = ______ часа (дайте ответ в виде несократимого смешанного числа); (c) 672 минуты = ______ часа (дайте ответ в виде десятичной дроби).","(a) 36; (b) 3 1/6; (c) 11.2",[],"(a) 0.6 × 60 = 36 минут; (b) 190 ÷ 60 = 3 10/60 = 3 1/6 часа; (c) 672 ÷ 60 = 11.2 часа. | Критерий оценивания: использование 100-ричной системы в (a) и ответ 60 мин или 6 мин дают 0 баллов.","fill","Перевод десятичных и обыкновенных долей часа в минуты (основание 60, а не 100!)",null],[1,"Младший брат делал домашнее задание 8/15 часа и закончил в `5:15 дня.` Во сколько он начал делать домашнее задание?","4:43 дня",["5:47 дня","4:45 дня","4:37 дня"],"8/15 часа = (8/15) × 60 = 32 минуты; 5:15 дня минус 32 минуты = 4:43 дня. | Критерий оценивания: полный балл за выбор 4:43 дня.","mc","Перевод дробных часов в минуты, затем обратный ход для нахождения времени начала",null],[1,"Мистер Чан едет на машине из дома в школу, преодолевая общее расстояние 13 km 200 m со средней скоростью 44 km/h. Сколько часов занимает вся поездка?","0.3 часа (или 3/10 часа / 18 минут)",[],"13 km 200 m = 13.2 km.\nЗатраченное время: 13.2 ÷ 44 = 0.3 (часа)\nОтвет: вся поездка занимает 0.3 часа. | Критерий оценивания: без перевода в 13.2 km (например, при использовании 13.02 или 13200 ÷ 44) ставится 0 баллов.","word","Перевод составного расстояния (13 km 200 m) в десятичные km перед нахождением времени",null],[1,"Сум Юэт едет на велосипеде от музея до парка через спортивный центр (от музея до спортивного центра: 1.4 km; от спортивного центра до парка: 2.6 km; также между парком и музеем есть прямая дорога длиной 2.7 km). Её средняя скорость за всю поездку равна 16 km/h. Сколько часов у неё занимает эта велопрогулка?","0.25 часа (или 1/4 часа)",[],"2.7 km — лишняя информация, так как она не ехала по этой дороге; фактическое расстояние = 1.4 + 2.6 = 4 km.\nЗатраченное время: (1.4 + 2.6) ÷ 16 = 4 ÷ 16 = 0.25 (часа)\nОтвет: всего она тратит 0.25 часа. | Критерий оценивания: прибавление неиспользованной дороги 2.7 km даёт 0 баллов.","word","Отвлекающий лишний маршрут: учитывайте только реально пройденный путь",null],[1,"Улитка ползёт 7.1 m вдоль края цветочного горшка со скоростью 0.1 m/s. Всего она ползёт ______ секунд.","71",[],"Время = 7.1 ÷ 0.1 = 71 секунда. | Критерий оценивания: полный балл за правильный ответ.","fill","Деление десятичного расстояния на 0.1 m/s для нахождения времени",null],[1,"Четверо учеников собирали модель автомобиля за следующее время: Хо Чин — 1 час, Вин Хэй — 98 минут, Нго Ка — 1 1/2 часа, Миу Янь — 56 минут. Кто из учеников потратил больше всего времени?","Вин Хэй",["Хо Чин","Нго Ка","Миу Янь"],"Переведите всё в минуты: Хо Чин — 60 мин, Вин Хэй — 98 мин, Нго Ка — 90 мин, Миу Янь — 56 мин; следовательно, Вин Хэй потратил больше всего времени. | Критерий оценивания: полный балл за выбор Вин Хэй.","mc","Сравнение времени, заданного в часах и минутах",null],[2,"Юэнь Пань и Чи Ван вместе участвуют в забеге на длинную дистанцию со средними скоростями 12 km/h и 8.5 km/h соответственно. Юэнь Пань финиширует первым за 2 часа. На расстоянии скольких km от финишной линии находится Чи Ван в этот момент?","7 km",["3.5 km","17 km","24 km"],"Общая дистанция забега = 12 × 2 = 24 km; за 2 часа Чи Ван пробежал 8.5 × 2 = 17 km; расстояние до финишной линии = 24 - 17 = 7 km (или (12 - 8.5) × 2 = 7 km). | Критерий оценивания: полный балл за выбор 7 km; 17 km — это уже пройденное расстояние, а не оставшееся!","mc","Два бегуна на одной дистанции: оставшееся расстояние для более медленного бегуна, когда первый финиширует",null],[2,"Изучите график движения мистера Чана между домом и парком: выезжает из дома (0 km) в 09:00 → достигает 6 km в 09:30 → остаётся на отметке 6 km с 09:30 до 09:45 → прибывает в парк (12 km) в 10:15 → выезжает из парка в 10:45 → возвращается домой (0 km) в 11:45.\n(a) Мистер Чан останавливался на ______ минут по пути в парк;\n(b) Средняя скорость мистера Чана на пути из дома в парк (включая остановку) составила ______ km/h;\n(c) Средняя скорость мистера Чана на обратном пути из парка домой составила ______ km/h.","(a) 15; (b) 9.6; (c) 12",[],"(a) С 09:30 до 09:45 — остановка на 15 минут;\n(b) Общее расстояние от дома до парка = 12 km, общее время с 09:00 до 10:15 = 1.25 часа, средняя скорость = 12 ÷ 1.25 = 9.6 km/h (по программе время отдыха ОБЯЗАТЕЛЬНО включается в общее время для средней скорости!);\n(c) Обратное расстояние = 12 km, время с 10:45 до 11:45 = 1 час, скорость = 12 ÷ 1 = 12 km/h. | Критерий оценивания: вычитание времени отдыха в (b) и деление на 1 час с получением 12 km/h даёт 0 баллов!","fill","График движения: горизонтальный отрезок означает отдых; средняя скорость ДОЛЖНА учитывать время отдыха!",{"kind":"travel_graph","title":"График движения мистера Чана (дом и парк)","points":[["09:00",0],["09:30",6],["09:45",6],["10:15",12],["10:45",12],["11:45",0]]}],[2,"Гепард бежит со скоростью 25 m/s, а легковой автомобиль едет со скоростью 80 km/h. Кто быстрее? (Гепард / Легковой автомобиль) ______, и разница в расстоянии, которое они преодолевают за час, равна ______ km.","Гепард, 10",[],"Переведите 25 m/s в km/h: 25 m в секунду означает, что за 1 час (3600 секунд) он пробегает 25 × 3600 = 90 000 m = 90 km/h; 90 > 80, поэтому гепард быстрее на 90 - 80 = 10 km в час. | Критерий оценивания: по 1 баллу за каждый пропуск; быстрый коэффициент перевода — × 3.6 (25 × 3.6 = 90 km/h).","fill","Перевод единиц между m/s и km/h для сравнения скоростей",null],[2,"Расстояние от дома до Цин-И равно 36 km. Если мистер Лук едет со средней скоростью 50 km/h без остановок, сможет ли он добраться до Цин-И за 40 минут? Объясните почему.","Нет, потому что за 40 минут (2/3 часа) он может проехать не более 50 × 2/3 = 33 1/3 km, что меньше 36 km (или ему требуется 36 ÷ 50 = 0.72 часа = 43.2 минуты > 40 минут)",[],"40 минут = 40/60 = 2/3 часа; максимальное расстояние = 50 × 2/3 = 33 1/3 km < 36 km, поэтому он не сможет. | Критерий оценивания: для получения полного балла вывод и математическое обоснование должны согласовываться.","fill","Открытый вопрос с объяснением: «Сможет ли он добраться за 40 минут? Почему?»",null],[3,"Велосипедист едет из города A в город B, расстояние между которыми 24 km. Его скорость в гору на пути туда равна 12 km/h, а скорость под гору на обратном пути равна 24 km/h. Какова его средняя скорость в km/h на ВСЁМ пути туда и обратно?","16 km/h",[],"Время туда = 24 ÷ 12 = 2 (часа); время обратно = 24 ÷ 24 = 1 (час);\nОбщее расстояние туда и обратно = 24 × 2 = 48 (km), общее время = 2 + 1 = 3 (часа);\nСредняя скорость на всём пути = 48 ÷ 3 = 16 (km/h)!\nОтвет: его средняя скорость на всём пути туда и обратно равна 16 km/h. | Критерий оценивания: самая известная экзаменационная ловушка: среднее арифметическое (12 + 24) ÷ 2 = 18 km/h даёт 0 баллов!","word","Главная экзаменационная ловушка: средняя скорость туда и обратно — это НЕ среднее арифметическое двух скоростей!",null],[3,"Город A и город B находятся на расстоянии 150 km друг от друга. В 9:00 утра из города A выезжает грузовик (скорость 55 km/h), и в то же время из города B навстречу ему выезжает легковой автомобиль (скорость 70 km/h). Они встретятся в ______:______ утра.","10:12",[],"Скорость сближения = 55 + 70 = 125 km/h; время до встречи = 150 ÷ 125 = 1.2 часа = 1 час 12 минут; 9:00 утра + 1 час 12 минут = 10:12 утра. | Критерий оценивания: все части ответа должны быть верны; 0.2 часа = 12 минут (никогда не пишите 20 минут!).","fill","Задача на встречное движение (общее расстояние ÷ сумма скоростей)",null],[1,"Вай Хун пришёл в школу в 7:55 утра и ушёл из школы в 3:30 дня. Всего он провёл в школе ______ часов ______ минут. (Оба пропуска должны быть верны)","7, 35",[],"3:30 дня = 15:30; 15:30 - 07:55 = 7 часов 35 минут. | Критерий оценивания: для получения баллов оба пропуска должны быть заполнены верно.","fill","Вычисление прошедшего времени в школе с утра до дня",null],[2,"Мама поставила свой мобильный телефон на зарядку в 8:27 вечера. Когда она проверила телефон в 11:03 вечера того же дня, то увидела, что он УЖЕ полностью заряжен. Какое из следующих значений МОГЛО быть фактическим временем зарядки телефона?","2 часа 31 минута",["2 часа 42 минуты","3 часа 06 минут","3 часа 24 минуты"],"С 8:27 вечера до 11:03 вечера прошло 2 часа 36 минут; поскольку при проверке телефон уже был полностью заряжен, фактическое время зарядки должно быть ≤ 2 часа 36 минут, поэтому возможно только 2 часа 31 минута! | Критерий оценивания: полный балл за выбор «2 часа 31 минута»; отличная практическая задача на логическое рассуждение со временем!","mc","Логическое рассуждение со временем: фактическое время зарядки должно быть не больше прошедшего времени",null]],"MATH-P6-05-EQUATION2":[[1,"Решите уравнение: 5r - 10.2 = 3.3, r = ______.","2.7",[],"5r = 3.3 + 10.2 = 13.5; r = 13.5 ÷ 5 = 2.7. | Критерий оценивания: полный балл за правильный ответ.","fill","Двухшаговое уравнение с десятичными дробями",null],[1,"Решите уравнение: p / 5 - 8.1 = 1.4, p = ______.","47.5",[],"p / 5 = 1.4 + 8.1 = 9.5; p = 9.5 × 5 = 47.5. | Критерий оценивания: полный балл за правильный ответ.","fill","Уравнение с десятичными дробями и делением",null],[1,"Решите следующие уравнения: (a) M × 15% = 6, M = ______; (b) k × 120% + 6 = 66, k = ______.","(a) 40; (b) 50",[],"(a) M = 6 ÷ 0.15 = 40; (b) 1.2k = 60, k = 60 ÷ 1.2 = 50. | Критерий оценивания: по 1 баллу за каждый пропуск.","fill","Одношаговые и двухшаговые уравнения с процентами",null],[1,"Решите уравнение: (B - 100) × 70% = 350, B = ______.","600",[],"B - 100 = 350 ÷ 0.7 = 500; B = 500 + 100 = 600. | Критерий оценивания: полный балл за правильный ответ.","fill","Уравнение с процентами и скобками",null],[1,"Решите уравнение: (57 - T) / 3 = 9, T = ______.","30",[],"57 - T = 9 × 3 = 27; T = 57 - 27 = 30. | Критерий оценивания: частая ошибка со знаком даёт 57 + 27 = 84 (0 баллов).","fill","Дробное уравнение, в котором неизвестное является вычитаемым",null],[1,"Решите уравнение: 7(w + 14.5) / 5 = 28, w = ______.","5.5",[],"7(w + 14.5) = 28 × 5 = 140; w + 14.5 = 140 ÷ 7 = 20; w = 20 - 14.5 = 5.5. | Критерий оценивания: полный балл за правильный ответ.","fill","Дробное уравнение со скобками и десятичной константой",null],[1,"Решите уравнение: 3w - 24/25 = 45, w = ?","15.32",["15.33","15.34","16.57"],"24/25 = 0.96; 3w = 45 + 0.96 = 45.96; w = 45.96 ÷ 3 = 15.32. | Критерий оценивания: полный балл за выбор 15.32.","mc","Решение уравнения с переводом обыкновенной дроби в десятичную (24/25 = 0.96)",null],[1,"Упаковка носков содержит 3 пары и первоначально стоит $30 за упаковку. После скидки каждая упаковка продаётся за $k, в результате чего средняя цена составляет $6 за пару. Какое из следующих уравнений можно использовать для нахождения цены продажи со скидкой k каждой упаковки носков?","k / 3 = 6",["30 - k = 6","3k = 6","6k = 30"],"Первоначальная цена $30 — отвлекающие данные; каждая упаковка со скидкой стоит $k за 3 пары, поэтому средняя цена за пару равна k / 3 = 6. | Критерий оценивания: полный балл за выбор k / 3 = 6.","mc","Выбор правильного уравнения с игнорированием лишней первоначальной цены",null],[1,"Каждая тетрадь стоит $23.5, а каждый карандаш — $4.5. Сю Чунь купил 1 тетрадь и несколько карандашей, заплатив всего $50.5. Сколько карандашей купил Сю Чунь? (Обязательно решите, составив уравнение)","6 карандашей",[],"Пусть y — количество карандашей, которые купил Сю Чунь.\n23.5 + 4.5y = 50.5\n4.5y = 27\ny = 6\nОтвет: Сю Чунь купил 6 карандашей. | Критерий оценивания: необходимо ввести неизвестную и составить уравнение; арифметический способ даёт 0 баллов.","word","Текстовая задача на составление уравнения: 1 тетрадь и несколько карандашей",null],[1,"В кинотеатре число зрителей-мужчин составляет 125% от числа зрителей-женщин. Известно, что в зале 120 зрителей-мужчин. Сколько зрителей-женщин в кинотеатре? (Обязательно решите, составив уравнение)","96 человек",[],"Пусть x — количество зрителей-женщин в кинотеатре.\n125% x = 120\n1.25x = 120\nx = 96\nОтвет: в кинотеатре 96 зрителей-женщин. | Критерий оценивания: необходимо ввести неизвестную и составить уравнение; ошибочное вычисление 120 × 125% = 150 даёт 0 баллов.","word","Обратное уравнение на проценты: число мужчин составляет 125% от числа женщин",null],[2,"Если 2(R + 8) / 5 = 8, чему равно значение '1.5R'?","18",["12","32","48"],"Сначала найдите R: 2(R + 8) = 40 → R + 8 = 20 → R = 12;\nВ вопросе спрашивается 1.5R = 1.5 × 12 = 18! | Критерий оценивания: полный балл за выбор 18; многие ученики останавливаются после нахождения R = 12 и выбирают 12!","mc","Найти R, а затем подставить для нахождения 1.5R (двухшаговая ловушка!)",null],[2,"У младшей сестры первоначально было Y конфет. Она отдала 2/3 из них своему младшему брату, а затем съела 3 из оставшихся конфет. Запишите количество оставшихся у неё конфет в простейшем алгебраическом виде: ______ конфет.","Y / 3 - 3 (или 1/3 Y - 3)",[],"После того как она отдала 2/3, осталось 1 - 2/3 = 1/3, то есть Y/3 конфет; после того как съела ещё 3, осталось Y/3 - 3 конфет. | Критерий оценивания: запись 2Y/3 - 3 (использование отданного количества вместо оставшегося) даёт 0 баллов!","fill","Двухшаговое алгебраическое выражение с дробным остатком (отдала 2/3 → осталось 1/3!)",null],[2,"Верхнее основание трапеции равно 5 cm, нижнее основание в 1.5 раза больше верхнего основания, а площадь трапеции равна 37.5 cm². Чему равна высота этой трапеции в cm? (Обязательно решите, составив уравнение)","6 cm",[],"Нижнее основание = 5 × 1.5 = 7.5 cm; пусть h cm — высота трапеции.\n(5 + 7.5) × h ÷ 2 = 37.5\n12.5h = 75\nh = 6\nОтвет: высота этой трапеции равна 6 cm. | Критерий оценивания: необходимо решить с помощью уравнения; баллы снимаются, если забыть умножить на 2.","word","Геометрия через уравнение: найти высоту трапеции, если нижнее основание в 1.5 раза больше верхнего",null],[2,"У Сю Мина есть $P. Он делит деньги поровну на три части, отдаёт одну часть младшему брату, две части оставляет себе и тратит $50 из своей доли на покупку фруктов. Какое алгебраическое выражение представляет количество денег, оставшееся у Сю Мина?","2P/3 - 50",["3P/2 - 50","P/3 - 50","(2P - 50)/3"],"Он оставляет себе 2/3 от P, то есть $2P/3, а затем вычитает $50, получая 2P/3 - 50. | Критерий оценивания: полный балл за выбор 2P/3 - 50.","mc","Алгебраическое выражение для деления на части и траты (2P/3 - 50)",null],[3,"Дано, что 67 = 7.7 + (★ / 11) ÷ (5 / 11). Чему равно значение ★?","296.5",["373.5","343.5","303"],"Сначала упростите (★/11) ÷ (5/11) = ★/5;\n★/5 = 67 - 7.7 = 59.3;\n★ = 59.3 × 5 = 296.5! | Критерий оценивания: полный балл за выбор 296.5; ключевой шаг — сокращение знаменателя 11.","mc","Смешанное уравнение с десятичной дробью и делением дробей для нахождения неизвестного символа",null],[3,"Выручка магазина игрушек в этом году выросла на 25% по сравнению с прошлым годом. Выручка в этом году составляет $150 000. Какой была его выручка в прошлом году? (Обязательно решите, составив уравнение)","$120 000",[],"Пусть $x — выручка в прошлом году.\nx × (1 + 25%) = 150 000\n1.25x = 150 000\nx = 120 000\nОтвет: его выручка в прошлом году составила $120 000. | Критерий оценивания: ошибочное вычисление 150 000 × (1 - 25%) = $112 500 даёт 0 баллов!","word","Обратный расчёт процентного роста через уравнение с приведением подобных (x + 25%x = 1.25x)",null],[1,"Решите уравнение: 1.8E + 1.2 = 10.2, E = ______.","5",[],"1.8E = 10.2 - 1.2 = 9; E = 9 ÷ 1.8 = 5. Проверка: 1.8 × 5 + 1.2 = 9 + 1.2 = 10.2. | Критерий оценивания: полный балл за правильный ответ.","fill","Решение двухшагового уравнения с десятичными дробями и проверка",null]],"MATH-P6-15-AVERAGE":[[1,"(a) Найдите среднее арифметическое чисел 33, 34, 35, 36 и 37: ______; (b) Найдите среднее арифметическое чисел 24, 26, 28 и 30: ______.","(a) 35; (b) 27",[],"Среднее арифметическое арифметической прогрессии равно (первое + последнее) ÷ 2: (a) (33 + 37) ÷ 2 = 35; (b) (24 + 30) ÷ 2 = 27. | Критерий оценивания: по 1 баллу за каждый пропуск.","fill","Быстрое нахождение среднего для равномерно расположенных чисел (среднее значение равно среднему арифметическому)",null],[2,"(a) Найдите среднее арифметическое чисел 11, 17, 12, 0, 14 и 6: ______; (b) Найдите среднее арифметическое чисел 86, 90, 0 и 76: ______.","(a) 10; (b) 63",[],"(a) Здесь 6 чисел (0 ОБЯЗАТЕЛЬНО учитывается!): (11 + 17 + 12 + 0 + 14 + 6) ÷ 6 = 60 ÷ 6 = 10;\n(b) Здесь 4 числа: (86 + 90 + 0 + 76) ÷ 4 = 252 ÷ 4 = 63. | Критерий оценивания: пропуск 0 при подсчёте количества (деление на 5 или 3) даёт 0 баллов!","fill","Красная линия экзаменационных задач на среднее: «0» ОБЯЗАТЕЛЬНО включается в количество чисел (знаменатель)!",null],[1,"Найдите среднее арифметическое следующих шести чисел: 22, 0, 5.5, 5.5, 9, 9. Среднее арифметическое равно ______.","8.5",[],"Сумма = 22 + 0 + 5.5 + 5.5 + 9 + 9 = 51; среднее арифметическое = 51 ÷ 6 = 8.5. | Критерий оценивания: игнорирование 0 и деление на 5 даёт 10.2 (0 баллов).","fill","Среднее арифметическое десятичных дробей с учётом 0 в знаменателе",null],[1,"Средний балл Сю Лин за пять диктантов по английскому языку составляет 89 баллов. За первые четыре диктанта она получила 82, 95, 92 и 86 баллов. Сколько баллов она получила на пятом диктанте?","90 баллов",[],"Балл за пятый диктант: 89 × 5 - (82 + 95 + 92 + 86) = 445 - 355 = 90 (баллов)\nОтвет: на пятом диктанте она получила 90 баллов. | Критерий оценивания: требуется полная запись вычисления в строчку, шаги решения и итоговый ответ.","word","Нахождение пятой оценки по среднему арифметическому пяти оценок и первым четырём оценкам",null],[1,"В микрорайоне проживают 3765 пожилых жителей, и их средний возраст составляет 65 лет. Предполагая, что через один год все 3765 жителей по-прежнему живут в этом микрорайоне, как изменится их средний возраст?","Увеличится на 1 год",["Останется неизменным","Уменьшится на 1 год","Вычислить невозможно"],"Каждый человек становится старше на 1 год, поэтому прибавление 1 к каждому значению увеличивает среднее арифметическое на 1 год (до 66 лет), независимо от общего числа 3765. | Критерий оценивания: полный балл за выбор «Увеличится на 1 год».","mc","Свойство сдвига среднего арифметического (прибавление 1 ко всем значениям увеличивает среднее на 1)",null],[2,"Средний рост шести учеников составляет 170 cm. Рост пяти из них равен 150 cm, 165 cm, 165 cm, 175 cm и 175 cm. Чему равна разница в росте в cm между самым высоким и самым низким из этих шести учеников?","40 cm",[],"Рост 6-го ученика = 170 × 6 - (150 + 165 + 165 + 175 + 175) = 1020 - 830 = 190 (cm) (самый высокий!)\nРазница между самым высоким и самым низким: 190 - 150 = 40 (cm)\nОтвет: разница в росте между самым высоким и самым низким учеником составляет 40 cm. | Критерий оценивания: найдя рост 6-го ученика (190 cm), не забудьте вычесть самый низкий рост (150 cm)!","word","Нахождение роста 6-го ученика, затем вычисление размаха (самый высокий минус самый низкий)",null],[2,"Среднее арифметическое 9 чисел равно 1.5. Три из этих чисел равны 2, ещё четыре числа равны 1.2, а одно число равно 0. Оставшееся последнее число равно ______.","2.7",[],"Сумма всех 9 чисел = 1.5 × 9 = 13.5; сумма 8 известных чисел = 2 × 3 + 1.2 × 4 + 0 = 6 + 4.8 = 10.8; оставшееся число = 13.5 - 10.8 = 2.7. | Критерий оценивания: полный балл за правильный ответ.","fill","Вычитание суммы 8 сгруппированных чисел (включая 0) из суммы 9 чисел для нахождения последнего",null],[2,"Средние ежедневные траты старшего брата с понедельника по пятницу составляют $85. В понедельник он потратил $55, в среду — $79, в пятницу — $205, а его траты в четверг были на $12 больше, чем во вторник.\n(a) Его траты во вторник составили $______; (b) Его траты в четверг составили $______.","(a) 37; (b) 49",[],"Общие траты за 5 дней = 85 × 5 = $425; вторник + четверг = 425 - (55 + 79 + 205) = $86;\nМетод суммы и разности: вторник = (86 - 12) ÷ 2 = $37; четверг = 37 + 12 = $49. | Критерий оценивания: по 1 баллу за каждый пропуск.","fill","Использование среднего за 5 дней и условия суммы-разности (в четверг на $12 больше, чем во вторник) для нахождения обоих дней",null],[2,"Карманные деньги шести друзей таковы: Сю Мин — $35, Сю Мэй — $50, Сю Кён — $43, Тай Кён — $27, А Вай — $38 и Сю Ва (неизвестно). Если среднее количество карманных денег шести друзей БОЛЬШЕ $43 и МЕНЬШЕ $50, сколько карманных денег может быть у Сю Ва?","$79",["$52","$115","$150"],"Сумма 5 известных друзей = 35 + 50 + 43 + 27 + 38 = $193;\nОбщая сумма для всех 6 должна быть между 43 × 6 = $258 и 50 × 6 = $300;\nУ Сю Ва должно быть между 258 - 193 = $65 и 300 - 193 = $107, поэтому подходит только $79! | Критерий оценивания: полный балл за выбор $79.","mc","Обратный ход от интервала среднего значения (между $43 и $50) для нахождения возможного 6-го значения",null],[1,"Оценки за тест семи учеников: 50, 63, 72, 41, 59, 0 и 33. Найдите средний балл этих семи учеников (дайте ответ в виде несократимого смешанного числа): ______ балла.","45 3/7",[],"Сумма баллов = 50 + 63 + 72 + 41 + 59 + 0 + 33 = 318; разделите на 7 (0 баллов обязательно учитывается!): 318 ÷ 7 = 45 3/7 балла. | Критерий оценивания: пропуск 0 и деление на 6 с получением 53 балла даёт 0 баллов!","fill","Среднее арифметическое с бесконечной десятичной дробью, выраженное несократимым смешанным числом (с учётом 0)",null],[3,"В хоре 42 участника, и их общий средний возраст составляет 12.4 года. Известно, что среди них 30 мальчиков, чей средний возраст равен 12 лет. Каков средний возраст девочек?","13.4 года",[],"Сумма возрастов всех участников = 12.4 × 42 = 520.8 (лет);\nСумма возрастов мальчиков = 12 × 30 = 360 (лет);\nКоличество девочек = 42 - 30 = 12;\nСредний возраст девочек = (520.8 - 360) ÷ 12 = 160.8 ÷ 12 = 13.4 (года)\nОтвет: средний возраст девочек составляет 13.4 года. | Критерий оценивания: ни в коем случае не считайте 12.4 × 2 - 12 = 12.8 (игнорируя неравную численность групп!), это 0 баллов!","word","Усложнённое взвешенное среднее: найти средний возраст девочек по общему среднему и среднему мальчиков",null],[3,"Ежемесячный доход папы с января по июнь составлял: $30 050, $21 670, $22 690, $15 730, $30 000 и $42 000. Чтобы поднять среднемесячный доход за первое полугодие до $30 000 (оставив остальные пять месяцев без изменений), доход за апрель необходимо изменить до $______.","33 590",[],"Целевой доход за 6 месяцев = 30 000 × 6 = $180 000; сумма за остальные пять месяцев = 30050 + 21670 + 22690 + 30000 + 42000 = $146 410;\nДоход за апрель должен стать равным 180 000 - 146 410 = $33 590. | Критерий оценивания: обратите внимание, что спрашивается «до какого значения изменить», а не «на сколько увеличить» (увеличение составило бы $17 860).","fill","Обратный ход от целевого среднего ($30 000) к корректировке дохода одного месяца",null],[2,"Пекарня продаёт полдюжины яичных тартов за $25.20, а каждый фруктовый тарт — за $12.80.\n(a) В среднем каждый яичный тарт на $______ дешевле каждого фруктового тарта;\n(b) Сегодня фруктовые тарты продаются по акции «Купи 3 — получи 1 бесплатно». Маме нужно 8 фруктовых тартов, и она платит $100. Она должна получить $______ сдачи.","(a) 8.6; (b) 23.2",[],"(a) Полдюжины = 6 тартов, поэтому каждый яичный тарт стоит 25.2 ÷ 6 = $4.2; дешевле на 12.8 - 4.2 = $8.6.\n(b) «Купи 3 — получи 1 бесплатно» (4 тарта в наборе, оплата за 3), поэтому для 8 тартов нужно 2 набора, то есть оплата за 6 тартов: 12.8 × 6 = $76.8; сдача = 100 - 76.8 = $23.2. | Критерий оценивания: по 1 баллу за каждый пропуск.","fill","Цена за единицу от полдюжины + расчёт сдачи по акции «Купи 3 — получи 1 бесплатно»",null]],"MATH-P6-17-PIECHART":[[1,"Согласно круговой диаграмме «Любимый цвет фона информационного стенда у 120 учеников параллели»: Красный 30%, Синий 25%, Жёлтый 20%, Зелёный 20%, Другие 5%.\n(a) ______ учеников выбрали Красный;\n(b) Синий выбрали на ______ учеников больше, чем Другие.","(a) 36; (b) 24",[],"(a) 120 × 30% = 36 учеников; (b) 120 × (25% - 5%) = 120 × 20% = 24 ученика. | Критерий оценивания: по 1 баллу за каждый пропуск.","fill","Умножение процентов на круговой диаграмме на общее количество учеников",{"kind":"pie_chart","title":"Любимый цвет фона стенда (120 учеников)","total":120,"slices":[{"label":"Красный","pct":30},{"label":"Синий","pct":25},{"label":"Жёлтый","pct":20},{"label":"Зелёный","pct":20},{"label":"Другие","pct":5}]}],[2,"Изучите круговую диаграмму «Как 180 учеников добираются в школу» (отмечены центральные углы): Метро 144°, Автобус 90°, Школьный автобус 72°, Пешком 54°.\n(a) Ученики, которые ездят на метро, составляют ______ % от всех учеников;\n(b) ______ учеников ездят на школьном автобусе.","(a) 40; (b) 36",[],"(a) (144° / 360°) × 100% = 40%; (b) 180 × (72° / 360°) = 180 × 1/5 = 36 учеников. | Критерий оценивания: по 1 баллу за каждый пропуск.","fill","Нахождение процентов и численности по центральным углам (360°) круговой диаграммы",{"kind":"pie_chart_angles","title":"Как ученики добираются в школу","total":180,"slices":[{"label":"Метро","deg":144},{"label":"Автобус","deg":90},{"label":"Школьный автобус","deg":72},{"label":"Пешком","deg":54}]}]],"MATH-P6-16-LINEDESC":[[1,"Согласно линейной диаграмме «Ежемесячное потребление электроэнергии семьёй Тан за последние 6 месяцев» (вертикальная ось: 1 крупное деление = 50 единиц, разделено на 5 мелких делений): Янв 240, Фев 210, Мар 210, Апр 260, Май 320, Июн 380 единиц.\n(a) Каждое мелкое деление на вертикальной оси обозначает ______ единиц;\n(b) Потребление электроэнергии было одинаковым в ______ и ______;\n(c) Наибольший рост между двумя соседними месяцами произошёл с ______ по ______ (увеличение на ______ единиц).","(a) 10; (b) Фев, Мар; (c) Апр по Май (или Май по Июн, оба 60 единиц)",[],"(a) 50 ÷ 5 = 10 единиц; (b) в Фев и Мар по 210 единиц (горизонтальный отрезок); (c) с Апр→Май и с Май→Июн оба раза рост составил 60 единиц (наибольший). | Критерий оценивания: (a) 1 балл; (b) оба верно — 1 балл; (c) принимаются как «Апр по Май», так и «Май по Июн» с 60 единицами.","fill","Чтение крупных/мелких делений сетки и динамики на линейной диаграмме",{"kind":"line_chart","title":"Ежемесячное потребление электроэнергии семьёй Тан (единиц)","majorStep":50,"minorStep":10,"items":[{"label":"Янв","value":240},{"label":"Фев","value":210},{"label":"Мар","value":210},{"label":"Апр","value":260},{"label":"Май","value":320},{"label":"Июн","value":380}]}],[1,"Согласно линейной диаграмме «Использование одноразовых палочек в ресторане во втором полугодии» (единица измерения: тысяч пар): Июл 28, Авг 32, Сен 26, Окт 38, Ноя 20, Дек 16.\n(a) Всего во втором полугодии ресторан использовал ______ пар одноразовых палочек;\n(b) Использование в октябре составило ______ от общего использования во втором полугодии (дайте ответ в виде несократимой дроби).","(a) 160 000; (b) 19/80",[],"(a) (28 + 32 + 26 + 38 + 20 + 16) × 1000 = 160 000 пар; (b) 38/160 = 19/80. | Критерий оценивания: если в (a) забыть умножить на «тысяч пар» и написать 160, ставится 0 баллов!","fill","Линейная диаграмма с крупной единицей шкалы (тысяч пар): общая сумма и несократимая дробь",{"kind":"line_chart","title":"Использование одноразовых палочек в ресторане (тысяч пар)","majorStep":10,"minorStep":2,"items":[{"label":"Июл","value":28},{"label":"Авг","value":32},{"label":"Сен","value":26},{"label":"Окт","value":38},{"label":"Ноя","value":20},{"label":"Дек","value":16}]}],[1,"В прошлом году издательство выпустило книги по разным предметам: китайский язык — 8000 экземпляров, английский язык — 6500 экземпляров, музыка — 2000 экземпляров, информатика — 4500 экземпляров.\n(a) Количество изданных в прошлом году книг по музыке составило ______ % от количества книг по китайскому языку;\n(b) В первой половине этого года количество изданных книг по математике составило 40% от прошлогоднего количества книг по английскому языку, что равно ______ экземпляров.","(a) 25; (b) 2600",[],"(a) 2000 ÷ 8000 × 100% = 25%; (b) 6500 × 40% = 2600 экземпляров. | Критерий оценивания: по 1 баллу за каждый пропуск.","fill","Сочетание данных статистической таблицы с вычислением процентов",null],[1,"На прошлой неделе ресторан хого продал следующие ингредиенты: мясо — 944 порции, фрикадельки — 632 порции, овощи — 698 порций, пельмени — 377 порций. Сначала округлите каждое число до ближайшей СОТНИ: овощи ≈ ______ порций, пельмени ≈ ______ порций.","700, 400",[],"У числа 698 в разряде десятков стоит 9, поэтому оно округляется вверх до 700; у числа 377 в разряде десятков стоит 7, поэтому оно округляется вверх до 400. | Критерий оценивания: по 1 баллу за каждый пропуск.","fill","Округление статистических данных до ближайшей сотни",null]],"MATH-P6-11-PROTRACTOR":[[1,"1 полный угол = ______ ° = ______ развёрнутых угла = ______ прямых угла.","360, 2, 4",[],"Полный угол = 360°, развёрнутый угол = 180°, прямой угол = 90°; 360 ÷ 180 = 2, 360 ÷ 90 = 4. | Критерий оценивания: по 1 баллу за каждый пропуск.","fill","Связь между полным углом, развёрнутым углом и прямым углом",null],[1,"Какая из следующих величин углов является ВЫПУКЛЫМ УГЛОМ?","245°",["90°","175°","180°"],"Выпуклый угол больше 180° и меньше 360° (180° — развёрнутый угол; 175° — тупой угол), поэтому 245° — это выпуклый угол. | Критерий оценивания: полный балл за выбор 245°.","mc","Определение выпуклого угла (между 180° и 360°)",null],[1,"С помощью транспортира измерен внутренний тупой угол PQR, он равен 115°. Чему равен ВЫПУКЛЫЙ УГОЛ PQR? ______ °.","245",[],"Выпуклый угол PQR = 360° - 115° = 245°. | Критерий оценивания: запись внутреннего угла 115° даёт 0 баллов.","fill","Удобный способ измерения выпуклого угла: 360° минус внутренний угол",{"kind":"reflex_angle_measure","innerDeg":115,"reflexDeg":245,"label":"PQR"}],[1,"Чёк Он смотрит на юго-восток. Повернувшись на 270° влево, он будет смотреть на ______.","юго-запад",[],"Поворот на 270° влево (против часовой стрелки) — это то же самое, что поворот на 90° вправо (по часовой стрелке); поворот на 90° по часовой стрелке от юго-востока даёт юго-запад. | Критерий оценивания: полный балл за правильный ответ.","fill","Поворот на 270° влево (против часовой стрелки) равен повороту на 90° вправо (по часовой стрелке)",null]],"MATH-P6-14-ROTSYM":[[1,"(a) Правильный пятиугольник имеет ______ осей симметрии; (b) Правильный шестиугольник имеет ______ осей симметрии; (c) Круг имеет ______ осей симметрии.","(a) 5; (b) 6; (c) бесконечно много",[],"Правильный n-угольник имеет n осей симметрии; любая прямая, проходящая через центр круга, является осью симметрии, поэтому круг имеет их бесконечно много. | Критерий оценивания: по 1 баллу за каждый пропуск.","fill","Количество осей симметрии правильных многоугольников и круга",null],[2,"Внутри прямоугольника из левого нижнего угла в правый верхний угол проведена кривая линия, делящая прямоугольник на верхнюю левую область X и нижнюю правую область Y. Какое из следующих утверждений верно?","Периметры X и Y равны",["Периметр X меньше периметра Y","Периметр X больше периметра Y","Сравнить невозможно"],"Периметр X = 1 длина + 1 ширина + общая кривая; Периметр Y = 1 длина + 1 ширина + та же самая общая кривая! Поэтому периметры X и Y равны (даже несмотря на то, что их площади различаются). | Критерий оценивания: полный балл за выбор «Периметры X и Y равны»; ученики часто визуально сбиваются из-за разных площадей!","mc","Прямоугольник разделён кривой от левого нижнего до правого верхнего угла: периметры X и Y равны!",{"kind":"rect_split_curve_perim","parts":["X","Y"]}]],"MATH-P6-13-CROSSSEC":[[1,"В шестиугольной призме количество рёбер в ______ раза больше количества вершин (дайте ответ в виде десятичной или обыкновенной дроби).","1.5 (или 1 1/2)",[],"В шестиугольной призме 18 рёбер и 12 вершин; 18 ÷ 12 = 1.5 раза (для любой n-угольной призмы 3n ÷ 2n = 1.5 раза!). | Критерий оценивания: полный балл за правильный ответ.","fill","Отношение числа рёбер к числу вершин в шестиугольной призме (18 ÷ 12 = 1.5 раза)",null],[1,"Какая объёмная фигура имеет ровно 10 граней, 18 рёбер и 10 вершин? ______.","Девятиугольная пирамида",[],"Число вершин = числу граней = 10, поэтому это (10 - 1) = 9-угольная пирамида (девятиугольная пирамида); проверка рёбер = 2 × 9 = 18, что совпадает. | Критерий оценивания: необходимо чётко указать «девятиугольная пирамида» (или «9-угольная пирамида»).","fill","Определение девятиугольной пирамиды по 10 граням, 18 рёбрам и 10 вершинам",null],[1,"Цилиндр имеет всего ______ поверхности, включая ______ плоские грани и ______ искривлённую поверхность.","3, 2, 1",[],"Цилиндр имеет 2 круглые плоские грани (верхнее и нижнее основания) и 1 искривлённую боковую поверхность, всего 3 поверхности. | Критерий оценивания: по 1 баллу за каждый пропуск.","fill","Поверхности цилиндра (2 плоские грани + 1 искривлённая поверхность = 3)",null],[2,"Согласно гонконгской программе по математике, куб является частным видом прямоугольного параллелепипеда. Поэтому прямоугольный параллелепипед может иметь МАКСИМУМ ______ квадратных граней; если прямоугольный параллелепипед НЕ является кубом, он может иметь максимум ______ квадратных граней.","6, 2",[],"Поскольку куб является частным видом прямоугольного параллелепипеда, прямоугольный параллелепипед может иметь до 6 квадратных граней; если это не куб, одна пара противоположных граней может быть квадратами (2 грани), тогда как остальные 4 боковые грани должны быть неквадратными прямоугольниками. | Критерий оценивания: по 1 баллу за каждый пропуск.","fill","Включающее определение: куб — это прямоугольный параллелепипед, поэтому он может иметь до 6 квадратных граней!",null],[2,"Модель треугольной призмы (6 пластиковых шариков, 9 палочек) и модель четырёхугольной пирамиды (5 пластиковых шариков, 8 палочек) разбирают. Детали объединяют для сборки восьмиугольной пирамиды. В итоге останется ______ пластиковых шарика и ______ палочка.","2, 1",[],"Всего деталей: 6 + 5 = 11 шариков, 9 + 8 = 17 палочек;\nДля восьмиугольной пирамиды нужно 8 + 1 = 9 шариков и 8 × 2 = 16 палочек;\nОстанется: 11 - 9 = 2 шарика и 17 - 16 = 1 палочка. | Критерий оценивания: по 1 баллу за каждый пропуск.","fill","Разборка двух каркасных моделей (треугольная призма + четырёхугольная пирамида) для сборки восьмиугольной пирамиды",null],[3,"Из прямоугольного листа картона длиной 1 m и шириной 60 cm нужно вырезать развёртку куба типа «1-4-1» (4 квадрата в ширину, 3 квадрата в высоту). Какова максимально возможная длина ребра в cm у куба, сложенного из этой развёртки? ______ cm.","20",[],"1 m = 100 cm;\nРазмещение 4 квадратов вдоль длины: каждый квадрат может быть не более 100 ÷ 4 = 25 cm;\nРазмещение 3 квадратов вдоль ширины: каждый квадрат может быть не более 60 ÷ 3 = 20 cm;\nДолжны выполняться ограничения и по длине, и по ширине, поэтому берём меньшее значение: 20 cm! | Критерий оценивания: проверка только длины 100 ÷ 4 = 25 cm (по ширине 3 × 25 = 75 > 60 выходит за пределы листа!) даёт 0 баллов!","fill","Усложнённая задача на раскрой: развёртка куба 1-4-1 из листа 1 m × 60 cm ограничена по обоим измерениям",{"kind":"paper_cut_cube_net","paperLenCm":100,"paperWidCm":60,"netCols":4,"netRows":3}],[3,"Выберите 6 карточек из числовых карточек «5, 6, 9, 1, 7, 3, 8», чтобы составить НАИБОЛЬШЕЕ 6-значное число, которое ДЕЛИТСЯ НА 6: ______","987 516",[],"Сумма всех 7 карточек = 5 + 6 + 9 + 1 + 7 + 3 + 8 = 39 (кратно 3). Чтобы после отбрасывания 1 карточки число по-прежнему делилось на 3, нужно отбросить число, кратное 3 (3, 6 или 9). Чтобы максимизировать число, отбрасываем наименьшее из них — «3», оставляя 9, 8, 7, 6, 5, 1 (сумма цифр 36). Помещаем меньшую чётную цифру 6 в разряд единиц для делимости на 2, а остальные располагаем в порядке убывания и получаем 987 516! | Критерий оценивания: подтверждено полным перебором как единственное наибольшее число 987 516.","fill","Выбрать 6 из 7 карточек для составления наибольшего 6-значного числа, делящегося на 6 (делится и на 2, и на 3)",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P6"][tid] = B["P6"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P6"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "ru") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
