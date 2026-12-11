/* 버릇 도둑 (가제) — 회색 상자 시제품 판 규칙 + 버릇 예측기
 * 화면(index.html)과 봇 시험(tests/)이 이 파일 하나를 그대로 쓴다. 그림·DOM 없음.
 *
 * 공정성 규칙(기획서 4장 A): 도깨비는 '입력 창이 열리는 순간'에 지난 기록만 보고 수를 정해 둔다(ai_commit).
 * 그 뒤에 들어오는 내 입력은 정해 둔 수를 바꾸지 못한다. 예측기 함수는 이번 수를 받지 않는다.
 */
(function (root) {
  'use strict';

  // ---- 수 ----
  var MOVES = ['slash', 'thrust', 'block', 'retreat'];
  var NONE = 'none'; // 입력 창 안에 아무것도 안 냄(멈칫)
  var NAME = { slash: '베기', thrust: '찌르기', block: '막기', retreat: '빠지기', none: '멈칫' };

  // 상성: 빠지기 > 베기 > 막기 > 찌르기 > 빠지기
  //  - 큰 베기는 빠지면 허공을 가르고 받아치기를 맞는다
  //  - 베기는 막기를 부순다
  //  - 막기는 곧은 찌르기를 튕겨 낸다
  //  - 찌르기는 긴 거리로 빠지는 상대를 쫓아 찌른다
  //  베기↔찌르기 = 서로 맞음(둘 다 1), 막기↔빠지기 = 아무 일 없음, 같은 수 = 칼이 부딪힘(없음)
  var BEATS = { retreat: 'slash', slash: 'block', block: 'thrust', thrust: 'retreat' };
  var ATTACK = { slash: true, thrust: true };

  // a 쪽과 b 쪽이 받는 피해(0/1)
  function resolve(a, b) {
    if (a === b) return { a: 0, b: 0, kind: a === NONE ? 'idle' : 'clash' };
    if (a === NONE) return { a: ATTACK[b] ? 1 : 0, b: 0, kind: ATTACK[b] ? 'freeze' : 'idle' };
    if (b === NONE) return { a: 0, b: ATTACK[a] ? 1 : 0, kind: ATTACK[a] ? 'freeze' : 'idle' };
    if (BEATS[a] === b) return { a: 0, b: 1, kind: 'win' };
    if (BEATS[b] === a) return { a: 1, b: 0, kind: 'win' };
    if (ATTACK[a] && ATTACK[b]) return { a: 1, b: 1, kind: 'trade' };
    return { a: 0, b: 0, kind: 'idle' };
  }
  // a 쪽 점수(상대 피해 − 내 피해)
  function payoff(a, b) { var r = resolve(a, b); return r.b - r.a; }

  // ---- 난수(씨앗 고정) ----
  function rng(seed) {
    var t = seed >>> 0;
    return function () {
      t += 0x6D2B79F5;
      var x = t;
      x = Math.imul(x ^ (x >>> 15), x | 1);
      x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
      return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    };
  }
  function pick(r, arr) { return arr[Math.floor(r() * arr.length) % arr.length]; }

  // ---- 버릇 예측기(기기 안 n-gram) ----
  // hist: 지난 합들 [{p: 내 수, o: 'win'|'lose'|'even'(내 쪽에서 본 결과)}]
  // 맥락 열쇠: k0(아무 때나) · k1~k3(직전 1~3수) · o(직전 결과 + 직전 수)
  function keysFor(hist) {
    var n = hist.length, keys = ['k0'];
    var seq = [];
    for (var i = n - 1; i >= 0 && seq.length < 3; i--) seq.unshift(hist[i].p);
    for (var k = 1; k <= seq.length; k++) keys.push('k' + k + ':' + seq.slice(seq.length - k).join(','));
    if (n) keys.push('o:' + hist[n - 1].o + ':' + hist[n - 1].p);
    return keys;
  }

  function HabitModel(opts) {
    opts = opts || {};
    this.decay = opts.decay == null ? 0.97 : opts.decay; // 오래된 버릇은 천천히 잊음(버릇을 바꾸면 따라감)
    this.minSupport = opts.minSupport == null ? 2 : opts.minSupport;
    this.t = {};
  }
  HabitModel.prototype.update = function (histBefore, move) {
    if (MOVES.indexOf(move) < 0) return; // 멈칫은 배우지 않음
    var keys = keysFor(histBefore);
    for (var i = 0; i < keys.length; i++) {
      var e = this.t[keys[i]] || (this.t[keys[i]] = { c: { slash: 0, thrust: 0, block: 0, retreat: 0 }, n: 0 });
      e.n = 0;
      for (var j = 0; j < 4; j++) { var m = MOVES[j]; e.c[m] *= this.decay; if (m === move) e.c[m] += 1; e.n += e.c[m]; }
    }
  };
  // 가장 믿을 만한 맥락 하나의 분포. 없으면 null(아직 관찰 중)
  HabitModel.prototype.predict = function (hist) {
    var keys = keysFor(hist), best = null;
    for (var i = 0; i < keys.length; i++) {
      var e = this.t[keys[i]];
      if (!e || e.n < this.minSupport) continue;
      var top = 0;
      for (var j = 0; j < 4; j++) top = Math.max(top, e.c[MOVES[j]]);
      var score = (top + 1) / (e.n + 4); // 표본이 적으면 깎임
      if (!best || score > best.score + 1e-9 || (Math.abs(score - best.score) <= 1e-9 && keys[i].length > best.key.length)) {
        best = { key: keys[i], score: score, e: e };
      }
    }
    if (!best) return null;
    var dist = {};
    for (var k = 0; k < 4; k++) dist[MOVES[k]] = (best.e.c[MOVES[k]] + 0.25) / (best.e.n + 1);
    var arg = MOVES.reduce(function (a, b) { return dist[b] > dist[a] ? b : a; });
    return { dist: dist, move: arg, key: best.key, conf: best.score, support: best.e.n };
  };

  // 도깨비 한 수: 지난 기록만 받는다(이번 내 수는 받지 않음)
  function decide(model, hist, eps, r) {
    var pred = model.predict(hist);
    if (!pred) return { move: pick(r, MOVES), predicted: null, explored: false, observing: true };
    if (r() < eps) return { move: pick(r, MOVES), predicted: pred.move, explored: true, observing: false };
    var best = null, bestV = -Infinity;
    var order = MOVES.slice().sort(function () { return r() - 0.5; }); // 같은 값이면 무작위
    for (var i = 0; i < 4; i++) {
      var a = order[i], v = 0;
      for (var j = 0; j < 4; j++) v += pred.dist[MOVES[j]] * payoff(a, MOVES[j]);
      if (v > bestV) { bestV = v; best = a; }
    }
    return { move: best, predicted: pred.move, explored: false, observing: false };
  }

  // ---- '훔친 버릇' 카드 ----
  var RUN = { slash: '베면', thrust: '찌르면', block: '막으면', retreat: '물러서면' };
  var THEN = { slash: '베고', thrust: '찌르고', block: '막고', retreat: '물러서고' };
  var DOES = { slash: '벤다', thrust: '찌른다', block: '막는다', retreat: '물러선다' };
  var COUNT = { 2: '두', 3: '세' };
  var OBJ = { slash: '베기를', thrust: '찌르기를', block: '막기를', retreat: '빠지기를' };

  // '훔친 버릇' 카드 문장 틀 — 맥락 id와 다음 수, 비율로 한 문장을 만든다.
  //  70% 이상 '꼭', 50~70% '자주'. 앞 수와 같은 수를 또 내면 '한 번 더'를 붙여 '베고 나면 꼭 벤다'처럼 헷갈리지 않게.
  function habitSentence(id, move, pct) {
    var sure = pct >= 0.7, adv = sure ? '꼭' : '자주';
    var parts = id.split(':'), kind = parts[0], prev = parts[1] ? parts[1].split(',') : [];
    var last = prev[prev.length - 1];
    var verb = (last === move ? '한 번 더 ' : '') + DOES[move];
    if (kind === 'k0') return sure ? '걸핏하면 ' + DOES[move] : OBJ[move] + ' 즐겨 쓴다';
    if (kind === 'k1') return THEN[last] + ' 나면 ' + adv + ' ' + verb;
    if (kind === 'k2') return THEN[prev[0]] + ' ' + RUN[last] + ' ' + adv + ' ' + verb;
    if (kind === 'run2') return COUNT[2] + ' 번 ' + RUN[last] + ' ' + adv + ' ' + verb;
    if (kind === 'run3') return COUNT[3] + ' 번 ' + RUN[last] + ' ' + adv + ' ' + verb;
    if (kind === 'lose') return '한 대 맞으면 ' + adv + ' ' + DOES[move];
    if (kind === 'win') return '한 대 맞히면 ' + adv + ' ' + DOES[move];
    return null;
  }

  // P(X >= k), X ~ 이항(n, p)
  function binomTail(n, k, p) {
    var s = 0, c = 1;
    for (var i = 0; i <= n; i++) {
      if (i > 0) c = c * (n - i + 1) / i;
      if (i >= k) s += c * Math.pow(p, i) * Math.pow(1 - p, n - i);
    }
    return s;
  }

  // 판 기록 전체에서 가장 뚜렷한 버릇 하나를 사람 말로. 비율은 실제 횟수로 센다(모델의 잊는 값과 별개).
  function stealHabit(hist, minN) {
    minN = minN || 4;
    var ctx = {}; // id -> {text, n, c:{move:count}}
    function add(id, next) {
      var e = ctx[id] || (ctx[id] = { id: id, n: 0, c: {} });
      e.n++; e.c[next] = (e.c[next] || 0) + 1;
    }
    for (var i = 1; i < hist.length; i++) {
      var next = hist[i].p;
      if (MOVES.indexOf(next) < 0) continue;
      var a = hist[i - 1].p;
      if (MOVES.indexOf(a) < 0) continue;
      add('k0', next);
      add('k1:' + a, next);
      if (hist[i - 1].o === 'lose') add('lose', next);
      if (hist[i - 1].o === 'win') add('win', next);
      if (i >= 2 && MOVES.indexOf(hist[i - 2].p) >= 0) {
        var b = hist[i - 2].p;
        if (b === a) {
          if (i >= 3 && hist[i - 3].p === a) add('run3:' + a, next);
          else add('run2:' + a, next);
        } else add('k2:' + b + ',' + a, next);
      }
    }
    var best = null;
    Object.keys(ctx).forEach(function (id) {
      var e = ctx[id];
      if (e.n < minN) return;
      var top = null;
      Object.keys(e.c).forEach(function (m) { if (!top || e.c[m] > e.c[top]) top = m; });
      var pct = e.c[top] / e.n;
      if (pct < 0.5) return;
      // 거짓 폭로 막기: 아무렇게나 낸 수(한 수 25%)로도 이 정도가 나올 확률이 1% 넘으면 버릇으로 치지 않음
      if (binomTail(e.n, e.c[top], 0.25) > 0.01) return;
      // 비율의 아래쪽 믿음 한계(윌슨, 90%)로 고름: 3/3처럼 표본이 적은 100%와 11/18 같은 큰 표본을 공정하게 견줌
      var z = 1.645, nn = e.n, ph = pct;
      var score = (ph + z * z / (2 * nn) - z * Math.sqrt(ph * (1 - ph) / nn + z * z / (4 * nn * nn))) / (1 + z * z / nn);
      // 비슷하면 더 긴 맥락(세 번 > 두 번 > 한 번 > 아무 때나)과 '수를 바꾸는' 버릇을 앞에 둠 — 폭로가 더 구체적이게
      var spec = e.id.indexOf('run3') === 0 ? 0.03 : e.id.indexOf('run2') === 0 || e.id.indexOf('k2') === 0 ? 0.02 : e.id === 'k0' ? 0 : 0.01;
      var last = e.id.split(':').pop().split(',').pop();
      if (MOVES.indexOf(last) >= 0 && last !== top) spec += 0.01;
      score += spec;
      if (!best || score > best.score) best = { score: score, ctx: e, move: top, pct: pct, k: e.c[top] };
    });
    if (!best) return null;
    var p = Math.round(best.pct * 100);
    return {
      text: habitSentence(best.ctx.id, best.move, best.pct),
      pct: p, k: best.k, n: best.ctx.n, id: best.ctx.id, move: best.move
    };
  }

  // ---- 판 진행(고정 프레임 step) ----
  var T = {
    ROUND_SEC: 30,   // 한 판 30초
    HP: 5,           // 다섯 대 맞으면 짐
    CUE: 0.45,       // '합' 신호
    WINDOW: 1.0,     // 입력 창(이 안에 한 번만 낼 수 있음)
    REVEAL: 0.65,    // 결과 보여 주기
    HITSTOP: 0.08,   // 맞힘 멈칫(GAME_FEEL 히트스톱)
    ROUNDS: 3        // 한 묶음 3판
  };

  function Match(opts) {
    opts = opts || {};
    this.eps = opts.eps == null ? 0.2 : opts.eps;
    this.r = rng(opts.seed == null ? 1 : opts.seed);
    this.model = new HabitModel(opts.model);
    this.rounds = opts.rounds || T.ROUNDS;
    this.hist = [];        // 묶음 전체 기록(판이 바뀌어도 이어서 배움)
    this.events = [];      // 공정성 시험용 순서 기록
    this.results = [];     // 판마다 결과
    this.round = 0;
    this.phase = 'ready';
    this.clock = 0;
  }
  Match.prototype.log = function (type, extra) {
    var e = { type: type, t: Math.round(this.clock * 1000) / 1000, x: this.ex };
    if (extra) for (var k in extra) e[k] = extra[k];
    this.events.push(e);
  };
  Match.prototype.startRound = function () {
    this.round++;
    this.hp = { p: T.HP, a: T.HP };
    this.timeLeft = T.ROUND_SEC;
    this.stats = { ex: 0, aiRead: 0, aiReadable: 0, explored: 0, observing: 0, pWin: 0, aWin: 0 };
    this.roundHistStart = this.hist.length;
    this.ex = 0;
    this.setPhase('cue');
  };
  Match.prototype.setPhase = function (ph) {
    this.phase = ph;
    this.pt = 0;
    if (ph === 'window') {
      this.ex++;
      this.pMove = null;
      this.ai = decide(this.model, this.hist, this.eps, this.r); // 지난 기록만으로 정해 둠
      this.log('ai_commit');
    }
  };
  // 사람·봇 모두 이 함수로만 수를 낸다
  Match.prototype.input = function (move) {
    if (this.phase !== 'window' || this.pMove !== null || MOVES.indexOf(move) < 0) return false;
    this.pMove = move;
    this.log('player_input', { move: move });
    this.settle();
    return true;
  };
  Match.prototype.settle = function () {
    var p = this.pMove || NONE, a = this.ai.move;
    var res = resolve(p, a);
    this.hp.p -= res.a; this.hp.a -= res.b;
    var o = res.b > res.a ? 'win' : res.a > res.b ? 'lose' : 'even';
    var before = this.hist.slice();
    if (p !== NONE) this.model.update(before, p);
    this.hist.push({ p: p, o: o });
    var s = this.stats;
    s.ex++;
    if (res.b) s.pWin++;
    if (res.a) s.aWin++;
    if (this.ai.observing) s.observing++;
    if (this.ai.explored) s.explored++;
    var read = !!(this.ai.predicted && this.ai.predicted === p);
    if (this.ai.predicted && p !== NONE) { s.aiReadable++; if (read) s.aiRead++; }
    this.last = { p: p, a: a, res: res, o: o, read: read, explored: this.ai.explored, observing: this.ai.observing };
    this.log('settle', { p: p, a: a, kind: res.kind });
    this.setPhase('reveal');
    this.revealLen = T.REVEAL + (res.a || res.b ? T.HITSTOP : 0);
  };
  Match.prototype.endRound = function () {
    var w = this.hp.a < this.hp.p ? 'player' : this.hp.p < this.hp.a ? 'ai' : 'draw';
    var card = stealHabit(this.hist);
    var r = { round: this.round, winner: w, hp: { p: this.hp.p, a: this.hp.a }, time: T.ROUND_SEC - this.timeLeft,
      stats: this.stats, card: card };
    this.results.push(r);
    this.log('round_end', { winner: w });
    this.phase = this.round >= this.rounds ? 'matchEnd' : 'roundEnd';
    return r;
  };
  Match.prototype.nextRound = function () { if (this.phase === 'roundEnd') this.startRound(); };
  Match.prototype.step = function (dt) {
    if (this.phase === 'ready' || this.phase === 'roundEnd' || this.phase === 'matchEnd') return;
    this.clock += dt; this.pt += dt;
    this.timeLeft = Math.max(0, this.timeLeft - dt);
    if (this.phase === 'cue' && this.pt >= T.CUE) this.setPhase('window');
    else if (this.phase === 'window' && this.pt >= T.WINDOW) this.settle(); // 멈칫
    else if (this.phase === 'reveal' && this.pt >= this.revealLen) {
      if (this.hp.p <= 0 || this.hp.a <= 0 || this.timeLeft <= 0) this.endRound();
      else this.setPhase('cue');
    }
  };

  var api = { MOVES: MOVES, NONE: NONE, NAME: NAME, BEATS: BEATS, T: T, resolve: resolve, payoff: payoff, rng: rng,
    keysFor: keysFor, HabitModel: HabitModel, decide: decide, stealHabit: stealHabit, habitSentence: habitSentence, Match: Match };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.HabitThief = api;
})(typeof self !== 'undefined' ? self : this);
