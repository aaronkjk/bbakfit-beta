/* 계산(화면과 따로 떼어 낸 순수 함수). 앱(app.js)과 시험(tests/rules.js)이 같이 쓴다.
   - 장비마다 한 칸(바닥 규칙 2), 이중 점진(3), 시작 무게 찾기(c6), 돌아온 날 가볍게(10), 셋 중 둘(c8), 한 칸 올라가기 조건(c2), kg·lb 바꾸기(16).
   - 3판: 4주 챌린지(c16), 식단 추천(c14·c17)을 더하고 원판 계산과 스미스 머신을 뺐다.
   - 4판: 보조 무게 기구(eq 'assist', 어시스티드 풀업)는 거꾸로: 다 채우면 보조를 줄이고(inv), 쉬다 오면 보조를 늘린다.
   - 7판(2026-11-22 대표님 "무게 선택 단위도 1kg 단위로"): 무게 −/+는 모든 장비 1kg(lb면 1lb). 장비마다 다르던 '한 칸'(원판·덤벨·기구 핀)과
     '이 기구 핀 1칸'을 없앴다. 다음 무게는 지금 무게의 몇 %(ACSM 2009: 목표보다 1~2개 더 하면 2~10% 올림)를 1kg 단위로 반올림해 바꾸고, 적어도 1kg.
     목표 넷(근육 키우기·체지방 줄이기·힘 키우기·건강·체력)마다 반복·세트·쉬기·남기기·올리는 규칙이 다르다(goalPlan, data.js GOALS).
   - 8판(2026-11-23): PR(개인 최고 기록) — 가장 무거운 무게와 추정 1RM(Epley, 10회 이하 세트), 지나치게 큰 값 확인(prBest, prCheck).
     같은 날 대표님 "55.5kg일 수도 있잖아, 100그램 단위가 나을 듯": 무게는 0.1kg(0.1lb)까지 저장·표시(round1), 숫자를 눌러 직접 입력(parseW),
     −/+는 한 번에 0.5kg(lb는 1lb), 추천·다음 무게는 0.5kg 단위로 반올림(헬스장 작은 원판). 올리는 폭은 7판처럼 적어도 1kg. 사람이 고친 값(55.3)은 그대로 이어 감.
   - 10판(2026-11-23 대표님 "실제 헬스장 기준으로 머신 5kg, 덤벨 2kg, 바벨 2.5kg"): −/+ 한 번과 추천 무게의 칸을 장비마다 다시 나눔(UNIT.eq).
     머신·보조 무게 머신 5kg(10lb, 기구 핀 한 칸), 덤벨 2kg(5lb), 바벨 2.5kg(5lb, 양쪽 1.25kg 원판), 맨몸에 안는 원판 2.5kg(5lb).
     올리고 내리는 폭은 그 장비 한 칸 이상(머신 40kg의 5%는 2kg이지만 핀이 5kg씩이라 5kg). 직접 입력은 그대로 0.1 단위.
   - 13판(2026-11-24 대표님 "주 1~7회 자유 선택, 최신 메타분석으로"): 세트 수는 주간 세트로 맞춘다(setsFor). 목표마다 '동작 줄(부위)당 주간 세트' wk를
     주 운동 횟수로 나눠 한 번에 2~cap세트(Schoenfeld 2019: 주간 양이 같으면 주 몇 번으로 나눠도 근육 증가가 비슷). 주 3회는 12판까지와 같은 숫자.
     스트렝스는 처음 하는 사람(exp 0)만 8~12회·쉬기 2분(repsNovice·restNovice), 해 본 사람은 4~6회·쉬기 3분(NSCA: 6회 이하, 2~5분). succOf는 주 1회도 1번.
   - 숫자 기본값은 임시 기준이다(data.js RULES와 README '임시 기준 목록'). */
(function (root, factory) {
  const R = factory();
  if (typeof module === 'object' && module.exports) module.exports = R; else root.GymRules = R;
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
const rnd = (n) => Math.round(n * 100) / 100;
const sum = (a) => a.reduce((x, y) => x + y, 0);

/* 단위마다 값. step: 무게 −/+ 한 번이자 추천 무게를 맞추는 칸(8판: 0.5kg·1lb), minJump: 올리고 내리는 폭의 최소(7판처럼 1kg·1lb),
   plate: 맨몸 동작에서 처음 안는 원판 1장, bars: 봉 무게(14판: 20·15·10kg ↔ 45·35·20lb, 단위를 바꾸면 같은 순번끼리. 10kg은 22.05lb라 5lb 칸에서 가장 가까운 20lb). 직접 입력은 0.1 단위(W_DEC), 최대 999.9(W_MAX) */
const UNIT = {
  kg: { bars: [20, 15, 10], step: 0.5, minJump: 1, plate: 5, factor: 1, eq: { machine: 5, assist: 5, db1: 2, db2: 2, dbarm: 2, bar: 2.5, body: 2.5 } },
  lb: { bars: [45, 35, 20], step: 1, minJump: 1, plate: 10, factor: 2.20462, eq: { machine: 10, assist: 10, db1: 5, db2: 5, dbarm: 5, bar: 5, body: 5 } }
};
const W_MAX = 999.9;
const round1 = (n) => Math.round(n * 10) / 10;   // 무게 저장·표시: 소수 한 자리(0.1kg·0.1lb)

/* 무게 −/+ 한 번 = 장비 한 칸(10판: 머신 5kg·덤벨 2kg·바벨 2.5kg, lb는 10·5·5). 모르는 장비는 0.5kg(1lb) */
function stepOf(eq, prefs) { const U = UNIT[(prefs && prefs.unit) || 'kg']; return (U.eq && U.eq[eq]) || U.step; }
/* 가장 가벼운 무게: 바벨은 빈 봉, 맨몸·보조 무게 기구는 0, 나머지는 한 칸(머신 5kg, 덤벨 2kg) */
function minW(eq, prefs) {
  if (eq === 'bar') return prefs.bar;
  if (eq === 'body' || eq === 'assist') return 0;
  return stepOf(eq, prefs);
}
/* 추천 무게를 그 장비 한 칸 단위로 맞춤. 가장 가벼운 무게 아래로는 안 내려감 */
function snap(w, eq, prefs) {
  const st = stepOf(eq, prefs);
  return Math.max(minW(eq, prefs), rnd(Math.round(w / st) * st));
}
/* 무게를 pct%만큼 바꿀 때의 폭: 그 장비 한 칸 단위로 반올림, 적어도 한 칸(10판). 맨몸(0kg)에서 처음 올릴 땐 원판 1장(5kg·10lb) */
function jump(w, pct, eq, prefs) {
  const U = UNIT[(prefs && prefs.unit) || 'kg'], st = stepOf(eq, prefs);
  if (eq === 'body' && !w) return U.plate;
  return rnd(Math.max(U.minJump, st, Math.round((w * pct) / 100 / st) * st));
}
/* 무겁게(어렵게)·가볍게(쉽게). 보조 무게 기구(inv)는 보조를 줄이는 게 무겁게 */
function heavier(w, pct, eq, prefs, inv) {
  if (inv) return Math.max(0, rnd(w - jump(w, pct, eq, prefs)));
  return snap(w + jump(w, pct, eq, prefs), eq, prefs);
}
function lighterBy(w, pct, eq, prefs, inv) {
  if (inv) return rnd(w + jump(w, pct, eq, prefs));
  if (eq === 'body' && w <= UNIT[(prefs && prefs.unit) || 'kg'].plate) return 0;   // 원판 1장 이하면 맨몸으로
  return snap(w - jump(w, pct, eq, prefs), eq, prefs);
}

/* 목표마다 그 동작의 계획(7판). m: 동작(data.js MOVES), g: 목표(data.js GOALS의 값), week: 몇 주 차, exp: 운동 경험(0 처음, 1 6개월쯤, 2 1년 넘게)
   - 반복: 목표에 reps가 없으면 동작마다 정한 lo~hi(근육 키우기 = 6판까지의 규칙 그대로). 맨몸 동작은 언제나 동작마다.
     있으면 여러 관절 동작(main)과 한 관절 동작(one: 펙덱·레그 익스텐션 같은 것)으로 나눔
   - 쉬기: 목표에 rest가 없으면 동작마다. 있으면 바벨(bar)·여러 관절(main)·한 관절과 맨몸(one)
   - 세트: [처음 2주, 그 뒤]. 운동이 처음인 사람만 처음 2주를 적게
   - 남기기 rir [적게, 많이], 올리기 up {need: 상한을 몇 번 연속 채우면, pct: 몇 % 올림}, 찾기 세트 반복 find */
/* 13판: 한 번에 하는 세트 = 주간 세트(wk) ÷ 주 운동 횟수를 반올림, 2~cap 안으로. 운동이 처음인 사람의 처음 2주는 하나 적게(적어도 2).
   주 3회면 근비대 3세트(처음 2주 2세트)·하이브리드 2세트로 12판까지와 같다 */
function setsFor(g, perWeek, week, exp) {
  const pw = Math.max(1, Math.min(7, Math.round(perWeek) || 3));
  let n = Math.max(2, Math.min(g.cap || 4, Math.round((g.wk || 10) / pw)));
  if ((week || 99) <= 2 && !exp) n = Math.max(2, n - 1);
  return n;
}
function goalPlan(m, g, week, exp, perWeek) {
  const one = m.eq === 'body' || m.one || m.fam === 'iso';
  const R = !exp && g.repsNovice ? g.repsNovice : g.reps, T = !exp && g.restNovice ? g.restNovice : g.rest;   // 13판: 스트렝스는 처음 하는 사람만 8~12회
  const reps = !R || m.eq === 'body' ? [m.lo, m.hi] : (m.one || m.fam === 'iso') ? R.one : R.main;
  const rest = !T ? m.rest : m.eq === 'bar' ? T.bar : one ? T.one : T.main;
  const sets = setsFor(g, perWeek, week, exp);
  const find = Math.min(reps[1], Math.max(reps[0], g.find));   // 찾기 세트 반복은 그 동작의 범위 안으로
  return { lo: reps[0], hi: reps[1], rest, sets, rir: g.rir, need: g.up.need, pct: g.up.pct, find, inv: !!m.inv };
}

/* 이중 점진. m: {lo, hi, inv} / it: {kg, sets:[{reps, done, rir}], manual} / st: 동작 기록(바뀜)
   P: { need(상한을 몇 번 연속), pct(올리고 내리는 %), eq, prefs } (7판: 예전의 '한 칸' 대신)
   - 모든 세트 상한을 need번 연속 채우면 pct% 올림, 평균이 하한 아래 2번 연속이면 pct% 내림
   - 마지막 세트에 '4개 이상 남음'을 고르고 모든 세트가 하한 이상이면 바로 올림(easy, 7판)
   - 직접 바꾼 날(manual)은 그 무게를 이어 감. 쉬는 시간에 '4개 이상'을 골라 앱이 올린 날(manual 'rir')도 그 무게를 이어 감
   - 14.2판(하루 두 번): 'N번 연속'은 날짜로 센다. 같은 날 두 번째 기록부터는 그날 첫 기록 전 값(st.base)에서 다시 세서 하루는 한 번(그날 마지막 기록 기준).
     그날 앞선 기록이 이미 무게를 바꿨으면(올림·내림) 같은 날 뒤 기록은 연속 수도 무게도 바꾸지 않음(하루에 두 번 오르지 않게). day가 숫자가 아니면 예전처럼 매번 셈
   돌려주는 값: {type: up|down|same, kg, why: [이유 키, 값]} — 이유 글은 i18n의 why.<키> */
function progress(m, it, st, P, day) {
  const done = it.sets.filter((s) => s.done);
  if (!done.length || it.kg == null) return null;
  const need = P.need || 2, pct = P.pct || 5;
  const planned = it.sets.length, reps = done.map((s) => s.reps);
  const full = done.length === planned, top = full && !it.manual && reps.every((r) => r >= m.hi);
  const easy = full && !it.manual && !top && done[done.length - 1].rir >= 4 && reps.every((r) => r >= m.lo);
  const avg = rnd(sum(reps) / reps.length), low = !it.manual && avg < m.lo;
  const again = Number.isFinite(day) && st.base && st.base.day === day;   // 같은 날 두 번째 기록부터
  if (!again) st.base = { day, top: st.top || 0, low: st.low || 0, tops: st.tops || 0, moved: false };
  const b = st.base;
  st.log = st.log || [];
  st.log.push({ day, kg: it.kg, reps });
  st.last = { kg: it.kg, reps: it.sets.map((s) => (s.done ? s.reps : null)) };
  if (again && b.moved && !it.manual) {   // 그날 앞선 기록이 이미 무게를 바꿈: 이번 기록은 세지 않고 그 무게 그대로(운동 끝 화면 '무게 유지')
    st.kg = it.kg;
    return { type: 'same', kg: it.kg, why: ['today', {}], day };
  }
  st.top = top ? b.top + 1 : 0;
  st.low = low ? b.low + 1 : 0;
  st.tops = b.tops + (top ? 1 : 0);
  let r;
  const up = heavier(it.kg, pct, P.eq, P.prefs, m.inv), down = lighterBy(it.kg, pct, P.eq, P.prefs, m.inv);
  if (it.manual === 'rir') { st.kg = it.kg; st.justUp = false; r = { type: 'up', kg: it.kg, why: ['rirUp', {}] }; }   // 쉬는 시간에 이미 올린 무게(운동 끝 화면에 '올림'으로)
  else if (it.manual) { st.kg = it.kg; st.justUp = false; r = { type: 'same', kg: it.kg, why: ['manual', {}] }; }
  else if ((st.top >= need || easy) && up !== it.kg) {
    r = { type: 'up', kg: up, why: easy ? ['easy', {}] : [need > 1 ? 'up' : 'up1', { hi: m.hi, n: need }] };
    st.kg = up; st.top = 0; st.top2 = true; st.justUp = true;   // top2: 상한을 채워 올라간 적이 있음(단계 올라가기 조건)
  } else if (st.low >= 2 && down !== it.kg) {
    r = { type: 'down', kg: down, why: ['down', { lo: m.lo }] };
    st.kg = down; st.low = 0; st.justUp = false;
  } else {
    st.kg = it.kg; st.justUp = false;
    let why;
    if (!full) why = ['partial', { n: done.length }];
    else if (top) why = ['top1', { hi: m.hi }];
    else if (low) why = ['low1', { avg, lo: m.lo }];
    else why = [need > 1 ? 'range' : 'range1', { lo: m.lo, hi: m.hi }];
    r = { type: 'same', kg: it.kg, why };
  }
  r.day = day;
  st.note = r;
  if (r.type !== 'same') b.moved = true;
  return r;
}

/* 시작 무게 찾기(샘플 규칙): 남은 개수 v(0, 1, 2(2~3개), 4(4개 이상))로 찾기 세트를 끝낸다. F: { eq, prefs, inv }
   4개 이상 → 20% 올려 한 번 더(최대 세 번, 세 번째면 10% 올려 끝), 2~3개나 1개 → 그 무게, 0개 → 10% 내림. 모두 1kg 단위 */
const FIND = { again: 20, last: 10, heavy: 10 };
function findNext(kg, v, tries, F) {
  if (v >= 4 && tries < 3) {
    const w = heavier(kg, FIND.again, F.eq, F.prefs, F.inv);
    if (w !== kg) return { again: true, kg: w };
  }
  let w = kg;
  if (v === 0) w = lighterBy(kg, FIND.heavy, F.eq, F.prefs, F.inv);
  if (v >= 4) w = heavier(kg, FIND.last, F.eq, F.prefs, F.inv);
  return { again: false, kg: w, why: v === 0 ? 'heavy' : v >= 4 ? 'light' : 'ok' };
}

/* 쉬는 시간에 '4개 이상'을 고르면 다음 세트를 미리 올려 둔다(7판, 대표님 "1~2개 더 들면 못 들겠다 느끼는 무게로").
   ACSM 2009: 목표보다 1~2개 더 할 수 있으면 2~10% 올림 → 5%(1kg 단위, 적어도 1kg) */
const RIR_UP = 5;
const rirUp = (kg, eq, prefs, inv) => heavier(kg, RIR_UP, eq, prefs, inv);

/* 돌아온 날(샘플 규칙): 8~13일 쉬면 10%, 14일 넘게 쉬면 20% 가볍게(7판: '한 칸' 대신 %) */
const returnSteps = (gap) => (gap >= 14 ? 2 : gap >= 8 ? 1 : 0);
const RETURN_PCT = 10;
const lighter = (kg, steps, eq, prefs, inv) => (steps ? lighterBy(kg, steps * RETURN_PCT, eq, prefs, inv) : kg);

/* 셋 중 둘(샘플 규칙): 목표 3번 이상이면 한 번 적게(3 → 2, 7 → 6), 1·2번이면 그대로(13판: 주 1회도 1번) */
const succOf = (t) => (t <= 2 ? Math.max(1, t) : t - 1);

/* 한 칸 올라가기(샘플 규칙). rule: {n, need:'top1'|'top2'}, n: 그 칸에서 한 횟수, st: 대표 동작 기록
   top2 = 상한을 채워 무게를 올린 적이 있음. upNeed: 목표마다 상한을 몇 번 연속 채우면 올리는지(7판, 힘 키우기는 1번) */
function canPromote(rule, n, st, upNeed) {
  const k = rule.need === 'top1' ? 1 : (upNeed || 2);
  const left = Math.max(0, rule.n - n);
  const topLeft = rule.need === 'top1' ? (st && st.tops > 0 ? 0 : 1) : (st && st.top2 ? 0 : Math.max(0, k - ((st && st.top) || 0)));
  const frac = 0.5 * Math.min(1, n / rule.n) + 0.5 * (1 - topLeft / k);
  return { ok: left === 0 && topLeft === 0, left, topLeft, frac };
}

/* kg ↔ lb: 숫자를 바꾼 뒤 그 장비 한 칸에 맞춘다 */
function convert(w, from, to) {
  if (from === to || !w) return w;
  return from === 'kg' ? w * UNIT.lb.factor : w / UNIT.lb.factor;
}
function barFor(unit, idx) { return UNIT[unit].bars[idx] != null ? UNIT[unit].bars[idx] : UNIT[unit].bars[0]; }
/* 단위를 바꿀 때 앞으로 들 무게(추천·남은 세트): 새 단위의 한 칸(0.5kg·1lb)에 맞춤. 빈 봉(20kg ↔ 45lb, 15kg ↔ 35lb)은 봉끼리 바꿈(8판) */
function convW(w, from, to, eq, prefs) {
  if (!w || from === to) return w;
  if (eq === 'bar') { const i = UNIT[from].bars.indexOf(w); if (i >= 0) return UNIT[to].bars[i]; }
  return snap(convert(w, from, to), eq, prefs);
}
/* 직접 입력한 무게 읽기(8판). 쉼표·마침표 둘 다(한국·일본·대만 키보드), 전각 숫자·전각 쉼표/마침표도 받음. 소수는 한 자리까지("55.50"은 됨).
   돌려주는 값: { ok: true, v } 또는 { err: 'bad'(숫자가 아님) | 'dec'(소수 두 자리 이상) | 'min'(min 아래·음수) | 'max'(max 위) } */
function parseW(text, min, max) {
  let s = String(text == null ? '' : text).trim()
    .replace(/[\uFF10-\uFF19]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0))
    .replace(/\uFF0C/g, ',').replace(/\uFF0E/g, '.').replace(/\s+/g, '');
  // '1,000'\uCC98\uB7FC \uC27C\uD45C \uB4A4\uAC00 \uAF2D \uC138 \uC790\uB9AC\uBA74 \uCC9C \uB2E8\uC704 \uC27C\uD45C(\u2192 1000, \uCD5C\uB300 \uB118\uC74C \uC54C\uB9BC). \uADF8 \uBC16\uC758 \uC27C\uD45C\uB294 \uC18C\uC218\uC810('55,5' \u2192 55.5)
  if (/^\d{1,3}(,\d{3})+(\.\d*)?$/.test(s)) s = s.replace(/,/g, '');
  s = s.replace(/,/g, '.');
  if (/^[-\u2212\uFF0D]/.test(s)) return { err: 'min' };
  if (!/^\d*\.?\d*$/.test(s) || !/\d/.test(s)) return { err: 'bad' };
  const frac = s.includes('.') ? s.split('.')[1] : '';
  if (frac.length > 2 || (frac.length === 2 && frac[1] !== '0')) return { err: 'dec' };
  const v = round1(parseFloat(s));
  if (!Number.isFinite(v)) return { err: 'bad' };
  if (v > (max != null ? max : W_MAX) + 1e-9) return { err: 'max' };
  if (v < (min || 0) - 1e-9) return { err: 'min' };
  return { ok: true, v };
}

/* 걸리는 시간 어림(샘플): 세트당 40초 + 쉬는 시간, 바벨은 안전바·몸풀기 90초, 동작 사이 1분, 시작 전후 4분.
   7판: 세트 수가 목표마다 달라서 동작마다 sets를 줄 수 있다(없으면 둘째 인자) */
function estMin(list, sets) {
  let sec = 240;
  for (const x of list) sec += ((x.sets || sets) + (x.find ? 1 : 0)) * (40 + x.rest) + (x.bar ? 90 : 0) + 60;
  return Math.max(10, Math.round(sec / 300) * 5);
}

/* 4주 챌린지(c16). counts[wi] = 그 주 운동 횟수. start 주부터 지금 주까지 min번 이상인 주를 goal번까지 센다.
   빠진 주는 세지 않을 뿐 0으로 돌리지 않는다. 돌려주는 값: filled(채운 주), done(다 채움), doneWi(다 채운 주), thisWeek, need(이번 주 몇 번 더), weekOk */
function chal(counts, start, cur, goal, min) {
  const c = (wi) => counts[wi] || 0;
  let filled = 0, doneWi = null;
  for (let wi = start; wi <= cur; wi++) if (c(wi) >= min) { filled++; if (filled >= goal) { doneWi = wi; break; } }
  const thisWeek = cur >= start ? c(cur) : 0;
  return { filled: Math.min(goal, filled), done: doneWi != null, doneWi, thisWeek, need: Math.max(0, min - thisWeek), weekOk: thisWeek >= min };
}

/* 식단 추천(c14·c17). b: {sex:'m'|'f', age, h(cm), w(kg), act:0|1|2, goal:'gain'|'lose'|'keep'}, D: data.js DIET
   기초대사량 = 미플린-세인트 지오 식(남 10W + 6.25H − 5A + 5, 여 … − 161) → × 활동량(PAL) → 목적에 따라 더하거나 뺌(살 빼기는 하한 아래로 안 내림)
   단백질 = 몸무게 × g/kg(칼로리의 35% 이하), 지방 = 칼로리 25%, 탄수화물 = 나머지. 칼로리는 10kcal 단위, g은 1g 단위로 반올림.
   돌려주는 값: { err } 또는 { bmr, tdee, kcal, prot, fat, carb, floored } */
/* 11판(2026-11-23 대표님 "체중, 골격근량, 체지방량, 기초대사량 입력 → 일일 칼로리·탄단지"): 기초대사량을 고르는 차례
   ① 인바디 결과지의 기초대사량(b.bmrIn, 800~4000kcal) ② 체지방량(b.fatKg)이 있으면 제지방량 = 체중 − 체지방량, Cunningham 1980: 500 + 22 × 제지방량
   ③ 둘 다 없으면 미플린-세인트 지오(성별·나이·키 필요). 골격근량은 기록·표시용(계산에는 체지방량이 더 직접적). 나머지(활동량·목적·단백질·지방)는 그대로 */
function diet(b, D) {
  if (!b || !['gain', 'lose', 'keep'].includes(b.goal)) return { err: 'need' };
  const w = +b.w;
  if (!Number.isFinite(w) || !w) return { err: 'need' };
  if (w < D.W[0] || w > D.W[1]) return { err: 'w' };
  const bmrIn = +b.bmrIn, fatKg = +b.fatKg;
  let bmr, how;
  if (Number.isFinite(bmrIn) && bmrIn) {
    if (bmrIn < D.BMR[0] || bmrIn > D.BMR[1]) return { err: 'bmr' };
    bmr = bmrIn; how = 'inbody';
  } else if (Number.isFinite(fatKg) && fatKg) {
    if (fatKg <= 0 || fatKg >= w * 0.7) return { err: 'fat' };
    bmr = 500 + 22 * (w - fatKg); how = 'ffm';
  } else {
    if (!['m', 'f'].includes(b.sex)) return { err: 'need' };
    const age = +b.age, h = +b.h;
    if (![age, h].every(Number.isFinite) || !age || !h) return { err: 'need' };
    if (age < D.AGE[0] || age > D.AGE[1]) return { err: 'age' };
    if (h < D.H[0] || h > D.H[1]) return { err: 'h' };
    bmr = 10 * w + 6.25 * h - 5 * age + (b.sex === 'm' ? 5 : -161); how = 'mifflin';
  }
  const act = D.PAL[b.act] != null ? b.act : 0;
  const tdee = bmr * D.PAL[act];
  let kcal = tdee + D.GOAL[b.goal], floored = false;
  if (b.goal === 'lose') { const fl = D.FLOOR[b.sex] || D.FLOOR.f; if (kcal < fl) { kcal = Math.min(tdee, fl); floored = true; } }
  kcal = Math.round(kcal / 10) * 10;
  const prot = Math.round(Math.min(w * D.PROT[b.goal], (kcal * D.PROT_MAX) / 4));
  const fat = Math.round((kcal * D.FAT) / 9);
  const carb = Math.max(0, Math.round((kcal - prot * 4 - fat * 9) / 4));
  return { bmr: Math.round(bmr), tdee: Math.round(tdee), kcal, prot, fat, carb, floored, pal: D.PAL[act], how };
}
/* 단백질 p그램을 음식 하나로만 먹을 때의 양. f: {p(100g당), g(한 개 무게, 0이면 그램)} → { n, unit:'g'|'pc' } */
function foodAmount(p, f) {
  if (!p || !f || !f.p) return { n: 0, unit: f && f.g ? 'pc' : 'g' };
  const grams = (p / f.p) * 100;
  if (!f.g) return { n: Math.round(grams / 10) * 10, unit: 'g' };
  const n = grams / f.g;
  return { n: n < 10 ? Math.round(n * 10) / 10 : Math.round(n), unit: 'pc' };
}

/* PR(개인 최고 기록, 8판 2026-11-23 대표님 "무게 PR 측정하는 거 넣어서 갱신하면 축하 문구"). 동작마다 두 가지:
   ① 가장 무거운 무게(같은 무게면 횟수가 많은 쪽, 그다음 먼저 한 날) ② 추정 1RM = Epley w × (1 + r/30), 10회 이하 세트만(1회는 그 무게 그대로).
   근거: Reynolds 외 2006(PMID 16937972, 1RM 추정 식에는 10회 넘는 세트를 쓰지 말 것), Mayhew 외 2008(PMID 18714230, 10회 미만일 때 더 정확).
   - 진짜 1RM을 들어 보는 시험은 넣지 않는다(초보 앱). 세트 기록에서 추정만 한다. 우리 세트는 1~3개 남기고 멈추니 실제 1RM보다 조금 낮게 나온다(자기 기록끼리 견주는 데 씀).
   - 찾기 세트·안 한 세트는 부르는 쪽(app.js)에서 빼고 넘긴다. 같은 동작 id = 같은 기구(머신·덤벨·바벨은 서로 다른 동작이라 따로 셈).
   - 보조 무게 기구(eq 'assist', inv)는 무게가 적을수록 어려워 같은 잣대로 셀 수 없어 PR을 세지 않는다.
   - 맨몸(eq 'body'): 원판을 안은 세트만 무게로 세고, 추정 1RM은 몸무게를 몰라 세지 않는다.
   - 무게는 지금 단위(kg/lb) 그대로. 단위를 바꾸면 기록(app.js setUnit)이 같이 바뀌므로 PR도 새 단위로 맞는다.
   - 지나치게 큰 값(ODD: 지난 최고의 1.5배 넘음, 그리고 원판 1장(5kg·10lb) 넘게 차이)은 축하 전에 '맞아요?'를 묻는다(임시 기준). */
/* 1.1 1RM 추천(ROADMAP ③): Epley(1RM = 무게 × (1 + 횟수/30))를 거꾸로 — 그 횟수를 한계까지 할 무게 = 1RM ÷ (1 + 횟수/30).
   5% 단위로 맞추고 65~85% 안(90% 위 1~3회는 1RM 측정 영역이라 앱이 권하지 않음). reps는 부르는 쪽이 '목표 상한 + 남길 개수(적게)'로 넘겨
   목표 범위를 여유를 남기고 채울 무게가 됨(근비대 8~12회·1~3개 → 13회 → 70%, 스트렝스 4~6회·2~3개 → 8회 → 80%) */
const RM_LO = 0.65, RM_HI = 0.85;
function rmPct(reps) { const p = 1 / (1 + Math.max(1, reps) / 30); return Math.min(RM_HI, Math.max(RM_LO, Math.round(p * 20) / 20)); }
function rmKg(one, ratio, reps, eq, prefs) { if (!(one > 0) || !(ratio > 0)) return null; const p = rmPct(reps); return { kg: Math.min(W_MAX, snap(one * ratio * p, eq, prefs)), p: Math.round(p * 100) }; }

const PR = { MAX_REPS: 10, ODD: 1.5 };
const PR_EPS = 1e-9;
const prOff = (eq, inv) => !!inv || eq === 'assist';
function e1rm(w, r) {
  if (!(w > 0) || !(r >= 1) || r > PR.MAX_REPS) return null;
  return r === 1 ? w : w * (1 + r / 30);
}
/* entries: [{ w, r, day }] → { top: { w, r, day } | null, e1: { v, w, r, day } | null } */
function prBest(entries, eq, inv) {
  const out = { top: null, e1: null };
  if (prOff(eq, inv)) return out;
  for (const x of entries || []) {
    if (!x || !(x.w > 0) || !(x.r >= 1)) continue;   // 맨몸 0kg(원판 없이)과 빈 값은 세지 않는다
    const t = out.top;
    if (!t || x.w > t.w + PR_EPS || (Math.abs(x.w - t.w) <= PR_EPS && x.r > t.r)) out.top = { w: x.w, r: x.r, day: x.day };
    const v = eq === 'body' ? null : e1rm(x.w, x.r);
    if (v != null && (!out.e1 || v > out.e1.v + PR_EPS)) out.e1 = { v, w: x.w, r: x.r, day: x.day };
  }
  return out;
}
/* 세트 하나 견주기. prev = prBest(지난 기록 + 오늘 앞선 세트), set = { w, r }
   o: { first: 지난 운동에 이 동작 기록이 없음(축하하지 않고 기준만 잡음), ref: 오늘 시작 무게(처음일 때 '맞아요?' 기준), unit }
   돌려주는 값: null(세지 않는 동작·세트) 또는 { w: 무게 PR, e: 추정 1RM PR, v: 이 세트 추정 1RM, odd: 지나치게 큼, first } */
function prCheck(prev, set, eq, inv, o = {}) {
  if (prOff(eq, inv) || !set || !(set.w > 0) || !(set.r >= 1)) return null;
  const v = eq === 'body' ? null : e1rm(set.w, set.r);
  // 지나치게 큼: (무게 또는 추정 1RM이 1.5배 넘음) 그리고 실제 무게 차이가 원판 1장(5kg·10lb) 이상. 작은 덤벨(2 → 4kg)은 묻지 않는다
  const floor = UNIT[o.unit || 'kg'].plate;
  const over = (a, b) => b > 0 && a > b * PR.ODD + PR_EPS;
  if (o.first || !prev || !prev.top) {
    const ref = o.ref > 0 ? o.ref : 0;
    return { first: true, w: false, e: false, v, odd: !!ref && over(set.w, ref) && set.w - ref >= floor - PR_EPS };
  }
  const w = set.w > prev.top.w + PR_EPS;
  const e = v != null && !!prev.e1 && v > prev.e1.v + PR_EPS;
  const odd = (w || e) && set.w - prev.top.w >= floor - PR_EPS && (over(set.w, prev.top.w) || (v != null && !!prev.e1 && over(v, prev.e1.v)));
  return { first: false, w, e, v, odd };
}

return { UNIT, stepOf, minW, snap, jump, heavier, lighterBy, setsFor, goalPlan, progress, FIND, findNext, RIR_UP, rirUp, returnSteps, RETURN_PCT, lighter, succOf, canPromote, convert, barFor, estMin, chal, diet, foodAmount, rnd,
  PR, e1rm, prBest, prCheck, W_MAX, round1, convW, parseW, rmPct, rmKg };
});
