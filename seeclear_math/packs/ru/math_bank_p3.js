(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['ru']=r.LM_MATH_BANKS_BY_LANG['ru']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 3 Math Bank (17 Topics x 20 Templates = 340 Parameterized HK Exam Templates) */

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
   P3 Dedicated Vector SVG Diagram Kit (Zero-Spoiler Exam Diagrams)
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var SVG3 = {
    // 1. 五位數算柱圖（萬、千、百、十、個，零數字劇透）
    abacus5: function (digits) {
      var labels = ['Дес. тыс.', 'Тысячи', 'сотни', 'Дес.', 'Ед.'];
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
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="39" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">' + (objName || 'ластик') + '</text>' +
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
            '<text x="108" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">Верхняя A</text>' +
            '<text x="108" y="100" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">Нижняя C</text>' +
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
        '<text x="262" y="14" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">Север</text>';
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Количество человек') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['ru'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 01. MATH-P3-01-NUM5D：五位數的認識（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-01-NUM5D'] = [
    function () { // T01 看五柱算柱寫五位數（附 SVG）
      var d = [H.ri(1, 6), H.ri(0, 5), H.ri(1, 6), H.ri(0, 5), H.ri(1, 6)];
      var num = d[0] * 10000 + d[1] * 1000 + d[2] * 100 + d[3] * 10 + d[4];
      return H.mkQ(1, 'Посмотри на косточки на счётах (абаке) на рисунке и запиши пятизначное число арабскими цифрами:',
        String(num), [String(num + 100), String(num - 10), String(d[4] * 10000 + d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0])],
        'Слева направо посчитаем число косточек в разрядах десятков тысяч, тысяч, сотен, десятков и единиц (в пустом стержне ставим 0), получаем ' + num + '。',
        { mode: 'fill', svg: H.SVG3.abacus5(d) });
    },
    function () { // T02 中國數字讀寫（中間有 0）
      var pack = H.pick([
        ['30 405', 'Тридцать тысяч четыреста пять', 'Три тысячи четыреста пять', 'Тридцать тысяч четыреста пятьдесят', 'Тридцать четыре тысячи пять'],
        ['50 082', 'Пятьдесят тысяч восемьдесят два', 'Пять тысяч восемьдесят два', 'Пятьдесят тысяч восемьсот два', 'Пятьдесят восемь тысяч два'],
        ['74 006', 'Семьдесят четыре тысячи шесть', 'Семьдесят четыре тысячи шестьдесят', 'Семьдесят тысяч четыреста шесть', 'Семь тысяч четыреста шесть'],
        ['80 310', 'Восемьдесят тысяч триста десять', 'Восемь тысяч триста десять', 'Восемьдесят тысяч триста один', 'Восемьдесят три тысячи десять']
      ]);
      return H.mkQ(1, 'Прочитай пятизначное число « ' + pack[0] + ' » словами:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Нулевые разряды при чтении не называются, поэтому число читается как « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['сорок тысяч шестьдесят', '40 060', '40 600', '4 060', '40 006'],
        ['шестьдесят пять тысяч три', '65 003', '65 030', '60 503', '6 503'],
        ['девяносто тысяч восемьсот один', '90 801', '90 081', '98 001', '90 810']
      ]);
      return H.mkQ(1, 'Запиши число « ' + pack[0] + ' » цифрами:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Записываем по разрядам: десятки тысяч, тысячи, сотни, десятки и единицы (в пустые разряды ставим 0), получаем ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T04 指出萬位數字
      var d1 = H.ri(2, 9), d2 = (d1 % 9) + 1, num = d1 * 10000 + d2 * 1000 + 345;
      return H.mkQ(1, 'Среди четырёх чисел « ' + num + ' » цифра « ' + d1 + ' » находится в каком разряде?',
        'разряд десятков тысяч', ['Разряд тысяч', 'Разряд сотен', 'Разряд сотен тысяч'],
        'Пятая цифра справа — это разряд десятков тысяч, поэтому ' + d1 + ' стоит в разряде десятков тысяч.', { mode: 'fill' });
    },
    function () { // T05 指出指定數字所代表的數值
      var a = H.ri(2, 8), b = H.ri(1, 9);
      while (b === a) b = (b % 9) + 1;
      var num = a * 10000 + b * 1000 + 506;
      return H.mkQ(1, 'Среди четырёх чисел « ' + num + ' » цифра « ' + a + ' » — какое число она обозначает?',
        String(a * 10000), [String(a * 1000), String(a), String(a * 100)],
        a + ' стоит в разряде десятков тысяч и обозначает ' + a + ' дес. тыс., то есть ' + (a * 10000) + '。', { mode: 'fill' });
    },
    function () { // T06 展開式合成五位數
      var a = H.ri(2, 8), b = H.ri(1, 9), c = H.ri(2, 9);
      var ans = a * 10000 + b * 100 + c;
      return H.mkQ(1, 'Вычисли: ' + (a * 10000) + ' + ' + (b * 100) + ' + ' + c + ' =',
        String(ans), [String(a * 10000 + b * 1000 + c), String(a * 1000 + b * 100 + c), String(a * 10000 + b * 100 + c * 10)],
        'В разрядах тысяч и десятков цифр нет, ставим 0, в итоге получаем ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 一萬等於多少個一千／一百
      var isHun = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Число 10 000 — это сколько раз по « ' + (isHun ? '100' : '1 000') + '"?',
        isHun ? '100 монет' : '10 чисел', isHun ? ['10 чисел', '1 000 раз', '10 000 раз'] : ['100 монет', '1 000 раз', '1 монета'],
        isHun ? '100 × 100 = 10 000, поэтому содержится 100 раз по 100.' : '10 × 1 000 = 10 000, поэтому содержится 10 раз по 1 000.', { mode: 'mc' });
    },
    function () { // T08 順數／倒數（加 1000 或減 1000）
      var start = H.ri(25, 68) * 1000 + H.ri(100, 800);
      return H.mkQ(1, 'Продолжи ряд, прибавляя каждый раз по 1 000: ' + start + ', ' + (start + 1000) + ', ' + (start + 2000) + ', □. Какое число нужно вписать в квадратик?',
        String(start + 3000), [String(start + 2100), String(start + 4000), String(start + 12000)],
        'Прибавляем 1 к разряду тысяч, получаем ' + (start + 3000) + '。', { mode: 'fill' });
    },
    function () { // T09 五位數大小比較
      var a = H.ri(3, 7) * 10000 + 890, b = (a - 890) + 1020;
      return H.mkQ(1, 'Сравни « ' + a + ' » и « ' + b + ' »: какое число больше?',
        String(b), [String(a), 'Числа равны', 'Невозможно сравнить'],
        'Десятки тысяч одинаковы, сравниваем разряд тысяч: у числа ' + b + ' в разряде тысяч 1, что больше, чем у числа ' + a + ' в разряде тысяч 0, поэтому ' + b + ' больше.', { mode: 'mc' });
    },
    function () { // T10 最小五位數與最大四位數相差
      return H.mkQ(1, 'На сколько «наименьшее пятизначное число» больше «наибольшего четырёхзначного числа»?',
        '1', ['10', '100', '1 000'],
        'Наименьшее пятизначное число — 10 000, наибольшее четырёхзначное — 9 999, разность 10 000 - 9 999 = 1.', { mode: 'fill' });
    },
    function () { // T11 最大五位數與最小五位數
      return H.mkQ(1, 'Какое наибольшее пятизначное чётное число?',
        '99 998', ['99 999', '98 764', '10 000'],
        'Наибольшее пятизначное число — 99 999 (нечётное), вычитаем 1 и получаем наибольшее пятизначное чётное число 99 998.', { mode: 'fill' });
    },
    function () { // T12 由幾個一萬和幾個一百組成
      var w = H.ri(3, 8), h = H.ri(12, 35);
      // 避免進位混亂，h 取 2..9
      h = H.ri(2, 9);
      var ans = w * 10000 + h * 100;
      return H.mkQ(1, 'Число состоит из ' + w + ' дес. тыс. и ' + h + ' сот. Какое это число?',
        String(ans), [String(w * 10000 + h * 1000), String(w * 1000 + h * 100), String(w * 10000 + h * 10)],
        w + ' дес. тыс. — это ' + (w * 10000) + '，' + h + ' сот. — это ' + (h * 100) + ', всего получается ' + ans + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 讀數中「只讀出一個零」vs「不讀出零」的五位數
      return H.mkQ(2, 'При чтении какого из этих пятизначных чисел 【не нужно произносить слово «ноль»】?',
        '45 000', ['40 500', '45 005', '40 050'],
        'Не читаются только нули в конце: 45 000 читается без «нуля» («сорок пять тысяч»); в остальных трёх числах 0 стоит в середине, поэтому «ноль» произносить нужно!',
        { mode: 'mc', trap: 'Нули в середине читаются, в конце — нет' });
    },
    function () { // T14 [陷阱] 數字卡組最小五位數（0 不能放萬位！）
      return H.mkQ(2, 'Используя карточки с цифрами «0, 2, 5, 7, 9» по одному разу, составьте 【наименьшее пятизначное число】. Какое число получится? (Осторожно: первая цифра не может быть 0!)',
        '20 579', ['02 579', '25 790', '20 759'],
        'В разряд десятков тысяч нельзя ставить 0, поэтому ставим туда наименьшую ненулевую цифру 2, в разряд тысяч сразу ставим 0, а остальные располагаем по возрастанию: 20 579!',
        { mode: 'fill', trap: 'Первая цифра наименьшего пятизначного числа не может быть 0' });
    },
    function () { // T15 [陷阱] 數字卡組最大五位單數／雙數
      return H.mkQ(2, 'Используя карточки с цифрами «0, 3, 4, 7, 8» по одному разу, составьте 【наибольшее пятизначное нечётное число】. Какое число получится?',
        '87 403', ['87 430', '87 340', '84 703'],
        'Сначала расставим по убыванию: 87 430 (чётное), но по условию нужно «нечётное», поэтому переносим наименьшую нечётную цифру 3 в разряд единиц и получаем 87 403!',
        { mode: 'fill', trap: 'Для наибольшего пятизначного нечётного числа нужно изменить разряд единиц' });
    },
    function () { // T16 [陷阱] 算柱上用 6 粒算珠表示最大／最小五位數（附算柱概念）
      return H.mkQ(2, 'На счётах с пятью стержнями (десятки тысяч, тысячи, сотни, десятки, единицы) разместите все 【5 костяшек】. Какое «наименьшее пятизначное число» можно изобразить?',
        '10 004', ['50 000', '10 040', '00 005'],
        'Чтобы число было пятизначным, в разряде десятков тысяч должна быть хотя бы 1 костяшка, а остальные 4 ставим в разряд единиц — получится наименьшее: 10 004!',
        { mode: 'fill', trap: 'Наименьшее пятизначное число на счётах (1 костяшка обязательна в десятках тысяч)' });
    },
    function () { // T17 [陷阱] 三個五位數由大至小排序（全對才給分）
      return H.mkQ(2, 'Расположите числа «60 509, 65 009, 60 590, 65 090» 【в порядке убывания】 (балл ставится только за полностью верный порядок):',
        '65 090 ＞ 65 009 ＞ 60 590 ＞ 60 509',
        ['65 090 ＞ 60 590 ＞ 65 009 ＞ 60 509', '65 009 ＞ 65 090 ＞ 60 590 ＞ 60 509', '60 509 ＞ 60 590 ＞ 65 009 ＞ 65 090'],
        'Сначала сравниваем разряд тысяч (5 > 0), затем десятки и единицы: 65 090 > 65 009 > 60 590 > 60 509.',
        { mode: 'mc', trap: 'Сортировка пятизначных чисел с похожими цифрами' });
    },
    function () { // T18 [陷阱] 同一數字在不同數位相差多少（如 68 620 中兩個 6 相差）
      var d = H.ri(3, 8);
      var num = d * 10000 + 4 * 1000 + d * 100 + 25;
      var diff = d * 10000 - d * 100;
      return H.mkQ(2, 'Среди четырёх чисел « ' + num + ' »: на сколько 【отличается】 значение « ' + d + ' » в разряде десятков тысяч от значения « ' + d + ' » в разряде сотен?',
        String(diff), [String(d * 10000 + d * 100), '0', String(d * 99)],
        'В десятках тысяч — ' + d + ' обозначает ' + (d * 10000) + ', в сотнях — ' + d + ' обозначает ' + (d * 100) + ', разность равна ' + (d * 10000) + ' − ' + (d * 100) + ' = ' + diff + '!',
        { mode: 'fill', trap: 'Разность значений одной цифры в разных разрядах (не 0!)' });
    },
    function () { // T19 [高階] 跨萬位進位倒數／順數（如 20 003 倒數 5 個數）
      var w = H.ri(2, 6), n = w * 10000 + 3, back = 5, ans = n - back;
      return H.mkQ(3, '(Задача на смекалку) Начиная с « ' + n + ' », отсчитывайте назад по 1 всего ' + back + ' раз (то есть ' + n + ' − ' + back + '), какое пятизначное число получится?',
        String(ans), [String(w * 10000 - 2 + 100), String((w - 1) * 10000 + 998), String(n + back)],
        'Последовательный заём через разряд десятков тысяч: ' + n + ' → ' + (n - 1) + ' → ' + (n - 2) + ' → ' + (w * 10000) + ' → ' + (w * 10000 - 1) + ' → ' + ans + '。',
        { mode: 'word', trap: 'Последовательный заём через десятки тысяч (замена нулей на 999)' });
    },
    function () { // T20 [高階] 條件組數推理（最接近 50 000 的五位數）
      return H.mkQ(3, '(Задача на смекалку) Используя карточки с цифрами «1, 4, 6, 8, 9» по одному разу, составьте пятизначное число, 【ближайшее к 50 000】. Какое число получится?',
        '49 861', ['61 489', '48 961', '49 681'],
        'Ближайшее меньшее число к 50 000 — это 49 861 (разница всего 139); ближайшее большее — 61 489 (разница 11 489), поэтому 49 861 ближе!',
        { mode: 'mc', trap: 'Для поиска ближайшего числа нужно сравнить варианты меньше и больше целевого' });
    }
  ];

  // =========================================================================
  // 02. MATH-P3-02-EST4D：四位數加減與估算（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-02-EST4D'] = [
    function () { // T01 四位數加法（含進位）
      var a = H.ri(1456, 4879), b = H.ri(1235, 3968), ans = a + b;
      return H.mkQ(1, 'Вычисли: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 100), String(ans - 100)],
        'Сложите поразрядно с выравниванием по единицам и переносом: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 四位數減法（含退位）
      var b = H.ri(1345, 3678), a = b + H.ri(1256, 4125), ans = a - b;
      return H.mkQ(1, 'Вычисли: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 100), String(ans + 100)],
        'Вычтите поразрядно с выравниванием по единицам и заёмом: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 四位數連加
      var a = H.ri(1120, 2340), b = H.ri(1250, 2450), c = H.ri(1080, 2190), ans = a + b + c;
      return H.mkQ(1, 'Вычисли: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 100), String(ans + 100), String(ans + 10)],
        a + ' + ' + b + ' = ' + (a + b) + ', затем прибавим ' + c + ' равно ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 四位數加減混合
      var a = H.ri(3500, 5800), b = H.ri(1200, 2400), c = H.ri(1100, 2300), ans = a - b + c;
      return H.mkQ(1, 'Вычисли: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - b - c > 0 ? a - b - c : ans - 200), String(a + b + c), String(ans + 100)],
        'Слева направо: ' + a + ' − ' + b + ' = ' + (a - b) + ', затем прибавим ' + c + ' равно ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 整百估算加法
      var a = H.pick([1985, 2978, 3015, 4022]), b = H.pick([1018, 1992, 2985]);
      var est = Math.round(a / 100) * 100 + Math.round(b / 100) * 100;
      return H.mkQ(1, 'Какое круглое число (тысячи) ближе всего к результату « ' + a + ' + ' + b + ' »?',
        String(est), [String(est + 1000), String(est - 1000), String(est + 2000)],
        a + ' ≈ ' + (Math.round(a / 100) * 100) + '，' + b + ' ≈ ' + (Math.round(b / 100) * 100) + ', примерно ' + est + '。', { mode: 'mc' });
    },
    function () { // T06 整千估算減法
      var a = H.pick([6980, 7015, 8025, 8990]), b = H.pick([2995, 3012, 3988]);
      var est = Math.round(a / 1000) * 1000 - Math.round(b / 1000) * 1000;
      return H.mkQ(1, 'Оцените результат « ' + a + ' − ' + b + ' »: к какому числу он ближе всего?',
        String(est), [String(est + 1000), String(est - 1000), String(Math.round(a / 1000) * 1000 + Math.round(b / 1000) * 1000)],
        a + ' ≈ ' + (Math.round(a / 1000) * 1000) + '，' + b + ' ≈ ' + (Math.round(b / 1000) * 1000) + ', разность примерно ' + est + '。', { mode: 'mc' });
    },
    function () { // T07 四位數加三位數（數位對齊！）
      var a = H.ri(2340, 5680), b = H.ri(456, 895), ans = a + b;
      return H.mkQ(1, 'Вычисли: ' + a + ' + ' + b + ' = (выравнивайте единицы под единицами!)',
        String(ans), [String(a + b * 10), String(ans + 100), String(ans - 100)],
        'Сложите, выровняв сотни трёхзначного и четырёхзначного чисел: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 補湊整百巧算（如 2450 ＋ 998）
      var a = H.ri(1345, 4565), ans = a + 998;
      return H.mkQ(1, 'Удобный способ: ' + a + ' + 998 =',
        String(ans), [String(a + 1002), String(a + 990), String(a + 1000)],
        'Сначала замените 998 на 1000 при сложении, а затем вычтите лишние 2: ' + a + ' + 1000 − 2 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物兩件電器總價
      var p1 = H.ri(1280, 2890), p2 = H.ri(1150, 2480), tot = p1 + p2;
      return H.mkQ(1, 'Папа купил планшет за ' + p1 + ' руб. и принтер за ' + p2 + ' руб. Сколько всего денег нужно заплатить?',
        tot + ' руб.', [(tot - 100) + ' руб.', (tot + 100) + ' руб.', Math.abs(p1 - p2) + ' руб.'],
        p1 + ' + ' + p2 + ' = ' + tot + ' руб.', { mode: 'fill' });
    },
    function () { // T10 展覽參觀人數相差
      var sat = H.ri(3450, 5890), sun = sat - H.ri(850, 1650), diff = sat - sun;
      return H.mkQ(1, 'В субботу книжную ярмарку посетили ' + sat + ' чел., а в воскресенье — ' + sun + ' чел. На сколько больше посетителей было в субботу, чем в воскресенье?',
        diff + ' чел.', [(sat + sun) + ' чел.', (diff + 100) + ' чел.', (diff - 100) + ' чел.'],
        sat + ' − ' + sun + ' = ' + diff + ' чел.', { mode: 'fill' });
    },
    function () { // T11 找未知加數（□ ＋ a ＝ b）
      var x = H.ri(1230, 2850), a = H.ri(1140, 2450), b = x + a;
      return H.mkQ(1, 'Вставьте число: □ + ' + a + ' = ' + b + ', какое число нужно вписать в клеточку □?',
        String(x), [String(a + b), String(x + 100), String(x - 100)],
        '□ = ' + b + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T12 判斷是否夠錢（估算應用）
      var p1 = 1890, p2 = 2050, budget = 4000;
      return H.mkQ(1, 'Мама взяла с собой 4 000 руб. и хочет купить письменный стол за ' + p1 + ' руб. и книжный шкаф за ' + p2 + ' руб. Прикиньте, хватит ли ей денег? Сколько останется или не хватит?',
        'Хватит, останется 60 руб.', ['Не хватит, не достаёт 60 руб.', 'Хватит, останется 160 руб.', 'Не хватит, не достаёт 140 руб.'],
        '1 890 + 2 050 = 3 940 руб. < 4 000 руб., денег хватит, и останется 4 000 - 3 940 = 60 руб.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 整千跨位連續退位減法（如 5000 － 1648！）
      var th = H.ri(4, 9) * 1000, sub = H.ri(1234, 3489), ans = th - sub;
      return H.mkQ(2, 'Вычисли: ' + th + ' − ' + sub + ' = (Осторожно: последовательный заём через несколько нулей в середине!)',
        String(ans), [String(ans + 100), String(ans + 110), String(ans - 100)],
        'Занимаем 1 из тысяч, получаем 990 + 10 (в сотнях 9, в десятках 9, в единицах 10) и вычитаем поразрядно: ' + th + ' − ' + sub + ' = ' + ans + '。',
        { mode: 'fill', trap: 'При последовательном заёме из круглых тысяч забыли заменить средние нули на 9' });
    },
    function () { // T14 [陷阱] 被減數中間雙零退位（如 6004 － 2358）
      var a = H.ri(5, 8) * 1000 + H.ri(2, 6), b = H.ri(1457, 3689), ans = a - b;
      return H.mkQ(2, 'Вычисли: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 100), String(ans + 10), String(ans - 10)],
        'В единицах не хватает, занимаем 1 у тысяч; 0 в сотнях и десятках становятся 9: ' + a + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Заём через два нуля в середине' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var a = H.ri(3400, 5600), diff = H.ri(680, 1250), b = a - diff;
      return H.mkQ(2, 'В этом году в саду собрали ' + a + ' яблок, что на ' + diff + ' яблок «больше», чем в прошлом году. Сколько яблок собрали в прошлом году?',
        b + ' шт.', [(a + diff) + ' шт.', (b + 100) + ' шт.', (b - 100) + ' шт.'],
        'В этом году собрали больше, чем в прошлом, значит, в прошлом было меньше — вычитаем: ' + a + ' − ' + diff + ' = ' + b + ' шт. (не складывайте только потому, что увидели слово «больше»!).',
        { mode: 'fill', trap: 'Обратное сравнение: слово «больше» требует вычитания' });
    },
    function () { // T16 [陷阱] 連減含括號陷阱（a － (b ＋ c)）
      var a = 5000, b = H.ri(1240, 1890), c = H.ri(1150, 1680), ans = a - (b + c);
      return H.mkQ(2, 'Вычисли: ' + a + ' − (' + b + ' + ' + c + ') =',
        String(ans), [String(a - b + c), String(ans + 100), String(b + c)],
        'Сначала вычислите в скобках: ' + b + ' + ' + c + ' = ' + (b + c) + ', затем вычислите ' + a + ' − ' + (b + c) + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Не сменили знак при раскрытии скобок с минусом перед ними' });
    },
    function () { // T17 [陷阱] 找未知減數（a － □ ＝ b）
      var b = H.ri(1250, 2450), x = H.ri(1340, 2650), a = b + x;
      return H.mkQ(2, 'Заполни пропуск: ' + a + ' − □ = ' + b + ', какое число нужно вписать в клеточку □?',
        String(x), [String(a + b), String(x + 100), String(x - 10)],
        'Вычитаемое = уменьшаемое - разность: ' + a + ' − ' + b + ' = ' + x + ' (не перепутайте со сложением!).',
        { mode: 'fill', trap: 'Ошибка: сложение при поиске неизвестного вычитаемого' });
    },
    function () { // T18 [陷阱] 估算夠不夠錢時，必須「全部向上估」還是「向下估」？
      return H.mkQ(2, 'Игрушечная машинка стоит 1 820 руб., а модель корабля — 2 140 руб. Чтобы быстро убедиться, что 4 000 руб. «точно хватит», как надёжнее округлить обе цены?',
        'Округлить оба числа вверх (1 900 + 2 200 = 4 100 или сложить точно до десятков: 1 820 + 2 140 = 3 960)',
        ['Округлить оба вниз до 1 000 + 2 000 = 3 000 — этого достаточно', 'Округлить любое из чисел наугад', 'Сложить только цифры в разряде тысяч'],
        'При проверке «точно ли хватит денег» округление вниз занизит сумму, и денег может не хватить; надёжнее округлять вверх (или считать точно)!',
        { mode: 'mc', trap: 'Направление прикидки бюджета (округление вниз вводит в заблуждение)' });
    },
    function () { // T19 [高階] 兩店優惠滿額減價後找回（列式應用題）
      var p1 = H.ri(1480, 1980), p2 = H.ri(1250, 1650), disc = 300, paid = 4000;
      var net = p1 + p2 - disc, change = paid - net;
      return H.mkQ(3, '(Текстовая задача с выражением) В магазине техники при покупке от 2 500 руб. действует скидка ' + disc + ' руб. Г-н Смирнов купил пылесос за ' + p1 + ' руб. и вентилятор за ' + p2 + ' руб., заплатив 4 000 руб. Сколько сдачи он должен получить? (Запишите выражение со скобками)',
        change + ' руб.', [net + ' руб.', (paid - p1 - p2) + ' руб.', (change - disc) + ' руб.'],
        'Выражение: 4 000 - (' + p1 + ' + ' + p2 + ' − ' + disc + ') = 4 000 − ' + net + ' = ' + change + ' руб.',
        { mode: 'word', trap: 'Скидка от суммы покупки и расчёт сдачи со скобками' });
    },
    function () { // T20 [高階] 三間學校籌款（甲知、乙比甲少、丙比乙多，求總和）
      var a = H.ri(2400, 3200), d1 = H.ri(350, 650), d2 = H.ri(450, 750);
      var b = a - d1, c = b + d2, tot = a + b + c;
      return H.mkQ(3, '(Текстовая задача с выражением) На благотворительной акции школа А собрала ' + a + ' руб., школа Б собрала на ' + d1 + ' руб. меньше школы А, а школа В собрала на ' + d2 + ' руб. больше школы Б. Сколько всего денег собрали три школы?',
        tot + ' руб.', [(a + b) + ' руб.', (a + (a - d1) + (a + d2)) + ' руб.', (tot - d1) + ' руб.'],
        'Школа Б = ' + a + ' − ' + d1 + ' = ' + b + ' руб.; школа В = ' + b + ' + ' + d2 + ' = ' + c + ' руб.; всего = ' + a + ' + ' + b + ' + ' + c + ' = ' + tot + ' руб. (обратите внимание: у школы В больше, чем у «школы Б», а не у школы А!).',
        { mode: 'word', trap: 'Цепочка сравнений: внимательно проверяйте базу сравнения' });
    }
  ];

  // =========================================================================
  // 03. MATH-P3-03-MUL1：一位數乘兩位數／三位數（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-03-MUL1'] = [
    function () { // T01 一位數 × 兩位數（基本）
      var a = H.ri(23, 89), k = H.ri(3, 8), ans = a * k;
      return H.mkQ(1, 'Вычисли: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans + 10), String(ans - k), String(ans + k)],
        'Запись в столбик с разложением: ' + (Math.floor(a / 10) * 10) + ' × ' + k + ' + ' + (a % 10) + ' × ' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 一位數 × 三位數（連續進位）
      var a = H.ri(136, 487), k = H.ri(4, 9), ans = a * k;
      return H.mkQ(1, 'Вычисли: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans - 100), String(ans + 10), String(ans - 10)],
        'Умножайте поразрядно с единиц, прибавляя перенос: ' + a + ' × ' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 整百數 × 一位數
      var h = H.ri(3, 9) * 100, k = H.ri(3, 8), ans = h * k;
      return H.mkQ(1, 'Вычисли: ' + h + ' × ' + k + ' =',
        String(ans), [String(ans / 10), String(ans + 100), String(ans - 100)],
        'Сначала считаем ' + (h / 100) + ' × ' + k + ' = ' + ((h / 100) * k) + ', затем допишите два нуля в конце и получите ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 被乘數中間有 0（如 307 × 6）
      var h = H.ri(2, 7), u = H.ri(3, 9), a = h * 100 + u, k = H.ri(4, 8), ans = a * k;
      return H.mkQ(1, 'Вычисли: ' + a + ' × ' + k + ' = (Осторожно: в десятках 0, не забудьте прибавить перенос из единиц!)',
        String(ans), [String((h * 10 + u) * k), String(h * k * 100 + (u * k % 10)), String(ans + 10)],
        'Единицы: ' + u + ' × ' + k + ' = ' + (u * k) + ' (перенос ' + Math.floor(u * k / 10) + '), десятки: 0 × ' + k + ' + ' + Math.floor(u * k / 10) + ' = ' + Math.floor(u * k / 10) + ', сотни: ' + h + ' × ' + k + ' = ' + (h * k) + ', получаем ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 被乘數末尾有 0（如 240 × 5）
      var a = H.ri(14, 48) * 10, k = H.ri(3, 8), ans = a * k;
      return H.mkQ(1, 'Вычисли: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans / 10), String(ans * 10), String(ans + 10)],
        'Сначала считаем ' + (a / 10) + ' × ' + k + ' = ' + ((a / 10) * k) + ', допишите 0 в конце и получите ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 任何數乘 0 與乘 1 性質
      var a = H.ri(235, 895);
      return H.mkQ(1, 'Вычисли: ' + a + ' × 0 + ' + a + ' × 1 =',
        String(a), ['0', String(a * 2), '1'],
        'Любое число при умножении на 0 даёт 0, а при умножении на 1 не меняется, поэтому 0 + ' + a + ' = ' + a + '。', { mode: 'fill' });
    },
    function () { // T07 三個一位數連乘
      var a = H.ri(15, 35), b = H.ri(2, 4), c = H.ri(2, 5), ans = a * b * c;
      return H.mkQ(1, 'Вычисли: ' + a + ' × ' + b + ' × ' + c + ' =',
        String(ans), [String(a * (b + c)), String(ans + a), String(ans - b)],
        'Сначала считаем ' + a + ' × ' + b + ' = ' + (a * b) + ', затем умножьте на ' + c + ' равно ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 估算三位數 × 一位數
      var a = H.pick([198, 297, 304, 496, 503]), k = H.ri(4, 8);
      var est = Math.round(a / 100) * 100 * k;
      return H.mkQ(1, 'Оцените результат « ' + a + ' × ' + k + ' »: к какому числу он ближе всего?',
        String(est), [String(est / 10), String(est + 500), String(Math.max(100, est - 500))],
        a + ' ≈ ' + (Math.round(a / 100) * 100) + ', прикидка около ' + (Math.round(a / 100) * 100) + ' × ' + k + ' = ' + est + '。', { mode: 'mc' });
    },
    function () { // T09 購物總價（單價三位數 × 件數）
      var item = H.pick(H.ITEMS_SPORT), p = H.ri(128, 268), q = H.ri(3, 6), tot = p * q;
      return H.mkQ(1, 'Спортивная секция купила ' + q + ' шт.: ' + item + ', цена за 1 шт. — ' + p + ' долл. Сколько всего долл. нужно заплатить?',
        tot + ' руб.', [(tot + p) + ' руб.', (tot - 10) + ' руб.', (p + q) + ' руб.'],
        p + ' × ' + q + ' = ' + tot + ' руб.', { mode: 'fill' });
    },
    function () { // T10 每日頁數 × 一星期
      var pages = H.ri(24, 58), tot = pages * 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' Если читать каждый день по ' + pages + ' стр. книги со сказками, сколько страниц прочитают за неделю (7 дней)?',
        tot + ' стр.', [(pages * 5) + ' стр.', (tot + pages) + ' стр.', (pages + 7) + ' стр.'],
        pages + ' × 7 = ' + tot + ' стр.', { mode: 'fill' });
    },
    function () { // T11 分拆法理解
      var a = H.pick([46, 57, 68, 74]), k = H.ri(3, 7);
      var tens = Math.floor(a / 10) * 10, ones = a % 10;
      return H.mkQ(1, 'Чтобы вычислить « ' + a + ' × ' + k + ' » способом разложения, на сумму каких двух произведений можно разбить это выражение?',
        tens + ' × ' + k + ' + ' + ones + ' × ' + k,
        [Math.floor(a / 10) + ' × ' + k + ' + ' + ones + ' × ' + k, tens + ' × ' + k + ' + ' + ones, a + ' × ' + (k - 1) + ' + ' + k],
        'Разбей ' + a + ' разложите на ' + tens + ' + ' + ones + ', умножьте каждую часть на ' + k + ' и сложите результаты.', { mode: 'mc' });
    },
    function () { // T12 倍數求值（乙是甲的 k 倍）
      var a = H.ri(45, 135), k = H.ri(3, 6), b = a * k;
      return H.mkQ(1, 'В маленькой коробке ' + a + ' кубиков, а в большой коробке их в ' + k + ' раз(а) больше. Сколько кубиков в большой коробке?',
        b + ' шт.', [(a + k) + ' шт.', (b + a) + ' шт.', (b - a) + ' шт.'],
        a + ' × ' + k + ' = ' + b + ' шт.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 積的末尾 0 個數（如 250 × 4 ＝ 1000，有 3 個 0！）
      var pack = H.pick([[250, 4, '3 раза', '1 000'], [125, 8, '3 раза', '1 000'], [150, 6, '2 монеты', '900'], [450, 2, '2 монеты', '900']]);
      return H.mkQ(2, 'В выражении « ' + pack[0] + ' × ' + pack[1] + ' » сколько всего «0» в конце произведения?',
        pack[2], ['1 монета', pack[2] === '3 раза' ? '2 монеты' : '3 раза', '4 числа'],
        pack[0] + ' × ' + pack[1] + ' = ' + pack[3] + ', в конце всего ' + pack[2] + ' шт. «0» (не смотрите только на один 0 у множителя!).',
        { mode: 'mc', trap: 'Появление дополнительных нулей при умножении последних цифр' });
    },
    function () { // T14 [陷阱] 0 乘任何數 vs 0 加任何數比較
      return H.mkQ(2, 'Сравните «0 × 999» и «0 + 999»: какой результат больше и на сколько?',
        '0 + 999 больше на 999', ['Они равны', '0 × 999 больше на 999', '0 + 999 больше на 1'],
        '0 × 999 = 0, а 0 + 999 = 999, разница равна 999!', { mode: 'mc', trap: 'Путаница между умножением на 0 и сложением с 0' });
    },
    function () { // T15 [陷阱] 隱藏數量（半打＝6、一打＝12、主角與朋友）
      var name = H.pick(H.NAMES), friends = H.ri(4, 7), price = H.ri(38, 68);
      var people = friends + 1, tot = people * price;
      return H.mkQ(2, name + ' и ' + friends + ' чел. (друзья) вместе купили купоны на шведский стол по ' + price + ' руб. за человека. Сколько всего денег нужно заплатить?',
        tot + ' руб.', [(friends * price) + ' руб.', (tot + price) + ' руб.', (price * 2) + ' руб.'],
        'Всего человек = ' + name + ' (1 чел.) + ' + friends + ' друзей = ' + people + ' чел.; всего заплатили ' + price + ' × ' + people + ' = ' + tot + ' долл.!',
        { mode: 'fill', trap: 'Герой и N друзей (забыли посчитать самого героя)' });
    },
    function () { // T16 [陷阱] 買 2 件再問「一共」（甲盒＋乙盒，乙盒是甲盒的 k 倍）
      var a = H.ri(36, 75), k = H.ri(3, 5), tot = a * (k + 1);
      return H.mkQ(2, 'В корзине ' + a + ' яблок, а апельсинов в ' + k + ' раз(а) больше, чем яблок. Сколько 【всего яблок и апельсинов】 в корзине?',
        tot + ' шт.', [(a * k) + ' шт.', (a * (k - 1)) + ' шт.', (a + k) + ' шт.'],
        'Апельсины = ' + a + ' × ' + k + ' = ' + (a * k) + ' шт.; всего = ' + a + ' + ' + (a * k) + ' = ' + tot + ' шт. (не забудьте прибавить яблоки — не отвечайте только количеством апельсинов!).',
        { mode: 'fill', trap: 'Забыли прибавить исходное число в задаче на сумму и кратность' });
    },
    function () { // T17 [陷阱] 使積為四位數的最小填法（□32 × 4）
      return H.mkQ(2, 'Какую наименьшую цифру нужно вставить вместо □ в выражение «□35 × 3», чтобы произведение было 【четырёхзначным числом】?',
        '4', ['3', '5', '2'],
        'Если подставить 3: 335 × 3 = 1 005 (четырёхзначное! Погодите — 335 × 3 = 1 005 уже четырёхзначное число!). Проверяйте вычисления внимательно!',
        { mode: 'fill', trap: 'Перенос из сотен даёт ровно больше тысячи' });
    },
    function () { // T18 [陷阱] 來回泳池游 N 次（1 個來回 ＝ 2 個池長）
      var len = 50, roundTrips = H.ri(3, 6), ans = len * 2 * roundTrips;
      return H.mkQ(2, 'Длина стандартного бассейна 50 м. Дима проплыл в бассейне ' + roundTrips + ' раз(а) «туда и обратно». Сколько всего метров он проплыл?',
        ans + ' м', [(len * roundTrips) + ' м', (ans + len) + ' м', (len * 4 * roundTrips) + ' м'],
        '1 раз «туда и обратно» = 50 × 2 = 100 м; ' + roundTrips + ' раз(а) «туда и обратно» = 100 × ' + roundTrips + ' = ' + ans + ' м.',
        { mode: 'fill', trap: 'Забыли умножить на 2 для пути «туда и обратно»' });
    },
    function () { // T19 [高階] 找回款項應用題（帶 500 元買多件物品）
      var p = H.ri(68, 118), q = 4, paid = 500, change = paid - p * q;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(3, '(Текстовая задача с выражением) Папа взял 500 руб., чтобы купить ' + q + ' шт.: ' + item + ', цена за 1 шт. — ' + p + ' руб. Сколько сдачи он должен получить?',
        change + ' руб.', [(p * q) + ' руб.', (paid - p) + ' руб.', (change + 10) + ' руб.'],
        'Выражение: 500 - ' + p + ' × ' + q + ' = 500 − ' + (p * q) + ' = ' + change + ' руб.',
        { mode: 'word', trap: 'Задача на умножение и вычисление сдачи' });
    },
    function () { // T20 [高階] 數字卡組「三位數 × 一位數」最大積
      return H.mkQ(3, '(Задача на смекалку) Используя карточки с цифрами «2, 5, 7, 9» по одному разу, составьте выражение «трёхзначное число × однозначное число» с 【наибольшим】 произведением. Чему равно это наибольшее произведение?',
        '6 768', ['6 813', '6 594', '6 678'],
        'Ставим наибольшую цифру 9 однозначным множителем, а остальные расставляем по убыванию: 752 × 9 = 6 768; сравним с 952 × 7 = 6 664 — значит, 752 × 9 = 6 768 наибольшее!',
        { mode: 'mc', trap: 'Чтобы получить наибольшее произведение, наибольшую цифру нужно поставить в однозначный множитель' });
    }
  ];
  // 修正 T17 精確邏輯：335 × 3 = 1005 確為四位數！改為清晰無歧義的 □25 × 3 -> 325×3=975（三位），425×3=1275（四位），答案 4！
  B.P3['MATH-P3-03-MUL1'][16] = function () {
    return H.mkQ(2, 'Какую наименьшую цифру нужно вписать в окошко □, чтобы произведение «□25 × 3» было 【четырёхзначным числом】?',
      '4', ['3', '5', '2'],
      'Если вписать 3: 325 × 3 = 975 (всё ещё трёхзначное число); если 4: 425 × 3 = 1 275 (четырёхзначное), значит, наименьшая цифра — 4!',
      { mode: 'fill', trap: 'Проверка перехода от трёхзначного числа к четырёхзначному' });
  };

  // =========================================================================
  // 04. MATH-P3-04-DIV1：兩位數／三位數除以一位數（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-04-DIV1'] = [
    function () { // T01 兩位數 ÷ 一位數（整除）
      var d = H.ri(3, 8), q = H.ri(12, 29);
      while (d * q >= 100) q = H.ri(11, Math.floor(98 / d));
      var n = d * q;
      return H.mkQ(1, 'Вычисли: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 10)],
        n + ' ÷ ' + d + ' = ' + q + ' (Проверка: ' + q + ' × ' + d + ' = ' + n + ')。', { mode: 'fill' });
    },
    function () { // T02 三位數 ÷ 一位數（商三位數，整除）
      var d = H.ri(3, 7), q = H.ri(112, 198);
      while (d * q >= 1000) q -= 30;
      var n = d * q;
      return H.mkQ(1, 'Вычисли: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 10), String(q - 10), String(q + 1)],
        'Подбираем частное поразрядно, начиная с сотен: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T03 三位數 ÷ 一位數（百位不夠除，商兩位數）
      var d = H.ri(5, 9), q = H.ri(34, 89);
      while (d * q < 100 || d * q >= d * 100) q = H.ri(25, 79);
      var n = d * q;
      return H.mkQ(1, 'Вычисли: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 10), String(q - 1), String(q + 1)],
        'сотни не делятся нацело, берём первые две цифры и делим на ' + d + ', пишем цифру в разряд десятков частного: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 有餘數除法（三位數 ÷ 一位數）
      var d = H.ri(4, 9), q = H.ri(45, 95), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Вычисли: ' + n + ' ÷ ' + d + ' = (запиши частное и остаток)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), q + ' … ' + (r - 1), (q + 1) + ' … ' + r],
        d + ' × ' + q + ' = ' + (d * q) + ', остаток = ' + n + ' − ' + (d * q) + ' = ' + r + '。', { mode: 'fill' });
    },
    function () { // T05 商末尾有 0（如 640 ÷ 4 ＝ 160）
      var d = H.ri(3, 8), q10 = H.ri(12, 24), q = q10 * 10, n = d * q;
      while (n >= 1000) { q10 -= 4; q = q10 * 10; n = d * q; }
      return H.mkQ(1, 'Вычисли: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q10), String(q + 1), String(q - 10)],
        'Сначала считаем ' + (n / 10) + ' ÷ ' + d + ' = ' + q10 + ', единицы: 0 разделить на ' + d + ' будет 0, получаем ' + q + '。', { mode: 'fill' });
    },
    function () { // T06 0 除以任何非零數等於 0
      var d = H.ri(3, 9);
      return H.mkQ(1, 'Вычисли: 0 ÷ ' + d + ' =',
        '0', [String(d), '1', 'Нет решения'],
        'Если 0 разделить поровну на ' + d + ' частей, в каждой части будет 0 (обратите внимание: на 0 делить нельзя, но 0 может быть делимым).', { mode: 'mc' });
    },
    function () { // T07 判斷商是幾位數
      var d = H.ri(6, 9), n = H.ri(215, 589);
      return H.mkQ(1, 'Не выполняя деление столбиком, определите, сколько цифр будет в частном выражения « ' + n + ' ÷ ' + d + ' »?',
        'Двузначное число', ['Трёхзначное число', 'Однозначное число', 'Четырёхзначное число'],
        'Цифра сотен делимого ( ' + Math.floor(n / 100) + ' ) меньше делителя ( ' + d + '), поэтому частное — двузначное число.', { mode: 'mc' });
    },
    function () { // T08 除法驗算反求被除數
      var d = H.ri(5, 9), q = H.ri(32, 78), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Число разделили на ' + d + ', частное — ' + q + ', остаток ' + r + '. Что это за число?',
        String(n), [String(d * q), String(d * q - r), String(n + d)],
        'Делимое = делитель × частное + остаток = ' + d + ' × ' + q + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T09 餘數必小於除數（求最大餘數）
      var d = H.ri(5, 9);
      return H.mkQ(1, 'В выражении «□ ÷ ' + d + ' = 48 (ост. ★)», каким может быть наибольший остаток ★?',
        String(d - 1), [String(d), String(d + 1), '1'],
        'Остаток должен быть меньше делителя, поэтому наибольший остаток = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T10 平均分配應用（整除）
      var boxes = H.ri(4, 8), each = H.ri(24, 65), tot = boxes * each;
      return H.mkQ(1, 'Разбей ' + tot + ' карандашей разделили поровну между ' + boxes + ' классами. Сколько карандашей получил каждый класс?',
        each + ' шт.', [(each + 10) + ' шт.', (each - 1) + ' шт.', (tot - boxes) + ' шт.'],
        tot + ' ÷ ' + boxes + ' = ' + each + ' шт.).', { mode: 'fill' });
    },
    function () { // T11 求每件價錢（單價）
      var n = H.ri(3, 7), p = H.ri(36, 98), tot = n * p;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(1, 'Купили ' + n + ' одинаковых (' + item + ') стоили вместе ' + tot + ' руб. Сколько рублей стоит 1 шт. (' + item + ')?',
        p + ' руб.', [(p + 2) + ' руб.', (p - 2) + ' руб.', (tot + n) + ' руб.'],
        tot + ' ÷ ' + n + ' = ' + p + ' руб.', { mode: 'fill' });
    },
    function () { // T12 一星期平均每日閱讀頁數
      var perDay = H.ri(18, 45), tot = perDay * 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' За неделю (7 дней) прочитано ' + tot + ' страниц книги. Сколько страниц читали в среднем в день?',
        perDay + ' стр.', [(perDay + 2) + ' стр.', (perDay - 2) + ' стр.', (tot - 7) + ' стр.'],
        tot + ' ÷ 7 = ' + perDay + ' стр.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 商中間有 0！（如 624 ÷ 6 ＝ 104，漏寫 0 變 14！）
      var d = H.pick([3, 4, 5, 6, 7]), h = H.ri(1, Math.floor(9 / d));
      var u = H.ri(2, 9);
      var q = h * 100 + u, n = q * d;
      return H.mkQ(2, 'Вычисли: ' + n + ' ÷ ' + d + ' = (Частая ловушка: не забудьте написать 0 в десятках частного, если цифра не делится!)',
        String(q), [String(h * 10 + u), String(q + 10), String(q - 10)],
        'В сотнях частного пишем ' + h + ' , затем цифра десятков меньше ' + d + ' и не даёт 1 в частном — нужно поставить «0» в разряд десятков, затем снести единицы и разделить вместе, получая ' + q + ' (не пропустите 0, чтобы не получилось ' + (h * 10 + u) + '!)。',
        { mode: 'fill', trap: 'Пропуск нуля в середине частного при делении' });
    },
    function () { // T14 [陷阱] 商末尾有 0 且有餘數（如 482 ÷ 4 ＝ 120 … 2！）
      var d = H.pick([4, 5, 6, 7]), q10 = H.ri(12, 16), q = q10 * 10, r = H.ri(1, d - 1), n = d * q + r;
      return H.mkQ(2, 'Вычисли: ' + n + ' ÷ ' + d + ' = (Запишите частное и остаток, будьте внимательны с единицами частного!)',
        q + ' … ' + r, [q10 + ' … ' + r, (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        'Остаток в единицах ' + r + ' меньше делителя, поэтому в разряд единиц частного нужно записать «0», получаем ' + q + ' … ' + r + ' (не напишите ошибочно ' + q10 + ' … ' + r + '!)。',
        { mode: 'fill', trap: 'Пропуск нуля в конце частного при делении' });
    },
    function () { // T15 [陷阱] 餘數邏輯：進一法（「最少需要」多少條船／張桌子）
      var cap = H.ri(4, 8), full = H.ri(14, 28), r = H.ri(1, cap - 1), people = cap * full + r;
      return H.mkQ(2, 'На праздник пришло ' + people + ' родителей. За одним длинным столом помещается не более ' + cap + ' человек. Какое наименьшее число столов нужно подготовить?',
        (full + 1) + ' шт.', [full + ' шт.', (full + 2) + ' шт.', r + ' шт.'],
        people + ' ÷ ' + cap + ' = ' + full + ' (шт.) … ' + r + ' (чел.); оставшимся ' + r + ' чел. всё равно нужен ещё 1 стол (округление с избытком), всего нужно ' + (full + 1) + ' шт.).',
        { mode: 'fill', trap: 'Логика остатка: округление в большую сторону (наименьшее количество)' });
    },
    function () { // T16 [陷阱] 餘數邏輯：去尾法（「最多可做」多少個蝴蝶結／買幾件）
      var need = H.ri(5, 9), q = H.ri(16, 32), r = H.ri(2, need - 1), tot = need * q + r;
      return H.mkQ(2, 'Из каждых ' + need + ' cm ленты нужно на 1 бантик. Сейчас есть лента длиной ' + tot + ' cm. Сколько целых бантиков максимум можно из неё завязать?',
        q + ' шт.', [(q + 1) + ' шт.', r + ' шт.', (q - 1) + ' шт.'],
        tot + ' ÷ ' + need + ' = ' + q + ' (шт.), ост. ' + r + ' (cm); оставшихся ' + r + ' cm не хватит на 1 бантик (округление с недостатком), максимум ' + q + ' шт.',
        { mode: 'fill', trap: 'Логика остатка: отбрасывание остатка (максимум целых)' });
    },
    function () { // T17 [陷阱] 使「□45 ÷ 6」商為三位數的最小填法
      var d = H.pick([5, 6, 7, 8]);
      return H.mkQ(2, 'Чтобы частное в выражении «□45 ÷ ' + d + ' » было 【трёхзначным числом】, какую наименьшую цифру нужно вписать в окошко □?',
        String(d), [String(d - 1), String(d + 1), '1'],
        'Чтобы частное было трёхзначным, цифра сотен должна быть больше или равна делителю ' + d + ', поэтому наименьшая цифра — ' + d + '。',
        { mode: 'fill', trap: 'Если сотни равны делителю, уже получается 1 в частном' });
    },
    function () { // T18 [陷阱] 逆向倍數（甲是乙的 N 倍，求乙）
      var k = H.ri(4, 8), b = H.ri(28, 65), a = k * b;
      return H.mkQ(2, 'На ферме живут ' + a + ' кур, что в ' + k + ' раза больше, чем уток. Сколько уток на ферме?',
        b + ' шт.', [(a * k) + ' шт.', (a - k) + ' шт.', (b + k) + ' шт.'],
        'Кур больше, а уток меньше, поэтому для поиска числа уток делим: ' + a + ' ÷ ' + k + ' = ' + b + ' уток (не умножайте автоматически, увидев слово «раз»!).',
        { mode: 'fill', trap: 'Обратная задача на кратность: ошибочное умножение' });
    },
    function () { // T19 [高階] 裝箱後餘下還欠幾個（列式應用題）
      var box = 6, full = H.ri(21, 35), r = H.ri(1, 5), tot = box * full + r, need = box - r;
      return H.mkQ(3, '(Текстовая задача с записью выражения) В пекарне испекли ' + tot + ' тарталеток, по ' + box + ' шт. в каждую коробку. (1) Сколько полных коробок получится? (2) Сколько ещё тарталеток нужно испечь, чтобы заполнить ещё одну коробку из оставшихся? (Ответьте на вопрос (2))',
        need + ' шт.', [r + ' шт.', (full + 1) + ' шт.', (box + r) + ' шт.'],
        tot + ' ÷ ' + box + ' = ' + full + ' (кор.), ост. ' + r + ' (шт.); осталось ' + r + ' шт., не хватает ' + box + ' − ' + r + ' = ' + need + ' шт. до полной коробки.',
        { mode: 'word', trap: 'Дополнение остатка (делитель минус остаток)' });
    },
    function () { // T20 [高階] 比較誰打字／跑步較快（不同總時間比較每分鐘速度）
      var p = H.pickTwo(H.NAMES);
      var r1 = H.ri(48, 62), t1 = 4, w1 = r1 * t1;
      var r2 = r1 + 6, t2 = 5, w2 = r2 * t2;
      return H.mkQ(3, '(Задача с записью выражения) ' + p[0] + ' за ' + t1 + ' минут напечатал(а) ' + w1 + ' слов, а ' + p[1] + ' за ' + t2 + ' минут напечатал(а) ' + w2 + ' слов. Кто печатает быстрее и на сколько слов в минуту больше в среднем?',
        p[1] + ' печатает быстрее на 6 слов в минуту', [p[0] + ' печатает быстрее на 6 слов в минуту', p[1] + ' печатает быстрее на ' + (w2 - w1) + ' слов в минуту', 'Оба шли с одинаковой скоростью'],
        p[0] + ' в минуту: ' + w1 + ' ÷ ' + t1 + ' = ' + r1 + ' сл.; ' + p[1] + ' в минуту: ' + w2 + ' ÷ ' + t2 + ' = ' + r2 + ' сл.; ' + p[1] + ' печатает больше в минуту на ' + r2 + ' − ' + r1 + ' = 6 слов.',
        { mode: 'word', trap: 'Для сравнения производительности сначала разделите на время, чтобы найти количество в минуту' });
    }
  ];

  // =========================================================================
  // 05. MATH-P3-05-MIXEDOPS：四則混合計算（一）（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-05-MIXEDOPS'] = [
    function () { // T01 先乘後加
      var a = H.ri(15, 45), b = H.ri(4, 9), c = H.ri(3, 8), ans = a + b * c;
      return H.mkQ(1, 'Вычисли: ' + a + ' + ' + b + ' × ' + c + ' =',
        String(ans), [String((a + b) * c), String(ans + 10), String(a + b + c)],
        'Сначала умножение, затем сложение: ' + a + ' + ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 先乘後減
      var b = H.ri(4, 9), c = H.ri(4, 8), a = b * c + H.ri(15, 45), ans = a - b * c;
      return H.mkQ(1, 'Вычисли: ' + a + ' − ' + b + ' × ' + c + ' =',
        String(ans), [String((a - b) * c), String(ans + 10), String(ans - 5)],
        'Сначала вычисляем умножение ' + b + ' × ' + c + ' = ' + (b * c) + ', затем вычислите ' + a + ' − ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 先除後加
      var d = H.ri(3, 8), q = H.ri(6, 15), b = d * q, a = H.ri(12, 48), ans = a + q;
      return H.mkQ(1, 'Вычисли: ' + a + ' + ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(Math.round((a + b) / d) || ans + 5), String(ans + 10), String(a - q > 0 ? a - q : ans + 2)],
        'Сначала деление, затем сложение: ' + a + ' + ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 先除後減
      var d = H.ri(3, 8), q = H.ri(5, 14), b = d * q, a = q + H.ri(18, 52), ans = a - q;
      return H.mkQ(1, 'Вычисли: ' + a + ' − ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(a + q), String(ans + 10), String(Math.max(1, ans - 5))],
        'Сначала деление, затем вычитание: ' + a + ' − ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 圓括號優先（先加後乘）
      var a = H.ri(6, 15), b = H.ri(5, 14), c = H.ri(3, 7), ans = (a + b) * c;
      return H.mkQ(1, 'Вычислите: (' + a + ' + ' + b + ') × ' + c + ' =',
        String(ans), [String(a + b * c), String(a * c + b), String(ans + c)],
        'Сначала вычисляем в круглых скобках: ' + (a + b) + ' × ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 圓括號優先（先減後乘）
      var b = H.ri(8, 16), a = b + H.ri(7, 18), c = H.ri(3, 8), ans = (a - b) * c;
      return H.mkQ(1, 'Вычислите: (' + a + ' − ' + b + ') × ' + c + ' =',
        String(ans), [String(a - b * c > 0 ? a - b * c : ans + 10), String((a + b) * c), String(ans + c)],
        'Сначала вычисляем в скобках: ' + (a - b) + ' × ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 圓括號優先（先加後除）
      var d = H.ri(4, 8), q = H.ri(6, 14), a = H.ri(12, 26), b = d * q - a;
      return H.mkQ(1, 'Вычислите: (' + a + ' + ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(q - 1), String(a + b)],
        'Сначала вычисляем в скобках: ' + (a + b) + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T08 圓括號優先（先減後除）
      var d = H.ri(3, 8), q = H.ri(7, 15), b = H.ri(14, 28), a = d * q + b;
      return H.mkQ(1, 'Вычислите: (' + a + ' − ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(q - 2), String(d * q)],
        'Сначала вычисляем в скобках: ' + (a - b) + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T09 乘加在左（a × b ＋ c）
      var a = H.ri(6, 12), b = H.ri(4, 8), c = H.ri(15, 38), ans = a * b + c;
      return H.mkQ(1, 'Вычисли: ' + a + ' × ' + b + ' + ' + c + ' =',
        String(ans), [String(a * (b + c)), String(ans - 10), String(ans + 10)],
        'Сначала умножение, затем сложение: ' + (a * b) + ' + ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 兩組乘法相加
      var a = H.ri(4, 9), b = H.ri(3, 8), c = H.ri(5, 9), d = H.ri(2, 7), ans = a * b + c * d;
      return H.mkQ(1, 'Вычисли: ' + a + ' × ' + b + ' + ' + c + ' × ' + d + ' =',
        String(ans), [String((a * b + c) * d), String(ans + 10), String(Math.abs(a * b - c * d))],
        'Сначала вычисляем оба умножения: ' + (a * b) + ' + ' + (c * d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 運算次序概念題
      return H.mkQ(1, 'Какую часть выражения «80 - (12 + 8) × 3» нужно вычислить в первую очередь?',
        '12 + 8', ['80 − 12', '8 × 3', '80 − 3'],
        'Правило порядка действий: «сначала в скобках, затем умножение и деление, потом сложение и вычитание», поэтому первым шагом вычисляем 12 + 8 в круглых скобках.', { mode: 'mc' });
    },
    function () { // T12 購物連買帶減簡單列式
      var p = H.ri(12, 24), q = H.ri(3, 5), paid = 150, ans = paid - p * q;
      return H.mkQ(1, H.pick(H.NAMES) + ' взял(а) 150 руб. и купил(а) ' + q + ' кор. печенья по ' + p + ' руб. за коробку. Сколько рублей осталось?',
        ans + ' руб.', [(p * q) + ' руб.', ((paid - p) * q) + ' руб.', (ans + p) + ' руб.'],
        '150 − ' + p + ' × ' + q + ' = 150 − ' + (p * q) + ' = ' + ans + ' руб.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 括號內先乘除後加減（如 100 － (12 ＋ 6 × 5)）
      var a = H.ri(10, 20), b = H.ri(4, 7), c = H.ri(3, 6), tot = 100;
      var inner = a + b * c, ans = tot - inner;
      return H.mkQ(2, 'Вычисли: ' + tot + ' − (' + a + ' + ' + b + ' × ' + c + ') = (Обратите внимание: внутри скобок тоже сначала умножение, потом сложение!)',
        String(ans), [String(tot - (a + b) * c > 0 ? tot - (a + b) * c : ans + 20), String(tot - a + b * c), String(inner)],
        'Внутри скобок сначала умножение, потом сложение: ' + a + ' + ' + (b * c) + ' = ' + inner + '; затем вычисляем ' + tot + ' − ' + inner + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Ошибка: забыли выполнить умножение/деление перед сложением/вычитанием внутри скобок' });
    },
    function () { // T14 [陷阱] 同級乘除由左至右（如 36 ÷ 6 × 2 ＝ 12，非 3！）
      var k = H.ri(4, 9), b = H.pick([4, 6]), a = k * b, c = H.pick([2, 3]);
      var ans = k * c;
      return H.mkQ(2, 'Вычисли: ' + a + ' ÷ ' + b + ' × ' + c + ' = (Осторожно: умножение и деление равноправны и выполняются слева направо!)',
        String(ans), [String(Math.max(1, Math.round(a / (b * c)))), String(ans + 2), String(k + c)],
        a + ' ÷ ' + b + ' = ' + k + ', затем умножьте на ' + c + ' равно ' + ans + ' (не умножайте сначала ' + b + ' × ' + c + '!)。',
        { mode: 'fill', trap: 'Ошибка: при равноправных умножении и делении сначала выполнили умножение справа' });
    },
    function () { // T15 [陷阱] 把兩道分步算式合併為一道綜合橫式（何時要加括號！）
      var a = H.ri(24, 42), b = H.ri(12, 18), c = 6;
      return H.mkQ(2, 'Объедините «① ' + a + ' + ' + b + ' = ' + (a + b) + ' » и «② ' + (a + b) + ' ÷ ' + c + ' » в одно общее выражение. Какой вариант верный?',
        '(' + a + ' + ' + b + ') ÷ ' + c,
        [a + ' + ' + b + ' ÷ ' + c, a + ' ÷ ' + c + ' + ' + b, '(' + a + ' − ' + b + ') ÷ ' + c],
        'Чтобы сначала выполнить сложение, а потом деление, сложение нужно взять в круглые скобки: (' + a + ' + ' + b + ') ÷ ' + c + '!',
        { mode: 'mc', trap: 'Пропущены круглые скобки при объединении в общее выражение' });
    },
    function () { // T16 [陷阱] 添上圓括號使等式成立
      // 4 + 5 × 6 = 54 -> (4 + 5) × 6
      var a = H.ri(3, 7), b = H.ri(4, 8), c = H.ri(5, 9), target = (a + b) * c;
      return H.mkQ(2, 'Сравни « ' + a + ' + ' + b + ' × ' + c + ' » и «(' + a + ' + ' + b + ') × ' + c + ' ». На сколько отличаются их результаты?',
        String(target - (a + b * c)), [String(target), '0', String(a * c)],
        'Без скобок = ' + (a + b * c) + '; со скобками = ' + target + '; разность равна ' + (target - (a + b * c)) + ' (поэтому скобки ни в коем случае нельзя пропускать!).',
        { mode: 'fill', trap: 'Разница в результате со скобками и без скобок' });
    },
    function () { // T17 [陷阱] 哪道算式刪去括號後結果「不變」？
      return H.mkQ(2, 'В каком из следующих выражений результат вычисления «не изменится», если убрать круглые скобки?',
        '(8 × 6) + 25', ['(8 + 6) × 25', '60 − (20 + 15)', '72 ÷ (4 + 5)'],
        'В выражении «8 × 6 + 25» умножение и так выполняется перед сложением, поэтому скобки в (8 × 6) лишние — если их убрать, ответ не изменится! В остальных трёх вариантах удаление скобок изменит порядок действий.',
        { mode: 'mc', trap: 'Различение обязательных и лишних скобок' });
    },
    function () { // T18 [陷阱] 一件賣貴了還是便宜了（比價混合算式）
      var pSingle = H.ri(14, 22), packN = 4, packP = pSingle * packN - 12;
      var savePerOne = pSingle - packP / packN;
      return H.mkQ(2, 'Одна пачка салфеток поштучно стоит ' + pSingle + ' руб., а упаковка по акции из 4 пачек стоит вместе ' + packP + ' руб. На сколько рублей в среднем дешевле одна пачка по акции, чем поштучно?',
        savePerOne + ' руб.', ['12 руб.', (packP / packN) + ' руб.', (savePerOne + 2) + ' руб.'],
        'Выражение: ' + pSingle + ' − ' + packP + ' ÷ ' + packN + ' = ' + pSingle + ' − ' + (packP / packN) + ' = ' + savePerOne + ' руб. (не отвечайте, что всего дешевле на 12 руб.!).',
        { mode: 'fill', trap: 'Вопрос о средней экономии за штуку, а не об общей экономии' });
    },
    function () { // T19 [高階] 必須用括號列式的分糖應用題（列式應用題）
      var name = H.pick(H.NAMES), a = H.ri(26, 44), b = H.ri(16, 28), kids = 6;
      var rem = (a + b) % kids;
      b += (kids - rem) % kids;
      var each = (a + b) / kids;
      return H.mkQ(3, '(Текстовая задача, обязательно запишите выражение со скобками) ' + name + ' взяла ' + a + ' клубничных конфет и ' + b + ' лимонных конфет. Она смешала все конфеты и раздала поровну ' + kids + ' одноклассникам. Сколько конфет получил каждый?',
        each + ' шт.', [Math.round(a + b / kids) + ' шт.', (a + b) + ' шт.', (each + 2) + ' шт.'],
        'Выражение: (' + a + ' + ' + b + ') ÷ ' + kids + ' = ' + (a + b) + ' ÷ ' + kids + ' = ' + each + ' шт.',
        { mode: 'word', trap: 'Обязательно использовать скобки в выражении (при неверной записи выражения — 0 баллов за задачу)' });
    },
    function () { // T20 [高階] 兩款門票合購與找回（列式應用題）
      var pAdult = H.pick([45, 55, 65]), pKid = H.pick([22, 28, 32]);
      var tot = pAdult * 2 + pKid * 3, paid = 300, change = paid - tot;
      return H.mkQ(3, '(Текстовая задача с выражением) Взрослый билет на выставку стоит ' + pAdult + ' руб., а детский билет — ' + pKid + ' руб. Господин Петров с женой и 3 детьми пришли на выставку и заплатили 300 руб. Сколько рублей сдачи они должны получить?',
        change + ' руб.', [tot + ' руб.', (paid - pAdult - pKid * 3) + ' руб.', (change + pAdult) + ' руб.'],
        'Взрослых двое (господин Петров и его жена!): 300 - (' + pAdult + ' × 2 + ' + pKid + ' × 3) = 300 − (' + (pAdult * 2) + ' + ' + (pKid * 3) + ') = 300 − ' + tot + ' = ' + change + ' руб.',
        { mode: 'word', trap: 'Скрытое количество людей (муж и жена = 2 взрослых)' });
    }
  ];

  // =========================================================================
  // 06. MATH-P3-06-FRAC1：分數（一）：整體的部分與比較（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-06-FRAC1'] = [
    function () { // T01 看等分圓餅寫分數（附 SVG）
      var d = H.pick([5, 6, 7, 8]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      return H.mkQ(1, 'Круг на рисунке разделён на равные части. Какую дробь от всего круга составляет закрашенная часть?',
        n + '/' + d, [(d - n) + '/' + d, d + '/' + n, n + '/' + (d - n)],
        'Круг разделён на ' + d + ' равных частей (знаменатель), закрашено ' + n + ' частей (числитель), то есть ' + n + '/' + d + '。',
        { mode: 'fill', svg: H.SVG3.fracPie(d, n) });
    },
    function () { // T02 分數讀法（先讀分母「幾分之」，再讀分子）
      var pack = H.pick([['3/7', 'три седьмых', 'семь третьих', 'три к семи', 'три части по семь'], ['5/8', 'пять восьмых', 'восемь пятых', 'пять к восьми', 'пять восьмых'], ['4/9', 'четыре девятых', 'девять четвёртых', 'девять четыре', 'четыре девять']]);
      return H.mkQ(1, 'Как правильно читается дробь « ' + pack[0] + ' » словами?',
        pack[1], [pack[2], pack[3], pack[4]],
        'При чтении дроби сначала называют числитель, а затем знаменатель: ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 指出分子和分母
      var d = H.ri(6, 11), n = H.ri(2, d - 1);
      return H.mkQ(1, 'В дроби « ' + n + '/' + d + ' » чему равны числитель и знаменатель?',
        'Числитель — ' + n + ', знаменатель — ' + d,
        ['Числитель — ' + d + ', знаменатель — ' + n, 'Числитель — ' + (d - n) + ', знаменатель — ' + d, 'Числитель — 1, знаменатель — ' + d],
        'Над чертой дроби находится числитель (' + n + '), под чертой — знаменатель (' + d + ')。', { mode: 'mc' });
    },
    function () { // T04 同分母分數比較（分子越大越大）
      var d = H.ri(7, 12), a = H.ri(2, 4), b = H.ri(a + 2, d - 1);
      return H.mkQ(1, 'Сравни « ' + a + '/' + d + ' » и « ' + b + '/' + d + ' », какая дробь больше?',
        b + '/' + d, [a + '/' + d, 'Они равны', 'Невозможно сравнить'],
        'При одинаковых знаменателях больше та дробь, у которой больше числитель: ' + b + ' ＞ ' + a + ', поэтому ' + b + '/' + d + ' больше.', { mode: 'mc' });
    },
    function () { // T05 同分子分數比較（分母越小反而越大！）
      var n = H.pick([1, 2, 3]), d1 = H.ri(4, 6), d2 = d1 + H.ri(2, 4);
      return H.mkQ(1, 'Сравни « ' + n + '/' + d1 + ' » и « ' + n + '/' + d2 + ' », какая дробь больше?',
        n + '/' + d1, [n + '/' + d2, 'Они равны', 'Невозможно сравнить'],
        'Чем на меньшее число частей разделили целый пирог, тем крупнее каждая часть! При одинаковых числителях больше та дробь, у которой меньше знаменатель, поэтому ' + n + '/' + d1 + ' ＞ ' + n + '/' + d2 + '。', { mode: 'mc' });
    },
    function () { // T06 一個集合的幾分之幾（實物個數，如 12 粒糖的 1/3）
      var d = H.pick([3, 4, 5, 6]), each = H.ri(3, 6), tot = d * each;
      return H.mkQ(1, 'В коробке ' + tot + ' конфет. Сколько конфет составляет «1/' + d + ' » от всей коробки?',
        each + ' шт.', [d + ' шт.', (tot - d) + ' шт.', (each * 2) + ' шт.'],
        'Разбей ' + tot + ' конфет разделили поровну на ' + d + ' частей, в каждой части по ' + tot + ' ÷ ' + d + ' = ' + each + ' шт.', { mode: 'fill' });
    },
    function () { // T07 一組物件的 n/d（如 15 個蘋果的 2/5）
      var d = H.pick([4, 5, 6]), each = H.ri(3, 5), n = H.ri(2, d - 1), tot = d * each, ans = each * n;
      return H.mkQ(1, 'В корзине ' + tot + ' апельсинов. Сколько апельсинов составляет « ' + n + '/' + d + ' » от их количества?',
        ans + ' шт.', [each + ' шт.', (tot - ans) + ' шт.', (n * d) + ' шт.'],
        'Сначала найдём 1 часть: ' + tot + ' ÷ ' + d + ' = ' + each + ' шт.; берём ' + n + ' частей: ' + each + ' × ' + n + ' = ' + ans + ' шт.', { mode: 'fill' });
    },
    function () { // T08 單位分數個數（如 5/8 有 5 個 1/8）
      var d = H.ri(5, 11), n = H.ri(3, d - 1);
      return H.mkQ(1, '"' + n + '/' + d + ' » содержится долей «1/' + d + '"?',
        n + ' шт.', [d + ' шт.', (d - n) + ' шт.', '1 монета'],
        'Числитель — ' + n + ' означает, что дробь состоит из ' + n + ' долей по 1/' + d + ' .', { mode: 'fill' });
    },
    function () { // T09 等於 1 的分數（分子等於分母）
      var d = H.ri(4, 12);
      return H.mkQ(1, 'Какая из следующих дробей равна «1»?',
        d + '/' + d, ['1/' + d, (d - 1) + '/' + d, '1/2'],
        'Целое разделили на ' + d + ' частей и взяли все ' + d + ' частей, то есть ' + d + '/' + d + ' = 1。', { mode: 'mc' });
    },
    function () { // T10 同分母三個分數排序（小至大，全對才給分）
      var d = H.pick([9, 11]);
      return H.mkQ(1, 'Расположите дроби «5/' + d + ', 2/' + d + ', 8/' + d + ' » в порядке 【возрастания】 (баллы начисляются только за полностью верный ответ):',
        '2/' + d + ' ＜ 5/' + d + ' ＜ 8/' + d,
        ['8/' + d + ' ＜ 5/' + d + ' ＜ 2/' + d, '2/' + d + ' ＜ 8/' + d + ' ＜ 5/' + d, '5/' + d + ' ＜ 2/' + d + ' ＜ 8/' + d],
        'При одинаковых знаменателях сравниваем числители: 2 < 5 < 8.', { mode: 'mc' });
    },
    function () { // T11 一星期的幾天用分數表示
      var days = H.pick([2, 3, 4, 5]);
      return H.mkQ(1, 'В неделе 7 дней. Какую часть недели составляют ' + days + ' дн.?',
        days + '/7', ['7/' + days, (7 - days) + '/7', days + '/5'],
        'Целое — 7 дней, взято ' + days + ' дн., то есть из 7 частей взято ' + days + '(' + days + '/7)。', { mode: 'fill' });
    },
    function () { // T12 一打蘋果中的幾粒
      var k = H.pick([5, 7, 11]);
      return H.mkQ(1, 'В дюжине (12 шт.) яиц ' + k + ' яиц с коричневой скорлупой. Какую часть дюжины составляют эти яйца?',
        k + '/12', ['12/' + k, (12 - k) + '/12', k + '/10'],
        'В дюжине 12 яиц, поэтому это составляет ' + k + '/12。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 沒「平均分」不能直接寫成分數！
      return H.mkQ(2, 'Саша наугад разломил большое печенье на два неравных куска — большой и маленький — и съел меньший. Можно ли сказать, что он съел ровно «1/2» печенья?',
        'Нет, потому что печенье не разделили «поровну» на 2 равные части',
        ['Да, потому что разделили на 2 куска и взяли 1 кусок — это 1/2', 'Да, достаточно просто разделить на 2 части', 'Нет, он съел 2/1'],
        'Главное условие дроби — «деление на равные части» (каждая часть должна быть одинаковой)! Неравные куски нельзя записать как 1/2.',
        { mode: 'mc', trap: 'Игнорирование условия деления на равные части' });
    },
    function () { // T14 [陷阱] 同分子分數由【大至小】排列（反直覺！全對才給分）
      var n = H.pick([1, 2, 3]);
      return H.mkQ(2, 'Запиши число « ' + n + '/9, ' + n + '/5, ' + n + '/7, ' + n + '/4» в порядке 【убывания】 (баллы начисляются только за полностью верный ответ):',
        n + '/4 ＞ ' + n + '/5 ＞ ' + n + '/7 ＞ ' + n + '/9',
        [n + '/9 ＞ ' + n + '/7 ＞ ' + n + '/5 ＞ ' + n + '/4',
         n + '/4 ＞ ' + n + '/7 ＞ ' + n + '/5 ＞ ' + n + '/9',
         n + '/5 ＞ ' + n + '/4 ＞ ' + n + '/7 ＞ ' + n + '/9'],
        'При одинаковых числителях больше та дробь, у которой меньше знаменатель: 4 < 5 < 7 < 9, поэтому ' + n + '/4 ＞ ' + n + '/5 ＞ ' + n + '/7 ＞ ' + n + '/9!',
        { mode: 'mc', trap: 'Ошибка: мнение, что при одинаковых числителях больший знаменатель даёт большую дробь' });
    },
    function () { // T15 [陷阱] 看圖問「沒有塗色（空白）」佔幾分之幾！（附 SVG）
      var d = H.pick([5, 7, 8]), shaded = H.ri(1, 3);
      var blank = d - shaded;
      while (H.gcd(blank, d) !== 1) { shaded = 1; blank = d - 1; }
      return H.mkQ(2, 'Посмотрите на рисунок. Какую часть всей фигуры составляет 【незакрашенная (белая)】 часть? (Внимание: спрашивается про белую часть!)',
        blank + '/' + d, [shaded + '/' + d, shaded + '/' + blank, d + '/' + blank],
        'Вся фигура разделена поровну на ' + d + ' частей, незакрашенных — ' + blank + ' частей, значит, они составляют ' + blank + '/' + d + ' (не перепутайте с закрашенной частью ' + shaded + '/' + d + '!)。',
        { mode: 'fill', svg: H.SVG3.fracPie(d, shaded), trap: 'Вопрос о незакрашенной части вместо закрашенной' });
    },
    function () { // T16 [陷阱] 兩個不同大小的整體，各自的 1/2 不一定相等！
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' выпил(а) 1/2 бутылки сока объёмом 500 mL, а ' + p[1] + ' выпил(а) 1/2 бутылки сока объёмом 1 L. Кто выпил больше сока?',
        p[1] + ' выпил(а) больше', ['Оба выпили одинаково', p[0] + ' выпил(а) больше', 'Невозможно сравнить'],
        'Если целое разного размера, то и их половины (1/2) разные! ' + p[0] + ' выпил(а) 250 mL, а ' + p[1] + ' выпил(а) 500 mL, поэтому ' + p[1] + ' выпил(а) больше!',
        { mode: 'mc', trap: 'Считать 1/2 от разных целых равными' });
    },
    function () { // T17 [陷阱] 誰吃得多 vs 誰剩下的多（反問剩下！）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, 'У каждого есть по одному одинаковому торту. ' + p[0] + ' съел(а) 1/4 торта, а ' + p[1] + ' съел(а) 1/6 торта. У кого 【осталось】 больше торта?',
        p[1] + ' — осталось больше', [p[0] + ' — осталось больше', 'У обоих осталось одинаково', 'Невозможно сравнить'],
        p[0] + ' съел(а) 1/4 > ' + p[1] + ' съел(а) 1/6; чем меньше съели, тем больше осталось, поэтому ' + p[1] + ' — осталось больше!',
        { mode: 'mc', trap: 'Чем меньше съедено, тем больше осталось' });
    },
    function () { // T18 [陷阱] 填括號使分數比較成立（同分子找合適分母）
      return H.mkQ(2, 'Если «1/6 < 1/□ < 1/3», какие два целых числа можно подставить вместо □? (Баллы начисляются только за полностью верный ответ)',
        '4 и 5', ['2 и 3', '7 и 8', '3 и 6'],
        'Когда числители равны 1, знаменатель должен быть между 3 и 6 (чем больше знаменатель, тем меньше дробь), поэтому подходят только 4 и 5.',
        { mode: 'mc', trap: 'В неравенстве дробей с одинаковыми числителями знак для знаменателей меняется на противоположный' });
    },
    function () { // T19 [高階] 實物分配後問「還餘下多少個」（列式應用題）
      var tot = H.pick([24, 30, 36]), d = 6, eatenN = H.pick([2, 3]);
      var eaten = (tot / d) * eatenN, left = tot - eaten;
      return H.mkQ(3, '(Текстовая задача) В ящике всего ' + tot + ' груш. Мама отдала соседям ' + eatenN + '/' + d + ' от всех груш. Сколько груш 【осталось】 в ящике?',
        left + ' шт.', [eaten + ' шт.', (tot / d) + ' шт.', (left - eatenN) + ' шт.'],
        'Отдали = ' + tot + ' ÷ ' + d + ' × ' + eatenN + ' = ' + eaten + ' шт.; осталось = ' + tot + ' − ' + eaten + ' = ' + left + ' шт. (не пишите в ответ количество отданных — ' + eaten + ' шт.!).',
        { mode: 'word', trap: 'Нужно найти остаток, а не количество взятого' });
    },
    function () { // T20 [高階] 一盒糖分別取 1/3 和 1/4（不同分母實物比較）
      var tot = 24, a = tot / 3, b = tot / 4, rem = tot - a - b;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(3, '(Текстовая задача) В коробке 24 конфеты. ' + p[0] + ' взял(а) 1/3 всех конфет, а ' + p[1] + ' взял(а) 1/4 всех конфет. Сколько конфет осталось в коробке?',
        rem + ' шт.', [(a + b) + ' шт.', a + ' шт.', (rem + 2) + ' шт.'],
        p[0] + ' взял(а) 24 ÷ 3 = 8 шт., ' + p[1] + ' взял(а) 24 ÷ 4 = 6 шт.; осталось 24 - 8 - 6 = ' + rem + ' шт.',
        { mode: 'word', trap: 'Вычитание двух долей с разными знаменателями из целого количества' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ru'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 07. MATH-P3-07-FRAC2：同分母分數加減及與 1 的互化（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-07-FRAC2'] = [
    function () { // T01 同分母真分數加法（和 < 1）
      var d = H.pick([7, 9, 11]), a = H.ri(1, 3), b = H.ri(2, d - a - 1);
      return H.mkQ(1, 'Вычисли: ' + a + '/' + d + ' + ' + b + '/' + d + ' =',
        (a + b) + '/' + d, [(a + b) + '/' + (2 * d), Math.abs(b - a) + '/' + d, (a + b + 1) + '/' + d],
        'При сложении дробей с одинаковыми знаменателями знаменатель остаётся прежним, а числители складываются: ' + a + ' + ' + b + ' = ' + (a + b) + ', получаем ' + (a + b) + '/' + d + ' (ни в коем случае не складывайте знаменатели!).', { mode: 'fill' });
    },
    function () { // T02 同分母減法
      var d = H.pick([7, 9, 11]), a = H.ri(5, d - 1), b = H.ri(1, a - 2);
      return H.mkQ(1, 'Вычисли: ' + a + '/' + d + ' − ' + b + '/' + d + ' =',
        (a - b) + '/' + d, [(a - b) + '/0', (a + b) + '/' + d, (a - b + 1) + '/' + d],
        'Знаменатель остаётся прежним, числители вычитаются: (' + a + ' − ' + b + ')/' + d + ' = ' + (a - b) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T03 相加剛好等於 1
      var d = H.ri(5, 11), a = H.ri(2, d - 2), b = d - a;
      return H.mkQ(1, 'Вычисли: ' + a + '/' + d + ' + ' + b + '/' + d + ' = (запишите целым числом)',
        '1', [d + '/' + (2 * d), '0', '2'],
        a + '/' + d + ' + ' + b + '/' + d + ' = ' + d + '/' + d + ' = 1。', { mode: 'fill' });
    },
    function () { // T04 1 減去真分數
      var d = H.ri(5, 11), a = H.ri(2, d - 1);
      return H.mkQ(1, 'Вычислите: 1 - ' + a + '/' + d + ' =',
        (d - a) + '/' + d, [a + '/' + d, (d - a) + '/' + (d - 1), '1/' + d],
        'Сначала представьте 1 в виде ' + d + '/' + d + '：' + d + '/' + d + ' − ' + a + '/' + d + ' = ' + (d - a) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T05 補滿 1 填空（a/d ＋ □ ＝ 1）
      var d = H.ri(6, 12), a = H.ri(2, d - 2), need = d - a;
      return H.mkQ(1, 'Заполни пропуск: ' + a + '/' + d + ' + □/' + d + ' = 1, какое число нужно вставить в □?',
        String(need), [String(a), String(d), String(need + 1)],
        '1 = ' + d + '/' + d + ', поэтому □ = ' + d + ' − ' + a + ' = ' + need + '。', { mode: 'fill' });
    },
    function () { // T06 同分母三個分數連加（和 < 1）
      var d = H.pick([9, 11]), a = 1, b = 2, c = 4;
      return H.mkQ(1, 'Вычисли: ' + a + '/' + d + ' + ' + b + '/' + d + ' + ' + c + '/' + d + ' =',
        (a + b + c) + '/' + d, [(a + b + c) + '/' + (3 * d), (a + b) + '/' + d, (a + b + c + 1) + '/' + d],
        'Знаменатель остаётся прежним, складываем числители: 1 + 2 + 4 = 7, получаем ' + (a + b + c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T07 同分母三個分數連減
      var d = H.pick([9, 11]), a = d - 1, b = 2, c = 3;
      return H.mkQ(1, 'Вычисли: ' + a + '/' + d + ' − ' + b + '/' + d + ' − ' + c + '/' + d + ' =',
        (a - b - c) + '/' + d, [(a - b + c) + '/' + d, (b + c) + '/' + d, (a - b - c + 1) + '/' + d],
        '(' + a + ' − ' + b + ' − ' + c + ')/' + d + ' = ' + (a - b - c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T08 1 連減兩個真分數
      var d = H.pick([7, 9, 11]), a = 2, b = 3;
      return H.mkQ(1, 'Вычислите: 1 - ' + a + '/' + d + ' − ' + b + '/' + d + ' =',
        (d - a - b) + '/' + d, [(a + b) + '/' + d, (d - a + b) + '/' + d, (d - a) + '/' + d],
        'Представьте 1 как ' + d + '/' + d + '：(' + d + ' − ' + a + ' − ' + b + ')/' + d + ' = ' + (d - a - b) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T09 同分母加減混合（無括號）
      var d = H.pick([7, 9, 11]), a = H.ri(4, 6), b = H.ri(1, 3), c = 2;
      return H.mkQ(1, 'Вычисли: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' =',
        (a - b + c) + '/' + d, [(a - b - c >= 0 ? a - b - c : 1) + '/' + d, (a + b + c) + '/' + d, (a - b + c) + '/' + (3 * d)],
        'Вычисляем числители слева направо: ' + a + ' − ' + b + ' + ' + c + ' = ' + (a - b + c) + ', получаем ' + (a - b + c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T10 吃薄餅合共（應用題）
      var p = H.pickTwo(H.NAMES), d = 9, a = H.ri(2, 3), b = H.ri(2, 4);
      return H.mkQ(1, 'Пиццу разделили поровну на ' + d + ' кусков. ' + p[0] + ' съел(а) ' + a + '/' + d + ' пиццы, ' + p[1] + ' съел(а) ' + b + '/' + d + ' пиццы. Сколько всего пиццы они съели вместе?',
        (a + b) + '/' + d + ' шт.', [(a + b) + '/' + (2 * d) + ' шт.', (d - a - b) + '/' + d + ' шт.', Math.abs(a - b) + '/' + d + ' шт.'],
        a + '/' + d + ' + ' + b + '/' + d + ' = ' + (a + b) + '/' + d + ' шт.', { mode: 'fill' });
    },
    function () { // T11 繩子剪去後餘下
      var d = 11, a = 9, b = H.ri(3, 5);
      return H.mkQ(1, 'Верёвка длиной ' + a + '/' + d + ' м отрезали ' + b + '/' + d + ' m. Сколько метров верёвки осталось?',
        (a - b) + '/' + d + ' м', [(a + b) + '/' + d + ' м', b + '/' + d + ' м', (d - a + b) + '/' + d + ' м'],
        a + '/' + d + ' − ' + b + '/' + d + ' = ' + (a - b) + '/' + d + ' м.', { mode: 'fill' });
    },
    function () { // T12 與 1 互化判斷（多個分數相加是否等於 1）
      var d = 8;
      return H.mkQ(1, 'Какой из следующих примеров даёт в ответе ровно «1»?',
        '3/8 + 5/8', ['3/8 + 4/8', '1/4 + 2/4', '5/9 + 3/9'],
        '3/8 + 5/8 = 8/8 = 1; в остальных трёх вариантах сумма числителей не равна знаменателю.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 經典錯誤辨析：分母不可相加！（如 2/7 ＋ 3/7 ≠ 5/14！）
      var d = H.pick([7, 9, 11]), a = 2, b = 3;
      return H.mkQ(2, 'Дима решал пример « ' + a + '/' + d + ' + ' + b + '/' + d + ' » и получил ответ « ' + (a + b) + '/' + (2 * d) + ' ». В чём его ошибка и какой ответ правильный?',
        'При сложении дробей с одинаковыми знаменателями знаменатели не складываются, правильный ответ — ' + (a + b) + '/' + d,
        ['Он посчитал верно, ответ — ' + (a + b) + '/' + (2 * d), 'Числители не нужно складывать, правильный ответ — ' + a + '/' + (2 * d), 'Правильный ответ — 1'],
        'При сложении дробей с одинаковыми знаменателями количество частей в целом (знаменатель) не меняется, складываются только взятые части (числители), поэтому получается ' + (a + b) + '/' + d + '。',
        { mode: 'mc', trap: 'Ошибка при сложении/вычитании дробей: сложение знаменателей' });
    },
    function () { // T14 [陷阱] 問「還餘下幾分之幾」（先加兩人吃的再用 1 減！）
      var p = H.pickTwo(H.NAMES), d = 9, a = H.ri(2, 3), b = H.ri(2, 4), rem = d - a - b;
      return H.mkQ(2, 'Есть торт. ' + p[0] + ' съел(а) ' + a + '/' + d + ' пиццы, ' + p[1] + ' съел(а) ' + b + '/' + d + ' торта. Какая часть торта 【осталась】?',
        rem + '/' + d, [(a + b) + '/' + d, (d - a) + '/' + d, (d - b) + '/' + d],
        'Вместе они съели ' + (a + b) + '/' + d + ', осталось 1 - ' + (a + b) + '/' + d + ' = ' + rem + '/' + d + ' (не перепутайте с тем, сколько всего съели!).',
        { mode: 'fill', trap: 'Вопрос об оставшейся части после того, как часть съели' });
    },
    function () { // T15 [陷阱] 同分母相減等於 0
      var d = H.ri(5, 11), a = H.ri(2, d - 1);
      return H.mkQ(2, 'Вычисли: ' + a + '/' + d + ' − ' + a + '/' + d + ' =',
        '0', ['1', '0/0', '1/' + d],
        'При вычитании двух одинаковых чисел всегда получается 0 (0/' + d + ' = 0)。', { mode: 'mc', trap: 'Ошибка при вычитании одинаковых дробей: запись 1 или 0/0 вместо 0' });
    },
    function () { // T16 [陷阱] 含括號的 1 減去分數和（1 － (a/d ＋ b/d)）
      var d = 11, a = H.ri(2, 4), b = H.ri(3, 5), rem = d - a - b;
      return H.mkQ(2, 'Вычислите: 1 - (' + a + '/' + d + ' + ' + b + '/' + d + ') =',
        rem + '/' + d, [(d - a + b) + '/' + d, (a + b) + '/' + d, (rem + 1) + '/' + d],
        'Сначала вычислите в скобках ' + a + '/' + d + ' + ' + b + '/' + d + ' = ' + (a + b) + '/' + d + ', затем из 1 (' + d + '/' + d + ') вычтите и получите ' + rem + '/' + d + '。',
        { mode: 'fill', trap: 'Не сменили знак при раскрытии скобок с минусом перед ними' });
    },
    function () { // T17 [陷阱] 減法未知數（a/d － □/d ＝ b/d）
      var d = 11, a = 9, b = H.ri(2, 5), x = a - b;
      return H.mkQ(2, 'Заполни пропуск: ' + a + '/' + d + ' − □/' + d + ' = ' + b + '/' + d + ', какое число нужно вписать в клеточку □?',
        String(x), [String(a + b), String(d - b), String(x + 1)],
        'Вычитаем числители: ' + a + ' − □ = ' + b + ' → □ = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Нахождение неизвестного вычитаемого с дробями' });
    },
    function () { // T18 [陷阱] 逆向比較分數（「甲比乙多 2/9，知甲求乙」）
      var d = 9, a = 7, diff = 2, b = a - diff;
      return H.mkQ(2, 'Длина красной полоски бумаги ' + a + '/' + d + ' m, что «длиннее» жёлтой полоски на ' + diff + '/' + d + ' m. Какова длина жёлтой полоски (в метрах)?',
        b + '/' + d + ' м', ['1 m', (a + diff) + '/' + d + ' м', (d - b) + '/' + d + ' м'],
        'Красная полоска длиннее, значит жёлтая короче; используем вычитание: ' + a + '/' + d + ' − ' + diff + '/' + d + ' = ' + b + '/' + d + ' м.',
        { mode: 'fill', trap: 'Обратное сравнение: при слове «длиннее» нужно вычитать' });
    },
    function () { // T19 [高階] 全班人數三部分（步行＋坐車＋其餘，列式應用題）
      var d = 11, w = 3, bus = 5, rem = d - w - bus;
      return H.mkQ(3, '(Задача с составлением выражения) Из всех учеников класса пешком в школу ходят ' + w + '/' + d + ', на автобусе ездят ' + bus + '/' + d + ', а все остальные ездят на метро. Какую часть всего класса составляют ученики, которые ездят в школу на метро? (Обязательно составь выражение со скобками.)',
        rem + '/' + d, [(w + bus) + '/' + d, (bus - w) + '/' + d, (d - w) + '/' + d],
        'Выражение: 1 - (' + w + '/' + d + ' + ' + bus + '/' + d + ') = 1 − ' + (w + bus) + '/' + d + ' = ' + rem + '/' + d + '。',
        { mode: 'word', trap: 'Прими весь класс за 1 (целое) и вычти сумму в скобках' });
    },
    function () { // T20 [高階] 喝去再倒回（加減混合生活題）
      var d = 9, start = 7, drink = 4, add = 5;
      var ans = start - drink + add; // 8/9
      return H.mkQ(3, '(Задача с составлением выражения) Во фляге было ' + start + '/' + d + ' л воды, на уроке физкультуры выпили ' + drink + '/' + d + ' л, а на перемене долили ещё ' + add + '/' + d + ' л. Сколько литров воды стало во фляге? Сколько ещё литров не хватает, чтобы наполнить её до 1 л?',
        'Сейчас ' + ans + '/' + d + ' л, не хватает ' + (d - ans) + '/' + d + ' л',
        ['Сейчас ' + (start - drink) + '/' + d + ' л, не хватает ' + (d - start + drink) + '/' + d + ' л',
         'Сейчас 1 л, не хватает 0 л',
         'Сейчас ' + (ans - 1) + '/' + d + ' л, не хватает ' + (d - ans + 1) + '/' + d + ' л'],
        'Сейчас = ' + start + '/' + d + ' − ' + drink + '/' + d + ' + ' + add + '/' + d + ' = ' + ans + '/' + d + ' л; до 1 л не хватает 1 - ' + ans + '/' + d + ' = ' + (d - ans) + '/' + d + ' л.',
        { mode: 'word', trap: 'Двойной вопрос: сложение/вычитание дробей и дополнение до 1' });
    }
  ];

  // =========================================================================
  // 08. MATH-P3-08-MMKM：毫米（mm）與公里（km）（20 種題型，附直尺 SVG！）
  // =========================================================================
  B.P3['MATH-P3-08-MMKM'] = [
    function () { // T01 0 cm 起讀直尺毫米長度（附 SVG）
      var mm = H.pick([24, 33, 38, 42, 47, 53]);
      return H.mkQ(1, 'Посмотри на линейку на рисунке: какова длина этого ластика в миллиметрах (mm)?',
        mm + ' mm', [H.fmt(mm / 10, 1) + ' mm', (mm + 10) + ' mm', (mm - 5) + ' mm'],
        'От отметки 0 cm до ' + Math.floor(mm / 10) + ' cm и ещё ' + (mm % 10) + ' маленьких делений, то есть ' + mm + ' мм (' + mm + ' mm)。',
        { mode: 'fill', svg: H.SVG3.ruler(0, mm, 'ластик') });
    },
    function () { // T02 厘米化毫米（1 cm ＝ 10 mm）
      var cm = H.ri(4, 18);
      return H.mkQ(1, cm + ' см (cm) — это сколько миллиметров (mm)?',
        (cm * 10) + ' mm', [(cm * 100) + ' mm', (cm * 1000) + ' mm', cm + ' mm'],
        '1 см = 10 мм, значит, ' + cm + ' × 10 = ' + (cm * 10) + ' mm。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X cm Y mm 化毫米
      var cm = H.ri(3, 9), mm = H.ri(2, 8), tot = cm * 10 + mm;
      return H.mkQ(1, '"' + cm + ' см ' + mm + ' мм» — это сколько миллиметров?',
        tot + ' мм', [(cm * 100 + mm) + ' мм', (cm + mm) + ' мм', (tot + 10) + ' мм'],
        cm + ' см = ' + (cm * 10) + ' мм, плюс ' + mm + ' мм = ' + tot + ' мм.', { mode: 'fill' });
    },
    function () { // T04 毫米化複名數（cm 和 mm）
      var cm = H.ri(5, 14), mm = H.ri(1, 9), tot = cm * 10 + mm;
      return H.mkQ(1, tot + ' мм — это сколько сантиметров и миллиметров?',
        cm + ' см ' + mm + ' мм', [mm + ' см ' + cm + ' мм', (cm + 1) + ' см ' + mm + ' мм', '0 см ' + tot + ' мм'],
        tot + ' ÷ 10 = ' + cm + ' см и ' + mm + ' мм.', { mode: 'mc' });
    },
    function () { // T05 公里化米（1 km ＝ 1000 m）
      var km = H.ri(2, 9);
      return H.mkQ(1, km + ' км (km) — это сколько метров (m)?',
        (km * 1000) + ' м', [(km * 100) + ' м', (km * 10) + ' м', (km * 10000) + ' м'],
        '1 км = 1 000 м, значит, ' + km + ' км = ' + (km * 1000) + ' м.', { mode: 'fill' });
    },
    function () { // T06 複合單位：X km Y m 化米
      var km = H.ri(2, 7), m = H.pick([150, 240, 380, 650, 820]), tot = km * 1000 + m;
      return H.mkQ(1, '"' + km + ' км ' + m + ' м» — это сколько метров?',
        tot + ' м', [(km * 100 + m) + ' м', (km + m) + ' м', (tot + 100) + ' м'],
        km + ' км = ' + (km * 1000) + ' м, плюс ' + m + ' м = ' + tot + ' м.', { mode: 'fill' });
    },
    function () { // T07 米化複名數（km 和 m）
      var km = H.ri(3, 8), m = H.pick([250, 420, 680, 750]), tot = km * 1000 + m;
      return H.mkQ(1, tot + ' м — это сколько километров и метров?',
        km + ' км ' + m + ' м', [(km * 10) + ' км ' + m + ' м', km + ' км ' + (m / 10) + ' м', (km + 1) + ' км ' + m + ' м'],
        'Каждые 1 000 м — это 1 км, значит, ' + tot + ' м = ' + km + ' км ' + m + ' м.', { mode: 'mc' });
    },
    function () { // T08 選擇合適長度單位（mm / cm / m / km）
      var pack = H.pick([
        ['толщина монеты в 1 доллар', 'миллиметры (mm)', 'сантиметр (cm)', 'метр (m)', 'километры (km)'],
        ['длина подводного тоннеля Хун-Хам', 'километры (km)', 'сантиметр (cm)', 'миллиметры (mm)', 'дециметры'],
        ['толщина учебника по математике', 'миллиметры (mm)', 'метр (m)', 'километры (km)', 'литр (L)'],
        ['общая дистанция марафонского забега', 'километры (km)', 'миллиметры (mm)', 'сантиметр (cm)', 'грамм (g)']
      ]);
      return H.mkQ(1, 'Чтобы измерить величину « ' + pack[0] + ' », какая единица длины подходит лучше всего?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Для очень тонких и мелких предметов используют миллиметры (mm); для длинных маршрутов, тоннелей и марафонов — километры (km).', { mode: 'mc' });
    },
    function () { // T09 米化毫米（1 m ＝ 1000 mm）
      var m = H.ri(2, 6);
      return H.mkQ(1, m + ' м — это сколько миллиметров?',
        (m * 1000) + ' мм', [(m * 100) + ' мм', (m * 10) + ' мм', (m * 10000) + ' мм'],
        '1 м = 100 см = 1 000 мм, значит, ' + m + ' м = ' + (m * 1000) + ' мм.', { mode: 'fill' });
    },
    function () { // T10 400 米運動場跑幾圈是 2 公里
      var km = H.pick([2, 4]);
      var laps = (km * 1000) / 400;
      return H.mkQ(1, 'Один круг беговой дорожки на стадионе — 400 м. Чтобы пробежать ' + km + ' км, сколько кругов нужно пробежать?',
        laps + ' кругов', [(laps * 2) + ' кругов', (laps - 1) + ' кругов', (km * 4) + ' кругов'],
        km + ' км = ' + (km * 1000) + ' м; ' + (km * 1000) + ' ÷ 400 = ' + laps + ' кругов.', { mode: 'fill' });
    },
    function () { // T11 簡單長度加減（單位已統一）
      var a = H.ri(35, 65), b = H.ri(18, 32);
      return H.mkQ(1, 'Длина красной ленты ' + a + ' мм, а синей ленты — ' + b + ' мм. Какова общая длина двух лент в миллиметрах?',
        (a + b) + ' мм', [(a - b) + ' мм', (a + b) * 10 + ' мм', (a + b + 10) + ' мм'],
        a + ' + ' + b + ' = ' + (a + b) + ' мм.', { mode: 'fill' });
    },
    function () { // T12 半公里等於多少米
      return H.mkQ(1, 'Сколько метров в «половине километра»?',
        '500 м', ['50 м', '5 000 м', '100 м'],
        '1 км = 1 000 м, половина километра = 1 000 ÷ 2 = 500 м.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 斷尺量度！（物件由 2 cm 開始量，附直尺 SVG！）
      var startMm = 20, lenMm = H.pick([26, 33, 37, 42]);
      var endMm = startMm + lenMm;
      return H.mkQ(2, 'Посмотри на рисунок: скрепка не выровнена по отметке 0 cm! Измерение начинается с 2 cm. Какова её действительная длина в миллиметрах (mm)?',
        lenMm + ' mm', [endMm + ' mm', (endMm - 10) + ' mm', (lenMm + 10) + ' mm'],
        'Нужно из конечной отметки вычесть начальную: ' + endMm + ' mm − ' + startMm + ' mm = ' + lenMm + ' mm (не считывай просто конечную отметку ' + endMm + ' mm!)。',
        { mode: 'fill', svg: H.SVG3.ruler(startMm, lenMm, 'скрепка'), trap: 'Измерение обломанной линейкой: забыли вычесть начальную отметку' });
    },
    function () { // T14 [陷阱] 複合單位中間補零（3 km 45 m ＝ 3045 m，不是 345 m！）
      var km = H.ri(2, 8), m = H.ri(15, 85), tot = km * 1000 + m;
      return H.mkQ(2, '"' + km + ' км ' + m + ' м» — это сколько метров? (Осторожно: не забудь 0 в разряде сотен!)',
        tot + ' м', [(km * 100 + m) + ' м', (km * 1000 + m * 10) + ' м', (km + m) + ' м'],
        km + ' км = ' + (km * 1000) + ' м, плюс ' + m + ' м = ' + tot + ' м (а не ' + (km * 100 + m) + ' м!).',
        { mode: 'fill', trap: 'Перевод км в м: пропущен 0 в разряде сотен' });
    },
    function () { // T15 [陷阱] 混合單位由短至長排序（mm, cm, m, km，全對才給分）
      return H.mkQ(2, 'Расположи «800 мм, 2 м, 150 см, 1 км» в порядке [от меньшего к большему] (балл ставится только за полностью верный ответ):',
        '800 мм < 150 см < 2 м < 1 км',
        ['150 см < 800 мм < 2 м < 1 км', '2 м < 150 см < 800 мм < 1 км', '1 км < 2 м < 150 см < 800 мм'],
        'Переведём всё в сантиметры для сравнения: 800 мм = 80 cm < 150 cm < 2 м = 200 cm < 1 км = 100 000 cm.',
        { mode: 'mc', trap: 'При упорядочивании разных единиц длины нельзя смотреть только на числа' });
    },
    function () { // T16 [陷阱] 混合單位減法（1 km － 350 m 或 5 cm － 18 mm）
      var cm = H.ri(5, 9), mm = H.ri(14, 38), ans = cm * 10 - mm;
      return H.mkQ(2, 'Изначальная длина карандаша была ' + cm + ' см. После того как исписали ' + mm + ' мм, сколько «миллиметров» осталось?',
        ans + ' мм', [(cm - mm > 0 ? cm - mm : mm - cm) + ' мм', (cm * 100 - mm) + ' мм', (ans + 10) + ' мм'],
        cm + ' см = ' + (cm * 10) + ' мм; ' + (cm * 10) + ' − ' + mm + ' = ' + ans + ' мм.',
        { mode: 'fill', trap: 'Прямое вычитание см и мм без приведения к одной единице' });
    },
    function () { // T17 [陷阱] 比較「3 km 80 m」與「3 800 m」
      var km = H.ri(2, 6), m = H.pick([50, 60, 80]);
      var v1 = km * 1000 + m, v2 = km * 1000 + m * 10;
      return H.mkQ(2, 'Сравни « ' + km + ' км ' + m + ' м» и « ' + v2 + ' м» длиннее? На сколько метров они различаются?',
        v2 + ' м длиннее, разница — ' + (v2 - v1) + ' м',
        ['Оба одинаковой длины', km + ' км ' + m + ' м длиннее, разница — ' + (v2 - v1) + ' м', v2 + ' м длиннее, разница — ' + m + ' м'],
        km + ' км ' + m + ' м = ' + v1 + ' м, по сравнению с ' + v2 + ' м короче на ' + v2 + ' − ' + v1 + ' = ' + (v2 - v1) + ' м!',
        { mode: 'mc', trap: '3 km 80 m ошибочно приняли за 3800 m' });
    },
    function () { // T18 [陷阱] 疊書厚度計算（mm 化 cm）
      var mm = H.pick([15, 25, 35]), n = 4, totMm = mm * n, totCm = totMm / 10;
      return H.mkQ(2, 'Толщина одного комикса ' + mm + ' мм. Если сложить стопкой ' + n + ' одинаковых комиксов, какова общая толщина в «сантиметрах»?',
        totCm + ' см', [totMm + ' см', (totMm * 10) + ' см', (totCm + 1) + ' см'],
        'Общая толщина = ' + mm + ' × ' + n + ' = ' + totMm + ' мм = ' + totCm + ' см (обрати внимание: в вопросе спрашиваются сантиметры!).',
        { mode: 'fill', trap: 'Результат в мм забыли перевести в см' });
    },
    function () { // T19 [高階] 行山總距離與還差幾米達目標（列式應用題）
      var targetKm = 3, walked = H.pick([1450, 1680, 1850]), rem = targetKm * 1000 - walked;
      return H.mkQ(3, '(Задача с составлением выражения) Длина туристической тропы ' + targetKm + ' км. Саша уже прошёл ' + walked + ' м. Сколько ещё метров ему нужно пройти до финиша?',
        rem + ' м', [(walked - targetKm) + ' м', (rem + 1000) + ' м', (targetKm * 100 - walked > 0 ? targetKm * 100 - walked : rem - 100) + ' м'],
        targetKm + ' км = ' + (targetKm * 1000) + ' м; осталось пройти ' + (targetKm * 1000) + ' − ' + walked + ' = ' + rem + ' м.',
        { mode: 'word', trap: 'Перевод км в м и вычитание с переходом через разряд' });
    },
    function () { // T20 [高階] 三段接駁長度（含重疊 8 mm 貼合）
      var len = 45, ov = 8; // 兩條各長 45 mm 的紙條重疊 8 mm 貼成一條長紙條
      var ans = len * 2 - ov;
      return H.mkQ(3, '(Задача с составлением выражения) Склеили две полоски цветной бумаги длиной по ' + len + ' мм каждая в одну длинную полоску. Длина места склейки (нахлёста) посередине составила ' + ov + ' мм. Какова общая длина полоски после склейки в миллиметрах?',
        ans + ' мм', [(len * 2) + ' мм', (len * 2 + ov) + ' мм', (len * 2 - 2 * ov) + ' мм'],
        'Выражение: ' + len + ' × 2 − ' + ov + ' = 90 − ' + ov + ' = ' + ans + ' мм (нахлёст вычитается только 1 раз!).',
        { mode: 'word', trap: 'При склейке внахлёст нужно вычесть длину нахлёста 1 раз' });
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
      return H.mkQ(1, 'Запиши время «после полудня ' + h + ':' + pad2(m) + ' » в 24-часовом формате (балл ставится только за полностью верный ответ):',
        ans, [pad2(h) + ':' + pad2(m), pad2(h + 10) + ':' + pad2(m), 'После полудня, ' + ans],
        'К часам времени после полудня прибавь 12 и убери слова «после полудня»: ' + h + ' + 12 = ' + (h + 12) + ', получаем ' + ans + '。', { mode: 'mc' });
    },
    function () { // T02 上午 12 小時制轉 24 小時制（補前導 0！）
      var h = H.ri(6, 9), m = H.pick([8, 15, 30, 42]);
      var ans = pad2(h) + ':' + pad2(m);
      return H.mkQ(1, 'Запиши время «до полудня ' + h + ':' + pad2(m) + ' » в 24-часовом формате (балл ставится только за полностью верный ответ):',
        ans, [pad2(h + 12) + ':' + pad2(m), 'До полудня, ' + ans, h + ':' + pad2(m) + '0'],
        'Для часов с 1 до 11 до полудня оставь число часов без изменений (добавь 0 впереди, если цифра одна) и убери «до полудня»: получится ' + ans + '。', { mode: 'mc' });
    },
    function () { // T03 看電子鐘（24 小時制）轉 12 小時制（附 SVG）
      var h24 = H.ri(13, 22), m = H.pick([10, 25, 40, 55]);
      var h12 = h24 - 12;
      var tStr = pad2(h24) + ':' + pad2(m);
      return H.mkQ(1, 'Посмотри на электронные часы на рисунке в 24-часовом формате и переведи время в 12-часовой формат (обязательно укажи «до полудня» или «после полудня», балл ставится только за полностью верный ответ):',
        'После полудня, ' + h12 + ':' + pad2(m),
        ['До полудня, ' + h12 + ':' + pad2(m), 'После полудня, ' + h24 + ':' + pad2(m), 'После полудня, ' + (h12 + 2) + ':' + pad2(m)],
        h24 + ' > 12, вычтем 12 и получим после полудня ' + h12 + ':' + pad2(m) + '。',
        { mode: 'mc', svg: H.SVG3.clockDigital(tStr) });
    },
    function () { // T04 分化秒（1 分鐘 ＝ 60 秒）
      var min = H.ri(2, 6);
      return H.mkQ(1, min + ' мин — это сколько секунд?',
        (min * 60) + ' с', [(min * 100) + ' с', (min * 10) + ' с', (min + 60) + ' с'],
        '1 мин = 60 с, значит, ' + min + ' × 60 = ' + (min * 60) + ' с.', { mode: 'fill' });
    },
    function () { // T05 分和秒化秒（如 2 分 25 秒）
      var min = H.ri(1, 4), sec = H.ri(12, 48), tot = min * 60 + sec;
      return H.mkQ(1, '"' + min + ' мин ' + sec + ' с» — сколько это всего секунд?',
        tot + ' с', [(min * 100 + sec) + ' с', (min + sec) + ' с', (tot + 60) + ' с'],
        min + ' × 60 + ' + sec + ' = ' + (min * 60) + ' + ' + sec + ' = ' + tot + ' с.', { mode: 'fill' });
    },
    function () { // T06 秒化分和秒（如 145 秒）
      var min = H.ri(2, 4), sec = H.ri(10, 50), tot = min * 60 + sec;
      return H.mkQ(1, tot + ' с — это сколько минут и секунд?',
        min + ' мин ' + sec + ' с', [(min - 1) + ' мин ' + (sec + 60) + ' с', (min + 1) + ' мин ' + sec + ' с', '1 мин ' + (tot - 100) + ' с'],
        tot + ' ÷ 60 = ' + min + ' мин и ' + sec + ' с.', { mode: 'mc' });
    },
    function () { // T07 秒針走 1 大格是幾秒
      var big = H.ri(2, 7);
      return H.mkQ(1, 'Секундная стрелка на циферблате прошла по часовой стрелке от числа 12 до числа ' + big + '. Сколько всего прошло секунд?',
        (big * 5) + ' с', [big + ' с', (big * 10) + ' с', (big * 60) + ' с'],
        'Одно большое деление секундная стрелка проходит за 5 с; пройдя ' + big + ' больших делений = ' + big + ' × 5 = ' + (big * 5) + ' с.', { mode: 'fill' });
    },
    function () { // T08 24 小時制計算經過時間（整小時／分鐘）
      var h1 = H.ri(9, 13), m1 = 15, dh = H.ri(2, 4), dm = 20;
      var h2 = h1 + dh, m2 = m1 + dm;
      return H.mkQ(1, 'Фильм начался в ' + pad2(h1) + ':' + pad2(m1) + ' и закончился в ' + pad2(h2) + ':' + pad2(m2) + ' . Сколько времени длился фильм?',
        dh + ' ч ' + dm + ' мин', [(dh + 1) + ' ч ' + dm + ' мин', dh + ' ч ' + (dm + 15) + ' мин', (dh - 1) + ' ч ' + dm + ' мин'],
        pad2(h2) + ':' + pad2(m2) + ' − ' + pad2(h1) + ':' + pad2(m1) + ' = ' + dh + ' ч ' + dm + ' минут.', { mode: 'mc' });
    },
    function () { // T09 24 小時制推算結束時間
      var h1 = H.ri(14, 17), m1 = 20, dh = 2, dm = 35;
      return H.mkQ(1, 'Концерт начался в ' + pad2(h1) + ':' + pad2(m1) + ' и длился ' + dh + ' ч ' + dm + ' мин. В какое время закончился концерт? (Ответь в 24-часовом формате.)',
        pad2(h1 + dh) + ':' + pad2(m1 + dm),
        [pad2(h1 + dh - 12) + ':' + pad2(m1 + dm), pad2(h1 + dh + 1) + ':' + pad2(m1 + dm), pad2(h1 + dh) + ':' + pad2(m1)],
        'Сложи часы с часами, минуты с минутами: ' + pad2(h1 + dh) + ':' + pad2(m1 + dm) + '。', { mode: 'fill' });
    },
    function () { // T10 選擇合適時間單位（秒 / 分 / 時）
      var pack = H.pick([
        ['пробежать стометровку (100 м)', 'секунды', 'минута', 'ч', 'дн.'],
        ['хлопнуть один раз в ладоши', 'секунды', 'минута', 'ч', 'недели'],
        ['один урок математики', 'минута', 'секунды', 'ч', 'дн.']
      ]);
      return H.mkQ(1, 'Чтобы измерить величину « ' + pack[0] + ' », какая единица времени подходит лучше всего?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Для очень коротких действий или короткого забега используют «секунды»; для урока (около 35 мин) — «минуты».', { mode: 'mc' });
    },
    function () { // T11 24 小時制比較先後
      return H.mkQ(1, 'Какое из следующих времён в течение одних суток самое «раннее»?',
        '08:45', ['13:10', '09:05', '18:00'],
        'В 24-часовом формате можно сравнивать числа напрямую: 08:45 — наименьшее, значит, самое раннее.', { mode: 'mc' });
    },
    function () { // T12 一天等於 24 小時
      return H.mkQ(1, 'Часовая стрелка сделала ровно «2 полных круга» по циферблату. Сколько времени прошло?',
        '1 сутки (24 часа)', ['12 часов', '2 часа', '60 минут'],
        'За 1 круг часовая стрелка проходит 12 часов, за 2 круга = 24 часа = 1 сутки.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 午夜 12:15（上午 12:15）轉 24 小時制 ＝ 00:15！（頭號香港必考大伏！）
      var m = H.pick([10, 15, 25, 40]);
      return H.mkQ(2, 'Переведите ночное время «до полудня 12: ' + pad2(m) + ' » в 24-часовой формат (балл только за полностью правильный ответ, будьте внимательны с полночью!):',
        '00:' + pad2(m), ['12:' + pad2(m), '24:' + pad2(m), '01:' + pad2(m)],
        '12 часов ночи (полночь) — начало суток, в 24-часовом формате записывается как «00» часов! Поэтому до полудня 12: ' + pad2(m) + ' = 00:' + pad2(m) + '(12:' + pad2(m) + ' — это полдень!).',
        { mode: 'mc', trap: 'Полночь (до полудня 12 часов) в 24-часовом формате — 00 часов' });
    },
    function () { // T14 [陷阱] 中午「下午 12:30」轉 24 小時制 ＝ 12:30（不可加 12 變 24:30！）
      var m = H.pick([15, 20, 30, 45]);
      return H.mkQ(2, 'Переведите полуденное время «после полудня 12: ' + pad2(m) + ' » в 24-часовом формате (балл ставится только за полностью верный ответ):',
        '12:' + pad2(m), ['24:' + pad2(m), '00:' + pad2(m), 'после полудня 12: ' + pad2(m)],
        'Время с 12:00 до 12:59 дня в 24-часовом формате сохраняет «12» (12 не прибавляется), то есть 12: ' + pad2(m) + ' (времени 24: ' + pad2(m) + '!)。',
        { mode: 'mc', trap: 'Ошибка: к 12 часам дня прибавили 12 и получили 24 часа' });
    },
    function () { // T15 [陷阱] 電子鐘 00:35 轉 12 小時制 ＝ 上午 12:35（附 SVG）
      var m = H.pick([18, 25, 35, 50]);
      return H.mkQ(2, 'Посмотрите на электронные часы на рисунке и запишите это время в 12-часовом формате (балл только за полностью правильный ответ):',
        'до полудня 12: ' + pad2(m), ['после полудня 12: ' + pad2(m), 'до полудня 00: ' + pad2(m), 'вечером 00: ' + pad2(m)],
        '00:' + pad2(m) + ' — это сразу после полуночи, в 12-часовом формате записывается как «до полудня 12: ' + pad2(m) + '"。',
        { mode: 'mc', svg: H.SVG3.clockDigital('00:' + pad2(m)), trap: '00:XX в 12-часовом формате — 12:XX ночи (до полудня)' });
    },
    function () { // T16 [陷阱] 橫跨中午的 12 小時制經過時間（先轉 24 小時制最不易錯！）
      var h1 = H.ri(9, 11), h2 = H.ri(2, 4);
      var diffH = (h2 + 12) - h1;
      return H.mkQ(2, 'Выставка открыта с « ' + h1 + ':30 утра» до « ' + h2 + ':30 дня», сколько всего часов она открыта?',
        diffH + ' ч', [Math.abs(h1 - h2) + ' ч', (diffH - 1) + ' ч', (diffH + 1) + ' ч'],
        'Сначала переведём в 24-часовой формат: ' + h1 + ':30 = ' + pad2(h1) + ':30 утра, ' + h2 + ':30 = ' + (h2 + 12) + ':30 дня; вычтем и получим ' + diffH + ' ч (ни в коем случае не считайте ' + h1 + ' − ' + h2 + '!)。',
        { mode: 'fill', trap: 'При подсчёте времени через полдень забыли сначала перевести в 24-часовой формат' });
    },
    function () { // T17 [陷阱] 減法退位（1 小時 ＝ 60 分鐘，不是 100 分鐘！）
      var h1 = 14, m1 = 45, h2 = 16, m2 = 20; // 16:20 - 14:45 = 1 小時 35 分鐘
      return H.mkQ(2, 'Математический конкурс начался в 14:45 и закончился в 16:20. Сколько времени длился конкурс? (Помните: 1 час = 60 минут!)',
        '1 час 35 минут', ['2 ч 25 мин', '1 час 75 минут', '1 час 25 минут'],
        'Из 20 минут нельзя вычесть 45 минут, займём 1 час (60 минут) у часов: 15:80 - 14:45 = 1 час 35 минут (нельзя занимать 100!).',
        { mode: 'mc', trap: 'При вычитании времени ошибочно заняли 100 вместо 60' });
    },
    function () { // T18 [陷阱] 賽跑時間越短越快（秒與分秒比較）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, 'В забеге на 400 м: ' + p[0] + ' — 1 мин 15 с, ' + p[1] + ' — 80 с. Кто бежал быстрее и на сколько секунд?',
        p[0] + ' быстрее, на 5 с', [p[1] + ' быстрее, на 5 с', p[0] + ' быстрее, на 35 с', 'Оба шли с одинаковой скоростью'],
        '1 мин 15 с = 60 + 15 = 75 с < 80 с; чем меньше время, тем быстрее, поэтому ' + p[0] + ' быстрее на 80 - 75 = 5 с!',
        { mode: 'mc', trap: 'Перевод минут в секунды и правило «меньше времени — быстрее бег»' });
    },
    function () { // T19 [高階] 已知結束時間和時長，倒推開始時間（跨整點退位，列式應用題）
      return H.mkQ(3, '(Задача) Спектакль длился 1 час 45 минут и закончился в 20:15. Во сколько начался спектакль? (Ответ запишите в 24-часовом формате)',
        '18:30', ['19:30', '18:70', '22:00'],
        'В 20:15 занимаем 1 час и получаем 19:75; вычитаем 1 час 45 минут = 18:30 (время начала).',
        { mode: 'word', trap: 'Нахождение времени начала обратным отсчётом с займом 60 минут' });
    },
    function () { // T20 [高階] 跨午夜經過時間計算（22:30 至翌日 06:15）
      return H.mkQ(3, '(Задача) Дима лёг спать вечером в 22:30, а проснулся на следующее утро в 06:15. Сколько времени он спал?',
        '7 часов 45 минут', ['8 часов 15 минут', '16 часов 15 минут', '8 часов 45 минут'],
        'Посчитаем по частям: с 22:30 до 24:00 (полночь) = 1 час 30 минут; затем с 00:00 до 06:15 = 6 часов 15 минут; всего 7 часов 45 минут!',
        { mode: 'word', trap: 'Пошаговый расчёт времени через полночь' });
    }
  ];

  // =========================================================================
  // 10. MATH-P3-10-CAPACITY：升（L）與毫升（mL）與量杯讀數（20 種題型，附量杯 SVG！）
  // =========================================================================
  B.P3['MATH-P3-10-CAPACITY'] = [
    function () { // T01 讀量杯液面刻度（1 L 量杯，每格 100 mL，附 SVG）
      var val = H.pick([300, 400, 600, 700, 800, 900]);
      return H.mkQ(1, 'Посмотрите на мерный стакан на рисунке. Сколько миллилитров (mL) воды в стакане?',
        val + ' mL', [(val + 100) + ' mL', (val - 100) + ' mL', (val / 10) + ' mL'],
        'Уровень воды ровно на отметке ' + val + ' mL。',
        { mode: 'fill', svg: H.SVG3.beaker(1000, 200, val) });
    },
    function () { // T02 升化毫升（1 L ＝ 1000 mL）
      var L = H.ri(2, 9);
      return H.mkQ(1, L + ' л (L) — это сколько миллилитров (mL)?',
        (L * 1000) + ' mL', [(L * 100) + ' mL', (L * 10) + ' mL', (L * 10000) + ' mL'],
        '1 л = 1 000 мл, поэтому ' + L + ' л = ' + (L * 1000) + ' mL。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X 升 Y 毫升化毫升
      var L = H.ri(2, 6), ml = H.pick([150, 250, 480, 650, 820]), tot = L * 1000 + ml;
      return H.mkQ(1, '"' + L + ' л ' + ml + ' мл» — это сколько миллилитров?',
        tot + ' мл', [(L * 100 + ml) + ' мл', (L + ml) + ' мл', (tot + 100) + ' мл'],
        L + ' л = ' + (L * 1000) + ' мл, плюс ' + ml + ' мл = ' + tot + ' мл.', { mode: 'fill' });
    },
    function () { // T04 毫升化升和毫升
      var L = H.ri(2, 7), ml = H.pick([350, 420, 680, 750]), tot = L * 1000 + ml;
      return H.mkQ(1, tot + ' mL — это сколько литров и сколько миллилитров?',
        L + ' л ' + ml + ' мл', [(L * 10) + ' л ' + ml + ' мл', L + ' л ' + (ml / 10) + ' мл', (L + 1) + ' л ' + ml + ' мл'],
        tot + ' mL = ' + (L * 1000) + ' mL + ' + ml + ' mL = ' + L + ' л ' + ml + ' мл.', { mode: 'mc' });
    },
    function () { // T05 選擇合適容量單位（L 或 mL）
      var pack = H.pick([
        ['Пачка лимонного чая (250 ед.)', 'миллилитр (mL)', 'литр (L)', 'грамм (g)', 'миллиметры (mm)'],
        ['Вода в аквариуме (40 ед.)', 'литр (L)', 'миллилитр (mL)', 'килограмм (kg)', 'метр (m)'],
        ['Флакон глазных капель (15 ед.)', 'миллилитр (mL)', 'литр (L)', 'сантиметр (cm)', 'килограмм (kg)'],
        ['Вместимость ванны (180 ед.)', 'литр (L)', 'миллилитр (mL)', 'километры (km)', 'миллиметры (mm)']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' » — какая единица вместимости лучше всего подходит в скобки?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Для маленьких напитков и капель используют миллилитры (mL); для аквариумов, вёдер и ванн — литры (L).', { mode: 'mc' });
    },
    function () { // T06 500 mL 量杯讀數（每格 100 mL，附 SVG）
      var val = H.pick([200, 300, 400]);
      return H.mkQ(1, 'Посмотрите на мерный стакан на 500 mL на рисунке. Сколько миллилитров жидкости в нём?',
        val + ' mL', [(val + 50) + ' mL', (val - 50) + ' mL', (val * 2) + ' mL'],
        'Уровень жидкости ровно на отметке ' + val + ' mL.',
        { mode: 'fill', svg: H.SVG3.beaker(500, 100, val) });
    },
    function () { // T07 1 升可倒滿幾杯 250 mL（或 200 mL）
      var cup = H.pick([200, 250, 500]), cnt = 1000 / cup;
      return H.mkQ(1, 'Сколько стаканов вместимостью ' + cup + ' мл можно доверху наполнить 1 литром свежего молока?',
        cnt + ' шт.', [(cnt * 2) + ' шт.', (cnt + 1) + ' шт.', '10 чисел'],
        '1 л = 1 000 мл; 1 000 ÷ ' + cup + ' = ' + cnt + ' шт.', { mode: 'fill' });
    },
    function () { // T08 毫升直接加法（多瓶合共）
      var each = H.pick([250, 330, 350, 375]), n = H.ri(3, 5), tot = each * n;
      return H.mkQ(1, 'В каждой банке газировки ' + each + ' mL. Сколько всего mL газировки в ' + n + ' банках?',
        tot + ' mL', [(tot + each) + ' mL', (each + n) + ' mL', (tot - each) + ' mL'],
        each + ' × ' + n + ' = ' + tot + ' mL。', { mode: 'fill' });
    },
    function () { // T09 兩杯水相加湊滿 1 升
      var a = H.pick([350, 420, 640, 730]), need = 1000 - a;
      return H.mkQ(1, 'В мерном стакане было ' + a + ' мл воды. Сколько ещё миллилитров воды нужно долить, чтобы стало ровно 1 л?',
        need + ' мл', [(100 - a > 0 ? 100 - a : need + 100) + ' мл', (need - 100) + ' мл', (1000 + a) + ' мл'],
        '1 л = 1 000 мл; 1 000 - ' + a + ' = ' + need + ' мл.', { mode: 'fill' });
    },
    function () { // T10 容量比較（L 與 mL 互比）
      var a = 2500, b = 3; // 2500 mL vs 3 L
      return H.mkQ(1, 'Вместимость первого кувшина — 2 500 мл, а второго — 3 л. Какой кувшин вмещает больше и на сколько миллилитров?',
        'Второй кувшин больше на 500 мл', ['Первый кувшин больше на 500 мл', 'Их вместимость одинакова', 'Второй кувшин больше на 1 500 мл'],
        '3 л = 3 000 мл > 2 500 мл, больше на 3 000 - 2 500 = 500 мл.', { mode: 'mc' });
    },
    function () { // T11 半升等於多少毫升
      return H.mkQ(1, '«Пол-литра» сока — это сколько миллилитров?',
        '500 мл', ['50 мл', '5 мл', '250 мл'],
        '1 л = 1 000 мл, пол-литра = 1 000 ÷ 2 = 500 мл.', { mode: 'fill' });
    },
    function () { // T12 容量概念（容器本身能盛載的最大水量）
      return H.mkQ(1, 'В пустой кувшин вылили 500 mL воды, и он наполнился доверху. Затем всю эту воду перелили в большой таз, и таз заполнился только наполовину. Какова вместимость этого большого таза?',
        '1 л (1 000 mL)', ['500 mL', '250 mL', '2 л'],
        '500 mL занимают только половину таза, значит, полный таз вмещает 500 × 2 = 1 000 mL = 1 л!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 量杯刻度在兩線正中間（半格讀數！附 SVG）
      var val = H.pick([300, 500, 700, 900]); // max 1000, step 200 -> 300/500/700/900 正好在兩刻度中線！
      return H.mkQ(2, 'Посмотрите на мерный стакан на рисунке (1 большое деление равно 200 mL). Поверхность воды находится ровно посередине между двумя делениями. Сколько mL воды в стакане?',
        val + ' mL', [(val - 50) + ' mL', (val + 50) + ' mL', (val - 90) + ' mL'],
        '1 большое деление равно 200 mL, половина деления — 100 mL, значит, уровень воды показывает ' + val + ' mL!',
        { mode: 'fill', svg: H.SVG3.beaker(1000, 200, val), trap: 'Считывание половины деления мерного стакана (половина от 200 равна 100)' });
    },
    function () { // T14 [陷阱] 複合單位中間補零（2 L 50 mL ＝ 2050 mL，不是 250 mL！）
      var L = H.ri(2, 7), ml = H.pick([25, 40, 60, 80]), tot = L * 1000 + ml;
      return H.mkQ(2, '"' + L + ' л ' + ml + ' мл» — это сколько миллилитров? (Не забудьте дописать 0 в разряде сотен!)',
        tot + ' mL', [(L * 100 + ml) + ' mL', (L * 1000 + ml * 10) + ' mL', (L + ml) + ' mL'],
        L + ' л = ' + (L * 1000) + ' mL, плюс ' + ml + ' mL = ' + tot + ' mL (а не ' + (L * 100 + ml) + ' mL!)。',
        { mode: 'fill', trap: 'При переводе литров в миллилитры пропущен 0 в разряде сотен' });
    },
    function () { // T15 [陷阱] 升減毫升跨位退位（3 L － 650 mL）
      var L = H.ri(2, 5), drink = H.pick([450, 650, 750, 820]), rem = L * 1000 - drink;
      return H.mkQ(2, 'В бутыли минеральной воды было ' + L + ' л. После того как отлили ' + drink + ' мл, сколько миллилитров осталось в бутыли?',
        rem + ' mL', [(rem + 1000) + ' mL', (L * 100 - drink > 0 ? L * 100 - drink : rem - 100) + ' mL', (drink - L) + ' mL'],
        L + ' л = ' + (L * 1000) + ' мл; ' + (L * 1000) + ' − ' + drink + ' = ' + rem + ' mL。',
        { mode: 'fill', trap: 'При вычитании миллилитров из литров нужно сначала перевести литры и занять тысячу' });
    },
    function () { // T16 [陷阱] 問「還差多少毫升才倒滿」（量杯倒滿問題，附 SVG）
      var val = H.pick([250, 350, 450]);
      var need = 500 - val;
      return H.mkQ(2, 'Посмотрите на мерный стакан на 500 mL на рисунке (1 большое деление — 100 mL). Сейчас в стакане ' + val + ' mL воды. Сколько mL ещё нужно долить, чтобы наполнить стакан ровно до 500 mL?',
        need + ' mL', [val + ' mL', (1000 - val) + ' mL', (need + 100) + ' mL'],
        '500 − ' + val + ' = ' + need + ' mL (обратите внимание: максимальная отметка стакана — 500 mL, а не 1 L!).',
        { mode: 'fill', svg: H.SVG3.beaker(500, 100, val), trap: 'Ошибочно приняли стакан на 500 mL за 1 L' });
    },
    function () { // T17 [陷阱] 倒進幾個容器需要多少次（餘數進一法！）
      var cup = 300, tot = 1000; // 1000 ÷ 300 = 3 ... 100 -> 最少要 4 個杯！
      return H.mkQ(2, 'Мама хочет разлить 1 л супа в миски вместимостью 300 мл каждая. Какое наименьшее количество мисок понадобится, чтобы разлить весь суп?',
        '4 числа', ['3 раза', '5 чисел', '10 чисел'],
        '1 000 ÷ 300 = 3 (миски) и остаток 100 (mL); для оставшихся 100 mL нужна ещё 1 миска (округление в большую сторону), всего понадобится 4 миски!',
        { mode: 'fill', trap: 'Разливание с остатком (округление в большую сторону)' });
    },
    function () { // T18 [陷阱] 排序：混合 L 與 mL 由大至小（全對才給分）
      return H.mkQ(2, 'Расположите «1 л 80 мл, 1 800 мл, 2 л, 950 мл» в порядке убывания — от большего к меньшему (балл только за полностью правильный ответ):',
        '2 л > 1 800 мл > 1 л 80 мл > 950 мл',
        ['2 л > 1 л 80 мл > 1 800 мл > 950 мл', '1 800 мл > 950 мл > 2 л > 1 л 80 мл', '950 мл > 1 л 80 мл > 1 800 мл > 2 л'],
        'Переведём всё в миллилитры: 2 000 mL > 1 800 mL > 1 080 mL > 950 mL.',
        { mode: 'mc', trap: '1 л 80 мл (1080 mL) меньше, чем 1800 mL' });
    },
    function () { // T19 [高階] 混合果汁調配（升與毫升並用，列式應用題）
      var orange = 1, apple = 650, cup = 250, n = 4; // 1000 + 650 - 4*250 = 650 mL
      var tot = orange * 1000 + apple, rem = tot - cup * n;
      return H.mkQ(3, '(Задача с записью решения) Мама смешала 1 л апельсинового сока и ' + apple + ' мл яблочного сока, приготовив фруктовый пунш. Его раздали ' + n + ' детям, и каждый выпил по ' + cup + ' мл. Сколько миллилитров фруктового пунша осталось?',
        rem + ' мл', [(cup * n) + ' мл', tot + ' мл', (rem + 250) + ' мл'],
        'Всего = 1 000 + ' + apple + ' = ' + tot + ' mL; выпили ' + cup + ' × ' + n + ' = ' + (cup * n) + ' mL; осталось ' + tot + ' − ' + (cup * n) + ' = ' + rem + ' мл.',
        { mode: 'word', trap: 'Перевод литров в миллилитры, затем сложение, умножение и вычитание' });
    },
    function () { // T20 [高階] 兩桶水互相傾倒（經典倒水差額題）
      var a = 2400, b = 1200, move = 600;
      return H.mkQ(3, '(Задача на смекалку) В первом ведре 2 л 400 мл воды, во втором ведре — 1 л 200 мл воды. Сколько миллилитров воды нужно перелить из первого ведра во второе, чтобы в обоих вёдрах воды стало поровну?',
        move + ' мл', ['1 200 мл', '1 800 мл', '400 мл'],
        'В первом ведре на 2 400 - 1 200 = 1 200 mL больше, чем во втором; чтобы стало поровну, нужно перелить половину разницы: 1 200 ÷ 2 = 600 мл (не переливайте 1 200 mL!).',
        { mode: 'word', trap: 'Для уравнивания переносится только половина разницы' });
    }
  ];

  // =========================================================================
  // 11. MATH-P3-11-WEIGHT2：公斤（kg）與克（g）複合換算（20 種題型，附磅秤 SVG！）
  // =========================================================================
  B.P3['MATH-P3-11-WEIGHT2'] = [
    function () { // T01 讀磅秤指針（2 kg 磅，每小格 100 g，附 SVG）
      var g = H.pick([600, 800, 1200, 1400, 1700]);
      return H.mkQ(1, 'Посмотрите на весы на рисунке (1 большое деление равно 1 kg, 1 маленькое деление равно 100 g). Сколько граммов (g) весит предмет?',
        g + ' g', [(g + 100) + ' g', (g - 100) + ' g', (g / 10) + ' g'],
        'Стрелка указывает на ' + Math.floor(g / 1000) + ' kg и ещё ' + ((g % 1000) / 100) + ' мал. дел. = ' + g + ' g。',
        { mode: 'fill', svg: H.SVG3.scaleDial(2, g) });
    },
    function () { // T02 公斤化克（1 kg ＝ 1000 g）
      var kg = H.ri(2, 9);
      return H.mkQ(1, kg + ' кг (kg) — это сколько граммов (g)?',
        (kg * 1000) + ' g', [(kg * 100) + ' g', (kg * 10) + ' g', (kg * 10000) + ' g'],
        '1 кг = 1 000 г, поэтому ' + kg + ' кг = ' + (kg * 1000) + ' g。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X 公斤 Y 克化克
      var kg = H.ri(2, 6), g = H.pick([180, 250, 420, 650, 875]), tot = kg * 1000 + g;
      return H.mkQ(1, '"' + kg + ' кг ' + g + ' г» — это сколько граммов?',
        tot + ' г', [(kg * 100 + g) + ' г', (kg + g) + ' г', (tot + 100) + ' г'],
        kg + ' кг = ' + (kg * 1000) + ' г, плюс ' + g + ' г = ' + tot + ' г.', { mode: 'fill' });
    },
    function () { // T04 克化公斤和克
      var kg = H.ri(2, 7), g = H.pick([240, 380, 560, 720]), tot = kg * 1000 + g;
      return H.mkQ(1, tot + ' г — это сколько килограммов и сколько граммов?',
        kg + ' кг ' + g + ' г', [(kg * 10) + ' кг ' + g + ' г', kg + ' кг ' + (g / 10) + ' г', (kg + 1) + ' кг ' + g + ' г'],
        tot + ' г = ' + (kg * 1000) + ' г + ' + g + ' г = ' + kg + ' кг ' + g + ' г.', { mode: 'mc' });
    },
    function () { // T05 選擇合適重量單位（kg 或 g）
      var pack = H.pick([
        ['Масса ученика 3-го класса (около 30 ед.)', 'килограмм (kg)', 'грамм (g)', 'миллиметры (mm)', 'миллилитр (mL)'],
        ['Масса одной клубники (около 20 ед.)', 'грамм (g)', 'килограмм (kg)', 'литр (L)', 'метр (m)'],
        ['Семейная упаковка риса (5 ед.)', 'килограмм (kg)', 'грамм (g)', 'сантиметр (cm)', 'миллилитр (mL)'],
        ['Масса карандаша (около 8 ед.)', 'грамм (g)', 'килограмм (kg)', 'литр (L)', 'километры (km)']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' ». Какая единица массы лучше всего подходит в скобках?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Для лёгких предметов (клубника, карандаш, печенье) используют граммы (g); для тяжёлых (вес человека, мешок риса, арбуз) — килограммы (kg).', { mode: 'mc' });
    },
    function () { // T06 5 kg 磅秤讀整數／半公斤（附 SVG）
      var g = H.pick([1500, 2500, 3500, 4000]);
      var lbl = (g % 1000 === 0) ? ((g / 1000) + ' кг') : (Math.floor(g / 1000) + ' кг ' + (g % 1000) + ' г');
      return H.mkQ(1, 'Посмотрите на весы до 5 kg на рисунке (1 маленькое деление = 100 g). Сколько весит этот пакет с фруктами?',
        lbl, [(g / 100) + ' кг', (Math.floor(g / 1000) + 1) + ' кг', g + ' кг'],
        'Стрелка указывает на ' + lbl + ' (то есть ' + g + ' g)。',
        { mode: 'mc', svg: H.SVG3.scaleDial(5, g) });
    },
    function () { // T07 1 公斤等於幾包 200 g / 250 g / 500 g
      var packG = H.pick([200, 250, 500]), cnt = 1000 / packG;
      return H.mkQ(1, 'Каждая пачка муки весит ' + packG + ' г. Сколько таких пачек муки весят вместе ровно 1 кг?',
        cnt + ' пач.', [(cnt * 2) + ' пач.', (cnt + 1) + ' пач.', '10 пачек'],
        '1 кг = 1 000 г; 1 000 ÷ ' + packG + ' = ' + cnt + ' пач.', { mode: 'fill' });
    },
    function () { // T08 相同物件總重（單重 × 個數）
      var g = H.pick([180, 220, 240, 260]), n = H.ri(3, 5), tot = g * n;
      return H.mkQ(1, 'Каждое яблоко весит ' + g + ' г, ' + n + ' одинаковых яблок — сколько граммов они весят вместе?',
        tot + ' г', [(tot + g) + ' г', (g + n) + ' г', (tot - g) + ' г'],
        g + ' × ' + n + ' = ' + tot + ' г.', { mode: 'fill' });
    },
    function () { // T09 兩袋貨品總重（g 加 g 進位成 kg 和 g）
      var a = H.pick([650, 750, 850]), b = H.pick([550, 650, 750]), tot = a + b;
      return H.mkQ(1, 'Пачка сахара весит ' + a + ' г, пачка соли — ' + b + ' г. Сколько килограммов и граммов они весят вместе?',
        '1 кг ' + (tot - 1000) + ' г', ['1 кг ' + tot + ' г', '2 кг ' + (tot - 1000) + ' г', (tot - 1000) + ' г'],
        a + ' + ' + b + ' = ' + tot + ' г = 1 кг ' + (tot - 1000) + ' г.', { mode: 'mc' });
    },
    function () { // T10 1 公斤減去若干克
      var sub = H.pick([280, 360, 450, 640]), rem = 1000 - sub;
      return H.mkQ(1, 'Из пачки красной фасоли массой 1 кг израсходовали ' + sub + ' г на десерт. Сколько граммов фасоли осталось?',
        rem + ' г', [(100 - sub > 0 ? 100 - sub : rem + 100) + ' г', (rem - 100) + ' г', (1000 + sub) + ' г'],
        '1 000 − ' + sub + ' = ' + rem + ' г.', { mode: 'fill' });
    },
    function () { // T11 比較重量（kg 與 g）
      return H.mkQ(1, 'Сравните «1 кг железа» и «1 000 г ваты». Что тяжелее?',
        'Оба весят одинаково', ['1 кг железа тяжелее', '1 000 г ваты тяжелее', 'Невозможно сравнить'],
        '1 кг = 1 000 г. Независимо от материала — железо это или вата — их масса совершенно одинакова!', { mode: 'mc' });
    },
    function () { // T12 半公斤等於多少克
      return H.mkQ(1, 'Сколько граммов составляет «полкилограмма» свинины?',
        '500 г', ['50 г', '5 г', '250 г'],
        '1 кг = 1 000 г, полкилограмма = 500 г.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 複合單位中間補零（3 kg 50 g ＝ 3050 g！）
      var kg = H.ri(2, 7), g = H.pick([20, 35, 65, 85]), tot = kg * 1000 + g;
      return H.mkQ(2, '"' + kg + ' кг ' + g + ' г» равно скольким граммам? (Не забудьте 0 в разряде сотен!)',
        tot + ' г', [(kg * 100 + g) + ' г', (kg * 1000 + g * 10) + ' г', (kg + g) + ' г'],
        kg + ' кг = ' + (kg * 1000) + ' г, плюс ' + g + ' г = ' + tot + ' г (не пропустите 0 в сотнях, иначе получится ' + (kg * 100 + g) + ' г!).',
        { mode: 'fill', trap: 'Пропуск нуля в сотнях при переводе кг в г' });
    },
    function () { // T14 [陷阱] 連籃稱重求淨重（必須減去空籃重！）
      var tot = H.pick([1850, 2150, 2350]), basket = H.pick([350, 450]), net = tot - basket;
      return H.mkQ(2, 'Корзина с апельсинами вместе с корзиной весит ' + tot + ' г. Известно, что пустая корзина весит ' + basket + ' г. Какова чистая масса апельсинов в граммах?',
        net + ' г', [(tot + basket) + ' г', tot + ' г', (net - basket) + ' г'],
        'Чистая масса = общая масса − масса пустой корзины = ' + tot + ' − ' + basket + ' = ' + net + ' г.',
        { mode: 'fill', trap: 'Нахождение чистой массы (без тары)' });
    },
    function () { // T15 [陷阱] 磅秤讀出兩件物件總重，反推其中一件重量（附 SVG）
      var totG = 1600, known = 950, ans = totG - known;
      return H.mkQ(2, 'Арбуз массой ' + known + ' g положили на весы на рисунке вместе с гроздью винограда (1 деление = 100 g), и весы показали общую массу. Сколько граммов весит гроздь винограда?',
        ans + ' g', [totG + ' g', (totG + known) + ' g', (ans + 100) + ' g'],
        'Общая масса по весам = ' + totG + ' g; масса винограда = ' + totG + ' − ' + known + ' = ' + ans + ' g。',
        { mode: 'fill', svg: H.SVG3.scaleDial(2, totG), trap: 'Считывание показаний весов и вычитание известной массы' });
    },
    function () { // T16 [陷阱] 重量排序（混合 kg 與 g，全對才給分）
      return H.mkQ(2, 'Расположите «2 кг 40 г, 2 400 г, 3 кг, 980 г» в порядке возрастания массы (от самого лёгкого к самому тяжёлому):',
        '980 г < 2 кг 40 г < 2 400 г < 3 кг',
        ['980 г < 2 400 г < 2 кг 40 г < 3 кг', '3 кг < 2 кг 40 г < 980 г < 2 400 г', '2 кг 40 г < 980 г < 2 400 г < 3 кг'],
        'Переводим всё в граммы для сравнения: 980 g < 2 040 g < 2 400 g < 3 000 g.',
        { mode: 'mc', trap: '2 kg 40 g (2040 g) меньше 2400 g' });
    },
    function () { // T17 [陷阱] 電梯／橋樑限重判斷（單位換算比較）
      var limitKg = 2, boxG = 450, n = 5, totG = boxG * n; // 2250 g > 2000 g 超重！
      return H.mkQ(2, 'Эко-сумка выдерживает не более ' + limitKg + ' кг. Если положить в неё ' + n + ' коробок печенья, каждая массой ' + boxG + ' г, будет ли перегруз? На сколько граммов перегруз или сколько ещё можно положить?',
        'Будет перегруз на ' + (totG - limitKg * 1000) + ' г',
        ['Перегруза не будет, можно положить ещё 250 г', 'Ровно 2 кг', 'Будет перегруз на 450 г'],
        '5 × 450 = 2 250 г > 2 000 г (2 кг), перегруз 2 250 − 2 000 = 250 г!',
        { mode: 'mc', trap: 'При сравнении ограничения массы нужно переводить всё в граммы' });
    },
    function () { // T18 [陷阱] 逆向比較重量（「甲比乙輕 450 g，知甲求乙」）
      var a = 1250, diff = 450, b = a + diff;
      return H.mkQ(2, 'Посылка A весит 1 кг 250 г, и она «легче» посылки B на ' + diff + ' г. Сколько граммов весит посылка B?',
        b + ' г', [(a - diff) + ' г', (b + 100) + ' г', (a + 1000) + ' г'],
        'A легче, значит B тяжелее — складываем: 1 250 + ' + diff + ' = ' + b + ' г (увидев слово «легче», не вычитайте по ошибке!).',
        { mode: 'fill', trap: 'Обратное сравнение: при «легче» нужно складывать' });
    },
    function () { // T19 [高階] 1 盒連 6 粒蘋果總重，知空盒重求每粒蘋果重（列式應用題）
      var box = 160, each = H.pick([180, 210, 220]), n = 6, tot = box + each * n;
      return H.mkQ(3, '(Задача с записью выражения) В подарочной коробке лежит ' + n + ' одинаковых яблок, общая масса с коробкой — ' + tot + ' г. Известно, что пустая коробка весит ' + box + ' г. Сколько граммов в среднем весит одно яблоко? (Обязательно запишите выражение со скобками)',
        each + ' г', [Math.round(tot / n) + ' г', (tot - box) + ' г', (each + 20) + ' г'],
        'Выражение: (' + tot + ' − ' + box + ') ÷ ' + n + ' = ' + (tot - box) + ' ÷ ' + n + ' = ' + each + ' г (не забудьте сначала вычесть массу пустой коробки!).',
        { mode: 'word', trap: 'Сначала вычесть массу коробки, затем делить (обязательны скобки)' });
    },
    function () { // T20 [高階] 天平兩邊代換求物件重量（1 西瓜 ＝ 4 蘋果）
      var apple = H.pick([180, 220, 250]), melon = apple * 4, tot = melon + apple * 2;
      return H.mkQ(3, '(Задача на смекалку) На чашечных весах 1 арбуз уравновешивает 4 одинаковых яблока. Если каждое яблоко весит ' + apple + ' г, сколько граммов весят вместе 1 арбуз и 2 яблока?',
        tot + ' г', [melon + ' г', (apple * 5) + ' г', (apple * 8) + ' г'],
        '1 арбуз + 2 яблока = масса 4 + 2 = 6 яблок: ' + apple + ' × 6 = ' + tot + ' г!',
        { mode: 'word', trap: 'Нахождение общей массы путём замены равных величин' });
    }
  ];

  // =========================================================================
  // 12. MATH-P3-12-MONEY3：香港貨幣（三）：元與毫小數對齊加減（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-12-MONEY3'] = [
    function () { // T01 元和角寫成「$」標價
      var d = H.ri(6, 48), c = H.pick([1, 2, 5, 8]);
      var ans = '$' + d + '.' + c + '0';
      return H.mkQ(1, 'Запиши число « ' + d + ' долл. ' + c + ' 0 центов» в виде привычного ценника магазинов Гонконга (с двумя знаками после точки):',
        ans, ['$' + d + '.0' + c, '$' + d + c + '.00', '$' + c + '.' + d + '0'],
        '10 центов = $0.10, поэтому ' + d + ' долл. ' + c + ' 0 центов записывается как ' + ans + '。', { mode: 'mc' });
    },
    function () { // T02 標價轉讀「幾元幾角」
      var d = H.ri(12, 65), c = H.pick([2, 3, 5, 7, 8]);
      return H.mkQ(1, 'На ценнике канцтоваров написано «$' + d + '.' + c + ' 0», сколько это долларов и центов?',
        d + ' долл. ' + c + ' цзяо', [d + ' долл. ' + (c * 10) + ' цзяо', c + ' долл. ' + d + ' цзяо', d + ' долл. ' + c + ' центов'],
        'Первая цифра после точки означает десятки центов, значит это ' + d + ' долл. ' + c + ' 0 центов.', { mode: 'mc' });
    },
    function () { // T03 兩件貨品標價相加（無進位）
      var d1 = H.ri(12, 35), c1 = H.ri(1, 4), d2 = H.ri(10, 28), c2 = H.ri(1, 4);
      var tot = H.rd(d1 + d2 + (c1 + c2) / 10, 1);
      return H.mkQ(1, 'Шариковая ручка стоит ' + d1 + ' долл. ' + c1 + ' 0 центов, а тетрадь — ' + d2 + ' долл. ' + c2 + ' 0 центов. Сколько всего долларов нужно заплатить?',
        tot.toFixed(1) + ' руб.', [H.rd(tot + 1, 1).toFixed(1) + ' руб.', H.rd(tot - 1, 1).toFixed(1) + ' руб.', H.rd(tot + 0.2, 1).toFixed(1) + ' руб.'],
        'Складываем доллары с долларами, центы с центами: ' + d1 + '.' + c1 + ' + ' + d2 + '.' + c2 + ' = ' + tot.toFixed(1) + ' руб.', { mode: 'fill' });
    },
    function () { // T04 兩件貨品相加（角滿 10 進 1 元！）
      var d1 = H.ri(15, 38), c1 = H.ri(6, 9), d2 = H.ri(11, 29), c2 = H.ri(5, 8);
      var tot = H.rd(d1 + d2 + (c1 + c2) / 10, 1);
      return H.mkQ(1, 'Вычисление: $' + d1 + '.' + c1 + '0 + $' + d2 + '.' + c2 + '0 =',
        '$' + tot.toFixed(2), ['$' + H.rd(tot - 1, 2).toFixed(2), '$' + H.rd(tot + 1, 2).toFixed(2), '$' + H.rd(tot + 0.1, 2).toFixed(2)],
        c1 + ' 0 центов + ' + c2 + ' цзяо = ' + (c1 + c2) + ' 0 центов (переносим 1 долл., остаётся ' + (c1 + c2 - 10) + ' 0 центов), итого $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T05 標價減法（退 1 元變 10 角！）
      var d1 = H.ri(25, 58), c1 = H.ri(1, 4), d2 = H.ri(10, 20), c2 = H.ri(6, 9);
      var diff = H.rd((d1 + c1 / 10) - (d2 + c2 / 10), 1);
      return H.mkQ(1, 'Вычисление: $' + d1 + '.' + c1 + '0 − $' + d2 + '.' + c2 + '0 =',
        '$' + diff.toFixed(2), ['$' + H.rd(diff + 1, 2).toFixed(2), '$' + H.rd(diff - 0.1, 2).toFixed(2), '$' + H.rd(diff + 0.2, 2).toFixed(2)],
        c1 + ' 0 центов меньше ' + c2 + ' 0 центов, занимаем 1 долл. как 100 центов: $' + d1 + '.' + c1 + '0 − $' + d2 + '.' + c2 + '0 = $' + diff.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T06 硬幣換算（幾個 5 角／2 元湊成某元）
      var dollars = H.ri(4, 12);
      return H.mkQ(1, 'Сколько монет по «50 центов ($0.50)» составят ровно ' + dollars + ' долл.?',
        (dollars * 2) + ' шт.', [dollars + ' шт.', (dollars * 5) + ' шт.', (dollars * 10) + ' шт.'],
        '2 монеты по 50 центов = 1 долл., поэтому для ' + dollars + ' долл. нужно ' + dollars + ' × 2 = ' + (dollars * 2) + ' монет по 50 центов.', { mode: 'fill' });
    },
    function () { // T07 香港紙幣找換（一張 100 元可換幾張 20 元）
      var note = H.pick([100, 500]), small = H.pick([20, 50]);
      var cnt = note / small;
      return H.mkQ(1, 'Одну купюру в ' + note + ' гонконгских долларов можно ровно разменять на сколько купюр по ' + small + ' долл.?',
        cnt + ' шт.', [(cnt * 2) + ' шт.', (cnt + 1) + ' шт.', (cnt - 1) + ' шт.'],
        note + ' ÷ ' + small + ' = ' + cnt + ' шт.).', { mode: 'fill' });
    },
    function () { // T08 數香港硬幣總值
      var n5 = H.ri(2, 4), n2 = H.ri(2, 4), n50c = H.pick([1, 3]);
      var tot = H.rd(n5 * 5 + n2 * 2 + n50c * 0.5, 1);
      return H.mkQ(1, 'В кошельке ' + n5 + ' шт. по 5 долл., ' + n2 + ' шт. по 2 долл. и ' + n50c + ' монет по 50 центов. Сколько всего это долларов?',
        '$' + tot.toFixed(2), ['$' + H.rd(tot + 1, 2).toFixed(2), '$' + H.rd(tot - 0.5, 2).toFixed(2), '$' + H.rd(tot + 2, 2).toFixed(2)],
        (n5 * 5) + ' + ' + (n2 * 2) + ' + ' + (n50c * 0.5).toFixed(1) + ' = $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T09 付款找回（整十元減元角）
      var paid = 50, price = H.pick([23.5, 28.4, 34.8, 37.2]);
      var change = H.rd(paid - price, 1);
      return H.mkQ(1, 'Купили книгу сказок за $' + price.toFixed(2) + ', заплатили купюрой в 50 долл. Сколько долларов сдачи нужно получить?',
        '$' + change.toFixed(2), ['$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2), '$' + price.toFixed(2)],
        '$50.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T10 比較兩店價錢相差
      var p1 = H.pick([18.8, 22.5, 26.4]), p2 = H.rd(p1 - H.pick([2.9, 3.6, 4.7]), 1);
      var diff = H.rd(p1 - p2, 1);
      return H.mkQ(1, 'Такой же термос в магазине A стоит $' + p1.toFixed(2) + ', а в магазине B — $' + p2.toFixed(2) + '. На сколько долларов дешевле в магазине B, чем в магазине A?',
        '$' + diff.toFixed(2), ['$' + H.rd(diff + 1, 2).toFixed(2), '$' + H.rd(p1 + p2, 2).toFixed(2), '$' + H.rd(diff - 0.2, 2).toFixed(2)],
        '$' + p1.toFixed(2) + ' − $' + p2.toFixed(2) + ' = $' + diff.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T11 香港流通硬幣種類常識
      return H.mkQ(1, 'Какого из перечисленных номиналов НЕТ среди монет Гонконга, находящихся сейчас в обращении?',
        '3 долл.', ['2 долл.', '5 цзяо', '10 руб.'],
        'В обращении в Гонконге есть монеты 10 центов, 20 центов, 50 центов, 1, 2, 5 и 10 долларов; монеты 3 доллара нет.', { mode: 'mc' });
    },
    function () { // T12 三件小食合計
      var a = 6.5, b = 8.8, c = 4.7, tot = H.rd(a + b + c, 1);
      return H.mkQ(1, 'Аня купила яичный тарт за $' + a.toFixed(2) + ', сок за $' + b.toFixed(2) + ' и булочку за $' + c.toFixed(2) + '. Сколько всего долларов нужно заплатить?',
        '$' + tot.toFixed(2), ['$19.00', '$21.00', '$18.50'],
        '6.50 + 8.80 + 4.70 = $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 整元減元角退位（$100 － $36.40 易錯算 $64.40！）
      var price = H.pick([36.4, 42.7, 58.6, 63.8]);
      var change = H.rd(100 - price, 1);
      var wrong = H.rd(100 - Math.floor(price) + (price % 1), 1);
      return H.mkQ(2, 'Купили школьный рюкзак за $' + price.toFixed(2) + ', заплатили купюрой в 100 долл. Сколько долларов сдачи нужно получить? (Внимательно с переходом через разряд!)',
        '$' + change.toFixed(2), ['$' + wrong.toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2)],
        'Запишем $100 как $100.00 и займём 1 доллар: $100.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + ' (не ошибитесь и не получите $' + wrong.toFixed(2) + '!)。',
        { mode: 'fill', trap: 'Забыт заём 1 доллара при вычитании из целого числа долларов' });
    },
    function () { // T14 [陷阱] 小數點不對齊陷阱（$12 ＋ $4.50 ≠ $16.05！）
      var a = H.ri(14, 28), b = H.pick([3.5, 4.8, 6.2, 7.5]), ans = H.rd(a + b, 1);
      return H.mkQ(2, 'Альбом для рисования стоит ' + a + ' долл., а набор цветных карандашей — $' + b.toFixed(2) + '. Сколько долларов стоят оба товара вместе?',
        '$' + ans.toFixed(2), ['$' + H.rd(a / 10 + b, 2).toFixed(2), '$' + H.rd(ans + 1, 2).toFixed(2), '$' + H.rd(ans - 0.5, 2).toFixed(2)],
        a + ' долл. — это $' + a + '.00; складываем, выравнивая точку: $' + a + '.00 + $' + b.toFixed(2) + ' = $' + ans.toFixed(2) + '。',
        { mode: 'fill', trap: 'Не выровнена десятичная точка при сложении целых долларов и долларов с центами' });
    },
    function () { // T15 [陷阱] 「差多少元才夠買」（還欠款項）
      var have = H.pick([34.5, 42.8, 56.4]), price = H.rd(have + H.pick([15.8, 17.6, 23.9]), 1);
      var shortAmt = H.rd(price - have, 1);
      return H.mkQ(2, 'Игрушечная модель стоит $' + price.toFixed(2) + '，' + H.pick(H.NAMES) + ' сейчас есть только $' + have.toFixed(2) + '. Сколько долларов ему не хватает для покупки?',
        '$' + shortAmt.toFixed(2), ['$' + H.rd(shortAmt + 1, 2).toFixed(2), '$' + H.rd(price + have, 2).toFixed(2), '$' + H.rd(shortAmt - 0.2, 2).toFixed(2)],
        'Не хватает = $' + price.toFixed(2) + ' − $' + have.toFixed(2) + ' = $' + shortAmt.toFixed(2) + '。',
        { mode: 'fill', trap: 'Вычитание с займом при нахождении недостающей суммы' });
    },
    function () { // T16 [陷阱] 價目表多餘資訊干擾
      var p1 = 12.8, p2 = 9.5, p3 = 25.0;
      var tot = H.rd(p1 + p2, 1);
      return H.mkQ(2, 'Прайс-лист буфета: сэндвич — $12.80, горячий шоколад — $9.50, салат — $25.00. Дима купил только один сэндвич и один горячий шоколад. Сколько долларов он должен заплатить?',
        '$' + tot.toFixed(2), ['$47.30', '$37.80', '$34.50'],
        'Цена салата — лишнее условие. Итого = $12.80 + $9.50 = $' + tot.toFixed(2) + '。',
        { mode: 'fill', trap: 'Отвлекающая лишняя информация в прайс-листе' });
    },
    function () { // T17 [陷阱] 4 元 5 仙（$4.05）vs 4 元 5 角（$4.50）！
      var d = H.ri(3, 9), c = H.pick([2, 5, 8]);
      return H.mkQ(2, 'Запиши число « ' + d + ' долл. ' + c + ' 0 центов» в виде ценника Саша написал «$' + d + '.0' + c + ' ». Правильно ли он написал? Как нужно написать правильно?',
        'Неправильно, нужно писать $' + d + '.' + c + '0',
        ['Правильно, именно $' + d + '.0' + c, 'Неправильно, нужно писать $' + d + '.00' + c, 'Неправильно, нужно писать $0. ' + d + c],
        c + ' цзяо = ' + (c * 10) + ' центов, нужно писать в разряде десятых как $' + d + '.' + c + '0($' + d + '.0' + c + ' означает ' + c + ' центов!).',
        { mode: 'mc', trap: 'Ошибочная запись десятых долей в разряде сотых ($X.0Y вместо $X.Y0)' });
    },
    function () { // T18 [陷阱] 付兩張紙幣（例如兩張 20 元 ＝ 40 元）求找回
      var price = H.pick([28.6, 31.4, 33.8]), paid = 40, change = H.rd(paid - price, 1);
      return H.mkQ(2, 'На канцтовары нужно всего $' + price.toFixed(2) + '. Маша заплатила ДВУМЯ купюрами по 20 долл. Сколько долларов сдачи она должна получить?',
        '$' + change.toFixed(2), ['$' + H.rd(Math.abs(20 - price), 2).toFixed(2), '$' + H.rd(50 - price, 2).toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2)],
        'Две купюры по 20 долл. — это $40.00; сдача = $40.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + '。',
        { mode: 'fill', trap: 'Подсчёт общей суммы при оплате несколькими купюрами' });
    },
    function () { // T19 [高階] 買兩件貨品加「買滿 50 元減 5 元」優惠找回（列式應用題）
      var p1 = 28.5, p2 = 26.8, disc = 5, paid = 100;
      var net = H.rd(p1 + p2 - disc, 1), change = H.rd(paid - net, 1);
      return H.mkQ(3, '(Задача с записью выражения) Акция в супермаркете: «при покупке от $50 скидка $5». Мама купила фрукты за $28.50 и молоко за $26.80, заплатив купюрой в 100 долл. Сколько долларов сдачи она должна получить? (Обязательно запишите выражение со скобками)',
        '$' + change.toFixed(2), ['$' + net.toFixed(2), '$' + H.rd(paid - p1 - p2, 2).toFixed(2), '$' + H.rd(change - 5, 2).toFixed(2)],
        'Выражение: 100 − (28.50 + 26.80 − 5) = 100 − 50.30 = $' + change.toFixed(2) + '。',
        { mode: 'word', trap: 'Скидка при достижении суммы и сдача со 100 долларов в десятичной записи' });
    },
    function () { // T20 [高階] 買 2 件相同貨品總價找回（小數連加＋退位）
      var p = H.pick([16.8, 18.5, 22.4]), paid = 50;
      var tot = H.rd(p * 2, 1), change = H.rd(paid - tot, 1);
      return H.mkQ(3, '(Задача с записью выражения) Каждая коробка шоколада стоит $' + p.toFixed(2) + ', папа купил 2 коробки и заплатил купюрой 50 $. Сколько денег он получит сдачи?',
        '$' + change.toFixed(2), ['$' + tot.toFixed(2), '$' + H.rd(paid - p, 2).toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2)],
        '2 коробки стоят $' + p.toFixed(2) + ' + $' + p.toFixed(2) + ' = $' + tot.toFixed(2) + '; сдача: $50.00 - $' + tot.toFixed(2) + ' = $' + change.toFixed(2) + '。',
        { mode: 'word', trap: 'Сумма за два одинаковых товара и расчёт сдачи' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ru'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 13. MATH-P3-13-PARALLEL：平行線（20 種題型，附線段 SVG！）
  // =========================================================================
  B.P3['MATH-P3-13-PARALLEL'] = [
    function () { // T01 辨認平行線（附 SVG）
      return H.mkQ(1, 'Посмотри на прямые A и B на рисунке. Как они расположены друг относительно друга?',
        'Параллельны друг другу (образуют пару параллельных прямых)', ['Перпендикулярны друг другу', 'Пересекаются под острым углом', 'Кривые линии'],
        'Как бы далеко ни продолжать прямые A и B в обе стороны, они никогда не пересекутся, а расстояние между ними везде одинаковое — это параллельные прямые.',
        { mode: 'mc', svg: H.SVG3.parallelLines('parallel') });
    },
    function () { // T02 辨認垂直線與平行線區別（附 SVG）
      return H.mkQ(1, 'На рисунке две прямые пересекаются под прямым углом (90°). Как называются такие прямые?',
        'Перпендикулярные прямые (взаимно перпендикулярны)', ['Параллельные прямые (параллельны друг другу)', 'Кривая линия', 'Дуги'],
        'Прямые, пересекающиеся под прямым углом, называются перпендикулярными, а прямые, которые никогда не пересекаются, — параллельными.',
        { mode: 'mc', svg: H.SVG3.parallelLines('perp') });
    },
    function () { // T03 平行線的核心定義
      return H.mkQ(1, 'Какое из следующих определений пары параллельных прямых на одной плоскости самое точное?',
        'Две прямые никогда не пересекаются, и расстояние между ними по перпендикуляру везде одинаковое',
        ['Два отрезка являются параллельными, если на рисунке они не соприкасаются', 'Два отрезка, длина которых обязательно должна быть одинаковой', 'Две прямые, которые обязательно расположены горизонтально'],
        'Главное свойство параллельных прямых — они не пересекаются при бесконечном продолжении и находятся на одинаковом расстоянии друг от друга, независимо от длины и наклона.', { mode: 'mc' });
    },
    function () { // T04 生活中的平行線實例
      var good = H.pick(['Два прямых рельса железнодорожного пути', 'Верхний и нижний ровные края линейки', 'Белые прямые полосы пешеходного перехода («зебры»)', 'Верхняя и нижняя стороны прямоугольной школьной доски']);
      return H.mkQ(1, 'Какой из следующих примеров из жизни лучше всего иллюстрирует параллельные прямые?',
        good, ['Два раскрытых лезвия ножниц', 'Часовая и минутная стрелки часов ровно в 3 часа', 'Две линии латинской буквы «V»'],
        good + ' находятся на одинаковом расстоянии друг от друга и не пересекаются — это пример параллельных прямых.', { mode: 'mc' });
    },
    function () { // T05 數長方形有多少組平行線
      return H.mkQ(1, 'Сколько пар параллельных противоположных сторон у прямоугольника?',
        '2 пары', ['1 пара', '4 пары', '0 пар'],
        'У прямоугольника есть 1 пара противоположных сторон сверху и снизу и 1 пара слева и справа — всего 2 пары параллельных сторон.', { mode: 'mc' });
    },
    function () { // T06 數梯形有多少組平行線（附 SVG）
      return H.mkQ(1, 'Посмотри на трапецию на рисунке. Сколько у неё пар параллельных сторон и какие это стороны?',
        'Только 1 пара (верхняя сторона A и нижняя сторона C)', ['2 пары (A и C, а также B и D)', '4 пары', 'Нет параллельных сторон'],
        'У трапеции параллельна только одна пара противоположных сторон (A // C); боковые стороны B и D при продолжении вверх пересекутся.',
        { mode: 'mc', svg: H.SVG3.parallelLines('trap') });
    },
    function () { // T07 數三角形有沒有平行邊
      return H.mkQ(1, 'Сколько максимум пар параллельных сторон может быть у треугольника?',
        '0 пар (нет параллельных сторон)', ['1 пара', '2 пары', '3 пары'],
        'Любые две стороны треугольника пересекаются в вершине, поэтому у него не может быть параллельных сторон!', { mode: 'mc' });
    },
    function () { // T08 正六邊形有多少組平行對邊
      return H.mkQ(1, 'Сколько пар параллельных противоположных сторон у правильного шестиугольника?',
        '3 пары', ['2 пары', '6 пар', '1 пара'],
        'У правильного шестиугольника 6 сторон, они параллельны попарно: 6 ÷ 2 = 3 пары параллельных сторон.', { mode: 'mc' });
    },
    function () { // T09 平行線間垂直距離處處相等（數值題）
      var d = H.ri(3, 9);
      return H.mkQ(1, 'Прямые A и B параллельны друг другу. Если на левом конце расстояние по перпендикуляру между ними равно ' + d + ' cm, то каким будет расстояние по перпендикуляру между ними, если сдвинуться на 20 cm вправо (в cm)?',
        d + ' cm', [(d + 20) + ' cm', (d * 2) + ' cm', '20 cm'],
        'Между параллельными прямыми расстояние везде одинаковое: как далеко вправо ни сдвинуться, оно по-прежнему равно ' + d + ' cm!', { mode: 'fill' });
    },
    function () { // T10 畫平行線的工具方法
      return H.mkQ(1, 'Какой набор чертёжных инструментов обычно используют, чтобы точно провести прямую, параллельную данной, сдвигая один инструмент вдоль другого?',
        'Линейку и прямоугольный угольник', ['Только циркуль', 'Только ластик', 'Только транспортир'],
        'Приложите один катет прямоугольного угольника к линейке и сдвиньте его вдоль неё — так можно точно провести параллельную прямую.', { mode: 'mc' });
    },
    function () { // T11 英文字母找平行線
      var good = H.pick(['H', 'E', 'F', 'N', 'Z']);
      return H.mkQ(1, 'Какая из следующих печатных заглавных латинских букв содержит пару параллельных линий?',
        good, ['L', 'T', 'V'],
        'Буква ' + good + ' содержит параллельные друг другу линии; в буквах L и T есть только перпендикулярные линии, а в букве V стороны пересекаются.', { mode: 'mc' });
    },
    function () { // T12 判斷是否平行（斜放的平行線仍是平行線！）
      return H.mkQ(1, 'Две прямые наклонены вправо вверх под углом 45°, и расстояние между ними везде одинаковое. Являются ли они параллельными?',
        'Да, параллельные прямые могут быть горизонтальными, вертикальными или наклонными',
        ['Нет, параллельные прямые должны быть горизонтальными', 'Нет, наклонные линии не могут быть параллельными', 'Только вертикальные линии считаются параллельными'],
        'Если две прямые на одной плоскости никогда не пересекаются, они параллельны при любом направлении (горизонтальном, вертикальном или наклонном)!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 視覺看起來未相交但延長後會相交的線段！（附 SVG）
      return H.mkQ(2, 'Посмотри на два зелёных отрезка на рисунке: сейчас они не пересекаются. Являются ли они параллельными и почему?',
        'Нет, потому что расстояние между ними сужается и при продолжении вправо они обязательно пересекутся',
        ['Да, потому что на рисунке эти две линии не соприкасаются', 'Да, потому что обе линии прямые', 'Невозможно определить'],
        'Чтобы определить параллельность, нужно проверить, пересекутся ли линии при бесконечном продолжении! На рисунке слева шире, а справа уже — при продолжении они пересекутся, значит, они не параллельны!',
        { mode: 'mc', svg: H.SVG3.parallelLines('converge'), trap: 'Непересекающиеся короткие отрезки ошибочно приняты за параллельные' });
    },
    function () { // T14 [陷阱] 兩條長度不同的線段能否互相平行？
      return H.mkQ(2, 'Отрезок А длиной 3 cm и отрезок Б длиной 10 cm расположены горизонтально, и расстояние между ними везде 4 cm. Параллельны ли они?',
        'Параллельны друг другу (параллельность не зависит от длины отрезков)', ['Не параллельны, так как их длины не равны', 'Не параллельны, так как один из них слишком короткий', 'Их можно считать только перпендикулярными'],
        'Параллельность зависит только от того, одинаково ли направление и не пересекаются ли линии при продолжении, и совсем не зависит от длины самих отрезков!',
        { mode: 'mc', trap: 'Ошибочное мнение, что параллельные отрезки должны быть равной длины' });
    },
    function () { // T15 [陷阱] 同垂直於第三條直線的兩條直線互相平行！
      return H.mkQ(2, 'На одной плоскости прямая A перпендикулярна прямой C, и прямая B тоже перпендикулярна прямой C (A и B — разные прямые). Как расположены прямые A и B относительно друг друга?',
        'Параллельны друг другу', ['Перпендикулярны друг другу', 'Пересекаются под острым углом', 'Никак не связаны друг с другом'],
        'Две прямые на одной плоскости, перпендикулярные одной и той же прямой, обязательно параллельны друг другу (например, две стойки лестницы перпендикулярны перекладине).',
        { mode: 'mc', trap: 'Две прямые, перпендикулярные третьей прямой, параллельны' });
    },
    function () { // T16 [陷阱] 平行線間的「垂線段最短」（斜線比垂直距離長！）
      var d = H.ri(4, 8);
      return H.mkQ(2, 'Расстояние по перпендикуляру между двумя параллельными прямыми равно ' + d + ' cm. Если соединить эти две прямые наклонным отрезком, какой обязательно будет его длина?',
        'Больше ' + d + ' cm', ['Равна ' + d + ' cm', 'Меньше ' + d + ' cm', 'Обязательно ' + (d * 2) + ' cm'],
        'Перпендикулярный отрезок между двумя параллельными прямыми — самый короткий, поэтому любой наклонный отрезок обязательно длиннее расстояния по перпендикуляру, равного ' + d + ' cm!',
        { mode: 'mc', trap: 'Перпендикуляр между параллельными прямыми — наименьший отрезок' });
    },
    function () { // T17 [陷阱] 字母「E」有幾組平行線？（3 條橫線兩兩平行 ＝ 3 對！）
      return H.mkQ(2, 'В заглавной букве «E» верхний, средний и нижний горизонтальные отрезки параллельны друг другу. Сколько всего пар параллельных отрезков можно из них составить?',
        '3 пары (верхний со средним, средний с нижним, верхний с нижним)', ['1 пара', '2 пары', '6 пар'],
        '3 параллельные линии можно объединить в пары так: 1-я со 2-й, 2-я с 3-й, 1-я с 3-й — всего 3 пары!',
        { mode: 'mc', trap: 'Из 3 параллельных линий получается 3 пары, а не 2' });
    },
    function () { // T18 [陷阱] 同一組平行線之間畫出所有垂直線段，它們的關係是？
      return H.mkQ(2, 'Между двумя горизонтальными параллельными прямыми провели 3 перпендикулярных отрезка, соединяющих верхнюю и нижнюю прямые. Каковы их длины и взаимное расположение?',
        'Их длины равны, и они параллельны друг другу',
        ['Их длины разные, но они параллельны друг другу', 'Их длины равны, но они пересекаются', 'Самый длинный — только средний отрезок'],
        'Расстояние между параллельными прямыми везде одинаковое, а отрезки, перпендикулярные одной прямой, параллельны друг другу. Значит, все 3 перпендикулярных отрезка и равны по длине, и параллельны!',
        { mode: 'mc', trap: 'Все перпендикуляры между параллельными прямыми равны и параллельны' });
    },
    function () { // T19 [高階] 兩組平行線相交圍成甚麼圖形？
      return H.mkQ(3, '(Задача на сообразительность) Если на одной плоскости пересечь две пары параллельных прямых разных направлений, то какой фигурой обязательно будет образованный ими четырёхугольник?',
        'Параллелограмм', ['Трапеция', 'Квадрат', 'Треугольник'],
        'Образованный четырёхугольник имеет две пары параллельных противоположных сторон, поэтому он обязательно является параллелограммом (а если прямые пересекаются под прямым углом — прямоугольником или квадратом, которые тоже являются параллелограммами)!',
        { mode: 'mc', trap: 'При пересечении двух пар параллельных прямых всегда образуется параллелограмм' });
    },
    function () { // T20 [高階] 數方格／漢字「田」或「井」的平行線對數
      return H.mkQ(3, '(Задача на сообразительность) Сколько пар параллельных сторон у правильного пятиугольника? (Будьте внимательны с многоугольниками с нечётным числом сторон!)',
        '0 пар (нет параллельных сторон)', ['1 пара', '2 пары', '5 пар'],
        'Параллельные противоположные стороны есть только у правильных многоугольников с чётным числом сторон (квадрат, правильный шестиугольник, правильный восьмиугольник…); у правильного пятиугольника нет ни одной пары параллельных сторон!',
        { mode: 'mc', trap: 'У правильных многоугольников с нечётным числом сторон нет параллельных сторон' });
    }
  ];

  // =========================================================================
  // 14. MATH-P3-14-QUADS2：平行四邊形與梯形的特性（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-14-QUADS2'] = [
    function () { // T01 平行四邊形定義
      return H.mkQ(1, 'Каким из следующих свойств обязательно обладает параллелограмм?',
        'Противоположные стороны попарно параллельны и равны по длине',
        ['Параллельна только одна пара противоположных сторон', 'Все четыре стороны обязательно равны', 'Все четыре угла обязательно прямые'],
        'У параллелограмма противоположные стороны попарно параллельны и равны, а противоположные углы равны; но углы не обязательно прямые, и не обязательно равны все четыре стороны.', { mode: 'mc' });
    },
    function () { // T02 梯形定義（香港標準：只有一組對邊平行！）
      return H.mkQ(1, 'Как называется четырёхугольник, у которого параллельна только одна пара противоположных сторон?',
        'Трапеция', ['Параллелограмм', 'Прямоугольник', 'Квадрат'],
        'Четырёхугольник, у которого параллельна только одна пара противоположных сторон, называется трапецией.', { mode: 'mc', svg: H.SVG3.parallelLines('trap') });
    },
    function () { // T03 平行四邊形對邊相等求未知邊長
      var a = H.ri(7, 15), b = H.ri(4, 6);
      return H.mkQ(1, 'Две смежные стороны параллелограмма имеют длины ' + a + ' cm и ' + b + ' cm. Чему равны длины двух других его сторон (в cm)?',
        a + ' cm и ' + b + ' cm', [a + ' cm и ' + a + ' cm', b + ' cm и ' + b + ' cm', (a + b) + ' cm и ' + b + ' cm'],
        'У параллелограмма противоположные стороны равны, поэтому длины двух других сторон тоже равны ' + a + ' cm и ' + b + ' cm。', { mode: 'mc' });
    },
    function () { // T04 平行四邊形周界（四邊相加）
      var a = H.ri(8, 15), b = H.ri(4, 7), p = 2 * (a + b);
      return H.mkQ(1, 'Две смежные стороны параллелограмма имеют длины ' + a + ' см и ' + b + ' см. Чему равна сумма длин всех четырёх сторон (периметр) в см?',
        p + ' см', [(a + b) + ' см', (a * b) + ' см', (2 * a + b) + ' см'],
        'Противоположные стороны равны, периметр = (' + a + ' + ' + b + ') × 2 = ' + p + ' см.', { mode: 'fill' });
    },
    function () { // T05 直角梯形的直角數量
      return H.mkQ(1, 'Сколько прямых углов в прямоугольной трапеции?',
        '2 монеты', ['1 монета', '3 раза', '4 числа'],
        'Основания трапеции параллельны. Если одна боковая сторона перпендикулярна основанию, она образует по прямому углу и с верхним, и с нижним основанием — всего 2 прямых угла!', { mode: 'mc' });
    },
    function () { // T06 等腰梯形的特性
      return H.mkQ(1, 'Каким ещё особым свойством, кроме одной пары параллельных противоположных сторон, обладает равнобедренная трапеция?',
        'Две её непараллельные боковые стороны равны по длине', ['Верхнее и нижнее основания равны по длине', 'Все четыре стороны равны', 'Все четыре угла прямые'],
        'У равнобедренной трапеции равны две боковые стороны (а основания не должны быть равны, иначе получится параллелограмм!).', { mode: 'mc' });
    },
    function () { // T07 香港集合包容定義：正方形與長方形均屬平行四邊形！
      return H.mkQ(1, 'Согласно программе начальной школы Гонконга по математике, какой из следующих четырёхугольников относится к параллелограммам?',
        'И прямоугольник, и квадрат являются параллелограммами',
        ['Параллелограммами считаются только наклонные фигуры, а прямоугольник — нет', 'Трапеция является параллелограммом', 'Только квадрат считается параллелограммом, а прямоугольник — нет'],
        'И у прямоугольника, и у квадрата две пары параллельных противоположных сторон, поэтому они полностью соответствуют определению параллелограмма!', { mode: 'mc' });
    },
    function () { // T08 飲管選材砌平行四邊形
      return H.mkQ(1, 'Саша хочет сложить параллелограмм из 4 трубочек. Какой набор длин трубочек подойдёт для этого?',
        '6 cm, 6 cm, 9 cm, 9 cm', ['5 cm, 6 cm, 7 cm, 8 cm', '4 cm, 4 cm, 4 cm, 8 cm', '5 cm, 5 cm, 6 cm, 9 cm'],
        'Противоположные стороны параллелограмма должны быть равны, поэтому длины 4 трубочек должны образовывать две пары равных чисел (6, 6, 9, 9).', { mode: 'mc' });
    },
    function () { // T09 飲管選材砌梯形
      return H.mkQ(1, 'Какой набор длин сторон лучше всего подойдёт, чтобы сложить равнобедренную трапецию?',
        'Верхнее основание 5 cm, нижнее основание 9 cm, обе боковые стороны по 6 cm',
        ['Верхнее основание 7 cm, нижнее основание 7 cm, обе боковые стороны по 6 cm', 'Все четыре стороны по 6 cm', 'Верхнее основание 5 cm, нижнее основание 9 cm, боковые стороны 4 cm и 7 cm'],
        'В равнобедренной трапеции боковые стороны должны быть равны, а верхнее и нижнее основания — разной длины (если оба основания по 7 cm, получится параллелограмм!).', { mode: 'mc' });
    },
    function () { // T10 梯形的上底、下底與腰
      return H.mkQ(1, 'Как называется пара параллельных противоположных сторон в трапеции?',
        'Верхнее и нижнее основания', ['Две боковые стороны', 'Диагонали', 'Высота и наклонная сторона'],
        'Параллельная пара сторон в трапеции — это «верхнее основание» и «нижнее основание» (даже если трапеция расположена боком, параллельные стороны всё равно называются основаниями!).', { mode: 'mc' });
    },
    function () { // T11 平行四邊形活動易變形特性（生活應用）
      return H.mkQ(1, 'Раздвижные железные ворота и складные вешалки часто делают в виде сетки из «параллелограммов». Какое свойство параллелограмма при этом используется?',
        'Легко сдвигается и меняет форму (не обладает жёсткостью)', ['Никогда не меняет форму (обладает жёсткостью)', 'Имеет только одну пару параллельных сторон', 'Все четыре угла всегда прямые'],
        'Треугольник обладает жёсткостью и не меняет форму, а параллелограмм легко сдвигается и меняет форму, поэтому он удобен для раздвижных ворот.', { mode: 'mc' });
    },
    function () { // T12 判斷是否屬於四邊形
      return H.mkQ(1, 'Сколько сторон и сколько углов у параллелограмма и у трапеции?',
        '4 стороны, 4 угла', ['3 стороны, 3 угла', '4 стороны, 2 угла', '5 сторон, 5 углов'],
        'Обе фигуры являются четырёхугольниками: у каждой по 4 прямые стороны и по 4 угла.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 釘板上把平行四邊形其中一個頂點移動一格變梯形
      return H.mkQ(2, 'На геоборде резинкой выложен прямоугольник (верхняя сторона 5 делений, нижняя сторона 5 делений). Если оттянуть только правый верхний угол резинки вправо на 2 деления (верхняя сторона станет 7 делений, нижняя — 5 делений), какой четырёхугольник получится?',
        'Прямоугольная трапеция', ['Параллелограмм', 'Квадрат', 'Ромб'],
        'Верхнее и нижнее основания остаются параллельными, но больше не равны (7 ≠ 5), а слева сохраняются два прямых угла, поэтому получается «прямоугольная трапеция»!',
        { mode: 'mc', trap: 'Перемещение одной вершины на геоборде превращает параллелограмм в трапецию' });
    },
    function () { // T14 [陷阱] 一個梯形【最多】可以有多少個直角？（2 個，不可能是 3 個！）
      return H.mkQ(2, 'Какое наибольшее количество прямых углов может быть в трапеции?',
        '2 монеты', ['1 монета', '3 раза', '4 числа'],
        'Если у четырёхугольника 3 прямых угла, то и 4-й угол обязательно будет прямым, и он станет прямоугольником (две пары параллельных сторон — это уже не трапеция!). Значит, у трапеции может быть не более 2 прямых углов!',
        { mode: 'mc', trap: 'У трапеции не может быть 3 или 4 прямых угла' });
    },
    function () { // T15 [陷阱] 一個梯形【最多】可以有多少條邊相等？（3 條！）
      return H.mkQ(2, 'Какое наибольшее количество сторон трапеции могут иметь равную длину?',
        '3 стороны', ['2 стороны', '4 стороны', '0 шт.'],
        'Если все 4 стороны равны, то это ромб или квадрат (две пары параллельных сторон, не трапеция); но в равнобедренной трапеции, где «верхнее основание = левая боковая сторона = правая боковая сторона», могут быть равны 3 стороны!',
        { mode: 'mc', trap: 'У трапеции максимум 3 равные стороны (при 4 равных получится ромб)' });
    },
    function () { // T16 [陷阱] 橫放的梯形辨別（平行對邊在左右！）
      return H.mkQ(2, 'Трапецию повернули на 90° боком так, что параллельные противоположные стороны оказались слева и справа. Останется ли она трапецией?',
        'Да, форма фигуры не меняется при повороте', ['Нет, параллельные стороны трапеции должны быть сверху и снизу', 'Превратится в параллелограмм', 'Превратится в прямоугольник'],
        'Пока «только одна пара противоположных сторон параллельна», на какой бы угол фигуру ни повернули, она остаётся трапецией!',
        { mode: 'mc', trap: 'При повороте форма фигуры не меняется' });
    },
    function () { // T17 [陷阱] 長方形框架拉斜成平行四邊形，邊長與角怎變？
      return H.mkQ(2, 'Рамку в форме прямоугольника перекосили в обычный параллелограмм. Как изменились длины её четырёх сторон и четыре угла?',
        'Длины всех четырёх сторон не изменились; четыре прямых угла стали двумя острыми и двумя тупыми углами',
        ['Все четыре стороны стали короче; четыре угла остались прямыми', 'Противоположные стороны перестали быть равными; получилась трапеция', 'Все четыре стороны стали длиннее; появились два прямых угла'],
        'Длины сторон рамки не изменились, поэтому противоположные стороны по-прежнему равны и параллельны; но 4 угла по 90° превратились в 2 острых и 2 тупых угла.',
        { mode: 'mc', trap: 'При перекосе рамки длины сторон не меняются, а углы меняются' });
    },
    function () { // T18 [陷阱] 多項分類（全對才給分）：以下哪些有兩組平行邊？
      return H.mkQ(2, 'Среди фигур «квадрат, прямоугольник, обычный параллелограмм, прямоугольная трапеция, равнобедренная трапеция» сколько видов фигур имеют «две пары параллельных противоположных сторон»? (Засчитывается только полностью верный ответ)',
        '3 вида (квадрат, прямоугольник, обычный параллелограмм)', ['1 вид (только обычный параллелограмм)', '2 вида (прямоугольник и квадрат)', 'Все 5 видов'],
        'Оба вида трапеций имеют только одну пару параллельных сторон; квадрат, прямоугольник и обычный параллелограмм — всего 3 вида фигур имеют две пары параллельных сторон.',
        { mode: 'mc', trap: 'При классификации четырёхугольников легко забыть учесть квадрат и прямоугольник' });
    },
    function () { // T19 [高階] 用等腰梯形與平行四邊形拼圖求周界（應用題）
      var top = 5, bot = 9, leg = 6;
      var p = top + bot + 2 * leg;
      return H.mkQ(3, '(Задача) У равнобедренной трапеции верхнее основание ' + top + ' cm, нижнее основание ' + bot + ' cm, а боковая сторона ' + leg + ' cm. Если обвести лентой длиной 30 cm вокруг этой равнобедренной трапеции, хватит ли ленты? Сколько cm останется или не хватит?',
        'Хватит, останется ' + (30 - p) + ' cm', ['Не хватит, не хватает ' + (30 - p) + ' cm', 'Хватит, останется ' + (30 - top - bot - leg) + ' cm', 'Хватит ровно'],
        'У равнобедренной трапеции обе боковые стороны равны ' + leg + ' cm, периметр = ' + top + ' + ' + bot + ' + ' + leg + ' + ' + leg + ' = ' + p + ' cm < 30 cm, останется 30 - ' + p + ' = ' + (30 - p) + ' cm。',
        { mode: 'word', trap: 'Для вычисления периметра равнобедренной трапеции нужно сложить обе боковые стороны' });
    },
    function () { // T20 [高階] 從梯形剪一刀分出最大平行四邊形（邊長推理）
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), leg = H.ri(5, 9);
      return H.mkQ(3, '(Задача на смекалку) Из трапеции с верхним основанием ' + top + ' cm, нижним основанием ' + bot + ' cm и левой боковой стороной ' + leg + ' cm сделали разрез параллельно левой боковой стороне, разделив её на параллелограмм и треугольник. Чему равна длина основания этого треугольника (в cm)?',
        (bot - top) + ' cm', [top + ' cm', bot + ' cm', leg + ' cm'],
        'Верхнее и нижнее основания получившегося параллелограмма равны ' + top + ' cm, поэтому оставшаяся часть нижнего основания (то есть основание треугольника) = ' + bot + ' − ' + top + ' = ' + (bot - top) + ' cm!',
        { mode: 'word', trap: 'Связь между основанием треугольника и параллелограммом при разрезании трапеции' });
    }
  ];

  // =========================================================================
  // 15. MATH-P3-15-TRIS：三角形分類與重疊身分（20 種題型，附三角形 SVG！）
  // =========================================================================
  B.P3['MATH-P3-15-TRIS'] = [
    function () { // T01 辨認等邊三角形（附 SVG）
      var s = H.ri(5, 11);
      return H.mkQ(1, 'Посмотри на длины трёх сторон треугольника на рисунке. Какой это треугольник?',
        'Равносторонний треугольник', ['Разносторонний треугольник', 'Прямоугольный треугольник', 'Тупоугольный треугольник'],
        'Все три стороны имеют длину ' + s + ' cm (все три стороны равны), поэтому это равносторонний треугольник.',
        { mode: 'mc', svg: H.SVG3.triFig('equi', s, s, s) });
    },
    function () { // T02 辨認等腰三角形（附 SVG）
      var leg = H.ri(7, 12), base = H.ri(4, 6);
      return H.mkQ(1, 'Посмотри на длины сторон треугольника на рисунке. Какой это треугольник?',
        'Равнобедренный треугольник', ['Равносторонний треугольник', 'Разносторонний треугольник', 'Прямоугольный треугольник'],
        'Две стороны имеют равную длину (по ' + leg + ' cm), а третья отличается — это равнобедренный треугольник.',
        { mode: 'mc', svg: H.SVG3.triFig('iso', leg, leg, base) });
    },
    function () { // T03 辨認直角三角形（附 SVG）
      return H.mkQ(1, 'Посмотри на рисунок: у этого треугольника есть один прямой угол, а длины всех трёх сторон разные (6 cm, 8 cm, 10 cm). Как называется этот треугольник?',
        'Прямоугольный треугольник', ['Равносторонний треугольник', 'Равнобедренный треугольник', 'Прямоугольный равнобедренный треугольник'],
        'Есть один прямой угол и все три стороны разные — это прямоугольный треугольник (не равнобедренный).',
        { mode: 'mc', svg: H.SVG3.triFig('right', 6, 8, 10) });
    },
    function () { // T04 辨認等腰直角三角形（雙重身分！附 SVG）
      var s = H.ri(5, 10);
      return H.mkQ(1, 'Посмотри на рисунок: у этого треугольника есть прямой угол, а обе стороны, образующие прямой угол, равны ' + s + ' cm. Какие два вида треугольников он одновременно объединяет?',
        'Равнобедренный прямоугольный треугольник (и равнобедренный, и прямоугольный)',
        ['Равносторонний прямоугольный треугольник', 'Разносторонний прямоугольный треугольник', 'Только равнобедренный, но не прямоугольный треугольник'],
        'Есть и две равные стороны, и один прямой угол, поэтому он называется «равнобедренный прямоугольный треугольник».',
        { mode: 'mc', svg: H.SVG3.triFig('isoRight', s, s, '') });
    },
    function () { // T05 等邊三角形求周界
      var s = H.ri(6, 18), p = 3 * s;
      return H.mkQ(1, 'Одна сторона равностороннего треугольника равна ' + s + ' см. Чему равен его периметр (в см)?',
        p + ' см', [(s * 4) + ' см', (s * 2) + ' см', (s + 3) + ' см'],
        'У равностороннего треугольника все три стороны равны: ' + s + ' × 3 = ' + p + ' см.', { mode: 'fill' });
    },
    function () { // T06 已知等邊三角形周界反推邊長
      var s = H.ri(7, 19), p = 3 * s;
      return H.mkQ(1, 'Из проволоки длиной ' + p + ' cm сложили ровно один равносторонний треугольник. Чему равна длина его стороны (в cm)?',
        s + ' cm', [(p / 2) + ' cm', (p - 3) + ' cm', (s + 2) + ' cm'],
        'Длина стороны = ' + p + ' ÷ 3 = ' + s + ' cm。', { mode: 'fill' });
    },
    function () { // T07 等腰三角形已知腰與底求周界
      var leg = H.ri(8, 14), base = H.ri(5, 9), p = 2 * leg + base;
      return H.mkQ(1, 'Основание равнобедренного треугольника равно ' + base + ' cm, а боковая сторона ' + leg + ' cm. Чему равен его периметр (в cm)?',
        p + ' cm', [(leg + base) + ' cm', (2 * base + leg) + ' cm', (3 * leg) + ' cm'],
        'Обе боковые стороны равны ' + leg + ' cm, периметр = ' + leg + ' + ' + leg + ' + ' + base + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T08 已知等腰三角形周界與底求腰長
      var base = H.ri(6, 12), leg = H.ri(8, 15), p = base + 2 * leg;
      return H.mkQ(1, 'Периметр равнобедренного треугольника равен ' + p + ' cm, а основание — ' + base + ' cm. Чему равна длина каждой боковой стороны (в cm)?',
        leg + ' cm', [(p - base) + ' cm', (leg + 2) + ' cm', Math.round(p / 3) + ' cm'],
        'Боковая сторона = (' + p + ' − ' + base + ') ÷ 2 = ' + (p - base) + ' ÷ 2 = ' + leg + ' cm。', { mode: 'fill' });
    },
    function () { // T09 三角形穩定性生活應用
      return H.mkQ(1, 'Рамы велосипедов и стальные фермы мостов часто делают из «треугольных» конструкций. Какое свойство треугольника при этом используется?',
        'Прочный, не меняет форму (обладает жёсткостью)', ['Легко растягивается и сжимается', 'Все три стороны обязательно равны', 'Обязательно есть прямой угол'],
        'Когда длины трёх сторон треугольника заданы, его форму нельзя изменить — он обладает высокой жёсткостью.', { mode: 'mc' });
    },
    function () { // T10 數一個三角形有多少條邊和頂點
      return H.mkQ(1, 'Каким свойством обладают три внутренних угла равностороннего треугольника?',
        'Все три угла равны (все острые)', ['Один прямой угол и два острых', 'Один тупой угол и два острых', 'Все три угла разной величины'],
        'У равностороннего треугольника равны все три стороны и полностью равны все три угла (все острые, по 60°).', { mode: 'mc' });
    },
    function () { // T11 不等邊三角形判斷
      return H.mkQ(1, 'Какой набор длин сторон образует «разносторонний треугольник»?',
        '5 cm, 7 cm, 9 cm', ['6 cm, 6 cm, 8 cm', '7 cm, 7 cm, 7 cm', '5 cm, 5 cm, 8 cm'],
        'Длины всех трёх сторон 5, 7 и 9 разные, поэтому это разносторонний треугольник.', { mode: 'mc' });
    },
    function () { // T12 用飲管拼等腰三角形
      return H.mkQ(1, 'На столе лежат 4 трубочки длиной 4 cm, 7 cm, 7 cm и 10 cm. Нужно выбрать 3 трубочки, чтобы сложить равнобедренный треугольник. Какие можно выбрать?',
        'Выбрать 7 cm, 7 cm и 4 cm (или 7 cm, 7 cm и 10 cm)',
        ['Выбрать 4 cm, 7 cm и 10 cm', 'Можно складывать только из всех 4 трубочек сразу', 'Сложить равнобедренный треугольник невозможно'],
        'Нужно обязательно взять две равные трубочки по 7 cm как боковые стороны и добавить 4 cm или 10 cm в качестве основания (7 + 7 > 10).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 香港集合包含定義：等邊三角形屬於等腰三角形！（核心必考！）
      return H.mkQ(2, 'Согласно классификации в курсе математики начальной школы Гонконга, какое из следующих утверждений «верное»?',
        'Все равносторонние треугольники относятся к равнобедренным',
        ['Равносторонние треугольники не относятся к равнобедренным', 'Все равнобедренные треугольники являются равносторонними', 'Равносторонний треугольник может быть прямоугольным'],
        'Равнобедренный треугольник определяется как треугольник, у которого «хотя бы две стороны равны». У равностороннего треугольника равны все три стороны, значит, условие «хотя бы две стороны равны» выполняется, и он обязательно относится к равнобедренным!',
        { mode: 'mc', trap: 'Определение включения множеств (Гонконг): равносторонний треугольник относится к равнобедренным' });
    },
    function () { // T14 [陷阱] 一個三角形最多有多少個直角？（只能有 1 個！）
      return H.mkQ(2, 'Какое наибольшее количество прямых углов может быть в треугольнике?',
        '1 монета', ['2 монеты', '3 раза', '0 граней'],
        'Если бы было 2 прямых угла, две стороны были бы параллельны и не смогли бы пересечься, образовав третью вершину (и сумма углов превысила бы 180°), поэтому может быть не более 1 прямого угла!',
        { mode: 'mc', trap: 'В треугольнике может быть не более 1 прямого угла' });
    },
    function () { // T15 [陷阱] 等邊三角形能否同時是「直角三角形」？
      return H.mkQ(2, 'Соня говорит: «Я могу нарисовать равносторонний прямоугольный треугольник». Вы согласны? Почему?',
        'Не согласен(на): у равностороннего треугольника все три угла равны (все острые), прямого угла быть не может',
        ['Согласен(на): если выпрямить равносторонний треугольник, получится прямой угол', 'Согласен(на): если разрезать квадрат пополам, получится равносторонний прямоугольный треугольник', 'Не согласен(на): у равностороннего треугольника есть тупой угол'],
        'Разрезанный пополам квадрат — это «равнобедренный» прямоугольный треугольник (гипотенуза длиннее катетов), а вовсе не равносторонний прямоугольный! У равностороннего треугольника все три угла всегда острые, по 60°!',
        { mode: 'mc', trap: 'Путаница равнобедренного прямоугольного с равносторонним прямоугольным треугольником' });
    },
    function () { // T16 [陷阱] 三角形三邊不等式（兩短邊之和必須「大於」最長邊！）
      return H.mkQ(2, 'Из какого набора трубочек «нельзя» сложить треугольник? (Обрати внимание на сумму двух меньших сторон!)',
        '3 cm, 4 cm, 8 cm', ['4 cm, 5 cm, 6 cm', '5 cm, 5 cm, 8 cm', '6 cm, 7 cm, 10 cm'],
        '3 + 4 = 7 < 8: сумма длин двух меньших сторон меньше самой длинной стороны, поэтому треугольник не замкнётся!',
        { mode: 'mc', trap: 'Сумма длин двух меньших сторон должна быть больше третьей стороны' });
    },
    function () { // T17 [陷阱] 兩短邊之和「剛好等於」最長邊也不能圍成三角形！
      return H.mkQ(2, 'Можно ли сложить треугольник, соединив концы трёх трубочек длиной 4 cm, 5 cm и 9 cm?',
        'Нельзя, потому что 4 + 5 = 9 — они просто сложатся в одну прямую линию',
        ['Можно, получится разносторонний треугольник', 'Можно, получится прямоугольный треугольник', 'Можно, получится равнобедренный треугольник'],
        'Сумма двух меньших сторон должна быть «строго больше» третьей стороны (при 4 + 5 = 9 трубочки вытянутся в прямую линию, и треугольник не получится!).',
        { mode: 'mc', trap: 'Если сумма двух меньших сторон равна третьей стороне, треугольник всё равно не получится' });
    },
    function () { // T18 [陷阱] 已知等腰三角形兩邊長（如 3 cm 和 7 cm），求周界！（腰必是 7 cm！）
      return H.mkQ(2, 'У равнобедренного треугольника две стороны равны 3 cm и 7 cm. Чему равен периметр этого равнобедренного треугольника (в cm)? (Внимательно проверь, можно ли его сложить!)',
        '17 cm', ['13 cm', 'Подойдёт и 13 cm, и 17 cm', '10 cm'],
        'Если боковая сторона равна 3 cm: 3 + 3 = 6 < 7 — треугольник не сложится! Значит, боковая сторона должна быть 7 cm, стороны треугольника — 7, 7 и 3, а периметр = 7 + 7 + 3 = 17 cm!',
        { mode: 'fill', trap: 'При нахождении периметра равнобедренного треугольника по двум сторонам нужно отсеять лишний вариант с помощью неравенства треугольника' });
    },
    function () { // T19 [高階] 用鐵線由正方形改圍等邊三角形（列式應用題）
      var sqS = H.pick([6, 9, 12, 15]), p = 4 * sqS, triS = p / 3;
      return H.mkQ(3, '(Текстовая задача) Проволоку, из которой сложили квадрат со стороной ' + sqS + ' cm, разогнули и сложили из неё равносторонний треугольник. Чему равна сторона этого равностороннего треугольника (в cm)?',
        triS + ' cm', [sqS + ' cm', p + ' cm', (triS + 2) + ' cm'],
        'Общая длина проволоки = ' + sqS + ' × 4 = ' + p + ' cm; сторона равностороннего треугольника = ' + p + ' ÷ 3 = ' + triS + ' cm。',
        { mode: 'word', trap: 'Сохранение периметра при переходе к другой фигуре' });
    },
    function () { // T20 [高階] 遮蓋露出一角猜三角形類型
      return H.mkQ(3, '(Задача на смекалку) В конверте спрятан треугольник, и виден только «один острый угол». Каким может быть этот треугольник?',
        'Возможен остроугольный, прямоугольный или тупоугольный треугольник',
        ['Обязательно остроугольный треугольник', 'Обязательно равносторонний треугольник', 'Точно не тупоугольный треугольник'],
        'В любом треугольнике есть не менее 2 острых углов! Поэтому по одному видному острому углу нельзя определить остальные два — возможны все три вида треугольников!',
        { mode: 'mc', trap: 'У любого треугольника не менее двух острых углов' });
    }
  ];

  // =========================================================================
  // 16. MATH-P3-16-GRIDMAP：地圖與位置進階（多步方向路線追蹤，20 種題型）
  // =========================================================================
  function genMap3() {
    var ps = H.pickN(['Школьные ворота', 'Спортивная площадка', 'Библиотека', 'Кабинет музыки', 'Беседка', 'Столовая', 'Кабинет ИЗО', 'Актовый зал', 'Сад'], 9);
    return { items: ps, svg: H.SVG3.gridMap(ps) };
  }

  B.P3['MATH-P3-16-GRIDMAP'] = [
    function () { // T01 單步讀圖：正北／正南／正東／正西（附 SVG）
      var m = genMap3();
      var pack = H.pick([[1, 'север'], [7, 'юг'], [5, 'восток'], [3, 'запад']]);
      return H.mkQ(1, 'Посмотри на план школы: « ' + m.items[pack[0]] + ' » стоит от « ' + m.items[4] + ' » — в каком направлении?',
        pack[1], ['север', 'юг', 'восток', 'запад'].filter(function (x) { return x !== pack[1]; }),
        'если центр — ' + m.items[4] + ', то ' + m.items[pack[0]] + ' находится от него в направлении: ' + pack[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 單步讀圖：由中心出發找指定方向地點（附 SVG）
      var m = genMap3();
      var pack = H.pick([[1, 'север'], [7, 'юг'], [5, 'восток'], [3, 'запад']]);
      var bads = [1, 7, 5, 3].filter(function (i) { return i !== pack[0]; }).map(function (i) { return m.items[i]; });
      return H.mkQ(1, 'Посмотрите на рисунок: какое место находится от « ' + m.items[4] + ' » — какое место обозначено как 【 ' + pack[1] + ' 】?',
        m.items[pack[0]], bads,
        'Начиная со дня ' + m.items[4] + ' и глядя на ' + pack[1] + ' Это именно ' + m.items[pack[0]] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 四個主要方向口訣（上北、下南、左西、右東）
      return H.mkQ(1, 'На обычной карте, если прямо вверху находится «север», то какие стороны света находятся прямо слева и прямо справа?',
        'Слева — запад, справа — восток', ['Слева — восток, справа — запад', 'Слева — юг, справа — север', 'Слева — север, справа — юг'],
        'Правило для обычной карты: «сверху север, снизу юг, слева запад, справа восток».', { mode: 'mc' });
    },
    function () { // T04 相反方向速答
      var pack = H.pick([['восток', 'запад'], ['запад', 'восток'], ['север', 'юг'], ['юг', 'север']]);
      return H.mkQ(1, 'Какое направление прямо противоположно направлению « ' + pack[0] + ' » — какое направление прямо противоположно этому?',
        pack[1], [pack[0], pack[0] === 'восток' || pack[0] === 'запад' ? 'север' : 'восток', pack[0] === 'восток' || pack[0] === 'запад' ? 'юг' : 'запад'],
        'Восток противоположен западу, а юг — северу, поэтому противоположное направление — ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T05 兩步直線路線追蹤（由左上出發，附 SVG）
      var m = genMap3();
      // items[0] -> 向東 1 格 items[1] -> 向南 1 格 items[4]
      return H.mkQ(1, 'Посмотрите на рисунок: Саша от « ' + m.items[0] + ' », прошёл сначала 1 клетку на восток, а затем 1 клетку на юг. Куда он придёт?',
        m.items[4], [m.items[1], m.items[3], m.items[5]],
        m.items[0] + ' → (на восток) ' + m.items[1] + ' → (на юг) ' + m.items[4] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T06 兩步路線追蹤（由左下出發，附 SVG）
      var m = genMap3();
      // items[6] -> 向北 2 格 items[0] -> 向東 1 格 items[1]
      return H.mkQ(1, 'Посмотрите на рисунок: Аня вышла из « ' + m.items[6] + ' », прошёл сначала 2 клетки на север, а затем 1 клетку на восток. Куда он придёт?',
        m.items[1], [m.items[0], m.items[4], m.items[2]],
        m.items[6] + ' на 2 клетки на север до объекта ' + m.items[0] + ', затем на 1 клетку на восток до объекта ' + m.items[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T07 選擇正確兩步路線（由左下到右上，附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Посмотри на рисунок. Чтобы от объекта « ' + m.items[6] + ' » пойти по линиям сетки (по диагонали нельзя) и дойти до объекта « ' + m.items[2] + ' », какой из следующих маршрутов правильный?',
        'Пройти 2 клетки на восток, затем 2 клетки на север',
        ['Пройти 2 клетки на запад, затем 2 клетки на север', 'Пройти 2 клетки на восток, затем 2 клетки на юг', 'Пройти 1 клетку на восток, затем 2 клетки на север'],
        m.items[6] + ' находится в левом нижнем углу, ' + m.items[2] + ' находится в правом верхнем углу: нужно пройти 2 клетки на восток и 2 клетки на север.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T08 指南針紅色指針永遠指向哪一方？
      return H.mkQ(1, 'На какое направление всегда указывает конец стрелки компаса с буквой «N» при ориентировании на улице?',
        'север', ['юг', 'восток', 'запад'],
        'Буква N означает North (север), S — South (юг), E — East (восток), W — West (запад).', { mode: 'mc' });
    },
    function () { // T09 格數換算實際距離（每格 50 米）
      var stepM = H.pick([50, 100]), steps = H.ri(3, 5), dist = stepM * steps;
      return H.mkQ(1, 'На плане по клеткам 1 клетка соответствует расстоянию ' + stepM + ' м на местности. Аня сначала прошла 2 клетки на север, а затем на восток — ' + (steps - 2) + ' кл. Сколько всего метров она прошла?',
        dist + ' м', [(stepM * 2) + ' м', steps + ' м', (dist + stepM) + ' м'],
        'Всего пройдено ' + steps + ' кл.: ' + stepM + ' × ' + steps + ' = ' + dist + ' м.', { mode: 'fill' });
    },
    function () { // T10 順時針四方向順序
      var pack = H.pick([['Север', 'Восток'], ['Восток', 'Юг'], ['Юг', 'Запад'], ['Запад', 'Север']]);
      return H.mkQ(1, 'Сначала ты стоишь лицом в направлении « ' + pack[0] + ' ». В какую сторону ты будешь смотреть после поворота направо на прямой угол?',
        pack[1] + ' (сторона света)', [pack[0] + ' (сторона света)', pack[1] === 'Восток' || pack[1] === 'Запад' ? 'юг' : 'запад', pack[1] === 'Восток' ? 'запад' : 'восток'],
        'Поворот направо = поворот по часовой стрелке на 90° (С→В→Ю→З→С): от направления ' + pack[0] + ' к направлению ' + pack[1] + '.', { mode: 'mc' });
    },
    function () { // T11 邊格讀圖：同豎列上下關係（附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Посмотрите на рисунок: « ' + m.items[8] + ' » стоит от « ' + m.items[2] + ' » — в каком направлении?',
        'юг', ['север', 'восток', 'запад'],
        m.items[8] + ' Между днями: ' + m.items[2] + ' находится прямо снизу, поэтому это юг.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T12 邊格讀圖：同橫排左右關係（附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Посмотрите на рисунок: « ' + m.items[3] + ' » стоит от « ' + m.items[5] + ' » — в каком направлении?',
        'запад', ['восток', 'север', 'юг'],
        m.items[3] + ' Между днями: ' + m.items[5] + ' находится прямо слева, поэтому это запад.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 三步折返路線（先東後西抵消！附 SVG）
      var m = genMap3();
      // 從 items[0] 出發：向東 2 格(2) -> 向南 2 格(8) -> 向西 1 格(7)
      return H.mkQ(2, 'Посмотри на рисунок. Дима вышел от объекта « ' + m.items[0] + ' », прошёл сначала 2 клетки на восток, затем 2 клетки на юг и наконец 1 клетку на запад. Где он остановился?',
        m.items[7], [m.items[8], m.items[6], m.items[4]],
        m.items[0] + ' → (восток 2) ' + m.items[2] + ' → (юг 2) ' + m.items[8] + ' → (запад 1) ' + m.items[7] + '。',
        { mode: 'mc', svg: m.svg, trap: 'Отслеживание положения после трёх поворотов' });
    },
    function () { // T14 [陷阱] 倒推起點！（已知走法與終點，反推原本在哪裏！附 SVG）
      var m = genMap3();
      // 終點 items[5]，走法是「向東 1 格，再向南 1 格」-> 倒推：向北 1 格(2) -> 向西 1 格(1)！
      return H.mkQ(2, 'Посмотри на рисунок. Максим вышел из какого-то места, прошёл сначала 1 клетку на восток, затем 1 клетку на юг и в итоге пришёл к объекту « ' + m.items[5] + ' ». Откуда он вышел 【изначально】?',
        m.items[1], [m.items[8], m.items[4], m.items[2]],
        'При обратном расчёте идём в противоположном направлении и обратном порядке: от объекта ' + m.items[5] + ' на 1 клетку на север до объекта ' + m.items[2] + ', затем на 1 клетку на запад обратно к началу ' + m.items[1] + '!',
        { mode: 'mc', svg: m.svg, trap: 'Поиск начала пути в обратном порядке и направлении' });
    },
    function () { // T15 [陷阱] 回程路線描述（方向相反＋次序倒轉！）
      return H.mkQ(2, 'По дороге в школу Саша вышел из дома, прошёл сначала 300 м на 【север】, затем 200 м на 【восток】 и пришёл в школу. Как ему идти домой после уроков тем же путём?',
        'Сначала пройти 200 м на запад, затем 300 м на юг',
        ['Сначала пройти 300 м на юг, затем 200 м на запад', 'Сначала пройти 200 м на восток, затем 300 м на север', 'Сначала пройти 300 м на запад, затем 200 м на юг'],
        'На обратном пути нужно «сначала пройти второй участок, а потом первый» и «на каждом участке поменять направление на противоположное»: сначала 200 м на запад, затем 300 м на юг!',
        { mode: 'mc', trap: 'Забыт обратный порядок участков на обратном пути' });
    },
    function () { // T16 [陷阱] 參考點對調：「A 在 B 的東方 → B 在 A 的西方」
      var pl = H.pickTwo(H.PLACES);
      return H.mkQ(2, pl[0] + ' Между днями: ' + pl[1] + ' находится в 400 м прямо к югу. Вопрос: ' + pl[1] + ' Между днями: ' + pl[0] + ' — в каком направлении?',
        'Прямо на север', ['Прямо на юг', 'Прямо на восток', 'Прямо на запад'],
        'При смене точки отсчёта берётся противоположное направление: ' + pl[1] + ' Между днями: ' + pl[0] + ' прямо к северу.',
        { mode: 'mc', trap: 'Смена направления при смене точки отсчёта' });
    },
    function () { // T17 [陷阱] 面向「南方」時，左面是「東方」！（容易搞反！）
      return H.mkQ(2, 'Когда ты стоишь лицом на «юг», какая сторона света находится 【слева】 от тебя? (Осторожно: не перепутай с правилом «слева запад, справа восток»!)',
        'восток', ['запад', 'север', 'юг'],
        'Правило «слева запад, справа восток» действует только лицом на север! Когда стоишь лицом на юг, тело повёрнуто на 180°, поэтому слева оказывается восток, а справа — запад!',
        { mode: 'mc', trap: 'Ошибочное применение правила «слева запад, справа восток» лицом на юг' });
    },
    function () { // T18 [陷阱] 走一圈回到起點（缺少的最後一步！）
      return H.mkQ(2, 'Робот вышел из начальной точки, прошёл 4 клетки на север, затем 3 клетки на восток и потом 4 клетки на юг. Как ему пройти напрямик обратно в начальную точку?',
        'Пройти 3 клетки на запад', ['Пройти 3 клетки на восток', 'Пройти 4 клетки на юг', 'Пройти 4 клетки на север'],
        '4 клетки на север и 4 клетки на юг взаимно погашают друг друга, поэтому сейчас робот находится в 3 клетках прямо к востоку от старта — значит, нужно пройти 3 клетки на запад!',
        { mode: 'mc', trap: 'Возврат в начало после взаимного погашения шагов на север и юг' });
    },
    function () { // T19 [高階] 淨位移計算（東 500 m，西 200 m，現距起點多遠及方向）
      var e = 500, w = 200, net = e - w;
      return H.mkQ(3, '(Текстовая задача) На прямой набережной, тянущейся с запада на восток, Максим вышел от причала и сначала пробежал на восток ' + e + ' м, затем развернулся и пробежал на запад ' + w + ' м. На каком расстоянии от причала он сейчас находится и с какой стороны от причала?',
        'На расстоянии ' + net + ' м к востоку от причала',
        ['На расстоянии ' + (e + w) + ' м к востоку от причала', 'На расстоянии ' + net + ' м к западу от причала', 'На расстоянии 200 м к западу от причала'],
        'Сначала на восток ' + e + ' м, затем обратно на запад ' + w + ' м; итоговое смещение = ' + e + ' − ' + w + ' = ' + net + ' м, он всё ещё к востоку от причала (обрати внимание: спрашивается «на каком расстоянии от причала», а не общий пробег 700 м!).',
        { mode: 'mc', trap: 'Различение расстояния от старта и всего пройденного пути' });
    },
    function () { // T20 [高階] 四步路線找最短繞道距離（附 SVG，每格 40 m）
      var m = genMap3();
      return H.mkQ(3, '(Текстовая задача) Посмотри на рисунок: 1 клетка равна 40 м (по диагонали ходить нельзя). Соня хочет пойти от « ' + m.items[0] + ' » и дошла до « ' + m.items[8] + ' », обязательно зайдя по пути в « ' + m.items[4] + ' » за вещами. Какое наименьшее число клеток ей нужно пройти? Сколько это всего метров?',
        'Минимум 4 клетки, всего 160 м', ['Минимум 2 клетки, всего 80 м', 'Минимум 3 клетки, всего 120 м', 'Минимум 5 клеток, всего 200 м'],
        'От левого верхнего угла до центра минимум 2 клетки (1 на восток, 1 на юг), от центра до правого нижнего угла минимум 2 клетки (1 на восток, 1 на юг), всего 4 клетки = 4 × 40 = 160 м.',
        { mode: 'word', svg: m.svg, trap: 'Перевод наименьшего числа шагов по сетке в метры' });
    }
  ];

  // =========================================================================
  // 17. MATH-P3-17-BARCHART：棒形圖（一）：一格代表 1、2、5 及半格讀數（20 種題型）
  // =========================================================================
  function genBar3(step, halfIdx) {
    var cats = H.pickN(['яблоко', 'апельсин', 'Банан', 'Виноград', 'Арбуз', 'Манго'], 4);
    var mults = H.shuffle([2, 3, 4, 5]);
    var vals = mults.map(function (m) { return m * step; });
    if (halfIdx != null && step === 2) vals[halfIdx] = vals[halfIdx] - 1; // 半格 = 1！
    var yMax = step * 6;
    return { cats: cats, vals: vals, yMax: yMax, step: step, svg: H.SVG3.barSmall(cats, vals, yMax, step, 'Количество человек', false) };
  }

  B.P3['MATH-P3-17-BARCHART'] = [
    function () { // T01 讀取一格代表 1 的棒形圖（SVG）
      var b = genBar3(1, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Посмотри на столбчатую диаграмму (1 деление — 1 человек). Сколько учеников больше всего любят « ' + b.cats[idx] + ' »?',
        b.vals[idx] + ' чел.', [(b.vals[idx] + 1) + ' чел.', (b.vals[idx] - 1) + ' чел.', (b.vals[idx] * 2) + ' чел.'],
        b.cats[idx] + ' — высота столбца соответствует отметке ' + b.vals[idx] + ' чел.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T02 讀取一格代表 2 的棒形圖（SVG）
      var b = genBar3(2, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Посмотри на столбчатую диаграмму (1 деление — 2 человека). Сколько учеников любят « ' + b.cats[idx] + ' »?',
        b.vals[idx] + ' чел.', [(b.vals[idx] / 2) + ' чел.', (b.vals[idx] + 2) + ' чел.', (b.vals[idx] - 2) + ' чел.'],
        'Каждое деление вертикальной оси обозначает 2 человека, ' + b.cats[idx] + ' занимает ' + (b.vals[idx] / 2) + ' кл. = ' + b.vals[idx] + ' чел.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T03 讀取一格代表 5 的棒形圖（SVG）
      var b = genBar3(5, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Посмотри на столбчатую диаграмму (1 деление — 5 человек). Сколько учеников любят « ' + b.cats[idx] + ' »?',
        b.vals[idx] + ' чел.', [(b.vals[idx] / 5) + ' чел.', (b.vals[idx] + 5) + ' чел.', (b.vals[idx] - 5) + ' чел.'],
        'Каждое деление обозначает 5 человек, поэтому ' + b.cats[idx] + ' — ' + b.vals[idx] + ' чел.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T04 判斷縱軸每 1 格代表幾個單位（SVG）
      var step = H.pick([1, 2, 5]), b = genBar3(step, null);
      return H.mkQ(1, 'Посмотри на столбчатую диаграмму: сколько человек обозначает «1 деление» вертикальной оси?',
        step + ' чел.', [step === 1 ? '2 чел.' : '1 человек', step === 5 ? '10 человек' : '5 чел.', (step * 4) + ' чел.'],
        'На вертикальной оси от 0 до первой линии сетки значение равно ' + step + ', значит, каждое деление обозначает ' + step + ' чел.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T05 找出最受歡迎的項目（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mx = Math.max.apply(null, b.vals), idx = b.vals.indexOf(mx);
      return H.mkQ(1, 'Какой фрукт по диаграмме самый популярный среди учеников?',
        b.cats[idx], b.cats.filter(function (_, i) { return i !== idx; }),
        b.cats[idx] + ' — самый высокий столбец (' + mx + ' чел.), поэтому этот фрукт самый популярный.',
        { mode: 'mc', svg: b.svg });
    },
    function () { // T06 找出最少人選擇的項目（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mn = Math.min.apply(null, b.vals), idx = b.vals.indexOf(mn);
      return H.mkQ(1, 'Какой фрукт по диаграмме выбрало меньше всего учеников?',
        b.cats[idx], b.cats.filter(function (_, i) { return i !== idx; }),
        b.cats[idx] + ' — самый низкий столбец (' + mn + ' чел.).',
        { mode: 'mc', svg: b.svg });
    },
    function () { // T07 計算四組受訪總人數（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var tot = b.vals.reduce(function (a, c) { return a + c; }, 0);
      return H.mkQ(1, 'Сколько всего учеников опросили по данным диаграммы?',
        tot + ' чел.', [(tot - b.vals[0]) + ' чел.', (tot + step) + ' чел.', (tot / step) + ' чел.'],
        'Сложим количество учеников в четырёх группах: ' + b.vals.join(' + ') + ' = ' + tot + ' чел.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T08 最多與最少相差人數（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mx = Math.max.apply(null, b.vals), mn = Math.min.apply(null, b.vals);
      return H.mkQ(1, 'По рисунку: на сколько человек больше любят самый популярный фрукт, чем самый непопулярный?',
        (mx - mn) + ' чел.', [(mx + mn) + ' чел.', mx + ' чел.', ((mx - mn) / step) + ' чел.'],
        mx + ' − ' + mn + ' = ' + (mx - mn) + ' чел.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T09 某數據需要畫多少格（一格代表 5）
      var grids = H.ri(3, 8), val = grids * 5;
      return H.mkQ(1, 'На столбчатой диаграмме с масштабом «1 клетка = 5 книг», чтобы показать ' + val + ' книг со сказками, сколько клеток должен занимать столбик?',
        grids + ' кл.', [val + ' кл.', (grids + 1) + ' кл.', (grids * 2) + ' кл.'],
        val + ' ÷ 5 = ' + grids + ' кл.', { mode: 'fill' });
    },
    function () { // T10 兩指定類別合共（SVG）
      var b = genBar3(5, null), sum = b.vals[0] + b.vals[1];
      return H.mkQ(1, 'По рисунку: сколько всего учеников любят « ' + b.cats[0] + ' » и « ' + b.cats[1] + ' » вместе?',
        sum + ' чел.', [Math.abs(b.vals[0] - b.vals[1]) + ' чел.', (sum + 5) + ' чел.', (b.vals[2] + b.vals[3]) + ' чел.'],
        b.vals[0] + ' + ' + b.vals[1] + ' = ' + sum + ' чел.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T11 棒形圖必備要素常識
      return H.mkQ(1, 'Для построения полной столбчатой диаграммы нужны заголовок, названия категорий, шкала на вертикальной оси. А какой должна быть «ширина» столбиков?',
        'Все столбики одинаковой ширины, и расстояния между ними тоже одинаковые',
        ['Чем больше человек, тем шире нужно рисовать столбик', 'Можно произвольно рисовать столбики разной ширины', 'Для столбчатой диаграммы заголовок не нужен'],
        'На столбчатой диаграмме числовое значение передаётся только «длиной (высотой)», поэтому ширина всех столбиков и промежутки между ними должны быть одинаковыми, чтобы не вводить читателя в заблуждение.', { mode: 'mc' });
    },
    function () { // T12 倍數比較（甲是乙的 2 倍，SVG）
      var cats = ['Баскетбольный мяч', 'футбольный мяч', 'Плавание', 'Лёгкая атлетика'];
      var vals = [10, 20, 15, 25];
      return H.mkQ(1, 'Посмотри на рисунок: во сколько раз больше ребят занимается «футболом», чем «баскетболом»?',
        'В 2 раза', ['В 10 раз', 'В 3 раза', 'В 4 раза'],
        'Футбол: 20 чел. ÷ баскетбол: 10 чел. = в 2 раза.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 30, 5, 'Количество человек', false) });
    },
    function () { // T13 [陷阱] 一格代表 2 的「半格讀數」（無柱頂數字！附 SVG）
      var cats = ['понедельник', 'вторник', 'среда', 'четверг'];
      var vals = [4, 7, 6, 9]; // 7 和 9 是半格！
      var idx = H.pick([1, 3]);
      return H.mkQ(2, 'Посмотри на столбчатую диаграмму (1 клетка по вертикали = 2 книги, числа над столбиками не подписаны). Столбик « ' + cats[idx] + ' » заканчивается ровно посередине между линиями (половина клетки). Сколько книг было выдано?',
        vals[idx] + ' кн.', [(vals[idx] - 1) + ' кн.', (vals[idx] + 1) + ' кн.', ((vals[idx] - 1) / 2) + ' кн.'],
        '1 клетка — это 2 книги, значит «половина клетки» — это 1 книга! ' + cats[idx] + ' Высота ' + ((vals[idx] - 1) / 2) + ' с половиной клетки = ' + vals[idx] + ' кн.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Количество книг', true), trap: 'Чтение половины клетки при масштабе 1 клетка = 2' });
    },
    function () { // T14 [陷阱] 問「畫多少格」而非「有多少人」（反問格數！一格代表 2）
      var val = H.pick([7, 9, 11, 13]);
      var whole = Math.floor(val / 2);
      return H.mkQ(2, 'На столбчатой диаграмме с масштабом «1 клетка = 2 чел.», чтобы показать ' + val + ' чел., высотой в сколько клеток нужно нарисовать столбик?',
        whole + ' с половиной клетки', [val + ' кл.', (whole + 1) + ' кл.', whole + ' кл.'],
        val + ' ÷ 2 = ' + whole + ' полных клеток и ещё 1 чел.; 1 чел. — это половина клетки, поэтому нужно нарисовать ' + whole + ' с половиной клетки!',
        { mode: 'mc', trap: 'Нечётное число при масштабе 1 клетка = 2 требует половины клетки' });
    },
    function () { // T15 [陷阱] 「某項再加 N 人就跟最多的一樣多」（SVG）
      var cats = ['Рисование', 'Каллиграфия', 'Игра Го', 'Пение'];
      var vals = [10, 25, 15, 20];
      return H.mkQ(2, 'Посмотри на диаграмму: сколько ещё ребят должно записаться в кружок «Рисование», чтобы их стало столько же, сколько в самом популярном кружке?',
        '15 чел.', ['10 человек', '25 чел.', '35 чел.'],
        'Больше всего в каллиграфии — 25 чел., в рисовании сейчас 10 чел., нужно добавить 25 − 10 = 15 чел.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 30, 5, 'Количество человек', false), trap: 'Дополнение разности до наибольшей группы' });
    },
    function () { // T16 [陷阱] 兩組之和與另一組比較（甲＋乙比丙多多少，SVG）
      var cats = ['Красный', 'Синий', 'Жёлтый', 'Зелёный'];
      var vals = [15, 10, 20, 5];
      return H.mkQ(2, 'Посмотри на диаграмму: на сколько человек больше любят «красный и синий» вместе, чем «жёлтый»?',
        '5 чел.', ['25 чел.', '10 человек', '15 чел.'],
        'Красный + синий = 15 + 10 = 25 чел.; больше, чем жёлтый (20 чел.), на 25 − 20 = 5 чел.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Количество человек', false), trap: 'Двухшаговое чтение диаграммы: сначала сложение, затем вычитание' });
    },
    function () { // T17 [陷阱] 一格代表 2 時，誤把「格數」當「人數」相加！（無柱頂數字，SVG）
      var cats = ['Автобус', 'Метро', 'Микроавтобус', 'Пешком'];
      var vals = [6, 10, 4, 8]; // 總人數 = 28（格數共 14）
      return H.mkQ(2, 'Посмотри на столбчатую диаграмму (1 клетка по вертикали = 2 чел.). Сколько【всего】учеников учтено по четырём видам транспорта? (Внимание: 1 клетка = 2 чел.!)',
        '28 чел.', ['14 чел.', '24 чел.', '30 чел.'],
        'В группах: 6 + 10 + 4 + 8 = 28 чел. (нельзя просто считать клетки: 3 + 5 + 2 + 4 = 14!).',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Количество человек', true), trap: 'Посчитаны клетки вместо учёта масштаба 1 клетка = 2' });
    },
    function () { // T18 [陷阱] 條件篩選（超過 12 人共有幾組？合共幾人？SVG）
      var cats = ['3A', '3B', '3C', '3D'];
      var vals = [10, 15, 20, 10];
      return H.mkQ(2, 'Посмотри на диаграмму: сколько всего книг взяли классы, у которых взято【больше 12 книг】?',
        '35 книг', ['55 книг', '20 книг', '25 книг'],
        'Больше 12 книг у 3B (15) и 3C (20), всего 15 + 20 = 35 книг.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Количество книг', false), trap: 'Отбор по условию и последующее сложение' });
    },
    function () { // T19 [高階] 棒形圖結合單價計算總收入（列式應用題，SVG）
      var cats = ['пирожное', 'Сладкая булочка', 'Кокосовая булочка', 'Сосиска в тесте'];
      var vals = [20, 15, 10, 15]; // 總計 60 個
      var p = H.pick([6, 8, 9]), tot = 60 * p;
      return H.mkQ(3, '(Текстовая задача с записью решения) На рисунке показано, сколько булочек четырёх видов продали в булочной за час. Любая булочка стоит ' + p + ' руб. Сколько всего рублей выручила булочная за этот час?',
        tot + ' руб.', [(20 * p) + ' руб.', (60 + p) + ' руб.', ((60 - 10) * p) + ' руб.'],
        'Всего штук = 20 + 15 + 10 + 15 = 60 шт.; общая выручка = 60 × ' + p + ' = ' + tot + ' руб.',
        { mode: 'word', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Количество (шт.)', false), trap: 'Нахождение суммы по диаграмме и умножение на цену' });
    },
    function () { // T20 [高階] 已知全班總人數反推漏畫一組的格數（列式應用題，SVG）
      var cats = ['Весна', 'Лето', 'Осень'];
      var vals = [6, 10, 8]; // 總 24，全班 32 -> 冬天 8 人（4 格）
      var totalClass = 34, winter = totalClass - 24; // 10 人 = 5 格
      return H.mkQ(3, '(Текстовая задача с записью решения) В 3А классе всего ' + totalClass + ' учеников. Каждый выбрал только одно любимое время года. На диаграмме уже показаны весна, лето и осень (1 клетка = 2 чел.). Сколько учеников выбрали «зиму»? Высотой в сколько клеток нужно нарисовать столбик?',
        winter + ' чел., нарисовать ' + (winter / 2) + ' кл.',
        [winter + ' чел., нарисовать ' + winter + ' кл.', '8 чел., 4 клетки', '12 чел., 6 клеток'],
        'Весна + лето + осень = 6 + 10 + 8 = 24 чел.; зима = ' + totalClass + ' − 24 = ' + winter + ' чел.; 1 клетка = 2 чел., нужно нарисовать ' + winter + ' ÷ 2 = ' + (winter / 2) + ' кл.!',
        { mode: 'word', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Количество человек', false), trap: 'Нахождение недостающей группы и перевод в число клеток' });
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
  B["P3"] = B["P3"] || {};
  var ADDON = {"MATH-P3-01-NUM5D":[[1,"Запишите число «60028» словами: ______","шестьдесят тысяч двадцать восемь",[],"В разряде десятков тысяч стоит цифра 6 (шестьдесят тысяч), в разрядах тысяч и сотен стоят нули, а десятки и единицы образуют число двадцать восемь, поэтому оно читается как «шестьдесят тысяч двадцать восемь». | Примечание по оцениванию: орфографическая ошибка или пропуск/искажение слов оценивается в 0 баллов.","fill","Чтение и запись чисел с несколькими нулями подряд внутри числа",null],[1,"Запишите цифрами число «девяносто три тысячи сорок»: ______","93040",[],"Цифра 9 в разряде десятков тысяч, 3 в разряде тысяч, 0 в разряде сотен, 4 в разряде десятков и 0 в разряде единиц дают 93040. | Примечание по оцениванию: 0 баллов, если неверна хотя бы одна цифра.","fill","Нули в середине и в конце числа при записи цифрами",null],[1,"В числе «74815»: (a) цифра «4» стоит в разряде ______; (b) цифра «7» обозначает ______.","(a) тысяч; (b) 70000",[],"Справа налево идут разряды единиц, десятков, сотен, тысяч и десятков тысяч. Цифра «4» стоит в разряде тысяч; цифра «7» стоит в разряде десятков тысяч и обозначает 70000. | Примечание по оцениванию: в пункте (b) ответ «десятки тысяч» вместо «70000» оценивается в 0 баллов.","fill","Различение названия разряда и значения цифры в разряде",null],[1,"В каком из следующих чисел цифра «8» стоит в разряде десятков тысяч, а цифра «0» — в разряде сотен?","83045",["80345","38045","83405"],"В числе 83045 цифра 8 стоит в разряде десятков тысяч, а 0 — в разряде сотен; в числе 80345 цифра 0 стоит в разряде тысяч; в числе 38045 цифра 3 стоит в разряде десятков тысяч; в числе 83405 цифра 0 стоит в разряде десятков. | Примечание по оцениванию: засчитывается ответ 83045.","mc","Отбор чисел по двум условиям на разряды",null],[1,"Расположите следующие числа в порядке возрастания (все ответы должны быть верными): 76420, 9986, 76240, 78015","9986 < 76240 < 76420 < 78015",[],"Сначала сравним количество цифр: четырёхзначное число 9986 является наименьшим. Затем сравним цифры тысяч и сотен у трёх пятизначных чисел: 76240 < 76420 < 78015. | Примечание по оцениванию: вся последовательность должна быть верной; частая ошибка — смотреть только на первую цифру «9» и ставить 9986 на последнее место.","fill","Четырёхзначное число-ловушка при упорядочивании пятизначных чисел; оценивание «всё или ничего»",null],[1,"Определите по абаку и запишите показанное число:\n(a) Цифрами: ______; (b) Словами: ______.","(a) 40520; (b) сорок тысяч пятьсот двадцать",[],"Десятки тысяч: 4, тысячи: 0, сотни: 5, десятки: 2, единицы: 0 — получается 40520, что читается как «сорок тысяч пятьсот двадцать». | Примечание по оцениванию: пункты (a) и (b) оцениваются по половине баллов каждый.","fill","Пустые стержни (нули) на 5-разрядном абаке",{"kind":"abacus_5col","columns":["ДТ","Т","С","Д","Е"],"beads":[4,0,5,2,0]}],[2,"Считайте в обратном порядке по закономерности и заполните пропуски: 50002, 50001, 50000, ______, ______, ______","49999, 49998, 49997",[],"Каждый раз вычитается 1; при вычитании 1 из 50000 происходит переход через разряд десятков тысяч к 49999, затем идут 49998 и 49997. | Примечание по оцениванию: все числа должны быть верными; частые ошибки — 59999 или 4999.","fill","Обратный счёт с переходом через разряды десятков тысяч и тысяч",null],[2,"Используйте каждую карточку с цифрами «0, 3, 5, 7, 8» по одному разу, чтобы составить наименьшее пятизначное чётное число: ______","30578",[],"В разряде десятков тысяч не может стоять 0, поэтому выбираем наименьшую ненулевую цифру 3. Цифра единиц должна быть чётной: если поставить 0 в разряд единиц, получится 35780, что больше, чем 30578 (где 8 стоит в разряде единиц, а 0 — в разряде тысяч). | Примечание по оцениванию: ответы 35780 или 03578 оцениваются в 0 баллов.","fill","Ноль не может стоять в разряде десятков тысяч; условие чётности последней цифры",null],[2,"Используйте карточки с цифрами «0, 2, 4, 6, 9», чтобы составить пятизначное нечётное число больше 60000 и меньше 62000: ______","60249 (или 60429)",[],"Чтобы число было больше 60000 и меньше 62000, в разряде десятков тысяч должна стоять цифра 6, а в разряде тысяч — цифра 0. Для пятизначного нечётного числа в разряде единиц должна стоять единственная нечётная цифра — 9. Оставшиеся цифры 2 и 4 ставятся в разряды сотен и десятков, давая 60249 или 60429. | Примечание по оцениванию: засчитывается либо 60249, либо 60429.","fill","Ограничение диапазона в сочетании с условием нечётности",null],[3,"Соединённые равносторонние треугольники выложены из спичек: для фигуры 1 требуется 3 спички, для фигуры 2 — 5 спичек, для фигуры 3 — 7 спичек, для фигуры 4 — 9 спичек. Следуя этой закономерности, для фигуры 8 всего понадобится ______ спичек.","17",[],"Для каждого следующего треугольника нужно только на 2 спички больше (одна сторона общая). Для фигуры n нужно 2 × n + 1 спичек, поэтому для фигуры 8 потребуется 2 × 8 + 1 = 17 спичек. | Примечание по оцениванию: ответ 3 × 8 = 24 оценивается в 0 баллов.","fill","Числовая закономерность при наличии общих сторон",{"kind":"matchstick_triangles","figures":[1,2,3,4],"sticksPerFig":[3,5,7,9]}],[1,"Заполните пропуски подходящими числами: 42059 = 40000 + ______ + 50 + ______","2000, 9",[],"Число 42059 состоит из 4 десятков тысяч, 2 тысяч, 5 десятков и 9 единиц, поэтому пропущены числа 2000 и 9. | Примечание по оцениванию: по 1 баллу за каждый пропуск.","fill","Разложение пятизначного числа на разрядные слагаемые",null],[2,"Используйте каждую карточку с цифрами «0, 2, 4, 7, 9» по одному разу, чтобы составить наибольшее пятизначное нечётное число: ______","94207",[],"Чтобы число было наибольшим, поставим самую большую цифру 9 в разряд десятков тысяч. Поскольку цифра единиц должна быть нечётной, оставим меньшую нечётную цифру 7 для разряда единиц, а цифры 4, 2, 0 расположим по убыванию в разрядах тысяч, сотен и десятков — получим 94207. | Примечание по оцениванию: ответ 74209 или игнорирование условия нечётности (97420) оценивается в 0 баллов.","fill","Составление наибольшего пятизначного нечётного числа из пяти карточек",null]],"MATH-P3-02-EST4D":[[1,"3867 + 2594 = ?","6461",[],"Складываем по разрядам столбиком начиная с единиц с переносом: 3867 + 2594 = 6461. | Примечание по оцениванию: баллы начисляются за верный ответ.","fill","Сложение четырёхзначных чисел с последовательным переносом десятка",null],[1,"5003 - 1768 = ?","3235",[],"Вычитаем с последовательным заёмом через нули: 5003 - 1768 = 3235. | Примечание по оцениванию: баллы начисляются за верный ответ; ученики часто забывают уменьшить сотни и десятки после заёма.","fill","Вычитание с заёмом через несколько нулей подряд",null],[1,"1425 - 678 - 349 = ?","398",[],"Вычисляем слева направо: 1425 - 678 = 747; 747 - 349 = 398. | Примечание по оцениванию: баллы начисляются за верный ответ.","fill","Последовательное вычитание с заёмом",null]],"MATH-P3-03-MUL1":[[1,"408 × 7 = ?","2856",[],"Единицы: 8 × 7 = 56 (5 переносим); десятки: 0 × 7 + 5 = 5; сотни: 4 × 7 = 28, получаем 2856. | Примечание по оцениванию: баллы начисляются за верный ответ.","fill","Умножение трёхзначного числа с нулём в середине на однозначное число",null],[1,"7000 × 6 = ?","42000",[],"7 × 6 = 42, затем дописываем 3 нуля и получаем 42000. | Примечание по оцениванию: пропущенные или лишние нули оцениваются в 0 баллов.","fill","Умножение числа, кратного 1000, на однозначное число",null]],"MATH-P3-04-DIV1":[[1,"856 ÷ 8 = ?","107",[],"Сотни: 8 ÷ 8 = 1; десятки: 5 не делится на 8 нацело, пишем 0; 56 ÷ 8 = 7. Частное равно 107. | Примечание по оцениванию: частая ошибка 17 (пропуск нуля в разряде десятков) оценивается в 0 баллов.","fill","Пропуск нуля в середине частного",null],[1,"619 ÷ 6 = ? (Укажите частное и остаток)","103 … 1",[],"600 ÷ 6 = 100; 19 ÷ 6 = 3 (остаток 1), поэтому 619 ÷ 6 = 103 … 1. | Примечание по оцениванию: и частное, и остаток должны быть верными; пропуск нуля в частном (13 … 1) оценивается в 0 баллов.","fill","Запись деления с остатком",null],[2,"Какое из следующих делений выполняется «без остатка»?","512 ÷ 8",["314 ÷ 5","429 ÷ 4","265 ÷ 3"],"512 ÷ 8 = 64 (деление нацело); 314 ÷ 5 даёт остаток 4; 429 ÷ 4 даёт остаток 1; 265 ÷ 3 даёт остаток 1. | Примечание по оцениванию: засчитывается ответ 512 ÷ 8.","mc","Проверка делимости и нулевого остатка",null],[3,"В делении «★ ÷ 7 = 28 … ▲», если остаток ▲ — наибольшее возможное целое число, то делимое ★ = ______.","202",[],"Остаток должен быть меньше делителя 7, поэтому наибольший остаток ▲ = 6. Делимое равно ★ = 28 × 7 + 6 = 196 + 6 = 202. | Примечание по оцениванию: использование 7 в качестве остатка (ответ 203) оценивается в 0 баллов.","fill","Нахождение наибольшего делимого из условия «остаток < делителя»",null],[2,"На одной странице альбома для марок помещается не более 8 марок. Энсон хочет разложить в альбом все 139 марок. Какое наименьшее количество страниц ему понадобится? (Запишите выражение в строчку, ответ и полный вывод)","18 страниц",[],"139 ÷ 8 = 17 (страниц) … 3 (марки)\nДля оставшихся 3 марок нужна ещё 1 страница: 17 + 1 = 18 (страниц)\nЕму понадобится не менее 18 страниц. | Примечание по оцениванию: выражение 139 ÷ 8 = 17 … 3 (1 балл), добавление 1 страницы и вывод с ответом 18 страниц (2 балла); ответ 17 страниц лишает баллов за ответ.","word","Логика остатка: округление в большую сторону (наименьшее необходимое число)",null],[2,"Учитель труда разрезает ленту длиной 1 m на короткие отрезки по 8 cm каждый. Можно отрезать не более ______ отрезков, и останется ______ cm ленты.","12, 4",[],"Сначала переведём в одинаковые единицы: 1 m = 100 cm; 100 ÷ 8 = 12 (отрезков) … 4 (cm). Оставшихся 4 cm не хватает на ещё один отрезок. | Примечание по оцениванию: оба числа должны быть верными; частая ошибка — забыть перевести 1 m в 100 cm.","fill","Логика остатка: округление в меньшую сторону с переводом единиц (m в cm)",null],[3,"У учителя изобразительного искусства есть 189 цветных карандашей. Разделив их поровну между 8 группами, все оставшиеся карандаши учитель отдал 1-й группе. Сколько всего цветных карандашей стало у 1-й группы? ______","28",[],"189 ÷ 8 = 23 (карандаша) … 5 (карандашей). 1-я группа получает 23 карандаша и ещё 5 оставшихся: 23 + 5 = 28 карандашей. | Примечание по оцениванию: указание только частного 23 или остатка 5 оценивается в 0 баллов.","fill","Логика остатка: передача всего остатка одной группе",null],[1,"Фермер раскладывает 144 груши в пакеты по 6 груш в каждый, а затем каждые 4 пакета укладывает в коробку. Сколько всего коробок понадобится фермеру? (Запишите выражение в строчку, ответ и полный вывод)","6 коробок",[],"Необходимое количество коробок: 144 ÷ 6 ÷ 4 = 24 ÷ 4 = 6 (коробок)\nФермеру понадобится всего 6 коробок. | Примечание по оцениванию: принимается как 144 ÷ 6 ÷ 4, так и 144 ÷ (6 × 4); неверное выражение в строчку оценивается в 0 баллов.","word","Двухшаговая упаковка с последовательным делением",null],[2,"В палатке с играми на ярмарке действует акция: «Спеццена для группы из 4 человек — $76». Джейден и ещё 3 одноклассника играют вместе. В среднем каждому человеку нужно заплатить $______.","19",[],"Джейден и 3 одноклассника — это всего 1 + 3 = 4 человека, что соответствует групповому предложению: 76 ÷ 4 = $19. | Примечание по оцениванию: деление на 3 оценивается в 0 баллов.","fill","Скрытое количество: главный герой плюс 3 друга",null]],"MATH-P3-05-MIXEDOPS":[[1,"620 - 48 × 9 = ?","188",[],"Сначала умножаем, затем вычитаем: 48 × 9 = 432; 620 - 432 = 188. | Примечание по оцениванию: вычисление слева направо как (620 - 48) × 9 оценивается в 0 баллов.","fill","Порядок действий: умножение перед вычитанием",null],[1,"850 - 7 × (134 - 58) = ?","318",[],"Сначала вычисляем в скобках: 134 - 58 = 76; затем умножаем: 7 × 76 = 532; наконец вычитаем: 850 - 532 = 318. | Примечание по оцениванию: баллы начисляются за верный ответ.","fill","Сначала скобки, затем умножение",null],[2,"2348 - 3000 + 852 = ?","200",[],"Переставим слагаемые вместе с их знаками действий, чтобы сначала сложить, а потом вычесть: (2348 + 852) - 3000 = 3200 - 3000 = 200. | Примечание по оцениванию: отрицательные числа в 3-м классе не изучаются; объедините оба слагаемых перед вычитанием 3000.","fill","Перестановка членов со знаками во избежание отрицательных промежуточных значений",null],[2,"36 × 7 + 64 × 7 = ?","700",[],"Вынесем общий множитель 7 за скобки: (36 + 64) × 7 = 100 × 7 = 700. | Примечание по оцениванию: баллы начисляются за верный ответ.","fill","Использование распределительного закона для получения круглого числа",null],[1,"Планшет стоит $4280. Кельвин накопил $1895, а его младшая сестра накопила $1460. Если они объединят свои сбережения, чтобы купить этот планшет, сколько ещё денег им не хватает? (Обязательно составьте составное выражение со скобками)","$925",[],"Недостающая сумма: 4280 - (1895 + 1460) = 4280 - 3355 = 925 (долларов)\nИм не хватает ещё $925. | Примечание по оцениванию: по условию требуются скобки; запись последовательного вычитания без скобок лишает баллов за способ решения по стандартам оценивания.","word","Обязательное использование скобок; нахождение недостающей суммы после сложения сбережений",null],[2,"Кроссовки изначально стоили $385 за пару, а сейчас продаются по скидке за $298 за пару. Баскетбольная команда покупает 6 пар кроссовок. На сколько дешевле обойдётся покупка в сумме? (Обязательно составьте выражение со скобками)","$522",[],"Общая экономия: (385 - 298) × 6 = 87 × 6 = 522 (доллара)\nПокупка обойдётся на $522 дешевле. | Примечание по оцениванию: выражение (385 - 298) × 6 (1 балл), вычисление и вывод (2 балла); нахождение только общей стоимости со скидкой 298 × 6 оценивается в 0 баллов.","word","Разница в цене, умноженная на количество (на сколько дешевле); обязательны скобки",null],[1,"Керамическая кружка стоит $58. Электрический чайник стоит на $45 дешевле, чем 4 керамические кружки. Сколько стоит электрический чайник?","$187",[],"Цена электрического чайника: 58 × 4 - 45 = 232 - 45 = 187 (долларов)\nЭлектрический чайник стоит $187. | Примечание по оцениванию: баллы начисляются за верное выражение и ответ.","word","Смешанные действия: умножение и вычитание (кратное минус разность)",null],[2,"В ящике с апельсинами 54 апельсина, что на 38 штук больше, чем дынь в ящике с дынями. Фруктовый магазин покупает 7 ящиков дынь. Сколько всего дынь?","112",["266","378","644"],"В ящике апельсинов на 38 больше, чем в ящике дынь, значит, в ящике дынь меньше: 54 - 38 = 16 дынь. В 7 ящиках 16 × 7 = 112 дынь. | Примечание по оцениванию: засчитывается 112; дистрактор 644 = (54 + 38) × 7 проверяет ловушку «увидел слово „больше“ — сразу складывай».","mc","Обратное сравнение в сочетании с умножением",null],[1,"Школьный актовый зал разделён на 5 секторов по 125 мест в каждом секторе. Во время Родительского дня в зале осталось 48 свободных мест. Сколько родителей находится в зале?","577 родителей",[],"Количество родителей: 125 × 5 - 48 = 625 - 48 = 577 (родителей)\nВ зале находится 577 родителей. | Примечание по оцениванию: баллы начисляются за верное выражение, ответ и единицу подсчёта.","word","Умножение, затем вычитание для нахождения числа занятых мест",null],[2,"Модель машинки стоит $95, что на $25 дешевле плюшевой игрушки. Магазин подарков продаёт в среднем по 5 плюшевых игрушек в день. Сколько денег выручит магазин от продажи плюшевых игрушек за одну неделю? $______","4200",[],"Модель машинки на $25 дешевле плюшевой игрушки, значит, плюшевая игрушка стоит дороже: 95 + 25 = $120. В одной неделе 7 дней, поэтому общая выручка составляет 120 × 5 × 7 = $4200. | Примечание по оцениванию: частые ошибки — вычисление 95 - 25 или забывание, что в неделе 7 дней.","fill","Обратное сравнение плюс скрытая величина (7 дней в неделе)",null],[3,"Если ♥ - 18 + 35 = 82, чему равно ♥?","65",["47","99","135"],"Решаем с конца: 82 - 35 = 47; 47 + 18 = 65. Проверка: 65 - 18 + 35 = 47 + 35 = 82. | Примечание по оцениванию: засчитывается ответ 65.","mc","Обратный ход для решения уравнения с символом",null],[3,"Банка газировки в магазине шаговой доступности стоит $9, и действует акция «Купи 3 — получи 1 бесплатно». Папа хочет взять 12 банок газировки. Какую наименьшую сумму ему нужно заплатить? $______","81",[],"Каждый набор по акции «Купи 3 — получи 1 бесплатно» даёт 4 банки. 12 ÷ 4 = 3 набора, причём папа платит только за 3 банки в каждом наборе, то есть оплачивает 3 × 3 = 9 банок: 9 × 9 = $81. | Примечание по оцениванию: ответы 9 × 12 = 108 или вычитание только 1 банки (99) оцениваются в 0 баллов.","fill","Группировка в задачах с акцией «Купи N — получи 1 бесплатно»",null],[1,"(145 + 55) × 6 = ?","1200",[],"Сначала вычисляем в скобках: 145 + 55 = 200; затем умножаем на 6: 200 × 6 = 1200. | Примечание по оцениванию: баллы начисляются за верный ответ.","fill","Сложение в скобках с последующим умножением на однозначное число",null],[1,"1800 - (1120 + 295) = ?","385",[],"Сначала вычисляем в скобках: 1120 + 295 = 1415; затем вычитаем: 1800 - 1415 = 385. | Примечание по оцениванию: баллы начисляются за верный ответ.","fill","Вычитание с первоочередным вычислением суммы в скобках",null],[1,"В каждой коробке печенья по 8 пачек, а в каждой пачке по 15 печений. Супермаркет закупает 5 коробок печенья. Сколько всего печений?","600 печений",[],"Общее количество печений: 15 × 8 × 5 = 15 × 40 = 600 (печений)\nВсего 600 печений. | Примечание по оцениванию: баллы начисляются за верное выражение; группировка 8 × 5 = 40 упрощает устный счёт.","word","Последовательное умножение для нахождения общего количества",null],[2,"В супермаркете 6 банок мясных консервов стоят всего $138. Мама покупает 4 банки таких же мясных консервов. Сколько всего ей нужно заплатить?","$92",[],"Общая сумма к оплате: 138 ÷ 6 × 4 = 23 × 4 = 92 (доллара)\nЕй нужно заплатить всего $92. | Примечание по оцениванию: выражение 138 ÷ 6 × 4 (1 балл), вычисление и вывод (2 балла).","word","Приведение к единице: сначала найти цену за 1 штуку, затем умножить",null]],"MATH-P3-12-MONEY3":[[2,"Набор для полдника в кафе быстрого питания стоит $42. Действует специальное предложение: «Купи один набор и получи второй набор за полцены». Соня и её двоюродная сестра покупают 2 набора для полдника вместе. Сколько всего им нужно заплатить? $______","63",[],"Первый набор стоит $42, а второй за полцены стоит 42 ÷ 2 = $21. Итоговая стоимость = 42 + 21 = $63. | Примечание по оцениванию: ответ, содержащий только половину цены ($21) или 42 × 2 = $84, оценивается в 0 баллов.","fill","Логика акции «второй товар за полцены»",null],[1,"(a) 2 купюры по $50 можно разменять на ______ монет по $5; (b) 1 купюру в $1000 можно разменять на ______ купюр по $20.","(a) 20; (b) 50",[],"(a) 50 × 2 = $100, а 100 ÷ 5 = 20 монет; (b) 1000 ÷ 20 = 50 купюр. | Примечание по оцениванию: по 1 баллу за каждый пропуск.","fill","Размен купюр крупного номинала",null]],"MATH-P3-06-FRAC1":[[1,"(a) 7/12 — это ______ долей по 1/12; (b) 9 долей по 1/9 равны целому числу ______.","(a) 7; (b) 1",[],"7/12 состоит из 7 частей по 1/12; дробь, у которой числитель равен знаменателю, 9/9, равна 1. | Примечание по оцениванию: по 1 баллу за каждый пропуск.","fill","Понятие долей (единичных дробей)",null],[2,"Прямоугольник справа разделён на 10 равных частей, из которых 3 части закрашены. Какую долю всей фигуры составляет «незакрашенная (белая)» часть? ______ (Запишите ответ в виде дроби)","7/10",[],"Всего 10 равных частей, закрашены 3 части. В вопросе спрашивается о белой (незакрашенной) части: 10 - 3 = 7 частей, что составляет 7/10 всей фигуры. | Примечание по оцениванию: невнимательное прочтение условия и запись закрашенной доли 3/10 оценивается в 0 баллов.","fill","Вопрос о незакрашенной части вместо закрашенной",{"kind":"fraction_grid","rows":2,"cols":5,"shaded":3,"askPart":"unshaded"}],[1,"На каком из следующих рисунков закрашенная часть обозначает 1/3 всей фигуры?","Рисунок B",["Рисунок A","Рисунок C","Рисунок D"],"Дробь требует, чтобы целое было разделено на равные части. Только рисунок B разделён на 3 равные части, из которых закрашена 1 часть. | Примечание по оцениванию: засчитывается ответ «Рисунок B».","mc","Требование равенства частей для образования дроби",{"kind":"fraction_equal_parts_mc","options":[{"label":"A","equal":false,"parts":3,"shaded":1},{"label":"B","equal":true,"parts":3,"shaded":1},{"label":"C","equal":true,"parts":4,"shaded":1},{"label":"D","equal":false,"parts":3,"shaded":1}]}],[1,"В ящике стола лежат 5 наклеек со звёздами и 8 наклеек с луной. Какую долю всех наклеек составляют наклейки со звёздами? ______ (Запишите ответ в виде дроби)","5/13",[],"Всего 5 + 8 = 13 наклеек, поэтому наклейки со звёздами составляют 5/13 от всех наклеек. | Примечание по оцениванию: использование 8 в знаменателе (5/8) оценивается в 0 баллов.","fill","Часть от целого набора (для знаменателя нужно сложить все элементы)",null],[1,"Какое из следующих сравнений дробей верно?","3/5 > 3/11",["1/7 > 1/4","5/9 > 7/9","12/13 < 9/13"],"Из дробей с одинаковыми числителями та дробь больше, у которой знаменатель меньше, поэтому 3/5 > 3/11 верно. В остальных трёх вариантах знаки неравенства перевёрнуты. | Примечание по оцениванию: засчитывается ответ 3/5 > 3/11.","mc","Одинаковые числители: чем больше знаменатель, тем меньше дробь",null],[1,"Расположите следующие дроби в порядке возрастания (все ответы должны быть верными): 4/7, 4/11, 4/5","4/11 < 4/7 < 4/5",[],"Числители у всех дробей одинаковые (4). Чем больше знаменатель, тем меньше дробь, поэтому 4/11 < 4/7 < 4/5. | Примечание по оцениванию: вся последовательность должна быть верной.","fill","Упорядочивание дробей с одинаковым числителем; оценивание «всё или ничего»",null],[2,"Вставьте в скобки подходящее натуральное число так, чтобы неравенство «5 / ( ___ ) > 5 / 9» было верным (дробь должна быть правильной): ______","6, 7 или 8 (любое одно)",[],"При одинаковом числителе 5, чтобы дробь была больше 5/9, её знаменатель должен быть меньше 9. Чтобы она оставалась правильной дробью, знаменатель должен быть больше 5, поэтому подходят 6, 7 или 8. | Примечание по оцениванию: засчитываются 6, 7 или 8; числа >= 9 оцениваются в 0 баллов.","fill","Подбор допустимого знаменателя для дробей с одинаковым числителем",null],[1,"Две бумажные полоски одинаковой длины ниже обозначают одно и то же целое. Запишите равную дробь по закрашенным частям: 4/6 = ( ___ ) / 3.","2",[],"Закрашенные длины двух полосок одинаковы: верхняя полоска показывает 4/6, а нижняя — 2/3, значит 4/6 = 2/3. | Примечание по оцениванию: баллы начисляются за верный ответ.","fill","Определение равных дробей по диаграммам-полоскам",{"kind":"equivalent_fraction_bars","bar1":{"parts":6,"shaded":4},"bar2":{"parts":3,"shaded":2}}],[2,"У флориста есть 24 тюльпана, из которых 5/8 — красные. Сколько красных тюльпанов у флориста? ______","15",[],"Разделим 24 тюльпана на 8 равных групп: 24 ÷ 8 = 3 тюльпана в одной группе. Красные тюльпаны составляют 5 групп: 3 × 5 = 15 тюльпанов. | Примечание по оцениванию: баллы начисляются за верный ответ.","fill","Нахождение дроби от набора предметов",null],[3,"В коробке конфет 20 штук. Тёмный шоколад составляет 2/5 всей коробки, а белый шоколад — 3/4 от «остатка». Сколько конфет из белого шоколада в коробке? ______","9",[],"Тёмный шоколад: 20 ÷ 5 × 2 = 8 конфет. Оставшиеся конфеты: 20 - 8 = 12 штук. Белый шоколад составляет 3/4 от остатка: 12 ÷ 4 × 3 = 9 конфет. | Примечание по оцениванию: вычисление 3/4 от 20 (15 штук) из-за пропуска слова «остатка» оценивается в 0 баллов.","fill","Двухшаговая ловушка «дробь от остатка»",null],[3,"Маркус съел 1/2 своей пиццы, и Хлоя тоже съела 1/2 своей пиццы. Обязательно ли они съели одинаковое количество пиццы?","Не обязательно; это зависит от того, были ли две исходные пиццы одинакового размера",["Да, обязательно одинаковое, потому что 1/2 = 1/2","Маркус съел больше","Хлоя съела больше"],"Дробь обозначает часть от целого. Если две исходные пиццы (целые) имеют разный размер, то 1/2 каждой пиццы будет иметь разный фактический размер. | Примечание по оцениванию: ключевой концептуальный вопрос начальной школы о дробях от разных целых.","mc","Одинаковые дроби от разных целых нельзя напрямую сравнивать по величине",null]],"MATH-P3-07-FRAC2":[[1,"3/11 + 2/11 + 4/11 = ?","9/11",[],"При сложении дробей с одинаковым знаменателем знаменатель 11 остаётся неизменным, а числители складываются: 3 + 2 + 4 = 9, получаем 9/11. | Примечание по оцениванию: сложение знаменателей (ответ 9/33) оценивается в 0 баллов.","fill","Сложение дробей с одинаковым знаменателем (знаменатели не складываются)",null],[2,"Старший брат купил пиццу, чтобы разделить с младшей сестрой. Они съели «по» 2/7 пиццы каждый. Какая часть пиццы осталась?","3/7 пиццы",[],"«Съели по 2/7 каждый» означает, что 2/7 нужно вычесть дважды.\nОставшаяся пицца: 1 - 2/7 - 2/7 = 7/7 - 2/7 - 2/7 = 3/7 (пиццы)\nОсталось 3/7 пиццы. | Примечание по оцениванию: вычитание 2/7 только один раз (пропуск «по ... каждый») оценивается в 0 баллов.","word","Вычитание дробей с одинаковым знаменателем из 1 целого; скрытое «по ... каждый» (две порции)",null],[1,"13/15 - 6/15 = ?","7/15",[],"Общий знаменатель 15 остаётся неизменным, а числители вычитаются: 13 - 6 = 7, получаем 7/15. | Примечание по оцениванию: баллы начисляются за верный ответ.","fill","Вычитание дробей с одинаковым знаменателем",null],[1,"Хейден бегал 5/12 часа, а затем прыгал на скакалке 7/12 часа. Сколько всего часов он занимался спортом?","1 час",[],"Общее время занятий: 5/12 + 7/12 = 12/12 = 1 (час)\nОн занимался спортом всего 1 час. | Примечание по оцениванию: дробь 12/12 должна быть преобразована в 1 час для получения полного балла.","word","Сумма дробей, равная 1 целому часу",null]],"MATH-P3-08-MMKM":[[2,"Перевод единиц: (a) 6 km 35 m = ______ m; (b) 4 kg 8 g = ______ g; (c) 70 mm = ______ cm.","(a) 6035; (b) 4008; (c) 7",[],"1 km = 1000 m, поэтому 6000 + 35 = 6035 m; 1 kg = 1000 g, поэтому 4000 + 8 = 4008 g; 1 cm = 10 mm, поэтому 70 ÷ 10 = 7 cm. | Примечание по оцениванию: по 1 баллу за каждый пропуск; ответы 635 для (a) или 408 / 48 для (b) оцениваются в 0 баллов.","fill","Ловушка с нулями в середине при переводе единиц с коэффициентом 1000",null],[1,"Заполните пропуски подходящими единицами измерения (mm / cm / m / km / g / kg):\n(a) Толщина монеты в $10 составляет около 3 ______;\n(b) Общая длина моста Гонконг — Чжухай — Макао составляет около 55 ______;\n(c) Масса ученика 3-го класса составляет около 28 ______.","(a) mm; (b) km; (c) kg",[],"Толщина монеты очень мала и измеряется в миллиметрах (mm); длина моста через море измеряется в километрах (km); масса ученика измеряется в килограммах (kg). | Примечание по оцениванию: по 1 баллу за каждый пропуск; необходимо использовать стандартные метрические обозначения.","fill","Ощущение повседневных единиц измерения",null],[2,"Какая из следующих длин наибольшая?","3 km 450 m",["3 km 45 m","3405 m","345 m"],"Переведём все длины в метры для сравнения: 3 km 45 m = 3045 m; 3405 m = 3405 m; 3 km 450 m = 3450 m; 345 m = 345 m. Таким образом, 3 km 450 m — наибольшая длина. | Примечание по оцениванию: засчитывается ответ 3 km 450 m.","mc","Сравнение длин, заданных в составных единицах",null],[2,"Изучите рисунок с линейкой (каждое большое деление равно 1 cm, каждое маленькое деление равно 1 mm):\n(a) Длина маркера равна ______ mm; (b) Скрепка короче маркера на ______ mm.","(a) 72; (b) 45",[],"Длина маркера = 82 - 10 = 72 mm; длина скрепки = 82 - 55 = 27 mm; разница = 72 - 27 = 45 mm. | Примечание по оцениванию: по 1 баллу за каждый пропуск; забывание вычесть начальную отметку или ответ в cm оценивается в 0 баллов.","fill","Ненулевое начало отсчёта на линейке; перевод шкалы cm в mm",{"kind":"ruler_measure_mm","rulerMaxCm":10,"items":[{"name":"Маркер","startMm":10,"endMm":82},{"name":"Скрепка","startMm":55,"endMm":82}]}],[1,"Какой измерительный прибор лучше всего подходит для точного измерения толщины ластика?","Сантиметровая линейка",["Дорожное колесо (курвиметр)","Рулетка","Метровая линейка"],"Толщина ластика составляет от нескольких миллиметров до чуть более десяти миллиметров. Сантиметровая линейка имеет мелкие миллиметровые деления и подходит лучше всего. | Примечание по оцениванию: засчитывается ответ «Сантиметровая линейка».","mc","Выбор подходящего измерительного прибора для малой толщины",null],[1,"Посмотрите на схему расстояний (в km): от Жилого комплекса до Бассейна ведут два маршрута — через Автобусную остановку (4 km + 5 km) или через Парк (6 km + 4 km). Папа едет на машине от Жилого комплекса до Бассейна. Наименьшее расстояние равно ______ km.","9",[],"Через Автобусную остановку: 4 + 5 = 9 km; через Парк: 6 + 4 = 10 km; наименьшее расстояние равно 9 km. | Примечание по оцениванию: баллы начисляются за верный ответ.","fill","Сравнение нескольких маршрутов для нахождения кратчайшего пути",{"kind":"route_distance_map","nodes":["Жилой комплекс","Автобусная остановка","Парк","Бассейн"],"edges":[["Жилой комплекс","Автобусная остановка",4],["Автобусная остановка","Бассейн",5],["Жилой комплекс","Парк",6],["Парк","Бассейн",4]]}],[1,"(a) 8 m 60 cm = ______ cm; (b) 35 km = ______ m.","(a) 860; (b) 35000",[],"1 m = 100 cm, поэтому 800 + 60 = 860 cm; 1 km = 1000 m, поэтому 35 × 1000 = 35000 m. | Примечание по оцениванию: по 1 баллу за каждый пропуск.","fill","Перевод составных единиц (m и cm) и km в одиночные единицы",null]],"MATH-P3-11-WEIGHT2":[[1,"5084 g = ______ kg ______ g (все ответы должны быть верными)","5, 84",[],"5084 g = 5000 g + 84 g = 5 kg 84 g. | Примечание по оцениванию: оба числа должны быть верными.","fill","Перевод одиночной единицы массы в составные единицы",null],[1,"Папайя весит 1680 g. Она на 1450 g легче арбуза. Сколько граммов весит арбуз?","3130 g",[],"Папайя легче арбуза, значит, арбуз тяжелее.\nМасса арбуза: 1680 + 1450 = 3130 (g)\nАрбуз весит 3130 g. | Примечание по оцениванию: вычитание при виде слова «легче» оценивается в 0 баллов.","word","Обратное сравнение массы («легче чем»)",null],[3,"Изучите рисунок уравновешенных чашечных весов. Одна груша весит ______ g.","120",[],"Общая масса гирь = 200 + 100 + 50 + 10 = 360 g; каждая груша весит 360 ÷ 3 = 120 g. | Примечание по оцениванию: указание общей массы 360 g без деления на 3 оценивается в 0 баллов.","fill","Сложение массы гирь с последующим делением для нахождения массы одного предмета",{"kind":"balance_scale","left":[{"item":"Груша","count":3}],"rightWeightsG":[200,100,50,10]}],[1,"Согласно рисунку уравновешенных весов, масса 1 ▲ равна массе ______ ■.","4",[],"2 ▲ = 8 ■, поэтому 1 ▲ = 8 ÷ 2 = 4 ■. | Примечание по оцениванию: баллы начисляются за верный ответ.","fill","Замена эквивалентных масс с символами на весах",{"kind":"balance_symbols","left":{"symbol":"▲","count":2},"right":{"symbol":"■","count":8}}],[2,"Жестяная банка с лунными пряниками (вместе с банкой) на весах весит 1 kg 250 g. Известно, что пустая банка весит 380 g. Чистая масса лунных пряников внутри равна ______ g.","870",[],"1 kg 250 g = 1250 g; чистая масса лунных пряников = 1250 - 380 = 870 g. | Примечание по оцениванию: перед вычитанием переведите составные единицы в граммы.","fill","Масса брутто минус масса пустой тары",null]],"MATH-P3-10-CAPACITY":[[2,"(a) 8 L 5 mL = ______ mL; (b) 3 L 40 mL = ______ mL; (c) 2007 mL = ______ L ______ mL.","(a) 8005; (b) 3040; (c) 2, 7",[],"1 L = 1000 mL. (a) 8000 + 5 = 8005; (b) 3000 + 40 = 3040; (c) 2007 = 2000 + 7 = 2 L 7 mL. | Примечание по оцениванию: каждая часть должна быть полностью верной; ответы 805 или 85 для (a) оцениваются в 0 баллов.","fill","Два внутренних нуля при переводе L в mL",null],[1,"Заполните пропуски подходящими единицами объёма (вместимости) (L / mL):\n(a) В упаковке лимонного чая содержится около 250 ______;\n(b) Вместимость обычной кастрюли для супа составляет около 4 ______;\n(c) Вместимость электрического чайника составляет около 2000 ______.","(a) mL; (b) L; (c) mL",[],"Напиток в коробке измеряется в mL; суповая кастрюля вмещает около 4 L; 2000 mL равны 2 L, что соответствует электрическому чайнику (2000 L было бы слишком много). | Примечание по оцениванию: по 1 баллу за пропуск; в пункте (c) намеренно взято число 2000 для проверки согласованности числа и единицы.","fill","Стандартные единицы вместимости (L / mL) и чувство соразмерности числа и единицы",null],[1,"Какая из следующих бытовых ёмкостей имеет вместимость больше 1 L?","Ведро для ванной",["Кофейная чашка","Жестяная банка газировки","Пиала для риса"],"Кофейная чашка, банка газировки (около 330 mL) и пиала для риса вмещают меньше 1 L; ведро для ванной вмещает около 8–10 L, что больше 1 L. | Примечание по оцениванию: засчитывается ответ «Ведро для ванной».","mc","Бытовое представление о вместимости больше 1 L",null],[1,"Изучите рисунок мерного стакана на 500 mL (каждое большое деление равно 100 mL и разделено на 2 маленьких деления по 50 mL). В мерном стакане налито ______ mL воды.","350",[],"300 mL плюс 1 маленькое деление (50 mL) = 350 mL. | Примечание по оцениванию: баллы начисляются за верный ответ.","fill","Считывание мелких делений шкалы мерного стакана",{"kind":"measuring_cup","maxMl":500,"stepMl":50,"waterMl":350}],[2,"Кувшин и термос наполнены водой до краёв, и вся вода из них перелита в мерные стаканы. Разница во вместимости между кувшином и термосом равна ______ mL.","750",[],"Вместимость кувшина = 1400 mL; вместимость термоса = 650 mL; разница = 1400 - 650 = 750 mL. | Примечание по оцениванию: обращайте внимание на разные пределы шкалы и цены делений двух мерных стаканов.","fill","Вычитание показаний двух мерных стаканов с разными шкалами",{"kind":"measuring_cup_compare","cupA":{"name":"Кувшин","maxMl":2000,"waterMl":1400},"cupB":{"name":"Термос","maxMl":1000,"waterMl":650}}],[1,"Большое ведро наполнено водой до краёв, и вся вода перелита в два мерных стакана по 2 L. Первый мерный стакан наполнен полностью, а уровень воды во втором стакане достигает отметки 800 mL. Вместимость большого ведра равна ______ mL.","2800",[],"2 L = 2000 mL; 2000 + 800 = 2800 mL. | Примечание по оцениванию: ответ «2 L 800 mL» вместо перевода в требуемую единицу «mL» приводит к потере баллов.","fill","Суммарная вместимость по нескольким мерным стаканам",{"kind":"measuring_cup_multi","cups":[{"maxMl":2000,"waterMl":2000},{"maxMl":2000,"waterMl":800}]}],[1,"1 L фруктового сока полностью заполняет 4 одинаковых стакана. Вместимость каждого стакана равна ______ mL.","250",[],"1 L = 1000 mL; 1000 ÷ 4 = 250 mL. | Примечание по оцениванию: баллы начисляются за верный ответ.","fill","Деление вместимости 1 L на равные части",null],[3,"Чашку P, вместимость которой «меньше 1 L», наполнили водой и всю воду перелили в пустой кувшин Q. Кувшин Q всё ещё не заполнен доверху. Какой из следующих выводов «обязательно верен»?","Вместимость чашки P меньше вместимости кувшина Q",["Вместимость кувшина Q больше 1 L","Вместимость кувшина Q меньше 1 L","Чашка P и кувшин Q имеют одинаковую вместимость"],"Поскольку вся вода из P не смогла наполнить Q, вместимость Q должна быть больше вместимости P (значит, P меньше). Однако Q может вмещать как 800 mL (меньше 1 L), так и 1500 mL (больше 1 L), поэтому ни одно сравнение с 1 L не гарантировано. | Примечание по оцениванию: классическая логическая задача повышенной сложности.","mc","Логический вывод при неполном заполнении сосуда",null],[1,"Бутылка апельсинового сока вмещает 2 L. Итан выпил 450 mL сока. Сколько миллилитров апельсинового сока осталось в бутылке?","1550 mL",[],"2 L = 2000 mL.\nОсталось сока: 2000 - 450 = 1550 (mL)\nВ бутылке осталось 1550 mL апельсинового сока. | Примечание по оцениванию: отсутствие перевода 2 L в 2000 mL и вычисление 450 - 2 оценивается в 0 баллов.","word","Приведение L и mL к одной единице перед вычитанием",null]],"MATH-P3-09-TIME24":[[1,"Когда секундная стрелка на циферблате часов проходит 60 маленьких делений (1 полный оборот), сколько времени проходит?","1 минута",["1 секунда","1 час","60 минут"],"1 маленькое деление для секундной стрелки равно 1 секунде, поэтому 60 маленьких делений — это 60 секунд = 1 минута. | Примечание по оцениванию: засчитывается ответ «1 минута».","mc","1 полный оборот секундной стрелки равен 1 минуте",null],[1,"Сайрус начал завязывать шнурки, когда секундомер показывал `00:14`, и закончил, когда секундомер показывал `00:41`. На завязывание шнурков он потратил ______ секунд.","27",[],"41 - 14 = 27 секунд. | Примечание по оцениванию: баллы начисляются за верный ответ.","fill","Прошедшие секунды по секундомеру",null],[1,"Какое из следующих значений времени совпадает с `21:08` в 24-часовом формате?","9:08 вечера",["9:08 утра","1:08 дня","11:08 вечера"],"21 - 12 = 9, это вечернее время, поэтому 9:08 вечера. | Примечание по оцениванию: засчитывается ответ «9:08 вечера».","mc","Перевод времени из 24-часового формата в 12-часовой формат",null],[2,"Запишите следующее время в «24-часовом формате» (все ответы должны быть верными):\n(a) 4:05 дня = ______;\n(b) 12:25 ночи (после полуночи) = ______;\n(c) 12:30 дня = ______.","(a) 16:05; (b) 00:25; (c) 12:30",[],"Прибавляем 12 к 4 часам дня и получаем 16:05; 12:25 ночи после полуночи в 24-часовом формате записывается как 00:25; 12:30 дня после полудня остаётся 12:30 без прибавления 12. | Примечание по оцениванию: все ответы должны быть верными; запись 12:25 для (b) или 24:30 / 00:30 для (c) оценивается в 0 баллов.","fill","Преобразование полуночи 00:xx и полудня 12:xx; оценивание «всё или ничего»",null],[1,"Районная библиотека открыта с `09:30` до `20:30`. Сколько часов в день открыта библиотека? ______ часов","11",[],"20:30 минус 09:30 = 11 часов. | Примечание по оцениванию: баллы начисляются за верный ответ.","fill","Общая продолжительность работы с переходом через полдень",null],[1,"Время отправления парома от Сентрала до острова Ламма: `07:15, 07:45, 08:15, 08:45`. Паром отправляется каждые ______ минут. Следующий паром отправится в ______ (запишите ответ в 24-часовом формате).","30, 09:15",[],"Интервал между соседними рейсами составляет 30 минут; 08:45 плюс 30 минут — это 09:15. | Примечание по оцениванию: по 1 баллу за пропуск; время в 24-часовом формате должно быть записано четырьмя цифрами (09:15).","fill","Расписание паромов с постоянным интервалом",null],[2,"Расписание автобуса в аэропорт: `19:46, 20:20, 21:18, 22:05, 23:02`.\n(a) Интервал между автобусами на `21:18` и `22:05` составляет ______ минут;\n(b) Папа приходит на остановку в 9:25 вечера. Ему придётся ждать следующего автобуса не менее ______ минут.","(a) 47; (b) 40",[],"(a) От 21:18 до 22:00 — 42 минуты, плюс ещё 5 минут дают 47 минут; (b) 9:25 вечера — это 21:25, значит, папа опоздал на автобус в 21:18 и должен ждать автобуса в 22:05: 35 + 5 = 40 минут. | Примечание по оцениванию: по 1 баллу за пропуск; для (b) переведите время в 24-часовой формат и учтите, что автобус 21:18 уже ушёл.","fill","Интервал в расписании через границу часа и вычисление времени ожидания",null],[2,"Фильм длится 1 час 50 минут и заканчивается в `15:20`. Во сколько начался фильм в 12-часовом формате (укажите время суток: утра, дня или вечера)? ______ (Всё должно быть верно)","1:30 дня",[],"15:20 минус 1 час 50 минут = 13:30, что в 12-часовом формате соответствует 1:30 дня. | Примечание по оцениванию: всё должно быть верно; пропуск слова «дня» или отсутствие перевода в 12-часовой формат оценивается в 0 баллов.","fill","Обратный расчёт времени начала в 12-часовом формате",null],[3,"Ночной автобус отправляется из центра в `23:35`, поездка занимает 50 минут. Во сколько автобус прибывает на конечную остановку? ______ (Запишите ответ в 24-часовом формате)","00:25",[],"23:35 плюс 25 минут дают полночь 00:00, плюс оставшиеся 25 минут дают 00:25. | Примечание по оцениванию: запись 24:25 оценивается в 0 баллов согласно стандарту 24-часового формата (00:00–23:59).","fill","Расчёт времени в 24-часовом формате с переходом через полночь",null],[1,"(a) 2026 год — невисокосный. В феврале этого года ______ дней; (b) Первый день каждой недели — ______.","(a) 28; (b) Воскресенье",[],"В невисокосном году в феврале 28 дней; в гонконгской школьной программе первым днём недели считается воскресенье. | Примечание по оцениванию: по 1 баллу за каждый пропуск.","fill","Невисокосный и високосный год, первый день недели",null]],"MATH-P3-13-PARALLEL":[[1,"Какие из заглавных латинских букв `E  H  K  M  V  Z` содержат «параллельные линии»? ______ (Все ответы должны быть верными)","E, H, M, Z",[],"Буква E имеет три параллельные горизонтальные линии; H имеет две параллельные вертикальные линии; M имеет две параллельные боковые стороны; Z имеет параллельные верхнюю и нижнюю линии; у K и V параллельных линий нет. | Примечание по оцениванию: все буквы должны быть указаны верно.","fill","Определение параллельных линий в буквах; оценивание «всё или ничего»",null]],"MATH-P3-15-TRIS":[[1,"Шерстяную нить длиной 24 cm разрезали на три равные части. Если соединить эти три части концами друг к другу, какой треугольник получится?","Равносторонний треугольник",["Прямоугольный треугольник","Разносторонний треугольник","Равнобедренный прямоугольный треугольник"],"Разрезание на 3 равные части даёт три стороны по 8 cm каждая. Треугольник с тремя равными сторонами называется равносторонним. | Примечание по оцениванию: засчитывается ответ «Равносторонний треугольник».","mc","Разрезание верёвки на три равные части для образования треугольника",null],[1,"Рассмотрите четыре треугольника.\n(a) Равнобедренный прямоугольный треугольник: ______; (b) Разносторонний треугольник: ______; (c) Равносторонний треугольник: ______.","(a) B; (b) C; (c) A",[],"У треугольника B две равные стороны и один прямой угол; у C все три стороны разной длины; у A все три стороны равны. | Примечание по оцениванию: по 1 баллу за каждый пропуск.","fill","Классификация треугольников, включая равнобедренный прямоугольный треугольник",{"kind":"triangle_classify","shapes":[{"label":"A","type":"equilateral"},{"label":"B","type":"isosceles_right"},{"label":"C","type":"scalene"},{"label":"D","type":"isosceles"}]}],[2,"Из какого из следующих наборов трубочек «нельзя» сложить треугольник?","3 cm, 4 cm, 8 cm",["5 cm, 5 cm, 5 cm","4 cm, 6 cm, 7 cm","6 cm, 6 cm, 9 cm"],"Сумма длин двух меньших сторон треугольника должна быть больше длины самой длинной стороны. Для 3 cm, 4 cm, 8 cm имеем 3 + 4 = 7 < 8, поэтому из них нельзя сложить треугольник. | Примечание по оцениванию: засчитывается ответ 3 cm, 4 cm, 8 cm.","mc","Неравенство треугольника: сумма любых двух сторон > третьей стороны",null],[3,"Если разрезать квадрат по одной из его диагоналей, какого вида два треугольника получатся?","Равнобедренные прямоугольные треугольники",["Равносторонние треугольники","Разносторонние прямоугольные треугольники","Тупоугольные треугольники"],"У квадрата четыре равные стороны и четыре прямых угла. Разрезание по диагонали даёт два треугольника, у каждого из которых две равные стороны образуют прямой угол, то есть равнобедренные прямоугольные треугольники. | Примечание по оцениванию: засчитывается ответ «Равнобедренные прямоугольные треугольники»; при разрезании прямоугольника по диагонали получаются разносторонние прямоугольные треугольники.","mc","Разрезание четырёхугольника по диагонали на два равных треугольника",null]],"MATH-P3-14-QUADS2":[[1,"Фигура справа — параллелограмм ABCD, где AB = 7 cm и BC = 5 cm (рисунок выполнен без соблюдения масштаба). Не пользуясь линейкой, определите: длина AD равна ______ cm, а длина CD равна ______ cm.","5, 7",[],"Противоположные стороны параллелограмма равны по длине, поэтому AD = BC = 5 cm и CD = AB = 7 cm. | Примечание по оцениванию: по 1 баллу за каждый пропуск.","fill","Равенство противоположных сторон параллелограмма",{"kind":"parallelogram_sides","vertices":["A","B","C","D"],"ab":7,"bc":5}],[2,"Изучите следующие четырёхугольники (все ответы должны быть верными):\n(a) Все параллелограммы: ______;\n(b) Параллелограммы без прямых углов: ______;\n(c) Четырёхугольник только с одной парой параллельных противоположных сторон (трапеция): ______.","(a) A, B, C, E; (b) C, E; (c) D",[],"Согласно инклюзивной классификации программы Гонконга (HK EDB), квадраты, прямоугольники и ромбы имеют две пары параллельных противоположных сторон и поэтому являются параллелограммами. Из них фигуры C и E не имеют прямых углов; трапеция D имеет только одну пару параллельных противоположных сторон. | Примечание по оцениванию: каждый пункт должен быть полностью верным; пропуск квадрата A, прямоугольника B или ромба E в пункте (a) оценивается в 0 баллов.","fill","Инклюзивная иерархия: квадрат, прямоугольник и ромб являются параллелограммами",{"kind":"quadrilateral_classify","shapes":[{"label":"A","type":"square"},{"label":"B","type":"rectangle"},{"label":"C","type":"parallelogram"},{"label":"D","type":"trapezium"},{"label":"E","type":"rhombus"}]}],[1,"У равнобедренной трапеции верхнее основание равно 4 cm, одна боковая сторона равна 5 cm, а нижнее основание в 3 раза длиннее верхнего основания. Другая её боковая сторона равна ______ cm, а нижнее основание равно ______ cm.","5, 12",[],"Обе боковые стороны равнобедренной трапеции равны, поэтому другая боковая сторона равна 5 cm; нижнее основание = 4 × 3 = 12 cm. | Примечание по оцениванию: по 1 баллу за каждый пропуск.","fill","Равные боковые стороны равнобедренной трапеции и кратность для нижнего основания",{"kind":"isosceles_trapezium","topCm":4,"legCm":5,"bottomRatio":3}],[1,"Учитель дал Кайли две планки длиной 8 cm и две планки длиной 5 cm. Какой четырёхугольник она «не сможет» сложить, соединив эти четыре планки концами друг с другом?","Ромб",["Прямоугольник","Параллелограмм","Дельтоид"],"Все четыре стороны ромба должны быть равны по длине, тогда как у этих планок две разные длины (8 cm и 5 cm), поэтому ромб сложить нельзя. | Примечание по оцениванию: засчитывается ответ «Ромб».","mc","Составление четырёхугольников из 4 планок",null],[2,"На геоборде 5×5 три вершины A(1,3), B(3,3) и C(2,1) соединены отрезками, образующими стороны AB и AC. Чтобы добавить две прямые и достроить параллелограмм ABDC, в какую точку сетки нужно поместить четвёртую вершину D? (Сдвиг по горизонтали на то же число единиц)","(4, 1) (на 2 единицы правее C)",[],"Сторона AB проходит на 2 единицы вправо от (1,3) до (3,3). Противоположная сторона CD должна быть параллельна и равна AB, поэтому сдвиг на 2 единицы вправо от C(2,1) даёт D(4,1). | Примечание по оцениванию: баллы начисляются за отметку точки D(4,1) и соединение сторон по линейке на геоборде или листе.","fill","Достраивание четвёртой вершины параллелограмма на сетке / геоборде",{"kind":"pinboard_complete","grid":5,"shape":"parallelogram","givenPoints":[[1,3],[3,3],[2,1]],"missingPoint":[4,1]}],[1,"У объёмной фигуры всего 7 граней. Каким из перечисленных ниже «может быть» её название?","Пятиугольная призма",["Четырёхугольная пирамида","Пятиугольная пирамида","Шестиугольная призма"],"Пятиугольная призма имеет 5 + 2 = 7 граней (шестиугольная пирамида также имеет 6 + 1 = 7 граней). Четырёхугольная пирамида имеет 5 граней, пятиугольная пирамида — 6 граней, а шестиугольная призма — 8 граней. | Примечание по оцениванию: засчитывается ответ «Пятиугольная призма».","mc","Определение призмы или пирамиды по общему числу граней",null],[1,"У объёмной фигуры всего 8 граней: (a) если это пирамида, то она ______ пирамида; (b) если это призма, то она ______ призма.","(a) семиугольная; (b) шестиугольная",[],"Число сторон основания пирамиды = грани - 1 = 7 (семиугольная пирамида); число сторон основания призмы = грани - 2 = 6 (шестиугольная призма). | Примечание по оцениванию: по 1 баллу за каждый пропуск.","fill","Различение правил подсчёта граней для призм и пирамид",null],[1,"Какая из следующих объёмных фигур «совсем не имеет кривых поверхностей»?","Треугольная призма",["Цилиндр","Конус","Шар"],"Цилиндр, конус и шар имеют кривые поверхности; треугольная призма состоит из 2 треугольников и 3 прямоугольников — все её грани плоские. | Примечание по оцениванию: засчитывается ответ «Треугольная призма».","mc","Различение кривых поверхностей и плоских граней у объёмных фигур",null],[1,"Основание семиугольной пирамиды — ______, и у неё ______ треугольных боковых граней.","семиугольник, 7",[],"У n-угольной пирамиды основанием является n-угольник, а число треугольных боковых граней равно n, поэтому у семиугольной пирамиды основание — семиугольник и 7 треугольных боковых граней. | Примечание по оцениванию: по 1 баллу за каждый пропуск.","fill","Определение формы основания и числа боковых граней пирамиды",null],[1,"У квадрата ______ пары параллельных противоположных сторон, ______ равных сторон и ______ прямых углов.","2, 4, 4",[],"У квадрата 2 пары параллельных противоположных сторон, 4 равные стороны и 4 прямых угла. | Примечание по оцениванию: по 1 баллу за каждый пропуск.","fill","Свойства квадратов и прямоугольников",null],[2,"«Цилиндрическую» банку газировки поставили вертикально на лист белой бумаги и обвели карандашом по краю основания. Какая плоская фигура получится?","Круг",["Квадрат","Прямоугольник","Овал"],"Оба основания цилиндра являются одинаковыми кругами, поэтому при обведении нижнего края получится круг. | Примечание по оцениванию: засчитывается ответ «Круг».","mc","Определение плоской фигуры, полученной обведением основания объёмной фигуры",null]],"MATH-P3-16-GRIDMAP":[[2,"Винни изначально стояла лицом на восток. После поворота налево на два прямых угла какое направление находится «позади неё»?","Восток",["Юг","Запад","Север"],"Стоя лицом на восток и повернувшись налево на 1 прямой угол, она окажется лицом на север; повернувшись налево на 2 прямых угла (180°), она окажется лицом на запад. Вопрос спрашивает о направлении позади неё: когда она смотрит на запад, позади неё — восток! | Примечание по оцениванию: засчитывается ответ «Восток»; многие ученики пропускают слова «позади неё» и ошибочно выбирают «Запад».","mc","Двойная ловушка: поворот налево на два прямых угла и вопрос о направлении позади",null],[2,"Изучите карту района (обратите внимание: стрелка «Север» указывает «влево»!):\n[Верхний ряд: Пирс, Фонтан, Остановка маршрутки | Средний ряд: Минимаркет, Парк, Туалет | Нижний ряд: Стоянка такси, Школа, Почта]\n(a) Фонтан находится к ______ от Парка;\n(b) Минимаркет находится к ______ от Парка;\n(c) Туалет находится к ______ от Парка.","(a) Восток; (b) Север; (c) Юг",[],"Поскольку стрелка Севера указывает влево (влево = север, вправо = юг, вверх = восток, вниз = запад): Фонтан находится выше Парка (на востоке); Минимаркет — слева от Парка (на севере); Туалет — справа от Парка (на юге). | Примечание по оцениванию: по 1 баллу за каждый пропуск; предположение, что «север всегда сверху», делает все ответы неверными!","fill","Переориентация сторон света, когда север направлен влево",{"kind":"grid_map_4dir","northArrow":"left","grid":[["Пирс","Фонтан","Остановка маршрутки"],["Минимаркет","Парк","Туалет"],["Стоянка такси","Школа","Почта"]]}],[1,"Хиллари стоит лицом на юг, а её младший двоюродный брат стоит слева от неё. Брат находится к ______ от Хиллари.","Восток",[],"Когда смотришь на юг, слева находится восток, справа — запад, а позади — север. | Примечание по оцениванию: баллы начисляются за верный ответ.","fill","Определение направлений слева и справа, стоя лицом на юг",null]],"MATH-P3-17-BARCHART":[[1,"Изучите горизонтальную столбчатую диаграмму «Любимые программы Дня открытых дверей среди учеников 3-го класса» (одно деление обозначает 2 ученика): Пение 12, Театр 24, Фокусы 18, Танцы 16.\n(a) Число учеников, которым нравится Театр, в ______ раза больше числа тех, кому нравится Пение;\n(b) Фокусы нравятся на ______ учеников больше, чем Танцы;\n(c) Всего проголосовали ______ учеников 3-го класса.","(a) 2; (b) 2; (c) 70",[],"(a) 24 ÷ 12 = 2 раза; (b) 18 - 16 = 2 ученика; (c) 12 + 24 + 18 + 16 = 70 учеников. | Примечание по оцениванию: по 1 баллу за каждый пропуск.","fill","Горизонтальная столбчатая диаграмма с ценой деления 2 ученика и кратным сравнением",{"kind":"bar_chart","orientation":"horizontal","title":"Любимые программы Дня открытых дверей среди учеников 3-го класса","unitPerGrid":2,"items":[{"label":"Пение","value":12},{"label":"Театр","value":24},{"label":"Фокусы","value":18},{"label":"Танцы","value":16}]}],[2,"По столбчатой диаграмме «Любимые туристические направления учеников класса 3C» (1 голос от каждого ученика: Япония 10, Южная Корея 5, Тайвань 6, Сингапур 5):\n(a) Какие два направления набрали одинаковое количество голосов? (Все ответы должны быть верными) ______ и ______;\n(b) Известно, что в классе 3C всего 30 учеников; в тот день не голосовали ______ учеников.","(a) Южная Корея, Сингапур; (b) 4",[],"(a) Южная Корея и Сингапур набрали по 5 голосов; (b) всего проголосовали 10 + 5 + 6 + 5 = 26 учеников, поэтому не голосовали 30 - 26 = 4 ученика. | Примечание по оцениванию: (a) оба ответа должны быть верными; (b) сложите все 4 столбца и вычтите из 30.","fill","Нахождение числа не проголосовавших (всего в классе минус голоса); одинаковые значения («всё или ничего»)",{"kind":"bar_chart","orientation":"vertical","title":"Любимые туристические направления учеников класса 3C","unitPerGrid":1,"items":[{"label":"Япония","value":10},{"label":"Южная Корея","value":5},{"label":"Тайвань","value":6},{"label":"Сингапур","value":5}]}],[1,"Изучите столбчатую диаграмму «Напитки, проданные вчера в школьном буфете» (одно деление обозначает 5 упаковок): Свежее молоко 25, Соевое молоко 35, Апельсиновый сок 15, Вода 40.\n(a) Общее количество проданных упаковок ______ и ______ равно продажам Воды (все ответы должны быть верными);\n(b) Разница между самым популярным и наименее популярным напитком составляет ______ упаковок.","(a) Свежее молоко, Апельсиновый сок; (b) 25",[],"(a) Свежее молоко (25) + Апельсиновый сок (15) = 40 упаковок, что равно продажам Воды (40 упаковок); (b) 40 - 15 = 25 упаковок. | Примечание по оцениванию: (a) оба ответа должны быть верными.","fill","Столбчатая диаграмма с ценой деления 5 единиц и суммой двух столбцов, равной третьему",{"kind":"bar_chart","orientation":"vertical","title":"Напитки, проданные вчера в школьном буфете","unitPerGrid":5,"items":[{"label":"Свежее молоко","value":25},{"label":"Соевое молоко","value":35},{"label":"Апельсиновый сок","value":15},{"label":"Вода","value":40}]}],[2,"По школьным правилам дополнительная группа кружка открывается только в том случае, если записались «более 15 учеников». По столбчатой диаграмме (одно деление обозначает 2 ученика): Хор 14, Математическая олимпиада 18, Плавание 15 (7 с половиной делений), Танцы 22. В каких кружках будет открыта дополнительная группа? (Все ответы должны быть верными)","Математическая олимпиада, Танцы",[],"Условие «более 15 учеников» не включает Плавание, где записались ровно 15 учеников. Поэтому подходят только Математическая олимпиада (18) и Танцы (22). | Примечание по оцениванию: все ответы должны быть верными; включение Плавания (15 учеников) оценивается в 0 баллов.","fill","Условие «более 15» исключает 15; чтение половины деления (1 деление = 2)",{"kind":"bar_chart","orientation":"vertical","title":"Запись в кружки дополнительного образования","unitPerGrid":2,"items":[{"label":"Хор","value":14},{"label":"Математическая олимпиада","value":18},{"label":"Плавание","value":15},{"label":"Танцы","value":22}]}],[1,"Опрос о том, как ученики класса 3B добираются до школы: Школьный автобус 9, Метро 7, Автобус 6, Пешком 5.\n(a) Если 1 значок обозначает 1 ученика, для Школьного автобуса нужно нарисовать ______ значков;\n(b) Всего ______ учеников пользуются общественным транспортом (Метро и Автобус);\n(c) Подходящее название для этой пиктограммы: «______».","(a) 9; (b) 13; (c) Как ученики класса 3B добираются до школы (или любое равнозначное название)",[],"(a) 9 учеников на школьном автобусе означают 9 значков; (b) 7 + 6 = 13 учеников; (c) в названии должны быть указаны целевая группа (ученики класса 3B) и тема опроса (способы добираться до школы). | Примечание по оцениванию: точная проверка для (a) и (b); за отсутствие группы или темы в (c) баллы снижаются.","fill","Построение пиктограммы 1 к 1 и составление правильного названия диаграммы",{"kind":"pictogram_1to1","title":"Как ученики класса 3B добираются до школы","unitPerIcon":1,"items":[{"label":"Школьный автобус","count":9},{"label":"Метро","count":7},{"label":"Автобус","count":6},{"label":"Пешком","count":5}]}],[1,"Изучите столбчатую диаграмму «Книги, взятые в библиотеке за одну неделю» (одно деление обозначает 10 книг): Художественные книги 60, Научно-популярные книги 40, Комиксы 80, Справочники 20.\n(a) Чаще всего брали ______, всего ______ книг;\n(b) Количество взятых Комиксов в ______ раза больше количества Справочников.","(a) Комиксы, 80; (b) 4",[],"(a) У Комиксов самый высокий столбец — 80 книг; (b) 80 ÷ 20 = 4 раза. | Примечание по оцениванию: по 1 баллу за каждый пропуск.","fill","Столбчатая диаграмма с ценой деления 10 книг и кратным сравнением",{"kind":"bar_chart","orientation":"vertical","title":"Книги, взятые в библиотеке за одну неделю","unitPerGrid":10,"items":[{"label":"Художественные книги","value":60},{"label":"Научно-популярные книги","value":40},{"label":"Комиксы","value":80},{"label":"Справочники","value":20}]}]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P3"][tid] = B["P3"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P3"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "ru") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
