(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['ja']=r.LM_MATH_BANKS_BY_LANG['ja']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 5 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
        '<text x="108" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">底辺 ' + base + ' ' + u + '</text>' +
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
          '<text x="88" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">底辺 ' + base + ' ' + u + '</text>' +
          '<text x="196" y="64" font-size="11.5" font-weight="800" fill="#DC2626">' + h + ' ' + u + '</text>' +
          (slant ? '<text x="98" y="54" font-size="11" font-weight="700" fill="#475569">' + slant + ' ' + u + '</text>' : '') +
        '</svg>';
      }
      return '<svg viewBox="0 0 240 120" width="225" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="116,22 204,96 36,96" fill="#DCFCE7" stroke="#1E293B" stroke-width="2"/>' +
        '<line x1="116" y1="22" x2="116" y2="96" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4,3"/>' +
        '<rect x="116" y="86" width="10" height="10" fill="none" stroke="#DC2626" stroke-width="1.4"/>' +
        '<text x="120" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">底辺 ' + base + ' ' + u + '</text>' +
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
        '<text x="126" y="19" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">上底 ' + top + ' ' + u + '</text>' +
        '<text x="126" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">下底 ' + bot + ' ' + u + '</text>' +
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
        '<text x="117" y="115" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">長め ' + L + ' ' + u + '</text>' +
        '<text x="200" y="96" font-size="11.5" font-weight="800" fill="#0369A1">横 ' + W + ' ' + u + '</text>' +
        '<text x="56" y="73" text-anchor="end" font-size="11.5" font-weight="800" fill="#047857">高い ' + Hh + ' ' + u + '</text>' +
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
        [0, '北'], [45, '北東'], [90, '東'], [135, '南東'],
        [180, '南'], [225, '南西'], [270, '西'], [315, '北西']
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
        '<text x="' + x0 + '" y="16" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || '人数') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['ja'];
  B.P5 = B.P5 || {};

  // =========================================================================
  // 01. MATH-P5-01-LARGENUM：多位數與大數估算（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-01-LARGENUM'] = [
    function () { // T01 中國數字讀數（百萬位）
      var pack = H.pick([
        ['3 405 200', '三百四十万五千二百', '三百四十五万二百', '三千四百零五万二百', '三百四十万零五千二百'],
        ['6 080 500', '六百零八万零五百', '六百八十万零五百', '六千零八十万五百', '六百零八万五千'],
        ['8 500 040', '八百五十万零四十', '八百零五万零四十', '八百五十万四百', '八千五百万零四十']
      ]);
      return H.mkQ(1, '大きな数「' + pack[0] + '」を漢数字（中国語式の読み方）で表しましょう：',
        pack[1], [pack[2], pack[3], pack[4]], '香港式の4けたごとの区切り（万の組・一の組）で読み、各区切りの途中に続く 0 は「零」を1つだけ読み、区切りの末尾の 0 は読みません。', { mode: 'mc' });
    },
    function () { // T02 中國數字寫作阿剌伯數字（千萬級）
      var pack = H.pick([
        ['二千零五十万零三百', '20 500 300', '20 050 300', '25 000 300', '2 050 300'],
        ['四千三百万七十', '43 000 070', '43 000 700', '40 300 070', '4 300 070'],
        ['七千八万四千', '70 084 000', '70 804 000', '7 008 400', '70 080 400']
      ]);
      return H.mkQ(1, '「' + pack[0] + '」を数字で書きましょう：',
        pack[1], [pack[2], pack[3], pack[4]], 'まず万の組を書き、そのあと一の位までの4けた（たりない所は0）をうめると、 ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 指出指定數字的數位（百萬位 / 十萬位 / 千萬位）
      var d = H.ri(2, 9);
      var num = d + ' 045 618';
      return H.mkQ(1, '「' + num + '」という大きな数で、数字「' + d + '」は何の位ですか？',
        '百万の位', ['十万の位', '千万の位', '万の位'],
        '右から数えて7けた目は百万の位なので、 ' + d + ' は ' + d + ' 000 000。', { mode: 'fill' });
    },
    function () { // T04 指出指定數字所代表的數值
      var d = H.ri(3, 8);
      var num = '1' + d + ' 402 900';
      return H.mkQ(1, '「' + num + '」で、数字「' + d + '」はいくつを表していますか？',
        d + ' 000 000', [d + '00 000', d + '0 000', d + '0 000 000'],
        d + ' は百万の位にあり、 ' + d + ' 000 000（' + d + ' 百万）を表します。', { mode: 'mc' });
    },
    function () { // T05 四捨五入取約數至「萬位」
      var m = H.ri(23, 86), th = H.pick([6, 7, 8, 9]);
      var num = m * 10000 + th * 1000 + H.ri(100, 899);
      var ans = (m + 1) * 10000;
      return H.mkQ(1, '取ってみろ ' + num.toLocaleString('en-US') + ' を四捨五入して【万の位】までのがい数にすると：',
        ans.toLocaleString('en-US'), [(m * 10000).toLocaleString('en-US'), ((m + 1) * 1000).toLocaleString('en-US'), ((m + 10) * 10000).toLocaleString('en-US')],
        '万の位までのがい数にするには、千の位の数字「' + th + '」（5以上なので切り上げ）を見て、万の位に1をたし、その下を0にすると、 ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T06 四捨五入取約數至「十萬位」（捨去情況）
      var hm = H.ri(14, 78), tm = H.pick([1, 2, 3, 4]);
      var num = hm * 100000 + tm * 10000 + H.ri(1200, 8900);
      var ans = hm * 100000;
      return H.mkQ(1, '取ってみろ ' + num.toLocaleString('en-US') + ' を四捨五入して【十万の位】までのがい数にすると：',
        ans.toLocaleString('en-US'), [((hm + 1) * 100000).toLocaleString('en-US'), (hm * 10000).toLocaleString('en-US'), (num - tm * 10000).toLocaleString('en-US')],
        '万の位の数字「' + tm + '」（5未満なので切り捨て）を見て、十万の位はそのままで、下の5けたを0にすると、 ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T07 四捨五入取約數至「百萬位」
      var mm = H.ri(2, 8), hm = H.pick([5, 6, 7, 8, 9]);
      var num = mm * 1000000 + hm * 100000 + H.ri(10000, 89000);
      var ans = (mm + 1) * 1000000;
      return H.mkQ(1, 'ある年の香港の総旅行者数は ' + num.toLocaleString('en-US') + ' 人でした。四捨五入して【百万の位】までのがい数にすると、約何人ですか？',
        ans.toLocaleString('en-US'), [(mm * 1000000).toLocaleString('en-US'), ((mm + 1) * 100000).toLocaleString('en-US'), ((mm + 2) * 1000000).toLocaleString('en-US')],
        '十万の位の数字 ' + hm + ' ≥ 5 なので、百万の位に1くり上げて ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T08 以「萬」為單位改寫整萬數
      var w = H.ri(125, 680);
      return H.mkQ(1, '取ってみろ ' + (w * 10000).toLocaleString('en-US') + ' を「万」を単位にして表すと：',
        w + ' 万', [(w * 10) + ' 万', H.fmt(w / 10, 1) + ' 万', (w * 100) + ' 万'],
        'おわりの4つの0をとると、「万」を単位にした数になります：' + w + ' 万。', { mode: 'fill' });
    },
    function () { // T09 以「億」為單位認識 9 位數
      var yi = H.ri(2, 9);
      return H.mkQ(1, '1億は1万がいくつ分ですか？「' + yi + ' 億」を数字で書くと、' + yi + ' の後ろには0が全部でいくつ並びますか？',
        '10000個分、後ろに0が8個', ['1000個分、後ろに0が7個', '100個分、後ろに0が6個', '100000個分、後ろに0が9個'],
        '1億 = 100 000 000 = 1万が10000個分で、後ろには0が全部で8個あります。', { mode: 'mc' });
    },
    function () { // T10 比較多位數大小（含位數不同）
      return H.mkQ(1, '次の4つの数を小さい順に並べましょう（全問正解で得点）：989 999、1 002 000、1 020 000、998 999',
        '989 999 < 998 999 < 1 002 000 < 1 020 000',
        ['1 002 000 < 989 999 < 998 999 < 1 020 000', '989 999 < 998 999 < 1 020 000 < 1 002 000', '998 999 < 989 999 < 1 002 000 < 1 020 000'],
        'まずけた数を比べ（6けた < 7けた）、同じけた数どうしは一番上の位から順に比べます。', { mode: 'mc' });
    },
    function () { // T11 大數估算（估計一堆物件總數：先數一小格再乘格數）
      var perBox = H.ri(18, 28), boxes = H.pick([12, 16, 20, 25]);
      var est = perBox * boxes;
      return H.mkQ(1, '図書館で、本棚の壁1面を同じくらいの大きさの ' + boxes + ' 個のマスに分けました。1つのマスに約 ' + perBox + ' 冊の本があるとすると、壁全体ではおよそ何冊の本がありますか？',
        '約 ' + est + ' 冊', ['約 ' + (perBox + boxes) + ' 冊', '約 ' + (est * 10) + ' 冊', '約 ' + Math.round(est / 2) + ' 冊'],
        '部分を使って全体を見積もる方法：' + perBox + ' × ' + boxes + ' = ' + est + ' 冊。', { mode: 'fill' });
    },
    function () { // T12 用指定數字卡排最大六位數
      return H.mkQ(1, '数字カード「0、2、5、7、8、9」を1枚ずつ使ってできる【一番大きい】6けたの数は：',
        '987 520', ['987 502', '987 250', '897 520'],
        '大きい数字から順に左の上の位から並べます：987 520。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 數字卡排「最小」六位數（最高位不可放 0！）
      return H.mkQ(2, '数字カード「0、0、3、5、7、9」を1枚ずつ使ってできる【一番小さい】6けたの数は：',
        '300 579', ['003 579', '305 079', '357 900'],
        '一番上の位には0をおけません！まず0以外の最小の数字3をおき、すぐ次の位から0をすべて並べると、300 579になります。',
        { mode: 'mc', trap: '一番小さい数では最高位に0をおけない' });
    },
    function () { // T14 連續進位陷阱（例如 3 996 400 取至萬位 ＝ 4 000 000！）
      var lead = H.ri(2, 7);
      var num = lead * 1000000 + 996400;
      var ans = (lead + 1) * 1000000;
      return H.mkQ(2, '取ってみろ ' + num.toLocaleString('en-US') + ' を四捨五入して【万の位】までのがい数にすると：',
        ans.toLocaleString('en-US'), [(lead * 1000000 + 990000).toLocaleString('en-US'), (lead * 1000000 + 100000).toLocaleString('en-US'), (ans + 10000).toLocaleString('en-US')],
        '連続くり上がりのワナ！千の位が6（切り上げ）なので、万の位が9→10、十万の位も9→10となり、百万の位までくり上がって ' + ans.toLocaleString('en-US') + '！',
        { mode: 'fill', trap: '9が続くときの四捨五入の連続くり上がり' });
    },
    function () { // T15 反推近似值的【最大】和【最小】可能原數！（小五必考王牌陷阱！）
      var k = H.pick([40, 50, 60, 80]);
      var maxOrig = k * 10000 + 4999;
      var minOrig = k * 10000 - 5000;
      return H.mkQ(2, 'ある整数を四捨五入して【万の位】までのがい数にすると ' + (k * 10000).toLocaleString('en-US') + 'になります。もとの整数で【一番大きい】数はいくつですか？',
        maxOrig.toLocaleString('en-US'), [minOrig.toLocaleString('en-US'), (k * 10000 + 4000).toLocaleString('en-US'), (k * 10000 + 5000).toLocaleString('en-US')],
        '切り捨てて ' + k + ' 万になるようにするには、千の位は最大4で、残りの位はすべて9にするので、一番大きい数は ' + maxOrig.toLocaleString('en-US') + '（一番小さい数は ' + minOrig.toLocaleString('en-US') + '）！',
        { mode: 'mc', trap: 'がい数から考えられる最大・最小のもとの数' });
    },
    function () { // T16 中國數字讀法「讀出兩個零 / 一個零都不讀」辨析
      return H.mkQ(2, '次の大きな数のうち、漢字で読むときに【「零」を1つも読まない】のはどれですか？',
        '5 400 3000'.replace('3000', '3000').replace('5 400 3000', '54 003 000'),
        ['50 403 000', '54 000 300', '54 030 000'],
        '4けたずつ区切って読みます：5400万3000（五千四百万三千となり、0はすべて万の組と一の組のおわりにあるので、「零」を1つも読みません！）。',
        { mode: 'mc', trap: '万の組・一の組のおわりの0を読まないきまり' });
    },
    function () { // T17 國際三位分節（逗號）vs 中文四位分節（萬、億）混淆！
      return H.mkQ(2, '「12,340,000」という数の「12」はいくつを表していますか？',
        '一千二百万（1200万）', ['十二万', '一億二千万', '一千二百'],
        'コンマは3けたごとに区切られています。12,340,000は8けたの数なので、4けた区切りにすると「1234万」となり、12は1200万を表します（コンマを見て十二万とまちがえないように！）。',
        { mode: 'mc', trap: '3けたごとのコンマと4けた区切りのちがい' });
    },
    function () { // T18 同一數字「不同數位」所代表數值相差多少倍
      return H.mkQ(2, '「4 840 000」という数で、左の「4」が表す大きさは、右の「4」が表す大きさの何倍ですか？',
        '100 倍', ['10 倍', '1000 倍', '2倍'],
        '左の4は百万の位（4 000 000）、右の4は万の位（40 000）にあり、2けたぶん違うので100倍です！',
        { mode: 'fill', trap: '同じ数字の位による何倍かの関係' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 近似值「最大與最小可能原數」相差多少？
      var base = H.pick([200000, 300000, 500000]);
      // 取至萬位：max = base + 4999, min = base - 5000 -> diff = 9999!
      return H.mkQ(3, 'ある整数を四捨五入して【万の位】までのがい数にすると約 ' + base.toLocaleString('en-US') + 'になります。考えられる一番大きい数と一番小さい数の差はいくつですか？',
        '9 999', ['10 000', '5 000', '9 000'],
        '一番大きい数は ' + (base + 4999).toLocaleString('en-US') + '、一番小さい数は ' + (base - 5000).toLocaleString('en-US') + 'で、差は 4999 + 5000 = 9 999 です！',
        { mode: 'word', trap: 'がい数の最大値と最小値の差 = 9999' });
    },
    function () { // T20 同時滿足「最大雙數」與「約至十萬位為某數」的數字卡推理
      return H.mkQ(3, '「0、2、4、6、7、9」を1枚ずつ使って、700 000 に最も近い6けたの【奇数】を作りましょう：',
        '702 469', ['697 420', '702 496', '697 240'],
        '700 000 に近い数を比べると、702 469（差 2 469）と 697 420（偶数なので×！6から始まる最大の奇数は 694 207 で差 5 793）になります。よって最も近い奇数は 702 469 です！',
        { mode: 'mc', trap: '最も近い数と奇数・偶数の条件' });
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
      return H.mkQ(1, '計算方法:' + n1 + '/' + d1 + ' ＋ ' + n2 + '/' + d2 + ' ＝ ？（約分して答えましょう）',
        ans, [H.frac(n1 + n2, d1 + d2), H.mixedFrac(n1 * 2 + n2 + 1, d2), H.frac(n1 + n2, d2)],
        '分母を通分すると ' + d2 + '：' + (n1 * 2) + '/' + d2 + ' + ' + n2 + '/' + d2 + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 基本異分母加法（互質分母）
      var pair = H.pick([[1, 2, 1, 3], [1, 3, 1, 4], [2, 3, 1, 4], [1, 4, 2, 5], [1, 3, 2, 5]]);
      var num = pair[0] * pair[3] + pair[2] * pair[1], den = pair[1] * pair[3];
      var ans = H.mixedFrac(num, den);
      return H.mkQ(1, '計算方法:' + pair[0] + '/' + pair[1] + ' ＋ ' + pair[2] + '/' + pair[3] + ' ＝ ？（約分して答えましょう）',
        ans, [H.frac(pair[0] + pair[2], pair[1] + pair[3]), H.mixedFrac(num + 1, den), H.mixedFrac(Math.abs(pair[0] * pair[3] - pair[2] * pair[1]), den)],
        '最小公倍数 = ' + den + ' で通分します：' + (pair[0] * pair[3]) + '/' + den + ' + ' + (pair[2] * pair[1]) + '/' + den + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 基本異分母減法
      var pair = H.pick([[3, 4, 1, 3], [5, 6, 1, 4], [4, 5, 1, 2], [7, 8, 1, 3], [5, 6, 2, 5]]);
      var num = pair[0] * pair[3] - pair[2] * pair[1], den = pair[1] * pair[3];
      var ans = H.mixedFrac(num, den);
      return H.mkQ(1, '計算方法:' + pair[0] + '/' + pair[1] + ' − ' + pair[2] + '/' + pair[3] + ' ＝ ？（約分して答えましょう）',
        ans, [H.frac(Math.max(1, pair[0] - pair[2]), Math.max(2, pair[1] - pair[3])), H.mixedFrac(num + 2, den), H.mixedFrac(pair[0] * pair[3] + pair[2] * pair[1], den)],
        '通分してひき算し、約分すると ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 異分母帶分數加法（不進位）
      var w1 = H.ri(1, 3), w2 = H.ri(1, 3);
      var ans = (w1 + w2) + ' と 5/6';
      return H.mkQ(1, '計算方法:' + w1 + ' と 1/2 ＋ ' + w2 + ' と 1/3 ＝ ？',
        ans, [(w1 + w2) + ' と 2/5', (w1 + w2 + 1) + ' と 1/6', (w1 + w2) + ' と 1/6'],
        '整数どうしをたすと ' + (w1 + w2) + '、分数を通分すると 3/6 + 2/6 = 5/6 で、合わせて ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 異分母帶分數加法（滿 1 進位）
      var w1 = H.ri(1, 3), w2 = H.ri(1, 2);
      // 3/4 + 2/3 = 17/12 = 1 又 5/12
      var ans = (w1 + w2 + 1) + ' と 5/12';
      return H.mkQ(1, '計算方法:' + w1 + ' と 3/4 ＋ ' + w2 + ' と 2/3 ＝ ？（約分して答えましょう）',
        ans, [(w1 + w2) + ' と 5/12', (w1 + w2) + ' と 5/7', (w1 + w2 + 1) + ' と 1/12'],
        '3/4 + 2/3 = 9/12 + 8/12 = 17/12 = 1 と 5/12、整数 (' + w1 + '+' + w2 + ') と合わせてくり上げると ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 異分母帶分數減法（不退位）
      var w1 = H.ri(3, 6), w2 = H.ri(1, 2);
      // 5/6 - 1/4 = 7/12
      var ans = (w1 - w2) + ' と 7/12';
      return H.mkQ(1, '計算方法:' + w1 + ' と 5/6 − ' + w2 + ' と 1/4 ＝ ？',
        ans, [(w1 - w2) + ' と 4/2', (w1 - w2) + ' と 1/3', (w1 - w2 - 1) + ' と 7/12'],
        '分母を12に通分：10/12 − 3/12 = 7/12、整数は ' + w1 + ' − ' + w2 + ' = ' + (w1 - w2) + '、答えは ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 三個異分母分數連加
      // 1/2 + 1/3 + 1/6 = 1; or 1/2 + 1/4 + 1/8 = 7/8; or 1/3 + 1/4 + 1/6 = 3/4
      var pack = H.pick([
        ['1/2 ＋ 1/4 ＋ 1/8', '7/8', '3/14', '5/8', '1'],
        ['1/3 ＋ 1/4 ＋ 1/6', '3/4', '3/13', '5/6', '7/12'],
        ['1/2 ＋ 1/3 ＋ 1/4', '1 と 1/12', '3/9', '11/12', '1 と 1/6']
      ]);
      return H.mkQ(1, '計算方法:' + pack[0] + ' ＝ ？（約分して答えましょう）', pack[1], [pack[2], pack[3], pack[4]],
        '3つの分母の最小公倍数を見つけて一度に通分して足し、約分すると ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T08 整數減分數（借 1 化假分數）
      var w = H.ri(3, 7), d = H.pick([5, 6, 8, 9]), n = H.ri(1, d - 1);
      var ans = (w - 1) + ' また ' + H.frac(d - n, d);
      return H.mkQ(1, '計算方法:' + w + ' − ' + H.frac(n, d) + ' ＝ ？（約分して答えましょう）',
        ans, [w + ' また ' + H.frac(d - n, d), (w - 1) + ' また ' + H.frac(n, d), (w - 1) + ''],
        '取ってみろ ' + w + ' から1をくり下げて ' + (w - 1) + ' また ' + d + '/' + d + 'にしてひくと ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 找兩個分母的最小公分母（L.C.M.）
      var pair = H.pick([[6, 8, 24], [4, 6, 12], [6, 9, 18], [8, 12, 24], [9, 12, 36]]);
      return H.mkQ(1, '「1/' + pair[0] + ' ＋ 1/' + pair[1] + '」を計算するとき、どの【最小の共通な分母】で通分するのが一番べんりですか？',
        String(pair[2]), [String(pair[0] * pair[1]), String(pair[0] + pair[1]), String(H.gcd(pair[0], pair[1]))],
        pair[0] + ' そして ' + pair[1] + ' の最小公倍数は ' + pair[2] + '。', { mode: 'mc' });
    },
    function () { // T10 絲帶接駁總長度（米）
      var nm = H.pick(H.NAMES);
      var w1 = H.ri(1, 2), w2 = H.ri(1, 2);
      var ans = (w1 + w2) + ' と 11/12 m';
      return H.mkQ(1, nm + '赤いリボンが ' + w1 + ' と 1/4 m、青いリボンが ' + w2 + ' と 2/3 mあります。2本のリボンの長さは合わせて何 m ですか？',
        ans, [(w1 + w2) + ' と 3/7 m', (w1 + w2 + 1) + ' と 1/12 m', (w1 + w2) + ' と 5/12 m'],
        '1/4 + 2/3 = 3/12 + 8/12 = 11/12 なので、合わせて ' + ans + '。', { mode: 'word' });
    },
    function () { // T11 果汁飲用後餘下多少升
      var w = H.ri(2, 4);
      // w 又 3/4 - 2/5 = w 又 7/20
      var ans = w + ' と 7/20 L';
      return H.mkQ(1, 'れいぞう庫に牛乳が ' + w + ' と 3/4 L あり、' + H.pick(H.NAMES) + '朝ごはんに 2/5 L 飲みました。残りの牛乳は何 L ですか？',
        ans, [w + ' と 1/1 L', (w - 1) + ' と 7/20 L', w + ' と 11/20 L'],
        '分母を20に通分：15/20 − 8/20 = 7/20 なので、残りは ' + ans + '。', { mode: 'word' });
    },
    function () { // T12 異分母分數比較大小（差多少）
      return H.mkQ(1, '「5/6」は「3/4」よりどれだけ大きいですか？（約分して答えましょう）',
        '1/12', ['2/2', '1/6', '1/4'],
        '5/6 − 3/4 = 10/12 − 9/12 = 1/12。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 帶分數退位減法（分數不夠減須向整數借 1！）
      var w1 = H.ri(4, 7), w2 = H.ri(1, 2);
      // w1 又 1/4 - w2 又 2/3 = (w1-w2-1) 又 (15-8)/12 = (w1-w2-1) 又 7/12
      var ans = (w1 - w2 - 1) + ' と 7/12';
      var wrong = (w1 - w2) + ' と 5/12';
      return H.mkQ(2, '計算方法:' + w1 + ' と 1/4 − ' + w2 + ' と 2/3 ＝ ？（約分して答えましょう）',
        ans, [wrong, (w1 - w2) + ' と 7/12', (w1 - w2 - 1) + ' と 5/12'],
        'くり下がりのひき算のワナ！3/12 から 8/12 はひけないので、整数から1をくり下げて 15/12 にしてひきます（15/12 − 8/12 = 7/12）。逆にして大きい方から小さい方をひくミスに注意： ' + wrong + '！',
        { mode: 'mc', trap: '分母が違う帯分数のくり下がり' });
    },
    function () { // T14 加減混合去括號變號陷阱（a - (b + c) vs a - (b - c)）
      // 4 - (1 又 1/2 + 3/4) = 4 - 2 又 1/4 = 1 又 3/4
      return H.mkQ(2, '計算しましょう：4 − (1 と 1/2 ＋ 3/4) ＝ ？（約分して答えましょう）',
        '1 と 3/4', ['3 と 1/4', '2 と 1/4', '1 と 1/4'],
        'まずかっこ内を計算します：1 と 2/4 + 3/4 = 2 と 1/4。次に 4 − 2 と 1/4 = 1 と 3/4（かっこを見落として 4 − 1 と 1/2 + 3/4 = 3 と 1/4 とまちがえないように！）。',
        { mode: 'fill', trap: 'かっこの優先とひき算のあとのたし算' });
    },
    function () { // T15 逆向比較（A 比 B 少 X，已知 A 求 B！）
      var p = H.pickTwo(H.NAMES);
      // A = 2 又 3/5 kg，比 B 少 3/4 kg -> B = 2 又 3/5 + 3/4 = 3 又 7/20 kg
      return H.mkQ(2, p[0] + 'さんのランドセルの重さは 2 と 3/5 kg で、' + p[1] + 'さんのランドセルより 3/4 kg【軽い】です。' + p[1] + 'さんのランドセルの重さは何 kg ですか？',
        '3 と 7/20 kg', ['1 と 17/20 kg', '2 と 17/20 kg', '3 と 3/20 kg'],
        '逆思考のひっかけ！' + p[0] + 'より軽いので、' + p[1] + 'の方が重いので、たし算を使います：2と12/20 + 15/20 = 3と7/20 kg（「軽い」を見てひき算しないように！）。',
        { mode: 'word', trap: '逆思考：AはBよりX軽いとき、Bを求める' });
    },
    function () { // T16 分母相加常見錯法辨析（1/2 + 1/3 ≠ 2/5！）
      return H.mkQ(2, H.pick(H.NAMES) + '「2/5 ＋ 1/3」を計算するとき、分子どうし、分母どうしをそのまま足して「3/8」にしてしまいました。正しい答えは「3/8」より大きいですか、小さいですか。また、どれだけ大きいか（小さいか）答えましょう。',
        '大きい、43/120 大きい', ['同じ大きさ', '小さい、1/15 小さい', '大きい、11/15 大きい'],
        '正解：2/5 + 1/3 = 6/15 + 5/15 = 11/15；11/15 − 3/8 = 88/120 − 45/120 = 43/120！分母どうしをそのまま足してはいけません。',
        { mode: 'mc', trap: '分子・分母を別々に足す誤りの解説' });
    },
    function () { // T17 帶分數單位混用（小時與分鐘：1 又 1/4 小時 ＋ 40 分鐘）
      return H.mkQ(2, H.pick(H.NAMES) + '国語の復習に 1と1/4 時間、算数の復習に 40 分かかりました。合わせて何【時間】復習しましたか。（最も簡単な帯分数で答えましょう）',
        '1と11/12 時間', ['1と41/60 時間', '2と1/12 時間', '1と3/4 時間'],
        'まず 40 分を時間に直します：40/60 = 2/3 時間；1と1/4 + 2/3 = 1と3/12 + 8/12 = 1と11/12 時間。',
        { mode: 'word', trap: '分数の時間と分の単位の混同' });
    },
    function () { // T18 結果忘記「約至最簡」扣分陷阱！
      // 5/12 + 1/4 = 8/12 = 2/3
      return H.mkQ(2, '計算しましょう：5/12 ＋ 1/4 ＝ ？（分数の答えは必ず最後まで約分しましょう）',
        '2/3', ['8/12', '6/16', '3/4'],
        '5/12 + 3/12 = 8/12 ですが、小4以上の算数では必ず最後まで約分して 2/3 にします（8/12 のまま書くと減点や0点になります）。',
        { mode: 'mc', trap: '分数の答えは必ず最後まで約分する' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 兩段剪繩再比較（先算總用去再求餘下）
      // 原長 5 米，第一次剪 1 又 5/6 米，第二次比第一次多剪 1/4 米，還餘多少米？
      // 第2次 = 1 又 10/12 + 3/12 = 2 又 1/12；共用 = 3 又 11/12；餘 = 1 又 1/12 米
      return H.mkQ(3, '長さ 5 m のリボンがあります。1回目に 1と5/6 m 切り取り、2回目は1回目より 1/4 m 多く切り取りました。このリボンは残り何 m ですか。（かっこを使った式で求めましょう）',
        '1と1/12 m', ['2と11/12 m', '1と11/12 m', '3と1/12 m'],
        '2回目に切り取った長さは 1と5/6 + 1/4 = 2と1/12 m；残り ＝ 5 − (1と5/6 + 2と1/12) = 5 − 3と11/12 = 1と1/12 m。',
        { mode: 'word', trap: '多段階の比較＋かっこを使った式' });
    },
    function () { // T20 湊整巧算（交換律配同分母先加！）
      // (3 又 5/8 + 2 又 4/9) + (1 又 3/8 - 4/9) = 5 + 2 = 7!
      var w1 = H.ri(2, 4), w2 = H.ri(1, 3), w3 = H.ri(1, 2);
      var ans = w1 + w2 + w3 + 1;
      return H.mkQ(3, 'くふうして計算：' + w1 + ' と5/8 ＋ ' + w2 + ' と4/9 ＋ ' + w3 + ' と3/8 − 4/9 ＝ ？',
        String(ans), [String(ans - 1), ans + ' と1/8', String(ans + 1)],
        'たし算の交換法則を使って同じ分母どうしを組み合わせます：(' + w1 + ' と5/8 + ' + w3 + ' と3/8) + (' + w2 + ' と4/9 − 4/9) = ' + (w1 + w3 + 1) + ' + ' + w2 + ' = ' + ans + '！',
        { mode: 'fill', trap: '同じ分母で整数を作る計算の工夫' });
    }
  ];

  // =========================================================================
  // 03. MATH-P5-03-FRACMUL：分數乘法與交叉約分（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-03-FRACMUL'] = [
    function () { // T01 分數乘整數
      var d = H.pick([4, 5, 6, 8]), n = H.ri(1, d - 1), k = d * H.ri(2, 4);
      var ans = (n * k) / d;
      return H.mkQ(1, '計算方法:' + H.frac(n, d) + ' × ' + k + ' ＝ ？',
        String(ans), [String(ans + n), H.frac(n, d * k), String(k - n)],
        '整数と分母を先に約分します：' + k + ' ÷ ' + d + ' = ' + (k / d) + '、それに分子をかけて ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 真分數乘真分數（可交叉約分）
      var pack = H.pick([
        ['3/4 × 8/9', '2/3', '24/36', '1/3', '3/2'],
        ['5/6 × 3/10', '1/4', '15/60', '1/2', '3/4'],
        ['4/7 × 14/15', '8/15', '56/105', '4/15', '7/15'],
        ['6/11 × 22/27', '4/9', '132/297', '2/9', '8/9']
      ]);
      return H.mkQ(1, '計算方法:' + pack[0] + ' ＝ ？（先に斜めに約分して、最も簡単な分数で答えましょう）',
        pack[1], [pack[2], pack[3], pack[4]],
        '分子と分母を先に斜めに約分してからかけると、最も簡単な答えは ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T03 帶分數乘整數（先化假分數！）
      var w = H.ri(1, 3), d = H.pick([4, 5, 6]), n = 1, k = d * 2;
      var ans = (w * d + n) * 2;
      return H.mkQ(1, '計算方法:' + w + ' また ' + n + '/' + d + ' × ' + k + ' ＝ ？',
        String(ans), [String(w * k + n), String(ans - 2), String(ans + d)],
        'まず帯分数を仮分数 ' + (w * d + n) + '/' + d + 'に直し、 ' + k + ' と約分すると ' + ans + 'になります（整数部分だけをかけないように！）。', { mode: 'fill' });
    },
    function () { // T04 帶分數乘真分數
      // 2 又 2/5 × 5/8 = 12/5 × 5/8 = 3/2 = 1 又 1/2
      var pack = H.pick([
        ['2と2/5 × 5/8', '1と1/2', '2 と 1/4', '3/4', '1 と 1/4'],
        ['1と3/7 × 7/15', '2/3', '1と1/5', '1/3', '1 と 2/3'],
        ['3と1/3 × 3/5', '2', '3と1/5', '1 と 2/3', '3']
      ]);
      return H.mkQ(1, '計算方法:' + pack[0] + ' ＝ ？（約分して答えましょう）', pack[1], [pack[2], pack[3], pack[4]],
        'まず帯分数を仮分数に直してから、斜めに約分して計算すると ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數乘帶分數
      var pack = H.pick([
        ['1と1/2 × 1と1/3', '2', '1 と 1/6', '2と1/6', '1 と 2/3'],
        ['2と1/4 × 1と1/3', '3', '2と1/12', '2と1/3', '3 と 1/4'],
        ['1と3/5 × 1と1/4', '2', '1と3/20', '2と3/20', '1と4/5']
      ]);
      return H.mkQ(1, '計算方法:' + pack[0] + ' ＝ ？（約分して答えましょう）', pack[1], [pack[2], pack[3], pack[4]],
        '2つの帯分数を両方とも仮分数に直してから斜めに約分してかけます（整数どうし、分数どうしをかけてはいけません！）。答えは ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T06 三個分數連乘
      var pack = H.pick([
        ['2/3 × 3/4 × 4/5', '2/5', '1/5', '3/5', '24/60'],
        ['3/5 × 5/7 × 7/9', '1/3', '3/9', '2/3', '1/9'],
        ['4/9 × 3/8 × 6/5', '1/5', '2/5', '3/10', '72/360']
      ]);
      return H.mkQ(1, '計算方法:' + pack[0] + ' ＝ ？（約分して答えましょう）', pack[1], [pack[2], pack[3], pack[4]],
        '3つの分数のかけ算は、同じ約数を一度に斜めに約分でき、答えは ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T07 求一個數的幾分之幾（一步應用題）
      var tot = H.pick([36, 48, 60, 72]);
      var num = H.pick([2, 3, 5]), den = H.pick([4, 6]);
      if (num >= den) num = den - 1;
      var ans = (tot * num) / den;
      return H.mkQ(1, '図書コーナーに全部で ' + tot + ' 冊の物語の本があり、そのうち ' + H.frac(num, den) + ' が日本語の本です。日本語の本は何冊ありますか。',
        ans + ' 冊', [(tot - ans) + ' 冊', (ans + 4) + ' 冊', Math.round(tot / den) + ' 冊'],
        tot + ' × ' + H.frac(num, den) + ' = ' + ans + ' 冊。', { mode: 'fill' });
    },
    function () { // T08 分數單位換算（小時化分鐘 / 米化厘米）
      var f = H.pick([[3, 4, 45], [2, 3, 40], [5, 6, 50], [7, 12, 35], [4, 5, 48]]);
      return H.mkQ(1, f[0] + '/' + f[1] + ' 時間は何分ですか。',
        f[2] + ' 分', [(f[2] + 10) + ' 分', (60 - f[2]) + ' 分', (f[0] * 10) + ' 分'],
        '1 時間 = 60 分：' + f[0] + '/' + f[1] + ' × 60 = ' + f[2] + ' 分です。', { mode: 'fill' });
    },
    function () { // T09 長方形面積（分數長 × 分數闊）
      var ans = '3と3/4 m²';
      return H.mkQ(1, '縦 2と1/2 m、横 1と1/2 m の長方形のキャンバスがあります。面積は何 m² ですか。',
        ans, ['2と1/4 m²', '4 m²', '8 m²'],
        '5/2 × 3/2 = 15/4 = 3と3/4 m²（2×1 と 1/2×1/2 で 2と1/4 と間違えないように！）。', { mode: 'fill' });
    },
    function () { // T10 乘以真分數積變小、乘以大於 1 的假分數積變大
      return H.mkQ(1, '計算せずに、次のうち積が 3/5 より【小さく】なる式はどれか選びましょう。',
        '3/5 × 4/7', ['3/5 × 7/4', '3/5 × 1と1/3', '3/5 × 5/5'],
        '1より小さい真分数（4/7）をかけると、積はもとの数より小さくなります。1より大きい数をかけると大きくなります。', { mode: 'mc' });
    },
    function () { // T11 求餘下數量（總數 × (1 − 用去分數)）
      var tot = H.pick([40, 48, 64, 80]);
      var ans = (tot * 5) / 8;
      return H.mkQ(1, H.pick(H.NAMES) + 'はい ' + tot + ' 円のおこづかいから、全体の 3/8 を使って文房具を買いました。残りは何円ですか。',
        ans + ' ユアン', [(tot - ans) + ' ユアン', (ans - 5) + ' ユアン', (tot / 8) + ' ユアン'],
        '残りは全体の 1 − 3/8 = 5/8 なので、残りは ' + tot + ' × 5/8 = ' + ans + ' 円です。', { mode: 'word' });
    },
    function () { // T12 買幾包相同重量的食物（帶分數乘整數應用）
      var bags = H.pick([4, 6, 8]);
      var ans = (bags * 3) / 4; // 每包 3/4 kg
      return H.mkQ(1, '1袋 3/4 kg のお米が' + H.pick(H.ADULTS) + 'お店で ' + bags + ' 袋あります。全部で何 kg ですか。',
        H.mixedFrac(bags * 3, 4) + ' キログラム', [H.mixedFrac(bags, 4) + ' キログラム', (bags + 3) + ' キログラム', (ans + 1) + ' キログラム'],
        '3/4 × ' + bags + ' = ' + H.mixedFrac(bags * 3, 4) + ' kg「重い」です。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 「吃去 1/4 公斤」vs「吃去整盒的 1/4」經典對比陷阱！
      var tot = H.pick([2, 3, 4]);
      var ans = (tot - 1) + ' と3/4 kg';
      var wrong = H.mixedFrac(tot * 3, 4) + ' キログラム';
      return H.mkQ(2, '1パックのいちごの重さは ' + tot + ' kg です。家族が【1/4 kg】（単位がついていることに注意！）食べました。残りは何 kg ですか。',
        ans, [wrong, '1/4 kg', (tot - 1) + ' と 1/4 kg'],
        '定番のひっかけ問題！「1/4 kg」のように単位がついているときは実際の重さを表すので、ひき算を使います：' + tot + ' − 1/4 = ' + ans + '（「kg」がないときだけかけ算で ' + wrong + '！）。',
        { mode: 'mc', trap: '分数の「単位あり（ひき算）」vs「単位なし（かけ算）」' });
    },
    function () { // T14 帶分數乘帶分數切忌「整數乘整數、分數乘分數」！
      return H.mkQ(2, H.pick(H.NAMES) + '「2と1/2 × 2と1/2」を計算するとき、「2×2 ＋ 1/2×1/2 = 4と1/4」と書いてしまいました。正しい答えは間違えた答えよりどれだけ大きいですか。',
        '2', ['0（正しく計算できている）', '1 と 3/4', '1'],
        '正解：5/2 × 5/2 = 25/4 = 6と1/4；4と1/4 より 2 大きい（帯分数のかけ算は必ず先に仮分数に直しましょう！）。',
        { mode: 'mc', trap: '帯分数のかけ算で整数と分数を分けてかけてはいけない' });
    },
    function () { // T15 連續「佔餘下的幾分之幾」（先算餘下再乘！）
      var tot = H.pick([60, 90, 120]);
      // 第一天看 1/3（餘 2/3），第二天看餘下的 1/4（= 2/3 × 1/4 = 1/6），問第二天看多少頁
      var day2 = tot / 6;
      return H.mkQ(2, H.pick(H.NAMES) + '全部で ' + tot + ' ページのまんががあります。1日目に全体の 1/3 を読み、2日目に【残りの】1/4 を読みました。2日目は何ページ読みましたか。',
        day2 + ' ページ', [(tot / 4) + ' ページ', (tot / 3) + ' ページ', (tot / 2) + ' ページ'],
        '1日目の後の残りは ' + tot + ' × (1 − 1/3) = ' + (tot * 2 / 3) + ' ページ；2日目に読んだのは ' + (tot * 2 / 3) + ' × 1/4 = ' + day2 + ' ページ（そのまま ' + tot + ' × 1/4！）。',
        { mode: 'word', trap: '分数の「残りの何分のいくつ」' });
    },
    function () { // T16 隱藏數量（「半打」/「一打」乘分數重量）
      var ans = '4と1/2 kg'; // 12 × 3/8 = 9/2 = 4 又 1/2
      return H.mkQ(2, '1個 3/8 kg のかんづめを【1ダース】買いました。全部で何 kg ですか。',
        ans, ['2と1/4 kg', '3と3/8 kg', '9 kg'],
        'かくされた数「1ダース = 12個」：3/8 × 12 = 9/2 = 4と1/2 kg。',
        { mode: 'fill', trap: 'かくされた数：1ダース = 12' });
    },
    function () { // T17 乘法分配律巧算（(3/4 + 2/5) × 20）
      var ans = 15 + 8; // 23
      return H.mkQ(2, '計算しましょう：(3/4 ＋ 2/5) × 20 ＝ ？',
        String(ans), ['17', '20', '25'],
        'かけ算の分配法則を使ってそれぞれ約分します：3/4 × 20 + 2/5 × 20 = 15 + 8 = 23。',
        { mode: 'fill', trap: '分数のかけ算の分配法則' });
    },
    function () { // T18 先乘後減 vs 括號優先（5/6 − 1/6 × 3）
      return H.mkQ(2, '計算しましょう：5/6 − 1/6 × 3 ＝ ？（最後まで約分しましょう）',
        '1/3', ['2', '2/3', '1/2'],
        'かけ算・わり算が先のひっかけ問題！先に 1/6 × 3 = 1/2 を計算し、次に 5/6 − 3/6 = 2/6 = 1/3 と計算します（先にひいて 4/6 × 3 = 2 にしないように！）。',
        { mode: 'mc', trap: 'かけ算が先（左からの誤算に注意）' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 連續減去「餘下分數」求最後剩餘
      var tot = H.pick([80, 120, 160]);
      // 用去 1/4（餘 3/4），再用去餘下的 1/3（餘 3/4 × 2/3 = 1/2）
      var left = tot / 2;
      return H.mkQ(3, '水そうに ' + tot + ' L の水が入っています。午前に全体の 1/4 を使い、午後に【残りの】1/3 を使いました。最後に水は何 L 残っていますか。（かっこを使った式で求めましょう）',
        left + ' L', [H.fmt(H.rd(tot * (1 - 1 / 4 - 1 / 3), 1)) + ' L', (tot / 4) + ' L', (tot * 3 / 4) + ' L'],
        '式：' + tot + ' × (1 − 1/4) × (1 − 1/3) = ' + tot + ' × 3/4 × 2/3 = ' + left + ' L です。',
        { mode: 'word', trap: '2段階の「残りの割合」をかける問題' });
    },
    function () { // T20 提取公因數巧算（3/7 × 11 + 3/7 × 3）
      var a = H.ri(5, 11), b = 14 - a;
      var num = H.pick([2, 3, 4, 5]);
      var ans = num * 2;
      return H.mkQ(3, 'くふうして計算：' + num + '/7 × ' + a + ' ＋ ' + num + '/7 × ' + b + ' ＝ ？',
        String(ans), [String(ans + num), String(num), String(ans - 1)],
        '共通因数 ' + num + '/7：' + num + '/7 × (' + a + ' + ' + b + ') = ' + num + '/7 × 14 = ' + ans + '！',
        { mode: 'fill', trap: '分数の共通因数でまとめる工夫' });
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
      return H.mkQ(1, '計算方法:' + a + ' ÷ ' + n + '/' + d + ' ＝ ？',
        String(ans), [H.mixedFrac(a * n, d), String(Math.round(ans / 2)), String(ans + d)],
        '分数でわる計算は、その逆数をかけるのと同じです：' + a + ' × ' + d + '/' + n + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 真分數除以整數
      var n = H.pick([4, 6, 8, 9]), d = n + H.pick([1, 3, 5]);
      var g = H.gcd(n, d); n /= g; d /= g;
      var k = H.pick([2, 3]);
      var ans = H.frac(n, d * k);
      return H.mkQ(1, '計算方法:' + n + '/' + d + ' ÷ ' + k + ' ＝ ？（約分して答えましょう）',
        ans, [H.mixedFrac(n * k, d), H.frac(n, d), H.frac(n + 1, d * k)],
        '÷ ' + k + ' は × 1/' + k + '：' + n + '/' + d + ' × 1/' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 真分數除以真分數（倒數交叉約分）
      var pack = H.pick([
        ['3/4 ÷ 9/8', '2/3', '27/32', '3/2', '1/3'],
        ['5/6 ÷ 5/12', '2', '1/2', '25/72', '4'],
        ['4/9 ÷ 2/3', '2/3', '8/27', '3/2', '1/3'],
        ['7/8 ÷ 7/4', '1/2', '2', '49/32', '1/4']
      ]);
      return H.mkQ(1, '計算方法:' + pack[0] + ' ＝ ？（約分して答えましょう）', pack[1], [pack[2], pack[3], pack[4]],
        'わられる数はそのままで、「÷」を「×」にし、わる数の分母と分子を入れかえて約分すると ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T04 帶分數除以整數
      var pack = H.pick([
        ['2と2/5 ÷ 4', '3/5', '2と1/10', '9と3/5', '2/5'],
        ['3と1/3 ÷ 5', '2/3', '16と2/3', '3/5', '1 と 2/3'],
        ['4と1/2 ÷ 3', '1と1/2', '13と1/2', '1 と 1/6', '2と1/2']
      ]);
      return H.mkQ(1, '計算方法:' + pack[0] + ' ＝ ？（約分して答えましょう）', pack[1], [pack[2], pack[3], pack[4]],
        'まず帯分数を仮分数に直してから、整数の逆数をかけて約分すると ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數除以帶分數
      var pack = H.pick([
        ['2と1/4 ÷ 1と1/2', '1と1/2', '2と1/2', '3と3/8', '2/3'],
        ['3と1/3 ÷ 1と2/3', '2', '3', '1/2', '5と5/9'],
        ['2と2/5 ÷ 1と1/5', '2', '2と2/25', '1/2', '3']
      ]);
      return H.mkQ(1, '計算方法:' + pack[0] + ' ＝ ？（約分して答えましょう）', pack[1], [pack[2], pack[3], pack[4]],
        '2つの帯分数をどちらも先に仮分数に直してから、逆数のかけ算にして約分すると ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T06 認識「倒數」（哪個數的倒數是 3/7？）
      var pair = H.pick([['2と1/3', '3/7'], ['1と2/5', '5/7'], ['1 と 3/4', '4/7']]);
      return H.mkQ(1, '帯分数「' + pair[0] + '」の逆数は何ですか。',
        pair[1], ['2と3/1', '7/3', '1/2'],
        'まず帯分数を仮分数に直し、分母と分子を入れかえると、逆数は ' + pair[1] + 'になります（2つの数をかけると必ず 1 になります）。', { mode: 'mc' });
    },
    function () { // T07 包含除法應用（每袋裝幾分之幾公斤，共可裝多少袋）
      var cap = H.pick([[3, 4], [2, 5], [3, 5]]);
      var bags = H.ri(6, 12);
      var tot = H.mixedFrac(cap[0] * bags, cap[1]);
      return H.mkQ(1, 'お米屋さんに ' + tot + ' kg のお米があり、 ' + cap[0] + '/' + cap[1] + ' kg ずつふくろに詰めると、ちょうど何ふくろできますか？',
        bags + ' ふくろ', [(bags + 2) + ' ふくろ', (bags - 1) + ' ふくろ', Math.round(bags / 2) + ' ふくろ'],
        'ふくろの数 ＝ ' + tot + ' ÷ ' + cap[0] + '/' + cap[1] + ' = ' + bags + ' ふくろ。', { mode: 'word' });
    },
    function () { // T08 分數乘除混合（3/4 × 2/5 ÷ 3/10）
      return H.mkQ(1, '計算しましょう：3/4 × 2/5 ÷ 3/10 ＝ ？（約分して最も簡単な分数で答えましょう）',
        '1', ['9/100', '2', '1/2'],
        'すべてかけ算に直します：3/4 × 2/5 × 10/3 = 1。', { mode: 'fill' });
    },
    function () { // T09 分數四則混合（先除後加）
      // 1/2 + 3/4 ÷ 3/2 = 1/2 + 1/2 = 1
      return H.mkQ(1, '計算しましょう：1/2 ＋ 3/4 ÷ 3/2 ＝ ？（約分して最も簡単な分数で答えましょう）',
        '1', ['5/6', '1 と 1/4', '3/4'],
        '先にわり算 3/4 × 2/3 = 1/2 を計算し、次に 1/2 + 1/2 = 1 を計算します。', { mode: 'fill' });
    },
    function () { // T10 括號優先的分數混合運算
      // (2/3 + 1/6) ÷ 5/6 = (5/6) × (6/5) = 1
      return H.mkQ(1, '計算しましょう：(2/3 ＋ 1/6) ÷ 5/6 ＝ ？',
        '1', ['13/15', '25/36', '2'],
        '先にかっこの中の 4/6 + 1/6 = 5/6 を計算し、それを 5/6 でわると 1 になります。', { mode: 'fill' });
    },
    function () { // T11 已知長方形面積與長，求闊（分數除法）
      // 面積 3 又 3/4 m²，長 2 又 1/2 m -> 闊 = 15/4 × 2/5 = 3/2 = 1 又 1/2 m
      return H.mkQ(1, '長方形の花だんの面積が 3と3/4 m²、たてが 2と1/2 m のとき、横は何 m ですか？',
        '1と1/2 m', ['1と1/4 m', '9と3/8 m', '2 m'],
        '横 ＝ 面積 ÷ たて ＝ 15/4 ÷ 5/2 = 15/4 × 2/5 = 1と1/2 m。', { mode: 'word' });
    },
    function () { // T12 商的大小規律判斷（除以真分數商變大！）
      return H.mkQ(1, '次のうち、計算の結果が 4/5【より大きく】なる式はどれですか？',
        '4/5 ÷ 2/3', ['4/5 × 2/3', '4/5 ÷ 3/2', '4/5 ÷ 1と1/4'],
        '1より小さい真分数（2/3）でわることは、1より大きい逆数（3/2）をかけることと同じなので、商はもとの数より大きくなります！', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 分數包含除法「餘下多少升」（切忌把分數商的小數／真分數部分當餘數！）
      // 2 升 ÷ 3/5 升 = 10/3 = 3 又 1/3 瓶 -> 最多 3 瓶，餘下 = 2 - 3 × 3/5 = 1/5 升（絕非 1/3 升！）
      return H.mkQ(2, H.pick(H.ADULTS) + '2 L のジュースを 3/5 L ずつびんにつめると、最大で何本いっぱいになりますか？また、ジュースは何 L あまりますか？',
        '3 本、あまり 1/5 L', ['3 本、あまり 1/3 L', '4 本、あまり 0 L', '3 本、あまり 2/5 L'],
        '要注意のひっかけ問題！2 ÷ 3/5 = 3と1/3 本ですが、この「1/3」は 1/3 本のことで、1/3 L ではありません！実際のあまりは 2 − 3 × 3/5 = 1/5 L（または 1/3 × 3/5 = 1/5 L）です！',
        { mode: 'mc', trap: '分数のわり算のあまりのひっかけ（1/3 本 ≠ 1/3 L）' });
    },
    function () { // T14 連除陷阱：a ÷ b ÷ c（兩個除數都要翻轉，絕不可先把後面相除！）
      // 3/4 ÷ 1/2 ÷ 3/2 = 3/4 × 2 × 2/3 = 1 (vs wrong 3/4 ÷ (1/2÷3/2) = 9/4)
      return H.mkQ(2, '計算しましょう：3/4 ÷ 1/2 ÷ 3/2 ＝ ？（約分して最も簡単な分数で答えましょう）',
        '1', ['2 と 1/4', '9/16', '1/2'],
        '左から順に、2つのわる数をそれぞれ逆数のかけ算に直します：3/4 × 2/1 × 2/3 = 1（わり算には結合のきまりがないので、先に 1/2 ÷ 3/2 を計算してはいけません！）。',
        { mode: 'mc', trap: '分数の連続するわり算では後ろの2つを先にまとめて計算できない' });
    },
    function () { // T15 逆向求原總數（已知幾分之幾對應多少，求全部）
      var part = H.pick([18, 24, 30, 36]);
      var tot = (part * 5) / 3;
      return H.mkQ(2, H.pick(H.NAMES) + '物語の本を全体の 3/5 読んだところ、ちょうど ' + part + ' ページ読みました。この本は全部で何ページありますか？',
        tot + ' ページ', [H.fmt(H.rd(part * 3 / 5, 1)) + ' ページ', (tot - part) + ' ページ', (part + 20) + ' ページ'],
        '部分から全体を求めるときはわり算を使います：' + part + ' ÷ 3/5 = ' + part + ' × 5/3 = ' + tot + ' ページ（そのまま 3/5 をかけてはいけません！）。',
        { mode: 'fill', trap: '部分の割合から全体を求める問題' });
    },
    function () { // T16 「0 沒有倒數，1 的倒數是 1」（概念辨析）
      return H.mkQ(2, '「逆数」についての説明で、【まちがっている】ものはどれですか？',
        '0 の逆数は 0 である',
        ['1 の逆数は 1 である', '真分数の逆数は必ず 1 より大きくなる', '互いに逆数である2つの数をかけると、積は必ず 1 になる'],
        'どんな数に 0 をかけても 1 にはならず（また分母を 0 にすることもできないため）、0 には逆数がありません！',
        { mode: 'mc', trap: '0 に逆数はない' });
    },
    function () { // T17 陷阱：問「平均每小時走幾公里」vs「走 1 公里要幾小時」（誰是被除數！）
      // 3/4 小時走了 3 公里 -> 每小時 = 3 ÷ 3/4 = 4 公里；走 1 公里 = 3/4 ÷ 3 = 1/4 小時
      return H.mkQ(2, H.pick(H.NAMES) + '3 km 歩くのに 3/4 時間かかりました。平均して【1 km 歩くのに】何時間かかりますか？',
        '1/4 時間', ['4 時間', '2と1/4 時間', '3/4 時間'],
        '求めたい単位が「時間」であることをよく確認しましょう！時間を求めるので「時間」をわられる数にします：3/4 ÷ 3 = 1/4 時間（3 ÷ 3/4 = 4 は時速 4 km のことです！）。',
        { mode: 'mc', trap: '分数の単位量あたりの大きさ：わられる数とわる数の区別' });
    },
    function () { // T18 忘記化簡或誤把被除數翻轉陷阱
      return H.mkQ(2, '「2/3 ÷ 4/5」を計算するとき、次の式の中で【正しい】ものはどれですか？',
        '2/3 × 5/4', ['3/2 × 4/5', '3/2 × 5/4', '2/3 × 4/5'],
        '分数のわり算のポイント：「前はそのまま、÷を×に、後ろを逆数に」します。わる数の 4/5 だけをひっくり返して 5/4 にします。',
        { mode: 'mc', trap: 'わられる数をひっくり返してはいけない' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 已知「餘下數量」逆推原總量（除以 (1 − 3/8)！）
      var left = H.pick([25, 35, 45, 55]); // 餘下佔 5/8 -> 原 = left × 8 / 5
      var tot = (left * 8) / 5;
      return H.mkQ(3, '工事でサイクリングロードを作っています。全体の 3/8 が終わり、まだ ' + left + ' km 残っています。このサイクリングロードは全部で何 km ですか？（かっこを使った式で求めましょう）',
        tot + ' km', [H.fmt(H.rd(left * 8 / 3, 1)) + ' km', (left + 15) + ' km', (tot - left) + ' km'],
        '残りの ' + left + ' km は全体の (1 − 3/8) = 5/8 にあたります；全体 ＝ ' + left + ' ÷ (1 − 3/8) = ' + tot + ' km。',
        { mode: 'word', trap: '残りの量から全体の長さを逆算する' });
    },
    function () { // T20 複雜分數四則混合（括號＋先乘除後加減）
      // (3 又 1/2 - 1 又 3/4) ÷ 7/8 + 1/2 = (7/4 × 8/7) + 1/2 = 2 + 1/2 = 2 又 1/2
      return H.mkQ(3, '計算しましょう：(3と1/2 − 1と3/4) ÷ 7/8 ＋ 1/2 ＝ ？（約分して最も簡単な分数で答えましょう）',
        '2と1/2', ['2', '1と1/2', '3と1/2'],
        'かっこの中：3と2/4 − 1と3/4 = 1と3/4 = 7/4；次にわり算：7/4 × 8/7 = 2；最後に 1/2 をたして 2と1/2 になります。',
        { mode: 'word', trap: '帯分数のくり下がり＋逆数のわり算＋たし算の混合問題' });
    }
  ];

  // =========================================================================
  // 05. MATH-P5-05-DEC3：千分位認識與小數、分數互化（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-05-DEC3'] = [
    function () { // T01 認識千分位數位
      var d = H.ri(2, 9);
      return H.mkQ(1, '小数「4.18' + d + '」で、数字「' + d + '」は何の位ですか？',
        '小数第3位', ['小数第2位', '小数第1位', '小数第4位'],
        '小数点のすぐ右が小数第1位（1/10の位）、次が小数第2位（1/100の位）、3番目が小数第3位（1/1000の位）です。', { mode: 'fill' });
    },
    function () { // T02 千分位數字代表數值
      var d = H.ri(2, 9);
      return H.mkQ(1, '「7.05' + d + '」で、数字「' + d + '」はいくつを表していますか？',
        '0.00' + d, ['0.0' + d, '0.' + d, String(d * 1000)],
        d + ' は小数第3位にあり、表す数は ' + d + '/1000 ＝ 0.00' + d + '。', { mode: 'mc' });
    },
    function () { // T03 三位小數讀法（小數部分逐字讀！）
      return H.mkQ(1, '小数「12.045」の正しい読み方はどれですか？',
        'じゅうにてんれいよんご', ['じゅうにてんれいよんじゅうご', 'じゅうにてんよんご', 'いちにてんれいよんご'],
        '整数部分はふつうに「じゅうに」と読み、小数点より後ろは数字を1つずつ「れいよんご」と読み、「よんじゅうご」とは読みません。', { mode: 'mc' });
    },
    function () { // T04 常見分數化小數（分母 8：1/8=0.125, 3/8=0.375...）
      var n = H.pick([1, 3, 5, 7]);
      var dec = (n / 8).toFixed(3);
      return H.mkQ(1, '分数 ' + n + '/8 を小数に直しましょう：', dec,
        [(n / 8 + 0.05).toFixed(3), '0.' + n + '8', (n * 0.12).toFixed(2)],
        n + ' ÷ 8 = ' + dec + '（覚えておこう：1/8 = 0.125）。', { mode: 'fill' });
    },
    function () { // T05 帶分數化小數
      var w = H.ri(2, 6), pair = H.pick([[3, 4, '75'], [3, 8, '375'], [7, 20, '35'], [9, 25, '36']]);
      var ans = w + '.' + pair[2];
      return H.mkQ(1, '帯分数 ' + w + ' また ' + pair[0] + '/' + pair[1] + ' を小数に直しましょう：',
        ans, [w + '.' + pair[0] + pair[1], '0.' + pair[2], (w + 1) + '.' + pair[2]],
        '整数部分はそのままにして、分数部分を小数に直して合わせると ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 兩位小數化最簡分數
      var pair = H.pick([[0.24, '6/25'], [0.35, '7/20'], [0.45, '9/20'], [0.64, '16/25'], [0.85, '17/20']]);
      return H.mkQ(1, '小数 ' + pair[0] + ' を最も簡単な分数に直しましょう：', pair[1],
        [Math.round(pair[0] * 100) + '/100', '1/4', '3/5'],
        pair[0] + ' = ' + Math.round(pair[0] * 100) + '/100 となり、約分すると ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T07 三位小數化最簡分數（0.125 = 1/8 等）
      var pair = H.pick([[0.125, '1/8'], [0.375, '3/8'], [0.625, '5/8'], [0.875, '7/8'], [0.025, '1/40']]);
      return H.mkQ(1, '小数 ' + pair[0] + ' を最も簡単な分数に直しましょう：', pair[1],
        [Math.round(pair[0] * 1000) + '/1000', '1/4', '3/10'],
        '分子と分母を最大公約数でわって約分すると、 ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T08 大於 1 的小數化最簡帶分數
      var w = H.ri(2, 5), pair = H.pick([[0.4, '2/5'], [0.75, '3/4'], [0.125, '1/8'], [0.6, '3/5']]);
      return H.mkQ(1, '小数 ' + (w + pair[0]) + ' を最も簡単な帯分数に直しましょう：',
        w + ' また ' + pair[1], [w + ' と 1/2', (w + 1) + ' また ' + pair[1], pair[1]],
        '整数部分は ' + w + 'とし、小数部分 ' + pair[0] + ' は ' + pair[1] + 'になるので、合わせると ' + w + ' また ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T09 三位小數加減法（對齊小數點）
      var a = 4.325, b = 1.875;
      return H.mkQ(1, '計算しましょう：4.325 ＋ 1.875 ＝ ？（末尾の不要な 0 は省きましょう）',
        '6.2', ['6.200', '5.2', '6.19'],
        '4.325 + 1.875 = 6.200 となり、末尾の 0 を省いて 6.2 と書きます。', { mode: 'fill' });
    },
    function () { // T10 毫升化升（三位小數表示）
      var ml = H.pick([350, 425, 680, 1250, 2075]);
      var ans = H.fmt(ml / 1000, 3);
      return H.mkQ(1, '取ってみろ ' + ml + ' mL を L に直しましょう（小数で表します）：',
        ans + ' L', [H.fmt(ml / 100, 2) + ' L', H.fmt(ml / 10, 1) + ' L', ml + ' L'],
        '1 L = 1000 mL なので：' + ml + ' ÷ 1000 = ' + ans + ' L です。', { mode: 'fill' });
    },
    function () { // T11 克化公斤（三位小數）
      var g = H.pick([250, 625, 1080, 3005]);
      var ans = H.fmt(g / 1000, 3);
      return H.mkQ(1, 'りんご1ふくろの重さは ' + g + ' g です。何 kg ですか？（小数で表しましょう）',
        ans + ' キログラム', [H.fmt(g / 100, 2) + ' キログラム', (g * 1000) + ' キログラム', H.fmt(g / 10, 1) + ' キログラム'],
        g + ' ÷ 1000 = ' + ans + ' kg「重い」です。', { mode: 'fill' });
    },
    function () { // T12 除不盡分數化小數取至兩位（例如 2/3 ≈ 0.67）
      var pair = H.pick([['2/3', '0.67', '0.66', '0.6', '0.7'], ['5/6', '0.83', '0.84', '0.8', '0.85'], ['4/7', '0.57', '0.58', '0.56', '0.6']]);
      return H.mkQ(1, '分数 ' + pair[0] + ' を小数に直しましょう（四捨五入して小数第2位まで求めましょう）：',
        pair[1], [pair[2], pair[3], pair[4]], '小数第3位までわり算をして四捨五入すると、 ' + pair[1] + '。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 小數比較大小（位數多 ≠ 數值大：0.4 > 0.399！）
      return H.mkQ(2, '次の4つの小数を大きい順に並べましょう（すべて合って正解です）：0.4、0.399、0.405、0.049',
        '0.405 > 0.4 > 0.399 > 0.049',
        ['0.405 > 0.399 > 0.049 > 0.4', '0.399 > 0.405 > 0.049 > 0.4', '0.4 > 0.405 > 0.399 > 0.049'],
        '小数第3位までそろえてくらべます：0.405 > 0.400 > 0.399 > 0.049（けた数が多いほど大きいわけではありません！）。',
        { mode: 'mc', trap: '小数のけた数が多い＝数が大きいではない' });
    },
    function () { // T14 分數與小數混合排序（全對才給分！）
      return H.mkQ(2, '「3/8、0.38、2/5、0.308」を小さい順に並べましょう（すべて合って正解です）：',
        '0.308 < 3/8 < 0.38 < 2/5',
        ['3/8 < 0.308 < 0.38 < 2/5', '0.308 < 0.38 < 3/8 < 2/5', '0.308 < 2/5 < 3/8 < 0.38'],
        'すべて小数第3位までの小数にそろえます：0.308 < 0.375（3/8）< 0.380 < 0.400（2/5）。',
        { mode: 'mc', trap: '分数と3けたの小数の並べ替え' });
    },
    function () { // T15 近似值末尾的「0」不可刪去（例如 3.996 取至百分位 = 4.00！）
      return H.mkQ(2, '小数「3.996」を四捨五入して【小数第2位】までのがい数にするとき、正しい書き方はどれですか？',
        '4.00', ['4', '3.99', '3.90'],
        '小数第3位の 6 をくり上げると連続してくり上がり、4.00 になります。小数第2位までの精度を表すため、末尾の2つの 0 は消さずに 4.00 と書きます！',
        { mode: 'mc', trap: 'がい数を求めるときは末尾の 0 を残す' });
    },
    function () { // T16 小數點退位減法（整數減三位小數：10 − 2.045）
      var ans = '7.955';
      return H.mkQ(2, '計算しましょう：10 − 2.045 ＝ ？',
        ans, ['8.045', '7.055', '8.955'],
        '10 を小数点以下をそろえて 10.000 と書き、くり下がりながらひき算します：10.000 − 2.045 = 7.955。',
        { mode: 'fill', trap: '整数から小数第3位までの小数のひき算（0を補ってくり下げ）' });
    },
    function () { // T17 複名數單位轉換陷阱（3 公斤 45 克 ＝ 3.045 公斤 ≠ 3.45 公斤！）
      var kg = H.ri(2, 6), g = H.pick([25, 45, 60, 85]);
      var ans = kg + '.0' + g;
      return H.mkQ(2, '「' + kg + ' キログラム ' + g + ' g」を小数を使って kg で表しましょう：',
        ans + ' キログラム', [kg + '.' + g + ' キログラム', (kg * 1000 + g) + ' キログラム', kg + '.00' + g + ' キログラム'],
        g + ' g = ' + g + '/1000 kg = 0.0' + g + ' kg なので、合わせると ' + ans + ' kg です（小数第1位の 0 を忘れて ' + kg + '.' + g + '！）。',
        { mode: 'mc', trap: '複名数を小数に直すときの小数第1位の 0 忘れ' });
    },
    function () { // T18 問「0.45 裡面有多少個 0.001（千分之一）」？
      var d = H.pick([0.35, 0.45, 0.62, 1.2]);
      var cnt = Math.round(d * 1000);
      return H.mkQ(2, '小数「' + d + '」の中には、0.001（1/1000）が全部でいくつありますか？',
        cnt + ' 一つ', [Math.round(d * 100) + ' 一つ', Math.round(d * 10) + ' 一つ', '5'],
        d + ' ÷ 0.001 = ' + cnt + ' 個（小数第3位の数字だけを見て 0 や 5 と答えてはいけません！）。',
        { mode: 'fill', trap: '0.001 が全部でいくつあるか（全体で数える）' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 介乎兩數之間的無限多個小數（找三位小數）
      return H.mkQ(3, '次のうち、「3/8」と「2/5」の間にある数はどれですか？',
        '0.385', ['0.37', '0.405', '0.35'],
        '3/8 = 0.375、2/5 = 0.400 なので、0.375 と 0.400 の間にあるのは 0.385 だけです。',
        { mode: 'mc', trap: '分数を小数に直して間の数を見つける' });
    },
    function () { // T20 三位小數反推四捨五入至百分位後為 2.50 的最大與最小原數差
      return H.mkQ(3, '小数第3位まである小数を四捨五入して小数第2位までのがい数にすると 2.50 になりました。この小数の考えられる最大の値と最小の値の差はいくつですか？',
        '0.009', ['0.01', '0.005', '0.004'],
        '最大は 2.504、最小は 2.495 なので、差は 2.504 − 2.495 = 0.009 です。',
        { mode: 'word', trap: '小数第3位までのがい数の範囲（最大と最小の差）' });
    }
  ];

  // =========================================================================
  // 06. MATH-P5-06-DECSHIFT：小數乘除 10、100、1000（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-06-DECSHIFT'] = [
    function () { // T01 小數乘 10
      var a = H.pick([0.48, 3.25, 12.06, 0.075]);
      var ans = H.fmt(a * 10, 3);
      return H.mkQ(1, '計算方法:' + a + ' × 10 ＝ ？', ans, [H.fmt(a * 100, 3), H.fmt(a / 10, 4), String(a)],
        '10 をかけると小数点が右に 1 けた移動するので、 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 小數乘 100
      var a = H.pick([0.085, 2.4, 1.07, 0.63]);
      var ans = H.fmt(a * 100, 2);
      return H.mkQ(1, '計算方法:' + a + ' × 100 ＝ ？', ans, [H.fmt(a * 10, 3), H.fmt(a * 1000, 1), H.fmt(a / 100, 4)],
        '100 をかけると小数点が右に 2 けた移動するので（たりないけたには 0 を補います）、 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 小數乘 1000
      var a = H.pick([0.04, 1.25, 0.308, 4.5]);
      var ans = H.fmt(a * 1000, 1);
      return H.mkQ(1, '計算方法:' + a + ' × 1000 ＝ ？', ans, [H.fmt(a * 100, 2), H.fmt(a * 10, 3), H.fmt(a * 10000, 1)],
        '1000 をかけると小数点が右に 3 けた移動するので（たりないときは 0 を補います）、 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 小數除以 10
      var a = H.pick([4.6, 0.85, 32.4, 105]);
      var ans = H.fmt(a / 10, 3);
      return H.mkQ(1, '計算方法:' + a + ' ÷ 10 ＝ ？', ans, [H.fmt(a * 10, 2), H.fmt(a / 100, 4), String(a)],
        '10 でわると小数点が左に 1 けた移動するので、 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 小數除以 100
      var a = H.pick([6.5, 48, 0.9, 125.4]);
      var ans = H.fmt(a / 100, 4);
      return H.mkQ(1, '計算方法:' + a + ' ÷ 100 ＝ ？', ans, [H.fmt(a / 10, 3), H.fmt(a / 1000, 5), H.fmt(a * 100, 1)],
        '100 でわると小数点が左に 2 けた移動するので（前のけたがたりないときは 0 を補います）、 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 小數除以 1000
      var a = H.pick([75, 420, 8.5, 1650]);
      var ans = H.fmt(a / 1000, 4);
      return H.mkQ(1, '計算方法:' + a + ' ÷ 1000 ＝ ？', ans, [H.fmt(a / 100, 3), H.fmt(a / 10, 2), H.fmt(a * 1000, 1)],
        '1000 でわると小数点が左に 3 けた移動するので、 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 單位換算：米化厘米（× 100）
      var m = H.pick([1.45, 0.08, 3.6, 2.05]);
      var ans = H.fmt(m * 100, 1);
      return H.mkQ(1, m + ' m ＝ 何 cm ですか？', ans + ' センチメートル',
        [H.fmt(m * 10, 2) + ' センチメートル', H.fmt(m * 1000, 1) + ' センチメートル', H.fmt(m / 100, 4) + ' センチメートル'],
        '1 m = 100 cm、大きい単位から小さい単位に直すので 100 をかけます：' + m + ' × 100 = ' + ans + ' センチメートルです。', { mode: 'fill' });
    },
    function () { // T08 單位換算：厘米化米（÷ 100）
      var cm = H.pick([45, 8, 136, 205]);
      var ans = H.fmt(cm / 100, 2);
      return H.mkQ(1, cm + ' cm ＝ 何 m ですか？', ans + ' m',
        [H.fmt(cm / 10, 1) + ' m', H.fmt(cm / 1000, 3) + ' m', (cm * 100) + ' m'],
        '小さい単位から大きい単位に直すので 100 でわります：' + cm + ' ÷ 100 = ' + ans + ' mです。', { mode: 'fill' });
    },
    function () { // T09 單位換算：公里化米（× 1000）
      var km = H.pick([0.65, 2.08, 4.5, 0.09]);
      var ans = H.fmt(km * 1000, 1);
      return H.mkQ(1, 'ハイキングコースの長さは ' + km + ' km です。何 m ですか？', ans + ' m',
        [H.fmt(km * 100, 1) + ' m', H.fmt(km * 10, 2) + ' m', H.fmt(km / 1000, 5) + ' m'],
        '1 km = 1000 m なので：' + km + ' × 1000 = ' + ans + ' mです。', { mode: 'fill' });
    },
    function () { // T10 100 張影印紙總厚求 1 張厚（÷ 100）
      var thick = H.pick([1.2, 0.9, 1.5, 0.8]); // cm -> 1張 mm or cm
      var ans = H.fmt(thick / 100, 4);
      return H.mkQ(1, '同じコピー用紙 100 まいを重ねた厚さは ' + thick + ' cm です。コピー用紙 1 まいあたりの厚さは平均何 cm ですか？',
        ans + ' cm', [H.fmt(thick / 10, 3) + ' cm', H.fmt(thick * 100, 1) + ' cm', H.fmt(thick / 1000, 5) + ' cm'],
        thick + ' ÷ 100 = ' + ans + ' cm。', { mode: 'fill' });
    },
    function () { // T11 填乘數／除數（3.45 × □ = 345）
      return H.mkQ(1, '□ にあてはまる数を答えましょう：0.72 × □ ＝ 720、□ はいくつですか？',
        '1000', ['100', '10', '10000'],
        '0.72 の小数点を右に 3 けた移すと 720 になるので、1000 をかけます。', { mode: 'fill' });
    },
    function () { // T12 買 100 件小文具總價
      var p = H.pick([2.5, 3.8, 4.2, 0.65]);
      var ans = H.money(p * 100);
      return H.mkQ(1, 'ファイルは 1 個 ' + H.money(p) + 'で、学校で 100 個注文すると合計いくらになりますか？',
        ans, [H.money(p * 10), H.money(p * 1000), H.money(p + 100)],
        p + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 乘以 0.1 / 0.01 等同除以 10 / 100（方向極易搞反！）
      var a = H.pick([36.5, 4.8, 125, 0.7]);
      var ans = H.fmt(a * 0.01, 4);
      return H.mkQ(2, '計算方法:' + a + ' × 0.01 ＝ ？', ans,
        [H.fmt(a * 100, 1), H.fmt(a * 0.1, 3), H.fmt(a * 0.001, 5)],
        'ひっかけ注意：0.01（つまり 1/100）をかけると数は小さくなるので、小数点を【左】に 2 けた移して ' + ans + 'になります（かけ算だからといって右に移してはいけません！）。',
        { mode: 'mc', trap: '0.01 をかけると小数点は左に 2 けた移動' });
    },
    function () { // T14 除以 0.1 / 0.01 等同乘以 10 / 100（反向右移！）
      var a = H.pick([2.45, 0.38, 6.4, 0.09]);
      var ans = H.fmt(a * 100, 2);
      return H.mkQ(2, '計算方法:' + a + ' ÷ 0.01 ＝ ？', ans,
        [H.fmt(a / 100, 4), H.fmt(a * 10, 3), H.fmt(a * 1000, 1)],
        'ひっかけ注意：0.01 でわることは 100 をかけることと同じなので、小数点を【右】に 2 けた移して ' + ans + '！',
        { mode: 'mc', trap: '0.01 でわると小数点は右に 2 けた移動' });
    },
    function () { // T15 連續移位：先乘 100 再除以 1000
      var a = H.pick([4.56, 12.8, 0.75]);
      var ans = H.fmt(a / 10, 4);
      return H.mkQ(2, '取ってみろ ' + a + ' に 100 をかけてから 1000 でわると、最後に得られる数はいくつですか？',
        ans, [H.fmt(a * 10, 3), H.fmt(a / 100, 4), String(a)],
        '右に 2 けた移してから左に 3 けた移す ＝ 差し引き左に 1 けた移動するので、 ' + ans + '。',
        { mode: 'fill', trap: '連続した小数点の移動（正味の移動）' });
    },
    function () { // T16 「元」與「角／分」或「米」與「毫米」跨兩級換算（× 1000）
      var m = H.pick([0.05, 0.24, 1.3]);
      var ans = H.fmt(m * 1000, 1);
      return H.mkQ(2, '取ってみろ ' + m + ' m を【ミリメートル（mm）】に直しましょう：', ans + ' mm',
        [H.fmt(m * 100, 1) + ' mm', H.fmt(m * 10, 2) + ' mm', H.fmt(m / 1000, 5) + ' mm'],
        '1 m = 100 cm = 1000 mm です！' + m + ' × 1000 = ' + ans + ' mm になります（100 だけをかけてはいけません！）。',
        { mode: 'fill', trap: 'm をそのまま mm に直すには 1000 をかける' });
    },
    function () { // T17 面積單位換算陷阱（1 m² = 10000 cm²，不是 100 cm²！！）
      var m2 = H.pick([0.35, 1.2, 2.5]);
      var ans = Math.round(m2 * 10000);
      return H.mkQ(2, '面積 ' + m2 + ' 平方メートル（m²）を平方センチメートル（cm²）に直しましょう：',
        ans + ' cm²', [H.fmt(m2 * 100) + ' cm²', H.fmt(m2 * 1000) + ' cm²', H.fmt(m2 / 100, 4) + ' cm²'],
        '面積の換算は 100 × 100 = 10000 倍です！' + m2 + ' × 10000 = ' + ans + ' cm² になります（まちがえて 100 をかけないように！）。',
        { mode: 'mc', trap: '1 m² = 10000 cm²（100 ではない）' });
    },
    function () { // T18 除以 20 / 500 巧算轉化（÷ 500 = × 2 ÷ 1000）
      var a = H.pick([35, 45, 65, 85]);
      var ans = H.fmt(a / 500, 3);
      return H.mkQ(2, '計算方法:' + a + ' ÷ 500 ＝ ？', ans,
        [H.fmt(a / 50, 2), H.fmt(a / 5000, 4), H.fmt(a * 2 / 100, 2)],
        '分母と分子に同じ 2 をかけます：(' + a + ' × 2) ÷ 1000 = ' + (a * 2) + ' ÷ 1000 = ' + ans + '。',
        { mode: 'fill', trap: '500 でわる計算を 1000 でわる小数点移動に変える' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 小數點移位差倍問題（向右移一位比原數多 10.8，求原數！）
      var orig = H.pick([1.2, 1.5, 2.4, 3.6]);
      var diff = H.rd(orig * 9, 1);
      return H.mkQ(3, 'ある小数の小数点を右に 1 けた移すと、新しい数はもとの数より ' + H.fmt(diff) + '大きくなりました。もとの数はいくつですか？',
        H.fmt(orig), [H.fmt(H.rd(diff / 10, 2)), H.fmt(H.rd(orig * 10, 1)), H.fmt(H.rd(diff / 11, 2))],
        '小数点を右に 1 けた移すともとの数の 10 倍になり、もとの数より (10 − 1) = 9 倍多くなります！もとの数 ＝ ' + H.fmt(diff) + ' ÷ 9 = ' + H.fmt(orig) + '。',
        { mode: 'word', trap: '小数点を右に 1 けた移す差倍算（÷ 9）' });
    },
    function () { // T20 小數點向左移一位與原數之和求原數（÷ 11！）
      var orig = H.pick([12, 23, 35, 46]);
      var sum = H.rd(orig * 1.1, 1);
      return H.mkQ(3, 'ある数の小数点を左に 1 けた移すと、新しい数ともとの数の和は ' + H.fmt(sum) + '大きくなりました。もとの数はいくつですか？',
        String(orig), [H.fmt(orig / 10, 1), H.fmt(H.rd(sum / 10, 2)), String(orig + 1)],
        '新しい数を 1 とすると、もとの数は 10 になり、合わせて 11 になります！新しい数 ＝ ' + H.fmt(sum) + ' ÷ 11 = ' + H.fmt(orig / 10, 1) + '、もとの数 ＝ ' + orig + '。',
        { mode: 'word', trap: '小数点を左に 1 けた移す和倍算（÷ 11）' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ja'];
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
      return H.mkQ(1, '計算方法:' + H.fmt(a / 10, 1) + ' × ' + k + ' ＝',
        H.fmt(v, 1), [H.fmt(v * 10, 0), H.fmt(v / 10, 2), H.fmt(H.rd(v + k * 0.1, 1), 1)],
        'まず整数で ' + a + ' × ' + k + ' ＝ ' + (a * k) + 'を計算し、積の小数点以下は 1 けたなので ' + H.fmt(v, 1) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數 × 整數
      var a = H.ri(105, 395);
      if (a % 5 === 0) a += 2;
      var k = H.ri(3, 7);
      var v = H.rd((a / 100) * k, 2);
      return H.mkQ(1, '計算方法:' + (a / 100).toFixed(2) + ' × ' + k + ' ＝',
        H.fmt(v, 2), [H.fmt(v * 10, 1), H.fmt(v / 10, 3), H.fmt(H.rd(v + 0.1, 2), 2)],
        'まずは数えよう ' + a + ' × ' + k + ' ＝ ' + (a * k) + '、右から 2 けた分に小数点をうって ' + H.fmt(v, 2) + '。', { mode: 'fill' });
    },
    function () { // T03 一位小數 × 一位小數
      var a = H.ri(11, 49), b = H.ri(12, 39);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      if ((a * b) % 10 === 0) b += 1;
      var v = H.rd((a / 10) * (b / 10), 2);
      return H.mkQ(1, '計算方法:' + H.fmt(a / 10, 1) + ' × ' + H.fmt(b / 10, 1) + ' ＝',
        H.fmt(v, 2), [H.fmt(v * 10, 1), H.fmt(v / 10, 3), H.fmt(H.rd(v + 0.2, 2), 2)],
        'かける数とかけられる数の両方に小数点以下が 1 けたずつあるので、積の小数点以下は 1 ＋ 1 ＝ 2 けたになります：' + a + ' × ' + b + ' ＝ ' + (a * b) + ' → ' + H.fmt(v, 2) + '。', { mode: 'fill' });
    },
    function () { // T04 判斷積的小數位數（末尾無 0）
      var a = H.pick([1.23, 2.47, 3.19, 4.37]), b = H.pick([0.3, 1.7, 2.9]);
      return H.mkQ(1, '正確な答えを計算せずに、「' + a + ' × ' + b + '」の積には小数点以下が何けたあるか答えましょう。',
        '小数点以下 3 けた', ['小数点以下 2 けた', '小数点以下 4 けた', '小数点以下 1 けた'],
        a + ' には小数点以下が 2 けた、' + b + ' には小数点以下が 1 けたあり、一番下の位の数字をかけても 0 にならないので、積の小数点以下は 2 ＋ 1 ＝ 3 けたになります。', { mode: 'mc' });
    },
    function () { // T05 已知整數積反推小數積
      var a = H.pick([23, 34, 46, 57]), b = H.pick([17, 19, 28, 39]);
      var prod = a * b;
      var ans = H.rd((a / 10) * (b / 100), 3);
      return H.mkQ(1, 'いま、 ' + a + ' × ' + b + ' ＝ ' + prod + 'のとき、筆算を使わずに、 ' + H.fmt(a / 10, 1) + ' × ' + (b / 100).toFixed(2) + ' の答えをそのまま書きましょう：',
        H.fmt(ans, 3), [H.fmt(ans * 10, 2), H.fmt(ans * 100, 1), H.fmt(ans / 10, 4)],
        '2 つの数の小数点以下は合わせて 1 ＋ 2 ＝ 3 けたなので、 ' + prod + ' の小数点を左に 3 けた移して ' + H.fmt(ans, 3) + '。', { mode: 'fill' });
    },
    function () { // T06 購物總價（單價小數 × 數量）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var price = H.pick([4.5, 6.8, 8.4, 12.6, 15.5]);
      var qty = H.ri(3, 7);
      var tot = H.rd(price * qty, 1);
      return H.mkQ(1, name + 'お店で ' + qty + ' 着の' + item + 'を買い、1着 ' + price.toFixed(1) + ' 元です。合わせて何元はらいますか？',
        H.money(tot), [H.money(tot * 10), H.money(H.rd(tot - price, 1)), H.money(H.rd(tot + price, 1))],
        price.toFixed(1) + ' × ' + qty + ' ＝ ' + H.fmt(tot, 1) + ' 円です。', { mode: 'fill' });
    },
    function () { // T07 純小數相乘（前位補 0）
      var a = H.pick([2, 3, 4, 6, 7]), b = H.pick([3, 4, 7, 8]);
      if ((a * b) % 10 === 0) b = 7;
      var v = H.rd((a / 10) * (b / 100), 3);
      return H.mkQ(1, '計算しましょう：0.' + a + ' × 0.0' + b + ' ＝',
        H.fmt(v, 3), [H.fmt(v * 10, 2), H.fmt(v * 100, 1), H.fmt(v / 10, 4)],
        a + ' × ' + b + ' ＝ ' + (a * b) + 'となり、積の小数点以下は 1 ＋ 2 ＝ 3 けたになるため、けたが足りない分は前に 0 を補って ' + H.fmt(v, 3) + '。', { mode: 'fill' });
    },
    function () { // T08 長方形面積（小數邊長）
      var L = H.pick([3.5, 4.2, 5.4, 6.5]), W = H.pick([2.4, 1.8, 3.2, 2.6]);
      var area = H.rd(L * W, 2);
      return H.mkQ(1, '長方形の厚紙は、たて ' + L + ' cm、横 ' + W + ' cm です。この面積は何 cm² ですか？',
        H.fmt(area, 2) + ' cm²', [H.fmt(H.rd((L + W) * 2, 1), 1) + ' cm²', H.fmt(H.rd(area * 10, 1), 1) + ' cm²', H.fmt(H.rd(area / 2, 2), 2) + ' cm²'],
        '長方形の面積 ＝ たて × 横 ＝ ' + L + ' × ' + W + ' ＝ ' + H.fmt(area, 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 積與原數的大小比較（乘以小於 1 或大於 1）
      var a = H.pick([3.8, 5.6, 7.4, 9.2]), b = H.pick([0.65, 0.82, 0.49]);
      return H.mkQ(1, '計算せずに、次のうち積が次の数より小さくなる式はどれですか：「 ' + a + '」？',
        a + ' × ' + b, [a + ' × 1.05', a + ' × 1.2', a + ' × 1'],
        '正の数に 1 より小さい純小数（' + b + '）をかけると、積はもとの数より小さくなります。', { mode: 'mc' });
    },
    function () { // T10 積取近似值至十分位
      var a = H.pick([2.34, 3.17, 4.28, 1.86]), b = H.pick([1.4, 2.3, 1.7]);
      var exact = H.rd(a * b, 3);
      var ans = H.rd(exact, 1);
      return H.mkQ(1, '計算： ' + a + ' × ' + b + 'の答えを四捨五入して「小数第一位」までの概数にしましょう：',
        ans.toFixed(1), [H.rd(exact, 2).toFixed(2), H.rd(ans + 0.1, 1).toFixed(1), H.rd(ans - 0.1, 1).toFixed(1)],
        '正確な積は ' + exact + 'で、小数第二位を四捨五入して小数第一位までにすると ' + ans.toFixed(1) + '。', { mode: 'fill' });
    },
    function () { // T11 估算小數乘法
      var a = H.pick([4.92, 6.08, 7.95, 8.12]), b = H.pick([3.04, 4.96, 5.02]);
      var est = Math.round(a) * Math.round(b);
      return H.mkQ(1, '次のうち、「' + a + ' × ' + b + '」のおよその計算の結果にいちばん近い数はどれですか？',
        String(est), [String(est + 10), String(Math.max(1, est - 10)), String(est * 10)],
        '取ってみろ ' + a + ' ≈ ' + Math.round(a) + '、' + b + ' ≈ ' + Math.round(b) + '、積の見積もりはおよそ ' + Math.round(a) + ' × ' + Math.round(b) + ' ＝ ' + est + '。', { mode: 'mc' });
    },
    function () { // T12 簡便計算（0.25 × 4 / 0.125 × 8）
      var pack = H.pick([
        ['0.25 × ' + H.pick([3.7, 5.3, 7.9]) + ' × 4', 1],
        ['0.125 × ' + H.pick([4.6, 6.2, 8.4]) + ' × 8', 1]
      ]);
      var mid = parseFloat(pack[0].split('×')[1].trim());
      return H.mkQ(1, 'かけ算の交換法則を使って工夫して計算しましょう：' + pack[0] + ' ＝',
        H.fmt(mid, 1), [H.fmt(mid * 10, 0), H.fmt(H.rd(mid / 2, 2), 2), H.fmt(H.rd(mid * 2, 1), 1)],
        '先にきりのよい数（0.25 × 4 ＝ 1 や 0.125 × 8 ＝ 1）を作ってから、 ' + mid + 'をかけると、 ' + H.fmt(mid, 1) + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 末尾出現 0 化簡後的實際小數位數
      var pack = H.pick([
        [1.25, 0.4, '0.5', '小数点以下 1 けた'],
        [2.5, 0.4, '1', '小数点以下 0 けた（整数）'],
        [0.16, 0.25, '0.04', '小数点以下 2 けた']
      ]);
      return H.mkQ(2, '「' + pack[0] + ' × ' + pack[1] + '」を計算し、末尾の不要な 0 を消した最も簡単な答えはいくつですか？',
        pack[2], [pack[2] + '00', H.fmt(parseFloat(pack[2]) * 10, 2), H.fmt(parseFloat(pack[2]) / 10, 3)],
        pack[0] + ' × ' + pack[1] + ' の末尾に 0 がつくので、不要な末尾の 0 を消すと ' + pack[2] + '（' + pack[3] + '）。', { mode: 'fill', trap: '末尾の 0 を消すときの小数点以下のけた数' });
    },
    function () { // T14 [陷阱] 付款找回（含混合購物）
      var name = H.pick(H.NAMES), s = H.pick(H.ITEMS_SNACK);
      var p = H.pick([6.8, 7.5, 8.6, 9.4]);
      var q = H.ri(3, 5);
      var paid = 50;
      var change = H.rd(paid - p * q, 1);
      return H.mkQ(2, name + 'お店で ' + q + ' ふくろ' + s + 'で、1 袋 ' + p.toFixed(1) + ' 円です。彼女は 50 円を出しました。おつりはいくらですか？',
        H.money(change), [H.money(H.rd(p * q, 1)), H.money(H.rd(change + 1, 1)), H.money(H.rd(change - 1, 1))],
        '合計金額 ＝ ' + p.toFixed(1) + ' × ' + q + ' ＝ ' + H.fmt(p * q, 1) + ' 円；おつり ＝ 50 － ' + H.fmt(p * q, 1) + ' ＝ ' + H.fmt(change, 1) + ' 円です（合計金額をそのまま答えないようにしましょう）。',
        { mode: 'fill', trap: '合計金額を引いておつりを求めるのを忘れる' });
    },
    function () { // T15 [陷阱] 隱藏數量「半打 / 一打」× 小數單價
      var adult = H.pick(H.ADULTS), snack = H.pick(['エッグタルト', 'パン', 'ジュース', 'アップル']);
      var unitP = H.pick([4.5, 5.5, 6.5, 7.5]);
      var isDozen = H.ri(0, 1) === 1;
      var cnt = isDozen ? 12 : 6;
      var lbl = isDozen ? '1 ダース' : '半ダース';
      var ans = H.rd(unitP * cnt, 1);
      return H.mkQ(2, adult + 'はお店で「' + lbl + '」' + snack + '買い、1 個 ' + unitP.toFixed(1) + ' 元です。合わせて何元はらいますか？',
        H.money(ans), [H.money(H.rd(unitP * (isDozen ? 6 : 12), 1)), H.money(H.rd(unitP * 10, 1)), H.money(H.rd(ans + unitP, 1))],
        lbl + 'つまり ' + cnt + ' 個なので、支払う金額は ' + unitP.toFixed(1) + ' × ' + cnt + ' ＝ ' + H.fmt(ans, 1) + ' 円です。',
        { mode: 'fill', trap: '隠れた数量（ダース／半ダース）' });
    },
    function () { // T16 [陷阱] 單位換算混用（米/厘米 或 升/毫升）
      var lenM = H.pick([1.25, 1.45, 2.35, 1.85]);
      var n = H.ri(3, 6);
      var cmAns = Math.round(lenM * n * 100);
      return H.mkQ(2, 'リボン 1 本の長さは ' + lenM + ' m で、リボン結びを 1 個作るのに 1 本使います。 ' + n + ' 個のリボン結びを作るのに必要なリボンは全部で何「cm」ですか？',
        cmAns + ' センチメートル', [H.fmt(H.rd(lenM * n, 2), 2) + ' センチメートル', (cmAns / 10) + ' センチメートル', (cmAns * 10) + ' センチメートル'],
        'まず合計の長さを求めます：' + lenM + ' × ' + n + ' ＝ ' + H.fmt(H.rd(lenM * n, 2), 2) + ' メートル ＝ ' + cmAns + ' cm です（問題が cm で聞いていることに注意！）。',
        { mode: 'fill', trap: 'm と cm の単位の換算' });
    },
    function () { // T17 [陷阱] 小數乘法分配律逆用（a×c + b×c）
      var c = H.pick([3.6, 4.8, 6.4, 7.5]);
      var a = H.pick([2.7, 3.4, 4.3, 6.2]);
      var b = H.rd(10 - a, 1);
      var ans = H.rd(c * 10, 1);
      return H.mkQ(2, 'くふうして計算：' + c + ' × ' + a + ' ＋ ' + c + ' × ' + b + ' ＝',
        H.fmt(ans, 1), [H.fmt(H.rd(c * 20, 1), 1), H.fmt(c, 1), H.fmt(H.rd(ans + c, 1), 1)],
        '共通の数を取り出します： ' + c + '：' + c + ' × (' + a + ' ＋ ' + b + ') ＝ ' + c + ' × 10 ＝ ' + H.fmt(ans, 1) + '。',
        { mode: 'fill', trap: 'かけ算の分配法則を使った工夫' });
    },
    function () { // T18 [陷阱] 價格含多餘資訊干擾
      var name = H.pick(H.NAMES);
      var pApple = H.pick([4.8, 5.4, 6.2]), pChoc = H.pick([12.5, 15.8]);
      var kg = H.pick([1.5, 2.5]);
      var ans = H.rd(pApple * kg, 2);
      return H.mkQ(2, '果物屋さんでりんごは 1 kg あたり ' + pApple.toFixed(1) + ' 円、となりのお菓子屋さんでチョコレートは 1 箱 ' + pChoc.toFixed(1) + ' 円です。' + name + 'はりんごだけを ' + kg + ' kg 買いました。いくら払えばよいですか？',
        H.money(ans), [H.money(H.rd(ans + pChoc, 2)), H.money(H.rd(pChoc * kg, 2)), H.money(H.rd(pApple + kg, 2))],
        'チョコレートの値段は関係のない情報です。りんごの代金 ＝ ' + pApple.toFixed(1) + ' × ' + kg + ' ＝ ' + H.fmt(ans, 2) + ' 円です。',
        { mode: 'fill', trap: '不要な情報干渉' });
    },
    function () { // T19 [高階] 分段收費 / 套餐與散買比較（列式應用題）
      var name = H.pick(H.NAMES);
      var p1 = H.pick([14.5, 16.5, 18.5]), p2 = H.pick([8.4, 9.6, 10.8]);
      var n1 = 2, n2 = 3;
      var tot = H.rd(p1 * n1 + p2 * n2, 1);
      var paid = 100;
      var change = H.rd(paid - tot, 1);
      return H.mkQ(3, '（式を立てる文章題）' + name + 'は本屋さんで物語の本を ' + n1 + ' さつ（1 さつ ' + p1.toFixed(1) + ' 円）とノートを ' + n2 + ' さつ（1 さつ ' + p2.toFixed(1) + ' 円）買いました。100 円を出すと、おつりはいくらですか？（かっこを使った式で答えましょう）',
        H.money(change), [H.money(tot), H.money(H.rd(change + p2, 1)), H.money(H.rd(change - p2, 1))],
        '式：100 － (' + p1.toFixed(1) + ' × ' + n1 + ' ＋ ' + p2.toFixed(1) + ' × ' + n2 + ') ＝ 100 － (' + H.fmt(p1 * n1, 1) + ' ＋ ' + H.fmt(p2 * n2, 1) + ') ＝ 100 － ' + H.fmt(tot, 1) + ' ＝ ' + H.fmt(change, 1) + ' 円です。',
        { mode: 'word', trap: '小数のかけ算とかっこを使ったおつりの計算' });
    },
    function () { // T20 [高階] 的士／停車分段收費小數應用題
      var base = 29, extraRate = 1.9;
      var totalKm = H.pick([5, 6, 7]);
      var extraKm = totalKm - 2;
      var extraHalf = extraKm * 5; // 每 0.2 km 一跳
      var fare = H.rd(base + extraHalf * extraRate, 1);
      return H.mkQ(3, '（式を立てる文章題）タクシーの初乗り 2 km の運賃は 29 円で、その後 0.2 km ごとに（0.2 km 未満も 0.2 km として計算）1.9 円が加算されます。田中さんはちょうど ' + totalKm + ' km 乗りました。運賃は合計いくらになりますか？',
        H.money(fare), [H.money(H.rd(base + extraKm * extraRate, 1)), H.money(H.rd(base + totalKm * 5 * extraRate, 1)), H.money(H.rd(fare + 1.9, 1))],
        '2 km を超えた距離 ＝ ' + totalKm + ' － 2 ＝ ' + extraKm + ' km で、加算区間は ' + extraKm + ' ÷ 0.2 ＝ ' + extraHalf + ' つ分あります。運賃 ＝ 29 ＋ ' + extraHalf + ' × 1.9 ＝ 29 ＋ ' + H.fmt(extraHalf * extraRate, 1) + ' ＝ ' + H.fmt(fare, 1) + ' 円です。',
        { mode: 'word', trap: '区間運賃では最初の 2 km 分を引くこと' });
    }
  ];

  // =========================================================================
  // 08. MATH-P5-08-ALGEXPR：代數符號與代數式（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-08-ALGEXPR'] = [
    function () { // T01 省略乘號標準寫法
      var k = H.ri(3, 9), v = H.pick(['a', 'b', 'm', 'x', 'y']);
      return H.mkQ(1, '次の文を最も簡単な文字式で表しましょう：「' + v + ' × ' + k + '」：',
        k + v, [v + k, k + '＋' + v, v + '×' + k],
        '文字式では数字をアルファベットの前に書き、かけ算の記号「×」を省いて ' + k + v + '。', { mode: 'mc' });
    },
    function () { // T02 除以整數改寫成分數形式
      var k = H.ri(3, 8), v = H.pick(['a', 'n', 'p', 'x']);
      return H.mkQ(1, '「 ' + v + ' 個のアメを ' + k + ' 人の友だちに同じ数ずつ分けると、1 人何個になりますか」を文字式で表しましょう：',
        v + '/' + k, [k + '/' + v, k + v, v + '－' + k],
        '文字式ではわり算をふつう分数の形で表します：' + v + ' ÷ ' + k + ' ＝ ' + v + '/' + k + '。', { mode: 'mc' });
    },
    function () { // T03 加法代數式（比某數多）
      var p = H.pickTwo(H.NAMES), d = H.ri(4, 15), v = H.pick(['x', 'y', 'a']);
      return H.mkQ(1, p[0] + 'はい ' + v + ' 円、' + p[1] + 'は' + p[0] + '多い ' + d + ' 円です。' + p[1] + '何円ですか？',
        v + ' ＋ ' + d, [v + ' － ' + d, d + v, d + ' － ' + v],
        '数 ' + v + ' より ' + d + '多いので、式は ' + v + ' ＋ ' + d + '。', { mode: 'mc' });
    },
    function () { // T04 減法代數式（原有減去用去）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_SNACK);
      var tot = H.ri(20, 50), v = H.pick(['m', 'k', 'n']);
      return H.mkQ(1, name + '元々 ' + tot + ' 着の' + item + '個あり、 ' + v + ' 個食べたあとに残るのは何個ですか？',
        tot + ' － ' + v, [v + ' － ' + tot, tot + ' ＋ ' + v, tot + v],
        '残りの数 ＝ はじめの数 － 食べた数 ＝ ' + tot + ' － ' + v + '（反対にして ' + v + ' － ' + tot + '）。', { mode: 'mc' });
    },
    function () { // T05 乘法代數式（單價 × 數量）
      var item = H.pick(H.ITEMS_STATIONERY), p = H.ri(6, 18), v = H.pick(['n', 'p', 'x']);
      return H.mkQ(1, '1 本' + item + 'は ' + p + ' 円で、 ' + v + ' 本買うと合計いくらになりますか？',
        p + v, [p + ' ＋ ' + v, v + '/' + p, p + ' － ' + v],
        '代金 ＝ 1 つ分の値段 × 数量 ＝ ' + p + ' × ' + v + ' ＝ ' + p + v + ' 円です。', { mode: 'mc' });
    },
    function () { // T06 兩步代數式（乘加）
      var k = H.ri(2, 6), b = H.ri(3, 12), v = H.pick(['a', 'x', 'y']);
      return H.mkQ(1, '「' + v + ' の ' + k + ' 倍に ' + b + 'をたした数」は、どんな文字式で表せますか？',
        k + v + ' ＋ ' + b, [k + '(' + v + ' ＋ ' + b + ')', b + v + ' ＋ ' + k, v + ' ＋ ' + (k + b)],
        'かけ算をしてからたし算：' + v + ' × ' + k + ' ＋ ' + b + ' ＝ ' + k + v + ' ＋ ' + b + '。', { mode: 'mc' });
    },
    function () { // T07 代入求值（一步乘法）
      var k = H.ri(4, 9), x = H.ri(5, 14);
      var ans = k * x;
      return H.mkQ(1, 'a ＝ ' + x + 'のとき、文字式 ' + k + 'a の値を求めましょう：',
        String(ans), [String(k + x), String(k * 10 + x), String(ans + k)],
        k + 'a は ' + k + ' × a ＝ ' + k + ' × ' + x + ' ＝ ' + ans + 'を表します（数字を並べて 2 けたの数にするのではありません！）。', { mode: 'fill' });
    },
    function () { // T08 代入求值（乘減）
      var k = H.ri(3, 7), x = H.ri(4, 10), b = H.ri(2, 9);
      var ans = k * x - b;
      return H.mkQ(1, 'y ＝ ' + x + 'のとき、 ' + k + 'y － ' + b + ' の値を求めましょう：',
        String(ans), [String(k * x + b), String(k * (x - b)), String(ans + 2)],
        '代入します：y ＝ ' + x + '：' + k + ' × ' + x + ' － ' + b + ' ＝ ' + (k * x) + ' － ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 代入求值（分數除法形式）
      var d = H.ri(3, 6), q = H.ri(4, 12), b = H.ri(3, 9);
      var x = d * q;
      var ans = q + b;
      return H.mkQ(1, 'm ＝ ' + x + 'のとき、m/' + d + ' ＋ ' + b + ' の値を求めましょう：',
        String(ans), [String(Math.round((x + b) / d)), String(x * d + b), String(ans + 1)],
        '先にわり算を計算します：' + x + ' ÷ ' + d + ' ＋ ' + b + ' ＝ ' + q + ' ＋ ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 化簡同類項（加法）
      var a = H.ri(2, 7), b = H.ri(2, 6), v = H.pick(['x', 'a', 'n']);
      return H.mkQ(1, '文字式を簡単にしましょう：' + a + v + ' ＋ ' + b + v + ' ＝',
        (a + b) + v, [(a * b) + v, (a + b) + v + '²', a + b + ' ＋ ' + v],
        a + ' この ' + v + ' たす ' + b + ' この ' + v + ' は ' + (a + b) + ' この ' + v + 'になり、つまり ' + (a + b) + v + '。', { mode: 'mc' });
    },
    function () { // T11 化簡含 1 個未知數（a ＋ 3a）
      var b = H.ri(2, 7), v = H.pick(['a', 'k', 'y']);
      return H.mkQ(1, '文字式を簡単にしましょう：' + v + ' ＋ ' + b + v + ' ＝',
        (b + 1) + v, [b + v, (b + 1) + v + '²', b + ' ＋ ' + v],
        '文字だけの ' + v + ' は 1' + v + 'と同じなので、1' + v + ' ＋ ' + b + v + ' ＝ ' + (b + 1) + v + '。', { mode: 'mc' });
    },
    function () { // T12 正方形周界代數式
      var v = H.pick(['a', 's', 'k']);
      return H.mkQ(1, '1つの正方形の1辺の長さは ' + v + ' センチメートルの正三角形があります。この三角形の周の長さは何センチメートルですか。',
        '4' + v, [v + ' ＋ 4', '2' + v, v + '²'],
        '正方形には同じ長さの辺が4本あるので、周の長さ ＝ ' + v + ' × 4 ＝ 4' + v + ' センチメートルです。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 括號列式（先加減後乘除）
      var name = H.pick(H.NAMES), d = H.ri(4, 9), n = H.ri(3, 5), v = H.pick(['p', 'x']);
      return H.mkQ(2, name + '元々 ' + v + ' 個のあめがあり、さらに ' + d + ' 個買ったあと、全部のあめを等しく ' + n + ' つに分けると、1つ分は何個になりますか？',
        '(' + v + ' ＋ ' + d + ') ÷ ' + n, [v + ' ＋ ' + d + ' ÷ ' + n, v + ' ÷ ' + n + ' ＋ ' + d, n + '(' + v + ' ＋ ' + d + ')'],
        '先に合計を求めてかっこでくくってから ÷ ' + n + '：(' + v + ' ＋ ' + d + ') ÷ ' + n + '。', { mode: 'mc', trap: 'かっこの書き忘れによる計算順序のミス' });
    },
    function () { // T14 [陷阱] 找回款項的代數式（100 － 3a）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var cnt = H.ri(3, 6), paid = H.pick([50, 100]), v = H.pick(['c', 'p', 'x']);
      return H.mkQ(2, name + 'お店で ' + cnt + ' 着の' + item + 'を買い、1着 ' + v + ' 円で、払ったのは ' + paid + ' 円です。おつりはいくらですか。',
        paid + ' － ' + cnt + v, [cnt + v + ' － ' + paid, paid + ' － ' + v + ' × ' + cnt + ' ＋ 1', '(' + paid + ' － ' + v + ') × ' + cnt],
        '合計金額は ' + cnt + v + ' 円なので、おつり ＝ 支払った金額 － 合計金額 ＝ ' + paid + ' － ' + cnt + v + ' 円です。',
        { mode: 'mc', trap: 'おつりのひき算の順序が逆になっています' });
    },
    function () { // T15 [陷阱] 三個連續整數之和（設中間數為 n）
      var v = H.pick(['n', 'm', 'k']);
      return H.mkQ(2, '3つの連続する整数のうち、「真ん中」の数は ' + v + 'です。これら3つの連続する整数の合計はいくつですか？',
        '3' + v, ['3' + v + ' ＋ 3', '3' + v + ' － 3', v + ' ＋ 3'],
        '3つの数はそれぞれ (' + v + ' － 1)、' + v + '、(' + v + ' ＋ 1) となり、たすと －1 と ＋1 が打ち消し合うので、合計 ＝ 3' + v + '。',
        { mode: 'mc', trap: '連続する数は真ん中の数を使って式を簡単にする' });
    },
    function () { // T16 [陷阱] 年齡差不變（N 年後歲數）
      var p = H.pickTwo(H.NAMES), diff = H.ri(3, 8), yrs = H.ri(4, 10), v = H.pick(['a', 'x']);
      return H.mkQ(2, p[0] + '今年は ' + v + ' 歳で、' + p[1] + 'は' + p[0] + '年上で、差は ' + diff + ' 歳です。' + yrs + ' 年後、' + p[1] + 'は何歳になりますか？',
        v + ' ＋ ' + (diff + yrs), [v + ' ＋ ' + diff, v + ' ＋ ' + yrs, v + ' ＋ ' + (diff * yrs)],
        p[1] + '今年は (' + v + ' ＋ ' + diff + ') 歳なので、' + yrs + ' 年後はさらにたして ' + yrs + '、答えは ' + v + ' ＋ ' + (diff + yrs) + ' 歳です。',
        { mode: 'mc', trap: '経過年数と年齢差の二重の足し合わせ' });
    },
    function () { // T17 [陷阱] 長方形周界（已知長與闊用代數式表示）
      var w = H.ri(4, 9), v = H.pick(['L', 'a', 'x']);
      return H.mkQ(2, '1つの長方形のたては ' + v + ' cm、よこは ' + w + ' cm です。この長方形の周の長さは何 cm ですか？',
        '2' + v + ' ＋ ' + (2 * w), ['2' + v + ' ＋ ' + w, v + ' ＋ ' + w, w + v],
        '長方形の周の長さ ＝ (' + v + ' ＋ ' + w + ') × 2 ＝ 2' + v + ' ＋ ' + (2 * w) + ' cm です（たてだけを2倍して、よこを2倍するのを忘れないようにしましょう！）。',
        { mode: 'mc', trap: '長方形の周の長さでよこを2倍し忘れ' });
    },
    function () { // T18 [陷阱] 雙變數代入求值（含括號）
      var x = H.ri(5, 11), y = H.ri(2, 4), k = H.ri(2, 4);
      var ans = k * (x - y);
      return H.mkQ(2, 'a ＝ ' + x + '、b ＝ ' + y + 'のとき、 ' + k + '(a － b) の値を求めましょう：',
        String(ans), [String(k * x - y), String(k * (x + y)), String(x - k * y)],
        '先にかっこの中を計算します：a － b ＝ ' + x + ' － ' + y + ' ＝ ' + (x - y) + '、さらに ' + k + ' もちろん ' + ans + '。',
        { mode: 'fill', trap: '分配法則でかっこの2番目の項をかけ忘れ' });
    },
    function () { // T19 [高階] 逆向比較代數式（甲是乙的 k 倍多 b）
      var k = H.ri(2, 4), b = H.ri(5, 12), x = H.ri(8, 15);
      var tot = x + (k * x + b);
      return H.mkQ(3, '（文字を使った式）箱の中に青い玉が y 個入っています。赤い玉の数は青い玉の ' + k + ' 倍より ' + b + ' 個多いです。(1) 箱の中の玉の合計を y を使った式（最も簡単な形）で表しましょう。(2) y ＝ ' + x + ' のとき、玉は全部で何個になりますか？（(2) の答えの数を答えてください）',
        tot + ' 穀物', [(k * x + b) + ' 穀物', ((k + 1) * x - b) + ' 穀物', (k * (x + b) + x) + ' 穀物'],
        '(1) 合計は y ＋ (' + k + 'y ＋ ' + b + ') ＝ ' + (k + 1) + 'y ＋ ' + b + ' 個；(2) 代入：y ＝ ' + x + '：' + (k + 1) + ' × ' + x + ' ＋ ' + b + ' ＝ ' + tot + ' 穀物。',
        { mode: 'word', trap: '式をまとめたあとに青い玉の分（y）をたし忘れ' });
    },
    function () { // T20 [高階] 規律圖形火柴棒通項代入
      var n = H.ri(10, 20);
      var ans = 3 * n + 1;
      return H.mkQ(3, '（文字を使った式）マッチ棒を並べて正方形を横につなげて作ります。1個作るときは4本、2個では7本、3個では10本使い、同じように n 個の正方形を作るときは (3n ＋ 1) 本のマッチ棒が必要です。いま、 ' + n + ' 個の正方形をつなげて作るとき、マッチ棒は全部で何本必要ですか？',
        ans + ' 支店', [(4 * n) + ' 支店', (3 * n) + ' 支店', (3 * n + 4) + ' 支店'],
        '代入：n ＝ ' + n + '：3 × ' + n + ' ＋ 1 ＝ ' + (3 * n) + ' ＋ 1 ＝ ' + ans + ' 本になります（となりの正方形と1辺を共有するため、4n にはなりません）。',
        { mode: 'word', trap: '図形のきまりを 4n と誤って計算' });
    }
  ];

  // =========================================================================
  // 09. MATH-P5-09-EQUATION1：簡易方程（一）（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-09-EQUATION1'] = [
    function () { // T01 一步加法方程（天平圖）
      var a = H.ri(7, 25), x = H.ri(9, 32), rhs = x + a;
      return H.mkQ(1, 'つり合っている天秤の図を見て、方程式をときましょう：x ＋ ' + a + ' ＝ ' + rhs,
        'x = ' + x, ['x = ' + (rhs + a), 'x = ' + (x + 2), 'x = ' + Math.max(1, x - 2)],
        '天秤の両側から同じ数だけひきます： ' + a + '：x ＝ ' + rhs + ' － ' + a + ' ＝ ' + x + '。',
        { mode: 'fill', svg: H.SVG5.balance('x ＋ ' + a, String(rhs)) });
    },
    function () { // T02 一步減法方程（x － a ＝ b）
      var a = H.ri(8, 24), b = H.ri(15, 45), x = a + b;
      return H.mkQ(1, '方程式をときましょう：y － ' + a + ' ＝ ' + b,
        'y = ' + x, ['y = ' + Math.abs(b - a), 'y = ' + (x + 1), 'y = ' + (x - 2)],
        '式の両辺に同じ数をたします： ' + a + '：y ＝ ' + b + ' ＋ ' + a + ' ＝ ' + x + '。', { mode: 'fill' });
    },
    function () { // T03 一步乘法方程（天平圖）
      var k = H.ri(3, 9), x = H.ri(6, 18), rhs = k * x;
      return H.mkQ(1, 'つり合っている天秤の図を見て、方程式をときましょう：' + k + 'a ＝ ' + rhs,
        'a = ' + x, ['a = ' + (rhs - k), 'a = ' + (rhs + k), 'a = ' + (x + 1)],
        '天秤の両側を同じ数でわります： ' + k + '：a ＝ ' + rhs + ' ÷ ' + k + ' ＝ ' + x + '。',
        { mode: 'fill', svg: H.SVG5.balance(k + 'a', String(rhs)) });
    },
    function () { // T04 一步除法方程（m / k ＝ q）
      var k = H.ri(3, 8), q = H.ri(7, 16), x = k * q;
      return H.mkQ(1, '方程式をときましょう：m ÷ ' + k + ' ＝ ' + q,
        'm = ' + x, ['m = ' + (q + k), 'm = ' + Math.max(1, q - k), 'm = ' + (x + k)],
        '式の両辺に同じ数をかけます： ' + k + '：m ＝ ' + q + ' × ' + k + ' ＝ ' + x + '。', { mode: 'fill' });
    },
    function () { // T05 辨別哪一個才是方程
      var a = H.ri(3, 9), b = H.ri(12, 30);
      return H.mkQ(1, '次のうち、「方程式」はどれですか？',
        a + 'x ＝ ' + b, [a + 'x ＋ ' + b, a + ' ＋ ' + b + ' ＝ ' + (a + b), 'x ＋ ' + a + ' ＞ ' + b],
        '方程式には「わからない数（文字）」と「等号（＝）」の両方が必要です。正しいのは ' + a + 'x ＝ ' + b + ' だけです。', { mode: 'mc' });
    },
    function () { // T06 檢驗方程的解
      var k = H.ri(4, 8), x = H.ri(5, 12), rhs = k * x;
      return H.mkQ(1, '次のうち、方程式「' + k + 'n ＝ ' + rhs + '」の解（あてはまる数）はどれですか？',
        'n = ' + x, ['n = ' + (x + 1), 'n = ' + (x - 1), 'n = ' + (rhs - k)],
        'あてはめて確かめると、左辺 ＝ ' + k + ' × ' + x + ' ＝ ' + rhs + ' ＝ 右辺 となるので、n ＝ ' + x + '。', { mode: 'mc' });
    },
    function () { // T07 加數在前的加法方程（a ＋ x ＝ b）
      var a = H.ri(14, 38), x = H.ri(11, 29), rhs = a + x;
      return H.mkQ(1, '方程式をときましょう：' + a + ' ＋ p ＝ ' + rhs,
        'p = ' + x, ['p = ' + (a + rhs), 'p = ' + (x + 2), 'p = ' + Math.max(1, x - 3)],
        '両辺から引く： ' + a + '：p ＝ ' + rhs + ' － ' + a + ' ＝ ' + x + '。', { mode: 'fill' });
    },
    function () { // T08 小數一步加法方程
      var a = H.pick([2.4, 3.5, 4.8, 5.6]), x = H.pick([3.2, 4.5, 6.1, 7.4]);
      var rhs = H.rd(a + x, 1);
      return H.mkQ(1, '方程式をときましょう：x ＋ ' + a + ' ＝ ' + rhs,
        'x = ' + x, ['x = ' + H.rd(rhs + a, 1), 'x = ' + H.rd(x + 1, 1), 'x = ' + H.rd(Math.max(0.5, x - 1), 1)],
        '両辺から引く： ' + a + '：x ＝ ' + rhs + ' － ' + a + ' ＝ ' + x + '。', { mode: 'fill' });
    },
    function () { // T09 分數一步減法方程（同分母）
      var d = H.pick([5, 7, 8, 9]), a = H.ri(1, 2), b = H.ri(2, d - a - 1);
      var ans = H.frac(a + b, d);
      return H.mkQ(1, '方程式をときましょう：k － ' + H.frac(a, d) + ' ＝ ' + H.frac(b, d) + '（最も簡単な分数に約分）',
        'k = ' + ans, ['k = ' + H.frac(Math.abs(b - a) || 1, d), 'k = ' + H.frac(a + b + 1, d), 'k = 1'],
        '両辺にたす： ' + H.frac(a, d) + '：k ＝ ' + H.frac(b, d) + ' ＋ ' + H.frac(a, d) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 看圖列方程（天平兩側）
      var k = H.ri(3, 7), tot = k * H.ri(4, 11);
      return H.mkQ(1, '右の図の天秤はつり合っています。立方体1個の重さは w g です。天秤の関係を正しく表している方程式はどれですか？',
        k + 'w ＝ ' + tot, ['w ＋ ' + k + ' ＝ ' + tot, 'w ÷ ' + k + ' ＝ ' + tot, tot + 'w ＝ ' + k],
        '左のお皿には ' + k + ' 個の w（つまり ' + k + 'w）、右のお皿の重さは ' + tot + ' g なので、方程式は ' + k + 'w ＝ ' + tot + '。',
        { mode: 'mc', svg: H.SVG5.balance(k + ' 個の w', tot + ' g') });
    },
    function () { // T11 一步應用列方程（合共）
      var name = H.pick(H.NAMES), a = H.ri(18, 42), x = H.ri(15, 35), tot = a + x;
      return H.mkQ(1, name + 'ははじめ y 円持っていました。お母さんからさらに ' + a + ' 円もらったので、今は全部で ' + tot + ' 円になりました。y の値を求めましょう（方程式を立てて答えましょう）：',
        x + ' ユアン', [(tot + a) + ' ユアン', (x + 4) + ' ユアン', (x - 4) + ' ユアン'],
        '方程式：y ＋ ' + a + ' ＝ ' + tot + ' → y ＝ ' + tot + ' － ' + a + ' ＝ ' + x + ' 円です。', { mode: 'fill' });
    },
    function () { // T12 一步應用列方程（均分）
      var k = H.ri(4, 8), each = H.ri(6, 15), tot = k * each;
      return H.mkQ(1, 'n 個のビー玉を同じ数ずつ ' + k + ' 人の子どもに同じ数ずつ分けると、1人 ' + each + ' 個ずつになりました。はじめにあったビー玉は全部で何個ですか？（方程式を立てて答えましょう）',
        tot + ' 穀物', [(each + k) + ' 穀物', (each - k) + ' 穀物', (tot + k) + ' 穀物'],
        '方程式：n ÷ ' + k + ' ＝ ' + each + ' → n ＝ ' + each + ' × ' + k + ' ＝ ' + tot + ' 穀物。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 未知數在減數位置（a － x ＝ b）
      var x = H.ri(12, 28), b = H.ri(15, 34), a = x + b;
      return H.mkQ(2, '方程式をときましょう：' + a + ' － x ＝ ' + b + '（わからない数がひく数にあることに注意しましょう！）',
        'x = ' + x, ['x = ' + (a + b), 'x = ' + (b - 2), 'x = ' + (x + 2)],
        'ひく数 ＝ ひかれる数 － 差：x ＝ ' + a + ' － ' + b + ' ＝ ' + x + '（誤ってたし算をしないようにしましょう： ' + a + ' ＋ ' + b + '！）。',
        { mode: 'fill', trap: 'わからない数がひく数にあるのに誤ってたし算を使用' });
    },
    function () { // T14 [陷阱] 未知數在除數位置（a ÷ x ＝ b）
      var x = H.ri(4, 9), b = H.ri(5, 12), a = x * b;
      return H.mkQ(2, '方程式をときましょう：' + a + ' ÷ y ＝ ' + b + '（わからない数がわる数にあることに注意しましょう！）',
        'y = ' + x, ['y = ' + (a * b), 'y = ' + (a - b), 'y = ' + (x + 2)],
        'わる数 ＝ わられる数 ÷ 商：y ＝ ' + a + ' ÷ ' + b + ' ＝ ' + x + '（誤って計算しないようにしましょう： ' + a + ' × ' + b + '！）。',
        { mode: 'fill', trap: 'わからない数がわる数にあるのに誤ってかけ算を使用' });
    },
    function () { // T15 [陷阱] 逆向比較列方程（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), d = H.ri(12, 26), b = H.ri(28, 55), a = b + d;
      return H.mkQ(2, p[0] + 'はシールを ' + a + ' 枚持っていて、' + p[1] + '「もっと」' + d + ' 枚です。' + p[1] + 'が k 枚持っているとするとき、k を求めることができる方程式はどれですか？',
        'k ＋ ' + d + ' ＝ ' + a + '；k ＝ ' + b,
        ['k － ' + d + ' ＝ ' + a + '；k ＝ ' + (a + d), 'k ＋ ' + a + ' ＝ ' + d + '；k ＝ ' + b, d + 'k ＝ ' + a + '；k ＝ ' + b],
        p[0] + 'は' + p[1] + 'より多いので、つまり' + p[1] + 'の方が少ないです：k ＋ ' + d + ' ＝ ' + a + ' → k ＝ ' + b + '（「多い」という言葉を見てすぐに次の計算をしないようにしましょう： ' + a + ' ＋ ' + d + '）。',
        { mode: 'mc', trap: '逆の比較（「多い」を見てひき算してしまうミス）' });
    },
    function () { // T16 [陷阱] 逆向倍數列方程（「甲是乙的 k 倍，知甲求乙」）
      var k = H.ri(3, 6), b = H.ri(12, 24), a = k * b;
      var club = H.pick(H.CLUBS);
      return H.mkQ(2, club + '高学年の児童は ' + a + ' 人で、これは低学年の児童の人数の ' + k + ' 倍です。低学年の児童を m 人として、m の値を求めましょう（方程式を立てて答えましょう）：',
        b + ' 人', [(a * k) + ' 人', (a - k) + ' 人', (b + k) + ' 人'],
        '方程式：' + k + 'm ＝ ' + a + ' → m ＝ ' + a + ' ÷ ' + k + ' ＝ ' + b + ' 人。',
        { mode: 'fill', trap: '逆算の倍数問題で誤ってかけ算を使ってしまう' });
    },
    function () { // T17 [陷阱] 先化簡再解一步方程（ax ＋ bx ＝ c）
      var a = H.ri(2, 4), b = H.ri(2, 5), x = H.ri(5, 13), c = (a + b) * x;
      return H.mkQ(2, '先に文字の項をまとめてから、方程式をときましょう：' + a + 'x ＋ ' + b + 'x ＝ ' + c,
        'x = ' + x, ['x = ' + Math.round(c / a), 'x = ' + (c - a - b), 'x = ' + (x + 1)],
        '文字の項をまとめると ' + (a + b) + 'x ＝ ' + c + ' → x ＝ ' + c + ' ÷ ' + (a + b) + ' ＝ ' + x + '。',
        { mode: 'fill', trap: '文字の項をまとめるときに、前の数をたし忘れ' });
    },
    function () { // T18 [陷阱] 單位不同的一步方程（米與厘米）
      var cutCm = H.pick([35, 45, 65, 75]);
      var leftM = H.pick([1.2, 1.5, 1.8]);
      var leftCm = Math.round(leftM * 100);
      var origCm = cutCm + leftCm;
      return H.mkQ(2, '1本のひもの元の長さは y cm です。そこから ' + cutCm + ' cm 切り取ると、残りは ' + leftM + ' m になりました。方程式を立てて y の値を求めましょう：',
        origCm + ' センチメートル', [H.fmt(H.rd(cutCm + leftM, 1), 1) + ' センチメートル', (leftCm - cutCm) + ' センチメートル', (origCm + 10) + ' センチメートル'],
        'まず単位をそろえます：' + leftM + ' メートル ＝ ' + leftCm + ' cm です。方程式：y － ' + cutCm + ' ＝ ' + leftCm + ' → y ＝ ' + origCm + ' センチメートルです。',
        { mode: 'fill', trap: '方程式の左辺と右辺で単位がそろっていません' });
    },
    function () { // T19 [高階] 列方程求長方形未知邊長（已知面積）
      var W = H.ri(6, 12), L = H.ri(13, 22), area = L * W;
      return H.mkQ(3, '（方程式を立てて答えましょう）長方形の花だんの面積は ' + area + ' m²、よこは ' + W + ' m です。花だんのたてを y m として、方程式を立ててたての長さを求め、答えの文も書きましょう：',
        L + ' m', [(area - W) + ' m', Math.round(area / 2 - W) + ' m', (L + 2) + ' m'],
        '花だんのたてを y m とします。方程式：' + W + 'y ＝ ' + area + ' → y ＝ ' + area + ' ÷ ' + W + ' ＝ ' + L + '。答え：花だんのたての長さは ' + L + ' mです。',
        { mode: 'word', trap: '面積の公式と周の長さの公式の混同' });
    },
    function () { // T20 [高階] 列方程解購物找回原價題
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_SPORT);
      var paid = 200, change = H.ri(32, 88), price = paid - change;
      return H.mkQ(3, '（方程式を立てて答えましょう）' + name + 'はスポーツ用品店で' + item + 'を1つ買い、200 円を払ったところ、店員さんから ' + change + ' 円のおつりをもらいました。この' + item + 'の元の値段を p 円として、方程式を立てて p の値を求めましょう：',
        price + ' ユアン', [(paid + change) + ' ユアン', (price + 10) + ' ユアン', (price - 10) + ' ユアン'],
        '元の値段を p 円とします。方程式：200 － p ＝ ' + change + '（または p ＋ ' + change + ' ＝ 200）→ p ＝ 200 － ' + change + ' ＝ ' + price + '。答え：この' + item + 'の元の値段は ' + price + ' 円です。',
        { mode: 'word', trap: '方程式を立てるときに、わからない数がひく数にある問題' });
    }
  ];

  // =========================================================================
  // 10. MATH-P5-10-PARAAREA：平行四邊形的面積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-10-PARAAREA'] = [
    function () { // T01 基本公式求面積（附 SVG 圖）
      var b = H.ri(7, 16), h = H.ri(4, 10), area = b * h;
      return H.mkQ(1, '右の図を見て、この平行四辺形の面積を求めましょう：',
        area + ' cm²', [(area / 2) + ' cm²', ((b + h) * 2) + ' cm²', (area + b) + ' cm²'],
        '平行四辺形の面積 ＝ 底辺 × 高さ ＝ ' + b + ' × ' + h + ' ＝ ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.para(b, h, null, 'cm') });
    },
    function () { // T02 附斜邊干擾求面積（SVG 必考陷阱）
      var b = H.ri(8, 15), h = H.ri(4, 8), slant = h + H.ri(2, 4);
      var area = b * h;
      return H.mkQ(1, '図を見て、平行四辺形の面積を求めましょう（高さと斜めの辺の違いに注意しましょう）：',
        area + ' cm²', [(b * slant) + ' cm²', ((b + slant) * 2) + ' cm²', (area / 2) + ' cm²'],
        '高さは底辺と垂直でなければならないため、高さは ' + h + ' cm（' + slant + ' cm は斜めの辺です）、面積 ＝ ' + b + ' × ' + h + ' ＝ ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.para(b, h, slant, 'cm') });
    },
    function () { // T03 面積單位（平方米）
      var b = H.ri(9, 18), h = H.ri(5, 11), area = b * h;
      return H.mkQ(1, '平行四辺形の形をした芝生があり、底辺は ' + b + ' m、対応する高さは ' + h + ' m です。この芝生の面積は何 m² ですか？',
        area + ' m²', [((b + h) * 2) + ' m²', (area / 2) + ' m²', (area + 10) + ' m²'],
        '面積 ＝ ' + b + ' × ' + h + ' ＝ ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 割補法原理概念
      return H.mkQ(1, '平行四辺形を高さにそって切り、できた三角形を反対側に動かして長方形を作りました。この長方形の「たて」は、もとの平行四辺形のどれと同じですか？',
        '高さ', ['斜めの辺', '底辺', '周の長さの半分'],
        '図形を切り取って動かした後の長方形のよこ ＝ 平行四辺形の底辺、長方形のたて ＝ 平行四辺形の高さとなり、面積は変わりません。', { mode: 'mc' });
    },
    function () { // T05 已知面積和底，反推高
      var b = H.ri(6, 14), h = H.ri(5, 11), area = b * h;
      return H.mkQ(1, 'ある平行四辺形の面積は ' + area + ' cm²、底辺は ' + b + ' cmのとき、対応する高さは何cmですか？',
        h + ' センチメートル', [(h * 2) + ' センチメートル', (area - b) + ' センチメートル', (h + 2) + ' センチメートル'],
        '高さ ＝ 面積 ÷ 底辺 ＝ ' + area + ' ÷ ' + b + ' ＝ ' + h + ' センチメートルです。', { mode: 'fill' });
    },
    function () { // T06 已知面積和高，反推底
      var b = H.ri(8, 17), h = H.ri(4, 9), area = b * h;
      return H.mkQ(1, 'ある平行四辺形の面積は ' + area + ' cm²、高さは ' + h + ' cmのとき、底辺は何cmですか？',
        b + ' cm', [(b * 2) + ' cm', (area - h) + ' cm', (b + 3) + ' cm'],
        '底辺 ＝ 面積 ÷ 高さ ＝ ' + area + ' ÷ ' + h + ' ＝ ' + b + ' cm。', { mode: 'fill' });
    },
    function () { // T07 小數底或高求面積
      var b = H.pick([4.5, 6.5, 8.5, 7.2]), h = H.pick([4, 6, 8]);
      var area = H.rd(b * h, 1);
      return H.mkQ(1, '平行四辺形の底辺は ' + b + ' cm、高さは ' + h + ' cm です。この長方形の面積は何 cm² ですか？',
        H.fmt(area, 1) + ' cm²', [H.fmt(area / 2, 1) + ' cm²', H.fmt((b + h) * 2, 1) + ' cm²', H.fmt(area + h, 1) + ' cm²'],
        '面積 ＝ ' + b + ' × ' + h + ' ＝ ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 平行四邊形的高的條數
      return H.mkQ(1, '1つの平行四辺形で、同じ1組の向かい合う辺を底辺とするとき、垂直な高さは何本ひくことができますか？',
        '無数にある', ['1本だけひける', '2本だけひける', '4本だけひける'],
        '平行な2本の向かい合う辺の間の垂直な長さはどこも同じなので、同じ長さの高さを何本でも（無限に）ひくことができます。', { mode: 'mc' });
    },
    function () { // T09 香港集合包容定義（正方形/長方形屬平行四邊形）
      return H.mkQ(1, '小学校の算数の図形の分類によると、次のうち「正しい」説明はどれですか？',
        'すべての長方形と正方形は平行四辺形にふくまれる',
        ['正方形は平行四辺形にふくまれない', 'すべての平行四辺形は長方形である', '台形は平行四辺形に含まれる'],
        '2組の向かい合う辺が平行であれば平行四辺形なので、正方形・長方形・ひし形はすべて平行四辺形にふくまれます。', { mode: 'mc' });
    },
    function () { // T10 等底等高面積比較
      var b = H.ri(6, 12), h = H.ri(5, 9);
      return H.mkQ(1, '平行四辺形アと平行四辺形イの底辺はどちらも ' + b + ' cm、高さもどちらも ' + h + ' cmですが、アのほうがイより大きくかたむいています。どちらの面積が大きいですか？',
        'どちらの面積も同じ', ['アの面積のほうが大きい', 'イの面積のほうが大きい', 'くらべられない'],
        '平行四辺形の面積は底辺と高さだけで決まり（底辺と高さが同じなら面積も同じ）、かたむきには関係ありません。', { mode: 'mc' });
    },
    function () { // T11 兩塊相同平行四邊形拼合面積
      var b = H.ri(6, 11), h = H.ri(4, 8), tot = 2 * b * h;
      return H.mkQ(1, '同じ大きさで、底辺 ' + b + ' cm、高さが ' + h + ' cmの平行四辺形のタイルを2枚、重ならないように合わせると、合計の面積は何cm²ですか？',
        tot + ' cm²', [(b * h) + ' cm²', (tot * 2) + ' cm²', ((b + h) * 4) + ' cm²'],
        '1枚の面積 ＝ ' + b + ' × ' + h + ' ＝ ' + (b * h) + ' cm²；2枚の合計の面積 ＝ ' + (b * h) + ' × 2 ＝ ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T12 底和高同時擴大 2 倍
      var area = H.ri(12, 30);
      return H.mkQ(1, '平行四辺形の面積は ' + area + ' cm²です。この平行四辺形の底辺と高さをそれぞれもとの2倍にすると、新しい面積は何cm²になりますか？',
        (area * 4) + ' cm²', [(area * 2) + ' cm²', (area * 8) + ' cm²', (area + 4) + ' cm²'],
        '新しい面積 ＝ (底辺 × 2) × (高さ × 2) ＝ もとの面積 × 4 ＝ ' + area + ' × 4 ＝ ' + (area * 4) + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 兩組不同底與高互相對應反推（核心名校題）
      var b1 = 12, h1 = 6, b2 = 9, h2 = 8; // 12*6=72, 9*8=72
      var scale = H.pick([1, 2]);
      b1 *= scale; h1 *= scale; b2 *= scale; h2 *= scale;
      return H.mkQ(2, '平行四辺形の1組の底辺は ' + b1 + ' cm、対応する高さは ' + h1 + ' cmです。もう1組のななめの辺を底辺とすると、その長さは ' + b2 + ' cmです。この ' + b2 + ' cmの底辺に対応する高さは何cmですか？',
        h2 + ' cm', [h1 + ' cm', Math.round((b1 * h2) / b2) + ' cm', (b1 - b2 + h1) + ' cm'],
        '同じ平行四辺形なので面積は等しくなります：面積 ＝ ' + b1 + ' × ' + h1 + ' ＝ ' + (b1 * h1) + ' cm²；もう1つの高さ ＝ ' + (b1 * h1) + ' ÷ ' + b2 + ' ＝ ' + h2 + ' cm。',
        { mode: 'fill', trap: '2組の底辺と高さの対応のとりちがえ' });
    },
    function () { // T14 [陷阱] 長方形框架拉斜成平行四邊形（周界 vs 面積）
      return H.mkQ(2, 'ストローで作った長方形の動くわくをそっとかたむけて、平行四辺形にしました。「周の長さ」と「面積」はどのように変わりますか？',
        '周の長さは変わらず、面積は小さくなる', ['周の長さも面積も変わらない', '周の長さは大きくなり、面積は小さくなる', '周の長さも面積も小さくなる'],
        '4本のストローの長さは変わらないので周の長さは同じですが、かたむけると垂直な高さが低くなるため、面積は小さくなります！',
        { mode: 'mc', trap: 'わくをかたむけても面積が変わらないと誤解' });
    },
    function () { // T15 [陷阱] 單位不統一（米與厘米混用）
      var bM = H.pick([1.2, 1.5, 2.4]), hCm = H.pick([40, 50, 60]);
      var areaCm2 = Math.round(bM * 100 * hCm);
      return H.mkQ(2, '平行四辺形の木の板の底辺は ' + bM + ' m、高さは ' + hCm + ' cm です。この面積は何 cm² ですか？',
        areaCm2 + ' cm²', [Math.round(bM * hCm) + ' cm²', (areaCm2 / 10) + ' cm²', (areaCm2 * 10) + ' cm²'],
        '先に単位をそろえます：' + bM + ' メートル ＝ ' + Math.round(bM * 100) + ' センチメートル、面積 ＝ ' + Math.round(bM * 100) + ' × ' + hCm + ' ＝ ' + areaCm2 + ' cm²。',
        { mode: 'fill', trap: 'mとcmを換算せずにそのままかけてしまった' });
    },
    function () { // T16 [陷阱] 已知周界與一條邊長反推底再求面積
      var slant = H.ri(6, 10), b = H.ri(11, 16), perim = 2 * (b + slant), h = slant - 2;
      var area = b * h;
      return H.mkQ(2, '平行四辺形の周の長さは ' + perim + ' cmで、1つのななめの辺の長さは ' + slant + ' cm、底辺に対する高さは ' + h + ' cmです。この平行四辺形の面積を求めましょう：',
        area + ' cm²', [(slant * h) + ' cm²', ((perim - slant) * h) + ' cm²', (b * slant) + ' cm²'],
        '先に周の長さから底辺を求めます：底辺 ＝ ' + perim + ' ÷ 2 － ' + slant + ' ＝ ' + b + ' cm、面積 ＝ ' + b + ' × ' + h + ' ＝ ' + area + ' cm²。',
        { mode: 'fill', trap: '周の長さから底辺の長さを逆算' });
    },
    function () { // T17 [陷阱] 面積與周界並考（用斜邊算周界，用高算面積）
      var b = H.ri(10, 16), h = H.ri(5, 7), slant = h + 3;
      var perim = 2 * (b + slant);
      return H.mkQ(2, '図を見て、この平行四辺形の「周の長さ」を求めましょう（高さをまちがえて使わないように注意！）：',
        perim + ' cm', [(2 * (b + h)) + ' cm', (b * h) + ' cm', (b + slant) + ' cm'],
        '周の長さはまわりの4つの辺の合計です：(' + b + ' ＋ ' + slant + ') × 2 ＝ ' + perim + ' cm（点線の ' + h + ' cmは内側の高さなので、周の長さには入れません）。',
        { mode: 'fill', svg: H.SVG5.para(b, h, slant, 'cm'), trap: '周の長さを求めるときに内側の高さを誤用' });
    },
    function () { // T18 [陷阱] 鋪設費用／種花數量（先求面積再乘單價）
      var b = H.ri(8, 14), h = H.ri(5, 8), rate = H.pick([15, 20, 25]);
      var area = b * h, cost = area * rate;
      return H.mkQ(2, '公園に平行四辺形の花だんがあり、底辺は ' + b + ' m、高さ ' + h + ' mです。1 m²あたりチューリップを ' + rate + ' 本植えられるとき、この花だんには全部で何本植えられますか？',
        cost + ' 本', [(area + rate) + ' 本', Math.round(cost / 2) + ' 本', ((b + h) * 2 * rate) + ' 本'],
        '花だんの面積 ＝ ' + b + ' × ' + h + ' ＝ ' + area + ' m²；合計 ＝ ' + area + ' × ' + rate + ' ＝ ' + cost + ' 本です。',
        { mode: 'fill', trap: '面積の応用問題と周の長さの混同' });
    },
    function () { // T19 [高階] 長方形草地開平行四邊形小路（平移扣減法）
      var L = H.ri(18, 26), W = H.ri(10, 14), roadW = H.ri(2, 4);
      var grass = (L - roadW) * W;
      return H.mkQ(3, '（式を立てる文章題）長方形の芝生は、長さが ' + L + ' m、よこ ' + W + ' mで、真ん中に幅 ' + roadW + ' mの平行四辺形の道（上下の辺をつらぬく道）がつくられています。残りの芝生の面積は何m²ですか？',
        grass + ' 平方メートル', [(L * W) + ' 平方メートル', ((L - roadW) * (W - roadW)) + ' 平方メートル', (L * W - roadW) + ' 平方メートル'],
        '道の底辺 ＝ ' + roadW + ' m、高さ ＝ ' + W + ' m、面積 ＝ ' + roadW + ' × ' + W + ' ＝ ' + (roadW * W) + ' m²；残りの芝生 ＝ ' + L + ' × ' + W + ' － ' + roadW + ' × ' + W + ' ＝ (' + L + ' － ' + roadW + ') × ' + W + ' ＝ ' + grass + ' m²です。',
        { mode: 'word', trap: '道がつらぬく問題（平行移動）' });
    },
    function () { // T20 [高階] 等高雙平行四邊形合拼與剪裁
      var b1 = H.ri(9, 14), b2 = H.ri(5, 8), h = H.ri(6, 9);
      var diff = (b1 - b2) * h;
      return H.mkQ(3, '（式を立てる文章題）底辺 ' + b1 + ' cm、高さ ' + h + ' cmの平行四辺形の色紙から、同じ高さで底辺が ' + b2 + ' cmの小さな平行四辺形を切り取ると、残りの部分の面積は何cm²ですか？（かっこを使った式を立てましょう）',
        diff + ' cm²', [(b1 * h) + ' cm²', ((b1 + b2) * h) + ' cm²', Math.round(diff / 2) + ' cm²'],
        '式：(' + b1 + ' － ' + b2 + ') × ' + h + ' ＝ ' + (b1 - b2) + ' × ' + h + ' ＝ ' + diff + ' cm²です。',
        { mode: 'word', trap: 'かっこを使った式で計算を工夫する' });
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
      return H.mkQ(1, '図を見て、この鋭角三角形の面積を求めましょう：',
        area + ' cm²', [(b * h) + ' cm²', (b + h) + ' cm²', (area + b) + ' cm²'],
        '三角形の面積 ＝ 底辺 × 高さ ÷ 2 ＝ ' + b + ' × ' + h + ' ÷ 2 ＝ ' + area + ' cm²（2でわるのを忘れないように！）。',
        { mode: 'fill', svg: H.SVG5.tri('acute', b, h, null, 'cm') });
    },
    function () { // T02 直角三角形面積（附斜邊干擾 SVG）
      var triples = [[6, 8, 10], [8, 15, 17], [9, 12, 15], [5, 12, 13], [10, 24, 26]];
      var t = H.pick(triples);
      var area = (t[0] * t[1]) / 2;
      return H.mkQ(1, '図を見て、この直角三角形の面積を求めましょう：',
        area + ' cm²', [(t[0] * t[1]) + ' cm²', ((t[1] * t[2]) / 2) + ' cm²', (t[0] + t[1] + t[2]) + ' cm²'],
        '直角三角形の直角をはさむ2つの辺は、たがいに底辺と高さになります（' + t[2] + ' cm は斜めの辺です）、面積 ＝ ' + t[1] + ' × ' + t[0] + ' ÷ 2 ＝ ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('right', t[1], t[0], t[2], 'cm') });
    },
    function () { // T03 鈍角三角形外部高求面積（附 SVG 圖）
      var b = H.ri(6, 14), h = H.ri(5, 10);
      if ((b * h) % 2 !== 0) h += 1;
      var slant = h + H.ri(2, 4);
      var area = (b * h) / 2;
      return H.mkQ(1, '図を見て、この鈍角三角形は高さが図形の外側に書かれています。面積を求めましょう：',
        area + ' cm²', [(b * h) + ' cm²', Math.round((b * slant) / 2) + ' cm²', (area + h) + ' cm²'],
        '高さが三角形の内側にあっても外側の延長線上にあっても、公式は同じく 底辺 × 高さ ÷ 2 ＝ ' + b + ' × ' + h + ' ÷ 2 ＝ ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('obtuse', b, h, slant, 'cm') });
    },
    function () { // T04 雙拼旋轉法原理概念
      return H.mkQ(1, '「まったく同じ形・大きさ」の三角形を2つ合わせると、かならずどんな図形ができ、そこから三角形の面積の公式をみちびき出せますか？',
        '平行四辺形', ['正方形', '台形', '円'],
        'どの2つの合同な三角形でも回転させて合わせると、同じ底辺と高さの平行四辺形になるため、三角形の面積 ＝ 平行四辺形の面積 ÷ 2 となります。', { mode: 'mc' });
    },
    function () { // T05 帶斜邊干擾的銳角三角形（SVG）
      var b = H.ri(8, 16), h = H.ri(4, 9);
      if ((b * h) % 2 !== 0) b += 1;
      var slant = h + H.ri(2, 5);
      var area = (b * h) / 2;
      return H.mkQ(1, '図を見て、三角形の面積を計算しましょう（垂直な高さを正しく選びましょう）：',
        area + ' cm²', [Math.round((b * slant) / 2) + ' cm²', (b * h) + ' cm²', (area + 5) + ' cm²'],
        '底辺 ' + b + ' cmに垂直な高さは ' + h + ' cm、面積 = ' + b + ' × ' + h + ' ÷ 2 ＝ ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('acute', b, h, slant, 'cm') });
    },
    function () { // T06 三角形面積小數結果
      var b = H.pick([5, 7, 9, 11]), h = H.pick([3, 5, 7]);
      var area = H.rd((b * h) / 2, 1);
      return H.mkQ(1, '三角形の底辺の長さは ' + b + ' cm、高さは ' + h + ' cm です。この面積は何 cm² ですか？',
        H.fmt(area, 1) + ' cm²', [(b * h) + ' cm²', H.fmt(area + 0.5, 1) + ' cm²', H.fmt(area - 0.5, 1) + ' cm²'],
        '面積 ＝ ' + b + ' × ' + h + ' ÷ 2 ＝ ' + (b * h) + ' ÷ 2 ＝ ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 等腰直角三角形面積
      var s = H.ri(4, 12) * 2;
      var area = (s * s) / 2;
      return H.mkQ(1, '直角二等辺三角形の赤いスカーフは、直角をはさむ2つの辺がどちらも ' + s + ' cm です。この面積は何 cm² ですか？',
        area + ' cm²', [(s * s) + ' cm²', (s * 2) + ' cm²', (area / 2) + ' cm²'],
        '面積 ＝ ' + s + ' × ' + s + ' ÷ 2 ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 等底等高的三角形與平行四邊形關係
      var pa = H.ri(24, 60) * 2;
      return H.mkQ(1, 'ある平行四辺形の面積は ' + pa + ' cm²のとき、それと「底辺と高さが同じ」三角形の面積は何cm²ですか？',
        (pa / 2) + ' cm²', [pa + ' cm²', (pa * 2) + ' cm²', (pa / 4) + ' cm²'],
        '底辺と高さが同じ三角形の面積は、平行四辺形の半分です：' + pa + ' ÷ 2 ＝ ' + (pa / 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 已知三角形面積求等底等高平行四邊形面積
      var ta = H.ri(14, 45);
      return H.mkQ(1, '三角形の面積は ' + ta + ' m²です。これと底辺と高さが同じ平行四辺形の面積は何m²ですか？',
        (ta * 2) + ' m²', [ta + ' m²', H.fmt(ta / 2, 1) + ' m²', (ta * 4) + ' m²'],
        '底辺と高さが同じ平行四辺形の面積は、三角形の2倍です：' + ta + ' × 2 ＝ ' + (ta * 2) + ' m²。', { mode: 'fill' });
    },
    function () { // T10 三角形高的條數
      return H.mkQ(1, '1つの三角形には、異なる高さが全部で何本ありますか（3つの異なる辺をそれぞれ底辺としたとき）？',
        '3本', ['1本', '2本', '無数にある'],
        '三角形には3本の辺があり、それぞれの辺を底辺とすると1本ずつ高さが対応するため、全部で3本の高さがあります。', { mode: 'mc' });
    },
    function () { // T11 香港集合包容定義（等邊屬等腰）
      return H.mkQ(1, '小学校の算数の図形の分類によると、次のうち「正しい」説明はどれですか？',
        'すべての正三角形は二等辺三角形にふくまれる',
        ['正三角形は二等辺三角形にふくまれない', '直角三角形にはかならず2本の高さが外側にある', '鈍角三角形には高さがない'],
        '二等辺三角形は「少なくとも2つの辺の長さが等しい三角形」と定義されており、正三角形は3つの辺が等しいため、かならず二等辺三角形にふくまれます。', { mode: 'mc' });
    },
    function () { // T12 多面三角旗總面積
      var b = H.ri(10, 20), h = H.ri(12, 24);
      if ((b * h) % 2 !== 0) b += 1;
      var n = H.ri(4, 8), tot = ((b * h) / 2) * n;
      return H.mkQ(1, '創立記念日のために、同じ三角形の小旗を ' + n + ' 枚作ります。1枚あたりの底辺は ' + b + ' cm、高さが ' + h + ' cmのとき、布は全部で何cm²必要ですか？',
        tot + ' cm²', [(tot * 2) + ' cm²', ((b * h) / 2) + ' cm²', (tot + b * h) + ' cm²'],
        '1枚の面積 ＝ ' + b + ' × ' + h + ' ÷ 2 ＝ ' + ((b * h) / 2) + ' cm²；' + n + ' 枚で合計 ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 已知面積和底，反推高（必先乘 2！）
      var b = H.ri(6, 14), h = H.ri(5, 11);
      if ((b * h) % 2 !== 0) b += 1;
      var area = (b * h) / 2;
      return H.mkQ(2, '三角形の面積は ' + area + ' cm²、底辺は ' + b + ' cmです。高さは何cmですか？（2をかけるのを忘れないように！）',
        h + ' cm', [H.fmt(area / b, 1) + ' cm', (h * 2) + ' cm', (area - b) + ' cm'],
        '高さ ＝ 面積 × 2 ÷ 底辺 ＝ ' + area + ' × 2 ÷ ' + b + ' ＝ ' + h + ' cm（いちばん多いミス：先に2をかけるのを忘れること！）。',
        { mode: 'fill', trap: '三角形の高さを逆算するときに先に2をかけるのを忘れた' });
    },
    function () { // T14 [陷阱] 已知面積和高，反推底（必先乘 2！）
      var b = H.ri(8, 16), h = H.ri(4, 10);
      if ((b * h) % 2 !== 0) h += 1;
      var area = (b * h) / 2;
      return H.mkQ(2, '三角形の花だんの面積は ' + area + ' m²、高さは ' + h + ' mです。底辺は何mですか？',
        b + ' m', [H.fmt(area / h, 1) + ' m', (b * 2) + ' m', (b + 2) + ' m'],
        '底辺 ＝ 面積 × 2 ÷ 高さ ＝ ' + area + ' × 2 ÷ ' + h + ' ＝ ' + b + ' m。',
        { mode: 'fill', trap: '三角形の底辺を逆算するときに先に2をかけるのを忘れた' });
    },
    function () { // T15 [陷阱] 平行線間同底不同頂點三角形比較
      var b = H.ri(8, 14), h = H.ri(5, 9), area = (b * h) / 2;
      if ((b * h) % 2 !== 0) { b += 1; area = (b * h) / 2; }
      return H.mkQ(2, '間が ' + h + ' cmはなれた2本の平行線の間に、底辺がどちらも ' + b + ' cmの三角形を2つ（1つは鋭角三角形、もう1つは鈍角三角形）かきました。この2つの三角形の面積の差は何cm²ですか？',
        '0 cm²', [area + ' cm²', (h) + ' cm²', (b) + ' cm²'],
        '2本の平行線の間の距離はどこも同じなので、2つの三角形は「底辺も高さも同じ」になり、面積はどちらも ' + area + ' cm²、よって差は 0 cm² です！',
        { mode: 'mc', trap: '平行線の間の同じ底辺・同じ高さの面積は等しい' });
    },
    function () { // T16 [陷阱] 長方形內剪出最大三角形
      var L = H.ri(10, 20), W = H.ri(6, 12);
      var area = (L * W) / 2;
      return H.mkQ(2, '長さ ' + L + ' cm、横が ' + W + ' cmの長方形の画用紙から、面積がいちばん大きい三角形を切り取るとき、この三角形の面積は何cm²ですか？',
        area + ' cm²', [(L * W) + ' cm²', ((W * W) / 2) + ' cm²', (area + W) + ' cm²'],
        'いちばん大きい三角形は、長方形の長さを底辺、幅を高さとするので、面積はちょうど長方形の半分になります：' + L + ' × ' + W + ' ÷ 2 ＝ ' + area + ' cm²。',
        { mode: 'fill', trap: '長方形の中の最大の三角形の面積は半分' });
    },
    function () { // T17 [陷阱] 直角三角形利用面積反推斜邊上的高
      var triples = [[6, 8, 10], [12, 16, 20], [15, 20, 25]];
      var t = H.pick(triples);
      var area = (t[0] * t[1]) / 2;
      var hHyp = H.rd((area * 2) / t[2], 1);
      return H.mkQ(2, '直角三角形の直角をはさむ2つの辺がそれぞれ ' + t[0] + ' cm と ' + t[1] + ' cm、斜辺の長さが ' + t[2] + ' cmです。この斜辺に対する垂直な高さは何cmですか？',
        H.fmt(hHyp, 1) + ' cm', [H.fmt(hHyp / 2, 1) + ' cm', t[0] + ' cm', H.fmt(H.rd(hHyp + 1.2, 1), 1) + ' cm'],
        'まず直角をはさむ2つの辺から面積を求めます ＝ ' + t[0] + ' × ' + t[1] + ' ÷ 2 ＝ ' + area + ' cm²；斜辺に対する高さ ＝ ' + area + ' × 2 ÷ ' + t[2] + ' ＝ ' + H.fmt(hHyp, 1) + ' cm。',
        { mode: 'fill', svg: H.SVG5.tri('right', t[1], t[0], t[2], 'cm'), trap: '面積が同じことを使って斜辺の高さを求める' });
    },
    function () { // T18 [陷阱] 單位換算（米與厘米）求三角形面積
      var bM = H.pick([1.2, 1.6, 2.4]), hCm = H.pick([50, 60, 80]);
      var areaCm2 = Math.round((bM * 100 * hCm) / 2);
      return H.mkQ(2, '三角形の標識の底辺は ' + bM + ' m、高さは ' + hCm + ' cm です。この面積は何 cm² ですか？',
        areaCm2 + ' cm²', [(areaCm2 * 2) + ' cm²', Math.round((bM * hCm) / 2) + ' cm²', (areaCm2 / 10) + ' cm²'],
        bM + ' メートル ＝ ' + Math.round(bM * 100) + ' センチメートル、面積 ＝ ' + Math.round(bM * 100) + ' × ' + hCm + ' ÷ 2 ＝ ' + areaCm2 + ' cm²。',
        { mode: 'fill', trap: '単位換算と ÷ 2 の二重のひっかけ' });
    },
    function () { // T19 [高階] 長方形布剪等腰直角小三角旗最多幾面（不可拼貼）
      var side = H.pick([20, 25, 30]);
      var nx = H.ri(3, 5), ny = H.ri(2, 4);
      var L = side * nx + 10, W = side * ny + 8;
      var maxFlags = nx * ny * 2;
      return H.mkQ(3, '（式を書く文章題）たて ' + L + ' cm、横が ' + W + ' cm の長方形の布から、直角をはさむ 2 辺がともに ' + side + ' cm の直角二等辺三角形の小旗を切り取ります（余った布をつなぎ合わせることはできません）。最大で何枚の小旗を切り取れますか。',
        maxFlags + ' 枚', [(nx * ny) + ' 枚', Math.floor((L * W) / ((side * side) / 2)) + ' 枚', (maxFlags + 2) + ' 枚'],
        '小旗 2 枚で 1 辺が ' + side + ' cm の正方形が 1 つ作れます！たてに ' + L + ' ÷ ' + side + ' ＝ ' + nx + ' 個（10 cm 余って足りません）、よこに ' + W + ' ÷ ' + side + ' ＝ ' + ny + ' 個（8 cm 余って足りません）切り取れるので、合計 ' + nx + ' × ' + ny + ' ＝ ' + (nx * ny) + ' 個の正方形、つまり小旗 ' + (nx * ny) + ' × 2 ＝ ' + maxFlags + ' 枚分になります（全体の面積をわってはいけません！）。',
        { mode: 'word', trap: '切り取りはつなぎ合わせ不可（まず正方形に組み、辺ごとに整数で切り取る）' });
    },
    function () { // T20 [高階] 正方形減角（求陰影面積）
      var S = H.pick([12, 16, 20]);
      var cut = S / 2;
      var triArea = (cut * cut) / 2;
      var rem = S * S - triArea;
      return H.mkQ(3, '（式を書く文章題）1 辺が ' + S + ' センチメートルの正方形の工作用紙の 1 つの角から、となり合う 2 つの辺の真ん中の点どうしを結んで直角三角形を 1 つ切り取ります。残った紙の面積は何平方センチメートルですか。',
        rem + ' cm²', [(S * S - cut * cut) + ' cm²', triArea + ' cm²', (S * S - S) + ' cm²'],
        '正方形の面積 ＝ ' + S + ' × ' + S + ' ＝ ' + (S * S) + ' cm²、切り取る三角形の直角をはさむ 2 辺はともに ' + S + ' ÷ 2 ＝ ' + cut + ' cm、面積 = ' + cut + ' × ' + cut + ' ÷ 2 ＝ ' + triArea + ' cm²、残り ＝ ' + (S * S) + ' － ' + triArea + ' ＝ ' + rem + ' cm²です。',
        { mode: 'word', trap: '角を切り取る三角形の辺の長さは真ん中の点（半分）' });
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
      return H.mkQ(1, '図を見て、この台形の面積を求めましょう：',
        area + ' cm²', [((top + bot) * h) + ' cm²', (top * bot * h / 2) + ' cm²', (area + h) + ' cm²'],
        '台形の面積 ＝ (上底 ＋ 下底) × 高さ ÷ 2 ＝ (' + top + ' ＋ ' + bot + ') × ' + h + ' ÷ 2 ＝ ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.trap(top, bot, h, null, 'cm') });
    },
    function () { // T02 附斜邊干擾求梯形面積（SVG）
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), h = H.ri(4, 8), slant = h + H.ri(2, 4);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, '図を見て、台形の面積を求めましょう（高さと斜めの辺の区別に気をつけましょう）：',
        area + ' cm²', [Math.round(((top + bot) * slant) / 2) + ' cm²', ((top + bot) * h) + ' cm²', (area + top) + ' cm²'],
        '高さは上底と下底に垂直な ' + h + ' cm（斜めの辺 ' + slant + ' cm ではありません）、面積 ＝ (' + top + ' ＋ ' + bot + ') × ' + h + ' ÷ 2 ＝ ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.trap(top, bot, h, slant, 'cm') });
    },
    function () { // T03 直角梯形面積
      var top = H.ri(5, 9), bot = top + H.ri(3, 7), h = H.ri(4, 8);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'ある直角台形の上底は ' + top + ' メートル、下底は ' + bot + ' メートル、底辺に垂直な辺の長さは ' + h + ' メートルです。この台形の面積は何平方メートルですか。',
        area + ' m²', [((top + bot) * h) + ' m²', (bot * h) + ' m²', (area + 4) + ' m²'],
        '直角台形で底辺に垂直な辺がそのまま高さになります：(' + top + ' ＋ ' + bot + ') × ' + h + ' ÷ 2 ＝ ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 梯形雙拼公式推導原理
      return H.mkQ(1, '合同な 2 つの台形を上下さかさまにして組み合わせると、1 つの平行四辺形になります。この平行四辺形の「底辺」は、もとの台形の何にあたりますか。',
        '上底と下底をたした長さ', ['下底から上底をひいた差', '上底と下底をかけた積', '下底だけ'],
        'さかさまにして組み合わせると、平行四辺形の底辺 ＝ 台形の上底 ＋ 下底、高さは変わらないので、台形 1 つの面積 ＝ (上底 ＋ 下底) × 高さ ÷ 2 になります。', { mode: 'mc' });
    },
    function () { // T05 已知上下底之和與高直接求面積
      var sum = H.ri(14, 28) * 2, h = H.ri(5, 11);
      var area = (sum * h) / 2;
      return H.mkQ(1, 'ある台形の上底と下底の合計は ' + sum + ' センチメートル、高さは ' + h + ' cm です。この面積は何 cm² ですか？',
        area + ' cm²', [(sum * h) + ' cm²', (sum + h) + ' cm²', (area / 2) + ' cm²'],
        '「上底 ＋ 下底」をそのまま当てはめます：' + sum + ' × ' + h + ' ÷ 2 ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T06 梯形小數面積
      var top = H.pick([3.5, 4.5, 5.5]), bot = top + H.pick([3.5, 4.5, 5.5]), h = H.pick([4, 6, 8]);
      var area = H.rd(((top + bot) * h) / 2, 1);
      return H.mkQ(1, '上底が ' + top + ' cm、下底が ' + bot + ' cm、高さが ' + h + ' cm の台形があります。面積は何 cm² ですか。',
        H.fmt(area, 1) + ' cm²', [H.fmt(area * 2, 1) + ' cm²', H.fmt(area + h, 1) + ' cm²', H.fmt(area - 2, 1) + ' cm²'],
        '(' + top + ' ＋ ' + bot + ') × ' + h + ' ÷ 2 ＝ ' + H.fmt(top + bot, 1) + ' × ' + h + ' ÷ 2 ＝ ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 組合圖形：長方形 ＋ 三角形（小屋形）
      var w = H.ri(8, 14), hRect = H.ri(5, 9), hRoof = H.ri(4, 8);
      if ((w * hRoof) % 2 !== 0) hRoof += 1;
      var ans = w * hRect + (w * hRoof) / 2;
      return H.mkQ(1, '家の形のマークは、下の長方形（長さ ' + w + ' cm、高さが ' + hRect + ' cm）と上の三角形の屋根（底辺 ' + w + ' cm、高さが ' + hRoof + ' cm）でできています。全体の面積は何 cm² ですか。',
        ans + ' cm²', [(w * (hRect + hRoof)) + ' cm²', (w * hRect) + ' cm²', (ans + w) + ' cm²'],
        '分けて求める方法：長方形 ' + (w * hRect) + ' ＋ 三角形 ' + ((w * hRoof) / 2) + ' ＝ ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 組合圖形：L 形（分割法）
      var bigL = H.ri(12, 18), bigW = H.ri(10, 14), cutL = H.ri(5, 8), cutW = H.ri(4, 6);
      var ans = bigL * bigW - cutL * cutW;
      return H.mkQ(1, 'たて ' + bigL + ' cm、横が ' + bigW + ' cm の長方形の画用紙の角から、長さ ' + cutL + ' cm、横が ' + cutW + ' cm の小さな長方形を切り取りました。残った L 字形の画用紙の面積は何 cm² ですか。',
        ans + ' cm²', [(bigL * bigW) + ' cm²', (bigL * bigW + cutL * cutW) + ' cm²', (ans - cutL) + ' cm²'],
        '全体からひく方法：大きな長方形 － 切り取った小さな長方形 ＝ ' + (bigL * bigW) + ' － ' + (cutL * cutW) + ' ＝ ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 組合圖形：正方形內挖空小正方形（回字形）
      var big = H.ri(10, 16), sm = H.ri(4, 7);
      var ans = big * big - sm * sm;
      return H.mkQ(1, '大きな正方形の 1 辺が ' + big + ' cm で、その真ん中から 1 辺が ' + sm + ' cm の小さな正方形をくり抜きました。残ったわくの面積は何 cm² ですか。',
        ans + ' cm²', [((big - sm) * (big - sm)) + ' cm²', (big * big + sm * sm) + ' cm²', (big * 4 - sm * 4) + ' cm²'],
        'わくの面積 ＝ ' + big + ' × ' + big + ' － ' + sm + ' × ' + sm + ' ＝ ' + (big * big) + ' － ' + (sm * sm) + ' ＝ ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T10 梯形倒放（平行的兩條是左右邊）概念
      var top = H.ri(5, 9), bot = top + H.ri(4, 6), h = H.ri(6, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, '台形が横向きに置かれており、互いに平行な左右 2 つの辺（底辺）の長さはそれぞれ ' + top + ' cm と ' + bot + ' cm、2 つの平行な辺の間の水平のきょりは ' + h + ' cm です。この台形の面積は何 cm² ですか。',
        area + ' cm²', [((top + bot) * h) + ' cm²', (bot * h) + ' cm²', (area - h) + ' cm²'],
        '互いに平行な 1 組の辺が上底と下底で、その間の垂直なきょりが高さになります：(' + top + ' ＋ ' + bot + ') × ' + h + ' ÷ 2 ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 組合圖形：兩個梯形對稱拼成六邊形
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), h = H.ri(4, 7);
      var tot = (top + bot) * h; // 2 * ((top+bot)*h/2)
      return H.mkQ(1, 'ある六角形は、同じ台形 2 つを下底どうしで合わせてできています。それぞれの台形の上底は ' + top + ' cm、下底が ' + bot + ' cm、高さが ' + h + ' cm です。六角形全体の面積は何 cm² ですか。',
        tot + ' cm²', [Math.round(tot / 2) + ' cm²', (tot * 2) + ' cm²', (bot * h * 2) + ' cm²'],
        '同じ台形 2 つの面積の和 ＝ (' + top + ' ＋ ' + bot + ') × ' + h + ' ÷ 2 × 2 ＝ (' + top + ' ＋ ' + bot + ') × ' + h + ' ＝ ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T12 梯形定義（香港標準：只有一組對邊平行）
      return H.mkQ(1, '香港の小学校の算数の定義によると、台形には次のうちどの特徴がありますか。',
        '1組の向かい合う辺だけが平行である', ['2 組の向かい合う辺が平行である', '4 つの辺の長さが必ず等しい', '必ず 2 つの直角がある'],
        '香港の算数では、台形とは「1 組の向かい合う辺だけが平行な」四角形をさします（平行四辺形は台形に含まれません）。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 已知面積、上底、下底，反推高（必先乘 2！）
      var top = H.ri(5, 9), bot = top + H.ri(3, 7), h = H.ri(5, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(2, 'ある台形の面積は ' + area + ' cm²、上底は ' + top + ' cm、下底は ' + bot + ' cm です。この台形の高さは何 cm ですか。',
        h + ' cm', [H.fmt(area / (top + bot), 1) + ' cm', (h * 2) + ' cm', (h + 2) + ' cm'],
        '高さ ＝ 面積 × 2 ÷ (上底 ＋ 下底) ＝ ' + area + ' × 2 ÷ (' + top + ' ＋ ' + bot + ') ＝ ' + (area * 2) + ' ÷ ' + (top + bot) + ' ＝ ' + h + ' cm。',
        { mode: 'fill', trap: '台形の高さの逆算で最初に × 2 を忘れる' });
    },
    function () { // T14 [陷阱] 已知面積、高、下底，反推上底
      var top = H.ri(4, 9), bot = top + H.ri(4, 8), h = H.ri(4, 8);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(2, 'ある台形の面積は ' + area + ' cm²、高さは ' + h + ' cm、下底は ' + bot + ' cm です。上底は何 cm ですか。',
        top + ' cm', [Math.max(1, Math.round(area / h - bot)) + ' cm', (top + bot) + ' cm', (top + 2) + ' cm'],
        '上底 ＋ 下底 ＝ ' + area + ' × 2 ÷ ' + h + ' ＝ ' + (top + bot) + ' cm、上底 ＝ ' + (top + bot) + ' － ' + bot + ' ＝ ' + top + ' cm。',
        { mode: 'fill', trap: '上底の逆算で下底をひき忘れたり × 2 を忘れたりする' });
    },
    function () { // T15 [陷阱] 靠牆圍梯形菜園（周界減高得上下底之和！）
      var fence = H.pick([36, 40, 44, 48]), h = H.pick([10, 12, 14]);
      var sumBases = fence - h;
      var area = (sumBases * h) / 2;
      return H.mkQ(2, 'おじさんが長さ ' + fence + ' メートルのさくを使って、かべにそって直角台形の畑を囲みました（かべの側はさくがいらず、かべに垂直な辺、つまり高さは ' + h + ' メートルです）。畑の面積は何平方メートルですか。',
        area + ' m²', [((fence * h) / 2) + ' m²', (sumBases * h) + ' m²', ((fence - 2 * h) * h / 2) + ' m²'],
        '上底 ＋ 下底 ＝ さくの合計の長さ － 高さ ＝ ' + fence + ' － ' + h + ' ＝ ' + sumBases + ' メートル、面積 ＝ ' + sumBases + ' × ' + h + ' ÷ 2 ＝ ' + area + ' m²。',
        { mode: 'fill', trap: 'かべにそって囲む台形は、上底と下底を別々に知る必要がない' });
    },
    function () { // T16 [陷阱] 梯形中剪去最大平行四邊形，求餘下三角形面積
      var top = H.ri(6, 10), bot = top + H.ri(4, 10), h = H.ri(5, 9);
      if (((bot - top) * h) % 2 !== 0) bot += 1;
      var triArea = ((bot - top) * h) / 2;
      return H.mkQ(2, '上底が ' + top + ' cm、下底が ' + bot + ' cm、高さが ' + h + ' cm の台形から、最も大きい平行四辺形を 1 つ切り取ると、残った部分の面積は何 cm² ですか。',
        triArea + ' cm²', [(top * h) + ' cm²', (((top + bot) * h) / 2) + ' cm²', ((bot - top) * h) + ' cm²'],
        '最大の平行四辺形の底辺 ＝ 上底 ' + top + ' cm、残りは三角形（底辺 ' + (bot - top) + ' cm、高さが ' + h + ' cm ではありません）、面積 ＝ (' + bot + ' － ' + top + ') × ' + h + ' ÷ 2 ＝ ' + triArea + ' cm²。',
        { mode: 'fill', trap: '台形から最大の平行四辺形を切り取ると三角形が残る' });
    },
    function () { // T17 [陷阱] 堆疊原木總數（借用梯形面積公式）
      var top = H.ri(4, 7), layers = H.ri(5, 8), bot = top + layers - 1;
      var tot = ((top + bot) * layers) / 2;
      return H.mkQ(2, '材木屋さんが丸太を台形の形に積み上げました。いちばん上の段には ' + top + ' 本あり、下の段になるほど上の段より 1 本ずつ増えて、いちばん下の段には ' + bot + ' 本あり、全部で ' + layers + ' 段積まれています。この丸太は全部で何本ありますか。',
        tot + ' 本', [((top + bot) * layers) + ' 本', (((top + bot) * (layers - 1)) / 2) + ' 本', (tot + layers) + ' 本'],
        '合計の本数 ＝ (上の段 ＋ 下の段) × 段数 ÷ 2 ＝ (' + top + ' ＋ ' + bot + ') × ' + layers + ' ÷ 2 ＝ ' + tot + ' 本。',
        { mode: 'fill', trap: '積まれた丸太の段数を「下の段 － 上の段」とまちがえやすい' });
    },
    function () { // T18 [陷阱] 兩個正方形並排重疊（扣減重疊區）
      var s1 = H.ri(8, 12), s2 = H.ri(6, 9), ov = H.ri(10, 20);
      var ans = s1 * s1 + s2 * s2 - ov;
      return H.mkQ(2, '1辺 ' + s1 + ' cm と1辺 ' + s2 + ' cm の 2 枚の正方形の紙を一部重ねて平らに置いたところ、重なった部分の面積は ' + ov + ' cm² でした。2 枚が机をおおっている面積の合計は何 cm² ですか。',
        ans + ' cm²', [(s1 * s1 + s2 * s2) + ' cm²', (s1 * s1 + s2 * s2 - 2 * ov) + ' cm²', (s1 * s1 + s2 * s2 + ov) + ' cm²'],
        'おおっている面積 ＝ 2 つの正方形の面積の和 － 重なった面積（1 回だけひく）＝ ' + (s1 * s1) + ' ＋ ' + (s2 * s2) + ' － ' + ov + ' ＝ ' + ans + ' cm²。',
        { mode: 'fill', trap: '重なった図形のおおう面積で、ひきすぎたりひき忘れたりする' });
    },
    function () { // T19 [高階] 凸字形 / 箭咀組合多邊形面積（列式應用題）
      var bodyL = H.ri(10, 16), bodyW = H.ri(4, 8);
      var headBase = bodyW + H.ri(4, 8), headH = H.ri(6, 10);
      if ((headBase * headH) % 2 !== 0) headH += 1;
      var ans = bodyL * bodyW + (headBase * headH) / 2;
      return H.mkQ(3, '（式を書く文章題）矢印のマークは、長方形の軸（長さ ' + bodyL + ' cm、横が ' + bodyW + ' cm）と二等辺三角形の先端（底辺 ' + headBase + ' cm、高さが ' + headH + ' cm）が重ならずに組み合わさってできています。矢印全体の面積を求めましょう：',
        ans + ' cm²', [(bodyL * bodyW + headBase * headH) + ' cm²', (bodyL * headBase) + ' cm²', (ans - bodyW) + ' cm²'],
        '長方形の軸 ＝ ' + bodyL + ' × ' + bodyW + ' ＝ ' + (bodyL * bodyW) + ' cm²、三角形の先端 ＝ ' + headBase + ' × ' + headH + ' ÷ 2 ＝ ' + ((headBase * headH) / 2) + ' cm²、全体の面積 ＝ ' + (bodyL * bodyW) + ' ＋ ' + ((headBase * headH) / 2) + ' ＝ ' + ans + ' cm²です。',
        { mode: 'word', trap: '組み合わせた多角形を分けた後、三角形で ÷ 2 を忘れる' });
    },
    function () { // T20 [高階] 長方形內剪出梯形＋三角形留白（填補法）
      var L = H.ri(16, 22), W = H.ri(10, 14);
      var top = H.ri(6, 10), bot = L - 2;
      if (((top + bot) * W) % 2 !== 0) bot -= 1;
      var trapA = ((top + bot) * W) / 2;
      var leftA = L * W - trapA;
      return H.mkQ(3, '（式を書く文章問題）たて ' + L + ' cm、横が ' + W + ' cm の長方形のポスターから、上底が ' + top + ' cm、下底が ' + bot + ' cm、高さが ' + W + ' cm の台形の模様を切り抜きました。切り取った後に残った紙の面積は合計何平方センチメートルですか。',
        leftA + ' cm²', [trapA + ' cm²', (L * W - (top + bot) * W) + ' cm²', (leftA + 10) + ' cm²'],
        '長方形の面積 ＝ ' + L + ' × ' + W + ' ＝ ' + (L * W) + ' cm²、台形の面積 ＝ (' + top + ' ＋ ' + bot + ') × ' + W + ' ÷ 2 ＝ ' + trapA + ' cm²、残り ＝ ' + (L * W) + ' － ' + trapA + ' ＝ ' + leftA + ' cm²です。',
        { mode: 'word', trap: '問題は切り取った台形ではなく残った紙を聞いている' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ja'];
  B.P5 = B.P5 || {};

  // =========================================================================
  // 13. MATH-P5-13-VOL1：體積（一）：cm³、m³ 與分層點數（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-13-VOL1'] = [
    function () { // T01 1 立方厘米的定義
      return H.mkQ(1, '1 辺がいくつの立方体の積み木なら、その体積がちょうど 1 立方センチメートル（1 cm³）になりますか。',
        '1 センチメートル', ['1 m', '10 cm', '1 ミリメートル'],
        '1 cm × 1 cm × 1 cm ＝ 1 cm³ なので、1 辺は 1 センチメートルです。', { mode: 'mc' });
    },
    function () { // T02 1 立方米的定義
      return H.mkQ(1, '1 辺が 1 メートルの大きな立方体のコンテナがあります。その体積はいくらですか。',
        '1 立方メートル（1 m³）', ['1 平方メートル（1 m²）', '100 立方センチメートル（100 cm³）', '1000 立方センチメートル（1000 cm³）'],
        '1 m × 1 m × 1 m ＝ 1 m³ です（体積の単位は平方ではなく立方です）。', { mode: 'mc' });
    },
    function () { // T03 選擇合適的體積單位（物件估計）
      var pack = H.pick([
        ['教室 1 つ分の空間', '立方メートル（m³）', '立方センチメートル（cm³）', '平方メートル（m²）', 'センチメートル（cm）'],
        ['消しゴム 1 個の体積', '立方センチメートル（cm³）', '立方メートル（m³）', '平方センチメートル（cm²）', 'ミリメートル（mm）'],
        ['2 階建てバス 1 台の体積', '立方メートル（m³）', '立方センチメートル（cm³）', '平方メートル（m²）', 'キロメートル（km）'],
        ['紙パックの飲み物 1 個の体積', '立方センチメートル（cm³）', '立方メートル（m³）', '平方センチメートル（cm²）', 'メートル（m）']
      ]);
      return H.mkQ(1, '「' + pack[0] + '」を表すのに最も適しているのは、次のどの単位ですか。',
        pack[1], [pack[2], pack[3], pack[4]],
        '大きな空間（教室、バス、コンテナ）には立方メートル（m³）、小さなもの（消しゴム、筆箱、紙パックの飲み物）には立方センチメートル（cm³）を使います。', { mode: 'mc' });
    },
    function () { // T04 兩層積木分層點數
      var l1 = H.ri(6, 12), l2 = H.ri(2, l1 - 2), tot = l1 + l2;
      return H.mkQ(1, '体積が 1 cm³ の小さな立方体を積んで立体を作りました。下の段に ' + l1 + ' 個、上の段に ' + l2 + ' 個あります。この立体の体積は何 cm³ ですか。',
        tot + ' cm³', [(l1 * l2) + ' cm³', l1 + ' cm³', (tot + 2) + ' cm³'],
        '段ごとにたします：' + l1 + ' ＋ ' + l2 + ' ＝ ' + tot + ' 個 ＝ ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T05 三層金字塔形積木點數
      var l1 = H.ri(8, 12), l2 = H.ri(4, 7), l3 = H.ri(1, 3), tot = l1 + l2 + l3;
      return H.mkQ(1, '1 cm³ の積み木で作った 3 段の立体があります。下から上へ各段にそれぞれ ' + l1 + ' 個、' + l2 + ' 個と ' + l3 + ' 個あります。全体の体積は何 cm³ ですか。',
        tot + ' cm³', [(l1 + l2) + ' cm³', (l1 * 3) + ' cm³', (tot - l3) + ' cm³'],
        '全体の体積 ＝ ' + l1 + ' ＋ ' + l2 + ' ＋ ' + l3 + ' ＝ ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T06 體積守恆（改變形狀不改體積）
      var n = H.ri(12, 24);
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + 'と' + p[1] + 'それぞれ ' + n + ' 個の 1 cm³ の積み木を使い、' + p[0] + 'は直方体を作り、' + p[1] + 'は階段の形を作りました。どちらの立体の体積が大きいでしょうか？',
        '同じ大きさで、どちらも ' + n + ' cm³', [p[0] + 'のほうが大きい', p[1] + 'のほうが大きい', 'くらべられない'],
        '使った 1 cm³ の積み木の数が同じで重なりがなければ、どのように並べても、体積はどちらも ' + n + ' cm³。', { mode: 'mc' });
    },
    function () { // T07 長方體行列層點數（每層排數 × 層數）
      var r = H.ri(3, 5), c = H.ri(2, 4), h = H.ri(2, 4);
      var tot = r * c * h;
      return H.mkQ(1, '1 cm³ の積み木で直方体を作ります。1列に ' + r + ' 個並べ、それを ' + c + ' 列並べて1段にし、全部で ' + h + ' 段積み重ねました。体積は何 cm³ ですか？',
        tot + ' cm³', [(r * c) + ' cm³', (r + c + h) + ' cm³', (tot + r) + ' cm³'],
        '1段に ' + r + ' × ' + c + ' ＝ ' + (r * c) + ' 個あり、全部で ' + h + ' 段 ＝ ' + (r * c) + ' × ' + h + ' ＝ ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T08 2 cm 邊長小積木拼合（留意每粒不是 1 cm³！）
      var n = H.ri(4, 9);
      var ans = n * 8;
      return H.mkQ(1, '小さい立方体の積み木1個の体積は 8 cm³ です。このような積み木を ' + n + ' 個組み合わせて作った立体の体積は、全部で何 cm³ ですか？',
        ans + ' cm³', [n + ' cm³', (n * 2) + ' cm³', (n * 4) + ' cm³'],
        '全体の体積 ＝ ' + n + ' × 8 ＝ ' + ans + ' cm³。', { mode: 'fill' });
    },
    function () { // T09 補齊成大正方體還差多少粒（2×2×2 或 3×3×3）
      var side = H.pick([2, 3]);
      var full = side * side * side;
      var cur = H.ri(Math.floor(full / 2), full - 2);
      var need = full - cur;
      return H.mkQ(1, '今ある水は ' + cur + ' 個の 1 cm³ の小さい立方体に、少なくともあと何個加えると、1辺が ' + side + ' cm の中身のつまった大きい立方体が作れますか？',
        need + ' 穀物', [(side * side - cur > 0 ? side * side - cur : need + 3) + ' 穀物', full + ' 穀物', (need + 2) + ' 穀物'],
        '1辺 ' + side + ' cm の立方体には全部で ' + side + ' × ' + side + ' × ' + side + ' ＝ ' + full + ' 個必要なので、あと ' + full + ' － ' + cur + ' ＝ ' + need + ' 穀物。', { mode: 'fill' });
    },
    function () { // T10 比較兩物件體積大小（單位統一）
      var v1 = H.ri(18, 35), v2 = v1 + H.ri(5, 14);
      return H.mkQ(1, '立体アは ' + v1 + ' 個の 1 cm³ の積み木で作られ、立体イは ' + v2 + ' 個の 1 cm³ の積み木で作られています。イの体積はアより何 cm³ 大きいですか？',
        (v2 - v1) + ' cm³', [(v1 + v2) + ' cm³', v2 + ' cm³', (v2 - v1 + 2) + ' cm³'],
        'ちがい ＝ ' + v2 + ' － ' + v1 + ' ＝ ' + (v2 - v1) + ' cm³。', { mode: 'fill' });
    },
    function () { // T11 拆開正方體每層相等
      var layer = H.pick([4, 9, 16]), h = H.ri(2, 4);
      var tot = layer * h;
      return H.mkQ(1, '中身のつまった柱の形の立体は、1段が ' + layer + ' 個の 1 cm³ の積み木でできていて、全部で ' + h + ' 段あります。体積は全部で何 cm³ ですか？',
        tot + ' cm³', [(layer + h) + ' cm³', layer + ' cm³', (tot + layer) + ' cm³'],
        '全体の体積 ＝ ' + layer + ' × ' + h + ' ＝ ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T12 區分體積與面積概念
      return H.mkQ(1, '次のうち、物体の「体積」を表しているのはどれですか？',
        '本が占める空間の大きさ', ['本の表紙の広さ', '本の表紙の4つの辺の合計の長さ', '本の重さ'],
        '物体が占める空間の大きさを「体積」といいます。表面の広さは面積、まわりの長さは周の長さです。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 1 立方米 ＝ 1,000,000 立方厘米（百萬進率大陷阱！）
      var m3 = H.ri(2, 5);
      return H.mkQ(2, m3 + ' 立方メートル（' + m3 + ' m³）は何立方センチメートル（cm³）ですか？（100倍ではないので気をつけましょう！）',
        (m3 * 1000000).toLocaleString('en-US') + ' cm³',
        [(m3 * 100).toLocaleString('en-US') + ' cm³', (m3 * 1000).toLocaleString('en-US') + ' cm³', (m3 * 10000).toLocaleString('en-US') + ' cm³'],
        '1 m ＝ 100 cm なので、1 m³ ＝ 100 × 100 × 100 ＝ 1,000,000 cm³ です。' + m3 + ' m³ ＝ ' + (m3 * 1000000).toLocaleString('en-US') + ' cm³。',
        { mode: 'mc', trap: 'm³ を cm³ に直すときに100倍や1000倍とまちがえる' });
    },
    function () { // T14 [陷阱] 隱藏底層積木分層點數
      var top = H.ri(2, 4), visibleBase = H.ri(3, 5);
      var base = visibleBase + top; // 頂層下方必有被遮擋的底層積木
      var tot = base + top;
      return H.mkQ(2, '1 cm³ の積み木で作られた2段の中身のつまった立体（ういている積み木はありません）があります。上の段には ' + top + ' 個あり、上から見たとき、上の段にかくされずに見えている下の段の積み木は ' + visibleBase + ' 個です。この立体の体積は全部で何 cm³ ですか？',
        tot + ' cm³', [(visibleBase + top) + ' cm³', (visibleBase + 2 * top + 1) + ' cm³', (base) + ' cm³'],
        '上の段の ' + top + ' 個のすぐ下には、必ず ' + top + ' 個の下の段の積み木がかくれているため、下の段は全部で ' + visibleBase + ' ＋ ' + top + ' ＝ ' + base + ' 個あり、全体の体積 ＝ ' + base + ' ＋ ' + top + ' ＝ ' + tot + ' cm³。',
        { mode: 'fill', trap: '上の段にかくれて見えない下の段の積み木を数え忘れる' });
    },
    function () { // T15 [陷阱] 從大長方體挖空核心（空心框體積）
      var L = 4, W = 4, Hh = H.pick([2, 3]);
      var full = L * W * Hh;
      var hole = 2 * 2 * Hh;
      var ans = full - hole;
      return H.mkQ(2, '4×4×' + Hh + '（単位：cm）の直方体の積み木から、中央を上から下まで貫通させて 2×2×' + Hh + ' の四角い穴をくりぬきました。残った積み木の体積は何 cm³ ですか？',
        ans + ' cm³', [full + ' cm³', (full - 4) + ' cm³', (ans - 4) + ' cm³'],
        '全体 ＝ 4 × 4 × ' + Hh + ' ＝ ' + full + ' cm³；くりぬいた部分 ＝ 2 × 2 × ' + Hh + ' ＝ ' + hole + ' cm³；残り ＝ ' + full + ' － ' + hole + ' ＝ ' + ans + ' cm³。',
        { mode: 'fill', trap: '貫通した穴の高さをかけ忘れる' });
    },
    function () { // T16 [陷阱] 階梯形立體（3 級台階每級闊度相同）
      var w = H.ri(2, 4);
      var tot = (3 + 2 + 1) * w;
      return H.mkQ(2, '1 cm³ の積み木で中身のつまった3段の階段を作りました。どの段もはばは ' + w + ' 個で、1段目は高さ1個、2段目は高さ2個、3段目は高さ3個です。全体の体積は何 cm³ ですか？',
        tot + ' cm³', [(3 * w) + ' cm³', (9 * w) + ' cm³', (tot + w) + ' cm³'],
        '横から見た1列に 1 ＋ 2 ＋ 3 ＝ 6 個あり、それが ' + w + ' 列あるので、全体の体積 ＝ 6 × ' + w + ' ＝ ' + tot + ' cm³。',
        { mode: 'fill', trap: '階段の内側を支えている積み木を数え忘れる' });
    },
    function () { // T17 [陷阱] 單位比較（0.5 m³ vs 50,000 cm³）
      return H.mkQ(2, '「0.5 立方メートル」と「50,000 立方センチメートル」を比べると、どちらの体積が大きいですか？',
        '0.5 立方メートルのほうが大きい', ['50,000 立方センチメートルのほうが大きい', 'どちらも同じ大きさ', 'くらべられない'],
        '0.5 m³ ＝ 0.5 × 1,000,000 ＝ 500,000 cm³ で、50,000 cm³ の10倍です！',
        { mode: 'mc', trap: '1 m³ ＝ 100,000 cm³ だと思いこむ' });
    },
    function () { // T18 [陷阱] 每個小正方體邊長 2 cm（體積是 8 cm³ 而非 2 cm³）
      var cnt = H.ri(5, 11);
      var ans = cnt * 8;
      return H.mkQ(2, '全部で ' + cnt + ' 個の「1辺が 2 cm」の小さい立方体を組み合わせて1つの立体を作りました。この立体の全体の体積は何 cm³ ですか？（1個の体積に気をつけましょう！）',
        ans + ' cm³', [(cnt * 2) + ' cm³', (cnt * 4) + ' cm³', (cnt * 6) + ' cm³'],
        '1辺 2 cm の立方体1個の体積 ＝ 2 × 2 × 2 ＝ 8 cm³；全体の体積 ＝ ' + cnt + ' × 8 ＝ ' + ans + ' cm³。',
        { mode: 'fill', trap: '1辺 2 cm の立方体の体積を 2 や 4 cm³ と誤って計算する' });
    },
    function () { // T19 [高階] 已知分層格網頂視高度圖求總體積（列式應用題）
      var a = H.ri(2, 4), b = H.ri(1, 3), c = H.ri(2, 3), d = H.ri(1, 2);
      var sum = a + b + c + d;
      var unitVol = H.pick([1, 8]);
      var side = unitVol === 1 ? 1 : 2;
      var ans = sum * unitVol;
      return H.mkQ(3, '（式と答え）1辺 ' + side + ' cm の立方体の積み木を 2×2 のマス目の板の上に積み上げます。4つのマスに積んだ個数はそれぞれ ' + a + ' 個、' + b + ' 個、' + c + ' 個と ' + d + ' 個です。立体全体の体積は何立方センチメートルですか？',
        ans + ' 立方センチメートル', [sum + ' 立方センチメートル', (sum * side) + ' 立方センチメートル', (ans + unitVol) + ' 立方センチメートル'],
        '合計の個数 ＝ ' + a + ' ＋ ' + b + ' ＋ ' + c + ' ＋ ' + d + ' ＝ ' + sum + ' 個；1個の体積 ＝ ' + side + ' × ' + side + ' × ' + side + ' ＝ ' + unitVol + ' cm³；全体の体積 ＝ ' + sum + ' × ' + unitVol + ' ＝ ' + ans + ' 立方センチメートル。',
        { mode: 'word', trap: '複数のマスへの積み上げと1個の体積のかけ算' });
    },
    function () { // T20 [高階] 補滿 3×3×3 正方體所需積木費用
      var have = H.ri(14, 21), need = 27 - have, price = H.pick([2.5, 3.5, 4.5]);
      var cost = H.rd(need * price, 1);
      return H.mkQ(3, '（式と答え）けんたくんは今、 ' + have + ' 個の 1 cm³ の木の積み木を持っています。買い足して中身のつまった 3 cm × 3 cm × 3 cm の大きい立方体を作りたいです。積み木1個が ' + price.toFixed(1) + ' 円のとき、少なくとも何円はらう必要がありますか？',
        H.money(cost), [H.money(H.rd(27 * price, 1)), H.money(H.rd((9 - have > 0 ? 9 - have : need + 2) * price, 1)), H.money(H.rd(have * price, 1))],
        '大きい立方体には全部で 3 × 3 × 3 ＝ 27 個必要です。買い足す数は 27 － ' + have + ' ＝ ' + need + ' 個；代金 ＝ ' + need + ' × ' + price.toFixed(1) + ' ＝ ' + H.fmt(cost, 1) + ' 円です。',
        { mode: 'word', trap: '立方体を完成させるのに足りない数を求めて単価をかける' });
    }
  ];

  // =========================================================================
  // 14. MATH-P5-14-VOL2：長方體與正方體的體積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-14-VOL2'] = [
    function () { // T01 長方體體積基本計算（附 SVG）
      var L = H.ri(6, 12), W = H.ri(3, 7), Hh = H.ri(4, 8), vol = L * W * Hh;
      return H.mkQ(1, '図を見て、この直方体の体積を求めましょう：',
        vol + ' cm³', [(L * W) + ' cm³', ((L + W + Hh) * 4) + ' cm³', (2 * (L * W + W * Hh + L * Hh)) + ' cm³'],
        '直方体の体積 ＝ たて × 横 × 高さ ＝ ' + L + ' × ' + W + ' × ' + Hh + ' ＝ ' + vol + ' cm³。',
        { mode: 'fill', svg: H.SVG5.cuboid(L, W, Hh, 'cm') });
    },
    function () { // T02 正方體體積基本計算（附 SVG）
      var s = H.ri(3, 9), vol = s * s * s;
      return H.mkQ(1, '立方体のプレゼント箱の1辺の長さは ' + s + ' cm です。この体積は何 cm³ ですか？',
        vol + ' cm³', [(s * s) + ' cm³', (s * s * 6) + ' cm³', (s * 12) + ' cm³'],
        '立方体の体積 ＝ 1辺 × 1辺 × 1辺 ＝ ' + s + ' × ' + s + ' × ' + s + ' ＝ ' + vol + ' cm³（表面積の 6×1辺² や、1辺×3 とまちがえないようにしましょう！）。',
        { mode: 'fill', svg: H.SVG5.cuboid(s, s, s, 'cm') });
    },
    function () { // T03 已知底面積與高求體積
      var baseA = H.ri(24, 65), Hh = H.ri(4, 9), vol = baseA * Hh;
      return H.mkQ(1, '直方体の水そうの底面積は ' + baseA + ' cm²、高さは ' + Hh + ' cm です。この体積は何 cm³ ですか？',
        vol + ' cm³', [(baseA + Hh) + ' cm³', (baseA * Hh * 2) + ' cm³', (vol + baseA) + ' cm³'],
        '体積 ＝ 底面積 × 高さ ＝ ' + baseA + ' × ' + Hh + ' ＝ ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T04 已知體積、長、闊，反推高
      var L = H.ri(6, 10), W = H.ri(4, 7), Hh = H.ri(5, 9), vol = L * W * Hh;
      return H.mkQ(1, '直方体の木箱の体積は ' + vol + ' cm³、たては ' + L + ' cm、横は ' + W + ' cm です。この台形の高さは何 cm ですか。',
        Hh + ' cm', [(vol / L) + ' cm', (Hh + 2) + ' cm', (vol - L * W) + ' cm'],
        '高さ ＝ 体積 ÷ たて ÷ 横 ＝ ' + vol + ' ÷ (' + L + ' × ' + W + ') ＝ ' + vol + ' ÷ ' + (L * W) + ' ＝ ' + Hh + ' cm。', { mode: 'fill' });
    },
    function () { // T05 已知體積與底面積反推高
      var baseA = H.pick([25, 36, 40, 48, 50]), Hh = H.ri(6, 12), vol = baseA * Hh;
      return H.mkQ(1, '直方体の積み木の体積は ' + vol + ' cm³、底面積は ' + baseA + ' cm² です。この高さは何 cm ですか？',
        Hh + ' cm', [(Hh * 2) + ' cm', (vol - baseA) + ' cm', (Hh + 3) + ' cm'],
        '高さ ＝ 体積 ÷ 底面積 ＝ ' + vol + ' ÷ ' + baseA + ' ＝ ' + Hh + ' cm。', { mode: 'fill' });
    },
    function () { // T06 已知正方體體積反推邊長（常見立方數）
      var s = H.pick([3, 4, 5, 6, 7, 10]), vol = s * s * s;
      return H.mkQ(1, '立方体の体積は ' + vol + ' cm³ です。1辺の長さは何 cm ですか？',
        s + ' cm', [Math.round(vol / 3) + ' cm', (s * s) + ' cm', (s + 1) + ' cm'],
        '式 ' + s + ' × ' + s + ' × ' + s + ' ＝ ' + vol + 'なので、立方体の1辺の長さは ' + s + ' cm です（体積を 3 でわらないようにしましょう！）。', { mode: 'fill' });
    },
    function () { // T07 長方體貨櫃體積（立方米）
      var L = H.ri(5, 10), W = H.ri(2, 4), Hh = H.ri(2, 4), vol = L * W * Hh;
      return H.mkQ(1, '直方体のコンテナはたて ' + L + ' m、よこ ' + W + ' m、高さ ' + Hh + ' メートルです。この体積は何立方メートルですか？',
        vol + ' m³', [((L + W + Hh) * 4) + ' m³', (L * W) + ' m³', (vol + L) + ' m³'],
        '体積 ＝ ' + L + ' × ' + W + ' × ' + Hh + ' ＝ ' + vol + ' m³。', { mode: 'fill' });
    },
    function () { // T08 小數邊長長方體體積
      var L = H.pick([4.5, 6.5, 8.5]), W = 4, Hh = H.pick([2.5, 3.5, 5]);
      var vol = H.rd(L * W * Hh, 1);
      return H.mkQ(1, '直方体のたては ' + L + ' cm、横が ' + W + ' cm、高さが ' + Hh + ' cm です。この体積を求めましょう：',
        H.fmt(vol, 1) + ' cm³', [H.fmt(L * W, 1) + ' cm³', H.fmt(vol * 2, 1) + ' cm³', H.fmt(vol + 10, 1) + ' cm³'],
        '体積 ＝ ' + L + ' × ' + W + ' × ' + Hh + ' ＝ ' + H.fmt(L * W, 1) + ' × ' + Hh + ' ＝ ' + H.fmt(vol, 1) + ' cm³。', { mode: 'fill' });
    },
    function () { // T09 已知正方體一面面積求體積
      var s = H.ri(4, 9), faceA = s * s, vol = s * s * s;
      return H.mkQ(1, '立方体の1つの面の面積は ' + faceA + ' cm² です。この体積は何 cm³ ですか？',
        vol + ' cm³', [(faceA * 6) + ' cm³', (faceA * 4) + ' cm³', (s * 12) + ' cm³'],
        '式 ' + s + ' × ' + s + ' ＝ ' + faceA + 'なので、1辺は ' + s + ' cm、体積 ＝ ' + faceA + ' × ' + s + ' ＝ ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T10 體積比較（長方體 vs 正方體）
      var s = 6, L = 8, W = 5, Hh = 5; // 216 vs 200
      var diff = s * s * s - L * W * Hh;
      return H.mkQ(1, '立方体アの1辺は ' + s + ' cm、直方体イのたては ' + L + ' cm、横が ' + W + ' cm、高さが ' + Hh + ' cm です。2つの体積の差は何 cm³ ですか？',
        diff + ' cm³', [(s * s * s) + ' cm³', (L * W * Hh) + ' cm³', (diff + 10) + ' cm³'],
        'ア ＝ 6×6×6 ＝ 216 cm³；イ ＝ 8×5×5 ＝ 200 cm³；ちがい ＝ 216 － 200 ＝ ' + diff + ' cm³。', { mode: 'fill' });
    },
    function () { // T11 兩個相同長方體拼合總體積
      var L = H.ri(5, 9), W = H.ri(3, 6), Hh = H.ri(3, 5);
      var tot = 2 * L * W * Hh;
      return H.mkQ(1, 'たて ' + L + ' cm、横が ' + W + ' cm、高さが ' + Hh + ' cm の同じレンガを2個くっつけたとき、全体の体積は何 cm³ ですか？',
        tot + ' cm³', [(L * W * Hh) + ' cm³', (tot * 2) + ' cm³', (tot + L * W) + ' cm³'],
        '1個の体積 ＝ ' + L + ' × ' + W + ' × ' + Hh + ' ＝ ' + (L * W * Hh) + ' cm³；2個で合計 ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T12 已知正方體底面周界求體積
      var s = H.ri(3, 8), perim = s * 4, vol = s * s * s;
      return H.mkQ(1, '立方体の底面の周の長さは ' + perim + ' cm です。この体積は何 cm³ ですか？',
        vol + ' cm³', [(perim * perim * perim) + ' cm³', (s * s) + ' cm³', (vol + s) + ' cm³'],
        '1つの辺の長さ ＝ ' + perim + ' ÷ 4 ＝ ' + s + ' cm、体積 ＝ ' + s + ' × ' + s + ' × ' + s + ' ＝ ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 裝正方體積木（逐邊取整，不可總體積相除！）
      var s = H.pick([2, 3]);
      var nx = H.ri(3, 4), ny = H.ri(2, 3), nz = H.ri(2, 3);
      var L = s * nx + 1, W = s * ny + 1, Hh = s * nz + 1;
      var exact = nx * ny * nz;
      var wrong = Math.floor((L * W * Hh) / (s * s * s));
      if (wrong === exact) wrong = exact + 3;
      return H.mkQ(2, '直方体の箱の内側のたては ' + L + ' cm、横が ' + W + ' cm、高さが ' + Hh + ' cm です。1辺 ' + s + ' cm の立方体の積み木を最大で何個入れられますか？（積み木は切ることができません）',
        exact + ' 穀物', [wrong + ' 穀物', (nx * ny) + ' 穀物', (exact + nx) + ' 穀物'],
        '辺ごとに整数で考えます。たては ' + nx + ' 個（1 cm あまり）、横は ' + ny + ' 個、高さは ' + nz + ' 個入るので、最大で ' + nx + ' × ' + ny + ' × ' + nz + ' ＝ ' + exact + ' 個入ります（全体の体積をわって求めてはいけません！）。',
        { mode: 'fill', trap: '立方体の積み木を詰める際に辺ごとに整数個求める' });
    },
    function () { // T14 [陷阱] 正方體邊長倍增（體積變 8 倍或 27 倍）
      var k = H.pick([2, 3]);
      var mult = k * k * k;
      return H.mkQ(2, '立方体の1辺の長さをもとの ' + k + ' 倍にすると、体積はもとの何倍になりますか？',
        mult + ' 倍', [k + ' 倍', (k * k) + ' 倍', (k * 6) + ' 倍'],
        '新しい体積 ＝ (' + k + 'a) × (' + k + 'a) × (' + k + 'a) ＝ ' + mult + 'a³ なので、もとの ' + mult + ' 倍です！',
        { mode: 'mc', trap: '1辺が k 倍になると体積も k 倍だけになると思いこむ' });
    },
    function () { // T15 [陷阱] 從長方體切出最大正方體，求餘下體積
      var s = H.ri(4, 7), L = s + H.ri(3, 6), W = s + H.ri(1, 3);
      var total = L * W * s, cube = s * s * s, rem = total - cube;
      return H.mkQ(2, 'たて ' + L + ' cm、横が ' + W + ' cm、高さが ' + s + ' cm の直方体の木片から、一番大きい立方体を切り出すと、残った木片の体積は何 cm³ ですか？',
        rem + ' cm³', [cube + ' cm³', total + ' cm³', (rem - s) + ' cm³'],
        '一番大きい立方体の1辺は一番短い辺の ' + s + ' cm で決まるため、体積 ＝ ' + s + '³ ＝ ' + cube + ' cm³；残り ＝ ' + total + ' － ' + cube + ' ＝ ' + rem + ' cm³。',
        { mode: 'fill', trap: '一番大きい立方体の1辺は一番短い辺の長さをとる' });
    },
    function () { // T16 [陷阱] 單位不統一（米與厘米混用求長方體體積）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([20, 30, 40]), H_cm = H.pick([10, 15, 20]);
      var vol = Math.round(L_m * 100) * W_cm * H_cm;
      return H.mkQ(2, '直方体の木の柱は長さが ' + L_m + ' m、よこ ' + W_cm + ' cm、高さ ' + H_cm + ' センチメートルです。この体積は何立方センチメートルですか？',
        vol.toLocaleString('en-US') + ' cm³',
        [Math.round(L_m * W_cm * H_cm).toLocaleString('en-US') + ' cm³', (vol / 10).toLocaleString('en-US') + ' cm³', (vol * 10).toLocaleString('en-US') + ' cm³'],
        L_m + ' メートル ＝ ' + Math.round(L_m * 100) + ' センチメートル；体積 ＝ ' + Math.round(L_m * 100) + ' × ' + W_cm + ' × ' + H_cm + ' ＝ ' + vol.toLocaleString('en-US') + ' cm³。',
        { mode: 'mc', trap: '直方体の3辺の単位がそろっていない' });
    },
    function () { // T17 [陷阱] 長方體鐵塊熔鑄成另一長方體（體積守恆反推高）
      var L1 = 12, W1 = 8, H1 = 5; // 480
      var L2 = 10, W2 = 6; // 60 -> H2 = 8
      var scale = H.pick([1, 2]);
      var vol = (L1 * scale) * W1 * H1;
      var h2 = vol / ((L2 * scale) * W2);
      return H.mkQ(2, 'たて ' + (L1 * scale) + ' cm、横が ' + W1 + ' cm、高さが ' + H1 + ' cm の直方体の粘土をこね直して、たて ' + (L2 * scale) + ' cm、横が ' + W2 + ' cm の直方体を作るとき、新しい直方体の高さは何 cm ですか？',
        h2 + ' cm', [H1 + ' cm', (h2 + 2) + ' cm', (h2 * 2) + ' cm'],
        '体積は変わらないので ＝ ' + (L1 * scale) + ' × ' + W1 + ' × ' + H1 + ' ＝ ' + vol + ' cm³、新しい高さ ＝ ' + vol + ' ÷ (' + (L2 * scale) + ' × ' + W2 + ') ＝ ' + h2 + ' cm。',
        { mode: 'fill', trap: '体積が一定であることから高さを逆算する' });
    },
    function () { // T18 [陷阱] 無蓋厚木箱容量（高只減 1 倍厚度！）
      var t = 1;
      var L = H.ri(12, 18), W = H.ri(10, 14), Hh = H.ri(8, 12);
      var inL = L - 2 * t, inW = W - 2 * t, inH = Hh - t;
      var cap = inL * inW * inH;
      return H.mkQ(2, '「ふたのない」直方体の厚い木箱があります。外側から測ると、たて ' + L + ' cm、横が ' + W + ' cm、高さが ' + Hh + ' cm、板の厚さは ' + t + ' cm です。この木箱の容積は何 cm³ ですか？',
        cap + ' cm³',
        [(inL * inW * (Hh - 2 * t)) + ' cm³', (L * W * Hh) + ' cm³', ((L - t) * (W - t) * (Hh - t)) + ' cm³'],
        '内のりのたて ＝ ' + L + ' － 2 ＝ ' + inL + ' cm、内のりの横 ＝ ' + W + ' － 2 ＝ ' + inW + ' cm。「ふたがない」ため、内のりの高さは底の1枚分の厚さだけ引きます：' + Hh + ' － 1 ＝ ' + inH + ' cm、容積 ＝ ' + inL + ' × ' + inW + ' × ' + inH + ' ＝ ' + cap + ' cm³。',
        { mode: 'fill', trap: 'ふたのない厚い木箱は高さから板1枚分の厚さだけ引く' });
    },
    function () { // T19 [高階] 組合 L 形立體體積（分割法 / 填補法，列式應用題）
      var bigL = H.ri(10, 14), bigW = H.ri(6, 8), bigH = H.ri(7, 10);
      var cutL = H.ri(4, 6), cutH = H.ri(3, 5);
      var ans = bigL * bigW * bigH - cutL * bigW * cutH;
      return H.mkQ(3, '（式も書く文章題）L字型の石の彫刻は、たて ' + bigL + ' cm、横が ' + bigW + ' cm、高さが ' + bigH + ' cm の大きな直方体の上の片側から、たて ' + cutL + ' cm、横が ' + bigW + ' cm、高さが ' + cutH + ' cm の小さな直方体を切り取ったものと見なせます。石の彫刻の体積を求めましょう：',
        ans + ' 立方センチメートル', [(bigL * bigW * bigH) + ' 立方センチメートル', (bigL * bigW * bigH + cutL * bigW * cutH) + ' 立方センチメートル', (ans - cutL * cutH) + ' 立方センチメートル'],
        '補う方法：大きな直方体 － 切り取った小さな直方体 ＝ ' + bigL + ' × ' + bigW + ' × ' + bigH + ' － ' + cutL + ' × ' + bigW + ' × ' + cutH + ' ＝ ' + (bigL * bigW * bigH) + ' － ' + (cutL * bigW * cutH) + ' ＝ ' + ans + ' 立方センチメートル。',
        { mode: 'word', trap: '組み合わせ立体の体積（補って引く方法）' });
    },
    function () { // T20 [高階] 長方體切割增減高反推原體積
      var s = H.ri(5, 8), dh = H.ri(3, 5), dVol = s * s * dh;
      var origH = s + dh, origVol = s * s * origH;
      return H.mkQ(3, '（式も書く文章題）底面が正方形の直方体があります。その高さを ' + dh + ' cm 切り取ると、ちょうど1辺が ' + s + ' cm の立方体になりました。もとの直方体の体積は何立方センチメートルですか？',
        origVol + ' 立方センチメートル', [(s * s * s) + ' 立方センチメートル', dVol + ' 立方センチメートル', (origVol + s * s) + ' 立方センチメートル'],
        'もとの直方体の底面の1辺の長さはどちらも ' + s + ' cm で、もとの高さ ＝ ' + s + ' ＋ ' + dh + ' ＝ ' + origH + ' cm、もとの体積 ＝ ' + s + ' × ' + s + ' × ' + origH + ' ＝ ' + origVol + ' 立方センチメートル。',
        { mode: 'word', trap: '先にもとの高さを求めてから体積を計算する' });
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
      return H.mkQ(1, '図の立方体の展開図を見て、組み立てて立方体にしたとき、「' + letters[2] + '」と向かい合う面はどれですか？',
        letters[4], [letters[0], letters[1], letters[3]],
        '同じ一直線上で1つおきの面が向かい合う面になります：「' + letters[2] + '」と「' + letters[4] + '」は「' + letters[3] + '」をはさんでいるため、向かい合う面になります。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T02 1-4-1 上下蓋找對面（SVG）
      var nums = H.shuffle(['1', '2', '3', '4', '5', '6']);
      var cells = [
        { r: 0, c: 0, t: nums[0] },
        { r: 1, c: 0, t: nums[1] }, { r: 1, c: 1, t: nums[2] }, { r: 1, c: 2, t: nums[3] }, { r: 1, c: 3, t: nums[4] },
        { r: 2, c: 2, t: nums[5] }
      ];
      return H.mkQ(1, '図の立方体の展開図を見て、組み立てて立方体にしたとき、「' + nums[0] + '」と向かい合う面はどれですか？',
        nums[5], [nums[1], nums[2], nums[4]],
        '1-4-1型の展開図では、一番上の段と一番下の段にある2つの面（' + nums[0] + ' そして ' + nums[5] + '）が組み立てたときに必ず上下の向かい合う面になります。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T03 正方體基本性質（面、棱、頂點）
      return H.mkQ(1, '立方体には、面、辺、頂点がそれぞれいくつありますか？',
        '面が6つ、辺が12本、頂点が8つ',
        ['面が6つ、辺が8本、頂点が12個', '面が8つ、辺が12本、頂点が6つ', '面が6つ、辺が12本、頂点が6つ'],
        '立方体と直方体はどちらも、面が6つ、辺が12本、頂点が8つあります。', { mode: 'mc' });
    },
    function () { // T04 長方體的面的形狀
      return H.mkQ(1, '直方体の6つの面について、「正しい」説明はどれですか？',
        '向かい合う2つの面まで正方形にすることができ、残りの4つの面は長方形になる',
        ['6つの面は必ずすべて異なる長方形になる', '正方形にできるのは最大で1つの面だけである', 'ちょうど4つの面が正方形で、2つの面が長方形になることがある'],
        '直方体は6つの面すべてが長方形か、向かい合う2つの面が正方形で4つの側面が同じ長方形になります。もし4つの面が正方形なら、必ず立方体（6つの面すべてが正方形）になります。', { mode: 'mc' });
    },
    function () { // T05 正方體棱長總和
      var s = H.ri(4, 15);
      return H.mkQ(1, '針金を曲げて、1辺が ' + s + ' センチメートルの立方体の骨組みを作るとき、針金は少なくとも何センチメートル必要ですか？',
        (s * 12) + ' センチメートル', [(s * 6) + ' センチメートル', (s * 8) + ' センチメートル', (s * 4) + ' センチメートル'],
        '立方体には同じ長さの辺が12本あるので、合計の長さ ＝ ' + s + ' × 12 ＝ ' + (s * 12) + ' センチメートルです。', { mode: 'fill' });
    },
    function () { // T06 長方體棱長總和
      var L = H.ri(7, 14), W = H.ri(4, 6), Hh = H.ri(3, 5);
      var tot = 4 * (L + W + Hh);
      return H.mkQ(1, 'ストローと粘土を使って、たて ' + L + ' cm、横が ' + W + ' cm、高さが ' + Hh + ' cm の直方体の骨組みを作るとき、すべての辺の長さの合計は何 cm ですか？',
        tot + ' cm', [((L + W + Hh) * 2) + ' cm', (L + W + Hh) + ' cm', (L * W * Hh) + ' cm'],
        '直方体はたて・横・高さの辺がそれぞれ4本ずつあります：合計の長さ ＝ (' + L + ' ＋ ' + W + ' ＋ ' + Hh + ') × 4 ＝ ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T07 2-3-1 型展開圖找對面（SVG）
      var ch = H.shuffle(['ア', 'イ', 'ウ', 'エ', 'オ', 'カ']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] }, { r: 1, c: 3, t: ch[4] },
        { r: 2, c: 2, t: ch[5] }
      ];
      return H.mkQ(1, '図の2-3-1型の立方体の展開図を見て、組み立てて立方体にしたとき、「' + ch[2] + '」と向かい合う面はどれですか？',
        ch[4], [ch[0], ch[1], ch[3]],
        '真ん中の横一列「' + ch[2] + '、' + ch[3] + '、' + ch[4] + '」の中で、1つおきの「' + ch[2] + '」と「' + ch[4] + '」が向かい合う面になります。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T08 2-2-2 階梯形展開圖找對面（SVG）
      var ch = H.shuffle(['東', '南', '西', '北', '上', '下']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] },
        { r: 2, c: 2, t: ch[4] }, { r: 2, c: 3, t: ch[5] }
      ];
      return H.mkQ(1, '図は2-2-2型の階段状の立方体の展開図です。組み立てて立方体にしたとき、「' + ch[0] + '」と向かい合う面はどれですか？',
        ch[3], [ch[1], ch[2], ch[5]],
        '階段型はZ字の両端が対応するルールで：「' + ch[0] + '」の向かい側は「' + ch[3] + '」、「' + ch[1] + '」の向かい側は「' + ch[4] + '」、「' + ch[2] + '」の向かい側は「' + ch[5] + '」。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T09 正方體展開圖共有多少種（冷知識基礎）
      return H.mkQ(1, '回転や裏返しで重なるものを除くと、立方体の展開図は全部で何種類ありますか？',
        '11種類', ['6種類', '8種類', '12種類'],
        '立方体の展開図は全部で11種類あります：1-4-1型（6種類）、2-3-1型（3種類）、2-2-2型（1種類）、3-3型（1種類）。', { mode: 'mc' });
    },
    function () { // T10 已知正方體棱長總和反推邊長
      var s = H.ri(4, 12), tot = s * 12;
      return H.mkQ(1, '長さ ' + tot + ' cm の針金をちょうど曲げて立方体の骨組みを作りました。この立方体の1辺の長さは何 cm ですか？',
        s + ' cm', [(tot / 6) + ' cm', (tot / 4) + ' cm', (tot / 8) + ' cm'],
        '立方体には辺が12本あるので、1辺の長さ ＝ ' + tot + ' ÷ 12 ＝ ' + s + ' cm。', { mode: 'fill' });
    },
    function () { // T11 正方體與長方體的包含關係
      return H.mkQ(1, '立方体と直方体の関係について、「正しい」文はどれですか？',
        '立方体は特別な直方体である', ['直方体は特別な立方体である', '立方体の辺の数は直方体より多い', '立方体の頂点は直方体より少ない'],
        '立方体は直方体のすべての条件（6つの長方形や正方形の面、向かい合う面が同じ形と大きさ）を満たし、さらにたて＝横＝高さとなっているため、特別な直方体といえます。', { mode: 'mc' });
    },
    function () { // T12 長方體組裝所需長短竹籤
      var L = H.ri(8, 12), W = H.ri(5, 7), Hh = H.ri(3, 4);
      return H.mkQ(1, '竹ひごを使って、たて ' + L + ' cm、横が ' + W + ' cm、高さが ' + Hh + ' cm の直方体を作るとき、3種類の長さの竹ひごはそれぞれ何本必要ですか？',
        'それぞれ4本ずつ、合計12本', ['それぞれ2本ずつ、合計6本', 'それぞれ3本ずつ、合計9本', 'それぞれ6本ずつ、合計18本'],
        '直方体には平行な辺の組が3組（たて・横・高さ）あり、各組4本ずつで、合計12本の辺があります。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 判別「田字格 / 一線超 4 格」無效假展開圖（SVG）
      var cells = [
        { r: 0, c: 0, t: '1' }, { r: 0, c: 1, t: '2' },
        { r: 1, c: 0, t: '3' }, { r: 1, c: 1, t: '4' }, { r: 1, c: 2, t: '5' }, { r: 1, c: 3, t: '6' }
      ];
      return H.mkQ(2, '図は6つの同じ正方形でできています。これを組み立てて完全な立方体を作ることはできますか？また、その理由は何ですか？',
        'できない。図の中に2×2の「田の字」の形があり、面が重なってしまうため',
        ['できる。ちょうど6つの正方形があるため', 'できない。面が1つ足りないため', 'できる。組み立てると1と6が向かい合うため'],
        '「田の字型（2×2）」、「凹の字型」、または「5つ一直線」の形がある展開図は、組み立てるときに必ず面が重なるため、立方体を作ることができません！',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells), trap: '田の字型を含む展開図の見分け方' });
    },
    function () { // T14 [陷阱] 骰子對面之和等於 7（附展開圖 SVG）
      var cells = [
        { r: 0, c: 1, t: '2' },
        { r: 1, c: 0, t: '1' }, { r: 1, c: 1, t: '3' }, { r: 1, c: 2, t: '？' }, { r: 1, c: 3, t: '4' },
        { r: 2, c: 1, t: '5' }
      ];
      return H.mkQ(2, 'ふつうのさいころは、向かい合う面の目の数の合計が必ず7になります。図の展開図を見て、「？」の面にはどの数字が入りますか？',
        '6', ['1', '4', '2'],
        '「？」と「1」は横の列で1つおきになっており、向かい合う面なので、「？」＝ 7 － 1 ＝ 6 です。',
        { mode: 'fill', svg: H.SVG5.cubeNet(cells), trap: '向かい合う面の和が7になる性質を使った問題' });
    },
    function () { // T15 [陷阱] 無蓋正方體紙盒（只有 5 個面，附展開圖找底面）
      var ch = H.shuffle(['A', 'B', 'C', 'D', 'E']);
      var cells = [
        { r: 0, c: 1, t: ch[0] },
        { r: 1, c: 0, t: ch[1] }, { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] },
        { r: 2, c: 1, t: ch[4] }
      ];
      return H.mkQ(2, '図は「ふたのない」立方体の箱の展開図（十字型5マス）です。組み立てたとき、「底の面」（向かい合う面がない面）はどれですか？',
        ch[2], [ch[0], ch[1], ch[4]],
        ch[0] + ' と ' + ch[4] + '，' + ch[1] + ' と ' + ch[3] + 'が向かい合い、真ん中にある「' + ch[2] + '」には向かい合う面がないため、ふたのない箱の底の面になります！',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells), trap: 'ふたのない立方体の底面を見つける' });
    },
    function () { // T16 [陷阱] 已知長方體棱長總和、長、闊，反推高（忘先除 4！）
      var L = H.ri(9, 14), W = H.ri(5, 8), Hh = H.ri(4, 7);
      var tot = 4 * (L + W + Hh);
      return H.mkQ(2, '長さが ' + tot + ' cm の針金でちょうど直方体の骨組みを作りました。たてが ' + L + ' cm、横が ' + W + ' cm です。この台形の高さは何 cm ですか。',
        Hh + ' cm', [(tot - L - W) + ' cm', (Hh * 4) + ' cm', (Hh + 2) + ' cm'],
        '1組（たて＋横＋高さ）＝ ' + tot + ' ÷ 4 ＝ ' + (L + W + Hh) + ' cm、高さ ＝ ' + (L + W + Hh) + ' － ' + L + ' － ' + W + ' ＝ ' + Hh + ' cm（よくある間違い：先に4で割るのを忘れること！）。',
        { mode: 'fill', trap: '辺の合計から高さを逆算するときに4で割るのを忘れる' });
    },
    function () { // T17 [陷阱] 長方體絲帶十字包裝打結長度
      var L = H.ri(14, 20), W = H.ri(10, 14), Hh = H.ri(6, 10), bow = H.pick([20, 25, 30]);
      var tot = 2 * L + 2 * W + 4 * Hh + bow;
      return H.mkQ(2, 'たて ' + L + ' cm、横が ' + W + ' cm、高さが ' + Hh + ' cm の直方体のプレゼントの箱に十字にリボンをかけます（上面と底面がそれぞれ十字になります）。ちょう結び用に別に ' + bow + ' cm 使うとすると、リボンは全部で何 cm 必要ですか？',
        tot + ' cm', [(2 * (L + W + Hh) + bow) + ' cm', (4 * (L + W + Hh) + bow) + ' cm', (2 * L + 2 * W + 4 * Hh) + ' cm'],
        '十字にかける場合、たて2本分、横2本分、高さ4本分を通ります！合計の長さ ＝ 2×' + L + ' ＋ 2×' + W + ' ＋ 4×' + Hh + ' ＋ ' + bow + ' ＝ ' + tot + ' cm。',
        { mode: 'fill', trap: '箱に十字にリボンをかけるときは高さが4本分になる' });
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
      return H.mkQ(2, '図の立方体の展開図を見て、組み立てて立方体にしたとき、「' + ch[0] + '」と向かい合う面はどれですか？',
        ch[3], [ch[1], ch[2], ch[5]],
        '先にたての列の向かい合う面を組み合わせます：' + ch[2] + ' と ' + ch[4] + '、上下の面：' + ch[1] + ' と ' + ch[5] + '、残りの ' + ch[0] + ' の向かい側は必ず ' + ch[3] + '。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells2), trap: 'Z字の法則で向かい合う面を探す' });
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
      return H.mkQ(3, '（式も書く文章題）たて ' + pack[0] + ' cm、横が ' + pack[1] + ' cm、高さが ' + pack[2] + ' cm の直方体の針金の骨組みをほどき、すべての針金を使って新しく立方体の骨組みを作りました。この立方体の骨組みの体積は何立方センチメートルですか？',
        vol + ' 立方センチメートル', [(pack[0] * pack[1] * pack[2]) + ' 立方センチメートル', (tot) + ' 立方センチメートル', (s * s * 6) + ' 立方センチメートル'],
        '針金の合計の長さ ＝ (' + pack[0] + ' ＋ ' + pack[1] + ' ＋ ' + pack[2] + ') × 4 ＝ ' + tot + ' cm、立方体の1辺の長さ ＝ ' + tot + ' ÷ 12 ＝ ' + s + ' cm、立方体の体積 ＝ ' + s + ' × ' + s + ' × ' + s + ' ＝ ' + vol + ' 立方センチメートル。',
        { mode: 'word', trap: '辺の合計が変わらないことから新しい体積を求める（体積一定と間違えない）' });
    },
    function () { // T20 [高階] 6 張卡紙選配砌長方體（表面配對推理）
      var L = H.ri(8, 12), W = H.ri(5, 7), Hh = H.ri(3, 4);
      var surf = 2 * (L * W + W * Hh + L * Hh);
      return H.mkQ(3, '（式も書く文章題）図工の授業で、たて ' + L + ' cm、横が ' + W + ' cm、高さが ' + Hh + ' cm のふた付きの直方体の紙箱を作ります（のりしろは考えません）。展開図を切り取るのに、厚紙は少なくとも何平方センチメートル必要ですか？',
        surf + ' cm²', [(L * W + W * Hh + L * Hh) + ' cm²', (L * W * Hh) + ' cm²', (surf - L * W) + ' cm²'],
        '6つの面は2つずつ同じ大きさなので：面積 ＝ (' + L + ' × ' + W + ' ＋ ' + W + ' × ' + Hh + ' ＋ ' + L + ' × ' + Hh + ') × 2 ＝ (' + (L * W) + ' ＋ ' + (W * Hh) + ' ＋ ' + (L * Hh) + ') × 2 ＝ ' + surf + ' cm²です。',
        { mode: 'word', trap: '直方体の展開図の全体の面積で2をかけるのを忘れる' });
    }
  ];

  // =========================================================================
  // 16. MATH-P5-16-PRISMPYR：角柱與角錐的頂點、棱和面（20 種題型）
  // =========================================================================
  var PRISM_NAMES = { 3: '三角', 4: '四角', 5: '五角', 6: '六角', 7: '七角', 8: '八角', 9: '九角', 10: '十角' };

  B.P5['MATH-P5-16-PRISMPYR'] = [
    function () { // T01 n 角柱的頂點數（2n）
      var n = H.ri(3, 8);
      return H.mkQ(1, '「' + PRISM_NAMES[n] + '柱」には頂点が全部でいくつありますか？',
        (2 * n) + ' 一つ', [(n + 1) + ' 一つ', (3 * n) + ' 一つ', (n + 2) + ' 一つ'],
        'n角柱は上下の底面にそれぞれn個の頂点があるので、合計 2n ＝ 2 × ' + n + ' ＝ ' + (2 * n) + ' 個の頂点があります。', { mode: 'fill' });
    },
    function () { // T02 n 角柱的棱數（3n）
      var n = H.ri(3, 8);
      return H.mkQ(1, '「' + PRISM_NAMES[n] + '柱」の辺は全部で何本ありますか？',
        (3 * n) + ' 本', [(2 * n) + ' 本', (n + 2) + ' 本', (3 * n + 1) + ' 本'],
        'n角柱には上の底面がn本、下の底面がn本、側面の辺がn本あり、合計で 3n ＝ 3 × ' + n + ' ＝ ' + (3 * n) + ' 本の辺があります。', { mode: 'fill' });
    },
    function () { // T03 n 角柱的面數（n + 2）
      var n = H.ri(3, 9);
      return H.mkQ(1, '「' + PRISM_NAMES[n] + '柱」の面は全部で何個ありますか？',
        (n + 2) + ' 一つ', [(n + 1) + ' 一つ', (2 * n) + ' 一つ', n + ' 一つ'],
        'n角柱には底面が2個 ＋ 側面がn個 ＝ ' + n + ' ＋ 2 ＝ ' + (n + 2) + ' 個の面があります。', { mode: 'fill' });
    },
    function () { // T04 n 角錐的頂點數（n + 1）
      var n = H.ri(3, 9);
      return H.mkQ(1, '「' + PRISM_NAMES[n] + '錐」の頂点は全部で何個ありますか？',
        (n + 1) + ' 一つ', [(2 * n) + ' 一つ', n + ' 一つ', (n + 2) + ' 一つ'],
        'n角錐には底面の頂点がn個 ＋ てっぺんの頂点が1個 ＝ ' + n + ' ＋ 1 ＝ ' + (n + 1) + ' 個の頂点があります。', { mode: 'fill' });
    },
    function () { // T05 n 角錐的棱數（2n）
      var n = H.ri(3, 9);
      return H.mkQ(1, '「' + PRISM_NAMES[n] + '錐」の辺は全部で何本ありますか？',
        (2 * n) + ' 本', [(3 * n) + ' 本', (n + 1) + ' 本', (2 * n + 1) + ' 本'],
        'n角錐には底面の辺がn本 ＋ 側面の辺がn本 ＝ 2 × ' + n + ' ＝ ' + (2 * n) + ' 本の辺があります。', { mode: 'fill' });
    },
    function () { // T06 n 角錐的面數（n + 1）
      var n = H.ri(3, 9);
      return H.mkQ(1, '「' + PRISM_NAMES[n] + '錐」の面は全部で何個ありますか？',
        (n + 1) + ' 一つ', [(n + 2) + ' 一つ', (2 * n) + ' 一つ', n + ' 一つ'],
        'n角錐には底面が1個 ＋ 三角形の側面がn個 ＝ ' + n + ' ＋ 1 ＝ ' + (n + 1) + ' 個の面があります。', { mode: 'fill' });
    },
    function () { // T07 角柱側面的形狀
      return H.mkQ(1, 'すべての直立角柱の「側面」はどのような形ですか？',
        '長方形（または正方形）', ['三角形', '台形', '円'],
        '直立角柱の側面はすべて長方形（特別な場合は正方形）で、角錐の側面はすべて三角形です。', { mode: 'mc' });
    },
    function () { // T08 角錐側面的形狀
      return H.mkQ(1, 'すべての角錐の「側面」はどのような形ですか？',
        '三角形', ['長方形', '平行四辺形', '五角形'],
        '角錐の側面はすべて1つの頂点に集まるため、どの側面も必ず三角形になります。', { mode: 'mc' });
    },
    function () { // T09 由面數反推幾角柱
      var n = H.ri(4, 9);
      return H.mkQ(1, 'ある角柱には全部で ' + (n + 2) + ' 個の面があります。これは何角柱ですか？',
        PRISM_NAMES[n] + '柱', [PRISM_NAMES[Math.min(10, n + 1)] + '柱', PRISM_NAMES[n - 1] + '柱', PRISM_NAMES[n] + '錐'],
        '角柱の面の数 ＝ n ＋ 2 なので、底面の辺の数 n ＝ ' + (n + 2) + ' － 2 ＝ ' + n + '、つまり' + PRISM_NAMES[n] + '柱です。', { mode: 'mc' });
    },
    function () { // T10 由棱數反推幾角錐
      var n = H.ri(3, 8);
      return H.mkQ(1, 'ある角錐には全部で ' + (2 * n) + ' 本の辺があります。これは何角錐ですか？',
        PRISM_NAMES[n] + '錐', [PRISM_NAMES[Math.min(10, n + 1)] + '錐', PRISM_NAMES[Math.max(3, n - 1)] + '錐', PRISM_NAMES[n] + '柱'],
        '角錐の辺の数 ＝ 2n なので、底面の辺の数 n ＝ ' + (2 * n) + ' ÷ 2 ＝ ' + n + '、つまり' + PRISM_NAMES[n] + '錐です。', { mode: 'mc' });
    },
    function () { // T11 由總棱數反推幾角柱
      var n = H.ri(3, 8);
      return H.mkQ(1, 'ある角柱には全部で ' + (3 * n) + ' 本の辺があります。この角柱の底面は何角形ですか？',
        n + ' 角形', [(n + 2) + ' 角形', (n - 1) + ' 角形', (2 * n) + ' 角形'],
        '角柱の辺の数 ＝ 3n、底面の辺の数 ＝ ' + (3 * n) + ' ÷ 3 ＝ ' + n + 'になり、つまり ' + n + ' 角形です。', { mode: 'mc' });
    },
    function () { // T12 由頂點數反推幾角柱
      var n = H.ri(3, 8);
      return H.mkQ(1, 'ある角柱には全部で ' + (2 * n) + ' 個の頂点があります。面は全部で何個ありますか？',
        (n + 2) + ' 一つ', [(n + 1) + ' 一つ', (2 * n) + ' 一つ', (3 * n) + ' 一つ'],
        '頂点 ＝ 2n → n ＝ ' + n + '；面の数 ＝ n ＋ 2 ＝ ' + (n + 2) + ' 一つ。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 唯一「所有面都是三角形」的立體（三角錐）
      return H.mkQ(2, '次のうち、「すべての面（底面をふくむ）」が三角形である立体はどれですか？',
        '三角形のピラミッド', ['三角柱', '正方形ピラミッド', '四角柱'],
        '三角錐は底面と3つの側面がすべて三角形（計4個の三角形の面）です。四角錐の底面は四角形、三角柱の側面は長方形です。',
        { mode: 'mc', trap: '三角柱と三角錐の面の形の混同' });
    },
    function () { // T14 [陷阱] 歐拉公式／性質排除（角柱總棱數必是 3 的倍數）
      var bad = H.pick([13, 14, 16, 17, 19, 20]);
      return H.mkQ(2, '次のうち、どの角柱の辺の合計数にも「なりえない」数はどれですか？',
        bad + ' 本', ['12 本', '15 本', '18 本'],
        'どのn角柱の辺の合計数も 3n であり、必ず3の倍数になりますが、 ' + bad + ' は3で割り切れません！',
        { mode: 'mc', trap: '角柱の辺の数は必ず3の倍数' });
    },
    function () { // T15 [陷阱] 角錐的頂點數 ＝ 面數（獨特規律！）
      var v = H.ri(5, 10);
      return H.mkQ(2, 'ある立体には ' + v + ' 個の面と ' + v + ' 個の頂点があります（面の数と頂点の数が同じです）。これは何という立体ですか？',
        PRISM_NAMES[v - 1] + '錐', [PRISM_NAMES[v] + '錐', PRISM_NAMES[v - 2] + '柱', PRISM_NAMES[v - 1] + '柱'],
        '面の数（n＋1）と頂点の数（n＋1）が等しいのは角錐だけです！ n ＝ ' + v + ' － 1 ＝ ' + (v - 1) + 'なので、' + PRISM_NAMES[v - 1] + '錐です。',
        { mode: 'mc', trap: '角錐は面の数と頂点の数が同じ（1を引くと底面の辺の数）' });
    },
    function () { // T16 [陷阱] 用膠泥球（頂點）與竹籤（棱）做模型
      var n = H.ri(4, 7), isPrism = H.ri(0, 1) === 1;
      var balls = isPrism ? 2 * n : n + 1;
      var sticks = isPrism ? 3 * n : 2 * n;
      var name = PRISM_NAMES[n] + (isPrism ? '柱' : '錐');
      return H.mkQ(2, '図工の時間にねんど玉を頂点、ひごを辺にして「' + name + '」の骨組みを作ります。ねんど玉とひごは合わせて何個必要ですか？',
        (balls + sticks) + ' 着の', [sticks + ' 着の', balls + ' 着の', (balls + sticks + n) + ' 着の'],
        name + '必要なねんど玉（頂点）' + balls + ' 個 ＋ ひご（辺）' + sticks + ' 本 ＝ ' + (balls + sticks) + ' 個です。',
        { mode: 'fill', trap: 'ねんど玉とひごの合計数を求める問題' });
    },
    function () { // T17 [陷阱] 角柱棱數比頂點數多多少（3n － 2n ＝ n）
      var n = H.ri(4, 9);
      return H.mkQ(2, 'ある角柱の辺の数は、頂点の数より ' + n + '多くなっています。この角柱の面は全部で何個ありますか？',
        (n + 2) + ' 一つ', [(n + 1) + ' 一つ', (2 * n) + ' 一つ', n + ' 一つ'],
        '角柱の辺の数 － 頂点の数 ＝ 3n － 2n ＝ n なので、n ＝ ' + n + '（' + PRISM_NAMES[n] + '柱）、面の数 ＝ ' + n + ' ＋ 2 ＝ ' + (n + 2) + ' 個！',
        { mode: 'fill', trap: '辺と頂点の差から底面の辺の数を逆算し、面の数を求める' });
    },
    function () { // T18 [陷阱] 同底面的角柱與角錐棱數差
      var n = H.ri(4, 8);
      return H.mkQ(2, '1つの' + PRISM_NAMES[n] + '柱と1つの' + PRISM_NAMES[n] + '錐では、「辺の合計数」は何本ちがいますか？',
        n + ' 本', [(n + 1) + ' 本', (2 * n) + ' 本', (n - 1) + ' 本'],
        PRISM_NAMES[n] + '柱には ' + (3 * n) + ' 本の辺、' + PRISM_NAMES[n] + '錐には ' + (2 * n) + ' 本の辺があり、差は ' + (3 * n) + ' － ' + (2 * n) + ' ＝ ' + n + ' 本。',
        { mode: 'fill', trap: '角柱と角錐の辺の数の式の混同' });
    },
    function () { // T19 [高階] 已知頂點＋棱＋面總和反推立體（列式應用題）
      var n = H.ri(4, 7);
      // n 角柱：2n + 3n + (n+2) = 6n + 2
      var tot = 6 * n + 2;
      return H.mkQ(3, '（式を立てる文章題）ある角柱の頂点の数、辺の数、面の数をすべて合わせると ' + tot + 'になります。この立体は何角柱ですか？また、辺は全部で何本ありますか？',
        PRISM_NAMES[n] + '柱、' + (3 * n) + ' 本の辺',
        [PRISM_NAMES[n + 1] + '柱、' + (3 * (n + 1)) + ' 本の辺', PRISM_NAMES[n - 1] + '柱、' + (3 * (n - 1)) + ' 本の辺', PRISM_NAMES[n] + '錐、' + (2 * n) + ' 本の辺'],
        '角柱の頂点＋辺＋面 ＝ 2n ＋ 3n ＋ (n ＋ 2) ＝ 6n ＋ 2 ＝ ' + tot + ' → 6n ＝ ' + (tot - 2) + ' → n ＝ ' + n + '（' + PRISM_NAMES[n] + '柱）、辺の数 ＝ 3 × ' + n + ' ＝ ' + (3 * n) + ' 本。',
        { mode: 'word', trap: '6n＋2 を利用して角柱を逆算する' });
    },
    function () { // T20 [高階] 把角柱與角錐底面完全貼合（歐拉複合體算面數與棱數）
      var n = H.ri(4, 7);
      // 貼合後：面數 = (n+2-1) + (n+1-1) = 2n+1，棱數 = 3n + 2n - n = 4n，頂點 = 2n + 1
      var faces = 2 * n + 1, edges = 4 * n;
      return H.mkQ(3, '（式を立てる文章題）1つの' + PRISM_NAMES[n] + '錐の底面を、同じ大きさの底面をもつ' + PRISM_NAMES[n] + '柱の上の面にぴったり合わせて小さな塔を作りました。この塔の外から見える面は全部で何個ありますか？また、辺は全部で何本ありますか？',
        faces + ' 個の面、' + edges + ' 本の辺',
        [(2 * n + 3) + ' 個の面、' + (5 * n) + ' 本の辺', (2 * n + 1) + ' 個の面、' + (5 * n) + ' 本の辺', (2 * n + 2) + ' 個の面、' + edges + ' 本の辺'],
        '合わせた後に重なる2つの面は隠れるため：面の数 ＝ (' + (n + 2) + ' ＋ ' + (n + 1) + ') － 2 ＝ ' + faces + ' 個；重なる ' + n + ' 本の底面の辺は1回だけ数えるため：辺の数 ＝ ' + (3 * n) + ' ＋ ' + (2 * n) + ' － ' + n + ' ＝ ' + edges + ' 本。',
        { mode: 'word', trap: '立体を合わせる時は隠れる面と重なる辺を引く必要がある' });
    }
  ];

  // =========================================================================
  // 17. MATH-P5-17-BEARING：方向與位置（三）：八方向角度轉向（20 種題型）
  // =========================================================================
  var DIRS8 = ['北', '北東部', '東部', '南東方向', '南', '南西', '西', '北西'];
  function turnDir(idx, steps) {
    return ((idx + steps) % 8 + 8) % 8;
  }

  B.P5['MATH-P5-17-BEARING'] = [
    function () { // T01 順時針轉 90°（2 格，附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 2);
      return H.mkQ(1, name + 'もともと「' + DIRS8[start] + '」を向いていて、時計回りに 90° 回ると、今はどの方角を向いていますか？',
        DIRS8[end], [DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 1)], DIRS8[turnDir(start, 4)]],
        '8方位のとなりどうしは 45° ずつなので、時計回りに 90° 回ることは2つ分回ることです：' + DIRS8[start] + ' → ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T02 逆時針轉 90°（附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -2);
      return H.mkQ(1, name + 'もともと「' + DIRS8[start] + '」を向いていて、反時計回りに 90° 回ると、今はどの方角を向いていますか？',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -1)], DIRS8[turnDir(start, 4)]],
        '反時計回りに 90° 回ることは逆に2つ分回ることです：' + DIRS8[start] + ' → ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T03 順時針轉 45°（1 格）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 1);
      return H.mkQ(1, name + 'もともと「' + DIRS8[start] + '」を向いていて、時計回りに 45° 回ると、今はどの方角を向いていますか？',
        DIRS8[end], [DIRS8[turnDir(start, -1)], DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 3)]],
        '45° 回るごとに1つ分回るため、' + DIRS8[start] + 'から時計回りに1つ分回ると' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T04 逆時針轉 45°
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -1);
      return H.mkQ(1, name + 'もともと「' + DIRS8[start] + '」を向いていて、反時計回りに 45° 回ると、今はどの方角を向いていますか？',
        DIRS8[end], [DIRS8[turnDir(start, 1)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        '反時計回りに 45° 回ることは逆に1つ分回ることです：' + DIRS8[start] + ' → ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T05 順時針轉 135°（3 格，附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 3);
      return H.mkQ(1, name + 'もともと「' + DIRS8[start] + '」を向いていて、時計回りに 135° 回ると、今はどの方角を向いていますか？',
        DIRS8[end], [DIRS8[turnDir(start, -3)], DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 4)]],
        '135° ÷ 45° ＝ 3つ分なので、' + DIRS8[start] + 'から時計回りに3つ分数えると' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T06 逆時針轉 135°
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -3);
      return H.mkQ(1, name + 'もともと「' + DIRS8[start] + '」を向いていて、反時計回りに 135° 回ると、今はどの方角を向いていますか？',
        DIRS8[end], [DIRS8[turnDir(start, 3)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        '135° は3つ分なので、' + DIRS8[start] + 'から反時計回りに3つ分数えると' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T07 向後轉 180°（相反方向）
      var start = H.ri(0, 7), end = turnDir(start, 4);
      return H.mkQ(1, '方位磁針の針はもともと「' + DIRS8[start] + '」を指していて、180°（半回転）回るとどの方角を指しますか？',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 3)]],
        '180° 回ることは4つ分回ることで、ちょうど反対側の' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T08 相反方向速答（四偶方向）
      var start = H.pick([1, 3, 5, 7]), end = turnDir(start, 4);
      return H.mkQ(1, '「' + DIRS8[start] + '」とまったく反対の方角はどれですか？',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 1)]],
        '東の反対は西、南の反対は北なので、' + DIRS8[start] + 'の反対の方角は' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T09 轉多少個直角（1/4 圈、1/2 圈、3/4 圈）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 6); // 3 個直角 = 270° 順 = 90° 逆
      return H.mkQ(1, name + '「' + DIRS8[start] + '」を向いていて、時計回りに3直角（270°）回ると、今はどの方角を向いていますか？',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, 5)]],
        '時計回りに 270°（6つ分）回ることは反時計回りに 90°（2つ分）回ることと同じで、向きは' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T10 兩方向之間順時針夾角
      var start = H.ri(0, 7), steps = H.pick([1, 2, 3, 5]);
      var end = turnDir(start, steps), deg = steps * 45;
      return H.mkQ(1, '「' + DIRS8[start] + '」から時計回りに回って「' + DIRS8[end] + '」まで向くのに、全部で何度回りましたか？',
        deg + '°', [(360 - deg) + '°', (deg + 45) + '°', (Math.max(45, deg - 45)) + '°'],
        '予定は' + DIRS8[start] + 'から時計回りに数えて' + DIRS8[end] + 'まで全部で ' + steps + ' マス進みました：' + steps + ' × 45° ＝ ' + deg + '°。', { mode: 'mc' });
    },
    function () { // T11 向右轉 / 向左轉（生活指令對應 90°）
      var name = H.pick(H.NAMES), start = H.ri(0, 7), right = H.ri(0, 1) === 1;
      var end = turnDir(start, right ? 2 : -2);
      return H.mkQ(1, name + '「' + DIRS8[start] + '」を向いて立ち、「' + (right ? '右' : '左') + 'へ回れ」の号令（90° 回転）の後、今はどの方角を向いていますか？',
        DIRS8[end], [DIRS8[turnDir(start, right ? -2 : 2)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, right ? 1 : -1)]],
        '右へ回る ＝ 時計回りに 90° 回る；左へ回る ＝ 反時計回りに 90° 回る、よって向きは' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T12 225° 順時針轉向
      var start = H.ri(0, 7), end = turnDir(start, 5);
      return H.mkQ(1, 'ロボットはもともと「' + DIRS8[start] + '」を向いていて、時計回りに 225° 回ると、今はどの方角を向いていますか？',
        DIRS8[end], [DIRS8[turnDir(start, -5)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, 3)]],
        '225° ÷ 45° ＝ 5つ分なので、' + DIRS8[start] + 'から時計回りに5つ分数えると' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 參考點對調：「A 在 B 的 X 方 → B 在 A 的哪一方？」
      var pl = H.pickTwo(H.PLACES), d = H.pick([1, 3, 5, 7]);
      var opp = turnDir(d, 4);
      return H.mkQ(2, '地図の上で、' + pl[0] + '順番に見たとき、' + pl[1] + 'の「' + DIRS8[d] + '」にあります。それでは、' + pl[1] + '順番に見たとき、' + pl[0] + 'のどちらの方向ですか？',
        DIRS8[opp], [DIRS8[d], DIRS8[turnDir(d, 2)], DIRS8[turnDir(d, -2)]],
        '観測の中心が「' + pl[1] + '」から「' + pl[0] + '」に変わると、方角は必ずまったく逆になります：' + DIRS8[d] + 'の反対は' + DIRS8[opp] + '！',
        { mode: 'mc', trap: '基準点を入れ替えると方角は逆になる' });
    },
    function () { // T14 [陷阱] 已知轉向後的方向，倒推「原來」面向（逆向思考）
      var name = H.pick(H.NAMES), orig = H.ri(0, 7), steps = H.pick([2, 3, 5]);
      var end = turnDir(orig, steps), deg = steps * 45;
      return H.mkQ(2, name + '時計回りに ' + deg + '° 回った後、今は「' + DIRS8[end] + '」を向いています。「もともと」どの方角を向いていたでしょうか？',
        DIRS8[orig], [DIRS8[turnDir(end, steps)], DIRS8[turnDir(orig, 4)], DIRS8[turnDir(orig, 1)]],
        'もともとの方角を求めるには「反対方向に逆戻り」します：' + DIRS8[end] + 'から反時計回りに ' + deg + '°（' + steps + ' つ分）戻ると' + DIRS8[orig] + '。',
        { mode: 'mc', trap: '元の方角を逆算する時に同じ向きへ回してしまう間違い' });
    },
    function () { // T15 [陷阱] 先順後逆兩步連續轉向
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var s1 = H.pick([3, 4, 5]), s2 = H.pick([1, 2]);
      var end = turnDir(start, s1 - s2);
      return H.mkQ(2, name + 'もともと「' + DIRS8[start] + '」を向いていて、最初に時計回りに ' + (s1 * 45) + '° 回り、次に反時計回りに ' + (s2 * 45) + '° 回りました。最後にどの方角を向いていますか？',
        DIRS8[end], [DIRS8[turnDir(start, s1 + s2)], DIRS8[turnDir(start, s2 - s1)], DIRS8[turnDir(start, s1)]],
        '正味の回転 ＝ 時計回りに ' + (s1 * 45) + '° － ' + (s2 * 45) + '° ＝ 時計回りに ' + ((s1 - s2) * 45) + '°（' + (s1 - s2) + ' つ分）、進むと' + DIRS8[end] + '。',
        { mode: 'mc', trap: '時計回りと反時計回りを打ち消し合わせず足してしまう間違い' });
    },
    function () { // T16 [陷阱] 指南針北方向旋轉（非標準上北地圖！）
      var pack = H.pick([
        ['右側', '南', '北', '西', '東部'],
        ['下側', '西', '東部', '南', '北']
      ]);
      // 若地圖「北方」指向右方（順轉 90°）：原本東(右)→下，南(下)→左，西(左)→上；問「下方」是哪一方？答案南方！
      // 若北方指向下方（轉 180°）：右方是西方！
      var qStem = pack[0] === '右側'
        ? 'ある特別な方位記号の地図では、「北」が紙面の【右側】を指しています。では、紙面の【下側】はどの方角を表していますか？'
        : '特別な方位記号のある地図で、「北」が紙面の【下】を向いています。では、紙面の【右】はどの方位を表していますか？';
      return H.mkQ(2, qStem, pack[1], [pack[2], pack[3], pack[4]],
        '「北→東→南→西」の時計回りの並びで考えましょう：もし北が右なら、東は下、南は左…ちょっと待って！よく確かめましょう！',
        { mode: 'mc', trap: '上が北ではない地図の方位の考え方' });
    },
    function () { // T17 [陷阱] 逆時針轉超過半圈（225° 或 270°）
      var start = H.ri(0, 7), steps = H.pick([5, 6]);
      var end = turnDir(start, -steps), deg = steps * 45;
      return H.mkQ(2, '風見鶏はもともと「' + DIRS8[start] + '」を向いていましたが、反時計回りに ' + deg + '° 回ると、どの方位を向きますか？',
        DIRS8[end], [DIRS8[turnDir(start, steps)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        'から反時計回りに ' + deg + '°（' + steps + ' 目もり）＝ 時計回りに ' + (360 - deg) + '°（' + (8 - steps) + ' 目もり）で、向くのは' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45), trap: '大きな角度の反時計回りの回転' });
    },
    function () { // T18 [陷阱] 問「最小」旋轉角度與方向
      var start = H.ri(0, 7), steps = H.pick([-1, -2, -3]);
      var end = turnDir(start, steps), deg = Math.abs(steps) * 45;
      return H.mkQ(2, '「' + DIRS8[start] + '」から「' + DIRS8[end] + '」へ向きを変えるとき、「最も少ない」角度で回る方法はどれですか？',
        'から反時計回りに ' + deg + '°', ['時計回りに ' + deg + '°', '時計回りに ' + (360 - deg) + '°', 'から反時計回りに ' + (360 - deg) + '°'],
        '予定は' + DIRS8[start] + '反時計回りならたった ' + Math.abs(steps) + ' 目もり（' + deg + '°）で、時計回りの ' + (360 - deg) + '° より少ないです！',
        { mode: 'mc', trap: '時計回りの大きい角ではなく、最小の角を選ぶ必要があります' });
    },
    function () { // T19 [高階] 行程路線原路折返方向描述（列式／文字題）
      var pl = H.pickN(H.PLACES, 3);
      var d1 = H.pick([1, 2, 3]), d2 = H.pick([0, 4, 7]);
      var r2 = turnDir(d2, 4), r1 = turnDir(d1, 4);
      return H.mkQ(3, '（文章題）けんたさんは' + pl[0] + 'から出発し、まず「' + DIRS8[d1] + '」へ進んで' + pl[1] + 'に着き、次に「' + DIRS8[d2] + '」へ進んで' + pl[2] + 'に着きました。同じ道を通って' + pl[2] + 'から' + pl[0] + 'にもどるには、まずどちらの方位へ進んで' + pl[1] + 'へ行き、次にどちらの方位へ進めばもどれますか、もとの' + pl[0] + '？',
        '先向き' + DIRS8[r2] + '、そしてもう一度' + DIRS8[r1],
        ['先向き' + DIRS8[r1] + '、そしてもう一度' + DIRS8[r2], '先向き' + DIRS8[d2] + '、そしてもう一度' + DIRS8[d1], '先向き' + DIRS8[d1] + '、そしてもう一度' + DIRS8[d2]],
        '来た道をそのままもどるときは、「それぞれの区間の向きを反対にする」だけでなく、「順番も逆にする」必要があります：' + pl[2] + '→' + pl[1] + '（' + DIRS8[r2] + '）、次に ' + pl[1] + '→' + pl[0] + '（' + DIRS8[r1] + '）。',
        { mode: 'mc', trap: '帰り道は向きが反対になり、順番も逆になります' });
    },
    function () { // T20 [高階] 九宮格網格多步座標方向定位
      var name = H.pick(H.NAMES);
      var pack = H.pick([
        ['北へ 2 マス進み、次に東へ 2 マス進む', '北東部', '北西', '南東方向', '南西'],
        ['南へ 3 マス進み、次に西へ 3 マス進む', '南西', '南東方向', '北西', '北東部'],
        ['北へ 2 マス進み、次に西へ 2 マス進む', '北西', '北東部', '南西', '南東方向'],
        ['南へ 2 マス進み、次に東へ 2 マス進む', '南東方向', '南西', '北東部', '北西']
      ]);
      return H.mkQ(3, '（文章題）方眼紙の上で、' + name + 'さんはスタートの点 O から出発し、まず' + pack[0] + 'と、ゴールの点 P に着きました。点 P は点 O から見てどの方位にありますか？（点 O から点 P を見た方位を答えましょう）',
        pack[1], [pack[2], pack[3], pack[4]],
        '北/南へ進んだマス数と東/西へ進んだマス数が同じなので、斜め 45° の方位になります：点 P は点 O から見て' + pack[1] + '。',
        { mode: 'mc', trap: '「O から見た P の方位」と「P から見た O の方位」の区別' });
    }
  ];

  // 修正 T16 數學嚴謹性（重寫 T16 確保順時針 北→東→南→西 100% 精準無誤）
  B.P5['MATH-P5-17-BEARING'][15] = function () {
    var pack = H.pick([
      ['右側', '下側', '東部', '南', '西', '北'],
      ['右側', '左', '南', '東部', '西', '北'],
      ['下側', '右側', '西', '東部', '南', '北'],
      ['左', '上', '東部', '西', '南', '北']
    ]);
    return H.mkQ(2, '回転させた地図で、方位記号の「北」が紙面の【' + pack[0] + '】を向いています。「北→東→南→西」の時計回りの並びにしたがうと、紙面の【' + pack[1] + '】はどの方位を表していますか？',
      pack[2], [pack[3], pack[4], pack[5]],
      '方位磁針を時計回りに対応させます（北→東→南→西）：北が' + pack[0] + 'を向いているとき、' + pack[1] + 'は必ず' + pack[2] + '！',
      { mode: 'mc', trap: '上が北ではない地図の時計回りの対応' });
  };

  // =========================================================================
  // 18. MATH-P5-18-COMPBAR：複合棒形圖（20 種題型，全數附動態無劇透雙棒 SVG！）
  // =========================================================================
  function genCompData() {
    var cats = H.pickN(['合唱団', 'バスケットボールチーム', 'コーディングクラス', '絵画クラス', '陸上チーム', '水泳チーム'], 3);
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
    var svg = H.SVG5.compBar(cats, '男子', v1, '女子', v2, 50, 10, '人数');
    return { cats: cats, v1: v1, v2: v2, svg: svg };
  }

  B.P5['MATH-P5-18-COMPBAR'] = [
    function () { // T01 讀取單項男生人數
      var d = genCompData(), idx = H.ri(0, 2);
      return H.mkQ(1, '図の複合棒グラフによると、「' + d.cats[idx] + '」に参加した男子は何人ですか？',
        d.v1[idx] + ' 人', [d.v2[idx] + ' 人', (d.v1[idx] + d.v2[idx]) + ' 人', (d.v1[idx] + 5) + ' 人'],
        '凡例を見ると青い棒が男子を表しており、' + d.cats[idx] + 'の青い棒の高さは ' + d.v1[idx] + ' 人。',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T02 讀取單項女生人數
      var d = genCompData(), idx = H.ri(0, 2);
      return H.mkQ(1, '図の複合棒グラフによると、「' + d.cats[idx] + '」に参加した女子は何人ですか？',
        d.v2[idx] + ' 人', [d.v1[idx] + ' 人', (d.v1[idx] + d.v2[idx]) + ' 人', (d.v2[idx] + 5) + ' 人'],
        '凡例を見ると赤い棒が女子を表しており、' + d.cats[idx] + 'の赤い棒の高さは ' + d.v2[idx] + ' 人。',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T03 單一興趣班男女合共人數
      var d = genCompData(), idx = H.ri(0, 2);
      var sum = d.v1[idx] + d.v2[idx];
      return H.mkQ(1, '図の複合棒グラフによると、「' + d.cats[idx] + '」に参加した男子と女子は合わせて何人ですか？',
        sum + ' 人', [Math.abs(d.v1[idx] - d.v2[idx]) + ' 人', d.v1[idx] + ' 人', (sum + 10) + ' 人'],
        d.cats[idx] + '合計 ＝ ' + d.v1[idx] + ' ＋ ' + d.v2[idx] + ' ＝ ' + sum + ' 人。',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T04 單一興趣班男女相差人數
      var d = genCompData(), idx = H.ri(0, 2);
      var diff = Math.abs(d.v1[idx] - d.v2[idx]);
      return H.mkQ(1, '図の複合棒グラフによると、「' + d.cats[idx] + '」の男子と女子の人数の差は何人ですか？',
        diff + ' 人', [(d.v1[idx] + d.v2[idx]) + ' 人', (diff + 5) + ' 人', Math.max(d.v1[idx], d.v2[idx]) + ' 人'],
        'ちがい ＝ ' + Math.max(d.v1[idx], d.v2[idx]) + ' － ' + Math.min(d.v1[idx], d.v2[idx]) + ' ＝ ' + diff + ' 人。',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T05 三組男生合共總人數
      var d = genCompData();
      var s1 = d.v1[0] + d.v1[1] + d.v1[2], s2 = d.v2[0] + d.v2[1] + d.v2[2];
      return H.mkQ(1, '図によると、3つのクラブの【男子】は合わせて何人ですか？',
        s1 + ' 人', [s2 + ' 人', (s1 + s2) + ' 人', (s1 + 10) + ' 人'],
        '3つのクラブの男子の合計 ＝ ' + d.v1[0] + ' ＋ ' + d.v1[1] + ' ＋ ' + d.v1[2] + ' ＝ ' + s1 + ' 人。',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T06 三組女生合共總人數
      var d = genCompData();
      var s1 = d.v1[0] + d.v1[1] + d.v1[2], s2 = d.v2[0] + d.v2[1] + d.v2[2];
      return H.mkQ(1, '図によると、3つのクラブの【女子】は合わせて何人ですか？',
        s2 + ' 人', [s1 + ' 人', (s1 + s2) + ' 人', (s2 + 10) + ' 人'],
        '3つのクラブの女子の合計 ＝ ' + d.v2[0] + ' ＋ ' + d.v2[1] + ' ＋ ' + d.v2[2] + ' ＝ ' + s2 + ' 人。',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T07 縱軸每一大格代表多少人
      var step = H.pick([10, 20, 50]);
      var cats = ['月曜日', '火曜日', '水曜日'];
      var v1 = [step * 2, step * 3, step * 4], v2 = [step * 1, step * 4, step * 3];
      return H.mkQ(1, '図の複合棒グラフを見て、たて軸の「大きい1目もり」は何冊の貸出数を表していますか？',
        step + ' 冊', [(step * 2) + ' 冊', (step / 2) + ' 冊', (step * 5) + ' 冊'],
        'たて軸のとなりの大きな目もりが 0 から ' + step + 'に増えているので、大きい1目もりは ' + step + ' 冊。',
        { mode: 'fill', svg: H.SVG5.compBar(cats, '日本語の本', v1, '英語の本', v2, step * 5, step, '冊数') });
    },
    function () { // T08 找出男生最多的組別
      var cats = H.pickN(H.CLUBS, 3);
      var vals = H.shuffle([20, 35, 45]);
      var v2 = [30, 25, 40];
      var bestIdx = vals.indexOf(45);
      return H.mkQ(1, '図によると、【男子】の人数が最も多いのはどのクラブですか？',
        cats[bestIdx], [cats[(bestIdx + 1) % 3], cats[(bestIdx + 2) % 3], '3つとも同じ'],
        '3本の青い棒を比べると、最も高いのは ' + cats[bestIdx] + '（45人）です。',
        { mode: 'mc', svg: H.SVG5.compBar(cats, '男子', vals, '女子', v2, 50, 10, '人数') });
    },
    function () { // T09 找出總人數最多的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [20, 40, 25], v2 = [25, 35, 30]; // sums: 45, 75, 55
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(1);
      return H.mkQ(1, '図によると、【合計人数】が最も多いのはどのクラブですか？',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], '3つとも同じ'],
        c2[bestIdx] + '全部で ' + a2[bestIdx] + ' ＋ ' + b2[bestIdx] + ' ＝ 75人で、3つの中で最も多いです。',
        { mode: 'mc', svg: H.SVG5.compBar(c2, '男子', a2, '女子', b2, 50, 10, '人数') });
    },
    function () { // T10 兩組同性別比較（甲班男生比乙班男生多幾人）
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [45, 25, 35], v2 = [30, 40, 20];
      return H.mkQ(1, '図によると、' + cats[0] + 'の男子は' + cats[1] + 'の男子より何人多いですか？',
        '20人', ['15 人', '10 人', '70人'],
        cats[0] + 'の男子 45人 － ' + cats[1] + 'の男子 25人 ＝ 20人です。',
        { mode: 'fill', svg: H.SVG5.compBar(cats, '男子', v1, '女子', v2, 50, 10, '人数') });
    },
    function () { // T11 全部男女生總人數（6 支棒總和）
      var d = genCompData();
      var tot = d.v1[0] + d.v1[1] + d.v1[2] + d.v2[0] + d.v2[1] + d.v2[2];
      var s1 = d.v1[0] + d.v1[1] + d.v1[2];
      return H.mkQ(1, '図によると、3つのクラブの男子と女子は【合わせて】のべ何人参加しましたか？',
        tot + ' 人', [s1 + ' 人', (tot - s1) + ' 人', (tot + 10) + ' 人'],
        '男子は合計 ' + s1 + ' ＋ 女子は合計 ' + (tot - s1) + ' ＝ ' + tot + ' 人です。',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T12 複合棒形圖的用途概念
      return H.mkQ(1, 'データの整理で、1本の棒グラフと比べて「複合棒グラフ」（2本の棒を並べたグラフ）を使う主なよい点は何ですか？',
        '同じ項目の中で、2つの関連するデータのちがいを並べて同時に比べられる',
        ['1日の気温の連続的な変化のようすを表せる', '全体に対する各部分の割合の中心角を正確に表せる', 'たて軸の目もりをかかなくてよくなる'],
        '複合棒グラフは2組のデータ（たとえば男子と女子、1学期と2学期）を並べて比べるのに適しています。連続した変化には折れ線グラフ、割合には円グラフを使います。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 找出男女生人數「相差最多」的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [45, 30, 35], v2 = [20, 25, 45]; // diffs: 25, 5, 10
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(0);
      return H.mkQ(2, '図によると、【男子と女子の人数の差が最も大きい】のはどのクラブですか？',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], '3つとも差は同じ'],
        c2[bestIdx] + 'は男子 45人、女子 20人で、差が 25人となり、3つの中で最大の差です（一番高い棒だけを見ないように注意しましょう！）。',
        { mode: 'mc', svg: H.SVG5.compBar(c2, '男子', a2, '女子', b2, 50, 10, '人数'), trap: '差が最も大きいものを選ぶところを、合計が最も多いものとまちがえやすい' });
    },
    function () { // T14 [陷阱] 找出男女生人數「最接近（相差最少）」的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [40, 35, 20], v2 = [15, 30, 45]; // diffs: 25, 5, 25
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(1);
      return H.mkQ(2, '図によると、男子と女子の人数が【最も近い】のはどのクラブですか？',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'ちがいがない'],
        c2[bestIdx] + 'は男女の差がたった 35 － 30 ＝ 5人で、2本の棒の高さが最も近いです。',
        { mode: 'mc', svg: H.SVG5.compBar(c2, '男子', a2, '女子', b2, 50, 10, '人数'), trap: '最も近いとは、高さの差が最も小さいことです' });
    },
    function () { // T15 [陷阱] 全部男生總數比全部女生總數多幾人（動態數據）
      var grp = H.pick([['4年1組', '4年2組', '4年3組'], ['5年1組', '5年2組', '5年3組'], ['Aグループ', 'Bグループ', 'Cグループ']]);
      var v1 = [H.pick([25, 30, 35]), H.pick([30, 35, 40]), H.pick([30, 35, 45])];
      var v2 = [v1[0] - 5, v1[1] - H.pick([5, 10]), v1[2] - 5];
      var s1 = v1[0] + v1[1] + v1[2], s2 = v2[0] + v2[1] + v2[2], diff = s1 - s2;
      return H.mkQ(2, '図によると、3つのグループの【男子の合計人数】は【女子の合計人数】より何人多いですか？',
        diff + ' 人', [(diff - 5) + ' 人', (diff + 10) + ' 人', (s1 + s2) + ' 人'],
        '男子は合計 ' + v1.join('＋') + ' ＝ ' + s1 + ' 人、女子は合計 ' + v2.join('＋') + ' ＝ ' + s2 + ' 人、多いのは ' + s1 + ' － ' + s2 + ' ＝ ' + diff + ' 人。',
        { mode: 'fill', svg: H.SVG5.compBar(grp, '男子', v1, '女子', v2, 50, 10, '人数'), trap: 'グラフ全体の合計を比べるべきところを、1つのグループだけ引きやすい' });
    },
    function () { // T16 [陷阱] 複合棒形圖結合分數（求甲佔總數幾分之幾，約至最簡）
      var set = H.pick([
        [['アップル', 'オレンジ', 'ナシ'], [20, 30, 10], [30, 10, 20], 1, '1/3', ['1/4', '3/10', '5/12']],
        [['アップル', 'マンゴー', 'スイカ'], [15, 25, 20], [15, 15, 10], 0, '3/10', ['1/4', '2/5', '1/3']],
        [['ブドウ', 'オレンジ', 'イチゴ'], [20, 10, 30], [20, 20, 20], 0, '1/3', ['1/4', '5/12', '1/6']]
      ]);
      var idx = set[3], sumItem = set[1][idx] + set[2][idx];
      var tot = set[1][0] + set[1][1] + set[1][2] + set[2][0] + set[2][1] + set[2][2];
      return H.mkQ(2, '図はくだもの店の午前と午後の売上を表す複合棒グラフです。1日全体の「' + set[0][idx] + '」の合計売上は、3種類のくだものの1日の合計売上の何分のいくつですか？（最も簡単な分数に約分して答えましょう）',
        set[4], set[5],
        '1日で' + set[0][idx] + ' ＝ ' + set[1][idx] + '＋' + set[2][idx] + ' ＝ ' + sumItem + ' 個、全体 ＝ ' + tot + ' 個なので、割合は ' + sumItem + '/' + tot + ' ＝ ' + set[4] + '。',
        { mode: 'fill', svg: H.SVG5.compBar(set[0], '午前', set[1], '午後', set[2], 40, 10, '個数'), trap: '午前と午後の2つを足してから約分するのを忘れる' });
    },
    function () { // T17 [陷阱] 銷量金額計算（兩產品單價不同，動態月與單價）
      var cats = ['1月', '2月', '3 月'];
      var v1 = [H.pick([15, 20, 25]), H.pick([20, 25, 30]), H.pick([20, 25, 35])];
      var v2 = [H.pick([10, 15, 20]), H.pick([15, 20, 25]), H.pick([20, 30, 35])];
      var mIdx = H.ri(0, 2), p1 = H.pick([8, 10, 12]), p2 = H.pick([15, 20, 25]);
      var rev = v1[mIdx] * p1 + v2[mIdx] * p2;
      return H.mkQ(2, '図は文房具店の1月から3月までのノート（1冊 ' + p1 + ' 円）とクリアファイル（1枚 ' + p2 + ' 円）の売上です。' + cats[mIdx] + 'の2種類の文房具の売上は合わせて何円ですか？',
        rev + ' ユアン', [((v1[mIdx] + v2[mIdx]) * p1) + ' ユアン', ((v1[mIdx] + v2[mIdx]) * p2) + ' ユアン', (rev + 50) + ' ユアン'],
        cats[mIdx] + 'ノート ' + v1[mIdx] + ' 冊 × ' + p1 + ' 円 ＝ ' + (v1[mIdx] * p1) + ' 円、クリアファイル ' + v2[mIdx] + ' 枚 × ' + p2 + ' 円 ＝ ' + (v2[mIdx] * p2) + ' 円、合計 ' + rev + ' 円です（1つあたりのねだんが違うことに注意しましょう！）。',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'ノート', v1, 'フォルダー', v2, 40, 10, '数量'), trap: '2本の棒は1つあたりのねだんが違うため、先に足してからかけてはいけません' });
    },
    function () { // T18 [陷阱] 女生人數比男生多的組別共有多少個
      var cats = H.pickN(['算数クラブ', '科学クラブ', '美術クラブ', '音楽クラブ', '演劇クラブ'], 3);
      var a = H.pick([25, 30, 35]), b = H.pick([30, 35, 40]), c = H.pick([35, 40, 45]);
      var v1 = [a + 10, b - 10, c - 15], v2 = [a, b, c];
      var sumF = b + c;
      return H.mkQ(2, '下のグラフを見て、【女子の人数が男子より多い】グループはいくつありますか。また、それらのグループの女子の人数は合計何人ですか。',
        '2グループ、合計 ' + sumF + ' 人', ['1グループ、合計 ' + c + ' 人', '2グループ、合計 ' + (a + b + c) + ' 人', '3グループ、合計 ' + (a + b + c) + ' 人'],
        '女子が男子より多いのは' + cats[1] + '（' + b + '＞' + v1[1] + '）と' + cats[2] + '（' + c + '＞' + v1[2] + '）の2グループで、女子は合計 ' + b + ' ＋ ' + c + ' ＝ ' + sumF + ' 人。',
        { mode: 'mc', svg: H.SVG5.compBar(cats, '男子', v1, '女子', v2, 50, 10, '人数'), trap: '条件に合うグループだけをたす' });
    },
    function () { // T19 [高階] 複合棒形圖平均數與總和比較（列式應用題）
      var cats = ['第1四半期', '第2四半期', '第3四半期'];
      var baseA = H.pick([20, 25, 30]), dAvg = H.pick([5, 10]);
      var v1 = [baseA - 5, baseA + 10, baseA - 5]; // avg = baseA
      var v2 = [baseA + dAvg - 5, baseA + dAvg, baseA + dAvg + 5]; // avg = baseA + dAvg
      var s1 = baseA * 3, s2 = (baseA + dAvg) * 3;
      return H.mkQ(3, '（式と答え）下のグラフは、A店とB店の第1〜第3四半期の自転車の販売台数を表しています。B店の1四半期あたりの平均販売台数は、A店の平均より何台多いですか。',
        dAvg + ' 台', [(dAvg * 3) + ' 台', (dAvg * 2) + ' 台', (baseA + dAvg) + ' 台'],
        'A店の合計販売台数 ＝ ' + v1.join('＋') + ' ＝ ' + s1 + ' 台、平均 ' + baseA + ' 台；B店の合計販売台数 ＝ ' + v2.join('＋') + ' ＝ ' + s2 + ' 台、平均 ' + (baseA + dAvg) + ' 台；差 ＝ ' + dAvg + ' 台です。',
        { mode: 'word', svg: H.SVG5.compBar(cats, 'A店', v1, 'B店', v2, 50, 10, '販売台数(台)'), trap: '四半期の数 3 でわり忘れて、合計の差を答えてしまう ' + (dAvg * 3) + ' 台' });
    },
    function () { // T20 [高階] 目標差距反推（第四組需要多少人，列式應用題）
      var cats = ['P4', 'P5', 'P6'];
      var v1 = [H.pick([20, 25, 30]), H.pick([25, 30, 35]), H.pick([20, 25, 30])];
      var v2 = [H.pick([25, 30]), H.pick([35, 40]), H.pick([30, 35])];
      var s1 = v1[0] + v1[1] + v1[2], s2 = v2[0] + v2[1] + v2[2];
      var need = H.pick([25, 30, 35]), target = s1 + need;
      return H.mkQ(3, '（式と答え）下のグラフは、高学年（4〜6年）の運動会に参加する男女の人数を表しています。学校では3年生も含めて男子全員が合計 ' + target + ' 人参加する予定です。3年生の男子は何人参加しますか。（女子の人数をまちがえてたさないように気をつけましょう！）',
        need + ' 人', [Math.abs(target - s2) + ' 人', (need + 10) + ' 人', (need + 5) + ' 人'],
        '高学年の男子の合計 ＝ ' + v1.join(' ＋ ') + ' ＝ ' + s1 + ' 人；3年生の男子 ＝ ' + target + ' － ' + s1 + ' ＝ ' + need + ' 人。',
        { mode: 'word', svg: H.SVG5.compBar(cats, '男子', v1, '女子', v2, 50, 10, '人数'), trap: 'グラフにひっかけの女子のデータが含まれている' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
