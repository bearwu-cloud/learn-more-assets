(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['ja']=r.LM_MATH_BANKS_BY_LANG['ja']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 6 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
  var B = root.LM_MATH_BANKS_BY_LANG['ja'];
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
      return H.mkQ(1, '計算方法:' + H.fmt(a) + ' ÷ ' + d + ' ＝ ？', H.fmt(q), [H.fmt(q / 10), H.fmt(q * 10), H.fmt(q + 2)],
        'わる数とわられる数の両方に 10 をかけて整数のわり算にします：' + H.fmt(a * 10) + ' ÷ ' + H.fmt(d * 10) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數除以一位小數
      var d = H.pick([0.3, 0.6, 0.7, 0.9]);
      var q = H.rd(H.ri(12, 48) / 10, 1);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, '計算方法:' + H.fmt(a) + ' ÷ ' + d + ' ＝ ？', H.fmt(q), [H.fmt(q * 10), H.fmt(q / 10), H.fmt(H.rd(q + 0.5, 1))],
        '両方の小数点を右に1けた移します：' + H.fmt(a * 10) + ' ÷ ' + H.fmt(d * 10) + ' = ' + H.fmt(q) + '。', { mode: 'fill' });
    },
    function () { // T03 小數除以兩位小數
      var d = H.pick([0.12, 0.15, 0.25, 0.35]);
      var q = H.ri(6, 28);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, '計算方法:' + H.fmt(a) + ' ÷ ' + d + ' ＝ ？', String(q), [H.fmt(q / 10), String(q * 10), String(q + 4)],
        'わる数が小数第二位まであるので、両方に 100 をかけます：' + H.fmt(a * 100) + ' ÷ ' + H.fmt(d * 100) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 商中間補 0（小數除法常考位值）
      var d = H.pick([4, 5, 6, 8]);
      var q = H.rd(H.ri(2, 6) + H.ri(1, 9) / 100, 2); // e.g. 3.04
      var a = H.rd(d * q, 2);
      var noZero = H.fmt(Math.floor(q) + (Math.round((q % 1) * 100)) / 10, 1);
      return H.mkQ(1, '計算方法:' + H.fmt(a) + ' ÷ ' + d + ' ＝ ？', q.toFixed(2), [noZero, H.fmt(q * 10, 1), H.fmt(H.rd(q + 0.1, 2), 2)],
        '小数第一位がわれないときは「0」を立てて位をそろえます。小数第一位をとばして ' + noZero + 'と書いてはいけません。正しい商は ' + q.toFixed(2) + '。', { mode: 'mc' });
    },
    function () { // T05 近似值（取至小數點後兩個位）
      var a = H.ri(11, 29);
      var d = H.pick([3, 6, 7]);
      if (a % d === 0) a += 1;
      var ans = (a / d).toFixed(2);
      var trunc = (Math.floor((a / d) * 100) / 100).toFixed(2);
      return H.mkQ(1, '計算： ' + a + ' ÷ ' + d + '（答えは小数第二位までの概数で求めましょう）：', ans,
        [trunc === ans ? (Number(ans) + 0.01).toFixed(2) : trunc, (a / d).toFixed(1), (Number(ans) + 0.1).toFixed(2)],
        '小数第三位（' + (a / d).toFixed(3) + '）まで計算し、四捨五入して小数第二位まで求めると ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 小數四則混合（先除後加）
      var d = H.pick([0.5, 0.4, 0.8]);
      var q = H.ri(6, 18);
      var a = H.rd(d * q, 2);
      var b = H.rd(H.ri(15, 65) / 10, 1);
      var ans = H.rd(b + q, 1);
      return H.mkQ(1, '計算方法:' + H.fmt(b) + ' ＋ ' + H.fmt(a) + ' ÷ ' + d + ' ＝ ？', H.fmt(ans),
        [H.fmt(H.rd((b + a) / d, 1)), H.fmt(H.rd(ans + 1, 1)), H.fmt(H.rd(q - b, 1))],
        'かけ算・わり算を先に、たし算・ひき算を後に計算するきまりから、まず ' + H.fmt(a) + ' ÷ ' + d + ' = ' + q + 'になり、さらに ' + H.fmt(b) + ' もちろん ' + H.fmt(ans) + '。', { mode: 'fill' });
    },
    function () { // T07 括號優先的小數混合運算
      var a = H.rd(H.ri(45, 95) / 10, 1);
      var b = H.rd(H.ri(11, 35) / 10, 1);
      var diff = H.rd(a - b, 1);
      var d = H.pick([0.2, 0.5]);
      var ans = H.rd(diff / d, 1);
      return H.mkQ(1, '計算しましょう：(' + H.fmt(a) + ' − ' + H.fmt(b) + ') ÷ ' + d + ' ＝ ？', H.fmt(ans),
        [H.fmt(H.rd(a - b / d, 1)), H.fmt(H.rd(ans / 10, 2)), H.fmt(H.rd(diff * d, 2))],
        '先にかっこの中 ' + H.fmt(a) + ' − ' + H.fmt(b) + ' = ' + H.fmt(diff) + 'を計算し、次に ÷ ' + d + ' もちろん ' + H.fmt(ans) + '。', { mode: 'fill' });
    },
    function () { // T08 飲品平分應用（升）
      var nm = H.pick(H.NAMES);
      var cap = H.pick([0.25, 0.3, 0.35, 0.4]);
      var cups = H.ri(6, 15);
      var total = H.rd(cap * cups, 2);
      return H.mkQ(1, nm + '取ってみろ ' + H.fmt(total) + ' Lのジュースを、1つあたり ' + cap + ' L入るコップに等分すると、ちょうど何杯いっぱいになりますか。',
        cups + ' 杯', [(cups - 1) + ' 杯', (cups + 2) + ' 杯', (cups * 10) + ' 杯'],
        '式：' + H.fmt(total) + ' ÷ ' + cap + ' = ' + cups + '（杯）。', { mode: 'word' });
    },
    function () { // T09 購買單價計算（港元）
      var nm = H.pick(H.ADULTS);
      var item = H.pick(H.ITEMS_STATIONERY);
      var qty = H.ri(4, 9);
      var unit = H.rd(H.ri(35, 125) / 10, 1);
      var total = H.rd(unit * qty, 1);
      return H.mkQ(1, nm + '順番に見たとき、' + H.pick(H.SHOPS) + 'お店で ' + qty + ' 着の同じ' + item + '、合計 ' + H.money(total) + '払いました。1つあたり' + item + 'はいくらですか。',
        H.money(unit), [H.money(unit + 0.5), H.money(unit * 10), H.money(H.rd(total - qty, 1))],
        '1つあたりの値段 ＝ 合計の代金 ÷ 個数 ＝ ' + H.fmt(total) + ' ÷ ' + qty + ' = ' + H.money(unit) + '。', { mode: 'word' });
    },
    function () { // T10 絲帶剪段（整除）
      var lenEach = H.pick([0.45, 0.6, 0.75, 0.8]);
      var segs = H.ri(5, 14);
      var total = H.rd(lenEach * segs, 2);
      return H.mkQ(1, '図工の時間に長さ ' + H.fmt(total) + ' mのリボンがあり、 ' + lenEach + ' mごとに切ってリボン飾りを作ります。全部で何本に切ることができますか。',
        segs + ' 本', [(segs + 1) + ' 本', (segs - 2) + ' 本', (segs * 10) + ' 本'],
        '本数 ＝ ' + H.fmt(total) + ' ÷ ' + lenEach + ' = ' + segs + '（本）。', { mode: 'fill' });
    },
    function () { // T11 商的大小規律判斷（概念選擇）
      var a = H.rd(H.ri(24, 88) / 10, 1);
      return H.mkQ(1, '次のうち、計算の結果が次の数より大きくなる式はどれですか： ' + H.fmt(a) + '？',
        H.fmt(a) + ' ÷ 0.8',
        [H.fmt(a) + ' ÷ 1.2', H.fmt(a) + ' × 0.8', H.fmt(a) + ' ÷ 2.5'],
        '正の数を 1 より小さい小数（例：0.8）でわると、商はもとの数より大きくなります。1 より大きい数でわったり、1 より小さい数をかけたりすると小さくなります。', { mode: 'mc' });
    },
    function () { // T12 小數點等值變換（概念選擇）
      var a = H.rd(H.ri(14, 68) / 10, 1);
      var b = H.pick([0.12, 0.16, 0.24, 0.32]);
      return H.mkQ(1, '次のうち、商が「' + H.fmt(a) + ' ÷ ' + b + '」と答えが同じになる式はどれですか？',
        H.fmt(a * 100) + ' ÷ ' + H.fmt(b * 100),
        [H.fmt(a * 10) + ' ÷ ' + H.fmt(b * 100), H.fmt(a * 100) + ' ÷ ' + H.fmt(b * 10), H.fmt(a) + ' ÷ ' + H.fmt(b * 100)],
        'わり算の性質：わられる数とわる数の両方に同じ数（100）をかけたときだけ、商が等しくなります。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 餘數邏輯（去尾法：最多可裝滿）＋ 問餘下多少（注意小數點位置！）
      var cap = H.pick([0.4, 0.6, 0.8]);
      var full = H.ri(6, 14);
      var rem = H.rd(H.pick([0.1, 0.2, 0.3]), 1);
      if (rem >= cap) rem = 0.2;
      var total = H.rd(cap * full + rem, 2);
      return H.mkQ(2, H.pick(H.ADULTS) + '取ってみろ ' + H.fmt(total) + ' Lの豆乳を、 ' + cap + ' Lずつびんにいっぱい入れていくと、最大で何本できて、豆乳は何 Lあまりますか。',
        full + ' 本、あまり ' + H.fmt(rem) + ' L',
        [full + ' 本、あまり ' + H.fmt(rem * 10) + ' L', (full + 1) + ' 本、あまり 0 L', (full - 1) + ' 本、あまり ' + H.fmt(H.rd(rem + cap, 1)) + ' L'],
        '切り捨てにより最大で ' + full + ' 本です。よくあるまちがい：整数に直して計算したあと、あまりの小数点をもどし忘れて、あまり ' + H.fmt(rem * 10) + ' Lと書いてしまうこと！正しいあまりは ' + H.fmt(total) + ' − ' + cap + ' × ' + full + ' = ' + H.fmt(rem) + ' L です。',
        { mode: 'mc', trap: '小数のわり算であまりの小数点をもどす' });
    },
    function () { // T14 餘數邏輯（進一法：最少需要多少個盒）
      var cap = H.pick([0.45, 0.6, 0.75]);
      var full = H.ri(5, 11);
      var extra = H.rd(cap * 0.4, 2);
      var total = H.rd(cap * full + extra, 2);
      var need = full + 1;
      return H.mkQ(2, 'スーパーで ' + H.fmt(total) + ' kgのナッツを袋に分けます。1袋に最大 ' + cap + ' kgまで入るとき、全部のナッツを入れるには、袋は少なくとも何枚必要ですか。',
        need + ' 一つ', [full + ' 一つ', (need + 1) + ' 一つ', (full - 1) + ' 一つ'],
        H.fmt(total) + ' ÷ ' + cap + ' = ' + full + ' 袋であまり ' + H.fmt(extra) + ' kgです。あまったナッツのためにもう1枚袋が必要なので（切り上げ）、少なくとも ' + need + ' 一つ。',
        { mode: 'word', trap: 'あまりの考え方：切り上げ' });
    },
    function () { // T15 單位混用陷阱（升與毫升 / 米與厘米）
      var totalL = H.rd(H.ri(18, 42) / 10, 1);
      var cupMl = H.pick([200, 250, 300]);
      var full = Math.floor((totalL * 1000) / cupMl);
      return H.mkQ(2, H.pick(H.NAMES) + '大きなポットに ' + H.fmt(totalL) + ' Lのレモンティーが入っています。1杯に ' + cupMl + ' mLずつ注ぐと、最大で何杯いっぱいになりますか。',
        full + ' 杯', [Math.floor(totalL / cupMl) + ' 杯', (full + 1) + ' 杯', (full * 10) + ' 杯'],
        'まず単位をそろえます：' + H.fmt(totalL) + ' L = ' + Math.round(totalL * 1000) + ' mL（または ' + cupMl + ' mL = ' + (cupMl / 1000) + ' L）。それからわり算して整数部分をとると ' + full + ' 杯になります。',
        { mode: 'fill', trap: 'LとmLの単位が混ざっている' });
    },
    function () { // T16 隱藏數量陷阱（一打 / 半打 ＋ 找回）
      var nm = H.pick(H.NAMES);
      var unit = H.rd(H.ri(22, 48) / 10, 1);
      var cost = H.rd(unit * 12, 1);
      var pay = Math.ceil(cost / 50) * 50;
      if (pay === cost) pay += 50;
      var change = H.rd(pay - cost, 1);
      return H.mkQ(2, nm + '同じボールペンを1ダース買い、 ' + pay + ' 円札を出したところ、おつりは ' + H.money(change) + 'でした。ボールペン1本あたりの値段は何円ですか。（かっこを使って1つの式で表しましょう）',
        H.money(unit), [H.money(H.rd(pay / 12, 1)), H.money(H.rd(cost / 6, 1)), H.money(H.rd(unit + 1, 1))],
        'かくされた数「1ダース = 12本」。式：(' + pay + ' − ' + H.fmt(change) + ') ÷ 12 = ' + H.fmt(cost) + ' ÷ 12 = ' + H.money(unit) + '。',
        { mode: 'word', trap: 'かくされた数（1ダース = 12）＋ おつり' });
    },
    function () { // T17 逆向倍數比較（A 是 B 的 1.5/2.5 倍，求 B）
      var p = H.pickTwo(H.NAMES);
      var mult = H.pick([1.5, 2.5, 1.2, 1.6]);
      var b = H.rd(H.ri(15, 40) / 10, 1);
      var a = H.rd(b * mult, 2);
      return H.mkQ(2, p[0] + 'さんの記録カードでは、荷物の重さは ' + H.fmt(a) + ' kgで、ちょうど' + p[1] + 'さんの荷物の重さの ' + mult + ' 倍。' + p[1] + 'さんの荷物の重さは何 kgですか。',
        H.fmt(b) + ' キログラム', [H.fmt(H.rd(a * mult, 2)) + ' キログラム', H.fmt(H.rd(a - mult, 2)) + ' キログラム', H.fmt(H.rd(b + 1, 1)) + ' キログラム'],
        '倍の逆算：大きい方（' + H.fmt(a) + 'さん）が小さい方の ' + mult + ' 倍であるとわかっているとき、小さい方を求めるにはわり算を使います：' + H.fmt(a) + ' ÷ ' + mult + ' = ' + H.fmt(b) + ' kg（「倍」という言葉を見てすぐかけ算しないようにしましょう）。',
        { mode: 'fill', trap: '倍の逆算' });
    },
    function () { // T18 多餘資訊干擾（價目表混入無關項目）
      var nm = H.pick(H.NAMES);
      var each = H.rd(H.ri(35, 75) / 10, 1);
      var qty = H.ri(4, 8);
      var total = H.rd(each * qty, 1);
      var extraPrice = H.rd(H.ri(125, 245) / 10, 1);
      return H.mkQ(2, 'パン屋さんで、クッキーは1袋 0.25 kg、チョコレートは1箱 ' + H.money(extraPrice) + '。' + nm + 'お店で ' + qty + ' 袋のクッキーを買って合計 ' + H.money(total) + '払いました。クッキー1袋あたりの値段は何円ですか。',
        H.money(each), [H.money(H.rd(total / 0.25, 1)), H.money(H.rd((total + extraPrice) / qty, 1)), H.money(H.rd(each + 0.5, 1))],
        '「0.25 kg」と「チョコレートの値段」はどちらも不要な情報です。合計の代金 ÷ 袋数 で直接求めます：' + H.fmt(total) + ' ÷ ' + qty + ' = ' + H.money(each) + '。',
        { mode: 'fill', trap: '不要な情報干渉' });
    },

    // --- Stage 3: 2 種高階思維／呈分試挑戰 ---
    function () { // T19 比較兩款包裝「哪款較划算」（單價比較＋節省金額）
      var priceA = H.rd(H.ri(18, 28) * 1.2, 1); // 6盒裝
      var unitA = H.rd(priceA / 6, 2);
      var unitB = H.rd(unitA - H.pick([0.3, 0.4, 0.5]), 2);
      var priceB = H.rd(unitB * 8, 2);
      var diff = H.rd(unitA - unitB, 2);
      return H.mkQ(3, 'スーパーで同じメーカーの牛乳が2種類売られています。Aパックは6本入りで ' + H.money(priceA) + '、Bパックは8本入りで ' + H.money(priceB) + 'です。安い方を買うと、1本あたりいくらお得になりますか。',
        H.money(diff), [H.money(H.rd(Math.abs(priceB - priceA), 2)), H.money(unitB), H.money(H.rd(diff * 2, 2))],
        'Aパック1本あたり：' + H.fmt(priceA) + ' ÷ 6 = ' + H.money(unitA) + '；Bパック1本あたり：' + H.fmt(priceB) + ' ÷ 8 = ' + H.money(unitB) + '；1本あたりお得になるのは ' + H.fmt(unitA) + ' − ' + H.fmt(unitB) + ' = ' + H.money(diff) + '。',
        { mode: 'word', trap: '異なるパックの1つあたりの値段の比較' });
    },
    function () { // T20 兩段式餘料再分裝（先扣已用再除）
      var nm = H.pick(H.ADULTS);
      var total = H.rd(H.ri(52, 88) / 10, 1);
      var used = H.rd(H.ri(12, 24) / 10, 1);
      var rem = H.rd(total - used, 1);
      var pack = 0.4;
      var bags = Math.floor(rem / pack + 1e-9);
      var left = H.rd(rem - bags * pack, 2);
      return H.mkQ(3, nm + '元々 ' + H.fmt(total) + ' kgの小麦粉のうち、ケーキを焼くのに ' + H.fmt(used) + ' kg使いました。残りを 0.4 kgずつ小袋に分けると、最大で何袋できて、小麦粉は何 kgあまりますか。',
        bags + ' 袋、あまり ' + H.fmt(left) + ' キログラム',
        [(bags + 1) + ' 袋、あまり 0 kg', bags + ' 袋、あまり ' + H.fmt(H.rd(left * 10, 1)) + ' キログラム', Math.floor(total / pack) + ' 袋、あまり ' + H.fmt(left) + ' キログラム'],
        'まず使った分をひきます：' + H.fmt(total) + ' − ' + H.fmt(used) + ' = ' + H.fmt(rem) + ' kg；次にわります：' + H.fmt(rem) + ' ÷ 0.4 = ' + bags + ' 袋であまり ' + H.fmt(left) + ' kg「重い」です。',
        { mode: 'word', trap: 'ひいてからわる＋小数のあまりの位もどし' });
    }
  ];

  // =========================================================================
  // 02. MATH-P6-02-PCT1：百分數認識及與小數、分數互化（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-02-PCT1'] = [
    function () { // T01 兩位百分數化小數
      var p = H.pick([18, 24, 36, 45, 62, 78, 84, 95]);
      return H.mkQ(1, '取ってみろ ' + p + '% を小数に直します：', H.fmt(p / 100, 2), [H.fmt(p / 10, 1), H.fmt(p / 1000, 3), String(p)],
        '「%」をとって、小数点を左に2けた移します：' + p + '% = ' + H.fmt(p / 100, 2) + '。', { mode: 'fill' });
    },
    function () { // T02 小數化百分數
      var d = H.pick([0.15, 0.34, 0.56, 0.72, 0.85, 0.92]);
      return H.mkQ(1, '小数 ' + d + ' を百分率（%）に直します：', Math.round(d * 100) + '%', [H.fmt(d * 10) + '%', Math.round(d * 1000) + '%', d + '%'],
        '小数点を右に2けた移して「%」をつけます：' + d + ' × 100% = ' + Math.round(d * 100) + '%。', { mode: 'fill' });
    },
    function () { // T03 常見分數化百分數
      var pair = H.pick([[1, 4, 25], [3, 4, 75], [2, 5, 40], [3, 5, 60], [4, 5, 80], [3, 20, 15], [7, 20, 35], [9, 25, 36]]);
      return H.mkQ(1, '分数 ' + pair[0] + '/' + pair[1] + ' を百分率（%）に直します：', pair[2] + '%',
        [(pair[2] + 5) + '%', (pair[0] * 10) + '%', (100 - pair[2]) + '%'],
        pair[0] + '/' + pair[1] + ' × 100% = ' + pair[2] + '%。', { mode: 'fill' });
    },
    function () { // T04 百分數化最簡分數
      var p = H.pick([15, 24, 35, 45, 64, 72, 85]);
      var ans = H.frac(p, 100);
      return H.mkQ(1, '取ってみろ ' + p + '% を分数に直しましょう（これ以上約分できない形にします）：', ans,
        [p + '/100', H.frac(100 - p, 100), p + '/10'],
        p + '% = ' + p + '/100 とし、分母と分子を最大公約数の ' + H.gcd(p, 100) + '、もっとも簡単な分数に約分すると ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 八分之幾化百分數（必背 12.5% 倍數）
      var n = H.pick([1, 3, 5, 7]);
      var pct = H.rd((n * 100) / 8, 1);
      return H.mkQ(1, '分数 ' + n + '/8 を百分率（%）に直します：', H.fmt(pct) + '%',
        [(n * 12) + '%', H.fmt(pct + 10) + '%', H.fmt(pct / 10, 2) + '%'],
        '1/8 = 12.5% であることをおぼえておくと、 ' + n + '/8 = ' + n + ' × 12.5% = ' + H.fmt(pct) + '%。', { mode: 'mc' });
    },
    function () { // T06 帶分數化百分數（大於 100%）
      var w = H.ri(1, 3);
      var pair = H.pick([[1, 4, 25], [1, 2, 50], [3, 4, 75], [2, 5, 40], [3, 5, 60]]);
      var pct = w * 100 + pair[2];
      return H.mkQ(1, '帯分数 ' + w + ' また ' + pair[0] + '/' + pair[1] + ' を百分率（%）に直します：', pct + '%',
        [(w * 10 + pair[2]) + '%', pair[2] + '%', (pct + 10) + '%'],
        '整数部分 ' + w + ' = ' + (w * 100) + '% に、 ' + pair[0] + '/' + pair[1] + ' = ' + pair[2] + '% をたして、合計 ' + pct + '%。', { mode: 'fill' });
    },
    function () { // T07 大於 1 的小數化百分數
      var d = H.pick([1.05, 1.2, 1.35, 2.08, 2.4, 3.15]);
      var pct = Math.round(d * 100);
      return H.mkQ(1, '小数 ' + d + ' を百分率（%）に直します：', pct + '%',
        [H.fmt(d * 10) + '%', (pct % 100) + '%', (pct * 10) + '%'],
        d + ' × 100% = ' + pct + '%（小数点を右に2けた移します）。', { mode: 'fill' });
    },
    function () { // T08 含小數的百分數化小數（例如 37.5%）
      var p = H.pick([12.5, 37.5, 62.5, 87.5, 4.5, 6.5]);
      var ans = H.fmt(p / 100, 4);
      return H.mkQ(1, '取ってみろ ' + p + '% を小数に直します：', ans,
        [H.fmt(p / 10, 3), H.fmt(p / 1000, 5), String(p)],
        '小数点を左に2けた移します：' + p + '% = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 百格圖陰影比例概念
      var shaded = H.ri(18, 86);
      return H.mkQ(1, '同じ大きさの100個のマスからなる百マス図のうち、 ' + shaded + ' マスに色がぬられています。色のぬられていない部分は全体の何%ですか。',
        (100 - shaded) + '%', [shaded + '%', (shaded - 10) + '%', (100 - shaded) + '/10'],
        '問題が「色のぬられていない部分」を聞いている点に注意：100 − ' + shaded + ' = ' + (100 - shaded) + ' マス、つまり全体の ' + (100 - shaded) + '%。', { mode: 'mc' });
    },
    function () { // T10 整數與百分數互化（1 = 100%）
      var k = H.ri(2, 6);
      return H.mkQ(1, '整数 ' + k + ' を百分率（%）に直すと：', (k * 100) + '%', [k + '%', (k * 10) + '%', (k * 1000) + '%'],
        '1 = 100% なので、 ' + k + ' = ' + (k * 100) + '%。', { mode: 'mc' });
    },
    function () { // T11 百分數加減基本運算
      var a = H.ri(25, 65);
      var b = H.ri(12, 30);
      var ans = a + b;
      return H.mkQ(1, '計算方法:' + a + '% ＋ ' + b + '% ＝ ？', ans + '%', [(a - b) + '%', H.fmt(ans / 100, 2) + '%', (ans + 10) + '%'],
        'どちらも百分率（%）なので、そのまま数をたし算できます：' + a + '% + ' + b + '% = ' + ans + '%。', { mode: 'fill' });
    },
    function () { // T12 1 減去百分數
      var p = H.pick([18, 27, 34, 46, 58, 63, 72]);
      return H.mkQ(1, '計算しましょう：1 − ' + p + '% ＝ ？（答えは % で表しましょう）', (100 - p) + '%',
        [(p - 1) + '%', (90 - p) + '%', H.fmt((100 - p) / 100, 2) + '%'],
        'まず 1 を 100% に直して、100% − ' + p + '% = ' + (100 - p) + '%。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 個位百分數化小數（漏補十分位 0 的經典陷阱）
      var p = H.ri(2, 9);
      var ans = '0.0' + p;
      return H.mkQ(2, '1けたの百分率「' + p + '%」を小数に直すと何になりますか。', ans,
        ['0.' + p, '0.00' + p, String(p)],
        'よくあるまちがい：' + p + '% = ' + p + '/100 = 0.0' + p + '。1けただけ移してまちがえて 0.' + p + '（0.' + p + ' は ' + (p * 10) + '%）。',
        { mode: 'mc', trap: '1けたの百分率で小数点を移すときの 0 の補い' });
    },
    function () { // T14 小於 1% 的百分數化小數（例如 0.5% = 0.005）
      var p = H.pick([0.2, 0.4, 0.5, 0.8]);
      var ans = H.fmt(p / 100, 3);
      return H.mkQ(2, '取ってみろ ' + p + '% を小数に直します：', ans,
        [H.fmt(p / 10, 2), String(p), H.fmt(p / 1000, 4)],
        '小数点を左に2けた移します：' + p + '% = ' + ans + '（まちがえて ' + H.fmt(p / 10, 2) + '）。',
        { mode: 'fill', trap: '1% 未満を小数に直すときに 0 を2つ続けて補う' });
    },
    function () { // T15 除不盡分數化百分數（以帶分數表示，約至最簡）
      var pair = H.pick([[1, 3, '33 と 1/3%'], [2, 3, '66と2/3%'], [1, 6, '16と2/3%'], [5, 6, '83と1/3%'], [1, 7, '14と2/7%']]);
      return H.mkQ(2, '分数 ' + pair[0] + '/' + pair[1] + ' を百分率に直しましょう（帯分数で表し、できる限り約分）：', pair[2],
        ['33%', '66%', '16と4/6%'],
        pair[0] + '/' + pair[1] + ' × 100% = ' + (pair[0] * 100) + '/' + pair[1] + '% = ' + pair[2] + '（分数の部分はこれ以上約分できない形にします）。',
        { mode: 'fill', trap: '割り切れない分数を帯分数の百分率に直し、約分する' });
    },
    function () { // T16 分數、小數、百分數混合排序（全對才給分！）
      var pack = H.pick([
        { arr: ['0.62', '5/8', '60%'], sorted: '60% < 0.62 < 5/8', w1: '60% < 5/8 < 0.62', w2: '0.62 < 60% < 5/8', w3: '5/8 < 0.62 < 60%', note: 'すべて百分率に直すと：60% < 62% < 62.5%（5/8）' },
        { arr: ['7/20', '38%', '0.308'], sorted: '0.308 < 7/20 < 38%', w1: '7/20 < 0.308 < 38%', w2: '0.308 < 38% < 7/20', w3: '38% < 7/20 < 0.308', note: 'すべて百分率に直すと：30.8% < 35%（7/20）< 38%' },
        { arr: ['1.08', '1と1/5', '115%'], sorted: '1.08 < 115% < 1と1/5', w1: '1.08 < 1と1/5 < 115%', w2: '115% < 1.08 < 1と1/5', w3: '1と1/5 < 115% < 1.08', note: 'すべて百分率に直すと：108% < 115% < 120%（1と1/5）' }
      ]);
      return H.mkQ(2, '「' + pack.arr.join('、') + '」を小さい順に並べましょう（すべて合って正解）：', pack.sorted,
        [pack.w1, pack.w2, pack.w3], pack.note + '、次に元の表し方のまま順に並べます。',
        { mode: 'mc', trap: '分数・小数・百分率の混合並べ替え（全問正解のみ得点）' });
    },
    function () { // T17 含小數的百分數化最簡分數（例如 12.5% = 1/8, 37.5% = 3/8）
      var pair = H.pick([[12.5, '1/8'], [37.5, '3/8'], [62.5, '5/8'], [87.5, '7/8'], [2.5, '1/40'], [7.5, '3/40']]);
      return H.mkQ(2, '取ってみろ ' + pair[0] + '% をこれ以上約分できない分数に直しましょう：', pair[1],
        [pair[0] + '/100', '1/4', '3/20'],
        pair[0] + '% = ' + (pair[0] * 10) + '/1000 となり、分子と分母を約分すると ' + pair[1] + '。',
        { mode: 'fill', trap: '小数を含む百分率を倍分してから約分する' });
    },
    function () { // T18 概念判斷：哪一個數與指定值「不相等」（反問陷阱！）
      var pack = H.pick([
        { q: '3/4', eq: ['75%', '0.75', '15/20'], neq: '7.5%' },
        { q: '2/5', eq: ['40%', '0.4', '4/10'], neq: '0.04' },
        { q: '1 と 1/4', eq: ['125%', '1.25', '5/4'], neq: '12.5%' }
      ]);
      return H.mkQ(2, '次のうち、「' + pack.q + '」と【等しくない】ものはどれですか？', pack.neq, pack.eq,
        '問題文の【等しくない】に注意！' + pack.eq.join('、') + ' はすべて ' + pack.q + 'に等しいですが、 ' + pack.neq + ' だけは等しくありません。',
        { mode: 'mc', trap: '否定表現「等しくない」のひっかけ問題' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 找介乎兩數之間的百分數
      var lo = H.pick([['1/3', 33.33], ['3/8', 37.5], ['5/8', 62.5]]);
      var ans = lo[0] === '1/3' ? '35%' : (lo[0] === '3/8' ? '39%' : '65%');
      var hi = lo[0] === '1/3' ? '0.38' : (lo[0] === '3/8' ? '2/5' : '0.68');
      return H.mkQ(3, '次のうち、大きさが ' + lo[0] + ' と ' + hi + ' の間にある百分率はどれですか？', ans,
        [lo[0] === '1/3' ? '32%' : '36%', lo[0] === '1/3' ? '38.5%' : '70%', '3.5%'],
        '両端をどちらも百分率に直して比べます：' + lo[0] + ' ≈ ' + lo[1] + '%，' + hi + ' = ' + (hi === '2/5' ? '40%' : Math.round(parseFloat(hi) * 100) + '%') + '、その中で ' + ans + ' だけが範囲内に入っています。',
        { mode: 'mc', trap: '範囲のはさみうちによる見積もり' });
    },
    function () { // T20 帶分數與百分數混合算式（先統一形式再計）
      var w = H.pick([1, 2]);
      var p = H.pick([25, 40, 60, 75]);
      var addDec = H.pick([0.2, 0.35, 0.5]);
      var ansPct = Math.round((w + p / 100 + addDec) * 100);
      return H.mkQ(3, '計算方法:' + w + ' また ' + H.frac(p, 100) + ' ＋ ' + addDec + ' − 50% ＝ ？（答えは百分率で表しましょう）',
        (ansPct - 50) + '%', [(ansPct + 50) + '%', (ansPct - 5) + '%', H.fmt((ansPct - 50) / 100, 2) + '%'],
        'すべて百分率に直して計算します：' + (w * 100 + p) + '% + ' + Math.round(addDec * 100) + '% − 50% = ' + (ansPct - 50) + '%。',
        { mode: 'word', trap: '分数・小数・百分率の3種混合計算' });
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
      return H.mkQ(1, H.pick(H.CLUBS) + '隊員は全部で ' + tot + ' 人いて、そのうち高学年が ' + pct + '% を占めています。高学年の隊員は何人ですか？',
        H.fmt(ans) + ' 人', [H.fmt(tot - ans) + ' 人', H.fmt(ans + 10) + ' 人', H.fmt(H.rd(tot / pct, 1)) + ' 人'],
        'くらべる量 ＝ もとにする量 × 割合 ＝ ' + tot + ' × ' + pct + '% = ' + H.fmt(ans) + ' 人。', { mode: 'fill' });
    },
    function () { // T02 求 A 佔 B 的百分之幾
      var tot = H.pick([25, 40, 50, 80, 200]);
      var part = H.rd((tot * H.pick([20, 30, 35, 45, 60, 75])) / 100, 0);
      var pct = H.rd((part / tot) * 100, 1);
      return H.mkQ(1, '6年のあるクラスには全部で ' + tot + ' 人の児童がいて、今日は ' + part + ' 人が朝会の朗読に参加しました。朝会の朗読に参加した児童はクラス全体の何%ですか？',
        H.fmt(pct) + '%', [H.fmt(100 - pct) + '%', H.fmt(pct / 10) + '%', part + '%'],
        '百分率 ＝ (' + part + ' ÷ ' + tot + ') × 100% = ' + H.fmt(pct) + '%。', { mode: 'fill' });
    },
    function () { // T03 求餘下部分（先減百分率再乘）
      var tot = H.pick([120, 160, 200, 250, 400]);
      var used = H.pick([20, 30, 35, 45, 60]);
      var ans = H.rd(tot * (100 - used) / 100, 1);
      return H.mkQ(1, H.pick(H.NAMES) + '全部で ' + tot + ' ページの物語の本のうち、全体の ' + used + '% を読みました。まだ読んでいないのは何ページですか？',
        H.fmt(ans) + ' ページ', [H.fmt(tot - ans) + ' ページ', (100 - used) + ' ページ', H.fmt(ans + 20) + ' ページ'],
        '残りのページ数 ＝ ' + tot + ' × (1 − ' + used + '%) = ' + tot + ' × ' + (100 - used) + '% = ' + H.fmt(ans) + ' ページです。', { mode: 'word' });
    },
    function () { // T04 增加了 X% 後的新數值
      var orig = H.pick([80, 120, 150, 200, 250, 400]);
      var inc = H.pick([10, 15, 20, 25, 30]);
      var ans = H.rd(orig * (1 + inc / 100), 1);
      return H.mkQ(1, '図書館で先月貸し出された本は ' + orig + ' 冊で、今月の貸出数は先月より ' + inc + '% 増えました。今月貸し出された本は何冊ですか？',
        H.fmt(ans) + ' 冊', [H.fmt(orig + inc) + ' 冊', H.fmt(H.rd(orig * inc / 100, 1)) + ' 冊', H.fmt(H.rd(orig * (1 - inc / 100), 1)) + ' 冊'],
        '新しい値 ＝ 元の値 × (1 + ' + inc + '%) = ' + orig + ' × ' + (100 + inc) + '% = ' + H.fmt(ans) + ' 冊。', { mode: 'word' });
    },
    function () { // T05 減少了 X% 後的新數值
      var orig = H.pick([100, 150, 200, 240, 300, 500]);
      var dec = H.pick([10, 15, 20, 25, 30]);
      var ans = H.rd(orig * (1 - dec / 100), 1);
      return H.mkQ(1, '学校の今月の電気使用量は、先月の ' + orig + ' kWh より ' + dec + '% 減りました。今月の電気使用量は何 kWh ですか？',
        H.fmt(ans) + ' kWh', [H.fmt(orig - dec) + ' kWh', H.fmt(H.rd(orig * dec / 100, 1)) + ' kWh', H.fmt(H.rd(orig * (1 + dec / 100), 1)) + ' kWh'],
        '今月の電気使用量 ＝ ' + orig + ' × (1 − ' + dec + '%) = ' + H.fmt(ans) + ' kWh です。', { mode: 'fill' });
    },
    function () { // T06 求增加了百分之幾
      var orig = H.pick([40, 50, 80, 100, 200]);
      var pct = H.pick([15, 20, 25, 30, 40]);
      var now = orig + (orig * pct) / 100;
      return H.mkQ(1, 'ある雑誌の値段が、元の ' + orig + ' 円から ' + now + ' 円に値上がりしました。値段は何%上がりましたか？',
        pct + '%', [(now - orig) + '%', H.fmt(H.rd(((now - orig) / now) * 100, 1)) + '%', (100 + pct) + '%'],
        '増加率（%） ＝ (新しい値 − 元の値) ÷ 元の値 × 100% ＝ (' + now + ' − ' + orig + ') ÷ ' + orig + ' × 100% = ' + pct + '%（分母は必ず元の値です！）。', { mode: 'fill' });
    },
    function () { // T07 求減少了百分之幾
      var orig = H.pick([50, 80, 100, 200, 250]);
      var pct = H.pick([10, 20, 25, 30, 40]);
      var now = orig - (orig * pct) / 100;
      return H.mkQ(1, 'ダムの貯水量が ' + orig + ' 万立方メートルから ' + now + ' 万立方メートルに減りました。何%減りましたか？',
        pct + '%', [(orig - now) + '%', (100 - pct) + '%', H.fmt(H.rd(((orig - now) / now) * 100, 1)) + '%'],
        '減少率（%） ＝ (' + orig + ' − ' + now + ') ÷ ' + orig + ' × 100% = ' + pct + '%。', { mode: 'fill' });
    },
    function () { // T08 及格率／出席率計算
      var tot = H.pick([40, 50, 80, 200]);
      var absent = H.pick([2, 4, 6, 8]);
      var present = tot - absent;
      var rate = H.rd((present / tot) * 100, 1);
      return H.mkQ(1, '6年生は全部で ' + tot + ' 人の児童がいて、今日は ' + absent + ' 人が欠席しました。今日の出席率は何%ですか？',
        H.fmt(rate) + '%', [H.fmt(100 - rate) + '%', present + '%', H.fmt(rate - 5) + '%'],
        '先に出席人数を求めます：' + tot + ' − ' + absent + ' = ' + present + ' 人；出席率 ＝ ' + present + ' ÷ ' + tot + ' × 100% = ' + H.fmt(rate) + '%。', { mode: 'fill' });
    },
    function () { // T09 兩項佔比相加
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = H.pick([25, 30, 35]);
      var p2 = H.pick([15, 20, 25]);
      var ans = H.rd(tot * (p1 + p2) / 100, 0);
      return H.mkQ(1, 'ブックフェアのブースには全部で ' + tot + ' 冊の本があり、物語の本が ' + p1 + '%、科学の本が ' + p2 + '% を占めています。これら2種類の本は合わせて何冊ありますか？',
        ans + ' 冊', [H.rd(tot * p1 / 100, 0) + ' 冊', H.rd(tot * (100 - p1 - p2) / 100, 0) + ' 冊', (ans + 20) + ' 冊'],
        '合計の割合は (' + p1 + '% + ' + p2 + '%) = ' + (p1 + p2) + '% で、合わせて ' + tot + ' × ' + (p1 + p2) + '% = ' + ans + ' 冊。', { mode: 'fill' });
    },
    function () { // T10 兩項佔比之差
      var tot = H.pick([200, 250, 300, 400]);
      var p1 = H.pick([45, 50, 55, 60]);
      var p2 = H.pick([20, 25, 30]);
      var ans = H.rd(tot * (p1 - p2) / 100, 0);
      return H.mkQ(1, '学校の植樹デーに全部で ' + tot + ' 鉢の植物があり、バラが ' + p1 + '%、ヒマワリが ' + p2 + '% を占めています。バラはヒマワリより何鉢多いですか？',
        ans + ' 鉢', [(p1 - p2) + ' 鉢', H.rd(tot * (p1 + p2) / 100, 0) + ' 鉢', (ans + 10) + ' 鉢'],
        '差は ' + tot + ' × (' + p1 + '% − ' + p2 + '%) = ' + tot + ' × ' + (p1 - p2) + '% = ' + ans + ' 鉢です。', { mode: 'word' });
    },
    function () { // T11 已知部分與百分率求總數（基本逆推）
      var pct = H.pick([20, 25, 40, 50]);
      var tot = H.pick([80, 120, 160, 200, 240]);
      var part = (tot * pct) / 100;
      return H.mkQ(1, H.pick(H.NAMES) + 'はシールを ' + part + ' 枚集めましたが、これはちょうどセット全体の ' + pct + '% にあたります。セット全体ではシールは何枚ありますか？',
        tot + ' 張', [H.rd(part * pct / 100, 1) + ' 張', (part + pct) + ' 張', (tot + 40) + ' 張'],
        'もとにする量 ＝ くらべる量 ÷ 割合 ＝ ' + part + ' ÷ ' + pct + '% = ' + tot + ' チャン。', { mode: 'fill' });
    },
    function () { // T12 男生女生比例轉化
      var boysPct = H.pick([42, 45, 48, 55, 58, 62]);
      var tot = H.pick([100, 200, 300]);
      var girls = (tot * (100 - boysPct)) / 100;
      return H.mkQ(1, '合唱団は全部で ' + tot + ' 人いて、男子が ' + boysPct + '% を占めています。女子は何人ですか？',
        girls + ' 人', [(tot - girls) + ' 人', (100 - boysPct) + ' 人', (girls + 10) + ' 人'],
        '女子は 100% − ' + boysPct + '% = ' + (100 - boysPct) + '% を占めているので、女子は ' + tot + ' × ' + (100 - boysPct) + '% = ' + girls + ' 人。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 逆向求原值：A 比 B 多 X%，已知 A 求 B！
      var p = H.pickTwo(H.NAMES);
      var pct = H.pick([20, 25, 50]);
      var b = H.pick([60, 80, 100, 120, 160]);
      var a = b * (1 + pct / 100);
      return H.mkQ(2, p[0] + 'はおこづかいを ' + a + ' 円で、' + p[1] + '多い ' + pct + '%。' + p[1] + 'のおこづかいは何円ですか？',
        b + ' ユアン', [H.fmt(a * (1 - pct / 100)) + ' ユアン', (a - pct) + ' ユアン', H.fmt(a * (1 + pct / 100)) + ' ユアン'],
        '難関校でよく出る逆算のひっかけ問題！もとにする量（100%）は' + p[1] + 'なので、 ' + p[0] + ' は (1 + ' + pct + '%) です；' + p[1] + 'を求めるにはわり算を使います：' + a + ' ÷ (1 + ' + pct + '%) = ' + b + ' 円（決して ' + a + ' × (1 − ' + pct + '%)！）。',
        { mode: 'mc', trap: '逆算の比較：AはBよりX%多いとき、Bを求める' });
    },
    function () { // T14 逆向求原值：A 比 B 少 X%，已知 A 求 B！
      var pct = H.pick([20, 25, 40]);
      var b = H.pick([100, 150, 200, 250]);
      var a = b * (1 - pct / 100);
      return H.mkQ(2, 'あるスニーカーの現在の値段は ' + a + ' 円で、定価より ' + pct + '% 安くなっています。このスニーカーの定価は何円ですか？',
        b + ' ユアン', [H.fmt(a * (1 + pct / 100)) + ' ユアン', (a + pct) + ' ユアン', H.fmt(a / (pct / 100)) + ' ユアン'],
        '現在の値段は定価の (1 − ' + pct + '%) = ' + (100 - pct) + '% です；定価 ＝ ' + a + ' ÷ ' + (100 - pct) + '% = ' + b + ' 円（現在の値段にそのまま 1 + ' + pct + '%）。',
        { mode: 'word', trap: '逆算の比較：定価よりX%安いとき、定価を求める' });
    },
    function () { // T15 「佔餘下的 X%」高年級王牌陷阱！
      var nm = H.pick(H.NAMES);
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = H.pick([20, 25, 40]);
      var p2 = H.pick([25, 50, 60]);
      var rem1 = tot * (100 - p1) / 100;
      var day2 = H.rd(rem1 * p2 / 100, 1);
      var wrong = H.rd(tot * p2 / 100, 1);
      return H.mkQ(2, nm + '元々 ' + tot + ' 円持っていて、1日目に全体の ' + p1 + '% を使い、2日目に【残りの】' + p2 + '% を使いました。2日目に使ったのは何円ですか？',
        H.fmt(day2) + ' ユアン', [H.fmt(wrong) + ' ユアン', H.fmt(rem1 - day2) + ' ユアン', H.fmt(tot - rem1 + day2) + ' ユアン'],
        '定番のひっかけ「残りの ' + p2 + '%」！1日目の後に残ったのは ' + tot + ' × (1 − ' + p1 + '%) = ' + rem1 + ' 円で、2日目に使ったのは ' + rem1 + ' × ' + p2 + '% = ' + H.fmt(day2) + ' 円です（決してそのまま ' + tot + ' × ' + p2 + '%）。',
        { mode: 'word', trap: '割合「残りのX%」の計算' });
    },
    function () { // T16 「A 比 B 多 25%，則 B 比 A 少百分之幾？」（基準量轉換！）
      var pack = H.pick([
        { up: 25, down: '20%', w1: '25%', w2: '15%', w3: '75%' },
        { up: 20, down: '16と2/3%', w1: '20%', w2: '25%', w3: '80%' },
        { up: 50, down: '33 と 1/3%', w1: '50%', w2: '25%', w3: '66と2/3%' }
      ]);
      return H.mkQ(2, 'Aの数はBの数より ' + pack.up + '% 多いとき、Bの数はAの数より何%少ないですか？', pack.down,
        [pack.w1, pack.w2, pack.w3],
        'B = 100 とすると、A = ' + (100 + pack.up) + '；BはAより ' + pack.up + ' ÷ ' + (100 + pack.up) + ' × 100% = ' + pack.down + '（分母がAの数に変わっているので、答えは決して ' + pack.up + '%！）。',
        { mode: 'mc', trap: 'もとにする量の入れ替えひっかけ' });
    },
    function () { // T17 多餘資訊干擾 ＋ 求部分百分比
      var apples = H.pick([30, 45, 60]);
      var oranges = H.pick([20, 35, 40]);
      var choc = H.ri(15, 35);
      var fruitTot = apples + oranges;
      var pct = H.rd((apples / fruitTot) * 100, 1);
      return H.mkQ(2, 'パーティーのテーブルに ' + apples + ' リンゴ、' + oranges + ' オレンジと ' + choc + ' 粒のチョコレートが置いてあります。りんごは【果物】全体の何%を占めていますか？',
        H.fmt(pct) + '%', [H.fmt(H.rd((apples / (fruitTot + choc)) * 100, 1)) + '%', H.fmt(100 - pct) + '%', apples + '%'],
        '不要な情報のひっかけ：チョコレートは果物ではありません！果物の合計 ＝ ' + apples + ' + ' + oranges + ' = ' + fruitTot + ' 個で、りんごが占める割合は ' + apples + ' ÷ ' + fruitTot + ' × 100% = ' + H.fmt(pct) + '%。',
        { mode: 'fill', trap: 'いらない情報のまどわし（チョコレートはくだものではない）' });
    },
    function () { // T18 隱藏數量（兩打 / 一打半）＋ 損壞率
      var dozens = H.pick([2, 3, 4]);
      var total = dozens * 12;
      var badPct = 25;
      var good = (total * 75) / 100;
      return H.mkQ(2, 'お店に ' + dozens + ' ダースの卵が運ばれてきました。調べたところ ' + badPct + '% が割れていました。割れていない卵は何個ありますか？',
        good + ' 個', [(total - good) + ' 個', (dozens * 3) + ' 個', (good + 6) + ' 個'],
        '先に隠れた数量を直します：' + dozens + ' ダース = ' + total + ' 個；割れていないのは 1 − 25% = 75% なので、全部で ' + total + ' × 75% = ' + good + ' 匹います。',
        { mode: 'fill', trap: '隠れた数量（1ダース = 12）＋ 割れていない数を問う問題' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 先加價 X% 再減價 X%（必定比原價低！）
      var orig = H.pick([200, 400, 500, 1000]);
      var pct = H.pick([10, 20]);
      var finalP = orig * (1 + pct / 100) * (1 - pct / 100);
      var diffPct = (pct * pct) / 100;
      return H.mkQ(3, '定価 ' + orig + ' 円のスニーカーを、まず ' + pct + '% 値上げし、1か月後に新しい値段から ' + pct + '% 値下げしました。最終的な売値は定価より何円安くなりましたか？',
        H.fmt(orig - finalP) + ' ユアン', ['0 円（定価と同じ）', H.fmt(orig * pct / 100) + ' ユアン', H.fmt(orig - finalP + 10) + ' ユアン'],
        '値上げ後：' + orig + ' × (1 + ' + pct + '%) = ' + (orig * (1 + pct / 100)) + ' 円；さらに値下げ：× (1 − ' + pct + '%) = ' + finalP + ' 円となり、もとの値段より ' + (orig - finalP) + ' 円安くなります（実質 ' + diffPct + '%の下落で、決して同じではありません！）。',
        { mode: 'word', trap: '同じ割合で値上げしてから値下げすると必ず下がる' });
    },
    function () { // T20 兩次「餘下百分比」逆推原總數
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = 20; // 餘 80%
      var p2 = 25; // 餘 80% * 75% = 60%
      var left = (tot * 60) / 100;
      return H.mkQ(3, H.pick(H.NAMES) + 'おこづかいの ' + p1 + '% で本を買い、さらに残りの ' + p2 + '% で文房具を買ったところ、最後に ' + left + ' 円残りました。はじめは何円持っていましたか。（式も書きましょう）',
        tot + ' ユアン', [H.fmt(H.rd(left / 0.55, 1)) + ' ユアン', (left * 2) + ' ユアン', (tot + 50) + ' ユアン'],
        '残りは全体の (1 − 20%) × (1 − 25%) = 80% × 75% = 60% です。はじめの金額 ＝ ' + left + ' ÷ 60% = ' + tot + ' 円（1 − 20% − 25% = 55% と引き算しないように注意しましょう）。',
        { mode: 'word', trap: '「残りの X%」から全体の金額を逆算する' });
    }
  ];

  // =========================================================================
  // 04. MATH-P6-04-DISCOUNT：折扣與日常百分比應用（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-04-DISCOUNT'] = [
    function () { // T01 基本幾折求售價（八折 / 七折 / 九折）
      var disc = H.pick([[8, '2割引き', 0.8], [7, '3割引き', 0.7], [9, '1割引き', 0.9], [6, '4割引き', 0.6]]);
      var mp = H.pick([120, 150, 200, 250, 320, 400]);
      var sp = H.rd(mp * disc[2], 1);
      return H.mkQ(1, '1つの' + H.pick(H.ITEMS_SPORT) + '定価 ' + mp + ' 円の品物を、いま' + disc[1] + 'で売ると、割引後の値段は何円ですか。',
        H.money(sp), [H.money(mp - sp), H.money(mp - disc[0] * 10), H.money(sp + 20)],
        disc[1] + 'つまり定価の ' + (disc[2] * 100) + '% で売ることになります：' + mp + ' × ' + (disc[2] * 100) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位折扣（八五折 / 七五折 / 九五折）
      var disc = H.pick([['15%引き', 0.85], ['25%引き', 0.75], ['5%引き', 0.95], ['35%引き', 0.65]]);
      var mp = H.pick([160, 200, 240, 320, 400]);
      var sp = H.rd(mp * disc[1], 1);
      return H.mkQ(1, H.pick(H.SHOPS) + 'で大セールを行っています。定価 ' + mp + ' 円の品物がすべて' + disc[0] + 'のとき、いまの売値は何円ですか。',
        H.money(sp), [H.money(mp - sp), H.money(H.rd(mp * (disc[1] - 0.1), 1)), H.money(sp + 15)],
        disc[0] + ' = ' + Math.round(disc[1] * 100) + '% です。売値 ＝ ' + mp + ' × ' + Math.round(disc[1] * 100) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T03 求便宜了（節省了）多少元
      var disc = H.pick([['2割引き', 0.8], ['3割引き', 0.7], ['15%引き', 0.85], ['25%引き', 0.75]]);
      var mp = H.pick([120, 200, 280, 360, 400]);
      var save = H.rd(mp * (1 - disc[1]), 1);
      return H.mkQ(1, '定価 ' + mp + ' 円のコートを、いま' + disc[0] + 'で売っています。このコートを買うと何円安くなりますか。',
        H.money(save), [H.money(mp - save), H.money(save + 10), H.money(H.rd(save / 2, 1))],
        '安くなる金額 ＝ 定価 × (1 − ' + Math.round(disc[1] * 100) + '%) = ' + mp + ' × ' + Math.round((1 - disc[1]) * 100) + '% = ' + H.money(save) + '。', { mode: 'fill' });
    },
    function () { // T04 已知原價與售價求折扣（幾折）
      var pair = H.pick([[0.8, '2割引き'], [0.7, '3割引き'], [0.75, '25%引き'], [0.85, '15%引き'], [0.6, '4割引き']]);
      var mp = H.pick([100, 200, 400]);
      var sp = mp * pair[0];
      return H.mkQ(1, '定価 ' + mp + ' 円のスニーカーが、いま ' + sp + ' 円に値下げして売られています。このスニーカーは何割引きで売られていますか。',
        pair[1], ['8割引き', '7割引き', pair[1] === '2割引き' ? '25%引き' : '2割引き'],
        '売値の割合 ＝ 売値 ÷ 定価 × 100% ＝ ' + sp + ' ÷ ' + mp + ' × 100% = ' + Math.round(pair[0] * 100) + '%、つまり' + pair[1] + '。', { mode: 'mc' });
    },
    function () { // T05 買多件折實總價
      var nm = H.pick(H.NAMES);
      var item = H.pick(H.ITEMS_STATIONERY);
      var mp = H.pick([20, 25, 30, 40]);
      var qty = H.ri(3, 6);
      var disc = H.pick([['2割引き', 0.8], ['1割引き', 0.9]]);
      var ans = H.rd(mp * qty * disc[1], 1);
      return H.mkQ(1, '1つあたり' + item + '定価 ' + mp + ' 円、' + nm + 'お店で ' + qty + ' 個買って' + disc[0] + 'の割引を受けると、合計で何円払いますか。',
        H.money(ans), [H.money(mp * qty), H.money(mp * qty - ans), H.money(ans + mp)],
        '合計金額 ＝ ' + mp + ' × ' + qty + ' × ' + Math.round(disc[1] * 100) + '% = ' + H.money(ans) + '。', { mode: 'word' });
    },
    function () { // T06 銀行單利息（1 年）
      var p = H.pick([2000, 4000, 5000, 8000, 10000]);
      var r = H.pick([2, 3, 4, 5]);
      var inter = (p * r) / 100;
      return H.mkQ(1, H.pick(H.ADULTS) + '取ってみろ ' + p + ' 円を銀行に預けました。年利が ' + r + '% のとき、1年後に受け取れる利息は何円ですか。',
        inter + ' ユアン', [(p + inter) + ' ユアン', (inter * 10) + ' ユアン', (inter / 2) + ' ユアン'],
        '単利の利息 ＝ 元金 × 年利率 × 年数 ＝ ' + p + ' × ' + r + '% × 1 = ' + inter + ' 円です。', { mode: 'fill' });
    },
    function () { // T07 銀行本利和（2 年）
      var p = H.pick([5000, 6000, 8000, 10000]);
      var r = H.pick([2, 3, 4]);
      var inter = (p * r * 2) / 100;
      return H.mkQ(1, H.pick(H.ADULTS) + '取ってみろ ' + p + ' 円を銀行の2年定期預金に預けました。年利 ' + r + '% のとき、満期時に元金と利息を合わせて何円受け取れますか。',
        (p + inter) + ' ユアン', [inter + ' ユアン', (p + inter / 2) + ' ユアン', (p + inter * 2) + ' ユアン'],
        '2年間の利息 ＝ ' + p + ' × ' + r + '% × 2 = ' + inter + ' 円、元利合計 ＝ ' + p + ' + ' + inter + ' = ' + (p + inter) + ' 円です。', { mode: 'word' });
    },
    function () { // T08 盈利與成本（賺 X%）
      var cost = H.pick([80, 120, 150, 200, 300]);
      var prof = H.pick([15, 20, 25, 30]);
      var sp = H.rd(cost * (1 + prof / 100), 1);
      return H.mkQ(1, 'おもちゃ屋が仕入れ値 ' + cost + ' 円でプラモデルを1箱仕入れ、利益を ' + prof + '% のせて売りました。売値は何円ですか。',
        H.money(sp), [H.money(sp - cost), H.money(cost + prof), H.money(H.rd(cost * (1 - prof / 100), 1))],
        '売値 ＝ 仕入れ値 × (1 + ' + prof + '%) = ' + cost + ' × ' + (100 + prof) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T09 虧蝕計算（蝕 X%）
      var cost = H.pick([100, 150, 200, 250, 400]);
      var loss = H.pick([10, 15, 20, 30]);
      var sp = H.rd(cost * (1 - loss / 100), 1);
      return H.mkQ(1, '店主が ' + cost + ' 円で品物を1つ仕入れ、在庫処分で ' + loss + '% 損をして売りました。この品物の売値は何円ですか。',
        H.money(sp), [H.money(cost - sp), H.money(cost - loss), H.money(H.rd(cost * (1 + loss / 100), 1))],
        '売値 ＝ ' + cost + ' × (1 − ' + loss + '%) = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T10 餐廳加一服務費（香港日常必考！）
      var bill = H.pick([120, 150, 180, 240, 300, 360]);
      var total = H.rd(bill * 1.1, 1);
      return H.mkQ(1, H.pick(H.NAMES) + '家族でレストランへ昼食に行きました。料理の代金は合計 ' + bill + ' 円で、さらに「サービス料10%」がかかります。お会計は合計何円ですか。',
        H.money(total), [H.money(bill * 0.1), H.money(bill + 1), H.money(bill + 10)],
        'サービス料（10%） ＝ ' + bill + ' × 10% = ' + (bill * 0.1) + ' 円、お会計の合計 ＝ ' + bill + ' × (1 + 10%) = ' + H.money(total) + '。', { mode: 'fill' });
    },
    function () { // T11 折扣後找回金額
      var mp = H.pick([120, 160, 180, 220]);
      var sp = H.rd(mp * 0.75, 1);
      var pay = 200;
      var chg = H.rd(pay - sp, 1);
      return H.mkQ(1, H.pick(H.NAMES) + '定価 ' + mp + ' 円で、いま25%引きになっているランドセルを買い、200円を出しました。おつりは何円ですか。',
        H.money(chg), [H.money(sp), H.money(200 - mp), H.money(chg + 10)],
        '割引後の値段 ＝ ' + mp + ' × 75% = ' + H.money(sp) + '、おつり ＝ 200 − ' + H.fmt(sp) + ' = ' + H.money(chg) + '。', { mode: 'word' });
    },
    function () { // T12 買二送一 / 買三送一相等於幾折
      var pack = H.pick([
        { txt: '3個買うと1個無料', ans: '25%引き', w: ['7割引き', '75%引き', '33%引き'], note: '3個分の値段で4個買えるので：3 ÷ 4 = 75% = 25%引き' },
        { txt: '4個買うと1個無料', ans: '2割引き', w: ['8割引き', '25%引き', '15%引き'], note: '4個分の値段で5個買えるので：4 ÷ 5 = 80% = 2割引き' },
        { txt: '1個買うと1個無料', ans: '5割引き', w: ['9割引き', '1割引き', '25%引き'], note: '1個分の値段で2個買えるので：1 ÷ 2 = 50% = 5割引き' }
      ]);
      return H.mkQ(1, 'スーパーの飲み物が「' + pack.txt + '」（1本あたり同じ値段）のセール中です。この割引は何割引き（または何%引き）にあたりますか。',
        pack.ans, pack.w, pack.note + '。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 中文「八折」vs 英文「20% OFF」混淆陷阱！
      var offPct = H.pick([20, 25, 30, 15]);
      var mp = H.pick([200, 300, 400]);
      var sp = H.rd(mp * (100 - offPct) / 100, 1);
      return H.mkQ(2, 'お店のポスターに「全品 ' + offPct + '% OFF」と書いてあります。定価 ' + mp + ' 円のトレーナーの割引後の値段は何円ですか。',
        H.money(sp), [H.money(mp - sp), H.money(mp - offPct), H.money(sp + 20)],
        'よくある割引のひっかけ問題！「' + offPct + '% OFF」は ' + offPct + '% 引くこと（つまり ' + (100 - offPct) + '% を払うこと）で、 ' + offPct + '% をかけるのではありません！売値 ＝ ' + mp + ' × (1 − ' + offPct + '%) = ' + H.money(sp) + '。',
        { mode: 'mc', trap: '「〇割払い（〇折）」と「% OFF」のちがい' });
    },
    function () { // T14 已知折實價反推標價（除法！）
      var disc = H.pick([['2割引き', 0.8], ['25%引き', 0.75], ['4割引き', 0.6]]);
      var mp = H.pick([160, 200, 240, 320, 400]);
      var sp = H.rd(mp * disc[1], 1);
      return H.mkQ(2, 'スーツケースを' + disc[0] + 'で売り、割引後の値段は ' + H.money(sp) + '。もとの値段（定価）は何円ですか。',
        mp + ' ユアン', [H.money(H.rd(sp * (2 - disc[1]), 1)), H.money(H.rd(sp * disc[1], 1)), (mp + 40) + ' ユアン'],
        'もとの値段 ＝ 割引後の値段 ÷ 払う割合 ＝ ' + H.fmt(sp) + ' ÷ ' + Math.round(disc[1] * 100) + '% = ' + mp + ' 円です。',
        { mode: 'fill', trap: '割引後の値段から定価を逆算する' });
    },
    function () { // T15 已知「便宜了多少元」反推標價！
      var disc = H.pick([['2割引き', 0.8, 20], ['25%引き', 0.75, 25], ['3割引き', 0.7, 30]]);
      var mp = H.pick([200, 300, 400, 500]);
      var save = (mp * disc[2]) / 100;
      return H.mkQ(2, 'ハードカバーの辞書が' + disc[0] + 'で売られており、定価より ' + save + ' 円安くなっています。この辞書の定価は何円ですか。',
        mp + ' ユアン', [H.fmt(H.rd(save / disc[1], 1)) + ' ユアン', (save * 2) + ' ユアン', (mp - save) + ' ユアン'],
        '問題を解くカギ：' + save + ' 円は「安くなった金額」で、割引の割合 (1 − ' + Math.round(disc[1] * 100) + '%) = ' + disc[2] + '% にあたります！定価 ＝ ' + save + ' ÷ ' + disc[2] + '% = ' + mp + ' 円です。',
        { mode: 'word', trap: '安くなった金額から定価を逆算する' });
    },
    function () { // T16 疊加折扣「折上折」（八折後會員再九折 ≠ 七折！）
      var mp = H.pick([200, 300, 400, 500]);
      var sp = H.rd(mp * 0.8 * 0.9, 1);
      var wrong = H.rd(mp * 0.7, 1);
      return H.mkQ(2, '定価 ' + mp + ' 円のダウンジャケットをまず2割引きで売り、会員はそこからさらに1割引き（「割引の重ねがけ」）になります。会員は最終的に何円払いますか。',
        H.money(sp), [H.money(wrong), H.money(mp * 0.8), H.money(mp - sp)],
        '重ね割引のひっかけ：2割引きしてからさらに1割引きするのは × 80% × 90% = 72%（28%引き）であり、決して3割引き（70%）ではありません！売値 ＝ ' + mp + ' × 80% × 90% = ' + H.money(sp) + '。',
        { mode: 'mc', trap: '割引の重ねがけ（連続割引）' });
    },
    function () { // T17 隱藏時間單位（半年 = 0.5 年）單利息計算
      var p = H.pick([4000, 6000, 8000, 12000]);
      var r = H.pick([3, 4, 5]);
      var inter = (p * r * 0.5) / 100;
      return H.mkQ(2, H.pick(H.ADULTS) + '取ってみろ ' + p + ' 円を銀行に預けました。年利が ' + r + '% のとき、「半年」預けると受け取れる利息は何円ですか。',
        inter + ' ユアン', [(inter * 2) + ' ユアン', (inter * 12) + ' ユアン', (p + inter) + ' ユアン'],
        '時間のひっかけに注意：「半年」= 0.5年（6/12年）です！利息 ＝ ' + p + ' × ' + r + '% × 0.5 = ' + inter + ' 円（0.5 をかけ忘れないようにしましょう）。',
        { mode: 'fill', trap: '隠れた数量：半年 = 0.5年' });
    },
    function () { // T18 比較哪個優惠較抵（「七五折」vs「20% OFF」vs「滿額減」）
      var mp = 400;
      return H.mkQ(2, '同じ定価 400 円のランドセルが4つのお店で別々の割引をしています。割引後の値段が【いちばん安い】のはどのお店ですか。',
        'C店：30% OFF',
        ['A店：25%引き', 'B店：20% OFF', 'D店：2割引きの後さらに 25 円引き'],
        '1つずつ計算すると：A店 400×75%=300 円、B店 400×80%=320 円、C店 400×70%=280 円、D店 400×80%−25=295 円。よってC店がいちばん安いです！',
        { mode: 'mc', trap: '4つのお店の割引方法の比較' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 標價、折扣與成本盈利綜合（呈分試壓軸題！）
      var cost = H.pick([100, 150, 200, 250]);
      var mp = cost * 1.5; // 標價比成本高 50%
      var sp = mp * 0.8;   // 八折出售 -> 1.2 * cost = 賺 20%
      var profit = sp - cost;
      return H.mkQ(3, '店主が仕入れ値 ' + cost + ' 円でイヤホンを1つ仕入れ、まず仕入れ値より 50% 高く定価をつけ、その後2割引きで売りました。このイヤホンを売って最終的に何円もうかりましたか。（または何%の利益ですか。）',
        '利益 ' + profit + ' 円（20%）',
        ['利益 ' + (mp - cost) + ' 円（30%）', '損失 ' + profit + ' ユアン', '損も得もなし（0 円）'],
        '手順：(1) 定価 = ' + cost + ' × (1 + 50%) = ' + mp + ' 円、(2) 売値 = ' + mp + ' × 80% = ' + sp + ' 円、(3) 利益 = ' + sp + ' − ' + cost + ' = ' + profit + ' 円（20%）。',
        { mode: 'word', trap: '仕入れ値→定価→割引→最終利益' });
    },
    function () { // T20 先折扣再加一服務費（香港酒樓／餐廳實戰題）
      var bill = H.pick([200, 300, 400, 500]);
      var discSp = bill * 0.8;
      var svc = bill * 0.1; // 香港餐廳常見按原價計加一！
      var total = discSp + svc;
      return H.mkQ(3, 'レストランの料理のもとの値段は ' + bill + ' 円で、会員は料理が2割引きになりますが、「サービス料10%」は【もとの値段】で計算します。お会計の合計は何円ですか。',
        total + ' ユアン', [(discSp * 1.1) + ' ユアン', (bill * 0.9) + ' ユアン', (discSp + 10) + ' ユアン'],
        '問題のひっかけに注意：サービス料はもとの値段で計算します！料理の割引後の値段 = ' + bill + ' × 80% = ' + discSp + ' 円、サービス料（10%） = ' + bill + ' × 10% = ' + svc + ' 円、合計 = ' + total + ' 円です。',
        { mode: 'word', trap: 'サービス料10%をもとの値段で計算する' });
    }
  ];

  // =========================================================================
  // 05. MATH-P6-05-EQUATION2：簡易方程（二）（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-05-EQUATION2'] = [
    function () { // T01 ax + b = c
      var a = H.ri(2, 7), x = H.ri(4, 15), b = H.ri(3, 19), c = a * x + b;
      return H.mkQ(1, '方程式をときましょう：' + a + 'x ＋ ' + b + ' ＝ ' + c, 'x = ' + x,
        ['x = ' + (x + 2), 'x = ' + Math.round((c + b) / a), 'x = ' + (c - b)],
        '先にたし算・ひき算を消します：' + a + 'x = ' + c + ' − ' + b + ' = ' + (c - b) + '、次にかけ算・わり算を消します：x = ' + (c - b) + ' ÷ ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T02 ax - b = c
      var a = H.ri(2, 8), x = H.ri(5, 16), b = H.ri(4, 18), c = a * x - b;
      return H.mkQ(1, '方程式をときましょう：' + a + 'x − ' + b + ' ＝ ' + c, 'x = ' + x,
        ['x = ' + Math.max(1, Math.round((c - b) / a)), 'x = ' + (x + 3), 'x = ' + (c + b)],
        '両辺に ' + b + ' もちろん ' + a + 'x = ' + (c + b) + 'をたし、さらに両辺を ' + a + ' でわると x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T03 x / a + b = c
      var a = H.ri(2, 6), q = H.ri(3, 10), x = a * q, b = H.ri(4, 15), c = q + b;
      return H.mkQ(1, '方程式を解きましょう：x/' + a + ' ＋ ' + b + ' ＝ ' + c, 'x = ' + x,
        ['x = ' + q, 'x = ' + ((c + b) * a), 'x = ' + (x + a)],
        'まずひき算（ ' + b + ' ）をすると x/' + a + ' = ' + q + '、さらに ' + a + ' でわると x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T04 x / a - b = c
      var a = H.ri(3, 7), q = H.ri(6, 12), x = a * q, b = H.ri(2, 5), c = q - b;
      return H.mkQ(1, '方程式を解きましょう：x/' + a + ' − ' + b + ' ＝ ' + c, 'x = ' + x,
        ['x = ' + ((c - b) * a), 'x = ' + q, 'x = ' + (x - a)],
        'まずたし算（ ' + b + ' ）をすると x/' + a + ' = ' + q + '、さらに ' + a + ' でわると x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T05 a(x + b) = c（括號方程）
      var a = H.ri(2, 6), x = H.ri(4, 14), b = H.ri(2, 9), c = a * (x + b);
      return H.mkQ(1, '方程式をときましょう：' + a + '(x ＋ ' + b + ') ＝ ' + c, 'x = ' + x,
        ['x = ' + (x + b), 'x = ' + Math.round((c - b) / a), 'x = ' + (x + 2)],
        'まずかっこ全体を1つのまとまりと見て、両辺を ' + a + ' でわると x + ' + b + ' = ' + (x + b) + '、よって x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T06 a(x - b) = c（括號方程）
      var a = H.ri(3, 7), x = H.ri(8, 18), b = H.ri(2, 6), c = a * (x - b);
      return H.mkQ(1, '方程式をときましょう：' + a + '(x − ' + b + ') ＝ ' + c, 'x = ' + x,
        ['x = ' + (x - b), 'x = ' + (x - 2 * b), 'x = ' + Math.round((c + b) / a)],
        '両辺を ' + a + ' でわると x − ' + b + ' = ' + (x - b) + 'になり、さらに ' + b + ' でわると x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T07 合併同類項 ax + bx = c
      var a = H.ri(2, 5), b = H.ri(2, 4), x = H.ri(4, 14), c = (a + b) * x;
      return H.mkQ(1, '方程式をときましょう：' + a + 'x ＋ ' + b + 'x ＝ ' + c, 'x = ' + x,
        ['x = ' + (x + 2), 'x = ' + Math.round(c / a), 'x = ' + (a + b)],
        'まず同類項をまとめます：(' + a + ' + ' + b + ')x = ' + (a + b) + 'x = ' + c + '、よって x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T08 合併同類項 ax - bx = c
      var b = H.ri(2, 4), a = b + H.ri(2, 4), x = H.ri(5, 16), c = (a - b) * x;
      return H.mkQ(1, '方程式をときましょう：' + a + 'x − ' + b + 'x ＝ ' + c, 'x = ' + x,
        ['x = ' + Math.round(c / (a + b)), 'x = ' + (x + 3), 'x = ' + (a - b)],
        'まずまとめます：' + (a - b) + 'x = ' + c + '，x = ' + c + ' ÷ ' + (a - b) + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T09 含分數系數的方程 (2/3)x = c
      var num = H.pick([2, 3, 4]), den = num + H.pick([1, 2, 3]);
      var g = H.gcd(num, den); num /= g; den /= g;
      var k = H.ri(3, 9), x = den * k, c = num * k;
      return H.mkQ(1, '方程式をときましょう：' + num + '/' + den + ' x ＝ ' + c, 'x = ' + x,
        ['x = ' + Math.round((c * num) / den), 'x = ' + (c + den), 'x = ' + (x + den)],
        '両辺に逆数をかけます： ' + den + '/' + num + '：x = ' + c + ' × ' + den + ' ÷ ' + num + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T10 含百分數的方程 (1 + 20%)x = c
      var p = H.pick([20, 25, 50]);
      var x = H.pick([40, 60, 80, 120]);
      var c = x * (1 + p / 100);
      return H.mkQ(1, '方程式を解きましょう：(1 ＋ ' + p + '%) y ＝ ' + c, 'y = ' + x,
        ['y = ' + H.rd(c * (1 - p / 100), 1), 'y = ' + (c - p), 'y = ' + (x + 20)],
        (100 + p) + '% y = ' + c + '，y = ' + c + ' ÷ ' + ((100 + p) / 100) + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T11 購物列方程應用題
      var nm = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var qty = H.ri(3, 6), unit = H.ri(8, 24), extra = H.ri(12, 35), tot = qty * unit + extra;
      return H.mkQ(1, nm + 'お店で ' + qty + ' 着の同じ' + item + 'と、 ' + extra + ' 円の筆箱を1つ買い、合計 ' + tot + ' 円払いました。この' + item + 'は1つ何円ですか？（方程式を立てて答えましょう）',
        unit + ' ユアン', [Math.round((tot + extra) / qty) + ' ユアン', (unit + 2) + ' ユアン', (tot - extra) + ' ユアン'],
        'この' + item + '1つの値段を x 円とします：' + qty + 'x + ' + extra + ' = ' + tot + '、解くと x = ' + unit + '。答え：1つ ' + unit + ' 円です。', { mode: 'word' });
    },
    function () { // T12 長方形周界列方程求闊
      var L = H.ri(12, 24), W = H.ri(5, 11), P = 2 * (L + W);
      return H.mkQ(1, 'ある長方形の花だんの周の長さは ' + P + ' m、たての長さは ' + L + ' m です。よこの長さは何 m ですか？（方程式を立てて答えましょう）',
        W + ' m', [(P - L) + ' m', (P / 2 + L) + ' m', (W + 2) + ' m'],
        'よこの長さを y m とします：2(' + L + ' + y) = ' + P + '，' + L + ' + y = ' + (P / 2) + '，y = ' + W + '。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 陷阱：題目求「2x + 3」或「x + 5」而非 x！
      var a = H.ri(3, 6), x = H.ri(4, 12), b = H.ri(5, 14), c = a * x - b;
      var askAdd = H.ri(4, 9);
      var ans = x + askAdd;
      return H.mkQ(2, 'もし ' + a + 'x − ' + b + ' ＝ ' + c + 'ならば、「x ＋ ' + askAdd + '」の値はいくつですか？',
        String(ans), [String(x), String(ans + 2), String(Math.max(1, x - askAdd))],
        'ひっかけ問題に注意！まず x = ' + x + 'を求めますが、問題で聞かれているのは x + ' + askAdd + 'なので、x を求めただけで終わりにしないで！答え ＝ ' + x + ' + ' + askAdd + ' = ' + ans + '。',
        { mode: 'mc', trap: 'x を求めたあと、式に代入して値を求める必要があります' });
    },
    function () { // T14 逆向方程：減數是未知數（c - ax = b）
      var a = H.ri(2, 5), x = H.ri(3, 9), b = H.ri(8, 22), c = a * x + b;
      return H.mkQ(2, '方程式をときましょう：' + c + ' − ' + a + 'k ＝ ' + b, 'k = ' + x,
        ['k = ' + Math.round((c + b) / a), 'k = ' + (x + 2), 'k = ' + (c - b)],
        '引く数の位置に未知数があるときは、 ' + c + ' と ' + b + ' を足してはいけません！' + a + 'k = ' + c + ' − ' + b + ' = ' + (c - b) + '、よって k = ' + x + '。',
        { mode: 'fill', trap: '未知数が引く数の位置にある問題' });
    },
    function () { // T15 逆向比較倍數應用題（必須列方程）
      var p = H.pickTwo(H.NAMES);
      var m = H.ri(2, 4), less = H.ri(5, 15), b = H.ri(14, 30), a = m * b - less;
      return H.mkQ(2, p[0] + 'はい ' + a + ' ステッカー、比較' + p[1] + 'の ' + m + ' 倍より少なく、その差は ' + less + ' チャン。' + p[1] + 'はシールを何枚持っていますか？（方程式を立てて答えましょう）',
        b + ' 張', [Math.round((a - less) / m) + ' 張', (a * m - less) + ' 張', (b + 4) + ' 張'],
        'ここで' + p[1] + 'の枚数を x 枚とします：' + m + 'x − ' + less + ' = ' + a + '，' + m + 'x = ' + (a + less) + '，x = ' + b + '（「少ない」という言葉を見てすぐ引き算しないように注意！）。',
        { mode: 'word', trap: '逆算の文章題：B の N 倍より X 少ない数から B を求める' });
    },
    function () { // T16 隱藏數量（主角和 N 位朋友 ＝ N+1 人！）
      var nm = H.pick(H.NAMES), friends = H.ri(3, 5), people = friends + 1;
      var each = H.ri(28, 55), disc = H.ri(12, 30), paid = people * each - disc;
      return H.mkQ(2, nm + 'と ' + friends + ' 人の友だちと一緒に同じランチセットを注文し、 ' + disc + ' 円の割引クーポンを使って合計 ' + paid + ' 円払いました。ランチセット1人分の元の値段は何円ですか？（方程式を立てて答えましょう）',
        each + ' ユアン', [Math.round((paid + disc) / friends) + ' ユアン', Math.round((paid - disc) / people) + ' ユアン', (each + 5) + ' ユアン'],
        '隠れた人数のひっかけ：「' + nm + 'と ' + friends + ' 人の友だち」なので合計 ' + people + ' 人になります！1人分の元の値段を x 円とします：' + people + 'x − ' + disc + ' = ' + paid + '、解くと x = ' + each + '。',
        { mode: 'word', trap: '隠れた数量：主人公と N 人の友だちで合計 N+1 人' });
    },
    function () { // T17 梯形面積列方程求上底（忘乘 2 陷阱）
      var a = H.ri(6, 12), b = H.ri(14, 22), h = H.pick([6, 8, 10]), area = ((a + b) * h) / 2;
      return H.mkQ(2, 'ある台形の面積は ' + area + ' cm²、下底は ' + b + ' cm、高さは ' + h + ' cm です。上底は何 cm ですか？（方程式を立てて答えましょう）',
        a + ' cm', [Math.max(1, Math.round(area / h - b)) + ' cm', (a + 4) + ' cm', (b - a) + ' cm'],
        '上底を y cm とします：(y + ' + b + ') × ' + h + ' ÷ 2 = ' + area + '、まず両辺に 2 をかけて (y + ' + b + ') × ' + h + ' = ' + (area * 2) + '、解くと y = ' + a + ' cm。',
        { mode: 'word', trap: '台形の面積公式を逆算するときに 2 をかけ忘れる' });
    },
    function () { // T18 和倍問題（x + nx = 總數）
      var p = H.pickTwo(H.NAMES);
      var m = H.ri(2, 4), b = H.ri(12, 28), tot = (m + 1) * b;
      return H.mkQ(2, p[0] + 'と' + p[1] + '合わせて ' + tot + ' 個のビー玉があり、' + p[0] + 'の数は' + p[1] + 'の ' + m + ' 倍。' + p[0] + 'はビー玉を何個持っていますか？',
        (m * b) + ' 穀物', [b + ' 穀物', Math.round(tot / m) + ' 穀物', (m * b - b) + ' 穀物'],
        'ここで' + p[1] + 'が x 個とすると、' + p[0] + 'はい ' + m + 'x 個、x + ' + m + 'x = ' + tot + ' でわると x = ' + b + '。問題で聞かれているのは【' + p[0] + '】なので、 ' + m + ' × ' + b + ' = ' + (m * b) + ' 個です！',
        { mode: 'mc', trap: '和倍算の方程式＋x ではなく大きい方を聞く問題' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 連分數加減方程 (x/2 + x/3 = c)
      var k = H.ri(4, 12), x = 6 * k, c = 5 * k;
      return H.mkQ(3, '方程式を解きましょう：x/2 ＋ x/3 ＝ ' + c, 'x = ' + x,
        ['x = ' + (c * 5), 'x = ' + (k * 3), 'x = ' + (x + 6)],
        '通分してまとめます：3x/6 + 2x/6 = 5x/6 = ' + c + '，x = ' + c + ' × 6 ÷ 5 = ' + x + '。',
        { mode: 'fill', trap: '異分母分数の方程式の通分とまとめ' });
    },
    function () { // T20 連續偶數之和（或年齡差方程）
      var mid = H.pick([14, 16, 18, 20, 22, 24, 26]);
      var tot = mid * 3;
      return H.mkQ(3, '3つの連続する偶数の和は ' + tot + 'です。このうち【一番大きい】偶数はいくつですか？（方程式を立てて答えましょう）',
        String(mid + 2), [String(mid), String(mid - 2), String(mid + 1)],
        '一番小さい偶数を x とすると、残りの2つの数は (x + 2) と (x + 4) になります：x + (x+2) + (x+4) = ' + tot + '，3x + 6 = ' + tot + '，x = ' + (mid - 2) + '、一番大きい数は ' + (mid + 2) + '。',
        { mode: 'word', trap: '連続する偶数の差は 2 で、一番大きい数を問う問題' });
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
      return H.mkQ(1, '図のように、直方体の水そうはたて ' + L + ' cm、横が ' + W + ' cm で、はじめの水の深さは ' + h1 + ' cm です。石を1つ完全に水の中にしずめると、水面が ' + h2 + ' cm まで上がりました。石の体積は何 cm³ ですか？',
        vol + ' cm³', [(L * W * h2) + ' cm³', (L * W * h1) + ' cm³', (vol + L * W) + ' cm³'],
        '石の体積 ＝ 水そうの底面積 × 水面が上がった高さ ＝ ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + vol + ' cm³。',
        { mode: 'fill', svg: H.SVG.tank(L, W, h1, h2, '石') });
    },
    function () { // T02 放入 N 粒相同彈珠求單粒體積（附圖）
      var L = H.pick([10, 12, 15]), W = H.pick([8, 10]);
      var n = H.pick([3, 4, 5]);
      var dh = H.pick([2, 3]);
      var totalV = L * W * dh;
      while (totalV % n !== 0) { dh += 1; totalV = L * W * dh; }
      var h1 = 6, h2 = h1 + dh, eachV = totalV / n;
      return H.mkQ(1, '直方体の水そうはたて ' + L + ' cm、横が ' + W + ' cm で、そこに ' + n + ' 個の同じ大きさのビー玉を（すべて完全に）しずめると、水の深さが ' + h1 + ' cm から ' + h2 + ' cm に上がりました。ビー玉1個あたりの体積は何 cm³ ですか？',
        eachV + ' cm³', [totalV + ' cm³', (eachV * 2) + ' cm³', (L * W * h2 / n) + ' cm³'],
        'まず ' + n + ' 個分の全体の体積を求めます：' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + totalV + ' cm³。それを ' + n + ' でわると、1個あたり ' + eachV + ' cm³。',
        { mode: 'word', svg: H.SVG.tank(L, W, h1, h2, n + '個のビー玉') });
    },
    function () { // T03 量杯刻度法求物體體積（mL ↔ cm³）
      var v1 = H.pick([250, 300, 350, 400]);
      var dv = H.pick([85, 120, 145, 175, 210]);
      var v2 = v1 + dv;
      return H.mkQ(1, 'メスシリンダーにもともと水が ' + v1 + ' mL 入っています。鉄球を1つ完全にしずめると、水面の目盛りが ' + v2 + ' mL まで上がりました。この鉄球の体積は何 cm³ ですか？',
        dv + ' cm³', [v2 + ' cm³', v1 + ' cm³', (dv * 10) + ' cm³'],
        '1 mL = 1 cm³ なので、鉄球の体積 ＝ ' + v2 + ' − ' + v1 + ' = ' + dv + ' cm³。', { mode: 'fill' });
    },
    function () { // T04 升與立方厘米單位換算
      var L = H.pick([1.5, 2.4, 3.2, 4.5, 0.75]);
      var cm3 = Math.round(L * 1000);
      return H.mkQ(1, '取ってみろ ' + L + ' L を立方センチメートル（cm³）に直しましょう：', cm3 + ' cm³',
        [(L * 100) + ' cm³', (L * 10) + ' cm³', (cm3 * 10) + ' cm³'],
        '1 L = 1000 mL = 1000 cm³ なので、 ' + L + ' L = ' + cm3 + ' cm³。', { mode: 'fill' });
    },
    function () { // T05 立方厘米化升
      var cm3 = H.pick([1200, 2500, 3600, 4800, 750]);
      var L = H.fmt(cm3 / 1000, 2);
      return H.mkQ(1, 'ある水そうの容積は ' + cm3 + ' cm³ です。これは何 L と同じですか？', L + ' L',
        [H.fmt(cm3 / 100, 1) + ' L', H.fmt(cm3 / 10, 1) + ' L', cm3 + ' L'],
        cm3 + ' ÷ 1000 = ' + L + ' L です。', { mode: 'fill' });
    },
    function () { // T06 已知容器內部尺寸求容量（升）
      var L = H.pick([20, 25, 30]), W = H.pick([10, 20]), Hh = H.pick([15, 20, 25]);
      var capL = H.fmt((L * W * Hh) / 1000, 1);
      return H.mkQ(1, 'ある直方体の水そうの内側の大きさ（内のり）は、たて ' + L + ' cm、横が ' + W + ' cm、高さが ' + Hh + ' cm です。この水そうには最大何 L の水が入りますか？',
        capL + ' L', [(L * W * Hh) + ' L', H.fmt((L * W * Hh) / 100, 1) + ' L', H.fmt((L * W * Hh) / 1000 + 2, 1) + ' L'],
        '容積 ＝ ' + L + ' × ' + W + ' × ' + Hh + ' = ' + (L * W * Hh) + ' cm³ = ' + capL + ' L です。', { mode: 'fill' });
    },
    function () { // T07 取出物體後水位下降求體積
      var L = H.pick([12, 15, 20]), W = H.pick([10, 12]);
      var h2 = H.ri(10, 14), dh = H.ri(2, 4), h1 = h2 - dh;
      var vol = L * W * dh;
      return H.mkQ(1, '直方体の水そうはたて ' + L + ' cm、横が ' + W + ' cm で、中にサンゴが1つ完全にしずんでおり、このときの水の深さは ' + h2 + ' cm です。サンゴを取り出すと、水の深さは ' + h1 + ' cm まで下がりました。サンゴの体積は何 cm³ ですか？',
        vol + ' cm³', [(L * W * h1) + ' cm³', (L * W * h2) + ' cm³', (vol / 2) + ' cm³'],
        '下がった分の水の体積がサンゴの体積になります：' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T08 已知物體體積反推水位上升高度
      var L = H.pick([10, 12, 15, 20]), W = H.pick([8, 10]);
      var dh = H.ri(2, 5), vol = L * W * dh;
      return H.mkQ(1, '長め ' + L + ' cm、横が ' + W + ' cm の直方体の水そうにほどよい量の水が入っています。そこに体積 ' + vol + ' cm³ の金属のかたまりを（水があふれないように完全に）しずめると、水面は何 cm 上がりますか？',
        dh + ' cm', [(dh + 2) + ' cm', (vol / L) + ' cm', (dh * 2) + ' cm'],
        '上がった高さ ＝ 物体の体積 ÷ 底面積 ＝ ' + vol + ' ÷ (' + L + ' × ' + W + ') = ' + dh + ' cm。', { mode: 'fill' });
    },
    function () { // T09 滿水箱溢水法求體積
      var overflow = H.pick([180, 240, 320, 450]);
      return H.mkQ(1, '【満水】のあふれ水カップに、中身のつまった木の人形を（完全に）しずめると、あふれた水でちょうど ' + overflow + ' mL の計量カップがいっぱいになりました。この木の人形の体積は何 cm³ ですか？',
        overflow + ' cm³', [(overflow * 2) + ' cm³', (overflow / 10) + ' cm³', (overflow + 100) + ' cm³'],
        '水そうが満水のとき、あふれた水の体積 ＝ しずめた物体の体積 ＝ ' + overflow + ' mL = ' + overflow + ' cm³。', { mode: 'mc' });
    },
    function () { // T10 倒入固定升數的水求水深
      var L = H.pick([20, 25]), W = H.pick([10, 20]);
      var h = H.ri(4, 12);
      var Ltr = H.fmt((L * W * h) / 1000, 1);
      return H.mkQ(1, '取ってみろ ' + Ltr + ' L の水を、たて ' + L + ' cm、横が ' + W + ' cm の空の直方体の水そうに入れると、水そう内の水の深さは何 cm になりますか？',
        h + ' cm', [(h * 10) + ' cm', H.fmt(h / 10, 1) + ' cm', (h + 2) + ' cm'],
        Ltr + ' L = ' + (L * W * h) + ' cm³、水の深さ ＝ ' + (L * W * h) + ' ÷ (' + L + ' × ' + W + ') = ' + h + ' cm。', { mode: 'word' });
    },
    function () { // T11 正方體容器容量（立方分米 / 升）
      var s = H.pick([10, 20, 30]);
      var capL = (s * s * s) / 1000;
      return H.mkQ(1, '内側の1辺の長さが ' + s + ' cm の立方体のプラスチックケースには、最大何 L の水が入りますか？',
        capL + ' L', [(s * s * s) + ' L', (s * 3) + ' L', (capL * 10) + ' L'],
        s + ' × ' + s + ' × ' + s + ' = ' + (s * s * s) + ' cm³ = ' + capL + ' L です。', { mode: 'fill' });
    },
    function () { // T12 排水法基本條件判斷（概念選擇）
      return H.mkQ(1, '「排水法」で形の不規則な石の体積を正確にはかるとき、【必ず】満たさなければならない条件は次のうちどれですか？',
        '石が完全に水の中にしずんでいること',
        ['石が水面に浮かんでいること', '水そうのふちまであらかじめ満水にしておくこと', '水そうが立方体であること', ],
        '物体が半分しか水に入っていないと、押しのけられた水は水に入った部分の体積と同じになり、全体の体積をはかれません。そのため、完全にしずめる必要があります。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 無蓋厚木箱容量（高只減 1 倍厚度！香港呈分試必考！）
      var th = H.pick([1, 2]);
      var outL = 20 + 2 * th, outW = 15 + 2 * th, outH = 10 + th;
      var cap = 20 * 15 * 10; // 3000 cm³ = 3 L
      var wrongH = 20 * 15 * (10 - th);
      return H.mkQ(2, '【ふたのない】厚い木箱が厚さ ' + th + ' cm の木の板で作られており、外側から測るとたて ' + outL + ' cm、横が ' + outW + ' cm、高さが ' + outH + ' cm です。この木箱の容積は何 cm³ ですか？',
        cap + ' cm³', [wrongH + ' cm³', (outL * outW * outH) + ' cm³', ((outL - th) * (outW - th) * (outH - th)) + ' cm³'],
        '難関校のひっかけ問題！「ふたがない」とは底だけに板があり、上に板がないことを意味します：内側のたて = ' + outL + ' − 2×' + th + ' = 20 cm、内側のよこ = ' + outW + ' − 2×' + th + ' = 15 cm、内側の高さは板1枚分の厚さだけ引いて = ' + outH + ' − ' + th + ' = 10 cm！容積 = 20×15×10 = ' + cap + ' cm³。',
        { mode: 'word', trap: 'ふたのない厚い木箱（高さは厚さ1枚分だけ引く）' });
    },
    function () { // T14 裝正方體積木「逐邊取整」（切勿用總體積直接除！）
      var s = 3;
      var L = 11, W = 7, Hh = 8; // 3 * 2 * 2 = 12 塊 (vs floor(616/27)=22!)
      var ans = Math.floor(L / s) * Math.floor(W / s) * Math.floor(Hh / s);
      var wrong = Math.floor((L * W * Hh) / (s * s * s));
      return H.mkQ(2, 'ある直方体の紙箱の内側の大きさはたて ' + L + ' cm、横が ' + W + ' cm、高さが ' + Hh + ' cm です。1辺 ' + s + ' cm の立方体の積み木は最大何個入りますか？',
        ans + ' 一つ', [wrong + ' 一つ', (ans + 4) + ' 一つ', (ans * 2) + ' 一つ'],
        '頻出の「辺ごとに切り捨て」ひっかけ問題！体積をそのまま割り算してはいけません（まちがえて ' + wrong + ' 個になってしまいます）。各辺に何個並べられるかを調べます：たて 11÷3=3個、よこ 7÷3=2個、高さ 8÷3=2段なので、最大 3 × 2 × 2 = ' + ans + ' 一つ。',
        { mode: 'mc', trap: '立方体の積み木を詰める際に辺ごとに整数個求める' });
    },
    function () { // T15 水未滿但放入大物體導致「滿箱後再溢出」！
      var L = 20, W = 10, boxH = 15, h1 = 12;
      var overflow = H.pick([150, 250, 350]);
      var emptySpace = L * W * (boxH - h1); // 600
      var vol = emptySpace + overflow;
      return H.mkQ(2, '長め ' + L + ' cm、横が ' + W + ' cm、高さが ' + boxH + ' cm の直方体の水そうに、もともと水の深さ ' + h1 + ' cm の水が入っています。大きな石を1つ完全にしずめると、水そうがいっぱいになって水が ' + overflow + ' mL あふれました。大きな石の体積は何 cm³ ですか？',
        vol + ' cm³', [overflow + ' cm³', emptySpace + ' cm³', (L * W * h1 + overflow) + ' cm³'],
        '満水＋あふれ水の2段階合算のひっかけ：大きな石の体積 ＝ まず残りの空間を満たす体積 + あふれた水の量 ＝ ' + L + '×' + W + '×(' + boxH + '−' + h1 + ') + ' + overflow + ' = ' + emptySpace + ' + ' + overflow + ' = ' + vol + ' cm³！',
        { mode: 'word', trap: '満水でない水そうに物体を入れて水があふれる問題' });
    },
    function () { // T16 單位混用（長 0.5 米、闊 20 厘米、水位上升 40 毫米）
      var Lcm = 50, Wcm = 20, dhCm = H.pick([3, 4, 5]);
      var vol = Lcm * Wcm * dhCm;
      return H.mkQ(2, '直方体の水そうの内側が「たて 0.5 m」「よこ 20 cm」で、模型を完全にしずめると水面が「' + (dhCm * 10) + ' mm」上がりました。模型の体積は何 cm³ ですか？',
        vol + ' cm³', [(0.5 * 20 * dhCm * 10) + ' cm³', (vol * 10) + ' cm³', (vol / 10) + ' cm³'],
        'まずすべて cm にそろえます：0.5 m = 50 cm、' + (dhCm * 10) + ' mm = ' + dhCm + ' cm、体積 ＝ 50 × 20 × ' + dhCm + ' = ' + vol + ' cm³。',
        { mode: 'fill', trap: 'm・cm・mmの3単位の混用' });
    },
    function () { // T17 問「上升至多少 cm」vs「上升了多少 cm」（審題關鍵字！）
      var L = 20, W = 10, h1 = H.ri(6, 9), dh = H.ri(2, 4), vol = L * W * dh;
      return H.mkQ(2, '長め ' + L + ' cm、横が ' + W + ' cmの水そうは、もとの水深が ' + h1 + ' cmです。体積 ' + vol + ' cm³の飾り石を（完全にしずめて水があふれないように）入れた後、水深は【何 cm まで上がりましたか】？',
        (h1 + dh) + ' cm', [dh + ' cm', (h1 + dh + 2) + ' cm', (h1 - dh) + ' cm'],
        '問題文のわな：「上がった分」は ' + dh + ' cmですが、聞かれているのは「上がった後の」現在の水深なので ＝ ' + h1 + ' + ' + dh + ' = ' + (h1 + dh) + ' cm！',
        { mode: 'mc', trap: '「〜上がった」vs「〜まで上がった」キーワードのわな' });
    },
    function () { // T18 一大一小兩件物體先後放入（分步相減求第二件）
      var L = 10, W = 10, h0 = 6, h1 = 9, h2 = H.pick([11, 12, 13]);
      var vB = L * W * (h2 - h1);
      return H.mkQ(2, '底面積 100 cm²の水そうのもとの水深は ' + h0 + ' cmです。先に大きいボールを入れると水深は ' + h1 + ' cmになり、さらに小さいボールを入れる（どちらも完全にしずめる）と水深は ' + h2 + ' cmになりました。小さいボールの体積は何 cm³ですか？',
        vB + ' cm³', [(L * W * (h2 - h0)) + ' cm³', (L * W * (h1 - h0)) + ' cm³', (L * W * h2) + ' cm³'],
        '小さいボールだけで水位は ' + h1 + ' cmから ' + h2 + ' cmまで上がったので、小さいボールの体積 ＝ 100 × (' + h2 + ' − ' + h1 + ') = ' + vB + ' cm³（もとの水深を引かないように注意 ' + h0 + ' cm）。',
        { mode: 'fill', trap: '2つのものを順に入れたときは2回目の水位の差だけを計算する' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 一個大球＋兩個小球 vs 一個大球＋五個小球（消元比較求單球體積！）
      var vSmall = H.pick([30, 40, 50, 60]);
      var vBig = H.pick([120, 150, 180]);
      var w1 = vBig + 2 * vSmall;
      var w2 = vBig + 5 * vSmall;
      return H.mkQ(3, '水をいっぱいに入れた水そうに、大きい鉄球1個と小さい鉄球2個を入れると ' + w1 + ' mLの水があふれ、大きい鉄球1個と小さい鉄球5個を入れると ' + w2 + ' mLの水があふれます。大きい鉄球1個の体積は何 cm³ですか？',
        vBig + ' cm³', [vSmall + ' cm³', (w1 - vSmall) + ' cm³', (vBig + vSmall) + ' cm³'],
        '2回の差は小さい鉄球3個分：(' + w2 + ' − ' + w1 + ') ÷ 3 = ' + vSmall + ' cm³；大きい鉄球 ＝ ' + w1 + ' − 2 × ' + vSmall + ' = ' + vBig + ' cm³。',
        { mode: 'word', trap: 'あふれた水の量から消去算で大小の球の体積を求める' });
    },
    function () { // T20 水箱倒水轉換容器（體積不變求新水深）
      var L1 = 20, W1 = 15, h1 = H.pick([8, 10, 12]);
      var L2 = 25, W2 = 12;
      var h2 = (L1 * W1 * h1) / (L2 * W2);
      return H.mkQ(3, '水そうAは長さ ' + L1 + ' cm、横が ' + W1 + ' cmで、水深が ' + h1 + ' cmの水が入っています。今、水そうAの水をすべて長さ ' + L2 + ' cm、横が ' + W2 + ' cmの空の水そうBに移すと、水そうBの水深は何 cmになりますか？',
        h2 + ' cm', [h1 + ' cm', (h2 + 2) + ' cm', (h2 * 2) + ' cm'],
        '水の体積は変わらないので：' + L1 + ' × ' + W1 + ' × ' + h1 + ' = ' + (L1 * W1 * h1) + ' cm³；水そうBの水深 ＝ ' + (L1 * W1 * h1) + ' ÷ (' + L2 + ' × ' + W2 + ') = ' + h2 + ' cm。',
        { mode: 'word', trap: '水そうを移し替えても水の体積は変わらない' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ja'];
  B.P6 = B.P6 || {};

  // =========================================================================
  // 07. MATH-P6-07-CIRCUM：圓周（一）（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-07-CIRCUM'] = [
    function () { // T01 已知直徑求圓周（π = 3.14，附圖）
      var d = H.pick([6, 8, 10, 12, 15, 20]);
      var c = H.rd(d * 3.14, 2);
      return H.mkQ(1, '図のように、円の直径は ' + d + ' cmです。この円の円周を求めましょう。（π = 3.14 とする）',
        H.fmt(c) + ' cm', [H.fmt(H.rd(c * 2, 2)) + ' cm', H.fmt(H.rd(c / 2, 2)) + ' cm', H.fmt(H.rd(3.14 * (d / 2) * (d / 2), 2)) + ' cm'],
        '円周 ＝ π × 直径 ＝ 3.14 × ' + d + ' = ' + H.fmt(c) + ' cm。', { mode: 'fill', svg: H.SVG.circle(d, true, 'cm') });
    },
    function () { // T02 已知半徑求圓周（π = 3.14，附圖）
      var r = H.pick([4, 5, 6, 8, 10, 12]);
      var c = H.rd(2 * r * 3.14, 2);
      return H.mkQ(1, '図のように、円の半径は ' + r + ' cmです。この円の円周を求めましょう。（π = 3.14 とする）',
        H.fmt(c) + ' cm', [H.fmt(H.rd(r * 3.14, 2)) + ' cm', H.fmt(H.rd(r * r * 3.14, 2)) + ' cm', H.fmt(H.rd(c + 3.14, 2)) + ' cm'],
        'まず半径から直径を求めます：' + r + ' × 2 = ' + (2 * r) + ' cm；円周 ＝ 3.14 × ' + (2 * r) + ' = ' + H.fmt(c) + ' cm。',
        { mode: 'fill', svg: H.SVG.circle(r, false, 'cm') });
    },
    function () { // T03 已知 7 的倍數直徑求圓周（π = 22/7）
      var d = H.pick([7, 14, 21, 28, 35, 42]);
      var c = (d * 22) / 7;
      return H.mkQ(1, '丸いお皿の直径は ' + d + ' cmです。このお皿の円周は何 cmですか？（π = 22/7 とする）',
        c + ' cm', [(c * 2) + ' cm', (c / 2) + ' cm', (d * 3) + ' cm'],
        '直径が7の倍数なので、π = 22/7 を使って約分すると最も正確です：' + d + ' × 22/7 = ' + c + ' cm。', { mode: 'fill' });
    },
    function () { // T04 已知 7 的倍數半徑求圓周（π = 22/7）
      var r = H.pick([7, 14, 21, 35]);
      var c = (2 * r * 22) / 7;
      return H.mkQ(1, '円形の花だんの半径は ' + r + ' mです。花だんのまわりに1周金あみを張ると、金あみの長さは何 mになりますか？（π = 22/7 とする）',
        c + ' m', [(c / 2) + ' m', (r * 2) + ' m', (c + 22) + ' m'],
        '円周 ＝ 2 × ' + r + ' × 22/7 = ' + c + ' mです。', { mode: 'word' });
    },
    function () { // T05 已知圓周反求直徑（π = 3.14）
      var d = H.pick([5, 8, 10, 12, 15, 20]);
      var c = H.rd(d * 3.14, 2);
      return H.mkQ(1, 'ある円の円周は ' + H.fmt(c) + ' cmです。この円の直径は何 cmですか？（π = 3.14 とする）',
        d + ' cm', [(d / 2) + ' cm', (d * 2) + ' cm', H.fmt(H.rd(c * 3.14, 1)) + ' cm'],
        '直径 ＝ 円周 ÷ π ＝ ' + H.fmt(c) + ' ÷ 3.14 = ' + d + ' cm。', { mode: 'fill' });
    },
    function () { // T06 已知圓周反求半徑（π = 22/7）
      var r = H.pick([7, 14, 21, 28]);
      var c = (2 * r * 22) / 7;
      return H.mkQ(1, '長さ ' + c + ' cmの針金でちょうど1つの円を作りました。この円の半径は何 cmですか？（π = 22/7 とする）',
        r + ' cm', [(r * 2) + ' cm', (r / 2) + ' cm', (c / 2) + ' cm'],
        '直径 ＝ ' + c + ' ÷ 22/7 = ' + (r * 2) + ' cm；半径 ＝ ' + (r * 2) + ' ÷ 2 = ' + r + ' cm。', { mode: 'fill' });
    },
    function () { // T07 車輪滾動 N 圈的距離（米）
      var d = H.pick([50, 60, 70]);
      var turns = H.pick([10, 20, 50]);
      var pi = d === 70 ? (22 / 7) : 3.14;
      var distM = H.rd((d * pi * turns) / 100, 2);
      var piLbl = d === 70 ? '22/7' : '3.14';
      return H.mkQ(1, '自転車の車輪の直径は ' + d + ' cmです。車輪が前に ' + turns + ' 回転すると、全部で何 m進みますか？（π = ' + piLbl + '）',
        H.fmt(distM) + ' m', [H.fmt(H.rd(distM * 100, 1)) + ' m', H.fmt(H.rd(distM / 2, 2)) + ' m', H.fmt(H.rd(distM * 2, 2)) + ' m'],
        '1回転のきょり = ' + d + ' × ' + piLbl + ' = ' + H.fmt(H.rd(d * pi, 1)) + ' cm；' + turns + ' 回転 = ' + H.fmt(H.rd(d * pi * turns, 1)) + ' cm = ' + H.fmt(distM) + ' m（必ず m に直すこと！）。',
        { mode: 'word' });
    },
    function () { // T08 圓的性質概念判斷（最長弦、無數條對稱軸）
      return H.mkQ(1, '円の性質について、【正しい】説明はどれですか？',
        '1つの円の中で、直径は半径の2倍であり、円には対称の軸が無数にある',
        ['円周率 π の正確な値はちょうど 3.14 に等しい', '大きい円の円周率は小さい円の円周率より大きい', '円には対称の軸が4本しかない'],
        '円の大きさにかかわらず、円周率 π は一定の循環しない無限小数（約 3.14159…）であり、3.14 は近似値にすぎません。また、円には対称の軸が無数にあります。', { mode: 'mc' });
    },
    function () { // T09 兩個圓的圓周相差（直徑差 × π）
      var d1 = H.pick([14, 21, 28]), d2 = d1 - 7;
      var diff = ((d1 - d2) * 22) / 7;
      return H.mkQ(1, '大きい円の直径は ' + d1 + ' cm、小さい円の直径は ' + d2 + ' cmです。大きい円の円周は小さい円の円周より何 cm長いですか？（π = 22/7 とする）',
        diff + ' cm', [(diff * 2) + ' cm', '7 cm', (diff + 7) + ' cm'],
        '円周の差 ＝ (' + d1 + ' − ' + d2 + ') × 22/7 = 7 × 22/7 = ' + diff + ' cm。', { mode: 'fill' });
    },
    function () { // T10 時鐘分針針尖 1 小時走過距離
      var r = H.pick([7, 10, 14]);
      var pi = r === 10 ? 3.14 : (22 / 7);
      var piLbl = r === 10 ? '3.14' : '22/7';
      var ans = H.rd(2 * r * pi, 2);
      return H.mkQ(1, 'かけ時計の長い針（分針）の長さは ' + r + ' cmです。1時間たつと、長い針の先は何 cm動きますか？（π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(r * pi, 2)) + ' cm', H.fmt(H.rd(ans * 12, 1)) + ' cm', H.fmt(H.rd(r * r * pi, 1)) + ' cm'],
        '長い針の長さは半径 ' + r + ' cmにあたり、1時間でちょうど1周します：2 × ' + r + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T11 圓周與半徑倍數變化規律
      var k = H.pick([2, 3, 4]);
      return H.mkQ(1, 'ある円の半径をもとの ' + k + ' 倍にすると、円周はもとの何倍になりますか？',
        k + ' 倍', [(k * k) + ' 倍', (k * 2) + ' 倍', '変わらない'],
        'C = 2πr より円周は半径に比例するので、半径を ' + k + ' 倍にすると、円周も同じように ' + k + ' 倍になります（面積は ' + (k * k) + ' 倍です！）。', { mode: 'mc' });
    },
    function () { // T12 繩子繞樹幹 N 圈求樹幹直徑
      var d = H.pick([20, 30, 40]);
      var wraps = H.pick([3, 4, 5]);
      var rope = H.rd(d * 3.14 * wraps, 2);
      return H.mkQ(1, '長さが ' + H.fmt(rope) + ' cmの麻ひもを丸い木の幹にぴったり ' + wraps + ' 周巻きました。木の幹の切り口の直径は何 cmですか？（π = 3.14 とする）',
        d + ' cm', [(d * wraps) + ' cm', (d / 2) + ' cm', (d + 10) + ' cm'],
        'まず1周の円周を求めます：' + H.fmt(rope) + ' ÷ ' + wraps + ' = ' + H.fmt(H.rd(d * 3.14, 2)) + ' cm；直径 ＝ ÷ 3.14 = ' + d + ' cm。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 繩子繞圓柱後還「餘下」一段（先減餘繩再求直徑）
      var d = H.pick([14, 21, 28]), wraps = 2, extra = H.ri(6, 18);
      var total = (d * 22 / 7) * wraps + extra;
      return H.mkQ(2, H.pick(H.NAMES) + '長さが ' + total + ' cmのひもを円柱形の缶に ' + wraps + ' 周巻いたところ、まだ ' + extra + ' cmあまりました。缶の底面の直径は何 cmですか？（π = 22/7 とする）',
        d + ' cm', [H.fmt(H.rd(total / wraps / (22 / 7), 1)) + ' cm', (d * 2) + ' cm', (d / 2) + ' cm'],
        'まずあまった ' + extra + ' cm：(' + total + ' − ' + extra + ') ÷ ' + wraps + ' = ' + (d * 22 / 7) + ' cm；直径 ＝ ÷ 22/7 = ' + d + ' cm。',
        { mode: 'word', trap: '先にあまったひもを引いてから巻いた回数で割る' });
    },
    function () { // T14 長方形紙剪出【最大】的圓求圓周（直徑 = 闊，非長！）
      var W = H.pick([14, 20, 28]), L = W + H.pick([6, 10, 12]);
      var pi = W === 20 ? 3.14 : (22 / 7);
      var piLbl = W === 20 ? '3.14' : '22/7';
      var ans = H.rd(W * pi, 2);
      return H.mkQ(2, 'たて ' + L + ' cm、横が ' + W + ' cmの長方形の色画用紙から【最も大きい】円を切り取ります。この円の円周は何 cmですか？（π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(L * pi, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm', (2 * (L + W)) + ' cm'],
        '最大の円の直径は長方形の短い方の辺（幅 ' + W + ' cm、決して長い方の ' + L + ' cmではありません）！円周 ＝ ' + W + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'mc', trap: '長方形から最大の円を切り取る（直径 = 幅）' });
    },
    function () { // T15 滾輪測距離（已知距離「米」求轉動圈數 — 單位混用！）
      var r = 35; // d = 70 cm -> C = 220 cm = 2.2 m
      var turns = H.pick([20, 30, 50, 100]);
      var distM = H.rd(2.2 * turns, 1);
      return H.mkQ(2, 'ころがしメジャー（trundle wheel）の半径は ' + r + ' cmです。まっすぐなコースを ' + H.fmt(distM) + ' mころがすと、車輪は何回転しますか？（π = 22/7 とする）',
        turns + ' 周', [(turns * 2) + ' 周', H.fmt(turns / 100) + ' 周', (turns + 10) + ' 周'],
        '1周の円周 ＝ 2 × 35 × 22/7 = 220 cm = 2.2 m；回転数 ＝ ' + H.fmt(distM) + ' ÷ 2.2 = ' + turns + ' 回転（2つのわな：半径が出題＋mとcmの単位換算）。',
        { mode: 'word', trap: '半径×2 ＋ mとcmの単位の混用' });
    },
    function () { // T16 時鐘分針經過「半小時」或「45 分鐘」走過弧長
      var r = H.pick([14, 28]);
      var mins = H.pick([15, 30, 45]);
      var ans = (2 * r * 22 / 7) * (mins / 60);
      return H.mkQ(2, '大きな時計の長い針（分針）の長さは ' + r + ' cmです。午後2時00分から2時 ' + mins + ' 分まで動くとき、長い針の先は何 cm動きますか？（π = 22/7 とする）',
        ans + ' cm', [(2 * r * 22 / 7) + ' cm', (ans / 2) + ' cm', (r * 22 / 7) + ' cm'],
        '経過した ' + mins + ' 分は ' + H.frac(mins, 60) + ' 周分です；きょり ＝ 2 × ' + r + ' × 22/7 × ' + H.frac(mins, 60) + ' = ' + ans + ' cm。',
        { mode: 'fill', trap: '時計の分から回転数の割合を求める' });
    },
    function () { // T17 鐵線由正方形改圍成圓形（周界不變反求直徑）
      var d = H.pick([14, 28]);
      var c = (d * 22) / 7; // 44 or 88 -> divisible by 4!
      var side = c / 4;
      return H.mkQ(2, '1辺が ' + side + ' cmの正方形をちょうど作れる針金をまっすぐに伸ばし、もう一度丸めて円を作りました。この円の直径は何 cmですか？（π = 22/7 とする）',
        d + ' cm', [(d / 2) + ' cm', (side * 2) + ' cm', c + ' cm'],
        '針金の全体の長さは変わらないので ＝ ' + side + ' × 4 = ' + c + ' cm；円の直径 ＝ ' + c + ' ÷ 22/7 = ' + d + ' cm。',
        { mode: 'fill', trap: '正方形から円に作り変えても周の長さは変わらない' });
    },
    function () { // T18 問「圓周」卻給「正方形內切圓」提示誤導
      var s = H.pick([10, 14, 20]);
      var pi = s === 14 ? (22 / 7) : 3.14;
      var piLbl = s === 14 ? '22/7' : '3.14';
      var ans = H.rd(s * pi, 2);
      return H.mkQ(2, '図のように、1辺が ' + s + ' cmの正方形の内側にぴったりおさまる円があります。この円の円周を求めましょう。（π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [(s * 4) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm', H.fmt(H.rd((s / 2) * (s / 2) * pi, 2)) + ' cm'],
        '内接する円の直径は正方形の1辺の長さ ' + s + ' cmと等しく（半径ではありません！）、円周 ＝ ' + s + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.ringOrSquare('square', s, 0, 'cm'), trap: '正方形の1辺 = 内接する円の直径' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 捆綁兩個相同圓柱罐子一圈所需繩長（1 個圓周 ＋ 2 條直徑！）
      var d = H.pick([7, 10, 14]);
      var pi = d === 10 ? 3.14 : (22 / 7);
      var piLbl = d === 10 ? '3.14' : '22/7';
      var ans = H.rd(d * pi + 2 * d, 2);
      return H.mkQ(3, '1本のひもで、切り口の直径がどちらも ' + d + ' cmの円柱形の空き缶2本をきつく1周しばります（結び目の長さは考えない）。ひもは少なくとも何 cm必要ですか？（π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(2 * d * pi, 2)) + ' cm', H.fmt(H.rd(d * pi, 2)) + ' cm', H.fmt(H.rd(d * pi + 4 * d, 2)) + ' cm'],
        '左右両端の半円を合わせるとちょうど円1周分（' + H.fmt(H.rd(d * pi, 2)) + ' cm）、上下のまっすぐな部分はそれぞれ直径1本分（2 × ' + d + ' = ' + (2 * d) + ' cm）なので、合計 ' + H.fmt(ans) + ' cm！',
        { mode: 'word', trap: '2本の缶をしばるひも = 円周1つ + 直径2つ' });
    },
    function () { // T20 兩個同心圓跑道內外圈起跑線相差（2π × 跑道闊度）
      var gap = H.pick([1, 1.5, 2]);
      var diff = H.rd(2 * 3.14 * gap, 2);
      return H.mkQ(3, '円形の運動場に、内側と外側の間隔が ' + gap + ' mの同心円状のトラックがあります（内側のコースの半径は 20 m）。1周走ると、外側のコースは内側のコースより何 m長いですか？（π = 3.14 とする）',
        H.fmt(diff) + ' m', [H.fmt(H.rd(3.14 * gap, 2)) + ' m', gap + ' m', H.fmt(H.rd(2 * 3.14 * 20, 2)) + ' m'],
        '外側の半径は内側より ' + gap + ' m長いので、周の長さの差 ＝ 2 × 3.14 × ' + gap + ' = ' + H.fmt(diff) + ' m（内側の半径 20 mとは関係ありません！）。',
        { mode: 'word', trap: '同心円の周の長さの差 = 2π × コースの幅' });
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
      return H.mkQ(1, '半円の直径は ' + d + ' cmです。この半円の【弧の長さ】を求めましょう（直径はふくめない、π = ' + piLbl + '）：',
        H.fmt(arc) + ' cm', [H.fmt(H.rd(arc + d, 2)) + ' cm', H.fmt(H.rd(arc * 2, 2)) + ' cm', H.fmt(H.rd(arc + d / 2, 2)) + ' cm'],
        '問題で聞かれているのは「弧の長さ」だけであることに注意：半円の弧の長さ ＝ ' + d + ' × ' + piLbl + ' ÷ 2 = ' + H.fmt(arc) + ' cm。', { mode: 'fill' });
    },
    function () { // T02 半圓周界（已知直徑，附圖）
      var d = H.pick([10, 14, 20, 28]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      var ans = H.rd(arc + d, 2);
      return H.mkQ(1, '図のように、直径が ' + d + ' cmの半円の【周の長さ】を求めましょう。（π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + d / 2, 2)) + ' cm', H.fmt(H.rd(d * pi, 2)) + ' cm'],
        '半円の周の長さ ＝ 半円の弧の長さ ＋ 直径 ＝ ' + H.fmt(arc) + ' + ' + d + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_d', d, 0, 'cm') });
    },
    function () { // T03 半圓周界（已知半徑，附圖）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd(r * pi, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, '図のように、半円の半径は ' + r + ' cmです。この半円の周の長さを求めましょう。（π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * arc, 2)) + ' cm'],
        '半円の周の長さ ＝ πr + 2r ＝ ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm（半径2本分、つまり直径を足すのを忘れずに！）。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_r', r, 0, 'cm') });
    },
    function () { // T04 四分一圓周界（附圖）
      var r = H.pick([7, 10, 14, 20]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 4, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, '図のように、半径が ' + r + ' cmの4分の1円の周の長さを求めましょう。（π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        '4分の1円の周の長さ ＝ 1/4 円周 ＋ 半径2本分 ＝ ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('quarter', r, 0, 'cm') });
    },
    function () { // T05 跑道周界（兩半圓 + 兩直道，附圖）
      var d = H.pick([28, 42, 70]), straight = H.pick([50, 80, 100]);
      var c = (d * 22) / 7;
      var ans = c + 2 * straight;
      return H.mkQ(1, '図のように、運動場のトラックは真ん中の長方形と左右の2つの半円でできています。直線の長さは ' + straight + ' m、幅（半円の直径）は' + d + ' mです。トラック1周の長さは全部で何 mですか？（π = 22/7 とする）',
        ans + ' m', [(c + straight) + ' m', (c + 2 * straight + 2 * d) + ' m', (2 * (straight + d)) + ' m'],
        '左右の2つの半円を合わせると1つの完全な円周（' + d + ' × 22/7 = ' + c + ' m）に、上下2本の直線部分（' + straight + ' × 2 = ' + (2 * straight) + ' m）を合わせて ' + ans + ' m（点線の直径を足してはいけません！）。',
        { mode: 'word', svg: H.SVG.semiOrTrack('track', d, straight, 'm') });
    },
    function () { // T06 3/4 圓（缺一角食鬼）周界
      var r = H.pick([7, 14, 20]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) * 0.75, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, '丸いピザ（半径 ' + r + ' cm）から 1/4 を切り取りました。残った 3/4 のピザの周の長さは何 cm ですか。（π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        '周の長さ ＝ 円周の 3/4 ＋ 切り口の半径2本 ＝ ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T07 60° 扇形弧長
      var r = H.pick([6, 12, 21]);
      var pi = r === 21 ? (22 / 7) : 3.14;
      var piLbl = r === 21 ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 6, 2);
      return H.mkQ(1, '中心角が 60°、半径が ' + r + ' cm のおうぎ形があります。このおうぎ形の弧の長さは何 cm ですか。（π = ' + piLbl + '）',
        H.fmt(arc) + ' cm', [H.fmt(H.rd(arc + 2 * r, 2)) + ' cm', H.fmt(H.rd(arc * 2, 2)) + ' cm', H.fmt(H.rd(arc / 2, 2)) + ' cm'],
        '60° ÷ 360° = 円の 1/6；弧の長さ ＝ 2 × ' + r + ' × ' + piLbl + ' × 1/6 = ' + H.fmt(arc) + ' cm。', { mode: 'fill' });
    },
    function () { // T08 120° 扇形周界
      var r = H.pick([6, 15, 21]);
      var pi = r === 21 ? (22 / 7) : 3.14;
      var piLbl = r === 21 ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 3, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, '中心角が 120°、半径が ' + r + ' cm のおうぎ形があります。このおうぎ形の【周の長さ】は何 cm ですか。（π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        '120°/360° = 円周の 1/3 ＝ ' + H.fmt(arc) + ' cm、これに半径2本分を足して ' + (2 * r) + ' cm なので、周の長さ ＝ ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T09 拱門形（上方半圓 + 下方長方形 3 條邊）
      var d = H.pick([14, 20]), sideH = H.pick([12, 15, 20]);
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      var ans = H.rd(arc + d + 2 * sideH, 2);
      return H.mkQ(1, 'あるアーチ型の門は、下側の幅が ' + d + ' cm、高さが ' + sideH + ' cm の長方形と、上部の直径 ' + d + ' cm の半円でできています。門全体の外周の長さを求めましょう。（π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans + d, 2)) + ' cm', H.fmt(H.rd(arc + 2 * sideH, 2)) + ' cm', H.fmt(H.rd(d * pi + 2 * sideH, 2)) + ' cm'],
        '外周の長さは、半円の弧の長さ（' + H.fmt(arc) + '）＋ 左右の2本の直線（' + (2 * sideH) + '）＋ 底辺（' + d + '）＝ ' + H.fmt(ans) + ' cm（真ん中のつなぎ目は重ねて数えません）。', { mode: 'word' });
    },
    function () { // T10 靠牆圍半圓形菜園（直徑靠牆不需圍欄！）
      var d = H.pick([14, 21, 28]);
      var ans = (d * 22 / 7) / 2;
      return H.mkQ(1, '農家の方が、まっすぐな壁に沿ってさくを使い、直径 ' + d + ' m の半円形の畑を作ります（壁に沿った辺にはさくがいりません）。さくは何 m 必要ですか。（π = 22/7）',
        ans + ' m', [(ans + d) + ' m', (ans * 2) + ' m', (ans + d / 2) + ' m'],
        '直径の部分は壁に接しているため、半円の弧の長さだけ囲めばよいです：' + d + ' × 22/7 ÷ 2 = ' + ans + ' mです。', { mode: 'fill' });
    },
    function () { // T11 兩個相等半圓背對背拼合（S 形波浪弧長）
      var d = H.pick([14, 20]);
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var ans = H.rd(d * pi, 2);
      return H.mkQ(1, '直径がどちらも ' + d + ' cm の2つの半円の弧を端と端でつないで「S字」の曲線を作りました。この曲線の全長は何 cm ですか。（π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans / 2, 2)) + ' cm', H.fmt(H.rd(ans + 2 * d, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm'],
        '同じ半円の弧を2つ合わせると、ちょうど1つの円の円周と同じになります：' + d + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T12 概念辨析：圓切成兩個半圓，周界總和增加了多少？
      var d = H.pick([10, 12, 16, 20]);
      return H.mkQ(1, '直径 ' + d + ' cm の丸い厚紙を直径に沿って2つの半円に切り分けました。2つの半円の周の長さの合計は、もとの円周より何 cm 【増えました】か。',
        (d * 2) + ' cm', [d + ' cm', '0 cm（周の長さの合計は変わらない）', (d / 2) + ' cm'],
        '1回切ると切り口の「直径2本分」の辺が増えるため、周の長さの合計は 2 × ' + d + ' = ' + (d * 2) + ' cm！', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 忘加直徑陷阱（半圓周界標準選擇題）
      var r = H.pick([7, 14]);
      var arc = (r * 22) / 7;
      var ans = arc + 2 * r;
      return H.mkQ(2, '半円形の板の半径は ' + r + ' cm です。この板の周の長さは何 cm ですか。（π = 22/7）',
        ans + ' cm', [arc + ' cm', (arc + r) + ' cm', (2 * arc) + ' cm'],
        '6年生の最大のひっかけ問題！半円の周の長さは、必ず「直径（2r = ' + (2 * r) + ' cm）」：' + arc + ' + ' + (2 * r) + ' = ' + ans + ' cm（半径1本分しか足さなかったり、直径を足し忘れたりすると不正解になります）。',
        { mode: 'mc', trap: '半円の周の長さには直径（2r）を足す' });
    },
    function () { // T14 已知半圓周界反推半徑／直徑（高頻名校題！）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var p = H.rd(r * pi + 2 * r, 2); // e.g. r=7 -> 36; r=10 -> 51.4
      return H.mkQ(2, 'ある半円の周の長さは ' + H.fmt(p) + ' cm です。この半円の半径を求めましょう。（π = ' + piLbl + '）',
        r + ' cm', [(r * 2) + ' cm', H.fmt(H.rd(p / pi, 1)) + ' cm', (r + 2) + ' cm'],
        '半円の周の長さ ＝ (π + 2) × r；r ＝ ' + H.fmt(p) + ' ÷ (' + piLbl + ' + 2) = ' + r + ' cm（そのまま π で割ってはいけません！）。',
        { mode: 'word', trap: '半円の周の長さから半径を求める（÷(π+2)）' });
    },
    function () { // T15 跑道「跑 N 圈」＋ 單位混用（直道米、闊厘米或總距離公里）
      var d = 70, straight = 90; // 1 圈 = 220 + 180 = 400 m!
      var laps = H.pick([3, 4, 5]);
      var totalKm = H.fmt((400 * laps) / 1000, 1);
      return H.mkQ(2, H.pick(H.NAMES) + '直線部分が 90 m、両端の半円の直径が 70 m のトラックのまわりを ' + laps + ' 周走りました。全部で何【km】走りましたか。（π = 22/7）',
        totalKm + ' km', [(400 * laps) + ' km', H.fmt((400 * laps + 140 * laps) / 1000, 2) + ' km', H.fmt((400 * laps) / 100, 1) + ' km'],
        '1周 ＝ 70 × 22/7 + 90 × 2 = 220 + 180 = 400 m；' + laps + ' 周 ＝ ' + (400 * laps) + ' メートル ＝ ' + totalKm + ' km（m を km に直す ÷ 1000 に注意！）。',
        { mode: 'word', trap: 'トラック複数周＋mからkmへの単位のひっかけ' });
    },
    function () { // T16 雙半圓太極／大小半圓組合周界（大弧 ＋ 兩小弧，無直邊！）
      var D = H.pick([14, 28]); // 大半圓直徑 D，底下兩個直徑 D/2 的小半圓 -> 總周界剛好 = πD！
      var ans = (D * 22) / 7;
      return H.mkQ(2, 'ある図形は、上側の直径 ' + D + ' cm の大きな半円の弧1つと、下側の直径がそれぞれ ' + (D / 2) + ' cm の小さな半円の弧2つで囲まれています（直線の辺はありません）。この図形の周の長さは何 cm ですか。（π = 22/7）',
        ans + ' cm', [(ans + D) + ' cm', (ans / 2) + ' cm', (ans * 1.5) + ' cm'],
        '大きな半円の弧 ＝ ' + (ans / 2) + ' cm；2つの小さな半円の弧を合わせると、ちょうど直径 ' + (D / 2) + ' cm の円周と同じ ＝ ' + (ans / 2) + ' cm；全体の周の長さ ＝ ' + ans + ' cm！',
        { mode: 'mc', trap: '大きい半円の弧 ＋ 小さい半円の弧2つ（直径の辺なし）' });
    },
    function () { // T17 扇形周界給「圓心角 90°」與「直徑」混淆陷阱！
      var d = H.pick([20, 28]);
      var r = d / 2;
      var pi = d === 28 ? (22 / 7) : 3.14;
      var piLbl = d === 28 ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 4, 2);
      var ans = H.rd(arc + d, 2);
      return H.mkQ(2, '【直径】が ' + d + ' cm の丸いピザから、中心角 90° のおうぎ形を切り取りました。このおうぎ形の周の長さは何 cm ですか。（π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(arc + 2 * d, 2)) + ' cm', H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm'],
        '問題で与えられているのは直径 ' + d + ' cm（半径 ' + r + ' cm）です：弧の長さ ＝ ' + d + ' × ' + piLbl + ' ÷ 4 = ' + H.fmt(arc) + ' cm、これに半径2本（合わせて ' + d + ' cm）＝ ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', trap: '直径から 90° のおうぎ形の周の長さを求める' });
    },
    function () { // T18 跑道內加兩條虛線直徑是多餘干擾（概念判斷）
      return H.mkQ(2, '長方形と左右2つの半円でできたトラックの【外周の長さ】を求めるとき、正しい式はどれですか。（直線の長さを L、半円の直径を D とします）',
        'π × D ＋ 2 × L',
        ['π × D ＋ 2 × L ＋ 2 × D', 'π × D ＋ L', '2 × π × D ＋ 2 × L'],
        'トラックの内側にある2本の直径は図形の内部にあるため外周には含まれません。よって「1つの円周（πD）＋ 2本の直線（2L）」だけを計算します。',
        { mode: 'mc', trap: '外周の長さに内側のつなぎ目は入れない' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓環扇形（同心圓 1/4 圓環周界）
      var R = 14, r = 7; // outer arc = 22, inner arc = 11, two straight segments = 2*(14-7)=14 -> 47 cm!
      var ans = 22 + 11 + 2 * (R - r);
      return H.mkQ(3, '「1/4のドーナツ形（円環の一部）」の紙のおうぎ面があります。大きい円の半径は 14 cm、小さい円の半径は 7 cm です。この紙のおうぎ面の周の長さを求めましょう。（π = 22/7）',
        ans + ' cm', ['33 cm', '40 cm', '61 cm'],
        '外側の弧の長さ ＝ 2×14×22/7÷4 = 22 cm；内側の弧の長さ ＝ 2×7×22/7÷4 = 11 cm；左右の2本の直線はそれぞれ (14 − 7) = 7 cm なので、合計 22 + 11 + 7×2 = ' + ans + ' cm！',
        { mode: 'word', trap: 'おうぎ形円環の周の長さ = 外側の弧 + 内側の弧 + 2×輪の幅' });
    },
    function () { // T20 正方形四邊各向外貼一個半圓（四葉花周界）
      var s = H.pick([7, 10, 14]);
      var pi = s === 10 ? 3.14 : (22 / 7);
      var piLbl = s === 10 ? '3.14' : '22/7';
      var ans = H.rd(2 * s * pi, 2); // 4 個半圓 = 2 個完整圓周！
      return H.mkQ(3, '1辺の長さ ' + s + ' cm の正方形の4つの辺を直径として、それぞれ外側に4つの半円をかいて四つ葉の花の模様を作りました。この四つ葉の花の【外周の長さ】を求めましょう。（π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans + 4 * s, 2)) + ' cm', H.fmt(H.rd(ans / 2, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm'],
        '外周はすべて4つの半円の弧（＝ 円周2つ分）でできており、正方形の4つの辺は内側にあるので数えません！周の長さ ＝ 2 × ' + s + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'word', trap: '四つ葉の花の外周 = 円周2つ分（内側の正方形は数えない）' });
    }
  ];

  // =========================================================================
  // 09. MATH-P6-09-CIRCAREA：圓面積與圓環面積（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-09-CIRCAREA'] = [
    function () { // T01 已知半徑求圓面積（π = 3.14，附圖）
      var r = H.pick([3, 4, 5, 6, 8, 10]);
      var area = H.rd(3.14 * r * r, 2);
      return H.mkQ(1, '図のように、円の半径は ' + r + ' cm です。この円の面積を求めましょう。（π = 3.14）',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(2 * 3.14 * r, 2)) + ' cm²', H.fmt(H.rd(3.14 * r, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²'],
        '円の面積 ＝ π × 半径 × 半径 ＝ 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' cm²（単位を cm にしないよう注意）。',
        { mode: 'fill', svg: H.SVG.circle(r, false, 'cm') });
    },
    function () { // T02 已知直徑求圓面積（π = 3.14，附圖）
      var d = H.pick([8, 10, 12, 16, 20]);
      var r = d / 2, area = H.rd(3.14 * r * r, 2);
      return H.mkQ(1, '図のように、円の直径は ' + d + ' cm です。この円の面積を求めましょう。（π = 3.14）',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * d * d, 2)) + ' cm²', H.fmt(H.rd(3.14 * d, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²'],
        'まず半径を求めます：' + d + ' ÷ 2 = ' + r + ' cm；面積 ＝ 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' cm²。',
        { mode: 'fill', svg: H.SVG.circle(d, true, 'cm') });
    },
    function () { // T03 半徑是 7 的倍數求圓面積（π = 22/7）
      var r = H.pick([7, 14, 21]);
      var area = (22 * r * r) / 7;
      return H.mkQ(1, '丸い池の半径は ' + r + ' m です。この池の水面の面積は何 m² ですか。（π = 22/7）',
        area + ' m²', [((2 * 22 * r) / 7) + ' m²', (area / 2) + ' m²', (area * 2) + ' m²'],
        '面積 ＝ 22/7 × ' + r + ' × ' + r + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 半圓面積（π = 22/7 或 3.14，附圖）
      var r = H.pick([7, 10, 14]);
      var pi = r === 10 ? 3.14 : (22 / 7);
      var piLbl = r === 10 ? '3.14' : '22/7';
      var area = H.rd((pi * r * r) / 2, 2);
      return H.mkQ(1, '図のように、半円の半径は ' + r + ' cm です。この半円の面積を求めましょう。（π = ' + piLbl + '）',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(pi * r + 2 * r, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        '半円の面積 ＝ ' + piLbl + ' × ' + r + ' × ' + r + ' ÷ 2 = ' + H.fmt(area) + ' cm²（面積には直径を足しません！）。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_r', r, 0, 'cm') });
    },
    function () { // T05 四分一圓面積（附圖）
      var r = H.pick([4, 8, 10, 14]);
      var pi = r === 14 ? (22 / 7) : 3.14;
      var piLbl = r === 14 ? '22/7' : '3.14';
      var area = H.rd((pi * r * r) / 4, 2);
      return H.mkQ(1, '図のように、半径 ' + r + ' cm の 1/4 の円の面積を求めましょう。（π = ' + piLbl + '）',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(area * 4, 2)) + ' cm²', H.fmt(H.rd((2 * pi * r) / 4 + 2 * r, 2)) + ' cm²'],
        '1/4 の円の面積 ＝ ' + piLbl + ' × ' + r + ' × ' + r + ' ÷ 4 = ' + H.fmt(area) + ' cm²。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('quarter', r, 0, 'cm') });
    },
    function () { // T06 圓環面積（大圓減小圓，附圖）
      var pair = H.pick([[10, 6, 3.14, '3.14'], [10, 8, 3.14, '3.14'], [14, 7, 22 / 7, '22/7'], [21, 14, 22 / 7, '22/7']]);
      var R = pair[0], r = pair[1], pi = pair[2], piLbl = pair[3];
      var area = H.rd(pi * (R * R - r * r), 2);
      var wrongDiffSq = H.rd(pi * (R - r) * (R - r), 2);
      return H.mkQ(1, '図のように、同じ中心をもつ2つの円でできた輪（円環）の大きい円の半径は ' + R + ' cm、小さい円の半径は ' + r + ' cm です。色のついた輪の部分の面積を求めましょう。（π = ' + piLbl + '）',
        H.fmt(area) + ' cm²', [H.fmt(wrongDiffSq) + ' cm²', H.fmt(H.rd(pi * R * R, 2)) + ' cm²', H.fmt(H.rd(pi * (R + r), 2)) + ' cm²'],
        '輪の部分の面積 ＝ π × (R² − r²) ＝ ' + piLbl + ' × (' + (R * R) + ' − ' + (r * r) + ') = ' + H.fmt(area) + ' cm²（まちがえて π × (R − r)² = ' + H.fmt(wrongDiffSq) + '！）。',
        { mode: 'word', svg: H.SVG.ringOrSquare('ring', R, r, 'cm') });
    },
    function () { // T07 切餅拼長方形公式原理（概念選擇）
      var r = H.pick([5, 7, 10]);
      return H.mkQ(1, '半径 ' + r + ' cm の円を多くの同じ大きさの小さなおうぎ形に切り分けて並べかえ、長方形に近い形を作りました。この長方形の「横（長さ）」と「たて（幅）」は、それぞれ何に近いですか。',
        '横（長さ）＝ 円周の半分（πr）、たて（幅）＝ 半径（r）',
        ['横（長さ）＝ 円周全体（2πr）、たて（幅）＝ 半径（r）', '横（長さ）＝ 直径（2r）、たて（幅）＝ 半径（r）', '横（長さ）＝ 円周の半分（πr）、たて（幅）＝ 直径（2r）'],
        '長方形に近い形に並べかえると、上下の辺はそれぞれ円周の半分の弧でできているため、横 = πr、たて = r となり、ここから円の面積 = πr × r = πr² が導かれます。', { mode: 'mc' });
    },
    function () { // T08 已知圓周反求圓面積（兩步必考題！）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var c = H.rd(2 * pi * r, 2);
      var area = H.rd(pi * r * r, 2);
      return H.mkQ(1, '丸い花だんの円周は ' + H.fmt(c) + ' m です。この花だんの面積は何 m² ですか。（π = ' + piLbl + '）',
        H.fmt(area) + ' m²', [H.fmt(H.rd(area * 4, 2)) + ' m²', H.fmt(H.rd(c * r, 2)) + ' m²', H.fmt(H.rd(area / 2, 2)) + ' m²'],
        '手順：(1) 半径 ＝ ' + H.fmt(c) + ' ÷ ' + piLbl + ' ÷ 2 = ' + r + ' m；(2) 面積 ＝ ' + piLbl + ' × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' m²。',
        { mode: 'word' });
    },
    function () { // T09 正方形減內接圓陰影面積（附圖）
      var s = H.pick([10, 14, 20]);
      var r = s / 2;
      var pi = s === 14 ? (22 / 7) : 3.14;
      var piLbl = s === 14 ? '22/7' : '3.14';
      var ans = H.rd(s * s - pi * r * r, 2);
      return H.mkQ(1, '図のように、1辺の長さが ' + s + ' cm の正方形の中に、ぴったり入る最大の円があります。灰色の影をつけた部分の面積を求めましょう。（π = ' + piLbl + '）',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(pi * r * r, 2)) + ' cm²', (s * s) + ' cm²', H.fmt(H.rd(s * s - pi * s, 2)) + ' cm²'],
        '影の部分の面積 ＝ 正方形の面積 − 円の面積 ＝ ' + (s * s) + ' − ' + H.fmt(H.rd(pi * r * r, 2)) + ' = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', svg: H.SVG.ringOrSquare('square', s, 0, 'cm') });
    },
    function () { // T10 60° / 120° 扇形面積
      var r = H.pick([6, 12]);
      var deg = H.pick([60, 120]);
      var area = H.rd(3.14 * r * r * (deg / 360), 2);
      return H.mkQ(1, '半径 ' + r + ' cm、中心角 ' + deg + '° のおうぎ形の面積を求めましょう。（π = 3.14）',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * r * r, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'おうぎ形の面積 ＝ 3.14 × ' + r + ' × ' + r + ' × (' + deg + '° ÷ 360°) = ' + H.fmt(area) + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 跑道總面積（中間長方形 ＋ 兩端半圓拼一圓）
      var d = 14, L = H.pick([20, 30, 40]);
      var area = L * d + (22 * 7 * 7) / 7; // 154 + L*14
      return H.mkQ(1, '図のように、運動場は中央の長さ ' + L + ' m、よこ ' + d + ' m の長方形と左右2つの半円でできています。運動場全体の面積を求めましょう。（π = 22/7）',
        area + ' m²', [(L * d + 22 * 14 * 14 / 7) + ' m²', (L * d + 44) + ' m²', (L * d) + ' m²'],
        '両端の半円を合わせると半径 7 m の円1つ分（154 m²）＋ 中央の長方形（' + L + ' × 14 = ' + (L * d) + ' m²）＝ ' + area + ' m²。',
        { mode: 'word', svg: H.SVG.semiOrTrack('track', d, L, 'm') });
    },
    function () { // T12 羊綁在草地木樁能吃到的最大面積
      var rope = H.pick([7, 10, 14]);
      var pi = rope === 10 ? 3.14 : (22 / 7);
      var piLbl = rope === 10 ? '3.14' : '22/7';
      var area = H.rd(pi * rope * rope, 2);
      return H.mkQ(1, '1頭のひつじが、長さ ' + rope + ' m のロープで平らな広い草原の中央にあるくいに結ばれています。このひつじが草を食べられる範囲の面積は最大で何 m² ですか。（π = ' + piLbl + '）',
        H.fmt(area) + ' m²', [H.fmt(H.rd(2 * pi * rope, 2)) + ' m²', H.fmt(H.rd(area / 4, 2)) + ' m²', H.fmt(H.rd(area / 2, 2)) + ' m²'],
        'ロープの長さ ' + rope + ' m が円の半径になります：面積 ＝ ' + piLbl + ' × ' + rope + ' × ' + rope + ' = ' + H.fmt(area) + ' m²。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 半徑擴大 N 倍，面積擴大 N² 倍！（高頻概念陷阱）
      var k = H.pick([2, 3, 4]);
      return H.mkQ(2, 'ある円の直径がもとの ' + k + ' 倍になると、その【面積】はもとの何倍になりますか。',
        (k * k) + ' 倍', [k + ' 倍', (k * 2) + ' 倍', (k * k * k) + ' 倍'],
        '面積は半径（直径）の2乗に比例します！ ' + k + ' 倍になると、面積は ' + k + ' × ' + k + ' = ' + (k * k) + ' 倍になります（円周と混同して ' + k + ' 倍を選ばないように注意）。',
        { mode: 'mc', trap: '面積は半径の2乗に比例する（k² 倍）' });
    },
    function () { // T14 圓環題給「內圓半徑」與「小路闊度」（非直接給外半徑！）
      var r = H.pick([5, 7, 10]), road = H.pick([2, 3, 7]);
      var R = r + road;
      var pi = (r % 7 === 0 && road % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0 && road % 7 === 0) ? '22/7' : '3.14';
      var area = H.rd(pi * (R * R - r * r), 2);
      return H.mkQ(2, '半径 ' + r + ' m の丸い池のまわりに、幅 ' + road + ' m の輪の形をした小道を作りました。この小道の面積は何 m² ですか。（π = ' + piLbl + '）',
        H.fmt(area) + ' m²', [H.fmt(H.rd(pi * road * road, 2)) + ' m²', H.fmt(H.rd(pi * (r * r - road * road), 2)) + ' m²', H.fmt(H.rd(pi * R * R, 2)) + ' m²'],
        'まず外側の円の半径 R ＝ ' + r + ' + ' + road + ' = ' + R + ' m を求めます；小道の面積 ＝ ' + piLbl + ' × (' + R + '² − ' + r + '²) = ' + H.fmt(area) + ' m²。',
        { mode: 'word', trap: '輪の外側の半径 = 内側の半径 + 道の幅' });
    },
    function () { // T15 圓面積公式誤用 r×2 代替 r²（反辨識陷阱）
      var r = H.pick([6, 8, 9]);
      var ans = H.rd(3.14 * r * r, 2);
      var wrong = H.rd(3.14 * r * 2, 2);
      return H.mkQ(2, '半径 ' + r + ' cm の円の面積を計算するとき、' + H.pick(H.NAMES) + 'さんはまちがえて「3.14 × ' + r + ' × 2 = ' + H.fmt(wrong) + '」と計算してしまいました。正しい答えは、このまちがえた答えより何 cm² 大きいですか。（π = 3.14）',
        H.fmt(H.rd(ans - wrong, 2)) + ' cm²', [H.fmt(ans) + ' cm²', H.fmt(wrong) + ' cm²', '0 cm²'],
        '正しい円の面積 ＝ 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(ans) + ' cm² で、まちがえて計算した円周より ' + H.fmt(H.rd(ans - wrong, 2)) + ' cm²。',
        { mode: 'fill', trap: 'r²（面積）と 2r（円周）の区別' });
    },
    function () { // T16 切餅拼長方形後「周界比圓周多出 2r」（經典名校陷阱！）
      var r = H.pick([5, 7, 8, 10]);
      var area = H.rd(3.14 * r * r, 2);
      return H.mkQ(2, '円を等分して並べかえ、長方形に近い形を作ったところ、その周の長さはもとの円周より【 ' + (2 * r) + ' cm 長く】なりました。もとの円の面積は何 cm² ですか。（π = 3.14）',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * (2 * r) * (2 * r), 2)) + ' cm²', H.fmt(H.rd(2 * 3.14 * r, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        '長方形に近い形に並べかえたときに増えた2本のたての辺は、ちょうど「半径2本分」です！よって r = ' + (2 * r) + ' ÷ 2 = ' + r + ' cm、円の面積 ＝ 3.14 × ' + r + '² = ' + H.fmt(area) + ' cm²。',
        { mode: 'word', trap: '長方形に並べかえて増えた周の長さ = 2r から面積を求める' });
    },
    function () { // T17 圓內最大正方形（直徑作對角線！）或給直徑求圓面積單位陷阱
      var d = H.pick([10, 14, 20]);
      var r = d / 2;
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var sqArea = (d * d) / 2; // 兩條垂直對角線 d × d ÷ 2
      var ans = H.rd(pi * r * r - sqArea, 2);
      return H.mkQ(2, '直径 ' + d + ' cm の円の中に、【最も大きい】正方形（対角線が円の直径）をかきます。円のうち正方形を除いた残りの部分の面積は何 cm² ですか。（円周率 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(pi * r * r, 2)) + ' cm²', sqArea + ' cm²', H.fmt(H.rd(d * d - pi * r * r, 2)) + ' cm²'],
        '円の面積 ＝ ' + H.fmt(H.rd(pi * r * r, 2)) + ' cm²。円に内接する正方形は、底辺 ' + d + '、高さ ' + r + ' の三角形2つに分けられるので、面積 ＝ ' + d + ' × ' + r + ' = ' + sqArea + ' cm²、残り ＝ ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', trap: '円の中の最大の正方形の面積 = d × r' });
    },
    function () { // T18 周界相同比面積（圓 > 正方形 > 長方形，概念必考！）
      return H.mkQ(2, '同じ長さの3本の針金を使って、円、正方形、長方形をそれぞれ1つずつ作ります。どの図形の面積が【最も大きく】なりますか？',
        '円', ['正方形', '長方形', '3つの図形の面積はすべて同じ'],
        '等周定理：周の長さが同じとき、辺の数が多い正多角形ほど面積が大きくなり、円の面積が最も大きくなります（円 > 正方形 > 長方形）。',
        { mode: 'mc', trap: '同じ周の長さの面積比べ（円が最大）' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 葉片陰影（兩個四分一圓重疊減正方形：2 × 1/4πr² − r²）
      var r = H.pick([10, 14]);
      var pi = r === 14 ? (22 / 7) : 3.14;
      var piLbl = r === 14 ? '22/7' : '3.14';
      var ans = H.rd((pi * r * r) / 2 - r * r, 2);
      return H.mkQ(3, '1辺が ' + r + ' cm の正方形の中に、向かい合う2つの頂点をそれぞれ中心とし、' + r + ' cm を半径とする四分円（おうぎ形）を1つずつかくと、重なった部分が「葉っぱ形」になります。この葉っぱ形の色のついた部分の面積を求めましょう。（円周率 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(r * r - (pi * r * r) / 4, 2)) + ' cm²', H.fmt(H.rd((pi * r * r) / 4, 2)) + ' cm²', (r * r) + ' cm²'],
        '定番の重なり面積の問題です！重なった葉っぱ形 ＝ 四分円2つ分の面積 − 正方形の面積 ＝ 半円の面積 − 正方形の面積 ＝ ' + H.fmt(H.rd((pi * r * r) / 2, 2)) + ' − ' + (r * r) + ' = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', trap: '重なった図形・葉っぱ形の面積（半円 − 正方形）' });
    },
    function () { // T20 已知「以 r 為邊長的正方形面積」（即 r²）直接求圓面積（不需開方！）
      var sq = H.pick([20, 30, 40, 50]);
      var ans = H.rd(3.14 * sq, 2);
      return H.mkQ(3, '面積が ' + sq + ' cm² の正方形があります。この正方形の1辺の長さを半径として円をかくとき、この円の面積は何 cm² ですか。（円周率 π = 3.14）',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(3.14 * sq * sq, 1)) + ' cm²', H.fmt(H.rd(3.14 * sq / 4, 2)) + ' cm²', H.fmt(H.rd(2 * 3.14 * sq, 2)) + ' cm²'],
        'ひとまとめにして考える応用ワザ：正方形の面積 ＝ 1辺 × 1辺 ＝ r² ＝ ' + sq + ' cm²！r を求めなくても、そのまま円の面積 ＝ πr² ＝ 3.14 × ' + sq + ' = ' + H.fmt(ans) + ' cm²！',
        { mode: 'mc', trap: 'r² をそのまま使って円の面積を求める' });
    }
  ];

  // =========================================================================
  // 10. MATH-P6-10-SPEED：速率與行程圖（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-10-SPEED'] = [
    function () { // T01 基本求速率（km/h）
      var t = H.ri(2, 5), v = H.pick([40, 45, 50, 60, 75]), d = v * t;
      return H.mkQ(1, 'バスが高速道路を ' + d + ' km 走り、 ' + t + ' 時間かかりました。バスの平均の速さは何 km/h ですか？',
        v + ' km/h', [(v + 10) + ' km/h', (d * t) + ' km/h', Math.round(v / 2) + ' km/h'],
        '速さ ＝ 道のり ÷ 時間 ＝ ' + d + ' ÷ ' + t + ' = ' + v + ' km/h。', { mode: 'fill' });
    },
    function () { // T02 基本求距離（m/s）
      var v = H.ri(4, 9), t = H.pick([15, 20, 25, 30, 40]), d = v * t;
      return H.mkQ(1, H.pick(H.NAMES) + '速さ ' + v + ' m/s で陸上トラックを走り、 ' + t + ' 秒間で合計何 m 走りますか？',
        d + ' m', [(d + v) + ' m', H.fmt(H.rd(t / v, 1)) + ' m', (v + t) + ' m'],
        '道のり ＝ 速さ × 時間 ＝ ' + v + ' × ' + t + ' = ' + d + ' mです。', { mode: 'fill' });
    },
    function () { // T03 基本求時間（小時）
      var v = H.pick([50, 60, 75, 80]), t = H.pick([1.5, 2, 2.5, 3, 4]), d = H.rd(v * t, 1);
      return H.mkQ(1, 'フェリーが速さ ' + v + ' km/h で ' + H.fmt(d) + ' km 進むのに、何時間かかりますか？',
        H.fmt(t) + ' 時間', [H.fmt(t + 1) + ' 時間', H.fmt(d * v) + ' 時間', H.fmt(H.rd(t / 2, 2)) + ' 時間'],
        '時間 ＝ 道のり ÷ 速さ ＝ ' + H.fmt(d) + ' ÷ ' + v + ' = ' + H.fmt(t) + ' 時間です。', { mode: 'fill' });
    },
    function () { // T04 行程圖讀圖：靜止休息時間（附動態行程圖）
      var t1 = 1, t2 = H.pick([1.5, 2]), t3 = t2 + 1, d1 = H.pick([12, 16, 20]);
      var restMin = Math.round((t2 - t1) * 60);
      return H.mkQ(1, '下の図は' + H.pick(H.NAMES) + 'さんのサイクリングのグラフです。途中で【休憩（停止）】したのは何分間ですか？',
        restMin + ' 分', [Math.round(t1 * 60) + ' 分', Math.round(t3 * 60) + ' 分', '0 分'],
        'グラフの水平な線は道のりが変わっていない（休憩して止まっている）ことを表します： ' + t1 + ' 時間後から ' + t2 + ' 時間後までの合計 ' + H.fmt(t2 - t1) + ' 時間 ＝ ' + restMin + ' 分です。',
        { mode: 'fill', svg: H.SVG.travelGraph([[0, 0], [t1, d1], [t2, d1], [t3, d1 * 2]], t3, d1 * 2, '営業時間', 'km') });
    },
    function () { // T05 行程圖讀圖：求某段平均速率（附圖）
      var t1 = 2, d1 = H.pick([16, 20, 24, 30]), v = d1 / t1;
      return H.mkQ(1, '下のグラフを見て、最初の ' + t1 + ' 時間の平均の速さは何 km/h ですか？',
        v + ' km/h', [d1 + ' km/h', (v / 2) + ' km/h', (v * 2) + ' km/h'],
        '最初の ' + t1 + ' 時間で ' + d1 + ' km 進んだので、速さ ＝ ' + d1 + ' ÷ ' + t1 + ' = ' + v + ' km/h。',
        { mode: 'fill', svg: H.SVG.travelGraph([[0, 0], [t1, d1], [3, d1], [4, d1 + 10]], 4, d1 + 10, '営業時間', 'km') });
    },
    function () { // T06 速率單位換算：m/s → km/h（× 3.6）
      var ms = H.pick([5, 10, 15, 20, 25]);
      var kmh = ms * 3.6;
      return H.mkQ(1, '速さ ' + ms + ' m/s を km/h に単位換算しましょう：', kmh + ' km/h',
        [(ms * 60) + ' km/h', (ms * 10) + ' km/h', H.fmt(H.rd(ms / 3.6, 1)) + ' km/h'],
        '1 時間 = 3600 秒、1 km = 1000 m：' + ms + ' × 3600 ÷ 1000 = ' + ms + ' × 3.6 = ' + kmh + ' km/h。', { mode: 'fill' });
    },
    function () { // T07 速率單位換算：km/h → m/s（÷ 3.6）
      var kmh = H.pick([18, 36, 54, 72, 90, 108]);
      var ms = kmh / 3.6;
      return H.mkQ(1, '電車が速さ ' + kmh + ' km/h で走っています。1秒間に何 m（m/s）進みますか？',
        ms + ' m/s', [(kmh / 60) + ' m/s', (kmh * 3.6) + ' m/s', (ms * 10) + ' m/s'],
        kmh + ' × 1000 ÷ 3600 = ' + kmh + ' ÷ 3.6 = ' + ms + ' m/s。', { mode: 'fill' });
    },
    function () { // T08 時間為分鐘（30 分鐘 / 45 分鐘）求距離
      var v = H.pick([40, 60, 80]);
      var mins = H.pick([15, 30, 45]);
      var d = (v * mins) / 60;
      return H.mkQ(1, '乗用車が速さ ' + v + ' km/h で ' + mins + ' 分間走りました。合計何 km 走りましたか？',
        d + ' km', [(v * mins) + ' km', (d * 2) + ' km', (v / mins) + ' km'],
        'まず ' + mins + ' 分を時間に直すと：' + mins + '/60 = ' + H.frac(mins, 60) + ' 時間。道のり ＝ ' + v + ' × ' + H.frac(mins, 60) + ' = ' + d + ' km。', { mode: 'fill' });
    },
    function () { // T09 兩者相向而行（相遇問題）
      var v1 = H.pick([40, 45, 50]), v2 = H.pick([50, 55, 60]), t = H.ri(2, 4), d = (v1 + v2) * t;
      return H.mkQ(1, 'A車とB車が ' + d + ' km 離れた2つの町から同時に向かい合って出発しました。A車の速さは ' + v1 + ' km/h、B車の速さは ' + v2 + ' km/h です。何時間後に2台の車は出会いますか？',
        t + ' 時間', [(t + 1) + ' 時間', H.fmt(H.rd(d / v1, 1)) + ' 時間', H.fmt(H.rd(d / Math.abs(v2 - v1 + 1), 1)) + ' 時間'],
        '出会うまでの時間 ＝ 全体の道のり ÷ 速さの和 ＝ ' + d + ' ÷ (' + v1 + ' + ' + v2 + ') = ' + t + ' 時間です。', { mode: 'word' });
    },
    function () { // T10 同向而行求相距距離
      var v1 = H.pick([65, 70, 80]), v2 = H.pick([45, 50, 55]), t = H.ri(2, 4), gap = (v1 - v2) * t;
      return H.mkQ(1, 'トラックと乗用車が同じ駅から同じ方向に同時に出発しました。乗用車の速さは ' + v1 + ' km/h、トラックの速さは ' + v2 + ' km/h，' + t + ' 時間後に2台の車は何 km 離れていますか？',
        gap + ' km', [((v1 + v2) * t) + ' km', (v1 - v2) + ' km', (gap + 10) + ' km'],
        '同じ方向のへだたり ＝ (速さの差) × 時間 ＝ (' + v1 + ' − ' + v2 + ') × ' + t + ' = ' + gap + ' km。', { mode: 'word' });
    },
    function () { // T11 比較誰跑得最快（相同距離時間越短越快）
      return H.mkQ(1, '4人の児童が100 m走の決勝に出場しました。記録は次の通りです。どの児童の速さが【最も速い】ですか？',
        'けんた：14.8 秒',
        ['はると：15.4 秒', 'そうた：16.1 秒', 'れん：15.05 秒'],
        '道のりが同じとき、かかった時間が短いほど速さが速くなります！14.8 秒が最も短いので、けんたが最も速いです。', { mode: 'mc' });
    },
    function () { // T12 出發與到達時間差求速率
      var v = H.pick([48, 56, 60, 72]), d = v * 1.5;
      return H.mkQ(1, '観光バスが午前 9 時 15 分に学校を出発し、午前 10 時 45 分に目的地に到着しました。全部で ' + d + ' km 走ったとき、平均の速さは何 km/h ですか？',
        v + ' km/h', [(d / 2) + ' km/h', H.fmt(H.rd(d / 1.3, 1)) + ' km/h', (v + 12) + ' km/h'],
        '走った時間 ＝ 10:45 − 9:15 = 1 時間 30 分 = 1.5 時間（1.3 時間と間違えないように！）。速さ ＝ ' + d + ' ÷ 1.5 = ' + v + ' km/h。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 往返平均速率（絕不可把兩速率加起來除以 2！！王牌陷阱！）
      var pack = H.pick([
        { d: 120, v1: 60, v2: 40, ans: 48, wrong: 50 },
        { d: 60, v1: 30, v2: 20, ans: 24, wrong: 25 },
        { d: 180, v1: 90, v2: 60, ans: 72, wrong: 75 }
      ]);
      return H.mkQ(2, '自動車がA地から ' + pack.d + ' km 離れたB地へ向かいます。行きは速さ ' + pack.v1 + ' km/h、帰りは同じ道を速さ ' + pack.v2 + ' km/h でA地に戻りました。往復全体の平均の速さは何 km/h ですか？',
        pack.ans + ' km/h', [pack.wrong + ' km/h', (pack.ans / 2) + ' km/h', (pack.v1 - pack.v2) + ' km/h'],
        'よくあるひっかけ問題です！平均の速さ ＝ 全体の道のり ÷ 全体の時間 であり、そのまま (' + pack.v1 + '+' + pack.v2 + ')÷2 = ' + pack.wrong + 'にしてはいけません！全体の道のり = ' + (pack.d * 2) + ' km、全体の時間 = ' + (pack.d / pack.v1) + ' + ' + (pack.d / pack.v2) + ' = ' + (pack.d / pack.v1 + pack.d / pack.v2) + ' 時間、平均の速さ = ' + pack.ans + ' km/h！',
        { mode: 'mc', trap: '往復の平均の速さ = 全体の道のり ÷ 全体の時間' });
    },
    function () { // T14 隱藏數量：「來回」忘記乘 2！
      var d = H.pick([600, 750, 900]), tMin = H.pick([10, 12, 15]);
      var ans = (d * 2) / tMin;
      return H.mkQ(2, H.pick(H.NAMES) + '家から ' + d + ' m 離れた' + H.pick(H.PLACES) + 'まで歩いて本を取りに行き、すぐ同じ道を歩いて家に帰りました。【往復】で合計 ' + tMin + ' 分かかりました。平均して1分間に何 m 歩きましたか？',
        ans + ' m/分', [(ans / 2) + ' m/分', (d * 2) + ' m/分', (ans + 20) + ' m/分'],
        'かくれた数量「往復」＝ 2 回分！全体の道のり ＝ ' + d + ' × 2 = ' + (d * 2) + ' m、速さ ＝ ' + (d * 2) + ' ÷ ' + tMin + ' = ' + ans + ' m/分。',
        { mode: 'fill', trap: 'かくれた数量：往復の道のり × 2' });
    },
    function () { // T15 行程圖問「全程平均速率（含中途休息時間）」！（休息時間必須計入總時間！）
      var d = 24, tTotal = 3; // 0->1h: 12km, 1->2h: 12km(rest), 2->3h: 24km -> avg = 24/3 = 8 km/h (NOT 24/2=12!)
      return H.mkQ(2, '下のグラフ（途中で 1 時間休憩あり）を見て、【全行程（出発から到着まで）】の平均の速さは何 km/h か求めましょう。',
        '8 km/h', ['12 km/h', '6 km/h', '24 km/h'],
        '全体の平均の速さの分母には、休憩時間も含めなければなりません！全体の道のり 24 km ÷ 全体のかかった時間 3 時間 ＝ 8 km/h（休憩時間を引くと 12 km/h と間違えてしまいます）。',
        { mode: 'mc', svg: H.SVG.travelGraph([[0, 0], [1, 12], [2, 12], [3, 24]], 3, 24, '営業時間', 'km'), trap: '全体の平均の速さには休憩時間を含める' });
    },
    function () { // T16 時間寫作「1 小時 15 分鐘 ≠ 1.15 小時」陷阱！
      var v = H.pick([40, 60, 80]);
      var d = v * 1.25;
      return H.mkQ(2, '乗用車が速さ ' + v + ' km/h で 1 時間 15 分走りました。合計何 km 走りましたか？',
        H.fmt(d) + ' km', [H.fmt(H.rd(v * 1.15, 1)) + ' km', (v + 15) + ' km', H.fmt(v * 1.5) + ' km'],
        '時間の60進法のひっかけ！1 時間 15 分 ＝ 1 と 15/60 ＝ 1.25 時間（1.15 時間ではありません！）。道のり ＝ ' + v + ' × 1.25 = ' + H.fmt(d) + ' km。',
        { mode: 'fill', trap: '1 時間 15 分 = 1.25 時間（1.15 ではない）' });
    },
    function () { // T17 比較不同單位的速率（km/h vs m/s）
      return H.mkQ(2, 'チーターの走る速さは 25 m/s、モーターボートの進む速さは 72 km/h です。どちらの方が速いですか？また、速さの差は何 km/h ですか？',
        'チーターの方が 18 km/h 速い',
        ['モーターボートの方が 47 km/h 速い', 'どちらも同じ速さ', 'チーターの方が 10 km/h 速い'],
        'まず単位を km/h にそろえます：チーター ＝ 25 × 3.6 = 90 km/h、モーターボート ＝ 72 km/h なので、チーターの方が 90 − 72 = 18 km/h 速いです。',
        { mode: 'mc', trap: 'km/h と m/s の異なる単位の比較' });
    },
    function () { // T18 追及問題（慢車先走一段，快車追上）
      var vSlow = 40, vFast = 60, leadH = H.pick([1, 1.5, 2]);
      var gap = vSlow * leadH;
      var catchT = gap / (vFast - vSlow);
      return H.mkQ(2, 'トラックが 40 km/h で先に出発し、 ' + H.fmt(leadH) + ' 時間後に乗用車が 60 km/h で同じ場所から同じ道を追いかけます。乗用車がトラックに追いつくのに何時間かかりますか？',
        H.fmt(catchT) + ' 時間', [H.fmt(H.rd(gap / vFast, 1)) + ' 時間', H.fmt(catchT + leadH) + ' 時間', H.fmt(H.rd(gap / (vFast + vSlow), 1)) + ' 時間'],
        'トラックは先に 40 × ' + H.fmt(leadH) + ' = ' + gap + ' km 進んでいます。1時間ごとに (60 − 40) = 20 km ずつ差が縮まるので、追いつく時間 ＝ ' + gap + ' ÷ 20 = ' + H.fmt(catchT) + ' 時間です。',
        { mode: 'word', trap: '追いつき算 = 先に進んだ道のり ÷ 速さの差' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 火車過橋（總距離 ＝ 橋長 ＋ 車長！）
      var bridge = H.pick([320, 420, 560]), train = H.pick([120, 140, 180]), v = 20;
      var t = (bridge + train) / v;
      return H.mkQ(3, '長さ ' + train + ' m の列車が、速さ ' + v + ' m/s で長さ ' + bridge + ' m の鉄橋を完全に渡り切る（先頭が橋に入ってから最後尾が橋を出るまで）のに、何秒かかりますか？',
        t + ' 秒', [(bridge / v) + ' 秒', ((bridge - train) / v) + ' 秒', (t + 5) + ' 秒'],
        '定番の通過算です：完全に渡り切るには「橋の長さ ＋ 列車の長さ」＝ ' + bridge + ' + ' + train + ' = ' + (bridge + train) + ' m 進む必要があります。時間 ＝ ÷ ' + v + ' = ' + t + ' 秒。',
        { mode: 'word', trap: '通過算の道のり = 橋の長さ + 列車の長さ' });
    },
    function () { // T20 兩車相向而行，中途已知速率與時間求另一車速率（列方程／逆推）
      var d = 300, t = 2.5, v1 = H.pick([52, 56, 64]);
      var v2 = d / t - v1; // 120 - v1
      return H.mkQ(3, 'A町とB町は 300 km 離れています。2台の車が両方の町から同時に向かい合って出発し、2.5 時間後に出会いました。A車の平均の速さが ' + v1 + ' km/h のとき、B車の平均の速さは何 km/h ですか？',
        v2 + ' km/h', [(120 + v1) + ' km/h', (v2 - 10) + ' km/h', (d / t) + ' km/h'],
        '2台の速さの和 ＝ 300 ÷ 2.5 = 120 km/h、B車の速さ ＝ 120 − ' + v1 + ' = ' + v2 + ' km/h。',
        { mode: 'word', trap: '出会い算から片方の速さを逆算する' });
    }
  ];

  // =========================================================================
  // 11. MATH-P6-11-PROTRACTOR：角（二）量角器、平角、周角與反角（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-11-PROTRACTOR'] = [
    function () { // T01 辨認反角（180° < θ < 360°）
      var ref = H.pick([195, 215, 240, 265, 310]);
      return H.mkQ(1, '次のうち、「優角」（reflex angle）はどれですか？',
        ref + '°', ['90°', '135°', '180°'],
        '優角は 180° より大きく 360° より小さい角です。180° は平角、135° は鈍角、90° は直角です。', { mode: 'mc' });
    },
    function () { // T02 已知銳角求對應反角（360° − θ，附圖）
      var deg = H.pick([45, 55, 65, 75, 110, 125]);
      var ans = 360 - deg;
      return H.mkQ(1, '図のように、2つの半直線の間の小さい方の角は ' + deg + '° です。外側の優角 a の大きさを求めましょう：',
        ans + '°', [(180 - deg) + '°', (270 - deg) + '°', (ans - 10) + '°'],
        '1回転の角 ＝ 360° なので、優角 a ＝ 360° − ' + deg + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('reflex', deg) });
    },
    function () { // T03 平角求未知角（180° − θ，附圖）
      var deg = H.pick([38, 46, 54, 62, 118, 126]);
      var ans = 180 - deg;
      return H.mkQ(1, '図のように、直線上の隣り合う2つの角はそれぞれ ' + deg + '° と a です。角 a の大きさを求めましょう：',
        ans + '°', [(90 - Math.min(deg, 80)) + '°', (360 - deg) + '°', (ans + 10) + '°'],
        '直線上の隣り合う角の和は平角の 180° なので、a ＝ 180° − ' + deg + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('straight', deg) });
    },
    function () { // T04 周角（同頂點三角之和 360°，附圖）
      var d1 = H.pick([105, 115, 125, 135]), d2 = H.pick([85, 95, 110]);
      var ans = 360 - d1 - d2;
      return H.mkQ(1, '図のように、3本の半直線が1つの点で交わっています。そのうち2つの角が ' + d1 + '° と ' + d2 + '° のとき、角 a の大きさを求めましょう：',
        ans + '°', [(180 - Math.abs(d1 - d2)) + '°', (ans + 20) + '°', (d1 + d2) + '°'],
        '1つの点のまわりの角の和 ＝ 360° なので、a ＝ 360° − ' + d1 + '° − ' + d2 + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('point', d1, d2) });
    },
    function () { // T05 直角內分兩角（餘角 90° − θ）
      var d = H.pick([24, 32, 37, 48, 56, 63]);
      return H.mkQ(1, '直角が1本の半直線によって2つの角に分けられています。そのうち1つが ' + d + '° のとき、もう1つの角は何度ですか？',
        (90 - d) + '°', [(180 - d) + '°', (90 + d) + '°', (100 - d) + '°'],
        '直角 ＝ 90° なので、もう1つの角 ＝ 90° − ' + d + '° = ' + (90 - d) + '°。', { mode: 'fill' });
    },
    function () { // T06 鐘面整時夾角（每小時大格 = 30°）
      var hr = H.pick([2, 4, 5, 7, 8, 10]);
      var small = Math.min(hr * 30, 360 - hr * 30);
      return H.mkQ(1, '午後 ' + hr + ' 時ちょうどに、時計の長針と短針が作る【小さい方の角】は何度ですか？',
        small + '°', [(360 - small) + '°', (hr * 15) + '°', (small + 15) + '°'],
        '時計の文字盤の1目盛り（1時間分）＝ 360° ÷ 12 = 30° なので、' + hr + ' 時ちょうどに挟むのは ' + Math.min(hr, 12 - hr) + ' 目もり ＝ ' + small + '°。', { mode: 'fill' });
    },
    function () { // T07 角的分類（銳角、直角、鈍角、平角、反角、周角排序）
      return H.mkQ(1, '次の角を小さい順に並べましょう（全問正解で得点）：平角、優角、鈍角、直角',
        '直角 < 鈍角 < 平角 < 優角',
        ['直角 < 平角 < 鈍角 < 優角', '鈍角 < 直角 < 平角 < 優角', '直角 < 鈍角 < 優角 < 平角'],
        '直角 = 90° < 鈍角 (90°–180°) < 平角 = 180° < 優角 (180°–360°)。', { mode: 'mc' });
    },
    function () { // T08 三角形內角和求第三角
      var a = H.ri(35, 75), b = H.ri(35, 70), c = 180 - a - b;
      return H.mkQ(1, 'ある三角形の2つの内角がそれぞれ ' + a + '° と ' + b + '° のとき、3つ目の内角は何度ですか？',
        c + '°', [(360 - a - b) + '°', (a + b) + '°', (c + 10) + '°'],
        '三角形の内角の和 ＝ 180°：180° − ' + a + '° − ' + b + '° = ' + c + '°。', { mode: 'fill' });
    },
    function () { // T09 等腰三角形已知頂角求底角
      var top = H.pick([40, 50, 70, 80, 100, 110]);
      var base = (180 - top) / 2;
      return H.mkQ(1, 'ある二等辺三角形の頂角は ' + top + '° です。底角はそれぞれ何度ですか？',
        base + '°', [(180 - top) + '°', top + '°', (base - 10) + '°'],
        '2つの底角は等しいので：(180° − ' + top + '°) ÷ 2 = ' + base + '°。', { mode: 'fill' });
    },
    function () { // T10 四邊形內角和（360°）求第四角
      var a = H.pick([75, 85, 95]), b = H.pick([80, 90, 100]), c = H.pick([70, 85, 105]);
      var d = 360 - a - b - c;
      return H.mkQ(1, 'ある四角形の3つの内角がそれぞれ ' + a + '°、' + b + '° と ' + c + '° のとき、4つ目の内角は何度ですか？',
        d + '°', [(180 - Math.abs(a - b)) + '°', (d + 15) + '°', (d - 15) + '°'],
        '四角形の内角の和 ＝ 360°：360° − ' + a + '° − ' + b + '° − ' + c + '° = ' + d + '°。', { mode: 'fill' });
    },
    function () { // T11 直角與周角換算
      var k = H.pick([2, 3, 4]);
      var nm = k === 2 ? '平角（180°）' : (k === 3 ? '270°（優角）' : '周角（360°）');
      return H.mkQ(1, k + ' つの直角を合わせると何度になりますか？', (k * 90) + '°',
        [(k * 45) + '°', (k * 60) + '°', (k * 180) + '°'],
        '1つの直角は 90° なので、' + k + ' × 90° = ' + (k * 90) + '°（' + nm + '）。', { mode: 'fill' });
    },
    function () { // T12 方向旋轉角度（順時針轉 135° / 225°）
      var pack = H.pick([
        { from: '北', deg: 135, dir: '時計回り', ans: '南東方向', w: ['北東部', '南西', '東部'] },
        { from: '東部', deg: 225, dir: '時計回り', ans: '北西', w: ['南西', '北東部', '西'] },
        { from: '南', deg: 135, dir: '反時計回り', ans: '北東部', w: ['北西', '南東方向', '東部'] }
      ]);
      return H.mkQ(1, H.pick(H.NAMES) + 'はじめは' + pack.from + '，' + pack.dir + '回った ' + pack.deg + '°（' + (pack.deg / 45) + ' つ分の8分の1周角）あと、今はどの方向を向いていますか？',
        pack.ans, pack.w, '45° 回るごとに8方位の1つ分動くので、 ' + pack.deg + '° 回ると ' + (pack.deg / 45) + ' つ分動いて' + pack.ans + '。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 量角器內外圈讀數看錯陷阱（鈍角看成銳角！）
      var real = H.pick([125, 130, 140, 145, 155]);
      var wrong = 180 - real;
      return H.mkQ(2, H.pick(H.NAMES) + '分度器で明らかに直角より大きい【鈍角】をはかったのに、反対側の目盛りを読みまちがえて「' + wrong + '°」と書いてしまいました。この角の正しい大きさは何度ですか？',
        real + '°', [(360 - wrong) + '°', (wrong + 90) + '°', (real - 10) + '°'],
        '分度器の内側と外側の目盛りは合わせて 180° になります！図の角は鈍角なので、正しい目盛り ＝ 180° − ' + wrong + '° = ' + real + '°。',
        { mode: 'mc', trap: '分度器の内側・外側目盛りの読みまちがい' });
    },
    function () { // T14 量角器「不從 0° 開始」量度（須相減！）
      var s = H.pick([20, 25, 30, 35]), e = H.pick([115, 125, 140, 150]), ans = e - s;
      return H.mkQ(2, '角の1つの辺を分度器の内側の目盛りの ' + s + '° に合わせると、もう1つの辺は内側の目盛りの ' + e + '° をさしていました。この角は何度ですか？',
        ans + '°', [e + '°', (e + s) + '°', (180 - e) + '°'],
        '0° に合わせていないときは、そのまま ' + e + '° と読んではいけません！角の大きさ ＝ ' + e + '° − ' + s + '° = ' + ans + '°。',
        { mode: 'fill', trap: '分度器の 0° 以外から測るときのひき算' });
    },
    function () { // T15 問鐘面「反角」（大於 180° 那一邊！）
      var hr = H.pick([2, 3, 4, 5]);
      var small = hr * 30, reflex = 360 - small;
      return H.mkQ(2, '午前 ' + hr + ' 時ちょうどのとき、長針と短針がつくる【優角】は何度ですか？',
        reflex + '°', [small + '°', (180 + small) + '°', (reflex - 30) + '°'],
        '問題文の【優角】（>180°）に注意！小さいほうの角 ＝ ' + hr + ' × 30° = ' + small + '°、優角 ＝ 360° − ' + small + '° = ' + reflex + '°。',
        { mode: 'mc', trap: '時計の針がつくる「優角」（小さい角ではない）' });
    },
    function () { // T16 用 180° 量角器量度反角的正確方法
      var small = H.pick([55, 70, 85, 115]);
      return H.mkQ(2, 'ふつうの半円の分度器で優角をはかるとき、まず内側の小さいほうの角が ' + small + '° とはかれました。この優角は何度ですか？',
        (360 - small) + '°', [(180 + small) + '°', (180 - small) + '°', (270 - small) + '°'],
        '優角の正しい求め方：360° − 小さいほうの角 ＝ 360° − ' + small + '° = ' + (360 - small) + '°（まちがえて 180° をたさないように！）。',
        { mode: 'fill', trap: '優角 = 360° − 小さいほうの角（180° + 小さいほうの角ではない）' });
    },
    function () { // T17 鐘面「半時」（例如 3 時 30 分 ≠ 90°！時針已走半格！）
      var pack = H.pick([
        { t: '3時30分', ans: '75°', w: ['90°', '60°', '105°'], note: '3:30 のとき長針は 6 (180°) をさし、短針は 3 と 4 のちょうどまん中 (105°) にあります。間の角 = 180° − 105° = 75°（90° ではありません！）' },
        { t: '2時30分', ans: '105°', w: ['120°', '90°', '115°'], note: '2:30 のとき長針は 6 (180°) をさし、短針は 2 と 3 のちょうどまん中 (75°) にあります。間の角 = 180° − 75° = 105°' },
        { t: '1時30分', ans: '135°', w: ['150°', '120°', '145°'], note: '1:30 のとき長針は 6 (180°) をさし、短針は 1 と 2 のちょうどまん中 (45°) にあります。間の角 = 180° − 45° = 135°' }
      ]);
      return H.mkQ(2, '時計が「' + pack.t + '」をさしているとき、長針と短針の間の小さいほうの角は何度ですか？',
        pack.ans, pack.w, pack.note + '。',
        { mode: 'mc', trap: '30分のとき短針は 15° 進んでいる' });
    },
    function () { // T18 直線上含代數倍數角（a + 2a + 30° = 180°）
      var a = H.pick([25, 30, 35, 40]);
      var extra = 180 - 3 * a;
      return H.mkQ(2, '一直線上に並ぶ3つの角がそれぞれ a、2a、 ' + extra + '° のとき、角「2a」の大きさを求めましょう：',
        (2 * a) + '°', [a + '°', (a + extra) + '°', (180 - a) + '°'],
        '3a + ' + extra + '° = 180° より a = ' + a + '°。問題で聞かれているのは 2a ＝ ' + (2 * a) + '°！',
        { mode: 'fill', trap: '平角の式＋a ではなく 2a を求める' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 兩條直線相交（對頂角相等 ＋ 鄰角互補）
      var a = H.pick([48, 56, 64, 72]);
      return H.mkQ(3, '2本の直線が1点で交わり、4つの角ができています。そのうち1つの鋭角が ' + a + '° のとき、隣り合う鈍角と対頂角はそれぞれ何度ですか？',
        '隣り合う鈍角は ' + (180 - a) + '°、対頂角は ' + a + '°',
        ['隣り合う鈍角は ' + a + '°、対頂角は ' + (180 - a) + '°', '隣り合う鈍角は ' + (90 + a) + '°、対頂角は ' + a + '°', 'どちらも ' + (180 - a) + '°'],
        '2直線が交わるとき：対頂角は等しく（' + a + '°）、一直線上で隣り合う2つの角の和は 180° です（180° − ' + a + '° = ' + (180 - a) + '°）。',
        { mode: 'mc', trap: '対頂角と一直線上の隣り合う角のまとめ' });
    },
    function () { // T20 紙張摺角問題（摺疊造成兩個相等角！）
      var fold = H.pick([35, 40, 50, 55]);
      var ans = 180 - 2 * fold;
      return H.mkQ(3, '長方形の細長い紙を折り目にそって上に折り返すと、折り目と底の辺が ' + fold + '° の角をつくりました。折り返した部分の重なる2つの角はまったく同じ大きさなので、重なっていない残りの角は何度ですか？',
        ans + '°', [(180 - fold) + '°', (90 - fold) + '°', (2 * fold) + '°'],
        '折り返すことで底の辺に同じ ' + fold + '° の角が2つできるので、残りの角 ＝ 180° − 2 × ' + fold + '° = ' + ans + '°。',
        { mode: 'word', trap: '紙の折り返しにかくされた等しい角（2倍をひく）' });
    }
  ];

  // =========================================================================
  // 12. MATH-P6-12-TESSELLATION：圖形密鋪（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-12-TESSELLATION'] = [
    function () { // T01 密鋪兩大條件（無空隙、不重疊）
      return H.mkQ(1, '「図形の敷きつめ」の説明として、次のうち最も正しいものはどれですか？',
        '図形で平面をうめるとき、図形どうしの間にすき間も重なりもない',
        ['きれいに並んでいれば、図形どうしの間に少しすき間があってもよい', '使う図形はすべて正方形でなければならない', '図形どうしを重ね合わせてもよい'],
        '敷きつめの2つの基本条件：すき間がないこと、そして重ならないことです。', { mode: 'mc' });
    },
    function () { // T02 哪種正多邊形「不能」單獨密鋪？
      var bad = H.pick(['正五角形', '正七角形', '正八角形', '正十角形']);
      return H.mkQ(1, '次の正多角形のうち、1種類だけでは平面を敷きつめることが【できない】ものはどれですか？',
        bad, ['正三角形', '正方形', '正六角形'],
        '1つの内角で 360° をわり切ることができる正多角形（正三角形 60°、正方形 90°、正六角形 120°）だけが、1種類だけで敷きつめられます！', { mode: 'mc' });
    },
    function () { // T03 密鋪頂點內角和條件（360°）
      return H.mkQ(1, '同じ多角形を敷きつめるとき、1つの頂点に集まるすべての内角の和は何度にならなければなりませんか？',
        '360°', ['180°', '270°', '90°'],
        '1つの頂点のまわりをすき間も重なりもなくぐるりと1周うめるには、内角の和がちょうど周角の 360° になる必要があります。', { mode: 'mc' });
    },
    function () { // T04 等邊三角形密鋪一個頂點需多少個？
      return H.mkQ(1, '正三角形の1つの内角は 60° です。これを使って平面を敷きつめるとき、1つの頂点に正三角形はいくつ集まりますか？',
        '6', ['3回', '4', '5'],
        '360° ÷ 60° = 6 個。', { mode: 'fill' });
    },
    function () { // T05 正六邊形密鋪（蜂巢結構）一個頂點需多少個？
      return H.mkQ(1, 'ミツバチの巣は正六角形の敷きつめでできています。正六角形の1つの内角は 120° です。1つの頂点にいくつの正六角形が集まっていますか？',
        '3回', ['4', '6', '5'],
        '360° ÷ 120° = 3 個（3 × 120° = 360°）。', { mode: 'fill' });
    },
    function () { // T06 任意三角形能否密鋪？
      return H.mkQ(1, '三角形の敷きつめについて、次の説明のうち正しいものはどれですか？',
        'どんな形の三角形（3つの辺の長さがちがう三角形をふくむ）でも、1種類だけで敷きつめられる',
        ['正三角形だけが1種類だけで敷きつめられる', '直角三角形と正三角形だけが敷きつめられる', '鈍角三角形は1種類だけでは敷きつめられない'],
        '同じ形のどんな三角形も2つを逆向きに合わせると平行四辺形になり、平行四辺形は必ず敷きつめられるため、「どんな三角形」でも敷きつめられます（内角の和 180°×2 = 360°）！', { mode: 'mc' });
    },
    function () { // T07 任意四邊形能否密鋪？
      return H.mkQ(1, '次の4つの図形のうち、1種類だけでは平面を敷きつめることが【できない】ものはどれですか？',
        '円', ['不規則な凸四角形', '台形', '平行四辺形'],
        'どんな四角形（内角の和 360°）も4つの異なる角を1点に集めて敷きつめられますが、円はまわりが曲線なので接しても必ずすき間ができ、敷きつめられません。', { mode: 'mc' });
    },
    function () { // T08 正五邊形為何不能單獨密鋪（108° 計算）
      return H.mkQ(1, '正五角形の1つの内角は 108° です。3つの正五角形を同じ頂点に集めると、何度のすき間ができますか？',
        '36°', ['54°', '72°', '108°'],
        '3 × 108° = 324° となり、周角の 360° との差は 360° − 324° = 36° です（4つ目を置くと 360° をこえて重なってしまいます）。そのため1種類だけでは敷きつめられません！', { mode: 'fill' });
    },
    function () { // T09 組合密鋪：正方形 ＋ 等邊三角形（頂點算 360°）
      return H.mkQ(1, '2つの正方形（1つの角 90°）と何個かの正三角形（1つの角 60°）を同じ頂点に集めて組み合わせて敷きつめるとき、その頂点には正三角形が何個必要ですか？',
        '3回', ['2 枚', '4', '1 枚'],
        '2 × 90° = 180°、残りは 360° − 180° = 180° なので、180° ÷ 60° = 3 個の正三角形が必要です。', { mode: 'fill' });
    },
    function () { // T10 組合密鋪：正八邊形（135°）＋ 正方形（90°）
      return H.mkQ(1, '正八角形の1つの内角は 135° です。ショッピングモールの床タイルの組み合わせ敷きつめで、各頂点に正八角形が2つと別の正多角形が1つ集まっています。この正多角形は何という形ですか？',
        '正方形（内角 90°）', ['正三角形（内角 60°）', '正五角形（内角 108°）', '正六角形（内角 120°）'],
        '360° − 2 × 135° = 360° − 270° = 90°。90° は正方形にあたります！', { mode: 'mc' });
    },
    function () { // T11 組合密鋪：正六邊形（120°）＋ 等邊三角形（60°）
      return H.mkQ(1, '組み合わせ敷きつめの1つの頂点に、すでに正六角形が2つ（1つの内角 120°）置いてあります。360° をうめるには、あと何個の正三角形（1つの内角 60°）を置く必要がありますか？',
        '2 枚', ['1 枚', '3回', '4'],
        '360° − 2 × 120° = 120° なので、120° ÷ 60° = 2 個の正三角形です。', { mode: 'fill' });
    },
    function () { // T12 正方形改造平移密鋪（艾雪藝術原理）
      return H.mkQ(1, '正方形の左側から曲がった形を切り取り、そのまま【平行移動】して右側に貼りつけて新しい図形を作りました。この新しい図形は1種類だけで平面を敷きつめられますか？',
        'できる。左右の出っぱった部分とへこんだ部分がちょうどかみ合い、すき間なく合わせられるから',
        ['できない。正多角形ではなくなったから', 'できない。曲線はぜったいに敷きつめられないから', '三角形と組み合わせたときだけ敷きつめられる'],
        '平行移動して切り貼りした図形は、面積やならび方がそのまま保たれ、左右の凹凸がぴったりかみ合うため、1種類だけで敷きつめられます（エッシャーのだまし絵・しきつめ模様の原理）。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 香港集合包容定義陷阱（菱形、梯形、平行四邊形皆可密鋪！）
      return H.mkQ(2, '先生が児童に4種類のタイルを配りました：ア（ひし形）、イ（直角台形）、ウ（不等辺三角形）、エ（正五角形）。このうち、1種類だけで平面を敷きつめられるものは【いくつ】ありますか？',
        '3つ（ア、イ、ウ）', ['1つ（アだけ）', '2つ（ア、イ）', '4つ（すべてできる）'],
        'どんな三角形や四角形（ひし形や台形をふくむ）も1種類だけで敷きつめられます！正五角形（108° は 360° をわり切れない）だけはできないため、合計 3つです。',
        { mode: 'mc', trap: 'どんな三角形も四角形も敷きつめられる' });
    },
    function () { // T14 正十二邊形（150°）配等邊三角形（60°）組合密鋪
      return H.mkQ(2, '正十二角形の1つの内角は 150° です。2つの正十二角形を同じ頂点に集め、さらに別の正多角形を1つ足してちょうど敷きつめるとすると、この正多角形は何ですか？',
        '正三角形（60°）', ['正方形（90°）', '正六角形（120°）', '敷きつめられない'],
        '360° − 2 × 150° = 60° なので、正三角形がちょうど 1 個入ります！',
        { mode: 'mc', trap: '150° × 2 + 60° = 360° の組み合わせ敷きつめ' });
    },
    function () { // T15 迷思拆解：「只有正多邊形才能密鋪」是錯的！
      return H.mkQ(2, '敷きつめについての次の文のうち、【まちがっている】ものはどれですか？',
        '辺の長さがすべて等しい正多角形だけが、1種類だけで平面を敷きつめられる',
        ['正六角形と正三角形は組み合わせて敷きつめられる', '長方形を対角線で切ってできる直角三角形は敷きつめられる', '円は平面上にすき間なく敷きつめられない'],
        '問題文の【まちがっている】ものを選ぶ点に注意！長方形、平行四辺形、どんな台形や三角形も正多角形ではありませんが、すべて1種類だけで敷きつめられます！',
        { mode: 'mc', trap: '「まちがっているもの」を選ぶ問題文の読み取り' });
    },
    function () { // T16 用地磚鋪滿長方形地面計總塊數（密鋪面積計算）
      var L = H.pick([240, 300, 360]), W = H.pick([180, 240]), s = 30;
      var cnt = (L / s) * (W / s);
      return H.mkQ(2, '廊下の長さは ' + (L / 100) + ' m、よこ ' + (W / 100) + ' m で、1辺が ' + s + ' cm の正方形のタイルで床一面を敷きつめると、タイルは全部で何枚必要ですか？',
        cnt + ' ブロック', [((L * W) / s) + ' ブロック', (cnt / 10) + ' ブロック', (cnt * 10) + ' ブロック'],
        'まず m を cm になおします：たて ' + L + ' cm ÷ 30 = ' + (L / s) + ' まい、横 ' + W + ' cm ÷ 30 = ' + (W / s) + ' 枚、全部で ' + cnt + ' 枚（m と cm の単位の違いに注意！）。',
        { mode: 'word', trap: 'タイルしきつめ＋m と cm の単位換算' });
    },
    function () { // T17 正六邊形(120°) + 正方形(90°) + 等邊三角形(60°) 三種混合密鋪
      return H.mkQ(2, 'あるカラフルなタイルは、1つの頂点に正六角形（120°）1つ、正方形（各 90°）2つ、不明な正多角形1つがすき間なくしきつめられています。この不明な正多角形の1つの内角は何度ですか？',
        '60°（正三角形）', ['90°（正方形）', '120°（正六角形）', '45°'],
        '360° − 120° − 90° × 2 = 60° なので、正三角形です！',
        { mode: 'fill', trap: '3種類の図形のしきつめから内角を逆算' });
    },
    function () { // T18 平行四邊形兩個內角為 70° 及 110°，拼點需幾隻角
      var a = H.pick([65, 70, 75, 80]), b = 180 - a;
      return H.mkQ(2, '平行四辺形の内角はそれぞれ ' + a + '° と ' + b + '° です。これを使ってしきつめるとき、1つの頂点にはちょうど 2 つの ' + a + '° の角と、いくつの ' + b + '° の角が集まりますか？',
        '2 枚', ['1 枚', '3回', '4'],
        '2 × ' + a + '° + 2 × ' + b + '° = 2 × 180° = 360° なので、2 つの ' + b + '° の角が必要です。',
        { mode: 'fill', trap: '平行四辺形のとなり合う角で 180°、合わせて 360°' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 判斷多組正多邊形組合哪組「不能」圍成 360°
      return H.mkQ(3, '次のうち、1つの頂点に集めても【ぴったり 360° にしきつめられない】正多角形の組み合わせはどれですか？',
        '正五角形（108°）2つ ＋ 正八角形（135°）1つ',
        ['正六角形（120°）1つ ＋ 正三角形（60°）4つ', '正八角形（135°）2つ ＋ 正方形（90°）1つ', '正十二角形（150°）2つ ＋ 正三角形（60°）1つ'],
        '1つずつ内角の和を確かめると、2×108° + 135° = 351° ≠ 360°（9° 足りずすき間ができます）。残りの3つはすべてちょうど 360° になります！',
        { mode: 'mc', trap: '正多角形の内角の和が 360° になるかの確認' });
    },
    function () { // T20 兩款全等直角三角形拼滿長方形地磚數量計算
      var L = 120, W = 90, a = 30, b = 15;
      var cnt = (L * W) / ((a * b) / 2);
      return H.mkQ(3, 'たて 120 cm、横 90 cm のけいじ板を、直角をはさむ2辺が 30 cm と 15 cm の合同な直角三角形の色紙ですき間なくしきつめます。色紙は全部で何枚必要ですか？',
        cnt + ' 張', [(cnt / 2) + ' 張', (cnt * 2) + ' 張', '24 枚'],
        '直角三角形 2 枚で 30 cm × 15 cm の長方形（450 cm²）が 1 つできます。全体の面積 10800 ÷ 225 = ' + cnt + ' チャン。',
        { mode: 'word', trap: '直角三角形を2枚ずつ長方形にしてしきつめ枚数を数える' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ja'];
  B.P6 = B.P6 || {};

  // =========================================================================
  // 13. MATH-P6-13-CROSSSEC：立體截面與圓柱展開圖（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-13-CROSSSEC'] = [
    function () { // T01 平行底面橫切圓柱得圓形
      return H.mkQ(1, '円柱を【底面に平行に】横にまっすぐ1回切ると、切り口はどんな形になりますか？',
        '底面と同じ大きさの円', ['長方形', 'だ円', '三角形'],
        '柱体を底面に平行に横切りにすると、切り口の形と大きさは必ず底面とまったく同じ（円）になります。', { mode: 'mc' });
    },
    function () { // T02 垂直底面沿軸線縱切圓柱得長方形
      return H.mkQ(1, '円柱を【底面に垂直に】たてにまっすぐ1回切ると、切り口はどんな形になりますか？',
        '長方形（または正方形）', ['円', '三角形', '台形'],
        '円柱の底面に垂直にたて切りすると、切り口は向かい合う辺が等しく4つの角が直角の長方形になります（高さと切り口の幅が等しい場合は正方形になります）。', { mode: 'mc' });
    },
    function () { // T03 平行底面橫切角柱（五角柱 / 六角柱）
      var p = H.pick([['三角柱', '三角形'], ['五角形プリズム', '五角形'], ['六角柱', '六角形']]);
      return H.mkQ(1, '1つの' + p[0] + 'を底面に平行に横に切ったとき、切り口の形と大きさはどうなりますか？',
        '底面と同じ大きさの' + p[1], ['底面より小さい' + p[1], '長方形', '円'],
        '角柱は上から下まで太さが同じなので、底面に平行に横に切ると必ず底面と合同な' + p[1] + '。', { mode: 'mc' });
    },
    function () { // T04 平行底面橫切圓錐／角錐（越近頂點越小！）
      var p = H.pick([['円すい', '円'], ['正方形ピラミッド', '四角形'], ['三角形のピラミッド', '三角形']]);
      return H.mkQ(1, '1つの' + p[0] + 'を底面に平行に横に切ったとき、切り口はどんな形になりますか？大きさは底面と比べてどうですか？',
        '形は底面と同じ' + p[1] + 'ですが、面積は底面より小さいです',
        ['底面と大きさがまったく同じ' + p[1], '底面より大きい' + p[1], '長方形'],
        'すい体は上に向かって細くなるので、底面に平行に横に切ると形は同じですが、頂点に近づくほど切り口は小さくなります！', { mode: 'mc' });
    },
    function () { // T05 切球體（任何角度必得圓形！）
      return H.mkQ(1, '中がつまった球をどの向きからでもまっすぐ切ったとき、切り口は必ずどんな形になりますか？',
        '円', ['だ円', '半円形', '三角形'],
        '球のまっすぐな切り口はいつでも円になり、球の中心を通る切り口の面積が最大になります。', { mode: 'mc' });
    },
    function () { // T06 圓柱展開圖的組成（2 圓 + 1 長方形，附圖）
      var d = H.pick([7, 10, 14]), h = H.pick([8, 10, 12]);
      return H.mkQ(1, '図はある円柱の展開図です。側面を開いた長方形の「横の長さ」は、円柱の底面の何にあたりますか？',
        '底面の円周', ['底面の直径', '底面の半径', '円柱の高さ'],
        '側面の長方形を丸めると、長方形の横の長さが底面の円のまわりをちょうど1周するため、底面の円周（πd）と等しくなります。',
        { mode: 'mc', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T07 計算圓柱展開圖側面長方形的長（附圖）
      var d = H.pick([7, 10, 14, 20]), h = H.pick([8, 12, 15]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var len = H.rd(d * pi, 2);
      return H.mkQ(1, '図のように、円柱の底面の直径は ' + d + ' cm、高さは ' + h + ' cm です。側面を高さにそって切り開いて平らにしたとき、この長方形の横の長さは何 cm ですか？（π = ' + piLbl + '）',
        H.fmt(len) + ' cm', [d + ' cm', (d * 2) + ' cm', H.fmt(H.rd(len * h, 1)) + ' cm'],
        '側面の長方形の横の長さ ＝ 底面の円周 ＝ ' + d + ' × ' + piLbl + ' = ' + H.fmt(len) + ' cm。',
        { mode: 'fill', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T08 計算圓柱側面積（招紙面積，附圖）
      var d = H.pick([7, 10, 14]), h = H.pick([6, 8, 10]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var sideA = H.rd(d * pi * h, 2);
      return H.mkQ(1, '円柱の形をしたジュースの缶の底面の直径は ' + d + ' cm、高さが ' + h + ' cm です。側面に重ならないようにラベルを1周ぐるりと貼るとき、ラベルの面積は何 cm² ですか？（π = ' + piLbl + '）',
        H.fmt(sideA) + ' cm²', [H.fmt(H.rd(d * pi, 2)) + ' cm²', (d * h) + ' cm²', H.fmt(H.rd(sideA * 2, 2)) + ' cm²'],
        '側面積 ＝ 底面の円周 × 高さ ＝ ' + d + ' × ' + piLbl + ' × ' + h + ' = ' + H.fmt(sideA) + ' cm²。',
        { mode: 'word', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T09 垂直底面經過圓錐頂點縱切得等腰三角形
      return H.mkQ(1, 'まっすぐ立てた円すいを頂点から底面の中心に向かって垂直に下に切ったとき、切り口はどんな図形になりますか？',
        '二等辺三角形', ['円', '長方形', '台形'],
        '頂点を通って円すいを垂直にたて切りすると、左右の斜めの辺の長さが等しく、底辺が直径となるため、必ず二等辺三角形になります。', { mode: 'mc' });
    },
    function () { // T10 圓柱體的側面展開成正方形時（高 = 底面圓周）
      var d = H.pick([7, 10, 14]);
      var pi = d === 10 ? 3.14 : (22 / 7);
      var piLbl = d === 10 ? '3.14' : '22/7';
      var h = H.rd(d * pi, 2);
      return H.mkQ(1, 'ある円柱の底面の直径は ' + d + ' cm で、その側面を開くとちょうど【正方形】になりました。この円柱の高さは何 cm ですか？（π = ' + piLbl + '）',
        H.fmt(h) + ' cm', [d + ' cm', (d / 2) + ' cm', H.fmt(H.rd(h / 2, 2)) + ' cm'],
        '側面を開くと正方形になるということは、「高さ ＝ 底面の円周」＝ ' + d + ' × ' + piLbl + ' = ' + H.fmt(h) + ' cm。', { mode: 'fill' });
    },
    function () { // T11 圓錐展開圖組成（1 個扇形 ＋ 1 個圓形）
      return H.mkQ(1, '円すいを切り開いて平らにすると、その展開図はどの2つの平面図形でできていますか？',
        'おうぎ形 1つと円 1つ', ['三角形 1つと円 1つ', '長方形 1つと円 2つ', 'おうぎ形 2つ'],
        '円すいの曲面である側面を開くとおうぎ形になり、底面は円になります。', { mode: 'mc' });
    },
    function () { // T12 識別哪些立體橫切必得相同大小截面
      return H.mkQ(1, '次のうち、底面に平行にさまざまな高さで横に切ったとき、毎回できる切り口の【大きさがまったく同じ】になる立体はどれですか？',
        '六角柱', ['正方形ピラミッド', '円すい', '球'],
        'すべての柱体（角柱・円柱）は上下の太さが同じなので、底面に平行にどの高さで切っても切り口は合同になります。すい体や球は大きさが変わります。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 斜切圓柱體得「橢圓形」（不是圓形！）
      return H.mkQ(2, '円柱の形のハムを【斜めに】1回切ります（底面に平行ではなく、上下の底面にもかからないように切る）。このとき、切り口はどんな形になりますか？',
        'だ円', ['円', '長方形', '台形'],
        'よくあるひっかけ問題：底面に平行に円柱を切ると円になりますが、斜めに切ると必ずだ円になります！',
        { mode: 'mc', trap: '円柱を斜めに切るとだ円になる（円ではない）' });
    },
    function () { // T14 切正方體可切出三角形、正方形、長方形、梯形、五邊形、六邊形，但「切不出圓形／七邊形」！
      return H.mkQ(2, '立方体をまっすぐ1回切ったとき、次のうち【絶対にできない】切り口の形はどれですか？',
        '円（または七角形）', ['正三角形', '長方形', '六角形'],
        '立方体には 6 つの平らな面しかないので、1回で同時に切れるのは多くても 6 つの面（最大で六角形）までで、すべて直線になります。円や七角形は絶対にできません！',
        { mode: 'mc', trap: '立方体の切り口の辺の数は最大 6 本で、必ず直線になる' });
    },
    function () { // T15 判斷哪張長方形紙＋圓片能摺成圓柱（檢查長 ≈ πd！）
      return H.mkQ(2, '長方形の厚紙1枚と円2枚を、重なりやすき間がないように組み合わせて円柱を作ります。円の直径が 10 cm のとき、長方形の厚紙はどの辺の長さのものを選べばよいですか？（π = 3.14 とします）',
        '横 31.4 cm × たて 15 cm',
        ['横 10 cm × たて 15 cm', '横 20 cm × たて 10 cm', '横 78.5 cm × たて 10 cm'],
        '長方形の1辺は、ちょうど円周 10 × 3.14 = 31.4 cm と等しくなければなりません（78.5 は面積、10 は直径のひっかけです！）。',
        { mode: 'mc', trap: '円柱の展開図の確認：横 = πd' });
    },
    function () { // T16 把長方體切成兩段後「表面積增加 2 個截面」！
      var w = H.pick([6, 8, 10]), h = H.pick([4, 5, 6]), L = H.pick([15, 20]);
      var inc = 2 * w * h;
      return H.mkQ(2, '長さ ' + L + ' cm、横が ' + w + ' cm、高さが ' + h + ' cm の直方体の木のぼうを、長さに垂直に横に切って 2 本に分けると、全体の表面積は何 cm² 【増えますか】？',
        inc + ' cm²', [(w * h) + ' cm²', (L * w * 2) + ' cm²', '0 cm²'],
        '1回切るごとに「新しい切り口が 2 つ」ふえます！切り口の面積 = ' + w + ' × ' + h + ' = ' + (w * h) + ' cm² なので、増える面積は 2 × ' + (w * h) + ' = ' + inc + ' cm² です（長さ ' + L + ' cm は計算に関係ないひっかけの情報です）。',
        { mode: 'fill', trap: '1回切ると切り口 2 つ分の面積が増える' });
    },
    function () { // T17 圓柱體「橫切」變 3 段（切 2 刀，增加 4 個底面！）
      var r = 7; // 底面積 = 154 cm²
      return H.mkQ(2, '底面の半径が 7 cm の円柱の丸太を横に切って【3 本】の短い円柱に分けました。全体の表面積はもとの丸太より何 cm² 増えましたか？（π = 22/7 とします）',
        '616 cm²', ['308 cm²', '462 cm²', '154 cm²'],
        '二重のひっかけ！3 本に分けるには「2 回」切る必要があり、1回ごとに円が 2 つ増えるので、合わせて底面 4 つ分増えます：4 × (22/7 × 7 × 7) = 4 × 154 = 616 cm²！',
        { mode: 'word', trap: '3 本に切る = 2 回切る = 切り口 4 つ増加' });
    },
    function () { // T18 斜切圓錐體（不過頂點且不平行底面）vs 切四角錐
      return H.mkQ(2, '円柱の形のケーキの底面の半径は 10 cm、高さは 12 cm です。底面に垂直で、円の中心を通るようにたてに1回切ると、切り口（長方形）の面積は何 cm² ですか？',
        '240 cm²', ['120 cm²', '314 cm²', '628 cm²'],
        '問題文のひっかけ！円の中心を通ってたてに切ると、長方形の横の長さは「直径」の 20 cm（半径の 10 cm ではありません！）、高さ 12 cm なので、切り口の面積 = 20 × 12 = 240 cm² です！',
        { mode: 'fill', trap: '円の中心を通ってたて切りした円柱の切り口の幅 = 直径（2r）' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓柱展開圖求「總表面積」（側面積 ＋ 2 個圓底，附圖）
      var r = 7, d = 14, h = H.pick([6, 10, 12]);
      var side = 44 * h, tops = 154 * 2, tot = side + tops;
      return H.mkQ(3, '図のように、ふた付きの円柱のブリキ缶の底面の直径は 14 cm、高さは ' + h + ' cm です。この缶を作るのにブリキ板は全部で何 cm² 必要ですか？（π = 22/7 とします）',
        tot + ' cm²', [side + ' cm²', (side + 154) + ' cm²', (tot + 154) + ' cm²'],
        '側面積 ＝ 14 × 22/7 × ' + h + ' = ' + side + ' cm²、上下2つの底面 ＝ 2 × (22/7 × 7²) = 308 cm² なので、表面積 ＝ ' + tot + ' cm²。',
        { mode: 'word', svg: H.SVG.cylinderNet(d, h), trap: '円柱の表面積 = 側面積 + 底面積 × 2' });
    },
    function () { // T20 無蓋圓柱形筆筒表面積（只計 1 個圓底！）
      var r = 5, d = 10, h = H.pick([10, 12, 15]);
      var side = H.rd(3.14 * d * h, 1), base = 78.5, tot = H.rd(side + base, 1);
      return H.mkQ(3, H.pick(H.NAMES) + '厚紙で【ふたのない】円柱のペン立てを作ります。底面の直径 10 cm、高さ ' + h + ' cm のとき、厚紙は少なくとも何 cm² 必要ですか？（π = 3.14 とします）',
        H.fmt(tot) + ' cm²', [H.fmt(H.rd(side + 2 * base, 1)) + ' cm²', H.fmt(side) + ' cm²', H.fmt(H.rd(base * h, 1)) + ' cm²'],
        '「ふたがない」ので底面は 1 つだけ数えます！側面積 ＝ 31.4 × ' + h + ' = ' + H.fmt(side) + ' cm² に、底面 1 つ分 78.5 cm² をたすと ＝ ' + H.fmt(tot) + ' cm²。',
        { mode: 'word', trap: 'ふたのない円柱は底面積を 1 つ分だけたす' });
    }
  ];

  // =========================================================================
  // 14. MATH-P6-14-ROTSYM：對稱進階與旋轉對稱（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-14-ROTSYM'] = [
    function () { // T01 正方形旋轉對稱折數（4 折）
      return H.mkQ(1, '正方形を中心のまわりに1回転（360°）させるとき、もとの図形と何回ぴったり重なりますか（何回回転対称ですか）？',
        '4 回', ['2 回', '1 回', '8 回'],
        '正方形は 90° 回転するごとにもとの図形と重なります：360° ÷ 90° = 4 回回転対称です。', { mode: 'fill' });
    },
    function () { // T02 長方形（非正方形）旋轉對稱折數（2 折）與軸對稱（2 條）
      return H.mkQ(1, 'たてと横の長さが等しくない長方形には、対称の軸が何本ありますか？また、何回回転対称な図形ですか？',
        '対称の軸 2 本、2 回回転対称',
        ['対称の軸 4 本、4 回回転対称', '対称の軸 2 本、4 回回転対称', '対称の軸 4 本、2 回回転対称'],
        '長方形（正方形ではないもの）の対角線は対称の軸ではありません！対称の軸は 2 本だけで、180° 回転するごとに重なるため、2 回回転対称です。', { mode: 'mc' });
    },
    function () { // T03 正 N 邊形對稱軸與旋轉對稱折數均為 N
      var p = H.pick([['正三角形', 3], ['正五角形', 5], ['正六角形', 6], ['正八角形', 8]]);
      return H.mkQ(1, p[0] + 'は何回回転対称な図形ですか？また、対称の軸は何本ありますか？',
        p[1] + ' 回回転対称、' + p[1] + ' 本の対称の軸',
        [p[1] + ' 回回転対称、' + (p[1] * 2) + ' 本の対称の軸', '2 回回転対称、' + p[1] + ' 本の対称の軸', '1 回、' + p[1] + ' 本の対称の軸'],
        '正 n 角形には必ず n 本の対称の軸があり、n 回回転対称になります（最小の回転角 = 360° ÷ n）。', { mode: 'mc' });
    },
    function () { // T04 最小旋轉重合角度計算（360° ÷ n）
      var n = H.pick([3, 4, 5, 6, 8]);
      var ang = 360 / n;
      return H.mkQ(1, '1つの ' + n + ' 回回転対称な図形を、回転の中心のまわりに時計回りに最小で何度回転させると、最初にもとの図形と重なりますか？',
        ang + '°', [(180 / n) + '°', (ang * 2) + '°', '360°'],
        '重なる最小の角 ＝ 360° ÷ 回転対称の回数 ＝ 360° ÷ ' + n + ' = ' + ang + '°。', { mode: 'fill' });
    },
    function () { // T05 已知最小重合角反求折數
      var ang = H.pick([45, 60, 72, 90, 120, 180]);
      var fold = 360 / ang;
      return H.mkQ(1, 'かざぐるまのもようを中心のまわりに時計回りに ' + ang + '° 回転させるごとにもとの形とぴったり重なります。この図形は何回回転対称ですか？',
        fold + ' 回', [(180 / ang) + ' 回', (fold * 2) + ' 回', ang + ' 回'],
        '回数 ＝ 360° ÷ ' + ang + '° = ' + fold + ' 回です。', { mode: 'fill' });
    },
    function () { // T06 菱形（非正方形）對稱性
      return H.mkQ(1, '4つの角が直角ではない「ひし形」について、その対称の性質は次のうちどれですか？',
        '対称の軸 2 本、2 回回転対称',
        ['対称の軸 4 本、4 回回転対称', '対称の軸 0 本、2 回回転対称', '対称の軸 2 本、回転対称ではない'],
        'ひし形の2本の対角線がそのまま2本の対称の軸になり、180° 回転すると重なるため、2 回回転対称です。', { mode: 'mc' });
    },
    function () { // T07 英文字母「既有軸對稱又有旋轉對稱」（H, I, O, X）
      var good = H.pick(['H', 'I', 'X', 'O']);
      return H.mkQ(1, '次のアルファベットの大文字のうち、線対称な図形と回転対称な図形の【両方】にあてはまるものはどれですか？',
        good, ['A', 'M', 'S'],
        'A・M は線対称のみ、S は 2 回回転対称のみで、' + good + ' は線対称と 2 回（O は無数回）の回転対称の両方をそなえています。', { mode: 'mc' });
    },
    function () { // T08 英文字母「只有旋轉對稱，沒有軸對稱」（N, S, Z）
      var good = H.pick(['N', 'S', 'Z']);
      return H.mkQ(1, '次のアルファベットの大文字のうち、【回転対称はあるが、対称の軸がない】ものはどれですか？',
        good, ['H', 'T', 'B'],
        good + ' は 180° 回転させると元の文字と重なりますが（2 回回転対称）、どのように折っても両側がぴったり重なりません（対称の軸は 0 本）！', { mode: 'mc' });
    },
    function () { // T09 等腰梯形對稱性（1 條對稱軸，非旋轉對稱！）
      return H.mkQ(1, '「等脚台形」の対称の性質について、正しいものは次のうちどれですか？',
        '対称の軸が 1 本あり、回転対称な図形ではない',
        ['対称の軸が 2 本あり、2 回回転対称である', '対称の軸はなく、2 回回転対称である', '対称の軸が 1 本あり、2 回回転対称である'],
        '等脚台形は上底と下底の真ん中を結ぶ直線で折るとぴったり重なりますが（対称の軸 1 本）、180° 回転させると上下が逆になるため、回転対称ではありません。', { mode: 'mc' });
    },
    function () { // T10 圓形的旋轉對稱與軸對稱
      return H.mkQ(1, '円には対称の軸が何本ありますか？',
        '無数本', ['4本', '2本', '360 本'],
        '円の中心を通る直線はすべて円の対称の軸になるため、無数にあります。', { mode: 'mc' });
    },
    function () { // T11 識別「沒有旋轉對稱」的圖形（等腰三角形 / 半圓 / 箭頭）
      var bad = H.pick(['二等辺三角形（正三角形ではない）', '半円', '等脚台形', '正五角星の角を 1 つ切り取った形']);
      return H.mkQ(1, '次の平面図形のうち、回転対称な図形【ではない】ものはどれですか？',
        bad, ['平行四辺形', '正六角形', '長方形'],
        bad + ' は 360° まわして初めて元の図形と重なる（1 回だけ）ため、定義により回転対称な図形にはなりません。', { mode: 'mc' });
    },
    function () { // T12 香港洋紫荊區徽（5 瓣旋轉對稱）
      return H.mkQ(1, '香港特別行政区章のバウヒニア（洋紫荊）の模様は、形と大きさがまったく同じ 5 枚の花びらが時計回りに並んでいます。これは何回回転対称な図形ですか？また、対称の軸はありますか？',
        '5 回回転対称、対称の軸は 0 本',
        ['5 回回転対称、対称の軸は 5 本', '1 回回転対称、対称の軸は 5 本', '10 回回転対称、対称の軸は 5 本'],
        '同じ向きに曲がった 5 枚の花びらは 72° 回すごとに 1 回重なりますが（5 回回転対称）、花びらがすべて同じ向きに曲がっているため、折っても重なりません（対称の軸は 0 本）！', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 平行四邊形必考陷阱（0 條對稱軸，但有 2 折旋轉對稱！）
      return H.mkQ(2, '4 つの辺の長さが同じではなく、4 つの角も直角ではないふつうの「平行四辺形」について、対称の軸の本数と回転対称の回数はそれぞれいくつですか？',
        '対称の軸 0 本、2 回回転対称',
        ['対称の軸 2 本、2 回回転対称', '対称の軸 2 本、回転対称ではない', '対称の軸は 0 本、回転対称はない'],
        'テストで最もひっかかりやすい図形の落とし穴！ふつうの平行四辺形は「対称の軸がまったくない」（折っても重ならない）ですが、180° 回転させると重なります（2 回回転対称）！',
        { mode: 'mc', trap: '平行四辺形：線対称 0 本・2 回回転対称' });
    },
    function () { // T14 旋轉 360° 才重合一次「不算」旋轉對稱！
      return H.mkQ(2, H.pick(H.NAMES) + 'さんは「どんな図形も 1 周 360° まわせば元の位置にもどるから、すべての図形は回転対称な図形だ」と言っています。この考えは正しいですか？',
        '正しくない。回転対称な図形は 1 周まわる間に【少なくとも 2 回】重ならなければならない',
        ['正しい。どの図形も少なくとも 1 回回転対称である', '正しくない。対称の軸がないと回転対称とはいえない', '正しい。面積が変わらなければ回転対称である'],
        '算数の定義：図形を 1 つの点のまわりに 1 周（360°）回転させる間に、元の図形と【2 回以上】重なるものを回転対称な図形といいます。',
        { mode: 'mc', trap: '回転対称の定義：1 周で重なる回数 >= 2 回' });
    },
    function () { // T15 兩條對稱軸的圖形（長方形）切記對角線不是對稱軸！
      return H.mkQ(2, 'たて 10 cm、横 6 cm の長方形を 1 本の対角線にそって折ると、左右の部分はぴったり重なりますか？また、この対角線は対称の軸ですか？',
        'ぴったり重ならず、対角線は長方形の対称の軸【ではない】',
        ['2 つの三角形が合同なので、ぴったり重なる', 'ぴったり重なり、長方形には対称の軸が 4 本ある', '長方形には対称の軸がないので、重ならない'],
        '対角線は長方形を 2 つの合同な三角形に分けますが、折ると頂点がずれて重なりません！対角線が対称の軸になるのは正方形だけです。',
        { mode: 'mc', trap: '長方形の対角線は対称の軸ではない' });
    },
    function () { // T16 集合包容定義陷阱（正方形與長方形均屬平行四邊形！）
      return H.mkQ(2, '香港の小学校の四角形の分類と対称性について、【正しい】ものは次のうちどれですか？',
        'すべての正方形は特別な長方形やひし形であり、4 回回転対称な図形でもある',
        ['すべての平行四辺形には対称の軸がない', 'すべての二等辺三角形には対称の軸が 1 本しかない', '長方形は平行四辺形ではない'],
        '香港の包含関係の定義によると、正方形は平行四辺形に含まれ（対称の軸 4 本）、正三角形は二等辺三角形に含まれます（対称の軸 3 本）。したがって最初の選択肢だけが完全に正しいです！',
        { mode: 'mc', trap: '香港の図形の包含関係の定義' });
    },
    function () { // T17 數字時鐘鏡像 / 倒轉讀數（2 折旋轉對稱數字 0, 1, 6/9, 8）
      var code = H.pick(['808', '181', '609', '986', '818']);
      return H.mkQ(2, '次のデジタル時計の数字カードのうち、180° 上下逆さまに回転させても、元の数字とまったく同じように読める（2 回回転対称の）ものはどれですか？',
        code, ['828', '151', '639'],
        '0・1・8 は 180° 回しても変わらず、6 と 9 は 180° 回すと入れ替わるため、 ' + code + ' は 180° 逆さまにしてもそのまま ' + code + '！',
        { mode: 'mc', trap: '180° 回転対称の数字の見分け方' });
    },
    function () { // T18 風車／車輪塗色破壞對稱（本來 4 折，塗紅 1 格變不對稱或 2 折！）
      return H.mkQ(2, '白い 4 マスの正方形（もとは 4 回回転対称）の向かい合う角の 2 マスを黒くぬり、残りの 2 マスを白のままにします。色をぬった後の模様は何回回転対称になりますか？',
        '2 回', ['4 回', '回転対称ではない', '3 回'],
        '向かい合う 2 マスを黒くぬると、90° まわしたときに白と黒が入れ替わって重ならず、180° まわして初めて重なるため、4 回から 2 回になります！',
        { mode: 'mc', trap: '色ぬりによる回転対称の回数の変化' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 組合圖案最小公倍／公因折數（內層 4 折 + 外層 6 折 -> gcd(4,6) = 2 折！）
      return H.mkQ(3, 'あるバッジは、内側が正方形（4 回回転対称）、外側が同じ中心の正六角形（6 回回転対称）になっています。バッジ全体では何回回転対称な図形ですか？',
        '2 回', ['4 回', '6 回', '12 回'],
        '図形全体の内側と外側が同時に重なるには、回数は 4 と 6 の最大公約数（2 回）になります（180° ごとに同時に重なります）！',
        { mode: 'mc', trap: '二重の同心図形の回数 = 最大公約数' });
    },
    function () { // T20 補最少格子使其成為 2 折旋轉對稱（空間推理）
      return H.mkQ(3, '3×3 のマス目で、左上（1行目1列目）と真上（1行目2列目）の合計 2 マスが黒くぬられています。全体を「2 回回転対称（点対称）」の模様にするには、あと少なくとも何マス黒くぬる必要がありますか？',
        '2 マス（右下と真下）', ['1 マス（真ん中のマス）', '3 マス', '4 マス'],
        '2 回回転対称にするには、それぞれの黒いマスに対して中心 (2,2) から 180° 反対側のマスも黒くぬる必要があります。(1,1)→(3,3)、(1,2)→(3,2) なので、あと少なくとも 2 マスぬります！',
        { mode: 'mc', trap: '3×3 マス目の点対称ペア' });
    }
  ];

  // =========================================================================
  // 15. MATH-P6-15-AVERAGE：平均數（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-15-AVERAGE'] = [
    function () { // T01 基本 4 個數求平均數
      var avg = H.ri(72, 92);
      var a = avg - 4, b = avg + 6, c = avg - 2, d = avg;
      return H.mkQ(1, H.pick(H.NAMES) + 'さんの 4 回の算数の小テストの点数はそれぞれ ' + a + ' 点、' + b + ' 点、' + c + ' 点と ' + d + ' 点でした。平均点は何点ですか？',
        avg + ' 分', [(avg + 2) + ' 分', (avg - 2) + ' 分', (a + b + c + d) + ' 分'],
        '平均 ＝ 合計 ÷ 個数 ＝ (' + a + ' + ' + b + ' + ' + c + ' + ' + d + ') ÷ 4 = ' + avg + ' 分です。', { mode: 'fill' });
    },
    function () { // T02 5 個數求平均數（小數結果）
      var base = H.ri(14, 30);
      var arr = [base, base + 2, base - 1, base + 3, base - 1]; // sum = 5*base + 3 -> avg = base + 0.6
      var ans = H.rd(arr.reduce(function (s, x) { return s + x; }, 0) / 5, 1);
      return H.mkQ(1, 'ある書店で、月曜日から金曜日までに児童雑誌がそれぞれ ' + arr.join('、') + ' 冊売れました。この 5 日間の 1 日あたりの平均販売数は何冊ですか？',
        H.fmt(ans) + ' 冊', [base + ' 冊', H.fmt(ans + 1) + ' 冊', String(arr.reduce(function (s, x) { return s + x; }, 0)) + ' 冊'],
        '合計 ' + arr.reduce(function (s, x) { return s + x; }, 0) + ' ÷ 5 = ' + H.fmt(ans) + ' 冊。', { mode: 'fill' });
    },
    function () { // T03 已知平均數和項數求總和
      var n = H.ri(4, 7), avg = H.ri(65, 88), tot = n * avg;
      return H.mkQ(1, n + ' 人の平均体重は ' + avg + ' kg（または平均点 ' + avg + ' 点）のとき、この ' + n + ' 人の合計はいくつですか？',
        String(tot), [String(tot + avg), String(Math.round(avg / n)), String(tot - avg)],
        '合計 ＝ 平均 × 個数 ＝ ' + avg + ' × ' + n + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T04 已知平均數逆求其中 1 個未知項（4 項）
      var avg = H.ri(78, 90);
      var s1 = avg - 5, s2 = avg + 3, s3 = avg - 4;
      var s4 = avg * 4 - s1 - s2 - s3;
      return H.mkQ(1, H.pick(H.NAMES) + '国語・英語・算数・社会の 4 教科のテストの平均点は ' + avg + ' 点で、国語が ' + s1 + ' 点、英語が ' + s2 + ' 点、社会が ' + s3 + ' 点のとき、算数は何点ですか？',
        s4 + ' 分', [(s4 - 4) + ' 分', (s4 + 4) + ' 分', avg + ' 分'],
        '4 教科の合計点 ＝ ' + avg + ' × 4 = ' + (avg * 4) + ' 点、算数 ＝ ' + (avg * 4) + ' − ' + s1 + ' − ' + s2 + ' − ' + s3 + ' = ' + s4 + ' 分です。', { mode: 'word' });
    },
    function () { // T05 已知前 3 次平均，求第 4 次要考幾分才能達目標平均
      var curAvg = H.ri(76, 84), targetAvg = curAvg + 3;
      var need = targetAvg * 4 - curAvg * 3;
      return H.mkQ(1, H.pick(H.NAMES) + 'さんのこれまでの 3 回の漢字テストの平均点は ' + curAvg + ' 点です。4 回の平均点を ' + targetAvg + ' 点まで上げるには、4 回目の漢字テストで何点取る必要がありますか？',
        need + ' 分', [(targetAvg + 3) + ' 分', (need - 3) + ' 分', (targetAvg * 2 - curAvg) + ' 分'],
        '4 回の目標合計点 ＝ ' + targetAvg + ' × 4 = ' + (targetAvg * 4) + '；4 回目に必要な点数 ＝ ' + (targetAvg * 4) + ' − ' + (curAvg * 3) + ' = ' + need + ' 分です。', { mode: 'word' });
    },
    function () { // T06 合併兩組求整體加權平均數
      var n1 = 3, a1 = 80, n2 = 2, a2 = 90;
      var ans = (n1 * a1 + n2 * a2) / (n1 + n2); // 84
      return H.mkQ(1, 'A 組の 3 人は平均 80 円、B 組の 2 人は平均 90 円を募金しました。この 5 人全員の 1 人あたりの平均募金額は何円ですか？',
        ans + ' ユアン', ['85 円', '82 円', '86 円'],
        '募金の合計 ＝ 3 × 80 + 2 × 90 = 420 円、全体の平均 ＝ 420 ÷ 5 = 84 円（(80 + 90) ÷ 2 = 85 円としてはいけません！）。', { mode: 'mc' });
    },
    function () { // T07 平均數範圍性質判斷（必介乎最大與最小之間）
      return H.mkQ(1, '5 人の身長はそれぞれ 138 cm から 156 cm の間にあります。この 5 人の平均身長として【あり得る】ものは次のうちどれですか？',
        '147 cm', ['135 cm', '158 cm', '138 cm 以下'],
        '平均は必ずそのデータの最小値と最大値の間（138 cm から 156 cm の間）になります。', { mode: 'mc' });
    },
    function () { // T08 表格／星期平均消費（隱藏數量：一星期 = 7 天）
      var tot = H.pick([140, 175, 210, 245, 280]);
      var avg = tot / 7;
      return H.mkQ(1, H.pick(H.NAMES) + '【1 週間】で交通費を合計 ' + tot + ' 円使いました。1 日あたりの平均交通費は何円ですか？',
        avg + ' ユアン', [H.fmt(H.rd(tot / 5, 1)) + ' ユアン', (avg + 5) + ' ユアン', (avg - 5) + ' ユアン'],
        'かくされた数「1 週間 = 7 日」：' + tot + ' ÷ 7 = ' + avg + ' 円（まちがえて 5 日でわらないこと）。', { mode: 'fill' });
    },
    function () { // T09 加入一個新數後的平均數
      var n = 4, avg = H.ri(18, 28), add = avg + 5 * 2;
      var newAvg = (n * avg + add) / (n + 1);
      return H.mkQ(1, '4 つの数の平均は ' + avg + 'です。ここにもう 1 つの数 ' + add + ' を加えると、この 5 つの数の新しい平均はいくつになりますか？',
        H.fmt(newAvg), [H.fmt((avg + add) / 2), H.fmt(avg + 1), H.fmt(newAvg + 2)],
        '新しい合計 ＝ ' + avg + ' × 4 + ' + add + ' = ' + (n * avg + add) + '；新しい平均 ＝ ÷ 5 = ' + H.fmt(newAvg) + '。', { mode: 'fill' });
    },
    function () { // T10 移走一個最高分後的平均數
      var n = 5, avg = 82, top = 98;
      var newAvg = (n * avg - top) / (n - 1); // (410-98)/4 = 78
      return H.mkQ(1, '5 人の審査員がつけた演技の平均点は 82 点でした。最高点の 98 点を除くと、残りの 4 人の審査員の平均点は何点ですか？',
        newAvg + ' 分', ['80 点', '79 点', '86 点'],
        '5 人の合計点 410 − 98 = 312 点、残りの 4 人の平均 ＝ 312 ÷ 4 = 78 点。', { mode: 'fill' });
    },
    function () { // T11 移多補少思維（概念選擇）
      var a = H.ri(14, 24), b = a + 8;
      return H.mkQ(1, 'かご A には ' + b + ' 個のりんご、かご B には ' + a + ' 個のりんごが入っています。かご A からかご B へりんごを何個移すと、両方のかごのりんごの数がちょうど同じ（平均の数）になりますか？',
        '4', ['8つ', '2 枚', '6'],
        'ちがいは 8 個なので、その半分（8 ÷ 2 = 4 個）を移すと、どちらも ' + (a + 4) + ' 個！', { mode: 'mc' });
    },
    function () { // T12 小數平均數（重量／升）
      var a = 1.4, b = 1.8, c = 2.2;
      return H.mkQ(1, '3 本のジュースのかさはそれぞれ 1.4 L、1.8 L、2.2 L です。1 本あたりの平均は何 L ですか？',
        '1.8 L', ['1.6 L', '2.0 L', '5.4 L'],
        '(1.4 + 1.8 + 2.2) ÷ 3 = 5.4 ÷ 3 = 1.8 L。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 「含 0 分」必須計入分母！（全港第一平均數陷阱！）
      var n1 = H.pick([12, 16, 20]), n2 = H.pick([18, 22, 26]), n3 = H.pick([20, 24, 28]);
      var sum = n1 + n2 + n3;
      while (sum % 4 !== 0) { n3 += 1; sum = n1 + n2 + n3; }
      var ans = sum / 4;
      var wrong = H.fmt(H.rd(sum / 3, 1));
      return H.mkQ(2, H.pick(H.NAMES) + '月曜日から木曜日までのなわとびの回数の記録は、' + n1 + ' 回、0 回（休み）、' + n2 + ' 回、' + n3 + ' 回でした。この【4 日間】の 1 日あたりの平均回数は何回ですか？',
        ans + ' 回', [wrong + ' 回', (ans + 4) + ' 回', sum + ' 回'],
        '香港の進学試験で最大の落とし穴！「0」も有効なデータなので、3 ではなく 4（4 日間）でわらなければなりません！(' + n1 + ' + 0 + ' + n2 + ' + ' + n3 + ') ÷ 4 = ' + ans + ' 回。',
        { mode: 'mc', trap: '平均に「0」が含まれるときも個数に入れる' });
    },
    function () { // T14 「缺席不計」vs「0 分計入」對比辨析！
      var a = 80, b = 86, c = 92; // 3 人平均 86（缺席 1 人不計）
      return H.mkQ(2, '4 人のグループがテストを受けますが、そのうち 1 人が病気のため【欠席】し、残りの 3 人の点数は 80 点、86 点、92 点でした。テストを受けた人の平均点は何点ですか？',
        '86 点', ['64.5 点', '84 点', '88 点'],
        '病気で欠席した人は分母に入れません！参加した3人だけでわります：(80 + 86 + 92) ÷ 3 = 86点（「0点」と「欠席でデータなし」を区別しましょう）。',
        { mode: 'mc', trap: '「欠席でデータなし」と「0点」の区別' });
    },
    function () { // T15 兩組人數不等的加權平均陷阱（不可直接平均兩個平均數！）
      var boys = 20, bAvg = 75, girls = 30, gAvg = 85;
      var ans = (boys * bAvg + girls * gAvg) / (boys + girls); // (1500+2550)/50 = 81
      return H.mkQ(2, '6年生は男子が20人（算数の平均75点）、女子が30人（算数の平均85点）います。学年全体の算数の平均点は何点ですか？',
        ans + ' 分', ['80 点', '82点', '79 点'],
        '人数が違うので (75+85)÷2 = 80 と計算してはいけません！合計点 = 20×75 + 30×85 = 4050点、学年全体の平均 = 4050 ÷ 50 = 81点です。',
        { mode: 'word', trap: '人数が異なる平均では2つの平均のまんなかの値をとってはいけない' });
    },
    function () { // T16 隱藏人數（「主角和 3 位朋友」共 4 人！）
      var nm = H.pick(H.NAMES), avg = H.ri(36, 52), sum = avg * 4;
      return H.mkQ(2, nm + 'と友だち3人でお金を出し合って ' + sum + ' 円の誕生日プレゼントを買うとき、1人あたり何円払いますか？',
        avg + ' ユアン', [H.fmt(H.rd(sum / 3, 1)) + ' ユアン', (avg - 4) + ' ユアン', (avg + 6) + ' ユアン'],
        '隠れた人数のわな：' + nm + 'と友だち3人で合計4人です！1人あたり = ' + sum + ' ÷ 4 = ' + avg + ' 円（まちがえて3でわらないようにしましょう）。',
        { mode: 'fill', trap: '隠れた人数：本人と友だちN人 = N+1人' });
    },
    function () { // T17 抄錯一個數後的正確平均數（差值 ÷ 項數）
      var n = 5, wrongAvg = 78, diff = 15; // 89 誤抄成 74（少計了 15）-> 正確平均 78 + 15/5 = 81
      return H.mkQ(2, '先生が5人のテストの平均点を計算すると78点でしたが、見直したところ1人の89点を74点と書きまちがえていたことがわかりました。直したあとの5人の正しい平均点は何点ですか？',
        '81点', ['75点', '93点', '80 点'],
        '89 − 74 = 15点少なく計算していたので、5人で分けると1人あたり 15 ÷ 5 = 3点ふえます。正しい平均 = 78 + 3 = 81点！',
        { mode: 'word', trap: 'データの書きまちがいを直して平均を求める' });
    },
    function () { // T18 未知數同時出現在平均數算式中（含兩個相等未知數）
      var avg = 24, a = 18, b = 22; // 4 個數平均 24 -> 總和 96 -> 餘下兩相同數各 (96-40)/2 = 28
      return H.mkQ(2, '4つの数の平均は24です。そのうち2つの数は18と22で、残りの2つの数は等しいとき、この等しい2つの数はそれぞれいくつですか？',
        '28', ['56', '24', '26'],
        '4つの数の合計 = 24 × 4 = 96；残りの2つの数の和 = 96 − 18 − 22 = 56；それぞれの数 = 56 ÷ 2 = 28です。',
        { mode: 'fill', trap: '残りの等しい2つの未知数を求める' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 比賽「去掉 1 個最高分和 1 個最低分」反推餘下平均
      var scores = [94, 88, 86, 84, 72];
      var trimAvg = (88 + 86 + 84) / 3; // 86
      return H.mkQ(3, '朗読コンクールで5人の審査員がそれぞれ94、88、86、84、72点をつけました。ルールにより最高点1つと最低点1つを除いて最終の平均点を計算するとき、選手の最終得点は何点ですか？',
        trimAvg + ' 分', ['84.8点', '85点', '87点'],
        '最高点の94と最低点の72を除くと残りは3つの点数になります：(88 + 86 + 84) ÷ 3 = 86点（分母が3になることに注意）。',
        { mode: 'word', trap: '最高値と最低値を除いたら分母から2を引く' });
    },
    function () { // T20 兩組重疊一項（前 3 數平均 + 後 3 數平均 − 5 數總和 ＝ 中間第 3 數！）
      // 5 數：10, 14, 18, 22, 26 -> 全平均 18(總90)；前3平均14(總42)；後3平均22(總66)；42+66-90 = 18!
      var mid = H.pick([16, 18, 20, 24]);
      var tot5 = mid * 5, sumF3 = (mid - 4) * 3, sumL3 = (mid + 4) * 3;
      return H.mkQ(3, '5つの数の平均は ' + mid + '、そのうち最初の3つの数の平均は ' + (mid - 4) + '、最後の3つの数の平均は ' + (mid + 4) + 'です。まん中（3番目）の数はいくつですか？',
        String(mid), [String(mid - 4), String(mid + 4), String(mid * 2)],
        '発展問題：最初の3つの数の合計（' + sumF3 + '）＋ 最後の3つの数の合計（' + sumL3 + '）では、まん中の数をちょうど1回多くたしています！まん中の数 = ' + sumF3 + ' + ' + sumL3 + ' − ' + tot5 + ' = ' + mid + '。',
        { mode: 'word', trap: '重なりを使った逆算（最初の3数の和 + 最後の3数の和 − 5数の和）' });
    }
  ];

  // =========================================================================
  // 16. MATH-P6-16-LINEDESC：折線圖（20 種題型，全附動態 SVG 折線圖！）
  // =========================================================================
  B.P6['MATH-P6-16-LINEDESC'] = [
    function () { // T01 讀出最高值與月份
      var labs = ['1月', '2月', '3月', '4月', '5月'];
      var vals = [20, 35, 30, 50, 40];
      return H.mkQ(1, '下の折れ線グラフを見て、どの月の売上が【最も多い】ですか？また、全部で何個売れましたか？',
        '4月、50個', ['5月、40個', '2月、35個', '4月、45個'],
        '折れ線グラフの最も高い点は4月にあり、たて軸の値は50個です。',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '売上(個)', 60, 10) });
    },
    function () { // T02 讀出最低值
      var labs = ['月曜日', '火曜日', '水曜日', '木曜日', '金曜日'];
      var vals = [26, 22, 18, 24, 28];
      return H.mkQ(1, '下の折れ線グラフはある週の5日間の気温を記録したものです。どの日の気温が【最も低い】ですか？',
        '水曜日（18°C）', ['火曜日（22°C）', '木曜日（24°C）', '金曜日（28°C）'],
        '最も低い点は水曜日で、気温は18°Cです。',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '気温(°C)', 32, 8) });
    },
    function () { // T03 求兩點相差（增幅）
      var labs = ['3月', '4月', '5月', '6月', '7月'];
      var v1 = H.pick([15, 20]), v2 = v1 + H.pick([20, 25, 30]);
      var vals = [v1, v1 + 10, v1 + 5, v2, v2 - 5];
      return H.mkQ(1, '下の折れ線グラフを見て、6月の貸出数は3月より何冊【多い】ですか？',
        (v2 - v1) + ' 冊', [v2 + ' 冊', (v2 + v1) + ' 冊', (v2 - v1 - 5) + ' 冊'],
        '6月 ' + v2 + ' 冊 − 3月 ' + v1 + ' 冊 = 増えたのは ' + (v2 - v1) + ' 冊。',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, '貸出数(冊)', 60, 15) });
    },
    function () { // T04 找出「升幅最大（最陡峭上升）」的時段
      var labs = ['9時', '10時', '11時', '12時', '13時'];
      var vals = [10, 15, 45, 50, 40];
      return H.mkQ(1, '下のショッピングモールの人出を表す折れ線グラフを見て、どの時間帯の人出が【最も急にふえましたか】（線のかたむきが最も急ですか）？',
        '10時から11時', ['9時から10時', '11時から12時', '12時から13時'],
        '10時から11時にかけて15から45へ急上昇（30増加）しており、線のかたむきが最も急です！',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '人数(百人)', 60, 15) });
    },
    function () { // T05 找出「跌幅最大」的時段
      var labs = ['7月', '8月', '9月', '10月', '11月'];
      var vals = [55, 50, 20, 25, 15];
      return H.mkQ(1, '下のアイスクリームの売上の折れ線グラフを見て、となり合うどの2か月の間で売上が【最も大きく減りましたか】？',
        '8月から9月', ['7月から8月', '9月から10月', '10月から11月'],
        '8月から9月にかけて50から20へ急減（30減少）しており、減少量が最大です。',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '売上(箱)', 60, 15) });
    },
    function () { // T06 讀出「保持不變（水平線段）」的時段
      var labs = ['第1週', '第2週', '第3週', '第4週', '第5週'];
      var vals = [20, 30, 30, 45, 50];
      return H.mkQ(1, '下の植物の高さの折れ線グラフを見て、植物の高さが【変わらない】のはどの期間ですか？',
        '第2週から第3週', ['第1週から第2週', '第3週から第4週', '第4週から第5週'],
        '折れ線グラフの水平な線は値に変化がないことを表します（第2週と第3週はともに30 cmです）。',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '高さ(cm)', 60, 15) });
    },
    function () { // T07 求五個月總和
      var labs = ['1月', '2月', '3月', '4月', '5月'];
      var vals = [10, 20, 15, 25, 30];
      return H.mkQ(1, '下の折れ線グラフを見て、1月から5月までに全部で傘は何本売れましたか？',
        '100本', ['90本', '110本', '20本'],
        '合計 = 10 + 20 + 15 + 25 + 30 = 100本です。',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, '売上(本)', 40, 10) });
    },
    function () { // T08 結合折線圖求 5 個月平均數
      var labs = ['1月', '2月', '3月', '4月', '5月'];
      var vals = [12, 18, 20, 24, 26]; // sum 100, avg 20
      return H.mkQ(1, '下の折れ線グラフを見て、この5か月間の1か月あたりの平均売上は何個ですか？',
        '20個', ['100個', '22個', '18個'],
        '合計は 12 + 18 + 20 + 24 + 26 = 100個；平均 = 100 ÷ 5 = 20個です。',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, '売上(個)', 32, 8) });
    },
    function () { // T09 整體趨勢描述（上升 / 下降 / 先升後降）
      var labs = ['2021', '2022', '2023', '2024', '2025'];
      var vals = [15, 25, 35, 42, 55];
      return H.mkQ(1, '下の電子書籍の貸出数の折れ線グラフを見て、2021年から2025年の全体の変化の傾向はどうなっていますか？',
        '増え続けている', ['減り続けている', '増えてから減っている', '変わらない'],
        '値が毎年増加しており（15→25→35→42→55）、はっきりとした増加傾向が見られます。',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '貸出数(千冊)', 60, 15) });
    },
    function () { // T10 折線圖的中間值估計（線性內插！）
      var labs = ['8時', '10時', '12時', '14時'];
      var vals = [20, 30, 34, 28];
      return H.mkQ(1, '下の気温の折れ線グラフを見て、午前「9時」（8時と10時のちょうどまん中）の気温はおよそ何°Cと予想できますか？',
        '25°C', ['20°C', '30°C', '22°C'],
        '8時が20°C、10時が30°Cなので、線分のちょうどまん中（9時）はおよそ (20 + 30) ÷ 2 = 25°Cと予想できます。',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, '気温(°C)', 40, 10) });
    },
    function () { // T11 最高與最低相差（極差）
      var labs = ['一つ', '二つ', '三つ', '四', '五'];
      var vals = [18, 42, 30, 54, 36];
      return H.mkQ(1, '下の折れ線グラフを見て、この5日間の最高記録と最低記録の差はいくつですか？',
        '36', ['54', '18', '24'],
        '最高54 − 最低18 = 差は36です。',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, '人数', 60, 15) });
    },
    function () { // T12 判斷折線圖的適用用途
      return H.mkQ(1, '折れ線グラフはどのような統計データを表すのに最も適していますか？',
        '時間の経過にともなうデータの変化のようす',
        ['全体に対するそれぞれの部分の割合', 'クラスごとの好きな果物の種類の比較', '学校全体の男女の人数の比較'],
        '折れ線グラフの最大の特長は、連続する時間の中での増加・減少や変化の速さ（かたむき）をわかりやすく示せることです。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 結合百分率計算（某月比上月增加了百分之幾！）
      var labs = ['1月', '2月', '3月', '4月'];
      var vals = [40, 50, 45, 60];
      return H.mkQ(2, '下の折れ線グラフを見て、2月の売上は1月より【何%増えましたか】？',
        '25%', ['10%', '20%', '125%'],
        '増えた割合 = (50 − 40) ÷ 40 × 100% = 25%（10個多いからといって10%とまちがえたり、50を分母にしたりしないようにしましょう！）。',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '売上(個)', 60, 15), trap: '折れ線グラフ＋増えた割合を求める（もとの値を分母にする）' });
    },
    function () { // T14 縱軸單位是「（千人）」忘記乘 1000！（香港考卷最陰險陷阱！）
      var labs = ['3月', '4月', '5月', '6月'];
      var vals = [12, 18, 25, 20];
      return H.mkQ(2, '下の展覧会の入場者数の折れ線グラフを見て（たて軸の単位が「千人」であることに注意）、5月の入場者数は何人ですか？',
        '25000人', ['25 人', '2500人', '250人'],
        'たて軸の見出しに「(千人)」と書かれているので、目盛りの25は 25 × 1000 = 25000人を表します！単位のかっこを見落とすと失点します。',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '人数(千人)', 30, 10), trap: 'たて軸の単位倍率「(千人)」のわな' });
    },
    function () { // T15 問「由 3 月至 6 月淨上升」vs「最高點」混淆
      var labs = ['3月', '4月', '5月', '6月'];
      var vals = [20, 45, 50, 35];
      return H.mkQ(2, '下の折れ線グラフを見て、6月は3月と比べて売上が差し引き何個増えましたか？',
        '15個', ['30 件', '35 件', '50 件'],
        '問題をよく読み、6月（35）と3月（20）だけを比べます：35 − 20 = 15 件（途中の5月の最高値 50 はひっかけです）。',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, '売上(個)', 60, 15), trap: '途中の極値を無視して最初と最後の月だけを比べる' });
    },
    function () { // T16 估計折線圖「某兩個數值之間首次超過 X 的時間」
      var labs = ['10時', '11時', '12時', '13時'];
      var vals = [20, 30, 50, 40];
      return H.mkQ(2, '下の折れ線グラフによると、水温は11時の 30°C から12時の 50°C まで一定の割合で上がっています。およそ何時に 40°C になりますか。',
        '11時30分', ['11時15分', '11時45分', '12時30分'],
        '40°C はちょうど 30°C と 50°C のまん中なので、11時と12時のちょうどまん中 ＝ 11時30分 になります。',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '水温(°C)', 60, 15), trap: '縦軸の中間の値から横軸の時刻を逆算する' });
    },
    function () { // T17 橫軸不是連續時間卻畫折線圖（辨錯題！）
      return H.mkQ(2, H.pick(H.NAMES) + '「りんご、オレンジ、バナナ、すいか」の4種類の果物の売上を折れ線グラフで表したところ、先生に「この表し方は適切ではない」と言われました。なぜですか。',
        '果物の種類は別々の項目であり、時間による連続した変化ではないため、棒グラフを使うべきです',
        ['果物の売上は数字で表せないため', '折れ線グラフには3項目までしかかけないため', '売上を表すには必ず円グラフを使わなければならないため'],
        '折れ線グラフは順序のある連続したデータ（年・月・時刻など）にのみ適しています。独立した項目の比較には棒グラフを使います。',
        { mode: 'mc', trap: '項目別データに折れ線グラフを誤用しない' });
    },
    function () { // T18 折線圖求「佔五個月總銷量的百分之幾」
      var labs = ['1月', '2月', '3月', '4月', '5月'];
      var vals = [15, 25, 20, 10, 30]; // sum 100
      return H.mkQ(2, '下の折れ線グラフによると、2月の売上はこの5か月間の【合計売上】の何％ですか。',
        '25%', ['20%', '30%', '15%'],
        '5か月間の合計売上 ＝ 15 + 25 + 20 + 10 + 30 = 100 件；2月の割合は 25 ÷ 100 × 100% = 25% です。',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, '売上(個)', 40, 10), trap: '折れ線グラフから合計に対する割合（百分率）を求める' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 折線圖＋預測下一月（依穩定升幅推算）
      var labs = ['1月', '2月', '3月', '4月'];
      var vals = [16, 24, 32, 40];
      return H.mkQ(3, '下の折れ線グラフは、あるお店の最初の4か月間のエコバッグの売上を表しています。毎月同じ増え方で上がり続けると、6月の売上は何個になると考えられますか。',
        '56 個', ['48 個', '50 個', '64 個'],
        '毎月 8 個ずつ増えています！問題が【6月】を聞いていることに注意（5月の 48 個ではありません）：5月が 48 個 → 6月は 48 + 8 = 56 個です！',
        { mode: 'word', svg: H.SVG.lineGraph(labs, vals, '売上(個)', 48, 12), trap: '1か月飛ばしの予測（5月ではなく6月を問う）' });
    },
    function () { // T20 折線圖＋已知全年/六個月平均反推缺漏月份
      var labs = ['1月', '2月', '3月', '4月'];
      var vals = [30, 40, 35, 45]; // 4月總150；若5個月平均38 -> 總190 -> 5月 = 40
      return H.mkQ(3, '下の折れ線グラフは、1月から4月までの貯金額（単位：円）を記録したものです。1月から5月までの【5か月間の平均貯金額】が 38 円のとき、5月はいくら貯金すればよいですか。',
        '40 円', ['38 円', '45 円', '35 円'],
        '5か月間の合計貯金額 ＝ 38 × 5 = 190 円；最初の4か月間の合計は 30 + 40 + 35 + 45 = 150 円；5月 ＝ 190 − 150 = 40 円です。',
        { mode: 'word', svg: H.SVG.lineGraph(labs, vals, '貯金(円)', 50, 10), trap: '折れ線グラフと平均の複合逆算' });
    }
  ];

  // =========================================================================
  // 17. MATH-P6-17-PIECHART：圓形圖（20 種題型，附精確動態 SVG 圓形圖！）
  // =========================================================================
  B.P6['MATH-P6-17-PIECHART'] = [
    function () { // T01 圓形圖求缺少的百分率（100% − 其餘，附圖）
      var a = 35, b = 25, c = 15, x = 100 - a - b - c; // 25%
      return H.mkQ(1, '下の円グラフは、6年生の好きなスポーツの割合を表しています。「バドミントン」が好きな児童は学年全体の何％ですか。',
        x + '%', ['20%', '30%', '75%'],
        '円グラフ全体は 100% なので、バドミントン ＝ 100% − 35% − 25% − 15% = 25% です。',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'フットボール', val: a, txt: a + '%' }, { name: 'バスケットボール', val: b, txt: b + '%' }, { name: '水泳', val: c, txt: c + '%' }, { name: 'バドミントン', val: x, txt: '？%' }]) });
    },
    function () { // T02 已知總人數求某扇形人數（附圖）
      var tot = H.pick([200, 300, 400]);
      var p1 = 40, p2 = 25, p3 = 20, p4 = 15;
      var ans = (tot * p2) / 100;
      return H.mkQ(1, '下の円グラフは ' + tot + ' 人の児童の通学方法を表しています。「バス」で通学している人は何人ですか。',
        ans + ' 人', [(tot * p1 / 100) + ' 人', p2 + ' 人', (ans + 20) + ' 人'],
        'バスは 25% なので、' + tot + ' × 25% = ' + ans + ' 人。',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: '歩き', val: p1, txt: '40%' }, { name: 'バス', val: p2, txt: '25%' }, { name: '電車', val: p3, txt: '20%' }, { name: 'スクールバス', val: p4, txt: '15%' }]) });
    },
    function () { // T03 百分率化圓心角度數（360° × pct%）
      var pct = H.pick([10, 15, 20, 25, 30, 35, 40]);
      var deg = Math.round(360 * pct / 100);
      return H.mkQ(1, '円グラフで、全体の ' + pct + '% を表すおうぎ形の中心角は何度ですか。',
        deg + '°', [(180 * pct / 100) + '°', pct + '°', (360 - deg) + '°'],
        '中心角 ＝ 360° × ' + pct + '% = ' + deg + '°。', { mode: 'fill' });
    },
    function () { // T04 圓心角度數化百分率（deg ÷ 360° × 100%）
      var pair = H.pick([[36, 10], [54, 15], [72, 20], [90, 25], [108, 30], [144, 40], [180, 50]]);
      return H.mkQ(1, '円グラフで、ある項目のおうぎ形の中心角が ' + pair[0] + '° のとき、この項目は全体の何％ですか。',
        pair[1] + '%', [pair[0] + '%', (100 - pair[1]) + '%', (pair[1] * 2) + '%'],
        pair[0] + '° ÷ 360° × 100% = ' + pair[1] + '%。', { mode: 'fill' });
    },
    function () { // T05 圓心角形式圓形圖求未知角（360° − 其餘，附圖）
      var a = 120, b = 90, c = 60, x = 360 - a - b - c; // 90°
      return H.mkQ(1, '下の円グラフは、図書室の本の割合を中心角で表したものです。「まんが」のおうぎ形の中心角は何度ですか。',
        x + '°', ['60°', '120°', '100°'],
        '中心角の合計は 360° なので、360° − 120° − 90° − 60° = 90° です。',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: '物語', val: a, txt: '120°' }, { name: '科学', val: b, txt: '90°' }, { name: '歴史', val: c, txt: '60°' }, { name: 'まんが', val: x, txt: '？°' }]) });
    },
    function () { // T06 已知某扇形為直角（90° = 25% = 1/4）求數量
      var tot = H.pick([80, 120, 160, 240, 320]);
      var ans = tot / 4;
      return H.mkQ(1, '全部で ' + tot + ' 人の児童のクラブ活動を表す円グラフで、「絵画クラブ」のおうぎ形の中心角がちょうど直角（90°）のとき、絵画クラブに参加している人は何人ですか。',
        ans + ' 人', [(tot / 2) + ' 人', '90 人', (ans + 10) + ' 人'],
        '90° ÷ 360° = 1/4（25%）なので、 ' + tot + ' × 1/4 = ' + ans + ' 人。', { mode: 'fill' });
    },
    function () { // T07 兩項目相差人數（附圖）
      var tot = H.pick([200, 400]);
      var diff = (tot * (45 - 20)) / 100;
      return H.mkQ(1, '下の円グラフは ' + tot + ' 人の客が選んだ飲み物を表しています。「ミルクティー」を選んだ人は「コーヒー」を選んだ人より何人多いですか。',
        diff + ' 人', ['25 人', (tot * 0.45) + ' 人', (tot * 0.65) + ' 人'],
        '2つの差は 45% − 20% = 25%、人数の差 ＝ ' + tot + ' × 25% = ' + diff + ' 人。',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'ミルクティー', val: 45, txt: '45%' }, { name: 'レモンティー', val: 25, txt: '25%' }, { name: 'コーヒー', val: 20, txt: '20%' }, { name: 'その他', val: 10, txt: '10%' }]) });
    },
    function () { // T08 分數型圓形圖（1/2, 1/4, 1/8...，約至最簡）
      return H.mkQ(1, '1つの円グラフが3つの部分に分かれています。Aが 1/2、Bが 1/3、Cが残りの部分を表すとき、Cは円グラフ全体の何分のいくつですか。（最も簡単な分数に約分して答えましょう）',
        '1/6', ['1/5', '2/5', '1/4'],
        '1 − 1/2 − 1/3 = 6/6 − 3/6 − 2/6 = 1/6。', { mode: 'fill' });
    },
    function () { // T09 已知圓心角與總數求該項數量（例如 72° / 360° = 1/5）
      var deg = H.pick([72, 108, 144]);
      var tot = H.pick([100, 150, 200]);
      var ans = (tot * deg) / 360;
      return H.mkQ(1, '全部で ' + tot + ' 件のアンケートの円グラフで、「とても満足」の中心角が ' + deg + '° のとき、「とても満足」を選んだのは何件ですか。',
        ans + ' 件', [deg + ' 件', (tot - ans) + ' 件', (ans * 2) + ' 件'],
        tot + ' × (' + deg + '° ÷ 360°) = ' + ans + ' 件です。', { mode: 'fill' });
    },
    function () { // T10 已知各類別真實數量求某類圓心角（繪製圓形圖前置步驟）
      var a = 15, b = 25, c = 20; // tot = 60 -> a: 90°, b: 150°, c: 120°
      return H.mkQ(1, 'ばら 15 鉢、チューリップ 25 鉢、きく 20 鉢の合計 60 鉢の花を円グラフに表すとき、「チューリップ」のおうぎ形の中心角は何度にすればよいですか。',
        '150°', ['90°', '120°', '25°'],
        '(25 ÷ 60) × 360° = 150°。', { mode: 'fill' });
    },
    function () { // T11 兩項合共佔幾分之幾
      return H.mkQ(1, '円グラフで、物語の本が 35%、まんがの本が 25% を占めています。この2種類の本を合わせると、全体の何分のいくつになりますか。（最も簡単な分数に約分して答えましょう）',
        '3/5', ['60/100', '2/5', '3/4'],
        '35% + 25% = 60% = 60/100 = 3/5。', { mode: 'fill' });
    },
    function () { // T12 圓形圖最適用用途
      return H.mkQ(1, '円グラフの最も主な役割は何を表すことですか。',
        '全体に対する各部分の割合（百分率や分数）',
        ['毎日の気温の変化のようす', '一人ひとりの身長の数値を正確に示すこと', '2つの異なる学校の全校生徒数を比べること'],
        '円グラフは円全体を 100% として表すため、各項目の占める割合が一目で分かります。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 已知某扇形實際人數，反推全級【總人數】！（附圖）
      var p = 25, part = H.pick([45, 60, 75]);
      var tot = (part * 100) / p;
      return H.mkQ(2, '下の円グラフによると、「地下鉄」で通学している児童は ' + part + ' 人います。学年全体の児童は何人ですか。',
        tot + ' 人', [(part * 3) + ' 人', H.fmt(part * 0.25) + ' 人', (tot + part) + ' 人'],
        '全体の人数を逆算します：地下鉄の 25% が ' + part + ' 人にあたるので、全体の人数 ＝ ' + part + ' ÷ 25% = ' + tot + ' 人です！',
        { mode: 'word', svg: H.SVG.pieChart([{ name: '歩き', val: 40, txt: '40%' }, { name: '電車', val: 25, txt: '25%' }, { name: 'バス', val: 20, txt: '20%' }, { name: 'スクールバス', val: 15, txt: '15%' }]), trap: '1つのおうぎ形から全体を逆算する' });
    },
    function () { // T14 已知「A 比 B 多 X 人」，反推總人數！（名校必考！）
      var diff = H.pick([20, 30, 40]); // 45% - 25% = 20% -> tot = diff / 0.2
      var tot = diff * 5;
      return H.mkQ(2, '下の円グラフで、「物語の本」（45%）を選んだ児童は「科学の本」（25%）を選んだ児童より ' + diff + ' 人多いです。アンケートに答えた児童は全部で何人ですか。',
        tot + ' 人', [(diff * 4) + ' 人', (diff * 2) + ' 人', (tot / 2) + ' 人'],
        '百分率の差 ＝ 45% − 25% = 20% が ' + diff + ' 人にあたるので、全体の人数 ＝ ' + diff + ' ÷ 20% = ' + tot + ' 人です！',
        { mode: 'word', svg: H.SVG.pieChart([{ name: '物語の本', val: 45, txt: '45%' }, { name: '科学の本', val: 25, txt: '25%' }, { name: 'まんが', val: 20, txt: '20%' }, { name: 'その他', val: 10, txt: '10%' }]), trap: '2つのおうぎ形の人数の差から全体を逆算する' });
    },
    function () { // T15 陷阱：兩個不同總數的圓形圖「不可直接用百分率比真實人數」！
      return H.mkQ(2, 'A校の円グラフでは女子が 60%、B校の円グラフでは女子が 50% です。' + H.pick(H.NAMES) + 'さんは「A校の女子の人数は必ずB校より多い」と言い切りました。この考えは正しいですか。',
        '正しくない。A校とB校のそれぞれの全校人数が分からないから',
        ['正しい。60% は 50% より大きいから', '正しい。円グラフの面積が同じだから', '正しくない。B校の女子の方が必ず多い'],
        '定番のひっかけ問題です！A校の全校人数が 100 人（女子 60 人）、B校の全校人数が 500 人（女子 250 人）なら、B校の女子の方が多くなります！全体の数が分からなければ実際の人数は比べられません。',
        { mode: 'mc', trap: '全体数が不明な円グラフの割合で実数は比べられない' });
    },
    function () { // T16 半圓（50% = 180°）內含兩項，隱藏條件 50%！
      var p = H.pick([18, 22, 28, 32]), other = 50 - p;
      return H.mkQ(2, '円グラフが1本の直径で上下2つの半円に二等分されています。上の半円はすべて「食費」（50%）、下の半円は「交通費（' + p + '%）」と「貯金」の2つに分かれています。「貯金」は全体の何％ですか。',
        other + '%', [(100 - p) + '%', (p + 50) + '%', (other + 10) + '%'],
        '直径で円を二等分するので下の半円は 50% です。よって貯金 ＝ 50% − ' + p + '% = ' + other + '%。',
        { mode: 'fill', trap: '直径による二等分で 50% の条件が隠れている' });
    },
    function () { // T17 混用「分數＋百分率＋圓心角」三種標示求最後一塊！
      // 1/4 (25%) + 35% + 72° (20%) = 80% -> 餘下 20%
      return H.mkQ(2, '1つの円グラフに4つの部分があります。Aが 1/4、Bが 35%、Cの中心角が 72°、Dが残りの部分です。Dは全体の何％ですか。',
        '20%', ['25%', '18%', '30%'],
        'すべて百分率にそろえます：Aは 1/4 = 25%、Cは 72° ÷ 360° = 20%；よってD ＝ 100% − 25% − 35% − 20% = 20% です！',
        { mode: 'mc', trap: '分数・百分率・中心角が混ざった表記を統一して換算する' });
    },
    function () { // T18 已知某項人數求「另一項」人數（不問總數直接跨項求！）
      var pA = 20, pB = 35, cntA = H.pick([24, 36, 48]);
      var cntB = (cntA / pA) * pB;
      return H.mkQ(2, '円グラフで、「水泳」は 20%、「球技」は 35% を占めています。「水泳」を選んだ人が ' + cntA + ' 人のとき、「球技」を選んだ人は何人ですか。',
        cntB + ' 人', [(cntA * 5) + ' 人', (cntA + 15) + ' 人', (cntB + 10) + ' 人'],
        'まず全体の人数を求めると ' + cntA + ' ÷ 20% = ' + (cntA * 5) + ' 人です。次に球技は ' + (cntA * 5) + ' × 35% = ' + cntB + ' 人。',
        { mode: 'word', trap: 'おうぎ形Aからおうぎ形Bの人数を求める' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓形圖「支出分配」＋ 已知月薪求儲蓄金額及圓心角
      var salary = H.pick([20000, 24000, 30000]);
      var rent = 40, food = 30, misc = 15, save = 15;
      var saveAmt = (salary * save) / 100;
      return H.mkQ(3, 'お父さんの月給は ' + salary + ' 円で、支出の円グラフでは家賃が 40%、食費が 30%、雑費が 15%、残りはすべて貯金です。お父さんは毎月何円貯金していますか。また、貯金のおうぎ形の中心角は何度ですか。',
        saveAmt + ' 円、54°', [(saveAmt * 2) + ' 円、108°', saveAmt + ' 円、15°', (salary * 0.25) + ' 円、90°'],
        '貯金は 100% − 40% − 30% − 15% = 15% なので、貯金額 ＝ ' + salary + ' × 15% = ' + saveAmt + ' 円、中心角 ＝ 360° × 15% = 54° です。',
        { mode: 'word', trap: '金額と中心角の両方を問う' });
    },
    function () { // T20 兩校圓形圖各自給總人數，比較真實人數差距！
      var aTot = 400, aPct = 35; // 140
      var bTot = 500, bPct = 30; // 150 -> 乙校反多 10 人！
      return H.mkQ(3, 'A校の児童は全部で 400 人で、円グラフによるとめがねをかけている児童は 35% です。B校は全部で 500 人で、めがねをかけている児童は 30% です。どちらの学校の方がめがねをかけている児童が多いですか。また、何人多いですか。',
        'B校の方が多く、10 人多い', ['A校の方が多く、5 人多い', 'A校の方が多く、20 人多い', '両校とも同じ人数'],
        'A校：400 × 35% = 140 人；B校：500 × 30% = 150 人；B校は割合が低いものの全体の人数が多いため、実際は 10 人多くなります！',
        { mode: 'word', trap: '2つの円グラフの全体数から実際の人数を比較する' });
    }
  ];

  // =========================================================================
  // 18. MATH-P6-18-STATMIS：統計圖的選用與誤導性統計圖辨析（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-18-STATMIS'] = [
    function () { // T01 縱軸不從 0 開始造成的視覺誇大（附誤導性動態 SVG 圖！）
      return H.mkQ(1, '下の売上の棒グラフを見ると、ブランドAがブランドBよりずっと高く見えますが、このグラフにはどのような【誤解を招く点】がありますか。',
        '縦軸が 0 から始まっておらず（90 から始まっており）、2つの差が誇張されている',
        ['数字のラベルが書かれていない', '棒の色があざやかすぎる', '横軸の項目が少なすぎる'],
        '縦軸が 90 から始まっているため、98 と 92（実際の差は 6 だけ）が見た目上 4 倍も違ってみえます！',
        { mode: 'mc', svg: H.SVG.misleadingBar(['ブランドA', 'ブランドB', 'ブランドC'], [98, 92, 95], 90, 100, '満足度') });
    },
    function () { // T02 選用統計圖：比較 5 個班級籌款總額 → 棒形圖
      return H.mkQ(1, '学校で6年A組からE組までの5つのクラスのチャリティー募金の合計額を比べたいとき、どのグラフを選ぶのが最も適切ですか。',
        '棒グラフ', ['折れ線グラフ', '円グラフ', '絵グラフ（正確な金額を表せない）'],
        '棒グラフは、別々の項目の数値の大きさを分かりやすく比べるのに最も適しています。', { mode: 'mc' });
    },
    function () { // T03 選用統計圖：顯示香港 1 至 12 月平均氣溫變化 → 折線圖
      return H.mkQ(1, '気象台が1月から12月までの1年間の平均気温の変化のようすを表す場合、どのグラフを使うのが最も適していますか？',
        '折れ線グラフ', ['円グラフ', '複式棒グラフ', '絵グラフ'],
        '時間の経過による上がり下がりの変化を表すには、折れ線グラフが最適です。', { mode: 'mc' });
    },
    function () { // T04 選用統計圖：展示家庭每月開支各項目所佔百分比 → 圓形圖
      return H.mkQ(1, 'お父さんは、家賃・食費・交通費・貯金が毎月の総収入に占める割合（%）をひと目で分かるようにしたいです。どのグラフを使うのが最も適していますか？',
        '円グラフ', ['折れ線グラフ', '絵グラフ', 'ヒストグラム（柱状グラフ）'],
        '円グラフは、全体（100%）に対する各部分の割合の分布を表すのに使います。', { mode: 'mc' });
    },
    function () { // T05 選用統計圖：同時比較五個年級「男生與女生」的人數 → 複合棒形圖
      return H.mkQ(1, '生活指導の先生が、1年生から6年生までの各学年で、クラブ活動に参加する「男子」と「女子」の人数を1つのグラフで比べたい場合、どのグラフが最も適していますか？',
        '複式棒グラフ', ['単式折れ線グラフ', '円グラフ', '単式絵グラフ'],
        '複式棒グラフは、各学年で男子と女子の2つのデータを並べて表せるため、グループどうしを比べやすくなります。', { mode: 'mc' });
    },
    function () { // T06 讀出誤導圖中的「真實差距」（不被視覺欺騙，附圖）
      var v1 = H.pick([108, 110]), v2 = H.pick([102, 104]);
      return H.mkQ(1, '下の縦軸が100から始まっている棒グラフを見て、A店とB店の実際の売上数の差はいくつですか？',
        (v1 - v2) + ' 着の', [v1 + ' 着の', ((v1 - v2) * 3) + ' 着の', '100個'],
        '棒の高さの差にだまされないで！実際の数値をそのまま読み取りましょう：' + v1 + ' − ' + v2 + ' = ' + (v1 - v2) + ' 個です。',
        { mode: 'fill', svg: H.SVG.misleadingBar(['A店', 'B店', 'C店'], [v1, v2, v2 + 2], 100, 112, '売上(個)') });
    },
    function () { // T07 象形圖圖案大小不一造成的誤導
      return H.mkQ(1, 'ある広告の絵グラフで、「自社の売上」を表す車の絵が「ライバル社」の2倍の大きさで描かれていますが、横には「車1台＝100台」としか書かれていません。この描き方にはどんな問題がありますか？',
        '絵の大きさがそろっておらず、見た目の面積で自社の売上を実際より大きく見せている',
        ['車1台が100台を表すのは大きすぎる', '横向きに並べるべきだ', '車の絵が複雑すぎる'],
        '絵グラフの絵はすべて同じ大きさでなければなりません。そうでないと、大きい絵のほうが数が多いと誤解させてしまいます。', { mode: 'mc' });
    },
    function () { // T08 3D 立體圓形圖的透視誤導
      return H.mkQ(1, '広告で円グラフを斜めにして立体（3D）のように描き、自社製品のおうぎ形を一番手前に配置しています。この描き方はどのような視覚的な誤解を与えますか？',
        '手前のおうぎ形が見た目上大きく見え、実際の割合より大きく感じさせる',
        ['百分率の合計が100%より大きくなる', '中心角が測れなくなる', '特に誤解は与えない'],
        '立体的な遠近法を使うと、手前にあるおうぎ形がより厚く、面積も大きく見えるため、広告で市場シェアを大きく見せるためによく使われます。', { mode: 'mc' });
    },
    function () { // T09 橫軸時間間距不均勻（例如：2015, 2020, 2021, 2022 等距排列）
      return H.mkQ(1, 'ある折れ線グラフの横軸に「2015年、2020年、2021年、2022年」が同じ間隔で書かれています。この目盛りの取り方にはどんな問題がありますか？',
        '横軸の時間の間隔が均等ではない（最初は5年間、その後は1年間）ため、変化の傾きがゆがんで見える',
        ['年数が少なすぎて折れ線グラフを描けない', '2022年から逆順に並べるべきだ', 'まったく正しく、問題はない'],
        '折れ線グラフの横軸は等しい時間間隔の目盛りで並べなければなりません。そうでないと、線の傾きが実際の増え方の速さを正しく表せません。', { mode: 'mc' });
    },
    function () { // T10 缺少圖例／標題／單位的統計圖缺陷
      return H.mkQ(1, 'ある複式棒グラフに青と赤の2種類の棒が描かれていますが、グラフ全体に「凡例（はんれい）」も縦軸の単位もありません。見る人はどんな問題にぶつかりますか？',
        '青と赤の棒がそれぞれ何の項目を表しているのか、またデータの実際の単位が何か分からない',
        ['どちらの棒が高いか判断できない', '棒の幅が必ず間違っている', '電卓が使えない'],
        '正しいグラフには、タイトル、軸のラベル（単位を含む）、および凡例（複式グラフの場合）が必要です。', { mode: 'mc' });
    },
    function () { // T11 數據非常大（例如萬人級）應設「一格代表大數」棒形圖
      return H.mkQ(1, '香港の主な5つの観光スポットの年間入場者数（12万人〜48万人）を表すのに、最も適しているのはどれですか？',
        '1目盛りが5万人または10万人の棒グラフ', ['1目盛りが1人の絵グラフ', '1目盛りが10人の棒グラフ', '目盛りのない円グラフ'],
        '数値が大きいときは、適切な目盛り（1目盛り＝5万人など）を使った棒グラフにするのがよいです。', { mode: 'mc' });
    },
    function () { // T12 縱軸刻度不均（0, 10, 20, 50, 100）
      return H.mkQ(1, 'ある棒グラフの縦軸に、下から上へ同じ間隔で「0、10、20、50、100」と目盛りが書かれています。このグラフのどこが間違っていますか？',
        '縦軸の1目盛りが表す数値がそろっていない（目盛りが均等でない）',
        ['縦軸は0から始めるべきではない', '最大の数値は50を超えてはいけない', '横軸に0が書かれていない'],
        'グラフの縦軸は、同じ幅の1目盛りごとに同じ数値を表さなければなりません（例：1目盛り＝20）。そうでないと、棒の長さの比が実際の値と合わなくなります。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 計算「視覺倍數」vs「真實倍數」拆穿誇大廣告！（附圖）
      return H.mkQ(2, '下の縦軸が80から始まっている棒グラフを見てみましょう。Aブランド（96点）の棒の高さはBブランド（84点）の【4倍】に見えますが、実際にはAブランドはBブランドより何%高いだけですか？（小数点以下を四捨五入して整数で答えましょう）',
        '約14%（実際には12点高いだけ）', ['300%（4倍）', '400%', '12%'],
        '見た目のワナ！棒の高さは16目盛り対4目盛りで4倍に見えますが、実際の数値は96点と84点なので、差の割合は (96 − 84) ÷ 84 × 100% ≈ 14.3% です！',
        { mode: 'mc', svg: H.SVG.misleadingBar(['ブランドA', 'ブランドB', 'ブランドC'], [96, 84, 88], 80, 100, '点数'), trap: '縦軸の省略：見た目の倍率と実際の増え方' });
    },
    function () { // T14 寬度變 2 倍、高度也變 2 倍的平面圖示 → 面積變 4 倍！（誇大陷阱）
      return H.mkQ(2, 'ある会社の今年の利益は去年の2倍でした。ポスターには、今年の利益を表すために、1辺の長さが去年の2倍の大きな正方形のイラストが描かれています。この絵は、面積で比べると利益の増え方を何倍に大きく見せていることになりますか？',
        '4倍', ['2倍', '3倍', '8倍'],
        '1辺の長さを2倍にすると、面積は 2 × 2 = 4倍になります！絵の数を増やすのではなく絵全体を大きく描くと、倍率が実際よりずっと大きく見えてしまいます。',
        { mode: 'mc', trap: '縦と横をどちらも2倍にすると面積は4倍になる' });
    },
    function () { // T15 兩幅折線圖「縱軸比例尺不同」並列比較（高頻名校陷阱！）
      return H.mkQ(2, '新聞にA店とB店の売上を示す折れ線グラフが並べて載っています。A店のグラフは縦軸1目盛りが10個、B店のグラフは縦軸1目盛りが100個で、2つのグラフの線の傾きは同じに見えます。どちらの店のほうが売上の伸びが速いですか？',
        'B店のほうがずっと速く伸びている（1目盛りがA店の10倍）',
        ['2つの店の伸びる速さはまったく同じ', 'A店のほうが伸びが速い', 'くらべられない'],
        '2つのグラフを比べるときは、まず縦軸の目盛りを確認しましょう！傾きが同じでも、1目盛り100個のB店の実際の増加量は、1目盛り10個のA店の10倍です！',
        { mode: 'mc', trap: '縦軸の目盛りが異なる2つのグラフは傾きをそのまま比べられない' });
    },
    function () { // T16 樣本偏頗／人數太少造成的統計誤導
      return H.mkQ(2, '新しい炭酸飲料の広告に「市民の80%がこの商品を一番好きだと回答！」と書かれていますが、小さい文字をよく読むと、質問したのは5人だけ（うち4人はその会社の社員）でした。この調査にはどんな大きな問題がありますか？',
        '調査した人数が少なすぎ、対象もかたよっているため、市民全体を代表していない',
        ['4 ÷ 5 は80%にならない', '結果を百分率で表すべきではない', '6人に質問すれば十分だった'],
        '4/5 = 80% という計算自体は正しくても、人数がわずか5人と少なすぎるうえ、自社の社員に聞いているため代表性がなく、典型的な誤解を招く統計です！',
        { mode: 'mc', trap: '少なすぎる人数とかたよった対象による誤解' });
    },
    function () { // T17 圓形圖百分率總和 ≠ 100%（複選題硬畫圓形圖！）
      return H.mkQ(2, '「複数回答可」の趣味アンケートで、読書60%、スポーツ55%、音楽45%（合計160%）という結果になりました。このデータを円グラフにしては【いけない】のはなぜですか？',
        '複数回答のため合計が100%を超えており、円グラフは全体の合計がちょうど100%でなければならないから',
        ['項目が4つより多くないから', '百分率は50%より大きくなってはいけないから', 'まずすべてを2で割るべきだから'],
        '円グラフは重なりがなく合計が100%になる単一回答のデータにのみ使えます。複数回答のデータには棒グラフを使いましょう！',
        { mode: 'mc', trap: '合計が100%を超える複数回答は円グラフにできない' });
    },
    function () { // T18 省略「波浪斷軸符號」與正確修正方法
      return H.mkQ(2, '縦軸が50から始まっていて誤解を与えやすい棒グラフを、【客観的で誤解のない】棒グラフに直すには、どのように修正するのが最も直接的ですか？',
        '縦軸を0から始めるように直し、均等な目盛りを使う',
        ['すべての棒を同じ色でぬる', '横軸と縦軸を入れかえる', '一番数値が小さい棒を消す'],
        '棒グラフで棒の長さが数値の割合を正しく表すためには、縦軸を0から始めて、1目盛りを均等にしなければなりません。',
        { mode: 'mc', trap: '縦軸が省略された誤解を招くグラフの直し方' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 實戰綜合：看誤導圖反駁廣告聲稱（附圖）
      return H.mkQ(3, 'ある学習塾が下の棒グラフを印刷し、「この教材を使って成績が3倍に急上昇！」と宣伝しています。グラフの実際の数値（使用前は82点、使用後は88点）をもとに、広告が誤解を与える理由を指摘し、実際には何点上がっただけかを求めましょう。',
        '縦軸が80から始まっており見た目の高さを誇張している。実際には6点（約7.3%）上がっただけ',
        ['縦軸の目盛りは完全に正しく、実際に3倍になった', '実際には24点上がった', '横軸の時間間隔が間違っており、実際には6点下がった'],
        '棒の高さが2目盛りから8目盛りになって4倍に見えますが、実は80から始めている視覚のトリックです。実際の伸びは 88 − 82 = 6点（6 ÷ 82 ≈ 7.3%）だけです。',
        { mode: 'word', svg: H.SVG.misleadingBar(['使用前', '使用後', '目標'], [82, 88, 90], 80, 92, '平均点'), trap: '実際のデータで広告の誇張を見抜く' });
    },
    function () { // T20 同時比較三種情境為每項配對最適合統計圖（全對才給分）
      return H.mkQ(3, '次の3つの調査について、それぞれ最も適したグラフの組み合わせを選びましょう（全問正解で得点）：(ア) 過去10年間の本校の卒業生数の変化；(イ) 今年の6年生が各地域の中学校へ進学する割合（%）；(ウ) 6年生の4クラスの男子・女子ごとの図書貸出数。',
        '(ア) 折れ線グラフ、(イ) 円グラフ、(ウ) 複式棒グラフ',
        ['(ア) 棒グラフ、(イ) 折れ線グラフ、(ウ) 円グラフ', '(ア) 円グラフ、(イ) 棒グラフ、(ウ) 折れ線グラフ', '(ア) 折れ線グラフ、(イ) 複式棒グラフ、(ウ) 円グラフ'],
        '時間による変化→折れ線グラフ；全体に対する割合（%）→円グラフ；クラスごとの男女2項目の比較→複式棒グラフ。',
        { mode: 'mc', trap: '3種類のグラフ総合マッチング（全問正解で得点）' });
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
  B["P6"] = B["P6"] || {};
  var ADDON = {"MATH-P6-01-DECDIV":[[1,"3.63 ÷ 1.1 = ?","3.3",[],"わられる数とわる数の両方を 10 倍して 36.3 ÷ 11 = 3.3 と計算します。 ｜ 採点ポイント：答えが正しければ正解。","fill","わる数を整数にするため小数点を同じ桁数だけ右に移す",null],[1,"0.07 ÷ 0.1 ÷ 0.1 = ?","7",[],"0.1 でわることは 10 をかけることと同じです。0.07 × 10 × 10 = 7。 ｜ 採点ポイント：0.1 をかける計算と混同して 0.0007 と誤答しやすいので注意（0 点）。","fill","0.1でわることは10をかけることと同じ",null],[1,"7.2 ÷ 0.09 × 2 = ?","160",[],"7.2 ÷ 0.09 = 720 ÷ 9 = 80、80 × 2 = 160。 ｜ 採点ポイント：答えが正しければ正解。","fill","小数第2位の数でわるときに0を補ってからかける",null],[1,"57 ÷ 0.13 × 5 × 0.13 = ?","285",[],"先に ÷ 0.13 と × 0.13 を打ち消し合うと、57 × 5 = 285 になります。 ｜ 採点ポイント：57 ÷ 0.13 をそのまま計算すると割り切れないため、工夫して打ち消すことが必須です。","fill","記号ごと順序を入れ替えて÷0.13と×0.13を打ち消す工夫",null],[1,"(2.37 + 2.73) × 7.77 = ?（答えは小数第 2 位までのがい数で求めなさい）","39.63",[],"2.37 + 2.73 = 5.1、5.1 × 7.77 = 39.627 ≈ 39.63。 ｜ 採点ポイント：小数第 3 位を四捨五入して小数第 2 位まで答えること。","fill","かっこの足し算を先に行い積を小数第2位まで四捨五入",null],[1,"次のうち、「15.97 ÷ 4.28」の値を見積もる（概算する）のに最も適した式はどれですか。","16 ÷ 4",["16 ÷ 5","15 ÷ 5","17 ÷ 4"],"15.97 は約 16、4.28 は約 4 で、16 は 4 で割り切れるため、16 ÷ 4 が最も適しています。 ｜ 採点ポイント：16 ÷ 4 を選べば正解。","mc","小数のわり算の見積もり（概算）",null],[1,"次のうち、計算の結果が 0.78 になる式はどれですか。","78 ÷ 100",["78 ÷ 0.1","78 ÷ 0.01","78 ÷ 10"],"78 ÷ 100 = 0.78 です。0.1 や 0.01 でわると、数は 780 や 7800 のように大きくなります。 ｜ 採点ポイント：78 ÷ 100 を選べば正解。","mc","100でわると小数点が左に2桁移る",null],[1,"お茶屋さんで茶葉 1.8 kg が 50.4 円で売られています。茶葉 1 kg あたりの平均の値段はいくらですか。","28 円",[],"1 kg あたりの値段：50.4 ÷ 1.8 = 504 ÷ 18 = 28（円）\n答え：茶葉 1 kg あたりの平均の値段は 28 円です。 ｜ 採点ポイント：式・単位・答えの文がそろっていること。","word","小数のわり算で1単位あたりの値段を求める",null],[1,"長さ 4.14 m のリボンを 0.23 m ずつ切ると、最大で ______ 本できます。","18",[],"4.14 ÷ 0.23 = 414 ÷ 23 = 18（本）。 ｜ 採点ポイント：答えが正しければ正解。","fill","小数のわり算の切り捨て（リボンの本数）",null],[1,"びん入り豆乳 1 本の定価は 39.8 円ですが、現在は特売で 1 本につき 7.5 円引きになっています。お母さんが 100 円を出して特売の豆乳を 2 本買うと、おつりはいくらですか。","35.4 円",[],"おつり：100 - (39.8 - 7.5) × 2 = 100 - 32.3 × 2 = 100 - 64.6 = 35.4（円）\n答え：おつりは 35.4 円です。 ｜ 採点ポイント：式の中でかっこを正しく使えていること。","word","値引きされた2本を買っておつりを求める",null],[2,"科学館へ行く児童の運賃は 1 人 4.7 円です。先生が 147.7 円を持っているとき、最大で ______ 人の児童が乗車でき、______ 円余ります。","31、2",[],"147.7 ÷ 4.7 = 1477 ÷ 47 = 31 あまり 20（あまりの小数点を戻して 10 でわると、実際のあまりは 2.0 円）。最大で 31 人が乗車でき、2 円余ります。 ｜ 採点ポイント：あまりを 1/10 にし忘れて 20 円と誤答しやすいので注意（0 点）。","fill","小数のわり算のあまりの位取り（最大人数とあまり）",null],[2,"みさきさんは今 155.3 円貯金していて、500 円の百科事典を買いたいと思っています。明日から毎日 8.5 円ずつ貯金すると、最低でも何日間貯金する必要がありますか。","41 日",[],"足りない金額：500 - 155.3 = 344.7（円）\n必要な日数：344.7 ÷ 8.5 ≈ 40.55（日）\n40 日ではまだ足りないため、最低でも 41 日間必要です。\n答え：最低でも 41 日間貯金する必要があります。 ｜ 採点ポイント：切り上げて 41 日とすること。40 日は減点。","word","小数のわり算の切り上げ（最低何日必要か）",null],[2,"ガラスびんに入ったカラービーズは、びんごと重さを量ると 1.4 kg ありました。ビーズの半分を取り出すと、残ったビーズとびんの合計の重さは 0.8 kg になりました。びんの中に「もともと」入っていたビーズの重さは ______ kg、空のガラスびんの重さは ______ kg です。","1.2、0.2",[],"取り出した半分のビーズの重さ = 1.4 - 0.8 = 0.6 kg。よって元のビーズは 0.6 × 2 = 1.2 kg、空のびんは 1.4 - 1.2 = 0.2 kg。 ｜ 採点ポイント：各空欄 1 点。","fill","容器込みの重さから半分減らして正味の重さを逆算",null],[2,"27.536 を最も簡単な帯分数（既約帯分数）に直しなさい：______","27 と 67/125",[],"0.536 = 536/1000。分子と分母を最大公約数 8 で約分すると 67/125 になるので、27 と 67/125 です。 ｜ 採点ポイント：約分しきれていない場合は減点。","fill","小数と分数の変換：小数第3位を最も簡単な帯分数に直す",null],[3,"宅配便の料金表は次の通りです。最初の 0.5 kg までは 16 円、その後は 0.1 kg 増えるごとに 4.50 円追加されます（0.1 kg に満たない重さも 0.1 kg として計算します）。田中さんが重さ 0.86 kg の小包を送るとき、送料は ______ 円です。","34",[],"最初の 0.5 kg を超える重さ = 0.86 - 0.5 = 0.36 kg。0.1 kg 未満も 0.1 kg とみなすため、0.36 kg は 0.4 kg（0.1 kg が 4 つ分）として計算します：16 + 4.5 × 4 = 16 + 18 = 34 円。 ｜ 採点ポイント：切り上げずに 3.6 つ分で 32.2 円とすると 0 点。頻出の段階料金問題。","fill","段階料金の切り上げ（0.1kg未満も0.1kgとして計算）",null],[3,"A 店ではマスクが 1 箱 120 円で「2 箱買うと 1 箱無料」のセール中です。B 店では同じマスクが 1 箱 149 円で「1 円足すとさらに 1 箱追加」のセール中です。おじさんがマスクを 6 箱買う必要があり、平均単価が安い方の店を選んで 500 円を払いました。おつりは ______ 円です。","50",[],"6 箱の代金を比べると、A 店は 3 箱セットで 240 円なので 6 箱（2 セット）= 240 × 2 = 480 円。B 店は 2 箱セットで 150 円なので 6 箱（3 セット）= 150 × 3 = 450 円（こちらが安い）。500 円を払うとおつりは 500 - 450 = 50 円です。 ｜ 採点ポイント：A 店を選んでおつり 20 円と答えると 0 点。","fill","2店舗のセールを比較して安い方のおつりを求める",null],[1,"3 と 3/5 - 1 と 4/5 ÷ 3/5 = ?（答えは最も簡単な分数で求めなさい）","3/5",[],"先にわり算を計算：(9/5) ÷ (3/5) = 3。次にひき算：3 と 3/5 - 3 = 3/5。 ｜ 採点ポイント：わり算を先に行い、約分した最も簡単な形で答えること。","fill","分数の四則混合（わり算を先に計算）",null],[1,"2.3 × 51 ÷ 3 = ?","39.1",[],"先に 51 ÷ 3 = 17 を計算してから、2.3 × 17 = 39.1 とすると簡単です。 ｜ 採点ポイント：答えが正しければ正解。","fill","小数のかけ算・わり算の工夫（先に51÷3=17を計算）",null],[1,"次のうち、2 つの数の「積」がそのまま最小公倍数（L.C.M.）と等しくなる組はどれですか。","13 と 15",["2 と 4","6 と 9","14 と 21"],"互いに素な 2 つの数（最大公約数 H.C.F. = 1）のときだけ、2 数の積が最小公倍数（L.C.M.）と等しくなります。13 と 15 は互いに素ですが、他の 3 組には 1 より大きい公約数があります。 ｜ 採点ポイント：13 と 15 を選べば正解。","mc","互いに素な2数の積は最小公倍数（L.C.M.）に等しい",null],[2,"学習机の推奨される高さは、児童の身長の半分です。まことくんの身長は 135.4 cm で、現在使っている机の高さは 69.5 cm です。まことくんの机は推奨される高さより ______ cm 高いです。","1.8",[],"推奨される高さ = 135.4 ÷ 2 = 67.7 cm。差は 69.5 - 67.7 = 1.8 cm。 ｜ 採点ポイント：答えが正しければ正解。","fill","推奨される机の高さ（身長の半分）と実際の高さの差",null]],"MATH-P6-02-PCT1":[[1,"(a) 2 と 7/10 を百分率（パーセント）で表しなさい：______；(b) 24% を最も簡単な分数に直しなさい：______。","(a) 270%；(b) 6/25",[],"(a) 2.7 × 100% = 270%；(b) 24/100 = 6/25。 ｜ 採点ポイント：各空欄 1 点。(b) は約分しきれていないと減点。","fill","帯分数と百分率の変換および約分",null],[1,"次のうち、値が「最も小さい」数はどれですか。","0.2%",["0.02","2%","0.2"],"すべて小数に直すと、0.2% = 0.002、0.02 = 0.02、2% = 0.02、0.2 = 0.2 となるので、0.2% が最も小さいです。 ｜ 採点ポイント：0.2% を選べば正解。","mc","0.2%と0.02と2%の大小比較",null],[1,"A = 7 と 19/25、C = 779% とし、B の値は A と C の間にあるとします。次のうち、B の値としてあり得るものはどれですか。","7.77",["7.73","7.79","7.8"],"A = 7.76、C = 7.79 です。7.76 と 7.79 の間（両端を含まない）にあるのは 7.77 だけです。 ｜ 採点ポイント：7.77 を選べば正解。","mc","帯分数と百分率の間にある小数を見つける",null],[1,"1.76 × 50% ÷ 3/5 = ?（答えは最も簡単な帯分数で求めなさい）","1 と 7/15",[],"1.76 × 0.5 = 0.88 = 22/25、(22/25) × (5/3) = 22/15 = 1 と 7/15。 ｜ 採点ポイント：最も簡単な分数に約分すること。","fill","小数・百分率・分数の混合乗除",null],[1,"(a) 1 + 30% = ______ %；(b) 38 の 150% は ______ です。","(a) 130；(b) 57",[],"(a) 100% + 30% = 130%；(b) 38 × 1.5 = 57。 ｜ 採点ポイント：各空欄 1 点。","fill","1を100%として足す計算と150%の計算",null]],"MATH-P6-03-PCT2":[[1,"6 年 1 組には男子が 12 人、女子が 13 人います。女子はクラス全員の ______ % です。","52",[],"クラス全員 = 12 + 13 = 25 人。女子の割合 = (13 / 25) × 100% = 52%。 ｜ 採点ポイント：答えが正しければ正解。","fill","全体の人数を先に求めてから一部の百分率を出す",null],[1,"かりんさんがココナッツミルク 160 mL と豆乳 90 mL を混ぜてドリンクを 1 杯作りました。ココナッツミルクはドリンク全体の何％ですか。","64%",["36%","56.25%","70%"],"全体の量 = 160 + 90 = 250 mL。ココナッツミルクの割合 = (160 / 250) × 100% = 64%。 ｜ 採点ポイント：64% を選べば正解。","mc","混ぜた飲み物の総量を先に求めてから百分率を出す",null],[1,"詰め替え用洗濯洗剤の元の容量は 2 L ですが、増量キャンペーンで 200 mL が無料で増量されています。増量分は元の容量の ______ % です。","10",[],"2 L = 2000 mL。増量分の割合 = (200 / 2000) × 100% = 10%。 ｜ 採点ポイント：L と mL をそろえずに 200 ÷ 2 と計算すると 0 点。","fill","単位をそろえてから増量分の割合（百分率）を求める",null],[1,"オレンジジュース 1 パックの元の量は 1.6 L です。25% 増量パックになると、1 パックあたりの量は ______ L になります。","2",[],"1.6 × (1 + 25%) = 1.6 × 1.25 = 2 L。 ｜ 採点ポイント：答えが正しければ正解。","fill","25%増量後の新しい量を求める",null],[1,"長さ 500 cm のリボンがあります。花飾りを作るのに全体の 40% を使い、プレゼントの包装に全体の 35% を使いました。残りのリボンは何 cm ですか。","125 cm",[],"残りのリボン：500 × (1 - 40% - 35%) = 500 × 25% = 125（cm）\n答え：残りのリボンは 125 cm です。 ｜ 採点ポイント：式・単位・答えの文がそろっていること。","word","2回使った合計の割合を引いて残りの長さを求める",null],[1,"林さんの月給は 25 000 円で、毎月 12 000 円を支出し、残りをすべて貯金しています。毎月の貯金は月給の何％ですか。","52%",[],"貯金の割合：(25000 - 12000) ÷ 25000 × 100% = 13000 ÷ 25000 × 100% = 52%\n答え：毎月の貯金は月給の 52% です。 ｜ 採点ポイント：支出の割合 48% を答えると 0 点。","word","残りの貯金額を先に求めてから月給に対する百分率を出す",null],[2,"先生がエッグタルトを 5 ダース買い、児童たちが 28 個食べました。食べたエッグタルトは全体の何％ですか。","46 と 2/3 %",["17 と 6/7 %","50%","53 と 1/3 %"],"5 ダース = 12 × 5 = 60 個。食べた割合 = (28 / 60) × 100% = (7 / 15) × 100% = 140/3 % = 46 と 2/3 %。 ｜ 採点ポイント：46 と 2/3 % を選べば正解。最も簡単な帯分数の％で表すこと。","mc","隠れた数量「5ダース（60個）」と帯分数の百分率",null],[2,"箱の中に赤い積み木が 25 個入っています。青い積み木は赤い積み木より 5 個少ないです。赤い積み木の数は「青い積み木」の ______ % です。","125",[],"青い積み木 = 25 - 5 = 20 個。青い積み木（20 個）をもとにする量（分母）にするので、(25 / 20) × 100% = 125%。 ｜ 採点ポイント：赤い積み木 25 を分母にして 80% と誤答すると 0 点。","fill","もとにする量（基準量）を正しく分母にする百分率",null],[2,"お父さんは 1000 円持っていて、そのうちの 33% をお兄ちゃんに、7/20 を弟にあげました。お姉ちゃんは「弟がもらったお金の方がお兄ちゃんより多い」と言っています。お姉ちゃんの言っていることは（正しい / 誤り）：______、なぜなら弟はお兄ちゃんより ______ 円多いからです。","正しい、20",[],"お兄ちゃんは 1000 × 33% = 330 円、弟は 1000 × 7/20 = 350 円（つまり 35%）。350 - 330 = 20 円多いので「正しい」。 ｜ 採点ポイント：各空欄 1 点。","fill","百分率と分数を比較して発言の正誤を判断する",null],[2,"1 L のミックスドリンクのうち、70% は水で、15% は濃縮オレンジ果汁です。水は濃縮オレンジ果汁より何 mL 多いですか。","550 mL",["55 mL","5.5 mL","75 mL"],"1 L = 1000 mL。水と果汁の差は 1000 × (70% - 15%) = 1000 × 55% = 550 mL。 ｜ 採点ポイント：550 mL を選べば正解。","mc","1LをmLに変換して2つの百分率の差を求める",null],[3,"全部で 200 ページある本を、はるとくんは 1 日目に全体の 25% 読み、2 日目に「残り」の 40% を読みました。この本はあと ______ ページ残っています。","90",[],"1 日目の残り：200 × (1 - 25%) = 150 ページ。2 日目は残りの 40% を読んだので、さらに残るのは 150 × (1 - 40%) = 90 ページ。 ｜ 採点ポイント：「残り」を見落として 200 × (1 - 25% - 40%) = 70 ページとする誤答が非常に多い（0 点）。","fill","「残りの〇%」による2段階の割合計算の落とし穴",null],[1,"倉庫にりんごジュースが 5000 パックあり、そのうち 5% は賞味期限が切れています。賞味期限が切れていないりんごジュースは全体の ______ % です。","95",[],"100% - 5% = 95%（5000 パックは計算に使わない不要な情報です）。 ｜ 採点ポイント：答えが正しければ正解。","fill","不要な数値（5000パック）に惑わされず残りの百分率を求める",null],[2,"お父さんは 100 ドル持っています。お菓子を買うのに 23 ドル 50 セント、文房具を買うのに 37.2 ドル使いました。残ったお金は元のお金の何％ですか。","39.3%",[],"23 ドル 50 セント = 23.5 ドル。残りのお金 = 100 - 23.5 - 37.2 = 39.3 ドル。元のお金に対する割合 = 39.3 ÷ 100 × 100% = 39.3%。\n答え：残ったお金は元のお金の 39.3% です。 ｜ 採点ポイント：% の記号を必ず書くこと。","word","ドル・セントと小数のひき算から残金の百分率を求める",null]],"MATH-P6-04-DISCOUNT":[[1,"佐藤さんは定価 800 円の革靴を特価 520 円で買いました。この革靴は定価の何％（何％引き）で売られていましたか。","定価の 65%（35%引き）",[],"520 ÷ 800 × 100% = 65%（定価の 65%）、値引き率は 100% - 65% = 35%引き。\n答え：この革靴は定価の 65%（35%引き）で売られていました。 ｜ 採点ポイント：定価の 65% は 35%引きであり、65%引きと混同しないこと。","word","定価と売値から割引率（定価の何％・何％引き）を求める",null],[1,"本屋の閉店セールで、すべての本が 70%引き（定価の 30%）で売られています。定価 180 円のハードカバーの本を 1 冊買うと、定価よりいくら安くなりますか。","126 円",[],"安くなる金額：180 × (1 - 30%) = 180 × 70% = 126（円）\n答え：126 円安くなります。 ｜ 採点ポイント：「いくら安くなるか」を読み違えて売値 180 × 30% = 54 円を答えると 0 点。","word","売値ではなく「いくら安くなるか（値引き額）」を求める",null],[2,"次の割引表示のうち、お客さんにとって「最もお得」（つまり値引き額が最も大きい）なのはどれですか。","55% OFF",["定価の 55% で販売","50% OFF","5%引き（Less 5%）"],"すべて「実際に払う割合」に直して比べると、定価の 55% で販売 = 55% 支払い（45%引き）、55% OFF = 55%引きで 45% 支払い、50% OFF = 50% 支払い、5%引き = 95% 支払い。よって 55% OFF が最もお得です。 ｜ 採点ポイント：55% OFF を選べば正解。「〇% OFF」と「定価の〇%」の混同に注意。","mc","割引表現の落とし穴：「〇% OFF」vs「定価の〇%」",null],[2,"ドライヤー A は定価 220 円で 10%引き（定価の 90%）、ドライヤー B は定価 240 円で 20%引き（定価の 80%）で売られています。ドライヤー ______（A / B）の方が売値が安く、その売値は ______ 円です。","B、192",[],"ドライヤー A = 220 × 90% = 198 円、ドライヤー B = 240 × 80% = 192 円。ドライヤー B の方が安く、売値は 192 円です。 ｜ 採点ポイント：両方正解で得点。","fill","定価と割引率が異なる2商品の売値を比較する",null],[3,"あるハンドバッグが 30%引き（定価の 70%）で売られており、定価より 297 円安くなっています。このハンドバッグの「売値」は ______ 円です。","693",[],"30%引き（1 - 70% = 30%）が 297 円にあたります。\n定価 = 297 ÷ 30% = 990 円。\n求めるのは「売値」なので、990 - 297 = 693 円（または 990 × 70% = 693 円）。 ｜ 採点ポイント：二重の落とし穴：(1) 誤って 297 ÷ 70% とする；(2) 定価 990 円を求めただけで 297 円を引き忘れる。","fill","30%引きの値引き額297円から「売値」を逆算する応用問題",null]],"MATH-P6-07-CIRCUM":[[1,"(a) 直径が 4 cm の円の円周は ______ cm です（π = 3.14 とする）；(b) 半径が 7 cm の丸いクッキングシートの円周は ______ cm です（π = 22/7 とする）。","(a) 12.56；(b) 44",[],"(a) 4 × 3.14 = 12.56 cm；(b) 7 × 2 × 22/7 = 44 cm。 ｜ 採点ポイント：それぞれの小問で指定された円周率 π の値を使って計算すること。","fill","指定された円周率π（3.14と22/7）で円周を求める",null],[1,"ゆいさんがコンパスの針と鉛筆の先を 3 cm 開いて円をかきました。この円の円周は何 cm ですか。（π = 3.14 とする）","18.84 cm",["6 cm","9.42 cm","28.26 cm"],"コンパスの開いた幅 = 半径 r = 3 cm。円周 = 3 × 2 × 3.14 = 18.84 cm。 ｜ 採点ポイント：18.84 cm を選べば正解。9.42 cm は直径と誤認、28.26 cm は面積との混同。","mc","コンパスの開いた幅は直径ではなく「半径」",null],[1,"円に関する次の公式のうち、「正しい」ものはどれですか。","円周 = 半径 × 2 × π",["半径 = 直径 × 2","半径 = 円周 ÷ π","π = 直径 ÷ 円周"],"円周 C = 直径 × π = 半径 × 2 × π なので、「円周 = 半径 × 2 × π」が正しく、他は逆になっているか ×2・÷2 が抜けています。 ｜ 採点ポイント：正しい公式を選べば正解。","mc","円周率と円周の公式の概念確認",null],[1,"丸い紙の円周が 31.4 cm のとき、その半径は ______ cm です。（π = 3.14 とする）","5",[],"直径 = 31.4 ÷ 3.14 = 10 cm、半径 = 10 ÷ 2 = 5 cm。 ｜ 採点ポイント：2 でわり忘れて直径の 10 cm を答えると 0 点。","fill","円周から半径を逆算する（πでわった後さらに2でわる）",null],[1,"直径 58 cm の自転車の車輪が平らな地面の上を 5 回転したとき、前に進んだ距離は ______ cm です。（π = 3.14 とする）","910.6",[],"進んだ距離 = 58 × 3.14 × 5 = 290 × 3.14 = 910.6 cm。 ｜ 採点ポイント：答えが正しければ正解。","fill","車輪が5回転したときの移動距離を求める",null],[1,"長さ 62.8 cm の銅線を使って、半径 5 cm の円形の輪をちょうど何個作ることができますか。（π = 3.14 とする）","2 個",[],"作れる輪の数：62.8 ÷ (5 × 2 × 3.14) = 62.8 ÷ 31.4 = 2（個）\n答え：ちょうど 2 個作ることができます。 ｜ 採点ポイント：式で 1 個分の円周をかっこでくくってわっていること。","word","銅線の全長を1つの円周でわって作れる個数を求める",null],[1,"正方形の 1 辺の長さ（または円の半径）を元の 2 倍にすると、面積は元の何倍になりますか。","4 倍",["2 倍","6 倍","8 倍"],"面積は辺の長さ（または半径）の 2 乗に比例するため、2 × 2 = 4 倍になります。 ｜ 採点ポイント：4 倍を選べば正解。","mc","辺の長さや半径が2倍になると面積は4倍になる",null],[1,"上底が 5 cm、下底が 6 cm の台形があります（図には台形の高さが書かれていません）。この台形の面積はいくらですか。","計算できない",["5.5 cm²","11 cm²","22 cm²"],"台形の面積 = (上底 + 下底) × 高さ ÷ 2 ですが、高さがわからないため面積は計算できません。 ｜ 採点ポイント：「計算できない」を選べば正解。条件不足を見抜く問題。","mc","台形の高さが不足しているため「計算できない」と判断する",null],[2,"右の図は正方形で、その中に正方形の下の辺を底辺とし、頂点が向かい合う辺の上にある三角形がかかれています。三角形の面積が 390 cm²、高さが 26 cm のとき、正方形の 1 辺の長さは何 cm ですか。","30 cm",[],"三角形の底辺が正方形の 1 辺の長さになります：390 × 2 ÷ 26 = 780 ÷ 26 = 30（cm）\n答え：正方形の 1 辺の長さは 30 cm です。 ｜ 採点ポイント：× 2 を忘れて 15 cm と答えると 0 点。","word","正方形に内接する三角形の面積から正方形の1辺を逆算",{"kind":"square_with_inscribed_tri","triAreaCm2":390,"triHeightCm":26}],[1,"正方形の周りの長さが 44 cm のとき、その面積は ______ cm² です。","121",[],"1 辺の長さ = 44 ÷ 4 = 11 cm、面積 = 11 × 11 = 121 cm²。 ｜ 採点ポイント：答えが正しければ正解。","fill","正方形の周りの長さから1辺と面積を求める",null],[2,"1 辺の長さが 16 cm の正方形で、そのうち「1 組の平行な辺」の長さを元の 0.25 倍に縮めました（もう 1 組の平行な辺の長さはそのままです）。できた長方形の周りの長さは ______ cm です。","40",[],"縮めた 1 組の辺の長さ = 16 × 0.25 = 4 cm、もう 1 組の辺は 16 cm のまま。新しい長方形の周りの長さ = (16 + 4) × 2 = 40 cm。 ｜ 採点ポイント：4 辺すべてに 0.25 をかけて 16 cm と誤答すると 0 点。","fill","正方形の1組の向かい合う辺だけを0.25倍にした長方形の周りの長さ",null]],"MATH-P6-09-CIRCAREA":[[1,"直径 56 m の円形の花だん全体に、1 m² あたり 30 円の人工芝を敷きます。費用は全部でいくら必要ですか。（π = 22/7 とする）","73 920 円",[],"半径 = 56 ÷ 2 = 28（m）\n円の面積 = 28 × 28 × 22/7 = 2464（m²）\n必要な費用：2464 × 30 = 73 920（円）\n答え：費用は全部で 73 920 円必要です。 ｜ 採点ポイント：直径 56 をそのまま 2 回かける（56 × 56 × 22/7）と 0 点。","word","直径を2でわって半径にしてから円の面積と費用を求める",null],[2,"右の図の中央は 1 辺 10 cm の正方形で、左右にそれぞれ半径 10 cm の 1/4 円（おうぎ形）がくっついています。色がついた図形全体の面積は ______ cm² です。（π = 3.14 とする）","257",[],"2 つの 1/4 円を合わせるとちょうど半円 1 つになります。半円の面積 = 10 × 10 × 3.14 ÷ 2 = 157 cm²、正方形の面積 = 10 × 10 = 100 cm²、合計の面積 = 100 + 157 = 257 cm²。 ｜ 採点ポイント：答えが正しければ正解。","fill","正方形の左右に1/4円を合わせた複合図形の面積",{"kind":"square_plus_two_quarters_area","sideCm":10,"pi":"3.14"}],[3,"半径 6 m の円形の花だんの周りに、幅 4 m のドーナツ型（円環状）の小道を作りました。この小道の面積は ______ m² です。（π = 3.14 とする）","200.96",[],"外側の円の半径 R = 6 + 4 = 10 m、内側の円の半径 r = 6 m。\n小道の面積 = (10² - 6²) × 3.14 = (100 - 36) × 3.14 = 64 × 3.14 = 200.96 m²。 ｜ 採点ポイント：最も多い誤答は (10 - 6)² × 3.14 = 50.24（0 点）。","fill","円環（ドーナツ型）の面積：π(R²-r²)でありπ(R-r)²ではない",{"kind":"concentric_ring_area","outerRCm":10,"innerRCm":6,"pi":"3.14"}],[3,"1 辺 20 cm の正方形の厚紙から、最大の円（内接円）を切り抜きました（π = 3.14 とする）：\n(a) 残った四隅（かげの部分）の合計の面積は ______ cm² です；\n(b) 残ったかげの部分の周りの長さの合計は ______ cm です。","(a) 86；(b) 142.8",[],"(a) 正方形の面積 20 × 20 = 400 cm²、円の半径 10 cm、円の面積 10 × 10 × 3.14 = 314 cm²、かげの面積 = 400 - 314 = 86 cm²。\n(b) かげの部分の周りの長さは「正方形の外側 4 辺」＋「内側の円周」の合計：20 × 4 + 20 × 3.14 = 80 + 62.8 = 142.8 cm。 ｜ 採点ポイント：(b) は超頻出のひっかけ問題。中央の円を切り抜くと、周りの長さは円周の分だけ増えます。","fill","正方形から最大の円を切り抜いた残りの面積と周りの長さ",{"kind":"square_minus_circle_corners","squareSideCm":20,"pi":"3.14"}]],"MATH-P6-08-SEMIARC":[[2,"右の「半円」の周りの長さを求めなさい（直径は 28 m、π = 22/7 とする）：周りの長さは ______ m です。","72",[],"半円の周りの長さ = 円周の半分 + 直径 1 本 = 28 × (22/7) ÷ 2 + 28 = 44 + 28 = 72 m。 ｜ 採点ポイント：直径を足し忘れて弧の長さ 44 m だけ書くと 0 点（最重要注意点）。","fill","半円の周りの長さは必ず直径を足す",{"kind":"semicircle_perimeter","diameterM":28,"pi":"22/7"}],[2,"半径 10 cm の「1/4 円」（中心角 90° のおうぎ形）の周りの長さを求めなさい（π = 3.14 とする）：周りの長さは ______ cm です。","35.7",[],"1/4 円の弧の長さ = 10 × 2 × 3.14 ÷ 4 = 15.7 cm。周りの長さは半径 2 本を足すので、15.7 + 10 + 10 = 35.7 cm。 ｜ 採点ポイント：半径 2 本を足し忘れる（15.7）または 1 本しか足さない（25.7）と 0 点。","fill","1/4円（おうぎ形）の周りの長さは半径を2本足す",{"kind":"quarter_circle_perimeter","radiusCm":10,"pi":"3.14"}],[2,"右の図は、1 辺 10 m の正方形の上の辺に半円を 1 つくっつけた形です。この複合図形全体の周りの長さは ______ m です。（π = 3.14 とする）","45.7",[],"くっついている部分の 10 m は内側なので数えません。外側は「半円の弧」＋「正方形の 3 辺」なので、10 × 3.14 ÷ 2 + 10 × 3 = 15.7 + 30 = 45.7 m。 ｜ 採点ポイント：内側の境目も入れて正方形の 4 辺を足し、55.7 m と誤答しやすい（0 点）。","fill","半円と正方形の複合図形の周りの長さ：内側の境界線は足さない",{"kind":"semicircle_plus_square_perim","sideM":10,"pi":"3.14"}]],"MATH-P6-06-VOLWATER":[[1,"縦 25 cm、横 30 cm、高さ 10 cm の直方体の紙箱があります。その体積は ______ cm³ で、容積に直すと ______ L です。","7500、7.5",[],"体積 = 30 × 25 × 10 = 7500 cm³。1000 cm³ = 1 L なので 7.5 L です。 ｜ 採点ポイント：各空欄 1 点。","fill","直方体の体積とLへの単位換算（1000 cm³ = 1 L）",null],[1,"右の図は階段状の立体です。下の段は縦 6 cm、横 6 cm、高さ 6 cm、上の段は縦 4 cm、横 6 cm、高さ 3 cm です。この立体全体の体積は ______ cm³ です。","288",[],"下の段の体積 = 6 × 6 × 6 = 216 cm³、上の段の体積 = 6 × 4 × 3 = 72 cm³、合計 = 216 + 72 = 288 cm³。 ｜ 採点ポイント：答えが正しければ正解。","fill","上下に分けて階段状立体の体積を求める",{"kind":"stepped_3d_volume","baseL":6,"baseW":6,"lowerH":6,"upperW":4,"upperH":3}],[1,"1000 mL の計量カップに 450 mL の水が入っています。まったく同じ大きさのくまのぬいぐるみを 2 個完全に水に沈めると、水面が 790 mL の目盛りまで上がりました。くまのぬいぐるみ 1 個の体積は ______ cm³ です。","170",[],"1 mL = 1 cm³。2 個分の体積 = 790 - 450 = 340 cm³。1 個分は 340 ÷ 2 = 170 cm³。 ｜ 採点ポイント：2 でわり忘れて 340 cm³ と答えると 0 点。","fill","排水法で「1個あたり」の体積を求める（2でわる）",{"kind":"displacement_cup","maxMl":1000,"beforeMl":450,"afterMl":790,"itemCount":2,"itemName":"くまのぬいぐるみ"}],[1,"内のりが横 30 cm、縦 20 cm、高さ 15 cm の空の直方体の水そうに、4.5 L の水を入れました。水の深さは ______ cm です。","7.5",[],"4.5 L = 4500 cm³。水の深さ = 4500 ÷ (30 × 20) = 4500 ÷ 600 = 7.5 cm（水そうの高さ 15 cm はあふれない確認用の情報で、計算には使いません）。 ｜ 採点ポイント：答えが正しければ正解。","fill","水そうの底面積と水のかさ（L）から水の深さを求める",null],[1,"断面が 2 cm × 2 cm の直方体の角材を切ると、体積がそれぞれ 8 cm³ の立方体の積み木がちょうど 56 個できました。この角材の長さは何 cm ですか。","112 cm",["56 cm","98 cm","224 cm"],"立方体 1 個の体積は 8 cm³（1 辺 2 cm）なので、56 個の合計は 56 × 8 = 448 cm³。角材の長さ = 448 ÷ (2 × 2) = 112 cm（または 2 × 56 = 112 cm）。 ｜ 採点ポイント：112 cm を選べば正解。","mc","角材を切り分けた立方体の個数と体積から元の長さを逆算",{"kind":"wood_bar_cut_cubes","crossSection":[2,2],"cubeCount":56,"cubeVol":8}],[1,"体積が 64 cm³ の立方体の木箱があります。1 辺の長さは ______ cm、6 つの面の表面積の合計は ______ cm² です。","4、96",[],"4 × 4 × 4 = 64 なので 1 辺の長さは 4 cm。1 つの面は 4 × 4 = 16 cm² なので、6 つの面の合計は 16 × 6 = 96 cm²。 ｜ 採点ポイント：各空欄 1 点。","fill","立方体の体積から1辺の長さと表面積を求める",null],[1,"体積が 1 cm³ の小さな立方体を並べて 2 段の立体を作りました。下の段は縦 4 個 × 横 3 個に並べ、上の段は下の段の左半分にだけ縦 2 個 × 横 3 個置きました。この立体の体積は ______ cm³ です。","18",[],"下の段は 4 × 3 = 12 個、上の段は 2 × 3 = 6 個、合わせて 18 cm³ です。 ｜ 採点ポイント：答えが正しければ正解。","fill","1cm³の立方体を積んだ2段立体の体積を数える",null],[1,"3 本の水筒の容量はそれぞれ、水筒 P が 1 と 1/10 L、水筒 Q が 1.18 L、水筒 R が 4/5 L です。容量が 1 L に「最も近い」のはどの水筒ですか。水筒 ______。","P",[],"1 L との差をそれぞれ比べると、P は 0.1 L、Q は 0.18 L、R（0.8 L）は 0.2 L なので、P が 1 L に最も近いです。 ｜ 採点ポイント：答えが正しければ正解。","fill","分数と小数で表された容量を1Lとの差で比較",null],[2,"内のりが横 15 cm、縦 12 cm の直方体の水そうに、深さ 10 cm まで水が入っています。水そうの中に完全に沈んでいた体積 216 cm³ の水晶玉を取り出すと、水面の高さは ______ cm「まで下がります」。","8.8",[],"水面が下がる高さ = 216 ÷ (15 × 12) = 216 ÷ 180 = 1.2 cm。\n「何 cm まで下がるか」を聞かれているので、10 - 1.2 = 8.8 cm。 ｜ 採点ポイント：「何 cm 下がったか（1.2 cm）」と読み違えて 10 から引き忘れると 0 点。","fill","排水法：「何cm下がったか」と「何cmまで下がるか」の区別",null],[2,"内のりが横 20 cm、縦 15 cm、高さ 12 cm の水そうに、深さ 10 cm の水が入っています。大きな鉄のかたまりを完全に沈めると、250 mL の水が水そうの外にあふれ出ました。この鉄のかたまりの体積は何 cm³ ですか。","850 cm³",[],"元の水面からふちまでのあきの高さ = 12 - 10 = 2 cm、あきの部分の体積 = 20 × 15 × 2 = 600 cm³。\n鉄のかたまりの体積 = あきを満たした分 + あふれた水の量 = 600 + 250 = 850（cm³）\n答え：この鉄のかたまりの体積は 850 cm³ です。 ｜ 採点ポイント：あふれた 250 cm³ だけ答えると 0 点。","word","満水からあふれる排水法：物体の体積 = あきの体積 + あふれた水量",null],[2,"立方体の積み木の 6 つの面には、それぞれ 1 個ずつ丸い点がかかれています。この立方体の積み木を 3 個まっすぐ一列にくっつけて直方体にしたとき、外側の表面に見えている丸い点は全部で ______ 個です。","14",[],"3 個の積み木の面は全部で 3 × 6 = 18 面。一列につなぐと接着箇所が 2 か所あり、隠れる面は 2 × 2 = 4 面。外に見えている点は 18 - 4 = 14 個です。 ｜ 採点ポイント：1 か所の接着で隠れるのは 2 面なのに 1 面だけ引いて 18 - 2 = 16 と誤答すると 0 点。","fill","立方体をくっつけたときに隠れる面（1か所につき2面）",null],[2,"内のりの底面積が 240 cm² の直方体の水そうに、体積が 40 cm³ の鉄球をいくつか入れたところ（すべて水に沈み、水はあふれませんでした）、水面が 1.5 cm 上昇しました。水そうに入れた鉄球は全部で ______ 個です。","9",[],"増えた水のかさ = 240 × 1.5 = 360 cm³。鉄球の個数 = 360 ÷ 40 = 9 個。 ｜ 採点ポイント：答えが正しければ正解。","fill","水位の上昇から沈めた物体の個数を逆算する",null],[3,"厚さ 2 cm の木の板で作られた「ふたのない」直方体の木箱があります。外のり（外側から測った長さ）が横 34 cm、縦 24 cm、高さ 17 cm のとき、このふたのない木箱の容積は何 mL ですか。","9000 mL",[],"内のり：内側の横 = 34 - 2 × 2 = 30 cm、内側の縦 = 24 - 2 × 2 = 20 cm。\n「ふたがない」ため上に板がなく、内側の高さは底板の厚さ 1 枚分だけ引きます：17 - 2 = 15 cm。\n容積 = 30 × 20 × 15 = 9000 cm³ = 9000 mL。\n答え：このふたのない木箱の容積は 9000 mL です。 ｜ 採点ポイント：高さも板 2 枚分引いて 17 - 4 = 13（7800 mL）とすると 0 点。","word","ふたのない厚板容器の容積：縦横は厚さの2倍、高さは1倍を引く",null],[3,"内のりが横 17 cm、縦 13 cm、高さ 10 cm の直方体の箱があります。1 辺 3 cm の立方体の積み木を切らずに箱の中へ入れるとき、最大で ______ 個の立方体の積み木を入れることができます。","60",[],"辺ごとに切り捨てて個数を計算します：\n横に入る個数：17 ÷ 3 = 5 個（あまり 2 cm で入らない）；\n縦に入る個数：13 ÷ 3 = 4 個（あまり 1 cm）；\n高さに入る個数：10 ÷ 3 = 3 個（あまり 1 cm）；\n最大個数 = 5 × 4 × 3 = 60 個。 ｜ 採点ポイント：「箱の体積 ÷ 積み木の体積」で (17 × 13 × 10) ÷ 27 ≈ 81 個とすると 0 点。","fill","箱に立方体を詰める問題は必ず辺ごとに切り捨て（体積わり算は不可）",null]],"MATH-P6-10-SPEED":[[1,"次の空欄をうめなさい：(a) 時間 2 h、速さ 17 km/h → 道のり = ______ km；(b) 道のり 96 km、速さ 32 km/h → 時間 = ______ h；(c) 道のり 18 m、時間 4.5 s → 速さ = ______ m/s。","(a) 34；(b) 3；(c) 4",[],"(a) 17 × 2 = 34 km；(b) 96 ÷ 32 = 3 h；(c) 18 ÷ 4.5 = 4 m/s。 ｜ 採点ポイント：各空欄 1 点。","fill","速さの基本公式（道のり＝速さ×時間）",null],[1,"次のうち、道路を走るトラックの速さを表すのに最も適した単位はどれですか。","km/h",["m/s","h/km","km/s"],"自動車やトラックの速さは「時速〇〇 km」（km/h）で表します。かけっこや水泳は通常「秒速〇〇 m」（m/s）を使います。 ｜ 採点ポイント：km/h を選べば正解。","mc","乗り物の速さに適した単位の感覚",null],[1,"さくらさんは 50 m バタフライの試合を 40 秒で泳ぎきりました。平均の速さは何 m/s ですか。","1.25 m/s",["0.8 m/s","1.5 m/s","2 m/s"],"速さ = 道のり ÷ 時間 = 50 ÷ 40 = 1.25 m/s。 ｜ 採点ポイント：1.25 m/s を選べば正解。0.8 m/s は 40 ÷ 50 と公式を逆にした誤答。","mc","平均の速さ（50m÷40s = 1.25 m/s）",null],[1,"時間の単位換算：(a) 0.6 時間 = ______ 分；(b) 190 分 = ______ 時間（最も簡単な帯分数で答えなさい）；(c) 672 分 = ______ 時間（小数で答えなさい）。","(a) 36；(b) 3 と 1/6；(c) 11.2",[],"(a) 0.6 × 60 = 36 分；(b) 190 ÷ 60 = 3 と 10/60 = 3 と 1/6 時間；(c) 672 ÷ 60 = 11.2 時間。 ｜ 採点ポイント：(a) を 100 進法と誤認して 60 分や 6 分と書くと 0 点。","fill","小数・分数の時間と分の換算（60進法）",null],[1,"弟は今日、8/15 時間かけて宿題を終わらせ、`5:15 p.m.` に終えました。宿題を始めた時刻は何時何分ですか。","4:43 p.m.",["5:47 p.m.","4:45 p.m.","4:37 p.m."],"8/15 時間 = (8/15) × 60 = 32 分。5:15 p.m. の 32 分前は 4:43 p.m. です。 ｜ 採点ポイント：4:43 p.m. を選べば正解。","mc","分数の時間を分に直して開始時刻を逆算する",null],[1,"田中さんは家から学校まで車で向かいました。道のりは全部で 13 km 200 m で、平均の速さ 44 km/h で走りました。全部で何時間かかりましたか。","0.3 時間（または 3/10 時間 / 18 分）",[],"13 km 200 m = 13.2 km。\nかかった時間：13.2 ÷ 44 = 0.3（時間）\n答え：全部で 0.3 時間かかりました。 ｜ 採点ポイント：13.2 km に直さず 13.02 や 13200 ÷ 44 として計算すると 0 点。","word","複名数の道のり（13 km 200 m）をkmの小数に直して時間を求める",null],[1,"ここねさんは自転車で博物館から体育館を通って公園まで行きました（博物館から体育館まで 1.4 km、体育館から公園まで 2.6 km。また、公園と博物館を直接結ぶ 2.7 km の道もあります）。全体の平均の速さが 16 km/h のとき、このサイクリングにかかった時間は全部で何時間ですか。","0.25 時間（または 1/4 時間）",[],"2.7 km は通っていない不要な情報です。実際に走った道のり = 1.4 + 2.6 = 4 km。\nかかった時間：(1.4 + 2.6) ÷ 16 = 4 ÷ 16 = 0.25（時間）\n答え：全部で 0.25 時間かかりました。 ｜ 採点ポイント：通っていない 2.7 km を足してしまうと 0 点。","word","不要な経路の距離に惑わされず実際に進んだ道のりだけ計算する",null],[1,"かたつむりが植木ばちのふちに沿って秒速 0.1 m の速さで 7.1 m はいました。かかった時間は全部で ______ 秒です。","71",[],"時間 = 7.1 ÷ 0.1 = 71 秒。 ｜ 採点ポイント：答えが正しければ正解。","fill","道のりを秒速0.1mでわって時間を求める",null],[1,"4 人の児童が模型の車を組み立てるのにかかった時間は、はると 1 時間、ゆいな 98 分、あおと 1 と 1/2 時間、みお 56 分でした。最も長い時間がかかったのはだれですか。","ゆいな",["はると","あおと","みお"],"すべて分に直すと、はると 60 分、ゆいな 98 分、あおと 90 分、みお 56 分なので、ゆいなが最も長いです。 ｜ 採点ポイント：ゆいなを選べば正解。","mc","時間と分が混ざった所要時間をそろえて比較する",null],[2,"そうたくんとゆうとくんが一緒に長距離走の大会に参加しました。2 人の平均の速さはそれぞれ 12 km/h と 8.5 km/h です。そうたくんが 2 時間で先にゴールしたとき、ゆうとくんはゴールまであと何 km のところにいますか。","7 km",["3.5 km","17 km","24 km"],"全体の道のり = 12 × 2 = 24 km。2 時間後にゆうとくんが走った道のりは 8.5 × 2 = 17 km。ゴールまでの残りは 24 - 17 = 7 km（または (12 - 8.5) × 2 = 7 km）。 ｜ 採点ポイント：7 km を選べば正解。17 km は「走った距離」であり「ゴールまでの距離」ではない。","mc","先着者がゴールしたときの後続者のゴールまでの残り距離",null],[2,"田中さんの公園往復グラフを見て答えなさい：09:00 に家（0 km）を出発 → 09:30 に 6 km 地点に到着 → 09:30 から 09:45 まで 6 km 地点で休憩 → 10:15 に公園（12 km）に到着 → 10:45 に公園を出発 → 11:45 に家（0 km）に帰宅。\n(a) 田中さんは行きの途中で ______ 分間立ち止まりました；\n(b) 家から公園までの行き全体の平均の速さは ______ km/h です（途中の休憩時間を含む）；\n(c) 公園から家までの帰りの平均の速さは ______ km/h です。","(a) 15；(b) 9.6；(c) 12",[],"(a) 09:30 から 09:45 までの 15 分間；\n(b) 家から公園までの道のりは 12 km、合計時間は 09:00 から 10:15 の 1.25 時間なので、平均の速さ = 12 ÷ 1.25 = 9.6 km/h（行き全体の平均の速さは途中の休憩時間も含めて計算します）；\n(c) 帰りの道のりは 12 km、時間は 10:45 から 11:45 の 1 時間なので、速さ = 12 ÷ 1 = 12 km/h。 ｜ 採点ポイント：(b) で休憩時間を引いて 1 時間でわり 12 km/h とすると 0 点。","fill","進行グラフ（ダイヤグラム）：水平な線は停止、全体の平均の速さは休憩時間も含める",{"kind":"travel_graph","title":"田中さんの公園往復グラフ","points":[["09:00",0],["09:30",6],["09:45",6],["10:15",12],["10:45",12],["11:45",0]]}],[2,"チーターの走る速さは 25 m/s、乗用車の走る速さは 80 km/h です。どちらの方が速いですか。（チーター / 乗用車）______、1 時間に進む道のりの差は ______ km です。","チーター、10",[],"25 m/s を km/h に直すと、1 時間（3600 秒）で 25 × 3600 = 90 000 m = 90 km/h。90 > 80 なのでチーターの方が速く、差は 90 - 80 = 10 km です。 ｜ 採点ポイント：各空欄 1 点。m/s を × 3.6 すると km/h になります（25 × 3.6 = 90 km/h）。","fill","m/sとkm/hの単位変換による速さ比べ",null],[2,"家から青葉駅までの道のりは 36 km です。高橋さんが平均の速さ 50 km/h で途中休まずに車を運転したとき、40 分以内に青葉駅へ着くことは「できますか」。理由も答えなさい。","できない。40 分（2/3 時間）で進める距離は最大でも 50 × 2/3 = 33 と 1/3 km で 36 km より短いから（または 36 ÷ 50 = 0.72 時間 = 43.2 分かかり、40 分より長いから）",[],"40 分 = 40/60 = 2/3 時間。進める距離は 50 × 2/3 = 33 と 1/3 km < 36 km なので、40 分以内には着けません。 ｜ 採点ポイント：結論と計算による理由が一致していれば満点。","fill","時間内に到着できるかを計算で理由づけて説明する問題",null],[3,"サイクリストが A 町から 24 km 離れた B 町へ往復しました。行きの上り坂の速さは 12 km/h、帰りの下り坂の速さは 24 km/h でした。この「往復全体」の平均の速さは何 km/h ですか。","16 km/h",[],"行きの時間 = 24 ÷ 12 = 2（時間）、帰りの時間 = 24 ÷ 24 = 1（時間）。\n往復の合計の道のり = 24 × 2 = 48（km）、合計時間 = 2 + 1 = 3（時間）。\n往復全体の平均の速さ = 48 ÷ 3 = 16（km/h）。\n答え：往復全体の平均の速さは 16 km/h です。 ｜ 採点ポイント：超有名なひっかけ問題。(12 + 24) ÷ 2 = 18 km/h と誤答すると 0 点。","word","往復の平均の速さは2つの速さの単純平均ではない（総距離÷総時間）",null],[3,"A 地点と B 地点は 150 km 離れています。午前 9 時ちょうどに、トラック（速さ 55 km/h）が A 地点を出発し、同時に乗用車（速さ 70 km/h）が B 地点を出発して互いに向かい合って走りました。2 台が出会うのは午前 ______ 時 ______ 分です。","10 時 12 分",[],"2 台の速さの和 = 55 + 70 = 125 km/h。出会うまでの時間 = 150 ÷ 125 = 1.2 時間 = 1 時間 12 分。午前 9 時 + 1 時間 12 分 = 午前 10 時 12 分。 ｜ 採点ポイント：両方正解で得点。0.2 時間を 12 分に正しく直すこと（20 分は誤り）。","fill","旅人算・出会い算（全体の距離÷速さの和）",null],[1,"ゆうまくんは午前 7 時 55 分に学校へ着き、午後 3 時 30 分に下校しました。学校にいた時間は全部で ______ 時間 ______ 分です。（両方正解で得点）","7、35",[],"午後 3 時 30 分 = 15:30。15:30 - 07:55 = 7 時間 35 分。 ｜ 採点ポイント：両方正解で得点。","fill","午前から午後までの滞在時間の計算",null],[2,"お母さんは午後 8 時 27 分にスマートフォンの充電を始め、同じ日の午後 11 時 03 分に確認したとき、「すでに」充電が完了していました。実際に充電にかかった時間として「あり得る」のはどれですか。","2 時間 31 分",["2 時間 42 分","3 時間 06 分","3 時間 24 分"],"8:27 p.m. から 11:03 p.m. までの経過時間は 2 時間 36 分です。確認したときにはすでに完了していたため、実際の充電時間は「2 時間 36 分以下」でなければならず、条件に合うのは 2 時間 31 分だけです。 ｜ 採点ポイント：2 時間 31 分を選べば正解。経過時間以下であることを読み取る思考問題。","mc","確認時に充電完了していたため実際にかかった時間は経過時間以下",null]],"MATH-P6-05-EQUATION2":[[1,"方程式を解きなさい：5r - 10.2 = 3.3、r = ______。","2.7",[],"5r = 3.3 + 10.2 = 13.5、r = 13.5 ÷ 5 = 2.7。 ｜ 採点ポイント：答えが正しければ正解。","fill","小数を含む2段階の方程式",null],[1,"方程式を解きなさい：p / 5 - 8.1 = 1.4、p = ______。","47.5",[],"p / 5 = 1.4 + 8.1 = 9.5、p = 9.5 × 5 = 47.5。 ｜ 採点ポイント：答えが正しければ正解。","fill","わり算と小数を含む方程式",null],[1,"次の方程式を解きなさい：(a) M × 15% = 6、M = ______；(b) k × 120% + 6 = 66、k = ______。","(a) 40；(b) 50",[],"(a) M = 6 ÷ 0.15 = 40；(b) 1.2k = 60、k = 60 ÷ 1.2 = 50。 ｜ 採点ポイント：各空欄 1 点。","fill","百分率を含む1段階・2段階の方程式",null],[1,"方程式を解きなさい：(B - 100) × 70% = 350、B = ______。","600",[],"B - 100 = 350 ÷ 0.7 = 500、B = 500 + 100 = 600。 ｜ 採点ポイント：答えが正しければ正解。","fill","かっこ付きの百分率方程式",null],[1,"方程式を解きなさい：(57 - T) / 3 = 9、T = ______。","30",[],"57 - T = 9 × 3 = 27、T = 57 - 27 = 30。 ｜ 採点ポイント：移項の符号を間違えて 57 + 27 = 84 と誤答しやすい（0 点）。","fill","ひく数が未知数になっている分数型の方程式",null],[1,"方程式を解きなさい：7(w + 14.5) / 5 = 28、w = ______。","5.5",[],"7(w + 14.5) = 28 × 5 = 140、w + 14.5 = 140 ÷ 7 = 20、w = 20 - 14.5 = 5.5。 ｜ 採点ポイント：答えが正しければ正解。","fill","小数とかっこを含む分数型の方程式",null],[1,"方程式を解きなさい：3w - 24/25 = 45、w = ？","15.32",["15.33","15.34","16.57"],"24/25 = 0.96 なので、3w = 45 + 0.96 = 45.96、w = 45.96 ÷ 3 = 15.32。 ｜ 採点ポイント：15.32 を選べば正解。","mc","分数を小数（24/25 = 0.96）に直して解く方程式",null],[1,"靴下 1 パック（3 足入り）の定価は 30 円です。値下げ後は 1 パック k 円で売られており、1 足あたりの平均は 6 円になります。値下げ後の 1 パックの値段 k を求めるのに正しい方程式はどれですか。","k / 3 = 6",["30 - k = 6","3k = 6","6k = 30"],"定価の 30 円は不要な情報です。値下げ後は 3 足入りで k 円なので、1 足あたり k / 3 = 6 円となります。 ｜ 採点ポイント：k / 3 = 6 を選べば正解。","mc","不要な定価の情報に惑わされずに正しい方程式を選ぶ",null],[1,"ノート 1 冊は 23.5 円、えんぴつ 1 本は 4.5 円です。しんじくんはノートを 1 冊とえんぴつを何本か買い、合計 50.5 円払いました。しんじくんはえんぴつを何本買いましたか。（必ず方程式を立てて計算しなさい）","6 本",[],"しんじくんが買ったえんぴつを y 本とします。\n23.5 + 4.5y = 50.5\n4.5y = 27\ny = 6\n答え：しんじくんはえんぴつを 6 本買いました。 ｜ 採点ポイント：文字を置いて方程式を立てること。方程式を使わない計算は 0 点。","word","方程式を立てて解く文章題（ノート1冊とえんぴつ何本か）",null],[1,"映画館の男性客の人数は女性客の 125% で、男性客は 120 人います。映画館に女性客は何人いますか。（必ず方程式を立てて計算しなさい）","96 人",[],"映画館の女性客を x 人とします。\n125% x = 120\n1.25x = 120\nx = 96\n答え：映画館に女性客は 96 人います。 ｜ 採点ポイント：文字を置いて方程式を立てること。120 × 125% = 150 人とする誤答に注意（0 点）。","word","百分率の逆算方程式（もとにする量をxとして立てる）",null],[2,"2(R + 8) / 5 = 8 のとき、「1.5R」の値はいくつですか。","18",["12","32","48"],"まず R を求めます：2(R + 8) = 40 → R + 8 = 20 → R = 12。\n求めるのは 1.5R なので、1.5 × 12 = 18。 ｜ 採点ポイント：18 を選べば正解。R = 12 を求めただけで 12 を選んでしまう誤答が非常に多い。","mc","Rを求めた後さらに代入して1.5Rを求める2段階の落とし穴",null],[2,"妹はあめを Y 個持っていました。そのうちの 2/3 を弟にあげ、さらに残ったあめの中から 3 個食べました。妹の手元に残っているあめの個数を最も簡単な文字式で表すと ______ 個です。","Y / 3 - 3（または 1/3 Y - 3）",[],"2/3 をあげたので残りは 1 - 2/3 = 1/3、つまり Y/3 個。さらに 3 個食べたので、残りは Y/3 - 3 個です。 ｜ 採点ポイント：あげた分の 2Y/3 を使って 2Y/3 - 3 と誤答すると 0 点。","fill","2/3をあげた「残り（1/3）」を文字式で表す",null],[2,"上底が 5 cm、下底が上底の 1.5 倍、面積が 37.5 cm² の台形があります。この台形の高さは何 cm ですか。（必ず方程式を立てて計算しなさい）","6 cm",[],"下底 = 5 × 1.5 = 7.5 cm。台形の高さを h cm とします。\n(5 + 7.5) × h ÷ 2 = 37.5\n12.5h = 75\nh = 6\n答え：この台形の高さは 6 cm です。 ｜ 採点ポイント：方程式を立てて答えること。× 2 の忘れに注意。","word","方程式を使って台形の面積から高さを逆算する",null],[2,"けんたくんは P 円持っています。そのお金を 3 等分し、1 つ分を弟にあげて、残りの 2 つ分を自分のものとし、その中から 50 円を使って果物を買いました。けんたくんの手元に残ったお金を表す文字式はどれですか。","2P/3 - 50",["3P/2 - 50","P/3 - 50","(2P - 50)/3"],"自分の分は 2/3 すなわち 2P/3 円で、そこから 50 円を使ったので 2P/3 - 50 になります。 ｜ 採点ポイント：2P/3 - 50 を選べば正解。","mc","等分して買い物した残金を文字式で表す（2P/3 - 50）",null],[3,"67 = 7.7 + (★ / 11) ÷ (5 / 11) のとき、★ = ？","296.5",["373.5","343.5","303"],"先に (★/11) ÷ (5/11) = ★/5 と簡単にします。\n★/5 = 67 - 7.7 = 59.3。\n★ = 59.3 × 5 = 296.5。 ｜ 採点ポイント：296.5 を選べば正解。分母の 11 を約分するのがポイント。","mc","小数と分数のわり算が混ざった式から記号の値を逆算",null],[3,"おもちゃ屋さんの今年の売り上げは去年より 25% 増え、今年の売り上げは 150 000 円でした。去年の売り上げはいくらでしたか。（必ず方程式を立てて計算しなさい）","120 000 円",[],"去年の売り上げを x 円とします。\nx × (1 + 25%) = 150 000\n1.25x = 150 000\nx = 120 000\n答え：去年の売り上げは 120 000 円でした。 ｜ 採点ポイント：150 000 × (1 - 25%) = 112 500 円とする誤答が非常に多い（0 点）。","word","割合増加（x + 25%x = 1.25x）を方程式で逆算する問題",null],[1,"方程式を解きなさい：1.8E + 1.2 = 10.2、E = ______。","5",[],"1.8E = 10.2 - 1.2 = 9、E = 9 ÷ 1.8 = 5。確かめ算：1.8 × 5 + 1.2 = 9 + 1.2 = 10.2。 ｜ 採点ポイント：答えが正しければ正解。","fill","方程式を解いて確かめ算をする",null]],"MATH-P6-15-AVERAGE":[[1,"(a) 33、34、35、36、37 の平均を求めなさい：______；(b) 24、26、28、30 の平均を求めなさい：______。","(a) 35；(b) 27",[],"等間隔に並ぶ数（等差数列）の平均は「（最初の数＋最後の数）÷ 2」で求められます：(a) (33 + 37) ÷ 2 = 35；(b) (24 + 30) ÷ 2 = 27。 ｜ 採点ポイント：各空欄 1 点。","fill","等間隔に並ぶ数の平均の速算（真ん中の値が平均）",null],[2,"(a) 11、17、12、0、14、6 の平均を求めなさい：______；(b) 86、90、0、76 の平均を求めなさい：______。","(a) 10；(b) 63",[],"(a) 個数は全部で 6 個（0 も必ず個数に入れます）：(11 + 17 + 12 + 0 + 14 + 6) ÷ 6 = 60 ÷ 6 = 10；\n(b) 個数は全部で 4 個：(86 + 90 + 0 + 76) ÷ 4 = 252 ÷ 4 = 63。 ｜ 採点ポイント：0 を個数から抜いて 5 や 3 でわると 0 点。","fill","平均の必須ルール：「0」も必ず個数（分母）に含める",null],[1,"次の 6 つの数の平均を求めなさい：22、0、5.5、5.5、9、9。平均は ______ です。","8.5",[],"合計 = 22 + 0 + 5.5 + 5.5 + 9 + 9 = 51、平均 = 51 ÷ 6 = 8.5。 ｜ 採点ポイント：0 を数え忘れて 5 でわり 10.2 とすると 0 点。","fill","0と小数を含むデータの平均",null],[1,"あかりさんの 5 回の英語の小テストの平均点は 89 点でした。最初の 4 回の点数がそれぞれ 82 点、95 点、92 点、86 点のとき、5 回目の点数は何点でしたか。","90 点",[],"5 回目の点数：89 × 5 - (82 + 95 + 92 + 86) = 445 - 355 = 90（点）\n答え：5 回目の点数は 90 点でした。 ｜ 採点ポイント：式・途中計算・答えの文がそろっていること。","word","5回の平均点と最初の4回から5回目の点数を逆算する",null],[1,"ある地域に高齢者が 3765 人住んでおり、その平均年齢は 65 歳です。1 年後もこの 3765 人全員が同じ地域に住んでいるとすると、1 年後の平均年齢はどう変わりますか。","1 歳増える",["変わらない","1 歳減る","計算できない"],"全員が 1 歳年をとる（すべてのデータに 1 を足す）ため、人数 3765 人に関係なく平均年齢も必ず 1 歳増えて 66 歳になります。 ｜ 採点ポイント：「1 歳増える」を選べば正解。","mc","すべての値が1増えれば平均も1増える性質",null],[2,"6 人の児童の平均身長は 170 cm で、そのうち 5 人の身長はそれぞれ 150 cm、165 cm、165 cm、175 cm、175 cm です。この 6 人の中で、最も背が高い人と最も背が低い人の身長の差は何 cm ですか。","40 cm",[],"6 人目の身長 = 170 × 6 - (150 + 165 + 165 + 175 + 175) = 1020 - 830 = 190（cm）（最も高い）\n最高と最低の差：190 - 150 = 40（cm）\n答え：身長の差は 40 cm です。 ｜ 採点ポイント：6 人目の 190 cm を求めた後、最低の 150 cm を引き忘れないこと。","word","6人目の身長を逆算してから最高と最低の差を求める",null],[2,"9 個の数の平均が 1.5 です。そのうち 3 個はすべて 2、別の 4 個はすべて 1.2、さらに 1 個は 0 です。残りの最後の 1 個の数は ______ です。","2.7",[],"9 個の合計 = 1.5 × 9 = 13.5。わかっている 8 個の合計 = 2 × 3 + 1.2 × 4 + 0 = 6 + 4.8 = 10.8。残りの 1 個 = 13.5 - 10.8 = 2.7。 ｜ 採点ポイント：答えが正しければ正解。","fill","9個の合計から分かっている8個（0を含む）を引いて残り1個を求める",null],[2,"お兄ちゃんの月曜日から金曜日までの 1 日あたりの平均支出は 85 円でした。月曜日は 55 円、水曜日は 79 円、金曜日は 205 円使い、木曜日の支出は火曜日より 12 円多いことがわかっています。\n(a) 火曜日の支出は ______ 円です；(b) 木曜日の支出は ______ 円です。","(a) 37；(b) 49",[],"5 日間の合計支出 = 85 × 5 = 425 円。火曜日と木曜日の合計 = 425 - (55 + 79 + 205) = 86 円。\n和差算より、火曜日 = (86 - 12) ÷ 2 = 37 円、木曜日 = 37 + 12 = 49 円。 ｜ 採点ポイント：各空欄 1 点。","fill","5日間の平均と和差算を組み合わせて2日分の支出を求める",null],[2,"6 人の友だちのおこづかいは、けんた 35 円、みほ 50 円、つよし 43 円、だいき 27 円、こうじ 38 円で、はなこの分はわかっていません。6 人の平均のおこづかいが「43 円より多く 50 円より少ない」とき、はなこのおこづかいとしてあり得るのはどれですか。","79 円",["52 円","115 円","150 円"],"5 人の合計 = 35 + 50 + 43 + 27 + 38 = 193 円。\n6 人の合計は 43 × 6 = 258 円より多く 50 × 6 = 300 円より少ない範囲です。\nよって、はなこは 258 - 193 = 65 円より多く 300 - 193 = 107 円より少ない必要があり、79 円だけが条件に合います。 ｜ 採点ポイント：79 円を選べば正解。","mc","平均の範囲（43円超〜50円未満）から6人目の金額の範囲を逆算",null],[1,"7 人の児童のテストの点数はそれぞれ 50、63、72、41、59、0、33 でした。この 7 人の平均点を求めなさい（割り切れない場合は最も簡単な帯分数で答えなさい）：______ 点。","45 と 3/7",[],"合計点 = 50 + 63 + 72 + 41 + 59 + 0 + 33 = 318 点。0 点も数えて 7 でわるので、318 ÷ 7 = 45 と 3/7 点。 ｜ 採点ポイント：0 点を除いて 6 でわり 53 点とすると 0 点。","fill","0を含めて割り切れない平均を最も簡単な帯分数で表す",null],[3,"合唱団は全部で 42 人おり、全体の平均年齢は 12.4 歳です。そのうち男子が 30 人で、男子の平均年齢が 12 歳のとき、女子の平均年齢は何歳ですか。","13.4 歳",[],"全体の年齢の合計 = 12.4 × 42 = 520.8（歳）。\n男子の年齢の合計 = 12 × 30 = 360（歳）。\n女子の人数 = 42 - 30 = 12（人）。\n女子の平均年齢 = (520.8 - 360) ÷ 12 = 160.8 ÷ 12 = 13.4（歳）。\n答え：女子の平均年齢は 13.4 歳です。 ｜ 採点ポイント：男女の人数が違うのに 12.4 × 2 - 12 = 12.8 歳と計算すると 0 点。","word","人数が異なる2グループの加重平均から女子の平均年齢を逆算",null],[3,"お父さんの上半期（1 月〜6 月）の月収はそれぞれ 30 050、21 670、22 690、15 730、30 000、42 000 円でした。上半期の平均月収を 30 000 円に引き上げるためには（他の 5 か月は変えない）、4 月の収入を ______ 円にする必要があります。","33 590",[],"目標の半年合計 = 30 000 × 6 = 180 000 円。他の 5 か月の合計 = 30050 + 21670 + 22690 + 30000 + 42000 = 146 410 円。\nよって 4 月は 180 000 - 146 410 = 33 590 円にする必要があります。 ｜ 採点ポイント：「いくらにするか」であって「いくら増やすか（17 860 円）」ではないことに注意。","fill","目標の平均月収（30000円）から特定の1か月の値を逆算",null],[2,"パン屋さんでエッグタルトが半ダース 25.20 円、フルーツタルトが 1 個 12.80 円で売られています。\n(a) エッグタルト 1 個あたりの平均の値段は、フルーツタルト 1 個より ______ 円安いです；\n(b) 今日、フルーツタルトは「3 個買うと 1 個無料」のセール中です。お母さんがフルーツタルトを 8 個手に入れて 100 円を払ったとき、おつりは ______ 円です。","(a) 8.6；(b) 23.2",[],"(a) 半ダース = 6 個。エッグタルト 1 個 = 25.2 ÷ 6 = 4.2 円。差は 12.8 - 4.2 = 8.6 円。\n(b) 3 個買うと 1 個無料（4 個セットで 3 個分の代金）なので、8 個は 2 セット、つまり 6 個分の代金：12.8 × 6 = 76.8 円。おつりは 100 - 76.8 = 23.2 円。 ｜ 採点ポイント：各空欄 1 点。","fill","半ダース（6個）の単価計算と「3個買うと1個無料」のおつり",null]],"MATH-P6-17-PIECHART":[[1,"「学年 120 人が最も好きな掲示板の背景色」の円グラフを見て答えなさい：赤 30%、青 25%、黄 20%、緑 20%、その他 5%。\n(a) 赤を選んだ人は ______ 人です；\n(b) 青を選んだ人は、その他を選んだ人より ______ 人多いです。","(a) 36；(b) 24",[],"(a) 120 × 30% = 36 人；(b) 120 × (25% - 5%) = 120 × 20% = 24 人。 ｜ 採点ポイント：各空欄 1 点。","fill","円グラフの各百分率と全体人数から人数を求める",{"kind":"pie_chart","title":"学年 120 人が最も好きな掲示板の背景色","total":120,"slices":[{"label":"赤","pct":30},{"label":"青","pct":25},{"label":"黄","pct":20},{"label":"緑","pct":20},{"label":"その他","pct":5}]}],[2,"「180 人の児童の登校方法」の円グラフ（中心角の大きさを表示）を見て答えなさい：電車 144°、バス 90°、スクールバス 72°、徒歩 54°。\n(a) 電車で登校する児童は全体の ______ % です；\n(b) スクールバスで登校する児童は ______ 人です。","(a) 40；(b) 36",[],"(a) (144° / 360°) × 100% = 40%；(b) 180 × (72° / 360°) = 180 × 1/5 = 36 人。 ｜ 採点ポイント：各空欄 1 点。","fill","円グラフの中心角（全体360°）から百分率と人数を求める",{"kind":"pie_chart_angles","title":"児童の登校方法（円グラフ）","total":180,"slices":[{"label":"電車","deg":144},{"label":"バス","deg":90},{"label":"スクールバス","deg":72},{"label":"徒歩","deg":54}]}]],"MATH-P6-16-LINEDESC":[[1,"「鈴木家の過去半年の毎月の電気使用量」の折れ線グラフ（縦軸は 1 大目盛り 50 kWh で 5 小目盛りに分割）を見て答えなさい：1 月 240、2 月 210、3 月 210、4 月 260、5 月 320、6 月 380 kWh。\n(a) 縦軸の 1 小目盛りは ______ kWh を表します；\n(b) ______ 月と ______ 月の電気使用量は同じです；\n(c) 隣り合う 2 か月で電気使用量の増え方が最も大きいのは ______ 月から ______ 月です（______ kWh 増えました）。","(a) 10；(b) 2、3；(c) 4 から 5（または 5 から 6、どちらも 60 kWh）",[],"(a) 50 ÷ 5 = 10 kWh；(b) 2 月と 3 月がどちらも 210 kWh（水平な線）；(c) 4→5 月と 5→6 月がどちらも 60 kWh 増加で最大。 ｜ 採点ポイント：(a) 1 点；(b) 両方正解で 1 点；(c) 4 から 5 または 5 から 6 と 60 kWh を答えれば正解。","fill","折れ線グラフの目盛りの読み取りと増減の変化の読み取り",{"kind":"line_chart","title":"鈴木家の過去半年の毎月の電気使用量（kWh）","majorStep":50,"minorStep":10,"items":[{"label":"1月","value":240},{"label":"2月","value":210},{"label":"3月","value":210},{"label":"4月","value":260},{"label":"5月","value":320},{"label":"6月","value":380}]}],[1,"「レストランの下半期の割りばし使用数」の折れ線グラフ（単位：千ぜん）を見て答えなさい：7 月 28、8 月 32、9 月 26、10 月 38、11 月 20、12 月 16。\n(a) このレストランが下半期に使った割りばしは合計 ______ ぜんです；\n(b) 10 月の使用数は下半期全体の使用数の ______ です（最も簡単な分数で答えなさい）。","(a) 160 000；(b) 19/80",[],"(a) (28 + 32 + 26 + 38 + 20 + 16) × 1000 = 160 000 ぜん；(b) 38/160 = 19/80。 ｜ 採点ポイント：(a) で単位の「千ぜん」をかけ忘れて 160 と書くと 0 点。","fill","折れ線グラフの単位（千ぜん）に注意して合計と既約分数の割合を求める",{"kind":"line_chart","title":"レストランの下半期の割りばし使用数（千ぜん）","majorStep":10,"minorStep":2,"items":[{"label":"7月","value":28},{"label":"8月","value":32},{"label":"9月","value":26},{"label":"10月","value":38},{"label":"11月","value":20},{"label":"12月","value":16}]}],[1,"ある出版社が昨年出版した各教科の本は、国語 8000 冊、英語 6500 冊、音楽 2000 冊、情報 4500 冊でした。\n(a) 昨年の音楽の本の発行部数は、国語の本の発行部数の ______ % です；\n(b) 今年上半期の算数の本の発行部数は昨年の英語の本の 40% で、______ 冊発行されました。","(a) 25；(b) 2600",[],"(a) 2000 ÷ 8000 × 100% = 25%；(b) 6500 × 40% = 2600 冊。 ｜ 採点ポイント：各空欄 1 点。","fill","統計データと百分率を組み合わせた計算",null],[1,"鍋料理屋が先週売った具材は、肉類 944 皿、つみれ類 632 皿、野菜類 698 皿、ぎょうざ類 377 皿でした。それぞれの数を四捨五入して「百の位までのがい数」にすると、野菜類は約 ______ 皿、ぎょうざ類は約 ______ 皿です。","700、400",[],"698 は十の位が 9 なので切り上げて 700、377 は十の位が 7 なので切り上げて 400 です。 ｜ 採点ポイント：各空欄 1 点。","fill","四捨五入して百の位までのがい数（近似値）にする",null]],"MATH-P6-11-PROTRACTOR":[[1,"1 つの周角（1 回転の角）= ______ ° = 平角 ______ 個分 = 直角 ______ 個分。","360、2、4",[],"周角は 360°、平角は 180°、直角は 90°。360 ÷ 180 = 2、360 ÷ 90 = 4。 ｜ 採点ポイント：各空欄 1 点。","fill","周角・平角・直角の大きさと倍数の関係",null],[1,"次のうち、「優角」にあてはまる角度はどれですか。","245°",["90°","175°","180°"],"優角とは 180° より大きく 360° より小さい角のことです（180° は平角、175° は鈍角）。よって 245° が優角です。 ｜ 採点ポイント：245° を選べば正解。","mc","優角の定義（180°より大きく360°より小さい角）",null],[1,"分度器で角 PQR の内側の鈍角を測ると 115° でした。このとき、「優角 PQR」の大きさは ______ ° です。","245",[],"優角 PQR = 360° - 115° = 245°。 ｜ 採点ポイント：内側の角 115° をそのまま書くと 0 点。","fill","優角の測り方の工夫：360°から内側の角を引く",{"kind":"reflex_angle_measure","innerDeg":115,"reflexDeg":245,"label":"PQR"}],[1,"れんくんは今、南東を向いています。左回りに 270° 回転すると、______ を向きます。","南西",[],"左回り（反時計回り）に 270° 回転することは、右回り（時計回り）に 90° 回転することと同じです。南東から時計回りに 90° 回ると南西になります。 ｜ 採点ポイント：答えが正しければ正解。","fill","左回り270°は右回り90°と同じ（方位の回転）",null]],"MATH-P6-14-ROTSYM":[[1,"(a) 正五角形には対称の軸が全部で ______ 本あります；(b) 正六角形には対称の軸が全部で ______ 本あります；(c) 円には対称の軸が全部で ______ 本あります。","(a) 5；(b) 6；(c) 無数（何本でも）",[],"正 n 角形には n 本の対称の軸があります。円の中心を通る直線はすべて対称の軸になるため、無数にあります。 ｜ 採点ポイント：各空欄 1 点。","fill","正多角形と円の線対称（対称の軸の本数）",null],[2,"長方形の中で、左下の頂点から右上の頂点まで曲がった曲線を引き、長方形を左上の部分 X と右下の部分 Y に分けました。次の説明のうち正しいものはどれですか。","X と Y の周りの長さは等しい",["X の周りの長さは Y より短い","X の周りの長さは Y より長い","比べられない"],"X の周りの長さ = 縦 1 辺 + 横 1 辺 + 共通の曲線、Y の周りの長さ = 縦 1 辺 + 横 1 辺 + 同じ共通の曲線なので、X と Y の周りの長さはまったく等しいです（面積は違っても周りの長さは等しい）。 ｜ 採点ポイント：「X と Y の周りの長さは等しい」を選べば正解。見た目の面積の大小に惑わされないこと。","mc","対角を曲線で分けた長方形の2領域は面積が違っても周りの長さは等しい",{"kind":"rect_split_curve_perim","parts":["X","Y"]}]],"MATH-P6-13-CROSSSEC":[[1,"六角柱において、辺の数は頂点の数の ______ 倍です（小数または分数で答えなさい）。","1.5（または 1 と 1/2）",[],"六角柱は辺が 18 本、頂点が 12 個なので、18 ÷ 12 = 1.5 倍です（どの n 角柱でも 3n ÷ 2n = 1.5 倍になります）。 ｜ 採点ポイント：答えが正しければ正解。","fill","六角柱の辺の数と頂点の数の比（18÷12=1.5倍）",null],[1,"面の数が 10 個、辺の数が 18 本、頂点の数が 10 個ある立体はどれですか。______。","九角錐",[],"頂点の数 = 面の数 = 10 なので、(10 - 1) = 九角錐です。確かめとして辺の数は 2 × 9 = 18 本となり一致します。 ｜ 採点ポイント：「九角錐」と正しく書くこと。","fill","面10・辺18・頂点10から九角錐を特定する",null],[1,"円柱の面は全部で ______ 個あり、そのうち平面が ______ 個、曲面が ______ 個です。","3、2、1",[],"円柱には上下 2 つの円形の平面と、側面の 1 つの曲面があり、合わせて 3 つの面があります。 ｜ 採点ポイント：各空欄 1 点。","fill","円柱の面の構成（平面2＋曲面1＝計3面）",null],[2,"立方体は直方体の特別な一種です。したがって、直方体は「最大で」______ 個の正方形の面を持つことができます。また、立方体ではない直方体の場合、正方形の面は最大で ______ 個です。","6、2",[],"立方体も直方体に含まれるため、直方体は最大 6 個の正方形の面を持ちます。立方体でない場合、向かい合う 1 組の面（2 面）を正方形にでき、残りの 4 つの側面は正方形ではない長方形になります。 ｜ 採点ポイント：各空欄 1 点。","fill","包摂関係：立方体は直方体の一種（正方形の面は最大6個／立方体以外は最大2個）",null],[2,"三角柱の模型（玉 6 個、棒 9 本）と四角錐の模型（玉 5 個、棒 8 本）を分解して材料を合わせ、八角錐を 1 つ作り直しました。最後に余る材料は、玉 ______ 個と棒 ______ 本です。","2、1",[],"材料の合計：玉 6 + 5 = 11 個、棒 9 + 8 = 17 本。\n八角錐に必要な数：玉 8 + 1 = 9 個、棒 8 × 2 = 16 本。\n余り：玉 11 - 9 = 2 個、棒 17 - 16 = 1 本。 ｜ 採点ポイント：各空欄 1 点。","fill","三角柱と四角錐の骨組みを分解して八角錐に組み替えた余り",null],[3,"横 1 m、縦 60 cm の長方形の厚紙から、「1-4-1」型（横 4 マス、縦 3 マス）の立方体の展開図を切り取ります。この展開図を組み立ててできる立方体の 1 辺の長さは、最大で ______ cm にできます。","20",[],"1 m = 100 cm。\n横方向に 4 マス並べるので、1 マス最大 100 ÷ 4 = 25 cm。\n縦方向に 3 マス並べるので、1 マス最大 60 ÷ 3 = 20 cm。\n縦横の両方の条件を満たす必要があるため小さい方をとり、立方体の 1 辺は最大 20 cm です。 ｜ 採点ポイント：横だけを見て 100 ÷ 4 = 25 cm とすると、縦が 3 × 25 = 75 > 60 ではみ出すため 0 点。","fill","縦横両方の制限を受ける長方形の紙からの立方体展開図の切り出し",{"kind":"paper_cut_cube_net","paperLenCm":100,"paperWidCm":60,"netCols":4,"netRows":3}],[3,"数字カード「5、6、9、1、7、3、8」の中から 6 枚を選んで並べ、「6 で割り切れる」最大の 6 けたの整数を作りなさい：______","987 516",[],"7 枚の数字の和 = 5 + 6 + 9 + 1 + 7 + 3 + 8 = 39（3 の倍数）。1 枚除いた残りの 6 枚も 3 の倍数にするには、3 の倍数（3、6、9）のいずれかを除く必要があります。数を最大にするため最小の「3」を除くと、残りは 9、8、7、6、5、1（和は 36）。さらに 2 で割り切れるように小さい方の偶数 6 を一の位に置き、残りを大きい順に並べると 987 516 になります。 ｜ 採点ポイント：2 と 3 の両方の倍数条件を満たす唯一の最大値は 987 516。","fill","7枚のカードから6枚選び6の倍数（2かつ3の倍数）の最大数を作る",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P6"][tid] = B["P6"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P6"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "ja") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
