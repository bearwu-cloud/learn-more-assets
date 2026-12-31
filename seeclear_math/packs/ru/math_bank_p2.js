(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['ru']=r.LM_MATH_BANKS_BY_LANG['ru']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 2 Math Bank (17 Topics x 20 Templates = 340 Parameterized HK Exam Templates) */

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
        '<text x="' + cx + '" y="' + (cy + 14) + '" text-anchor="middle" font-size="9" font-weight="800" fill="#475569">g (макс. 1kg)</text>' +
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
        '<line x1="248" y1="50" x2="248" y2="22" stroke="#DC2626" stroke-width="2.2"/><polygon points="248,16 243,26 253,26" fill="#DC2626"/><text x="248" y="13" text-anchor="middle" font-size="10.5" font-weight="900" fill="#DC2626">Север</text>' +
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
        '<text x="144" y="119" text-anchor="middle" font-size="10" font-weight="800" fill="#334155">Каждый ● означает 1 ' + (legendTxt || 'чел.') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['ru'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 01. MATH-P2-01-NUM3D：三位數的認識（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-01-NUM3D'] = [
    function () { // T01 看三柱算柱寫三位數（附 SVG）
      var d = [H.ri(1, 7), H.ri(0, 6), H.ri(1, 7)];
      var num = d[0] * 100 + d[1] * 10 + d[2];
      return H.mkQ(1, 'Посмотри на бусины на абаке (счётах) на рисунке и запиши трёхзначное число, которое они обозначают:',
        String(num), [String(d[2] * 100 + d[1] * 10 + d[0]), String(num + 10), String(num - 1)],
        'Сотни ' + d[0] + ' шт., в десятках ' + d[1] + ' шт., в единицах ' + d[2] + ' шт., вместе это ' + num + '。',
        { mode: 'fill', svg: H.SVG2.abacus(d, ['сотни', 'Дес.', 'Ед.']) });
    },
    function () { // T02 讀出中間有 0 的三位數
      var pack = H.pick([
        ['305', 'триста пять', 'три ноль пять', 'триста пятьдесят', 'тридцать пять'],
        ['608', 'шестьсот восемь', 'шесть ноль восемь', 'шестьсот восемьдесят', 'шестьдесят восемь'],
        ['409', 'четыреста девять', 'четыре ноль девять', 'четыреста девяносто', 'сорок девять'],
        ['702', 'семьсот два', 'семь ноль два', 'семьсот двадцать', 'семьдесят два']
      ]);
      return H.mkQ(1, 'Запишите трёхзначное число « ' + pack[0] + ' » словами:',
        pack[1], [pack[2], pack[3], pack[4]],
        'В разряде десятков стоит 0 (десятки при чтении пропускаются), поэтому читается: « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['пятьсот семь', '507', '570', '57', '5007'],
        ['восемьсот сорок', '840', '804', '84', '480'],
        ['девятьсот двенадцать', '912', '921', '902', '9102']
      ]);
      return H.mkQ(1, 'Запиши число « ' + pack[0] + ' » цифрами:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Запишем по разрядам (сотни, десятки, единицы), на пустое место ставим 0, получаем ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T04 指出百位數字
      var a = H.ri(2, 9), b = (a % 9) + 1, c = ((a + 2) % 9) + 1;
      var num = a * 100 + b * 10 + c;
      return H.mkQ(1, 'Среди четырёх чисел « ' + num + ' » цифра « ' + a + ' » находится в каком разряде?',
        'Разряд сотен', ['Разряд десятков', 'Разряд единиц', 'Разряд тысяч'],
        '3-я цифра справа — это разряд сотен, ' + a + ' обозначает ' + (a * 100) + '。', { mode: 'fill' });
    },
    function () { // T05 指出指定數字所代表的數值
      var a = H.ri(2, 8), b = (a % 8) + 1, c = ((a + 3) % 8) + 1;
      var num = a * 100 + b * 10 + c;
      return H.mkQ(1, 'Среди четырёх чисел « ' + num + ' » цифра « ' + b + ' » какое значение обозначает?',
        String(b * 10), [String(b), String(b * 100), String(a * 100)],
        b + ' стоит в разряде десятков и обозначает ' + b + ' дес., то есть ' + (b * 10) + '。', { mode: 'fill' });
    },
    function () { // T06 展開式合成三位數
      var h = H.ri(2, 9), t = H.ri(1, 8), u = H.ri(1, 9), ans = h * 100 + t * 10 + u;
      return H.mkQ(1, 'имеет следующее количество прямых сторон: ' + h + ' сот., ' + t + ' дес. и ' + u + ' ед. — какое это число?',
        String(ans), [String(t * 100 + h * 10 + u), String(h * 100 + u * 10 + t), String(h + t + u)],
        (h * 100) + ' + ' + (t * 10) + ' + ' + u + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 三位數比較大小
      var h = H.ri(3, 8), a = h * 100 + 49, b = h * 100 + 51;
      return H.mkQ(1, 'Сравни « ' + a + ' » и « ' + b + ' »: какое число больше?',
        String(b), [String(a), 'Они равны', 'Невозможно сравнить'],
        'Сотни одинаковые — ' + h + ', сравним десятки: 5 > 4, значит ' + b + ' больше.', { mode: 'mc' });
    },
    function () { // T08 每 50 一數（順數規律）
      var start = H.pick([200, 350, 450, 600]);
      return H.mkQ(1, 'Продолжите последовательность: ' + start + ', ' + (start + 50) + ', ' + (start + 100) + ', □. Какое число должно быть вместо □?',
        String(start + 150), [String(start + 110), String(start + 200), String(start + 120)],
        'Каждый раз прибавляем 50: ' + (start + 100) + ' + 50 = ' + (start + 150) + '。', { mode: 'fill' });
    },
    function () { // T09 每 100 一數（倒數規律）
      var start = H.pick([840, 760, 920, 680]);
      return H.mkQ(1, 'Посчитайте в обратном порядке по правилу: ' + start + ', ' + (start - 100) + ', ' + (start - 200) + ', □. Какое число должно быть вместо □?',
        String(start - 300), [String(start - 210), String(start - 400), String(start - 250)],
        'Каждый раз вычитаем 100, число сотен уменьшается на 1, получаем ' + (start - 300) + '。', { mode: 'fill' });
    },
    function () { // T10 10 個一百等於 1000
      return H.mkQ(1, 'Сколько получится, если взять 10 раз по «100»?',
        '1 000', ['100', '110', '10 000'],
        '10 сотен образуют ровно одну тысячу (1 000).', { mode: 'fill' });
    },
    function () { // T11 辨認三位單數與雙數
      var even = H.ri(120, 480) * 2;
      return H.mkQ(1, 'Какое из следующих трёхзначных чисел является «чётным»?',
        String(even), [String(even + 1), String(even + 3), String(even - 1)],
        'Смотрим на цифру единиц: если это 0, 2, 4, 6 или 8, число чётное. Только ' + even + ' подходит.', { mode: 'mc' });
    },
    function () { // T12 最大三位數與最小三位數
      return H.mkQ(1, 'Чему равны «наибольшее трёхзначное число» и «наименьшее трёхзначное число»?',
        '999 и 100', ['999 и 101', '998 и 100', '1000 и 100'],
        'Наименьшее трёхзначное число — 100, наибольшее трёхзначное число — 999.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 數字卡含 0 組最小三位數（0 不能放百位！）
      return H.mkQ(2, 'Используя карточки с цифрами «0, 4, 7» по одному разу, составьте 【наименьшее трёхзначное число】. Каков ответ? (Осторожно: 0 нельзя ставить в разряд сотен!)',
        '407', ['047', '470', '704'],
        'В разряде сотен не может быть 0, ставим наименьшую ненулевую цифру 4, в десятки сразу ставим 0 — получаем 407!',
        { mode: 'fill', trap: 'В наименьшем трёхзначном числе в сотнях не может быть 0' });
    },
    function () { // T14 [陷阱] 數字卡組最大三位單數／雙數
      return H.mkQ(2, 'Используя карточки с цифрами «2, 5, 8» по одному разу, составьте 【наибольшее нечётное трёхзначное число】. Каков ответ?',
        '825', ['852', '582', '285'],
        'У нечётного числа в единицах должна стоять нечётная цифра 5, оставшиеся 8 и 2 расставляем в старшие разряды по убыванию — получаем 825 (852 — чётное, не подходит!).',
        { mode: 'fill', trap: 'Для наибольшего нечётного числа в единицах должна быть нечётная цифра' });
    },
    function () { // T15 [陷阱] 跨百位倒數／順數（如 402 倒數 4 個數 ＝ 398！）
      var h = H.ri(3, 8), start = h * 100 + 2, ans = start - 4;
      return H.mkQ(2, 'Начиная с « ' + start + ' », отсчитайте назад по 1 четыре раза. Какое число получится?',
        String(ans), [String(h * 100 - 2 + 10), String(start + 4), String((h - 1) * 100 + 89)],
        start + ' → ' + (start - 1) + ' → ' + (h * 100) + ' → ' + (h * 100 - 1) + ' → ' + ans + '。',
        { mode: 'fill', trap: 'При переходе через сотню при счёте назад легко ошибиться в десятках' });
    },
    function () { // T16 [陷阱] 算柱放 4 粒珠能表示的最大／最小三位數
      return H.mkQ(2, 'На абаке со стержнями сотен, десятков и единиц разместили все 【4 бусины】. Какое «наименьшее трёхзначное число» можно изобразить?',
        '103', ['400', '130', '004'],
        'В трёхзначном числе в сотнях должна быть хотя бы 1 бусина, остальные 3 кладём в единицы, чтобы число было наименьшим: 103!',
        { mode: 'fill', trap: 'На абаке для наименьшего трёхзначного числа в сотнях оставляем 1 бусину' });
    },
    function () { // T17 [陷阱] 三位數由大至小排序（全對才給分）
      return H.mkQ(2, 'Расположите числа «508, 580, 805, 850» в порядке 【убывания】 (засчитывается только полностью верный ответ):',
        '850 ＞ 805 ＞ 580 ＞ 508',
        ['850 ＞ 580 ＞ 805 ＞ 508', '805 ＞ 850 ＞ 580 ＞ 508', '508 ＜ 580 ＜ 805 ＜ 850'],
        'Обратите внимание: нужно расположить в порядке «убывания»: 850 > 805 > 580 > 508.',
        { mode: 'mc', trap: 'Порядок убывания, не перепутайте с возрастанием' });
    },
    function () { // T18 [陷阱] 某數裏面共有多少個「10」（如 430 有 43 個 10！）
      var tens = H.ri(24, 68), num = tens * 10;
      return H.mkQ(2, 'Посчитай все клетки от « ' + num + ' » 【всего】 содержится десятков («10»)? (Не забудьте разбить сотни на десятки!)',
        tens + ' шт.', [(tens % 10) + ' шт.', Math.floor(tens / 10) + ' шт.', num + ' шт.'],
        'В каждой сотне 10 десятков, поэтому в числе ' + num + ' всего ' + tens + ' десятков (не смотрите только на цифру десятков ' + (tens % 10) + '!)。',
        { mode: 'fill', trap: 'Учли только цифру десятков, забыв про десятки в сотнях' });
    },
    function () { // T19 [高階] 50 個一包買滿 320 個最少買幾包（每 50 一數）
      return H.mkQ(3, '(Задача) В одной пачке 50 листов цветной бумаги. Учителю нужно 320 листов для учеников. Какое наименьшее количество пачек нужно купить? Сколько листов останется лишними?',
        'Минимум 7 пачек, останется 30 листов', ['Минимум 6 пачек, останется 20 листов', 'Минимум 7 пачек, останется 20 листов', 'Минимум 8 пачек, останется 80 листов'],
        'В 6 пачках только 300 листов — не хватает; в 7 пачках 350 листов — достаточно, лишних: 350 - 320 = 30 листов!',
        { mode: 'mc', trap: 'При нехватке нужно купить на 1 целую пачку больше' });
    },
    function () { // T20 [高階] 數字謎題推理三位數
      return H.mkQ(3, '(Логическая задача) Отгадайте трёхзначное число: ① оно чётное; ② цифра сотен — наибольшая однозначная цифра; ③ цифра десятков на 2 больше цифры единиц; ④ сумма всех цифр равна 15. Какое это число?',
        '942', ['924', '951', '960'],
        'Сотни — 9, десятки + единицы = 15 - 9 = 6; так как десятков на 2 больше единиц, то десятков 4, единиц 2 (чётное). Ответ: 942!',
        { mode: 'mc', trap: 'Подбор цифр по нескольким условиям' });
    }
  ];

  // =========================================================================
  // 02. MATH-P2-02-ADDSUB3D：三位數加減法（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-02-ADDSUB3D'] = [
    function () { // T01 三位數加法（單次進位）
      var a = H.ri(125, 458), b = H.ri(134, 389), ans = a + b;
      return H.mkQ(1, 'Вычисли: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 100)],
        'Складываем по разрядам, начиная с единиц, с переходом через десяток: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 三位數加法（兩次連續進位）
      var a = H.ri(268, 489), b = H.ri(256, 378), ans = a + b;
      return H.mkQ(1, 'Вычисли: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 100), String(ans - 10), String(ans + 10)],
        '10 единиц дают 1 десяток, 10 десятков дают 1 сотню, получаем ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 三位數減法（單次退位）
      var b = H.ri(124, 348), a = b + H.ri(135, 396), ans = a - b;
      return H.mkQ(1, 'Вычисли: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 100)],
        'Вычитаем по разрядам с заёмом: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 三位數減兩位數（數位對齊！）
      var a = H.ri(215, 585), b = H.ri(38, 89), ans = a - b;
      return H.mkQ(1, 'Вычисли: ' + a + ' − ' + b + ' = (выравнивайте единицы под единицами!)',
        String(ans), [String(ans + 10), String(ans - 10), String(a - b * 10 > 0 ? a - b * 10 : ans + 100)],
        'Единицы под единицами, десятки под десятками: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 整百加減口算
      var a = H.ri(3, 6) * 100, b = H.ri(2, 3) * 100;
      return H.mkQ(1, 'Вычисли: ' + a + ' + ' + b + ' =',
        String(a + b), [String(a - b), String((a + b) / 10), String(a + b + 100)],
        (a / 100) + ' сот. плюс ' + (b / 100) + ' сот. = ' + ((a + b) / 100) + ' сот. = ' + (a + b) + '。', { mode: 'fill' });
    },
    function () { // T06 兩位數加三位數進位
      var a = H.ri(46, 98), b = H.ri(245, 578), ans = a + b;
      return H.mkQ(1, 'Вычисли: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 100), String(a * 10 + b)],
        a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 加減互逆驗算
      var a = H.ri(148, 365), b = H.ri(126, 284), sum = a + b;
      return H.mkQ(1, 'Известно, что ' + a + ' + ' + b + ' = ' + sum + ', тогда ' + sum + ' − ' + b + ' чему равно?',
        String(a), [String(b), String(sum), String(a + 10)],
        'Сложение и вычитание — взаимно обратные действия: если из суммы вычесть одно слагаемое, получится другое слагаемое: ' + a + '。', { mode: 'fill' });
    },
    function () { // T08 購物合計（兩件玩具／書本）
      var p1 = H.ri(128, 285), p2 = H.ri(115, 248), tot = p1 + p2;
      return H.mkQ(1, 'Игрушечная машинка стоит ' + p1 + ' руб., а коробка конструктора — ' + p2 + ' руб. Сколько всего нужно заплатить за обе игрушки?',
        tot + ' руб.', [Math.abs(p1 - p2) + ' руб.', (tot - 10) + ' руб.', (tot + 100) + ' руб.'],
        p1 + ' + ' + p2 + ' = ' + tot + ' руб.', { mode: 'fill' });
    },
    function () { // T09 求相差數量（比多少）
      var a = H.ri(345, 580), b = H.ri(168, 289), diff = a - b;
      return H.mkQ(1, 'На верхней полке книжного шкафа ' + a + ' книг со сказками, а на нижней — ' + b + ' книг. На сколько больше книг на верхней полке, чем на нижней?',
        diff + ' кн.', [(a + b) + ' кн.', (diff + 10) + ' кн.', (diff - 10) + ' кн.'],
        a + ' − ' + b + ' = ' + diff + ' кн.', { mode: 'fill' });
    },
    function () { // T10 找未知加數（□ ＋ a ＝ b）
      var x = H.ri(125, 295), a = H.ri(140, 280), b = x + a;
      return H.mkQ(1, 'Вставьте число: □ + ' + a + ' = ' + b + ', какое число нужно вписать в клеточку □?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '□ = ' + b + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T11 滿百進位加法（如 365 ＋ 135 ＝ 500）
      var a = H.ri(145, 385), b = 500 - a;
      return H.mkQ(1, 'Вычисли: ' + a + ' + ' + b + ' =',
        '500', ['400', '490', '510'],
        'Последовательный переход через десяток в единицах и десятках даёт ровно 500.', { mode: 'fill' });
    },
    function () { // T12 三位數減三位數得兩位數（百位相減為 0 不寫！）
      var b = H.ri(325, 465), a = b + H.ri(45, 88), ans = a - b;
      return H.mkQ(1, 'Вычисли: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 100), String(ans + 10), String(ans - 10)],
        'При вычитании сотен получается 0 — впереди его не пишем, ответ двузначный: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 整百跨位連續退位減法（如 500 － 168！小二必考！）
      var h = H.ri(4, 9) * 100, b = H.ri(124, h - 135), ans = h - b;
      return H.mkQ(2, 'Вычисли: ' + h + ' − ' + b + ' = (осторожно: в десятках 0, занимаем 1 у сотен, десятки становятся 9!)',
        String(ans), [String(ans + 10), String(ans + 100), String(ans - 10)],
        h + ' : в единицах не хватает для вычитания, занимаем 1 у сотен — десятки становятся 9, а единицы 10: ' + h + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'При заёме у круглых сотен забыли, что десятки становятся 9' });
    },
    function () { // T14 [陷阱] 被減數十位是 0 的跨位退位（如 603 － 248！）
      var a = H.ri(5, 8) * 100 + H.ri(2, 6), b = H.ri(157, 389), ans = a - b;
      return H.mkQ(2, 'Вычисли: ' + a + ' − ' + b + ' = (внимание: заём через 0 в десятках!)',
        String(ans), [String(ans + 10), String(ans + 100), String(ans - 10)],
        'В единицах не хватает — занимаем у десятков (так как там 0, занимаем у сотен, и десятки становятся 9): ' + a + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Заём через 0 в середине числа' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(310, 480), diff = H.ri(65, 135), b = a - diff;
      return H.mkQ(2, p[0] + ' накопил(а) ' + a + ' руб., по сравнению с ' + p[1] + ', «больше» на ' + diff + ' руб. ' + p[1] + ' — сколько рублей накопил(а)?',
        b + ' руб.', [(a + diff) + ' руб.', (b + 10) + ' руб.', (b - 10) + ' руб.'],
        p[0] + ' имеет больше, значит ' + p[1] + ' имеет меньше, выполняем вычитание: ' + a + ' − ' + diff + ' = ' + b + ' руб. (не складывайте только из-за слова «больше»!).',
        { mode: 'fill', trap: 'Обратное сравнение: слово «больше» требует вычитания' });
    },
    function () { // T16 [陷阱] 逆向比較（「甲比乙少 X，知甲求乙」）
      var a = H.ri(185, 325), diff = H.ri(78, 145), b = a + diff;
      return H.mkQ(2, 'Мальчиков ' + a + ' чел., что «меньше», чем девочек, на ' + diff + ' чел. Сколько девочек?',
        b + ' чел.', [(a - diff) + ' чел.', (b - 10) + ' чел.', (a + b) + ' чел.'],
        'Мальчиков меньше, значит девочек больше — складываем: ' + a + ' + ' + diff + ' = ' + b + ' чел. (не вычитайте только из-за слова «меньше»!).',
        { mode: 'fill', trap: 'Обратное сравнение: слово «меньше» требует сложения' });
    },
    function () { // T17 [陷阱] 找未知減數（a － □ ＝ b）
      var b = H.ri(135, 265), x = H.ri(128, 245), a = b + x;
      return H.mkQ(2, 'Заполни пропуск: ' + a + ' − □ = ' + b + ', какое число нужно вписать в клеточку □?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        'Вычитаемое = Уменьшаемое - Разность = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Ошибочное сложение при неизвестном вычитаемом' });
    },
    function () { // T18 [陷阱] 多餘資訊干擾（只問水果總數卻混入朱古力）
      var apples = H.ri(135, 225), oranges = H.ri(118, 195), chocs = H.ri(80, 140);
      var tot = apples + oranges;
      return H.mkQ(2, 'В магазине есть яблоки ( ' + apples + ' шт.), апельсины ( ' + oranges + ' шт.) и шоколад ( ' + chocs + ' кор.). Сколько всего 【фруктов】 в магазине?',
        tot + ' шт.', [(tot + chocs) + ' шт.', (apples + chocs) + ' шт.', (oranges + chocs) + ' шт.'],
        'Шоколад — не фрукт (лишние данные), всего фруктов = ' + apples + ' + ' + oranges + ' = ' + tot + ' шт.!',
        { mode: 'fill', trap: 'Лишние данные (шоколад — не фрукт)' });
    },
    function () { // T19 [高階] 付 500 元買兩件物品找回（列式應用題）
      var p1 = H.ri(165, 215), p2 = H.ri(138, 185), tot = p1 + p2, change = 500 - tot;
      return H.mkQ(3, '(Задача с записью решения) Папа взял 500 руб., купил кроссовки за ' + p1 + ' руб. и рюкзак за ' + p2 + ' руб. Сколько сдачи он получит?',
        change + ' руб.', [tot + ' руб.', (500 - p1) + ' руб.', (change + 10) + ' руб.'],
        'Выражение: 500 - ' + p1 + ' − ' + p2 + ' = ' + (500 - p1) + ' − ' + p2 + ' = ' + change + ' руб.',
        { mode: 'word', trap: 'Двухшаговое вычитание при подсчёте сдачи' });
    },
    function () { // T20 [高階] 兩數之和與其中一數變化（看錯十位求正確答案）
      var a = 246, b = 158, ans = a + b; // 404
      return H.mkQ(3, '(Логическая задача) Саша вычислял « ' + a + ' + ' + b + ' », но случайно принял в числе ' + b + ' цифру десятков «5» за «8». На сколько его ошибочный результат больше правильного ответа?',
        '30', ['3', '300', '80'],
        'В разряде десятков он прибавил лишних 8 - 5 = 3 десятка, поэтому результат стал больше на 30!',
        { mode: 'mc', trap: 'Ошибка в цифре десятков меняет ответ на десятки, а не на единицы' });
    }
  ];

  // =========================================================================
  // 03. MATH-P2-03-MIXEDAS：加減混合計算（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-03-MIXEDAS'] = [
    function () { // T01 三個數連加
      var a = H.ri(115, 245), b = H.ri(108, 225), c = H.ri(105, 195), ans = a + b + c;
      return H.mkQ(1, 'Вычисли: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 100)],
        a + ' + ' + b + ' = ' + (a + b) + ', затем прибавим ' + c + ' равно ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 三個數連減
      var a = H.ri(520, 780), b = H.ri(135, 225), c = H.ri(115, 195), ans = a - b - c;
      return H.mkQ(1, 'Вычисли: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        'Вычитаем слева направо: ' + a + ' − ' + b + ' = ' + (a - b) + ', затем вычитаем ' + c + ' равно ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 先加後減
      var a = H.ri(235, 395), b = H.ri(125, 245), c = H.ri(140, 260), ans = a + b - c;
      return H.mkQ(1, 'Вычисли: ' + a + ' + ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 10), String(a + b + c), String(ans - 10)],
        'Слева направо: ' + a + ' + ' + b + ' = ' + (a + b) + ', затем вычитаем ' + c + ' равно ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 先減後加
      var a = H.ri(360, 580), b = H.ri(145, 265), c = H.ri(120, 240), ans = a - b + c;
      return H.mkQ(1, 'Вычисли: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - b - c > 0 ? a - b - c : ans - 50), String(ans + 10), String(a + b + c)],
        'Слева направо: ' + a + ' − ' + b + ' = ' + (a - b) + ', затем прибавим ' + c + ' равно ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 巴士上落客加減混合
      var start = H.ri(32, 58), off = H.ri(12, 24), on = H.ri(15, 28), ans = start - off + on;
      return H.mkQ(1, 'В автобусе было ' + start + ' пассажиров, на остановке вышли ' + off + ' чел., а затем вошли ' + on + ' чел. Сколько пассажиров стало в автобусе?',
        ans + ' чел.', [(start - off - on > 0 ? start - off - on : start) + ' чел.', (start + off + on) + ' чел.', (ans + 2) + ' чел.'],
        start + ' − ' + off + ' + ' + on + ' = ' + ans + ' чел.', { mode: 'fill' });
    },
    function () { // T06 兩位數湊整連加（先湊 100）
      var a = H.ri(26, 68), c = 100 - a, b = H.ri(35, 85), ans = 100 + b;
      return H.mkQ(1, 'Удобный способ: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans + 100)],
        'Сначала дополним до круглого десятка: ' + a + ' + ' + c + ' = 100, затем прибавляем ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 圖書借出再歸還
      var orig = H.ri(240, 420), out = H.ri(65, 125), ret = H.ri(45, 95), ans = orig - out + ret;
      return H.mkQ(1, 'В библиотеке было детских книг со сказками ' + orig + ' книг, утром выдали ' + out + ' книг, днём ученики вернули ' + ret + ' книг. Сколько книг стало?',
        ans + ' кн.', [(orig - out - ret) + ' кн.', (orig + out + ret) + ' кн.', (ans + 10) + ' кн.'],
        orig + ' − ' + out + ' + ' + ret + ' = ' + ans + ' кн.', { mode: 'fill' });
    },
    function () { // T08 連減兩次購物餘額
      var tot = 300, p1 = H.ri(68, 128), p2 = H.ri(55, 115), ans = tot - p1 - p2;
      return H.mkQ(1, 'У мамы было 300 руб., на овощи она потратила ' + p1 + ' руб., на фрукты потратила ' + p2 + ' руб. Сколько рублей осталось?',
        ans + ' руб.', [(p1 + p2) + ' руб.', (tot - p1 + p2) + ' руб.', (ans + 10) + ' руб.'],
        '300 − ' + p1 + ' − ' + p2 + ' = ' + ans + ' руб.', { mode: 'fill' });
    },
    function () { // T09 連加求三個班總人數
      var c1 = H.ri(26, 34), c2 = H.ri(26, 34), c3 = H.ri(26, 34), ans = c1 + c2 + c3;
      return H.mkQ(1, 'В 2А классе ' + c1 + ' чел., в 2Б классе ' + c2 + ' чел., в 2В классе ' + c3 + ' чел. Сколько всего учеников в этих трёх вторых классах?',
        ans + ' чел.', [(c1 + c2) + ' чел.', (ans + 10) + ' чел.', (ans - 10) + ' чел.'],
        c1 + ' + ' + c2 + ' + ' + c3 + ' = ' + ans + ' чел.', { mode: 'fill' });
    },
    function () { // T10 由左至右順序概念
      return H.mkQ(1, 'Какой правильный порядок вычислений в примере «120 - 40 + 30»?',
        'Слева направо: сначала 120 - 40 = 80, затем 80 + 30 = 110',
        ['Сначала 40 + 30 = 70, затем 120 - 70 = 50', 'Сначала 120 + 30 = 150, затем вычитание 40 нужно заменить вычитанием 70', 'Вычислять с конца, где проще'],
        'При сложении и вычитании без скобок действия выполняются строго слева направо! Если сначала сложить 40 + 30, получится неверный ответ 50.', { mode: 'mc' });
    },
    function () { // T11 賣出再補貨（整百計算）
      var start = 400, sold = H.ri(145, 235), restock = H.ri(120, 210), ans = start - sold + restock;
      return H.mkQ(1, 'В цветочном магазине было 400 роз, утром продали ' + sold + ' роз, а в полдень привезли ещё ' + restock + ' роз. Сколько роз стало в магазине?',
        ans + ' шт.', [(start - sold) + ' шт.', (start + sold - restock) + ' шт.', (ans + 10) + ' шт.'],
        '400 − ' + sold + ' + ' + restock + ' = ' + ans + ' шт.).', { mode: 'fill' });
    },
    function () { // T12 兩個小朋友合買後剩餘
      var a = H.ri(65, 95), b = H.ri(55, 85), price = H.ri(85, 115), ans = a + b - price;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' Есть ' + a + ' руб., ' + p[1] + ' Есть ' + b + ' руб. Вдвоём они купили подарок на день рождения за ' + price + ' руб. Сколько рублей у них осталось?',
        ans + ' руб.', [(a + b) + ' руб.', (a + b + price) + ' руб.', (ans + 10) + ' руб.'],
        a + ' + ' + b + ' − ' + price + ' = ' + ans + ' руб.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 同級加減湊整誤區（a － b ＋ c ≠ a － (b ＋ c)！）
      var a = H.ri(240, 360), b = H.ri(55, 75), c = 100 - b;
      var ans = a - b + c;
      return H.mkQ(2, 'Вычисли: ' + a + ' − ' + b + ' + ' + c + ' = (частая ловушка: ни в коем случае не вычисляйте сначала ' + b + ' + ' + c + ' = 100!)',
        String(ans), [String(a - 100), String(a + 100), String(ans + 10)],
        'Вычисляем слева направо: ' + a + ' − ' + b + ' = ' + (a - b) + ', затем прибавим ' + c + ' равно ' + ans + ' (ошибка: сначала сложили ' + b + '+' + c + ' и получили неверный ответ ' + (a - 100) + '!)。',
        { mode: 'fill', trap: 'a - b + c: ошибочное объединение b + c' });
    },
    function () { // T14 [陷阱] 不夠減需先加再減（交換帶符號搬家！）
      var a = H.ri(45, 78), b = H.ri(110, 145), c = H.ri(135, 185);
      var ans = a + c - b;
      return H.mkQ(2, 'Вычисли: ' + a + ' − ' + b + ' + ' + c + ' = (подсказка: можно перенести «+ ' + c + ' » вместе со знаком вперёд и вычислить сначала!)',
        String(ans), [String(a + b + c), String(Math.abs(a - b) + c), String(ans + 10)],
        'Перестановка чисел со знаками: ' + a + ' + ' + c + ' − ' + b + ' = ' + (a + c) + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Перестановка чисел со знаком для удобства счёта' });
    },
    function () { // T15 [陷阱] 倒推原來有多少（先減後加反推！）
      var off = H.ri(14, 24), on = H.ri(18, 28), now = H.ri(38, 56);
      var orig = now - on + off;
      return H.mkQ(2, 'На остановке из автобуса вышли ' + off + ' чел., а вошли ' + on + ' чел. Сейчас в салоне ' + now + ' чел. Сколько пассажиров было в автобусе【сначала】?',
        orig + ' чел.', [(now - off + on) + ' чел.', (now + off + on) + ' чел.', (orig + 2) + ' чел.'],
        'Обратный ход: вошедших вычитаем, вышедших прибавляем: ' + now + ' − ' + on + ' + ' + off + ' = ' + orig + ' чел.!',
        { mode: 'fill', trap: 'Обратный счёт: меняем знаки действий на противоположные' });
    },
    function () { // T16 [陷阱] 連減兩數剛好湊整百（500 － 136 － 64）
      var b = H.ri(124, 168), c = 200 - b, a = 500, ans = 300;
      return H.mkQ(2, 'Удобный способ: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(310), String(290)],
        'Вычитание двух чисел подряд = вычитание их суммы: 500 - (' + b + ' + ' + c + ') = 500 − 200 = 300!',
        { mode: 'fill', trap: 'Группировка при вычитании и отличие от a - b + c' });
    },
    function () { // T17 [陷阱] 連環比較（甲比乙多、丙比甲少）
      var b = H.ri(120, 180), d1 = H.ri(35, 65), d2 = H.ri(25, 55);
      var a = b + d1, c = a - d2;
      return H.mkQ(2, 'В коробке Б ' + b + ' шариков, в коробке А на ' + d1 + ' шариков больше, чем в Б, а в коробке В на ' + d2 + ' шариков меньше, чем в А. Сколько шариков в коробке В?',
        c + ' шт.', [(b - d2) + ' шт.', (b + d1 + d2) + ' шт.', a + ' шт.'],
        'Сначала найдём коробку А = ' + b + ' + ' + d1 + ' = ' + a + ' шариков; затем коробку В = ' + a + ' − ' + d2 + ' = ' + c + ' шт.',
        { mode: 'fill', trap: 'Двухшаговое сравнение: следите за базой сравнения' });
    },
    function () { // T18 [陷阱] 賣掉一半／連減跨百位（400 － 158 － 96）
      var b = H.ri(135, 178), c = H.ri(85, 118), ans = 400 - b - c;
      return H.mkQ(2, 'Вычислите: 400 - ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 10), String(ans + 100), String(400 - b + c)],
        '400 − ' + b + ' = ' + (400 - b) + ', затем вычитаем ' + c + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Вычитание с переходом через разряд из круглых сотен' });
    },
    function () { // T19 [高階] 比較兩盒合共與第三盒相差（列式應用題）
      var a = H.ri(135, 185), b = H.ri(125, 175), c = H.ri(190, 230), diff = a + b - c;
      return H.mkQ(3, '(Задача с записью выражения) В 1-х классах ' + a + ' чел., во 2-х классах ' + b + ' чел., в 3-х классах ' + c + ' чел. На сколько больше учеников в 1-х и 2-х классах вместе, чем в 3-х классах?',
        diff + ' чел.', [(a + b) + ' чел.', (a + b + c) + ' чел.', (diff + 10) + ' чел.'],
        'Выражение: ' + a + ' + ' + b + ' − ' + c + ' = ' + (a + b) + ' − ' + c + ' = ' + diff + ' чел.',
        { mode: 'word', trap: 'Сумма двух групп и разность с третьей группой' });
    },
    function () { // T20 [高階] 兩箱互相移動物品求原來相差（經典思維題）
      var move = H.ri(12, 25), diff = move * 2;
      return H.mkQ(3, '(Задача на смекалку) В корзине А сначала было больше яблок, чем в корзине Б. Мама переложила из корзины А в корзину Б ' + move + ' ябл., после чего яблок в обеих корзинах стало поровну. На сколько яблок в корзине А【сначала】было больше, чем в корзине Б?',
        diff + ' шт.', [move + ' шт.', (move + 10) + ' шт.', (move * 4) + ' шт.'],
        'В А стало меньше на ' + move + ' ябл., а в Б больше на ' + move + ' ябл., разница сократилась на ' + move + ' + ' + move + ' = ' + diff + ' ябл., значит сначала было больше на ' + diff + ' шт.!',
        { mode: 'mc', trap: 'Уравнивание: начальная разница вдвое больше переложенного числа' });
    }
  ];

  // =========================================================================
  // 04. MATH-P2-04-MULT：基本乘法與乘法表（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-04-MULT'] = [
    function () { // T01 連加改寫成乘法算式
      var n = H.ri(4, 9), times = H.ri(3, 7);
      var expr = Array(times + 1).join(n + ' + ').slice(0, -3);
      return H.mkQ(1, 'Замените сложение одинаковых слагаемых « ' + expr + ' » умножением и запишите ответ:',
        n + ' × ' + times + ' = ' + (n * times),
        [n + ' + ' + times + ' = ' + (n + times), n + ' × ' + (times - 1) + ' = ' + (n * (times - 1)), n + ' × ' + (times + 1) + ' = ' + (n * (times + 1))],
        'Есть ' + times + ' слагаемых по ' + n + ' в сумме записываются как ' + n + ' × ' + times + ' = ' + (n * times) + '。', { mode: 'mc' });
    },
    function () { // T02 乘數表基本口算（6 至 9 段）
      var a = H.ri(6, 9), b = H.ri(4, 9), ans = a * b;
      return H.mkQ(1, 'Вычисли: ' + a + ' × ' + b + ' =',
        String(ans), [String(a + b), String(ans + a), String(ans - b)],
        a + ' × ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 乘數表反推未知因數（□ × a ＝ prod）
      var a = H.ri(4, 9), x = H.ri(3, 9), prod = a * x;
      return H.mkQ(1, 'Заполните пропуск: □ × ' + a + ' = ' + prod + ', какое число нужно вписать в клеточку □?',
        String(x), [String(x + 1), String(x - 1), String(prod - a)],
        'Вспомните таблицу умножения на ' + a + ' : ' + x + ' × ' + a + ' = ' + prod + '。', { mode: 'fill' });
    },
    function () { // T04 乘法交換律（a × b ＝ b × a）
      var a = H.ri(4, 9), b = H.ri(3, 8);
      while (a === b) b = (b % 8) + 2;
      return H.mkQ(1, 'Ответ какого из следующих выражений равен « ' + a + ' × ' + b + ' »?',
        b + ' × ' + a, [a + ' + ' + b, (a + 1) + ' × ' + (b - 1), a + ' × ' + (b + 1)],
        'Переместительное свойство умножения: от перестановки множителей произведение не меняется (' + a + ' × ' + b + ' = ' + b + ' × ' + a + ')。', { mode: 'mc' });
    },
    function () { // T05 任何數乘 0 都等於 0
      var a = H.ri(5, 9);
      return H.mkQ(1, 'Вычисли: ' + a + ' × 0 =',
        '0', [String(a), '1', String(a * 10)],
        '0 раз по ' + a + ' в сумме дают 0; при умножении любого числа на 0 всегда получается 0.', { mode: 'fill' });
    },
    function () { // T06 任何數乘 1 都等於原數
      var a = H.ri(4, 9);
      return H.mkQ(1, 'Вычислите: 1 × ' + a + ' =',
        String(a), ['1', '0', String(a + 1)],
        '1 монета в ' + a + ' — это ' + a + '。', { mode: 'fill' });
    },
    function () { // T07 每盒數量 × 盒數（基本生活題）
      var per = H.ri(4, 9), boxes = H.ri(3, 8), tot = per * boxes;
      return H.mkQ(1, 'В каждой коробке ' + per + ' тарталеток, мама купила ' + boxes + ' кор. Сколько всего тарталеток?',
        tot + ' шт.', [(per + boxes) + ' шт.', (tot + per) + ' шт.', (tot - boxes) + ' шт.'],
        per + ' × ' + boxes + ' = ' + tot + ' шт.', { mode: 'fill' });
    },
    function () { // T08 動物腳數計算（每隻 4 條腿／每隻昆蟲 6 條腿）
      var isBug = H.ri(0, 1) === 1, legs = isBug ? 6 : 4, n = H.ri(5, 9);
      var ani = isBug ? 'муравьёв (по 6 лапок у каждого)' : 'собак (по 4 лапы у каждой)';
      return H.mkQ(1, 'На лугу ' + n + ' шт. ' + ani + ', сколько всего у них лап?',
        (legs * n) + ' шт.', [(legs + n) + ' шт.', (legs * (n + 1)) + ' шт.', (legs * (n - 1)) + ' шт.'],
        legs + ' × ' + n + ' = ' + (legs * n) + ' лап.', { mode: 'fill' });
    },
    function () { // T09 一星期 7 天乘法
      var weeks = H.ri(3, 8), days = weeks * 7;
      return H.mkQ(1, weeks + ' нед. — сколько это всего дней?',
        days + ' дн.', [(weeks * 5) + ' дн.', (weeks + 7) + ' дн.', (days + 7) + ' дн.'],
        '1 неделя = 7 дней, ' + weeks + ' × 7 = ' + days + ' дн.', { mode: 'fill' });
    },
    function () { // T10 10 的乘法
      var n = H.ri(3, 9);
      return H.mkQ(1, 'В каждый альбом для наклеек помещается 10 наклеек, ' + n + ' альб. — сколько всего наклеек можно в них вклеить?',
        (n * 10) + ' шт.', [(n + 10) + ' шт.', (n * 5) + ' шт.', (n * 10 + 10) + ' шт.'],
        '10 × ' + n + ' = ' + (n * 10) + ' шт.).', { mode: 'fill' });
    },
    function () { // T11 求某數的幾倍
      var base = H.ri(4, 9), k = H.ri(3, 8), ans = base * k;
      return H.mkQ(1, 'Красных бусин ' + base + ' шт., а синих бусин в ' + k + ' раз(а) больше. Сколько синих бусин?',
        ans + ' шт.', [(base + k) + ' шт.', (ans + base) + ' шт.', (ans - k) + ' шт.'],
        base + ' × ' + k + ' = ' + ans + ' шт.', { mode: 'fill' });
    },
    function () { // T12 排隊陣列（行 × 列）
      var r = H.ri(4, 8), c = H.ri(5, 9), tot = r * c;
      return H.mkQ(1, 'На утренней линейке ученики построились в ' + r + ' ряда(ов), в каждом ряду по ' + c + ' чел. Сколько всего учеников?',
        tot + ' чел.', [(r + c) + ' чел.', (tot + r) + ' чел.', (tot - c) + ' чел.'],
        c + ' × ' + r + ' = ' + tot + ' чел.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 7 × 5 ＋ 7 ＝ 7 × □（乘數表拆併概念！）
      var a = H.ri(6, 9), b = H.ri(4, 7);
      return H.mkQ(2, '"' + a + ' × ' + b + ' + ' + a + ' » равно « ' + a + ' × □», какое число нужно вписать в клеточку □?',
        String(b + 1), [String(b), String(a + b), String(b + 2)],
        b + ' слагаемых по ' + a + ' и ещё одно число ' + a + ', всего ' + (b + 1) + ' слагаемых по ' + a + ', то есть ' + a + ' × ' + (b + 1) + '!',
        { mode: 'fill', trap: 'Смысл умножения: прибавить ещё одно слагаемое — значит увеличить множитель на 1' });
    },
    function () { // T14 [陷阱] 比較 0 × 8 與 0 ＋ 8！
      var n = H.ri(5, 9);
      return H.mkQ(2, 'Сравните «0 × ' + n + ' » и «0 + ' + n + ' » — какой результат больше?',
        '0 + ' + n + ' больше', ['0 × ' + n + ' больше', 'Они равны', 'Оба равны 0'],
        '0 × ' + n + ' = 0, но 0 + ' + n + ' = ' + n + ', поэтому 0 + ' + n + ' больше!',
        { mode: 'mc', trap: 'При умножении на 0 получается 0, при сложении с 0 число не меняется' });
    },
    function () { // T15 [陷阱] 隱藏數量「主角和 N 位朋友」（漏加主角 1 人！）
      var name = H.pick(H.NAMES), friends = H.ri(3, 6), each = H.ri(4, 8);
      var people = friends + 1, tot = people * each;
      return H.mkQ(2, name + ' и ' + friends + ' друзей купили каждый по ' + each + ' рыбных шариков. Сколько всего рыбных шариков они купили?',
        tot + ' шт.', [(friends * each) + ' шт.', (each + friends) + ' шт.', (tot + each) + ' шт.'],
        'Всего человек = ' + name + ' (1 чел.) + ' + friends + ' друзей = ' + people + ' чел.! Всего купили ' + each + ' × ' + people + ' = ' + tot + ' шт.',
        { mode: 'fill', trap: 'Герой и N друзей (забыли посчитать самого героя)' });
    },
    function () { // T16 [陷阱] 「一對／一雙」＝ 2 隻（如 7 對波鞋共有幾隻）
      var pairs = H.ri(5, 9), tot = pairs * 2;
      return H.mkQ(2, 'В обувном шкафу стоит ' + pairs + ' пар(ы) кроссовок. Сколько всего【штук】кроссовок в шкафу?',
        tot + ' шт.', [pairs + ' шт.', (pairs + 2) + ' шт.', (pairs * 4) + ' шт.'],
        '1 пара = 2 шт., ' + pairs + ' пар(ы) = 2 × ' + pairs + ' = ' + tot + ' шт.!',
        { mode: 'fill', trap: 'Скрытое число (1 пара = 2 шт.)' });
    },
    function () { // T17 [陷阱] 乘加混合（買幾件再多 1 件／付 50 元找回）
      var p = H.ri(6, 9), q = H.ri(4, 6), paid = 60, change = paid - p * q;
      return H.mkQ(2, 'Каждая ручка стоит ' + p + ' руб., Дима купил ' + q + ' шт. и заплатил 60 руб. Сколько сдачи он должен получить?',
        change + ' руб.', [(p * q) + ' руб.', (paid - p) + ' руб.', (change + p) + ' руб.'],
        'Общая стоимость = ' + p + ' × ' + q + ' = ' + (p * q) + ' руб.; сдача = 60 - ' + (p * q) + ' = ' + change + ' руб. (не пишите в ответ общую стоимость!).',
        { mode: 'fill', trap: 'После умножения забыли вычесть из суммы оплаты, чтобы найти сдачу' });
    },
    function () { // T18 [陷阱] 隱藏數量「半打＝6」
      var p = H.ri(4, 9), tot = p * 6;
      return H.mkQ(2, 'Каждая ананасовая булочка стоит ' + p + ' руб., папа купил «полдюжины» ананасовых булочек. Сколько рублей нужно заплатить?',
        tot + ' руб.', [(p * 12) + ' руб.', (p * 5) + ' руб.', (p + 6) + ' руб.'],
        'Полдюжины = 6 шт., всего нужно заплатить ' + p + ' × 6 = ' + tot + ' руб.',
        { mode: 'fill', trap: 'Скрытое число (полдюжины = 6)' });
    },
    function () { // T19 [高階] 植樹間隔問題（排成一行 6 棵樹，只有 5 個間隔！）
      var trees = H.ri(5, 8), gap = H.ri(4, 7), dist = (trees - 1) * gap;
      return H.mkQ(3, '(Задача на смекалку) Вдоль прямой дороги у школы посадили ' + trees + ' дер., расстояние между соседними деревьями ' + gap + ' м. Какое расстояние от 1-го до последнего ( ' + trees + ' -го) дерева в метрах? (Внимательно считайте промежутки!)',
        dist + ' м', [(trees * gap) + ' м', ((trees + 1) * gap) + ' м', (trees + gap) + ' м'],
        trees + ' дер. — между ними только (' + trees + ' − 1) = ' + (trees - 1) + ' промежутка(ов)! Расстояние = ' + gap + ' × ' + (trees - 1) + ' = ' + dist + ' м (ни в коем случае не умножайте сразу на ' + trees + '!)。',
        { mode: 'word', trap: 'Число промежутков между деревьями = число деревьев минус 1' });
    },
    function () { // T20 [高階] 乘積相等的兩組不同口訣（如 2×6 ＝ 3×4 ＝ 12）
      var pack = H.pick([
        [12, '2 × 6 и 3 × 4', '2 × 5 и 3 × 4', '2 × 6 и 3 × 5', '2 × 7 и 3 × 4'],
        [18, '2 × 9 и 3 × 6', '2 × 8 и 3 × 6', '2 × 9 и 4 × 5', '3 × 5 и 2 × 9'],
        [24, '3 × 8 и 4 × 6', '3 × 7 и 4 × 6', '3 × 8 и 4 × 5', '4 × 7 и 3 × 8']
      ]);
      return H.mkQ(3, '(На смекалку) В какой паре примеров на умножение оба произведения равны « ' + pack[0] + '"?',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[1] + ' тоже имеет произведение, равное ' + pack[0] + '。',
        { mode: 'mc', trap: 'Разные примеры с одинаковым произведением' });
    }
  ];

  // =========================================================================
  // 05. MATH-P2-05-DIV1：基本除法（一）：整除與乘除互逆（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-05-DIV1'] = [
    function () { // T01 基本整除口算
      var d = H.ri(3, 9), q = H.ri(3, 9), n = d * q;
      return H.mkQ(1, 'Вычисли: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(n - d)],
        'Вспомним таблицу умножения: ' + d + ' × ' + q + ' = ' + n + ', значит частное равно ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 均分概念（把 N 個平均分給 k 人）
      var d = H.ri(3, 8), q = H.ri(4, 9), n = d * q;
      return H.mkQ(1, 'Разбей ' + n + ' конфет разделили поровну между ' + d + ' детьми. Сколько конфет получит каждый?',
        q + ' шт.', [(q + 1) + ' шт.', (n - d) + ' шт.', (q - 1) + ' шт.'],
        n + ' ÷ ' + d + ' = ' + q + ' шт.', { mode: 'fill' });
    },
    function () { // T03 包含概念（每 k 個裝一袋，可裝幾袋）
      var per = H.ri(4, 9), bags = H.ri(3, 8), tot = per * bags;
      return H.mkQ(1, 'Есть ' + tot + ' яблок раскладывают по ' + per + ' шт. в пакет. Сколько всего пакетов получится?',
        bags + ' пак.', [per + ' пак.', (bags + 1) + ' пак.', (tot - per) + ' пак.'],
        tot + ' ÷ ' + per + ' = ' + bags + ' пак.', { mode: 'fill' });
    },
    function () { // T04 乘除互逆寫出對應除法
      var a = H.ri(4, 9), b = H.ri(3, 8);
      while (a === b) b = (b % 8) + 2;
      var prod = a * b;
      return H.mkQ(1, 'По примеру на умножение « ' + a + ' × ' + b + ' = ' + prod + ' » какой пример на деление можно составить?',
        prod + ' ÷ ' + a + ' = ' + b,
        [a + ' ÷ ' + b + ' = ' + prod, prod + ' ÷ ' + a + ' = ' + a, b + ' ÷ ' + a + ' = ' + prod],
        'Произведение, делённое на один множитель, равно другому множителю: ' + prod + ' ÷ ' + a + ' = ' + b + '。', { mode: 'mc' });
    },
    function () { // T05 辨認被除數、除數與商
      var d = H.ri(4, 8), q = H.ri(3, 7), n = d * q;
      return H.mkQ(1, 'В примере на деление « ' + n + ' ÷ ' + d + ' = ' + q + ' » чему равны делитель и частное?',
        'Делитель — ' + d + ', частное — ' + q,
        ['Делитель — ' + n + ', частное — ' + d, 'Делитель — ' + q + ', частное — ' + d, 'Делитель — ' + d + ', частное — ' + n],
        n + ' — делимое, ' + d + ' — делитель, ' + q + ' — частное.', { mode: 'mc' });
    },
    function () { // T06 任何非零數除以自己等於 1
      var a = H.ri(4, 9);
      return H.mkQ(1, 'Вычисли: ' + a + ' ÷ ' + a + ' =',
        '1', ['0', String(a), String(a * a)],
        'Разбей ' + a + ' предметов разделили поровну между ' + a + ' людьми — каждый получил по 1 предмету!', { mode: 'fill' });
    },
    function () { // T07 任何數除以 1 等於自己
      var a = H.ri(5, 9);
      return H.mkQ(1, 'Вычисли: ' + a + ' ÷ 1 =',
        String(a), ['1', '0', String(a - 1)],
        'При делении любого числа на 1 получается то же число ' + a + '。', { mode: 'fill' });
    },
    function () { // T08 0 除以非零數等於 0
      var d = H.ri(3, 9);
      return H.mkQ(1, 'Вычисли: 0 ÷ ' + d + ' =',
        '0', [String(d), '1', String(d - 1)],
        'На пустой тарелке 0 конфет; если разделить между ' + d + ' детьми, каждый получит по 0 конфет.', { mode: 'fill' });
    },
    function () { // T09 求單價（總價 ÷ 件數）
      var q = H.ri(3, 8), p = H.ri(4, 9), tot = q * p;
      return H.mkQ(1, 'Купили ' + q + ' одинаковых ручек и заплатили ' + tot + ' руб. Сколько стоит одна ручка?',
        p + ' руб.', [(p + 1) + ' руб.', (tot - q) + ' руб.', (p - 1) + ' руб.'],
        tot + ' ÷ ' + q + ' = ' + p + ' руб.', { mode: 'fill' });
    },
    function () { // T10 連減幾次剛好減完變 0
      var d = H.ri(4, 9), q = H.ri(4, 8), n = d * q;
      return H.mkQ(1, 'Из ' + n + ' последовательно вычитают ' + d + '. Сколько раз нужно вычесть, чтобы получился 0?',
        q + ' раз', [d + ' раз', (q + 1) + ' раз', (n - d) + ' раз'],
        'Деление — это быстрый способ последовательного вычитания: ' + n + ' ÷ ' + d + ' = ' + q + ' раз.', { mode: 'fill' });
    },
    function () { // T11 求倍數（甲是乙的幾倍）
      var b = H.ri(3, 8), k = H.ri(3, 8), a = b * k;
      return H.mkQ(1, 'В корзине ' + a + ' апельсинов и ' + b + ' яблок. Во сколько раз апельсинов больше, чем яблок?',
        k + ' раз(а)', [(a - b) + ' раз(а)', (k + 1) + ' раз(а)', b + ' раз(а)'],
        a + ' ÷ ' + b + ' = ' + k + ' раз(а).', { mode: 'fill' });
    },
    function () { // T12 每星期 7 天求幾星期
      var w = H.ri(3, 9), days = w * 7;
      return H.mkQ(1, days + ' дней — это сколько недель?',
        w + ' нед.', [(w + 1) + ' нед.', (days - 7) + ' нед.', (w - 1) + ' нед.'],
        days + ' ÷ 7 = ' + w + ' нед.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 未知被除數（□ ÷ a ＝ b）
      var a = H.ri(4, 9), b = H.ri(4, 9), x = a * b;
      return H.mkQ(2, 'Заполни пропуск: □ ÷ ' + a + ' = ' + b + '. Какое число должно быть в □? (Осторожно: не используй деление!)',
        String(x), [String(a + b), String(Math.abs(a - b) || 2), String(x + a)],
        'Делимое = делитель × частное = ' + a + ' × ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Чтобы найти делимое, нужно умножать' });
    },
    function () { // T14 [陷阱] 未知除數（a ÷ □ ＝ b）
      var x = H.ri(3, 9), b = H.ri(4, 9), a = x * b;
      return H.mkQ(2, 'Заполни пропуск: ' + a + ' ÷ □ = ' + b + ', какое число нужно вписать в клеточку □?',
        String(x), [String(a - b), String(x + 1), String(b)],
        'Делитель = делимое ÷ частное = ' + a + ' ÷ ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Ошибка: вычитание или умножение вместо деления при поиске делителя' });
    },
    function () { // T15 [陷阱] 隱藏人數「主角和 N 位朋友平分」！（漏計主角 1 人！）
      var name = H.pick(H.NAMES), friends = H.ri(3, 6), people = friends + 1, each = H.ri(4, 9), tot = people * each;
      return H.mkQ(2, name + ' и ' + friends + ' друзей разделили поровну ' + tot + ' наклеек. Сколько наклеек получил каждый?',
        each + ' шт.', [Math.round(tot / friends) + ' шт.', (each + 1) + ' шт.', (tot - friends) + ' шт.'],
        'Всего ' + name + ' (1 чел.) + ' + friends + ' друзей = ' + people + ' чел.! Каждый получил ' + tot + ' ÷ ' + people + ' = ' + each + ' шт.).',
        { mode: 'fill', trap: 'Герой и N друзей делят поровну (делитель равен N + 1)' });
    },
    function () { // T16 [陷阱] 逆向倍數（甲是乙的 k 倍，知甲求乙）
      var k = H.ri(3, 8), b = H.ri(4, 9), a = k * b;
      return H.mkQ(2, 'Книг со сказками — ' + a + ' шт., и их в ' + k + ' раз(а) больше, чем комиксов. Сколько всего комиксов?',
        b + ' кн.', [(a - k) + ' кн.', (a + k) + ' кн.', (b + 1) + ' кн.'],
        'Сказок больше, комиксов меньше — чтобы найти количество комиксов, делим: ' + a + ' ÷ ' + k + ' = ' + b + ' шт. (слово «раз» не всегда означает умножение!).',
        { mode: 'fill', trap: 'Обратная задача на кратность: ошибочное умножение' });
    },
    function () { // T17 [陷阱] 0 不能作除數概念
      return H.mkQ(2, 'Какой из примеров «имеет смысл и равен 0»?',
        '0 ÷ 6', ['6 ÷ 0', '6 ÷ 6', '6 − 0'],
        '0 может быть делимым (0 ÷ 6 = 0), но 0 никогда не может быть делителем (6 ÷ 0 не имеет смысла)!',
        { mode: 'mc', trap: 'На 0 делить нельзя' });
    },
    function () { // T18 [陷阱] 繩子對摺兩次變成 4 等份！
      var len = H.pick([20, 24, 28, 32, 36]), ans = len / 4;
      return H.mkQ(2, 'Ленту длиной ' + len + ' см сложили пополам, затем ещё раз пополам (всего дважды) и разрезали. Какова длина каждого кусочка в см?',
        ans + ' см', [(len / 2) + ' см', (len - 2) + ' см', (ans + 2) + ' см'],
        'Сложив 1 раз, получаем 2 части; сложив 2 раза — 2 × 2 = 4 части! Длина каждой части: ' + len + ' ÷ 4 = ' + ans + ' см (не делить на 2!).',
        { mode: 'fill', trap: 'Два сгиба пополам дают 4 части, а не 2' });
    },
    function () { // T19 [高階] 先加總再平分（列式應用題）
      var d = H.ri(4, 7), each = H.ri(5, 9), tot = d * each;
      var a = H.ri(10, tot - 10), b = tot - a;
      return H.mkQ(3, '(Задача) У учителя красных яблок — ' + a + ' шт., а зелёных яблок — ' + b + ' шт. Все яблоки разложили поровну на ' + d + ' тарелок. Сколько яблок на каждой тарелке?',
        each + ' шт.', [tot + ' шт.', (each + 1) + ' шт.', (each - 1) + ' шт.'],
        'Всего = ' + a + ' + ' + b + ' = ' + tot + ' шт.; на каждой тарелке = ' + tot + ' ÷ ' + d + ' = ' + each + ' шт.',
        { mode: 'word', trap: 'Задача в 2 действия: сначала сложить, потом разделить поровну' });
    },
    function () { // T20 [高階] 剪繩子刀數 vs 段數（剪 3 刀變 4 段！）
      var cuts = 3, segs = cuts + 1, each = H.ri(4, 9), tot = segs * each;
      return H.mkQ(3, '(На смекалку) Деревянную рейку длиной ' + tot + ' см ровно «распилили ' + cuts + ' раз(а)». Какова длина каждого кусочка в см? (Внимание: если сделать ' + cuts + ' распила(ов), сколько получится частей?)',
        each + ' см', [Math.round(tot / cuts) + ' см', (each + 1) + ' см', (tot - cuts) + ' см'],
        'Если сделать ' + cuts + ' распила(ов), получится ' + cuts + ' + 1 = ' + segs + ' частей! Длина каждой части: ' + tot + ' ÷ ' + segs + ' = ' + each + ' см (нельзя делить прямо на ' + cuts + '!)。',
        { mode: 'word', trap: 'Число частей = число распилов + 1' });
    }
  ];

  // =========================================================================
  // 06. MATH-P2-06-DIV2：有餘數的除法（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-06-DIV2'] = [
    function () { // T01 基本有餘數除法
      var d = H.ri(4, 9), q = H.ri(3, 8), r = H.ri(1, d - 1), n = d * q + r;
      return H.mkQ(1, 'Вычисли: ' + n + ' ÷ ' + d + ' = (запиши частное и остаток)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), (q + 1) + ' … ' + r, q + ' … ' + (r === 1 ? 2 : r - 1)],
        d + ' × ' + q + ' = ' + (d * q) + ', остаток ' + n + ' − ' + (d * q) + ' = ' + r + '(' + r + ' ＜ ' + d + ')。', { mode: 'fill' });
    },
    function () { // T02 餘數必小於除數（求最大餘數）
      var d = H.ri(4, 9);
      return H.mkQ(1, 'В делении с остатком «□ ÷ ' + d + ' = 6 … ★» каким наибольшим может быть остаток ★?',
        String(d - 1), [String(d), String(d + 1), '1'],
        'Остаток должен быть меньше делителя, поэтому наибольший остаток = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T03 辨別哪道有餘數除法算錯了（餘數大於或等於除數！）
      var d = 6;
      return H.mkQ(1, 'Какой из примеров деления с остатком [НЕВЕРНЫЙ]?',
        '31 ÷ 6 = 4 … 7', ['31 ÷ 6 = 5 … 1', '29 ÷ 6 = 4 … 5', '25 ÷ 6 = 4 … 1'],
        'В 31 ÷ 6 = 4 … 7 остаток 7 больше делителя 6 — значит, частное слишком мало (должно быть 5 и ост. 1)!', { mode: 'mc' });
    },
    function () { // T04 均分問餘下幾個
      var d = H.ri(4, 8), q = H.ri(4, 8), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Разбей ' + n + ' шариков разделили поровну между ' + d + ' детьми. После того как каждый получил по ' + q + ' шт., сколько шариков осталось?',
        r + ' шт.', [q + ' шт.', (d - r) + ' шт.', (r + 1) + ' шт.'],
        n + ' ÷ ' + d + ' = ' + q + ' … ' + r + ', осталось ' + r + ' шт.', { mode: 'fill' });
    },
    function () { // T05 裝袋問可裝滿幾袋、餘幾個
      var per = H.ri(5, 9), q = H.ri(4, 8), r = H.ri(1, per - 1), n = per * q + r;
      return H.mkQ(1, 'Есть ' + n + ' апельсинов разложили по ' + per + ' шт. в пакет. Сколько полных пакетов получится и сколько апельсинов останется?',
        q + ' пак., ост. ' + r + ' шт.', [r + ' пак., ост. ' + q + ' шт.', (q + 1) + ' пак., ост. 0 шт.', (q - 1) + ' пак., ост. ' + (r + per) + ' шт.'],
        n + ' ÷ ' + per + ' = ' + q + ' (пак.) … ' + r + ' (шт.).', { mode: 'mc' });
    },
    function () { // T06 驗算求被除數（除數 × 商 ＋ 餘數）
      var d = H.ri(4, 9), q = H.ri(4, 8), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Число разделили на ' + d + ', частное — ' + q + ', остаток ' + r + '. Что это за число?',
        String(n), [String(d * q), String(d * q - r), String(d * (q + 1))],
        'Делимое = ' + d + ' × ' + q + ' + ' + r + ' = ' + (d * q) + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T07 一星期 7 天換算幾星期餘幾天
      var w = H.ri(3, 6), r = H.ri(2, 6), days = w * 7 + r;
      return H.mkQ(1, days + ' дней — это сколько недель и сколько дней?',
        w + ' нед. и ' + r + ' дн.', [(w + 1) + ' нед. и ' + r + ' дн.', r + ' нед. и ' + w + ' дн.', w + ' нед. и ' + (7 - r) + ' дн.'],
        days + ' ÷ 7 = ' + w + ' … ' + r + '。', { mode: 'mc' });
    },
    function () { // T08 判斷哪個數除以某數沒有餘數
      var d = H.pick([6, 7, 8, 9]), good = d * H.ri(4, 8);
      return H.mkQ(1, 'Какое из следующих чисел делится на ' + d + ' «без остатка»?',
        String(good), [String(good + 1), String(good + 3), String(good - 2)],
        good + ' ÷ ' + d + ' = ' + (good / d) + ' — делится нацело без остатка.', { mode: 'mc' });
    },
    function () { // T09 除數的最小值（已知餘數是 r，除數最少是 r ＋ 1）
      var r = H.ri(4, 7);
      return H.mkQ(1, 'В примере «□ ÷ ▲ = 5 … ' + r + ' » каким [наименьшим] может быть делитель ▲?',
        String(r + 1), [String(r), String(r - 1), '1'],
        'Делитель должен быть больше остатка ' + r + ', поэтому наименьший делитель — ' + r + ' + 1 = ' + (r + 1) + '!', { mode: 'fill' });
    },
    function () { // T10 雙數與單數除以 2 的餘數
      var odd = H.ri(11, 39) * 2 + 1;
      return H.mkQ(1, 'Если разделить любое «нечётное число» (например, ' + odd + ') на 2, каким обязательно будет остаток?',
        '1', ['0', '2', '3'],
        'Чётное число при делении на 2 даёт остаток 0, нечётное — всегда 1.', { mode: 'mc' });
    },
    function () { // T11 括號最大填幾（□ × d ＜ n）
      var d = H.ri(5, 9), q = H.ri(4, 8), n = d * q + H.ri(1, d - 1);
      return H.mkQ(1, 'Какое наибольшее целое число можно вписать в □, чтобы выполнялось «□ × ' + d + ' ＜ ' + n + ' »?',
        String(q), [String(q + 1), String(q - 1), String(d)],
        q + ' × ' + d + ' = ' + (d * q) + ' ＜ ' + n + ', а ' + (q + 1) + ' × ' + d + ' = ' + (d * (q + 1)) + ' ＞ ' + n + ', поэтому наибольшее число — ' + q + '。', { mode: 'fill' });
    },
    function () { // T12 買貼紙最多買幾張、餘幾元
      var p = H.ri(6, 9), q = H.ri(4, 7), r = H.ri(2, p - 1), money = p * q + r;
      return H.mkQ(1, 'Одна наклейка стоит ' + p + ' руб., у Маши есть ' + money + ' руб. Сколько максимум наклеек она может купить и сколько руб. останется?',
        q + ' шт., ост. ' + r + ' руб.', [(q + 1) + ' шт., ост. 0 руб.', r + ' шт., ост. ' + q + ' руб.', q + ' шт., ост. ' + (p - r) + ' руб.'],
        money + ' ÷ ' + p + ' = ' + q + ' (шт.) … ' + r + ' (руб.).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 進一法（「最少需要」多少架車／張枱！）
      var cap = H.ri(4, 7), full = H.ri(4, 8), r = H.ri(1, cap - 1), people = cap * full + r;
      return H.mkQ(2, 'Есть ' + people + ' детей едут в парк на такси, в каждое такси помещается не более ' + cap + ' чел. Какое наименьшее число такси понадобится?',
        (full + 1) + ' такси', [full + ' такси', (full + 2) + ' такси', r + ' такси'],
        people + ' ÷ ' + cap + ' = ' + full + ' (такси) … ' + r + ' (чел.); оставшимся ' + r + ' чел. нужно ещё 1 такси (округление вверх), минимум нужно ' + (full + 1) + ' такси!',
        { mode: 'fill', trap: 'Округление остатка вверх (минимум необходимо)' });
    },
    function () { // T14 [陷阱] 去尾法（「最多可買／可紮」）
      var need = H.ri(5, 8), q = H.ri(4, 8), r = H.ri(2, need - 1), tot = need * q + r;
      return H.mkQ(2, 'Из каждых ' + need + ' цветков собирают букет; в цветочном магазине есть ' + tot + ' цветков. Сколько максимум полных букетов можно собрать?',
        q + ' бук.', [(q + 1) + ' бук.', r + ' бук.', (q - 1) + ' бук.'],
        tot + ' ÷ ' + need + ' = ' + q + ' (бук.) … ' + r + ' (цв.); оставшихся ' + r + ' цв. не хватит на 1 букет (округление вниз), максимум ' + q + ' бук.!',
        { mode: 'fill', trap: 'Отбрасывание остатка (максимум возможно)' });
    },
    function () { // T15 [陷阱] 最少加多少個才剛好分完沒有餘數（除數 － 餘數！）
      var d = H.ri(5, 8), q = H.ri(4, 7), r = H.ri(1, d - 2), tot = d * q + r, add = d - r;
      return H.mkQ(2, 'У учителя есть ' + tot + ' конфет, он хочет разделить их поровну между ' + d + ' ученикам без остатка. Сколько минимум конфет нужно «докупить» учителю?',
        add + ' шт.', [r + ' шт.', d + ' шт.', (add + d) + ' шт.'],
        tot + ' ÷ ' + d + ' = ' + q + ' … ' + r + '; в остатке уже ' + r + ' шт., если докупить ещё ' + d + ' − ' + r + ' = ' + add + ' шт., как раз хватит ещё на один круг!',
        { mode: 'fill', trap: 'Дополнение остатка (делитель минус остаток)' });
    },
    function () { // T16 [陷阱] 最少拿走多少個才剛好分完（等於餘數 r！）
      var d = H.ri(5, 9), q = H.ri(4, 8), r = H.ri(2, d - 1), tot = d * q + r;
      return H.mkQ(2, 'В коробке было ' + tot + ' шт. печенья, по ' + d + ' шт. в одной пачке. Сколько минимум штук нужно «убрать», чтобы оставшееся разложилось ровно по целым пачкам?',
        r + ' шт.', [(d - r) + ' шт.', q + ' шт.', d + ' шт.'],
        tot + ' ÷ ' + d + ' = ' + q + ' … ' + r + '; уберём лишний остаток ' + r + ' шт. — и всё разделится нацело!',
        { mode: 'fill', trap: 'Различие между «убрать» (остаток) и «добавить» (делитель минус остаток)' });
    },
    function () { // T17 [陷阱] 同時求「最大被除數」（餘數取 d－1！）
      var d = H.ri(5, 8), q = H.ri(4, 7), maxR = d - 1, maxN = d * q + maxR;
      return H.mkQ(2, 'В выражении «□ ÷ ' + d + ' = ' + q + ' … ★» каким НАИБОЛЬШИМ может быть делимое □?',
        String(maxN), [String(d * q), String(d * q + 1), String(d * q + d)],
        'Чтобы делимое было наибольшим, остаток должен принимать наибольшее значение (' + d + ' − 1) = ' + maxR + ': □ = ' + d + ' × ' + q + ' + ' + maxR + ' = ' + maxN + '!',
        { mode: 'fill', trap: 'Для наибольшего делимого нужен наибольший остаток d − 1' });
    },
    function () { // T18 [陷阱] 週期規律彩旗（紅、黃、藍、綠 4 色循環，第 N 面是甚麼色！）
      var colors = ['Красный', 'Жёлтый', 'Синий', 'Зелёный'];
      var n = H.pick([17, 18, 19, 22, 23, 25, 26]);
      var r = n % 4;
      var ans = colors[r === 0 ? 3 : r - 1];
      return H.mkQ(2, 'Флажки в актовом зале развешаны с повторением 4 цветов: «красный, жёлтый, синий, зелёный, красный, жёлтый, синий, зелёный…». Какого цвета ' + n + ' -й по счёту флажок?',
        ans, colors.filter(function (c) { return c !== ans; }),
        'По 4 флажка в группе: ' + n + ' ÷ 4 = ' + Math.floor(n / 4) + ' групп(ы), остаток ' + r + ' флажок(а), остаток ' + r + ' соответствует в каждой группе цвету № ' + (r || 4) + ' — ' + ans + '!',
        { mode: 'mc', trap: 'Задачи на повторение (циклы): определение позиции по остатку' });
    },
    function () { // T19 [高階] 週期剛好整除（餘數為 0 代表該組最後一個！）
      var colors = ['Красная бусина', 'Жёлтая бусина', 'Синяя бусина', 'Белая бусина', 'Зелёная бусина'];
      var n = H.pick([20, 25, 30, 35]);
      return H.mkQ(3, '(Задача на смекалку) Браслет нанизан из повторяющихся групп по 5 бусин: «красная, жёлтая, синяя, белая, зелёная». Какого цвета ' + n + ' -я бусина? (Внимание: деление без остатка!)',
        'Зелёная бусина', ['Красная бусина', 'Жёлтая бусина', 'Белая бусина'],
        n + ' ÷ 5 = ' + (n / 5) + ' групп(ы) ровно без остатка — это значит, что данная бусина является в ' + (n / 5) + ' -й группе ПОСЛЕДНЕЙ — зелёная бусина (не ошибитесь и не выберите 1-ю красную бусину!).',
        { mode: 'mc', trap: 'Деление нацело в цикле (остаток 0) соответствует последнему элементу группы' });
    },
    function () { // T20 [高階] 兩步除法進一法（先算總人數再租船，列式應用題）
      var boys = H.ri(14, 19), girls = H.ri(13, 18), tot = boys + girls, cap = 6;
      if (tot % cap === 0) girls += 1;
      tot = boys + girls;
      var boats = Math.ceil(tot / cap);
      return H.mkQ(3, '(Текстовая задача с решением) В 2А классе ' + boys + ' мальчиков и ' + girls + ' девочек пошли кататься на лодках. Каждая лодка вмещает не более ' + cap + ' чел. Сколько минимум лодок нужно арендовать всему классу?',
        boats + ' лод.', [Math.floor(tot / cap) + ' лод.', (boats + 1) + ' лод.', (tot % cap) + ' лод.'],
        'Всего человек = ' + boys + ' + ' + girls + ' = ' + tot + ' чел.; ' + tot + ' ÷ ' + cap + ' = ' + Math.floor(tot / cap) + ' (лод.) … ' + (tot % cap) + ' (чел.); с округлением вверх нужно минимум ' + boats + ' лод.',
        { mode: 'word', trap: 'Сначала сложить количество учеников, затем округлить вверх при аренде лодок' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ru'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 07. MATH-P2-07-NUM4D：四位數的認識（20 種題型，附 4 柱算柱 SVG！）
  // =========================================================================
  B.P2['MATH-P2-07-NUM4D'] = [
    function () { // T01 看四柱算柱寫四位數（附 SVG）
      var d = [H.ri(1, 6), H.ri(0, 5), H.ri(1, 6), H.ri(0, 6)];
      var num = d[0] * 1000 + d[1] * 100 + d[2] * 10 + d[3];
      return H.mkQ(1, 'Посмотри на косточки на счётах на рисунке и запиши четырёхзначное число, которое они обозначают:',
        String(num), [String(num + 100), String(num - 10), String(d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0])],
        'тысячи: ' + d[0] + ', сотни: ' + d[1] + ', десятки: ' + d[2] + ', единицы: ' + d[3] + ', записывается как ' + num + '。',
        { mode: 'fill', svg: H.SVG2.abacus(d, ['Тысячи', 'сотни', 'Дес.', 'Ед.']) });
    },
    function () { // T02 中間有一個零的讀法
      var pack = H.pick([
        ['3 045', 'три тысячи сорок пять', 'три тысячи четыре пять', 'три тысячи ноль четыре пять', 'триста сорок пять'],
        ['5 208', 'пять тысяч двести восемь', 'пять тысяч двести ноль восемь', 'пять тысяч ноль двести восемь', 'пять тысяч двести восемьдесят'],
        ['7 060', 'семь тысяч шестьдесят', 'семь тысяч ноль шестьдесят', 'семь тысяч шесть', 'семь тысяч шестьсот']
      ]);
      return H.mkQ(1, 'Четырёхзначное число « ' + pack[0] + ' » словами:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Ноль в середине нужно читать как «ноль», а ноль в конце не читается; читается как « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中間連續兩個零（只讀一個「零」！）
      var pack = H.pick([
        ['4 006', 'четыре тысячи шесть', 'четыре тысячи ноль ноль шесть', 'четыре тысячи шестьдесят', 'четыре тысячи шестьсот'],
        ['6 009', 'шесть тысяч девять', 'шесть тысяч ноль ноль девять', 'шесть тысяч девяносто', 'шестьсот девять'],
        ['8 003', 'восемь тысяч три', 'восемь тысяч ноль ноль три', 'восемь тысяч тридцать', 'восемь тысяч триста']
      ]);
      return H.mkQ(1, 'Четырёхзначное число « ' + pack[0] + ' » словами:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Два нуля подряд в середине читаются как один «ноль»; читается как « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T04 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['две тысячи пятьдесят', '2 050', '2 500', '2 005', '250'],
        ['пять тысяч триста четыре', '5 304', '5 340', '5 034', '534'],
        ['девять тысяч восемь', '9 008', '9 080', '9 800', '908']
      ]);
      return H.mkQ(1, 'Запиши число « ' + pack[0] + ' » цифрами:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Выровняем разряды тысяч, сотен, десятков и единиц, дописав 0 на пустые места: получаем ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T05 指出千位數字
      var a = H.ri(2, 9), b = (a % 9) + 1;
      var num = a * 1000 + b * 100 + 35;
      return H.mkQ(1, 'Среди четырёх чисел « ' + num + ' » цифра « ' + a + ' » находится в каком разряде?',
        'Разряд тысяч', ['Разряд сотен', 'Разряд десятков', 'разряд десятков тысяч'],
        '4-й разряд справа — это тысячи, цифра ' + a + ' обозначает ' + (a * 1000) + '。', { mode: 'fill' });
    },
    function () { // T06 指出百位數字的數值
      var a = H.ri(2, 8), b = (a % 8) + 1;
      var num = a * 1000 + b * 100 + 42;
      return H.mkQ(1, 'Среди четырёх чисел « ' + num + ' » цифра « ' + b + ' » какое значение обозначает?',
        String(b * 100), [String(b), String(b * 10), String(b * 1000)],
        b + ' стоит в разряде сотен и обозначает ' + (b * 100) + '。', { mode: 'fill' });
    },
    function () { // T07 展開式合成四位數
      var th = H.ri(2, 8), t = H.ri(2, 9), u = H.ri(1, 9), ans = th * 1000 + t * 10 + u;
      return H.mkQ(1, 'Вычисли: ' + (th * 1000) + ' + ' + (t * 10) + ' + ' + u + ' =',
        String(ans), [String(th * 1000 + t * 100 + u), String(th * 100 + t * 10 + u), String(ans + 100)],
        'В разряде сотен нет числа, нужно поставить 0; вместе получаем ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 四位數大小比較
      var th = H.ri(3, 8), a = th * 1000 + 890, b = th * 1000 + 901;
      return H.mkQ(1, 'Сравни « ' + a + ' » и « ' + b + ' », какое из чисел больше?',
        String(b), [String(a), 'Они равны', 'Невозможно сравнить'],
        'Разряд тысяч одинаковый, а в разряде сотен 9 > 8, поэтому ' + b + ' больше.', { mode: 'mc' });
    },
    function () { // T09 每 500 一數
      var start = H.pick([1500, 2000, 3500, 4000]);
      return H.mkQ(1, 'Продолжи счёт по правилу: ' + start + ', ' + (start + 500) + ', ' + (start + 1000) + ', □. Какое число должно быть вместо □?',
        String(start + 1500), [String(start + 1050), String(start + 2000), String(start + 1100)],
        'Каждый раз прибавляй 500: ' + (start + 1000) + ' + 500 = ' + (start + 1500) + '。', { mode: 'fill' });
    },
    function () { // T10 1000 等於多少個 100／200／500
      var unit = H.pick([100, 200, 250, 500]), cnt = 1000 / unit;
      return H.mkQ(1, 'Сколько « ' + unit + ' » в сумме дают ровно 1 000?',
        cnt + ' шт.', [(cnt * 2) + ' шт.', (cnt + 1) + ' шт.', (cnt === 10 ? 100 : 10) + ' шт.'],
        unit + ' × ' + cnt + ' = 1 000。', { mode: 'fill' });
    },
    function () { // T11 最大四位數與最小四位數
      return H.mkQ(1, 'На сколько «наименьшее четырёхзначное число» больше «наибольшего трёхзначного числа»?',
        '1', ['10', '100', '1 000'],
        '1 000 − 999 = 1。', { mode: 'fill' });
    },
    function () { // T12 由幾個一千和幾個十組成
      var th = H.ri(3, 8), t = H.ri(2, 9), ans = th * 1000 + t * 10;
      return H.mkQ(1, 'имеет следующее количество прямых сторон: ' + th + ' тыс. и ' + t + ' дес. — какое число они образуют?',
        String(ans), [String(th * 1000 + t * 100), String(th * 1000 + t), String(th * 100 + t * 10)],
        (th * 1000) + ' + ' + (t * 10) + ' = ' + ans + ' (в разрядах сотен и единиц ставим 0).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 哪個四位數「一個零都不用讀」？
      return H.mkQ(2, 'Какое из следующих четырёхзначных чисел при записи китайскими словами НЕ требует произнесения ни одного «ноль»?',
        '3 400', ['3 040', '3 404', '3 004'],
        'В числе 3 400 оба нуля стоят в конце и не читаются (читается «три тысячи четыреста»); в остальных трёх числах ноль есть в середине, поэтому «ноль» читать обязательно!',
        { mode: 'mc', trap: 'Нули в конце не читаются, ноль в середине читается' });
    },
    function () { // T14 [陷阱] 數字卡含 0 組最小四位數（0 不可放千位！）
      return H.mkQ(2, 'Используя карточки с цифрами «0, 3, 6, 8» по одному разу, составь НАИМЕНЬШЕЕ четырёхзначное число. Какой ответ?',
        '3 068', ['0 368', '3 608', '3 680'],
        'На место тысяч нельзя ставить 0, поэтому сначала ставим наименьшую ненулевую цифру 3, затем в сотни ставим 0, а остальные по возрастанию — получаем 3 068!',
        { mode: 'fill', trap: 'При составлении наименьшего четырёхзначного числа в разряде тысяч не может быть 0' });
    },
    function () { // T15 [陷阱] 數字卡組最大四位雙數
      return H.mkQ(2, 'Используя карточки с цифрами «1, 4, 7, 9» по одному разу, составь НАИБОЛЬШЕЕ чётное четырёхзначное число. Какой ответ?',
        '9 714', ['9 741', '9 471', '7 914'],
        'У чётного числа в единицах должна стоять чётная цифра 4, а остальные 9, 7, 1 ставим в старшие разряды по убыванию — получаем 9 714 (9 741 — нечётное!).',
        { mode: 'fill', trap: 'Для наибольшего чётного числа нужно закрепить чётную цифру в разряде единиц' });
    },
    function () { // T16 [陷阱] 跨千位倒數（如 5002 倒數 4 個數 ＝ 4998！）
      var th = H.ri(3, 8), start = th * 1000 + 2, ans = start - 4;
      return H.mkQ(2, 'Начиная с « ' + start + ' », если отсчитывать назад 4 раза, каждый раз вычитая 1, какое число получится?',
        String(ans), [String((th - 1) * 1000 + 989), String(th * 1000 - 2 + 100), String(start + 4)],
        start + ' → ' + (start - 1) + ' → ' + (th * 1000) + ' → ' + (th * 1000 - 1) + ' → ' + ans + '。',
        { mode: 'fill', trap: 'Обратный счёт через тысячу с последовательным заёмом' });
    },
    function () { // T17 [陷阱] 四位數排序（由小至大，全對才給分）
      return H.mkQ(2, 'Расположи числа «4 080, 4 008, 4 800, 4 088» от МЕНЬШЕГО к БОЛЬШЕМУ (балл даётся только за полностью верный порядок):',
        '4 008 ＜ 4 080 ＜ 4 088 ＜ 4 800',
        ['4 080 ＜ 4 008 ＜ 4 088 ＜ 4 800', '4 008 ＜ 4 088 ＜ 4 080 ＜ 4 800', '4 800 ＞ 4 088 ＞ 4 080 ＞ 4 008'],
        'Сначала сравним сотни, затем десятки и единицы: 4 008 < 4 080 < 4 088 < 4 800.',
        { mode: 'mc', trap: 'Сравнение и сортировка четырёхзначных чисел с нулями' });
    },
    function () { // T18 [陷阱] 某數裏面共有多少個「100」（如 3 400 有 34 個 100！）
      var h = H.ri(23, 68), num = h * 100;
      return H.mkQ(2, 'Посчитай все клетки от « ' + num + ' » сколько ВСЕГО содержится сотен («100»)?',
        h + ' шт.', [(h % 10) + ' шт.', Math.floor(h / 10) + ' шт.', (h * 10) + ' шт.'],
        'В каждой 1 000 содержится 10 сотен, поэтому ' + num + ' всего содержит ' + h + ' раз по 100 (не смотри только на цифру в разряде сотен!).',
        { mode: 'fill', trap: 'Смотреть только на цифру сотен, забывая о сотнях в разряде тысяч' });
    },
    function () { // T19 [高階] 算柱放 5 粒珠表示最大與最小四位數之差
      return H.mkQ(3, '(Задача на смекалку) На счётах с четырьмя стержнями (тысячи, сотни, десятки, единицы) размести ВСЕ 5 косточек. Какие «наибольшее четырёхзначное число» и «наименьшее четырёхзначное число» можно получить?',
        'Наибольшее 5 000, наименьшее 1 004', ['Наибольшее 5 000, наименьшее 1 040', 'Наибольшее 5 555, наименьшее 1 004', 'Наибольшее 4 100, наименьшее 1 004'],
        'Если все 5 косточек поставить на тысячи, получим наибольшее 5 000; если на тысячах оставить 1 косточку, а остальные 4 поставить на единицы — получим наименьшее 1 004!',
        { mode: 'mc', trap: 'Составление наибольшего и наименьшего четырёхзначного числа на счётах с заданным числом косточек' });
    },
    function () { // T20 [高階] 四張數字卡組最接近 6000 的數
      return H.mkQ(3, '(Задача на смекалку) Используя карточки с цифрами «1, 5, 8, 9» по одному разу, составь четырёхзначное число, БЛИЖЕ ВСЕГО к 6 000. Какой ответ?',
        '5 981', ['5 891', '8 159', '5 918'],
        '5 981 отличается от 6 000 всего на 19 — это самое близкое к 6 000 число из всех возможных перестановок!',
        { mode: 'mc', trap: 'Чтобы быть ближе всего к 6000, нужно максимально увеличить число вида 59XX' });
    }
  ];

  // =========================================================================
  // 08. MATH-P2-08-METER：米（m）與厘米（cm）換算（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-08-METER'] = [
    function () { // T01 米化厘米（1 m ＝ 100 cm）
      var m = H.ri(2, 9);
      return H.mkQ(1, m + ' м (m) — сколько это сантиметров (cm)?',
        (m * 100) + ' cm', [(m * 10) + ' cm', (m * 1000) + ' cm', m + ' cm'],
        '1 м = 100 см, поэтому ' + m + ' м = ' + (m * 100) + ' cm。', { mode: 'fill' });
    },
    function () { // T02 厘米化米（整百）
      var m = H.ri(3, 9);
      return H.mkQ(1, (m * 100) + ' см — сколько это метров?',
        m + ' м', [(m * 10) + ' м', (m * 100) + ' м', (m + 1) + ' м'],
        'Каждые 100 см равны 1 м, поэтому ' + (m * 100) + ' см = ' + m + ' м.', { mode: 'fill' });
    },
    function () { // T03 複名數化厘米（X m Y cm）
      var m = H.ri(1, 5), cm = H.ri(15, 85), tot = m * 100 + cm;
      return H.mkQ(1, '"' + m + ' м ' + cm + ' см» — сколько это сантиметров?',
        tot + ' см', [(m * 10 + cm) + ' см', (m + cm) + ' см', (tot + 10) + ' см'],
        m + ' м = ' + (m * 100) + ' см, плюс ' + cm + ' см = ' + tot + ' см.', { mode: 'fill' });
    },
    function () { // T04 厘米化複名數（m 和 cm）
      var m = H.ri(2, 6), cm = H.ri(12, 88), tot = m * 100 + cm;
      return H.mkQ(1, tot + ' см — сколько это метров и сантиметров?',
        m + ' м ' + cm + ' см', [cm + ' м ' + m + ' см', (m * 10) + ' м ' + cm + ' см', (m + 1) + ' м ' + cm + ' см'],
        tot + ' cm = ' + (m * 100) + ' cm + ' + cm + ' cm = ' + m + ' м ' + cm + ' см.', { mode: 'mc' });
    },
    function () { // T05 選擇合適長度單位（米或厘米）
      var pack = H.pick([
        ['Длина карандаша (около 16 ед.)', 'сантиметр (cm)', 'метр (m)', 'грамм (g)', 'литр (L)'],
        ['Длина классной доски (около 4 ед.)', 'метр (m)', 'сантиметр (cm)', 'килограмм (kg)', 'миллилитр (mL)'],
        ['Высота двухэтажного автобуса (около 4 ед.)', 'метр (m)', 'сантиметр (cm)', 'грамм (g)', 'минута'],
        ['Ширина книги со сказками (около 18 ед.)', 'сантиметр (cm)', 'метр (m)', 'килограмм (kg)', 'ч']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' », какая единица длины лучше всего подходит для записи в скобках?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Для коротких предметов используют сантиметры (cm); для классной доски, автобуса, флагштока, бассейна — метры (m).', { mode: 'mc' });
    },
    function () { // T06 半米等於多少厘米
      return H.mkQ(1, 'Сколько сантиметров в «полметре»?',
        '50 см', ['5 см', '500 см', '10 см'],
        '1 м = 100 см, полметра = 100 ÷ 2 = 50 см.', { mode: 'fill' });
    },
    function () { // T07 兩段繩子相加（厘米進位成米）
      var a = H.pick([60, 70, 80]), b = H.pick([50, 60, 70]), tot = a + b;
      return H.mkQ(1, 'Длина красной верёвки ' + a + ' cm, а длина синей верёвки — ' + b + ' cm. Какова общая длина двух верёвок в метрах и сантиметрах?',
        '1 м ' + (tot - 100) + ' см', ['1 м ' + tot + ' см', '2 м ' + (tot - 100) + ' см', (tot - 100) + ' см'],
        a + ' + ' + b + ' = ' + tot + ' cm = 1 м ' + (tot - 100) + ' см.', { mode: 'mc' });
    },
    function () { // T08 1 米減去若干厘米
      var cut = H.ri(25, 78), rem = 100 - cut;
      return H.mkQ(1, 'От ленты длиной 1 м отрезали ' + cut + ' см. Сколько сантиметров осталось?',
        rem + ' см', [(cut - 1) + ' см', (rem + 10) + ' см', (100 + cut) + ' см'],
        '1 м = 100 см; 100 - ' + cut + ' = ' + rem + ' см.', { mode: 'fill' });
    },
    function () { // T09 身高比較（1 米 35 厘米 vs 128 厘米）
      var h1 = 135, h2 = 128, diff = h1 - h2;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' имеет рост 1 м 35 см, а ' + p[1] + ' имеет рост 128 см. Кто выше и на сколько сантиметров?',
        p[0] + ' выше на ' + diff + ' см', [p[1] + ' выше на ' + diff + ' см', p[0] + ' выше на 17 см', 'Оба одинакового роста'],
        '1 м 35 см = 135 см > 128 см, выше на 135 - 128 = ' + diff + ' см.', { mode: 'mc' });
    },
    function () { // T10 量度工具配對（米尺／滾輪／軟尺）
      return H.mkQ(1, 'Какой измерительный инструмент удобнее всего выбрать для измерения длины беговой дорожки на школьном стадионе?',
        'Мерное колесо (или рулетка)', ['Короткая линейка 15 см', 'Треугольник (угольник)', 'Весы'],
        'Для больших расстояний удобно использовать мерное колесо или длинную рулетку.', { mode: 'mc' });
    },
    function () { // T11 連續相加達 2 米
      var a = H.pick([60, 75, 85]), b = H.pick([55, 65, 75]), need = 200 - a - b;
      return H.mkQ(1, 'Длина первой верёвки ' + a + ' cm, длина второй — ' + b + ' cm. Какой длины (в cm) должна быть третья верёвка, чтобы вместе они составляли ровно 2 м?',
        need + ' cm', [(100 - a > 0 ? 100 - a : need + 20) + ' cm', (a + b) + ' cm', (need + 100) + ' cm'],
        '2 м = 200 cm; 200 - ' + a + ' − ' + b + ' = ' + need + ' cm。', { mode: 'fill' });
    },
    function () { // T12 每步長 50 cm 走幾步是 3 米
      var m = H.pick([2, 3, 4]), steps = (m * 100) / 50;
      return H.mkQ(1, 'Длина одного шага Саши — 50 см. Сколько шагов ему нужно сделать, чтобы пройти ровно ' + m + ' м?',
        steps + ' шагов', [m + ' шагов', (steps * 2) + ' шагов', (steps + 1) + ' шагов'],
        m + ' м = ' + (m * 100) + ' см; ' + (m * 100) + ' ÷ 50 = ' + steps + ' шагов.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 中間補零陷阱（2 米 5 厘米 ＝ 205 厘米，不是 25 厘米或 250 厘米！）
      var m = H.ri(2, 6), cm = H.ri(3, 9), tot = m * 100 + cm;
      return H.mkQ(2, '"' + m + ' м ' + cm + ' см» равно скольким сантиметрам? (Осторожно: не забудьте 0 в разряде десятков!)',
        tot + ' см', [(m * 10 + cm) + ' см', (m * 100 + cm * 10) + ' см', (m + cm) + ' см'],
        m + ' м = ' + (m * 100) + ' см, плюс ' + cm + ' см = ' + tot + ' см (а не ' + (m * 10 + cm) + ' или ' + (m * 100 + cm * 10) + ' см!).',
        { mode: 'fill', trap: 'При переводе метров в сантиметры пропущен 0 в разряде десятков' });
    },
    function () { // T14 [陷阱] 比較「3 米 8 厘米」與「380 厘米」！
      var m = H.ri(2, 5), cm = H.ri(4, 9);
      var v1 = m * 100 + cm, v2 = m * 100 + cm * 10;
      return H.mkQ(2, 'Сравни « ' + m + ' м ' + cm + ' см» и « ' + v2 + ' см» — что длиннее?',
        v2 + ' см длиннее', ['Оба одинаковой длины', m + ' м ' + cm + ' см длиннее', 'Невозможно сравнить'],
        m + ' м ' + cm + ' см = ' + v1 + ' см < ' + v2 + ' см!',
        { mode: 'mc', trap: 'X м Y см ошибочно принимают за XY0 см' });
    },
    function () { // T15 [陷阱] 混合單位排序（由短至長，全對才給分）
      return H.mkQ(2, 'Расположите величины «2 м 5 см, 250 см, 198 см, 3 м» в порядке от короткой к длинной (балл ставится только за полностью верный порядок):',
        '198 см < 2 м 5 см < 250 см < 3 м',
        ['198 см < 250 см < 2 м 5 см < 3 м', '2 м 5 см < 198 см < 250 см < 3 м', '3 м < 250 см < 2 м 5 см < 198 см'],
        'Переведём всё в сантиметры: 198 cm < 205 cm < 250 cm < 300 cm.',
        { mode: 'mc', trap: 'Смешанное упорядочивание метров и сантиметров' });
    },
    function () { // T16 [陷阱] 單位不統一減法（2 米 － 65 厘米）
      var m = H.ri(2, 4), cut = H.ri(45, 85), rem = m * 100 - cut;
      return H.mkQ(2, 'От куска ткани длиной ' + m + ' м отрезали ' + cut + ' см для поделки. Сколько «см» ткани осталось?',
        rem + ' см', [(cut - m) + ' см', (rem + 100) + ' см', (m * 10 - cut > 0 ? m * 10 - cut : rem - 100) + ' см'],
        m + ' м = ' + (m * 100) + ' см; ' + (m * 100) + ' − ' + cut + ' = ' + rem + ' см.',
        { mode: 'fill', trap: 'Вычитание метров и сантиметров без перевода в одну единицу' });
    },
    function () { // T17 [陷阱] 逆向比較身高（「甲比乙矮 14 cm，知甲求乙」）
      var a = H.ri(115, 132), diff = H.ri(9, 16), b = a + diff;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' Высота ' + a + ' см, что по сравнению с ' + p[1] + ' «ниже» на ' + diff + ' см. ' + p[1] + ': каков рост в см?',
        b + ' см', [(a - diff) + ' см', (b + 10) + ' см', (a + 100) + ' см'],
        p[0] + ' ниже, значит ' + p[1] + ' выше, используем сложение: ' + a + ' + ' + diff + ' = ' + b + ' см!',
        { mode: 'fill', trap: 'Обратное сравнение: при слове «ниже» нужно складывать' });
    },
    function () { // T18 [陷阱] 50 厘米長紙條剪 3 次變 4 段？改用繩子對摺量度
      var half = H.ri(60, 85), full = half * 2;
      return H.mkQ(2, 'Верёвку сложили пополам на две равные части и измерили её длину — получилось ' + half + ' см. Какова была первоначальная длина этой верёвки в метрах и сантиметрах?',
        '1 м ' + (full - 100) + ' см', [half + ' см', '2 м ' + (full - 100) + ' см', '1 м ' + half + ' см'],
        'Исходная длина = ' + half + ' + ' + half + ' = ' + full + ' см = 1 м ' + (full - 100) + ' см.',
        { mode: 'mc', trap: 'Нахождение исходной длины после складывания пополам с переводом в метры и сантиметры' });
    },
    function () { // T19 [高階] 跳遠合共與 3 米比較（列式應用題）
      var j1 = 128, j2 = 135, tot = j1 + j2, rem = 300 - tot;
      return H.mkQ(3, '(Текстовая задача с записью решения) Первый прыжок Димы был 1 м 28 см, а второй — 1 м 35 см. Сколько сантиметров не хватает сумме двух прыжков до 3 м?',
        rem + ' см', [tot + ' см', (rem + 100) + ' см', (300 - j1) + ' см'],
        'Сумма двух прыжков = 128 + 135 = 263 см; до 300 см не хватает 300 - 263 = ' + rem + ' см.',
        { mode: 'word', trap: 'Сначала перевести составные числа в сантиметры, затем выполнить вычитание' });
    },
    function () { // T20 [高階] 兩條木條重疊綁長求總長（扣重疊 15 cm）
      var a = 120, b = 110, ov = 15, ans = a + b - ov;
      return H.mkQ(3, '(Текстовая задача с записью решения) Две бамбуковые палки длиной 1 м 20 см и 1 м 10 см связали вместе; длина наложения посередине составила 15 см. Какова общая длина полученной палки в сантиметрах?',
        ans + ' см', [(a + b) + ' см', (a + b + ov) + ' см', (a + b - 2 * ov) + ' см'],
        '120 + 110 − 15 = ' + ans + ' см (место наложения вычитается только один раз!).',
        { mode: 'word', trap: 'При соединении внахлёст длина наложения вычитается один раз' });
    }
  ];

  // =========================================================================
  // 09. MATH-P2-09-TIME3：時、分與跨小時經過時間（20 種題型，附鐘面 SVG！）
  // =========================================================================
  B.P2['MATH-P2-09-TIME3'] = [
    function () { // T01 讀鐘面幾時幾分（5 分鐘刻度，附 SVG）
      var h = H.ri(2, 10), m = H.pick([10, 15, 20, 25, 35, 40, 45]);
      return H.mkQ(1, 'Посмотрите на циферблат часов на рисунке. Который сейчас час и сколько минут?',
        h + ' ч ' + m + ' мин', [(h + 1) + ' ч ' + m + ' мин', h + ' ч ' + (m / 5) + ' мин', Math.round(m / 5) + ' ч ' + (h * 5) + ' мин'],
        'Короткая (часовая) стрелка только что прошла ' + h + ', а длинная (минутная) стрелка указывает на число ' + (m / 5) + '(' + (m / 5) + ' × 5 = ' + m + ' мин), значит, сейчас ' + h + ' ч ' + m + ' мин.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T02 讀鐘面半點（X 時 30 分，附 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Посмотрите на циферблат часов на рисунке. Который сейчас час?',
        h + ' ч 30 мин', [h + ' ч 6 мин', (h + 1) + ' ч 30 мин', '6 ч ' + (h * 5) + ' мин'],
        'Часовая стрелка находится между ' + h + ' и ' + (h === 12 ? 1 : h + 1) + ' ровно посередине, минутная указывает на 6 — это ' + h + ' ч 30 мин (' + h + ' ч с половиной).',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 30) });
    },
    function () { // T03 1 小時 ＝ 60 分鐘
      var hrs = H.ri(2, 4);
      return H.mkQ(1, hrs + ' ч — это сколько минут?',
        (hrs * 60) + ' мин', [(hrs * 100) + ' мин', (hrs * 30) + ' мин', (hrs + 60) + ' мин'],
        '1 час = 60 минут, ' + hrs + ' × 60 = ' + (hrs * 60) + ' минут.', { mode: 'fill' });
    },
    function () { // T04 幾時幾分化作分鐘（如 1 小時 25 分鐘）
      var m = H.ri(15, 45), tot = 60 + m;
      return H.mkQ(1, '«1 ч ' + m + ' мин» — это сколько минут?',
        tot + ' мин', [(100 + m) + ' мин', (m + 1) + ' мин', (tot + 10) + ' мин'],
        '60 + ' + m + ' = ' + tot + ' минут.', { mode: 'fill' });
    },
    function () { // T05 分鐘化小時和分鐘（如 85 分鐘）
      var m = H.ri(15, 45), tot = 60 + m;
      return H.mkQ(1, tot + ' минут — это сколько часов и минут?',
        '1 ч ' + m + ' мин', ['1 ч ' + (tot - 100 > 0 ? tot - 100 : m + 10) + ' мин', '2 ч ' + m + ' мин', '1 ч ' + (60 - m) + ' мин'],
        tot + ' − 60 = ' + m + ', поэтому это 1 ч ' + m + ' минут.', { mode: 'mc' });
    },
    function () { // T06 分針走一大格是 5 分鐘
      var g = H.ri(3, 9);
      return H.mkQ(1, 'Минутная стрелка переместилась по часовой стрелке от числа 12 до числа ' + g + '. Сколько минут прошло?',
        (g * 5) + ' мин', [g + ' мин', (g * 10) + ' мин', (g * 60) + ' мин'],
        'За 1 большое деление минутная стрелка проходит 5 минут, за ' + g + ' больших делений = ' + g + ' × 5 = ' + (g * 5) + ' минут.', { mode: 'fill' });
    },
    function () { // T07 同小時內經過時間
      var h = H.ri(8, 11), m1 = 10, m2 = H.pick([35, 45, 50]);
      return H.mkQ(1, 'Урок китайского языка начался в ' + h + ' ч ' + m1 + ' мин и закончился в ' + h + ' ч ' + m2 + ' мин. Сколько минут длился урок?',
        (m2 - m1) + ' мин', [(m2 + m1) + ' мин', m2 + ' мин', (m2 - m1 + 10) + ' мин'],
        m2 + ' − ' + m1 + ' = ' + (m2 - m1) + ' минут.', { mode: 'fill' });
    },
    function () { // T08 剛好過 1 小時（時針走 1 大格）
      var h = H.ri(2, 9), m = H.pick([15, 25, 40]);
      return H.mkQ(1, 'Сейчас ' + h + ' ч ' + m + ' мин. Который час будет через 1 час?',
        (h + 1) + ' ч ' + m + ' мин', [h + ' ч ' + (m + 1) + ' мин', (h + 2) + ' ч ' + m + ' мин', (h + 1) + ' ч ' + (m + 10) + ' мин'],
        'Через 1 час часовая стрелка сдвигается на 1 деление вперёд, а минуты не меняются: ' + (h + 1) + ' ч ' + m + ' мин.', { mode: 'mc' });
    },
    function () { // T09 半小時＝30 分鐘，一刻鐘＝15 分鐘
      return H.mkQ(1, 'Сколько минут в «полчаса» и в «одном часе» соответственно?',
        '30 минут и 60 минут', ['50 минут и 100 минут', '15 минут и 30 минут', '20 минут и 60 минут'],
        '1 час = 60 минут, полчаса = 30 минут.', { mode: 'mc' });
    },
    function () { // T10 推算結束時間（未跨整點）
      var h = H.ri(3, 8), m1 = 15, dur = H.pick([20, 30, 35]);
      return H.mkQ(1, 'Мультфильм начался в ' + h + ' ч ' + m1 + ' мин и длился ' + dur + ' минут. Во сколько он закончился?',
        h + ' ч ' + (m1 + dur) + ' мин', [(h + 1) + ' ч ' + (m1 + dur) + ' мин', h + ' ч ' + dur + ' мин', h + ' ч ' + (m1 + dur - 10) + ' мин'],
        m1 + ' + ' + dur + ' = ' + (m1 + dur) + ' мин, поэтому это ' + h + ' ч ' + (m1 + dur) + ' мин.', { mode: 'mc' });
    },
    function () { // T11 分針走一圈，時針走幾大格？
      return H.mkQ(1, 'Когда минутная стрелка на циферблате делает по часовой стрелке «1 полный круг», сколько больших делений проходит часовая стрелка?',
        '1 большое деление (1 час)', ['5 больших делений', '12 больших делений', '60 больших делений'],
        '1 полный круг минутной стрелки = 60 минут = 1 час; часовая стрелка перемещается ровно на 1 большое деление.', { mode: 'mc' });
    },
    function () { // T12 讀準 1 分鐘細刻度（如 3 時 17 分，附 SVG）
      var h = H.ri(2, 9), m = H.pick([12, 23, 38, 42]);
      return H.mkQ(1, 'Посмотрите на циферблат часов на рисунке. Какое время указано точнее всего?',
        h + ' ч ' + m + ' мин', [(h + 1) + ' ч ' + m + ' мин', h + ' ч ' + (m + 5) + ' мин', h + ' ч ' + (m - 5) + ' мин'],
        'Часовая стрелка только что прошла ' + h + ', а минутная прошла ' + (Math.floor(m / 5) * 5) + ' мин и ещё ' + (m % 5) + ' маленьких делений, то есть ' + h + ' ч ' + m + ' мин.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T13 [陷阱] 快到整點鐘面！（如 3 時 55 分，時針很接近 4，易錯讀成 4 時 55 分！附 SVG）
      var h = H.ri(2, 9), m = 55;
      return H.mkQ(2, 'Посмотрите на циферблат часов на рисунке. Который сейчас час и сколько минут? (Частая ловушка: обратите внимание, что короткая стрелка ещё не дошла до ' + (h + 1) + '!)',
        h + ' ч 55 мин', [(h + 1) + ' ч 55 мин', (h + 1) + ' ч 11 мин', h + ' ч 11 мин'],
        'Минутная стрелка указывает на 11 (55 мин), скоро ровный час; короткая стрелка хотя и очень близка к ' + (h + 1) + ' , но ещё не прошла ' + (h + 1) + ', поэтому сейчас всё ещё ' + h + ' ч 55 мин!',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m), trap: 'При 55 мин часовая стрелка близка к следующему числу, поэтому легко ошибиться на 1 час вперёд' });
    },
    function () { // T14 [陷阱] 跨小時經過時間（如 9:40 到 10:15 ＝ 35 分鐘！）
      var h = H.ri(8, 10), m1 = 40, m2 = 15;
      return H.mkQ(2, 'Чтение сказок началось в ' + h + ' ч 40 мин и закончилось в ' + (h + 1) + ' ч 15 мин. Сколько минут оно длилось? (Переход через ровный час!)',
        '35 минут', ['25 минут', '55 минут', '75 минут'],
        'Считаем по частям через ровный час: ' + h + ':40 → ' + (h + 1) + ':00 — это 20 минут; ' + (h + 1) + ':00 → ' + (h + 1) + ':15 — это 15 минут; всего 20 + 15 = 35 минут!',
        { mode: 'fill', trap: 'При переходе через час нельзя просто вычитать меньшее из большего' });
    },
    function () { // T15 [陷阱] 推算結束時間（跨過整點進位：60 分進 1 小時！）
      var h = H.ri(2, 8), m1 = 45, dur = 35; // 45+35 = 80 分 = 1 小時 20 分 -> (h+1) 時 20 分
      return H.mkQ(2, 'Кружок рисования начался в ' + h + ' ч 45 мин — начало, урок длится 35 мин. В котором часу закончится урок?',
        (h + 1) + ' ч 20 мин', [h + ' ч 80 мин', (h + 1) + ' ч 10 мин', (h + 1) + ' ч 35 мин'],
        '45 + 35 = 80 мин = 1 ч 20 мин, после перехода получаем ' + (h + 1) + ' ч 20 мин!',
        { mode: 'mc', trap: '60 мин переходят в 1 ч (а не 100)' });
    },
    function () { // T16 [陷阱] 倒推開始時間（退位借 60 分鐘！）
      var h = H.ri(4, 10), m2 = 10, dur = 30; // (h-1) 時 40 分
      return H.mkQ(2, 'Автобус в ' + h + ' ч 10 мин прибыл на конечную остановку, весь путь занял 30 минут. В котором часу выехал автобус?',
        (h - 1) + ' ч 40 мин', [h + ' ч 40 мин', (h - 1) + ' ч 20 мин', (h - 1) + ' ч 80 мин'],
        'Из 10 мин нельзя вычесть 30 мин, занимаем 1 час (60 мин): ' + (h - 1) + ' ч 70 мин - 30 мин = ' + (h - 1) + ' ч 40 мин!',
        { mode: 'mc', trap: 'При обратном счёте через целый час занимаем 60 мин' });
    },
    function () { // T17 [陷阱] 鐘面快了／慢了幾分鐘求正確時間（附 SVG）
      var h = H.ri(3, 8), m = 25;
      return H.mkQ(2, 'Настенные часы на рисунке 【спешат на 10 минут】 по сравнению с точным временем. Который сейчас точный час?',
        h + ' ч 15 мин', [h + ' ч 35 мин', (h - 1) + ' ч 15 мин', h + ' ч 25 мин'],
        'На циферблате показано ' + h + ' ч 25 мин. Так как часы «спешат» на 10 минут, для точного времени нужно вычесть 10 минут: ' + h + ' ч 15 мин (не прибавляйте по ошибке!).',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m), trap: 'Если часы спешат, для точного времени нужно вычесть' });
    },
    function () { // T18 [陷阱] 比較誰做功課用時較少（1 小時 10 分 vs 75 分鐘）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' — 1 ч 10 мин повторения уроков, ' + p[1] + ' — 75 мин повторения. Кто занимался дольше и на сколько минут?',
        p[1] + ' — дольше на 5 минут', [p[0] + ' — дольше на 35 минут', p[1] + ' — дольше на 65 минут', 'Одинаковое время у обоих'],
        '1 ч 10 мин = 60 + 10 = 70 мин < 75 мин, ' + p[1] + ' — дольше на 75 - 70 = 5 минут.',
        { mode: 'mc', trap: 'Ошибочно принять 1 ч 10 мин за 110 мин' });
    },
    function () { // T19 [高階] 兩節課加小息總時間（應用題）
      return H.mkQ(3, '(Задача) Первый урок начинается утром в 8 ч 30 мин (35 мин), затем перемена 15 мин, потом второй урок (35 мин). Во сколько закончится второй урок?',
        '9 ч 55 мин', ['9 ч 40 мин', '10 ч 05 мин', '9 ч 15 мин'],
        'Общее время = 35 + 15 + 35 = 85 мин = 1 ч 25 мин; к 8 ч 30 мин прибавить 1 ч 25 мин = 9 ч 55 мин!',
        { mode: 'word', trap: 'Сложение трёх промежутков времени с переходом в часы' });
    },
    function () { // T20 [高階] 跨越多小時＋分鐘計算（8:45 到 11:20）
      return H.mkQ(3, '(Задача) Экскурсия в музей науки началась в 8 ч 45 мин утра и закончилась в 11 ч 20 мин утра. Сколько часов и минут длилась экскурсия?',
        '2 ч 35 мин', ['3 ч 25 мин', '2 ч 25 мин', '3 ч 35 мин'],
        '8:45 → 10:45 — это 2 ч; 10:45 → 11:20 — это 35 мин; всего 2 ч 35 мин!',
        { mode: 'word', trap: 'Переход через два часа с заёмом минут' });
    }
  ];

  // =========================================================================
  // 10. MATH-P2-10-AMPM：上午（a.m.）、下午（p.m.）與一天 24 小時（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-10-AMPM'] = [
    function () { // T01 上午／下午英文縮寫對應
      return H.mkQ(1, 'Какие части суток обозначают сокращения «a.m.» и «p.m.»?',
        'a.m. — до полудня (утро), p.m. — после полудня (день/вечер)',
        ['a.m. — после полудня, p.m. — до полудня', 'Оба обозначают утро', 'a.m. — вечер/ночь, p.m. — полдень'],
        'До полудня (с 12 ч ночи до 12 ч дня) используют a.m.; после полудня (с 12 ч дня до 12 ч ночи) используют p.m.', { mode: 'mc' });
    },
    function () { // T02 生活作息配對上午／下午（吃早餐）
      return H.mkQ(1, 'Саша каждый день в 7 ч 30 мин утра завтракает перед школой. Как записать это время?',
        '7:30 a.m. (7 ч 30 мин до полудня)', ['7:30 p.m. (7 ч 30 мин после полудня)', '19:30 a.m.', '7 ч 30 мин после полудня'],
        'Утро относится к времени до полудня (a.m.).', { mode: 'mc' });
    },
    function () { // T03 生活作息配對上午／下午（吃晚飯）
      return H.mkQ(1, 'Семья ужинает ровно в 7 ч вечера. Как записать это время в 12-часовом формате?',
        '7:00 p.m. (7 ч 00 мин после полудня)', ['7:00 a.m. (7 ч 00 мин до полудня)', '7 ч 00 мин до полудня', '7:00 noon'],
        'Время после 12 ч дня и до полуночи относится к периоду после полудня (p.m.), поэтому 7 ч вечера записывают как 7:00 p.m.', { mode: 'mc' });
    },
    function () { // T04 一天共有 24 小時（時針轉 2 圈）
      return H.mkQ(1, 'Сколько всего часов в одних сутках? Сколько кругов сделает часовая стрелка на циферблате?',
        '24 часа, 2 круга', ['12 часов, 1 круг', '24 часа, 1 круг', '60 часов, 2 круга'],
        '12 ч до полудня + 12 ч после полудня = 24 часа, часовая стрелка проходит 2 полных круга.', { mode: 'mc' });
    },
    function () { // T05 兩日共有多少小時
      var d = H.pick([2, 3]);
      return H.mkQ(1, d + ' сут. — сколько это всего часов?',
        (d * 24) + ' ч', [(d * 12) + ' ч', (d * 60) + ' ч', (d + 24) + ' ч'],
        '1 сут. = 24 ч, ' + d + ' сут. = ' + d + ' × 24 = ' + (d * 24) + ' ч.', { mode: 'fill' });
    },
    function () { // T06 辨認一天之中最早的時刻
      return H.mkQ(1, 'Какое из следующих времён в течение одних суток самое «раннее»?',
        '8:15 a.m.', ['9:00 a.m.', '1:30 p.m.', '7:45 p.m.'],
        'Время до полудня (a.m.) раньше времени после полудня (p.m.), поэтому 8:15 a.m. — самое раннее.', { mode: 'mc' });
    },
    function () { // T07 辨認一天之中最遲的時刻
      return H.mkQ(1, 'Какое из следующих времён в течение одних суток самое «позднее»?',
        '10:20 p.m.', ['11:50 a.m.', '4:30 p.m.', '8:40 p.m.'],
        'Вечернее время 10:20 p.m. ближе всего к полуночи, это самое позднее время.', { mode: 'mc' });
    },
    function () { // T08 鐘面加情境讀出 a.m. / p.m.（附 SVG）
      var h = 3, m = 45;
      return H.mkQ(1, 'После уроков Соня посмотрела на настенные часы на рисунке перед тем, как делать домашнее задание. Как записать это время?',
        '3:45 p.m. (3 ч 45 мин после полудня)', ['3:45 a.m. (3 ч 45 мин до полудня)', '4:45 p.m.', '3:09 p.m.'],
        'После школы — это время после полудня (p.m.), на часах 3 ч 45 мин, то есть 3:45 p.m.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T09 上午經過幾小時仍在上午
      var h = H.ri(7, 9), add = 2;
      return H.mkQ(1, 'Библиотека открывается в ' + h + ' ч до полудня; через ' + add + ' ч который будет час?',
        'До полудня, ' + (h + add) + ' ч', ['После полудня, ' + (h + add) + ' ч', 'До полудня, ' + (h + add + 1) + ' ч', 'До полудня, ' + (h - add) + ' ч'],
        h + ' + ' + add + ' = ' + (h + add) + ', это ещё до 12 ч дня, значит до полудня, ' + (h + add) + ' ч.', { mode: 'mc' });
    },
    function () { // T10 下午經過幾小時仍在下午
      var h = H.ri(2, 6), add = 3;
      return H.mkQ(1, 'После полудня, ' + h + ' ч ровно — начало тренировки по плаванию; через ' + add + ' ч который будет час?',
        'После полудня, ' + (h + add) + ' ч ровно', ['До полудня, ' + (h + add) + ' ч ровно', 'После полудня, ' + (h + add + 1) + ' ч ровно', 'После полудня, ' + (h + 1) + ' ч ровно'],
        'После полудня, ' + (h + add) + ' ч ровно.', { mode: 'mc' });
    },
    function () { // T11 半日等於多少小時
      return H.mkQ(1, 'Сколько часов в «половине суток»?',
        '12 часов', ['6 часов', '24 часа', '30 часов'],
        '1 сутки = 24 ч, половина суток = 24 ÷ 2 = 12 часов.', { mode: 'fill' });
    },
    function () { // T12 判斷「午夜」與「正午」
      return H.mkQ(1, 'В какой момент начинаются новые сутки?',
        '12 ч ночи (полночь)', ['12 ч дня (полдень)', '6 ч утра (рассвет)', '6 ч вечера (закат)'],
        'Каждый день начинается в 12 ч ночи (полночь) и заканчивается следующей ночью в 12 ч (всего 24 часа).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 正午 12:30 是「下午（p.m.）」！（頭號香港必考大伏！）
      return H.mkQ(2, 'Днём во время обеда часы показывают 12 ч 30 мин. Как это записать: «до полудня (a.m.)» или «после полудня (p.m.)»?',
        '12 ч 30 мин после полудня (12:30 p.m.)', ['12 ч 30 мин до полудня (12:30 a.m.)', 'Ни до полудня, ни после полудня', '1 ч 30 мин после полудня'],
        'После 12 ч дня (полдня) уже начинается время после полудня! 12 ч 30 мин дня записывают как 12:30 p.m. (после полудня), а 12:30 a.m. — это глубокая ночь!',
        { mode: 'mc', trap: 'Ошибка: 12:30 дня записано как a.m.' });
    },
    function () { // T14 [陷阱] 深夜凌晨 12:15 是「上午（a.m.）」！
      return H.mkQ(2, 'Глубокой ночью, когда все спят, прошло 15 минут после полуночи (12 ч 15 мин). Как это записать: «a.m.» или «p.m.»?',
        '12:15 a.m. (12 ч 15 мин до полудня)', ['12:15 p.m. (12 ч 15 мин после полудня)', '1:15 p.m.', '12:15 noon'],
        '12 ч ночи (полночь) — начало новых суток, поэтому 15 минут после полуночи — это 12:15 a.m. (12 ч 15 мин до полудня)!',
        { mode: 'mc', trap: 'Ошибка: 12:15 ночи записано как p.m.' });
    },
    function () { // T15 [陷阱] 跨越正午（上午 10 時過 4 小時 ＝ 下午 2 時！）
      var h = H.ri(9, 11), add = 4, end = (h + add) - 12;
      return H.mkQ(2, 'Сейчас ' + h + ' ч до полудня ровно; через ' + add + ' ч который будет час? (Внимание на переход через полдень!)',
        'После полудня, ' + end + ' ч ровно', ['До полудня, ' + end + ' ч ровно', 'После полудня, ' + (h + add) + ' ч ровно', 'До полудня, ' + (h + add) + ' ч ровно'],
        'С ' + h + ' ч до полудня до 12 ч дня проходит ' + (12 - h) + ' ч, оставшиеся ' + end + ' ч приходятся на время после полудня, поэтому будет после полудня, ' + end + ' ч ровно!',
        { mode: 'mc', trap: 'Забыли сменить время до полудня на после полудня при переходе через полдень' });
    },
    function () { // T16 [陷阱] 上午與下午相隔時間（上午 10 時至下午 3 時 ＝ 5 小時！）
      var h1 = H.ri(9, 11), h2 = H.ri(2, 5), diff = (12 - h1) + h2;
      return H.mkQ(2, 'Магазин работает с ' + h1 + ' ч до полудня до ' + h2 + ' ч после полудня. Сколько всего часов работает магазин?',
        diff + ' ч', [Math.abs(h1 - h2) + ' ч', (diff + 1) + ' ч', (diff - 1) + ' ч'],
        'До полудня, ' + h1 + ' ч до 12 ч дня — ' + (12 - h1) + ' ч; от 12 ч дня до после полудня, ' + h2 + ' ч — ' + h2 + ' ч, всего ' + diff + ' ч (нельзя использовать ' + h1 + ' − ' + h2 + '!)。',
        { mode: 'fill', trap: 'При переходе через полдень нельзя просто вычитать одно число из другого' });
    },
    function () { // T17 [陷阱] 同一天四個時間排序（含 12:30 a.m. 與 12:30 p.m.！全對才給分）
      return H.mkQ(2, 'Расположите четыре времени одних суток «12:30 p.m., 9:00 a.m., 12:30 a.m., 3:00 p.m.» от 【самого раннего к самому позднему】 (баллы начисляются только за полностью верный порядок):',
        '12:30 a.m. → 9:00 a.m. → 12:30 p.m. → 3:00 p.m.',
        ['9:00 a.m. → 12:30 a.m. → 12:30 p.m. → 3:00 p.m.',
         '9:00 a.m. → 12:30 p.m. → 3:00 p.m. → 12:30 a.m.',
         '12:30 a.m. → 12:30 p.m. → 9:00 a.m. → 3:00 p.m.'],
        '12:30 a.m. — самое раннее (ночь)! Затем 9:00 a.m., днём 12:30 p.m., и наконец 3:00 p.m.',
        { mode: 'mc', trap: '12:30 a.m. — самое раннее время суток' });
    },
    function () { // T18 [陷阱] 剛好過 12 小時（上午變下午、下午變上午）
      var h = H.ri(3, 9);
      return H.mkQ(2, 'Если от « ' + h + ' ч до полудня ровно» пройдёт ровно 12 часов, который будет час?',
        'После полудня, ' + h + ' ч ровно', ['До полудня, ' + h + ' ч ровно', 'На следующий день ночью ' + h + ' ч ровно', '12 ч 00 мин после полудня'],
        'Через 12 часов время до полудня сменяется на то же число часов после полудня: после полудня, ' + h + ' ч ровно!',
        { mode: 'mc', trap: 'Через 12 часов число часов не меняется, но «до полудня» и «после полудня» меняются местами' });
    },
    function () { // T19 [高階] 跨午夜睡眠時數（晚上 9 時至翌日早上 7 時）
      var bed = H.pick([9, 10]), wake = H.pick([6, 7]);
      var hrs = (12 - bed) + wake;
      return H.mkQ(3, '(Задача) Аня легла спать вечером в ' + bed + ' ч ровно (' + bed + ':00 p.m.), а проснулась на следующее утро в ' + wake + ' ч ровно (' + wake + ':00 a.m.). Сколько всего часов она спала?',
        hrs + ' ч', [Math.abs(bed - wake) + ' ч', (hrs + 2) + ' ч', (hrs - 1) + ' ч'],
        'Вечером с ' + bed + ' ч до 12 ч ночи (полуночи) — ' + (12 - bed) + ' ч; от полуночи до утра, ' + wake + ' ч — ' + wake + ' ч, всего ' + hrs + ' ч!',
        { mode: 'word', trap: 'Сложение длительности сна с переходом через полночь по частям' });
    },
    function () { // T20 [高階] 跨中午＋分鐘營業總時長（上午 10:30 至下午 2:00）
      return H.mkQ(3, '(Задача) Выставочный зал открыт с 10 ч 30 мин утра до 2 ч 00 мин дня. Сколько часов и минут он открыт?',
        '3 ч 30 мин', ['4 ч 30 мин', '8 ч 30 мин', '2 часа 30 минут'],
        '10:30 утра → 12:00 (полдень) = 1 час 30 минут; плюс 12:00 → 2:00 дня = 2 часа; всего 3 часа 30 минут!',
        { mode: 'word', trap: 'Общее время работы через полдень (с получасом)' });
    }
  ];

  // =========================================================================
  // 11. MATH-P2-11-NOTES：香港紙幣、小數價錢牌與找贖（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-11-NOTES'] = [
    function () { // T01 認識香港法定紙幣面值
      return H.mkQ(1, 'Какой из этих номиналов является законной «банкнотой» в обращении в Гонконге?',
        '50 долларов', ['5 долл.', '2 долл.', '30 долларов'],
        'В Гонконге в обращении есть банкноты номиналом 10, 20, 50, 100, 500 и 1000 долларов; 5 и 2 доллара — это монеты, а банкноты 30 долларов не существует.', { mode: 'mc' });
    },
    function () { // T02 一張大紙幣換小紙幣（100 元換 20 元／50 元）
      var pack = H.pick([[100, 20, 5], [100, 50, 2], [50, 10, 5], [500, 100, 5], [1000, 500, 2]]);
      return H.mkQ(1, '1 купюру номиналом ' + pack[0] + ' долл. можно ровно разменять на сколько купюр номиналом ' + pack[1] + ' долл.?',
        pack[2] + ' шт.', [(pack[2] * 2) + ' шт.', (pack[2] + 1) + ' шт.', (pack[2] - 1 || 10) + ' шт.'],
        pack[0] + ' ÷ ' + pack[1] + ' = ' + pack[2] + ' шт.).', { mode: 'fill' });
    },
    function () { // T03 點算多張紙幣總值
      var n100 = H.ri(1, 3), n50 = H.ri(1, 2), n20 = H.ri(1, 3);
      var tot = n100 * 100 + n50 * 50 + n20 * 20;
      return H.mkQ(1, 'В красном конверте: ' + n100 + ' куп. по 100 долл., ' + n50 + ' куп. по 50 долл. и ' + n20 + ' куп. по 20 долл. Сколько всего долларов?',
        tot + ' руб.', [(tot + 20) + ' руб.', (tot - 50) + ' руб.', (n100 + n50 + n20) + ' руб.'],
        (n100 * 100) + ' + ' + (n50 * 50) + ' + ' + (n20 * 20) + ' = ' + tot + ' руб.', { mode: 'fill' });
    },
    function () { // T04 讀懂小數價錢牌（$28.50 ＝ 28 元 5 角）
      var d = H.ri(14, 68), c = H.pick([2, 5, 8]);
      return H.mkQ(1, 'На ценнике полки с игрушками написано «$' + d + '.' + c + ' 0». Сколько это долларов и десятков центов?',
        d + ' долл. ' + c + ' цзяо', [d + ' долл. ' + (c * 10) + ' цзяо', c + ' долл. ' + d + ' цзяо', (d + c) + ' руб.'],
        'Число до точки — это доллары (' + d + ' долл.), первая цифра после точки — десятки центов (' + c + ' дес. ц.).', { mode: 'mc' });
    },
    function () { // T05 把幾元幾角寫成小數價錢牌
      var d = H.ri(9, 45), c = H.pick([1, 4, 5, 9]);
      return H.mkQ(1, 'Коробка цветных карандашей стоит « ' + d + ' долл. ' + c + ' дес. ц.». Как это записать на ценнике?',
        '$' + d + '.' + c + '0', ['$' + d + '.0' + c, '$' + d + c + '.00', '$' + c + '.' + d + '0'],
        d + ' долл. ' + c + ' дес. ц. на ценнике записывается как $' + d + '.' + c + '0。', { mode: 'mc' });
    },
    function () { // T06 整元購物找回（付 100 元）
      var price = H.ri(36, 84), change = 100 - price;
      return H.mkQ(1, 'Пенал стоит ' + price + ' долл. Заплатили 1 купюрой в 100 долларов. Сколько долларов сдачи нужно получить?',
        change + ' руб.', [(change + 10) + ' руб.', (change - 10) + ' руб.', price + ' руб.'],
        '100 − ' + price + ' = ' + change + ' руб.', { mode: 'fill' });
    },
    function () { // T07 兩件整元貨品合計
      var p1 = H.ri(28, 65), p2 = H.ri(18, 54), tot = p1 + p2;
      return H.mkQ(1, 'Книга стоит ' + p1 + ' долл., а пазл — ' + p2 + ' долл. Сколько всего долларов нужно заплатить за обе вещи?',
        tot + ' руб.', [Math.abs(p1 - p2) + ' руб.', (tot - 10) + ' руб.', (tot + 10) + ' руб.'],
        p1 + ' + ' + p2 + ' = ' + tot + ' руб.', { mode: 'fill' });
    },
    function () { // T08 付 50 元買含 5 角貨品找回（如 $18.50）
      var d = H.ri(14, 38), price = d + 0.5, change = 50 - price;
      return H.mkQ(1, 'Соня купила коробку суши за $' + price.toFixed(2) + ' и заплатила 1 купюрой в 50 долларов. Сколько долларов сдачи она получит?',
        '$' + change.toFixed(2), ['$' + (change + 1).toFixed(2), '$' + (change - 0.5).toFixed(2), '$' + price.toFixed(2)],
        'Из 50 долл. сначала вычитаем ' + d + ' долл., остаётся ' + (50 - d) + ' долл., затем вычитаем 50 центов (5 дес. ц.) и получаем $' + change.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T09 紙幣與硬幣合算
      var n50 = 1, n10 = H.ri(2, 4), n5 = H.ri(1, 3), tot = 50 + n10 * 10 + n5 * 5;
      return H.mkQ(1, 'В кошельке 1 купюра по 50 долл., ' + n10 + ' монет(ы) по 10 долл. и ' + n5 + ' монет(ы) по 5 долл. Сколько всего долларов?',
        tot + ' руб.', [(tot + 5) + ' руб.', (tot - 10) + ' руб.', (50 + n10 + n5) + ' руб.'],
        '50 + ' + (n10 * 10) + ' + ' + (n5 * 5) + ' = ' + tot + ' руб.', { mode: 'fill' });
    },
    function () { // T10 1000 元大鈔認識
      return H.mkQ(1, 'Какая из находящихся сейчас в обращении в Гонконге банкнот имеет «наибольший» номинал?',
        '1 000 долларов', ['500 долларов', '100 долларов', '2 000 долларов'],
        'Самая крупная банкнота в Гонконге — 1 000 долларов (в народе её называют «золотой бык»).', { mode: 'mc' });
    },
    function () { // T11 幾元幾角相加（無進位）
      var d1 = H.ri(12, 25), d2 = H.ri(8, 19);
      return H.mkQ(1, 'Хлеб стоит $' + d1 + '.30, а молоко — $' + d2 + '.50. Сколько всего долларов они стоят вместе?',
        '$' + (d1 + d2) + '.80', ['$' + (d1 + d2 + 1) + '.80', '$' + (d1 + d2) + '.08', '$' + (d1 + d2) + '.20'],
        'Складываем доллары с долларами — получаем ' + (d1 + d2) + ' долл., 3 дес. ц. + 5 дес. ц. = 8 дес. ц., итого $' + (d1 + d2) + '.80。', { mode: 'fill' });
    },
    function () { // T12 比較價錢牌大小（$19.80 vs $20.10）
      return H.mkQ(1, 'Какой из этих товаров самый «дешёвый» по ценнику?',
        '$19.80', ['$20.10', '$21.00', '$19.90'],
        'Сначала сравниваем доллары (19 < 20), затем десятки центов (8 дес. ц. < 9 дес. ц.), поэтому $19.80 — самый дешёвый вариант.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 價錢牌「$8.05」vs「$8.50」辨識！
      var d = H.ri(6, 15);
      return H.mkQ(2, 'Сравните два ценника: «$' + d + '.50» и «$' + d + '.05». Какое утверждение «верно»?',
        '$' + d + '.50 — это ' + d + ' долл. 5 дес. ц., что дороже, чем $' + d + '.05(' + d + ' долл. 5 центов)',
        ['Оба ценника одинаковые: ' + d + ' долл. 5 дес. ц.', '$' + d + '.05 дороже', '$' + d + '.50 — это ' + d + ' долл. 5 центов'],
        '1-я цифра после точки — десятки центов (50 центов = 5 дес. ц.), 2-я цифра — центы (05 центов). Разница между ними — 4 дес. ц. 5 центов (45 центов)!',
        { mode: 'mc', trap: 'Путаница между .50 (5 дес. ц.) и .05 (5 центов)' });
    },
    function () { // T14 [陷阱] 付 50 元找回含角退位（易忘退 1 元！）
      var d = H.ri(18, 36), c = H.pick([3, 6, 8]);
      var price = d + c / 10, change = H.rd(50 - price, 1);
      var wrong = H.rd((50 - d) + c / 10, 1);
      return H.mkQ(2, 'Игрушка стоит $' + price.toFixed(2) + '. Заплатили одной купюрой в 50 долларов. Сколько долларов сдачи нужно получить? (Осторожно: разменяйте 1 доллар на 10 десятков центов!)',
        '$' + change.toFixed(2), ['$' + wrong.toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2)],
        '$50.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + ' (не ошибитесь и не получите $' + wrong.toFixed(2) + '!)。',
        { mode: 'fill', trap: 'Забыли занять 1 доллар при вычитании долларов и центов из целых долларов' });
    },
    function () { // T15 [陷阱] 最少要付幾張 20 元紙幣才夠買？
      var price = H.pick([45, 52, 68, 74]), notes = Math.ceil(price / 20);
      return H.mkQ(2, 'У Димы с собой только купюры по «20 долларов». Он хочет купить игрушку за ' + price + ' долл. Какое наименьшее количество купюр по 20 долларов ему нужно отдать?',
        notes + ' шт.', [(notes - 1) + ' шт.', (notes + 1) + ' шт.', price + ' шт.'],
        (notes - 1) + ' куп. — это только ' + ((notes - 1) * 20) + ' долл., этого не хватит; нужно отдать минимум ' + notes + ' куп. (всего ' + (notes * 20) + ' долл.)!',
        { mode: 'fill', trap: 'Округление вверх при подсчёте числа купюр' });
    },
    function () { // T16 [陷阱] 付了 2 張 50 元買物找回（總付款 100 元）
      var p = H.ri(62, 88), change = 100 - p;
      return H.mkQ(2, 'Школьный рюкзак стоит ' + p + ' долл. Мама заплатила «2 купюрами по 50 долларов». Сколько долларов сдачи она получит?',
        change + ' руб.', [(p - 50) + ' руб.', (change + 10) + ' руб.', (50 + change) + ' руб.'],
        '2 купюры по 50 долл. = 100 долл.; сдача = 100 - ' + p + ' = ' + change + ' руб.',
        { mode: 'fill', trap: 'Сначала находим общую сумму оплаты несколькими купюрами' });
    },
    function () { // T17 [陷阱] 兩件 5 角湊成 1 元進位（如 $12.50 ＋ $14.50 ＝ $27.00）
      var d1 = H.ri(11, 24), d2 = H.ri(12, 25), tot = d1 + d2 + 1;
      return H.mkQ(2, 'Сок стоит $' + d1 + '.50, а пирожное — $' + d2 + '.50. Сколько всего долларов нужно заплатить за оба товара?',
        tot + ' руб.', [(d1 + d2) + ' руб.', '$' + (d1 + d2) + '.50', (tot + 1) + ' руб.'],
        '5 дес. ц. + 5 дес. ц. = 1 долл., поэтому ' + d1 + ' + ' + d2 + ' + 1 = ' + tot + ' долл.!',
        { mode: 'fill', trap: 'Два раза по 5 дес. ц. (50 центов) дают 1 доллар' });
    },
    function () { // T18 [陷阱] 夠不夠錢？還欠多少元？
      var have = 50, p1 = 28, p2 = 34, need = p1 + p2 - have;
      return H.mkQ(2, 'У Максима есть только 1 купюра в 50 долларов. Он хочет купить книгу сказок за ' + p1 + ' долл. и набор конструктора за ' + p2 + ' долл. Хватит ли ему денег? Сколько долларов не хватает?',
        'Не хватит, не хватает ' + need + ' руб.', ['Хватит, останется ' + need + ' руб.', 'Не хватит, не хватает 22 доллара', 'Ровно столько, сколько нужно'],
        'Общая стоимость = ' + p1 + ' + ' + p2 + ' = ' + (p1 + p2) + ' долл. > 50 долл., не хватает ' + (p1 + p2) + ' − 50 = ' + need + ' руб.',
        { mode: 'mc', trap: 'Проверка достаточности денег и нахождение разности' });
    },
    function () { // T19 [高階] 買 3 件相同物品付 100 元找回（列式應用題）
      var p = H.ri(18, 28), tot = p * 3, change = 100 - tot;
      return H.mkQ(3, '(Задача с записью выражения) Одна коробка цветного пластилина стоит ' + p + ' долл. Тётя Анна купила 3 коробки и заплатила 1 купюрой в 100 долларов. Сколько долларов сдачи она получит?',
        change + ' руб.', [tot + ' руб.', (100 - p) + ' руб.', (change + 10) + ' руб.'],
        'Стоимость 3 коробок = ' + p + ' × 3 = ' + tot + ' долл.; сдача = 100 - ' + tot + ' = ' + change + ' руб.',
        { mode: 'word', trap: 'Сначала умножаем для нахождения стоимости, затем вычитаем из 100 долларов' });
    },
    function () { // T20 [高階] 湊出剛好 80 元的最少紙幣張數
      return H.mkQ(3, '(Задача на смекалку) Какое «наименьшее» количество банкнот, находящихся в обращении в Гонконге (10, 20, 50, 100 долларов), нужно, чтобы составить ровно «80 долларов»? Какие именно это банкноты?',
        '3 банкноты (по одной: 50, 20 и 10 долларов)',
        ['4 банкноты (4 по 20 долларов)', '2 банкноты (50 и 30 долларов)', '8 банкнот (8 по 10 долларов)'],
        'Банкноты 30 долларов не существует! Минимум нужно 1 банкнота в 50 долл. + 1 банкнота в 20 долл. + 1 банкнота в 10 долл. = 3 банкноты.',
        { mode: 'mc', trap: 'Набор суммы наименьшим числом банкнот (нет купюры 30 долл.)' });
    }
  ];

  // =========================================================================
  // 12. MATH-P2-12-WEIGHT：天平比較與克（g）、公斤（kg）讀磅（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-12-WEIGHT'] = [
    function () { // T01 看天平傾斜判斷哪個較重（附 SVG）
      var leftHeavy = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Посмотрите на чашечные весы на рисунке. Что «тяжелее»: яблоко или груша?',
        leftHeavy ? 'Яблоко тяжелее' : 'Груша тяжелее',
        [leftHeavy ? 'Груша тяжелее' : 'Яблоко тяжелее', 'Оба весят одинаково', 'Невозможно сравнить'],
        'Сторона весов, которая «опускается», тяжелее, а та, что поднимается, — легче, поэтому ' + (leftHeavy ? 'яблоко' : 'Груша') + ' тяжелее.',
        { mode: 'mc', svg: H.SVG2.balanceCompare('яблоко', 'Груша', leftHeavy ? -1 : 1) });
    },
    function () { // T02 讀 1000 g 磅秤（每大格 100 g，附 SVG）
      var g = H.pick([200, 300, 400, 600, 700, 800]);
      return H.mkQ(1, 'Посмотрите на весы на рисунке (1 большое деление = 100 g). Сколько граммов (g) весит эта пачка печенья?',
        g + ' g', [(g + 100) + ' g', (g - 100) + ' g', (g / 10) + ' g'],
        'Стрелка указывает точно на ' + g + ' g。',
        { mode: 'fill', svg: H.SVG2.scale1kg(g) });
    },
    function () { // T03 1 公斤 ＝ 1000 克
      return H.mkQ(1, 'Сколько граммов (g) в 1 килограмме (kg)?',
        '1 000 г', ['100 г', '10 г', '500 г'],
        '1 кг = 1 000 г.', { mode: 'fill' });
    },
    function () { // T04 幾公斤化克
      var kg = H.ri(2, 8);
      return H.mkQ(1, kg + ' кг — это сколько граммов?',
        (kg * 1000) + ' г', [(kg * 100) + ' г', (kg * 10) + ' г', (kg + 1000) + ' г'],
        kg + ' × 1 000 = ' + (kg * 1000) + ' г.', { mode: 'fill' });
    },
    function () { // T05 選擇合適重量單位（克或公斤）
      var pack = H.pick([
        ['Пачка чипсов (около 60 ед.)', 'грамм (g)', 'килограмм (kg)', 'сантиметр (cm)', 'метр (m)'],
        ['Большой арбуз (около 4 ед.)', 'килограмм (kg)', 'грамм (g)', 'сантиметр (cm)', 'ч'],
        ['Одна монета (около 5 ед.)', 'грамм (g)', 'килограмм (kg)', 'метр (m)', 'литр (L)'],
        ['Вес ученика начальной школы (около 25 ед.)', 'килограмм (kg)', 'грамм (g)', 'сантиметр (cm)', 'миллилитр (mL)']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' ». Какая единица массы лучше всего подходит в скобках?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Для лёгких предметов используют граммы (g), а для тяжёлых предметов и массы тела человека — килограммы (kg).', { mode: 'mc' });
    },
    function () { // T06 天平平衡表示一樣重（附 SVG）
      return H.mkQ(1, 'Посмотрите на рисунок: чаши весов находятся в равновесии. На левой чаше лежит 1 апельсин, на правой — гиря 200 g. Сколько граммов весит этот апельсин?',
        '200 г', ['100 г', '400 г', '0 г'],
        'Весы в равновесии означают, что массы слева и справа равны, поэтому апельсин весит 200 г.',
        { mode: 'fill', svg: H.SVG2.balanceCompare('1 апельсин', '200 g', 0) });
    },
    function () { // T07 半公斤等於 500 克
      return H.mkQ(1, 'Сколько граммов в «полкилограмма»?',
        '500 г', ['50 г', '5 г', '250 г'],
        'Половина от 1 000 г равна 500 г.', { mode: 'fill' });
    },
    function () { // T08 兩包食物總重（克）
      var a = H.pick([250, 320, 450]), b = H.pick([180, 240, 350]), tot = a + b;
      return H.mkQ(1, 'Пачка печенья весит ' + a + ' г, а пачка арахиса — ' + b + ' г. Сколько граммов весят обе пачки вместе?',
        tot + ' г', [Math.abs(a - b) + ' г', (tot + 100) + ' г', (tot - 100) + ' г'],
        a + ' + ' + b + ' = ' + tot + ' г.', { mode: 'fill' });
    },
    function () { // T09 幾包 250 克（或 500 克）湊成 1 公斤
      var g = H.pick([250, 500]), cnt = 1000 / g;
      return H.mkQ(1, 'Одна пачка масла весит ' + g + ' г. Сколько таких пачек масла вместе весят ровно 1 кг?',
        cnt + ' пач.', [(cnt * 2) + ' пач.', (cnt + 1) + ' пач.', '10 пачек'],
        '1 кг = 1 000 г, ' + cnt + ' × ' + g + ' = 1 000 г.', { mode: 'fill' });
    },
    function () { // T10 1000 克減去用去的克數
      var use = H.pick([350, 450, 620, 740]), rem = 1000 - use;
      return H.mkQ(1, 'Из пачки сахара весом 1 кг для торта израсходовали ' + use + ' г. Сколько граммов сахара осталось?',
        rem + ' г', [(use - 100) + ' г', (rem + 100) + ' г', (1000 + use) + ' г'],
        '1 000 − ' + use + ' = ' + rem + ' г.', { mode: 'fill' });
    },
    function () { // T11 兩件物件重量相差
      var a = H.pick([650, 780, 840]), b = H.pick([320, 410, 490]), diff = a - b;
      return H.mkQ(1, 'В портфеле книга сказок весит ' + a + ' г, а тетрадь — ' + b + ' г. На сколько граммов книга сказок тяжелее тетради?',
        diff + ' г', [(a + b) + ' г', (diff + 100) + ' г', (diff - 10) + ' г'],
        a + ' − ' + b + ' = ' + diff + ' г.', { mode: 'fill' });
    },
    function () { // T12 比較 1 公斤與 950 克
      return H.mkQ(1, 'Сравните «1 кг» и «950 г». Что тяжелее и на сколько граммов?',
        '1 кг тяжелее, на 50 г', ['950 г тяжелее, на 949 г', 'Оба весят одинаково', '1 кг тяжелее, на 150 г'],
        '1 кг = 1 000 г > 950 г, тяжелее на 1 000 - 950 = 50 г.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 讀 1000 g 磅秤的「半格（50 g）」（附 SVG）
      var g = H.pick([250, 350, 550, 750]);
      return H.mkQ(2, 'Посмотри на весы на рисунке (1 большое деление означает 100 g, 1 маленькое деление — 50 g). Стрелка остановилась ровно посередине между двумя большими делениями. Сколько граммов весит эта связка бананов?',
        g + ' g', [(g - 50) + ' g', (g + 50) + ' g', (g - 45) + ' g'],
        'Каждое маленькое деление означает 50 g, стрелка указывает на ' + g + ' g (будь внимателен: не 5 g!).',
        { mode: 'fill', svg: H.SVG2.scale1kg(g), trap: 'Определение половины деления на весах (половина от 100 g — это 50 g)' });
    },
    function () { // T14 [陷阱] 1 公斤棉花 vs 1 000 克鐵塊（體積大不代表較重！）
      return H.mkQ(2, 'На две чаши весов положили «1 кг ваты» и «1 000 г железа». Что произойдёт с весами?',
        'Весы останутся в равновесии (масса одинаковая)', ['Чаша с железом опустится вниз', 'Чаша с ватой опустится вниз', 'Вата улетит вверх'],
        '1 кг = 1 000 г, массы абсолютно равны и не зависят от размера, объёма или материала!',
        { mode: 'mc', trap: 'Ошибочное суждение о массе по материалу или объёму' });
    },
    function () { // T15 [陷阱] 三物傳遞天平推理（甲比乙重、乙比丙重 → 誰最輕？）
      return H.mkQ(2, 'Фрукты взвесили на весах: яблоко тяжелее апельсина, а груша тяжелее яблока. Какой фрукт【самый лёгкий】? (Внимательно: спрашивается про самый лёгкий!)',
        'апельсин', ['яблоко', 'Груша', 'Невозможно сравнить'],
        'От самого тяжёлого к самому лёгкому: груша > яблоко > апельсин, поэтому «апельсин» самый лёгкий (не перепутай с самой тяжёлой грушей!).',
        { mode: 'mc', trap: 'Сравнение трёх предметов по цепочке с вопросом о самом лёгком' });
    },
    function () { // T16 [陷阱] 1 個大球 ＝ 3 個小球，天平一對多代換！
      var sm = H.pick([100, 150, 200]), big = sm * 3;
      return H.mkQ(2, 'Посмотри на рисунок: весы находятся в равновесии. Масса 1 ананаса равна массе 3 одинаковых лимонов. Если каждый лимон весит ' + sm + ' г, сколько граммов весит 1 ананас?',
        big + ' г', [sm + ' г', (sm * 2) + ' г', (sm + 3) + ' г'],
        sm + ' × 3 = ' + big + ' г.',
        { mode: 'fill', svg: H.SVG2.balanceCompare('1 ананас', '3 лимона', 0), trap: 'Равновесная замена на чашечных весах' });
    },
    function () { // T17 [陷阱] 連碗稱重求食物淨重（減空碗重！）
      var tot = H.pick([650, 750, 850]), bowl = 200, net = tot - bowl;
      return H.mkQ(2, 'Миска с виноградом на весах весит всего ' + tot + ' г. Известно, что пустая миска весит ' + bowl + ' г. Какова чистая масса винограда в граммах?',
        net + ' г', [(tot + bowl) + ' г', tot + ' г', (net - bowl) + ' г'],
        'Чистая масса = ' + tot + ' − ' + bowl + ' = ' + net + ' г.',
        { mode: 'fill', trap: 'Забыто вычитание массы пустой посуды при взвешивании' });
    },
    function () { // T18 [陷阱] 逆向比較（書包甲比乙重 300 g，知甲求乙）
      var a = 900, diff = 300, b = a - diff;
      return H.mkQ(2, 'Пакет A с фруктами весит ' + a + ' г, он «тяжелее» пакета B на ' + diff + ' г. Сколько граммов весит пакет B?',
        b + ' г', [(a + diff) + ' г', (b + 100) + ' г', (a - 100) + ' г'],
        'Пакет A тяжелее, значит, пакет B легче — используем вычитание: ' + a + ' − ' + diff + ' = ' + b + ' г.',
        { mode: 'fill', trap: 'Обратное сравнение: при слове «тяжелее» нужно вычитать' });
    },
    function () { // T19 [高階] 磅秤上放 4 個相同蘋果共重 800 g，求每個重幾克（列式應用題）
      var n = 4, each = H.pick([150, 200, 220]), tot = n * each;
      return H.mkQ(3, '(Текстовая задача с записью выражения) На весы положили ' + n + ' одинаковых по массе апельсинов, их общая масса составила ' + tot + ' г. Сколько граммов весит каждый апельсин?',
        each + ' г', [(tot * n) + ' г', (tot - n) + ' г', (each + 50) + ' г'],
        'Масса каждого апельсина = ' + tot + ' ÷ ' + n + ' = ' + each + ' г.',
        { mode: 'word', trap: 'Деление общей массы поровну для нахождения массы одного предмета' });
    },
    function () { // T20 [高階] 雙天平連環代換（1 瓜 ＝ 2 梨，1 梨 ＝ 3 桃 → 1 瓜 ＝ 6 桃！）
      return H.mkQ(3, '(Задача на сообразительность) На весах видно: 1 дыня весит столько же, сколько 2 груши, а 1 груша весит столько же, сколько 3 персика. Сколько персиков весят столько же, сколько 1 дыня?',
        '6 чисел', ['5 чисел', '3 раза', '4 числа'],
        '2 груши = 2 × 3 = 6 персиков, поэтому 1 дыня весит как 6 персиков (не складывай 2 + 3 = 5!).',
        { mode: 'mc', trap: 'Двойная замена на весах требует умножения, а не сложения' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ru'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 13. MATH-P2-13-ANGLES：角的大小、直角、銳角與鈍角（20 種題型，附角 SVG！）
  // =========================================================================
  B.P2['MATH-P2-13-ANGLES'] = [
    function () { // T01 辨認直角（附 SVG）
      return H.mkQ(1, 'Посмотри на рисунок: какой это угол?',
        'Прямой угол', ['Острый угол', 'Тупой угол', 'Развёрнутый угол'],
        'Две стороны перпендикулярны друг другу (точно совпадают с прямым углом угольника) — это прямой угол.',
        { mode: 'mc', svg: H.SVG2.angleShow(90, true) });
    },
    function () { // T02 辨認銳角（附 SVG）
      var deg = H.pick([35, 45, 55]);
      return H.mkQ(1, 'Посмотри на рисунок: этот угол меньше прямого. Как он называется?',
        'Острый угол', ['Прямой угол', 'Тупой угол', 'Кривая линия'],
        'Угол, который меньше прямого, называется «острый угол».',
        { mode: 'mc', svg: H.SVG2.angleShow(deg, false) });
    },
    function () { // T03 辨認鈍角（附 SVG）
      var deg = H.pick([120, 130, 140]);
      return H.mkQ(1, 'Посмотри на рисунок: этот угол больше прямого. Как он называется?',
        'Тупой угол', ['Острый угол', 'Прямой угол', 'Развёрнутый угол'],
        'Угол, который больше прямого (но ещё не развёрнут в прямую линию), называется «тупой угол».',
        { mode: 'mc', svg: H.SVG2.angleShow(deg, false) });
    },
    function () { // T04 角的組成要素
      return H.mkQ(1, 'Из чего состоит «угол»?',
        '1 вершина и 2 прямые стороны (луча)', ['2 вершины и 1 прямая сторона', '1 вершина и 2 кривые линии', '3 вершины и 3 прямые стороны'],
        'У каждого угла есть 1 вершина и выходящие из неё 2 прямые стороны.', { mode: 'mc' });
    },
    function () { // T05 銳角、直角、鈍角大小排序（全對才給分）
      return H.mkQ(1, 'Расположи «тупой угол, острый угол, прямой угол» в порядке【от меньшего к большему】(балл ставится только за полностью верный ответ):',
        'Острый угол < Прямой угол < Тупой угол', ['Прямой угол < Острый угол < Тупой угол', 'Тупой угол < Прямой угол < Острый угол', 'Острый угол < Тупой угол < Прямой угол'],
        'Острый угол меньше прямого, а тупой больше прямого, поэтому: острый угол < прямой угол < тупой угол.', { mode: 'mc' });
    },
    function () { // T06 鐘面 3 時正（或 9 時正）夾角是直角（附鐘面 SVG）
      var h = H.pick([3, 9]);
      return H.mkQ(1, 'Посмотри на циферблат часов на рисунке (' + h + ' ч ровно): какой меньший угол образуют часовая и минутная стрелки?',
        'Прямой угол', ['Острый угол', 'Тупой угол', 'Не является углом'],
        'В 3 ч ровно и в 9 ч ровно часовая и минутная стрелки перпендикулярны друг другу и образуют прямой угол!',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T07 鐘面 2 時正（或 1 時正）夾角是銳角（附 SVG）
      var h = H.pick([1, 2, 10, 11]);
      return H.mkQ(1, 'Посмотри на циферблат часов на рисунке (' + h + ' ч ровно): какой меньший угол образуют часовая и минутная стрелки?',
        'Острый угол', ['Прямой угол', 'Тупой угол', 'Круг'],
        'Угол меньше прямого угла (как в 3 ч ровно), поэтому это острый угол.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T08 鐘面 4 時正（或 5 時正）夾角是鈍角（附 SVG）
      var h = H.pick([4, 5, 7, 8]);
      return H.mkQ(1, 'Посмотри на циферблат часов на рисунке (' + h + ' ч ровно): какой меньший угол образуют часовая и минутная стрелки?',
        'Тупой угол', ['Острый угол', 'Прямой угол', 'Угла нет'],
        'Угол больше прямого угла (как в 3 ч ровно), поэтому это тупой угол.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T09 數長方形有多少個直角
      return H.mkQ(1, 'Сколько всего прямых углов у обложки прямоугольного учебника по математике?',
        '4 числа', ['2 монеты', '3 раза', '1 монета'],
        'Все четыре угла прямоугольника — прямые.', { mode: 'fill' });
    },
    function () { // T10 數三角尺上有幾個直角、幾個銳角
      return H.mkQ(1, 'Какие три угла у прямоугольного угольника из нашего пенала?',
        '1 прямой угол и 2 острых угла', ['Все 3 угла прямые', '1 прямой, 1 острый и 1 тупой угол', '2 прямых угла и 1 острый угол'],
        'У прямоугольного угольника всегда 1 прямой угол и 2 острых угла.', { mode: 'mc' });
    },
    function () { // T11 檢驗直角的方法
      return H.mkQ(1, 'Если под рукой нет транспортира, как точнее всего проверить, является ли угол «прямым»?',
        'Приложить прямой угол угольника (или прямой угол листа бумаги) и сравнить совпадение',
        ['Измерить линейкой длины обеих сторон', 'Угадать на глаз', 'Взвесить угол'],
        'Совместить вершину и обе стороны прямого угла угольника с углом: при полном совпадении угол прямой.', { mode: 'mc' });
    },
    function () { // T12 剪刀張開越大，角怎樣變化
      return H.mkQ(1, 'Если разводить лезвия ножниц всё шире и шире, как будет изменяться угол между ними?',
        'Будет становиться всё больше', ['Будет становиться всё меньше', 'Совсем не изменится', 'Превратится в кривую линию'],
        'Величина угла зависит от того, насколько широко «разведены» его стороны: чем шире они разведены, тем больше угол!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 角的大小與邊的長短「完全無關」！（頭號小二必考大伏！）
      return H.mkQ(2, 'Если каждую сторону острого угла продлить по линейке на 5 см, как изменится величина этого угла?',
        'Совсем не изменится', ['Увеличится', 'Уменьшится', 'Станет прямым углом'],
        'Величина угла зависит только от «раствора между сторонами» и совсем не зависит от длины сторон!',
        { mode: 'mc', trap: 'Ошибочное мнение, что чем длиннее стороны, тем больше угол' });
    },
    function () { // T14 [陷阱] 放大鏡看直角，直角仍是直角！（不會變鈍角！）
      return H.mkQ(2, 'Саша посмотрел на прямой угол в книге через «лупу с 5-кратным увеличением». Какой угол он увидел через лупу?',
        'По-прежнему прямой угол', ['Превратится в тупой угол', 'Станет равен 5 прямым углам', 'Превратится в острый угол'],
        'Лупа лишь делает линии толще и длиннее, но не меняет угол между сторонами, поэтому угол остаётся прямым!',
        { mode: 'mc', trap: 'Ошибочное мнение, что через лупу угол увеличивается' });
    },
    function () { // T15 [陷阱] 黑板的大直角 vs 三角尺的小直角比較
      return H.mkQ(2, 'Сравни «прямой угол большой классной доски» и «прямой угол маленького угольника в руках». Какой из этих углов больше?',
        'Оба прямых угла одинаковы', ['Прямой угол большой доски больше', 'Прямой угол маленького угольника больше', 'Невозможно сравнить'],
        'Все прямые углы в мире имеют совершенно одинаковую величину и равны между собой!',
        { mode: 'mc', trap: 'Все прямые углы равны' });
    },
    function () { // T16 [陷阱] 紅領巾（等腰鈍角三角形）有幾個銳角、幾個鈍角？
      return H.mkQ(2, 'Сколько самое большее тупых углов может быть среди 3 углов тупоугольного треугольника, и какие остальные углы?',
        'Только 1 тупой угол, остальные 2 — острые', ['Может быть 2 тупых угла', '1 тупой, 1 прямой и 1 острый угол', 'Все 3 угла тупые'],
        'В треугольнике может быть не более 1 тупого угла (или 1 прямого), а остальные 2 угла обязательно острые!',
        { mode: 'mc', trap: 'В треугольнике не более 1 тупого угла' });
    },
    function () { // T17 [陷阱] 鐘面 3 時 30 分「不是」直角！（是銳角！附 SVG）
      return H.mkQ(2, 'Посмотри на циферблат часов на рисунке: «3 ч 30 мин». Какой угол между часовой и минутной стрелками: прямой, острый или тупой? (Осторожно: часовая стрелка уже прошла отметку 3!)',
        'Острый угол', ['Прямой угол', 'Тупой угол', 'Развёрнутый угол'],
        'В 3 ч 30 мин часовая стрелка находится ровно посередине между 3 и 4, поэтому до минутной стрелки на 6 остаётся всего 2.5 больших деления (меньше 3 делений прямого угла) — значит, угол острый!',
        { mode: 'mc', svg: H.SVG2.clockFace(3, 30), trap: 'Ошибочное принятие угла в 3:30 за прямой (на самом деле он острый)' });
    },
    function () { // T18 [陷阱] 兩條曲邊圍成的尖口不是角！
      return H.mkQ(2, 'В какой из следующих фигур «нет» углов с точки зрения математики?',
        'Круг', ['Квадрат', 'Треугольник', 'Прямоугольник'],
        'Обе стороны угла должны быть «прямыми линиями», а у круга только кривая линия и нет прямых сторон, поэтому в нём нет углов.',
        { mode: 'mc', trap: 'Стороны угла должны быть прямыми' });
    },
    function () { // T19 [高階] 數組合角（從同一頂點畫出 3 條射線共有 3 個角！）
      return H.mkQ(3, '(Задача на сообразительность) Из одной вершины O проведены 3 луча в разных направлениях (как раскрытый веер с тремя спицами). Сколько всего углов можно насчитать на рисунке? (Не забудь посчитать и составной большой угол!)',
        '3 раза', ['2 монеты', '1 монета', '6 чисел'],
        '1 маленький угол слева + 1 маленький угол справа + 1 большой угол, образованный ими вместе = 2 + 1 = 3 угла!',
        { mode: 'mc', trap: 'При подсчёте углов забыт составной большой угол' });
    },
    function () { // T20 [高階] 長方形紙剪去一個角後剩下多少個直角？（3 個！）
      return H.mkQ(3, '(Задача на сообразительность) От прямоугольного листа цветной бумаги по прямой линии отрезали один угол (линия разреза не проходит через другие вершины). Сколько «прямых углов» осталось у получившегося пятиугольника?',
        '3 прямых угла (и ещё появилось 2 тупых угла)', ['4 прямых угла', '2 прямых угла', '5 прямых углов'],
        'Из 4 исходных прямых углов 1 отрезали — осталось 3 прямых угла, а на месте нового разреза образовались 2 тупых угла!',
        { mode: 'mc', trap: 'После отрезания одного угла прямоугольника остаётся 3 прямых угла' });
    }
  ];

  // =========================================================================
  // 14. MATH-P2-14-PERP：垂直線（20 種題型，附垂直線 SVG！）
  // =========================================================================
  B.P2['MATH-P2-14-PERP'] = [
    function () { // T01 辨認垂直線（附 SVG）
      return H.mkQ(1, 'Посмотри на рисунок: как называются эти две прямые, пересекающиеся под прямым углом?',
        'Перпендикулярные прямые (взаимно перпендикулярны)', ['Параллельные прямые', 'Кривая линия', 'Наклонные линии'],
        'Две прямые, пересекающиеся под прямым углом, называются взаимно перпендикулярными прямыми.',
        { mode: 'mc', svg: H.SVG2.perpFig('perp') });
    },
    function () { // T02 辨認非垂直的斜交線（附 SVG）
      return H.mkQ(1, 'Посмотри на две пересекающиеся прямые на рисунке: они взаимно перпендикулярны?',
        'Нет, потому что при их пересечении образуется не прямой угол', ['Да, любые пересекающиеся прямые обязательно перпендикулярны', 'Да, потому что обе линии прямые', 'Невозможно определить'],
        'При пересечении образуются острые и тупые углы, а не прямые, поэтому прямые не перпендикулярны!',
        { mode: 'mc', svg: H.SVG2.perpFig('slanted') });
    },
    function () { // T03 生活中的垂直線實例
      var good = H.pick(['Две соседние прямые стороны учебника по математике', 'Соседние горизонтальный и вертикальный края классной доски', 'Место пересечения горизонтальной и вертикальной перекладин креста', 'Две соседние стороны квадратной плитки']);
      return H.mkQ(1, 'Что из перечисленного лучше всего иллюстрирует «взаимно перпендикулярные линии»?',
        good, ['Два параллельных рельса прямого железнодорожного пути', 'Две стороны английской буквы «V»', 'Наклонные поручни по бокам горки'],
        good + ' пересекаются под прямым углом — это пара перпендикулярных прямых.', { mode: 'mc' });
    },
    function () { // T04 長方形有多少對互相垂直的相鄰邊
      return H.mkQ(1, 'Сколько пар перпендикулярных соседних сторон (то есть сколько прямых углов) всего у прямоугольника?',
        '4 пары', ['2 пары', '1 пара', '8 пар'],
        'У прямоугольника 4 прямых угла, каждому прямому углу соответствует 1 пара перпендикулярных соседних сторон — всего 4 пары.', { mode: 'fill' });
    },
    function () { // T05 辨認大寫字母中的垂直線
      var good = H.pick(['L', 'T', 'H', 'E', 'F']);
      return H.mkQ(1, 'Какая из следующих заглавных печатных латинских букв содержит «перпендикулярные отрезки»?',
        good, ['V', 'W', 'Z'],
        'Буква ' + good + ' имеет горизонтальный и вертикальный штрихи, которые перпендикулярны под прямым углом; у V, W и Z все углы острые.', { mode: 'mc' });
    },
    function () { // T06 漢字中的垂直線
      var good = H.pick(['Дес.', '工', '土', '王', '田']);
      return H.mkQ(1, 'Какой из следующих иероглифов (в стандартном печатном шрифте) содержит перпендикулярные черты?',
        good, ['чел.', '八', '入'],
        '"' + good + ' » — горизонтальная и вертикальная черты пересекаются под прямым углом и взаимно перпендикулярны.', { mode: 'mc' });
    },
    function () { // T07 畫垂直線的工具
      return H.mkQ(1, 'Какой инструмент лучше всего использовать, чтобы провести точный перпендикуляр через точку к прямой?',
        'Прямоугольный угольник', ['Циркуль', 'Ластик', 'Нить'],
        'Приложите одну сторону прямого угла угольника к данной прямой и проведите линию вдоль другой стороны прямого угла — получится перпендикулярная прямая.', { mode: 'mc' });
    },
    function () { // T08 直角記號的畫法
      return H.mkQ(1, 'Какой знак обычно рисуют на математических чертежах в месте пересечения двух прямых, чтобы показать, что они перпендикулярны?',
        'Маленький квадратик (знак прямого угла)', ['Кружок', 'Волнистая линия', 'Звёздочка'],
        'Если в угле пересечения нарисовать маленький квадратик (знак прямого угла), это означает, что прямые пересекаются под прямым углом и перпендикулярны.', { mode: 'mc' });
    },
    function () { // T09 兩條垂直線相交形成幾個直角（十字形）
      return H.mkQ(1, 'Две прямые пересекаются крестом (как «+») и перпендикулярны друг другу. Сколько всего прямых углов образуется вокруг точки пересечения?',
        '4 числа', ['1 монета', '2 монеты', '3 раза'],
        'При пересечении крестом все четыре угла прямые — всего 4!', { mode: 'fill' });
    },
    function () { // T10 T 字形垂直線形成幾個直角
      return H.mkQ(1, 'Горизонтальная и вертикальная черты латинской буквы «T» перпендикулярны. Сколько прямых углов в месте их пересечения?',
        '2 монеты', ['1 монета', '4 числа', '0 граней'],
        'В точке пересечения буквы «T» слева и справа по 1 прямому углу — всего 2 прямых угла.', { mode: 'fill' });
    },
    function () { // T11 L 字形垂直線形成幾個直角
      return H.mkQ(1, 'Вертикальная и нижняя горизонтальная черты латинской буквы «L» перпендикулярны. Сколько прямых углов в вершине угла?',
        '1 монета', ['2 монеты', '4 числа', '0 граней'],
        'У буквы «L» только 1 прямой угол с внутренней стороны.', { mode: 'fill' });
    },
    function () { // T12 等邊三角形有沒有垂直線
      return H.mkQ(1, 'Есть ли среди трёх сторон «равностороннего треугольника» перпендикулярные стороны?',
        'Нет (потому что все три угла острые)', ['Есть 1 пара', 'Есть 2 пары', 'Есть 3 пары'],
        'В равностороннем треугольнике нет прямых углов, поэтому нет и перпендикулярных сторон.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 斜著擺放的兩條直線也可以互相垂直！（頭號小二必考大伏！附 SVG）
      return H.mkQ(2, 'Посмотрите на рисунок: эти две наклонно расположенные прямые пересекаются под прямым углом. Являются ли они «перпендикулярными прямыми»?',
        'Да, если прямые пересекаются под прямым углом, они перпендикулярны, не обязательно одна горизонтальна, а другая вертикальна',
        ['Нет, перпендикулярные прямые должны быть одна горизонтальной, а другая вертикальной', 'Нет, потому что линии наклонные', 'Их можно считать только острыми линиями'],
        '«Перпендикулярность» означает, что угол между двумя прямыми равен прямому углу (90°); даже если повернуть всю фигуру под наклоном, прямые всё равно остаются перпендикулярными!',
        { mode: 'mc', svg: H.SVG2.perpFig('tiltedPerp'), trap: 'Ошибочно считать наклонённые перпендикулярные прямые неперпендикулярными' });
    },
    function () { // T14 [陷阱] 兩條線目前沒碰到，延長後垂直相交也是垂直線概念
      return H.mkQ(2, 'Квадрат разделён двумя пересекающимися диагоналями на четыре части. Как расположены «две диагонали» квадрата относительно друг друга?',
        'Взаимно перпендикулярны (пересекаются, образуя 4 прямых угла)', ['Параллельны друг другу', 'Не пересекаются', 'Пересекаются под тупым углом'],
        'Две диагонали квадрата пересекаются в центре под прямым углом (перпендикулярны)!',
        { mode: 'mc', trap: 'Диагонали квадрата взаимно перпендикулярны' });
    },
    function () { // T15 [陷阱] 點到直線的最短距離是「垂直線段」！（過馬路走直線）
      return H.mkQ(2, 'Маша стоит в 3 м от прямого края бассейна. По какому пути ей нужно идти, чтобы дойти до края бассейна «кратчайшим путём»?',
        'Идти по прямой, перпендикулярной краю бассейна', ['Идти наискосок влево', 'Идти наискосок вправо', 'Идти по кривой дорожке'],
        'Среди всех отрезков от точки до прямой «перпендикулярный отрезок — самый короткий»!',
        { mode: 'mc', trap: 'Перпендикуляр от точки до прямой — кратчайшее расстояние' });
    },
    function () { // T16 [陷阱] 字母「H」裏共有多少個直角（4 個！）
      return H.mkQ(2, 'В печатной заглавной букве «H» средняя горизонтальная перекладина перпендикулярна левой и правой вертикальным линиям. Сколько всего прямых углов образуется?',
        '4 числа', ['2 монеты', '1 монета', '8 углов'],
        'У левого пересечения сверху и снизу по 1 прямому углу (2 угла), у правого пересечения сверху и снизу по 1 прямому углу (2 угла) — всего 4 прямых угла!',
        { mode: 'fill', trap: 'При подсчёте прямых углов в букве H легко пропустить углы с верхней и нижней сторон' });
    },
    function () { // T17 [陷阱] 過直線外一點能畫多少條垂直線？（只能畫 1 條！）
      return H.mkQ(2, 'Сколько максимум перпендикулярных прямых можно провести к данной прямой через точку P, не лежащую на этой прямой?',
        'Можно провести только 1', ['Можно провести 2', 'Можно провести бесконечно много', 'Нельзя провести ни одной'],
        'Через точку вне прямой можно провести ровно 1 прямую, перпендикулярную данной прямой!',
        { mode: 'mc', trap: 'Через точку вне прямой проходит только 1 перпендикуляр' });
    },
    function () { // T18 [陷阱] 垂直是「互相」的（不能只說一條線是垂直線）
      return H.mkQ(2, 'Прямая A и прямая B пересекаются под прямым углом. Какое утверждение наиболее верно?',
        'Прямая A перпендикулярна прямой B, и прямая B также перпендикулярна прямой A (они взаимно перпендикулярны)',
        ['Только прямая A является перпендикулярной, а прямая B — нет', 'Только горизонтальная линия называется перпендикулярной', 'Две прямые параллельны друг другу'],
        'Перпендикулярность — это «взаимное» отношение между двумя прямыми; нельзя назвать перпендикулярной только одну из них.',
        { mode: 'mc', trap: 'Отношение перпендикулярности взаимно и симметрично' });
    },
    function () { // T19 [高階] 漢字「田」字格共有多少個小直角？（思考題）
      return H.mkQ(3, '(Задача на смекалку) Начертите по линейке сетку 2×2 (как иероглиф «田»), состоящую из 4 маленьких квадратов. Сколько всего прямых углов (90°) содержат эти 4 маленьких квадрата? (У каждого маленького квадрата 4 угла)',
        '16 углов', ['4 числа', '8 углов', '12 чисел'],
        'Внутри каждого маленького квадрата 4 прямых угла, 4 × 4 = 16 прямых углов!',
        { mode: 'fill', trap: 'В сетке 2×2 всего 4 × 4 = 16 внутренних прямых углов' });
    },
    function () { // T20 [高階] 兩條垂直線與第三條線構成直角三角形
      return H.mkQ(3, '(Задача на смекалку) Начертите на бумаге два перпендикулярных отрезка AB и BC (пересекающихся в точке B), а затем соедините точки A и C прямой линией. Какая фигура получится?',
        'Прямоугольный треугольник', ['Квадрат', 'Прямоугольник', 'Равносторонний треугольник'],
        'Три прямых отрезка образуют треугольник, а угол B — прямой, значит обязательно получится прямоугольный треугольник!',
        { mode: 'mc', trap: 'Соединение концов двух перпендикулярных отрезков образует прямоугольный треугольник' });
    }
  ];

  // =========================================================================
  // 15. MATH-P2-15-QUADS：正方形與長方形的邊角特性（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-15-QUADS'] = [
    function () { // T01 正方形的核心特性
      return H.mkQ(1, 'Какое из следующих описаний «квадрата» полностью верно?',
        'Все четыре стороны равны по длине, и все четыре угла прямые',
        ['Только две противоположные стороны равны, и все четыре угла прямые', 'Четыре стороны равны, но нет прямых углов', 'Только три угла прямые'],
        'Для квадрата одновременно выполняются два условия: все 4 стороны равны + все 4 угла прямые.', { mode: 'mc' });
    },
    function () { // T02 長方形的核心特性
      return H.mkQ(1, 'Какое из следующих описаний «прямоугольника» является «верным»?',
        'Противоположные стороны равны по длине, и все четыре угла прямые',
        ['Все четыре стороны обязательно равны', 'Только два угла прямые', 'Нет параллельных сторон'],
        'У прямоугольника обе пары противоположных сторон равны, и все четыре угла прямые.', { mode: 'mc' });
    },
    function () { // T03 已知正方形一邊求另外三邊
      var s = H.ri(5, 16);
      return H.mkQ(1, 'Одна сторона квадрата равна ' + s + ' cm. Чему равна длина каждой из трёх других сторон (в cm)?',
        'Все по ' + s + ' cm', ['Все по ' + (s * 2) + ' cm', 'Невозможно узнать', 'Соответственно ' + s + ', ' + (s + 2) + ', ' + (s + 2) + ' cm'],
        'У квадрата все четыре стороны равны, поэтому каждая равна ' + s + ' cm。', { mode: 'mc' });
    },
    function () { // T04 已知長方形長與闊求另外兩邊
      var L = H.ri(9, 18), W = H.ri(4, 8);
      return H.mkQ(1, 'У прямоугольника верхняя сторона равна ' + L + ' cm, а левая сторона — ' + W + ' cm. Чему равны его нижняя и правая стороны (в cm)?',
        'Нижняя ' + L + ' cm, правая ' + W + ' cm',
        ['Нижняя ' + W + ' cm, правая ' + L + ' cm', 'Обе по ' + L + ' cm', 'Обе по ' + W + ' cm'],
        'У прямоугольника противоположные стороны равны: нижняя = верхняя = ' + L + ' cm, правая = левая = ' + W + ' cm。', { mode: 'mc' });
    },
    function () { // T05 正方形與長方形的相同點
      return H.mkQ(1, 'Что «общего» у квадрата и прямоугольника?',
        'У обоих 4 прямые стороны, противоположные стороны равны, и все 4 угла прямые',
        ['Все 4 стороны обязательно равны', 'У обоих только 2 прямых угла', 'Ни один из них не является четырёхугольником'],
        'Оба являются четырёхугольниками, имеют 4 прямых угла, а противоположные стороны равны и параллельны.', { mode: 'mc' });
    },
    function () { // T06 選飲管砌長方形
      return H.mkQ(1, 'Какой набор из 4 трубочек нужно выбрать, чтобы сложить из них «прямоугольник»?',
        '5 cm, 5 cm, 8 cm, 8 cm', ['5 cm, 6 cm, 7 cm, 8 cm', '4 cm, 4 cm, 4 cm, 7 cm', '3 cm, 5 cm, 8 cm, 8 cm'],
        'У прямоугольника противоположные стороны равны, поэтому нужны две пары одинаковых трубочек (5, 5 и 8, 8).', { mode: 'mc' });
    },
    function () { // T07 選飲管砌正方形
      return H.mkQ(1, 'Чтобы сложить квадрат из 4 трубочек, какими должны быть их длины?',
        'Все 4 трубочки одинаковой длины', ['2 длинные и 2 короткие', '3 одинаковые и 1 другая', 'Все 4 разной длины'],
        'Все четыре стороны квадрата должны быть одинаковой длины.', { mode: 'mc' });
    },
    function () { // T08 正方形四邊總長（周界概念預熱）
      var s = H.ri(4, 9);
      return H.mkQ(1, 'Чтобы сделать из проволоки квадрат со стороной ' + s + ' cm, сколько всего cm проволоки потребуется?',
        (s * 4) + ' cm', [(s * 2) + ' cm', (s + 4) + ' cm', (s * 3) + ' cm'],
        'Четыре стороны равны: ' + s + ' × 4 = ' + (s * 4) + ' cm。', { mode: 'fill' });
    },
    function () { // T09 長方形四邊總長
      var L = H.ri(7, 12), W = H.ri(3, 6), tot = L + L + W + W;
      return H.mkQ(1, 'Длина прямоугольной карточки ' + L + ' cm, ширина ' + W + ' cm. Чему равна сумма длин всех четырёх её сторон (в cm)?',
        tot + ' cm', [(L + W) + ' cm', (L * W) + ' cm', (2 * L + W) + ' cm'],
        L + ' + ' + W + ' + ' + L + ' + ' + W + ' = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T10 釘板圍正方形（每邊格數相同）
      var g = H.ri(3, 6);
      return H.mkQ(1, 'На квадратной точечной доске строят квадрат. Если верхняя сторона занимает ' + g + ' кл., то сколько клеток должна занимать левая сторона?',
        g + ' кл.', [(g * 2) + ' кл.', (g - 1) + ' кл.', (g + 1) + ' кл.'],
        'У квадрата все стороны равны, поэтому каждая сторона занимает ' + g + ' кл.', { mode: 'fill' });
    },
    function () { // T11 四邊形基本邊與頂點數
      return H.mkQ(1, 'Сколько прямых сторон и сколько вершин обязательно есть у любого четырёхугольника?',
        '4 прямые стороны, 4 вершины', ['3 прямые стороны, 3 вершины', '4 прямые стороны, 2 вершины', '5 прямых сторон, 5 вершин'],
        'Четырёхугольник по самому названию имеет 4 прямые стороны и 4 угла (вершины).', { mode: 'mc' });
    },
    function () { // T12 兩個相同正方形並排拼成甚麼圖形
      return H.mkQ(1, 'Если сложить рядом вплотную два одинаковых квадрата, какая фигура получится?',
        'Прямоугольник', ['Квадрат', 'Треугольник', 'Круг'],
        'После прикладывания длина удваивается, ширина остаётся прежней, а все четыре угла остаются прямыми — получается прямоугольник!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 香港集合包含定義：正方形是特殊的長方形！（核心必考！）
      return H.mkQ(2, 'Согласно школьной классификации четырёхугольников (Гонконг, начальная школа), какое утверждение «верно»?',
        'Квадрат — это особый вид прямоугольника (квадрат относится к прямоугольникам)',
        ['Квадрат не относится к прямоугольникам', 'Все прямоугольники являются квадратами', 'Прямоугольник не является четырёхугольником'],
        'Прямоугольник определяется как «четырёхугольник, у которого все углы прямые, а противоположные стороны равны». Квадрат полностью соответствует этому условию, поэтому квадрат — это особый вид прямоугольника!',
        { mode: 'mc', trap: 'Определение через включение множеств (Гонконг): квадрат относится к прямоугольникам' });
    },
    function () { // T14 [陷阱] 旋轉 45° 斜放的正方形「仍然是正方形」（不是變了菱形就不是正方形！）
      return H.mkQ(2, 'Если повернуть квадратный лист бумаги на 45° и положить острым углом вверх (как ромб), останется ли он квадратом?',
        'Всё равно остаётся квадратом (при повороте форма фигуры не меняется)',
        ['Нет, он превратился в треугольник', 'Нет, квадрат должен лежать ровно', 'Превратился в фигуру без прямых углов'],
        'Поворот не меняет длины сторон и прямые углы! У него по-прежнему все стороны равны и все углы прямые, значит, это всё ещё квадрат!',
        { mode: 'mc', trap: 'Квадрат, повёрнутый на 45°, остаётся квадратом' });
    },
    function () { // T15 [陷阱] 從長方形紙剪出「最大」正方形，邊長等於長方形的「闊」！
      var L = H.ri(11, 18), W = H.ri(6, 10);
      return H.mkQ(2, 'Из прямоугольного листа бумаги размером ' + L + ' cm, ширина ' + W + ' cm вырезали «самый большой квадрат». Чему равна сторона этого квадрата в cm?',
        W + ' cm', [L + ' cm', (L - W) + ' cm', Math.round((L + W) / 2) + ' cm'],
        'У квадрата все стороны равны, поэтому за сторону можно взять только более короткую «ширину»: ' + W + ' cm (если взять ' + L + ' cm, ширины листа не хватит!).',
        { mode: 'fill', trap: 'Вырезание наибольшего квадрата из прямоугольника: сторона равна ширине' });
    },
    function () { // T16 [陷阱] 承上：剪去最大正方形後，餘下的長方形長與闊是多少？
      var L = 14, W = 9; // 餘下 9 cm × 5 cm！
      return H.mkQ(2, 'Из прямоугольного листа бумаги размером ' + L + ' cm, ширина ' + W + ' cm вырезали самый большой квадрат (со стороной ' + W + ' cm). Чему равны длина и ширина оставшегося маленького прямоугольника в cm?',
        W + ' cm и ' + (L - W) + ' cm',
        [L + ' cm и ' + (L - W) + ' cm', (L - W) + ' cm и ' + (L - W) + ' cm', W + ' cm и ' + W + ' cm'],
        'Из исходной длины ' + L + ' cm вычитаем ' + W + ' cm, остаётся ' + (L - W) + ' cm, а другая сторона по-прежнему равна ' + W + ' cm!',
        { mode: 'mc', trap: 'Размеры оставшегося прямоугольника после вырезания наибольшего квадрата' });
    },
    function () { // T17 [陷阱] 最少用多少個相同的正方形才能拼成一個「更大」的正方形？（4 個，不是 2 個！）
      return H.mkQ(2, 'Какое наименьшее количество одинаковых маленьких квадратных карточек понадобится, чтобы без наложений сложить из них «больший квадрат»?',
        '4 карточки (2 × 2)', ['2 карточки', '3 карточки', '6 карточек'],
        'Из 2 карточек получается прямоугольник, из 3 — уголок или полоска; чтобы сложить больший квадрат, нужно минимум 2 × 2 = 4 карточки!',
        { mode: 'mc', trap: 'Для сложения большего квадрата нужно минимум 4 (а не 2)' });
    },
    function () { // T18 [陷阱] 已知四邊總長求正方形邊長
      var s = H.ri(6, 12), tot = s * 4;
      return H.mkQ(2, 'Верёвкой длиной ' + tot + ' см ровно выложили квадрат. Чему равна сторона этого квадрата в см?',
        s + ' см', [(tot / 2) + ' см', (tot - 4) + ' см', (s + 2) + ' см'],
        'У квадрата все 4 стороны равны: ' + tot + ' ÷ 4 = ' + s + ' см.',
        { mode: 'fill', trap: 'Нахождение стороны квадрата по периметру' });
    },
    function () { // T19 [高階] 數「田」字格內共有多少個正方形（4 小 ＋ 1 大 ＝ 5 個！）
      return H.mkQ(3, '(Задача на смекалку) Из 4 одинаковых маленьких квадратов сложили квадрат 2 × 2 (в виде решётки из 4 клеток). Сколько всего квадратов можно насчитать на всём рисунке? (Не забудьте про большой внешний квадрат!)',
        '5 чисел', ['4 числа', '6 чисел', '8 углов'],
        '4 маленьких квадрата + 1 большой внешний квадрат = 5 квадратов!',
        { mode: 'fill', trap: 'При подсчёте составных фигур забыли посчитать большой внешний квадрат' });
    },
    function () { // T20 [高階] 數 3 格並排長條中共有多少個長方形（3＋2＋1 ＝ 6 個！）
      return H.mkQ(3, '(Задача на смекалку) 3 маленьких прямоугольника приставили друг к другу в ряд по горизонтали в одну полоску (как 3 сцепленных вагона поезда). Сколько всего больших и маленьких прямоугольников можно насчитать на рисунке?',
        '6 чисел', ['3 раза', '4 числа', '5 чисел'],
        'Из 1 части — 3, из 2 частей — 2, из 3 частей — 1 большой прямоугольник: 3 + 2 + 1 = 6 прямоугольников!',
        { mode: 'fill', trap: 'При подсчёте прямоугольников забыли объединения из 2 и 3 частей' });
    }
  ];

  // =========================================================================
  // 16. MATH-P2-16-COMPASS：四個主要方向（東、南、西、北，20 種題型）
  // =========================================================================
  function genMap2() {
    var ps = H.pickN(['Школа', 'Парк', 'Торговый центр', 'Бассейн', 'Библиотека', 'Станция', 'Почта', 'Беседка'], 5);
    return { N: ps[0], S: ps[1], E: ps[2], W: ps[3], C: ps[4], svg: H.SVG2.compass4(ps[0], ps[1], ps[2], ps[3], ps[4]) };
  }

  B.P2['MATH-P2-16-COMPASS'] = [
    function () { // T01 看十字地圖讀北方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Посмотрите на рисунок: « ' + m.N + ' » стоит от « ' + m.C + ' » — в каком направлении?',
        'север', ['юг', 'восток', 'запад'],
        'Стрелка направления показывает, что север сверху, ' + m.N + ' Между днями: ' + m.C + ' — сверху, то есть на севере.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 看十字地圖讀南方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Посмотрите на рисунок: « ' + m.S + ' » стоит от « ' + m.C + ' » — в каком направлении?',
        'юг', ['север', 'восток', 'запад'],
        'Север сверху, юг снизу, ' + m.S + ' Между днями: ' + m.C + ' — снизу, то есть на юге.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 看十字地圖讀東方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Посмотрите на рисунок: « ' + m.E + ' » стоит от « ' + m.C + ' » — в каком направлении?',
        'восток', ['запад', 'север', 'юг'],
        'Запад слева, восток справа, ' + m.E + ' Между днями: ' + m.C + ' — справа, то есть на востоке.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T04 看十字地圖讀西方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Посмотрите на рисунок: « ' + m.W + ' » стоит от « ' + m.C + ' » — в каком направлении?',
        'запад', ['восток', 'север', 'юг'],
        'Запад слева, восток справа, ' + m.W + ' Между днями: ' + m.C + ' — слева, то есть на западе.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T05 給方向找地點（附 SVG）
      var m = genMap2();
      var pack = H.pick([['север', m.N], ['юг', m.S], ['восток', m.E], ['запад', m.W]]);
      var bads = [m.N, m.S, m.E, m.W].filter(function (x) { return x !== pack[1]; });
      return H.mkQ(1, 'Посмотрите на рисунок: какое место находится от « ' + m.C + '"【' + pack[0] + ' 】?',
        pack[1], bads,
        'Если посмотреть от ' + m.C + ' в сторону ' + pack[0] + ', там как раз ' + pack[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T06 太陽升起與落下方向
      return H.mkQ(1, 'В какой стороне света солнце встаёт каждое утро? В какой стороне света оно садится вечером?',
        'Встаёт на востоке, садится на западе', ['Встаёт на западе, садится на востоке', 'Встаёт на севере, садится на юге', 'Встаёт на юге, садится на севере'],
        'Солнце встаёт на востоке, а садится на западе.', { mode: 'mc' });
    },
    function () { // T07 東與西相對、南與北相對
      var pack = H.pick([['восток', 'запад'], ['запад', 'восток'], ['север', 'юг'], ['юг', 'север']]);
      return H.mkQ(1, 'Какое направление прямо противоположно направлению « ' + pack[0] + ' »?',
        pack[1], [pack[0], pack[0] === 'восток' || pack[0] === 'запад' ? 'север' : 'восток', pack[0] === 'восток' || pack[0] === 'запад' ? 'юг' : 'запад'],
        'Восток противоположен западу, а юг — северу.', { mode: 'mc' });
    },
    function () { // T08 面向北方時的左右前後
      return H.mkQ(1, 'Когда вы стоите лицом на «север», какие три направления находятся у вас за спиной, слева и справа?',
        'За спиной юг, слева запад, справа восток',
        ['За спиной юг, слева восток, справа запад', 'За спиной восток, слева запад, справа юг', 'За спиной запад, слева юг, справа восток'],
        'Когда стоишь лицом на север: впереди — север, за спиной — юг, слева — запад, справа — восток.', { mode: 'mc' });
    },
    function () { // T09 面向東方時的左右前後
      return H.mkQ(1, 'Утром Саша стоит лицом к восходящему солнцу (на восток). Какое направление у него за спиной?',
        'запад', ['восток', 'север', 'юг'],
        'Если стоять лицом на восток, за спиной обязательно будет противоположный запад.', { mode: 'mc' });
    },
    function () { // T10 順時針四方向順序
      return H.mkQ(1, 'Какие стороны света по очереди проходят на компасе, начиная с «севера» «по часовой стрелке»?',
        'Север → Восток → Юг → Запад', ['Север → Запад → Юг → Восток', 'Север → Юг → Восток → Запад', 'Восток → Север → Запад → Юг'],
        'Порядок по часовой стрелке: «Север, Восток, Юг, Запад».', { mode: 'mc' });
    },
    function () { // T11 辨別指南針工具用途
      return H.mkQ(1, 'Если заблудиться в походе, какой прибор поможет определить стороны света (восток, юг, запад, север)?',
        'Компас', ['Линейка', 'Весы', 'Мерный стакан'],
        'Компас использует магнитное поле Земли, чтобы указывать направление север–юг.', { mode: 'mc' });
    },
    function () { // T12 由南走到北（經過中心，附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Посмотрите на рисунок: Аня вышла из « ' + m.S + ' », прошла через « ' + m.C + ' » и дошла до « ' + m.N + ' ». В каком направлении она всё время шла?',
        'север', ['юг', 'восток', 'запад'],
        'Движение прямо снизу вверх — это направление на север.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 參考點互換：「A 在 B 的東方 → B 在 A 的哪一方？」
      var pl = H.pickTwo(H.PLACES);
      return H.mkQ(2, pl[0] + ' Между днями: ' + pl[1] + ' к востоку. Тогда ' + pl[1] + ' Между днями: ' + pl[0] + ' — в каком направлении?',
        'запад', ['восток', 'север', 'юг'],
        'Если поменять местами точки отсчёта, направление становится противоположным: ' + pl[1] + ' Между днями: ' + pl[0] + ' — к западу!',
        { mode: 'mc', trap: 'При смене точки отсчёта направление меняется на противоположное' });
    },
    function () { // T14 [陷阱] 面向「南方」時，左面是東方、右面是西方！（勿套用左西右東！）
      return H.mkQ(2, 'Маша стоит лицом на «юг». Какое направление находится у неё 【справа】? (Осторожно, не перепутайте с востоком!)',
        'запад', ['восток', 'север', 'юг'],
        'Когда стоишь лицом на юг, тело развёрнуто на пол-оборота: слева становится восток, а справа — запад!',
        { mode: 'mc', trap: 'При положении лицом на юг право и лево меняются местами' });
    },
    function () { // T15 [陷阱] 面向「西方」時，右面是北方！
      return H.mkQ(2, 'Вечером Дима стоит лицом к заходящему солнцу (на запад). Какое направление находится у него 【справа】?',
        'север', ['юг', 'восток', 'запад'],
        'Если стоять лицом на запад, то по часовой стрелке запад → север, значит справа как раз север!',
        { mode: 'mc', trap: 'Когда стоишь лицом на запад, справа находится север' });
    },
    function () { // T16 [陷阱] 非中心參考點問答（「中心在東邊建築的哪一方」，附 SVG）
      var m = genMap2();
      return H.mkQ(2, 'Посмотрите на рисунок: « ' + m.C + ' » стоит от « ' + m.E + ' » — в каком направлении? (Внимание: смотрите от точки « ' + m.E + ' »!)',
        'запад', ['восток', 'север', 'юг'],
        'Стоя у ' + m.E + ' и глядя на ' + m.C + ' — слева, то есть на западе!',
        { mode: 'mc', svg: m.svg, trap: 'Точка отсчёта не находится в центре рисунка' });
    },
    function () { // T17 [陷阱] 兩步路線（先向西、再向南，附 SVG）
      var m = genMap2();
      return H.mkQ(2, 'Посмотрите на рисунок: Саша от « ' + m.E + ' » сначала пошёл к « ' + m.C + ' », а затем к « ' + m.S + ' ». В каких двух направлениях он шёл по очереди?',
        'Сначала на запад, затем на юг', ['Сначала на восток, затем на юг', 'Сначала на запад, затем на север', 'Сначала на юг, затем на запад'],
        m.E + ' → ' + m.C + ' — это влево (на запад), ' + m.C + ' → ' + m.S + ' — это вниз (на юг).',
        { mode: 'mc', svg: m.svg, trap: 'Определение двух последовательных направлений' });
    },
    function () { // T18 [陷阱] 吹「北風」是從北方吹向南方！
      return H.mkQ(2, 'Зимой дует «северный ветер» (ветер дует с севера). В какую сторону будет развеваться флаг на школьном дворе?',
        'юг', ['север', 'восток', 'запад'],
        'Северный ветер дует с севера на юг, поэтому флаг будет развеваться на юг!',
        { mode: 'mc', trap: 'Направление ветра показывает, откуда он дует; флаг развевается в противоположную сторону' });
    },
    function () { // T19 [高階] 根據線索排列四座建築位置（推理題）
      return H.mkQ(3, '(Логическая задача) Четыре магазина расположены в один ряд с запада на восток: пекарня — к западу от книжного магазина, магазин игрушек — к востоку от книжного магазина, цветочный магазин — к западу от пекарни. Какой магазин находится 【западнее всех】?',
        'Цветочный магазин', ['Булочная', 'Книжный магазин', 'Магазин игрушек'],
        'С запада на восток: цветочный магазин → пекарня → книжный магазин → магазин игрушек. Западнее всех — цветочный магазин!',
        { mode: 'mc', trap: 'Расположение в ряд с запада на восток по нескольким условиям' });
    },
    function () { // T20 [高階] 兩次連續轉向定位
      return H.mkQ(3, '(Задача на смекалку) Саша сначала стоял лицом на «север». Сначала он «повернулся направо», а потом «повернулся кругом». В какую сторону он смотрит в итоге?',
        'запад', ['восток', 'юг', 'север'],
        'Лицом на север → поворот направо, теперь на «восток» → поворот кругом (в противоположную сторону), теперь на «запад»!',
        { mode: 'mc', trap: 'Поворот направо, а затем кругом' });
    }
  ];

  // =========================================================================
  // 17. MATH-P2-17-PICTO：象形圖（一格代表 1，20 種題型，全數附零劇透 SVG！）
  // =========================================================================
  function genPicto() {
    var cats = H.pickN(['яблоко', 'апельсин', 'Банан', 'Виноград', 'Арбуз', 'Клубника'], 4);
    var vals = H.shuffle([3, 5, 6, 8]);
    return { cats: cats, vals: vals, svg: H.SVG2.pictoChart(cats, vals, 'чел.') };
  }

  B.P2['MATH-P2-17-PICTO'] = [
    function () { // T01 點數單項數量（附 SVG）
      var p = genPicto(), idx = H.ri(0, 3);
      return H.mkQ(1, 'Посмотрите на пиктограмму (каждый ● обозначает 1 человека). Сколько человек любят « ' + p.cats[idx] + ' »?',
        p.vals[idx] + ' чел.', [(p.vals[idx] + 1) + ' чел.', (p.vals[idx] - 1) + ' чел.', (p.vals[idx] + 2) + ' чел.'],
        'Посчитайте кружки в строке « ' + p.cats[idx] + ' »: всего ' + p.vals[idx] + ' шт. = ' + p.vals[idx] + ' чел.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T02 找出最多人喜歡的項目（SVG）
      var p = genPicto(), mx = Math.max.apply(null, p.vals), idx = p.vals.indexOf(mx);
      return H.mkQ(1, 'Посмотрите на пиктограмму: какой фрукт самый популярный среди учеников?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        p.cats[idx] + ' : всего ' + mx + ' ● — это больше всего среди четырёх вариантов.',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T03 找出最少人喜歡的項目（SVG）
      var p = genPicto(), mn = Math.min.apply(null, p.vals), idx = p.vals.indexOf(mn);
      return H.mkQ(1, 'Посмотрите на пиктограмму: какой фрукт нравится ученикам меньше всего?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        p.cats[idx] + ' : всего ' + mn + ' ● — это меньше всего среди четырёх вариантов.',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T04 最多與最少相差多少人（SVG）
      var p = genPicto(), mx = Math.max.apply(null, p.vals), mn = Math.min.apply(null, p.vals);
      return H.mkQ(1, 'По рисунку: на сколько человек больше любят самый популярный фрукт, чем самый непопулярный?',
        (mx - mn) + ' чел.', [(mx + mn) + ' чел.', mx + ' чел.', mn + ' чел.'],
        mx + ' − ' + mn + ' = ' + (mx - mn) + ' чел.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T05 計算全部總人數（SVG）
      var p = genPicto(), tot = p.vals[0] + p.vals[1] + p.vals[2] + p.vals[3];
      return H.mkQ(1, 'По рисунку: сколько 【всего】 учеников было опрошено в этом исследовании?',
        tot + ' чел.', [(tot - 2) + ' чел.', (tot + 2) + ' чел.', (tot - p.vals[0]) + ' чел.'],
        p.vals.join(' + ') + ' = ' + tot + ' чел.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T06 兩指定項目合共人數（SVG）
      var p = genPicto(), sum = p.vals[0] + p.vals[1];
      return H.mkQ(1, 'По рисунку: сколько всего учеников любят « ' + p.cats[0] + ' » и « ' + p.cats[1] + ' » вместе?',
        sum + ' чел.', [Math.abs(p.vals[0] - p.vals[1]) + ' чел.', (sum + 1) + ' чел.', (p.vals[2] + p.vals[3]) + ' чел.'],
        p.vals[0] + ' + ' + p.vals[1] + ' = ' + sum + ' чел.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T07 兩指定項目相差人數（SVG）
      var p = genPicto(), diff = Math.abs(p.vals[1] - p.vals[2]);
      return H.mkQ(1, 'По рисунку: сколько всего учеников любят « ' + p.cats[1] + ' » и « ' + p.cats[2] + ' » различается количество любителей?',
        diff + ' чел.', [(p.vals[1] + p.vals[2]) + ' чел.', (diff + 1) + ' чел.', Math.max(p.vals[1], p.vals[2]) + ' чел.'],
        Math.max(p.vals[1], p.vals[2]) + ' − ' + Math.min(p.vals[1], p.vals[2]) + ' = ' + diff + ' чел.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T08 找出第 2 受歡迎的項目（SVG）
      var p = genPicto(), sorted = p.vals.slice().sort(function (a, b) { return b - a; });
      var secondV = sorted[1], idx = p.vals.indexOf(secondV);
      return H.mkQ(1, 'По рисунку: какой фрукт занимает «2-е место» по популярности?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        'От большего к меньшему: 8, 6, 5, 3; на 2-м месте (6 человек) — ' + p.cats[idx] + '。',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T09 象形圖繪製規則常識
      return H.mkQ(1, 'Почему при рисовании «пиктограммы» все значки и расстояния между ними должны быть одинакового размера?',
        'Чтобы можно было напрямую сравнивать длину рядов и не возникало зрительного искажения',
        ['Потому что чем больше количество, тем крупнее нужно рисовать значки', 'Просто для красоты, на самом деле выравнивать не обязательно', 'Значки разного размера удобнее считать'],
        'Только когда значки одного размера и ровно выровнены с равными отступами, по длине ряда можно точно сравнить количество!', { mode: 'mc' });
    },
    function () { // T10 寵物統計象形圖讀數（SVG）
      var cats = ['Щенок', 'Котёнок', 'Хомяк', 'Золотая рыбка'], vals = H.shuffle([4, 6, 7, 2]);
      var idx = H.ri(0, 3);
      return H.mkQ(1, 'На рисунке показано количество питомцев у учеников 2Б класса (каждый ● обозначает 1 питомца). Сколько всего у учеников питомцев вида « ' + cats[idx] + '"?',
        vals[idx] + ' шт.', [(vals[idx] + 1) + ' шт.', (vals[idx] - 1) + ' шт.', (vals[idx] + 2) + ' шт.'],
        'Посчитай все клетки от « ' + cats[idx] + ' »: в ряду всего ' + vals[idx] + ' шт.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'шт.') });
    },
    function () { // T11 兩組一樣多的象形圖辨識（SVG）
      var cats = ['Красный', 'Синий', 'Жёлтый', 'Зелёный'], vals = [5, 7, 5, 3];
      return H.mkQ(1, 'Рассмотри пиктограмму на рисунке: какие два цвета нравятся «одинаковому» числу людей?',
        'Красный и жёлтый', ['Красный и синий', 'Синий и зелёный', 'Жёлтый и зелёный'],
        'У красного и жёлтого одинаково по 5 значков ● (5 чел.).',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'чел.') });
    },
    function () { // T12 倍數比較（剛好是 2 倍，SVG）
      var cats = ['футбольный мяч', 'Баскетбольный мяч', 'Плавание', 'Бег'], vals = [8, 4, 5, 7];
      return H.mkQ(1, 'Посмотри на рисунок: во сколько раз больше человек любят «Футбол», чем «Баскетбол»?',
        'В 2 раза', ['В 4 раза', 'В 3 раза', 'В 12 раз'],
        'Футбол 8 чел. ÷ Баскетбол 4 чел. = в 2 раза.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'чел.') });
    },
    function () { // T13 [陷阱] 轉投／新增後誰變最多？（SVG）
      var cats = ['яблоко', 'апельсин', 'Банан', 'Виноград'], vals = [6, 7, 4, 5];
      return H.mkQ(2, 'Посмотри на рисунок: если сегодня пришли 3 новых ученика, которые любят «Яблоко», какой фрукт теперь самый популярный и скольким людям он нравится?',
        'Яблоко, 9 чел.', ['Апельсин, 7 чел.', 'Яблоко, 6 чел.', 'Апельсин, 10 чел.'],
        'Раньше яблоки любили 6 чел. + 3 чел. = 9 чел., это больше, чем апельсины (7 чел.) — теперь их больше всего!',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'чел.'), trap: 'Добавление новых данных меняет рейтинг' });
    },
    function () { // T14 [陷阱] 問「還差幾人」才與最多的一樣多（SVG）
      var cats = ['Автобус', 'Метро', 'Школьный автобус', 'Пешком'], vals = [5, 9, 6, 4];
      return H.mkQ(2, 'Посмотри на рисунок: на сколько больше учеников должно ездить на «Автобусе», чтобы сравняться с самым популярным видом транспорта?',
        '4 чел.', ['5 чел.', '9 чел.', '14 чел.'],
        'Больше всего на метро — 9 чел., на автобусе — 5 чел., не хватает 9 - 5 = 4 чел.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'чел.'), trap: 'Дополнение разности до наибольшей группы' });
    },
    function () { // T15 [陷阱] 條件篩選（超過 5 人的項目合共幾人？SVG）
      var cats = ['Рисование', 'Танцы', 'Пение', 'Шахматы'], vals = [7, 4, 6, 5];
      return H.mkQ(2, 'Посмотри на рисунок: сколько всего человек в кружках, где участников 【больше 5 человек】 (не считая тех, где ровно 5)?',
        '13 чел.', ['18 чел.', '22 чел.', '7 чел.'],
        '«Больше 5 человек» не включает шахматы, где ровно 5 чел.! Подходят только рисование (7) и пение (6), всего 7 + 6 = 13 чел.!',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'чел.'), trap: '«Больше 5» не включает само число 5' });
    },
    function () { // T16 [陷阱] 某組數量是 0 的象形圖（漏看 0 組！）
      var cats = ['Ясно', 'Облачно', 'Дождь', 'Шторм'], vals = [8, 5, 3, 0];
      return H.mkQ(2, 'На рисунке показана погода за последние 16 дней. Сколько дней за эти 16 дней был «Шторм»? На сколько ясных дней было больше, чем дождливых?',
        'Шторм — 0 дн.; ясных дней больше, чем дождливых, на 5 дн.',
        ['Шторм — 1 дн.; ясных дней больше, чем дождливых, на 5 дн.', 'Шторм — 0 дн.; ясных дней больше, чем дождливых, на 3 дн.', 'Шторм — 0 дн.; ясных дней больше, чем дождливых, на 11 дн.'],
        'В ряду «Шторм» нет значков, это означает 0 дн.; Ясно 8 - Дождь 3 = на 5 дн. больше.',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'дн.'), trap: 'Пустой ряд означает 0' });
    },
    function () { // T17 [陷阱] 兩組之和比另一組多多少（SVG）
      var cats = ['пирожное', 'булочка', 'Торт', 'печенье'], vals = [6, 5, 8, 4];
      return H.mkQ(2, 'Посмотри на рисунок: на сколько больше человек купили «Яичный тарт» и «Хлеб» вместе, чем «Торт»?',
        '3 чел.', ['11 чел.', '19 чел.', '2 чел.'],
        'Яичный тарт 6 + Хлеб 5 = 11 чел.; это больше, чем Торт (8 чел.), на 11 - 8 = 3 чел.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'чел.'), trap: 'Сложить две группы и найти разность с третьей' });
    },
    function () { // T18 [陷阱] 反推缺席人數（全班 28 人，圖中只訪問了 22 人！）
      var cats = ['Весна', 'Лето', 'Осень', 'Зима'], vals = [5, 7, 4, 6]; // sum = 22
      return H.mkQ(2, 'Всего в 2А классе 26 учеников. На рисунке показано, какое время года больше всего нравится присутствующим сегодня ученикам (каждый выбрал только 1 вариант). Сколько учеников сегодня 【отсутствовали】 и не голосовали?',
        '4 ребёнка', ['22 чел.', '5 детей', '6 чел.'],
        'Проголосовали = 5 + 7 + 4 + 6 = 22 чел.; отсутствовали = 26 - 22 = 4 чел.!',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'чел.'), trap: 'Вычитание числа участников на диаграмме из общего числа учеников' });
    },
    function () { // T19 [高階] 象形圖結合單價計算（每件 5 元，列式應用題，SVG）
      var cats = ['шариковая ручка', 'Карандаш', 'линейка', 'ластик'], vals = [4, 6, 3, 5]; // sum = 18
      var p = H.pick([4, 5, 6]), tot = 18 * p;
      return H.mkQ(3, '(Текстовая задача с решением) На рисунке показано количество четырёх видов канцтоваров, проданных в магазине утром (каждый ● обозначает 1 шт.). Если цена каждого товара по акции — ' + p + ' долл., сколько всего долларов выручили за утро?',
        tot + ' руб.', ['18 долл.', (6 * p) + ' руб.', (tot + p) + ' руб.'],
        'Всего товаров = 4 + 6 + 3 + 5 = 18 шт.; общая выручка = ' + p + ' × 18 = ' + tot + ' руб.',
        { mode: 'word', svg: H.SVG2.pictoChart(cats, vals, 'шт.'), trap: 'Подсчёт общего количества и умножение на цену за штуку' });
    },
    function () { // T20 [高階] 象形圖按總數反推隱藏第四項（列式應用題，SVG）
      var cats = ['Книга сказок', 'Комиксы', 'Научные книги'];
      var vals = [7, 6, 5]; // sum = 18
      var tot = 25, fourth = tot - 18; // 7
      return H.mkQ(3, '(Текстовая задача с решением) У Маши всего 25 книг четырёх видов: сказки, комиксы, научные книги и энциклопедии. На рисунке показано количество книг первых трёх видов (каждый ● обозначает 1 книгу). Сколько у Маши «энциклопедий»?',
        fourth + ' кн.', ['18 кн.', (fourth + 1) + ' кн.', (fourth - 1) + ' кн.'],
        'Первые три вида вместе = 7 + 6 + 5 = 18 кн.; энциклопедии = 25 - 18 = ' + fourth + ' кн.!',
        { mode: 'word', svg: H.SVG2.pictoChart(cats, vals, 'кн.'), trap: 'Вычитание трёх групп на диаграмме из общего числа для нахождения четвёртой' });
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
  B["P2"] = B["P2"] || {};
  var ADDON = {"MATH-P2-01-NUM3D":[[1,"Запишите число 608 словами: ______","шестьсот восемь",[],"Цифра в разряде сотен — 6 (шестьсот), в разряде десятков — 0, а в разряде единиц — 8 (восемь), что даёт «шестьсот восемь». | Правило оценивания: за орфографические ошибки или неверное написание ставится 0 баллов.","fill","Чтение и запись чисел с нулём в разряде десятков",null],[1,"Запишите цифрами «восемьсот пятьдесят»: ______","850",[],"«Восемьсот» означает 8 в разряде сотен, «пятьдесят» означает 5 в разряде десятков, а в разряд единиц ставится 0, что даёт 850. | Правило оценивания: полный балл ставится за точный правильный ответ.","fill","Ноль на конце как заполнитель разряда",null],[1,"В числе 839: (a) цифра «3» стоит в разряде ______; (b) цифра «8» обозначает ______.","(a) десятков; (b) 800",[],"Справа налево идут разряды единиц, десятков и сотен. Цифра «3» стоит в разряде десятков; цифра «8» стоит в разряде сотен, поэтому её значение равно 800. | Правило оценивания: за (a) и (b) даётся одинаковое количество баллов; если в (b) написать «сотни» вместо «800», ставится 0 баллов.","fill","Путаница между названием разряда и разрядным значением цифры",null],[1,"Вставьте подходящие числа в пропуски: 574 = 70 + ______ + ______","500, 4 (в любом порядке)",[],"Число 574 состоит из 500, 70 и 4. Поскольку 70 уже указано, оставшиеся части — это 500 и 4. | Правило оценивания: оба пропуска должны быть заполнены верно; два ответа можно записать в любом порядке.","fill","Разложение на разрядные слагаемые в произвольном порядке",null],[1,"Расположите следующие числа от большего к меньшему: 472, 742, 427, 724 (для получения балла всё должно быть верно)","742 > 724 > 472 > 427",[],"Сначала сравните цифры в разряде сотен (7 > 4), затем сравните цифры в разряде десятков (742 > 724; 472 > 427). | Правило оценивания: числа должны быть полностью расположены от большего к меньшему; любая ошибка или обратный порядок дают 0 баллов.","fill","Упорядочивание по принципу «всё или ничего»",null],[1,"Заполните пропуски в соответствии с закономерностью: (a) 350, 400, ______, 500, ______; (b) 900, ______, 700, ______, 500","(a) 450, 550; (b) 800, 600",[],"(a) Счёт вперёд с прибавлением 50 каждый раз; (b) Счёт назад с вычитанием 100 каждый раз. | Правило оценивания: 1 балл за каждый пропуск.","fill","Смешивание счёта вперёд и счёта назад",null],[1,"Какое наибольшее трёхзначное чётное число?","998",["900","990","999"],"Наибольшее трёхзначное число — 999 (нечётное). Вычитая 1, получаем наибольшее трёхзначное чётное число — 998. | Правило оценивания: полный балл ставится за выбор 998.","mc","Понятие наибольшего и наименьшего чётного/нечётного числа",null],[2,"Используйте карточки с цифрами «0, 4, 7», чтобы составить наименьшее трёхзначное нечётное число: ______","407",[],"0 нельзя ставить в разряд сотен, а в нечётном числе цифра в разряде единиц должна быть нечётной (нечётная здесь только 7). Поэтому ставим 4 в разряд сотен, 0 в разряд десятков и 7 в разряд единиц, получая 407. | Правило оценивания: за запись «047» или «470» ставится 0 баллов.","fill","Ноль не может стоять в разряде сотен; условие чётности/нечётности",null],[1,"Посмотрите на счёты:\n(a) Запишите словами число, показанное на счётах: ______; (b) Цифра в разряде десятков — ______, и она обозначает ______.","(a) шестьсот пять; (b) 0, 0",[],"В столбце сотен 6 косточек, в столбце десятков 0 косточек, а в столбце единиц 5 косточек, что показывает 605 и читается как «шестьсот пять». | Правило оценивания: (a) должно быть записано словами; в (b) оба пропуска должны быть заполнены верно.","fill","Нуль как заполнитель при пустом стержне десятков",{"kind":"abacus_3col","columns":["С","Д","Е"],"beads":[6,0,5]}],[3,"Добавьте ещё 2 косточки на счёты (сейчас на них показано 524), чтобы получилось наибольшее возможное трёхзначное нечётное число. Это число — ______.","625",[],"Чтобы число получилось как можно больше, сначала нужно добавлять косточки в разряд сотен. Однако цифра в разряде единиц сейчас 4 (чётная), поэтому 1 косточку нужно добавить в разряд единиц, чтобы получить 5 (нечётная), а оставшуюся 1 косточку добавить в разряд сотен, чтобы получить 6, что даёт 625. | Правило оценивания: ответ 724 (без учёта условия нечётности) даёт 0 баллов.","fill","Добавление косточек на счётах для получения наибольшего нечётного числа",{"kind":"abacus_3col","columns":["С","Д","Е"],"beads":[5,2,4],"addBeads":2}]],"MATH-P2-02-ADDSUB3D":[[1,"487 + 356 = ?","843",[],"Единицы: 7 + 6 = 13 (1 в уме); Десятки: 8 + 5 + 1 = 14 (1 в уме); Сотни: 4 + 3 + 1 = 8, итого 843. | Правило оценивания: полный балл ставится за правильный ответ.","fill","Последовательный перенос разряда",null],[1,"268 + 195 + 347 = ?","810",[],"268 + 195 = 463; 463 + 347 = 810. | Правило оценивания: полный балл ставится за правильный ответ.","fill","Последовательное сложение трёх трёхзначных чисел",null],[1,"82 - 37 = ?","45",[],"В разряде единиц 2 меньше 7, поэтому занимаем 1 десяток из разряда десятков: 12 - 7 = 5; в разряде десятков 7 - 3 = 4, итого 45. | Правило оценивания: полный балл ставится за правильный ответ.","fill","Вычитание с заимствованием десятка",null],[1,"91 - 36 - 28 = ?","27",[],"Вычисляем слева направо: 91 - 36 = 55; 55 - 28 = 27. | Правило оценивания: полный балл ставится за правильный ответ; ученики часто ошибочно вычисляют сначала 36 - 28.","fill","Последовательное вычитание двузначных чисел",null],[2,"348 + □ = 523, □ = ______","175",[],"Вычтите известное слагаемое из суммы: 523 - 348 = 175. | Правило оценивания: полный балл ставится за правильный ответ.","fill","Нахождение неизвестного слагаемого",null],[2,"Какое из следующих выражений лучше всего подходит для прикидки результата 289 + 412?","300 + 400",["200 + 400","300 + 500","200 + 500"],"289 ближе всего к 300, а 412 ближе всего к 400, поэтому 300 + 400 — наиболее подходящая прикидка. | Правило оценивания: полный балл ставится за выбор 300 + 400.","mc","Округление до ближайшей сотни для прикидки",null],[3,"Вставьте пропущенные цифры в сложение столбиком так, чтобы вычисление было верным: 2□7 + △68 = 645. Тогда □ = ______, △ = ______.","□ = 7, △ = 3",[],"Единицы: 7 + 8 = 15 (пишем 5, 1 в уме); Десятки: □ + 6 + 1 оканчивается на 4, значит □ = 7 (1 в уме); Сотни: 2 + △ + 1 = 6, значит △ = 3. Проверка: 277 + 368 = 645. | Правило оценивания: для полного балла оба пропуска должны быть верны; частая ошибка — забыть прибавить 1 в уме из разряда единиц.","fill","Обратный ход при сложении столбиком с переносом",{"kind":"vertical_fill_add","top":["2","?","7"],"bot":["?","6","8"],"sum":["6","4","5"]}],[1,"Вчера в пекарне продали 368 яичных тарталеток, а сегодня — 275 яичных тарталеток. Сколько всего яичных тарталеток продали за два дня?","643 яичные тарталетки",[],"Общее количество яичных тарталеток, проданных за два дня:\n368 + 275 = 643 (шт.)\nОтвет: за два дня продали всего 643 яичные тарталетки. | Правило оценивания: выражение в строчку — 1.5 балла, ответ — 1 балл, пояснение и единица измерения — 0.5 балла; неверное выражение в строчку даёт 0 баллов за всю задачу.","word","Правило оценивания текстовой задачи",null],[1,"В цветочном магазине сначала было 94 тюльпана. Утром продали 28 тюльпанов, а днём — 37 тюльпанов. Сколько тюльпанов осталось в магазине?","29 тюльпанов",[],"Количество оставшихся тюльпанов:\n94 - 28 - 37 = 29 (тюльпанов)\nОтвет: в магазине осталось 29 тюльпанов. | Правило оценивания: баллы ставятся за верное выражение в строчку; также принимается решение через нахождение общего числа проданных цветов с последующим вычитанием.","word","Нахождение остатка после двух продаж",null],[2,"В корзине с фруктами лежат 24 печенья, 38 ягод клубники и 126 виноградин. Сколько всего фруктов и ягод в корзине?","164 штуки",[],"Печенье не относится к фруктам и ягодам, поэтому 24 — лишнее данное.\nВсего фруктов и ягод: 38 + 126 = 164 (шт.)\nОтвет: всего в корзине 164 штуки фруктов и ягод. | Правило оценивания: включение 24 печений делает выражение в строчку неверным и даёт 0 баллов за всю задачу!","word","Лишнее данное как отвлекающий элемент: фильтрация по категории",null]],"MATH-P2-03-MIXEDAS":[[1,"420 - 38 + 75 = ?","457",[],"Вычисляем слева направо: 420 - 38 = 382; 382 + 75 = 457. | Правило оценивания: полный балл ставится за правильный ответ; ученики часто ошибочно вычисляют сначала 38 + 75.","fill","Смешанное сложение и вычитание слева направо",null],[2,"84 - □ = 39, □ = ______","45",[],"Вычитаемое = Уменьшаемое - Разность = 84 - 39 = 45. | Правило оценивания: полный балл ставится за правильный ответ; ученики часто ошибочно складывают два числа.","fill","Нахождение неизвестного вычитаемого",null],[2,"Вчера магазин моделей продал 178 коробок конструктора, что на 36 коробок меньше, чем сегодня. Сколько коробок конструктора продали сегодня?","214 коробок",[],"Вчера продали меньше, чем сегодня, значит, сегодня продали больше, чем вчера, поэтому используем сложение.\nКоличество коробок, проданных сегодня:\n178 + 36 = 214 (коробок)\nОтвет: сегодня продали 214 коробок конструктора. | Правило оценивания: неверное выражение в строчку (запись 178 - 36) даёт 0 баллов за всю задачу!","word","Обратное сравнение (косвенная формулировка)",null],[2,"После того как Вин Си потратила $245 на пару спортивных кроссовок, у неё осталось $168. Сколько денег было у Вин Си первоначально?","$413",[],"Первоначальная сумма = Потраченная сумма + Оставшаяся сумма.\nСумма, которая была у Вин Си первоначально:\n245 + 168 = 413 ($)\nОтвет: первоначально у Вин Си было $413. | Правило оценивания: запись 245 - 168 в выражении в строчку даёт 0 баллов за всю задачу.","word","Обратный ход для нахождения первоначальной суммы",null],[2,"Двоюродная сестра купила 45 яиц. После того как две дюжины яиц использовали для приготовления пудинга, сколько яиц осталось?","21 яйцо",[],"Одна дюжина = 12 яиц, значит две дюжины = 24 яйца.\nКоличество оставшихся яиц: 45 - 24 = 21 (яйцо)\nОтвет: осталось 21 яйцо. | Правило оценивания: принятие двух дюжин за 2 или 20 делает выражение неверным и даёт 0 баллов.","word","Скрытое количество: полдюжины / две дюжины",null],[3,"Если ★ + ★ = 16 и ★ + ▲ = 15, то ▲ = ?","7",["6","8","9"],"Из ★ + ★ = 16 получаем ★ = 8. Подставляя в 8 + ▲ = 15, находим ▲ = 7. | Правило оценивания: полный балл ставится за выбор 7.","mc","Алгебраическое мышление с картинками",null]],"MATH-P2-04-MULT":[[1,"8 × 7 = ?","56",[],"Из таблицы умножения на 8: 8 × 7 = 56. | Правило оценивания: полный балл ставится за правильный ответ.","fill","Свободное владение таблицей умножения",null],[1,"9 × 0 = ______; если 100 × □ = 0, то □ = ______.","0; 0",[],"Любое число при умножении на 0 даёт 0; 100 умножить на 0 равно 0. | Правило оценивания: 1 балл за каждый пропуск; ученики часто ошибочно отвечают 9 или 1.","fill","Умножение любого числа на 0 даёт 0",null],[1,"(a) 6 × □ = 48; (b) □ × 9 = 63","(a) 8; (b) 7",[],"(a) 6 × 8 = 48, поэтому вписываем 8; (b) 7 × 9 = 63, поэтому вписываем 7. | Правило оценивания: 1 балл за каждый пропуск.","fill","Обратная таблица умножения",null],[1,"Какое из следующих выражений имеет такой же результат, как 7 × 4?","7 + 7 + 7 + 7",["7 + 4","4 + 4 + 4 + 4","7 + 7 + 7"],"7 × 4 означает сложить число 7 четыре раза, то есть 7 + 7 + 7 + 7 = 28. | Правило оценивания: полный балл ставится за выбор 7 + 7 + 7 + 7.","mc","Переход между сложением одинаковых слагаемых и умножением",null],[1,"Вставьте подходящее число в пропуск: 9 × 4 = 4 × □, □ = ______.","9",[],"По переместительному свойству умножения 9 × 4 = 4 × 9 = 36, поэтому вписываем 9. | Правило оценивания: ответ 36 (запись произведения вместо множителя) даёт 0 баллов.","fill","Переместительное свойство умножения",null],[1,"Посмотрите на рисунок и заполните пропуски:\n(a) ______ групп по ______; (b) Умножение: ______ × ______ = ______ звёздочек.","(a) 5 групп по 6; (b) 6 × 5 = 30 звёздочек (запись 5 × 6 также засчитывается)",[],"На каждой тарелке по 6 звёздочек, а всего 5 тарелок, то есть 5 групп по 6: 6 × 5 = 30 звёздочек. | Правило оценивания: для получения балла все пропуски должны быть заполнены верно.","fill","Понятие «количество предметов в группе × число групп»",{"kind":"equal_groups","groups":5,"perGroup":6,"item":"star"}],[2,"Вставьте в пропуски два подходящих числа (нельзя использовать 0): 8 × ______ = 4 × ______","например, 1 и 2 (или 2 и 4, 3 и 6, 4 и 8 и т. д., где второе число вдвое больше первого)",[],"Поскольку 8 вдвое больше 4, если левый множитель равен k, то правый множитель должен быть равен 2k (например, 8 × 3 = 4 × 6 = 24). | Правило оценивания: баллы ставятся за любую ненулевую пару чисел, делающую обе части равными.","fill","Равенство при удвоении и делении пополам",null],[1,"В каждой коробке цветных мелков по 50 мелков. Библиотека купила 6 коробок. Это ______ групп по 50, что всего составляет ______ мелков.","6; 300",[],"6 коробок означают 6 групп по 50; 50 × 6 = 300 мелков. | Правило оценивания: 1 балл за каждый пропуск.","fill","Кратные 50 и 100",null],[2,"В научной книге с рассказами 135 страниц. В детективной книге с рассказами на 48 страниц больше, чем в научной. Сколько всего страниц в двух книгах?","318 страниц",[],"Сначала найдём количество страниц в детективной книге: 135 + 48 = 183 (стр.)\nВсего страниц в двух книгах: 135 + 183 = 318 (стр.)\n(Или выражение в строчку: 135 + 48 + 135 = 318)\nОтвет: в двух книгах всего 318 страниц. | Правило оценивания: ученики очень часто забывают прибавить первую книгу (отвечая только 183 страницы), теряя баллы за выражение или получая лишь частичный балл за шаги.","word","Двухшаговое сравнение с последующим сложением",null],[2,"Чунь Хэй и 5 одноклассников покупают по одной упаковке сока стоимостью $8. Всего им нужно заплатить $______.","48",[],"Чунь Хэй плюс 5 одноклассников — это всего 1 + 5 = 6 человек; $8 × 6 = $48. | Правило оценивания: ответ 40 (забыли посчитать самого Чунь Хэя) даёт 0 баллов.","fill","Скрытое количество: главный герой и N друзей",null],[2,"Лок И каждый день разучивает по 6 фортепианных пьес. Сколько пьес она разучивает за неделю?","42 пьесы",[],"В неделе 7 дней.\nКоличество пьес, разученных за неделю: 6 × 7 = 42 (пьесы)\nОтвет: она разучивает 42 пьесы за неделю. | Правило оценивания: выражение в строчку 6 × 7 = 42 (пьесы), с полным ответом и единицей измерения.","word","Скрытое количество: одна неделя",null],[2,"В коробке яичных рулетов 8 рулетов, и она стоит $15. Папа купил 4 коробки. Сколько всего яичных рулетов он купил?","32 яичных рулета",[],"В вопросе спрашивается «сколько яичных рулетов», поэтому цена $15 — лишнее данное.\nВсего куплено яичных рулетов: 8 × 4 = 32 (шт.)\nОтвет: он купил всего 32 яичных рулета. | Правило оценивания: ошибочное вычисление 15 × 4 даёт 0 баллов за всю задачу.","word","Лишнее данное как отвлекающий элемент: цена и количество",null],[3,"Вдоль дорожки в парке в ряд стоят 9 уличных фонарей, расстояние между каждыми двумя соседними фонарями составляет 5 метров. Расстояние от 1-го уличного фонаря до 9-го уличного фонаря равно ______ метров.","40",[],"Между 9 уличными фонарями есть 9 - 1 = 8 промежутков; 5 × 8 = 40 метров. | Правило оценивания: самая частая ошибка — вычисление 5 × 9 = 45 метров (0 баллов).","fill","Задача на промежутки («посадка деревьев», N - 1)",null]],"MATH-P2-11-NOTES":[[2,"8-летний Цзы Лун идёт в океанариум с папой и мамой. Взрослый билет стоит $295, а детский билет — $160. Сколько всего должна заплатить семья Цзы Луна за билеты?","$750",[],"«8-летний» лишь подсказывает, что Цзы Луну нужен детский билет; папа и мама — это 2 взрослых.\nОбщая сумма к оплате: 295 + 295 + 160 = 750 ($)\nОтвет: семья Цзы Луна должна заплатить $750 за билеты. | Правило оценивания: к частым ошибкам относится прибавление только 1 взрослого билета (295 + 160) или ошибочное прибавление числа 8.","word","Скрытое количество: члены семьи; лишнее данное: возраст",null],[3,"Булочка с ананасом стоит $6. Сейчас действует акция «Купи 5 — получи 1 бесплатно». Старший брат хочет купить 6 булочек с ананасом. Ему нужно заплатить только $______.","30",[],"Покупка 5 булочек даёт 1 булочку бесплатно (всего 6 булочек), поэтому ему нужно заплатить только за 5 булочек: $6 × 5 = $30. | Правило оценивания: ответ 36 даёт 0 баллов.","fill","Логика акции «Купи N — получи 1 бесплатно»",null],[1,"$24.60 равно ______ долларам и ______ монетам по 10 центов.","24, 6",[],"Число перед десятичной точкой — это 24 доллара, а первая цифра после десятичной точки (.60 = 60 центов) равна 6 монетам по 10 центов. | Правило оценивания: запись 60 вместо 6 для монет по 10 центов даёт 0 баллов.","fill","Перевод десятичных ценников в доллары и монеты по 10 центов",null],[1,"Пакет молока стоит $20. Сиу Ки расплачивается только монетами по $5. Ей нужно отдать ______ монет по $5.","4",[],"5 × 4 = 20, поэтому ей нужно отдать 4 монеты по $5. | Правило оценивания: полный балл ставится за правильный ответ.","fill","Подсчёт необходимых монет",null],[1,"Свежее молоко стоит $14 за пакет, а сэндвич — $19 за штуку. Мама платит $50 за покупку одного пакета свежего молока и одного сэндвича. Сколько сдачи она должна получить?","$17",[],"Сдача, которую она должна получить:\n50 - 14 - 19 = 17 ($)\nОтвет: она должна получить $17 сдачи. | Правило оценивания: необходимо указать слово «сдача»; выражение в строчку должно быть верным для получения баллов.","word","Двухшаговое последовательное вычитание для расчёта сдачи",null],[2,"Рюкзак стоит $288, бутылка для воды стоит $165, а ланч-бокс стоит $215. У Цзы Хиня есть $400. Какие два товара он может купить одновременно?","Бутылку для воды и ланч-бокс",[],"Проверим каждую пару: рюкзак + бутылка для воды = $453 (превышает $400); рюкзак + ланч-бокс = $503 (превышает $400); бутылка для воды + ланч-бокс = $165 + $215 = $380 (≤ $400). | Правило оценивания: оба товара должны быть указаны верно.","fill","Проверка комбинаций в пределах бюджета",null]],"MATH-P2-08-METER":[[2,"Заполните пропуски, используя простые или составные единицы: (a) 4 m 7 cm = ______ cm; (b) 325 cm = ______ m ______ cm.","(a) 407; (b) 3, 25",[],"1 m = 100 cm. (a) 400 + 7 = 407 cm; (b) 325 = 300 + 25 = 3 m 25 cm. | Правило оценивания: в (a) ученики очень легко ошибаются и пишут 47 cm (забывая нуль в разряде десятков); все части каждого подвопроса должны быть верными.","fill","Преобразование смешанных единиц с нулём-заполнителем",null],[1,"Вставьте подходящие единицы длины (cm / m): (a) Высота двери класса около 210 ______; (b) Длина стандартной баскетбольной площадки около 28 ______.","(a) cm; (b) m",[],"Дверь высотой около 2 m — это около 210 cm (210 m было бы слишком высоко); длина баскетбольной площадки около 28 m. | Правило оценивания: 1 балл за каждый пропуск; необходимо использовать стандартные метрические единицы (сантиметры / метры).","fill","Чувство реальной длины (сантиметры и метры)",null],[1,"Какой из следующих измерительных инструментов лучше всего подходит для измерения длины беговой дорожки школьного стадиона?","Мерное колесо (курвиметр)",["Сантиметровая линейка","Метровая линейка","Рулетка"],"Беговая дорожка стадиона длинная и имеет изгибы, поэтому для её измерения лучше всего подходит мерное колесо (курвиметр). | Правило оценивания: полный балл ставится за выбор мерного колеса (курвиметра).","mc","Выбор подходящего измерительного инструмента",null],[2,"Внимательно посмотрите на схему линейки:\n(a) Длина фломастера составляет ______ cm; (b) Скрепка короче фломастера на ______ cm.","(a) 9; (b) 5",[],"Фломастер начинается с отметки 2 cm, а не 0 cm, поэтому его длина равна 11 - 2 = 9 cm; разница составляет 9 - 4 = 5 cm. | Правило оценивания: прямое считывание конечной отметки 11 cm в (a) даёт 0 баллов.","fill","Измерение от ненулевой отметки на линейке",{"kind":"ruler_measure","rulerMaxCm":15,"items":[{"name":"Фломастер","startCm":2,"endCm":11},{"name":"Скрепка","startCm":0,"endCm":4}]}],[1,"Длина одной стопы Мин Хиня составляет около 18 cm. Он измеряет длину обувного шкафа своими стопами, и она составляет ровно 5 длин стопы. Длина обувного шкафа равна примерно ______ cm.","90",[],"18 × 5 = 90 (или 18 + 18 + 18 + 18 + 18 = 90) cm. | Правило оценивания: полный балл ставится за правильный ответ.","fill","Оценка длины с помощью условной единицы",null],[1,"Расположите следующие предметы от самого толстого к самому тонкому по их фактической толщине (запишите буквы; для получения балла всё должно быть верно):\nA. Коробка салфеток  B. Карта Octopus  C. Учебник математики","A > C > B",[],"Коробка салфеток — самая толстая, за ней следует учебник математики, а карта Octopus — самая тонкая. | Правило оценивания: для получения балла всё должно быть верно.","fill","Упорядочивание предметов по толщине из жизни; всё или ничего",null]],"MATH-P2-09-TIME3":[[1,"Запишите время, показанное на циферблате часов:\n______ : ______ (в часах и минутах)","4:48 (4 часа 48 минут)",[],"Часовая стрелка прошла отметку 4, но ещё не дошла до 5, поэтому час — 4; минутная стрелка находится на 3 маленьких деления после 9 (45 минут), что составляет 48 минут. | Правило оценивания: ученики очень легко ошибаются и читают это время как 5:48 (0 баллов за весь вопрос).","fill","Ошибочное считывание следующего часа, когда минутная стрелка близка к 12",{"kind":"analog_clock","hour":4,"minute":48}],[1,"Сы Вин начала завтракать в 7:16 a.m. и закончила в 7:49 a.m. Она потратила ______ минут на завтрак.","33",[],"49 - 16 = 33 минуты. | Правило оценивания: полный балл ставится за правильный ответ.","fill","Промежуток времени в пределах одного часа",null],[1,"1 час и 35 минут равно всего ______ минутам.","95",[],"1 час = 60 минут; 60 + 35 = 95 минут. | Правило оценивания: ошибочное использование десятичной системы (запись 135 минут) даёт 0 баллов.","fill","Перевод часов в минуты (шестидесятеричная система)",null]],"MATH-P2-10-AMPM":[[2,"Концерт начинается в `11:25 a.m.` и длится 1 час и 45 минут. Концерт заканчивается в ______ (укажите a.m. или p.m.).","1:10 p.m.",[],"25 мин + 45 мин = 70 мин = 1 час 10 минут; 11:00 a.m. + 1 час + 1 час 10 минут = 1:10 p.m. | Правило оценивания: все части должны быть верными; забывание сменить a.m. на p.m. ведёт к потере баллов или 0 баллам.","fill","Переход через полдень (от a.m. к p.m.) и перенос по основанию 60",null],[1,"(a) 2024 год — високосный. В этом году ______ дней, в феврале ______ дней, а следующий високосный год — ______.\n(b) Первый день недели — ______; 12 ______ — это конец дня (впишите «полдень» или «полночь»).","(a) 366, 29, 2028; (b) воскресенье, полночь",[],"В високосном году 366 дней (29 дней в феврале), и он наступает каждые 4 года (2024 + 4 = 2028); первый день недели — воскресенье; 12 часов ночи (полночь) — это конец дня. | Правило оценивания: 1 балл за каждый пропуск.","fill","Простой год, високосный год и календарные факты",null],[2,"Школа проводит 4-дневную книжную ярмарку, которая начинается 14 мая. Последний день книжной ярмарки — ______.","17 мая",[],"Считая включительно: 14, 15, 16 и 17 мая составляют 4 дня (14 + 4 - 1 = 17). | Правило оценивания: чаще всего ученики отвечают 18 мая (14 + 4), что даёт 0 баллов.","fill","Подсчёт дней включительно (прибавить количество дней и вычесть 1)",null],[3,"Музей науки закрыт на техническое обслуживание с 30 июля по 2 августа. Всего Музей науки закрыт ______ дней.","4",[],"В июле 31 день, поэтому закрытыми датами являются 30 июля, 31 июля, 1 августа и 2 августа — всего 4 дня. | Правило оценивания: помните, что в июле 31 день (если считать 30 дней, теряется 1 день).","fill","Подсчёт дней включительно при переходе через границу месяца",null],[2,"Посмотрите на календарь на май 2026 года (1 мая — пятница, в месяце 31 день):\n(a) Вторая суббота этого месяца — ______;\n(b) В мае всего ______ пятниц.","(a) 9 мая; (b) 5",[],"1 мая — пятница, поэтому субботы приходятся на 2, 9, 16, 23 и 30 мая (вторая из них — 9 мая); пятницы приходятся на 1, 8, 15, 22 и 29 мая — всего 5 пятниц. | Правило оценивания: каждый подвопрос должен быть выполнен полностью верно для получения балла.","fill","Определение дней недели по календарю; всё или ничего",{"kind":"calendar_month","year":2026,"month":5,"firstWeekday":5,"days":31}]],"MATH-P2-14-PERP":[[1,"Внимательно посмотрите на следующие буквы: `H  O  P  T  S  B` (для получения балла всё должно быть верно)\n(a) Буквы, образованные только прямыми линиями: ______; (b) Буквы, образованные как прямыми, так и кривыми линиями: ______.","(a) H, T; (b) P, B",[],"Буквы H и T образованы только прямыми линиями; O и S — только кривыми линиями; P и B содержат как прямые, так и кривые линии. | Правило оценивания: пропуск или добавление лишней буквы в подвопросе даёт 0 баллов.","fill","Классификация по принципу «всё или ничего»",null],[1,"Выпишите все приведённые ниже буквы, которые содержат перпендикулярные линии (для получения балла всё должно быть верно): `A  E  L  N  H  S`","E, L, H",[],"Буквы E, L и H содержат горизонтальные и вертикальные линии, пересекающиеся под прямым углом (перпендикулярные линии); в буквах A и N пересекаются наклонные линии, а S изогнута. | Правило оценивания: для получения балла всё должно быть верно.","fill","Распознавание перпендикулярных линий",null]],"MATH-P2-13-ANGLES":[[1,"Сравните величины трёх углов ниже и расположите их от большего к меньшему (запишите буквы; для получения балла всё должно быть верно):\n______ > ______ > ______","B > C > A",[],"Величина угла зависит от того, насколько широко раскрыты две его стороны, а не от длины сторон. Тупой угол B (125°) > прямой угол C (90°) > острый угол A (55°). | Правило оценивания: для получения балла всё должно быть верно; острый угол намеренно нарисован с более длинными сторонами для проверки истинного понимания понятия.","fill","Величина угла не зависит от длины его сторон; всё или ничего",{"kind":"angle_compare","angles":[{"label":"A","deg":55},{"label":"B","deg":125},{"label":"C","deg":90}]}],[1,"Посмотрите на четырёхугольник на рисунке:\nУ этой фигуры прямых углов: ______, острых углов: ______, тупых углов: ______.","2, 1, 1",[],"Верхний левый и нижний левый углы — прямые (2), верхний правый угол — тупой (1), а нижний правый угол — острый (1). | Правило оценивания: 1 балл за каждый пропуск.","fill","Подсчёт внутренних углов многоугольника по их видам",{"kind":"polygon_angles","shape":"right_trapezium","rightAngles":2,"obtuse":1,"acute":1}],[2,"В котором из следующих случаев часовая и минутная стрелки часов образуют острый угол?","2 часа",["3 часа","5 часов","6 часов"],"В 2 часа между стрелками 2 больших деления (60°, острый угол); в 3 часа образуется прямой угол 90°; в 5 часов образуется тупой угол 150°; в 6 часов образуется развёрнутый угол 180°. | Правило оценивания: полный балл ставится за выбор «2 часа».","mc","Острый, прямой и тупой углы, образованные стрелками часов",{"kind":"clock_angle_mc","clocks":["2:00","3:00","5:00","6:00"]}]],"MATH-P2-15-QUADS":[[1,"У пятиугольной пирамиды всего ______ граней. Её основание — ______, а все боковые грани — ______.","6, пятиугольник, треугольники",[],"У n-угольной пирамиды n + 1 граней (1 основание — n-угольник и n треугольных боковых граней), поэтому у пятиугольной пирамиды 6 граней. | Правило оценивания: 1 балл за каждый пропуск.","fill","Количество граней и форма основания пирамиды",null],[1,"У шестиугольной призмы всего ______ граней. Оба её основания — ______, а боковые грани — ______.","8, шестиугольники, прямоугольники (или четырёхугольники)",[],"У n-угольной призмы n + 2 граней (2 основания — n-угольники и n прямоугольных боковых граней), поэтому у шестиугольной призмы 8 граней. | Правило оценивания: 1 балл за каждый пропуск.","fill","Количество граней и свойства оснований и боковых граней призмы",null],[2,"На уроке труда есть 1 шестиугольная карточка и 6 треугольных карточек. Какая объёмная фигура получится, если точно соединить их вместе? ______.","шестиугольная пирамида",[],"1 шестиугольник в качестве основания и 6 треугольников в качестве боковых граней образуют шестиугольную пирамиду. | Правило оценивания: необходимо чётко написать «шестиугольная пирамида» (ответ просто «пирамида» не даёт полного балла).","fill","Определение объёмной фигуры по её плоским граням",{"kind":"net_parts_3d","faces":["hexagon","triangle","triangle","triangle","triangle","triangle","triangle"]}],[1,"Какая из следующих объёмных фигур имеет «только кривую поверхность и ни одной плоской грани» и может катиться в любом направлении?","Шар",["Цилиндр","Конус","Треугольная призма"],"У цилиндра 2 плоские грани и 1 кривая поверхность; у конуса 1 плоская грань и 1 кривая поверхность; только у шара есть исключительно кривая поверхность. | Правило оценивания: полный балл ставится за выбор «Шар».","mc","Кривые поверхности и способность объёмных фигур катиться",null],[1,"Посмотрите на фигуры и расклассифицируйте их (для получения балла всё должно быть верно):\n(a) Четырёхугольники: ______; (b) Пятиугольники: ______; (c) Шестиугольники: ______.","(a) B, E; (b) C; (c) D",[],"И квадрат, и прямоугольник имеют по 4 прямые стороны, поэтому оба являются четырёхугольниками (согласно общему включительному определению). | Правило оценивания: пропуск квадрата B в (a) даёт 0 баллов.","fill","Включительное определение множества: квадрат является четырёхугольником",{"kind":"shape_classify","shapes":["circle","square","pentagon","hexagon","rectangle","triangle"]}]],"MATH-P2-16-COMPASS":[[1,"Сам Юй стоит лицом на запад. Её спина обращена на ______.","восток",[],"Восток противоположен западу, а юг противоположен северу; когда она стоит лицом на запад, её спина обращена на восток. | Правило оценивания: полный балл ставится за правильный ответ.","fill","Противоположные стороны света",null],[2,"Лун Хинь стоит лицом на восток. Повернувшись на прямой угол направо, он будет смотреть на ______.","юг",[],"Порядок по часовой стрелке: север → восток → юг → запад. Стоя лицом на восток и повернувшись направо (по часовой стрелке) на 90°, он будет смотреть на юг. | Правило оценивания: полный балл ставится за правильный ответ; ученики часто путают поворот налево и направо.","fill","Сторона света после поворота на четверть оборота влево/вправо",null],[2,"Посмотрите на карту района (север находится вверху):\n[Верхний ряд: Библиотека, Парк, Бассейн | Средний ряд: Почта, Центральная площадь, Школа | Нижний ряд: Пекарня, Станция метро, Супермаркет]\n(a) Школа находится к ______ от Центральной площади;\n(b) Центральная площадь находится к ______ от Станции метро;\n(c) Сиу Чин выходит из Пекарни, проходит 1 клетку на восток, а затем 2 клетки на север. Она попадает в ______.","(a) востоку; (b) северу; (c) Парк",[],"(a) Если принять Центральную площадь за точку отсчёта, то Школа находится справа от неё, то есть к востоку; (b) Если принять Станцию метро за точку отсчёта, то Центральная площадь находится выше неё, то есть к северу; (c) От Пекарни идём на восток до Станции метро, затем 2 клетки на север — мимо Центральной площади и попадаем в Парк. | Правило оценивания: 1 балл за каждый подвопрос; в (b) частая ошибка — перепутать точку отсчёта и ответить «юг».","fill","Ловушка с изменением точки отсчёта",{"kind":"grid_map_4dir","northArrow":"up","grid":[["Библиотека","Парк","Бассейн"],["Почта","Центральная площадь","Школа"],["Пекарня","Станция метро","Супермаркет"]]}]],"MATH-P2-17-PICTO":[[1,"Внимательно посмотрите на пиктограмму «Любимые кружки и секции учеников 2Б класса» (каждый значок обозначает 1 ученика): Бадминтон — 7, Рисование — 9, Плавание — 6, Шахматы — 4, Велоспорт — 5.\n(a) Самое популярное занятие — ______, его выбрали ______ учеников;\n(b) Рисование любят на ______ учеников больше, чем шахматы;\n(c) Всего в 2Б классе ______ учеников.","(a) Рисование, 9; (b) 5; (c) 31",[],"(a) Самое популярное занятие — Рисование (9 учеников); (b) 9 - 4 = 5 учеников; (c) 7 + 9 + 6 + 4 + 5 = 31 ученик. | Правило оценивания: 1 балл за каждый пропуск.","fill","Суммирование общей частоты без пропуска категорий",{"kind":"pictogram_1to1","title":"Любимые кружки и секции учеников 2Б класса","unitPerIcon":1,"items":[{"label":"Бадминтон","count":7},{"label":"Рисование","count":9},{"label":"Плавание","count":6},{"label":"Шахматы","count":4},{"label":"Велоспорт","count":5}]}],[3,"Посмотрите на пиктограмму фруктового киоска (каждый значок обозначает 1 фрукт: Яблоки — 8, Апельсины — 6, Груши — 5, Манго — 9). Если днём продали ещё 4 апельсина, какой вид фруктов будет иметь наибольшие общие продажи за весь день? Сколько всего штук этого фрукта продано?","Апельсины, 10",[],"Сначала было продано 6 апельсинов; если добавить ещё 4 днём, получится 10 апельсинов, что больше, чем манго (9), и выводит апельсины на первое место. | Правило оценивания: для получения балла обе части ответа должны быть верными.","fill","Пиктограмма в сочетании с условным рассуждением",{"kind":"pictogram_1to1","title":"Фрукты, проданные во фруктовом киоске утром","unitPerIcon":1,"items":[{"label":"Яблоки","count":8},{"label":"Апельсины","count":6},{"label":"Груши","count":5},{"label":"Манго","count":9}]}]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P2"][tid] = B["P2"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P2"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "ru") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
