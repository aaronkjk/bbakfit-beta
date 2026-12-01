/* 운동 앱 최종본: 머신에서 바벨까지 12주 (시안 2 2판을 뼈대로, 시안 3의 '셋 중 둘'과 12주 뒤 시안 1 기록장을 더함).
   화면: onb(처음 설정: 질문 둘 + 건강 확인 한 화면) → work(운동 중, 한 화면에 한 동작) → [ad(전면 광고, 광고가 있을 때만)] → [promote(한 줄 올라가기)] → home(맨 위에 오늘 결과)
         home(오늘 운동 + 큰 시작, 이번 주 셋 중 둘 + 4주 챌린지, 12주 줄, 동작별 단계표, 다음 조건 한 줄, 하루 식단 한 줄), diet(식단 추천), records(기록),
         settings(설정 + 시안 확인용), notify(알림 시간), paid(유료 기능), backup(백업 코드), basis(근거 모음).
   6판(2026-11-22): 운동 끝 → share(오운완 공유: 사진 + 종이 라벨 카드, 그리기는 share.js, 내보내기는 deliver() 한 곳).
   12주가 지나면 home이 마침 화면 → 기록장 모드(mode 'ledger', 무료, 루틴 이어 적기).
   3판(2026-11-18): 공유 스티커·원판 계산·스미스 머신·'다음 날 한 번 더' 알림·식단 두 숫자 적기를 빼고, 4주 챌린지·식단 추천·번체 중국어를 더함.
   광고는 빈 자리를 잡아 두지 않고 광고가 있을 때만(adAvail) 카드 한 장/전면 한 번. 흔한 실수는 운동 화면 그림 아래 한 줄.
   4판(2026-11-18): 12주를 앞세우지 않고 '진행 단계'(steps 화면)로, 처음 설정의 건강 질문·'아플 때'를 빼고(안전 한 줄은 설정 '앱 정보'),
   헬스장 기구 35개를 부위별 칩으로, 동작마다 쉬는 시간·슈퍼세트(첫 화면 동작 줄을 눌러 정함), 근거 있는 '자세 바꾸기', 챌린지 단계와 보상(배지·광고 없는 7일),
   유료는 광고 없애기 하나, 기본은 밝은 모드, 첫 화면에 하루 식단 한 줄.
   7판(2026-11-22 대표님 의견): 첫 화면 맨 위 로고, 처음 설정은 목표·운동 경험·주 몇 번·한 번에 얼마나 + '이렇게 추천해요'(목표마다 반복·세트·쉬기·남기기·올리기),
   운동 화면의 기구 맞추기(칸 번호·핀 1칸)·컷 이름·신호 한 줄을 빼고 그림 아래 '사용법'(맞추기 → 하기 → 주의), 그림은 움직임 줄이기 설정과 상관없이 넘어가고 누르면 멈춤,
   무게 −/+는 모든 장비 1kg(꾹 누르면 연속), '4개 이상 남음'이면 다음 세트 무게를 올려 둠, 넓은 화면 아래 고정 줄도 가운데 폭.
   8판(2026-11-23 대표님 "무게 PR 측정하는 거 넣어서 갱신하면 축하 문구"): PR(개인 최고 기록) — 동작마다 가장 무거운 무게와 추정 1RM(rules.js prBest).
   무게는 0.1kg(0.1lb)까지 저장·표시하고, 무게 숫자를 누르면 직접 입력(sheetKg, rules.js parseW), −/+는 한 번에 0.5kg(lb는 1lb), 추천 무게는 0.5kg 단위.
   세트를 끝내 PR을 넘으면 화면 위에 'NEW PR' + 한 줄 + 숫자(#prpop, 1.8초 뒤 저절로 닫힘), 지나치게 큰 값은 먼저 '맞아요?'(S.cur.prAsk),
   운동 끝 '오늘 PR', 기록 화면 PR 목록, 오운완 카드 PR 딱지. PR은 기록(S.sessions)에서 그때그때 세서 예전 기록·되돌리기·kg/lb가 저절로 맞는다.
   11판(2026-11-23 대표님): 아래 4칸 메뉴(#tabs: home 오늘 운동 · body 인바디·식단 · records 기록·오운완 · settings 설정, 위 줄의 단계·기록·설정은 뺌),
   목표 이름(근비대·체지방 감량·스트렝스·하이브리드 체력, 건강·체력 → 하이브리드)과 루틴 위 '연구 근거' 한 줄(누르면 그 목표의 근거),
   종목 고르기(웨이트·WOD·그룹 수업·레이스 — CrossFit·F45·HYROX 같은 상표 이름은 쓰지 않음, 기록은 S.acts, 이번 주 목표·챌린지에 같이 셈),
   인바디 값(체중·골격근량·체지방량·기초대사량)으로 하루 칼로리·탄단지와 끼니별 한 줄(rules.js diet), 기록 탭의 12주 달력·진행 단계·오운완 카드,
   오운완 카드 두 가지(사진 스티커 + 날짜·운동 시간·볼륨 띠·원판 불씨 / 다크 매거진, share.js). 운동 시간은 시작부터 끝낸 때까지(S.cur.t0).
   글자는 모두 i18n*.js(한국어·영어·일본어·번체 중국어), 계산은 rules.js, 그림은 figures.js.
   저장: localStorage 'gym.final.v1'. 읽기·쓰기를 모두 try/catch로 감싸서 막혀 있어도 화면은 뜬다. */
(() => {
'use strict';
/* 1.1 업데이트(2026-11-30 대표님, apps/gym/ROADMAP.md ③④⑤): 1RM 무게 추천 · 오늘 운동 목표 1탭 · 처음 설정 대표 운동 미리보기 · 목표별 종목 구성.
   1.0은 애플 심사 중이라 기본은 꺼 둠 → 1.0을 다시 빌드해도 1.0 화면 그대로. 켜는 법: 주소 끝 ?v11(웹 미리보기·시험) 또는 페이지 전에 window.GYM_V11 = true.
   1.1을 낼 때 이 줄을 true로 바꿈 */
const V11 = (() => { try { return window.GYM_V11 === true || /[?&]v11(=1)?(&|$)/.test(location.search); } catch (e) { return false; } })();
if (V11) document.documentElement.classList.add('v11');   // 1.1 QA(11/30): 1.1 화면 다듬기(style.css html.v11 …)는 이 표시가 있을 때만
const SHOW_LINK = false;   // 1.0 최종 검수(11/29 대표님): 스마트워치·체성분계 연동은 아직 없어서 '준비 중' 칸을 숨김(미완성 기능 심사 거절 방지). 연동이 생기면 true
const G = window.GYM, RL = window.GymRules, FIG = window.FIG, I18N = window.I18N;
const { MOVES, MOVE_ORDER, FAMS, PARTS, ADJ, GOALS, PER_WEEK, STYLES, MIX_FREE, GOAL_ORDER, SPORTS, WOD_TYPES, RACE, EQUIP, EQUIP_PARTS, EQUIP_RARE, EQUIP_GROUPS, AUX, EVIDENCE, EV_GROUPS, EV_GOAL, EV_CITE, EV_SCREEN, PRINCIPLES, POSE, LADDER, UP, COURSE_DAYS, PRICE, DIET, FOODS, FOOD_SRC, CHAL, SRC, RULES, CAP, GROW, RM_LIFTS, RM_MAP } = G;
/* 1.1: 새 동작 둘(바벨 데드리프트·바벨 밀리터리프레스)은 스위치가 켜졌을 때만 동작 목록에 더함(data.js MOVES11) */
if (V11 && G.MOVES11) { Object.assign(MOVES, G.MOVES11); MOVE_ORDER.splice(MOVE_ORDER.indexOf('bbrdl') + 1, 0, 'bbdl'); MOVE_ORDER.splice(MOVE_ORDER.indexOf('ohp') + 1, 0, 'bbohp'); }
const KEY = 'gym.final.v1';
const app = document.getElementById('app');
const sheetEl = document.getElementById('sheet');
const toastEl = document.getElementById('toast');
// 움직임 줄이기: 장식 움직임(올라가는 칸, 시트, 부드러운 스크롤)만 따른다. 자세 그림은 설명에 꼭 필요해서 이 설정과 상관없이 컷이 넘어간다(7판)
/* 14.3판(독립 점검): 앱을 켠 채 폰 '동작 줄이기'를 바꿔도 바로 따르게 let + change 듣기 */
let REDUCE = false;
try { const rmq = matchMedia('(prefers-reduced-motion: reduce)'); REDUCE = rmq.matches; rmq.addEventListener('change', (e) => { REDUCE = e.matches; }); } catch (e) { /* 옛 브라우저 */ }

/* ───────── 글자(세 언어) ───────── */
const LANGS = ['ko', 'en', 'ja', 'zh', 'es'];   // 14판: 스페인어 더함
const LOCALE = { ko: 'ko-KR', en: 'en-US', ja: 'ja-JP', zh: 'zh-TW', es: 'es-419' };   // 스페인어는 중남미 공통 표기(12500 → 12,500, 소수점 22.5와 안 헷갈리게)
const HTML_LANG = { ko: 'ko', en: 'en', ja: 'ja', zh: 'zh-TW', es: 'es' };   // 중국어는 번체(대만) 하나. zh-CN·zh-HK로 와도 번체로 보여 준다(게임들과 같음)
function detectLang() {
  try { const l = (navigator.language || 'ko').toLowerCase(); if (l.startsWith('ja')) return 'ja'; if (l.startsWith('ko')) return 'ko'; if (l.startsWith('zh')) return 'zh'; if (l.startsWith('es')) return 'es'; return 'en'; } catch (e) { return 'ko'; }
}
let LANG = 'ko';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function lookup(lang, key) { let o = I18N[lang]; for (const k of key.split('.')) { if (o == null) return undefined; o = o[k]; } return o; }
/* 받침에 맞는 조사(한국어만): {이름|을} → 을/를 */
const PAIRS = { 을: ['을', '를'], 를: ['을', '를'], 이: ['이', '가'], 가: ['이', '가'], 은: ['은', '는'], 는: ['은', '는'], 과: ['과', '와'], 와: ['과', '와'], 이에요: ['이에요', '예요'], 예요: ['이에요', '예요'], 이나: ['이나', '나'], 나: ['이나', '나'] };
function jong(w) {
  const s = String(w).trim().replace(/[\s)\]）]+$/, '');   // 10판: '하체 (스쿼트)'처럼 괄호로 끝나면 괄호 앞 글자로
  if (/kg$/i.test(s)) return 16;
  if (/lb$/i.test(s)) return 0;
  const c = s.charCodeAt(s.length - 1);
  if (c >= 0xAC00 && c <= 0xD7A3) return (c - 0xAC00) % 28;
  if (/[0-9]$/.test(s)) return [21, 8, 0, 16, 0, 0, 1, 8, 8, 0][+s[s.length - 1]];
  return 0;
}
function josa(w, p) {
  const j = jong(w);
  if (p === '으로' || p === '로') return w + (j > 0 && j !== 8 ? '으로' : '로');
  const pair = PAIRS[p]; if (!pair) return w + p;
  return w + (j > 0 ? pair[0] : pair[1]);
}
/* 1.1 QA(11/30 대표님 '초보자 용어 1줄 풀이'): 1.0과 글이 달라지는 곳은 언어 파일의 o11['열쇠'] — 스위치가 켜졌을 때만 그 글로(1.0 글은 그대로 둠) */
const o11 = (lang, key) => { const o = V11 && I18N[lang] && I18N[lang]['o11']; return o ? o[key] : undefined; };
function tr(key, vars) {
  let s = o11(LANG, key);
  if (s === undefined) s = lookup(LANG, key);
  if (s === undefined) s = o11('ko', key);
  if (s === undefined) s = lookup('ko', key);
  if (s === undefined) { console.warn('글자 없음', key); return key; }
  if (typeof s !== 'string') return s;
  if (!vars) return s;
  return s.replace(/\{(\w+)(?:\|([가-힣]+))?\}/g, (m, k, p) => { const v = vars[k]; if (v == null) return m; return p && LANG === 'ko' ? josa(String(v), p) : String(v); });
}
const t = (key, vars) => esc(tr(key, vars));
/* 글자 안에 HTML 조각(큰 숫자 등)을 끼울 때: raw 값은 escape하지 않는다 */
function th(key, vars, raw) {
  const tok = [], v2 = Object.assign({}, vars);
  for (const k of Object.keys(raw || {})) { v2[k] = `\u0001${tok.length}\u0001`; tok.push(raw[k]); }
  return esc(tr(key, v2)).replace(/\u0001(\d+)\u0001/g, (m, i) => tok[+i]);
}
const X = () => I18N[LANG]._;
const cnt = (n, unit) => X().count(n, unit);
const listJoin = (a) => X().list(a);
const fmtN = (n) => { try { return new Intl.NumberFormat(LOCALE[LANG]).format(Math.round(n)); } catch (e) { return String(Math.round(n)); } };

/* ───────── 작은 도구 ───────── */
const sum = (a) => a.reduce((x, y) => x + y, 0);
const rnd = RL.rnd;
const kgs = (n) => String(RL.round1(n));   // 8판: 무게는 소수 한 자리까지(55.5), 정수면 소수점 없이(40)
/* 무게 큰 숫자: 소수 부분은 한 단계 작게(28px) 붙여 좁은 칸(무게·횟수가 나란한 360~430 폭)에서도 넘치지 않게 */
const kgBig = (n) => { const str = String(n), i = str.indexOf('.'); return i < 0 ? esc(str) : `${esc(str.slice(0, i))}<span class="dec">${esc(str.slice(i))}</span>`; };
const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const nm = (id) => tr(`mv.${id}.name`);
const famName = (f) => tr(`fam.${f}`);
const stepName = (k) => tr(`step.${k}`);
const stepWord = (k) => tr(`stepw.${k}`);   // 문장 안에서 쓰는 단계 이름(영어는 소문자 복수)
const capFirst = (x) => (LANG === 'en' && x ? x[0].toUpperCase() + x.slice(1) : x);
const rowOf = (fam) => LADDER.find((r) => r.fam === fam);

/* 날짜: 하루 = 정수(1970-01-01부터 날 수). '날짜 넘기기'는 offset만 더한다 */
const realDay = () => { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
const today = () => realDay() + (S.offset || 0);
const ymd = (day) => new Date(day * 864e5);
function dfmt(day, opt) { try { return new Intl.DateTimeFormat(LOCALE[LANG], Object.assign({ timeZone: 'UTC' }, opt)).format(ymd(day)); } catch (e) { return ymd(day).toISOString().slice(0, 10); } }
const dateLong = (day) => dfmt(day, { month: 'long', day: 'numeric', weekday: 'long' });
const dateShort = (day) => dfmt(day, { month: 'long', day: 'numeric' });
const dowName = (dow, style = 'short') => dfmt(3 + dow, { weekday: style });   // 1970-01-04가 일요일

/* ───────── 상태와 저장 ───────── */
/* goal: 목표(data.js GOALS), exp: 운동 경험(0 처음, 1 6개월쯤, 2 1년 넘게, 시작 칸을 정함). 7판에서 더함.
   6판까지 있던 p125·db1·pin·mstep(장비마다 한 칸)은 7판에서 모든 장비 1kg로 바꾸며 뺐다 */
/* 14.2판(11/25 대표님 "옆에서 잡아 줄 사람 있음 이거 빼 버려"): spotter 켜기·끄기를 없앰. 늘 '없음'(바벨 0개 선택지 안 생김), 옛 자료의 값은 읽을 때 지움 */
const freshPrefs = () => ({ lang: detectLang(), theme: 'dark', themePick: false, unit: 'kg', perWeek: 3, style: 'machine', stylePick: false, short: false, missing: [], bar: 20, barAsk: false,
  goal: 'muscle', exp: 0, notify: { on: true, days: [], time: 19 * 60 }, who: 'm', adDemo: false, sharePos: 'down',
  sport: 'weight', card: V11 ? 'ovl' : 'sticker' });   // 11판: 첫 화면 종목(SPORTS), 오운완 카드 모양(sticker 사진 스티커 / mag 다크 매거진)
// 식단 추천용 몸 정보(키 cm, 몸무게 kg로 저장, 이 휴대폰에만). 11판: 인바디 골격근량·체지방량(kg)·기초대사량(kcal)
const freshBody = () => ({ sex: null, age: null, h: null, w: null, act: 0, goal: null, smm: null, fatKg: null, bmrIn: null });
/* 11판: 웨이트가 아닌 종목의 적는 중인 값(화면을 다시 그려도 남게, 입력칸 글자 그대로). race.laps = 16구간(1km 달리기·스테이션 번갈아, 초),
   t0·last = 스톱워치를 켠 때·지난 구간을 끝낸 때(ms), acc = 멈춘 동안까지 지금 구간에 쌓인 초 */
const RACE_N = RACE.runs * 2;
const RPE = [2, 3, 5, 7, 10];   // 그룹 수업 체감 강도(세션 RPE 0~10 가운데 말로 나뉜 다섯 칸: 쉬움·보통·힘듦·아주 힘듦·최대)
/* 13판: wod.moves = 화이트보드(줄마다 동작), res = 직접 입력 결과, partner = 파트너 이름, rx = 'rx'|'scaled', rpe = 체감 강도 */
const freshDraft = () => ({ wod: { type: 'fortime', moves: '', cap: '', rounds: '', reps: '', mm: '', ss: '', res: '', partner: '', rx: '', rpe: null }, cls: { name: '', rpe: null, min: '', memo: '' }, race: { laps: Array(RACE_N).fill(null), t0: null, last: null, acc: 0 } });
/* 단계표 네 줄. log[0]은 시작 칸.
   13판(대표님 "머신만 먼저 띄우지 말고 머신 위주 / 프리웨이트 / 혼합을 바로 고르게"): 시작 칸은 고른 기구로(styleSteps).
   머신 위주 = 모든 줄 머신, 프리웨이트 = 덤벨(1년 이상이면 바벨 칸이 있는 줄은 바벨), 혼합 = 앉았다 일어나기·밀기는 프리웨이트, 당기기·엉덩이 접기는 머신 */
const topStep = (r) => r.steps.reduce((a, d, k) => (d ? k : a), 0);
/* 14판(대표님 결정 1): 바벨 칸 시작은 '1년 이상' + 프리웨이트를 골랐을 때만(bar). 혼합은 덤벨에서 시작. 이미 올라가 있던 칸(was)은 지킴 */
const freeStep = (fam, exp, was, bar) => { const r = rowOf(fam); return Math.min(topStep(r), Math.max(1, was || 0, bar && exp >= 2 ? 2 : 1)); };
function styleSteps(style, exp, cur) {
  return Object.fromEntries(LADDER.map((r) => { const free = style === 'free' || (style === 'mix' && MIX_FREE.includes(r.fam)); return [r.fam, free ? freeStep(r.fam, exp, cur && cur[r.fam], style === 'free') : 0]; }));
}
const freshRows = (day, exp = 0, style) => { const st = styleSteps(style || (exp ? 'free' : 'machine'), exp); return Object.fromEntries(LADDER.map((r) => [r.fam, { step: st[r.fam], hold: false, defer: null, log: [{ step: st[r.fam], day, start: true }] }])); };
/* 지금 네 줄이 어떤 기구인지(첫 화면 루틴 위 고르기에 표시): 모두 머신 → 머신 위주, 모두 덤벨 이상 → 프리웨이트, 섞임 → 혼합 */
function curStyle() { const f = FAMS.map((x) => S.rows[x].step > 0); return f.every(Boolean) ? 'free' : f.some(Boolean) ? 'mix' : 'machine'; }
/* 동작의 기구 종류: 덤벨·바벨 = free, 머신·보조 무게 머신·기구에 거는 맨몸(백 익스텐션·딥스·레그 레이즈) = machine, 맨몸(기구 없음) = body */
const kindOf = (id) => { const m = MOVES[id]; return ['db1', 'db2', 'dbarm', 'bar'].includes(m.eq) ? 'free' : m.eq === 'body' && !m.need.length ? 'body' : 'machine'; };
function fresh(prefs) {
  const d = realDay();
  return {
    v: 1, offset: 0, onb: prefs ? -1 : 0, start: prefs ? d : null, prefs: prefs || freshPrefs(), health: null,
    rows: freshRows(d), moves: {}, sessions: [], skips: [], cur: null, done: null,
    returnPick: null, shortPick: null, mode: 'course', ledgerDay: null, routine: null, seen: {}, screen: prefs ? 'home' : 'onb', adUntil: 0,
    body: freshBody(), chal: null, chalLog: [], badges: [], adFreeUntil: null, chalCard: false, rest: {}, ss: {}, topSeen: false, noAds: false, v14: true, dones: [],
    againAt: null,   // 14.2판: [한 번 더 운동하기]를 누른 완료 운동의 at(그 완료 카드 대신 다음 루틴을 보임)
    share: null,   // 오운완 공유 카드에서 숨긴 운동({ total, hide: [동작] }). 사진은 저장하지 않는다
    acts: [], draft: freshDraft(), shareSel: null, shareFrom: 'home',   // 11판: 다른 종목 기록, 적는 중인 값, 오운완 카드로 고른 운동, 카드 화면에서 돌아갈 곳
    prSay: 0       // 8판: PR 축하 한 줄의 차례(i18n pr.say를 돌아가며)
  };
}
let storageOk = true;
function normalize(raw) {
  const s = fresh();
  if (!raw || typeof raw !== 'object' || raw.v !== 1) return s;
  Object.assign(s, raw);
  s.prefs = Object.assign(freshPrefs(), raw.prefs || {});
  s.prefs.notify = Object.assign(freshPrefs().notify, (raw.prefs && raw.prefs.notify) || {});
  delete s.prefs.notify.nudge; delete s.prefs.diet; delete s.prefs.hideKcal;   // 2판에 있던 것(3판에서 뺌)
  delete s.prefs.spotter;   // 14.2판: 옆에서 잡아 줄 사람(켜 둔 값이 남아 있어도 무시)
  if (!Number.isFinite(s.againAt)) s.againAt = null;
  delete s.smith; delete s.diet; delete s.foods;
  // 7판: 장비마다 한 칸·기구 칸 번호를 뺌. 목표가 없던 기록(6판까지)은 '근육 키우기'(6판까지 규칙과 같은 숫자)로 이어 간다
  for (const k of ['p125', 'db1', 'pin', 'mstep']) delete s.prefs[k];
  delete s.slots;
  if (s.prefs.goal === 'health') s.prefs.goal = 'hybrid';   // 11판: '건강·체력' → '하이브리드 체력'(10~15회·2세트는 같고 쉬기 60초)
  if (!GOALS[s.prefs.goal]) s.prefs.goal = 'muscle';
  if (!SPORTS.includes(s.prefs.sport)) s.prefs.sport = 'weight';
  if (V11 ? !['ovl', 'rcpt'].includes(s.prefs.card) : !['sticker', 'mag'].includes(s.prefs.card)) s.prefs.card = V11 ? 'ovl' : 'sticker';   // 1.1: 카드 두 모양을 A 미니멀(ovl)·B 영수증(rcpt)으로 바꿈(기본 A)
  { // 12판: 화면 모드를 직접 고른 적 없으면 새 기본(어둡게). 12판 전 자료(themePick 없음)는 기본이 밝게였으니 '기기 설정'·'어둡게'는 직접 고른 것으로 보고 그대로
    const rp = (raw && raw.prefs) || {};
    if (!('themePick' in rp)) { if (rp.theme === 'auto' || rp.theme === 'dark') { s.prefs.theme = rp.theme; s.prefs.themePick = true; } else { s.prefs.theme = 'dark'; s.prefs.themePick = false; } }
    else if (!rp.themePick) s.prefs.theme = 'dark';
    if (!['light', 'dark', 'auto'].includes(s.prefs.theme)) s.prefs.theme = 'dark';
  }
  if (![0, 1, 2].includes(s.prefs.exp)) s.prefs.exp = 0;
  if (!PER_WEEK.includes(s.prefs.perWeek)) s.prefs.perWeek = 3;   // 13판: 주 1~7회
  if (!STYLES.includes(s.prefs.style)) s.prefs.style = s.prefs.exp ? 'free' : 'machine';   // 13판: 시작 기구(12판까지는 경력만큼 높은 칸 = 처음이면 머신)
  s.body = Object.assign(freshBody(), raw.body && typeof raw.body === 'object' ? raw.body : {});
  if (!['m', 'f'].includes(s.body.sex)) s.body.sex = null;
  if (!['gain', 'lose', 'keep'].includes(s.body.goal)) s.body.goal = null;
  if (![0, 1, 2].includes(s.body.act)) s.body.act = 0;
  for (const k of ['age', 'h', 'w', 'smm', 'fatKg', 'bmrIn']) if (!Number.isFinite(s.body[k])) s.body[k] = null;
  if (!Array.isArray(s.chalLog)) s.chalLog = [];
  if (!Array.isArray(s.badges)) s.badges = [];
  for (const k of ['rest', 'ss']) { if (!s[k] || typeof s[k] !== 'object') s[k] = {}; for (const id of Object.keys(s[k])) if (!MOVES[id]) delete s[k][id]; }
  if (s.chal && !Number.isFinite(s.chal.lv)) s.chal.lv = 0;
  if (s.chal && !(typeof s.chal === 'object' && Number.isFinite(s.chal.start))) s.chal = null;
  if (!LANGS.includes(s.prefs.lang)) s.prefs.lang = 'ko';
  if (!['kg', 'lb'].includes(s.prefs.unit)) s.prefs.unit = 'kg';
  if (s.prefs.rm != null) { const r = s.prefs.rm, o = {}; if (r && typeof r === 'object') for (const k of RM_LIFTS) if (Number.isInteger(r[k]) && r[k] > 0 && r[k] < 1e6) o[k] = r[k]; s.prefs.rm = o; }   // 1.1: 1RM(g 정수, 이 폰에만)
  if (s.prefs.rmAt != null) { const a = s.prefs.rmAt, o = {}; for (const k of RM_LIFTS) { const v = a && typeof a === 'object' ? a[k] : a; if (s.prefs.rm && s.prefs.rm[k] && Number.isFinite(v)) o[k] = v; } s.prefs.rmAt = o; }   // 종목마다 넣은 때(ms). 1.1 초안의 숫자 하나는 넣은 종목 모두에
  if (!Array.isArray(s.prefs.missing)) s.prefs.missing = [];
  s.prefs.missing = s.prefs.missing.filter((x) => EQUIP.includes(x));
  if (!Array.isArray(s.sessions)) s.sessions = [];
  s.sessions = s.sessions.filter((x) => x && Number.isFinite(x.day) && Array.isArray(x.items)).map((x) => Object.assign(x, { items: x.items.filter((i) => i && MOVES[i.id]) }));
  // 8판: 세트마다 무게(ws)와 PR에서 뺀 세트(nopr, '맞아요?'에 답하지 않은 큰 값). 6·7판 기록에는 없고 그날 무게(kg) 하나로 센다
  for (const x of s.sessions) for (const i of x.items) {
    if (!Array.isArray(i.reps)) i.reps = [];
    if (i.ws != null && !(Array.isArray(i.ws) && i.ws.length === i.reps.length && i.ws.every((w) => w == null || Number.isFinite(w)))) delete i.ws;
    if (i.nopr != null && !(Array.isArray(i.nopr) && i.nopr.every(Number.isInteger))) delete i.nopr;
  }
  if (!Number.isFinite(s.prSay) || s.prSay < 0) s.prSay = 0;
  // 11판: 다른 종목 기록과 적는 중인 값
  s.acts = Array.isArray(raw.acts) ? raw.acts.filter((a) => a && typeof a === 'object' && Number.isFinite(a.day) && ['wod', 'class', 'race'].includes(a.kind)) : [];
  for (const a of s.acts) { if (!Number.isFinite(a.at)) a.at = a.day * 864e5; if (a.kind === 'race' && !(Array.isArray(a.laps) && a.laps.length === RACE_N)) a.laps = Array(RACE_N).fill(null); }
  const dr = freshDraft(), rd = raw.draft && typeof raw.draft === 'object' ? raw.draft : {};
  for (const k of ['wod', 'cls']) if (rd[k] && typeof rd[k] === 'object') for (const f of Object.keys(dr[k])) if (typeof rd[k][f] === 'string') dr[k][f] = rd[k][f].slice(0, k === 'wod' && f === 'moves' ? 600 : 200);
  if (!WOD_TYPES.includes(dr.wod.type)) dr.wod.type = 'fortime';
  if (!['rx', 'scaled'].includes(dr.wod.rx)) dr.wod.rx = '';
  if (rd.wod && RPE.includes(rd.wod.rpe)) dr.wod.rpe = rd.wod.rpe;
  if (rd.cls && RPE.includes(rd.cls.rpe)) dr.cls.rpe = rd.cls.rpe;
  if (rd.race && Array.isArray(rd.race.laps) && rd.race.laps.length === RACE_N) dr.race.laps = rd.race.laps.map((x) => (Number.isFinite(x) && x > 0 ? x : null));
  if (rd.race && Number.isFinite(rd.race.t0) && Number.isFinite(rd.race.last)) { dr.race.t0 = rd.race.t0; dr.race.last = rd.race.last; }
  if (rd.race && Number.isFinite(rd.race.acc) && rd.race.acc > 0) dr.race.acc = rd.race.acc;
  s.draft = dr;
  if (typeof s.shareSel !== 'string') s.shareSel = null;
  if (!['home', 'records'].includes(s.shareFrom)) s.shareFrom = 'home';
  if (s.screen === 'diet') s.screen = 'body';      // 10판 '하루 식단' 화면 → 11판 인바디·식단 탭
  if (s.screen === 'steps') s.screen = 'records';  // 10판 '진행 단계' 화면 → 11판 기록 탭
  if (!s.moves || typeof s.moves !== 'object') s.moves = {};
  for (const k of Object.keys(s.moves)) if (!MOVES[k] || !s.moves[k] || !Array.isArray(s.moves[k].log)) delete s.moves[k];
  if (!Array.isArray(s.skips)) s.skips = [];
  if (!s.seen || typeof s.seen !== 'object') s.seen = {};
  if (!s.rows || LADDER.some((r) => !s.rows[r.fam])) s.rows = freshRows(s.start || realDay());
  if (s.routine && !(Array.isArray(s.routine.A) && Array.isArray(s.routine.B))) s.routine = null;
  if (s.routine) for (const d of ['A', 'B']) s.routine[d] = s.routine[d].filter((id) => MOVES[id]);
  if (s.cur && !(s.cur.items && s.cur.items.length && s.cur.items.every((i) => MOVES[i.id]))) s.cur = null;
  if (!['course', 'ledger'].includes(s.mode)) s.mode = 'course';
  if (s.screen === 'ad' && !s.done) s.screen = 'home';
  if (!['down', 'up'].includes(s.prefs.sharePos)) s.prefs.sharePos = 'down';
  if (!s.share || typeof s.share !== 'object' || !Array.isArray(s.share.hide)) s.share = null;
  if (s.screen === 'share' && !s.done && !s.acts.length) s.screen = 'home';
  for (const r of Object.values(s.rows)) { if (!Array.isArray(r.log)) r.log = []; if (!Number.isFinite(r.defer)) r.defer = null; }
  if (!Array.isArray(s.dones)) s.dones = [];
  s.dones = s.dones.filter((d) => d && Number.isFinite(d.day) && Array.isArray(d.results));
  /* 14판 이어받기(13판 자료 → 14판, 한 번만). 시험: tests/v14.js '이어받기'
     - 기구: 13판 처음 값(드문 기구 3개 꺼 둠)은 사람이 끈 게 아니라서 '모두 있음'으로, 사람이 바꾼 값은 그대로
     - 봉 무게: 설정에서 고르던 값을 그대로 쓰고, 이미 고른 사람(기본값이 아님)·바벨 기록이 있는 사람은 다시 묻지 않음
     - 진행 중 단계(rows)와 '항상 3동작'(prefs.short = 기본 운동 시간 '짧게')은 그대로 */
  if (!raw.v14) {
    const rp = (raw && raw.prefs) || {}, m0 = Array.isArray(rp.missing) ? rp.missing.slice().sort().join() : '';
    if (m0 === EQUIP_RARE.slice().sort().join()) s.prefs.missing = [];
    const barLog = ['bbsquat', 'bbbench', 'bbrdl'].some((id) => s.moves[id] && s.moves[id].log && s.moves[id].log.length);
    s.prefs.barAsk = barLog || (Number.isFinite(rp.bar) && rp.bar !== RL.UNIT[s.prefs.unit].bars[0]);
    s.v14 = true;
  }
  if (!RL.UNIT[s.prefs.unit].bars.includes(s.prefs.bar)) s.prefs.bar = RL.UNIT[s.prefs.unit].bars[0];
  // 14판 구조 1판: 기록마다 고정 번호(UUID). 내보내기 파일을 두 번 가져와도 같은 기록은 한 번만(apps/gym/DATA.md)
  for (const x of s.sessions.concat(s.acts)) if (typeof x.id !== 'string' || !x.id) { x.id = GymStore.uuid(); s._newIds = true; }   // 새로 붙였으면 처음 그린 뒤 바로 저장(열 때마다 번호가 바뀌지 않게)
  delete s._fileCount; delete s._loadedCount;
  s.prefs.barAsk = !!s.prefs.barAsk;
  gWalk(s, s.prefs.unit, null);   // 13판: 무게마다 g 정수를 같이 남김(없던 기록은 지금 단위 값으로)
  return s;
}
function load() {
  let raw = null;
  try { raw = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { storageOk = false; raw = null; }
  return normalize(raw);
}
/* 14판: 웹 저장 칸에 바로 쓰고(빨리 여는 사본), 앱이면 파일에도(0.3초 모아서, store.js). savedAt으로 둘 중 새것을 고름 */
const FILE0 = window.GymStore ? GymStore.forApp() : null;   // 앱의 파일 부품(파일 저장을 끈 실행에서도 '지우기'는 이걸로 폴더를 비움)
let FILE = FILE0;
let fileReady = !FILE;   // 앱: 파일을 다 읽기 전에는 파일에 쓰지 않음(읽는 동안 누른 것이 빈 상태로 기록 파일을 덮지 않게, 독립 점검 2번)
let eraseLater = '';     // 파일을 읽는 동안 누른 지우기('all' 모두 · 'body' 몸 정보) — 다 읽은 뒤에 함(아래 FILE.load)
function save() {
  S.savedAt = Date.now(); delete S._newIds;
  if (V11) try { notiResync(); } catch (e) { /* 알림은 다음 저장 때 */ }   // 1.1 QA 2차: 알림 글이 예약한 때 값으로 굳지 않게(1.0에서 예약한 '3동작만…'도 첫 저장 때 바뀜)
  try { localStorage.setItem(KEY, JSON.stringify(S)); storageOk = true; } catch (e) { storageOk = !!FILE; }
  if (FILE && fileReady) FILE.saveSoon(S);
}
/* 11/26 독립 점검: 지우기는 남는 사본 없이(개인정보처리방침 '모두 지우기'·'몸 정보 지우기' 문장, apps/gym/DATA.md 7번).
   erasedAt = 지운 시각 → store.js가 그 전 판을 profile.json.bak으로 남기지 않음. 앱 틀이면 임시 칸(공유 파일·카메라 사진)도 지움 */
function eraseCopies() {
  if (lastDlUrl) { URL.revokeObjectURL(lastDlUrl); lastDlUrl = ''; }   // 웹: 지난번 내려받기(내보내기 파일) 주소
  try { if (window.BbakApp && window.BbakApp.clearTemp) window.BbakApp.clearTemp(); } catch (e) { /* 앱 틀 없음 */ }
}
function wipeAll() {   // 모두 지우기(S는 이미 새 상태)
  S.erasedAt = S.savedAt = Date.now(); delete S._newIds; eraseCopies();
  clearPhoto(); shareBlob = null; shareKey = '';   // 독립 점검 11/26: 메모리의 카드 사진·만들어 둔 카드 그림도 비움(같은 실행에서 새 카드에 옛 사진이 다시 붙지 않게)
  try {   // 웹 저장 칸: 빡핏 키를 모두 지우고 새 상태 하나만
    for (let i = localStorage.length - 1; i >= 0; i--) { const k = localStorage.key(i); if (k && /^(gym\.final\.|bbakfit)/.test(k)) localStorage.removeItem(k); }
    localStorage.setItem(KEY, JSON.stringify(S)); storageOk = true;
  } catch (e) { storageOk = !!FILE; }
  if (FILE && !fileReady) eraseLater = 'all';
  else if (FILE) FILE.wipe(S);              // 폴더를 비우고 새 상태만 씀
  else if (FILE0) FILE0.wipe(null);         // 파일 저장을 끈 실행: 남은 파일만 지움
}
function clearBody() {   // 몸 정보 지우기
  S.body = freshBody(); S.erasedAt = Date.now(); eraseCopies();
  try { localStorage.removeItem(KEY + '.rescue'); } catch (e) { /* 저장소를 못 씀 */ }   // 14.4판: 비상 사본에도 몸 정보가 있으니 같이 지움
  if (FILE && !fileReady) { if (!eraseLater) eraseLater = 'body'; }
  else if (!FILE && FILE0 && storageOk) FILE0.wipe(null);   // 파일 저장을 끈 실행: 옛 파일(몸 정보 있음)을 지움 — 기록은 웹 저장 칸에 있고 다음에 켤 때 다시 옮김
  save();
}
let S = load();
const bootSavedAt = S.savedAt || 0;   // 앱을 연 순간의 웹 저장 칸 시각(파일과 견줄 때 씀. 읽는 동안 누른 것은 견주지 않음)
LANG = S.prefs.lang;

/* ───────── 주와 이번 주 목표(시안 3의 '셋 중 둘') ───────── */
const weekIdx = (day) => Math.floor((day - S.start) / 7);
const weekNo = (day = today()) => weekIdx(day) + 1;
const sessIn = (wi) => S.sessions.filter((s) => weekIdx(s.day) === wi);
const actsIn = (wi) => S.acts.filter((a) => weekIdx(a.day) === wi);
/* 11판: 다음 'N번째 오운완'의 N. 웨이트 + 다른 종목 수, 지운 기록이 있어도 이미 쓴 번호와 겹치지 않게 그중 큰 것 + 1 */
/* 14판(대표님 결정 2): 이번 주 목표·챌린지·목표 달성한 주는 운동한 날짜 수로 센다(같은 날 두 번 = 하루). '운동 횟수'는 기록 수로 따로 센다 */
const allDays = () => S.sessions.concat(S.acts);
const dayCount = (day) => allDays().filter((x) => x.day === day).length;
/* 14.2판(11/25 대표님 "'1번째 오운완' 할 거면 '11월 1번째 오운완'으로 넣어야지, 기준이 없잖아"): 오운완 카드 번호 = 그달 안에서 몇 번째 운동인지.
   웨이트 + 다른 종목 기록을 끝낸 차례로 세고(하루 두 번이면 2번째·3번째), 다음 달 1일이면 1부터. 만들 때 정해 기록에 남긴다(mn).
   지운 기록(다른 종목)이 있어도 그달에 이미 쓴 번호와 겹치지 않게 그중 큰 것 + 1. 14.1판까지의 기록(mn 없음)은 그달 차례로 센다 */
const monOf = (day) => { const d = ymd(day); return d.getUTCFullYear() * 12 + d.getUTCMonth(); };
const recAt = (x) => (Number.isFinite(x.at) ? x.at : x.day * 864e5);
const upTo = (day, at) => { const m = monOf(day); return allDays().filter((x) => monOf(x.day) === m && (x.day < day || (x.day === day && recAt(x) <= at))); };
/* 새 기록(아직 목록에 넣기 전)의 번호 */
function monthNo(day, at) { const prev = upTo(day, at); return Math.max(prev.length + 1, ...prev.map((x) => (Number.isFinite(x.mn) ? x.mn + 1 : 1))); }
/* 카드에 쓰는 번호: 남긴 번호, 없으면(14.1판까지 끝낸 운동) 그 운동까지 그달에 한 수.
   x는 기록(S.sessions·S.acts) 또는 운동 끝 요약(S.done — total로 그 기록을 찾음). 같은 시각이면 목록 순서로 */
function cardNo(x) {
  if (Number.isFinite(x.mn)) return x.mn;
  const all = allDays();
  let i = all.indexOf(x);
  if (i < 0 && Number.isFinite(x.total)) { const r = S.sessions[x.total - 1]; if (r && r.day === x.day) { if (Number.isFinite(r.mn)) return r.mn; x = r; i = all.indexOf(r); } }
  if (i < 0) return Math.max(1, upTo(x.day, Number.isFinite(x.at) ? x.at : Infinity).length);
  const m = monOf(x.day), ax = recAt(x);
  return all.filter((y, j) => monOf(y.day) === m && (y.day < x.day || (y.day === x.day && (recAt(y) < ax || (recAt(y) === ax && j <= i))))).length;
}
const monName = (day) => { const a = tr('share.mons'); return Array.isArray(a) ? a[ymd(day).getUTCMonth()] : ''; };
/* 14.2판 독립 점검(대표님 "기준이 없잖아"): 앱 안의 '몇 번째'는 모두 오운완 카드와 같은 그달 번호 — 내 루틴 운동 끝 줄·기록 탭 지난 운동 */
const ounTitle = (x, weight = true) => tr(weight ? 'share.hero' : 'share.heroA', { m: monName(x.day), n: tr('share.num', { n: cardNo(x) }) });
const workIn = (wi) => new Set(sessIn(wi).concat(actsIn(wi)).map((x) => x.day)).size;
const succOf = RL.succOf;
/* 1.1 QA(11/30 대표님 "주 5일로 골랐는데 이번 주 목표가 0 / 4일"): 1.1은 이번 주 목표 = 처음 설정·설정에서 고른 주 운동 일수 그대로(한 곳에서 읽음).
   1.0은 '하루 덜 해도 달성'(succOf: 주 3일 → 2일)이라 고른 숫자와 화면 숫자가 달랐음 */
const weekGoal = () => (V11 ? S.prefs.perWeek : succOf(S.prefs.perWeek));
function weekInfo(day = today()) {
  const wi = weekIdx(day), done = workIn(wi), target = S.prefs.perWeek, succ = weekGoal();
  const left = 6 - (((day - S.start) % 7) + 7) % 7;
  return { wi, done, target, succ, left };
}
function weekLine(w) {
  const v = { t: cnt(w.target, 'days'), s: cnt(w.succ, 'days'), d: cnt(w.done, 'days'), r: cnt(Math.max(0, (w.done < w.succ ? w.succ : w.target) - w.done), 'days') };
  if (w.done === 0) return t('week.w0', v);
  if (w.done < w.succ) return t('week.w1', v);
  if (w.done < w.target) return t('week.w2', v);
  return t('week.w3', v);
}
const succWeeks = () => { const n = weekIdx(today()) + 1;   /* 14판: 12주 제한 없앰 */ let k = 0; for (let i = 0; i < n; i++) if (workIn(i) >= weekGoal()) k++; return k; };
const lastDay = () => (S.sessions.length ? S.sessions[S.sessions.length - 1].day : null);
const gapDays = (day = today()) => { const l = lastDay(); return l == null ? 0 : day - l; };

/* ───────── 장비와 무게(7판: −/+는 모든 장비 1kg → 8판: 0.5kg, 직접 입력은 0.1kg) ───────── */
const has = (id) => MOVES[id].need.every((n) => !S.prefs.missing.includes(n));
const stepOf = (id) => RL.stepOf(MOVES[id].eq, S.prefs);
const minKg = (id) => RL.minW(MOVES[id].eq, S.prefs);
const U = () => S.prefs.unit;
/* 목표에 맞춘 그 동작의 계획: 반복 lo~hi, 세트, 쉬기, 남기기, 올리기(rules.js goalPlan). week를 안 주면 이번 주 */
/* 1.1: 운동을 시작한 뒤 설정에서 목표를 바꿔도 그 운동은 시작할 때 목표로(기록이 두 기준으로 섞이지 않게, ROADMAP ④). 다음 운동부터 새 목표 */
const curGoal = () => (V11 && S.cur && GOALS[S.cur.goal] ? S.cur.goal : S.prefs.goal);
const plan = (id, week) => RL.goalPlan(MOVES[id], GOALS[curGoal()] || GOALS.muscle, week != null ? week : (S.start != null ? weekNo() : 1), S.prefs.exp, S.prefs.perWeek);
const goalOf = () => GOALS[S.prefs.goal] || GOALS.muscle;
const rirText = (id) => { const g = goalOf(); return MOVES[id] && MOVES[id].solo && g.rir[0] < 2 ? tr('work.leave2') : tr('plan.rirV', { a: g.rir[0], b: g.rir[1] }); };
const fx = (id) => ({ eq: MOVES[id].eq, prefs: S.prefs, inv: !!MOVES[id].inv });   // 무게 바꾸기 계산에 넘기는 장비 정보
function wparts(id, kg) {
  const e = MOVES[id].eq, u = U();
  if (e === 'body') return kg ? { n: kgs(kg), u, q: tr('wq.body') } : { n: tr('w.body0'), u: '', q: '' };
  if (e === 'db2' || e === 'dbarm') return { n: kgs(kg), u, q: tr('wq.hand') };
  if (e === 'db1') return { n: kgs(kg), u, q: tr('wq.one') };
  if (e === 'assist') return { n: kgs(kg), u, q: tr('wq.assist') };
  if (e === 'bar') return { n: kgs(kg), u, q: tr('wq.bar') };
  return { n: kgs(kg), u, q: '' };
}
function wtext(id, kg) {
  const e = MOVES[id].eq, w = `${kgs(kg)}${U()}`;
  if (e === 'body') return kg ? tr('w.body', { w }) : tr('w.body0');
  if (e === 'db2' || e === 'dbarm') return tr('w.hand', { w });
  if (e === 'db1') return tr('w.one', { w });
  if (e === 'assist') return tr('w.assist', { w });
  return w;
}
const wnum = (id, kg) => (MOVES[id].eq === 'body' && !kg ? tr('w.body0') : `${kgs(kg)}${U()}`);
const volKg = (id, kg) => { const e = MOVES[id].eq; return e === 'db2' || e === 'dbarm' ? kg * 2 : kg; };

/* ───────── 단계표: 줄마다 따로 올라간다 ───────── */
const stepDef = (fam, step) => rowOf(fam).steps[step];
const cellName = (fam, step) => { const d = stepDef(fam, step); if (!d) return ''; if (fam === 'pull' && step === 0) return listJoin([nm('lat'), nm('row')]); return nm(d.main); };
function altsFor(id, step, exclude) {
  const m0 = MOVES[id], fam = m0.fam;   // 보조 동작(iso)은 같은 부위끼리
  const pool = Object.keys(MOVES).filter((k) => k !== id && MOVES[k].fam === fam && (fam !== 'iso' || MOVES[k].part === m0.part) && has(k) && !exclude.includes(k));
  const score = (k) => { const z = MOVES[k].zone; return (z === step ? 0 : z < step ? 1 + step - z : 5 + z - step) + (MOVES[k].alt ? 0.5 : 0); };
  return pool.sort((a, b) => score(a) - score(b)).slice(0, 3);
}
function moveFor(fam, dt) {
  const st = S.rows[fam].step, d = stepDef(fam, st);
  let id = d[dt];
  if (!has(id)) id = altsFor(id, st, []).find((k) => k !== id) || null;   // 14판: 대신할 동작도 없으면 이 움직임은 오늘 쉼
  if (!id) return null;
  // 13판: '프리웨이트'를 직접 고른 사람은 덤벨 칸 이상에 남는 머신 동작(A날 랫 풀다운, B날 숄더 프레스 머신)도 같은 부위 프리웨이트로
  // 1.1(대표님 11/30 "프리웨이트로 골랐는데 3번이 랫 풀다운(머신)으로 남음"): 경력을 고를 때 저절로 프리웨이트가 된 경우(stylePick 없음)도 같게
  if (st >= 1 && S.prefs.style === 'free' && (S.prefs.stylePick || V11) && kindOf(id) === 'machine') {
    const f = MOVE_ORDER.find((x) => MOVES[x].fam === MOVES[id].fam && MOVES[x].part === MOVES[id].part && kindOf(x) === 'free' && !MOVES[x].alt && has(x));
    if (f) id = f;
  }
  return goalSwap(fam, id, st, dt);
}
/* 1.1 목표별 종목(ROADMAP ④ — 대표님 '목표별 종목 구성 차이도 체감되게'): 스트렝스는 3대 + 밀프 — 엉덩이 접기 프리웨이트 칸은 바벨 데드리프트(없으면 바벨 루마니안),
   덤벨 오버헤드 프레스 자리는 바벨 밀리터리프레스(랙·바벨이 있으면). 독립 점검(안전): 운동이 처음인 사람(경력 '처음')은 프리웨이트를 골라도 바닥 데드리프트·바벨 밀프를 안 줌,
   데드리프트는 A날만(엉덩이 접기 줄은 A·B 같은 동작이라 매번 데드리프트가 되지 않게 — B날은 원래 동작). moveFor와 기구 바꾸기(flipOf, 머신 → 프리웨이트)가 같이 씀 */
function goalSwap(fam, id, st, dt) {
  if (!V11 || S.prefs.goal !== 'strength' || S.prefs.exp < 1 || !id) return id;
  if (fam === 'hinge' && st >= 1 && kindOf(id) === 'free' && dt === 'A') { if (has('bbdl')) return 'bbdl'; if (has('bbrdl')) return 'bbrdl'; }
  if (id === 'ohp' && has('bbohp')) return 'bbohp';
  return id;
}
const nextDt = () => ((S.mode === 'ledger' ? S.sessions.filter((x) => x.mode === 'ledger').length : S.sessions.length) % 2 === 0 ? 'A' : 'B');
const isShort = () => (S.shortPick && S.shortPick.day === today() ? S.shortPick.v : S.prefs.short);
/* 14판 '오늘 시간 [짧게]'(회의 합의 9번): ① 보조 동작 빼기 ② 동작마다 2세트 ③ 그래도 SHORT_MIN분이 넘으면 힙힌지 쉬기 */
const SHORT_MIN = 35;
const setsOfX = (x, short = isShort()) => (x.aux ? AUX.sets : short ? Math.min(2, plan(x.id).sets) : plan(x.id).sets);
/* 14판 보조 동작(대표님 결정 6): 주 4~5일 1개, 6~7일 2개. 칸을 차례로 돌림(돌림 차례 = 지금까지 한 추천 루틴 수) */
/* 1.1 목표별 종목 구성(ROADMAP ④): 근비대 = 작은 근육 보조를 주 1~3회에도 1개 · 체지방 감량 = 코어 1개를 먼저(+ 횟수만큼 보조) ·
   스트렝스 = 보조 없이 큰 동작에 힘을 모음 · 하이브리드 = 보조 없이 큰 동작 둘씩 슈퍼세트(서킷처럼, goalSS). 1.0(V11 꺼짐)은 주 횟수로만 */
function auxN() { const n = AUX.n(S.prefs.perWeek); if (!V11) return n; const g = S.prefs.goal; return g === 'strength' || g === 'hybrid' ? 0 : Math.max(1, n); }
function auxList() {
  const k = auxN(); if (!k) return [];
  const freeFirst = S.prefs.style === 'free' && S.prefs.stylePick, done = S.sessions.filter((x) => x.mode !== 'ledger').length, out = [];
  const add = (slot) => {
    let ids = slot.filter(has);
    if (freeFirst) ids = ids.slice().sort((a, b) => (kindOf(b) === 'free') - (kindOf(a) === 'free'));
    if (ids[0] && !out.some((o) => o.id === ids[0])) out.push({ fam: 'iso', step: MOVES[ids[0]].zone, id: ids[0], aux: true });
  };
  let slots = AUX.slots;
  if (V11 && S.prefs.goal === 'fat') { add(AUX.slots[2]); slots = AUX.slots.filter((x, j) => j !== 2); }   // 코어 칸(크런치 머신·레그 레이즈)
  for (let j = 0; out.length < k && j < slots.length; j++) add(slots[(done * k + j) % slots.length]);
  return out;
}
/* 1.1 하이브리드: 큰 동작을 앞에서부터 둘씩 슈퍼세트(번갈아 하고 쉬기는 한 바퀴 뒤에). 사람이 메뉴에서 끄면 S.ss[동작] = false로 남김 */
function goalSS(list, i) { return V11 && S.prefs.goal === 'hybrid' && S.mode === 'course' && i % 2 === 0 && !!list[i] && !!list[i + 1] && !list[i].aux && !list[i + 1].aux && !list[i].kept && !list[i + 1].kept; }
function ssRaw(list, i) { const x = list[i]; if (!x || i >= list.length - 1) return false; if (x.kept || list[i + 1].kept) return false;   // 1.1: 기구를 바꿔 남긴 조각은 짝 없음
 const v = S.ss[x.id]; if (v === true) return true; if (v === false) return false; return goalSS(list, i); }
/* 1.1: 앞 동작과 이미 짝이면 이 동작은 다음과 묶이지 않음(repair·startSession과 같은 순서). 1.0(V11 꺼짐)은 예전처럼 저장값 그대로 */
function ssOn(list, i) { if (!V11) return ssRaw(list, i); let taken = false; for (let j = 0; j <= i; j++) { const on = !taken && ssRaw(list, j); if (j === i) return on; taken = on; } return false; }
const restFams = (dt = nextDt()) => (S.mode === 'ledger' ? [] : FAMS.filter((f) => !moveFor(f, dt)));
function shortPlan(rows) {
  const two = rows.map((x) => Object.assign({}, x, { aux: false }));
  const long = RL.estMin(two.map((x) => estOne(x, true)), 2) > SHORT_MIN && rows.some((x) => x.fam === 'hinge') && rows.length > 1;
  return { rows: long ? rows.filter((x) => x.fam !== 'hinge') : rows, hinge: long };
}
function todayItems(dt = nextDt(), short = isShort()) {
  if (S.mode === 'ledger' && S.routine) return S.routine[dt].map((id) => ({ fam: MOVES[id].fam, step: MOVES[id].zone, id }));
  const rows = LADDER.map((r) => ({ fam: r.fam, step: S.rows[r.fam].step, id: moveFor(r.fam, dt) })).filter((x) => x.id);
  if (short) return shortPlan(rows).rows;
  return rows.concat(auxList());
}
/* 짧게로 무엇을 줄였는지(카드에 적음): 보조 빼기 · 2세트씩 · 힙힌지 쉬기 */
function shortCuts(dt = nextDt()) {
  if (S.mode === 'ledger') return [];
  const rows = LADDER.map((r) => ({ fam: r.fam, step: S.rows[r.fam].step, id: moveFor(r.fam, dt) })).filter((x) => x.id), out = [];
  if (auxN()) out.push('aux');
  if (rows.some((x) => plan(x.id).sets > 2)) out.push('sets');
  if (shortPlan(rows).hinge) out.push('hinge');
  return out;
}
function estOne(x, short) { const rr = rmFor(x.id); return { rest: restOf(x.id), sets: setsOfX(x, short), bar: MOVES[x.id].eq === 'bar', find: !(S.moves[x.id] && S.moves[x.id].found) && MOVES[x.id].eq !== 'body' && !(rr && rr.kind === 'rec') }; }
function estMin(list, short = isShort()) { return RL.estMin(list.map((x) => estOne(x, short)), 3); }
const rowCount = (fam, step) => new Set(S.sessions.filter((s) => s.mode === 'course' && s.items.some((i) => i.fam === fam && i.step === step)).map((s) => s.day)).size;   // 14.2판: 그 칸에서 운동한 날 수(하루 두 번 = 한 번)
/* 한 칸 올라갈 수 있나(샘플 규칙, data.js UP) */
function rowState(fam) {
  const r = S.rows[fam], s = r.step, next = stepDef(fam, s + 1);
  if (!next || s >= 2) return { top: true };
  const main = stepDef(fam, s).main, n = rowCount(fam, s);
  const c = RL.canPromote(UP[s], n, S.moves[main], plan(main).need);
  return Object.assign(c, { main, next, n, hold: r.hold });
}
/* 14판(대표님 결정 5): 제안에 [지금 그대로]를 고르면 14일 동안 다시 묻지 않음(rows[줄].defer = 고른 날) */
const DEFER_DAYS = 14;
const deferred = (f) => S.rows[f].defer != null && today() - S.rows[f].defer < DEFER_DAYS;
const readyRows = () => (S.mode !== 'course' ? [] : FAMS.filter((f) => { const x = rowState(f); return x.ok && !x.hold && !deferred(f); }));
const anyReady = () => (S.mode !== 'course' ? [] : FAMS.filter((f) => { const x = rowState(f); return x.ok && !x.hold; }));
function rowNeedText(fam) {
  const x = rowState(fam), s = S.rows[fam].step, row = famName(fam);
  if (x.top) return t('need.top', { row });
  if (x.hold) return t('need.hold', { row, step: stepWord(s) });
  // 14판(회의 합의 10번): '바벨 제안까지: 덤벨 벤치 프레스 상한 2번 연속'
  const k = stepName(s + 1), m = nm(x.main), need = UP[s].need === 'top1' ? 1 : plan(x.main).need;
  if (x.ok) return deferred(fam) ? t('need.later', { k, d: dateShort(S.rows[fam].defer + DEFER_DAYS) }) : t('need.ok2', { k });
  const parts = [];
  if (x.left) parts.push(tr('need.left', { n: cnt(x.left, 'times') }));
  if (x.topLeft) parts.push(tr(need > 1 ? 'need.topN' : 'need.top1', { m, k: cnt(need, 'times') }));
  return t('need.head', { k, list: listJoin(parts) });
}
function nearestRow() {
  const cand = FAMS.map((f) => ({ f, x: rowState(f) })).filter((o) => !o.x.top && !o.x.hold && !o.x.ok);
  if (!cand.length) return null;
  return cand.sort((a, b) => b.x.frac - a.x.frac)[0].f;
}

/* ───────── 1.1 1RM 추천(ROADMAP ③) ─────────
   1RM은 이 폰에만(prefs.rm, 종목마다 g 정수 — 단위를 바꿔도 그대로), 넣은 때 prefs.rmAt[종목](ms, 값이 바뀐 종목만 새로 — 다른 종목을 고치거나 [저장]만 눌러도 기록 무게는 그대로). 앱이 1RM을 재게 하지 않고 입력만 받음.
   rec(바벨 스쿼트·벤치): 기록이 없거나, 마지막 기록이 3주 넘었거나, 1RM을 마지막 기록 뒤에 다시 넣었으면 계산값을 첫 세트 무게로(최근 기록 우선).
   ref(덤벨·머신·루마니안): 처음 하는 동작이면 찾기 세트를 참고용 무게에서 시작(1세트 해 보고 앱이 맞춤) */
const RM_STALE = 21;
const rmOf = (k) => { const g = V11 && S.prefs.rm ? S.prefs.rm[k] : 0; return g > 0 ? fromG(g, U()) : null; };
const rmCount = () => (V11 && S.prefs.rm ? RM_LIFTS.filter((k) => S.prefs.rm[k] > 0).length : 0);
const rmSum = () => (rmCount() ? tr('rm.some', { n: rmCount() }) : tr('rm.none'));
function lastRecOf(id) { for (let k = S.sessions.length - 1; k >= 0; k--) if (S.sessions[k].items.some((i) => i.id === id)) return S.sessions[k]; return null; }
function rmFor(id) {
  const map = V11 && RM_MAP[id]; if (!map) return null;
  const one = rmOf(map[0]); if (!one) return null;
  const st = S.moves[id], found = !!(st && st.found), m = MOVES[id], p = plan(id);
  if (map[2] === 'rec') {
    const last = found ? lastRecOf(id) : null;
    const at = S.prefs.rmAt ? S.prefs.rmAt[map[0]] : null;
    if (last && today() - last.day < RM_STALE && !(at > recAt(last))) return null;
    const r = RL.rmKg(one, map[1], p.hi + p.rir[0], m.eq, S.prefs);
    return r && Object.assign(r, { kind: 'rec', b: map[0] });
  }
  if (found) return null;
  const r = RL.rmKg(one, map[1], p.find + 2, m.eq, S.prefs);
  return r && Object.assign(r, { kind: 'ref', b: map[0] });
}

/* ───────── 운동 한 번 만들기 ───────── */
const newSt = (kg) => ({ kg, found: true, first: kg, top: 0, low: 0, tops: 0, top2: false, log: [], last: null, note: null, justUp: false });
const startKg = (id) => { const m = MOVES[id], s = m.start[U()] || 0; return m.eq === 'bar' ? Math.max(s, S.prefs.bar) : RL.snap(s, m.eq, S.prefs) || s; };
/* 세트 횟수 미리 채우기: 지난번 그 세트 횟수(목표 상한을 넘으면 상한), 방금 무게를 올렸으면 하한, 처음이면 상한 */
function prefill(id, st, i) {
  const p = plan(id);
  if (st.justUp) return p.lo;
  if (st.last && st.last.reps) { const r = st.last.reps[i] != null ? st.last.reps[i] : st.last.reps.filter((x) => x != null).pop(); if (r != null) return Math.min(p.hi, r); }
  return p.hi;
}
/* 14판: o.aux = 보조 동작(2세트, 주간 세트 계산에서 뺌), o.sets = 오늘 세트 수(짧게면 2). 정한 세트 수는 nSets에 남겨 무게 찾기 뒤에도 그대로 */
function makeItem(fam, step, id, lighter, from, o = {}) {
  const m = MOVES[id];
  if (m.eq === 'body' && !(S.moves[id] && S.moves[id].found)) S.moves[id] = newSt(0);
  const st = S.moves[id], p = plan(id), n = o.sets || (o.aux ? AUX.sets : p.sets);
  const base = Object.assign({ id, fam, step, finds: [], sets: [], safe: !m.safety, from: from || null, manual: false, lighter: 0, msg: null, nSets: n }, o.aux ? { aux: true } : {});
  const rr = rmFor(id);   // 1.1: 1RM을 넣은 사람
  if (rr && rr.kind === 'rec') { const k = lighter ? RL.lighter(rr.kg, lighter, m.eq, S.prefs, m.inv) : rr.kg; return Object.assign(base, { find: false, kg: k, kg0: k, lighter: k !== rr.kg ? lighter : 0, rm: { p: rr.p, b: rr.b }, sets: Array.from({ length: n }, () => ({ kg: k, reps: p.hi, done: false, rir: null })) }); }   // 8일 넘게 쉬고 온 날은 다른 동작처럼 가볍게
  if (rr && rr.kind === 'ref') return Object.assign(base, { find: true, kg: null, rm: { ref: true, b: rr.b }, finds: [{ kg: rr.kg, reps: p.find, done: false, rir: null }] });
  if (!st || !st.found) return Object.assign(base, { find: true, kg: null, finds: [{ kg: startKg(id), reps: p.find, done: false, rir: null }] });
  let kg = st.kg;
  if (lighter) kg = RL.lighter(kg, lighter, m.eq, S.prefs, m.inv);
  return Object.assign(base, { find: false, kg, kg0: kg, lighter: kg !== st.kg ? lighter : 0, sets: Array.from({ length: n }, (_, i) => ({ kg, reps: prefill(id, st, i), done: false, rir: null })) });
}
const keepO = (it) => ({ aux: it.aux, sets: it.nSets });   // 바꾼 동작도 보조 표시·세트 수는 그대로
/* 슈퍼세트 짝: 운동 중에 켜고 끄면 아직 안 끝난 운동끼리 다시 맞춘다(10판, 메뉴의 휴식·슈퍼세트) */
function repair() {
  if (!S.cur) return;
  const its = S.cur.items;
  for (const x of its) { delete x.pair; delete x.pairOf; }
  for (let i = 0; i < its.length - 1; i++) if (ssOn(its, i) && its[i].pairOf == null) { its[i].pair = i + 1; its[i + 1].pairOf = i; }
}
/* 운동이 없으면 시작(8일 넘게 쉬었으면 가볍게) */
function ensureSession() {
  if (S.cur) return;
  const gap = gapDays();
  if (gap >= 8 && !(S.returnPick && S.returnPick.day === today()) && !(S.done && S.done.day === today())) S.returnPick = { day: today(), steps: RL.returnSteps(gap) };
  startSession();
}
function startSession() {
  const day = today(), dt = nextDt();
  const lighter = S.returnPick && S.returnPick.day === day ? S.returnPick.steps : 0;
  const items = todayItems(dt).map((x) => makeItem(x.fam, x.step, x.id, lighter, null, { aux: x.aux, sets: setsOfX(x) }));
  // 슈퍼세트: 첫 화면에서 '다음 동작과 슈퍼세트'를 켠 동작은 바로 다음 동작과 묶는다(번갈아 하고 쉬는 시간은 한 바퀴 뒤에)
  for (let i = 0; i < items.length - 1; i++) if (ssOn(items, i) && items[i].pairOf == null) { items[i].pair = i + 1; items[i + 1].pairOf = i; }
  S.cur = { day, dt, mode: S.mode, goal: S.prefs.goal, items, idx: 0, rest: null, ask: null, flash: null, ssGo: null, t0: Date.now(), gap: gapDays(day) };
  S.screen = 'work';
}
const restOf = (id) => S.rest[id] || plan(id).rest;   // 동작마다 쉬는 시간(기본값은 목표마다, 첫 화면 동작 줄에서 바꿈)
const curItem = () => S.cur.items[S.cur.idx];
const startRest = (it) => { const sec = restOf(it.id); S.cur.rest = { end: Date.now() + sec * 1000, total: sec, buzzed: false }; };

/* 시작 무게 찾기(샘플 규칙, rules.js findNext): 남은 개수 버튼 하나가 찾기 세트를 끝낸다 */
function findDone(it, v) {
  const f = it.finds.find((x) => !x.done) || it.finds[it.finds.length - 1];
  f.done = true; f.rir = v;
  startRest(it);
  const r = RL.findNext(f.kg, v, it.finds.length, fx(it.id));
  // 4개 이상: 다음 찾기 세트 무게를 올려 둔다(7판 문구 "○kg로 올려요. 1~3개만 더 할 수 있는 무게로.")
  if (r.again) { it.finds.push({ kg: r.kg, reps: f.reps, done: false, rir: null }); it.msg = { k: 'findAgain', id: it.id, kg: r.kg }; return; }
  S.moves[it.id] = newSt(r.kg);
  it.find = false; it.kg = r.kg; it.kg0 = r.kg;   // kg0: 이 운동을 시작한 무게(쉬는 시간에 올리면 운동 끝 화면에 '시작 → 끝 무게')
  it.sets = Array.from({ length: it.nSets || plan(it.id, weekNo(S.cur.day)).sets }, () => ({ kg: r.kg, reps: f.reps, done: false, rir: null }));
  it.msg = { k: r.why === 'heavy' ? 'findHeavy' : 'findOk', id: it.id, kg: r.kg };
}
const progress = (it, day, st) => { const p = plan(it.id, weekIdx(day) + 1); return RL.progress(p, it, st, Object.assign({ need: p.need, pct: p.pct }, fx(it.id)), day); };
/* 1.1 QA: 기구를 바꿔 중간에 끊은 동작(it.cut)은 계획한 세트 수만큼 빈 세트를 붙여 계산 — 1세트만 하고 바꿨는데 '다 채움'으로 무게가 오르지 않게 */
const planIt = (it) => (it.cut > it.sets.length ? Object.assign({}, it, { sets: it.sets.concat(Array.from({ length: it.cut - it.sets.length }, () => ({ done: false, rir: null }))) }) : it);
function predict(it, day) { const st = JSON.parse(JSON.stringify(S.moves[it.id] || newSt(it.kg))); return progress(planIt(it), day, st); }
const whyText = (r) => t(`why.${r.why[0]}`, Object.assign({}, r.why[1], r.why[0] === 'partial' ? { n: cnt(r.why[1].n, 'sets') } : {}));

/* 11판: 운동 시간 = 시작(S.cur.t0)부터 끝낸 때까지. 1분 안이거나 5시간 넘으면(켜 두고 잊은 날) 적지 않는다 */
function durOf(cur) { if (!cur || !Number.isFinite(cur.t0)) return null; const s = Math.round((Date.now() - cur.t0) / 1000); return s >= 60 && s <= 5 * 3600 ? s : null; }
/* 운동 하나를 기록으로 남김(진짜 운동과 '날짜 넘기기' 채우기가 같이 씀) */
function commit(cur, sim) {
  const results = [], items = []; let sets = 0, vol = 0;
  for (const it of cur.items) {
    if (it.find || it.kg == null) continue;
    const done = it.sets.filter((s) => s.done);
    if (!done.length) continue;
    if (!S.moves[it.id]) S.moves[it.id] = newSt(V11 && it.kg0 != null ? it.kg0 : it.kg);   // 1.1: 1RM 계산값으로 바로 시작한 동작은 기록이 없어서 여기서 처음 만듦 — 처음 무게는 시작 무게
    const r = progress(planIt(it), cur.day, S.moves[it.id]);
    results.push(Object.assign({ id: it.id, from: it.kg0 != null ? it.kg0 : it.kg }, r));
    sets += done.length;
    vol += sum(done.map((s) => s.reps * volKg(it.id, s.kg != null ? s.kg : it.kg)));
    // 8판: 세트마다 무게(쉬는 시간에 '4개 이상'으로 올린 날은 세트마다 다름)와 '맞아요?'에 답하지 않은 큰 값(PR에서 뺌)
    const nopr = []; done.forEach((s, k) => { if (prSkip(s)) nopr.push(k); });
    items.push(Object.assign({ id: it.id, fam: it.fam, step: it.step, kg: it.kg, reps: done.map((s) => s.reps), ws: done.map((s) => (s.kg != null ? s.kg : it.kg)) }, nopr.length ? { nopr } : {}, it.aux ? { aux: true } : {}));
  }
  if (!sets) return null;
  const rec = { id: GymStore.uuid(), day: cur.day, dt: cur.dt, mode: cur.mode, items, sets, vol: Math.round(vol), sim: !!sim, ret: cur.gap >= 8 ? cur.gap : 0, dur: sim ? null : durOf(cur), at: sim ? cur.day * 864e5 : Date.now() };
  rec.mn = monthNo(rec.day, rec.at);   // 14.2판: 그달 몇 번째(오운완 카드 번호)
  S.sessions.push(rec);
  return { rec, results };
}
function finishSession() {
  const out = commit(S.cur, false);
  S.cur = null; S.returnPick = null; S.undo = null;
  if (!out) { S.screen = 'home'; save(); render(true); toast(tr('done.empty')); return; }
  const wi = weekIdx(out.rec.day);
  chalReward();
  S.done = { day: out.rec.day, mode: out.rec.mode, week: wi + 1, nth: workIn(wi), total: S.sessions.length, sets: out.rec.sets, vol: out.rec.vol, ret: out.rec.ret, results: out.results,
    dur: out.rec.dur, mn: out.rec.mn, at: Date.now(),   // 14.2판: '11월 N번째 오운완'의 N = 그달 몇 번째(다른 종목 포함, 같은 날 두 번째는 다음 번호)
    items: out.rec.items.map((i) => ({ id: i.id, sets: i.reps.length })),   // 오운완 카드: 오늘 실제로 한 세트만(찾기 세트·안 한 세트 빼고)
    prOn: true };   // 8판: 이 운동은 PR을 셈(7판까지 끝낸 운동 화면에는 '오늘 PR'·카드 딱지를 붙이지 않는다)
  S.dones = S.dones.filter((x) => x.day === S.done.day).concat([S.done]).slice(-20);   // 14판: 하루 두 번이면 오운완 카드도 두 장(오늘 것만 남김). 14.2판: 세 장 제한 → 그날 기록 전부(20장까지)
  S.share = null; S.shareSel = 'w' + S.done.at;
  if (!adAvail('inter')) { afterAd(); return; }
  S.screen = 'ad'; S.adUntil = Date.now() + 3000;
  save(); render(true);
}
function afterAd() { S.screen = readyRows().length ? 'promote' : 'home'; promoAnimated = false; save(); render(true); }

/* ───────── PR(개인 최고 기록, 8판) ─────────
   기록(S.sessions)에서 그때그때 센다(따로 저장하지 않음). 그래서 6·7판에 쌓인 기록도 처음 열 때부터 PR이 되고, 되돌리기·kg/lb 바꾸기가 저절로 맞는다.
   축하는 진짜 운동에서 세트를 끝낸 그 순간에만(setDone → prOnSet). 지난 기록을 처음 읽을 때나 '날짜 넘기기'로 채울 때는 축하하지 않는다.
   - 지난 운동에 그 동작 기록이 없으면(처음 하는 동작) 기준만 잡고 축하하지 않는다(임시 기준).
   - 지나치게 큰 값은 축하 전에 '맞아요?'(S.cur.prAsk). 답하지 않고 다음 세트로 가면 그 세트는 PR에서 뺀다(chk 'no', 기록 nopr). */
const prSkip = (s) => s.chk === 'ask' || s.chk === 'no';
const prM = (id) => MOVES[id] || {};
/* 지난 운동 기록의 세트들. 8판 기록은 세트마다 무게(ws), 6·7판 기록은 그날 무게(kg) 하나 */
function prEntries(id, sessions = S.sessions) {
  const out = [];
  for (const x of sessions) for (const i of x.items) {
    if (i.id !== id || !Array.isArray(i.reps)) continue;
    i.reps.forEach((r, k) => { if (i.nopr && i.nopr.includes(k)) return; out.push({ w: Array.isArray(i.ws) && i.ws[k] != null ? i.ws[k] : i.kg, r, day: x.day }); });
  }
  return out;
}
/* 지금 운동에서 이미 끝낸 세트(찾기 세트·확인 안 한 큰 값 빼고). skip: 지금 견주는 그 세트 */
function curEntries(id, skip) {
  const out = []; if (!S.cur) return out;
  for (const it of S.cur.items) {
    if (it.id !== id || it.find) continue;
    for (const s of it.sets) if (s.done && s !== skip && !prSkip(s)) out.push({ w: s.kg != null ? s.kg : it.kg, r: s.reps, day: S.cur.day });
  }
  return out;
}
const prBestOf = (id, entries) => RL.prBest(entries, prM(id).eq, prM(id).inv);
/* PR에 쓰는 무게 글: 덤벨은 '한 손 20kg', 맨몸은 '+10kg'(안은 원판), 나머지는 '60kg' */
const prW = (id, w) => (prM(id).eq === 'body' ? `+${kgs(w)}${U()}` : wtext(id, w));
const e1fmt = (v) => `${kgs(v)}${U()}`;   // 추정 1RM도 무게처럼 소수 한 자리
/* 세트 하나를 지난 기록 + 오늘 앞선 세트와 견줌 */
function prFor(it, s) {
  const m = prM(it.id), past = prEntries(it.id), w = s.kg != null ? s.kg : it.kg;
  const prev = prBestOf(it.id, past.concat(curEntries(it.id, s)));
  const c = RL.prCheck(prev, { w, r: s.reps }, m.eq, m.inv, { first: !prBestOf(it.id, past).top, ref: it.kg0, unit: U() });
  return c && Object.assign(c, { id: it.id, w0: w, r0: s.reps, prev });
}
/* 세트 끝: 축하할 PR이면 그 정보를, 아니면 null. 지나치게 크면 축하하지 않고 '맞아요?'를 띄울 자리를 남긴다 */
function prOnSet(mi, i) {
  const it = S.cur.items[mi], s = it && it.sets[i]; if (!s || it.find) return null;
  const c = prFor(it, s); if (!c) return null;
  if (c.odd) { s.chk = 'ask'; S.cur.prAsk = { m: mi, i, first: c.first }; return null; }
  return !c.first && (c.w || c.e) ? c : null;
}
/* 운동 끝 화면·오운완 카드의 '오늘 PR': 그날 기록을 그 전 기록과 견줌(처음 하는 동작은 빼고) */
function donePRs(d = S.done) {
  if (!d || !d.prOn) return [];
  const rec = S.sessions[d.total - 1]; if (!rec || rec.day !== d.day) return [];
  const before = S.sessions.slice(0, d.total - 1), seen = new Set(), out = [];
  for (const i of rec.items) {
    if (seen.has(i.id) || !MOVES[i.id]) continue; seen.add(i.id);
    const prev = prBestOf(i.id, prEntries(i.id, before)); if (!prev.top) continue;
    const now = prBestOf(i.id, prEntries(i.id, [rec]));
    if (now.top && now.top.w > prev.top.w + 1e-9) out.push({ id: i.id, kind: 'w', w: now.top.w, r: now.top.r });
    else if (now.e1 && prev.e1 && now.e1.v > prev.e1.v + 1e-9) out.push({ id: i.id, kind: 'e', w: now.e1.w, r: now.e1.r, v: now.e1.v });
  }
  return out;
}
/* 기록 화면 PR 목록: 동작마다 가장 무거운 무게와 추정 1RM(날짜) */
function prRows() {
  const oi = (id) => { const i = MOVE_ORDER.indexOf(id); return i < 0 ? 99 : i; };
  const ids = [...new Set(S.sessions.flatMap((x) => x.items.map((i) => i.id)))].filter((id) => MOVES[id]).sort((a, b) => oi(a) - oi(b));
  return ids.map((id) => ({ id, b: prBestOf(id, prEntries(id)) })).filter((x) => x.b.top);
}
/* 축하 띠(#prpop): 화면 위, 원판 불씨 그림 + 'NEW PR' + 한 줄 + 숫자. 1.8초 뒤 저절로 닫히고 누르면 바로 닫힘.
   쉬는 시간 타이머를 가리면 그만큼 화면을 내려 타이머가 띠 아래에 보이게 한다. 빛 번짐·폭죽 없음 */
const PR_MS = 1800, PR_IMG = 'media/cheer-128.webp';
const prEl = document.createElement('div');
prEl.id = 'prpop'; prEl.hidden = true; prEl.setAttribute('role', 'status'); prEl.setAttribute('aria-live', 'polite');
document.body.appendChild(prEl);
try { new Image().src = PR_IMG; } catch (e) { /* 미리 받기 실패해도 띠는 뜬다 */ }
let prT = 0, prLast = null;
function prSay() { const a = lookup(LANG, 'pr.say') || lookup('ko', 'pr.say'); const k = (S.prSay || 0) % a.length; S.prSay = k + 1; return a[k]; }
/* 숫자 두 줄: '레그 프레스 60kg × 8' / '이전 55kg'(무게 PR) 또는 '추정 1RM 73.3kg, 이전 70kg'(추정 1RM PR) */
function prText(c) {
  return [tr('pr.line', { m: nm(c.id), w: prW(c.id, c.w0), r: c.r0 }),
    c.w ? tr('pr.prevW', { w: prW(c.id, c.prev.top.w) }) : tr('pr.prevE', { e: e1fmt(c.v), p: e1fmt(c.prev.e1.v) })];
}
function prBuzz() {
  try { if (navigator.vibrate) navigator.vibrate([40, 60, 40]); } catch (e) { /* 진동이 없는 기기 */ }
  try { const H = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Haptics; if (H && H.notification) H.notification({ type: 'SUCCESS' }); else if (H && H.impact) H.impact({ style: 'MEDIUM' }); } catch (e) { /* 진동이 없는 틀 */ }
}
function prShow(c) {
  if (!c) return;
  const [a, b] = prText(c);
  prEl.innerHTML = `<div class="prin" data-act="prclose" aria-label="${t('pr.close')}"><span class="prdisc" aria-hidden="true"><img src="${PR_IMG}" alt="" width="64" height="64"></span><div class="prtx"><p class="prhead">${t('pr.head')}</p><p class="prsay">${esc(prSay())}</p><p class="prnum">${esc(a)}</p><p class="prprev">${esc(b)}</p></div></div>`;
  clearTimeout(toastT); toastEl.hidden = true;   // 알림 띠(#toast)와 겹치지 않게
  prEl.hidden = false; prEl.classList.remove('go'); void prEl.offsetWidth; prEl.classList.add('go');
  clearTimeout(prT); prT = setTimeout(prHide, PR_MS);
  prBuzz(); save();
  prAvoid(); setTimeout(prAvoid, 450);   // 쉬는 시간 칸으로 부드럽게 내려가는 것(focusEl)이 끝난 뒤 한 번 더
}
function prHide() { clearTimeout(prT); prT = 0; prEl.hidden = true; prEl.innerHTML = ''; }
function prAvoid() {
  if (prEl.hidden) return;
  const box = document.getElementById('restBox'); if (!box || box.closest('.dock')) return;   // 10판: 휴식 타이머는 아래 고정
  const r = box.getBoundingClientRect(), pb = prEl.getBoundingClientRect().bottom + 8;
  if (r.top < pb && r.bottom > 0) window.scrollBy(0, r.top - pb);
}
/* '맞아요?' 칸이 같은 동작 화면에 뜨면 그 칸과 바로 아래 쉬는 시간 타이머가 함께 보이게 화면을 옮긴다(둘이 다 안 들어가면 '맞아요?' 칸을 위에).
   다음 동작으로 넘어간 경우엔 칸이 화면 맨 위라 옮기지 않는다 */
function prAskFocus() {
  const q = S.cur && S.cur.prAsk, a = document.getElementById('prAsk');
  if (!q || !a || q.m !== S.cur.idx) return;
  const r = a.getBoundingClientRect(), box = document.getElementById('restBox'), rb = box && !box.closest('.dock') ? box.getBoundingClientRect() : null;
  const dock = document.querySelector('#app .dock'), lim = (dock ? dock.getBoundingClientRect().top : innerHeight) - 8, top = 16;
  const bottom = rb && rb.top >= r.top ? rb.bottom : r.bottom;
  const d = bottom - r.top <= lim - top ? (r.top + bottom) / 2 - (top + lim) / 2 : r.top - top;
  if (Math.abs(d) >= 1) window.scrollBy({ top: d, behavior: REDUCE ? 'auto' : 'smooth' });
}
/* '맞아요?' 칸: 같은 동작이면 쉬는 시간 위, 다음 동작으로 넘어갔으면 화면 맨 위(다음 무게 줄 옆) */
function prAskBlock(where) {
  const q = S.cur && S.cur.prAsk; if (!q) return '';
  const it = S.cur.items[q.m], s = it && it.sets[q.i];
  if (!s || !s.done || s.chk !== 'ask') return '';
  if ((where === 'top') !== (q.m !== S.cur.idx)) return '';
  return `<div class="prask gap16" id="prAsk"><p class="t16 w6">${t('pr.askT', { m: nm(it.id), w: prW(it.id, s.kg), r: s.reps })}</p><p class="sub">${t(q.first ? 'pr.askS0' : 'pr.askS')}</p><div class="btns gap8"><button class="btn2" data-act="prok">${t('pr.yes')}</button><button class="tl" data-act="prfix">${t('pr.fix')}</button></div></div>`;
}

/* ───────── 시안 확인용 날짜 넘기기: 같은 규칙으로 운동을 채워 넣는다(7판: 기구 칸 번호 저장만 뺌, 숫자는 목표 계획을 따름) ───────── */
function simSession(day) {
  const dt = nextDt(), list = todayItems(dt, false), f = U() === 'lb' ? 2.20462 : 1;   // 14판: 보조 동작도 채움(GROW가 없으면 0.02)
  const items = [];
  for (const { fam, step, id, aux } of list) {
    const m = MOVES[id];
    if (m.eq === 'body' && !(S.moves[id] && S.moves[id].found)) S.moves[id] = newSt(0);
    const k = S.moves[id] ? S.moves[id].log.length : 0;
    const cap = (CAP[id] || 20) * f * (1 + (GROW[m.fam] || 0.02) * k);
    if (!S.moves[id] || !S.moves[id].found) {
      const step0 = stepOf(id); let kg = startKg(id);
      while (kg + step0 <= cap * 0.8) kg = rnd(kg + step0);
      S.moves[id] = newSt(kg);
    }
    const p = plan(id, weekIdx(day) + 1), kg = S.moves[id].kg, n = aux ? AUX.sets : p.sets;
    let reps;
    if (m.eq === 'body' && !kg) reps = Array.from({ length: n }, (_, i) => Math.min(p.hi, Math.floor(12 + k * 0.6 - i * 0.8)));
    else { const poss = 10 + (cap - kg) / (cap * 0.03); reps = Array.from({ length: n }, (_, i) => Math.max(p.lo - 3, Math.min(p.hi, Math.floor(poss - 2 - 0.8 * i - (day % 5 === 0 ? 1 : 0))))); }
    items.push(Object.assign({ id, fam, step, find: false, kg, finds: [], sets: reps.map((r) => ({ kg, reps: r, done: true, rir: 2 })), safe: true }, aux ? { aux: true } : {}));
  }
  commit({ day, dt, mode: S.mode, items, gap: gapDays(day) }, true);
}
/* 13판: 한 줄의 칸을 사람이 직접 바꿈(머신 ↔ 프리웨이트). 머신으로 내리면 그 줄은 '머무르기'(다음 칸 권유를 안 띄움), 프리웨이트로 올리면 머무르기를 풂.
   프리웨이트에서 머신으로 갈 때 있던 칸(덤벨·바벨)을 기억해 두었다가 다시 프리웨이트로 오면 그 칸으로 */
function setRowStep(fam, step, day) {
  const r = S.rows[fam]; if (r.step === step) return false;
  if (r.step > 0) r.freeStep = r.step;
  r.step = step; r.hold = step === 0; r.defer = null; r.log.push({ step, day, manual: true });
  return true;
}
function applyStyle(style) {
  const st = styleSteps(style, S.prefs.exp, Object.fromEntries(FAMS.map((f) => [f, S.rows[f].step || S.rows[f].freeStep || 0])));
  let ch = false; for (const f of FAMS) ch = setRowStep(f, st[f], today()) || ch;
  S.prefs.style = style; S.prefs.stylePick = true;
  refreshCur(true);   // 루틴 위 고르기는 줄 옆에서 직접 바꾼 동작까지 새 칸으로
  return ch;
}
/* 아직 세트를 하나도 안 한 오늘 운동은 줄의 새 칸에 맞춰 다시 만든다(한 세트라도 한 동작·직접 바꾼 동작은 그대로) */
function refreshCur(all) {
  if (!S.cur || S.mode !== 'course') return;
  const want = todayItems(S.cur.dt), wa = want.filter((x) => x.aux), wm = want.filter((x) => !x.aux); let ai = 0;
  S.cur.items = S.cur.items.map((it) => {
    const w = it.aux ? wa[ai++] : wm.find((x) => x.fam === it.fam);
    if (!w || (it.from && !all) || it.sets.some((x) => x.done) || it.finds.some((x) => x.done) || (w.id === it.id && w.step === it.step && !it.from)) return it;
    return makeItem(w.fam, w.step, w.id, it.lighter || 0, null, { aux: w.aux, sets: setsOfX(w) });
  });
  repair();
}
/* 13판: 이 동작의 머신 ↔ 프리웨이트 짝. 단계표 줄의 오늘 동작이면 그 줄의 다른 칸, 아니면 같은 줄(작은 근육은 같은 부위)에서 반대 종류.
   돌려주는 값: { id, step, row(줄 칸을 바꾸는지) } 또는 null(짝이 없음: 프리웨이트가 없는 동작 등) */
function flipOf(id, fam, step, dt, exclude = []) {
  const k = kindOf(id); if (k === 'body') return null;
  const want = k === 'free' ? 'machine' : 'free', lad = FAMS.includes(fam) && rowOf(fam);
  if (lad && S.mode === 'course' && step === S.rows[fam].step && MOVES[id].zone === step) {
    const ns = want === 'free' ? freeStep(fam, S.prefs.exp, S.rows[fam].freeStep, false) : 0, d = stepDef(fam, ns);   // 14판: 머신 → 프리웨이트는 덤벨로(바벨은 조건을 거쳐서)
    if (d && ns !== step) {
      let nid = d[dt];
      if (!has(nid) || kindOf(nid) !== want) nid = altsFor(nid, ns, exclude).find((x) => kindOf(x) === want) || null;
      if (V11 && want === 'free') { const g = goalSwap(fam, nid, ns, dt); if (g && !exclude.includes(g)) nid = g; }   // 1.1: 스트렝스 바벨 동작으로
      if (nid && !exclude.includes(nid)) return { id: nid, step: ns, row: true };
    }
  }
  const m0 = MOVES[id];
  const pool = MOVE_ORDER.filter((x) => x !== id && MOVES[x].fam === m0.fam && (m0.fam !== 'iso' || MOVES[x].part === m0.part) && kindOf(x) === want && has(x) && !exclude.includes(x));
  const same = pool.filter((x) => MOVES[x].part === m0.part);
  let nid = (same.length ? same : pool).sort((a, b) => (MOVES[a].alt ? 1 : 0) - (MOVES[b].alt ? 1 : 0))[0];
  // 1.1(대표님 11/30 "데드리프트를 머신 → 프리웨이트로 되돌릴 때 당일도 바벨 데드리프트로"): 그 칸이 원래 스트렝스 바벨 동작이면 그것으로
  if (V11 && want === 'free' && nid && lad) { const g = goalSwap(fam, nid, S.rows[fam].step, dt); if (g && g !== nid && !exclude.includes(g) && MOVES[g].fam === m0.fam) nid = g; }
  return nid ? { id: nid, step: MOVES[nid].zone, row: false } : null;
}
function promoteRow(fam, day) { const r = S.rows[fam]; r.step += 1; r.log.push({ step: r.step, day }); r.defer = null; r.hold = false; }
function rebuild(target) {
  const prefs = S.prefs, health = S.health, body = S.body;   // 설정과 몸 정보는 남긴다
  const D = { d1: 9, b1: 39, w10: 66, end: COURSE_DAYS }[target];
  S = fresh(prefs); S.health = health; S.body = body;
  S.start = realDay() - D; S.rows = freshRows(S.start);
  const plan = { 1: [2], 2: [1, 4], 3: [0, 2, 4], 4: [0, 1, 3, 5], 5: [0, 1, 2, 4, 5], 6: [0, 1, 2, 3, 4, 5], 7: [0, 1, 2, 3, 4, 5, 6] }[S.prefs.perWeek] || [0, 2, 4];   // 13판: 주 1~7회
  for (let d = S.start; d < S.start + D; d++) {
    const wi = weekIdx(d), dd = d - S.start - wi * 7;
    if (wi >= 2 && target !== 'd1') for (const f of FAMS) if (S.rows[f].step === 0) promoteRow(f, d);
    if (target !== 'b1' && wi >= 6 && S.rows.squat.step === 1) { S.seen.squat = true; promoteRow('squat', d); }
    if (target !== 'b1' && wi >= 7 && S.rows.push.step === 1) { S.seen.push = true; promoteRow('push', d); }
    let days = plan;
    if (wi === 3 || wi === 8) days = plan.slice(0, Math.max(1, plan.length - (wi === 8 ? 2 : 1)));   // 바빴던 주
    if (target === 'd1' && S.sessions.length >= 3) days = [];
    if (days.includes(dd)) simSession(d);
    else if ((wi === 3 || wi === 8) && dd === plan[plan.length - 1]) S.skips.push(d);
  }
  const patch = (id, reps, extra) => { const st = S.moves[id]; if (!st) return; Object.assign(st, { justUp: false, last: { kg: st.kg, reps } }, extra); };
  if (target === 'd1') {
    // 다음 운동을 마치면 '앉았다 일어나기' 줄만 덤벨 칸으로 올라갈 수 있게
    patch('legpress', [15, 15], { tops: 0, top: 0 });
    for (const id of ['chest', 'shoulder', 'lat', 'row']) patch(id, [11, 10], { tops: 0, top: 0 });
    patch('backext', [14, 13], { tops: 0, top: 0 });
  }
  if (target === 'b1') {
    // 다음 운동을 마치면 '앉았다 일어나기' 줄만 바벨 칸으로
    patch('goblet', [12, 12, 12], { top: 1, top2: false });
    patch('dbbench', [11, 10, 10], { top: 0, top2: false });
  }
  S.onb = -1; S.screen = 'home';
}
function jump(kind) {
  S.cur = null; S.done = null; S.undo = null;
  if (kind === 'reset') { const lang = S.prefs.lang, theme = S.prefs.theme; S = fresh(); S.prefs.lang = lang; S.prefs.theme = theme; }
  else if (kind === 'day') S.offset += 1;
  else if (kind === 'away') S.offset += 10;
  else if (kind === 'week') { const td = today(); for (const d of [td + 1, td + 4]) simSession(d); S.offset += 7; }
  else rebuild(kind);
  if (S.onb === -1) S.screen = 'home';
  chalReward();
  save(); closeSheet(); applyPrefs(); render(true);
  toast(kind === 'reset' ? tr('demo.resetDone') : tr('demo.moved', { d: dateLong(today()) }));
}

/* ───────── 단위 바꾸기(kg ↔ lb): 기록과 무게를 모두 새 단위의 한 칸에 맞춘다 ───────── */
/* 13판(대표님 "운동 화면 무게 옆에 kg ↔ lb 1탭, 내부 g 정수 저장으로 환산 오차 없이"): 무게 칸마다 g 정수를 같이 남긴다(칸 이름 + '_g').
   화면·계산은 지금 단위 값(0.1 단위) 그대로 쓰고, 단위를 바꿀 때는 g에서 새 단위 값을 다시 만든다. 지금 값이 g에서 나온 값과 다르면(사람이 고쳤거나 새로 적음)
   그 값으로 g를 새로 잡는다. 그래서 kg ↔ lb를 몇 번 오가도 기록·추천 무게·PR이 처음 값 그대로 돌아온다(12판까지는 바꿀 때마다 0.1 단위로 다시 반올림). */
// 불러올 때(normalize) 먼저 쓰이므로 끌어올려지는 함수로 둔다(const면 정의 전이라 멈춤)
function gPer(u) { return u === 'lb' ? 453.59237 : 1000; }
function toG(v, u) { return Math.round(v * gPer(u)); }
function fromG(g, u, whole) { return whole ? Math.round(g / gPer(u)) : RL.round1(g / gPer(u)); }
/* opt.whole: 정수(볼륨), opt.eq: 앞으로 들 무게(추천·안 한 세트·다음 무게)면 그 장비 — 처음 적은 단위(칸 이름 + '_u')로 볼 땐 g 그대로,
   다른 단위로 볼 땐 그 단위의 장비 칸에 맞춤(8판처럼 머신 10lb·빈 봉 45lb). 그래서 55kg → 120lb → 다시 55kg, 52.5kg → 120lb → 다시 52.5kg */
var gPU = null;   // 단위마다 prefs({ unit, bar, … }) — 기구 칸 맞추기에 씀. 불러올 때(normalize) 먼저 쓰이므로 let이 아니라 var
function gOne(o, k, from, to, opt = {}) {
  if (!o || typeof o !== 'object') return;
  const v = o[k], gk = k + '_g', uk = k + '_u';
  if (v == null || !Number.isFinite(v)) { delete o[gk]; delete o[uk]; return; }
  const view = (u) => {
    const org = o[uk], raw = fromG(o[gk], org, opt.whole);
    if (u === org) return raw;
    return opt.eq && gPU ? RL.convW(raw, org, u, opt.eq, gPU[u]) : fromG(o[gk], u, opt.whole);
  };
  if (!Number.isFinite(o[gk]) || !['kg', 'lb'].includes(o[uk]) || view(from) !== v) { o[gk] = toG(v, from); o[uk] = from; }
  if (to) o[k] = view(to);
}
function gArr(o, k, from, to) {
  const a = o && o[k]; if (!Array.isArray(a)) return;
  const gk = k + '_g', g = Array.isArray(o[gk]) && o[gk].length === a.length ? o[gk] : [];
  o[gk] = a.map((v, i) => (v == null || !Number.isFinite(v) ? null : Number.isFinite(g[i]) && fromG(g[i], from) === v ? g[i] : toG(v, from)));
  if (to) o[k] = o[gk].map((x) => (x == null ? null : fromG(x, to)));
}
function gItem(it, from, to) { const eq = MOVES[it.id] ? MOVES[it.id].eq : null; gOne(it, 'kg', from, to, { eq }); gOne(it, 'kg0', from, to); for (const x of (it.sets || []).concat(it.finds || [])) gOne(x, 'kg', from, to, x.done ? {} : { eq }); }
/* 상태 st의 무게 칸 전부. to가 없으면 g만 채운다(불러올 때) */
function gWalk(st, from, to) {
  const P = st.prefs || {}, bi = Math.max(0, RL.UNIT[from].bars.indexOf(P.bar));
  gPU = { kg: Object.assign({}, P, { unit: 'kg', bar: RL.barFor('kg', bi) }), lb: Object.assign({}, P, { unit: 'lb', bar: RL.barFor('lb', bi) }) };
  for (const [id, m] of Object.entries(st.moves || {})) { const eq = MOVES[id] ? MOVES[id].eq : null; gOne(m, 'kg', from, to, { eq }); gOne(m, 'first', from, to); for (const l of m.log || []) gOne(l, 'kg', from, to); gOne(m.last, 'kg', from, to); gOne(m.note, 'kg', from, to, { eq }); gOne(m.note, 'from', from, to); }
  for (const x of st.sessions || []) { for (const i of x.items) { gOne(i, 'kg', from, to); gArr(i, 'ws', from, to); } gOne(x, 'vol', from, to, { whole: true }); }
  if (st.cur) for (const it of st.cur.items) {
    gItem(it, from, to);
    if (it.prev) { try { const o = JSON.parse(it.prev); gItem(o, from, to); it.prev = JSON.stringify(o); } catch (e) { delete it.prev; } }
  }
  if (V11) for (const x of st.dones || []) if (x !== st.done) gOne(x, 'vol', from, to, { whole: true });   // 1.1 QA: 카드에 총 볼륨이 다시 나와서
  if (st.done) { gOne(st.done, 'vol', from, to, { whole: true }); for (const r of st.done.results || []) { gOne(r, 'kg', from, to, { eq: MOVES[r.id] ? MOVES[r.id].eq : null }); gOne(r, 'from', from, to); } }
  if (st.cur && st.cur.flash && st.cur.flash.r) gOne(st.cur.flash.r, 'kg', from, to, { eq: MOVES[st.cur.flash.id] ? MOVES[st.cur.flash.id].eq : null });
}
function setUnit(to) {
  const from = U(); if (from === to || !['kg', 'lb'].includes(to)) return;
  const P = S.prefs, barIdx = Math.max(0, RL.UNIT[from].bars.indexOf(P.bar));
  gWalk(S, from, to);
  if (S.cur) for (const it of S.cur.items) it.rirUp = null;
  S.undo = null;   // 되돌리기 사진은 예전 단위라 버림
  P.unit = to; P.bar = RL.barFor(to, barIdx);
}

/* ───────── 화면 조각 ───────── */
const ICON = {
  back: '<svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M14 4 7 11l7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  check: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5 10 17.5 19 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  close: '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5 5 15" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  go: '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  info: '<svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M11 10v5.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="11" cy="7" r="1.25" fill="currentColor"/></svg>',
  more: '<svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><circle cx="5" cy="11" r="1.8" fill="currentColor"/><circle cx="11" cy="11" r="1.8" fill="currentColor"/><circle cx="17" cy="11" r="1.8" fill="currentColor"/></svg>',
  pause: '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3v10M11 3v10" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
  play: '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.2v9.6L13 8z" fill="currentColor"/></svg>',
  // 11판: 연구 근거(책), 오운완 카드(사진기), 아래 메뉴 넷(아령·체중계·달력·조절 막대). 선 그림만, 이모지 없음
  swap: '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 5.5h10M10 3l2.5 2.5L10 8M13.5 10.5h-10M6 8l-2.5 2.5L6 13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  book: '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4.6C3 3.7 3.7 3 4.6 3H9v13H4.6c-.9 0-1.6.7-1.6 1.4zM17 4.6c0-.9-.7-1.6-1.6-1.6H11v13h4.4c.9 0 1.6.7 1.6 1.4z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
  cam: '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><rect x="2.5" y="6" width="15" height="11" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="10" cy="11.5" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M7 6l1.3-2.5h3.4L13 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
  tHome: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6M7 6.5v11M17 6.5v11M20 9v6M7 12h10" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  again: '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6M7 6.5v11M17 6.5v11M20 9v6M7 12h10" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',   // 14.2판: [한 번 더 운동하기](아래 메뉴 '오늘 운동'과 같은 아령, 사진기 단추와 같은 20px)
  tBody: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 11a4.5 4.5 0 0 1 8 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M12 11l1.8-2.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  tRec: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3.5 10h17M8.5 3v4M15.5 3v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="7" y="13" width="3" height="3" rx=".6" fill="currentColor"/><rect x="14" y="13" width="3" height="3" rx=".6" fill="currentColor"/></svg>',
  tSet: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="9" cy="7" r="2.3" fill="var(--card)" stroke="currentColor" stroke-width="2"/><circle cx="15.5" cy="12" r="2.3" fill="var(--card)" stroke="currentColor" stroke-width="2"/><circle cx="8" cy="17" r="2.3" fill="var(--card)" stroke="currentColor" stroke-width="2"/></svg>'
};
const infoBtn = (k) => `<button class="ib" data-act="why" data-k="${k}" aria-label="${t('ui.why')}">${ICON.info}</button>`;
const backBar = (title, act, whyK) => `<div class="bar"><button class="ib" data-act="${act || 'home'}" aria-label="${t('ui.back')}">${ICON.back}</button><span class="ttl">${title}</span>${whyK ? `<span class="end">${infoBtn(whyK)}</span>` : ''}</div>`;
/* 움직이는 자세 그림: 누르면 멈춤/다시 움직임(7판, 움직임이 싫은 사람용. 이 앱이 켜져 있는 동안만 기억) */
let figPaused = false;
const figTap = (svg) => `<button class="ib figtap" data-act="figpause" aria-pressed="${figPaused}" aria-label="${t(figPaused ? 'fig.play' : 'fig.pause')}">${svg}<span class="figst" aria-hidden="true">${figPaused ? ICON.play : ICON.pause}</span></button>`;
/* 사용법(7판, 대표님 "기구 맞추기 대신 기구 사용법"): 맞추기(몸 기준 높이)·준비 → 하기 → 주의. 체스트 프레스는 맞추는 영상도 */
/* 13판(대표님 "사용법 · 맞추기 · 하기 · 주의 → 세팅(의자·그립) / 동작 포인트 / 흔한 실수 3단, 코치 말투로"): 세팅 한 줄, 동작 포인트 두 줄(i18n mv.<동작>.tip),
   흔한 실수는 실수 그림과 짝인 miss·fix 그대로 + '그림으로 보기'. tip이 없는 동작(새로 더할 때)은 예전 use 세 줄로 채움 */
function useBlock(id, o = {}) {   // 14판: o.noErr = 흔한 실수 칸 빼기(단계 제안 화면은 아래 '흔한 실수'가 따로 있음)
  const tp = lookup(LANG, `mv.${id}.tip`) || lookup('ko', `mv.${id}.tip`), u = lookup(LANG, `mv.${id}.use`) || lookup('ko', `mv.${id}.use`) || [];
  const set = tp ? tp.set : u[0] || '', pts = tp ? tp.pt : u.slice(1);
  const sec = (k, body) => `<div class="tip-${k}"><dt>${t('tip.' + (V11 && k === 'set' ? (['machine', 'assist'].includes(MOVES[id].eq) ? 'setM' : 'setF') : k))}</dt><dd>${body}</dd></div>`;   // 1.1 QA: 고블릿 스쿼트에 '세팅 (의자·그립)'이 붙던 것
  const err = `<b>${t(`mv.${id}.miss`)}</b><span>${t(`mv.${id}.fix`)}</span>${MOVES[id].fig ? `<button class="tl s" data-act="mistake" data-id="${id}">${t('tip.see')}</button>` : ''}`;
  return `<div class="use gap16"><dl>${sec('set', esc(set))}${sec('pt', `<ul>${pts.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`)}${o.noErr ? '' : sec('err', err)}</dl>${MOVES[id].vids ? `<button class="tl s" data-act="vids" data-id="${id}">${t('vid.open')}</button>` : ''}</div>`;
}
/* RepDB 그림(2026-12-01 대표님 1안: 투명 애니메이션 WebP + 시작/끝 정지컷, REPDB_APPLY_GUIDE.md): 있으면 에셋, 없으면 지금의 SVG(figures.js).
   알파 애니메이션 WebP는 CSS로 멈출 수 없어 figTap(멈춤 단추)으로 감싸지 않음 → '동작 줄이기'를 켠 기기는 정지컷 */
const ART = G.ART || { webp: new Set(), mp4: new Set(), still: new Set() }, ART_BASE = 'media/ex/';
const reduceMotion = () => { try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; } };
const artStill = (id, label, which) => {
  if (!id || !ART.still.has(id)) return null;
  const w = which === 'peak' ? 'peak' : 'start';
  return `<img class="fig still arimg" src="${ART_BASE}still/${id}-${w}.webp" alt="${label}" width="256" height="256" loading="lazy" decoding="async">`;
};
const artAnim = (id, label) => {
  if (!id || !ART.webp.has(id)) return null;
  if (reduceMotion()) return artStill(id, label, 'start').replace('fig still arimg', 'fig arimg');
  return `<img class="fig arimg" src="${ART_BASE}webp/${id}.webp" alt="${label}" width="512" height="512" decoding="async">`;
};
const artGuide = (id, label) => {   // 1.1 가이드: 시작-끝 두 컷을 나란히(FIG.guide SVG 자리)
  if (!id || !ART.still.has(id)) return null;
  const s = ART_BASE + 'still/' + id + '-start.webp', p = ART_BASE + 'still/' + id + '-peak.webp';
  return `<span class="arguide" role="img" aria-label="${label}"><img class="fig guide arimg" src="${s}" alt="" width="256" height="256" decoding="async"><i class="argo" aria-hidden="true"></i><img class="fig guide arimg" src="${p}" alt="" width="256" height="256" decoding="async"></span>`;
};
/* 1.1(2026-12-01 대표님 '2D 근육 색칠'): 동작 하나의 근육 그림(앞·뒤) + 범례 칩 + 부위명 한 줄. o.guide = 시작-끝 자세 가이드를 왼쪽에 같이
   (움직이는 자세 그림 대신). 1.0은 부르지 않음 */
const musNames = (ks) => listJoin(ks.map((k) => tr('mus.' + k)));
function musLabel(id) { const m = MOVES[id], P = m.primaryMuscles || [], Sx = m.secondaryMuscles || []; return Sx.length ? tr('mus.label', { m: nm(id), p: musNames(P), s: musNames(Sx) }) : tr('mus.labelP', { m: nm(id), p: musNames(P) }); }
function musBlock(id, o = {}) {
  const m = MOVES[id]; if (!m || !m.primaryMuscles) return '';
  const P = m.primaryMuscles, Sx = m.secondaryMuscles || [];
  const ag = o.guide ? artGuide(id, esc(tr('fig.guide2', { m: nm(id) }))) : null, gArt = ag || (o.guide && m.fig ? FIG.guide(m.fig, esc(tr('fig.guide', { m: nm(id) }))) : '');
  const art = gArt ? `<div class="mus-g">${gArt}</div>` : '';
  const legend = `<p class="mus-leg" aria-hidden="true"><span class="mchip p"><i></i>${t('mus.p')}</span>${Sx.length ? `<span class="mchip s"><i></i>${t('mus.s')}</span>` : ''}${art ? `<span class="mcap">${t(ag ? 'fig.guideCap2' : 'fig.guideCap')}</span>` : ''}</p>`;
  const names = `<p class="mus-nm"><b>${esc(musNames(P))}</b>${Sx.length ? `<span> · ${esc(musNames(Sx))}</span>` : ''}</p>`;
  return `<div class="musbox${art ? ' with-g' : ''}"><div class="mus-row">${art}${FIG.muscle(P, Sx, { label: esc(musLabel(id)) })}</div>${legend}${names}</div>`;
}
/* 1.1 운동 화면 동작 카드(12/1 대표님 '움직이는 WebP 단독 중앙 배치'): RepDB 움직이는 그림 하나만 가운데 크게 + 근육 이름 한 줄.
   정지컷 두 장·근육 해부도·범례 점·'왼쪽이 시작' 문구는 이 카드에서 뺌(기록 시트·단계 올리기 화면은 musBlock 그대로). 에셋이 없는 동작은 예전 움직이는 SVG */
function musSolo(id) {
  const m = MOVES[id], lab = esc(tr('fig.anim', { m: nm(id) }));
  const art = artAnim(id, lab) || (m.fig ? figTap(FIG.anim(m.fig, esc(tr('fig.label', { m: nm(id) })))) : `<p class="t16 howline">${t(`mv.${id}.how`)}</p>`);
  const P = m.primaryMuscles || [], Sx = m.secondaryMuscles || [];
  const names = P.length ? `<p class="mus-nm"><b>${esc(musNames(P))}</b>${Sx.length ? `<span> · ${esc(musNames(Sx))}</span>` : ''}</p>` : '';
  return `<div class="musbox solo"><div class="solo-art">${art}</div>${names}</div>`;
}
/* 대체 기구·동작 고르기 카드의 작은 그림: 근육(주동근이 더 보이는 쪽 한 장) + 자세 한 장 */
const musThumb = (id) => { const m = MOVES[id]; return `<span class="th11" aria-hidden="true">${m.primaryMuscles ? FIG.muscle(m.primaryMuscles, m.secondaryMuscles, { mode: 'mini' }) : ''}${artStill(id, '', 'start') || (m.fig ? FIG.still(m.fig, 2, '') : '')}</span>`; };
const moveThumb = (id) => (V11 ? musThumb(id) : artStill(id, esc(nm(id)), 'start') || (MOVES[id].fig ? FIG.still(MOVES[id].fig, 2, esc(nm(id))) : ''));
function figBlock(key, label, id, opts = {}) {
  if (V11 && id && key && MOVES[id] && MOVES[id].primaryMuscles) return `<div class="figbox">${musBlock(id, { guide: true })}${useBlock(id, opts)}</div>`;
  // 운동 화면에서는 그림 아래에 흔한 실수 한 줄(누르면 그림과 고치는 법)
  const miss = '';   // 13판: 흔한 실수는 자세 팁(useBlock) 세 번째 칸으로 옮김
  // 동작 그림 아래는 사용법, 덤벨 내려놓기 그림 아래는 지금 컷 이름(순서가 곧 설명이라 남김)
  const caps = !id ? tr(`cap.${key}`) : null, cap0 = Array.isArray(caps) ? caps[0] : '';
  const capLine = Array.isArray(caps) ? `<p class="capnow lab" aria-hidden="true" data-caps="${esc(JSON.stringify(caps))}">${esc(cap0)}</p>` : '';
  // 그림이 없는 동작은 하는 법 한 줄로 대신한다(5판부터 43개 동작 모두 그림이 있어 쓰이지 않지만, 새 동작을 더할 때를 위해 남김)
  const rep = artAnim(id, esc(id ? tr('fig.anim', { m: nm(id) }) : label));   // RepDB 그림(움직이는 WebP, 멈춤 단추 없음). 내려놓기 그림(id 없음)은 SVG 그대로
  const art = rep ? `${rep}${capLine}` : key ? `${figTap(FIG.anim(key, esc(label)))}${capLine}` : `<p class="t16 howline">${t(`mv.${id}.how`)}</p>`;
  return `<div class="figbox">${art}${id ? useBlock(id, opts) : ''}${miss}</div>`;
}
/* 단계표 한 줄: 줄 이름, 지금 칸 이름(+ 꼬리표), 3칸 막대(바벨 칸이 없는 줄은 2칸) */
/* 14판(회의 합의 10번): 지금 칸은 오렌지 + 아래 낱말 하나(머신·덤벨·바벨), 지난 칸은 회색 테두리, 안 간 칸은 옅은 회색 */
function lbar(fam, cur, anim) {
  const r = rowOf(fam), ks = [0, 1, 2].filter((k) => r.steps[k]);
  const pos = ks.indexOf(cur), js = pos === 0 ? 'start' : pos === ks.length - 1 ? 'end' : 'center';   // 끝 칸의 낱말은 막대 끝에 맞춤(영어 Barbell·일본어 バーベル가 넘치지 않게)
  return `<span class="lbar" aria-hidden="true">${ks.map((k) => `<i class="${k < cur ? 'past' : k === cur ? 'on' : ''}${anim && k === cur ? ' arrive' : ''}"></i>`).join('')}<span class="cw" style="grid-column:${pos + 1};justify-self:${js}">${esc(stepName(cur))}</span></span>`;
}
function ladderRow(fam, opts = {}) {
  const cur = opts.step != null ? opts.step : S.rows[fam].step, st = rowState(fam);
  const tag = opts.step != null ? '' : S.rows[fam].hold ? ` · ${t('ladder.hold', { step: stepWord(cur) })}` : st.ok ? ` · <em>${t('ladder.ready')}</em>` : '';
  const inner = `<span class="ln"><b>${esc(famName(fam))}</b><span>${esc(cellName(fam, cur))}${tag}</span></span>${lbar(fam, cur, opts.anim)}`;
  const label = t('ladder.rowLabel2', { row: famName(fam), now: cellName(fam, cur), k: stepName(cur) });
  return opts.static ? `<div class="lrow" role="img" aria-label="${label}">${inner}</div>` : `<div><button class="row lrow" data-act="row" data-f="${fam}" aria-label="${label}">${inner}</button></div>`;
}
function ladder(opts = {}) { return `<div class="ladder list">${LADDER.map((r) => ladderRow(r.fam, opts)).join('')}</div>`; }
/* 이번 주 페이스(10판 카드): '이번 주 목표 0 / 2회' + 막대(목표 칸, 성공 눈금 뒤는 덤) + 한 줄 + 4주 챌린지 줄 */
function weekBlock() {
  const w = weekInfo();
  let bar = '';
  for (let i = 0; i < w.succ; i++) bar += `<i class="${i < w.done ? 'on' : ''}"></i>`;   // 10판: 막대 칸 = 이번 주 목표(0 / 2회의 2), 넘게 한 것은 아래 한 줄로
  return `<section class="card week"><p class="lab">${t('week.goal')}</p><div class="wrow"><p class="wn"><b class="num">${w.done}</b><span> / ${t('week.of', { s: cnt(w.succ, 'days') })}</span></p><span class="wbar" aria-hidden="true">${bar}</span></div><p class="sub gap4">${weekLine(w)}</p>${chalRow()}</section>`;
}

/* ───────── 4주 챌린지(c16): 2번 이상 간 주를 4번 채우기. 빠진 주는 세지 않을 뿐 채운 주를 지우지 않는다 ───────── */
function weekCounts() { const a = [], seen = new Set(); if (S.start == null) return a; for (const x of allDays()) { const wi = weekIdx(x.day); if (wi >= 0 && !seen.has(x.day)) { seen.add(x.day); a[wi] = (a[wi] || 0) + 1; } } return a; }   // 14판: 주마다 운동한 날 수
const chalLevel = (lv) => {
  const L = CHAL.LEVELS[Math.min(lv, CHAL.LEVELS.length - 1)];
  // 1.1 QA: 챌린지도 고른 주 운동 일수를 채운 주를 셈(주 5일이면 '5일 이상 운동한 주를 4번'). 단계는 주 수로만 올라감(4 → 6 → 8주)
  if (V11) return Object.assign({}, L, { weeks: [4, 6, 8][Math.min(lv, 2)], min: S.prefs.perWeek });
  return Object.assign({}, L, { min: S.prefs.perWeek === 1 ? Math.max(1, L.min - 1) : L.min });
};   // 13판: 주 1회로 정한 사람만 한 번씩 낮춤(1번 이상 간 주 → 다음은 2번)
const nextLv = () => Math.min(S.chalLog.length, CHAL.LEVELS.length - 1);   // 다 채운 챌린지 수만큼 다음 단계가 열림
function chalInfo() {
  if (!S.chal || S.start == null) return null;
  const cw = weekIdx(today()), L = chalLevel(S.chal.lv || 0);
  return Object.assign(RL.chal(weekCounts(), S.chal.start, cw, L.weeks, L.min), { waiting: S.chal.start > cw, w: L.weeks, m: L.min });
}
/* 챌린지를 다 채우면 한 번: 배지 + 완료 카드 + 광고 없는 7일(광고 없애기를 미리 맛보게) */
function chalReward() {
  const c = chalInfo(); if (!c || !c.done || S.chal.rewarded) return false;
  S.chal.rewarded = true; S.chalCard = true;
  S.adFreeUntil = today() + CHAL.ADFREE - 1;
  S.badges.push({ lv: S.chal.lv || 0, w: c.w, m: c.m, day: today() });
  return true;
}
const adFreeLeft = () => S.adFreeUntil != null && today() <= S.adFreeUntil;
const BADGE = '<svg class="badge" width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M13 20.5l5 5 9-10" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const chalDoneCount = () => S.chalLog.length + (chalInfo() && chalInfo().done ? 1 : 0);
function chalStart() {
  const cw = weekIdx(today()), last = S.chalLog[S.chalLog.length - 1];
  S.chal = { start: last && last.end >= cw ? cw + 1 : cw, day: today(), lv: nextLv() };   // 방금 다 채운 주는 새 챌린지에서 다시 세지 않음
}
function chalCells(c, weeks) { const n = c ? c.w : weeks; return `<span class="cbar${n > 4 ? ' long' : ''}" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<i class="${c && i < c.filled ? 'on' : ''}"></i>`).join('')}</span>`; }
function chalRow() {
  const c = chalInfo(), L = c ? chalLevel(S.chal.lv || 0) : chalLevel(nextLv());
  const v = { w: L.weeks, m: L.min };
  const sub = !c ? t('chal.startSub', v) : c.done ? t('chal.done', v) : t('chal.sub', Object.assign({ n: c.filled }, v));
  return `<div class="list top gap16"><div><button class="row chalrow" data-act="chal"><span class="rl"><b>${t(c ? 'chal.name' : 'chal.startRow', v)}</b><span>${sub}</span></span><span class="rv">${c ? chalCells(c) : ''}${ICON.go}</span></button></div></div>`;
}
function sheetChal() {
  const c = chalInfo(), L = c ? chalLevel(S.chal.lv || 0) : chalLevel(nextLv()), v = { w: L.weeks, m: L.min };
  let body = `<p class="t16">${t('chal.rule', v)}</p><p class="sub gap4">${t('chal.keep')}</p>`;
  if (!c) body += `<button class="btn2 full gap24" data-act="chal-start">${t('chal.startRow', v)}</button>`;
  else if (c.done) {
    // 완료 카드: 배지, 광고 없는 7일, 다음 챌린지(과하지 않게 한 장)
    const N = chalLevel(Math.min(S.chalLog.length + 1, CHAL.LEVELS.length - 1));
    body += `<div class="chalcard gap24">${BADGE}<div class="cc"><p class="t16 w6">${t('chal.badge', v)}</p><p class="sub">${t('chal.reward')}${adFreeLeft() ? ` · ${t('chal.rewardSub', { d: dateShort(S.adFreeUntil) })}` : ''}</p></div></div>
      <p class="sub gap16">${t('chal.nextInfo', { w: N.weeks, m: N.min })}</p>
      <button class="btn2 full gap8" data-act="chal-again">${t('chal.nextLv')}</button><button class="tl mut gap8" data-act="chal-stop">${t('chal.stop')}</button>`;
  } else {
    const line = c.waiting ? t('chal.next') : c.weekOk ? t('chal.weekOk') : t('chal.need', { n: cnt(c.need, 'days'), k: c.filled + 1 });
    body += `<div class="chalbig gap24">${chalCells(c)}<span class="num t28">${c.filled}/${c.w}</span></div><p class="t16 w6 gap8">${line}</p><button class="tl mut gap16" data-act="chal-stop">${t('chal.stop')}</button>`;
  }
  S.chalCard = false;
  openSheet(tr('chal.name', v), body, 'chal', 'chal');
}

/* ───────── 광고: 빈 자리를 잡아 두지 않고, 광고가 실제로 있을 때만 보인다 ───────── */
/* 안드로이드 앱 틀에서 광고 SDK를 붙이면 window.GymAds.ready('rest'|'inter')가 참일 때만 카드/전면 광고를 띄운다.
   웹 샘플에는 광고가 없으므로 설정 맨 아래 '광고 자리 예시 보기'를 켤 때만 예시가 보인다. 광고 없애기를 산 사람(S.noAds)은 늘 없음. */
function adAvail(kind) {
  if (S.noAds || adFreeLeft()) return false;   // 광고 없애기를 샀거나 챌린지 보상 '광고 없는 7일' 동안은 없음
  try { const A = window.GymAds; if (A && typeof A.ready === 'function') return !!A.ready(kind); } catch (e) { /* 광고 틀 오류면 광고 없음 */ }
  return !!S.prefs.adDemo;
}
function adCard() {
  return `<aside class="adcard" aria-label="${t('ad.label')}"><p class="lab">${t('ad.label')}</p><div class="adin"><i class="adimg" aria-hidden="true"></i><div class="adtx"><p class="w6">${t('ad.demoT')}</p><p class="sub">${t('ad.demoB')}</p></div></div></aside>`;
}

/* ───────── 식단 추천(c14·c17): 몸 정보 → 하루 칼로리, 탄단지, 단백질을 음식으로 ───────── */
const dietPlan = () => RL.diet(S.body, DIET);
const fmtD = (n) => { try { return new Intl.NumberFormat(LOCALE[LANG], { maximumFractionDigits: 1 }).format(n); } catch (e) { return String(n); } };
/* ───────── 화면: 처음 설정(7판: 로고, 목표·운동 경험·주 몇 번·한 번에 얼마나 + '이렇게 추천해요', 한 화면) ───────── */
/* 고른 목표의 계획을 읽는 말로: 한 줄(목표 · 주 N번 · 시작 칸), 반복·세트·쉬기·남기기 네 칸, 예외 한 줄.
   숫자는 rules.js goalPlan과 같은 자리(data.js GOALS, 목표에 없으면 6판까지의 동작별 값)에서 읽는다 */
/* 1.1 QA(11/30 대표님 "처음 설정 요약은 8~12회 × 3세트인데 실제 목록은 10~15회 × 2세트", "짧게 목록 2세트인데 운동 화면은 3세트"):
   반복·세트·쉬기 숫자는 '오늘 실제 루틴' 하나에서 읽는다 — todayItems(짧게 포함) → 동작마다 plan(이번 주)·setsOfX. 운동을 시작했으면 그 운동의 세트 수.
   처음 설정·설정(목표 아래 줄·주 운동 일수 아래 줄)·첫 화면 근거 배지·운동 화면 윗줄이 모두 이 숫자. 동작마다 다르면 범위(8~15회, 2~3세트) */
function liveNums(short = isShort()) {
  const fresh = S.onb !== -1 ? S.rows : null;   // 처음 설정: 지금 고른 답(경력·기구)으로 시작 칸을 잡아 계산(lenLines·peekMoves와 같게)
  if (fresh) S.rows = freshRows(today(), S.prefs.exp, S.prefs.style);
  try {
    const L0 = S.cur && S.onb === -1 ? S.cur.items.map((it) => ({ id: it.id, aux: it.aux, n: it.find ? it.nSets || plan(it.id).sets : it.sets.length })) : todayItems(nextDt(), short).map((x) => ({ id: x.id, aux: x.aux, n: setsOfX(x, short) }));
    const L1 = L0.filter((x) => !x.aux), L = L1.filter((x) => MOVES[x.id].eq !== 'body').length ? L1.filter((x) => MOVES[x.id].eq !== 'body') : L1;
    if (!L.length) return null;
    const ps = L.map((x) => plan(x.id)), mn = (a) => Math.min(...a), mx = (a) => Math.max(...a);
    const later = S.start == null || weekNo() < 3 ? mx(L.map((x) => (short ? Math.min(2, plan(x.id, 3).sets) : plan(x.id, 3).sets))) : 0;
    const o = { lo: mn(ps.map((p) => p.lo)), hi: mx(ps.map((p) => p.hi)), s0: mn(L.map((x) => x.n)), s1: mx(L.map((x) => x.n)), r0: mn(ps.map((p) => p.rest)), r1: mx(ps.map((p) => p.rest)), later };
    o.reps = tr('plan.repsV', { lo: o.lo, hi: o.hi });
    o.sets = o.s0 === o.s1 ? cnt(o.s1, 'sets') : `${o.s0}~${cnt(o.s1, 'sets')}`;
    o.rest = o.r0 === o.r1 ? mmss(o.r0) : `${mmss(o.r0)}~${mmss(o.r1)}`;
    return o;
  } finally { if (fresh) S.rows = fresh; }
}
function planInfo() {
  const x = planInfo0(); if (!V11) return x;
  const P = S.prefs, g = goalOf(), sh = S.onb !== -1 ? !!P.short : isShort(), n = liveNums(sh), nN = sh ? liveNums(false) : n;
  if (!n) return x;
  const rir = tr('plan.rirV', { a: g.rir[0], b: g.rir[1] }), line = tr('plan.short', { r: n.reps, s: n.sets, t: n.rest, x: rir });
  return Object.assign(x, {
    kv: [[tr('plan.reps'), n.reps], [tr('plan.sets'), n.sets], [tr('plan.rest'), n.rest], [tr('plan.rir'), rir]],
    note: n.later > n.s1 ? tr('plan.later', { n: 3, s: cnt(n.later, 'sets') }) : '',
    short: line, shortOnb: line,
    wk: tr('plan.wk', { pw: tr('plan.pw', { n: P.perWeek }), s: nN ? nN.sets : cnt(x.s1, 'sets'), w: cnt((nN ? nN.s1 : x.s1) * P.perWeek, 'sets') }),
    s1: nN ? nN.s1 : x.s1
  });
}
function planInfo0() {
  const P = S.prefs, g = goalOf(), nov = !P.exp;
  const R = nov && g.repsNovice ? g.repsNovice : g.reps, T = nov && g.restNovice ? g.restNovice : g.rest;   // 13판: 스트렝스 처음 하는 사람은 8~12회
  const main = R ? R.main : [MOVES.chest.lo, MOVES.chest.hi], one = R ? R.one : [MOVES.legpress.lo, MOVES.legpress.hi];
  const rest = T || { main: MOVES.chest.rest, one: MOVES.lateralm.rest, bar: MOVES.bbsquat.rest };
  const s1 = RL.setsFor(g, P.perWeek, 99, P.exp), s0 = RL.setsFor(g, P.perWeek, 1, P.exp);   // 13판: 주간 세트 ÷ 주 횟수
  const rv = (r) => tr('plan.repsV', { lo: r[0], hi: r[1] });
  const notes = [];
  if (!R) notes.push(tr('plan.legs', { r: rv(one) }));
  else if (one[0] !== main[0] || one[1] !== main[1]) notes.push(tr('plan.oneR', { r: rv(one) }));   // 14판: 작은 근육 휴식은 앞의 '휴식 3:00(작은 근육 1:30)'에 있음
  if (s0 < s1) notes.push(tr('plan.first', { s: cnt(s0, 'sets') }));
  if (P.exp >= 2 && P.style === 'free' && rest.bar !== rest.main) notes.push(tr('plan.bar', { t: mmss(rest.bar) }));   // 14판: 바벨로 시작하는 건 1년 이상 + 프리웨이트만
  return {
    line: tr('plan.line', { goal: tr('goal.' + P.goal), pw: tr('plan.pw', { n: P.perWeek }), style: tr('style.' + P.style) }),
    kv: [[tr('plan.reps'), rv(main)], [tr('plan.sets'), cnt(s1, 'sets')], [tr('plan.rest'), mmss(rest.main)], [tr('plan.rir'), tr('plan.rirV', { a: g.rir[0], b: g.rir[1] })]],
    note: notes.join(tr('ui.dot')),
    short: tr('plan.short', { r: rv(main), s: cnt(s1, 'sets'), t: rest.one && rest.one !== rest.main ? tr('plan.restOne', { t: mmss(rest.main), o: mmss(rest.one) }) : mmss(rest.main), x: tr('plan.rirV', { a: g.rir[0], b: g.rir[1] }) }),
    shortOnb: tr('plan.short', { r: rv(main), s: cnt(s1, 'sets'), t: mmss(rest.main), x: tr('plan.rirV', { a: g.rir[0], b: g.rir[1] }) }),   // 처음 설정은 한 화면에 들게 작은 근육 휴식 없이(10판 '스크롤 없이 한 화면')
    wk: tr('plan.wk', { pw: tr('plan.pw', { n: P.perWeek }), s: cnt(s1, 'sets'), w: cnt(s1 * P.perWeek, 'sets') }),   // 13판: '주 3회 × 3세트 = 부위별 주 9세트'
    s1
  };
}
/* 11판 근거 한 줄의 숫자: 오늘 루틴 동작(맨몸 동작은 목표와 상관없이 동작마다라 뺌)의 반복·세트·쉬기를 그대로 — 동작마다 다르면 범위로(8~15회, 휴식 1:30~2:00) */
function badgeNums() {
  const ids0 = (S.cur ? S.cur.items.map((x) => x.id) : todayItems().map((x) => x.id)), ids = ids0.filter((id) => MOVES[id].eq !== 'body');
  const ps = (ids.length ? ids : ids0).map((id) => plan(id));
  const lo = Math.min(...ps.map((p) => p.lo)), hi = Math.max(...ps.map((p) => p.hi)), s0 = Math.min(...ps.map((p) => p.sets)), s1 = Math.max(...ps.map((p) => p.sets));
  const r0 = Math.min(...ps.map((p) => p.rest)), r1 = Math.max(...ps.map((p) => p.rest));
  return tr('plan.badge', { r: tr('plan.repsV', { lo, hi }), s: s0 === s1 ? cnt(s1, 'sets') : `${s0}~${cnt(s1, 'sets')}`, t: r0 === r1 ? mmss(r0) : `${mmss(r0)}~${mmss(r1)}` });
}
/* 11판(대표님 "목표별 '연구 근거 배지'"): 루틴 카드 위 '근비대 기준 · 8~12회 × 3세트 · 휴식 1:30' + 출처 한 줄. 숫자는 앱이 실제로 쓰는 값(planInfo),
   출처는 그 숫자를 직접 말한 자료(data.js GOAL_BADGE, RULES c20~c23). 누르면 그 목표의 근거 시트(원리는 근거·숫자는 임시 표시 포함) */
/* 14판(README 메모 3): 배지 숫자는 이어지는 근거 카드가 말하는 것만. 근비대·감량 = 한 번에 세트·부위별 주간 세트(카드 1·2), 스트렝스 = 반복·휴식(카드 4·5),
   하이브리드 = 반복·부위별 주간 세트(카드 4·2). 둘째 줄 = '근거 카드 1·2 · 짧은 출처'. 누르면 그 카드들 */
function goalNums() {
  if (V11) {   // 1.1 QA: 루틴 줄·운동 화면과 같은 숫자(liveNums)
    const g = curGoal(), n = liveNums(); if (!n) return '';
    if (g === 'strength') return tr('badge.nStr', { r: n.reps, t: n.rest });
    if (g === 'hybrid') return tr('badge.nHyb', { r: n.reps, w: cnt(n.s1 * S.prefs.perWeek, 'sets') });
    return tr('badge.nSets', { s: n.sets, w: cnt(n.s1 * S.prefs.perWeek, 'sets') });
  }
  const g = curGoal(), ids = todayItems().filter((y) => !y.aux && MOVES[y.id].eq !== 'body').map((y) => y.id);
  const ps = (ids.length ? ids : ['chest']).map((id) => plan(id)), s1 = S.cur ? Math.max(...S.cur.items.filter((y) => !y.aux).map((y) => y.nSets || 0), 0) || Math.max(...ps.map((p) => p.sets)) : Math.max(...ps.map((p) => p.sets));   // 이번 주 세트(처음 2주면 하나 적게, 아래 루틴 줄과 같은 숫자)
  const lo = Math.min(...ps.map((p) => p.lo)), hi = Math.max(...ps.map((p) => p.hi)), r0 = Math.min(...ps.map((p) => p.rest)), r1 = Math.max(...ps.map((p) => p.rest));
  const reps = tr('plan.repsV', { lo, hi }), rest = r0 === r1 ? mmss(r0) : `${mmss(r0)}~${mmss(r1)}`;
  if (g === 'strength') return tr('badge.nStr', { r: reps, t: rest });
  if (g === 'hybrid') return tr('badge.nHyb', { r: reps, w: cnt(s1 * S.prefs.perWeek, 'sets') });
  return tr('badge.nSets', { s: cnt(s1, 'sets'), w: cnt(s1 * S.prefs.perWeek, 'sets') });
}
function goalBadge(compact) {
  const g = curGoal(), ns = (EV_GOAL[g] || EV_GOAL.muscle).join('·');
  // 처음 설정: '이렇게 시작해요' 줄 오른쪽 작은 표시('근거 카드 1·2'). 숫자는 바로 아래 두 줄에 있어서(10판 '스크롤 없이 한 화면'을 지키려고)
  if (compact) return `<button class="tl rbadge cp" data-act="why" data-k="goal1"><span class="pill">${ICON.book}<span>${t('badge.cards', { n: ns })}</span></span></button>`;
  return `<button class="tl rbadge gap8" data-act="why" data-k="goal1">${ICON.book}<span class="bdt"><b>${t('badge.line', { g: tr('goal.' + g), p: goalNums() })}</b><span>${t('badge.cards', { n: ns })}</span></span></button>`;   // 1.0 최종 검수(11/29 대표님): 논문 저자 이름은 근거 시트(카드) 안에만
}
/* 10판(대표님 "시작 전엔 한 줄 요약으로, 스크롤 없이 한 화면"): 반복·세트·쉬기·남기기 네 칸 표 대신 두 줄 */
function planBox() {
  const x = planInfo();
  // 1.1(ROADMAP ⑤ 양보안 ①): 위에서 고른 답을 되풀이하던 첫 줄('근비대 · 주 3일 · 머신 위주') 자리에 첫날 대표 운동 2개 + '외 N개', 숫자는 한 줄(덧붙임 뺌) — 10판 '스크롤 없이 한 화면'
  if (V11) return `<section class="card plan"><div class="plh"><p class="lab">${t('plan.title')}</p>${goalBadge(true)}</div><p class="t16 w6 gap4 peek">${peekMoves()}</p><p class="sub">${esc(x.shortOnb)}</p></section>`;
  return `<section class="card plan"><div class="plh"><p class="lab">${t('plan.title')}</p>${goalBadge(true)}</div><p class="t16 w6 gap4">${esc(x.line)}</p><p class="sub">${esc(x.shortOnb)}${x.note ? esc(tr('ui.dot') + x.note) : ''}</p></section>`;
}
/* 1.1: 지금 고른 답(목표·경력·횟수·시간·기구)으로 짠 첫날(A) 루틴의 앞 2개 + '외 N개'. 두 이름이 한 줄에 안 들어가면(긴 언어·덤벨 이름) 앞 1개 + '외 N개'(fitPeek) — 잘라 숨기지 않고 한 화면을 지킴 */
function fitPeek() { const p = app.querySelector('.plan .peek'); if (!p) return; const lh = parseFloat(getComputedStyle(p).lineHeight) || 24; if (p.offsetHeight > lh * 1.5) p.innerHTML = peekMoves(1); }
function peekMoves(k = 2) {
  const keep = S.rows; S.rows = freshRows(today(), S.prefs.exp, S.prefs.style);
  try {
    const ids = todayItems('A', !!S.prefs.short).map((x) => x.id), a = ids.slice(0, k), more = ids.length - a.length;
    const names = `<span class="pk">${a.map((id) => esc(nm(id))).join(esc(tr('ui.dot')))}</span>`;
    if (more <= 0) return names;
    const [pre, post] = tr('plan.peek', { list: '\u0001', n: more }).split('\u0001');
    return `${pre ? `<span class="pm">${esc(pre)}</span>` : ''}${names}<span class="pm">${esc(post || '')}</span>`;
  } finally { S.rows = keep; }
}
/* 1.1(ROADMAP ④): 오늘 운동 위에서 목표 1탭. 설정의 '운동 목표'와 같은 값(기본 목표를 바꿈 — '오늘만'은 다음으로 미룸). 1세트라도 했으면 그날은 잠금 */
const goalSeg = (locked) => `<div class="seg g2 gseg" role="radiogroup" aria-label="${t('set.aim')}">${GOAL_ORDER.map((g) => `<button class="btn2" role="radio" aria-checked="${g === S.prefs.goal}" data-act="goal" data-v="${g}"${locked ? ' disabled' : ''}>${t('goal.' + g)}</button>`).join('')}</div>${locked ? `<p class="sub gap4">${t('gq.locked')}</p>` : ''}`;
/* 13판: 주 운동 횟수 1~7(숫자만, 읽어 주는 글은 '주 n회'). 처음 설정과 설정이 같은 모양 */
const pwSeg = (cur, aria) => `<div class="seg n7" role="radiogroup" aria-label="${aria}">${PER_WEEK.map((v) => `<button class="btn2" role="radio" aria-checked="${v === cur}" data-act="pw" data-v="${v}" aria-label="${t('plan.pw', { n: v })}"><span class="num">${v}</span></button>`).join('')}</div>`;
/* 13판: 머신 위주 / 프리웨이트 / 혼합. 처음 설정(act 'style')·첫 화면 루틴 위·설정(act 'rstyle')이 같은 모양 */
const styleSeg = (cur, act, aria) => `<div class="seg stl" role="radiogroup" aria-label="${aria}">${STYLES.map((k) => `<button class="btn2" role="radio" aria-checked="${k === cur}" data-act="${act}" data-v="${k}">${t('style.' + k)}</button>`).join('')}</div>`;
function renderOnb() {
  const P = S.prefs;
  const opt = (v, cur, act, label) => `<button class="btn2" role="radio" aria-checked="${v === cur}" data-act="${act}" data-v="${v}">${label}</button>`;
  const q = (k, extra) => `<h2 class="q">${t(k)}${extra ? ` <span class="qn">${extra}</span>` : ''}</h2>`;
  return `<main class="onb${V11 ? ' v11' : ''}">
      <div class="onb-head pad"><h1 class="brand mini"><span class="blift" aria-hidden="true"></span><span class="bword" role="img" aria-label="${t('ui.appName')}"></span></h1><span class="onb-tools"><button class="tl" data-act="langs" aria-label="${t('set.lang')}">${esc(I18N[LANG].langName)}</button>${infoBtn('onb')}</span></div>
      <section class="card onbq">
        ${q('onb.qGoal')}
        <div class="seg g2" role="radiogroup" aria-label="${t('onb.qGoal')}">${GOAL_ORDER.map((g) => opt(g, P.goal, 'goal', t('goal.' + g))).join('')}</div>
        ${V11 ? `<p class="hint1">${t('goalS.' + P.goal)}</p>` : ''}
        ${q('onb.qExp')}
        <div class="seg" role="radiogroup" aria-label="${t('onb.qExp')}">${[0, 1, 2].map((v) => opt(v, P.exp, 'exp', t('exp.' + v))).join('')}</div>
        ${q('onb.q1', t('onb.q1note'))}
        ${pwSeg(P.perWeek, t('onb.q1'))}
        ${q('onb.q2')}
        <div class="seg" role="radiogroup" aria-label="${t('onb.q2')}">${opt(true, P.short, 'len', t('len.short'))}${opt(false, P.short, 'len', t('len.normal'))}</div>
        ${q('onb.qStyle')}
        ${styleSeg(P.style, 'style', t('onb.qStyle'))}
        ${V11 ? `<p class="hint1">${t('styleS.' + P.style)}</p>` : ''}
        <div class="list top eqrow"><div><button class="row" data-act="equip"><span class="rl"><b>${t('onb.equip')}</b></span><span class="rv"><span>${equipSummary()}</span>${ICON.go}</span></button></div>${V11 ? goRow('rm', '', t('rm.row'), rmSum()) : ''}</div>
      </section>
      ${planBox()}
    </main>
    <div class="dock"><button class="cta" data-act="onb-done">${t('onb.go')}</button></div>`;
}

const equipHave = () => EQUIP.filter((id) => !S.prefs.missing.includes(id)).length;
/* 14판 기구 묶음: 묶음 안 기구가 하나라도 있으면 켜짐 */
const groupOn = (g) => !g.ids.every((id) => S.prefs.missing.includes(id));
const looseMissing = () => S.prefs.missing.filter((id) => { const g = EQUIP_GROUPS.find((x) => x.ids.includes(id)); return g && groupOn(g); });   // 켜진 묶음 안에서 하나씩 '없음'으로 표시한 기구
const equipSummary = () => { const off = EQUIP_GROUPS.filter((g) => !groupOn(g)).length, k = looseMissing().length; return !off && !k ? t('onb.equipMost') : t('equip.sum', { n: EQUIP_GROUPS.length - off, t: EQUIP_GROUPS.length }); };
function equipRows() {
  const k = looseMissing().length;
  return `<div class="list gap8">${EQUIP_GROUPS.map((g) => `<div><button class="row" aria-pressed="${groupOn(g)}" data-act="eqg" data-k="${g.k}"><span class="rl"><b>${t('eqg.' + g.k)}</b><span>${t('eqg.' + g.k + 'S')}</span></span><i class="sw" aria-hidden="true"></i></button></div>`).join('')}
    ${k ? `<div><button class="row" data-act="eqlist"><span class="rl"><b>${t('equip.marked')}</b></span><span class="rv"><span>${t('equip.markedV', { n: k })}</span>${ICON.go}</span></button></div>` : ''}</div>`;
}

/* ───────── 화면: 첫 화면 ───────── */
/* 11판: 위 줄은 첫 화면이면 로고(내 루틴이면 그 이름도), 다른 탭이면 화면 이름 + 근거 ⓘ. 기록·설정·진행 단계는 아래 4칸 메뉴와 기록 탭으로 옮김 */
function topBar(whyK, title) {
  // 13판(대표님 "홈 상단 큰 로고는 빼고 미니 심볼 + 헤더로 공간 확보, 풀 로고는 스플래시·오운완 카드·설정"): 첫 화면은 원판 얼굴 심볼 + 앱 이름
  // 14판(대표님 고름 ③): 바벨 든 마스코트 + BBAKFIT 글자, 높이 32px. 글자는 밝은·어두운 화면에 맞는 색(style.css --wordmark)
  const lead = title ? `<h1 class="title ptitle">${title}</h1>` : `<h1 class="title ptitle brandh"><span class="blift" aria-hidden="true"></span>${S.mode === 'ledger' ? `<span class="bcol"><span class="bword" role="img" aria-label="${t('ui.appName')}"></span><b class="wkno">${t('ledger.name')}</b></span>` : `<span class="bword" role="img" aria-label="${t('ui.appName')}"></span>`}</h1>`;   // 14.1판: 마스코트를 키워 '기록장'은 글자 아래 작은 줄로(320 폭에서 겹치던 것)
  return `<header class="pad topbar">${lead}<span style="flex:1"></span>${infoBtn(whyK || 'home')}</header>`;
}
/* ───────── 아래 4칸 메뉴(11판). #app 밖(#tabs)에 그려 화면을 다시 그려도 자리를 지킨다. 운동 중·처음 설정·카드 만들기 같은 화면에서는 숨김 ───────── */
const tabsEl = document.getElementById('tabs');
const TABS = ['home', 'body', 'records', 'settings'];
const TAB_ICON = { home: ICON.tHome, body: ICON.tBody, records: ICON.tRec, settings: ICON.tSet };
function paintTabs() {
  const on = S.onb === -1 && TABS.includes(S.screen);
  document.body.classList.toggle('tabbed', on);
  if (!tabsEl) return;
  tabsEl.hidden = !on; tabsEl.setAttribute('aria-label', tr('tab.label'));
  tabsEl.innerHTML = on ? `<div class="tabs-in">${TABS.map((k) => `<button class="tl tab" data-act="tab" data-s="${k}"${S.screen === k ? ' aria-current="page"' : ''}>${TAB_ICON[k]}<span>${t('tab.' + k).replace(/([・·])/g, '$1\u200B')}</span></button>`).join('')}</div>` : '';
  syncTabH();
}
/* 1.1 QA(11/30 대표님 "운동 완료·수업 완료 단추가 맨 아래 입력칸·라디오를 덮음"): 아래 고정 단추의 실제 높이(쉬는 시간 막대 포함)를 --dockh로 — 내용 아래 여백 = 단추 + 메뉴 + 32px */
let dockRO = null;
function syncDockH() {
  const dk = app.querySelector('.dock'), set = () => document.documentElement.style.setProperty('--dockh', (dk && !dk.hidden ? dk.getBoundingClientRect().height : 0) + 'px');
  set();
  if (window.ResizeObserver) { if (dockRO) dockRO.disconnect(); if (dk) { dockRO = new ResizeObserver(set); dockRO.observe(dk); } }
}
/* 12판: 메뉴의 실제 높이(아래 안전 여백 포함)를 --tabh로. 좁은 폭의 일본어·중국어처럼 메뉴 이름이 두 줄이 돼도 고정 단추가 메뉴에 가리지 않게 */
function syncTabH() { if (tabsEl && !tabsEl.hidden) document.documentElement.style.setProperty('--tabh', tabsEl.getBoundingClientRect().height + 'px'); }
if (tabsEl && window.ResizeObserver) new ResizeObserver(syncTabH).observe(tabsEl);
/* 종목 칩(11판, 대표님 "웨이트 | WOD | F45 | 하이록스"): 상표 이름 대신 일반 이름. 고른 종목은 저장(다음에 열어도 그대로) */
function sportChips() {
  return `<div class="seg sport" role="radiogroup" aria-label="${t('sport.label')}">${SPORTS.map((k) => `<button class="btn2" role="radio" aria-checked="${k === S.prefs.sport}" data-act="sport" data-v="${k}">${t('sport.' + k)}</button>`).join('')}</div>`;
}
function doneBlock(next) {
  const d = S.done;
  const changed = d.results.filter((r) => r.type !== 'same'), same = d.results.length - changed.length;
  // 14.2판(11/25 대표님 "총 4135KG 이런 건 안 중요하다고 했잖아"): 큰 숫자는 총 볼륨 대신 '총 N세트 · 동작 N개'(오운완 카드와 같은 숫자). 숫자만 크게, 묶음 사이에서만 줄바꿈
  const part = (s) => `<span class="nw">${esc(s).replace(/\d+/g, '<span class="num t56">$&</span>')}</span>`;
  const big = `<p class="big dbig t20">${th('done.big', {}, { s: part(cnt(d.sets, 'sets')), m: part(cnt(doneMoves(d), 'moves')) })}</p>`;
  const rows = changed.map((r) => {
    const prev = r.from == null ? '' : r.from && r.kg ? `${kgs(r.from)} → ` : `${wnum(r.id, r.from)} → `;
    return `<li><span class="nm">${esc(nm(r.id))}</span><span class="v">${prev}${esc(wnum(r.id, r.kg))}</span><span class="why">${whyText(r)}</span><span class="tag">${t(r.type === 'up' ? 'done.up' : 'done.down')}</span></li>`;
  }).join('');
  const twice = dayCount(d.day) >= 2 ? `<span class="twice">${t('done.twice', { n: dayCount(d.day) })}</span>` : '';   // 14판: 같은 날 두 번째 운동
  return `<section class="card donebox done">
      <p class="lab">${esc(ounTitle(d))}</p>
      <h1 class="title">${t('done.head')}${twice}</h1>
      ${big}
      ${d.ret ? `<p class="sub gap8">${t('done.ret', { n: d.ret })}</p>` : ''}
      ${S.chalCard && chalInfo() && chalInfo().done ? `<div class="chalcard gap16">${BADGE}<div class="cc"><p class="t16 w6">${t('chal.done', { w: chalInfo().w })}</p><p class="sub">${t('chal.reward')} · ${t('chal.rewardSub', { d: dateShort(S.adFreeUntil) })}</p><button class="tl" data-act="chal">${t('chal.nextLv')}</button></div></div>` : chalInfo() && !chalInfo().waiting ? `<p class="sub gap4">${t('chal.doneLine', { n: chalInfo().filled, w: chalInfo().w })}</p>` : ''}
      ${prToday()}
      <button class="btn2 full gap16 camb" data-act="share">${ICON.cam}<span>${t('share.make')}</span></button>
      <h2 class="sec gap32">${t('done.nextW')}</h2>
      ${changed.length ? `<ul class="chg list">${rows}</ul><p class="sub gap8">${t('done.restSame', { n: cnt(same, 'moves') })}</p>` : `<p class="t16 gap8">${t('done.allSame')}</p>`}
      ${next || ''}
    </section>`;
}
/* 8판: 운동 끝 '오늘 PR N개' + 동작과 숫자. PR이 없으면 아무것도 안 보임(없다는 말을 하지 않음) */
function prToday() {
  const prs = donePRs(); if (!prs.length) return '';
  return `<div class="prtoday gap16"><p class="t16 w6">${t('pr.today', { n: cnt(prs.length, 'prs') })}</p><p class="sub">${esc(listJoin(prs.map((p) => tr('pr.line', { m: nm(p.id), w: prW(p.id, p.w), r: p.r }))))}</p></div>`;
}
/* 10판: 오늘 운동 줄(자유 순서). 운동 중이면 S.cur.items, 아니면 오늘 루틴. 누르면 그 운동 화면으로 바로(data-act goto).
   끝낸 운동(세트를 다 함)은 체크 표시와 함께 아래 '완료'에 모으고, 다음 무게를 한 줄로 */
const itemDone = (x) => !!x && !x.find && x.sets.length > 0 && x.sets.every((s) => s.done);
const msetList = () => (S.cur ? S.cur.items : todayItems());
function routineRow(x, done, n) {
  const it = x.it, st = S.moves[x.id], rr = it ? null : rmFor(x.id);   // 1.1: 아직 시작 안 한 줄은 1RM 계산값
  const kg = it ? (it.find ? null : it.kg) : rr && rr.kind === 'rec' ? rr.kg : st && st.found ? st.kg : null;
  const nSets = it && !it.find ? it.sets.length : it ? it.nSets || plan(x.id).sets : setsOfX(x), dn = it ? it.sets.filter((s) => s.done).length : 0;
  const rq = it ? (it.rm && !it.manual && !dn && !it.finds.some((f) => f.done) ? it.rm : null) : rr ? (rr.kind === 'rec' ? { p: rr.p } : { ref: true }) : null;
  const rmTag = rq ? [rq.ref ? t('rm.tagRef') : t('rm.tagRec', { p: rq.p })] : [];
  const aux = (it ? it.aux : x.aux) ? `<span class="auxtag">${t('aux.tag')}</span>` : '';   // 14판: 보조 동작 표시
  let sub;
  if (done) { const r = predict(it, S.cur.day); sub = [t('home.doneSets', { s: cnt(dn, 'sets') })].concat(r ? [t('home.nextW', { w: wnum(x.id, r.kg) }) + (r.type === 'up' ? ' ↑' : r.type === 'down' ? ' ↓' : '')] : []).join(tr('ui.dot')); }
  // 13판: 아랫줄 맨 앞에 지금 기구(덤벨·바벨·머신)
  else sub = (MOVES[x.id].eq === 'body' ? [] : [t('kn.' + knOf(x.id))]).concat([dn ? t('home.prog', { d: dn, n: cnt(nSets, 'sets') }) : cnt(nSets, 'sets'), t('home.restV', { t: mmss(restOf(x.id)) })]).concat(rmTag).concat((it ? it.pair != null : ssOn(todayItems(), x.i)) ? [t('home.ss')] : []).map((s) => (V11 ? s.replace(/ /g, ' ') : s)).join(V11 ? tr('ui.dot').replace(/^ /, ' ') : tr('ui.dot'));   // 1.1 QA: '1RM 참고'·'휴식 1:30'처럼 한 덩어리는 안 꺾이고 가운뎃점 자리에서만 꺾임
  const right = done ? '<span class="kg"></span>' : kg != null ? `<span class="kg${MOVES[x.id].eq === 'body' && !kg ? ' txt' : ''}">${esc(wnum(x.id, kg))}</span>` : `<span class="kg find">${t('ledger.find')}</span>`;   // 12판: '맨몸'은 숫자가 아니라 작게
  const f = done ? null : flipFor(x);   // 13판: 이 동작 옆 머신 ↔ 프리웨이트
  // 좁은 폭·영어에서도 이름이 꺾이지 않게 단추는 ⇄ 아이콘만(읽어 주는 글은 'A를 B로 바꾸기'), 지금 기구는 아랫줄 맨 앞 글자로
  const fb = f ? `<button class="ib flip" data-act="flip" data-i="${x.i}" aria-label="${t('flip.L', { a: nm(x.id), b: nm(f.id) })}">${ICON.swap}</button>` : '';
  return `<li class="trw"><button class="row trow${done ? ' dn' : ''}${fb ? ' hasflip' : ''}" data-act="goto" data-i="${x.i}"><span class="tno${done ? ' ok' : dn ? ' half' : ''}">${done ? ICON.check : x.i + 1}</span><span class="nm">${esc(nm(x.id))}${aux}<small>${sub}</small></span>${right}${fb ? '' : ICON.go}</button>${fb}</li>`;
}
/* 13판: 루틴 줄·운동 화면에서 쓸 머신 ↔ 프리웨이트 짝(한 세트라도 한 동작은 바꾸지 않음) */
const knOf = (id) => { const e = MOVES[id].eq; return e === 'bar' ? 'bar' : /^db/.test(e) ? 'db' : 'machine'; };
function flipFor(x) {
  if (S.cur) {
    const it = S.cur.items[x.i]; if (!it || it.sets.some((s) => s.done) || it.finds.some((s) => s.done)) return null;
    return flipOf(it.id, it.fam, it.step, S.cur.dt, S.cur.items.map((y) => y.id).filter((y) => y !== it.id));
  }
  const L = todayItems(), y = L[x.i]; if (!y) return null;
  return flipOf(y.id, y.fam, y.step, nextDt(), L.map((z) => z.id).filter((z) => z !== y.id));
}
/* 직접 바꾼 동작을 되돌림(줄의 칸을 바꿨으면 그것도) */
function restorePrev(i) {
  const it = S.cur.items[i]; if (!it || !it.prev) return false;
  if (it.rowPrev) { const r = S.rows[it.rowPrev.fam]; if (r.step !== it.rowPrev.step) r.log.push({ step: it.rowPrev.step, day: today(), manual: true }); r.step = it.rowPrev.step; r.hold = it.rowPrev.hold; }
  S.cur.items[i] = JSON.parse(it.prev); repair();
  return true;
}
function routineList() {
  const all = S.cur ? S.cur.items.map((it, i) => ({ i, id: it.id, it })) : todayItems().map((x, i) => ({ i, id: x.id, it: null, aux: x.aux }));
  const pend = all.filter((x) => !itemDone(x.it)), done = all.filter((x) => itemDone(x.it));
  return `${pend.length ? `<ol class="today list gap8">${pend.map((x) => routineRow(x, false, all.length)).join('')}</ol>` : ''}${done.length ? `<p class="lab donel">${t('home.doneH', { n: done.length })}</p><ol class="today list dn">${done.map((x) => routineRow(x, true, all.length)).join('')}</ol>` : ''}`;
}
/* 14판: 루틴 카드 아랫줄. 보조가 있으면 '운동 4개 + 보조 1개 · 약 40분', 짧게면 무엇을 줄였는지 */
function homeSub(list) {
  const m = list.filter((x) => !x.aux).length, a = list.length - m, n = estMin(list);
  if (isShort() && S.mode === 'course') { const cuts = shortCuts(); return cuts.length ? t('home.subShort', { m: cnt(m, 'moves'), n, cut: listJoin(cuts.map((c) => tr('len.cut.' + c))) }) : t('home.subShort0', { m: cnt(m, 'moves'), n }); }
  return a ? t('home.subAux', { m, a, n }) : t('home.sub', { m, n });
}
/* 14판: 대신할 동작도 없는 움직임(예: 당기기 기구가 하나도 없음) */
function restLine() { const f = S.cur ? [] : restFams(); return f.length ? `<p class="sub gap8">${t('rest.fam', { row: listJoin(f.map(famName)) })}</p>` : ''; }
/* 오늘 루틴 ··· 메뉴(10판: '오늘 건너뛰기'·'짧게'는 여기로 숨김) */
const begunCur = () => !!S.cur && S.cur.items.some((x) => x.sets.some((s) => s.done) || x.finds.some((f) => f.done));   // 12판: 1세트라도 했는가
/* 14판(회의 합의 9번): '…' 메뉴의 두 줄을 '오늘 시간 [짧게] [보통]' 하나로. 짧게를 고르면 무엇을 줄이는지 한 줄 */
const lenSeg = (act, cur, aria) => `<div class="seg gap8" role="radiogroup" aria-label="${aria}">${['short', 'normal'].map((v) => `<button class="btn2" role="radio" aria-checked="${(v === 'short') === cur}" data-act="${act}" data-v="${v}">${t('len.' + v)}</button>`).join('')}</div>`;
/* 14.2판(11/25 대표님 "짧게랑 보통 기준이 뭔데?"): 두 칩 아래에 기준을 한 줄씩. 숫자는 첫 화면과 같은 계산(todayItems·estMin, 다음 루틴 기준)
   보통 = 추천 루틴(내 루틴) 그대로, 짧게 = 보조 빼기 · 2세트씩 · 2세트로도 35분이 넘으면 힙힌지 쉬기(shortPlan과 같은 기준. 내 루틴은 2세트씩만)
   독립 점검: 설명이 숫자와 어긋나지 않게 셋째 줄 — 둘이 같으면 왜 같은지, 짧게도 35분이 넘으면(쉬는 시간이 긴 스트렝스) 그렇다고.
   설정·'…' 메뉴 두 곳이 이 함수 하나를 씀. 처음 설정에는 넣지 않음(넣으면 '이렇게 시작해요' 요약이 아래로 밀려 10판 '스크롤 없이 한 화면'이 깨짐, 14.2판 대표님 확인 전까지)
   처음 설정에서 불리면 지금 고른 답(경력·기구)으로 시작 칸을 잡아 계산 */
function lenLines() {
  const keepRows = S.onb !== -1 ? S.rows : null;
  if (keepRows) S.rows = freshRows(today(), S.prefs.exp, S.prefs.style);
  try {
    const dt = nextDt(), N = todayItems(dt, false), Sh = todayItems(dt, true), led = S.mode === 'ledger';
    const m = N.filter((x) => !x.aux).length, a = N.length - m, nN = estMin(N, false), nS = estMin(Sh, true);
    const what = a ? tr('home.subAux', { m, a, n: nN }) : tr('home.sub', { m, n: nN });
    let rules = led ? [tr('len.cut.sets')] : [tr('len.cut.aux'), tr('len.cut.sets'), tr('len.hingeIf', { n: SHORT_MIN })];
    // 1.1 QA(11/30 대표님 "'약 30분'인데 '35분이 넘으면'이라 헷갈림"): 오늘 루틴에 실제로 일어나는 줄이기만 적음(허리·엉덩이 쉬기는 정말 쉴 때만, 왜 쉬는지 함께)
    if (V11 && !led) {
      const rowsN = N.filter((x) => !x.aux), hinge = shortPlan(rowsN).hinge;
      rules = [].concat(a ? [tr('len.cut.aux')] : [], N.some((x) => !x.aux && setsOfX(x, false) > 2) ? [tr('len.cut.sets')] : [], hinge ? [tr('len.hingeV', { n: SHORT_MIN })] : []);
    }
    const same = a === 0 && !N.some((x) => setsOfX(x, false) > 2) && Sh.length === N.length;   // 보조가 없고 이미 2세트씩이면 짧게 = 보통
    const note = same || (V11 && !rules.length) ? tr(led ? 'len.sameL' : 'len.same') : !led && nS > SHORT_MIN ? tr('len.over', { n: SHORT_MIN }) : '';
    const nb = (s) => s.replace(/ · /g, '\u00a0· ').replace(/([^\s·]) (?=~?\d)/g, '$1\u00a0').replace(/(\d) (?=\S)/g, '$1\u00a0');   // 가운뎃점은 앞 낱말에 붙여 줄 맨 앞에 안 오게(뒤에서는 줄바꿈 가능)   // '약 45분'·'4 exercises'처럼 숫자와 앞뒤 낱말은 한 줄에(좁은 폭에서 '약 / 45분)'로 갈라지지 않게)
    // 빈칸 없이 쓰는 일본어·중국어('約25分', '4種目')는 숫자와 바로 붙은 앞 한 글자·뒤 세 글자까지 한 덩어리로
    const keep = (h) => h.replace(/[^\s(（]?\d+[^\s)）・、,，。.]{0,3}/g, (x) => `<span class="nw">${x}</span>`);
    return `<p class="sub gap8 lenl" data-len="normal">${keep(t(led ? 'len.normalL' : 'len.normalS', { x: nb(what) }))}</p>`
      + `<p class="sub gap4 lenl" data-len="short">${keep(t('len.shortS', { cut: listJoin((rules.length ? rules : [tr('len.noCut')]).map(nb)), x: nb(tr('home.sub', { m: Sh.length, n: nS })) }))}</p>`
      + (note ? `<p class="sub gap4 lenl" data-len="note">${keep(esc(nb(note)))}</p>` : '');
  } finally { if (keepRows) S.rows = keepRows; }
}
function sheetHome() {
  const skipped = S.skips.includes(today()), rows = [], live = begunCur();
  if (!live && S.mode === 'course') rows.push(`<div><div class="row" style="display:block"><b>${t('len.today')}</b>${lenSeg('tlen', isShort(), tr('len.today'))}${lenLines()}</div></div>`);
  if (!live && S.mode === 'course') rows.push(`<div><button class="row" data-act="mode" data-v="ledger" data-edit="1"><span class="rl"><b>${t('mode.toMine')}</b><span>${t('mode.toMineS')}</span></span>${ICON.go}</button></div>`);
  if (!live && !skipped && !dayCount(today())) rows.push(`<div><button class="row" data-act="skip"><span class="rl"><b>${t('home.skip')}</b><span>${t('home.skipS')}</span></span></button></div>`);
  if (S.cur) rows.push(`<div><button class="row" data-act="drop"><span class="rl"><b class="warnc">${t('leave.drop')}</b></span></button></div>`);
  openSheet(tr('home.today'), `<div class="list">${rows.join('')}</div>`, 'hmore');
}
/* 운동 끝내기: 아직 남은 운동이 있으면 한 번 묻는다 */
function endAsk() {
  const left = S.cur ? S.cur.items.filter((x) => !itemDone(x)).length : 0;
  if (!left) { if (sheetOpen) closeSheet(); finishSession(); return; }
  openSheet(tr('work.finish'), `<p class="t16">${t('end.left', { n: cnt(left, 'moves') })}</p><div class="btns gap16" style="flex-direction:column;align-items:stretch;gap:8px"><button class="btn2 full" data-act="finish">${t('leave.finish')}</button><button class="tl" data-act="close">${t('end.keep')}</button></div>`, 'end');
}
function sheetMset(i) {
  const list = msetList(), x = list[i]; if (!x) return;
  const id = x.id, last = i >= list.length - 1;
  openSheet(nm(id), `<p class="lab">${t('mset.rest')}</p>
    <div class="timest"><button class="btn2" data-act="rest-d" data-i="${i}" data-d="-15" aria-label="${t('mset.restDown')}">−</button><b class="num t40">${mmss(restOf(id))}</b><button class="btn2" data-act="rest-d" data-i="${i}" data-d="15" aria-label="${t('mset.restUp')}">+</button></div>
    <p class="sub gap8">${t('mset.restS')}</p>
    ${last ? '' : `<div class="list top gap16">${tg('ss-' + i, t('mset.ss'), t('mset.ssS', {}) + ` (${esc(nm(list[i + 1].id))})`, ssOn(list, i)).replace('data-act="pref"', 'data-act="ss"')}</div>`}`, 'mset', 'mset');
  sheetI = i;
}
let sheetI = 0;
/* 14.2판 독립 점검: 동작 이름 나열에서 이름 안('원 암 덤벨 / 로우')은 안 꺾이고 쉼표 자리에서만 꺾이게(이름마다 한 덩어리, 한 줄보다 긴 이름만 안에서 꺾임) */
function nameList(ids) { return esc(listJoin(ids.map((id, i) => `\u0001${i}\u0001`))).replace(/\u0001(\d+)\u0001([,、，;]?)/g, (m, i, p) => `<span class="nmw">${esc(nm(ids[+i]))}${p}</span>`); }   // 14.2판 독립 점검: 이름 바로 뒤 쉼표(, 、 ，)는 이름 묶음 안에(쉼표가 다음 줄 맨 앞으로 가지 않게)
function renderHome() {
  if (S.prefs.sport !== 'weight') return renderSport(S.prefs.sport);
  // 14.2판: [한 번 더 운동하기]를 누르면(againAt = 그 운동의 at) 완료 카드 대신 다음 추천 루틴(A 했으면 B)이 평소처럼 보임. 그 운동을 끝내면 새 완료 카드
  const day = today(), doneToday = S.done && S.done.day === day && !S.cur && S.againAt !== S.done.at;
  if (S.mode === 'ledger' && !S.cur && !doneToday) return renderLedgerHome();
  const list = todayItems(), dt = nextDt(), cur = S.cur;
  const gap = gapDays(day);
  const ret = !cur && gap >= 8 && !doneToday;
  const lighter = ret ? (S.returnPick && S.returnPick.day === day ? S.returnPick.steps : RL.returnSteps(gap)) : 0;
  const retLine = ret ? `<div class="ret note gap8"><p class="t16 w6">${t('home.retHi', { n: gap })}</p><p class="sub">${lighter ? t('home.retLight', { n: `${lighter * RL.RETURN_PCT}%` }) : t('home.retKeep')}</p><button class="tl s" data-act="ret" data-v="${lighter ? 0 : RL.returnSteps(gap)}">${t(lighter ? 'home.retSame' : 'home.retLighter')}</button></div>` : '';
  const skipped = S.skips.includes(day) && !doneToday && !cur && !dayCount(day);   // 14.2판: 오늘 이미 운동했으면 '건너뛰었어요'는 안 보임
  let skipLine = '';
  if (skipped) {
    const w = weekInfo(), need = Math.max(0, w.succ - w.done);
    const msg = need === 0 ? t('skip.ok') : need <= w.left ? t('skip.left', { k: cnt(w.left, 'days'), n: cnt(need, 'days') }) : t('skip.end', { d: cnt(w.done, 'days') });
    skipLine = `<div class="note gap8"><p class="t16 w6">${t('skip.title')}</p><p class="sub">${msg}</p><button class="tl s" data-act="unskip">${t('ui.undo')}</button></div>`;
  }
  if (doneToday) {
    // 14판: 같은 날 한 번 더(하루 두 번이면 기록·달력에 '오늘 2회', 이번 주 목표는 하루로 셈)
    // 14.2판(11/25 대표님 "하루에 2번 이상 할 수도 있는데 1번 하고 들어가면 기록을 못 하네"): 작은 글자 단추 → 카드 안 큰 단추. 누르면 다음 추천 루틴 화면
    return `${topBar('done')}${sportChips()}${doneBlock(`<div class="nextday gap24"><p class="lab">${t('home.nextDay')}</p><p class="t16 w6 gap4">${nameList(list.map((x) => x.id))}</p><button class="btn2 full gap16 camb" data-act="again">${ICON.again}<span>${t('home.again')}</span></button></div>`)}
      ${weekBlock()}`;
  }
  const ready = readyRows();
  const n = cur ? cur.items.length : list.length, nDone = cur ? cur.items.filter(itemDone).length : 0, left = n - nDone;
  // 12판: 1세트도 기록하기 전에는 '오늘 운동 시작' 하나(이어서 하기·끝내기는 1세트 뒤부터)
  const begun = begunCur();
  let dock;
  if (!begun) dock = `<button class="cta start" data-act="start">${t('home.start')}</button>`;
  else if (!left) dock = `<button class="cta" data-act="finish">${t('work.finish')}</button>`;
  else dock = `<div class="dock-in"><button class="cta start" data-act="start">${t('home.resume')}</button><button class="btn2" data-act="endask">${t('home.end')}</button></div>`;
  if (cur && cur.rest) dock = restBar() + dock;
  return `${topBar('home')}${sportChips()}
    <section class="card rt">
      <div class="chead"><h1 class="t20">${t(S.mode === 'ledger' ? 'ledger.today' : 'home.today', { d: dt })}</h1><button class="ib" data-act="hmore" aria-label="${t('home.more')}">${ICON.more}</button></div>
      <p class="sub">${begun ? t('home.subGo', { d: nDone, n }) : homeSub(list)}</p>
      ${S.mode === 'ledger' ? '' : goalBadge()}
      ${S.mode === 'ledger' || !V11 ? '' : goalSeg(begun)}
      ${S.mode === 'ledger' ? '' : styleSeg(curStyle(), 'rstyle', t('set.style'))}
      ${retLine}${skipLine}
      ${routineList()}
      ${restLine()}
      ${cur && nDone ? '' : `<p class="sub hint gap8">${(cur ? cur.items : list).some((x) => x.aux) ? t('aux.note') : t('order.lead')}</p>`}
      ${ready.length ? `<div class="list top gap8"><div><button class="row upl" data-act="topromote"><span class="rl"><b>${t('home.ready')}</b></span><span class="rv"><span>${t('home.seeUp')}</span>${ICON.go}</span></button></div></div>` : ''}
    </section>
    ${weekBlock()}
    <div class="dock${cur && cur.rest ? ' resting' : ''}">${dock}</div>`;
}

/* ───────── 화면: 다른 종목(11판, 대표님 "하이브리드 종목 모드") ─────────
   10초 안에 적는 카드 하나 + 아래 '기록하기'. 기록은 S.acts({ day, kind, at, n, dur, ... }), 이번 주 목표·챌린지·12주 달력·오운완 카드에 같이 쓴다.
   - WOD: AMRAP(시간·라운드·추가 횟수) / EMOM(분·해낸 라운드) / For Time(분·초, 제한 시간). 동작 구성은 글로 적거나 칩으로 더함
   - 그룹 수업: 수업 이름(최근 이름 칩), 체감 강도(세션 RPE 다섯 칸), 수업 시간, 메모. 상표 수업 이름 목록은 넣지 않음
   - 레이스: 1km 달리기 8번 + 스테이션 8개(data.js RACE). 스톱워치로 구간을 끊거나 구간을 눌러 직접 적음, 총 시간은 구간 합 */
const hms = (sec) => { sec = Math.max(0, Math.round(sec)); const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), x = sec % 60; return h ? `${h}:${String(m).padStart(2, '0')}:${String(x).padStart(2, '0')}` : `${m}:${String(x).padStart(2, '0')}`; };
const raceSeg = (i) => (i % 2 === 0 ? { k: 'run', n: i / 2 + 1, d: '1km' } : { k: RACE.stations[(i - 1) / 2][0], n: (i - 1) / 2 + 1, d: RACE.stations[(i - 1) / 2][1] });
const segName = (g) => (g.k === 'run' ? tr('race.run', { n: g.n }) : tr('race.st.' + g.k));
const segDist = (g) => (/^\d+$/.test(g.d) ? tr('race.repsN', { n: g.d }) : g.d);
function raceLive() { const R = S.draft.race; if (V11 && R.t0 == null) return sum(R.laps.filter(Boolean)); return sum(R.laps.filter(Boolean)) + (R.acc || 0) + (R.t0 != null ? (Date.now() - R.last) / 1000 : 0); }   // 1.1 QA 2차: 멈췄을 땐 저장될 시간(끝낸 구간)만
const WOD_MOVES = ['burpee', 'pullup', 'pushup', 'squat', 'thruster', 'kbswing', 'wallball', 'boxjump', 'row'];   // 13판: 빠른 입력 보조(화이트보드에 한 줄씩 더함)
const numOf = (v) => { const x = parseInt(String(v == null ? '' : v).replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)).replace(/[^\d]/g, ''), 10); return Number.isFinite(x) ? x : null; };
const actName = (a) => tr(a.kind === 'wod' ? 'sport.wod' : a.kind === 'class' ? 'sport.class' : 'race.name');
/* 한 줄 요약(오늘 기록·기록 탭·오운완 카드 공통) */
function actLine(a) {
  const D = tr('ui.dot');
  if (a.kind === 'wod') {
    const ty = tr('wod.' + a.type), more = [].concat(a.rx ? [tr('wod.' + a.rx)] : [], a.rpe ? [tr('cls.rpeV', { n: a.rpe })] : []);   // 13판: Rx'd·Scaled, 체감 강도
    let base;
    if (a.type === 'amrap') base = [`${ty} ${tr('u.minN', { n: a.cap })}`, a.reps ? tr('wod.resRx', { r: a.rounds, x: a.reps }) : tr('wod.resR', { r: a.rounds })];
    else if (a.type === 'emom') base = [`${ty} ${tr('u.minN', { n: a.cap })}`].concat(a.rounds ? [tr('wod.resR', { r: a.rounds })] : []);
    else if (a.type === 'custom') base = [ty].concat(a.res ? [a.res] : [], a.cap ? [tr('u.minN', { n: a.cap })] : []);
    else base = [`${ty} ${hms(a.time)}`].concat(a.cap ? [tr('wod.capV', { n: a.cap })] : [], a.partner ? [tr('wod.withV', { p: a.partner })] : []);
    return base.concat(more).join(D);
  }
  if (a.kind === 'class') return [a.name].concat(a.rpe ? [tr('cls.rpeV', { n: a.rpe })] : [], a.min ? [tr('u.minN', { n: a.min })] : []).filter(Boolean).join(D) || tr('cls.done');
  const k = a.laps.filter(Boolean).length;
  return [hms(a.total)].concat(k < RACE_N ? [tr('race.partial', { n: k, t: RACE_N })] : []).join(D);
}
/* 13판(대표님 "샘플 고르기 대신 화이트보드처럼 직접 적기가 기본, 동작 칩은 빠른 입력 보조만"): 화이트보드 → 유형(For Time·AMRAP·EMOM·파트너·직접 입력) → 결과 → Rx'd/Scaled·체감 강도 */
function wodCard() {
  const w = S.draft.wod;
  const f = (k, label, unit, max, mode) => `<label class="fld"><span class="lab">${label}</span><span class="inrow"><input class="numin" data-dr="wod.${k}" type="text" inputmode="${mode || 'numeric'}" autocomplete="off" maxlength="${max || 3}" value="${esc(w[k])}"><span class="u">${unit}</span></span></label>`;
  const timeF = f('mm', t('wod.time'), t('u.min')) + f('ss', '&nbsp;', t('u.sec'), 2);
  const res = w.type === 'amrap' ? f('cap', t('wod.cap'), t('u.min')) + f('rounds', t('wod.rounds'), '') + f('reps', t('wod.reps'), t('u.reps'))
    : w.type === 'emom' ? f('cap', t('wod.cap'), t('u.min')) + f('rounds', t('wod.emomR'), '')
    : w.type === 'custom' ? f('cap', t('wod.minOpt'), t('u.min'))
    : timeF + f('cap', t('wod.capOpt'), t('u.min'));
  const txt = (k, label, ph, max) => `<label class="fld gap16"><span class="lab">${label}</span><input class="txtin" data-dr="wod.${k}" type="text" maxlength="${max}" autocomplete="off" value="${esc(w[k])}" placeholder="${ph}"></label>`;
  return `<section class="card wod"><h1 class="t20">${t('wod.title')}</h1><p class="sub">${t('wod.lead')}</p>${V11 ? `<p class="hint1">${t('wod.guide')}</p>` : ''}
    <label class="fld gap16"><span class="lab">${t('wod.board')}</span><textarea class="memo board" data-dr="wod.moves" maxlength="600" rows="5" placeholder="${t('wod.boardPh')}">${esc(w.moves)}</textarea></label>
    <p class="lab gap8">${t('wod.quick')}</p>
    <div class="chips">${WOD_MOVES.map((k) => `<button class="btn2 chip" data-act="wod-mv" data-v="${k}">${t('wodm.' + k)}</button>`).join('')}</div>
    <h2 class="lab gap24">${t('wod.type')}</h2>
    <div class="seg wtype" role="radiogroup" aria-label="${t('wod.type')}">${WOD_TYPES.map((k) => `<button class="btn2" role="radio" aria-checked="${w.type === k}" data-act="wod-type" data-v="${k}">${t('wod.' + k)}</button>`).join('')}</div>
    <p class="sub gap4">${t('wod.typeS.' + w.type)}</p>
    ${w.type === 'custom' ? txt('res', t('wod.res'), t('wod.resPh'), 60) : ''}
    <div class="bodyin gap16">${res}</div>
    ${w.type === 'partner' ? txt('partner', t('wod.pname'), t('wod.pnamePh'), 40) : ''}
    <h2 class="lab gap24">${t('wod.rxH')}</h2>
    <div class="seg" role="radiogroup" aria-label="${t('wod.rxH')}">${['rx', 'scaled'].map((k) => `<button class="btn2" role="radio" aria-checked="${w.rx === k}" data-act="wod-rx" data-v="${k}">${t('wod.' + k)}</button>`).join('')}</div>
    <p class="sub gap4">${t('wod.rxS')}</p>
    <h2 class="lab gap16">${t('cls.rpe')}</h2>
    ${rpeSeg(w.rpe, 'wod-rpe')}
    <p class="sub gap4">${t('wod.rpeS')}</p>
  </section>`;
}
/* 체감 강도 다섯 칸(그룹 수업·WOD 같은 모양) */
const rpeSeg = (cur, act) => `<div class="seg rpe" role="radiogroup" aria-label="${t('cls.rpe')}">${RPE.map((v) => `<button class="btn2" role="radio" aria-checked="${cur === v}" data-act="${act}" data-v="${v}"><span class="rn">${v}</span><small>${t('rpe.' + v)}</small></button>`).join('')}</div>`;
function classCard() {
  const c = S.draft.cls;
  const recent = [...new Set(S.acts.filter((a) => a.kind === 'class' && a.name).map((a) => a.name).reverse())].slice(0, 4);
  return `<section class="card cls"><h1 class="t20">${t('cls.title')}</h1><p class="sub">${t('cls.lead')}</p>
    <label class="fld gap16"><span class="lab">${t('cls.name')}</span><input class="txtin" data-dr="cls.name" type="text" maxlength="40" autocomplete="off" value="${esc(c.name)}" placeholder="${t('cls.namePh')}"></label>
    ${recent.length ? `<div class="chips">${recent.map((n) => `<button class="btn2 chip" aria-pressed="${n === c.name}" data-act="cls-name" data-v="${esc(n)}">${esc(n)}</button>`).join('')}</div>` : ''}
    <h2 class="lab gap16">${t('cls.rpe')}</h2>
    ${rpeSeg(c.rpe, 'cls-rpe')}
    <p class="sub gap4">${t('cls.rpeS')}</p>
    <div class="bodyin gap16"><label class="fld"><span class="lab">${t('cls.min')}</span><span class="inrow"><input class="numin" data-dr="cls.min" type="text" inputmode="numeric" autocomplete="off" maxlength="3" value="${esc(c.min)}"><span class="u">${t('u.min')}</span></span></label></div>
    <label class="fld gap16"><span class="lab">${t('cls.memo')}</span><textarea class="memo" data-dr="cls.memo" maxlength="200" rows="2" placeholder="${t('cls.memoPh')}">${esc(c.memo)}</textarea></label>
  </section>`;
}
function raceCard() {
  const R = S.draft.race, run = R.t0 != null, next = R.laps.findIndex((x) => x == null), filled = R.laps.filter(Boolean).length;
  const rows = R.laps.map((v, i) => { const g = raceSeg(i); return `<li><button class="row lap${run && i === next ? ' on' : ''}" data-act="lap" data-i="${i}"><span class="rl"><b>${esc(segName(g))}</b><span>${esc(segDist(g))}</span></span><span class="rv"><span class="num lt">${v ? hms(v) : '—'}</span>${ICON.go}</span></button></li>`; }).join('');
  const ctl = run ? `<button class="btn2 full" data-act="race-lap">${t('race.lap', { s: segName(raceSeg(next)) })}</button><div class="btns gap8"><button class="tl" data-act="race-stop">${t('race.stop')}</button></div>`
    : `<button class="btn2 full" data-act="race-go"${next < 0 ? ' disabled' : ''}>${t(filled || R.acc ? 'race.resume' : 'race.start')}</button>${filled || R.acc ? `<div class="btns gap8"><button class="tl warn" data-act="race-clear">${t('race.clear')}</button></div>` : ''}`;
  return `<section class="card race"><h1 class="t20">${t('race.title')}</h1><p class="sub">${t('race.lead')}</p>${V11 ? `<p class="hint1">${t('race.guide')}</p>` : ''}
    <p class="lab gap16">${t('race.total')}</p><p class="num t40 gap4" id="raceT">${hms(raceLive())}</p>
    <p class="sub gap4" id="raceS">${run ? t('race.now', { s: segName(raceSeg(next)) }) : t('race.done', { n: filled, t: RACE_N })}</p>
    ${V11 && !run && R.acc >= 1 && next >= 0 ? `<p class="sub gap4">${t('race.accNote', { s: segName(raceSeg(next)), t: hms(Math.round(R.acc)) })}</p>` : ''}
    <div class="gap16">${ctl}</div>
    <ol class="list laps top gap8">${rows}</ol>
    <p class="sub gap8">${t('race.tapEdit')}</p>
  </section>`;
}
function sheetLap(i) {
  const v = S.draft.race.laps[i], g = raceSeg(i);
  lapI = i;
  openSheet(segName(g), `<p class="sub">${esc(segDist(g))}</p><div class="bodyin gap16"><label class="fld"><span class="lab">${t('race.timeL')}</span><span class="inrow"><input id="lapM" class="numin" type="text" inputmode="numeric" autocomplete="off" maxlength="3" value="${v ? Math.floor(v / 60) : ''}"><span class="u">${t('u.min')}</span></span></label>
    <label class="fld"><span class="lab">&nbsp;</span><span class="inrow"><input id="lapS" class="numin" type="text" inputmode="numeric" autocomplete="off" maxlength="2" value="${v ? v % 60 : ''}"><span class="u">${t('u.sec')}</span></span></label></div>
    <p class="sub gap8" id="lapMsg" role="status">${t('race.editS')}</p>
    <button class="cta gap16" data-act="lapsave">${t('kin.ok')}</button>${v && S.draft.race.t0 == null && !S.draft.race.acc ? `<button class="tl warn gap8" data-act="lapclear">${t('race.lapClear')}</button>` : ''}`, 'lap');
}
let lapI = 0;
function lapApply() {
  const m = numOf((document.getElementById('lapM') || {}).value), x = numOf((document.getElementById('lapS') || {}).value), msg = document.getElementById('lapMsg');
  const sec = (m || 0) * 60 + (x || 0);
  if (!sec || (x != null && x >= 60) || sec > 4 * 3600) { if (msg) { msg.textContent = tr('race.badT'); msg.classList.add('warnc'); } return; }
  const R = S.draft.race, cur = R.laps.findIndex((x) => x == null);
  R.laps[lapI] = sec;
  if (lapI === cur) { R.acc = 0; if (R.t0 != null) R.last = Date.now(); }   // 재던 구간을 직접 적으면 그 구간은 끝, 다음 구간을 새로 잼
  if (R.t0 != null && R.laps.every(Boolean)) { R.t0 = null; R.last = null; }
  closeSheet(); save(); render();
}
/* 오늘 이 종목 기록(지우기)과 오운완 카드 단추 */
function actDoneCard(kind) {
  const mine = S.acts.filter((a) => a.day === today() && a.kind === kind);
  if (!mine.length) return '';
  return `<section class="card adone"><p class="lab">${t('sport.todayH')}</p><ul class="list gap4">${mine.map((a) => `<li class="row"><span class="rl"><b>${esc(actName(a))}</b><span>${esc(actLine(a))}</span></span><button class="tl s mut" data-act="act-del" data-at="${a.at}">${t('sport.del')}</button></li>`).join('')}</ul>
    <button class="btn2 full gap16 camb" data-act="share-go" data-k="a${mine[mine.length - 1].at}">${ICON.cam}<span>${t('share.make')}</span></button></section>`;
}
function renderSport(sp) {
  const card = sp === 'wod' ? wodCard() : sp === 'class' ? classCard() : raceCard();
  // 웨이트 운동을 하던 중이면 맨 위에 한 줄(누르면 웨이트로 돌아가 이어서)
  const begun = begunCur();   // 1세트라도 한 뒤에만
  const cur = begun ? `<section class="card wip"><div class="list"><div><button class="row" data-act="sport" data-v="weight"><span class="rl"><b>${t('sport.wip')}</b><span>${t('home.subGo', { d: S.cur.items.filter(itemDone).length, n: S.cur.items.length })}</span></span><span class="rv"><span>${t('home.resume')}</span>${ICON.go}</span></button></div></div></section>` : '';
  return `${topBar('sport')}${sportChips()}${cur}${actDoneCard(sp)}${card}${weekBlock()}
    <div class="dock"><button class="cta" data-act="act-save">${t('sport.save.' + sp)}</button></div>`;
}
/* 기록하기: 빈칸·이상한 값은 알림 띠로 알려 주고 저장하지 않는다 */
function saveAct() {
  const sp = S.prefs.sport, D = S.draft; let rec = null, err = '';
  if (sp === 'wod') {
    const w = D.wod, cap = numOf(w.cap), rounds = numOf(w.rounds), reps = numOf(w.reps), mm = numOf(w.mm), ss = numOf(w.ss), board = w.moves.trim().slice(0, 600);
    if (w.type === 'amrap') {
      if (!cap || cap > 180) err = 'wod.errCap';
      else if (rounds == null && reps == null) err = 'wod.errRounds';
      else rec = { type: 'amrap', cap, rounds: Math.min(rounds || 0, 999), reps: Math.min(reps || 0, 999), dur: cap * 60 };
    } else if (w.type === 'emom') {
      if (!cap || cap > 180) err = 'wod.errCap';
      else rec = { type: 'emom', cap, rounds: rounds ? Math.min(rounds, 999) : null, dur: cap * 60 };
    } else if (w.type === 'custom') {
      const res = w.res.trim().slice(0, 60);
      if (!res && !board) err = 'wod.errCustom';
      else if (cap != null && (cap < 1 || cap > 300)) err = 'wod.errCap';
      else rec = { type: 'custom', res, cap: cap || null, dur: cap ? cap * 60 : null };
    } else {
      const sec = (mm || 0) * 60 + (ss || 0);
      if (!sec || (ss != null && ss >= 60) || sec > 180 * 60) err = 'wod.errTime';
      else rec = { type: w.type, time: sec, cap: cap && cap <= 180 ? cap : null, dur: sec };
      if (rec && w.type === 'partner' && w.partner.trim()) rec.partner = w.partner.trim().slice(0, 40);
    }
    if (rec) { rec.moves = board; if (['rx', 'scaled'].includes(w.rx)) rec.rx = w.rx; if (RPE.includes(w.rpe)) rec.rpe = w.rpe; }
  } else if (sp === 'class') {
    const c = D.cls, min = numOf(c.min);
    if (min != null && (min < 1 || min > 300)) err = 'cls.errMin';
    else rec = { name: c.name.trim().slice(0, 40), rpe: c.rpe, min: min || null, memo: c.memo.trim().slice(0, 200), dur: min ? min * 60 : null };
  } else {
    const R = D.race;
    if (R.t0 != null) err = 'race.errRun';
    else if (!R.laps.some(Boolean) && !(R.acc >= 1)) err = 'race.errNone';
    else {
      // 멈춘 동안 쌓인 지금 구간 시간(acc)은 그 구간(첫 빈 구간)의 기록으로(마지막 '끝'을 안 눌러도 빠지지 않게)
      const laps = R.laps.slice(), k = laps.findIndex((x) => x == null);
      // 1.1 QA(11/30 대표님 "달리기 1만 끝내고 저장했는데 2/16구간"): 끝을 누른 구간만 기록·총 시간에 셈(1.0은 멈춘 동안 시간을 다음 구간으로 넣었음)
      if (!V11 && R.acc >= 1 && k >= 0) laps[k] = Math.round(R.acc);
      if (V11 && !laps.some(Boolean)) { toast(tr('race.errNone')); return; }
      const total = sum(laps.filter(Boolean)); rec = { laps, total, dur: total };
    }
  }
  if (err) { toast(tr(err)); return; }
  Object.assign(rec, { id: GymStore.uuid(), day: today(), kind: sp, at: Date.now() });
  rec.mn = monthNo(rec.day, rec.at); S.acts.push(rec);   // 14.2판: 그달 몇 번째(오운완 카드 번호)
  const F = freshDraft();
  if (sp === 'wod') D.wod = Object.assign(F.wod, { type: D.wod.type }); else if (sp === 'class') D.cls = F.cls; else D.race = F.race;
  chalReward(); S.shareSel = 'a' + rec.at;
  save(); render(true); toast(tr('sport.saved'), 'ok');
}

/* ───────── 화면: 운동 중(10판: 세트 표 + 자동 휴식 타이머) ─────────
   대표님 1차 수정(2026-11-23) "실제 헬스장에서 땀 흘리며 쓰는 사람 기준":
   - 첫 화면에서 아무 운동이나 눌러 들어옴(자유 순서). 뒤로 가기 = 운동 목록(운동은 이어짐)
   - 세트 표: 세트마다 [이전 기록 | 무게 | 횟수 | 완료 체크]. 체크를 누르면 바로 아래 고정 휴식 타이머(−15초·+15초·건너뛰기)
   - 남은 개수(여유) 질문은 마지막 세트를 체크했을 때만, 표 바로 아래 카드에(고르면 다음 무게에 반영). 찾기 세트는 여유를 골라야 끝남
   - 사용법·흔한 실수는 '자세 팁 보기'로 접어 두고, 첫 화면에는 움직이는 그림 + 세트 표만 */
let tipsFor = null;   // 자세 팁을 펼친 동작(다른 동작으로 가면 다시 접힘)
const CHEV = '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 5l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function rirLabel(v) { return v === 0 ? tr('rir.0') : v === 2 ? tr('rir.2') : v === 4 ? tr('rir.4') : tr('rir.n', { n: v }); }
/* 단추 안에서는 '0개·한계'를 숫자와 작은 설명 두 줄로(좁은 칸에서 아무 데서나 꺾이지 않게) */
function rirBtn(v) { const [a, b] = rirLabel(v).split(/\s*[·・]\s*/); return b ? `<span class="rn">${esc(a)}</span><small>${esc(b)}</small>` : `<span class="rn">${esc(a)}</span>`; }
/* 이전 기록: 지난번 그 동작을 한 날의 같은 세트 무게 × 횟수(세트마다 무게가 다르면 그 세트 무게) */
function prevOf(id) { for (let k = S.sessions.length - 1; k >= 0; k--) { const x = S.sessions[k].items.find((i) => i.id === id); if (x) return x; } return null; }
function prevCell(id, i, P) {
  if (!P || P.reps[i] == null) return '—';
  const w = P.ws && P.ws[i] != null ? P.ws[i] : P.kg;
  return `${MOVES[id].eq === 'body' && !w ? tr('w.body0') : kgs(w)}×${P.reps[i]}`;
}
/* 무게 −/+ 한 번: 장비 한 칸(머신 5kg·덤벨 2kg·바벨 2.5kg). 직접 입력한 55.3처럼 칸에 안 맞으면 먼저 가까운 칸으로 */
function kgStep(id, kg, dir) {
  const st = stepOf(id), q = kg / st, on = Math.abs(q - Math.round(q)) < 1e-6;
  return rnd(on ? kg + dir * st : (dir > 0 ? Math.ceil(q) : Math.floor(q)) * st);
}
function setTable(it) {
  const P = prevOf(it.id), u = U(), rows = [];
  const lastDone = it.sets.map((s) => s.done).lastIndexOf(true), ai = it.find ? -1 : it.sets.findIndex((s) => !s.done);
  const row = (label, prev, s, cls, chk, edit) => {
    const wp = wparts(it.id, s.kg);
    // 14.1판(독립 점검): 맨몸 동작은 무게 칸(64px)에 'bodyweight'·'peso corporal'이 안 들어가 횟수와 겹쳤음 → 표 전용 짧은 글(w.body0s)을 작은 글자로, 두 낱말이면 두 줄
    const bw = MOVES[it.id].eq === 'body' && !s.kg, wcell = bw ? `<span class="cw txt">${t('w.body0s')}</span>` : `<span class="cw num">${kgBig(wp.n)}</span>`;
    // 끝낸 세트는 무게·횟수 칸을 눌러 고침(앞 세트를 잘못 적었을 때 뒤 세트를 되돌리지 않아도 되게)
    const cells = edit != null ? `<button class="tl cedit" data-act="editset" data-i="${edit}" aria-label="${t('work.editL', { s: tr('work.setNl', { n: edit + 1 }) })}">${wcell}<span class="cr num">${s.reps}</span></button>` : `${wcell.replace('<span class="cw', '<span role="cell" class="cw')}<span class="cr num" role="cell">${s.reps}</span>`;
    return `<div class="srow${cls ? ' ' + cls : ''}" role="row"><span class="sn" role="cell">${esc(label)}</span><span class="sp" role="cell">${esc(prev)}</span>${cells}<span class="sc" role="cell">${chk}</span></div>`;
  };
  const done = `<span class="chk on" role="img" aria-label="${t('work.doneL')}">${ICON.check}</span>`;
  it.finds.forEach((s) => rows.push(row(tr('work.findL'), '—', s, s.done ? 'done' : 'on', s.done ? done : `<span class="chk wait" aria-hidden="true">${CHEV}</span>`)));   // 찾기 세트는 표 아래 여유 단추로 끝(체크 단추가 아님)
  if (!it.find) it.sets.forEach((s, i) => {
    let c;
    if (s.done && i === lastDone) c = `<button class="ib chk on${once.chk.it === it && once.chk.i === i && !REDUCE ? ' pop' : ''}" data-act="undoask" data-i="${i}" aria-label="${t('work.undoSet', { s: tr('work.setN', { n: i + 1 }) })}">${ICON.check}</button>`;
    else if (s.done) c = done;
    else if (i === ai && it.safe) c = `<button class="ib chk go" data-act="setchk" aria-label="${t('work.setDone', { n: i + 1 })}">${ICON.check}</button>`;
    else c = '<span class="chk off" aria-hidden="true"></span>';
    rows.push(row(String(i + 1), prevCell(it.id, i, P), s, s.done ? 'done' : i === ai ? 'on' : '', c, s.done ? i : null));
  });
  return `<div class="stbl" role="table" aria-label="${t('work.tableL', { m: nm(it.id) })}"><div class="sth" role="row"><span role="columnheader">${t('work.colSet')}</span><span role="columnheader">${t('work.colPrev')}</span><span role="columnheader">${t('work.colKg', { u })}</span><span role="columnheader">${t('work.colReps')}</span><span role="columnheader" aria-label="${t('work.doneL')}"></span></div>${rows.join('')}</div>`;
}
/* 13판: 무게 옆 kg | lb 한 번 누르기(설정의 단위와 같은 값, g 정수로 저장해 오가도 그대로) */
const unitTg = () => `<span class="utg" role="radiogroup" aria-label="${t('set.unit')}">${['kg', 'lb'].map((u) => `<button class="tl" role="radio" aria-checked="${u === U()}" data-act="${u === U() ? 'noop' : 'unit'}" data-v="${u}">${u}</button>`).join('')}</span>`;
/* 지금 세트(표에서 강조된 줄)의 무게·횟수 −/+ */
function curCard(it) {
  const isFind = it.find, arr = isFind ? it.finds : it.sets, i = arr.findIndex((s) => !s.done);
  if (i < 0 || !it.safe) return '';
  const s = arr[i], wp = wparts(it.id, s.kg), n = isFind ? null : it.sets.length, w1 = `${stepOf(it.id)}${U()}`;
  // 무게 −/+는 장비 한 칸(10판), 꾹 누르면 연속으로(7판). 무게 숫자를 누르면 직접 입력(8판, 0.1 단위)
  return `<div class="curset" id="curSet">
      <div class="cshead"><p class="lab">${isFind ? t('work.findH', { r: s.reps }) : t('work.setOf', { i: i + 1, n })}</p>${unitTg()}</div>
      ${MOVES[it.id].eq === 'bar' ? `<button class="tl s barchip" data-act="barpick">${t('bar.chip', { w: `${kgs(S.prefs.bar)}${U()}` })}${CHEV}</button>` : ''}
      <div class="steppers">
        <div class="stp"><span class="lab">${t('work.weight')}${wp.q && MOVES[it.id].eq !== 'bar' ? ` · ${esc(wp.q)}` : ''}</span><div class="row2"><button class="btn2 hold" data-act="kg" data-d="-1" aria-label="${t('work.kgDown', { w: w1 })}"${kgStep(it.id, s.kg, -1) < minKg(it.id) ? ' disabled' : ''}>−</button><button class="tl val kgtap" data-act="kgtype" aria-label="${t('kin.open', { w: wtext(it.id, s.kg) })}">${MOVES[it.id].eq === 'body' && !s.kg ? `<b class="bwtx" id="kgV">${t('w.body0s')}</b>` : `<b class="num t40" id="kgV">${kgBig(wp.n)}</b>`}${wp.u ? `<small>${wp.u}</small>` : ''}</button><button class="btn2 hold" data-act="kg" data-d="1" aria-label="${t('work.kgUp', { w: w1 })}">+</button></div></div>
        <div class="stp"><span class="lab">${t('work.reps')}</span><div class="row2"><button class="btn2 hold" data-act="reps" data-d="-1" aria-label="${t('work.repsDown')}"${s.reps <= 1 ? ' disabled' : ''}>−</button><span class="val"><b class="num t40" id="repV">${s.reps}</b><small>${t('work.repU')}</small></span><button class="btn2 hold" data-act="reps" data-d="1" aria-label="${t('work.repsUp')}"${s.reps >= 40 ? ' disabled' : ''}>+</button></div></div>
      </div>
    </div>`;
}
/* 찾기 세트: 여유를 고르면 끝(고른 대로 본 세트 무게를 정함) */
function findAsk(it) {
  if (!it.find || !it.safe) return '';
  const solo = !!MOVES[it.id].solo;   // 14.2판: 옆에서 잡아 줄 사람 설정 없음 → 바벨 스쿼트·벤치는 늘 0개(한계까지) 못 고름
  return `<div class="ask" id="askCard"><p class="t16 w6">${t('work.findQ')}</p>${V11 ? `<p class="sub">${t('rir.what')}</p>` : ''}<p class="sub">${t('work.findS')}</p><div class="rir big gap8" role="group" aria-label="${t('work.findQ')}">${[0, 1, 2, 4].map((v) => `<button class="btn2" data-act="finddone" data-v="${v}" aria-label="${esc(rirLabel(v))}"${solo && v === 0 ? ' disabled' : ''}>${rirBtn(v)}</button>`).join('')}</div>${solo ? `<p class="sub gap8">${t('rir.solo')}</p>` : ''}</div>`;
}
/* 마지막 세트를 끝낸 운동: 여유 질문(고르면 다음 무게에 반영, 안 골라도 됨) + 다음 무게 한 줄 + 덤벨 내려놓기 */
function askFor(m, other) {
  const it = S.cur.items[m]; if (!itemDone(it)) return '';
  const s = it.sets[it.sets.length - 1], mv = MOVES[it.id], solo = !!mv.solo;
  const q = other ? t('rir.qOther', { m: nm(it.id) }) : t('rir.q');
  const r = predict(it, S.cur.day);
  const next = r ? `<p class="t16 nextw gap16">${th('work.nextLine', { x: tr('work.flash_' + r.type) }, { w: `<b>${esc(wnum(it.id, r.kg))}</b>` })}</p>` : '';
  const pd = !other && /^db/.test(mv.eq) ? `<p class="sub gap4">${t(mv.lying ? 'pd.lying' : 'pd.stand')} <button class="tl s" data-act="putdown" data-id="${it.id}">${t('pd.see')}</button></p>` : '';
  return `<div class="ask" id="${other ? 'askOther' : 'askCard'}"><p class="lab">${t('rir.last')} · ${t('rir.opt')}</p><p class="t16 w6 gap4">${q}</p>${V11 ? `<p class="sub">${t('rir.what')}</p>` : ''}
    <div class="rir gap8" role="radiogroup" aria-label="${q}">${[0, 1, 2, 4].map((v) => `<button class="btn2" role="radio" aria-checked="${s.rir === v}" data-act="rir" data-m="${m}" data-v="${v}" aria-label="${esc(rirLabel(v))}"${solo && v === 0 ? ' disabled' : ''}>${rirBtn(v)}</button>`).join('')}</div>
    ${solo ? `<p class="sub gap8">${t('rir.solo')}</p>` : ''}${next}${pd}</div>`;
}
/* 아래 고정 휴식 타이머: 세트를 체크하면 바로 흐른다 */
function restBar() {
  const r = S.cur.rest; if (!r) return '';
  const left = Math.max(0, Math.ceil((r.end - Date.now()) / 1000));
  return `<div class="restbar${left === 0 ? ' over' : ''}" id="restBox"><div class="rbrow"><p class="rbt"><span class="lab" id="restS">${left === 0 ? t('rest.over') : t('rest.title')}</span><b class="num" id="restT">${mmss(left)}</b></p><span class="rbb"><button class="btn2" data-act="restd" data-d="-15">${t('rest.minus')}</button><button class="btn2" data-act="restd" data-d="15">${t('rest.plus')}</button><button class="btn2" data-act="restoff">${t('rest.stop')}</button></span></div><div class="pbar"><i id="restB" style="width:${Math.round(100 * (1 - left / r.total))}%"></i></div></div>`;
}
function safetyBlock(it) {
  const m = MOVES[it.id];
  const bench = m.safety === 'bench';
  return `<div class="safety">
    <h2 class="sec">${t('safe.h')}</h2>
    ${FIG.safety(bench ? 'bench' : 'squat', t('safe.figLabel'))}
    <p class="t16 gap8">${t(bench ? 'safe.bench' : 'safe.squat')}</p>
    <p class="sub gap4">${t('safe.note')}</p>
  </div>`;
}
function msgText(msg) { return msg ? t(`work.${msg.k}`, { w: wtext(msg.id, msg.kg), x: rirText(msg.id) }) : ''; }
/* 자세 팁(접어 둠): 사용법(맞추기·준비 → 하기 → 주의) + 흔한 실수 한 줄 */
function tipsBody(id) { return useBlock(id); }   // 13판: 세팅 / 동작 포인트 / 흔한 실수
/* 13판(대표님 "각 운동 옆에서도 머신 ↔ 프리웨이트 전환이 즉시 보이게"): 운동 이름 바로 아래 두 칸. 지금 종류가 눌린 칸, 다른 칸을 누르면 바로 바꿈 */
function kindSeg(it) {
  const started = it.sets.some((s) => s.done) || it.finds.some((s) => s.done), k = kindOf(it.id);
  if (k === 'body') return '';
  const f = started ? null : flipOf(it.id, it.fam, it.step, S.cur.dt, S.cur.items.map((y) => y.id).filter((y) => y !== it.id));
  if (!f) return '';
  return `<div class="seg kseg gap8" role="radiogroup" aria-label="${t('kty.label')}">${['machine', 'free'].map((x) => `<button class="btn2" role="radio" aria-checked="${x === k}" data-act="${x === k ? 'noop' : 'flip'}" data-i="${S.cur.idx}"${x === k ? '' : ` aria-label="${t('flip.L', { a: nm(it.id), b: nm(f.id) })}"`}>${t('kty.' + x)}</button>`).join('')}</div>`;
}
/* 14판(회의 합의 5번): 기구 바꾸기 안 [이 기구 없어요]. 그 동작에 꼭 있어야 하는 기구 가운데 가장 좁은 것(그 기구를 쓰는 동작 수가 가장 적은 것) 하나를 '없음'으로.
   예: 바벨 스쿼트(스쿼트 랙·바벨) → 스쿼트 랙, 덤벨 벤치 프레스(덤벨·벤치) → 벤치 */
const needUse = (e) => Object.values(MOVES).filter((m) => m.need.includes(e)).length;
const needKey = (id) => { const n = MOVES[id].need; return n.length ? n.slice().sort((a, b) => needUse(a) - needUse(b))[0] : null; };
/* 시작 안 한 오늘 동작 가운데 없는 기구가 필요한 것: 같은 줄 다른 동작으로, 없으면 오늘 쉼. 돌려주는 값: 쉬게 된 줄 이름 */
function dropMissing() {
  if (!S.cur) return [];
  const rested = [], cur = S.cur.items[S.cur.idx];
  S.cur.items = S.cur.items.map((it) => {
    if (has(it.id) || it.sets.some((x) => x.done) || it.finds.some((x) => x.done)) return it;
    const base = it.from || it.id, alt = altsFor(base, it.step, S.cur.items.map((x) => x.id))[0];
    if (alt) { const nit = makeItem(it.fam, it.step, alt, 0, base, keepO(it)); nit.prev = it.prev || JSON.stringify(it); return nit; }
    rested.push(it.aux ? nm(it.id) : famName(it.fam)); return null;
  }).filter(Boolean);
  if (!S.cur.items.length) { S.cur = null; S.screen = 'home'; return rested; }
  const k = S.cur.items.indexOf(cur); S.cur.idx = k >= 0 ? k : Math.min(S.cur.idx, S.cur.items.length - 1);
  repair(); S.cur.rest = null; S.cur.ask = null;
  return rested;
}
const noHaveBtn = (id) => { const k = id && needKey(id); return k && !S.prefs.missing.includes(k) ? `<button class="tl s" data-act="nohave" data-id="${id}">${t('equip.noHave', { e: tr('eqn.' + k) })}</button>` : ''; };
const barSeg = () => `<div class="seg gap8" role="radiogroup" aria-label="${t('bar.title')}">${RL.UNIT[U()].bars.map((v) => `<button class="btn2" role="radio" aria-checked="${S.prefs.barAsk && v === S.prefs.bar}" data-act="barset" data-v="${v}">${kgs(v)}${U()}</button>`).join('')}</div>`;
/* 봉 무게를 바꾸면 아직 안 한 세트 가운데 봉보다 가벼운 것은 봉 무게로, 찾기 세트는 새 시작 무게로 */
function applyBar(v) {
  const P = S.prefs; P.bar = v; P.barAsk = true;
  if (!S.cur) return;
  for (const it of S.cur.items) {
    if (MOVES[it.id].eq !== 'bar') continue;
    for (const f of it.finds) if (!f.done && f.kg < v) f.kg = v;
    if (it.find && it.finds.length === 1 && !it.finds[0].done) it.finds[0].kg = startKg(it.id);
    for (const x of it.sets) if (!x.done && x.kg != null && x.kg < v) x.kg = v;
    if (it.kg != null && it.kg < v && !it.sets.some((x) => x.done)) it.kg = v;
  }
}
function renderWork() {
  const cur = S.cur;
  const it = curItem(), m = MOVES[it.id], n = cur.items.length, p = plan(it.id, weekNo(cur.day));
  const allDone = itemDone(it), nDone = cur.items.filter(itemDone).length, left = n - nDone;
  const notes = [];
  // 1.1 QA(11/30 대표님 "레그 프레스로 바뀐 뒤에도 '덤벨 없어요'가 남음"): 머신으로 바뀌면 앞 동작 기구 단추는 숨김. 기록을 남기고 이어 붙인 동작은 되돌리기 대신 다른 동작만
  if (it.from) notes.push(`<p class="note1">${t('work.swapped', { a: nm(it.from), b: nm(it.id) })}</p><div class="btns">${V11 && (!it.prev || it.sets.some((s) => s.done)) ? '' : `<button class="tl s" data-act="swapback">${t('ui.undo')}</button>`}<button class="tl s" data-act="alts">${t('work.otherMoves')}</button>${V11 && kindOf(it.id) === 'machine' ? '' : noHaveBtn(it.from)}</div>`);
  if (it.lighter) notes.push(`<p class="note1">${t('work.lighter', { n: `${it.lighter * RL.RETURN_PCT}%` })}</p>`);
  if (it.rm && !it.manual && !it.sets.some((s) => s.done) && !it.finds.some((s) => s.done)) notes.push(`<p class="note1 rmnote">${it.rm.ref ? t('rm.ref', { b: tr('rm.' + it.rm.b) }) : t('rm.rec', { p: it.rm.p })}</p>`);   // 1.1 1RM
  const st = S.moves[it.id];
  if (!it.find && st && st.justUp && st.note && st.note.type === 'up' && !it.sets.some((s) => s.done)) notes.push(`<p class="note1">${t('work.justUp', { hi: p.hi, lo: p.lo })}</p>`);
  if (it.msg) notes.push(`<p class="note1">${msgText(it.msg)}</p>${S.undo && S.undo.label && S.undo.label.k === 'find' && S.undo.until > Date.now() && !it.sets.some((x) => x.done) ? `<button class="tl s undo-t" data-act="undo">${t('ui.undo')}</button>` : ''}`);
  if (cur.ssGo === cur.idx) notes.push(`<p class="note1">${t('work.ssGo', { m: nm(it.id) })}</p>`);
  // 14판(대표님 결정 3): 바벨 동작이 처음 나온 날 한 번만 봉 무게를 물음. 설정에서는 뺐고, 무게 칸 위 '봉 포함 20kg'을 누르면 언제든 바꿈
  if (m.eq === 'bar' && !S.prefs.barAsk && it.safe) notes.push(`<div class="note barask"><p class="t16 w6">${t('bar.q')}</p>${barSeg()}<p class="sub gap4">${t('bar.qS')}</p></div>`);
  // 14판(회의 합의 3번): 무게 버튼 설명은 설정에서 빼고 운동 화면에서 처음 한 번만(첫 세트를 끝내면 다시 안 나옴)
  if (!S.seen.kgTip && it.safe && !it.find && m.eq !== 'body') notes.push(`<p class="note1">${t('work.kgTip', { m: `${RL.UNIT[U()].eq.machine}${U()}`, d: `${RL.UNIT[U()].eq.db2}${U()}`, b: `${RL.UNIT[U()].eq.bar}${U()}` })}</p>`);
  const pi = it.pair != null ? it.pair : it.pairOf, ssLine = pi != null && cur.items[pi] ? `<p class="lab gap4">${t('work.ssLine', { a: nm(cur.items[Math.min(cur.idx, pi)].id), b: nm(cur.items[Math.max(cur.idx, pi)].id) })}</p>` : '';
  // 아래 고정: 휴식 타이머(쉬는 중) + 주 버튼(세트 완료 / 다음 운동 고르기 / 운동 끝내기). 찾기 세트는 표 아래 여유 버튼이 끝냄
  let cta = '';
  if (!it.safe) cta = `<button class="cta" data-act="safe">${t('safe.ok')}</button>`;
  else if (it.find) cta = '';
  else if (!allDone) { const k = it.sets.findIndex((s) => !s.done); cta = `<button class="cta" data-act="setdone">${t('work.setDone', { n: k + 1 })}</button>`; }
  else if (left) cta = `<button class="cta" data-act="leave">${t('work.pick', { n: cnt(left, 'moves') })}</button>`;
  else cta = `<button class="cta" data-act="finish">${t('work.finish')}</button>`;
  const rb = restBar();
  const a = cur.ask, other = a && a.kind === 'work' && a.m !== cur.idx && cur.items[a.m] && itemDone(cur.items[a.m]) && cur.items[a.m].sets[cur.items[a.m].sets.length - 1].rir == null ? askFor(a.m, true) : '';
  const tips = tipsFor === it.id;
  const rep = artAnim(it.id, esc(tr('fig.anim', { m: nm(it.id) })));   // RepDB 그림
  const art = V11 ? musSolo(it.id) : rep ? rep : m.fig ? figTap(FIG.anim(m.fig, esc(tr('fig.label', { m: nm(it.id) })))) : `<p class="t16 howline">${t(`mv.${it.id}.how`)}</p>`;   // 1.1: 근육 색칠 + 시작-끝 자세
  // 1.1 QA(11/30 대표님 "세트 완료가 스크롤 아래로 밀림, 한 손으로 바로"): 1.1은 세트 표·무게 칸을 그림 위로(그림·자세 팁은 그 아래). 안전 확인 전에는 예전처럼 안내가 위
  const figSec = it.safe ? `<section class="card figc work-fig"><div class="figbox">${art}</div><button class="tl s tipsbtn" data-act="tips" aria-expanded="${tips}">${t(tips ? 'work.tipsHide' : 'work.tips')}<span class="chev${tips ? ' up' : ''}">${CHEV}</span></button>${tips ? tipsBody(it.id) : ''}</section>` : `<section class="card">${safetyBlock(it)}</section>`;
  return `<div class="bar"><button class="ib" data-act="leave" aria-label="${t('work.toList')}">${ICON.back}</button><button class="tl pos" data-act="leave">${t('work.listN', { d: nDone, n })}</button><span class="end">${POSE[it.id] ? `<button class="tl" data-act="pose">${t('work.pose')}</button>` : ''}<button class="ib" data-act="more" aria-label="${t('work.more')}">${ICON.more}</button></span></div>
    ${other || prAskBlock('top') ? `<section class="card">${other}${prAskBlock('top')}</section>` : ''}
    <section class="pad mvhead">
      <h1 class="title">${esc(nm(it.id))}</h1>
      ${ssLine}
      <div class="mvsub"><p class="sub">${t('work.target', { lo: p.lo, hi: p.hi, n: cnt(it.find ? (V11 && it.nSets) || p.sets : it.sets.length, 'sets'), x: rirText(it.id) })}</p>${V11 && (allDone || it.kept) ? '' : `<button class="tl s" data-act="busy">${t('work.busy')}</button>`}</div>
      ${kindSeg(it)}
      ${notes.join('')}
    </section>
    ${V11 && it.safe ? '' : figSec}
    <section class="card setc" id="setCard">
      ${setTable(it)}
      ${curCard(it)}
      ${findAsk(it)}
      ${it.safe ? askFor(cur.idx, false) : ''}
      ${prAskBlock('here')}
    </section>
    ${V11 && it.safe ? figSec : ''}
    ${rb && adAvail('rest') ? `<div class="pad">${adCard()}</div>` : ''}
    ${rb || cta ? `<div class="dock${rb ? ' resting' : ''}">${rb}${cta}</div>` : ''}`;
}

/* ───────── 화면: 전면 광고 자리 ───────── */
function renderAd() {
  const left = Math.max(0, Math.ceil((S.adUntil - Date.now()) / 1000));
  return `<div class="interstitial" role="dialog" aria-label="${t('ad.inter')}">
    <p class="lab">${t('ad.label')}</p>
    <div class="ad-in"><p class="sec">${t('ad.inter')}</p></div>
    <button class="adclose" id="adClose" data-act="adclose"${left > 0 ? ' disabled' : ''}>${left > 0 ? t('ad.wait', { n: left }) : t('ui.close')}</button>
  </div>`;
}

/* ───────── 화면: 한 칸 올라가기 ───────── */
let promoAnimated = false, promoPhase = 0;
function renderPromote() {
  const list = readyRows(); if (!list.length) { S.screen = 'home'; return renderHome(); }
  const fam = list[0], s = S.rows[fam].step, to = s + 1, r = rowOf(fam);
  const oldD = stepDef(fam, s), newD = stepDef(fam, to);
  const newId = newD.main, m = MOVES[newId];
  const x = rowState(fam);
  const oldHi = plan(x.main).hi;
  const recap = s === 0 ? t('promo.recap0', { m: nm(x.main), n: cnt(x.n, 'times'), hi: oldHi }) : t('promo.recap1', { step: stepWord(s), m: nm(x.main), n: cnt(x.n, 'times'), hi: oldHi });
  const changes = ['A', 'B'].map((dt) => [oldD[dt], newD[dt]]).filter(([a, b]) => a !== b);
  const uniq = changes.filter((c, i) => changes.findIndex((d) => d[0] === c[0] && d[1] === c[1]) === i);
  const needSeen = to === 2;
  const ok = !needSeen || S.seen[fam];
  const cur = promoPhase ? to : s;
  const path = [0, 1, 2].filter((k) => r.steps[k]).map((k) => `<span class="${k === cur ? 'w6' : 'sub'}">${esc(cellName(fam, k))}</span>`).join('<span class="sub"> → </span>');
  const safe = to === 2 ? `${FIG.safety(newD.main === 'bbbench' ? 'bench' : 'squat', t('safe.figLabel'))}<p class="t16 gap8">${t('promo.safeBar')}</p>`
    : /^db/.test(m.eq) ? `${figBlock(m.lying ? 'putdown_bench' : 'putdown_stand', tr('pd.figLabel'), null)}<p class="t16 gap8">${t(m.lying ? 'pd.lying' : 'pd.stand')}</p>` : '';
  const more = list.length > 1 ? `<p class="sub gap16">${t('promo.more', { list: listJoin(list.slice(1).map(famName)) })}</p>` : '';
  return `${backBar(t('promo.title'), 'pdefer', 'promote')}
    <main class="pad promo">
      <p class="lab gap8">${t('promo.row', { row: famName(fam) })}</p>
      <div class="gap8">${lbar(fam, cur, promoPhase === 1)}</div>
      <p class="t14 gap8">${th('ui.eg', {}, { list: path })}</p>
      <h1 class="title gap16">${t('promo.opened', { m: nm(newId) })}</h1>
      <p class="t16 gap8">${recap}</p>
      ${uniq.length ? `<ul class="list top gap16">${uniq.map(([a, b]) => `<li class="row"><span class="sub">${esc(nm(a))}</span><span class="w6">→ ${esc(nm(b))}</span></li>`).join('')}</ul>` : ''}
      <p class="sub gap8">${t('promo.fresh')}</p>
      <h2 class="sec gap32">${t('promo.how')}</h2>
      ${figBlock(m.fig, tr('fig.label', { m: nm(newId) }), newId, { noErr: true })}
      <h2 class="sec gap32">${t('promo.mistake')}</h2>
      <div class="mist1">${FIG.mistake(m.fig, t('fig.mistake', { m: nm(newId) }))}<div><p class="t16 w6">${t(`mv.${newId}.miss`)}</p><p class="t16">${t(`mv.${newId}.fix`)}</p><button class="btn2 gap8" aria-pressed="${!!S.seen[fam]}" data-act="seen" data-f="${fam}">${t('promo.seen')}</button></div></div>
      ${safe ? `<h2 class="sec gap32">${t('promo.safety')}</h2>${safe}` : ''}
      ${more}
      <div class="btns gap16"><button class="tl" data-act="pdefer">${t('promo.later')}</button><button class="tl" data-act="phold">${t('promo.hold', { step: stepWord(s) })}</button></div>
      <p class="sub gap8">${t('promo.laterS')}</p><p class="sub gap4">${t('promo.holdS', { step: stepWord(s) })}</p>
    </main>
    <div class="dock"><button class="cta" data-act="promote" data-f="${fam}"${ok ? '' : ' disabled'}>${ok ? t('promo.go', { m: nm(newId) }) : t('promo.needSeen')}</button></div>`;
}

/* ───────── 화면: 기록과 진척 ───────── */
/* 처음 무게 → 지금 무게(마지막으로 적은 무게). 기록이 없으면 정해 둔 무게 */
function fromTo(id) {
  const st = S.moves[id], e = MOVES[id].eq, log = st.log || [];
  const a = log.length ? log[0].kg : st.first, b = log.length ? log[log.length - 1].kg : st.kg;
  if (a === b) return capFirst(tr('rec.same', { w: wtext(id, b) }));
  if (e === 'body' && !a) return capFirst(tr('rec.fromBody', { w: wtext(id, b) }));
  return capFirst(tr('rec.fromTo', { a: wtext(id, a), b: wnum(id, b) }));
}
function spark(log) {
  if (log.length < 2) return '';
  const W = 72, H = 28, ks = log.map((l) => l.kg), lo = Math.min(...ks), hi = Math.max(...ks), span = hi - lo || 1;
  let d = '', last = null;
  log.forEach((l, i) => { const x = (i / (log.length - 1)) * (W - 8) + 4, y = H - 5 - ((l.kg - lo) / span) * (H - 10); d += (i ? ` H${x.toFixed(1)} V${y.toFixed(1)}` : `M${x.toFixed(1)} ${y.toFixed(1)}`); last = [x, y]; });
  return `<svg class="spark" viewBox="0 0 ${W} ${H}" aria-hidden="true"><path d="${d}"/><circle cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="3.5"/></svg>`;
}
/* 큰 그래프(시트): 날짜 축, 무게 축, 점을 누르면 그날 값 */
function bigChart(id) {
  const log = S.moves[id].log, W = 340, H = 180, L = 36, Rr = 10, T = 14, B = 26;
  const ks = log.map((l) => l.kg), lo0 = Math.min(...ks), hi0 = Math.max(...ks);
  const step = stepOf(id), lo = Math.max(0, lo0 - step), hi = hi0 + step, span = hi - lo || 1;
  const d0 = log[0].day, d1 = Math.max(log[log.length - 1].day, d0 + 7);
  const X = (d) => L + ((d - d0) / (d1 - d0)) * (W - L - Rr), Y = (k) => T + (1 - (k - lo) / span) * (H - T - B);
  let g = '';
  for (let i = 0; i <= 4; i++) { const k = rnd(lo + (span * i) / 4); g += `<line class="grid" x1="${L}" x2="${W - Rr}" y1="${Y(k).toFixed(1)}" y2="${Y(k).toFixed(1)}"/><text class="ax" x="${L - 6}" y="${(Y(k) + 4).toFixed(1)}" text-anchor="end">${kgs(k)}</text>`; }
  g += `<text class="ax" x="${L}" y="${H - 6}">${esc(dateShort(d0))}</text><text class="ax" x="${W - Rr}" y="${H - 6}" text-anchor="end">${esc(dateShort(log[log.length - 1].day))}</text>`;
  let path = '';
  log.forEach((l, i) => { const x = X(l.day).toFixed(1), y = Y(l.kg).toFixed(1); path += i ? ` H${x} V${y}` : `M${x} ${y}`; });
  g += `<path class="ln" d="${path}"/>`;
  log.forEach((l, i) => { g += `<circle class="dot${i === log.length - 1 ? ' end' : ''}" cx="${X(l.day).toFixed(1)}" cy="${Y(l.kg).toFixed(1)}" r="${i === log.length - 1 ? 5 : 4}"/>`; });
  const f = log[0], z = log[log.length - 1];
  g += `<text class="lab2 sub2" x="${(X(f.day) + 6).toFixed(1)}" y="${(Y(f.kg) - 8).toFixed(1)}">${esc(t('rec.first'))} ${kgs(f.kg)}</text>`;
  g += `<text class="lab2" x="${(X(z.day) - 6).toFixed(1)}" y="${(Y(z.kg) - 10).toFixed(1)}" text-anchor="end">${esc(t('rec.now'))} ${kgs(z.kg)}${U()}</text>`;
  g += `<line class="cross" id="lcx" x1="0" x2="0" y1="${T}" y2="${H - B}" visibility="hidden"/>`;
  return `<svg class="lchart" id="lchart" data-id="${id}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${t('rec.bigLabel', { m: nm(id), a: wtext(id, f.kg), b: wtext(id, z.kg) })}">${g}</svg><p class="tip" id="ltip">${t('rec.tapPoint')}</p>`;
}
/* 단계 기록: 시작 칸(log[0], 7판부터 운동 경험에 따라 덤벨·바벨에서 시작할 수 있음) 뒤로 올라간 날. 칸은 동작 이름 대신 '머신 → 덤벨'(동작은 기구마다 달라서) */
function stepHistory() {
  const ev = [];
  for (const r of LADDER) S.rows[r.fam].log.forEach((l, i) => { if (i > 0 && l.step > 0) ev.push({ day: l.day, t: tr('rec.stepEv', { row: famName(r.fam), a: stepName(l.step - 1), b: stepName(l.step) }) }); });
  ev.sort((a, b) => a.day - b.day);
  const st0 = LADDER.map((r) => (S.rows[r.fam].log[0] || { step: 0 }).step), same = st0.every((k) => k === st0[0]);
  const head = S.start != null ? `<li><b>${esc(dateShort(S.start))}</b><span>${same ? t('rec.startAll', { step: stepWord(st0[0]) }) : t('rec.startBar')}</span></li>` : '';
  return head + ev.map((e) => `<li><b>${esc(dateShort(e.day))}</b><span>${esc(e.t)}</span></li>`).join('') + (S.mode === 'ledger' && S.ledgerDay ? `<li><b>${esc(dateShort(S.ledgerDay))}</b><span>${t('rec.toLedger')}</span></li>` : '');
}
/* 8판: 동작별 PR(가장 무거운 무게 × 횟수, 추정 1RM, 날짜). 맨몸은 추정 1RM 없이 안은 원판 무게만, 보조 무게 기구는 세지 않음 */
function prRecords() {
  const rows = prRows(); if (!rows.length) return '';
  const at = (x, day) => t('pr.at', { x, d: dateShort(day) });
  return `<h2 class="sec" id="prRec">${t('pr.recH')}</h2><p class="sub gap4">${t('pr.recSub')}</p>
      <ul class="prl list gap8">${rows.map(({ id, b }) => `<li data-id="${id}"><b>${esc(nm(id))}</b><span>${at(tr('pr.top', { w: prW(id, b.top.w), r: b.top.r }), b.top.day)}</span>${b.e1 ? `<span>${at(tr('pr.e1', { e: e1fmt(b.e1.v) }), b.e1.day)}</span>` : ''}</li>`).join('')}</ul>`;
}
/* 11판 기록·오운완 탭: 오운완 카드 → 최근 12주 달력 → 진행 단계(네 줄 + 다음 조건 + 단계 기록) → 배지 → 동작별 무게 → PR → 지난 운동(다른 종목 포함) */
function ounCard() {
  const can = shareList().length > 0;
  return `<section class="card oun"><h2 class="sec">${t('oun.title')}</h2><p class="sub">${t(can ? 'oun.sub' : 'oun.subOff')}</p>
    <button class="btn2 full gap16 camb" data-act="share-go"${can ? '' : ' disabled'}>${ICON.cam}<span>${t('share.make')}</span></button></section>`;
}
/* 최근 12주 달력(월요일부터 한 줄 7칸, 왼쪽이 12주 전). 웨이트 = 진한 칸, 다른 종목만 = 회색 칸, 오늘 = 테두리 */
function heatCard() {
  const td = today(), d0 = td - ((td + 3) % 7) - 77, kind = {};   // 1970-01-01은 목요일 → (day + 3) % 7 = 월요일부터 센 요일
  for (const x of S.sessions) if (x.day >= d0) kind[x.day] = (kind[x.day] || 0) | 1;
  for (const a of S.acts) if (a.day >= d0) kind[a.day] = (kind[a.day] || 0) | 2;
  if (V11) return heatCard11(td, d0, kind);
  let cells = '', n = 0, two = 0;
  for (let d = d0; d < d0 + 84; d++) { const v = d <= td ? kind[d] || 0 : 0, x2 = v && dayCount(d) >= 2; if (v) n++; if (x2) two++; cells += `<i class="${d > td ? 'fu' : v & 1 ? 'w' : v ? 'o' : ''}${d === td ? ' td' : ''}${x2 ? ' x2' : ''}"></i>`; }   // 14판: 두 번 한 날은 점 두 개
  const dn = (k) => esc(dowName((k + 1) % 7, 'narrow'));
  return `<section class="card heat"><h2 class="sec">${t('heat.title')}</h2><p class="sub">${t('heat.sub', { n: cnt(n, 'days') })}</p>
    <div class="hmw gap16"><span class="hmd" aria-hidden="true"><span>${dn(0)}</span><span>${dn(3)}</span><span>${dn(6)}</span></span><div class="hm" role="img" aria-label="${t('heat.label', { n: cnt(n, 'days') })}">${cells}</div></div>
    <div class="hmx" aria-hidden="true"><span>${t('heat.ago')}</span><span>${t('heat.now')}</span></div>
    <p class="legend t12"><span><i></i>${t('heat.w')}</span><span><i class="o"></i>${t('heat.o')}</span>${two ? `<span><i class="x2"></i>${t('heat.x2')}</span>` : ''}</p></section>`;
}
/* 1.1 QA(11/30 대표님 "이번 주 열이 카드 끝에서 잘림, 웨이트/WOD/그룹 수업/레이스를 색으로"): 칸 색 = 그날 한 종목(여럿이면 웨이트 → WOD → 수업 → 레이스 차례로 하나),
   하루 두 번은 점 둘(예전 그대로). 오늘 테두리가 카드 밖으로 안 나가게 달력에 안쪽 여백(style.css html.v11 .hm) */
function heatCard11(td, d0, kind) {
  const sp = {}; for (const a of S.acts) if (a.day >= d0) (sp[a.day] = sp[a.day] || new Set()).add(a.kind);
  const ORD = ['wod', 'class', 'race'], used = new Set();
  let cells = '', n = 0, two = 0;
  for (let d = d0; d < d0 + 84; d++) {
    const v = d <= td ? kind[d] || 0 : 0, x2 = v && dayCount(d) >= 2, k = v & 1 ? 'w' : v ? 'k-' + (ORD.find((o) => sp[d] && sp[d].has(o)) || 'wod') : '';
    if (v) { n++; used.add(k); } if (x2) two++;
    cells += `<i class="${d > td ? 'fu' : k}${d === td ? ' td' : ''}${x2 ? ' x2' : ''}"></i>`;
  }
  const dn = (k) => esc(dowName((k + 1) % 7, 'narrow'));
  const leg = [['w', 'sport.weight'], ['k-wod', 'sport.wod'], ['k-class', 'sport.class'], ['k-race', 'sport.race']].filter(([c]) => c === 'w' || used.has(c)).map(([c, l]) => `<span><i class="${c}"></i>${t(l)}</span>`).join('');
  return `<section class="card heat"><h2 class="sec">${t('heat.title')}</h2><p class="sub">${t('heat.sub', { n: cnt(n, 'days') })}</p>
    <div class="hmw gap16"><span class="hmd" aria-hidden="true"><span>${dn(0)}</span><span>${dn(3)}</span><span>${dn(6)}</span></span><div class="hm" role="img" aria-label="${t('heat.label', { n: cnt(n, 'days') })}">${cells}</div></div>
    <div class="hmx" aria-hidden="true"><span>${t('heat.ago')}</span><span>${t('heat.now')}</span></div>
    <p class="legend t12">${leg}${two ? `<span><i class="x2"></i>${t('heat.x2')}</span>` : ''}</p></section>`;
}
/* 진행 단계 로드맵: 네 줄(머신 → 덤벨 → 바벨) + 가장 가까운 다음 조건 + 단계 기록. 내 루틴(기록장)으로 넘어간 뒤에는 칸만 보여 줌 */
/* 14판(회의 합의 10번): '진행 단계' → '기구와 무게'. 무게 변화 줄을 위로(누르면 그래프), 아래에 네 줄 막대와 다음 제안 조건 한 줄 */
const mrows = (ids) => `<div class="list gap4">${ids.map((id) => `<div><button class="row mrow" data-act="mchart" data-id="${id}"><span class="rl"><b>${esc(nm(id))}</b><span>${esc(fromTo(id))}</span></span><span class="rv">${spark(S.moves[id].log)}${ICON.go}</span></button></div>`).join('')}</div>`;
/* 위에는 지금 칸(네 줄의 A·B날 동작, 내 루틴이면 루틴 동작)만. 나머지 동작은 아래 '다른 동작 무게' 카드로 */
function mainMoved(moved) {
  const ids = S.mode === 'ledger' && S.routine ? S.routine.A.concat(S.routine.B) : LADDER.flatMap((r) => { const d = stepDef(r.fam, S.rows[r.fam].step); return d ? [d.A, d.B] : []; });
  return moved.filter((id) => ids.includes(id));
}
function roadCard(moved) {
  const course = S.mode === 'course', near = course ? nearestRow() : null, ready = anyReady();
  moved = mainMoved(moved);
  const rows = moved.length ? `<div class="list gap4">${moved.map((id) => `<div><button class="row mrow" data-act="mchart" data-id="${id}"><span class="rl"><b>${esc(nm(id))}</b><span>${esc(fromTo(id))}</span></span><span class="rv">${spark(S.moves[id].log)}${ICON.go}</span></button></div>`).join('')}</div>` : `<p class="sub gap8">${t('rec.movesEmpty')}</p>`;
  return `<section class="card road"><h2 class="sec">${t('rec.eqW')}</h2>
    ${rows}
    <div class="gap16">${ladder(course ? {} : { static: true })}</div>
    ${near ? `<p class="sub gap8 cond">${rowNeedText(near)}</p>` : ''}
    ${ready.length ? `<button class="tl" data-act="topromote">${t('home.seeUp')}</button>` : ''}
    <h3 class="lab gap16">${t('rec.history')}</h3>
    <ul class="zlog list">${stepHistory() || `<li><span>${t('rec.notYet')}</span></li>`}</ul></section>`;   // 단계 기록(언제 덤벨·바벨로 올라갔는지)은 막대 아래 그대로
}
function renderRecords() {
  const oi = (id) => { const i = MOVE_ORDER.indexOf(id); return i < 0 ? 99 : i; };
  const moved = Object.keys(S.moves).filter((id) => MOVES[id] && S.moves[id].log.length).sort((a, b) => oi(a) - oi(b));
  // 지난 운동: 웨이트와 다른 종목을 끝낸 시각 순서로(최신이 위) 섞어 최근 12개. 14.2판: 같은 날이면 다른 종목이 늘 위에 오던 것 → 끝낸 시각대로
  const all = S.sessions.map((x, i) => ({ day: x.day, at: recAt(x), k: i, x })).concat(S.acts.map((a, i) => ({ day: a.day, at: recAt(a), k: i, a })));
  all.sort((p, q) => q.day - p.day || q.at - p.at || q.k - p.k);
  const tw = (day) => (dayCount(day) >= 2 ? `<span class="twice">${t('rec.twice', { n: dayCount(day) })}</span>` : '');   // 14판: 하루 두 번 한 날
  // 14.2판 독립 점검: 줄 앞 번호는 오운완 카드와 같은 '11월 3번째 오운완'(예전 '4번째 운동'은 처음부터 센 웨이트 수라 카드와 달랐음)
  const recent = all.slice(0, 12).map((o) => {
    if (o.a) return `<li class="row"><span class="rl"><b>${esc(dateLong(o.day))}${tw(o.day)}</b><span>${esc([ounTitle(o.a, false), actName(o.a), actLine(o.a)].join(tr('ui.comma')))}</span></span></li>`;
    const x = o.x, what = [ounTitle(x)].concat(x.mode === 'ledger' ? [tr('ledger.name')] : []);
    return `<li class="row"><span class="rl"><b>${esc(dateLong(x.day))}${tw(x.day)}</b><span>${esc(what.concat([cnt(x.sets, 'sets')], x.ret ? [tr('rec.retN', { n: x.ret })] : []).join(tr('ui.comma')))}</span></span><span class="rv">${x.vol ? `<span class="num t16">${fmtN(x.vol)}${U()}</span>` : ''}</span></li>`;
  }).join('');
  const pr = prRecords();
  const nW = S.sessions.length, nA = S.acts.length;
  return `${topBar('records', t('tab.records'))}<main class="rec">
      ${ounCard()}
      ${heatCard()}
      ${roadCard(moved)}
      ${moved.filter((id) => !mainMoved(moved).includes(id)).length ? `<section class="card"><h2 class="sec">${t('rec.otherW')}</h2>${mrows(moved.filter((id) => !mainMoved(moved).includes(id)))}</section>` : ''}
      ${S.badges.length ? `<section class="card"><div class="chalcard">${BADGE}<div class="cc"><p class="t16 w6">${t('rec.badges', { n: S.badges.length })}</p><p class="sub">${esc(listJoin(S.badges.map((b) => tr('chal.name', { w: b.w, m: b.m }))))}</p></div></div></section>` : ''}
      ${pr ? `<section class="card">${pr}</section>` : ''}
      <section class="card"><h2 class="sec">${t('rec.recent')}</h2>
      ${nW + nA ? `<p class="sub">${t(nA ? 'rec.lead2' : 'rec.lead', { n: nW, a: nA, k: succWeeks(), d: new Set(allDays().map((x) => x.day)).size })}</p><ul class="list gap4">${recent}</ul>` : `<p class="sub gap8">${t('rec.empty')}</p>`}</section>
    </main>`;
}

/* ───────── 화면: 설정, 알림, 광고 없애기, 백업, 근거 ───────── */
const tg = (k, label, sub, on) => `<div><button class="row" aria-pressed="${!!on}" data-act="pref" data-k="${k}"><span class="rl"><b>${label}</b>${sub ? `<span>${sub}</span>` : ''}</span><i class="sw" aria-hidden="true"></i></button></div>`;
const goRow = (act, s, label, val) => `<div><button class="row" data-act="${act}"${s ? ` data-s="${s}"` : ''}><span class="rl"><b>${label}</b></span><span class="rv">${val ? `<span>${val}</span>` : ''}${ICON.go}</span></button></div>`;
const segRow = (act, opts, cur, aria) => `<div class="seg" role="radiogroup" aria-label="${aria}">${opts.map(([v, l]) => `<button class="btn2" role="radio" aria-checked="${String(v) === String(cur)}" data-act="${act}" data-v="${v}">${l}</button>`).join('')}</div>`;
const themeName = (v) => t(v === 'auto' ? 'set.tAuto' : v === 'light' ? 'set.tLight' : 'set.tDark');
/* 14판 설정(시안 2 그대로): 회색 설명 줄을 지우고, 혼합은 골랐을 때만 한 줄. 봉 무게는 운동 화면으로, 기구는 묶음 7개, '항상 3동작만' → '기본 운동 시간' */
function renderSettings() {
  const P = S.prefs, u = U();
  const holds = LADDER.filter((r) => S.rows[r.fam].hold);
  const started = S.onb === -1 && S.start != null;
  const jb = (k, label, sub) => `<div><button class="row" data-act="jump" data-k="${k}"><span class="rl"><b>${label}</b>${sub ? `<span>${sub}</span>` : ''}</span></button></div>`;
  const nt = P.notify;
  const ntSub = nt.on && nt.days.length ? tr('noti.sub', { days: listJoin(nt.days.slice().sort().map((d) => dowName(d))), time: hhmm(nt.time) }) : tr(nt.on ? 'noti.subNone' : 'noti.subOff');
  const st = S.onb === -1 ? curStyle() : P.style, ax = auxN();
  return `${topBar('settings', t('tab.settings'))}<main class="pad set">
    <h2 class="sec gap16">${t('set.aim')}</h2>
    <div class="seg g2" role="radiogroup" aria-label="${t('set.aim')}">${GOAL_ORDER.map((g) => `<button class="btn2" role="radio" aria-checked="${g === P.goal}" data-act="goal" data-v="${g}"${V11 && begunCur() ? ' disabled' : ''}>${t('goal.' + g)}</button>`).join('')}</div>
    ${V11 && begunCur() ? `<p class="sub gap8">${t('gq.locked')}</p>` : ''}
    ${V11 ? `<p class="hint1">${t('goalS.' + P.goal)}</p>` : ''}
    <p class="sub gap8">${esc(planInfo().short)}${planInfo().note ? esc(tr('ui.dot') + planInfo().note) : ''}</p>
    <h2 class="sec">${t('set.exp')}</h2>
    ${segRow('exp', [0, 1, 2].map((v) => [v, t('exp.' + v)]), P.exp, t('set.exp'))}
    <h2 class="sec">${t('set.goal')}</h2>
    ${pwSeg(P.perWeek, t('set.goal'))}
    <p class="sub gap8">${esc(planInfo().wk)}</p>
    ${ax ? `<p class="sub gap4">${t('aux.set', { n: cnt(ax, 'moves') })}</p>` : ''}
    <h2 class="sec">${t('set.style')}</h2>
    ${styleSeg(st, 'rstyle', t('set.style'))}
    ${V11 ? `<p class="hint1">${t('styleS.' + st)}</p>` : st === 'mix' ? `<p class="sub gap8">${t('set.mixS')}</p>` : ''}
    ${V11 ? `<h2 class="sec">${t('rm.h')}</h2><div class="list gap8">${goRow('rm', '', t('rm.row'), rmSum())}</div><p class="sub gap8">${t('rm.setS')}</p>` : ''}
    <h2 class="sec">${t('set.screen')}</h2>
    <div class="list gap8">${goRow('langs', '', t('set.lang'), esc(I18N[LANG].langName))}</div>
    <p class="lab gap16">${t('set.theme')}</p>
    ${segRow('theme', [['light', t('set.tLight')], ['dark', t('set.tDark')], ['auto', t('set.tAuto')]], P.theme, t('set.theme'))}
    <h2 class="sec">${t('set.weight')}</h2>
    <p class="lab gap8">${t('set.unit')}</p>
    ${segRow('unit', [['kg', 'kg'], ['lb', 'lb']], u, t('set.unit'))}
    <h2 class="sec">${t('set.equip')}</h2>
    ${equipRows()}
    <h2 class="sec">${t('set.workout')}</h2>
    <p class="lab gap8">${t('len.default')}</p>
    ${lenSeg('dlen', !!P.short, tr('len.default'))}
    ${lenLines()}
    <div class="list gap8">${tg('restMute', t('set.restSnd'), t('set.restSndS'), !P.restMute)}</div>
    <p class="lab gap16">${t('mode.label')}</p>
    ${segRow('mode', [['course', t('mode.course')], ['ledger', t('mode.mine')]], S.mode, t('mode.label'))}
    ${S.mode === 'ledger' ? `<div class="list gap8">${goRow('routine', '', t('ledger.edit'), '')}</div>` : `<div class="list gap8"><div><button class="row" data-act="course-why"><span class="rl"><b>${t('mode.howT')}</b><span>${t('badge.cards', { n: courseCards().join('·') })} · ${t('prn.title')}</span></span>${ICON.go}</button></div></div>`}
    ${SHOW_LINK ? `<h2 class="sec">${t('link.h')}</h2>
    <div class="list gap8">${['watch', 'inbody'].map((k) => `<div class="row"><span class="rl"><b>${t('link.' + k)}</b><span>${t('link.' + k + 'S')}</span></span><span class="soon">${t('link.soon')}</span></div>`).join('')}</div>
    <p class="sub gap8">${t('link.note')}</p>` : ''}
    ${holds.length ? `<h2 class="sec">${t('set.holds')}</h2><p class="sub gap4">${t('set.holdsS')}</p><div class="list gap8">${holds.map((r) => `<div class="row hrow"><span class="rl"><b>${t('set.holdLine', { row: famName(r.fam), step: stepWord(S.rows[r.fam].step) })}</b></span><button class="tl" data-act="unhold" data-f="${r.fam}">${t('set.unhold')}</button></div>`).join('')}</div>` : ''}
    <h2 class="sec">${t('set.more')}</h2>
    <div class="list gap8">
      ${goRow('go', 'notify', t('noti.title'), esc(ntSub))}
      ${goRow('go', 'paid', t('paid.title'), adFreeLeft() ? t('paid.adFree', { d: dateShort(S.adFreeUntil) }) : '')}
      ${goRow('go', 'backup', t('bk.title'), '')}
    </div>
    <button class="tl warn gap16" data-act="wipe">${S.wipeArm ? t('set.wipe2') : t('set.wipe')}</button>
    ${storageOk ? '' : `<p class="sub warnc gap8">${t('set.noStorage')}</p>`}
    <h2 class="sec">${t('set.info')}</h2>
    <p class="sub gap8">${t('ev.notice')}</p>
    <div class="list gap8">${goRow('go', 'basis', t('nav.basis'), '')}${goRow('go', 'principles', t('prn.title'), '')}<div><a class="row" href="https://dalnaragames.com/${({ ja: 'ja/', zh: 'zh-TW/', en: 'en/', es: 'en/' })[S.prefs.lang] || ''}privacy.html" target="_blank" rel="noopener"><span class="rl"><b>${t('set.privacy')}</b></span><span class="rv"><span aria-hidden="true">↗</span></span></a></div></div>
    <div class="about gap24"><span class="logo" role="img" aria-label="${t('ui.appName')}"></span><p class="sub">${t('set.ver')}</p></div>
    <section class="demo-sec">
      <h2 class="sec">${t('demo.h')}</h2>
      <p class="sub gap8">${t('demo.note', { d: dateLong(today()) })}${started ? ' ' + t('demo.week', { n: weekNo() }) : ''}</p>
      <div class="list demo gap8">
        ${started ? jb('day', t('demo.day')) + jb('week', t('demo.weekJ'), t('demo.weekS')) + jb('away', t('demo.away'), t('demo.awayS')) : ''}
        ${jb('d1', t('demo.d1'), t('demo.d1S'))}
        ${jb('b1', t('demo.b1'), t('demo.b1S'))}
        ${jb('w10', t('demo.w10'), t('demo.w10S'))}
        ${jb('end', t('demo.end'), t('demo.endS'))}
        ${jb('reset', t('demo.reset'), t('demo.resetS'))}
        ${tg('adDemo', t('demo.adDemo'), t('demo.adDemoS'), P.adDemo)}
      </div>
    </section>
  </main>`;
}
const hhmm = (min) => `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;
/* 1.1 QA(11/30 대표님 "'3동작만 하면 20분' 문구가 실제 루틴과 안 맞음"): 다음 운동 루틴(동작 수·예상 시간, 첫 화면과 같은 계산)으로 */
function notiMsg() {
  if (!V11) return tr('noti.msg');
  try { const L = todayItems(nextDt()); return tr('noti.msg', { m: cnt(L.length, 'moves'), n: estMin(L) }); } catch (e) { return lookup(LANG, 'noti.msg') || lookup('ko', 'noti.msg'); }
}
let notiBody = null, notiT = 0;
function notiResync() {
  if (!V11 || !hasNativeNotify() || !S.prefs.notify.on || S.onb !== -1) return;
  clearTimeout(notiT); notiT = setTimeout(() => { const b = notiMsg(); if (b !== notiBody) { notiBody = b; scheduleNotify(); } }, 1500);
}
function renderNotify() {
  const nt = S.prefs.notify;
  return `${backBar(t('noti.title'), 'settings', 'notify')}<main class="pad">
    <div class="list"><div><button class="row" aria-pressed="${nt.on}" data-act="nt-on"><span class="rl"><b>${t('noti.on')}</b><span>${t('noti.onS')}</span></span><i class="sw" aria-hidden="true"></i></button></div></div>
    <h2 class="sec gap32">${t('noti.days')}</h2>
    <div class="days" role="group" aria-label="${t('noti.days')}">${[1, 2, 3, 4, 5, 6, 0].map((d) => `<button class="btn2" aria-pressed="${nt.days.includes(d)}" data-act="nt-day" data-v="${d}"${nt.on ? '' : ' disabled'}>${esc(dowName(d, 'short'))}</button>`).join('')}</div>
    <p class="sub gap8">${t('noti.daysNote', { n: V11 ? S.prefs.perWeek : 3 })}</p>
    <h2 class="sec gap32">${t('noti.time')}</h2>
    <div class="timest"><button class="btn2" data-act="nt-time" data-d="-30" aria-label="${t('noti.earlier')}"${nt.on ? '' : ' disabled'}>−</button><b class="num t40">${hhmm(nt.time)}</b><button class="btn2" data-act="nt-time" data-d="30" aria-label="${t('noti.later')}"${nt.on ? '' : ' disabled'}>+</button></div>
    <h2 class="sec gap32">${t('noti.preview')}</h2>
    <ul class="list gap8"><li class="row"><span class="rl"><span>${esc(hhmm(nt.time))}</span><b>${esc(notiMsg())}</b></span></li></ul>
    ${hasNativeNotify() ? `<p class="sub gap8">${t('noti.native')}</p>` : ''}
  </main>`;
}
const priceStr = (n) => t('paid.price', { n: Number.isInteger(n) ? fmtN(n) : n.toFixed(2) });
function renderPaid() {
  const p = PRICE.noAds[LANG] != null ? PRICE.noAds[LANG] : PRICE.noAds.en;
  return `${backBar(t('paid.title'), 'settings', 'paid')}<main class="pad">
    <p class="t16 gap8">${t('paid.lead')}</p>
    <p class="t28 price gap16">${priceStr(p)}</p>
    <p class="sub gap4">${t('paid.sub')}</p>
    ${adFreeLeft() ? `<p class="t16 w6 gap16">${t('paid.adFree', { d: dateShort(S.adFreeUntil) })}</p>` : ''}
    <button class="btn2 full big gap24" data-act="buy" data-k="noAds" disabled>${t('paid.buy')}</button>
    <button class="tl mut gap8" data-act="restore" disabled>${t('paid.restore')}</button>
    <p class="sub gap16">${t('paid.other')}</p>
    <p class="sub gap4">${t('paid.note')}</p>
  </main>`;
}

/* ───────── 화면: 하루 식단(식단 추천) ───────── */
let dietHow = false;
const LB = 2.20462;
function bodyShown() {
  const B = S.body, lb = U() === 'lb', kg = (v) => (v != null ? String(lb ? Math.round(v * LB * 10) / 10 : Math.round(v * 10) / 10) : '');
  const o = { age: B.age != null ? String(B.age) : '', w: B.w != null ? String(lb ? Math.round(B.w * LB * 10) / 10 : Math.round(B.w * 10) / 10) : '', h: '', ft: '', inch: '',
    smm: kg(B.smm), fatKg: kg(B.fatKg), bmrIn: B.bmrIn != null ? String(Math.round(B.bmrIn)) : '' };
  if (B.h != null) {
    if (lb) { const tin = B.h / 2.54; let ft = Math.floor(tin / 12), inch = Math.round(tin - ft * 12); if (inch >= 12) { ft += 1; inch -= 12; } o.ft = String(ft); o.inch = String(inch); }
    else o.h = String(Math.round(B.h * 10) / 10);
  }
  return o;
}
/* 11판 한 줄 식단(대표님 "아침/점심/운동 후/저녁"): 하루 단백질·칼로리를 네 번에 고르게 나누고(ISSN 2017: 한 번에 20~40g, 3~4시간마다),
   끼니마다 그 나라 성분표 음식 하나로 보여 준다. 음식은 끼니에 흔한 것부터(없으면 다음 것) */
const MEALS = [['bf', ['egg']], ['lunch', ['chicken']], ['post', ['greek', 'milk', 'tuna']], ['dinner', ['tofu', 'tuna', 'chicken']]];
function mealGuide(r) {
  const foods = FOODS[LANG] || FOODS.en, per = Math.round(r.prot / 4), kc = Math.round(r.kcal / 40) * 10;
  const rows = MEALS.map(([k, pref]) => {
    const f = pref.map((id) => foods.find((x) => x.id === id)).find(Boolean) || foods[0], a = RL.foodAmount(per, f), x = tr(`food.${f.id}`);
    return `<li class="row meal"><span class="rl"><b>${t('meal.' + k)}</b><span>${t('meal.line', { p: `${per}g`, food: `${x[0]} ${x[1].replace('{n}', fmtD(a.n))}` })}</span></span></li>`;
  }).join('');
  return `<h2 class="sec gap32">${t('meal.title')}</h2><p class="sub">${t('meal.sub', { p: `${per}g`, k: `${fmtN(kc)}kcal` })}</p><ul class="list gap8">${rows}</ul>`;
}
function dietOut() {
  const r = dietPlan();
  if (r.err) return `<p class="sub">${t({ need: 'body.need', age: 'diet.badAge', h: 'diet.badH', w: 'diet.badW', bmr: 'body.badBmr', fat: 'body.badFat' }[r.err])}</p>`;
  const foods = FOODS[LANG] || FOODS.en, B = S.body;
  const fl = (f) => { const a = RL.foodAmount(r.prot, f), x = tr(`food.${f.id}`); return `<li class="row"><span class="rl"><b>${esc(x[0])}</b></span><span class="rv famt">${esc(x[1].replace('{n}', fmtD(a.n)))}</span></li>`; };
  const ffm = B.w != null && B.fatKg != null ? Math.round((B.w - B.fatKg) * 10) / 10 : null;
  const how1 = r.how === 'inbody' ? t('body.how1i', { b: fmtN(r.bmr) }) : r.how === 'ffm' ? t('body.how1f', { b: fmtN(r.bmr), f: kgs(U() === 'lb' ? ffm * LB : ffm) + U() }) : t('diet.how1', { b: fmtN(r.bmr) });
  const how = dietHow ? `<ul class="how list">
      <li>${how1}</li><li>${t('diet.how2', { a: r.pal, t: fmtN(r.tdee) })}</li>
      <li>${t('diet.how3_' + B.goal)}</li><li>${t('diet.how4', { g: DIET.PROT[B.goal] })}</li></ul>` : '';
  const srcs = [r.how === 'ffm' ? 'cunningham' : r.how === 'mifflin' ? 'mifflin' : null, 'fao', B.goal === 'lose' ? 'jensen' : B.goal === 'gain' ? 'slater' : null, 'issn', 'iom'].concat(FOOD_SRC[LANG] || FOOD_SRC.en).filter(Boolean);
  return `<p class="lab">${t('diet.kcalL')}</p>
    <p class="kc gap4"><span class="num t40">${fmtN(r.kcal)}</span><span class="t20 w6"> kcal</span></p>
    <p class="sub gap4">${t('body.from.' + r.how)}</p>
    ${r.floored ? `<p class="sub gap4">${t('diet.floor', { k: `${fmtN(DIET.FLOOR[B.sex] || DIET.FLOOR.f)}kcal` })}</p>` : ''}
    <div class="macros gap16">${[['carb', r.carb], ['prot', r.prot], ['fat', r.fat]].map(([k, v]) => `<div><span class="lab">${t('diet.' + k)}</span><b class="num t20">${v}g</b></div>`).join('')}</div>
    ${mealGuide(r)}
    <button class="tl acc-h gap16" data-act="d-how" aria-expanded="${dietHow}" aria-controls="dietHowBody"><span>${t('diet.howBtn')}</span><span class="chev">${CHEV}</span></button>
    <div id="dietHowBody"${dietHow ? '' : ' hidden'}>${dietHow ? `${how}
    <h2 class="sec gap24">${t('diet.foodsH', { p: `${r.prot}g` })}</h2>
    <p class="sub">${t('diet.foodsSub')}</p>
    <ul class="list gap8">${foods.map(fl).join('')}</ul>
    <p class="sub gap8">${t('diet.basis')}</p>
    <p class="lab gap16">${t('diet.srcH')}</p>
    <ul class="srcs">${srcs.map((k) => `<li><a href="${SRC[k]}" target="_blank" rel="noopener">${t('src.' + k)}</a></li>`).join('')}</ul>` : ''}</div>`;
}
/* 11판 인바디·식단 탭: ① 인바디 결과(체중·골격근량·체지방량·기초대사량, 연동은 준비 중 표시) ② 목적·활동량 ③ 하루 칼로리·탄단지·한 줄 식단
   ④ 인바디 결과가 없을 때만 쓰는 성별·나이·키(미플린 식). 입력할 때마다 ③만 다시 그린다(입력칸 커서가 튀지 않게) */
/* '체성분 결과지가 없어요 ▾': 처음엔 접힘. 성별·나이·키 중 하나라도 들어 있으면 펼친 채로(결과지 값을 적어도 저절로 접히지 않음). 직접 누르면 그대로 */
let noInbPick = null;
const noInbOpen = () => (noInbPick != null ? noInbPick : !!(S.body.sex || S.body.age != null || S.body.h != null));
const refocus = (act) => { const b = document.querySelector(`#app [data-act="${act}"]`); if (b) b.focus({ preventScroll: true }); };   // 다시 그린 뒤 키보드 초점을 같은 단추로
function renderBody() {
  const B = S.body, lb = U() === 'lb', v = bodyShown(), wu = lb ? 'lb' : 'kg';
  const seg = (act, opts, cur, aria) => `<div class="seg" role="radiogroup" aria-label="${aria}">${opts.map(([val, l]) => `<button class="btn2" role="radio" aria-checked="${String(val) === String(cur)}" data-act="${act}" data-v="${val}">${l}</button>`).join('')}</div>`;
  const fld = (k, label, val, unit, max) => `<label class="fld"><span class="lab">${label}</span><span class="inrow"><input class="numin" data-in="${k}" type="number" inputmode="decimal" min="0" max="${max}" step="any" value="${esc(val)}" aria-label="${esc(label.trim() || unit)}"><span class="u">${unit}</span></span></label>`;
  const hf = lb ? fld('ft', t('diet.h'), v.ft, 'ft', 8) + fld('inch', '&nbsp;', v.inch, 'in', 11) : fld('h', t('diet.h'), v.h, 'cm', 250);
  const any = B.sex || B.goal || ['age', 'h', 'w', 'smm', 'fatKg', 'bmrIn'].some((k) => B[k] != null);
  return `${topBar('body', t('tab.body'))}<main class="body">
    <section class="card inb"><div class="chead"><h2 class="sec">${t('body.inb')}</h2>${SHOW_LINK ? `<span class="soon">${t('body.soon')}</span>` : ''}</div>
      <p class="sub">${t('body.inbLead')}</p>
      <div class="bodyin b2 gap16">${fld('w', t('diet.w'), v.w, wu, 500)}${fld('smm', t('body.smm'), v.smm, wu, 300)}${fld('fatKg', t('body.fat'), v.fatKg, wu, 300)}${fld('bmrIn', t('body.bmr'), v.bmrIn, 'kcal', 5000)}</div>
      <p class="sub gap8">${t('body.smmNote')}</p></section>
    <section class="card"><h2 class="sec">${t('diet.goal')}</h2>${seg('d-goal', [['gain', t('diet.gain')], ['lose', t('diet.lose')], ['keep', t('diet.keep')]], B.goal, t('diet.goal'))}
      <h2 class="sec gap24">${t('diet.act')}</h2>${seg('d-act', [[0, t('diet.act0')], [1, t('diet.act1')], [2, t('diet.act2')]], B.act, t('diet.act'))}
      <p class="sub gap8">${t('diet.actS' + B.act)}</p></section>
    <section class="card" id="dietOut" aria-live="polite">${dietOut()}</section>
    <section class="card"><button class="tl acc-h" data-act="noinb" aria-expanded="${noInbOpen()}" aria-controls="noInbBody"><span class="t16 w6">${t('body.noInb')}</span><span class="chev">${CHEV}</span></button>
      <div id="noInbBody"${noInbOpen() ? '' : ' hidden'}>${noInbOpen() ? `<p class="sub">${t('body.noInbS')}</p>
      <h3 class="lab gap16">${t('diet.sex')}</h3>${seg('d-sex', [['m', t('diet.m')], ['f', t('diet.f')]], B.sex, t('diet.sex'))}
      <div class="bodyin gap16">${fld('age', t('diet.age'), v.age, t('diet.ageU'), 120)}${hf}</div>` : ''}</div></section>
    <p class="sub coach pad gap16">${t('diet.note')}${/^(ja|zh)/.test(S.prefs.lang) ? '' : ' '}${t('diet.privacy')}</p>
    ${any ? `<div class="pad"><button class="tl warn" data-act="d-clear">${t('diet.clear')}</button></div>` : ''}
  </main>`;
}
function bodyInput(el) {
  const B = S.body, lb = U() === 'lb', k = el.dataset.in, raw = String(el.value).trim(), v = raw === '' ? null : parseFloat(raw.replace(',', '.'));
  const num = Number.isFinite(v) ? v : null;
  if (k === 'age') B.age = num;
  else if (k === 'w' || k === 'smm' || k === 'fatKg') B[k] = num == null ? null : lb ? num / LB : num;   // 11판: 골격근량·체지방량도 kg로 저장
  else if (k === 'bmrIn') B.bmrIn = num;
  else if (k === 'h') B.h = num;
  else if (k === 'ft' || k === 'inch') {
    const val = (q) => { const x = document.querySelector(`[data-in="${q}"]`); const n = x ? parseFloat(x.value) : NaN; return Number.isFinite(n) ? n : null; };
    const ft = val('ft'), inch = val('inch');
    B.h = ft == null && inch == null ? null : ((ft || 0) * 12 + (inch || 0)) * 2.54;
  }
  save();
  const out = document.getElementById('dietOut'); if (out) out.innerHTML = dietOut();
}

let importText = '';
/* 14판: 기록 파일 내보내기·가져오기(구조 1판, 합치기). 미리보기판에도 있어서 테스터가 앱으로 옮길 수 있음. 아래는 예전 백업 코드 */
function renderBackup() {
  const code = makeBackup();
  return `${backBar(t('bk.title'), 'settings', 'backup')}<main class="pad">
    <p class="t16 gap8">${t('bk.lead2')}</p>
    <h2 class="sec gap24">${t('bk.fileH')}</h2>
    <button class="btn2 full gap8" data-act="bk-export">${t('bk.export')}</button>
    <p class="sub gap8">${t('bk.exportNote')}</p>
    <button class="btn2 full gap16" data-act="bk-import">${t('bk.import')}</button>
    <input type="file" accept="application/json,.json" class="sr" id="bkFile" tabindex="-1" aria-hidden="true">
    <p class="sub gap8">${t('bk.importNote')}</p>
    <h2 class="sec gap32">${t('bk.codeH')}</h2>
    <h3 class="lab gap8">${t('bk.out')}</h3>
    <textarea class="code" id="bkOut" readonly aria-label="${t('bk.out')}">${esc(code)}</textarea>
    <p class="sub gap8">${t('bk.outNote')}</p>
    <button class="btn2 gap8" data-act="bk-copy">${t('bk.copy')}</button>
    <h3 class="lab gap24">${t('bk.in')}</h3>
    <textarea class="code" id="bkIn" aria-label="${t('bk.in')}" placeholder="GYM1.">${esc(importText)}</textarea>
    <p class="sub gap8">${t('bk.inNote')}</p>
    <button class="btn2 gap8" data-act="bk-load">${t('bk.load')}</button>
  </main>`;
}
/* 14판(대표님 결정 7): 근거 카드 8장(묶음 셋) + 맨 위 의료 고지 + '앱 원칙'으로 가는 줄 */
function renderBasis() {
  return `${backBar(t('nav.basis'), 'basisback')}<main class="pad basis">
    <p class="evnote">${t('ev.notice')}</p><p class="sub gap8">${t('ev.lead')}</p>
    ${EV_GROUPS.map((g) => `<h2 class="sec gap24">${t('ev.g.' + g)}</h2>${EVIDENCE.filter((e) => e.g === g).map((e) => evCard(e.n)).join('')}`).join('')}
    <div class="list gap24"><div><button class="row" data-act="go" data-s="principles"><span class="rl"><b>${t('prn.title')}</b><span>${t('prn.rowS', { n: PRINCIPLES.length })}</span></span>${ICON.go}</button></div></div>
  </main>`;
}
/* 14판: 앱 원칙 12줄(연구가 아니라 빡핏이 정한 규칙) */
function renderPrinciples() {
  return `${backBar(t('prn.title'), 'basisback')}<main class="pad basis">
    <p class="sub">${t('prn.lead')}</p>
    <ul class="list prl gap16">${PRINCIPLES.map((k) => `<li class="row"><b>${t('prn.' + k + '.t')}</b><span>${t('prn.' + k + '.s')}</span></li>`).join('')}</ul>
  </main>`;
}

/* ───────── 화면: 내 루틴(기록장). 14판: 처음부터 설정·'…' 메뉴에서 고를 수 있음 ───────── */
function renderLedgerHome() {
  const dt = nextDt(), list = todayItems(dt, false);
  const rows = list.map(({ id }, i) => {
    const st = S.moves[id], last = st && st.log.length ? st.log[st.log.length - 1] : null;
    // 1.1 QA(11/30 대표님 "내 루틴 표의 운동을 눌러도 운동 상세로 안 들어가요"): 줄 어디를 눌러도 그 운동으로(추천 루틴 줄과 같은 goto)
    if (V11) return `<tr class="lgo" data-act="goto" data-i="${i}"><th scope="row"><button class="tl lgob" data-act="goto" data-i="${i}">${esc(nm(id))}</button></th>${ledgerCells(id, st, last)}</tr>`;
    return `<tr><th scope="row">${esc(nm(id))}</th><td>${last ? `${esc(wnum(id, last.kg))}<small>${esc(listJoin(last.reps.map(String)))}${t('work.repU')}</small>` : t('ledger.none')}</td><td class="w6">${st ? esc(wnum(id, st.kg)) : t('ledger.find')}${st && st.note && st.note.type === 'up' ? `<small>${t('done.up')}</small>` : ''}</td></tr>`;
  }).join('');
  return `${topBar('ledger')}${sportChips()}<section class="card">
      <h1 class="t20">${t('ledger.today', { d: dt })}</h1>
      <p class="sub">${t('home.sub', { m: list.length, n: estMin(list) })}</p>
      <table class="ledger gap8"><thead><tr><th scope="col">${t('ledger.colMove')}</th><th scope="col">${t('ledger.colLast')}</th><th scope="col">${t('ledger.colToday')}</th></tr></thead><tbody>${rows}</tbody></table>
      <div class="btns gap8"><button class="tl" data-act="routine">${t('ledger.edit')}</button></div>
    </section>
    ${weekBlock()}
    <div class="dock"><button class="cta start" data-act="start">${S.cur ? t('home.resume') : t('ledger.start')}</button></div>`;
}
const ledgerCells = (id, st, last) => `<td>${last ? `${esc(wnum(id, last.kg))}<small>${esc(listJoin(last.reps.map(String)))}${t('work.repU')}</small>` : t('ledger.none')}</td><td class="w6">${st ? esc(wnum(id, st.kg)) : t('ledger.find')}${st && st.note && st.note.type === 'up' ? `<small>${t('done.up')}</small>` : ''}</td>`;
function buildRoutine() {
  const keep = S.mode; S.mode = 'course';
  const r = { A: todayItems('A', false).map((x) => x.id), B: todayItems('B', false).map((x) => x.id) };
  S.mode = keep;
  return r;
}

/* ───────── 화면: 오운완 공유(6판, 2026-11-22) ─────────
   운동 끝 화면 '오운완 공유' → 사진 찍기/고르기(없으면 검정 고무 바탕) → 카드가 오늘 기록으로 채워짐('N번째 오운완' N = S.done.total,
   오늘 실제로 한 운동과 세트 수, 빡핏 로고) → 운동 라벨 숨기기/다시 보이기(1개는 남김), 라벨 위치 아래/위 → 인스타 스토리로 보내기·사진첩에 저장.
   카드는 share.js가 캔버스(1080×1920)로 그린다. 미리 보기는 그 캔버스를 줄여 보여 주는 것이라 저장 PNG와 같다.
   사진은 이 휴대폰 안에서만 쓰고(저장소·서버에 넣지 않음) 앱을 다시 열면 사라진다. 숨긴 운동과 위치만 저장한다. */
let sharePhoto = null, photoSeq = 0;
/* 11판: 오늘 끝낸 운동(웨이트 S.done + 다른 종목 S.acts)을 끝낸 차례로. 카드는 이 가운데 하나(S.shareSel, 없으면 마지막) */
function shareList() {
  const td = today(), out = [];
  // 14판: 하루 두 번이면 웨이트 카드도 두 장(S.dones). 13판 자료는 S.done 하나
  const ws = (S.dones || []).filter((d) => d.day === td);
  if (S.done && S.done.day === td && !ws.some((d) => d.at === S.done.at)) ws.push(S.done);
  for (const d of ws) out.push({ key: 'w' + (d.at || 0), at: d.at || 0, w: d });
  for (const a of S.acts) if (a.day === td) out.push({ key: 'a' + a.at, at: a.at, a });
  return out.sort((p, q) => p.at - q.at);
}
function shareSubj() { const L = shareList(); return L.find((x) => x.key === S.shareSel) || L[L.length - 1] || null; }
const hmOf = (ms) => { try { return new Intl.DateTimeFormat(LOCALE[LANG], { hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(ms)); } catch (e) { return ''; } };
const subjName = (x) => `${x.w ? tr('sport.weight') : actName(x.a)}${x.at ? ` ${hmOf(x.at)}` : ''}`;
/* 카드 고르기 칩 이름: 종목 + 끝낸 시각, 그래도 같으면 뒤에 오운완 번호 */
function subjNames(L) { const all = {}; L.forEach((x) => { const b = subjName(x); all[b] = (all[b] || 0) + 1; }); return L.map((x) => { const b = subjName(x); return all[b] > 1 ? `${b} (${ounTitle(x.w || x.a, !!x.w)})` : b; }); }   // 14.2판: 같은 분에 끝낸 기록은 차례(2)(3) 대신 카드 제목과 같은 '11월 N번째 오운완'
/* 카드 날짜(띠·매거진 공통): 숫자만(2026.11.23) — 어느 언어든 같은 모양 */
const cardDate = (day) => { const d = ymd(day); return `${d.getUTCFullYear()}.${String(d.getUTCMonth() + 1).padStart(2, '0')}.${String(d.getUTCDate()).padStart(2, '0')}`; };
const durTxt = (sec) => (sec ? tr('share.durV', { t: hms(sec) }) : null);
let shareCanvas = null, shareKey = '', shareInfo = null, shareBlob = null, shareJob = 0, shareBlobT = 0, shareSending = false;
/* 고른 카드의 웨이트 기록(같은 날 두 번이면 고른 쪽) */
const wDone = () => { const sj = shareSubj(); return (sj && sj.w) || S.done; };
const wKey = (k) => typeof k === 'string' && k[0] === 'w';
function shareItems(d = wDone()) {
  if (!d) return [];
  if (Array.isArray(d.items) && d.items.length) return d.items.filter((x) => MOVES[x.id] && x.sets > 0);
  // 6판 전에 끝낸 운동: 그날 기록에서 세트 수를 읽는다
  const rec = S.sessions[d.total - 1];
  if (rec && rec.day === d.day) return rec.items.filter((i) => MOVES[i.id]).map((i) => ({ id: i.id, sets: i.reps.length }));
  return d.results.filter((r) => MOVES[r.id]).map((r) => ({ id: r.id, sets: 0 }));
}
const doneMoves = (d) => shareItems(d).length;   // 14.2판: 오늘 한 동작 수(운동 끝 화면·다크 매거진 같은 숫자)
const shareHide = () => (S.share && wDone() && S.share.total === wDone().total ? S.share.hide : []);
const shareReset = () => { const d = wDone(); if (d && (!S.share || S.share.total !== d.total)) S.share = { total: d.total, hide: [] }; };
/* 카드에 넘기는 값. 웨이트는 6판부터의 라벨(운동 이름 + 세트, PR 딱지) 그대로, 다른 종목은 기록을 라벨로.
   11판: strip(날짜 · 운동 시간 띠), mascot(원판 불씨: 다크 매거진만. 14.2판 사진 스티커는 빡핏 엠블럼 하나), mag(다크 매거진 글자)
   14.2판(11/25 대표님 "총 4135KG 이런 건 안 중요하다고 했잖아"): 웨이트 카드에서 총 볼륨(kg)을 뺌. 띠는 날짜(운동 시간을 잰 날은 옆에 시간),
   다크 매거진은 큰 숫자 자리에 '11월 1번째 오운완'(mag.hero), 아래 세 칸에서 기록 없는 칸('—')은 숨김. 번호는 그달 몇 번째(cardNo) */
function shareModel() {
  const sj = shareSubj(); if (!sj) return null;
  const D = ' · ';   // 띠·매거진 구분점은 어느 언어든 ' · '
  let items, n, day, dur, strip, mag;
  if (sj.w) {
    const d = sj.w, hide = shareHide(), list = shareItems().filter((x) => !hide.includes(x.id));
    const prIds = new Set(donePRs(d).map((p) => p.id));   // 8판: 오늘 PR을 낸 동작 라벨에 작은 'PR' 딱지
    items = list.map((x) => ({ id: x.id, name: nm(x.id), sets: x.sets ? cnt(x.sets, 'sets') : null, pr: prIds.has(x.id) ? tr('share.pr') : null }));
    n = cardNo(d); day = d.day; dur = d.dur;
    strip = [cardDate(day), durTxt(dur)].filter(Boolean).join(D);
    // 동작 수는 숨긴 라벨과 상관없이 오늘 한 동작 전부(운동 끝 화면 '총 N세트 · 동작 N개'와 같은 숫자)
    mag = { hero: true, stats: [[tr('mag.time'), dur ? hms(dur) : '—'], [tr('mag.moves'), String(doneMoves(d))], [tr('mag.sets'), String(d.sets)]],
      list: items.map((x) => [x.name, [x.pr, x.sets].filter(Boolean).join(' ')]) };
  } else {
    const a = sj.a; n = cardNo(a); day = a.day; dur = a.dur;
    if (a.kind === 'wod') {
      // 13판: 화이트보드 줄 = 카드 라벨(최대 8줄), 파트너·직접 입력, Rx'd·Scaled
      const ty = tr('wod.' + a.type), mv = (a.moves || '').split(/[,，、\n]+/).map((x) => x.trim()).filter(Boolean).slice(0, 8), rx = a.rx ? tr('wod.' + a.rx) : null;
      const timed = a.type === 'fortime' || a.type === 'partner';
      const res = a.type === 'amrap' ? (a.reps ? tr('wod.resRx', { r: a.rounds, x: a.reps }) : tr('wod.resR', { r: a.rounds })) : a.type === 'emom' ? (a.rounds ? tr('wod.resR', { r: a.rounds }) : null) : a.type === 'custom' ? null : hms(a.time);
      const head = timed || a.type === 'custom' ? (a.type === 'custom' && a.cap ? `${ty} ${tr('u.minN', { n: a.cap })}` : ty) : `${ty} ${tr('u.minN', { n: a.cap })}`;
      items = [{ id: 'wod', name: head, sets: [res, rx].filter(Boolean).join(D) || null, pr: null }]
        .concat(a.type === 'custom' && a.res ? [{ id: 'res', name: a.res, sets: null, pr: null, u: 1 }] : [])
        .concat(a.partner ? [{ id: 'pt', name: tr('wod.withV', { p: a.partner }), sets: null, pr: null, u: 1 }] : [])
        .concat(mv.map((x, i) => ({ id: 'm' + i, name: x, sets: null, pr: null, u: 1 })));
      mag = a.type === 'amrap' ? { num: String(a.rounds), unit: 'ROUNDS', cap: [`${ty} ${tr('u.minN', { n: a.cap })}`].concat(a.reps ? [tr('wod.plusReps', { x: a.reps })] : [], rx ? [rx] : []).join(D) }
        : a.type === 'emom' ? { num: String(a.cap), unit: 'MIN', cap: [ty].concat(a.rounds ? [tr('wod.resR', { r: a.rounds })] : [], rx ? [rx] : []).join(D) }
        : a.type === 'custom' ? { num: a.cap ? String(a.cap) : 'WOD', unit: a.cap ? 'MIN' : '', cap: a.res || [ty].concat(rx ? [rx] : []).join(D), capU: a.res ? 1 : 0 }
        : { num: hms(a.time), unit: '', cap: [ty].concat(a.cap ? [tr('wod.capV', { n: a.cap })] : [], rx ? [rx] : []).join(D) };
      // 14.2판 독립 점검: 큰 숫자·그 아래 줄에 이미 있는 값은 칸에 다시 안 씀(예전엔 'I GO YOU GO'·9:41이 두 번). 유형은 직접 입력 결과만 적은 카드에서만,
      // 시간은 큰 숫자가 시간이 아닐 때만(For Time·I GO YOU GO = 기록, AMRAP·EMOM = 정한 분이 이미 보임). 남는 칸이 없으면 종목 칸
      const tyShown = !(a.type === 'custom' && a.res), tmShown = a.type !== 'custom' || !!a.cap;
      mag.stats = [].concat(tyShown ? [] : [[tr('mag.type'), ty]], tmShown ? [] : [[tr('mag.time'), dur ? hms(dur) : '—']], [[tr('mag.moves'), String(mv.length || '—')]]).filter((x) => x[1] !== '—');
      if (!mag.stats.length) mag.stats = [[tr('mag.kind'), tr('sport.wod')]];
      mag.list = mv.map((x) => [x, '', 1]);
    } else if (a.kind === 'class') {
      const name = a.name || tr('cls.default');
      items = [{ id: 'cls', name, sets: a.min ? tr('u.minN', { n: a.min }) : null, pr: null, u: a.name ? 1 : 0 }].concat(a.rpe ? [{ id: 'rpe', name: tr('cls.rpeV', { n: a.rpe }), sets: null, pr: null }] : []);
      mag = { num: a.min ? String(a.min) : a.rpe ? `${a.rpe}/10` : '1', unit: a.min ? 'MIN' : a.rpe ? 'RPE' : 'CLASS', cap: name, capU: a.name ? 1 : 0,
        stats: [].concat(a.rpe && a.min ? [[tr('mag.rpe'), `${a.rpe}/10`]] : [], [[tr('mag.kind'), tr('sport.class')]]),   // 14.2판: 큰 숫자(수업 시간, 없으면 강도)와 같은 값은 칸에서 뺌
        list: (a.memo || '').split(/\n+/).map((x) => x.trim()).filter(Boolean).slice(0, 3).map((x) => [x, '', 1]) };
    } else {
      const runs = a.laps.filter((v, i) => v && i % 2 === 0), sts = a.laps.filter((v, i) => v && i % 2 === 1);
      items = [{ id: 'race', name: tr('race.name'), sets: hms(a.total), pr: null }].concat(runs.length ? [{ id: 'runs', name: tr('race.runsN', { n: runs.length }), sets: hms(sum(runs)), pr: null }] : [], sts.length ? [{ id: 'sts', name: tr('race.stsN', { n: sts.length }), sets: hms(sum(sts)), pr: null }] : []);
      mag = { num: hms(a.total), unit: '', cap: tr('race.name'),
        stats: [[tr('mag.runs'), runs.length ? hms(sum(runs)) : '—'], [tr('mag.st'), sts.length ? hms(sum(sts)) : '—'], [tr('mag.laps'), `${runs.length + sts.length}/${RACE_N}`]],
        list: a.laps.map((v, i) => (v && i % 2 === 1 ? [segName(raceSeg(i)), hms(v)] : null)).filter(Boolean) };
    }
    const dupT = dur && items.some((x) => x.sets && String(x.sets).split(D).includes(hms(dur)));   // 14.2판 독립 점검: 라벨에 같은 시간이 있으면 띠에는 날짜만
    strip = [cardDate(day), dupT ? null : durTxt(dur)].filter(Boolean).join(D);
  }
  const heroK = sj.w ? 'share.hero' : 'share.heroA';   // 일본어는 웨이트 '筋トレ完了', 다른 종목 'トレーニング完了'
  // 14.2판: 제목 = '11월 1번째 오운완'(달 {m} + 그달 번호 {n}). 큰 숫자 앞뒤 말(pre·post)은 달을 넣은 뒤 {n}에서 나눔
  const mon = monName(day), numS = tr('share.num', { n }), title = tr(heroK, { m: mon, n: numS });
  const [pre2, post2] = tr(heroK, { m: mon }).split('{n}');
  mag.date = cardDate(day); mag.kicker = title; mag.brand = 'BBAKFIT';
  if (mag.hero) mag.hero = { pre: pre2 || '', num: numS, post: post2 || '' };
  mag.stats = mag.stats.filter((x) => x[1] !== '—');   // 14.2판: 기록 없는 칸(운동 시간 등)은 아예 숨김
  mag.more = (k) => tr(sj.a && sj.a.kind === 'race' ? 'share.moreN' : 'share.more', { n: k });
  const v11c = V11 ? card11(sj, items, mag, { n, day, dur, title }) : {};
  return Object.assign({
    lang: LANG, num: numS, pre: pre2 || '', post: post2 || '', title, items,
    more: (k) => tr('share.more', { n: k }), pos: S.prefs.sharePos, photo: sharePhoto,
    style: V11 && !['ovl', 'rcpt'].includes(S.prefs.card) ? 'ovl' : S.prefs.card, strip, mascot: S.prefs.card === 'mag' ? (sj.w ? 'lift' : 'cheer') : null, mag, key: sj.key   // 14.2판: 사진 스티커는 엠블럼 하나(원판 불씨 스티커 뺌)
  }, v11c);
}
/* 1.1 카드 A(ovl)·B(rcpt)에 넘기는 값(share.js drawOvl·drawRcpt). 2026-11-30 대표님: A = 운동 시간 / 총 볼륨(kg) / 세트 수 + 주요 종목 3~5줄,
   B = 날짜·회차 #01 · 종목별 세트×횟수 · TOTAL VOLUME · 바코드. 웨이트는 그 운동 기록(S.sessions)의 세트마다 횟수·무게에서 읽음(숨긴 라벨은 두 카드에서도 숨김).
   다른 종목은 다크 매거진에 쓰던 값(큰 숫자·칸·목록)을 그대로 옮김. 영수증의 영어 머리글(WORKOUT LOG·TOTAL VOLUME)은 디자인 요소라 어느 언어든 같음 */
function card11(sj, items, mag, o) {
  const no = `#${String(o.n).padStart(2, '0')}`, date = cardDate(o.day), en = (v) => Math.round(v).toLocaleString('en-US');
  const more = (k) => tr(sj.a && sj.a.kind === 'race' ? 'share.moreN' : 'share.more', { n: k });
  if (sj.w) {
    const d = sj.w, rec = S.sessions.find((r) => r.day === d.day && Number.isFinite(d.mn) && r.mn === d.mn) || (S.sessions[d.total - 1] && S.sessions[d.total - 1].day === d.day ? S.sessions[d.total - 1] : null);
    const by = {}; if (rec) for (const i of rec.items) by[i.id] = i;
    const sr = (id, sets) => { const i = by[id]; if (!i || !i.reps.length) return sets ? `${sets}×` : ''; const lo = Math.min(...i.reps), hi = Math.max(...i.reps); return `${i.reps.length}×${lo === hi ? lo : `${lo}-${hi}`}`; };
    const top = (id) => { const i = by[id]; if (!i) return ''; const kg = Math.max(...(i.ws || [i.kg])); return MOVES[id].eq === 'body' && !kg ? tr('w.body0') : wtext(id, kg); };
    const list = items.map((x) => ({ id: x.id, name: x.name, sr: sr(x.id, (shareItems(d).find((y) => y.id === x.id) || {}).sets) }));
    const vol = d.vol || 0, u = U(), moves = doneMoves(d);
    const stats = [d.dur ? [tr('mag.time'), hms(d.dur)] : [tr('mag.moves'), String(moves)], vol ? [tr('mag.vol'), fmtN(vol), u] : null, [tr('mag.sets'), String(d.sets)]].filter(Boolean);
    if (stats.length < 3 && d.dur) stats.splice(1, 0, [tr('mag.moves'), String(moves)]);
    return {
      ov: { brand: 'BBAKFIT', date, stats, rows: list.map((x) => [x.name, x.sr]), more },
      rc: { head: 'BBAKFIT // WORKOUT LOG', date, no, foot: o.title, more, rows: list.map((x) => [x.name, x.sr, top(x.id)]),
        total: vol ? ['TOTAL VOLUME', `${en(vol)} ${u.toUpperCase()}`] : ['TOTAL SETS', String(d.sets)],
        extra: [].concat(d.dur ? [['TIME', hms(d.dur)]] : [], vol ? [['SETS', String(d.sets)]] : [], [['EXERCISES', String(moves)]]) }
    };
  }
  const a = sj.a, big = actBig(a);
  const lab0 = a.kind === 'wod' ? tr('card.result') : a.kind === 'class' ? tr(a.min ? 'cls.min' : a.rpe ? 'mag.rpe' : 'mag.kind') : tr('race.total');
  const st0 = (mag.stats || []).map((x) => (x[0] === tr('mag.moves') && a.kind === 'wod' ? [x[0], String(wodMoves(a.moves))] : [x[0], x[1]])).filter((x) => x[1] !== '0');
  const showT = o.dur && (a.kind === 'class' ? !a.min : a.kind === 'wod' && a.type === 'custom' && a.res && a.cap);   // 큰 결과에 이미 시간이 있으면(For Time·AMRAP·EMOM·수업 시간) 또 안 씀
  const stats = [[lab0, big]].concat(st0.filter((x) => x[1] !== big)).concat(showT && !st0.some((x) => x[0] === tr('mag.time')) ? [[tr('mag.time'), hms(o.dur)]] : []).slice(0, 3);
  const rows = (mag.list && mag.list.length ? mag.list.map((x) => [x[0], x[1] || '', x[2]]) : items.map((x) => [x.name, x.sets || '', x.u]));
  return {
    ov: { brand: 'BBAKFIT', date, stats, rows, more },
    rc: { head: 'BBAKFIT // WORKOUT LOG', date, no, foot: o.title, more, rows: items.map((x) => [x.name, x.sets || '', '', x.u]),
      total: [a.kind === 'wod' ? 'RESULT' : a.kind === 'race' ? 'TOTAL TIME' : a.min ? 'DURATION' : 'RPE', big || '—'],
      extra: st0.slice(0, 3) }
  };
}
/* 1.1 QA: 다른 종목 카드의 큰 결과(그 언어 말로). AMRAP '7라운드 + 12회', EMOM '20분 · 18라운드', 수업 '45분'(없으면 강도 7/10), 레이스 총 시간 */
function actBig(a) {
  if (a.kind === 'wod') {
    if (a.type === 'amrap') return a.reps ? tr('wod.resRx', { r: a.rounds, x: a.reps }) : tr('wod.resR', { r: a.rounds });
    if (a.type === 'emom') return [tr('u.minN', { n: a.cap })].concat(a.rounds ? [tr('wod.resR', { r: a.rounds })] : []).join(' · ');
    if (a.type === 'custom') return a.res || (a.cap ? tr('u.minN', { n: a.cap }) : tr('sport.wod'));
    return hms(a.time);
  }
  if (a.kind === 'class') return a.min ? tr('u.minN', { n: a.min }) : a.rpe ? `${a.rpe}/10` : tr('sport.class');
  return hms(a.total);
}
/* 화이트보드 줄 가운데 동작 줄만 셈: '21-15-9'처럼 숫자·기호만 있는 줄, '5 rounds'·'For Time'·'AMRAP 20' 같은 형식 줄은 뺌 */
function wodMoves(board) {
  return String(board || '').split(/[,，、\n]+/).map((x) => x.trim()).filter((x) => /\p{L}/u.test(x) && !/^(\d+\s*)?(rounds?|rds?|라운드|ラウンド|回合|輪|rondas?|rft|tabata)(?![a-z])/i.test(x) && !/(amrap|e\d*mom|for\s*time|por\s*tiempo|time\s*cap|tabata|휴식|\brest\b|descanso|休憩|休息)/i.test(x)).length;
}
function renderShare() {
  const L = shareList(), sj = shareSubj(), pos = S.prefs.sharePos, st = V11 && !['ovl', 'rcpt'].includes(S.prefs.card) ? 'ovl' : S.prefs.card;
  const hide = sj.w ? shareHide() : [];
  const chips = sj.w ? shareItems().map((x) => { const on = !hide.includes(x.id); return `<button class="btn2 chip" aria-pressed="${on}" data-act="sh-lab" data-id="${x.id}">${on ? ICON.check : ''}${esc(nm(x.id))}</button>`; }).join('') : '';
  return `${backBar(t('share.title'), 'shback')}<main class="pad share">
      <div class="shprev" id="shPrev"></div>
      <div class="shbtns"><button class="btn2" data-act="sh-cam">${t('share.camera')}</button><button class="btn2" data-act="sh-album">${t('share.album')}</button>${sharePhoto ? `<button class="ib" data-act="sh-clear" aria-label="${t('share.clear')}">${ICON.close}</button>` : ''}</div>
      <h2 class="lab gap24">${t('share.style')}</h2>
      ${segRow('sh-style', V11 ? [['ovl', t('share.stA')], ['rcpt', t('share.stB')]] : [['sticker', t('share.st1')], ['mag', t('share.st2')]], st, t('share.style'))}
      ${L.length > 1 ? `<h2 class="lab gap24">${t('share.which')}</h2><div class="chips">${subjNames(L).map((nmx, i) => { const x = L[i]; return `<button class="btn2 chip" aria-pressed="${x.key === sj.key}" data-act="sh-pick" data-k="${x.key}">${x.key === sj.key ? ICON.check : ''}${esc(nmx)}</button>`; }).join('')}</div>` : ''}
      <input type="file" accept="image/*" capture="environment" class="sr" id="shCam" tabindex="-1" aria-hidden="true">
      <input type="file" accept="image/*" class="sr" id="shAlbum" tabindex="-1" aria-hidden="true">
      ${chips ? `<h2 class="lab gap24">${t('share.labels')}</h2><p class="sub">${t('share.labelsSub')}</p><div class="chips">${chips}</div>` : ''}
      ${!V11 && st === 'sticker' ? `<h2 class="lab gap24">${t('share.pos')}</h2>${segRow('sh-pos', [['down', t('share.down')], ['up', t('share.up')]], pos, t('share.pos'))}` : ''}
      <p class="sub gap24">${t('share.local')}</p>
    </main>
    <div class="dock"><div class="dock-in shdock"><button class="cta" data-act="sh-send">${t('share.send')}</button><button class="btn2" data-act="sh-save">${t('share.save')}</button></div></div>`;
}
/* 미리 보기 캔버스는 하나를 계속 쓴다(화면을 다시 그려도 사진·그림이 남게). 바뀐 것이 있을 때만 다시 그린다 */
async function paintShare() {
  const box = document.getElementById('shPrev'); if (!box || !shareSubj() || !window.GymShare) return;
  if (!shareCanvas) { shareCanvas = document.createElement('canvas'); shareCanvas.className = 'shcv'; shareCanvas.width = GymShare.W; shareCanvas.height = GymShare.H; shareCanvas.setAttribute('role', 'img'); }
  box.appendChild(shareCanvas);
  const m = shareModel();
  shareCanvas.setAttribute('aria-label', `${tr('share.preview')}: ${m.title},${listJoin(m.items.map((x) => [x.name, x.pr, x.sets].filter(Boolean).join(' ')))}${m.strip ? `, ${m.strip}` : ''}`);
  const key = JSON.stringify([m.lang, m.num, m.pre, m.post, m.items, m.pos, m.style, m.strip, m.mascot, m.mag, m.ov, m.rc, photoSeq]);
  if (key === shareKey) return;
  const job = ++shareJob;
  try { await GymShare.ready(m.lang); } catch (e) { /* 글꼴을 못 받아도 그린다 */ }
  if (job !== shareJob) return;
  try { shareInfo = GymShare.draw(shareCanvas, m); } catch (e) { console.error('오운완 카드를 그리지 못했어요', e); toast(tr('share.fail')); return; }
  shareKey = key; shareBlob = null;
  // 보내기 단추를 누르는 순간 바로 공유 창을 열 수 있게 PNG를 미리 만들어 둔다(공유 창은 누른 직후에만 열림)
  clearTimeout(shareBlobT);
  shareBlobT = setTimeout(() => { cardBlob().catch(() => null); }, 250);
}
function cardBlob() {
  const key = shareKey;
  if (shareBlob && shareBlob.key === key) return Promise.resolve(shareBlob.blob);
  return new Promise((res) => {
    if (!shareCanvas || !shareCanvas.toBlob) return res(null);
    // 14판(저장 설계 8번): 사진을 넣은 카드는 JPEG 85(크기가 작음), 사진 없는 카드는 PNG(평평한 색이라 작고 또렷)
    const jpg = !!sharePhoto;
    try { shareCanvas.toBlob((b) => { if (b && key === shareKey) shareBlob = { key, blob: b }; res(b || null); }, jpg ? 'image/jpeg' : 'image/png', jpg ? 0.85 : undefined); } catch (e) { res(null); }
  });
}
/* 11/26: 원본을 다 읽으면 앱 틀이 카메라 임시 사진(Pictures/JPEG_*.jpg)을 바로 지움(사진은 카드를 그리는 동안만 — 개인정보처리방침) */
const photoUsed = () => { try { if (window.BbakApp && window.BbakApp.dropPhotos) window.BbakApp.dropPhotos(); } catch (e) { /* 앱 틀 없음 */ } };
function loadPhoto(file) {
  if (!file) return;
  const url = URL.createObjectURL(file), im = new Image();
  im.onload = () => {
    let fit = null;
    try { fit = GymShare.fitPhoto(im); } catch (e) { fit = null; }
    URL.revokeObjectURL(url); photoUsed();   // 줄여 둔 판만 남기고 원본은 놓는다
    if (!fit) { toast(tr('share.photoBad')); return; }
    sharePhoto = fit; photoSeq++;
    if (S.screen === 'share') render();
  };
  im.onerror = () => { URL.revokeObjectURL(url); photoUsed(); toast(tr('share.photoBad')); };
  im.src = url;
}
function clearPhoto() { sharePhoto = null; photoSeq++; }
/* Artifact(claude.ai 미리 보기 링크) 안에서는 내려받기를 '내려받기 기능'(downloads)으로만 할 수 있다. 다른 곳에서는 null */
let dlCapP = null, lastDlUrl = '';
function dlCap() {
  if (!dlCapP) { try { dlCapP = window.claude && typeof window.claude.use === 'function' ? window.claude.use('downloads').catch(() => null) : Promise.resolve(null); } catch (e) { dlCapP = Promise.resolve(null); } }
  return dlCapP;
}
dlCap();
/* 카드 내보내기는 이 함수 하나에 모았다. kind: 'send'(인스타 스토리로 보내기) | 'save'(사진첩에 저장)
   돌려주는 값: 'shared' | 'saved' | 'cancel' | { url }(내려받기 링크를 눌렀음 — 실제로 받아졌는지는 알 수 없어 이미지 창을 띄움)
   ▶ 안드로이드 앱 틀(Capacitor)로 옮길 때 할 일: 아래 [앱 틀] 자리에서
     1) @capacitor/filesystem 으로 PNG(base64)를 Directory.Cache에 쓰고 uri를 받는다.
     2) 'send'는 @capacitor/share 의 Share.share({ files: [uri] }) → 공유 창에서 Instagram(스토리)을 고른다. 끝나면 'shared', 닫으면 'cancel'.
     3) 'save'는 사진첩에 넣는 플러그인(예: @capacitor-community/media 의 savePhoto, 앨범 이름 'BBAKFIT')으로 저장하고 'saved'.
     안드로이드 WebView에는 웹 공유(navigator.share)가 없고 <a download>도 그냥은 받아지지 않아서 앱 틀에서는 이 자리가 꼭 필요하다.
     사진 고르기·찍기(<input type=file>)는 Capacitor WebView가 그대로 처리한다(카메라 권한 없이 폰 카메라 앱에 맡김 — apps/gym/android). */
async function deliver(kind, blob, name) {
  // [앱 틀] 여기에 Capacitor 플러그인 경로를 넣는다(위 설명). 웹에서는 아래로 내려간다.
  if (window.BbakApp && window.BbakApp.deliver) { const r = await window.BbakApp.deliver(kind, blob, name); if (r) return r; }   // 1.0.0 앱 틀(apps/gym/android/web/app-bridge.js)
  if (kind === 'send') {
    try {
      const file = new File([blob], name, { type: blob.type || 'image/png' });
      if (navigator.canShare && navigator.share && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file] }); return 'shared'; }
    } catch (e) { if (e && e.name === 'AbortError') return 'cancel'; /* 막힌 곳(미리 보기 틀 등)은 저장으로 */ }
  }
  const dl = await dlCap();
  if (dl) {
    try { await dl.save({ filename: name, data: blob }); return 'saved'; } catch (e) { if (e && e.code === 'declined') return 'cancel'; }
  }
  if (lastDlUrl) URL.revokeObjectURL(lastDlUrl);   // 지난번 내려받기 주소는 이제 필요 없음
  const url = lastDlUrl = URL.createObjectURL(blob);
  try { const a = document.createElement('a'); a.href = url; a.download = name; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove(); } catch (e) { /* 막힌 곳이면 이미지 창에서 길게 눌러 저장 */ }
  return { url };
}
async function shareOut(kind) {
  const sj = shareSubj();
  if (shareSending || !sj) return;
  shareSending = true;
  try {
    const blob = await cardBlob();
    if (!blob) { toast(tr('share.fail')); return; }
    const at = new Date(sj.at || Date.now()), p2 = (x) => String(x).padStart(2, '0');
    const r = await deliver(kind, blob, `bbakfit-${at.getFullYear()}${p2(at.getMonth() + 1)}${p2(at.getDate())}-${p2(at.getHours())}${p2(at.getMinutes())}.${blob.type === 'image/jpeg' ? 'jpg' : 'png'}`);   // 14판: 날짜-시각(같은 날 두 장이어도 안 겹침)
    if (r === 'saved') toast(tr(kind === 'send' ? 'share.savedSend' : 'share.saved'), 'ok');
    else if (r && r.url) openSheet(tr('share.sheetT'), `<img class="shout" src="${r.url}" alt="${t('share.preview')}">${kind === 'send' ? `<p class="t16 gap16">${t('share.savedSend')}</p>` : ''}<p class="sub gap8">${t('share.sheetHint')}</p>`, 'shout');
  } finally { shareSending = false; }
}

/* ───────── 겹쳐 뜨는 창(시트) ───────── */
let sheetOpen = false, sheetKind = '';
/* 14.3판 bottom sheet(UI 부품 사전 35): 처음 열 때만 아래에서 0.2초에 올라오고 바탕도 같이 어두워짐(시트 안에서 고르기로 다시 그릴 땐 그대로),
   닫을 때는 '그림자 판'(.sheet-ghost, #sheet 밖)이 0.16초 내려가며 사라짐 — 진짜 시트는 예전처럼 바로 닫혀서 누르기·다시 그리기·시험은 그대로.
   위 손잡이(.grab)·머리줄(.sheet-h)을 끌어 내리면 닫힘(80px 넘게 또는 빠르게) */
function openSheet(title, body, kind, whyK) {
  document.querySelectorAll('.sheet-ghost').forEach((g) => g.remove());   // 14.3판(독립 점검): 닫자마자 다시 열면 내려가던 판이 새 시트 위에 겹쳐 보였음
  const enter = !sheetOpen && !REDUCE, swap = sheetOpen && !REDUCE && sheetTitle !== title;
  const fresh = !sheetOpen || sheetTitle !== title, ae = document.activeElement;
  const keep = !fresh && ae && sheetEl.contains(ae) ? focusKey(ae) : '';   // 14.3판(3차 점검): 같은 시트를 다시 그릴 때 눌렀던 단추 기억
  if (!sheetOpen) sheetOpener = ae && ae !== document.body && !sheetEl.contains(ae) ? focusKey(ae) : '';
  sheetTitle = title;
  sheetEl.innerHTML = `<div class="sheet-in${enter ? ' enter' : ''}" role="dialog" aria-modal="true" aria-label="${esc(title)}" tabindex="-1"><div class="grab" aria-hidden="true"></div><div class="sheet-h"><h2 class="sec">${esc(title)}</h2><span class="end">${whyK ? infoBtn(whyK) : ''}<button class="ib" data-act="close" aria-label="${t('ui.close')}">${ICON.close}</button></span></div>${body}</div>`;
  sheetEl.classList.toggle('enter', enter);
  if (swap) sheetEl.firstElementChild.classList.add('swap');   // 시트에서 다른 시트로 바뀔 때는 올라오지 않고 내용만 0.15초에 나타남(높이만 확 바뀌지 않게)
  sheetEl.hidden = false; sheetOpen = true; sheetKind = kind || ''; document.body.classList.add('locked');
  // 14.3판: 대화상자가 열리면 포커스도 안으로(Tab은 아래 keydown에서 안에서만 돎). 처음 열 때·다른 시트로 바뀔 때만 닫기 단추로,
  // 같은 시트를 다시 그릴 때는 방금 누른 그 단추로(3차 점검: 매번 닫기로 가서 Enter 두 번이면 시트가 닫혔음), 못 찾으면 시트 판으로
  if (!sheetEl.contains(document.activeElement) || fresh) {
    const k = keep && sheetEl.querySelector(keep), c = fresh ? sheetEl.querySelector('[data-act="close"]') : null;
    const to = k || c || sheetEl.firstElementChild; if (to) to.focus({ preventScroll: true });
  }
  postFx();
}
function closeSheet() {
  const inner = sheetEl.firstElementChild;
  if (inner && sheetOpen && !sheetEl.hidden && !REDUCE) sheetGhost(inner);
  sheetDrag = null;
  const back = sheetOpen ? sheetOpener : ''; sheetOpener = '';
  sheetEl.hidden = true; sheetEl.innerHTML = ''; sheetEl.classList.remove('enter'); sheetOpen = false; sheetKind = ''; sheetTitle = ''; document.body.classList.remove('locked');
  // 14.3판(3차 점검): 닫으면 포커스가 연 단추로 돌아감(닫은 뒤 다시 그리는 경우가 많아 한 틀 뒤에 찾음, 그 사이 다른 데로 갔으면 건드리지 않음)
  if (back) setTimeout(() => { if (sheetOpen || (document.activeElement && document.activeElement !== document.body)) return; const b = document.querySelector('#app ' + back); if (b) b.focus({ preventScroll: true }); }, 0);
}
/* 포커스 되돌리기용 단추 이름표: data-act와 구별 값(k·d·i·v·s)으로 다시 그린 뒤에도 같은 단추를 찾음 */
let sheetOpener = '';
function focusKey(el) {
  const b = el.closest && el.closest('[data-act]'); if (!b) return '';
  return `[data-act="${b.dataset.act}"]` + ['k', 'd', 'i', 'v', 's'].filter((x) => b.dataset[x] != null).map((x) => `[data-${x}="${CSS.escape(b.dataset[x])}"]`).join('');
}
function sheetGhost(inner) {
  const box = inner.getBoundingClientRect();
  const g = document.createElement('div'); g.className = 'sheet-ghost'; g.setAttribute('aria-hidden', 'true'); g.inert = true;
  g.style.background = getComputedStyle(sheetEl).backgroundColor;   // 14.3판(3차 점검): 열리는 중에 닫으면 바탕이 가장 진한 값에서 시작해 순간 진해졌음 → 지금 진하기에서 사라짐
  inner.querySelectorAll('video, iframe, audio, canvas').forEach((m) => { const r = m.getBoundingClientRect(); const ph = document.createElement('div'); ph.style.cssText = `width:${r.width}px;height:${r.height}px`; m.replaceWith(ph); });   // 영상은 다시 불러오지 않게 빈 자리로
  inner.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
  inner.querySelectorAll('[data-act]').forEach((el) => el.removeAttribute('data-act'));
  inner.removeAttribute('role'); inner.removeAttribute('aria-modal');
  inner.style.height = `${box.height}px`;
  const from = getComputedStyle(inner).transform || 'none', st = inner.scrollTop;   // 14.3판(독립 점검): 올라오는 중에 닫아도 지금 자리에서, 내려 읽던 자리 그대로 내려가게
  inner.classList.remove('enter', 'swap'); inner.style.animation = 'none';
  g.appendChild(inner); document.body.appendChild(g); inner.scrollTop = st;
  inner.animate([{ transform: from }, { transform: 'translateY(100%)' }], { duration: 160, easing: 'cubic-bezier(.4,0,1,1)', fill: 'forwards' });
  g.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: 'linear', fill: 'forwards' });
  setTimeout(() => g.remove(), 200);
}
/* 끌어 내려 닫기: 손잡이·머리줄에서 시작(머리줄의 단추는 제외), 손을 따라 내려가고 80px 넘거나 빠르게 내리면 닫힘, 아니면 0.2초에 제자리 */
let sheetDrag = null;
sheetEl.addEventListener('pointerdown', (e) => {
  const inner = sheetEl.firstElementChild;
  if (!inner || !e.target.closest || !e.target.closest('.grab, .sheet-h') || e.target.closest('button, a, input')) return;
  if (e.button != null && e.button > 0) return;
  sheetDrag = { id: e.pointerId, y0: e.clientY, t0: performance.now(), dy: 0, inner };
  inner.style.transition = 'none';
  try { inner.setPointerCapture(e.pointerId); } catch (err) { /* 잡기가 안 되는 기기 */ }   // 시트 판이 잡음(바탕 #sheet가 잡으면 손 뗄 때 '바탕 누름'으로 닫힘)
});
sheetEl.addEventListener('pointermove', (e) => {
  if (!sheetDrag || e.pointerId !== sheetDrag.id) return;
  sheetDrag.dy = Math.max(0, e.clientY - sheetDrag.y0);
  sheetDrag.inner.style.transform = sheetDrag.dy ? `translateY(${sheetDrag.dy}px)` : '';
});
for (const ev of ['pointerup', 'pointercancel']) sheetEl.addEventListener(ev, (e) => {
  if (!sheetDrag || e.pointerId !== sheetDrag.id) return;
  const { dy, t0, inner } = sheetDrag; sheetDrag = null;
  const fast = dy > 24 && dy / Math.max(1, performance.now() - t0) > 0.5;
  if (ev === 'pointerup' && (dy > 80 || fast)) { closeSheet(); if (S.onb !== -1) render(); return; }
  inner.style.transition = REDUCE ? 'none' : 'transform .2s cubic-bezier(.2,0,0,1)'; inner.style.transform = '';
});
/* 14판(대표님 결정 7): ⓘ·근거 배지는 그 화면에 해당하는 근거 카드(EV_SCREEN, 목표 배지는 EV_GOAL)를 보여 주고 전체 근거·앱 원칙으로 이어 줌 */
function evCard(n, small) {
  const e = EVIDENCE.find((x) => x.n === n); if (!e) return '';
  const src = e.src.map(([k, j, u]) => `<a href="${u || SRC[k]}" target="_blank" rel="noopener">${t('evs.' + k)}</a>\u00a0·\u00a0${esc(j)}`).join('<br>');
  return `<section class="evc" id="ev-${n}"><p class="et">${n}. ${t(`ev.c${n}.t`)}</p><p class="ek">${t(`ev.c${n}.k`)}</p><p class="es srcs">${src}</p></section>`;
}
function evNums(k) { return k === 'goal1' ? EV_GOAL[S.prefs.goal] || EV_GOAL.muscle : EV_SCREEN[k] || []; }
/* 연구 카드가 없는 규칙(알림·광고·저장·단계 올리기 등)은 그 화면에 맞는 앱 원칙 줄을 같이 보여 줌 */
const PRN_SCREEN = { home: ['sets', 'aux', 'time'], onb: ['sets', 'first2'], work: ['up', 'tap'], promote: ['md', 'dbbar'], records: ['week'], chal: ['week'], sport: ['week'], settings: ['sets', 'first2', 'aux'], mset: ['time'], notify: ['noti'], paid: ['ads'], backup: ['local'], ledger: ['up'], equip: ['md'], alts: ['md'] };
function sheetWhy(k) {
  const ns = evNums(k), ps = k === 'goal1' ? ['sets', 'first2'] : PRN_SCREEN[k] || [];   // 배지의 '한 번에 N세트 · 부위별 주 N세트'가 앱 원칙 1·2에서 나온 것임을 같이
  const prn = ps.length ? `<h3 class="lab gap16">${t('prn.title')}</h3><ul class="list prl gap8">${ps.map((x) => `<li class="row"><b>${t('prn.' + x + '.t')}</b><span>${t('prn.' + x + '.s')}</span></li>`).join('')}</ul>` : '';
  // PR(추정 최대 무게) 계산식과 출처는 운동·기록 화면에서 그대로(8판 c25: Epley, 10회 이하, Reynolds 2006·Mayhew 2008)
  const c25 = RULES.find((r) => r.id === 'c25'), pr = ['work', 'records'].includes(k) && c25 ? `<h3 class="lab gap16">${t('rules.c25.t')}</h3><p class="sub gap4">${t('rules.c25.s')}</p><ul class="srcs">${c25.src.map((x) => `<li><a href="${SRC[x]}" target="_blank" rel="noopener">${t('src.' + x)}</a></li>`).join('')}</ul>` : '';
  openSheet(tr('ui.why'), `${ns.length ? ns.map((n) => evCard(n)).join('') : ps.length || pr ? '' : `<p class="sub">${t('ev.none')}</p>`}${prn}${pr}
    <div class="list top gap16"><div><button class="row" data-act="go" data-s="basis"><span class="rl"><b>${t('ev.all')}</b></span>${ICON.go}</button></div><div><button class="row" data-act="go" data-s="principles"><span class="rl"><b>${t('prn.title')}</b><span>${t('prn.rowS', { n: PRINCIPLES.length })}</span></span>${ICON.go}</button></div></div>`, 'why');
}
/* 14.1판(11/25 대표님): 추천 루틴이 무엇을 근거로 짜였는지. 지금 목표의 숫자 한 줄 + 근거 카드(첫 화면 1·2·3 + 목표 카드) + 루틴을 짜고 올리는 앱 원칙.
   '논문으로 검증' 같은 단정은 쓰지 않고, 확인 방법(ev.lead: 초록·지침·교과서, 트레이너 검수 없음)을 같이 적는다 */
function courseCards() { return [...new Set(EV_SCREEN.home.concat(EV_GOAL[S.prefs.goal] || EV_GOAL.muscle))].sort((a, b) => a - b); }
const PRN_COURSE = ['sets', 'first2', 'up', 'md', 'dbbar'];
function sheetCourse() {
  const g = S.prefs.goal, P = S.prefs, G0 = goalOf(), pw = P.perWeek, s1 = RL.setsFor(G0, pw, 99, P.exp), s0 = RL.setsFor(G0, pw, 1, P.exp);
  const nums = { wk: cnt(G0.wk || 10, 'sets'), lo: '2', hi: cnt(G0.cap || 4, 'sets'), pw: cnt(pw, 'days'), s: cnt(s1, 'sets'), w: cnt(s1 * pw, 'sets'), s0: cnt(s0, 'sets'), w0: cnt(s0 * pw, 'sets') };   // lo·hi = rules.js setsFor의 한 번에 세트 범위(2 ~ 목표별 cap)
  // 위 굵은 줄은 지금(이번 주) 숫자 — 처음 2주면 1세트 적은 숫자라 설정의 '주 N세트'와 다르게 보임 → 바로 아래 처음 2주 줄로 이어 줌. 카드 1(주 12~20세트, 1년 이상 젊은 남성)보다 실제 주간 세트가 적을 때(12 미만)만 그 차이 한 줄(재점검: 주 4·6·7일은 12 이상이라 빼야 맞음)
  openSheet(tr('mode.course'), `<p class="t16 w6">${t('mode.why')}</p><p class="sub gap4">${t('mode.whyS')}</p>
    <div class="evnote gap16"><b>${t('badge.line', { g: tr('goal.' + g), p: goalNums() })}</b><p class="gap4">${t('mode.whyNum', nums)}</p>${s0 < s1 ? `<p class="gap4">${t('mode.whyFirst', nums)}</p>` : ''}${courseCards().includes(1) && s1 * pw < 12 ? `<p class="gap4">${t('mode.whyGap', nums)}</p>` : ''}</div>
    ${courseCards().map((n) => evCard(n)).join('')}
    <h3 class="lab gap16">${t('prn.title')}</h3><ul class="list prl gap8">${PRN_COURSE.map((x) => `<li class="row"><b>${t('prn.' + x + '.t')}</b><span>${t('prn.' + x + '.s')}</span></li>`).join('')}</ul>
    <p class="sub gap16">${t('ev.lead')}</p>
    <div class="list top gap16"><div><button class="row" data-act="go" data-s="basis"><span class="rl"><b>${t('ev.all')}</b></span>${ICON.go}</button></div><div><button class="row" data-act="go" data-s="principles"><span class="rl"><b>${t('prn.title')}</b><span>${t('prn.rowS', { n: PRINCIPLES.length })}</span></span>${ICON.go}</button></div></div>`, 'course');
}
function sheetRow(fam) {
  const r = rowOf(fam), s = S.rows[fam].step, x = rowState(fam);
  // 칸마다 하는 동작은 '예)'로: 헬스장 기구에 따라 같은 움직임의 다른 동작이 될 수 있다(7판, 대표님 "운동이 3가지밖에 없는데 '예)'라도")
  const cellMoves = (d) => tr('ui.eg', { list: d.A === d.B ? nm(d.A) : tr('row.days', { a: nm(d.A), b: nm(d.B) }) });
  const steps = r.steps.map((d, k) => (d ? `<li class="row"><span class="rl"><b>${t(k === s ? 'row.cellNow' : 'row.cell', { step: stepName(k) })}</b><span>${esc(cellMoves(d))}</span></span></li>` : `<li class="row"><span class="rl"><b>${t('row.cell', { step: stepName(k) })}</b><span>${t(fam === 'pull' ? 'row.noPull' : 'row.noHinge')}</span></span></li>`)).join('');
  const holdBtn = x.top ? '' : S.rows[fam].hold ? `<button class="btn2" data-act="unhold" data-f="${fam}">${t('set.unhold')}</button>` : `<button class="btn2" data-act="hold" data-f="${fam}">${t('promo.hold', { step: stepWord(s) })}</button>`;
  openSheet(tr('row.title', { row: famName(fam) }), `<p class="t16">${rowNeedText(fam)}</p><ul class="list top gap16">${steps}</ul>
    <p class="sub gap8">${t('row.note')}</p>
    <div class="btns gap16" style="gap:8px">${x.ok ? `<button class="btn2" data-act="topromote">${t('home.seeUp')}</button>` : ''}${holdBtn}</div>`, '', 'home');
}
/* 맞추는 법 영상(체스트 프레스: 의자 높이 / 손잡이 깊이, 남자 / 여자). 7판: 기구 맞추기 시트를 빼고 사용법의 '맞추는 영상 보기'에서 연다 */
let vidPick = 0, vidId = null;
function videoBlock(id) {
  const vids = MOVES[id].vids || [];
  if (!vids.length) return '';
  const k = Math.min(vidPick, vids.length - 1), base = `media/${vids[k][1]}-${S.prefs.who}-5x4`;
  const tabs = vids.length > 1 ? `<div class="seg" role="radiogroup" aria-label="${t('vid.pick')}">${vids.map((a, i) => `<button class="btn2" role="radio" aria-checked="${i === k}" data-act="vid" data-v="${i}">${t('vid.' + a[0])}</button>`).join('')}</div>` : '';
  const who = `<div class="seg" role="radiogroup" aria-label="${t('vid.who')}">${['m', 'f'].map((w) => `<button class="btn2" role="radio" aria-checked="${S.prefs.who === w}" data-act="who" data-v="${w}">${t('vid.' + w)}</button>`).join('')}</div>`;
  return `${tabs}<div class="vid"><video muted loop playsinline autoplay preload="metadata" poster="${base}.jpg" aria-label="${t('vid.label', { m: nm(id), s: tr('vid.' + vids[k][0]) })}"><source src="${base}.mp4" type="video/mp4"><source src="${base}.webm" type="video/webm"></video></div>${who}`;
}
function sheetVideo(id) {
  vidId = id;
  openSheet(tr('vid.title', { m: nm(id) }), `${videoBlock(id)}<p class="sub gap8">${t('vid.note')}</p>`, 'vid', 'vid');
}
function sheetAlts() {
  const it = curItem(), base = it.from || it.id, ex = S.cur.items.map((x) => x.id).filter((x) => x !== it.id);
  const alts = altsFor(base, it.step, ex).filter((x) => x !== it.id);
  const dn = it.sets.filter((s) => s.done).length, keepL = V11 && dn ? `<p class="note1 gap8">${t('alts.keep', { s: cnt(dn, 'sets'), m: nm(it.id) })}</p>` : V11 && it.finds.some((f) => f.done) ? `<p class="sub gap8">${t('alts.findLost')}</p>` : '';
  openSheet(tr(V11 ? 'work.busy' : 'alts.title'), `<p class="sub">${t('alts.lead', { fam: famName(MOVES[base].fam) })}</p>${keepL}
    <div class="alts list gap8">${(it.from && (!V11 || it.prev) ? [it.from] : []).concat(alts).map((id) => `<div><button class="row" data-act="alt" data-id="${id}">${moveThumb(id)}<span class="rl"><b>${esc(nm(id))}</b><span>${id === it.from ? t('alts.back') : t('eqk.' + MOVES[id].eq) + (MOVES[id].zone > it.step ? t('alts.nextZone') : '')}</span></span></button></div>`).join('')}</div>
    <div class="btns gap16">${noHaveBtn(it.id)}</div>`, '', 'alts');
}
function sheetMore() {
  const it = curItem();
  openSheet(tr('work.more'), `<div class="list">
    <div><button class="row" data-act="mset" data-i="${S.cur.idx}"><span class="rl"><b>${t('work.restSet')}</b><span>${t('home.restV', { t: mmss(restOf(it.id)) })}</span></span>${ICON.go}</button></div>
    <div><button class="row" data-act="why" data-k="work"><span class="rl"><b>${t('ui.why')}</b></span>${ICON.go}</button></div>
    <div><button class="row" data-act="endask"><span class="rl"><b>${t('work.finish')}</b></span>${ICON.go}</button></div>
    <div><button class="row" data-act="drop"><span class="rl"><b class="warnc">${t('leave.drop')}</b></span></button></div>
  </div>`);
}
function sheetPick2(title, act, opts, cur) {
  openSheet(title, `<div class="list">${opts.map(([v, l, lang]) => `<div><button class="row" aria-pressed="${v === cur}" data-act="${act}" data-v="${v}"${lang ? ` lang="${lang}"` : ''}><span class="rl"><b>${l}</b></span><i class="ck" aria-hidden="true">${ICON.check}</i></button></div>`).join('')}</div>`);
}
/* 헬스장 기구: 부위별 칩. 켜진 칩 = 있음. 고른 기구에 따라 오늘 운동과 대체 동작이 바뀐다(4판) */
/* 14판 헬스장 기구: 묶음 7개(처음 설정에서 여는 시트. 설정 화면에는 같은 줄이 바로 보임) */
function sheetEquip() {
  openSheet(tr('equip.title'), `${equipRows()}<button class="btn2 full gap16" data-act="close">${t('equip.done')}</button>`, 'equip', 'equip');
}
/* 하나씩 '없음'으로 표시한 기구(운동 화면 [이 기구 없어요]·13판에서 꺼 둔 것): 하나씩 되돌리기 + 모두 되돌리기 */
function sheetMissing() {
  const L = looseMissing();
  openSheet(tr('equip.marked'), `<p class="sub">${t('equip.markedLead')}</p><div class="list gap8">${L.map((id) => `<div class="row"><span class="rl"><b>${t('eqn.' + id)}</b></span><button class="tl" data-act="eq" data-id="${id}">${t('equip.back')}</button></div>`).join('')}</div>
    <button class="btn2 full gap16" data-act="eq-all">${t('equip.allBack')}</button>`, 'missing');
}
/* 자세 바꾸기(c18): 근거 있는 것만 짧게, 출처 링크 */
function sheetPose(id) {
  const list = POSE[id] || [], srcs = [...new Set(list.map((x) => x.src))];
  openSheet(tr('pose.title'), `<p class="sub">${t('pose.lead')}</p><ul class="list gap8">${list.map((x) => { const v = tr('pose.' + x.k); return `<li class="row"><span class="rl"><b>${esc(v[0])}</b><span>${esc(v[1])}</span></span></li>`; }).join('')}</ul>
    <ul class="srcs gap8">${srcs.map((k) => `<li><a href="${SRC[k]}" target="_blank" rel="noopener">${t('src.' + k)}</a></li>`).join('')}</ul>`, 'pose', 'pose');
}
function sheetMoveChart(id) {
  const log = S.moves[id].log;
  const rows = log.slice().reverse().map((l) => `<tr><td>${esc(dateShort(l.day))}</td><td>${esc(wtext(id, l.kg))}</td><td>${esc(listJoin(l.reps.map(String)))}</td></tr>`).join('');
  const nextW = log.length && S.moves[id].kg !== log[log.length - 1].kg ? ` · ${t('rec.nextW', { w: wtext(id, S.moves[id].kg) })}` : '';
  openSheet(nm(id), `${V11 ? musBlock(id, { guide: true }) : ''}<p class="sub${V11 ? ' gap16' : ''}">${esc(fromTo(id))}${nextW}</p>${log.length >= 2 ? bigChart(id) : ''}
    <table class="logt"><thead><tr><th>${t('rec.colDay')}</th><th>${t('work.weight')}</th><th>${t('work.reps')}</th></tr></thead><tbody>${rows}</tbody></table>`, 'chart', 'records');
  bindChart(id);
}
function bindChart(id) {
  const svg = document.getElementById('lchart'); if (!svg) return;
  const log = S.moves[id].log, tip = document.getElementById('ltip'), cx = document.getElementById('lcx');
  const pts = [...svg.querySelectorAll('circle.dot')];
  const pick = (ev) => {
    const r = svg.getBoundingClientRect(), x = ((ev.clientX - r.left) / r.width) * 340;
    let best = 0, bd = 1e9;
    pts.forEach((c, i) => { const d = Math.abs(+c.getAttribute('cx') - x); if (d < bd) { bd = d; best = i; } });
    const l = log[best];
    cx.setAttribute('x1', pts[best].getAttribute('cx')); cx.setAttribute('x2', pts[best].getAttribute('cx')); cx.setAttribute('visibility', 'visible');
    tip.textContent = tr('rec.tip', { d: dateShort(l.day), w: wtext(id, l.kg), r: listJoin(l.reps.map(String)) });
  };
  svg.addEventListener('pointermove', pick); svg.addEventListener('pointerdown', pick);
}
/* 1.1 QA(11/30 대표님 "루틴 직접 수정을 열었다 그냥 닫아도 내 루틴(기록장)으로 바뀜"): 추천 루틴에서 열면 먼저 둘러보기만(rtPeek) — 동작을 바꾸거나 빼거나 더할 때 내 루틴으로 */
let rtPeek = false, rtDraft = null;
const rtSrc = () => (V11 && rtPeek && S.mode === 'course' && rtDraft ? rtDraft : S.routine);
function rtCommit() {
  if (!V11 || !rtPeek || S.mode !== 'course') return;
  rtPeek = false; S.routine = rtDraft; rtDraft = null;
  if (S.cur && !begunCur()) S.cur = null;
  S.mode = 'ledger'; S.ledgerDay = today(); toast(tr('mode.mineDone'));
}
function sheetRoutine() {
  const R0 = rtSrc(), peek = V11 && rtPeek && S.mode === 'course';
  const col = (dt) => `<h3 class="sec gap24">${t('ledger.dayH', { d: dt })}</h3><ul class="rt-edit list gap8">${R0[dt].map((id, i) => `<li><b class="w6">${esc(nm(id))}</b><span><button class="tl" data-act="rt-swap" data-d="${dt}" data-i="${i}">${t('ledger.swap')}</button>${R0[dt].length > 1 ? `<button class="tl" data-act="rt-del" data-d="${dt}" data-i="${i}">${t('ledger.del')}</button>` : ''}</span></li>`).join('')}</ul>${R0[dt].length < 8 ? `<button class="btn2 gap8" data-act="rt-add" data-d="${dt}">${t('ledger.add')}</button>` : ''}`;
  openSheet(tr('ledger.edit'), `<p class="sub">${t('ledger.editLead')}</p>${peek ? `<p class="note1 gap8">${t('ledger.peek')}</p>` : ''}${col('A')}${col('B')}`, 'routine');
}
/* 루틴 수정: 헬스장에 있는 기구로 할 수 있는 동작만, 부위별로(4판) */
function sheetPick(dt, i) {
  const cur = i != null ? rtSrc()[dt][i] : null;
  const parts = cur ? [MOVES[cur].part].concat(PARTS.filter((f) => f !== MOVES[cur].part)) : PARTS;
  const body = parts.map((f) => { const ids = MOVE_ORDER.filter((id) => MOVES[id].part === f && has(id) && !rtSrc()[dt].includes(id)); return ids.length ? `<h3 class="sec gap24">${t('eqp.' + f)}</h3><div class="alts list gap8">${ids.map((id) => `<div><button class="row" data-act="rt-pick" data-d="${dt}" data-i="${i == null ? '' : i}" data-id="${id}">${moveThumb(id)}<span class="rl"><b>${esc(nm(id))}</b><span>${t('eqk.' + MOVES[id].eq)}</span></span></button></div>`).join('')}</div>` : ''; }).join('');
  openSheet(tr(cur ? 'ledger.pickSwap' : 'ledger.pickAdd', { m: cur ? nm(cur) : '' }), body, 'pick');
}

/* ───────── 백업 코드 ───────── */
function b64enc(str) { const bytes = new TextEncoder().encode(str); let bin = ''; for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function b64dec(s) { const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/')); const bytes = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i); return new TextDecoder().decode(bytes); }
function hash8(s) { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); }
function makeBackup() {
  const keep = Object.assign({}, S, { cur: null, undo: null, wipeArm: false, screen: 'home', done: null, adUntil: 0 });
  const body = b64enc(JSON.stringify(keep));
  return `GYM1.${body}.${hash8(body)}`;
}
function readBackup(code) {
  const m = /^GYM1\.([A-Za-z0-9_-]+)\.([0-9a-f]{8})$/.exec(String(code).replace(/\s+/g, ''));
  if (!m || hash8(m[1]) !== m[2]) return null;
  try { const raw = JSON.parse(b64dec(m[1])); if (!raw || raw.v !== 1) return null; return normalize(raw); } catch (e) { return null; }
}

/* ───────── 14판 기록 파일(store.js): 내보내기 = 파일 하나, 가져오기 = 합치기(같은 id는 건너뜀) ───────── */
function exportState() { return Object.assign({}, S, { cur: null, undo: null, wipeArm: false, screen: 'home', adUntil: 0 }); }
async function exportFile() {
  const name = GymStore.exportName(), text = JSON.stringify(GymStore.exportObj(exportState()));
  const blob = new Blob([text], { type: 'application/json' });
  const r = await deliver('save', blob, name);
  if (r === 'saved' || (r && r.url)) toast(tr('bk.exported'), 'ok');
  if (r && r.url) openSheet(tr('bk.export'), `<p class="t16">${t('bk.exportWeb')}</p><a class="btn2 full gap16 nolink" href="${r.url}" download="${esc(name)}">${esc(name)}</a>`, 'bkout');
}
function importFile(text) {
  const raw = GymStore.readExport(text); if (!raw) { toast(tr('bk.importBad')); return; }
  const inc = normalize(raw); delete inc._newIds;
  // 기록이 하나도 없는 폰(새 폰·처음 깐 앱)이면 파일을 통째로 받음: 설정·단계·목표·시작일·단위까지(단위는 파일 그대로라 바꾸지 않음)
  const empty = !S.sessions.length && !S.acts.length;
  let r;
  if (empty) { const lang = S.prefs.lang; r = { added: inc.sessions.length + inc.acts.length, skipped: 0 }; S = inc; S.prefs.lang = lang; S.screen = 'home'; S.cur = null; if (S.start != null) S.onb = -1; }
  else {
    if (inc.prefs.unit !== U()) gWalk(inc, inc.prefs.unit, U());   // 합칠 땐 가져오는 쪽을 지금 단위로(g 정수에서 다시 만듦)
    r = GymStore.merge(S, inc);
    if (inc.start != null && (S.start == null || inc.start < S.start)) S.start = inc.start;   // 더 오래된 기록이 들어오면 시작일도 앞으로
    for (const f of FAMS) if (inc.rows[f] && inc.rows[f].step > S.rows[f].step) S.rows[f] = inc.rows[f];   // 단계는 더 올라간 쪽
    if (!S.body.sex && inc.body.sex) S.body = inc.body;
    if (S.cur && !begunCur()) S.cur = null;   // 무게가 들어왔으니 시작 안 한 오늘 운동은 다시 짬
  }
  save(); applyPrefs(); render(true); toast(tr('bk.imported', { a: r.added, b: r.skipped }), 'ok');
}

/* ───────── 알림(앱 틀에 넣으면 휴대폰 안 알림으로) ───────── */
const hasNativeNotify = () => !!(window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LocalNotifications);
function scheduleNotify() {
  if (!hasNativeNotify()) return;
  try {
    const LN = window.Capacitor.Plugins.LocalNotifications, nt = S.prefs.notify;
    LN.getPending().then((p) => (p && p.notifications && p.notifications.length ? LN.cancel({ notifications: p.notifications.map((x) => ({ id: x.id })) }) : null)).then(() => {
      if (!nt.on || !nt.days.length) return null;
      const body = notiMsg(); notiBody = body;
      const list = nt.days.map((d, i) => ({ id: 100 + i, title: tr('ui.appName'), body, schedule: { on: { weekday: d + 1, hour: Math.floor(nt.time / 60), minute: nt.time % 60 }, allowWhileIdle: true } }));
      return LN.schedule({ notifications: list });
    }).catch(() => {});
  } catch (e) { /* 알림 기능이 없는 틀 */ }
}

/* ───────── 그리기 ───────── */
function applyPrefs() {
  LANG = S.prefs.lang;
  const de = document.documentElement;
  de.lang = HTML_LANG[LANG] || LANG;
  if (S.prefs.theme === 'auto') de.removeAttribute('data-theme'); else de.setAttribute('data-theme', S.prefs.theme);
  document.title = tr('ui.appName');
}
function render(top) {
  const y = window.scrollY;
  let html;
  try {
    if (S.onb !== -1) html = renderOnb();
    else if (S.screen === 'work' && S.cur) html = renderWork();
    else if (S.screen === 'ad' && S.done) html = renderAd();
    else if (S.screen === 'promote') html = renderPromote();
    else if (S.screen === 'records') html = renderRecords();
    else if (S.screen === 'settings') html = renderSettings();
    else if (S.screen === 'notify') html = renderNotify();
    else if (S.screen === 'paid') html = renderPaid();
    else if (S.screen === 'backup') html = renderBackup();
    else if (S.screen === 'basis') html = renderBasis();
    else if (S.screen === 'principles') html = renderPrinciples();
    else if (S.screen === 'body') html = renderBody();
    else if (S.screen === 'share' && shareSubj()) html = renderShare();
    else { S.screen = 'home'; html = renderHome(); }
  } catch (e) {
    console.error('화면을 그리다 멈춰서 첫 화면으로 돌려요', e);
    S.screen = 'home'; S.cur = null;
    try { html = renderHome(); } catch (e2) { try { const raw = localStorage.getItem(KEY); if (raw && !localStorage.getItem(KEY + '.rescue')) localStorage.setItem(KEY + '.rescue', raw); } catch (e3) { /* 저장소를 못 씀 */ } S = fresh(); save(); applyPrefs(); html = renderOnb(); }   // 1.0 최종 검수: 지우기 전에 옛 기록을 '.rescue'에 남김(문의 오면 되살릴 수 있게)
  }
  app.innerHTML = html;
  if (V11 && S.onb !== -1) fitPeek();   // 1.1 처음 설정 미리보기
  if (V11) syncDockH();
  app.dataset.screen = S.onb !== -1 ? 'onb' : S.screen;
  /* 14.3판 tab switch: 화면이 바뀌면 내용이 0.18초에 나타남(아래 고정 단추 .dock이 #app 안에 있어서 위치는 안 움직이고 투명도만) */
  if (lastScr && lastScr !== app.dataset.screen && !REDUCE) { app.classList.remove('scr-in'); void app.offsetWidth; app.classList.add('scr-in'); }
  lastScr = app.dataset.screen;
  if (once.acc) accIn(once.acc);
  if (once.bump && !REDUCE) { const v = document.getElementById(once.bump); if (v) v.classList.add('bump'); }
  once.chk = { it: null, i: -1 }; once.bump = ''; once.acc = '';
  postFx();
  paintTabs();
  if (top) window.scrollTo(0, 0); else window.scrollTo(0, y);
  if (S.screen === 'share') paintShare();
  if (S.screen === 'promote' && !promoAnimated) {
    promoAnimated = true; promoPhase = 0;
    setTimeout(() => { if (S.screen === 'promote' && !sheetOpen) { promoPhase = REDUCE ? 2 : 1; render(); } promoPhase = 2; }, REDUCE ? 0 : 700);
  }
}
function accIn(sel) { if (REDUCE) return; document.querySelectorAll(sel).forEach((el) => el.classList.add('acc-in')); }
function go(screen) { if (['basis', 'principles', 'notify', 'paid', 'backup'].includes(screen) && !['basis', 'principles'].includes(S.screen)) S.prevScreen = S.screen;
  if (screen === 'principles') S.prnFromBasis = S.screen === 'basis';  S.screen = screen; save(); render(true); }
let toastT = 0, toastOutT = 0;
/* 14.3판(11/25 대표님 'UI 부품 사전' docs/UI_PATTERNS_45.md 28 toast · 32 success check):
   8px 내려오며 0.2초에 나타나고 2.4초 뒤 0.16초에 사라짐. 저장·완료 알림(ok)은 앞에 체크 아이콘. 움직임 줄이기면 바로 나타나고 바로 사라짐 */
function toast(msg, ok) {
  clearTimeout(toastT); clearTimeout(toastOutT);
  toastEl.innerHTML = (ok ? `<span class="tk">${ICON.check}</span>` : '') + `<span>${esc(msg)}</span>`;
  toastEl.classList.toggle('ok', !!ok); toastEl.classList.remove('in', 'out'); toastEl.hidden = false;
  if (!REDUCE) { void toastEl.offsetWidth; toastEl.classList.add('in'); }
  toastT = setTimeout(() => {
    if (REDUCE) { toastEl.hidden = true; return; }
    toastEl.classList.add('out'); toastOutT = setTimeout(() => { toastEl.hidden = true; toastEl.classList.remove('out'); }, 160);
  }, 2400);
}
function focusEl(id) {
  const el = document.getElementById(id); if (!el || !el.getBoundingClientRect) return;
  const r = el.getBoundingClientRect(), dock = document.querySelector('#app .dock'), lim = (dock ? dock.getBoundingClientRect().top : innerHeight) - 8;
  if (r.bottom > lim) window.scrollBy({ top: Math.min(r.bottom - lim, r.top - 16), behavior: REDUCE ? 'auto' : 'smooth' });
  else if (r.top < 0) window.scrollBy({ top: r.top - 16, behavior: REDUCE ? 'auto' : 'smooth' });
}

/* 세트 끝(10판): 기록 → 휴식. 여유 질문은 마지막 세트에만. 다음 동작으로 저절로 넘기지 않음(자유 순서, 슈퍼세트만 짝으로 오감) */
let lastTap = 0;
/* 14.3판: 화면을 통째로 다시 그려서, 움직임은 '방금 바뀐 한 곳'에만 한 번(UI 부품 사전 0. 한 번만 움직이기).
   chk = 방금 체크한 세트 번호(success check), bump = 방금 바뀐 숫자 칸 id(stepper), acc = 방금 펼친 내용(accordion, 선택자). render() 끝에서 지움 */
const once = { chk: { it: null, i: -1 }, bump: '', acc: '' };
let lastScr = '';
/* 14.3판(독립 점검): segmented control·toggle switch·accordion 화살표도 다시 그리기 때문에 CSS 전환이 안 돌았음 →
   누르는 순간(capture) 바뀌기 전 색·상태를 기억 → 다시 그린 뒤(render·openSheet 끝의 postFx) 그 모습에서 0.15초에 지금 모습으로 */
let prev = null, sheetTitle = '', veilAt = -1e9, veilXY = [0, 0];
const fxKey = (b) => `[data-act="${b.dataset.act}"]${b.dataset.k ? `[data-k="${b.dataset.k}"]` : ''}`;
const fxLive = (sel) => [...document.querySelectorAll(sel)].find((x) => !x.closest('.sheet-ghost'));
document.addEventListener('click', (e) => {
  prev = null; if (REDUCE) return;
  const b = e.target.closest && e.target.closest('[data-act]'); if (!b || b.disabled) return;
  const seg = b.closest('.seg'), col = (el) => { const s = getComputedStyle(el); return [s.backgroundColor, s.color]; };
  if (seg && b.getAttribute('role') === 'radio' && b.getAttribute('aria-checked') !== 'true') {
    const rs = [...seg.querySelectorAll('[role="radio"]')], old = seg.querySelector('[aria-checked="true"]');
    prev = { seg: seg.getAttribute('aria-label'), ni: rs.indexOf(b), nc: col(b), oi: old ? rs.indexOf(old) : -1, oc: old ? col(old) : null };
  } else if (b.querySelector(':scope > .sw')) prev = { sw: fxKey(b), was: b.getAttribute('aria-pressed') };
  else if (b.hasAttribute('aria-expanded')) prev = { ex: fxKey(b), was: b.getAttribute('aria-expanded') };
  if (prev) setTimeout(() => { prev = null; }, 0);
}, true);
function fxColor(el, [bg, c]) {
  el.style.transition = 'none'; el.style.backgroundColor = bg; el.style.color = c; void el.offsetWidth;
  el.style.transition = 'background-color .15s cubic-bezier(.4,0,.2,1), color .15s cubic-bezier(.4,0,.2,1)'; el.style.backgroundColor = ''; el.style.color = '';
  setTimeout(() => { el.style.transition = ''; }, 200);
}
function postFx() {
  const f = prev; if (!f || REDUCE) return;
  if (f.seg != null) {
    const seg = [...document.querySelectorAll('.seg')].find((s) => s.getAttribute('aria-label') === f.seg && !s.closest('.sheet-ghost')); if (!seg) return;
    const rs = [...seg.querySelectorAll('[role="radio"]')], n = rs[f.ni]; if (!n || n.getAttribute('aria-checked') !== 'true') return;
    prev = null; fxColor(n, f.nc); if (f.oi >= 0 && rs[f.oi] && rs[f.oi] !== n) fxColor(rs[f.oi], f.oc);
  } else if (f.sw) {
    const b = fxLive(f.sw), w = b && b.querySelector(':scope > .sw'); if (!w || b.getAttribute('aria-pressed') === f.was) return;
    prev = null; const c = f.was === 'true' ? 'f1' : 'f0'; w.classList.add(c); void w.offsetWidth; w.classList.remove(c);
  } else if (f.ex) {
    const b = fxLive(f.ex), v = b && b.querySelector('.chev svg'); if (!v || b.getAttribute('aria-expanded') === f.was) return;
    prev = null; v.style.transition = 'none'; v.style.transform = f.was === 'true' ? 'rotate(180deg)' : 'rotate(0deg)'; void v.getBoundingClientRect();
    v.style.transition = ''; v.style.transform = '';
  }
}
function snapshot(label) { S.undo = { cur: JSON.stringify(S.cur), moves: JSON.stringify(S.moves), label, until: Date.now() + 6000 }; }
function setDone() {
  if (!S.seen.kgTip) S.seen.kgTip = true;   // 14판: 무게 버튼 쪽지는 첫 세트를 끝내면 다시 안 나옴
  const it = curItem(), i = it.sets.findIndex((s) => !s.done); if (i < 0) return null;
  snapshot({ k: 'set', id: it.id, n: i + 1 });
  // 8판: 앞 세트의 '맞아요?'에 답하지 않고 넘어가면 그 세트는 PR에서 뺀다
  if (S.cur.prAsk) { const q = S.cur.prAsk, x = S.cur.items[q.m] && S.cur.items[q.m].sets[q.i]; if (x && x.chk === 'ask') x.chk = 'no'; S.cur.prAsk = null; }
  const s = it.sets[i]; s.done = true;
  prLast = prOnSet(S.cur.idx, i);   // 축하할 PR(그리고 난 뒤 띄움) 또는 '맞아요?'
  const last = it.sets.every((x) => x.done);
  if (last) S.cur.ask = { kind: 'work', m: S.cur.idx, i };
  it.msg = null; S.cur.flash = null; S.cur.ssGo = null;
  const pending = (x) => !!x && (x.find || x.sets.some((y) => !y.done));
  const partner = it.pair != null ? S.cur.items[it.pair] : it.pairOf != null ? S.cur.items[it.pairOf] : null;
  if (it.pair != null && pending(partner)) { S.cur.rest = null; S.cur.idx = it.pair; S.cur.ssGo = it.pair; S.undo.label = { k: 'ss' }; return 'next'; }
  startRest(it);
  if (it.pairOf != null && pending(partner)) { S.cur.idx = it.pairOf; S.undo.label = { k: 'ss' }; return 'next'; }
  return last ? 'last' : 'same';
}
/* 8판: 무게 숫자를 누르면 직접 입력(0.1kg·0.1lb까지). 숫자 키패드(inputmode decimal), 쉼표·마침표 둘 다, 범위 밖·이상한 값은 막고 시트 안에 알림.
   적은 값은 −/+처럼 지금 세트와 남은 세트에 넣고 '직접 바꾼 날'(manual)로 이어 간다(다음 무게 계산이 이 값을 그대로 존중) */
const kgLimits = (id) => ({ min: minKg(id), max: RL.W_MAX });
function sheetKg() {
  if (!S.cur) return;
  const it = curItem(), s = (it.find ? it.finds : it.sets).find((x) => !x.done); if (!s) return;
  const wp = wparts(it.id, s.kg);
  openSheet(tr('kin.title'), `<label class="lab" for="kgIn">${t('work.weight')}${wp.q ? ` · ${esc(wp.q)}` : ''}</label>
    <span class="inrow"><input id="kgIn" class="numin" type="text" inputmode="decimal" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" maxlength="7" value="${esc(kgs(s.kg))}" aria-describedby="kgMsg"><span class="u">${U()}</span></span>
    <p class="sub gap8" id="kgMsg" role="status">${t('kin.hint')}</p>
    <button class="cta gap16" data-act="kgset">${t('kin.ok')}</button>`, 'kgin');
  const inp = document.getElementById('kgIn');
  try { inp.focus(); inp.select(); } catch (e) { /* 키보드를 못 열어도 칸은 있음 */ }
}
/* 1.1 1RM 입력(처음 설정·설정 같은 시트). 아는 종목만, 빈 칸은 '모름'. 소수 한 자리까지, 지금 단위(kg·lb)로 적고 g로 저장 */
function sheetRm() {
  const u = U(), f = (k) => { const v = rmOf(k); return `<label class="fld gap16"><span class="lab">${t('rm.' + k)}</span><span class="inrow"><input class="numin" data-rm="${k}" type="text" inputmode="decimal" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="6" value="${v ? esc(kgs(v)) : ''}" placeholder="${t('rm.ph')}" aria-describedby="rmMsg"><span class="u">${u}</span></span></label>`; };
  openSheet(tr('rm.title'), `<p class="sub">${t('rm.lead')}</p>${RM_LIFTS.map(f).join('')}<p class="sub gap16" id="rmMsg" role="status">${t('rm.safe')}</p><button class="cta gap16" data-act="rm-save">${t('rm.save')}</button>${rmCount() ? `<button class="tl gap8" data-act="rm-clear">${t('rm.clear')}</button>` : ''}`, 'rm');
}
function rmSave() {
  const out = {}, msg = document.getElementById('rmMsg'), P = S.prefs;
  for (const inp of sheetEl.querySelectorAll('[data-rm]')) {
    const k = inp.dataset.rm, v = inp.value.trim(); if (!v) continue;
    const r = RL.parseW(v, 1, RL.W_MAX);
    if (!r.ok) { if (msg) { msg.textContent = r.err === 'min' || r.err === 'max' ? `${tr('rm.' + k)}: ${tr('kin.' + r.err, { w: `${kgs(r.err === 'max' ? RL.W_MAX : 1)}${U()}` })}` : tr('rm.bad', { m: tr('rm.' + k) }); msg.classList.add('warnc'); } try { inp.focus(); } catch (e) { /* 무시 */ } return; }
    out[k] = toG(r.v, U());
  }
  const was = P.rm || {}, at = Object.assign({}, P.rmAt || {}), now = Date.now();
  for (const k of RM_LIFTS) { if (!out[k]) delete at[k]; else if (out[k] !== was[k]) at[k] = now; }
  P.rm = out; P.rmAt = at;
  if (S.cur && !begunCur()) S.cur = null;   // 시작 안 한 운동은 새 1RM으로 다시 짬
  const n = Object.keys(out).length;
  closeSheet(); save(); render(); if (n) toast(tr('rm.saved'), 'ok'); else toast(tr('rm.cleared'));
}
function kgApply() {
  const inp = document.getElementById('kgIn'), msg = document.getElementById('kgMsg');
  if (!inp || !S.cur) { closeSheet(); return; }
  const it = curItem(), lim = kgLimits(it.id), r = RL.parseW(inp.value, lim.min, lim.max);
  if (!r.ok) {
    const w = (v) => `${kgs(v)}${U()}`;
    msg.textContent = tr(`kin.${r.err}`, { w: w(r.err === 'max' ? lim.max : lim.min) }); msg.classList.add('warnc');
    try { inp.focus(); } catch (e) { /* 무시 */ }
    return;
  }
  const s = (it.find ? it.finds : it.sets).find((x) => !x.done);
  if (s) {
    if (it.find) s.kg = r.v;
    else { for (const x of it.sets) if (!x.done) x.kg = r.v; it.kg = r.v; it.manual = true; it.rirUp = null; }
  }
  closeSheet(); save(); render();
}
/* 10판: 끝낸 세트 고치기(무게·횟수). 그 세트만 바꾸고 남은 세트·다음 무게 계산은 기록 그대로 */
let editI = -1;
function sheetEdit(i) {
  if (!S.cur) return;
  const it = curItem(), s = it.sets[i]; if (!s || !s.done) return;
  editI = i;
  const wp = wparts(it.id, s.kg);
  openSheet(tr('work.editT', { s: tr('work.setNl', { n: i + 1 }) }), `<div class="bodyin"><label class="fld"><span class="lab">${t('work.weight')}${wp.q ? ` · ${esc(wp.q)}` : ''}</span><span class="inrow"><input id="edKg" class="numin" type="text" inputmode="decimal" autocomplete="off" maxlength="7" value="${esc(kgs(s.kg))}"><span class="u">${U()}</span></span></label>
    <label class="fld"><span class="lab">${t('work.reps')}</span><span class="inrow"><input id="edRep" class="numin" type="text" inputmode="numeric" autocomplete="off" maxlength="2" value="${s.reps}"><span class="u">${t('work.repU')}</span></span></label></div>
    <p class="sub gap8" id="edMsg" role="status">${t('kin.hint')}</p>
    <button class="cta gap16" data-act="editsave">${t('kin.ok')}</button>`, 'edit');
}
function editApply() {
  const it = S.cur && curItem(), s = it && it.sets[editI], msg = document.getElementById('edMsg');
  if (!s) { closeSheet(); return; }
  const lim = kgLimits(it.id), r = RL.parseW(document.getElementById('edKg').value, lim.min, lim.max);
  const reps = parseInt(String(document.getElementById('edRep').value).replace(/[\uFF10-\uFF19]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)), 10);
  if (!r.ok) { msg.textContent = tr(`kin.${r.err}`, { w: `${kgs(r.err === 'max' ? lim.max : lim.min)}${U()}` }); msg.classList.add('warnc'); return; }
  if (!(reps >= 1 && reps <= 40)) { msg.textContent = tr('work.repsBad'); msg.classList.add('warnc'); return; }
  s.kg = r.v; s.reps = reps;
  closeSheet(); save(); render(); toast(tr('work.edited', { s: tr('work.setN', { n: editI + 1 }) }), 'ok');
}
/* 무게·횟수 −/+ 한 번(10판: 무게는 장비 한 칸 — 머신 5kg·덤벨 2kg·바벨 2.5kg). 바뀌었으면 참 */
function applyStep(act, dir) {
  if (!S.cur) return false;
  const it = curItem(), arr = it.find ? it.finds : it.sets, s = arr.find((x) => !x.done); if (!s) return false;
  if (act === 'reps') { const r = Math.max(1, Math.min(40, s.reps + dir)); if (r === s.reps) return false; s.reps = r; return true; }
  const kg = kgStep(it.id, s.kg, dir); if (kg < minKg(it.id) || kg < 0) return false;
  if (it.find) s.kg = kg; else { for (const x of it.sets) if (!x.done) x.kg = kg; it.kg = kg; it.manual = true; it.rirUp = null; }
  return true;
}
/* 꾹 누르기: 0.45초 넘게 누르고 있으면 0.09초마다 계속 바뀐다. 누르는 동안은 숫자만 고치고(단추가 손가락 아래에서 바뀌지 않게) 손을 떼면 한 번 그려 저장 */
let holdT = 0, holdI = 0, holdOn = false, holdSkip = 0;
function holdPaint() {
  const it = curItem(), s = (it.find ? it.finds : it.sets).find((x) => !x.done); if (!s) return;
  const kv = document.getElementById('kgV'), rv = document.getElementById('repV');
  const bw = MOVES[it.id].eq === 'body' && !s.kg, wv = bw ? esc(tr('w.body0s')) : kgBig(wparts(it.id, s.kg).n);   // 14.1판: 맨몸은 짧은 글(w.body0s)
  if (kv) { kv.innerHTML = wv; kv.className = bw ? 'bwtx' : 'num t40'; }
  if (rv) rv.textContent = s.reps;
  const dn = document.querySelector('[data-act="kg"][data-d="-1"]'); if (dn) dn.disabled = kgStep(it.id, s.kg, -1) < minKg(it.id);
  const row = document.querySelector('.srow.on .cw'); if (row) { row.innerHTML = wv; row.className = bw ? 'cw txt' : 'cw num'; }   // 표의 지금 줄도 같이
  const rr = document.querySelector('.srow.on .cr'); if (rr) rr.textContent = s.reps;
}
function holdEnd() {
  clearTimeout(holdT); clearInterval(holdI); holdT = holdI = 0;
  if (holdOn) { holdOn = false; holdSkip = Date.now() + 400; save(); render(); }
}
document.addEventListener('pointerdown', (e) => {
  const b = e.target.closest && e.target.closest('.hold[data-act]');
  if (!b || b.disabled || sheetOpen || (e.button != null && e.button > 0)) return;
  holdEnd();
  const act = b.dataset.act, dir = +b.dataset.d;
  holdT = setTimeout(() => {
    holdOn = true;
    const tick = () => { if (!applyStep(act, dir)) { clearInterval(holdI); return; } holdPaint(); };
    tick(); holdI = setInterval(tick, 90);
  }, 450);
});
for (const ev of ['pointerup', 'pointercancel', 'blur']) (ev === 'blur' ? window : document).addEventListener(ev, holdEnd);
document.addEventListener('contextmenu', (e) => { if (e.target.closest && e.target.closest('.hold')) e.preventDefault(); });   // 길게 누를 때 메뉴가 뜨지 않게
/* 자세 그림 멈춤/다시 움직임: 그림을 다시 그리지 않고 단추 표시만 바꾼다 */
function figPause() {
  figPaused = !figPaused;
  document.querySelectorAll('.figtap').forEach((b) => { b.setAttribute('aria-pressed', String(figPaused)); b.setAttribute('aria-label', tr(figPaused ? 'fig.play' : 'fig.pause')); const i = b.querySelector('.figst'); if (i) i.innerHTML = figPaused ? ICON.play : ICON.pause; });
}
function rerenderSheet() {
  if (sheetKind === 'equip') sheetEquip();
  else if (sheetKind === 'routine') sheetRoutine();
  else if (sheetKind === 'mset') sheetMset(sheetI);
}

/* ───────── 누르기 ───────── */
/* 앱 틀(Capacitor)에 진동 플러그인이 있으면 주 버튼을 누를 때 짧게 한 번 */
/* 14.4판 3차(11/30 대표님 "진동 더해"): 휴식 끝 진동 — 아이폰은 웹 진동(navigator.vibrate)이 없고, 웹 소리는 무음 스위치를 따라 안 울려서
   앱 틀에 공식 진동 부품 @capacitor/haptics 8.0.2를 넣음. 두 번 '드르륵'(아이폰은 길이 지정이 안 먹고 시스템 진동 한 번씩). 부품이 없으면(웹) 예전처럼 navigator.vibrate */
function restBuzz() {
  try {
    const H = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Haptics;
    if (H && H.vibrate) {
      const one = () => { const p = H.vibrate({ duration: 300 }); if (p && p.catch) p.catch(() => {}); };
      one(); setTimeout(one, 650);
      return;
    }
    if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
  } catch (e) { /* 진동이 없는 기기 */ }
}
function haptic() { try { const H = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Haptics; if (H && H.impact) { const p = H.impact({ style: 'LIGHT' }); if (p && p.catch) p.catch(() => {}); } } catch (e) { /* 진동이 없는 틀 */ } }
/* 1.0 최종 검수(11/29): 휴식 끝 소리 — 아이폰 앱 틀엔 진동 부품이 없어서 끝난 걸 화면으로만 알았음. earshot timer/done(같은 음 세 번, -14 LUFS, 1.7초, 원본 media/rest_end.mp3 → sound.js). 설정 '휴식 끝 소리'(restMute)로 끔
   14.4판 2차(11/29 밤, 빌드 2 맥북 확인): <audio>로 틀었더니 ① 앱을 다시 켠 뒤엔 0.2초 만에 끊김(첫 누름의 '소리 풀기'와 파일 불러오기가 엇갈림)
   ② '음악 재생'으로 잡혀 헬스장에서 듣던 음악이 멈출 수 있었음 → Web Audio로 바꿈:
   - 소리는 sound.js(글자로 담음)에서 한 번 미리 풀어 둠(decodeAudioData) → 틀 때마다 새 BufferSource라 길이가 0으로 잡히는 일이 없음
   - 소리 종류 'ambient'(듣던 음악과 섞임). 대표님은 '잠깐 줄였다 돌려주기'(transient)를 골랐지만 WebKit 원본(DOMAudioSession.cpp)이 transient·ambient를
     똑같이 AmbientSound로 바꿔서 웹 코드로는 줄였다 돌려줄 수 없음 — 무음 스위치를 켜면 안 울림(11/29 확인). Audio Session API가 없는 브라우저는 기본값
   - 아이폰은 사람이 누른 순간에만 소리 길을 열 수 있어 첫 누름(손 뗄 때)에 소리 없는 한 칸을 틀고 바로 닫아 둠. 울릴 때만 열고 끝나면 닫음(열어 두면 음악이 계속 작아짐) */
const CHIME = { ctx: null, buf: null, loading: null, open: false, playing: 0 };
try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch (e) { /* 소리 종류를 못 정하는 브라우저 */ }
function chimeCtx() {
  if (CHIME.ctx) return CHIME.ctx;
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
  try { CHIME.ctx = new AC(); } catch (e) { return null; }
  return CHIME.ctx;
}
function chimeLoad() {
  if (CHIME.buf) return Promise.resolve(CHIME.buf);
  if (CHIME.loading) return CHIME.loading;
  const ctx = chimeCtx(); if (!ctx) return Promise.resolve(null);
  CHIME.loading = Promise.resolve().then(() => {   // 소리는 sound.js에 글자로 담아 둠(앱은 파일을 따로 받지 않음 — make_www.py 점검)
      const t = atob(window.REST_END_MP3 || ''), u = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) u[i] = t.charCodeAt(i);
      if (!u.length) throw new Error('no sound');
      return u.buffer;
    })
    .then((ab) => new Promise((res, rej) => { const p = ctx.decodeAudioData(ab, res, rej); if (p && p.catch) p.catch(rej); }))
    .then((b) => { CHIME.buf = b; return b; })
    .catch(() => { CHIME.loading = null; return null; });
  return CHIME.loading;
}
const chimeRest = () => { const c = CHIME.ctx; if (c && !CHIME.playing && c.state === 'running') { try { const p = c.suspend(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* 못 닫음 */ } } };
const chimeUnlock = () => {   // 첫 누름 한 번만: 소리 길 열기 → 소리 없는 한 칸 → 닫기, 파일 미리 풀기
  if (CHIME.open) return;
  const ctx = chimeCtx(); if (!ctx) return;
  CHIME.open = true;
  try {
    const s = ctx.createBufferSource(); s.buffer = ctx.createBuffer(1, 1, 22050); s.connect(ctx.destination); s.start(0);
    const p = ctx.resume(); if (p && p.then) p.then(() => setTimeout(chimeRest, 250)).catch(() => { CHIME.open = false; });
  } catch (e) { CHIME.open = false; }
  chimeLoad();
};
['click', 'touchend'].forEach((ev) => document.addEventListener(ev, chimeUnlock, { capture: true, passive: true }));   // 손을 뗄 때만 '사람이 누름'으로 쳐줌(pointerdown은 아님)
function restChime() {
  if ((S.prefs && S.prefs.restMute) || document.hidden) return;
  const ctx = chimeCtx(); if (!ctx) return;
  const play = (b) => {
    if (!b) return;
    const go = () => {
      try {
        const s = ctx.createBufferSource(); s.buffer = b; s.connect(ctx.destination);
        CHIME.playing++; s.onended = () => { CHIME.playing = Math.max(0, CHIME.playing - 1); setTimeout(chimeRest, 150); };
        s.start(0);
      } catch (e) { CHIME.playing = 0; }
    };
    if (ctx.state === 'running') go();
    else { try { const p = ctx.resume(); if (p && p.then) p.then(go).catch(() => {}); else go(); } catch (e) { /* 소리 길을 못 엶 */ } }
  };
  if (CHIME.buf) play(CHIME.buf); else chimeLoad().then(play);
}
/* 1.0 최종 검수: 누른 뒤 생긴 오류는 조용히 멈추지 않고 한 줄로 알림(10초에 한 번). 화면 그리기 오류는 render()가 따로 처리 */
let oopsAt = 0;
function oops() { const n = Date.now(); if (n - oopsAt < 10000) return; oopsAt = n; try { toast(tr('set.oops')); } catch (e) { /* 알림도 못 띄움 */ } }
window.addEventListener('error', (e) => { if (e && e.error) oops(); });
window.addEventListener('unhandledrejection', () => oops());
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-act]');
  if (!b || b.disabled) return;
  if (performance.now() - veilAt < 300 && Math.hypot(e.clientX - veilXY[0], e.clientY - veilXY[1]) < 24) return;   // 14.3판(독립 점검): 바탕을 빠르게 두 번 누르면 두 번째가 뒤 화면 단추(뒤로)를 눌렀음 — 같은 자리 두 번째 누름만 버림
  if (sheetOpen && !sheetEl.contains(b)) return;
  if (b.classList.contains('cta')) haptic();
  const a = b.dataset.act, d = b.dataset, P = S.prefs;
  switch (a) {
    case 'close': closeSheet(); if (S.onb !== -1) render(); return;
    case 'jump': jump(d.k); return;
    case 'why': sheetWhy(d.k); return;
    case 'course-why': sheetCourse(); return;
    case 'equip': sheetEquip(); return;
    case 'rm': sheetRm(); return;
    case 'rm-save': rmSave(); return;
    case 'rm-clear': P.rm = {}; P.rmAt = {}; if (S.cur && !begunCur()) S.cur = null; closeSheet(); save(); render(); toast(tr('rm.cleared')); return;
    case 'langs': sheetPick2(tr('set.lang'), 'lang', LANGS.map((l) => [l, esc(I18N[l].langName), HTML_LANG[l]]), LANG); return;
    case 'themes': sheetPick2(tr('set.theme'), 'theme', ['auto', 'light', 'dark'].map((v) => [v, themeName(v)]), P.theme); return;
    case 'lang': P.lang = d.v; applyPrefs(); save(); if (sheetOpen) closeSheet(); render(); scheduleNotify(); return;
    case 'theme': P.theme = d.v; P.themePick = true; applyPrefs(); save(); if (sheetOpen) closeSheet(); render(); return;
    case 'unit': setUnit(d.v); save(); render(); toast(tr('set.unitDone', { u: d.v })); return;
    case 'onb-done':
      if (sheetOpen) closeSheet();
      if (!S.health) S.health = 'no';
      S.onb = -1; S.start = today(); S.rows = freshRows(today(), P.exp, P.style);   // 13판: 고른 기구(머신 위주·프리웨이트·혼합)로 시작 칸
      if (!S.body.goal) S.body.goal = { muscle: 'gain', fat: 'lose' }[P.goal] || 'keep';   // 하루 식단 '목적'의 처음 값(바꿀 수 있음, 스트렝스·하이브리드는 유지)
      startSession(); save(); render(true); return;
    case 'goal': {
      if (!GOALS[d.v]) return;
      if (V11 && S.onb === -1 && (P.goal === d.v || begunCur())) return;   // 1.1: 1세트라도 한 운동이 있으면 첫 화면·설정 모두 잠금(종목·짝·배지가 두 목표로 섞이지 않게, 독립 점검)
      P.goal = d.v;
      if (V11 && S.onb === -1 && S.cur && !begunCur()) S.cur = null;   // 1.1: 시작 안 한 운동은 새 목표로 다시 짬(1세트라도 했으면 그 운동은 시작할 때 목표, curGoal)
      const bg = { muscle: 'gain', fat: 'lose' }[d.v] || 'keep', was = S.body.goal;
      if (S.onb === -1) S.body.goal = bg;
      save(); render();
      if (S.onb === -1 && was && was !== bg) toast(tr('set.dietSync', { g: tr('diet.' + bg) }));
      else if (V11 && S.onb === -1 && S.screen === 'home') toast(tr('gq.done', { g: tr('goal.' + d.v) }));   // 식단 목적도 따라 바꿨다고 알림(체성분·식단 탭에서 따로 바꿀 수 있음)
      return;
    }
    case 'exp': P.exp = Math.max(0, Math.min(2, +d.v || 0)); if (S.onb !== -1 && !P.stylePick) P.style = P.exp ? 'free' : 'machine'; save(); render(); return;   // 13판: 시작 기구를 직접 고르기 전엔 경력에 맞춤
    case 'pw': if (!PER_WEEK.includes(+d.v)) return; P.perWeek = +d.v; if (S.cur && !begunCur()) S.cur = null; save(); render(); return;   // 13판: 1~7회, 세트 수가 바뀌니 시작 안 한 운동은 다시 짬
    case 'style': if (!STYLES.includes(d.v)) return; P.style = d.v; P.stylePick = true; save(); render(); return;   // 처음 설정
    case 'rstyle': if (!STYLES.includes(d.v)) return; if (applyStyle(d.v)) toast(tr('style.done', { s: tr('style.' + d.v) })); save(); render(); return;   // 첫 화면·설정: 네 줄의 칸을 바꿈
    case 'noop': return;
    case 'flip': {
      // 13판: 이 동작 머신 ↔ 프리웨이트. 오늘 운동이 없으면 만들어 두고(화면은 그대로) 그 동작만 바꾼다. 단계표 줄의 오늘 동작이면 줄의 칸도 바꿈(되돌리기로 함께 돌아감)
      if (Date.now() - lastTap < 600) return; lastTap = Date.now();   // 두 번 빨리 누르면 바뀌었다 되돌아가지 않게
      if (sheetOpen) closeSheet();
      const scr = S.screen; ensureSession(); S.screen = scr;
      const i = +d.i, it = S.cur.items[i]; if (!it || it.sets.some((x) => x.done) || it.finds.some((x) => x.done)) { render(); return; }
      const f = flipOf(it.id, it.fam, it.step, S.cur.dt, S.cur.items.map((y) => y.id).filter((y) => y !== it.id)); if (!f) { render(); return; }
      const base = it.from || it.id;
      if (f.id === base && it.prev) restorePrev(i);
      else {
        const rowPrev = it.rowPrev || (f.row ? { fam: it.fam, step: S.rows[it.fam].step, hold: S.rows[it.fam].hold } : null);
        if (f.row) setRowStep(it.fam, f.step, today());
        const nit = makeItem(it.fam, f.row ? f.step : it.step, f.id, it.lighter || 0, base, keepO(it)); nit.prev = it.prev || JSON.stringify(it); if (rowPrev) nit.rowPrev = rowPrev;
        S.cur.items[i] = nit; repair();
      }
      if (i === S.cur.idx) { S.cur.rest = null; S.cur.ask = null; }
      save(); render(); toast(tr('flip.done', { m: nm(S.cur.items[i].id) })); return;
    }
    case 'len': P.short = d.v === 'true'; save(); render(); return;
    case 'dlen': P.short = d.v === 'short'; S.shortPick = null; if (S.cur && !begunCur()) S.cur = null; save(); render(); return;   // 14판: 설정 '기본 운동 시간'
    case 'tlen': if (S.cur && !begunCur()) S.cur = null; S.shortPick = { day: today(), v: d.v === 'short' }; if (sheetOpen) closeSheet(); save(); render(); return;   // 14판: '…' 메뉴 '오늘 시간'
    case 'mode': {   // 14판: '내 루틴'은 처음부터. 추천 루틴으로 돌아오면 단계표 칸은 그대로
      if (sheetOpen) closeSheet();
      if (V11 && d.v === 'ledger' && d.edit && S.mode === 'course') { rtDraft = buildRoutine(); rtPeek = true; sheetRoutine(); return; }   // 독립 점검: 예전 내 루틴이 아니라 지금 추천 루틴으로   // 1.1 QA: 둘러보기부터(rtCommit)
      if (d.v === 'ledger' && S.mode !== 'ledger') { if (S.cur && !begunCur()) S.cur = null; S.routine = S.routine || buildRoutine(); S.mode = 'ledger'; S.ledgerDay = today(); toast(tr('mode.mineDone')); }
      else if (d.v === 'course' && S.mode !== 'course') { if (S.cur && !begunCur()) S.cur = null; S.mode = 'course'; toast(tr('mode.courseDone')); }
      save(); render();
      if (d.v === 'ledger' && d.edit && S.mode === 'ledger') sheetRoutine();   // 14.1판 독립 점검: … 메뉴 '루틴 직접 수정'(꺾쇠 ›)은 수정 화면까지 바로
      if (d.v === 'course') sheetCourse();   // 14.1판(11/25 대표님 "추천 루틴 누르면 연구 결과로 구성했다는 내용이 나오면"): 추천 루틴을 누르면 근거 시트
      return;
    }
    case 'barpick': openSheet(tr('bar.title'), `<p class="sub">${t('bar.lead')}</p>${barSeg()}`, 'bar'); return;
    case 'barset': { const v = +d.v; if (!RL.UNIT[U()].bars.includes(v)) return; applyBar(v); if (sheetOpen) closeSheet(); save(); render(); toast(tr('bar.done', { w: `${kgs(v)}${U()}` })); return; }
    case 'eqg': {   // 14판 기구 묶음 켜고 끄기
      const g = EQUIP_GROUPS.find((x) => x.k === d.k); if (!g) return;
      if (groupOn(g)) { for (const id of g.ids) if (!P.missing.includes(id)) P.missing.push(id); } else P.missing = P.missing.filter((id) => !g.ids.includes(id));
      if (S.cur && !begunCur()) S.cur = null; else if (S.cur) dropMissing();   // 운동 중이면 시작 안 한 동작만 바꿈
      save(); if (sheetOpen && sheetKind === 'equip') sheetEquip(); render(); return;
    }
    case 'eqlist': sheetMissing(); return;
    case 'eq': { const i = P.missing.indexOf(d.id); if (i >= 0) P.missing.splice(i, 1); else P.missing.push(d.id); if (S.cur && !begunCur()) S.cur = null; save(); if (sheetOpen) { if (looseMissing().length) sheetMissing(); else closeSheet(); } render(); return; }
    case 'eq-all': P.missing = P.missing.filter((id) => !looseMissing().includes(id)); if (S.cur && !begunCur()) S.cur = null; save(); if (sheetOpen) closeSheet(); render(); toast(tr('equip.allBackDone')); return;
    case 'nohave': {   // 14판: 운동 화면 [이 기구 없어요]
      const id = d.id, k = MOVES[id] && needKey(id); if (!k) return;
      if (!P.missing.includes(k)) P.missing.push(k);
      if (sheetOpen) closeSheet();
      const rest = dropMissing();   // 오늘 운동에서 이 기구를 쓰는 동작은 모두(시작 안 한 것만) 바꾸거나 쉼
      save(); render(true); toast(rest.length ? tr('rest.fam', { row: listJoin(rest) }) : tr('equip.noHaveDone', { e: tr('eqn.' + k) })); return;
    }
    case 'mset': sheetMset(+d.i); return;
    case 'rest-d': { const id = msetList()[+d.i].id; S.rest[id] = Math.max(30, Math.min(300, restOf(id) + +d.d)); if (S.rest[id] === plan(id).rest) delete S.rest[id]; save(); sheetMset(+d.i); render(); return; }
    case 'ss': { const L = msetList(), id = L[sheetI].id, want = !ssOn(L, sheetI); if (want === goalSS(L, sheetI)) delete S.ss[id]; else S.ss[id] = want; repair(); save(); sheetMset(sheetI); render(); return; }
    case 'pref': P[d.k] = !P[d.k]; save(); if (sheetOpen) rerenderSheet(); else render(); return;
    case 'go': if (sheetOpen) closeSheet(); go(d.s); return;
    case 'tab': if (sheetOpen) closeSheet(); if (S.screen === d.s) { window.scrollTo({ top: 0, behavior: REDUCE ? 'auto' : 'smooth' }); return; } go(d.s); return;   // 11판 아래 메뉴
    case 'sport': if (SPORTS.includes(d.v)) P.sport = d.v; save(); render(true); return;
    case 'wod-type': if (WOD_TYPES.includes(d.v)) S.draft.wod.type = d.v; save(); render(); return;
    case 'wod-mv': { const w = S.draft.wod, x = tr('wodm.' + d.v), base = w.moves.replace(/\s+$/, ''); w.moves = ((base ? `${base}\n` : '') + x).slice(0, 600); save(); render(); return; }   // 13판: 화이트보드에 한 줄씩
    case 'wod-rx': S.draft.wod.rx = S.draft.wod.rx === d.v ? '' : d.v; save(); render(); return;
    case 'wod-rpe': { const v = +d.v; S.draft.wod.rpe = S.draft.wod.rpe === v ? null : v; save(); render(); return; }
    case 'cls-name': S.draft.cls.name = d.v; save(); render(); return;
    case 'cls-rpe': { const v = +d.v; S.draft.cls.rpe = S.draft.cls.rpe === v ? null : v; save(); render(); return; }
    case 'act-save': if (Date.now() - lastTap < 700) return; lastTap = Date.now(); saveAct(); return;   // 두 번 눌림 막기(빈 수업 기록이 두 번 남지 않게)
    case 'act-del': openSheet(tr('sport.delQ'), `<p class="sub">${t('sport.delS')}</p><div class="btns gap16" style="flex-direction:column;align-items:stretch;gap:8px"><button class="btn2 full" data-act="act-delgo" data-at="${esc(d.at)}">${t('sport.del')}</button><button class="tl" data-act="close">${t('ui.cancel')}</button></div>`, 'actdel'); return;
    case 'act-delgo': { const at = +d.at; S.acts = S.acts.filter((a) => a.at !== at); if (S.shareSel === 'a' + at) S.shareSel = null; closeSheet(); save(); render(); toast(tr('sport.deleted')); return; }
    case 'lap': sheetLap(+d.i); return;
    case 'lapsave': lapApply(); return;
    case 'lapclear': { const R = S.draft.race; if (R.t0 != null || R.acc) return; R.laps[lapI] = null; closeSheet(); save(); render(); return; }   // 재는 중·멈춘 구간이 있으면 지우지 않음
    case 'race-go': { const R = S.draft.race; if (R.laps.every(Boolean)) return; R.t0 = R.t0 || Date.now(); R.last = Date.now(); save(); render(); return; }
    case 'race-lap': {
      const R = S.draft.race, i = R.laps.findIndex((x) => x == null); if (R.t0 == null || i < 0) return;
      if (Date.now() - lastTap < 700) return; lastTap = Date.now();
      R.laps[i] = Math.max(1, Math.round((R.acc || 0) + (Date.now() - R.last) / 1000)); R.acc = 0; R.last = Date.now();
      if (R.laps.every(Boolean)) { R.t0 = null; R.last = null; toast(tr('race.allDone'), 'ok'); }   // 14.3판: 기록이 끝난 알림이라 체크
      haptic(); save(); render(); return;
    }
    case 'race-stop': { const R = S.draft.race; if (R.t0 != null) { R.acc = (R.acc || 0) + (Date.now() - R.last) / 1000; R.t0 = null; R.last = null; } save(); render(); return; }
    case 'race-clear': openSheet(tr('race.clearQ'), `<div class="btns" style="flex-direction:column;align-items:stretch;gap:8px"><button class="btn2 full" data-act="race-cleargo">${t('race.clear')}</button><button class="tl" data-act="close">${t('ui.cancel')}</button></div>`, 'raceclr'); return;
    case 'race-cleargo': S.draft.race = freshDraft().race; closeSheet(); save(); render(); return;
    case 'share-go': { const L = shareList(); if (!L.length) return; S.shareSel = d.k || L[L.length - 1].key; S.shareFrom = S.screen === 'records' ? 'records' : 'home'; if (wKey(S.shareSel)) shareReset(); go('share'); return; }
    case 'sh-pick': S.shareSel = d.k; if (wKey(d.k)) shareReset(); save(); render(); return;
    case 'sh-style': P.card = V11 ? (d.v === 'rcpt' ? 'rcpt' : 'ovl') : d.v === 'mag' ? 'mag' : 'sticker'; save(); render(); return;
    case 'shback': go(S.shareFrom || 'home'); return;
    case 'basisback': basisBack(); return;   // 근거 모음은 들어온 곳으로 돌아감(14판: 앱 원칙 → 근거, 운동 중 ⓘ → 운동 화면)
    case 'home': if (sheetOpen) closeSheet(); go('home'); return;
    case 'settings': go('settings'); return;
    case 'row': sheetRow(d.f); return;
    case 'hold': S.rows[d.f].hold = true; closeSheet(); save(); render(); toast(tr('toast.hold', { row: famName(d.f), step: stepWord(S.rows[d.f].step) })); return;
    case 'unhold': S.rows[d.f].hold = false; S.rows[d.f].defer = null; if (sheetOpen) closeSheet(); save(); render(); return;
    case 'topromote': if (sheetOpen) closeSheet(); for (const f of anyReady()) S.rows[f].defer = null; promoAnimated = false; go('promote'); return;
    case 'short': if (S.cur && !begunCur()) S.cur = null; S.shortPick = { day: today(), v: !isShort() }; if (sheetOpen) closeSheet(); save(); render(); return;
    case 'skip': if (S.cur && !begunCur()) S.cur = null; if (!S.skips.includes(today())) S.skips.push(today()); if (sheetOpen) closeSheet(); save(); render(); return;
    case 'hmore': sheetHome(); return;
    case 'endask': endAsk(); return;
    case 'tips': if (S.cur) { const id = curItem().id; tipsFor = tipsFor === id ? null : id; if (tipsFor) once.acc = '.tipsbtn ~ *'; render(); } return;   // 14.3판 accordion: 펼친 그 순간만 내용이 나타남
    case 'unskip': S.skips = S.skips.filter((x) => x !== today()); save(); render(); return;
    case 'ret': S.returnPick = { day: today(), steps: +d.v }; save(); render(); return;
    case 'again': if (sheetOpen) closeSheet(); S.againAt = S.done ? S.done.at : null; S.screen = 'home'; save(); render(true); return;   // 14.2판: 완료 카드 → 다음 추천 루틴(맨 위부터)
    case 'start': {
      // 10판: 운동 시작 = 첫 운동, 이어서 하기 = 하던 운동(끝났으면 아직 안 한 첫 운동)
      if (sheetOpen) closeSheet();
      ensureSession(); if (!begunCur()) S.cur.t0 = Date.now();   // 13판: 미리 만들어 둔 운동(머신 ↔ 프리웨이트)은 시작할 때부터 시간을 잼
      if ((V11 && !begunCur()) || itemDone(curItem())) { const k = S.cur.items.findIndex((x) => !itemDone(x)); if (k >= 0) S.cur.idx = k; }   // 1.1(12/1 대표님): 시작은 늘 1번(첫 미완료)부터
      tipsFor = null; S.cur.flash = null; S.screen = 'work'; save(); render(true); return;
    }
    case 'leave': if (sheetOpen) closeSheet(); tipsFor = null; go('home'); return;   // 10판: 뒤로 = 운동 목록(운동은 이어짐)
    case 'drop': closeSheet(); S.cur = null; S.undo = null; go('home'); toast(tr('leave.dropped')); return;
    case 'pose': sheetPose(curItem().id); return;
    case 'more': sheetMore(); return;
    case 'vids': vidPick = 0; sheetVideo(d.id); return;
    case 'vid': vidPick = +d.v; sheetVideo(vidId); return;
    case 'who': P.who = d.v; save(); sheetVideo(vidId); return;
    case 'figpause': figPause(); return;
    case 'mistake': { const id = d.id && MOVES[d.id] ? d.id : curItem().id, m = MOVES[id]; const cue2 = lookup(LANG, `mv.${id}.cue2`); openSheet(tr('mist.title', { m: nm(id) }), `${m.fig ? `<div class="mist1">${FIG.mistake(m.fig, t('fig.mistake', { m: nm(id) }))}<p class="t16 w6">${t(`mv.${id}.miss`)}</p></div>` : `<p class="t16 w6">${t(`mv.${id}.miss`)}</p>`}<p class="lab gap16">${t('mist.fix')}</p><p class="t16">${t(`mv.${id}.fix`)}</p>${cue2 ? `<p class="lab gap16">${t('mist.cue')}</p><p class="t16">${esc(cue2)}</p>` : ''}`); return; }
    case 'putdown': { const m = MOVES[d.id]; openSheet(tr('pd.title'), `${figBlock(m.lying ? 'putdown_bench' : 'putdown_stand', tr('pd.figLabel'), null)}<p class="t16 gap8">${t(m.lying ? 'pd.lyingLong' : 'pd.standLong')}</p>`); return; }
    case 'busy': {
      // 기구 바꾸기: 한 번 누르면 첫 대체 동작으로 바로 바꾸고, 되돌리기와 다른 동작을 남긴다
      const it = curItem(), base = it.from || it.id, ex = S.cur.items.map((x) => x.id);
      const alt = altsFor(base, it.step, ex)[0];
      // 1.1 QA(11/30 대표님 "기구 바꾸기를 누르면 묻지도 않고 바뀌면서 방금 한 세트가 사라짐"): 고르는 시트를 먼저 보여 줌(기록은 alt에서 지킴)
      if (V11 && alt) { sheetAlts(); return; }
      if (!alt) { openSheet(tr('work.busy'), `<p class="t16">${t('work.noAlt')}</p><div class="btns gap16">${noHaveBtn(it.id)}</div><button class="btn2 full gap16" data-act="go" data-s="settings">${t('work.equipGo')}</button>`); return; }
      S.cur.items[S.cur.idx] = makeItem(it.fam, it.step, alt, 0, base, keepO(it));
      S.cur.items[S.cur.idx].prev = it.prev || JSON.stringify(it); if (it.rowPrev) S.cur.items[S.cur.idx].rowPrev = it.rowPrev;   // 13판: 머신 ↔ 프리웨이트 뒤라도 되돌리면 처음으로
      S.cur.rest = null; S.cur.ask = null; save(); render(true); return;
    }
    case 'swapback': if (V11 && curItem().sets.some((s) => s.done)) return; if (restorePrev(S.cur.idx)) { save(); render(true); } return;   // 1.1 QA: 세트를 적은 뒤엔 되돌리지 않음   // 13판: 줄의 칸을 바꾼 머신 ↔ 프리웨이트도 함께 되돌림
    case 'alts': sheetAlts(); return;
    case 'alt': {
      const it = curItem(), base = it.from || it.id, dn = it.sets.filter((s) => s.done).length;
      if (V11 && dn && d.id !== it.id) {
        // 1.1 QA: 세트를 기록한 동작은 그대로 남기고(한 세트까지 = 끝난 동작), 고른 동작을 바로 뒤에 남은 세트 수만큼 이어 붙임
        // 독립 점검: 남긴 조각을 바로 뒤에 끼우면 하이브리드 슈퍼세트 짝(짝수 자리)이 어긋나서, 새 동작은 그 자리에·남긴 조각은 맨 뒤(끝난 동작 칸)로.
        // 자른 세트 수는 cut에 남겨 다음 무게 계산이 '계획한 세트를 다 채움'으로 보지 않게(planIt)
        const cut = it.sets.length; it.sets = it.sets.filter((s) => s.done); it.cut = cut; it.kept = true; delete it.pair; delete it.pairOf;
        const nit = makeItem(it.fam, it.step, d.id, 0, it.id, { aux: it.aux, sets: Math.max(1, cut - dn) });
        S.cur.items[S.cur.idx] = nit; S.cur.items.push(it); repair();
        S.cur.rest = null; S.cur.ask = null; closeSheet(); save(); render(true); toast(tr('alts.kept', { s: cnt(dn, 'sets'), m: nm(it.id) })); return;
      }
      if (d.id === base && it.prev) restorePrev(S.cur.idx);
      else { const prev = it.prev || JSON.stringify(it); S.cur.items[S.cur.idx] = makeItem(it.fam, it.step, d.id, 0, base, keepO(it)); S.cur.items[S.cur.idx].prev = prev; if (it.rowPrev) S.cur.items[S.cur.idx].rowPrev = it.rowPrev; }
      S.cur.rest = null; S.cur.ask = null; closeSheet(); save(); render(true); return;
    }
    case 'goto': {
      // 10판: 첫 화면 운동 줄을 누르면 그 운동으로 바로(운동이 없으면 시작)
      if (sheetOpen) closeSheet();
      ensureSession(); if (!begunCur()) S.cur.t0 = Date.now();
      if (S.cur.items[+d.i]) S.cur.idx = +d.i;
      tipsFor = null; S.cur.flash = null; S.screen = 'work'; save(); render(true); return;
    }
    case 'safe': curItem().safe = true; save(); render(true); return;
    case 'kg': case 'reps': if (Date.now() < holdSkip) return; if (applyStep(a, +d.d)) { once.bump = a === 'kg' ? 'kgV' : 'repV'; haptic(); save(); render(); } return;   // 14.3판 stepper: 누른 숫자가 살짝 튐 + 진동 한 번
    case 'kgtype': sheetKg(); return;
    case 'kgset': kgApply(); return;
    case 'setchk': case 'setdone': {
      if (Date.now() - lastTap < 700) return;   // 두 번 눌림 막기
      lastTap = Date.now();
      { const it0 = curItem(); once.chk = { it: it0, i: it0 && !it0.find ? it0.sets.findIndex((x) => !x.done) : -1 }; }   // 14.3판 success check: 방금 체크한 칸(슈퍼세트로 화면이 다른 동작으로 가도 엉뚱한 칸이 튀지 않게 동작도 같이)
      if (a === 'setchk') haptic();
      const r = setDone(); save(); render(r === 'next');
      if (S.cur && S.cur.prAsk) prAskFocus(); else if (r === 'last') focusEl('askCard');   // 10판: 중간 세트는 화면을 옮기지 않음(단추 자리가 바뀌어 같은 곳을 두 번 누르지 않게)
      if (prLast) { const c = prLast; prLast = null; prShow(c); }
      return;
    }
    case 'finddone': {
      if (Date.now() - lastTap < 700) return;
      lastTap = Date.now();
      const it = curItem(); snapshot({ k: 'find', id: it.id }); findDone(it, +d.v); S.cur.ask = null; save(); render(); return;
    }
    case 'undo': if (S.undo) { S.cur = JSON.parse(S.undo.cur); S.moves = JSON.parse(S.undo.moves); S.undo = null; prHide(); save(); render(true); toast(tr('toast.undone')); } return;
    case 'undoask': {
      if (Date.now() - lastTap < 700) return;   // 방금 체크한 손가락이 한 번 더 닿은 것
      const i = +d.i, n = tr('work.setN', { n: i + 1 });
      openSheet(tr('work.undoQ', { s: n }), `<p class="sub">${t('work.undoS')}</p><div class="btns gap16" style="flex-direction:column;align-items:stretch;gap:8px"><button class="btn2 full" data-act="undoset" data-k="work" data-i="${i}">${t('work.undoGo')}</button><button class="tl" data-act="close">${t('ui.cancel')}</button></div>`, 'undo');
      return;
    }
    case 'editset': sheetEdit(+d.i); return;
    case 'editsave': editApply(); return;
    case 'undoset': {
      if (sheetOpen) closeSheet();
      // 되돌리면 PR도 되돌아간다(PR은 끝낸 세트에서 그때그때 셈). 그 세트의 축하·'맞아요?'도 닫는다
      const it = curItem(), arr = d.k === 'find' ? it.finds : it.sets, s = arr[+d.i]; if (!s) return;
      s.done = false; s.rir = null; delete s.chk; S.cur.rest = null; S.cur.ask = null; S.cur.flash = null; S.undo = null;
      if (S.cur.prAsk && S.cur.prAsk.m === S.cur.idx && S.cur.prAsk.i === +d.i) S.cur.prAsk = null;
      prHide(); save(); render(); toast(tr('toast.undone')); return;
    }
    case 'prclose': prHide(); return;
    case 'prok': {
      // '맞아요?' → 맞아요: 그 세트를 PR에 넣고, PR이면 축하
      const q = S.cur && S.cur.prAsk; if (!q) return;
      const it = S.cur.items[q.m], s = it && it.sets[q.i]; S.cur.prAsk = null;
      let c = null;
      if (s && s.done) { s.chk = 'ok'; c = prFor(it, s); }
      save(); render();
      if (c && !c.first && (c.w || c.e)) prShow(c);
      return;
    }
    case 'prfix': {
      // '맞아요?' → 고칠게요: 그 세트를 끝내기 전으로 돌려 무게를 고치게 한다
      const q = S.cur && S.cur.prAsk; if (!q) return;
      const it = S.cur.items[q.m], s = it && it.sets[q.i]; S.cur.prAsk = null;
      if (s) { s.done = false; s.rir = null; delete s.chk; S.cur.idx = q.m; }
      S.cur.rest = null; S.cur.ask = null; S.cur.flash = null; S.cur.ssGo = null; S.undo = null;
      prHide(); save(); render(true); focusEl('curSet'); return;
    }
    case 'rir': { const it = S.cur && S.cur.items[+d.m]; if (!itemDone(it)) return; const s = it.sets[it.sets.length - 1]; s.rir = s.rir === +d.v ? null : +d.v; save(); render(); return; }   // 10판: 마지막 세트 여유 → 다음 무게(progress easy)
    case 'restd': if (S.cur && S.cur.rest) { S.cur.rest.end = Math.max(Date.now(), S.cur.rest.end + +d.d * 1000); S.cur.rest.total = Math.max(15, S.cur.rest.total + +d.d); S.cur.rest.buzzed = false; save(); render(); } return;
    case 'restoff': if (S.cur) { S.cur.rest = null; save(); render(); } return;
    case 'finish': if (sheetOpen) closeSheet(); finishSession(); return;
    case 'adclose': afterAd(); return;
    case 'seen': S.seen[d.f] = !S.seen[d.f]; save(); render(); return;
    case 'promote': {
      const f = d.f, nextName = cellName(f, S.rows[f].step + 1);
      promoteRow(f, today()); promoAnimated = false; save();
      toast(tr('toast.promoted', { row: famName(f), m: nextName }));
      S.screen = readyRows().length ? 'promote' : 'home'; render(true); return;
    }
    case 'pdefer': { const f = readyRows()[0]; if (f) S.rows[f].defer = today(); promoAnimated = false; S.screen = readyRows().length ? 'promote' : 'home'; save(); render(true); if (f) toast(tr('toast.defer')); return; }
    case 'phold': { const f = readyRows()[0]; if (f) S.rows[f].hold = true; promoAnimated = false; S.screen = readyRows().length ? 'promote' : 'home'; save(); render(true); if (f) toast(tr('toast.phold', { row: famName(f) })); return; }
    case 'routine': sheetRoutine(); return;
    case 'rt-del': { const R0 = rtSrc()[d.d]; if (R0.length > 1) { R0.splice(+d.i, 1); rtCommit(); } save(); sheetRoutine(); render(); return; }
    case 'rt-swap': sheetPick(d.d, +d.i); return;
    case 'rt-add': sheetPick(d.d, null); return;
    case 'rt-pick': { const R0 = rtSrc()[d.d]; if (d.i === '') R0.push(d.id); else R0[+d.i] = d.id; rtCommit(); save(); sheetRoutine(); render(); return; }
    case 'mchart': sheetMoveChart(d.id); return;
    case 'diet': go('body'); return;   // 11판: 하루 식단은 인바디·식단 탭
    case 'd-sex': S.body.sex = d.v; save(); render(); return;
    case 'd-goal': S.body.goal = d.v; save(); render(); return;
    case 'd-act': S.body.act = +d.v; save(); render(); return;
    case 'd-how': dietHow = !dietHow; { const out = document.getElementById('dietOut'); if (out) out.innerHTML = dietOut(); } if (dietHow) accIn('#dietHowBody'); refocus('d-how'); return;
    case 'noinb': noInbPick = !noInbOpen(); if (noInbOpen()) once.acc = '#noInbBody'; render(); refocus('noinb'); return;
    case 'd-clear': clearBody(); dietHow = false; render(); toast(tr('diet.cleared')); return;
    case 'chal': sheetChal(); return;
    case 'share': S.shareSel = 'w' + (S.done.at || 0); shareReset(); S.shareFrom = 'home'; go('share'); return;
    case 'sh-cam': case 'sh-album': { const inp = document.getElementById(a === 'sh-cam' ? 'shCam' : 'shAlbum'); if (inp) inp.click(); return; }
    case 'sh-clear': clearPhoto(); render(); return;
    case 'sh-lab': {
      // 운동 라벨 숨기기/다시 보이기. 1개는 꼭 남긴다
      shareReset();
      const all = shareItems().map((x) => x.id), hide = S.share.hide, i = hide.indexOf(d.id);
      if (i >= 0) hide.splice(i, 1);
      else { if (all.filter((id) => !hide.includes(id)).length <= 1) { toast(tr('share.keepOne')); return; } hide.push(d.id); }
      save(); render(); return;
    }
    case 'sh-pos': P.sharePos = d.v === 'up' ? 'up' : 'down'; save(); render(); return;
    case 'sh-send': shareOut('send'); return;
    case 'sh-save': shareOut('save'); return;
    case 'chal-start': chalStart(); save(); sheetChal(); render(); toast(tr('chal.started', { w: chalInfo().w })); return;
    case 'chal-again': { const c = chalInfo(); if (c && c.done) S.chalLog.push({ start: S.chal.start, end: c.doneWi, lv: S.chal.lv || 0 }); S.chalCard = false; chalStart(); save(); sheetChal(); render(); toast(tr('chal.started', { w: chalInfo().w })); return; }
    case 'chal-stop': { const c = chalInfo(); if (c && c.done) S.chalLog.push({ start: S.chal.start, end: c.doneWi, lv: S.chal.lv || 0 }); S.chal = null; S.chalCard = false; save(); closeSheet(); render(); toast(tr('chal.stopped')); return; }
    case 'nt-on': P.notify.on = !P.notify.on; save(); render(); scheduleNotify(); return;
    case 'nt-day': {
      const v = +d.v, ds = P.notify.days, i = ds.indexOf(v);
      const maxD = V11 ? S.prefs.perWeek : 3;   // 1.1 QA: 주 4일 이상도 다 고를 수 있게(고른 주 운동 일수까지)
      if (i >= 0) ds.splice(i, 1); else { if (ds.length >= maxD) { toast(tr('noti.max3', { n: maxD })); return; } ds.push(v); }
      save(); render(); scheduleNotify(); return;
    }
    case 'nt-time': P.notify.time = Math.max(5 * 60, Math.min(23 * 60 + 30, P.notify.time + +d.d)); save(); render(); scheduleNotify(); return;
    case 'bk-copy': {
      const ta = document.getElementById('bkOut');
      const done = () => toast(tr('bk.copied'), 'ok');
      try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(ta.value).then(done).catch(() => { ta.select(); try { document.execCommand('copy'); } catch (er) { /* 무시 */ } done(); }); return; } } catch (er) { /* 아래로 */ }
      ta.select(); try { document.execCommand('copy'); } catch (er) { /* 무시 */ } done(); return;
    }
    case 'bk-export': exportFile(); return;
    case 'bk-import': { const inp = document.getElementById('bkFile'); if (inp) inp.click(); return; }
    case 'bk-load': {
      importText = (document.getElementById('bkIn') || {}).value || '';
      const ns = readBackup(importText);
      if (!ns) { toast(tr('bk.bad')); render(); return; }
      openSheet(tr('bk.confirmT'), `<p class="t16">${t('bk.confirm', { n: ns.sessions.length })}</p><div class="btns gap16"><button class="btn2" data-act="bk-apply">${t('bk.apply')}</button><button class="tl" data-act="close">${t('ui.cancel')}</button></div>`);
      return;
    }
    case 'bk-apply': { const ns = readBackup(importText); closeSheet(); if (!ns) return; S = ns; importText = ''; applyPrefs(); save(); S.screen = 'home'; render(true); toast(tr('bk.loaded'), 'ok'); return; }
    case 'wipe': if (!S.wipeArm) { S.wipeArm = true; render(); setTimeout(() => { S.wipeArm = false; if (S.screen === 'settings') render(); }, 4000); return; } { const lang = P.lang; S = fresh(); S.prefs.lang = lang; } wipeAll(); applyPrefs(); render(true); toast(tr('set.wiped')); return;
    default:
  }
});

function basisBack() {
  if (S.screen === 'principles' && S.prnFromBasis) { S.screen = 'basis'; S.prnFromBasis = false; save(); render(true); return; }
  const back = TABS.includes(S.prevScreen) ? S.prevScreen : S.prevScreen === 'work' && S.cur ? 'work' : 'home';
  S.screen = back; save(); render(true);
}
/* 안드로이드 앱 틀(Capacitor)의 뒤로 가기 버튼 */
function handleBack() {
  if (sheetOpen) { closeSheet(); if (S.onb !== -1) render(); return true; }
  if (S.onb !== -1) return false;
  if (S.screen === 'work') { tipsFor = null; go('home'); return true; }   // 10판: 운동 화면 뒤로 = 운동 목록
  if (S.screen === 'ad') return true;
  if (['notify', 'paid', 'backup'].includes(S.screen)) { go('settings'); return true; }
  if (S.screen === 'basis' || S.screen === 'principles') { basisBack(); return true; }
  if (S.screen === 'share') { go(S.shareFrom || 'home'); return true; }
  if (S.screen !== 'home') { go('home'); return true; }
  return false;
}
try {
  const CapApp = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
  if (CapApp) CapApp.addListener('backButton', () => { if (!handleBack()) CapApp.exitApp(); });
} catch (e) { /* 앱 틀이 아님 */ }

/* ───────── 시계: 자세 그림 컷(1.1초), 쉬는 시간과 광고 초 세기와 되돌리기 줄(0.25초) ─────────
   7판: 자세 그림은 운동 설명에 꼭 필요해서 '움직임 줄이기'(prefers-reduced-motion)가 켜져 있어도 컷을 넘긴다. 컷이 한 장씩 바뀌는 방식(부드러운 움직임 없음).
   움직임이 싫으면 그림을 눌러 멈춘다(figPaused). */
setInterval(() => {
  if (figPaused || document.hidden) return;
  document.querySelectorAll('svg.fig[data-n]').forEach((svg) => {
    const n = +svg.dataset.n, f = (+svg.dataset.f + 1) % n;
    svg.dataset.f = f;
    svg.querySelectorAll('.fr').forEach((g, i) => g.classList.toggle('on', i === f));
    const box = svg.closest('.figbox'), cap = box && box.querySelector('.capnow');   // 덤벨 내려놓기 그림만 컷 이름이 있음
    if (cap) { try { const list = JSON.parse(cap.dataset.caps || '[]'); if (list[f]) cap.textContent = list[f]; } catch (e) { /* 컷 이름 없음 */ } }
  });
}, 1100);
setInterval(() => {
  if (S.screen === 'ad') {
    const btn = document.getElementById('adClose'); if (!btn) return;
    const left = Math.max(0, Math.ceil((S.adUntil - Date.now()) / 1000));
    btn.disabled = left > 0; btn.textContent = left > 0 ? tr('ad.wait', { n: left }) : tr('ui.close');
    return;
  }
  if (S.undo && S.undo.until <= Date.now()) { S.undo = null; document.querySelectorAll('.undo-t').forEach((x) => x.remove()); }
  const rT = document.getElementById('raceT'); if (rT && S.draft.race.t0 != null) rT.textContent = hms(raceLive());   // 11판 레이스 스톱워치
  const r = S.cur && S.cur.rest, el = document.getElementById('restT');
  if (!r || !el) return;
  const left = Math.max(0, Math.ceil((r.end - Date.now()) / 1000));
  el.textContent = mmss(left);
  const bar = document.getElementById('restB'); if (bar) bar.style.width = `${Math.round(100 * (1 - left / r.total))}%`;
  if (left === 0 && !r.buzzed) {
    r.buzzed = true;
    restBuzz(); restChime();
    const box = document.getElementById('restBox'); if (box) box.classList.add('over');
    const s = document.getElementById('restS'); if (s) s.textContent = tr('rest.over');
    save();
  }
}, 250);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && sheetOpen) closeSheet();
  if (e.key === 'Tab' && sheetOpen) {   // 14.3판(독립 점검): 시트(aria-modal)가 열려 있으면 Tab이 뒤 화면으로 나가지 않게
    const f = [...sheetEl.querySelectorAll('button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter((x) => !x.disabled && x.offsetParent !== null);
    if (f.length) { const i = f.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === -1 || i === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } }
  }
  if (e.key === 'Enter' && e.target && e.target.id === 'kgIn') { e.preventDefault(); kgApply(); }   // 키패드의 완료·엔터
  if (e.key === 'Enter' && e.target && (e.target.id === 'edKg' || e.target.id === 'edRep')) { e.preventDefault(); editApply(); }
});
document.addEventListener('input', (e) => {
  const el = e.target && e.target.closest && e.target.closest('[data-in]'); if (el) bodyInput(el);
  // 11판: 다른 종목 적는 칸(data-dr="wod.cap" 등)은 값만 남기고 화면은 다시 그리지 않는다(커서가 튀지 않게)
  const dr = e.target && e.target.closest && e.target.closest('[data-dr]');
  if (dr) { const [a, b] = dr.dataset.dr.split('.'); if (S.draft[a] && typeof S.draft[a][b] === 'string') { S.draft[a][b] = String(dr.value).slice(0, a === 'wod' && b === 'moves' ? 600 : 200); save(); } }   // 13판: 화이트보드는 600자
});
document.addEventListener('change', (e) => {
  const el = e.target; if (el && (el.id === 'shCam' || el.id === 'shAlbum')) { loadPhoto(el.files && el.files[0]); el.value = ''; }
  if (el && el.id === 'bkFile' && el.files && el.files[0]) { const f = el.files[0]; el.value = ''; f.text().then(importFile).catch(() => toast(tr('bk.importBad'))); }
});
sheetEl.addEventListener('click', (e) => { if (e.target === sheetEl) { closeSheet(); veilAt = performance.now(); veilXY = [e.clientX, e.clientY]; } });
if (window.matchMedia) { try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (S.prefs.theme === 'auto') render(); }); } catch (e) { /* 옛 브라우저 */ } }

applyPrefs();
render(true);
/* 14판: 앱이면 파일에서 읽어 더 새것이면 바꿔 그림. 파일이 아직 없으면(처음 옮김) 지금 기록을 복사해 쓰고 개수를 다시 읽어 확인 */
if (FILE) {
  FILE.load().then((raw) => {
    if (eraseLater === 'all') { eraseLater = ''; fileReady = true; return FILE.wipe(S); }   // 읽는 동안 '모두 지우기': 파일 쪽을 받지 않고 비움
    if (raw && raw._loadedCount < raw._fileCount) console.warn('기록 파일 개수가 모자라요', raw._loadedCount, raw._fileCount);
    if (raw && raw.v === 1 && (raw.savedAt || 0) > bootSavedAt) { S = normalize(raw); LANG = S.prefs.lang; applyPrefs(); render(true); fileReady = true; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* 웹 칸 없음 */ } return null; }
    if (!raw) return FILE.migrate(S).then((ok) => { if (!ok) { FILE = null; console.warn('파일로 옮기기 확인 실패: 웹 저장 칸으로 계속'); } fileReady = true; save(); });
    fileReady = true; save(); return null;   // 웹 칸이 더 새것: 그 사이 누른 것까지 파일에 씀
  }).then(() => { if (eraseLater === 'body') { eraseLater = ''; clearBody(); render(); } })   // 읽는 동안 '몸 정보 지우기': 받은 쪽에서도 지움
    .catch(() => { FILE = null; fileReady = true; const k = eraseLater; eraseLater = ''; if (k && FILE0 && (k === 'all' || storageOk)) FILE0.wipe(null); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && FILE && fileReady) FILE.flush(); });   // 앱을 내릴 때 바로 씀
} else if (S._newIds) save();   // 미리보기: 새로 붙인 기록 번호를 바로 남김
/* 13판: 시작 화면(풀 로고). 첫 화면을 그린 뒤 잠깐(문서를 연 뒤 0.65초까지) 두었다가 흐려지며 사라짐. 누르기는 막지 않음(pointer-events: none) */
(() => { const sp = document.getElementById('splash'); if (!sp) return; const go = () => { sp.classList.add('out'); setTimeout(() => sp.remove(), REDUCE ? 0 : 320); }; setTimeout(go, Math.max(0, 650 - (performance.now ? performance.now() : 0))); })();
/* 1.1 독립 점검: 미리보기 줄 맞춤을 웹 글꼴을 받은 뒤 한 번 더(받기 전 글꼴로 재면 받은 뒤 두 줄로 꺾일 수 있음) */
try { if (V11 && document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (S.onb !== -1) fitPeek(); }); } catch (e) { /* 옛 브라우저 */ }
window.__gym = { get state() { return S; }, importFile, exportState, setUnit, readyRows, render, resetTap() { lastTap = 0; }, tr, toast, readBackup, makeBackup, handleBack, LANGS, chalInfo, dietPlan, adAvail, todayItems, rmFor, ssOn, V11, setTheme(v) { S.prefs.theme = v; S.prefs.themePick = true; applyPrefs(); save(); render(); },
  weekInfo, shareList, actLine, hms, raceLive, badgeNums,   // 11판 시험용
  rowCount, cardNo, ounTitle,   // 14.2판 시험용: 단계 칸에서 운동한 날 수, 오운완 번호·제목
  today, liveNums,   // 1.1 QA 시험용: 오늘(날짜 넘기기 포함), 세트·횟수 한 곳
  makeItem, MOVES,   // 1.1 근육 색칠 시험용: 동작마다 운동 화면 열기
  plan, planInfo, get figPaused() { return figPaused; },   // 7판 시험용: 목표 계획, '이렇게 추천해요' 글, 그림 멈춤
  pr: { rows: () => prRows(), today: () => donePRs(), entries: (id) => prEntries(id), get shown() { return !prEl.hidden; }, hide: prHide, hold() { clearTimeout(prT); }, ms: PR_MS },   // 8판 시험용(hold: 사진·화면 점검 동안 띠를 붙잡아 둠)
  share: { model: () => shareModel(), info: () => shareInfo, key: () => shareKey, blob: cardBlob, items: shareItems, async drawn() { await paintShare(); return shareInfo; } } };   // 시험용
})();
