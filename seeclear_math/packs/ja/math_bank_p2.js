(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['ja']=r.LM_MATH_BANKS_BY_LANG['ja']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 2 Math Bank (17 Topics x 20 Templates = 340 Parameterized HK Exam Templates) */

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
        '<text x="' + cx + '" y="' + (cy + 14) + '" text-anchor="middle" font-size="9" font-weight="800" fill="#475569">g (最大1kg)</text>' +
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
        '<line x1="248" y1="50" x2="248" y2="22" stroke="#DC2626" stroke-width="2.2"/><polygon points="248,16 243,26 253,26" fill="#DC2626"/><text x="248" y="13" text-anchor="middle" font-size="10.5" font-weight="900" fill="#DC2626">北</text>' +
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
        '<text x="144" y="119" text-anchor="middle" font-size="10" font-weight="800" fill="#334155">1つの ● が表すのは 1 ' + (legendTxt || '人') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['ja'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 01. MATH-P2-01-NUM3D：三位數的認識（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-01-NUM3D'] = [
    function () { // T01 看三柱算柱寫三位數（附 SVG）
      var d = [H.ri(1, 7), H.ri(0, 6), H.ri(1, 7)];
      var num = d[0] * 100 + d[1] * 10 + d[2];
      return H.mkQ(1, '下の図の位取りの玉を見て、それが表す3けたの数を書きましょう：',
        String(num), [String(d[2] * 100 + d[1] * 10 + d[0]), String(num + 10), String(num - 1)],
        '百の位 ' + d[0] + ' こ、十の位 ' + d[1] + ' こ、一の位 ' + d[2] + ' こで、合わせて ' + num + '。',
        { mode: 'fill', svg: H.SVG2.abacus(d, ['百', '十', '一つ']) });
    },
    function () { // T02 讀出中間有 0 的三位數
      var pack = H.pick([
        ['305', '三百五', '三百〇五', '三百五十', '三十五'],
        ['608', '六百八', '六百〇八', '六百八十', '六十八'],
        ['409', '四百九', '四百〇九', '四百九十', '四十九'],
        ['702', '七百二', '七百〇二', '七百二十', '七十二']
      ]);
      return H.mkQ(1, '3けたの数「' + pack[0] + '「漢字数字(中国語発音)で表記):',
        pack[1], [pack[2], pack[3], pack[4]],
        '十の位が 0 のときは「れい」と読まずに、「' + pack[1] + '」。', { mode: 'mc' });
    },
    function () { // T03 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['五百七', '507', '570', '57', '5007'],
        ['八百四十', '840', '804', '84', '480'],
        ['九百十二', '912', '921', '902', '9102']
      ]);
      return H.mkQ(1, '「' + pack[0] + '」を数字で書きましょう：',
        pack[1], [pack[2], pack[3], pack[4]],
        '百・十・一の位をそろえて書き、空いている位に 0 を入れると ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T04 指出百位數字
      var a = H.ri(2, 9), b = (a % 9) + 1, c = ((a + 2) % 9) + 1;
      var num = a * 100 + b * 10 + c;
      return H.mkQ(1, '「' + num + '」で、数字「' + a + '」はどの位ですか？',
        '百の位', ['十の位', '一の位', '千の位'],
        '右から3番目が百の位で、' + a + ' は ' + (a * 100) + '。', { mode: 'fill' });
    },
    function () { // T05 指出指定數字所代表的數值
      var a = H.ri(2, 8), b = (a % 8) + 1, c = ((a + 3) % 8) + 1;
      var num = a * 100 + b * 10 + c;
      return H.mkQ(1, '「' + num + '」で、数字「' + b + '」が表す数はいくつですか？',
        String(b * 10), [String(b), String(b * 100), String(a * 100)],
        b + ' は十の位にあり、 ' + b + ' 個の十、つまり ' + (b * 10) + '。', { mode: 'fill' });
    },
    function () { // T06 展開式合成三位數
      var h = H.ri(2, 9), t = H.ri(1, 8), u = H.ri(1, 9), ans = h * 100 + t * 10 + u;
      return H.mkQ(1, 'は ' + h + ' 個の 100、' + t + ' 個の十と ' + u + ' 個の 1 をあわせた数はいくつですか？',
        String(ans), [String(t * 100 + h * 10 + u), String(h * 100 + u * 10 + t), String(h + t + u)],
        (h * 100) + ' ＋ ' + (t * 10) + ' ＋ ' + u + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 三位數比較大小
      var h = H.ri(3, 8), a = h * 100 + 49, b = h * 100 + 51;
      return H.mkQ(1, '「' + a + '」と「' + b + '」をくらべると、どちらの数が大きいですか？',
        String(b), [String(a), '同じ大きさ', 'くらべられない'],
        '百の位はどちらも ' + h + 'なので、十の位をくらべると 5 ＞ 4 より、 ' + b + ' のほうが大きいです。', { mode: 'mc' });
    },
    function () { // T08 每 50 一數（順數規律）
      var start = H.pick([200, 350, 450, 600]);
      return H.mkQ(1, 'きまりに合う数を入れましょう：' + start + '、' + (start + 50) + '、' + (start + 100) + '、□、□ どれくらい満たすべきか?',
        String(start + 150), [String(start + 110), String(start + 200), String(start + 120)],
        '50 ずつふえます：' + (start + 100) + ' ＋ 50 ＝ ' + (start + 150) + '。', { mode: 'fill' });
    },
    function () { // T09 每 100 一數（倒數規律）
      var start = H.pick([840, 760, 920, 680]);
      return H.mkQ(1, 'きまりにしたがって減らしましょう：' + start + '、' + (start - 100) + '、' + (start - 200) + '、□、□ どれくらい満たすべきか?',
        String(start - 300), [String(start - 210), String(start - 400), String(start - 250)],
        '100 ずつ減るので、百の位が 1 減って ' + (start - 300) + '。', { mode: 'fill' });
    },
    function () { // T10 10 個一百等於 1000
      return H.mkQ(1, '「100」を 10 個あわせると、いくつになりますか？',
        '1 000', ['100', '110', '10 000'],
        '100 が 10 個でちょうど千（1 000）になります。', { mode: 'fill' });
    },
    function () { // T11 辨認三位單數與雙數
      var even = H.ri(120, 480) * 2;
      return H.mkQ(1, '次の3けたの数のうち、「偶数」はどれですか？',
        String(even), [String(even + 1), String(even + 3), String(even - 1)],
        '一の位の数を見ます。一の位が 0、2、4、6、8 の数が偶数なので、あてはまるのは ' + even + ' だけです。', { mode: 'mc' });
    },
    function () { // T12 最大三位數與最小三位數
      return H.mkQ(1, '「いちばん大きい3けたの数」と「いちばん小さい3けたの数」は、それぞれいくつですか？',
        '999 と 100', ['999 と 101', '998 と 100', '1000 と 100'],
        'いちばん小さい3けたの数は 100、いちばん大きい3けたの数は 999 です。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 數字卡含 0 組最小三位數（0 不能放百位！）
      return H.mkQ(2, '「0、4、7」の数字カードを1回ずつ使ってできる【いちばん小さい3けたの数】はいくつですか？（百の位に 0 はおけないので気をつけましょう！）',
        '407', ['047', '470', '704'],
        '百の位に 0 はおけないので、0 以外でいちばん小さい 4 をおき、十の位にすぐ 0 をおくと 407 になります！',
        { mode: 'fill', trap: '最小の3けたの数を作るとき、百の位に 0 はおけない' });
    },
    function () { // T14 [陷阱] 數字卡組最大三位單數／雙數
      return H.mkQ(2, '「2、5、8」の数字カードを1回ずつ使ってできる【いちばん大きい3けたの奇数】はいくつですか？',
        '825', ['852', '582', '285'],
        '奇数にするには一の位に奇数の 5 をおく必要があり、残りの 8 と 2 を上の位から大きい順にならべると 825 になります（852 は偶数なので条件に合いません！）。',
        { mode: 'fill', trap: '最大の奇数を作るときは、一の位を奇数に決める' });
    },
    function () { // T15 [陷阱] 跨百位倒數／順數（如 402 倒數 4 個數 ＝ 398！）
      var h = H.ri(3, 8), start = h * 100 + 2, ans = start - 4;
      return H.mkQ(2, '「' + start + '」から 1 ずつ 4 回減らしていくと、どの数になりますか？',
        String(ans), [String(h * 100 - 2 + 10), String(start + 4), String((h - 1) * 100 + 89)],
        start + ' → ' + (start - 1) + ' → ' + (h * 100) + ' → ' + (h * 100 - 1) + ' → ' + ans + '。',
        { mode: 'fill', trap: '百の位をまたいで減らすとき、十の位をまちがえやすい' });
    },
    function () { // T16 [陷阱] 算柱放 4 粒珠能表示的最大／最小三位數
      return H.mkQ(2, '百・十・一の3本のけたの棒に、【4 個のたま】をすべて入れて表せる「いちばん小さい3けたの数」はいくつですか？',
        '103', ['400', '130', '004'],
        '3けたの数なので百の位には少なくとも 1 個必要で、残りの 3 個をすべて一の位に入れるといちばん小さくなり、103 になります！',
        { mode: 'fill', trap: 'けたの棒で最小の3けたの数を作るとき、百の位に 1 個残す' });
    },
    function () { // T17 [陷阱] 三位數由大至小排序（全對才給分）
      return H.mkQ(2, '「508、580、805、850」を【大きい順】にならべましょう（すべて合って正解です）：',
        '850 ＞ 805 ＞ 580 ＞ 508',
        ['850 ＞ 580 ＞ 805 ＞ 508', '805 ＞ 850 ＞ 580 ＞ 508', '508 ＜ 580 ＜ 805 ＜ 850'],
        '「大きい順」にならべることに気をつけましょう：850 ＞ 805 ＞ 580 ＞ 508。',
        { mode: 'mc', trap: '大きい順をまちがえて小さい順にならべない' });
    },
    function () { // T18 [陷阱] 某數裏面共有多少個「10」（如 430 有 43 個 10！）
      var tens = H.ri(24, 68), num = tens * 10;
      return H.mkQ(2, '「' + num + '」の中には「10」が【あわせて】いくつありますか？（百の位も 10 に分けて考えましょう！）',
        tens + ' 一つ', [(tens % 10) + ' 一つ', Math.floor(tens / 10) + ' 一つ', num + ' 一つ'],
        '100 ごとに 10 が 10 個あるので、 ' + num + ' にはあわせて ' + tens + ' 個の 10 があります（十の位の数字 ' + (tens % 10) + '！）。',
        { mode: 'fill', trap: '十の位だけを見て、百の位に含まれる 10 を数え忘れる' });
    },
    function () { // T19 [高階] 50 個一包買滿 320 個最少買幾包（每 50 一數）
      return H.mkQ(3, '（文章題）おりがみは 1 ふくろ 50 枚入りです。先生は児童に配るために 320 枚必要です。少なくとも何ふくろ買う必要がありますか。また、何枚あまりますか。',
        '少なくとも 7 ふくろ買い、30 枚あまる', ['少なくとも 6 ふくろ買い、20 枚あまる', '少なくとも 7 ふくろ買い、20 枚あまる', '少なくとも 8 ふくろ買い、80 枚あまる'],
        '6 ふくろでは 300 枚しかなく足りません。7 ふくろなら 350 枚あるので足りて、350 － 320 ＝ 30 枚あまります！',
        { mode: 'mc', trap: 'ふくろ単位で買うとき、足りなければ 1 ふくろ多く買う必要がある' });
    },
    function () { // T20 [高階] 數字謎題推理三位數
      return H.mkQ(3, '（考えよう）3けたの数をあてましょう：① 偶数である；② 百の位の数字はいちばん大きい1けたの数である；③ 十の位の数字は一の位の数字より 2 大きい；④ 各位の数字をすべてたすと 15 になる。この3けたの数はいくつですか？',
        '942', ['924', '951', '960'],
        '百の位は 9、十の位＋一の位 ＝ 15 － 9 ＝ 6。また十の位は一の位より 2 大きいので、十の位は 4、一の位は 2（偶数）となり、答えは 942 です！',
        { mode: 'mc', trap: '複数の条件から各位の数の組み合わせを推理する' });
    }
  ];

  // =========================================================================
  // 02. MATH-P2-02-ADDSUB3D：三位數加減法（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-02-ADDSUB3D'] = [
    function () { // T01 三位數加法（單次進位）
      var a = H.ri(125, 458), b = H.ri(134, 389), ans = a + b;
      return H.mkQ(1, '計算方法:' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 100)],
        '一の位から位をそろえてたし、くり上げます：' + a + ' ＋ ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 三位數加法（兩次連續進位）
      var a = H.ri(268, 489), b = H.ri(256, 378), ans = a + b;
      return H.mkQ(1, '計算方法:' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(ans - 100), String(ans - 10), String(ans + 10)],
        '一の位が 10 になったら十の位にくり上げ、十の位が 10 になったら百の位にくり上げると ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 三位數減法（單次退位）
      var b = H.ri(124, 348), a = b + H.ri(135, 396), ans = a - b;
      return H.mkQ(1, '計算方法:' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 100)],
        '位をそろえて、くり下げてひきます：' + a + ' － ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 三位數減兩位數（數位對齊！）
      var a = H.ri(215, 585), b = H.ri(38, 89), ans = a - b;
      return H.mkQ(1, '計算方法:' + a + ' － ' + b + ' ＝（一の位どうしをそろえることに気をつけましょう！）',
        String(ans), [String(ans + 10), String(ans - 10), String(a - b * 10 > 0 ? a - b * 10 : ans + 100)],
        '一の位どうし、十の位どうしをそろえます：' + a + ' － ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 整百加減口算
      var a = H.ri(3, 6) * 100, b = H.ri(2, 3) * 100;
      return H.mkQ(1, '計算方法:' + a + ' ＋ ' + b + ' ＝',
        String(a + b), [String(a - b), String((a + b) / 10), String(a + b + 100)],
        (a / 100) + ' 個の 100 たす ' + (b / 100) + ' 個の 100 ＝ ' + ((a + b) / 100) + ' 個の 100 ＝ ' + (a + b) + '。', { mode: 'fill' });
    },
    function () { // T06 兩位數加三位數進位
      var a = H.ri(46, 98), b = H.ri(245, 578), ans = a + b;
      return H.mkQ(1, '計算方法:' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(ans - 10), String(ans + 100), String(a * 10 + b)],
        a + ' ＋ ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 加減互逆驗算
      var a = H.ri(148, 365), b = H.ri(126, 284), sum = a + b;
      return H.mkQ(1, 'いま、 ' + a + ' ＋ ' + b + ' ＝ ' + sum + 'がわかっているとき、 ' + sum + ' － ' + b + ' はいくつですか？',
        String(a), [String(b), String(sum), String(a + 10)],
        'たし算とひき算は逆の計算なので、和から一方のたす数をひくともう一方の数になります： ' + a + '。', { mode: 'fill' });
    },
    function () { // T08 購物合計（兩件玩具／書本）
      var p1 = H.ri(128, 285), p2 = H.ri(115, 248), tot = p1 + p2;
      return H.mkQ(1, 'おもちゃの車は ' + p1 + ' 円、つみきセットは ' + p2 + ' 円です。この2つのおもちゃを買うと、あわせて何円かかりますか？',
        tot + ' ユアン', [Math.abs(p1 - p2) + ' ユアン', (tot - 10) + ' ユアン', (tot + 100) + ' ユアン'],
        p1 + ' ＋ ' + p2 + ' ＝ ' + tot + ' 円です。', { mode: 'fill' });
    },
    function () { // T09 求相差數量（比多少）
      var a = H.ri(345, 580), b = H.ri(168, 289), diff = a - b;
      return H.mkQ(1, '本だなの上のだんに物語の本が ' + a + ' 冊、下のだんに ' + b + ' 冊あります。上のだんは下のだんより何冊多いですか？',
        diff + ' 冊', [(a + b) + ' 冊', (diff + 10) + ' 冊', (diff - 10) + ' 冊'],
        a + ' － ' + b + ' ＝ ' + diff + ' 冊。', { mode: 'fill' });
    },
    function () { // T10 找未知加數（□ ＋ a ＝ b）
      var x = H.ri(125, 295), a = H.ri(140, 280), b = x + a;
      return H.mkQ(1, 'あな埋め：□ ＋ ' + a + ' ＝ ' + b + '、□のマスにどれくらい詰めるべきですか?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '□ ＝ ' + b + ' － ' + a + ' ＝ ' + x + '。', { mode: 'fill' });
    },
    function () { // T11 滿百進位加法（如 365 ＋ 135 ＝ 500）
      var a = H.ri(145, 385), b = 500 - a;
      return H.mkQ(1, '計算方法:' + a + ' ＋ ' + b + ' ＝',
        '500', ['400', '490', '510'],
        '一の位と十の位で続けて 10 になりくり上がって、ちょうど 500 になります。', { mode: 'fill' });
    },
    function () { // T12 三位數減三位數得兩位數（百位相減為 0 不寫！）
      var b = H.ri(325, 465), a = b + H.ri(45, 88), ans = a - b;
      return H.mkQ(1, '計算方法:' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 100), String(ans + 10), String(ans - 10)],
        '百の位をひくと 0 になるので書かなくてよく、答えは2けたの数 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 整百跨位連續退位減法（如 500 － 168！小二必考！）
      var h = H.ri(4, 9) * 100, b = H.ri(124, h - 135), ans = h - b;
      return H.mkQ(2, '計算方法:' + h + ' － ' + b + ' ＝（十の位が 0 なので、百の位から 1 くり下げて 9 にすることに気をつけましょう！）',
        String(ans), [String(ans + 10), String(ans + 100), String(ans - 10)],
        h + ' の一の位がひけないので、百の位から 1 くり下げると十の位は 9、一の位は 10 になります：' + h + ' － ' + b + ' ＝ ' + ans + '。',
        { mode: 'fill', trap: '何百からのくり下げで十の位が 9 になるのを忘れる' });
    },
    function () { // T14 [陷阱] 被減數十位是 0 的跨位退位（如 603 － 248！）
      var a = H.ri(5, 8) * 100 + H.ri(2, 6), b = H.ri(157, 389), ans = a - b;
      return H.mkQ(2, '計算方法:' + a + ' － ' + b + ' ＝（十の位の 0 からのくり下げに気をつけましょう！）',
        String(ans), [String(ans + 10), String(ans + 100), String(ans - 10)],
        '一の位がひけないので十の位から 1 くり下げます（十の位が 0 なので百の位からさらに 1 くり下げて 9 にします）：' + a + ' － ' + b + ' ＝ ' + ans + '。',
        { mode: 'fill', trap: '真ん中の 0 をまたぐくり下げ' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(310, 480), diff = H.ri(65, 135), b = a - diff;
      return H.mkQ(2, p[0] + 'は貯金が ' + a + ' 円で、' + p[1] + '「もっと」' + diff + ' 円です。' + p[1] + 'の貯金は何円ですか？',
        b + ' ユアン', [(a + diff) + ' ユアン', (b + 10) + ' ユアン', (b - 10) + ' ユアン'],
        p[0] + 'のほうが多く、つまり' + p[1] + 'のほうが少ないので、ひき算を使います：' + a + ' － ' + diff + ' ＝ ' + b + ' 円（「多い」を見てもすぐにたし算をしてはいけません！）。',
        { mode: 'fill', trap: '逆説的な比較では強気だが、逆に下落傾向を示している' });
    },
    function () { // T16 [陷阱] 逆向比較（「甲比乙少 X，知甲求乙」）
      var a = H.ri(185, 325), diff = H.ri(78, 145), b = a + diff;
      return H.mkQ(2, '男子は ' + a + ' 人で、女子より' + diff + ' 人「少ない」です。女子は何人ですか？',
        b + ' 人', [(a - diff) + ' 人', (b - 10) + ' 人', (a + b) + ' 人'],
        '男子のほうが少ないので、女子のほうが多くなります。たし算を使います：' + a + ' ＋ ' + diff + ' ＝ ' + b + ' 人（「少ない」を見てもすぐにひき算をしてはいけません！）。',
        { mode: 'fill', trap: '逆比較は頻度は低いが、むしろ増加している' });
    },
    function () { // T17 [陷阱] 找未知減數（a － □ ＝ b）
      var b = H.ri(135, 265), x = H.ri(128, 245), a = b + x;
      return H.mkQ(2, '空欄を埋めてください:' + a + ' － □ ＝ ' + b + '、□のマスにどれくらい詰めるべきですか?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        'ひく数 ＝ ひかれる数 － 差 ＝ ' + a + ' － ' + b + ' ＝ ' + x + '。',
        { mode: 'fill', trap: 'わからないひく数をまちがえてたし算する' });
    },
    function () { // T18 [陷阱] 多餘資訊干擾（只問水果總數卻混入朱古力）
      var apples = H.ri(135, 225), oranges = H.ri(118, 195), chocs = H.ri(80, 140);
      var tot = apples + oranges;
      return H.mkQ(2, 'お店にりんごが ' + apples + ' 個、オレンジが ' + oranges + ' 個、そしてチョコレートが ' + chocs + ' 箱あります。お店には【くだもの】がぜんぶで何個ありますか？',
        tot + ' 一つ', [(tot + chocs) + ' 一つ', (apples + chocs) + ' 一つ', (oranges + chocs) + ' 一つ'],
        'チョコレートはくだものではないので（いらない情報）、くだものの合計 ＝ ' + apples + ' ＋ ' + oranges + ' ＝ ' + tot + ' 個！',
        { mode: 'fill', trap: 'いらない情報のまどわし（チョコレートはくだものではない）' });
    },
    function () { // T19 [高階] 付 500 元買兩件物品找回（列式應用題）
      var p1 = H.ri(165, 215), p2 = H.ri(138, 185), tot = p1 + p2, change = 500 - tot;
      return H.mkQ(3, '（式を書く文章題）お父さんは 500 円を持っていて、 ' + p1 + ' 円の運動ぐつと ' + p2 + ' 円のリュックを買いました。おつりは何円ですか？',
        change + ' ユアン', [tot + ' ユアン', (500 - p1) + ' ユアン', (change + 10) + ' ユアン'],
        '式：500 － ' + p1 + ' － ' + p2 + ' ＝ ' + (500 - p1) + ' － ' + p2 + ' ＝ ' + change + ' 円です。',
        { mode: 'word', trap: '2段階の買い物で続けてひいておつりを求める' });
    },
    function () { // T20 [高階] 兩數之和與其中一數變化（看錯十位求正確答案）
      var a = 246, b = 158, ans = a + b; // 404
      return H.mkQ(3, '（考えよう）けんたさんは「' + a + ' ＋ ' + b + '」を計算するとき、うっかり ' + b + ' の十の位「5」を「8」と見まちがえてしまいました。まちがえて出した答えは、正しい答えよりいくつ大きいですか？',
        '30', ['3', '300', '80'],
        '十の位を 8 － 5 ＝ 3（10 が 3 個ぶん）多く見てしまったので、答えは 30 大きくなります！',
        { mode: 'mc', trap: '十の位を見まちがえたときの差は「いくつ」ではなく「何十」になる' });
    }
  ];

  // =========================================================================
  // 03. MATH-P2-03-MIXEDAS：加減混合計算（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-03-MIXEDAS'] = [
    function () { // T01 三個數連加
      var a = H.ri(115, 245), b = H.ri(108, 225), c = H.ri(105, 195), ans = a + b + c;
      return H.mkQ(1, '計算方法:' + a + ' ＋ ' + b + ' ＋ ' + c + ' ＝',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 100)],
        a + ' ＋ ' + b + ' ＝ ' + (a + b) + 'になり、さらに ' + c + ' もちろん ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 三個數連減
      var a = H.ri(520, 780), b = H.ri(135, 225), c = H.ri(115, 195), ans = a - b - c;
      return H.mkQ(1, '計算方法:' + a + ' － ' + b + ' － ' + c + ' ＝',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        '左から順にひきます：' + a + ' － ' + b + ' ＝ ' + (a - b) + '、さらにひいて ' + c + ' もちろん ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 先加後減
      var a = H.ri(235, 395), b = H.ri(125, 245), c = H.ri(140, 260), ans = a + b - c;
      return H.mkQ(1, '計算方法:' + a + ' ＋ ' + b + ' － ' + c + ' ＝',
        String(ans), [String(ans + 10), String(a + b + c), String(ans - 10)],
        '左から順に：' + a + ' ＋ ' + b + ' ＝ ' + (a + b) + '、さらにひいて ' + c + ' もちろん ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 先減後加
      var a = H.ri(360, 580), b = H.ri(145, 265), c = H.ri(120, 240), ans = a - b + c;
      return H.mkQ(1, '計算方法:' + a + ' － ' + b + ' ＋ ' + c + ' ＝',
        String(ans), [String(a - b - c > 0 ? a - b - c : ans - 50), String(ans + 10), String(a + b + c)],
        '左から順に：' + a + ' － ' + b + ' ＝ ' + (a - b) + 'になり、さらに ' + c + ' もちろん ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 巴士上落客加減混合
      var start = H.ri(32, 58), off = H.ri(12, 24), on = H.ri(15, 28), ans = start - off + on;
      return H.mkQ(1, 'バスに最初に ' + start + ' 人の乗客がいて、停留所で ' + off + ' 人がおりて、さらに ' + on + ' 人が乗りました。今、バスには何人の乗客がいますか？',
        ans + ' 位置', [(start - off - on > 0 ? start - off - on : start) + ' 位置', (start + off + on) + ' 位置', (ans + 2) + ' 位置'],
        start + ' － ' + off + ' ＋ ' + on + ' ＝ ' + ans + ' 位置。', { mode: 'fill' });
    },
    function () { // T06 兩位數湊整連加（先湊 100）
      var a = H.ri(26, 68), c = 100 - a, b = H.ri(35, 85), ans = 100 + b;
      return H.mkQ(1, 'くふうして計算：' + a + ' ＋ ' + b + ' ＋ ' + c + ' ＝',
        String(ans), [String(ans - 10), String(ans + 10), String(ans + 100)],
        'まずきりのよい数にします：' + a + ' ＋ ' + c + ' ＝ 100 として、さらにたす ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 圖書借出再歸還
      var orig = H.ri(240, 420), out = H.ri(65, 125), ret = H.ri(45, 95), ans = orig - out + ret;
      return H.mkQ(1, '図書館に最初に児童向けの物語の本が ' + orig + ' 冊あり、午前に ' + out + ' 冊貸し出し、午後に友だちが ' + ret + ' 冊返しました。今、ぜんぶで何冊ありますか？',
        ans + ' 冊', [(orig - out - ret) + ' 冊', (orig + out + ret) + ' 冊', (ans + 10) + ' 冊'],
        orig + ' － ' + out + ' ＋ ' + ret + ' ＝ ' + ans + ' 冊。', { mode: 'fill' });
    },
    function () { // T08 連減兩次購物餘額
      var tot = 300, p1 = H.ri(68, 128), p2 = H.ri(55, 115), ans = tot - p1 - p2;
      return H.mkQ(1, 'お母さんは 300 円を持っていて、野菜を買うのに ' + p1 + ' 円、くだものを買うのに ' + p2 + ' 円使いました。残りは何円ですか？',
        ans + ' ユアン', [(p1 + p2) + ' ユアン', (tot - p1 + p2) + ' ユアン', (ans + 10) + ' ユアン'],
        '300 － ' + p1 + ' － ' + p2 + ' ＝ ' + ans + ' 円です。', { mode: 'fill' });
    },
    function () { // T09 連加求三個班總人數
      var c1 = H.ri(26, 34), c2 = H.ri(26, 34), c3 = H.ri(26, 34), ans = c1 + c2 + c3;
      return H.mkQ(1, '2年A組は ' + c1 + ' 人、2年B組は ' + c2 + ' 人、2年C組は ' + c3 + ' 人です。2年生のこの3つのクラスには、あわせて何人いますか？',
        ans + ' 人', [(c1 + c2) + ' 人', (ans + 10) + ' 人', (ans - 10) + ' 人'],
        c1 + ' ＋ ' + c2 + ' ＋ ' + c3 + ' ＝ ' + ans + ' 人。', { mode: 'fill' });
    },
    function () { // T10 由左至右順序概念
      return H.mkQ(1, '「120 － 40 ＋ 30」を計算するとき、正しい計算の順番はどれですか？',
        '左から順に：先に 120 － 40 ＝ 80 を計算し、次に 80 ＋ 30 ＝ 110 を計算する',
        ['先に 40 ＋ 30 ＝ 70 を計算し、次に 120 － 70 ＝ 50 を計算する', '先に 120 ＋ 30 ＝ 150 を計算し、40 を引くのを 70 を引くに変える', '後ろの計算がかんたんなほうから先に計算する'],
        'かっこのないたし算とひき算が混ざった式は、「左から順に」計算しなければなりません！後ろの 40＋30 を先に計算すると、まちがった答え 50 になってしまいます。', { mode: 'mc' });
    },
    function () { // T11 賣出再補貨（整百計算）
      var start = 400, sold = H.ri(145, 235), restock = H.ri(120, 210), ans = start - sold + restock;
      return H.mkQ(1, '花屋にバラが 400 本ありました。午前中に ' + sold + ' 本売れて、昼に新しく ' + restock + ' 本届きました。今、花屋にバラは何本ありますか？',
        ans + ' 支店', [(start - sold) + ' 支店', (start + sold - restock) + ' 支店', (ans + 10) + ' 支店'],
        '400 － ' + sold + ' ＋ ' + restock + ' ＝ ' + ans + ' ブランチ。', { mode: 'fill' });
    },
    function () { // T12 兩個小朋友合買後剩餘
      var a = H.ri(65, 95), b = H.ri(55, 85), price = H.ri(85, 115), ans = a + b - price;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + 'はい ' + a + ' 円、' + p[1] + 'はい ' + b + ' 円持っています。2人で ' + price + ' 円のたんじょうびプレゼントを1つ買うと、残りは何円ですか？',
        ans + ' ユアン', [(a + b) + ' ユアン', (a + b + price) + ' ユアン', (ans + 10) + ' ユアン'],
        a + ' ＋ ' + b + ' － ' + price + ' ＝ ' + ans + ' 円です。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 同級加減湊整誤區（a － b ＋ c ≠ a － (b ＋ c)！）
      var a = H.ri(240, 360), b = H.ri(55, 75), c = 100 - b;
      var ans = a - b + c;
      return H.mkQ(2, '計算方法:' + a + ' － ' + b + ' ＋ ' + c + ' ＝（よく出るひっかけ：先に ' + b + ' ＋ ' + c + ' ＝ 100！）',
        String(ans), [String(a - 100), String(a + 100), String(ans + 10)],
        '左から順に計算します：' + a + ' － ' + b + ' ＝ ' + (a - b) + 'になり、さらに ' + c + ' もちろん ' + ans + '（まちがえて先に ' + b + '＋' + c + ' をたすと、まちがった答えの ' + (a - 100) + '！）。',
        { mode: 'fill', trap: 'a－b＋c で、まちがえて b＋c を先にまとめてしまう' });
    },
    function () { // T14 [陷阱] 不夠減需先加再減（交換帶符號搬家！）
      var a = H.ri(45, 78), b = H.ri(110, 145), c = H.ri(135, 185);
      var ans = a + c - b;
      return H.mkQ(2, '計算方法:' + a + ' － ' + b + ' ＋ ' + c + ' ＝（ヒント：「＋' + c + '」を＋の記号ごと前に移して先に計算できます！）',
        String(ans), [String(a + b + c), String(Math.abs(a - b) + c), String(ans + 10)],
        '記号ごと数を動かして計算：' + a + ' ＋ ' + c + ' － ' + b + ' ＝ ' + (a + c) + ' － ' + b + ' ＝ ' + ans + '。',
        { mode: 'fill', trap: '記号ごと動かして計算の順番を変える' });
    },
    function () { // T15 [陷阱] 倒推原來有多少（先減後加反推！）
      var off = H.ri(14, 24), on = H.ri(18, 28), now = H.ri(38, 56);
      var orig = now - on + off;
      return H.mkQ(2, 'バスが停留所に着いて、乗客が ' + off + ' 人おりて、' + on + ' 人乗りました。今、バスの中には全部で ' + now + ' 人います。バスには【もともと】何人の乗客が乗っていましたか？',
        orig + ' 位置', [(now - off + on) + ' 位置', (now + off + on) + ' 位置', (orig + 2) + ' 位置'],
        '逆算してもとに戻す：乗った人数は引き、おりた人数はたし戻します：' + now + ' － ' + on + ' ＋ ' + off + ' ＝ ' + orig + ' 位置!',
        { mode: 'fill', trap: '逆算でもとの人数を求めるときは＋と－が逆になる' });
    },
    function () { // T16 [陷阱] 連減兩數剛好湊整百（500 － 136 － 64）
      var b = H.ri(124, 168), c = 200 - b, a = 500, ans = 300;
      return H.mkQ(2, 'くふうして計算：' + a + ' － ' + b + ' － ' + c + ' ＝',
        String(ans), [String(a - b + c), String(310), String(290)],
        '2つの数を続けて引く ＝ 2つの数の和を引く：500 － (' + b + ' ＋ ' + c + ') ＝ 500 － 200 ＝ 300！',
        { mode: 'fill', trap: '続けて引くときのまとめ方と a－b＋c のちがい' });
    },
    function () { // T17 [陷阱] 連環比較（甲比乙多、丙比甲少）
      var b = H.ri(120, 180), d1 = H.ri(35, 65), d2 = H.ri(25, 55);
      var a = b + d1, c = a - d2;
      return H.mkQ(2, 'Bの箱にビー玉が ' + b + ' こあり、Aの箱はBの箱より ' + d1 + ' こ多く、Cの箱はAの箱より ' + d2 + ' こ少ないです。Cの箱にビー玉は何こありますか？',
        c + ' 穀物', [(b - d2) + ' 穀物', (b + d1 + d2) + ' 穀物', a + ' 穀物'],
        'まずAの箱を求めると ＝ ' + b + ' ＋ ' + d1 + ' ＝ ' + a + ' こ；次にCの箱を求めると ＝ ' + a + ' － ' + d2 + ' ＝ ' + c + ' 穀物。',
        { mode: 'fill', trap: '2段階のくらべ方で、どれを基準にするかよく見る' });
    },
    function () { // T18 [陷阱] 賣掉一半／連減跨百位（400 － 158 － 96）
      var b = H.ri(135, 178), c = H.ri(85, 118), ans = 400 - b - c;
      return H.mkQ(2, '計算しましょう：400 － ' + b + ' － ' + c + ' ＝',
        String(ans), [String(ans + 10), String(ans + 100), String(400 - b + c)],
        '400 － ' + b + ' ＝ ' + (400 - b) + '、さらにひいて ' + c + ' ＝ ' + ans + '。',
        { mode: 'fill', trap: '百の位からのくり下がりがある連続のひき算' });
    },
    function () { // T19 [高階] 比較兩盒合共與第三盒相差（列式應用題）
      var a = H.ri(135, 185), b = H.ri(125, 175), c = H.ri(190, 230), diff = a + b - c;
      return H.mkQ(3, '（式を立てる文章題）1年生は ' + a + ' 人、2年生は ' + b + ' 人、3年生は ' + c + ' 人です。1年生と2年生の合計人数は、3年生より何人多いですか？',
        diff + ' 人', [(a + b) + ' 人', (a + b + c) + ' 人', (diff + 10) + ' 人'],
        '式：' + a + ' ＋ ' + b + ' － ' + c + ' ＝ ' + (a + b) + ' － ' + c + ' ＝ ' + diff + ' 人。',
        { mode: 'word', trap: '2つの組の合計から3つ目の組とのちがいを求める' });
    },
    function () { // T20 [高階] 兩箱互相移動物品求原來相差（經典思維題）
      var move = H.ri(12, 25), diff = move * 2;
      return H.mkQ(3, '（チャレンジ問題）Aのかごには、もともとBのかごよりりんごが多く入っていました。お母さんがAのかごからりんごを ' + move + ' こ取ってBのかごに入れたところ、両方のかごのりんごの数がちょうど同じになりました。Aのかごは【もともと】Bのかごよりりんごが何こ多かったですか？',
        diff + ' 一つ', [move + ' 一つ', (move + 10) + ' 一つ', (move * 4) + ' 一つ'],
        'Aが ' + move + ' こ減ると同時にBが ' + move + ' こ増えるので、2つのかごの差は ' + move + ' ＋ ' + move + ' ＝ ' + diff + ' こ縮まります。よって、もともとの差は ' + diff + ' 個！',
        { mode: 'mc', trap: '多いほうから少ないほうへ移して同じにするとき、もとの差は移した数の2倍' });
    }
  ];

  // =========================================================================
  // 04. MATH-P2-04-MULT：基本乘法與乘法表（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-04-MULT'] = [
    function () { // T01 連加改寫成乘法算式
      var n = H.ri(4, 9), times = H.ri(3, 7);
      var expr = Array(times + 1).join(n + ' ＋ ').slice(0, -3);
      return H.mkQ(1, '同じ数をたす式「' + expr + '」をかけ算の式に書きかえて、答えを求めましょう：',
        n + ' × ' + times + ' ＝ ' + (n * times),
        [n + ' ＋ ' + times + ' ＝ ' + (n + times), n + ' × ' + (times - 1) + ' ＝ ' + (n * (times - 1)), n + ' × ' + (times + 1) + ' ＝ ' + (n * (times + 1))],
        'はい ' + times + ' この ' + n + ' をたすので、式は ' + n + ' × ' + times + ' ＝ ' + (n * times) + '。', { mode: 'mc' });
    },
    function () { // T02 乘數表基本口算（6 至 9 段）
      var a = H.ri(6, 9), b = H.ri(4, 9), ans = a * b;
      return H.mkQ(1, '計算方法:' + a + ' × ' + b + ' ＝',
        String(ans), [String(a + b), String(ans + a), String(ans - b)],
        a + ' × ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 乘數表反推未知因數（□ × a ＝ prod）
      var a = H.ri(4, 9), x = H.ri(3, 9), prod = a * x;
      return H.mkQ(1, '□にあてはまる数を書きましょう：□ × ' + a + ' ＝ ' + prod + '、□のマスにどれくらい詰めるべきですか?',
        String(x), [String(x + 1), String(x - 1), String(prod - a)],
        '九九の ' + a + ' の段を思いだしましょう：' + x + ' × ' + a + ' ＝ ' + prod + '。', { mode: 'fill' });
    },
    function () { // T04 乘法交換律（a × b ＝ b × a）
      var a = H.ri(4, 9), b = H.ri(3, 8);
      while (a === b) b = (b % 8) + 2;
      return H.mkQ(1, '次のうち、「' + a + ' × ' + b + '」と答えが同じになる式はどれですか？',
        b + ' × ' + a, [a + ' ＋ ' + b, (a + 1) + ' × ' + (b - 1), a + ' × ' + (b + 1)],
        'かけ算の交換法則：かけられる数とかける数を入れかえても、積は変わりません（' + a + ' × ' + b + ' ＝ ' + b + ' × ' + a + '）。', { mode: 'mc' });
    },
    function () { // T05 任何數乘 0 都等於 0
      var a = H.ri(5, 9);
      return H.mkQ(1, '計算方法:' + a + ' × 0 ＝',
        '0', [String(a), '1', String(a * 10)],
        '0 この ' + a + ' をたすと 0 になります。どんな数と 0 をかけても答えは 0 です。', { mode: 'fill' });
    },
    function () { // T06 任何數乘 1 都等於原數
      var a = H.ri(4, 9);
      return H.mkQ(1, '計算しましょう：1 × ' + a + ' ＝',
        String(a), ['1', '0', String(a + 1)],
        '1 枚の ' + a + ' は ' + a + '。', { mode: 'fill' });
    },
    function () { // T07 每盒數量 × 盒數（基本生活題）
      var per = H.ri(4, 9), boxes = H.ri(3, 8), tot = per * boxes;
      return H.mkQ(1, 'エッグタルトが1箱に ' + per + ' こ入っています。お母さんが ' + boxes + ' 箱買いました。エッグタルトは全部で何こありますか？',
        tot + ' 一つ', [(per + boxes) + ' 一つ', (tot + per) + ' 一つ', (tot - boxes) + ' 一つ'],
        per + ' × ' + boxes + ' ＝ ' + tot + ' 一つ。', { mode: 'fill' });
    },
    function () { // T08 動物腳數計算（每隻 4 條腿／每隻昆蟲 6 條腿）
      var isBug = H.ri(0, 1) === 1, legs = isBug ? 6 : 4, n = H.ri(5, 9);
      var ani = isBug ? 'アリ（1ぴきにつき足が 6 本）' : '子犬（1ぴきにつき足が 4 本）';
      return H.mkQ(1, '草原に ' + n + ' 個' + ani + 'います。足は合わせて何本ありますか？',
        (legs * n) + ' 本', [(legs + n) + ' 本', (legs * (n + 1)) + ' 本', (legs * (n - 1)) + ' 本'],
        legs + ' × ' + n + ' ＝ ' + (legs * n) + ' 本。', { mode: 'fill' });
    },
    function () { // T09 一星期 7 天乘法
      var weeks = H.ri(3, 8), days = weeks * 7;
      return H.mkQ(1, weeks + ' 週間は全部で何日ありますか？',
        days + ' 日', [(weeks * 5) + ' 日', (weeks + 7) + ' 日', (days + 7) + ' 日'],
        '1週間 ＝ 7日なので、' + weeks + ' × 7 ＝ ' + days + ' 日です。', { mode: 'fill' });
    },
    function () { // T10 10 的乘法
      var n = H.ri(3, 9);
      return H.mkQ(1, 'シール帳1さつにシールを 10 枚はることができます。' + n + ' さつのシール帳には、合わせて何枚のシールをはることができますか？',
        (n * 10) + ' 張', [(n + 10) + ' 張', (n * 5) + ' 張', (n * 10 + 10) + ' 張'],
        '10 × ' + n + ' ＝ ' + (n * 10) + ' チャン。', { mode: 'fill' });
    },
    function () { // T11 求某數的幾倍
      var base = H.ri(4, 9), k = H.ri(3, 8), ans = base * k;
      return H.mkQ(1, '赤い玉が ' + base + ' こあります。青い玉の数は赤い玉の ' + k + ' 倍です。青い玉は何こありますか？',
        ans + ' 穀物', [(base + k) + ' 穀物', (ans + base) + ' 穀物', (ans - k) + ' 穀物'],
        base + ' × ' + k + ' ＝ ' + ans + ' 穀物。', { mode: 'fill' });
    },
    function () { // T12 排隊陣列（行 × 列）
      var r = H.ri(4, 8), c = H.ri(5, 9), tot = r * c;
      return H.mkQ(1, '朝礼で児童が ' + r + ' 列に並びました。1列に ' + c + ' 人ずついるとき、児童は全部で何人いますか？',
        tot + ' 人', [(r + c) + ' 人', (tot + r) + ' 人', (tot - c) + ' 人'],
        c + ' × ' + r + ' ＝ ' + tot + ' 人。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 7 × 5 ＋ 7 ＝ 7 × □（乘數表拆併概念！）
      var a = H.ri(6, 9), b = H.ri(4, 7);
      return H.mkQ(2, '「' + a + ' × ' + b + ' ＋ ' + a + '」は「' + a + ' × □」と同じです。□ にあてはまる数はいくつですか？',
        String(b + 1), [String(b), String(a + b), String(b + 2)],
        b + ' この ' + a + ' にさらに 1 つ分の ' + a + 'をたすと、合わせて ' + (b + 1) + ' この ' + a + 'になり、つまり ' + a + ' × ' + (b + 1) + '！',
        { mode: 'fill', trap: 'かけ算の意味：1つ分増やすとかける数が1増える' });
    },
    function () { // T14 [陷阱] 比較 0 × 8 與 0 ＋ 8！
      var n = H.ri(5, 9);
      return H.mkQ(2, '「0 × ' + n + '」と「0 ＋ ' + n + '」をくらべると、どちらの答えが大きいですか？',
        '0 ＋ ' + n + ' のほうが大きい', ['0 × ' + n + ' のほうが大きい', 'どちらも同じ', 'どちらも 0'],
        '0 × ' + n + ' ＝ 0 ですが、0 ＋ ' + n + ' ＝ ' + n + 'なので、0 ＋ ' + n + ' のほうが大きいです！',
        { mode: 'mc', trap: '0にどんな数をかけても0、0にどんな数をたしても元の数のまま' });
    },
    function () { // T15 [陷阱] 隱藏數量「主角和 N 位朋友」（漏加主角 1 人！）
      var name = H.pick(H.NAMES), friends = H.ri(3, 6), each = H.ri(4, 8);
      var people = friends + 1, tot = people * each;
      return H.mkQ(2, name + 'と ' + friends + ' 人の友だちが、それぞれ ' + each + ' この魚だんごを買いました。みんなで合わせて何こ買いましたか？',
        tot + ' 穀物', [(friends * each) + ' 穀物', (each + friends) + ' 穀物', (tot + each) + ' 穀物'],
        '合計人数 ＝ ' + name + '（1人）＋ ' + friends + ' 人の友だち ＝ ' + people + ' 人！合わせて買った数は ' + each + ' × ' + people + ' ＝ ' + tot + ' 穀物。',
        { mode: 'fill', trap: '主人公と N 人の友だち（主人公を数え忘れるひっかけ）' });
    },
    function () { // T16 [陷阱] 「一對／一雙」＝ 2 隻（如 7 對波鞋共有幾隻）
      var pairs = H.ri(5, 9), tot = pairs * 2;
      return H.mkQ(2, 'くつ箱の中にスニーカーが ' + pairs + ' 足入っています。くつ箱の中にはスニーカーが全部で【片方ずつ数えていくつ】ありますか？',
        tot + ' 個', [pairs + ' 個', (pairs + 2) + ' 個', (pairs * 4) + ' 個'],
        '1足 ＝ 2つ、' + pairs + ' 足 ＝ 2 × ' + pairs + ' ＝ ' + tot + ' 個です！',
        { mode: 'fill', trap: '隠れた数量（1足 ＝ 2つ）' });
    },
    function () { // T17 [陷阱] 乘加混合（買幾件再多 1 件／付 50 元找回）
      var p = H.ri(6, 9), q = H.ri(4, 6), paid = 60, change = paid - p * q;
      return H.mkQ(2, 'ペン1本が ' + p + ' 円です。けんたさんは ' + q + ' 本買って 60 円出しました。おつりは何円ですか？',
        change + ' ユアン', [(p * q) + ' ユアン', (paid - p) + ' ユアン', (change + p) + ' ユアン'],
        '合計金額 ＝ ' + p + ' × ' + q + ' ＝ ' + (p * q) + ' 円；おつり ＝ 60 － ' + (p * q) + ' ＝ ' + change + ' 円（合計金額をそのまま答えないように！）。',
        { mode: 'fill', trap: 'かけ算のあと、出したお金から引いておつりを求めるのを忘れる' });
    },
    function () { // T18 [陷阱] 隱藏數量「半打＝6」
      var p = H.ri(4, 9), tot = p * 6;
      return H.mkQ(2, 'メロンパンが1こ ' + p + ' 円で売られています。お父さんがメロンパンを「半ダース」買うと、全部で何円払いますか？',
        tot + ' ユアン', [(p * 12) + ' ユアン', (p * 5) + ' ユアン', (p + 6) + ' ユアン'],
        '半ダース ＝ 6こ、全部で払うお金は ' + p + ' × 6 ＝ ' + tot + ' 円です。',
        { mode: 'fill', trap: '隠れた数量（半ダース＝6）' });
    },
    function () { // T19 [高階] 植樹間隔問題（排成一行 6 棵樹，只有 5 個間隔！）
      var trees = H.ri(5, 8), gap = H.ri(4, 7), dist = (trees - 1) * gap;
      return H.mkQ(3, '（チャレンジ問題）校門の前のまっすぐな道に木が ' + trees + ' 本植えられていて、となり合う木と木の間は ' + gap + ' mはなれています。1本目の木から最後の木（ ' + trees + ' 本目）までは何mはなれていますか？（間の数に気をつけよう！）',
        dist + ' m', [(trees * gap) + ' m', ((trees + 1) * gap) + ' m', (trees + gap) + ' m'],
        trees + ' 本の木の間には (' + trees + ' － 1) ＝ ' + (trees - 1) + ' か所の「間」しかありません！きょり ＝ ' + gap + ' × ' + (trees - 1) + ' ＝ ' + dist + ' m（直接かけないこと： ' + trees + '！）。',
        { mode: 'word', trap: '植木算：間の数 ＝ 木の本数 － 1' });
    },
    function () { // T20 [高階] 乘積相等的兩組不同口訣（如 2×6 ＝ 3×4 ＝ 12）
      var pack = H.pick([
        [12, '2 × 6 と 3 × 4', '2 × 5 と 3 × 4', '2 × 6 と 3 × 5', '2 × 7 と 3 × 4'],
        [18, '2 × 9 と 3 × 6', '2 × 8 と 3 × 6', '2 × 9 と 4 × 5', '3 × 5 と 2 × 9'],
        [24, '3 × 8 と 4 × 6', '3 × 7 と 4 × 6', '3 × 8 と 4 × 5', '4 × 7 と 3 × 8']
      ]);
      return H.mkQ(3, '（チャレンジ問題）次のうち、どちらのかけ算の積も「' + pack[0] + '」？',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[1] + ' の積も同じく ' + pack[0] + '。',
        { mode: 'mc', trap: '積が同じ異なる九九のペア' });
    }
  ];

  // =========================================================================
  // 05. MATH-P2-05-DIV1：基本除法（一）：整除與乘除互逆（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-05-DIV1'] = [
    function () { // T01 基本整除口算
      var d = H.ri(3, 9), q = H.ri(3, 9), n = d * q;
      return H.mkQ(1, '計算方法:' + n + ' ÷ ' + d + ' ＝',
        String(q), [String(q + 1), String(q - 1), String(n - d)],
        '九九を思い出そう：' + d + ' × ' + q + ' ＝ ' + n + '、だから商は ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 均分概念（把 N 個平均分給 k 人）
      var d = H.ri(3, 8), q = H.ri(4, 9), n = d * q;
      return H.mkQ(1, '取ってみろ ' + n + ' 個のアメを ' + d + ' 人で同じ数ずつ分けると、1人何個になりますか？',
        q + ' 穀物', [(q + 1) + ' 穀物', (n - d) + ' 穀物', (q - 1) + ' 穀物'],
        n + ' ÷ ' + d + ' ＝ ' + q + ' 穀物。', { mode: 'fill' });
    },
    function () { // T03 包含概念（每 k 個裝一袋，可裝幾袋）
      var per = H.ri(4, 9), bags = H.ri(3, 8), tot = per * bags;
      return H.mkQ(1, 'はい ' + tot + ' 個のりんごを、 ' + per + ' 個ずつふくろに入れると、ちょうど何ふくろできますか？',
        bags + ' ふくろ', [per + ' ふくろ', (bags + 1) + ' ふくろ', (tot - per) + ' ふくろ'],
        tot + ' ÷ ' + per + ' ＝ ' + bags + ' ふくろ。', { mode: 'fill' });
    },
    function () { // T04 乘除互逆寫出對應除法
      var a = H.ri(4, 9), b = H.ri(3, 8);
      while (a === b) b = (b % 8) + 2;
      var prod = a * b;
      return H.mkQ(1, 'かけ算の式「' + a + ' × ' + b + ' ＝ ' + prod + '」から、どのわり算の式が作れますか？',
        prod + ' ÷ ' + a + ' ＝ ' + b,
        [a + ' ÷ ' + b + ' ＝ ' + prod, prod + ' ÷ ' + a + ' ＝ ' + a, b + ' ÷ ' + a + ' ＝ ' + prod],
        '積を片方の数でわると、もう片方の数になります：' + prod + ' ÷ ' + a + ' ＝ ' + b + '。', { mode: 'mc' });
    },
    function () { // T05 辨認被除數、除數與商
      var d = H.ri(4, 8), q = H.ri(3, 7), n = d * q;
      return H.mkQ(1, 'わり算の式「' + n + ' ÷ ' + d + ' ＝ ' + q + '」で、わる数と商はそれぞれいくつですか？',
        'わる数は ' + d + '、商は ' + q,
        ['わる数は ' + n + '、商は ' + d, 'わる数は ' + q + '、商は ' + d, 'わる数は ' + d + '、商は ' + n],
        n + ' がわられる数、' + d + ' がわる数、' + q + ' が商です。', { mode: 'mc' });
    },
    function () { // T06 任何非零數除以自己等於 1
      var a = H.ri(4, 9);
      return H.mkQ(1, '計算方法:' + a + ' ÷ ' + a + ' ＝',
        '1', ['0', String(a), String(a * a)],
        '取ってみろ ' + a + ' 個の品物を ' + a + ' 人で同じ数ずつ分けると、1人 1 個になります！', { mode: 'fill' });
    },
    function () { // T07 任何數除以 1 等於自己
      var a = H.ri(5, 9);
      return H.mkQ(1, '計算方法:' + a + ' ÷ 1 ＝',
        String(a), ['1', '0', String(a - 1)],
        'どんな数も 1 でわるともとの数のままです ' + a + '。', { mode: 'fill' });
    },
    function () { // T08 0 除以非零數等於 0
      var d = H.ri(3, 9);
      return H.mkQ(1, '計算しましょう：0 ÷ ' + d + ' ＝',
        '0', [String(d), '1', String(d - 1)],
        '空のお皿にある 0 個のアメを ' + d + ' 人で分けても1人 0 個です。', { mode: 'fill' });
    },
    function () { // T09 求單價（總價 ÷ 件數）
      var q = H.ri(3, 8), p = H.ri(4, 9), tot = q * p;
      return H.mkQ(1, '同じボールペンを ' + q + ' 本買って合計 ' + tot + ' 円払いました。1本あたり何円ですか？',
        p + ' ユアン', [(p + 1) + ' ユアン', (tot - q) + ' ユアン', (p - 1) + ' ユアン'],
        tot + ' ÷ ' + q + ' ＝ ' + p + ' 円です。', { mode: 'fill' });
    },
    function () { // T10 連減幾次剛好減完變 0
      var d = H.ri(4, 9), q = H.ri(4, 8), n = d * q;
      return H.mkQ(1, 'もとの数 ' + n + ' から ' + d + 'を続けてひくと、何回ひけばちょうど 0 になりますか？',
        q + ' 回', [d + ' 回', (q + 1) + ' 回', (n - d) + ' 回'],
        'わり算は同じ数をくり返しひく計算を簡単にしたものです：' + n + ' ÷ ' + d + ' ＝ ' + q + ' 回。', { mode: 'fill' });
    },
    function () { // T11 求倍數（甲是乙的幾倍）
      var b = H.ri(3, 8), k = H.ri(3, 8), a = b * k;
      return H.mkQ(1, 'かごの中に ' + a + ' オレンジと ' + b + ' 個のりんごがあり、オレンジの数はりんごの何倍ですか？',
        k + ' 倍', [(a - b) + ' 倍', (k + 1) + ' 倍', b + ' 倍'],
        a + ' ÷ ' + b + ' ＝ ' + k + ' 倍。', { mode: 'fill' });
    },
    function () { // T12 每星期 7 天求幾星期
      var w = H.ri(3, 9), days = w * 7;
      return H.mkQ(1, days + ' 日は何週間ですか？',
        w + ' 週間', [(w + 1) + ' 週間', (days - 7) + ' 週間', (w - 1) + ' 週間'],
        days + ' ÷ 7 ＝ ' + w + ' 週間。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 未知被除數（□ ÷ a ＝ b）
      var a = H.ri(4, 9), b = H.ri(4, 9), x = a * b;
      return H.mkQ(2, 'あなうめ：□ ÷ ' + a + ' ＝ ' + b + 'のとき、□ にあてはまる数はいくつですか？（わり算を使わないように注意！）',
        String(x), [String(a + b), String(Math.abs(a - b) || 2), String(x + a)],
        'わられる数 ＝ わる数 × 商 ＝ ' + a + ' × ' + b + ' ＝ ' + x + '。',
        { mode: 'fill', trap: 'わられる数を求めるときはかけ算を使う' });
    },
    function () { // T14 [陷阱] 未知除數（a ÷ □ ＝ b）
      var x = H.ri(3, 9), b = H.ri(4, 9), a = x * b;
      return H.mkQ(2, '空欄を埋めてください:' + a + ' ÷ □ ＝ ' + b + '、□のマスにどれくらい詰めるべきですか?',
        String(x), [String(a - b), String(x + 1), String(b)],
        'わる数 ＝ わられる数 ÷ 商 ＝ ' + a + ' ÷ ' + b + ' ＝ ' + x + '。',
        { mode: 'fill', trap: 'わからないわる数を求めるときにひき算やかけ算を誤って使ってしまう' });
    },
    function () { // T15 [陷阱] 隱藏人數「主角和 N 位朋友平分」！（漏計主角 1 人！）
      var name = H.pick(H.NAMES), friends = H.ri(3, 6), people = friends + 1, each = H.ri(4, 9), tot = people * each;
      return H.mkQ(2, name + 'と ' + friends + ' 人の友だちで同じ数ずつ ' + tot + ' 枚のシールを分けます。1人何枚になりますか？',
        each + ' 張', [Math.round(tot / friends) + ' 張', (each + 1) + ' 張', (tot - friends) + ' 張'],
        '全部で ' + name + '（1人）＋ ' + friends + ' 人の友だち ＝ ' + people + ' 人います！1人分は ' + tot + ' ÷ ' + people + ' ＝ ' + each + ' チャン。',
        { mode: 'fill', trap: '主人公と N 人の友だちで同じ数ずつ分ける（わる数は N＋1）' });
    },
    function () { // T16 [陷阱] 逆向倍數（甲是乙的 k 倍，知甲求乙）
      var k = H.ri(3, 8), b = H.ri(4, 9), a = k * b;
      return H.mkQ(2, '物語の本が ' + a + ' 冊あります。物語の本の数はまんがの本の ' + k + ' 倍です。まんがの本は何冊ありますか？',
        b + ' 冊', [(a - k) + ' 冊', (a + k) + ' 冊', (b + 1) + ' 冊'],
        '物語の本が多くてまんがの本が少ないので、まんがの本を求めるにはわり算を使います：' + a + ' ÷ ' + k + ' ＝ ' + b + ' 冊（「倍」を見てもかけ算とまちがえないように！）。',
        { mode: 'fill', trap: '逆算の倍数問題で誤ってかけ算を使ってしまう' });
    },
    function () { // T17 [陷阱] 0 不能作除數概念
      return H.mkQ(2, '次のうち、「式として成り立ち、答えが 0 になる」のはどれですか？',
        '0 ÷ 6', ['6 ÷ 0', '6 ÷ 6', '6 － 0'],
        '0 はわられる数にはなれますが（0 ÷ 6 ＝ 0）、わる数には絶対になれません（6 ÷ 0 は成り立ちません）！',
        { mode: 'mc', trap: '0 でわることはできない' });
    },
    function () { // T18 [陷阱] 繩子對摺兩次變成 4 等份！
      var len = H.pick([20, 24, 28, 32, 36]), ans = len / 4;
      return H.mkQ(2, '長さ ' + len + ' cm のリボンを半分に折り、さらに半分に折って（合計2回折って）切ると、1本分の長さは何 cm になりますか？',
        ans + ' センチメートル', [(len / 2) + ' センチメートル', (len - 2) + ' センチメートル', (ans + 2) + ' センチメートル'],
        '1回折ると2本分、2回折ると 2 × 2 ＝ 4 本分になります！1本分の長さは ' + len + ' ÷ 4 ＝ ' + ans + ' cm です（2 でわるのではありません！）。',
        { mode: 'fill', trap: '2回折ると2本分ではなく4本分になる' });
    },
    function () { // T19 [高階] 先加總再平分（列式應用題）
      var d = H.ri(4, 7), each = H.ri(5, 9), tot = d * each;
      var a = H.ri(10, tot - 10), b = tot - a;
      return H.mkQ(3, '（式をつくる文章問題）先生は赤いりんごを ' + a + ' 個と青いりんごを ' + b + ' 個持っています。すべてのりんごを同じ数ずつ ' + d + ' 枚のお皿に分けると、1皿に何個のりんごが入りますか？',
        each + ' 一つ', [tot + ' 一つ', (each + 1) + ' 一つ', (each - 1) + ' 一つ'],
        '合計 ＝ ' + a + ' ＋ ' + b + ' ＝ ' + tot + ' 個；1皿 ＝ ' + tot + ' ÷ ' + d + ' ＝ ' + each + ' 一つ。',
        { mode: 'word', trap: '2段階の文章問題：まず合計してから同じ数ずつ分ける' });
    },
    function () { // T20 [高階] 剪繩子刀數 vs 段數（剪 3 刀變 4 段！）
      var cuts = 3, segs = cuts + 1, each = H.ri(4, 9), tot = segs * each;
      return H.mkQ(3, '（チャレンジ問題）長さ ' + tot + ' cm の木のぼうを等間隔に「 ' + cuts + ' 回切る」と、できた1本分の長さは何 cm になりますか？（注意： ' + cuts + ' 回切ると何本に分かれますか？）',
        each + ' センチメートル', [Math.round(tot / cuts) + ' センチメートル', (each + 1) + ' センチメートル', (tot - cuts) + ' センチメートル'],
        '木を ' + cuts + ' 回切ると ' + cuts + ' ＋ 1 ＝ ' + segs + ' 本に分かれます！1本分の長さは ' + tot + ' ÷ ' + segs + ' ＝ ' + each + ' cm です（注意：わってはいけない数 ＝ ' + cuts + '！）。',
        { mode: 'word', trap: '木を切るときの本数 ＝ 切った回数 ＋ 1' });
    }
  ];

  // =========================================================================
  // 06. MATH-P2-06-DIV2：有餘數的除法（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-06-DIV2'] = [
    function () { // T01 基本有餘數除法
      var d = H.ri(4, 9), q = H.ri(3, 8), r = H.ri(1, d - 1), n = d * q + r;
      return H.mkQ(1, '計算方法:' + n + ' ÷ ' + d + ' ＝（商とあまりを書こう）',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), (q + 1) + ' … ' + r, q + ' … ' + (r === 1 ? 2 : r - 1)],
        d + ' × ' + q + ' ＝ ' + (d * q) + '、あまり ' + n + ' － ' + (d * q) + ' ＝ ' + r + '（' + r + ' ＜ ' + d + '）。', { mode: 'fill' });
    },
    function () { // T02 餘數必小於除數（求最大餘數）
      var d = H.ri(4, 9);
      return H.mkQ(1, 'あまりのあるわり算の式「□ ÷ ' + d + ' ＝ 6 … ★」で、あまり ★ は最大でいくつになりますか？',
        String(d - 1), [String(d), String(d + 1), '1'],
        'あまりはわる数より小さくなければならないので、最大のあまり ＝ ' + d + ' － 1 ＝ ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T03 辨別哪道有餘數除法算錯了（餘數大於或等於除數！）
      var d = 6;
      return H.mkQ(1, '次のあまりのあるわり算の式のうち、【まちがっている】のはどれですか？',
        '31 ÷ 6 ＝ 4 … 7', ['31 ÷ 6 ＝ 5 … 1', '29 ÷ 6 ＝ 4 … 5', '25 ÷ 6 ＝ 4 … 1'],
        '31 ÷ 6 ＝ 4 … 7 では、あまりの 7 がわる数の 6 より大きいので、商が小さすぎます（正しくは商 5、あまり 1）！', { mode: 'mc' });
    },
    function () { // T04 均分問餘下幾個
      var d = H.ri(4, 8), q = H.ri(4, 8), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, '取ってみろ ' + n + ' 個のビー玉を ' + d + ' 人の子どもに同じ数ずつ分けると、1人 ' + q + ' 個ずつ配ったあと、何個あまりますか？',
        r + ' 穀物', [q + ' 穀物', (d - r) + ' 穀物', (r + 1) + ' 穀物'],
        n + ' ÷ ' + d + ' ＝ ' + q + ' … ' + r + '、あまりは ' + r + ' 穀物。', { mode: 'fill' });
    },
    function () { // T05 裝袋問可裝滿幾袋、餘幾個
      var per = H.ri(5, 9), q = H.ri(4, 8), r = H.ri(1, per - 1), n = per * q + r;
      return H.mkQ(1, 'はい ' + n + ' 個のオレンジを、 ' + per + ' 個ずつふくろに入れると、最大で何ふくろいっぱいになりますか？また、何個あまりますか？',
        q + ' ふくろ、あまり ' + r + ' 一つ', [r + ' ふくろ、あまり ' + q + ' 一つ', (q + 1) + ' ふくろ、あまり 0 個', (q - 1) + ' ふくろ、あまり ' + (r + per) + ' 一つ'],
        n + ' ÷ ' + per + ' ＝ ' + q + '（ふくろ）… ' + r + '（個）。', { mode: 'mc' });
    },
    function () { // T06 驗算求被除數（除數 × 商 ＋ 餘數）
      var d = H.ri(4, 9), q = H.ri(4, 8), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'ある数 ÷ ' + d + '、商は ' + q + '、あまりは ' + r + 'です。この数はいくつですか？',
        String(n), [String(d * q), String(d * q - r), String(d * (q + 1))],
        'わられる数 ＝ ' + d + ' × ' + q + ' ＋ ' + r + ' ＝ ' + (d * q) + ' ＋ ' + r + ' ＝ ' + n + '。', { mode: 'fill' });
    },
    function () { // T07 一星期 7 天換算幾星期餘幾天
      var w = H.ri(3, 6), r = H.ri(2, 6), days = w * 7 + r;
      return H.mkQ(1, days + ' 日は何週間と何日ですか？',
        w + ' 週間と ' + r + ' 日', [(w + 1) + ' 週間と ' + r + ' 日', r + ' 週間と ' + w + ' 日', w + ' 週間と ' + (7 - r) + ' 日'],
        days + ' ÷ 7 ＝ ' + w + ' … ' + r + '。', { mode: 'mc' });
    },
    function () { // T08 判斷哪個數除以某數沒有餘數
      var d = H.pick([6, 7, 8, 9]), good = d * H.ri(4, 8);
      return H.mkQ(1, '次のうち、 ' + d + ' でわったとき「あまりがない（わり切れる）」のはどれですか？',
        String(good), [String(good + 1), String(good + 3), String(good - 2)],
        good + ' ÷ ' + d + ' ＝ ' + (good / d) + 'で、ちょうどあまりなくわり切れます。', { mode: 'mc' });
    },
    function () { // T09 除數的最小值（已知餘數是 r，除數最少是 r ＋ 1）
      var r = H.ri(4, 7);
      return H.mkQ(1, '「□ ÷ ▲ ＝ 5 … ' + r + '」で、わる数 ▲ は【最小で】いくつですか？',
        String(r + 1), [String(r), String(r - 1), '1'],
        'わる数はあまりの ' + r + 'より大きくなければならないので、わる数は最小で ' + r + ' ＋ 1 ＝ ' + (r + 1) + '！', { mode: 'fill' });
    },
    function () { // T10 雙數與單數除以 2 的餘數
      var odd = H.ri(11, 39) * 2 + 1;
      return H.mkQ(1, 'どんな「奇数」（たとえば ' + odd + '）を 2 でわると、あまりは必ずいくつになりますか？',
        '1', ['0', '2', '3'],
        '偶数を 2 でわるとあまりは 0、奇数を 2 でわるとあまりは必ず 1 になります。', { mode: 'mc' });
    },
    function () { // T11 括號最大填幾（□ × d ＜ n）
      var d = H.ri(5, 9), q = H.ri(4, 8), n = d * q + H.ri(1, d - 1);
      return H.mkQ(1, '「□ × ' + d + ' ＜ ' + n + '」が成り立つとき、□ に入る最大の整数はいくつですか？',
        String(q), [String(q + 1), String(q - 1), String(d)],
        q + ' × ' + d + ' ＝ ' + (d * q) + ' ＜ ' + n + '、一方 ' + (q + 1) + ' × ' + d + ' ＝ ' + (d * (q + 1)) + ' ＞ ' + n + 'なので、最大で ' + q + '。', { mode: 'fill' });
    },
    function () { // T12 買貼紙最多買幾張、餘幾元
      var p = H.ri(6, 9), q = H.ri(4, 7), r = H.ri(2, p - 1), money = p * q + r;
      return H.mkQ(1, '1枚 ' + p + ' 円のシールがあります。さくらは ' + money + ' 円持っています。最大で何枚買えますか？また、何円あまりますか？',
        q + ' 枚、あまり ' + r + ' ユアン', [(q + 1) + ' 枚、あまり 0 円', r + ' 枚、あまり ' + q + ' ユアン', q + ' 枚、あまり ' + (p - r) + ' ユアン'],
        money + ' ÷ ' + p + ' ＝ ' + q + '（枚）… ' + r + '（円）。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 進一法（「最少需要」多少架車／張枱！）
      var cap = H.ri(4, 7), full = H.ri(4, 8), r = H.ri(1, cap - 1), people = cap * full + r;
      return H.mkQ(2, 'はい ' + people + ' 人の子どもがタクシーに乗って公園へ行きます。タクシー1台に最大 ' + cap + ' 人乗れます。タクシーは少なくとも何台必要ですか？',
        (full + 1) + ' 台', [full + ' 台', (full + 2) + ' 台', r + ' 台'],
        people + ' ÷ ' + cap + ' ＝ ' + full + '（台）… ' + r + '（人）；あまった ' + r + ' 人ももう 1 台に乗る必要があるので（切り上げ）、少なくとも ' + (full + 1) + ' 台必要です！',
        { mode: 'fill', trap: 'あまりの切り上げ（少なくとも必要な数）' });
    },
    function () { // T14 [陷阱] 去尾法（「最多可買／可紮」）
      var need = H.ri(5, 8), q = H.ri(4, 8), r = H.ri(2, need - 1), tot = need * q + r;
      return H.mkQ(2, 'それぞれ ' + need + ' 本の花で1つの花束を作ります。花屋さんに ' + tot + ' 本の花があります。最大で何束の花束が作れますか？',
        q + ' 束', [(q + 1) + ' 束', r + ' 束', (q - 1) + ' 束'],
        tot + ' ÷ ' + need + ' ＝ ' + q + '（束）あまり ' + r + '（本）；あまった ' + r + ' 本では1束に足りないので（切り捨て）、最大 ' + q + ' 束です！',
        { mode: 'fill', trap: 'あまりの切り捨て（最大で作れる数）' });
    },
    function () { // T15 [陷阱] 最少加多少個才剛好分完沒有餘數（除數 － 餘數！）
      var d = H.ri(5, 8), q = H.ri(4, 7), r = H.ri(1, d - 2), tot = d * q + r, add = d - r;
      return H.mkQ(2, '先生は ' + tot + ' 個のあめを持っていて、 ' + d + ' 人の友だちにあまりなく同じ数ずつ配りたいです。先生は少なくともあと何個「買い足す」必要がありますか？',
        add + ' 穀物', [r + ' 穀物', d + ' 穀物', (add + d) + ' 穀物'],
        tot + ' ÷ ' + d + ' ＝ ' + q + ' … ' + r + '；すでにあまりが ' + r + ' 個あるので、あと ' + d + ' － ' + r + ' ＝ ' + add + ' 個買い足せばちょうどもう1回分全員に配れます！',
        { mode: 'fill', trap: 'あまりを補う（わる数ひくあまり）' });
    },
    function () { // T16 [陷阱] 最少拿走多少個才剛好分完（等於餘數 r！）
      var d = H.ri(5, 9), q = H.ri(4, 8), r = H.ri(2, d - 1), tot = d * q + r;
      return H.mkQ(2, '箱の中 ' + tot + ' 枚のクッキーを、 ' + d + ' 枚ずつ1袋に入れます。残りをちょうどあまりなく袋に詰めるには、少なくとも何枚「取り除く」必要がありますか？',
        r + ' ブロック', [(d - r) + ' ブロック', q + ' ブロック', d + ' ブロック'],
        tot + ' ÷ ' + d + ' ＝ ' + q + ' … ' + r + '；あまった ' + r + ' 枚を取り除けばちょうどわり切れます！',
        { mode: 'fill', trap: '取り除く（あまり）と買い足す（わる数－あまり）の区別' });
    },
    function () { // T17 [陷阱] 同時求「最大被除數」（餘數取 d－1！）
      var d = H.ri(5, 8), q = H.ri(4, 7), maxR = d - 1, maxN = d * q + maxR;
      return H.mkQ(2, '「□ ÷ ' + d + ' ＝ ' + q + ' あまり ★」のとき、わられる数 □ は【最大】いくつにできますか？',
        String(maxN), [String(d * q), String(d * q + 1), String(d * q + d)],
        'わられる数を最大にするには、あまりを最大の (' + d + ' － 1) ＝ ' + maxR + '：□ ＝ ' + d + ' × ' + q + ' ＋ ' + maxR + ' ＝ ' + maxN + '！',
        { mode: 'fill', trap: '最大のわられる数にするには最大のあまり d－1 を使う' });
    },
    function () { // T18 [陷阱] 週期規律彩旗（紅、黃、藍、綠 4 色循環，第 N 面是甚麼色！）
      var colors = ['赤色', '黄色', '青色', '緑色'];
      var n = H.pick([17, 18, 19, 22, 23, 25, 26]);
      var r = n % 4;
      var ans = colors[r === 0 ? 3 : r - 1];
      return H.mkQ(2, '講堂の旗が「赤、黄、青、緑、赤、黄、青、緑…」の4色のじゅん番でくり返し並んでいます。 ' + n + ' 番目の旗は何色ですか？',
        ans, colors.filter(function (c) { return c !== ans; }),
        '4枚を1グループにすると：' + n + ' ÷ 4 ＝ ' + Math.floor(n / 4) + ' グループあまり ' + r + ' 枚、あまり ' + r + ' は各グループの ' + (r || 4) + ' 番目の色にあたるので――' + ans + '！',
        { mode: 'mc', trap: '周期算であまりから位置を求める' });
    },
    function () { // T19 [高階] 週期剛好整除（餘數為 0 代表該組最後一個！）
      var colors = ['赤い玉', '黄色い玉', '青い玉', '白い玉', '緑の玉'];
      var n = H.pick([20, 25, 30, 35]);
      return H.mkQ(3, '（考える問題）ブレスレットが「赤、黄、青、白、緑」の5個を1組としてくり返し通されています。 ' + n + ' 番目は何色の玉ですか？（あまりがないときに注意！）',
        '緑の玉', ['赤い玉', '黄色い玉', '白い玉'],
        n + ' ÷ 5 ＝ ' + (n / 5) + ' 組でちょうどあまりがないので、これは第 ' + (n / 5) + ' 組の【最後の1個】――緑の玉です（1番目の赤い玉とまちがえないように！）。',
        { mode: 'mc', trap: 'わり切れる（あまり0）ときはグループの最後にあたる' });
    },
    function () { // T20 [高階] 兩步除法進一法（先算總人數再租船，列式應用題）
      var boys = H.ri(14, 19), girls = H.ri(13, 18), tot = boys + girls, cap = 6;
      if (tot % cap === 0) girls += 1;
      tot = boys + girls;
      var boats = Math.ceil(tot / cap);
      return H.mkQ(3, '（式を書く文章題）2年A組は男子が ' + boys + ' 人、女子が ' + girls + ' 人いて、ボートに乗りに行きます。1そうのボートには最大 ' + cap + ' 人まで乗れます。クラス全員が乗るには、少なくとも何そうのボートを借りる必要がありますか？',
        boats + ' そう', [Math.floor(tot / cap) + ' そう', (boats + 1) + ' そう', (tot % cap) + ' そう'],
        '合計人数 ＝ ' + boys + ' ＋ ' + girls + ' ＝ ' + tot + ' 人；' + tot + ' ÷ ' + cap + ' ＝ ' + Math.floor(tot / cap) + '（そう）あまり ' + (tot % cap) + '（人）；切り上げで少なくとも ' + boats + ' そう必要です。',
        { mode: 'word', trap: 'まず全員の人数を合計し、切り上げでボートの数を求める' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ja'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 07. MATH-P2-07-NUM4D：四位數的認識（20 種題型，附 4 柱算柱 SVG！）
  // =========================================================================
  B.P2['MATH-P2-07-NUM4D'] = [
    function () { // T01 看四柱算柱寫四位數（附 SVG）
      var d = [H.ri(1, 6), H.ri(0, 5), H.ri(1, 6), H.ri(0, 6)];
      var num = d[0] * 1000 + d[1] * 100 + d[2] * 10 + d[3];
      return H.mkQ(1, '図の位取り板のたまを見て、表している4けたの数を書きましょう：',
        String(num), [String(num + 100), String(num - 10), String(d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0])],
        '千の位 ' + d[0] + '、百の位 ' + d[1] + '、十の位 ' + d[2] + '、一の位 ' + d[3] + 'なので、 ' + num + '。',
        { mode: 'fill', svg: H.SVG2.abacus(d, ['千', '百', '十', '一つ']) });
    },
    function () { // T02 中間有一個零的讀法
      var pack = H.pick([
        ['3 045', '三千零四十五', '三千四十五', '三千零四五', '三百四十五'],
        ['5 208', '五千二百零八', '五千二百八', '五千零二百零八', '五千二百八十'],
        ['7 060', '七千零六十', '七千六十', '七千零六', '七千六百']
      ]);
      return H.mkQ(1, '4けたの数「' + pack[0] + '「漢字数字(中国語発音)で表記):',
        pack[1], [pack[2], pack[3], pack[4]],
        '真ん中の 0 は必ず「零」と読み、末尾の 0 は読まないため、「' + pack[1] + '」。', { mode: 'mc' });
    },
    function () { // T03 中間連續兩個零（只讀一個「零」！）
      var pack = H.pick([
        ['4 006', '四千零六', '四千零零六', '四千六十', '四千六百'],
        ['6 009', '六千零九', '六千零零九', '六千九十', '六百零九'],
        ['8 003', '八千零三', '八千零零三', '八千三十', '八千三百']
      ]);
      return H.mkQ(1, '4けたの数「' + pack[0] + '「漢字数字(中国語発音)で表記):',
        pack[1], [pack[2], pack[3], pack[4]],
        '真ん中に連続する2つの 0 は「零」を1つだけ読むため、「' + pack[1] + '」。', { mode: 'mc' });
    },
    function () { // T04 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['二千零五十', '2 050', '2 500', '2 005', '250'],
        ['五千三百零四', '5 304', '5 340', '5 034', '534'],
        ['九千零八', '9 008', '9 080', '9 800', '908']
      ]);
      return H.mkQ(1, '「' + pack[0] + '」を数字で書きましょう：',
        pack[1], [pack[2], pack[3], pack[4]],
        '千・百・十・一の4つの位をそろえて 0 を補うと、 ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T05 指出千位數字
      var a = H.ri(2, 9), b = (a % 9) + 1;
      var num = a * 1000 + b * 100 + 35;
      return H.mkQ(1, '「' + num + '」で、数字「' + a + '」はどの位ですか？',
        '千の位', ['百の位', '十の位', '万の位'],
        '右から数えて4けた目が千の位で、' + a + ' は ' + (a * 1000) + '。', { mode: 'fill' });
    },
    function () { // T06 指出百位數字的數值
      var a = H.ri(2, 8), b = (a % 8) + 1;
      var num = a * 1000 + b * 100 + 42;
      return H.mkQ(1, '「' + num + '」で、数字「' + b + '」が表す数はいくつですか？',
        String(b * 100), [String(b), String(b * 10), String(b * 1000)],
        b + ' は百の位にあり、 ' + (b * 100) + '。', { mode: 'fill' });
    },
    function () { // T07 展開式合成四位數
      var th = H.ri(2, 8), t = H.ri(2, 9), u = H.ri(1, 9), ans = th * 1000 + t * 10 + u;
      return H.mkQ(1, '計算方法:' + (th * 1000) + ' ＋ ' + (t * 10) + ' ＋ ' + u + ' ＝',
        String(ans), [String(th * 1000 + t * 100 + u), String(th * 100 + t * 10 + u), String(ans + 100)],
        '百の位に数字がないので 0 を補い、合わせると ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 四位數大小比較
      var th = H.ri(3, 8), a = th * 1000 + 890, b = th * 1000 + 901;
      return H.mkQ(1, '「' + a + '」と「' + b + '」のうち、どちらが大きいですか？',
        String(b), [String(a), '同じ大きさ', 'くらべられない'],
        '千の位は同じで、百の位は 9 ＞ 8 なので、 ' + b + ' のほうが大きいです。', { mode: 'mc' });
    },
    function () { // T09 每 500 一數
      var start = H.pick([1500, 2000, 3500, 4000]);
      return H.mkQ(1, 'きまりにしたがって順に数えましょう：' + start + '、' + (start + 500) + '、' + (start + 1000) + '、□、□ どれくらい満たすべきか?',
        String(start + 1500), [String(start + 1050), String(start + 2000), String(start + 1100)],
        '毎回 500 ずつたします：' + (start + 1000) + ' ＋ 500 ＝ ' + (start + 1500) + '。', { mode: 'fill' });
    },
    function () { // T10 1000 等於多少個 100／200／500
      var unit = H.pick([100, 200, 250, 500]), cnt = 1000 / unit;
      return H.mkQ(1, '「' + unit + '」をいくつ集めるとちょうど 1 000 になりますか？',
        cnt + ' 一つ', [(cnt * 2) + ' 一つ', (cnt + 1) + ' 一つ', (cnt === 10 ? 100 : 10) + ' 一つ'],
        unit + ' × ' + cnt + ' ＝ 1 000。', { mode: 'fill' });
    },
    function () { // T11 最大四位數與最小四位數
      return H.mkQ(1, '「最も小さい4けたの数」は「最も大きい3けたの数」よりいくつ大きいですか？',
        '1', ['10', '100', '1 000'],
        '1 000 － 999 ＝ 1。', { mode: 'fill' });
    },
    function () { // T12 由幾個一千和幾個十組成
      var th = H.ri(3, 8), t = H.ri(2, 9), ans = th * 1000 + t * 10;
      return H.mkQ(1, 'は ' + th + ' 個の千と ' + t + ' 個の十を合わせた数はいくつですか？',
        String(ans), [String(th * 1000 + t * 100), String(th * 1000 + t), String(th * 100 + t * 10)],
        (th * 1000) + ' ＋ ' + (t * 10) + ' ＝ ' + ans + '（百の位と一の位に 0 を補います）。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 哪個四位數「一個零都不用讀」？
      return H.mkQ(2, '次の4けたの数のうち、漢数字で読むときに【「零」を1つも読まなくてよい】のはどれですか？',
        '3 400', ['3 040', '3 404', '3 004'],
        '3 400 は2つの 0 がどちらも末尾にあるため読む必要がなく（「三千四百」）、他の3つはすべて真ん中に 0 があるため「零」と読みます！',
        { mode: 'mc', trap: '末尾の0は読まず、真ん中の0は必ず読む' });
    },
    function () { // T14 [陷阱] 數字卡含 0 組最小四位數（0 不可放千位！）
      return H.mkQ(2, '数字カード「0、3、6、8」を1回ずつ使って【最も小さい4けたの数】を作ると、答えはいくつですか？',
        '3 068', ['0 368', '3 608', '3 680'],
        '千の位に 0 は置けないので、0 以外の最も小さい数字 3 を置き、百の位に 0 を置き、残りを小さい順に並べて 3 068 になります！',
        { mode: 'fill', trap: '最小の4けたの数を作るとき千の位は0にできない' });
    },
    function () { // T15 [陷阱] 數字卡組最大四位雙數
      return H.mkQ(2, '数字カード「1、4、7、9」を1回ずつ使って【最も大きい4けたの偶数】を作ると、答えはいくつですか？',
        '9 714', ['9 741', '9 471', '7 914'],
        '偶数の一の位には必ず偶数の 4 を置き、残りの 9、7、1 を大きい順に高い位から並べて 9 714 になります（9 741 は奇数です！）。',
        { mode: 'fill', trap: '最大の偶数は一の位を偶数に決める必要がある' });
    },
    function () { // T16 [陷阱] 跨千位倒數（如 5002 倒數 4 個數 ＝ 4998！）
      var th = H.ri(3, 8), start = th * 1000 + 2, ans = start - 4;
      return H.mkQ(2, '「' + start + '」から始めて、1ずつへらして4回逆向きに数えると、どの数になりますか？',
        String(ans), [String((th - 1) * 1000 + 989), String(th * 1000 - 2 + 100), String(start + 4)],
        start + ' → ' + (start - 1) + ' → ' + (th * 1000) + ' → ' + (th * 1000 - 1) + ' → ' + ans + '。',
        { mode: 'fill', trap: '千の位をまたぐ逆数えの連続くり下がり' });
    },
    function () { // T17 [陷阱] 四位數排序（由小至大，全對才給分）
      return H.mkQ(2, '「4 080、4 008、4 800、4 088」を【小さい順】に並べましょう（すべて正解で得点）：',
        '4 008 ＜ 4 080 ＜ 4 088 ＜ 4 800',
        ['4 080 ＜ 4 008 ＜ 4 088 ＜ 4 800', '4 008 ＜ 4 088 ＜ 4 080 ＜ 4 800', '4 800 ＞ 4 088 ＞ 4 080 ＞ 4 008'],
        'まず百の位、次に十の位と一の位を比べます：4 008 ＜ 4 080 ＜ 4 088 ＜ 4 800。',
        { mode: 'mc', trap: '0が多い4けたの数の大小の並べかえ' });
    },
    function () { // T18 [陷阱] 某數裏面共有多少個「100」（如 3 400 有 34 個 100！）
      var h = H.ri(23, 68), num = h * 100;
      return H.mkQ(2, '「' + num + '」の中には【合わせて】いくつの「100」が含まれていますか？',
        h + ' 一つ', [(h % 10) + ' 一つ', Math.floor(h / 10) + ' 一つ', (h * 10) + ' 一つ'],
        '1 000 ごとに 100 が 10 個あるので、 ' + num + ' には合わせて ' + h + ' 個の 100 が入っています（百の位の数字だけを見ないように！）。',
        { mode: 'fill', trap: '百の位だけを見て千の位に含まれる百を数え忘れる' });
    },
    function () { // T19 [高階] 算柱放 5 粒珠表示最大與最小四位數之差
      return H.mkQ(3, '（考える問題）千・百・十・一の4本の位取り棒に【5個のたま】をすべて置いたとき、表せる「最も大きい4けたの数」と「最も小さい4けたの数」はそれぞれいくつですか？',
        '最大 5 000、最小 1 004', ['最大 5 000、最小 1 040', '最大 5 555、最小 1 004', '最大 4 100、最小 1 004'],
        'すべて千の位に置くと最大の 5 000、千の位に 1 個残して残りの 4 個をすべて一の位に置くと最小の 1 004 になります！',
        { mode: 'mc', trap: '決められた数のたまで作る最大と最小の4けたの数' });
    },
    function () { // T20 [高階] 四張數字卡組最接近 6000 的數
      return H.mkQ(3, '（考える問題）数字カード「1、5、8、9」を1回ずつ使って、【6 000 に最も近い】4けたの数を1つ作ると、答えはいくつですか？',
        '5 981', ['5 891', '8 159', '5 918'],
        '5 981 は 6 000 との差がわずか 19 で、すべての並べ方の中で最も 6 000 に近い数です！',
        { mode: 'mc', trap: '6000に最も近い数は59XXをできるだけ大きくする' });
    }
  ];

  // =========================================================================
  // 08. MATH-P2-08-METER：米（m）與厘米（cm）換算（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-08-METER'] = [
    function () { // T01 米化厘米（1 m ＝ 100 cm）
      var m = H.ri(2, 9);
      return H.mkQ(1, m + ' メートル（m）は何センチメートル（cm）ですか？',
        (m * 100) + ' cm', [(m * 10) + ' cm', (m * 1000) + ' cm', m + ' cm'],
        '1 メートル ＝ 100 センチメートルなので、 ' + m + ' メートル ＝ ' + (m * 100) + ' cm。', { mode: 'fill' });
    },
    function () { // T02 厘米化米（整百）
      var m = H.ri(3, 9);
      return H.mkQ(1, (m * 100) + ' cmは何mですか。',
        m + ' m', [(m * 10) + ' m', (m * 100) + ' m', (m + 1) + ' m'],
        '100 cmは 1 mなので、 ' + (m * 100) + ' cm ＝ ' + m + ' mです。', { mode: 'fill' });
    },
    function () { // T03 複名數化厘米（X m Y cm）
      var m = H.ri(1, 5), cm = H.ri(15, 85), tot = m * 100 + cm;
      return H.mkQ(1, '「' + m + ' m ' + cm + ' cm」は何cmですか。',
        tot + ' センチメートル', [(m * 10 + cm) + ' センチメートル', (m + cm) + ' センチメートル', (tot + 10) + ' センチメートル'],
        m + ' メートル ＝ ' + (m * 100) + ' cmに ' + cm + ' cm ＝ ' + tot + ' センチメートルです。', { mode: 'fill' });
    },
    function () { // T04 厘米化複名數（m 和 cm）
      var m = H.ri(2, 6), cm = H.ri(12, 88), tot = m * 100 + cm;
      return H.mkQ(1, tot + ' cmをたすと、何m何cmになりますか。',
        m + ' m ' + cm + ' センチメートル', [cm + ' m ' + m + ' センチメートル', (m * 10) + ' m ' + cm + ' センチメートル', (m + 1) + ' m ' + cm + ' センチメートル'],
        tot + ' cm ＝ ' + (m * 100) + ' cm ＋ ' + cm + ' cm ＝ ' + m + ' m ' + cm + ' センチメートルです。', { mode: 'mc' });
    },
    function () { // T05 選擇合適長度單位（米或厘米）
      var pack = H.pick([
        ['えんぴつ1本の長さ（約 16 単位）', 'センチメートル（cm）', 'メートル（m）', 'グラム（g）', 'リットル（L）'],
        ['教室の黒板の長さ（約 4 単位）', 'メートル（m）', 'センチメートル（cm）', 'キログラム（kg）', 'ミリリットル（mL）'],
        ['2階建てバスの高さ（約 4 単位）', 'メートル（m）', 'センチメートル（cm）', 'グラム（g）', '分'],
        ['物語の本1冊の幅（約 18 単位）', 'センチメートル（cm）', 'メートル（m）', 'キログラム（kg）', '営業時間']
      ]);
      return H.mkQ(1, '「' + pack[0] + '」の（　）にあてはまる長さの単位はどれですか。',
        pack[1], [pack[2], pack[3], pack[4]],
        '短いものにはセンチメートル（cm）、黒板・バス・旗ざお・プールにはメートル（m）を使います。', { mode: 'mc' });
    },
    function () { // T06 半米等於多少厘米
      return H.mkQ(1, '「半メートル」は何cmですか。',
        '50 cm', ['5 cm', '500 cm', '10 cm'],
        '1 m ＝ 100 cm、半メートル ＝ 100 ÷ 2 ＝ 50 cmです。', { mode: 'fill' });
    },
    function () { // T07 兩段繩子相加（厘米進位成米）
      var a = H.pick([60, 70, 80]), b = H.pick([50, 60, 70]), tot = a + b;
      return H.mkQ(1, '赤いひもの長さは ' + a + ' cm、青いひもの長さは ' + b + ' cmです。2本のひもを合わせた長さは何m何cmですか。',
        '1 m ' + (tot - 100) + ' センチメートル', ['1 m ' + tot + ' センチメートル', '2 m ' + (tot - 100) + ' センチメートル', (tot - 100) + ' センチメートル'],
        a + ' ＋ ' + b + ' ＝ ' + tot + ' cm ＝ 1 m ' + (tot - 100) + ' センチメートルです。', { mode: 'mc' });
    },
    function () { // T08 1 米減去若干厘米
      var cut = H.ri(25, 78), rem = 100 - cut;
      return H.mkQ(1, '長さ 1 mのリボンから、 ' + cut + ' cm切り取ると、残りは何cmですか。',
        rem + ' センチメートル', [(cut - 1) + ' センチメートル', (rem + 10) + ' センチメートル', (100 + cut) + ' センチメートル'],
        '1 m ＝ 100 cm；100 － ' + cut + ' ＝ ' + rem + ' センチメートルです。', { mode: 'fill' });
    },
    function () { // T09 身高比較（1 米 35 厘米 vs 128 厘米）
      var h1 = 135, h2 = 128, diff = h1 - h2;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + 'の身長は 1 m 35 cm、' + p[1] + 'の身長は 128 cmです。どちらが何cm高いですか。',
        p[0] + 'のほうが高く、差は ' + diff + ' センチメートル', [p[1] + 'のほうが高く、差は ' + diff + ' センチメートル', p[0] + 'のほうが高く、差は 17 cm', '2人とも同じ高さ'],
        '1 m 35 cm ＝ 135 cm ＞ 128 cmなので、135 － 128 ＝ ' + diff + ' センチメートルです。', { mode: 'mc' });
    },
    function () { // T10 量度工具配對（米尺／滾輪／軟尺）
      return H.mkQ(1, '学校の校庭のトラックの長さを測るとき、どの道具を使うのがもっとも便利ですか。',
        'ロードメジャー（または巻き尺）', ['15 cmの短いものさし', '三角定規', 'はかり'],
        '長い距離を測るには、ロードメジャーや長い巻き尺が適しています。', { mode: 'mc' });
    },
    function () { // T11 連續相加達 2 米
      var a = H.pick([60, 75, 85]), b = H.pick([55, 65, 75]), need = 200 - a - b;
      return H.mkQ(1, 'ひもAの長さは ' + a + ' cm、ひもBの長さは ' + b + ' cmです。あと何cmのひもCを加えると、3本合わせてちょうど 2 mになりますか。',
        need + ' cm', [(100 - a > 0 ? 100 - a : need + 20) + ' cm', (a + b) + ' cm', (need + 100) + ' cm'],
        '2 m ＝ 200 cm；200 － ' + a + ' － ' + b + ' ＝ ' + need + ' cm。', { mode: 'fill' });
    },
    function () { // T12 每步長 50 cm 走幾步是 3 米
      var m = H.pick([2, 3, 4]), steps = (m * 100) / 50;
      return H.mkQ(1, 'けんたさんは1歩が 50 cmです。ちょうど ' + m + ' m歩くには何歩かかりますか。',
        steps + ' 歩', [m + ' 歩', (steps * 2) + ' 歩', (steps + 1) + ' 歩'],
        m + ' メートル ＝ ' + (m * 100) + ' cm；' + (m * 100) + ' ÷ 50 ＝ ' + steps + ' 歩です。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 中間補零陷阱（2 米 5 厘米 ＝ 205 厘米，不是 25 厘米或 250 厘米！）
      var m = H.ri(2, 6), cm = H.ri(3, 9), tot = m * 100 + cm;
      return H.mkQ(2, '「' + m + ' m ' + cm + ' cm」は何cmですか。（十の位に 0 を入れることに気をつけましょう！）',
        tot + ' センチメートル', [(m * 10 + cm) + ' センチメートル', (m * 100 + cm * 10) + ' センチメートル', (m + cm) + ' センチメートル'],
        m + ' メートル ＝ ' + (m * 100) + ' cmに ' + cm + ' cm ＝ ' + tot + ' cmです（ ' + (m * 10 + cm) + ' や ' + (m * 100 + cm * 10) + ' cmではありません！）。',
        { mode: 'fill', trap: 'mをcmに直すときの十の位の 0 忘れ' });
    },
    function () { // T14 [陷阱] 比較「3 米 8 厘米」與「380 厘米」！
      var m = H.ri(2, 5), cm = H.ri(4, 9);
      var v1 = m * 100 + cm, v2 = m * 100 + cm * 10;
      return H.mkQ(2, '「' + m + ' m ' + cm + ' cm」と「' + v2 + ' cm」では、どちらが長いですか。',
        v2 + ' cmのほうが長い', ['どちらも同じ長さ', m + ' m ' + cm + ' cmのほうが長い', 'くらべられない'],
        m + ' m ' + cm + ' cm ＝ ' + v1 + ' cm ＜ ' + v2 + ' センチメートルです！',
        { mode: 'mc', trap: 'X m Y cmを XY0 cmと誤解' });
    },
    function () { // T15 [陷阱] 混合單位排序（由短至長，全對才給分）
      return H.mkQ(2, '「2 m 5 cm、250 cm、198 cm、3 m」を【短い順】に並べましょう（全問正解で得点）：',
        '198 cm ＜ 2 m 5 cm ＜ 250 cm ＜ 3 m',
        ['198 cm ＜ 250 cm ＜ 2 m 5 cm ＜ 3 m', '2 m 5 cm ＜ 198 cm ＜ 250 cm ＜ 3 m', '3 m ＜ 250 cm ＜ 2 m 5 cm ＜ 198 cm'],
        'すべてcmに直すと：198 cm ＜ 205 cm ＜ 250 cm ＜ 300 cmです。',
        { mode: 'mc', trap: 'mとcmが混ざった並べ替え' });
    },
    function () { // T16 [陷阱] 單位不統一減法（2 米 － 65 厘米）
      var m = H.ri(2, 4), cut = H.ri(45, 85), rem = m * 100 - cut;
      return H.mkQ(2, '1枚の布の長さは ' + m + ' mで、 ' + cut + ' cmを工作用に切り取ると、残りは何「cm」ですか。',
        rem + ' センチメートル', [(cut - m) + ' センチメートル', (rem + 100) + ' センチメートル', (m * 10 - cut > 0 ? m * 10 - cut : rem - 100) + ' センチメートル'],
        m + ' メートル ＝ ' + (m * 100) + ' cm；' + (m * 100) + ' － ' + cut + ' ＝ ' + rem + ' センチメートルです。',
        { mode: 'fill', trap: 'mとcmの単位をそろえずにそのままひき算' });
    },
    function () { // T17 [陷阱] 逆向比較身高（「甲比乙矮 14 cm，知甲求乙」）
      var a = H.ri(115, 132), diff = H.ri(9, 16), b = a + diff;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + '高い ' + a + ' cmで、' + p[1] + 'より「低く」、差は' + diff + ' センチメートルです。' + p[1] + 'の身長は何cmですか。',
        b + ' センチメートル', [(a - diff) + ' センチメートル', (b + 10) + ' センチメートル', (a + 100) + ' センチメートル'],
        p[0] + '背が低いということは、' + p[1] + 'のほうが高いので、たし算を使います：' + a + ' ＋ ' + diff + ' ＝ ' + b + ' センチメートルです！',
        { mode: 'fill', trap: '逆向き比較（「低い」を見てたし算する）' });
    },
    function () { // T18 [陷阱] 50 厘米長紙條剪 3 次變 4 段？改用繩子對摺量度
      var half = H.ri(60, 85), full = half * 2;
      return H.mkQ(2, '1本のひもを半分に2つ折りにして長さを測ると、 ' + half + ' cmでした。このひものもとの長さは何m何cmですか。',
        '1 m ' + (full - 100) + ' センチメートル', [half + ' センチメートル', '2 m ' + (full - 100) + ' センチメートル', '1 m ' + half + ' センチメートル'],
        'もとの長さ ＝ ' + half + ' ＋ ' + half + ' ＝ ' + full + ' cm ＝ 1 m ' + (full - 100) + ' センチメートルです。',
        { mode: 'mc', trap: '半分折りからもとの長さを求めてmとcmに直す' });
    },
    function () { // T19 [高階] 跳遠合共與 3 米比較（列式應用題）
      var j1 = 128, j2 = 135, tot = j1 + j2, rem = 300 - tot;
      return H.mkQ(3, '（式を書く文章題）そうたさんは1回目に 1 m 28 cm、2回目に 1 m 35 cm跳びました。2回の合計は 3 mまであと何cm足りませんか。',
        rem + ' センチメートル', [tot + ' センチメートル', (rem + 100) + ' センチメートル', (300 - j1) + ' センチメートル'],
        '2回の合計 ＝ 128 ＋ 135 ＝ 263 cm；300 cmまであと 300 － 263 ＝ ' + rem + ' センチメートルです。',
        { mode: 'word', trap: '複名数をまずcmにそろえてからひき算' });
    },
    function () { // T20 [高階] 兩條木條重疊綁長求總長（扣重疊 15 cm）
      var a = 120, b = 110, ov = 15, ans = a + b - ov;
      return H.mkQ(3, '（式を書く文章題）長さ 1 m 20 cmの竹ざおと、長さ 1 m 10 cmの竹ざおを結び合わせました。重なった部分の長さは 15 cmです。結び合わせた後の竹ざお全体の長さは何cmですか。',
        ans + ' センチメートル', [(a + b) + ' センチメートル', (a + b + ov) + ' センチメートル', (a + b - 2 * ov) + ' センチメートル'],
        '120 ＋ 110 － 15 ＝ ' + ans + ' cmです（重なった部分は1回だけひきます！）。',
        { mode: 'word', trap: 'つなぎ目の重なりを1回分だけひく' });
    }
  ];

  // =========================================================================
  // 09. MATH-P2-09-TIME3：時、分與跨小時經過時間（20 種題型，附鐘面 SVG！）
  // =========================================================================
  B.P2['MATH-P2-09-TIME3'] = [
    function () { // T01 讀鐘面幾時幾分（5 分鐘刻度，附 SVG）
      var h = H.ri(2, 10), m = H.pick([10, 15, 20, 25, 35, 40, 45]);
      return H.mkQ(1, '図の時計を見て、いま何時何分か答えましょう。',
        h + ' 時 ' + m + ' 分', [(h + 1) + ' 時 ' + m + ' 分', h + ' 時 ' + (m / 5) + ' 分', Math.round(m / 5) + ' 時 ' + (h * 5) + ' 分'],
        '短い針（時針）が ' + h + 'を少し過ぎていて、長い針（分針）が数字の ' + (m / 5) + '（' + (m / 5) + ' × 5 ＝ ' + m + ' 分）をさしているので、 ' + h + ' 時 ' + m + ' 分です。',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T02 讀鐘面半點（X 時 30 分，附 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, '図の時計は、何時何分ですか。',
        h + ' 時 30 分', [h + ' 時 6 分', (h + 1) + ' 時 30 分', '6 時 ' + (h * 5) + ' 分'],
        '時針は ' + h + ' そして ' + (h === 12 ? 1 : h + 1) + ' のちょうど真ん中にあり、分針が 6 をさしているので、 ' + h + ' 時 30 分（' + h + ' 時半）です。',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 30) });
    },
    function () { // T03 1 小時 ＝ 60 分鐘
      var hrs = H.ri(2, 4);
      return H.mkQ(1, hrs + ' 時間は何分ですか。',
        (hrs * 60) + ' 分', [(hrs * 100) + ' 分', (hrs * 30) + ' 分', (hrs + 60) + ' 分'],
        '1 時間 ＝ 60 分なので、' + hrs + ' × 60 ＝ ' + (hrs * 60) + ' 分です。', { mode: 'fill' });
    },
    function () { // T04 幾時幾分化作分鐘（如 1 小時 25 分鐘）
      var m = H.ri(15, 45), tot = 60 + m;
      return H.mkQ(1, '「1 時間 ' + m + ' 分」は何分ですか。',
        tot + ' 分', [(100 + m) + ' 分', (m + 1) + ' 分', (tot + 10) + ' 分'],
        '60 ＋ ' + m + ' ＝ ' + tot + ' 分です。', { mode: 'fill' });
    },
    function () { // T05 分鐘化小時和分鐘（如 85 分鐘）
      var m = H.ri(15, 45), tot = 60 + m;
      return H.mkQ(1, tot + ' 分は何時間何分ですか。',
        '1 時間 ' + m + ' 分', ['1 時間 ' + (tot - 100 > 0 ? tot - 100 : m + 10) + ' 分', '2 時間 ' + m + ' 分', '1 時間 ' + (60 - m) + ' 分'],
        tot + ' － 60 ＝ ' + m + 'なので、1 時間 ' + m + ' 分です。', { mode: 'mc' });
    },
    function () { // T06 分針走一大格是 5 分鐘
      var g = H.ri(3, 9);
      return H.mkQ(1, '分針が数字の 12 から時計回りに数字の ' + g + 'まで進むと、何分間たちますか。',
        (g * 5) + ' 分', [g + ' 分', (g * 10) + ' 分', (g * 60) + ' 分'],
        '分針は大きい目盛りを1つ進むごとに 5 分なので、 ' + g + ' 目盛り ＝ ' + g + ' × 5 ＝ ' + (g * 5) + ' 分です。', { mode: 'fill' });
    },
    function () { // T07 同小時內經過時間
      var h = H.ri(8, 11), m1 = 10, m2 = H.pick([35, 45, 50]);
      return H.mkQ(1, '国語の授業は ' + h + ' 時 ' + m1 + ' 分に始まり、 ' + h + ' 時 ' + m2 + ' 分に終わりました。この授業は何分間ですか。',
        (m2 - m1) + ' 分', [(m2 + m1) + ' 分', m2 + ' 分', (m2 - m1 + 10) + ' 分'],
        m2 + ' － ' + m1 + ' ＝ ' + (m2 - m1) + ' 分です。', { mode: 'fill' });
    },
    function () { // T08 剛好過 1 小時（時針走 1 大格）
      var h = H.ri(2, 9), m = H.pick([15, 25, 40]);
      return H.mkQ(1, 'いまは ' + h + ' 時 ' + m + ' 分です。それから 1 時間後は何時何分ですか。',
        (h + 1) + ' 時 ' + m + ' 分', [h + ' 時 ' + (m + 1) + ' 分', (h + 2) + ' 時 ' + m + ' 分', (h + 1) + ' 時 ' + (m + 10) + ' 分'],
        '1 時間たつと、時針は 1 目盛り進み、分は変わりません：' + (h + 1) + ' 時 ' + m + ' 分です。', { mode: 'mc' });
    },
    function () { // T09 半小時＝30 分鐘，一刻鐘＝15 分鐘
      return H.mkQ(1, '「半時間」と「1時間」は、それぞれ何分ですか。',
        '30 分と 60 分', ['50 分と 100 分', '15 分と 30 分', '20 分と 60 分'],
        '1 時間 ＝ 60 分、半時間 ＝ 30 分です。', { mode: 'mc' });
    },
    function () { // T10 推算結束時間（未跨整點）
      var h = H.ri(3, 8), m1 = 15, dur = H.pick([20, 30, 35]);
      return H.mkQ(1, 'アニメは ' + h + ' 時 ' + m1 + ' 分に始まり、 ' + dur + ' 分間放送されました。終わるのは何時何分ですか。',
        h + ' 時 ' + (m1 + dur) + ' 分', [(h + 1) + ' 時 ' + (m1 + dur) + ' 分', h + ' 時 ' + dur + ' 分', h + ' 時 ' + (m1 + dur - 10) + ' 分'],
        m1 + ' ＋ ' + dur + ' ＝ ' + (m1 + dur) + ' 分なので、 ' + h + ' 時 ' + (m1 + dur) + ' 分です。', { mode: 'mc' });
    },
    function () { // T11 分針走一圈，時針走幾大格？
      return H.mkQ(1, '時計の分針が時計回りに「ちょうど1周」すると、時針は大きい目盛りをいくつ進みますか。',
        '大きい1目もり（1時間）', ['大きい5目もり', '大きい12目もり', '大きい60目もり'],
        '長い針が1周 ＝ 60分 ＝ 1時間 進むと、短い針はちょうど大きい1目もり進みます。', { mode: 'mc' });
    },
    function () { // T12 讀準 1 分鐘細刻度（如 3 時 17 分，附 SVG）
      var h = H.ri(2, 9), m = H.pick([12, 23, 38, 42]);
      return H.mkQ(1, '図の時計を見て、いちばん正しい時刻をえらびましょう。',
        h + ' 時 ' + m + ' 分', [(h + 1) + ' 時 ' + m + ' 分', h + ' 時 ' + (m + 5) + ' 分', h + ' 時 ' + (m - 5) + ' 分'],
        '短い針が ' + h + 'を少しすぎていて、長い針は ' + (Math.floor(m / 5) * 5) + ' 分からさらに小さい ' + (m % 5) + ' 目もり進んでいるので、 ' + h + ' 時 ' + m + ' 分です。',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T13 [陷阱] 快到整點鐘面！（如 3 時 55 分，時針很接近 4，易錯讀成 4 時 55 分！附 SVG）
      var h = H.ri(2, 9), m = 55;
      return H.mkQ(2, '図の時計は今何時何分ですか？（よく間違えるポイント：短い針がまだ ' + (h + 1) + '！）',
        h + ' 時55分', [(h + 1) + ' 時55分', (h + 1) + ' 時11分', h + ' 時11分'],
        '長い針は11（55分）をさしていて次の時刻に近く、短い針も ' + (h + 1) + ' にとても近いですが、まだ ' + (h + 1) + 'をすぎていないので、まだ ' + h + ' 時55分です！',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m), trap: '55分の時計は短い針が次の数字に近く、1時間多く読み間違えやすい' });
    },
    function () { // T14 [陷阱] 跨小時經過時間（如 9:40 到 10:15 ＝ 35 分鐘！）
      var h = H.ri(8, 10), m1 = 40, m2 = 15;
      return H.mkQ(2, 'お話の時間は ' + h + ' 時40分に始まり、 ' + (h + 1) + ' 時15分に終わりました。何分間ありましたか？（時間をまたぐ計算！）',
        '35分間', ['25分間', '55分間', '75分間'],
        'ちょうどの時刻まで分けて考えます：' + h + ':40 → ' + (h + 1) + ':00 までは 20分；' + (h + 1) + ':00 → ' + (h + 1) + ':15 までは 15分；合わせて 20 ＋ 15 ＝ 35分です！',
        { mode: 'fill', trap: '時間をまたぐときは、そのまま大きい数から小さい数を引けません' });
    },
    function () { // T15 [陷阱] 推算結束時間（跨過整點進位：60 分進 1 小時！）
      var h = H.ri(2, 8), m1 = 45, dur = 35; // 45+35 = 80 分 = 1 小時 20 分 -> (h+1) 時 20 分
      return H.mkQ(2, '図工教室は ' + h + ' 時45分に始まり、授業時間は35分間です。終わるのは何時何分ですか？',
        (h + 1) + ' 時20分', [h + ' 時80分', (h + 1) + ' 時10分', (h + 1) + ' 時35分'],
        '45 ＋ 35 ＝ 80分 ＝ 1時間20分 なので、くり上がると ' + (h + 1) + ' 時20分になります！',
        { mode: 'mc', trap: '60分で1時間にくり上がります（100ではありません）' });
    },
    function () { // T16 [陷阱] 倒推開始時間（退位借 60 分鐘！）
      var h = H.ri(4, 10), m2 = 10, dur = 30; // (h-1) 時 40 分
      return H.mkQ(2, 'バスは ' + h + ' 時10分に終点に着きました。かかった時間は30分間です。バスは何時何分に発車しましたか？',
        (h - 1) + ' 時40分', [h + ' 時40分', (h - 1) + ' 時20分', (h - 1) + ' 時80分'],
        '10分から30分は引けないので、1時間を60分にして借ります：' + (h - 1) + ' 時70分 － 30分 ＝ ' + (h - 1) + ' 時40分です！',
        { mode: 'mc', trap: '始まる時刻をもどして求めるとき、時間をまたぐ場合は60分借ります' });
    },
    function () { // T17 [陷阱] 鐘面快了／慢了幾分鐘求正確時間（附 SVG）
      var h = H.ri(3, 8), m = 25;
      return H.mkQ(2, '図の掛け時計は正しい時刻より【10分進んで】います。今の正しい時刻は何時何分ですか？',
        h + ' 時15分', [h + ' 時35分', (h - 1) + ' 時15分', h + ' 時25分'],
        '時計は ' + h + ' 時25分です。時計が10分「進んで」いるので、正しい時刻は10分引きます：' + h + ' 時15分です（まちがえて足さないようにしましょう！）。',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m), trap: '時計が進んでいるときの正しい時刻は引き算で求めます' });
    },
    function () { // T18 [陷阱] 比較誰做功課用時較少（1 小時 10 分 vs 75 分鐘）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + 'さんは1時間10分勉強し、' + p[1] + 'さんは75分勉強しました。どちらがどれだけ長く勉強しましたか？',
        p[1] + 'さんの方が5分長い', [p[0] + 'さんの方が35分長い', p[1] + 'さんの方が65分長い', '2人とも同じ長さ'],
        '1時間10分 ＝ 60 ＋ 10 ＝ 70分 ＜ 75分 なので、' + p[1] + 'さんの方が 75 － 70 ＝ 5分長いです。',
        { mode: 'mc', trap: '1時間10分を110分とまちがえてしまう' });
    },
    function () { // T19 [高階] 兩節課加小息總時間（應用題）
      return H.mkQ(3, '（文章題）午前8時30分に1時間目の授業（35分間）が始まり、そのあと15分間の休み時間があってから、2時間目の授業（35分間）があります。2時間目の授業は何時何分に終わりますか？',
        '9時55分', ['9時40分', '10時05分', '9時15分'],
        '合計の時間 ＝ 35 ＋ 15 ＋ 35 ＝ 85分 ＝ 1時間25分；8時30分に1時間25分を足すと ＝ 9時55分です！',
        { mode: 'word', trap: '3つの時間をたして時間にくり上げる' });
    },
    function () { // T20 [高階] 跨越多小時＋分鐘計算（8:45 到 11:20）
      return H.mkQ(3, '（文章題）科学館の見学が午前8時45分に始まり、午前11時20分に終わりました。見学した時間は何時間何分ですか？',
        '2時間35分', ['3時間25分', '2時間25分', '3時間35分'],
        '8:45 → 10:45 は2時間；10:45 → 11:20 は35分；合わせて2時間35分です！',
        { mode: 'word', trap: '2時間以上をまたぎ、分のくり下がりがある計算' });
    }
  ];

  // =========================================================================
  // 10. MATH-P2-10-AMPM：上午（a.m.）、下午（p.m.）與一天 24 小時（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-10-AMPM'] = [
    function () { // T01 上午／下午英文縮寫對應
      return H.mkQ(1, '英語の「a.m.」と「p.m.」は、それぞれ1日のどの時間帯を表しますか？',
        'a.m. は午前、p.m. は午後を表す',
        ['a.m. は午後、p.m. は午前を表す', 'どちらも朝を表す', 'a.m. は夜、p.m. は昼を表す'],
        '午前（夜中の12時から昼の12時の前まで）は a.m.、午後（昼の12時から夜中の12時の前まで）は p.m. を使います。', { mode: 'mc' });
    },
    function () { // T02 生活作息配對上午／下午（吃早餐）
      return H.mkQ(1, 'けんたさんは毎朝7時30分に朝ごはんを食べて登校の準備をします。どのように表しますか？',
        '7:30 a.m.（午前7時30分）', ['7:30 p.m.（午後7時30分）', '19:30 a.m.', '午後7時30分'],
        '朝は午前（a.m.）にあたります。', { mode: 'mc' });
    },
    function () { // T03 生活作息配對上午／下午（吃晚飯）
      return H.mkQ(1, '家族で夜7時ちょうどに晩ごはんを食べます。12時間制ではどのように表しますか？',
        '7:00 p.m.（午後7時ちょうど）', ['7:00 a.m.（午前7時ちょうど）', '午前7時ちょうど', '7:00 noon'],
        '昼の12時をすぎて夜中の12時前まではすべて午後（p.m.）なので、夜7時は午後7時（7:00 p.m.）と表します。', { mode: 'mc' });
    },
    function () { // T04 一天共有 24 小時（時針轉 2 圈）
      return H.mkQ(1, '1日は合計何時間ですか？また、時計の短い針は何周まわりますか？',
        '24時間、2周まわる', ['12時間、1周まわる', '24時間、1周まわる', '60時間、2周まわる'],
        '午前12時間 ＋ 午後12時間 ＝ 24時間なので、短い針はちょうど2周まわります。', { mode: 'mc' });
    },
    function () { // T05 兩日共有多少小時
      var d = H.pick([2, 3]);
      return H.mkQ(1, d + ' 日間は合計何時間ですか？',
        (d * 24) + ' 時間', [(d * 12) + ' 時間', (d * 60) + ' 時間', (d + 24) + ' 時間'],
        '1日 ＝ 24時間 なので、' + d + ' 日 ＝ ' + d + ' × 24 ＝ ' + (d * 24) + ' 時間です。', { mode: 'fill' });
    },
    function () { // T06 辨認一天之中最早的時刻
      return H.mkQ(1, '同じ日の中で、いちばん「早い」時刻はどれですか？',
        '8:15 a.m.', ['9:00 a.m.', '1:30 p.m.', '7:45 p.m.'],
        '午前（a.m.）は午後（p.m.）より早いので、8:15 a.m. がいちばん早いです。', { mode: 'mc' });
    },
    function () { // T07 辨認一天之中最遲的時刻
      return H.mkQ(1, '同じ日の中で、いちばん「おそい」時刻はどれですか？',
        '10:20 p.m.', ['11:50 a.m.', '4:30 p.m.', '8:40 p.m.'],
        '夜の 10:20 p.m. が夜中の12時にいちばん近く、いちばんおそい時刻です。', { mode: 'mc' });
    },
    function () { // T08 鐘面加情境讀出 a.m. / p.m.（附 SVG）
      var h = 3, m = 45;
      return H.mkQ(1, '学校が終わったあと、さくらさんは図の掛け時計を見て宿題をする準備をしています。この時刻はどのように表しますか？',
        '3:45 p.m.（午後3時45分）', ['3:45 a.m.（午前3時45分）', '4:45 p.m.', '3:09 p.m.'],
        '下校後は午後（p.m.）で、時計は3時45分をさしているので、3:45 p.m. です。',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T09 上午經過幾小時仍在上午
      var h = H.ri(7, 9), add = 2;
      return H.mkQ(1, '図書館は午前 ' + h + ' 時に開きます。' + add + ' 時間後は何時ですか？',
        '午前 ' + (h + add) + ' 時', ['午後 ' + (h + add) + ' 時', '午前 ' + (h + add + 1) + ' 時', '午前 ' + (h - add) + ' 時'],
        h + ' ＋ ' + add + ' ＝ ' + (h + add) + 'で、まだ昼の12時をすぎていないので、午前 ' + (h + add) + ' 時です。', { mode: 'mc' });
    },
    function () { // T10 下午經過幾小時仍在下午
      var h = H.ri(2, 6), add = 3;
      return H.mkQ(1, '午後 ' + h + ' 時ちょうどに水泳の練習を始めました。' + add + ' 時間後は何時ですか？',
        '午後 ' + (h + add) + ' 時ちょうど', ['午前 ' + (h + add) + ' 時ちょうど', '午後 ' + (h + add + 1) + ' 時ちょうど', '午後 ' + (h + 1) + ' 時ちょうど'],
        '午後 ' + (h + add) + ' 時ちょうどです。', { mode: 'mc' });
    },
    function () { // T11 半日等於多少小時
      return H.mkQ(1, '「半日」は何時間ですか？',
        '12時間', ['6時間', '24時間', '30時間'],
        '1日 ＝ 24時間 なので、半日 ＝ 24 ÷ 2 ＝ 12時間です。', { mode: 'fill' });
    },
    function () { // T12 判斷「午夜」與「正午」
      return H.mkQ(1, '1日が始まる瞬間は何時ですか？',
        '夜中の12時（深夜）', ['昼の12時（正午）', '午前6時（日の出）', '午後6時（日の入り）'],
        '1日は夜中の12時に始まり、次の日の夜中の12時に終わります（合計24時間）。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 正午 12:30 是「下午（p.m.）」！（頭號香港必考大伏！）
      return H.mkQ(2, '昼ごはんを食べるとき、時計が12時30分をさしています。「午前（a.m.）」と「午後（p.m.）」のどちらで表しますか？',
        '午後12時30分（12:30 p.m.）', ['午前12時30分（12:30 a.m.）', '午前でも午後でもない', '午後1時30分'],
        '昼の12時ちょうどをすぎると午後になります！昼の12時30分は 12:30 p.m.（午後）と表します。12:30 a.m. は真夜中です！',
        { mode: 'mc', trap: '昼の12:30をまちがえて a.m. と書いてしまう' });
    },
    function () { // T14 [陷阱] 深夜凌晨 12:15 是「上午（a.m.）」！
      return H.mkQ(2, 'みんながねむっている深夜、夜中の12時を15分すぎた時刻（12時15分）は、「a.m.」と「p.m.」のどちらで表しますか？',
        '12:15 a.m.（午前12時15分）', ['12:15 p.m.（午後12時15分）', '1:15 p.m.', '12:15 noon'],
        '夜中の12時は新しい1日の始まりなので、夜中の12時から15分後は 12:15 a.m.（午前12時15分）です！',
        { mode: 'mc', trap: '深夜の12:15をまちがえてp.m.と書いてしまう' });
    },
    function () { // T15 [陷阱] 跨越正午（上午 10 時過 4 小時 ＝ 下午 2 時！）
      var h = H.ri(9, 11), add = 4, end = (h + add) - 12;
      return H.mkQ(2, '今は午前 ' + h + ' 時ちょうどです。さらに ' + add + ' 時間後は何時ですか？（正午をまたぐので気をつけましょう！）',
        '午後 ' + end + ' 時ちょうど', ['午前 ' + end + ' 時ちょうど', '午後 ' + (h + add) + ' 時ちょうど', '午前 ' + (h + add) + ' 時ちょうど'],
        '午前 ' + h + ' 時から正午12時までは ' + (12 - h) + ' 時間たち、残りの ' + end + ' 時間は午後に入るので、午後 ' + end + ' 時ちょうどです！',
        { mode: 'mc', trap: '正午をまたぐときに午前を午後に変え忘れる' });
    },
    function () { // T16 [陷阱] 上午與下午相隔時間（上午 10 時至下午 3 時 ＝ 5 小時！）
      var h1 = H.ri(9, 11), h2 = H.ri(2, 5), diff = (12 - h1) + h2;
      return H.mkQ(2, 'お店は午前 ' + h1 + ' 時から午後 ' + h2 + ' 時まで開いています。全部で何時間開いていますか？',
        diff + ' 時間', [Math.abs(h1 - h2) + ' 時間', (diff + 1) + ' 時間', (diff - 1) + ' 時間'],
        '午前 ' + h1 + ' 時から正午12時までは ' + (12 - h1) + ' 時間、正午12時から午後 ' + h2 + ' 時までは ' + h2 + ' 時間なので、合わせて ' + diff + ' 時間です（だめな式： ' + h1 + ' － ' + h2 + '！）。',
        { mode: 'fill', trap: '正午をまたぐ経過時間は、2つの数をそのまま引き算してはいけない' });
    },
    function () { // T17 [陷阱] 同一天四個時間排序（含 12:30 a.m. 與 12:30 p.m.！全對才給分）
      return H.mkQ(2, '同じ日の4つの時刻「12:30 p.m.、9:00 a.m.、12:30 a.m.、3:00 p.m.」を【早い順】に並べかえましょう（全部合って正解）：',
        '12:30 a.m. → 9:00 a.m. → 12:30 p.m. → 3:00 p.m.',
        ['9:00 a.m. → 12:30 a.m. → 12:30 p.m. → 3:00 p.m.',
         '9:00 a.m. → 12:30 p.m. → 3:00 p.m. → 12:30 a.m.',
         '12:30 a.m. → 12:30 p.m. → 9:00 a.m. → 3:00 p.m.'],
        '12:30 a.m. が深夜で一番早いです！その次が 9:00 a.m.、お昼の 12:30 p.m.、最後が 3:00 p.m. です。',
        { mode: 'mc', trap: '12:30 a.m. は1日で一番早い時刻' });
    },
    function () { // T18 [陷阱] 剛好過 12 小時（上午變下午、下午變上午）
      var h = H.ri(3, 9);
      return H.mkQ(2, '「午前 ' + h + ' 時ちょうど」からちょうど12時間たつと、何時になりますか？',
        '午後 ' + h + ' 時ちょうど', ['午前 ' + h + ' 時ちょうど', '次の日の深夜 ' + h + ' 時ちょうど', '午後12時ちょうど'],
        '12時間たつと、ちょうど午前から同じ数字の午後に切りかわります：午後 ' + h + ' 時ちょうどです！',
        { mode: 'mc', trap: '12時間たつと時刻の数字は変わらず、午前と午後が入れかわる' });
    },
    function () { // T19 [高階] 跨午夜睡眠時數（晚上 9 時至翌日早上 7 時）
      var bed = H.pick([9, 10]), wake = H.pick([6, 7]);
      var hrs = (12 - bed) + wake;
      return H.mkQ(3, '（文章問題）ゆいさんは夜 ' + bed + ' 時ちょうど（' + bed + ':00 p.m.）にねて、次の日の午前 ' + wake + ' 時ちょうど（' + wake + ':00 a.m.）に起きました。ゆいさんは全部で何時間ねましたか？',
        hrs + ' 時間', [Math.abs(bed - wake) + ' 時間', (hrs + 2) + ' 時間', (hrs - 1) + ' 時間'],
        '夜 ' + bed + ' 時から真夜中の12時までは ' + (12 - bed) + ' 時間、真夜中から朝 ' + wake + ' 時までは ' + wake + ' 時間なので、合わせて ' + hrs + ' 時間です！',
        { mode: 'word', trap: '真夜中をまたぐねた時間は、分けてからたし算する' });
    },
    function () { // T20 [高階] 跨中午＋分鐘營業總時長（上午 10:30 至下午 2:00）
      return H.mkQ(3, '（文章問題）てんじ館は午前10時30分から午後2時ちょうどまで開いています。全部で何時間何分間開いていますか？',
        '3時間30分', ['4時間30分', '8時間30分', '2時間30分'],
        '10:30 a.m. → 正午12:00 ＝ 1時間30分、さらに 12:00 → 2:00 p.m. ＝ 2時間なので、合わせて3時間30分です！',
        { mode: 'word', trap: '正午をまたぎ、30分をふくむ開館時間の合計' });
    }
  ];

  // =========================================================================
  // 11. MATH-P2-11-NOTES：香港紙幣、小數價錢牌與找贖（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-11-NOTES'] = [
    function () { // T01 認識香港法定紙幣面值
      return H.mkQ(1, '次のうち、香港で流通している「紙幣」の額面はどれですか？',
        '50ドル', ['5 元', '2 元', '30ドル'],
        '香港の紙幣の額面には10、20、50、100、500、1000ドルがあります。5ドルと2ドルは硬貨で、30ドル紙幣はありません。', { mode: 'mc' });
    },
    function () { // T02 一張大紙幣換小紙幣（100 元換 20 元／50 元）
      var pack = H.pick([[100, 20, 5], [100, 50, 2], [50, 10, 5], [500, 100, 5], [1000, 500, 2]]);
      return H.mkQ(1, '1枚の ' + pack[0] + ' ドル紙幣は、ちょうど何枚の ' + pack[1] + ' ドル紙幣と交換できますか？',
        pack[2] + ' 張', [(pack[2] * 2) + ' 張', (pack[2] + 1) + ' 張', (pack[2] - 1 || 10) + ' 張'],
        pack[0] + ' ÷ ' + pack[1] + ' ＝ ' + pack[2] + ' チャン。', { mode: 'fill' });
    },
    function () { // T03 點算多張紙幣總值
      var n100 = H.ri(1, 3), n50 = H.ri(1, 2), n20 = H.ri(1, 3);
      var tot = n100 * 100 + n50 * 50 + n20 * 20;
      return H.mkQ(1, 'ポチぶくろの中に ' + n100 + ' 枚の100ドル紙幣、' + n50 + ' 枚の50ドル紙幣と ' + n20 + ' 枚の20ドル紙幣が入っています。全部で何ドルですか？',
        tot + ' ユアン', [(tot + 20) + ' ユアン', (tot - 50) + ' ユアン', (n100 + n50 + n20) + ' ユアン'],
        (n100 * 100) + ' ＋ ' + (n50 * 50) + ' ＋ ' + (n20 * 20) + ' ＝ ' + tot + ' 円です。', { mode: 'fill' });
    },
    function () { // T04 讀懂小數價錢牌（$28.50 ＝ 28 元 5 角）
      var d = H.ri(14, 68), c = H.pick([2, 5, 8]);
      return H.mkQ(1, 'おもちゃだなのねふだに「$' + d + '.' + c + '0」と書いてあります。何ドル何角を表していますか？',
        d + ' 元 ' + c + ' 角', [d + ' 元 ' + (c * 10) + ' 角', c + ' 元 ' + d + ' 角', (d + c) + ' ユアン'],
        '小数点の前はドル（' + d + ' ドル）、小数点第1位は角（' + c + ' 角）です。', { mode: 'mc' });
    },
    function () { // T05 把幾元幾角寫成小數價錢牌
      var d = H.ri(9, 45), c = H.pick([1, 4, 5, 9]);
      return H.mkQ(1, '色えんぴつ1箱のねだんが「' + d + ' 元 ' + c + ' 角」のとき、ねふだにはどう書きますか？',
        '$' + d + '.' + c + '0', ['$' + d + '.0' + c, '$' + d + c + '.00', '$' + c + '.' + d + '0'],
        d + ' 元 ' + c + ' 角をねふだに書くと $' + d + '.' + c + '0。', { mode: 'mc' });
    },
    function () { // T06 整元購物找回（付 100 元）
      var price = H.ri(36, 84), change = 100 - price;
      return H.mkQ(1, '筆箱を1つ買います。ねだんは ' + price + ' ドルです。100ドル紙幣を1枚出すと、おつりは何ドルですか？',
        change + ' ユアン', [(change + 10) + ' ユアン', (change - 10) + ' ユアン', price + ' ユアン'],
        '100 － ' + price + ' ＝ ' + change + ' 円です。', { mode: 'fill' });
    },
    function () { // T07 兩件整元貨品合計
      var p1 = H.ri(28, 65), p2 = H.ri(18, 54), tot = p1 + p2;
      return H.mkQ(1, '本が1さつ ' + p1 + ' ドル、パズルが1箱 ' + p2 + ' ドルです。この2つを買うと、合わせて何ドル払いますか？',
        tot + ' ユアン', [Math.abs(p1 - p2) + ' ユアン', (tot - 10) + ' ユアン', (tot + 10) + ' ユアン'],
        p1 + ' ＋ ' + p2 + ' ＝ ' + tot + ' 円です。', { mode: 'fill' });
    },
    function () { // T08 付 50 元買含 5 角貨品找回（如 $18.50）
      var d = H.ri(14, 38), price = d + 0.5, change = 50 - price;
      return H.mkQ(1, 'あおいさんは $' + price.toFixed(2) + ' のおすしを1パック買い、50ドル紙幣を1枚出しました。おつりは何ドルですか？',
        '$' + change.toFixed(2), ['$' + (change + 1).toFixed(2), '$' + (change - 0.5).toFixed(2), '$' + price.toFixed(2)],
        '50ドルからまず ' + d + ' ドルを引くと ' + (50 - d) + ' ドル残り、さらに5角を引くと $' + change.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T09 紙幣與硬幣合算
      var n50 = 1, n10 = H.ri(2, 4), n5 = H.ri(1, 3), tot = 50 + n10 * 10 + n5 * 5;
      return H.mkQ(1, 'さいふの中に50ドル紙幣が1枚、' + n10 + ' 枚の10ドル硬貨と ' + n5 + ' 枚の5ドル硬貨が入っています。全部で何ドルですか？',
        tot + ' ユアン', [(tot + 5) + ' ユアン', (tot - 10) + ' ユアン', (50 + n10 + n5) + ' ユアン'],
        '50 ＋ ' + (n10 * 10) + ' ＋ ' + (n5 * 5) + ' ＝ ' + tot + ' 円です。', { mode: 'fill' });
    },
    function () { // T10 1000 元大鈔認識
      return H.mkQ(1, '香港で現在使われている紙幣の中で、額面が【一番大きい】のはどれですか？',
        '1 000ドル', ['500ドル', '100ドル', '2 000ドル'],
        '香港で一番大きい額面の紙幣は 1 000ドル（通称「金牛」）です。', { mode: 'mc' });
    },
    function () { // T11 幾元幾角相加（無進位）
      var d1 = H.ri(12, 25), d2 = H.ri(8, 19);
      return H.mkQ(1, 'パンが $' + d1 + '.30、牛乳が $' + d2 + '.50 です。合わせて何ドルですか？',
        '$' + (d1 + d2) + '.80', ['$' + (d1 + d2 + 1) + '.80', '$' + (d1 + d2) + '.08', '$' + (d1 + d2) + '.20'],
        'ドルどうしをたすと ' + (d1 + d2) + ' ドル、3角と5角をたすと8角なので、合わせて $' + (d1 + d2) + '.80。', { mode: 'fill' });
    },
    function () { // T12 比較價錢牌大小（$19.80 vs $20.10）
      return H.mkQ(1, '次のうち、一番ねだんが「安い」品物はどれですか？',
        '$19.80', ['$20.10', '$21.00', '$19.90'],
        'まずドルの位を比べ（19 ＜ 20）、次に角の位を比べる（8角 ＜ 9角）ので、$19.80 が一番安いです。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 價錢牌「$8.05」vs「$8.50」辨識！
      var d = H.ri(6, 15);
      return H.mkQ(2, '2つのねだん「$' + d + '.50」と「$' + d + '.05」を比べたとき、次のうち「正しい」文はどれですか？',
        '$' + d + '.50は ' + d + ' ドル5角で、$' + d + '.05（' + d + ' ドル5セント）より高い',
        ['2つのねだんは同じで、どちらも ' + d + ' ドル5角', '$' + d + '.05のほうが高い', '$' + d + '.50は ' + d + ' ドル5セント'],
        '小数点第1位は角（50セント＝5角）、第2位はセント（05セント）なので、その差は4角5セントです！',
        { mode: 'mc', trap: '.50（5角）と .05（5セント）を混同する' });
    },
    function () { // T14 [陷阱] 付 50 元找回含角退位（易忘退 1 元！）
      var d = H.ri(18, 36), c = H.pick([3, 6, 8]);
      var price = d + c / 10, change = H.rd(50 - price, 1);
      var wrong = H.rd((50 - d) + c / 10, 1);
      return H.mkQ(2, 'ねだんが $' + price.toFixed(2) + 'のおもちゃを買い、50ドル紙幣を1枚出しました。おつりは何ドルですか？（1ドルを10角にくずすことに気をつけましょう！）',
        '$' + change.toFixed(2), ['$' + wrong.toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2)],
        '$50.00 － $' + price.toFixed(2) + ' ＝ $' + change.toFixed(2) + '（まちがえて $' + wrong.toFixed(2) + '！）。',
        { mode: 'fill', trap: '整数ドルからドル・角を引くとき、ドルの位からのくり下がりを忘れる' });
    },
    function () { // T15 [陷阱] 最少要付幾張 20 元紙幣才夠買？
      var price = H.pick([45, 52, 68, 74]), notes = Math.ceil(price / 20);
      return H.mkQ(2, 'そうたさんは「20ドル」紙幣だけを持っています。 ' + price + ' ドルのおもちゃを1つ買うのに、20ドル紙幣は少なくとも何枚必要ですか？',
        notes + ' 張', [(notes - 1) + ' 張', (notes + 1) + ' 張', price + ' 張'],
        (notes - 1) + ' 枚では ' + ((notes - 1) * 20) + ' ドルにしかならず足りないので、少なくとも ' + notes + ' 枚（合わせて ' + (notes * 20) + ' ドル）出さなければなりません！',
        { mode: 'fill', trap: '紙幣で支払う枚数の切り上げ' });
    },
    function () { // T16 [陷阱] 付了 2 張 50 元買物找回（總付款 100 元）
      var p = H.ri(62, 88), change = 100 - p;
      return H.mkQ(2, 'かばんが1つ ' + p + ' ドルです。お母さんは【50ドル紙幣を2枚】出しました。おつりは何ドルですか？',
        change + ' ユアン', [(p - 50) + ' ユアン', (change + 10) + ' ユアン', (50 + change) + ' ユアン'],
        '50ドル紙幣2枚 ＝ 100ドルなので、おつりは 100 － ' + p + ' ＝ ' + change + ' 円です。',
        { mode: 'fill', trap: '紙幣が複数枚のときは、先に支払う合計金額を計算する' });
    },
    function () { // T17 [陷阱] 兩件 5 角湊成 1 元進位（如 $12.50 ＋ $14.50 ＝ $27.00）
      var d1 = H.ri(11, 24), d2 = H.ri(12, 25), tot = d1 + d2 + 1;
      return H.mkQ(2, 'ジュースが $' + d1 + '.50、ケーキが $' + d2 + '.50 です。この2つを買うと、合わせて何ドル払いますか？',
        tot + ' ユアン', [(d1 + d2) + ' ユアン', '$' + (d1 + d2) + '.50', (tot + 1) + ' ユアン'],
        '5角 ＋ 5角 ＝ 1ドルなので、 ' + d1 + ' ＋ ' + d2 + ' ＋ 1 ＝ ' + tot + ' ドルです！',
        { mode: 'fill', trap: '2つの5角がくり上がって1ドルになる' });
    },
    function () { // T18 [陷阱] 夠不夠錢？還欠多少元？
      var have = 50, p1 = 28, p2 = 34, need = p1 + p2 - have;
      return H.mkQ(2, 'けんたさんは50ドル紙幣を1枚だけ持っています。 ' + p1 + ' ドルの絵本と、 ' + p2 + ' ドルのつみ木を1箱買いたいです。持っているお金で足りますか？あと何ドル足りませんか？',
        '足りません、あと ' + need + ' ユアン', ['足ります、残り ' + need + ' ユアン', '足りません、あと22ドル', 'ぴったり'],
        '合計金額 ＝ ' + p1 + ' ＋ ' + p2 + ' ＝ ' + (p1 + p2) + ' ドル ＞ 50ドルなので、あと ' + (p1 + p2) + ' － 50 ＝ ' + need + ' 円です。',
        { mode: 'mc', trap: 'お金が足りるか判断し、差額を求める' });
    },
    function () { // T19 [高階] 買 3 件相同物品付 100 元找回（列式應用題）
      var p = H.ri(18, 28), tot = p * 3, change = 100 - tot;
      return H.mkQ(3, '（式を立てる文章問題）カラーねんどは1箱 ' + p + ' ドルです。おばさんは3箱買い、100ドル紙幣を1枚出しました。おつりは何ドルですか？',
        change + ' ユアン', [tot + ' ユアン', (100 - p) + ' ユアン', (change + 10) + ' ユアン'],
        '3箱の合計 ＝ ' + p + ' × 3 ＝ ' + tot + ' ドル、おつり ＝ 100 － ' + tot + ' ＝ ' + change + ' 円です。',
        { mode: 'word', trap: '先にかけ算で合計金額を出し、100ドルからおつりを求める' });
    },
    function () { // T20 [高階] 湊出剛好 80 元的最少紙幣張數
      return H.mkQ(3, '（チャレンジ問題）香港で現在使われている紙幣（10ドル、20ドル、50ドル、100ドル）を使ってちょうど「80ドル」を作るとき、【一番少ない】枚数で何枚必要ですか？また、どの紙幣を使いますか？',
        '3枚（50ドル、20ドル、10ドルを各1枚）',
        ['4枚（20ドルを4枚）', '2枚（50ドルと30ドル）', '8枚（10ドルを8枚）'],
        '30ドル紙幣はありません！一番少なくて、50ドル1枚 ＋ 20ドル1枚 ＋ 10ドル1枚 ＝ 3枚の紙幣が必要です。',
        { mode: 'mc', trap: 'お札の枚数を最小にする（30元札なし）' });
    }
  ];

  // =========================================================================
  // 12. MATH-P2-12-WEIGHT：天平比較與克（g）、公斤（kg）讀磅（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-12-WEIGHT'] = [
    function () { // T01 看天平傾斜判斷哪個較重（附 SVG）
      var leftHeavy = H.ri(0, 1) === 1;
      return H.mkQ(1, '図のてんびんを見て、りんごと梨はどちらが「重い」ですか？',
        leftHeavy ? 'りんごのほうが重い' : '梨のほうが重い',
        [leftHeavy ? '梨のほうが重い' : 'りんごのほうが重い', 'どちらも同じ重さ', 'くらべられない'],
        'てんびんが「下がった」ほうが重く、上がったほうが軽いので、' + (leftHeavy ? 'アップル' : 'ナシ') + 'のほうが重いです。',
        { mode: 'mc', svg: H.SVG2.balanceCompare('アップル', 'ナシ', leftHeavy ? -1 : 1) });
    },
    function () { // T02 讀 1000 g 磅秤（每大格 100 g，附 SVG）
      var g = H.pick([200, 300, 400, 600, 700, 800]);
      return H.mkQ(1, '図のはかり（大きい1めもりは 100 g）を見て、このビスケット1袋の重さは何グラム（g）ですか？',
        g + ' g', [(g + 100) + ' g', (g - 100) + ' g', (g / 10) + ' g'],
        '針が指しているのはちょうど ' + g + ' g。',
        { mode: 'fill', svg: H.SVG2.scale1kg(g) });
    },
    function () { // T03 1 公斤 ＝ 1000 克
      return H.mkQ(1, '1 キログラム（kg）は何グラム（g）ですか？',
        '1 000 グラム', ['100 グラム', '10 グラム', '500 グラム'],
        '1 キログラム ＝ 1 000 グラムです。', { mode: 'fill' });
    },
    function () { // T04 幾公斤化克
      var kg = H.ri(2, 8);
      return H.mkQ(1, kg + ' キログラムは何グラムですか？',
        (kg * 1000) + ' グラム', [(kg * 100) + ' グラム', (kg * 10) + ' グラム', (kg + 1000) + ' グラム'],
        kg + ' × 1 000 ＝ ' + (kg * 1000) + ' グラムです。', { mode: 'fill' });
    },
    function () { // T05 選擇合適重量單位（克或公斤）
      var pack = H.pick([
        ['ポテトチップス1袋（約 60 単位）', 'グラム（g）', 'キログラム（kg）', 'センチメートル（cm）', 'メートル（m）'],
        ['大きなスイカ1個（約 4 単位）', 'キログラム（kg）', 'グラム（g）', 'センチメートル（cm）', '営業時間'],
        ['硬貨1枚（約 5 単位）', 'グラム（g）', 'キログラム（kg）', 'メートル（m）', 'リットル（L）'],
        ['小学生1人の体重（約 25 単位）', 'キログラム（kg）', 'グラム（g）', 'センチメートル（cm）', 'ミリリットル（mL）']
      ]);
      return H.mkQ(1, '「' + pack[0] + '」の（　）に入る最も適切な重さの単位はどれですか？',
        pack[1], [pack[2], pack[3], pack[4]],
        '軽いものにはグラム（g）、重いものや人の体重にはキログラム（kg）を使います。', { mode: 'mc' });
    },
    function () { // T06 天平平衡表示一樣重（附 SVG）
      return H.mkQ(1, '図を見てください。てんびんの左右の皿が水平につり合っています。左の皿にはオレンジが1個、右の皿には 200 g のおもりが乗っています。このオレンジの重さは何グラムですか？',
        '200 グラム', ['100 グラム', '400 グラム', '0 グラム'],
        'てんびんが水平につり合っているのは左右が同じ重さということなので、オレンジの重さは 200 グラムです。',
        { mode: 'fill', svg: H.SVG2.balanceCompare('オレンジ1個', '200 g', 0) });
    },
    function () { // T07 半公斤等於 500 克
      return H.mkQ(1, '「半キログラム」は何グラムですか？',
        '500 グラム', ['50 グラム', '5 グラム', '250 グラム'],
        '1 000 グラムの半分は 500 グラムです。', { mode: 'fill' });
    },
    function () { // T08 兩包食物總重（克）
      var a = H.pick([250, 320, 450]), b = H.pick([180, 240, 350]), tot = a + b;
      return H.mkQ(1, 'ビスケット1袋の重さは ' + a + ' グラム、ピーナッツ1袋の重さは ' + b + ' グラムです。2袋合わせた重さは何グラムですか？',
        tot + ' グラム', [Math.abs(a - b) + ' グラム', (tot + 100) + ' グラム', (tot - 100) + ' グラム'],
        a + ' ＋ ' + b + ' ＝ ' + tot + ' グラムです。', { mode: 'fill' });
    },
    function () { // T09 幾包 250 克（或 500 克）湊成 1 公斤
      var g = H.pick([250, 500]), cnt = 1000 / g;
      return H.mkQ(1, 'バター1箱の重さは ' + g + ' グラムです。何箱合わせるとちょうど 1 キログラムになりますか？',
        cnt + ' 箱', [(cnt * 2) + ' 箱', (cnt + 1) + ' 箱', '10 箱'],
        '1 キログラム ＝ 1 000 グラムで、' + cnt + ' × ' + g + ' ＝ 1 000 グラムです。', { mode: 'fill' });
    },
    function () { // T10 1000 克減去用去的克數
      var use = H.pick([350, 450, 620, 740]), rem = 1000 - use;
      return H.mkQ(1, '1 キログラム入りの砂糖1袋のうち、ケーキ作りに ' + use + ' グラム使いました。残りは何グラムですか？',
        rem + ' グラム', [(use - 100) + ' グラム', (rem + 100) + ' グラム', (1000 + use) + ' グラム'],
        '1 000 － ' + use + ' ＝ ' + rem + ' グラムです。', { mode: 'fill' });
    },
    function () { // T11 兩件物件重量相差
      var a = H.pick([650, 780, 840]), b = H.pick([320, 410, 490]), diff = a - b;
      return H.mkQ(1, 'ランドセルの中の物語の本は ' + a + ' グラム、ノートは ' + b + ' グラムです。物語の本はノートより何グラム重いですか？',
        diff + ' グラム', [(a + b) + ' グラム', (diff + 100) + ' グラム', (diff - 10) + ' グラム'],
        a + ' － ' + b + ' ＝ ' + diff + ' グラムです。', { mode: 'fill' });
    },
    function () { // T12 比較 1 公斤與 950 克
      return H.mkQ(1, '「1 キログラム」と「950 グラム」を比べると、どちらが重いですか？また、何グラム重いですか？',
        '1 キログラムのほうが重く、50 グラム重い', ['950 グラムのほうが重く、949 グラム重い', 'どちらも同じ重さ', '1 キログラムのほうが重く、150 グラム重い'],
        '1 キログラム ＝ 1 000 グラム ＞ 950 グラムなので、1 000 － 950 ＝ 50 グラム重いです。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 讀 1000 g 磅秤的「半格（50 g）」（附 SVG）
      var g = H.pick([250, 350, 550, 750]);
      return H.mkQ(2, '図のはかり（大きい1めもりは 100 g、小さい1めもりは 50 g）を見てください。針は大きいめもりとめもりのちょうど真ん中を指しています。このバナナ1ふさの重さは何グラムですか？',
        g + ' g', [(g - 50) + ' g', (g + 50) + ' g', (g - 45) + ' g'],
        '小さい1めもりは 50 g なので、針が指しているのは ' + g + ' g です（5 g ではないので注意！）。',
        { mode: 'fill', svg: H.SVG2.scale1kg(g), trap: 'はかりの半めもりの読み方（100 g の半分は 50 g）' });
    },
    function () { // T14 [陷阱] 1 公斤棉花 vs 1 000 克鐵塊（體積大不代表較重！）
      return H.mkQ(2, '「1 キログラムのわた」と「1 000 グラムの鉄のかたまり」をそれぞれ、てんびんの左右の皿に乗せると、てんびんはどうなりますか？',
        '水平につり合う（どちらも同じ重さ）', ['鉄のかたまりのほうが下がる', 'わたのほうが下がる', 'わたが飛んでいく'],
        '1 キログラム ＝ 1 000 グラムなので、どちらも重さはまったく同じです。大きさや素材には関係ありません！',
        { mode: 'mc', trap: '材質や大きさで重さを判断してしまう間違い' });
    },
    function () { // T15 [陷阱] 三物傳遞天平推理（甲比乙重、乙比丙重 → 誰最輕？）
      return H.mkQ(2, 'てんびんで果物の重さをくらべました。りんごはオレンジより重く、梨はりんごより重いです。【一番軽い】果物はどれですか？（「一番軽い」を聞いていることに注意！）',
        'オレンジ', ['アップル', 'ナシ', 'くらべられない'],
        '重い順に並べると、梨 ＞ りんご ＞ オレンジ となるので、「オレンジ」が一番軽いです（一番重い梨と間違えないようにしましょう！）。',
        { mode: 'mc', trap: '3つのものの比較で一番軽いものを問う問題' });
    },
    function () { // T16 [陷阱] 1 個大球 ＝ 3 個小球，天平一對多代換！
      var sm = H.pick([100, 150, 200]), big = sm * 3;
      return H.mkQ(2, '図のてんびんはつり合っています。パイナップル1個の重さは、同じ大きさのレモン3個の重さと等しいです。レモン1個の重さが ' + sm + ' グラムのとき、パイナップル1個の重さは何グラムですか？',
        big + ' グラム', [sm + ' グラム', (sm * 2) + ' グラム', (sm + 3) + ' グラム'],
        sm + ' × 3 ＝ ' + big + ' グラムです。',
        { mode: 'fill', svg: H.SVG2.balanceCompare('パイナップル 1', 'レモン 3', 0), trap: 'てんびんの等量置き換え' });
    },
    function () { // T17 [陷阱] 連碗稱重求食物淨重（減空碗重！）
      var tot = H.pick([650, 750, 850]), bowl = 200, net = tot - bowl;
      return H.mkQ(2, 'おわんに入ったぶどうをおわんごとはかりに乗せると、全体の重さは ' + tot + ' グラムでした。空のおわんの重さが ' + bowl + ' グラムのとき、ぶどうだけの重さ（正味）は何グラムですか？',
        net + ' グラム', [(tot + bowl) + ' グラム', tot + ' グラム', (net - bowl) + ' グラム'],
        '正味の重さ ＝ ' + tot + ' － ' + bowl + ' ＝ ' + net + ' グラムです。',
        { mode: 'fill', trap: '容器ごとの重さから容器の重さを引き忘れる間違い' });
    },
    function () { // T18 [陷阱] 逆向比較（書包甲比乙重 300 g，知甲求乙）
      var a = 900, diff = 300, b = a - diff;
      return H.mkQ(2, 'Aの袋の果物は ' + a + ' グラムで、Bの袋より「重く」、その差は' + diff + ' グラムです。Bの袋の果物は何グラムですか？',
        b + ' グラム', [(a + diff) + ' グラム', (b + 100) + ' グラム', (a - 100) + ' グラム'],
        'Aのほうが重いということはBのほうが軽いので、ひき算を使います：' + a + ' － ' + diff + ' ＝ ' + b + ' グラムです。',
        { mode: 'fill', trap: '逆向きの比較（「重い」を見てひき算する問題）' });
    },
    function () { // T19 [高階] 磅秤上放 4 個相同蘋果共重 800 g，求每個重幾克（列式應用題）
      var n = 4, each = H.pick([150, 200, 220]), tot = n * each;
      return H.mkQ(3, '（式を書く文章題）同じ重さのオレンジ ' + n + ' 個をはかりに乗せると、合計で ' + tot + ' グラムになりました。オレンジ1個の重さは何グラムですか？',
        each + ' グラム', [(tot * n) + ' グラム', (tot - n) + ' グラム', (each + 50) + ' グラム'],
        'オレンジ1個の重さ ＝ ' + tot + ' ÷ ' + n + ' ＝ ' + each + ' グラムです。',
        { mode: 'word', trap: '合計の重さを等分して1個あたりの重さを求める' });
    },
    function () { // T20 [高階] 雙天平連環代換（1 瓜 ＝ 2 梨，1 梨 ＝ 3 桃 → 1 瓜 ＝ 6 桃！）
      return H.mkQ(3, '（チャレンジ問題）てんびんを見ると、メロン1個と梨2個が同じ重さで、梨1個ともも3個が同じ重さです。メロン1個は、もも何個と同じ重さですか？',
        '6', ['5', '3回', '4'],
        '梨2個 ＝ 2 × 3 ＝ もも6個なので、メロン1個はもも6個と同じ重さです（2 ＋ 3 ＝ 5 としないように注意しましょう！）。',
        { mode: 'mc', trap: '2段階のてんびんの置き換えはたし算ではなくかけ算を使う' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ja'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 13. MATH-P2-13-ANGLES：角的大小、直角、銳角與鈍角（20 種題型，附角 SVG！）
  // =========================================================================
  B.P2['MATH-P2-13-ANGLES'] = [
    function () { // T01 辨認直角（附 SVG）
      return H.mkQ(1, '図を見てください。これは何という角ですか？',
        '直角', ['鋭角', '鈍角', '平角'],
        '2つの辺が垂直に交わっていて（三角定規の直角とぴったり重なる）、これは直角です。',
        { mode: 'mc', svg: H.SVG2.angleShow(90, true) });
    },
    function () { // T02 辨認銳角（附 SVG）
      var deg = H.pick([35, 45, 55]);
      return H.mkQ(1, '図を見てください。この角は直角より小さいです。何という角ですか？',
        '鋭角', ['直角', '鈍角', '曲線'],
        '開き具合が直角より小さい角を「鋭角」といいます。',
        { mode: 'mc', svg: H.SVG2.angleShow(deg, false) });
    },
    function () { // T03 辨認鈍角（附 SVG）
      var deg = H.pick([120, 130, 140]);
      return H.mkQ(1, '図を見てください。この角は直角より大きいです。何という角ですか？',
        '鈍角', ['鋭角', '直角', '平角'],
        '開き具合が直角より大きく（直線よりは小さい）角を「鈍角」といいます。',
        { mode: 'mc', svg: H.SVG2.angleShow(deg, false) });
    },
    function () { // T04 角的組成要素
      return H.mkQ(1, '1つの「角」は何でできていますか？',
        '1つの頂点と2本のまっすぐな辺', ['2つの頂点と1本のまっすぐな辺', '1つの頂点と2本の曲線', '3つの頂点と3本のまっすぐな辺'],
        'どの角にも1つのとがった頂点と、頂点から伸びる2本のまっすぐな辺があります。', { mode: 'mc' });
    },
    function () { // T05 銳角、直角、鈍角大小排序（全對才給分）
      return H.mkQ(1, '「鈍角、鋭角、直角」を【小さい順】に並べなさい（すべて正解で得点）：',
        '鋭角 ＜ 直角 ＜ 鈍角', ['直角 ＜ 鋭角 ＜ 鈍角', '鈍角 ＜ 直角 ＜ 鋭角', '鋭角 ＜ 鈍角 ＜ 直角'],
        '鋭角は直角より小さく、鈍角は直角より大きいので、鋭角 ＜ 直角 ＜ 鈍角 です。', { mode: 'mc' });
    },
    function () { // T06 鐘面 3 時正（或 9 時正）夾角是直角（附鐘面 SVG）
      var h = H.pick([3, 9]);
      return H.mkQ(1, '図の時計の文字盤（' + h + ' 時ちょうど）を見て、短針と長針がつくる小さいほうの角は何という角ですか？',
        '直角', ['鋭角', '鈍角', '角ではない'],
        '3時ちょうどと9時ちょうどのとき、短針と長針はちょうど垂直になり、直角をつくります！',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T07 鐘面 2 時正（或 1 時正）夾角是銳角（附 SVG）
      var h = H.pick([1, 2, 10, 11]);
      return H.mkQ(1, '図の時計の文字盤（' + h + ' 時ちょうど）を見て、短針と長針がつくる小さいほうの角は何という角ですか？',
        '鋭角', ['直角', '鈍角', '円'],
        '開き具合が3時ちょうどの直角より小さいので、鋭角です。',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T08 鐘面 4 時正（或 5 時正）夾角是鈍角（附 SVG）
      var h = H.pick([4, 5, 7, 8]);
      return H.mkQ(1, '図の時計の文字盤（' + h + ' 時ちょうど）を見て、短針と長針がつくる小さいほうの角は何という角ですか？',
        '鈍角', ['鋭角', '直角', '角はない'],
        '開き具合が3時ちょうどの直角より大きいので、鈍角です。',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T09 數長方形有多少個直角
      return H.mkQ(1, '長方形の算数の教科書の表紙には、全部でいくつ直角がありますか？',
        '4', ['2 枚', '3回', '1 枚'],
        '長方形の4つの角はすべて直角です。', { mode: 'fill' });
    },
    function () { // T10 數三角尺上有幾個直角、幾個銳角
      return H.mkQ(1, '筆箱に入っている直角三角定規の3つの角は、それぞれ何という角ですか？',
        '1つの直角と2つの鋭角', ['3つとも直角', '1つの直角、1つの鋭角、1つの鈍角', '2つの直角と1つの鋭角'],
        '直角三角定規には必ず1つの直角と2つの鋭角があります。', { mode: 'mc' });
    },
    function () { // T11 檢驗直角的方法
      return H.mkQ(1, '手元に分度器がないとき、ある角が「直角」かどうかを最も正確に調べる方法はどれですか？',
        '三角定規の直角（または紙のかど）を当てて重ねて比べる',
        ['定規で2つの辺の長さを測る', '目だけでなんとなく予想する', '角の重さを量る'],
        '三角定規の直角の頂点と2つの辺をぴったり合わせて比べ、完全に重なれば直角です。', { mode: 'mc' });
    },
    function () { // T12 剪刀張開越大，角怎樣變化
      return H.mkQ(1, 'はさみの2枚の刃をどんどん大きく開いていくと、2枚の刃の間にできる角はどのように変化しますか？',
        'どんどん大きくなる', ['どんどん小さくなる', 'まったく変わらない', '曲線になる'],
        '角の大きさは、2本の辺の「開きぐあい」で決まります。大きく開くほど角も大きくなります！', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 角的大小與邊的長短「完全無關」！（頭號小二必考大伏！）
      return H.mkQ(2, '1つの鋭角の2本の直線の辺を、定規でそれぞれ 5 cm ずつ長くのばすと、この角の大きさはどうなりますか？',
        'まったく変わらない', ['大きくなる', '小さくなる', '直角になる'],
        '角の大きさは「2本の辺の開きぐあい」だけで決まり、辺の長さとはまったく関係ありません！',
        { mode: 'mc', trap: '辺が長いほど角が大きいと誤解しやすい' });
    },
    function () { // T14 [陷阱] 放大鏡看直角，直角仍是直角！（不會變鈍角！）
      return H.mkQ(2, 'けんたさんは「5倍の虫めがね」で、本にのっている直角を1つ見ました。虫めがねの中で見える角はどんな角ですか？',
        'やはり直角', ['鈍角になる', '直角5つ分になる', '鋭角になる'],
        '虫めがねは線を太く長く見せるだけで、2本の辺の開きぐあいは変わらないので、やはり直角です！',
        { mode: 'mc', trap: '虫めがねで見ると角が大きくなると誤解しやすい' });
    },
    function () { // T15 [陷阱] 黑板的大直角 vs 三角尺的小直角比較
      return H.mkQ(2, '「教室の大きな黒板の直角」と「手の中の小さな三角定規の直角」を比べると、どちらの角が大きいですか？',
        '2つの直角は同じ大きさ', ['大きな黒板の直角の方が大きい', '小さな三角定規の直角の方が大きい', 'くらべられない'],
        '世界中のすべての直角は開きぐあいがまったく同じで、同じ大きさです！',
        { mode: 'mc', trap: 'すべての直角は同じ大きさ' });
    },
    function () { // T16 [陷阱] 紅領巾（等腰鈍角三角形）有幾個銳角、幾個鈍角？
      return H.mkQ(2, '1つの鈍角三角形の3つの角のうち、鈍角は最大でいくつありますか？また、残りはどんな角ですか？',
        '鈍角は1つだけで、残りの2つはどちらも鋭角', ['鈍角が2つあってもよい', '鈍角が1つ、直角が1つ、鋭角が1つ', '3つとも鈍角'],
        '三角形には鈍角（または直角）は最大で1つしかなく、残りの2つは必ず鋭角になります！',
        { mode: 'mc', trap: '三角形の鈍角は最大1つまで' });
    },
    function () { // T17 [陷阱] 鐘面 3 時 30 分「不是」直角！（是銳角！附 SVG）
      return H.mkQ(2, '図の時計の「3時30分」について、時針と分針の間の角は直角・鋭角・鈍角のどれですか？（時針はすでに3を過ぎていることに気をつけましょう！）',
        '鋭角', ['直角', '鈍角', '平角'],
        '3時30分のとき、時針は3と4のちょうど真ん中にあり、6を指している分針とは大きい目もり 2.5 つ分しか離れていません（直角の3つ分より小さい）ので、鋭角です！',
        { mode: 'mc', svg: H.SVG2.clockFace(3, 30), trap: '3時半を直角と誤解しやすい（実際は鋭角）' });
    },
    function () { // T18 [陷阱] 兩條曲邊圍成的尖口不是角！
      return H.mkQ(2, '次のうち、算数でいう角が「ない」図形はどれですか？',
        '円', ['正方形', '三角形', '長方形'],
        '角の2本の辺は「直線」でなければなりません。円には曲線しかなく直線の辺がないため、角はありません。',
        { mode: 'mc', trap: '角の辺は直線でなければならない' });
    },
    function () { // T19 [高階] 數組合角（從同一頂點畫出 3 條射線共有 3 個角！）
      return H.mkQ(3, '（考えてみよう）同じ頂点 O から異なる向きに3本の直線を引きました（骨が3本ある開いた扇子のような形です）。図の中には全部でいくつの角がありますか？（合わせた大きな角も忘れずに数えましょう！）',
        '3回', ['2 枚', '1 枚', '6'],
        '左の小さな角1つ ＋ 右の小さな角1つ ＋ 2つを合わせた大きな角1つ ＝ 2 ＋ 1 ＝ 3つの角！',
        { mode: 'mc', trap: '角を数えるときに合わせた大きな角を忘れやすい' });
    },
    function () { // T20 [高階] 長方形紙剪去一個角後剩下多少個直角？（3 個！）
      return H.mkQ(3, '（考えてみよう）長方形の色紙の1つの角を直線で切り落としました（切り口は他の頂点を通りません）。残った五角形の紙には、いくつの「直角」が残っていますか？',
        '3つの直角（ほかに鈍角が2つ増えます）', ['4つの直角', '2つの直角', '5つの直角'],
        'もとの4つの直角のうち1つが切り落とされて3つの直角が残り、新しい切り口に鈍角が2つできます！',
        { mode: 'mc', trap: '長方形の1つの角を切り落とすと直角は3つ残る' });
    }
  ];

  // =========================================================================
  // 14. MATH-P2-14-PERP：垂直線（20 種題型，附垂直線 SVG！）
  // =========================================================================
  B.P2['MATH-P2-14-PERP'] = [
    function () { // T01 辨認垂直線（附 SVG）
      return H.mkQ(1, '図を見てください。直角に交わっているこの2本の直線を何といいますか？',
        '垂線（互いに垂直）', ['平行線', '曲線', '斜線'],
        '2本の直線が直角に交わるとき、その2本は互いに垂直（垂線）であるといいます。',
        { mode: 'mc', svg: H.SVG2.perpFig('perp') });
    },
    function () { // T02 辨認非垂直的斜交線（附 SVG）
      return H.mkQ(1, '図の交わっている2本の直線を見て、これらは互いに垂直ですか？',
        'いいえ、交わってできる角が直角ではないからです', ['はい、交わっていれば必ず垂直です', 'はい、どちらも直線だからです', 'くらべられない'],
        '直角ではなく鋭角と鈍角に交わっているので、垂直ではありません！',
        { mode: 'mc', svg: H.SVG2.perpFig('slanted') });
    },
    function () { // T03 生活中的垂直線實例
      var good = H.pick(['算数の教科書のとなり合う2つの辺', '黒板のとなり合う横の辺と縦の辺', '十字の横の木と縦の木の交わる部分', '正方形のタイルのとなり合う2つの辺']);
      return H.mkQ(1, '次のうち、「互いに垂直な線」を最もよく表しているものはどれですか？',
        good, ['まっすぐな線路の平行な2本のレール', 'アルファベット「V」の2本の辺', '斜めになったすべり台の左右の手すり'],
        good + ' は直角に交わっており、垂直な直線の組です。', { mode: 'mc' });
    },
    function () { // T04 長方形有多少對互相垂直的相鄰邊
      return H.mkQ(1, '1つの長方形には、互いに垂直なとなり合う辺の組（つまり直角の角）が全部でいくつありますか？',
        '4組', ['2組', '1組', '8組'],
        '長方形には4つの直角があり、それぞれの直角に互いに垂直なとなり合う辺が1組ずつあるので、全部で4組です。', { mode: 'fill' });
    },
    function () { // T05 辨認大寫字母中的垂直線
      var good = H.pick(['L', 'T', 'H', 'E', 'F']);
      return H.mkQ(1, '標準的な活字体のアルファベット大文字の中で、「互いに垂直な線分」をふくむ文字はどれですか？',
        good, ['V', 'W', 'Z'],
        '文字 ' + good + ' の横線と縦線は直角に交わって垂直です。V・W・Z はすべて斜めに交わる鋭角です。', { mode: 'mc' });
    },
    function () { // T06 漢字中的垂直線
      var good = H.pick(['十', '工', '土', '王', '田']);
      return H.mkQ(1, '次の漢字（活字体）のうち、互いに垂直な画をふくむものはどれですか？',
        good, ['人', '八', '入'],
        '「' + good + '」の横画と縦画は直角に交わり、互いに垂直です。', { mode: 'mc' });
    },
    function () { // T07 畫垂直線的工具
      return H.mkQ(1, '1つの点を通ってある直線に正確な垂線を引くとき、最も適した道具はどれですか？',
        '直角三角定規', ['コンパス', '消しゴム', 'たこ糸'],
        '三角定規の直角をはさむ辺の1つを直線にぴったり合わせ、もう1つの辺にそって線を引けば垂線が引けます。', { mode: 'mc' });
    },
    function () { // T08 直角記號的畫法
      return H.mkQ(1, '算数の図形で、2本の垂線が交わる場所には、互いに垂直であることを表すためにふつうどんな記号をかきますか？',
        '小さな正方形の印（直角マーク）', ['小さな丸', '波線', '星印'],
        '交わる角に小さな正方形の直角マークをかくと、2本の線が直角に交わって垂直であることを表します。', { mode: 'mc' });
    },
    function () { // T09 兩條垂直線相交形成幾個直角（十字形）
      return H.mkQ(1, '2本の直線が「十」の字のように垂直に交わるとき、交点のまわりに直角は全部でいくつできますか？',
        '4', ['1 枚', '2 枚', '3回'],
        '十字に交わった4つの角はすべて直角なので、全部で4つです！', { mode: 'fill' });
    },
    function () { // T10 T 字形垂直線形成幾個直角
      return H.mkQ(1, 'アルファベット「T」の横線と縦線は互いに垂直です。交わる場所には全部でいくつの直角がありますか？',
        '2 枚', ['1 枚', '4', '0個'],
        '「T」の交点の左右に1つずつ直角があるので、全部で2つの直角があります。', { mode: 'fill' });
    },
    function () { // T11 L 字形垂直線形成幾個直角
      return H.mkQ(1, 'アルファベット「L」の縦線と下の横線は互いに垂直です。角にはいくつの直角がありますか？',
        '1 枚', ['2 枚', '4', '0個'],
        '「L」には内側に1つだけ直角があります。', { mode: 'fill' });
    },
    function () { // T12 等邊三角形有沒有垂直線
      return H.mkQ(1, '「正三角形」の3つの辺の中に、互いに垂直な辺はありますか？',
        'ない（3つの角がすべて鋭角だから）', ['1組ある', '2組ある', '3組ある'],
        '正三角形には直角がないため、互いに垂直な辺はありません。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 斜著擺放的兩條直線也可以互相垂直！（頭號小二必考大伏！附 SVG）
      return H.mkQ(2, '図を見てください。斜めに置かれたこの2本の直線は直角に交わっています。これらは「垂直な直線（垂線）」ですか？',
        'はい、直角に交わっていれば垂線であり、縦と横である必要はありません',
        ['いいえ、垂線は1本が水平でもう1本がまっすぐ縦でなければなりません', 'いいえ、線が斜めだからです', '鋭角の線としか言えません'],
        '「互いに垂直」とは2本の線の間の角が直角（90°）であることをいうので、図形全体を回転させて斜めに置いても、やはり互いに垂直です！',
        { mode: 'mc', svg: H.SVG2.perpFig('tiltedPerp'), trap: '斜めの垂線を垂直ではないと誤解しやすい' });
    },
    function () { // T14 [陷阱] 兩條線目前沒碰到，延長後垂直相交也是垂直線概念
      return H.mkQ(2, '1つの正方形が2本の対角線で4つに分けられています。正方形の「2本の対角線」はどんな関係ですか？',
        '互いに垂直（4つの直角に交わる）', ['互いに平行', '交わらない', '鈍角に交わる'],
        '正方形の2本の対角線は中心で互いに垂直に交わります！',
        { mode: 'mc', trap: '正方形の対角線は互いに垂直' });
    },
    function () { // T15 [陷阱] 點到直線的最短距離是「垂直線段」！（過馬路走直線）
      return H.mkQ(2, 'さくらさんはまっすぐなプールのふちから 3 m 離れたところに立っています。「最も短い道のり」でプールのふちまで歩くには、どの道を通ればよいですか？',
        'プールのふちに垂直な直線にそって歩く', ['斜め左に向かって歩く', '斜め右に向かって歩く', '曲がった道を通って歩く'],
        '1つの点から直線に引いたすべての線の中で、「垂直に引いた線分が最も短い」です！',
        { mode: 'mc', trap: '点から直線への垂線が最短' });
    },
    function () { // T16 [陷阱] 字母「H」裏共有多少個直角（4 個！）
      return H.mkQ(2, '活字体のアルファベット大文字「H」では、真ん中の横線が左右の縦線とそれぞれ垂直に交わっています。全部でいくつの直角ができていますか？',
        '4', ['2 枚', '1 枚', '8つ'],
        '左の交点の上下に1つずつ（2つ）、右の交点の上下に1つずつ（2つ）あるので、全部で4つの直角です！',
        { mode: 'fill', trap: '文字Hの直角を数えるとき上下両側を見落としやすい' });
    },
    function () { // T17 [陷阱] 過直線外一點能畫多少條垂直線？（只能畫 1 條！）
      return H.mkQ(2, '直線の外にある1つの点 P を通って、この直線に垂線を引くとき、最大で何本引けますか？',
        '1本しか引けない', ['2本引ける', '何本でも引ける', '1本も引けない'],
        '直線の外にある1つの点を通って、その直線に垂直な直線は1本だけ引けます！',
        { mode: 'mc', trap: '直線外の1点を通る垂線は1本だけ' });
    },
    function () { // T18 [陷阱] 垂直是「互相」的（不能只說一條線是垂直線）
      return H.mkQ(2, '直線 A と直線 B が直角に交わっています。次のうち最も正しい言い方はどれですか？',
        '直線 A は直線 B に垂直であり、直線 B も直線 A に垂直である（互いに垂直）',
        ['直線 A だけが垂線であり、直線 B はちがう', '横向きの線だけを垂線という', '2本の線は互いに平行である'],
        '垂直とは2本の直線の間の「お互いの」関係なので、片方だけを単独で垂線ということはできません。',
        { mode: 'mc', trap: '垂直の関係は相互に成り立つ' });
    },
    function () { // T19 [高階] 漢字「田」字格共有多少個小直角？（思考題）
      return H.mkQ(3, '（考えてみよう）定規を使って、4つの小さな正方形からなる「田」の形をかきました。4つの小さな正方形には全部でいくつの 90° の直角がありますか？（それぞれの小さな正方形に4つの角があります）',
        '16個', ['4', '8つ', '12 個'],
        'それぞれの小さな正方形の内側に4つの直角があるので、4 × 4 ＝ 16個の直角になります！',
        { mode: 'fill', trap: '田の字マス 4×4＝16 個の内側の直角' });
    },
    function () { // T20 [高階] 兩條垂直線與第三條線構成直角三角形
      return H.mkQ(3, '（チャレンジ問題）紙にまず垂直に交わる2本の直線 AB と BC（点 B で交わる）をかき、点 A と点 C を直線で結ぶと、どのような図形ができますか？',
        '直角三角形', ['正方形', '長方形', '正三角形'],
        '3本の直線で囲まれた三角形で、角 B が直角なので、必ず直角三角形になります！',
        { mode: 'mc', trap: '垂直な2本の直線の端を結ぶと必ず直角三角形になる' });
    }
  ];

  // =========================================================================
  // 15. MATH-P2-15-QUADS：正方形與長方形的邊角特性（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-15-QUADS'] = [
    function () { // T01 正方形的核心特性
      return H.mkQ(1, '「正方形」について、次のうち完全に正しい説明はどれですか？',
        '4つの辺の長さがすべて等しく、4つの角がすべて直角である',
        ['向かい合う辺の長さだけが等しく、4つの角がすべて直角である', '4つの辺の長さが等しいが、直角はない', '3つの角だけが直角である'],
        '正方形は「4つの辺がすべて等しい ＋ 4つの角がすべて直角」を同時に満たします。', { mode: 'mc' });
    },
    function () { // T02 長方形的核心特性
      return H.mkQ(1, '「長方形」について、次のうち「正しい」説明はどれですか？',
        '向かい合う辺の長さが等しく、4つの角がすべて直角である',
        ['4つの辺の長さが必ずすべて等しい', '2つの角だけが直角である', '平行な辺がない'],
        '長方形は向かい合う2組の辺がそれぞれ等しく、4つの角がすべて直角です。', { mode: 'mc' });
    },
    function () { // T03 已知正方形一邊求另外三邊
      var s = H.ri(5, 16);
      return H.mkQ(1, 'ある正方形の1つの辺の長さが ' + s + ' cm のとき、残りの3つの辺の長さはそれぞれ何 cm ですか？',
        'すべて ' + s + ' cm', ['すべて ' + (s * 2) + ' cm', 'わからない', 'それぞれ ' + s + '、' + (s + 2) + '、' + (s + 2) + ' cm'],
        '正方形は4つの辺の長さがすべて等しいので、どの辺も ' + s + ' cm。', { mode: 'mc' });
    },
    function () { // T04 已知長方形長與闊求另外兩邊
      var L = H.ri(9, 18), W = H.ri(4, 8);
      return H.mkQ(1, '長方形の上の辺の長さが ' + L + ' cm、左の辺の長さが ' + W + ' cm です。下の辺と右の辺の長さはそれぞれ何 cm ですか？',
        '下の辺 ' + L + ' cm、右の辺 ' + W + ' cm',
        ['下の辺 ' + W + ' cm、右の辺 ' + L + ' cm', '2本とも ' + L + ' cm', '2本とも ' + W + ' cm'],
        '長方形は向かい合う辺が等しいので、下の辺 ＝ 上の辺 ＝ ' + L + ' cm、右の辺 ＝ 左の辺 ＝ ' + W + ' cm。', { mode: 'mc' });
    },
    function () { // T05 正方形與長方形的相同點
      return H.mkQ(1, '正方形と長方形にはどのような「共通点」がありますか？',
        'どちらも4本の直線で囲まれ、向かい合う辺が等しく、4つの角がすべて直角である',
        ['4つの辺が必ずすべて等しい', 'どちらも直角が2つしかない', 'どちらも四角形ではない'],
        'どちらも四角形で、4つの角が直角で、向かい合う辺が等しく平行です。', { mode: 'mc' });
    },
    function () { // T06 選飲管砌長方形
      return H.mkQ(1, '4本のストローで「長方形」を作りたいとき、どの組のストローを選べばよいですか？',
        '5 cm、5 cm、8 cm、8 cm', ['5 cm、6 cm、7 cm、8 cm', '4 cm、4 cm、4 cm、7 cm', '3 cm、5 cm、8 cm、8 cm'],
        '長方形は向かい合う辺が等しいので、同じ長さのストローが2組（5と5、8と8）必要です。', { mode: 'mc' });
    },
    function () { // T07 選飲管砌正方形
      return H.mkQ(1, '4本のストローで正方形を作るには、この4本のストローの長さはどうでなければなりませんか？',
        '4本の長さがすべて同じ', ['長いのが2本、短いのが2本', '3本が同じ長さで、1本だけ違う', '4本の長さがすべて違う'],
        '正方形の4つの辺はすべて同じ長さでなければなりません。', { mode: 'mc' });
    },
    function () { // T08 正方形四邊總長（周界概念預熱）
      var s = H.ri(4, 9);
      return H.mkQ(1, '針金で1辺が ' + s + ' cm の正方形を作るとき、針金は全部で何 cm 必要ですか？',
        (s * 4) + ' cm', [(s * 2) + ' cm', (s + 4) + ' cm', (s * 3) + ' cm'],
        '4つの辺が等しいので：' + s + ' × 4 ＝ ' + (s * 4) + ' cm。', { mode: 'fill' });
    },
    function () { // T09 長方形四邊總長
      var L = H.ri(7, 12), W = H.ri(3, 6), tot = L + L + W + W;
      return H.mkQ(1, '長方形のカードのたてが ' + L + ' cm、横が ' + W + ' cm のとき、4つの辺の長さの合計は何 cm ですか？',
        tot + ' cm', [(L + W) + ' cm', (L * W) + ' cm', (2 * L + W) + ' cm'],
        L + ' ＋ ' + W + ' ＋ ' + L + ' ＋ ' + W + ' ＝ ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T10 釘板圍正方形（每邊格數相同）
      var g = H.ri(3, 6);
      return H.mkQ(1, '正方形のジオボード（点図板）で正方形を作るとき、上の辺が ' + g + ' マス分なら、左の辺は何マス分になりますか？',
        g + ' マス', [(g * 2) + ' マス', (g - 1) + ' マス', (g + 1) + ' マス'],
        '正方形は4つの辺の長さが等しいので、どの辺も ' + g + ' マス分です。', { mode: 'fill' });
    },
    function () { // T11 四邊形基本邊與頂點數
      return H.mkQ(1, 'すべての四角形には、必ず何本の辺と何個の頂点がありますか？',
        '4本の辺、4個の頂点', ['3本の辺、3個の頂点', '4本の辺、2個の頂点', '5本の辺、5個の頂点'],
        '四角形はその名の通り、4本の辺と4つの角（頂点）があります。', { mode: 'mc' });
    },
    function () { // T12 兩個相同正方形並排拼成甚麼圖形
      return H.mkQ(1, 'まったく同じ大きさの2つの正方形を横に並べてつなげると、どのような図形ができますか？',
        '長方形', ['正方形', '三角形', '円'],
        '並べてつなげると横の長さがもとの2倍になり、たての長さは変わらず、4つの角も直角のままなので、長方形ができます！', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 香港集合包含定義：正方形是特殊的長方形！（核心必考！）
      return H.mkQ(2, '香港の小学校算数の四角形の分類によると、次のうち「正しい」説明はどれですか？',
        '正方形は特別な長方形である（正方形は長方形の仲間に入る）',
        ['正方形は長方形の仲間に入らない', 'すべての長方形は正方形である', '長方形は四角形ではない'],
        '長方形の定義は「4つの角がすべて直角で、向かい合う辺が等しい」ことで、正方形はこの条件を完全に満たすため、正方形は特別な長方形です！',
        { mode: 'mc', trap: '香港の包含定義：正方形は長方形に含まれる' });
    },
    function () { // T14 [陷阱] 旋轉 45° 斜放的正方形「仍然是正方形」（不是變了菱形就不是正方形！）
      return H.mkQ(2, '正方形の紙を 45° 回転させて角が上に来るように置く（ダイヤのように）と、それはまだ正方形ですか？',
        'やはり正方形です（図形は回転しても形は変わりません）',
        ['いいえ、三角形に変わりました', 'いいえ、正方形は平らに置かなければなりません', '直角のない図形に変わります'],
        '回転しても辺の長さや直角は変わりません！4つの辺が等しく、4つの角がすべて直角のままなので、やはり正方形です！',
        { mode: 'mc', trap: '45° 回転しても正方形は正方形のまま' });
    },
    function () { // T15 [陷阱] 從長方形紙剪出「最大」正方形，邊長等於長方形的「闊」！
      var L = H.ri(11, 18), W = H.ri(6, 10);
      return H.mkQ(2, 'たて ' + L + ' cm、横が ' + W + ' cm の長方形の紙から「いちばん大きい正方形」を切り取るとき、この正方形の1辺の長さは何 cm ですか？',
        W + ' cm', [L + ' cm', (L - W) + ' cm', Math.round((L + W) / 2) + ' cm'],
        '正方形は4つの辺の長さが等しいので、短い方の「横（幅）」を1辺にするのが最大です：' + W + ' cm（もし ' + L + ' cm にすると紙の幅が足りません！）。',
        { mode: 'fill', trap: '長方形から最大の正方形を切り取るとき、1辺は短い方の辺と同じにする' });
    },
    function () { // T16 [陷阱] 承上：剪去最大正方形後，餘下的長方形長與闊是多少？
      var L = 14, W = 9; // 餘下 9 cm × 5 cm！
      return H.mkQ(2, 'たて ' + L + ' cm、横が ' + W + ' cm の長方形の紙からいちばん大きい正方形（1辺 ' + W + ' cm）を切り取ったあと、残った小さい長方形のたてと横はそれぞれ何 cm ですか？',
        W + ' cm と ' + (L - W) + ' cm',
        [L + ' cm と ' + (L - W) + ' cm', (L - W) + ' cm と ' + (L - W) + ' cm', W + ' cm と ' + W + ' cm'],
        'もとのたて ' + L + ' cm から ' + W + ' cm を引くと残りは ' + (L - W) + ' cm、もう一方の辺はそのまま ' + W + ' cm！',
        { mode: 'mc', trap: '最大の正方形を切り取ったあとに残る長方形の大きさ' });
    },
    function () { // T17 [陷阱] 最少用多少個相同的正方形才能拼成一個「更大」的正方形？（4 個，不是 2 個！）
      return H.mkQ(2, '同じ大きさの小さい正方形のカードを重ならないように並べて「もっと大きい正方形」を作るには、最低何枚必要ですか？',
        '4枚（2 × 2）', ['2枚', '3枚', '6枚'],
        '2枚では長方形、3枚ではL字形や長い棒になり、もっと大きい正方形を作るには最低 2 × 2 ＝ 4 枚必要です！',
        { mode: 'mc', trap: '大きい正方形を作るには最低4個必要（2個ではない）' });
    },
    function () { // T18 [陷阱] 已知四邊總長求正方形邊長
      var s = H.ri(6, 12), tot = s * 4;
      return H.mkQ(2, '長さ ' + tot + ' センチメートルのひもでちょうど正方形を1つ作るとき、この正方形の1辺の長さは何センチメートルですか？',
        s + ' センチメートル', [(tot / 2) + ' センチメートル', (tot - 4) + ' センチメートル', (s + 2) + ' センチメートル'],
        '正方形は4つの辺が等しいので：' + tot + ' ÷ 4 ＝ ' + s + ' センチメートルです。',
        { mode: 'fill', trap: '全体の長さから正方形の1辺の長さを逆算する' });
    },
    function () { // T19 [高階] 數「田」字格內共有多少個正方形（4 小 ＋ 1 大 ＝ 5 個！）
      return H.mkQ(3, '（チャレンジ問題）同じ大きさの小さい正方形を4つ並べて「田」の字の形を作りました。図全体の中に正方形は全部で何個見つけられますか？（外わくの大きい正方形も数え忘れないように！）',
        '5', ['4', '6', '8つ'],
        '小さい正方形4個 ＋ 外わくの大きい正方形1個 ＝ 5個の正方形！',
        { mode: 'fill', trap: '組み合わせ図形で外わくの大きい正方形を数え忘れる' });
    },
    function () { // T20 [高階] 數 3 格並排長條中共有多少個長方形（3＋2＋1 ＝ 6 個！）
      return H.mkQ(3, '（チャレンジ問題）3つの小さい長方形を横に一列につなげて長い帯にしました（3両つながった電車のように）。図の中に大小合わせて何個の長方形が見つけられますか？',
        '6', ['3回', '4', '5'],
        '1つ分が3個 ＋ 2つつながりが2個 ＋ 3つつながりの大きい長方形が1個 ＝ 3 ＋ 2 ＋ 1 ＝ 6個の長方形！',
        { mode: 'fill', trap: '長方形を数えるときに2つ分と3つ分の合体を数え忘れる' });
    }
  ];

  // =========================================================================
  // 16. MATH-P2-16-COMPASS：四個主要方向（東、南、西、北，20 種題型）
  // =========================================================================
  function genMap2() {
    var ps = H.pickN(['学校', '公園', 'モール', 'プール', '図書館', '駅', '郵便局', 'あずまや'], 5);
    return { N: ps[0], S: ps[1], E: ps[2], W: ps[3], C: ps[4], svg: H.SVG2.compass4(ps[0], ps[1], ps[2], ps[3], ps[4]) };
  }

  B.P2['MATH-P2-16-COMPASS'] = [
    function () { // T01 看十字地圖讀北方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, '図を見て、「' + m.N + '」は「' + m.C + '」のどちらの方角にありますか？',
        '北', ['南', '東部', '西'],
        '方位記号が上を北と示しているので、' + m.N + '順番に見たとき、' + m.C + 'の上、つまり北です。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 看十字地圖讀南方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, '図を見て、「' + m.S + '」は「' + m.C + '」のどちらの方角にありますか？',
        '南', ['北', '東部', '西'],
        '上が北、下が南なので、' + m.S + '順番に見たとき、' + m.C + 'の下、つまり南です。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 看十字地圖讀東方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, '図を見て、「' + m.E + '」は「' + m.C + '」のどちらの方角にありますか？',
        '東部', ['西', '北', '南'],
        '左が西、右が東なので、' + m.E + '順番に見たとき、' + m.C + 'の右、つまり東です。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T04 看十字地圖讀西方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, '図を見て、「' + m.W + '」は「' + m.C + '」のどちらの方角にありますか？',
        '西', ['東部', '北', '南'],
        '左が西、右が東なので、' + m.W + '順番に見たとき、' + m.C + 'の左、つまり西です。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T05 給方向找地點（附 SVG）
      var m = genMap2();
      var pack = H.pick([['北', m.N], ['南', m.S], ['東部', m.E], ['西', m.W]]);
      var bads = [m.N, m.S, m.E, m.W].filter(function (x) { return x !== pack[1]; });
      return H.mkQ(1, '図を見て、「' + m.C + '」【' + pack[0] + '】にあるのは何という場所ですか？',
        pack[1], bads,
        'まず' + m.C + 'から' + pack[0] + 'の方を見ると、ちょうど' + pack[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T06 太陽升起與落下方向
      return H.mkQ(1, '毎日、朝に太陽はどちらの方角から昇り、夕方にどちらの方角へ沈みますか？',
        '東から昇り、西へ沈む', ['西から昇り、東へ沈む', '北から昇り、南へ沈む', '南から昇り、北へ沈む'],
        '太陽は東から昇り、西へ沈みます。', { mode: 'mc' });
    },
    function () { // T07 東與西相對、南與北相對
      var pack = H.pick([['東部', '西'], ['西', '東部'], ['北', '南'], ['南', '北']]);
      return H.mkQ(1, '「' + pack[0] + '」と正反対の方角はどれですか？',
        pack[1], [pack[0], pack[0] === '東部' || pack[0] === '西' ? '北' : '東部', pack[0] === '東部' || pack[0] === '西' ? '南' : '西'],
        '東と西が反対で、南と北が反対です。', { mode: 'mc' });
    },
    function () { // T08 面向北方時的左右前後
      return H.mkQ(1, '「北」を向いて立っているとき、後ろ・左・右はそれぞれどの3つの方角ですか？',
        '後ろは南、左は西、右は東',
        ['後ろは南、左は東、右は西', '後ろは東、左は西、右は南', '後ろは西、左は南、右は東'],
        '北を向いているとき：前が北、後ろが南、左が西、右が東です。', { mode: 'mc' });
    },
    function () { // T09 面向東方時的左右前後
      return H.mkQ(1, '朝、けんたさんは昇ったばかりの太陽（東）を向いて立っています。けんたさんの後ろはどちらの方向ですか？',
        '西', ['東部', '北', '南'],
        '東を向いていると、後ろは必ず反対側の西になります。', { mode: 'mc' });
    },
    function () { // T10 順時針四方向順序
      return H.mkQ(1, '方位磁針で、「北」から「時計回り」の順にどの方向を通りますか？',
        '北 → 東 → 南 → 西', ['北 → 西 → 南 → 東', '北 → 南 → 東 → 西', '東 → 北 → 西 → 南'],
        '時計回りの覚え方：「北、東、南、西」。', { mode: 'mc' });
    },
    function () { // T11 辨別指南針工具用途
      return H.mkQ(1, '遠足で道に迷ったとき、東・南・西・北の方向を調べるのに役立つ道具はどれですか？',
        '方位磁針（コンパス）', ['じょうぎ', 'はかり', '計量カップ'],
        '方位磁針は地磁気を利用して南北の方向を指します。', { mode: 'mc' });
    },
    function () { // T12 由南走到北（經過中心，附 SVG）
      var m = genMap2();
      return H.mkQ(1, '図を見てください。さくらさんは「' + m.S + '」を出発し、「' + m.C + '」を通って「' + m.N + '」まで歩きました。ずっとどちらの方向に歩いていますか？',
        '北', ['南', '東部', '西'],
        '下からまっすぐ上に進んでいるので、方向は北です。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 參考點互換：「A 在 B 的東方 → B 在 A 的哪一方？」
      var pl = H.pickTwo(H.PLACES);
      return H.mkQ(2, pl[0] + '順番に見たとき、' + pl[1] + 'の東です。では、' + pl[1] + '順番に見たとき、' + pl[0] + 'のどちらの方向ですか？',
        '西', ['東部', '北', '南'],
        '見る位置が入れかわると、方向は必ず反対になります：' + pl[1] + '順番に見たとき、' + pl[0] + 'の西です！',
        { mode: 'mc', trap: '基準となる場所が入れかわると方向が反対になる' });
    },
    function () { // T14 [陷阱] 面向「南方」時，左面是東方、右面是西方！（勿套用左西右東！）
      return H.mkQ(2, 'あおいさんは「南」を向いて立っています。あおいさんの【右】はどちらの方向ですか？（「右は東」と丸暗記しないように気をつけましょう！）',
        '西', ['東部', '北', '南'],
        '南を向くと体が半回転するため、左が東、右が西になります！',
        { mode: 'mc', trap: '南を向くと左右の方向が入れかわる' });
    },
    function () { // T15 [陷阱] 面向「西方」時，右面是北方！
      return H.mkQ(2, '夕方、はるとさんは沈む夕日（西）を向いて立っています。はるとさんの【右】はどちらの方向ですか？',
        '北', ['南', '東部', '西'],
        '西を向いているとき、時計回りに西→北と考えると、右はちょうど北になります！',
        { mode: 'mc', trap: '西を向いているときは右が北' });
    },
    function () { // T16 [陷阱] 非中心參考點問答（「中心在東邊建築的哪一方」，附 SVG）
      var m = genMap2();
      return H.mkQ(2, '図を見て、「' + m.C + '」は「' + m.E + '」のどちらの方向ですか？（「' + m.E + '」を中心にして見ることに気をつけましょう！）',
        '西', ['東部', '北', '南'],
        '立つ場所（' + m.E + '）から見た' + m.C + 'は左側、つまり西です！',
        { mode: 'mc', svg: m.svg, trap: '中心の地点が図のまん中ではない場合' });
    },
    function () { // T17 [陷阱] 兩步路線（先向西、再向南，附 SVG）
      var m = genMap2();
      return H.mkQ(2, '図を見てください。けんたさんは「' + m.E + '」からまず「' + m.C + '」へ歩き、次に「' + m.S + '」へ歩きました。順にどの2つの方向に歩きましたか？',
        'まず西へ進み、次に南へ進む', ['まず東へ進み、次に南へ進む', 'まず西へ進み、次に北へ進む', 'まず南へ進み、次に西へ進む'],
        m.E + ' → ' + m.C + ' は左（西）向き、' + m.C + ' → ' + m.S + ' は下（南）向きです。',
        { mode: 'mc', svg: m.svg, trap: '2回続けて進む方向の判断' });
    },
    function () { // T18 [陷阱] 吹「北風」是從北方吹向南方！
      return H.mkQ(2, '冬に「北風」（北から吹いてくる風）が吹くと、運動場の旗はどちらの方向になびきますか？',
        '南', ['北', '東部', '西'],
        '北風は北から南へ吹く風なので、旗は南の方へなびきます！',
        { mode: 'mc', trap: '風向きは風が吹いてくる方向、旗は反対方向になびく' });
    },
    function () { // T19 [高階] 根據線索排列四座建築位置（推理題）
      return H.mkQ(3, '（すいり問題）4つのお店が西から東へ横一列に並んでいます。パン屋は本屋の西にあり、おもちゃ屋は本屋の東にあり、花屋はパン屋の西にあります。いちばん【西】にあるのはどのお店ですか？',
        '花屋', ['パン屋', '書店', 'おもちゃ屋'],
        '西から東への並び順：花屋 → パン屋 → 本屋 → おもちゃ屋。いちばん西は花屋です！',
        { mode: 'mc', trap: '東西の横一列の条件整理・すいり' });
    },
    function () { // T20 [高階] 兩次連續轉向定位
      return H.mkQ(3, '（考えてみよう）けんたさんはもともと「北」を向いていました。まず「右を向き」、次に「後ろを向き」ました。最後にどちらの方向を向いていますか？',
        '西', ['東部', '南', '北'],
        '北向き → 右を向くと「東」向き → さらに後ろ（反対方向）を向くと「西」向きになります！',
        { mode: 'mc', trap: '続けて右向き・後ろ向きになる' });
    }
  ];

  // =========================================================================
  // 17. MATH-P2-17-PICTO：象形圖（一格代表 1，20 種題型，全數附零劇透 SVG！）
  // =========================================================================
  function genPicto() {
    var cats = H.pickN(['アップル', 'オレンジ', 'バナナ', 'ブドウ', 'スイカ', 'イチゴ'], 4);
    var vals = H.shuffle([3, 5, 6, 8]);
    return { cats: cats, vals: vals, svg: H.SVG2.pictoChart(cats, vals, '人') };
  }

  B.P2['MATH-P2-17-PICTO'] = [
    function () { // T01 點數單項數量（附 SVG）
      var p = genPicto(), idx = H.ri(0, 3);
      return H.mkQ(1, '下の絵グラフ（● 1つが 1人を表します）を見てください。「' + p.cats[idx] + '」が好きな人は何人いますか？',
        p.vals[idx] + ' 人', [(p.vals[idx] + 1) + ' 人', (p.vals[idx] - 1) + ' 人', (p.vals[idx] + 2) + ' 人'],
        '「' + p.cats[idx] + '」の列の ● を数えると、全部で ' + p.vals[idx] + ' 個 ＝ ' + p.vals[idx] + ' 人。',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T02 找出最多人喜歡的項目（SVG）
      var p = genPicto(), mx = Math.max.apply(null, p.vals), idx = p.vals.indexOf(mx);
      return H.mkQ(1, '下の絵グラフを見てください。みんなにいちばん人気があるくだものはどれですか？',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        p.cats[idx] + ' には全部で ' + mx + ' 個の ● があり、4つの中でいちばん多いです。',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T03 找出最少人喜歡的項目（SVG）
      var p = genPicto(), mn = Math.min.apply(null, p.vals), idx = p.vals.indexOf(mn);
      return H.mkQ(1, '下の絵グラフを見てください。好きな人がいちばん少ないくだものはどれですか？',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        p.cats[idx] + ' は ' + mn + ' 個の ● だけで、4つの中でいちばん少ないです。',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T04 最多與最少相差多少人（SVG）
      var p = genPicto(), mx = Math.max.apply(null, p.vals), mn = Math.min.apply(null, p.vals);
      return H.mkQ(1, '図を見てください。いちばん人気のくだものと、いちばん少ないくだものの人数は何人ちがいますか？',
        (mx - mn) + ' 人', [(mx + mn) + ' 人', mx + ' 人', mn + ' 人'],
        mx + ' － ' + mn + ' ＝ ' + (mx - mn) + ' 人。',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T05 計算全部總人數（SVG）
      var p = genPicto(), tot = p.vals[0] + p.vals[1] + p.vals[2] + p.vals[3];
      return H.mkQ(1, '図を見てください。この調査では【全部で】何人に聞きましたか？',
        tot + ' 位置', [(tot - 2) + ' 位置', (tot + 2) + ' 位置', (tot - p.vals[0]) + ' 位置'],
        p.vals.join(' ＋ ') + ' ＝ ' + tot + ' 位置。',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T06 兩指定項目合共人數（SVG）
      var p = genPicto(), sum = p.vals[0] + p.vals[1];
      return H.mkQ(1, '図を見てください。「' + p.cats[0] + '」と「' + p.cats[1] + '」が好きな人は合わせて何人いますか？',
        sum + ' 人', [Math.abs(p.vals[0] - p.vals[1]) + ' 人', (sum + 1) + ' 人', (p.vals[2] + p.vals[3]) + ' 人'],
        p.vals[0] + ' ＋ ' + p.vals[1] + ' ＝ ' + sum + ' 人。',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T07 兩指定項目相差人數（SVG）
      var p = genPicto(), diff = Math.abs(p.vals[1] - p.vals[2]);
      return H.mkQ(1, '図を見てください。「' + p.cats[1] + '」と「' + p.cats[2] + '」が好きな人の数は何人ちがいますか？',
        diff + ' 人', [(p.vals[1] + p.vals[2]) + ' 人', (diff + 1) + ' 人', Math.max(p.vals[1], p.vals[2]) + ' 人'],
        Math.max(p.vals[1], p.vals[2]) + ' － ' + Math.min(p.vals[1], p.vals[2]) + ' ＝ ' + diff + ' 人。',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T08 找出第 2 受歡迎的項目（SVG）
      var p = genPicto(), sorted = p.vals.slice().sort(function (a, b) { return b - a; });
      var secondV = sorted[1], idx = p.vals.indexOf(secondV);
      return H.mkQ(1, '図を見てください。人気が「2番目」に多いくだものはどれですか？',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        '多い順に 8、6、5、3 なので、2番目は 6人の ' + p.cats[idx] + '。',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T09 象形圖繪製規則常識
      return H.mkQ(1, '「絵グラフ」をかくとき、それぞれの絵の大きさと絵の間のすき間を同じ大きさにかかなければならないのはなぜですか？',
        'そうすることで各列の長さをそのまま比べられ、見た目のまちがいを防げるから',
        ['数が多いものほど絵を大きくかくべきだから', '見た目をきれいにするためだけで、じつはそろえる必要はない', 'ちがう大きさでかいたほうが数えやすいから'],
        '絵の大きさとすき間をそろえて並べないと、列の長さで数の多い・少ないを正しく比べられません！', { mode: 'mc' });
    },
    function () { // T10 寵物統計象形圖讀數（SVG）
      var cats = ['子いぬ', '子ねこ', 'ハムスター', '金魚'], vals = H.shuffle([4, 6, 7, 2]);
      var idx = H.ri(0, 3);
      return H.mkQ(1, '図は2年B組のみんなが飼っているペットの数を表しています（● 1つが 1匹を表します）。みんなで何匹飼っていますか：「' + cats[idx] + '」？',
        vals[idx] + ' 個', [(vals[idx] + 1) + ' 個', (vals[idx] - 1) + ' 個', (vals[idx] + 2) + ' 個'],
        '「' + cats[idx] + '」の列には全部で ' + vals[idx] + ' 匹います。',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, '匹') });
    },
    function () { // T11 兩組一樣多的象形圖辨識（SVG）
      var cats = ['赤色', '青色', '黄色', '緑色'], vals = [5, 7, 5, 3];
      return H.mkQ(1, '下の絵グラフを見てください。好きな人の数が「同じ」なのはどの2つの色ですか？',
        '赤と黄色', ['赤と青', '青と緑', '黄色と緑'],
        '赤と黄色はどちらも ● が 5個（5人）ずつあります。',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, '人') });
    },
    function () { // T12 倍數比較（剛好是 2 倍，SVG）
      var cats = ['フットボール', 'バスケットボール', '水泳', 'ランニング'], vals = [8, 4, 5, 7];
      return H.mkQ(1, '図を見てください。「サッカー」が好きな人の数は、「バスケットボール」が好きな人の何倍ですか？',
        '2倍', ['4倍', '3倍', '12倍'],
        'サッカー 8人 ÷ バスケットボール 4人 ＝ 2倍。',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, '人') });
    },
    function () { // T13 [陷阱] 轉投／新增後誰變最多？（SVG）
      var cats = ['アップル', 'オレンジ', 'バナナ', 'ブドウ'], vals = [6, 7, 4, 5];
      return H.mkQ(2, '図を見てください。今日、「りんご」が好きな転校生が 3人新しくやって来たとすると、今いちばん人気があるのはどのくだもので、何人いますか？',
        'りんご、9人', ['みかん、7人', 'りんご、6人', 'みかん、10人'],
        'りんごはもともと 6人 ＋ 3人 ＝ 9人 になり、みかん（7人）をこえていちばん多くなります！',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, '人'), trap: '人数が増えて順位が変わる問題' });
    },
    function () { // T14 [陷阱] 問「還差幾人」才與最多的一樣多（SVG）
      var cats = ['バス', '電車', 'スクールバス', '歩き'], vals = [5, 9, 6, 4];
      return H.mkQ(2, '図を見てください。「バス」に乗る人があと何人ふえると、いちばん多くの人が使っている乗り物の人数と同じになりますか？',
        '4人', ['5人', '9人', '14人'],
        'いちばん多いのは電車の 9人で、バスは 5人なので、差は 9 － 5 ＝ 4人です。',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, '人'), trap: '差をうめていちばん多いグループと同じにする' });
    },
    function () { // T15 [陷阱] 條件篩選（超過 5 人的項目合共幾人？SVG）
      var cats = ['お絵かき', 'ダンス', '歌', '将棋'], vals = [7, 4, 6, 5];
      return H.mkQ(2, '図を見てください。人数が【5人より多い】（ちょうど 5人は含まない）クラブの人は合わせて何人いますか？',
        '13人', ['18人', '22人', '7人'],
        '「5人より多い」には、ちょうど 5人の将棋は含まれません！お絵かき（7人）と歌（6人）だけなので、合わせて 7 ＋ 6 ＝ 13人です！',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, '人'), trap: '「5より多い」には 5そのものは含まない' });
    },
    function () { // T16 [陷阱] 某組數量是 0 的象形圖（漏看 0 組！）
      var cats = ['晴れ', 'くもり', '雨', '台風'], vals = [8, 5, 3, 0];
      return H.mkQ(2, '図はこれまでの 16日間の天気を表しています。この 16日間で「台風」は何日ありましたか？また、晴れは雨より何日多いですか？',
        '台風 0日；晴れは雨より 5日多い',
        ['台風 1日；晴れは雨より 5日多い', '台風 0日；晴れは雨より 3日多い', '台風 0日；晴れは雨より 11日多い'],
        '台風の列に絵がないのは 0日を表します。晴れ 8 － 雨 3 ＝ 5日多いです。',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, '日'), trap: '何もない列は 0 を表します' });
    },
    function () { // T17 [陷阱] 兩組之和比另一組多多少（SVG）
      var cats = ['エッグタルト', 'パン', 'ケーキ', 'クッキー'], vals = [6, 5, 8, 4];
      return H.mkQ(2, '図を見て、「エッグタルト」と「パン」を買った人数の合計は、「ケーキ」を買った人数より何人多いですか。',
        '3人', ['11人', '19人', '2人'],
        'エッグタルト 6 ＋ パン 5 ＝ 11人；ケーキの 8人より 11 － 8 ＝ 3人多いです。',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, '人'), trap: 'まず2つの数をたしてから、3つ目の数との差を求めます' });
    },
    function () { // T18 [陷阱] 反推缺席人數（全班 28 人，圖中只訪問了 22 人！）
      var cats = ['春', '夏', '秋', '冬'], vals = [5, 7, 4, 6]; // sum = 22
      return H.mkQ(2, '2年A組は全部で 26人います。図は今日登校した人の好きな季節をまとめたものです（1人1つだけ選びます）。今日【欠席】して投票していない人は何人ですか。',
        '4人', ['22人', '5人', '6人'],
        '投票した人 ＝ 5 ＋ 7 ＋ 4 ＋ 6 ＝ 22人；欠席 ＝ 26 － 22 ＝ 4人です！',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, '人'), trap: 'クラスの合計人数から図の合計人数をひいて欠席者を求めます' });
    },
    function () { // T19 [高階] 象形圖結合單價計算（每件 5 元，列式應用題，SVG）
      var cats = ['ボールペン', 'えんぴつ', '定規の測定', '消しゴム'], vals = [4, 6, 3, 5]; // sum = 18
      var p = H.pick([4, 5, 6]), tot = 18 * p;
      return H.mkQ(3, '（文章問題）図は文房具店で午前中に売れた4種類の文房具の数を表しています（● 1つが 1個を表します）。どの文房具もすべて特別価格 ' + p + ' 円のとき、午前中の売り上げは合計何円ですか。',
        tot + ' ユアン', ['18円', (6 * p) + ' ユアン', (tot + p) + ' ユアン'],
        '合計の個数 ＝ 4 ＋ 6 ＋ 3 ＋ 5 ＝ 18個；売り上げの合計 ＝ ' + p + ' × 18 ＝ ' + tot + ' 円です。',
        { mode: 'word', svg: H.SVG2.pictoChart(cats, vals, '個'), trap: '合計の個数を数えてから1個あたりの値段をかけます' });
    },
    function () { // T20 [高階] 象形圖按總數反推隱藏第四項（列式應用題，SVG）
      var cats = ['物語の本', 'まんがの本', '科学の本'];
      var vals = [7, 6, 5]; // sum = 18
      var tot = 25, fourth = tot - 18; // 7
      return H.mkQ(3, '（文章問題）さくらさんは全部で 25冊の本を持っていて、物語の本・まんがの本・科学の本・百科事典の4種類に分かれています。図には最初の3種類の冊数がかかれています（● 1つが 1冊を表します）。さくらさんの「百科事典」は何冊ありますか。',
        fourth + ' 冊', ['18冊', (fourth + 1) + ' 冊', (fourth - 1) + ' 冊'],
        '最初の3種類の合計 ＝ 7 ＋ 6 ＋ 5 ＝ 18冊；百科事典 ＝ 25 － 18 ＝ ' + fourth + ' 冊です！',
        { mode: 'word', svg: H.SVG2.pictoChart(cats, vals, '冊'), trap: '合計から図の3つの数をひいて4つ目を求めます' });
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
  B["P2"] = B["P2"] || {};
  var ADDON = {"MATH-P2-01-NUM3D":[[1,"「608」を漢数字で書きましょう：______","六百八",[],"百の位は 6（六百）、十の位は 0（十の位は書かない）、一の位は 8（八）なので、合わせて「六百八」となります。 ｜ 採点基準：誤字や十の位を誤って書いた場合は 0 点。","fill","十の位が 0 の数の読み書き",null],[1,"「八百五十」を数字で書きましょう：______","850",[],"八百なので百の位は 8、五十なので十の位は 5、一の位には数字がないので 0 を書き、850 となります。 ｜ 採点基準：完全正解のみ得点。","fill","一の位の 0 の補い忘れ",null],[1,"「839」という数について答えましょう：(a) 数字の「3」は ______ の位です；(b) 数字の「8」が表す大きさは ______ です。","(a) 十；(b) 800",[],"右から順に一の位、十の位、百の位です。「3」は十の位、「8」は百の位なので表す大きさは 800 です。 ｜ 採点基準：(a)・(b) 各半分の配点。(b) に「800」ではなく「百」と書いた場合は 0 点。","fill","位の名前と位取りの値（大きさ）の混同",null],[1,"あてはまる数を書きましょう：574 = 70 + ______ + ______","500、4（順不同）",[],"574 は 500 と 70 と 4 を合わせた数です。70 がすでに書かれているので、残りは 500 と 4 です。 ｜ 採点基準：両方正解で得点。2 つの空欄の順番は逆でも可。","fill","位の順番を入れ替えた展開式",null],[1,"次の数を大きい順に並べましょう：472、742、427、724（全問正解のみ得点）","742 > 724 > 472 > 427",[],"まず百の位を比べ（7 > 4）、次に十の位を比べます（742 > 724、472 > 427）。 ｜ 採点基準：大きい順にすべて正しく並べること。1 つでも間違いや逆順は 0 点。","fill","完全正解のみ得点（大小比較）",null],[1,"きまりを見つけて数を書きましょう：(a) 350、400、______、500、______；(b) 900、______、700、______、500","(a) 450、550；(b) 800、600",[],"(a) 50 ずつ増えています；(b) 100 ずつ減っています。 ｜ 採点基準：空欄 1 つにつき 1 点。","fill","増える数列と減る数列の混在",null],[1,"最も大きい 3 けたの偶数はどれですか？","998",["900","990","999"],"最も大きい 3 けたの数は 999（奇数）なので、1 をひくと最も大きい 3 けたの偶数 998 になります。 ｜ 採点基準：「998」を選べば正解。","mc","偶数・奇数の最大値と最小値",null],[2,"数字カード「0、4、7」を使って、最も小さい 3 けたの奇数をつくりましょう：______","407",[],"百の位に 0 は置けず、奇数にするには一の位を奇数（7 のみ）にする必要があります。したがって、百の位を 4、十の位を 0、一の位を 7 として 407 になります。 ｜ 採点基準：「047」や「470」は 0 点。","fill","百の位に 0 は不可・奇数の条件",null],[1,"位取り棒の図を見て答えましょう：\n(a) 表されている数を漢数字で書くと：______；(b) 十の位の数字は ______ で、______ を表しています。","(a) 六百五；(b) 0、0",[],"百の位に 6 個、十の位は 0 個（空）、一の位に 5 個あるので、数は 605 で漢数字では「六百五」と書きます。 ｜ 採点基準：(a) は漢数字で書くこと。(b) は両方正解で得点。","fill","十の位に玉がない場合の 0 の扱い",{"kind":"abacus_3col","columns":["百","十","一"],"beads":[6,0,5]}],[3,"位取り棒（今は 524 を表しています）に玉をあと 2 個たして、できるだけ大きい 3 けたの奇数をつくります。その数は ______ です。","625",[],"数をできるだけ大きくするには百の位に玉をたしたいですが、今の一の位は 4（偶数）なので、まず一の位に 1 個たして 5（奇数）にし、残りの 1 個を百の位にたして 6 にします。答えは 625 です。 ｜ 採点基準：奇数の条件を見落として 724 と答えた場合は 0 点。","fill","位取り棒に玉を加えて最大の奇数をつくる",{"kind":"abacus_3col","columns":["百","十","一"],"beads":[5,2,4],"addBeads":2}]],"MATH-P2-02-ADDSUB3D":[[1,"487 + 356 = ?","843",[],"一の位：7 + 6 = 13（1 くり上がり）、十の位：8 + 5 + 1 = 14（1 くり上がり）、百の位：4 + 3 + 1 = 8 で、843 になります。 ｜ 採点基準：答えが正しければ得点。","fill","連続くり上がり",null],[1,"268 + 195 + 347 = ?","810",[],"268 + 195 = 463、463 + 347 = 810 です。 ｜ 採点基準：答えが正しければ得点。","fill","3 けたの数の 3 口のたし算",null],[1,"82 - 37 = ?","45",[],"一の位は 2 から 7 をひけないので、十の位から 1 くり下げて 12 - 7 = 5。十の位は 7 - 3 = 4 で、45 になります。 ｜ 採点基準：答えが正しければ得点。","fill","くり下がりのあるひき算",null],[1,"91 - 36 - 28 = ?","27",[],"左から順に計算します：91 - 36 = 55、55 - 28 = 27。 ｜ 採点基準：答えが正しければ得点。36 - 28 を先に計算してしまう誤答に注意。","fill","2 けたの数の連続ひき算",null],[2,"348 + □ = 523 のとき、□ = ______","175",[],"和からわかっている数をひきます：523 - 348 = 175。 ｜ 採点基準：答えが正しければ得点。","fill","□を使った逆算（たし算）",null],[2,"289 + 412 の答えを見積もるのに、最も適した式はどれですか？","300 + 400",["200 + 400","300 + 500","200 + 500"],"289 は 300 に最も近く、412 は 400 に最も近いので、300 + 400 で見積もるのが最も適切です。 ｜ 採点基準：「300 + 400」を選べば正解。","mc","百の位までの概数（見積もり）",null],[3,"たし算の筆算の空欄にあてはまる数字を入れましょう：2□7 + △68 = 645。このとき、□ = ______、△ = ______ です。","□ = 7、△ = 3",[],"一の位：7 + 8 = 15（5 を書いて 1 くり上がり）。十の位：□ + 6 + 1 の一の位が 4 なので □ = 7（1 くり上がり）。百の位：2 + △ + 1 = 6 なので △ = 3。確かめ：277 + 368 = 645。 ｜ 採点基準：2 つとも正解で満点。一の位からのくり上がりの 1 をたし忘れる誤答が多い。","fill","くり上がりを考えた虫食い筆算",{"kind":"vertical_fill_add","top":["2","?","7"],"bot":["?","6","8"],"sum":["6","4","5"]}],[1,"パン屋で昨日エッグタルトが 368 個売れ、今日は 275 個売れました。2 日間で合わせて何個売れましたか？","643 個",[],"2 日間で売れたエッグタルトの合計：\n368 + 275 = 643（個）\n答え：643 個 ｜ 採点基準：式 1.5 点、答え 1 点、単位と答えの文 0.5 点。式が誤っている場合は全問 0 点。","word","文章題の立式と採点基準",null],[1,"花屋にチューリップが 94 本ありました。午前に 28 本売れ、午後に 37 本売れました。花屋に残っているチューリップは何本ですか？","29 本",[],"残っているチューリップ：\n94 - 28 - 37 = 29（本）\n答え：29 本 ｜ 採点基準：式が正しければ得点。売れた合計を先に求めてからひく方法も可。","word","2 回ひく残りの計算",null],[2,"果物かごにクッキーが 24 枚、いちごが 38 個、ぶどうが 126 粒入っています。かごの中に果物は合わせて何個（粒）ありますか？","164 個",[],"クッキーは果物ではないため不要な情報です。\n果物の合計：38 + 126 = 164（個）\n答え：164 個 ｜ 採点基準：クッキーの 24 もたしてしまった場合は立式誤りで 0 点。","word","不要な情報の見分け（分類）",null]],"MATH-P2-03-MIXEDAS":[[1,"420 - 38 + 75 = ?","457",[],"左から順に計算します：420 - 38 = 382、382 + 75 = 457。 ｜ 採点基準：答えが正しければ得点。38 + 75 を先に計算する誤答に注意。","fill","たし算とひき算の混合（左から順に計算）",null],[2,"84 - □ = 39 のとき、□ = ______","45",[],"ひく数 = ひかれる数 - 差 = 84 - 39 = 45。 ｜ 採点基準：答えが正しければ得点。2 つの数をたしてしまう誤答に注意。","fill","□を使った逆算（ひく数を求める）",null],[2,"模型店で昨日売れたブロックは 178 箱で、今日より 36 箱少なかったそうです。今日売れたブロックは何箱ですか？","214 箱",[],"昨日は今日より少ないので、今日は昨日より多いことになり、たし算を使います。\n今日売れたブロック：\n178 + 36 = 214（箱）\n答え：214 箱 ｜ 採点基準：式を 178 - 36 と書いた場合は 0 点。","word","逆思考の比較文章題",null],[2,"ゆいさんは運動靴を 245 ドルで買ったあと、まだ 168 ドル残っています。ゆいさんははじめ何ドル持っていましたか？","413 ドル",[],"はじめの金額 = 使った金額 + 残った金額。\nはじめの金額：\n245 + 168 = 413（ドル）\n答え：413 ドル ｜ 採点基準：式を 245 - 168 と書いた場合は 0 点。","word","はじめの数を求める逆思考",null],[2,"いとこのお姉さんは卵を 45 個買いました。プリン作りに 2 ダース使ったあと、残っている卵は何個ですか？","21 個",[],"1 ダース = 12 個なので、2 ダース = 24 個です。\n残りの卵：45 - 24 = 21（個）\n答え：21 個 ｜ 採点基準：2 ダースを 2 個や 20 個と誤った場合は 0 点。","word","隠れた数量（1 ダース = 12）",null],[3,"★ + ★ = 16 で、★ + ▲ = 15 のとき、▲ = ？","7",["6","8","9"],"★ + ★ = 16 から ★ = 8 がわかります。これを 8 + ▲ = 15 にあてはめると、▲ = 7 になります。 ｜ 採点基準：「7」を選べば正解。","mc","記号を使った代数的な考え方",null]],"MATH-P2-04-MULT":[[1,"8 × 7 = ?","56",[],"8 の段の九九より「はちしち ごじゅうろく」で 56 です。 ｜ 採点基準：答えが正しければ得点。","fill","かけ算九九の習熟",null],[1,"9 × 0 = ______；また、100 × □ = 0 のとき、□ = ______ です。","0；0",[],"どんな数に 0 をかけても 0 になります。100 に 0 をかけると 0 です。 ｜ 採点基準：空欄 1 つにつき 1 点。9 や 1 と誤答しやすいので注意。","fill","0 のかけ算",null],[1,"(a) 6 × □ = 48；(b) □ × 9 = 63","(a) 8；(b) 7",[],"(a) 6 × 8 = 48 なので 8；(b) 7 × 9 = 63 なので 7 です。 ｜ 採点基準：空欄 1 つにつき 1 点。","fill","九九の逆算",null],[1,"次のうち、7 × 4 と答えが同じになる式はどれですか？","7 + 7 + 7 + 7",["7 + 4","4 + 4 + 4 + 4","7 + 7 + 7"],"7 × 4 は「7 が 4 つ分」という意味なので、7 + 7 + 7 + 7 = 28 と同じです。 ｜ 採点基準：「7 + 7 + 7 + 7」を選べば正解。","mc","同数累加とかけ算の意味",null],[1,"あてはまる数字を入れましょう：9 × 4 = 4 × □、□ = ______。","9",[],"かけ算はかける順番を入れ替えても答えが同じ（交換法則）なので、9 × 4 = 4 × 9 = 36 より 9 です。 ｜ 採点基準：積の 36 を書いた場合は 0 点。","fill","かけ算の交換法則",null],[1,"図を見て答えましょう：\n(a) ______ が ______ つ分（のたし算）；(b) かけ算の式：______ × ______ = ______ 個。","(a) 6 が 5 つ分；(b) 6 × 5 = 30 個（5 × 6 も可）",[],"1 皿に 6 個ずつ、5 皿あるので「6 が 5 つ分」、式は 6 × 5 = 30 個です。 ｜ 採点基準：すべて正解で得点。","fill","1 つ分の数 × いくつ分",{"kind":"equal_groups","groups":5,"perGroup":6,"item":"star"}],[2,"空欄にあてはまる 2 つの数字を書きましょう（0 は不可）：8 × ______ = 4 × ______","例：1 と 2（または 2 と 4、3 と 6、4 と 8 など、右の数が左の数の 2 倍）",[],"8 は 4 の 2 倍なので、左の空欄を k とすると右の空欄は 2k になります（例：8 × 3 = 4 × 6 = 24）。 ｜ 採点基準：0 以外で左右の積が等しくなる組み合わせであれば正解。","fill","2 倍と半分の関係を使った等式",null],[1,"色クレヨンは 1 箱に 50 本入っています。図書室で 6 箱買いました。50 が ______ つ分で、合わせて ______ 本です。","6；300",[],"6 箱なので 50 が 6 つ分。50 × 6 = 300 本です。 ｜ 採点基準：空欄 1 つにつき 1 点。","fill","50 や 100 の何倍かの計算",null],[2,"科学の物語の本は 135 ページあり、探偵の物語の本は科学の本より 48 ページ多いです。2 冊の本は合わせて何ページありますか？","318 ページ",[],"まず探偵の本のページ数を求めます：135 + 48 = 183（ページ）\n2 冊の合計：135 + 183 = 318（ページ）\n（または 135 + 48 + 135 = 318）\n答え：318 ページ ｜ 採点基準：1 冊目の本をたし忘れて 183 ページだけ答える誤答が多いので注意。","word","2 段階の比較と合計",null],[2,"はるとさんと 5 人のクラスメートが、1 本 8 ドルのジュースを 1 本ずつ買いました。みんなで合わせて ______ ドル払います。","48",[],"はるとさんと 5 人のクラスメートを合わせて 1 + 5 = 6 人。8 × 6 = 48 ドルです。 ｜ 採点基準：本人を数え忘れて 40 と答えた場合は 0 点。","fill","隠れた人数（本人 + N 人）",null],[2,"さくらさんは毎日ピアノで 6 曲練習します。1 週間で合わせて何曲練習しますか？","42 曲",[],"1 週間は 7 日間です。\n1 週間の合計：6 × 7 = 42（曲）\n答え：42 曲 ｜ 採点基準：式 6 × 7 = 42（曲）と単位がそろっていれば得点。","word","隠れた数量（1 週間 = 7 日）",null],[2,"エッグロールは 1 箱に 8 本入っていて、1 箱 15 ドルです。お父さんは 4 箱買いました。エッグロールを合わせて何本買いましたか？","32 本",[],"聞かれているのは「何本か」なので、値段の 15 ドルは不要な情報です。\n買った本数：8 × 4 = 32（本）\n答え：32 本 ｜ 採点基準：15 × 4 を計算した場合は 0 点。","word","不要な情報の見分け（値段と数量）",null],[3,"公園の道のわきに街灯が 1 列に 9 本立っています。隣り合う街灯の間はどれも 5 m です。1 本目から 9 本目の街灯までは全部で ______ m あります。","40",[],"9 本の街灯の間の数は 9 - 1 = 8 か所です。5 × 8 = 40 m になります。 ｜ 採点基準：5 × 9 = 45 m としてしまう誤答が非常に多い（0 点）。","fill","植木算（間の数は N - 1）",null]],"MATH-P2-11-NOTES":[[2,"8 歳のゆうとさんは、お父さんとお母さんと一緒に水族館へ行きます。入場券は大人 1 人 295 ドル、子ども 1 人 160 ドルです。ゆうとさんの家族の入場券は合わせて何ドルかかりますか？","750 ドル",[],"「8 歳」は子ども料金であることを示す情報で、大人はお父さんとお母さんの 2 人です。\n合計：295 + 295 + 160 = 750（ドル）\n答え：750 ドル ｜ 採点基準：大人を 1 人分しかたさない（295 + 160）誤答や、8 歳をたす誤答に注意。","word","隠れた人数（家族）・不要な情報（年齢）",null],[3,"パイナップルパンは 1 個 6 ドルですが、「5 個買うと 1 個無料」のセール中です。お兄さんがパイナップルパンを 6 個手に入れるには、______ ドル払えばよいです。","30",[],"5 個買うと 1 個無料でもらえて合計 6 個になるので、5 個分の代金だけ払えばよいです：6 × 5 = 30 ドル。 ｜ 採点基準：36 ドルと答えた場合は 0 点。","fill","「N 個買うと 1 個無料」の考え方",null],[1,"$24.60 は、______ ドルと 10セント（0.1ドル）が ______ 個分です。","24、6",[],"小数点の前の 24 が 24 ドル、小数第 1 位の 6（.60 = 60 セント）が 10 セント 6 個分にあたります。 ｜ 採点基準：.60 を 60 と書いた場合は 0 点。","fill","小数価格表記の読み取り",null],[1,"牛乳 1 パックは 20 ドルです。あおいさんは 5 ドル硬貨だけで支払います。5 ドル硬貨は何枚必要ですか？ ______ 枚。","4",[],"5 × 4 = 20 なので、5 ドル硬貨が 4 枚必要です。 ｜ 採点基準：答えが正しければ得点。","fill","硬貨の枚数の計算",null],[1,"牛乳は 1 パック 14 ドル、サンドイッチは 1 つ 19 ドルです。お母さんは 50 ドルを出して牛乳とサンドイッチを 1 つずつ買いました。おつりは何ドルですか？","17 ドル",[],"おつり：\n50 - 14 - 19 = 17（ドル）\n答え：おつりは 17 ドルです。 ｜ 採点基準：式が正しく、おつりを正しく求められていれば得点。","word","支払いとおつりの 2 段階ひき算",null],[2,"リュックは 288 ドル、水筒は 165 ドル、お弁当箱は 215 ドルです。そうたさんは 400 ドル持っています。同時に買えるのはどの 2 つですか？","水筒とお弁当箱",[],"組み合わせごとに合計を調べます：リュック + 水筒 = 453 ドル（予算オーバー）、リュック + お弁当箱 = 503 ドル（予算オーバー）、水筒 + お弁当箱 = 165 + 215 = 380 ドル（400 ドル以下）。 ｜ 採点基準：2 つとも正解で得点。","fill","予算内での組み合わせ判断",null]],"MATH-P2-08-METER":[[2,"単位を変換して答えましょう：(a) 4 m 7 cm = ______ cm；(b) 325 cm = ______ m ______ cm。","(a) 407；(b) 3、25",[],"1 m = 100 cm です。(a) 400 + 7 = 407 cm；(b) 325 = 300 + 25 = 3 m 25 cm。 ｜ 採点基準：(a) で 47 cm（0 の補い忘れ）と書きやすいので注意。各問完全正解で得点。","fill","長さの単位変換（間の 0 に注意）",null],[1,"あてはまる長さの単位（cm / m）を書きましょう：(a) 教室のドアの高さはおよそ 210 ______；(b) バスケットボールコートの長さはおよそ 28 ______。","(a) cm；(b) m",[],"ドアの高さはおよそ 2 m つまり 210 cm（210 m では高すぎる）、バスケットボールコートの長さはおよそ 28 m です。 ｜ 採点基準：空欄 1 つにつき 1 点。","fill","身近な長さの感覚（cm と m）",null],[1,"学校の校庭のトラック（走路）の長さを測るのに、最も適した道具はどれですか？","ウォーキングメジャー（距離測定輪）",["cm 定規","1 m ものさし","布メジャー"],"校庭のトラックは距離が長くカーブもあるため、ウォーキングメジャー（距離測定輪）で測るのが最も適しています。 ｜ 採点基準：「ウォーキングメジャー（距離測定輪）」を選べば正解。","mc","適切な測定道具の選択",null],[2,"定規の図をよく見て答えましょう：\n(a) 水性ペンの長さは ______ cm；(b) クリップは水性ペンより ______ cm 短いです。","(a) 9；(b) 5",[],"水性ペンの左端は 0 cm ではなく 2 cm の目盛りにあるため、長さ = 11 - 2 = 9 cm。クリップとの差は 9 - 4 = 5 cm です。 ｜ 採点基準：(a) で右端の 11 cm をそのまま答えた場合は 0 点。","fill","0 以外の目盛りから測る長さ",{"kind":"ruler_measure","rulerMaxCm":15,"items":[{"name":"水性ペン","startCm":2,"endCm":11},{"name":"クリップ","startCm":0,"endCm":4}]}],[1,"こうたさんの足の長さはおよそ 18 cm です。足を使って下駄箱の長さを測ると、ちょうど足 5 つ分でした。下駄箱の長さはおよそ ______ cm です。","90",[],"18 × 5 = 90（または 18 + 18 + 18 + 18 + 18 = 90）cm です。 ｜ 採点基準：答えが正しければ得点。","fill","身の回りのものを使った長さの見積もり",null],[1,"次のものを実際の厚さが厚い順に並べましょう（記号で答え、全問正解のみ得点）：\nA. ティッシュの箱  B. 交通系ICカード  C. 算数の教科書","A > C > B",[],"ティッシュの箱が最も厚く、次が算数の教科書、交通系ICカードが最も薄いです。 ｜ 採点基準：完全正解のみ得点。","fill","実物の厚さの比較・完全正解のみ得点",null]],"MATH-P2-09-TIME3":[[1,"時計が表している時刻を書きましょう：\n______ 時 ______ 分","4 時 48 分",[],"短い針（時針）は 4 を過ぎてまだ 5 に届いていないので 4 時、長い針（分針）は 9（45 分）より 3 目盛り進んでいるので 48 分です。 ｜ 採点基準：「5 時 48 分」と読み間違えやすいので注意（0 点）。","fill","正時に近い時刻の短い針の読み間違い",{"kind":"analog_clock","hour":4,"minute":48}],[1,"みおさんは午前 7 時 16 分に朝ごはんを食べ始め、午前 7 時 49 分に食べ終わりました。朝ごはんを食べるのにかかった時間は ______ 分です。","33",[],"49 - 16 = 33 分です。 ｜ 採点基準：答えが正しければ得点。","fill","同じ時間帯での経過時間",null],[1,"1 時間 35 分は全部で ______ 分です。","95",[],"1 時間 = 60 分なので、60 + 35 = 95 分です。 ｜ 採点基準：100 進法と勘違いして 135 分と書いた場合は 0 点。","fill","時間から分への変換（60 進法）",null]],"MATH-P2-10-AMPM":[[2,"コンサートが午前 11 時 25 分（11:25 a.m.）に始まり、1 時間 45 分間続きました。コンサートが終わったのは ______ ______ 時 ______ 分です（午前・午後も書きましょう）。","午後 1 時 10 分（または 1:10 p.m.）",[],"25 分 + 45 分 = 70 分 = 1 時間 10 分。11 時 + 1 時間 + 1 時間 10 分 = 午後 1 時 10 分になります。 ｜ 採点基準：完全正解のみ得点。午前から午後への切り替え忘れは減点または 0 点。","fill","正午をまたぐ時刻計算（午前→午後）・60 進法のくり上がり",null],[1,"(a) 2024 年はうるう年です。この年は全部で ______ 日あり、2 月は ______ 日までです。次のうるう年は ______ 年です。\n(b) 1 週間の最初の曜日は ______ 曜日です。1 日の終わりは ______ 12 時です（「正午」または「真夜中」から選ぶ）。","(a) 366、29、2028；(b) 日、真夜中",[],"うるう年は 366 日（2 月が 29 日まで）で、4 年ごとに巡ってきます（2024 + 4 = 2028）。1 週間の始まりは日曜日、1 日の終わりは真夜中の 12 時です。 ｜ 採点基準：空欄 1 つにつき 1 点。","fill","平年・うるう年と暦の知識",null],[2,"学校で 5 月 14 日から 4 日間続けてブックフェアを開きます。ブックフェアの最終日は ______ 月 ______ 日です。","5 月 17 日",[],"5 月 14 日、15 日、16 日、17 日の 4 日間です（14 + 4 - 1 = 17 日）。 ｜ 採点基準：14 + 4 = 18 と考えて「5 月 18 日」とする誤答が非常に多い（0 点）。","fill","初日を含めた日数の計算（+日数 - 1）",null],[3,"科学館は 7 月 30 日から 8 月 2 日まで点検のため休館します。科学館は全部で ______ 日間休館します。","4",[],"7 月は大の月で 31 日まであるため、休館日は 7 月 30 日、31 日、8 月 1 日、2 日の合計 4 日間です。 ｜ 採点基準：7 月が 31 日まであることを忘れると 1 日足りなくなるので注意。","fill","月をまたぐ日数の計算（初日・最終日を含む）",null],[2,"2026 年 5 月のカレンダー（5 月 1 日が金曜日、全 31 日）を見て答えましょう：\n(a) この月の第 2 土曜日は ______ 月 ______ 日です；\n(b) 5 月には金曜日が全部で ______ 回あります。","(a) 5 月 9 日；(b) 5",[],"5 月 1 日が金曜日なので、土曜日は 2 日、9 日、16 日、23 日、30 日（第 2 土曜日は 9 日）。金曜日は 1 日、8 日、15 日、22 日、29 日の 5 回です。 ｜ 採点基準：各小問完全正解で得点。","fill","カレンダーの曜日の推算・完全正解のみ得点",{"kind":"calendar_month","year":2026,"month":5,"firstWeekday":5,"days":31}]],"MATH-P2-14-PERP":[[1,"次のアルファベットをよく見て答えましょう：`H  O  P  T  S  B`（全問正解のみ得点）\n(a) 直線だけでできている文字：______；(b) 直線と曲線の両方でできている文字：______。","(a) H、T；(b) P、B",[],"H と T はすべて直線、O と S はすべて曲線、P と B は直線と曲線の両方でできています。 ｜ 採点基準：各小問で 1 文字でも抜けたり余計な文字を書いたりした場合は 0 点。","fill","完全正解のみ得点（直線と曲線）",null],[1,"次のアルファベットの中から、垂直な線を含む文字をすべて書きましょう（全問正解のみ得点）：`A  E  L  N  H  S`","E、L、H",[],"E、L、H には直角に交わる横線と縦線（垂直な線）があります。A と N は斜めに交わる線、S は曲線です。 ｜ 採点基準：完全正解のみ得点。","fill","垂直な線の見分け",null]],"MATH-P2-13-ANGLES":[[1,"次の 3 つの角の大きさを比べ、大きい順に記号を並べましょう（全問正解のみ得点）：\n______ > ______ > ______","B > C > A",[],"角の大きさは 2 つの辺の開き具合で決まり、辺の長さとは関係ありません。鈍角 B（125°）> 直角 C（90°）> 鋭角 A（55°）です。 ｜ 採点基準：完全正解のみ得点。鋭角の辺を長く描いて本質的な理解を試しています。","fill","角の大きさは辺の長さに無関係・完全正解のみ得点",{"kind":"angle_compare","angles":[{"label":"A","deg":55},{"label":"B","deg":125},{"label":"C","deg":90}]}],[1,"図の四角形を見て答えましょう：\nこの図形には直角が ______ 個、鋭角が ______ 個、鈍角が ______ 個あります。","2、1、1",[],"左側の上下 2 つの角が直角（2 個）、右上が鈍角（1 個）、右下が鋭角（1 個）です。 ｜ 採点基準：空欄 1 つにつき 1 点。","fill","図形の内角の分類と個数",{"kind":"polygon_angles","shape":"right_trapezium","rightAngles":2,"obtuse":1,"acute":1}],[2,"次のうち、時計の短い針と長い針がつくる角が「鋭角」になる時刻はどれですか？","2 時ちょうど",["3 時ちょうど","5 時ちょうど","6 時ちょうど"],"2 時ちょうどは 2 目盛り分（60° で鋭角）、3 時ちょうどは 90°（直角）、5 時ちょうどは 150°（鈍角）、6 時ちょうどは 180°（平角）です。 ｜ 採点基準：「2 時ちょうど」を選べば正解。","mc","時計の針がつくる角（鋭角・直角・鈍角）",{"kind":"clock_angle_mc","clocks":["2:00","3:00","5:00","6:00"]}]],"MATH-P2-15-QUADS":[[1,"五角錐には面が全部で ______ 個あり、底面は ______ 形、側面はすべて ______ 形です。","6、五角、三角",[],"n 角錐の面の数は n + 1 個（n 角形の底面 1 個 + 三角形の側面 n 個）なので、五角錐の面は 6 個です。 ｜ 採点基準：空欄 1 つにつき 1 点。","fill","角錐の面の数と底面・側面の形",null],[1,"六角柱には面が全部で ______ 個あり、2 つの底面はどちらも ______ 形、側面は ______ 形です。","8、六角、長方（または四角）",[],"n 角柱の面の数は n + 2 個（n 角形の底面 2 個 + 長方形の側面 n 個）なので、六角柱の面は 8 個です。 ｜ 採点基準：空欄 1 つにつき 1 点。","fill","角柱の面の数と底面・側面の特徴",null],[2,"図工の時間に、六角形 1 枚と三角形 6 枚の厚紙をぴったり組み合わせて立体を作ります。どのような立体ができますか？ ______。","六角錐",[],"六角形 1 枚を底面、三角形 6 枚を側面にすると、六角錐ができます。 ｜ 採点基準：「六角錐」と正確に書くこと（「角錐」だけでは満点にならない）。","fill","面のパーツから立体の名前を答える",{"kind":"net_parts_3d","faces":["hexagon","triangle","triangle","triangle","triangle","triangle","triangle"]}],[1,"次の立体のうち、「曲面だけで平面がなく」、どの方向にも転がるものはどれですか？","球",["円柱","円錐","三角柱"],"円柱は平面が 2 つと曲面が 1 つ、円錐は平面が 1 つと曲面が 1 つあります。すべて曲面でできているのは球だけです。 ｜ 採点基準：「球」を選べば正解。","mc","立体の曲面と転がり方の特徴",null],[1,"図を見て分類しましょう：（全問正解のみ得点）\n(a) 四角形：______；(b) 五角形：______；(c) 六角形：______。","(a) B、E；(b) C；(c) D",[],"正方形も長方形も 4 本の直線で囲まれているので、どちらも四角形に含まれます。 ｜ 採点基準：(a) で正方形 B を書き漏らした場合は 0 点。","fill","図形の包摂関係（正方形も四角形）",{"kind":"shape_classify","shapes":["circle","square","pentagon","hexagon","rectangle","triangle"]}]],"MATH-P2-16-COMPASS":[[1,"ゆなさんは西を向いて立っています。ゆなさんの背中は ______ の方角を向いています。","東",[],"東と西、南と北はそれぞれ反対の方角です。西を向いているとき、背中は東を向きます。 ｜ 採点基準：答えが正しければ得点。","fill","反対の方角の対応",null],[2,"れんさんは東を向いています。そこから右へ直角（90°）に回ると、______ の方角を向きます。","南",[],"時計回りの順は「北 → 東 → 南 → 西」です。東を向いて右（時計回り）に 90° 回ると南を向きます。 ｜ 採点基準：答えが正しければ得点。右回りと左回りの混同に注意。","fill","左右に直角回転したときの方角",null],[2,"町の案内図（上が北）を見て答えましょう：\n[上段：図書館、公園、プール｜中段：郵便局、中央広場、学校｜下段：パン屋、地下鉄駅、スーパー]\n(a) 学校は中央広場の ______ にあります；\n(b) 中央広場は地下鉄駅の ______ にあります；\n(c) はるかさんはパン屋を出発して、まず東へ 1 マス進み、次に北へ 2 マス進むと ______ に着きます。","(a) 東；(b) 北；(c) 公園",[],"(a) 中央広場を基準にすると、学校は右なので東；(b) 地下鉄駅を基準にすると、中央広場は上なので北；(c) パン屋から東へ進むと地下鉄駅、そこから北へ 2 マス進むと中央広場を通って公園に着きます。 ｜ 採点基準：各小問 1 点。(b) で基準を逆にして「南」と答える誤答が多い。","fill","基準となる場所の取り違え",{"kind":"grid_map_4dir","northArrow":"up","grid":[["図書館","公園","プール"],["郵便局","中央広場","学校"],["パン屋","地下鉄駅","スーパー"]]}]],"MATH-P2-17-PICTO":[[1,"「2年B組のみんなが一番好きな課外活動」の絵グラフ（絵 1 つが 1 人を表します：バドミントン 7 人、お絵かき 9 人、水泳 6 人、チェス 4 人、サイクリング 5 人）を見て答えましょう。\n(a) 一番好きな人が多い活動は ______ で、______ 人います；\n(b) お絵かきが好きな人はチェスが好きな人より ______ 人多いです；\n(c) 2年B組の人数は全部で ______ 人です。","(a) お絵かき、9；(b) 5；(c) 31",[],"(a) 最も多いのはお絵かき（9 人）；(b) 9 - 4 = 5 人；(c) 7 + 9 + 6 + 4 + 5 = 31 人です。 ｜ 採点基準：空欄 1 つにつき 1 点。","fill","絵グラフの合計人数（数え漏れ注意）",{"kind":"pictogram_1to1","title":"2年B組のみんなが一番好きな課外活動","unitPerIcon":1,"items":[{"label":"バドミントン","count":7},{"label":"お絵かき","count":9},{"label":"水泳","count":6},{"label":"チェス","count":4},{"label":"サイクリング","count":5}]}],[3,"果物屋の絵グラフ（絵 1 つが 1 個を表します：りんご 8 個、オレンジ 6 個、なし 5 個、マンゴー 9 個）を見て答えましょう。もし午後にオレンジがあと 4 個売れたら、1 日で最も多く売れた果物はどれになりますか？また、全部で何個になりますか？","オレンジ、10 個",[],"オレンジはもともと 6 個で、午後に 4 個増えると 10 個になり、マンゴー（9 個）を上回って 1 位になります。 ｜ 採点基準：両方正解で得点。","fill","絵グラフと条件付き推論",{"kind":"pictogram_1to1","title":"果物屋で午前に売れた果物の数","unitPerIcon":1,"items":[{"label":"りんご","count":8},{"label":"オレンジ","count":6},{"label":"なし","count":5},{"label":"マンゴー","count":9}]}]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P2"][tid] = B["P2"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P2"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "ja") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
