(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['ja']=r.LM_MATH_BANKS_BY_LANG['ja']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 1 Math Bank (15 Topics x 20 Templates = 300 Parameterized HK Exam Templates) */

/* ============================================================================
   LearnMore HK Primary Math Question Bank — Shared Engine & Vector SVG Kit
   嚴格遵守香港小學數學科擬題規範（香港繁體中文地道術語、60/30/10 比例、
   港式審題陷阱、約至最簡、完整教師詳解與無劇透考卷附圖）
   ============================================================================ */
(function (root) {
  'use strict';

  var NAMES = ['シャオ・ミン', 'シャオチン', '志豪', 'カヤン', 'ジャ・ロン', '紫清', 'レ・シュアン', 'カイ・チン', 'ジュンジエ', 'シー・イン', 'パク・キウ', 'ウィング・トン', '玉宣', '志清', '広大で正義感あふれる', '心が安らいです'];
  var ADULTS = ['陳先生', 'チャン先生', '李監督', 'ママ', 'パパ', '張夫人', '黄おばさん', '陳おじさん', 'リンおじさん', 'ワンさん'];
  var SHOPS = ['文房具店', 'スーパーマーケット', 'スポーツ用品店', '書店', 'おもちゃ屋', '百貨店', '電子機器店', 'パン屋', '果物店', '衣料品店'];
  var PLACES = ['学校', '図書館', 'ギムナジウム', '公園', 'MTR駅', 'コミュニティセンター', 'プール', 'モール', '自転車パーク', '桟橋'];
  var ITEMS_STATIONERY = ['ボールペン', 'ワークブック', 'ハイライター', '定規の測定', 'ペンケース', '水彩筆', 'フォルダー', '消しゴム'];
  var ITEMS_SNACK = ['クッキー', 'チョコレート', 'ジュース', 'ミルク', 'エッグタルト', 'パン', 'アップル', 'オレンジ', 'アイスキャンディー', 'サンドイッチ'];
  var ITEMS_SPORT = ['スニーカー', 'バックパック', 'フットボール', 'バドミントンラケット', 'スウェットシャツ', 'ケトル', '自転車用ヘルメット', 'ゴーグル'];
  var CLUBS = ['合唱団', 'バスケットボールチーム', 'コーディングクラス', 'オリマスチーム', '絵画クラス', '陸上チーム', '水泳チーム', 'チェス・ソサエティ'];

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
      return r ? (w + ' また ' + r + '/' + d) : String(w);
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
    return Number.isInteger(v) ? (v + ' ユアン') : (v.toFixed(1).replace(/\.0$/, '') + ' ユアン');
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
    var DIRS8 = ['北', '北東部', '東部', '南東方向', '南', '南西', '西', '北西'];
    var SOLIDS8 = ['三角形のピラミッド', '正方形ピラミッド', '五角形ピラミッド', '六角形ピラミッド', '三角柱', '四角柱', '五角形プリズム', '六角柱'];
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
          cand = '先向き' + DIRS8[(i1 + guard) % 8] + '、そしてもう一度' + DIRS8[(i2 + guard + 1) % 8];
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
        cand = ansStr + '（' + guard + '）';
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
        '<text x="74" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">取り付ける前に</text>' +
        '<text x="74" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E293B">長め ' + L + ' cm ×幅 ' + W + ' cm</text>' +
        '<text x="127" y="' + (y1 + 4) + '" font-size="10.5" font-weight="800" fill="#0369A1">' + h1 + ' cm</text>' +
        // 箭咀
        '<path d="M160 62 L182 62 M176 56 L183 62 L176 68" stroke="#64748B" stroke-width="2" fill="none"/>' +
        // 右箱：放入後
        '<rect x="196" y="24" width="96" height="74" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>' +
        '<rect x="197" y="' + y2 + '" width="94" height="' + (97 - y2) + '" fill="#7DD3FC" opacity="0.85"/>' +
        '<line x1="196" y1="' + y2 + '" x2="292" y2="' + y2 + '" stroke="#0284C7" stroke-width="1.8"/>' +
        '<ellipse cx="244" cy="84" rx="18" ry="10" fill="#64748B" stroke="#1E293B" stroke-width="1.4"/>' +
        '<text x="244" y="87" text-anchor="middle" font-size="9" font-weight="800" fill="#FFF">' + (labelObj || 'オブジェクト') + '</text>' +
        '<text x="244" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">完全に水没させて置いた後</text>' +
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
            '<text x="105" y="53" text-anchor="middle" font-size="12" font-weight="800" fill="#DC2626">直径 ' + val + ' ' + u + '</text>'
          : '<line x1="105" y1="60" x2="151" y2="60" stroke="#0284C7" stroke-width="2"/>' +
            '<text x="128" y="53" text-anchor="middle" font-size="12" font-weight="800" fill="#0284C7">' + val + ' ' + u + '</text>') +
        '<text x="97" y="72" font-size="11" font-weight="800" fill="#1E293B">O</text>' +
      '</svg>';
    },

    // 3. 半圓 / 四分一圓 / 跑道
    semiOrTrack: function (kind, rOrD, straightLen, unit) {
      var u = unit || 'cm';
      if (kind === 'semi_d' || kind === 'semi_r') {
        var lbl = kind === 'semi_d' ? ('直径 ' + rOrD + ' ' + u) : ('半径 ' + rOrD + ' ' + u);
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
        '<text x="140" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">直線経路 ' + straightLen + ' ' + u + '</text>' +
        '<text x="140" y="60" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">幅(直径) ' + rOrD + ' ' + u + '</text>' +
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
          '<text x="64" y="28" font-size="10.5" font-weight="800" fill="#DC2626">大きな円半径 ' + big + u + '</text>' +
        '</svg>';
      }
      return '<svg viewBox="0 0 180 120" width="168" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="44" y="14" width="84" height="84" fill="#CBD5E1" stroke="#1E293B" stroke-width="2"/>' +
        '<circle cx="86" cy="56" r="42" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.8"/>' +
        '<text x="86" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">正方形の辺の長さ ' + big + ' ' + u + '</text>' +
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
        '<text x="' + (x0 - 4) + '" y="14" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B"> 距離(' + (dUnit || 'km') + ')</text>' +
        '<text x="' + (x0 + w / 2) + '" y="126" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B"> time(' + (tUnit || '営業時間') + ')</text>' +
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
          '<text x="' + (cx - 34) + '" y="' + (cy + 30) + '" font-size="12" font-weight="900" fill="#DC2626"> 角度 A</text>' +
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
          '<text x="168" y="' + (30 + i * 22) + '" font-size="11" font-weight="700" fill="#1E293B">' + sl.name + '（' + sl.txt + '）</text>';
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || '販売') + '</text>' +
      '</svg>';
    },

    // 10. 圓柱展開圖 / 立體截面
    cylinderNet: function (d, h) {
      return '<svg viewBox="0 0 260 118" width="245" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="52" y="34" width="144" height="50" fill="#E0F2FE" stroke="#1E293B" stroke-width="1.8"/>' +
        '<circle cx="124" cy="18" r="15" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.6"/>' +
        '<circle cx="124" cy="100" r="15" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.6"/>' +
        '<line x1="109" y1="18" x2="139" y2="18" stroke="#DC2626" stroke-width="1.5"/>' +
        '<text x="148" y="21" font-size="10.5" font-weight="800" fill="#DC2626">直径 ' + d + ' cm</text>' +
        '<text x="204" y="63" font-size="10.5" font-weight="800" fill="#0F172A">高い ' + h + ' cm</text>' +
        '<text x="124" y="63" text-anchor="middle" font-size="11" font-weight="800" fill="#0369A1">側(長方形)</text>' +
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
  root.LM_MATH_BANKS_BY_LANG = root.LM_MATH_BANKS_BY_LANG || {}; root.LM_MATH_BANKS_BY_LANG['ja'] = root.LM_MATH_BANKS_BY_LANG['ja'] || {};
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
      var vals = [tens, ones], lbls = ['十', '一つ'];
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
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="37" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">' + (objName || 'クレヨン') + '</text>' +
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
        '<text x="14" y="14" font-size="10" font-weight="800" fill="#0284C7">← 左</text>' +
        '<text x="270" y="14" text-anchor="end" font-size="10" font-weight="800" fill="#DC2626">そう→</text>' +
        cells +
      '</svg>';
    },

    // 9. 精簡月曆表（3 星期顯示 1–14 日，清晰易讀）
    miniCal: function (title, startDow) {
      var dows = ['日', '一つ', '二つ', '三つ', '四', '五', '六'];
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
  var B = root.LM_MATH_BANKS_BY_LANG['ja'];
  B.P1 = B.P1 || {};

  // =========================================================================
  // 01. MATH-P1-01-NUM20：1 至 20 的認識（順倒數與單雙數，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-01-NUM20'] = [
    function () { // T01 看十格盒點數（11–19，附 SVG）
      var n = H.ri(11, 19);
      return H.mkQ(1, '添付の10個仕切りボックスの写真を見ると、合計で何点がありますか?',
        n + ' 穀物', [(n + 1) + ' 穀物', (n - 1) + ' 穀物', (n - 10) + ' 穀物'],
        '左の箱には10個のカプセルが入っていて、右の箱には入っています ' + (n - 10) + ' 穀物(総量) ' + n + ' 穀物。',
        { mode: 'fill', svg: H.SVG1.tenFrame(n) });
    },
    function () { // T02 順數填漏空（1–20）
      var start = H.ri(8, 16);
      return H.mkQ(1, 'シーケンスルールに従って空欄を埋めてください:' + start + '、' + (start + 1) + '、□、' + (start + 3) + '□ どれくらい充填すべきですか?',
        String(start + 2), [String(start + 1), String(start + 3), String(start + 4)],
        '毎回、シーケンスに1つずつ加えます:' + (start + 1) + ' 後ろは ' + (start + 2) + '。', { mode: 'fill' });
    },
    function () { // T03 倒數填漏空
      var start = H.ri(12, 20);
      return H.mkQ(1, 'カウントダウンパターンに従って空欄を埋めてください:' + start + '、' + (start - 1) + '、' + (start - 2) + '、□、□ どれくらい満たすべきか?',
        String(start - 3), [String(start - 1), String(start - 4), String(start + 1)],
        '毎回カウントダウンから1を引けば、できる ' + (start - 3) + '。', { mode: 'fill' });
    },
    function () { // T04 辨認單數（附十格盒概念）
      var odd = H.pick([7, 9, 11, 13, 15, 17, 19]);
      return H.mkQ(1, '以下の数字のうち「単数」はどれですか?',
        String(odd), [String(odd + 1), String(odd - 1), String(odd === 19 ? 14 : odd + 3)],
        '2つを2つに組み合わせると、余った1つには奇数(単位の桁は1、3、5、7、9)になります。 ' + odd + ' それは単数です。', { mode: 'mc' });
    },
    function () { // T05 辨認雙數
      var even = H.pick([6, 8, 10, 12, 14, 16, 18, 20]);
      return H.mkQ(1, '以下の数字のうち「デュアルナンバー」はどれですか?',
        String(even), [String(even - 1), String(even === 20 ? 17 : even + 1), String(even === 6 ? 9 : even - 3)],
        '2組のペアが偶数を残さず(単位の桁は0、2、4、6、8)、したがって ' + even + ' 偶数です。', { mode: 'mc' });
    },
    function () { // T06 兩個兩個順數（雙數跳數）
      var start = H.pick([4, 6, 8, 10, 12]);
      return H.mkQ(1, '連続した2つの陸地シーケンス:' + start + '、' + (start + 2) + '、' + (start + 4) + '、□、□ どれくらい満たすべきか?',
        String(start + 6), [String(start + 5), String(start + 8), String(start + 7)],
        '毎回2つ足します:' + (start + 4) + ' ＋ 2 ＝ ' + (start + 6) + '。', { mode: 'fill' });
    },
    function () { // T07 兩個兩個順數（單數跳數）
      var start = H.pick([3, 5, 7, 9, 11]);
      return H.mkQ(1, '奇数に従って空欄を埋めてください:' + start + '、' + (start + 2) + '、' + (start + 4) + '、□、□ どれくらい満たすべきか?',
        String(start + 6), [String(start + 5), String(start + 7), String(start + 8)],
        '隣接する単数は毎回2を加算します:' + (start + 4) + ' ＋ 2 ＝ ' + (start + 6) + '。', { mode: 'fill' });
    },
    function () { // T08 比較兩數大小（20 以內）
      var a = H.ri(11, 16), b = a + H.ri(2, 4);
      return H.mkQ(1, '「' + a + '、' + b + '、9、' + (a - 2) + '4つの数字の中で、どれが一番大きいのでしょうか?',
        String(b), [String(a), '9', String(a - 2)],
        '列の後ろに進むほど、その数は大きくなります。' + b + ' 最大値。', { mode: 'mc' });
    },
    function () { // T09 找相鄰的「前面一個數」和「後面一個數」
      var n = H.ri(11, 19);
      return H.mkQ(1, '「' + n + '「それぞれ」の前後の隣り合う数字は何ですか?',
        (n - 1) + ' そして ' + (n + 1), [(n - 2) + ' そして ' + (n + 2), n + ' そして ' + (n + 1), (n - 1) + ' そして ' + (n + 2)],
        '最初の数は ' + n + ' － 1 ＝ ' + (n - 1) + '、次の数は ' + n + ' ＋ 1 ＝ ' + (n + 1) + '。', { mode: 'mc' });
    },
    function () { // T10 1 個十和幾個一組成 11–19
      var u = H.ri(2, 9);
      return H.mkQ(1, '1 10 sum ' + u + ' 何人を合計しますか?',
        String(10 + u), [String(u * 10 + 1), String(1 + u), String(20 - u)],
        '10 ＋ ' + u + ' ＝ ' + (10 + u) + '。', { mode: 'fill' });
    },
    function () { // T11 20 裏面有幾個十
      return H.mkQ(1, '「20」という数字には「10」がいくつ入っていますか?',
        '2 10', ['20 tens', '1 10', '十の十'],
        '10 + 10 = 20 なので、20 は 2 つの tens から成ります。', { mode: 'mc' });
    },
    function () { // T12 中國數字讀寫 11–19
      var pack = H.pick([['14', '十四', '四十', '十四', '十一'], ['17', '十七', '七十', '十七', '十一'], ['19', '十九', '九十', '十九', '十二']]);
      return H.mkQ(1, '「' + pack[0] + '「漢字数字(中国語発音)で表記):',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[0] + ' 発音は「」と発音されます。' + pack[1] + '」。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 數一數介乎 A 與 B 之間有幾個單數／雙數
      return H.mkQ(2, '1から10までの「偶数」は何個ありますか(1と10も含む)?',
        '5', ['4', '6', '10'],
        '偶数は2、4、6、8、10――ちょうど5つだ!',
        { mode: 'fill', trap: '区間内の偶数、省略、尾は10です' });
    },
    function () { // T14 [陷阱] 「比 15 大、比 19 小」的單數是哪一個？
      return H.mkQ(2, '15より大きいが19より小さい数があり、それは「単数」です。この数とは何ですか?',
        '17', ['16', '18', '15'],
        '15から19の間には16、17、18があり、そのうち17だけが単数です!',
        { mode: 'fill', trap: '奇数・偶数および区間に対するマルチコンディションフィルタリング' });
    },
    function () { // T15 [陷阱] 區分「基數（共有幾個）」與「序數（第幾個）」！（附十格盒／排隊概念）
      return H.mkQ(2, '8人の子どもがアイスクリームを買うために列を作り、シャオミンが「5人目」だった。シャオミン[前面]子どもは何人いるの?',
        '4人', ['5人', '3人', '8桁'],
        '5人目の子どもとは、5人 - 1 = 4人の子どもが先にいることを意味します(1人目、2人目、3人目、4人目)!',
        { mode: 'fill', trap: 'Nの前にいるのはN-1です' });
    },
    function () { // T16 [陷阱] 排隊後面有幾人（共 12 人排第 5，後面有 12－5 ＝ 7 人！）
      var tot = H.ri(11, 15), pos = H.ri(4, 7), behind = tot - pos;
      return H.mkQ(2, tot + ' 子どもたちは一列に並び、シャオチンは前から数え始めた ' + pos + ' 個人。シャオ・チン[後で]子どもは何人いるの?',
        behind + ' 位置', [(behind + 1) + ' 位置', (pos - 1) + ' 位置', pos + ' 位置'],
        'シャオチンと彼女の目の前のやつを並べろ ' + pos + ' 減量者:' + tot + ' － ' + pos + ' ＝ ' + behind + ' 位置!',
        { mode: 'fill', trap: '列の最後方の人数=合計から順位を差し引いたもの' });
    },
    function () { // T17 [陷阱] 兩個兩個倒數（如 18、16、14、□）
      var start = H.pick([16, 18, 20]);
      return H.mkQ(2, '2、2、2 [カウントダウン]:' + start + '、' + (start - 2) + '、' + (start - 4) + '、□、□ どれくらい満たすべきか?',
        String(start - 6), [String(start - 5), String(start - 2 + 4), String(start - 8)],
        'カウントダウンは毎回マイナス2:' + (start - 4) + ' － 2 ＝ ' + (start - 6) + '(2つを連続で足さないように注意してください!)）。',
        { mode: 'fill', trap: 'ジャンプカウントが誤ってシーケンスとしてカウントされます' });
    },
    function () { // T18 [陷阱] 排序：四個數由【大至小】排（全對才給分）
      return H.mkQ(2, '「13、9、20、16」を大きい順に小さい順に並べてください(全て正解した場合にのみポイントが与えられます):',
        '20 ＞ 16 ＞ 13 ＞ 9', ['9 ＜ 13 ＜ 16 ＜ 20', '20 ＞ 13 ＞ 16 ＞ 9', '16 ＞ 20 ＞ 13 ＞ 9'],
        '大きい順から小さい順:20 > 16 > 13 > 9(最大から小さい順に問題は注意してください!)）。',
        { mode: 'mc', trap: '大きいものから小さいものまではっきり見えなかった' });
    },
    function () { // T19 [高階] 排隊求總人數（前面有 a 人、後面有 b 人，勿忘加主角自己 1 人！）
      var front = H.ri(4, 7), back = H.ri(5, 8), tot = front + back + 1;
      return H.mkQ(3, '(ディスカッション・クエスチョン)子どもたちが賞を受け取るために列に並んでいて、その前にシャオ・ランが立っている ' + front + ' 学生たち、そしてその後ろには他のメンバーがいる ' + back + ' クラスメイトの数。このチームには何人のクラスメイトがいるの?(シャオラン本人も忘れずに数えて!)）',
        tot + ' 位置', [(front + back) + ' 位置', (front + back - 1) + ' 位置', (tot + 1) + ' 位置'],
        front + ' ＋ ' + back + ' + 1(シャオラン本人) = ' + tot + ' 位置!',
        { mode: 'word', trap: '列に並んでいる人数と主人公本人の合計を加え忘れていました' });
    },
    function () { // T20 [高階] 從左數排第 a、從右數排第 b 求總人數（減去重複算的主角 1 次！）
      var L = H.ri(5, 8), R = H.ri(4, 7), tot = L + R - 1;
      return H.mkQ(3, '(ディスカッションクエスティン)生徒たちは横列に並んで写真を撮り、左からジャアシンが1位だった ' + L + ' 右から数えると、カー・ヤンが1位です ' + R + ' 個人。この列にはクラスメートが何人いる?(気をつけて、ジアシンは二重にカウントされるかもしれない!)）',
        tot + ' 位置', [(L + R) + ' 位置', (L + R + 1) + ' 位置', (tot - 1) + ' 位置'],
        L + ' ＋ ' + R + ' － 1 ＝ ' + tot + ' (ジアシンは一度数え、1を引かなければなりません!)）。',
        { mode: 'word', trap: '左序数と右序数を追加するには、重複する主人公を引く必要があります' });
    }
  ];

  // =========================================================================
  // 02. MATH-P1-02-BONDS：數的組合與分解（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-02-BONDS'] = [
    function () { // T01 10 的分與合（湊十好朋友！）
      var a = H.ri(2, 8), b = 10 - a;
      return H.mkQ(1, '10を2つの部分に分割する:10は2つの部分に分けることができます。 ' + a + ' □、□とは何でしょうか?',
        String(b), [String(b + 1), String(b - 1), String(a)],
        a + ' そして ' + b + ' 合成10。', { mode: 'fill' });
    },
    function () { // T02 10 以內合成（a 和 b 合成幾）
      var a = H.ri(3, 6), b = H.ri(2, 4), tot = a + b;
      return H.mkQ(1, a + ' そして ' + b + ' どれくらい合成しますか?',
        String(tot), [String(tot + 1), String(tot - 1), String(Math.abs(a - b) || 2)],
        a + ' ＋ ' + b + ' ＝ ' + tot + '。', { mode: 'fill' });
    },
    function () { // T03 10 以內分解（tot 分成 a 和 □）
      var tot = H.ri(7, 9), a = H.ri(2, tot - 2), b = tot - a;
      return H.mkQ(1, tot + ' 分割可能です ' + a + ' いくらですか?',
        String(b), [String(b + 1), String(b - 1), String(tot + a)],
        tot + ' － ' + a + ' ＝ ' + b + '。', { mode: 'fill' });
    },
    function () { // T04 11 至 18 的分解
      var tot = H.ri(11, 17), a = H.ri(4, 9), b = tot - a;
      return H.mkQ(1, tot + ' 分割可能です ' + a + ' いくらですか?',
        String(b), [String(b + 1), String(b - 1), String(b + 2)],
        a + ' ＋ ' + b + ' ＝ ' + tot + '、したがって区分が生まれます ' + a + ' そして ' + b + '。', { mode: 'fill' });
    },
    function () { // T05 雙數拆成兩個相同的數（如 14 ＝ 7 和 7）
      var half = H.ri(4, 9), tot = half * 2;
      return H.mkQ(1, tot + ' これは、同じ数を2つに均等に分けることができます:' + tot + ' = □ + □、□とは何?',
        String(half), [String(half + 1), String(half - 1), String(tot - 2)],
        half + ' ＋ ' + half + ' ＝ ' + tot + '。', { mode: 'fill' });
    },
    function () { // T06 10 加上個位數的組合
      var u = H.ri(3, 8);
      return H.mkQ(1, '10 および ' + u + ' どれくらい合成しますか?',
        String(10 + u), [String(10 - u), String(u * 10), String(11 + u)],
        '10 ＋ ' + u + ' ＝ ' + (10 + u) + '。', { mode: 'fill' });
    },
    function () { // T07 蘋果分裝兩個籃子
      var tot = H.ri(9, 14), a = H.ri(3, 6), b = tot - a;
      return H.mkQ(1, 'はい ' + tot + ' リンゴは赤と黄色の2つの籠に入れられ、赤い籠が置かれました ' + a + ' 黄色いバスケットには何枚入れられたのですか?',
        b + ' 一つ', [(b + 1) + ' 一つ', (b - 1) + ' 一つ', (tot + a) + ' 一つ'],
        tot + ' 分断する ' + a + ' そして ' + b + '黄色いバスケット付き ' + b + ' 一つ。', { mode: 'fill' });
    },
    function () { // T08 辨認哪一組合成指定數
      var tot = H.pick([12, 13, 15, 16]), a = H.ri(5, 8), b = tot - a;
      return H.mkQ(1, '以下の数のうち、正確にはどれが「」と等しいか' + tot + '」？',
        a + ' そして ' + b, [a + ' そして ' + (b + 1), (a - 1) + ' そして ' + b, (a + 1) + ' そして ' + (b + 1)],
        a + ' ＋ ' + b + ' ＝ ' + tot + '。', { mode: 'mc' });
    },
    function () { // T09 看十格盒找還差多少粒才湊滿 10（附 SVG）
      var n = H.ri(3, 8), need = 10 - n;
      return H.mkQ(1, '添付の写真をご覧ください、10個室のボックスはすでに存在します ' + n + ' ドッツ、10個収まるのにちょうど収まるのに、あと何点必要ですか?',
        need + ' 穀物', [n + ' 穀物', (need + 1) + ' 穀物', (need - 1) + ' 穀物'],
        '空セルを数える(または10個数える - ' + n + '）＝ ' + need + ' 穀物。',
        { mode: 'fill', svg: H.SVG1.tenFrame(n) });
    },
    function () { // T10 18 拆成 9 和 9
      var a = H.ri(6, 9), b = H.ri(6, 9), tot = a + b;
      return H.mkQ(1, a + ' そして ' + b + ' 合計でどれくらいになるのでしょうか?',
        String(tot), [String(tot - 1), String(tot + 1), String(tot - 2)],
        a + ' ＋ ' + b + ' ＝ ' + tot + '。', { mode: 'fill' });
    },
    function () { // T11 連續拆兩份中的其中一份
      var tot = 15, a = H.ri(6, 9), b = tot - a;
      return H.mkQ(1, '15個のキャンディを兄妹に分ければ、兄がそれをもらいます ' + a + ' 妹は何粒くらい持ってる?',
        b + ' 穀物', [(b + 1) + ' 穀物', (b - 1) + ' 穀物', (tot + a) + ' 穀物'],
        '15パーセント ' + a + ' そして ' + b + '、姉は元気だ ' + b + ' 穀物。', { mode: 'fill' });
    },
    function () { // T12 判斷哪一組不能合成 10
      return H.mkQ(1, '以下の数字のうち、10と組み合わせられないのはどれですか?',
        '4 と 7', ['3と7', '2と8', '4および6'],
        '4 + 7 = 11 ≠ 10 であり、残りの三つのグループは合計して 10 になります。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 把數分成 3 份（12 ＝ 3 ＋ 4 ＋ □）
      var tot = H.ri(12, 16), a = H.ri(3, 5), b = H.ri(3, 5), c = tot - a - b;
      return H.mkQ(2, '取ってみろ ' + tot + ' 三つの部分に分かれています:' + a + '、' + b + ' □、四角い□どれくらい埋めるべきでしょうか?',
        String(c), [String(tot - a), String(a + b), String(c + 1)],
        'まず既知のコピーを2つ追加します:' + a + ' ＋ ' + b + ' ＝ ' + (a + b) + '；第三の部分= ' + tot + ' － ' + (a + b) + ' ＝ ' + c + '。',
        { mode: 'fill', trap: '3つの数字を分解して、後半を引くのを忘れてください' });
    },
    function () { // T14 [陷阱] 「5 分成兩份（每份至少 1）」共有幾種分法（計次序 vs 不計次序清楚說明）
      return H.mkQ(2, 'もし兄と弟に砂糖を6個ずつ分けて(それぞれ少なくとも1個ずつ受け取る)としたら、合計で何種類の方法があるのでしょうか?',
        '5種類(1と5、2と4、3と3、4と2、5と1)', ['3種類', '6種類', '4つのタイプ'],
        '兄は1錠、2錠、3錠、4錠、5錠を飲むことができます—分け方は五通りあります!',
        { mode: 'mc', trap: 'すべての組み合わせは2人(順序付き)で区別されます。' });
    },
    function () { // T15 [陷阱] 單數能不能平均分成兩個相等的整數？
      var odd = H.pick([9, 11, 13, 15]);
      return H.mkQ(2, '持っていっていいよ ' + odd + ' 粒子は(スライスせずに)二人の間で均等に分布していて、2人の粒子数がまったく同じになっているのでしょうか?',
        'いや、だって ' + odd + ' 変で、均等に割っても必ず一粒余分になる',
        ['はい、みんなに取り分があります ' + Math.floor(odd / 2) + ' 穀物は残っていません', 'はい、10より大きいものは均等に割れるからです', 'はい、一人5枚です'],
        '偶数のみが2つの同一整数に割れる。奇数は必ず1グレインが残ります!',
        { mode: 'mc', trap: 'Singular は整数を二つの等しい部分に分割することはできない' });
    },
    function () { // T16 [陷阱] 拆數橋接：從 16 倒扣求原來拆前的數
      var a = H.ri(6, 9), b = H.ri(5, 8), tot = a + b;
      return H.mkQ(2, '数は次のように分割できます ' + a + ' そして ' + b + 'それを10と□に割ると、その正方形の□は何になりますか?',
        String(tot - 10), [String(tot), String(a), String(b)],
        'この番号は元々 ' + a + ' ＋ ' + b + ' ＝ ' + tot + '、10に分割され、 ' + (tot - 10) + '！',
        { mode: 'fill', trap: '元の数値を組み合わせてからリファクタリングします' });
    },
    function () { // T17 [陷阱] 0 參與的組合（8 可以分成 8 和 0）
      var n = H.ri(6, 12);
      return H.mkQ(2, '箱の中 ' + n + ' 鉛筆はすべて赤と青の袋の中に入った。赤い袋が入っていたら ' + n + ' では、青いバッグには枝がいくつあるのでしょうか?',
        '0 支店', ['1支店', n + ' 支店', (n - 1) + ' 支店'],
        n + ' 分割可能です ' + n + ' そして0、青い袋は空(0本の枝)です。',
        { mode: 'fill', trap: '0 での分解' });
    },
    function () { // T18 [陷阱] 兩盒蘋果一盒多 2 個（和差初步：10 拆成 6 和 4！）
      return H.mkQ(2, 'シャオミンとシャオチンに砂糖10個あげて、シャオミンにはシャオチンより「2個多い砂糖」をもらうように頼んでください。それぞれ何個ずつもらえますか?',
        'シャオミンは6カプセル、シャオチンは4カプセルです', ['シャオミンは7カプセル、シャオチンは3カプセルです', 'シャオミンは5カプセル、シャオチンは5カプセルです', 'シャオミンは8カプセル、シャオチンは2カプセルです'],
        '6 + 4 = 10、6 - 4 = 2 で、完全に条件を満たしています!',
        { mode: 'mc', trap: '条件付き分解(2つの数値が合計10で2の差がある場合)' });
    },
    function () { // T19 [高階] 12 拆成三個連續整數（3＋4＋5 ＝ 12！）
      var pack = H.pick([[9, '2、3、4', '1、3、5', '2、2、5', '3、3、3'], [12, '3、4、5', '2、4、6', '4、4、4', '2、5、5'], [15, '4、5、6', '3、5、7', '5、5、5', '3、4、8']]);
      return H.mkQ(3, '(考える質問)「' + pack[0] + '「は3つの「連続した整数」(差1の差で順に)に分割されます。これら3つの数とは何ですか?',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[1] + ' 連続差が1で、合計は正確に ' + pack[0] + '！',
        { mode: 'mc', trap: '3つの連続した整数に因数分解する' });
    },
    function () { // T20 [高階] 雙重數字樹填數（A＋B＝13，B＋C＝11，知 B＝6 求 A＋C）
      var b = H.ri(4, 7), a = H.ri(4, 8), c = H.ri(3, 7);
      return H.mkQ(3, '(思考質問)与えられた ☆ + ● = ' + (a + b) + '，● ＋ ▲ ＝ ' + (b + c) + '、および ● = ' + b + '。☆ + ▲ 等しいって何?',
        String(a + c), [String(a), String(c), String(a + b + c)],
        '☆ ＝ ' + (a + b) + ' － ' + b + ' ＝ ' + a + '；▲ ＝ ' + (b + c) + ' － ' + b + ' ＝ ' + c + '；☆ ＋ ▲ ＝ ' + a + ' ＋ ' + c + ' ＝ ' + (a + c) + '！',
        { mode: 'word', trap: '二段階の記号分解と置換' });
    }
  ];

  // =========================================================================
  // 03. MATH-P1-03-ADD20：18 以內的加減法（湊十法與破十法，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-03-ADD20'] = [
    function () { // T01 9 加幾（湊十法）
      var b = H.ri(3, 9), ans = 9 + b;
      return H.mkQ(1, '計算:9+ ' + b + ' ＝',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        '組み立ての10の方法:ホールド ' + b + ' 合計を1に割る ' + (b - 1) + '，9 ＋ 1 ＝ 10，10 ＋ ' + (b - 1) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 8 加幾或 7 加幾（進位加）
      var a = H.pick([7, 8]), b = H.ri(5, 9), ans = a + b;
      return H.mkQ(1, '計算方法:' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        '10個の作り方:' + a + ' ＋ ' + (10 - a) + ' = 10、そして合計 ' + (b - (10 - a)) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 十幾減 9（破十法）
      var a = H.ri(11, 18), ans = a - 9;
      return H.mkQ(1, '計算方法:' + a + ' － 9 ＝',
        String(ans), [String(ans + 1), String(ans - 1), String(ans + 2)],
        '十の方法を破る:掴むこと ' + a + ' 10の合計に割る ' + (a - 10) + '，10 － 9 ＝ 1，1 ＋ ' + (a - 10) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 十幾減 8 或減 7（破十法）
      var b = H.pick([7, 8]), a = H.ri(11, 16), ans = a - b;
      return H.mkQ(1, '計算方法:' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 1), String(ans - 1), String(ans + 2)],
        '十の方法を破る:10 - ' + b + ' ＝ ' + (10 - b) + '、さらにもう一席を追加してください ' + (a - 10) + ' もちろん ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 十幾減 6 或減 5（退位減）
      var b = H.pick([5, 6]), a = H.ri(11, 14), ans = a - b;
      return H.mkQ(1, '計算方法:' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 1), String(ans - 1), String(a + b)],
        a + ' － ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 不進位加法（如 12 ＋ 5）
      var a = H.ri(11, 15), b = H.ri(2, 18 - a), ans = a + b;
      return H.mkQ(1, '計算方法:' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(ans - 1), String(ans + 1), String(a - b)],
        '数字を足します:' + (a - 10) + ' ＋ ' + b + ' ＝ ' + (ans - 10) + '、10足して得る ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 不退位減法（如 17 － 4）
      var a = H.ri(14, 18), b = H.ri(2, a - 11), ans = a - b;
      return H.mkQ(1, '計算方法:' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 1), String(ans - 1), String(a - 10 - b)],
        '10 の位置を保ちながら、単位 place を 1 に差し引きます:' + a + ' － ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 連加（先湊 10 再加第三數）
      var a = H.ri(3, 8), c = 10 - a, b = H.ri(4, 8), ans = 10 + b;
      return H.mkQ(1, '計算方法:' + a + ' ＋ ' + b + ' ＋ ' + c + ' ＝',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'まずは数えよう ' + a + ' ＋ ' + c + ' = 10、そして合計 ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 連減（先減至 10 再減）
      var a = H.ri(13, 18), b = a - 10, c = H.ri(3, 7), ans = 10 - c;
      return H.mkQ(1, '計算方法:' + a + ' － ' + b + ' － ' + c + ' ＝',
        String(ans), [String(ans + 1), String(ans + 2), String(10 + c)],
        'まずは数えよう ' + a + ' － ' + b + ' = 10、次に10を計算します - ' + c + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 湊十法步驟填空
      var b = H.ri(4, 8);
      return H.mkQ(1, '「テン法」を使って8+を計算する ' + b + ' その時には、まずそれを握るべきです ' + b + ' 8が10になるように、どの2つの数字が割られているのでしょうか?',
        '2 と ' + (b - 2), ['1 および ' + (b - 1), '3 および ' + (b - 3), '8 および ' + b],
        '8 10になるには2足しなきゃいけないから、取ってみて ' + b + ' 2つの合計に分割する ' + (b - 2) + '。', { mode: 'mc' });
    },
    function () { // T11 購物合共（生活應用）
      var a = H.ri(6, 9), b = H.ri(5, 8), tot = a + b;
      return H.mkQ(1, H.pick(H.NAMES) + '元々 ' + a + ' お菓子一つ、ママがもっとあげるよ ' + b + ' 今、彼女はキャンディを何個持ってるの?',
        tot + ' 穀物', [(tot - 1) + ' 穀物', (tot + 1) + ' 穀物', Math.abs(a - b) + ' 穀物'],
        a + ' ＋ ' + b + ' ＝ ' + tot + ' 穀物。', { mode: 'fill' });
    },
    function () { // T12 吃去後剩下（生活應用）
      var a = H.ri(13, 17), b = H.ri(6, 9), rem = a - b;
      return H.mkQ(1, '皿の上で ' + a + ' 子犬がこっそりクッキーを手に入れた ' + b + ' ディスクには残っているピースはいくつありますか?',
        rem + ' ブロック', [(rem + 1) + ' ブロック', (rem - 1) + ' ブロック', (a + b) + ' ブロック'],
        a + ' － ' + b + ' ＝ ' + rem + ' ブロック。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 求未知加數（8 ＋ □ ＝ 15）
      var a = H.ri(6, 9), x = H.ri(5, 9), tot = a + x;
      return H.mkQ(2, '空欄を埋めてください:' + a + ' ＋ □ ＝ ' + tot + '、□のマスにどれくらい詰めるべきですか?',
        String(x), [String(x + 1), String(x - 1), String(tot + a)],
        '□ ＝ ' + tot + ' － ' + a + ' ＝ ' + x + '。', { mode: 'fill', trap: '未知の加算法を求めるには、減算法を使用します' });
    },
    function () { // T14 [陷阱] 求未知減數（15 － □ ＝ 7）
      var x = H.ri(5, 9), b = H.ri(4, 8), a = x + b;
      return H.mkQ(2, '空欄を埋めてください:' + a + ' － □ ＝ ' + b + '、正方形にどれくらい□埋めればいいですか?(加算を誤用しないよう注意!)）',
        String(x), [String(a + b), String(x + 1), String(x - 1)],
        'Subtrahend = ' + a + ' － ' + b + ' ＝ ' + x + '。', { mode: 'fill', trap: '未知の減算を探すために誤って加算を使ったこと' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 5，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(13, 17), diff = H.ri(5, 8), b = a - diff;
      return H.mkQ(2, p[0] + 'はい ' + a + ' ステッカー、比較' + p[1] + '「もっと」' + diff + ' チャン。' + p[1] + 'ステッカーはいくつある?',
        b + ' 張', [(a + diff) + ' 張', (b + 1) + ' 張', (b - 1) + ' 張'],
        p[0] + 'もっと頻繁には' + p[1] + '少ない:' + a + ' － ' + diff + ' ＝ ' + b + ' チャン(「多くの」を参照、合計しないでください!)）。',
        { mode: 'fill', trap: '逆説的な比較では強気だが、逆に下落傾向を示している' });
    },
    function () { // T16 [陷阱] 逆向比較（「甲比乙少 6，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(6, 9), diff = H.ri(5, 8), b = a + diff;
      return H.mkQ(2, p[0] + 'はい ' + a + ' 色付きの筆付き枝、他の枝と比べて' + p[1] + '「ちょっと。」' + diff + ' ブランチ。' + p[1] + '色ペンはいくつあるの?',
        b + ' 支店', [Math.abs(a - diff) + ' 支店', (b - 1) + ' 支店', (b + 1) + ' 支店'],
        p[0] + 'もっとも、すぐには' + p[1] + 'より頻繁に:' + a + ' ＋ ' + diff + ' ＝ ' + b + ' 枝(「少数」を参照、そこから引き算しないでください!)）。',
        { mode: 'fill', trap: '逆比較は頻度は低いが、むしろ増加している' });
    },
    function () { // T17 [陷阱] 多餘資訊干擾（水果混入玩具）
      var a = H.ri(6, 9), b = H.ri(5, 8), c = H.ri(4, 7), tot = a + b;
      return H.mkQ(2, 'テーブルの上 ' + a + ' リンゴ、' + b + ' オレンジと ' + c + ' おもちゃの車。テーブルの上に果物はいくつある?',
        tot + ' 一つ', [(tot + c) + ' 一つ', (a + c) + ' 一つ', (b + c) + ' 一つ'],
        'おもちゃの車は果物じゃない!果物は分け合うものだ ' + a + ' ＋ ' + b + ' ＝ ' + tot + ' 一つ。',
        { mode: 'fill', trap: '不要な情報干渉' });
    },
    function () { // T18 [陷阱] 兩邊等式平衡（8 ＋ 7 ＝ 9 ＋ □）
      var a = 8, b = H.ri(5, 8), sum = a + b, c = 9, x = sum - c;
      return H.mkQ(2, '左右の両辺を等しくする:' + a + ' ＋ ' + b + ' ＝ ' + c + ' + □、□マスはどれくらい埋めるべきですか?',
        String(x), [String(sum), String(x + 1), String(x - 1)],
        '左側 = ' + sum + '、右側 ' + c + ' ＋ □ ＝ ' + sum + ' → □ ＝ ' + x + '(それらをすべてまとめてまとめてはいけません。) ' + sum + ' □に直接入って!）。',
        { mode: 'fill', trap: '方程式のバランスが誤って左の和を右側に直接埋めてしまう' });
    },
    function () { // T19 [高階] 巴士上落客加減混合（列式應用題）
      var start = H.ri(12, 16), off = H.ri(5, 8), on = H.ri(4, 7), ans = start - off + on;
      return H.mkQ(3, '(ワード問題)スクールバスはもともとそこにあった ' + start + ' 駅に到着した後には学生たちがいました ' + off + ' 魏が馬から降りると、もう一人いた ' + on + ' バスに乗れ。今、スクールバスには何人の生徒が乗っている?',
        ans + ' 位置', [(start - off) + ' 位置', (start + off + on) + ' 位置', (ans + 1) + ' 位置'],
        start + ' － ' + off + ' ＋ ' + on + ' ＝ ' + (start - off) + ' ＋ ' + on + ' ＝ ' + ans + ' 位置。',
        { mode: 'word', trap: 'まず引き算、後で足す—二段階のワード問題' });
    },
    function () { // T20 [高階] 倒推原來有多少顆糖
      var eaten = H.ri(6, 9), left = H.ri(5, 8), orig = eaten + left;
      return H.mkQ(3, '(ディスカッション・クエスケート)シャオミンが食べた ' + eaten + ' イチゴの後、皿にはまだ少し残っていた ' + left + ' 穀物。お皿にいちごは何個ある?',
        orig + ' 穀物', [Math.abs(eaten - left) + ' 穀物', (orig - 1) + ' 穀物', (orig + 1) + ' 穀物'],
        '食べたものと残ったものを組み合わせましょう:' + eaten + ' ＋ ' + left + ' ＝ ' + orig + ' 穀物(「食べた」を参照)、盲目的に引かないでください!)）。',
        { mode: 'word', trap: '元の量を逆にする(「食べてから加算」を参照)' });
    }
  ];

  // =========================================================================
  // 04. MATH-P1-04-ZERO：0 的認識（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-04-ZERO'] = [
    function () { // T01 0 表示「沒有」
      return H.mkQ(1, 'もともとはお皿にクッキーが5枚ありましたが、全部食べられてしまいました。今、皿にはクッキーが何枚ありますか?',
        '0ピース', ['1ピース', '5ピース', '10ピース'],
        '全部食べてしまうと「いいえ」という意味で、数字の0が表れています。', { mode: 'fill' });
    },
    function () { // T02 任何數加 0 不變
      var a = H.ri(6, 18);
      return H.mkQ(1, '計算方法:' + a + ' ＋ 0 ＝',
        String(a), ['0', String(a + 1), String(a * 10)],
        '任意の数に0を加えても元の数は依然として等しい。 ' + a + '。', { mode: 'fill' });
    },
    function () { // T03 0 加任何數不變
      var a = H.ri(5, 17);
      return H.mkQ(1, '計算:0+ ' + a + ' ＝',
        String(a), ['0', '1', String(a - 1)],
        '0 ＋ ' + a + ' ＝ ' + a + '。', { mode: 'fill' });
    },
    function () { // T04 任何數減 0 不變
      var a = H.ri(6, 18);
      return H.mkQ(1, '計算方法:' + a + ' － 0 ＝',
        String(a), ['0', String(a - 1), String(a + 1)],
        '0を引くと何も取り除かれません。答えはやはり「はい」です ' + a + '。', { mode: 'fill' });
    },
    function () { // T05 相同兩數相減得 0
      var a = H.ri(5, 19);
      return H.mkQ(1, '計算方法:' + a + ' － ' + a + ' ＝',
        '0', ['1', String(a), String(a + a)],
        '同じ数を2つ引くと、常にゼロになります。', { mode: 'fill' });
    },
    function () { // T06 0 在直尺上的意義（起點）
      return H.mkQ(1, '定規の一番左にある「0」のマークは何を意味しているのでしょうか?',
        '長さ測定の「出発点」', ['このじょうぎはこわれています', '長さは 10 cm です', 'そろえなくてよいところ'],
        '0 は「ない」を表すほかに、じょうぎでは測り始めの「起点」も表します。', { mode: 'mc' });
    },
    function () { // T07 0 比所有正整數小
      return H.mkQ(1, '「0、3、1、5」の 4 つの数の中で、【いちばん小さい】数はどれですか？',
        '0', ['1', '3', '5'],
        '0 は 1 よりも小さいので、0 がいちばん小さいです。', { mode: 'mc' });
    },
    function () { // T08 0 ＋ 0 與 0 － 0
      return H.mkQ(1, '計算しましょう：0 ＋ 0 － 0 ＝',
        '0', ['1', '2', '3'],
        '0 に 0 をたして 0 をひいても、0 のままです。', { mode: 'fill' });
    },
    function () { // T09 數線上 0 的後一個整數是 1
      return H.mkQ(1, 'じゅんばんに数を数えるとき、0、□、2、3、4 の □ にはどの数が入りますか？',
        '1', ['0', '5', '10'],
        '0 のつぎの数は 1 です。', { mode: 'fill' });
    },
    function () { // T10 10 與 20 中「0」的作用（佔位！）
      return H.mkQ(1, '「20」という数で、一の位の「0」にはどんなはたらきがありますか？',
        '一の位に何もないことを表し、一の位の場所をとっておくため（消すと 2 になってしまいます！）',
        ['はたらきはないので、消してもよい', '1 が 20 個あることを表す', '1 個少ないことを表す'],
        '一の位の 0 は「空位（くらいどり）」のはたらきをして、2 を十の位にとどめて 20 を表します。', { mode: 'mc' });
    },
    function () { // T11 0 是雙數！
      return H.mkQ(1, '算数では、「0」は奇数と偶数のどちらですか？',
        '偶数', ['奇数', '奇数でもあり偶数でもある', '1 より大きい数'],
        '0 は 2 でわりきれて、2、4、6 と同じように 2 とびになっているので、0 は偶数です！', { mode: 'mc' });
    },
    function () { // T12 兩個相同數相減情境（付剛剛好錢，找回 0 元）
      var p = H.ri(8, 18);
      return H.mkQ(1, 'えんぴつ 1 本のねだんは ' + p + ' 円で、けんたさんはちょうど ' + p + ' 円はらいました。おつりは何円ですか？',
        '0 円', ['1 円', p + ' ユアン', '10 円'],
        p + ' － ' + p + ' ＝ 0 円です。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 填括號使等式得 0（a － □ ＝ 0）
      var a = H.ri(7, 16);
      return H.mkQ(2, '空欄を埋めてください:' + a + ' － □ ＝ 0 のとき、□ にあてはまる数はいくつですか？',
        String(a), ['0', '1', String(a - 1)],
        '同じ数をひくと 0 になります：' + a + ' － ' + a + ' ＝ 0 です（まちがえて 0 を入れないようにしましょう！）。',
        { mode: 'fill', trap: 'a－□＝0 でまちがえて 0 を入れる' });
    },
    function () { // T14 [陷阱] 填括號（a － □ ＝ a）
      var a = H.ri(6, 15);
      return H.mkQ(2, '空欄を埋めてください:' + a + ' － □ ＝ ' + a + '、□のマスにどれくらい詰めるべきですか?',
        '0', [String(a), '1', String(a - 1)],
        '0 をひいても数は変わりません：' + a + ' － 0 ＝ ' + a + '。',
        { mode: 'fill', trap: 'a－□＝a でまちがえて a を入れる' });
    },
    function () { // T15 [陷阱] 「0」的溫度計意義（0°C 是冰點，不是沒有溫度！）
      return H.mkQ(2, '冬の雪山の気温が「0°C」と表示されています。これはどのような意味ですか？',
        'ちょうど水がこおる 0 度になったこと（とても寒い）',
        ['まったく温度がないこと', 'とてもあついこと', '温度計がこわれていること'],
        '温度計の 0°C は水がこおる温度（基準のめもり）であり、「温度がない」わけではありません！',
        { mode: 'mc', trap: '温度計の 0 は「ない」ではなく基準のめもり' });
    },
    function () { // T16 [陷阱] 比較「9 － 9」與「0 ＋ 1」
      return H.mkQ(2, '「9 － 9」と「0 ＋ 1」をくらべると、どちらの式の答えが大きいですか？',
        '0 ＋ 1 のほうが大きい', ['9 － 9 のほうが大きい', 'どちらも同じ', 'どちらも 0'],
        '9 － 9 ＝ 0、0 ＋ 1 ＝ 1 なので、0 ＋ 1 のほうが大きいです。',
        { mode: 'mc', trap: '0 をふくむ式の答えをくらべる' });
    },
    function () { // T17 [陷阱] 連減至 0（12 － 5 － □ ＝ 0）
      var a = H.ri(11, 16), b = H.ri(4, 7), c = a - b;
      return H.mkQ(2, '空欄を埋めてください:' + a + ' － ' + b + ' － □ ＝ 0 のとき、□ にあてはまる数はいくつですか？',
        String(c), ['0', String(b), String(a)],
        a + ' － ' + b + ' ＝ ' + c + '、さらに ' + c + ' をひくとちょうど 0 になります！',
        { mode: 'fill', trap: '0 になるまでのひき算でまちがえて 0 を入れる' });
    },
    function () { // T18 [陷阱] 0 至 10 之間共有幾個數？（包含 0 和 10 是 11 個數！）
      return H.mkQ(2, '「0」から「10」まで（0 と 10 をふくめて）数えると、整数は全部でいくつありますか？',
        '11 個', ['10', '9 個', '12 個'],
        '0、1、2、3、4、5、6、7、8、9、10 で、0 の分が 1 つ増えるので、全部で 11 個あります！',
        { mode: 'fill', trap: '0 から 10 まで数えるときに 0 を数えわすれる' });
    },
    function () { // T19 [高階] 數字卡 0、3、5 組兩位數（0 不能放十位！）
      return H.mkQ(3, '（考えてみよう）数字カード「0」と「6」を使って 2 けたの数をつくるとき、どの 2 けたの数だけがつくれますか？また、なぜ「06」と書いてはいけないのですか？',
        '60 だけがつくれる。2 けたの数の十の位（いちばん上の位）は 0 にできないから',
        ['60 と 06 の 2 つの 2 けたの数がつくれる', '06 だけがつくれる', 'どの 2 けたの数もつくれない'],
        'いちばん上の位が 0 の「06」は、実際には 1 けたの数の 6 であり、2 けたの数ではないので、60 だけがつくれます！',
        { mode: 'mc', trap: '2 けたの数の十の位に 0 は置けない' });
    },
    function () { // T20 [高階] 三籃球全部移走餘 0 計算
      var a = 7, b = 8, tot = a + b;
      return H.mkQ(3, '（文章題）箱の中に、もともと ' + a + ' 個の赤いボールと ' + b + ' 個の黄色いボールが入っていました。体育の先生が授業のためにボールを全部持っていき、0 個もどしました。箱の中に残っているボールは何個ですか？また、先生が持っていったボールは全部で何個ですか？',
        '残りは 0 個、持っていったのは ' + tot + ' 一つ', ['残りは ' + tot + ' 個、持っていったのは 0 個', '残りは 0 個、持っていったのは ' + a + ' 一つ', '残りは 1 個、持っていったのは ' + (tot - 1) + ' 一つ'],
        'ボールの合計 ＝ ' + a + ' ＋ ' + b + ' ＝ ' + tot + ' 個全部持っていくので、残りは 0 個です。',
        { mode: 'mc', trap: '残りと持っていった合計の両方を問う' });
    }
  ];

  // =========================================================================
  // 05. MATH-P1-05-NUM100：100 以內的數（20 種題型，附 2 柱算柱 SVG！）
  // =========================================================================
  B.P1['MATH-P1-05-NUM100'] = [
    function () { // T01 看兩柱算柱寫兩位數（附 SVG）
      var t = H.ri(2, 8), u = H.ri(0, 7), num = t * 10 + u;
      return H.mkQ(1, '図の位取り棒の玉を見て、それが表す 2 けたの数を書きましょう：',
        String(num), [String(u * 10 + t), String(num + 10), String(num - 1)],
        '十の位に ' + t + ' 個、一の位に ' + u + ' 個あるので、 ' + num + '。',
        { mode: 'fill', svg: H.SVG1.abacus2(t, u) });
    },
    function () { // T02 幾個十和幾個一合成兩位數
      var t = H.ri(3, 9), u = H.ri(1, 9), num = t * 10 + u;
      return H.mkQ(1, t + ' 個の十と ' + u + ' 何人を合計しますか?',
        String(num), [String(u * 10 + t), String(t + u), String(num + 10)],
        (t * 10) + ' ＋ ' + u + ' ＝ ' + num + '。', { mode: 'fill' });
    },
    function () { // T03 指出十位和個位數字
      var t = H.ri(2, 9), u = (t % 9) + 1, num = t * 10 + u;
      return H.mkQ(1, '2 けたの数「' + num + '」で、十の位の数字と一の位の数字はそれぞれいくつですか？',
        '十の位は ' + t + '、一の位は ' + u, ['十の位は ' + u + '、一の位は ' + t, '十の位は ' + (t * 10) + '、一の位は ' + u, '十の位は 1、一の位は ' + u],
        '左が十の位（' + t + '）、右が一の位（' + u + '）。', { mode: 'mc' });
    },
    function () { // T04 指出十位數字所代表的數值
      var t = H.ri(3, 9), u = (t % 9) + 1, num = t * 10 + u;
      return H.mkQ(1, '「' + num + '」で、数字「' + t + '」が表す数はいくつですか？',
        String(t * 10), [String(t), String(u), String(t * 100)],
        t + ' は十の位にあり、 ' + t + ' 個の十、つまり ' + (t * 10) + '。', { mode: 'fill' });
    },
    function () { // T05 十個十個順數（每 10 一數）
      var start = H.pick([20, 30, 40, 50]);
      return H.mkQ(1, '10 ずつ数えましょう：' + start + '、' + (start + 10) + '、' + (start + 20) + '、□、□ どれくらい満たすべきか?',
        String(start + 30), [String(start + 21), String(start + 25), String(start + 40)],
        '毎回 10 ずつふやします：' + (start + 20) + ' ＋ 10 ＝ ' + (start + 30) + '。', { mode: 'fill' });
    },
    function () { // T06 五個五個順數（每 5 一數）
      var start = H.pick([25, 35, 45, 55, 65]);
      return H.mkQ(1, '5 ずつ数えましょう：' + start + '、' + (start + 5) + '、' + (start + 10) + '、□、□ どれくらい満たすべきか?',
        String(start + 15), [String(start + 11), String(start + 20), String(start + 12)],
        '毎回 5 ずつふやします：' + (start + 10) + ' ＋ 5 ＝ ' + (start + 15) + '。', { mode: 'fill' });
    },
    function () { // T07 10 個十等於 100
      return H.mkQ(1, '「10」が 10 個あつまると、いくつになりますか？',
        '100', ['10', '20', '1 000'],
        '10 が 10 個 ＝ 100 です。', { mode: 'fill' });
    },
    function () { // T08 比較兩位數大小
      var a = H.ri(3, 7) * 10 + 9, b = a + 2; // 如 49 vs 51
      return H.mkQ(1, '「' + a + '」と「' + b + '」をくらべると、どちらの数が大きいですか？',
        String(b), [String(a), '同じ大きさ', 'くらべられない'],
        'まず十の位をくらべます：' + Math.floor(b / 10) + ' ＞ ' + Math.floor(a / 10) + 'なので、 ' + b + ' のほうが大きいです（一の位の 9 だけを見ないようにしましょう！）。', { mode: 'mc' });
    },
    function () { // T09 99 加 1 等於 100
      return H.mkQ(1, '「99」のすぐつぎの数はいくつですか？',
        '100', ['98', '90', '101'],
        '99 ＋ 1 ＝ 100 です（いちばん小さい 3 けたの数）。', { mode: 'fill' });
    },
    function () { // T10 100 以內辨認單雙數
      var odd = H.ri(21, 48) * 2 + 1;
      return H.mkQ(1, '以下の数字のうち「単数」はどれですか?',
        String(odd), [String(odd - 1), String(odd + 1), String(odd + 3)],
        '一の位が 1、3、5、7、9 の数は奇数なので、 ' + odd + ' それは単数です。', { mode: 'mc' });
    },
    function () { // T11 中國數字讀寫（如 68 → 六十八）
      var pack = H.pick([['47', '四十七', '七十四', '四七', '四百七'], ['80', '八十', '〇八', '八〇', '八百'], ['93', '九十三', '三十九', '九三', '九百三']]);
      return H.mkQ(1, '「' + pack[0] + '」を漢数字で書くと：',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[0] + ' 発音は「」と発音されます。' + pack[1] + '」。', { mode: 'mc' });
    },
    function () { // T12 最大兩位數與最小兩位數
      return H.mkQ(1, '「いちばん大きい 2 けたの数」と「いちばん小さい 2 けたの数」はそれぞれいくつですか？',
        '99 と 10', ['100 と 10', '99 と 11', '98 と 10'],
        'いちばん小さい 2 けたの数は 10、いちばん大きい 2 けたの数は 99 です。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 倒數跨十位（如 60 前面一個數是 59，不是 50！）
      var tens = H.ri(4, 9) * 10;
      return H.mkQ(2, '「' + tens + '」の【1 つ前】の整数はいくつですか？（十の位が変わるときに気をつけましょう！）',
        String(tens - 1), [String(tens - 10), String(tens + 1), String(tens - 2)],
        tens + ' － 1 ＝ ' + (tens - 1) + '（まちがえて ' + (tens - 10) + '！）。',
        { mode: 'fill', trap: 'きりのよい数の 1 つ前でまちがえて 10 をひく' });
    },
    function () { // T14 [陷阱] 兩個數字交換位置（如 37 和 73 比較）
      var a = H.ri(2, 5), b = H.ri(6, 9);
      return H.mkQ(2, '数字カード「' + a + '」と「' + b + '」を使って 2 けたの数をつくるとき、できる「いちばん大きい 2 けたの数」は「いちばん小さい 2 けたの数」よりいくつ大きいですか？',
        String((b * 10 + a) - (a * 10 + b)),
        [String(b * 10 + a), String(a * 10 + b), String(b - a)],
        'いちばん大きい数は ' + (b * 10 + a) + '、いちばん小さい数は ' + (a * 10 + b) + 'なので、その差は ' + ((b * 10 + a) - (a * 10 + b)) + '。',
        { mode: 'fill', trap: 'いちばん大きい数といちばん小さい 2 けたの数をつくって差を求める' });
    },
    function () { // T15 [陷阱] 數字 66 中兩個 6 代表的意思完全不同！
      var d = H.ri(3, 8);
      return H.mkQ(2, '2 けたの数「' + d + '' + d + '」で、左側の「' + d + '」は右側の「' + d + '」が表す数よりいくつ大きいですか？',
        String(d * 10 - d), ['0', String(d * 10), String(d)],
        '左側の ' + d + ' は十の位で ' + (d * 10) + 'を表し、右の ' + d + ' は一の位で ' + d + 'を表すので、その差は ' + (d * 10) + ' － ' + d + ' ＝ ' + (d * 10 - d) + '！',
        { mode: 'fill', trap: '同じ数字でも十の位と一の位では大きさがちがう' });
    },
    function () { // T16 [陷阱] 算柱用 5 粒算珠表示兩位數（附算柱思考）
      return H.mkQ(2, '十の位と一の位の2本の棒に、【5個の玉】をすべて使って表せる「いちばん小さい2けたの数」は何ですか？',
        '14', ['50', '05', '23'],
        '2けたの数は十の位に少なくとも1個玉が必要なので、残りの4個を一の位に置くと、いちばん小さい2けたの数は 14 になります（05 は2けたの数ではありません！）。',
        { mode: 'fill', trap: '玉で作る最小の2けたの数は十の位に1個必要' });
    },
    function () { // T17 [陷阱] 估計整十數（最接近 70 的數是哪一個？）
      return H.mkQ(2, '次のうち、【70 にいちばん近い数】はどれですか？',
        '68', ['62', '75', '80'],
        '68 と 70 の差は 2 だけです（75 は差が 5、62 は差が 8 なので 68 のほうが近いです！）。',
        { mode: 'mc', trap: '目標の数にいちばん近い数は差の大きさで比べる' });
    },
    function () { // T18 [陷阱] 四個數由小至大排列（全對才給分）
      return H.mkQ(2, '「58、85、50、80」を【小さい順】に並べましょう（すべて正解で得点）：',
        '50 ＜ 58 ＜ 80 ＜ 85', ['50 ＜ 80 ＜ 58 ＜ 85', '85 ＞ 80 ＞ 58 ＞ 50', '58 ＜ 50 ＜ 80 ＜ 85'],
        'まず十の位、次に一の位を比べます：50 ＜ 58 ＜ 80 ＜ 85。',
        { mode: 'mc', trap: '十の位と一の位が入れかわった2けたの数の並べかえ' });
    },
    function () { // T19 [高階] 百數表規律（正下方一格加 10、正右方加 1！）
      var n = H.ri(23, 66);
      return H.mkQ(3, '（チャレンジ問題）1行に10個ずつ数が並んだ「1から100までの百ます表」で、 ' + n + ' のすぐ下のますは ' + (n + 10) + 'です。では、 ' + n + ' の「右ななめ下」のますの数は何ですか？',
        String(n + 11), [String(n + 10), String(n + 1), String(n + 9)],
        '下に1ます動くと 10 ふえて（' + (n + 10) + '）、さらに右に1ます動くと 1 ふえるので、 ' + (n + 11) + '！',
        { mode: 'fill', trap: '百ます表で下は＋10、右は＋1' });
    },
    function () { // T20 [高階] 個位比十位大 3 的最大兩位數
      return H.mkQ(3, '（チャレンジ問題）ある2けたの数は「一の位の数字が十の位の数字より 3 大きい」です。この条件に合う【いちばん大きい】2けたの数は何ですか？',
        '69', ['96', '58', '79'],
        '一の位は最大で 9 なので、十の位 ＝ 9 － 3 ＝ 6 となり、いちばん大きい数は 69 です（96 は十の位が一の位より 3 大きく、逆です！）。',
        { mode: 'mc', trap: '一の位が十の位より 3 大きい数を 96 と逆にしない' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ja'];
  B.P1 = B.P1 || {};

  // =========================================================================
  // 06. MATH-P1-06-ADD2D：兩位數加法（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-06-ADD2D'] = [
    function () { // T01 兩位數加兩位數（不進位）
      var t1 = H.ri(2, 5), u1 = H.ri(1, 4), t2 = H.ri(1, 3), u2 = H.ri(1, 4);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, '計算方法:' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(ans + 10), String(ans - 1), String(ans + 1)],
        '一の位どうし、十の位どうしをたします：' + a + ' ＋ ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數加一位數（不進位）
      var t = H.ri(3, 8), u = H.ri(1, 4), b = H.ri(2, 5), a = t * 10 + u, ans = a + b;
      return H.mkQ(1, '計算方法:' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(a + b * 10), String(ans + 1), String(ans - 1)],
        '一の位をそろえてたします：' + a + ' ＋ ' + b + ' ＝ ' + ans + '（十の位にたさないでね！）。', { mode: 'fill' });
    },
    function () { // T03 兩位數加整十數
      var a = H.ri(23, 58), b = H.ri(2, 4) * 10, ans = a + b;
      return H.mkQ(1, '計算方法:' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(a + b / 10), String(ans + 10), String(ans - 10)],
        '十の位だけをたして、一の位はそのままにします：' + a + ' ＋ ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數加一位數（滿十進一）
      var t = H.ri(2, 7), u = H.ri(5, 9), b = H.ri(6, 9), a = t * 10 + u, ans = a + b;
      return H.mkQ(1, '計算方法:' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(ans - 10), String(ans + 1), String(ans - 1)],
        '一の位は ' + u + ' ＋ ' + b + ' ＝ ' + (u + b) + '（10 になったので十の位に 1 くり上げます）、答えは ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 兩位數加兩位數（滿十進一）
      var t1 = H.ri(2, 5), u1 = H.ri(6, 9), t2 = H.ri(1, 3), u2 = H.ri(5, 8);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, '計算方法:' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        '一の位が 10 以上になったので十の位に 1 くり上げます：' + a + ' ＋ ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 相加剛好等於整十（如 36 ＋ 24 ＝ 60）
      var u1 = H.ri(2, 8), u2 = 10 - u1, t1 = H.ri(2, 5), t2 = H.ri(1, 3);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, '計算方法:' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        '一の位は ' + u1 + ' ＋ ' + u2 + ' ＝ 10、一の位に 0 を書いて十の位に 1 くり上げると、 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 加法交換律（a ＋ b ＝ b ＋ a）
      var a = H.ri(24, 48), b = H.ri(15, 39);
      return H.mkQ(1, '計算せずに、「' + a + ' ＋ ' + b + '」と答えが同じになる式はどれですか？',
        b + ' ＋ ' + a, [a + ' － ' + b, (a + 1) + ' ＋ ' + (b + 1), b + ' － ' + a],
        'たし算のきまり：たす数とたされる数を入れかえても、答えは変わりません。', { mode: 'mc' });
    },
    function () { // T08 三個數連加（兩個先湊整十）
      var a = H.ri(14, 28), c = 40 - a, b = H.ri(15, 35), ans = 40 + b;
      return H.mkQ(1, '計算方法:' + a + ' ＋ ' + b + ' ＋ ' + c + ' ＝',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'まずきりのよい数にします：' + a + ' ＋ ' + c + ' ＝ 40、さらに ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物合計生活題
      var p1 = H.ri(26, 48), p2 = H.ri(18, 37), tot = p1 + p2;
      return H.mkQ(1, '本は1冊 ' + p1 + ' 円、ペンケースは1個 ' + p2 + ' 円です。あわせて何円ですか？',
        tot + ' ユアン', [(tot - 10) + ' ユアン', Math.abs(p1 - p2) + ' ユアン', (tot + 10) + ' ユアン'],
        p1 + ' ＋ ' + p2 + ' ＝ ' + tot + ' 円です。', { mode: 'fill' });
    },
    function () { // T10 兩班合共人數
      var c1 = H.ri(26, 35), c2 = H.ri(26, 35), tot = c1 + c2;
      return H.mkQ(1, '1年A組には ' + c1 + ' 人の生徒がいて、1年B組には ' + c2 + ' 人の生徒がいます。2つの組をあわせると何人ですか？',
        tot + ' 位置', [(tot - 10) + ' 位置', (tot + 10) + ' 位置', (tot - 1) + ' 位置'],
        c1 + ' ＋ ' + c2 + ' ＝ ' + tot + ' 位置。', { mode: 'fill' });
    },
    function () { // T11 兩個相同兩位數相加
      var a = H.ri(16, 44), ans = a + a;
      return H.mkQ(1, '1箱にクッキーが ' + a + ' 枚入っています。2箱買うとクッキーは全部で何枚になりますか？',
        ans + ' ブロック', [(a + 2) + ' ブロック', (ans - 10) + ' ブロック', (ans + 2) + ' ブロック'],
        a + ' ＋ ' + a + ' ＝ ' + ans + ' ブロック。', { mode: 'fill' });
    },
    function () { // T12 相加滿 100
      var a = H.ri(34, 68), b = 100 - a;
      return H.mkQ(1, '計算方法:' + a + ' ＋ ' + b + ' ＝',
        '100', ['90', '99', '110'],
        '一の位と十の位で続けてくり上がりが起き、ちょうど 100 になります。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 直式數位沒對齊錯誤辨析（45 ＋ 3 ≠ 75！）
      var a = H.ri(32, 65), b = H.ri(2, 4), ans = a + b, wrong = a + b * 10;
      return H.mkQ(2, 'けんたさんは「' + a + ' ＋ ' + b + '」を計算するとき、まちがえて「' + wrong + '」と計算してしまいました。 ' + b + ' をうっかり十の位にたしてしまったからです！正しい答えは何ですか？',
        String(ans), [String(wrong), String(ans + 10), String(ans - 1)],
        b + ' は一の位にそろえる1けたの数なので、' + a + ' ＋ ' + b + ' ＝ ' + ans + '！',
        { mode: 'fill', trap: '1けたの数をまちがえて十の位にそろえてたす' });
    },
    function () { // T14 [陷阱] 進位加法漏加進上來的 1！
      var t1 = H.ri(2, 5), u1 = H.ri(7, 9), t2 = H.ri(1, 3), u2 = H.ri(6, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(2, '計算方法:' + a + ' ＋ ' + b + ' ＝（十の位に、一の位からくり上がった 1 をたすのをわすれないで！）',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        '一の位は ' + u1 + ' ＋ ' + u2 + ' ＝ ' + (u1 + u2) + ' で 1 くり上がり、十の位は ' + t1 + ' ＋ ' + t2 + ' ＋ 1 ＝ ' + (t1 + t2 + 1) + '、答えは ' + ans + '。',
        { mode: 'fill', trap: '十の位にくり上がりの 1 をたしわすれる' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙少 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(28, 46), diff = H.ri(15, 28), b = a + diff;
      return H.mkQ(2, p[0] + 'はい ' + a + ' 枚の星シールを持っていて、' + p[1] + '「ちょっと。」' + diff + ' 穀物。' + p[1] + '何枚持っていますか？',
        b + ' 穀物', [(a - diff) + ' 穀物', (b - 10) + ' 穀物', (b + 10) + ' 穀物'],
        p[0] + 'もっとも、すぐには' + p[1] + 'のほうが多いので、たし算を使います：' + a + ' ＋ ' + diff + ' ＝ ' + b + ' 枚（「少ない」という言葉を見てひき算しないように！）。',
        { mode: 'fill', trap: '逆比較は頻度は低いが、むしろ増加している' });
    },
    function () { // T16 [陷阱] 倒推原有數（用去／送出後剩下，問原來！）
      var out = H.ri(18, 36), left = H.ri(25, 48), orig = out + left;
      return H.mkQ(2, '花屋さんはひまわりを ' + out + ' 本売ったあと、まだ ' + left + ' 本残っています。花屋さんに【もともと】あったひまわりは何本ですか？',
        orig + ' 本', [Math.abs(left - out) + ' 本', (orig - 10) + ' 本', (orig + 10) + ' 本'],
        '売った数と残った数をあわせます：' + out + ' ＋ ' + left + ' ＝ ' + orig + ' 本です！',
        { mode: 'fill', trap: '「売った」を見てひき算してしまう（もとの数はたし算で求める）' });
    },
    function () { // T17 [陷阱] 找未知被減數（□ － a ＝ b）
      var a = H.ri(18, 35), b = H.ri(26, 48), x = a + b;
      return H.mkQ(2, 'あなうめ：□ － ' + a + ' ＝ ' + b + '、□のマスにどれくらい詰めるべきですか?',
        String(x), [String(Math.abs(b - a)), String(x - 10), String(x + 10)],
        'ひかれる数 ＝ 差 ＋ ひく数 ＝ ' + b + ' ＋ ' + a + ' ＝ ' + x + '。',
        { mode: 'fill', trap: 'ひかれる数を求めるにはたし算を使う' });
    },
    function () { // T18 [陷阱] 隱藏數量「一打＝12」＋ 兩位數
      var a = H.ri(19, 45), tot = a + 12;
      return H.mkQ(2, 'お母さんはもともと卵を ' + a + ' 個持っていました。今日さらに「1ダース」の卵を買いました。いま卵は全部で何個ありますか？',
        tot + ' 個', [(a + 6) + ' 個', (a + 10) + ' 個', (tot - 10) + ' 個'],
        '1ダース ＝ 12 個なので、' + a + ' ＋ 12 ＝ ' + tot + ' 個です！',
        { mode: 'fill', trap: 'かくれた数（1ダース＝12）' });
    },
    function () { // T19 [高階] 三樣物件連加購物（應用題）
      var a = H.ri(16, 28), b = H.ri(18, 29), c = H.ri(15, 26), tot = a + b + c;
      return H.mkQ(3, '（文章題）そうたさんは1箱 ' + a + ' 円のクレヨン、1冊 ' + b + ' 円のスケッチブック、1個 ' + c + ' 円の消しゴムを買いました。合計で何円はらいますか？',
        tot + ' ユアン', [(a + b) + ' ユアン', (tot - 10) + ' ユアン', (tot + 10) + ' ユアン'],
        a + ' ＋ ' + b + ' ＋ ' + c + ' ＝ ' + (a + b) + ' ＋ ' + c + ' ＝ ' + tot + ' 円です。',
        { mode: 'word', trap: '3つの2けたの数のたし算（くり上がり複数回）' });
    },
    function () { // T20 [高階] 直式字謎填方格（3□ ＋ □7 ＝ 85）
      return H.mkQ(3, '（チャレンジ問題）たし算の式「3★ ＋ ▲7 ＝ 85」で（★ と ▲ はそれぞれ1つの数字を表します）、★ と ▲ はそれぞれいくつですか？',
        '★ ＝ 8，▲ ＝ 4', ['★ ＝ 8，▲ ＝ 5', '★ ＝ 2，▲ ＝ 5', '★ ＝ 8，▲ ＝ 3'],
        '一の位を見ると、★ ＋ 7 の一の位が 5 なので、★ ＝ 8 です（8 ＋ 7 ＝ 15 で 1 くり上がり）。十の位を見ると、3 ＋ ▲ ＋ 1 ＝ 8 → ▲ ＝ 4 です（確かめ：38 ＋ 47 ＝ 85）！',
        { mode: 'mc', trap: '虫食い算の筆算で十の位のくり上がり 1 をわすれる' });
    }
  ];

  // =========================================================================
  // 07. MATH-P1-07-SUB2D：兩位數減法（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-07-SUB2D'] = [
    function () { // T01 兩位數減兩位數（不退位）
      var t1 = H.ri(5, 9), u1 = H.ri(5, 9), t2 = H.ri(1, t1 - 2), u2 = H.ri(1, u1 - 1);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      return H.mkQ(1, '計算方法:' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 1)],
        '一の位どうし、十の位どうしをひきます：' + a + ' － ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數減一位數（不退位）
      var t = H.ri(3, 9), u = H.ri(6, 9), b = H.ri(2, u - 1), a = t * 10 + u, ans = a - b;
      return H.mkQ(1, '計算方法:' + a + ' － ' + b + ' ＝',
        String(ans), [String(a - b * 10 > 0 ? a - b * 10 : ans + 10), String(ans + 1), String(ans - 1)],
        '一の位をそろえてひき、十の位はそのままにします：' + a + ' － ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 兩位數減整十數
      var a = H.ri(54, 98), b = H.ri(2, 4) * 10, ans = a - b;
      return H.mkQ(1, '計算方法:' + a + ' － ' + b + ' ＝',
        String(ans), [String(a - b / 10), String(ans + 10), String(ans - 10)],
        '十の位だけをひいて、一の位はそのまま残します：' + a + ' － ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數減一位數（退位拆十！）
      var t = H.ri(3, 8), u = H.ri(1, 4), b = H.ri(6, 9), a = t * 10 + u, ans = a - b;
      return H.mkQ(1, '計算方法:' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 10), String(t * 10 + (b - u)), String(ans - 1)],
        '一の位がひけないので、十の位から 1 かりて 10 にします：' + a + ' － ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 兩位數減兩位數（退位拆十！）
      var t1 = H.ri(5, 9), u1 = H.ri(1, 4), t2 = H.ri(1, t1 - 2), u2 = H.ri(6, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      return H.mkQ(1, '計算方法:' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 10), String((t1 - t2) * 10 + (u2 - u1)), String(ans - 1)],
        '一の位は 1 かりて ' + (u1 + 10) + ' － ' + u2 + ' ＝ ' + (u1 + 10 - u2) + 'になり、十の位は 1 へって ' + (t1 - 1) + ' － ' + t2 + ' ＝ ' + (t1 - 1 - t2) + '、答えは ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 整十減一位數（如 50 － 7 ＝ 43）
      var t = H.ri(4, 9) * 10, b = H.ri(3, 9), ans = t - b;
      return H.mkQ(1, '計算方法:' + t + ' － ' + b + ' ＝',
        String(ans), [String(ans + 10), String(t - 10 + b), String(ans - 1)],
        '10 を1つかりて 10 － ' + b + ' ＝ ' + (10 - b) + 'になり、十の位は 1 へるので、答えは ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 整十減兩位數（如 70 － 28 ＝ 42）
      var t = H.ri(6, 9) * 10, b = H.ri(14, 48);
      if (b % 10 === 0) b += 4;
      var ans = t - b;
      return H.mkQ(1, '計算方法:' + t + ' － ' + b + ' ＝',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 2)],
        t + ' － ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 比較相差多少（誰比誰多幾）
      var a = H.ri(52, 84), b = H.ri(26, 48), diff = a - b;
      return H.mkQ(1, '赤い風船が ' + a + ' 個、青い風船が ' + b + ' 個あります。赤い風船は青い風船より何個多いですか？',
        diff + ' 一つ', [(a + b) + ' 一つ', (diff + 10) + ' 一つ', (diff - 10) + ' 一つ'],
        a + ' － ' + b + ' ＝ ' + diff + ' 一つ。', { mode: 'fill' });
    },
    function () { // T09 購物找回（50 元買物）
      var p = H.ri(16, 38), change = 50 - p;
      return H.mkQ(1, '絵本は1冊 ' + p + ' 円です。50 円はらうと、おつりは何円ですか？',
        change + ' ユアン', [(change + 10) + ' ユアン', p + ' ユアン', (change - 1) + ' ユアン'],
        '50 － ' + p + ' ＝ ' + change + ' 円です。', { mode: 'fill' });
    },
    function () { // T10 兩位數減兩位數得一位數（十位變 0 不寫！）
      var t = H.ri(4, 8), a = t * 10 + 3, b = (t - 1) * 10 + 8, ans = a - b;
      return H.mkQ(1, '計算方法:' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 10), String(ans + 2), String(ans - 1)],
        '十の位は 1 へったあとひくと 0 になるので書かなくてよく、答えは1けたの ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 連減兩數
      var a = H.ri(65, 89), b = H.ri(15, 28), c = H.ri(14, 26), ans = a - b - c;
      return H.mkQ(1, '計算方法:' + a + ' － ' + b + ' － ' + c + ' ＝',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        a + ' － ' + b + ' ＝ ' + (a - b) + '、さらにひいて ' + c + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 還差多少頁看完一本書
      var tot = H.ri(62, 90), read = H.ri(26, 48), rem = tot - read;
      return H.mkQ(1, '物語の本は全部で ' + tot + ' ページあります。けんたさんはもう ' + read + ' ページ読みました。まだ読んでいないのは何ページ残っていますか？',
        rem + ' ページ', [(rem + 10) + ' ページ', (tot + read) + ' ページ', (rem - 1) + ' ページ'],
        tot + ' － ' + read + ' ＝ ' + rem + ' ページです。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 經典退位錯誤辨析（62 － 28 切勿倒轉用 8 － 2 ＝ 6 算出 46！）
      var t1 = H.ri(6, 9), u1 = H.ri(1, 3), t2 = H.ri(2, 4), u2 = H.ri(7, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      var wrong = (t1 - t2) * 10 + (u2 - u1);
      return H.mkQ(2, '計算方法:' + a + ' － ' + b + ' ＝（よくある落とし穴：一の位がひけないときは十の位からくり下げます。逆に ' + u2 + ' － ' + u1 + '！）',
        String(ans), [String(wrong), String(ans + 10), String(ans - 10)],
        '一の位は ' + u1 + ' から ' + u2 + 'はひけないので、十の位から 1 くり下げます：' + a + ' － ' + b + ' ＝ ' + ans + '（逆にひくとまちがえて ' + wrong + '！）。',
        { mode: 'fill', trap: 'くり下がりのひき算で逆に大きいほうから小さいほうをひく' });
    },
    function () { // T14 [陷阱] 100 減兩位數（連續退位！）
      var b = H.ri(24, 78);
      if (b % 10 === 0) b += 6;
      var ans = 100 - b;
      return H.mkQ(2, '計算しましょう：100 － ' + b + ' ＝（十の位がくり下がって 9 になることに気をつけて！）',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 1)],
        '100 をくり下げて 90 ＋ 10 に分けると、一の位は 10 － ' + (b % 10) + '、十の位は 9 － ' + Math.floor(b / 10) + '、答えは ' + ans + '。',
        { mode: 'fill', trap: '100 から2けたの数をひくとき十の位が 9 になるのをわすれる' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(52, 74), diff = H.ri(18, 29), b = a - diff;
      return H.mkQ(2, p[0] + 'はい ' + a + ' 円で、' + p[1] + '「もっと」' + diff + ' 円です。' + p[1] + '何円ですか？',
        b + ' ユアン', [(a + diff) + ' ユアン', (b + 10) + ' ユアン', (b - 10) + ' ユアン'],
        p[0] + 'もっと頻繁には' + p[1] + '少ない:' + a + ' － ' + diff + ' ＝ ' + b + ' 円（「多い」という言葉を見てたし算しないように！）。',
        { mode: 'fill', trap: '逆説的な比較では強気だが、逆に下落傾向を示している' });
    },
    function () { // T16 [陷阱] 求未知減數（a － □ ＝ b）
      var x = H.ri(18, 36), b = H.ri(24, 45), a = x + b;
      return H.mkQ(2, '空欄を埋めてください:' + a + ' － □ ＝ ' + b + '、□のマスにどれくらい詰めるべきですか?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '□ ＝ ' + a + ' － ' + b + ' ＝ ' + x + '。',
        { mode: 'fill', trap: 'わからないひく数をまちがえてたし算する' });
    },
    function () { // T17 [陷阱] 年齡差永遠不變（5 年後仍相差一樣！）
      var mom = H.ri(34, 42), kid = H.ri(6, 8), diff = mom - kid;
      return H.mkQ(2, 'お母さんは今年 ' + mom + ' 歳で、さくらさんは今年 ' + kid + ' 歳です。【5年後】、お母さんはさくらさんより何歳年上ですか？',
        diff + ' 歳', [(diff + 5) + ' 歳', (diff - 5) + ' 歳', (diff + 10) + ' 歳'],
        '2人とも同じように5歳年をとるので、年齢の差はずっと変わりません！' + mom + ' － ' + kid + ' ＝ ' + diff + ' 歳（さらに 5 をたさないで！）。',
        { mode: 'fill', trap: '年がたっても年齢の差は変わらない' });
    },
    function () { // T18 [陷阱] 付 50 元買兩件東西還餘幾元（兩步連減）
      var p1 = H.ri(14, 22), p2 = H.ri(15, 23), rem = 50 - p1 - p2;
      return H.mkQ(2, 'お父さんは 50 円をはらって、1杯 ' + p1 + ' 円のコーヒーと1個の ' + p2 + ' 円のサンドイッチを買いました。おつりは何円ですか？',
        rem + ' ユアン', [(p1 + p2) + ' ユアン', (50 - p1) + ' ユアン', (rem + 10) + ' ユアン'],
        '50 － ' + p1 + ' － ' + p2 + ' ＝ ' + rem + ' 円です。',
        { mode: 'fill', trap: '2つのものを買って続けてひき、おつりを求める' });
    },
    function () { // T19 [高階] 100 減兩樣物品應用題（列式應用題）
      var p1 = H.ri(34, 46), p2 = H.ri(26, 38), rem = 100 - p1 - p2;
      return H.mkQ(3, '（文章題）文房具屋さんでランドセルが ' + p1 + ' 円、水筒が ' + p2 + ' 円で売られています。お母さんは 100 円を持ってこの2つを買いました。おつりは何円ですか？',
        rem + ' ユアン', [(p1 + p2) + ' ユアン', (100 - p1) + ' ユアン', (rem + 10) + ' ユアン'],
        '100 － ' + p1 + ' － ' + p2 + ' ＝ ' + (100 - p1) + ' － ' + p2 + ' ＝ ' + rem + ' 円です。',
        { mode: 'word', trap: '100円から2つの商品のねだんを続けてひく' });
    },
    function () { // T20 [高階] 減法直式字謎（7★ － 28 ＝ ▲5）
      return H.mkQ(3, '（チャレンジ問題）ひき算の式「7★ － 28 ＝ ▲5」で、★ と ▲ はそれぞれどんな数字を表しますか？',
        '★ ＝ 3，▲ ＝ 4', ['★ ＝ 3，▲ ＝ 5', '★ ＝ 2，▲ ＝ 4', '★ ＝ 3，▲ ＝ 6'],
        '一の位を見ると、★ － 8 が 5 になるので、十の位から 1 くり下げて 13 － 8 ＝ 5 となり、★ ＝ 3 です。十の位は 7 から 1 へって 6 になり、6 － 2 ＝ 4 なので、▲ ＝ 4 です（確かめ：73 － 28 ＝ 45）！',
        { mode: 'mc', trap: 'ひき算の虫食い算で十の位のくり下がり 1 をひきわすれる' });
    }
  ];

  // =========================================================================
  // 08. MATH-P1-08-LENGTH：厘米（cm）與斷尺量度（20 種題型，附直尺 SVG！）
  // =========================================================================
  B.P1['MATH-P1-08-LENGTH'] = [
    function () { // T01 由 0 cm 起讀直尺長度（附 SVG）
      var len = H.ri(3, 8);
      return H.mkQ(1, '図のものさしを見て、このクレヨンの長さは何センチメートル（cm）ですか？',
        len + ' cm', [(len + 1) + ' cm', (len - 1) + ' cm', (len + 2) + ' cm'],
        '左はしが 0 cm、右はしが ' + len + ' cm に合っているので、長さは ' + len + ' cm。',
        { mode: 'fill', svg: H.SVG1.rulerCm(0, len, 'クレヨン') });
    },
    function () { // T02 認識厘米英文縮寫
      return H.mkQ(1, '香港でよく使われる長さの単位「センチメートル」の英語の略称は何ですか？',
        'cm', ['kg', 'mL', 'km'],
        'センチメートルの略称は cm（centimetre）です。', { mode: 'mc' });
    },
    function () { // T03 選擇合適物件約長（常識估量）
      return H.mkQ(1, '次のうち、長さが「1センチメートル（1 cm）」にいちばん近いものはどれですか？',
        '小学生の指のつめのはば', ['バス1台の長さ', '教室のこくばんの長さ', 'つくえの高さ'],
        '指のつめのはばは約1センチメートルで、1 cm を覚えるのにぴったりです！', { mode: 'mc' });
    },
    function () { // T04 量度鉛筆長（0 起，附 SVG）
      var len = H.ri(4, 7);
      return H.mkQ(1, '図のものさしを見て、このえんぴつの長さは何センチメートルですか？',
        len + ' センチメートル', [(len + 1) + ' センチメートル', (len - 1) + ' センチメートル', '9 センチメートル'],
        '0 cm から ' + len + ' cm まではかると、 ' + len + ' センチメートルです。',
        { mode: 'fill', svg: H.SVG1.rulerCm(0, len, 'えんぴつ') });
    },
    function () { // T05 兩條紙條合共長度
      var a = H.ri(6, 14), b = H.ri(5, 12), tot = a + b;
      return H.mkQ(1, '赤いテープの長さは ' + a + ' cm、黄色いテープの長さは ' + b + ' cm です。2本を重ならないようにつなげると、合わせて何 cm になりますか？',
        tot + ' cm', [Math.abs(a - b) + ' cm', (tot + 1) + ' cm', (tot - 1) + ' cm'],
        a + ' ＋ ' + b + ' ＝ ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T06 兩條絲帶相差長度
      var a = H.ri(14, 25), b = H.ri(6, 12), diff = a - b;
      return H.mkQ(1, 'Aのリボンの長さは ' + a + ' センチメートル、Bのリボンの長さは ' + b + ' センチメートルです。AのリボンはBのリボンより何センチメートル長いですか？',
        diff + ' センチメートル', [(a + b) + ' センチメートル', (diff + 1) + ' センチメートル', (diff - 1) + ' センチメートル'],
        a + ' － ' + b + ' ＝ ' + diff + ' センチメートルです。', { mode: 'fill' });
    },
    function () { // T07 剪去一段後剩餘長度
      var a = H.ri(15, 28), cut = H.ri(6, 12), rem = a - cut;
      return H.mkQ(1, 'リボンの長さはもともと ' + a + ' cm で、 ' + cut + ' cm 切り取ると、残りは何 cm ですか？',
        rem + ' cm', [(a + cut) + ' cm', cut + ' cm', (rem + 2) + ' cm'],
        a + ' － ' + cut + ' ＝ ' + rem + ' cm。', { mode: 'fill' });
    },
    function () { // T08 正確用直尺量度方法
      return H.mkQ(1, 'ものさしでえんぴつの長さをはかるとき、えんぴつのはしをどこに合わせると、いちばんかんたんに目盛りを読めますか？',
        '「0」の目盛りに合わせる（ものさしをまっすぐえんぴつに当てる）',
        ['「1」の目盛りに合わせて、右はしの数字をそのまま読む', 'ものさしをななめに置く', 'ものさしの一番はしの目盛りがない部分に合わせる'],
        'ふつう、長さをはかるときはもののはしを「0」の目盛りに合わせて、ものさしをまっすぐ当てます！', { mode: 'mc' });
    },
    function () { // T09 直接比較三枝筆長短
      return H.mkQ(1, '赤いペンは 12 cm、青いペンは 9 cm、緑のペンは 15 cm です。どのペンがいちばん長く、どのペンがいちばん短いですか？',
        '緑のペンがいちばん長く、青いペンがいちばん短い', ['緑のペンがいちばん長く、赤いペンがいちばん短い', '赤いペンがいちばん長く、青いペンがいちばん短い', '青いペンがいちばん長く、緑のペンがいちばん短い'],
        '15 cm ＞ 12 cm ＞ 9 cm。', { mode: 'mc' });
    },
    function () { // T10 永距（步距／拃）與標準單位概念
      return H.mkQ(1, 'けんたくんが「手の幅（あた）」でつくえをはかると 5 つ分、お父さんが同じつくえをはかると 3 つ分でした。どうして数がちがうのですか？',
        '人によって手の大きさがちがうので、センチメートルのような決まった単位ではかる必要があるから',
        ['つくえが縮んだから', 'お父さんが数えまちがえたから', 'けんたくんがはかりまちがえたから'],
        '自分で決めた単位は人によって長さがちがうので、「センチメートル（cm）」などの共通の単位を使う必要があります！', { mode: 'mc' });
    },
    function () { // T11 用萬字夾（每個 3 cm）量度物件
      var n = H.ri(3, 6), tot = n * 3;
      return H.mkQ(1, '1個 3 cm のクリップをまっすぐ並べた ' + n + ' 個分の長さは、ちょうど歯ブラシ1本と同じです。この歯ブラシの長さは何 cm ですか？',
        tot + ' cm', [n + ' cm', (n + 3) + ' cm', (tot + 3) + ' cm'],
        n + ' 個分の 3 cm をたすと ＝ ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T12 估計文具長度（選擇合理數值）
      return H.mkQ(1, 'ふつうの小さい消しゴムの長さは、およそ何センチメートルですか？',
        '4 センチメートル', ['40 センチメートル', '100 センチメートル', '0 センチメートル'],
        'ふつうの消しゴムの長さは約 3 ～ 5 センチメートルです。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 斷尺量度！（物件由 2 cm 開始量！附 SVG）
      var start = H.pick([2, 3]), len = H.ri(3, 5), end = start + len;
      return H.mkQ(2, '図を見てみましょう。このものさしは左はしが折れています！消しゴムを「' + start + ' cm」に合わせて、右はしが「' + end + ' cm」にあります。消しゴムの実際の長さは何 cm ですか？',
        len + ' cm', [end + ' cm', (end + start) + ' cm', (len + 1) + ' cm'],
        '折れたものさしではかるときは「終わりの目盛り－始めの目盛り」を使います：' + end + ' － ' + start + ' ＝ ' + len + ' cm（右はしの数字 ' + end + ' cm！）。',
        { mode: 'fill', svg: H.SVG1.rulerCm(start, len, '消しゴム'), trap: '折れたものさしで終わりの目盛りをそのまま読んでしまう誤り' });
    },
    function () { // T14 [陷阱] 從「1 cm」開始量也必須減 1！（附 SVG）
      var len = H.ri(4, 6), end = 1 + len;
      return H.mkQ(2, '図を見てみましょう。はるとくんはものさしの「1 cm」をえんぴつの左はしに合わせ、右はしが「' + end + ' cm」にきました。このえんぴつの実際の長さは何 cm ですか？',
        len + ' cm', [end + ' cm', (end + 1) + ' cm', (len - 1) + ' cm'],
        '0 からではなく 1 cm からはかっています！実際の長さ ＝ ' + end + ' － 1 ＝ ' + len + ' cm！',
        { mode: 'fill', svg: H.SVG1.rulerCm(1, len, 'えんぴつ'), trap: '1 cm からはかって 1 を引き忘れる誤り' });
    },
    function () { // T15 [陷阱] 彎曲繩子 vs 拉直繩子比較長短
      return H.mkQ(2, '2本のひもの両はしがどちらも 0 cm と 8 cm に合っていますが、ひもAは「ピンとまっすぐ」で、ひもBは「くねくね曲がって」います。実際にはどちらのひもが長いですか？',
        'ひもB（曲がっているほう）が長い', ['2本とも同じ長さ', 'ひもA（まっすぐのほう）が長い', 'くらべられない'],
        '曲がっているひもBをまっすぐ伸ばすと、必ず 8 cm をこえるので、ひもBのほうが実際に長いです！',
        { mode: 'mc', trap: '両はしがそろっていても曲がったひもの方が長い' });
    },
    function () { // T16 [陷阱] 兩點之間直線距離最短
      return H.mkQ(2, '学校から公園まで 3 本の道があります。道Aはまっすぐで、道Bと道Cは曲がっています。いちばん短い道のりはどれですか？',
        '道A（まっすぐの道）', ['道B', '道C', '3本とも同じ長さ'],
        '2つの点の間は「直線」がいちばん短いです！',
        { mode: 'mc', trap: '2点間は直線が最短' });
    },
    function () { // T17 [陷阱] 逆向比較長短（「紅繩比藍繩短 4 cm，知紅繩求藍繩」）
      var a = H.ri(9, 15), diff = H.ri(4, 7), b = a + diff;
      return H.mkQ(2, '赤いひもの長さは ' + a + ' cm で、青いひもより「短く」、その差は' + diff + ' cm です。青いひもの長さは何 cm ですか？',
        b + ' cm', [(a - diff) + ' cm', (b + 1) + ' cm', (a + 1) + ' cm'],
        '赤いひもが短いということは、青いひもの方が長いということです：' + a + ' ＋ ' + diff + ' ＝ ' + b + ' cm（「短い」と書いてあっても引き算しないように気をつけましょう！）。',
        { mode: 'fill', trap: '逆向きに比べる問題で「短い」を見て足し算する' });
    },
    function () { // T18 [陷阱] 三物傳遞比較長短
      return H.mkQ(2, 'えんぴつは消しゴムより長く、ものさしはえんぴつより長いです。この3つの文ぼうぐの中で、どれが【いちばん短い】ですか？',
        '消しゴム', ['えんぴつ', '定規の測定', '同じ長さ'],
        'ものさし ＞ えんぴつ ＞ 消しゴム なので、消しゴムがいちばん短いです。',
        { mode: 'mc', trap: '3つの長さ比べでいちばん短いものを求める問題' });
    },
    function () { // T19 [高階] 斷尺兩件物品長度比較（應用題）
      var lenA = 6, lenB = 4, diff = lenA - lenB;
      return H.mkQ(3, '（文章題）クリップは 2 cm から 6 cm まで、クレヨンは 3 cm から 9 cm まではかりました。クレヨンはクリップより何 cm 長いですか？',
        diff + ' cm', ['3 cm', '5 cm', '1 cm'],
        'クリップは 6 － 2 ＝ 4 cm、クレヨンは 9 － 3 ＝ 6 cm なので、クレヨンの方が 6 － 4 ＝ 2 cm 長いです！',
        { mode: 'word', trap: '2つの折れたものさしの長さをそれぞれ引き算してから比べる' });
    },
    function () { // T20 [高階] 繩子對摺後量長還原原長
      var half = H.ri(7, 12), full = half + half;
      return H.mkQ(3, '（チャレンジ問題）1本のリボンを同じ長さに半分に折ってからものさしではかると、長さは ' + half + ' センチメートルでした。このリボンを広げると、もとの長さは何センチメートルですか？',
        full + ' センチメートル', [half + ' センチメートル', (half + 2) + ' センチメートル', (half - 2) + ' センチメートル'],
        '半分に折った1つ分の長さが ' + half + ' センチメートルなので、広げたもとの長さ ＝ ' + half + ' ＋ ' + half + ' ＝ ' + full + ' センチメートルです！',
        { mode: 'word', trap: '半分に折ったリボンを2倍してもとの長さを求める' });
    }
  ];

  // =========================================================================
  // 09. MATH-P1-09-COINS：香港貨幣（硬幣辨識、兌換與付款，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-09-COINS'] = [
    function () { // T01 1 元 ＝ 10 角
      return H.mkQ(1, '「1元」の硬貨1枚は、「1角」の硬貨何枚と両替できますか？',
        '10', ['2 枚', '5', '100 枚'],
        '1 元 ＝ 10 角 なので、1 角硬貨 10 枚と両替できます。', { mode: 'fill' });
    },
    function () { // T02 1 元換 5 角（2 個）與換 2 角（5 個）
      var is5 = H.ri(0, 1) === 1;
      return H.mkQ(1, '「1元」の硬貨1枚は、ちょうど「' + (is5 ? '5 角' : '2 角') + '」の硬貨何枚と両替できますか？',
        is5 ? '2 枚' : '5', is5 ? ['5', '10', '1 枚'] : ['2 枚', '10', '4'],
        is5 ? '5 角 ＋ 5 角 ＝ 10 角 ＝ 1 元（2 枚）。' : '2 角が 5 枚 ＝ 10 角 ＝ 1 元。', { mode: 'fill' });
    },
    function () { // T03 辨認香港硬幣外形特徵（波浪邊＝2 元！）
      return H.mkQ(1, '香港で使われている硬貨の中で、ふちが特別な「波型（十二角の波型）」になっているのはどれですか？',
        '2 元', ['1 円', '5 元', '10 円'],
        '香港の 2 元硬貨（および 2 角硬貨）は、見分けやすいように波型のふちになっています！', { mode: 'mc' });
    },
    function () { // T04 辨認金銀雙色硬幣（10 元！）
      return H.mkQ(1, '香港の硬貨で、外側が銀色・内側が金色の「2色硬貨（バイカラーコイン）」で、いちばん金額が大きいのはどれですか？',
        '10 円', ['5 元', '2 元', '1 円'],
        '10 元硬貨は、香港でいちばん金額が大きい金色と銀色の2色硬貨です。', { mode: 'mc' });
    },
    function () { // T05 10 元硬幣兌換 2 元或 5 元
      var is5 = H.ri(0, 1) === 1;
      return H.mkQ(1, '「10元」の硬貨1枚は、「' + (is5 ? '5 元' : '2 元') + '」の硬貨何枚と両替できますか？',
        is5 ? '2 枚' : '5', is5 ? ['5', '10', '4'] : ['2 枚', '10', '4'],
        is5 ? '5 ＋ 5 ＝ 10 元なので、2 枚と両替できます。' : '2 元が 5 枚 ＝ 10 元なので、5 枚と両替できます。', { mode: 'fill' });
    },
    function () { // T06 數元硬幣總值（5 元、2 元、1 元）
      var n5 = H.ri(1, 2), n2 = H.ri(1, 3), n1 = H.ri(1, 3), tot = n5 * 5 + n2 * 2 + n1;
      return H.mkQ(1, '貯金箱の中に ' + n5 + ' 枚の 5 元硬貨、' + n2 + ' 枚の 2 元硬貨、 ' + n1 + ' 枚の 1 元硬貨があります。合わせて何元になりますか？',
        tot + ' ユアン', [(n5 + n2 + n1) + ' ユアン', (tot + 2) + ' ユアン', (tot - 1) + ' ユアン'],
        (n5 * 5) + ' ＋ ' + (n2 * 2) + ' ＋ ' + n1 + ' ＝ ' + tot + ' 円です。', { mode: 'fill' });
    },
    function () { // T07 數角硬幣總值（5 角、2 角、1 角）
      var totC = 5 + 2 + 1;
      return H.mkQ(1, 'つくえの上に 5 角硬貨が 1 枚、2 角硬貨が 1 枚、1 角硬貨が 1 枚あります。合わせて何角ですか？',
        totC + ' 角', ['3 角', '10 角', '7 角'],
        '5 ＋ 2 ＋ 1 ＝ 8 角。', { mode: 'fill' });
    },
    function () { // T08 付 10 元買文具找回
      var p = H.ri(3, 8), change = 10 - p;
      return H.mkQ(1, '消しゴム1個が ' + p + ' 元です。けんたくんが 10 元硬貨を 1 枚出すと、おつりは何元ですか？',
        change + ' ユアン', [p + ' ユアン', (change + 1) + ' ユアン', (10 + p) + ' ユアン'],
        '10 － ' + p + ' ＝ ' + change + ' 円です。', { mode: 'fill' });
    },
    function () { // T09 買兩樣小食合計（元）
      var p1 = H.ri(4, 9), p2 = H.ri(3, 8), tot = p1 + p2;
      return H.mkQ(1, 'パン1個が ' + p1 + ' 元、牛乳1パックが ' + p2 + ' 元です。合わせて何元はらいますか？',
        tot + ' ユアン', [Math.abs(p1 - p2) + ' ユアン', (tot + 1) + ' ユアン', (tot - 1) + ' ユアン'],
        p1 + ' ＋ ' + p2 + ' ＝ ' + tot + ' 円です。', { mode: 'fill' });
    },
    function () { // T10 認識香港沒有「3 元」或「5 仙」硬幣
      return H.mkQ(1, '次のうち、香港に【ない】硬貨の金額はどれですか？',
        '3 元', ['2 元', '5 角', '2 角'],
        '香港の硬貨には 1 角、2 角、5 角、1 元、2 元、5 元、10 元があり、3 元硬貨はありません。', { mode: 'mc' });
    },
    function () { // T11 幾元幾角合併（如 1 個 2 元 ＋ 1 個 5 角）
      var d = H.pick([2, 5, 10]), c = H.pick([2, 5]);
      return H.mkQ(1, '1 枚の ' + d + ' 元硬貨と 1 枚の ' + c + ' 角硬貨を合わせるといくらですか？',
        d + ' 元 ' + c + ' 角', [(d + c) + ' ユアン', (d + c) + ' 角', c + ' 元 ' + d + ' 角'],
        '元と角は分けて読み書きするので、合わせて ' + d + ' 元 ' + c + ' 角です（ ' + d + ' ＋ ' + c + ' をそのまま足さないようにしましょう！）。', { mode: 'mc' });
    },
    function () { // T12 2 個 5 元換 1 個 10 元
      var n = H.pick([4, 6]);
      return H.mkQ(1, n + ' 枚の「5元」硬貨を合わせると、全部で何元になりますか？',
        (n * 5) + ' ユアン', [(n + 5) + ' ユアン', (n * 2) + ' ユアン', (n * 10) + ' ユアン'],
        n + ' 個分の 5 をたすと ＝ ' + (n * 5) + ' 円です。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 硬幣「個數多」不代表「錢多」！（4 個 1 角 vs 1 個 1 元！）
      return H.mkQ(2, 'けんたさんは「1角」硬貨を5まい、さくらさんは「1元」硬貨を1まい持っています。どちらのほうが多く持っていますか？何角多いですか？',
        'さくらさんのほうが5角多い', ['けんたさんのほうが多い（硬貨が5まいあるから）', '2人とも同じ', 'さくらさんのほうが1角多い'],
        'けんたさんは5角、さくらさんは1元 ＝ 10角なので、さくらさんはけんたさんより 10 － 5 ＝ 5角多く持っています（硬貨のまい数だけでくらべてはいけません！）。',
        { mode: 'mc', trap: '硬貨のまい数で金額の大小をまちがえる' });
    },
    function () { // T14 [陷阱] 3 個 5 角合共 ＝ 1 元 5 角（滿 10 角進 1 元！）
      return H.mkQ(2, '「5角」硬貨3まいを合わせると、全部で何元何角になりますか？',
        '1元5角', ['15元', '3元5角', '8角'],
        '5角 ＋ 5角 ＋ 5角 ＝ 15角 ＝ 1元5角です！',
        { mode: 'mc', trap: '15角はくり上げて1元5角と書く' });
    },
    function () { // T15 [陷阱] 付 1 元買 6 角糖，應找回多少角？
      var c = H.pick([3, 4, 6, 7, 8]), ch = 10 - c;
      return H.mkQ(2, 'あめ1こは ' + c + ' 角です。ゆいさんは「1元」硬貨を1まい出しました。おつりは何角ですか？',
        ch + ' 角', [(c - 1) + ' 角', '1元 ' + c + ' 角', (10 + c) + ' 角'],
        '1元を10角にかえます：10角 － ' + c + ' 角 ＝ ' + ch + ' 角です！',
        { mode: 'fill', trap: '元から角をひくときは先に10角になおす' });
    },
    function () { // T16 [陷阱] 付 2 個 5 元（共 10 元）買物找回
      var p = H.ri(6, 9), ch = 10 - p;
      return H.mkQ(2, 'ノート1さつは ' + p + ' 元です。はるとさんは【5元硬貨を2まい】出しました。おつりは何元ですか？',
        ch + ' ユアン', [(p - 5) + ' ユアン', (ch + 5) + ' ユアン', p + ' ユアン'],
        '5元2まい ＝ 10元なので、おつりは 10 － ' + p + ' ＝ ' + ch + ' 円です。',
        { mode: 'fill', trap: '複数の硬貨は先に合計金額を求める' });
    },
    function () { // T17 [陷阱] 剛好湊出 8 元（最少需要幾個硬幣？5＋2＋1 ＝ 3 個！）
      return H.mkQ(2, '香港の硬貨でちょうど「8元」をつくるとき、【もっとも少ない】まい数では何まい必要ですか？',
        '3まい（5元、2元、1元を1まいずつ）', ['4まい（2元を4まい）', '8まい（1元を8まい）', '2まい（5元と3元）'],
        '香港に3元硬貨はないため、もっと少なくて 5元 ＋ 2元 ＋ 1元 ＝ 3まいの硬貨を使います！',
        { mode: 'mc', trap: '最小の硬貨まい数でつくる（3元硬貨はない）' });
    },
    function () { // T18 [陷阱] 夠不夠錢買兩件文具？還差幾元？
      var have = 15, p1 = 9, p2 = 8, need = p1 + p2 - have;
      return H.mkQ(2, 'そうたさんは15元持っていて、 ' + p1 + ' 元のペン1本と ' + p2 + ' 元の消しゴム1こを買いたいです。持ってきたお金は足りますか？あと何元足りませんか？',
        '足りません。あと ' + need + ' ユアン', ['足ります。あまりは ' + need + ' ユアン', '足りません。あと3元', 'ぴったり'],
        '9 ＋ 8 ＝ 17元 ＞ 15元 なので、あと 17 － 15 ＝ ' + need + ' 円です。',
        { mode: 'mc', trap: '2つの合計と持っているお金をくらべる' });
    },
    function () { // T19 [高階] 用 1 個 5 元、2 個 2 元、1 個 1 元湊出不同付法
      return H.mkQ(3, '（チャレンジ問題）さいふの中に5元が1まい、2元が3まい、1元が4まい入っています。おつりなしでちょうど「7元」を払うとき、つぎのうち【まちがっている】払い方はどれですか？',
        '5元1まい ＋ 2元2まい',
        ['5元1まい ＋ 2元1まい', '2元3まい ＋ 1元1まい', '5元1まい ＋ 1元2まい'],
        '5元1まい ＋ 2元2まい ＝ 9元です（7元ではありません！）。ほかの3つはちょうど7元になります！',
        { mode: 'mc', trap: 'いろいろな硬貨の組み合わせで決まった金額をつくる' });
    },
    function () { // T20 [高階] 買 2 件相同 4 元物品付 10 元找回（應用題）
      var p = 4, paid = 10, change = paid - p - p;
      return H.mkQ(3, '（ぶんしょうだい）フィッシュボール串1本は ' + p + ' 元です。さくらさんは2本買い、10元硬貨を1まい出しました。おつりは何元ですか？',
        change + ' ユアン', ['6元', '8元', '4元'],
        '2本で 4 ＋ 4 ＝ 8元です。おつりは 10 － 8 ＝ ' + change + ' 円です。',
        { mode: 'word', trap: '同じものを2つ買っておつりを求める' });
    }
  ];

  // =========================================================================
  // 10. MATH-P1-10-CLOCK：幾時正與幾時半（20 種題型，附鐘面 SVG！）
  // =========================================================================
  B.P1['MATH-P1-10-CLOCK'] = [
    function () { // T01 讀「幾時正」（附鐘面 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, '図のとけいを見て、いま何時ですか？',
        h + ' 時ちょうど', [h + ' 時半', '12時ちょうど', (h === 11 ? 10 : h + 1) + ' 時ちょうど'],
        '長いはり（分しん）が12を、短いはり（時しん）が ' + h + 'をさしているので、 ' + h + ' 時ちょうどです。',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, false) });
    },
    function () { // T02 讀「幾時半」（附鐘面 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, '図のとけいを見て、いま何時ですか？',
        h + ' 時半', [h + ' 時ちょうど', (h + 1) + ' 時半', '6時ちょうど'],
        '長いはりが6をさし、短いはりがちょうど ' + h + ' そして ' + (h + 1) + ' のまんなかにあるので、 ' + h + ' 時半です！',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true) });
    },
    function () { // T03 認識時針與分針（短針 vs 長針）
      return H.mkQ(1, 'はりのあるとけいで、「短い」はりと「長い」はりは、それぞれ何といいますか？',
        '短いのが時しん、長いのが分しん', ['短いのが分しん、長いのが時しん', 'どちらも時しんという', '短いのが秒しん、長いのが時しん'],
        'おぼえ方：「短くて太いのが時しん、長くて細いのが分しん」です。', { mode: 'mc' });
    },
    function () { // T04 幾時正時分針指著哪個數字
      return H.mkQ(1, 'とけいが「○時ちょうど」をあらわすとき、分しんはかならずどの数字をさしますか？',
        '12', ['6', '3', '9'],
        'ちょうどの時刻のとき、分しんはかならず真上の12をさします。', { mode: 'fill' });
    },
    function () { // T05 幾時半時分針指著哪個數字
      return H.mkQ(1, 'とけいが「○時半」をあらわすとき、分しんはかならずどの数字をさしますか？',
        '6', ['12', '3', '9'],
        '○時半のとき、分しんはちょうど半周して真下の6をさします。', { mode: 'fill' });
    },
    function () { // T06 12 時正兩針完全重合！（附 SVG）
      return H.mkQ(1, '図を見て、時しんと分しんがぴったり重なっていっしょに「12」をさしています。いま何時ですか？',
        '12時ちょうど', ['12時半', '6時ちょうど', '1時ちょうど'],
        '時しんと分しんがどちらも12をさしているので、12時ちょうどです！',
        { mode: 'mc', svg: H.SVG1.clockHalf(12, false) });
    },
    function () { // T07 6 時正兩針成一直線（附 SVG）
      return H.mkQ(1, '図を見て、分しんが12、時しんが6をさし、2本のはりがまっすぐたてに並んでいます。いま何時ですか？',
        '6時ちょうど', ['12時半', '6時半', '12時ちょうど'],
        '分しんが12をさしているのでちょうどの時刻、時しんが6をさしているので6時ちょうどです。',
        { mode: 'mc', svg: H.SVG1.clockHalf(6, false) });
    },
    function () { // T08 過 1 小時後是幾時（整點）
      var h = H.ri(2, 10);
      return H.mkQ(1, 'いまは ' + h + ' 時ちょうどです。1時間後は何時ですか？',
        (h + 1) + ' 時ちょうど', [h + ' 時半', (h + 2) + ' 時ちょうど', (h - 1) + ' 時ちょうど'],
        h + ' ＋ 1 ＝ ' + (h + 1) + ' 時ちょうどです。', { mode: 'mc' });
    },
    function () { // T09 過 2 小時後是幾時（半點）
      var h = H.ri(1, 9);
      return H.mkQ(1, 'おはなし会は ' + h + ' 時半に始まり、2時間後に終わります。終わる時刻は何時ですか？',
        (h + 2) + ' 時半', [(h + 2) + ' 時ちょうど', (h + 1) + ' 時半', (h + 3) + ' 時半'],
        '2時間たつと、分しんはそのままで、時しんが2つすすみます：' + (h + 2) + ' 時半です。', { mode: 'mc' });
    },
    function () { // T10 整點經過幾小時（如 3 時正至 6 時正）
      var h1 = H.ri(2, 6), dur = H.ri(2, 4), h2 = h1 + dur;
      return H.mkQ(1, '図書館は ' + h1 + ' 時ちょうどから ' + h2 + ' 時ちょうどまであいています。全部で何時間あいていますか？',
        dur + ' 時間', [(dur + 1) + ' 時間', (dur - 1) + ' 時間', h2 + ' 時間'],
        h2 + ' － ' + h1 + ' ＝ ' + dur + ' 時間です。', { mode: 'fill' });
    },
    function () { // T11 過半小時由整點變半點
      var h = H.ri(2, 10);
      return H.mkQ(1, 'いまは ' + h + ' 時ちょうどから、さらに「半時間」たつと何時ですか？',
        h + ' 時半', [(h + 1) + ' 時ちょうど', (h + 1) + ' 時半', (h - 1) + ' 時半'],
        h + ' 時ちょうどから半時間たつと ' + h + ' 時半です。', { mode: 'mc' });
    },
    function () { // T12 讀鐘面作息配對（早上 8 時正上學，附 SVG）
      return H.mkQ(1, '図はけんたさんが朝おくれずに学校へついた時刻です。何時ですか？',
        '8時ちょうど', ['8時半', '12時ちょうど', '9時ちょうど'],
        '分しんが12、時しんが8をさしているので、8時ちょうどです。',
        { mode: 'mc', svg: H.SVG1.clockHalf(8, false) });
    },
    function () { // T13 [陷阱] 幾時半時針在兩數中間——讀「較小」那個數！（附 SVG）
      var h = H.ri(4, 10);
      return H.mkQ(2, '図を見て、短いはりが「' + h + '」と「' + (h + 1) + '」のまんなかにあり、長いはりが6をさしています。いま何時ですか？（まちがえて ' + (h + 1) + ' 時半と読まないように気をつけましょう！）',
        h + ' 時半', [(h + 1) + ' 時半', h + ' 時ちょうど', (h + 1) + ' 時ちょうど'],
        '時しんは ' + h + ' をすぎたばかりで、まだ ' + (h + 1) + 'にとどいていないので、すぐ前にすぎた数を読みます——' + h + ' 時半です！',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true), trap: '○時半の時刻をうしろの大きい数字で読みまちがえる' });
    },
    function () { // T14 [陷阱] 12 時半的鐘面！（短針在 12 和 1 中間，易錯讀成 1 時半！附 SVG）
      return H.mkQ(2, '図を見て、短いはりが「12」と「1」の間にあり、長いはりが6をさしています。いま何時ですか？（よくあるまちがいに注意！）',
        '12時半', ['1時半', '6時ちょうど', '12時ちょうど'],
        '時しんは12をすぎたばかりで1にとどいていないので、「12時半」です（1のほうが小さいからといって1時半と読まないようにしましょう！）。',
        { mode: 'mc', svg: H.SVG1.clockHalf(12, true), trap: '12時半を1時半と読みまちがえる' });
    },
    function () { // T15 [陷阱] 幾時半再過半小時 ＝ 下一個「幾時正」！
      var h = H.ri(3, 10);
      return H.mkQ(2, 'いまは ' + h + ' 時半から、さらに「半時間」たつと何時になりますか？',
        (h + 1) + ' 時ちょうど', [h + ' 時ちょうど', (h + 1) + ' 時半', (h + 2) + ' 時ちょうど'],
        '半時間 ＋ 半時間 ＝ 1時間なので、分しんは6から12へすすみ、ちょうどになります：' + (h + 1) + ' 時ちょうどです！',
        { mode: 'mc', trap: '○時半に半時間をたしてつぎのちょうどの時刻にくり上がる' });
    },
    function () { // T16 [陷阱] 6 時半兩針都在 6 附近（時針已過 6！附 SVG）
      return H.mkQ(2, '図のとけいを見て、長いはりが6をさし、短いはりが6と7の間をさしています。いま何時ですか？',
        '6時半', ['7時半', '6時ちょうど', '12時半'],
        '時しんが6をすぎたところで、分しんが6をさしているので、6時半です。',
        { mode: 'mc', svg: H.SVG1.clockHalf(6, true), trap: '6時半と6時ちょうどをまちがえる' });
    },
    function () { // T17 [陷阱] 倒推 1 小時前（如 1 時正的 1 小時前 ＝ 12 時正！）
      return H.mkQ(2, 'いまは「1時ちょうど」です。【1時間前】は何時ですか？',
        '12時ちょうど', ['0時ちょうど', '2時ちょうど', '11時ちょうど'],
        'とけいの文字ばんの1の1つ前は12なので、1時間前は12時ちょうどです！',
        { mode: 'mc', trap: '1時の1時間前は12をまたいで戻る' });
    },
    function () { // T18 [陷阱] 誰最快到達（用時越少越快／越早到越快）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + 'と' + p[1] + 'は2時ちょうどに同時に公園へ出発し、' + p[0] + 'は2時半につき、' + p[1] + 'は3時ちょうどにつきました。どちらが速く歩きましたか？',
        p[0] + 'のほうが速い', [p[1] + 'のほうが速い', '2人とも同じ速さ', 'くらべられない'],
        p[0] + 'は半時間でつき、' + p[1] + 'は1時間かかりました。早くつく（かかる時間が短い）ほうが速いということです！',
        { mode: 'mc', trap: '早くつくほど速さが速い' });
    },
    function () { // T19 [高階] 跨 12 時推算（11 時半過 2 小時 ＝ 1 時半！）
      return H.mkQ(3, '（ぶんしょうだい）お昼のパーティーは「11時半」に始まり、2時間つづきます。パーティーは何時に終わりますか？',
        '1時半', ['13時ちょうど', '12時半', '2時半'],
        '11時半 → 12時半（1時間後）→ 1時半（2時間後）です！',
        { mode: 'mc', trap: '12時をまたぐとけいのくり返し' });
    },
    function () { // T20 [高階] 鐘面快慢調整（慢了半小時求正確時間，附 SVG）
      var h = H.ri(3, 8);
      return H.mkQ(3, '（チャレンジ問題）図の時計は【30分おくれて】います。今の正しい時刻は何時ですか？',
        (h + 1) + ' 時ちょうど', [h + ' 時ちょうど', (h + 1) + ' 時半', (h - 1) + ' 時半'],
        '時計は ' + h + ' 時半をさしています。30分おくれているので、正しい時刻にするには30分進めます → ' + (h + 1) + ' 時ちょうどです！',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true), trap: 'おくれた時計から正しい時刻を求めるときは針を進める' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ja'];
  B.P1 = B.P1 || {};

  var DOWS = ['日曜日', '月曜日', '火曜日', '水曜日', '木曜日', '金曜日', '土曜日'];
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
      return H.mkQ(1, '1週間は全部で何日ですか？',
        '7日', ['5日', '6日', '10日'],
        '1週間は日曜日から土曜日まで、全部で7日です。', { mode: 'fill' });
    },
    function () { // T02 一年有多少個月
      return H.mkQ(1, '1年は全部で何か月ですか？',
        '12か月', ['10か月', '7か月', '14か月'],
        '1年は1月から12月まで、全部で12か月です。', { mode: 'fill' });
    },
    function () { // T03 明天是星期幾
      var d = H.ri(0, 6), nxt = (d + 1) % 7;
      var wr = [(d + 2) % 7, (d + 6) % 7, d];
      return H.mkQ(1, '今日は' + DOWS[d] + 'です。明日は何曜日ですか？',
        DOWS[nxt], [DOWS[wr[0]], DOWS[wr[1]], DOWS[wr[2]]],
        DOWS[d] + 'の次の日は' + DOWS[nxt] + '。', { mode: 'mc' });
    },
    function () { // T04 昨天是星期幾
      var d = H.ri(0, 6), prev = (d + 6) % 7;
      var wr = [(d + 1) % 7, (d + 5) % 7, d];
      return H.mkQ(1, '今日は' + DOWS[d] + 'です。昨日は何曜日ですか？',
        DOWS[prev], [DOWS[wr[0]], DOWS[wr[1]], DOWS[wr[2]]],
        DOWS[d] + 'の前の日は' + DOWS[prev] + '。', { mode: 'mc' });
    },
    function () { // T05 星期順序（某日之前／之後）
      var d = H.ri(1, 5), before = (d + 6) % 7, after = (d + 1) % 7;
      return H.mkQ(1, '順番に見たとき、' + DOWS[before] + 'と' + DOWS[after] + 'の間にあるのは何曜日ですか？',
        DOWS[d], [DOWS[before], DOWS[after], DOWS[(d + 2) % 7]],
        '順番は' + DOWS[before] + '、' + DOWS[d] + '、' + DOWS[after] + '。', { mode: 'mc' });
    },
    function () { // T06 月份順序（下個月／上個月）
      var m = H.ri(2, 11), askNext = H.ri(0, 1) === 1;
      var ans = askNext ? (m + 1) : (m - 1);
      var w1 = askNext ? (m - 1) : (m + 1);
      var w2 = askNext ? (m === 11 ? 1 : m + 2) : (m === 2 ? 12 : m - 2);
      return H.mkQ(1, m + ' 月の' + (askNext ? '次の月' : '前の月') + 'は何月ですか？',
        ans + ' 月', [w1 + ' 月', w2 + ' 月', m + ' 月'],
        m + ' 月' + (askNext ? 'の後は ' : 'の前は ') + ans + ' 月です。', { mode: 'fill' });
    },
    function () { // T07 認識大月（31 天）
      var bigM = H.pick([1, 3, 5, 7, 8, 10, 12]);
      return H.mkQ(1, bigM + ' 月は大の月です。この月は全部で何日ありますか？',
        '31日', ['30日', '28日', '29日'],
        '1月、3月、5月、7月、8月、10月、12月はすべて大の月で、毎月31日あります。', { mode: 'mc' });
    },
    function () { // T08 認識小月（30 天）
      var smM = H.pick([4, 6, 9, 11]);
      return H.mkQ(1, smM + ' 月は小の月です。この月は全部で何日ありますか？',
        '30日', ['31日', '28日', '29日'],
        '4月、6月、9月、11月はすべて小の月で、毎月30日あります。', { mode: 'mc' });
    },
    function () { // T09 [SVG] 讀月曆：1 日是星期幾
      var m = H.ri(3, 11), sd = H.ri(0, 6);
      var wr = pickOtherDows(sd, 3);
      return H.mkQ(1, '下の ' + m + ' 月のカレンダーを見て、' + m + ' 月1日は何曜日ですか？',
        DOWS[sd], wr,
        'カレンダーから数字の「1」がある列を見つけ、その上を見ると' + DOWS[sd] + '。',
        { mode: 'mc', svg: H.SVG1.miniCal(m + ' 月', sd) });
    },
    function () { // T10 [SVG] 讀月曆：指定日期是星期幾
      var m = H.ri(3, 11), sd = H.ri(0, 6), day = H.ri(5, 14);
      var ansDow = (sd + day - 1) % 7;
      var wr = pickOtherDows(ansDow, 3);
      return H.mkQ(1, '下の ' + m + ' 月のカレンダーを見て、' + m + ' 月 ' + day + ' 日は何曜日ですか？',
        DOWS[ansDow], wr,
        'まず ' + day + ' 日のあるたての列を見つけると、その上は' + DOWS[ansDow] + '。',
        { mode: 'mc', svg: H.SVG1.miniCal(m + ' 月', sd) });
    },
    function () { // T11 [SVG] 讀月曆：第一個星期 X 是幾日
      var m = H.ri(3, 11), sd = H.ri(0, 6), targetDow = H.ri(0, 6);
      var firstDay = 1 + ((targetDow - sd + 7) % 7);
      return H.mkQ(1, '下の ' + m + ' 月のカレンダーで、この月の最初の' + DOWS[targetDow] + 'は何日ですか？',
        firstDay + ' 日', [(firstDay + 7) + ' 日', (firstDay + 1) + ' 日', (firstDay === 1 ? 2 : firstDay - 1) + ' 日'],
        'カレンダーの' + DOWS[targetDow] + 'の列の一番上の日付を見ると、 ' + firstDay + ' 日です。',
        { mode: 'fill', svg: H.SVG1.miniCal(m + ' 月', sd) });
    },
    function () { // T12 兩星期／一星期零幾天共多少天
      var extra = H.ri(1, 5), tot = 7 + extra;
      return H.mkQ(1, '休み時間のてんじ会は1週間とあと ' + extra + ' 日開かれました。全部で何日ですか？',
        tot + ' 日', [(extra + 5) + ' 日', (tot + 1) + ' 日', (tot - 1) + ' 日'],
        '1週間 ＝ 7日なので、7 ＋ ' + extra + ' ＝ ' + tot + ' 日です。', { mode: 'fill' });
    },
    function () { // T13 [SVG][陷阱] 下星期同一天加 7 天（非加 6 或 10！）
      var m = H.ri(3, 10), sd = H.ri(0, 6), d1 = H.ri(2, 7);
      var dow = (sd + d1 - 1) % 7, d2 = d1 + 7;
      return H.mkQ(2, '下のカレンダーで、' + m + ' 月 ' + d1 + ' 日は' + DOWS[dow] + 'です。次の' + DOWS[dow] + 'は ' + m + ' 月何日ですか？',
        d2 + ' 日', [(d1 + 6) + ' 日', (d1 + 8) + ' 日', (d1 + 10) + ' 日'],
        '1週間たつごとに7日たします：' + d1 + ' ＋ 7 ＝ ' + d2 + ' 日です（6や10をまちがえてたさないように！）。',
        { mode: 'fill', trap: '次の週を求めるときに6日や10日をまちがえてたしてしまう', svg: H.SVG1.miniCal(m + ' 月', sd) });
    },
    function () { // T14 [陷阱] 昨天是星期 X，問明天是星期幾（跨過今天！）
      var yest = H.ri(0, 6), today = (yest + 1) % 7, tom = (yest + 2) % 7;
      return H.mkQ(2, '【昨日】は' + DOWS[yest] + 'です。【明日】は何曜日ですか？',
        DOWS[tom], [DOWS[today], DOWS[(yest + 3) % 7], DOWS[(yest + 6) % 7]],
        '昨日は' + DOWS[yest] + ' → 今日は' + DOWS[today] + ' → 明日は' + DOWS[tom] + '（1日だけたして今日を答えないように！）。',
        { mode: 'mc', trap: '昨日から明日を聞く問題で今日を飛ばしてしまう' });
    },
    function () { // T15 [陷阱] 明天是星期 X，問昨天是星期幾
      var tom = H.ri(0, 6), today = (tom + 6) % 7, yest = (tom + 5) % 7;
      return H.mkQ(2, '【明日】は' + DOWS[tom] + 'です。【昨日】は何曜日ですか？',
        DOWS[yest], [DOWS[today], DOWS[(tom + 1) % 7], DOWS[(tom + 4) % 7]],
        '明日は' + DOWS[tom] + ' → 今日は' + DOWS[today] + ' → 昨日は' + DOWS[yest] + '（2日前に戻って数えます！）。',
        { mode: 'mc', trap: '明日から昨日を聞く問題で1日しか戻らない' });
    },
    function () { // T16 [陷阱] 二月天數特別少（平年 28 天／閏年 29 天）
      var isLeap = H.ri(0, 1) === 1;
      return H.mkQ(2, (isLeap ? 'うるう年' : '平年') + 'の2月は何日ありますか？',
        (isLeap ? '29日' : '28日'), [(isLeap ? '28日' : '29日'), '30日', '31日'],
        '2月は一番短い月で、平年は28日、うるう年は29日あります（30日ではありません！）。',
        { mode: 'mc', trap: '2月が30日だと思い込む、または平年とうるう年を混同する' });
    },
    function () { // T17 [陷阱] 連續活動日數包含第一天（植樹／頭尾計算）
      var sd = H.ri(1, 3), dur = H.ri(3, 4), endDow = (sd + dur - 1) % 7;
      var name = H.pick(H.NAMES);
      return H.mkQ(2, name + '予定は' + DOWS[sd] + 'から始めて（' + DOWS[sd] + 'もふくみます）、続けて水泳に ' + dur + ' 日間行きます。最後の日は何曜日ですか？',
        DOWS[endDow], [DOWS[(sd + dur) % 7], DOWS[(sd + dur - 2 + 7) % 7], DOWS[(sd + dur + 1) % 7]],
        '予定は' + DOWS[sd] + 'を1日目として1日ずつ ' + dur + ' 日分を数えると、最後の日は' + DOWS[endDow] + 'です（まちがえてそのまま ' + dur + '！）。',
        { mode: 'mc', trap: '連続した日数を数えるときに1日目をふくめ忘れる' });
    },
    function () { // T18 [陷阱] 跨年月份（12 月的下個月是 1 月；1 月的上個月是 12 月）
      var askDec = H.ri(0, 1) === 1;
      if (askDec) {
        return H.mkQ(2, '12月の次の月は何月ですか？',
          '1月', ['13月', '11月', '2月'],
          '1年は12か月しかないので、12月の次は新しい年の1月になります（13月はありません！）。',
          { mode: 'mc', trap: '12月の次をまちがえて13月と答えてしまう' });
      }
      return H.mkQ(2, '1月の前の月は何月ですか？',
        '12月', ['0月', '2月', '11月'],
        '1月の前は前の年の12月です（0月はありません！）。',
        { mode: 'mc', trap: '1月の前をまちがえて0月と答えてしまう' });
    },
    function () { // T19 [高階][SVG] 一個 31 天的月份最多有幾個某星期？
      var m = H.pick([1, 3, 5, 7, 8, 10]), sd = H.ri(0, 6);
      var askFive = H.ri(0, 1) === 1;
      var target = askFive ? sd : (sd + 4) % 7;
      var ans = askFive ? '5' : '4';
      return H.mkQ(3, m + ' 月は全部で31日あり、1日は' + DOWS[sd] + 'です（下の図を見てください）。この ' + m + ' 月には全部で何回の' + DOWS[target] + '？',
        ans, [askFive ? '4' : '5', '3回', '6'],
        '1日から7日ずつたして考えると、1日、8日、15日、22日、29日はすべて' + DOWS[sd] + '（全部で5回）で、' + DOWS[(sd + 4) % 7] + 'は5日、12日、19日、26日（全部で4回）になります。',
        { mode: 'mc', trap: '発展：カレンダー1か月分の計算（29・30・31日に5回目が出ること）', svg: H.SVG1.miniCal(m + ' 月', sd) });
    },
    function () { // T20 [高階] 後天／大前天兩步星期推算
      var d = H.ri(0, 6), k = H.ri(3, 4);
      var today = (d + 5) % 7; // 後天是 d → 今天是 d-2
      var ans = (today + k) % 7;
      var wr = pickOtherDows(ans, 3);
      return H.mkQ(3, '【あさって】は' + DOWS[d] + 'です。【今日】からさらに ' + k + ' 日後は何曜日ですか？',
        DOWS[ans], wr,
        'あさっては' + DOWS[d] + ' → まず2日戻ると今日は' + DOWS[today] + 'になり、さらに ' + k + ' 日たすと' + DOWS[ans] + '！',
        { mode: 'mc', trap: '先に「今日」を求めずにあさってから直接数えてしまう' });
    }
  ];

  // =========================================================================
  // 12. MATH-P1-12-SOLIDS：立體圖形（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-12-SOLIDS'] = [
    function () { // T01 [SVG] 辨認角柱
      return H.mkQ(1, '下の図は何という立体ですか？',
        '角柱', ['円柱', '角錐', '球'],
        '上下2つの底面が同じ形・同じ大きさで、側面が平らな四角形になっているので、これは角柱です。',
        { mode: 'mc', svg: H.SVG1.solidFig('prism') });
    },
    function () { // T02 [SVG] 辨認圓柱
      return H.mkQ(1, '下の図は何という立体ですか？',
        '円柱', ['角柱', '円錐', '球'],
        '上下2つの底面が同じ大きさの円で、側面が曲面になっているので、これは円柱です。',
        { mode: 'mc', svg: H.SVG1.solidFig('cylinder') });
    },
    function () { // T03 [SVG] 辨認角錐
      return H.mkQ(1, '下の図は何という立体ですか？',
        '角錐', ['角柱', '円錐', '円柱'],
        'とがった頂点が1つあり、すべての面が平面（側面は三角形）なので、これは角錐です。',
        { mode: 'mc', svg: H.SVG1.solidFig('pyramid') });
    },
    function () { // T04 [SVG] 辨認圓錐
      return H.mkQ(1, '下の図は何という立体ですか？',
        '円錐', ['角錐', '円柱', '球'],
        'とがった頂点が1つ、円の底面が1つあり、側面が曲がった面になっているので、これは円錐です。',
        { mode: 'mc', svg: H.SVG1.solidFig('cone') });
    },
    function () { // T05 [SVG] 辨認球體
      return H.mkQ(1, '下の図は何という立体ですか？',
        '球', ['円柱', '円錐', '角柱'],
        '表面がすべてなめらかな曲面で、平面もとがった頂点もないので、これは球です。',
        { mode: 'mc', svg: H.SVG1.solidFig('sphere') });
    },
    function () { // T06 生活實物：球體
      var obj = H.pick(['バスケットボール', 'ピンポン玉', 'フットボール', 'ビー玉']);
      return H.mkQ(1, '「' + obj + '」の形にいちばん近い立体はどれですか？',
        '球', ['円柱', '円錐', '角柱'],
        obj + 'まんまるで、球です。', { mode: 'mc' });
    },
    function () { // T07 生活實物：圓柱
      var obj = H.pick(['ジュースの缶', 'トイレットペーパー', '筒形のポテトチップスの缶', '丸い乾電池']);
      return H.mkQ(1, '「' + obj + '」の形にいちばん近い立体はどれですか？',
        '円柱', ['角柱', '円錐', '球'],
        obj + '上と下がまるい平らな面で、真ん中が曲がった面になっているので、円柱です。', { mode: 'mc' });
    },
    function () { // T08 生活實物：角柱
      var obj = H.pick(['箱入りティッシュ', 'くつの箱', 'ルービックキューブ', '直方体のレンガ']);
      return H.mkQ(1, '「' + obj + '」の形にいちばん近い立体はどれですか？',
        '角柱', ['円柱', '角錐', '円錐'],
        obj + 'すべて平らな面で、上下の底面が同じ形なので、角柱です。', { mode: 'mc' });
    },
    function () { // T09 生活實物：圓錐
      var obj = H.pick(['アイスクリームのコーン', '誕生日のとんがり帽子', '道路の三角コーン', 'クリスマスツリーのとんがり帽子']);
      return H.mkQ(1, '「' + obj + '」の形にいちばん近い立体はどれですか？',
        '円錐', ['角錐', '円柱', '球'],
        obj + '底がまるくて、先がとがっているので、円錐です。', { mode: 'mc' });
    },
    function () { // T10 最容易向任意方向滾動的立體
      return H.mkQ(1, '平らな机の上でそっと押したとき、【どの向きにも】いちばん転がりやすい立体はどれですか？',
        '球', ['角柱', '角錐', '立方体'],
        '球はすべて曲がった面でできていて、平らな面がないため、どの方向にもいちばん転がりやすいです。', { mode: 'mc' });
    },
    function () { // T11 全都是平面的立體
      var pickPrism = H.ri(0, 1) === 1;
      var ans = pickPrism ? '角柱' : '角錐';
      return H.mkQ(1, '次のうち、【すべて平らな面】でできていて、曲がった面がまったくない立体はどれですか？',
        ans, ['円柱', '円錐', '球'],
        ans + 'すべての面が平らな面です。円柱・円錐・球には曲がった面があります。', { mode: 'mc' });
    },
    function () { // T12 圓柱有多少個平面
      return H.mkQ(1, '1つの円柱には、【平らな面】がいくつありますか？',
        '2 枚', ['1 枚', '0個', '3回'],
        '円柱には上と下の合わせて2個のまるい平らな面があり、真ん中は1個の曲がった面です。', { mode: 'fill' });
    },
    function () { // T13 [SVG][陷阱] 圓柱既可疊起又可滾動
      return H.mkQ(2, '下の図の「円柱」について、【正しい】説明はどれですか？',
        '平らな面を下にして安定して積み重ねることができ、曲がった面を横にして転がすことができる',
        ['まったく転がすことができず、積み重ねることしかできない', '転がすことしかできず、絶対に安定して立たせることができない', 'とがった頂点が1つある'],
        '円柱には2個の平らな面と1個の曲がった面があります。立てれば高く積めて、横に倒せば転がります！',
        { mode: 'mc', trap: '円柱は転がすことしかできない、または積むことしかできないと思い込んでいる', svg: H.SVG1.solidFig('cylinder') });
    },
    function () { // T14 [SVG][陷阱] 角錐 vs 圓錐分別
      return H.mkQ(2, '角錐と円錐にはどちらもとがった頂点が1つありますが、【曲がった面がまったくない】立体はどちらですか？',
        '角錐', ['円錐', 'どちらも曲がった面がない', 'どちらも曲がった面がある'],
        '角錐の側面と底面はすべて平らな面ですが、円錐の側面は曲がった面です！',
        { mode: 'mc', trap: '角錐と円錐に曲がった面があるかどうかを混同している', svg: H.SVG1.solidFig('pyramid') });
    },
    function () { // T15 [SVG][陷阱] 立體斜放／倒轉仍是原來的立體
      var pair = H.pick([
        ['円錐', 'cone', 'アイスクリームのコーン（円錐）のとがった先を下にしてさかさまに持つと'],
        ['円柱', 'cylinder', 'ジュースの缶（円柱）を机の上に横向きに寝かせて置くと'],
        ['角柱', 'prism', '箱入りティッシュ（角柱）を縦に立てて置くと']
      ]);
      var others = ['角柱', '円柱', '円錐', '球'].filter(function (x) { return x !== pair[0]; });
      return H.mkQ(2, pair[2] + '、それはいまどの立体になりますか？',
        pair[0], others,
        '置く向きを変えても立体の形は変わらないので、そのまま' + pair[0] + '！',
        { mode: 'mc', trap: '置く向きが変わると立体の種類も変わると誤解している', svg: H.SVG1.solidFig(pair[1]) });
    },
    function () { // T16 [陷阱] 球體有多少個平面？（0 個！）
      return H.mkQ(2, '1つの球には、【平らな面】がいくつありますか？',
        '0個', ['1 枚', '2 枚', '4'],
        '球の表面はすべて曲がった面で、平らな面は1つもないので、平らな面の数は0個です！',
        { mode: 'mc', trap: '球の1個の曲がった面を1個の平らな面と間違えている' });
    },
    function () { // T17 [陷阱] 疊高塔最底層哪一種不能穩穩承托？
      return H.mkQ(2, '積み木を高く積むとき、上にほかの積み木をのせるためにいちばん下に置くのに【最も向いていない】立体はどれですか？',
        '球', ['立方体（角柱）', '直方体（角柱）', '立てた円柱'],
        '球には平らな面がないので、いちばん下に置くと転がってしまい、上の積み木をしっかり支えられません！',
        { mode: 'mc', trap: '支える面が平らな面でなければならないことを考えていない' });
    },
    function () { // T18 [陷阱] 圓柱和圓錐的共同特徵
      return H.mkQ(2, '「円柱」と「円錐」には、どのような共通点がありますか？',
        'どちらもまるい底面と曲がった面がある',
        ['どちらもとがった頂点がある', 'どちらも2個の平らな面がある', 'どちらもすべて平らな面でできている'],
        '円柱と円錐にはどちらも曲がった面とまるい平らな底面があります（円柱にはまるい底面が2個あり頂点はなく、円錐にはまるい底面が1個とがった頂点が1つあります）。',
        { mode: 'mc', trap: '柱体と錐体の共通する特徴を混同している' });
    },
    function () { // T19 [高階] 組合模型中點數「有曲面」的立體（過濾干擾項！）
      var nPrism = H.ri(3, 6), nPyr = H.ri(1, 3), nCyl = H.ri(2, 5), nCone = H.ri(1, 4), nSph = H.ri(1, 3);
      var curved = nCyl + nCone + nSph;
      var tot = nPrism + nPyr + curved;
      var name = H.pick(H.NAMES);
      return H.mkQ(3, name + 'は ' + nPrism + ' 個の角柱、' + nPyr + ' 個の角錐、' + nCyl + ' 個の円柱、' + nCone + ' 個の円錐と ' + nSph + ' 個の球を使ってお城を作りました。そのうち【曲がった面がある】立体は全部で何個ありますか？',
        curved + ' 一つ', [tot + ' 一つ', (nCyl + nSph) + ' 一つ', (nPrism + nPyr) + ' 一つ'],
        '曲がった面があるのは円柱・円錐・球です：' + nCyl + ' ＋ ' + nCone + ' ＋ ' + nSph + ' ＝ ' + curved + ' 個（角柱と角錐はすべて平らな面なので数えません！）。',
        { mode: 'fill', trap: '発展的な分類・抽出：円錐の数え忘れ、または角柱・角錐の誤算入' });
    },
    function () { // T20 [高階] 蒙眼摸立體推理（三維特徵配對）
      var riddles = [
        { clue: 'とがった頂点が1つあり、底面は平らな丸い形で、側面は曲がっています', ans: '円錐', wr: ['角錐', '円柱', '球'] },
        { clue: 'とがった頂点はなく、同じ大きさの丸い平らな面が2つあり、横に寝かせると転がります', ans: '円柱', wr: ['円錐', '角柱', '球'] },
        { clue: 'とがった頂点が1つあり、さわるとすべて平らな面で、曲がった面はまったくありません', ans: '角錐', wr: ['円錐', '角柱', '円柱'] }
      ];
      var r = H.pick(riddles);
      return H.mkQ(3, 'ふしぎな箱の中に立体が1つ入っています。けんたが箱に手を入れてさわったあと、「' + r.clue + '。」と言いました。この立体は何ですか？',
        r.ans, r.wr,
        '手がかり「' + r.clue + '」から考えると、これはかならず' + r.ans + '！',
        { mode: 'mc', trap: '発展的な総合特徴推論' });
    }
  ];

  // =========================================================================
  // 13. MATH-P1-13-SHAPES2D：平面圖形（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-13-SHAPES2D'] = [
    function () { // T01 [SVG] 辨認三角形
      return H.mkQ(1, '下の図は何という平面図形ですか？',
        '三角形', ['四角形', '五角形', '円'],
        'この図形は3本の直線で囲まれていて、角が3つあるので、三角形です。',
        { mode: 'mc', svg: H.SVG1.shape2D('tri') });
    },
    function () { // T02 [SVG] 辨認四邊形
      return H.mkQ(1, '下の図は何という平面図形ですか？',
        '四角形', ['三角形', '五角形', '六角形'],
        'この図形は4本の直線で囲まれているので、四角形です。',
        { mode: 'mc', svg: H.SVG1.shape2D('quad') });
    },
    function () { // T03 [SVG] 辨認五邊形
      return H.mkQ(1, 'まっすぐな辺の数を数えましょう。下の図は何という平面図形ですか？',
        '五角形', ['四角形', '六角形', '三角形'],
        'まっすぐな辺が5本あるので、五角形です。',
        { mode: 'mc', svg: H.SVG1.shape2D('pent') });
    },
    function () { // T04 [SVG] 辨認六邊形
      return H.mkQ(1, 'まっすぐな辺の数を数えましょう。下の図は何という平面図形ですか？',
        '六角形', ['五角形', '四角形', '三角形'],
        'まっすぐな辺が6本あるので、六角形です。',
        { mode: 'mc', svg: H.SVG1.shape2D('hex') });
    },
    function () { // T05 [SVG] 辨認圓形
      return H.mkQ(1, '下の図は何という平面図形ですか？',
        '円', ['球', '三角形', '四角形'],
        'これは平面の円です（注意：球は立体で、平面のものが円です）。',
        { mode: 'mc', svg: H.SVG1.shape2D('circle') });
    },
    function () { // T06 多邊形有幾條直邊
      var p = H.pick([['三角形', 3], ['四角形', 4], ['五角形', 5], ['六角形', 6]]);
      var wr = [3, 4, 5, 6].filter(function (n) { return n !== p[1]; }).map(function (n) { return n + ' 本'; });
      return H.mkQ(1, '1つの' + p[0] + 'にはまっすぐな辺が何本ありますか？',
        p[1] + ' 本', wr,
        p[0] + 'は ' + p[1] + ' 本のまっすぐな辺で囲まれています。', { mode: 'fill' });
    },
    function () { // T07 由邊數定形狀名稱
      var p = H.pick([['三角形', 3], ['四角形', 4], ['五角形', 5], ['六角形', 6]]);
      var wr = ['三角形', '四角形', '五角形', '六角形'].filter(function (s) { return s !== p[0]; });
      return H.mkQ(1, '閉じた平面図形がちょうど ' + p[1] + ' 本の直線で囲まれているとき、それは何という図形ですか？',
        p[0], wr,
        'は ' + p[1] + ' 本の直線で囲まれた閉じた図形は' + p[0] + '。', { mode: 'mc' });
    },
    function () { // T08 圓形有多少條直邊
      return H.mkQ(1, '1つの円には【まっすぐな辺】が何本ありますか？',
        '0本', ['1本', '2本', '4本'],
        '円は1本の閉じた曲線だけで囲まれていて、まっすぐな辺はありません（0本）。', { mode: 'fill' });
    },
    function () { // T09 生活物件平面形狀配對
      var items = [
        ['ICカードの表面', '四角形', ['三角形', '円', '五角形']],
        ['1円玉の表面', '円', ['四角形', '三角形', '六角形']],
        ['三角定規の表面', '三角形', ['四角形', '円', '五角形']],
        ['ハチの巣の1つ1つの部屋', '六角形', ['四角形', '三角形', '円']]
      ];
      var it = H.pick(items);
      return H.mkQ(1, '「' + it[0] + '」の形は何ですか？',
        it[1], it[2],
        it[0] + 'の形は' + it[1] + '。', { mode: 'mc' });
    },
    function () { // T10 飲管圍多邊形
      var n = H.pick([3, 4, 5, 6]);
      var map = { 3: '三角形', 4: '四角形', 5: '五角形', 6: '六角形' };
      var wr = ['三角形', '四角形', '五角形', '六角形'].filter(function (s) { return s !== map[n]; });
      return H.mkQ(1, '全部で ' + n + ' 本のまっすぐなストローの端と端をつなげて閉じた図形を作ると、何という形ができますか？',
        map[n], wr,
        n + ' 本のまっすぐなストローは ' + n + ' 本のまっすぐな辺になるので、作れる形は' + map[n] + '。', { mode: 'mc' });
    },
    function () { // T11 釘板橡筋數頂點（角）
      var p = H.pick([['三角形', 3], ['五角形', 5], ['六角形', 6]]);
      var wr = [3, 4, 5, 6].filter(function (x) { return x !== p[1]; }).map(function (x) { return x + ' 個'; });
      return H.mkQ(1, 'くぎ板に輪ゴムをかけて1つの' + p[0] + 'を作りました。この図形には角が全部でいくつありますか？',
        p[1] + ' 個', wr,
        p[0] + 'はい ' + p[1] + ' 本の辺と ' + p[1] + ' つの角があります。', { mode: 'fill' });
    },
    function () { // T12 區分平面圖形與立體圖形
      var ans = H.pick(['五角形', '六角形', '三角形', '円']);
      return H.mkQ(1, '次のうち、【平面図形】（立体ではないもの）はどれですか？',
        ans, ['球', '円柱', '角錐'],
        ans + 'は平面図形です。球・円柱・角錐はすべて立体図形です。', { mode: 'mc' });
    },
    function () { // T13 [SVG][陷阱] 用立體底面印出平面圖形
      var cases = [
        ['円柱', 'cylinder', '円', ['三角形', '四角形', '五角形']],
        ['円錐', 'cone', '円', ['三角形', '四角形', '六角形']],
        ['直方体（四角柱）', 'prism', '四角形', ['円', '三角形', '五角形']]
      ];
      var c = H.pick(cases);
      return H.mkQ(2, '1つの「' + c[0] + '」の平らな底面にインクをつけて白い紙に押すと、どのような平面図形がうつりますか？',
        c[2], c[3],
        c[0] + 'の底面は' + c[2] + 'なので、うつる図形は' + c[2] + '！',
        { mode: 'mc', trap: '立体の名前と底面の平面図形の形を混同している', svg: H.SVG1.solidFig(c[1]) });
    },
    function () { // T14 [陷阱] 旋轉圖形形狀不變
      return H.mkQ(2, '1つの正方形をななめに回転させて置きました（角が上を向いています）。これはいまでも四角形ですか？',
        'はい、いまでも正方形（そして四角形）です',
        ['いいえ、三角形になりました', 'いいえ、五角形になりました', 'いいえ、円になりました'],
        '図形を回転させても辺の数や形は変わらないので、いまでも正方形／四角形です！',
        { mode: 'mc', trap: '正方形をななめに置くと正方形／四角形ではなくなると誤解している' });
    },
    function () { // T15 [陷阱] 沒有封閉（有缺口）不算多邊形
      return H.mkQ(2, 'さくらは4本の直線をかきましたが、そのうち2本の線がつながっていません（すき間があいています）。この図形は四角形ですか？',
        'いいえ、閉じていないからです',
        ['はい、4本の直線があるからです', 'はい、まっすぐな辺があるからです', 'はい、五角形だからです'],
        '多角形は直線が【端と端でつながって完全に閉じて】できている必要があり、すき間があると四角形にはなりません！',
        { mode: 'mc', trap: '多角形は閉じていなければならないという条件を見落としている' });
    },
    function () { // T16 [陷阱] 含曲線邊不算三角形／多邊形
      return H.mkQ(2, 'ピザの1切れの形は、「2本の直線と1本の曲線」で囲まれています（おうぎ形）。これは三角形ですか？',
        'いいえ、三角形はすべて直線で囲まれていなければならないからです',
        ['はい、ちょうど3本の辺があるからです', 'はい、四角形です', 'はい、とがった角があるからです'],
        '三角形の3本の辺は【すべて直線】でなければなりません。曲線があると三角形ではありません！',
        { mode: 'mc', trap: '多角形の辺はすべて直線でなければならないことの見落とし' });
    },
    function () { // T17 [陷阱] 兩個正方形拼在一起變什麼形？
      return H.mkQ(2, '同じ大きさの正方形を2つ、すきまなく横に並べてつなげると、外側の形はどんな図形になりますか？',
        '長方形（四角形）', ['八角形', '六角形', '三角形'],
        '2つの正方形を並べても、まわりの辺は4本のままなので、長方形（四角形）になり、八角形にはなりません！',
        { mode: 'mc', trap: '辺の数を足して八角形と誤答' });
    },
    function () { // T18 [陷阱] 香港集合包容概念：正方形與長方形均屬四邊形
      return H.mkQ(2, '小学校の算数の分類では、次のうち【正しい】ものはどれですか？',
        '正方形も長方形も、どちらも四角形にふくまれる',
        ['長方形だけが四角形で、正方形は四角形ではない', '正方形だけが四角形で、長方形は四角形ではない', '正方形、長方形、円はすべて四角形にふくまれる'],
        '4本の直線で囲まれた図形はすべて四角形なので、正方形も長方形も四角形にふくまれます！',
        { mode: 'mc', trap: '正方形も長方形も四角形であることの見落とし' });
    },
    function () { // T19 [高階] 長方形紙剪去 1 隻角變成五邊形！
      return H.mkQ(3, '長方形のおりがみには、もともと4つの角があります。直線にそって【1つの角を切り落とす】と、残った大きい方の紙はどんな図形になりますか？',
        '五角形', ['三角形', '四角形', '六角形'],
        '1つの角を切り落とすと新しい辺が1本ふえて、もともとの4本から5本の辺になるため、五角形になります！',
        { mode: 'mc', trap: '図形の想像ミス：1つの角を切ると3つの角が残って三角形になると思い込む' });
    },
    function () { // T20 [高階] 數組合隱藏圖形（2 小拼 1 大 ＝ 3 個）
      var isSq = H.ri(0, 1) === 1;
      if (isSq) {
        return H.mkQ(3, '同じ小さい正方形を2つすきまなく並べて「日」の字（左右に1つずつ）をかきました。図の中には、四角形が【全部で】いくつありますか？',
          '3回', ['2 枚', '4', '1 枚'],
          '左の小さい正方形1つ ＋ 右の小さい正方形1つ ＋ 全体を合わせた大きい長方形1つ ＝ 全部で3個の四角形です！',
          { mode: 'fill', trap: '組み合わせ図形の数え忘れ：全体を合わせた大きい四角形の数えもれ' });
      }
      return H.mkQ(3, '大きな三角形のちょう点から底辺へまっすぐな線を1本引いて、左右2つの小さな三角形に分けました。図の中には、三角形が【全部で】いくつありますか？',
        '3回', ['2 枚', '4', '1 枚'],
        '左の小さい三角形1つ ＋ 右の小さい三角形1つ ＋ 全体の大きい三角形1つ ＝ 全部で3個の三角形です！',
        { mode: 'fill', trap: '組み合わせ図形の数え忘れ：全体の大きい三角形の数えもれ' });
    }
  ];

  // =========================================================================
  // 14. MATH-P1-14-LINES：直線與曲線（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-14-LINES'] = [
    function () { // T01 [SVG] 辨認直線
      return H.mkQ(1, '下の図にかかれているのは何という線ですか？',
        '直線', ['曲線', '円', '角錐'],
        'この線は曲がらずにまっすぐなので、直線です。',
        { mode: 'mc', svg: H.SVG1.lineFig('straight') });
    },
    function () { // T02 [SVG] 辨認曲線
      return H.mkQ(1, '下の図にかかれているのは何という線ですか？',
        '曲線', ['直線', '正方形', '三角形'],
        'この線は曲がっているので、曲線です。',
        { mode: 'mc', svg: H.SVG1.lineFig('curve') });
    },
    function () { // T03 [SVG] 同時有直線和曲線的圖形
      return H.mkQ(1, '下の半円のまわりの線を見てみましょう。どんな線でできていますか？',
        '直線と曲線の両方がある', ['直線だけ', '曲線だけ', '線はない'],
        '半円の下の部分は直線で、上のふくらんだ部分は曲線なので、直線と曲線の両方があります。',
        { mode: 'mc', svg: H.SVG1.lineFig('both') });
    },
    function () { // T04 畫直線的文具
      return H.mkQ(1, 'ノートにまっすぐな直線を引くとき、次のどの文房具を使うとよいですか？',
        'じょうぎ', ['丸いコイン', '消しゴム', '鉛筆けずり'],
        'じょうぎのまっすぐなふちを使うと、きれいな直線を引くことができます。', { mode: 'mc' });
    },
    function () { // T05 生活物件找直線
      var straightObj = H.pick(['本のまっすぐなふち', '黒板のまっすぐなふち', 'ピンと張ったくつひも', 'ドアわくのふち']);
      return H.mkQ(1, '身のまわりにあるもののうち、【直線】にいちばん近いものはどれですか？',
        straightObj, ['空の虹', '丸いフラフープ', '曲がったバナナの輪かく'],
        straightObj + 'は曲がらずにまっすぐなので、直線の例です。', { mode: 'mc' });
    },
    function () { // T06 生活物件找曲線
      var curveObj = H.pick(['空の虹', '丸いフラフープ', '波打つリボン', 'バナナのふち']);
      return H.mkQ(1, '身のまわりにあるもののうち、【曲線】にいちばん近いものはどれですか？',
        curveObj, ['じょうぎのふち', '算数の教科書のふち', 'ピンと引っぱった輪ゴム'],
        curveObj + 'は曲がっているので、曲線です。', { mode: 'mc' });
    },
    function () { // T07 圓形只有曲線
      return H.mkQ(1, '「円」のまわりの線は、どんな線でできていますか？',
        '曲線だけ', ['直線だけ', '直線と曲線の両方がある', '4本の直線だけ'],
        '円は1本のなめらかな曲線で囲まれていて、直線はありません。', { mode: 'mc' });
    },
    function () { // T08 三角形／正方形／長方形只有直線
      var shape = H.pick(['三角形', '正方形', '長方形', '五角形']);
      return H.mkQ(1, '「' + shape + '」のまわりの線は、どんな線でできていますか？',
        '直線だけ', ['曲線だけ', '直線と曲線の両方がある', '直線はない'],
        shape + 'の辺はすべて直線です。', { mode: 'mc' });
    },
    function () { // T09 大楷字母只有直線
      var ch = H.pick(['A', 'E', 'F', 'H', 'L', 'T', 'Z']);
      return H.mkQ(1, '活字体のアルファベットの大文字「' + ch + '」は、どんな線でできていますか？',
        '直線だけ', ['曲線だけ', '直線と曲線の両方がある', '円だけ'],
        '文字 ' + ch + ' の線はすべてまっすぐな直線です。', { mode: 'mc' });
    },
    function () { // T10 大楷字母只有曲線
      var ch = H.pick(['C', 'O', 'S']);
      return H.mkQ(1, '活字体のアルファベットの大文字「' + ch + '」は、どんな線でできていますか？',
        '曲線だけ', ['直線だけ', '直線と曲線の両方がある', '2本の直線だけ'],
        '文字 ' + ch + ' は全体が曲がっていて、曲線だけでできています。', { mode: 'mc' });
    },
    function () { // T11 阿拉伯數字線條分類
      var isCur = H.ri(0, 1) === 1;
      var num = isCur ? H.pick(['0', '3', '8']) : H.pick(['1', '4', '7']);
      return H.mkQ(1, 'ふつうの数字の「' + num + '」は、どんな線でできていますか？',
        isCur ? '曲線だけ' : '直線だけ',
        [isCur ? '直線だけ' : '曲線だけ', '直線と曲線の両方がある', 'どの線もない'],
        '数字の ' + num + (isCur ? ' はすべて曲がった曲線です。' : ' はすべてまっすぐな直線です。'), { mode: 'mc' });
    },
    function () { // T12 兩點間直線最短
      var name = H.pick(H.NAMES);
      return H.mkQ(1, name + '家から学校まで行く道が2つあります。Aの道は【直線】、Bの道は曲がりくねった【曲線】です。どちらの道の方が短いですか？',
        'Aの道（直線の方が短い）', ['Bの道（曲線の方が短い）', '2つの道は同じ長さ', 'くらべられない'],
        '2つの点の間では、直線の長さがいちばん短くなります！', { mode: 'mc' });
    },
    function () { // T13 [SVG][陷阱] 斜放的線仍是直線！
      return H.mkQ(2, '下の図の線はななめになっています（横向きでも縦向きでもありません）。これはどの種類の線ですか？',
        '直線', ['曲線', '半分が直線で半分が曲線', '円弧の線'],
        '線そのものが曲がらずにまっすぐであれば、横向きでも、縦向きでも、ななめでも【直線】です！',
        { mode: 'mc', trap: 'ななめの線を直線ではないと誤解', svg: H.SVG1.lineFig('straight') });
    },
    function () { // T14 [陷阱] 同時有直線和曲線的大楷字母
      var ch = H.pick(['B', 'D', 'P', 'R']);
      return H.mkQ(2, '活字体のアルファベットの大文字「' + ch + '」は、どんな線でできていますか？',
        '直線と曲線の両方がある', ['曲線だけ', '直線だけ', '1本の直線だけ'],
        '文字 ' + ch + ' 左側にはまっすぐな直線、右側には曲がった曲線があり、両方あります！',
        { mode: 'mc', trap: '直線の部分を見落とし、曲線だけと誤答' });
    },
    function () { // T15 [陷阱] 折線（Z 字形／閃電形）全部都是直線！
      return H.mkQ(2, 'さくらさんは、じょうぎを使っていなずまのような「Z」の形の折れ線をかきました。この図形には曲線がふくまれていますか？',
        'ふくまれていない、すべて直線である', ['ふくまれている、曲がり角があるから', 'すべて曲線である', '2本の曲線と1本の直線がある'],
        'とがった角がある折れ線は、何本かのまっすぐな直線がつながってできており、【曲線はまったくありません】！',
        { mode: 'mc', trap: '角のある折れ線を曲線と誤認' });
    },
    function () { // T16 [陷阱] 繩子放鬆 vs 拉緊的變化
      return H.mkQ(2, '机の上に波型に曲がった毛糸が1本置いてあります（曲線）。この毛糸の両はしをピンと引っぱると、今度はどんな線になりますか？',
        '直線', ['まだ曲線のまま', '円', '直線と曲線の両方がある'],
        'やわらかい糸をピンとまっすぐに引っぱると、曲線から直線に変わります！',
        { mode: 'mc', trap: 'まっすぐに引っぱると線の性質が変わることの見落とし' });
    },
    function () { // T17 [SVG][陷阱] 數半圓有幾條直線和幾條曲線
      return H.mkQ(2, '下の半円を見てみましょう。まわりの線には、直線と曲線がそれぞれ何本ありますか？',
        '直線1本と曲線1本', ['直線0本と曲線1本', '直線2本と曲線1本', '直線1本と曲線2本'],
        '半円の下の部分が1本の直線で、上のアーチ形の部分が1本の曲線です！',
        { mode: 'mc', trap: '半円の下の部分の直線1本の数えもれ', svg: H.SVG1.lineFig('both') });
    },
    function () { // T18 [陷阱] 操場跑道形（兩直道＋兩彎道）
      return H.mkQ(2, '学校の運動場のトラックには、2本の長いまっすぐな道と、両はしの曲がったカーブがあります。トラックのまわりの線はどんな線でできていますか？',
        '直線2本と曲線2本', ['1本の曲線だけ', '4本の直線', '直線1本と曲線1本'],
        'トラックの左右が2本の直線、前後の両はしが2本の曲線になっていて、直線も曲線もあります！',
        { mode: 'mc', trap: 'トラック全体を曲線だけの円と誤認' });
    },
    function () { // T19 [高階] 漢字筆畫純直線辨別
      var straightChar = H.pick(['十', '工', '王', '土']);
      return H.mkQ(3, '次の漢字の活字体のうち、【すべて直線だけ】でできていて、曲がった線がまったくないものはどれですか？',
        '「' + straightChar + '」', ['「九」', '「心」', '「乙」'],
        '「' + straightChar + '」はまっすぐな横線と縦線だけでできていますが、「九・心・乙」には曲がった曲線があります！',
        { mode: 'mc', trap: '文字の図形的な観察' });
    },
    function () { // T20 [高階] 拱門外框（長方形上方接半圓，不計內部重疊邊！）
      return H.mkQ(3, 'あるまどの【外わく】は、「下の長方形1つ」と「上の半円1つ」がすきまなくつながったアーチ形です（つなぎ目には線が引かれていません）。このアーチ形の【外わく】には、直線と曲線がそれぞれ何本ありますか？',
        '直線3本と曲線1本', ['直線4本と曲線1本', '直線2本と曲線2本', '直線3本と曲線2本'],
        'アーチの外わくは左・右・下の合計3本の直線（長方形の上の辺は内がわにあるので外わくに入りません）と、上の半円の曲線1本でできています！',
        { mode: 'mc', trap: '組み合わせ図形の外わく：内がわのかくれた辺を数えて直線4本と誤答' });
    }
  ];

  // =========================================================================
  // 15. MATH-P1-15-POSITION：基本方向與相對位置（20 種題型）
  // =========================================================================
  var ROW_SETS = [
    ['アップル', 'バナナ', 'オレンジ', 'ナシ', 'ブドウ'],
    ['子ねこ', '子いぬ', 'うさぎ', 'くま', 'あひる'],
    ['えんぴつ', '消しゴム', 'じょうぎ', 'はさみ', 'バックパック'],
    ['バス', 'タクシー', '電車', 'ミニバス', '自転車']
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
      return H.mkQ(1, '下の図を見て、【いちばん左】にあるのはどれですか？',
        items[0], [items[4], items[1], items[2]],
        '「← 左」の矢印にいちばん近いマスは「' + items[0] + '」。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T02 [SVG] 最右邊是哪一個
      var items = pickRow();
      return H.mkQ(1, '下の図を見て、【いちばん右】にあるのはどれですか？',
        items[4], [items[0], items[3], items[2]],
        '「右 →」の矢印にいちばん近いマスは「' + items[4] + '」。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T03 [SVG] 某物品的左邊是哪一個
      var items = pickRow(), k = H.ri(1, 4);
      var wr = otherItems(items, k - 1);
      return H.mkQ(1, '下の図を見て、「' + items[k] + '」のすぐ【左】にあるのはどれですか？',
        items[k - 1], wr,
        '「' + items[k] + '」から左に1つ移ると「' + items[k - 1] + '」。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T04 [SVG] 某物品的右邊是哪一個
      var items = pickRow(), k = H.ri(0, 3);
      var wr = otherItems(items, k + 1);
      return H.mkQ(1, '下の図を見て、「' + items[k] + '」のすぐ【右】にあるのはどれですか？',
        items[k + 1], wr,
        '「' + items[k] + '」から右に1つ移ると「' + items[k + 1] + '」。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T05 [SVG] 在 A 和 B 之間的是哪一個
      var items = pickRow(), k = H.ri(1, 3);
      var wr = otherItems(items, k);
      return H.mkQ(1, '下の図を見て、「' + items[k - 1] + '」と「' + items[k + 1] + '」の【間】にあるのはどれですか？',
        items[k], wr,
        '「' + items[k - 1] + '」と「' + items[k + 1] + '」の間にあるのは「' + items[k] + '」。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T06 [SVG] 正中間的是哪一個
      var items = pickRow();
      return H.mkQ(1, '下の図を見て、5つのものの【まん中】にあるのはどれですか？',
        items[2], [items[1], items[3], items[0]],
        '5つのもののまん中は3番目、つまり「' + items[2] + '」。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T07 [SVG] 由左數起第 N 個
      var items = pickRow(), n = H.ri(2, 4);
      var wr = otherItems(items, n - 1);
      return H.mkQ(1, '下の図を見て、【左】から数えて ' + n + ' 番目はどれですか？',
        items[n - 1], wr,
        '左から右へ順に数えて ' + n + ' マス目は「' + items[n - 1] + '」。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T08 [SVG] 由右數起第 N 個
      var items = pickRow(), n = H.ri(2, 4);
      var idx = 5 - n;
      var wr = otherItems(items, idx);
      return H.mkQ(1, '下の図を見て、【右】から数えて ' + n + ' 番目はどれですか？',
        items[idx], wr,
        '右から左へ数えて ' + n + ' マス目は「' + items[idx] + '」。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T09 上、中、下三層書架位置
      var books = H.pick([['物語の本', '算数の本', '絵本'], ['ぬいぐるみ', 'つみき', 'フットボール']]);
      var askTop = H.ri(0, 1) === 1;
      return H.mkQ(1, 'おもちゃのたなは3だんあります。「' + books[0] + '」は「' + books[1] + '」の上にあり、「' + books[2] + '」は「' + books[1] + '」の下にあります。【' + (askTop ? 'いちばん上' : 'いちばん下') + '】にあるのは何ですか？',
        askTop ? books[0] : books[2],
        [books[1], askTop ? books[2] : books[0], '同じ高さ'],
        '上から下への順番は：' + books[0] + '、' + books[1] + '、' + books[2] + '。', { mode: 'mc' });
    },
    function () { // T10 前後排隊順序
      var ps = [H.NAMES[0], H.NAMES[1], H.NAMES[2]];
      var askFront = H.ri(0, 1) === 1;
      return H.mkQ(1, 'きっぷを買うために並んでいるとき、' + ps[0] + 'は' + ps[1] + 'の前にいて、' + ps[2] + 'は' + ps[1] + 'の後ろにいます。誰が【' + (askFront ? 'いちばん前' : 'いちばん後ろ') + '】？',
        askFront ? ps[0] : ps[2], [ps[1], askFront ? ps[2] : ps[0], '決められない'],
        '前から後ろへの順番は：' + ps[0] + ' → ' + ps[1] + ' → ' + ps[2] + '。', { mode: 'mc' });
    },
    function () { // T11 [SVG] 某物品的左邊共有多少個
      var items = pickRow(), k = H.ri(1, 4);
      var wr = [0, 1, 2, 3, 4].filter(function (x) { return x !== k; }).slice(0, 3).map(function (x) { return x + ' 一つ'; });
      return H.mkQ(1, '下の図を見て、「' + items[k] + '」の【左】にものは全部でいくつありますか？',
        k + ' 一つ', wr,
        '「' + items[k] + '」の左にあるマスをすべて数えると（自分はふくめない）、全部で ' + k + ' 一つ。',
        { mode: 'fill', svg: H.SVG1.posRow(items) });
    },
    function () { // T12 [SVG] 某物品的右邊共有多少個
      var items = pickRow(), k = H.ri(0, 3), ans = 4 - k;
      var wr = [0, 1, 2, 3, 4].filter(function (x) { return x !== ans; }).slice(0, 3).map(function (x) { return x + ' 一つ'; });
      return H.mkQ(1, '下の図を見て、「' + items[k] + '」の【右】にものは全部でいくつありますか？',
        ans + ' 一つ', wr,
        '「' + items[k] + '」の右にあるマスをすべて数えると（自分はふくめない）、全部で ' + ans + ' 一つ。',
        { mode: 'fill', svg: H.SVG1.posRow(items) });
    },
    function () { // T13 [SVG][陷阱] 「由右數起」方向混淆陷阱
      var items = pickRow(), n = H.pick([2, 4]);
      var rightIdx = 5 - n, leftTrap = n - 1;
      var rest = items.filter(function (_, i) { return i !== rightIdx && i !== leftTrap; });
      return H.mkQ(2, '向きに気をつけてよく見ましょう：下の図を見て、【右】から数えて ' + n + ' 番目はどれですか？',
        items[rightIdx], [items[leftTrap], rest[0], rest[1]],
        '必ず右はしの「' + items[4] + '」を1番目として左へ数えると、 ' + n + ' 番目は「' + items[rightIdx] + '」です（まちがえて左から数えて「' + items[leftTrap] + '」！）。',
        { mode: 'mc', trap: '「右から数える」を見落として、くせで左から数えてしまう', svg: H.SVG1.posRow(items) });
    },
    function () { // T14 [SVG][陷阱] 逆向問句：「A 在誰的左邊？」
      var items = pickRow(), k = H.ri(1, 3);
      var ansIdx = k + 1, trapIdx = k - 1;
      var rest = items.filter(function (_, i) { return i !== ansIdx && i !== trapIdx && i !== k; });
      return H.mkQ(2, '問題をよく読みましょう！下の図を見て、「' + items[k] + '」はどのもののすぐ【左】にありますか？',
        items[ansIdx], [items[trapIdx], items[k], rest[0]],
        '「' + items[k] + '」は「' + items[ansIdx] + '」の左にあります（注意：「' + items[k] + '」の左にあるのはどれか、という問題ではありません！）。',
        { mode: 'mc', trap: '逆の文「Aはどれの左にあるか」を「Aの左にあるのはどれか」とまちがえる', svg: H.SVG1.posRow(items) });
    },
    function () { // T15 [SVG][陷阱] 逆向問句：「A 在誰的右邊？」
      var items = pickRow(), k = H.ri(1, 3);
      var ansIdx = k - 1, trapIdx = k + 1;
      var rest = items.filter(function (_, i) { return i !== ansIdx && i !== trapIdx && i !== k; });
      return H.mkQ(2, '問題をよく読みましょう！下の図を見て、「' + items[k] + '」はどのもののすぐ【右】にありますか？',
        items[ansIdx], [items[trapIdx], items[k], rest[0]],
        '「' + items[k] + '」は「' + items[ansIdx] + '」の右にあります（注意：「' + items[k] + '」の右にあるのはどれか、という問題ではありません！）。',
        { mode: 'mc', trap: '逆の文「Aはどれの右にあるか」を「Aの右にあるのはどれか」とまちがえる', svg: H.SVG1.posRow(items) });
    },
    function () { // T16 [陷阱] 排隊總人數（前面 a 人、後面 b 人 → 記得加上自己！）
      var name = H.pick(H.NAMES), a = H.ri(3, 7), b = H.ri(3, 7), tot = a + b + 1;
      return H.mkQ(2, 'みんながスクールバスに乗るために並んでいます。' + name + 'の前には ' + a + ' 人、後ろには ' + b + ' 人います。この列には【全部で】何人いますか？',
        tot + ' 人', [(a + b) + ' 人', (tot + 1) + ' 人', (a + b - 1) + ' 人'],
        '前の ' + a + ' 人 ＋ ' + name + '自分 1 人 ＋ 後ろの ' + b + ' 人 ＝ ' + tot + ' 人です（自分を数え忘れないようにしましょう！）。',
        { mode: 'fill', trap: '列の合計を数えるとき、本人を数え忘れる' });
    },
    function () { // T17 [陷阱] 排第 N 個 → 前面有 N－1 人！
      var name = H.pick(H.NAMES), n = H.ri(4, 9), ans = n - 1;
      return H.mkQ(2, 'みんなが賞をもらうために並んでいます。前から数えて、' + name + 'は第 ' + n + ' 一つ。' + name + 'の【前】には何人の友だちがいますか？',
        ans + ' 位置', [n + ' 位置', (n + 1) + ' 位置', (ans - 1) + ' 位置'],
        'は第 ' + n + ' 番目は自分もふくめて ' + n + ' 人いるということなので、前には ' + n + ' － 1 ＝ ' + ans + ' 人の友だちがいます！',
        { mode: 'fill', trap: '「何番目」と「前に何人いるか」をまちがえる' });
    },
    function () { // T18 [陷阱] 樓層上下移動（由 1 樓或 2 樓往上走 k 層）
      var startF = H.ri(2, 4), up = H.ri(2, 4), endF = startF + up;
      var name = H.pick(H.NAMES);
      return H.mkQ(2, name + 'もともと ' + startF + ' 階にいて、エレベーターで上に ' + up + ' 階上がりました。今は何階ですか？',
        endF + ' 階', [(endF - 1) + ' 階', (endF + 1) + ' 階', Math.abs(startF - up) + ' 階'],
        'は ' + startF + ' 階から上に ' + up + ' 階上がるので：' + startF + ' ＋ ' + up + ' ＝ ' + endF + ' 階です。',
        { mode: 'fill', trap: '階のたし算・ひき算をまちがえる、または階数を数え忘れる' });
    },
    function () { // T19 [高階] 排隊兩端重複計算（由左第 a、由右第 b → a ＋ b － 1！）
      var name = H.pick(H.NAMES), a = H.ri(4, 7), b = H.ri(3, 6), tot = a + b - 1;
      return H.mkQ(3, '子どもたちが1列に並んで集合写真をとります。左から数えて' + name + 'は第 ' + a + ' 番目、右から数えて' + name + 'は第 ' + b + ' 番目です。この列には【全部で】何人の子どもがいますか？',
        tot + ' 位置', [(a + b) + ' 位置', (a + b + 1) + ' 位置', (tot - 1) + ' 位置'],
        name + 'は左右から2回数えられているので、重なった1回分をひきます：' + a + ' ＋ ' + b + ' － 1 ＝ ' + tot + ' 位置!',
        { mode: 'fill', trap: '発展的な並び方の問題：本人を2回数えて1をひき忘れる' });
    },
    function () { // T20 [高階] 面對面左右相反！
      var hand = H.ri(0, 1) === 1 ? '右手' : '左手';
      var opp = hand === '右手' ? '左側' : '右側';
      var same = hand === '右手' ? '右側' : '左側';
      return H.mkQ(3, '田中先生がクラスの生徒に【向かい合って】立って朝の体操をしています。先生は自分の【' + hand + '】を上げました。すわっている生徒から見て、先生の上げた手は生徒のどちら側にありますか？',
        opp, [same, '前', '後ろ'],
        '2人が【向かい合う】と、左右の向きは反対になります：先生の' + hand + 'は生徒の' + opp + '！',
        { mode: 'mc', trap: '発展的な空間の位置関係：向かい合うと左右が反対になることを忘れる' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
