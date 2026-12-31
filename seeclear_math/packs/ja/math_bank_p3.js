(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['ja']=r.LM_MATH_BANKS_BY_LANG['ja']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 3 Math Bank (17 Topics x 20 Templates = 340 Parameterized HK Exam Templates) */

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
   P3 Dedicated Vector SVG Diagram Kit (Zero-Spoiler Exam Diagrams)
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var SVG3 = {
    // 1. 五位數算柱圖（萬、千、百、十、個，零數字劇透）
    abacus5: function (digits) {
      var labels = ['万', '千', '百', '十', '一つ'];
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
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="39" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">' + (objName || '消しゴム') + '</text>' +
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
            '<text x="108" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">上の辺 A</text>' +
            '<text x="108" y="100" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">下の辺 C</text>' +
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
        '<text x="262" y="14" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">北</text>';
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || '人数') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['ja'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 01. MATH-P3-01-NUM5D：五位數的認識（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-01-NUM5D'] = [
    function () { // T01 看五柱算柱寫五位數（附 SVG）
      var d = [H.ri(1, 6), H.ri(0, 5), H.ri(1, 6), H.ri(0, 5), H.ri(1, 6)];
      var num = d[0] * 10000 + d[1] * 1000 + d[2] * 100 + d[3] * 10 + d[4];
      return H.mkQ(1, '図の位取り板の珠を見て、表している5けたの数を数字で書きましょう：',
        String(num), [String(num + 100), String(num - 10), String(d[4] * 10000 + d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0])],
        '左から順に万・千・百・十・一の位の珠の数を数え（珠がない位は 0 を入れます）、答えは ' + num + '。',
        { mode: 'fill', svg: H.SVG3.abacus5(d) });
    },
    function () { // T02 中國數字讀寫（中間有 0）
      var pack = H.pick([
        ['30 405', '三万零四百零五', '三万四百零五', '三万零四百五十', '三万四千零五'],
        ['50 082', '五万零八十二', '五万零零八十二', '五万八百零二', '五万八千零二'],
        ['74 006', '七万四千零六', '七万四千零零六', '七万零四百零六', '七万四百零六'],
        ['80 310', '八万零三百一十', '八万三百一十', '八万零三百零一', '八万三千零一十']
      ]);
      return H.mkQ(1, '5けたの数「' + pack[0] + '「漢字数字(中国語発音)で表記):',
        pack[1], [pack[2], pack[3], pack[4]],
        '途中に 0 が連続するときは「零」を1つだけ読み、末尾の 0 は読まないため、「' + pack[1] + '」。', { mode: 'mc' });
    },
    function () { // T03 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['四万零六十', '40 060', '40 600', '4 060', '40 006'],
        ['六万五千零三', '65 003', '65 030', '60 503', '6 503'],
        ['九万零八百零一', '90 801', '90 081', '98 001', '90 810']
      ]);
      return H.mkQ(1, '「' + pack[0] + '」を数字で書きましょう：',
        pack[1], [pack[2], pack[3], pack[4]],
        '万・千・百・十・一の5つの位をそろえ、空いている位に 0 を入れると、 ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T04 指出萬位數字
      var d1 = H.ri(2, 9), d2 = (d1 % 9) + 1, num = d1 * 10000 + d2 * 1000 + 345;
      return H.mkQ(1, '「' + num + '」で、数字「' + d1 + '」はどの位ですか？',
        '万の位', ['千の位', '百の位', '十万の位'],
        '右から数えて5番目は万の位なので、 ' + d1 + ' は万の位にあります。', { mode: 'fill' });
    },
    function () { // T05 指出指定數字所代表的數值
      var a = H.ri(2, 8), b = H.ri(1, 9);
      while (b === a) b = (b % 9) + 1;
      var num = a * 10000 + b * 1000 + 506;
      return H.mkQ(1, '「' + num + '」で、数字「' + a + '」が表す数はいくつですか？',
        String(a * 10000), [String(a * 1000), String(a), String(a * 100)],
        a + ' は万の位にあり、 ' + a + ' 個の1万、つまり ' + (a * 10000) + '。', { mode: 'fill' });
    },
    function () { // T06 展開式合成五位數
      var a = H.ri(2, 8), b = H.ri(1, 9), c = H.ri(2, 9);
      var ans = a * 10000 + b * 100 + c;
      return H.mkQ(1, '計算方法:' + (a * 10000) + ' ＋ ' + (b * 100) + ' ＋ ' + c + ' ＝',
        String(ans), [String(a * 10000 + b * 1000 + c), String(a * 1000 + b * 100 + c), String(a * 10000 + b * 100 + c * 10)],
        '千の位と十の位に数がないので 0 を入れ、合わせると ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 一萬等於多少個一千／一百
      var isHun = H.ri(0, 1) === 1;
      return H.mkQ(1, '10 000 は何個の「' + (isHun ? '100' : '1 000') + '」？',
        isHun ? '100 枚' : '10', isHun ? ['10', '1 000個', '10 000個'] : ['100 枚', '1 000個', '1 枚'],
        isHun ? '100 × 100 ＝ 10 000 なので、100 が 100個あります。' : '10 × 1 000 ＝ 10 000 なので、1 000 が 10個あります。', { mode: 'mc' });
    },
    function () { // T08 順數／倒數（加 1000 或減 1000）
      var start = H.ri(25, 68) * 1000 + H.ri(100, 800);
      return H.mkQ(1, 'きまりにしたがって 1 000 ずつふやして数えます：' + start + '、' + (start + 1000) + '、' + (start + 2000) + '、□。□にあてはまる数はいくつですか。',
        String(start + 3000), [String(start + 2100), String(start + 4000), String(start + 12000)],
        '千の位に 1 をたすと、 ' + (start + 3000) + '。', { mode: 'fill' });
    },
    function () { // T09 五位數大小比較
      var a = H.ri(3, 7) * 10000 + 890, b = (a - 890) + 1020;
      return H.mkQ(1, '「' + a + '」と「' + b + '」をくらべると、どちらの数が大きいですか？',
        String(b), [String(a), '2つの数は等しい', 'くらべられない'],
        '万の位が同じなので、千の位を比べます：' + b + ' は千の位が 1 で、 ' + a + ' の千の位の 0 より大きいので、 ' + b + ' のほうが大きいです。', { mode: 'mc' });
    },
    function () { // T10 最小五位數與最大四位數相差
      return H.mkQ(1, '「いちばん小さい5けたの数」は「いちばん大きい4けたの数」よりいくつ大きいですか。',
        '1', ['10', '100', '1 000'],
        'いちばん小さい5けたの数は 10 000、いちばん大きい4けたの数は 9 999 で、差は 10 000 － 9 999 ＝ 1 です。', { mode: 'fill' });
    },
    function () { // T11 最大五位數與最小五位數
      return H.mkQ(1, 'いちばん大きい5けたの偶数はいくつですか。',
        '99 998', ['99 999', '98 764', '10 000'],
        'いちばん大きい5けたの数は 99 999（奇数）なので、1 をひくと最大の5けたの偶数 99 998 になります。', { mode: 'fill' });
    },
    function () { // T12 由幾個一萬和幾個一百組成
      var w = H.ri(3, 8), h = H.ri(12, 35);
      // 避免進位混亂，h 取 2..9
      h = H.ri(2, 9);
      var ans = w * 10000 + h * 100;
      return H.mkQ(1, 'ある数は、1万を ' + w + ' 個と 100 を ' + h + ' 個合わせてできています。この数はいくつですか。',
        String(ans), [String(w * 10000 + h * 1000), String(w * 1000 + h * 100), String(w * 10000 + h * 10)],
        w + ' 個分の1万は ' + (w * 10000) + '，' + h + ' 個分の100は ' + (h * 100) + '、合わせると ' + ans + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 讀數中「只讀出一個零」vs「不讀出零」的五位數
      return H.mkQ(2, '次の5けたの数のうち、読むときに【「零」を一度も読まない】のはどれですか。',
        '45 000', ['40 500', '45 005', '40 050'],
        '末尾の 0 だけは読みません：45 000 は「四万五千」と読みます。残りの3つの数は途中に 0 があるので「零」を読む必要があります！',
        { mode: 'mc', trap: '途中の零は必ず読み、末尾の零は読まない' });
    },
    function () { // T14 [陷阱] 數字卡組最小五位數（0 不能放萬位！）
      return H.mkQ(2, '数字カード「0、2、5、7、9」を1回ずつ使って【いちばん小さい5けたの数】を作ると、答えはいくつですか。（いちばん上の位に 0 はおけないことに注意！）',
        '20 579', ['02 579', '25 790', '20 759'],
        '万の位に 0 はおけないので、まず万の位に 0 以外のいちばん小さい数 2 をおき、千の位にすぐ 0 をおきます。残りを小さい順に並べると 20 579 になります！',
        { mode: 'fill', trap: '最小の5けたの数を作るときはいちばん上の位に 0 をおかない' });
    },
    function () { // T15 [陷阱] 數字卡組最大五位單數／雙數
      return H.mkQ(2, '数字カード「0、3、4、7、8」を1回ずつ使って【いちばん大きい5けたの奇数】を作ると、答えはいくつですか。',
        '87 403', ['87 430', '87 340', '84 703'],
        'まず大きい順に並べると 87 430（偶数）になりますが、問題は「奇数」なので、いちばん小さい奇数の 3 を一の位に移して 87 403 になります！',
        { mode: 'fill', trap: '最大の5けたの奇数を作るときは一の位を調整する' });
    },
    function () { // T16 [陷阱] 算柱上用 6 粒算珠表示最大／最小五位數（附算柱概念）
      return H.mkQ(2, '5本の位取り棒（万・千・百・十・一）に、【5個の珠】をすべて入れて表せる「いちばん小さい5けたの数」はいくつですか。',
        '10 004', ['50 000', '10 040', '00 005'],
        '5けたの数なので万の位には少なくとも 1個の珠が必要で、残りの 4個はすべて一の位に入れるといちばん小さくなります：10 004 です！',
        { mode: 'fill', trap: '位取り棒で最小の5けたの数を作る（万の位に必ず 1個おく）' });
    },
    function () { // T17 [陷阱] 三個五位數由大至小排序（全對才給分）
      return H.mkQ(2, '「60 509、65 009、60 590、65 090」を【大きい順】に並べましょう（すべて合って正解です）：',
        '65 090 ＞ 65 009 ＞ 60 590 ＞ 60 509',
        ['65 090 ＞ 60 590 ＞ 65 009 ＞ 60 509', '65 009 ＞ 65 090 ＞ 60 590 ＞ 60 509', '60 509 ＞ 60 590 ＞ 65 009 ＞ 65 090'],
        'まず千の位（5 ＞ 0）を比べ、次に十の位と一の位を比べると、65 090 ＞ 65 009 ＞ 60 590 ＞ 60 509 になります。',
        { mode: 'mc', trap: '似た数字の5けたの数の並べかえ' });
    },
    function () { // T18 [陷阱] 同一數字在不同數位相差多少（如 68 620 中兩個 6 相差）
      var d = H.ri(3, 8);
      var num = d * 10000 + 4 * 1000 + d * 100 + 25;
      var diff = d * 10000 - d * 100;
      return H.mkQ(2, '「' + num + '」の中で、万の位の「' + d + '」と百の位の「' + d + '」が表す大きさの【差】はいくつですか。',
        String(diff), [String(d * 10000 + d * 100), '0', String(d * 99)],
        '万の位の ' + d + ' は ' + (d * 10000) + '、百の位の ' + d + ' は ' + (d * 100) + 'なので、その差は ' + (d * 10000) + ' － ' + (d * 100) + ' ＝ ' + diff + '！',
        { mode: 'fill', trap: '同じ数字でも位によって値が異なる数の差（0 ではない！）' });
    },
    function () { // T19 [高階] 跨萬位進位倒數／順數（如 20 003 倒數 5 個數）
      var w = H.ri(2, 6), n = w * 10000 + 3, back = 5, ans = n - back;
      return H.mkQ(3, '（チャレンジ問題）「' + n + '」から始めて、1 ずつひきながら ' + back + ' 回もどると（つまり ' + n + ' － ' + back + '）、どの5けたの数につきますか。',
        String(ans), [String(w * 10000 - 2 + 100), String((w - 1) * 10000 + 998), String(n + back)],
        '万の位をまたぐくり下がり：' + n + ' → ' + (n - 1) + ' → ' + (n - 2) + ' → ' + (w * 10000) + ' → ' + (w * 10000 - 1) + ' → ' + ans + '。',
        { mode: 'word', trap: '万の位をまたぐ連続のくり下がり（999 を補う）' });
    },
    function () { // T20 [高階] 條件組數推理（最接近 50 000 的五位數）
      return H.mkQ(3, '（チャレンジ問題）数字カード「1、4、6、8、9」を1回ずつ使って、【50 000 にいちばん近い】5けたの数を作ると、答えはいくつですか。',
        '49 861', ['61 489', '48 961', '49 681'],
        '50 000 より小さくていちばん近いのは 49 861（差はわずか 139）、50 000 より大きくていちばん近いのは 61 489（差は 11 489）なので、49 861 がいちばん近いです！',
        { mode: 'mc', trap: '目標の数にいちばん近い数は大きい側と小さい側の両方を比べる' });
    }
  ];

  // =========================================================================
  // 02. MATH-P3-02-EST4D：四位數加減與估算（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-02-EST4D'] = [
    function () { // T01 四位數加法（含進位）
      var a = H.ri(1456, 4879), b = H.ri(1235, 3968), ans = a + b;
      return H.mkQ(1, '計算方法:' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(ans - 10), String(ans + 100), String(ans - 100)],
        '一の位から位をそろえてたし、くり上がりします：' + a + ' ＋ ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 四位數減法（含退位）
      var b = H.ri(1345, 3678), a = b + H.ri(1256, 4125), ans = a - b;
      return H.mkQ(1, '計算方法:' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 10), String(ans - 100), String(ans + 100)],
        '位をそろえて一の位からくり下がりしてひきます：' + a + ' － ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 四位數連加
      var a = H.ri(1120, 2340), b = H.ri(1250, 2450), c = H.ri(1080, 2190), ans = a + b + c;
      return H.mkQ(1, '計算方法:' + a + ' ＋ ' + b + ' ＋ ' + c + ' ＝',
        String(ans), [String(ans - 100), String(ans + 100), String(ans + 10)],
        a + ' ＋ ' + b + ' ＝ ' + (a + b) + 'になり、さらに ' + c + ' もちろん ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 四位數加減混合
      var a = H.ri(3500, 5800), b = H.ri(1200, 2400), c = H.ri(1100, 2300), ans = a - b + c;
      return H.mkQ(1, '計算方法:' + a + ' － ' + b + ' ＋ ' + c + ' ＝',
        String(ans), [String(a - b - c > 0 ? a - b - c : ans - 200), String(a + b + c), String(ans + 100)],
        '左から順に：' + a + ' － ' + b + ' ＝ ' + (a - b) + 'になり、さらに ' + c + ' もちろん ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 整百估算加法
      var a = H.pick([1985, 2978, 3015, 4022]), b = H.pick([1018, 1992, 2985]);
      var est = Math.round(a / 100) * 100 + Math.round(b / 100) * 100;
      return H.mkQ(1, '次のうち、「' + a + ' ＋ ' + b + '」の結果にいちばん近い、きりのよい千の数はどれですか。',
        String(est), [String(est + 1000), String(est - 1000), String(est + 2000)],
        a + ' ≈ ' + (Math.round(a / 100) * 100) + '，' + b + ' ≈ ' + (Math.round(b / 100) * 100) + '、およそ ' + est + '。', { mode: 'mc' });
    },
    function () { // T06 整千估算減法
      var a = H.pick([6980, 7015, 8025, 8990]), b = H.pick([2995, 3012, 3988]);
      var est = Math.round(a / 1000) * 1000 - Math.round(b / 1000) * 1000;
      return H.mkQ(1, '「' + a + ' － ' + b + '」をおよその数で見積もると、答えはどの数にいちばん近いですか。',
        String(est), [String(est + 1000), String(est - 1000), String(Math.round(a / 1000) * 1000 + Math.round(b / 1000) * 1000)],
        a + ' ≈ ' + (Math.round(a / 1000) * 1000) + '，' + b + ' ≈ ' + (Math.round(b / 1000) * 1000) + '、ひくとおよそ ' + est + '。', { mode: 'mc' });
    },
    function () { // T07 四位數加三位數（數位對齊！）
      var a = H.ri(2340, 5680), b = H.ri(456, 895), ans = a + b;
      return H.mkQ(1, '計算方法:' + a + ' ＋ ' + b + ' ＝（一の位どうしをそろえることに気をつけましょう！）',
        String(ans), [String(a + b * 10), String(ans + 100), String(ans - 100)],
        '3けたの数の百の位を4けたの数の百の位にそろえてたします：' + a + ' ＋ ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 補湊整百巧算（如 2450 ＋ 998）
      var a = H.ri(1345, 4565), ans = a + 998;
      return H.mkQ(1, 'くふうして計算：' + a + ' ＋ 998 ＝',
        String(ans), [String(a + 1002), String(a + 990), String(a + 1000)],
        'まず 998 を 1000 としてたし、多くたした 2 をあとからひきます：' + a + ' ＋ 1000 － 2 ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物兩件電器總價
      var p1 = H.ri(1280, 2890), p2 = H.ri(1150, 2480), tot = p1 + p2;
      return H.mkQ(1, 'お父さんは ' + p1 + ' 円のタブレットと ' + p2 + ' 円のプリンターを1台ずつ買いました。代金は合計いくらですか。',
        tot + ' ユアン', [(tot - 100) + ' ユアン', (tot + 100) + ' ユアン', Math.abs(p1 - p2) + ' ユアン'],
        p1 + ' ＋ ' + p2 + ' ＝ ' + tot + ' 円です。', { mode: 'fill' });
    },
    function () { // T10 展覽參觀人數相差
      var sat = H.ri(3450, 5890), sun = sat - H.ri(850, 1650), diff = sat - sun;
      return H.mkQ(1, 'ブックフェアでは土曜日に ' + sat + ' 人が入場し、日曜日に ' + sun + ' 人が入場しました。土曜日は日曜日より何人多く入場しましたか。',
        diff + ' 人', [(sat + sun) + ' 人', (diff + 100) + ' 人', (diff - 100) + ' 人'],
        sat + ' － ' + sun + ' ＝ ' + diff + ' 人。', { mode: 'fill' });
    },
    function () { // T11 找未知加數（□ ＋ a ＝ b）
      var x = H.ri(1230, 2850), a = H.ri(1140, 2450), b = x + a;
      return H.mkQ(1, 'あな埋め：□ ＋ ' + a + ' ＝ ' + b + '、□のマスにどれくらい詰めるべきですか?',
        String(x), [String(a + b), String(x + 100), String(x - 100)],
        '□ ＝ ' + b + ' － ' + a + ' ＝ ' + x + '。', { mode: 'fill' });
    },
    function () { // T12 判斷是否夠錢（估算應用）
      var p1 = 1890, p2 = 2050, budget = 4000;
      return H.mkQ(1, 'お母さんは 4 000円を持っていて、 ' + p1 + ' 円の勉強机と ' + p2 + ' 円の本棚を買おうとしています。見積もってみると、持ってきたお金で足りますか。また、いくらあまるか、または足りませんか。',
        '足ります、60円あまります', ['足りません、60円不足します', '足ります、160円あまります', '足りません、140円不足します'],
        '1 890 ＋ 2 050 ＝ 3 940円 ＜ 4 000円なので、足りて、4 000 － 3 940 ＝ 60円あまります。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 整千跨位連續退位減法（如 5000 － 1648！）
      var th = H.ri(4, 9) * 1000, sub = H.ri(1234, 3489), ans = th - sub;
      return H.mkQ(2, '計算方法:' + th + ' － ' + sub + ' ＝（途中に0が続くくり下がりに注意しましょう！）',
        String(ans), [String(ans + 100), String(ans + 110), String(ans - 100)],
        '千の位から1くり下げて990＋10（百の位9、十の位9、一の位10）にし、位ごとに引きます：' + th + ' － ' + sub + ' ＝ ' + ans + '。',
        { mode: 'fill', trap: 'きりのよい千の連続くり下がりで、途中の位が9になるのを忘れる' });
    },
    function () { // T14 [陷阱] 被減數中間雙零退位（如 6004 － 2358）
      var a = H.ri(5, 8) * 1000 + H.ri(2, 6), b = H.ri(1457, 3689), ans = a - b;
      return H.mkQ(2, '計算方法:' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 100), String(ans + 10), String(ans - 10)],
        '一の位が引けないため千の位から1くり下げ、百の位と十の位は0から9になります：' + a + ' － ' + b + ' ＝ ' + ans + '。',
        { mode: 'fill', trap: '途中の0が2つ続くまたぎのくり下がり' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var a = H.ri(3400, 5600), diff = H.ri(680, 1250), b = a - diff;
      return H.mkQ(2, '果樹園では今年りんごを ' + a + ' 個しゅうかくしました。これは去年より ' + diff + ' 個「多い」数です。去年はりんごを何個しゅうかくしましたか。',
        b + ' 一つ', [(a + diff) + ' 一つ', (b + 100) + ' 一つ', (b - 100) + ' 一つ'],
        '今年の方が去年より多いので、去年はより少ないため、ひき算を使います：' + a + ' － ' + diff + ' ＝ ' + b + ' 個（「多い」を見てすぐたし算にしないようにしましょう！）。',
        { mode: 'fill', trap: '逆説的な比較では強気だが、逆に下落傾向を示している' });
    },
    function () { // T16 [陷阱] 連減含括號陷阱（a － (b ＋ c)）
      var a = 5000, b = H.ri(1240, 1890), c = H.ri(1150, 1680), ans = a - (b + c);
      return H.mkQ(2, '計算方法:' + a + ' － (' + b + ' ＋ ' + c + ') ＝',
        String(ans), [String(a - b + c), String(ans + 100), String(b + c)],
        '先にかっこの中 ' + b + ' ＋ ' + c + ' ＝ ' + (b + c) + 'を計算して、次に ' + a + ' － ' + (b + c) + ' ＝ ' + ans + '。',
        { mode: 'fill', trap: 'かっこの前のマイナスでかっこをはずすときの符号ミス' });
    },
    function () { // T17 [陷阱] 找未知減數（a － □ ＝ b）
      var b = H.ri(1250, 2450), x = H.ri(1340, 2650), a = b + x;
      return H.mkQ(2, '空欄を埋めてください:' + a + ' － □ ＝ ' + b + '、□のマスにどれくらい詰めるべきですか?',
        String(x), [String(a + b), String(x + 100), String(x - 10)],
        'ひく数 ＝ ひかれる数 － 差：' + a + ' － ' + b + ' ＝ ' + x + '（たし算とまちがえないようにしましょう！）。',
        { mode: 'fill', trap: '未知の減算を探すために誤って加算を使ったこと' });
    },
    function () { // T18 [陷阱] 估算夠不夠錢時，必須「全部向上估」還是「向下估」？
      return H.mkQ(2, 'おもちゃの車は1 820円、もけいの船は2 140円です。4 000円持っていけば「必ず足りる」とすばやくたしかめるには、2つのねだんをどのように見積もるのが安心ですか。',
        'どちらも大きめに見積もる（1 900 ＋ 2 200 ＝ 4 100、または十の位まで正確に 1 820 ＋ 2 140 ＝ 3 960）',
        ['どちらも小さめに 1 000 ＋ 2 000 ＝ 3 000 と見積もれば足りると分かる', 'どちらか1つだけてきとうに見積もればよい', '千の位の数字だけを見てたし算する'],
        '「お金が必ず足りるか」を判断するとき、むやみに小さめに見積もると合計を少なく見積もってしまい、お金が足りなくなるおそれがあります。大きめに見積もる（または正確に計算する）のが安全です！',
        { mode: 'mc', trap: '予算の見積もり方向（小さめに見積もるミス）' });
    },
    function () { // T19 [高階] 兩店優惠滿額減價後找回（列式應用題）
      var p1 = H.ri(1480, 1980), p2 = H.ri(1250, 1650), disc = 300, paid = 4000;
      var net = p1 + p2 - disc, change = paid - net;
      return H.mkQ(3, '（式を書く文章題）家電店で合計2 500円以上買うと ' + disc + ' 円引きになります。さとうさんは ' + p1 + ' 円のそうじ機と ' + p2 + ' 円のせんぷう機を1台ずつ買い、4 000円出しました。おつりはいくらですか。（必ずかっこを使った式で答えましょう）',
        change + ' ユアン', [net + ' ユアン', (paid - p1 - p2) + ' ユアン', (change - disc) + ' ユアン'],
        '横の式：4 000 － (' + p1 + ' ＋ ' + p2 + ' － ' + disc + ') ＝ 4 000 － ' + net + ' ＝ ' + change + ' 円です。',
        { mode: 'word', trap: '一定金額以上のわり引きとかっこを使ったおつりの計算' });
    },
    function () { // T20 [高階] 三間學校籌款（甲知、乙比甲少、丙比乙多，求總和）
      var a = H.ri(2400, 3200), d1 = H.ri(350, 650), d2 = H.ri(450, 750);
      var b = a - d1, c = b + d2, tot = a + b + c;
      return H.mkQ(3, '（式を書く文章題）チャリティーウォークで、A校は ' + a + ' 円集めました。B校はA校より ' + d1 + ' 円少なく、C校はB校より ' + d2 + ' 円多く集めました。3つの学校であわせていくら集めましたか。',
        tot + ' ユアン', [(a + b) + ' ユアン', (a + (a - d1) + (a + d2)) + ' ユアン', (tot - d1) + ' ユアン'],
        'B校 ＝ ' + a + ' － ' + d1 + ' ＝ ' + b + ' 円；C校 ＝ ' + b + ' ＋ ' + d2 + ' ＝ ' + c + ' 円；3校の合計 ＝ ' + a + ' ＋ ' + b + ' ＋ ' + c + ' ＝ ' + tot + ' 円（C校はA校ではなく「B校」より多いことに注意しましょう！）。',
        { mode: 'word', trap: 'くり返しのくらべ方で、くらべる相手を確かめる' });
    }
  ];

  // =========================================================================
  // 03. MATH-P3-03-MUL1：一位數乘兩位數／三位數（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-03-MUL1'] = [
    function () { // T01 一位數 × 兩位數（基本）
      var a = H.ri(23, 89), k = H.ri(3, 8), ans = a * k;
      return H.mkQ(1, '計算方法:' + a + ' × ' + k + ' ＝',
        String(ans), [String(ans + 10), String(ans - k), String(ans + k)],
        '分けて筆算：' + (Math.floor(a / 10) * 10) + ' × ' + k + ' ＋ ' + (a % 10) + ' × ' + k + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 一位數 × 三位數（連續進位）
      var a = H.ri(136, 487), k = H.ri(4, 9), ans = a * k;
      return H.mkQ(1, '計算方法:' + a + ' × ' + k + ' ＝',
        String(ans), [String(ans - 100), String(ans + 10), String(ans - 10)],
        '一の位から順に位ごとにかけ、くり上がりをたします：' + a + ' × ' + k + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 整百數 × 一位數
      var h = H.ri(3, 9) * 100, k = H.ri(3, 8), ans = h * k;
      return H.mkQ(1, '計算方法:' + h + ' × ' + k + ' ＝',
        String(ans), [String(ans / 10), String(ans + 100), String(ans - 100)],
        'まずは数えよう ' + (h / 100) + ' × ' + k + ' ＝ ' + ((h / 100) * k) + '、そのあと0を2つ付けて ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 被乘數中間有 0（如 307 × 6）
      var h = H.ri(2, 7), u = H.ri(3, 9), a = h * 100 + u, k = H.ri(4, 8), ans = a * k;
      return H.mkQ(1, '計算方法:' + a + ' × ' + k + ' ＝（十の位が0のときは、一の位からのくり上がりをたすのを忘れないように！）',
        String(ans), [String((h * 10 + u) * k), String(h * k * 100 + (u * k % 10)), String(ans + 10)],
        '一の位は ' + u + ' × ' + k + ' ＝ ' + (u * k) + '（くり上がり ' + Math.floor(u * k / 10) + '）、十の位 0 × ' + k + ' ＋ ' + Math.floor(u * k / 10) + ' ＝ ' + Math.floor(u * k / 10) + '、百の位 ' + h + ' × ' + k + ' ＝ ' + (h * k) + '、答えは ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 被乘數末尾有 0（如 240 × 5）
      var a = H.ri(14, 48) * 10, k = H.ri(3, 8), ans = a * k;
      return H.mkQ(1, '計算方法:' + a + ' × ' + k + ' ＝',
        String(ans), [String(ans / 10), String(ans * 10), String(ans + 10)],
        'まずは数えよう ' + (a / 10) + ' × ' + k + ' ＝ ' + ((a / 10) * k) + '、最後に0を付けて ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 任何數乘 0 與乘 1 性質
      var a = H.ri(235, 895);
      return H.mkQ(1, '計算方法:' + a + ' × 0 ＋ ' + a + ' × 1 ＝',
        String(a), ['0', String(a * 2), '1'],
        'どんな数に0をかけても0になり、1をかけても元の数になるため、0 ＋ ' + a + ' ＝ ' + a + '。', { mode: 'fill' });
    },
    function () { // T07 三個一位數連乘
      var a = H.ri(15, 35), b = H.ri(2, 4), c = H.ri(2, 5), ans = a * b * c;
      return H.mkQ(1, '計算方法:' + a + ' × ' + b + ' × ' + c + ' ＝',
        String(ans), [String(a * (b + c)), String(ans + a), String(ans - b)],
        'まずは数えよう ' + a + ' × ' + b + ' ＝ ' + (a * b) + '、さらに ' + c + ' もちろん ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 估算三位數 × 一位數
      var a = H.pick([198, 297, 304, 496, 503]), k = H.ri(4, 8);
      var est = Math.round(a / 100) * 100 * k;
      return H.mkQ(1, '「' + a + ' × ' + k + '」をおよその数で見積もると、答えはどの数にいちばん近いですか。',
        String(est), [String(est / 10), String(est + 500), String(Math.max(100, est - 500))],
        a + ' ≈ ' + (Math.round(a / 100) * 100) + '、およそ ' + (Math.round(a / 100) * 100) + ' × ' + k + ' ＝ ' + est + '。', { mode: 'mc' });
    },
    function () { // T09 購物總價（單價三位數 × 件數）
      var item = H.pick(H.ITEMS_SPORT), p = H.ri(128, 268), q = H.ri(3, 6), tot = p * q;
      return H.mkQ(1, '体育係が ' + q + ' 着の' + item + 'を買い、1着 ' + p + ' 元です。合わせて何元はらいますか？',
        tot + ' ユアン', [(tot + p) + ' ユアン', (tot - 10) + ' ユアン', (p + q) + ' ユアン'],
        p + ' × ' + q + ' ＝ ' + tot + ' 円です。', { mode: 'fill' });
    },
    function () { // T10 每日頁數 × 一星期
      var pages = H.ri(24, 58), tot = pages * 7;
      return H.mkQ(1, H.pick(H.NAMES) + '毎日 ' + pages + ' ページずつ物語の本を読むと、1週間（7日間）で全部で何ページ読みますか。',
        tot + ' ページ', [(pages * 5) + ' ページ', (tot + pages) + ' ページ', (pages + 7) + ' ページ'],
        pages + ' × 7 ＝ ' + tot + ' ページです。', { mode: 'fill' });
    },
    function () { // T11 分拆法理解
      var a = H.pick([46, 57, 68, 74]), k = H.ri(3, 7);
      var tens = Math.floor(a / 10) * 10, ones = a % 10;
      return H.mkQ(1, '分けて計算する方法で「' + a + ' × ' + k + '」を計算するとき、どの2つの式に分けてたし算できますか。',
        tens + ' × ' + k + ' ＋ ' + ones + ' × ' + k,
        [Math.floor(a / 10) + ' × ' + k + ' ＋ ' + ones + ' × ' + k, tens + ' × ' + k + ' ＋ ' + ones, a + ' × ' + (k - 1) + ' ＋ ' + k],
        '取ってみろ ' + a + ' を ' + tens + ' ＋ ' + ones + 'に分け、それぞれに ' + k + ' をかけてからたします。', { mode: 'mc' });
    },
    function () { // T12 倍數求值（乙是甲的 k 倍）
      var a = H.ri(45, 135), k = H.ri(3, 6), b = a * k;
      return H.mkQ(1, '小さい箱にブロックが ' + a + ' 個入っています。大きい箱のブロックの数は小さい箱の ' + k + ' 倍です。大きい箱にはブロックが何個入っていますか。',
        b + ' 穀物', [(a + k) + ' 穀物', (b + a) + ' 穀物', (b - a) + ' 穀物'],
        a + ' × ' + k + ' ＝ ' + b + ' 穀物。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 積的末尾 0 個數（如 250 × 4 ＝ 1000，有 3 個 0！）
      var pack = H.pick([[250, 4, '3回', '1 000'], [125, 8, '3回', '1 000'], [150, 6, '2 枚', '900'], [450, 2, '2 枚', '900']]);
      return H.mkQ(2, '式「' + pack[0] + ' × ' + pack[1] + '」の答え（積）の最後に「0」が全部で何個つきますか。',
        pack[2], ['1 枚', pack[2] === '3回' ? '2 枚' : '3回', '4'],
        pack[0] + ' × ' + pack[1] + ' ＝ ' + pack[3] + '、最後に全部で ' + pack[2] + ' 個の0がつきます（もとの数の1個の0だけを見ないように注意しましょう！）。',
        { mode: 'mc', trap: '一の位のかけ算で新しく0が増える' });
    },
    function () { // T14 [陷阱] 0 乘任何數 vs 0 加任何數比較
      return H.mkQ(2, '「0 × 999」と「0 ＋ 999」をくらべると、どちらの答えが大きいですか。また、いくつ大きいですか。',
        '0 ＋ 999 の方が大きく、999 大きい', ['どちらも同じ', '0 × 999 の方が大きく、999 大きい', '0 ＋ 999 の方が大きく、1 大きい'],
        '0 × 999 ＝ 0 ですが、0 ＋ 999 ＝ 999 なので、ちがいは 999 です！', { mode: 'mc', trap: '0のかけ算とたし算の混同' });
    },
    function () { // T15 [陷阱] 隱藏數量（半打＝6、一打＝12、主角與朋友）
      var name = H.pick(H.NAMES), friends = H.ri(4, 7), price = H.ri(38, 68);
      var people = friends + 1, tot = people * price;
      return H.mkQ(2, name + 'と ' + friends + ' 人の友だちがいっしょにビュッフェ券を買います。1人分は ' + price + ' 円です。全員であわせていくら払いますか。',
        tot + ' ユアン', [(friends * price) + ' ユアン', (tot + price) + ' ユアン', (price * 2) + ' ユアン'],
        '合計人数 ＝ ' + name + '（1人）＋ ' + friends + ' 人の友だち ＝ ' + people + ' 人；合計 ' + price + ' × ' + people + ' ＝ ' + tot + ' ドルです！',
        { mode: 'fill', trap: '主人公と N 人の友だち（主人公を数え忘れるひっかけ）' });
    },
    function () { // T16 [陷阱] 買 2 件再問「一共」（甲盒＋乙盒，乙盒是甲盒的 k 倍）
      var a = H.ri(36, 75), k = H.ri(3, 5), tot = a * (k + 1);
      return H.mkQ(2, 'かごの中にりんごが ' + a + ' 個あり、オレンジの数はりんごの ' + k + ' 倍です。かごの中に【りんごとオレンジはあわせて】何個ありますか。',
        tot + ' 一つ', [(a * k) + ' 一つ', (a * (k - 1)) + ' 一つ', (a + k) + ' 一つ'],
        'オレンジ ＝ ' + a + ' × ' + k + ' ＝ ' + (a * k) + ' 個；合計 ＝ ' + a + ' ＋ ' + (a * k) + ' ＝ ' + tot + ' 個（オレンジの数だけを答えないようにしましょう！）。',
        { mode: 'fill', trap: '和倍算でもとの数をたし忘れる' });
    },
    function () { // T17 [陷阱] 使積為四位數的最小填法（□32 × 4）
      return H.mkQ(2, '式「□35 × 3」の積が【4けたの数】になるようにするには、□ の中に最も小さいどんな数字を入れればよいですか。',
        '4', ['3', '5', '2'],
        '3を入れると：335 × 3 ＝ 1 005（4けた！ちょっと待って！335 × 3 ＝ 1005 でもう4けたになります！）。ていねいにたしかめ算をしましょう！',
        { mode: 'fill', trap: '百の位のくり上がりでちょうど千をこえる' });
    },
    function () { // T18 [陷阱] 來回泳池游 N 次（1 個來回 ＝ 2 個池長）
      var len = 50, roundTrips = H.ri(3, 6), ans = len * 2 * roundTrips;
      return H.mkQ(2, '標準プールは長さ 50 m です。はるとさんはプールを ' + roundTrips + ' 「おうふく」泳ぎました。全部で何 m 泳ぎましたか。',
        ans + ' m', [(len * roundTrips) + ' m', (ans + len) + ' m', (len * 4 * roundTrips) + ' m'],
        '1おうふく ＝ 50 × 2 ＝ 100 m；' + roundTrips + ' おうふく ＝ 100 × ' + roundTrips + ' ＝ ' + ans + ' mです。',
        { mode: 'fill', trap: 'おうふくで2倍し忘れる' });
    },
    function () { // T19 [高階] 找回款項應用題（帶 500 元買多件物品）
      var p = H.ri(68, 118), q = 4, paid = 500, change = paid - p * q;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(3, '（式を書く文章題）お父さんは 500円を持って ' + q + ' 着の' + item + 'を買い、1着 ' + p + ' 円です。おつりはいくらですか。',
        change + ' ユアン', [(p * q) + ' ユアン', (paid - p) + ' ユアン', (change + 10) + ' ユアン'],
        '式：500 － ' + p + ' × ' + q + ' ＝ 500 － ' + (p * q) + ' ＝ ' + change + ' 円です。',
        { mode: 'word', trap: 'かけ算とおつりを組み合わせた文章題' });
    },
    function () { // T20 [高階] 數字卡組「三位數 × 一位數」最大積
      return H.mkQ(3, '（チャレンジ問題）数字カード「2、5、7、9」を1回ずつ使い、「3けた × 1けた」の式を作って積を【いちばん大きく】するとき、そのいちばん大きい積はいくつですか。',
        '6 768', ['6 813', '6 594', '6 678'],
        'いちばん大きい数 9 を1けたのかける数にし、残りを大きい順にならべます：752 × 9 ＝ 6 768。952 × 7 ＝ 6 664 とくらべると、752 × 9 ＝ 6 768 が最大です！',
        { mode: 'mc', trap: 'いちばん大きい数字を1けたのかける数にすると積が最大になる' });
    }
  ];
  // 修正 T17 精確邏輯：335 × 3 = 1005 確為四位數！改為清晰無歧義的 □25 × 3 -> 325×3=975（三位），425×3=1275（四位），答案 4！
  B.P3['MATH-P3-03-MUL1'][16] = function () {
    return H.mkQ(2, '式「□25 × 3」の積が【4けたの数】になるようにするには、□ の中に最も小さいどんな数字を入れればよいですか。',
      '4', ['3', '5', '2'],
      '3を入れると：325 × 3 ＝ 975（まだ3けた）。4を入れると：425 × 3 ＝ 1 275（4けた）なので、最も小さい数は 4 です！',
      { mode: 'fill', trap: '3けたから4けたに変わるさかい目のたしかめ' });
  };

  // =========================================================================
  // 04. MATH-P3-04-DIV1：兩位數／三位數除以一位數（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-04-DIV1'] = [
    function () { // T01 兩位數 ÷ 一位數（整除）
      var d = H.ri(3, 8), q = H.ri(12, 29);
      while (d * q >= 100) q = H.ri(11, Math.floor(98 / d));
      var n = d * q;
      return H.mkQ(1, '計算方法:' + n + ' ÷ ' + d + ' ＝',
        String(q), [String(q + 1), String(q - 1), String(q + 10)],
        n + ' ÷ ' + d + ' ＝ ' + q + '（たしかめ算：' + q + ' × ' + d + ' ＝ ' + n + '）。', { mode: 'fill' });
    },
    function () { // T02 三位數 ÷ 一位數（商三位數，整除）
      var d = H.ri(3, 7), q = H.ri(112, 198);
      while (d * q >= 1000) q -= 30;
      var n = d * q;
      return H.mkQ(1, '計算方法:' + n + ' ÷ ' + d + ' ＝',
        String(q), [String(q + 10), String(q - 10), String(q + 1)],
        '百の位から順に位ごとに商を立てます：' + n + ' ÷ ' + d + ' ＝ ' + q + '。', { mode: 'fill' });
    },
    function () { // T03 三位數 ÷ 一位數（百位不夠除，商兩位數）
      var d = H.ri(5, 9), q = H.ri(34, 89);
      while (d * q < 100 || d * q >= d * 100) q = H.ri(25, 79);
      var n = d * q;
      return H.mkQ(1, '計算方法:' + n + ' ÷ ' + d + ' ＝',
        String(q), [String(q + 10), String(q - 1), String(q + 1)],
        '百の位はわれないので、上の2けたを ' + d + 'でわり、商を十の位に書きます：' + n + ' ÷ ' + d + ' ＝ ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 有餘數除法（三位數 ÷ 一位數）
      var d = H.ri(4, 9), q = H.ri(45, 95), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, '計算方法:' + n + ' ÷ ' + d + ' ＝（商とあまりを書こう）',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), q + ' … ' + (r - 1), (q + 1) + ' … ' + r],
        d + ' × ' + q + ' ＝ ' + (d * q) + '、あまり ＝ ' + n + ' － ' + (d * q) + ' ＝ ' + r + '。', { mode: 'fill' });
    },
    function () { // T05 商末尾有 0（如 640 ÷ 4 ＝ 160）
      var d = H.ri(3, 8), q10 = H.ri(12, 24), q = q10 * 10, n = d * q;
      while (n >= 1000) { q10 -= 4; q = q10 * 10; n = d * q; }
      return H.mkQ(1, '計算方法:' + n + ' ÷ ' + d + ' ＝',
        String(q), [String(q10), String(q + 1), String(q - 10)],
        'まずは数えよう ' + (n / 10) + ' ÷ ' + d + ' ＝ ' + q10 + '、一の位の 0 を ' + d + ' でわると商は 0 になり、答えは ' + q + '。', { mode: 'fill' });
    },
    function () { // T06 0 除以任何非零數等於 0
      var d = H.ri(3, 9);
      return H.mkQ(1, '計算しましょう：0 ÷ ' + d + ' ＝',
        '0', [String(d), '1', '解なし'],
        '0 を ' + d + ' 等分しても、1つ分はいつも 0 です（注意：0 でわることはできませんが、0 をわることはできます）。', { mode: 'mc' });
    },
    function () { // T07 判斷商是幾位數
      var d = H.ri(6, 9), n = H.ri(215, 589);
      return H.mkQ(1, '筆算を使わずに、「' + n + ' ÷ ' + d + '」の商は何けたの数になるか答えましょう。',
        '2けたの数', ['3けたの数', '1けたの数', '4けたの数'],
        'わられる数の百の位 ' + Math.floor(n / 100) + ' がわる数 ' + d + 'より小さいので、商は2けたの数になります。', { mode: 'mc' });
    },
    function () { // T08 除法驗算反求被除數
      var d = H.ri(5, 9), q = H.ri(32, 78), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'ある数 ÷ ' + d + '、商は ' + q + '、あまりは ' + r + 'です。この数はいくつですか？',
        String(n), [String(d * q), String(d * q - r), String(n + d)],
        'わられる数 ＝ わる数 × 商 ＋ あまり ＝ ' + d + ' × ' + q + ' ＋ ' + r + ' ＝ ' + n + '。', { mode: 'fill' });
    },
    function () { // T09 餘數必小於除數（求最大餘數）
      var d = H.ri(5, 9);
      return H.mkQ(1, '「□ ÷ ' + d + ' ＝ 48 あまり ★」で、あまり ★ は最大でいくつになりますか。',
        String(d - 1), [String(d), String(d + 1), '1'],
        'あまりはわる数より小さくなければならないので、最大のあまり ＝ ' + d + ' － 1 ＝ ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T10 平均分配應用（整除）
      var boxes = H.ri(4, 8), each = H.ri(24, 65), tot = boxes * each;
      return H.mkQ(1, '取ってみろ ' + tot + ' 本のえんぴつを ' + boxes + ' クラスに同じ数ずつ分けると、1クラスあたり何本になりますか。',
        each + ' 支店', [(each + 10) + ' 支店', (each - 1) + ' 支店', (tot - boxes) + ' 支店'],
        tot + ' ÷ ' + boxes + ' ＝ ' + each + ' ブランチ。', { mode: 'fill' });
    },
    function () { // T11 求每件價錢（單價）
      var n = H.ri(3, 7), p = H.ri(36, 98), tot = n * p;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(1, '同じボールペンを ' + n + ' 着の同じ' + item + 'に合計 ' + tot + ' 円払いました。1着の' + item + 'はいくらですか。',
        p + ' ユアン', [(p + 2) + ' ユアン', (p - 2) + ' ユアン', (tot + n) + ' ユアン'],
        tot + ' ÷ ' + n + ' ＝ ' + p + ' 円です。', { mode: 'fill' });
    },
    function () { // T12 一星期平均每日閱讀頁數
      var perDay = H.ri(18, 45), tot = perDay * 7;
      return H.mkQ(1, H.pick(H.NAMES) + '1週間（7日間）で全部で ' + tot + ' ページの本を読みました。1日あたり平均何ページ読みましたか。',
        perDay + ' ページ', [(perDay + 2) + ' ページ', (perDay - 2) + ' ページ', (tot - 7) + ' ページ'],
        tot + ' ÷ 7 ＝ ' + perDay + ' ページです。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 商中間有 0！（如 624 ÷ 6 ＝ 104，漏寫 0 變 14！）
      var d = H.pick([3, 4, 5, 6, 7]), h = H.ri(1, Math.floor(9 / d));
      var u = H.ri(2, 9);
      var q = h * 100 + u, n = q * d;
      return H.mkQ(2, '計算方法:' + n + ' ÷ ' + d + ' ＝（よく出るひっかけ：商の十の位がわれないときは 0 を立てることに注意！）',
        String(q), [String(h * 10 + u), String(q + 10), String(q - 10)],
        '百の位の商が ' + h + ' のあと、十の位の数が ' + d + ' より小さく 1 が立たないため、十の位に「0」を立てて、一の位をおろしてわり ' + q + 'になります（0 を書き忘れて誤って ' + (h * 10 + u) + '！）。',
        { mode: 'fill', trap: '商の途中の位がわれないときに 0 を書き忘れる' });
    },
    function () { // T14 [陷阱] 商末尾有 0 且有餘數（如 482 ÷ 4 ＝ 120 … 2！）
      var d = H.pick([4, 5, 6, 7]), q10 = H.ri(12, 16), q = q10 * 10, r = H.ri(1, d - 1), n = d * q + r;
      return H.mkQ(2, '計算方法:' + n + ' ÷ ' + d + ' ＝（商とあまりを書きましょう。商の一の位に注意！）',
        q + ' … ' + r, [q10 + ' … ' + r, (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        '一の位のあまり ' + r + ' はわれないので、商の一の位に「0」を立てて、 ' + q + ' … ' + r + '（誤って書かない例： ' + q10 + ' … ' + r + '！）。',
        { mode: 'fill', trap: '商の末尾がわれないときの「0」の書きもれ' });
    },
    function () { // T15 [陷阱] 餘數邏輯：進一法（「最少需要」多少條船／張桌子）
      var cap = H.ri(4, 8), full = H.ri(14, 28), r = H.ri(1, cap - 1), people = cap * full + r;
      return H.mkQ(2, 'お楽しみ会に全部で ' + people + ' 人の保護者が出席します。長いテーブル1つに最大 ' + cap + ' 人座れます。長いテーブルは少なくとも何台必要ですか？',
        (full + 1) + ' 張', [full + ' 張', (full + 2) + ' 張', r + ' 張'],
        people + ' ÷ ' + cap + ' ＝ ' + full + '（枚）… ' + r + '（人）；あまった ' + r + ' 人にもう1台テーブルが必要なので（切り上げ）、全部で ' + (full + 1) + ' チャン。',
        { mode: 'fill', trap: 'あまりの処理：切り上げ（少なくとも必要な数）' });
    },
    function () { // T16 [陷阱] 餘數邏輯：去尾法（「最多可做」多少個蝴蝶結／買幾件）
      var need = H.ri(5, 9), q = H.ri(16, 32), r = H.ri(2, need - 1), tot = need * q + r;
      return H.mkQ(2, 'それぞれ ' + need + ' cmのリボンでリボン結びが1個作れます。今、長さ ' + tot + ' cmのリボンがあるとき、完全なリボン結びは最大何個作れますか？',
        q + ' 一つ', [(q + 1) + ' 一つ', r + ' 一つ', (q - 1) + ' 一つ'],
        tot + ' ÷ ' + need + ' ＝ ' + q + '（個）… ' + r + '（cm）；あまりの ' + r + ' cmでは1個作るのに足りないので（切り捨て）、最大で作れるのは ' + q + ' 一つ。',
        { mode: 'fill', trap: 'あまりの処理：切り捨て（最大作れる数）' });
    },
    function () { // T17 [陷阱] 使「□45 ÷ 6」商為三位數的最小填法
      var d = H.pick([5, 6, 7, 8]);
      return H.mkQ(2, '式「□45 ÷ ' + d + '」の商を【3けたの数】にするには、□の中に少なくともどの数字を入れればよいですか？',
        String(d), [String(d - 1), String(d + 1), '1'],
        '商が3けたになるには、百の位の数がわる数 ' + d + '以上でなければならないため、少なくとも ' + d + '。',
        { mode: 'fill', trap: '百の位がわる数と等しければ商が1立つ' });
    },
    function () { // T18 [陷阱] 逆向倍數（甲是乙的 N 倍，求乙）
      var k = H.ri(4, 8), b = H.ri(28, 65), a = k * b;
      return H.mkQ(2, '農場では ' + a + ' 羽のにわとりを飼っています。にわとりの数はあひるの ' + k + ' 倍です。農場ではあひるを何羽飼っていますか？',
        b + ' 個', [(a * k) + ' 個', (a - k) + ' 個', (b + k) + ' 個'],
        'にわとりが多く、あひるが少ないので、あひるを求めるにはわり算を使います：' + a + ' ÷ ' + k + ' ＝ ' + b + ' 羽（「倍」を見たらすぐかけ算しないように注意！）。',
        { mode: 'fill', trap: '逆算の倍数問題で誤ってかけ算を使ってしまう' });
    },
    function () { // T19 [高階] 裝箱後餘下還欠幾個（列式應用題）
      var box = 6, full = H.ri(21, 35), r = H.ri(1, 5), tot = box * full + r, need = box - r;
      return H.mkQ(3, '（式を立てる文章題）パン屋さんが ' + tot + ' 個のエッグタルトを焼きました。 ' + box + ' 個ずつ箱に詰めます。(1) 最大何箱いっぱいに詰められますか？(2) あまったエッグタルトでもう1箱いっぱいにするには、あと何個焼く必要がありますか？（(2)に答えましょう）',
        need + ' 一つ', [r + ' 一つ', (full + 1) + ' 一つ', (box + r) + ' 一つ'],
        tot + ' ÷ ' + box + ' ＝ ' + full + '（箱）… ' + r + '（個）；あまったのは ' + r + ' 個なので、あと ' + box + ' － ' + r + ' ＝ ' + need + ' 個焼けばもう1箱いっぱいになります。',
        { mode: 'word', trap: 'あまりの補充（わる数 － あまり）' });
    },
    function () { // T20 [高階] 比較誰打字／跑步較快（不同總時間比較每分鐘速度）
      var p = H.pickTwo(H.NAMES);
      var r1 = H.ri(48, 62), t1 = 4, w1 = r1 * t1;
      var r2 = r1 + 6, t2 = 5, w2 = r2 * t2;
      return H.mkQ(3, '（式を立てる文章題）' + p[0] + 'は ' + t1 + ' 分間で ' + w1 + ' 文字打ち、' + p[1] + 'は ' + t2 + ' 分間で ' + w2 + ' 文字打ちました。どちらが速く打てますか？1分間あたり平均何文字多く打てますか？',
        p[1] + 'のほうが速く、1分間あたり 6 文字多く打てます', [p[0] + 'のほうが速く、1分間あたり 6 文字多く打てます', p[1] + 'のほうが速く、1分間あたり ' + (w2 - w1) + ' 文字多く打てます', '2人とも同じ速さ'],
        p[0] + 'は1分間あたり ' + w1 + ' ÷ ' + t1 + ' ＝ ' + r1 + ' 文字；' + p[1] + 'は1分間あたり ' + w2 + ' ÷ ' + t2 + ' ＝ ' + r2 + ' 文字；' + p[1] + '1分間あたり多く打てるのは ' + r2 + ' － ' + r1 + ' ＝ 6 文字です。',
        { mode: 'word', trap: '速さ（効率）を比べるには、まず時間でわって1分間あたりの数を求める' });
    }
  ];

  // =========================================================================
  // 05. MATH-P3-05-MIXEDOPS：四則混合計算（一）（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-05-MIXEDOPS'] = [
    function () { // T01 先乘後加
      var a = H.ri(15, 45), b = H.ri(4, 9), c = H.ri(3, 8), ans = a + b * c;
      return H.mkQ(1, '計算方法:' + a + ' ＋ ' + b + ' × ' + c + ' ＝',
        String(ans), [String((a + b) * c), String(ans + 10), String(a + b + c)],
        'かけ算をしてからたし算：' + a + ' ＋ ' + (b * c) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 先乘後減
      var b = H.ri(4, 9), c = H.ri(4, 8), a = b * c + H.ri(15, 45), ans = a - b * c;
      return H.mkQ(1, '計算方法:' + a + ' － ' + b + ' × ' + c + ' ＝',
        String(ans), [String((a - b) * c), String(ans + 10), String(ans - 5)],
        '先にかけ算を計算する ' + b + ' × ' + c + ' ＝ ' + (b * c) + 'を計算して、次に ' + a + ' － ' + (b * c) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 先除後加
      var d = H.ri(3, 8), q = H.ri(6, 15), b = d * q, a = H.ri(12, 48), ans = a + q;
      return H.mkQ(1, '計算方法:' + a + ' ＋ ' + b + ' ÷ ' + d + ' ＝',
        String(ans), [String(Math.round((a + b) / d) || ans + 5), String(ans + 10), String(a - q > 0 ? a - q : ans + 2)],
        'わり算をしてからたし算：' + a + ' ＋ ' + q + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 先除後減
      var d = H.ri(3, 8), q = H.ri(5, 14), b = d * q, a = q + H.ri(18, 52), ans = a - q;
      return H.mkQ(1, '計算方法:' + a + ' － ' + b + ' ÷ ' + d + ' ＝',
        String(ans), [String(a + q), String(ans + 10), String(Math.max(1, ans - 5))],
        'わり算をしてからひき算：' + a + ' － ' + q + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 圓括號優先（先加後乘）
      var a = H.ri(6, 15), b = H.ri(5, 14), c = H.ri(3, 7), ans = (a + b) * c;
      return H.mkQ(1, '計算しましょう：(' + a + ' ＋ ' + b + ') × ' + c + ' ＝',
        String(ans), [String(a + b * c), String(a * c + b), String(ans + c)],
        '先に（ ）の中を計算：' + (a + b) + ' × ' + c + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 圓括號優先（先減後乘）
      var b = H.ri(8, 16), a = b + H.ri(7, 18), c = H.ri(3, 8), ans = (a - b) * c;
      return H.mkQ(1, '計算しましょう：(' + a + ' － ' + b + ') × ' + c + ' ＝',
        String(ans), [String(a - b * c > 0 ? a - b * c : ans + 10), String((a + b) * c), String(ans + c)],
        '先にかっこの中を計算：' + (a - b) + ' × ' + c + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 圓括號優先（先加後除）
      var d = H.ri(4, 8), q = H.ri(6, 14), a = H.ri(12, 26), b = d * q - a;
      return H.mkQ(1, '計算しましょう：(' + a + ' ＋ ' + b + ') ÷ ' + d + ' ＝',
        String(q), [String(q + 2), String(q - 1), String(a + b)],
        '先にかっこの中を計算：' + (a + b) + ' ÷ ' + d + ' ＝ ' + q + '。', { mode: 'fill' });
    },
    function () { // T08 圓括號優先（先減後除）
      var d = H.ri(3, 8), q = H.ri(7, 15), b = H.ri(14, 28), a = d * q + b;
      return H.mkQ(1, '計算しましょう：(' + a + ' － ' + b + ') ÷ ' + d + ' ＝',
        String(q), [String(q + 2), String(q - 2), String(d * q)],
        '先にかっこの中を計算：' + (a - b) + ' ÷ ' + d + ' ＝ ' + q + '。', { mode: 'fill' });
    },
    function () { // T09 乘加在左（a × b ＋ c）
      var a = H.ri(6, 12), b = H.ri(4, 8), c = H.ri(15, 38), ans = a * b + c;
      return H.mkQ(1, '計算方法:' + a + ' × ' + b + ' ＋ ' + c + ' ＝',
        String(ans), [String(a * (b + c)), String(ans - 10), String(ans + 10)],
        'かけ算をしてからたし算：' + (a * b) + ' ＋ ' + c + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 兩組乘法相加
      var a = H.ri(4, 9), b = H.ri(3, 8), c = H.ri(5, 9), d = H.ri(2, 7), ans = a * b + c * d;
      return H.mkQ(1, '計算方法:' + a + ' × ' + b + ' ＋ ' + c + ' × ' + d + ' ＝',
        String(ans), [String((a * b + c) * d), String(ans + 10), String(Math.abs(a * b - c * d))],
        '先に2つのかけ算を計算：' + (a * b) + ' ＋ ' + (c * d) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 運算次序概念題
      return H.mkQ(1, 'まじった式「80 － (12 ＋ 8) × 3」を計算するとき、最初にどの部分を計算しますか？',
        '12 ＋ 8', ['80 － 12', '8 × 3', '80 － 3'],
        '計算のきまり：「（ ）の中が先、かけ算・わり算が先、たし算・ひき算はあと」なので、一番はじめに（ ）の中の 12 ＋ 8 を計算します。', { mode: 'mc' });
    },
    function () { // T12 購物連買帶減簡單列式
      var p = H.ri(12, 24), q = H.ri(3, 5), paid = 150, ans = paid - p * q;
      return H.mkQ(1, H.pick(H.NAMES) + '150円持っています。 ' + q + ' 箱（1箱 ' + p + ' 円）のクッキーを買うと、残りはいくらですか？',
        ans + ' ユアン', [(p * q) + ' ユアン', ((paid - p) * q) + ' ユアン', (ans + p) + ' ユアン'],
        '150 － ' + p + ' × ' + q + ' ＝ 150 － ' + (p * q) + ' ＝ ' + ans + ' 円です。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 括號內先乘除後加減（如 100 － (12 ＋ 6 × 5)）
      var a = H.ri(10, 20), b = H.ri(4, 7), c = H.ri(3, 6), tot = 100;
      var inner = a + b * c, ans = tot - inner;
      return H.mkQ(2, '計算方法:' + tot + ' － (' + a + ' ＋ ' + b + ' × ' + c + ') ＝（（ ）の中でもかけ算をしてからたし算をするので注意！）',
        String(ans), [String(tot - (a + b) * c > 0 ? tot - (a + b) * c : ans + 20), String(tot - a + b * c), String(inner)],
        '（ ）の中で先にかけ算をしてからたし算：' + a + ' ＋ ' + (b * c) + ' ＝ ' + inner + '；次に計算するのは ' + tot + ' － ' + inner + ' ＝ ' + ans + '。',
        { mode: 'fill', trap: '（ ）の中でかけ算・わり算を先にし忘れる' });
    },
    function () { // T14 [陷阱] 同級乘除由左至右（如 36 ÷ 6 × 2 ＝ 12，非 3！）
      var k = H.ri(4, 9), b = H.pick([4, 6]), a = k * b, c = H.pick([2, 3]);
      var ans = k * c;
      return H.mkQ(2, '計算方法:' + a + ' ÷ ' + b + ' × ' + c + ' ＝（注意：かけ算とわり算は同じ順番なので左から順に計算！）',
        String(ans), [String(Math.max(1, Math.round(a / (b * c)))), String(ans + 2), String(k + c)],
        a + ' ÷ ' + b + ' ＝ ' + k + '、さらに ' + c + ' もちろん ' + ans + '（先にかけないこと： ' + b + ' × ' + c + '！）。',
        { mode: 'fill', trap: '同じ順番のかけ算・わり算で、誤って右のかけ算を先に計算する' });
    },
    function () { // T15 [陷阱] 把兩道分步算式合併為一道綜合橫式（何時要加括號！）
      var a = H.ri(24, 42), b = H.ri(12, 18), c = 6;
      return H.mkQ(2, '「① ' + a + ' ＋ ' + b + ' ＝ ' + (a + b) + '」と「② ' + (a + b) + ' ÷ ' + c + '」を1つの式にまとめると、次のうちどれが正しいですか？',
        '(' + a + ' ＋ ' + b + ') ÷ ' + c,
        [a + ' ＋ ' + b + ' ÷ ' + c, a + ' ÷ ' + c + ' ＋ ' + b, '(' + a + ' － ' + b + ') ÷ ' + c],
        'たし算をしてからわり算をするには、たし算に（ ）をつける必要があります：(' + a + ' ＋ ' + b + ') ÷ ' + c + '！',
        { mode: 'mc', trap: '1つの式にまとめるときに（ ）をつけ忘れる' });
    },
    function () { // T16 [陷阱] 添上圓括號使等式成立
      // 4 + 5 × 6 = 54 -> (4 + 5) × 6
      var a = H.ri(3, 7), b = H.ri(4, 8), c = H.ri(5, 9), target = (a + b) * c;
      return H.mkQ(2, '「' + a + ' ＋ ' + b + ' × ' + c + '」と「(' + a + ' ＋ ' + b + ') × ' + c + '」では、2つの答えの差はいくつですか？',
        String(target - (a + b * c)), [String(target), '0', String(a * c)],
        '（ ）なし ＝ ' + (a + b * c) + '；（ ）あり ＝ ' + target + '；差は ' + (target - (a + b * c)) + '（このように、（ ）は絶対に書き忘れてはいけません！）。',
        { mode: 'fill', trap: '（ ）のある・なしによる答えのちがい' });
    },
    function () { // T17 [陷阱] 哪道算式刪去括號後結果「不變」？
      return H.mkQ(2, '次のどの式の（ ）を消しても、計算の答えが「変わらない」ですか？',
        '(8 × 6) ＋ 25', ['(8 ＋ 6) × 25', '60 － (20 ＋ 15)', '72 ÷ (4 ＋ 5)'],
        '「8 × 6 ＋ 25」はもともと先にかけてからたすので、(8 × 6) の（ ）はなくても同じで、消しても答えは変わりません！ほかの3つは（ ）を消すと計算の順番が変わってしまいます。',
        { mode: 'mc', trap: '必要な（ ）と不要な（ ）の見分け方' });
    },
    function () { // T18 [陷阱] 一件賣貴了還是便宜了（比價混合算式）
      var pSingle = H.ri(14, 22), packN = 4, packP = pSingle * packN - 12;
      var savePerOne = pSingle - packP / packN;
      return H.mkQ(2, 'ティッシュを1パック単品で買うと ' + pSingle + ' 円、4パック入りのセットで買うと全部で ' + packP + ' 円です。セットで買うと、1パックあたり単品よりいくら安くなりますか？',
        savePerOne + ' ユアン', ['12 円', (packP / packN) + ' ユアン', (savePerOne + 2) + ' ユアン'],
        '式：' + pSingle + ' － ' + packP + ' ÷ ' + packN + ' ＝ ' + pSingle + ' － ' + (packP / packN) + ' ＝ ' + savePerOne + ' 円（合計で 12 円安いと答えないように注意！）。',
        { mode: 'fill', trap: '合計の安さではなく1個あたりの安さを問う問題' });
    },
    function () { // T19 [高階] 必須用括號列式的分糖應用題（列式應用題）
      var name = H.pick(H.NAMES), a = H.ri(26, 44), b = H.ri(16, 28), kids = 6;
      var rem = (a + b) % kids;
      b += (kids - rem) % kids;
      var each = (a + b) / kids;
      return H.mkQ(3, '（式を立てる文章題。（ ）を使って1つの式で表しましょう）' + name + 'はいちごあめを ' + a + ' 個、レモンあめを ' + b + ' 個持っています。全部のあめを混ぜて ' + kids + ' 人の友だちに同じ数ずつ分けると、1人何個になりますか？',
        each + ' 穀物', [Math.round(a + b / kids) + ' 穀物', (a + b) + ' 穀物', (each + 2) + ' 穀物'],
        '式：(' + a + ' ＋ ' + b + ') ÷ ' + kids + ' ＝ ' + (a + b) + ' ÷ ' + kids + ' ＝ ' + each + ' 穀物。',
        { mode: 'word', trap: '（ ）をつけて1つの式で表す必要があります（式が間違うと0点になります）' });
    },
    function () { // T20 [高階] 兩款門票合購與找回（列式應用題）
      var pAdult = H.pick([45, 55, 65]), pKid = H.pick([22, 28, 32]);
      var tot = pAdult * 2 + pKid * 3, paid = 300, change = paid - tot;
      return H.mkQ(3, '（式を立てる文章題）展示館の入館料は、おとな1人 ' + pAdult + ' 円、こども1人 ' + pKid + ' 円です。田中さんとおくさんが3人の子どもと一緒に入場し、300円払うとおつりはいくらですか？',
        change + ' ユアン', [tot + ' ユアン', (paid - pAdult - pKid * 3) + ' ユアン', (change + pAdult) + ' ユアン'],
        'おとなは2人（田中さんとおくさん！）：300 － (' + pAdult + ' × 2 ＋ ' + pKid + ' × 3) ＝ 300 － (' + (pAdult * 2) + ' ＋ ' + (pKid * 3) + ') ＝ 300 － ' + tot + ' ＝ ' + change + ' 円です。',
        { mode: 'word', trap: '隠れた人数（ご主人とおくさん＝おとな2人）' });
    }
  ];

  // =========================================================================
  // 06. MATH-P3-06-FRAC1：分數（一）：整體的部分與比較（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-06-FRAC1'] = [
    function () { // T01 看等分圓餅寫分數（附 SVG）
      var d = H.pick([5, 6, 7, 8]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      return H.mkQ(1, '図の円は等しく分けられています。色のついた部分は全体の何分のいくつですか？',
        n + '/' + d, [(d - n) + '/' + d, d + '/' + n, n + '/' + (d - n)],
        '円を等しく ' + d + ' つに分けて（分母）、色がついているのは ' + n + ' つ分（分子）なので、 ' + n + '/' + d + '。',
        { mode: 'fill', svg: H.SVG3.fracPie(d, n) });
    },
    function () { // T02 分數讀法（先讀分母「幾分之」，再讀分子）
      var pack = H.pick([['3/7', '7分の3', '3分の7', '7分3', '3つ7'], ['5/8', '8分の5', '5分の8', '8分5', '5つ8'], ['4/9', '9分の4', '4分の9', '9分4', '4つ9']]);
      return H.mkQ(1, '分数「' + pack[0] + '」の正しい読み方はどれですか？',
        pack[1], [pack[2], pack[3], pack[4]],
        '分数を読むときは、先に分母を読み、「分の」をつけて、最後に分子を読みます：' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 指出分子和分母
      var d = H.ri(6, 11), n = H.ri(2, d - 1);
      return H.mkQ(1, '分数「' + n + '/' + d + '」で、分子と分母はそれぞれいくつですか？',
        '分子は ' + n + '、分母は ' + d,
        ['分子は ' + d + '、分母は ' + n, '分子は ' + (d - n) + '、分母は ' + d, '分子は 1、分母は ' + d],
        '分数の横線の上は分子（' + n + '）、下は分母（' + d + '）。', { mode: 'mc' });
    },
    function () { // T04 同分母分數比較（分子越大越大）
      var d = H.ri(7, 12), a = H.ri(2, 4), b = H.ri(a + 2, d - 1);
      return H.mkQ(1, '「' + a + '/' + d + '」と「' + b + '/' + d + '」のうち、どちらの分数のほうが大きいですか？',
        b + '/' + d, [a + '/' + d, 'どちらも同じ', 'くらべられない'],
        '分母が同じときは、分子が大きいほど分数も大きくなります：' + b + ' ＞ ' + a + 'なので、 ' + b + '/' + d + ' のほうが大きいです。', { mode: 'mc' });
    },
    function () { // T05 同分子分數比較（分母越小反而越大！）
      var n = H.pick([1, 2, 3]), d1 = H.ri(4, 6), d2 = d1 + H.ri(2, 4);
      return H.mkQ(1, '「' + n + '/' + d1 + '」と「' + n + '/' + d2 + '」のうち、どちらの分数のほうが大きいですか？',
        n + '/' + d1, [n + '/' + d2, 'どちらも同じ', 'くらべられない'],
        '同じ1つのケーキを少ない数に分けるほど、1つ分は大きくなります！分子が同じときは、分母が小さいほど分数が大きくなるので、 ' + n + '/' + d1 + ' ＞ ' + n + '/' + d2 + '。', { mode: 'mc' });
    },
    function () { // T06 一個集合的幾分之幾（實物個數，如 12 粒糖的 1/3）
      var d = H.pick([3, 4, 5, 6]), each = H.ri(3, 6), tot = d * each;
      return H.mkQ(1, '1箱のチョコレートが全部で ' + tot + ' 個あります。そのうちの「1/' + d + '」は何個ですか？',
        each + ' 穀物', [d + ' 穀物', (tot - d) + ' 穀物', (each * 2) + ' 穀物'],
        '取ってみろ ' + tot + ' 個を等しく ' + d + ' つに分けると、1つ分は ' + tot + ' ÷ ' + d + ' ＝ ' + each + ' 穀物。', { mode: 'fill' });
    },
    function () { // T07 一組物件的 n/d（如 15 個蘋果的 2/5）
      var d = H.pick([4, 5, 6]), each = H.ri(3, 5), n = H.ri(2, d - 1), tot = d * each, ans = each * n;
      return H.mkQ(1, 'かごに ' + tot + ' 個のみかんがあります。そのうちの「' + n + '/' + d + '」は何個ですか？',
        ans + ' 一つ', [each + ' 一つ', (tot - ans) + ' 一つ', (n * d) + ' 一つ'],
        'まず1つ分を求めます：' + tot + ' ÷ ' + d + ' ＝ ' + each + ' 個； ' + n + ' つ分なので：' + each + ' × ' + n + ' ＝ ' + ans + ' 一つ。', { mode: 'fill' });
    },
    function () { // T08 單位分數個數（如 5/8 有 5 個 1/8）
      var d = H.ri(5, 11), n = H.ri(3, d - 1);
      return H.mkQ(1, '「' + n + '/' + d + '」の中には「1/' + d + '」？',
        n + ' 一つ', [d + ' 一つ', (d - n) + ' 一つ', '1 枚'],
        '分子は ' + n + 'は、 ' + n + ' 個の 1/' + d + ' からできています。', { mode: 'fill' });
    },
    function () { // T09 等於 1 的分數（分子等於分母）
      var d = H.ri(4, 12);
      return H.mkQ(1, '次の分数のうち、大きさがちょうど「1」と等しいものはどれですか。',
        d + '/' + d, ['1/' + d, (d - 1) + '/' + d, '1/2'],
        '全体を ' + d + ' 等分して、その全部の ' + d + ' つ分をとるので、 ' + d + '/' + d + ' ＝ 1。', { mode: 'mc' });
    },
    function () { // T10 同分母三個分數排序（小至大，全對才給分）
      var d = H.pick([9, 11]);
      return H.mkQ(1, '「5/' + d + '、2/' + d + '、8/' + d + '」を【小さい順】に並べましょう（すべて正解で得点）：',
        '2/' + d + ' ＜ 5/' + d + ' ＜ 8/' + d,
        ['8/' + d + ' ＜ 5/' + d + ' ＜ 2/' + d, '2/' + d + ' ＜ 8/' + d + ' ＜ 5/' + d, '5/' + d + ' ＜ 2/' + d + ' ＜ 8/' + d],
        '分母が同じときは分子をそのまま比べます：2 ＜ 5 ＜ 8。', { mode: 'mc' });
    },
    function () { // T11 一星期的幾天用分數表示
      var days = H.pick([2, 3, 4, 5]);
      return H.mkQ(1, '1週間は 7 日間です。そのうちの ' + days + ' 日間は、1週間の何分の何ですか。',
        days + '/7', ['7/' + days, (7 - days) + '/7', days + '/5'],
        '全体が 7 日間で、そのうち ' + days + ' 日間をとるので、7分の ' + days + '（' + days + '/7）。', { mode: 'fill' });
    },
    function () { // T12 一打蘋果中的幾粒
      var k = H.pick([5, 7, 11]);
      return H.mkQ(1, '1ダース（12個）のたまごのうち、 ' + k + ' 個が茶色いたまごです。茶色いたまごは1ダースのたまごの何分の何ですか。',
        k + '/12', ['12/' + k, (12 - k) + '/12', k + '/10'],
        '1ダースは 12 個なので、 ' + k + '/12。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 沒「平均分」不能直接寫成分數！
      return H.mkQ(2, 'けんたは大きなクッキー1枚を適当に大きい方と小さい方の2つに割り、小さい方を食べました。けんたはクッキーの「1/2」を食べたと言えますか。',
        '言えない。同じ大きさに2「等分」していないから',
        ['言える。2つに分けたうちの1つなので 1/2 だから', '言える。2つに分けてあればよいから', '言えない。食べたのは 2/1 だから'],
        '分数の前提は「等分」（1つ分の大きさが完全に同じであること）です！大きさがちがう2つに割ったものは 1/2 と書けません。',
        { mode: 'mc', trap: '「等分」の前提の見落とし' });
    },
    function () { // T14 [陷阱] 同分子分數由【大至小】排列（反直覺！全對才給分）
      var n = H.pick([1, 2, 3]);
      return H.mkQ(2, '「' + n + '/9、' + n + '/5、' + n + '/7、' + n + '/4」を【大きい順】に並べましょう（すべて正解で得点）：',
        n + '/4 ＞ ' + n + '/5 ＞ ' + n + '/7 ＞ ' + n + '/9',
        [n + '/9 ＞ ' + n + '/7 ＞ ' + n + '/5 ＞ ' + n + '/4',
         n + '/4 ＞ ' + n + '/7 ＞ ' + n + '/5 ＞ ' + n + '/9',
         n + '/5 ＞ ' + n + '/4 ＞ ' + n + '/7 ＞ ' + n + '/9'],
        '分子が同じとき、分母が小さいほど分数は大きくなります：4 ＜ 5 ＜ 7 ＜ 9 なので、 ' + n + '/4 ＞ ' + n + '/5 ＞ ' + n + '/7 ＞ ' + n + '/9！',
        { mode: 'mc', trap: '分子が同じ分数で、分母が大きいほど大きいと誤解' });
    },
    function () { // T15 [陷阱] 看圖問「沒有塗色（空白）」佔幾分之幾！（附 SVG）
      var d = H.pick([5, 7, 8]), shaded = H.ri(1, 3);
      var blank = d - shaded;
      while (H.gcd(blank, d) !== 1) { shaded = 1; blank = d - 1; }
      return H.mkQ(2, '図を見て、【白い（色をぬっていない）】部分は全体の何分の何ですか。（色をぬっていない部分を聞いていることに注意！）',
        blank + '/' + d, [shaded + '/' + d, shaded + '/' + blank, d + '/' + blank],
        '全体が ' + d + ' 等分されており、白い部分は ' + blank + ' つ分なので、 ' + blank + '/' + d + 'です（色をぬった部分の ' + shaded + '/' + d + '！）。',
        { mode: 'fill', svg: H.SVG3.fracPie(d, shaded), trap: '色をぬっていない白い部分を問う問題' });
    },
    function () { // T16 [陷阱] 兩個不同大小的整體，各自的 1/2 不一定相等！
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + 'は 500 mL のジュース1本の 1/2 を飲み、' + p[1] + 'は 1 L のジュース1本の 1/2 を飲みました。どちらが多く飲みましたか。',
        p[1] + 'のほうが多く飲んだ', ['2人とも同じ量', p[0] + 'のほうが多く飲んだ', 'くらべられない'],
        'もとにする全体の量がちがうと、それぞれの 1/2 の量もちがいます！' + p[0] + 'は 250 mL 飲み、' + p[1] + 'は 500 mL 飲んだので、 ' + p[1] + ' のほうが多く飲みました！',
        { mode: 'mc', trap: 'もとにする全体がちがう 1/2 を同じとみなす誤り' });
    },
    function () { // T17 [陷阱] 誰吃得多 vs 誰剩下的多（反問剩下！）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, '同じ大きさのケーキが1つずつあります。' + p[0] + 'は 1/4 個食べ、' + p[1] + 'は 1/6 個食べました。【残った】ケーキが多いのはどちらですか。',
        p[1] + 'のほうが多く残った', [p[0] + 'のほうが多く残った', '2人とも同じ量残った', 'くらべられない'],
        p[0] + 'が食べた 1/4 ＞ ' + p[1] + 'が食べた 1/6 です。食べた量が少ないほど残りが多くなるので、 ' + p[1] + ' のほうが多く残りました！',
        { mode: 'mc', trap: '食べた量が少ないほど残りが多くなる' });
    },
    function () { // T18 [陷阱] 填括號使分數比較成立（同分子找合適分母）
      return H.mkQ(2, '「1/6 ＜ 1/□ ＜ 1/3」のとき、□ にあてはまる2つの整数はどれですか。（すべて正解で得点）',
        '4 と 5', ['2 と 3', '7 と 8', '3 と 6'],
        '分子がどちらも 1 のとき、分母は 3 と 6 の間の数（分母が大きいほど分数は小さくなる）になるため、4 と 5 だけが入ります。',
        { mode: 'mc', trap: '分子が同じ分数の不等式では分母の大小が逆になる' });
    },
    function () { // T19 [高階] 實物分配後問「還餘下多少個」（列式應用題）
      var tot = H.pick([24, 30, 36]), d = 6, eatenN = H.pick([2, 3]);
      var eaten = (tot / d) * eatenN, left = tot - eaten;
      return H.mkQ(3, '（式を立てる文章題）箱になしが全部で ' + tot + ' 個あります。お母さんがそのうちの ' + eatenN + '/' + d + ' をご近所さんにあげました。箱の中に【残っている】なしは何個ですか。',
        left + ' 一つ', [eaten + ' 一つ', (tot / d) + ' 一つ', (left - eatenN) + ' 一つ'],
        'あげた数 ＝ ' + tot + ' ÷ ' + d + ' × ' + eatenN + ' ＝ ' + eaten + ' 個、残りの数 ＝ ' + tot + ' － ' + eaten + ' ＝ ' + left + ' 個です（あげた数の ' + eaten + ' 個をそのまま答えないように注意！）。',
        { mode: 'word', trap: 'とった数ではなく残りの個数を求める' });
    },
    function () { // T20 [高階] 一盒糖分別取 1/3 和 1/4（不同分母實物比較）
      var tot = 24, a = tot / 3, b = tot / 4, rem = tot - a - b;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(3, '（式を立てる文章題）箱の中にキャンディが 24 個あります。' + p[0] + 'は全体の 1/3 をとり、' + p[1] + 'は全体の 1/4 をとりました。箱の中に最後に残っているキャンディは何個ですか。',
        rem + ' 穀物', [(a + b) + ' 穀物', a + ' 穀物', (rem + 2) + ' 穀物'],
        p[0] + 'は 24 ÷ 3 ＝ 8 個とり、' + p[1] + 'は 24 ÷ 4 ＝ 6 個とったので、残りは 24 － 8 － 6 ＝ ' + rem + ' 穀物。',
        { mode: 'word', trap: '分母がちがう2つの分数のひき算（具体物）' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ja'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 07. MATH-P3-07-FRAC2：同分母分數加減及與 1 的互化（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-07-FRAC2'] = [
    function () { // T01 同分母真分數加法（和 < 1）
      var d = H.pick([7, 9, 11]), a = H.ri(1, 3), b = H.ri(2, d - a - 1);
      return H.mkQ(1, '計算方法:' + a + '/' + d + ' ＋ ' + b + '/' + d + ' ＝',
        (a + b) + '/' + d, [(a + b) + '/' + (2 * d), Math.abs(b - a) + '/' + d, (a + b + 1) + '/' + d],
        '分母が同じたし算は分母を変えず、分子どうしをたします：' + a + ' ＋ ' + b + ' ＝ ' + (a + b) + '、答えは ' + (a + b) + '/' + d + '（分母どうしをたしてはいけません！）。', { mode: 'fill' });
    },
    function () { // T02 同分母減法
      var d = H.pick([7, 9, 11]), a = H.ri(5, d - 1), b = H.ri(1, a - 2);
      return H.mkQ(1, '計算方法:' + a + '/' + d + ' － ' + b + '/' + d + ' ＝',
        (a - b) + '/' + d, [(a - b) + '/0', (a + b) + '/' + d, (a - b + 1) + '/' + d],
        '分母を変えず、分子どうしをひきます：(' + a + ' － ' + b + ')/' + d + ' ＝ ' + (a - b) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T03 相加剛好等於 1
      var d = H.ri(5, 11), a = H.ri(2, d - 2), b = d - a;
      return H.mkQ(1, '計算方法:' + a + '/' + d + ' ＋ ' + b + '/' + d + ' ＝（整数になおす）',
        '1', [d + '/' + (2 * d), '0', '2'],
        a + '/' + d + ' ＋ ' + b + '/' + d + ' ＝ ' + d + '/' + d + ' ＝ 1。', { mode: 'fill' });
    },
    function () { // T04 1 減去真分數
      var d = H.ri(5, 11), a = H.ri(2, d - 1);
      return H.mkQ(1, '計算しましょう：1 － ' + a + '/' + d + ' ＝',
        (d - a) + '/' + d, [a + '/' + d, (d - a) + '/' + (d - 1), '1/' + d],
        'まず 1 を ' + d + '/' + d + '：' + d + '/' + d + ' － ' + a + '/' + d + ' ＝ ' + (d - a) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T05 補滿 1 填空（a/d ＋ □ ＝ 1）
      var d = H.ri(6, 12), a = H.ri(2, d - 2), need = d - a;
      return H.mkQ(1, '空欄を埋めてください:' + a + '/' + d + ' ＋ □/' + d + ' ＝ 1 のとき、□ にはいくつが入りますか。',
        String(need), [String(a), String(d), String(need + 1)],
        '1 ＝ ' + d + '/' + d + 'なので、□ ＝ ' + d + ' － ' + a + ' ＝ ' + need + '。', { mode: 'fill' });
    },
    function () { // T06 同分母三個分數連加（和 < 1）
      var d = H.pick([9, 11]), a = 1, b = 2, c = 4;
      return H.mkQ(1, '計算方法:' + a + '/' + d + ' ＋ ' + b + '/' + d + ' ＋ ' + c + '/' + d + ' ＝',
        (a + b + c) + '/' + d, [(a + b + c) + '/' + (3 * d), (a + b) + '/' + d, (a + b + c + 1) + '/' + d],
        '分母を変えず、分子を順にたします：1 ＋ 2 ＋ 4 ＝ 7 となり、答えは ' + (a + b + c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T07 同分母三個分數連減
      var d = H.pick([9, 11]), a = d - 1, b = 2, c = 3;
      return H.mkQ(1, '計算方法:' + a + '/' + d + ' － ' + b + '/' + d + ' － ' + c + '/' + d + ' ＝',
        (a - b - c) + '/' + d, [(a - b + c) + '/' + d, (b + c) + '/' + d, (a - b - c + 1) + '/' + d],
        '(' + a + ' － ' + b + ' － ' + c + ')/' + d + ' ＝ ' + (a - b - c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T08 1 連減兩個真分數
      var d = H.pick([7, 9, 11]), a = 2, b = 3;
      return H.mkQ(1, '計算しましょう：1 － ' + a + '/' + d + ' － ' + b + '/' + d + ' ＝',
        (d - a - b) + '/' + d, [(a + b) + '/' + d, (d - a + b) + '/' + d, (d - a) + '/' + d],
        '1 を ' + d + '/' + d + '：(' + d + ' － ' + a + ' － ' + b + ')/' + d + ' ＝ ' + (d - a - b) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T09 同分母加減混合（無括號）
      var d = H.pick([7, 9, 11]), a = H.ri(4, 6), b = H.ri(1, 3), c = 2;
      return H.mkQ(1, '計算方法:' + a + '/' + d + ' － ' + b + '/' + d + ' ＋ ' + c + '/' + d + ' ＝',
        (a - b + c) + '/' + d, [(a - b - c >= 0 ? a - b - c : 1) + '/' + d, (a + b + c) + '/' + d, (a - b + c) + '/' + (3 * d)],
        '左から右へ順に分子を計算します：' + a + ' － ' + b + ' ＋ ' + c + ' ＝ ' + (a - b + c) + '、答えは ' + (a - b + c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T10 吃薄餅合共（應用題）
      var p = H.pickTwo(H.NAMES), d = 9, a = H.ri(2, 3), b = H.ri(2, 4);
      return H.mkQ(1, 'ピザ1枚を ' + d + ' 切れに等分しました。' + p[0] + 'は ' + a + '/' + d + ' 個食べ、' + p[1] + 'は ' + b + '/' + d + ' 個食べました。2人合わせてピザを何個食べましたか。',
        (a + b) + '/' + d + ' 一つ', [(a + b) + '/' + (2 * d) + ' 一つ', (d - a - b) + '/' + d + ' 一つ', Math.abs(a - b) + '/' + d + ' 一つ'],
        a + '/' + d + ' ＋ ' + b + '/' + d + ' ＝ ' + (a + b) + '/' + d + ' 一つ。', { mode: 'fill' });
    },
    function () { // T11 繩子剪去後餘下
      var d = 11, a = 9, b = H.ri(3, 5);
      return H.mkQ(1, '1本のひもの長さは ' + a + '/' + d + ' mで、 ' + b + '/' + d + ' m のあと、残りは何 m ですか。',
        (a - b) + '/' + d + ' m', [(a + b) + '/' + d + ' m', b + '/' + d + ' m', (d - a + b) + '/' + d + ' m'],
        a + '/' + d + ' － ' + b + '/' + d + ' ＝ ' + (a - b) + '/' + d + ' mです。', { mode: 'fill' });
    },
    function () { // T12 與 1 互化判斷（多個分數相加是否等於 1）
      var d = 8;
      return H.mkQ(1, '次の式のうち、答えがちょうど「1」になるのはどれですか。',
        '3/8 ＋ 5/8', ['3/8 ＋ 4/8', '1/4 ＋ 2/4', '5/9 ＋ 3/9'],
        '3/8 ＋ 5/8 ＝ 8/8 ＝ 1 です。ほかの3つは分子の和が分母と等しくありません。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 經典錯誤辨析：分母不可相加！（如 2/7 ＋ 3/7 ≠ 5/14！）
      var d = H.pick([7, 9, 11]), a = 2, b = 3;
      return H.mkQ(2, 'はるとは「' + a + '/' + d + ' ＋ ' + b + '/' + d + '」を計算して答えを「' + (a + b) + '/' + (2 * d) + '」と書きました。どこがまちがっていますか。正しい答えはいくつですか。',
        '分母が同じたし算では分母どうしをたしてはいけません。正しい答えは ' + (a + b) + '/' + d,
        ['計算は合っています。答えはまさに ' + (a + b) + '/' + (2 * d), '分子どうしをたしてはいけません。正しい答えは ' + a + '/' + (2 * d), '正しい答えは 1'],
        '分母が同じ分数のたし算は「分けた数（分母）を変えず、とった分（分子）だけをたす」という意味なので、答えは ' + (a + b) + '/' + d + '。',
        { mode: 'mc', trap: '分母が同じたし算・ひき算で分母も計算してしまう誤り' });
    },
    function () { // T14 [陷阱] 問「還餘下幾分之幾」（先加兩人吃的再用 1 減！）
      var p = H.pickTwo(H.NAMES), d = 9, a = H.ri(2, 3), b = H.ri(2, 4), rem = d - a - b;
      return H.mkQ(2, 'ケーキが1つあります。' + p[0] + 'は ' + a + '/' + d + ' 個食べ、' + p[1] + 'は ' + b + '/' + d + ' 個食べました。このケーキは【あと】何分の何残っていますか。',
        rem + '/' + d, [(a + b) + '/' + d, (d - a) + '/' + d, (d - b) + '/' + d],
        '2人合わせて食べたのは ' + (a + b) + '/' + d + 'なので、残りは 1 － ' + (a + b) + '/' + d + ' ＝ ' + rem + '/' + d + 'です（2人合わせて食べた量を答えないように注意！）。',
        { mode: 'fill', trap: '食べたあとに残りの割合を問うひっかけ' });
    },
    function () { // T15 [陷阱] 同分母相減等於 0
      var d = H.ri(5, 11), a = H.ri(2, d - 1);
      return H.mkQ(2, '計算方法:' + a + '/' + d + ' － ' + a + '/' + d + ' ＝',
        '0', ['1', '0/0', '1/' + d],
        '同じ2つの数をひくと必ず 0 になります（0/' + d + ' ＝ 0）。', { mode: 'mc', trap: '同じ分数のひき算を 1 や 0/0 と書く誤り' });
    },
    function () { // T16 [陷阱] 含括號的 1 減去分數和（1 － (a/d ＋ b/d)）
      var d = 11, a = H.ri(2, 4), b = H.ri(3, 5), rem = d - a - b;
      return H.mkQ(2, '計算しましょう：1 － (' + a + '/' + d + ' ＋ ' + b + '/' + d + ') ＝',
        rem + '/' + d, [(d - a + b) + '/' + d, (a + b) + '/' + d, (rem + 1) + '/' + d],
        'まずかっこ（　）の中の ' + a + '/' + d + ' ＋ ' + b + '/' + d + ' ＝ ' + (a + b) + '/' + d + 'を計算し、次に 1（' + d + '/' + d + '）からひくと、 ' + rem + '/' + d + '。',
        { mode: 'fill', trap: 'かっこの前のマイナスでかっこをはずすときの符号ミス' });
    },
    function () { // T17 [陷阱] 減法未知數（a/d － □/d ＝ b/d）
      var d = 11, a = 9, b = H.ri(2, 5), x = a - b;
      return H.mkQ(2, '空欄を埋めてください:' + a + '/' + d + ' － □/' + d + ' ＝ ' + b + '/' + d + '、□のマスにどれくらい詰めるべきですか?',
        String(x), [String(a + b), String(d - b), String(x + 1)],
        '分子どうしをひきます：' + a + ' － □ ＝ ' + b + ' → □ ＝ ' + a + ' － ' + b + ' ＝ ' + x + '。',
        { mode: 'fill', trap: '分数のひき算でわからないひく数を求める' });
    },
    function () { // T18 [陷阱] 逆向比較分數（「甲比乙多 2/9，知甲求乙」）
      var d = 9, a = 7, diff = 2, b = a - diff;
      return H.mkQ(2, '赤いテープの長さは ' + a + '/' + d + ' m で、黄色の紙テープより' + diff + '/' + d + ' m 「長い」です。黄色の紙テープの長さは何 m ですか。',
        b + '/' + d + ' m', ['1 m', (a + diff) + '/' + d + ' m', (d - b) + '/' + d + ' m'],
        '赤い紙テープのほうが長いので、黄色の紙テープのほうが短くなります。ひき算で求めます：' + a + '/' + d + ' － ' + diff + '/' + d + ' ＝ ' + b + '/' + d + ' mです。',
        { mode: 'fill', trap: '「長い」という言葉にだまされずひき算する逆思考' });
    },
    function () { // T19 [高階] 全班人數三部分（步行＋坐車＋其餘，列式應用題）
      var d = 11, w = 3, bus = 5, rem = d - w - bus;
      return H.mkQ(3, '（式を立てる文章題）クラスのみんなのうち、歩いて登校する人は全体の ' + w + '/' + d + '、バスで登校する人は全体の ' + bus + '/' + d + 'で、残りは全員電車で登校します。電車で登校する人はクラス全体の何分の何ですか。（かっこを使った式を立てましょう）',
        rem + '/' + d, [(w + bus) + '/' + d, (bus - w) + '/' + d, (d - w) + '/' + d],
        '式：1 － (' + w + '/' + d + ' ＋ ' + bus + '/' + d + ') ＝ 1 － ' + (w + bus) + '/' + d + ' ＝ ' + rem + '/' + d + '。',
        { mode: 'word', trap: 'クラス全体を 1 としてかっこを使ってひき算する' });
    },
    function () { // T20 [高階] 喝去再倒回（加減混合生活題）
      var d = 9, start = 7, drink = 4, add = 5;
      var ans = start - drink + add; // 8/9
      return H.mkQ(3, '（式を立てる文章題）水とうの中に水がはじめ ' + start + '/' + d + ' L 入っていました。体育の授業で ' + drink + '/' + d + ' L 飲み、休み時間にさらに ' + add + '/' + d + ' L 入れました。今、水とうの中に水は何 L ありますか。また、1 L いっぱいにするにはあと何 L 必要ですか。',
        '今ある水は ' + ans + '/' + d + ' L、あと ' + (d - ans) + '/' + d + ' L',
        ['今ある水は ' + (start - drink) + '/' + d + ' L、あと ' + (d - start + drink) + '/' + d + ' L',
         '今ある水は 1 L、あと 0 L',
         '今ある水は ' + (ans - 1) + '/' + d + ' L、あと ' + (d - ans + 1) + '/' + d + ' L'],
        '今ある水 ＝ ' + start + '/' + d + ' － ' + drink + '/' + d + ' ＋ ' + add + '/' + d + ' ＝ ' + ans + '/' + d + ' L、1 L まであと 1 － ' + ans + '/' + d + ' ＝ ' + (d - ans) + '/' + d + ' L です。',
        { mode: 'word', trap: '分数のたし算・ひき算と 1 までの残りを問う2問構成' });
    }
  ];

  // =========================================================================
  // 08. MATH-P3-08-MMKM：毫米（mm）與公里（km）（20 種題型，附直尺 SVG！）
  // =========================================================================
  B.P3['MATH-P3-08-MMKM'] = [
    function () { // T01 0 cm 起讀直尺毫米長度（附 SVG）
      var mm = H.pick([24, 33, 38, 42, 47, 53]);
      return H.mkQ(1, '図のものさしを見て、この消しゴムの長さは何ミリメートル（mm）ですか。',
        mm + ' mm', [H.fmt(mm / 10, 1) + ' mm', (mm + 10) + ' mm', (mm - 5) + ' mm'],
        '0 cm に合わせて測ると、 ' + Math.floor(mm / 10) + ' cm より ' + (mm % 10) + ' 目もり進んでいるので、 ' + mm + ' mm（' + mm + ' mm）。',
        { mode: 'fill', svg: H.SVG3.ruler(0, mm, '消しゴム') });
    },
    function () { // T02 厘米化毫米（1 cm ＝ 10 mm）
      var cm = H.ri(4, 18);
      return H.mkQ(1, cm + ' センチメートル（cm）は何ミリメートル（mm）ですか？',
        (cm * 10) + ' mm', [(cm * 100) + ' mm', (cm * 1000) + ' mm', cm + ' mm'],
        '1 cm ＝ 10 mm なので、 ' + cm + ' × 10 ＝ ' + (cm * 10) + ' mm。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X cm Y mm 化毫米
      var cm = H.ri(3, 9), mm = H.ri(2, 8), tot = cm * 10 + mm;
      return H.mkQ(1, '「' + cm + ' cm ' + mm + ' mm」は何 mm ですか？',
        tot + ' mm', [(cm * 100 + mm) + ' mm', (cm + mm) + ' mm', (tot + 10) + ' mm'],
        cm + ' cm ＝ ' + (cm * 10) + ' mm と ' + mm + ' mm ＝ ' + tot + ' mm。', { mode: 'fill' });
    },
    function () { // T04 毫米化複名數（cm 和 mm）
      var cm = H.ri(5, 14), mm = H.ri(1, 9), tot = cm * 10 + mm;
      return H.mkQ(1, tot + ' mm は何 cm 何 mm ですか？',
        cm + ' cm ' + mm + ' mm', [mm + ' cm ' + cm + ' mm', (cm + 1) + ' cm ' + mm + ' mm', '0 cm ' + tot + ' mm'],
        tot + ' ÷ 10 ＝ ' + cm + ' cm あまり ' + mm + ' mm。', { mode: 'mc' });
    },
    function () { // T05 公里化米（1 km ＝ 1000 m）
      var km = H.ri(2, 9);
      return H.mkQ(1, km + ' キロメートル（km）は何メートル（m）ですか？',
        (km * 1000) + ' m', [(km * 100) + ' m', (km * 10) + ' m', (km * 10000) + ' m'],
        '1 km ＝ 1000 m なので、 ' + km + ' km ＝ ' + (km * 1000) + ' mです。', { mode: 'fill' });
    },
    function () { // T06 複合單位：X km Y m 化米
      var km = H.ri(2, 7), m = H.pick([150, 240, 380, 650, 820]), tot = km * 1000 + m;
      return H.mkQ(1, '「' + km + ' km ' + m + ' m」は何 m ですか？',
        tot + ' m', [(km * 100 + m) + ' m', (km + m) + ' m', (tot + 100) + ' m'],
        km + ' km ＝ ' + (km * 1000) + ' m と ' + m + ' メートル ＝ ' + tot + ' mです。', { mode: 'fill' });
    },
    function () { // T07 米化複名數（km 和 m）
      var km = H.ri(3, 8), m = H.pick([250, 420, 680, 750]), tot = km * 1000 + m;
      return H.mkQ(1, tot + ' m は何 km 何 m ですか？',
        km + ' km ' + m + ' m', [(km * 10) + ' km ' + m + ' m', km + ' km ' + (m / 10) + ' m', (km + 1) + ' km ' + m + ' m'],
        '1000 m ごとに 1 km なので、 ' + tot + ' メートル ＝ ' + km + ' km ' + m + ' mです。', { mode: 'mc' });
    },
    function () { // T08 選擇合適長度單位（mm / cm / m / km）
      var pack = H.pick([
        ['1円玉1枚の厚さ', 'ミリメートル（mm）', 'センチメートル（cm）', 'メートル（m）', 'キロメートル（km）'],
        ['海底トンネルの長さ', 'キロメートル（km）', 'センチメートル（cm）', 'ミリメートル（mm）', 'デシメートル'],
        ['算数の教科書1冊の厚さ', 'ミリメートル（mm）', 'メートル（m）', 'キロメートル（km）', 'リットル（L）'],
        ['マラソンの総距離', 'キロメートル（km）', 'ミリメートル（mm）', 'センチメートル（cm）', 'グラム（g）']
      ]);
      return H.mkQ(1, '「' + pack[0] + '」をはかるのに、一番ふさわしい長さの単位はどれですか？',
        pack[1], [pack[2], pack[3], pack[4]],
        'とてもうすいものや細いものにはミリメートル（mm）、長い道のり・トンネル・マラソンにはキロメートル（km）を使います。', { mode: 'mc' });
    },
    function () { // T09 米化毫米（1 m ＝ 1000 mm）
      var m = H.ri(2, 6);
      return H.mkQ(1, m + ' m は何 mm ですか？',
        (m * 1000) + ' mm', [(m * 100) + ' mm', (m * 10) + ' mm', (m * 10000) + ' mm'],
        '1 m ＝ 100 cm ＝ 1000 mm なので、 ' + m + ' メートル ＝ ' + (m * 1000) + ' mm。', { mode: 'fill' });
    },
    function () { // T10 400 米運動場跑幾圈是 2 公里
      var km = H.pick([2, 4]);
      var laps = (km * 1000) / 400;
      return H.mkQ(1, 'グラウンドのトラック1周は 400 m です。合計 ' + km + ' km 走るには、何周走る必要がありますか？',
        laps + ' 周', [(laps * 2) + ' 周', (laps - 1) + ' 周', (km * 4) + ' 周'],
        km + ' km ＝ ' + (km * 1000) + ' m、' + (km * 1000) + ' ÷ 400 ＝ ' + laps + ' 周です。', { mode: 'fill' });
    },
    function () { // T11 簡單長度加減（單位已統一）
      var a = H.ri(35, 65), b = H.ri(18, 32);
      return H.mkQ(1, '赤いリボンは ' + a + ' mm、青いリボンは ' + b + ' mm です。2本あわせると長さは何 mm ですか？',
        (a + b) + ' mm', [(a - b) + ' mm', (a + b) * 10 + ' mm', (a + b + 10) + ' mm'],
        a + ' ＋ ' + b + ' ＝ ' + (a + b) + ' mm。', { mode: 'fill' });
    },
    function () { // T12 半公里等於多少米
      return H.mkQ(1, '「1 km の半分」は何 m ですか？',
        '500 m', ['50 m', '5000 m', '100 m'],
        '1 km ＝ 1000 m なので、1 km の半分 ＝ 1000 ÷ 2 ＝ 500 m です。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 斷尺量度！（物件由 2 cm 開始量，附直尺 SVG！）
      var startMm = 20, lenMm = H.pick([26, 33, 37, 42]);
      var endMm = startMm + lenMm;
      return H.mkQ(2, '図を見てください。クリップは 0 cm のめもりに合っていません！2 cm のところからはかり始めています。実際の長さは何ミリメートル（mm）ですか？',
        lenMm + ' mm', [endMm + ' mm', (endMm - 10) + ' mm', (lenMm + 10) + ' mm'],
        '終わりのめもりから始めのめもりをひく必要があります：' + endMm + ' mm － ' + startMm + ' mm ＝ ' + lenMm + ' mm（終わりのめもりをそのまま読んではいけません： ' + endMm + ' mm！）。',
        { mode: 'fill', svg: H.SVG3.ruler(startMm, lenMm, 'クリップ'), trap: '途中からはかるとき始めのめもりをひき忘れる' });
    },
    function () { // T14 [陷阱] 複合單位中間補零（3 km 45 m ＝ 3045 m，不是 345 m！）
      var km = H.ri(2, 8), m = H.ri(15, 85), tot = km * 1000 + m;
      return H.mkQ(2, '「' + km + ' km ' + m + ' m」は何 m ですか？（百の位に 0 を入れることに気をつけましょう！）',
        tot + ' m', [(km * 100 + m) + ' m', (km * 1000 + m * 10) + ' m', (km + m) + ' m'],
        km + ' km ＝ ' + (km * 1000) + ' m と ' + m + ' メートル ＝ ' + tot + ' m（ ' + (km * 100 + m) + ' m ではありません！）。',
        { mode: 'fill', trap: 'km を m に直すとき百の位の 0 を忘れる' });
    },
    function () { // T15 [陷阱] 混合單位由短至長排序（mm, cm, m, km，全對才給分）
      return H.mkQ(2, '「800 mm、2 m、150 cm、1 km」を【短い順】にならべましょう（全問正解で得点）：',
        '800 mm ＜ 150 cm ＜ 2 m ＜ 1 km',
        ['150 cm ＜ 800 mm ＜ 2 m ＜ 1 km', '2 m ＜ 150 cm ＜ 800 mm ＜ 1 km', '1 km ＜ 2 m ＜ 150 cm ＜ 800 mm'],
        'すべて cm に直して比べます：800 mm ＝ 80 cm ＜ 150 cm ＜ 2 m ＝ 200 cm ＜ 1 km ＝ 100000 cm。',
        { mode: 'mc', trap: 'ちがう長さの単位を比べるとき数字だけ見ない' });
    },
    function () { // T16 [陷阱] 混合單位減法（1 km － 350 m 或 5 cm － 18 mm）
      var cm = H.ri(5, 9), mm = H.ri(14, 38), ans = cm * 10 - mm;
      return H.mkQ(2, 'もとの長さが ' + cm + ' cm のえんぴつを、 ' + mm + ' mm 使ったあと、残りは何「mm」ですか？',
        ans + ' mm', [(cm - mm > 0 ? cm - mm : mm - cm) + ' mm', (cm * 100 - mm) + ' mm', (ans + 10) + ' mm'],
        cm + ' cm ＝ ' + (cm * 10) + ' mm、' + (cm * 10) + ' － ' + mm + ' ＝ ' + ans + ' mm。',
        { mode: 'fill', trap: 'cm と mm をそろえずにそのままひき算する' });
    },
    function () { // T17 [陷阱] 比較「3 km 80 m」與「3 800 m」
      var km = H.ri(2, 6), m = H.pick([50, 60, 80]);
      var v1 = km * 1000 + m, v2 = km * 1000 + m * 10;
      return H.mkQ(2, '「' + km + ' km ' + m + ' m」と「' + v2 + ' m」では、どちらが長いですか？ちがいは何 m ですか？',
        v2 + ' m のほうが長く、ちがいは ' + (v2 - v1) + ' m',
        ['どちらも同じ長さ', km + ' km ' + m + ' m のほうが長く、ちがいは ' + (v2 - v1) + ' m', v2 + ' m のほうが長く、ちがいは ' + m + ' m'],
        km + ' km ' + m + ' メートル ＝ ' + v1 + ' m は、 ' + v2 + ' m より短く、ちがいは ' + v2 + ' － ' + v1 + ' ＝ ' + (v2 - v1) + ' m です！',
        { mode: 'mc', trap: '3 km 80 m を 3800 m とかんちがいする' });
    },
    function () { // T18 [陷阱] 疊書厚度計算（mm 化 cm）
      var mm = H.pick([15, 25, 35]), n = 4, totMm = mm * n, totCm = totMm / 10;
      return H.mkQ(2, 'まんがの本1冊の厚さは ' + mm + ' mm です。同じまんがの本を ' + n + ' 冊重ねると、全体の厚さは何「cm」になりますか？',
        totCm + ' センチメートル', [totMm + ' センチメートル', (totMm * 10) + ' センチメートル', (totCm + 1) + ' センチメートル'],
        '全体の厚さ ＝ ' + mm + ' × ' + n + ' ＝ ' + totMm + ' mm ＝ ' + totCm + ' cm（問題が聞いているのは cm なのに注意！）。',
        { mode: 'fill', trap: 'mm の答えを cm に直し忘れる' });
    },
    function () { // T19 [高階] 行山總距離與還差幾米達目標（列式應用題）
      var targetKm = 3, walked = H.pick([1450, 1680, 1850]), rem = targetKm * 1000 - walked;
      return H.mkQ(3, '（式を書く文章題）ハイキングコースの全長は ' + targetKm + ' km で、けんたさんはもう ' + walked + ' m 歩きました。ゴールに着くまで、あと何 m 歩く必要がありますか？',
        rem + ' m', [(walked - targetKm) + ' m', (rem + 1000) + ' m', (targetKm * 100 - walked > 0 ? targetKm * 100 - walked : rem - 100) + ' m'],
        targetKm + ' km ＝ ' + (targetKm * 1000) + ' m で、残りは ' + (targetKm * 1000) + ' － ' + walked + ' ＝ ' + rem + ' mです。',
        { mode: 'word', trap: 'km を m に直してからくり下がりのあるひき算をする' });
    },
    function () { // T20 [高階] 三段接駁長度（含重疊 8 mm 貼合）
      var len = 45, ov = 8; // 兩條各長 45 mm 的紙條重疊 8 mm 貼成一條長紙條
      var ans = len * 2 - ov;
      return H.mkQ(3, '（式を書く文章題）長さ ' + len + ' mm のテープを2本つなげて1本の長いテープにします。重なったのりしろの部分は ' + ov + ' mm です。つなげたあとのテープ全体の長さは何 mm ですか？',
        ans + ' mm', [(len * 2) + ' mm', (len * 2 + ov) + ' mm', (len * 2 - 2 * ov) + ' mm'],
        '式：' + len + ' × 2 － ' + ov + ' ＝ 90 － ' + ov + ' ＝ ' + ans + ' mm（重なった部分は1回だけひきます！）。',
        { mode: 'word', trap: 'つなげるときは重なった長さを1回分ひく' });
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
      return H.mkQ(1, '「午後 ' + h + ':' + pad2(m) + '」を24時間制で表しましょう（全問正解で得点）：',
        ans, [pad2(h) + ':' + pad2(m), pad2(h + 10) + ':' + pad2(m), '午後 ' + ans],
        '午後の時刻は「時」に 12 をたして、「午後」をとります：' + h + ' ＋ 12 ＝ ' + (h + 12) + '、答えは ' + ans + '。', { mode: 'mc' });
    },
    function () { // T02 上午 12 小時制轉 24 小時制（補前導 0！）
      var h = H.ri(6, 9), m = H.pick([8, 15, 30, 42]);
      var ans = pad2(h) + ':' + pad2(m);
      return H.mkQ(1, '「午前 ' + h + ':' + pad2(m) + '」を24時間制で表しましょう（全問正解で得点）：',
        ans, [pad2(h + 12) + ':' + pad2(m), '午前 ' + ans, h + ':' + pad2(m) + '0'],
        '午前1時から11時は「時」の数字をそのまま使い（1けたのときは前に 0 をつけて）、「午前」をとって次のように書きます： ' + ans + '。', { mode: 'mc' });
    },
    function () { // T03 看電子鐘（24 小時制）轉 12 小時制（附 SVG）
      var h24 = H.ri(13, 22), m = H.pick([10, 25, 40, 55]);
      var h12 = h24 - 12;
      var tStr = pad2(h24) + ':' + pad2(m);
      return H.mkQ(1, '図の24時間制のデジタル時計を見て、12時間制に直しましょう（午前／午後も書くこと。全問正解で得点）：',
        '午後 ' + h12 + ':' + pad2(m),
        ['午前 ' + h12 + ':' + pad2(m), '午後 ' + h24 + ':' + pad2(m), '午後 ' + (h12 + 2) + ':' + pad2(m)],
        h24 + ' ＞ 12 なので、12 をひいて午後 ' + h12 + ':' + pad2(m) + '。',
        { mode: 'mc', svg: H.SVG3.clockDigital(tStr) });
    },
    function () { // T04 分化秒（1 分鐘 ＝ 60 秒）
      var min = H.ri(2, 6);
      return H.mkQ(1, min + ' 分は何秒ですか？',
        (min * 60) + ' 秒', [(min * 100) + ' 秒', (min * 10) + ' 秒', (min + 60) + ' 秒'],
        '1 分 ＝ 60 秒なので、 ' + min + ' × 60 ＝ ' + (min * 60) + ' 秒。', { mode: 'fill' });
    },
    function () { // T05 分和秒化秒（如 2 分 25 秒）
      var min = H.ri(1, 4), sec = H.ri(12, 48), tot = min * 60 + sec;
      return H.mkQ(1, '「' + min + ' 分 ' + sec + ' 秒」は全部で何秒ですか？',
        tot + ' 秒', [(min * 100 + sec) + ' 秒', (min + sec) + ' 秒', (tot + 60) + ' 秒'],
        min + ' × 60 ＋ ' + sec + ' ＝ ' + (min * 60) + ' ＋ ' + sec + ' ＝ ' + tot + ' 秒。', { mode: 'fill' });
    },
    function () { // T06 秒化分和秒（如 145 秒）
      var min = H.ri(2, 4), sec = H.ri(10, 50), tot = min * 60 + sec;
      return H.mkQ(1, tot + ' 秒は何分何秒ですか？',
        min + ' 分 ' + sec + ' 秒', [(min - 1) + ' 分 ' + (sec + 60) + ' 秒', (min + 1) + ' 分 ' + sec + ' 秒', '1 分 ' + (tot - 100) + ' 秒'],
        tot + ' ÷ 60 ＝ ' + min + ' 分あまり ' + sec + ' 秒。', { mode: 'mc' });
    },
    function () { // T07 秒針走 1 大格是幾秒
      var big = H.ri(2, 7);
      return H.mkQ(1, '時計の秒針が数字の 12 から時計回りに数字の ' + big + 'まで進むと、何秒たちますか？',
        (big * 5) + ' 秒', [big + ' 秒', (big * 10) + ' 秒', (big * 60) + ' 秒'],
        '秒針は大きな1目盛りで 5 秒進むので、 ' + big + ' 目盛り ＝ ' + big + ' × 5 ＝ ' + (big * 5) + ' 秒。', { mode: 'fill' });
    },
    function () { // T08 24 小時制計算經過時間（整小時／分鐘）
      var h1 = H.ri(9, 13), m1 = 15, dh = H.ri(2, 4), dm = 20;
      var h2 = h1 + dh, m2 = m1 + dm;
      return H.mkQ(1, '映画は ' + pad2(h1) + ':' + pad2(m1) + ' に始まり、 ' + pad2(h2) + ':' + pad2(m2) + ' に終わりました。映画の上映時間はどれだけですか？',
        dh + ' 時間 ' + dm + ' 分', [(dh + 1) + ' 時間 ' + dm + ' 分', dh + ' 時間 ' + (dm + 15) + ' 分', (dh - 1) + ' 時間 ' + dm + ' 分'],
        pad2(h2) + ':' + pad2(m2) + ' － ' + pad2(h1) + ':' + pad2(m1) + ' ＝ ' + dh + ' 時間 ' + dm + ' 分です。', { mode: 'mc' });
    },
    function () { // T09 24 小時制推算結束時間
      var h1 = H.ri(14, 17), m1 = 20, dh = 2, dm = 35;
      return H.mkQ(1, 'コンサートは ' + pad2(h1) + ':' + pad2(m1) + ' に始まり、 ' + dh + ' 時間 ' + dm + ' 分間続きました。コンサートが終わったのは何時ですか？（24時間制で答えましょう）',
        pad2(h1 + dh) + ':' + pad2(m1 + dm),
        [pad2(h1 + dh - 12) + ':' + pad2(m1 + dm), pad2(h1 + dh + 1) + ':' + pad2(m1 + dm), pad2(h1 + dh) + ':' + pad2(m1)],
        '時どうし、分どうしをたします：' + pad2(h1 + dh) + ':' + pad2(m1 + dm) + '。', { mode: 'fill' });
    },
    function () { // T10 選擇合適時間單位（秒 / 分 / 時）
      var pack = H.pick([
        ['100 m 走を走りきる', '秒', '分', '営業時間', '日'],
        ['手を1回たたく', '秒', '分', '営業時間', '週間'],
        ['算数の授業を1時間受ける', '分', '秒', '営業時間', '日']
      ]);
      return H.mkQ(1, '「' + pack[0] + '」にかかる時間には、どの単位を使うのが一番よいですか？',
        pack[1], [pack[2], pack[3], pack[4]],
        'とても短い動きや短距離走には「秒」、1回の授業（約 35 分）には「分」を使います。', { mode: 'mc' });
    },
    function () { // T11 24 小時制比較先後
      return H.mkQ(1, '同じ日の中で、いちばん「早い」時刻はどれですか？',
        '08:45', ['13:10', '09:05', '18:00'],
        '24時間制ではそのまま数字の大きさを比べます。08:45 が一番小さいので、最も早いです。', { mode: 'mc' });
    },
    function () { // T12 一天等於 24 小時
      return H.mkQ(1, '時計の短い針がちょうど「2周」すると、どれだけの時間がたちますか？',
        '1日（24時間）', ['12時間', '2時間', '60分'],
        '時針が1周すると 12 時間なので、2周 ＝ 24 時間 ＝ 1日です。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 午夜 12:15（上午 12:15）轉 24 小時制 ＝ 00:15！（頭號香港必考大伏！）
      var m = H.pick([10, 15, 25, 40]);
      return H.mkQ(2, '深夜の「午前 12:' + pad2(m) + '」を24時間制で表しましょう（全問正解で得点。真夜中の時刻に注意！）：',
        '00:' + pad2(m), ['12:' + pad2(m), '24:' + pad2(m), '01:' + pad2(m)],
        '真夜中の12時は1日の始まりなので、24時間制では「00」時と表します！よって午前 12:' + pad2(m) + ' ＝ 00:' + pad2(m) + '（12:' + pad2(m) + ' は昼です！）。',
        { mode: 'mc', trap: '真夜中の午前12時は24時間制では00時になる' });
    },
    function () { // T14 [陷阱] 中午「下午 12:30」轉 24 小時制 ＝ 12:30（不可加 12 變 24:30！）
      var m = H.pick([15, 20, 30, 45]);
      return H.mkQ(2, '正午の「午後 12:' + pad2(m) + '」を24時間制で表しましょう（全問正解で得点）：',
        '12:' + pad2(m), ['24:' + pad2(m), '00:' + pad2(m), '午後 12:' + pad2(m)],
        '昼の12時から12時59分までは、24時間制でも 12 をたさず「12」のまま、つまり 12:' + pad2(m) + '（ありません：24:' + pad2(m) + '！）。',
        { mode: 'mc', trap: '昼の午後12時に 12 をたして24時とかんちがいする' });
    },
    function () { // T15 [陷阱] 電子鐘 00:35 轉 12 小時制 ＝ 上午 12:35（附 SVG）
      var m = H.pick([18, 25, 35, 50]);
      return H.mkQ(2, '図のデジタル時計を見て、12時間制でこの時刻を書きましょう（全問正解で得点）：',
        '午前 12:' + pad2(m), ['午後 12:' + pad2(m), '午前 00:' + pad2(m), '夜 00:' + pad2(m)],
        '00:' + pad2(m) + ' は真夜中を過ぎたばかりなので、12時間制では「午前 12:' + pad2(m) + '」。',
        { mode: 'mc', svg: H.SVG3.clockDigital('00:' + pad2(m)), trap: '00:XX を12時間制に直すと午前 12:XX' });
    },
    function () { // T16 [陷阱] 橫跨中午的 12 小時制經過時間（先轉 24 小時制最不易錯！）
      var h1 = H.ri(9, 11), h2 = H.ri(2, 4);
      var diffH = (h2 + 12) - h1;
      return H.mkQ(2, '展覧会は「午前 ' + h1 + ':30」から「午後 ' + h2 + ':30」まで開いています。全部で何時間開いていますか？',
        diffH + ' 時間', [Math.abs(h1 - h2) + ' 時間', (diffH - 1) + ' 時間', (diffH + 1) + ' 時間'],
        '先に24時間制に直します：午前 ' + h1 + ':30 ＝ ' + pad2(h1) + ':30、午後 ' + h2 + ':30 ＝ ' + (h2 + 12) + ':30。引き算すると ' + diffH + ' 時間になります（決して ' + h1 + ' － ' + h2 + '！）。',
        { mode: 'fill', trap: '正午をまたぐ経過時間で24時間制への変換忘れ' });
    },
    function () { // T17 [陷阱] 減法退位（1 小時 ＝ 60 分鐘，不是 100 分鐘！）
      var h1 = 14, m1 = 45, h2 = 16, m2 = 20; // 16:20 - 14:45 = 1 小時 35 分鐘
      return H.mkQ(2, '算数大会は 14:45 に始まり、16:20 に終わりました。大会は全部で何時間何分間行われましたか？（1時間 ＝ 60分に気をつけましょう！）',
        '1時間35分', ['2時間25分', '1時間75分', '1時間25分'],
        '20分から45分は引けないので、時間から1時間（60分）をくり下げます：15:80 － 14:45 ＝ 1時間35分（100でくり下げてはいけません！）。',
        { mode: 'mc', trap: '時間のくり下げを100進法とまちがえる' });
    },
    function () { // T18 [陷阱] 賽跑時間越短越快（秒與分秒比較）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, '400メートル走で、' + p[0] + 'は 1分15秒かかり、' + p[1] + 'は 80秒かかりました。どちらが速く走りましたか？何秒速いですか？',
        p[0] + 'のほうが速く、5秒速い', [p[1] + 'のほうが速く、5秒速い', p[0] + 'のほうが速く、35秒速い', '2人とも同じ速さ'],
        '1分15秒 ＝ 60 ＋ 15 ＝ 75秒 ＜ 80秒。かかった時間が短いほど速いので、 ' + p[0] + ' のほうが 80 － 75 ＝ 5秒速いです！',
        { mode: 'mc', trap: '分・秒から秒への変換とかかった時間が短いほど速いこと' });
    },
    function () { // T19 [高階] 已知結束時間和時長，倒推開始時間（跨整點退位，列式應用題）
      return H.mkQ(3, '（文章題）劇の公演は 1時間45分で、20:15 に終わりました。劇は何時何分に始まりましたか？（24時間制で答えましょう）',
        '18:30', ['19:30', '18:70', '22:00'],
        '20:15 から1時間くり下げると 19:75 になります。1時間45分を引くと ＝ 18:30 に始まりました。',
        { mode: 'word', trap: '開始時刻の逆算と60進法のくり下げ' });
    },
    function () { // T20 [高階] 跨午夜經過時間計算（22:30 至翌日 06:15）
      return H.mkQ(3, '（文章題）はるとさんは夜 22:30 に寝て、翌日の午前 06:15 に起きました。全部で何時間何分間寝ましたか？',
        '7時間45分', ['8時間15分', '16時間15分', '8時間45分'],
        '分けて計算します：22:30 から 24:00（真夜中）＝ 1時間30分、さらに 00:00 から 06:15 ＝ 6時間15分、合わせて 7時間45分です！',
        { mode: 'word', trap: '真夜中をまたぐ時間の区間分け計算' });
    }
  ];

  // =========================================================================
  // 10. MATH-P3-10-CAPACITY：升（L）與毫升（mL）與量杯讀數（20 種題型，附量杯 SVG！）
  // =========================================================================
  B.P3['MATH-P3-10-CAPACITY'] = [
    function () { // T01 讀量杯液面刻度（1 L 量杯，每格 100 mL，附 SVG）
      var val = H.pick([300, 400, 600, 700, 800, 900]);
      return H.mkQ(1, '図の計量カップを見て、中には何ミリリットル（mL）の水が入っていますか？',
        val + ' mL', [(val + 100) + ' mL', (val - 100) + ' mL', (val / 10) + ' mL'],
        '水面はちょうど目盛りの ' + val + ' mL。',
        { mode: 'fill', svg: H.SVG3.beaker(1000, 200, val) });
    },
    function () { // T02 升化毫升（1 L ＝ 1000 mL）
      var L = H.ri(2, 9);
      return H.mkQ(1, L + ' リットル（L）は何ミリリットル（mL）ですか？',
        (L * 1000) + ' mL', [(L * 100) + ' mL', (L * 10) + ' mL', (L * 10000) + ' mL'],
        '1リットル ＝ 1000ミリリットル なので、 ' + L + ' リットル ＝ ' + (L * 1000) + ' mL。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X 升 Y 毫升化毫升
      var L = H.ri(2, 6), ml = H.pick([150, 250, 480, 650, 820]), tot = L * 1000 + ml;
      return H.mkQ(1, '「' + L + ' リットル ' + ml + ' ミリリットル」は何ミリリットルですか？',
        tot + ' ミリリットル', [(L * 100 + ml) + ' ミリリットル', (L + ml) + ' ミリリットル', (tot + 100) + ' ミリリットル'],
        L + ' リットル ＝ ' + (L * 1000) + ' ミリリットルで、それに ' + ml + ' ミリリットル ＝ ' + tot + ' ミリリットルです。', { mode: 'fill' });
    },
    function () { // T04 毫升化升和毫升
      var L = H.ri(2, 7), ml = H.pick([350, 420, 680, 750]), tot = L * 1000 + ml;
      return H.mkQ(1, tot + ' mL は何リットル何ミリリットルですか？',
        L + ' リットル ' + ml + ' ミリリットル', [(L * 10) + ' リットル ' + ml + ' ミリリットル', L + ' リットル ' + (ml / 10) + ' ミリリットル', (L + 1) + ' リットル ' + ml + ' ミリリットル'],
        tot + ' mL ＝ ' + (L * 1000) + ' mL ＋ ' + ml + ' mL ＝ ' + L + ' リットル ' + ml + ' ミリリットルです。', { mode: 'mc' });
    },
    function () { // T05 選擇合適容量單位（L 或 mL）
      var pack = H.pick([
        ['紙パックのレモンティー1本（250 単位）', 'ミリリットル（mL）', 'リットル（L）', 'グラム（g）', 'ミリメートル（mm）'],
        ['水槽の水の量（40 単位）', 'リットル（L）', 'ミリリットル（mL）', 'キログラム（kg）', 'メートル（m）'],
        ['目薬1本（15 単位）', 'ミリリットル（mL）', 'リットル（L）', 'センチメートル（cm）', 'キログラム（kg）'],
        ['お風呂の浴槽の容積（180 単位）', 'リットル（L）', 'ミリリットル（mL）', 'キロメートル（km）', 'ミリメートル（mm）']
      ]);
      return H.mkQ(1, '「' + pack[0] + '」のかっこに入る最も適切な容積（かさ）の単位はどれですか？',
        pack[1], [pack[2], pack[3], pack[4]],
        '小さなパック飲料や目薬にはミリリットル（mL）、水槽やバケツ、浴槽にはリットル（L）を使います。', { mode: 'mc' });
    },
    function () { // T06 500 mL 量杯讀數（每格 100 mL，附 SVG）
      var val = H.pick([200, 300, 400]);
      return H.mkQ(1, '図の 500 mL 計量カップを見て、中には何ミリリットルの液体が入っていますか？',
        val + ' mL', [(val + 50) + ' mL', (val - 50) + ' mL', (val * 2) + ' mL'],
        '液面はちょうど ' + val + ' mL の目盛りを指しています。',
        { mode: 'fill', svg: H.SVG3.beaker(500, 100, val) });
    },
    function () { // T07 1 升可倒滿幾杯 250 mL（或 200 mL）
      var cup = H.pick([200, 250, 500]), cnt = 1000 / cup;
      return H.mkQ(1, '1リットルの牛乳は、容積が ' + cup + ' ミリリットルのコップ何ばい分をちょうどいっぱいにできますか？',
        cnt + ' 一つ', [(cnt * 2) + ' 一つ', (cnt + 1) + ' 一つ', '10'],
        '1リットル ＝ 1000ミリリットル、1000 ÷ ' + cup + ' ＝ ' + cnt + ' 一つ。', { mode: 'fill' });
    },
    function () { // T08 毫升直接加法（多瓶合共）
      var each = H.pick([250, 330, 350, 375]), n = H.ri(3, 5), tot = each * n;
      return H.mkQ(1, 'サイダー1かんに ' + each + ' mL 入っています。 ' + n + ' かん買うと、サイダーは全部で何 mL になりますか？',
        tot + ' mL', [(tot + each) + ' mL', (each + n) + ' mL', (tot - each) + ' mL'],
        each + ' × ' + n + ' ＝ ' + tot + ' mL。', { mode: 'fill' });
    },
    function () { // T09 兩杯水相加湊滿 1 升
      var a = H.pick([350, 420, 640, 730]), need = 1000 - a;
      return H.mkQ(1, '計量カップにもともと ' + a + ' ミリリットルの水が入っています。ちょうど1リットルにするには、あと何ミリリットルの水を入れる必要がありますか？',
        need + ' ミリリットル', [(100 - a > 0 ? 100 - a : need + 100) + ' ミリリットル', (need - 100) + ' ミリリットル', (1000 + a) + ' ミリリットル'],
        '1リットル ＝ 1000ミリリットル、1000 － ' + a + ' ＝ ' + need + ' ミリリットルです。', { mode: 'fill' });
    },
    function () { // T10 容量比較（L 與 mL 互比）
      var a = 2500, b = 3; // 2500 mL vs 3 L
      return H.mkQ(1, 'Aの水筒の容積は 2500ミリリットル、Bの水筒の容積は 3リットルです。どちらの水筒のほうが大きいですか？何ミリリットル大きいですか？',
        'Bの水筒のほうが大きく、500ミリリットル大きい', ['Aの水筒のほうが大きく、500ミリリットル大きい', 'どちらも同じ容積', 'Bの水筒のほうが大きく、1500ミリリットル大きい'],
        '3リットル ＝ 3000ミリリットル ＞ 2500ミリリットル なので、3000 － 2500 ＝ 500ミリリットル大きいです。', { mode: 'mc' });
    },
    function () { // T11 半升等於多少毫升
      return H.mkQ(1, '「半リットル」のジュースは何ミリリットルですか？',
        '500ミリリットル', ['50ミリリットル', '5ミリリットル', '250ミリリットル'],
        '1リットル ＝ 1000ミリリットル、半リットル ＝ 1000 ÷ 2 ＝ 500ミリリットルです。', { mode: 'fill' });
    },
    function () { // T12 容量概念（容器本身能盛載的最大水量）
      return H.mkQ(1, '500 mL の水を空の水筒にすべて入れると、水筒はちょうどいっぱいになりました。この水筒の水をすべて大きなおけに入れると、おけの半分までしか入りませんでした。この大きなおけの【容積】はいくらですか？',
        '1リットル（1000 mL）', ['500 mL', '250 mL', '2リットル'],
        '500 mL は大きなおけの半分なので、いっぱいに入れると 500 × 2 ＝ 1000 mL ＝ 1リットルになります！', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 量杯刻度在兩線正中間（半格讀數！附 SVG）
      var val = H.pick([300, 500, 700, 900]); // max 1000, step 200 -> 300/500/700/900 正好在兩刻度中線！
      return H.mkQ(2, '図の計量カップ（大きい1目盛りは 200 mL）を見て、水面がちょうど2本の目盛り線の真ん中にあります。カップの中に何 mL の水がありますか？',
        val + ' mL', [(val - 50) + ' mL', (val + 50) + ' mL', (val - 90) + ' mL'],
        '大きい1目盛りは 200 mL、半目盛りは 100 mL を表すので、水面は ' + val + ' mL！',
        { mode: 'fill', svg: H.SVG3.beaker(1000, 200, val), trap: '計量カップの半目盛りの読み取り（1目盛り200の半分は100）' });
    },
    function () { // T14 [陷阱] 複合單位中間補零（2 L 50 mL ＝ 2050 mL，不是 250 mL！）
      var L = H.ri(2, 7), ml = H.pick([25, 40, 60, 80]), tot = L * 1000 + ml;
      return H.mkQ(2, '「' + L + ' リットル ' + ml + ' ミリリットル」は何ミリリットルですか？（百の位の 0 の補いに気をつけましょう！）',
        tot + ' mL', [(L * 100 + ml) + ' mL', (L * 1000 + ml * 10) + ' mL', (L + ml) + ' mL'],
        L + ' リットル ＝ ' + (L * 1000) + ' mL、それに ' + ml + ' mL ＝ ' + tot + ' mL です（× ' + (L * 100 + ml) + ' mL！）。',
        { mode: 'fill', trap: 'リットルからミリリットルへの変換で百の位の0の抜け' });
    },
    function () { // T15 [陷阱] 升減毫升跨位退位（3 L － 650 mL）
      var L = H.ri(2, 5), drink = H.pick([450, 650, 750, 820]), rem = L * 1000 - drink;
      return H.mkQ(2, 'ミネラルウォーターのタンクにもともと ' + L + ' リットル入っていて、 ' + drink + ' ミリリットル注ぎ出したあと、タンクには何ミリリットル残っていますか？',
        rem + ' mL', [(rem + 1000) + ' mL', (L * 100 - drink > 0 ? L * 100 - drink : rem - 100) + ' mL', (drink - L) + ' mL'],
        L + ' リットル ＝ ' + (L * 1000) + ' ミリリットル、' + (L * 1000) + ' － ' + drink + ' ＝ ' + rem + ' mL。',
        { mode: 'fill', trap: 'リットルからミリリットルを引くときの変換と千の位のくり下げ' });
    },
    function () { // T16 [陷阱] 問「還差多少毫升才倒滿」（量杯倒滿問題，附 SVG）
      var val = H.pick([250, 350, 450]);
      var need = 500 - val;
      return H.mkQ(2, '図の 500 mL 計量カップ（大きい1目盛り 100 mL）を見て、カップの中に今 ' + val + ' mL の水が入っています。ちょうど 500 mL までいっぱいにするには、【あと何 mL 入れる】必要がありますか？',
        need + ' mL', [val + ' mL', (1000 - val) + ' mL', (need + 100) + ' mL'],
        '500 － ' + val + ' ＝ ' + need + ' mL です（計量カップの最大目盛りは 1 L ではなく 500 mL であることに注意！）。',
        { mode: 'fill', svg: H.SVG3.beaker(500, 100, val), trap: '500 mL の計量カップを 1 L とまちがえて計算する' });
    },
    function () { // T17 [陷阱] 倒進幾個容器需要多少次（餘數進一法！）
      var cup = 300, tot = 1000; // 1000 ÷ 300 = 3 ... 100 -> 最少要 4 個杯！
      return H.mkQ(2, 'お母さんが 1リットルのスープをすべて容積 300ミリリットルのおわんに入れます。スープをすべて入れるには、おわんは少なくとも何個必要ですか？',
        '4', ['3回', '5', '10'],
        '1000 ÷ 300 ＝ 3（個）あまり 100（mL）。残りの 100 mL にもう1個のおわんが必要（切り上げ）なので、全部で 4個必要です！',
        { mode: 'fill', trap: '容積のわり算とあまりの切り上げ' });
    },
    function () { // T18 [陷阱] 排序：混合 L 與 mL 由大至小（全對才給分）
      return H.mkQ(2, '「1リットル80ミリリットル、1800ミリリットル、2リットル、950ミリリットル」を【大きい順】に並べましょう（完答のみ得点）：',
        '2リットル ＞ 1800ミリリットル ＞ 1リットル80ミリリットル ＞ 950ミリリットル',
        ['2リットル ＞ 1リットル80ミリリットル ＞ 1800ミリリットル ＞ 950ミリリットル', '1800ミリリットル ＞ 950ミリリットル ＞ 2リットル ＞ 1リットル80ミリリットル', '950ミリリットル ＞ 1リットル80ミリリットル ＞ 1800ミリリットル ＞ 2リットル'],
        'すべてミリリットルに直すと：2000 mL ＞ 1800 mL ＞ 1080 mL ＞ 950 mL です。',
        { mode: 'mc', trap: '1リットル80ミリリットル（1080 mL）は 1800 mL より小さい' });
    },
    function () { // T19 [高階] 混合果汁調配（升與毫升並用，列式應用題）
      var orange = 1, apple = 650, cup = 250, n = 4; // 1000 + 650 - 4*250 = 650 mL
      var tot = orange * 1000 + apple, rem = tot - cup * n;
      return H.mkQ(3, '（式を立てる文章題）お母さんが 1リットルのオレンジジュースと ' + apple + ' ミリリットルのりんごジュースを混ぜてフルーツポンチを作り、 ' + n + ' 人の子どもに分けました。1人あたり ' + cup + ' ミリリットルずつ飲んだとき、フルーツポンチは何ミリリットル残っていますか？',
        rem + ' ミリリットル', [(cup * n) + ' ミリリットル', tot + ' ミリリットル', (rem + 250) + ' ミリリットル'],
        '全体の量 ＝ 1000 ＋ ' + apple + ' ＝ ' + tot + ' mL、飲んだ量 ＝ ' + cup + ' × ' + n + ' ＝ ' + (cup * n) + ' mL、残り ＝ ' + tot + ' － ' + (cup * n) + ' ＝ ' + rem + ' ミリリットルです。',
        { mode: 'word', trap: 'リットルをミリリットルに直してから足し算・かけ算・引き算' });
    },
    function () { // T20 [高階] 兩桶水互相傾倒（經典倒水差額題）
      var a = 2400, b = 1200, move = 600;
      return H.mkQ(3, '（思考問題）Aのバケツに水が 2リットル400ミリリットル、Bのバケツに水が 1リットル200ミリリットル入っています。AのバケツからBのバケツへ水を何ミリリットル移すと、両方のバケツの水が同じ量になりますか？',
        move + ' ミリリットル', ['1200ミリリットル', '1800ミリリットル', '400ミリリットル'],
        'AはBより 2400 － 1200 ＝ 1200 mL 多いです。多い分の半分をBに移すと等しくなるので、1200 ÷ 2 ＝ 600ミリリットルです（1200 mL 移してはいけません！）。',
        { mode: 'word', trap: '多い方から少ない方へ移すときは差の半分だけを移す' });
    }
  ];

  // =========================================================================
  // 11. MATH-P3-11-WEIGHT2：公斤（kg）與克（g）複合換算（20 種題型，附磅秤 SVG！）
  // =========================================================================
  B.P3['MATH-P3-11-WEIGHT2'] = [
    function () { // T01 讀磅秤指針（2 kg 磅，每小格 100 g，附 SVG）
      var g = H.pick([600, 800, 1200, 1400, 1700]);
      return H.mkQ(1, '図のはかり（大きい1目盛りは 1 kg、小さい1目盛りは 100 g）を見て、この物の重さは何グラム（g）ですか？',
        g + ' g', [(g + 100) + ' g', (g - 100) + ' g', (g / 10) + ' g'],
        '針は ' + Math.floor(g / 1000) + ' kg と ' + ((g % 1000) / 100) + ' 目盛りを指しているので ＝ ' + g + ' g。',
        { mode: 'fill', svg: H.SVG3.scaleDial(2, g) });
    },
    function () { // T02 公斤化克（1 kg ＝ 1000 g）
      var kg = H.ri(2, 9);
      return H.mkQ(1, kg + ' キログラム（kg）は何グラム（g）ですか？',
        (kg * 1000) + ' g', [(kg * 100) + ' g', (kg * 10) + ' g', (kg * 10000) + ' g'],
        '1キログラム ＝ 1000グラム なので、 ' + kg + ' キログラム ＝ ' + (kg * 1000) + ' g。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X 公斤 Y 克化克
      var kg = H.ri(2, 6), g = H.pick([180, 250, 420, 650, 875]), tot = kg * 1000 + g;
      return H.mkQ(1, '「' + kg + ' キログラム ' + g + ' グラム」は何グラムですか？',
        tot + ' グラム', [(kg * 100 + g) + ' グラム', (kg + g) + ' グラム', (tot + 100) + ' グラム'],
        kg + ' キログラム ＝ ' + (kg * 1000) + ' グラムで、それに ' + g + ' グラム ＝ ' + tot + ' グラムです。', { mode: 'fill' });
    },
    function () { // T04 克化公斤和克
      var kg = H.ri(2, 7), g = H.pick([240, 380, 560, 720]), tot = kg * 1000 + g;
      return H.mkQ(1, tot + ' グラムは何キログラム何グラムですか？',
        kg + ' キログラム ' + g + ' グラム', [(kg * 10) + ' キログラム ' + g + ' グラム', kg + ' キログラム ' + (g / 10) + ' グラム', (kg + 1) + ' キログラム ' + g + ' グラム'],
        tot + ' グラム ＝ ' + (kg * 1000) + ' グラム ＋ ' + g + ' グラム ＝ ' + kg + ' キログラム ' + g + ' グラムです。', { mode: 'mc' });
    },
    function () { // T05 選擇合適重量單位（kg 或 g）
      var pack = H.pick([
        ['小学3年生の体重（約 30 単位）', 'キログラム（kg）', 'グラム（g）', 'ミリメートル（mm）', 'ミリリットル（mL）'],
        ['いちご1粒の重さ（約 20 単位）', 'グラム（g）', 'キログラム（kg）', 'リットル（L）', 'メートル（m）'],
        ['家庭用のお米1袋（5 単位）', 'キログラム（kg）', 'グラム（g）', 'センチメートル（cm）', 'ミリリットル（mL）'],
        ['えんぴつ1本の重さ（約 8 単位）', 'グラム（g）', 'キログラム（kg）', 'リットル（L）', 'キロメートル（km）']
      ]);
      return H.mkQ(1, '「' + pack[0] + '」の（　）に入る最も適切な重さの単位はどれですか？',
        pack[1], [pack[2], pack[3], pack[4]],
        '軽いもの（いちご、えんぴつ、ビスケット）はグラム（g）、重いもの（体重、お米のふくろ、すいか）はキログラム（kg）を使います。', { mode: 'mc' });
    },
    function () { // T06 5 kg 磅秤讀整數／半公斤（附 SVG）
      var g = H.pick([1500, 2500, 3500, 4000]);
      var lbl = (g % 1000 === 0) ? ((g / 1000) + ' キログラム') : (Math.floor(g / 1000) + ' キログラム ' + (g % 1000) + ' グラム');
      return H.mkQ(1, '図の 5 kg のはかりを見て（1めもり 100 g）、このくだもののふくろの重さはどれくらいですか。',
        lbl, [(g / 100) + ' キログラム', (Math.floor(g / 1000) + 1) + ' キログラム', g + ' キログラム'],
        '針がさしているのは ' + lbl + '（つまり ' + g + ' g）。',
        { mode: 'mc', svg: H.SVG3.scaleDial(5, g) });
    },
    function () { // T07 1 公斤等於幾包 200 g / 250 g / 500 g
      var packG = H.pick([200, 250, 500]), cnt = 1000 / packG;
      return H.mkQ(1, '小麦粉1ふくろの重さは ' + packG + ' グラムです。この小麦粉を何ふくろ合わせると、ちょうど 1 キログラムになりますか。',
        cnt + ' ふくろ', [(cnt * 2) + ' ふくろ', (cnt + 1) + ' ふくろ', '10 ふくろ'],
        '1 キログラム ＝ 1 000 グラム；1 000 ÷ ' + packG + ' ＝ ' + cnt + ' ふくろです。', { mode: 'fill' });
    },
    function () { // T08 相同物件總重（單重 × 個數）
      var g = H.pick([180, 220, 240, 260]), n = H.ri(3, 5), tot = g * n;
      return H.mkQ(1, 'りんご1個の重さは ' + g + ' グラムで、' + n + ' 個の同じ重さのりんごを合わせると何グラムになりますか。',
        tot + ' グラム', [(tot + g) + ' グラム', (g + n) + ' グラム', (tot - g) + ' グラム'],
        g + ' × ' + n + ' ＝ ' + tot + ' グラムです。', { mode: 'fill' });
    },
    function () { // T09 兩袋貨品總重（g 加 g 進位成 kg 和 g）
      var a = H.pick([650, 750, 850]), b = H.pick([550, 650, 750]), tot = a + b;
      return H.mkQ(1, 'さとう1ふくろの重さは ' + a + ' グラム、しお1ふくろの重さは ' + b + ' グラムです。2つ合わせると何キログラム何グラムになりますか。',
        '1 キログラム ' + (tot - 1000) + ' グラム', ['1 キログラム ' + tot + ' グラム', '2 キログラム ' + (tot - 1000) + ' グラム', (tot - 1000) + ' グラム'],
        a + ' ＋ ' + b + ' ＝ ' + tot + ' グラム ＝ 1 キログラム ' + (tot - 1000) + ' グラムです。', { mode: 'mc' });
    },
    function () { // T10 1 公斤減去若干克
      var sub = H.pick([280, 360, 450, 640]), rem = 1000 - sub;
      return H.mkQ(1, '1 キログラムの小豆から ' + sub + ' グラムを使っておしるこを作ると、残りは何グラムになりますか。',
        rem + ' グラム', [(100 - sub > 0 ? 100 - sub : rem + 100) + ' グラム', (rem - 100) + ' グラム', (1000 + sub) + ' グラム'],
        '1 000 － ' + sub + ' ＝ ' + rem + ' グラムです。', { mode: 'fill' });
    },
    function () { // T11 比較重量（kg 與 g）
      return H.mkQ(1, '「1 キログラムの鉄」と「1 000 グラムのわた」をくらべると、どちらが重いですか。',
        'どちらも同じ重さ', ['1 キログラムの鉄の方が重い', '1 000 グラムのわたの方が重い', 'くらべられない'],
        '1 キログラム ＝ 1 000 グラムなので、鉄でもわたでも重さはまったく同じです！', { mode: 'mc' });
    },
    function () { // T12 半公斤等於多少克
      return H.mkQ(1, '「半キログラム」のぶた肉は何グラムですか。',
        '500 グラム', ['50 グラム', '5 グラム', '250 グラム'],
        '1 キログラム ＝ 1 000 グラム、半キログラム ＝ 500 グラムです。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 複合單位中間補零（3 kg 50 g ＝ 3050 g！）
      var kg = H.ri(2, 7), g = H.pick([20, 35, 65, 85]), tot = kg * 1000 + g;
      return H.mkQ(2, '「' + kg + ' キログラム ' + g + ' グラム」は何グラムですか。（百の位の 0 の書きわすれに注意！）',
        tot + ' グラム', [(kg * 100 + g) + ' グラム', (kg * 1000 + g * 10) + ' グラム', (kg + g) + ' グラム'],
        kg + ' キログラム ＝ ' + (kg * 1000) + ' グラム、それに ' + g + ' グラム ＝ ' + tot + ' グラムです（百の位の 0 をぬかして ' + (kg * 100 + g) + ' グラムにしないように！）。',
        { mode: 'fill', trap: 'キログラムからグラムへの換算で百の位の 0 を書きわすれ' });
    },
    function () { // T14 [陷阱] 連籃稱重求淨重（必須減去空籃重！）
      var tot = H.pick([1850, 2150, 2350]), basket = H.pick([350, 450]), net = tot - basket;
      return H.mkQ(2, 'かごに入ったオレンジは、かごも合わせて重さが ' + tot + ' グラムです。空のかごの重さが ' + basket + ' グラムのとき、オレンジだけの正味の重さは何グラムですか。',
        net + ' グラム', [(tot + basket) + ' グラム', tot + ' グラム', (net - basket) + ' グラム'],
        '正味の重さ ＝ かごごとの重さ － 空のかごの重さ ＝ ' + tot + ' － ' + basket + ' ＝ ' + net + ' グラムです。',
        { mode: 'fill', trap: '入れ物ごとの重さから正味の重さを求める' });
    },
    function () { // T15 [陷阱] 磅秤讀出兩件物件總重，反推其中一件重量（附 SVG）
      var totG = 1600, known = 950, ans = totG - known;
      return H.mkQ(2, '重さ ' + known + ' g のすいかとぶどう1ふさをいっしょに図のはかり（1めもり 100 g）にのせると、全体の重さが表示されます。ぶどう1ふさの重さは何グラムですか。',
        ans + ' g', [totG + ' g', (totG + known) + ' g', (ans + 100) + ' g'],
        'はかりのめもりから読み取った全体の重さ ＝ ' + totG + ' g；ぶどうの重さ ＝ ' + totG + ' － ' + known + ' ＝ ' + ans + ' g。',
        { mode: 'fill', svg: H.SVG3.scaleDial(2, totG), trap: 'はかりのめもりを読んでから分かっている重さを引く' });
    },
    function () { // T16 [陷阱] 重量排序（混合 kg 與 g，全對才給分）
      return H.mkQ(2, '「2 キログラム 40 グラム、2 400 グラム、3 キログラム、980 グラム」を【軽い順】にならべましょう（全部合って正解）：',
        '980 グラム ＜ 2 キログラム 40 グラム ＜ 2 400 グラム ＜ 3 キログラム',
        ['980 グラム ＜ 2 400 グラム ＜ 2 キログラム 40 グラム ＜ 3 キログラム', '3 キログラム ＜ 2 キログラム 40 グラム ＜ 980 グラム ＜ 2 400 グラム', '2 キログラム 40 グラム ＜ 980 グラム ＜ 2 400 グラム ＜ 3 キログラム'],
        'すべてグラムにそろえてくらべます：980 g ＜ 2 040 g ＜ 2 400 g ＜ 3 000 g。',
        { mode: 'mc', trap: '2 kg 40 g（2040 g）は 2400 g より軽い' });
    },
    function () { // T17 [陷阱] 電梯／橋樑限重判斷（單位換算比較）
      var limitKg = 2, boxG = 450, n = 5, totG = boxG * n; // 2250 g > 2000 g 超重！
      return H.mkQ(2, 'エコバッグ1つに入れられる重さは最大 ' + limitKg + ' キログラムまでです。 ' + n + ' 箱（1箱 ' + boxG + ' グラム）のビスケットを入れると、重さオーバーになりますか。オーバーする重さ、またはあと何グラム入れられるかを答えましょう。',
        'オーバーします。超えた重さは ' + (totG - limitKg * 1000) + ' グラム',
        ['オーバーしません。あと 250 グラム入れられます', 'ちょうど 2 キログラムです', 'オーバーします。超えた重さは 450 グラム'],
        '5 × 450 ＝ 2 250 グラム ＞ 2 000 グラム（2 キログラム）なので、2 250 － 2 000 ＝ 250 グラムのオーバーです！',
        { mode: 'mc', trap: '重さの制限をくらべるときはグラムにそろえる' });
    },
    function () { // T18 [陷阱] 逆向比較重量（「甲比乙輕 450 g，知甲求乙」）
      var a = 1250, diff = 450, b = a + diff;
      return H.mkQ(2, '小包Aの重さは 1 キログラム 250 グラムで、小包Bより' + diff + ' グラム「軽い」です。小包Bの重さは何グラムですか。',
        b + ' グラム', [(a - diff) + ' グラム', (b + 100) + ' グラム', (a + 1000) + ' グラム'],
        'Aの方が軽いということはBの方が重いので、たし算を使います：1 250 ＋ ' + diff + ' ＝ ' + b + ' グラムです（「軽い」を見てまちがえてひき算しないように！）。',
        { mode: 'fill', trap: '逆のくらべ方：「軽い」を見てたし算にする' });
    },
    function () { // T19 [高階] 1 盒連 6 粒蘋果總重，知空盒重求每粒蘋果重（列式應用題）
      var box = 160, each = H.pick([180, 210, 220]), n = 6, tot = box + each * n;
      return H.mkQ(3, '（式を立てる文章題）ギフト箱に入った同じ大きさのりんごが全部で ' + n + ' 個あり、箱も合わせた全体の重さは ' + tot + ' グラムです。空の箱の重さが ' + box + ' グラムのとき、りんご1個あたりの重さは何グラムですか。（かならずかっこを使った式で書きましょう）',
        each + ' グラム', [Math.round(tot / n) + ' グラム', (tot - box) + ' グラム', (each + 20) + ' グラム'],
        '式：(' + tot + ' － ' + box + ') ÷ ' + n + ' ＝ ' + (tot - box) + ' ÷ ' + n + ' ＝ ' + each + ' グラムです（空の箱の重さを引きわすれてそのままわらないように！）。',
        { mode: 'word', trap: '先に空の箱の重さを引いてからわける（かっこが必須）' });
    },
    function () { // T20 [高階] 天平兩邊代換求物件重量（1 西瓜 ＝ 4 蘋果）
      var apple = H.pick([180, 220, 250]), melon = apple * 4, tot = melon + apple * 2;
      return H.mkQ(3, '（チャレンジ問題）てんびんで、すいか1個の重さは同じりんご4個分の重さとちょうどつり合います。りんご1個の重さが ' + apple + ' グラムのとき、すいか1個とりんご2個を合わせた重さは何グラムですか。',
        tot + ' グラム', [melon + ' グラム', (apple * 5) + ' グラム', (apple * 8) + ' グラム'],
        'すいか1個 ＋ りんご2個 ＝ 4 ＋ 2 ＝ りんご6個分の重さ：' + apple + ' × 6 ＝ ' + tot + ' グラム！',
        { mode: 'word', trap: '同じ重さにおきかえて全体の重さを求める' });
    }
  ];

  // =========================================================================
  // 12. MATH-P3-12-MONEY3：香港貨幣（三）：元與毫小數對齊加減（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-12-MONEY3'] = [
    function () { // T01 元和角寫成「$」標價
      var d = H.ri(6, 48), c = H.pick([1, 2, 5, 8]);
      var ans = '$' + d + '.' + c + '0';
      return H.mkQ(1, '「' + d + ' 元 ' + c + ' 角」を香港のお店でよく使われる値札の書き方（小数第2位まで）で表しましょう：',
        ans, ['$' + d + '.0' + c, '$' + d + c + '.00', '$' + c + '.' + d + '0'],
        '1 角 ＝ 10 セント ＝ $0.10 なので、 ' + d + ' 元 ' + c + ' 角は ' + ans + '。', { mode: 'mc' });
    },
    function () { // T02 標價轉讀「幾元幾角」
      var d = H.ri(12, 65), c = H.pick([2, 3, 5, 7, 8]);
      return H.mkQ(1, '文房具の値札に「$' + d + '.' + c + '0」と書いてあります。何ドル何角ですか。',
        d + ' 元 ' + c + ' 角', [d + ' 元 ' + (c * 10) + ' 角', c + ' 元 ' + d + ' 角', d + ' 元 ' + c + ' セント'],
        '小数第1位は「角」を表すので、 ' + d + ' 元 ' + c + ' 角です。', { mode: 'mc' });
    },
    function () { // T03 兩件貨品標價相加（無進位）
      var d1 = H.ri(12, 35), c1 = H.ri(1, 4), d2 = H.ri(10, 28), c2 = H.ri(1, 4);
      var tot = H.rd(d1 + d2 + (c1 + c2) / 10, 1);
      return H.mkQ(1, 'ボールペン1本の値段は ' + d1 + ' 元 ' + c1 + ' 角、ノート1冊の値段は ' + d2 + ' 元 ' + c2 + ' 角です。合わせて何ドル払いますか。',
        tot.toFixed(1) + ' ユアン', [H.rd(tot + 1, 1).toFixed(1) + ' ユアン', H.rd(tot - 1, 1).toFixed(1) + ' ユアン', H.rd(tot + 0.2, 1).toFixed(1) + ' ユアン'],
        'ドルはドルどうし、角は角どうしでたし算します：' + d1 + '.' + c1 + ' ＋ ' + d2 + '.' + c2 + ' ＝ ' + tot.toFixed(1) + ' 円です。', { mode: 'fill' });
    },
    function () { // T04 兩件貨品相加（角滿 10 進 1 元！）
      var d1 = H.ri(15, 38), c1 = H.ri(6, 9), d2 = H.ri(11, 29), c2 = H.ri(5, 8);
      var tot = H.rd(d1 + d2 + (c1 + c2) / 10, 1);
      return H.mkQ(1, '計算：$' + d1 + '.' + c1 + '0 ＋ $' + d2 + '.' + c2 + '0 ＝',
        '$' + tot.toFixed(2), ['$' + H.rd(tot - 1, 2).toFixed(2), '$' + H.rd(tot + 1, 2).toFixed(2), '$' + H.rd(tot + 0.1, 2).toFixed(2)],
        c1 + ' 角 ＋ ' + c2 + ' 角 ＝ ' + (c1 + c2) + ' 角（1 ドル繰り上がって残り ' + (c1 + c2 - 10) + ' 角）、合計 $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T05 標價減法（退 1 元變 10 角！）
      var d1 = H.ri(25, 58), c1 = H.ri(1, 4), d2 = H.ri(10, 20), c2 = H.ri(6, 9);
      var diff = H.rd((d1 + c1 / 10) - (d2 + c2 / 10), 1);
      return H.mkQ(1, '計算：$' + d1 + '.' + c1 + '0 － $' + d2 + '.' + c2 + '0 ＝',
        '$' + diff.toFixed(2), ['$' + H.rd(diff + 1, 2).toFixed(2), '$' + H.rd(diff - 0.1, 2).toFixed(2), '$' + H.rd(diff + 0.2, 2).toFixed(2)],
        c1 + ' 角から ' + c2 + ' 角はひけないので、ドルの位から 1 ドルを 10 角としてくり下げます：$' + d1 + '.' + c1 + '0 － $' + d2 + '.' + c2 + '0 ＝ $' + diff.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T06 硬幣換算（幾個 5 角／2 元湊成某元）
      var dollars = H.ri(4, 12);
      return H.mkQ(1, '「5 角（$0.50）」の硬貨を何まい集めるとちょうど ' + dollars + ' ドルになりますか。',
        (dollars * 2) + ' 一つ', [dollars + ' 一つ', (dollars * 5) + ' 一つ', (dollars * 10) + ' 一つ'],
        '5 角 2 まいで 1 ドルなので、 ' + dollars + ' ドルには ' + dollars + ' × 2 ＝ ' + (dollars * 2) + ' まいの 5 角硬貨が必要です。', { mode: 'fill' });
    },
    function () { // T07 香港紙幣找換（一張 100 元可換幾張 20 元）
      var note = H.pick([100, 500]), small = H.pick([20, 50]);
      var cnt = note / small;
      return H.mkQ(1, '1まいの ' + note + ' 香港ドル紙幣は、ちょうど何まいの ' + small + ' ドル紙幣と交換できますか？',
        cnt + ' 張', [(cnt * 2) + ' 張', (cnt + 1) + ' 張', (cnt - 1) + ' 張'],
        note + ' ÷ ' + small + ' ＝ ' + cnt + ' チャン。', { mode: 'fill' });
    },
    function () { // T08 數香港硬幣總值
      var n5 = H.ri(2, 4), n2 = H.ri(2, 4), n50c = H.pick([1, 3]);
      var tot = H.rd(n5 * 5 + n2 * 2 + n50c * 0.5, 1);
      return H.mkQ(1, 'さいふの中に ' + n5 + ' 枚の 5 元硬貨、' + n2 + ' 枚の 2 元硬貨、 ' + n50c + ' まいの 5 角硬貨があります。合わせて何ドルですか。',
        '$' + tot.toFixed(2), ['$' + H.rd(tot + 1, 2).toFixed(2), '$' + H.rd(tot - 0.5, 2).toFixed(2), '$' + H.rd(tot + 2, 2).toFixed(2)],
        (n5 * 5) + ' ＋ ' + (n2 * 2) + ' ＋ ' + (n50c * 0.5).toFixed(1) + ' ＝ $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T09 付款找回（整十元減元角）
      var paid = 50, price = H.pick([23.5, 28.4, 34.8, 37.2]);
      var change = H.rd(paid - price, 1);
      return H.mkQ(1, '値段が $' + price.toFixed(2) + 'の絵本を買い、50 ドル紙幣を1まい出しました。おつりは何ドルですか。',
        '$' + change.toFixed(2), ['$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2), '$' + price.toFixed(2)],
        '$50.00 － $' + price.toFixed(2) + ' ＝ $' + change.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T10 比較兩店價錢相差
      var p1 = H.pick([18.8, 22.5, 26.4]), p2 = H.rd(p1 - H.pick([2.9, 3.6, 4.7]), 1);
      var diff = H.rd(p1 - p2, 1);
      return H.mkQ(1, '同じ水筒が、A店では $' + p1.toFixed(2) + '、B店では $' + p2.toFixed(2) + 'で売られています。B店はA店より何ドル安いですか。',
        '$' + diff.toFixed(2), ['$' + H.rd(diff + 1, 2).toFixed(2), '$' + H.rd(p1 + p2, 2).toFixed(2), '$' + H.rd(diff - 0.2, 2).toFixed(2)],
        '$' + p1.toFixed(2) + ' － $' + p2.toFixed(2) + ' ＝ $' + diff.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T11 香港流通硬幣種類常識
      return H.mkQ(1, '現在香港で使われている硬貨の中で、【ない】のは次のうちどれですか。',
        '3 元', ['2 元', '5 角', '10 円'],
        '香港の硬貨には 1 角、2 角、5 角、1 ドル、2 ドル、5 ドル、10 ドルがあり、3 ドル硬貨はありません。', { mode: 'mc' });
    },
    function () { // T12 三件小食合計
      var a = 6.5, b = 8.8, c = 4.7, tot = H.rd(a + b + c, 1);
      return H.mkQ(1, 'さくらさんはエッグタルト $' + a.toFixed(2) + '、ジュース $' + b.toFixed(2) + ' 、パン $' + c.toFixed(2) + 'を買いました。合わせて何ドル払いますか。',
        '$' + tot.toFixed(2), ['$19.00', '$21.00', '$18.50'],
        '6.50 ＋ 8.80 ＋ 4.70 ＝ $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 整元減元角退位（$100 － $36.40 易錯算 $64.40！）
      var price = H.pick([36.4, 42.7, 58.6, 63.8]);
      var change = H.rd(100 - price, 1);
      var wrong = H.rd(100 - Math.floor(price) + (price % 1), 1);
      return H.mkQ(2, '値段が $' + price.toFixed(2) + 'のランドセルを買い、100 ドル紙幣を1まい出しました。おつりは何ドルですか。（ドルから角へのくり下げに注意！）',
        '$' + change.toFixed(2), ['$' + wrong.toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2)],
        '$100 を $100.00 と書いて、ドルの位から 1 くり下げます：$100.00 － $' + price.toFixed(2) + ' ＝ $' + change.toFixed(2) + '（まちがえて $' + wrong.toFixed(2) + '！）。',
        { mode: 'fill', trap: '整数ドルのひき算でドルの位から 1 くり下げわすれ' });
    },
    function () { // T14 [陷阱] 小數點不對齊陷阱（$12 ＋ $4.50 ≠ $16.05！）
      var a = H.ri(14, 28), b = H.pick([3.5, 4.8, 6.2, 7.5]), ans = H.rd(a + b, 1);
      return H.mkQ(2, '画集1冊の値段は ' + a + ' ドル、色えんぴつ1箱の値段は $' + b.toFixed(2) + 'です。2つ合わせると何ドルですか。',
        '$' + ans.toFixed(2), ['$' + H.rd(a / 10 + b, 2).toFixed(2), '$' + H.rd(ans + 1, 2).toFixed(2), '$' + H.rd(ans - 0.5, 2).toFixed(2)],
        a + ' ドルは $' + a + '.00 なので、小数点をそろえてたし算します：$' + a + '.00 ＋ $' + b.toFixed(2) + ' ＝ $' + ans.toFixed(2) + '。',
        { mode: 'fill', trap: '整数ドルと小数ドルの小数点をそろえていない' });
    },
    function () { // T15 [陷阱] 「差多少元才夠買」（還欠款項）
      var have = H.pick([34.5, 42.8, 56.4]), price = H.rd(have + H.pick([15.8, 17.6, 23.9]), 1);
      var shortAmt = H.rd(price - have, 1);
      return H.mkQ(2, 'おもちゃの模型1つの値段は $' + price.toFixed(2) + '，' + H.pick(H.NAMES) + '今 $' + have.toFixed(2) + 'しか持っていません。買うにはあと何ドル足りませんか。',
        '$' + shortAmt.toFixed(2), ['$' + H.rd(shortAmt + 1, 2).toFixed(2), '$' + H.rd(price + have, 2).toFixed(2), '$' + H.rd(shortAmt - 0.2, 2).toFixed(2)],
        '足りない金額 ＝ $' + price.toFixed(2) + ' － $' + have.toFixed(2) + ' ＝ $' + shortAmt.toFixed(2) + '。',
        { mode: 'fill', trap: 'ドル・角のくり下げで不足額を求める' });
    },
    function () { // T16 [陷阱] 價目表多餘資訊干擾
      var p1 = 12.8, p2 = 9.5, p3 = 25.0;
      var tot = H.rd(p1 + p2, 1);
      return H.mkQ(2, '売店のメニュー表：サンドイッチ $12.80、ホットチョコレート $9.50、サラダ $25.00。はるとさんはサンドイッチ1つとホットチョコレート1ぱいだけを買いました。合わせて何ドル払いますか。',
        '$' + tot.toFixed(2), ['$47.30', '$37.80', '$34.50'],
        'サラダの値段は使わない情報です。合計 ＝ $12.80 ＋ $9.50 ＝ $' + tot.toFixed(2) + '。',
        { mode: 'fill', trap: 'メニュー表の不要な情報によるまどわし' });
    },
    function () { // T17 [陷阱] 4 元 5 仙（$4.05）vs 4 元 5 角（$4.50）！
      var d = H.ri(3, 9), c = H.pick([2, 5, 8]);
      return H.mkQ(2, '「' + d + ' 元 ' + c + ' 角」を値札の書き方にするとき、けんたさんは「$' + d + '.0' + c + '」と書きました。この書き方は正しいですか。正しくはどう書きますか。',
        'ちがいます。正しくは $' + d + '.' + c + '0',
        ['正しいです。$' + d + '.0' + c, 'ちがいます。正しくは $' + d + '.00' + c, 'ちがいます。正しくは $0.' + d + c],
        c + ' 角 ＝ ' + (c * 10) + ' セントなので、小数第1位（10分の1の位）に書いて $' + d + '.' + c + '0（$' + d + '.0' + c + ' は ' + c + ' セント！）。',
        { mode: 'mc', trap: '10セントと1セントの位の書き間違い（$X.0Y vs $X.Y0）' });
    },
    function () { // T18 [陷阱] 付兩張紙幣（例如兩張 20 元 ＝ 40 元）求找回
      var price = H.pick([28.6, 31.4, 33.8]), paid = 40, change = H.rd(paid - price, 1);
      return H.mkQ(2, '文房具の代金は合計 $' + price.toFixed(2) + 'です。さくらさんは【20ドル札を2枚】出しました。おつりはいくらになりますか？',
        '$' + change.toFixed(2), ['$' + H.rd(Math.abs(20 - price), 2).toFixed(2), '$' + H.rd(50 - price, 2).toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2)],
        '20ドル札2枚で合計 $40.00 支払います；おつり ＝ $40.00 － $' + price.toFixed(2) + ' ＝ $' + change.toFixed(2) + '。',
        { mode: 'fill', trap: '複数のお札の合計金額の計算' });
    },
    function () { // T19 [高階] 買兩件貨品加「買滿 50 元減 5 元」優惠找回（列式應用題）
      var p1 = 28.5, p2 = 26.8, disc = 5, paid = 100;
      var net = H.rd(p1 + p2 - disc, 1), change = H.rd(paid - net, 1);
      return H.mkQ(3, '（式を立てる文章題）スーパーのセール「$50 以上のお買い上げで $5 引き」。お母さんは $28.50 のくだものと $26.80 の牛乳を買い、100ドル札で支払いました。おつりはいくらですか？（必ずかっこを使った式で答えましょう）',
        '$' + change.toFixed(2), ['$' + net.toFixed(2), '$' + H.rd(paid - p1 - p2, 2).toFixed(2), '$' + H.rd(change - 5, 2).toFixed(2)],
        '式：100 － (28.50 ＋ 26.80 － 5) ＝ 100 － 50.30 ＝ $' + change.toFixed(2) + '。',
        { mode: 'word', trap: '一定金額以上の割引と100ドル札のおつり' });
    },
    function () { // T20 [高階] 買 2 件相同貨品總價找回（小數連加＋退位）
      var p = H.pick([16.8, 18.5, 22.4]), paid = 50;
      var tot = H.rd(p * 2, 1), change = H.rd(paid - tot, 1);
      return H.mkQ(3, '（式を立てる文章題）チョコレート1箱のねだんは $' + p.toFixed(2) + 'です。お父さんは2箱買い、50ドル札を1枚出しました。おつりはいくらですか？',
        '$' + change.toFixed(2), ['$' + tot.toFixed(2), '$' + H.rd(paid - p, 2).toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2)],
        '2箱の合計は $' + p.toFixed(2) + ' ＋ $' + p.toFixed(2) + ' ＝ $' + tot.toFixed(2) + '；おつりは $50.00 － $' + tot.toFixed(2) + ' ＝ $' + change.toFixed(2) + '。',
        { mode: 'word', trap: '同じねだんの商品2つの合計とおつりの計算' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ja'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 13. MATH-P3-13-PARALLEL：平行線（20 種題型，附線段 SVG！）
  // =========================================================================
  B.P3['MATH-P3-13-PARALLEL'] = [
    function () { // T01 辨認平行線（附 SVG）
      return H.mkQ(1, '図の2本の直線 A と B を見てください。この2本の直線はどのような関係ですか？',
        '平行である（1組の平行線）', ['垂直である', '交わって鋭角をつくる', '曲がった線'],
        '直線 A と B は両端にどこまでものばしても決して交わらず、2本の間の垂直なきょりもどこでも等しいため、1組の平行線です。',
        { mode: 'mc', svg: H.SVG3.parallelLines('parallel') });
    },
    function () { // T02 辨認垂直線與平行線區別（附 SVG）
      return H.mkQ(1, '図のように、2本の直線が交わって直角（90°）になるとき、この2本の直線は何といいますか？',
        '垂線（互いに垂直）', ['平行線（平行）', '曲線', '曲線（弧）'],
        '交わって直角になる2本の直線は「垂線（垂直な直線）」といいます。どこまでものばしても交わらない直線が「平行線」です。',
        { mode: 'mc', svg: H.SVG3.parallelLines('perp') });
    },
    function () { // T03 平行線的核心定義
      return H.mkQ(1, '同じ平面上で、「1組の平行線」のきまり（定義）として最も正しいものはどれですか？',
        '2本の直線がどこまでも交わらず、間の垂直なきょりがどこでも等しい',
        ['2本の線分が今くっついていなければ平行線である', '長さがまったく同じでなければならない2本の線分', '必ず横向き（水平）に並んでいる2本の直線'],
        '平行線のポイントは「どこまでのばしても交わらない」かつ「垂直なきょりがどこでも等しい」ことです。長さや向き（水平かどうか）は関係ありません。', { mode: 'mc' });
    },
    function () { // T04 生活中的平行線實例
      var good = H.pick(['まっすぐな電車の2本のレール', 'じょうぎの上下のまっすぐなふち', '横断歩道の白い線', '長方形の黒板の上下のふち']);
      return H.mkQ(1, '次の身の回りの例のうち、「平行線」を最もよく表しているものはどれですか？',
        good, ['開いたはさみの2枚の刃', '3時ちょうどの時計の長針と短針', 'アルファベットの「V」の2本の線'],
        good + ' の間のきょりはどこでも等しく、交わることもないため、平行線の例です。', { mode: 'mc' });
    },
    function () { // T05 數長方形有多少組平行線
      return H.mkQ(1, '1つの長方形には、平行な向かい合う辺が全部で何組ありますか？',
        '2組', ['1組', '4組', '0組'],
        '長方形には「上下」の1組と「左右」の1組があり、あわせて2組の平行な向かい合う辺があります。', { mode: 'mc' });
    },
    function () { // T06 數梯形有多少組平行線（附 SVG）
      return H.mkQ(1, '図の台形を見てください。平行な辺は全部で何組あり、どの辺とどの辺ですか？',
        '1組だけ（上の辺 A と下の辺 C）', ['2組（A と C、および B と D）', '4組', '平行な辺はない'],
        '台形は1組の向かい合う辺だけが平行です（A // C）。左右の辺 B と D は上にのばすと途中で交わります。',
        { mode: 'mc', svg: H.SVG3.parallelLines('trap') });
    },
    function () { // T07 數三角形有沒有平行邊
      return H.mkQ(1, '1つの三角形には、平行な辺は多くて何組ありますか？',
        '0組（平行な辺はない）', ['1組', '2組', '3組'],
        '三角形はどの2つの辺も頂点で必ず交わるため、平行な辺はありません！', { mode: 'mc' });
    },
    function () { // T08 正六邊形有多少組平行對邊
      return H.mkQ(1, '1つの「正六角形」には、平行な向かい合う辺が全部で何組ありますか？',
        '3組', ['2組', '6組', '1組'],
        '正六角形は6本の辺が2本ずつ向かい合って平行になるため、全部で 6 ÷ 2 ＝ 3 組の平行線があります。', { mode: 'mc' });
    },
    function () { // T09 平行線間垂直距離處處相等（數值題）
      var d = H.ri(3, 9);
      return H.mkQ(1, '直線 A と直線 B は平行です。左はしで2本の直線の間の垂直なきょりをはかると ' + d + ' cm でした。右へ 20 cm 移動した場所では、2本の直線の間の垂直なきょりは何 cm ですか？',
        d + ' cm', [(d + 20) + ' cm', (d * 2) + ' cm', '20 cm'],
        '平行線の間はきょりがどこでも等しいため、右へどれだけ移動しても、垂直なきょりは変わらず ' + d + ' cm！', { mode: 'fill' });
    },
    function () { // T10 畫平行線的工具方法
      return H.mkQ(1, '決まった直線に平行な直線を正確にかくには、ふつうどの道具を組み合わせてすべらせてかきますか？',
        '1本のじょうぎと1枚の直角三角じょうぎ', ['コンパスだけ', '消しゴムだけ', '分度器だけ'],
        '三角じょうぎの直角をはさむ辺の1つをじょうぎにぴったりあててすべらせると、平行線を正確にかくことができます。', { mode: 'mc' });
    },
    function () { // T11 英文字母找平行線
      var good = H.pick(['H', 'E', 'F', 'N', 'Z']);
      return H.mkQ(1, 'ふつうの活字体のアルファベット大文字のうち、1組の「平行線」をふくむ文字はどれですか？',
        good, ['L', 'T', 'V'],
        '文字 ' + good + ' には平行な線があります。L、T には垂直な線しかなく、V は2本の線が交わっています。', { mode: 'mc' });
    },
    function () { // T12 判斷是否平行（斜放的平行線仍是平行線！）
      return H.mkQ(1, '右上に 45° かたむいた2本の直線があり、その間のきょりがどこでも等しいとき、これらは平行線ですか？',
        'はい、平行線は水平や垂直だけでなく、どんなかたむきでもよいです',
        ['いいえ、平行線は必ず水平でなければなりません', 'いいえ、ななめの線は平行線ではありません', '垂直な線だけが平行線です'],
        '同じ平面上でどこまでも交わらなければ、どの向き（横・たて・ななめ）でも平行線になります！', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 視覺看起來未相交但延長後會相交的線段！（附 SVG）
      return H.mkQ(2, '図の2本の緑色の線分を見てください。今は交わっていませんが、平行線ですか？その理由も答えましょう。',
        'いいえ、2本の間のきょりがだんだんせまくなっており、右にのばすと必ず交わるからです',
        ['はい、図の中で2本の線がくっついていないからです', 'はい、どちらも直線だからです', 'くらべられない'],
        '平行かどうかは「どこまでものばしたとき」に交わるかで判断します！図は左が広く右がせまいため、のばすと必ず交わり、平行線ではありません！',
        { mode: 'mc', svg: H.SVG3.parallelLines('converge'), trap: '今は交わっていない短い線分を平行線と思い込む' });
    },
    function () { // T14 [陷阱] 兩條長度不同的線段能否互相平行？
      return H.mkQ(2, '長さ 3 cm の線分アと長さ 10 cm の線分イが、横向きに置かれていて、間のきょりがどこでも 4 cm です。この2本は平行ですか？',
        '平行である（平行と線分の長さは関係ない）', ['平行ではない、長さが等しくないから', '平行ではない、短すぎるから', '垂直としかいえない'],
        '平行かどうかは向きが同じでのばしても交わらないかを見るだけで、線分そのものの長さとはまったく関係ありません！',
        { mode: 'mc', trap: '平行な線分は同じ長さでなければならないと思い込む' });
    },
    function () { // T15 [陷阱] 同垂直於第三條直線的兩條直線互相平行！
      return H.mkQ(2, '同じ平面上で、直線 A は直線 C に垂直で、直線 B も直線 C に垂直です（A と B は別の直線です）。直線 A と直線 B はどのような関係ですか？',
        '互いに平行', ['垂直である', '交わって鋭角になる', '何の関係もない'],
        '同じ平面上で、1つの同じ直線に垂直な2本の直線は必ず「平行」になります（たとえば、はしごの2本のたての柱は、どちらも横のさんに対して垂直です）。',
        { mode: 'mc', trap: '同じ直線に垂直な2本の直線は必ず平行になる' });
    },
    function () { // T16 [陷阱] 平行線間的「垂線段最短」（斜線比垂直距離長！）
      var d = H.ri(4, 8);
      return H.mkQ(2, '2本の平行線の間の垂直なきょりは ' + d + ' cm です。この2本の平行線の間に、2本をつなぐ「ななめの線分」を1本かくと、このななめの線分の長さは必ずどうなりますか？',
        '次の長さより長い： ' + d + ' cm', ['次の長さと等しい： ' + d + ' cm', '次の長さより短い： ' + d + ' cm', '必ず次の長さ： ' + (d * 2) + ' cm'],
        '2本の平行線の間は「垂直な線分が最も短い」ため、ななめにつないだどの線分も、垂直なきょり ' + d + ' cm より必ず長くなります！',
        { mode: 'mc', trap: '平行線の間では垂直な線分が最短' });
    },
    function () { // T17 [陷阱] 字母「E」有幾組平行線？（3 條橫線兩兩平行 ＝ 3 對！）
      return H.mkQ(2, 'アルファベット大文字の「E」では、上・中・下の3本の横の線分がたがいに平行です。これらで平行線のペアは全部で何組できますか？',
        '3組（上と中、中と下、上と下）', ['1組', '2組', '6組'],
        '平行な3本の直線を2本ずつ組み合わせると、1本目と2本目、2本目と3本目、1本目と3本目で、全部で3組になります！',
        { mode: 'mc', trap: '3本の平行線の組み合わせは2組ではなく3組' });
    },
    function () { // T18 [陷阱] 同一組平行線之間畫出所有垂直線段，它們的關係是？
      return H.mkQ(2, '横向きに並んだ2本の平行線の間に、上下の線をつなぐ垂直な線分を3本かきました。この3本の線分の長さと位置の関係はどうなっていますか？',
        '長さはすべて等しく、たがいに平行である',
        ['長さはそれぞれちがうが、たがいに平行である', '長さは等しいが、たがいに交わる', '真ん中の1本だけが一番長い'],
        '平行線の間はきょりがどこでも等しく、同じ底の直線に垂直な線分どうしは平行になるため、3本の垂直な線分は同じ長さで、しかも平行です！',
        { mode: 'mc', trap: '平行線の間の垂直な線分はすべて同じ長さで平行' });
    },
    function () { // T19 [高階] 兩組平行線相交圍成甚麼圖形？
      return H.mkQ(3, '（考えよう）「向きのちがう2組の平行線」を同じ平面上で交わるように重ねたとき、真ん中に囲まれてできる四角形は「必ず」どんな図形になりますか？',
        '平行四辺形', ['台形', '正方形', '三角形'],
        '囲まれてできる四角形にはちょうど「2組の向かい合う辺が平行」というきまりがあるため、必ず平行四辺形になります（2組の線が垂直に交わる場合は長方形や正方形になりますが、それらも平行四辺形の仲間です）！',
        { mode: 'mc', trap: '2組の平行線が交わって囲まれると必ず平行四辺形になる' });
    },
    function () { // T20 [高階] 數方格／漢字「田」或「井」的平行線對數
      return H.mkQ(3, '（考えよう）1つの正五角形には、平行な辺が全部で何組ありますか？（辺の数が奇数の正多角形に注意！）',
        '0組（平行な辺はない）', ['1組', '2組', '5組'],
        '平行な向かい合う辺があるのは、辺の数が「偶数」の正多角形（正方形、正六角形、正八角形など）だけです。正五角形には平行な辺は1組もありません！',
        { mode: 'mc', trap: '辺の数が奇数の正多角形には平行な辺がない' });
    }
  ];

  // =========================================================================
  // 14. MATH-P3-14-QUADS2：平行四邊形與梯形的特性（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-14-QUADS2'] = [
    function () { // T01 平行四邊形定義
      return H.mkQ(1, '「平行四辺形」について、必ずあてはまる性質はどれですか？',
        '2組の向かい合う辺がそれぞれ平行で、向かい合う辺の長さが等しい',
        ['1組の向かい合う辺だけが平行である', '4つの辺の長さが必ずすべて等しい', '4つの角が必ずすべて直角である'],
        '平行四辺形は2組の向かい合う辺がそれぞれ平行で長さも等しく、向かい合う角の大きさも等しいです。ただし、角が直角だったり4つの辺がすべて同じ長さだったりするとはかぎりません。', { mode: 'mc' });
    },
    function () { // T02 梯形定義（香港標準：只有一組對邊平行！）
      return H.mkQ(1, '「1組の向かい合う辺だけが平行」な四角形は、何という図形ですか？',
        '台形', ['平行四辺形', '長方形', '正方形'],
        '1組の向かい合う辺だけが平行な四角形は「台形」です。', { mode: 'mc', svg: H.SVG3.parallelLines('trap') });
    },
    function () { // T03 平行四邊形對邊相等求未知邊長
      var a = H.ri(7, 15), b = H.ri(4, 6);
      return H.mkQ(1, 'ある平行四辺形のとなり合う2つの辺の長さがそれぞれ ' + a + ' cm と ' + b + ' cm のとき、残りの2つの辺の長さはそれぞれ何 cm ですか？',
        a + ' cm と ' + b + ' cm', [a + ' cm と ' + a + ' cm', b + ' cm と ' + b + ' cm', (a + b) + ' cm と ' + b + ' cm'],
        '平行四辺形は向かい合う辺の長さが等しいため、反対側の2つの辺もそれぞれ ' + a + ' cm と ' + b + ' cm。', { mode: 'mc' });
    },
    function () { // T04 平行四邊形周界（四邊相加）
      var a = H.ri(8, 15), b = H.ri(4, 7), p = 2 * (a + b);
      return H.mkQ(1, 'ある平行四辺形のとなり合う2つの辺の長さがそれぞれ ' + a + ' cm と ' + b + ' cm のとき、4つの辺の合計の長さ（周の長さ）は何 cm ですか？',
        p + ' センチメートル', [(a + b) + ' センチメートル', (a * b) + ' センチメートル', (2 * a + b) + ' センチメートル'],
        '向かい合う辺の長さが等しいので、周の長さ ＝ (' + a + ' ＋ ' + b + ') × 2 ＝ ' + p + ' センチメートルです。', { mode: 'fill' });
    },
    function () { // T05 直角梯形的直角數量
      return H.mkQ(1, '1つの「直角台形」の中には、直角が全部でいくつありますか？',
        '2 枚', ['1 枚', '3回', '4'],
        '台形は上底と下底が平行なので、横の辺の1つが底に垂直であれば、上底と下底の両方とそれぞれ直角になり、全部で2個の直角ができます！', { mode: 'mc' });
    },
    function () { // T06 等腰梯形的特性
      return H.mkQ(1, '「等脚台形」には、1組の向かい合う辺が平行であることのほかに、どのような特別な性質がありますか。',
        '平行でない2つの辺（脚）の長さが等しい', ['上底と下底の長さが等しい', '4つの辺がすべて等しい', '4つの角がすべて直角である'],
        '等脚台形は平行でない2つの辺（脚）の長さが等しくなります（ただし、上底と下底は同じ長さにはなりません。同じになると平行四辺形になってしまいます！）。', { mode: 'mc' });
    },
    function () { // T07 香港集合包容定義：正方形與長方形均屬平行四邊形！
      return H.mkQ(1, '香港の小学校の算数の分類によると、次のうち平行四辺形に【含まれる】四角形はどれですか。',
        '長方形も正方形も平行四辺形に含まれる',
        ['ななめに傾いた形だけが平行四辺形で、長方形は含まれない', '台形は平行四辺形に含まれる', '正方形だけが含まれ、長方形は含まれない'],
        '長方形も正方形も2組の向かい合う辺がそれぞれ平行なので、平行四辺形の決まりにぴったり当てはまります！', { mode: 'mc' });
    },
    function () { // T08 飲管選材砌平行四邊形
      return H.mkQ(1, 'けんたくんは4本のストローを使って平行四辺形を作ろうとしています。次のうち、平行四辺形を作ることが【できる】ストローの長さの組はどれですか。',
        '6 cm、6 cm、9 cm、9 cm', ['5 cm、6 cm、7 cm、8 cm', '4 cm、4 cm、4 cm、8 cm', '5 cm、5 cm、6 cm、9 cm'],
        '平行四辺形は向かい合う辺の長さが等しくなければならないため、4本のストローは同じ長さの2組（6、6、9、9）である必要があります。', { mode: 'mc' });
    },
    function () { // T09 飲管選材砌梯形
      return H.mkQ(1, '「等脚台形」を作るとき、次のうち辺の長さの組として最も適切なものはどれですか。',
        '上底 5 cm、下底 9 cm、2つの脚がそれぞれ 6 cm',
        ['上底 7 cm、下底 7 cm、2つの脚がそれぞれ 6 cm', '4つの辺がすべて 6 cm', '上底 5 cm、下底 9 cm、2つの脚が 4 cm と 7 cm'],
        '等脚台形は「2つの脚の長さが等しく」、かつ「上底と下底の長さが異なる」必要があります（上底と下底がどちらも 7 cm だと平行四辺形になってしまいます！）。', { mode: 'mc' });
    },
    function () { // T10 梯形的上底、下底與腰
      return H.mkQ(1, '台形で、互いに平行な1組の向かい合う辺を何といいますか。',
        '上底と下底', ['2つの脚', '対角線', '高さと斜辺'],
        '台形で互いに平行な1組の辺は「上底」と「下底」です（台形を横向きに置いても、平行な向かい合う辺が上底と下底になります！）。', { mode: 'mc' });
    },
    function () { // T11 平行四邊形活動易變形特性（生活應用）
      return H.mkQ(1, '伸縮門やハンガーラックなどが「平行四辺形」の格子状に作られているのは、平行四辺形のどのような性質を利用していますか。',
        '引っぱると形が変わりやすい（安定性がない）', ['絶対に形が変わらない（安定性がある）', '平行な辺が1組しかない', '4つの角がいつも直角である'],
        '三角形は安定性があって形が変わりにくい一方、平行四辺形は動かして伸び縮みや変形がしやすいため、伸縮門に向いています。', { mode: 'mc' });
    },
    function () { // T12 判斷是否屬於四邊形
      return H.mkQ(1, '平行四辺形と台形には、それぞれいくつの辺と角がありますか。',
        '4本の辺、4つの角', ['3本の辺、3つの角', '4本の辺、2つの角', '5本の辺、5つの角'],
        'どちらも四角形の仲間なので、それぞれ4本の直線（辺）と4つの角があります。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 釘板上把平行四邊形其中一個頂點移動一格變梯形
      return H.mkQ(2, 'ジオボード（釘板）に輪ゴムで長方形（上の辺が5めもり、下の辺が5めもり）を作りました。右上の角の輪ゴムだけを右に2めもり引っぱって伸ばすと（上の辺が7めもり、下の辺が5めもり）、どんな四角形になりますか。',
        '直角台形', ['平行四辺形', '正方形', 'ひし形'],
        '上底と下底は平行なまま長さが等しくなくなり（7 ≠ 5）、左側に直角が2つ残るため、「直角台形」になります！',
        { mode: 'mc', trap: 'ジオボードで1つの頂点を動かして平行四辺形を台形に変える' });
    },
    function () { // T14 [陷阱] 一個梯形【最多】可以有多少個直角？（2 個，不可能是 3 個！）
      return H.mkQ(2, '1つの台形には、直角は「最大で」いくつまでありますか。',
        '2 枚', ['1 枚', '3回', '4'],
        '四角形に直角が3つあると、4つ目の角も必ず直角になって長方形になります（2組の向かい合う辺が平行になり、台形ではなくなります！）。よって、台形の直角は最大で2つまでです！',
        { mode: 'mc', trap: '台形に直角が3つや4つあることはありえない' });
    },
    function () { // T15 [陷阱] 一個梯形【最多】可以有多少條邊相等？（3 條！）
      return H.mkQ(2, '1つの台形では、「最大で」いくつの辺の長さが等しくなりますか。',
        '3本', ['2本', '4本', '0本'],
        '4つの辺がすべて等しいとひし形や正方形（2組の平行な辺があり、台形ではない）になりますが、「上底 ＝ 左の脚 ＝ 右の脚」となる等脚台形なら3つの辺が等しくなります！',
        { mode: 'mc', trap: '台形で長さが等しい辺は最大3本まで（4本だとひし形になる）' });
    },
    function () { // T16 [陷阱] 橫放的梯形辨別（平行對邊在左右！）
      return H.mkQ(2, '台形を 90° 回転させて横向きに置き、互いに平行な向かい合う辺が左側と右側になるようにしました。それでも台形といえますか。',
        'はい、図形の形は回転して向きが変わっても変わりません', ['いいえ、台形の平行な辺は必ず上下になければなりません', '平行四辺形になる', '長方形になる'],
        '「1組の向かい合う辺だけが平行」という条件が変わらないかぎり、どの向きに回転させても台形のままです！',
        { mode: 'mc', trap: '図形は回転させても形が変わらない' });
    },
    function () { // T17 [陷阱] 長方形框架拉斜成平行四邊形，邊長與角怎變？
      return H.mkQ(2, '長方形のわくを横に押して傾け、ふつうの平行四辺形にすると、4つの辺の長さと4つの角はどのように変わりますか。',
        '4つの辺の長さは変わらず、4つの直角は2つの鋭角と2つの鈍角に変わる',
        ['4つの辺が短くなり、4つの角は直角のまま', '向かい合う辺が等しくなくなり、台形になる', '4つの辺が長くなり、直角が2つできる'],
        'わくの辺の長さは変わらないので、向かい合う辺は等しく平行なままですが、4つの 90° の角は2つの鋭角と2つの鈍角に変わります。',
        { mode: 'mc', trap: 'わくを傾けると辺の長さは変わらず角だけが変わる' });
    },
    function () { // T18 [陷阱] 多項分類（全對才給分）：以下哪些有兩組平行邊？
      return H.mkQ(2, '「正方形、長方形、ふつうの平行四辺形、直角台形、等脚台形」のうち、「2組の向かい合う辺が平行」という性質をもつ図形は全部で何種類ありますか。（すべて正解で得点になります）',
        '3種類（正方形、長方形、ふつうの平行四辺形）', ['1種類（ふつうの平行四辺形のみ）', '2種類（長方形と正方形）', '5種類すべて'],
        '2種類の台形はどちらも平行な辺が1組しかありません。正方形、長方形、ふつうの平行四辺形の3種類が2組の平行な辺をもっています。',
        { mode: 'mc', trap: '四角形の分類で正方形と長方形を数え落としやすい' });
    },
    function () { // T19 [高階] 用等腰梯形與平行四邊形拼圖求周界（應用題）
      var top = 5, bot = 9, leg = 6;
      var p = top + bot + 2 * leg;
      return H.mkQ(3, '（文章題）上底の長さが ' + top + ' cm、下底の長さが ' + bot + ' cm、1つの脚の長さが ' + leg + ' cm の等脚台形があります。長さ 30 cm のリボンでこの等脚台形のまわりを1周囲むと、リボンは足りますか。また、何 cm 余るか、何 cm 足りませんか。',
        '足ります、残り ' + (30 - p) + ' cm', ['足りず、不足は ' + (30 - p) + ' cm', '足ります、残り ' + (30 - top - bot - leg) + ' cm', 'ちょうど使い切る'],
        '等脚台形の2つの脚はどちらも ' + leg + ' cm なので、周の長さ ＝ ' + top + ' ＋ ' + bot + ' ＋ ' + leg + ' ＋ ' + leg + ' ＝ ' + p + ' cm ＜ 30 cm より、余りは 30 － ' + p + ' ＝ ' + (30 - p) + ' cm。',
        { mode: 'word', trap: '等脚台形の周の長さは2つの脚をどちらも足して求める' });
    },
    function () { // T20 [高階] 從梯形剪一刀分出最大平行四邊形（邊長推理）
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), leg = H.ri(5, 9);
      return H.mkQ(3, '（考えてみよう）上底が ' + top + ' cm、下底が ' + bot + ' cm、左の脚が ' + leg + ' cm の台形を、左の脚に平行な向きにまっすぐ1回切って、平行四辺形と三角形に分けました。この三角形の底辺の長さは何 cm ですか。',
        (bot - top) + ' cm', [top + ' cm', bot + ' cm', leg + ' cm'],
        '分けられた平行四辺形の上底と下底はどちらも ' + top + ' cm なので、もとの下底の残りの部分（三角形の底辺）＝ ' + bot + ' － ' + top + ' ＝ ' + (bot - top) + ' cm！',
        { mode: 'word', trap: '台形を平行四辺形と三角形に分けたときの底辺の関係' });
    }
  ];

  // =========================================================================
  // 15. MATH-P3-15-TRIS：三角形分類與重疊身分（20 種題型，附三角形 SVG！）
  // =========================================================================
  B.P3['MATH-P3-15-TRIS'] = [
    function () { // T01 辨認等邊三角形（附 SVG）
      var s = H.ri(5, 11);
      return H.mkQ(1, '図の三角形の3つの辺の長さを見てみましょう。これはどんな三角形ですか。',
        '正三角形', ['不等辺三角形', '直角三角形', '鈍角三角形'],
        '3つの辺がすべて ' + s + ' cm（3辺がすべて等しい）なので、正三角形です。',
        { mode: 'mc', svg: H.SVG3.triFig('equi', s, s, s) });
    },
    function () { // T02 辨認等腰三角形（附 SVG）
      var leg = H.ri(7, 12), base = H.ri(4, 6);
      return H.mkQ(1, '図の三角形の辺の長さを見てみましょう。これはどんな三角形ですか。',
        '二等辺三角形', ['正三角形', '不等辺三角形', '直角三角形'],
        '2つの辺の長さが等しく（それぞれ ' + leg + ' cm）、もう1つの辺の長さが異なるので、二等辺三角形です。',
        { mode: 'mc', svg: H.SVG3.triFig('iso', leg, leg, base) });
    },
    function () { // T03 辨認直角三角形（附 SVG）
      return H.mkQ(1, '図を見てみましょう。この三角形は直角が1つあり、3つの辺の長さがすべて異なります（6 cm、8 cm、10 cm）。これは何という三角形ですか。',
        '直角三角形', ['正三角形', '二等辺三角形', '直角二等辺三角形'],
        '直角が1つあり3辺の長さがすべて異なるので、直角三角形（二等辺三角形ではない）になります。',
        { mode: 'mc', svg: H.SVG3.triFig('right', 6, 8, 10) });
    },
    function () { // T04 辨認等腰直角三角形（雙重身分！附 SVG）
      var s = H.ri(5, 10);
      return H.mkQ(1, '図を見てみましょう。この三角形は直角が1つあり、直角をはさむ2つの辺の長さがどちらも ' + s + ' cm です。この三角形は、どの2つの三角形の性質をあわせもっていますか。',
        '直角二等辺三角形（二等辺三角形でもあり、直角三角形でもある）',
        ['正直角三角形', '不等辺直角三角形', '二等辺三角形だけで、直角三角形ではない'],
        '2つの辺の長さが等しく、かつ直角が1つある三角形を「直角二等辺三角形」といいます。',
        { mode: 'mc', svg: H.SVG3.triFig('isoRight', s, s, '') });
    },
    function () { // T05 等邊三角形求周界
      var s = H.ri(6, 18), p = 3 * s;
      return H.mkQ(1, '1つの辺の長さが ' + s + ' センチメートルの正三角形があります。この三角形の周の長さは何センチメートルですか。',
        p + ' センチメートル', [(s * 4) + ' センチメートル', (s * 2) + ' センチメートル', (s + 3) + ' センチメートル'],
        '正三角形は3つの辺の長さがすべて等しいので：' + s + ' × 3 ＝ ' + p + ' センチメートルです。', { mode: 'fill' });
    },
    function () { // T06 已知等邊三角形周界反推邊長
      var s = H.ri(7, 19), p = 3 * s;
      return H.mkQ(1, '長さが ' + p + ' cm の針金をぴったり使って正三角形を1つ作りました。1つの辺の長さは何 cm ですか。',
        s + ' cm', [(p / 2) + ' cm', (p - 3) + ' cm', (s + 2) + ' cm'],
        '1つの辺の長さ ＝ ' + p + ' ÷ 3 ＝ ' + s + ' cm。', { mode: 'fill' });
    },
    function () { // T07 等腰三角形已知腰與底求周界
      var leg = H.ri(8, 14), base = H.ri(5, 9), p = 2 * leg + base;
      return H.mkQ(1, '二等辺三角形の底辺の長さは ' + base + ' cm、1つの脚の長さが ' + leg + ' cm です。周の長さは何 cm ですか。',
        p + ' cm', [(leg + base) + ' cm', (2 * base + leg) + ' cm', (3 * leg) + ' cm'],
        '2つの等しい辺はどちらも ' + leg + ' cm なので、周の長さ ＝ ' + leg + ' ＋ ' + leg + ' ＋ ' + base + ' ＝ ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T08 已知等腰三角形周界與底求腰長
      var base = H.ri(6, 12), leg = H.ri(8, 15), p = base + 2 * leg;
      return H.mkQ(1, '周の長さが ' + p + ' cm、底辺の長さが ' + base + ' cm の二等辺三角形があります。等しい2つの辺の1本あたりの長さは何 cm ですか。',
        leg + ' cm', [(p - base) + ' cm', (leg + 2) + ' cm', Math.round(p / 3) + ' cm'],
        '等しい辺の長さ ＝ (' + p + ' － ' + base + ') ÷ 2 ＝ ' + (p - base) + ' ÷ 2 ＝ ' + leg + ' cm。', { mode: 'fill' });
    },
    function () { // T09 三角形穩定性生活應用
      return H.mkQ(1, '自転車のフレームや橋の鉄骨などが「三角形」の組み合わせで作られているのは、三角形のどのような性質を利用していますか。',
        'じょうぶで形が変わりにくい（安定性がある）', ['伸び縮みしやすい', '3つの辺の長さが必ず同じになる', '必ず直角ができる'],
        '三角形は3つの辺の長さが決まると形が変わらないため、とても高い安定性をもっています。', { mode: 'mc' });
    },
    function () { // T10 數一個三角形有多少條邊和頂點
      return H.mkQ(1, '正三角形の3つの角にはどのような性質がありますか。',
        '3つの角の大きさがすべて等しい（すべて鋭角である）', ['1つの直角と2つの鋭角がある', '1つの鈍角と2つの鋭角がある', '3つの角の大きさがすべて異なる'],
        '正三角形は3つの辺の長さが等しく、3つの角の大きさもすべて等しくなります（どれも 60° の鋭角です）。', { mode: 'mc' });
    },
    function () { // T11 不等邊三角形判斷
      return H.mkQ(1, '次のうち、「不等辺三角形」になる辺の長さの組はどれですか。',
        '5 cm、7 cm、9 cm', ['6 cm、6 cm、8 cm', '7 cm、7 cm、7 cm', '5 cm、5 cm、8 cm'],
        '5、7、9 は3つの辺の長さがすべて異なるため、不等辺三角形です。', { mode: 'mc' });
    },
    function () { // T12 用飲管拼等腰三角形
      return H.mkQ(1, '机の上に 4 cm、7 cm、7 cm、10 cm の4本のストローがあります。この中から3本を選んで二等辺三角形を作るとき、どのように選べばよいですか。',
        '7 cm、7 cm、4 cm（または 7 cm、7 cm、10 cm）を選ぶ',
        ['4 cm、7 cm、10 cm を選ぶ', '4本すべてを使わなければ作れない', '二等辺三角形は作れない'],
        '等しい長さの 7 cm を2本選ぶ必要があり、底辺は 4 cm でも 10 cm でも作ることができます（7 ＋ 7 ＞ 10）。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 香港集合包含定義：等邊三角形屬於等腰三角形！（核心必考！）
      return H.mkQ(2, '香港の小学校の算数の分類定義によると、次のうち「正しい」文はどれですか？',
        'すべての正三角形は二等辺三角形にふくまれる',
        ['正三角形は二等辺三角形にふくまれない', 'すべての二等辺三角形は正三角形である', '正三角形は直角三角形になることがある'],
        '二等辺三角形は「少なくとも2つの辺の長さが等しい」と定義されています。正三角形は3つの辺がすべて等しいため、「少なくとも2つの辺が等しい」を満たし、必ず二等辺三角形にふくまれます！',
        { mode: 'mc', trap: '香港の集合包含定義：正三角形は二等辺三角形にふくまれる' });
    },
    function () { // T14 [陷阱] 一個三角形最多有多少個直角？（只能有 1 個！）
      return H.mkQ(2, '1つの三角形には、直角は「最大」いくつまでありますか？',
        '1 枚', ['2 枚', '3回', '0個'],
        'もし直角が2つあると、2つの辺が平行になって3つ目の頂点で交わることができず（さらに内角の和も 180° をこえてしまうため）、直角は最大で1つまでしか作れません！',
        { mode: 'mc', trap: '三角形の直角は最大で1つまで' });
    },
    function () { // T15 [陷阱] 等邊三角形能否同時是「直角三角形」？
      return H.mkQ(2, 'さくらさんは「【正直角三角形】をかくことができるよ。」と言っています。あなたは賛成ですか？それはなぜですか？',
        '賛成しない。正三角形は3つの角がすべて等しく（すべて鋭角）、直角になることはないから',
        ['賛成する。正三角形をまっすぐ伸ばせば直角ができるから', '賛成する。正方形を半分に切ると正直角三角形になるから', '賛成しない。正三角形には鈍角があるから'],
        '正方形を半分に切ったものは「直角二等辺三角形」（斜辺が直角をはさむ辺より長い）であり、決して正直角三角形ではありません！正三角形は必ず3つの角がすべて 60° の鋭角になります！',
        { mode: 'mc', trap: '直角二等辺三角形と正直角三角形の混同' });
    },
    function () { // T16 [陷阱] 三角形三邊不等式（兩短邊之和必須「大於」最長邊！）
      return H.mkQ(2, '次の長さのストローの組のうち、三角形を作ることが「できない」のはどれですか？（短い2本の辺の長さの和に気をつけましょう！）',
        '3 cm、4 cm、8 cm', ['4 cm、5 cm、6 cm', '5 cm、5 cm、8 cm', '6 cm、7 cm、10 cm'],
        '3 ＋ 4 ＝ 7 ＜ 8 となり、短い2つの辺を足しても一番長い辺に届かないため、閉じて三角形を作ることができません！',
        { mode: 'mc', trap: '短い2辺の和は残りの1辺より大きくなければならない' });
    },
    function () { // T17 [陷阱] 兩短邊之和「剛好等於」最長邊也不能圍成三角形！
      return H.mkQ(2, '長さが 4 cm、5 cm、9 cm の3本のストローの端どうしをつないで、三角形を作ることができますか？',
        'できない。4 ＋ 5 ＝ 9 なので、重なって1本の直線になるだけだから',
        ['できる。3つの辺の長さがすべてちがう三角形になる', 'できる。直角三角形になる', 'できる。二等辺三角形になる'],
        '短い2辺の和は残りの1辺より「真に大きい（等しくてもいけない）」必要があります（4 ＋ 5 ＝ 9 ではまっすぐ重なって1本の直線になり、三角形は作れません！）。',
        { mode: 'mc', trap: '短い2辺の和が3辺目と等しいときも三角形にはならない' });
    },
    function () { // T18 [陷阱] 已知等腰三角形兩邊長（如 3 cm 和 7 cm），求周界！（腰必是 7 cm！）
      return H.mkQ(2, '二等辺三角形の2つの辺の長さがそれぞれ 3 cm と 7 cm のとき、この二等辺三角形の周の長さは何 cm ですか？（三角形ができるかどうかも確認しましょう！）',
        '17 cm', ['13 cm', '13 cm と 17 cm のどちらでもよい', '10 cm'],
        '等しい2辺が 3 cm だとすると、3 ＋ 3 ＝ 6 ＜ 7 となり三角形が作れません！そのため等しい2辺は 7 cm でなければならず、3つの辺は 7、7、3 となり、周の長さ ＝ 7 ＋ 7 ＋ 3 ＝ 17 cm です！',
        { mode: 'fill', trap: '二等辺三角形の2辺から周の長さを求めるとき、三角形の成立条件で誤った答えを除く必要がある' });
    },
    function () { // T19 [高階] 用鐵線由正方形改圍等邊三角形（列式應用題）
      var sqS = H.pick([6, 9, 12, 15]), p = 4 * sqS, triS = p / 3;
      return H.mkQ(3, '（式を立てる文章題）1辺の長さが ' + sqS + ' cm の正方形をぴったり作っていた針金をほどいて、1つの正三角形を作り直しました。この正三角形の1辺の長さは何 cm ですか？',
        triS + ' cm', [sqS + ' cm', p + ' cm', (triS + 2) + ' cm'],
        '針金全体の長さ ＝ ' + sqS + ' × 4 ＝ ' + p + ' cm、正三角形の1辺の長さ ＝ ' + p + ' ÷ 3 ＝ ' + triS + ' cm。',
        { mode: 'word', trap: '周の長さが変わらない図形の作り変え' });
    },
    function () { // T20 [高階] 遮蓋露出一角猜三角形類型
      return H.mkQ(3, '（考えよう）ふうとうの中に三角形がかくれていて、「1つの鋭角」だけが見えています。この三角形はどれである可能性がありますか？',
        '鋭角三角形・直角三角形・鈍角三角形のどれでもあり得る',
        ['必ず鋭角三角形である', '必ず正三角形である', '決して鈍角三角形ではない'],
        'どんな三角形にも少なくとも2つの鋭角があります！そのため、見えている1つの鋭角だけでは残りの2つの角は決まらず、3種類の三角形すべてがあり得ます！',
        { mode: 'mc', trap: 'どんな三角形も少なくとも2つの鋭角を持つ' });
    }
  ];

  // =========================================================================
  // 16. MATH-P3-16-GRIDMAP：地圖與位置進階（多步方向路線追蹤，20 種題型）
  // =========================================================================
  function genMap3() {
    var ps = H.pickN(['校門', '校庭', '図書館', '音楽室', 'あずまや', '食堂', '図工室', '講堂', '花だん'], 9);
    return { items: ps, svg: H.SVG3.gridMap(ps) };
  }

  B.P3['MATH-P3-16-GRIDMAP'] = [
    function () { // T01 單步讀圖：正北／正南／正東／正西（附 SVG）
      var m = genMap3();
      var pack = H.pick([[1, '北'], [7, '南'], [5, '東部'], [3, '西']]);
      return H.mkQ(1, '下の学校の地図を見て、「' + m.items[pack[0]] + '」は「' + m.items[4] + '」のどちらの方角にありますか？',
        pack[1], ['北', '南', '東部', '西'].filter(function (x) { return x !== pack[1]; }),
        '基準となる' + m.items[4] + 'を中心に、' + m.items[pack[0]] + 'その' + pack[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 單步讀圖：由中心出發找指定方向地點（附 SVG）
      var m = genMap3();
      var pack = H.pick([[1, '北'], [7, '南'], [5, '東部'], [3, '西']]);
      var bads = [1, 7, 5, 3].filter(function (i) { return i !== pack[0]; }).map(function (i) { return m.items[i]; });
      return H.mkQ(1, '図を見て、「' + m.items[4] + 'にある」の【' + pack[1] + '】はどこですか？',
        m.items[pack[0]], bads,
        '予定は' + m.items[4] + '）から見た' + pack[1] + 'ちょうど' + m.items[pack[0]] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 四個主要方向口訣（上北、下南、左西、右東）
      return H.mkQ(1, '一般的な標準の地図で、真上が「北」のとき、真左と真右はそれぞれどの方角ですか？',
        '左が西、右が東', ['左が東、右が西', '左が南、右が北', '左が北、右が南'],
        '標準の地図の覚え方：「上は北、下は南、左は西、右は東」。', { mode: 'mc' });
    },
    function () { // T04 相反方向速答
      var pack = H.pick([['東部', '西'], ['西', '東部'], ['北', '南'], ['南', '北']]);
      return H.mkQ(1, '「' + pack[0] + '」のまったく反対の方角はどちらですか？',
        pack[1], [pack[0], pack[0] === '東部' || pack[0] === '西' ? '北' : '東部', pack[0] === '東部' || pack[0] === '西' ? '南' : '西'],
        '東の反対は西、南の反対は北なので、反対の方角は' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T05 兩步直線路線追蹤（由左上出發，附 SVG）
      var m = genMap3();
      // items[0] -> 向東 1 格 items[1] -> 向南 1 格 items[4]
      return H.mkQ(1, '図を見てください。けんたさんは「' + m.items[0] + '」から出発して、まず東へ 1 マス進み、次に南へ 1 マス進むと、どこに着きますか？',
        m.items[4], [m.items[1], m.items[3], m.items[5]],
        m.items[0] + ' →（東へ）' + m.items[1] + ' →（南へ）' + m.items[4] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T06 兩步路線追蹤（由左下出發，附 SVG）
      var m = genMap3();
      // items[6] -> 向北 2 格 items[0] -> 向東 1 格 items[1]
      return H.mkQ(1, '図を見てください。さくらさんは「' + m.items[6] + '」から出発して、まず北へ 2 マス進み、次に東へ 1 マス進むと、どこに着きますか？',
        m.items[1], [m.items[0], m.items[4], m.items[2]],
        m.items[6] + ' から北へ 2 マス進むと ' + m.items[0] + '、さらに東へ 1 マス進むと ' + m.items[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T07 選擇正確兩步路線（由左下到右上，附 SVG）
      var m = genMap3();
      return H.mkQ(1, '下の図を見て、「' + m.items[6] + '」から出発してマス目の線に沿って進み（ななめには進めません）、「' + m.items[2] + '」に着くには、次のどの道順が正しいですか？',
        '東へ 2 マス進み、次に北へ 2 マス進む',
        ['西へ 2 マス進み、次に北へ 2 マス進む', '東へ 2 マス進み、次に南へ 2 マス進む', '東へ 1 マス進み、次に北へ 2 マス進む'],
        m.items[6] + 'は左下の角にあり、' + m.items[2] + 'は右上の角にあるので、東へ 2 マス、北へ 2 マス進む必要があります。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T08 指南針紅色指針永遠指向哪一方？
      return H.mkQ(1, '屋外で方位磁針を使って方角を調べるとき、「N」と書かれた針の先はいつもどの方角を指しますか？',
        '北', ['南', '東部', '西'],
        '英語の N は North（北）、S は South（南）、E は East（東）、W は West（西）を表します。', { mode: 'mc' });
    },
    function () { // T09 格數換算實際距離（每格 50 米）
      var stepM = H.pick([50, 100]), steps = H.ri(3, 5), dist = stepM * steps;
      return H.mkQ(1, '方眼の地図上で 1 マス進むことは、実際のきょり ' + stepM + ' m を表します。ゆいさんはまず北へ 2 マス進み、次に東へ ' + (steps - 2) + ' マス進みました。ゆいさんは全部で何 m 歩きましたか？',
        dist + ' m', [(stepM * 2) + ' m', steps + ' m', (dist + stepM) + ' m'],
        '全部で ' + steps + ' マス進みました：' + stepM + ' × ' + steps + ' ＝ ' + dist + ' mです。', { mode: 'fill' });
    },
    function () { // T10 順時針四方向順序
      var pack = H.pick([['北', '東'], ['東', '南'], ['南', '西'], ['西', '北']]);
      return H.mkQ(1, 'あなたはもともと「' + pack[0] + 'の方」を向いていました。右に直角1つ分回ると、今はどの方角を向いていますか？',
        pack[1] + 'の方', [pack[0] + 'の方', pack[1] === '東' || pack[1] === '西' ? '南' : '西', pack[1] === '東' ? '西' : '東部'],
        '右に回る ＝ 時計回りに 90° 回ること（北→東→南→西→北）なので、' + pack[0] + 'の方から' + pack[1] + 'の方に向きます。', { mode: 'mc' });
    },
    function () { // T11 邊格讀圖：同豎列上下關係（附 SVG）
      var m = genMap3();
      return H.mkQ(1, '図を見て、「' + m.items[8] + '」は「' + m.items[2] + '」のどちらの方角にありますか？',
        '南', ['北', '東部', '西'],
        m.items[8] + '順番に見たとき、' + m.items[2] + 'の真下にあるので、南にあります。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T12 邊格讀圖：同橫排左右關係（附 SVG）
      var m = genMap3();
      return H.mkQ(1, '図を見て、「' + m.items[3] + '」は「' + m.items[5] + '」のどちらの方角にありますか？',
        '西', ['東部', '北', '南'],
        m.items[3] + '順番に見たとき、' + m.items[5] + 'の真左にあるので、西にあります。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 三步折返路線（先東後西抵消！附 SVG）
      var m = genMap3();
      // 從 items[0] 出發：向東 2 格(2) -> 向南 2 格(8) -> 向西 1 格(7)
      return H.mkQ(2, '下の図を見て、はるとさんは「' + m.items[0] + '」から出発して、まず東へ 2 マス進み、次に南へ 2 マス進み、最後に西へ 1 マス進みました。はるとさんはどこに止まりますか？',
        m.items[7], [m.items[8], m.items[6], m.items[4]],
        m.items[0] + ' →（東へ 2）' + m.items[2] + ' →（南へ 2）' + m.items[8] + ' →（西へ 1）' + m.items[7] + '。',
        { mode: 'mc', svg: m.svg, trap: '3回の向き変えをたどる位置の特定' });
    },
    function () { // T14 [陷阱] 倒推起點！（已知走法與終點，反推原本在哪裏！附 SVG）
      var m = genMap3();
      // 終點 items[5]，走法是「向東 1 格，再向南 1 格」-> 倒推：向北 1 格(2) -> 向西 1 格(1)！
      return H.mkQ(2, '下の図を見て、そうたさんはある場所から出発して、まず東へ 1 マス進み、次に南へ 1 マス進んで、最後に「' + m.items[5] + '」に着きました。そうたさんが【もともと】出発したのはどこですか？',
        m.items[1], [m.items[8], m.items[4], m.items[2]],
        '逆向きにたどるには、反対の向きに逆の順番で進みます：' + m.items[5] + 'から北へ 1 マス進むと' + m.items[2] + 'に着き、さらに西へ 1 マス進むと出発点にもどります' + m.items[1] + '！',
        { mode: 'mc', svg: m.svg, trap: '出発点を逆算するときは、向きも順番も逆にする' });
    },
    function () { // T15 [陷阱] 回程路線描述（方向相反＋次序倒轉！）
      return H.mkQ(2, 'けんたさんは登校するとき家を出発し、まず【北】へ 300 m 進み、次に【東】へ 200 m 進んで学校に着きました。下校するとき同じ道を通って家に帰るには、どのように進めばよいですか？',
        'まず西へ 200 m 進み、次に南へ 300 m 進む',
        ['まず南へ 300 m 進み、次に西へ 200 m 進む', 'まず東へ 200 m 進み、次に北へ 300 m 進む', 'まず西へ 300 m 進み、次に南へ 200 m 進む'],
        '来た道を折り返すときは「後の道から先に進み、前の道を後に進む」ことと「それぞれの向きを反対にすること」が必要です：まず西へ 200 m、次に南へ 300 m 進みます！',
        { mode: 'mc', trap: '帰り道で順番を逆にするのを忘れる' });
    },
    function () { // T16 [陷阱] 參考點對調：「A 在 B 的東方 → B 在 A 的西方」
      var pl = H.pickTwo(H.PLACES);
      return H.mkQ(2, pl[0] + '順番に見たとき、' + pl[1] + 'の真南 400 m のところにあります。では、' + pl[1] + '順番に見たとき、' + pl[0] + 'のどちらの方向ですか？',
        '真北', ['真南', '真東', '真西'],
        '基準を入れかえると向きが反対になります：' + pl[1] + '順番に見たとき、' + pl[0] + 'の真北にあります。',
        { mode: 'mc', trap: '基準点と対象を入れかえると方角が逆転する' });
    },
    function () { // T17 [陷阱] 面向「南方」時，左面是「東方」！（容易搞反！）
      return H.mkQ(2, '「南」を向いて立っているとき、あなたの【左側】はどの方角ですか？（「左は西、右は東」とそのまま当てはめないように注意しましょう！）',
        '東部', ['西', '北', '南'],
        '「左は西、右は東」が当てはまるのは北を向いているときだけです！南を向くと体が 180° 回るため、左側は東、右側は西になります！',
        { mode: 'mc', trap: '南を向いているのに「左は西、右は東」を誤って使う' });
    },
    function () { // T18 [陷阱] 走一圈回到起點（缺少的最後一步！）
      return H.mkQ(2, 'ロボットが出発点からスタートし、まず北へ 4 マス進み、次に東へ 3 マス進み、そのあと南へ 4 マス進みました。出発点にまっすぐもどるには、最後にどのように進めばよいですか？',
        '西へ 3 マス進む', ['東へ 3 マス進む', '南へ 4 マス進む', '北へ 4 マス進む'],
        '北へ 4 マスと南へ 4 マスが打ち消し合うため、今は出発点の真東 3 マスのところにいます。したがって、西へ 3 マス進めば出発点にもどります！',
        { mode: 'mc', trap: '南北の打ち消し合いから出発点にもどる向きと大きさを求める' });
    },
    function () { // T19 [高階] 淨位移計算（東 500 m，西 200 m，現距起點多遠及方向）
      var e = 500, w = 200, net = e - w;
      return H.mkQ(3, '（文章題）東西にまっすぐ伸びる海辺の遊歩道で、あおいさんはさんばしから出発し、まず東へジョギングで ' + e + ' m 走り、向きを変えて西へ ' + w + ' m 走りました。あおいさんは今、さんばしから何 m はなれていますか？また、さんばしのどの方角にいますか？',
        'さんばしから ' + net + ' m はなれていて、さんばしの東にいます',
        ['さんばしから ' + (e + w) + ' m はなれていて、さんばしの東にいます', 'さんばしから ' + net + ' m、さんばしの西側', 'さんばしから 200 m、さんばしの西側'],
        'まず東へ ' + e + ' m 進み、引き返して西へ ' + w + ' m 進むと、さんばしからのきょり ＝ ' + e + ' － ' + w + ' ＝ ' + net + ' m で、まださんばしの東側にいます（きかれているのは「さんばしからどれくらいはなれているか」で、走った合計の 700 m ではないことに注意しましょう！）。',
        { mode: 'mc', trap: '「出発点からのきょり」と「歩いた合計の道のり」の区別' });
    },
    function () { // T20 [高階] 四步路線找最短繞道距離（附 SVG，每格 40 m）
      var m = genMap3();
      return H.mkQ(3, '（文章題）図を見てください。となりのマスへ 1 マス進むごとに 40 m になります（ななめには進めません）。さくらさんは「' + m.items[0] + '」を通って「' + m.items[8] + '」から出発し、とちゅうで必ず「' + m.items[4] + '」を通って荷物を受け取りたいです。いちばん少なくて何マス進みますか？また、合わせて何 m ですか？',
        'いちばん少なくて 4 マス、合わせて 160 m', ['いちばん少なくて 2 マス、合わせて 80 m', 'いちばん少なくて 3 マス、合わせて 120 m', 'いちばん少なくて 5 マス、合わせて 200 m'],
        '左上から真ん中までいちばん少なくて 2 マス（東 1、南 1）、真ん中から右下までいちばん少なくて 2 マス（東 1、南 1）、合計 4 マス ＝ 4 × 40 ＝ 160 m です。',
        { mode: 'word', svg: m.svg, trap: 'マス目の最短歩数からメートルへの換算' });
    }
  ];

  // =========================================================================
  // 17. MATH-P3-17-BARCHART：棒形圖（一）：一格代表 1、2、5 及半格讀數（20 種題型）
  // =========================================================================
  function genBar3(step, halfIdx) {
    var cats = H.pickN(['アップル', 'オレンジ', 'バナナ', 'ブドウ', 'スイカ', 'マンゴー'], 4);
    var mults = H.shuffle([2, 3, 4, 5]);
    var vals = mults.map(function (m) { return m * step; });
    if (halfIdx != null && step === 2) vals[halfIdx] = vals[halfIdx] - 1; // 半格 = 1！
    var yMax = step * 6;
    return { cats: cats, vals: vals, yMax: yMax, step: step, svg: H.SVG3.barSmall(cats, vals, yMax, step, '人数', false) };
  }

  B.P3['MATH-P3-17-BARCHART'] = [
    function () { // T01 讀取一格代表 1 的棒形圖（SVG）
      var b = genBar3(1, null), idx = H.ri(0, 3);
      return H.mkQ(1, '図の棒グラフ（1 目もり 1 人）を見て、「' + b.cats[idx] + '」がいちばん好きな友だちは何人ですか？',
        b.vals[idx] + ' 人', [(b.vals[idx] + 1) + ' 人', (b.vals[idx] - 1) + ' 人', (b.vals[idx] * 2) + ' 人'],
        b.cats[idx] + 'の棒の高さが指しているのは ' + b.vals[idx] + ' 人。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T02 讀取一格代表 2 的棒形圖（SVG）
      var b = genBar3(2, null), idx = H.ri(0, 3);
      return H.mkQ(1, '図の棒グラフ（1 目もり 2 人）を見て、「' + b.cats[idx] + '」が好きな人は何人いますか？',
        b.vals[idx] + ' 人', [(b.vals[idx] / 2) + ' 人', (b.vals[idx] + 2) + ' 人', (b.vals[idx] - 2) + ' 人'],
        'たての軸は 1 目もり 2 人なので、' + b.cats[idx] + 'は ' + (b.vals[idx] / 2) + ' 目もり ＝ ' + b.vals[idx] + ' 人。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T03 讀取一格代表 5 的棒形圖（SVG）
      var b = genBar3(5, null), idx = H.ri(0, 3);
      return H.mkQ(1, '図の棒グラフ（1 目もり 5 人）を見て、「' + b.cats[idx] + '」が好きな人は何人いますか？',
        b.vals[idx] + ' 人', [(b.vals[idx] / 5) + ' 人', (b.vals[idx] + 5) + ' 人', (b.vals[idx] - 5) + ' 人'],
        '1 目もり 5 人なので、 ' + b.cats[idx] + ' は ' + b.vals[idx] + ' 人。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T04 判斷縱軸每 1 格代表幾個單位（SVG）
      var step = H.pick([1, 2, 5]), b = genBar3(step, null);
      return H.mkQ(1, '図の棒グラフを見て、たての軸の「1 目もり」は何人を表していますか？',
        step + ' 人', [step === 1 ? '2人' : '1 人', step === 5 ? '10 人' : '5人', (step * 4) + ' 人'],
        'たての軸の 0 から最初の目もり線までが ' + step + 'なので、1 目もりは ' + step + ' 人。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T05 找出最受歡迎的項目（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mx = Math.max.apply(null, b.vals), idx = b.vals.indexOf(mx);
      return H.mkQ(1, '図によると、どのくだものがいちばん人気がありますか？',
        b.cats[idx], b.cats.filter(function (_, i) { return i !== idx; }),
        b.cats[idx] + 'の棒がいちばん高く（' + mx + ' 人）、いちばん人気があります。',
        { mode: 'mc', svg: b.svg });
    },
    function () { // T06 找出最少人選擇的項目（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mn = Math.min.apply(null, b.vals), idx = b.vals.indexOf(mn);
      return H.mkQ(1, '図によると、選んだ人がいちばん少ないくだものはどれですか？',
        b.cats[idx], b.cats.filter(function (_, i) { return i !== idx; }),
        b.cats[idx] + 'の棒がいちばん低く（' + mn + ' 人）です。',
        { mode: 'mc', svg: b.svg });
    },
    function () { // T07 計算四組受訪總人數（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var tot = b.vals.reduce(function (a, c) { return a + c; }, 0);
      return H.mkQ(1, '図によると、この調査では合わせて何人の友だちにたずねましたか？',
        tot + ' 位置', [(tot - b.vals[0]) + ' 位置', (tot + step) + ' 位置', (tot / step) + ' 位置'],
        '4 つのグループの人数をたします：' + b.vals.join(' ＋ ') + ' ＝ ' + tot + ' 位置。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T08 最多與最少相差人數（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mx = Math.max.apply(null, b.vals), mn = Math.min.apply(null, b.vals);
      return H.mkQ(1, '図を見てください。いちばん人気のくだものと、いちばん少ないくだものの人数は何人ちがいますか？',
        (mx - mn) + ' 人', [(mx + mn) + ' 人', mx + ' 人', ((mx - mn) / step) + ' 人'],
        mx + ' － ' + mn + ' ＝ ' + (mx - mn) + ' 人。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T09 某數據需要畫多少格（一格代表 5）
      var grids = H.ri(3, 8), val = grids * 5;
      return H.mkQ(1, '「1 目もり 5 冊」の棒グラフで、 ' + val + ' 冊の物語の本を表すには、棒を何目もり分かけばよいですか？',
        grids + ' マス', [val + ' マス', (grids + 1) + ' マス', (grids * 2) + ' マス'],
        val + ' ÷ 5 ＝ ' + grids + ' マス分です。', { mode: 'fill' });
    },
    function () { // T10 兩指定類別合共（SVG）
      var b = genBar3(5, null), sum = b.vals[0] + b.vals[1];
      return H.mkQ(1, '図を見てください。「' + b.cats[0] + '」と「' + b.cats[1] + '」が好きな人は合わせて何人いますか？',
        sum + ' 人', [Math.abs(b.vals[0] - b.vals[1]) + ' 人', (sum + 5) + ' 人', (b.vals[2] + b.vals[3]) + ' 人'],
        b.vals[0] + ' ＋ ' + b.vals[1] + ' ＝ ' + sum + ' 人。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T11 棒形圖必備要素常識
      return H.mkQ(1, '正しい棒グラフを作るには、タイトル・項目の名前・たての軸の目もりが必要ですが、それぞれの棒の「はば」はどうするべきですか？',
        'すべての棒のはばを同じにし、棒と棒の間のすきまも同じにする',
        ['人数が多い棒ほど太くかく', '好きなように別々のはばでかいてよい', '棒グラフにはタイトルをかく必要がない'],
        '棒グラフは「長さ（高さ）」だけで数を表すため、見る人に誤解を与えないよう、すべての棒のはばとすきまをそろえなければなりません。', { mode: 'mc' });
    },
    function () { // T12 倍數比較（甲是乙的 2 倍，SVG）
      var cats = ['バスケットボール', 'フットボール', '水泳', '陸上'];
      var vals = [10, 20, 15, 25];
      return H.mkQ(1, '図を見て、「サッカー」に参加している人数は「バスケットボール」の何倍ですか？',
        '2倍', ['10 倍', '3倍', '4倍'],
        'サッカー 20 人 ÷ バスケットボール 10 人 ＝ 2 倍です。',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 30, 5, '人数', false) });
    },
    function () { // T13 [陷阱] 一格代表 2 的「半格讀數」（無柱頂數字！附 SVG）
      var cats = ['月曜日', '火曜日', '水曜日', '木曜日'];
      var vals = [4, 7, 6, 9]; // 7 和 9 是半格！
      var idx = H.pick([1, 3]);
      return H.mkQ(2, '図の棒グラフ（たての軸は 1 目もり 2 冊、棒の上に数字はなし）を見て、「' + cats[idx] + '」の棒がちょうど 2 本の線の真ん中（半目もり）で止まっています。何冊貸し出されたことになりますか？',
        vals[idx] + ' 冊', [(vals[idx] - 1) + ' 冊', (vals[idx] + 1) + ' 冊', ((vals[idx] - 1) / 2) + ' 冊'],
        '1 目もりが 2 冊なので、「半目もり」は 1 冊を表します！' + cats[idx] + '高い ' + ((vals[idx] - 1) / 2) + ' 目もり半 ＝ ' + vals[idx] + ' 冊。',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 12, 2, '冊数', true), trap: '1 目もり 2 のときの半目もりの読み取り' });
    },
    function () { // T14 [陷阱] 問「畫多少格」而非「有多少人」（反問格數！一格代表 2）
      var val = H.pick([7, 9, 11, 13]);
      var whole = Math.floor(val / 2);
      return H.mkQ(2, '「1 目もり 2 人」の棒グラフで、 ' + val + ' 人を表すには、棒を何目もりの高さにかけばよいですか？',
        whole + ' 目もり半', [val + ' マス', (whole + 1) + ' マス', whole + ' マス'],
        val + ' ÷ 2 ＝ ' + whole + ' 目もりであまり 1 人、1 人は半目もりなので、 ' + whole + ' 目もり半かきます！',
        { mode: 'mc', trap: '1 目もり 2 のとき奇数は半目もりかくこと' });
    },
    function () { // T15 [陷阱] 「某項再加 N 人就跟最多的一樣多」（SVG）
      var cats = ['お絵かき', '書道', '囲碁', '歌'];
      var vals = [10, 25, 15, 20];
      return H.mkQ(2, '図によると、「絵」のクラブはあと何人増えると、いちばん人数が多いクラブと同じになりますか？',
        '15 人', ['10 人', '25 人', '35 人'],
        'いちばん多いのは書道の 25 人で、絵は今 10 人なので、25 － 10 ＝ 15 人増やす必要があります。',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 30, 5, '人数', false), trap: '差をうめていちばん多いグループと同じにする' });
    },
    function () { // T16 [陷阱] 兩組之和與另一組比較（甲＋乙比丙多多少，SVG）
      var cats = ['赤色', '青色', '黄色', '緑色'];
      var vals = [15, 10, 20, 5];
      return H.mkQ(2, '図によると、「赤と青」が好きな人の合計は、「黄色」が好きな人より何人多いですか？',
        '5人', ['25 人', '10 人', '15 人'],
        '赤 ＋ 青 ＝ 15 ＋ 10 ＝ 25 人。黄色の 20 人より 25 － 20 ＝ 5 人多いです。',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 25, 5, '人数', false), trap: '2 段階のグラフ読み取り（たし算してからひき算）' });
    },
    function () { // T17 [陷阱] 一格代表 2 時，誤把「格數」當「人數」相加！（無柱頂數字，SVG）
      var cats = ['バス', '電車', 'ミニバス', '歩き'];
      var vals = [6, 10, 4, 8]; // 總人數 = 28（格數共 14）
      return H.mkQ(2, '図の棒グラフ（たての軸は 1 目もり 2 人）を見て、4 種類の乗り物を【合わせて】何人の児童を調べましたか？（1 目もり 2 人に気をつけましょう！）',
        '28 人', ['14 人', '24 人', '30 人'],
        'それぞれの人数は 6 ＋ 10 ＋ 4 ＋ 8 ＝ 28 人です（目もりの数だけ 3 ＋ 5 ＋ 2 ＋ 4 ＝ 14 と数えないように！）。',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 12, 2, '人数', true), trap: '1 目もり 2 人を忘れて目もりの数をそのまま数えてしまう' });
    },
    function () { // T18 [陷阱] 條件篩選（超過 12 人共有幾組？合共幾人？SVG）
      var cats = ['3A', '3B', '3C', '3D'];
      var vals = [10, 15, 20, 10];
      return H.mkQ(2, '図によると、借りた本の数が【12 冊をこえる】クラスは、合わせて何冊借りましたか？',
        '35 冊', ['55 冊', '20 冊', '25 冊'],
        '12 冊をこえるのは 3B（15）と 3C（20）で、合わせて 15 ＋ 20 ＝ 35 冊です。',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 25, 5, '冊数', false), trap: '条件に合うものを選んでから合計する' });
    },
    function () { // T19 [高階] 棒形圖結合單價計算總收入（列式應用題，SVG）
      var cats = ['エッグタルト', 'メロンパン', 'ココナッツパン', 'ソーセージパン'];
      var vals = [20, 15, 10, 15]; // 總計 60 個
      var p = H.pick([6, 8, 9]), tot = 60 * p;
      return H.mkQ(3, '（式を書く文章題）図はパン屋さんが 1 時間に売った 4 種類のパンの数です。どのパンも 1 つ ' + p + ' 円で売っています。パン屋さんのこの 1 時間の売り上げは全部で何円ですか？',
        tot + ' ユアン', [(20 * p) + ' ユアン', (60 + p) + ' ユアン', ((60 - 10) * p) + ' ユアン'],
        '合計の個数 ＝ 20 ＋ 15 ＋ 10 ＋ 15 ＝ 60 個、売り上げの合計 ＝ 60 × ' + p + ' ＝ ' + tot + ' 円です。',
        { mode: 'word', svg: H.SVG3.barSmall(cats, vals, 25, 5, '個数', false), trap: 'グラフから合計を求めて 1 個のねだんをかける' });
    },
    function () { // T20 [高階] 已知全班總人數反推漏畫一組的格數（列式應用題，SVG）
      var cats = ['春', '夏', '秋'];
      var vals = [6, 10, 8]; // 總 24，全班 32 -> 冬天 8 人（4 格）
      var totalClass = 34, winter = totalClass - 24; // 10 人 = 5 格
      return H.mkQ(3, '（式を書く文章題）3A 組には全部で ' + totalClass + ' 人の児童がいて、1 人につきいちばん好きな季節を 1 つだけ選びました。図には春・夏・秋の人数がかいてあります（1 目もり 2 人）。「冬」を選んだ人は何人ですか？また、棒グラフでは何目もりの高さにかけばよいですか？',
        winter + ' 人、 ' + (winter / 2) + ' マス',
        [winter + ' 人、 ' + winter + ' マス', '8 人、4 目もりかく', '12 人、6 目もりかく'],
        '春 ＋ 夏 ＋ 秋 ＝ 6 ＋ 10 ＋ 8 ＝ 24 人。冬 ＝ ' + totalClass + ' － 24 ＝ ' + winter + ' 人。1 目もり 2 人なので、 ' + winter + ' ÷ 2 ＝ ' + (winter / 2) + ' 目もりかきます！',
        { mode: 'word', svg: H.SVG3.barSmall(cats, vals, 12, 2, '人数', false), trap: '残りのグループの人数を逆算してから目もり数に直す' });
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
  var B = root.LM_MATH_BANKS_BY_LANG["ja"] = root.LM_MATH_BANKS_BY_LANG["ja"] || {};
  B["P3"] = B["P3"] || {};
  var ADDON = {"MATH-P3-01-NUM5D":[[1,"「60028」を漢数字で書きましょう：______","六万二十八",[],"一万の位が 6（六万）、千の位と百の位は 0 なので読まず、十の位と一の位は二十八となるため、「六万二十八」と書きます。 ｜ 採点ポイント：位を読み違えたり、不要な文字を入れたりした場合は 0 点。","fill","途中に0が続く5けたの数の読み書き",null],[1,"「九万三千四十」を数字で書きましょう：______","93040",[],"一万の位が 9、千の位が 3、百の位は 0、十の位が 4、一の位は 0 なので、93040 と書きます。 ｜ 採点ポイント：1 けたでも間違えると 0 点。","fill","途中と末尾に0がある数の表記",null],[1,"「74815」という数について：(a) 数字「4」は ______ の位にあります；(b) 数字「7」が表す数は ______ です。","(a) 千；(b) 70000",[],"右から順に、一の位、十の位、百の位、千の位、一万の位です。「4」は千の位、「7」は一万の位にあり、表す数は 70000 です。 ｜ 採点ポイント：(b) で「70000」ではなく「一万」と書いた場合は 0 点。","fill","位の名前とその数字が表す数の区別",null],[1,"次のうち、一万の位の数字が 8 で、百の位の数字が 0 である数はどれですか？","83045",["80345","38045","83405"],"83045 は一万の位が 8、百の位が 0 です。80345 は千の位が 0、38045 は一万の位が 3、83405 は十の位が 0 です。 ｜ 採点ポイント：「83045」を選べば正解。","mc","2つの位の条件を満たす数の選択",null],[1,"次の数を小さい順に並べましょう（すべて正解で得点）：76420、9986、76240、78015","9986 < 76240 < 76420 < 78015",[],"まずけた数を比べます。4 けたの 9986 が最小です。次に 3 つの 5 けたの数の千の位と百の位を比べると、76240 < 76420 < 78015 となります。 ｜ 採点ポイント：全問正解のみ得点。先頭の「9」だけを見て 9986 を最大と誤答しやすい。","fill","4けたの数が混ざった並べかえ（完答条件）",null],[1,"位取り棒を見て、表されている数を書きましょう：\n(a) 数字：______；(b) 漢数字：______。","(a) 40520；(b) 四万五百二十",[],"一万の位が 4、千の位が 0、百の位が 5、十の位が 2、一の位が 0 なので 40520、漢数字では「四万五百二十」となります。 ｜ 採点ポイント：(a)・(b) で配点は半分ずつ。","fill","5本の位取り棒の空位（0）の読み取り",{"kind":"abacus_5col","columns":["万","千","百","十","一"],"beads":[4,0,5,2,0]}],[2,"きまりを見つけて、大きい方から順に数えて空欄を埋めましょう：50002、50001、50000、______、______、______","49999、49998、49997",[],"1 ずつ減っています。50000 から 1 をひくと一万の位からくり下がって 49999 になり、続けて 49998、49997 となります。 ｜ 採点ポイント：すべて正解で得点。59999 や 4999 と書き間違えやすい。","fill","千の位・一万の位をまたぐくり下がりの逆数え",null],[2,"数字カード「0、3、5、7、8」を 1 回ずつ使って、いちばん小さい 5 けたの偶数をつくりましょう：______","30578",[],"一万の位に 0 は置けないので、0 以外で最小の 3 を選びます。偶数なので一の位は 0 か 8 です。0 を一の位に置くと 35780 になりますが、8 を一の位にして 0 を千の位に置くと 30578 となり、こちらのほうが小さくなります。 ｜ 採点ポイント：35780 や 03578 は 0 点。","fill","一万の位に0は不可・偶数の条件",null],[2,"数字カード「0、2、4、6、9」を 1 回ずつ使って、60000 より大きく 62000 より小さい 5 けたの奇数をつくりましょう：______","60249（または 60429）",[],"60000 より大きく 62000 より小さいので、一万の位は 6、千の位は 0 に決まります。奇数なので一の位は唯一の奇数である 9 です。残りの 2 と 4 を百の位と十の位に置くと、60249 または 60429 になります。 ｜ 採点ポイント：60249 と 60429 のどちらも正解。","fill","数の範囲指定と奇数の条件",null],[3,"マッチ棒で正三角形を横につなげて作ります。図 1 は 3 本、図 2 は 5 本、図 3 は 7 本、図 4 は 9 本使います。このきまりで図 8 を作るとき、マッチ棒は全部で ______ 本必要です。","17",[],"正三角形が 1 個増えるごとに、辺を 1 本共有するためマッチ棒は 2 本ずつ増えます。図 n では 2 × n + 1 本必要なので、図 8 は 2 × 8 + 1 = 17 本です。 ｜ 採点ポイント：3 × 8 = 24 本と答えた場合は 0 点。","fill","共通の辺がある図形数列のきまり",{"kind":"matchstick_triangles","figures":[1,2,3,4],"sticksPerFig":[3,5,7,9]}],[1,"あてはまる数を書きましょう：42059 = 40000 + ______ + 50 + ______","2000、9",[],"42059 は 10000 が 4 個、1000 が 2 個、10 が 5 個、1 が 9 個から成るので、空欄は 2000 と 9 です。 ｜ 採点ポイント：各空欄 1 点。","fill","5けたの数の分解（展開式）",null],[2,"数字カード「0、2、4、7、9」を 1 回ずつ使って、いちばん大きい 5 けたの奇数をつくりましょう：______","94207",[],"数を最も大きくするため一万の位に最大の 9 を置きます。奇数にするため一の位には残りの奇数 7 を置き、残った 4、2、0 を大きい順に千・百・十の位に並べると 94207 になります。 ｜ 採点ポイント：9 を一の位に置いた 74209 や、奇数条件を忘れた 97420 は 0 点。","fill","5枚のカードで最大の5けたの奇数をつくる",null]],"MATH-P3-02-EST4D":[[1,"3867 + 2594 = ?","6461",[],"一の位から順にくり上げてたします：3867 + 2594 = 6461。 ｜ 採点ポイント：答えが合っていれば正解。","fill","4けたの連続くり上がりたし算",null],[1,"5003 - 1768 = ?","3235",[],"位をまたいで連続してくり下げます：5003 - 1768 = 3235。 ｜ 採点ポイント：答えが合っていれば正解。百の位・十の位のくり下げ忘れに注意。","fill","ひかれる数の途中に0が続くくり下がりひき算",null],[1,"1425 - 678 - 349 = ?","398",[],"左から順に計算します：1425 - 678 = 747、747 - 349 = 398。 ｜ 採点ポイント：答えが合っていれば正解。","fill","3けたの連続ひき算（くり下がり）",null]],"MATH-P3-03-MUL1":[[1,"408 × 7 = ?","2856",[],"一の位は 8 × 7 = 56（5 くり上がり）、十の位は 0 × 7 + 5 = 5、百の位は 4 × 7 = 28 となり、2856 です。 ｜ 採点ポイント：答えが合っていれば正解。","fill","3けた×1けた（途中に0があるかけ算）",null],[1,"7000 × 6 = ?","42000",[],"7 × 6 = 42 に 0 を 3 つ付けて 42000 です。 ｜ 採点ポイント：0 の数が足りない、または多い場合は 0 点。","fill","何千×1けたの0の個数",null]],"MATH-P3-04-DIV1":[[1,"856 ÷ 8 = ?","107",[],"百の位は 8 ÷ 8 = 1、十の位の 5 は 8 でわれないため商に 0 を立て、56 ÷ 8 = 7 となるので商は 107 です。 ｜ 採点ポイント：十の位の 0 を書き忘れて 17 と答えた場合は 0 点。","fill","商の途中に0が立つわり算",null],[1,"619 ÷ 6 = ?（商とあまりで答えましょう）","103 あまり 1",[],"600 ÷ 6 = 100、19 ÷ 6 = 3 あまり 1 なので、619 ÷ 6 = 103 あまり 1 です。 ｜ 採点ポイント：商とあまりの両方正解が必要。商の途中の 0 を抜かした「13 あまり 1」は 0 点。","fill","あまりのあるわり算の表記と商の0",null],[2,"次のわり算のうち、「わり切れる（あまりがない）」式はどれですか？","512 ÷ 8",["314 ÷ 5","429 ÷ 4","265 ÷ 3"],"512 ÷ 8 = 64（わり切れる）。314 ÷ 5 はあまり 4、429 ÷ 4 はあまり 1、265 ÷ 3 はあまり 1 です。 ｜ 採点ポイント：「512 ÷ 8」を選べば正解。","mc","わり切れる式（あまり0）の判別",null],[3,"わり算の式「★ ÷ 7 = 28 あまり ▲」で、あまり ▲ が最も大きい整数のとき、わられる数 ★ = ______ です。","202",[],"あまりはわる数 7 より小さくなければならないので、最大のあまりは ▲ = 6 です。したがって、わられる数 ★ = 28 × 7 + 6 = 196 + 6 = 202 となります。 ｜ 採点ポイント：あまりを 7 として 203 と答えた場合は 0 点。","fill","あまりはわる数より小さいことから最大のわられる数を逆算",null],[2,"切手アルバムの 1 ページには最大 8 枚の切手が貼れます。はるきさんは 139 枚の切手をすべてアルバムに貼りたいです。ページは少なくとも何ページ必要ですか？（式・答え・まとめの文を書きましょう）","18 ページ",[],"139 ÷ 8 = 17（ページ）あまり 3（枚）\nあまった 3 枚の切手のためにもう 1 ページ必要なので、17 + 1 = 18（ページ）\n答え：少なくとも 18 ページ必要です。 ｜ 採点ポイント：式 139 ÷ 8 = 17 あまり 3（1 点）、1 を足す手順と答え 18 ページ（2 点）。17 ページとだけ答えた場合は答えの点数を減点。","word","あまりの処理：切り上げ（少なくとも何ページ必要か）",null],[2,"図工の先生が長さ 1 m のリボンを 8 cm ずつに切ります。最大 ______ 本切り取ることができ、リボンは ______ cm あまります。","12、4",[],"まず単位をそろえます：1 m = 100 cm。100 ÷ 8 = 12（本）あまり 4（cm）となり、あまった 4 cm ではもう 1 本は作れません。 ｜ 採点ポイント：すべて正解で得点。1 m を 100 cm に直し忘れる誤答が多い。","fill","あまりの処理：切り捨て・単位換算（mからcm）",null],[3,"図工の先生が色えんぴつ 189 本を 8 つの班に同じ数ずつ分けたあと、あまった色えんぴつをすべて第 1 班に渡しました。第 1 班の色えんぴつは全部で ______ 本になりました。","28",[],"189 ÷ 8 = 23（本）あまり 5（本）。第 1 班は最初にもらった 23 本にあまりの 5 本を足すので、23 + 5 = 28 本です。 ｜ 採点ポイント：商の 23 やあまりの 5 だけを書いた場合は 0 点。","fill","あまりの処理：あまりを特定の班にすべて加える",null],[1,"果樹園の農家の人が 144 個のなしを 6 個ずつ袋に入れ、さらに 4 袋ずつ段ボール箱に詰めます。段ボール箱は全部で何箱必要ですか？（式・答え・まとめの文を書きましょう）","6 箱",[],"必要な段ボール箱：144 ÷ 6 ÷ 4 = 24 ÷ 4 = 6（箱）\n答え：段ボール箱は全部で 6 箱必要です。 ｜ 採点ポイント：式は 144 ÷ 6 ÷ 4 でも 144 ÷ (6 × 4) でも可。式が間違っていれば 0 点。","word","2段階の箱詰め（連続わり算）",null],[2,"お祭りの屋台で「4 人グループ割引 合計 76 円」のゲームがあります。ゆいとさんと 3 人の友達が一緒にこのゲームをすると、1 人あたり ______ 円払うことになります。","19",[],"ゆいとさんと 3 人の友達で合計 1 + 3 = 4 人なので、ちょうど 4 人割引が使えます：76 ÷ 4 = 19 円。 ｜ 採点ポイント：3 でわって計算した場合は 0 点。","fill","隠れた人数：本人と友達3人＝合計4人",null]],"MATH-P3-05-MIXEDOPS":[[1,"620 - 48 × 9 = ?","188",[],"かけ算を先に計算します：48 × 9 = 432、次に 620 - 432 = 188。 ｜ 採点ポイント：左から順に (620 - 48) × 9 と計算した場合は 0 点。","fill","計算のきまり（ひき算よりかけ算を先に計算）",null],[1,"850 - 7 × (134 - 58) = ?","318",[],"まずかっこの中を計算します：134 - 58 = 76。次のかけ算は 7 × 76 = 532。最後にひき算：850 - 532 = 318。 ｜ 採点ポイント：答えが合っていれば正解。","fill","かっこの中を先に計算してからかけ算・ひき算",null],[2,"2348 - 3000 + 852 = ?","200",[],"たし算を先にするように並べかえます：(2348 + 852) - 3000 = 3200 - 3000 = 200。 ｜ 採点ポイント：小学 3 年生は負の数を習っていないため、たす数を先にまとめてから 3000 をひきます。","fill","計算の工夫（記号ごと順番を入れかえてひき算する）",null],[2,"36 × 7 + 64 × 7 = ?","700",[],"共通の「× 7」でまとめます：(36 + 64) × 7 = 100 × 7 = 700。 ｜ 採点ポイント：答えが合っていれば正解。","fill","分配法則で100をつくる計算の工夫",null],[1,"タブレット 1 台のねだんは 4280 円です。けんとさんは 1895 円、妹は 1460 円貯めました。2 人でお金を合わせてこのタブレットを買うには、あと何円足りませんか？（かっこを使った 1 つの式で答えましょう）","925 円",[],"足りない金額：4280 - (1895 + 1460) = 4280 - 3355 = 925（円）\n答え：あと 925 円足りません。 ｜ 採点ポイント：問題でかっこを使うよう指定されているため、かっこを使わず連続ひき算にした場合は減点。","word","かっこを使った1つの式・足りない金額の計算",null],[2,"定価 1 足 385 円の運動靴が、セールで 1 足 298 円になりました。バスケットボール部がこの運動靴を 6 足買うと、定価より全部で何円安くなりますか？（かっこを使った式で答えましょう）","522 円",[],"安くなる合計金額：(385 - 298) × 6 = 87 × 6 = 522（円）\n答え：全部で 522 円安くなります。 ｜ 採点ポイント：式 (385 - 298) × 6（1 点）、計算と答えの文（2 点）。セール合計額 298 × 6 を求めた場合は 0 点。","word","差額×個数（いくら安くなったか）・かっこを使った立式",null],[1,"マグカップ 1 個のねだんは 58 円です。電気ケトルのねだんは、マグカップ 4 個分より 45 円安いです。電気ケトルのねだんは何円ですか？","187 円",[],"電気ケトルのねだん：58 × 4 - 45 = 232 - 45 = 187（円）\n答え：電気ケトルのねだんは 187 円です。 ｜ 採点ポイント：正しい式と答えで得点。","word","何倍よりいくら少ない（かけ算とひき算の混合）",null],[2,"オレンジ 1 箱には 54 個入っていて、メロン 1 箱より 38 個多いです。果物屋さんがメロンを 7 箱仕入れました。メロンは全部で何個ありますか？","112 個",["266 個","378 個","644 個"],"オレンジ 1 箱がメロン 1 箱より 38 個多いので、メロン 1 箱のほうが少なく 54 - 38 = 16 個です。7 箱では 16 × 7 = 112 個になります。 ｜ 採点ポイント：「112 個」を選べば正解。「多い」を見て (54 + 38) × 7 = 644 とする誤答に注意。","mc","逆思考の比較（多い→ひき算）とかけ算",null],[1,"学校の体育館は 5 つのエリアに分かれており、各エリアに座席が 125 席あります。保護者会のとき、空席が 48 席ありました。そのとき体育館にいた保護者は全部で何人ですか？","577 人",[],"保護者の人数：125 × 5 - 48 = 625 - 48 = 577（人）\n答え：体育館にいた保護者は全部で 577 人です。 ｜ 採点ポイント：式・答え・単位がすべてそろっていれば得点。","word","かけ算とひき算で着席人数を求める",null],[2,"ミニカー 1 台のねだんは 95 円で、ぬいぐるみ 1 個より 25 円安いです。ギフトショップでぬいぐるみが 1 日平均 5 個売れると、1 週間のぬいぐるみの売上は合計 ______ 円になります。","4200",[],"ミニカーはぬいぐるみより 25 円安いので、ぬいぐるみは 95 + 25 = 120 円です。1 週間は 7 日間なので、120 × 5 × 7 = 4200 円になります。 ｜ 採点ポイント：95 - 25 と誤算したり、1 週間＝7 日を忘れたりすると失点。","fill","逆思考の比較＋隠れた数（1週間＝7日）",null],[3,"♥ - 18 + 35 = 82 のとき、♥ はいくつですか？","65",["47","99","135"],"後ろから逆算します：82 - 35 = 47、47 + 18 = 65。確かめ算：65 - 18 + 35 = 47 + 35 = 82。 ｜ 採点ポイント：「65」を選べば正解。","mc","記号の入った式の逆算",null],[3,"コンビニで缶ジュースが 1 本 9 円で売られており、「3 本買うと 1 本おまけ」のキャンペーン中です。お父さんが缶ジュースを 12 本手に入れるには、少なくとも ______ 円払う必要があります。","81",[],"「3 本買うと 1 本おまけ」を 1 セットとすると、1 セットで 4 本手に入ります。12 ÷ 4 = 3 セットなので、お金を払うのは 3 × 3 = 9 本分です：9 × 9 = 81 円。 ｜ 採点ポイント：9 × 12 = 108 円や 1 本だけ引いた 99 円は 0 点。","fill","「3本買うと1本おまけ」のセット計算",null],[1,"(145 + 55) × 6 = ?","1200",[],"まずかっこの中を計算します：145 + 55 = 200。次に 6 をかけます：200 × 6 = 1200。 ｜ 採点ポイント：答えが合っていれば正解。","fill","かっこ内のたし算を先に計算してかけ算",null],[1,"1800 - (1120 + 295) = ?","385",[],"まずかっこの中を計算します：1120 + 295 = 1415。次にひき算します：1800 - 1415 = 385。 ｜ 採点ポイント：答えが合っていれば正解。","fill","かっこ内のたし算を先に計算してひき算",null],[1,"クッキー 1 段ボールに 8 箱入っており、1 箱にクッキーが 15 枚入っています。スーパーが 5 段ボール仕入れると、クッキーは全部で何枚ありますか？","600 枚",[],"クッキーの合計：15 × 8 × 5 = 15 × 40 = 600（枚）\n答え：クッキーは全部で 600 枚あります。 ｜ 採点ポイント：式が正しければ得点。8 × 5 = 40 を先に計算すると簡単です。","word","連続かけ算で総数を求める",null],[2,"スーパーでランチョンミート 6 缶が合計 138 円で売られています。お母さんが同じランチョンミートを 4 缶買うと、合計何円になりますか？","92 円",[],"合計金額：138 ÷ 6 × 4 = 23 × 4 = 92（円）\n答え：合計 92 円になります。 ｜ 採点ポイント：式 138 ÷ 6 × 4（1 点）、計算と答えの文（2 点）。","word","1個あたりのねだんを求めてからかける（帰一法）",null]],"MATH-P3-12-MONEY3":[[2,"ファストフード店のアフタヌーンティーセットは 1 セット 42 円で、「1 セット買うと、2 セット目は半額」のサービスをしています。みさきさんといとこが合わせて 2 セット買うと、合計 ______ 円払うことになります。","63",[],"1 セット目は 42 円、2 セット目は半額なので 42 ÷ 2 = 21 円。合計 42 + 21 = 63 円です。 ｜ 採点ポイント：半額の 21 円だけ答えた場合や、42 × 2 = 84 円とした場合は 0 点。","fill","2つ目半額セールの計算",null],[1,"(a) 50 円紙幣 2 枚は、5 円硬貨 ______ 枚と両替できます；(b) 1000 円紙幣 1 枚は、20 円紙幣 ______ 枚と両替できます。","(a) 20；(b) 50",[],"(a) 50 × 2 = 100 円、100 ÷ 5 = 20 枚；(b) 1000 ÷ 20 = 50 枚。 ｜ 採点ポイント：各空欄 1 点。","fill","紙幣と硬貨の両替計算",null]],"MATH-P3-06-FRAC1":[[1,"(a) 7/12 は 1/12 が ______ 個分です；(b) 1/9 が 9 個集まると、整数の ______ になります。","(a) 7；(b) 1",[],"7/12 は 1/12 が 7 個集まった数です。分子と分母が等しい分数 9/9 は 1 に等しくなります。 ｜ 採点ポイント：各空欄 1 点。","fill","単位分数のいくつ分・分母と分子が同じ分数は1",null],[2,"右の図は 10 等分された長方形で、そのうち 3 つに色がついています。図の「白い部分」は全体の ______ です。（分数で答えましょう）","7/10",[],"全体は 10 等分されていて、色のついた部分が 3 つなので、聞かれている白い部分は 10 - 3 = 7 つ分、つまり全体の 7/10 です。 ｜ 採点ポイント：問題文をよく読まず色のついた部分 3/10 と書いた場合は 0 点。","fill","色のついた部分ではなく白い部分を問うひっかけ",{"kind":"fraction_grid","rows":2,"cols":5,"shaded":3,"askPart":"unshaded"}],[1,"次のうち、色のついた部分が全体の 1/3 を表している図はどれですか？","図 B",["図 A","図 C","図 D"],"分数で表すには全体が「等しく（同じ大きさに）」分けられている必要があります。3 等分されて 1 つ分に色がついているのは図 B だけです。 ｜ 採点ポイント：「図 B」を選べば正解。","mc","等分（同じ大きさ）でなければ分数にならない",{"kind":"fraction_equal_parts_mc","options":[{"label":"A","equal":false,"parts":3,"shaded":1},{"label":"B","equal":true,"parts":3,"shaded":1},{"label":"C","equal":true,"parts":4,"shaded":1},{"label":"D","equal":false,"parts":3,"shaded":1}]}],[1,"引き出しの中に星シールが 5 枚、月シールが 8 枚あります。星シールはシール全体の ______ です。（分数で答えましょう）","5/13",[],"シールは全部で 5 + 8 = 13 枚あるので、星シールは全体の 5/13 です。 ｜ 採点ポイント：分母を 8 にして 5/8 と誤答しやすい（0 点）。","fill","全体の合計を先に求めて分母にする",null],[1,"次の分数の大きさ比べで、正しいものはどれですか？","3/5 > 3/11",["1/7 > 1/4","5/9 > 7/9","12/13 < 9/13"],"分子が同じ分数では、分母が小さいほど分数は大きくなるので 3/5 > 3/11 が正しいです。ほかの 3 つは不等号の向きが逆です。 ｜ 採点ポイント：「3/5 > 3/11」を選べば正解。","mc","分子が同じ分数は分母が大きいほど小さい",null],[1,"次の分数を小さい順に並べましょう（すべて正解で得点）：4/7、4/11、4/5","4/11 < 4/7 < 4/5",[],"分子がすべて 4 で同じなので、分母が大きいほど数は小さくなります。よって 4/11 < 4/7 < 4/5 です。 ｜ 採点ポイント：すべて正解で得点。","fill","分子が同じ分数の並べかえ（完答条件）",null],[2,"「5 / ( ___ ) > 5 / 9」が成り立つ真分数になるように、かっこにあてはまる整数を 1 つ書きましょう：______","6、7、8 のいずれか 1 つ",[],"分子が 5 で同じなので、5/9 より大きくするには分母を 9 より小さくする必要があります。また真分数なので分母は 5 より大きく、6、7、8 のいずれかが入ります。 ｜ 採点ポイント：6、7、8 のいずれも正解。9 以上は 0 点。","fill","分子が同じ分数で条件を満たす分母を求める",null],[1,"下の同じ長さの 2 本のテープは同じ全体を表しています。色のついた部分から等しい分数を作りましょう：4/6 = ( ___ ) / 3。","2",[],"2 本のテープの色のついた部分の長さは同じです。上は 4/6、下は 2/3 なので、4/6 = 2/3 となります。 ｜ 採点ポイント：答えが合っていれば正解。","fill","テープ図から等しい分数を読み取る",{"kind":"equivalent_fraction_bars","bar1":{"parts":6,"shaded":4},"bar2":{"parts":3,"shaded":2}}],[2,"花屋さんにチューリップが 24 本あり、そのうち赤いチューリップが全体の 5/8 です。赤いチューリップは ______ 本あります。","15",[],"24 本を 8 等分すると 1 つ分は 24 ÷ 8 = 3 本です。赤は 5 つ分なので 3 × 5 = 15 本です。 ｜ 採点ポイント：答えが合っていれば正解。","fill","集合の何分のいくつを求める",null],[3,"1 箱にチョコレートが 20 粒入っています。ビターチョコは全体の 2/5 で、ホワイトチョコは「残り」の 3/4 です。ホワイトチョコは ______ 粒あります。","9",[],"ビターチョコ：20 ÷ 5 × 2 = 8 粒。残りのチョコ：20 - 8 = 12 粒。ホワイトチョコは残りの 3/4 なので、12 ÷ 4 × 3 = 9 粒です。 ｜ 採点ポイント：「残り」を見落として 20 の 3/4 ＝ 15 粒とした場合は 0 点。","fill","「残りの何分のいくつ」を求める2段階問題",null],[3,"あきとさんは自分のピザの 1/2 を食べ、さくらさんも自分のピザの 1/2 を食べました。2 人が食べたピザの大きさは「必ず」同じですか？","必ず同じとは限らない。もとの 2 枚のピザの大きさが同じかどうかによる",["必ず同じ。1/2 = 1/2 だから","あきとさんのほうが多く食べた","さくらさんのほうが多く食べた"],"分数は「全体に対する割合」を表します。もとの 2 枚のピザの大きさ（全体）が違えば、それぞれの 1/2 の実際の大きさも異なります。 ｜ 採点ポイント：もとの大きさに依存することを選べば正解。分数の本質を問う応用問題。","mc","もとにする量（全体）が異なると同じ分数でも大きさは比べられない",null]],"MATH-P3-07-FRAC2":[[1,"3/11 + 2/11 + 4/11 = ?","9/11",[],"分母が同じ分数のたし算は、分母 11 はそのままにして分子だけをたします：3 + 2 + 4 = 9 なので 9/11 です。 ｜ 採点ポイント：分母までたして 9/33 とした場合は 0 点。","fill","同分母分数の連加算（分母はたさない）",null],[2,"お兄さんがピザを 1 枚買って妹と分けました。2 人が「それぞれ」2/7 枚ずつ食べたあと、ピザはあと何枚残っていますか？","3/7 枚",[],"2 人がそれぞれ 2/7 枚食べたので、2/7 を 2 回ひきます。\n残りのピザ：1 - 2/7 - 2/7 = 7/7 - 2/7 - 2/7 = 3/7（枚）\n答え：ピザはあと 3/7 枚残っています。 ｜ 採点ポイント：「それぞれ」を見落として 2/7 を 1 回しかひかなかった場合は 0 点。","word","1から同分母分数をひく・「それぞれ」で2人分ひく",null],[1,"13/15 - 6/15 = ?","7/15",[],"分母 15 はそのままで、分子をひきます：13 - 6 = 7 なので 7/15 です。 ｜ 採点ポイント：答えが合っていれば正解。","fill","同分母分数のひき算",null],[1,"りくさんは 5/12 時間ジョギングをして、そのあと 7/12 時間なわとびをしました。運動した時間は合計何時間ですか？","1 時間",[],"合計時間：5/12 + 7/12 = 12/12 = 1（時間）\n答え：運動した時間は合計 1 時間です。 ｜ 採点ポイント：12/12 を整数の 1 時間に直して満点。","word","分数の和がちょうど1になる問題",null]],"MATH-P3-08-MMKM":[[2,"単位を直しましょう：(a) 6 km 35 m = ______ m；(b) 4 kg 8 g = ______ g；(c) 70 mm = ______ cm。","(a) 6035；(b) 4008；(c) 7",[],"1 km = 1000 m より 6000 + 35 = 6035 m；1 kg = 1000 g より 4000 + 8 = 4008 g；1 cm = 10 mm より 70 ÷ 10 = 7 cm。 ｜ 採点ポイント：各空欄 1 点。(a) を 635、(b) を 408 や 48 と書いた場合は 0 点。","fill","1000進単位換算の途中の0埋め",null],[1,"あてはまる単位（mm / cm / m / km / g / kg）を書きましょう：\n(a) 10 円硬貨 1 枚の厚さは約 3 ______；\n(b) 港珠澳大橋の全長は約 55 ______；\n(c) 小学 3 年生の体重は約 28 ______。","(a) mm；(b) km；(c) kg",[],"硬貨の厚さはとても薄いので mm、海上大橋の長さは km、小学生の体重は kg を使います。 ｜ 採点ポイント：各空欄 1 点。適切な標準単位を記入すること。","fill","身の回りの長さ・重さの単位感",null],[2,"次のうち、いちばん長いのはどれですか？","3 km 450 m",["3 km 45 m","3405 m","345 m"],"すべて m にそろえて比べます：3 km 45 m = 3045 m、3405 m、3 km 450 m = 3450 m、345 m。よって 3 km 450 m が最長です。 ｜ 採点ポイント：「3 km 450 m」を選べば正解。","mc","異なる長さの単位をそろえて比較",null],[2,"定規の図を見て答えましょう（大きい 1 目盛りは 1 cm、小さい 1 目盛りは 1 mm）：\n(a) 蛍光ペンの長さは ______ mm です；(b) クリップは蛍光ペンより ______ mm 短いです。","(a) 72；(b) 45",[],"蛍光ペンの長さは 82 - 10 = 72 mm、クリップの長さは 82 - 55 = 27 mm。差は 72 - 27 = 45 mm です。 ｜ 採点ポイント：各空欄 1 点。始点の目盛りを引き忘れたり cm で答えたりした場合は 0 点。","fill","0から始まらない定規の読み取りとmm換算",{"kind":"ruler_measure_mm","rulerMaxCm":10,"items":[{"name":"蛍光ペン","startMm":10,"endMm":82},{"name":"クリップ","startMm":55,"endMm":82}]}],[1,"消しゴムの厚さを正確に測るのに最も適した道具はどれですか？","ものさし（cm 定規）",["ロードメジャー（距離計）","巻き尺","メートル定規（1 m ものさし）"],"消しゴムの厚さは数 mm〜十数 mm なので、細かい mm 目盛りがあるものさし（cm 定規）が最も適しています。 ｜ 採点ポイント：「ものさし（cm 定規）」を選べば正解。","mc","小さい厚さを測る適切な道具選び",null],[1,"道のりの図（単位：km）を見て答えましょう。マンションからプールへ行くには、バス停を通る道（4 km + 5 km）と、公園を通る道（6 km + 4 km）の 2 つがあります。お父さんが車でマンションからプールへ行くとき、いちばん短い道のりは ______ km です。","9",[],"バス停経由：4 + 5 = 9 km；公園経由：6 + 4 = 10 km。いちばん短い道のりは 9 km です。 ｜ 採点ポイント：答えが合っていれば正解。","fill","複数ルートの道のり比較（最短距離）",{"kind":"route_distance_map","nodes":["マンション","バス停","公園","プール"],"edges":[["マンション","バス停",4],["バス停","プール",5],["マンション","公園",6],["公園","プール",4]]}],[1,"(a) 8 m 60 cm = ______ cm；(b) 35 km = ______ m。","(a) 860；(b) 35000",[],"1 m = 100 cm より 800 + 60 = 860 cm；1 km = 1000 m より 35 × 1000 = 35000 m。 ｜ 採点ポイント：各空欄 1 点。","fill","mとcmの複名数・kmからmへの変換",null]],"MATH-P3-11-WEIGHT2":[[1,"5084 g = ______ kg ______ g（すべて正解で得点）","5、84",[],"5084 g = 5000 g + 84 g = 5 kg 84 g。 ｜ 採点ポイント：すべて正解で得点。","fill","gからkgとgの複名数への変換",null],[1,"パパイヤ 1 個の重さは 1680 g で、スイカ 1 個より 1450 g 軽いです。このスイカの重さは何 g ですか？","3130 g",[],"パパイヤはスイカより軽いので、スイカのほうが重いです。\nスイカの重さ：1680 + 1450 = 3130（g）\n答え：このスイカの重さは 3130 g です。 ｜ 採点ポイント：「軽い」を見てひき算にした場合は 0 点。","word","逆思考の重さ比較（〜より軽い→たし算）",null],[3,"つり合っているてんびんの図を見て答えましょう。なし 1 個の重さは ______ g です。","120",[],"分銅の合計の重さ = 200 + 100 + 50 + 10 = 360 g。なし 1 個の重さは 360 ÷ 3 = 120 g です。 ｜ 採点ポイント：合計の 360 g を答えて 3 でわり忘れた場合は 0 点。","fill","てんびんの分銅合計から1個あたりの重さを求める",{"kind":"balance_scale","left":[{"item":"なし","count":3}],"rightWeightsG":[200,100,50,10]}],[1,"つり合っているてんびんの図から、▲ 1 個の重さは ■ ______ 個分の重さと同じです。","4",[],"▲ 2 個 = ■ 8 個なので、▲ 1 個 = 8 ÷ 2 = ■ 4 個です。 ｜ 採点ポイント：答えが合っていれば正解。","fill","てんびんの図形記号の等量置きかえ",{"kind":"balance_symbols","left":{"symbol":"▲","count":2},"right":{"symbol":"■","count":8}}],[2,"缶に入った月餅をはかりにのせると、缶ごとで 1 kg 250 g ありました。空の缶の重さが 380 g のとき、中に入っている月餅だけの重さ（正味）は ______ g です。","870",[],"1 kg 250 g = 1250 g。月餅だけの重さ = 1250 - 380 = 870 g。 ｜ 採点ポイント：先に g に直してからひき算すること。","fill","容器込みの重さから空容器の重さをひく",null]],"MATH-P3-10-CAPACITY":[[2,"(a) 8 L 5 mL = ______ mL；(b) 3 L 40 mL = ______ mL；(c) 2007 mL = ______ L ______ mL。","(a) 8005；(b) 3040；(c) 2、7",[],"1 L = 1000 mL。(a) 8000 + 5 = 8005；(b) 3000 + 40 = 3040；(c) 2007 = 2000 + 7 = 2 L 7 mL。 ｜ 採点ポイント：各小問完答で得点。(a) を 805 や 85 と書いた場合は 0 点。","fill","LからmLへの換算（途中に0が2つ入る注意点）",null],[1,"あてはまるかさ（容積）の単位（L / mL）を書きましょう：\n(a) 紙パックのレモンティー 1 本は約 250 ______；\n(b) 家庭用のスープ鍋のかさは約 4 ______；\n(c) 電気ケトルのかさは約 2000 ______。","(a) mL；(b) L；(c) mL",[],"紙パック飲料は mL、スープ鍋は約 4 L、2000 mL ＝ 2 L が電気ケトルのかさに合います（2000 L では大きすぎます）。 ｜ 採点ポイント：各空欄 1 点。(c) は大きな数 2000 に対する単位判断力を問う。","fill","かさの単位（L / mL）と数値の感覚",null],[1,"次のうち、1 L より多く水が入る容器はどれですか？","お風呂用のバケツ",["コーヒーカップ","缶ジュース","お茶わん"],"コーヒーカップ、缶ジュース（約 330 mL）、お茶わんはいずれも 1 L 未満です。バケツは約 8〜10 L 入り、1 L より大きいです。 ｜ 採点ポイント：「お風呂用のバケツ」を選べば正解。","mc","1Lの量感と日常の容器の比較",null],[1,"500 mL の計量カップの図を見て答えましょう（大きい 1 目盛りは 100 mL で、2 等分されているので小さい 1 目盛りは 50 mL です）。カップに入っている水は ______ mL です。","350",[],"300 mL に小さい 1 目盛り（50 mL）を足して 350 mL です。 ｜ 採点ポイント：答えが合っていれば正解。","fill","計量カップの小さい1目盛りの読み取り",{"kind":"measuring_cup","maxMl":500,"stepMl":50,"waterMl":350}],[2,"ポットと水筒にそれぞれ満タンまで水を入れ、すべての水を計量カップに移しました。ポットと水筒のかさの差は ______ mL です。","750",[],"ポットのかさは 1400 mL、水筒のかさは 650 mL なので、差は 1400 - 650 = 750 mL です。 ｜ 採点ポイント：2 つの計量カップの最大目盛りと 1 目盛りの量の違いに注意。","fill","最大目盛りの異なる2つの計量カップの読み取りと差",{"kind":"measuring_cup_compare","cupA":{"name":"ポット","maxMl":2000,"waterMl":1400},"cupB":{"name":"水筒","maxMl":1000,"waterMl":650}}],[1,"大きなバケツいっぱいの水を 2 L の計量カップ 2 つにすべて移したところ、1 つ目はちょうど満タンになり、2 つ目は 800 mL の目盛りまで入りました。大きなバケツのかさは ______ mL です。","2800",[],"2 L = 2000 mL なので、2000 + 800 = 2800 mL です。 ｜ 採点ポイント：mL に直さず「2 L 800 mL」と答えた場合は減点。","fill","複数の計量カップの合計とmLへの統一",{"kind":"measuring_cup_multi","cups":[{"maxMl":2000,"waterMl":2000},{"maxMl":2000,"waterMl":800}]}],[1,"1 L のジュースを同じ大きさのコップ 4 個に注ぐと、ちょうどいっぱいになります。コップ 1 個のかさは ______ mL です。","250",[],"1 L = 1000 mL、1000 ÷ 4 = 250 mL です。 ｜ 採点ポイント：答えが合っていれば正解。","fill","1Lを等分してmLで求める",null],[3,"かさが「1 L より小さい」コップ P に満タンの水を入れ、空のポット Q にすべて注いだところ、ポット Q はまだいっぱいになりませんでした。このことから「必ず正しい」といえるのはどれですか？","コップ P のかさはポット Q より小さい",["ポット Q のかさは 1 L より大きい","ポット Q のかさは 1 L より小さい","コップ P とポット Q のかさは同じ"],"P の水をすべて入れても Q がいっぱいにならないので、必ず Q のほうが P より大きい（P が小さい）といえます。ただし Q は 800 mL（1 L 未満）でも 1500 mL（1 L 超）でもあり得るため、1 L との大小は決まりません。 ｜ 採点ポイント：P が Q より小さいことを選べば正解。高難度の論理判断問題。","mc","満タンにならない注水結果からの論理推論",null],[1,"オレンジジュース 1 本に 2 L 入っています。そうたさんが 450 mL 飲みました。残りのオレンジジュースは何 mL ですか？","1550 mL",[],"2 L = 2000 mL。\n残りのジュース：2000 - 450 = 1550（mL）\n答え：残りのオレンジジュースは 1550 mL です。 ｜ 採点ポイント：2 L を 2000 mL に直さず 450 - 2 と計算した場合は 0 点。","word","LとmLの単位をそろえてからのひき算",null]],"MATH-P3-09-TIME24":[[1,"時計の秒針が 60 目盛り（ちょうど 1 周）動くと、時間はどれくらい進みますか？","1 分",["1 秒","1 時間","60 分"],"秒針は 1 目盛りで 1 秒なので、60 目盛り進むと 60 秒 ＝ 1 分です。 ｜ 採点ポイント：「1 分」を選べば正解。","mc","秒針1周＝60秒＝1分",null],[1,"ゆうたさんはストップウォッチが `00:14` のときに靴ひもを結び始め、結び終わったとき `00:41` でした。靴ひもを結ぶのにかかった時間は ______ 秒です。","27",[],"41 - 14 = 27 秒です。 ｜ 採点ポイント：答えが合っていれば正解。","fill","ストップウォッチの開始と終了の差",null],[1,"24 時間制の `21:08` と同じ時刻はどれですか？","午後 9 時 08 分",["午前 9 時 08 分","午後 1 時 08 分","午後 11 時 08 分"],"21 - 12 = 9 なので、午後 9 時 08 分です。 ｜ 採点ポイント：「午後 9 時 08 分」を選べば正解。","mc","24時間制から12時間制への変換",null],[2,"次の時刻を「24 時間制」で表しましょう（すべて正解で得点）：\n(a) 午後 4 時 05 分 = ______；\n(b) 午前 12 時 25 分（真夜中過ぎ）= ______；\n(c) 午後 12 時 30 分 = ______。","(a) 16:05；(b) 00:25；(c) 12:30",[],"午後 4 時は 12 を足して 16:05、真夜中過ぎの午前 12 時は 24 時間制では 00:25、正午過ぎの午後 12 時は 12 を足さず 12:30 です。 ｜ 採点ポイント：すべて正解で得点。(b) を 12:25、(c) を 24:30 や 00:30 と書いた場合は 0 点。","fill","真夜中00時と正午12時の24時間制変換（完答条件）",null],[1,"地域の図書館の開館時間は `09:30` から `20:30` までです。図書館は 1 日合計 ______ 時間開いています。","11",[],"20 時 30 分から 9 時 30 分をひくと 11 時間です。 ｜ 採点ポイント：答えが合っていれば正解。","fill","正午をまたぐ開館時間の計算",null],[1,"島行きのフェリーの出発時刻は `07:15、07:45、08:15、08:45` です。フェリーは ______ 分おきに出発しており、次の便は ______ に出発します（24 時間制で答えましょう）。","30、09:15",[],"便の間隔は 30 分おきです。08:45 に 30 分を足すと 09:15 になります。 ｜ 採点ポイント：各空欄 1 点。時刻は 4 けた表記（09:15）で答えること。","fill","一定間隔の時刻表から次の便を求める",null],[2,"空港バスの時刻表は `19:46、20:20、21:18、22:05、23:02` です。\n(a) `21:18` と `22:05` の 2 本のバスの間隔は ______ 分です；\n(b) お父さんは午後 9 時 25 分にバス停に着きました。次のバスまで少なくとも ______ 分待つ必要があります。","(a) 47；(b) 40",[],"(a) 21:18 から 22:00 まで 42 分、さらに 5 分足して合計 47 分；(b) 午後 9 時 25 分は 21:25 なので 21:18 の便はすでに出ており、次の 22:05 まで 35 + 5 = 40 分待ちます。 ｜ 採点ポイント：各空欄 1 点。(b) は 24 時間制に直して 21:18 を逃したことに気づく必要がある。","fill","時をまたぐ時刻表の間隔と待ち時間の計算",null],[2,"上映時間が 1 時間 50 分の映画が `15:20` に終わりました。この映画が始まったのは午前・午後のどちらの何時何分ですか？（すべて正解で得点）","午後 1 時 30 分",[],"15:20 から 1 時間 50 分もどすと 13:30、12 時間制では午後 1 時 30 分です。 ｜ 採点ポイント：すべて正解で得点。「午後」を書き忘れたり 12 時間制に直さなかったりした場合は 0 点。","fill","終了時刻と所要時間から開始時刻を12時間制で逆算",null],[3,"夜行バスが `23:35` に市内を出発し、50 分走って終点に着きました。到着時刻を 24 時間制で書きましょう：______。","00:25",[],"23:35 に 25 分足すと真夜中の 00:00 になり、残りの 25 分を足して 00:25 です。 ｜ 採点ポイント：24 時間制は 00:00〜23:59 の表記のため、24:25 と書いた場合は 0 点。","fill","真夜中（00:00）をまたぐ24時間制の時刻計算",null],[1,"(a) 2026 年は平年です。この年の 2 月は ______ 日あります；(b) 1 週間の最初の曜日は ______ 曜日です。","(a) 28；(b) 日",[],"平年の 2 月は 28 日です。カレンダーでは 1 週間の最初の曜日は日曜日です。 ｜ 採点ポイント：各空欄 1 点。","fill","平年の2月の日数と1週間の最初の曜日",null]],"MATH-P3-13-PARALLEL":[[1,"アルファベット `E  H  K  M  V  Z` のうち、「平行な直線」を含む文字をすべて書きましょう：______（すべて正解で得点）。","E、H、M、Z",[],"E は 3 本の横線が平行、H は 2 本の縦線が平行、M は左右の縦線が平行、Z は上下の横線が平行です。K と V には平行な直線がありません。 ｜ 採点ポイント：すべて正解で得点。","fill","文字の中の平行線の判別（完答条件）",null]],"MATH-P3-15-TRIS":[[1,"長さ 24 cm の毛糸を同じ長さの 3 本に切り、端と端をつなげて三角形を作ると、どんな三角形ができますか？","正三角形",["直角三角形","不等辺三角形","直角二等辺三角形"],"3 等分すると 3 つの辺がすべて 8 cm で等しくなるため、正三角形ができます。 ｜ 採点ポイント：「正三角形」を選べば正解。","mc","ひもを3等分してつくる正三角形",null],[1,"4 つの三角形を見て答えましょう。\n(a) 直角二等辺三角形：______；(b) 不等辺三角形：______；(c) 正三角形：______。","(a) B；(b) C；(c) A",[],"B は 2 つの辺が等しく直角を 1 つもちます。C は 3 つの辺の長さがすべて異なります。A は 3 つの辺の長さがすべて等しいです。 ｜ 採点ポイント：各空欄 1 点。","fill","三角形の分類（直角二等辺・不等辺・正三角形）",{"kind":"triangle_classify","shapes":[{"label":"A","type":"equilateral"},{"label":"B","type":"isosceles_right"},{"label":"C","type":"scalene"},{"label":"D","type":"isosceles"}]}],[2,"次の長さのストローの組のうち、三角形を「作ることができない」ものはどれですか？","3 cm、4 cm、8 cm",["5 cm、5 cm、5 cm","4 cm、6 cm、7 cm","6 cm、6 cm、9 cm"],"三角形を作るには、短い 2 本の辺の合計がいちばん長い辺より大きくなければなりません。3 + 4 = 7 < 8 なので、3 cm・4 cm・8 cm では三角形は作れません。 ｜ 採点ポイント：「3 cm、4 cm、8 cm」を選べば正解。","mc","三角形の成立条件（2辺の和＞残りの1辺）",null],[3,"正方形を 1 本の対角線にそって切り分けると、どんな三角形が 2 つできますか？","直角二等辺三角形",["正三角形","不等辺直角三角形","鈍角三角形"],"正方形は 4 つの辺がすべて等しく 4 つの角がすべて直角なので、対角線で切ると等しい 2 辺が直角をはさむ直角二等辺三角形が 2 つできます。 ｜ 採点ポイント：「直角二等辺三角形」を選べば正解（長方形を対角線で切った場合は不等辺直角三角形）。","mc","正方形の対角線による分割でできる三角形",null]],"MATH-P3-14-QUADS2":[[1,"右の図は平行四辺形 ABCD で、AB = 7 cm、BC = 5 cm です（図は実寸ではありません）。定規で測らずに答えると、AD の長さは ______ cm、CD の長さは ______ cm です。","5、7",[],"平行四辺形は向かい合う 2 組の辺の長さがそれぞれ等しいので、AD = BC = 5 cm、CD = AB = 7 cm です。 ｜ 採点ポイント：各空欄 1 点。","fill","平行四辺形の向かい合う辺の長さは等しい",{"kind":"parallelogram_sides","vertices":["A","B","C","D"],"ab":7,"bc":5}],[2,"次の四角形を見て答えましょう（すべて正解で得点）：\n(a) すべての平行四辺形：______；\n(b) 直角をもたない平行四辺形：______；\n(c) 向かい合う辺が 1 組だけ平行な四角形（台形）：______。","(a) A、B、C、E；(b) C、E；(c) D",[],"向かい合う 2 組の辺がそれぞれ平行という定義により、正方形 A、長方形 B、ひし形 E もすべて平行四辺形に含まれます。その中で直角をもたないのは C と E です。台形 D は 1 組の向かい合う辺だけが平行です。 ｜ 採点ポイント：各小問すべて正解で得点。(a) で正方形 A・長方形 B・ひし形 E のいずれかを書き漏らすと 0 点。","fill","四角形の包含関係（正方形・長方形・ひし形も平行四辺形）",{"kind":"quadrilateral_classify","shapes":[{"label":"A","type":"square"},{"label":"B","type":"rectangle"},{"label":"C","type":"parallelogram"},{"label":"D","type":"trapezium"},{"label":"E","type":"rhombus"}]}],[1,"等脚台形の上底の長さが 4 cm、1 本の脚（斜めの辺）の長さが 5 cm で、下底の長さは上底の 3 倍です。もう 1 本の脚の長さは ______ cm、下底の長さは ______ cm です。","5、12",[],"等脚台形は 2 本の脚の長さが等しいので、もう 1 本の脚は 5 cm。下底 = 4 × 3 = 12 cm です。 ｜ 採点ポイント：各空欄 1 点。","fill","等脚台形の性質と倍の計算",{"kind":"isosceles_trapezium","topCm":4,"legCm":5,"bottomRatio":3}],[1,"先生がひなたさんに 8 cm の棒を 2 本と 5 cm の棒を 2 本渡しました。この 4 本の棒をつなげて「作ることができない」四角形はどれですか？","ひし形",["長方形","平行四辺形","たこ形"],"ひし形は 4 つの辺の長さがすべて等しくなければなりませんが、ここでは 8 cm と 5 cm の 2 種類しかないためひし形は作れません。 ｜ 採点ポイント：「ひし形」を選べば正解。","mc","4本の棒で作れる四角形・作れない四角形",null],[2,"5×5 のジオボード（方眼）上に 3 つの頂点 A(1,3)、B(3,3)、C(2,1) があり、辺 AB と AC が結ばれています。あと 2 本の直線を引いて平行四辺形 ABDC を作るとき、4 つ目の頂点 D の位置はどこですか？（右に同じマス数だけ動かします）","(4, 1)（C から右に 2 マス）",[],"辺 AB は (1,3) から右に 2 マス進んで (3,3) になります。向かい合う辺 CD は AB と平行で同じ長さになるため、C(2,1) から右に 2 マス進んで D(4,1) です。 ｜ 採点ポイント：図上で正しい点を取り定規で結べれば正解。","fill","方眼上で平行四辺形の4つ目の頂点を作図",{"kind":"pinboard_complete","grid":5,"shape":"parallelogram","givenPoints":[[1,3],[3,3],[2,1]],"missingPoint":[4,1]}],[1,"面が全部で 7 つある立体は、次のうちどれである「可能性」がありますか？","五角柱",["四角すい","五角すい","六角柱"],"五角柱の面の数は 5 + 2 = 7 つです（角すいなら六角すいが 6 + 1 = 7 つ）。四角すいは 5 面、五角すいは 6 面、六角柱は 8 面です。 ｜ 採点ポイント：「五角柱」を選べば正解。","mc","面の総数から角柱・角すいを判別",null],[1,"面が全部で 8 つある立体について：(a) もし角すいなら ______ 角すいです；(b) もし角柱なら ______ 角柱です。","(a) 七；(b) 六",[],"角すいの底面の辺の数 ＝ 面の数 - 1 ＝ 7（七角すい）、角柱の底面の辺の数 ＝ 面の数 - 2 ＝ 6（六角柱）です。 ｜ 採点ポイント：各空欄 1 点。","fill","角柱と角すいの面の数のきまりの区別",null],[1,"次のうち、「曲面をまったくもたない」立体はどれですか？","三角柱",["円柱","円すい","球"],"円柱・円すい・球には曲面があります。三角柱は 2 つの三角形と 3 つの長方形でできており、すべて平面です。 ｜ 採点ポイント：「三角柱」を選べば正解。","mc","立体の曲面と平面の判別",null],[1,"七角すいの底面は ______ 形であり、三角形の側面は全部で ______ つあります。","七角、7",[],"n 角すいの底面は n 角形、側面は n 個の三角形なので、七角すいの底面は七角形、三角形の側面は 7 つです。 ｜ 採点ポイント：各空欄 1 点。","fill","角すいの底面と側面の形・個数",null],[1,"正方形には平行な向かい合う辺が ______ 組、等しい長さの辺が ______ 本、直角が ______ 個あります。","2、4、4",[],"正方形は向かい合う辺が 2 組平行で、4 本の辺の長さがすべて等しく、直角が 4 個あります。 ｜ 採点ポイント：各空欄 1 点。","fill","正方形の辺と角の性質",null],[2,"「円柱」の形をした缶ジュースを白い紙の上にまっすぐ立てて、底のふちに沿って鉛筆でぐるっとなぞると、どんな平面図形が描けますか？","円",["正方形","長方形","だ円"],"円柱の 2 つの底面はどちらも同じ形の円なので、底のふちをなぞると円が描けます。 ｜ 採点ポイント：「円」を選べば正解。","mc","立体の底面の形を写し取る問題",null]],"MATH-P3-16-GRIDMAP":[[2,"あかりさんは東を向いて立っています。左に直角 2 つ分向きを変えたあと、あかりさんの「背中側」はどの方角ですか？","東",["南","西","北"],"東を向いて左に直角 1 つ分回ると北、直角 2 つ分（180°）回ると西を向きます。聞かれているのは「背中側」なので、西を向いたときの背中側は東です。 ｜ 採点ポイント：「東」を選べば正解。「背中側」を見落として西と誤答しやすい。","mc","左に直角2回回転＋「背中側」を問う二重のひっかけ",null],[2,"町の地図を見て答えましょう（注意：方位磁針の北は「左」を指しています！）：\n[上段：さんばし、ふんすい、ミニバス停｜中段：コンビニ、公園、トイレ｜下段：タクシー乗り場、学校、郵便局]\n(a) ふんすいは公園から見て ______ の方角にあります；\n(b) コンビニは公園から見て ______ の方角にあります；\n(c) トイレは公園から見て ______ の方角にあります。","(a) 東；(b) 北；(c) 南",[],"北が左なので（左＝北、右＝南、上＝東、下＝西）、公園の上にあるふんすいは東、左にあるコンビニは北、右にあるトイレは南です。 ｜ 採点ポイント：各空欄 1 点。いつも通り「上が北」と思い込むと全問不正解になる。","fill","北が左を向いた地図の方角読み取り",{"kind":"grid_map_4dir","northArrow":"left","grid":[["さんばし","ふんすい","ミニバス停"],["コンビニ","公園","トイレ"],["タクシー乗り場","学校","郵便局"]]}],[1,"ゆいさんは南を向いて立っています。ゆいさんの左側にいとこが立っているとき、いとこはゆいさんから見て ______ の方角にいます。","東",[],"南を向いて立つと、左側が東、右側が西、背中側が北になります。 ｜ 採点ポイント：答えが合っていれば正解。","fill","南を向いたときの左右の方角",null]],"MATH-P3-17-BARCHART":[[1,"「3 年生がいちばん好きな学校公開日の出し物」の横棒グラフ（1 目盛りは 2 人：歌 12 人、劇 24 人、マジック 18 人、ダンス 16 人）を見て答えましょう。\n(a) 劇が好きな人数は、歌が好きな人数の ______ 倍です；\n(b) マジックが好きな人数は、ダンスが好きな人数より ______ 人多いです；\n(c) 投票した 3 年生は全部で ______ 人です。","(a) 2；(b) 2；(c) 70",[],"(a) 24 ÷ 12 = 2 倍；(b) 18 - 16 = 2 人；(c) 12 + 24 + 18 + 16 = 70 人。 ｜ 採点ポイント：各空欄 1 点。","fill","横棒グラフ（1目盛り2人）の読み取りと倍の計算",{"kind":"bar_chart","orientation":"horizontal","title":"3年生がいちばん好きな学校公開日の出し物","unitPerGrid":2,"items":[{"label":"歌","value":12},{"label":"劇","value":24},{"label":"マジック","value":18},{"label":"ダンス","value":16}]}],[2,"「3 年 3 組のみんながいちばん行きたい旅行先」の棒グラフ（1 人 1 票：日本 10 人、韓国 5 人、台湾 6 人、シンガポール 5 人）を見て答えましょう。\n(a) 選んだ人数が同じ 2 つの旅行先はどこですか？（すべて正解で得点）______ と ______；\n(b) 3 年 3 組のクラス全員が 30 人のとき、投票日に投票しなかった人は ______ 人です。","(a) 韓国、シンガポール；(b) 4",[],"(a) 韓国とシンガポールがどちらも 5 人です；(b) 投票した人数は 10 + 5 + 6 + 5 = 26 人なので、投票しなかったのは 30 - 26 = 4 人です。 ｜ 採点ポイント：(a) は 2 つとも正解で得点；(b) は 4 項目の合計を 30 人からひくこと。","fill","クラス全員の人数から投票合計をひいて未投票人数を求める",{"kind":"bar_chart","orientation":"vertical","title":"3年3組のみんながいちばん行きたい旅行先","unitPerGrid":1,"items":[{"label":"日本","value":10},{"label":"韓国","value":5},{"label":"台湾","value":6},{"label":"シンガポール","value":5}]}],[1,"「売店で昨日売れた飲み物の本数」の棒グラフ（1 目盛りは 5 本：牛乳 25 本、豆乳 35 本、オレンジジュース 15 本、水 40 本）を見て答えましょう。\n(a) ______ と ______ の売れた本数の合計は、水の売れた本数とちょうど同じです（すべて正解で得点）；\n(b) いちばん多く売れた飲み物といちばん少なかった飲み物の差は ______ 本です。","(a) 牛乳、オレンジジュース；(b) 25",[],"(a) 牛乳 25 + オレンジジュース 15 = 40 本で、水（40 本）とちょうど同じです；(b) 40 - 15 = 25 本。 ｜ 採点ポイント：(a) はすべて正解で得点。","fill","1目盛り5単位の棒グラフ・2項目の和が別項目と等しい",{"kind":"bar_chart","orientation":"vertical","title":"売店で昨日売れた飲み物の本数","unitPerGrid":5,"items":[{"label":"牛乳","value":25},{"label":"豆乳","value":35},{"label":"オレンジジュース","value":15},{"label":"水","value":40}]}],[2,"学校では、申し込み人数が「15 人より多い」クラブだけ新しいクラスを増設します。棒グラフ（1 目盛りは 2 人：合唱 14 人、算数オリンピック 18 人、水泳 15 人（7 目盛り半）、ダンス 22 人）を見て、新しいクラスが増設されるクラブをすべて書きましょう（すべて正解で得点）。","算数オリンピック、ダンス",[],"「15 人より多い」にはちょうど 15 人の水泳は含まれないため、条件を満たすのは算数オリンピック（18 人）とダンス（22 人）だけです。 ｜ 採点ポイント：すべて正解で得点。15 人の水泳を含めた場合は 0 点。","fill","「15人より多い」は15を含まない・半目盛り（1目盛り2人）の読み取り",{"kind":"bar_chart","orientation":"vertical","title":"クラブの申し込み人数","unitPerGrid":2,"items":[{"label":"合唱","value":14},{"label":"算数オリンピック","value":18},{"label":"水泳","value":15},{"label":"ダンス","value":22}]}],[1,"3 年 2 組のみんなの通学方法を調べました：スクールバス 9 人、地下鉄 7 人、路線バス 6 人、徒歩 5 人。\n(a) マーク 1 個で 1 人を表すとき、スクールバスの欄にはマークを ______ 個描きます；\n(b) 公共交通機関（地下鉄と路線バス）を利用している人は全部で ______ 人です；\n(c) この絵グラフにふさわしいタイトルを書きましょう：「______」。","(a) 9；(b) 13；(c) 3 年 2 組のみんなの通学方法（意味が合っていれば可）",[],"(a) スクールバスは 9 人なのでマークを 9 個描きます；(b) 7 + 6 = 13 人；(c) タイトルには対象（3 年 2 組のみんな）と調べた内容（通学方法）を入れる必要があります。 ｜ 採点ポイント：(a)・(b) は厳密採点；(c) は対象や内容が欠けている場合減点。","fill","データから絵グラフを作成しタイトルを付ける",{"kind":"pictogram_1to1","title":"3年2組のみんなの通学方法","unitPerIcon":1,"items":[{"label":"スクールバス","count":9},{"label":"地下鉄","count":7},{"label":"路線バス","count":6},{"label":"徒歩","count":5}]}],[1,"「図書室で 1 週間に貸し出された本の冊数」の棒グラフ（1 目盛りは 10 冊：物語 60 冊、科学 40 冊、まんが 80 冊、辞典 20 冊）を見て答えましょう。\n(a) いちばん多く貸し出されたのは ______ で、全部で ______ 冊です；\n(b) まんがの貸出冊数は、辞典の貸出冊数の ______ 倍です。","(a) まんが、80；(b) 4",[],"(a) まんがが最も多く 80 冊です；(b) 80 ÷ 20 = 4 倍です。 ｜ 採点ポイント：各空欄 1 点。","fill","1目盛り10冊の棒グラフの読み取りと倍の計算",{"kind":"bar_chart","orientation":"vertical","title":"図書室で1週間に貸し出された本の冊数","unitPerGrid":10,"items":[{"label":"物語","value":60},{"label":"科学","value":40},{"label":"まんが","value":80},{"label":"辞典","value":20}]}]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P3"][tid] = B["P3"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P3"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "ja") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
