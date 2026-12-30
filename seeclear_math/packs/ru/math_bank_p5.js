(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['ru']=r.LM_MATH_BANKS_BY_LANG['ru']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 5 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
        '<text x="108" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Основание ' + base + ' ' + u + '</text>' +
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
          '<text x="88" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Основание ' + base + ' ' + u + '</text>' +
          '<text x="196" y="64" font-size="11.5" font-weight="800" fill="#DC2626">' + h + ' ' + u + '</text>' +
          (slant ? '<text x="98" y="54" font-size="11" font-weight="700" fill="#475569">' + slant + ' ' + u + '</text>' : '') +
        '</svg>';
      }
      return '<svg viewBox="0 0 240 120" width="225" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="116,22 204,96 36,96" fill="#DCFCE7" stroke="#1E293B" stroke-width="2"/>' +
        '<line x1="116" y1="22" x2="116" y2="96" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4,3"/>' +
        '<rect x="116" y="86" width="10" height="10" fill="none" stroke="#DC2626" stroke-width="1.4"/>' +
        '<text x="120" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Основание ' + base + ' ' + u + '</text>' +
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
        '<text x="126" y="19" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Верхнее основание ' + top + ' ' + u + '</text>' +
        '<text x="126" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Нижнее основание ' + bot + ' ' + u + '</text>' +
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
        '<text x="117" y="115" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">Длина ' + L + ' ' + u + '</text>' +
        '<text x="200" y="96" font-size="11.5" font-weight="800" fill="#0369A1">Ширина ' + W + ' ' + u + '</text>' +
        '<text x="56" y="73" text-anchor="end" font-size="11.5" font-weight="800" fill="#047857">Высота ' + Hh + ' ' + u + '</text>' +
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
        [0, 'Север'], [45, 'Северо-восток'], [90, 'Восток'], [135, 'Юго-восток'],
        [180, 'Юг'], [225, 'Юго-запад'], [270, 'Запад'], [315, 'Северо-запад']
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
        '<text x="' + x0 + '" y="16" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Количество человек') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['ru'];
  B.P5 = B.P5 || {};

  // =========================================================================
  // 01. MATH-P5-01-LARGENUM：多位數與大數估算（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-01-LARGENUM'] = [
    function () { // T01 中國數字讀數（百萬位）
      var pack = H.pick([
        ['3 405 200', 'три миллиона четыреста пять тысяч двести', 'три миллиона четыреста пятьдесят тысяч двести', 'тридцать четыре миллиона пятьдесят тысяч двести', 'три миллиона четыреста ноль пять тысяч двести'],
        ['6 080 500', 'шесть миллионов восемьдесят тысяч пятьсот', 'шесть миллионов восемьсот тысяч пятьсот', 'шестьдесят миллионов восемьсот тысяч пятьсот', 'шесть миллионов восемьдесят пять тысяч'],
        ['8 500 040', 'восемь миллионов пятьсот тысяч сорок', 'восемь миллионов пятьдесят тысяч сорок', 'восемь миллионов пятьсот тысяч четыреста', 'восемьдесят пять миллионов сорок']
      ]);
      return H.mkQ(1, 'Запишите многозначное число « ' + pack[0] + ' » словами (прописью):',
        pack[1], [pack[2], pack[3], pack[4]], 'Разделяем число по 4 разряда (класс десятков тысяч и класс единиц): подряд идущие нули внутри класса читаются как один «ноль», а нули в конце класса не читаются.', { mode: 'mc' });
    },
    function () { // T02 中國數字寫作阿剌伯數字（千萬級）
      var pack = H.pick([
        ['двадцать миллионов пятьсот тысяч триста', '20 500 300', '20 050 300', '25 000 300', '2 050 300'],
        ['сорок три миллиона семьдесят', '43 000 070', '43 000 700', '40 300 070', '4 300 070'],
        ['семьдесят миллионов восемьдесят четыре тысячи', '70 084 000', '70 804 000', '7 008 400', '70 080 400']
      ]);
      return H.mkQ(1, 'Запиши число « ' + pack[0] + ' » цифрами:',
        pack[1], [pack[2], pack[3], pack[4]], 'Сначала записываем класс десятков тысяч, затем дополняем класс единиц до 4 разрядов (при нехватке ставим 0) и получаем ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 指出指定數字的數位（百萬位 / 十萬位 / 千萬位）
      var d = H.ri(2, 9);
      var num = d + ' 045 618';
      return H.mkQ(1, 'Среди четырёх чисел « ' + num + ' » цифра « ' + d + ' » в каком разряде находится?',
        'Разряд миллионов', ['Разряд сотен тысяч', 'Разряд десятков миллионов', 'разряд десятков тысяч'],
        'Если считать справа, 7-й разряд — это разряд миллионов, поэтому цифра ' + d + ' обозначает ' + d + ' 000 000。', { mode: 'fill' });
    },
    function () { // T04 指出指定數字所代表的數值
      var d = H.ri(3, 8);
      var num = '1' + d + ' 402 900';
      return H.mkQ(1, 'Среди четырёх чисел « ' + num + ' » цифра « ' + d + ' » обозначает?',
        d + ' 000 000', [d + '00 000', d + '0 000', d + '0 000 000'],
        d + ' стоит в разряде миллионов и обозначает ' + d + ' 000 000(' + d + ' млн).', { mode: 'mc' });
    },
    function () { // T05 四捨五入取約數至「萬位」
      var m = H.ri(23, 86), th = H.pick([6, 7, 8, 9]);
      var num = m * 10000 + th * 1000 + H.ri(100, 899);
      var ans = (m + 1) * 10000;
      return H.mkQ(1, 'Разбей ' + num.toLocaleString('en-US') + ' — округлите до 【десятков тысяч】:',
        ans.toLocaleString('en-US'), [(m * 10000).toLocaleString('en-US'), ((m + 1) * 1000).toLocaleString('en-US'), ((m + 10) * 10000).toLocaleString('en-US')],
        'При округлении до десятков тысяч смотрим на цифру тысяч « ' + th + ' » (≥ 5 — округляем вверх), увеличиваем десятки тысяч на 1, остальные заменяем нулями и получаем ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T06 四捨五入取約數至「十萬位」（捨去情況）
      var hm = H.ri(14, 78), tm = H.pick([1, 2, 3, 4]);
      var num = hm * 100000 + tm * 10000 + H.ri(1200, 8900);
      var ans = hm * 100000;
      return H.mkQ(1, 'Разбей ' + num.toLocaleString('en-US') + ' — округлите до 【сотен тысяч】:',
        ans.toLocaleString('en-US'), [((hm + 1) * 100000).toLocaleString('en-US'), (hm * 10000).toLocaleString('en-US'), (num - tm * 10000).toLocaleString('en-US')],
        'Смотрим на цифру десятков тысяч « ' + tm + ' » (< 5 — округляем вниз), сотни тысяч не меняются, следующие пять цифр заменяем нулями и получаем ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T07 四捨五入取約數至「百萬位」
      var mm = H.ri(2, 8), hm = H.pick([5, 6, 7, 8, 9]);
      var num = mm * 1000000 + hm * 100000 + H.ri(10000, 89000);
      var ans = (mm + 1) * 1000000;
      return H.mkQ(1, 'Общее число туристов в Гонконге за год составило ' + num.toLocaleString('en-US') + ' чел. Сколько это примерно, если округлить до 【миллионов】?',
        ans.toLocaleString('en-US'), [(mm * 1000000).toLocaleString('en-US'), ((mm + 1) * 100000).toLocaleString('en-US'), ((mm + 2) * 1000000).toLocaleString('en-US')],
        'Смотрим на цифру сотен тысяч: ' + hm + ' ≥ 5, добавляем 1 к миллионам и получаем ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T08 以「萬」為單位改寫整萬數
      var w = H.ri(125, 680);
      return H.mkQ(1, 'Разбей ' + (w * 10000).toLocaleString('en-US') + ' — выразите в «десятках тысяч» (по 10 000):',
        w + ' дес. тыс.', [(w * 10) + ' дес. тыс.', H.fmt(w / 10, 1) + ' дес. тыс.', (w * 100) + ' дес. тыс.'],
        'Уберите 4 нуля в конце, чтобы выразить в десятках тысяч: ' + w + ' дес. тыс.', { mode: 'fill' });
    },
    function () { // T09 以「億」為單位認識 9 位數
      var yi = H.ri(2, 9);
      return H.mkQ(1, 'Сколько десятков тысяч в 100 миллионах (1 и)? Если записать « ' + yi + ' и (×100 млн)» арабскими цифрами, сколько нулей стоит после ' + yi + ' ?',
        '10 000 десятков тысяч, после него 8 нулей', ['1000 десятков тысяч, после него 7 нулей', '100 десятков тысяч, после него 6 нулей', '100 000 десятков тысяч, после него 9 нулей'],
        '1 и (100 млн) = 100 000 000 = 10 000 десятков тысяч, всего после единицы 8 нулей.', { mode: 'mc' });
    },
    function () { // T10 比較多位數大小（含位數不同）
      return H.mkQ(1, 'Расположите следующие четыре многозначных числа в порядке возрастания (балл начисляется только за полностью верный порядок): 989 999, 1 002 000, 1 020 000, 998 999',
        '989 999 < 998 999 < 1 002 000 < 1 020 000',
        ['1 002 000 < 989 999 < 998 999 < 1 020 000', '989 999 < 998 999 < 1 020 000 < 1 002 000', '998 999 < 989 999 < 1 002 000 < 1 020 000'],
        'Сначала сравните количество разрядов (шестизначное < семизначного), а числа с одинаковым числом разрядов сравнивайте поразрядно, начиная со старшего.', { mode: 'mc' });
    },
    function () { // T11 大數估算（估計一堆物件總數：先數一小格再乘格數）
      var perBox = H.ri(18, 28), boxes = H.pick([12, 16, 20, 25]);
      var est = perBox * boxes;
      return H.mkQ(1, 'В библиотеке книжную стену разделили на ' + boxes + ' примерно одинаковых секций. В одной секции около ' + perBox + ' книг. Оцените, сколько примерно книг на всей стене?',
        'Примерно ' + est + ' кн.', ['Примерно ' + (perBox + boxes) + ' кн.', 'Примерно ' + (est * 10) + ' кн.', 'Примерно ' + Math.round(est / 2) + ' кн.'],
        'Оценка по выборке (по частям): ' + perBox + ' × ' + boxes + ' = ' + est + ' кн.', { mode: 'fill' });
    },
    function () { // T12 用指定數字卡排最大六位數
      return H.mkQ(1, 'Составьте 【наибольшее】 шестизначное число из карточек с цифрами «0, 2, 5, 7, 8, 9» (каждую карточку можно использовать только один раз):',
        '987 520', ['987 502', '987 250', '897 520'],
        'Расположите цифры от большей к меньшей слева направо, начиная со старшего разряда: 987 520.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 數字卡排「最小」六位數（最高位不可放 0！）
      return H.mkQ(2, 'Составьте 【наименьшее】 шестизначное число из карточек с цифрами «0, 0, 3, 5, 7, 9» (каждую карточку можно использовать только один раз):',
        '300 579', ['003 579', '305 079', '357 900'],
        'В старший разряд нельзя ставить 0! Сначала нужно поставить наименьшую ненулевую цифру 3, затем сразу после неё все нули, получаем 300 579.',
        { mode: 'mc', trap: 'В наименьшем многозначном числе старший разряд не может быть 0' });
    },
    function () { // T14 連續進位陷阱（例如 3 996 400 取至萬位 ＝ 4 000 000！）
      var lead = H.ri(2, 7);
      var num = lead * 1000000 + 996400;
      var ans = (lead + 1) * 1000000;
      return H.mkQ(2, 'Разбей ' + num.toLocaleString('en-US') + ' — округлите до 【десятков тысяч】:',
        ans.toLocaleString('en-US'), [(lead * 1000000 + 990000).toLocaleString('en-US'), (lead * 1000000 + 100000).toLocaleString('en-US'), (ans + 10000).toLocaleString('en-US')],
        'Ловушка цепного переноса! В тысячах цифра 6 (округляем вверх), из-за чего десятки тысяч 9→10 переходят в сотни тысяч 9→10 и доходят до миллионов: получаем ' + ans.toLocaleString('en-US') + '!',
        { mode: 'fill', trap: 'Цепной перенос через 9 при округлении' });
    },
    function () { // T15 反推近似值的【最大】和【最小】可能原數！（小五必考王牌陷阱！）
      var k = H.pick([40, 50, 60, 80]);
      var maxOrig = k * 10000 + 4999;
      var minOrig = k * 10000 - 5000;
      return H.mkQ(2, 'Некоторое целое число после округления до 【десятков тысяч】 даёт ' + (k * 10000).toLocaleString('en-US') + '. Каким 【наибольшим】 могло быть исходное число?',
        maxOrig.toLocaleString('en-US'), [minOrig.toLocaleString('en-US'), (k * 10000 + 4000).toLocaleString('en-US'), (k * 10000 + 5000).toLocaleString('en-US')],
        'Чтобы после округления вниз получилось ' + k + ' дес. тыс., цифра тысяч может быть максимум 4, а остальные разряды заполняем девятками, поэтому наибольшее число — ' + maxOrig.toLocaleString('en-US') + ' (а наименьшее — ' + minOrig.toLocaleString('en-US') + ')!',
        { mode: 'mc', trap: 'Нахождение наибольшего / наименьшего исходного числа по приближённому значению' });
    },
    function () { // T16 中國數字讀法「讀出兩個零 / 一個零都不讀」辨析
      return H.mkQ(2, 'Какое из следующих многозначных чисел при чтении по-китайски произносится 【без единого «нуля» (零)】?',
        '5 400 3000'.replace('3000', '3000').replace('5 400 3000', '54 003 000'),
        ['50 403 000', '54 000 300', '54 030 000'],
        'Читаем по классам (по 4 разряда): 5400 дес. тыс. 3000 (в китайской записи все нули стоят в конце класса десятков тысяч и класса единиц — ни один ноль не произносится!).',
        { mode: 'mc', trap: 'Правило: нули в конце класса (по 4 разряда) не читаются' });
    },
    function () { // T17 國際三位分節（逗號）vs 中文四位分節（萬、億）混淆！
      return H.mkQ(2, 'Что обозначает «12» в числе «12,340,000»?',
        '12 миллионов (1200 дес. тыс.)', ['12 десятков тысяч (120 тысяч)', '120 миллионов (1 и 2000 дес. тыс.)', '1200'],
        'Запятые делят число по 3 разряда (тысячи): 12,340,000 — 8-значное число, то есть 12 миллионов 340 тысяч (в китайском счёте по 4 разряда это «1234 дес. тыс.»), поэтому 12 обозначает 12 миллионов, или 1200 дес. тыс. (не спутайте из-за запятой со 120 тысячами!).',
        { mode: 'mc', trap: 'Ловушка группировки: по 3 разряда (запятые) и по 4 разряда' });
    },
    function () { // T18 同一數字「不同數位」所代表數值相差多少倍
      return H.mkQ(2, 'Во сколько раз значение левой цифры «4» больше значения правой цифры «4» в числе «4 840 000»?',
        'В 100 раз', ['В 10 раз', 'В 1000 раз', 'В 2 раза'],
        'Левая 4 стоит в разряде миллионов (4 000 000), а правая 4 — в разряде десятков тысяч (40 000). Разница в 2 разряда означает в 100 раз больше!',
        { mode: 'fill', trap: 'Кратное отношение одинаковых цифр в разных разрядах' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 近似值「最大與最小可能原數」相差多少？
      var base = H.pick([200000, 300000, 500000]);
      // 取至萬位：max = base + 4999, min = base - 5000 -> diff = 9999!
      return H.mkQ(3, 'Целое число после округления до 【десятков тысяч】 примерно равно ' + base.toLocaleString('en-US') + '. На сколько отличаются его наибольшее и наименьшее возможные значения?',
        '9 999', ['10 000', '5 000', '9 000'],
        'Наибольшее: ' + (base + 4999).toLocaleString('en-US') + ', наименьшее: ' + (base - 5000).toLocaleString('en-US') + ', разность: 4999 + 5000 = 9 999!',
        { mode: 'word', trap: 'Разность наибольшего и наименьшего исходных чисел при округлении = 9999' });
    },
    function () { // T20 同時滿足「最大雙數」與「約至十萬位為某數」的數字卡推理
      return H.mkQ(3, 'Составьте из цифр «0, 2, 4, 6, 7, 9» (каждая используется один раз) шестизначное 【нечётное】 число, ближайшее к 700 000:',
        '702 469', ['697 420', '702 496', '697 240'],
        'Сравним ближайшие к 700 000 варианты: 702 469 (разница 2 469) и 697 420 (чётное — не подходит! Наибольшее нечётное на 6 — это 694 207, разница 5 793). Значит, ближайшее нечётное число — 702 469!',
        { mode: 'mc', trap: 'Учёт одновременно ближайшего значения и чётности/нечётности' });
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
      return H.mkQ(1, 'Вычисли: ' + n1 + '/' + d1 + ' + ' + n2 + '/' + d2 + ' = ? (сократите дробь)',
        ans, [H.frac(n1 + n2, d1 + d2), H.mixedFrac(n1 * 2 + n2 + 1, d2), H.frac(n1 + n2, d2)],
        'Приводим к общему знаменателю ' + d2 + '：' + (n1 * 2) + '/' + d2 + ' + ' + n2 + '/' + d2 + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 基本異分母加法（互質分母）
      var pair = H.pick([[1, 2, 1, 3], [1, 3, 1, 4], [2, 3, 1, 4], [1, 4, 2, 5], [1, 3, 2, 5]]);
      var num = pair[0] * pair[3] + pair[2] * pair[1], den = pair[1] * pair[3];
      var ans = H.mixedFrac(num, den);
      return H.mkQ(1, 'Вычисли: ' + pair[0] + '/' + pair[1] + ' + ' + pair[2] + '/' + pair[3] + ' = ? (сократите дробь)',
        ans, [H.frac(pair[0] + pair[2], pair[1] + pair[3]), H.mixedFrac(num + 1, den), H.mixedFrac(Math.abs(pair[0] * pair[3] - pair[2] * pair[1]), den)],
        'Используем НОК = ' + den + ' для приведения к общему знаменателю: ' + (pair[0] * pair[3]) + '/' + den + ' + ' + (pair[2] * pair[1]) + '/' + den + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 基本異分母減法
      var pair = H.pick([[3, 4, 1, 3], [5, 6, 1, 4], [4, 5, 1, 2], [7, 8, 1, 3], [5, 6, 2, 5]]);
      var num = pair[0] * pair[3] - pair[2] * pair[1], den = pair[1] * pair[3];
      var ans = H.mixedFrac(num, den);
      return H.mkQ(1, 'Вычисли: ' + pair[0] + '/' + pair[1] + ' − ' + pair[2] + '/' + pair[3] + ' = ? (сократите дробь)',
        ans, [H.frac(Math.max(1, pair[0] - pair[2]), Math.max(2, pair[1] - pair[3])), H.mixedFrac(num + 2, den), H.mixedFrac(pair[0] * pair[3] + pair[2] * pair[1], den)],
        'Приводим к общему знаменателю, вычитаем и сокращаем дробь; получаем ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 異分母帶分數加法（不進位）
      var w1 = H.ri(1, 3), w2 = H.ri(1, 3);
      var ans = (w1 + w2) + ' 5/6';
      return H.mkQ(1, 'Вычисли: ' + w1 + ' 1/2 + ' + w2 + ' 1/3 = ?',
        ans, [(w1 + w2) + ' 2/5', (w1 + w2 + 1) + ' 1/6', (w1 + w2) + ' 1/6'],
        'Складываем целые части и получаем ' + (w1 + w2) + ', приводим дроби к общему знаменателю: 3/6 + 2/6 = 5/6, итого ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 異分母帶分數加法（滿 1 進位）
      var w1 = H.ri(1, 3), w2 = H.ri(1, 2);
      // 3/4 + 2/3 = 17/12 = 1 又 5/12
      var ans = (w1 + w2 + 1) + ' 5/12';
      return H.mkQ(1, 'Вычисли: ' + w1 + ' 3/4 + ' + w2 + ' 2/3 = ? (сократите дробь)',
        ans, [(w1 + w2) + ' 5/12', (w1 + w2) + ' 5/7', (w1 + w2 + 1) + ' 1/12'],
        '3/4 + 2/3 = 9/12 + 8/12 = 17/12 = 1 5/12, вместе с целыми частями (' + w1 + '+' + w2 + ') с переносом получаем ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 異分母帶分數減法（不退位）
      var w1 = H.ri(3, 6), w2 = H.ri(1, 2);
      // 5/6 - 1/4 = 7/12
      var ans = (w1 - w2) + ' 7/12';
      return H.mkQ(1, 'Вычисли: ' + w1 + ' 5/6 − ' + w2 + ' 1/4 = ?',
        ans, [(w1 - w2) + ' 4/2', (w1 - w2) + ' 1/3', (w1 - w2 - 1) + ' 7/12'],
        'Общий знаменатель 12: 10/12 − 3/12 = 7/12, целая часть ' + w1 + ' − ' + w2 + ' = ' + (w1 - w2) + ', получаем ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 三個異分母分數連加
      // 1/2 + 1/3 + 1/6 = 1; or 1/2 + 1/4 + 1/8 = 7/8; or 1/3 + 1/4 + 1/6 = 3/4
      var pack = H.pick([
        ['1/2 + 1/4 + 1/8', '7/8', '3/14', '5/8', '1'],
        ['1/3 + 1/4 + 1/6', '3/4', '3/13', '5/6', '7/12'],
        ['1/2 + 1/3 + 1/4', '1 1/12', '3/9', '11/12', '1 1/6']
      ]);
      return H.mkQ(1, 'Вычисли: ' + pack[0] + ' = ? (сократите дробь)', pack[1], [pack[2], pack[3], pack[4]],
        'Сначала находим НОК трёх знаменателей, приводим к общему знаменателю, складываем и сокращаем дробь; получаем ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T08 整數減分數（借 1 化假分數）
      var w = H.ri(3, 7), d = H.pick([5, 6, 8, 9]), n = H.ri(1, d - 1);
      var ans = (w - 1) + ' целых ' + H.frac(d - n, d);
      return H.mkQ(1, 'Вычисли: ' + w + ' − ' + H.frac(n, d) + ' = ? (сократите дробь)',
        ans, [w + ' целых ' + H.frac(d - n, d), (w - 1) + ' целых ' + H.frac(n, d), (w - 1) + ''],
        'Разбей ' + w + ' занимаем 1 и записываем как ' + (w - 1) + ' целых ' + d + '/' + d + ', затем вычитаем и получаем ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 找兩個分母的最小公分母（L.C.M.）
      var pair = H.pick([[6, 8, 24], [4, 6, 12], [6, 9, 18], [8, 12, 24], [9, 12, 36]]);
      return H.mkQ(1, 'Какой 【наименьший общий знаменатель】 удобнее всего использовать при вычислении «1/' + pair[0] + ' + 1/' + pair[1] + ' »?',
        String(pair[2]), [String(pair[0] * pair[1]), String(pair[0] + pair[1]), String(H.gcd(pair[0], pair[1]))],
        pair[0] + ' и ' + pair[1] + ' — наименьшее общее кратное (НОК) равно ' + pair[2] + '。', { mode: 'mc' });
    },
    function () { // T10 絲帶接駁總長度（米）
      var nm = H.pick(H.NAMES);
      var w1 = H.ri(1, 2), w2 = H.ri(1, 2);
      var ans = (w1 + w2) + ' 11/12 м';
      return H.mkQ(1, nm + ' Есть красная лента длиной ' + w1 + ' 1/4 м и синяя лента длиной ' + w2 + ' 2/3 м. Какова общая длина двух лент в метрах?',
        ans, [(w1 + w2) + ' 3/7 м', (w1 + w2 + 1) + ' 1/12 м', (w1 + w2) + ' 5/12 м'],
        '1/4 + 2/3 = 3/12 + 8/12 = 11/12; всего ' + ans + '。', { mode: 'word' });
    },
    function () { // T11 果汁飲用後餘下多少升
      var w = H.ri(2, 4);
      // w 又 3/4 - 2/5 = w 又 7/20
      var ans = w + ' 7/20 л';
      return H.mkQ(1, 'В холодильнике было ' + w + ' 3/4 л молока. ' + H.pick(H.NAMES) + ' После того как на завтрак выпили 2/5 л, сколько литров молока осталось?',
        ans, [w + ' 1/1 л', (w - 1) + ' 7/20 л', w + ' 11/20 л'],
        'Общий знаменатель 20: 15/20 − 8/20 = 7/20, осталось ' + ans + '。', { mode: 'word' });
    },
    function () { // T12 異分母分數比較大小（差多少）
      return H.mkQ(1, 'На сколько «5/6» больше, чем «3/4»? (ответ сократите до несократимой дроби)',
        '1/12', ['2/2', '1/6', '1/4'],
        '5/6 − 3/4 = 10/12 − 9/12 = 1/12。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 帶分數退位減法（分數不夠減須向整數借 1！）
      var w1 = H.ri(4, 7), w2 = H.ri(1, 2);
      // w1 又 1/4 - w2 又 2/3 = (w1-w2-1) 又 (15-8)/12 = (w1-w2-1) 又 7/12
      var ans = (w1 - w2 - 1) + ' 7/12';
      var wrong = (w1 - w2) + ' 5/12';
      return H.mkQ(2, 'Вычисли: ' + w1 + ' 1/4 − ' + w2 + ' 2/3 = ? (сократите дробь)',
        ans, [wrong, (w1 - w2) + ' 7/12', (w1 - w2 - 1) + ' 5/12'],
        'Ловушка вычитания с заёмом! Из 3/12 нельзя вычесть 8/12, нужно занять 1 у целой части, превратить в 15/12 и вычесть (15/12 − 8/12 = 7/12); не меняйте дроби местами, чтобы ошибочно не получить ' + wrong + '!',
        { mode: 'mc', trap: 'Заём единицы при вычитании смешанных чисел с разными знаменателями' });
    },
    function () { // T14 加減混合去括號變號陷阱（a - (b + c) vs a - (b - c)）
      // 4 - (1 又 1/2 + 3/4) = 4 - 2 又 1/4 = 1 又 3/4
      return H.mkQ(2, 'Вычислите: 4 − (1 1/2 + 3/4) = ? (сократите дробь)',
        '1 3/4', ['3 1/4', '2 1/4', '1 1/4'],
        'Сначала вычисляем в скобках: 1 2/4 + 3/4 = 2 1/4; затем 4 − 2 1/4 = 1 3/4 (не пропустите скобки, иначе получится ошибочное 4 − 1 1/2 + 3/4 = 3 1/4!).',
        { mode: 'fill', trap: 'Приоритет скобок и сложение после знака минус' });
    },
    function () { // T15 逆向比較（A 比 B 少 X，已知 A 求 B！）
      var p = H.pickTwo(H.NAMES);
      // A = 2 又 3/5 kg，比 B 少 3/4 kg -> B = 2 又 3/5 + 3/4 = 3 又 7/20 kg
      return H.mkQ(2, p[0] + ': рюкзак весит 2 3/5 кг и он 【легче】 на 3/4 кг, чем рюкзак (' + p[1] + '). А сколько килограммов весит рюкзак (' + p[1] + ')?',
        '3 7/20 кг', ['1 17/20 кг', '2 17/20 кг', '3 3/20 кг'],
        'Ловушка обратного сравнения! ' + p[0] + ' — легче, значит ' + p[1] + ' — тяжелее, поэтому нужно складывать: 2 12/20 + 15/20 = 3 7/20 кг (не вычитайте только потому, что есть слово «легче»!).',
        { mode: 'word', trap: 'Обратное сравнение: A легче B на X, найти B' });
    },
    function () { // T16 分母相加常見錯法辨析（1/2 + 1/3 ≠ 2/5！）
      return H.mkQ(2, H.pick(H.NAMES) + ' При вычислении «2/5 + 1/3» числители сложили с числителями, а знаменатели — со знаменателями и получили «3/8». Правильный ответ больше или меньше, чем «3/8»? На сколько больше / меньше?',
        'Больше, на 43/120', ['Они равны', 'Меньше, на 1/15', 'Больше, на 11/15'],
        'Верно: 2/5 + 1/3 = 6/15 + 5/15 = 11/15; 11/15 − 3/8 = 88/120 − 45/120 = 43/120! Знаменатели нельзя складывать напрямую.',
        { mode: 'mc', trap: 'Ошибка раздельного сложения числителей и знаменателей' });
    },
    function () { // T17 帶分數單位混用（小時與分鐘：1 又 1/4 小時 ＋ 40 分鐘）
      return H.mkQ(2, H.pick(H.NAMES) + ' На повторение китайского языка ушло 1 1/4 часа, а на математику — 40 минут. Сколько всего 【часов】 заняло повторение? (запишите в виде несократимого смешанного числа)',
        '1 11/12 ч', ['1 41/60 ч', '2 1/12 ч', '1 3/4 ч'],
        'Сначала переведём 40 минут в часы: 40/60 = 2/3 ч; 1 1/4 + 2/3 = 1 3/12 + 8/12 = 1 11/12 ч.',
        { mode: 'word', trap: 'Смешанные единицы времени: дробные часы и минуты' });
    },
    function () { // T18 結果忘記「約至最簡」扣分陷阱！
      // 5/12 + 1/4 = 8/12 = 2/3
      return H.mkQ(2, 'Вычислите: 5/12 + 1/4 = ? (дробь обязательно сократите до несократимой)',
        '2/3', ['8/12', '6/16', '3/4'],
        '5/12 + 3/12 = 8/12, но по строгому правилу начальной школы (с 4-го класса) дробь обязательно нужно сократить до несократимой и получить 2/3 (за ответ 8/12 снижают балл или ставят 0).',
        { mode: 'mc', trap: 'Дробный ответ обязательно нужно сократить' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 兩段剪繩再比較（先算總用去再求餘下）
      // 原長 5 米，第一次剪 1 又 5/6 米，第二次比第一次多剪 1/4 米，還餘多少米？
      // 第2次 = 1 又 10/12 + 3/12 = 2 又 1/12；共用 = 3 又 11/12；餘 = 1 又 1/12 米
      return H.mkQ(3, 'От ленты длиной 5 м в первый раз отрезали 1 5/6 м, а во второй раз — на 1/4 м больше, чем в первый. Сколько метров ленты осталось? (Обязательно запишите выражение со скобками.)',
        '1 1/12 м', ['2 11/12 м', '1 11/12 м', '3 1/12 м'],
        'Во второй раз отрезали 1 5/6 + 1/4 = 2 1/12 м; осталось = 5 − (1 5/6 + 2 1/12) = 5 − 3 11/12 = 1 1/12 м.',
        { mode: 'word', trap: 'Многошаговое сравнение + выражение со скобками' });
    },
    function () { // T20 湊整巧算（交換律配同分母先加！）
      // (3 又 5/8 + 2 又 4/9) + (1 又 3/8 - 4/9) = 5 + 2 = 7!
      var w1 = H.ri(2, 4), w2 = H.ri(1, 3), w3 = H.ri(1, 2);
      var ans = w1 + w2 + w3 + 1;
      return H.mkQ(3, 'Удобный способ: ' + w1 + ' 5/8 + ' + w2 + ' 4/9 + ' + w3 + ' 3/8 − 4/9 = ?',
        String(ans), [String(ans - 1), ans + ' 1/8', String(ans + 1)],
        'Сгруппируем дроби с одинаковыми знаменателями (переместительное свойство сложения): (' + w1 + ' 5/8 + ' + w3 + ' 3/8) + (' + w2 + ' 4/9 − 4/9) = ' + (w1 + w3 + 1) + ' + ' + w2 + ' = ' + ans + '!',
        { mode: 'fill', trap: 'Удобный счёт: группировка дробей с одинаковыми знаменателями' });
    }
  ];

  // =========================================================================
  // 03. MATH-P5-03-FRACMUL：分數乘法與交叉約分（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-03-FRACMUL'] = [
    function () { // T01 分數乘整數
      var d = H.pick([4, 5, 6, 8]), n = H.ri(1, d - 1), k = d * H.ri(2, 4);
      var ans = (n * k) / d;
      return H.mkQ(1, 'Вычисли: ' + H.frac(n, d) + ' × ' + k + ' = ?',
        String(ans), [String(ans + n), H.frac(n, d * k), String(k - n)],
        'Сначала сократим целое число и знаменатель: ' + k + ' ÷ ' + d + ' = ' + (k / d) + ', затем умножим на числитель и получим ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 真分數乘真分數（可交叉約分）
      var pack = H.pick([
        ['3/4 × 8/9', '2/3', '24/36', '1/3', '3/2'],
        ['5/6 × 3/10', '1/4', '15/60', '1/2', '3/4'],
        ['4/7 × 14/15', '8/15', '56/105', '4/15', '7/15'],
        ['6/11 × 22/27', '4/9', '132/297', '2/9', '8/9']
      ]);
      return H.mkQ(1, 'Вычисли: ' + pack[0] + ' = ? (сначала выполните перекрёстное сокращение, ответ сократите до несократимой дроби)',
        pack[1], [pack[2], pack[3], pack[4]],
        'Сначала перекрёстно сократим числители и знаменатели, затем умножим; несократимый ответ: ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T03 帶分數乘整數（先化假分數！）
      var w = H.ri(1, 3), d = H.pick([4, 5, 6]), n = 1, k = d * 2;
      var ans = (w * d + n) * 2;
      return H.mkQ(1, 'Вычисли: ' + w + ' целых ' + n + '/' + d + ' × ' + k + ' = ?',
        String(ans), [String(w * k + n), String(ans - 2), String(ans + d)],
        'Сначала переведём смешанное число в неправильную дробь ' + (w * d + n) + '/' + d + ', затем сократим с ' + k + ' и получим ' + ans + ' (ни в коем случае не умножайте только целые части!).', { mode: 'fill' });
    },
    function () { // T04 帶分數乘真分數
      // 2 又 2/5 × 5/8 = 12/5 × 5/8 = 3/2 = 1 又 1/2
      var pack = H.pick([
        ['2 2/5 × 5/8', '1 1/2', '2 1/4', '3/4', '1 1/4'],
        ['1 3/7 × 7/15', '2/3', '1 1/5', '1/3', '1 2/3'],
        ['3 1/3 × 3/5', '2', '3 1/5', '1 2/3', '3']
      ]);
      return H.mkQ(1, 'Вычисли: ' + pack[0] + ' = ? (сократите дробь)', pack[1], [pack[2], pack[3], pack[4]],
        'Сначала переведём смешанное число в неправильную дробь, затем выполним перекрёстное сокращение и получим ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數乘帶分數
      var pack = H.pick([
        ['1 1/2 × 1 1/3', '2', '1 1/6', '2 1/6', '1 2/3'],
        ['2 1/4 × 1 1/3', '3', '2 1/12', '2 1/3', '3 1/4'],
        ['1 3/5 × 1 1/4', '2', '1 3/20', '2 3/20', '1 4/5']
      ]);
      return H.mkQ(1, 'Вычисли: ' + pack[0] + ' = ? (сократите дробь)', pack[1], [pack[2], pack[3], pack[4]],
        'Оба смешанных числа нужно перевести в неправильные дроби, а затем перекрёстно сократить и умножить (нельзя умножать отдельно целые и дробные части!), получим ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T06 三個分數連乘
      var pack = H.pick([
        ['2/3 × 3/4 × 4/5', '2/5', '1/5', '3/5', '24/60'],
        ['3/5 × 5/7 × 7/9', '1/3', '3/9', '2/3', '1/9'],
        ['4/9 × 3/8 × 6/5', '1/5', '2/5', '3/10', '72/360']
      ]);
      return H.mkQ(1, 'Вычисли: ' + pack[0] + ' = ? (сократите дробь)', pack[1], [pack[2], pack[3], pack[4]],
        'При умножении трёх дробей можно сразу перекрёстно сократить общие множители, получим ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T07 求一個數的幾分之幾（一步應用題）
      var tot = H.pick([36, 48, 60, 72]);
      var num = H.pick([2, 3, 5]), den = H.pick([4, 6]);
      if (num >= den) num = den - 1;
      var ans = (tot * num) / den;
      return H.mkQ(1, 'В книжном уголке всего ' + tot + ' книг со сказками, из них ' + H.frac(num, den) + ' — книги на китайском языке. Сколько книг на китайском языке?',
        ans + ' кн.', [(tot - ans) + ' кн.', (ans + 4) + ' кн.', Math.round(tot / den) + ' кн.'],
        tot + ' × ' + H.frac(num, den) + ' = ' + ans + ' кн.', { mode: 'fill' });
    },
    function () { // T08 分數單位換算（小時化分鐘 / 米化厘米）
      var f = H.pick([[3, 4, 45], [2, 3, 40], [5, 6, 50], [7, 12, 35], [4, 5, 48]]);
      return H.mkQ(1, f[0] + '/' + f[1] + ' ч — это сколько минут?',
        f[2] + ' мин', [(f[2] + 10) + ' мин', (60 - f[2]) + ' мин', (f[0] * 10) + ' мин'],
        '1 час = 60 минут: ' + f[0] + '/' + f[1] + ' × 60 = ' + f[2] + ' минут.', { mode: 'fill' });
    },
    function () { // T09 長方形面積（分數長 × 分數闊）
      var ans = '3 3/4 m²';
      return H.mkQ(1, 'Длина прямоугольного холста 2 1/2 м, ширина 1 1/2 м. Чему равна его площадь (в m²)?',
        ans, ['2 1/4 m²', '4 m²', '8 m²'],
        '5/2 × 3/2 = 15/4 = 3 3/4 m² (не ошибитесь, умножив 2×1 и 1/2×1/2 и получив 2 1/4!).', { mode: 'fill' });
    },
    function () { // T10 乘以真分數積變小、乘以大於 1 的假分數積變大
      return H.mkQ(1, 'Не вычисляя, определите, в каком из следующих выражений произведение 【меньше】 3/5?',
        '3/5 × 4/7', ['3/5 × 7/4', '3/5 × 1 1/3', '3/5 × 5/5'],
        'При умножении на правильную дробь меньше 1 (4/7) произведение меньше исходного числа; при умножении на число больше 1 — увеличивается.', { mode: 'mc' });
    },
    function () { // T11 求餘下數量（總數 × (1 − 用去分數)）
      var tot = H.pick([40, 48, 64, 80]);
      var ans = (tot * 5) / 8;
      return H.mkQ(1, H.pick(H.NAMES) + ' Есть ' + tot + ' руб. карманных денег. После покупки канцтоваров на 3/8 всей суммы, сколько рублей осталось?',
        ans + ' руб.', [(tot - ans) + ' руб.', (ans - 5) + ' руб.', (tot / 8) + ' руб.'],
        'Остаток составляет 1 − 3/8 = 5/8; осталось ' + tot + ' × 5/8 = ' + ans + ' руб.', { mode: 'word' });
    },
    function () { // T12 買幾包相同重量的食物（帶分數乘整數應用）
      var bags = H.pick([4, 6, 8]);
      var ans = (bags * 3) / 4; // 每包 3/4 kg
      return H.mkQ(1, 'Масса одного пакета риса — 3/4 кг, всего ' + H.pick(H.ADULTS) + ' Купили ' + bags + ' пак. Сколько всего килограммов они весят?',
        H.mixedFrac(bags * 3, 4) + ' кг', [H.mixedFrac(bags, 4) + ' кг', (bags + 3) + ' кг', (ans + 1) + ' кг'],
        '3/4 × ' + bags + ' = ' + H.mixedFrac(bags * 3, 4) + ' кг.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 「吃去 1/4 公斤」vs「吃去整盒的 1/4」經典對比陷阱！
      var tot = H.pick([2, 3, 4]);
      var ans = (tot - 1) + ' 3/4 кг';
      var wrong = H.mixedFrac(tot * 3, 4) + ' кг';
      return H.mkQ(2, 'Коробка клубники весит ' + tot + ' кг. Семья съела 【1/4 кг】 (обратите внимание на единицу измерения!). Сколько килограммов осталось?',
        ans, [wrong, '1/4 кг', (tot - 1) + ' 1/4 кг'],
        'Классическая ловушка в условии! «1/4 кг» с единицей измерения обозначает конкретную массу, нужно вычитание: ' + tot + ' − 1/4 = ' + ans + ' (только если бы не было «кг», мы бы умножали: ' + wrong + '!)。',
        { mode: 'mc', trap: 'Дроби: «с единицей (вычитание)» против «без единицы (умножение)»' });
    },
    function () { // T14 帶分數乘帶分數切忌「整數乘整數、分數乘分數」！
      return H.mkQ(2, H.pick(H.NAMES) + ' При вычислении «2 1/2 × 2 1/2» ученица написала «2×2 + 1/2×1/2 = 4 1/4». На сколько правильный ответ больше её ошибочного?',
        '2', ['0 (она посчитала правильно)', '1 3/4', '1'],
        'Правильно: 5/2 × 5/2 = 25/4 = 6 1/4; больше 4 1/4 на 2 (при умножении смешанных чисел их обязательно переводить в неправильные дроби!).',
        { mode: 'mc', trap: 'При умножении смешанных чисел нельзя отдельно умножать целые и дробные части' });
    },
    function () { // T15 連續「佔餘下的幾分之幾」（先算餘下再乘！）
      var tot = H.pick([60, 90, 120]);
      // 第一天看 1/3（餘 2/3），第二天看餘下的 1/4（= 2/3 × 1/4 = 1/6），問第二天看多少頁
      var day2 = tot / 6;
      return H.mkQ(2, H.pick(H.NAMES) + ' В книге комиксов ' + tot + ' стр. В первый день прочитали 1/3 всей книги, а во второй — 1/4 【от остатка】. Сколько страниц прочитали во второй день?',
        day2 + ' стр.', [(tot / 4) + ' стр.', (tot / 3) + ' стр.', (tot / 2) + ' стр.'],
        'После первого дня осталось ' + tot + ' × (1 − 1/3) = ' + (tot * 2 / 3) + ' стр.; во второй день прочитали ' + (tot * 2 / 3) + ' × 1/4 = ' + day2 + ' стр. (нельзя сразу умножать на ' + tot + ' × 1/4!)。',
        { mode: 'word', trap: 'Дробь «от оставшейся части»' });
    },
    function () { // T16 隱藏數量（「半打」/「一打」乘分數重量）
      var ans = '4 1/2 кг'; // 12 × 3/8 = 9/2 = 4 又 1/2
      return H.mkQ(2, 'Одна банка консервов весит 3/8 кг. Сколько килограммов весит 【дюжина】 таких банок?',
        ans, ['2 1/4 кг', '3 3/8 кг', '9 кг'],
        'Скрытое число «дюжина = 12 шт.»: 3/8 × 12 = 9/2 = 4 1/2 кг.',
        { mode: 'fill', trap: 'Скрытое число: дюжина = 12' });
    },
    function () { // T17 乘法分配律巧算（(3/4 + 2/5) × 20）
      var ans = 15 + 8; // 23
      return H.mkQ(2, 'Вычислите: (3/4 + 2/5) × 20 = ?',
        String(ans), ['17', '20', '25'],
        'Используем распределительное свойство умножения и сократим по отдельности: 3/4 × 20 + 2/5 × 20 = 15 + 8 = 23.',
        { mode: 'fill', trap: 'Распределительное свойство умножения дробей' });
    },
    function () { // T18 先乘後減 vs 括號優先（5/6 − 1/6 × 3）
      return H.mkQ(2, 'Вычислите: 5/6 − 1/6 × 3 = ? (сократите до несократимой дроби)',
        '1/3', ['2', '2/3', '1/2'],
        'Ловушка на порядок действий! Сначала умножение: 1/6 × 3 = 1/2, затем вычитание: 5/6 − 3/6 = 2/6 = 1/3 (нельзя сначала вычитать: 4/6 × 3 = 2!).',
        { mode: 'mc', trap: 'Сначала умножение, потом вычитание (осторожно с порядком слева направо)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 連續減去「餘下分數」求最後剩餘
      var tot = H.pick([80, 120, 160]);
      // 用去 1/4（餘 3/4），再用去餘下的 1/3（餘 3/4 × 2/3 = 1/2）
      var left = tot / 2;
      return H.mkQ(3, 'В баке было ' + tot + ' л воды. Утром израсходовали 1/4 всей воды, а днём — 1/3 【от остатка】. Сколько литров воды осталось? (Обязательно запишите выражение со скобками.)',
        left + ' л', [H.fmt(H.rd(tot * (1 - 1 / 4 - 1 / 3), 1)) + ' л', (tot / 4) + ' л', (tot * 3 / 4) + ' л'],
        'Выражение: ' + tot + ' × (1 − 1/4) × (1 − 1/3) = ' + tot + ' × 3/4 × 2/3 = ' + left + ' л.',
        { mode: 'word', trap: 'Последовательное умножение дробей от остатка' });
    },
    function () { // T20 提取公因數巧算（3/7 × 11 + 3/7 × 3）
      var a = H.ri(5, 11), b = 14 - a;
      var num = H.pick([2, 3, 4, 5]);
      var ans = num * 2;
      return H.mkQ(3, 'Удобный способ: ' + num + '/7 × ' + a + ' + ' + num + '/7 × ' + b + ' = ?',
        String(ans), [String(ans + num), String(num), String(ans - 1)],
        'Вынесение общего множителя ' + num + '/7：' + num + '/7 × (' + a + ' + ' + b + ') = ' + num + '/7 × 14 = ' + ans + '!',
        { mode: 'fill', trap: 'Удобный счёт: вынесение общего множителя с дробями' });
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
      return H.mkQ(1, 'Вычисли: ' + a + ' ÷ ' + n + '/' + d + ' = ?',
        String(ans), [H.mixedFrac(a * n, d), String(Math.round(ans / 2)), String(ans + d)],
        'Деление на дробь равно умножению на обратную ей дробь: ' + a + ' × ' + d + '/' + n + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 真分數除以整數
      var n = H.pick([4, 6, 8, 9]), d = n + H.pick([1, 3, 5]);
      var g = H.gcd(n, d); n /= g; d /= g;
      var k = H.pick([2, 3]);
      var ans = H.frac(n, d * k);
      return H.mkQ(1, 'Вычисли: ' + n + '/' + d + ' ÷ ' + k + ' = ? (сократите дробь)',
        ans, [H.mixedFrac(n * k, d), H.frac(n, d), H.frac(n + 1, d * k)],
        'Разделить на ' + k + ' — значит умножить на 1/' + k + '：' + n + '/' + d + ' × 1/' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 真分數除以真分數（倒數交叉約分）
      var pack = H.pick([
        ['3/4 ÷ 9/8', '2/3', '27/32', '3/2', '1/3'],
        ['5/6 ÷ 5/12', '2', '1/2', '25/72', '4'],
        ['4/9 ÷ 2/3', '2/3', '8/27', '3/2', '1/3'],
        ['7/8 ÷ 7/4', '1/2', '2', '49/32', '1/4']
      ]);
      return H.mkQ(1, 'Вычисли: ' + pack[0] + ' = ? (сократите дробь)', pack[1], [pack[2], pack[3], pack[4]],
        'Делимое оставляем без изменений, заменяем «÷» на «×» и переворачиваем делитель, после сокращения получаем ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T04 帶分數除以整數
      var pack = H.pick([
        ['2 2/5 ÷ 4', '3/5', '2 1/10', '9 3/5', '2/5'],
        ['3 1/3 ÷ 5', '2/3', '16 2/3', '3/5', '1 2/3'],
        ['4 1/2 ÷ 3', '1 1/2', '13 1/2', '1 1/6', '2 1/2']
      ]);
      return H.mkQ(1, 'Вычисли: ' + pack[0] + ' = ? (сократите дробь)', pack[1], [pack[2], pack[3], pack[4]],
        'Сначала переведём смешанное число в неправильную дробь, затем умножим на число, обратное целому, и после сокращения получим ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數除以帶分數
      var pack = H.pick([
        ['2 1/4 ÷ 1 1/2', '1 1/2', '2 1/2', '3 3/8', '2/3'],
        ['3 1/3 ÷ 1 2/3', '2', '3', '1/2', '5 5/9'],
        ['2 2/5 ÷ 1 1/5', '2', '2 2/25', '1/2', '3']
      ]);
      return H.mkQ(1, 'Вычисли: ' + pack[0] + ' = ? (сократите дробь)', pack[1], [pack[2], pack[3], pack[4]],
        'Оба смешанных числа сначала переведём в неправильные дроби, затем умножим на обратную дробь и после сокращения получим ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T06 認識「倒數」（哪個數的倒數是 3/7？）
      var pair = H.pick([['2 1/3', '3/7'], ['1 2/5', '5/7'], ['1 3/4', '4/7']]);
      return H.mkQ(1, 'Какое число является обратным смешанному числу « ' + pair[0] + ' »?',
        pair[1], ['2 3/1', '7/3', '1/2'],
        'Сначала переведём смешанное число в неправильную дробь, затем поменяем местами числитель и знаменатель и получим обратное число ' + pair[1] + ' (произведение этих двух чисел всегда равно 1).', { mode: 'mc' });
    },
    function () { // T07 包含除法應用（每袋裝幾分之幾公斤，共可裝多少袋）
      var cap = H.pick([[3, 4], [2, 5], [3, 5]]);
      var bags = H.ri(6, 12);
      var tot = H.mixedFrac(cap[0] * bags, cap[1]);
      return H.mkQ(1, 'В рисовом магазине есть ' + tot + ' кг риса. Если фасовать по ' + cap[0] + '/' + cap[1] + ' кг в каждый пакет, сколько полных пакетов получится?',
        bags + ' пак.', [(bags + 2) + ' пак.', (bags - 1) + ' пак.', Math.round(bags / 2) + ' пак.'],
        'Количество пакетов = ' + tot + ' ÷ ' + cap[0] + '/' + cap[1] + ' = ' + bags + ' пак.', { mode: 'word' });
    },
    function () { // T08 分數乘除混合（3/4 × 2/5 ÷ 3/10）
      return H.mkQ(1, 'Вычислите: 3/4 × 2/5 ÷ 3/10 = ? (сократите до несократимой дроби)',
        '1', ['9/100', '2', '1/2'],
        'Заменим всё умножением: 3/4 × 2/5 × 10/3 = 1.', { mode: 'fill' });
    },
    function () { // T09 分數四則混合（先除後加）
      // 1/2 + 3/4 ÷ 3/2 = 1/2 + 1/2 = 1
      return H.mkQ(1, 'Вычислите: 1/2 + 3/4 ÷ 3/2 = ? (сократите до несократимой дроби)',
        '1', ['5/6', '1 1/4', '3/4'],
        'Сначала выполним деление: 3/4 × 2/3 = 1/2, затем сложение: 1/2 + 1/2 = 1.', { mode: 'fill' });
    },
    function () { // T10 括號優先的分數混合運算
      // (2/3 + 1/6) ÷ 5/6 = (5/6) × (6/5) = 1
      return H.mkQ(1, 'Вычислите: (2/3 + 1/6) ÷ 5/6 = ?',
        '1', ['13/15', '25/36', '2'],
        'Сначала вычислим в скобках: 4/6 + 1/6 = 5/6, затем разделим на 5/6 и получим 1.', { mode: 'fill' });
    },
    function () { // T11 已知長方形面積與長，求闊（分數除法）
      // 面積 3 又 3/4 m²，長 2 又 1/2 m -> 闊 = 15/4 × 2/5 = 3/2 = 1 又 1/2 m
      return H.mkQ(1, 'Площадь прямоугольной клумбы равна 3 3/4 m², длина — 2 1/2 м. Чему равна её ширина (в м)?',
        '1 1/2 м', ['1 1/4 м', '9 3/8 м', '2 м'],
        'Ширина = площадь ÷ длина = 15/4 ÷ 5/2 = 15/4 × 2/5 = 1 1/2 м.', { mode: 'word' });
    },
    function () { // T12 商的大小規律判斷（除以真分數商變大！）
      return H.mkQ(1, 'В каком из следующих выражений результат 【больше】 4/5?',
        '4/5 ÷ 2/3', ['4/5 × 2/3', '4/5 ÷ 3/2', '4/5 ÷ 1 1/4'],
        'Деление на правильную дробь меньше 1 (2/3) равно умножению на обратную дробь больше 1 (3/2), поэтому частное больше исходного числа!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 分數包含除法「餘下多少升」（切忌把分數商的小數／真分數部分當餘數！）
      // 2 升 ÷ 3/5 升 = 10/3 = 3 又 1/3 瓶 -> 最多 3 瓶，餘下 = 2 - 3 × 3/5 = 1/5 升（絕非 1/3 升！）
      return H.mkQ(2, H.pick(H.ADULTS) + ' 2 л сока разливают по бутылкам по 3/5 л в каждую. Сколько полных бутылок получится и сколько литров сока останется?',
        '3 бутылки, останется 1/5 л', ['3 бутылки, останется 1/3 л', '4 бутылки, останется 0 л', '3 бутылки, останется 2/5 л'],
        'Главная ловушка! 2 ÷ 3/5 = 3 1/3 бутылки, где «1/3» означает 1/3 бутылки, а не 1/3 л! На самом деле остаётся 2 − 3 × 3/5 = 1/5 л (или 1/3 × 3/5 = 1/5 л)!',
        { mode: 'mc', trap: 'Ловушка с остатком при делении дробей (1/3 бутылки ≠ 1/3 л)' });
    },
    function () { // T14 連除陷阱：a ÷ b ÷ c（兩個除數都要翻轉，絕不可先把後面相除！）
      // 3/4 ÷ 1/2 ÷ 3/2 = 3/4 × 2 × 2/3 = 1 (vs wrong 3/4 ÷ (1/2÷3/2) = 9/4)
      return H.mkQ(2, 'Вычислите: 3/4 ÷ 1/2 ÷ 3/2 = ? (сократите до несократимой дроби)',
        '1', ['2 1/4', '9/16', '1/2'],
        'Слева направо последовательно заменяем оба делителя на обратные дроби при умножении: 3/4 × 2/1 × 2/3 = 1 (у деления нет сочетательного свойства, нельзя сначала вычислять 1/2 ÷ 3/2!).',
        { mode: 'mc', trap: 'При последовательном делении дробей нельзя группировать два последних числа' });
    },
    function () { // T15 逆向求原總數（已知幾分之幾對應多少，求全部）
      var part = H.pick([18, 24, 30, 36]);
      var tot = (part * 5) / 3;
      return H.mkQ(2, H.pick(H.NAMES) + ' Прочитали 3/5 книги со сказками, что составило ровно ' + part + ' стр. Сколько всего страниц в этой книге?',
        tot + ' стр.', [H.fmt(H.rd(part * 3 / 5, 1)) + ' стр.', (tot - part) + ' стр.', (part + 20) + ' стр.'],
        'Для нахождения целого по его части используем деление: ' + part + ' ÷ 3/5 = ' + part + ' × 5/3 = ' + tot + ' стр. (ни в коем случае не умножайте сразу на 3/5!).',
        { mode: 'fill', trap: 'Нахождение целого по его дробной части' });
    },
    function () { // T16 「0 沒有倒數，1 的倒數是 1」（概念辨析）
      return H.mkQ(2, 'Какое из следующих утверждений о «взаимно обратных числах» является 【НЕВЕРНЫМ】?',
        'Число, обратное 0, равно 0',
        ['Число, обратное 1, равно 1', 'Число, обратное правильной дроби, всегда больше 1', 'Произведение двух взаимно обратных чисел всегда равно 1'],
        'Никакое число при умножении на 0 не даст 1 (и знаменатель не может быть равен 0), поэтому у 0 нет обратного числа!',
        { mode: 'mc', trap: 'У 0 нет обратного числа' });
    },
    function () { // T17 陷阱：問「平均每小時走幾公里」vs「走 1 公里要幾小時」（誰是被除數！）
      // 3/4 小時走了 3 公里 -> 每小時 = 3 ÷ 3/4 = 4 公里；走 1 公里 = 3/4 ÷ 3 = 1/4 小時
      return H.mkQ(2, H.pick(H.NAMES) + ' Пешеход прошёл 3 км за 3/4 ч. Сколько часов в среднем требуется на 【каждый 1 км】?',
        '1/4 ч', ['4 ч', '2 1/4 ч', '3/4 ч'],
        'Внимательно смотрите на искомую величину — это «часы»! Чтобы найти часы, ставим часы в делимое: 3/4 ÷ 3 = 1/4 ч (а 3 ÷ 3/4 = 4 — это 4 км за каждый час!).',
        { mode: 'mc', trap: 'Задачи на приведение к единице с дробями: различайте делимое и делитель' });
    },
    function () { // T18 忘記化簡或誤把被除數翻轉陷阱
      return H.mkQ(2, 'Какая запись преобразования для вычисления «2/3 ÷ 4/5» является 【ВЕРНОЙ】?',
        '2/3 × 5/4', ['3/2 × 4/5', '3/2 × 5/4', '2/3 × 4/5'],
        'Правило деления дробей: «первая дробь без изменений, деление меняем на умножение, вторую переворачиваем» — переворачивать нужно только делитель 4/5 в 5/4.',
        { mode: 'mc', trap: 'Не переворачивайте делимое' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 已知「餘下數量」逆推原總量（除以 (1 − 3/8)！）
      var left = H.pick([25, 35, 45, 55]); // 餘下佔 5/8 -> 原 = left × 8 / 5
      var tot = (left * 8) / 5;
      return H.mkQ(3, 'Бригада прокладывает велодорожку. Уже проложено 3/8 всей длины, и осталось ещё ' + left + ' км. Какова вся длина велодорожки в км? (Обязательно запишите выражение со скобками)',
        tot + ' км', [H.fmt(H.rd(left * 8 / 3, 1)) + ' км', (left + 15) + ' км', (tot - left) + ' км'],
        'Оставшиеся ' + left + ' км составляют (1 − 3/8) = 5/8 всей длины; вся длина = ' + left + ' ÷ (1 − 3/8) = ' + tot + ' км.',
        { mode: 'word', trap: 'Нахождение всей длины по известному остатку' });
    },
    function () { // T20 複雜分數四則混合（括號＋先乘除後加減）
      // (3 又 1/2 - 1 又 3/4) ÷ 7/8 + 1/2 = (7/4 × 8/7) + 1/2 = 2 + 1/2 = 2 又 1/2
      return H.mkQ(3, 'Вычислите: (3 1/2 − 1 3/4) ÷ 7/8 + 1/2 = ? (сократите до несократимой дроби)',
        '2 1/2', ['2', '1 1/2', '3 1/2'],
        'В скобках: 3 2/4 − 1 3/4 = 1 3/4 = 7/4; затем деление: 7/4 × 8/7 = 2; в конце прибавляем 1/2 и получаем 2 1/2.',
        { mode: 'word', trap: 'Смешанные числа с займом единицы + деление на обратную дробь + сложение (3 действия)' });
    }
  ];

  // =========================================================================
  // 05. MATH-P5-05-DEC3：千分位認識與小數、分數互化（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-05-DEC3'] = [
    function () { // T01 認識千分位數位
      var d = H.ri(2, 9);
      return H.mkQ(1, 'В десятичной дроби «4.18 ' + d + ' » цифра « ' + d + ' » в каком разряде находится?',
        'разряд тысячных', ['разряд сотых', 'разряд десятых', 'разряд десятитысячных'],
        '1-й знак после десятичной точки — десятые, 2-й знак — сотые, 3-й знак — тысячные.', { mode: 'fill' });
    },
    function () { // T02 千分位數字代表數值
      var d = H.ri(2, 9);
      return H.mkQ(1, 'В числе «7.05 ' + d + ' » цифра « ' + d + ' » обозначает?',
        '0.00' + d, ['0.0' + d, '0.' + d, String(d * 1000)],
        d + ' стоит в разряде тысячных и означает ' + d + '/1000 = 0.00' + d + '。', { mode: 'mc' });
    },
    function () { // T03 三位小數讀法（小數部分逐字讀！）
      return H.mkQ(1, 'Как правильно читается десятичная дробь «12.045»?',
        'двенадцать точка ноль четыре пять', ['двенадцать точка ноль сорок пять', 'двенадцать точка сорок пять', 'один-два точка ноль четыре пять'],
        'Целая часть читается как обычно — «двенадцать», а дробную часть нужно читать по одной цифре — «ноль четыре пять», а не «сорок пять».', { mode: 'mc' });
    },
    function () { // T04 常見分數化小數（分母 8：1/8=0.125, 3/8=0.375...）
      var n = H.pick([1, 3, 5, 7]);
      var dec = (n / 8).toFixed(3);
      return H.mkQ(1, 'Переведите дробь ' + n + '/8 в десятичную дробь:', dec,
        [(n / 8 + 0.05).toFixed(3), '0.' + n + '8', (n * 0.12).toFixed(2)],
        n + ' ÷ 8 = ' + dec + ' (нужно знать наизусть: 1/8 = 0.125).', { mode: 'fill' });
    },
    function () { // T05 帶分數化小數
      var w = H.ri(2, 6), pair = H.pick([[3, 4, '75'], [3, 8, '375'], [7, 20, '35'], [9, 25, '36']]);
      var ans = w + '.' + pair[2];
      return H.mkQ(1, 'Переведите смешанное число ' + w + ' целых ' + pair[0] + '/' + pair[1] + ' в десятичную дробь:',
        ans, [w + '.' + pair[0] + pair[1], '0.' + pair[2], (w + 1) + '.' + pair[2]],
        'Целая часть остаётся без изменений, дробную часть переводим в десятичную и объединяем, получая ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 兩位小數化最簡分數
      var pair = H.pick([[0.24, '6/25'], [0.35, '7/20'], [0.45, '9/20'], [0.64, '16/25'], [0.85, '17/20']]);
      return H.mkQ(1, 'Переведите десятичную дробь ' + pair[0] + ' в несократимую обыкновенную дробь:', pair[1],
        [Math.round(pair[0] * 100) + '/100', '1/4', '3/5'],
        pair[0] + ' = ' + Math.round(pair[0] * 100) + '/100; сокращая до несократимой дроби, получаем ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T07 三位小數化最簡分數（0.125 = 1/8 等）
      var pair = H.pick([[0.125, '1/8'], [0.375, '3/8'], [0.625, '5/8'], [0.875, '7/8'], [0.025, '1/40']]);
      return H.mkQ(1, 'Переведите десятичную дробь ' + pair[0] + ' в несократимую обыкновенную дробь:', pair[1],
        [Math.round(pair[0] * 1000) + '/1000', '1/4', '3/10'],
        'Разделим числитель и знаменатель на НОД, чтобы сократить дробь до несократимой, и получим ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T08 大於 1 的小數化最簡帶分數
      var w = H.ri(2, 5), pair = H.pick([[0.4, '2/5'], [0.75, '3/4'], [0.125, '1/8'], [0.6, '3/5']]);
      return H.mkQ(1, 'Переведите десятичную дробь ' + (w + pair[0]) + ' в несократимое смешанное число:',
        w + ' целых ' + pair[1], [w + ' цел. 1/2', (w + 1) + ' целых ' + pair[1], pair[1]],
        'Целую часть записываем как ' + w + ', дробную часть ' + pair[0] + ' переводим в ' + pair[1] + ', вместе записываем как ' + w + ' целых ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T09 三位小數加減法（對齊小數點）
      var a = 4.325, b = 1.875;
      return H.mkQ(1, 'Вычислите: 4.325 + 1.875 = ? (лишние нули в конце нужно отбросить)',
        '6.2', ['6.200', '5.2', '6.19'],
        '4.325 + 1.875 = 6.200; отбросив лишние нули в конце, записываем 6.2.', { mode: 'fill' });
    },
    function () { // T10 毫升化升（三位小數表示）
      var ml = H.pick([350, 425, 680, 1250, 2075]);
      var ans = H.fmt(ml / 1000, 3);
      return H.mkQ(1, 'Разбей ' + ml + ' мл переведите в литры (в виде десятичной дроби):',
        ans + ' л', [H.fmt(ml / 100, 2) + ' л', H.fmt(ml / 10, 1) + ' л', ml + ' л'],
        '1 л = 1000 мл: ' + ml + ' ÷ 1000 = ' + ans + ' л.', { mode: 'fill' });
    },
    function () { // T11 克化公斤（三位小數）
      var g = H.pick([250, 625, 1080, 3005]);
      var ans = H.fmt(g / 1000, 3);
      return H.mkQ(1, 'Пакет яблок весит ' + g + ' г. Сколько это в килограммах? (в виде десятичной дроби)',
        ans + ' кг', [H.fmt(g / 100, 2) + ' кг', (g * 1000) + ' кг', H.fmt(g / 10, 1) + ' кг'],
        g + ' ÷ 1000 = ' + ans + ' кг.', { mode: 'fill' });
    },
    function () { // T12 除不盡分數化小數取至兩位（例如 2/3 ≈ 0.67）
      var pair = H.pick([['2/3', '0.67', '0.66', '0.6', '0.7'], ['5/6', '0.83', '0.84', '0.8', '0.85'], ['4/7', '0.57', '0.58', '0.56', '0.6']]);
      return H.mkQ(1, 'Переведите дробь ' + pair[0] + ' переведите в десятичную дробь (ответ округлите до двух знаков после точки):',
        pair[1], [pair[2], pair[3], pair[4]], 'Делим до третьего знака после точки и округляем, получаем ' + pair[1] + '。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 小數比較大小（位數多 ≠ 數值大：0.4 > 0.399！）
      return H.mkQ(2, 'Расположите следующие четыре десятичные дроби в порядке убывания (засчитывается только полностью верный ответ): 0.4, 0.399, 0.405, 0.049',
        '0.405 > 0.4 > 0.399 > 0.049',
        ['0.405 > 0.399 > 0.049 > 0.4', '0.399 > 0.405 > 0.049 > 0.4', '0.4 > 0.405 > 0.399 > 0.049'],
        'Уравняем до трёх знаков после точки и сравним: 0.405 > 0.400 > 0.399 > 0.049 (не думайте, что чем больше цифр, тем больше число!).',
        { mode: 'mc', trap: 'Больше знаков после точки не значит больше значение' });
    },
    function () { // T14 分數與小數混合排序（全對才給分！）
      return H.mkQ(2, 'Расположите «3/8, 0.38, 2/5, 0.308» в порядке возрастания (засчитывается только полностью верный ответ):',
        '0.308 < 3/8 < 0.38 < 2/5',
        ['3/8 < 0.308 < 0.38 < 2/5', '0.308 < 0.38 < 3/8 < 2/5', '0.308 < 2/5 < 3/8 < 0.38'],
        'Приведём всё к трём знакам после точки: 0.308 < 0.375 (3/8) < 0.380 < 0.400 (2/5).',
        { mode: 'mc', trap: 'Смешанное упорядочивание дробей и трёхзначных десятичных дробей' });
    },
    function () { // T15 近似值末尾的「0」不可刪去（例如 3.996 取至百分位 = 4.00！）
      return H.mkQ(2, 'Округлите десятичную дробь «3.996» до 【сотых】 (двух знаков после точки). Как правильно записать ответ?',
        '4.00', ['4', '3.99', '3.90'],
        'Цифра 6 в разряде тысячных даёт перенос по цепочке и получается 4.00; при округлении до сотых два нуля в конце показывают точность, их обязательно нужно сохранить и писать 4.00!',
        { mode: 'mc', trap: 'При округлении нужно сохранять значащие нули в конце' });
    },
    function () { // T16 小數點退位減法（整數減三位小數：10 − 2.045）
      var ans = '7.955';
      return H.mkQ(2, 'Вычислите: 10 − 2.045 = ?',
        ans, ['8.045', '7.055', '8.955'],
        'Запишем 10 как 10.000 и выполним вычитание с последовательным займом: 10.000 − 2.045 = 7.955.',
        { mode: 'fill', trap: 'Вычитание десятичной дроби с тремя знаками из целого числа с дописыванием нулей' });
    },
    function () { // T17 複名數單位轉換陷阱（3 公斤 45 克 ＝ 3.045 公斤 ≠ 3.45 公斤！）
      var kg = H.ri(2, 6), g = H.pick([25, 45, 60, 85]);
      var ans = kg + '.0' + g;
      return H.mkQ(2, 'Запиши число « ' + kg + ' кг ' + g + ' г» в килограммах в виде десятичной дроби:',
        ans + ' кг', [kg + '.' + g + ' кг', (kg * 1000 + g) + ' кг', kg + '.00' + g + ' кг'],
        g + ' г = ' + g + '/1000 кг = 0.0 ' + g + ' кг, поэтому всего получаем ' + ans + ' кг (не забудьте ноль в разряде десятых и не напишите ' + kg + '.' + g + '!)。',
        { mode: 'mc', trap: 'Пропуск нуля в разряде десятых при переводе составного именованного числа' });
    },
    function () { // T18 問「0.45 裡面有多少個 0.001（千分之一）」？
      var d = H.pick([0.35, 0.45, 0.62, 1.2]);
      var cnt = Math.round(d * 1000);
      return H.mkQ(2, 'Десятичная дробь « ' + d + ' » сколько всего содержится 0.001 (тысячных)?',
        cnt + ' шт.', [Math.round(d * 100) + ' шт.', Math.round(d * 10) + ' шт.', '5 чисел'],
        d + ' ÷ 0.001 = ' + cnt + ' шт. (не смотрите только на цифру в разряде тысячных, отвечая 0 или 5!).',
        { mode: 'fill', trap: 'Общее количество тысячных долей в числе' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 介乎兩數之間的無限多個小數（找三位小數）
      return H.mkQ(3, 'Какое из следующих чисел находится между «3/8» и «2/5»?',
        '0.385', ['0.37', '0.405', '0.35'],
        '3/8 = 0.375, 2/5 = 0.400; только 0.385 лежит между 0.375 и 0.400.',
        { mode: 'mc', trap: 'Нахождение числа в промежутке между дробями через перевод в десятичные' });
    },
    function () { // T20 三位小數反推四捨五入至百分位後為 2.50 的最大與最小原數差
      return H.mkQ(3, 'После округления десятичной дроби с тремя знаками после точки до сотых получилось 2.50. Чему равна разность между наибольшим и наименьшим возможными значениями этой дроби?',
        '0.009', ['0.01', '0.005', '0.004'],
        'Наибольшее значение — 2.504, наименьшее — 2.495; разность: 2.504 − 2.495 = 0.009.',
        { mode: 'word', trap: 'Разность верхней и нижней границ при округлении десятичной дроби' });
    }
  ];

  // =========================================================================
  // 06. MATH-P5-06-DECSHIFT：小數乘除 10、100、1000（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-06-DECSHIFT'] = [
    function () { // T01 小數乘 10
      var a = H.pick([0.48, 3.25, 12.06, 0.075]);
      var ans = H.fmt(a * 10, 3);
      return H.mkQ(1, 'Вычисли: ' + a + ' × 10 = ?', ans, [H.fmt(a * 100, 3), H.fmt(a / 10, 4), String(a)],
        'При умножении на 10 точка сдвигается вправо на 1 знак, получаем ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 小數乘 100
      var a = H.pick([0.085, 2.4, 1.07, 0.63]);
      var ans = H.fmt(a * 100, 2);
      return H.mkQ(1, 'Вычисли: ' + a + ' × 100 = ?', ans, [H.fmt(a * 10, 3), H.fmt(a * 1000, 1), H.fmt(a / 100, 4)],
        'При умножении на 100 точка сдвигается вправо на 2 знака (при нехватке цифр дописываем 0), получаем ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 小數乘 1000
      var a = H.pick([0.04, 1.25, 0.308, 4.5]);
      var ans = H.fmt(a * 1000, 1);
      return H.mkQ(1, 'Вычисли: ' + a + ' × 1000 = ?', ans, [H.fmt(a * 100, 2), H.fmt(a * 10, 3), H.fmt(a * 10000, 1)],
        'При умножении на 1000 точка сдвигается вправо на 3 знака (при нехватке цифр дописываем 0), получаем ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 小數除以 10
      var a = H.pick([4.6, 0.85, 32.4, 105]);
      var ans = H.fmt(a / 10, 3);
      return H.mkQ(1, 'Вычисли: ' + a + ' ÷ 10 = ?', ans, [H.fmt(a * 10, 2), H.fmt(a / 100, 4), String(a)],
        'При делении на 10 точка сдвигается влево на 1 знак, получаем ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 小數除以 100
      var a = H.pick([6.5, 48, 0.9, 125.4]);
      var ans = H.fmt(a / 100, 4);
      return H.mkQ(1, 'Вычисли: ' + a + ' ÷ 100 = ?', ans, [H.fmt(a / 10, 3), H.fmt(a / 1000, 5), H.fmt(a * 100, 1)],
        'При делении на 100 точка сдвигается влево на 2 знака (спереди при нехватке дописываем 0), получаем ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 小數除以 1000
      var a = H.pick([75, 420, 8.5, 1650]);
      var ans = H.fmt(a / 1000, 4);
      return H.mkQ(1, 'Вычисли: ' + a + ' ÷ 1000 = ?', ans, [H.fmt(a / 100, 3), H.fmt(a / 10, 2), H.fmt(a * 1000, 1)],
        'При делении на 1000 точка сдвигается влево на 3 знака, получаем ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 單位換算：米化厘米（× 100）
      var m = H.pick([1.45, 0.08, 3.6, 2.05]);
      var ans = H.fmt(m * 100, 1);
      return H.mkQ(1, m + ' м = сколько сантиметров?', ans + ' см',
        [H.fmt(m * 10, 2) + ' см', H.fmt(m * 1000, 1) + ' см', H.fmt(m / 100, 4) + ' см'],
        '1 м = 100 см; при переводе из большей единицы в меньшую умножаем на 100: ' + m + ' × 100 = ' + ans + ' см.', { mode: 'fill' });
    },
    function () { // T08 單位換算：厘米化米（÷ 100）
      var cm = H.pick([45, 8, 136, 205]);
      var ans = H.fmt(cm / 100, 2);
      return H.mkQ(1, cm + ' см = сколько метров?', ans + ' м',
        [H.fmt(cm / 10, 1) + ' м', H.fmt(cm / 1000, 3) + ' м', (cm * 100) + ' м'],
        'При переводе из меньшей единицы в большую делим на 100: ' + cm + ' ÷ 100 = ' + ans + ' м.', { mode: 'fill' });
    },
    function () { // T09 單位換算：公里化米（× 1000）
      var km = H.pick([0.65, 2.08, 4.5, 0.09]);
      var ans = H.fmt(km * 1000, 1);
      return H.mkQ(1, 'Длина туристской тропы составляет ' + km + ' км. Сколько это в метрах?', ans + ' м',
        [H.fmt(km * 100, 1) + ' м', H.fmt(km * 10, 2) + ' м', H.fmt(km / 1000, 5) + ' м'],
        '1 км = 1000 м: ' + km + ' × 1000 = ' + ans + ' м.', { mode: 'fill' });
    },
    function () { // T10 100 張影印紙總厚求 1 張厚（÷ 100）
      var thick = H.pick([1.2, 0.9, 1.5, 0.8]); // cm -> 1張 mm or cm
      var ans = H.fmt(thick / 100, 4);
      return H.mkQ(1, 'Стопка из 100 одинаковых листов бумаги имеет толщину ' + thick + ' cm. Какова средняя толщина 1 листа в cm?',
        ans + ' cm', [H.fmt(thick / 10, 3) + ' cm', H.fmt(thick * 100, 1) + ' cm', H.fmt(thick / 1000, 5) + ' cm'],
        thick + ' ÷ 100 = ' + ans + ' cm。', { mode: 'fill' });
    },
    function () { // T11 填乘數／除數（3.45 × □ = 345）
      return H.mkQ(1, 'Вставьте подходящее число: 0.72 × □ = 720. Чему равен □?',
        '1000', ['100', '10', '10000'],
        'Чтобы 0.72 превратилось в 720, точку нужно сдвинуть вправо на 3 знака, значит умножаем на 1000.', { mode: 'fill' });
    },
    function () { // T12 買 100 件小文具總價
      var p = H.pick([2.5, 3.8, 4.2, 0.65]);
      var ans = H.money(p * 100);
      return H.mkQ(1, 'Одна папка стоит ' + H.money(p) + '. Сколько всего должна заплатить школа при заказе 100 папок?',
        ans, [H.money(p * 10), H.money(p * 1000), H.money(p + 100)],
        p + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 乘以 0.1 / 0.01 等同除以 10 / 100（方向極易搞反！）
      var a = H.pick([36.5, 4.8, 125, 0.7]);
      var ans = H.fmt(a * 0.01, 4);
      return H.mkQ(2, 'Вычисли: ' + a + ' × 0.01 = ?', ans,
        [H.fmt(a * 100, 1), H.fmt(a * 0.1, 3), H.fmt(a * 0.001, 5)],
        'Ловушка: умножение на 0.01 (то есть на 1/100) уменьшает число, поэтому точка сдвигается 【влево】 на 2 знака, и получаем ' + ans + ' (не сдвигайте вправо только потому, что видите знак умножения!).',
        { mode: 'mc', trap: 'Умножение на 0.01: сдвиг точки влево на 2 знака' });
    },
    function () { // T14 除以 0.1 / 0.01 等同乘以 10 / 100（反向右移！）
      var a = H.pick([2.45, 0.38, 6.4, 0.09]);
      var ans = H.fmt(a * 100, 2);
      return H.mkQ(2, 'Вычисли: ' + a + ' ÷ 0.01 = ?', ans,
        [H.fmt(a / 100, 4), H.fmt(a * 10, 3), H.fmt(a * 1000, 1)],
        'Ловушка: деление на 0.01 равносильно умножению на 100, поэтому точка сдвигается 【вправо】 на 2 знака, и получаем ' + ans + '!',
        { mode: 'mc', trap: 'Деление на 0.01: сдвиг точки вправо на 2 знака' });
    },
    function () { // T15 連續移位：先乘 100 再除以 1000
      var a = H.pick([4.56, 12.8, 0.75]);
      var ans = H.fmt(a / 10, 4);
      return H.mkQ(2, 'Разбей ' + a + ' сначала умножить на 100, а затем разделить на 1000, какое число получится в итоге?',
        ans, [H.fmt(a * 10, 3), H.fmt(a / 100, 4), String(a)],
        'Сдвиг вправо на 2 знака и влево на 3 знака = итоговый сдвиг влево на 1 знак, получаем ' + ans + '。',
        { mode: 'fill', trap: 'Итоговый сдвиг точки при последовательных действиях' });
    },
    function () { // T16 「元」與「角／分」或「米」與「毫米」跨兩級換算（× 1000）
      var m = H.pick([0.05, 0.24, 1.3]);
      var ans = H.fmt(m * 1000, 1);
      return H.mkQ(2, 'Разбей ' + m + ' м переведите в 【миллиметры (mm)】:', ans + ' мм',
        [H.fmt(m * 100, 1) + ' мм', H.fmt(m * 10, 2) + ' мм', H.fmt(m / 1000, 5) + ' мм'],
        '1 м = 100 см = 1000 мм! ' + m + ' × 1000 = ' + ans + ' мм (не умножайте только на 100!).',
        { mode: 'fill', trap: 'Перевод метров в миллиметры: умножение на 1000' });
    },
    function () { // T17 面積單位換算陷阱（1 m² = 10000 cm²，不是 100 cm²！！）
      var m2 = H.pick([0.35, 1.2, 2.5]);
      var ans = Math.round(m2 * 10000);
      return H.mkQ(2, 'Переведите площадь ' + m2 + ' квадратных метров (m²) в квадратные сантиметры (cm²):',
        ans + ' cm²', [H.fmt(m2 * 100) + ' cm²', H.fmt(m2 * 1000) + ' cm²', H.fmt(m2 / 100, 4) + ' cm²'],
        'Коэффициент перевода площади: 100 × 100 = 10000! ' + m2 + ' × 10000 = ' + ans + ' cm² (не умножайте по ошибке на 100!).',
        { mode: 'mc', trap: '1 m² = 10000 cm² (не 100)' });
    },
    function () { // T18 除以 20 / 500 巧算轉化（÷ 500 = × 2 ÷ 1000）
      var a = H.pick([35, 45, 65, 85]);
      var ans = H.fmt(a / 500, 3);
      return H.mkQ(2, 'Вычисли: ' + a + ' ÷ 500 = ?', ans,
        [H.fmt(a / 50, 2), H.fmt(a / 5000, 4), H.fmt(a * 2 / 100, 2)],
        'Умножим числитель и знаменатель на 2: (' + a + ' × 2) ÷ 1000 = ' + (a * 2) + ' ÷ 1000 = ' + ans + '。',
        { mode: 'fill', trap: 'Замена деления на 500 делением на 1000 со сдвигом' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 小數點移位差倍問題（向右移一位比原數多 10.8，求原數！）
      var orig = H.pick([1.2, 1.5, 2.4, 3.6]);
      var diff = H.rd(orig * 9, 1);
      return H.mkQ(3, 'После сдвига десятичной точки в числе на один знак вправо новое число стало больше исходного на ' + H.fmt(diff) + '. Каким было исходное число?',
        H.fmt(orig), [H.fmt(H.rd(diff / 10, 2)), H.fmt(H.rd(orig * 10, 1)), H.fmt(H.rd(diff / 11, 2))],
        'Сдвиг точки вправо на 1 знак увеличивает число в 10 раз, то есть оно больше исходного на (10 − 1) = 9 частей! Исходное число = ' + H.fmt(diff) + ' ÷ 9 = ' + H.fmt(orig) + '。',
        { mode: 'word', trap: 'Задача на разность и кратность при сдвиге точки вправо на 1 знак (÷ 9)' });
    },
    function () { // T20 小數點向左移一位與原數之和求原數（÷ 11！）
      var orig = H.pick([12, 23, 35, 46]);
      var sum = H.rd(orig * 1.1, 1);
      return H.mkQ(3, 'После сдвига десятичной точки в числе на один знак влево сумма нового и исходного чисел равна ' + H.fmt(sum) + '. Каким было исходное число?',
        String(orig), [H.fmt(orig / 10, 1), H.fmt(H.rd(sum / 10, 2)), String(orig + 1)],
        'Примем новое число за 1 часть, тогда исходное — 10 частей, всего 11 частей! Новое число = ' + H.fmt(sum) + ' ÷ 11 = ' + H.fmt(orig / 10, 1) + ', исходное число = ' + orig + '。',
        { mode: 'word', trap: 'Задача на сумму и кратность при сдвиге точки влево на 1 знак (÷ 11)' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ru'];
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
      return H.mkQ(1, 'Вычисли: ' + H.fmt(a / 10, 1) + ' × ' + k + ' =',
        H.fmt(v, 1), [H.fmt(v * 10, 0), H.fmt(v / 10, 2), H.fmt(H.rd(v + k * 0.1, 1), 1)],
        'Сначала вычислим с целыми числами ' + a + ' × ' + k + ' = ' + (a * k) + ', в произведении 1 знак после точки, получаем ' + H.fmt(v, 1) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數 × 整數
      var a = H.ri(105, 395);
      if (a % 5 === 0) a += 2;
      var k = H.ri(3, 7);
      var v = H.rd((a / 100) * k, 2);
      return H.mkQ(1, 'Вычисли: ' + (a / 100).toFixed(2) + ' × ' + k + ' =',
        H.fmt(v, 2), [H.fmt(v * 10, 1), H.fmt(v / 10, 3), H.fmt(H.rd(v + 0.1, 2), 2)],
        'Сначала считаем ' + a + ' × ' + k + ' = ' + (a * k) + ', затем отсчитаем справа 2 знака после точки и получим ' + H.fmt(v, 2) + '。', { mode: 'fill' });
    },
    function () { // T03 一位小數 × 一位小數
      var a = H.ri(11, 49), b = H.ri(12, 39);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      if ((a * b) % 10 === 0) b += 1;
      var v = H.rd((a / 10) * (b / 10), 2);
      return H.mkQ(1, 'Вычисли: ' + H.fmt(a / 10, 1) + ' × ' + H.fmt(b / 10, 1) + ' =',
        H.fmt(v, 2), [H.fmt(v * 10, 1), H.fmt(v / 10, 3), H.fmt(H.rd(v + 0.2, 2), 2)],
        'У обоих множителей по 1 знаку после точки, значит в произведении 1 + 1 = 2 знака после точки: ' + a + ' × ' + b + ' = ' + (a * b) + ' → ' + H.fmt(v, 2) + '。', { mode: 'fill' });
    },
    function () { // T04 判斷積的小數位數（末尾無 0）
      var a = H.pick([1.23, 2.47, 3.19, 4.37]), b = H.pick([0.3, 1.7, 2.9]);
      return H.mkQ(1, 'Не вычисляя точный ответ, определите, сколько знаков после точки должно быть в произведении « ' + a + ' × ' + b + ' »:',
        '3 знака после точки', ['2 знака после точки', '4 знака после точки', '1 знак после точки'],
        a + ' имеет 2 знака после запятой, ' + b + ' имеет 1 знак после запятой, а произведение последних цифр не равно 0, поэтому в произведении 2 + 1 = 3 знака после запятой.', { mode: 'mc' });
    },
    function () { // T05 已知整數積反推小數積
      var a = H.pick([23, 34, 46, 57]), b = H.pick([17, 19, 28, 39]);
      var prod = a * b;
      var ans = H.rd((a / 10) * (b / 100), 3);
      return H.mkQ(1, 'Известно, что ' + a + ' × ' + b + ' = ' + prod + ', не вычисляя в столбик, сразу запишите ответ для ' + H.fmt(a / 10, 1) + ' × ' + (b / 100).toFixed(2) + ' :',
        H.fmt(ans, 3), [H.fmt(ans * 10, 2), H.fmt(ans * 100, 1), H.fmt(ans / 10, 4)],
        'В обоих множителях всего 1 + 2 = 3 знака после запятой; перенесите десятичную точку числа ' + prod + ' влево на 3 знака и получите ' + H.fmt(ans, 3) + '。', { mode: 'fill' });
    },
    function () { // T06 購物總價（單價小數 × 數量）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var price = H.pick([4.5, 6.8, 8.4, 12.6, 15.5]);
      var qty = H.ri(3, 7);
      var tot = H.rd(price * qty, 1);
      return H.mkQ(1, name + ' Купили ' + qty + ' шт.: ' + item + ', цена за 1 шт. — ' + price.toFixed(1) + ' долл. Сколько всего долл. нужно заплатить?',
        H.money(tot), [H.money(tot * 10), H.money(H.rd(tot - price, 1)), H.money(H.rd(tot + price, 1))],
        price.toFixed(1) + ' × ' + qty + ' = ' + H.fmt(tot, 1) + ' руб.', { mode: 'fill' });
    },
    function () { // T07 純小數相乘（前位補 0）
      var a = H.pick([2, 3, 4, 6, 7]), b = H.pick([3, 4, 7, 8]);
      if ((a * b) % 10 === 0) b = 7;
      var v = H.rd((a / 10) * (b / 100), 3);
      return H.mkQ(1, 'Вычислите: 0. ' + a + ' × 0.0' + b + ' =',
        H.fmt(v, 3), [H.fmt(v * 10, 2), H.fmt(v * 100, 1), H.fmt(v / 10, 4)],
        a + ' × ' + b + ' = ' + (a * b) + ', в произведении должно быть 1 + 2 = 3 знака после запятой; если знаков не хватает, допишите 0 спереди и получите ' + H.fmt(v, 3) + '。', { mode: 'fill' });
    },
    function () { // T08 長方形面積（小數邊長）
      var L = H.pick([3.5, 4.2, 5.4, 6.5]), W = H.pick([2.4, 1.8, 3.2, 2.6]);
      var area = H.rd(L * W, 2);
      return H.mkQ(1, 'Длина прямоугольного листа картона ' + L + ' см, а ширина ' + W + ' см. Какова его площадь в квадратных сантиметрах?',
        H.fmt(area, 2) + ' cm²', [H.fmt(H.rd((L + W) * 2, 1), 1) + ' cm²', H.fmt(H.rd(area * 10, 1), 1) + ' cm²', H.fmt(H.rd(area / 2, 2), 2) + ' cm²'],
        'Площадь прямоугольника = длина × ширина = ' + L + ' × ' + W + ' = ' + H.fmt(area, 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 積與原數的大小比較（乘以小於 1 或大於 1）
      var a = H.pick([3.8, 5.6, 7.4, 9.2]), b = H.pick([0.65, 0.82, 0.49]);
      return H.mkQ(1, 'Не вычисляя, определите, произведение в каком из следующих выражений «меньше ' + a + '"?',
        a + ' × ' + b, [a + ' × 1.05', a + ' × 1.2', a + ' × 1'],
        'При умножении положительного числа на десятичную дробь меньше 1 (' + b + ') произведение будет меньше исходного числа.', { mode: 'mc' });
    },
    function () { // T10 積取近似值至十分位
      var a = H.pick([2.34, 3.17, 4.28, 1.86]), b = H.pick([1.4, 2.3, 1.7]);
      var exact = H.rd(a * b, 3);
      var ans = H.rd(exact, 1);
      return H.mkQ(1, 'Вычислите ' + a + ' × ' + b + ' и округлите ответ до десятых:',
        ans.toFixed(1), [H.rd(exact, 2).toFixed(2), H.rd(ans + 0.1, 1).toFixed(1), H.rd(ans - 0.1, 1).toFixed(1)],
        'Точное произведение равно ' + exact + ', округляя по разряду сотых до десятых, получаем ' + ans.toFixed(1) + '。', { mode: 'fill' });
    },
    function () { // T11 估算小數乘法
      var a = H.pick([4.92, 6.08, 7.95, 8.12]), b = H.pick([3.04, 4.96, 5.02]);
      var est = Math.round(a) * Math.round(b);
      return H.mkQ(1, 'Какое из следующих чисел ближе всего к результату оценки « ' + a + ' × ' + b + ' »?',
        String(est), [String(est + 10), String(Math.max(1, est - 10)), String(est * 10)],
        'Разбей ' + a + ' ≈ ' + Math.round(a) + ', ' + b + ' ≈ ' + Math.round(b) + ', приближённое произведение около ' + Math.round(a) + ' × ' + Math.round(b) + ' = ' + est + '。', { mode: 'mc' });
    },
    function () { // T12 簡便計算（0.25 × 4 / 0.125 × 8）
      var pack = H.pick([
        ['0.25 × ' + H.pick([3.7, 5.3, 7.9]) + ' × 4', 1],
        ['0.125 × ' + H.pick([4.6, 6.2, 8.4]) + ' × 8', 1]
      ]);
      var mid = parseFloat(pack[0].split('×')[1].trim());
      return H.mkQ(1, 'Вычислите удобным способом, используя переместительный закон умножения: ' + pack[0] + ' =',
        H.fmt(mid, 1), [H.fmt(mid * 10, 0), H.fmt(H.rd(mid / 2, 2), 2), H.fmt(H.rd(mid * 2, 1), 1)],
        'Сначала дополните до целого (0.25 × 4 = 1 или 0.125 × 8 = 1), затем умножьте на ' + mid + ' и получите ' + H.fmt(mid, 1) + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 末尾出現 0 化簡後的實際小數位數
      var pack = H.pick([
        [1.25, 0.4, '0.5', '1 знак после точки'],
        [2.5, 0.4, '1', '0 знаков после запятой (целое число)'],
        [0.16, 0.25, '0.04', '2 знака после точки']
      ]);
      return H.mkQ(2, 'Вычислите « ' + pack[0] + ' × ' + pack[1] + ' » и запишите самый простой ответ, убрав лишние нули в конце.',
        pack[2], [pack[2] + '00', H.fmt(parseFloat(pack[2]) * 10, 2), H.fmt(parseFloat(pack[2]) / 10, 3)],
        pack[0] + ' × ' + pack[1] + ' даёт 0 на конце; после удаления лишних нулей в конце получается ' + pack[2] + '(' + pack[3] + ')。', { mode: 'fill', trap: 'Количество знаков после запятой после удаления нулей в конце' });
    },
    function () { // T14 [陷阱] 付款找回（含混合購物）
      var name = H.pick(H.NAMES), s = H.pick(H.ITEMS_SNACK);
      var p = H.pick([6.8, 7.5, 8.6, 9.4]);
      var q = H.ri(3, 5);
      var paid = 50;
      var change = H.rd(paid - p * q, 1);
      return H.mkQ(2, name + ' Купили ' + q + ' пач. ' + s + ', каждая пачка стоит ' + p.toFixed(1) + ' $. Она заплатила купюрой в 50 $. Сколько $ сдачи она должна получить?',
        H.money(change), [H.money(H.rd(p * q, 1)), H.money(H.rd(change + 1, 1)), H.money(H.rd(change - 1, 1))],
        'Общая стоимость = ' + p.toFixed(1) + ' × ' + q + ' = ' + H.fmt(p * q, 1) + ' $; сдача = 50 - ' + H.fmt(p * q, 1) + ' = ' + H.fmt(change, 1) + ' $ (не пишите сразу общую стоимость).',
        { mode: 'fill', trap: 'Забыли вычесть общую стоимость для нахождения сдачи' });
    },
    function () { // T15 [陷阱] 隱藏數量「半打 / 一打」× 小數單價
      var adult = H.pick(H.ADULTS), snack = H.pick(['пирожное', 'булочка', 'сок', 'яблоко']);
      var unitP = H.pick([4.5, 5.5, 6.5, 7.5]);
      var isDozen = H.ri(0, 1) === 1;
      var cnt = isDozen ? 12 : 6;
      var lbl = isDozen ? 'дюжина' : 'полдюжины';
      var ans = H.rd(unitP * cnt, 1);
      return H.mkQ(2, adult + ' покупает в магазине « ' + lbl + '"' + snack + ', каждый стоит ' + unitP.toFixed(1) + ' долл. Сколько всего долл. нужно заплатить?',
        H.money(ans), [H.money(H.rd(unitP * (isDozen ? 6 : 12), 1)), H.money(H.rd(unitP * 10, 1)), H.money(H.rd(ans + unitP, 1))],
        lbl + ' То есть ' + cnt + ' шт., нужно заплатить ' + unitP.toFixed(1) + ' × ' + cnt + ' = ' + H.fmt(ans, 1) + ' руб.',
        { mode: 'fill', trap: 'Скрытое количество (дюжина / полдюжины)' });
    },
    function () { // T16 [陷阱] 單位換算混用（米/厘米 或 升/毫升）
      var lenM = H.pick([1.25, 1.45, 2.35, 1.85]);
      var n = H.ri(3, 6);
      var cmAns = Math.round(lenM * n * 100);
      return H.mkQ(2, 'Длина одной ленты ' + lenM + ' м; на 1 бантик нужна 1 лента. Чтобы сделать ' + n + ' бантиков, сколько всего «сантиметров» ленты понадобится?',
        cmAns + ' см', [H.fmt(H.rd(lenM * n, 2), 2) + ' см', (cmAns / 10) + ' см', (cmAns * 10) + ' см'],
        'Сначала найдём общую длину: ' + lenM + ' × ' + n + ' = ' + H.fmt(H.rd(lenM * n, 2), 2) + ' м = ' + cmAns + ' см (обратите внимание: в вопросе спрашиваются сантиметры!).',
        { mode: 'fill', trap: 'Перевод единиц: метры и сантиметры' });
    },
    function () { // T17 [陷阱] 小數乘法分配律逆用（a×c + b×c）
      var c = H.pick([3.6, 4.8, 6.4, 7.5]);
      var a = H.pick([2.7, 3.4, 4.3, 6.2]);
      var b = H.rd(10 - a, 1);
      var ans = H.rd(c * 10, 1);
      return H.mkQ(2, 'Удобный способ: ' + c + ' × ' + a + ' + ' + c + ' × ' + b + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(c * 20, 1), 1), H.fmt(c, 1), H.fmt(H.rd(ans + c, 1), 1)],
        'Вынесите общий множитель ' + c + '：' + c + ' × (' + a + ' + ' + b + ') = ' + c + ' × 10 = ' + H.fmt(ans, 1) + '。',
        { mode: 'fill', trap: 'Группировка с помощью распределительного закона умножения' });
    },
    function () { // T18 [陷阱] 價格含多餘資訊干擾
      var name = H.pick(H.NAMES);
      var pApple = H.pick([4.8, 5.4, 6.2]), pChoc = H.pick([12.5, 15.8]);
      var kg = H.pick([1.5, 2.5]);
      var ans = H.rd(pApple * kg, 2);
      return H.mkQ(2, 'Во фруктовом магазине яблоки стоят ' + pApple.toFixed(1) + ' $ за кг, а в соседнем киоске шоколад стоит ' + pChoc.toFixed(1) + ' руб. ' + name + ' покупает только ' + kg + ' кг яблок. Сколько $ нужно заплатить?',
        H.money(ans), [H.money(H.rd(ans + pChoc, 2)), H.money(H.rd(pChoc * kg, 2)), H.money(H.rd(pApple + kg, 2))],
        'Цена шоколада — лишнее условие; общая стоимость яблок = ' + pApple.toFixed(1) + ' × ' + kg + ' = ' + H.fmt(ans, 2) + ' руб.',
        { mode: 'fill', trap: 'Лишние данные (отвлекающая информация)' });
    },
    function () { // T19 [高階] 分段收費 / 套餐與散買比較（列式應用題）
      var name = H.pick(H.NAMES);
      var p1 = H.pick([14.5, 16.5, 18.5]), p2 = H.pick([8.4, 9.6, 10.8]);
      var n1 = 2, n2 = 3;
      var tot = H.rd(p1 * n1 + p2 * n2, 1);
      var paid = 100;
      var change = H.rd(paid - tot, 1);
      return H.mkQ(3, '(Задача с записью выражения) ' + name + ' покупает в книжном магазине ' + n1 + ' книг со сказками (по ' + p1.toFixed(1) + ' $) и ' + n2 + ' тетрадей (по ' + p2.toFixed(1) + ' $). При оплате 100 $ сколько $ сдачи нужно получить? (Обязательно запишите выражение со скобками)',
        H.money(change), [H.money(tot), H.money(H.rd(change + p2, 1)), H.money(H.rd(change - p2, 1))],
        'Выражение: 100 - (' + p1.toFixed(1) + ' × ' + n1 + ' + ' + p2.toFixed(1) + ' × ' + n2 + ') = 100 − (' + H.fmt(p1 * n1, 1) + ' + ' + H.fmt(p2 * n2, 1) + ') = 100 − ' + H.fmt(tot, 1) + ' = ' + H.fmt(change, 1) + ' руб.',
        { mode: 'word', trap: 'Смешанное умножение десятичных дробей и сдача со скобками' });
    },
    function () { // T20 [高階] 的士／停車分段收費小數應用題
      var base = 29, extraRate = 1.9;
      var totalKm = H.pick([5, 6, 7]);
      var extraKm = totalKm - 2;
      var extraHalf = extraKm * 5; // 每 0.2 km 一跳
      var fare = H.rd(base + extraHalf * extraRate, 1);
      return H.mkQ(3, '(Текстовая задача с выражением) В такси первые 2 км стоят 29 $, а каждые следующие 0.2 км (неполные 0.2 км считаются как 0.2 км) — дополнительно 1.9 $. Господин Чэнь проехал ровно ' + totalKm + ' км. Сколько всего $ нужно заплатить за проезд?',
        H.money(fare), [H.money(H.rd(base + extraKm * extraRate, 1)), H.money(H.rd(base + totalKm * 5 * extraRate, 1)), H.money(H.rd(fare + 1.9, 1))],
        'Превышение расстояния = ' + totalKm + ' − 2 = ' + extraKm + ' км, всего ' + extraKm + ' ÷ 0.2 = ' + extraHalf + ' тарифных участков; стоимость проезда = 29 + ' + extraHalf + ' × 1.9 = 29 + ' + H.fmt(extraHalf * extraRate, 1) + ' = ' + H.fmt(fare, 1) + ' руб.',
        { mode: 'word', trap: 'При поэтапном тарифе нужно вычесть километры первого участка' });
    }
  ];

  // =========================================================================
  // 08. MATH-P5-08-ALGEXPR：代數符號與代數式（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-08-ALGEXPR'] = [
    function () { // T01 省略乘號標準寫法
      var k = H.ri(3, 9), v = H.pick(['a', 'b', 'm', 'x', 'y']);
      return H.mkQ(1, 'Запишите самым простым алгебраическим выражением « ' + v + ' × ' + k + '": ',
        k + v, [v + k, k + '+' + v, v + '×' + k],
        'В алгебраическом выражении число пишется перед латинской буквой, а знак умножения «×» опускается: получается ' + k + v + '。', { mode: 'mc' });
    },
    function () { // T02 除以整數改寫成分數形式
      var k = H.ri(3, 8), v = H.pick(['a', 'n', 'p', 'x']);
      return H.mkQ(1, 'Запишите алгебраическим выражением: «разделить ' + v + ' конфет разделили поровну между ' + k + ' учеников — по сколько штук получит каждый»:',
        v + '/' + k, [k + '/' + v, k + v, v + '−' + k],
        'Деление в алгебраических выражениях обычно записывается в виде дроби: ' + v + ' ÷ ' + k + ' = ' + v + '/' + k + '。', { mode: 'mc' });
    },
    function () { // T03 加法代數式（比某數多）
      var p = H.pickTwo(H.NAMES), d = H.ri(4, 15), v = H.pick(['x', 'y', 'a']);
      return H.mkQ(1, p[0] + ' Есть ' + v + ' руб., ' + p[1] + ' выше, чем ' + p[0] + ' больше на ' + d + ' руб. ' + p[1] + ' сколько рублей?',
        v + ' + ' + d, [v + ' − ' + d, d + v, d + ' − ' + v],
        'больше, чем ' + v + ' на ' + d + ', выражение записывается как ' + v + ' + ' + d + '。', { mode: 'mc' });
    },
    function () { // T04 減法代數式（原有減去用去）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_SNACK);
      var tot = H.ri(20, 50), v = H.pick(['m', 'k', 'n']);
      return H.mkQ(1, name + ' имела ' + tot + ' шт.: ' + item + ', съели ' + v + ' шт., сколько штук осталось?',
        tot + ' − ' + v, [v + ' − ' + tot, tot + ' + ' + v, tot + v],
        'Остаток = было - съели = ' + tot + ' − ' + v + ' (ни в коем случае не меняйте порядок на ' + v + ' − ' + tot + ')。', { mode: 'mc' });
    },
    function () { // T05 乘法代數式（單價 × 數量）
      var item = H.pick(H.ITEMS_STATIONERY), p = H.ri(6, 18), v = H.pick(['n', 'p', 'x']);
      return H.mkQ(1, 'Цена за 1 ' + item + ' стоит ' + p + ' $; если купить ' + v + ' шт., сколько всего $ нужно заплатить?',
        p + v, [p + ' + ' + v, v + '/' + p, p + ' − ' + v],
        'Общая стоимость = цена × количество = ' + p + ' × ' + v + ' = ' + p + v + ' руб.', { mode: 'mc' });
    },
    function () { // T06 兩步代數式（乘加）
      var k = H.ri(2, 6), b = H.ri(3, 12), v = H.pick(['a', 'x', 'y']);
      return H.mkQ(1, '"' + v + ' увеличить в ' + k + ' раз(а) и прибавить ' + b + ' » — в виде какого алгебраического выражения можно записать?',
        k + v + ' + ' + b, [k + '(' + v + ' + ' + b + ')', b + v + ' + ' + k, v + ' + ' + (k + b)],
        'Сначала умножение, затем сложение: ' + v + ' × ' + k + ' + ' + b + ' = ' + k + v + ' + ' + b + '。', { mode: 'mc' });
    },
    function () { // T07 代入求值（一步乘法）
      var k = H.ri(4, 9), x = H.ri(5, 14);
      var ans = k * x;
      return H.mkQ(1, 'Если a = ' + x + ', найдите значение алгебраического выражения ' + k + ' a:',
        String(ans), [String(k + x), String(k * 10 + x), String(ans + k)],
        k + ' a означает ' + k + ' × a = ' + k + ' × ' + x + ' = ' + ans + ' (а не двузначное число, составленное из цифр!).', { mode: 'fill' });
    },
    function () { // T08 代入求值（乘減）
      var k = H.ri(3, 7), x = H.ri(4, 10), b = H.ri(2, 9);
      var ans = k * x - b;
      return H.mkQ(1, 'Если y = ' + x + ', найдите значение ' + k + 'y − ' + b + ' :',
        String(ans), [String(k * x + b), String(k * (x - b)), String(ans + 2)],
        'Подставим y = ' + x + '：' + k + ' × ' + x + ' − ' + b + ' = ' + (k * x) + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 代入求值（分數除法形式）
      var d = H.ri(3, 6), q = H.ri(4, 12), b = H.ri(3, 9);
      var x = d * q;
      var ans = q + b;
      return H.mkQ(1, 'Если m = ' + x + ', найдите значение m/' + d + ' + ' + b + ' :',
        String(ans), [String(Math.round((x + b) / d)), String(x * d + b), String(ans + 1)],
        'Сначала выполните деление: ' + x + ' ÷ ' + d + ' + ' + b + ' = ' + q + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 化簡同類項（加法）
      var a = H.ri(2, 7), b = H.ri(2, 6), v = H.pick(['x', 'a', 'n']);
      return H.mkQ(1, 'Упростите алгебраическое выражение: ' + a + v + ' + ' + b + v + ' =',
        (a + b) + v, [(a * b) + v, (a + b) + v + '²', a + b + ' + ' + v],
        a + ' слагаемых по ' + v + ' плюс ' + b + ' слагаемых по ' + v + ' равно ' + (a + b) + ' слагаемых по ' + v + ', то есть ' + (a + b) + v + '。', { mode: 'mc' });
    },
    function () { // T11 化簡含 1 個未知數（a ＋ 3a）
      var b = H.ri(2, 7), v = H.pick(['a', 'k', 'y']);
      return H.mkQ(1, 'Упростите алгебраическое выражение: ' + v + ' + ' + b + v + ' =',
        (b + 1) + v, [b + v, (b + 1) + v + '²', b + ' + ' + v],
        'Отдельная переменная ' + v + ' равна 1 ' + v + ', поэтому 1 ' + v + ' + ' + b + v + ' = ' + (b + 1) + v + '。', { mode: 'mc' });
    },
    function () { // T12 正方形周界代數式
      var v = H.pick(['a', 's', 'k']);
      return H.mkQ(1, 'Сторона квадрата равна ' + v + ' см. Чему равен его периметр (в см)?',
        '4' + v, [v + ' + 4', '2' + v, v + '²'],
        'У квадрата 4 равные стороны, периметр = ' + v + ' × 4 = 4' + v + ' см.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 括號列式（先加減後乘除）
      var name = H.pick(H.NAMES), d = H.ri(4, 9), n = H.ri(3, 5), v = H.pick(['p', 'x']);
      return H.mkQ(2, name + ' имела ' + v + ' конфет, затем купили ещё ' + d + ' конфет и разделили все конфеты поровну на ' + n + ' частей. Сколько конфет в каждой части?',
        '(' + v + ' + ' + d + ') ÷ ' + n, [v + ' + ' + d + ' ÷ ' + n, v + ' ÷ ' + n + ' + ' + d, n + '(' + v + ' + ' + d + ')'],
        'Сначала нужно сложить, заключить сумму в скобки и только потом разделить на ' + n + '：(' + v + ' + ' + d + ') ÷ ' + n + '。', { mode: 'mc', trap: 'Пропущены скобки, из-за чего нарушен порядок действий' });
    },
    function () { // T14 [陷阱] 找回款項的代數式（100 － 3a）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var cnt = H.ri(3, 6), paid = H.pick([50, 100]), v = H.pick(['c', 'p', 'x']);
      return H.mkQ(2, name + ' Купили ' + cnt + ' шт.: ' + item + ', цена за 1 шт. — ' + v + ' $, заплатили ' + paid + ' руб. Сколько сдачи он должен получить?',
        paid + ' − ' + cnt + v, [cnt + v + ' − ' + paid, paid + ' − ' + v + ' × ' + cnt + ' + 1', '(' + paid + ' − ' + v + ') × ' + cnt],
        'Общие расходы составили ' + cnt + v + ' $, сдача = оплата - общие расходы = ' + paid + ' − ' + cnt + v + ' руб.',
        { mode: 'mc', trap: 'Обратный порядок при вычислении сдачи' });
    },
    function () { // T15 [陷阱] 三個連續整數之和（設中間數為 n）
      var v = H.pick(['n', 'm', 'k']);
      return H.mkQ(2, 'Из трёх последовательных целых чисел «среднее» число равно ' + v + '. Чему равна сумма этих трёх последовательных целых чисел?',
        '3' + v, ['3' + v + ' + 3', '3' + v + ' − 3', v + ' + 3'],
        'Эти три числа равны (' + v + ' − 1), ' + v + ', (' + v + ' + 1); при сложении -1 и +1 взаимно уничтожаются, сумма = 3 ' + v + '。',
        { mode: 'mc', trap: 'Упрощение последовательных чисел через среднее число' });
    },
    function () { // T16 [陷阱] 年齡差不變（N 年後歲數）
      var p = H.pickTwo(H.NAMES), diff = H.ri(3, 8), yrs = H.ri(4, 10), v = H.pick(['a', 'x']);
      return H.mkQ(2, p[0] + ' в этом году ' + v + ' лет, а ' + p[1] + ' выше, чем ' + p[0] + ' старше на ' + diff + ' лет. Через ' + yrs + ' лет ' + p[1] + ' — сколько будет лет?',
        v + ' + ' + (diff + yrs), [v + ' + ' + diff, v + ' + ' + yrs, v + ' + ' + (diff * yrs)],
        p[1] + ' в этом году (' + v + ' + ' + diff + ') лет, через ' + yrs + ' лет прибавим ещё ' + yrs + ', получаем ' + v + ' + ' + (diff + yrs) + ' лет. Через',
        { mode: 'mc', trap: 'Наложение разницы в возрасте и прошедшего времени' });
    },
    function () { // T17 [陷阱] 長方形周界（已知長與闊用代數式表示）
      var w = H.ri(4, 9), v = H.pick(['L', 'a', 'x']);
      return H.mkQ(2, 'Длина прямоугольника ' + v + ' см, ширина ' + w + ' см. Чему равен его периметр в сантиметрах?',
        '2' + v + ' + ' + (2 * w), ['2' + v + ' + ' + w, v + ' + ' + w, w + v],
        'Периметр прямоугольника = (' + v + ' + ' + w + ') × 2 = 2' + v + ' + ' + (2 * w) + ' см (не забудьте умножить на 2 не только длину, но и ширину!).',
        { mode: 'mc', trap: 'В периметре прямоугольника забыли умножить ширину на 2' });
    },
    function () { // T18 [陷阱] 雙變數代入求值（含括號）
      var x = H.ri(5, 11), y = H.ri(2, 4), k = H.ri(2, 4);
      var ans = k * (x - y);
      return H.mkQ(2, 'Если a = ' + x + ', b = ' + y + ', найдите значение ' + k + ' (a - b):',
        String(ans), [String(k * x - y), String(k * (x + y)), String(x - k * y)],
        'Сначала вычислите в скобках: a - b = ' + x + ' − ' + y + ' = ' + (x - y) + ', затем умножьте на ' + k + ' равно ' + ans + '。',
        { mode: 'fill', trap: 'При раскрытии скобок забыли умножить на второе слагаемое' });
    },
    function () { // T19 [高階] 逆向比較代數式（甲是乙的 k 倍多 b）
      var k = H.ri(2, 4), b = H.ri(5, 12), x = H.ri(8, 15);
      var tot = x + (k * x + b);
      return H.mkQ(3, '(Текстовая задача с выражением) В коробке y синих бусин, а красных бусин в ' + k + ' раз(а) больше, чем синих, и ещё на ' + b + ' шт. больше. (1) Запишите алгебраическим выражением, сколько всего бусин в коробке (в упрощённом виде); (2) При y = ' + x + ' сколько всего бусин в коробке? (Укажите числовой ответ для пункта (2))',
        tot + ' шт.', [(k * x + b) + ' шт.', ((k + 1) * x - b) + ' шт.', (k * (x + b) + x) + ' шт.'],
        '(1) Всего y + (' + k + 'y + ' + b + ') = ' + (k + 1) + 'y + ' + b + ' шт.; (2) Подставим y = ' + x + '：' + (k + 1) + ' × ' + x + ' + ' + b + ' = ' + tot + ' шт.',
        { mode: 'word', trap: 'После приведения подобных слагаемых забыли прибавить сами синие бусины' });
    },
    function () { // T20 [高階] 規律圖形火柴棒通項代入
      var n = H.ri(10, 20);
      var ans = 3 * n + 1;
      return H.mkQ(3, '(Текстовая задача с выражением) Из спичек складывают соединённые квадраты: для 1 квадрата нужно 4 спички, для 2 — 7 спичек, для 3 — 10 спичек и так далее; для n квадратов нужно (3n + 1) спичек. Нужно сложить ' + n + ' соединённых квадратов. Сколько всего спичек понадобится?',
        ans + ' шт.', [(4 * n) + ' шт.', (3 * n) + ' шт.', (3 * n + 4) + ' шт.'],
        'Подставим n = ' + n + '：3 × ' + n + ' + 1 = ' + (3 * n) + ' + 1 = ' + ans + ' спичек (соседние квадраты имеют 1 общую сторону, поэтому нельзя просто умножить на 4n).',
        { mode: 'word', trap: 'Закономерность фигур ошибочно посчитали как 4n' });
    }
  ];

  // =========================================================================
  // 09. MATH-P5-09-EQUATION1：簡易方程（一）（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-09-EQUATION1'] = [
    function () { // T01 一步加法方程（天平圖）
      var a = H.ri(7, 25), x = H.ri(9, 32), rhs = x + a;
      return H.mkQ(1, 'По рисунку равновесия весов решите уравнение: x + ' + a + ' = ' + rhs,
        'x = ' + x, ['x = ' + (rhs + a), 'x = ' + (x + 2), 'x = ' + Math.max(1, x - 2)],
        'Вычтите из обеих чаш весов ' + a + ': x = ' + rhs + ' − ' + a + ' = ' + x + '。',
        { mode: 'fill', svg: H.SVG5.balance('x + ' + a, String(rhs)) });
    },
    function () { // T02 一步減法方程（x － a ＝ b）
      var a = H.ri(8, 24), b = H.ri(15, 45), x = a + b;
      return H.mkQ(1, 'Решите уравнение: y - ' + a + ' = ' + b,
        'y = ' + x, ['y = ' + Math.abs(b - a), 'y = ' + (x + 1), 'y = ' + (x - 2)],
        'Прибавим к обеим частям уравнения ' + a + ': y = ' + b + ' + ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T03 一步乘法方程（天平圖）
      var k = H.ri(3, 9), x = H.ri(6, 18), rhs = k * x;
      return H.mkQ(1, 'Посмотри на рисунок весов в равновесии и реши уравнение: ' + k + 'a = ' + rhs,
        'a = ' + x, ['a = ' + (rhs - k), 'a = ' + (rhs + k), 'a = ' + (x + 1)],
        'Разделим обе чаши весов на ' + k + ': a = ' + rhs + ' ÷ ' + k + ' = ' + x + '。',
        { mode: 'fill', svg: H.SVG5.balance(k + 'a', String(rhs)) });
    },
    function () { // T04 一步除法方程（m / k ＝ q）
      var k = H.ri(3, 8), q = H.ri(7, 16), x = k * q;
      return H.mkQ(1, 'Реши уравнение: m ÷ ' + k + ' = ' + q,
        'm = ' + x, ['m = ' + (q + k), 'm = ' + Math.max(1, q - k), 'm = ' + (x + k)],
        'Умножим обе части уравнения на ' + k + ': m = ' + q + ' × ' + k + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T05 辨別哪一個才是方程
      var a = H.ri(3, 9), b = H.ri(12, 30);
      return H.mkQ(1, 'Какая из следующих записей является «уравнением»?',
        a + 'x = ' + b, [a + 'x + ' + b, a + ' + ' + b + ' = ' + (a + b), 'x + ' + a + ' ＞ ' + b],
        'Уравнение должно содержать и «неизвестное», и «знак равенства (=)», только ' + a + 'x = ' + b + ' подходит.', { mode: 'mc' });
    },
    function () { // T06 檢驗方程的解
      var k = H.ri(4, 8), x = H.ri(5, 12), rhs = k * x;
      return H.mkQ(1, 'Какое из следующих чисел является решением уравнения « ' + k + 'n = ' + rhs + ' »?',
        'n = ' + x, ['n = ' + (x + 1), 'n = ' + (x - 1), 'n = ' + (rhs - k)],
        'Проверка подстановкой: левая часть = ' + k + ' × ' + x + ' = ' + rhs + ' = правая часть, следовательно n = ' + x + '。', { mode: 'mc' });
    },
    function () { // T07 加數在前的加法方程（a ＋ x ＝ b）
      var a = H.ri(14, 38), x = H.ri(11, 29), rhs = a + x;
      return H.mkQ(1, 'Реши уравнение: ' + a + ' + p = ' + rhs,
        'p = ' + x, ['p = ' + (a + rhs), 'p = ' + (x + 2), 'p = ' + Math.max(1, x - 3)],
        'Вычтем из обеих частей ' + a + ': p = ' + rhs + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T08 小數一步加法方程
      var a = H.pick([2.4, 3.5, 4.8, 5.6]), x = H.pick([3.2, 4.5, 6.1, 7.4]);
      var rhs = H.rd(a + x, 1);
      return H.mkQ(1, 'Реши уравнение: x + ' + a + ' = ' + rhs,
        'x = ' + x, ['x = ' + H.rd(rhs + a, 1), 'x = ' + H.rd(x + 1, 1), 'x = ' + H.rd(Math.max(0.5, x - 1), 1)],
        'Вычтем из обеих частей ' + a + ': x = ' + rhs + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T09 分數一步減法方程（同分母）
      var d = H.pick([5, 7, 8, 9]), a = H.ri(1, 2), b = H.ri(2, d - a - 1);
      var ans = H.frac(a + b, d);
      return H.mkQ(1, 'Реши уравнение: k - ' + H.frac(a, d) + ' = ' + H.frac(b, d) + ' (сократи до несократимой дроби)',
        'k = ' + ans, ['k = ' + H.frac(Math.abs(b - a) || 1, d), 'k = ' + H.frac(a + b + 1, d), 'k = 1'],
        'Прибавим к обеим частям ' + H.frac(a, d) + ': k = ' + H.frac(b, d) + ' + ' + H.frac(a, d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 看圖列方程（天平兩側）
      var k = H.ri(3, 7), tot = k * H.ri(4, 11);
      return H.mkQ(1, 'Весы на рисунке справа находятся в равновесии, масса каждого кубика — w г. Какое уравнение верно показывает это равновесие?',
        k + 'w = ' + tot, ['w + ' + k + ' = ' + tot, 'w ÷ ' + k + ' = ' + tot, tot + 'w = ' + k],
        'На левой чаше ' + k + ' шт. по w (то есть ' + k + ' w), масса правой чаши — ' + tot + ' г, поэтому уравнение: ' + k + 'w = ' + tot + '。',
        { mode: 'mc', svg: H.SVG5.balance(k + ' шт. по w', tot + ' g') });
    },
    function () { // T11 一步應用列方程（合共）
      var name = H.pick(H.NAMES), a = H.ri(18, 42), x = H.ri(15, 35), tot = a + x;
      return H.mkQ(1, name + ' сначала имел(а) y руб., мама дала ещё ' + a + ' руб., и теперь всего стало ' + tot + ' руб. Найди значение y (реши с помощью уравнения):',
        x + ' руб.', [(tot + a) + ' руб.', (x + 4) + ' руб.', (x - 4) + ' руб.'],
        'Уравнение: y + ' + a + ' = ' + tot + ' → y = ' + tot + ' − ' + a + ' = ' + x + ' руб.', { mode: 'fill' });
    },
    function () { // T12 一步應用列方程（均分）
      var k = H.ri(4, 8), each = H.ri(6, 15), tot = k * each;
      return H.mkQ(1, 'Разделили n шариков поровну на ' + k + ' детьми. После того как каждый получил по ' + each + ' шт. Сколько шариков было сначала? (Реши с помощью уравнения)',
        tot + ' шт.', [(each + k) + ' шт.', (each - k) + ' шт.', (tot + k) + ' шт.'],
        'Уравнение: n ÷ ' + k + ' = ' + each + ' → n = ' + each + ' × ' + k + ' = ' + tot + ' шт.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 未知數在減數位置（a － x ＝ b）
      var x = H.ri(12, 28), b = H.ri(15, 34), a = x + b;
      return H.mkQ(2, 'Реши уравнение: ' + a + ' − x = ' + b + ' (Обрати внимание: неизвестное является вычитаемым!)',
        'x = ' + x, ['x = ' + (a + b), 'x = ' + (b - 2), 'x = ' + (x + 2)],
        'Вычитаемое = Уменьшаемое - Разность: x = ' + a + ' − ' + b + ' = ' + x + ' (Не ошибись и не прибавь ' + a + ' + ' + b + '!)。',
        { mode: 'fill', trap: 'Сложение вместо вычитания, когда неизвестное — вычитаемое' });
    },
    function () { // T14 [陷阱] 未知數在除數位置（a ÷ x ＝ b）
      var x = H.ri(4, 9), b = H.ri(5, 12), a = x * b;
      return H.mkQ(2, 'Реши уравнение: ' + a + ' ÷ y = ' + b + ' (Обрати внимание: неизвестное является делителем!)',
        'y = ' + x, ['y = ' + (a * b), 'y = ' + (a - b), 'y = ' + (x + 2)],
        'Делитель = Делимое ÷ Частное: y = ' + a + ' ÷ ' + b + ' = ' + x + ' (Не ошибись и не вычисли ' + a + ' × ' + b + '!)。',
        { mode: 'fill', trap: 'Умножение вместо деления, когда неизвестное — делитель' });
    },
    function () { // T15 [陷阱] 逆向比較列方程（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), d = H.ri(12, 26), b = H.ri(28, 55), a = b + d;
      return H.mkQ(2, p[0] + ' имеет наклеек: ' + a + ' шт., по сравнению с тем, сколько имеет ' + p[1] + ', «больше» на ' + d + ' шт. Пусть ' + p[1] + ' имеет k шт. Какое уравнение поможет найти k и получить верный ответ?',
        'k + ' + d + ' = ' + a + '；k = ' + b,
        ['k − ' + d + ' = ' + a + '；k = ' + (a + d), 'k + ' + a + ' = ' + d + '；k = ' + b, d + 'k = ' + a + '；k = ' + b],
        p[0] + ' выше, чем ' + p[1] + ' больше, то есть ' + p[1] + ' имеет меньше: k + ' + d + ' = ' + a + ' → k = ' + b + ' (Не используй автоматически, увидев слово «больше», действие ' + a + ' + ' + d + ')。',
        { mode: 'mc', trap: 'Обратное сравнение (вычитание при слове «больше»)' });
    },
    function () { // T16 [陷阱] 逆向倍數列方程（「甲是乙的 k 倍，知甲求乙」）
      var k = H.ri(3, 6), b = H.ri(12, 24), a = k * b;
      var club = H.pick(H.CLUBS);
      return H.mkQ(2, club + ' Учеников старших классов — ' + a + ' чел., что больше числа учеников младших классов в ' + k + ' р. Пусть учеников младших классов — m чел., найди значение m (обязательно реши с помощью уравнения):',
        b + ' чел.', [(a * k) + ' чел.', (a - k) + ' чел.', (b + k) + ' чел.'],
        'Уравнение: ' + k + 'm = ' + a + ' → m = ' + a + ' ÷ ' + k + ' = ' + b + ' чел.',
        { mode: 'fill', trap: 'Обратная задача на кратность: ошибочное умножение' });
    },
    function () { // T17 [陷阱] 先化簡再解一步方程（ax ＋ bx ＝ c）
      var a = H.ri(2, 4), b = H.ri(2, 5), x = H.ri(5, 13), c = (a + b) * x;
      return H.mkQ(2, 'Сначала приведи подобные слагаемые, затем реши уравнение: ' + a + 'x + ' + b + 'x = ' + c,
        'x = ' + x, ['x = ' + Math.round(c / a), 'x = ' + (c - a - b), 'x = ' + (x + 1)],
        'Приведя подобные слагаемые, получим ' + (a + b) + 'x = ' + c + ' → x = ' + c + ' ÷ ' + (a + b) + ' = ' + x + '。',
        { mode: 'fill', trap: 'Пропущено сложение коэффициентов при приведении подобных слагаемых' });
    },
    function () { // T18 [陷阱] 單位不同的一步方程（米與厘米）
      var cutCm = H.pick([35, 45, 65, 75]);
      var leftM = H.pick([1.2, 1.5, 1.8]);
      var leftCm = Math.round(leftM * 100);
      var origCm = cutCm + leftCm;
      return H.mkQ(2, 'Первоначальная длина верёвки — y см. После того как отрезали ' + cutCm + ' см, осталось ' + leftM + ' м. Составь уравнение и найди значение y:',
        origCm + ' см', [H.fmt(H.rd(cutCm + leftM, 1), 1) + ' см', (leftCm - cutCm) + ' см', (origCm + 10) + ' см'],
        'Сначала приведём к одним единицам: ' + leftM + ' м = ' + leftCm + ' см; уравнение: y - ' + cutCm + ' = ' + leftCm + ' → y = ' + origCm + ' см.',
        { mode: 'fill', trap: 'Не согласованы единицы измерения в левой и правой частях уравнения' });
    },
    function () { // T19 [高階] 列方程求長方形未知邊長（已知面積）
      var W = H.ri(6, 12), L = H.ri(13, 22), area = L * W;
      return H.mkQ(3, '(Обязательно реши с помощью уравнения) Площадь прямоугольной клумбы равна ' + area + ' м², а ширина — ' + W + ' м. Пусть длина клумбы — y м; составь уравнение, найди длину клумбы и запиши ответ:',
        L + ' м', [(area - W) + ' м', Math.round(area / 2 - W) + ' м', (L + 2) + ' м'],
        'Пусть длина клумбы — y м. Уравнение: ' + W + 'y = ' + area + ' → y = ' + area + ' ÷ ' + W + ' = ' + L + '. Ответ: длина клумбы равна ' + L + ' м.',
        { mode: 'word', trap: 'Путаница между формулами площади и периметра' });
    },
    function () { // T20 [高階] 列方程解購物找回原價題
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_SPORT);
      var paid = 200, change = H.ri(32, 88), price = paid - change;
      return H.mkQ(3, '(Обязательно реши с помощью уравнения) ' + name + ' купил(а) в спортивном магазине товар: ' + item + ', заплатив 200 руб., и получил(а) сдачу ' + change + ' руб. Пусть первоначальная цена товара « ' + item + ' » равна p руб. Составь уравнение и найди значение p:',
        price + ' руб.', [(paid + change) + ' руб.', (price + 10) + ' руб.', (price - 10) + ' руб.'],
        'Пусть первоначальная цена равна p руб. Уравнение: 200 - p = ' + change + ' (или p + ' + change + ' = 200)→ p = 200 − ' + change + ' = ' + price + '. Ответ: первоначальная цена товара « ' + item + ' » равна ' + price + ' руб.',
        { mode: 'word', trap: 'Составление уравнения, где неизвестное — вычитаемое' });
    }
  ];

  // =========================================================================
  // 10. MATH-P5-10-PARAAREA：平行四邊形的面積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-10-PARAAREA'] = [
    function () { // T01 基本公式求面積（附 SVG 圖）
      var b = H.ri(7, 16), h = H.ri(4, 10), area = b * h;
      return H.mkQ(1, 'Посмотри на рисунок справа и вычисли площадь этого параллелограмма:',
        area + ' cm²', [(area / 2) + ' cm²', ((b + h) * 2) + ' cm²', (area + b) + ' cm²'],
        'Площадь параллелограмма = основание × высота = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.para(b, h, null, 'cm') });
    },
    function () { // T02 附斜邊干擾求面積（SVG 必考陷阱）
      var b = H.ri(8, 15), h = H.ri(4, 8), slant = h + H.ri(2, 4);
      var area = b * h;
      return H.mkQ(1, 'Посмотри на рисунок и найди площадь параллелограмма (будь внимателен: различай высоту и боковую сторону):',
        area + ' cm²', [(b * slant) + ' cm²', ((b + slant) * 2) + ' cm²', (area / 2) + ' cm²'],
        'Высота должна быть перпендикулярна основанию, поэтому высота равна ' + h + ' cm(' + slant + ' cm — боковая сторона), площадь = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.para(b, h, slant, 'cm') });
    },
    function () { // T03 面積單位（平方米）
      var b = H.ri(9, 18), h = H.ri(5, 11), area = b * h;
      return H.mkQ(1, 'Участок газона в форме параллелограмма имеет основание ' + b + ' м и соответствующую ему высоту ' + h + ' м. Какова площадь газона в квадратных метрах?',
        area + ' m²', [((b + h) * 2) + ' m²', (area / 2) + ' m²', (area + 10) + ' m²'],
        'Площадь = ' + b + ' × ' + h + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 割補法原理概念
      return H.mkQ(1, 'По высоте параллелограмма отрезали треугольник и перенесли его к другой стороне, получив прямоугольник. Чему равна «ширина» этого прямоугольника в исходном параллелограмме?',
        'Высота', ['Боковая сторона', 'Основание', 'Половина периметра'],
        'После перекраивания длина прямоугольника = основанию параллелограмма, ширина прямоугольника = высоте параллелограмма, а площадь не меняется.', { mode: 'mc' });
    },
    function () { // T05 已知面積和底，反推高
      var b = H.ri(6, 14), h = H.ri(5, 11), area = b * h;
      return H.mkQ(1, 'Площадь параллелограмма равна ' + area + ' см², а основание — ' + b + ' см. Какова соответствующая высота в сантиметрах?',
        h + ' см', [(h * 2) + ' см', (area - b) + ' см', (h + 2) + ' см'],
        'Высота = Площадь ÷ Основание = ' + area + ' ÷ ' + b + ' = ' + h + ' см.', { mode: 'fill' });
    },
    function () { // T06 已知面積和高，反推底
      var b = H.ri(8, 17), h = H.ri(4, 9), area = b * h;
      return H.mkQ(1, 'Площадь параллелограмма равна ' + area + ' cm², высота равна ' + h + ' cm. Чему равно его основание в cm?',
        b + ' cm', [(b * 2) + ' cm', (area - h) + ' cm', (b + 3) + ' cm'],
        'Основание = Площадь ÷ Высота = ' + area + ' ÷ ' + h + ' = ' + b + ' cm。', { mode: 'fill' });
    },
    function () { // T07 小數底或高求面積
      var b = H.pick([4.5, 6.5, 8.5, 7.2]), h = H.pick([4, 6, 8]);
      var area = H.rd(b * h, 1);
      return H.mkQ(1, 'Основание параллелограмма равно ' + b + ' cm, а высота — ' + h + ' cm, чему равна площадь в cm²?',
        H.fmt(area, 1) + ' cm²', [H.fmt(area / 2, 1) + ' cm²', H.fmt((b + h) * 2, 1) + ' cm²', H.fmt(area + h, 1) + ' cm²'],
        'Площадь = ' + b + ' × ' + h + ' = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 平行四邊形的高的條數
      return H.mkQ(1, 'Сколько перпендикулярных высот можно провести в параллелограмме к одной и той же паре противоположных сторон (оснований)?',
        'Бесконечно много', ['Можно провести только 1', 'Можно провести только 2', 'Можно провести только 4'],
        'Перпендикулярное расстояние между двумя параллельными противоположными сторонами всюду одинаково, поэтому можно провести бесконечно много высот равной длины.', { mode: 'mc' });
    },
    function () { // T09 香港集合包容定義（正方形/長方形屬平行四邊形）
      return H.mkQ(1, 'Согласно принятой в программе начальной школы Гонконга классификации фигур, какое из следующих утверждений является «верным»?',
        'Все прямоугольники и квадраты относятся к параллелограммам',
        ['Квадраты не относятся к параллелограммам', 'Все параллелограммы являются прямоугольниками', 'Трапеция является параллелограммом'],
        'Любой четырёхугольник с двумя парами параллельных противоположных сторон является параллелограммом, поэтому квадрат, прямоугольник и ромб — все это параллелограммы.', { mode: 'mc' });
    },
    function () { // T10 等底等高面積比較
      var b = H.ri(6, 12), h = H.ri(5, 9);
      return H.mkQ(1, 'Основание параллелограмма А и параллелограмма Б равно ' + b + ' cm, а высота обоих равна ' + h + ' cm, но А наклонён сильнее, чем Б. Площадь какого из них больше?',
        'Их площади равны', ['Площадь А больше', 'Площадь Б больше', 'Невозможно сравнить'],
        'Площадь параллелограмма зависит только от основания и высоты (при равных основаниях и высотах площади равны), от угла наклона она не зависит.', { mode: 'mc' });
    },
    function () { // T11 兩塊相同平行四邊形拼合面積
      var b = H.ri(6, 11), h = H.ri(4, 8), tot = 2 * b * h;
      return H.mkQ(1, 'Сложили 2 одинаковые плитки в форме параллелограмма без наложения: основание ' + b + ' cm, высотой ' + h + ' cm. Чему равна их общая площадь в cm²?',
        tot + ' cm²', [(b * h) + ' cm²', (tot * 2) + ' cm²', ((b + h) * 4) + ' cm²'],
        'Площадь одной плитки = ' + b + ' × ' + h + ' = ' + (b * h) + ' cm²; общая площадь двух плиток = ' + (b * h) + ' × 2 = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T12 底和高同時擴大 2 倍
      var area = H.ri(12, 30);
      return H.mkQ(1, 'Площадь параллелограмма равна ' + area + ' cm². Если и его основание, и его высоту увеличить в 2 раза, чему будет равна новая площадь в cm²?',
        (area * 4) + ' cm²', [(area * 2) + ' cm²', (area * 8) + ' cm²', (area + 4) + ' cm²'],
        'Новая площадь = (основание × 2) × (высота × 2) = прежняя площадь × 4 = ' + area + ' × 4 = ' + (area * 4) + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 兩組不同底與高互相對應反推（核心名校題）
      var b1 = 12, h1 = 6, b2 = 9, h2 = 8; // 12*6=72, 9*8=72
      var scale = H.pick([1, 2]);
      b1 *= scale; h1 *= scale; b2 *= scale; h2 *= scale;
      return H.mkQ(2, 'Одно основание параллелограмма равно ' + b1 + ' cm, соответствующая ему высота — ' + h1 + ' cm; другая сторона (взятая за основание) имеет длину ' + b2 + ' cm. Чему равна соответствующая высота, проведённая к стороне ' + b2 + ' cm (в cm)?',
        h2 + ' cm', [h1 + ' cm', Math.round((b1 * h2) / b2) + ' cm', (b1 - b2 + h1) + ' cm'],
        'Площадь одного и того же параллелограмма одинакова: площадь = ' + b1 + ' × ' + h1 + ' = ' + (b1 * h1) + ' cm²; другая высота = ' + (b1 * h1) + ' ÷ ' + b2 + ' = ' + h2 + ' cm。',
        { mode: 'fill', trap: 'Путаница в соответствии двух оснований и двух высот' });
    },
    function () { // T14 [陷阱] 長方形框架拉斜成平行四邊形（周界 vs 面積）
      return H.mkQ(2, 'Подвижную прямоугольную рамку из трубочек слегка наклонили, превратив её в параллелограмм. Как изменились её «периметр» и «площадь»?',
        'Периметр не изменился, площадь уменьшилась', ['Периметр не изменился, площадь не изменилась', 'Периметр увеличился, площадь уменьшилась', 'Периметр уменьшился, площадь уменьшилась'],
        'Длина 4 трубочек не изменилась, поэтому периметр прежний; но после наклона высота стала меньше, поэтому площадь уменьшилась!',
        { mode: 'mc', trap: 'Ошибка: считать, что при наклоне рамки площадь не меняется' });
    },
    function () { // T15 [陷阱] 單位不統一（米與厘米混用）
      var bM = H.pick([1.2, 1.5, 2.4]), hCm = H.pick([40, 50, 60]);
      var areaCm2 = Math.round(bM * 100 * hCm);
      return H.mkQ(2, 'Деревянная доска в форме параллелограмма имеет основание длиной ' + bM + ' м, а высоту ' + hCm + ' см. Какова его площадь в квадратных сантиметрах?',
        areaCm2 + ' cm²', [Math.round(bM * hCm) + ' cm²', (areaCm2 / 10) + ' cm²', (areaCm2 * 10) + ' cm²'],
        'Сначала переведём единицы измерения: ' + bM + ' м = ' + Math.round(bM * 100) + ' см; площадь = ' + Math.round(bM * 100) + ' × ' + hCm + ' = ' + areaCm2 + ' cm²。',
        { mode: 'fill', trap: 'Умножение метров на сантиметры без перевода единиц' });
    },
    function () { // T16 [陷阱] 已知周界與一條邊長反推底再求面積
      var slant = H.ri(6, 10), b = H.ri(11, 16), perim = 2 * (b + slant), h = slant - 2;
      var area = b * h;
      return H.mkQ(2, 'Периметр параллелограмма равен ' + perim + ' cm, длина одной из его боковых сторон — ' + slant + ' cm, а высота к основанию равна ' + h + ' cm. Найди его площадь:',
        area + ' cm²', [(slant * h) + ' cm²', ((perim - slant) * h) + ' cm²', (b * slant) + ' cm²'],
        'Сначала найдём основание из периметра: основание = ' + perim + ' ÷ 2 − ' + slant + ' = ' + b + ' cm; площадь = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', trap: 'Нахождение основания по периметру' });
    },
    function () { // T17 [陷阱] 面積與周界並考（用斜邊算周界，用高算面積）
      var b = H.ri(10, 16), h = H.ri(5, 7), slant = h + 3;
      var perim = 2 * (b + slant);
      return H.mkQ(2, 'Посмотри на рисунок и найди «периметр» этого параллелограмма (будь внимателен: не используй высоту в вычислении!):',
        perim + ' cm', [(2 * (b + h)) + ' cm', (b * h) + ' cm', (b + slant) + ' cm'],
        'Периметр — это сумма четырёх внешних сторон: (' + b + ' + ' + slant + ') × 2 = ' + perim + ' cm (пунктирная линия ' + h + ' cm — это внутренняя высота, она не входит в периметр).',
        { mode: 'fill', svg: H.SVG5.para(b, h, slant, 'cm'), trap: 'Использование внутренней высоты при нахождении периметра' });
    },
    function () { // T18 [陷阱] 鋪設費用／種花數量（先求面積再乘單價）
      var b = H.ri(8, 14), h = H.ri(5, 8), rate = H.pick([15, 20, 25]);
      var area = b * h, cost = area * rate;
      return H.mkQ(2, 'В парке есть клумба в форме параллелограмма: основание ' + b + ' м, высота ' + h + ' м. На каждый м² можно посадить по ' + rate + ' тюльпанов. Сколько всего цветков можно посадить на этой клумбе?',
        cost + ' шт.', [(area + rate) + ' шт.', Math.round(cost / 2) + ' шт.', ((b + h) * 2 * rate) + ' шт.'],
        'Площадь клумбы = ' + b + ' × ' + h + ' = ' + area + ' m²; всего = ' + area + ' × ' + rate + ' = ' + cost + ' цветков.',
        { mode: 'fill', trap: 'Путаница между площадью и периметром в задачах' });
    },
    function () { // T19 [高階] 長方形草地開平行四邊形小路（平移扣減法）
      var L = H.ri(18, 26), W = H.ri(10, 14), roadW = H.ri(2, 4);
      var grass = (L - roadW) * W;
      return H.mkQ(3, '(Задача с записью выражения) Длина прямоугольного газона ' + L + ' м, ширина ' + W + ' м, а посередине проложили дорожку шириной ' + roadW + ' м в форме параллелограмма (от верхнего края до нижнего). Чему равна общая площадь оставшегося газона (в м²)?',
        grass + ' м²', [(L * W) + ' м²', ((L - roadW) * (W - roadW)) + ' м²', (L * W - roadW) + ' м²'],
        'Основание дорожки = ' + roadW + ' м, высота = ' + W + ' м, площадь = ' + roadW + ' × ' + W + ' = ' + (roadW * W) + ' m²; оставшийся газон = ' + L + ' × ' + W + ' − ' + roadW + ' × ' + W + ' = (' + L + ' − ' + roadW + ') × ' + W + ' = ' + grass + ' м².',
        { mode: 'word', trap: 'Задача о сквозной дорожке (метод сдвига)' });
    },
    function () { // T20 [高階] 等高雙平行四邊形合拼與剪裁
      var b1 = H.ri(9, 14), b2 = H.ri(5, 8), h = H.ri(6, 9);
      var diff = (b1 - b2) * h;
      return H.mkQ(3, '(Задача с записью выражения) Из листа цветной бумаги в форме параллелограмма с основанием ' + b1 + ' см и высотой ' + h + ' см вырезали меньший параллелограмм такой же высоты и с основанием ' + b2 + ' см. Чему равна площадь оставшейся части (в см²)? (Запишите выражение со скобками.)',
        diff + ' см²', [(b1 * h) + ' см²', ((b1 + b2) * h) + ' см²', Math.round(diff / 2) + ' см²'],
        'Выражение: (' + b1 + ' − ' + b2 + ') × ' + h + ' = ' + (b1 - b2) + ' × ' + h + ' = ' + diff + ' см².',
        { mode: 'word', trap: 'Необходимо записать выражение со скобками для упрощения вычислений' });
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
      return H.mkQ(1, 'Посмотрите на рисунок и вычислите площадь этого остроугольного треугольника:',
        area + ' cm²', [(b * h) + ' cm²', (b + h) + ' cm²', (area + b) + ' cm²'],
        'Площадь треугольника = основание × высота ÷ 2 = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm² (не забудьте разделить на 2!).',
        { mode: 'fill', svg: H.SVG5.tri('acute', b, h, null, 'cm') });
    },
    function () { // T02 直角三角形面積（附斜邊干擾 SVG）
      var triples = [[6, 8, 10], [8, 15, 17], [9, 12, 15], [5, 12, 13], [10, 24, 26]];
      var t = H.pick(triples);
      var area = (t[0] * t[1]) / 2;
      return H.mkQ(1, 'Посмотрите на рисунок и найдите площадь этого прямоугольного треугольника:',
        area + ' cm²', [(t[0] * t[1]) + ' cm²', ((t[1] * t[2]) / 2) + ' cm²', (t[0] + t[1] + t[2]) + ' cm²'],
        'В прямоугольном треугольнике два катета служат друг для друга основанием и высотой (' + t[2] + ' cm — боковая сторона), площадь = ' + t[1] + ' × ' + t[0] + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('right', t[1], t[0], t[2], 'cm') });
    },
    function () { // T03 鈍角三角形外部高求面積（附 SVG 圖）
      var b = H.ri(6, 14), h = H.ri(5, 10);
      if ((b * h) % 2 !== 0) h += 1;
      var slant = h + H.ri(2, 4);
      var area = (b * h) / 2;
      return H.mkQ(1, 'Посмотрите на рисунок: высота этого тупоугольного треугольника проведена вне фигуры. Найдите его площадь:',
        area + ' cm²', [(b * h) + ' cm²', Math.round((b * slant) / 2) + ' cm²', (area + h) + ' cm²'],
        'Независимо от того, находится высота внутри треугольника или на продолжении стороны снаружи, формула та же: основание × высота ÷ 2 = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('obtuse', b, h, slant, 'cm') });
    },
    function () { // T04 雙拼旋轉法原理概念
      return H.mkQ(1, 'Какую фигуру обязательно можно составить из двух «одинаковых» треугольников, чтобы вывести формулу площади треугольника?',
        'Параллелограмм', ['Квадрат', 'Трапеция', 'Круг'],
        'Любые два равных треугольника при повороте и сложении образуют параллелограмм с тем же основанием и высотой, поэтому площадь треугольника = площадь параллелограмма ÷ 2.', { mode: 'mc' });
    },
    function () { // T05 帶斜邊干擾的銳角三角形（SVG）
      var b = H.ri(8, 16), h = H.ri(4, 9);
      if ((b * h) % 2 !== 0) b += 1;
      var slant = h + H.ri(2, 5);
      var area = (b * h) / 2;
      return H.mkQ(1, 'Посмотрите на рисунок и вычислите площадь треугольника (обратите внимание на выбор перпендикулярной высоты):',
        area + ' cm²', [Math.round((b * slant) / 2) + ' cm²', (b * h) + ' cm²', (area + 5) + ' cm²'],
        'Высота, перпендикулярная основанию ' + b + ' cm, равна ' + h + ' cm, площадь = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('acute', b, h, slant, 'cm') });
    },
    function () { // T06 三角形面積小數結果
      var b = H.pick([5, 7, 9, 11]), h = H.pick([3, 5, 7]);
      var area = H.rd((b * h) / 2, 1);
      return H.mkQ(1, 'Основание треугольника равно ' + b + ' см, а высота ' + h + ' см. Какова его площадь в квадратных сантиметрах?',
        H.fmt(area, 1) + ' cm²', [(b * h) + ' cm²', H.fmt(area + 0.5, 1) + ' cm²', H.fmt(area - 0.5, 1) + ' cm²'],
        'Площадь = ' + b + ' × ' + h + ' ÷ 2 = ' + (b * h) + ' ÷ 2 = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 等腰直角三角形面積
      var s = H.ri(4, 12) * 2;
      var area = (s * s) / 2;
      return H.mkQ(1, 'Косынка в форме равнобедренного прямоугольного треугольника имеет два катета длиной по ' + s + ' см. Какова его площадь в квадратных сантиметрах?',
        area + ' cm²', [(s * s) + ' cm²', (s * 2) + ' cm²', (area / 2) + ' cm²'],
        'Площадь = ' + s + ' × ' + s + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 等底等高的三角形與平行四邊形關係
      var pa = H.ri(24, 60) * 2;
      return H.mkQ(1, 'Площадь параллелограмма равна ' + pa + ' cm², чему равна площадь треугольника с такими же основанием и высотой (в cm²)?',
        (pa / 2) + ' cm²', [pa + ' cm²', (pa * 2) + ' cm²', (pa / 4) + ' cm²'],
        'Площадь треугольника составляет половину площади параллелограмма с такими же основанием и высотой: ' + pa + ' ÷ 2 = ' + (pa / 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 已知三角形面積求等底等高平行四邊形面積
      var ta = H.ri(14, 45);
      return H.mkQ(1, 'Площадь треугольника равна ' + ta + ' m². Чему равна площадь параллелограмма с такими же основанием и высотой (в m²)?',
        (ta * 2) + ' m²', [ta + ' m²', H.fmt(ta / 2, 1) + ' m²', (ta * 4) + ' m²'],
        'Площадь параллелограмма в 2 раза больше площади треугольника с такими же основанием и высотой: ' + ta + ' × 2 = ' + (ta * 2) + ' m²。', { mode: 'fill' });
    },
    function () { // T10 三角形高的條數
      return H.mkQ(1, 'Сколько всего различных высот имеет каждый треугольник (к трём его сторонам-основаниям)?',
        '3 стороны', ['1 сторона', '2 стороны', 'Бесконечно много'],
        'У треугольника 3 стороны; каждой стороне как основанию соответствует 1 высота, поэтому всего 3 высоты.', { mode: 'mc' });
    },
    function () { // T11 香港集合包容定義（等邊屬等腰）
      return H.mkQ(1, 'Согласно классификации фигур в программе начальной школы Гонконга, какое из следующих утверждений является «верным»?',
        'Все равносторонние треугольники относятся к равнобедренным',
        ['Равносторонние треугольники не относятся к равнобедренным', 'У прямоугольного треугольника всегда две высоты находятся снаружи', 'У тупоугольного треугольника нет высот'],
        'Равнобедренный треугольник определяется как «треугольник, у которого равны хотя бы две стороны»; у равностороннего треугольника все три стороны равны, поэтому он обязательно является равнобедренным.', { mode: 'mc' });
    },
    function () { // T12 多面三角旗總面積
      var b = H.ri(10, 20), h = H.ri(12, 24);
      if ((b * h) % 2 !== 0) b += 1;
      var n = H.ri(4, 8), tot = ((b * h) / 2) * n;
      return H.mkQ(1, 'К юбилею школы нужно изготовить ' + n + ' одинаковых треугольных флажков; у каждого основание ' + b + ' cm, высотой ' + h + ' cm. Сколько всего cm² ткани потребуется?',
        tot + ' cm²', [(tot * 2) + ' cm²', ((b * h) / 2) + ' cm²', (tot + b * h) + ' cm²'],
        'Площадь одного флажка = ' + b + ' × ' + h + ' ÷ 2 = ' + ((b * h) / 2) + ' cm²；' + n + ' флажков всего потребуется ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 已知面積和底，反推高（必先乘 2！）
      var b = H.ri(6, 14), h = H.ri(5, 11);
      if ((b * h) % 2 !== 0) b += 1;
      var area = (b * h) / 2;
      return H.mkQ(2, 'Площадь треугольника равна ' + area + ' cm², а основание ' + b + ' cm. Чему равна его высота в cm? (Не забудьте умножить на 2!)',
        h + ' cm', [H.fmt(area / b, 1) + ' cm', (h * 2) + ' cm', (area - b) + ' cm'],
        'Высота = площадь × 2 ÷ основание = ' + area + ' × 2 ÷ ' + b + ' = ' + h + ' cm (частая ошибка: забывают сначала умножить на 2!).',
        { mode: 'fill', trap: 'При нахождении высоты треугольника забыто умножение на 2' });
    },
    function () { // T14 [陷阱] 已知面積和高，反推底（必先乘 2！）
      var b = H.ri(8, 16), h = H.ri(4, 10);
      if ((b * h) % 2 !== 0) h += 1;
      var area = (b * h) / 2;
      return H.mkQ(2, 'Площадь треугольной клумбы равна ' + area + ' m², а высота ' + h + ' m. Чему равно её основание в m?',
        b + ' m', [H.fmt(area / h, 1) + ' m', (b * 2) + ' m', (b + 2) + ' m'],
        'Основание = площадь × 2 ÷ высота = ' + area + ' × 2 ÷ ' + h + ' = ' + b + ' m。',
        { mode: 'fill', trap: 'При нахождении основания треугольника забыто умножение на 2' });
    },
    function () { // T15 [陷阱] 平行線間同底不同頂點三角形比較
      var b = H.ri(8, 14), h = H.ri(5, 9), area = (b * h) / 2;
      if ((b * h) % 2 !== 0) { b += 1; area = (b * h) / 2; }
      return H.mkQ(2, 'Между двумя параллельными прямыми, расстояние между которыми ' + h + ' cm, начертили два треугольника (один остроугольный, другой тупоугольный) с одинаковым основанием ' + b + ' cm. На сколько cm² отличаются площади этих двух треугольников?',
        '0 cm²', [area + ' cm²', (h) + ' cm²', (b) + ' cm²'],
        'Расстояние между параллельными прямыми везде одинаково; оба треугольника имеют равные основания и равные высоты, их площади равны ' + area + ' cm², поэтому разность равна 0 cm²!',
        { mode: 'mc', trap: 'Равные площади при равных основаниях и высотах между параллельными прямыми' });
    },
    function () { // T16 [陷阱] 長方形內剪出最大三角形
      var L = H.ri(10, 20), W = H.ri(6, 12);
      var area = (L * W) / 2;
      return H.mkQ(2, 'Из прямоугольного листа бумаги для рисования длиной ' + L + ' cm, ширина ' + W + ' cm вырезали треугольник наибольшей возможной площади. Чему равна площадь этого треугольника в cm²?',
        area + ' cm²', [(L * W) + ' cm²', ((W * W) / 2) + ' cm²', (area + W) + ' cm²'],
        'Наибольший треугольник имеет основанием длину, а высотой — ширину прямоугольника; его площадь равна ровно половине площади прямоугольника: ' + L + ' × ' + W + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', trap: 'Наибольший треугольник внутри прямоугольника имеет половину его площади' });
    },
    function () { // T17 [陷阱] 直角三角形利用面積反推斜邊上的高
      var triples = [[6, 8, 10], [12, 16, 20], [15, 20, 25]];
      var t = H.pick(triples);
      var area = (t[0] * t[1]) / 2;
      var hHyp = H.rd((area * 2) / t[2], 1);
      return H.mkQ(2, 'Два катета прямоугольного треугольника равны ' + t[0] + ' cm и ' + t[1] + ' cm, а гипотенуза равна ' + t[2] + ' cm. Найдите высоту, проведённую к гипотенузе, в cm.',
        H.fmt(hHyp, 1) + ' cm', [H.fmt(hHyp / 2, 1) + ' cm', t[0] + ' cm', H.fmt(H.rd(hHyp + 1.2, 1), 1) + ' cm'],
        'Сначала найдём площадь через два катета = ' + t[0] + ' × ' + t[1] + ' ÷ 2 = ' + area + ' cm²; высота к гипотенузе = ' + area + ' × 2 ÷ ' + t[2] + ' = ' + H.fmt(hHyp, 1) + ' cm。',
        { mode: 'fill', svg: H.SVG5.tri('right', t[1], t[0], t[2], 'cm'), trap: 'Нахождение высоты к гипотенузе через площадь' });
    },
    function () { // T18 [陷阱] 單位換算（米與厘米）求三角形面積
      var bM = H.pick([1.2, 1.6, 2.4]), hCm = H.pick([50, 60, 80]);
      var areaCm2 = Math.round((bM * 100 * hCm) / 2);
      return H.mkQ(2, 'Основание треугольного указателя равно ' + bM + ' м, а высота равна ' + hCm + ' см. Какова его площадь в квадратных сантиметрах?',
        areaCm2 + ' cm²', [(areaCm2 * 2) + ' cm²', Math.round((bM * hCm) / 2) + ' cm²', (areaCm2 / 10) + ' cm²'],
        bM + ' м = ' + Math.round(bM * 100) + ' см; площадь = ' + Math.round(bM * 100) + ' × ' + hCm + ' ÷ 2 = ' + areaCm2 + ' cm²。',
        { mode: 'fill', trap: 'Двойная ловушка: перевод единиц и деление на 2' });
    },
    function () { // T19 [高階] 長方形布剪等腰直角小三角旗最多幾面（不可拼貼）
      var side = H.pick([20, 25, 30]);
      var nx = H.ri(3, 5), ny = H.ri(2, 4);
      var L = side * nx + 10, W = side * ny + 8;
      var maxFlags = nx * ny * 2;
      return H.mkQ(3, '(Задача с записью выражения) Из прямоугольного куска ткани длиной ' + L + ' cm, ширина ' + W + ' cm нужно вырезать флажки в форме равнобедренных прямоугольных треугольников с катетами по ' + side + ' cm (составлять из обрезков нельзя). Какое наибольшее количество флажков можно вырезать?',
        maxFlags + ' шт.', [(nx * ny) + ' шт.', Math.floor((L * W) / ((side * side) / 2)) + ' шт.', (maxFlags + 2) + ' шт.'],
        'Каждые 2 флажка складываются в 1 квадрат со стороной ' + side + ' cm! По длине помещается ' + L + ' ÷ ' + side + ' = ' + nx + ' шт. (остатка 10 cm не хватает), по ширине помещается ' + W + ' ÷ ' + side + ' = ' + ny + ' шт. (остатка 8 cm не хватает), всего ' + nx + ' × ' + ny + ' = ' + (nx * ny) + ' квадратов, то есть ' + (nx * ny) + ' × 2 = ' + maxFlags + ' флажков (нельзя просто делить общую площадь!).',
        { mode: 'word', trap: 'Раскрой без склейки обрезков (сначала парами в квадраты, затем по сторонам)' });
    },
    function () { // T20 [高階] 正方形減角（求陰影面積）
      var S = H.pick([12, 16, 20]);
      var cut = S / 2;
      var triArea = (cut * cut) / 2;
      var rem = S * S - triArea;
      return H.mkQ(3, '(Задача с записью выражения) У квадратного листа бумаги для поделок со стороной ' + S + ' см от одного угла по серединам двух смежных сторон отрезали прямоугольный треугольник. Чему равна площадь оставшейся бумаги в см²?',
        rem + ' см²', [(S * S - cut * cut) + ' см²', triArea + ' см²', (S * S - S) + ' см²'],
        'Площадь квадрата = ' + S + ' × ' + S + ' = ' + (S * S) + ' cm²; оба катета отрезанного треугольника равны по ' + S + ' ÷ 2 = ' + cut + ' cm, площадь = ' + cut + ' × ' + cut + ' ÷ 2 = ' + triArea + ' cm²; остаток = ' + (S * S) + ' − ' + triArea + ' = ' + rem + ' см².',
        { mode: 'word', trap: 'Стороны отрезанного от угла треугольника равны половине стороны (посередине)' });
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
      return H.mkQ(1, 'Посмотрите на рисунок и вычислите площадь этой трапеции:',
        area + ' cm²', [((top + bot) * h) + ' cm²', (top * bot * h / 2) + ' cm²', (area + h) + ' cm²'],
        'Площадь трапеции = (верхнее основание + нижнее основание) × высота ÷ 2 = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.trap(top, bot, h, null, 'cm') });
    },
    function () { // T02 附斜邊干擾求梯形面積（SVG）
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), h = H.ri(4, 8), slant = h + H.ri(2, 4);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Посмотрите на рисунок и вычислите площадь трапеции (внимательно отличайте высоту от боковой стороны):',
        area + ' cm²', [Math.round(((top + bot) * slant) / 2) + ' cm²', ((top + bot) * h) + ' cm²', (area + top) + ' cm²'],
        'Высота перпендикулярна основаниям и равна ' + h + ' cm (а не наклонная сторона ' + slant + ' cm), площадь = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.trap(top, bot, h, slant, 'cm') });
    },
    function () { // T03 直角梯形面積
      var top = H.ri(5, 9), bot = top + H.ri(3, 7), h = H.ri(4, 8);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Верхнее основание прямоугольной трапеции равно ' + top + ' м, нижнее основание — ' + bot + ' м, а перпендикулярная боковая сторона равна ' + h + ' м. Чему равна её площадь в м²?',
        area + ' m²', [((top + bot) * h) + ' m²', (bot * h) + ' m²', (area + 4) + ' m²'],
        'Перпендикулярная основаниям боковая сторона прямоугольной трапеции и есть высота: (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 梯形雙拼公式推導原理
      return H.mkQ(1, 'Если сложить две одинаковые трапеции, перевернув одну из них, получится параллелограмм. Чему равно «основание» этого параллелограмма по отношению к исходной трапеции?',
        'Сумме верхнего и нижнего оснований', ['Разности нижнего и верхнего оснований', 'Произведению верхнего и нижнего оснований', 'Только нижнему основанию'],
        'После переворота и сложения основание параллелограмма = верхнее основание + нижнее основание трапеции, а высота не меняется, поэтому площадь одной трапеции = (верхнее основание + нижнее основание) × высота ÷ 2.', { mode: 'mc' });
    },
    function () { // T05 已知上下底之和與高直接求面積
      var sum = H.ri(14, 28) * 2, h = H.ri(5, 11);
      var area = (sum * h) / 2;
      return H.mkQ(1, 'Сумма верхнего и нижнего оснований трапеции равна ' + sum + ' см, а высота равна ' + h + ' см. Какова его площадь в квадратных сантиметрах?',
        area + ' cm²', [(sum * h) + ' cm²', (sum + h) + ' cm²', (area / 2) + ' cm²'],
        'Подставьте сразу сумму «верхнее + нижнее основание» целиком: ' + sum + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T06 梯形小數面積
      var top = H.pick([3.5, 4.5, 5.5]), bot = top + H.pick([3.5, 4.5, 5.5]), h = H.pick([4, 6, 8]);
      var area = H.rd(((top + bot) * h) / 2, 1);
      return H.mkQ(1, 'У трапеции верхнее основание ' + top + ' cm, нижним основанием ' + bot + ' cm, высотой ' + h + ' cm. Чему равна её площадь в cm²?',
        H.fmt(area, 1) + ' cm²', [H.fmt(area * 2, 1) + ' cm²', H.fmt(area + h, 1) + ' cm²', H.fmt(area - 2, 1) + ' cm²'],
        '(' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + H.fmt(top + bot, 1) + ' × ' + h + ' ÷ 2 = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 組合圖形：長方形 ＋ 三角形（小屋形）
      var w = H.ri(8, 14), hRect = H.ri(5, 9), hRoof = H.ri(4, 8);
      if ((w * hRoof) % 2 !== 0) hRoof += 1;
      var ans = w * hRect + (w * hRoof) / 2;
      return H.mkQ(1, 'Знак в форме домика состоит из нижнего прямоугольника (длина ' + w + ' cm, высотой ' + hRect + ' cm) и верхней треугольной крыши (основание ' + w + ' cm, высотой ' + hRoof + ' cm). Чему равна общая площадь в cm²?',
        ans + ' cm²', [(w * (hRect + hRoof)) + ' cm²', (w * hRect) + ' cm²', (ans + w) + ' cm²'],
        'Способ разбиения: прямоугольник ' + (w * hRect) + ' + треугольник ' + ((w * hRoof) / 2) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 組合圖形：L 形（分割法）
      var bigL = H.ri(12, 18), bigW = H.ri(10, 14), cutL = H.ri(5, 8), cutW = H.ri(4, 6);
      var ans = bigL * bigW - cutL * cutW;
      return H.mkQ(1, 'Из прямоугольного листа бумаги размером ' + bigL + ' cm, ширина ' + bigW + ' cm, от угла вырезали маленький прямоугольник длиной ' + cutL + ' cm, ширина ' + cutW + ' cm. Чему равна площадь оставшегося картона Г-образной формы в cm²?',
        ans + ' cm²', [(bigL * bigW) + ' cm²', (bigL * bigW + cutL * cutW) + ' cm²', (ans - cutL) + ' cm²'],
        'Способ дополнения: большой прямоугольник - вырезанный уголок = ' + (bigL * bigW) + ' − ' + (cutL * cutW) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 組合圖形：正方形內挖空小正方形（回字形）
      var big = H.ri(10, 16), sm = H.ri(4, 7);
      var ans = big * big - sm * sm;
      return H.mkQ(1, 'Сторона большого квадрата равна ' + big + ' cm; прямо в центре вырезали маленький квадрат со стороной ' + sm + ' cm. Чему равна площадь оставшейся рамки в cm²?',
        ans + ' cm²', [((big - sm) * (big - sm)) + ' cm²', (big * big + sm * sm) + ' cm²', (big * 4 - sm * 4) + ' cm²'],
        'Площадь рамки = ' + big + ' × ' + big + ' − ' + sm + ' × ' + sm + ' = ' + (big * big) + ' − ' + (sm * sm) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T10 梯形倒放（平行的兩條是左右邊）概念
      var top = H.ri(5, 9), bot = top + H.ri(4, 6), h = H.ri(6, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Трапеция расположена горизонтально; её параллельные левое и правое основания равны ' + top + ' cm и ' + bot + ' cm, а расстояние по горизонтали между этими параллельными сторонами равно ' + h + ' cm. Чему равна её площадь в cm²?',
        area + ' cm²', [((top + bot) * h) + ' cm²', (bot * h) + ' cm²', (area - h) + ' cm²'],
        'Именно пара параллельных сторон является основаниями, а перпендикулярное расстояние между ними — высотой: (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 組合圖形：兩個梯形對稱拼成六邊形
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), h = H.ri(4, 7);
      var tot = (top + bot) * h; // 2 * ((top+bot)*h/2)
      return H.mkQ(1, 'Шестиугольник составлен из двух одинаковых трапеций, приложенных друг к другу нижними основаниями; у каждой трапеции верхнее основание ' + top + ' cm, нижним основанием ' + bot + ' cm, высотой ' + h + ' cm. Чему равна общая площадь шестиугольника в cm²?',
        tot + ' cm²', [Math.round(tot / 2) + ' cm²', (tot * 2) + ' cm²', (bot * h * 2) + ' cm²'],
        'Сумма площадей двух одинаковых трапеций = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 × 2 = (' + top + ' + ' + bot + ') × ' + h + ' = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T12 梯形定義（香港標準：只有一組對邊平行）
      return H.mkQ(1, 'Согласно определению в программе по математике начальной школы Гонконга, каким свойством обладает трапеция?',
        'Параллельна только одна пара противоположных сторон', ['Две пары противоположных сторон параллельны', 'Все четыре стороны обязательно равны', 'Обязательно есть два прямых угла'],
        'В программе Гонконга трапецией называют четырёхугольник, у которого «параллельна только одна пара противоположных сторон» (параллелограмм не считается трапецией).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 已知面積、上底、下底，反推高（必先乘 2！）
      var top = H.ri(5, 9), bot = top + H.ri(3, 7), h = H.ri(5, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(2, 'Площадь трапеции равна ' + area + ' cm², верхнее основание — ' + top + ' cm, нижнее основание — ' + bot + ' cm. Чему равна её высота в cm?',
        h + ' cm', [H.fmt(area / (top + bot), 1) + ' cm', (h * 2) + ' cm', (h + 2) + ' cm'],
        'Высота = площадь × 2 ÷ (верхнее основание + нижнее основание) = ' + area + ' × 2 ÷ (' + top + ' + ' + bot + ') = ' + (area * 2) + ' ÷ ' + (top + bot) + ' = ' + h + ' cm。',
        { mode: 'fill', trap: 'При нахождении высоты трапеции забыто умножение на 2' });
    },
    function () { // T14 [陷阱] 已知面積、高、下底，反推上底
      var top = H.ri(4, 9), bot = top + H.ri(4, 8), h = H.ri(4, 8);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(2, 'Площадь трапеции равна ' + area + ' cm², высота равна ' + h + ' cm, нижнее основание — ' + bot + ' cm. Найдите её верхнее основание в cm.',
        top + ' cm', [Math.max(1, Math.round(area / h - bot)) + ' cm', (top + bot) + ' cm', (top + 2) + ' cm'],
        'Верхнее основание + нижнее основание = ' + area + ' × 2 ÷ ' + h + ' = ' + (top + bot) + ' cm; верхнее основание = ' + (top + bot) + ' − ' + bot + ' = ' + top + ' cm。',
        { mode: 'fill', trap: 'При нахождении верхнего основания забыто вычитание нижнего или умножение на 2' });
    },
    function () { // T15 [陷阱] 靠牆圍梯形菜園（周界減高得上下底之和！）
      var fence = H.pick([36, 40, 44, 48]), h = H.pick([10, 12, 14]);
      var sumBases = fence - h;
      var area = (sumBases * h) / 2;
      return H.mkQ(2, 'Дедушка Иван из изгороди длиной ' + fence + ' м огородил у стены огород в форме прямоугольной трапеции (вдоль стены изгородь не нужна, а сторона, перпендикулярная стене, — это высота длиной ' + h + ' м). Чему равна площадь огорода в м²?',
        area + ' m²', [((fence * h) / 2) + ' m²', (sumBases * h) + ' m²', ((fence - 2 * h) * h / 2) + ' m²'],
        'Верхнее + нижнее основание = общая длина изгороди - высота = ' + fence + ' − ' + h + ' = ' + sumBases + ' м; площадь = ' + sumBases + ' × ' + h + ' ÷ 2 = ' + area + ' m²。',
        { mode: 'fill', trap: 'Для трапеции у стены не нужно знать каждое основание отдельно' });
    },
    function () { // T16 [陷阱] 梯形中剪去最大平行四邊形，求餘下三角形面積
      var top = H.ri(6, 10), bot = top + H.ri(4, 10), h = H.ri(5, 9);
      if (((bot - top) * h) % 2 !== 0) bot += 1;
      var triArea = ((bot - top) * h) / 2;
      return H.mkQ(2, 'Из трапеции с верхним основанием ' + top + ' cm, нижним основанием ' + bot + ' cm, высотой ' + h + ' cm вырезали наибольший возможный параллелограмм. Чему равна площадь оставшейся части в cm²?',
        triArea + ' cm²', [(top * h) + ' cm²', (((top + bot) * h) / 2) + ' cm²', ((bot - top) * h) + ' cm²'],
        'Основание наибольшего параллелограмма = верхнее основание ' + top + ' cm, остаётся треугольник (основание ' + (bot - top) + ' cm, высотой ' + h + ' cm), площадь = (' + bot + ' − ' + top + ') × ' + h + ' ÷ 2 = ' + triArea + ' cm²。',
        { mode: 'fill', trap: 'При вырезании наибольшего параллелограмма из трапеции остаётся треугольник' });
    },
    function () { // T17 [陷阱] 堆疊原木總數（借用梯形面積公式）
      var top = H.ri(4, 7), layers = H.ri(5, 8), bot = top + layers - 1;
      var tot = ((top + bot) * layers) / 2;
      return H.mkQ(2, 'На лесопилке брёвна сложили трапецией: в верхнем ряду ' + top + ' шт., в каждом следующем ряду на 1 бревно больше, в нижнем ряду ' + bot + ' шт., всего сложено ' + layers + ' рядов. Сколько всего брёвен в этой стопке?',
        tot + ' шт.', [((top + bot) * layers) + ' шт.', (((top + bot) * (layers - 1)) / 2) + ' шт.', (tot + layers) + ' шт.'],
        'Всего брёвен = (верхний ряд + нижний ряд) × число рядов ÷ 2 = (' + top + ' + ' + bot + ') × ' + layers + ' ÷ 2 = ' + tot + ' лап.',
        { mode: 'fill', trap: 'Ошибочное нахождение числа рядов брёвен как «нижний ряд минус верхний»' });
    },
    function () { // T18 [陷阱] 兩個正方形並排重疊（扣減重疊區）
      var s1 = H.ri(8, 12), s2 = H.ri(6, 9), ov = H.ri(10, 20);
      var ans = s1 * s1 + s2 * s2 - ov;
      return H.mkQ(2, 'Два квадрата со сторонами ' + s1 + ' cm и ' + s2 + ' cm положили на стол с частичным наложением; площадь области наложения равна ' + ov + ' cm². Какую общую площадь стола они закрывают (в cm²)?',
        ans + ' cm²', [(s1 * s1 + s2 * s2) + ' cm²', (s1 * s1 + s2 * s2 - 2 * ov) + ' cm²', (s1 * s1 + s2 * s2 + ov) + ' cm²'],
        'Закрытая площадь = сумма площадей двух квадратов - площадь наложения (вычитается 1 раз) = ' + (s1 * s1) + ' + ' + (s2 * s2) + ' − ' + ov + ' = ' + ans + ' cm²。',
        { mode: 'fill', trap: 'Ошибка вычитания области наложения (вычтено дважды или не вычтено)' });
    },
    function () { // T19 [高階] 凸字形 / 箭咀組合多邊形面積（列式應用題）
      var bodyL = H.ri(10, 16), bodyW = H.ri(4, 8);
      var headBase = bodyW + H.ri(4, 8), headH = H.ri(6, 10);
      if ((headBase * headH) % 2 !== 0) headH += 1;
      var ans = bodyL * bodyW + (headBase * headH) / 2;
      return H.mkQ(3, '(Задача с решением) Указательная стрелка составлена без наложения из прямоугольного древка (длина ' + bodyL + ' cm, ширина ' + bodyW + ' cm) и наконечника в форме равнобедренного треугольника (основание ' + headBase + ' cm, высотой ' + headH + ' cm). Найдите площадь всей стрелки:',
        ans + ' см²', [(bodyL * bodyW + headBase * headH) + ' см²', (bodyL * headBase) + ' см²', (ans - bodyW) + ' см²'],
        'Прямоугольное древко = ' + bodyL + ' × ' + bodyW + ' = ' + (bodyL * bodyW) + ' cm²; треугольный наконечник = ' + headBase + ' × ' + headH + ' ÷ 2 = ' + ((headBase * headH) / 2) + ' cm²; общая площадь = ' + (bodyL * bodyW) + ' + ' + ((headBase * headH) / 2) + ' = ' + ans + ' см².',
        { mode: 'word', trap: 'После разбиения составного многоугольника забыто деление на 2 для треугольника' });
    },
    function () { // T20 [高階] 長方形內剪出梯形＋三角形留白（填補法）
      var L = H.ri(16, 22), W = H.ri(10, 14);
      var top = H.ri(6, 10), bot = L - 2;
      if (((top + bot) * W) % 2 !== 0) bot -= 1;
      var trapA = ((top + bot) * W) / 2;
      var leftA = L * W - trapA;
      return H.mkQ(3, '(Текстовая задача с записью решения) Из прямоугольного листа картона длиной ' + L + ' cm, ширина ' + W + ' cm вырезали трапецию с верхним основанием ' + top + ' cm, нижним основанием ' + bot + ' cm, высотой ' + W + ' cm. Чему равна общая площадь оставшихся обрезков бумаги в см²?',
        leftA + ' см²', [trapA + ' см²', (L * W - (top + bot) * W) + ' см²', (leftA + 10) + ' см²'],
        'Площадь прямоугольника = ' + L + ' × ' + W + ' = ' + (L * W) + ' cm²; площадь трапеции = (' + top + ' + ' + bot + ') × ' + W + ' ÷ 2 = ' + trapA + ' cm²; остаток = ' + (L * W) + ' − ' + trapA + ' = ' + leftA + ' см².',
        { mode: 'word', trap: 'В задаче спрашивается об оставшихся обрезках, а не о вырезанной трапеции' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ru'];
  B.P5 = B.P5 || {};

  // =========================================================================
  // 13. MATH-P5-13-VOL1：體積（一）：cm³、m³ 與分層點數（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-13-VOL1'] = [
    function () { // T01 1 立方厘米的定義
      return H.mkQ(1, 'Какой должна быть длина ребра кубика, чтобы его объём был равен ровно 1 кубическому сантиметру (1 cm³)?',
        '1 см', ['1 m', '10 см', '1 мм'],
        '1 cm × 1 cm × 1 cm = 1 cm³, значит длина ребра равна 1 см.', { mode: 'mc' });
    },
    function () { // T02 1 立方米的定義
      return H.mkQ(1, 'Чему равен объём большого кубического контейнера с длиной ребра 1 м?',
        '1 кубический метр (1 m³)', ['1 квадратный метр (1 m²)', '100 кубических сантиметров (100 cm³)', '1000 кубических сантиметров (1000 cm³)'],
        '1 m × 1 m × 1 m = 1 m³ (единицы объёма — кубические, а не квадратные).', { mode: 'mc' });
    },
    function () { // T03 選擇合適的體積單位（物件估計）
      var pack = H.pick([
        ['Пространство классной комнаты', 'кубический метр (m³)', 'кубический сантиметр (cm³)', 'Квадратный метр (m²)', 'сантиметр (cm)'],
        ['Объём ластика', 'кубический сантиметр (cm³)', 'кубический метр (m³)', 'Квадратный сантиметр (cm²)', 'миллиметры (mm)'],
        ['Объём двухэтажного автобуса', 'кубический метр (m³)', 'кубический сантиметр (cm³)', 'Квадратный метр (m²)', 'километры (km)'],
        ['Объём картонного пакета с напитком', 'кубический сантиметр (cm³)', 'кубический метр (m³)', 'Квадратный сантиметр (cm²)', 'метр (m)']
      ]);
      return H.mkQ(1, 'Чтобы измерить величину « ' + pack[0] + ' » — какая единица измерения подходит лучше всего?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Для больших объектов (класс, автобус, контейнер) используют кубические метры (m³); для мелких предметов (ластик, пенал, пакет с напитком) — кубические сантиметры (cm³).', { mode: 'mc' });
    },
    function () { // T04 兩層積木分層點數
      var l1 = H.ri(6, 12), l2 = H.ri(2, l1 - 2), tot = l1 + l2;
      return H.mkQ(1, 'Фигура сложена из кубиков объёмом 1 cm³: в нижнем слое ' + l1 + ' шт., в верхнем слое ' + l2 + ' шт. Чему равен объём этой фигуры в cm³?',
        tot + ' cm³', [(l1 * l2) + ' cm³', l1 + ' cm³', (tot + 2) + ' cm³'],
        'Сложим по слоям: ' + l1 + ' + ' + l2 + ' = ' + tot + ' шт. = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T05 三層金字塔形積木點數
      var l1 = H.ri(8, 12), l2 = H.ri(4, 7), l3 = H.ri(1, 3), tot = l1 + l2 + l3;
      return H.mkQ(1, 'Трёхслойная фигура сложена из кубиков по 1 cm³. Снизу вверх в слоях по ' + l1 + ' шт., ' + l2 + ' шт. и ' + l3 + ' шт. Чему равен общий объём в cm³?',
        tot + ' cm³', [(l1 + l2) + ' cm³', (l1 * 3) + ' cm³', (tot - l3) + ' cm³'],
        'Общий объём = ' + l1 + ' + ' + l2 + ' + ' + l3 + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T06 體積守恆（改變形狀不改體積）
      var n = H.ri(12, 24);
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' и ' + p[1] + ' использовали по ' + n + ' кубиков объёмом 1 cm³: ' + p[0] + ' сложил(а) прямоугольный параллелепипед, а ' + p[1] + ' сложил(а) лесенку. У кого объём фигуры больше?',
        'Одинаковый, у обоих ' + n + ' cm³', [p[0] + ' (больше)', p[1] + ' (больше)', 'Невозможно сравнить'],
        'Если количество кубиков по 1 cm³ одинаковое и они не перекрываются, то при любом расположении объём равен ' + n + ' cm³。', { mode: 'mc' });
    },
    function () { // T07 長方體行列層點數（每層排數 × 層數）
      var r = H.ri(3, 5), c = H.ri(2, 4), h = H.ri(2, 4);
      var tot = r * c * h;
      return H.mkQ(1, 'Из кубиков по 1 cm³ сложили прямоугольный параллелепипед: в каждом ряду по ' + r + ' шт., в каждом слое по ' + c + ' рядов, всего выложено ' + h + ' слоёв. Чему равен объём в cm³?',
        tot + ' cm³', [(r * c) + ' cm³', (r + c + h) + ' cm³', (tot + r) + ' cm³'],
        'В каждом слое ' + r + ' × ' + c + ' = ' + (r * c) + ' шт., всего ' + h + ' слоёв = ' + (r * c) + ' × ' + h + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T08 2 cm 邊長小積木拼合（留意每粒不是 1 cm³！）
      var n = H.ri(4, 9);
      var ans = n * 8;
      return H.mkQ(1, 'Объём каждого маленького кубика равен 8 cm³. Чему равен общий объём фигуры, сложенной из ' + n + ' таких кубиков, в cm³?',
        ans + ' cm³', [n + ' cm³', (n * 2) + ' cm³', (n * 4) + ' cm³'],
        'Общий объём = ' + n + ' × 8 = ' + ans + ' cm³。', { mode: 'fill' });
    },
    function () { // T09 補齊成大正方體還差多少粒（2×2×2 或 3×3×3）
      var side = H.pick([2, 3]);
      var full = side * side * side;
      var cur = H.ri(Math.floor(full / 2), full - 2);
      var need = full - cur;
      return H.mkQ(1, 'Сейчас ' + cur + ' кубиков по 1 cm³. Сколько ещё кубиков нужно добавить минимум, чтобы сложить сплошной большой куб с ребром ' + side + ' cm?',
        need + ' шт.', [(side * side - cur > 0 ? side * side - cur : need + 3) + ' шт.', full + ' шт.', (need + 2) + ' шт.'],
        'Для куба с ребром ' + side + ' cm всего нужно ' + side + ' × ' + side + ' × ' + side + ' = ' + full + ' шт., не хватает ' + full + ' − ' + cur + ' = ' + need + ' шт.', { mode: 'fill' });
    },
    function () { // T10 比較兩物件體積大小（單位統一）
      var v1 = H.ri(18, 35), v2 = v1 + H.ri(5, 14);
      return H.mkQ(1, 'Фигура А сложена из ' + v1 + ' кубиков по 1 cm³, а фигура Б — из ' + v2 + ' кубиков по 1 cm³. На сколько cm³ объём фигуры Б больше объёма фигуры А?',
        (v2 - v1) + ' cm³', [(v1 + v2) + ' cm³', v2 + ' cm³', (v2 - v1 + 2) + ' cm³'],
        'Разность = ' + v2 + ' − ' + v1 + ' = ' + (v2 - v1) + ' cm³。', { mode: 'fill' });
    },
    function () { // T11 拆開正方體每層相等
      var layer = H.pick([4, 9, 16]), h = H.ri(2, 4);
      var tot = layer * h;
      return H.mkQ(1, 'В сплошной призме каждый слой состоит из ' + layer + ' кубиков по 1 cm³, всего ' + h + ' слоёв. Чему равен общий объём в cm³?',
        tot + ' cm³', [(layer + h) + ' cm³', layer + ' cm³', (tot + layer) + ' cm³'],
        'Общий объём = ' + layer + ' × ' + h + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T12 區分體積與面積概念
      return H.mkQ(1, 'Что из перечисленного описывает «объём» предмета?',
        'Величина пространства, которое занимает книга', ['Размер обложки книги', 'Общая длина четырёх сторон обложки книги', 'Вес книги'],
        'Величина пространства, занимаемого телом, называется «объёмом»; размер поверхности — это площадь, а длина границы — периметр.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 1 立方米 ＝ 1,000,000 立方厘米（百萬進率大陷阱！）
      var m3 = H.ri(2, 5);
      return H.mkQ(2, m3 + ' кубических метров (' + m3 + ' m³) — сколько это кубических сантиметров (cm³)? (Внимание: коэффициент перевода не 100!)',
        (m3 * 1000000).toLocaleString('en-US') + ' cm³',
        [(m3 * 100).toLocaleString('en-US') + ' cm³', (m3 * 1000).toLocaleString('en-US') + ' cm³', (m3 * 10000).toLocaleString('en-US') + ' cm³'],
        '1 m = 100 cm, поэтому 1 m³ = 100 × 100 × 100 = 1 000 000 cm³; ' + m3 + ' m³ = ' + (m3 * 1000000).toLocaleString('en-US') + ' cm³。',
        { mode: 'mc', trap: 'При переводе m³ в cm³ ошибочно умножили на 100 или 1000' });
    },
    function () { // T14 [陷阱] 隱藏底層積木分層點數
      var top = H.ri(2, 4), visibleBase = H.ri(3, 5);
      var base = visibleBase + top; // 頂層下方必有被遮擋的底層積木
      var tot = base + top;
      return H.mkQ(2, 'Двухслойная сплошная фигура сложена из кубиков по 1 cm³ (висячих кубиков нет): в верхнем слое ' + top + ' шт., а при взгляде сверху видно ' + visibleBase + ' открытых кубиков нижнего слоя (не закрытых верхним слоем). Чему равен общий объём этой фигуры в cm³?',
        tot + ' cm³', [(visibleBase + top) + ' cm³', (visibleBase + 2 * top + 1) + ' cm³', (base) + ' cm³'],
        'Под ' + top + ' кубиками верхнего слоя обязательно скрыто ' + top + ' кубиков нижнего слоя! Поэтому в нижнем слое всего ' + visibleBase + ' + ' + top + ' = ' + base + ' шт., общий объём = ' + base + ' + ' + top + ' = ' + tot + ' cm³。',
        { mode: 'fill', trap: 'Не учтены скрытые кубики нижнего слоя под верхним слоем' });
    },
    function () { // T15 [陷阱] 從大長方體挖空核心（空心框體積）
      var L = 4, W = 4, Hh = H.pick([2, 3]);
      var full = L * W * Hh;
      var hole = 2 * 2 * Hh;
      var ans = full - hole;
      return H.mkQ(2, 'В наборе из кубиков размером 4×4× ' + Hh + ' (в cm) в форме прямоугольного параллелепипеда в центре сверху донизу проделали сквозное отверстие размером 2×2× ' + Hh + ' cm. Чему равен объём оставшейся части в cm³?',
        ans + ' cm³', [full + ' cm³', (full - 4) + ' cm³', (ans - 4) + ' cm³'],
        'Целый блок = 4 × 4 × ' + Hh + ' = ' + full + ' cm³; вырез = 2 × 2 × ' + Hh + ' = ' + hole + ' cm³; осталось = ' + full + ' − ' + hole + ' = ' + ans + ' cm³。',
        { mode: 'fill', trap: 'Для сквозного отверстия забыли умножить на высоту (число слоёв)' });
    },
    function () { // T16 [陷阱] 階梯形立體（3 級台階每級闊度相同）
      var w = H.ri(2, 4);
      var tot = (3 + 2 + 1) * w;
      return H.mkQ(2, 'Из кубиков по 1 cm³ сложили сплошную лесенку из 3 ступенек: ширина каждой ступеньки ' + w + ' шт., высота 1-й ступеньки — 1 кубик, 2-й — 2 кубика, 3-й — 3 кубика. Чему равен общий объём в cm³?',
        tot + ' cm³', [(3 * w) + ' cm³', (9 * w) + ' cm³', (tot + w) + ' cm³'],
        'В каждом боковом слое 1 + 2 + 3 = 6 кубиков, ширина составляет ' + w + ' слоёв, общий объём = 6 × ' + w + ' = ' + tot + ' cm³。',
        { mode: 'fill', trap: 'Не учтены внутренние опорные кубики под ступеньками' });
    },
    function () { // T17 [陷阱] 單位比較（0.5 m³ vs 50,000 cm³）
      return H.mkQ(2, 'Сравните «0.5 кубического метра» и «50 000 кубических сантиметров». Какой объём больше?',
        '0.5 кубического метра больше', ['50 000 кубических сантиметров больше', 'Обе равны', 'Невозможно сравнить'],
        '0.5 m³ = 0.5 × 1 000 000 = 500 000 cm³, что в 10 раз больше 50 000 cm³!',
        { mode: 'mc', trap: 'Ошибочно принято, что 1 m³ = 100 000 cm³' });
    },
    function () { // T18 [陷阱] 每個小正方體邊長 2 cm（體積是 8 cm³ 而非 2 cm³）
      var cnt = H.ri(5, 11);
      var ans = cnt * 8;
      return H.mkQ(2, 'Из ' + cnt + ' маленьких кубиков с ребром 2 cm сложили в одну фигуру. Чему равен общий объём этой фигуры в cm³? (Обратите внимание на объём каждого кубика!)',
        ans + ' cm³', [(cnt * 2) + ' cm³', (cnt * 4) + ' cm³', (cnt * 6) + ' cm³'],
        'Объём одного кубика с ребром 2 cm = 2 × 2 × 2 = 8 cm³; общий объём = ' + cnt + ' × 8 = ' + ans + ' cm³。',
        { mode: 'fill', trap: 'Объём кубика с ребром 2 cm ошибочно принят за 2 или 4 cm³' });
    },
    function () { // T19 [高階] 已知分層格網頂視高度圖求總體積（列式應用題）
      var a = H.ri(2, 4), b = H.ri(1, 3), c = H.ri(2, 3), d = H.ri(1, 2);
      var sum = a + b + c + d;
      var unitVol = H.pick([1, 8]);
      var side = unitVol === 1 ? 1 : 2;
      var ans = sum * unitVol;
      return H.mkQ(3, '(Задача с решением) Из кубиков с ребром ' + side + ' cm сложили башенки на квадратном основании 2×2; количество кубиков в четырёх клетках равно ' + a + ' шт., ' + b + ' шт., ' + c + ' шт. и ' + d + ' шт. Чему равен общий объём всей фигуры в кубических сантиметрах?',
        ans + ' см³', [sum + ' см³', (sum * side) + ' см³', (ans + unitVol) + ' см³'],
        'Всего кубиков = ' + a + ' + ' + b + ' + ' + c + ' + ' + d + ' = ' + sum + ' шт.; объём одного кубика = ' + side + ' × ' + side + ' × ' + side + ' = ' + unitVol + ' cm³; общий объём = ' + sum + ' × ' + unitVol + ' = ' + ans + ' см³.',
        { mode: 'word', trap: 'Сложение стопок в клетках с умножением на объём одного кубика' });
    },
    function () { // T20 [高階] 補滿 3×3×3 正方體所需積木費用
      var have = H.ri(14, 21), need = 27 - have, price = H.pick([2.5, 3.5, 4.5]);
      var cost = H.rd(need * price, 1);
      return H.mkQ(3, '(Задача с решением) У Саши сейчас есть ' + have + ' деревянных кубиков по 1 cm³. Он хочет докупить кубики, чтобы сложить сплошной большой куб 3 cm × 3 cm × 3 cm. Если каждый кубик стоит ' + price.toFixed(1) + ' руб., сколько рублей минимум ему нужно заплатить?',
        H.money(cost), [H.money(H.rd(27 * price, 1)), H.money(H.rd((9 - have > 0 ? 9 - have : need + 2) * price, 1)), H.money(H.rd(have * price, 1))],
        'Для большого куба нужно 3 × 3 × 3 = 27 шт.; нужно докупить 27 - ' + have + ' = ' + need + ' шт.; стоимость = ' + need + ' × ' + price.toFixed(1) + ' = ' + H.fmt(cost, 1) + ' руб.',
        { mode: 'word', trap: 'Дополнение до куба: вычитание остатка и умножение на цену за штуку' });
    }
  ];

  // =========================================================================
  // 14. MATH-P5-14-VOL2：長方體與正方體的體積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-14-VOL2'] = [
    function () { // T01 長方體體積基本計算（附 SVG）
      var L = H.ri(6, 12), W = H.ri(3, 7), Hh = H.ri(4, 8), vol = L * W * Hh;
      return H.mkQ(1, 'Посмотрите на рисунок и вычислите объём этого прямоугольного параллелепипеда:',
        vol + ' cm³', [(L * W) + ' cm³', ((L + W + Hh) * 4) + ' cm³', (2 * (L * W + W * Hh + L * Hh)) + ' cm³'],
        'Объём прямоугольного параллелепипеда = длина × ширина × высота = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + vol + ' cm³。',
        { mode: 'fill', svg: H.SVG5.cuboid(L, W, Hh, 'cm') });
    },
    function () { // T02 正方體體積基本計算（附 SVG）
      var s = H.ri(3, 9), vol = s * s * s;
      return H.mkQ(1, 'Ребро подарочной коробки в форме куба равно ' + s + ' cm. Чему равен её объём в cm³?',
        vol + ' cm³', [(s * s) + ' cm³', (s * s * 6) + ' cm³', (s * 12) + ' cm³'],
        'Объём куба = ребро × ребро × ребро = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' cm³ (не перепутайте с площадью поверхности 6×ребро² или с ребро×3!).',
        { mode: 'fill', svg: H.SVG5.cuboid(s, s, s, 'cm') });
    },
    function () { // T03 已知底面積與高求體積
      var baseA = H.ri(24, 65), Hh = H.ri(4, 9), vol = baseA * Hh;
      return H.mkQ(1, 'Площадь основания прямоугольного аквариума равна ' + baseA + ' cm², высота равна ' + Hh + ' cm. Чему равен её объём в cm³?',
        vol + ' cm³', [(baseA + Hh) + ' cm³', (baseA * Hh * 2) + ' cm³', (vol + baseA) + ' cm³'],
        'Объём = площадь основания × высота = ' + baseA + ' × ' + Hh + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T04 已知體積、長、闊，反推高
      var L = H.ri(6, 10), W = H.ri(4, 7), Hh = H.ri(5, 9), vol = L * W * Hh;
      return H.mkQ(1, 'Объём деревянного ящика в форме прямоугольного параллелепипеда равен ' + vol + ' cm³, длина равна ' + L + ' cm, ширина равна ' + W + ' cm. Чему равна её высота в cm?',
        Hh + ' cm', [(vol / L) + ' cm', (Hh + 2) + ' cm', (vol - L * W) + ' cm'],
        'Высота = объём ÷ длина ÷ ширина = ' + vol + ' ÷ (' + L + ' × ' + W + ') = ' + vol + ' ÷ ' + (L * W) + ' = ' + Hh + ' cm。', { mode: 'fill' });
    },
    function () { // T05 已知體積與底面積反推高
      var baseA = H.pick([25, 36, 40, 48, 50]), Hh = H.ri(6, 12), vol = baseA * Hh;
      return H.mkQ(1, 'Объём бруска в форме прямоугольного параллелепипеда равен ' + vol + ' cm³, площадь основания равна ' + baseA + ' cm². Чему равна его высота в cm?',
        Hh + ' cm', [(Hh * 2) + ' cm', (vol - baseA) + ' cm', (Hh + 3) + ' cm'],
        'Высота = объём ÷ площадь основания = ' + vol + ' ÷ ' + baseA + ' = ' + Hh + ' cm。', { mode: 'fill' });
    },
    function () { // T06 已知正方體體積反推邊長（常見立方數）
      var s = H.pick([3, 4, 5, 6, 7, 10]), vol = s * s * s;
      return H.mkQ(1, 'Объём куба равен ' + vol + ' cm³. Чему равна длина его ребра в cm?',
        s + ' cm', [Math.round(vol / 3) + ' cm', (s * s) + ' cm', (s + 1) + ' cm'],
        'Поскольку ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ', поэтому длина ребра куба равна ' + s + ' cm (не делите объём на 3!).', { mode: 'fill' });
    },
    function () { // T07 長方體貨櫃體積（立方米）
      var L = H.ri(5, 10), W = H.ri(2, 4), Hh = H.ri(2, 4), vol = L * W * Hh;
      return H.mkQ(1, 'Прямоугольный контейнер имеет длину ' + L + ' м, ширина ' + W + ' м, высота ' + Hh + ' м. Чему равен его объём в куб. м?',
        vol + ' m³', [((L + W + Hh) * 4) + ' m³', (L * W) + ' m³', (vol + L) + ' m³'],
        'Объём = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + vol + ' m³。', { mode: 'fill' });
    },
    function () { // T08 小數邊長長方體體積
      var L = H.pick([4.5, 6.5, 8.5]), W = 4, Hh = H.pick([2.5, 3.5, 5]);
      var vol = H.rd(L * W * Hh, 1);
      return H.mkQ(1, 'Прямоугольный параллелепипед имеет длину ' + L + ' cm, ширина ' + W + ' cm, высотой ' + Hh + ' cm. Найдите его объём:',
        H.fmt(vol, 1) + ' cm³', [H.fmt(L * W, 1) + ' cm³', H.fmt(vol * 2, 1) + ' cm³', H.fmt(vol + 10, 1) + ' cm³'],
        'Объём = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + H.fmt(L * W, 1) + ' × ' + Hh + ' = ' + H.fmt(vol, 1) + ' cm³。', { mode: 'fill' });
    },
    function () { // T09 已知正方體一面面積求體積
      var s = H.ri(4, 9), faceA = s * s, vol = s * s * s;
      return H.mkQ(1, 'Площадь одной грани куба равна ' + faceA + ' cm². Чему равен его объём в cm³?',
        vol + ' cm³', [(faceA * 6) + ' cm³', (faceA * 4) + ' cm³', (s * 12) + ' cm³'],
        'Поскольку ' + s + ' × ' + s + ' = ' + faceA + ', поэтому длина ребра равна ' + s + ' cm; объём = ' + faceA + ' × ' + s + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T10 體積比較（長方體 vs 正方體）
      var s = 6, L = 8, W = 5, Hh = 5; // 216 vs 200
      var diff = s * s * s - L * W * Hh;
      return H.mkQ(1, 'У куба А ребро равно ' + s + ' cm, а у прямоугольного параллелепипеда Б длина равна ' + L + ' cm, ширина ' + W + ' cm, высотой ' + Hh + ' cm. На сколько cm³ отличаются их объёмы?',
        diff + ' cm³', [(s * s * s) + ' cm³', (L * W * Hh) + ' cm³', (diff + 10) + ' cm³'],
        'А = 6×6×6 = 216 cm³; Б = 8×5×5 = 200 cm³; разность = 216 - 200 = ' + diff + ' cm³。', { mode: 'fill' });
    },
    function () { // T11 兩個相同長方體拼合總體積
      var L = H.ri(5, 9), W = H.ri(3, 6), Hh = H.ri(3, 5);
      var tot = 2 * L * W * Hh;
      return H.mkQ(1, 'Сложили 2 одинаковых кирпича: длина ' + L + ' cm, ширина ' + W + ' cm, высотой ' + Hh + ' cm. Каков их общий объём в cm³?',
        tot + ' cm³', [(L * W * Hh) + ' cm³', (tot * 2) + ' cm³', (tot + L * W) + ' cm³'],
        'Объём одного кирпича = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + (L * W * Hh) + ' cm³; объём двух вместе = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T12 已知正方體底面周界求體積
      var s = H.ri(3, 8), perim = s * 4, vol = s * s * s;
      return H.mkQ(1, 'Периметр основания куба равен ' + perim + ' cm. Чему равен её объём в cm³?',
        vol + ' cm³', [(perim * perim * perim) + ' cm³', (s * s) + ' cm³', (vol + s) + ' cm³'],
        'Длина стороны = ' + perim + ' ÷ 4 = ' + s + ' cm; объём = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 裝正方體積木（逐邊取整，不可總體積相除！）
      var s = H.pick([2, 3]);
      var nx = H.ri(3, 4), ny = H.ri(2, 3), nz = H.ri(2, 3);
      var L = s * nx + 1, W = s * ny + 1, Hh = s * nz + 1;
      var exact = nx * ny * nz;
      var wrong = Math.floor((L * W * Hh) / (s * s * s));
      if (wrong === exact) wrong = exact + 3;
      return H.mkQ(2, 'Внутри коробка в форме прямоугольного параллелепипеда имеет длину ' + L + ' cm, ширина ' + W + ' cm, высотой ' + Hh + ' cm. Сколько максимум кубиков с ребром ' + s + ' cm поместится внутри? (Кубики нельзя разрезать)',
        exact + ' шт.', [wrong + ' шт.', (nx * ny) + ' шт.', (exact + nx) + ' шт.'],
        'Нужно округлять в меньшую сторону по каждому измерению: по длине поместится ' + nx + ' шт. (ост. 1 cm), по ширине — ' + ny + ' шт., по высоте — ' + nz + ' шт.; всего не более ' + nx + ' × ' + ny + ' × ' + nz + ' = ' + exact + ' шт. (нельзя просто делить общий объём!).',
        { mode: 'fill', trap: 'Укладка кубиков: округление по каждому измерению' });
    },
    function () { // T14 [陷阱] 正方體邊長倍增（體積變 8 倍或 27 倍）
      var k = H.pick([2, 3]);
      var mult = k * k * k;
      return H.mkQ(2, 'Если увеличить длину ребра куба в ' + k + ' раза, во сколько раз увеличится его объём?',
        mult + ' раз(а)', [k + ' раз(а)', (k * k) + ' раз(а)', (k * 6) + ' раз(а)'],
        'Новый объём = (' + k + 'a) × (' + k + 'a) × (' + k + 'a) = ' + mult + ' a³, то есть в ' + mult + ' раз(а)!',
        { mode: 'mc', trap: 'Ошибка: умножение объёма на k при увеличении ребра в k раз' });
    },
    function () { // T15 [陷阱] 從長方體切出最大正方體，求餘下體積
      var s = H.ri(4, 7), L = s + H.ri(3, 6), W = s + H.ri(1, 3);
      var total = L * W * s, cube = s * s * s, rem = total - cube;
      return H.mkQ(2, 'Из деревянного бруска длиной ' + L + ' cm, ширина ' + W + ' cm, высотой ' + s + ' cm вырезали наибольший возможный куб. Чему равен объём оставшейся части бруска в cm³?',
        rem + ' cm³', [cube + ' cm³', total + ' cm³', (rem - s) + ' cm³'],
        'Ребро наибольшего куба ограничено наименьшим измерением ' + s + ' cm, его объём = ' + s + '³ = ' + cube + ' cm³; осталось = ' + total + ' − ' + cube + ' = ' + rem + ' cm³。',
        { mode: 'fill', trap: 'Ребро наибольшего куба равно наименьшей стороне' });
    },
    function () { // T16 [陷阱] 單位不統一（米與厘米混用求長方體體積）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([20, 30, 40]), H_cm = H.pick([10, 15, 20]);
      var vol = Math.round(L_m * 100) * W_cm * H_cm;
      return H.mkQ(2, 'Деревянный столб в форме прямоугольного параллелепипеда имеет длину ' + L_m + ' м, ширина ' + W_cm + ' см и высотой ' + H_cm + ' см. Чему равен его объём в куб. см?',
        vol.toLocaleString('en-US') + ' cm³',
        [Math.round(L_m * W_cm * H_cm).toLocaleString('en-US') + ' cm³', (vol / 10).toLocaleString('en-US') + ' cm³', (vol * 10).toLocaleString('en-US') + ' cm³'],
        L_m + ' м = ' + Math.round(L_m * 100) + ' см; объём = ' + Math.round(L_m * 100) + ' × ' + W_cm + ' × ' + H_cm + ' = ' + vol.toLocaleString('en-US') + ' cm³。',
        { mode: 'mc', trap: 'Не приведены к одной единице три измерения параллелепипеда' });
    },
    function () { // T17 [陷阱] 長方體鐵塊熔鑄成另一長方體（體積守恆反推高）
      var L1 = 12, W1 = 8, H1 = 5; // 480
      var L2 = 10, W2 = 6; // 60 -> H2 = 8
      var scale = H.pick([1, 2]);
      var vol = (L1 * scale) * W1 * H1;
      var h2 = vol / ((L2 * scale) * W2);
      return H.mkQ(2, 'Кусок пластилина в форме прямоугольного параллелепипеда длиной ' + (L1 * scale) + ' cm, ширина ' + W1 + ' cm, высотой ' + H1 + ' cm перелепили в новый прямоугольный параллелепипед длиной ' + (L2 * scale) + ' cm, ширина ' + W2 + ' cm. Чему равна высота нового параллелепипеда в cm?',
        h2 + ' cm', [H1 + ' cm', (h2 + 2) + ' cm', (h2 * 2) + ' cm'],
        'Объём не изменился = ' + (L1 * scale) + ' × ' + W1 + ' × ' + H1 + ' = ' + vol + ' cm³; новая высота = ' + vol + ' ÷ (' + (L2 * scale) + ' × ' + W2 + ') = ' + h2 + ' cm。',
        { mode: 'fill', trap: 'Нахождение высоты по сохранению объёма' });
    },
    function () { // T18 [陷阱] 無蓋厚木箱容量（高只減 1 倍厚度！）
      var t = 1;
      var L = H.ri(12, 18), W = H.ri(10, 14), Hh = H.ri(8, 12);
      var inL = L - 2 * t, inW = W - 2 * t, inH = Hh - t;
      var cap = inL * inW * inH;
      return H.mkQ(2, 'Деревянный ящик без крышки из толстых досок имеет наружную длину ' + L + ' cm, ширина ' + W + ' cm, высотой ' + Hh + ' cm, толщина стенок и дна — ' + t + ' cm. Чему равна внутренняя вместимость этого ящика в cm³?',
        cap + ' cm³',
        [(inL * inW * (Hh - 2 * t)) + ' cm³', (L * W * Hh) + ' cm³', ((L - t) * (W - t) * (Hh - t)) + ' cm³'],
        'Внутренняя длина = ' + L + ' − 2 = ' + inL + ' cm, внутренняя ширина = ' + W + ' − 2 = ' + inW + ' cm; так как крышки нет, из высоты вычитаем только 1 толщину дна: ' + Hh + ' − 1 = ' + inH + ' cm; вместимость = ' + inL + ' × ' + inW + ' × ' + inH + ' = ' + cap + ' cm³。',
        { mode: 'fill', trap: 'Ящик без крышки: из высоты вычитается 1 толщина' });
    },
    function () { // T19 [高階] 組合 L 形立體體積（分割法 / 填補法，列式應用題）
      var bigL = H.ri(10, 14), bigW = H.ri(6, 8), bigH = H.ri(7, 10);
      var cutL = H.ri(4, 6), cutH = H.ri(3, 5);
      var ans = bigL * bigW * bigH - cutL * bigW * cutH;
      return H.mkQ(3, '(Задача с записью решения) Сплошную каменную скульптуру в форме буквы L можно представить как большой прямоугольный параллелепипед длиной ' + bigL + ' cm, ширина ' + bigW + ' cm, высотой ' + bigH + ' cm, из верхней части которого с одной стороны вырезали малый параллелепипед длиной ' + cutL + ' cm, ширина ' + bigW + ' cm, высотой ' + cutH + ' cm. Найдите объём скульптуры:',
        ans + ' см³', [(bigL * bigW * bigH) + ' см³', (bigL * bigW * bigH + cutL * bigW * cutH) + ' см³', (ans - cutL * cutH) + ' см³'],
        'Способ дополнения: большой параллелепипед - вырезанный малый = ' + bigL + ' × ' + bigW + ' × ' + bigH + ' − ' + cutL + ' × ' + bigW + ' × ' + cutH + ' = ' + (bigL * bigW * bigH) + ' − ' + (cutL * bigW * cutH) + ' = ' + ans + ' см³.',
        { mode: 'word', trap: 'Нахождение объёма составного тела методом дополнения и вычитания' });
    },
    function () { // T20 [高階] 長方體切割增減高反推原體積
      var s = H.ri(5, 8), dh = H.ri(3, 5), dVol = s * s * dh;
      var origH = s + dh, origVol = s * s * origH;
      return H.mkQ(3, '(Задача с записью решения) У прямоугольного параллелепипеда с квадратным основанием высоту укоротили на ' + dh + ' cm, и получился куб с ребром ' + s + ' cm. Чему был равен объём исходного параллелепипеда в куб. см?',
        origVol + ' см³', [(s * s * s) + ' см³', dVol + ' см³', (origVol + s * s) + ' см³'],
        'Стороны основания исходного параллелепипеда равны ' + s + ' cm, исходная высота = ' + s + ' + ' + dh + ' = ' + origH + ' cm; исходный объём = ' + s + ' × ' + s + ' × ' + origH + ' = ' + origVol + ' см³.',
        { mode: 'word', trap: 'Сначала восстановить исходную высоту, затем найти объём' });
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
      return H.mkQ(1, 'Посмотрите на развёртку куба на рисунке. Если сложить из неё куб, какая грань будет противоположна грани « ' + letters[2] + ' »?',
        letters[4], [letters[0], letters[1], letters[3]],
        'Грани в одном ряду через одну клетку являются противоположными: « ' + letters[2] + ' » и « ' + letters[4] + ' » отделена гранью « ' + letters[3] + ' », поэтому они противоположны.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T02 1-4-1 上下蓋找對面（SVG）
      var nums = H.shuffle(['1', '2', '3', '4', '5', '6']);
      var cells = [
        { r: 0, c: 0, t: nums[0] },
        { r: 1, c: 0, t: nums[1] }, { r: 1, c: 1, t: nums[2] }, { r: 1, c: 2, t: nums[3] }, { r: 1, c: 3, t: nums[4] },
        { r: 2, c: 2, t: nums[5] }
      ];
      return H.mkQ(1, 'Посмотрите на развёртку куба на рисунке. После складывания куба какая грань окажется напротив грани « ' + nums[0] + ' »?',
        nums[5], [nums[1], nums[2], nums[4]],
        'В развёртке типа 1-4-1 две грани в верхнем и нижнем рядах (' + nums[0] + ' и ' + nums[5] + ') после складывания всегда будут противоположными (верхней и нижней).',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T03 正方體基本性質（面、棱、頂點）
      return H.mkQ(1, 'Сколько граней, рёбер и вершин у куба?',
        '6 граней, 12 рёбер, 8 вершин',
        ['6 граней, 8 рёбер, 12 вершин', '8 граней, 12 рёбер, 6 вершин', '6 граней, 12 рёбер, 6 вершин'],
        'Как у куба, так и у прямоугольного параллелепипеда 6 граней, 12 рёбер и 8 вершин.', { mode: 'mc' });
    },
    function () { // T04 長方體的面的形狀
      return H.mkQ(1, 'Какое из следующих утверждений о 6 гранях прямоугольного параллелепипеда является «верным»?',
        'Максимум 2 противоположные грани могут быть квадратами, а остальные 4 грани — прямоугольниками',
        ['Все 6 граней обязательно являются разными прямоугольниками', 'Квадратом может быть максимум 1 грань', 'Может быть ровно 4 грани квадратных и 2 прямоугольных'],
        'У прямоугольного параллелепипеда все 6 граней могут быть прямоугольниками или 2 противоположные грани — квадратами, а 4 боковые — равными прямоугольниками; если 4 грани квадратные, это уже куб (все 6 граней — квадраты).', { mode: 'mc' });
    },
    function () { // T05 正方體棱長總和
      var s = H.ri(4, 15);
      return H.mkQ(1, 'Из проволоки сгибают каркас куба с ребром ' + s + ' см. Какова минимальная длина проволоки (в см)?',
        (s * 12) + ' см', [(s * 6) + ' см', (s * 8) + ' см', (s * 4) + ' см'],
        'У куба 12 равных рёбер, общая длина = ' + s + ' × 12 = ' + (s * 12) + ' см.', { mode: 'fill' });
    },
    function () { // T06 長方體棱長總和
      var L = H.ri(7, 14), W = H.ri(4, 6), Hh = H.ri(3, 5);
      var tot = 4 * (L + W + Hh);
      return H.mkQ(1, 'Из трубочек и пластилина собирают каркас прямоугольного параллелепипеда длиной ' + L + ' cm, ширина ' + W + ' cm, высотой ' + Hh + ' cm. Чему равна сумма длин всех его рёбер в cm?',
        tot + ' cm', [((L + W + Hh) * 2) + ' cm', (L + W + Hh) + ' cm', (L * W * Hh) + ' cm'],
        'У прямоугольного параллелепипеда по 4 ребра длины, ширины и высоты: общая длина = (' + L + ' + ' + W + ' + ' + Hh + ') × 4 = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T07 2-3-1 型展開圖找對面（SVG）
      var ch = H.shuffle(['А', 'Б', 'В', 'Г', 'Д', 'Е']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] }, { r: 1, c: 3, t: ch[4] },
        { r: 2, c: 2, t: ch[5] }
      ];
      return H.mkQ(1, 'Посмотрите на развёртку куба типа 2-3-1 на рисунке. После складывания куба какая грань будет напротив грани « ' + ch[2] + ' »?',
        ch[4], [ch[0], ch[1], ch[3]],
        'В среднем горизонтальном ряду « ' + ch[2] + ', ' + ch[3] + ', ' + ch[4] + ' » через одну клетку « ' + ch[2] + ' » и « ' + ch[4] + ' » — противоположные грани.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T08 2-2-2 階梯形展開圖找對面（SVG）
      var ch = H.shuffle(['Восток', 'Юг', 'Запад', 'Север', 'Верх', 'Низ']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] },
        { r: 2, c: 2, t: ch[4] }, { r: 2, c: 3, t: ch[5] }
      ];
      return H.mkQ(1, 'На рисунке ступенчатая развёртка куба типа 2-2-2. После складывания куба какая грань окажется напротив грани « ' + ch[0] + ' »?',
        ch[3], [ch[1], ch[2], ch[5]],
        'По правилу концов буквы Z для ступенчатой развёртки: « ' + ch[0] + ' » напротив « ' + ch[3] + '", "' + ch[1] + ' » напротив « ' + ch[4] + '", "' + ch[2] + ' » напротив « ' + ch[5] + '"。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T09 正方體展開圖共有多少種（冷知識基礎）
      return H.mkQ(1, 'Сколько всего различных развёрток (без учёта поворотов и отражений) имеет куб?',
        '11 видов', ['6 способами', '8 видов', '12 видов'],
        'Всего у куба 11 видов развёрток: типа 1-4-1 (6 видов), типа 2-3-1 (3 вида), типа 2-2-2 (1 вид) и типа 3-3 (1 вид).', { mode: 'mc' });
    },
    function () { // T10 已知正方體棱長總和反推邊長
      var s = H.ri(4, 12), tot = s * 12;
      return H.mkQ(1, 'Верёвкой длиной ' + tot + ' cm проволоки точно хватило, чтобы согнуть каркас куба. Чему равна длина ребра этого куба в cm?',
        s + ' cm', [(tot / 6) + ' cm', (tot / 4) + ' cm', (tot / 8) + ' cm'],
        'У куба 12 рёбер, длина ребра = ' + tot + ' ÷ 12 = ' + s + ' cm。', { mode: 'fill' });
    },
    function () { // T11 正方體與長方體的包含關係
      return H.mkQ(1, 'Какое из следующих утверждений о связи куба и прямоугольного параллелепипеда является «верным»?',
        'Куб — это частный случай прямоугольного параллелепипеда', ['Прямоугольный параллелепипед — это частный случай куба', 'У куба больше рёбер, чем у прямоугольного параллелепипеда', 'У куба меньше вершин, чем у прямоугольного параллелепипеда'],
        'Куб удовлетворяет всем свойствам прямоугольного параллелепипеда (6 прямоугольных граней, противоположные грани равны) и имеет равные длину, ширину и высоту, поэтому куб — это частный случай прямоугольного параллелепипеда.', { mode: 'mc' });
    },
    function () { // T12 長方體組裝所需長短竹籤
      var L = H.ri(8, 12), W = H.ri(5, 7), Hh = H.ri(3, 4);
      return H.mkQ(1, 'Чтобы собрать из палочек каркас прямоугольного параллелепипеда длиной ' + L + ' cm, ширина ' + W + ' cm, высотой ' + Hh + ' cm, сколько палочек каждого из трёх размеров потребуется?',
        'По 4 штуки каждого размера, всего 12 палочек', ['По 2 штуки каждого размера, всего 6 палочек', 'По 3 штуки каждого размера, всего 9 палочек', 'По 6 штук каждого размера, всего 18 палочек'],
        'У прямоугольного параллелепипеда 3 группы параллельных рёбер (длина, ширина, высота), по 4 ребра в каждой группе — всего 12 рёбер.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 判別「田字格 / 一線超 4 格」無效假展開圖（SVG）
      var cells = [
        { r: 0, c: 0, t: '1' }, { r: 0, c: 1, t: '2' },
        { r: 1, c: 0, t: '3' }, { r: 1, c: 1, t: '4' }, { r: 1, c: 2, t: '5' }, { r: 1, c: 3, t: '6' }
      ];
      return H.mkQ(2, 'Фигура на рисунке состоит из 6 равных квадратов. Можно ли сложить из неё целый куб? Почему?',
        'Нет, потому что на рисунке есть квадрат 2×2 из четырёх клеток, грани будут накладываться друг на друга',
        ['Да, потому что всего как раз 6 квадратов', 'Нет, не хватает одной грани', 'Да, при складывании 1 и 6 будут напротив друг друга'],
        'Если в развёртке есть квадрат 2×2, П-образная фигура или ряд из 5 клеток, при складывании грани обязательно наложатся друг на друга — куб сложить не получится!',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells), trap: 'Распознавание ложной развёртки с блоком 2×2' });
    },
    function () { // T14 [陷阱] 骰子對面之和等於 7（附展開圖 SVG）
      var cells = [
        { r: 0, c: 1, t: '2' },
        { r: 1, c: 0, t: '1' }, { r: 1, c: 1, t: '3' }, { r: 1, c: 2, t: '?' }, { r: 1, c: 3, t: '4' },
        { r: 2, c: 1, t: '5' }
      ];
      return H.mkQ(2, 'Сумма очков на противоположных гранях стандартного кубика всегда равна 7. Посмотри на развёртку на рисунке: какое число должно быть на грани со знаком «?»?',
        '6', ['1', '4', '2'],
        'Грани «?» и «1» находятся в одном ряду через одну клетку, значит, они противоположны. Следовательно, «?» = 7 − 1 = 6.',
        { mode: 'fill', svg: H.SVG5.cubeNet(cells), trap: 'Определение числа по сумме противоположных граней, равной 7' });
    },
    function () { // T15 [陷阱] 無蓋正方體紙盒（只有 5 個面，附展開圖找底面）
      var ch = H.shuffle(['A', 'B', 'C', 'D', 'E']);
      var cells = [
        { r: 0, c: 1, t: ch[0] },
        { r: 1, c: 0, t: ch[1] }, { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] },
        { r: 2, c: 1, t: ch[4] }
      ];
      return H.mkQ(2, 'На рисунке показана развёртка кубической коробки «без крышки» (крест из 5 клеток). Какая грань станет «дном» (у неё нет противоположной грани) после складывания?',
        ch[2], [ch[0], ch[1], ch[4]],
        ch[0] + ' напротив ' + ch[4] + '，' + ch[1] + ' напротив ' + ch[3] + ', а находящаяся в самом центре грань « ' + ch[2] + ' » не имеет противоположной — это дно коробки без крышки!',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells), trap: 'Поиск единственного дна у открытого куба' });
    },
    function () { // T16 [陷阱] 已知長方體棱長總和、長、闊，反推高（忘先除 4！）
      var L = H.ri(9, 14), W = H.ri(5, 8), Hh = H.ri(4, 7);
      var tot = 4 * (L + W + Hh);
      return H.mkQ(2, 'Из наклеек длиной ' + tot + ' cm проволоки как раз хватило на каркас прямоугольного параллелепипеда. Известно, что длина ' + L + ' cm, ширина ' + W + ' cm. Чему равна её высота в cm?',
        Hh + ' cm', [(tot - L - W) + ' cm', (Hh * 4) + ' cm', (Hh + 2) + ' cm'],
        'Одна группа (длина + ширина + высота) = ' + tot + ' ÷ 4 = ' + (L + W + Hh) + ' cm; высота = ' + (L + W + Hh) + ' − ' + L + ' − ' + W + ' = ' + Hh + ' cm (частая ошибка: забывают сначала разделить на 4!).',
        { mode: 'fill', trap: 'Ошибка при поиске высоты по сумме рёбер параллелепипеда: забывают разделить на 4' });
    },
    function () { // T17 [陷阱] 長方體絲帶十字包裝打結長度
      var L = H.ri(14, 20), W = H.ri(10, 14), Hh = H.ri(6, 10), bow = H.pick([20, 25, 30]);
      var tot = 2 * L + 2 * W + 4 * Hh + bow;
      return H.mkQ(2, 'Подарочную коробку длиной ' + L + ' cm, ширина ' + W + ' cm, высотой ' + Hh + ' cm перевязали лентой крест-накрест (крест сверху и снизу), а на бантик потратили ещё ' + bow + ' cm. Сколько всего cm ленты потребовалось?',
        tot + ' cm', [(2 * (L + W + Hh) + bow) + ' cm', (4 * (L + W + Hh) + bow) + ' cm', (2 * L + 2 * W + 4 * Hh) + ' cm'],
        'При перевязывании крест-накрест лента проходит по 2 длинам, 2 ширинам и 4 высотам! Общая длина = 2× ' + L + ' + 2×' + W + ' + 4×' + Hh + ' + ' + bow + ' = ' + tot + ' cm。',
        { mode: 'fill', trap: 'Перевязывание коробки крест-накрест: высота учитывается 4 раза' });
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
      return H.mkQ(2, 'Посмотри на развёртку куба на рисунке. Какая грань после складывания куба окажется напротив грани « ' + ch[0] + ' »?',
        ch[3], [ch[1], ch[2], ch[5]],
        'Сначала найдём противоположные грани в вертикальном ряду: ' + ch[2] + ' напротив ' + ch[4] + '; верхнее и нижнее крылья: ' + ch[1] + ' напротив ' + ch[5] + '; оставшаяся грань ' + ch[0] + ' обязательно напротив ' + ch[3] + '。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells2), trap: 'Поиск противоположных граней Z-образным переходом' });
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
      return H.mkQ(3, '(Текстовая задача) Проволочный каркас прямоугольного параллелепипеда длиной ' + pack[0] + ' cm, ширина ' + pack[1] + ' cm, высотой ' + pack[2] + ' cm разобрали и из всей проволоки заново согнули каркас куба. Чему равен объём этого куба в кубических сантиметрах?',
        vol + ' см³', [(pack[0] * pack[1] * pack[2]) + ' см³', (tot) + ' см³', (s * s * 6) + ' см³'],
        'Общая длина проволоки = (' + pack[0] + ' + ' + pack[1] + ' + ' + pack[2] + ') × 4 = ' + tot + ' cm; ребро куба = ' + tot + ' ÷ 12 = ' + s + ' cm; объём куба = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' см³.',
        { mode: 'word', trap: 'Сохранение длины рёбер (не объёма) при нахождении нового объёма' });
    },
    function () { // T20 [高階] 6 張卡紙選配砌長方體（表面配對推理）
      var L = H.ri(8, 12), W = H.ri(5, 7), Hh = H.ri(3, 4);
      var surf = 2 * (L * W + W * Hh + L * Hh);
      return H.mkQ(3, '(Текстовая задача) На уроке труда нужно сделать картонную коробку с крышкой длиной ' + L + ' cm, ширина ' + W + ' cm, высотой ' + Hh + ' cm (без учёта припусков на склейку). Сколько минимум квадратных сантиметров картона понадобится, чтобы вырезать развёртку?',
        surf + ' см²', [(L * W + W * Hh + L * Hh) + ' см²', (L * W * Hh) + ' см²', (surf - L * W) + ' см²'],
        '6 граней равны попарно: площадь = (' + L + ' × ' + W + ' + ' + W + ' × ' + Hh + ' + ' + L + ' × ' + Hh + ') × 2 = (' + (L * W) + ' + ' + (W * Hh) + ' + ' + (L * Hh) + ') × 2 = ' + surf + ' см².',
        { mode: 'word', trap: 'Забывают умножить на 2 при нахождении площади развёртки параллелепипеда' });
    }
  ];

  // =========================================================================
  // 16. MATH-P5-16-PRISMPYR：角柱與角錐的頂點、棱和面（20 種題型）
  // =========================================================================
  var PRISM_NAMES = { 3: 'треугольная', 4: 'четырёхугольная', 5: 'пятиугольная', 6: 'шестиугольная', 7: 'семиугольная', 8: 'восьмиугольная', 9: 'девятиугольная', 10: 'десятиугольная' };

  B.P5['MATH-P5-16-PRISMPYR'] = [
    function () { // T01 n 角柱的頂點數（2n）
      var n = H.ri(3, 8);
      return H.mkQ(1, 'У фигуры « ' + PRISM_NAMES[n] + ' призма» сколько всего вершин?',
        (2 * n) + ' шт.', [(n + 1) + ' шт.', (3 * n) + ' шт.', (n + 2) + ' шт.'],
        'У n-угольной призмы на верхнем и нижнем основаниях по n вершин, всего 2n = 2 × ' + n + ' = ' + (2 * n) + ' вершин.', { mode: 'fill' });
    },
    function () { // T02 n 角柱的棱數（3n）
      var n = H.ri(3, 8);
      return H.mkQ(1, 'У фигуры « ' + PRISM_NAMES[n] + ' призма» сколько всего рёбер?',
        (3 * n) + ' шт.', [(2 * n) + ' шт.', (n + 2) + ' шт.', (3 * n + 1) + ' шт.'],
        'У n-угольной призмы n рёбер верхнего основания, n нижнего и n боковых рёбер, всего 3n = 3 × ' + n + ' = ' + (3 * n) + ' рёбер.', { mode: 'fill' });
    },
    function () { // T03 n 角柱的面數（n + 2）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'У фигуры « ' + PRISM_NAMES[n] + ' призма» сколько всего граней?',
        (n + 2) + ' шт.', [(n + 1) + ' шт.', (2 * n) + ' шт.', n + ' шт.'],
        'У n-угольной призмы 2 основания + n боковых граней = ' + n + ' + 2 = ' + (n + 2) + ' граней.', { mode: 'fill' });
    },
    function () { // T04 n 角錐的頂點數（n + 1）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'У фигуры « ' + PRISM_NAMES[n] + ' пирамида» сколько всего вершин?',
        (n + 1) + ' шт.', [(2 * n) + ' шт.', n + ' шт.', (n + 2) + ' шт.'],
        'У n-угольной пирамиды n вершин основания + 1 главная вершина = ' + n + ' + 1 = ' + (n + 1) + ' вершин.', { mode: 'fill' });
    },
    function () { // T05 n 角錐的棱數（2n）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'У фигуры « ' + PRISM_NAMES[n] + ' пирамида» сколько всего рёбер?',
        (2 * n) + ' шт.', [(3 * n) + ' шт.', (n + 1) + ' шт.', (2 * n + 1) + ' шт.'],
        'У n-угольной пирамиды n рёбер основания + n боковых рёбер = 2 × ' + n + ' = ' + (2 * n) + ' рёбер.', { mode: 'fill' });
    },
    function () { // T06 n 角錐的面數（n + 1）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'У фигуры « ' + PRISM_NAMES[n] + ' пирамида» сколько всего граней?',
        (n + 1) + ' шт.', [(n + 2) + ' шт.', (2 * n) + ' шт.', n + ' шт.'],
        'У n-угольной пирамиды 1 основание + n треугольных боковых граней = ' + n + ' + 1 = ' + (n + 1) + ' граней.', { mode: 'fill' });
    },
    function () { // T07 角柱側面的形狀
      return H.mkQ(1, 'Какую форму имеют «боковые грани» любой прямой призмы?',
        'Прямоугольник (или квадрат)', ['Треугольник', 'Трапеция', 'Круг'],
        'Все боковые грани прямой призмы — прямоугольники (в частном случае — квадраты), а все боковые грани пирамиды — треугольники.', { mode: 'mc' });
    },
    function () { // T08 角錐側面的形狀
      return H.mkQ(1, 'Какую форму имеют «боковые грани» любой пирамиды?',
        'Треугольник', ['Прямоугольник', 'Параллелограмм', 'Пятиугольник'],
        'Все боковые грани пирамиды сходятся в одной вершине, поэтому каждая боковая грань обязательно является треугольником.', { mode: 'mc' });
    },
    function () { // T09 由面數反推幾角柱
      var n = H.ri(4, 9);
      return H.mkQ(1, 'У призмы всего ' + (n + 2) + ' граней. Какая это призма?',
        PRISM_NAMES[n] + ' призма', [PRISM_NAMES[Math.min(10, n + 1)] + ' призма', PRISM_NAMES[n - 1] + ' призма', PRISM_NAMES[n] + ' пирамида'],
        'Число граней призмы = n + 2, поэтому число сторон основания n = ' + (n + 2) + ' − 2 = ' + n + ', это ' + PRISM_NAMES[n] + ' призма.', { mode: 'mc' });
    },
    function () { // T10 由棱數反推幾角錐
      var n = H.ri(3, 8);
      return H.mkQ(1, 'У пирамиды всего ' + (2 * n) + ' рёбер. Какая это пирамида?',
        PRISM_NAMES[n] + ' пирамида', [PRISM_NAMES[Math.min(10, n + 1)] + ' пирамида', PRISM_NAMES[Math.max(3, n - 1)] + ' пирамида', PRISM_NAMES[n] + ' призма'],
        'Число рёбер пирамиды = 2n, поэтому число сторон основания n = ' + (2 * n) + ' ÷ 2 = ' + n + ', это ' + PRISM_NAMES[n] + ' пирамида.', { mode: 'mc' });
    },
    function () { // T11 由總棱數反推幾角柱
      var n = H.ri(3, 8);
      return H.mkQ(1, 'У призмы всего ' + (3 * n) + ' рёбер. Какой многоугольник лежит в основании этой призмы?',
        n + ' -угольник', [(n + 2) + ' -угольник', (n - 1) + ' -угольник', (2 * n) + ' -угольник'],
        'Число рёбер призмы = 3n, число сторон основания = ' + (3 * n) + ' ÷ 3 = ' + n + ', то есть ' + n + ' -угольник.', { mode: 'mc' });
    },
    function () { // T12 由頂點數反推幾角柱
      var n = H.ri(3, 8);
      return H.mkQ(1, 'У призмы всего ' + (2 * n) + ' вершин. Сколько всего у неё граней?',
        (n + 2) + ' шт.', [(n + 1) + ' шт.', (2 * n) + ' шт.', (3 * n) + ' шт.'],
        'Вершины = 2n → n = ' + n + '; число граней = n + 2 = ' + (n + 2) + ' шт.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 唯一「所有面都是三角形」的立體（三角錐）
      return H.mkQ(2, 'У какой из следующих объёмных фигур «все грани (включая основание)» являются треугольниками?',
        'треугольная пирамида', ['треугольная призма', 'четырёхугольная пирамида', 'четырёхугольная призма'],
        'У треугольной пирамиды и основание, и 3 боковые грани — треугольники (всего 4 треугольные грани); у четырёхугольной пирамиды основание — четырёхугольник, а у треугольной призмы боковые грани — прямоугольники.',
        { mode: 'mc', trap: 'Путаница между формой граней треугольной призмы и треугольной пирамиды' });
    },
    function () { // T14 [陷阱] 歐拉公式／性質排除（角柱總棱數必是 3 的倍數）
      var bad = H.pick([13, 14, 16, 17, 19, 20]);
      return H.mkQ(2, 'Какое из следующих чисел «не может» быть общим числом рёбер ни у какой призмы?',
        bad + ' шт.', ['12 осей', '15 рёбер', '18 рёбер'],
        'Общее число рёбер любой n-угольной призмы равно 3n и обязательно кратно 3, а число ' + bad + ' не делится на 3 нацело!',
        { mode: 'mc', trap: 'Число рёбер призмы всегда кратно 3' });
    },
    function () { // T15 [陷阱] 角錐的頂點數 ＝ 面數（獨特規律！）
      var v = H.ri(5, 10);
      return H.mkQ(2, 'У объёмной фигуры ' + v + ' граней и ' + v + ' вершин (число граней равно числу вершин). Какая это фигура?',
        PRISM_NAMES[v - 1] + ' пирамида', [PRISM_NAMES[v] + ' пирамида', PRISM_NAMES[v - 2] + ' призма', PRISM_NAMES[v - 1] + ' призма'],
        'Только у пирамиды число граней (n + 1) равно числу вершин (n + 1)! n = ' + v + ' − 1 = ' + (v - 1) + ', значит, это ' + PRISM_NAMES[v - 1] + ' пирамида.',
        { mode: 'mc', trap: 'У пирамиды число граней равно числу вершин (минус 1 даёт стороны основания)' });
    },
    function () { // T16 [陷阱] 用膠泥球（頂點）與竹籤（棱）做模型
      var n = H.ri(4, 7), isPrism = H.ri(0, 1) === 1;
      var balls = isPrism ? 2 * n : n + 1;
      var sticks = isPrism ? 3 * n : 2 * n;
      var name = PRISM_NAMES[n] + (isPrism ? 'призма' : 'пирамида');
      return H.mkQ(2, 'На уроке труда для изготовления каркаса фигуры « ' + name + ' » используют шарики из пластилина вместо вершин и палочки вместо рёбер. Сколько всего шариков и палочек понадобится?',
        (balls + sticks) + ' шт.:', [sticks + ' шт.:', balls + ' шт.:', (balls + sticks + n) + ' шт.:'],
        name + ' Понадобится шариков (вершин): ' + balls + ' шт. + палочек (рёбер): ' + sticks + ' шт. = ' + (balls + sticks) + ' шт.',
        { mode: 'fill', trap: 'Нахождение общего количества шариков и палочек' });
    },
    function () { // T17 [陷阱] 角柱棱數比頂點數多多少（3n － 2n ＝ n）
      var n = H.ri(4, 9);
      return H.mkQ(2, 'У призмы число рёбер больше числа её вершин на ' + n + '. Сколько всего граней у этой призмы?',
        (n + 2) + ' шт.', [(n + 1) + ' шт.', (2 * n) + ' шт.', n + ' шт.'],
        'Рёбра призмы − вершины = 3n − 2n = n, поэтому n = ' + n + '(' + PRISM_NAMES[n] + ' призма), число граней = ' + n + ' + 2 = ' + (n + 2) + ' шт.!',
        { mode: 'fill', trap: 'Определение сторон основания по разности рёбер и вершин для поиска числа граней' });
    },
    function () { // T18 [陷阱] 同底面的角柱與角錐棱數差
      var n = H.ri(4, 8);
      return H.mkQ(2, 'У фигуры « ' + PRISM_NAMES[n] + ' призма и ' + PRISM_NAMES[n] + ' пирамида — на сколько отличается их «общее число рёбер»?',
        n + ' шт.', [(n + 1) + ' шт.', (2 * n) + ' шт.', (n - 1) + ' шт.'],
        PRISM_NAMES[n] + ' призма имеет ' + (3 * n) + ' рёбер, ' + PRISM_NAMES[n] + ' пирамида имеет ' + (2 * n) + ' рёбер, разница равна ' + (3 * n) + ' − ' + (2 * n) + ' = ' + n + ' лап.',
        { mode: 'fill', trap: 'Путаница в формулах числа рёбер призмы и пирамиды' });
    },
    function () { // T19 [高階] 已知頂點＋棱＋面總和反推立體（列式應用題）
      var n = H.ri(4, 7);
      // n 角柱：2n + 3n + (n+2) = 6n + 2
      var tot = 6 * n + 2;
      return H.mkQ(3, '(Текстовая задача) Сумма числа вершин, рёбер и граней некоторой призмы равна ' + tot + '. Какая это призма? Сколько у неё всего рёбер?',
        PRISM_NAMES[n] + ' призма, ' + (3 * n) + ' рёбер',
        [PRISM_NAMES[n + 1] + ' призма, ' + (3 * (n + 1)) + ' рёбер', PRISM_NAMES[n - 1] + ' призма, ' + (3 * (n - 1)) + ' рёбер', PRISM_NAMES[n] + ' пирамида, ' + (2 * n) + ' рёбер'],
        'У призмы: вершины + рёбра + грани = 2n + 3n + (n + 2) = 6n + 2 = ' + tot + ' → 6n = ' + (tot - 2) + ' → n = ' + n + '(' + PRISM_NAMES[n] + ' призма), число рёбер = 3 × ' + n + ' = ' + (3 * n) + ' лап.',
        { mode: 'word', trap: 'Определение вида призмы с помощью формулы 6n + 2' });
    },
    function () { // T20 [高階] 把角柱與角錐底面完全貼合（歐拉複合體算面數與棱數）
      var n = H.ri(4, 7);
      // 貼合後：面數 = (n+2-1) + (n+1-1) = 2n+1，棱數 = 3n + 2n - n = 4n，頂點 = 2n + 1
      var faces = 2 * n + 1, edges = 4 * n;
      return H.mkQ(3, '(Текстовая задача) Основание фигуры ' + PRISM_NAMES[n] + ' пирамида полностью совместили с верхним основанием имеющей такое же основание фигуры ' + PRISM_NAMES[n] + ' призма, составив башенку. Сколько граней на внешней поверхности этой башенки? Сколько всего рёбер?',
        faces + ' граней, ' + edges + ' рёбер',
        [(2 * n + 3) + ' граней, ' + (5 * n) + ' рёбер', (2 * n + 1) + ' граней, ' + (5 * n) + ' рёбер', (2 * n + 2) + ' граней, ' + edges + ' рёбер'],
        'После совмещения 2 общие грани скрылись: число граней = (' + (n + 2) + ' + ' + (n + 1) + ') − 2 = ' + faces + ' шт.; совпавшие ' + n + ' рёбер основания считаются один раз: число рёбер = ' + (3 * n) + ' + ' + (2 * n) + ' − ' + n + ' = ' + edges + ' лап.',
        { mode: 'word', trap: 'При совмещении фигур нужно вычесть скрытые грани и совпавшие рёбра' });
    }
  ];

  // =========================================================================
  // 17. MATH-P5-17-BEARING：方向與位置（三）：八方向角度轉向（20 種題型）
  // =========================================================================
  var DIRS8 = ['север', 'северо-восток', 'восток', 'юго-восток', 'юг', 'юго-запад', 'запад', 'северо-запад'];
  function turnDir(idx, steps) {
    return ((idx + steps) % 8 + 8) % 8;
  }

  B.P5['MATH-P5-17-BEARING'] = [
    function () { // T01 順時針轉 90°（2 格，附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 2);
      return H.mkQ(1, name + ' Сначала направление было на « ' + DIRS8[start] + ' ». После поворота по часовой стрелке на 90° какое направление теперь?',
        DIRS8[end], [DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 1)], DIRS8[turnDir(start, 4)]],
        'Между соседними из 8 направлений — 45°. Поворот по часовой стрелке на 90° — это 2 деления: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T02 逆時針轉 90°（附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -2);
      return H.mkQ(1, name + ' Сначала направление было на « ' + DIRS8[start] + ' ». После поворота против часовой стрелки на 90° какое направление теперь?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -1)], DIRS8[turnDir(start, 4)]],
        'Поворот против часовой стрелки на 90° — это 2 деления назад: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T03 順時針轉 45°（1 格）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 1);
      return H.mkQ(1, name + ' Сначала направление было на « ' + DIRS8[start] + ' ». После поворота по часовой стрелке на 45° какое направление теперь?',
        DIRS8[end], [DIRS8[turnDir(start, -1)], DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 3)]],
        'Каждый поворот на 45° равен 1 делению. От направления ' + DIRS8[start] + ' по часовой стрелке на 1 деление — это ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T04 逆時針轉 45°
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -1);
      return H.mkQ(1, name + ' Сначала направление было на « ' + DIRS8[start] + ' ». После поворота против часовой стрелки на 45° какое направление теперь?',
        DIRS8[end], [DIRS8[turnDir(start, 1)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        'Поворот против часовой стрелки на 45° — это 1 деление назад: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T05 順時針轉 135°（3 格，附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 3);
      return H.mkQ(1, name + ' Сначала направление было на « ' + DIRS8[start] + ' ». После поворота по часовой стрелке на 135° какое направление теперь?',
        DIRS8[end], [DIRS8[turnDir(start, -3)], DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 4)]],
        '135° ÷ 45° = 3 деления. От направления ' + DIRS8[start] + ' отсчитаем 3 деления по часовой стрелке и получим ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T06 逆時針轉 135°
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -3);
      return H.mkQ(1, name + ' Сначала направление было на « ' + DIRS8[start] + ' ». После поворота против часовой стрелки на 135° какое направление теперь?',
        DIRS8[end], [DIRS8[turnDir(start, 3)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        '135° равны 3 делениям. От направления ' + DIRS8[start] + ' отсчитаем 3 деления против часовой стрелки и получим ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T07 向後轉 180°（相反方向）
      var start = H.ri(0, 7), end = turnDir(start, 4);
      return H.mkQ(1, 'Стрелка компаса сначала указывала на « ' + DIRS8[start] + ' », в каком направлении будет указывать после поворота на 180° (пол-оборота)?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 3)]],
        'Поворот на 180° — это поворот на 4 деления, то есть ровно в противоположном направлении: ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T08 相反方向速答（四偶方向）
      var start = H.pick([1, 3, 5, 7]), end = turnDir(start, 4);
      return H.mkQ(1, 'Какое направление прямо противоположно направлению « ' + DIRS8[start] + ' » — какое направление ему прямо противоположно?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 1)]],
        'Восток противоположен западу, а юг — северу, поэтому направлению ' + DIRS8[start] + ' противоположно направление ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T09 轉多少個直角（1/4 圈、1/2 圈、3/4 圈）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 6); // 3 個直角 = 270° 順 = 90° 逆
      return H.mkQ(1, name + ' Смотрит на « ' + DIRS8[start] + ' », повернулся по часовой стрелке на 3 прямых угла (270°). В какую сторону он теперь смотрит?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, 5)]],
        'Поворот по часовой стрелке на 270° (6 делений) равен повороту против часовой стрелки на 90° (2 деления), в итоге смотрит на ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T10 兩方向之間順時針夾角
      var start = H.ri(0, 7), steps = H.pick([1, 2, 3, 5]);
      var end = turnDir(start, steps), deg = steps * 45;
      return H.mkQ(1, 'Начиная с « ' + DIRS8[start] + ' » по часовой стрелке до « ' + DIRS8[end] + ' » — на сколько градусов всего выполнен поворот?',
        deg + '°', [(360 - deg) + '°', (deg + 45) + '°', (Math.max(45, deg - 45)) + '°'],
        'Начиная со дня ' + DIRS8[start] + ' Отсчитывая по часовой стрелке до ' + DIRS8[end] + ' всего пройдено ' + steps + ' кл.: ' + steps + ' × 45° = ' + deg + '°。', { mode: 'mc' });
    },
    function () { // T11 向右轉 / 向左轉（生活指令對應 90°）
      var name = H.pick(H.NAMES), start = H.ri(0, 7), right = H.ri(0, 1) === 1;
      var end = turnDir(start, right ? 2 : -2);
      return H.mkQ(1, name + ' Смотрит на « ' + DIRS8[start] + ' », услышав команду «поворот на ' + (right ? 'право' : 'лево') + ' » (поворот на 90°), в какую сторону он теперь смотрит?',
        DIRS8[end], [DIRS8[turnDir(start, right ? -2 : 2)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, right ? 1 : -1)]],
        'Поворот направо = поворот по часовой стрелке на 90°; поворот налево = поворот против часовой стрелки на 90°, поэтому смотрит на ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T12 225° 順時針轉向
      var start = H.ri(0, 7), end = turnDir(start, 5);
      return H.mkQ(1, 'Робот сначала смотрел на « ' + DIRS8[start] + ' », а после поворота по часовой стрелке на 225° в какую сторону он теперь смотрит?',
        DIRS8[end], [DIRS8[turnDir(start, -5)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, 3)]],
        '225° ÷ 45° = 5 делений; от ' + DIRS8[start] + ' отсчитываем 5 делений по часовой стрелке и получаем ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 參考點對調：「A 在 B 的 X 方 → B 在 A 的哪一方？」
      var pl = H.pickTwo(H.PLACES), d = H.pick([1, 3, 5, 7]);
      var opp = turnDir(d, 4);
      return H.mkQ(2, 'На карте ' + pl[0] + ' Между днями: ' + pl[1] + ' на « ' + DIRS8[d] + ' ». Тогда ' + pl[1] + ' Между днями: ' + pl[0] + ' — в каком направлении?',
        DIRS8[opp], [DIRS8[d], DIRS8[turnDir(d, 2)], DIRS8[turnDir(d, -2)]],
        'если точку наблюдения перенести с « ' + pl[1] + ' » на « ' + pl[0] + ' », направление обязательно изменится на противоположное: ' + DIRS8[d] + ' имеет противоположное направление — ' + DIRS8[opp] + '!',
        { mode: 'mc', trap: 'При смене точки отсчёта направление меняется на противоположное' });
    },
    function () { // T14 [陷阱] 已知轉向後的方向，倒推「原來」面向（逆向思考）
      var name = H.pick(H.NAMES), orig = H.ri(0, 7), steps = H.pick([2, 3, 5]);
      var end = turnDir(orig, steps), deg = steps * 45;
      return H.mkQ(2, name + ' повернулся по часовой стрелке на ' + deg + ' ° и теперь смотрит на « ' + DIRS8[end] + ' ». В какую сторону он смотрел «изначально»?',
        DIRS8[orig], [DIRS8[turnDir(end, steps)], DIRS8[turnDir(orig, 4)], DIRS8[turnDir(orig, 1)]],
        'Чтобы найти исходное направление, нужно «повернуть обратно»: от ' + DIRS8[end] + ' повернуть против часовой стрелки на ' + deg + '°(' + steps + ' дел.), и возвращаемся к ' + DIRS8[orig] + '。',
        { mode: 'mc', trap: 'Ошибка: при обратном поиске повернули в ту же сторону вместо противоположной' });
    },
    function () { // T15 [陷阱] 先順後逆兩步連續轉向
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var s1 = H.pick([3, 4, 5]), s2 = H.pick([1, 2]);
      var end = turnDir(start, s1 - s2);
      return H.mkQ(2, name + ' Сначала направление было на « ' + DIRS8[start] + ' », сначала повернулся по часовой стрелке на ' + (s1 * 45) + ' °, а затем против часовой стрелки на ' + (s2 * 45) + ' °. В какую сторону он в итоге смотрит?',
        DIRS8[end], [DIRS8[turnDir(start, s1 + s2)], DIRS8[turnDir(start, s2 - s1)], DIRS8[turnDir(start, s1)]],
        'Итоговый поворот = по часовой стрелке на ' + (s1 * 45) + '° − ' + (s2 * 45) + ' ° = по часовой стрелке на ' + ((s1 - s2) * 45) + '°(' + (s1 - s2) + ' дел.), приходим к ' + DIRS8[end] + '。',
        { mode: 'mc', trap: 'Ошибка: сложение вместо вычитания противоположных поворотов' });
    },
    function () { // T16 [陷阱] 指南針北方向旋轉（非標準上北地圖！）
      var pack = H.pick([
        ['вправо', 'юг', 'север', 'запад', 'восток'],
        ['вниз', 'запад', 'восток', 'юг', 'север']
      ]);
      // 若地圖「北方」指向右方（順轉 90°）：原本東(右)→下，南(下)→左，西(左)→上；問「下方」是哪一方？答案南方！
      // 若北方指向下方（轉 180°）：右方是西方！
      var qStem = pack[0] === 'вправо'
        ? 'На карте с особым указателем сторон света «север» направлен на листе 【вправо】. Какое направление обозначает на листе 【вниз】?'
        : 'На карте с особым указателем сторон света «север» направлен на листе 【вниз】. Какое направление обозначает на листе 【вправо】?';
      return H.mkQ(2, qStem, pack[1], [pack[2], pack[3], pack[4]],
        'Определяем по часовой стрелке «С → В → Ю → З»: если север справа, то восток внизу, юг слева… и т. д.! Проверь внимательно!',
        { mode: 'mc', trap: 'Определение направлений на карте, где север не сверху' });
    },
    function () { // T17 [陷阱] 逆時針轉超過半圈（225° 或 270°）
      var start = H.ri(0, 7), steps = H.pick([5, 6]);
      var end = turnDir(start, -steps), deg = steps * 45;
      return H.mkQ(2, 'Флюгер сначала указывал на « ' + DIRS8[start] + ' », повернулся против часовой стрелки на ' + deg + ' °. На какую сторону света он теперь указывает?',
        DIRS8[end], [DIRS8[turnDir(start, steps)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        'повернуть против часовой стрелки на ' + deg + '°(' + steps + ' дел.) = поворот по часовой стрелке на ' + (360 - deg) + '°(' + (8 - steps) + ' дел.), указывает на ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45), trap: 'Поворот на большой угол против часовой стрелки' });
    },
    function () { // T18 [陷阱] 問「最小」旋轉角度與方向
      var start = H.ri(0, 7), steps = H.pick([-1, -2, -3]);
      var end = turnDir(start, steps), deg = Math.abs(steps) * 45;
      return H.mkQ(2, 'Чтобы повернуться от « ' + DIRS8[start] + ' » к « ' + DIRS8[end] + ' », какой поворот потребует «наименьшего» числа градусов?',
        'повернуть против часовой стрелки на ' + deg + '°', ['По часовой стрелке на ' + deg + '°', 'По часовой стрелке на ' + (360 - deg) + '°', 'повернуть против часовой стрелки на ' + (360 - deg) + '°'],
        'Начиная со дня ' + DIRS8[start] + ' Против часовой стрелки нужно всего ' + Math.abs(steps) + ' дел. (' + deg + ' °), что меньше, чем по часовой стрелке на ' + (360 - deg) + ' °!',
        { mode: 'mc', trap: 'Нужно выбирать наименьший угол, а не большой угол по часовой стрелке' });
    },
    function () { // T19 [高階] 行程路線原路折返方向描述（列式／文字題）
      var pl = H.pickN(H.PLACES, 3);
      var d1 = H.pick([1, 2, 3]), d2 = H.pick([0, 4, 7]);
      var r2 = turnDir(d2, 4), r1 = turnDir(d1, 4);
      return H.mkQ(3, '(Задача) Саша вышел из ' + pl[0] + ', сначала пошёл на « ' + DIRS8[d1] + ' » и дошёл до ' + pl[1] + ', затем пошёл на « ' + DIRS8[d2] + ' » и дошёл до ' + pl[2] + '. Если он возвращается тем же путём от ' + pl[2] + ' обратно к ' + pl[0] + ', то в какую сторону ему нужно идти сначала до ' + pl[1] + ', а затем в какую сторону вернуться к ' + pl[0] + '?',
        'Сначала на ' + DIRS8[r2] + ', затем на ' + DIRS8[r1],
        ['Сначала на ' + DIRS8[r1] + ', затем на ' + DIRS8[r2], 'Сначала на ' + DIRS8[d2] + ', затем на ' + DIRS8[d1], 'Сначала на ' + DIRS8[d1] + ', затем на ' + DIRS8[d2]],
        'На обратном пути нужно не только «изменить каждое направление на противоположное», но и «поменять порядок участков на обратный»: ' + pl[2] + '→' + pl[1] + '(' + DIRS8[r2] + '), затем ' + pl[1] + '→' + pl[0] + '(' + DIRS8[r1] + ')。',
        { mode: 'mc', trap: 'На обратном пути направления меняются на противоположные, а порядок — на обратный' });
    },
    function () { // T20 [高階] 九宮格網格多步座標方向定位
      var name = H.pick(H.NAMES);
      var pack = H.pick([
        ['проходит 2 клетки на север, затем 2 клетки на восток', 'северо-восток', 'северо-запад', 'юго-восток', 'юго-запад'],
        ['проходит 3 клетки на юг, затем 3 клетки на запад', 'юго-запад', 'юго-восток', 'северо-запад', 'северо-восток'],
        ['проходит 2 клетки на север, затем 2 клетки на запад', 'северо-запад', 'северо-восток', 'юго-запад', 'юго-восток'],
        ['проходит 2 клетки на юг, затем 2 клетки на восток', 'юго-восток', 'юго-запад', 'северо-восток', 'северо-запад']
      ]);
      return H.mkQ(3, '(Задача) На клетчатой бумаге ' + name + ' выходит из начальной точки O, ' + pack[0] + ' и приходит в конечную точку P. В каком направлении находится точка P от точки O? (Укажите направление от начальной точки O к конечной точке P.)',
        pack[1], [pack[2], pack[3], pack[4]],
        'Число клеток на север/юг равно числу клеток на восток/запад, поэтому получается диагональное направление под 45°: точка P находится от точки O на ' + pack[1] + '。',
        { mode: 'mc', trap: 'Различайте «направление P от O» и «направление O от P»' });
    }
  ];

  // 修正 T16 數學嚴謹性（重寫 T16 確保順時針 北→東→南→西 100% 精準無誤）
  B.P5['MATH-P5-17-BEARING'][15] = function () {
    var pack = H.pick([
      ['вправо', 'вниз', 'восток', 'юг', 'запад', 'север'],
      ['вправо', 'влево', 'юг', 'восток', 'запад', 'север'],
      ['вниз', 'вправо', 'запад', 'восток', 'юг', 'север'],
      ['влево', 'вверх', 'восток', 'запад', 'юг', 'север']
    ]);
    return H.mkQ(2, 'На повёрнутой карте указатель показывает, что «север» направлен на листе 【 ' + pack[0] + ' 】. По порядку по часовой стрелке «С → В → Ю → З» направление 【 ' + pack[1] + ' 】 обозначает какую сторону света?',
      pack[2], [pack[3], pack[4], pack[5]],
      'Сопоставим стороны света по часовой стрелке (С → В → Ю → З): если север направлен ' + pack[0] + ', то ' + pack[1] + ' обязательно будет ' + pack[2] + '!',
      { mode: 'mc', trap: 'Сопоставление по часовой стрелке на карте, где север не сверху' });
  };

  // =========================================================================
  // 18. MATH-P5-18-COMPBAR：複合棒形圖（20 種題型，全數附動態無劇透雙棒 SVG！）
  // =========================================================================
  function genCompData() {
    var cats = H.pickN(['Хор', 'Баскетбольная команда', 'Кружок программирования', 'Кружок рисования', 'Команда по лёгкой атлетике', 'Команда по плаванию'], 3);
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
    var svg = H.SVG5.compBar(cats, 'Мальчики', v1, 'Девочки', v2, 50, 10, 'Количество человек');
    return { cats: cats, v1: v1, v2: v2, svg: svg };
  }

  B.P5['MATH-P5-18-COMPBAR'] = [
    function () { // T01 讀取單項男生人數
      var d = genCompData(), idx = H.ri(0, 2);
      return H.mkQ(1, 'По двойной столбчатой диаграмме на рисунке, в « ' + d.cats[idx] + ' » сколько мальчиков?',
        d.v1[idx] + ' чел.', [d.v2[idx] + ' чел.', (d.v1[idx] + d.v2[idx]) + ' чел.', (d.v1[idx] + 5) + ' чел.'],
        'По условным обозначениям синий столбец показывает мальчиков; ' + d.cats[idx] + ' высота синего столбца соответствует ' + d.v1[idx] + ' чел.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T02 讀取單項女生人數
      var d = genCompData(), idx = H.ri(0, 2);
      return H.mkQ(1, 'По двойной столбчатой диаграмме на рисунке, в « ' + d.cats[idx] + ' » сколько девочек?',
        d.v2[idx] + ' чел.', [d.v1[idx] + ' чел.', (d.v1[idx] + d.v2[idx]) + ' чел.', (d.v2[idx] + 5) + ' чел.'],
        'По условным обозначениям красный столбец показывает девочек; ' + d.cats[idx] + ' высота красного столбца соответствует ' + d.v2[idx] + ' чел.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T03 單一興趣班男女合共人數
      var d = genCompData(), idx = H.ri(0, 2);
      var sum = d.v1[idx] + d.v2[idx];
      return H.mkQ(1, 'По двойной столбчатой диаграмме на рисунке, в « ' + d.cats[idx] + ' » сколько всего мальчиков и девочек?',
        sum + ' чел.', [Math.abs(d.v1[idx] - d.v2[idx]) + ' чел.', d.v1[idx] + ' чел.', (sum + 10) + ' чел.'],
        d.cats[idx] + ' Всего = ' + d.v1[idx] + ' + ' + d.v2[idx] + ' = ' + sum + ' чел.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T04 單一興趣班男女相差人數
      var d = genCompData(), idx = H.ri(0, 2);
      var diff = Math.abs(d.v1[idx] - d.v2[idx]);
      return H.mkQ(1, 'По двойной столбчатой диаграмме на рисунке, в « ' + d.cats[idx] + ' » на сколько отличается число мальчиков и девочек?',
        diff + ' чел.', [(d.v1[idx] + d.v2[idx]) + ' чел.', (diff + 5) + ' чел.', Math.max(d.v1[idx], d.v2[idx]) + ' чел.'],
        'Разность = ' + Math.max(d.v1[idx], d.v2[idx]) + ' − ' + Math.min(d.v1[idx], d.v2[idx]) + ' = ' + diff + ' чел.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T05 三組男生合共總人數
      var d = genCompData();
      var s1 = d.v1[0] + d.v1[1] + d.v1[2], s2 = d.v2[0] + d.v2[1] + d.v2[2];
      return H.mkQ(1, 'По рисунку, сколько всего 【мальчиков】 в трёх кружках?',
        s1 + ' чел.', [s2 + ' чел.', (s1 + s2) + ' чел.', (s1 + 10) + ' чел.'],
        'Сумма мальчиков в трёх кружках = ' + d.v1[0] + ' + ' + d.v1[1] + ' + ' + d.v1[2] + ' = ' + s1 + ' чел.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T06 三組女生合共總人數
      var d = genCompData();
      var s1 = d.v1[0] + d.v1[1] + d.v1[2], s2 = d.v2[0] + d.v2[1] + d.v2[2];
      return H.mkQ(1, 'По рисунку, сколько всего 【девочек】 в трёх кружках?',
        s2 + ' чел.', [s1 + ' чел.', (s1 + s2) + ' чел.', (s2 + 10) + ' чел.'],
        'Сумма девочек в трёх кружках = ' + d.v2[0] + ' + ' + d.v2[1] + ' + ' + d.v2[2] + ' = ' + s2 + ' чел.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T07 縱軸每一大格代表多少人
      var step = H.pick([10, 20, 50]);
      var cats = ['понедельник', 'вторник', 'среда'];
      var v1 = [step * 2, step * 3, step * 4], v2 = [step * 1, step * 4, step * 3];
      return H.mkQ(1, 'По двойной столбчатой диаграмме на рисунке, сколько взятых книг обозначает «1 большое деление» вертикальной оси?',
        step + ' кн.', [(step * 2) + ' кн.', (step / 2) + ' кн.', (step * 5) + ' кн.'],
        'Посмотрим на соседние отметки вертикальной оси: от 0 до ' + step + ', значит, одно большое деление обозначает ' + step + ' кн.',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Книги на китайском языке', v1, 'Книги на английском языке', v2, step * 5, step, 'Количество книг') });
    },
    function () { // T08 找出男生最多的組別
      var cats = H.pickN(H.CLUBS, 3);
      var vals = H.shuffle([20, 35, 45]);
      var v2 = [30, 25, 40];
      var bestIdx = vals.indexOf(45);
      return H.mkQ(1, 'По рисунку, в каком кружке больше всего 【мальчиков】?',
        cats[bestIdx], [cats[(bestIdx + 1) % 3], cats[(bestIdx + 2) % 3], 'Во всех трёх одинаково'],
        'Сравним три синих столбца: самый высокий — ' + cats[bestIdx] + ' (45 чел.).',
        { mode: 'mc', svg: H.SVG5.compBar(cats, 'Мальчики', vals, 'Девочки', v2, 50, 10, 'Количество человек') });
    },
    function () { // T09 找出總人數最多的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [20, 40, 25], v2 = [25, 35, 30]; // sums: 45, 75, 55
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(1);
      return H.mkQ(1, 'По рисунку, в каком кружке больше всего 【человек всего】?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'Во всех трёх одинаково'],
        c2[bestIdx] + ' Всего ' + a2[bestIdx] + ' + ' + b2[bestIdx] + ' = 75 чел., это больше всего среди трёх групп.',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Мальчики', a2, 'Девочки', b2, 50, 10, 'Количество человек') });
    },
    function () { // T10 兩組同性別比較（甲班男生比乙班男生多幾人）
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [45, 25, 35], v2 = [30, 40, 20];
      return H.mkQ(1, 'По рисунку, на сколько больше мальчиков в ' + cats[0] + ', чем мальчиков в ' + cats[1] + '?',
        '20 чел.', ['15 чел.', '10 человек', '70 чел.'],
        cats[0] + ' мальчиков 45 чел. − ' + cats[1] + ' мальчиков 25 чел. = 20 чел.',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Мальчики', v1, 'Девочки', v2, 50, 10, 'Количество человек') });
    },
    function () { // T11 全部男女生總人數（6 支棒總和）
      var d = genCompData();
      var tot = d.v1[0] + d.v1[1] + d.v1[2] + d.v2[0] + d.v2[1] + d.v2[2];
      var s1 = d.v1[0] + d.v1[1] + d.v1[2];
      return H.mkQ(1, 'По рисунку, сколько 【всего】 участников (мальчиков и девочек) в трёх кружках?',
        tot + ' чел.', [s1 + ' чел.', (tot - s1) + ' чел.', (tot + 10) + ' чел.'],
        'Мальчиков всего ' + s1 + ' + девочек всего ' + (tot - s1) + ' = ' + tot + ' чел.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T12 複合棒形圖的用途概念
      return H.mkQ(1, 'В статистике какое главное преимущество у «двойной столбчатой диаграммы» (два столбца рядом) по сравнению с обычной столбчатой диаграммой?',
        'Позволяет одновременно сравнивать рядом различия между двумя связанными наборами данных в одной категории',
        ['Показывает непрерывное изменение температуры в течение дня', 'Точно показывает центральный угол каждой части от целого', 'Позволяет не рисовать шкалу на вертикальной оси'],
        'Двойная столбчатая диаграмма удобна для сравнения двух наборов данных рядом (например, мальчиков и девочек, первого и второго полугодий); для непрерывного изменения используют линейный график, а для долей — круговую диаграмму.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 找出男女生人數「相差最多」的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [45, 30, 35], v2 = [20, 25, 45]; // diffs: 25, 5, 10
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(0);
      return H.mkQ(2, 'По рисунку, в каком кружке 【разница между числом мальчиков и девочек наибольшая】?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'Во всех трёх группах разница одинаковая'],
        c2[bestIdx] + ' Мальчиков 45 чел., девочек 20 чел., разница 25 чел. — это наибольшая разница среди трёх групп (нельзя смотреть только на самый высокий столбец!).',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Мальчики', a2, 'Девочки', b2, 50, 10, 'Количество человек'), trap: 'Ошибка: вместо наибольшей разницы выбрана группа с наибольшей суммой' });
    },
    function () { // T14 [陷阱] 找出男女生人數「最接近（相差最少）」的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [40, 35, 20], v2 = [15, 30, 45]; // diffs: 25, 5, 25
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(1);
      return H.mkQ(2, 'По рисунку, в каком кружке число мальчиков и девочек 【ближе всего друг к другу】?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'Нет разницы'],
        c2[bestIdx] + ' Разница между мальчиками и девочками всего 35 − 30 = 5 чел., высоты двух столбцов ближе всего.',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Мальчики', a2, 'Девочки', b2, 50, 10, 'Количество человек'), trap: 'Ближе всего — значит наименьшая разница по высоте' });
    },
    function () { // T15 [陷阱] 全部男生總數比全部女生總數多幾人（動態數據）
      var grp = H.pick([['4A класс', '4B класс', '4C класс'], ['5A класс', '5B класс', '5C класс'], ['Группа А', 'Группа Б', 'Группа В']]);
      var v1 = [H.pick([25, 30, 35]), H.pick([30, 35, 40]), H.pick([30, 35, 45])];
      var v2 = [v1[0] - 5, v1[1] - H.pick([5, 10]), v1[2] - 5];
      var s1 = v1[0] + v1[1] + v1[2], s2 = v2[0] + v2[1] + v2[2], diff = s1 - s2;
      return H.mkQ(2, 'По рисунку, на сколько 【общее число мальчиков】 в трёх группах больше 【общего числа девочек】?',
        diff + ' чел.', [(diff - 5) + ' чел.', (diff + 10) + ' чел.', (s1 + s2) + ' чел.'],
        'Мальчиков всего ' + v1.join('+') + ' = ' + s1 + ' чел.; девочек всего ' + v2.join('+') + ' = ' + s2 + ' чел.; больше на ' + s1 + ' − ' + s2 + ' = ' + diff + ' чел.',
        { mode: 'fill', svg: H.SVG5.compBar(grp, 'Мальчики', v1, 'Девочки', v2, 50, 10, 'Количество человек'), trap: 'Ошибка: при сравнении общей суммы вычитают только одну группу' });
    },
    function () { // T16 [陷阱] 複合棒形圖結合分數（求甲佔總數幾分之幾，約至最簡）
      var set = H.pick([
        [['яблоко', 'апельсин', 'Груша'], [20, 30, 10], [30, 10, 20], 1, '1/3', ['1/4', '3/10', '5/12']],
        [['яблоко', 'Манго', 'Арбуз'], [15, 25, 20], [15, 15, 10], 0, '3/10', ['1/4', '2/5', '1/3']],
        [['Виноград', 'апельсин', 'Клубника'], [20, 10, 30], [20, 20, 20], 0, '1/3', ['1/4', '5/12', '1/6']]
      ]);
      var idx = set[3], sumItem = set[1][idx] + set[2][idx];
      var tot = set[1][0] + set[1][1] + set[1][2] + set[2][0] + set[2][1] + set[2][2];
      return H.mkQ(2, 'На рисунке — составная столбчатая диаграмма продаж фруктовой лавки утром и днём. Какую долю от всех продаж трёх видов фруктов за весь день составляют продажи « ' + set[0][idx] + ' » за весь день? (сократите дробь до несократимой)',
        set[4], set[5],
        'Весь день ' + set[0][idx] + ' = ' + set[1][idx] + '+' + set[2][idx] + ' = ' + sumItem + ' шт.; всего = ' + tot + ' шт.; составляет ' + sumItem + '/' + tot + ' = ' + set[4] + '。',
        { mode: 'fill', svg: H.SVG5.compBar(set[0], 'Утро', set[1], 'День', set[2], 40, 10, 'Количество (шт.)'), trap: 'Забыли сложить утреннюю и дневную части перед сокращением' });
    },
    function () { // T17 [陷阱] 銷量金額計算（兩產品單價不同，動態月與單價）
      var cats = ['1-й месяц (январь)', '2-й месяц (февраль)', 'Март'];
      var v1 = [H.pick([15, 20, 25]), H.pick([20, 25, 30]), H.pick([20, 25, 35])];
      var v2 = [H.pick([10, 15, 20]), H.pick([15, 20, 25]), H.pick([20, 30, 35])];
      var mIdx = H.ri(0, 2), p1 = H.pick([8, 10, 12]), p2 = H.pick([15, 20, 25]);
      var rev = v1[mIdx] * p1 + v2[mIdx] * p2;
      return H.mkQ(2, 'На рисунке показаны продажи канцелярского магазина с января по март: тетрадей (по ' + p1 + ' руб. за шт.) и папок (по ' + p2 + ' руб. за шт.). Месяц ' + cats[mIdx] + ': сколько всего руб. выручили за оба вида канцтоваров?',
        rev + ' руб.', [((v1[mIdx] + v2[mIdx]) * p1) + ' руб.', ((v1[mIdx] + v2[mIdx]) * p2) + ' руб.', (rev + 50) + ' руб.'],
        cats[mIdx] + ' Тетради: ' + v1[mIdx] + ' шт. × ' + p1 + ' руб. = ' + (v1[mIdx] * p1) + ' руб.; папки: ' + v2[mIdx] + ' шт. × ' + p2 + ' руб. = ' + (v2[mIdx] * p2) + ' руб.; всего ' + rev + ' руб. (обратите внимание на разные цены за штуку!).',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Тетради', v1, 'папка', v2, 40, 10, 'количество'), trap: 'Цены у двух столбцов разные — нельзя сначала складывать, а потом умножать' });
    },
    function () { // T18 [陷阱] 女生人數比男生多的組別共有多少個
      var cats = H.pickN(['Математический кружок', 'Научный кружок', 'Художественный кружок', 'Музыкальный кружок', 'Театральный кружок'], 3);
      var a = H.pick([25, 30, 35]), b = H.pick([30, 35, 40]), c = H.pick([35, 40, 45]);
      var v1 = [a + 10, b - 10, c - 15], v2 = [a, b, c];
      var sumF = b + c;
      return H.mkQ(2, 'Сколько кружков на рисунке, где «девочек больше, чем мальчиков»? Сколько всего девочек в этих кружках?',
        '2 кружка, всего ' + sumF + ' чел.', ['1 кружок, всего ' + c + ' чел.', '2 кружка, всего ' + (a + b + c) + ' чел.', '3 кружка, всего ' + (a + b + c) + ' чел.'],
        'Девочек больше, чем мальчиков, в кружках: ' + cats[1] + '(' + b + '＞' + v1[1] + ') и ' + cats[2] + '(' + c + '＞' + v1[2] + '), всего 2 кружка; девочек всего ' + b + ' + ' + c + ' = ' + sumF + ' чел.',
        { mode: 'mc', svg: H.SVG5.compBar(cats, 'Мальчики', v1, 'Девочки', v2, 50, 10, 'Количество человек'), trap: 'После отбора по условию складываем только подходящие кружки' });
    },
    function () { // T19 [高階] 複合棒形圖平均數與總和比較（列式應用題）
      var cats = ['1-й квартал', '2-й квартал', '3-й квартал'];
      var baseA = H.pick([20, 25, 30]), dAvg = H.pick([5, 10]);
      var v1 = [baseA - 5, baseA + 10, baseA - 5]; // avg = baseA
      var v2 = [baseA + dAvg - 5, baseA + dAvg, baseA + dAvg + 5]; // avg = baseA + dAvg
      var s1 = baseA * 3, s2 = (baseA + dAvg) * 3;
      return H.mkQ(3, '(Текстовая задача с записью выражения) На рисунке показаны продажи велосипедов в филиалах А и Б за первые три квартала. На сколько велосипедов в среднем за квартал в филиале Б продали больше, чем в филиале А?',
        dAvg + ' такси', [(dAvg * 3) + ' такси', (dAvg * 2) + ' такси', (baseA + dAvg) + ' такси'],
        'Общие продажи филиала А = ' + v1.join('+') + ' = ' + s1 + ' вел., в среднем ' + baseA + ' вел.; общие продажи филиала Б = ' + v2.join('+') + ' = ' + s2 + ' вел., в среднем ' + (baseA + dAvg) + ' вел.; разница = ' + dAvg + ' авт.',
        { mode: 'word', svg: H.SVG5.compBar(cats, 'Филиал А', v1, 'Филиал Б', v2, 50, 10, 'Продажи (вел.)'), trap: 'Забыли разделить на 3 квартала и ошибочно указали общую разницу ' + (dAvg * 3) + ' такси' });
    },
    function () { // T20 [高階] 目標差距反推（第四組需要多少人，列式應用題）
      var cats = ['P4', 'P5', 'P6'];
      var v1 = [H.pick([20, 25, 30]), H.pick([25, 30, 35]), H.pick([20, 25, 30])];
      var v2 = [H.pick([25, 30]), H.pick([35, 40]), H.pick([30, 35])];
      var s1 = v1[0] + v1[1] + v1[2], s2 = v2[0] + v2[1] + v2[2];
      var need = H.pick([25, 30, 35]), target = s1 + need;
      return H.mkQ(3, '(Текстовая задача с записью выражения) На рисунке показано число мальчиков и девочек из трёх старших классов, участвующих в Дне спорта. Школа ожидает, что вместе с 3-м классом всего будет участвовать ' + target + ' мальчиков. Сколько мальчиков из 3-го класса примет участие? (Внимание: не прибавьте по ошибке число девочек!)',
        need + ' чел.', [Math.abs(target - s2) + ' чел.', (need + 10) + ' чел.', (need + 5) + ' чел.'],
        'Всего мальчиков в старших классах = ' + v1.join(' + ') + ' = ' + s1 + ' чел.; мальчиков из 3-го класса = ' + target + ' − ' + s1 + ' = ' + need + ' чел.',
        { mode: 'word', svg: H.SVG5.compBar(cats, 'Мальчики', v1, 'Девочки', v2, 50, 10, 'Количество человек'), trap: 'Диаграмма содержит отвлекающие данные о девочках' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
