(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['ja']=r.LM_MATH_BANKS_BY_LANG['ja']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 4 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
        '<text x="130" y="122" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">長め ' + L + ' ' + u + '</text>' +
        '<text x="38" y="68" text-anchor="end" font-size="11.5" font-weight="800" fill="#0F172A">' + W + ' ' + u + '</text>' +
        '<text x="130" y="74" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369A1">へこみの幅 ' + notchW + ' ' + u + '</text>' +
        '<text x="105" y="45" font-size="10.5" font-weight="800" fill="#DC2626">深さ ' + notchD + ' ' + u + '</text>' +
      '</svg>';
    },

    // 4. 3x3 八方向地圖（items: { NW, N, NE, W, C, E, SW, S, SE }，附正北方向標）
    compassGrid: function (items) {
      var order = [
        [items.NW || '', items.N || '', items.NE || ''],
        [items.W || '', items.C || '中心', items.E || ''],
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
        '<text x="264" y="14" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">北</text>';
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || '数量') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['ja'];
  B.P4 = B.P4 || {};

  function lcm(a, b) { return Math.round((a * b) / H.gcd(a, b)); }

  // =========================================================================
  // 01. MATH-P4-01-MUL2D：兩位數乘兩／三位數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-01-MUL2D'] = [
    function () { // T01 兩位數 × 整十數
      var a = H.ri(23, 79), b = H.ri(2, 9) * 10, ans = a * b;
      return H.mkQ(1, '計算方法:' + a + ' × ' + b + ' ＝',
        String(ans), [String(ans / 10), String(ans + b), String(ans - a)],
        'まずは数えよう ' + a + ' × ' + (b / 10) + ' ＝ ' + (a * b / 10) + '、さらに積の末尾に 0 を 1 つ付けて、 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數 × 兩位數（基本直式）
      var a = H.ri(21, 59), b = H.ri(13, 38);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      var ans = a * b;
      return H.mkQ(1, '計算方法:' + a + ' × ' + b + ' ＝',
        String(ans), [String(a * (b % 10) + a * Math.floor(b / 10)), String(ans + 10), String(ans - 10)],
        '筆算で分解すると：' + a + ' × ' + (b % 10) + ' ＝ ' + (a * (b % 10)) + '；' + a + ' × ' + (Math.floor(b / 10) * 10) + ' ＝ ' + (a * Math.floor(b / 10) * 10) + '、たし合わせると ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 三位數 × 兩位數（基本）
      var a = H.ri(123, 349), b = H.ri(12, 34);
      if (b % 10 === 0) b += 3;
      var ans = a * b;
      return H.mkQ(1, '計算方法:' + a + ' × ' + b + ' ＝',
        String(ans), [String(ans + 100), String(ans - 100), String(ans + b)],
        a + ' × ' + (b % 10) + ' ＝ ' + (a * (b % 10)) + '、さらに ' + a + ' × ' + (Math.floor(b / 10) * 10) + ' ＝ ' + (a * Math.floor(b / 10) * 10) + 'をたして、合計 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 中間有 0 的三位數 × 兩位數
      var h = H.ri(2, 6), u = H.ri(3, 9), a = h * 100 + u, b = H.ri(14, 36);
      if (b % 10 === 0) b += 2;
      var ans = a * b;
      return H.mkQ(1, '計算方法:' + a + ' × ' + b + ' ＝',
        String(ans), [String((h * 10 + u) * b), String(ans + 100), String(ans - 10)],
        '十の位の 0 にどの数をかけても 0 になるので、一の位からのくり上がりをたすのを忘れないように：' + a + ' × ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 末尾有 0 的簡便計算（兩因數尾均有 0）
      var a = H.ri(12, 45) * 10, b = H.ri(2, 8) * 10, ans = a * b;
      return H.mkQ(1, '計算方法:' + a + ' × ' + b + ' ＝',
        String(ans), [String(ans / 10), String(ans * 10), String(ans + 100)],
        'まずは数えよう ' + (a / 10) + ' × ' + (b / 10) + ' ＝ ' + ((a / 10) * (b / 10)) + '、さらに 0 を 2 つ付けて、 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 兩位數乘兩位數估算
      var a = H.pick([29, 31, 49, 51, 69]), b = H.pick([19, 21, 39, 41]);
      var est = Math.round(a / 10) * 10 * Math.round(b / 10) * 10;
      return H.mkQ(1, '次のうち、「' + a + ' × ' + b + '」のおよその計算の結果にいちばん近い数はどれですか？',
        String(est), [String(est / 10), String(est + 400), String(Math.max(100, est - 300))],
        a + ' ≈ ' + (Math.round(a / 10) * 10) + '，' + b + ' ≈ ' + (Math.round(b / 10) * 10) + '、およそ ' + est + '。', { mode: 'mc' });
    },
    function () { // T07 乘法直式第二行代表意義（十位補 0 概念）
      var a = H.ri(32, 68), b = H.ri(23, 47);
      if (b % 10 === 0) b += 4;
      var tens = Math.floor(b / 10);
      return H.mkQ(1, '筆算で「' + a + ' × ' + b + '」を計算するとき、かける数の十の位の数字「' + tens + '」で ' + a + 'をかけるのは、じっさいにはどの式を計算していることになりますか？',
        a + ' × ' + (tens * 10), [a + ' × ' + tens, a + ' × ' + (b % 10), a + ' ＋ ' + (tens * 10)],
        'かける数の十の位にある ' + tens + ' は ' + (tens * 10) + 'なので、2 段目の部分積は ' + a + ' × ' + (tens * 10) + ' ＝ ' + (a * tens * 10) + '。', { mode: 'mc' });
    },
    function () { // T08 乘法結合律巧算（25 × 4 / 125 × 8）
      var pack = H.pick([
        [25, 4, H.ri(13, 37)],
        [125, 8, H.ri(11, 29)]
      ]);
      var ans = pack[0] * pack[1] * pack[2];
      return H.mkQ(1, 'くふうして計算：' + pack[0] + ' × ' + pack[2] + ' × ' + pack[1] + ' ＝',
        String(ans), [String(ans / 10), String(ans + 100), String(pack[2] * 10)],
        'まずは数えよう ' + pack[0] + ' × ' + pack[1] + ' ＝ ' + (pack[0] * pack[1]) + '、さらに ' + pack[2] + ' もちろん ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物總價（單價 × 數量）
      var item = H.pick(H.ITEMS_STATIONERY), p = H.ri(14, 38), q = H.ri(12, 28);
      var tot = p * q;
      return H.mkQ(1, '学校は ' + q + ' セットの' + item + 'を注文し、1 セット ' + p + ' 元です。合わせて何元はらいますか？',
        tot + ' ユアン', [(tot + p) + ' ユアン', (tot - q) + ' ユアン', (p + q) + ' ユアン'],
        '合計金額 ＝ ' + p + ' × ' + q + ' ＝ ' + tot + ' 円です。', { mode: 'fill' });
    },
    function () { // T10 座位排數總人數
      var rows = H.ri(16, 28), seats = H.ri(18, 32), tot = rows * seats;
      return H.mkQ(1, '講堂にいすを ' + rows + ' 列並べました。1 列に ' + seats + ' 脚ずつあります。講堂にいすは全部で何脚ありますか？',
        tot + ' 張', [(rows + seats) + ' 張', (tot + seats) + ' 張', (tot - rows) + ' 張'],
        '合計 ＝ ' + seats + ' × ' + rows + ' ＝ ' + tot + ' チャン。', { mode: 'fill' });
    },
    function () { // T11 兩位數乘兩位數積的位數
      return H.mkQ(1, 'どの「2 けたの数」と別の「2 けたの数」をかけても、その答え（積）は何けたの数になりますか？',
        '3 けたまたは 4 けた', ['必ず 3 けた', '必ず 4 けた', '2 けたまたは 3 けた'],
        '最小：10 × 10 ＝ 100（3 けた）、最大：99 × 99 ＝ 9801（4 けた）なので、3 けたまたは 4 けたにしかなりません。', { mode: 'mc' });
    },
    function () { // T12 四格面積法拆解對應
      var a = H.pick([23, 34, 42, 53]), b = H.pick([16, 27, 38]);
      var a1 = Math.floor(a / 10) * 10, a2 = a % 10, b1 = Math.floor(b / 10) * 10, b2 = b % 10;
      var ans = a * b;
      return H.mkQ(1, '4 マスに分ける方法で ' + a + ' × ' + b + 'を計算するとき、 ' + a + ' を (' + a1 + ' ＋ ' + a2 + '）、 ' + b + ' を (' + b1 + ' ＋ ' + b2 + '）、4つのますの積の合計はいくつですか？',
        String(ans), [String(a1 * b1 + a2 * b2), String(ans + 10), String(ans - 10)],
        '4つのますはそれぞれ ' + (a1 * b1) + ' ＋ ' + (a1 * b2) + ' ＋ ' + (a2 * b1) + ' ＋ ' + (a2 * b2) + ' ＝ ' + ans + '（交差する2つのますも忘れずに計算しましょう！）。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 乘積末尾有多少個 0（25×40 / 150×40）
      var pack = H.pick([
        [25, 40, '3回', '1000'],
        [50, 60, '3回', '3000'],
        [125, 80, '4', '10000'],
        [250, 40, '4', '10000']
      ]);
      return H.mkQ(2, '式「' + pack[0] + ' × ' + pack[1] + '」の積の末尾には「0」が全部で何個つきますか？（かけ算のあとで新しい0ができることに気をつけましょう！）',
        pack[2], ['1 枚', '2 枚', '5'],
        pack[0] + ' × ' + pack[1] + ' ＝ ' + pack[3] + '、最後に全部で ' + pack[2] + ' 0（2つの数にもともとある0だけを数えないようにしましょう！）。',
        { mode: 'mc', trap: 'かけ算で末尾に新しい0が増える' });
    },
    function () { // T14 [陷阱] 隱藏數量「一打 / 一星期 / 半年 / 來回」
      var name = H.pick(H.NAMES), perDay = H.ri(18, 35);
      var weeks = H.ri(2, 4), days = weeks * 7, tot = perDay * days;
      return H.mkQ(2, name + '毎日 ' + perDay + ' 文字ずつ漢字を書く練習を、 ' + weeks + ' 週間続けました。全部で何文字書きましたか？',
        tot + ' 一つ', [(perDay * weeks) + ' 一つ', (perDay * weeks * 5) + ' 一つ', (tot + perDay) + ' 一つ'],
        '1週間 ＝ 7日なので、' + weeks + ' 週間 ＝ ' + days + ' 日；全部で ' + perDay + ' × ' + days + ' ＝ ' + tot + ' 文字です。',
        { mode: 'fill', trap: 'かくされた数（1週間＝7日）' });
    },
    function () { // T15 [陷阱] 買 12 套送 1 套 / 每盒 12 件（一打半＝18）
      var price = H.ri(14, 28), ans = price * 18;
      var snack = H.pick(['エッグタルト', 'パン', 'アップル', 'オレンジ']);
      return H.mkQ(2, '1つの' + snack + 'は ' + price + ' 円です。たなかさんは「1ダース半」買いました。代金は全部でいくらですか？',
        ans + ' ユアン', [(price * 12) + ' ユアン', (price * 6) + ' ユアン', (price * 15) + ' ユアン'],
        '「1ダース半」＝ 12 ＋ 6 ＝ 18 個；合計 ＝ ' + price + ' × 18 ＝ ' + ans + ' 円です。',
        { mode: 'fill', trap: 'かくされた数（1ダース半＝18）' });
    },
    function () { // T16 [陷阱] 單程與來回距離（每天來回 × 星期）
      var dist = H.ri(125, 245), days = H.pick([12, 14, 15]);
      var ans = dist * 2 * days;
      return H.mkQ(2, 'けんたさんの家から学校までは ' + dist + ' mです。けんたさんは毎日歩いて登下校し、「1日1往復」します。' + days + ' 日間の登校日で、全部で何m歩きましたか？',
        ans + ' m', [(dist * days) + ' m', (ans + dist) + ' m', (dist * 4 * days) + ' m'],
        '1日の往復の道のり ＝ ' + dist + ' × 2 ＝ ' + (dist * 2) + ' m、' + days + ' 日間で全部で ' + (dist * 2) + ' × ' + days + ' ＝ ' + ans + ' m歩きました（2をかけるのを忘れないようにしましょう！）。',
        { mode: 'fill', trap: '往復で2をかけ忘れ' });
    },
    function () { // T17 [陷阱] 多餘資訊干擾（人數與單價）
      var books = H.ri(16, 28), pBook = H.ri(32, 48), pBag = H.ri(120, 180);
      var ans = books * pBook;
      return H.mkQ(2, '本屋さんでは、百科事典が1さつ ' + pBook + ' 円、ランドセルが1つ ' + pBag + ' 円で売られています。図書館では百科事典だけを ' + books + ' さつ買いました。代金は全部でいくらですか？',
        ans + ' ユアン', [(ans + pBag) + ' ユアン', (books * pBag) + ' ユアン', (books * (pBook + pBag)) + ' ユアン'],
        'ランドセルのねだんは不要な情報です。合計 ＝ ' + pBook + ' × ' + books + ' ＝ ' + ans + ' 円です。',
        { mode: 'fill', trap: '不要な情報干渉' });
    },
    function () { // T18 [陷阱] 積的變化規律（一個因數看錯位或擴大）
      var a = H.ri(16, 34), wrongB = 21, rightB = 12;
      var diff = a * (wrongB - rightB);
      return H.mkQ(2, 'さくらさんは「' + a + ' × 12」を計算するとき、うっかり12を21と見まちがえてしまいました。計算した答えは、正しい答えよりいくつ大きくなりますか？',
        String(diff), [String(a * 12), String(a * 21), String(9)],
        '多くかけすぎた分は (21 － 12) ＝ 9 個分の ' + a + 'なので、多くなった分は ' + a + ' × 9 ＝ ' + diff + '。',
        { mode: 'fill', trap: 'かける数の見まちがえと差' });
    },
    function () { // T19 [高階] 團體購票（主角和 N 位朋友 + 成人票，列式應用題）
      var name = H.pick(H.NAMES), friends = H.ri(11, 17);
      var kids = friends + 1; // 主角 + 朋友！
      var pKid = H.ri(24, 38), pAdult = H.ri(55, 75), adults = 2;
      var tot = kids * pKid + adults * pAdult;
      return H.mkQ(3, '（式を書く文章題）遊園地の入園料は、大人1人 ' + pAdult + ' 円、子ども1人 ' + pKid + ' 円です。先生2人が ' + name + ' そして ' + friends + ' 人の児童を引率して遊園地へ行きます。全員の入園料は全部でいくらですか？',
        tot + ' ユアン', [(friends * pKid + adults * pAdult) + ' ユアン', (kids * pKid) + ' ユアン', ((kids + adults) * pKid) + ' ユアン'],
        '子どもの合計人数 ＝ ' + name + '（1人）＋ ' + friends + ' 人のともだち ＝ ' + kids + ' 人！式：' + pAdult + ' × ' + adults + ' ＋ ' + pKid + ' × (' + friends + ' ＋ 1) ＝ ' + (adults * pAdult) + ' ＋ ' + (kids * pKid) + ' ＝ ' + tot + ' 円です。',
        { mode: 'word', trap: '主人公とN人のともだち（主人公＋1の数え忘れ）' });
    },
    function () { // T20 [高階] 四位數數字卡拼最大積（高階思維）
      var pack = H.pick([
        ['2、4、6、8', '82 × 64', 82 * 64, 84 * 62],
        ['3、5、7、9', '93 × 75', 93 * 75, 95 * 73],
        ['1、4、6、9', '91 × 64', 91 * 64, 94 * 61]
      ]);
      var best = Math.max(pack[2], pack[3]);
      var bestExpr = pack[2] >= pack[3] ? pack[1] : pack[1].replace(/(\d)(\d) × (\d)(\d)/, '$1$4 × $3$2');
      return H.mkQ(3, '（チャレンジ問題）数字カード「' + pack[0] + '」をそれぞれ1回ずつ使って2けたの数を2つ作り、かけ算をします。「積が一番大きくなる」とき、その最大の積はいくつですか？',
        String(best), [String(Math.min(pack[2], pack[3])), String(best - 100), String(best + 20)],
        '大きい位には大きい2つの数字を入れ、2つの数の差が小さいほど積は大きくなります：' + bestExpr + ' ＝ ' + best + '（一の位を入れかえた2つの組を比べます：' + pack[2] + ' と ' + pack[3] + '、大きいほうの ' + best + '）。',
        { mode: 'word', trap: '最大の積を作るには2つの数の差を最小にする' });
    }
  ];

  // =========================================================================
  // 02. MATH-P4-02-DIV2D：兩位數除兩／三位數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-02-DIV2D'] = [
    function () { // T01 整十數除整百數（口算消零）
      var d = H.ri(3, 9) * 10, q = H.ri(4, 12), n = d * q;
      return H.mkQ(1, '計算方法:' + n + ' ÷ ' + d + ' ＝',
        String(q), [String(q * 10), String(q + 1), String(Math.max(1, q - 1))],
        'わられる数とわる数の末尾から0を1つずつ消します：' + (n / 10) + ' ÷ ' + (d / 10) + ' ＝ ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數除兩位數（整除）
      var d = H.ri(12, 24), q = H.ri(3, 4), n = d * q;
      return H.mkQ(1, '計算方法:' + n + ' ÷ ' + d + ' ＝',
        String(q), [String(q + 1), String(q - 1), String(q + 2)],
        d + ' × ' + q + ' ＝ ' + n + '、だから商は ' + q + '。', { mode: 'fill' });
    },
    function () { // T03 兩位數除三位數（商為一位數，整除）
      var d = H.ri(24, 48), q = H.ri(4, 9), n = d * q;
      return H.mkQ(1, '計算方法:' + n + ' ÷ ' + d + ' ＝',
        String(q), [String(q + 1), String(q - 1), String(q * 10)],
        '取ってみろ ' + d + ' を近い十の位の概数にして仮の商を立て、たしかめ算 ' + d + ' × ' + q + ' ＝ ' + n + '、商は ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數除三位數（商為兩位數，整除）
      var d = H.ri(14, 34), q = H.ri(12, 27), n = d * q;
      return H.mkQ(1, '計算方法:' + n + ' ÷ ' + d + ' ＝',
        String(q), [String(q + 1), String(q - 1), String(q + 10)],
        'まず上の2けたを ' + d + ' でわって十の位の商を求め、次の一の位をおろしてわり算を続けます：' + n + ' ÷ ' + d + ' ＝ ' + q + '。', { mode: 'fill' });
    },
    function () { // T05 有餘數的除法
      var d = H.ri(16, 32), q = H.ri(11, 24), r = H.ri(3, d - 3), n = d * q + r;
      return H.mkQ(1, '計算方法:' + n + ' ÷ ' + d + ' ＝（商とあまりを書こう）',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        d + ' × ' + q + ' ＝ ' + (d * q) + '、あまり ＝ ' + n + ' － ' + (d * q) + ' ＝ ' + r + '（あまりは必ずわる数 ' + d + '）。', { mode: 'fill' });
    },
    function () { // T06 商中間有 0 的除法（如 624 ÷ 12 ＝ 52？改 416 ÷ 13? 用 q = 20+r 不對，三位數除以兩位數商最多兩位，所以做 4 位或 3 位末尾 0！）
      var d = H.ri(15, 29), q = H.ri(2, 4) * 10, r = H.ri(2, d - 3), n = d * q + r;
      return H.mkQ(1, '計算方法:' + n + ' ÷ ' + d + ' ＝（商の一の位がわれないときは0を立てることに気をつけましょう！）',
        q + ' … ' + r, [(q / 10) + ' … ' + r, (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        '十の位の商が ' + (q / 10) + ' のあと、一の位のあまり ' + r + ' はわる数 ' + d + ' より小さいので、一の位に0を立てて、 ' + q + ' … ' + r + '。', { mode: 'fill' });
    },
    function () { // T07 判斷商是幾位數
      var d = H.ri(26, 45), n = H.ri(180, d * 10 - 15);
      return H.mkQ(1, '筆算を使わずに、「' + n + ' ÷ ' + d + '」の商は何けたの数になるか答えましょう。',
        '1けたの数', ['2けたの数', '3けたの数', '4けたの数'],
        'わられる数の上の2けた ' + Math.floor(n / 10) + ' がわる数 ' + d + 'なので、十の位に1も立たず、商は1けたになります。', { mode: 'mc' });
    },
    function () { // T08 試商方向概念（四捨法把除數看小，初商易偏大）
      var d = H.pick([21, 32, 41, 52]);
      return H.mkQ(1, 'わる数が「' + d + '」のわり算をするとき、よく切り捨て（四捨）を使って ' + d + ' を ' + (Math.floor(d / 10) * 10) + ' とみて仮の商を立てます。もし「仮の商 × わる数」がわられる数より大きくなったとき、商をどう直せばよいですか？',
        '仮の商を1小さくする', ['仮の商を1大きくする', 'あまりを商にたす', '切り上げ（五入）に変えて計算し直す'],
        '切り捨てでわる数を小さくみているため、仮の商が大きくなりやすいです。かけ算の答えが大きすぎたら、商を1小さくします。', { mode: 'mc' });
    },
    function () { // T09 除法驗算（商 × 除數 ＋ 餘數 ＝ 被除數）
      var d = H.ri(18, 35), q = H.ri(12, 22), r = H.ri(4, 15), n = d * q + r;
      return H.mkQ(1, 'ある数 ÷ ' + d + '、商は ' + q + '、あまりは ' + r + 'です。このわられる数はいくつですか？',
        String(n), [String(d * q), String(d * q - r), String(d * (q + r))],
        'わられる数 ＝ わる数 × 商 ＋ あまり ＝ ' + d + ' × ' + q + ' ＋ ' + r + ' ＝ ' + n + '。', { mode: 'fill' });
    },
    function () { // T10 餘數與除數的關係（最大餘數）
      var d = H.ri(19, 46);
      return H.mkQ(1, '式「□ ÷ ' + d + ' ＝ 15 あまり ★」で、あまり ★ は最大でいくつになりますか？',
        String(d - 1), [String(d), String(d + 1), '14'],
        'あまりは必ずわる数より小さくなるので、最大のあまり ＝ わる数 － 1 ＝ ' + d + ' － 1 ＝ ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T11 均分應用題（整除）
      var perBox = H.ri(15, 28), boxes = H.ri(12, 25), tot = perBox * boxes;
      return H.mkQ(1, '工場で月餅を ' + tot + ' 個作りました。 ' + perBox + ' 個ずつ1箱につめると、ちょうど何箱できますか？',
        boxes + ' 箱', [(boxes + 1) + ' 箱', (boxes - 1) + ' 箱', (boxes + 10) + ' 箱'],
        tot + ' ÷ ' + perBox + ' ＝ ' + boxes + ' 箱です。', { mode: 'fill' });
    },
    function () { // T12 求單價（總價 ÷ 數量）
      var item = H.pick(H.ITEMS_STATIONERY), qty = H.ri(14, 26), price = H.ri(12, 29), tot = qty * price;
      return H.mkQ(1, 'たなか先生は ' + qty + ' 着の' + item + 'を買い、全部で ' + tot + ' 円払いました。1つあたり' + item + 'はいくらですか。',
        price + ' ユアン', [(price + 2) + ' ユアン', (price - 2) + ' ユアン', (qty) + ' ユアン'],
        '1つあたりのねだん ＝ ' + tot + ' ÷ ' + qty + ' ＝ ' + price + ' 円です。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 餘數邏輯：進一法（「最少需要」旅遊巴／箱子）
      var cap = H.pick([28, 36, 42, 45]), full = H.ri(4, 8), rem = H.ri(5, cap - 5);
      var people = cap * full + rem, need = full + 1;
      return H.mkQ(2, '遠足に先生と児童あわせて ' + people + ' 人が参加します。観光バス1台に最大 ' + cap + ' 人まで乗れます。バスは最低何台借りる必要がありますか？',
        need + ' 台', [full + ' 台', (need + 1) + ' 台', rem + ' 台'],
        people + ' ÷ ' + cap + ' ＝ ' + full + '（台）… ' + rem + '（人）；あまった ' + rem + ' 人のためにもう1台借りる必要があります（切り上げ）。全部で ' + full + ' ＋ 1 ＝ ' + need + ' 台です。',
        { mode: 'fill', trap: 'あまりの処理：切り上げ（少なくとも必要な数）' });
    },
    function () { // T14 [陷阱] 餘數邏輯：去尾法（「最多可買／可做」）
      var price = H.ri(24, 39), q = H.ri(6, 12), rem = H.ri(8, price - 3);
      var budget = price * q + rem;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(2, '1つあたり' + item + 'は ' + price + ' 円で、運動会の予算は ' + budget + ' 円あります。最大でいくつ買えますか' + item + '？',
        q + ' 着の', [(q + 1) + ' 着の', rem + ' 着の', (q - 1) + ' 着の'],
        budget + ' ÷ ' + price + ' ＝ ' + q + '（個）あまり ' + rem + '（円）；残りの代金ではもう1つ買えないので（切り捨て）、最大で買えるのは ' + q + ' 個です。',
        { mode: 'fill', trap: 'あまりの考え方：切り捨て（最大で買える数）' });
    },
    function () { // T15 [陷阱] 末尾同時劃 0 後，餘數忘記補回 0！
      var d = H.pick([20, 30, 40, 50]), q = H.ri(12, 19), r = H.pick([10, 20]);
      if (r >= d) r = 10;
      var n = d * q + r;
      return H.mkQ(2, 'くふうして「' + n + ' ÷ ' + d + '」を計算すると、商とあまりはそれぞれいくつになりますか？（あまりに気をつけましょう！）',
        q + ' … ' + r, [q + ' … ' + (r / 10), (q * 10) + ' … ' + r, (q + 1) + ' … ' + (r / 10)],
        'わられる数とわる数から0を1つずつ消しても商は変わりません（そのまま ' + q + '）が、あまりは10分の1になっているので、0を1つもどす必要があります。よってあまりは ' + r + '（間違い： ' + (r / 10) + '！）。',
        { mode: 'mc', trap: '商が変わらない性質で0を消したあと、あまりに0を補い忘れる' });
    },
    function () { // T16 [陷阱] 還差多少才能裝滿最後一盒（除數 － 餘數）
      var box = H.ri(18, 28), full = H.ri(11, 18), rem = H.ri(5, box - 4);
      var tot = box * full + rem, need = box - rem;
      return H.mkQ(2, 'パン屋さんでクッキーを ' + tot + ' 枚焼きました。 ' + box + ' 枚で1かんがいっぱいになります。すべてのクッキーをちょうど余りなくかんにつめるには、最低あと何枚焼けばよいですか？',
        need + ' ブロック', [rem + ' ブロック', (full + 1) + ' ブロック', (box + rem) + ' ブロック'],
        tot + ' ÷ ' + box + ' ＝ ' + full + '（かん）あまり ' + rem + '（枚）；最後のかんにはあと ' + box + ' － ' + rem + ' ＝ ' + need + ' ブロック。',
        { mode: 'fill', trap: 'あまりを補ってちょうどにする（わる数 − あまり）' });
    },
    function () { // T17 [陷阱] 使商是兩位數的方格最小填法
      var d = H.pick([34, 45, 56, 63]);
      var tens = Math.floor(d / 10);
      var unit = d % 10;
      // □28 ÷ 34: 若前兩位 □2 >= 34，□ 最小要填 4（因 32 < 34！）
      var mid = unit - 2; // 確保 tens*10 + mid < d
      var minDigit = tens + 1;
      return H.mkQ(2, '3けたの数「□' + mid + '8 ÷ ' + d + '」の商が【2けた】になるようにするには、□ の中に最小でどの数字を入れればよいですか？',
        String(minDigit), [String(tens), String(minDigit + 1), '9'],
        '商が2けたになるには、上の2けた「□' + mid + '」が ' + d + '以上である必要があります。もし ' + tens + '，' + tens + '' + mid + ' ＜ ' + d + ' を入れるとわれないので、最小で ' + minDigit + '！',
        { mode: 'fill', trap: '商のけた数の境目で一の位を比べ忘れる' });
    },
    function () { // T18 [陷阱] 逆向倍數（甲是乙的 N 倍，知甲求乙）
      var club = H.pick(H.CLUBS), k = H.ri(12, 18), b = H.ri(14, 25), a = k * b;
      return H.mkQ(2, '学校の図書館にある本のうち、物語の本は ' + a + ' さつあり、これはちょうど調べものの本の ' + k + ' 倍です。調べものの本は何さつありますか？',
        b + ' 冊', [(a * k) + ' 冊', (a - k) + ' 冊', (b + 2) + ' 冊'],
        '物語の本は調べものの本の ' + k + ' 倍なので、少ないほうの調べものの本を求めるにはわり算を使います：' + a + ' ÷ ' + k + ' ＝ ' + b + ' 冊。',
        { mode: 'fill', trap: '逆算の倍数問題で誤ってかけ算を使ってしまう' });
    },
    function () { // T19 [高階] 雙重餘數邏輯（包成箱，餘下再散賣求總收入，列式應用題）
      var perBox = 24, boxes = H.ri(11, 16), rem = H.ri(6, 18), tot = perBox * boxes + rem;
      var pBox = 120, pOne = 6;
      var rev = boxes * pBox + rem * pOne;
      return H.mkQ(3, '（式を書く文章題）農場で ' + tot + ' 個のオレンジを、 ' + perBox + ' 個ずつ1箱につめ（1箱 ' + pBox + ' 円）、箱につめたあとに残ったオレンジはばら売りします（1個 ' + pOne + ' 円）。全部売ると、売上は全部でいくらになりますか？',
        rev + ' ユアン', [(boxes * pBox) + ' ユアン', ((boxes + 1) * pBox) + ' ユアン', (tot * pOne) + ' ユアン'],
        tot + ' ÷ ' + perBox + ' ＝ ' + boxes + '（箱）あまり ' + rem + '（個）；合計の売上 ＝ ' + pBox + ' × ' + boxes + ' ＋ ' + pOne + ' × ' + rem + ' ＝ ' + (boxes * pBox) + ' ＋ ' + (rem * pOne) + ' ＝ ' + rev + ' 円です。',
        { mode: 'word', trap: 'あまりの分もあわせて合計の売上を求める' });
    },
    function () { // T20 [高階] 兩步除法比較性價比（哪間更便宜）
      var p1 = H.pick([15, 18, 22]), n1 = H.pick([12, 16]), tot1 = p1 * n1;
      var p2 = p1 - 2, n2 = H.pick([18, 24]), tot2 = p2 * n2;
      return H.mkQ(3, '（式を書く文章題）Aスーパーでは牛乳 ' + n1 + ' パックが全部で ' + tot1 + ' 円で、Bスーパーでは同じ牛乳 ' + n2 + ' パックが全部で ' + tot2 + ' 円で売られています。どちらのスーパーのほうが1パックあたり安いですか？また、1パックあたりいくら安いですか？',
        'Bスーパー、1パックあたり2円安い', ['Aスーパー、1パックあたり2円安い', 'Bスーパー、1パックあたり4円安い', 'どちらの店も同じねだん'],
        'Aスーパーの1パック ＝ ' + tot1 + ' ÷ ' + n1 + ' ＝ ' + p1 + ' 円；Bスーパーの1パック ＝ ' + tot2 + ' ÷ ' + n2 + ' ＝ ' + p2 + ' 円；Bスーパーのほうが1パックあたり ' + p1 + ' － ' + p2 + ' ＝ 2 円安いです。',
        { mode: 'word', trap: '単価を比べるときは合計金額をそのまま比べない' });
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
      return H.mkQ(1, n + ' の小さい方から ' + k + ' 番目の倍数はいくつですか？',
        String(n * k), [String(n * (k - 1)), String(n * (k + 1)), String(n + k)],
        '小さい方から ' + k + ' 番目の倍数 ＝ ' + n + ' × ' + k + ' ＝ ' + (n * k) + '。', { mode: 'fill' });
    },
    function () { // T02 列出所有因數（全對才給分）
      var pack = H.pick([
        [18, '1, 2, 3, 6, 9, 18', '1, 2, 3, 6, 18', '2, 3, 6, 9, 18', '1, 2, 3, 6, 8, 18'],
        [24, '1, 2, 3, 4, 6, 8, 12, 24', '1, 2, 3, 4, 6, 12, 24', '1, 2, 4, 6, 8, 12, 24', '2, 3, 4, 6, 8, 12, 24'],
        [28, '1, 2, 4, 7, 14, 28', '1, 2, 4, 7, 28', '1, 2, 4, 14, 28', '2, 4, 7, 14, 28'],
        [30, '1, 2, 3, 5, 6, 10, 15, 30', '1, 2, 3, 5, 6, 15, 30', '1, 3, 5, 6, 10, 15, 30', '1, 2, 5, 6, 10, 15, 30']
      ]);
      return H.mkQ(1, '数 ' + pack[0] + ' の「すべての約数」を書き出しましょう（すべて合って得点）：',
        pack[1], [pack[2], pack[3], pack[4]],
        'かけ算のペアを使って、 ' + pack[0] + ' を割り切れるすべての数を見つけましょう。1 とその数自身を忘れないでください：' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 數因數個數
      var n = H.pick([16, 20, 24, 32, 36]);
      var fs = getFactors(n);
      return H.mkQ(1, '数字の ' + n + ' には異なる約数が全部で何個ありますか？',
        fs.length + ' 一つ', [(fs.length - 1) + ' 一つ', (fs.length + 1) + ' 一つ', (fs.length - 2) + ' 一つ'],
        n + ' のすべての約数は ' + fs.join('、') + 'をたすと、合わせて ' + fs.length + ' 一つ。', { mode: 'fill' });
    },
    function () { // T04 判斷哪個是倍數
      var n = H.pick([7, 8, 9, 12, 13]), good = n * H.ri(5, 9);
      return H.mkQ(1, '次のうち、どれが ' + n + ' の倍数ですか？',
        String(good), [String(good + 2), String(good - 3), String(good + 5)],
        good + ' ÷ ' + n + ' ＝ ' + (good / n) + 'で、あまりがないため、 ' + good + ' は ' + n + ' の倍数です。', { mode: 'mc' });
    },
    function () { // T05 判斷哪個是因數
      var n = H.pick([48, 56, 60, 72]), fs = getFactors(n).filter(function (x) { return x > 3 && x < n; });
      var good = H.pick(fs);
      var bads = [7, 11, 13, 17, 19, 23].filter(function (x) { return n % x !== 0; }).slice(0, 3);
      return H.mkQ(1, '次のうち、どれが ' + n + ' の約数ですか？',
        String(good), bads.map(String),
        n + ' ÷ ' + good + ' ＝ ' + (n / good) + '（割り切れる）ため、 ' + good + ' は ' + n + ' の約数です。', { mode: 'mc' });
    },
    function () { // T06 最大因數與最小倍數概念
      var n = H.ri(17, 65);
      return H.mkQ(1, '数 ' + n + ' の「最大の約数」と「最小の倍数」はそれぞれいくつですか？',
        'すべて ' + n, ['1 および ' + n, n + ' そして ' + (2 * n), '1 および ' + (2 * n)],
        'どの正の整数の最小の約数も 1 で、最大の約数はその数自身（' + n + '）です。最小の倍数もその数自身（' + n + '）。', { mode: 'mc' });
    },
    function () { // T07 因數與倍數的相互關係
      var a = H.ri(6, 9), b = H.ri(4, 8), prod = a * b;
      return H.mkQ(1, '式 ' + a + ' × ' + b + ' ＝ ' + prod + 'が成り立つとき、次の説明のうち「正しい」ものはどれですか？',
        prod + ' は ' + a + ' の倍数で、' + a + ' は ' + prod + ' の約数です',
        [a + ' は ' + prod + ' の倍数で、' + prod + ' は ' + a + ' の約数です',
         prod + ' は ' + a + ' そして ' + b + ' の約数です',
         a + ' は ' + b + ' の倍数です'],
        '覚え方：「大きい数は小さい数の倍数、小さい数は大きい数の約数」です。', { mode: 'mc' });
    },
    function () { // T08 2 的倍數（雙數）判別
      var odd1 = H.ri(10, 49) * 2 + 1, odd2 = H.ri(50, 99) * 2 + 1, odd3 = H.ri(100, 199) * 2 + 1;
      var even = H.ri(20, 90) * 2;
      return H.mkQ(1, '次のうち、2 の倍数（偶数）はどれですか？',
        String(even), [String(odd1), String(odd2), String(odd3)],
        '一の位の数字が 0、2、4、6、8 の数はすべて 2 の倍数です。この中では ' + even + ' だけです。', { mode: 'mc' });
    },
    function () { // T09 5 的倍數判別
      var good = H.ri(11, 39) * 5;
      return H.mkQ(1, '次のうち、「5 で割り切れる」数はどれですか？',
        String(good), [String(good + 2), String(good + 3), String(good - 1)],
        '一の位が 0 または 5 の数はすべて 5 の倍数です。' + good + ' だけです。', { mode: 'mc' });
    },
    function () { // T10 3 的倍數判別（各位數字之和）
      var good = H.pick([123, 246, 357, 468, 519, 624, 735]);
      return H.mkQ(1, 'わり算を使わずに、各位の数字の和を使って、次のうち「3 の倍数」はどれですか？',
        String(good), [String(good + 1), String(good + 2), String(good - 1)],
        '各位の数字をたした数が 3 で割り切れれば、その数は 3 の倍数です：' + good + ' の各位の数字の和は 3 で割り切れます。', { mode: 'mc' });
    },
    function () { // T11 某範圍內某數的倍數個數
      var n = H.pick([6, 7, 8, 9]), limit = 50;
      var cnt = Math.floor(limit / n);
      return H.mkQ(1, '1 から ' + limit + ' までの数のうち、何個が ' + n + ' の倍数ですか？',
        cnt + ' 一つ', [(cnt - 1) + ' 一つ', (cnt + 1) + ' 一つ', (cnt + 2) + ' 一つ'],
        limit + ' ÷ ' + n + ' ＝ ' + cnt + ' … ' + (limit % n) + 'なので、全部で ' + cnt + ' 一つ。', { mode: 'fill' });
    },
    function () { // T12 排長方形陣列（因數配對數）
      var n = H.pick([12, 18, 20, 24]);
      var pairs = Math.ceil(getFactors(n).length / 2);
      return H.mkQ(1, '取ってみろ ' + n + ' 枚の同じ正方形のカードをすき間なく並べて長方形を作ります（回転して同じになるもの、たとえば 2×6 と 6×2 は同じ1通りと数えます）。全部で何通りの作り方がありますか？',
        pairs + ' 通り', [(pairs * 2) + ' 通り', (pairs + 1) + ' 通り', (pairs - 1) + ' 通り'],
        '作り方の数は ' + n + ' の約数のペアの数（全部で ' + getFactors(n).length + ' 個の約数からできる ' + pairs + ' 組）と同じで、 ' + pairs + ' 通りです。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 某數同時是「A 的倍數」也是「A 的因數」
      var k = H.ri(14, 48);
      return H.mkQ(2, 'あるふしぎな数は、 ' + k + ' の約数でもあり、 ' + k + ' の倍数でもあります。このふしぎな数はいくつですか？',
        String(k), ['1', String(2 * k), String(k * k)],
        'ある数の最大の約数と最小の倍数はどちらもその数自身なので、両方をみたす数はその数自身、つまり ' + k + '！',
        { mode: 'fill', trap: '最大の約数は最小の倍数と等しい' });
    },
    function () { // T14 [陷阱] 完全平方數的因數個數是單數（如 36 有 9 個，不是 10 個！）
      var s = H.pick([4, 6, 8, 9]), n = s * s, fs = getFactors(n);
      return H.mkQ(2, '数 ' + n + ' には異なる約数が全部で何個ありますか？（同じ数のペアになる ' + s + ' × ' + s + '！）',
        fs.length + ' 一つ', [(fs.length + 1) + ' 一つ', (fs.length - 1) + ' 一つ', (fs.length + 2) + ' 一つ'],
        n + ' の約数：' + fs.join('、') + '。ただし、 ' + s + ' × ' + s + ' ＝ ' + n + '，' + s + ' は1回しか数えないため、約数は奇数個（' + fs.length + ' 個）になります！',
        { mode: 'fill', trap: '平方数の重複する約数は1回だけ数える' });
    },
    function () { // T15 [陷阱] 同時是 2、3、5 的倍數（最小兩位/三位數）
      var min2 = 30, min3 = 120;
      var ask3 = H.ri(0, 1) === 1;
      return H.mkQ(2, '2、3、5 のすべての倍数である「最小の' + (ask3 ? '三つ' : '2') + 'けたの数」はいくつですか？',
        String(ask3 ? min3 : min2),
        ask3 ? ['105', '110', '150'] : ['15', '20', '60'],
        '2 と 5 の公倍数なので一の位は必ず 0 です。さらに 3 で割り切れるため 30 の倍数となり、最小の' + (ask3 ? '3けたの数は 120' : '2けたの数は 30') + '。',
        { mode: 'fill', trap: '2・3・5 の公倍数の一の位は必ず 0' });
    },
    function () { // T16 [陷阱] 某區間內（如 30 至 60 之間）的倍數
      var n = H.pick([7, 8, 9]), lo = 30, hi = 60;
      var list = [];
      for (var v = lo; v <= hi; v++) if (v % n === 0) list.push(v);
      return H.mkQ(2, 'は ' + lo + ' から ' + hi + ' までの間にある、すべての ' + n + ' の倍数の和はいくつですか？',
        String(list.reduce(function (a, b) { return a + b; }, 0)),
        [String(list[0] + list[list.length - 1]), String(list.reduce(function (a, b) { return a + b; }, 0) - list[0]), String(list.length)],
        'あてはまる倍数は ' + list.join('、') + 'で、合計 ＝ ' + list.join(' ＋ ') + ' ＝ ' + list.reduce(function (a, b) { return a + b; }, 0) + '。',
        { mode: 'fill', trap: '範囲内の両端の数の見落としや個数の誤答' });
    },
    function () { // T17 [陷阱] 質數概念預熱（只有 2 個因數的數 vs 1 只有 1 個因數）
      return H.mkQ(2, '数字の「1」の約数の個数について、次のうち「正しい」ものはどれですか？',
        '1 の約数は 1 個だけ（1 そのもの）', ['1 には約数が 2 個ある', '1 には約数がまったくない', '1 は他の整数の約数ではない'],
        '1 の約数は 1 個だけです。また、1 はすべての正の整数の最小の約数です。', { mode: 'mc', trap: 'すべての数に少なくとも2個の約数があるという思い込み' });
    },
    function () { // T18 [陷阱] 既是 A 的因數，又是 B 的倍數
      var pack = H.pick([
        [36, 6, '6, 12, 18, 36', '6, 12, 18', '12, 18, 36', '1, 6, 12, 18, 36'],
        [48, 8, '8, 16, 24, 48', '8, 16, 24', '8, 16, 32, 48', '1, 8, 16, 24, 48'],
        [40, 5, '5, 10, 20, 40', '5, 10, 15, 20, 40', '5, 10, 20', '1, 5, 10, 20, 40']
      ]);
      return H.mkQ(2, '次の条件をみたす「 ' + pack[0] + ' の約数でもあり、 ' + pack[1] + ' の倍数でもある」数をすべて書き出しましょう（すべて合って得点）：',
        pack[2], [pack[3], pack[4], pack[5]],
        'まず ' + pack[0] + ' の約数を見つけ、その中から ' + pack[1] + ' で割り切れる数を選び出します：' + pack[2] + '（ ' + pack[1] + ' そして ' + pack[0] + ' そのものを忘れないようにしましょう！）。',
        { mode: 'mc', trap: '2つの条件でのしぼり込み（その数自身を含む）' });
    },
    function () { // T19 [高階] 數字卡組 3 的倍數（填方格求所有可能值之和）
      var d1 = H.ri(2, 7), d2 = H.ri(1, 8);
      var rem = (d1 + d2) % 3;
      var cands = [];
      for (var x = 0; x <= 9; x++) if ((d1 + d2 + x) % 3 === 0) cands.push(x);
      var maxX = cands[cands.length - 1];
      return H.mkQ(3, '（チャレンジ問題）3けたの数「' + d1 + '□' + d2 + '」は 3 の倍数です。□ の中に「最も大きい」数字として何が入りますか？また、入る数字は全部で何個ありますか？',
        '最大で ' + maxX + 'をたすと、合わせて ' + cands.length + ' 一つ',
        ['最大で ' + (maxX - 3) + 'をたすと、合わせて ' + (cands.length - 1) + ' 一つ', '最大で 9、全部で 3 個', '最大で ' + maxX + 'をたすと、合わせて ' + (cands.length - 1) + ' 一つ'],
        '各位の数字の和 ＝ ' + d1 + ' ＋ ' + d2 + ' ＋ □ が 3 の倍数になる必要があるので、入る数字は ' + cands.join('、') + '、最大で ' + maxX + 'をたすと、合わせて ' + cands.length + ' 個です（十の位には 0 も入ることに注意しましょう！）。',
        { mode: 'mc', trap: '十の位の □ で 0 を数え忘れる' });
    },
    function () { // T20 [高階] 分組活動因數篩選應用題
      var tot = H.pick([36, 42, 48]);
      var valid = getFactors(tot).filter(function (x) { return x >= 4 && x <= 10; });
      return H.mkQ(3, '（式を立てる文章題）体育の授業に ' + tot + ' 人の生徒がいます。先生が同じ人数ずつのグループに分けるとき、1グループの人数が 4 人以上 10 人以下で、あまりの人が出ないようにします。分け方は全部で何通りありますか？',
        valid.length + ' 通り', [(valid.length + 1) + ' 通り', (valid.length - 1) + ' 通り', getFactors(tot).length + ' 通り'],
        '1グループの人数は必ず ' + tot + ' の約数になるため、4 から 10 までの約数は次の通りです：' + valid.join('、') + 'なので、全部で ' + valid.length + ' 通りの分け方があります。',
        { mode: 'word', trap: '範囲指定のある約数のグループ分け問題' });
    }
  ];

  // =========================================================================
  // 04. MATH-P4-04-HCFLCM：公倍數與公因數（L.C.M. 與 H.C.F.，20 種題型）
  // =========================================================================
  B.P4['MATH-P4-04-HCFLCM'] = [
    function () { // T01 求兩數的 H.C.F.（最大公因數）
      var pack = H.pick([[12, 18], [16, 24], [18, 27], [20, 30], [24, 36], [28, 42]]);
      var h = H.gcd(pack[0], pack[1]);
      return H.mkQ(1, '次の ' + pack[0] + ' そして ' + pack[1] + ' の最大公約数を求めましょう：',
        String(h), [String(lcm(pack[0], pack[1])), String(h / 2 || 1), String(h * 2)],
        pack[0] + ' そして ' + pack[1] + ' の公約数のうち最大のものは ' + h + 'です（最小公倍数とまちがえないようにしましょう！）。', { mode: 'fill' });
    },
    function () { // T02 求兩數的 L.C.M.（最小公倍數）
      var pack = H.pick([[6, 8], [6, 9], [8, 12], [9, 12], [10, 15], [12, 18]]);
      var l = lcm(pack[0], pack[1]);
      return H.mkQ(1, '次の ' + pack[0] + ' そして ' + pack[1] + ' の最小公倍数を求めましょう：',
        String(l), [String(H.gcd(pack[0], pack[1])), String(pack[0] * pack[1]), String(l * 2)],
        pack[0] + ' そして ' + pack[1] + ' で最初に同じになる倍数は ' + l + '。', { mode: 'fill' });
    },
    function () { // T03 列出所有公因數（全對才給分）
      var pack = H.pick([
        [12, 18, '1, 2, 3, 6', '1, 2, 3', '2, 3, 6', '1, 2, 3, 6, 9'],
        [16, 24, '1, 2, 4, 8', '1, 2, 4', '2, 4, 8', '1, 2, 4, 8, 16'],
        [18, 30, '1, 2, 3, 6', '1, 2, 3, 5, 6', '2, 3, 6', '1, 3, 6']
      ]);
      return H.mkQ(1, '数 ' + pack[0] + ' そして ' + pack[1] + ' の「すべての公約数」を書き出しましょう（すべて合って得点）：',
        pack[2], [pack[3], pack[4], pack[5]],
        'まず最大公約数を見つけ、その最大公約数のすべての約数を書き出すと、それがすべての公約数になります：' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T04 求頭三個公倍數（全對才給分）
      var pack = H.pick([[4, 6, 12], [6, 9, 18], [8, 12, 24], [6, 10, 30]]);
      var l = pack[2];
      return H.mkQ(1, '数 ' + pack[0] + ' そして ' + pack[1] + ' の「小さい方から3つの公倍数」を書き出しましょう（すべて合って得点）：',
        l + ', ' + (l * 2) + ', ' + (l * 3),
        [(pack[0] * pack[1]) + ', ' + (pack[0] * pack[1] * 2) + ', ' + (pack[0] * pack[1] * 3),
         l + ', ' + (l + pack[1]) + ', ' + (l + 2 * pack[1]),
         (l / 2) + ', ' + l + ', ' + (l * 2)],
        'すべての公倍数は最小公倍数（' + l + '）の倍数です：' + l + '、' + (l * 2) + '、' + (l * 3) + '。', { mode: 'mc' });
    },
    function () { // T05 倍數關係的兩數（直接秒殺 H.C.F. 與 L.C.M.）
      var sm = H.pick([6, 8, 9, 12, 15]), bg = sm * H.ri(2, 4);
      return H.mkQ(1, 'いま、 ' + bg + ' は ' + sm + ' の倍数であるとき、 ' + sm + ' そして ' + bg + ' の最大公約数と最小公倍数はそれぞれいくつですか？',
        'H.C.F. ＝ ' + sm + '，L.C.M. ＝ ' + bg,
        ['H.C.F. ＝ ' + bg + '，L.C.M. ＝ ' + sm, 'H.C.F. ＝ 1，L.C.M. ＝ ' + (sm * bg), 'H.C.F. ＝ ' + (sm / 2) + '，L.C.M. ＝ ' + bg],
        '大きい数が小さい数の倍数のとき：小さい数が最大公約数（' + sm + '）、大きい数が最小公倍数（' + bg + '）！', { mode: 'mc' });
    },
    function () { // T06 互質兩數（如 7 與 9，H.C.F.=1，L.C.M.=積）
      var pack = H.pick([[5, 8], [7, 9], [4, 9], [8, 9], [5, 12]]);
      return H.mkQ(1, pack[0] + ' そして ' + pack[1] + ' の最大公約数と最小公倍数はそれぞれいくつですか？',
        'H.C.F. ＝ 1，L.C.M. ＝ ' + (pack[0] * pack[1]),
        ['H.C.F. ＝ 0，L.C.M. ＝ ' + (pack[0] * pack[1]), 'H.C.F. ＝ ' + pack[0] + '，L.C.M. ＝ ' + pack[1], 'H.C.F. ＝ 1，L.C.M. ＝ ' + (pack[0] + pack[1])],
        pack[0] + ' と ' + pack[1] + ' には 1 より大きい公約数がない（互いに素）ため、最大公約数 ＝ 1、最小公倍数 ＝ 2つの数のかけ算 ＝ ' + (pack[0] * pack[1]) + '。', { mode: 'mc' });
    },
    function () { // T07 求某範圍內最大的公倍數
      var pack = H.pick([[6, 8, 24, 100], [8, 12, 24, 100], [6, 9, 18, 100], [10, 15, 30, 100]]);
      var l = pack[2], maxV = Math.floor(pack[3] / l) * l;
      return H.mkQ(1, '1 から 100 までの間で、' + pack[0] + ' そして ' + pack[1] + ' の最も大きい公倍数はいくつですか？',
        String(maxV), [String(l), String(maxV - l), String(maxV + l)],
        'L.C.M. ＝ ' + l + '；100 ÷ ' + l + ' ＝ ' + Math.floor(100 / l) + ' … ' + (100 % l) + 'なので、最大の公倍数 ＝ ' + l + ' × ' + Math.floor(100 / l) + ' ＝ ' + maxV + '。', { mode: 'fill' });
    },
    function () { // T08 已知 L.C.M. 求第 k 個公倍數
      var l = H.pick([12, 15, 18, 24]), k = H.ri(3, 6);
      return H.mkQ(1, '2つの数の最小公倍数は ' + l + 'です。この2つの数の小さい方から ' + k + ' 番目の公倍数はいくつですか？',
        String(l * k), [String(l + k), String(l * (k - 1)), String(l * (k + 1))],
        '小さい方から ' + k + ' 番目の公倍数 ＝ 最小公倍数 × ' + k + ' ＝ ' + l + ' × ' + k + ' ＝ ' + (l * k) + '。', { mode: 'fill' });
    },
    function () { // T09 已知 H.C.F. 求所有公因數個數
      var h = H.pick([12, 16, 18, 20]), fs = getFactors(h);
      return H.mkQ(1, 'ア、イの2つの数の最大公約数は ' + h + 'です。ア、イの2つの数には公約数が全部で何個ありますか？',
        fs.length + ' 一つ', [(fs.length - 1) + ' 一つ', (fs.length + 1) + ' 一つ', '1 枚'],
        '2つの数のすべての公約数は、最大公約数（' + h + '）のすべての約数と同じです：' + fs.join('、') + 'なので、全部で ' + fs.length + ' 一つ。', { mode: 'fill' });
    },
    function () { // T10 同時開出巴士（L.C.M. 基本應用）
      var pack = H.pick([[12, 18, 36], [10, 15, 30], [8, 12, 24], [15, 20, 60]]);
      return H.mkQ(1, 'A のバスは ' + pack[0] + ' 分ごとに発車し、B のバスは ' + pack[1] + ' 分ごとに発車します。2つのバスが午前 8:00 に同時に発車したとき、次に再び同時に発車するのは最も早くて何分後ですか？',
        pack[2] + ' 分', [H.gcd(pack[0], pack[1]) + ' 分', (pack[0] + pack[1]) + ' 分', (pack[2] * 2) + ' 分'],
        '再び同時に発車する時間を求めるには、最小公倍数(' + pack[0] + ', ' + pack[1] + ') ＝ ' + pack[2] + ' 分です。', { mode: 'fill' });
    },
    function () { // T11 剪成最長等長小段（H.C.F. 基本應用）
      var pack = H.pick([[24, 36, 12], [18, 30, 6], [20, 28, 4], [32, 48, 16]]);
      return H.mkQ(1, '赤と青の2本のリボンがあり、長さはそれぞれ ' + pack[0] + ' cm と ' + pack[1] + ' cm です。2本ともあまりが出ないように同じ長さの小片に切り分けるとき、1本の小片は最も長くて何 cm にできますか？',
        pack[2] + ' cm', [lcm(pack[0], pack[1]) + ' cm', (pack[2] / 2) + ' cm', (pack[1] - pack[0]) + ' cm'],
        '1本の小片を最も長くする長さを求めるには、最大公約数(' + pack[0] + ', ' + pack[1] + ') ＝ ' + pack[2] + ' cm。', { mode: 'fill' });
    },
    function () { // T12 判斷是否公倍數／公因數概念
      return H.mkQ(1, 'どの2つの正の整数についても、次のうち必ず成り立つものはどれですか？',
        '最小公約数は必ず 1 であり、最大公倍数はない',
        ['最大公倍数は必ず2つの数のかけ算になる', '最小公倍数は必ず最大公約数より小さい', '2つの数には公約数 1 が絶対にない'],
        '1 はどんな数の約数でもあるため、最小公約数は必ず 1 になります。倍数は無限に続くため、最大公倍数はありません。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] H.C.F. 應用問「共可剪成多少段」而非「每段幾長」！
      var pack = H.pick([[24, 36, 12], [18, 27, 9], [30, 45, 15], [20, 32, 4]]);
      var seg = (pack[0] / pack[2]) + (pack[1] / pack[2]);
      return H.mkQ(2, '長さがそれぞれ ' + pack[0] + ' cm と ' + pack[1] + ' cm の木の棒を、あまりが出ないように同じ長さでできるだけ長く切り分けます。「全部で何本に分けられますか」？（きかれているのは本数であることに注意！）',
        seg + ' 本', [pack[2] + ' 本', (pack[0] / pack[2]) + ' 本', (pack[1] / pack[2]) + ' 本'],
        '1本の最大の長さ ＝ 最大公約数(' + pack[0] + ', ' + pack[1] + ') ＝ ' + pack[2] + ' cm；全部の本数 ＝ ' + pack[0] + ' ÷ ' + pack[2] + ' ＋ ' + pack[1] + ' ÷ ' + pack[2] + ' ＝ ' + (pack[0] / pack[2]) + ' ＋ ' + (pack[1] / pack[2]) + ' ＝ ' + seg + ' 本（最大公約数だけを答えないように！）。',
        { mode: 'fill', trap: '最大公約数の応用問題で、全部の本数ではなく1本の長さを答えてしまうミス' });
    },
    function () { // T14 [陷阱] L.C.M. 結合具體鐘面時間（幾時幾分再次同時響）
      var pack = H.pick([[12, 15, 60, '9:00'], [10, 12, 60, '9:00'], [15, 20, 60, '9:00'], [15, 18, 90, '9:30']]);
      return H.mkQ(2, '時計Aは ' + pack[0] + ' 分ごとに鳴り、時計Bは ' + pack[1] + ' 分ごとに鳴ります。2つの時計が午前 8:00 に同時に鳴ったとき、次にまた同時に鳴るのは午前何時何分ですか？',
        '午前 ' + pack[3], ['午前 8:' + (pack[0] + pack[1]), '午前 8:' + pack[1], '午前 10:00'],
        'L.C.M.(' + pack[0] + ', ' + pack[1] + ') ＝ ' + pack[2] + ' 分；午前 8:00 に ' + pack[2] + ' 分をたす ＝ 午前 ' + pack[3] + '。',
        { mode: 'mc', trap: '最小公倍数を使った時計の時刻のくり上がり計算' });
    },
    function () { // T15 [陷阱] 用長方形瓷磚拼最小正方形（L.C.M. 求邊長 vs 所需塊數！）
      var pack = H.pick([[6, 8, 24], [6, 9, 18], [4, 6, 12], [8, 12, 24]]);
      var side = pack[2], blocks = (side / pack[0]) * (side / pack[1]);
      return H.mkQ(2, '長さが ' + pack[1] + ' cm、横が ' + pack[0] + ' cm の長方形のシールを重ならないように並べて、できるだけ小さい正方形を作ります。このようなシールは少なくとも何枚必要ですか？',
        blocks + ' 張', [side + ' 張', ((side / pack[0]) + (side / pack[1])) + ' 張', (blocks * 2) + ' 張'],
        '正方形の1辺の最小の長さ ＝ 最小公倍数(' + pack[0] + ', ' + pack[1] + ') ＝ ' + side + ' cm；長い方の辺には ' + (side / pack[1]) + ' 枚、短い方の辺には ' + (side / pack[0]) + ' 枚必要なので、合計で ' + (side / pack[1]) + ' × ' + (side / pack[0]) + ' ＝ ' + blocks + ' 枚（1辺の長さ ' + side + '！）。',
        { mode: 'fill', trap: '最小公倍数で正方形を作る際、たて・横の枚数をかけ忘れるミス' });
    },
    function () { // T16 [陷阱] 同時分兩種禮物（問最多分給幾位小朋友，以及每人分得幾件）
      var pack = H.pick([[24, 32, 8], [18, 24, 6], [30, 42, 6], [28, 35, 7]]);
      var kids = pack[2], each = (pack[0] / kids) + (pack[1] / kids);
      return H.mkQ(2, '先生は ' + pack[0] + ' 個のあめと ' + pack[1] + ' 枚のクッキーをできるだけ多くの子どもに同じ数ずつ配り、あまりが出ないようにちょうど分けました。1人がもらえるあめとクッキーは合わせて何個ですか？',
        each + ' 着の', [kids + ' 着の', (pack[0] / kids) + ' 着の', (pack[1] / kids) + ' 着の'],
        '最大人数 ＝ 最大公約数(' + pack[0] + ', ' + pack[1] + ') ＝ ' + kids + ' 人；1人分は ' + (pack[0] / kids) + ' 個のあめ ＋ ' + (pack[1] / kids) + ' 枚のクッキー ＝ ' + each + ' 個です。',
        { mode: 'fill', trap: '人数ではなく1人あたりの合計個数をきく問題' });
    },
    function () { // T17 [陷阱] 餘數相同（除以 A 和 B 均餘 1，求最小數）
      var pack = H.pick([[4, 6, 12], [6, 8, 24], [5, 6, 30], [6, 9, 18]]);
      var ans = pack[2] + 1;
      return H.mkQ(2, 'ビー玉が1袋に10個より多く入っています。これを ' + pack[0] + ' 人に同じ数ずつ分けても、 ' + pack[1] + ' 人に同じ数ずつ分けても、必ず「1個あまります」。この袋のビー玉は少なくとも何個ありますか？',
        ans + ' 穀物', [pack[2] + ' 穀物', (pack[2] - 1) + ' 穀物', (pack[0] * pack[1] + 1) + ' 穀物'],
        'まず最小公倍数(' + pack[0] + ', ' + pack[1] + ') ＝ ' + pack[2] + 'を求め、あまりの1個をたすと ' + ans + ' 穀物。',
        { mode: 'fill', trap: 'あまりが同じになる問題は「最小公倍数＋あまり」で求める' });
    },
    function () { // T18 [陷阱] 兩數都是大於 1 的數，已知其中一數和 H.C.F.／L.C.M. 反推另一數
      var pack = H.pick([[12, 18, 6, 36], [8, 12, 4, 24], [10, 15, 5, 30], [16, 24, 8, 48]]);
      return H.mkQ(2, 'Aの数は ' + pack[0] + '、AとBの2つの数の最大公約数は ' + pack[2] + '、最小公倍数は ' + pack[3] + 'です。Bの数はいくつですか？',
        String(pack[1]), [String(pack[3] - pack[0]), String(pack[2] * 2), String(pack[3] / 2)],
        '「A × B ＝ 最大公約数 × 最小公倍数」のきまりを使って：B ＝ ' + pack[2] + ' × ' + pack[3] + ' ÷ ' + pack[0] + ' ＝ ' + pack[1] + '。',
        { mode: 'fill', trap: '未知の数を逆算する（2数の積＝最大公約数×最小公倍数）' });
    },
    function () { // T19 [高階] 日曆值日遇合（每隔 N 天 ＝ 週期 N＋1？小心港式「每 N 天一次」語意）
      var pack = H.pick([[4, 6, 12], [6, 8, 24], [3, 5, 15], [4, 5, 20]]);
      var startDay = H.ri(1, 5), nextDay = startDay + pack[2];
      return H.mkQ(3, '（式を立てる文章題）けんたさんは ' + pack[0] + ' 日ごとに図書館へ行き、さくらさんは ' + pack[1] + ' 日ごとに図書館へ行きます。2人は 5月 ' + startDay + ' 日にいっしょに図書館へ行きました。2人が次に図書館で会うのは 5月の何日ですか？',
        '5月 ' + nextDay + ' 日', ['5月 ' + pack[2] + ' 日', '5月 ' + (startDay + pack[0] + pack[1]) + ' 日', '5月 ' + (nextDay - 1) + ' 日'],
        'L.C.M.(' + pack[0] + ', ' + pack[1] + ') ＝ ' + pack[2] + ' 日；5月 ' + startDay + ' 日から ' + pack[2] + ' 日をたす ＝ 5月 ' + nextDay + ' 日（そのまま ' + pack[2] + ' 日と答えて、最初の日をたし忘れないように ' + startDay + '！）。',
        { mode: 'word', trap: '日付の計算で最初の日をたし忘れるミス' });
    },
    function () { // T20 [高階] 長方形剪成最大相同正方形（無剩餘，求剪出個數）
      var pack = H.pick([[36, 24, 12], [45, 30, 15], [40, 24, 8], [48, 36, 12]]);
      var side = pack[2], cnt = (pack[0] / side) * (pack[1] / side);
      return H.mkQ(3, '（式を立てる文章題）長さが ' + pack[0] + ' cm、横が ' + pack[1] + ' cm の長方形の色紙を、あまりが出ないように同じ大きさで面積が最大の正方形に何枚か切り分けます。正方形は全部で何枚切り取れますか？',
        cnt + ' 張', [side + ' 張', ((pack[0] / side) + (pack[1] / side)) + ' 張', (cnt * 2) + ' 張'],
        '正方形の1辺の最大の長さ ＝ 最大公約数(' + pack[0] + ', ' + pack[1] + ') ＝ ' + side + ' cm；長い方の辺からは ' + (pack[0] / side) + ' 枚、短い方の辺からは ' + (pack[1] / side) + ' 枚切り取れるので、合計 ' + (pack[0] / side) + ' × ' + (pack[1] / side) + ' ＝ ' + cnt + ' チャン。',
        { mode: 'word', trap: '長方形から最大の正方形を切り取る（最大公約数から枚数を求める）' });
    }
  ];

  // =========================================================================
  // 05. MATH-P4-05-DISTRIB：四則混合計算（二）與乘法分配性質（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-05-DISTRIB'] = [
    function () { // T01 先乘後加
      var a = H.ri(18, 45), b = H.ri(6, 12), c = H.ri(4, 9), ans = a + b * c;
      return H.mkQ(1, '計算方法:' + a + ' ＋ ' + b + ' × ' + c + ' ＝',
        String(ans), [String((a + b) * c), String(ans + 10), String(ans - b)],
        'かけ算・わり算を先に、たし算・ひき算を後に計算します：' + a + ' ＋ ' + (b * c) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 先除後減
      var d = H.ri(4, 9), q = H.ri(6, 14), b = d * q, a = H.ri(q + 15, q + 45), ans = a - q;
      return H.mkQ(1, '計算方法:' + a + ' － ' + b + ' ÷ ' + d + ' ＝',
        String(ans), [String(Math.round((a - b) / d) || ans + 5), String(a + q), String(ans + 2)],
        'まずわり算 ' + b + ' ÷ ' + d + ' ＝ ' + q + 'を計算して、次に ' + a + ' － ' + q + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 括號優先（先加後乘）
      var a = H.ri(12, 26), b = H.ri(8, 19), c = H.ri(4, 8), ans = (a + b) * c;
      return H.mkQ(1, '計算しましょう：(' + a + ' ＋ ' + b + ') × ' + c + ' ＝',
        String(ans), [String(a + b * c), String(a * c + b), String(ans + c)],
        '先にかっこの中を計算：' + a + ' ＋ ' + b + ' ＝ ' + (a + b) + '、さらに ' + c + ' もちろん ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 括號優先（先減後除）
      var d = H.ri(4, 9), q = H.ri(7, 16), b = H.ri(14, 32), a = d * q + b;
      return H.mkQ(1, '計算しましょう：(' + a + ' － ' + b + ') ÷ ' + d + ' ＝',
        String(q), [String(q + 2), String(Math.max(1, q - 2)), String(d * q)],
        '先にかっこの中を計算：' + a + ' － ' + b + ' ＝ ' + (a - b) + 'を計算し、次に ÷ ' + d + ' もちろん ' + q + '。', { mode: 'fill' });
    },
    function () { // T05 雙乘相加（兩組乘法同時算）
      var a = H.ri(6, 12), b = H.ri(5, 9), c = H.ri(4, 11), d = H.ri(3, 8);
      var ans = a * b + c * d;
      return H.mkQ(1, '計算方法:' + a + ' × ' + b + ' ＋ ' + c + ' × ' + d + ' ＝',
        String(ans), [String((a * b + c) * d), String(ans + 10), String(Math.abs(a * b - c * d))],
        'まず両方のかけ算を計算します：' + (a * b) + ' ＋ ' + (c * d) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 乘法分配律正向展開 (a + b) × c
      var a = H.pick([20, 30, 40, 50]), b = H.ri(2, 6), c = H.ri(4, 8);
      return H.mkQ(1, 'かけ算の分配法則によると、(' + a + ' ＋ ' + b + ') × ' + c + ' は次のどの式と等しいですか？',
        a + ' × ' + c + ' ＋ ' + b + ' × ' + c,
        [a + ' × ' + c + ' ＋ ' + b, a + ' ＋ ' + b + ' × ' + c, a + ' × ' + b + ' ＋ ' + c],
        '分配法則：かっこ内のそれぞれの数に × ' + c + 'になり、つまり ' + a + ' × ' + c + ' ＋ ' + b + ' × ' + c + '。', { mode: 'mc' });
    },
    function () { // T07 乘法分配律逆向抽出公因數（加法湊 100）
      var c = H.ri(13, 39), a = H.ri(23, 67), b = 100 - a, ans = c * 100;
      return H.mkQ(1, 'かけ算の分配法則を使って工夫して計算しましょう：' + c + ' × ' + a + ' ＋ ' + c + ' × ' + b + ' ＝',
        String(ans), [String(c * 10), String(ans + c), String(c * (a - b) > 0 ? c * (a - b) : ans - 100)],
        '共通の数を取り出します： ' + c + '：' + c + ' × (' + a + ' ＋ ' + b + ') ＝ ' + c + ' × 100 ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 乘法分配律逆向抽出公因數（減法湊 100）
      var c = H.ri(14, 48), b = H.ri(17, 45), a = 100 + b, ans = c * 100;
      return H.mkQ(1, 'かけ算の分配法則を使って工夫して計算しましょう：' + c + ' × ' + a + ' － ' + c + ' × ' + b + ' ＝',
        String(ans), [String(c * 10), String(ans + 100), String(c * (a + b))],
        '共通の数を取り出します： ' + c + '：' + c + ' × (' + a + ' － ' + b + ') ＝ ' + c + ' × 100 ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 拆數巧算（× 101 或 × 102）
      var k = H.pick([101, 102]), a = H.ri(23, 68), ans = a * k;
      return H.mkQ(1, 'かけ算の分配法則を利用して工夫して計算しましょう：' + a + ' × ' + k + ' ＝',
        String(ans), [String(a * 100 + 1), String(a * 100 + (k - 100)), String(ans + 10)],
        '取ってみろ ' + k + ' を (100 ＋ ' + (k - 100) + ')：' + a + ' × 100 ＋ ' + a + ' × ' + (k - 100) + ' ＝ ' + (a * 100) + ' ＋ ' + (a * (k - 100)) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 拆數巧算（× 99 或 × 98）
      var k = H.pick([99, 98]), a = H.ri(21, 56), ans = a * k;
      return H.mkQ(1, 'かけ算の分配法則を利用して工夫して計算しましょう：' + a + ' × ' + k + ' ＝',
        String(ans), [String(a * 100 - 1), String(a * 100 + a * (100 - k)), String(ans - 10)],
        '取ってみろ ' + k + ' を (100 － ' + (100 - k) + ')：' + a + ' × 100 － ' + a + ' × ' + (100 - k) + ' ＝ ' + (a * 100) + ' － ' + (a * (100 - k)) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 連減性質（a － b － c ＝ a － (b ＋ c)）
      var b = H.ri(34, 68), c = 100 - b, a = H.ri(235, 485), ans = a - 100;
      return H.mkQ(1, 'くふうして計算：' + a + ' － ' + b + ' － ' + c + ' ＝',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        '2つの数を続けてひくことは、2つの数の和をひくことと同じです：' + a + ' － (' + b + ' ＋ ' + c + ') ＝ ' + a + ' － 100 ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 兩步購物綜合列式
      var name = H.pick(H.NAMES), p1 = H.ri(14, 28), p2 = H.ri(8, 16), qty = H.ri(3, 6);
      var tot = (p1 + p2) * qty;
      return H.mkQ(1, name + 'お店で ' + qty + ' セットの文房具を買いました。1セットには ' + p1 + ' 円のノート1さつと ' + p2 + ' 円のペン1本が入っています。合計で何円払いますか？（かっこを使って式を立てましょう）',
        tot + ' ユアン', [(p1 + p2 * qty) + ' ユアン', (p1 * qty + p2) + ' ユアン', (tot + p2) + ' ユアン'],
        '式：(' + p1 + ' ＋ ' + p2 + ') × ' + qty + ' ＝ ' + (p1 + p2) + ' × ' + qty + ' ＝ ' + tot + ' 円です。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 隱藏「× 1」的分配律（a × 99 ＋ a）
      var a = H.ri(24, 69), ans = a * 100;
      return H.mkQ(2, 'くふうして計算：' + a + ' × 99 ＋ ' + a + ' ＝（後ろの ' + a + ' は ' + a + ' × 1！）',
        String(ans), [String(a * 99), String(a * 99 + 1), String(a * 101)],
        a + ' × 99 ＋ ' + a + ' × 1 ＝ ' + a + ' × (99 ＋ 1) ＝ ' + a + ' × 100 ＝ ' + ans + '。',
        { mode: 'fill', trap: '分配法則で「×1」がかくれています' });
    },
    function () { // T14 [陷阱] 同級乘除切勿亂加括號湊整！（如 72 ÷ 8 × 9 ≠ 72 ÷ 72）
      var a = H.pick([48, 56, 64, 72]), b = 8, c = H.ri(3, 6);
      var ans = (a / b) * c;
      return H.mkQ(2, '計算方法:' + a + ' ÷ ' + b + ' × ' + c + ' ＝（かけ算とわり算は同じ優先順位なので、左から順に計算することに注意！）',
        String(ans), [String(Math.max(1, Math.round(a / (b * c)))), String(a * c / b + 2), String(a / b + c)],
        'かけ算とわり算が混ざっているときは、必ず左から順に計算します：' + a + ' ÷ ' + b + ' ＝ ' + (a / b) + '、さらに ' + c + ' もちろん ' + ans + '（かけ算を先にしてからわり算をしてはいけません！）。',
        { mode: 'fill', trap: '同じ順番のかけ算・わり算で、誤って右のかけ算を先に計算する' });
    },
    function () { // T15 [陷阱] 加減同級湊整陷阱（a － b ＋ c ≠ a － (b ＋ c)）
      var a = H.ri(140, 190), b = H.ri(35, 55), c = H.ri(25, 45);
      var ans = a - b + c;
      return H.mkQ(2, '計算方法:' + a + ' － ' + b + ' ＋ ' + c + ' ＝',
        String(ans), [String(a - (b + c)), String(a + b + c), String(ans + 10)],
        'たし算とひき算は同じ優先順位なので、左から順に計算します：' + a + ' － ' + b + ' ＝ ' + (a - b) + 'になり、さらに ' + c + ' もちろん ' + ans + '（まちがえて ＋' + c + ' をひき算のかっこの中に入れてひく数にしないように！）。',
        { mode: 'fill', trap: 'a－b＋c をまちがえて a－(b＋c) としてしまうミス' });
    },
    function () { // T16 [陷阱] 除法沒有「除數分配律」！
      return H.mkQ(2, '次のどの式の左辺と右辺が「等しくない」ですか？（わる数は分けて計算できないことに注意！）',
        '120 ÷ (4 ＋ 6) ＝ 120 ÷ 4 ＋ 120 ÷ 6',
        ['(40 ＋ 60) ÷ 5 ＝ 40 ÷ 5 ＋ 60 ÷ 5', '25 × (4 ＋ 8) ＝ 25 × 4 ＋ 25 × 8', '180 ÷ 6 ÷ 3 ＝ 180 ÷ (6 × 3)'],
        '120 ÷ (4 ＋ 6) ＝ 120 ÷ 10 ＝ 12 ですが、120 ÷ 4 ＋ 120 ÷ 6 ＝ 30 ＋ 20 ＝ 50 となり、2つはまったく等しくありません！',
        { mode: 'mc', trap: 'わる数にまちがえて分配法則を使ってしまうミス' });
    },
    function () { // T17 [陷阱] 連除性質巧算（a ÷ b ÷ c ＝ a ÷ (b × c)）
      var k = H.ri(4, 15), a = k * 20;
      return H.mkQ(2, 'わり算の性質（続けてわる計算）を使って工夫して計算しましょう：' + a + ' ÷ 4 ÷ 5 ＝',
        String(k), [String(k * 5), String(k * 4), String(k * 20)],
        '2つの数で続けてわることは、2つの数の積でわることと同じです：' + a + ' ÷ (4 × 5) ＝ ' + a + ' ÷ 20 ＝ ' + k + '。',
        { mode: 'fill', trap: '続けてわる計算で、わる数をひいたり後ろから先にわったりするミス' });
    },
    function () { // T18 [陷阱] 括號決定結果（問哪道列式才正確）
      var tot = H.ri(80, 120), spent = H.ri(24, 44), days = 4;
      return H.mkQ(2, 'はるとさんはもともと ' + tot + ' 円持っていて、本を買うのに ' + spent + ' 円使ったあと、残りのお金を ' + days + ' 日分に等しく分けておこづかいにしました。1日分のおこづかいを正しく求められる式はどれですか？',
        '(' + tot + ' － ' + spent + ') ÷ ' + days,
        [tot + ' － ' + spent + ' ÷ ' + days, tot + ' ÷ ' + days + ' － ' + spent, '(' + tot + ' ＋ ' + spent + ') ÷ ' + days],
        'まず残りのお金を求め（ひき算をかっこでくくる）、÷ ' + days + '：(' + tot + ' － ' + spent + ') ÷ ' + days + '。',
        { mode: 'mc', trap: '1つの式にまとめるときにかっこをつけ忘れるミス（式がちがうと0点になります）' });
    },
    function () { // T19 [高階] 必須用括號列式的兩步找回／均分應用題
      var name = H.pick(H.NAMES), paid = 200, p = H.ri(18, 28), q = H.ri(4, 6);
      var rem = paid - p * q;
      var friends = 2;
      if (rem % 2 !== 0) { p += 1; rem = paid - p * q; }
      var each = rem / friends;
      return H.mkQ(3, '（式を立てる文章題。（ ）を使って1つの式で表しましょう）' + name + '200 円を持っていき、 ' + q + ' 箱（1箱 ' + p + ' 円の色えんぴつを買ったあと、残りのお金を2人の妹に等しく分けました。妹1人分は何円になりますか？',
        each + ' ユアン', [rem + ' ユアン', (paid - p * q / 2) + ' ユアン', (each + 5) + ' ユアン'],
        '式：(200 － ' + p + ' × ' + q + ') ÷ 2 ＝ (200 － ' + (p * q) + ') ÷ 2 ＝ ' + rem + ' ÷ 2 ＝ ' + each + ' 円です。',
        { mode: 'word', trap: 'かっこをつけて式を立てること（そうしないとわり算を先にしてまちがえます）' });
    },
    function () { // T20 [高階] 乘法分配律變式（雙倍轉換：36×28 ＋ 72×36）
      var c = H.ri(12, 29), a = H.ri(24, 46), halfB = (100 - a) / 2;
      if ((100 - a) % 2 !== 0) { a += 1; halfB = (100 - a) / 2; }
      var ans = c * 100;
      return H.mkQ(3, '（応用・工夫した計算）筆算などでそのまま計算せず、かけ算の分配法則を使って工夫して計算しましょう：' + c + ' × ' + a + ' ＋ ' + (2 * c) + ' × ' + halfB + ' ＝',
        String(ans), [String(c * (a + halfB)), String(ans + c), String(ans * 2)],
        '取ってみろ ' + (2 * c) + ' × ' + halfB + ' を書きかえると ' + c + ' × (2 × ' + halfB + ') ＝ ' + c + ' × ' + (2 * halfB) + '；さらに取り出す共通の数は ' + c + '：' + c + ' × (' + a + ' ＋ ' + (2 * halfB) + ') ＝ ' + c + ' × 100 ＝ ' + ans + '！',
        { mode: 'word', trap: '倍数の形になおしてから分配法則を使う' });
    }
  ];

  // =========================================================================
  // 06. MATH-P4-06-IMPROPER：真分數、假分數與帶分數互化（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-06-IMPROPER'] = [
    function () { // T01 分類真分數
      var d = H.ri(5, 11), n = H.ri(2, d - 1);
      return H.mkQ(1, '次の分数のうち、「真分数」はどれですか？',
        n + '/' + d, [d + '/' + d, (d + 2) + '/' + d, '1 と 1/' + d],
        '真分数は分子が分母より必ず小さい（1より小さい数）ので、当てはまるのは ' + n + '/' + d + ' だけです。', { mode: 'mc' });
    },
    function () { // T02 分類假分數（含分子等於分母！）
      var d = H.ri(4, 9), n = d + H.ri(1, 5);
      return H.mkQ(1, '次の分数のうち、「仮分数」はどれですか？',
        n + '/' + d, [(d - 1) + '/' + d, '2 と 1/' + d, '1/' + d],
        '仮分数は分子が分母より大きいか等しい（値 ≥ 1）ので、 ' + n + '/' + d + ' が仮分数です。', { mode: 'mc' });
    },
    function () { // T03 帶分數化假分數
      var w = H.ri(2, 6), d = H.ri(3, 9), r = H.ri(1, d - 1);
      var num = w * d + r;
      return H.mkQ(1, '帯分数「' + w + ' また ' + r + '/' + d + '」を仮分数になおしましょう：',
        num + '/' + d, [(w * r + d) + '/' + d, (w + r) + '/' + d, (num + 1) + '/' + d],
        '分子 ＝ 整数 × 分母 ＋ もとの分子 ＝ ' + w + ' × ' + d + ' ＋ ' + r + ' ＝ ' + num + '、分母はそのままなので、 ' + num + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T04 假分數化帶分數
      var d = H.ri(4, 9), w = H.ri(2, 6), r = H.ri(1, d - 1);
      while (H.gcd(r, d) !== 1) r = 1;
      var num = w * d + r;
      return H.mkQ(1, '仮分数「' + num + '/' + d + '」を帯分数になおしましょう：',
        w + ' また ' + r + '/' + d, [(w - 1) + ' また ' + (r + d) + '/' + d, r + ' また ' + w + '/' + d, (w + 1) + ' また ' + r + '/' + d],
        num + ' ÷ ' + d + ' ＝ ' + w + ' … ' + r + '、商を整数部分、あまりを分子にすると、 ' + w + ' また ' + r + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T05 假分數化整數（剛好整除）
      var d = H.ri(3, 9), w = H.ri(3, 8), num = d * w;
      return H.mkQ(1, '仮分数「' + num + '/' + d + '」を整数になおしましょう：',
        String(w), [w + '/' + d, String(w + 1), String(w - 1)],
        num + ' ÷ ' + d + ' ＝ ' + w + '（あまりなし）、ちょうど整数 ' + w + '。', { mode: 'fill' });
    },
    function () { // T06 整數化指定分母的假分數
      var w = H.ri(3, 7), d = H.ri(4, 9);
      return H.mkQ(1, '整数「' + w + '」を分母が ' + d + ' の仮分数で表しましょう：',
        (w * d) + '/' + d, [w + '/' + d, (w + d) + '/' + d, (w * d + 1) + '/' + d],
        '1 ＝ ' + d + '/' + d + '、したがって ' + w + ' ＝ ' + (w * d) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T07 帶分數包含多少個單位分數（1/d）
      var w = H.ri(2, 5), d = H.ri(4, 8), r = H.ri(1, d - 1);
      var cnt = w * d + r;
      return H.mkQ(1, '「' + w + ' また ' + r + '/' + d + '」の中には全部で何個の 1/' + d + '？',
        cnt + ' 一つ', [(w + r) + ' 一つ', (w * d) + ' 一つ', r + ' 一つ'],
        'まず仮分数になおすと ' + cnt + '/' + d + '、つまり全部で ' + cnt + ' 個の 1/' + d + '。', { mode: 'fill' });
    },
    function () { // T08 帶分數拆分成「整數 ＋ 真分數」
      var w = H.ri(3, 8), d = H.ri(5, 9), r = H.ri(1, d - 1);
      return H.mkQ(1, '「' + w + ' また ' + r + '/' + d + '」は次のどの式と等しいですか？',
        w + ' ＋ ' + r + '/' + d, [w + ' × ' + r + '/' + d, w + ' － ' + r + '/' + d, w + ' ÷ ' + r + '/' + d],
        '帯分数は整数部分に真分数部分を「たした」数を表すので、 ' + w + ' ＋ ' + r + '/' + d + '（かけ算ではありません！）。', { mode: 'mc' });
    },
    function () { // T09 數線上假分數的位置（兩整數之間）
      var d = H.ri(4, 7), w = H.ri(2, 5), r = H.ri(1, d - 1), num = w * d + r;
      return H.mkQ(1, '仮分数「' + num + '/' + d + '」はどの隣り合う2つの整数の間にありますか？',
        w + ' そして ' + (w + 1), [(w - 1) + ' そして ' + w, (w + 1) + ' そして ' + (w + 2), '0 と 1'],
        num + '/' + d + ' ＝ ' + w + ' また ' + r + '/' + d + '、次の数より大きい： ' + w + ' 、次の数より小さい： ' + (w + 1) + '。', { mode: 'mc' });
    },
    function () { // T10 比較帶分數與假分數大小
      var d = H.ri(4, 7), w = H.ri(2, 5), r = H.ri(1, d - 2);
      var leftNum = w * d + r, rightNum = leftNum + 1;
      return H.mkQ(1, '大きさを比べましょう：「' + w + ' また ' + r + '/' + d + '」と「' + rightNum + '/' + d + '」のうち、どちらが大きいですか？',
        rightNum + '/' + d + ' のほうが大きい', [w + ' また ' + r + '/' + d + ' のほうが大きい', 'どちらも同じ', 'くらべられない'],
        w + ' また ' + r + '/' + d + ' ＝ ' + leftNum + '/' + d + ' ＜ ' + rightNum + '/' + d + '。', { mode: 'mc' });
    },
    function () { // T11 假分數化帶分數並約至最簡
      var w = H.ri(2, 5), half = H.ri(2, 5), d = half * 2, num = w * d + half;
      return H.mkQ(1, '仮分数「' + num + '/' + d + '」を帯分数に直し、もっとも簡単な分数に約分しましょう：',
        w + ' と 1/2', [w + ' また ' + half + '/' + d, (w + 1) + ' と 1/2', w + ' と 1/' + d],
        num + ' ÷ ' + d + ' ＝ ' + w + ' … ' + half + ' → ' + w + ' また ' + half + '/' + d + '、もっとも簡単な分数に約分すると ' + w + ' と 1/2。', { mode: 'fill' });
    },
    function () { // T12 除法寫成分數形式（a ÷ b ＝ a/b）
      var d = H.ri(4, 7), w = H.ri(2, 4), r = 1, a = w * d + r;
      return H.mkQ(1, '取ってみろ ' + a + ' 枚のピザを ' + d + ' 人の友だちに同じ数ずつ分けると、1人分は何枚ですか。（帯分数で答えましょう）',
        w + ' また ' + r + '/' + d + ' ブロック', [d + '/' + a + ' ブロック', (w + 1) + ' ブロック', w + ' また ' + d + '/' + r + ' ブロック'],
        a + ' ÷ ' + d + ' ＝ ' + a + '/' + d + ' ＝ ' + w + ' また ' + r + '/' + d + ' ブロック。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 分子等於分母（如 7/7）是真分數還是假分數？
      var d = H.ri(5, 12);
      return H.mkQ(2, '分数「' + d + '/' + d + '」はどの種類の分数ですか？',
        '仮分数', ['真分数', '帯分数', '真分数でも仮分数でもない'],
        '仮分数とは「分子が分母より大きいか、【等しい】分数」（大きさ ≥ 1）のことなので、 ' + d + '/' + d + '（＝ 1）は仮分数です！',
        { mode: 'mc', trap: '分子と分母が等しい分数を真分数と誤解' });
    },
    function () { // T14 [陷阱] 未知數使分數成真／假分數（最大真分數與最小假分數）
      var d = H.ri(6, 13);
      return H.mkQ(2, 'もし「a/' + d + '」が最大の真分数で、「b/' + d + '」が最小の仮分数であるとき（a、b はどちらも正の整数）、a ＋ b の値を求めましょう：',
        String(2 * d - 1), [String(2 * d), String(2 * d + 1), String(d)],
        '最大の真分数の分子 a ＝ ' + (d - 1) + '、最小の仮分数の分子 b ＝ ' + d + '（まちがって ' + (d + 1) + '！）；a ＋ b ＝ ' + (2 * d - 1) + '。',
        { mode: 'fill', trap: '最小の仮分数の分子を d＋1 と誤解' });
    },
    function () { // T15 [陷阱] 整數拆借 1 改寫（用於退位減法：5 ＝ 4 又 8/8）
      var w = H.ri(4, 9), d = H.ri(5, 11);
      return H.mkQ(2, '整数 ' + w + ' から 1 を借りて分数の形に書きかえると：' + w + ' ＝ ' + (w - 1) + ' と □/' + d + '、□のマスにどれくらい詰めるべきですか?',
        String(d), [String(w), '1', String(d - 1)],
        '借りた 1 ＝ ' + d + '/' + d + 'なので、 ' + w + ' ＝ ' + (w - 1) + ' また ' + d + '/' + d + '。',
        { mode: 'fill', trap: '1を借りて分母と分子が同じ分数に書きかえる' });
    },
    function () { // T16 [陷阱] 帶分數借 1 化假分數分子（如 3 又 2/7 ＝ 2 又 9/7）
      var w = H.ri(3, 8), d = H.ri(5, 10), r = H.ri(1, d - 2);
      var newR = d + r;
      return H.mkQ(2, 'くり下げて書きかえ：「' + w + ' また ' + r + '/' + d + ' ＝ ' + (w - 1) + ' と □/' + d + '」のとき、□ にあてはまる数はいくつですか？',
        String(newR), [String(r + 1), String(d - r), String(10 + r)],
        '整数から 1 を借りて ' + d + '/' + d + 'にし、もとの ' + r + '/' + d + ' もちろん ' + newR + '/' + d + 'をたします（10 をたすのではありません！）。',
        { mode: 'fill', trap: '帯分数で1を借りるときに10をたすと誤解' });
    },
    function () { // T17 [陷阱] 排序：混合真分數、假分數、帶分數與整數（全對才給分）
      var d = 5;
      // 9/5 (=1 4/5), 2, 1 又 3/5 (=8/5), 11/5 (=2 1/5)
      return H.mkQ(2, '次の4つの数を【小さい順】に並べましょう：2、9/5、1 と 3/5、11/5（すべて合っていれば正解）：',
        '1 と 3/5 ＜ 9/5 ＜ 2 ＜ 11/5',
        ['9/5 ＜ 1 と 3/5 ＜ 2 ＜ 11/5', '1 と 3/5 ＜ 2 ＜ 9/5 ＜ 11/5', '11/5 ＜ 2 ＜ 9/5 ＜ 1 と 3/5'],
        'すべて同じ分母の仮分数に直すと、1 と 3/5 ＝ 8/5、9/5、2 ＝ 10/5、11/5 なので、小さい順に 1 と 3/5 ＜ 9/5 ＜ 2 ＜ 11/5 となります。',
        { mode: 'mc', trap: 'いろいろな形の分数の大きさくらべと並べかえ' });
    },
    function () { // T18 [陷阱] 帶分數分子反比大於分母之非標準寫法整理
      var w = H.ri(2, 5), d = H.ri(4, 7), extra = d + H.ri(1, d - 1);
      var trueW = w + 1, trueR = extra - d;
      while (H.gcd(trueR, d) !== 1) { extra = d + 1; trueR = 1; }
      return H.mkQ(2, '形の整っていない分数「' + w + ' また ' + extra + '/' + d + '」を正しい帯分数に直しましょう（分数部分はもっとも簡単な真分数にします）：',
        trueW + ' また ' + trueR + '/' + d,
        [w + ' また ' + trueR + '/' + d, (trueW + 1) + ' また ' + trueR + '/' + d, trueW + ' また ' + extra + '/' + d],
        extra + '/' + d + ' ＝ 1 と ' + trueR + '/' + d + 'なので、整数部分の ' + w + ' もちろん ' + trueW + ' また ' + trueR + '/' + d + '。',
        { mode: 'fill', trap: '仮分数の部分を整数にくり上げる' });
    },
    function () { // T19 [高階] 單位分數補滿至下一個整數
      var w = H.ri(2, 5), d = H.ri(5, 9), r = H.ri(1, d - 1);
      var num = w * d + r, need = d - r, nextW = w + 1;
      return H.mkQ(3, '（チャレンジ問題）仮分数「' + num + '/' + d + '」に「1/' + d + '」を少なくとも何個たすと、もっとも小さい整数になりますか？また、その整数はいくつですか？',
        'あと ' + need + ' 個たすと整数 ' + nextW,
        ['あと ' + r + ' 個たすと整数 ' + nextW, 'あと ' + need + ' 個たすと整数 ' + w, 'あと ' + (need + d) + ' 個たすと整数 ' + (nextW + 1)],
        num + '/' + d + ' ＝ ' + w + ' また ' + r + '/' + d + 'になり、次の整数 ' + nextW + ' まであと ' + need + '/' + d + 'になり、つまり ' + need + ' 個の 1/' + d + '。',
        { mode: 'mc', trap: '次の整数まであとどれだけかを求める' });
    },
    function () { // T20 [高階] 分數的實物重量分配應用題（列式應用題）
      var kg = H.ri(11, 19), bags = H.pick([4, 6, 8]);
      while (kg % bags === 0) kg += 1;
      var ans = H.mixedFrac(kg, bags);
      return H.mkQ(3, '（式を書く文章題）同じ重さのオレンジ ' + kg + ' kg のお米を同じ重さずつ ' + bags + ' 袋に分けると、1袋の重さは何 kg ですか？（もっとも簡単な帯分数で答えましょう）',
        ans + ' キログラム', [H.frac(bags, kg) + ' キログラム', Math.floor(kg / bags) + ' キログラム', (Math.floor(kg / bags) + 1) + ' キログラム'],
        '式：' + kg + ' ÷ ' + bags + ' ＝ ' + kg + '/' + bags + ' ＝ ' + ans + ' kg です（もっとも簡単な分数に約分するのを忘れずに！）。',
        { mode: 'word', trap: 'わり算を帯分数にしてもっとも簡単な分数に約分する' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ja'];
  B.P4 = B.P4 || {};

  // =========================================================================
  // 07. MATH-P4-07-EQUIV：擴分、約分與最簡等值分數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-07-EQUIV'] = [
    function () { // T01 看分數條寫最簡分數（附 SVG）
      var pack = H.pick([[8, 4, '1/2'], [8, 6, '3/4'], [10, 4, '2/5'], [12, 4, '1/3'], [12, 9, '3/4'], [10, 6, '3/5']]);
      return H.mkQ(1, '図の長方形は等しく分けられています。色のついた部分は全体の何分のいくつですか？（もっとも簡単な分数に約分しましょう）',
        pack[2], [pack[1] + '/' + pack[0], H.frac(pack[0] - pack[1], pack[0]), '1/' + pack[1]],
        '全体は ' + pack[0] + ' 等分されていて、色のついた部分は ' + pack[1] + ' つ分をとるので、 ' + pack[1] + '/' + pack[0] + 'で、もっとも簡単な分数に約分すると ' + pack[2] + '。',
        { mode: 'fill', svg: H.SVG4.fracBar(pack[0], pack[1]) });
    },
    function () { // T02 基本擴分填分子
      var d = H.pick([3, 4, 5, 7]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var k = H.ri(2, 6);
      return H.mkQ(1, '等しい分数をつくって□をうめましょう：' + n + '/' + d + ' ＝ □/' + (d * k) + '、□のマスにどれくらい詰めるべきですか?',
        String(n * k), [String(n + k), String(n * (k - 1) || 1), String(d * k - n)],
        '分母は ' + d + ' × ' + k + ' → ' + (d * k) + 'なので、分子も × ' + k + '：' + n + ' × ' + k + ' ＝ ' + (n * k) + '。', { mode: 'fill' });
    },
    function () { // T03 基本擴分填分母
      var d = H.pick([4, 5, 6, 7]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var k = H.ri(3, 7);
      return H.mkQ(1, '等しい分数をつくって□をうめましょう：' + n + '/' + d + ' ＝ ' + (n * k) + '/□ のとき、□ にあてはまる数はいくつですか？',
        String(d * k), [String(d + k), String(d * (k - 1)), String(n * k + d)],
        '分子を ' + k + '倍したので、分母も ' + k + '：' + d + ' × ' + k + ' ＝ ' + (d * k) + '。', { mode: 'fill' });
    },
    function () { // T04 基本約分至最簡
      var base = H.pick([[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [5, 6], [3, 7]]);
      var k = H.ri(3, 8);
      var nn = base[0] * k, dd = base[1] * k;
      return H.mkQ(1, '分数「' + nn + '/' + dd + '」をもっとも簡単な分数に約分しましょう：',
        base[0] + '/' + base[1], [H.frac(base[0], base[1] + 1), (base[0] * 2) + '/' + (base[1] * 2), base[1] + '/' + base[0]],
        '分子と分母をどちらも最大公約数 ' + k + '：' + nn + '/' + dd + ' ＝ ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T05 判斷哪一個是最簡分數
      var base = H.pick(['5/8', '7/9', '4/7', '5/12', '7/10']);
      return H.mkQ(1, '次のうち、「これ以上約分できない分数」はどれですか？',
        base, ['6/9', '8/12', '10/15'],
        base + ' は分子と分母の公約数が 1 だけなので、これ以上約分できません。ほかの3つはどれもまだ約分できます。', { mode: 'mc' });
    },
    function () { // T06 辨別等值分數
      var base = H.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      var k = H.ri(3, 6);
      var eq = (base[0] * k) + '/' + (base[1] * k);
      return H.mkQ(1, '次のうち、「' + base[0] + '/' + base[1] + '」と答えが同じになる式はどれですか？',
        eq, [(base[0] + k) + '/' + (base[1] + k), (base[0] * k) + '/' + (base[1] * (k + 1)), (base[0] * 2) + '/' + (base[1] * 3)],
        '分子と分母にどちらもかける数は ' + k + ' もちろん ' + eq + '（分子と分母に同じ数を「たす」のは絶対にまちがいです！）。', { mode: 'mc' });
    },
    function () { // T07 連續等式擴分
      var n = 2, d = 5;
      var k1 = H.pick([2, 3]), k2 = H.pick([4, 6]);
      return H.mkQ(1, '等しい分数をつくりましょう：' + n + '/' + d + ' ＝ ' + (n * k1) + '/' + (d * k1) + ' ＝ □/' + (d * k2) + '□ どれくらい充填すべきですか?',
        String(n * k2), [String(n * k1 + k2), String(d * k2 - n), String(n * k2 + 1)],
        'は ' + n + '/' + d + ' の分母と分子を ' + k2 + ' 倍すると：' + n + ' × ' + k2 + ' ＝ ' + (n * k2) + '。', { mode: 'fill' });
    },
    function () { // T08 用通分（擴分）比較兩個異分母分數
      var pack = H.pick([
        ['2/3', '3/4', '3/4 のほうが大きい', '2/3 ＝ 8/12，3/4 ＝ 9/12'],
        ['3/5', '7/10', '7/10 のほうが大きい', '3/5 ＝ 6/10 ＜ 7/10'],
        ['5/6', '7/8', '7/8 のほうが大きい', '5/6 ＝ 20/24，7/8 ＝ 21/24'],
        ['4/5', '7/10', '4/5 のほうが大きい', '4/5 ＝ 8/10 ＞ 7/10']
      ]);
      return H.mkQ(1, '分母と分子に同じ数をかけて「' + pack[0] + '」と「' + pack[1] + '」のうち、どちらが大きいですか？',
        pack[2], [pack[2] === pack[0] + ' のほうが大きい' ? pack[1] + ' のほうが大きい' : pack[0] + ' のほうが大きい', 'どちらも同じ', 'くらべられない'],
        '通分してくらべると：' + pack[3] + 'なので、 ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T09 帶分數部分約簡
      var w = H.ri(2, 6), base = H.pick([[1, 2], [2, 3], [3, 4], [2, 5]]), k = H.ri(2, 5);
      return H.mkQ(1, '帯分数「' + w + ' また ' + (base[0] * k) + '/' + (base[1] * k) + '」をもっとも簡単な分数に約分しましょう：',
        w + ' また ' + base[0] + '/' + base[1],
        [(w / k > 1 ? Math.floor(w / k) : 1) + ' また ' + base[0] + '/' + base[1], w + ' また ' + (base[0] * 2) + '/' + (base[1] * 2), (w + 1) + ' また ' + base[0] + '/' + base[1]],
        '約分では、分数部分の分子と分母だけを ' + k + 'でわり、整数部分の ' + w + ' は変わらないので、 ' + w + ' また ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T10 大數約簡（雙重公因數）
      var base = H.pick([[3, 4], [2, 3], [3, 5], [5, 6]]), k = H.pick([6, 8, 9, 12]);
      return H.mkQ(1, '「' + (base[0] * k) + '/' + (base[1] * k) + '」をもっとも簡単な分数に約分しましょう：',
        base[0] + '/' + base[1], [(base[0] * 2) + '/' + (base[1] * 2), (base[0] * 3) + '/' + (base[1] * 3), base[1] + '/' + base[0]],
        '分子と分母の最大公約数は ' + k + 'なので、どちらもわる数は ' + k + ' もちろん ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T11 幾分之幾生活題（約至最簡）
      var tot = H.pick([24, 30, 36, 40]), part = H.pick([12, 15, 18, 20]);
      if (part >= tot) part = tot / 2;
      var ans = H.frac(part, tot);
      return H.mkQ(1, '4年A組には全部で ' + tot + ' 人の児童がいて、そのうち ' + part + ' 人がめがねをかけています。めがねをかけている人はクラス全体の何分のいくつですか？（もっとも簡単な分数に約分しましょう）',
        ans, [part + '/' + tot, H.frac(tot - part, tot), '1/2' === ans ? '1/3' : '1/2'],
        part + '/' + tot + ' をもっとも簡単な分数に約分すると ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 等值分數概念（分子分母同加一數值會變）
      return H.mkQ(1, '真分数「2/3」の分子と分母に【どちらも 2 をたして】「4/5」にすると、分数の大きさはどう変わりますか？',
        '大きくなる', ['変わらない', '小さくなる', 'もとの 2 倍になる'],
        '等しい分数をつくるときは、同じ数を「かける」ことしかできず、「たす」ことはできません！2/3 ＝ 10/15、4/5 ＝ 12/15 なので、同じ正の数をたすと真分数は大きくなります。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 分子加上某數，分母要乘多少／加多少才保持等值？
      var n = H.pick([2, 3]), d = H.pick([5, 7]), k = H.pick([3, 4]);
      var addN = n * (k - 1), addD = d * (k - 1);
      return H.mkQ(2, '分数「' + n + '/' + d + '」の分子に ' + addN + 'をたしたとき、分数の大きさを変えないためには、分母にいくつを【たせば】よいですか？',
        String(addD), [String(addN), String(d * k), String(k)],
        '分子は ' + n + ' → ' + (n + addN) + '（ ' + k + ' 倍）なので、分母も ' + k + ' → ' + (d * k) + '倍し、たす数は ' + (d * k) + ' － ' + d + ' ＝ ' + addD + '（まちがえて同じ ' + addN + '！）。',
        { mode: 'fill', trap: '分子にたす数から分母にたす数を求める（先に何倍かを考える）' });
    },
    function () { // T14 [陷阱] 單位換算分數化最簡（如 45 分鐘佔 1 小時幾分之幾）
      var pack = H.pick([
        ['45 分', '1 時間', '3/4', '45/60', '9/20', '4/5'],
        ['40 分', '1 時間', '2/3', '4/10', '2/5', '3/5'],
        ['25 cm', '1 m', '1/4', '1/40', '25/100', '1/5'],
        ['600 mL', '1 L', '3/5', '3/50', '6/10', '2/3'],
        ['750 g', '1 kg', '3/4', '3/40', '7/10', '4/5']
      ]);
      return H.mkQ(2, '「' + pack[0] + '」は「' + pack[1] + '」の何分のいくつですか？（もっとも簡単な分数に約分しましょう）',
        pack[2], [pack[3], pack[4], pack[5]],
        'まず同じ単位に直してから約分します：' + pack[0] + ' ÷ ' + pack[1] + ' ＝ ' + pack[2] + '。',
        { mode: 'fill', trap: '単位をそろえて分数にし、もっとも簡単な分数に約分する' });
    },
    function () { // T15 [陷阱] 找出分數之間的中間分數（把兩邊擴分）
      var pack = H.pick([
        ['1/3', '1/2', '5/12', '1/4', '2/3', '7/12'],
        ['2/5', '3/5', '1/2', '1/3', '2/3', '3/4'],
        ['1/4', '1/3', '7/24', '1/5', '1/2', '5/12']
      ]);
      return H.mkQ(2, '次のうち、「' + pack[0] + '」と「' + pack[1] + '」の間にある分数はどれですか？',
        pack[2], [pack[3], pack[4], pack[5]],
        '両端の分数の分母を同じ数にそろえると、間にある分数はすぐにわかります： ' + pack[2] + '。',
        { mode: 'mc', trap: '2つの分数の間にある分数をみつけるには分母をそろえる' });
    },
    function () { // T16 [陷阱] 多個分數由大至小排列（含 1/2 基準比較，全對才給分）
      return H.mkQ(2, '「2/3、5/8、7/12」を【大きい順】に並べましょう（すべて合っていれば正解）：',
        '2/3 ＞ 5/8 ＞ 7/12', ['5/8 ＞ 2/3 ＞ 7/12', '7/12 ＞ 5/8 ＞ 2/3', '2/3 ＞ 7/12 ＞ 5/8'],
        '分母を 24 に通分すると、2/3 ＝ 16/24、5/8 ＝ 15/24、7/12 ＝ 14/24 となるので、2/3 ＞ 5/8 ＞ 7/12 です。',
        { mode: 'mc', trap: '分母の異なる3つの分数の並べかえ（通分）' });
    },
    function () { // T17 [陷阱] 沒塗色部分（反向問法！）附 SVG
      var pack = H.pick([[8, 2, '3/4', '1/4'], [10, 4, '3/5', '2/5'], [12, 3, '3/4', '1/4'], [12, 8, '1/3', '2/3']]);
      return H.mkQ(2, '図を見て、【白い（色のついていない）】部分は全体の何分のいくつですか？（もっとも簡単な分数に約分しましょう。白い部分をきかれていることに注意！）',
        pack[2], [pack[3], (pack[0] - pack[1]) + '/' + pack[0], '1/2'],
        '白い部分は ' + (pack[0] - pack[1]) + ' つ分で、全体の ' + (pack[0] - pack[1]) + '/' + pack[0] + ' ＝ ' + pack[2] + '（まちがえて色のついた部分 ' + pack[3] + '！）。',
        { mode: 'fill', svg: H.SVG4.fracBar(pack[0], pack[1]), trap: '色のついていない白い部分をきく問題' });
    },
    function () { // T18 [陷阱] 假分數約分後再化帶分數
      var base = H.pick([[5, 3, '1 と 2/3'], [7, 4, '1 と 3/4'], [9, 4, '2 と 1/4'], [11, 5, '2 と 1/5']]);
      var k = H.ri(3, 6);
      return H.mkQ(2, '仮分数「' + (base[0] * k) + '/' + (base[1] * k) + '」をもっとも簡単な分数に約分し、帯分数に直しましょう：',
        base[2], [base[0] + '/' + base[1], '1 と 1/' + base[1], '3 と 1/' + base[1]],
        'まず分母と分子を ' + k + ' もちろん ' + base[0] + '/' + base[1] + 'でわり、帯分数に直すと ' + base[2] + '。',
        { mode: 'fill', trap: '仮分数を帯分数に直し忘れ、または約分し忘れ' });
    },
    function () { // T19 [高階] 已知最簡分數及分子分母之和反推原分數
      var base = H.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      var k = H.ri(3, 6), n = base[0] * k, d = base[1] * k, sum = n + d;
      return H.mkQ(3, '（チャレンジ問題）ある分数をいちばん簡単な分数に約分すると「' + base[0] + '/' + base[1] + '」になり、もとの分数の分子と分母の和は ' + sum + 'です。もとの分数はいくつですか？',
        n + '/' + d, [base[0] + '/' + base[1], (n + 2) + '/' + (d - 2), d + '/' + n],
        '約分後の分子と分母の和は ' + (base[0] + base[1]) + '；何倍したか ＝ ' + sum + ' ÷ ' + (base[0] + base[1]) + ' ＝ ' + k + '；もとの分数 ＝ (' + base[0] + '×' + k + ')/(' + base[1] + '×' + k + ') ＝ ' + n + '/' + d + '。',
        { mode: 'word', trap: '和と比から約分前のもとの分数を求める' });
    },
    function () { // T20 [高階] 兩桶水取用後比較誰吃得多（不同分數等值比較應用題）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(3, '（式を書いて答える問題）同じ大きさのピザが1枚ずつあります。' + p[0] + 'は 3/4 枚食べ、' + p[1] + 'は 9/12 枚食べ、はるとは 5/6 枚食べました。だれがいちばん多く食べましたか？同じ量を食べた2人はだれとだれですか？',
        'はるとがいちばん多い；' + p[0] + 'と' + p[1] + 'が同じ量',
        [p[1] + 'がいちばん多い；' + p[0] + 'とはるとが同じ量', p[0] + 'がいちばん多い；3人ともちがう', '3人とも同じ量を食べた'],
        '12で通分すると、3/4 ＝ 9/12（よって ' + p[0] + ' と ' + p[1] + ' は同じ量）、そして 5/6 ＝ 10/12 がいちばん大きいので、はるとがいちばん多く食べました！',
        { mode: 'mc', trap: '等しい分数の見分けと3つの数の大きさ比べ' });
    }
  ];

  // =========================================================================
  // 08. MATH-P4-08-FRACMIX：同分母分數加減混合（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-08-FRACMIX'] = [
    function () { // T01 同分母真分數加法（結果約至最簡）
      var pack = H.pick([[8, 1, 5, '3/4'], [10, 3, 5, '4/5'], [12, 1, 7, '2/3'], [9, 2, 4, '2/3'], [12, 5, 5, '5/6']]);
      return H.mkQ(1, '計算方法:' + pack[1] + '/' + pack[0] + ' ＋ ' + pack[2] + '/' + pack[0] + ' ＝（いちばん簡単な分数に約分しましょう）',
        pack[3], [(pack[1] + pack[2]) + '/' + (pack[0] * 2), (pack[1] + pack[2]) + '/' + pack[0], H.frac(Math.abs(pack[2] - pack[1]), pack[0])],
        '分母が同じ分数のたし算は、分母はそのままにして分子どうしをたします：(' + pack[1] + '＋' + pack[2] + ')/' + pack[0] + ' ＝ ' + (pack[1] + pack[2]) + '/' + pack[0] + ' ＝ ' + pack[3] + '。', { mode: 'fill' });
    },
    function () { // T02 同分母減法（約至最簡）
      var pack = H.pick([[8, 7, 3, '1/2'], [10, 9, 3, '3/5'], [12, 11, 5, '1/2'], [12, 11, 3, '2/3'], [9, 8, 2, '2/3']]);
      return H.mkQ(1, '計算方法:' + pack[1] + '/' + pack[0] + ' － ' + pack[2] + '/' + pack[0] + ' ＝（いちばん簡単な分数に約分しましょう）',
        pack[3], [(pack[1] - pack[2]) + '/' + pack[0], (pack[1] - pack[2]) + '/0', H.frac(pack[1] - pack[2] + 1, pack[0])],
        '(' + pack[1] + ' － ' + pack[2] + ')/' + pack[0] + ' ＝ ' + (pack[1] - pack[2]) + '/' + pack[0] + ' ＝ ' + pack[3] + '。', { mode: 'fill' });
    },
    function () { // T03 1 減去真分數
      var d = H.ri(5, 11), n = H.ri(2, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var ans = H.frac(d - n, d);
      return H.mkQ(1, '計算しましょう：1 － ' + n + '/' + d + ' ＝',
        ans, [n + '/' + d, '1 と ' + n + '/' + d, H.frac(d - n + 1, d)],
        '1 を ' + d + '/' + d + '：' + d + '/' + d + ' － ' + n + '/' + d + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 同分母真分數相加進位成帶分數
      var d = H.pick([5, 7, 8, 9]), a = H.ri(Math.ceil(d / 2), d - 1), b = H.ri(Math.ceil(d / 2), d - 1);
      var ans = H.mixedFrac(a + b, d);
      return H.mkQ(1, '計算方法:' + a + '/' + d + ' ＋ ' + b + '/' + d + ' ＝（約分した帯分数で答えましょう）',
        ans, [(a + b) + '/' + (2 * d), H.mixedFrac(a + b + 1, d), H.frac(Math.abs(a - b) || 1, d)],
        '分子をたすと ' + (a + b) + '/' + d + 'になり、約分して帯分数に直すと ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數加帶分數（不進位）
      var d = H.pick([5, 7, 9]), w1 = H.ri(1, 3), w2 = H.ri(1, 3), a = 1, b = H.ri(2, d - 2);
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, '計算方法:' + w1 + ' また ' + a + '/' + d + ' ＋ ' + w2 + ' また ' + b + '/' + d + ' ＝（いちばん簡単な分数に約分しましょう）',
        ans, [(w1 + w2) + ' また ' + (a + b) + '/' + (2 * d), H.mixedFrac((w1 + w2 + 1) * d + a + b, d), H.mixedFrac((w1 + w2) * d + b, d)],
        '整数どうし、分数どうしをたします：(' + w1 + '＋' + w2 + ') ＋ (' + a + '＋' + b + ')/' + d + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 帶分數加帶分數（分子滿 1 進位）
      var d = H.pick([5, 6, 7, 8]), w1 = H.ri(1, 3), w2 = H.ri(1, 3);
      var a = d - 1, b = H.ri(2, d - 1);
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, '計算方法:' + w1 + ' また ' + a + '/' + d + ' ＋ ' + w2 + ' また ' + b + '/' + d + ' ＝（約分した帯分数で答えましょう）',
        ans, [(w1 + w2) + ' また ' + (a + b) + '/' + d, (w1 + w2) + ' また ' + (a + b - d) + '/' + d, H.mixedFrac((w1 + w2) * d + a + b - 1, d)],
        '整数部分は ' + (w1 + w2) + '、分数部分は ' + (a + b) + '/' + d + '（1以上になったらくり上げます！）、整理して約分すると ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 帶分數減帶分數（不退位）
      var d = H.pick([5, 7, 8, 9]), w1 = H.ri(4, 7), w2 = H.ri(1, 3), b = H.ri(1, 2), a = H.ri(b + 2, d - 1);
      var ans = H.mixedFrac((w1 - w2) * d + (a - b), d);
      return H.mkQ(1, '計算方法:' + w1 + ' また ' + a + '/' + d + ' － ' + w2 + ' また ' + b + '/' + d + ' ＝（いちばん簡単な分数に約分しましょう）',
        ans, [H.mixedFrac((w1 - w2) * d + (a + b), d), H.mixedFrac((w1 - w2 - 1) * d + (a - b), d), H.mixedFrac((w1 + w2) * d + (a - b), d)],
        '整数部分をひくと ' + (w1 - w2) + '、分子をひくと ' + (a - b) + '/' + d + 'になり、約分すると ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 整數減帶分數（拆 1 退位！）
      var w1 = H.ri(5, 9), w2 = H.ri(1, 3), d = H.pick([5, 7, 8, 9]), r = H.ri(1, d - 1);
      while (H.gcd(r, d) !== 1) r = 1;
      var ans = (w1 - w2 - 1) + ' また ' + (d - r) + '/' + d;
      return H.mkQ(1, '計算方法:' + w1 + ' － ' + w2 + ' また ' + r + '/' + d + ' ＝',
        ans, [(w1 - w2) + ' また ' + r + '/' + d, (w1 - w2) + ' また ' + (d - r) + '/' + d, (w1 - w2 - 1) + ' また ' + r + '/' + d],
        '取ってみろ ' + w1 + ' を ' + (w1 - 1) + ' また ' + d + '/' + d + '、さらにひいて ' + w2 + ' また ' + r + '/' + d + ' ＝ ' + ans + '（くり下げを忘れないように！）。', { mode: 'fill' });
    },
    function () { // T09 同分母三個真分數連加
      var d = H.pick([7, 9, 10]), a = 2, b = 3, c = 4;
      var ans = H.mixedFrac(a + b + c, d);
      return H.mkQ(1, '計算方法:' + a + '/' + d + ' ＋ ' + b + '/' + d + ' ＋ ' + c + '/' + d + ' ＝（約分した帯分数で答えましょう）',
        ans, [(a + b + c) + '/' + (3 * d), H.mixedFrac(a + b + c + 1, d), H.mixedFrac(a + b + c - 1, d)],
        '(' + a + ' ＋ ' + b + ' ＋ ' + c + ')/' + d + ' ＝ ' + (a + b + c) + '/' + d + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 同分母加減混合（無括號）
      var d = H.pick([7, 8, 9]), a = H.ri(4, d - 1), b = H.ri(1, 3), c = H.ri(2, d - 1);
      var totN = a - b + c;
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(1, '計算方法:' + a + '/' + d + ' － ' + b + '/' + d + ' ＋ ' + c + '/' + d + ' ＝（いちばん簡単な分数に約分しましょう）',
        ans, [H.mixedFrac(a + b + c, d), H.mixedFrac(Math.max(1, Math.abs(a - b - c)), d), H.mixedFrac(totN + 1, d)],
        '左から順に計算します：(' + a + ' － ' + b + ' ＋ ' + c + ')/' + d + ' ＝ ' + totN + '/' + d + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 繩長接駁生活題
      var d = 8, w1 = H.ri(1, 3), a = 3, w2 = H.ri(1, 2), b = 3;
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, '赤いひもの長さは ' + w1 + ' また ' + a + '/' + d + ' m、青いひもの長さは ' + w2 + ' また ' + b + '/' + d + ' mです。2本のひもの長さの合計は何mですか？（約分して答えましょう）',
        ans + ' m', [(w1 + w2) + ' と 6/8 m', H.mixedFrac((w1 + w2) * d + a + b + 1, d) + ' m', (w1 + w2 + 1) + ' m'],
        '(' + w1 + '＋' + w2 + ') ＋ (3＋3)/8 ＝ ' + (w1 + w2) + ' と 6/8 ＝ ' + ans + ' mです。', { mode: 'fill' });
    },
    function () { // T12 果汁飲用剩餘量
      var d = 5, w = H.ri(2, 4), r = 4, drink = 2;
      return H.mkQ(1, 'びんの中に ' + w + ' また ' + r + '/' + d + ' Lのオレンジジュースがあり、そのうち ' + drink + '/' + d + ' L飲むと、残りのオレンジジュースは何Lですか？',
        w + ' また ' + (r - drink) + '/' + d + ' L', [(w - 1) + ' また ' + (r - drink) + '/' + d + ' L', w + ' また ' + (r + drink) + '/' + d + ' L', (r - drink) + '/' + d + ' L'],
        w + ' また ' + r + '/' + d + ' － ' + drink + '/' + d + ' ＝ ' + w + ' また ' + (r - drink) + '/' + d + ' L です。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 帶分數拆餅退位減法（分子不夠減！）
      var d = H.pick([5, 7, 8, 9]), w1 = H.ri(4, 7), w2 = H.ri(1, 2);
      var a = H.ri(1, 2), b = H.ri(d - 2, d - 1);
      var tot = (w1 - w2) * d + (a - b);
      var ans = H.mixedFrac(tot, d);
      return H.mkQ(2, '計算方法:' + w1 + ' また ' + a + '/' + d + ' － ' + w2 + ' また ' + b + '/' + d + ' ＝（分子がひけないときはくり下げに注意！）',
        ans, [(w1 - w2) + ' また ' + (b - a) + '/' + d, H.mixedFrac(tot + d, d), H.mixedFrac(tot + 1, d)],
        '分子が ' + a + ' ＜ ' + b + 'なので、整数から1をかりて直します：' + w1 + ' また ' + a + '/' + d + ' ＝ ' + (w1 - 1) + ' また ' + (a + d) + '/' + d + '、そこから ' + w2 + ' また ' + b + '/' + d + ' もちろん ' + ans + 'をひきます（反対にして ' + b + ' － ' + a + '！）。',
        { mode: 'fill', trap: '帯分数のくり下げひき算で分子を反対にひく誤り' });
    },
    function () { // T14 [陷阱] 含括號的同分母加減混合（先算括號內！）
      var d = 7, w = 5, a = 1, b = 3, c = 2; // 5 - (1 3/7 + 2/7) = 5 - 1 5/7 = 3 2/7
      var wTot = H.ri(4, 7), wSub = H.ri(1, 2);
      var totN = wTot * d - (wSub * d + b + c);
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(2, '計算方法:' + wTot + ' － (' + wSub + ' また ' + b + '/' + d + ' ＋ ' + c + '/' + d + ') ＝',
        ans, [H.mixedFrac(wTot * d - wSub * d - b + c, d), H.mixedFrac(totN + d, d), H.mixedFrac(totN - 1, d)],
        'かっこ内を先に計算すると ＝ ' + wSub + ' また ' + (b + c) + '/' + d + '、次に ' + wTot + ' からくり下げてひくと、 ' + ans + '。',
        { mode: 'fill', trap: 'かっこの前のマイナスでかっこをはずすときの符号ミス' });
    },
    function () { // T15 [陷阱] 加減先後次序陷阱（a － b ＋ c 不可先加 b＋c！）
      var d = 9, a = H.ri(7, 8), b = H.ri(4, 5), c = H.ri(2, 3);
      var ans = H.frac(a - b + c, d);
      var wrongN = Math.max(1, a - (b + c));
      return H.mkQ(2, '計算方法:' + a + '/' + d + ' － ' + b + '/' + d + ' ＋ ' + c + '/' + d + ' ＝（注意：先に計算してはいけない部分： ' + b + '/' + d + ' ＋ ' + c + '/' + d + '！）',
        ans, [H.frac(wrongN, d), H.frac(a + b + c, d), H.frac(a - b, d)],
        'たし算とひき算は同じ優先順位なので、左から順に計算します：' + a + '/' + d + ' － ' + b + '/' + d + ' ＝ ' + (a - b) + '/' + d + 'になり、さらに ' + c + '/' + d + ' ＝ ' + ans + '。',
        { mode: 'fill', trap: 'たし算とひき算の混じった式で右のたし算を先に計算する誤り' });
    },
    function () { // T16 [陷阱] 逆向比較分數減法（「甲比乙重 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), d = 8;
      var w1 = H.ri(3, 5), a = 3, b = 5; // 退位減！
      var diffN = w1 * d + a - (1 * d + b);
      var ans = H.mixedFrac(diffN, d);
      return H.mkQ(2, p[0] + 'のランドセルの重さは ' + w1 + ' また ' + a + '/' + d + ' kgで、' + p[1] + 'のランドセルより 1 と ' + b + '/' + d + ' kg「重い」です。' + p[1] + 'のランドセルの重さは何kgですか？（約分して答えましょう）',
        ans + ' キログラム', [H.mixedFrac(w1 * d + a + d + b, d) + ' キログラム', H.mixedFrac(diffN + d, d) + ' キログラム', (w1 - 1) + ' と 1/4 kg'],
        p[0] + 'のほうが重いので、' + p[1] + 'のほうが軽く、ひき算を使います：' + w1 + ' また ' + a + '/' + d + ' － 1 と ' + b + '/' + d + ' ＝ ' + ans + ' kg（「重い」という言葉を見てうっかりたし算にしないように！）。',
        { mode: 'fill', trap: '逆のくらべ方で「重い」を見てひき算・くり下げをする問題' });
    },
    function () { // T17 [陷阱] 減去兩次後餘下（帶分數連減退位）
      var d = 6, orig = H.ri(4, 6), u1 = 5, u2 = 5; // orig - 5/6 - 5/6 = orig - 10/6 = orig - 1 2/3
      var remN = orig * d - u1 - u2;
      var ans = H.mixedFrac(remN, d);
      return H.mkQ(2, '長さ ' + orig + ' mのリボンから、まず ' + u1 + '/' + d + ' m切り、さらに ' + u2 + '/' + d + ' m切りました。残りは何mですか？（約分して答えましょう）',
        ans + ' m', [H.mixedFrac(orig * d - u1, d) + ' m', H.mixedFrac(remN + d, d) + ' m', (orig - 1) + ' と 2/3 m'],
        '合わせて 10/6 ＝ 1 と 2/3 m切りました；残りは ' + orig + ' － 1 と 2/3 ＝ ' + ans + ' mです。',
        { mode: 'fill', trap: '2つの分数を続けてひく計算（くり下げと約分あり）' });
    },
    function () { // T18 [陷阱] 帶分數巧算交換位置（先加湊整再減）
      var d = 7, w1 = H.ri(2, 4), w2 = H.ri(1, 2), w3 = H.ri(1, 3);
      var a = 2, b = 4, c = 5; // a+c = 7 = 1整！
      var totN = (w1 - w2 + w3) * d + (a - b + c);
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(2, 'くふうして計算：' + w1 + ' また ' + a + '/' + d + ' － ' + w2 + ' また ' + b + '/' + d + ' ＋ ' + w3 + ' また ' + c + '/' + d + ' ＝',
        ans, [H.mixedFrac(totN + d, d), H.mixedFrac(Math.max(1, totN - d), d), H.mixedFrac(totN + 1, d)],
        '符号ごと順番を入れかえて整数を作ります：(' + w1 + ' と 2/7 ＋ ' + w3 + ' と 5/7) － ' + w2 + ' と 4/7 ＝ ' + (w1 + w3 + 1) + ' － ' + w2 + ' と 4/7 ＝ ' + ans + '。',
        { mode: 'fill', trap: '交換のきまりで整数を作ってからくり下げひき算' });
    },
    function () { // T19 [高階] 兩桶水倒入大缸，問離滿缸還差多少（列式應用題）
      var cap = H.ri(6, 9), d = 10, w1 = 2, a = 7, w2 = 1, b = 9; // sum = 4 6/10 = 4 3/5
      var remN = cap * d - (w1 * d + a + w2 * d + b);
      var ans = H.mixedFrac(remN, d);
      return H.mkQ(3, '（式を書いて答える問題）空のバケツの容積は ' + cap + ' Lです。お母さんはまず ' + w1 + ' また ' + a + '/' + d + ' Lの水を入れ、さらに ' + w2 + ' また ' + b + '/' + d + ' Lの水を入れました。バケツをちょうどいっぱいにするには、あと何Lの水を入れる必要がありますか？（かっこを使った1つの式に表し、約分して答えましょう）',
        ans + ' L', [H.mixedFrac(w1 * d + a + w2 * d + b, d) + ' L', H.mixedFrac(remN + d, d) + ' L', H.mixedFrac(remN + 2, d) + ' L'],
        '式：' + cap + ' － (' + w1 + ' また ' + a + '/' + d + ' ＋ ' + w2 + ' また ' + b + '/' + d + ') ＝ ' + cap + ' － 4 と 3/5 ＝ ' + ans + ' L です。',
        { mode: 'word', trap: 'かっこのたし算とくり下げひき算・約分' });
    },
    function () { // T20 [高階] 繩子打結重疊求總長（扣減打結消耗）
      var d = 8, w1 = 2, a = 5, w2 = 1, b = 7, knot = 3; // 2 5/8 + 1 7/8 - 3/8 = 4 1/8
      var totN = (w1 + w2) * d + a + b - knot;
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(3, '（式を書いて答える問題）長さ ' + w1 + ' また ' + a + '/' + d + ' mの麻ひもと、長さ ' + w2 + ' また ' + b + '/' + d + ' mの麻ひもを結び合わせました。結び目に合計 ' + knot + '/' + d + ' m使いました。結び合わせた後のひも全体の長さは何mですか？（約分して答えましょう）',
        ans + ' m', [H.mixedFrac((w1 + w2) * d + a + b, d) + ' m', H.mixedFrac(totN - knot, d) + ' m', H.mixedFrac(totN + d, d) + ' m'],
        '式：' + w1 + ' また ' + a + '/' + d + ' ＋ ' + w2 + ' また ' + b + '/' + d + ' － ' + knot + '/' + d + ' ＝ ' + ans + ' m（結び目に使った長さをひき忘れないように！）。',
        { mode: 'word', trap: 'つなぎ目（結び目）で使った長さをひく問題' });
    }
  ];

  // =========================================================================
  // 09. MATH-P4-09-DEC1：小數（一）：十分位、百分位位值與末尾零（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-09-DEC1'] = [
    function () { // T01 小數讀法（小數部分逐個數字讀！）
      var w = H.ri(3, 15), d1 = H.ri(1, 9), d2 = H.ri(1, 9);
      var ch = ['れい', '一つ', '二つ', '三つ', '四', '五', '六', 'なな', '八', 'きゅう'];
      var wRead = w >= 10 ? ('十' + (w % 10 ? ch[w % 10] : '')) : ch[w];
      var ans = wRead + 'てん' + ch[d1] + ch[d2];
      var bad1 = wRead + 'てん' + ch[d1] + '十' + ch[d2];
      return H.mkQ(1, '小数「' + w + '.' + d1 + d2 + '」の正しい読み方はどれですか？',
        ans, [bad1, wRead + 'てんれい' + ch[d1] + ch[d2], ch[d1] + ch[d2] + 'てん' + wRead],
        '小数点より後の数字は1つずつ読みます（「〜じゅう〜」とは読みません）：読み方は「' + ans + '」。', { mode: 'mc' });
    },
    function () { // T02 指出十分位數字
      var a = H.ri(1, 9), b = H.ri(1, 9), c = H.ri(1, 9);
      while (b === a || b === c) b = (b % 9) + 1;
      return H.mkQ(1, '小数「' + a + '.' + b + c + '」で、「1/10の位（小数第一位）」の数字はどれですか？',
        String(b), [String(c), String(a), '0'],
        '小数点の右の1けた目が1/10の位なので、数字は ' + b + '。', { mode: 'fill' });
    },
    function () { // T03 指出百分位數字的數值
      var a = H.ri(2, 8), b = H.ri(1, 9), c = H.ri(1, 9);
      while (c === a || c === b) c = (c % 9) + 1;
      return H.mkQ(1, '小数「' + a + '.' + b + c + '」で、数字「' + c + '」が表す数はいくつですか？',
        '0.0' + c, ['0.' + c, String(c), String(c * 100)],
        c + ' は1/100の位（小数第二位）にあり、 ' + c + ' 個分の 0.01、つまり 0.0' + c + '。', { mode: 'fill' });
    },
    function () { // T04 展開式合成小數
      var t = H.ri(2, 7), u = H.ri(1, 9), d1 = H.ri(1, 8), d2 = H.ri(1, 9);
      var ans = t + '' + u + '.' + d1 + d2;
      return H.mkQ(1, 'は ' + t + ' 個の 10、' + u + ' 個の 1、' + d1 + ' 個の 0.1 と ' + d2 + ' 個の 0.01 でできた数はいくつですか？',
        ans, [t + '' + u + '.' + d2 + d1, t + '.' + u + d1 + d2, u + '' + t + '.' + d1 + d2],
        '位をそろえて書くと：' + (t * 10) + ' ＋ ' + u + ' ＋ 0.' + d1 + ' ＋ 0.0' + d2 + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 末尾補零與刪零性質（3.5 ＝ 3.50）
      var w = H.ri(2, 9), d1 = H.ri(1, 9);
      return H.mkQ(1, '次のうち、「' + w + '.' + d1 + '」と等しい小数はどれですか？',
        w + '.' + d1 + '0', [w + '.0' + d1, w + '0.' + d1, '0.' + w + d1],
        '小数のいちばん右に「0」をつけたり消したりしても、大きさは変わりません（' + w + '.' + d1 + ' ＝ ' + w + '.' + d1 + '0）；でも、途中に 0 を入れると大きさが変わります！', { mode: 'mc' });
    },
    function () { // T06 化簡小數（刪去多餘尾零）
      var w = H.ri(4, 19), d1 = H.ri(1, 9);
      return H.mkQ(1, '小数「' + w + '.' + d1 + '00」をいちばん簡単な小数の表し方にしましょう：',
        w + '.' + d1, [w + '.' + d1 + '0', String(w) + String(d1), w + '.0' + d1],
        '小数のいちばん右の余分な 0 を消すと、 ' + w + '.' + d1 + '。', { mode: 'fill' });
    },
    function () { // T07 兩位小數化為分母 100 的分數（並約簡）
      var pack = H.pick([['0.25', '1/4'], ['0.75', '3/4'], ['0.2', '1/5'], ['0.4', '2/5'], ['0.6', '3/5'], ['0.8', '4/5'], ['0.5', '1/2']]);
      return H.mkQ(1, '小数「' + pack[0] + '」をいちばん簡単な分数に直しましょう：',
        pack[1], ['1/3', '2/3', '1/8'],
        pack[0] + ' を分数に直して約分すると ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T08 港幣角／元轉寫兩位小數
      var dollars = H.ri(5, 38), cents = H.pick([5, 10, 20, 50, 80]);
      var ans = dollars + '.' + (cents < 10 ? '0' + cents : String(cents));
      return H.mkQ(1, '「' + dollars + ' 元 ' + cents + ' セント」を「ドル」単位の小数で表しましょう（小数第二位まで）：',
        ans + ' ユアン', [dollars + '.' + cents + ' ユアン', (dollars + cents / 10).toFixed(2) + ' ユアン', (dollars * 10 + cents / 10).toFixed(2) + ' ユアン'],
        '1 ドル ＝ 100 セントなので、' + cents + ' セント ＝ ' + (cents / 100).toFixed(2) + ' ドル、よって合計は ' + ans + ' 円です。', { mode: 'mc' });
    },
    function () { // T09 厘米化米（兩位小數）
      var m = H.ri(1, 5), cm = H.pick([8, 15, 25, 40, 75]);
      var ans = H.fmt(m + cm / 100, 2);
      return H.mkQ(1, '「' + m + ' m ' + cm + ' cm」を「m」単位の小数で表しましょう：',
        ans + ' m', [H.fmt(m + cm / 10, 2) + ' m', (m * 100 + cm) + ' m', H.fmt(m + cm / 1000, 3) + ' m'],
        '1 m ＝ 100 cm なので、' + cm + ' cm ＝ ' + (cm / 100) + ' m、合わせて ' + ans + ' mです。', { mode: 'fill' });
    },
    function () { // T10 比較一位小數與兩位小數大小
      var w = H.ri(3, 8), a = H.ri(4, 8), b = a - 1;
      var x = w + '.' + a, y = w + '.' + b + '9';
      return H.mkQ(1, '「' + x + '」と「' + y + '」では、どちらの小数が大きいですか？',
        x + ' のほうが大きい', [y + ' のほうが大きい', 'どちらも同じ大きさ', 'くらべられない'],
        'まず 1/10 の位をくらべます：' + x + ' ＝ ' + x + '0、1/10 の位が ' + a + ' ＞ ' + b + 'なので、 ' + x + ' のほうが大きいです（けた数が多いほど大きいと思わないように！）。', { mode: 'mc' });
    },
    function () { // T11 0.01 的個數
      var w = H.ri(1, 4), d1 = H.ri(2, 8), d2 = H.ri(1, 9);
      var cnt = w * 100 + d1 * 10 + d2;
      return H.mkQ(1, '小数「' + w + '.' + d1 + d2 + '」には 0.01 が合わせて何個入っていますか？',
        cnt + ' 一つ', [d2 + ' 一つ', (d1 * 10 + d2) + ' 一つ', (cnt * 10) + ' 一つ'],
        '1 ＝ 0.01 が100個、0.1 ＝ 0.01 が10個なので、合計 ' + cnt + ' 個の 0.01 です。', { mode: 'fill' });
    },
    function () { // T12 十分位為 0 的寫法（如 5 個一與 7 個百分之一）
      var w = H.ri(3, 9), c = H.ri(2, 9);
      return H.mkQ(1, 'ある数は、1万を ' + w + ' 個の 1 と ' + c + ' 個の 0.01 でできています。小数で書くとどうなりますか？',
        w + '.0' + c, [w + '.' + c, w + '.' + c + '0', '0.' + w + c],
        '1/10 の位に数字がないときは、0 を書いて位をうめます：' + w + '.0' + c + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 哪個「0」刪去後小數值會改變？
      var w = H.ri(2, 8), d = H.ri(3, 9);
      return H.mkQ(2, '次のうち、小数のすべての「0」を消すと、数の大きさが「変わる」ものはどれですか？',
        w + '.0' + d, [w + '.' + d + '0', w + '.' + d + '00', (w + 1) + '.50'],
        w + '.0' + d + ' の 0 は 1/10 の位（途中の位）にあるので、消すと ' + w + '.' + d + 'になり、数が大きくなります！ほかの3つの 0 はすべていちばん右にあります。',
        { mode: 'mc', trap: '途中の 0 は消せない、いちばん右の 0 だけ消せる' });
    },
    function () { // T14 [陷阱] 小數排序（含整數、一位、兩位小數，全對才給分）
      var w = H.ri(4, 7);
      var a = w + '.09', b = w + '.19', c = w + '.2', d = w + '.25';
      return H.mkQ(2, '「' + c + '、' + a + '、' + d + '、' + b + '」を【小さい順】に並べましょう（すべて正解で得点）：',
        a + ' ＜ ' + b + ' ＜ ' + c + ' ＜ ' + d,
        [c + ' ＜ ' + a + ' ＜ ' + b + ' ＜ ' + d, a + ' ＜ ' + c + ' ＜ ' + b + ' ＜ ' + d, d + ' ＜ ' + c + ' ＜ ' + b + ' ＜ ' + a],
        '取ってみろ ' + c + ' に 0 を補って ' + c + '0 と見て、上の位から順にくらべると ' + a + ' ＜ ' + b + ' ＜ ' + c + ' ＜ ' + d + '。',
        { mode: 'mc', trap: '小数第一位までの数を小数第二位までの数より小さいと誤解' });
    },
    function () { // T15 [陷阱] 跑步計時比賽（時間越短越快＝冠軍！）
      var p = H.pickN(H.NAMES, 3);
      var t1 = '13.85', t2 = '13.9', t3 = '14.02';
      return H.mkQ(2, '100 m 走の決勝で、' + p[0] + 'は ' + t2 + ' 秒、' + p[1] + 'は ' + t1 + ' 秒、' + p[2] + 'は ' + t3 + ' 秒走りました。だれが1位ですか？',
        p[1], [p[0], p[2], p[0] + 'と' + p[1] + '同率1位'],
        'かけっこは時間が短いほど速いです！13.85 ＜ 13.90 ＜ 14.02 なので、 ' + p[1] + ' が1位です（一番大きい数字を選ばないようにしましょう！）。',
        { mode: 'mc', trap: 'かけっこは時間が短いほど速い' });
    },
    function () { // T16 [陷阱] 兩位小數之間有多少個兩位小數 vs 無限多個小數
      return H.mkQ(2, '「0.5」と「0.6」の間（0.5 と 0.6 はふくまない）に、「小数第二位までの数」は全部でいくつありますか？',
        '9 個', ['0個', '10', '無限個'],
        '0.51、0.52、0.53、0.54、0.55、0.56、0.57、0.58、0.59 で、ちょうど 9 個あります（小数のけた数に制限がなければ無限個あります）。',
        { mode: 'mc', trap: '小数第二位までの数の個数（9 個、0 や 10 と誤答しないように）' });
    },
    function () { // T17 [陷阱] 1 米 5 厘米誤寫成 1.5 米陷阱
      var m = H.ri(2, 6), cm = H.ri(3, 9);
      return H.mkQ(2, '「' + m + ' m ' + cm + ' cm」を「m」の単位の小数で表すと、正しい答えは何ですか？',
        m + '.0' + cm + ' m', [m + '.' + cm + ' m', m + '.' + cm + '0 m', '0.' + m + cm + ' m'],
        cm + ' cm ＝ ' + cm + '/100 m ＝ 0.0' + cm + ' m となり、1/10の位に 0 を補って ' + m + '.0' + cm + ' m です（' + m + '.' + cm + ' m は ' + m + ' m ' + (cm * 10) + ' cmではありません！）。',
        { mode: 'mc', trap: '1けたの cm を m に直すときに 1/10の位の 0 を書きわすれる' });
    },
    function () { // T18 [陷阱] 同一數字在不同位值的倍數關係
      var d = H.ri(3, 8);
      return H.mkQ(2, '小数「' + d + '.0' + d + '」の中で、一の位の「' + d + '」は 1/100の位の「' + d + '」の何倍ですか？',
        '100 倍', ['10 倍', '1000 倍', '1 倍'],
        '一の位は ' + d + 'を表し、1/100の位は 0.0' + d + 'を表します。2けた離れている（10 × 10）ので、100 倍です！',
        { mode: 'mc', trap: '2けた離れた位は 10 倍ではなく 100 倍' });
    },
    function () { // T19 [高階] 用數字卡組大於某數的最小兩位小數（思考題）
      return H.mkQ(3, '（チャレンジ問題）数字カード「0、3、5、8」と小数点をそれぞれ1回ずつ使って、「3 より大きい最小の小数第二位までの数」を作ります。この小数はいくつですか？',
        '30.58', ['3.058', '35.08', '3.58'],
        '「小数第二位までの数」（小数点の後ろがちょうど2けた）で4枚のカードをすべて使う必要があるため、整数部分は2けたになります。3 より大きく最小にするには、整数部分を最小の2けたの数 30 にし、小数部分を 58 にして 30.58 となります（3.058 は小数第三位までの数なので条件に合いません！）。',
        { mode: 'mc', trap: '小数第二位までの数に限定し、4枚のカードをすべて使う' });
    },
    function () { // T20 [高階] 跳遠與跑步雙向比較應用題
      var p = H.pickN(H.NAMES, 3);
      return H.mkQ(3, '（文章問題）立ち幅とびの大会で、' + p[0] + 'は 1.65 m とび、' + p[1] + 'は 1.7 m とび、' + p[2] + 'は 1 m 68 cm とびました。高いほうから順に1位・2位・3位を並べましょう（全問正解で得点）：',
        p[1] + '（1位）、' + p[2] + '（2位）、' + p[0] + '（3位）',
        [p[2] + '（1位）、' + p[0] + '（2位）、' + p[1] + '（3位）', p[0] + '（1位）、' + p[2] + '（2位）、' + p[1] + '（3位）', p[1] + '（1位）、' + p[0] + '（2位）、' + p[2] + '（3位）'],
        'すべて m に直します：' + p[1] + ' 1.70 m ＞ ' + p[2] + ' 1.68 m ＞ ' + p[0] + ' 1.65 m（とんだきょりが長いほど順位が高いです！）。',
        { mode: 'mc', trap: '単位をそろえ、小数第一位までの数に 0 を補ってくらべる' });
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
      return H.mkQ(1, '計算方法:' + a.toFixed(1) + ' ＋ ' + b.toFixed(1) + ' ＝',
        H.fmt(ans, 1), [H.fmt(H.rd(ans - 1, 1), 1), H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(ans + 0.1, 1), 1)],
        '小数点をそろえてたし算します：' + a.toFixed(1) + ' ＋ ' + b.toFixed(1) + ' ＝ ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數加法
      var a = H.ri(125, 485) / 100, b = H.ri(135, 395) / 100;
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, '計算方法:' + a.toFixed(2) + ' ＋ ' + b.toFixed(2) + ' ＝',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 0.1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        '小数点をそろえて位ごとにたし、末尾に 0 があればけして ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T03 一位小數減法（退位）
      var b = H.ri(16, 48) / 10, a = H.rd(b + H.ri(14, 39) / 10, 1);
      if (Math.round(a * 10) % 10 >= Math.round(b * 10) % 10) { a = H.rd(Math.floor(a) + 0.2, 1); b = H.rd(Math.floor(b) + 0.7, 1); if (a <= b) a = H.rd(b + 2.5, 1); }
      var ans = H.rd(a - b, 1);
      return H.mkQ(1, '計算方法:' + a.toFixed(1) + ' － ' + b.toFixed(1) + ' ＝',
        H.fmt(ans, 1), [H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(Math.abs(ans - 0.5), 1), 1), H.fmt(H.rd(a + b, 1), 1)],
        '小数点をそろえます。1/10の位がひけないので一の位から 1 くり下げます：' + a.toFixed(1) + ' － ' + b.toFixed(1) + ' ＝ ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T04 兩位小數減法
      var a = H.pick([8.42, 9.35, 7.24, 6.53]), b = H.pick([2.68, 3.79, 4.86]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(1, '計算方法:' + a.toFixed(2) + ' － ' + b.toFixed(2) + ' ＝',
        H.fmt(ans, 2), [H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 0.1, 2), 2), H.fmt(H.rd(ans + 0.2, 2), 2)],
        '小数点をそろえてくり下げてひき算すると、 ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T05 異位小數加法（一位加兩位，小數點對齊！）
      var a = H.pick([4.6, 5.8, 7.4, 8.9]), b = H.pick([2.35, 3.47, 1.86]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, '計算方法:' + a + ' ＋ ' + b + ' ＝（末位ではなく、小数点をそろえることに注意！）',
        H.fmt(ans, 2), [H.fmt(H.rd(a / 10 + b, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        '取ってみろ ' + a + ' を ' + a.toFixed(2) + ' と表し、小数点をそろえてたし算します：' + a.toFixed(2) + ' ＋ ' + b + ' ＝ ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T06 整數加小數
      var a = H.ri(8, 25), b = H.pick([3.45, 4.78, 6.25, 2.85]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, '計算方法:' + a + ' ＋ ' + b + ' ＝',
        H.fmt(ans, 2), [H.fmt(H.rd(a / 100 + b, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        '整数の小数点は一の位の右（' + a + '.00）にあり、そろえてたすと ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T07 購物總價（兩件小數標價）
      var name = H.pick(H.NAMES), i1 = H.pick(H.ITEMS_STATIONERY), i2 = H.pick(H.ITEMS_SNACK);
      var p1 = H.pick([12.5, 16.8, 18.4]), p2 = H.pick([6.8, 9.5, 7.6]);
      var ans = H.rd(p1 + p2, 1);
      return H.mkQ(1, name + 'は ' + p1.toFixed(1) + ' 円の' + i1 + 'と ' + p2.toFixed(1) + ' 円の' + i2 + 'を買いました。合わせて何ドル払いますか。',
        H.money(ans), [H.money(H.rd(p1 - p2, 1)), H.money(H.rd(ans + 1, 1)), H.money(H.rd(ans - 1, 1))],
        p1.toFixed(1) + ' ＋ ' + p2.toFixed(1) + ' ＝ ' + H.fmt(ans, 1) + ' 円です。', { mode: 'fill' });
    },
    function () { // T08 身高差距
      var p = H.pickTwo(H.NAMES), h1 = H.pick([1.48, 1.52, 1.56]), h2 = H.pick([1.34, 1.39, 1.41]);
      var diff = H.rd(h1 - h2, 2);
      return H.mkQ(1, p[0] + '高い ' + h1.toFixed(2) + ' m、' + p[1] + '高い ' + h2.toFixed(2) + ' mです。' + p[0] + 'は' + p[1] + 'より何 m 高いですか？',
        H.fmt(diff, 2) + ' m', [H.fmt(H.rd(h1 + h2, 2), 2) + ' m', H.fmt(H.rd(diff + 0.1, 2), 2) + ' m', H.fmt(H.rd(diff + 0.02, 2), 2) + ' m'],
        h1.toFixed(2) + ' － ' + h2.toFixed(2) + ' ＝ ' + H.fmt(diff, 2) + ' mです。', { mode: 'fill' });
    },
    function () { // T09 小數連加巧算（湊整法）
      var a = H.pick([3.4, 4.7, 5.6, 6.8]), c = H.rd(10 - a, 1), b = H.pick([2.85, 4.35, 3.75]);
      var ans = H.rd(10 + b, 2);
      return H.mkQ(1, 'くふうして計算：' + a + ' ＋ ' + b + ' ＋ ' + c + ' ＝',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2)],
        'まず ' + a + ' ＋ ' + c + ' を合わせて 10 にし、それに ' + b + ' もちろん ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T10 兩位小數相加化簡去尾零
      var a = H.pick([2.35, 3.45, 4.65]), b = H.pick([1.65, 2.55, 3.35]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, '計算方法:' + a.toFixed(2) + ' ＋ ' + b.toFixed(2) + ' ＝（末尾の余分な 0 を消しましょう）',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        a.toFixed(2) + ' ＋ ' + b.toFixed(2) + ' ＝ ' + ans.toFixed(2) + '、末尾の 0 を消すと ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T11 兩位小數連減性質（a － b － c ＝ a － (b ＋ c)）
      var b = H.pick([1.35, 2.48, 3.64]), c = H.rd(5 - b, 2), a = H.pick([12.7, 15.8, 18.6]);
      var ans = H.rd(a - 5, 1);
      return H.mkQ(1, 'くふうして計算：' + a + ' － ' + b.toFixed(2) + ' － ' + c.toFixed(2) + ' ＝',
        H.fmt(ans, 1), [H.fmt(H.rd(a - b + c, 2), 2), H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(ans - 1, 1), 1)],
        '2つの数を続けてひく ＝ 2つの数の和をひく：' + a + ' － (' + b.toFixed(2) + ' ＋ ' + c.toFixed(2) + ') ＝ ' + a + ' － 5 ＝ ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T12 估算小數加減
      var a = H.pick([19.85, 29.92, 39.78]), b = H.pick([10.15, 20.08, 14.95]);
      var est = Math.round(a) + Math.round(b);
      return H.mkQ(1, '次のうち、「' + a + ' ＋ ' + b + '」の結果にいちばん近い、きりのよい千の数はどれですか。',
        String(est), [String(est - 10), String(est + 10), String(Math.round(a) - Math.round(b))],
        a + ' ≈ ' + Math.round(a) + '，' + b + ' ≈ ' + Math.round(b) + '、合計は約 ' + est + '。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 整數減兩位小數（補 .00 連續退位！）
      var a = H.pick([10, 20, 50]), b = H.pick([3.48, 6.75, 8.26, 4.59]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(2, '計算方法:' + a + ' － ' + b.toFixed(2) + ' ＝（.00 を補って連続してくり下げることに注意！）',
        H.fmt(ans, 2), [H.fmt(H.rd(a - Math.floor(b) + (b % 1), 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2)],
        'まず ' + a + ' を ' + a + '.00 と補ってからひき算します：' + a + '.00 － ' + b.toFixed(2) + ' ＝ ' + H.fmt(ans, 2) + '（よくあるミス：くり下げずに小数部分をそのまま書いてしまうこと！）。',
        { mode: 'fill', trap: '整数から小数をひくときに .00 を補ってくり下げるのをわすれる' });
    },
    function () { // T14 [陷阱] 一位小數減兩位小數（百分位須補 0 退位！）
      var a = H.pick([8.2, 9.4, 7.3, 6.5]), b = H.pick([2.68, 3.75, 4.86]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(2, '計算方法:' + a.toFixed(1) + ' － ' + b.toFixed(2) + ' ＝（ひかれる数の 1/100の位に 0 を補うのをわすれずに！）',
        H.fmt(ans, 2), [H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans + 0.08, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        '取ってみろ ' + a.toFixed(1) + ' を ' + a.toFixed(2) + ' と書いてからくり下げてひき算します：' + a.toFixed(2) + ' － ' + b.toFixed(2) + ' ＝ ' + H.fmt(ans, 2) + '。',
        { mode: 'fill', trap: '小数第一位までの数から第二位までの数をひくときに 1/100の位の 0 を補いわすれる' });
    },
    function () { // T15 [陷阱] 逆向比較小數加減（「甲比乙少 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.pick([14.6, 18.5, 22.8]), diff = H.pick([3.75, 4.65, 5.45]);
      var b = H.rd(a + diff, 2);
      return H.mkQ(2, p[0] + 'はい ' + a.toFixed(1) + ' 円で、' + p[1] + '「ちょっと。」' + diff.toFixed(2) + ' 円です。' + p[1] + '何円ですか？',
        H.money(b), [H.money(H.rd(a - diff, 2)), H.money(H.rd(b - 1, 2)), H.money(H.rd(b + 1, 2))],
        p[0] + 'は' + p[1] + '少ないので、つまり' + p[1] + 'のほうが多いので、たし算を使います：' + a.toFixed(1) + ' ＋ ' + diff.toFixed(2) + ' ＝ ' + H.fmt(b, 2) + ' 円です（「少ない」を見て誤ってひき算しないように！）。',
        { mode: 'fill', trap: '逆比較は頻度は低いが、むしろ増加している' });
    },
    function () { // T16 [陷阱] 單位不統一（元與角／升與毫升／米與厘米）
      var L = H.pick([1.45, 2.35, 1.85]), ml = H.pick([650, 750, 850]);
      var ans = H.rd(L + ml / 1000, 2);
      return H.mkQ(2, '1本のジュースにもともと ' + L + ' L 入っていて、お母さんがさらに ' + ml + ' mL 注ぎ足しました。いま、びんの中にジュースは全部で何「L」ありますか？',
        H.fmt(ans, 2) + ' L', [H.fmt(H.rd(L + ml, 2), 2) + ' L', H.fmt(H.rd(L + ml / 100, 2), 2) + ' L', H.fmt(H.rd(L - ml / 1000, 2), 2) + ' L'],
        'まず単位をそろえます：' + ml + ' ミリリットル ＝ ' + (ml / 1000) + ' L、合計で ' + L + ' ＋ ' + (ml / 1000) + ' ＝ ' + H.fmt(ans, 2) + ' L です。',
        { mode: 'fill', trap: 'L と mL を換算せずにそのままたしてしまう' });
    },
    function () { // T17 [陷阱] 含括號小數加減混合
      var a = 20, b = H.pick([6.45, 7.85, 8.35]), c = H.pick([4.6, 5.4, 3.8]);
      var ans = H.rd(a - (b + c), 2);
      return H.mkQ(2, '計算方法:' + a + ' － (' + b.toFixed(2) + ' ＋ ' + c.toFixed(1) + ') ＝',
        H.fmt(ans, 2), [H.fmt(H.rd(a - b + c, 2), 2), H.fmt(H.rd(b + c, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        'まず（ ）の中を計算します：' + b.toFixed(2) + ' ＋ ' + c.toFixed(2) + ' ＝ ' + H.fmt(b + c, 2) + '；次に計算するのは ' + a + '.00 － ' + H.fmt(b + c, 2) + ' ＝ ' + H.fmt(ans, 2) + '。',
        { mode: 'fill', trap: '（ ）をはずすときに記号を変えわすれ、さらに整数のくり下げミス' });
    },
    function () { // T18 [陷阱] 看錯小數點／算錯一位反推正確答案
      var a = H.pick([4.5, 6.2, 7.8]), b = H.pick([2.35, 3.45]);
      var wrong = H.rd(a + b * 10, 1); // 把小數點看右移了一位
      var right = H.rd(a + b, 2);
      return H.mkQ(2, 'さくらさんは「' + a + ' ＋ ' + b + '」を計算するとき、うっかり ' + b + ' の小数点を見落として右に1けたずらし、 ' + (b * 10).toFixed(1) + ' としてたしてしまいました。彼女が計算したまちがった答えは、正しい答えよりどれだけ大きいですか？',
        H.fmt(H.rd(wrong - right, 2), 2), [H.fmt(right, 2), H.fmt(wrong, 2), H.fmt(H.rd(b * 10, 1), 1)],
        'まちがった答え ＝ ' + wrong + '、正しい答え ＝ ' + right + '；大きい分は ' + wrong + ' － ' + right + ' ＝ ' + H.fmt(H.rd(wrong - right, 2), 2) + '。',
        { mode: 'fill', trap: '小数点の見まちがいによる差を求める' });
    },
    function () { // T19 [高階] 購物兩項並用優惠券減免，付 100 元找回（列式應用題）
      var name = H.pick(H.NAMES), p1 = H.pick([38.5, 42.8, 46.5]), p2 = H.pick([26.4, 29.6, 31.8]);
      var coupon = 10, paid = 100;
      var net = H.rd(p1 + p2 - coupon, 1), change = H.rd(paid - net, 1);
      return H.mkQ(3, '（式を立てる文章題）' + name + 'は本屋さんで ' + p1.toFixed(1) + ' 円の物語の本と ' + p2.toFixed(1) + ' 円の筆箱を買い、お会計のときに 10 円の割引券を1枚使いました（合計金額から 10 円引き）。彼女が 100 円札を出したとき、おつりは何円ですか？（かならず（ ）を使った式で表しましょう）',
        H.money(change), [H.money(net), H.money(H.rd(paid - p1 - p2, 1)), H.money(H.rd(change - coupon, 1))],
        '式：100 － (' + p1.toFixed(1) + ' ＋ ' + p2.toFixed(1) + ' － 10) ＝ 100 － ' + H.fmt(net, 1) + ' ＝ ' + H.fmt(change, 1) + ' 円です。',
        { mode: 'word', trap: '割引券の引き算と（ ）を使ったおつりの計算' });
    },
    function () { // T20 [高階] 連油桶稱重求淨油重與空桶重（經典港式奧數/名校題）
      var oil = H.pick([4.6, 5.2, 6.4]), empty = H.pick([0.85, 0.95, 1.15]);
      var full = H.rd(oil + empty, 2), half = H.rd(oil / 2 + empty, 2);
      return H.mkQ(3, '（式を立てる文章問題）ピーナッツ油が缶ごとで ' + full.toFixed(2) + ' kg あります。ピーナッツ油を「半分」使ったあと、缶ごとで ' + half.toFixed(2) + ' kg になりました。もともと缶の中にピーナッツ油は何 kg ありましたか？また、空の缶の重さは何 kg ですか？',
        'ピーナッツ油 ' + H.fmt(oil, 1) + ' kg、空の缶 ' + empty.toFixed(2) + ' キログラム',
        ['ピーナッツ油 ' + H.fmt(oil / 2, 1) + ' kg、空の缶 ' + empty.toFixed(2) + ' キログラム',
         'ピーナッツ油 ' + H.fmt(oil, 1) + ' kg、空の缶 ' + H.fmt(H.rd(full - oil / 2, 2), 2) + ' キログラム',
         'ピーナッツ油 ' + H.fmt(H.rd(full - empty * 2, 2), 2) + ' kg、空の缶 ' + empty.toFixed(2) + ' キログラム'],
        '油の半分の重さ ＝ ' + full.toFixed(2) + ' － ' + half.toFixed(2) + ' ＝ ' + H.fmt(oil / 2, 1) + ' kg；油全体の重さ ＝ ' + H.fmt(oil / 2, 1) + ' ＋ ' + H.fmt(oil / 2, 1) + ' ＝ ' + H.fmt(oil, 1) + ' kg；空の缶 ＝ ' + full.toFixed(2) + ' － ' + H.fmt(oil, 1) + ' ＝ ' + empty.toFixed(2) + ' kg「重い」です。',
        { mode: 'word', trap: '缶ごとの重さから半分の油の重さをひき、缶の重さはひかない' });
    }
  ];

  // =========================================================================
  // 11. MATH-P4-11-PERIM：周界（一）：長方形、正方形與凹角平移（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-11-PERIM'] = [
    function () { // T01 長方形周界基本計算（附 SVG）
      var L = H.ri(9, 18), W = H.ri(4, 8), p = 2 * (L + W);
      return H.mkQ(1, '図を見て、この長方形の周の長さを求めましょう：',
        p + ' cm', [(L + W) + ' cm', (L * W) + ' cm', (2 * L + W) + ' cm'],
        '長方形の周の長さ ＝ (たて ＋ よこ) × 2 ＝ (' + L + ' ＋ ' + W + ') × 2 ＝ ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.rect(L, W, 'cm') });
    },
    function () { // T02 正方形周界基本計算（附 SVG）
      var s = H.ri(6, 16), p = 4 * s;
      return H.mkQ(1, '図を見て、この正方形の周の長さを求めましょう：',
        p + ' cm', [(s * s) + ' cm', (s * 2) + ' cm', (s + 4) + ' cm'],
        '正方形の周の長さ ＝ 1辺の長さ × 4 ＝ ' + s + ' × 4 ＝ ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.rect(s, s, 'cm') });
    },
    function () { // T03 已知正方形周界反推邊長
      var s = H.ri(7, 19), p = 4 * s;
      return H.mkQ(1, '正方形のハンカチの周の長さが ' + p + ' cm のとき、1辺の長さは何 cm ですか？',
        s + ' センチメートル', [(p / 2) + ' センチメートル', (p - 4) + ' センチメートル', (s * s) + ' センチメートル'],
        '正方形の1辺の長さ ＝ 周の長さ ÷ 4 ＝ ' + p + ' ÷ 4 ＝ ' + s + ' センチメートルです。', { mode: 'fill' });
    },
    function () { // T04 已知長方形周界與長，反推闊（先除以 2！）
      var L = H.ri(11, 20), W = H.ri(5, 10), p = 2 * (L + W);
      return H.mkQ(1, '長方形の額縁の周の長さが ' + p + ' cm、たてが ' + L + ' cm のとき、よこは何 cm ですか？',
        W + ' cm', [(p - L) + ' cm', (p - 2 * L) + ' cm', (W * 2) + ' cm'],
        'たて ＋ よこ ＝ ' + p + ' ÷ 2 ＝ ' + (L + W) + ' cm；よこ ＝ ' + (L + W) + ' － ' + L + ' ＝ ' + W + ' cm（2 でわるのをわすれないように！）。', { mode: 'fill' });
    },
    function () { // T05 L 形凹角平移求周界（附 SVG）
      var L = H.ri(12, 20), W = H.ri(8, 14), p = 2 * (L + W);
      return H.mkQ(1, '図の L 字型の多角形（角はすべて直角）を見て、辺を移動させる方法を使って周の長さを求めましょう：',
        p + ' cm', [(L + W) + ' cm', (p + 8) + ' cm', (L * W) + ' cm'],
        'へこんだ部分の横とたての短い辺を外側に動かすと、ちょうどたて ' + L + ' cm、横が ' + W + ' cm の完全な長方形になります！周の長さ ＝ (' + L + ' ＋ ' + W + ') × 2 ＝ ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.lShape(L, W, null, null, 'cm') });
    },
    function () { // T06 操場跑多圈（周界 × 圈數）
      var L = H.pick([60, 80, 100]), W = H.pick([40, 50]), laps = H.ri(3, 5);
      var p = 2 * (L + W), tot = p * laps;
      return H.mkQ(1, '長方形のバスケットコートはたて ' + L + ' m、よこ ' + W + ' m です。はるとはコートの外側を ' + laps + ' 周走りました。全部で何 m 走りましたか？',
        tot + ' m', [p + ' m', ((L + W) * laps) + ' m', (L * W * laps) + ' m'],
        '1 周の長さ ＝ (' + L + ' ＋ ' + W + ') × 2 ＝ ' + p + ' m、' + laps + ' 周 ＝ ' + p + ' × ' + laps + ' ＝ ' + tot + ' mです。', { mode: 'fill' });
    },
    function () { // T07 兩倍關係長方形求周界
      var W = H.ri(5, 11), L = W * 2, p = 2 * (L + W);
      return H.mkQ(1, '長方形のよこが ' + W + ' cm で、たてがよこの 2 倍のとき、周の長さは何 cm ですか？',
        p + ' センチメートル', [(L + W) + ' センチメートル', (W * 4) + ' センチメートル', (L * W) + ' センチメートル'],
        'たて ＝ ' + W + ' × 2 ＝ ' + L + ' cm；周の長さ ＝ (' + L + ' ＋ ' + W + ') × 2 ＝ ' + p + ' センチメートルです。', { mode: 'fill' });
    },
    function () { // T08 三角形／不規則多邊形周界（各邊相加）
      var a = H.ri(7, 13), b = H.ri(8, 14), c = H.ri(9, 15), d = H.ri(6, 12);
      var p = a + b + c + d;
      return H.mkQ(1, '不規則な四角形の4つの辺の長さはそれぞれ ' + a + ' cm、' + b + ' cm、' + c + ' cm と ' + d + ' cm です。周の長さは何 cm ですか。',
        p + ' cm', [(p * 2) + ' cm', (p - d) + ' cm', (a + b + c) + ' cm'],
        '外側の4つの辺の長さをたし合わせます：' + a + ' ＋ ' + b + ' ＋ ' + c + ' ＋ ' + d + ' ＝ ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T09 等邊多邊形周界（正六邊形／正五邊形）
      var sides = H.pick([5, 6, 8]), len = H.ri(6, 14), p = sides * len;
      var sName = sides === 5 ? '正五角形' : (sides === 6 ? '正六角形' : '正八角形');
      return H.mkQ(1, '1つの' + sName + 'の1辺の長さはすべて ' + len + ' cm です。周の長さは何 cm ですか。',
        p + ' cm', [(len * 4) + ' cm', (p + len) + ' cm', (len + sides) + ' cm'],
        sName + 'はい ' + sides + ' 本の等しい長さの辺があるので、周の長さ ＝ ' + len + ' × ' + sides + ' ＝ ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T10 周界概念（封閉圖形外圍總長度）
      return H.mkQ(1, '「周の長さ」の考え方について、次のうち「正しい」説明はどれですか？',
        '周の長さは、閉じた平面図形の外側の線の合計の長さで、長さの単位（cm や m など）ではかる',
        ['周の長さは、図形の内側の広さのことで、cm² ではかる', '周の長さが長い長方形は、面積も必ず大きい', '図形の内側のしきりの線も周の長さにふくめる'],
        '周の長さは図形の「いちばん外側」の1周の合計の長さだけを計算し、単位は cm や m（cm² ではない）で、内側の線は入れません。', { mode: 'mc' });
    },
    function () { // T11 給定長比闊多 X 求周界
      var W = H.ri(6, 12), d = H.ri(4, 9), L = W + d, p = 2 * (L + W);
      return H.mkQ(1, '長方形のつくえの横の長さは ' + W + ' cm で、たては横より ' + d + ' cm 長いです。つくえの面の周の長さは何 cm ですか？',
        p + ' cm', [(2 * (W + d)) + ' cm', (L + W) + ' cm', (2 * (W + W - d)) + ' cm'],
        'たて ＝ ' + W + ' ＋ ' + d + ' ＝ ' + L + ' cm、周の長さ ＝ (' + L + ' ＋ ' + W + ') × 2 ＝ ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T12 兩個正方形並排拼成長方形求周界（少掉 2 條內邊！）
      var s = H.ri(5, 11), p = 6 * s;
      return H.mkQ(1, '1辺がそれぞれ ' + s + ' cm の正方形を2つならべて1つの大きな長方形を作りました。この大きな長方形の周の長さは何 cm ですか？',
        p + ' cm', [(8 * s) + ' cm', (4 * s) + ' cm', (7 * s) + ' cm'],
        '新しい長方形のたては ' + (2 * s) + ' cm、横が ' + s + ' cm、周の長さ ＝ (' + (2 * s) + ' ＋ ' + s + ') × 2 ＝ ' + p + ' cm です（くっつけた部分の2本の辺は内側にかくれるので周の長さに入れません！）。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 凹字形周界（必加回兩條垂直凹入邊！附 SVG）
      var L = H.ri(14, 20), W = H.ri(10, 14), nw = H.ri(4, 6), nd = H.ri(3, 5);
      var p = 2 * (L + W) + 2 * nd;
      return H.mkQ(2, '図のような「凹」の形の多角形（角はすべて直角）の周の長さを求めましょう。（上のへこんだ部分の2本のたての辺に注意！）',
        p + ' cm', [(2 * (L + W)) + ' cm', (2 * (L + W) + nd) + ' cm', (2 * (L + W) + 2 * nw) + ' cm'],
        '外わくの長方形の周の長さ ＝ (' + L + ' ＋ ' + W + ') × 2 ＝ ' + (2 * (L + W)) + ' cm です。上のへこんだ横の辺を上にずらして平らにすると、左右に深さ ' + nd + ' cm のへこんだ辺が2本ふえるので、全体の周の長さ ＝ ' + (2 * (L + W)) + ' ＋ 2 × ' + nd + ' ＝ ' + p + ' cm！',
        { mode: 'fill', svg: H.SVG4.uShape(L, W, nw, nd, 'cm'), trap: '凹の形の周の長さでへこんだ2辺をたし忘れる' });
    },
    function () { // T14 [陷阱] 靠牆圍長方形花圃（只圍 3 邊，最短籬笆長邊靠牆！）
      var L = H.ri(12, 20), W = H.ri(6, 10);
      var minFence = L + 2 * W;
      return H.mkQ(2, '花屋さんが長いへいにそって、たて ' + L + ' m、よこ ' + W + ' メートルの長方形の花だんを作ります（へいにそった面にはあみをはりません）。あみは最も少なくて何メートル必要ですか？',
        minFence + ' m', [(2 * (L + W)) + ' m', (2 * L + W) + ' m', (L + W) + ' m'],
        '長い方の辺（' + L + ' メートル）をへいにそわせるとあみが最も少なくてすみます：たて1本 ＋ 横2本 ＝ ' + L + ' ＋ ' + W + ' × 2 ＝ ' + minFence + ' m です！',
        { mode: 'fill', trap: 'へいにそってさくを作るときは3辺だけかこむ（長い辺をへいにそわせると最小）' });
    },
    function () { // T15 [陷阱] 鐵線由長方形改摺成正方形（周界守恆！）
      var L = H.ri(10, 16), W = L - H.pick([4, 6, 8]);
      var p = 2 * (L + W), s = p / 4;
      return H.mkQ(2, 'ちょうどたて ' + L + ' cm、横が ' + W + ' cm の長方形を囲んでいた針金をほどいて、もう一度正方形を作りました。この正方形の1辺の長さは何 cm ですか？',
        s + ' cm', [p + ' cm', (L + W) + ' cm', (s + 2) + ' cm'],
        '針金の全体の長さ（周の長さ）は変わらないので ＝ (' + L + ' ＋ ' + W + ') × 2 ＝ ' + p + ' cm、正方形の1辺の長さ ＝ ' + p + ' ÷ 4 ＝ ' + s + ' cm。',
        { mode: 'fill', trap: '図形を作り直しても周の長さは変わらない' });
    },
    function () { // T16 [陷阱] 正方形角上剪去一個小正方形（周界不變！）
      var big = H.ri(12, 20), cut = H.ri(3, 5), p = 4 * big;
      return H.mkQ(2, '1辺が ' + big + ' cm の正方形の紙のかどから、1辺が ' + cut + ' cm の小さい正方形を切り取りました。残ったL字形の紙の「周の長さ」は何 cm ですか？',
        p + ' cm', [(p - 2 * cut) + ' cm', (p - 4 * cut) + ' cm', (p + 2 * cut) + ' cm'],
        'かどから小さい正方形を切り取ると、へこんだ部分の新しい2辺が切り取った外側の2辺とちょうど同じ長さになり、動かしてそろえると周の長さはまったく変わらず、そのまま ' + big + ' × 4 ＝ ' + p + ' cm！',
        { mode: 'fill', trap: 'かどを切り取ると周の長さが短くなるとまちがえる' });
    },
    function () { // T17 [陷阱] 單位不統一求周界（米與厘米混用）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([60, 75, 80]);
      var L_cm = Math.round(L_m * 100), p = 2 * (L_cm + W_cm);
      return H.mkQ(2, '長方形のけいじばんは、たてが ' + L_m + ' m、よこ ' + W_cm + ' センチメートルです。外わくに1周かざりのテープをはると、テープは全部で何「センチメートル」いりますか？',
        p + ' センチメートル', [Math.round(2 * (L_m + W_cm)) + ' センチメートル', (L_cm + W_cm) + ' センチメートル', (p / 100) + ' センチメートル'],
        L_m + ' メートル ＝ ' + L_cm + ' cm；周の長さ ＝ (' + L_cm + ' ＋ ' + W_cm + ') × 2 ＝ ' + p + ' センチメートルです。',
        { mode: 'fill', trap: 'メートルとセンチメートルをそろえずに周の長さを求める' });
    },
    function () { // T18 [陷阱] 一張長方形對摺剪成兩個完全相同長方形，周界總和變化
      var L = H.ri(12, 20), W = H.ri(6, 10);
      return H.mkQ(2, 'たて ' + L + ' cm、横が ' + W + ' cm の長方形の紙を、「横」に平行な真ん中の線にそって2つに切り、2つの小さい長方形にしました。この2つの小さい長方形の周の長さの合計は、もとの長方形より何 cm ふえましたか？',
        (2 * W) + ' cm', [W + ' cm', (2 * L) + ' cm', '0 cm'],
        '1回切ると、長さ ' + W + ' cm の新しい切り口が2本ふえるので、周の長さの合計は ' + W + ' × 2 ＝ ' + (2 * W) + ' cm！',
        { mode: 'fill', trap: '切り分けると切り口2辺分の長さがふえる' });
    },
    function () { // T19 [高階] 長方形剪出最大正方形，求餘下長方形的周界（列式應用題）
      var L = H.ri(16, 24), W = H.ri(9, 13);
      var remL = W, remW = L - W;
      var remP = 2 * (remL + remW); // 奇妙規律：2*(W + L - W) = 2L！
      return H.mkQ(3, '（式を書く文章問題）たて ' + L + ' cm、横が ' + W + ' cm の長方形の画用紙から、できるだけ大きい正方形を1つ切り取ります。残った小さい長方形の周の長さは何 cm ですか？',
        remP + ' cm', [(4 * W) + ' cm', (2 * (L + W) - 4 * W) + ' cm', (remL + remW) + ' cm'],
        '最大の正方形の1辺 ＝ ' + W + ' cm、残った小さい長方形の2辺は ' + W + ' cm と (' + L + ' － ' + W + ') ＝ ' + remW + ' cm、周の長さ ＝ (' + W + ' ＋ ' + remW + ') × 2 ＝ ' + remP + ' cm。',
        { mode: 'word', trap: '残った長方形の周の長さは、大きい周の長さから小さい周の長さを引いてはいけない' });
    },
    function () { // T20 [高階] 3 個小長方形拼大正方形反推周界
      var w = H.ri(3, 6), L = w * 3, bigP = 4 * L, smallP = 2 * (L + w);
      return H.mkQ(3, '（思考問題）まったく同じ小さい長方形（たて ' + L + ' cm、横が ' + w + ' cm）を3つならべて1つの大きな正方形を作りました。小さい長方形1つの周の長さと、できた大きな正方形の周の長さの差は何 cm ですか？',
        (bigP - smallP) + ' cm', [bigP + ' cm', smallP + ' cm', (3 * smallP - bigP) + ' cm'],
        '大きな正方形の1辺 ＝ ' + L + ' cm なので、周の長さ ＝ ' + L + ' × 4 ＝ ' + bigP + ' cm、小さい長方形の周の長さ ＝ (' + L + ' ＋ ' + w + ') × 2 ＝ ' + smallP + ' cm、差 ＝ ' + bigP + ' － ' + smallP + ' ＝ ' + (bigP - smallP) + ' cm。',
        { mode: 'word', trap: '並べた図形のたてと横の関係と周の長さの比較' });
    }
  ];

  // =========================================================================
  // 12. MATH-P4-12-AREA1：面積（一）：cm²、m² 與長正方形面積逆算（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-12-AREA1'] = [
    function () { // T01 長方形面積基本計算（附 SVG）
      var L = H.ri(8, 17), W = H.ri(4, 9), area = L * W;
      return H.mkQ(1, '図を見て、この長方形の面積を求めましょう：',
        area + ' cm²', [(2 * (L + W)) + ' cm²', (L + W) + ' cm²', (area + L) + ' cm²'],
        '長方形の面積 ＝ たて × 横 ＝ ' + L + ' × ' + W + ' ＝ ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.rect(L, W, 'cm') });
    },
    function () { // T02 正方形面積基本計算（附 SVG）
      var s = H.ri(5, 14), area = s * s;
      return H.mkQ(1, '図を見て、この正方形の面積を求めましょう：',
        area + ' cm²', [(4 * s) + ' cm²', (2 * s) + ' cm²', (area + s) + ' cm²'],
        '正方形の面積 ＝ 1辺 × 1辺 ＝ ' + s + ' × ' + s + ' ＝ ' + area + ' cm²（4をかけてはいけません！）。',
        { mode: 'fill', svg: H.SVG4.rect(s, s, 'cm') });
    },
    function () { // T03 選擇合適的面積單位（cm² 或 m²）
      var pack = H.pick([
        ['教室のゆかの面積', '平方メートル（m²）', '平方センチメートル（cm²）', 'メートル（m）', 'センチメートル（cm）'],
        ['交通系ICカード1枚の面積', '平方センチメートル（cm²）', '平方メートル（m²）', 'センチメートル（cm）', 'メートル（m）'],
        ['バスケットボールコート1面の面積', '平方メートル（m²）', '平方センチメートル（cm²）', 'メートル（m）', 'キロメートル（km）'],
        ['算数のノートの表紙の面積', '平方センチメートル（cm²）', '平方メートル（m²）', 'センチメートル（cm）', 'ミリメートル（mm）']
      ]);
      return H.mkQ(1, '「' + pack[0] + '」を表すのに最も適した単位はどれですか？',
        pack[1], [pack[2], pack[3], pack[4]],
        '部屋やコートなどの広い面積には平方メートル（m²）、カードや本の表紙には平方センチメートル（cm²）を使います。', { mode: 'mc' });
    },
    function () { // T04 已知長方形面積和長，反推闊
      var L = H.ri(8, 16), W = H.ri(4, 10), area = L * W;
      return H.mkQ(1, '長方形のポスターの面積は ' + area + ' cm² で、たては ' + L + ' cm のとき、よこは何 cm ですか？',
        W + ' cm', [(area - L) + ' cm', (W * 2) + ' cm', (area / 2 - L) + ' cm'],
        '横 ＝ 面積 ÷ たて ＝ ' + area + ' ÷ ' + L + ' ＝ ' + W + ' cm。', { mode: 'fill' });
    },
    function () { // T05 已知正方形面積反推邊長（常見平方數）
      var s = H.pick([6, 7, 8, 9, 11, 12]), area = s * s;
      return H.mkQ(1, '正方形のゆかタイルの面積は ' + area + ' 平方センチメートルです。1辺の長さは何センチメートルですか？',
        s + ' センチメートル', [(area / 4) + ' センチメートル', (area / 2) + ' センチメートル', (s + 1) + ' センチメートル'],
        '式 ' + s + ' × ' + s + ' ＝ ' + area + 'なので、1辺の長さは ' + s + ' センチメートルです（面積を4でわってはいけません！）。', { mode: 'fill' });
    },
    function () { // T06 平方米計算（課室／草地）
      var L = H.ri(9, 16), W = H.ri(6, 9), area = L * W;
      return H.mkQ(1, '長方形のパソコン室は、たてが ' + L + ' m、よこ ' + W + ' メートルです。ゆかの面積は何平方メートルですか？',
        area + ' m²', [(2 * (L + W)) + ' m²', (area + L) + ' m²', (area - W) + ' m²'],
        '面積 ＝ ' + L + ' × ' + W + ' ＝ ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T07 數格仔面積（每個方格邊長 1 cm）
      var cnt = H.ri(14, 29);
      return H.mkQ(1, '1マスが 1 cm² の方眼紙に描かれたもようは、きっちりしたマスが ' + cnt + ' こ分と半分のマスが4こ分あります。このもようの面積は何 cm² ですか？',
        (cnt + 2) + ' cm²', [(cnt + 4) + ' cm²', cnt + ' cm²', (cnt + 8) + ' cm²'],
        '半分のマス4こで1マス2こ分になるので、全体の面積 ＝ ' + cnt + ' ＋ 2 ＝ ' + (cnt + 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 邊長倍數長方形求面積
      var W = H.ri(4, 9), L = W * 3, area = L * W;
      return H.mkQ(1, '長方形のよこが ' + W + ' cm で、たては横の3倍です。面積は何 cm² ですか？',
        area + ' cm²', [(2 * (L + W)) + ' cm²', (W * 3) + ' cm²', (W * W) + ' cm²'],
        'たて ＝ ' + W + ' × 3 ＝ ' + L + ' cm、面積 ＝ ' + L + ' × ' + W + ' ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 兩塊相同長方形拼合面積
      var L = H.ri(7, 12), W = H.ri(4, 7), tot = 2 * L * W;
      return H.mkQ(1, 'たて ' + L + ' cm、横が ' + W + ' cm の長方形のシール2まいを、重ならないように並べました。合計の面積は何 cm² ですか？',
        tot + ' cm²', [(L * W) + ' cm²', (tot * 2) + ' cm²', (2 * (L + W)) + ' cm²'],
        '重なりがない面積はそのまま足します：' + (L * W) + ' × 2 ＝ ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T10 鋪地毯／油漆收費計算
      var L = H.ri(6, 10), W = H.ri(4, 7), rate = H.pick([40, 50, 60]);
      var area = L * W, cost = area * rate;
      return H.mkQ(1, 'リビングはたてが ' + L + ' m、よこ ' + W + ' メートルです。フローリングをはる費用が1平方メートルあたり ' + rate + ' 元です。合わせて何元はらいますか？',
        cost + ' ユアン', [(2 * (L + W) * rate) + ' ユアン', (area + rate) + ' ユアン', (cost + rate) + ' ユアン'],
        '面積 ＝ ' + L + ' × ' + W + ' ＝ ' + area + ' m²、費用 ＝ ' + area + ' × ' + rate + ' ＝ ' + cost + ' 円です。', { mode: 'fill' });
    },
    function () { // T11 比較正方形與長方形面積
      var s = 8, L = 10, W = 6; // 64 vs 60 (same perimeter 32!)
      return H.mkQ(1, '1辺が 8 cm の正方形と、たて 10 cm、横 6 cm の長方形は、周の長さが同じ（どちらも 32 cm）です。どちらの面積が大きいですか？また、何 cm² 大きいですか？',
        '正方形の方が 4 cm² 大きい', ['長方形の方が 4 cm² 大きい', 'どちらの面積も同じ', '正方形の方が 8 cm² 大きい'],
        '正方形の面積 ＝ 8 × 8 ＝ 64 cm²、長方形の面積 ＝ 10 × 6 ＝ 60 cm²。周の長さが同じとき、正方形の面積がいちばん大きくなります（4 cm² 大きい）。', { mode: 'mc' });
    },
    function () { // T12 正方形邊長擴大 2 倍面積變幾倍
      var k = H.pick([2, 3]);
      return H.mkQ(1, '正方形の1辺の長さをもとの ' + k + ' 倍にすると、面積はもとの何倍になりますか？',
        (k * k) + ' 倍', [k + ' 倍', (k * 4) + ' 倍', (k * 2) + ' 倍'],
        '新しい面積 ＝ (' + k + 'a) × (' + k + 'a) ＝ ' + (k * k) + 'a²、つまりもとの ' + (k * k) + ' 倍です！', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 1 平方米 ＝ 10,000 平方厘米（萬倍進率大陷阱！）
      var m2 = H.ri(2, 6);
      return H.mkQ(2, m2 + ' 平方メートル（' + m2 + ' m²）は何平方センチメートル（cm²）ですか？（100倍ではないので注意！）',
        (m2 * 10000).toLocaleString('en-US') + ' cm²',
        [(m2 * 100).toLocaleString('en-US') + ' cm²', (m2 * 1000).toLocaleString('en-US') + ' cm²', (m2 * 100000).toLocaleString('en-US') + ' cm²'],
        '1 m ＝ 100 cm なので、1 m² ＝ 100 × 100 ＝ 10,000 cm² です。' + m2 + ' m² ＝ ' + (m2 * 10000).toLocaleString('en-US') + ' cm²。',
        { mode: 'mc', trap: '平方メートルを平方センチメートルに直すとき100倍とまちがえる' });
    },
    function () { // T14 [陷阱] 周界反推面積（高年級必考陷阱！）
      var s = H.ri(6, 13), p = 4 * s, area = s * s;
      return H.mkQ(2, '正方形の花だんの「周の長さ」は ' + p + ' メートルです。この花だんの「面積」は何平方メートルですか？',
        area + ' m²', [(p * p) + ' m²', (p * 4) + ' m²', (s * 2) + ' m²'],
        'まず周の長さから1辺を求めます ＝ ' + p + ' ÷ 4 ＝ ' + s + ' メートル、次に面積を求めます ＝ ' + s + ' × ' + s + ' ＝ ' + area + ' m²。',
        { mode: 'fill', trap: '周の長さから逆算して正方形の面積を求める' });
    },
    function () { // T15 [陷阱] 已知長方形周界與長，反推闊再求面積
      var L = H.ri(11, 18), W = H.ri(5, 9), p = 2 * (L + W), area = L * W;
      return H.mkQ(2, 'ある長方形の周の長さは ' + p + ' cm、たてが ' + L + ' cm です。この長方形の面積は何 cm² ですか？',
        area + ' cm²', [(L * (p - L)) + ' cm²', (L * (p - 2 * L)) + ' cm²', p + ' cm²'],
        '横 ＝ ' + p + ' ÷ 2 － ' + L + ' ＝ ' + W + ' cm、面積 ＝ ' + L + ' × ' + W + ' ＝ ' + area + ' cm²。',
        { mode: 'fill', trap: '長方形の周の長さから横を逆算するとき2でわり忘れて面積を求める' });
    },
    function () { // T16 [陷阱] 面積反推正方形周界
      var s = H.pick([6, 7, 8, 9, 11, 12]), area = s * s, p = 4 * s;
      return H.mkQ(2, '正方形のおりがみ1まいの面積は ' + area + ' 平方センチメートルです。このおりがみの「周の長さ」は何センチメートルですか？',
        p + ' センチメートル', [s + ' センチメートル', (area / 2) + ' センチメートル', (area) + ' センチメートル'],
        'まず ' + s + ' × ' + s + ' ＝ ' + area + ' から1辺の長さが ' + s + ' cm だとわかります。周の長さ ＝ ' + s + ' × 4 ＝ ' + p + ' センチメートルです。',
        { mode: 'fill', trap: '面積から周の長さを逆算する' });
    },
    function () { // T17 [陷阱] 單位不統一求面積（米與厘米混用）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([40, 50, 60]);
      var areaCm2 = Math.round(L_m * 100) * W_cm;
      return H.mkQ(2, '長方形の長いテーブルはたてが ' + L_m + ' m、よこ ' + W_cm + ' センチメートルです。テーブルの面の面積は何平方センチメートルですか？',
        areaCm2.toLocaleString('en-US') + ' cm²',
        [Math.round(L_m * W_cm) + ' cm²', (areaCm2 / 10).toLocaleString('en-US') + ' cm²', (areaCm2 * 10).toLocaleString('en-US') + ' cm²'],
        L_m + ' メートル ＝ ' + Math.round(L_m * 100) + ' センチメートル、面積 ＝ ' + Math.round(L_m * 100) + ' × ' + W_cm + ' ＝ ' + areaCm2.toLocaleString('en-US') + ' cm²。',
        { mode: 'mc', trap: 'メートルとセンチメートルの単位をそろえずに面積を求める' });
    },
    function () { // T18 [陷阱] 從長方形剪出最大正方形，求餘下部分面積
      var L = H.ri(14, 22), W = H.ri(7, 12);
      var sq = W * W, rem = L * W - sq;
      return H.mkQ(2, 'たて ' + L + ' cm、横が ' + W + ' cm の長方形の紙からできるだけ大きい正方形を1つ切り取ると、残った紙の面積は何 cm² ですか？',
        rem + ' cm²', [sq + ' cm²', (L * W) + ' cm²', ((L - W) * (L - W)) + ' cm²'],
        '最大の正方形の1辺 ＝ 横 ' + W + ' cm、残りの面積 ＝ ' + L + ' × ' + W + ' － ' + W + ' × ' + W + ' ＝ (' + L + ' － ' + W + ') × ' + W + ' ＝ ' + rem + ' cm²。',
        { mode: 'fill', trap: '最大の正方形を切り取ったときの残りの面積' });
    },
    function () { // T19 [高階] 鋪方磚所需塊數（米化厘米再計算！列式應用題）
      var L_m = H.pick([4, 5, 6]), W_m = H.pick([3, 4]), tileCm = H.pick([20, 25, 50]);
      var tiles = ((L_m * 100) / tileCm) * ((W_m * 100) / tileCm);
      return H.mkQ(3, '（式を書く文章問題）長方形の台所はたてが ' + L_m + ' m、よこ ' + W_m + ' メートルで、1辺が ' + tileCm + ' センチメートルの正方形のタイルをゆか一面にしきつめます。タイルは全部で何まい必要ですか？',
        tiles + ' ブロック', [(L_m * W_m) + ' ブロック', (tiles / 100) + ' ブロック', Math.round((L_m * W_m * 100) / tileCm) + ' ブロック'],
        'まず単位をそろえます：たて ' + (L_m * 100) + ' cm には ' + ((L_m * 100) / tileCm) + ' まい、横 ' + (W_m * 100) + ' cm には ' + ((W_m * 100) / tileCm) + ' まいならべられるので、全部で ' + ((L_m * 100) / tileCm) + ' × ' + ((W_m * 100) / tileCm) + ' ＝ ' + tiles + ' ブロック。',
        { mode: 'word', trap: 'タイルしきつめの単位換算（m² から cm² は 10,000倍）' });
    },
    function () { // T20 [高階] 靠牆用 24 米籬笆圍最大面積（正方形 vs 長方形思考題）
      var len = H.pick([20, 24, 28, 32]);
      // 獨立四邊圍成最大面積長方形（邊長整數）：正方形 s = len/4
      var s = len / 4, maxA = s * s;
      return H.mkQ(3, '（思考問題）花屋さんが長さ ' + len + ' メートルのさくを使って、4つの辺がすべて整数メートルの長方形（正方形をふくむ）の花だんを作ろうとしています。この花だんの面積は最大で何平方メートルになりますか？',
        maxA + ' 平方メートル', [(len * len) + ' 平方メートル', ((s + 1) * (s - 1)) + ' 平方メートル', ((s + 2) * (s - 2)) + ' 平方メートル'],
        '周の長さが ' + len + ' メートルで決まっているので、たて＋横 ＝ ' + (len / 2) + ' mです。2つの数が近いほど積は大きくなり、横＝たて＝ ' + s + ' m（正方形）のとき面積が最大になります：' + s + ' × ' + s + ' ＝ ' + maxA + ' 平方メートルです！',
        { mode: 'word', trap: '周りの長さが同じなら正方形の面積が最大' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ja'];
  B.P4 = B.P4 || {};

  // =========================================================================
  // 13. MATH-P4-13-AREA2：分割法與填補法求多邊形面積（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-13-AREA2'] = [
    function () { // T01 L 形面積（分割／填補法，附 SVG）
      var L = H.ri(12, 18), W = H.ri(9, 13), topW = H.ri(5, 8), rightH = H.ri(4, 6);
      var area = L * W - (L - topW) * (W - rightH);
      return H.mkQ(1, '図のL字形の多角形（角はすべて直角）の面積を求めましょう：',
        area + ' cm²', [(L * W) + ' cm²', (topW * W + L * rightH) + ' cm²', (2 * (L + W)) + ' cm²'],
        '補ってひく方法：大きい長方形 ' + L + ' × ' + W + ' ＝ ' + (L * W) + ' cm² から、右上の欠けた部分 (' + L + '－' + topW + ') × (' + W + '－' + rightH + ') ＝ ' + ((L - topW) * (W - rightH)) + ' cm² をひくと、 ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.lShape(L, W, topW, rightH, 'cm') });
    },
    function () { // T02 凹字形面積（填補法，附 SVG）
      var L = H.ri(14, 20), W = H.ri(9, 13), nw = H.ri(4, 6), nd = H.ri(3, 5);
      var area = L * W - nw * nd;
      return H.mkQ(1, '図の凹字形の図形（角はすべて直角）の面積を求めましょう：',
        area + ' cm²', [(L * W) + ' cm²', (L * W + nw * nd) + ' cm²', (2 * (L + W) + 2 * nd) + ' cm²'],
        '補ってひく方法：外枠の長方形 ' + L + ' × ' + W + ' － くぼみの部分 ' + nw + ' × ' + nd + ' ＝ ' + (L * W) + ' － ' + (nw * nd) + ' ＝ ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.uShape(L, W, nw, nd, 'cm') });
    },
    function () { // T03 回字形相框面積（大長方形減小長方形）
      var L = H.ri(14, 20), W = H.ri(10, 14), inL = H.ri(8, 11), inW = H.ri(5, 7);
      var area = L * W - inL * inW;
      return H.mkQ(1, '長方形の木の写真立ては、外側の横が ' + L + ' cm、外側のたてが ' + W + ' cm で、真ん中に横 ' + inL + ' cm、横が ' + inW + ' cm の長方形の穴をあけて写真を入れます。木の枠の部分の面積は何 cm² ですか？',
        area + ' cm²', [(L * W) + ' cm²', (inL * inW) + ' cm²', (L * W + inL * inW) + ' cm²'],
        '木の枠の面積 ＝ ' + L + ' × ' + W + ' － ' + inL + ' × ' + inW + ' ＝ ' + (L * W) + ' － ' + (inL * inW) + ' ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T04 T 字形面積（上下兩長方形相加）
      var topL = H.ri(12, 18), topW = H.ri(3, 5), stemW = H.ri(4, 6), stemH = H.ri(6, 10);
      var area = topL * topW + stemW * stemH;
      return H.mkQ(1, '「T字形」の案内板は、上の横が ' + topL + ' cm、高さが ' + topW + ' cm の横板と、下の幅が ' + stemW + ' cm、高さが ' + stemH + ' cm の縦の柱が重ならずに組み合わさっています。全体の面積は何 cm² ですか？',
        area + ' cm²', [(topL * (topW + stemH)) + ' cm²', (topL * topW) + ' cm²', (area + stemW * topW) + ' cm²'],
        '分けてたす方法：横板 ' + (topL * topW) + ' ＋ 縦の柱 ' + (stemW * stemH) + ' ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T05 凸字形面積（兩長方形無重疊拼合）
      var botL = H.ri(12, 18), botH = H.ri(5, 8), topS = H.ri(4, 6);
      var area = botL * botH + topS * topS;
      return H.mkQ(1, '「凸字形」の台は、下の横が ' + botL + ' m、よこ ' + botH + ' m の長方形と、上に飛び出た1辺 ' + topS + ' m の正方形でできています。全体の面積は何平方メートルですか？',
        area + ' m²', [(botL * (botH + topS)) + ' m²', (botL * botH - topS * topS) + ' m²', (area + topS) + ' m²'],
        '分けてたす方法：' + botL + ' × ' + botH + ' ＋ ' + topS + ' × ' + topS + ' ＝ ' + (botL * botH) + ' ＋ ' + (topS * topS) + ' ＝ ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T06 兩個大小不同正方形並排拼合面積
      var s1 = H.ri(7, 12), s2 = H.ri(4, 6), area = s1 * s1 + s2 * s2;
      return H.mkQ(1, '1辺 ' + s1 + ' cm と1辺 ' + s2 + ' cm の2つの正方形を並べて（重ならずに）くっつけたとき、全体の面積は何 cm² ですか？',
        area + ' cm²', [((s1 + s2) * (s1 + s2)) + ' cm²', (s1 * s1 - s2 * s2) + ' cm²', ((s1 + s2) * s1) + ' cm²'],
        '全体の面積 ＝ ' + s1 + ' × ' + s1 + ' ＋ ' + s2 + ' × ' + s2 + ' ＝ ' + (s1 * s1) + ' ＋ ' + (s2 * s2) + ' ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 三級實心階梯形面積
      var w = H.ri(3, 5), h1 = H.ri(2, 4);
      var area = w * h1 + w * (2 * h1) + w * (3 * h1);
      return H.mkQ(1, '3段の階段を横から見た図で、各段の幅はすべて ' + w + ' cm、3段の高さは順に ' + h1 + ' cm、' + (2 * h1) + ' cm と ' + (3 * h1) + ' cm です。全体の面積は何 cm² ですか？',
        area + ' cm²', [(3 * w * 3 * h1) + ' cm²', (w * 3 * h1) + ' cm²', (area + w * h1) + ' cm²'],
        '縦に3つの長方形に分けてたすと：' + (w * h1) + ' ＋ ' + (w * 2 * h1) + ' ＋ ' + (w * 3 * h1) + ' ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 大正方形四個角各剪去一個小正方形
      var big = H.ri(12, 18), cut = H.ri(2, 4);
      var area = big * big - 4 * cut * cut;
      return H.mkQ(1, '1辺が ' + big + ' cm の正方形の厚紙の4つの角から、それぞれ1辺 ' + cut + ' cm の小さい正方形を切り取ると、残った十字形の厚紙の面積は何 cm² ですか？',
        area + ' cm²', [(big * big - cut * cut) + ' cm²', (big * big) + ' cm²', ((big - 2 * cut) * (big - 2 * cut)) + ' cm²'],
        '補ってひく方法：' + big + ' × ' + big + ' － 4 × (' + cut + ' × ' + cut + ') ＝ ' + (big * big) + ' － ' + (4 * cut * cut) + ' ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 長方形草地中央有正方形魚池（求草地面積）
      var L = H.ri(15, 22), W = H.ri(10, 14), pool = H.ri(4, 6);
      var area = L * W - pool * pool;
      return H.mkQ(1, '横 ' + L + ' m、よこ ' + W + ' m の長方形の公園の中に、1辺 ' + pool + ' m の正方形の池があり、残りはすべて芝生になっています。芝生の面積は何平方メートルですか？',
        area + ' m²', [(L * W) + ' m²', (L * W + pool * pool) + ' m²', (area + pool) + ' m²'],
        '芝生の面積 ＝ ' + L + ' × ' + W + ' － ' + pool + ' × ' + pool + ' ＝ ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T10 H 字形面積（填補上下兩缺口）
      var L = H.ri(12, 16), W = H.ri(10, 14), nw = H.ri(4, 6), nd = H.ri(3, 4);
      var area = L * W - 2 * nw * nd;
      return H.mkQ(1, '左右対称な「H字形」の看板は、外枠の横が ' + L + ' cm、高さが ' + W + ' cm で、上と下の真ん中にそれぞれ幅 ' + nw + ' cm、深さ ' + nd + ' cm の長方形のくぼみがあります。看板の面積は何 cm² ですか？',
        area + ' cm²', [(L * W - nw * nd) + ' cm²', (L * W) + ' cm²', (area - nw) + ' cm²'],
        '補ってひく方法：' + L + ' × ' + W + ' － 2 × (' + nw + ' × ' + nd + ') ＝ ' + (L * W) + ' － ' + (2 * nw * nd) + ' ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 分割法與填補法概念比較
      return H.mkQ(1, '同じL字形の多角形の面積を「分けてたす方法」と「補ってひく方法」で計算すると、どちらの方法の結果が大きくなりますか？',
        'どちらの方法でも面積はまったく同じになる', ['分けてたす方法の面積の方が大きくなる', '補ってひく方法の面積の方が大きくなる', '図形の大きさによって変わる'],
        '分けてたしても、補ってからひいても、同じ多角形を測っているので、最終的な面積は必ず等しくなります！', { mode: 'mc' });
    },
    function () { // T12 五個相同正方形拼成十字形
      var s = H.ri(4, 9), area = 5 * s * s;
      return H.mkQ(1, '対称な十字のマークは、1辺がそれぞれ ' + s + ' cm の5つの正方形を重ならずに組み合わせて作られています。全体の面積は何 cm² ですか？',
        area + ' cm²', [(4 * s * s) + ' cm²', (9 * s * s) + ' cm²', (12 * s) + ' cm²'],
        '全体の面積 ＝ 5 × (' + s + ' × ' + s + ') ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 十字形小路貫穿草地（重疊中心正方形只減 1 次！）
      var L = H.ri(16, 24), W = H.ri(10, 14), rw = H.ri(2, 3);
      var grass = (L - rw) * (W - rw);
      var wrong = L * W - L * rw - W * rw;
      return H.mkQ(2, '横 ' + L + ' m、よこ ' + W + ' m の長方形の芝生の中に、たて・よこ各1本ずつ幅 ' + rw + ' m の十字形の小道を作りました。残った芝生の面積の合計は何平方メートルですか？（交差する部分を2回ひかないように気をつけましょう！）',
        grass + ' m²', [wrong + ' m²', (L * W - L * rw) + ' m²', (L * W - rw * rw) + ' m²'],
        '小道を端に動かして寄せると、芝生はちょうど横 (' + L + '－' + rw + ') m、たて (' + W + '－' + rw + ') m の長方形になります：' + (L - rw) + ' × ' + (W - rw) + ' ＝ ' + grass + ' m²（2本の道をそのままひくと、交差する部分を1回多くひいてしまいます！）。',
        { mode: 'fill', trap: '十字の道の交差部分は2回ひいてはいけない' });
    },
    function () { // T14 [陷阱] 均勻邊框外包（相框外圍闊 d，外長要加 2d！）
      var inL = H.ri(10, 16), inW = H.ri(6, 10), d = H.ri(2, 3);
      var outL = inL + 2 * d, outW = inW + 2 * d;
      var border = outL * outW - inL * inW;
      return H.mkQ(2, '横 ' + inL + ' m、よこ ' + inW + ' m の長方形の花だんの周りに、ぐるりと均一な幅 ' + d + ' m の砂利道を作りました。この砂利道の面積は何平方メートルですか？',
        border + ' m²', [((inL + d) * (inW + d) - inL * inW) + ' m²', (outL * outW) + ' m²', (2 * (inL + inW) * d) + ' m²'],
        '外側の左右と上下にそれぞれ ' + d + ' m ずつたすと、外側の横 ＝ ' + inL + '＋2×' + d + ' ＝ ' + outL + ' m、外側のたて ＝ ' + inW + '＋2×' + d + ' ＝ ' + outW + ' m となり、砂利道 ＝ ' + outL + '×' + outW + ' － ' + inL + '×' + inW + ' ＝ ' + border + ' m² です（1回だけ ' + d + '！）。',
        { mode: 'fill', trap: '外側の通路は横もたても幅の2倍ずつたす' });
    },
    function () { // T15 [陷阱] 兩張長方形紙重疊（求總覆蓋面積，只減 1 次重疊）
      var L1 = H.ri(10, 14), W1 = H.ri(6, 8), L2 = H.ri(8, 12), W2 = H.ri(5, 7), ov = H.ri(12, 20);
      var cov = L1 * W1 + L2 * W2 - ov;
      return H.mkQ(2, '面積がそれぞれ ' + (L1 * W1) + ' cm² と ' + (L2 * W2) + ' cm² の2枚の長方形の厚紙を、一部を重ねて机の上に平らに置きました。重なった部分の面積は ' + ov + ' cm² です。机がおおわれている全体の面積は何 cm² ですか？',
        cov + ' cm²', [(L1 * W1 + L2 * W2) + ' cm²', (L1 * W1 + L2 * W2 - 2 * ov) + ' cm²', (L1 * W1 + L2 * W2 + ov) + ' cm²'],
        'おおわれた面積 ＝ 2枚の面積の和 － 重なった面積 ＝ ' + (L1 * W1) + ' ＋ ' + (L2 * W2) + ' － ' + ov + ' ＝ ' + cov + ' cm²。',
        { mode: 'fill', trap: 'おおわれた面積は重なりを1回だけひく' });
    },
    function () { // T16 [陷阱] 兩張卡紙重疊問「非重疊部分總面積」（要減 2 次！）
      var a1 = H.ri(50, 80), a2 = H.ri(40, 70), ov = H.ri(10, 20);
      var nonOv = a1 + a2 - 2 * ov;
      return H.mkQ(2, '前の重なりの問題に続いて：A、B 2枚の厚紙の面積はそれぞれ ' + a1 + ' cm² と ' + a2 + ' cm² で、重なった部分の面積は ' + ov + ' cm² です。2枚の厚紙の「重なっていない」1枚分の面積の合計は何 cm² ですか？',
        nonOv + ' cm²', [(a1 + a2 - ov) + ' cm²', (a1 + a2) + ' cm²', (a1 - ov) + ' cm²'],
        'Aの重なっていない部分 ＝ ' + a1 + '－' + ov + '、Bの重なっていない部分 ＝ ' + a2 + '－' + ov + '、合計 ＝ ' + a1 + ' ＋ ' + a2 + ' － 2 × ' + ov + ' ＝ ' + nonOv + ' cm² です（重なっていない1枚分の面積を求めるので、2回ひきます！）。',
        { mode: 'fill', trap: '重なっていない1枚分の面積は重なりを2回ひく' });
    },
    function () { // T17 [陷阱] L 形已知總面積反推未知邊長
      var L = H.ri(14, 18), W = H.ri(10, 12), topW = H.ri(5, 7), rightH = H.ri(4, 6);
      var area = topW * W + (L - topW) * rightH;
      return H.mkQ(2, 'L字形の部屋は、左側の長方形（幅 ' + topW + ' m、高さ ' + W + ' m）と、右側に張り出した部分（長さ ' + (L - topW) + ' m、高さ y m）でできています。部屋全体の面積が ' + area + ' 平方メートルのとき、右側の高さ y を求めましょう：',
        rightH + ' m', [(W - rightH) + ' m', (rightH + 2) + ' m', Math.round(area / L) + ' m'],
        '左側の面積 ＝ ' + topW + ' × ' + W + ' ＝ ' + (topW * W) + ' m²、右側の面積 ＝ ' + area + ' － ' + (topW * W) + ' ＝ ' + (area - topW * W) + ' m²；y ＝ ' + (area - topW * W) + ' ÷ ' + (L - topW) + ' ＝ ' + rightH + ' mです。',
        { mode: 'fill', trap: '組み合わせた面積からわからない辺の長さを逆算する' });
    },
    function () { // T18 [陷阱] 牆壁開窗油漆面積（減去門與窗！）
      var wallL = H.ri(6, 9), wallH = H.ri(3, 4), doorA = 2, winA = 3;
      var paintA = wallL * wallH - doorA - winA;
      return H.mkQ(2, '長方形のかべは横が ' + wallL + ' m、高さ ' + wallH + ' m で、かべには面積 ' + doorA + ' m² のドアと面積 ' + winA + ' m² のまどがあります（ドアとまどにはペンキをぬりません）。ペンキをぬるかべの面積は何平方メートルですか？',
        paintA + ' m²', [(wallL * wallH) + ' m²', (wallL * wallH - doorA) + ' m²', (wallL * wallH + doorA + winA) + ' m²'],
        'ペンキをぬる面積 ＝ ' + wallL + ' × ' + wallH + ' － ' + doorA + ' － ' + winA + ' ＝ ' + paintA + ' m²。',
        { mode: 'fill', trap: '実際にぬる面積はドアとまどをひく' });
    },
    function () { // T19 [高階] L 形同時求面積與周界並比較費用（列式應用題）
      var L = 16, W = 12, topW = 6, rightH = 5;
      var area = L * W - (L - topW) * (W - rightH); // 192 - 70 = 122
      var rate = H.pick([20, 25, 30]), cost = area * rate;
      return H.mkQ(3, '（式を立てて解く文章題）図はL字形の地域活動室の平面図です（単位は m とします）。部屋全体にすべり止めマットをしくとき、1平方メートルあたりの料金が ' + rate + ' 元です。合わせて何元はらいますか？',
        cost + ' ユアン', [(L * W * rate) + ' ユアン', (2 * (L + W) * rate) + ' ユアン', ((area + 10) * rate) + ' ユアン'],
        '活動室の面積 ＝ 16 × 12 － (16 － 6) × (12 － 5) ＝ 192 － 70 ＝ 122 平方メートル、合計の料金 ＝ 122 × ' + rate + ' ＝ ' + cost + ' 円です。',
        { mode: 'word', svg: H.SVG4.lShape(L, W, topW, rightH, 'm'), trap: '先に補ってひく方法で面積を求めてから単価をかける' });
    },
    function () { // T20 [高階] 雙重回字形／田字形四格花圃（橫直各兩條路）
      var L = 22, W = 16, rw = 2;
      // 兩條直路、一條橫路：(22 - 2*2) * (16 - 2) = 18 * 14 = 252
      var ans = (L - 2 * rw) * (W - rw);
      return H.mkQ(3, '（式を立てて解く文章題）横 22 m、たて 16 m の長方形の畑に、「縦の道 2 本」と「横の道 1 本」（どの道も幅 2 m）を作って、畑を 6 つの小さな長方形に分けました。残った畑の面積の合計は何平方メートルですか？',
        ans + ' 平方メートル', [((L - rw) * (W - rw)) + ' 平方メートル', (L * W - 2 * rw * W - rw * L) + ' 平方メートル', (L * W) + ' 平方メートル'],
        '動かして合わせる方法：横から縦の道 2 本分をひくと ＝ 22 － 2 × 2 ＝ 18 m、たてから横の道 1 本分をひくと ＝ 16 － 2 ＝ 14 m、残りの畑 ＝ 18 × 14 ＝ ' + ans + ' 平方メートルです！',
        { mode: 'word', trap: '複数の縦横の道を動かして合わせる方法' });
    }
  ];

  // =========================================================================
  // 14. MATH-P4-14-COMPASS8：八個主要方向（20 種題型，附動態 3×3 地圖 SVG！）
  // =========================================================================
  var DIR_MAP = [
    { key: 'N', name: '北', opp: '南' },
    { key: 'NE', name: '北東部', opp: '南西' },
    { key: 'E', name: '東部', opp: '西' },
    { key: 'SE', name: '南東方向', opp: '北西' },
    { key: 'S', name: '南', opp: '北' },
    { key: 'SW', name: '南西', opp: '北東部' },
    { key: 'W', name: '西', opp: '東部' },
    { key: 'NW', name: '北西', opp: '南東方向' }
  ];
  function genGridMap() {
    var ps = H.pickN(['学校', '図書館', 'ギムナジウム', '公園', 'MTR駅', 'モール', 'プール', '郵便局', 'あずまや'], 9);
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
      return H.mkQ(1, '地域の地図を見てみましょう。「' + place + '」は「' + m.items.C + '」のどちらの方角にありますか？',
        d.name, [d.opp, '北', '東部'],
        '基準となる' + m.items.C + 'を中心点として見ると、' + place + 'は、' + d.name + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 讀九宮格地圖：由中心出發找指定方向的建築物（SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      var others = DIR_MAP.filter(function (x) { return x.key !== d.key; });
      var bads = H.pickN(others, 3).map(function (x) { return m.items[x.key]; });
      return H.mkQ(1, '図を見て、「' + m.items.C + 'にある」の【' + d.name + '】はどこですか？',
        m.items[d.key], bads,
        '予定は' + m.items.C + 'から' + d.name + 'の方を見ると、ちょうど' + m.items[d.key] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 四偶方向命名規範（先東西、後南北）
      return H.mkQ(1, '「東」と「南」のちょうど真ん中の方角は、日本語では何といいますか？',
        '南東方向', ['東南', '南西', '北東部'],
        '日本語の4つの中間の方角は「南北が先、東西が後」で、北東・南東・北西・南西と表します（中国語は逆の東北・東南・西北・西南、英語は NE, SE, NW, SW です）。', { mode: 'mc' });
    },
    function () { // T04 找出與指定四偶方向相反的方向
      var d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      return H.mkQ(1, '「' + d.name + '」とまったく反対の方角はどれですか？',
        d.opp, [d.name, '北', '西'],
        '東の反対は西、南の反対は北なので、' + d.name + 'の反対の方角は' + d.opp + '。', { mode: 'mc' });
    },
    function () { // T05 指南針順時針順序（北→東北→東→…）
      var idx = H.ri(0, 7), next = DIR_MAP[(idx + 1) % 8];
      return H.mkQ(1, '8つのおもな方角の中で、「' + DIR_MAP[idx].name + '」から時計回りに数えて次のとなり合う方角は何ですか？',
        next.name, [DIR_MAP[(idx + 7) % 8].name, DIR_MAP[(idx + 2) % 8].name, DIR_MAP[(idx + 4) % 8].name],
        '時計回りの順番は、北→北東→東→南東→南→南西→西→北西なので、次は' + next.name + '。', { mode: 'mc' });
    },
    function () { // T06 地圖上正北／正南／正東／正西讀圖（SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[0], DIR_MAP[2], DIR_MAP[4], DIR_MAP[6]]);
      return H.mkQ(1, '下の図を見て、「' + m.items.C + '」を出発して「' + m.items[d.key] + '」へ向かうには、どの方角に進めばよいですか？',
        d.name, [d.opp, '北東部', '南西'],
        '予定は' + m.items.C + 'から' + d.name + 'まっすぐ進めば着きます' + m.items[d.key] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T07 日出與日落方向
      var isRise = H.ri(0, 1) === 1;
      return H.mkQ(1, '朝、太陽は東からのぼります。もし' + H.pick(H.NAMES) + 'が朝、太陽に背中を向けて立っているなら、前を向いているのはどの方角ですか？',
        isRise ? '西' : '西', ['東部', '南', '北'],
        '太陽は東にあるので、東に背中を向けると、反対側の西を向いていることになります。', { mode: 'mc' });
    },
    function () { // T08 面向某方時，左邊／右邊是哪一方
      var pack = H.pick([
        ['北', '右側', '東部', '西', '南', '北東部'],
        ['北', '左側', '西', '東部', '南', '北西'],
        ['東部', '右側', '南', '北', '西', '南東方向'],
        ['南', '右側', '西', '東部', '北', '南西']
      ]);
      return H.mkQ(1, 'あなたが「' + pack[0] + '」を向いているとき、あなたの【' + pack[1] + '】はどの方角ですか？',
        pack[2], [pack[3], pack[4], pack[5]],
        '「上は北、下は南、左は西、右は東」として体の向きを想像すると、' + pack[0] + 'を向いているとき、' + pack[1] + 'は' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T09 介乎「西」和「北」之間的方向
      return H.mkQ(1, '「西」と「北」のちょうど真ん中の方角はどれですか？',
        '北西', ['西北', '北東部', '南西'],
        '西と北の間の方角は「北西」といいます。', { mode: 'mc' });
    },
    function () { // T10 兩格同行方向讀圖（如 NW 在 SW 的正北方，SVG）
      var m = genGridMap();
      return H.mkQ(1, '図を見て、「' + m.items.NW + '」は「' + m.items.SW + '」のどちらの方角にありますか？',
        '北', ['南', '北西', '南西'],
        m.items.NW + 'と' + m.items.SW + 'は同じ縦の列にあり、' + m.items.NW + 'が真上にあるので、北にあります！',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T11 兩格同排方向讀圖（如 NE 在 NW 的東方，SVG）
      var m = genGridMap();
      return H.mkQ(1, '図を見て、「' + m.items.NE + '」は「' + m.items.NW + '」のどちらの方角にありますか？',
        '東部', ['西', '北東部', '北西'],
        m.items.NE + 'と' + m.items.NW + 'は同じ横の列にあり、' + m.items.NE + 'が真右にあるので、東にあります。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T12 四個對角方位直讀（NW 與 SE 的相對方位，SVG）
      var m = genGridMap();
      return H.mkQ(1, '下の図を見て、「' + m.items.NW + '」からななめに「' + m.items.SE + '」へ進むとき、どの方角に進んでいますか？',
        '南東方向', ['北西', '北東部', '南西'],
        '左上の角（北西）から右下の角（南東）へ斜めに進むと、方角は南東です。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 觀測中心不在九宮格中央！（「A 在 B 的哪一方」，SVG）
      var m = genGridMap();
      // 問 m.items.N 在 m.items.W 的東北方！
      return H.mkQ(2, '図を見て、「' + m.items.N + '」は「' + m.items.W + '」から見てどの方角ですか？（注意：中心となる場所は「' + m.items.W + '」！）',
        '北東部', ['北西', '北', '南西'],
        '見る位置を「' + m.items.W + '」に置くと、右上の角に「' + m.items.N + '」が見えるので、北東にあります（' + m.items.C + 'を中心としないように注意！）。',
        { mode: 'mc', svg: m.svg, trap: '中央以外の基準点（基準となる場所を中心にする）' });
    },
    function () { // T14 [陷阱] 「在」字主客倒置（甲在乙的 X 方 → 乙在甲的哪一方）
      var pl = H.pickTwo(H.PLACES), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      return H.mkQ(2, pl[0] + '順番に見たとき、' + pl[1] + 'の「' + d.name + '」にあります。それでは、' + pl[1] + '順番に見たとき、' + pl[0] + 'のどちらの方向ですか？',
        d.opp, [d.name, '北', '東部'],
        '逆の方角のきまり：見る側と見られる側を入れかえると、方角は必ず正反対になります。' + d.name + 'の反対は' + d.opp + '。',
        { mode: 'mc', trap: '逆の方角で反対の向きにするのを忘れる' });
    },
    function () { // T15 [陷阱] 反向提問：「哪個地方在 A 的西南方？」（即以 A 為中心找西南，SVG）
      var m = genGridMap();
      // m.items.S 在 m.items.E 的西南方！
      return H.mkQ(2, '図を見て、「' + m.items.E + '」の【南西】にある場所はどれですか？',
        m.items.S, [m.items.SW, m.items.SE, m.items.NE],
        '「' + m.items.E + '」を中心にして左下（南西）を見ると、ちょうど「' + m.items.S + '」があります（図全体の左下である ' + m.items.SW + '！）。',
        { mode: 'mc', svg: m.svg, trap: '図全体の角をある場所の南西とまちがえる' });
    },
    function () { // T16 [陷阱] 連續兩步路線描述（由 A 經 B 到 C，SVG）
      var m = genGridMap();
      return H.mkQ(2, '図を見て、はるとさんは「' + m.items.SW + '」を出発し、まず「' + m.items.C + '」へ歩き、次に「' + m.items.N + '」へ行きました。この2つの道のりは、順にどの方角へ進みましたか？',
        'まず北東へ進み、次に北へ進む', ['まず南西へ進み、次に北へ進む', 'まず東へ進み、次に北へ進む', 'まず北東へ進み、次に南へ進む'],
        '予定は' + m.items.SW + '斜め右上に進んで' + m.items.C + 'へ行くのは北東、さらに上に進んで' + m.items.N + 'へ行くのは北です。',
        { mode: 'mc', svg: m.svg, trap: 'いくつかの道順の方角の組み合わせ' });
    },
    function () { // T17 [陷阱] 指南針非標準擺放（方向標「北」指向左方！）
      return H.mkQ(2, '特別な地図で、方位記号の「北」が紙の【左】を向いています。それでは、紙の【上】はどの方角ですか？',
        '東部', ['西', '南', '北'],
        '北が上になるように紙を回すか、時計回りに「北→東→南→西」の順で考えましょう。北が左 → 東は必ず上 → 南は右 → 西は下になります！',
        { mode: 'mc', trap: '上が北ではない地図での時計回りの考え方' });
    },
    function () { // T18 [陷阱] 影子方向與太陽方向相反
      return H.mkQ(2, '夕方、太陽が西に沈もうとしています。校庭の旗ざおのかげは、どの方角に向きますか？',
        '東部', ['西', '北', '南'],
        '太陽の光が西から当たるので、もののかげは必ず反対方向の「東」にできます！',
        { mode: 'mc', trap: 'かげの向きは光の向きと反対' });
    },
    function () { // T19 [高階] 根據線索推理三地點相對方位（文字推理題）
      var pl = H.pickN(H.PLACES, 3);
      return H.mkQ(3, '（推理問題）わかっていること：' + pl[0] + '順番に見たとき、' + pl[1] + 'の真北 100 m のところ、' + pl[2] + '順番に見たとき、' + pl[1] + 'の真東 100 m のところにあります。では、' + pl[2] + '順番に見たとき、' + pl[0] + 'のどちらの方向ですか？',
        '南東方向', ['北東部', '北西', '南西'],
        '簡単な図をかくと：' + pl[1] + 'が左下の直角の位置にあり、' + pl[0] + 'が上（北）、' + pl[2] + 'が右（東）にあります。' + pl[0] + '）から見た' + pl[2] + 'は右下、つまり南東です！',
        { mode: 'mc', trap: '直角に並ぶ3つの地点の方角の推理' });
    },
    function () { // T20 [高階] 折返路線＋九宮格終點定位（SVG）
      var m = genGridMap();
      return H.mkQ(3, '（文章題）図を見て、けんたさんは「' + m.items.SE + '」を出発し、まず北へ 1 マス進み、次に北西へ 1 マス進み、最後に南へ 1 マス進みました。最後にどこに着きましたか？',
        m.items.C, [m.items.N, m.items.W, m.items.E],
        '1マスずつたどると：' + m.items.SE + ' →（北へ）' + m.items.E + ' →（北西へ）' + m.items.N + ' →（南へ）' + m.items.C + '！',
        { mode: 'mc', svg: m.svg, trap: '3回の連続移動後の位置' });
    }
  ];

  // =========================================================================
  // 15. MATH-P4-15-RHOMBUS：菱形的特性與四邊形家族包含關係（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-15-RHOMBUS'] = [
    function () { // T01 菱形核心定義（四邊相等）附 SVG
      return H.mkQ(1, '図のひし形を見てください。ひし形が「必ず」もっている性質はどれですか？',
        '4つの辺の長さがすべて等しく、2組の向かい合う辺がそれぞれ平行である',
        ['4つの角が必ずすべて直角である', '1組の向かい合う辺だけが平行である', '4つの辺の長さがそれぞれちがう'],
        'ひし形は4つの辺がすべて等しく、2組の向かい合う辺が平行で、向かい合う角が等しいです。ただし、4つの角は直角とは限りません（4つの辺が等しく、4つの角がすべて直角なのは正方形だけです）。',
        { mode: 'mc', svg: H.SVG4.quadFig('rhombus', '') });
    },
    function () { // T02 菱形周界計算（附 SVG）
      var s = H.ri(6, 17), p = 4 * s;
      return H.mkQ(1, '図を見てください。あるひし形の1つの辺の長さは ' + s + ' cm です。周の長さは何 cm ですか。',
        p + ' cm', [(s * 2) + ' cm', (s * s) + ' cm', (s + 4) + ' cm'],
        'ひし形は4つの辺の長さが等しいので、周の長さ ＝ ' + s + ' × 4 ＝ ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.quadFig('rhombus', s + ' cm') });
    },
    function () { // T03 已知菱形周界反推邊長
      var s = H.ri(7, 19), p = 4 * s;
      return H.mkQ(1, 'ひし形のたこの周の長さは ' + p + ' cm です。1つの辺の長さは何 cm ですか？',
        s + ' センチメートル', [(p / 2) + ' センチメートル', (p - 4) + ' センチメートル', (s + 2) + ' センチメートル'],
        'ひし形は4つの辺が等しいので、1つの辺の長さ ＝ ' + p + ' ÷ 4 ＝ ' + s + ' センチメートルです。', { mode: 'fill' });
    },
    function () { // T04 辨認圖形名稱（平行四邊形 / 菱形 / 梯形，SVG）
      var pack = H.pick([
        ['rhombus', 'ひし形', '台形', '長方形', '正方形'],
        ['trap', '台形', '平行四辺形', 'ひし形', '正方形'],
        ['para', '平行四辺形', '台形', '正方形', '長方形']
      ]);
      return H.mkQ(1, '図の形の特徴を観察すると、これはどの四角形と考えられますか？',
        pack[1], [pack[2], pack[3], pack[4]],
        '平行な向かい合う辺の組数と、4つの辺が等しいかどうかで判断すると、図は' + pack[1] + '。',
        { mode: 'mc', svg: H.SVG4.quadFig(pack[0], '') });
    },
    function () { // T05 正方形與菱形的共同點與不同點
      return H.mkQ(1, '正方形とふつうのひし形には、どのような「同じ」ところがありますか？',
        '4つの辺がすべて等しく、2組の向かい合う辺が平行である',
        ['4つの角がすべて必ず直角である', '対称の軸が 1 本しかない', '向かい合う辺が1組しか平行でない'],
        'どちらも4つの辺が等しく、2組の向かい合う辺が平行です。ちがう点は、正方形は4つの角がすべて直角ですが、ふつうのひし形は2つの鈍角と2つの鋭角をもつことです。', { mode: 'mc' });
    },
    function () { // T06 香港集合包含定義：正方形屬菱形！
      return H.mkQ(1, '香港の小学校算数の四角形の分類の定義によると、次のうち「正しい」文はどれですか？',
        'すべての正方形はひし形の仲間である',
        ['正方形はひし形の仲間ではない', 'すべてのひし形は正方形である', 'すべての平行四辺形はひし形である'],
        'ひし形は「4つの辺が等しい四角形」と定義されます。正方形は4つの辺が等しいので、すべての正方形は特別なひし形です！', { mode: 'mc' });
    },
    function () { // T07 香港集合包含定義：菱形屬平行四邊形！
      return H.mkQ(1, '香港の小学校算数の定義によると、ひし形は次のどの四角形の大きなグループに入りますか？',
        '平行四辺形', ['長方形', '台形', '正方形'],
        'ひし形は「2組の向かい合う辺が平行」という特徴をもつため、すべてのひし形は平行四辺形の仲間に入ります！', { mode: 'mc' });
    },
    function () { // T08 梯形與平行四邊形的區別
      return H.mkQ(1, 'なぜ平行四辺形は台形の「仲間ではない」のですか？',
        '台形は向かい合う辺が1組だけ平行で、平行四辺形は2組の向かい合う辺が平行だから',
        ['平行四辺形には直角がないから', '台形の4つの辺はどれも等しくないから', '平行四辺形の向かい合う辺は等しくないから'],
        '香港の小学校算数ではきびしい定義を使います。台形は向かい合う辺が1組「だけ」平行で、平行四辺形は2組の向かい合う辺が平行なので、たがいにふくまれません。', { mode: 'mc' });
    },
    function () { // T09 菱形的對角特徵
      return H.mkQ(1, '4つの角がどれも直角ではないひし形では、4つの内角はどのような種類の角になっていますか？',
        '2つの鋭角と2つの鈍角（さらに向かい合う角が等しい）',
        ['3つの鋭角と1つの鈍角', '2つの直角と2つの鋭角', '4つともすべて鈍角'],
        'ふつうのひし形は向かい合う角が等しく、となり合う角の和が 180° になるため、等しい鋭角1組と等しい鈍角1組が必ずあります。', { mode: 'mc' });
    },
    function () { // T10 鷂形（箏形）與菱形的區別
      return H.mkQ(1, 'たこ形は2組の「となり合う辺」が等しい四角形です。ひし形とのいちばん大きなちがいは何ですか？',
        'ひし形は4つの辺がすべて等しく向かい合う辺が平行ですが、ふつうのたこ形は4つの辺がすべて等しくはなく向かい合う辺も平行ではない',
        ['たこ形には2組の平行な向かい合う辺がある', 'ひし形には等しい辺がまったくない', 'たこ形は必ず長方形である'],
        'たこ形は2組のとなり合う辺がそれぞれ等しいだけで、ふつう平行な向かい合う辺はありません。一方、ひし形は4つの辺がすべて等しく、2組の向かい合う辺が平行です。', { mode: 'mc', svg: H.SVG4.quadFig('kite', '') });
    },
    function () { // T11 菱形對角線垂直特性
      return H.mkQ(1, 'ひし形の2本の対角線をかくと、2本の対角線が交わるときにどのような特別な性質がありますか？',
        '垂直に交わり、たがいに二等分する', ['長さが必ずまったく等しい', '平行になっていて交わらない', '中心で交わることは決してない'],
        'ひし形の対角線は必ず「垂直（90°）に交わり」、たがいに二等分します（ただし、長さはふつう等しくなく、正方形のときだけ等しくなります）。', { mode: 'mc' });
    },
    function () { // T12 選棒砌四邊形（4 支相同長飲管）
      return H.mkQ(1, '同じ長さのストロー 4 本をはしとはしでつなぐと、次のどの2種類の四角形を作ることができますか？',
        '正方形またはひし形', ['長方形または台形', 'ふつうの平行四辺形または台形', '台形またはたこ形'],
        '4つの辺が等しいと必ずひし形になり、4つの角を直角に整えると正方形になります！', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 同時滿足「長方形」和「菱形」條件的圖形（溫氏圖交集！）
      return H.mkQ(2, '「長方形」の仲間でもあり、「ひし形」の仲間でもある四角形は、必ずどのような図形ですか？',
        '正方形', ['ふつうの平行四辺形', '台形', 'たこ形'],
        '長方形（4つの角がすべて直角）∩ ひし形（4つの辺がすべて等しい）＝ 正方形！これは香港の名門校のベン図の問題でよく出題されます。',
        { mode: 'mc', trap: '長方形とひし形の共通部分は正方形' });
    },
    function () { // T14 [陷阱] 多項分類（全對才給分）：以下哪些必屬平行四邊形？
      return H.mkQ(2, '「正方形、長方形、ひし形、台形、たこ形」の5種類の図形のうち、「必ず」平行四辺形の仲間に入るものはどれですか？（すべて合っていて正解）',
        '正方形、長方形、ひし形',
        ['正方形と長方形だけ', '正方形、長方形、ひし形、台形', '長方形、ひし形、たこ形'],
        '正方形、長方形、ひし形はどれも「2組の向かい合う辺が平行」なので、すべて平行四辺形の仲間です。台形は1組だけ平行で、たこ形はふつう平行な辺がありません。',
        { mode: 'mc', trap: '四角形の仲間分けとふくまれる関係' });
    },
    function () { // T15 [陷阱] 「四條邊相等的四邊形一定是正方形」辨偽
      return H.mkQ(2, '次の説明が正しいかどうか判断しましょう。「4つの辺の長さがすべて等しい四角形は、必ず正方形である。」',
        'まちがい。ふつうのひし形（直角がないもの）の場合もある',
        ['正しい。正方形だけが4つの辺が等しい', 'まちがい。必ず台形である', '正しい。4つの辺が等しければ4つの角も必ず直角になる'],
        '4つの辺が等しいだけでは「ひし形」であることしか言えません。同時に「4つの直角」があってはじめて必ず正方形になります！',
        { mode: 'mc', trap: '直角の条件を見落として正方形と誤認する' });
    },
    function () { // T16 [陷阱] 活動正方形框架推斜後變成甚麼圖形？
      return H.mkQ(2, 'ストローで作った動く「正方形」のわくをそっと横に押してかたむける（角が 90° でなくなる）と、どの四角形に変わりますか？',
        'ひし形', ['長方形', '台形', 'たこ形'],
        'かたむけても4つの辺の長さは等しいままで2組の向かい合う辺も平行ですが、直角がなくなるので「ひし形」になります（注意：長方形をかたむけるとふつうの平行四辺形になります！）。',
        { mode: 'mc', trap: '正方形をかたむけるとひし形になる（長方形ではない）' });
    },
    function () { // T17 [陷阱] 兩個完全相同的等邊三角形拼成的四邊形
      return H.mkQ(2, 'まったく同じ2つの「正三角形」を1つの辺でぴったり合わせると、できる大きな四角形は必ずどのような図形になりますか？',
        'ひし形', ['正方形', '台形', '長方形'],
        '外側の4つの辺はすべて正三角形の辺の長さと等しく（4つの辺が等しい）、内角は 60° と 120° になるので、必ずひし形になります！',
        { mode: 'mc', trap: '2つの正三角形を合わせてひし形を作る' });
    },
    function () { // T18 [陷阱] 釘板上只有「一個」直角的四邊形能否是長方形或平行四邊形？
      return H.mkQ(2, 'ある平行四辺形の「1つの角が直角」であるとき、残りの3つの角はどうなりますか？',
        '残りの3つの角も必ずすべて直角になる（長方形または正方形になる）',
        ['直角が1つと鈍角が3つになる', '直角が2つと鋭角が2つになる', '決まらない'],
        '平行四辺形は向かい合う角が等しく、となり合う角をたすと 180° になるので、1つでも 90° があれば残りの3つの角も必ずすべて 90° になります！',
        { mode: 'mc', trap: '平行四辺形は1つの角が 90° ならすべて直角になる' });
    },
    function () { // T19 [高階] 用鐵線由菱形改圍長方形求闊（列式應用題）
      var s = H.ri(9, 15), p = 4 * s, L = s + H.ri(3, 6), W = p / 2 - L;
      return H.mkQ(3, '（式を立てる文章題）1辺の長さが ' + s + ' cm のひし形の針金をほどいて、たて ' + L + ' cm の長方形に作り直しました。この長方形のよこは何 cm ですか？',
        W + ' cm', [(p - L) + ' cm', (p - 2 * L) + ' cm', s + ' cm'],
        '針金の全体の長さ ＝ ひし形の周の長さ ＝ ' + s + ' × 4 ＝ ' + p + ' cm、長方形の横 = ' + p + ' ÷ 2 － ' + L + ' ＝ ' + W + ' cm。',
        { mode: 'word', trap: 'ひし形の4つの辺が等しいことを使って周の長さから長方形の横を逆算する' });
    },
    function () { // T20 [高階] 四邊形特徵猜謎（結合對稱軸與包含關係）
      return H.mkQ(3, '（発展問題）ある四角形を当てましょう。① 2組の向かい合う辺が平行です。② 4つの辺の長さがすべて等しいです。③ 対称の軸がちょうど2本だけあります。これはどの四角形ですか？',
        '（正方形ではない）ひし形', ['正方形', '長方形', '台形'],
        '正方形は対称の軸が4本あるため③に合いません。長方形は4つの辺の長さが等しくないため②に合いません。3つの条件をすべて満たすのは一般的なひし形だけです！',
        { mode: 'mc', trap: '対称の軸の本数で正方形を除外する' });
    }
  ];

  // =========================================================================
  // 16. MATH-P4-16-DISSECT：圖形的分割與拼砌（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-16-DISSECT'] = [
    function () { // T01 沿正方形一條對角線剪一刀
      return H.mkQ(1, '正方形の紙を1本の対角線にそって切ると、どんな図形が2つできますか？',
        '2つの直角二等辺三角形', ['2つの正三角形', '2つの長方形', '2つの平行四辺形'],
        '正方形はとなり合う辺の長さが等しく、その間の角が直角なので、対角線にそって切ると必ず合同な直角二等辺三角形が2つできます。', { mode: 'mc' });
    },
    function () { // T02 沿長方形一條對角線剪一刀
      return H.mkQ(1, '長方形の紙（たてと横の長さが異なるもの）を対角線にそって1回切ると、どんな図形が2つできますか？',
        '2つの同じ直角三角形', ['2つの直角二等辺三角形', '2つの正三角形', '2つの台形'],
        '長方形には直角がありますが、たてと横の長さが異なるため、対角線にそって切ると合同な（二等辺ではない）直角三角形が2つできます。', { mode: 'mc' });
    },
    function () { // T03 兩個相同直角三角形最多可拼出哪種圖形
      return H.mkQ(1, 'まったく同じ「直角二等辺三角形」を2つ組み合わせて作ることが【できない】図形は、次のうちどれですか？',
        '台形', ['正方形', '大きい直角二等辺三角形', '平行四辺形'],
        '斜辺どうしを合わせると正方形になり、直角をはさむ辺どうしを合わせると大きい直角二等辺三角形や平行四辺形になりますが、2つだけでは1組の辺だけが平行な台形は作れません。', { mode: 'mc' });
    },
    function () { // T04 平行四邊形剪一刀（垂直於底）拼成長方形
      return H.mkQ(1, '平行四辺形を「高さ」にそって1回切ると、三角形とどんな図形ができますか？',
        '直角台形', ['正方形', 'ひし形', '正三角形'],
        '高さにそって（対角線の頂点を通らないように）切ると、左側に直角三角形が切り取られ、右側に直角のある台形が残ります（ちょうど向かい合う頂点を通る場合は2つの直角三角形になります）。', { mode: 'mc' });
    },
    function () { // T05 正方形沿中線對摺剪開
      return H.mkQ(1, '正方形の紙を、向かい合う辺の真ん中の点を結ぶ線にそって1回切ると、どんな図形が2つできますか？',
        'まったく同じ2つの長方形', ['2つの正方形', '2つの三角形', '2つのひし形'],
        '横の長さが半分になりたての長さは変わらないので、必ずたてが横の2倍のまったく同じ長方形が2つできます。', { mode: 'mc' });
    },
    function () { // T06 兩個完全相同的梯形必可拼成甚麼？
      return H.mkQ(1, 'まったく同じ「台形」を2つ、一方を上下さかさまにして組み合わせると、必ずどんな四角形ができますか？',
        '平行四辺形', ['正方形', 'ひし形', '五角形'],
        '合同な2つの台形をさかさまにして組み合わせると、必ず平行四辺形ができます（直角のある台形なら長方形になることもあります）。', { mode: 'mc' });
    },
    function () { // T07 正六邊形由中心分割成多少個等邊三角形
      return H.mkQ(1, '「正六角形」を中心の点から6つの頂点へ線を引いて分けると、まったく同じ正三角形がいくつできますか？',
        '6', ['3回', '4', '8つ'],
        '正六角形を中心から分けると、合同な正三角形が6つできます（それぞれの中心の角は 360° ÷ 6 = 60°）。', { mode: 'mc' });
    },
    function () { // T08 一個正方形最少分成幾個小正方形？
      return H.mkQ(1, '大きい正方形を「まったく同じ大きさ」の小さい正方形いくつかに切り分けるとき、少なくともいくつに切り分ける必要がありますか？',
        '4', ['2 枚', '3回', '6'],
        '2 × 2 = 4 個の同じ小さい正方形です（2個や3個では正方形を作れません！）。', { mode: 'mc' });
    },
    function () { // T09 兩個相同直角梯形拼成長方形
      return H.mkQ(1, 'まったく同じ「直角のある台形」を2つ、ななめの辺どうしでさかさまに合わせて組み合わせると、必ずどんな図形ができますか？',
        '長方形（または正方形）', ['ひし形', '三角形', '五角形'],
        '直角のある台形にはもともと2つの直角があり、ななめの辺を合わせると4つの角がすべて直角になるため、必ず長方形（特別な場合は正方形）ができます。', { mode: 'mc' });
    },
    function () { // T10 菱形沿兩條對角線剪開
      return H.mkQ(1, 'ひし形を「2本の対角線」にそって切り開くと、どんな種類の三角形がいくつできますか？',
        'まったく同じ直角三角形が4つ', ['正三角形が4つ', '二等辺三角形が2つ', '鈍角三角形が4つ'],
        'ひし形の対角線は垂直に交わり、それぞれを半分に分けるため、切り開くと必ず合同な直角三角形が4つできます！', { mode: 'mc' });
    },
    function () { // T11 三角形剪一刀平行於底邊
      return H.mkQ(1, '三角形を底辺に平行な直線にそって1回切ると、小さい三角形とどんな図形に分かれますか？',
        '台形', ['平行四辺形', '長方形', 'ひし形'],
        '切った線が底辺と平行なので、下の四角形は1組の向かい合う辺だけが平行になり、台形になります！', { mode: 'mc' });
    },
    function () { // T12 七巧板組成（基本認知）
      return H.mkQ(1, '伝統的な「タングラム（七巧板）」1セットには、どの平面図形が含まれていますか？',
        '直角二等辺三角形が5つ、正方形が1つ、平行四辺形が1つ',
        ['三角形が4つ、正方形が2つ、台形が1つ', '正三角形が5つ、長方形が1つ、ひし形が1つ', '三角形が6つ、正方形が1つ'],
        'タングラムは全部で7枚です：大2つ・中1つ・小2つの直角二等辺三角形 ＋ 正方形1つ ＋ 平行四辺形1つ。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 三角形剪去一個角，餘下可能是甚麼多邊形？
      return H.mkQ(2, '三角形の紙を直線にそって「角を1つ切り落とす」と、残った紙の辺の数は最大で何本になりますか（何角形ですか）？',
        '四角形（4本の辺）', ['三角形（3本の辺）', '五角形（5本の辺）', '六角形（6本の辺）'],
        '角を1つ切り落とすともとの1つの頂点が2つの新しい頂点になるため、3辺が4辺（四角形）になります。切り線が向かい側の頂点を通る場合は三角形のままです。',
        { mode: 'mc', trap: '角を1つ切り落とすと逆に辺が1本増える' });
    },
    function () { // T14 [陷阱] 長方形剪去一個角，餘下可能是幾邊形？（3／4／5 邊！）
      return H.mkQ(2, '長方形の紙を直線にそって「1回切って」角を1つ切り落とすと、残った部分は最大で何角形になりますか？',
        '五角形', ['三角形', '四角形', '六角形'],
        'となり合う辺の途中を通るように角を1つ切り落とすと、4つの角から1つ減って2つ増える = 5つの角（五角形）になります！切り方によって三角形、四角形、五角形ができます。',
        { mode: 'mc', trap: '長方形を1回切ってできるのは最大で五角形' });
    },
    function () { // T15 [陷阱] 最少用多少個相同的等邊三角形可拼成一個梯形？
      return H.mkQ(2, 'まったく同じ「正三角形」を重ならないように並べて1つの【台形】を作るには、少なくともいくつ必要ですか？',
        '3回', ['2 枚', '4', '6'],
        '正三角形2つで作れるのは「ひし形」（平行な辺が2組）です。1組の辺だけが平行な等脚台形を作るには、3つ（正・さかさま・正と並べる）必要です！',
        { mode: 'mc', trap: '2つでは台形ではなくひし形になるため、3つ必要' });
    },
    function () { // T16 [陷阱] 兩個相同長方形拼成正方形的長闊條件
      var w = H.ri(4, 9);
      return H.mkQ(2, 'まったく同じ2つの長方形を組み合わせて1つの正方形を作るとき、1つの長方形の横の長さが ' + w + ' cm だとすると、1つの長方形のたての長さは何 cm でなければなりませんか？',
        (2 * w) + ' cm', [w + ' cm', (4 * w) + ' cm', (w + 2) + ' cm'],
        '2つの横の辺を並べると新しい正方形の1辺の長さ（2 × ' + w + ' ＝ ' + (2 * w) + ' cm）になるため、もとのたての長さはちょうど横の2倍でなければなりません！',
        { mode: 'fill', trap: '2つの長方形で正方形を作るには「たて = 2 × 横」が必要' });
    },
    function () { // T17 [陷阱] 連續剪出最大正方形（輾轉分割！）
      var L = 18, W = 12; // 剪 12x12 -> 餘 12x6 -> 再剪 2 個 6x6！共 3 個正方形
      return H.mkQ(2, 'たて 18 cm、横 12 cm の長方形の紙があります。毎回残った紙から「一番大きい正方形」を切り取り、紙がすべてなくなるまで続けます。全部でいくつの正方形を切り取ることができますか？',
        '3回', ['2 枚', '4', '6'],
        '1回目に 12×12 を1つ切り取り（残り 12×6）、2・3回目に 12×6 をちょうど 6×6 が2つになるように切り取れるので、合計 1 + 2 = 3 個の正方形になります！',
        { mode: 'fill', trap: '連続で最大の正方形を切り取る手順を順にたどる' });
    },
    function () { // T18 [陷阱] 任何四邊形沿一條對角線剪開必得兩個甚麼？
      return H.mkQ(2, '「どんな形の」台形でも1本の対角線にそって1回切ると、必ずどんな2つの図形に分かれますか？',
        '2つの三角形（ふつう面積は等しくない）', ['まったく同じ2つの三角形', '1つの三角形と1つの平行四辺形', '2つの小さい台形'],
        '台形の上底と下底は長さが等しくないため、対角線にそって分けた2つの三角形は高さが同じでも底辺の長さが異なり、面積が等しくない2つの三角形になります！',
        { mode: 'mc', trap: '台形の対角線が2つの合同な三角形に二等分すると誤解する' });
    },
    function () { // T19 [高階] 用 4 個相同直角三角形拼大正方形（趙爽弦圖留空小正方形）
      var a = 8, b = 6; // 大正方形外邊由？改用經典：4 個長 10 闊 4 長方形圍成回字大正方形！
      var L = H.ri(9, 13), W = H.ri(3, 5);
      var bigS = L + W, holeS = L - W, holeA = holeS * holeS;
      return H.mkQ(3, '（考える問題）まったく同じ長方形を4つ（それぞれ長さ ' + L + ' cm、横が ' + W + ' cm）使って風車のように端と端をつなげて並べ、1辺が (' + L + ' ＋ ' + W + ') cm の大きい正方形を作ると、真ん中にちょうど空洞の小さい正方形ができます。この小さい正方形の面積は何 cm² ですか？',
        holeA + ' cm²', [(W * W) + ' cm²', (L * L) + ' cm²', (bigS * bigS - 4 * L * W + 10) + ' cm²'],
        '真ん中の空洞の小さい正方形の1辺の長さ = たて - 横 = ' + L + ' － ' + W + ' ＝ ' + holeS + ' cm、面積 = ' + holeS + ' × ' + holeS + ' ＝ ' + holeA + ' cm²（ ' + bigS + '² － 4×' + L + '×' + W + ' でも確かめられます）。',
        { mode: 'word', trap: '風車型の組み合わせでは真ん中の空洞の1辺は「たて − 横」' });
    },
    function () { // T20 [高階] 拼出全部不重複長方形並求最小周界（面積 24 cm²）
      return H.mkQ(3, '（考える問題）1辺が 1 cm の小さい正方形を12枚すべて使って1つの長方形を作るとき、「周の長さが最も短くなる」のはどの組み合わせですか？また、その最も短い周の長さは何 cm ですか？',
        '3 cm × 4 cm、周の長さ 14 cm', ['2 cm × 6 cm、周の長さ 16 cm', '1 cm × 12 cm、周の長さ 26 cm', '3 cm × 4 cm、周の長さ 12 cm'],
        '12 = 1×12（周の長さ 26）= 2×6（周の長さ 16）= 3×4（周の長さ 14）です。形が正方形に近いほど、周の長さは短くなります！',
        { mode: 'mc', trap: '同じ面積の組み合わせではたてと横が近いほど周の長さが短い' });
    }
  ];

  // =========================================================================
  // 17. MATH-P4-17-SYMMETRY：對稱圖形與對稱軸數量（20 種題型，附純輪廓 SVG！）
  // =========================================================================
  B.P4['MATH-P4-17-SYMMETRY'] = [
    function () { // T01 正方形對稱軸數量（附 SVG）
      return H.mkQ(1, '図の正方形には、対称の軸が全部で何本ありますか？',
        '4本', ['2本', '1本', '8 本'],
        '正方形には横・たて・2本の対角線の、合わせて 4 本の対称の軸があります。',
        { mode: 'mc', svg: H.SVG4.symShape('square') });
    },
    function () { // T02 長方形對稱軸數量（附 SVG）
      return H.mkQ(1, '図の長方形（たてと横の長さが異なるもの）には、対称の軸が全部で何本ありますか？',
        '2本', ['4本', '1本', '0本'],
        '長方形には横とたての真ん中の線2本だけしか対称の軸がありません（対角線で折ってもぴったり重なりません！）。',
        { mode: 'mc', svg: H.SVG4.symShape('rect') });
    },
    function () { // T03 等邊三角形對稱軸數量（附 SVG）
      return H.mkQ(1, '図の正三角形には、対称の軸が全部で何本ありますか？',
        '3本', ['1本', '2本', '6 本'],
        '正三角形は3本の高さの線がすべて対称の軸になるので、全部で 3 本です。',
        { mode: 'mc', svg: H.SVG4.symShape('equiTri') });
    },
    function () { // T04 一般等腰三角形對稱軸數量（附 SVG）
      return H.mkQ(1, '図の一般的な二等辺三角形（正三角形ではないもの）には、対称の軸が全部で何本ありますか？',
        '1本', ['2本', '3本', '0本'],
        '頂角から底辺の真ん中の点へ垂直に引いた1本の直線だけが対称の軸です。',
        { mode: 'mc', svg: H.SVG4.symShape('isoTri') });
    },
    function () { // T05 菱形對稱軸數量（附 SVG）
      return H.mkQ(1, '図の一般的なひし形（正方形ではないもの）には、対称の軸が全部で何本ありますか？',
        '2本', ['4本', '1本', '0本'],
        'ひし形の2本の対角線が、そのまま2本の対称の軸になります。',
        { mode: 'mc', svg: H.SVG4.symShape('rhombus') });
    },
    function () { // T06 正五邊形對稱軸數量（附 SVG）
      return H.mkQ(1, '図の正五角形には、対称の軸が全部で何本ありますか？',
        '5 本', ['1本', '2本', '10 本'],
        '正 n 角形には必ず n 本の対称の軸があるため、正五角形には 5 本あります。',
        { mode: 'mc', svg: H.SVG4.symShape('regPent') });
    },
    function () { // T07 正六邊形對稱軸數量（附 SVG）
      return H.mkQ(1, '図の正六角形には、対称の軸が全部で何本ありますか？',
        '6 本', ['3本', '2本', '12 本'],
        '正六角形には、向かい合う頂点を結ぶ線 3 本 ＋ 向かい合う辺の真ん中の点を結ぶ線 3 本 = 6 本の対称の軸があります。',
        { mode: 'mc', svg: H.SVG4.symShape('regHex') });
    },
    function () { // T08 圓形的對稱軸數量
      return H.mkQ(1, '1つの円には対称の軸が全部で何本ありますか？',
        '無数にある', ['1本', '2本', '4本'],
        '円の中心を通る直線（直径の直線）はすべて円の対称の軸になるため、無数にあります！', { mode: 'mc' });
    },
    function () { // T09 大寫英文字母軸對稱判別
      var good = H.pick(['A', 'M', 'T', 'U', 'V', 'W', 'Y']);
      return H.mkQ(1, '次のアルファベットの大文字のうち、「線対称な図形」はどれですか？（標準の活字体で考えましょう）',
        good, ['F', 'N', 'Z'],
        '文字 ' + good + ' はたての中心線で折るとぴったり重なります。F、N、Z には対称の軸がありません（N、Z は点対称のみです）。', { mode: 'mc' });
    },
    function () { // T10 漢字軸對稱判別
      var good = H.pick(['中', '田', '木', '王', '日', '大', '日']);
      return H.mkQ(1, '次の漢字（左右対称の活字体）のうち、線対称な図形はどれですか？',
        good, ['水', '心', '少'],
        '「' + good + '」はたての中心線で折ると左右がぴったり重なるので、線対称な文字です。', { mode: 'mc' });
    },
    function () { // T11 半圓形的對稱軸數量
      return H.mkQ(1, '1つの「半円」には対称の軸が全部で何本ありますか？',
        '1本', ['2本', '0本', '無数にある'],
        '直径を垂直に二等分する真ん中の線1本だけが半円の対称の軸です（円とまちがえて無数と答えないようにしましょう！）。', { mode: 'mc' });
    },
    function () { // T12 等腰梯形的對稱軸數量
      return H.mkQ(1, '1つの「等脚台形」には対称の軸が全部で何本ありますか？',
        '1本', ['2本', '0本', '4本'],
        '等脚台形には、上底の真ん中の点と下底の真ん中の点を結ぶたての1本だけ対称の軸があります。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 一般平行四邊形不是軸對稱圖形！（頭號香港必考大伏！附 SVG）
      return H.mkQ(2, '図の一般的な平行四辺形（4つの辺がすべて等しくはなく、直角もないもの）には、対称の軸が全部で何本ありますか？（よく出るひっかけ問題！）',
        '0 本（線対称な図形ではない）', ['2本', '1本', '4本'],
        '一般的な平行四辺形はどの直線で折ってもぴったり重なりません！対称の軸は 0 本です（点対称や長方形と混同しないようにしましょう！）。',
        { mode: 'mc', svg: H.SVG4.symShape('para'), trap: '平行四辺形に対称の軸が2本あると誤解する' });
    },
    function () { // T14 [陷阱] 長方形的對角線是不是對稱軸？
      return H.mkQ(2, 'けんたさんは「長方形の対角線は長方形を2つの同じ三角形に分けるから、対角線も長方形の対称の軸だよ」と言いました。けんたさんの言っていることは正しいですか？',
        'まちがい。対角線で折っても2つの三角形はぴったり重ならない',
        ['正しい。両側の面積が等しいから', '正しい。長方形には全部で 4 本の対称の軸があるから', 'まちがい。長方形には対称の軸が 1 本しかないから'],
        '面積が等しくても、折って重なるとは限りません！長方形を対角線で折ると頂点がずれてしまうため、対角線は対称の軸「ではありません」（正方形の場合は対称の軸になります）。',
        { mode: 'mc', trap: '長方形の対角線を対称の軸だとまちがえる' });
    },
    function () { // T15 [陷阱] 哪些字母同時有「2 條」對稱軸（橫＋直）？
      var good = H.pick(['H', 'I', 'O', 'X']);
      return H.mkQ(2, '標準的な活字体のアルファベット大文字のうち、横と縦の「2本」の対称の軸を両方持っている文字はどれですか。',
        good, ['A', 'E', 'S'],
        '文字 ' + good + ' 上下に折っても左右に折ってもぴったり重なります（対称の軸は2本）。AやEは1本だけで、Sは0本です！',
        { mode: 'mc', trap: 'S/N/Z を線対称とまちがえやすい' });
    },
    function () { // T16 [陷阱] 鏡子／對摺剪紙還原圖形
      return H.mkQ(2, '正方形の紙を「1回半分に折った」あと、折り目のふちを半円形に切り取って紙をすべて広げると、真ん中にどんな形の穴があきますか。',
        '円', ['半円形', '正方形', '三角形'],
        '1回折って広げると、2つの半円が折り目にそって対称に組み合わさり、必ず1つの完全な円になります！',
        { mode: 'mc', trap: '半分に折って切った紙を広げて対称に復元する' });
    },
    function () { // T17 [陷阱] 四邊形依對稱軸數目由多至少排序（全對才給分）
      return H.mkQ(2, '「一般的な平行四辺形、正方形、等脚台形、長方形」を、対称の軸の本数が【多い順】に並べましょう（すべて正解で得点）：',
        '正方形 ＞ 長方形 ＞ 等脚台形 ＞ 一般的な平行四辺形',
        ['正方形 ＞ 長方形 ＞ 一般的な平行四辺形 ＞ 等脚台形',
         '正方形 ＞ 等脚台形 ＞ 長方形 ＞ 一般的な平行四辺形',
         '長方形 ＞ 正方形 ＞ 等脚台形 ＞ 一般的な平行四辺形'],
        '対称の軸の本数は順に、正方形（4）＞ 長方形（2）＞ 等脚台形（1）＞ 一般的な平行四辺形（0）です。',
        { mode: 'mc', trap: '四角形の対称の軸の本数の並べかえ（平行四辺形は 0）' });
    },
    function () { // T18 [陷阱] 軸對稱性質：對應點到對稱軸距離相等
      var d = H.ri(3, 9);
      return H.mkQ(2, '線対称な図形で、点 A と点 B は対応する対称の点です。点 A から対称の軸までの垂直なきょりが ' + d + ' cm のとき、点 A と点 B の間のきょりは何 cm ですか。',
        (2 * d) + ' cm', [d + ' cm', (d / 2) + ' cm', (d + 2) + ' cm'],
        '2つの対称な点は対称の軸の両側にあり、軸からのきょりが等しいので、AB のきょり ＝ ' + d + ' ＋ ' + d + ' ＝ ' + (2 * d) + ' cm！',
        { mode: 'fill', trap: '対称な点どうしのきょりは、軸までのきょりの 2 倍' });
    },
    function () { // T19 [高階] 對摺兩次剪洞（展開有幾個洞？）
      return H.mkQ(3, '（チャレンジ問題）正方形の紙をまず左右に半分に折り、次に上下に半分に折った（合計2回折った）あと、「折り目のない角」を小さな三角形に切り落とします。紙をすべて広げると、紙はどうなりますか。',
        '外側の4つの角がそれぞれ小さな三角形だけ欠ける（八角形になる）',
        ['ど真ん中にひし形の穴が1つあく', '2つの角だけが三角形に欠ける', 'ど真ん中に小さな穴が4つあく'],
        '折り目のない角は、広げたあとの大きな正方形の「外側の4つの角」にあたるため、4つの角が同時に切り落とされます。「2本の折り目が交わる点（中心の角）」を切った場合にのみ、ど真ん中にひし形の穴ができます！',
        { mode: 'mc', trap: '2回折って外側の角を切る場合と中心の角を切る場合' });
    },
    function () { // T20 [高階] 軸對稱圖形周界推算（只給一半邊長，列式應用題）
      var top = H.ri(6, 10), side = H.ri(8, 12), bot = H.ri(10, 14);
      // 沿垂直對稱軸畫出左半邊（不含對稱軸線本身）：上橫 top/2、左斜 side、下橫 bot/2 -> 完整周界 = top + bot + 2*side
      var halfPerimEdge = top + side + bot; // 左半邊外圍三段（假設 top, bot 是半邊長）
      var fullP = 2 * halfPerimEdge;
      return H.mkQ(3, '（文章題）1つの線対称な六角形が、たての対称の軸によって左右半分に分けられています。左半分の外側（対称の軸そのものは含まない）の3つの辺の長さは、それぞれ ' + top + ' cm、' + side + ' cm と ' + bot + ' cm です。この線対称な図形全体の周の長さは何 cm ですか。',
        fullP + ' cm', [halfPerimEdge + ' cm', (fullP + 2 * side) + ' cm', (halfPerimEdge + side) + ' cm'],
        '左右がぴったり対称なので、右半分の外側の合計の長さは左半分と等しくなります：(' + top + ' ＋ ' + side + ' ＋ ' + bot + ') × 2 ＝ ' + halfPerimEdge + ' × 2 ＝ ' + fullP + ' cm。',
        { mode: 'word', trap: '対称の軸自体は内側にあるため、全体の周の長さには入れない' });
    }
  ];

  // =========================================================================
  // 18. MATH-P4-18-BAR2：棒形圖（二）：一格代表 10/50/100 與四捨五入（20 種題型）
  // =========================================================================
  function genBigBar(step) {
    var cats = H.pickN(['物語の本', 'まんがの本', '科学の本', '百科事典', '歴史の本'], 4);
    var mults = H.shuffle([2, 3, 4, 5]);
    var vals = mults.map(function (m) { return m * step; });
    var yMax = step * 6;
    return { cats: cats, vals: vals, yMax: yMax, step: step, svg: H.SVG4.barBig(cats, vals, yMax, step, '冊数') };
  }

  B.P4['MATH-P4-18-BAR2'] = [
    function () { // T01 讀取一格代表 10 的棒形圖數值（SVG）
      var b = genBigBar(10), idx = H.ri(0, 3);
      return H.mkQ(1, '下の棒グラフから、図書館に「' + b.cats[idx] + '」は何冊ありますか。',
        b.vals[idx] + ' 冊', [(b.vals[idx] / 10) + ' 冊', (b.vals[idx] + 10) + ' 冊', (b.vals[idx] - 10) + ' 冊'],
        'たての軸の1目盛りは 10 冊を表しており、' + b.cats[idx] + 'は ' + (b.vals[idx] / 10) + ' 目もり ＝ ' + b.vals[idx] + ' 冊。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T02 讀取一格代表 50 的棒形圖數值（SVG）
      var b = genBigBar(50), idx = H.ri(0, 3);
      return H.mkQ(1, '下の棒グラフで、たての軸の1目盛りは 50 冊を表しています。「' + b.cats[idx] + '」は何冊ありますか。',
        b.vals[idx] + ' 冊', [(b.vals[idx] / 50) + ' 冊', (b.vals[idx] + 50) + ' 冊', (b.vals[idx] / 5) + ' 冊'],
        b.cats[idx] + 'たての軸の目盛りに合わせると ' + b.vals[idx] + ' 冊。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T03 讀取一格代表 100 的棒形圖數值（SVG）
      var b = genBigBar(100), idx = H.ri(0, 3);
      return H.mkQ(1, '下の棒グラフから、「' + b.cats[idx] + '」は何冊ありますか。',
        b.vals[idx] + ' 冊', [(b.vals[idx] / 100) + ' 冊', (b.vals[idx] / 10) + ' 冊', (b.vals[idx] + 100) + ' 冊'],
        'たての軸の1目盛りは 100 冊を表すので、 ' + b.vals[idx] + ' 冊。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T04 判斷縱軸每 1 格代表多少（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      return H.mkQ(1, '下の棒グラフを見て、たての軸の「1目盛り」は何冊を表していますか。',
        step + ' 冊', [(step * 2) + ' 冊', (step / 2) + ' 冊', (step * 5) + ' 冊'],
        'たての軸の 0 から最初の目盛り線までの数値は ' + step + 'なので、1 目もりは ' + step + ' 冊。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T05 找出最多與最少之差（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      var mx = Math.max.apply(null, b.vals), mn = Math.min.apply(null, b.vals), diff = mx - mn;
      return H.mkQ(1, '下のグラフから、数が【いちばん多い】本と【いちばん少ない】本の差は何冊ですか。',
        diff + ' 冊', [(mx + mn) + ' 冊', mx + ' 冊', (diff / step) + ' 冊'],
        'いちばん多いのが ' + mx + ' 冊 － いちばん少ないのが ' + mn + ' 冊 ＝ ' + diff + ' 冊。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T06 計算四種圖書總數（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      var sum = b.vals.reduce(function (a, c) { return a + c; }, 0);
      return H.mkQ(1, '下のグラフから、この4種類の本は【合計で】何冊ありますか。',
        sum + ' 冊', [(sum - b.vals[0]) + ' 冊', (sum + step) + ' 冊', (sum / step) + ' 冊'],
        '合計 ＝ ' + b.vals.join(' ＋ ') + ' ＝ ' + sum + ' 冊。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T07 四捨五入至十位（為一格代表 10 作歸納）
      var n = H.pick([124, 136, 247, 353, 468, 572]);
      var ans = Math.round(n / 10) * 10;
      return H.mkQ(1, '「1目盛りが 10」の棒グラフを作る前に、データ「' + n + '」を四捨五入して【十の位】までのがい数にすると、いくつになりますか。',
        String(ans), [String(ans + 10), String(ans - 10), String(Math.round(n / 100) * 100)],
        '一の位の数字を見て、十の位までのがい数にします：' + n + ' ≈ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 四捨五入至百位（為一格代表 100 作歸納）
      var n = H.pick([348, 352, 629, 764, 845, 951]);
      var ans = Math.round(n / 100) * 100;
      return H.mkQ(1, '「1目盛りが 100」の棒グラフを作る前に、データ「' + n + '」を四捨五入して【百の位】までのがい数にすると、いくつになりますか。',
        String(ans), [String(ans === Math.floor(n / 100) * 100 ? ans + 100 : ans - 100), String(Math.round(n / 10) * 10), String(ans + 200)],
        '十の位の数字を見ます（5以上は切り上げ、5未満は切り捨て）：' + n + ' ≈ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 某數據佔多少格（一格代表 50 或 100）
      var step = H.pick([50, 100]), grids = H.ri(4, 9), val = step * grids;
      return H.mkQ(1, '「1目盛りが ' + step + ' 人」の棒グラフで、 ' + val + ' 人を表すには、棒を何目もりの高さにかけばよいですか？',
        grids + ' マス', [(grids * 2) + ' マス', (grids + 1) + ' マス', (val / 10) + ' マス'],
        val + ' ÷ ' + step + ' ＝ ' + grids + ' マス分です。', { mode: 'fill' });
    },
    function () { // T10 兩指定類別合共（SVG）
      var b = genBigBar(50);
      var sum = b.vals[0] + b.vals[2];
      return H.mkQ(1, '下のグラフから、「' + b.cats[0] + '」と「' + b.cats[2] + '」は合計で何冊ありますか。',
        sum + ' 冊', [Math.abs(b.vals[0] - b.vals[2]) + ' 冊', (sum + 50) + ' 冊', (b.vals[1] + b.vals[3]) + ' 冊'],
        b.vals[0] + ' ＋ ' + b.vals[2] + ' ＝ ' + sum + ' 冊。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T11 選擇合適的縱軸單位（一格代表 10 / 50 / 100）
      return H.mkQ(1, '4つの統計データがそれぞれ 280、420、590、710 で、棒グラフのたての軸が 8 目盛り分しかないとき、どの目盛りの取り方がいちばん適切ですか。',
        '1目盛りが 100', ['1目盛りが 10', '1目盛りが 20', '1目盛りが 50'],
        'いちばん大きいデータが 710 なので、8 目盛りで少なくとも 800 まで表せる必要があります：8 × 100 ＝ 800（1目盛りが 50 だと最大 400 までしか表せず、かききれません！）。', { mode: 'mc' });
    },
    function () { // T12 棒形圖倍數比較（甲是乙的幾倍，SVG）
      var cats = ['月曜日', '火曜日', '水曜日', '木曜日'];
      var vals = [100, 300, 200, 400];
      return H.mkQ(1, '下の見学者数の棒グラフから、木曜日の見学者数は月曜日の何倍ですか。',
        '4倍', ['3倍', '2倍', '300 倍'],
        '木曜日 400 人 ÷ 月曜日 100 人 ＝ 4 倍。',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 500, 100, '人数') });
    },
    function () { // T13 [陷阱] 半格讀數（一格代表 50 → 半格 ＝ 25；一格代表 100 → 半格 ＝ 50！SVG）
      var cats = ['アップル', 'オレンジ', 'ナシ', 'ブドウ'];
      var vals = [150, 250, 200, 350];
      var idx = H.pick([0, 1, 3]);
      return H.mkQ(2, '下のグラフ（たての軸の1目盛りが 100 個）で、売れた「' + cats[idx] + '」の棒が2本の横線のちょうど真ん中（半目盛り）にあります。これは何個を表していますか。',
        vals[idx] + ' 一つ', [(vals[idx] - 45) + ' 一つ', (vals[idx] + 50) + ' 一つ', (vals[idx] - 50) + ' 一つ'],
        '1目盛りが 100 個を表すので、「半目盛り」は 50 個を表します（5 個ではありません！）、' + cats[idx] + 'は ' + vals[idx] + ' 一つ。',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 400, 100, '個数'), trap: '大きな目盛りの半目盛りを 5 や 0.5 と読みまちがえる' });
    },
    function () { // T14 [陷阱] 湊整至最接近的五十（一格代表 50 之四捨五入！）
      var pack = H.pick([
        [178, '200', '150', '180', '100'],
        [223, '200', '250', '220', '300'],
        [336, '350', '300', '340', '400'],
        [462, '450', '500', '460', '400']
      ]);
      return H.mkQ(2, '「1目盛りが 50」の棒グラフを作るとき、データ「' + pack[0] + '」をいちばん近い【50 の倍数】に丸めると、いくつとしてかけばよいですか。',
        pack[1], [pack[2], pack[3], pack[4]],
        '数 ' + pack[0] + ' とその前後の 50 の倍数との差をくらべると、いちばん近いのは ' + pack[1] + '。',
        { mode: 'mc', trap: '50 の倍数に丸める（十の位・百の位ではない）' });
    },
    function () { // T15 [陷阱] 四捨五入「連續進位」陷阱（如 296 取十位 ＝ 300！）
      var n = H.pick([296, 398, 495, 597]);
      var ans = Math.round(n / 10) * 10;
      return H.mkQ(2, 'データ「' + n + '」を四捨五入して【十の位】までのがい数にすると、いくつになりますか。（連続のくり上がりに注意！）',
        String(ans), [String(ans - 10), String(ans - 100), String(ans + 10)],
        '一の位が 5 以上なので十の位に 1 くり上がり、十の位は 9 ＋ 1 ＝ 10 となってさらに百の位に 1 くり上がって ' + ans + '！',
        { mode: 'fill', trap: '9 があるときの四捨五入の連続くり上がり' });
    },
    function () { // T16 [陷阱] 橫向棒形圖／縱軸數值問「佔總數幾分之幾（約至最簡）」（SVG）
      var cats = ['ミニバス', 'バス', '電車', '歩き'];
      var vals = [50, 150, 200, 100]; // 總數 = 500
      return H.mkQ(2, '下のグラフは児童の通学手段の棒グラフです。「地下鉄（MTR）」を利用する児童は、アンケートに答えた全体の何分のいくつですか。（いちばん簡単な分数に約分しましょう）',
        '2/5', ['1/2', '3/10', '2/3'],
        '合計人数 ＝ 50 ＋ 150 ＋ 200 ＋ 100 ＝ 500 人；地下鉄（MTR）は 200 人なので、200/500 ＝ 2/5 になります。',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 250, 50, '人数'), trap: 'グラフを読んだあと、合計人数を求めて約分するのを忘れる' });
    },
    function () { // T17 [陷阱] 已知四項總數與圖中三項，反推漏畫的第四項（SVG）
      var cats = ['A 組', 'B 組', 'C 組'];
      var v = [H.pick([100, 150]), H.pick([200, 250]), H.pick([150, 200])];
      var dVal = H.pick([100, 150, 200]);
      var tot = v[0] + v[1] + v[2] + dVal;
      return H.mkQ(2, '下のグラフは4年生 A、B、C の3クラスの募金額を表しています。4年生の A、B、C、D の4クラス合計で ' + tot + ' 円集まりました。グラフにかき忘れた D 組の募金額は何円ですか。',
        dVal + ' ユアン', [(tot - v[0] - v[1]) + ' ユアン', (dVal + 50) + ' ユアン', (v[0] + v[1] + v[2]) + ' ユアン'],
        'A、B、C の3クラスの合計 ＝ ' + v.join(' ＋ ') + ' ＝ ' + (v[0] + v[1] + v[2]) + ' 円；D 組 ＝ ' + tot + ' － ' + (v[0] + v[1] + v[2]) + ' ＝ ' + dVal + ' 円です。',
        { mode: 'fill', svg: H.SVG4.barBig(cats, v, 300, 50, '金額(円)'), trap: 'かき忘れた棒の数値を逆算する' });
    },
    function () { // T18 [陷阱] 問「少於某數的項目合共多少」（條件篩選，SVG）
      var cats = ['1月', '2月', '3 月', '4 月'];
      var vals = [150, 300, 200, 350];
      return H.mkQ(2, '下のグラフから、販売数が【250 個より少ない】月の合計は何個売れましたか。',
        '350 個', ['650 個', '1000 個', '200 個'],
        '250 個より少ないのは 1 月（150）と 3 月（200）なので、合計は 150 ＋ 200 ＝ 350 個です。',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 400, 100, '個数'), trap: '条件にあう月だけを選んでたす' });
    },
    function () { // T19 [高階] 棒形圖結合單價求總營業額（列式應用題，SVG）
      var cats = ['チョコレート', 'イチゴ', '抹茶', 'バニラ'];
      var vals = [200, 150, 100, 250]; // 總數 700
      var price = H.pick([8, 12, 15]), tot = 700 * price;
      return H.mkQ(3, '（式を立てる文章題）下のグラフは、スイーツ店で1週間に売れた4種類のアイスクリームのカップ数です。どのアイスクリームも1カップ ' + price + ' 円です。このスイーツ店の今週のアイスクリームの売り上げは合計何円ですか。',
        tot.toLocaleString('en-US') + ' ユアン',
        [(250 * price).toLocaleString('en-US') + ' ユアン', (700 + price) + ' ユアン', ((700 - 100) * price).toLocaleString('en-US') + ' ユアン'],
        '合計カップ数 ＝ 200 ＋ 150 ＋ 100 ＋ 250 ＝ 700 カップ；合計売り上げ ＝ 700 × ' + price + ' ＝ ' + tot.toLocaleString('en-US') + ' 円です。',
        { mode: 'word', svg: H.SVG4.barBig(cats, vals, 300, 50, 'カップ数'), trap: '大きな数の棒グラフを読み取って単価をかける' });
    },
    function () { // T20 [高階] 四捨五入誤差分析（原數可能的最大與最小值）
      var r = H.pick([300, 400, 500, 600]);
      var maxOrig = r + 49, minOrig = r - 50;
      return H.mkQ(3, '（チャレンジ問題）ある学校の見学者数を四捨五入して【百の位】までのがい数にしたところ、棒グラフでは ' + r + ' 人とかかれました。もとの実際の見学者数は、それぞれ「いちばん多い場合」と「いちばん少ない場合」で何人ですか。',
        'いちばん多いのが ' + maxOrig + ' 人、いちばん少ない場合は ' + minOrig + ' 人',
        ['いちばん多いのが ' + (r + 50) + ' 人、いちばん少ない場合は ' + (r - 50) + ' 人',
         'いちばん多いのが ' + (r + 40) + ' 人、いちばん少ない場合は ' + (r - 40) + ' 人',
         'いちばん多いのが ' + (r + 49) + ' 人、いちばん少ない場合は ' + (r - 49) + ' 人'],
        '百の位までのがい数にするときは十の位を見ます：いちばん小さい数は ' + minOrig + '（十の位が 5 でくり上がって ' + r + 'になります）；いちばん大きい数は ' + maxOrig + '（十の位が 4 で切り捨てられて ' + r + 'になります；✕ ' + (r + 50) + '！）。',
        { mode: 'mc', trap: '四捨五入から元の数の範囲を逆算する（+49 / -50）' });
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
  B["P4"] = B["P4"] || {};
  var ADDON = {"MATH-P4-01-MUL2D":[[1,"64 × 48 = ?","3072",[],"64 × 8 = 512、64 × 40 = 2560、512 + 2560 = 3072。 ｜ 採点ポイント：答えが正しければ正解。","fill","2けた×2けたのかけ算のくり上がり",null],[1,"70 × 136 = ?","9520",[],"まず 7 × 136 = 952 を計算し、末尾に 0 を 1 個つけて 9520 になります。 ｜ 採点ポイント：末尾の 0 を忘れると 0 点。","fill","何十×3けたの末尾の0のつけ忘れ",null],[2,"かけ算の工夫を使って空らんをうめましょう：32 × 125 = ( ___ ) × ( 8 × 125 ) = ______","4、4000",[],"32 を 4 × 8 に分け、先に 8 × 125 = 1000 を計算してから 4 をかけると 4000 になります。 ｜ 採点ポイント：各空らん 1 点。","fill","結合法則を使って1000を作る計算の工夫",null],[1,"けんたさんは毎月 45 円ずつ貯金しています。1 年分の貯金をすべて使ってちょうどラジコンカーを 1 台買いました。このラジコンカーの値段はいくらですか。","540 円",[],"1 年は 12 か月です。\nラジコンカーの値段：45 × 12 = 540（円）\n答え：このラジコンカーの値段は 540 円です。 ｜ 採点ポイント：式・答え・単位をそろえて書くこと。","word","かくされた数量：1年＝12か月",null],[1,"24 時間営業のコンビニエンスストアの平均売上は 1 時間あたり 265 円です。このコンビニエンスストアの「半日」の売上は合計いくらですか。","3180 円",[],"1 日は 24 時間なので、半日は 12 時間です。\n半日の売上：265 × 12 = 3180（円）\n答え：半日の売上は合計 3180 円です。 ｜ 採点ポイント：「半日」を見落として 24 をかけると全問 0 点。","word","かくされた数量：半日＝12時間",null],[1,"カフェの店員の時給は 55 円で、1 日に 8 時間働きます。この店員が先月 22 日間働いたとすると、給料は合計いくらになりますか。","9680 円",[],"合計の給料：55 × 8 × 22 = 440 × 22 = 9680（円）\n答え：給料は合計 9680 円です。 ｜ 採点ポイント：正しい式が立てられていれば加点。","word","3つの数の連続かけ算による給料計算",null],[1,"牛乳は 1 箱に 25 パック入っており、1 パックの内容量は 236 mL です。4 箱分の牛乳は全部で何 mL ですか。","23600 mL",[],"牛乳の合計：236 × 25 × 4 = 236 × 100 = 23600（mL）\n答え：4 箱分の牛乳は全部で 23600 mL です。 ｜ 採点ポイント：式が正しければ加点。先に 25 × 4 = 100 を計算するとミスを防げます。","word","3つの数のかけ算（25×4＝100の工夫）",null]],"MATH-P4-02-DIV2D":[[1,"756 ÷ 28 = ?","27",[],"28 × 20 = 560、756 - 560 = 196、196 ÷ 28 = 7 なので、商は 27 です。 ｜ 採点ポイント：答えが正しければ正解。","fill","2けたの数でわるわり算（わり切れる）",null],[1,"943 ÷ 26 = ?（商とあまりを求めましょう）","36 あまり 7",[],"26 × 36 = 936、943 - 936 = 7 なので、36 あまり 7 です。 ｜ 採点ポイント：商とあまりの両方が合って正解。","fill","2けたの数でわるわり算（あまりあり）",null],[1,"689 ÷ 34 = ?（商とあまりを求めましょう）","20 あまり 9",[],"34 × 20 = 680 で、あまりは 9 です。十の位に商 2 を立てたあと、一の位の 9 は 34 でわれないため 0 を立てて、20 あまり 9 になります。 ｜ 採点ポイント：商の一の位の 0 を落として「2 あまり 9」と書くと 0 点。","fill","3けた÷2けたで商の一の位に0を立てる",null],[2,"お母さんは 50 円札を 4 枚持って、1 枚 18 円のタオルを買います。タオルは「最大で」何枚買えますか。（式・計算・答えを書きましょう）","11 枚",[],"買える最大枚数：50 × 4 ÷ 18 = 200 ÷ 18 = 11（枚）あまり 2（円）\n残りの 2 円ではもう 1 枚買えません。\n答え：最大で 11 枚買えます。 ｜ 採点ポイント：切り捨てて 11 枚が正解。切り上げて 12 枚と答えると減点。","word","あまりの処理：切り捨て（最大何枚）と合計金額（50円×4枚）",null],[3,"490 を「最も大きい 2 けたの偶数」でわると、商は ______ になります。","5",[],"最も大きい 2 けたの数は 99（奇数）なので、最も大きい 2 けたの偶数は 98 です。490 ÷ 98 = 5。 ｜ 採点ポイント：99 や 90 でわると 0 点。","fill","かくされた条件：最大の2けたの偶数＝98",null]],"MATH-P4-05-DISTRIB":[[1,"520 - 864 ÷ 18 = ?","472",[],"先にわり算を計算します：864 ÷ 18 = 48。次にひき算：520 - 48 = 472。 ｜ 採点ポイント：答えが正しければ正解。","fill","計算のきまり：わり算を先に、ひき算を後に",null],[1,"315 - 216 ÷ (12 × 3) = ?","309",[],"まずかっこ内を計算：12 × 3 = 36。次にわり算：216 ÷ 36 = 6。最後に 315 - 6 = 309。 ｜ 採点ポイント：かっこを無視して 216 ÷ 12 × 3 = 54 と計算すると 0 点。","fill","かっこを含む乗除と加減の計算順序",null],[1,"175 + (14 × 9 ÷ 21) - 46 = ?","135",[],"かっこ内：14 × 9 = 126、126 ÷ 21 = 6。続いて 175 + 6 - 46 = 135。 ｜ 採点ポイント：答えが正しければ正解。","fill","かっこ内の乗除を先に行う四則混合計算",null],[2,"マンゴーは 1 箱に 16 個、キウイは 1 箱に 28 個入っています。おばさんはマンゴー 1 箱とキウイ 2 箱を 4 つの家庭に等しく分けました。1 つの家庭がもらえる果物は何個ですか。（かっこを使った 1 つの式で答えましょう）","18 個",[],"1 つの家庭がもらえる数：(16 + 28 × 2) ÷ 4 = (16 + 56) ÷ 4 = 72 ÷ 4 = 18（個）\n答え：1 つの家庭がもらえる果物は 18 個です。 ｜ 採点ポイント：かっこを省いて 16 + 28 × 2 ÷ 4 と書くと式が誤りとなり 0 点。","word","かっこを使った総合式・合わせてから等分",null],[2,"ランチ弁当の定価は 1 個 38 円で、さくらさんの所持金はちょうど 3 個買える金額です。今日、弁当は特売で 1 個 29 円になっています。さくらさんが 2 個買うと、残りは ______ 円になります。","56",[],"さくらさんの所持金：38 × 3 = 114 円。特売の弁当 2 個の代金：29 × 2 = 58 円。残り：114 - 58 = 56 円。 ｜ 採点ポイント：答えが正しければ正解。","fill","定価から所持金を求め、特売購入後の残金を計算",null],[2,"弟は 320 粒入りのフルーツキャンディを 1 缶持っています。264 粒食べたあと、残りのキャンディをちょうど 2 週間で食べきりました。この 2 週間で、弟は 1 日平均 ______ 粒食べました。","4",[],"2 週間は 14 日間です。残りのキャンディ：320 - 264 = 56 粒。1 日平均：56 ÷ 14 = 4 粒。 ｜ 採点ポイント：2 や 7 でわると 0 点。","fill","残りを求めてから2週間（14日）でわる",null],[3,"2008 年はうるう年です。「2008 年、2012 年、2016 年、2020 年、2024 年」の 5 年間は合計で ______ 日あります。","1830",[],"これら 5 つの年はすべて 4 の倍数（すべてうるう年）なので、毎年 366 日あります。合計：366 × 5 = 1830 日。 ｜ 採点ポイント：平年の 365 日で計算して 365 × 5 = 1825 日とすると 0 点。","fill","連続する5つのうるう年の合計日数のひっかけ",null],[1,"百科事典セットは定価 420 元ですが、ブックフェアの割引価格は 355 元です。兄と弟がお金を出し合って割引価格で 1 セットを等分して買うと、1 人あたりの負担は ______ 元 ______ 角です。（1 元＝10 角）","177、5",[],"定価 420 元は不要な情報です。355 ÷ 2 = 177.5 元、つまり 177 元 5 角になります。 ｜ 採点ポイント：両方合って正解。0.5 元を 50 角と書くと 0 点。","fill","不要な情報（定価）の除外と元・角の換算",null],[2,"チンゲンサイは 1 kg あたり 16 円で、白菜の 1 kg あたりの値段はチンゲンサイの半分です。お母さんはチンゲンサイと白菜を「それぞれ 2 kg ずつ」買いました。代金は合計いくらですか。","48 円",[],"白菜 1 kg の値段：16 ÷ 2 = 8 円。合計代金：(16 + 16 ÷ 2) × 2 = 24 × 2 = 48（円）\n答え：代金は合計 48 円です。 ｜ 採点ポイント：「それぞれ 2 kg ずつ」を見落として 1 kg 分の 24 円と答えると 0 点。","word","それぞれ2kg購入＋単価半分の2段階計算",null]],"MATH-P4-03-FACTORS":[[1,"次のうち、3 でわり切れる数はどれですか。（当てはまる記号をすべて答えましょう。完答のみ正解）\nA. 1245   B. 2468   C. 5070   D. 6214","A、C",[],"各位の数の和を調べます。A: 1+2+4+5=12（わり切れる）、B: 2+4+6+8=20（不可）、C: 5+0+7+0=12（わり切れる）、D: 6+2+1+4=13（不可）。 ｜ 採点ポイント：完答のみ正解。","fill","3の倍数の見分け方（各位の和が3の倍数）・完答条件",null],[1,"(a) 782 に少なくとも ______ をたすと、5 でわり切れるようになります。(b) 3067 から少なくとも ______ をひくと、10 でわり切れるようになります。","(a) 3；(b) 7",[],"(a) 一の位の 2 に 3 をたすと 5（785）になり 5 でわり切れます。(b) 一の位から 7 をひくと 0（3060）になり 10 でわり切れます。 ｜ 採点ポイント：各空らん 1 点。","fill","5や10でわり切れるための最小の加減数",null],[2,"「5 でわり切れる」最も小さい 4 けたの奇数を書きましょう：______","1005",[],"5 でわり切れる数の一の位は 0 または 5 です。奇数なので一の位は 5 に決まります。最も小さい 4 けたの数にするため、千の位を 1、百・十の位を 0 にして 1005 になります。 ｜ 採点ポイント：1000（偶数）や 1025 と書くと 0 点。","fill","5でわり切れる最小の4けたの奇数",null],[2,"3 けたの数「★52」が 3 でわり切れるとき、★ に入る最も大きい数字は ______ です。","8",[],"各位の和 ★ + 5 + 2 = ★ + 7 が 3 の倍数になる必要があります。★ は 2、5、8 のいずれかで、最も大きいのは 8 です（852 ÷ 3 = 284）。 ｜ 採点ポイント：最大ではない 2 や 5 と答えると 0 点。","fill","3でわり切れる3けたの数の虫食い最大値",null],[3,"4 けたの数「2 □ 4 △」が 2 でも 3 でもわり切れるように、最も大きい 4 けたの数を作ります：2 ______ 4 ______","2946",[],"数を最も大きくするため、まず百の位の □ を最大の 9 にします。すると各位の和は 2 + 9 + 4 + △ = 15 + △ になります。2（偶数）でも 3 でもわり切れるには、△ が偶数で 15 + △ が 3 の倍数である必要があるため、△ は 0 または 6 です。最大の 6 を選んで 2946 になります。 ｜ 採点ポイント：2848（3 でわり切れない）や 2940（最大ではない）は 0 点。","fill","2と3の両方でわり切れる最大の4けたの数",null],[2,"3 でわり切れる最も大きい 2 けたの数と、最も小さい 2 けたの数の差は ______ です。","87",[],"3 でわり切れる最も大きい 2 けたの数は 99、最も小さい 2 けたの数は 12 です。差は 99 - 12 = 87 です。 ｜ 採点ポイント：最小の 2 けたの数を 3 と誤認して 99 - 3 = 96 とすると 0 点。","fill","3でわり切れる最大・最小の2けたの数の差",null],[1,"24 の約数をすべて書きましょう（完答のみ正解）：______","1、2、3、4、6、8、12、24",[],"かけ算のペアで調べます：1×24、2×12、3×8、4×6 の計 8 個の約数があります。 ｜ 採点ポイント：1 や 24 を含め、1 つでも抜けると 0 点。","fill","約数の全列挙（1とその数自身の抜け漏れ防止）",null],[1,"ある数の 7 番目の倍数が 63 です。この数の約数のうち、最も小さいものは ______、最も大きいものは ______ です。","1、9",[],"もとの数は 63 ÷ 7 = 9 です。どんな正の整数でも、最小の約数は必ず 1、最大の約数はその数自身（9）になります。 ｜ 採点ポイント：各空らん 1 点。","fill","k番目の倍数からもとの数と最小・最大の約数を求める",null],[1,"10 から 25 までの素数をすべて書きましょう（完答のみ正解）：______","11、13、17、19、23",[],"順に確認すると、11、13、17、19、23 は約数が 1 とその数自身の 2 個だけです。15 = 3×5、21 = 3×7 は合成数です。 ｜ 採点ポイント：完答のみ正解。21 を素数と誤りやすいので注意。","fill","指定範囲の素数の列挙（15・21などの誤認防止）",null],[2,"P が素数であるとき、次の説明のうち「正しくない」ものはどれですか。","P は必ず奇数である",["P の約数は 2 個だけである","1 は P の約数である","P の 2 倍は合成数である"],"2 は素数ですが偶数なので、「P は必ず奇数である」は正しくありません。ほかの 3 つはすべて正しいです。 ｜ 採点ポイント：「P は必ず奇数である」を選べば正解。","mc","2は唯一の偶数の素数（素数は必ず奇数という誤解）",null],[1,"任意の 2 つの素数をかけ合わせた積は、必ずどんな数になりますか。","合成数",["素数","偶数","奇数"],"2 つの素数を p、q とすると、積 p×q には少なくとも 1、p、q、p×q（p=q の場合も 1、p、p² の 3 個）の約数があるため、必ず合成数になります。 ｜ 採点ポイント：「合成数」を選べば正解。","mc","2つの素数の積は必ず合成数",null]],"MATH-P4-04-HCFLCM":[[1,"約数をすべて書き出して、18 と 24 の最大公約数を求めましょう：\n(a) 18 のすべての約数：______；(b) 24 のすべての約数：______；(c) 18 と 24 の最大公約数は ______ です。","(a) 1, 2, 3, 6, 9, 18；(b) 1, 2, 3, 4, 6, 8, 12, 24；(c) 6",[],"公約数は 1、2、3、6 なので、最大公約数は 6 です。 ｜ 採点ポイント：(a)、(b) はそれぞれ完答で加点。","fill","列挙法による最大公約数の求め方",null],[1,"すだれ算（連除法）を使って、24 と 36 の最大公約数を求めましょう：______","12",[],"24 と 36 を 2 でわると 12、18。もう一度 2 でわると 6、9。さらに 3 でわると 2、3（互いに素）になります。最大公約数 = 2 × 2 × 3 = 12。 ｜ 採点ポイント：答えが正しければ正解。最後の公約数 3 でわり忘れて 4 と答えるミスに注意。","fill","すだれ算（連除法）による最大公約数",null],[1,"12 と 18 の最小公倍数を求めましょう：______","36",[],"12 と 18 の最大公約数は 6 で、商は 2 と 3 になるため、最小公倍数 = 6 × 2 × 3 = 36 です。 ｜ 採点ポイント：答えが正しければ正解。","fill","すだれ算による最小公倍数",null],[1,"45 は 9 の倍数です。このとき、(a) 9 と 45 の最大公約数は ______、(b) 9 と 45 の最小公倍数は ______ です。","(a) 9；(b) 45",[],"大きい数が小さい数の倍数のとき、最大公約数は小さい数（9）、最小公倍数は大きい数（45）になります。 ｜ 採点ポイント：各空らん 1 点。","fill","倍数関係にある2数の最大公約数と最小公倍数の即答",null],[1,"(a) 8 と 9 の最大公約数は ______ です。(b) 8 と 9 の最小公倍数は ______ です。","(a) 1；(b) 72",[],"連続する 2 つの整数（8 と 9）は互いに素なので、最大公約数は 1、最小公倍数は 2 数の積 8 × 9 = 72 になります。 ｜ 採点ポイント：各空らん 1 点。最大公約数を 0 と誤答しやすいので注意。","fill","互いに素な2数の最大公約数＝1と最小公倍数＝積",null],[1,"14 と 9 の 1 番目の公倍数（最小公倍数）は 126 です。3 番目の公倍数は ______ です。","378",[],"公倍数はすべて最小公倍数の倍数なので、3 番目の公倍数は 126 × 3 = 378 です。 ｜ 採点ポイント：答えが正しければ正解。","fill","最小公倍数からk番目の公倍数を求める",null],[2,"A 系統のバスは 12 分おき、B 系統のバスは 15 分おきに発車します。午前 8 時ちょうどに同時に発車したあと、次に同時に発車するのは午前 ______ 時 ______ 分です。","9 時ちょうど（9 時 0 分）",[],"12 と 15 の最小公倍数は 60 分（1 時間）です。午前 8 時の 1 時間後は午前 9 時ちょうどです。 ｜ 採点ポイント：答えが正しければ正解。","fill","最小公倍数の文章題：バスの同時発車",null],[2,"先生は鉛筆を 30 本、消しゴムを 45 個持っています。これらをあまりが出ないようにすべて使って、同じ内容のプレゼントセットを作るとき、最大で ______ セット作れます。","15",[],"作れる最大のセット数は 30 と 45 の最大公約数である 15 セットです（1 セットに鉛筆 2 本と消しゴム 3 個）。 ｜ 採点ポイント：最小公倍数と混同して 90 と答えると 0 点。","fill","最大公約数の文章題：等分できる最大セット数",null],[3,"2 つの数の最大公約数が 6、最小公倍数が 36 です。一方の数が 12 のとき、もう一方の数は ______ です。","18",[],"「2 つの数の積 ＝ 最大公約数 × 最小公倍数」の性質を使うと、6 × 36 = 216 なので、もう一方の数は 216 ÷ 12 = 18 です。確かめ：12 と 18 の最大公約数は 6、最小公倍数は 36。 ｜ 採点ポイント：答えが正しければ正解。","fill","最大公約数と最小公倍数からもう一方の数を逆算",null]],"MATH-P4-06-IMPROPER":[[1,"次の分数のうち、仮分数では「ない」ものはどれですか。","7/8",["8/8","19/7","15/6"],"仮分数は分子が分母より大きいか、または等しい分数です（8/8 も仮分数）。7/8 だけは分子が分母より小さいため真分数です。 ｜ 採点ポイント：「7/8」を選べば正解。8/8 を仮分数ではないと誤解しやすいので注意。","mc","分子と分母が等しい分数（8/8）も仮分数",null],[1,"帯分数 12と5/8 を仮分数になおしましょう：______","101/8",[],"分子は 12 × 8 + 5 = 96 + 5 = 101、分母はそのまま 8 なので、101/8 になります。 ｜ 採点ポイント：答えが正しければ正解。","fill","帯分数から仮分数への変換",null],[1,"42/8 を、最も簡単な帯分数になおしましょう：______","5と1/4",[],"42 ÷ 8 = 5 あまり 2 なので 5と2/8 になり、分母と分子を 2 で約分すると 5と1/4 になります。 ｜ 採点ポイント：約分せずに 5と2/8 のまま書くと減点または 0 点。","fill","仮分数から帯分数への変換と約分",null],[1,"大きさを比べて、「>」「<」「=」を入れましょう：(a) 6 ___ 48/8；(b) 13/13 ___ 5/6。","(a) =；(b) >",[],"(a) 48 ÷ 8 = 6 なので等しいです。(b) 13/13 = 1 なので、真分数 5/6 より大きいです。 ｜ 採点ポイント：各空らん 1 点。","fill","整数と仮分数の等しさの判断",null],[3,"7/8、9/10、5/6 を大きい順に並べましょう（完答のみ正解）：______ > ______ > ______","9/10 > 7/8 > 5/6",[],"3 つの分数はいずれも 1 まであと 1 つ分です。9/10 は 1 まで 1/10（最小）、7/8 は 1/8、5/6 は 1/6（最大）なので、1 に近いほど大きく、9/10 > 7/8 > 5/6 になります。 ｜ 採点ポイント：完答のみ正解。1 との差で比べる応用問題。","fill","1との差を使った異分母分数の大小比較",null]],"MATH-P4-07-EQUIV":[[1,"かっこにあてはまる数を書きましょう：(a) 5/9 = ( ___ )/18 = ( ___ )/54；(b) 7 = ( ___ )/4。","(a) 10、30；(b) 28",[],"(a) 分母と分子に 2 をかけて 10/18、6 をかけて 30/54 になります。(b) 7 × 4 = 28 なので 28/4 です。 ｜ 採点ポイント：各空らん 1 点。","fill","等しい分数の連続作成・整数を仮分数にする",null],[1,"36/48 を最も簡単な分数に約分しましょう：______","3/4",[],"36 と 48 の最大公約数は 12 です。分母と分子を 12 でわると 3/4 になります。 ｜ 採点ポイント：6/8 や 9/12 など約分が不十分な場合は不正解。","fill","最も簡単な分数（既約分数）への約分",null],[2,"0.28、1.105、1と2/10 を大きい順に並べましょう（完答のみ正解）：______ > ______ > ______","1と2/10 > 1.105 > 0.28",[],"1と2/10 を小数になおすと 1.2（つまり 1.200）です。小数第一位を比べると 1.200 > 1.105 > 0.28 になります。 ｜ 採点ポイント：完答のみ正解。けた数の多い 1.105 の方が大きいと誤答しやすいので注意。","fill","分数と小数が混ざった大小比較・完答条件",null],[2,"今年の 2 月は 28 日間あり、そのうち 1/4 が休日で、残りの日はすべて登校日です。今年の 2 月の登校日は ______ 日です。","21",[],"休日の日数：28 ÷ 4 = 7 日。登校日：28 - 7 = 21 日（または登校日は 3/4 なので 28 ÷ 4 × 3 = 21 日）。 ｜ 採点ポイント：休日の 7 日をそのまま答えると 0 点。","fill","休日の割合1/4から登校日数を求める",null],[3,"右の図は 3×3 の正方形のマス目（同じ大きさの小マスが全部で 9 個）で、そのうち完全な小マス 3 個と、対角線で分けた半分のマス 2 個に色がついています。色のついた部分は全体の何分のいくつですか。","4/9",[],"半分のマス 2 個を合わせると完全な小マス 1 個分になります。色のついた部分は 3 + 1 = 4 マス分なので、全体の 4/9 です。 ｜ 採点ポイント：半分のマスを 1 マスとして数え 5/9 とすると 0 点。","fill","マス目と対角線半マスを合わせて分数で表す",{"kind":"fraction_grid_diagonal","size":3,"fullCells":3,"halfCells":2}],[1,"4/7 = 8/14 = y/21 のとき、y = ______ です。","12",[],"分母が 7 から 3 倍の 21 になっているので、分子の 4 も 3 倍して y = 12 になります。 ｜ 採点ポイント：答えが正しければ正解。","fill","等しい分数から文字yの値を求める",null]],"MATH-P4-08-FRACMIX":[[1,"7/16 + 13/16 = ?（答えは最も簡単な帯分数に約分しましょう）","1と1/4",[],"7/16 + 13/16 = 20/16 = 1と4/16 = 1と1/4。 ｜ 採点ポイント：20/16 や 1と4/16 のまま（約分忘れ）は減点。","fill","同分母分数のたし算（帯分数化と約分）",null],[1,"5と5/9 + 4と7/9 = ?（答えは最も簡単な帯分数に約分しましょう）","10と1/3",[],"整数部分は 5 + 4 = 9、分数部分は 5/9 + 7/9 = 12/9 = 1と3/9 = 1と1/3。合わせて 9 + 1と1/3 = 10と1/3 です。 ｜ 採点ポイント：9と12/9 や 10と3/9 のままは減点。","fill","帯分数のたし算のくり上がりと約分",null],[1,"8 - 2と3/10 = ?","5と7/10",[],"8 を 7と10/10 になおします。7 - 2 = 5、10/10 - 3/10 = 7/10 なので、5と7/10 です。 ｜ 採点ポイント：くり下げを忘れて 6と3/10 と書く誤答に注意（0 点）。","fill","整数－帯分数のくり下げ計算",null],[1,"3と5/14 + 9/14 - 6/14 = ?（答えは最も簡単な分数に約分しましょう）","3と4/7",[],"分数部分：5/14 + 9/14 - 6/14 = 8/14 = 4/7。整数部分の 3 を合わせて 3と4/7 です。 ｜ 採点ポイント：約分せず 3と8/14 と書くと減点。","fill","同分母分数の加減混合と約分",null],[2,"6と1/12 - 2と7/12 = ?（答えは最も簡単な帯分数に約分しましょう）","3と1/2",[],"1/12 から 7/12 はひけないので、6 から 1 をくり下げて 5と13/12 にします。5 - 2 = 3、13/12 - 7/12 = 6/12 = 1/2 で、3と1/2 になります。 ｜ 採点ポイント：約分せず 3と6/12 と書くと減点。","fill","帯分数のくり下がりひき算と約分",null],[1,"妹の体重は 34と3/8 kg、姉の体重は 41と3/8 kg です。2 人の体重の合計は何 kg ですか。（最も簡単な分数で答えましょう）","75と3/4 kg",[],"合計体重：34と3/8 + 41と3/8 = 75と6/8 = 75と3/4（kg）\n答え：2 人の体重の合計は 75と3/4 kg です。 ｜ 採点ポイント：約分していない 75と6/8 は減点。","word","同分母帯分数のたし算の文章題",null],[2,"緑色のリボンは長さ 5と3/10 m で、オレンジ色のリボンは緑色のリボンより 3と7/10 m 短いです。この 2 本のリボンの長さは合計何 m ですか。（式を書いて計算し、最も簡単な分数で答えましょう）","6と9/10 m",[],"オレンジ色のリボンの長さ：5と3/10 - 3と7/10 = 1と6/10（m）\n2 本の合計：5と3/10 + 1と6/10 = 6と9/10（m）\n答え：2 本のリボンの長さは合計 6と9/10 m です。 ｜ 採点ポイント：オレンジ色の長さだけを求めて終えてしまうミスに注意。","word","2段階の帯分数の加減で合計の長さを求める",null],[2,"工事チームが全長 40 m の道路を補修しています。午前中に 18と5/8 m、午後に 19と7/8 m を補修しました。まだ終わっていない部分は残り何 m ですか。（最も簡単な分数で答えましょう）","1と1/2 m",[],"残りの部分：40 - (18と5/8 + 19と7/8) = 40 - 38と4/8 = 1と4/8 = 1と1/2（m）\n答え：まだ終わっていない部分は残り 1と1/2 m です。 ｜ 採点ポイント：約分せず 1と4/8 と書くと減点。","word","整数から2つの帯分数の和をひく計算と約分",null]],"MATH-P4-09-DEC1":[[1,"大きな正方形 1 つが 1 を表します。\n(a) 色のついた部分を小数で表しましょう：______；(b) この小数の読み方を書きましょう：______。","(a) 2.06；(b) にてんれいろく",[],"完全な正方形 2 つで 2、100 等分のうち 6 マスで 0.06 なので、合わせて 2.06 です。読み方は「にてんれいろく」です。 ｜ 採点ポイント：2.6 と書くと 0 点。小数部分は 1 けたずつ読みます。","fill","100マス図で表す2位小数（0の位取りと読み方）",{"kind":"decimal_hundred_grid","wholeGrids":2,"shadedHundredths":6}],[1,"「364.287」という数について：(a) 数字「8」は ______ の位にあります；(b) 数字「2」が表す大きさは ______ です。","(a) 小数第二（1/100）；(b) 0.2（または 2/10）",[],"小数点より右は順に小数第一位（1/10 の位）、小数第二位（1/100 の位）、小数第三位（1/1000 の位）です。「8」は小数第二位、「2」は小数第一位なので 0.2 を表します。 ｜ 採点ポイント：各空らん 1 点。(a) を「百の位」と書くと 0 点。","fill","小数の位と数字が表す大きさ",null],[1,"次の分数を小数で表しましょう：(a) 9/10 = ______；(b) 7と5/100 = ______；(c) 3と24/1000 = ______。","(a) 0.9；(b) 7.05；(c) 3.024",[],"分母が 100 のときは小数第二位まで（5/100 = 0.05）、分母が 1000 のときは小数第三位まで（24/1000 = 0.024）になります。 ｜ 採点ポイント：各空らん 1 点。(b) を 7.5、(c) を 3.24 と書くと 0 点。","fill","十進分数から小数への変換（0の位取り）",null],[2,"小数または整数を使って単位を換算しましょう：(a) 3 m 8 cm = ______ m；(b) 6.07 L = ______ mL；(c) 7 km 5 m = ______ km。","(a) 3.08；(b) 6070；(c) 7.005",[],"(a) 8 cm = 0.08 m なので 3.08 m。(b) 6.07 × 1000 = 6070 mL。(c) 5 m = 0.005 km なので 7.005 km。 ｜ 採点ポイント：各空らん 1 点。(b) を 6007 や 670、(c) を 7.05 と誤答しやすいので注意。","fill","複名数から小数への単位換算（0の位取り）",null],[1,"数字カード「5、0、3」と小数点カード「.」を 1 回ずつ使って、最も小さい小数第二位までの数を作りましょう：______","0.35",[],"一の位に 0 を置くと整数部分が最小になり、小数第一位に小さい方の 3、小数第二位に 5 を置いて 0.35 になります。 ｜ 採点ポイント：3.05 と書くと 0 点（小数では一の位に 0 を置けます）。","fill","数字カードで作る最小の2位小数",null],[1,"四捨五入して概数にしましょう：(a) 96 を四捨五入して十の位までの概数にする：______；(b) 581 を四捨五入して百の位までの概数にする：______。","(a) 100；(b) 600",[],"(a) 一の位の 6 は 5 以上なのでくり上がり、90 + 10 = 100 になります。(b) 十の位の 8 は 5 以上なのでくり上がり 600 になります。 ｜ 採点ポイント：各空らん 1 点。","fill","四捨五入による十の位・百の位までの概数",null],[2,"四捨五入して「百の位」までの概数にしたとき、35000 になる数はどれですか。","34991",["35711","34063","35528"],"百の位までにするには十の位を見ます。35711 → 35700、34063 → 34100、35528 → 35500。34991 は十の位が 9 でくり上がり、百の位も 9+1=10 で千の位へくり上がって 35000 になります。 ｜ 採点ポイント：「34991」を選べば正解。","mc","四捨五入の連続くり上がり（34991→35000）",null],[3,"店の記録によると、ある商品の売上は「約 60 個」（四捨五入して十の位までの概数にした値）でした。実際の売上の「最大」と「最小」の差は何個ですか。","9 個",["5 個","10 個","11 個"],"十の位までの概数が 60 になる整数の範囲は 55 以上 64 以下です。最大の 64 と最小の 55 の差は 64 - 55 = 9 個です。 ｜ 採点ポイント：「9 個」を選べば正解。65 を含めて 10 個と誤答しやすいので注意。","mc","概数からもとの整数の最大値と最小値の範囲を逆算",null]],"MATH-P4-10-DEC2":[[1,"8 + 7.65 = ?","15.65",[],"8 を 8.00 とみて、小数点をそろえてたします：8.00 + 7.65 = 15.65。 ｜ 採点ポイント：位をそろえず 7.73 とすると 0 点。","fill","整数と小数のたし算（小数点の位そろえ）",null],[1,"6.04 + 8.16 = ?","14.2",[],"6.04 + 8.16 = 14.20 となり、小数部分の末尾の不要な 0 を消して 14.2 と書きます。 ｜ 採点ポイント：指定がない限り、小数末尾の 0 は消して答えること。","fill","小数のたし算後の末尾の0を消す処理",null],[1,"12 - 4.78 = ?","7.22",[],"12.00 - 4.78 = 7.22。 ｜ 採点ポイント：小数部分をそのまま下ろして 8.78 とする誤答に注意（0 点）。","fill","整数－2位小数の0を補うくり下がり",null],[2,"「15.56」という数の中にある 2 つの「5」が表す大きさの差は ______ です。","4.5",[],"一の位の「5」は 5、小数第一位の「5」は 0.5 を表します。その差は 5 - 0.5 = 4.5 です。 ｜ 採点ポイント：答えが正しければ正解。","fill","異なる位にある同じ数字が表す大きさの差",null],[2,"18.45 - 21.6 + 3.21 = ?","0.06",[],"ひけなくなるのを避けるため、先にたし算をしてからひきます：(18.45 + 3.21) - 21.6 = 21.66 - 21.6 = 0.06。 ｜ 採点ポイント：答えが正しければ正解。","fill","計算の順序を入れ替えて行う小数の加減",null],[3,"20.54 - 15.7 + ▲ = 24.1 のとき、▲ = ______ です。","19.26",[],"まず左側の分かっている部分を計算します：20.54 - 15.7 = 4.84。よって 4.84 + ▲ = 24.1 となり、▲ = 24.1 - 4.84 = 19.26 です。 ｜ 採点ポイント：答えが正しければ正解。","fill","小数の加減混合式から未知数を逆算",null],[2,"佐藤さんは自転車で A 地から B 地まで 2400 m 走り、さらに C 地まで 2 km 850 m 走りました。走った距離は全部で ______ km です（小数で答えましょう）。","5.25",[],"2400 m = 2.4 km、2 km 850 m = 2.85 km。合計は 2.4 + 2.85 = 5.25 km です。 ｜ 採点ポイント：小数で km に換算して答えること（末尾の 0 を残さないこと）。","fill","単位をそろえた小数の距離のたし算",null]],"MATH-P4-12-AREA1":[[1,"香港の 20 ドル紙幣 1 枚の面積は約 98 ______ です。","平方センチメートル",["センチメートル","メートル","平方メートル"],"面積には「平方」のつく単位を使います。紙幣の大きさは約 14 cm × 7 cm ≈ 98 平方センチメートルです。 ｜ 採点ポイント：「平方センチメートル」を選べば正解。","mc","長さの単位と面積の単位の区別",null],[1,"1 辺の長さが 8 m の正方形の板があります。この板の面積は何 m² ですか。","64 m²",["16 m²","32 m²","80 m²"],"正方形の面積 ＝ 1 辺 × 1 辺 ＝ 8 × 8 = 64 m² です（32 m は周の長さであって面積ではありません）。 ｜ 採点ポイント：「64 m²」を選べば正解。","mc","正方形の面積と周の長さの混同（8×8 と 8×4）",null],[1,"面積が 96 cm² の長方形の厚紙があり、横（幅）は 8 cm です。縦（長さ）は ______ cm です。","12",[],"縦 ＝ 面積 ÷ 横 ＝ 96 ÷ 8 = 12 cm。 ｜ 採点ポイント：答えが正しければ正解。","fill","長方形の面積と一方の辺からもう一方の辺を逆算",null],[1,"縦が 36 m で、横が縦の半分の長さの長方形の芝生があります。この芝生の面積は何 m² ですか。","648 m²",[],"横 ＝ 36 ÷ 2 = 18（m）\n芝生の面積：36 × (36 ÷ 2) = 36 × 18 = 648（m²）\n答え：この芝生の面積は 648 m² です。 ｜ 採点ポイント：式・答え・単位をそろえて書くこと。","word","横が縦の半分である長方形の面積",null],[1,"方眼紙の上の色がついた図形を見ましょう（1 マスの 1 辺は 1 cm、面積は 1 cm²）：図には完全なマスが 11 個と、半分の三角形が 4 個あります。色のついた部分の面積は ______ cm² です。","13",[],"半分のマス 4 個を合わせると完全なマス 2 個分になります。合計の面積 ＝ 11 + 2 = 13 cm² です。 ｜ 採点ポイント：答えが正しければ正解。","fill","方眼紙のマス数え（半マス2個＝1マス）",{"kind":"grid_count_area","cellCm":1,"fullCells":11,"halfCells":4}],[1,"先生が 1 枚の大きな画用紙を 4 等分に切ると、それぞれ 1 辺が 9 cm の正方形になりました。もとの大きな画用紙の面積は何 cm² ですか。","324 cm²",[],"もとの画用紙の面積：9 × 9 × 4 = 81 × 4 = 324（cm²）\n答え：もとの大きな画用紙の面積は 324 cm² です。 ｜ 採点ポイント：9 × 4 = 36（周の長さ）と誤計算しやすいので注意。","word","4つの正方形に分けた画用紙のもとの面積",null],[2,"縦が 4 m、横が 200 cm の長方形のマットがあります。このマットの面積は ______ m² です。","8",[],"先に単位を m にそろえます：200 cm = 2 m。面積 ＝ 4 × 2 = 8 m²。 ｜ 採点ポイント：単位をそろえず 4 × 200 = 800 とすると 0 点。","fill","面積計算での単位の統一（m と cm）",null],[2,"長さ 1 m の針金をちょうど使い切って正方形を 1 つ作りました。この正方形の面積は ______ cm² です。","625",[],"1 m = 100 cm。正方形の 1 辺 ＝ 100 ÷ 4 = 25 cm。面積 ＝ 25 × 25 = 625 cm²。 ｜ 採点ポイント：答えが正しければ正解。100 cm への換算、4 でわって 1 辺を求めること、2 乗することの 3 段階に注意。","fill","1mの針金で作る正方形の面積（単位換算＋周から面積）",null],[2,"周の長さが 256 m、横が 58 m の長方形の芝生があります。この芝生の面積は何 m² ですか。（式・計算・答えを書きましょう）","4060 m²",[],"長方形の縦 ＝ 256 ÷ 2 - 58 = 128 - 58 = 70（m）\n芝生の面積：70 × 58 = 4060（m²）\n答え：この芝生の面積は 4060 m² です。 ｜ 採点ポイント：縦の長さ、面積、単位と答えを順に確認。","word","周の長さから辺を逆算して面積を求める定番問題",null],[2,"縦 18 cm、横 11 cm の長方形の折り紙から、「最も大きい」正方形を 1 つ切り取ります。残った部分の面積は ______ cm² です。","77",[],"切り取れる最大の正方形の 1 辺は、もとの長方形の短い辺（11 cm）と等しくなります。残った部分は 11 cm × (18 - 11) cm = 11 × 7 = 77 cm² です（18×11 - 11×11 = 77 でも可）。 ｜ 採点ポイント：答えが正しければ正解。","fill","長方形から最大の正方形を切り取った残りの面積",null],[1,"(a) 9 L 34 mL = ______ mL；(b) 50 cm 1 mm = ______ mm。","(a) 9034；(b) 501",[],"(a) 9000 + 34 = 9034 mL。(b) 50 × 10 + 1 = 501 mm。 ｜ 採点ポイント：各空らん 1 点。","fill","かさと長さの単位換算の復習",null],[1,"HX101 便は `10:20` に出発し、HX102 便は `16:55` に出発します。2 つの便の出発時刻の差は ______ 時間 ______ 分です。","6、35",[],"16 時 55 分 − 10 時 20 分 ＝ 6 時間 35 分です。 ｜ 採点ポイント：両方合って正解。","fill","出発時刻の差の計算",null],[2,"学校の冬休みは 12 月 23 日から翌年の 1 月 3 日までです（最初の日と最後の日も含みます）。冬休みは全部で ______ 日間です。","12",[],"12 月は 31 日まであるので、12 月分は 31 - 23 + 1 = 9 日間、1 月分は 3 日間、合計 9 + 3 = 12 日間です。 ｜ 採点ポイント：1 をたし忘れる（31 - 23 = 8）か、12 月が 31 日あるのを忘れると 0 点。","fill","年をまたぐ日数の計算（両端を含む・12月は31日）",null]],"MATH-P4-11-PERIM":[[1,"次の図形の周の長さ（まわりの長さ）を求めましょう：\n(a) 1 辺が 7 cm の正方形の周の長さは ______ cm です。\n(b) 縦 23 m、横 11 m の長方形の周の長さは ______ m です。","(a) 28；(b) 68",[],"(a) 7 × 4 = 28 cm。(b) (23 + 11) × 2 = 34 × 2 = 68 m。 ｜ 採点ポイント：各空らん 1 点。(b) で 2 倍し忘れて 34 m と書かないよう注意。","fill","正方形と長方形の周の長さの基本計算",{"kind":"rect_square_perim","squareSideCm":7,"rectLenM":23,"rectWidM":11}],[1,"周の長さが 72 m の長方形の花だんがあります。縦の長さが 22 m のとき、横の長さは何 m ですか。","14 m",["28 m","36 m","50 m"],"縦 ＋ 横 ＝ 72 ÷ 2 = 36 m なので、横 ＝ 36 - 22 = 14 m です。 ｜ 採点ポイント：「14 m」を選べば正解。2 でわり忘れると 50 m を選んでしまいます。","mc","長方形の周の長さと縦から横を逆算",null],[2,"右の階段状の図形（角はすべて直角）の周の長さを求めましょう。この図形の周の長さは ______ cm です。","84",[],"右上の階段部分の横の辺を上に、縦の辺を右に平行移動すると、縦 24 cm、横 18 cm の長方形とちょうど同じ周の長さになります。周の長さ ＝ (24 + 18) × 2 = 84 cm。 ｜ 採点ポイント：答えが正しければ正解。短い辺の長さが分からなくても平行移動で求められます。","fill","辺の平行移動で求める階段状図形の周の長さ",{"kind":"staircase_perimeter","totalH":24,"totalW":18,"stepTopW":6,"stepRightH":8}],[3,"横 20 cm、縦 14 cm の長方形の紙の上の辺の中央から、幅 6 cm、深さ 5 cm の長方形を切り取りました（凹の形）。残った図形の周の長さは ______ cm です。","78",[],"切り取ったくぼみの底の辺（6 cm）を上へ移動すると元の辺とそろいますが、くぼみの左右にある深さ 5 cm の辺 2 本は新しく増えるため、たす必要があります。周の長さ ＝ (20 + 14) × 2 + 5 × 2 = 68 + 10 = 78 cm。 ｜ 採点ポイント：内側の 5 cm の辺 2 本をたし忘れて 68 cm とすると 0 点。","fill","凹（U字）型図形の周の長さ（内側の深さ2本をたし忘れない）",{"kind":"concaved_u_perimeter","outerL":20,"outerW":14,"cutW":6,"cutDepth":5}],[3,"1 辺が 6 cm の同じ正方形を 3 個、1 列に並べて大きな長方形を作りました。この大きな長方形の周の長さは ______ cm です。","48",[],"大きな長方形の横は 6 × 3 = 18 cm、縦は 6 cm です。周の長さ ＝ (18 + 6) × 2 = 48 cm（重なって内側に入った 4 本の辺は数えないため、24 × 3 = 72 cm にはなりません）。 ｜ 採点ポイント：正方形 3 個の周をそのまま足して 72 cm とすると 0 点。","fill","正方形を並べて作った長方形の周の長さ（内側の辺の減少）",null]],"MATH-P4-13-AREA2":[[1,"右の図は、縦 5 cm・横 7 cm の長方形と、1 辺が 4 cm の正方形を重ならないように並べて合わせたものです。図形全体の面積は ______ cm² です。","51",[],"長方形の面積 ＝ 7 × 5 = 35 cm²、正方形の面積 ＝ 4 × 4 = 16 cm²。合計の面積 ＝ 35 + 16 = 51 cm²。 ｜ 採点ポイント：答えが正しければ正解。","fill","分割法によるL字型複合図形の面積",{"kind":"composite_l_area","rectA":[7,5],"rectB":[4,4]}],[2,"同じ大きさの長方形の紙（1 枚あたり長さ 8 cm、幅 2 cm）を 2 枚、直角に交差させて十字形に重ねました。この図形全体の面積は何 cm² ですか。","28 cm²",["16 cm²","24 cm²","32 cm²"],"2 枚の面積の合計 ＝ 8 × 2 × 2 = 32 cm²。中央の重なった部分は 1 辺 2 cm の正方形（面積 2 × 2 = 4 cm²）なので、全体の面積 ＝ 32 - 4 = 28 cm² です。 ｜ 採点ポイント：「28 cm²」を選べば正解。重なりをひき忘れると 32 cm² を選んでしまいます。","mc","重なった図形の面積（重なり部分の正方形をひく）",{"kind":"overlapping_rects_cross","rectLen":8,"rectWid":2}],[1,"外側の大きさが横 14 cm、縦 10 cm の長方形の写真立てがあります。中央の写真が見える部分は横 8 cm、縦 6 cm です。写真立ての枠（色のついた部分）の面積は ______ cm² です。","92",[],"大きい長方形の面積 ＝ 14 × 10 = 140 cm²、内側の白い部分の面積 ＝ 8 × 6 = 48 cm²。枠の面積 ＝ 140 - 48 = 92 cm²。 ｜ 採点ポイント：答えが正しければ正解。","fill","大きい図形から小さい図形をひく枠の面積",{"kind":"hollow_frame_area","outerL":14,"outerW":10,"innerL":8,"innerW":6}]],"MATH-P4-15-RHOMBUS":[[1,"四角形の仲間分け（包含関係）において、「長方形のなかま（一種）」といえる四角形はどれですか。","正方形",["ひし形","台形","一般的な平行四辺形"],"正方形は 4 つの角がすべて直角で、向かい合う辺が平行で等しいため、長方形の条件をすべて満たします。よって正方形は長方形の一種（ひし形や平行四辺形の一種でもあります）です。 ｜ 採点ポイント：「正方形」を選べば正解。","mc","四角形の包含関係：正方形は長方形の一種",null],[1,"一般的な平行四辺形とひし形に「共通する」性質はどれですか。\nI. 2 組の向かい合う辺の長さがそれぞれ等しい  II. 2 組の向かい合う辺がそれぞれ平行である  III. 4 本の辺の長さがすべて等しい","I と II のみ",["I と III のみ","II と III のみ","I、II、III のすべて"],"どちらも 2 組の向かい合う辺が平行で長さが等しい（I と II）ですが、4 本の辺がすべて等しい（III）のはひし形だけで、一般的な平行四辺形にはあてはまりません。 ｜ 採点ポイント：「I と II のみ」を選べば正解。","mc","平行四辺形とひし形の共通性質",null],[1,"ゆうとさんは長さ 5 cm、5 cm、8 cm の竹ひごを 3 本持っています。平行四辺形を 1 つ作るには、あと長さ ______ cm の竹ひごが 1 本必要です。","8",[],"平行四辺形は 2 組の向かい合う辺の長さがそれぞれ等しいので、5 cm が 2 本と 8 cm が 1 本あるとき、もう 1 本は 8 cm が必要です。 ｜ 採点ポイント：答えが正しければ正解。","fill","平行四辺形を作るのに足りない辺の長さ",null],[1,"5×5 の方眼紙で、4 つの頂点を (2,4)、(4,2)、(2,0)、(0,2) にとって順に結ぶと正方形ができます。左右の頂点を内側に狭めて (3,2) と (1,2) に変えると、4 つの辺の長さが等しく直角のない ______ ができます。","ひし形",[],"2 本の対角線が垂直に交わり互いの中点で交わりますが、長さが異なります（縦 4 マス、横 2 マス）。4 本の辺の長さがすべて等しく直角がないので、ひし形になります。 ｜ 採点ポイント：答えが正しければ正解。","fill","方眼紙上のひし形の性質（4辺等長・直角なし）",{"kind":"pinboard_rhombus","grid":5,"points":[[2,4],[4,2],[2,0],[0,2]]}],[1,"はるとさんは長さ 5 cm と 8 cm の木の棒を持っています。次のうちどの長さの棒を加えると、三角形を作ることができますか。","8 cm",["3 cm","13 cm","15 cm"],"3 番目の辺は、他の 2 辺の差（8 - 5 = 3 cm）より長く、2 辺の和（8 + 5 = 13 cm）より短くなければなりません。つまり 3 cm より長く 13 cm より短い 8 cm が正解です。 ｜ 採点ポイント：「8 cm」を選べば正解。3 cm（3+5=8）や 13 cm（5+8=13）は直線になり三角形を作れません。","mc","三角形が成立する3番目の辺の長さの条件",null]],"MATH-P4-16-DISSECT":[[2,"合同な（形も大きさも同じ）2 枚の「直角二等辺三角形」を等しい長さの辺どうしで合わせたとき、作ることが「できない」図形はどれですか。","台形",["正方形","平行四辺形","大きい直角二等辺三角形"],"斜辺どうしを合わせると正方形になり、直角をはさむ辺どうしを合わせると大きい直角二等辺三角形や平行四辺形になります。しかし、1 組の辺だけが平行な台形はどの合わせ方でも作れません。 ｜ 採点ポイント：「台形」を選べば正解。","mc","合同な2つの直角二等辺三角形の合成（台形は不可）",null],[1,"合同な 2 枚のひし形（正方形ではないもの）を、1 つの辺どうしでぴったり合わせると、必ず ______ ができます。","平行四辺形",["正方形","長方形","台形"],"ひし形は向かい合う辺が平行で 4 辺が等しいため、2 枚を横に並べても上下の辺どうし・左右の辺どうしが平行になり、平行四辺形ができます。 ｜ 採点ポイント：「平行四辺形」を選べば正解。","mc","合同な2つのひし形の合成",null],[1,"(a) 合同な正三角形を 4 枚組み合わせて作れる立体は ______ です。(b) 三角形 2 枚と長方形 3 枚を組み合わせて作れる立体は ______ です。","(a) 三角錐；(b) 三角柱",[],"(a) 三角形の底面 1 枚 ＋ 三角形の側面 3 枚 ＝ 三角錐。(b) 三角形の底面 2 枚 ＋ 長方形の側面 3 枚 ＝ 三角柱。 ｜ 採点ポイント：各空らん 1 点。","fill","面の形と枚数から立体の名前を答える",null],[3,"右の図は、同じ大きさの小さな正三角形 4 個を組み合わせて作った大きな正三角形です（上段 1 個、下段 3 個：左が上向き、中央が下向き、右が上向き）。この図の中に、「ひし形」は全部で何個見つけられますか。","3",[],"中央の下向き正三角形は、「上の正三角形」「左下の正三角形」「右下の正三角形」のそれぞれと 2 個ずつ組み合わさって、向きの異なるひし形を合計 3 個作ります。 ｜ 採点ポイント：ななめのひし形を数え落として 1 や 2 と書くと 0 点。","fill","組み合わせ図形の中のひし形の数え上げ",{"kind":"equilateral_4_count_rhombus","totalSmallTriangles":4}]],"MATH-P4-17-SYMMETRY":[[2,"次の平面図形のうち、線対称な図形では「ない」（対称の軸が 0 本の）ものはどれですか。","一般的な平行四辺形（長方形でもひし形でもないもの）",["長方形","ひし形","等脚台形"],"対称の軸の本数は、長方形が 2 本、ひし形が 2 本、等脚台形が 1 本です。一般的な平行四辺形はどの直線で折ってもぴったり重ならないため、対称の軸は 0 本です。 ｜ 採点ポイント：「一般的な平行四辺形（長方形でもひし形でもないもの）」を選べば正解。線対称の定番ひっかけ問題です。","mc","一般的な平行四辺形は線対称ではない（対称の軸0本）",null],[1,"次の図形の対称の軸の本数を書きましょう：(a) 正方形は ______ 本；(b) 正三角形は ______ 本；(c) 長方形（正方形を除く）は ______ 本。","(a) 4；(b) 3；(c) 2",[],"正方形は向かい合う辺の中点を結ぶ 2 本と対角線 2 本の計 4 本、正三角形は 3 本、長方形は 2 本です（長方形は対角線で折っても重なりません）。 ｜ 採点ポイント：各空らん 1 点。(c) を 4 本と誤答しやすいので注意。","fill","基本図形の対称の軸の本数",null],[1,"次のアルファベットのうち、線対称な図形はどれですか。（完答のみ正解）`A  F  H  M  N  S  T`","A、H、M、T",[],"A、M、T には縦の対称の軸が 1 本、H には縦と横の対称の軸が 2 本あります。F、N、S には対称の軸がありません（N と S は点対称ですが線対称ではありません）。 ｜ 採点ポイント：完答のみ正解。点対称の N・S を混ぜやすいので注意。","fill","アルファベットの線対称判定（点対称との区別）",null]],"MATH-P4-14-COMPASS8":[[1,"みさきさんが今「南東」を向いているとき、背中の向きはどの方位ですか。","北西",["南西","北東","西"],"東の反対は西、南の反対は北なので、南東の反対の方位は北西です。 ｜ 採点ポイント：「北西」を選べば正解。","mc","8方位の反対方向",null],[1,"ゆうとさんは最初、北東を向いています。(a) 右に直角（90°）1 回分回ると ______ を向きます。(b) 最初の向きから左に直角 2 回分（180°）回ると ______ を向きます。","(a) 南東；(b) 南西",[],"時計回りの 8 方位は「北→北東→東→南東→南→南西→西→北西」です。直角 1 回分で 2 つ進むので、北東から右へ 90° で南東、180° で反対の南西になります。 ｜ 採点ポイント：各空らん 1 点。","fill","8方位の回転（時計回り・反時計回り90°/180°）",null],[1,"動物公園の案内図（上が北、3×3 のマス目：上段「学校、サメ館、劇場」｜中段「パンダ館、バスターミナル、トイレ」｜下段「売店、ペンギン館、郵便局」）を見て答えましょう：\n(a) 郵便局はバスターミナルの ______ にあります。\n(b) 学校はバスターミナルの ______ にあります。\n(c) ______ はバスターミナルの南西にあります。","(a) 南東；(b) 北西；(c) 売店",[],"バスターミナルを中心にすると、右下の郵便局は南東、左上の学校は北西、左下の売店は南西にあります。 ｜ 採点ポイント：各空らん 1 点。","fill","8方位のマス目地図での相対位置",{"kind":"grid_map_8dir","northArrow":"up","grid":[["学校","サメ館","劇場"],["パンダ館","バスターミナル","トイレ"],["売店","ペンギン館","郵便局"]]}],[2,"校庭の 3×3 のマス目図（上が北：上段「売店、花だん、温室」｜中段「点 A、点 B、点 C」｜下段「入口、点 D、講堂」）があります。なつきさんは「売店の南東」におり、同時に「温室の南西」にも立っています。なつきさんが立っているのはどの点ですか。______","点 B",[],"売店（左上）の南東のななめ線上には「点 B、講堂」があり、温室（右上）の南西のななめ線上には「点 B、入口」があります。2 つの線が交わる場所は「点 B」です。 ｜ 採点ポイント：答えが正しければ正解。","fill","2つの方位条件の交点から位置を特定",{"kind":"grid_map_8dir","northArrow":"up","grid":[["売店","花だん","温室"],["点A","点B","点C"],["入口","点D","講堂"]]}],[2,"ショッピングモールの案内図を見ましょう（注意：北を示す矢印 N は「左上 45°」を指しています！3×3 のマス目：上段「宝石店、レストラン、雑貨店」｜中段「案内所、中庭、洋服店」｜下段「書店、トイレ、カフェ」）：\n(a) 宝石店は中庭の ______ にあります。\n(b) レストランは中庭の ______ にあります。\n(c) 洋服店は中庭の ______ にあります。","(a) 北；(b) 北東；(c) 南東",[],"北の矢印 N が左上を向いているため、左上＝北、上＝北東、右上＝東、右＝南東、右下＝南、下＝南西、左下＝西、左＝北西となります。よって宝石店（左上）は北、レストラン（真上）は北東、洋服店（真右）は南東です。 ｜ 採点ポイント：各空らん 1 点。ななめ向きの北矢印に注意する定番のひっかけ問題です。","fill","ななめ向きの方位磁針（Nが左上45°）の8方位読み取り",{"kind":"grid_map_8dir","northArrow":"up_left","grid":[["宝石店","レストラン","雑貨店"],["案内所","中庭","洋服店"],["書店","トイレ","カフェ"]]}],[2,"3×3 の町の地図（上が北：上段「郵便局、公園、学校」｜中段「書店、広場、市場」｜下段「診療所、駅、銀行」）を見て答えましょう：\n(a) 書店は ______ の南西にあります。\n(b) 診療所は ______ の南にあります。","(a) 公園；(b) 書店（または郵便局）",[],"(a)「書店が X の南西にある」とは、X が書店の北東にあるということです。書店（中段左）の北東は公園（上段中央）です。\n(b) 診療所（下段左）は書店（中段左）や郵便局（上段左）の南にあります。 ｜ 採点ポイント：各空らん 1 点。(a) で書店の南西を探してしまう逆向きのミスに注意。","fill","基準点を逆にした問い方（「Aは___の南西」）",null],[1,"45A 系統のバスはバスターミナル (0,2) を出発し、まず北東の公園 (1,1) へ向かい、次に東へ進んでモール (2,1) へ行き、最後に北へ進んでプール (2,0) に着きます。同じ道をたどってプールからバスターミナルへ「折り返して戻る」とき、進む方位は順にまず ______、次に ______、最後に ______ です。","南、西、南西",[],"帰り道では各区間の向きがすべて反対になります：北→南、東→西、北東→南西。 ｜ 採点ポイント：完答のみ正解。","fill","バスの往復ルートの多段階方位表現",{"kind":"bus_route_8dir","northArrow":"up","stops":[{"name":"バスターミナル","pos":[0,2]},{"name":"公園","pos":[1,1]},{"name":"モール","pos":[2,1]},{"name":"プール","pos":[2,0]}]}],[3,"地図に北の矢印は書かれていませんが、点 A は点 B の真上にあり、「点 A は点 B の南東にある」ことが分かっています。点 C が点 B の真右にあるとき、点 C は点 B の ______ にあります。","南西",[],"真上が南東なので、そこから時計回りに 90° 回した方向（真右）は、南東から時計回りに 90° 進んだ方位です：南東 → 南 → 南西。よって点 C は点 B の南西にあります。 ｜ 採点ポイント：答えが正しければ正解。空間回転の応用問題です。","fill","北矢印なしで既知の2点の方位から第3の点の方位を推理",null]],"MATH-P4-18-BAR2":[[1,"「売店で今日売れた軽食の数」の横向きの棒グラフ（1 目盛り＝10 個）を見ましょう：サンドイッチ 30、ソーセージ 20、手羽先 60、シュウマイ 70、魚だんご 100。\n(a) 売れた手羽先の数はサンドイッチの ______ 倍です。\n(b) 売れたシュウマイの数は、軽食全体の ______ です（最も簡単な分数に約分しましょう）。","(a) 2；(b) 1/4",[],"(a) 60 ÷ 30 = 2 倍。(b) 全体は 30 + 20 + 60 + 70 + 100 = 280 個なので、シュウマイは 70/280 = 1/4 です。 ｜ 採点ポイント：(b) を約分せず 70/280 のまま書くと減点。","fill","横向きの棒グラフの読み取りと割合の約分",{"kind":"bar_chart","orientation":"horizontal","title":"売店で今日売れた軽食の数","unitPerGrid":10,"items":[{"label":"サンドイッチ","value":30},{"label":"ソーセージ","value":20},{"label":"手羽先","value":60},{"label":"シュウマイ","value":70},{"label":"魚だんご","value":100}]}],[1,"「全校児童の好きな教科」の棒グラフ（1 目盛り＝50 人）を見ましょう：国語 100 人、英語 50 人、算数 150 人、理科 150 人、パソコン 250 人。\n(a) 投票に参加した全校児童は全部で ______ 人です。\n(b) パソコンが好きな人数は、英語が好きな人数の ______ 倍です。","(a) 700；(b) 5",[],"(a) 100 + 50 + 150 + 150 + 250 = 700 人。(b) 250 ÷ 50 = 5 倍。 ｜ 採点ポイント：各空らん 1 点。","fill","1目盛りが50人を表す棒グラフの読み取り",{"kind":"bar_chart","orientation":"vertical","title":"全校児童の好きな教科","unitPerGrid":50,"items":[{"label":"国語","value":100},{"label":"英語","value":50},{"label":"算数","value":150},{"label":"理科","value":150},{"label":"パソコン","value":250}]}],[2,"学校のクラブ活動の申込人数を調べたところ、ラテンダンス 118 人、吹奏楽 104 人、卓球 135 人、サッカー 109 人でした。データをすべて「四捨五入して十の位までの概数」にしてから、1 目盛り＝10 人の棒グラフを作ります。\n(a) 卓球は ______ 目盛り分かく必要があります。(b) 吹奏楽は ______ 目盛り分かく必要があります。","(a) 14；(b) 10",[],"135 を十の位までの概数にすると 140（140 ÷ 10 = 14 目盛り）、104 を十の位までの概数にすると 100（100 ÷ 10 = 10 目盛り）になります。 ｜ 採点ポイント：各空らん 1 点。135 の一の位は 5 なのでくり上げて 140 にすること。","fill","棒グラフ作成前の十の位までの四捨五入",null],[2,"洋服店ではトップスの売上数を「十の位までの概数」にして棒グラフを作りました。グラフではレディースのトップスの売上が約 60 着となっています。レディースのトップスの「実際の」売上数としてありえるのはどれですか。","64 着",["54 着","65 着","49 着"],"十の位までの概数が 60 になる範囲は 55 以上 64 以下です。54 → 50、65 → 70、49 → 50 となるため、四捨五入して 60 になるのは 64 着だけです。 ｜ 採点ポイント：「64 着」を選べば正解。","mc","概数の棒グラフ（60着）から実際の数値の範囲を逆算",null],[1,"自動販売機の過去 1 時間の飲み物の売上は、りんごジュース 5 本、オレンジジュース 6 本、菊花茶 3 本、ぶどうジュース 4 本、緑茶 2 本でした。\n(a) 過去 1 時間に売れた「ジュース」は全部で ______ 本です。\n(b) 売れたジュースの本数は、飲み物全体の ______ です（最も簡単な分数に約分しましょう）。","(a) 15；(b) 3/4",[],"(a) ジュースはりんごジュース・オレンジジュース・ぶどうジュースの 3 種類：5 + 6 + 4 = 15 本（お茶は含みません）。(b) 全体は 20 本なので 15/20 = 3/4 です。 ｜ 採点ポイント：菊花茶や緑茶をジュースに含めると不正解。(b) の約分忘れは減点。","fill","条件で分類して合計する（ジュースのみでお茶は除外）",{"kind":"bar_chart","orientation":"vertical","title":"自動販売機の過去1時間の飲み物の売上","unitPerGrid":1,"items":[{"label":"りんごジュース","value":5},{"label":"オレンジジュース","value":6},{"label":"菊花茶","value":3},{"label":"ぶどうジュース","value":4},{"label":"緑茶","value":2}]}],[1,"「4 人の今月の貯金額」の棒グラフ（1 目盛り＝20 円）を見ましょう：はるき 120 円、ゆい 160 円、そうた 90 円（4 目盛り半）、あおい 140 円。\n(a) はるきさんとゆいさんの貯金額の合計は ______ 円です。\n(b) そうたさんの貯金額はあおいさんより ______ 円少ないです。","(a) 280；(b) 50",[],"(a) 120 + 160 = 280 円。(b) 140 - 90 = 50 円。 ｜ 採点ポイント：各空らん 1 点。","fill","1目盛り20円の棒グラフと半目盛り（90円）の読み取り",{"kind":"bar_chart","orientation":"vertical","title":"4人の今月の貯金額","unitPerGrid":20,"items":[{"label":"はるき","value":120},{"label":"ゆい","value":160},{"label":"そうた","value":90},{"label":"あおい","value":140}]}],[3,"洋服店の棒グラフのデータに続いて：メンズのトップスの実売は 68 着、レディースのトップスの実売は 54 着でした。段ボール箱 1 箱には最大 8 着まで入ります。メンズのトップスをすべて箱に詰めて運ぶには、段ボール箱が少なくとも ______ 箱必要です。","9",[],"詰めるのはメンズのトップスだけ（レディースの 54 着は不要な情報）：68 ÷ 8 = 8（箱）あまり 4（着）。残りの 4 着を入れるためにもう 1 箱必要なので、少なくとも 8 + 1 = 9 箱必要です。 ｜ 採点ポイント：レディースを足してしまったり、切り上げを忘れて 8 箱と答えたりすると 0 点。","fill","棒グラフのデータと切り上げ法（段ボールの箱詰め）",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P4"][tid] = B["P4"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P4"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "ja") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
