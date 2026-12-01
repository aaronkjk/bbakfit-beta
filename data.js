/* 운동 앱 최종본 자료: 동작, 움직임 4줄 단계표(머신 → 덤벨 → 바벨), 기구, 규칙과 근거 주소, 식단 추천의 음식 숫자, 가격.
   글자(이름, 신호, 실수, 규칙 설명)는 모두 i18n*.js에 네 언어로 있고, 여기에는 숫자와 연결만 둔다.
   3판(2026-11-18): 스미스 머신 동작 둘(smithsquat, smithbench)과 스미스 기구를 뺐다. 그림(figures.js)은 남아 있다.
   4판(2026-11-18): 헬스장 기구 35개를 부위별로(EQUIP_PARTS), 그 기구로 하는 동작 26개를 더함(대체·루틴 고치기용, 그림은 5판에서 그림),
   동작마다 근거 있는 '자세 바꾸기'(POSE), 가격은 광고 없애기 하나, 챌린지 단계(CHAL.LEVELS)와 보상. 스미스 머신은 기구 고르기 목록에만 있다.
   숫자 중 근거로 정한 것과 우리 판단으로 정한 것('샘플 규칙')은 RULES의 kind로 나누고, 화면의 '근거' 버튼이 보여 준다.
   보고서: reports/운동 앱 꾸준히 쓰게 만드는 법.md ('세 시안이 함께 깔고 가는 바닥' 16개, '시안 2' 표와 12주 구성표, 'Claude의 추천') */
(() => {
'use strict';

/* 동작. eq: machine(핀 한 칸) / db2(덤벨 두 개, 한 손 무게) / db1(덤벨 하나) / dbarm(한 팔씩, 한 손 무게) / bar(바벨) / body
   fam: 움직임 줄. 대체 운동은 같은 줄 안에서 / zone: 그 동작의 단계(0 머신, 1 덤벨, 2 바벨) / need: 헬스장에 있어야 하는 기구
   lo~hi: 반복 범위(상체와 프리웨이트 8~12, 하체 머신 10~15, 샘플 규칙) / start: 찾기 세트의 가벼운 첫 무게(샘플, 단위마다)
   rest: 쉬는 시간 초(샘플) / fig: 그림 / alt: 대체용 동작 / one: 한 관절만 쓰는 동작(펙덱·레그 익스텐션 같은 것, 목표별 반복·쉬기에서 '작은 근육' 쪽)
   vids: 맞추는 법 영상 [탭 키, 파일 앞부분](체스트 프레스만)
   7판(2026-11-22 대표님 "기구 맞추기 필요 없을 것 같음, 기구 사용법을 넣는 게 나을듯"): 칸 번호·'이 기구 핀 1칸'(setup)을 뺐다.
   대신 운동 화면 그림 아래 '사용법'(i18n mv.<동작>.use, 맞추기·준비 → 하기 → 주의)을 몸 기준 높이로 적었다. 첫 줄이 '맞추기'인 동작은 ADJ.
   eq에 smith는 3판에서 뺐다(대표님 2026-11-18 '빼기' 목록). */
const MOVES = {
  legpress: { eq: 'machine', fam: 'squat', zone: 0, part: 'legs', need: ['legpress'], lo: 10, hi: 15, start: { kg: 40, lb: 90 }, rest: 90, fig: 'legpress' },
  chest: { eq: 'machine', fam: 'push', zone: 0, part: 'chest', need: ['chest'], lo: 8, hi: 12, start: { kg: 20, lb: 40 }, rest: 90, fig: 'chestpress',
    vids: [['seat', 'chest-seat'], ['depth', 'chest-start']] },
  shoulder: { eq: 'machine', fam: 'push', zone: 0, part: 'shoulder', need: ['shoulder'], lo: 8, hi: 12, start: { kg: 15, lb: 30 }, rest: 90, fig: 'shoulderpress' },
  lat: { eq: 'machine', fam: 'pull', zone: 0, part: 'back', need: ['lat'], lo: 8, hi: 12, start: { kg: 25, lb: 50 }, rest: 90, fig: 'pulldown' },
  row: { eq: 'machine', fam: 'pull', zone: 0, part: 'back', need: ['row'], lo: 8, hi: 12, start: { kg: 25, lb: 50 }, rest: 90, fig: 'row_cable' },
  backext: { eq: 'body', fam: 'hinge', zone: 0, part: 'back', need: ['backext'], lo: 10, hi: 15, start: { kg: 0, lb: 0 }, rest: 90, fig: 'backext' },

  goblet: { eq: 'db1', fam: 'squat', zone: 1, part: 'legs', need: ['db'], lo: 8, hi: 12, start: { kg: 8, lb: 20 }, rest: 90, fig: 'squat_goblet' },
  dbrdl: { eq: 'db2', fam: 'hinge', zone: 1, part: 'legs', need: ['db'], lo: 8, hi: 12, start: { kg: 8, lb: 15 }, rest: 90, fig: 'rdl_db' },
  dbbench: { eq: 'db2', fam: 'push', zone: 1, part: 'chest', need: ['db', 'bench'], lo: 8, hi: 12, start: { kg: 8, lb: 15 }, rest: 90, fig: 'bench_db', lying: true },
  dbrow: { eq: 'dbarm', fam: 'pull', zone: 1, part: 'back', need: ['db', 'bench'], lo: 8, hi: 12, start: { kg: 10, lb: 20 }, rest: 90, fig: 'row_db' },
  ohp: { eq: 'db2', fam: 'push', zone: 2, part: 'shoulder', need: ['db'], lo: 8, hi: 12, start: { kg: 6, lb: 10 }, rest: 90, fig: 'ohp_db' },

  bbsquat: { eq: 'bar', fam: 'squat', zone: 2, part: 'legs', need: ['rack', 'bar'], lo: 8, hi: 12, start: { kg: 20, lb: 45 }, rest: 120, fig: 'squat_bar', safety: 'squat', solo: true },
  bbbench: { eq: 'bar', fam: 'push', zone: 2, part: 'chest', need: ['rack', 'bench', 'bar'], lo: 8, hi: 12, start: { kg: 20, lb: 45 }, rest: 120, fig: 'bench_bar', safety: 'bench', solo: true, lying: true },

  /* 대체용(기구가 없거나 누가 쓰는 중일 때) */
  bwsquat: { eq: 'body', fam: 'squat', zone: 0, part: 'legs', need: [], lo: 10, hi: 15, start: { kg: 0, lb: 0 }, rest: 60, fig: 'squat_body', alt: true },
  bridge: { eq: 'body', fam: 'hinge', zone: 0, part: 'legs', need: [], lo: 10, hi: 15, start: { kg: 0, lb: 0 }, rest: 60, fig: 'bridge', alt: true },
  pushup: { eq: 'body', fam: 'push', zone: 0, part: 'chest', need: [], lo: 8, hi: 12, start: { kg: 0, lb: 0 }, rest: 60, fig: 'pushup', alt: true },
  bbrdl: { eq: 'bar', fam: 'hinge', zone: 2, part: 'legs', need: ['bar'], lo: 8, hi: 12, start: { kg: 20, lb: 45 }, rest: 120, fig: 'rdl_bar', alt: true },

  /* 4판: 기구를 늘리며 더한 동작(대체와 루틴 고치기에 쓰고 단계표에는 없음). 5판에서 그림을 그려 fig가 모두 채워졌다(그림 키 = 동작 키).
     fam iso = 한 부위만 쓰는 보조 동작(같은 부위끼리 대체). eq assist = 보조 무게가 클수록 쉬움(inv: 다 채우면 보조를 한 칸 줄임) */
  inclinem: { eq: 'machine', fam: 'push', zone: 0, part: 'chest', need: ['inclinem'], lo: 8, hi: 12, start: { kg: 20, lb: 40 }, rest: 90, fig: 'inclinem' },
  declinem: { eq: 'machine', fam: 'push', zone: 0, part: 'chest', need: ['declinem'], lo: 8, hi: 12, start: { kg: 20, lb: 40 }, rest: 90, fig: 'declinem' },
  pecdeck: { eq: 'machine', fam: 'push', one: true, zone: 0, part: 'chest', need: ['pecdeck'], lo: 10, hi: 15, start: { kg: 15, lb: 30 }, rest: 60, fig: 'pecdeck', alt: true },
  cablefly: { eq: 'machine', fam: 'push', one: true, zone: 0, part: 'chest', need: ['cablecross'], lo: 10, hi: 15, start: { kg: 5, lb: 10 }, rest: 60, fig: 'cablefly', alt: true },
  inclinedb: { eq: 'db2', fam: 'push', zone: 1, part: 'chest', need: ['db', 'inclinebench'], lo: 8, hi: 12, start: { kg: 8, lb: 15 }, rest: 90, fig: 'inclinedb', lying: true },
  dips: { eq: 'body', fam: 'push', zone: 1, part: 'chest', need: ['dip'], lo: 6, hi: 12, start: { kg: 0, lb: 0 }, rest: 90, fig: 'dips', alt: true },
  assistpull: { eq: 'assist', fam: 'pull', zone: 0, part: 'back', need: ['assist'], lo: 6, hi: 10, start: { kg: 40, lb: 90 }, rest: 90, fig: 'assistpull', inv: true },
  tbar: { eq: 'machine', fam: 'pull', zone: 1, part: 'back', need: ['tbar'], lo: 8, hi: 12, start: { kg: 20, lb: 45 }, rest: 90, fig: 'tbar' },
  pulloverm: { eq: 'machine', fam: 'pull', one: true, zone: 0, part: 'back', need: ['pullover'], lo: 10, hi: 15, start: { kg: 15, lb: 30 }, rest: 60, fig: 'pulloverm', alt: true },
  hack: { eq: 'machine', fam: 'squat', zone: 0, part: 'legs', need: ['hack'], lo: 8, hi: 12, start: { kg: 20, lb: 45 }, rest: 90, fig: 'hack' },
  legext: { eq: 'machine', fam: 'squat', one: true, zone: 0, part: 'legs', need: ['legext'], lo: 10, hi: 15, start: { kg: 15, lb: 30 }, rest: 60, fig: 'legext', alt: true },
  hipthrust: { eq: 'machine', fam: 'hinge', zone: 0, part: 'legs', need: ['hipthrust'], lo: 8, hi: 12, start: { kg: 20, lb: 45 }, rest: 90, fig: 'hipthrust' },
  legcurls: { eq: 'machine', fam: 'hinge', one: true, zone: 0, part: 'legs', need: ['legcurls'], lo: 10, hi: 15, start: { kg: 15, lb: 30 }, rest: 60, fig: 'legcurls', alt: true },
  legcurll: { eq: 'machine', fam: 'hinge', one: true, zone: 0, part: 'legs', need: ['legcurll'], lo: 10, hi: 15, start: { kg: 15, lb: 30 }, rest: 60, fig: 'legcurll', alt: true },
  lateralm: { eq: 'machine', fam: 'iso', zone: 0, part: 'shoulder', need: ['lateralm'], lo: 10, hi: 15, start: { kg: 10, lb: 20 }, rest: 60, fig: 'lateralm' },
  reardelt: { eq: 'machine', fam: 'iso', zone: 0, part: 'shoulder', need: ['reardelt'], lo: 10, hi: 15, start: { kg: 10, lb: 20 }, rest: 60, fig: 'reardelt' },
  dblateral: { eq: 'db2', fam: 'iso', zone: 1, part: 'shoulder', need: ['db'], lo: 10, hi: 15, start: { kg: 4, lb: 8 }, rest: 60, fig: 'dblateral' },
  bicepm: { eq: 'machine', fam: 'iso', zone: 0, part: 'arms', need: ['bicepm'], lo: 10, hi: 15, start: { kg: 10, lb: 20 }, rest: 60, fig: 'bicepm' },
  dbcurl: { eq: 'db2', fam: 'iso', zone: 1, part: 'arms', need: ['db'], lo: 8, hi: 12, start: { kg: 6, lb: 12 }, rest: 60, fig: 'dbcurl' },
  tricepm: { eq: 'machine', fam: 'iso', zone: 0, part: 'arms', need: ['tricepm'], lo: 10, hi: 15, start: { kg: 10, lb: 20 }, rest: 60, fig: 'tricepm' },
  pushdown: { eq: 'machine', fam: 'iso', zone: 0, part: 'arms', need: ['cable'], lo: 10, hi: 15, start: { kg: 10, lb: 20 }, rest: 60, fig: 'pushdown' },
  abductor: { eq: 'machine', fam: 'iso', zone: 0, part: 'legs', need: ['abductor'], lo: 10, hi: 15, start: { kg: 20, lb: 40 }, rest: 60, fig: 'abductor' },
  adductor: { eq: 'machine', fam: 'iso', zone: 0, part: 'legs', need: ['adductor'], lo: 10, hi: 15, start: { kg: 20, lb: 40 }, rest: 60, fig: 'adductor' },
  calfm: { eq: 'machine', fam: 'iso', zone: 0, part: 'legs', need: ['calf'], lo: 10, hi: 15, start: { kg: 20, lb: 40 }, rest: 60, fig: 'calfm' },
  crunchm: { eq: 'machine', fam: 'iso', zone: 0, part: 'core', need: ['crunchm'], lo: 10, hi: 15, start: { kg: 10, lb: 20 }, rest: 60, fig: 'crunchm' },
  legraise: { eq: 'body', fam: 'iso', zone: 0, part: 'core', need: ['legraise'], lo: 8, hi: 15, start: { kg: 0, lb: 0 }, rest: 60, fig: 'legraise' }
};
const MOVE_ORDER = ['chest', 'inclinem', 'declinem', 'pecdeck', 'cablefly', 'dbbench', 'inclinedb', 'bbbench', 'pushup', 'dips',
  'lat', 'assistpull', 'row', 'tbar', 'dbrow', 'pulloverm', 'backext',
  'shoulder', 'ohp', 'lateralm', 'dblateral', 'reardelt',
  'legpress', 'hack', 'goblet', 'bbsquat', 'bwsquat', 'legext', 'dbrdl', 'bbrdl', 'hipthrust', 'bridge', 'legcurls', 'legcurll', 'abductor', 'adductor', 'calfm',
  'bicepm', 'dbcurl', 'tricepm', 'pushdown', 'crunchm', 'legraise'];
const PARTS = ['chest', 'back', 'shoulder', 'legs', 'arms', 'core'];
const FAMS = ['squat', 'push', 'pull', 'hinge'];
/* 사용법 첫 줄이 기구를 맞추는 문장인 동작(나머지는 '준비'). 시티드 로우·핵 스쿼트·티바 로우·힙 스러스트는 첫 줄이 자세 잡기라 '준비',
   백 익스텐션은 맨몸이지만 패드를 맞춘다 */
const ADJ = ['legpress', 'chest', 'shoulder', 'lat', 'backext', 'inclinem', 'declinem', 'pecdeck', 'cablefly', 'assistpull', 'pulloverm',
  'legext', 'legcurls', 'legcurll', 'lateralm', 'reardelt', 'bicepm', 'tricepm', 'pushdown', 'abductor', 'adductor', 'calfm', 'crunchm'];

/* 목표 넷(7판, 2026-11-22 대표님 "운동 목적을 고르게 해서 목적에 맞게 루틴을 추천"). 계산은 rules.js goalPlan().
   reps: 반복 [하한, 상한] — main 여러 관절 동작, one 한 관절 동작(작은 근육). null이면 동작마다(MOVES lo~hi, 6판까지 규칙). 맨몸 동작은 늘 동작마다
   rest: 쉬는 시간 초 — main, one(한 관절·맨몸), bar(바벨). null이면 동작마다(머신·덤벨 90, 바벨 120, 작은 근육·맨몸 대체 60)
   sets: [운동이 처음인 사람의 처음 2주, 그 뒤] / rir: 남기는 개수 [적게, 많이] / up: 상한을 need번 연속 채우면 pct% 올림 / find: 찾기 세트 반복
   근거(RULES c20~c23):
   - 근육 키우기 = 6판까지 규칙 그대로(쓰던 사람의 기본값). ACSM 2009: 6~12RM, 1~2분 쉬기, 여러 세트. Robinson 2024: 실패에 가까울수록 근육이 더 컸음, Refalo 2023: 실패까지 할 필요는 없었음 → 1~3개
   - 체지방 줄이기 = 근력 운동은 그대로, 쉬기만 짧게(대표님 지시 "근력운동 유지 + 쉬는 시간 짧게 정도로만"). Sardeli 2018: 식사를 줄일 때 근력 운동이 근육 감소를 막음,
     Lopez 2022: 근력 운동 양과 상관없이 몸 구성이 좋아짐. 60초는 임시(Singer 2024: 60초보다 길면 근육에 조금 유리, 90초 넘으면 차이 없음 → 시간을 아끼는 쪽을 고름)
   - 힘 키우기 = ACSM 2026: 무거운 무게(1RM 80% 이상)·2~3세트에서 힘이 더 늘었음, ACSM 2009: 무거운 무게는 3~5분 쉬기, Schoenfeld 2016: 3분이 1분보다 힘이 더 늘었음.
     4~6회 + 2~3개 남기기 ≈ 1RM의 80% 안팎(임시), Robinson 2024: 힘은 남긴 개수와 크게 상관없었음. 작은 근육은 8~12회·90초(임시)
   - 건강·체력(→ 11판 '하이브리드 체력'으로 바꿈, 2026-11-23 대표님 "근비대 / 체지방 감량 / 스트렝스 / 하이브리드 체력") = ACSM 2009 근지구력: 처음·중급은 가벼운 무게 10~15회,
     10~15회 세트는 1분 이하 쉬기(15~20회 넘는 세트는 1~2분). Garber 2011(ACSM): 주 2~3일 큰 근육마다 근력 운동. 2세트(달리기·WOD에 힘을 남기려고)·2~3개 남기기는 임시
   - 올리기 5%: ACSM 2009 '목표보다 1~2개 더 하면 2~10% 올림'의 가운데. 힘 키우기는 상한을 1번 채우면 바로(임시), 나머지는 2번 연속(CSCS 2-for-2) */
/* 13판(2026-11-24 대표님 "ACSM 2009 같은 구형 자료 대신 최신 메타분석으로"): 근거를 바꾸고 세트는 주간 세트로(rules.js setsFor).
   wk: 동작 줄(부위)당 주간 세트, cap: 한 번에 최대 세트. 주 1~2회 4세트, 3~4회 3세트, 5회 이상 2세트(근비대·감량·스트렝스), 하이브리드는 3·2세트.
   - 근비대: Schoenfeld 2017(주간 세트가 많을수록 근육이 더 큼, 10세트 이상 묶음), Baz-Valle 2022(경력 1년 이상 젊은 남성은 부위별 주 12~20세트가 적정),
     Schoenfeld 2021(6~30회 넓은 범위에서 근육이 큼). 반복은 동작마다(8~12, 하체 머신 10~15)로 그 범위 안
   - 스트렝스: Lopez 2021(힘은 무거운 무게에서 더 늘었음), NSCA Essentials 4판(6회 이하, 쉬기 2~5분). 처음 하는 사람은 자세를 익히려고 8~12회·쉬기 2분(임시 기준)
   - 하이브리드: Schoenfeld 2021(가벼운 무게로 많이 반복할수록 근지구력에 유리). 10~15회·쉬기 1분은 그대로
   - 빈도: Schoenfeld 2019(주간 양이 같으면 주 1회든 3회 이상이든 근육 증가가 비슷) → 주 몇 회든 주간 세트로 맞춤 */
const GOALS = {
  muscle: { reps: null, rest: null, wk: 10, cap: 4, rir: [1, 3], up: { need: 2, pct: 5 }, find: 10 },
  fat: { reps: null, rest: { main: 60, one: 60, bar: 90 }, wk: 10, cap: 4, rir: [1, 3], up: { need: 2, pct: 5 }, find: 10 },
  strength: { reps: { main: [4, 6], one: [8, 12] }, rest: { main: 180, one: 90, bar: 180 }, repsNovice: { main: [8, 12], one: [8, 12] }, restNovice: { main: 120, one: 90, bar: 120 },
    wk: 10, cap: 4, rir: [2, 3], up: { need: 1, pct: 5 }, find: 5 },
  hybrid: { reps: { main: [10, 15], one: [10, 15] }, rest: { main: 60, one: 60, bar: 60 }, wk: 6, cap: 3, rir: [2, 3], up: { need: 2, pct: 5 }, find: 12 }
};
const PER_WEEK = [1, 2, 3, 4, 5, 6, 7];   // 13판: 주 운동 횟수(12판까지 2~4)
/* 13판: 시작 기구(머신 위주·프리웨이트·혼합). 프리웨이트 = 덤벨(1년 이상이면 바벨 칸이 있는 줄은 바벨), 혼합 = 앉았다 일어나기·밀기는 프리웨이트, 당기기·엉덩이 접기는 머신 */
const STYLES = ['machine', 'free', 'mix'];
const MIX_FREE = ['squat', 'push'];
const GOAL_ORDER = ['muscle', 'fat', 'strength', 'hybrid'];
const GOAL_RULE = { muscle: 'c20', fat: 'c21', strength: 'c22', hybrid: 'c23' };
/* 11판: 목표마다 '연구 근거' 표시에 쓰는 짧은 출처(RULES c20~c23의 src 가운데 그 숫자·원리를 직접 말한 것: acsm09, sardeli, schoenfeld16).
   첫 화면 루틴 카드는 i18n badge.src.<목표>(긴 글), 처음 설정은 '근거 · ACSM 2009'(badge.cite) */
const GOAL_BADGE = { muscle: 'Schoenfeld 2017', fat: 'Sardeli 2018', strength: 'Lopez 2021', hybrid: 'Schoenfeld 2021' };   // 13판
/* 11판 하이브리드 종목(대표님 "웨이트 | WOD | F45 | 하이록스"): 상표(CrossFit·F45·HYROX·SkiErg)는 쓰지 않고 일반 이름으로.
   레이스 = 1km 달리기 8번 + 스테이션 8개를 번갈아(널리 쓰이는 하이브리드 레이스 구성). 거리·횟수는 표시용, 기록은 구간 시간 */
const SPORTS = ['weight', 'wod', 'class', 'race'];
const WOD_TYPES = ['fortime', 'amrap', 'emom', 'partner', 'custom'];   // 13판: 파트너(I Go You Go)·직접 입력 더함, 대표님 순서
const RACE = { run: 1000, runs: 8, stations: [['ski', '1km'], ['push', '50m'], ['pull', '50m'], ['burpee', '80m'], ['row', '1km'], ['carry', '200m'], ['lunge', '100m'], ['wall', '100']] };
/* 운동 경험 → 시작 칸(c24). ACSM 2009: 처음(경험 없음) / 중급(꾸준히 6개월쯤) / 상급(몇 년). 0 머신, 1 덤벨, 2 바벨(바벨 칸이 없는 줄은 덤벨) */
const EXPS = [0, 1, 2];

/* 헬스장 기구(처음 설정에서 없는 것을 뺌, 기본은 모두 있음) */
const EQUIP_PARTS = {
  chest: ['chest', 'inclinem', 'declinem', 'pecdeck', 'cablecross'],
  back: ['lat', 'row', 'assist', 'tbar', 'pullover', 'backext'],
  shoulder: ['shoulder', 'lateralm', 'reardelt'],
  legs: ['legpress', 'hack', 'legext', 'legcurls', 'legcurll', 'hipthrust', 'abductor', 'adductor', 'calf'],
  arms: ['bicepm', 'tricepm', 'dip'],
  core: ['crunchm', 'legraise'],
  free: ['db', 'bar', 'rack', 'bench', 'inclinebench', 'cable', 'smith']   // 스미스 머신은 목록에만(이 기구로 하는 동작은 넣지 않음, 대표님 4판 의견)
};
/* 14판(2026-11-24 회의 합의 5번): 35개 목록 대신 실제 동작이 쓰는 기구 묶음 7개만 켜고 끈다. 스미스 머신·철봉은 쓰는 동작이 없어 뺐다.
   묶음을 끄면 묶음 안 기구를 모두 '없음'(prefs.missing)에, 켜면 모두 '있음'으로. 운동 화면 [이 기구 없어요]는 기구 하나만 missing에 넣는다 */
const EQUIP_GROUPS = [
  { k: 'db', ids: ['db'] },
  { k: 'bar', ids: ['bar', 'rack'] },
  { k: 'bench', ids: ['bench', 'inclinebench'] },
  { k: 'cable', ids: ['cable', 'cablecross'] },
  { k: 'upper', ids: ['chest', 'inclinem', 'declinem', 'pecdeck', 'lat', 'row', 'assist', 'tbar', 'pullover', 'shoulder', 'lateralm', 'reardelt', 'bicepm', 'tricepm'] },
  { k: 'lower', ids: ['legpress', 'hack', 'legext', 'legcurls', 'legcurll', 'hipthrust', 'abductor', 'adductor', 'calf'] },
  { k: 'core', ids: ['backext', 'dip', 'legraise', 'crunchm'] }
];
const EQUIP = EQUIP_GROUPS.flatMap((g) => g.ids);
const EQUIP_RARE = ['declinem', 'pullover', 'tbar'];   // 13판까지 처음 값(사람이 끈 게 아님). 14판 처음 값은 '모두 있음', 13판 자료가 이 값 그대로면 '모두 있음'으로 이어받음

/* 14판 작은 근육 보조 동작(대표님 결정 6): 주 1~3일 0개, 4~5일 1개, 6~7일 2개. 2세트(임시 기준), 주간 세트 계산에서 뺌.
   칸 여섯 개를 차례로 돌아가며(한 번에 2개면 이웃한 두 칸이라 부위가 겹치지 않음): 옆 어깨 → 이두 → 코어 → 뒤 어깨 → 삼두 → 종아리.
   칸 안에서는 앞쪽(머신)부터, '프리웨이트'를 직접 고른 사람은 덤벨 동작이 있으면 덤벨. 기구가 없으면 그 칸은 건너뜀 */
const AUX = { sets: 2, n: (pw) => (pw >= 6 ? 2 : pw >= 4 ? 1 : 0),
  slots: [['lateralm', 'dblateral'], ['bicepm', 'dbcurl'], ['crunchm', 'legraise'], ['reardelt'], ['pushdown', 'tricepm'], ['calfm', 'abductor']] };

/* 14판 근거 카드 8장(대표님 확인 2026-11-24, 원고 apps/gym/final/EVIDENCE14.md). 글은 i18n ev.c<번호>, 출처 이름은 ev.src.<키>.
   g: 묶음(hyp 근비대 / str 스트렝스 / fat 체지방 감량·식단), src: [출처 키, 학술지, 주소] */
const EVIDENCE = [
  { n: 1, g: 'hyp', src: [['schoenfeld17v', 'Journal of Sports Sciences'], ['bazvalle', 'Journal of Human Kinetics']] },
  { n: 2, g: 'hyp', src: [['schoenfeld19', 'Journal of Sports Sciences']] },
  { n: 3, g: 'hyp', src: [['refalo', 'Sports Medicine'], ['robinson', 'Sports Medicine']] },
  { n: 4, g: 'str', src: [['lopez21', 'Medicine & Science in Sports & Exercise'], ['schoenfeld21', 'Sports']] },
  { n: 5, g: 'str', src: [['schoenfeld16', 'Journal of Strength and Conditioning Research'], ['nsca', 'Human Kinetics']] },
  { n: 6, g: 'fat', src: [['lopez', 'Medicine & Science in Sports & Exercise'], ['sardeli', 'Nutrients']] },
  { n: 7, g: 'fat', src: [['morton', 'British Journal of Sports Medicine'], ['issn', 'Journal of the International Society of Sports Nutrition']] },
  { n: 8, g: 'fat', src: [['mifflin', 'American Journal of Clinical Nutrition'], ['frankenfield', 'Journal of the American Dietetic Association'], ['jensen', 'Circulation', 'https://pubmed.ncbi.nlm.nih.gov/24222017/']] }
];
const EV_GROUPS = ['hyp', 'str', 'fat'];
/* 화면마다 이어 줄 근거 카드(배지·ⓘ). 목표 배지 숫자는 그 카드가 말하는 것만(README 메모 3): 근비대·감량 = 한 번에 세트·부위별 주간 세트(카드 1·2, 감량은 6·1),
   스트렝스 = 반복·휴식(카드 4·5), 하이브리드 = 반복·부위별 주간 세트(카드 4·2). EV_CITE는 배지 둘째 줄의 짧은 출처(언어 상관없음) */
const EV_GOAL = { muscle: [1, 2], fat: [6, 1], strength: [4, 5], hybrid: [4, 2] };
const EV_CITE = { muscle: 'Schoenfeld 2017·2019, Baz-Valle 2022', fat: 'Lopez 2022, Sardeli 2018, Schoenfeld 2017', strength: 'Lopez 2021, Schoenfeld 2016, NSCA', hybrid: 'Lopez 2021, Schoenfeld 2021·2019' };
const EV_SCREEN = { home: [1, 2, 3], onb: [1, 2], work: [3, 4, 5], done: [3], settings: [1, 2], body: [7, 8, 6], diet: [7, 8], promote: [3], mset: [5], records: [], chal: [], sport: [2] };
/* 앱 원칙 12줄(연구가 아니라 앱이 정한 규칙). 글은 i18n prn.<키> = [제목, 설명] */
const PRINCIPLES = ['sets', 'first2', 'up', 'md', 'dbbar', 'aux', 'week', 'time', 'local', 'tap', 'ads', 'noti'];

/* 자세 바꾸기(4판, c18): 자세를 바꾸면 더 쓰이는 근육. 연구 초록으로 확인한 것만. 글은 i18n pose.<키> = [바꾸는 것, 결과] */
const POSE = {
  legpress: [{ k: 'lp_wide', src: 'escamilla' }, { k: 'lp_toe', src: 'escamilla' }],
  goblet: [{ k: 'sq_wide', src: 'paoli' }, { k: 'sq_deep', src: 'kubo' }],
  bbsquat: [{ k: 'sq_wide', src: 'paoli' }, { k: 'sq_deep', src: 'kubo' }],
  bwsquat: [{ k: 'sq_wide', src: 'paoli' }, { k: 'sq_deep', src: 'kubo' }],
  bbbench: [{ k: 'bp_incline', src: 'ridao' }, { k: 'bp_grip', src: 'saeterbakken' }],
  dbbench: [{ k: 'bp_incline', src: 'ridao' }],
  lat: [{ k: 'lat_over', src: 'lusk' }, { k: 'lat_width', src: 'andersen' }]
};

/* 움직임 4줄 단계표. 줄마다 [머신, 덤벨, 바벨] 칸이 있고 칸마다 A날·B날 동작과 표에 보일 대표 동작(main).
   보고서 12주 구성표를 줄로 나눈 것: 숄더 프레스 머신은 덤벨 칸까지 B날에 남고 바벨 칸에서 오버헤드 프레스(덤벨부터)로,
   랫 풀다운은 끝까지 A날에 남는다. 당기기와 엉덩이 접기는 바벨 칸이 없다(보고서 과정에 바벨 로우·바벨 데드리프트가 없고,
   초보에게 첫 주 바닥 데드리프트를 권하지 않으며, 엉덩이 접기는 랙 구역에서도 덤벨 루마니안 데드리프트를 유지). */
const LADDER = [
  { fam: 'squat', steps: [{ A: 'legpress', B: 'legpress', main: 'legpress' }, { A: 'goblet', B: 'goblet', main: 'goblet' }, { A: 'bbsquat', B: 'bbsquat', main: 'bbsquat' }] },
  { fam: 'push', steps: [{ A: 'chest', B: 'shoulder', main: 'chest' }, { A: 'dbbench', B: 'shoulder', main: 'dbbench' }, { A: 'bbbench', B: 'ohp', main: 'bbbench' }] },
  { fam: 'pull', steps: [{ A: 'lat', B: 'row', main: 'row' }, { A: 'lat', B: 'dbrow', main: 'dbrow' }, null] },
  { fam: 'hinge', steps: [{ A: 'backext', B: 'backext', main: 'backext' }, { A: 'dbrdl', B: 'dbrdl', main: 'dbrdl' }, null] }
];
/* 한 칸 올라가는 조건(샘플 규칙). 줄마다 따로 센다.
   머신 → 덤벨: 그 줄을 네 번 이상 했고, 대표 머신 동작에서 모든 세트 상한을 한 번 이상 채웠을 때
   덤벨 → 바벨: 덤벨 칸에서 여섯 번 이상 했고, 대표 덤벨 동작에서 상한을 두 번 연속 채웠을 때(+ 올라가는 화면에서 흔한 실수 그림 확인) */
const UP = [{ n: 4, need: 'top1' }, { n: 6, need: 'top2' }];
const SETS = (week) => (week <= 2 ? 2 : 3);   // 1~2주는 동작당 2세트, 그 뒤 3세트(샘플 규칙)
const COURSE_DAYS = 84;                        // 12주(달력 기준, 샘플 규칙)
/* 가격(4판, 대표님 2026-11-18): 유료는 '광고 없애기' 하나, 6,900원 한 번 결제. 언어마다 그 나라 돈(ko 원, en 달러, ja 엔, zh 대만 달러).
   해외 값은 게임 '바다 패스' 6,900원의 구글 플레이 환산(미국 4.99달러, 일본 900엔)에 맞춤. 대만은 비슷한 값의 끝자리(임시). */
const PRICE = { noAds: { ko: 6900, en: 4.99, ja: 900, zh: 150, es: 4.99 } };   // 14판: 스페인어는 영어와 같은 달러(국가별 값은 플레이 콘솔이 정함)

/* 식단 추천(3판). 계산은 rules.js diet(), 근거는 RULES c14·c17.
   PAL: FAO/WHO/UNU 2001 '활동 수준(PAL)' 세 범위(1.40~1.69, 1.70~1.99, 2.00~2.40)의 가운데 값.
   GOAL: 살 빼기는 하루 500kcal 줄임(2013 AHA/ACC/TOS 비만 진료 지침), 하한은 여자 1,200·남자 1,500kcal(같은 지침의 처방 범위 아래 끝).
         근육 늘리기는 하루 1,500kJ(약 360kcal) 더함(Slater 2019의 1,500~2,000kJ 가운데 아래 끝).
   PROT: 몸무게 1kg당 g. 국제스포츠영양학회(ISSN 2017) 1.4~2.0g, Morton 2018 1.62g. 살 빼기는 범위 위 끝 2.0g. 단백질은 칼로리의 35%를 넘지 않게(미국 IOM AMDR 10~35%).
   FAT: 칼로리의 25%(IOM AMDR 20~35% 안). 탄수화물은 나머지. */
const DIET = {
  PAL: [1.55, 1.85, 2.2],
  GOAL: { gain: 360, lose: -500, keep: 0 },
  FLOOR: { m: 1500, f: 1200 },
  PROT: { gain: 1.6, keep: 1.6, lose: 2.0 },
  PROT_MAX: 0.35, FAT: 0.25,
  AGE: [19, 78], H: [130, 220], W: [35, 200], BMR: [800, 4000]   // 미플린-세인트 지오 식을 만든 사람들의 나이(19~78세), 키·몸무게는 입력 실수를 거르는 범위(임시)
};
/* 음식 100g당 단백질(g, p)과 한 개 무게(g, 0이면 g으로 보여 줌). 언어마다 그 나라 공식 성분표.
   ko: 국가표준식품성분표 10개정판(농촌진흥청, 공공데이터포털 '식품성분표(10개정판)-수정v1.csv'): 달걀, 생것(2059) 12.86 / 닭고기, 가슴, 생것(1648) 22.97 / 두부(565) 9.62 / 우유(2846) 3.09.
       그릭요거트는 이 표에 없어 미국 농무부 FoodData Central 170894(Greek, plain, nonfat) 10.2.
   ja: 日本食品標準成分表（八訂）増補2023年 'たんぱく質': 鶏卵 全卵 生(12004) 12.2 / 若どり むね 皮なし 生(11220) 23.3 / 木綿豆腐(04032) 7.0 / 普通牛乳(13003) 3.3 / まぐろ缶詰 水煮 ライト(10260) 16.0.
   en·zh: 미국 농무부 FoodData Central(SR Legacy): Egg, whole, raw(171287) 12.6, large 50g / Chicken breast, raw(171077) 22.5 / Greek yogurt, plain, nonfat(170894) 10.2, container 170g /
       Milk, whole(171265) 3.15, cup 244g / Tofu, firm, nigari(172448) 9.04 / Tuna, light, canned in water, drained(173709) 19.4, can 165g.
   한 개 무게 가운데 달걀 50g은 미국 농무부 large, 두부 1모·1丁 300g, 우유 1컵 200g, 그릭요거트 1개 100g, ツナ缶 70g은 흔한 포장 크기로 정한 임시 기준. */
const FOODS = {
  ko: [{ id: 'egg', p: 12.86, g: 50, src: 'kfct' }, { id: 'chicken', p: 22.97, g: 0, src: 'kfct' }, { id: 'tofu', p: 9.62, g: 300, src: 'kfct' }, { id: 'greek', p: 10.2, g: 100, src: 'usda' }, { id: 'milk', p: 3.09, g: 200, src: 'kfct' }],
  ja: [{ id: 'egg', p: 12.2, g: 50, src: 'mext' }, { id: 'chicken', p: 23.3, g: 0, src: 'mext' }, { id: 'tofu', p: 7.0, g: 300, src: 'mext' }, { id: 'milk', p: 3.3, g: 200, src: 'mext' }, { id: 'tuna', p: 16.0, g: 70, src: 'mext' }],
  en: [{ id: 'egg', p: 12.6, g: 50, src: 'usda' }, { id: 'chicken', p: 22.5, g: 0, src: 'usda' }, { id: 'greek', p: 10.2, g: 170, src: 'usda' }, { id: 'milk', p: 3.15, g: 244, src: 'usda' }, { id: 'tofu', p: 9.04, g: 0, src: 'usda' }, { id: 'tuna', p: 19.4, g: 165, src: 'usda' }]
};
FOODS.zh = FOODS.en;
FOODS.es = FOODS.en;   // 14판: 스페인어도 미국 농무부 표
const FOOD_SRC = { ko: ['kfct', 'usda'], ja: ['mext'], en: ['usda'], zh: ['usda'], es: ['usda'] };

/* 챌린지(3판 → 4판): 그 주에 min번 이상 운동한 주를 weeks번 채우면 끝. 빠진 주는 세지 않을 뿐 채운 주를 지우지 않는다.
   단계: 4주(주 2번) → 4주(주 3번) → 8주(주 2번), 마지막 단계는 되풀이. 성공하면 배지 + 완료 카드 + 광고 없는 7일 + 다음 단계 열림(임시 기준) */
const CHAL = { LEVELS: [{ weeks: 4, min: 2 }, { weeks: 4, min: 3 }, { weeks: 8, min: 2 }], ADFREE: 7 };

/* 자료 주소(보고서에 실린 것). 이름은 i18n.js의 src */
const SRC = {
  krebs: 'https://www.sciencedirect.com/org/science/article/pii/S2291522215000832',
  hevystrong: 'https://www.hevyapp.com/compare/strong/',
  boostcamp: 'https://boostcamp.app/workout-tracker',
  fitbod: 'https://appshunter.io/ios/app/1041517543/reviews/10',
  plotkin: 'https://pubmed.ncbi.nlm.nih.gov/36199287/',
  ptp: 'https://www.ptpioneer.com/personal-training/certifications/nsca-cscs/cscs-chapter-17/',
  stronglifts: 'https://support.stronglifts.com/article/22-increments',
  acsm: 'https://pubmed.ncbi.nlm.nih.gov/41843416/',
  acsmsum: 'https://clubsolutionsmagazine.com/2026/04/acsm-has-a-new-position-stand-for-resistance-training-heres-what-you-need-to-know/',
  kerr: 'https://pubmed.ncbi.nlm.nih.gov/20139328/',
  halperin: 'https://sportrxiv.org/index.php/server/preprint/view/67',
  oep: 'https://open-exam-prep.com/study-guides/cscs/exercise-technique/spotting-equipment-safety',
  hoffler: 'https://www.leibniz-ipn.de/en/research/publications/instructional-animation-versus-static-pictures-a-meta-analysis',
  chua: 'https://pure.psu.edu/en/publications/superiority-of-external-attentional-focus-for-motor-performance-a/',
  mckay: 'https://sportrxiv.org/index.php/server/preprint/download/304/826',
  haugen: 'https://doaj.org/article/a7282dba5e674176bde2a8239832d2f7',
  fmk: 'https://www.fmkorea.com/6455212187',
  silverman: 'https://udspace.udel.edu/bitstreams/7e3e3b64-8bf2-4527-ac93-94a160358165/download',
  lally: 'https://www.ucl.ac.uk/news/2009/aug/how-long-does-it-take-form-habit',
  milkman: 'https://www.nature.com/articles/s41586-021-04128-4',
  mybp: 'https://www.jmir.org/2026/1/e78218',
  notif: 'https://www.marketingprofs.com/charts/2018/33486/how-many-mobile-push-notifications-are-too-many',
  incruit: 'https://v.daum.net/v/xi28ZvloJI',
  admob: 'https://support.google.com/admob/answer/6201362',
  gymtimer: 'https://apptail.io/app/gym-timer-timer-for-rest-time-CZj/united-states',
  seoul: 'https://www.hankyung.com/article/202504163973Y',
  planfit38: 'https://screensdesign.com/apps/planfit-gym-fitness-planner/',
  buyalskaya: 'https://www.sciencedaily.com/releases/2023/04/230417155750.htm',
  kaushal: 'https://pubmed.ncbi.nlm.nih.gov/25851609/',
  daumguide: 'https://v.daum.net/v/f5D4LoYCRm',
  challengers: 'https://www.hankyung.com/article/2020081170331',
  harkin: 'https://eprints.whiterose.ac.uk/id/eprint/87431/',
  oepcscs: 'https://open-exam-prep.com/exams/cscs/exercise-technique/resistance-training-technique',
  ace: 'https://www.acefitness.org/education-and-resources/professional/prosource/january-2016/5767/ace-technique-series-romanian-deadlift',
  nscacpt: 'https://open-exam-prep.com/study-guides/nsca-cpt/resistance-technique/press-pull-technique',
  pelland: 'https://sportrxiv.org/index.php/server/preprint/view/537',
  ramos: 'https://pubmed.ncbi.nlm.nih.gov/38595233/',
  macrofactor: 'https://macrofactor.com/workouts/',
  revenuecat: 'https://www.revenuecat.com/state-of-subscription-apps',
  merritt: 'https://merrittclubs.com/blog-posts/properly-using-weight-machines',
  cybex: 'https://www.munsonhealthcare.org/media/file/MHF_Weight_Machine_Guide.pdf',
  hoist: 'https://www.hoistfitness.com/pages/hd-3400-leg-extension-leg-curl',
  replat: 'https://repfitness.com/blogs/training/how-to-do-a-lat-pulldown',
  ww: 'https://www.weightwatchers.com/us/blog/fitness/6-steps-setting-gym-machines',
  morton: 'https://pubmed.ncbi.nlm.nih.gov/28698222/',
  mifflin: 'https://pubmed.ncbi.nlm.nih.gov/2305711/',
  frankenfield: 'https://pubmed.ncbi.nlm.nih.gov/15883556/',
  fao: 'https://www.fao.org/4/y5686e/y5686e07.htm',
  issn: 'https://pubmed.ncbi.nlm.nih.gov/28642676/',
  cunningham: 'https://pubmed.ncbi.nlm.nih.gov/7435418/',
  jensen: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5819889/',   // 2013 AHA/ACC/TOS 비만 지침(Circulation, PMID 24222017) 본문
  slater: 'https://www.frontiersin.org/journals/nutrition/articles/10.3389/fnut.2019.00131/full',
  iom: 'https://nap.nationalacademies.org/catalog/10490',
  kfct: 'https://www.data.go.kr/data/15143721/fileData.do',
  usda: 'https://fdc.nal.usda.gov/',
  mext: 'https://www.mext.go.jp/a_menu/syokuhinseibun/mext_00001.html',
  escamilla: 'https://pubmed.ncbi.nlm.nih.gov/11528346/',
  paoli: 'https://pubmed.ncbi.nlm.nih.gov/19130646/',
  kubo: 'https://pubmed.ncbi.nlm.nih.gov/31230110/',
  ridao: 'https://pubmed.ncbi.nlm.nih.gov/33049982/',
  saeterbakken: 'https://pubmed.ncbi.nlm.nih.gov/34198674/',
  lusk: 'https://pubmed.ncbi.nlm.nih.gov/20543740/',
  andersen: 'https://pubmed.ncbi.nlm.nih.gov/24662157/',
  /* 7판: 목표별 추천(초록으로 확인, 2026-11-22) */
  acsm09: 'https://pubmed.ncbi.nlm.nih.gov/19204579/',
  garber: 'https://pubmed.ncbi.nlm.nih.gov/21694556/',
  schoenfeld16: 'https://pubmed.ncbi.nlm.nih.gov/26605807/',
  schoenfeld17: 'https://pubmed.ncbi.nlm.nih.gov/28834797/',
  singer: 'https://pubmed.ncbi.nlm.nih.gov/39205815/',
  refalo: 'https://pubmed.ncbi.nlm.nih.gov/36334240/',
  robinson: 'https://pubmed.ncbi.nlm.nih.gov/38970765/',
  lopez: 'https://pubmed.ncbi.nlm.nih.gov/35977113/',
  sardeli: 'https://pubmed.ncbi.nlm.nih.gov/29596307/',
  /* 8판: PR(추정 1RM). 초록·서지 확인 2026-11-23(검색으로 확인, PubMed 페이지는 이 작업 환경에서 열리지 않음) */
  reynolds: 'https://pubmed.ncbi.nlm.nih.gov/16937972/',
  mayhew08: 'https://pubmed.ncbi.nlm.nih.gov/18714230/',
  epley: 'https://en.wikipedia.org/wiki/One-repetition_maximum',
  /* 13판: 목표별 근거 최신화(대표님 2026-11-24). DOI·초록은 Crossref·PubMed로 확인 */
  schoenfeld17v: 'https://pubmed.ncbi.nlm.nih.gov/27433992/',   // 주간 세트와 근육(J Sports Sci 2017;35(11):1073-82)
  schoenfeld21: 'https://pubmed.ncbi.nlm.nih.gov/33671664/',    // 반복 범위 다시 보기(Sports 2021;9(2):32)
  bazvalle: 'https://pubmed.ncbi.nlm.nih.gov/35291645/',        // 주 12~20세트(J Hum Kinet 2022;81:199-210)
  lopez21: 'https://pubmed.ncbi.nlm.nih.gov/33433148/',         // 무게와 근육·힘(Med Sci Sports Exerc 2021;53(6):1206-16)
  schoenfeld19: 'https://pubmed.ncbi.nlm.nih.gov/30558493/',    // 주 몇 번(J Sports Sci 2019;37(11):1286-95)
  nsca: 'https://books.google.com/books?vid=ISBN9781492501626'   // NSCA Essentials of Strength Training and Conditioning 4판(2016)
};

/* 규칙. kind: ev(근거로 정함) / sample(우리 판단으로 정한 샘플 규칙) / mix(원리는 근거, 숫자는 샘플 규칙)
   no: 보고서 '바닥' 표 번호(앱만의 규칙은 'c'). 글은 i18n.js의 rules.<id> */
const RULES = [
  { id: 'r1', no: 1, kind: 'ev', src: ['krebs', 'hevystrong', 'boostcamp'] },
  { id: 'r2', no: 2, kind: 'sample', src: [] },   // 7판: 모든 장비 1kg(대표님 결정) → 8판: −/+ 0.5kg, 직접 입력 0.1kg(대표님 "100그램 단위"). 예전 '장비마다 한 칸' 자료(fitbod, macrofactor)는 이 규칙과 반대라 뺐다
  { id: 'r3', no: 3, kind: 'mix', src: ['acsm09', 'plotkin', 'ptp'] },
  { id: 'r4', no: 4, kind: 'mix', src: ['refalo', 'robinson', 'acsm', 'kerr'] },
  { id: 'r5', no: 5, kind: 'mix', src: ['halperin'] },
  { id: 'r6', no: 6, kind: 'ev', src: ['kerr', 'oep'] },
  { id: 'r7', no: 7, kind: 'ev', src: ['hoffler', 'chua', 'mckay', 'oepcscs', 'ace', 'nscacpt'] },
  { id: 'r8', no: 8, kind: 'mix', src: ['haugen', 'fmk'] },
  { id: 'r9', no: 9, kind: 'mix', src: ['silverman', 'lally', 'acsm'] },
  { id: 'r10', no: 10, kind: 'mix', src: ['milkman', 'stronglifts'] },
  { id: 'r11', no: 11, kind: 'mix', src: ['mybp', 'notif', 'incruit'] },
  { id: 'r12', no: 12, kind: 'ev', src: ['gymtimer', 'admob'] },
  { id: 'r13', no: 13, kind: 'ev', src: ['krebs', 'seoul'] },
  { id: 'r14', no: 14, kind: 'mix', src: ['planfit38'] },
  { id: 'r16', no: 16, kind: 'sample', src: [] },

  { id: 'c1', no: 'c', kind: 'mix', src: ['haugen', 'kerr', 'daumguide'] },
  { id: 'c2', no: 'c', kind: 'sample', src: [] },
  { id: 'c3', no: 'c', kind: 'ev', src: ['buyalskaya', 'kaushal', 'lally'] },
  { id: 'c4', no: 'c', kind: 'ev', src: ['haugen', 'acsm'] },
  { id: 'c6', no: 'c', kind: 'mix', src: ['halperin', 'kerr'] },
  { id: 'c7', no: 'c', kind: 'mix', src: ['ramos', 'pelland'] },
  { id: 'c8', no: 'c', kind: 'mix', src: ['challengers', 'harkin', 'lally'] },
  { id: 'c9', no: 'c', kind: 'mix', src: ['milkman', 'revenuecat'] },
  { id: 'c20', no: 'c', kind: 'mix', src: ['schoenfeld17v', 'bazvalle', 'schoenfeld21', 'robinson', 'refalo'] },   // 13판: ACSM 2009 → 주간 세트 메타분석
  { id: 'c21', no: 'c', kind: 'mix', src: ['sardeli', 'lopez', 'singer'] },
  { id: 'c22', no: 'c', kind: 'mix', src: ['lopez21', 'nsca', 'schoenfeld16', 'robinson'] },
  { id: 'c23', no: 'c', kind: 'mix', src: ['schoenfeld21'] },
  { id: 'c26', no: 'c', kind: 'mix', src: ['schoenfeld19', 'schoenfeld17v'] },   // 13판: 주 1~7회, 주간 세트로 나눔
  { id: 'c24', no: 'c', kind: 'sample', src: [] },   // 13판: 시작 기구는 직접 고름(머신 위주·프리웨이트·혼합)
  { id: 'c25', no: 'c', kind: 'mix', src: ['reynolds', 'mayhew08', 'epley'] },   // 8판: PR. 식(Epley)과 10회 이하는 자료, '맞아요?' 1.5배·첫 기록은 축하 안 함은 임시 기준
  { id: 'c12', no: 'c', kind: 'mix', src: ['cybex', 'ww', 'hoist', 'replat'] },   // 7판: 기구 사용법. merritt는 이번에도 열리지 않아 뺐다
  { id: 'c16', no: 'c', kind: 'mix', src: ['silverman', 'challengers', 'acsm'] },
  { id: 'c14', no: 'c', kind: 'mix', src: ['mifflin', 'frankenfield', 'fao', 'jensen', 'slater'] },
  { id: 'c17', no: 'c', kind: 'mix', src: ['issn', 'morton', 'iom', 'cunningham', 'kfct', 'usda', 'mext'] },   // 11판: 인바디 체지방량으로 기초대사량(Cunningham 1980: 500 + 22 × 제지방량)
  { id: 'c15', no: 'c', kind: 'sample', src: [] },
  { id: 'c18', no: 'c', kind: 'ev', src: ['escamilla', 'paoli', 'kubo', 'ridao', 'saeterbakken', 'lusk', 'andersen'] },
  { id: 'c19', no: 'c', kind: 'sample', src: [] }
];

/* '날짜 넘기기'로 기록을 채울 때 쓰는 가상의 힘(시안 확인용, kg 기준) */
/* 1.1 1RM 추천(2026-11-30 대표님, apps/gym/ROADMAP.md ③). 입력은 4종목(스쿼트·벤치·데드·밀프)만, 모르면 비워 둠.
   RM_MAP[동작] = [입력 종목, 비율, 종류]. rec = 같은 동작(바벨 스쿼트·바벨 벤치) → 계산값을 첫 세트 무게로 채움.
   ref = 비슷한 동작(덤벨·머신·루마니안) → 처음 하는 날 찾기 세트의 '참고용 시작 무게'(1세트 해 보고 조절).
   비율은 임시 기준(근거 없음, 우리 판단): 덤벨 두 개는 한 손 무게, 머신은 헬스장마다 도르래 비율이 달라 숫자를 단정하지 않음.
   바벨 데드리프트·바벨 밀리터리프레스(MOVES11)도 같은 동작이라 정밀 추천(rec). 루마니안·덤벨 프레스·머신은 참고값 */
/* 1.1 새 동작(2026-11-30 대표님 "1.1에 넣어"): 바벨 데드리프트·바벨 밀리터리프레스. 3대 + 밀프 1RM을 같은 동작으로 정밀 추천하려고.
   V11 스위치가 켜졌을 때만 app.js가 MOVES·MOVE_ORDER에 더함(1.0의 대체 동작·루틴 고치기 목록은 그대로).
   단계표(LADDER)에는 넣지 않음 — 처음 하는 사람에게 바닥 데드리프트를 권하지 않는 원칙(위 LADDER 설명) 그대로. 스트렝스 목표의 프리웨이트 칸과 '다른 동작'에서 나옴.
   반복·쉬기(2026-11-30 근거로 다시 정함): 동작마다 반복을 쓰는 목표(근비대·체지방 감량)에서 둘 다 6~10회, 쉬기 2:00.
   - ACSM 2009(acsm09, Med Sci Sports Exerc 41(3):687-708, 초록 확인): 근비대 '1~12RM, 6~12RM에 무게', 쉬기 1~2분 / 근력: 처음 8~12RM, 중급 이상 1~12RM(1~6RM에 무게), 쉬기 3~5분
   - NSCA Essentials 4판(nsca, 17장 — 교재 원문은 못 보고 수험 요약 둘로 확인): 근력 6회 이하·쉬기 2~5분, 근비대 6~12회
   - 그래서 데드리프트 5~8회(처음 안)의 5회는 근비대 범위 밖 → 6~10회. 6~12 안에서 위를 10으로 둔 건 무거운 바닥 동작은 높은 반복에서 자세가 먼저 무너져서(우리 판단, 근거 없음).
     밀리터리프레스 6~10회는 그대로(두 기준 안). 쉬기 2:30 → 2:00(다른 바벨 동작과 같게, ACSM 근비대 1~2분의 위 끝)
   - 스트렝스 목표는 동작 반복 대신 목표 반복(경력 6개월 이상 4~6회·쉬기 3분 = NSCA 6회 이하·ACSM 1~6RM, 처음 8~12회 = ACSM 처음), 하이브리드는 10~15회 */
const MOVES11 = {
  bbdl: { eq: 'bar', fam: 'hinge', zone: 2, part: 'legs', need: ['bar'], lo: 6, hi: 10, start: { kg: 40, lb: 95 }, rest: 120, fig: 'dl_bar', alt: true },
  bbohp: { eq: 'bar', fam: 'push', zone: 2, part: 'shoulder', need: ['rack', 'bar'], lo: 6, hi: 10, start: { kg: 20, lb: 45 }, rest: 120, fig: 'ohp_bar', alt: true }
};
/* 1.1(2026-12-01 대표님 '2D 근육 색칠'): 동작마다 주동근(primaryMuscles)·보조근(secondaryMuscles). 근육 열쇠는 figures.js MUSCLE 그림의 data-m과 같음
   chest 대흉근 · delt_front/side/rear 전면·측면·후면 삼각근 · lats 광배근 · traps 승모근 · biceps 이두 · triceps 삼두 · forearms 전완 · abs 복근
   quads 대퇴사두 · hams 햄스트링 · glutes 둔근 · calves 종아리 · erector 척추기립근 · adductors 내전근(내전근 머신 때문에 하나 더함)
   나눔은 흔한 해부·운동 교재 기준의 우리 정리(EMG 연구로 하나씩 확인한 값 아님). 1.0은 이 값을 읽지 않음(V11 화면만) */
const MUSCLE_MAP = {
  legpress: [['quads', 'glutes'], ['adductors', 'hams']], chest: [['chest'], ['delt_front', 'triceps']], shoulder: [['delt_front', 'delt_side'], ['triceps', 'traps']],
  lat: [['lats'], ['biceps', 'delt_rear', 'traps', 'forearms']], row: [['lats', 'traps'], ['delt_rear', 'biceps', 'forearms']], backext: [['erector'], ['glutes', 'hams']],
  goblet: [['quads', 'glutes'], ['adductors', 'abs', 'erector']], dbrdl: [['hams', 'glutes'], ['erector', 'forearms']], dbbench: [['chest'], ['delt_front', 'triceps']],
  dbrow: [['lats'], ['traps', 'delt_rear', 'biceps', 'forearms']], ohp: [['delt_front', 'delt_side'], ['triceps', 'traps', 'abs']], bbsquat: [['quads', 'glutes'], ['adductors', 'hams', 'erector']],
  bbbench: [['chest'], ['delt_front', 'triceps']], bwsquat: [['quads', 'glutes'], ['adductors', 'hams']], bridge: [['glutes'], ['hams', 'erector']],
  pushup: [['chest'], ['delt_front', 'triceps', 'abs']], bbrdl: [['hams', 'glutes'], ['erector', 'forearms', 'traps']], inclinem: [['chest', 'delt_front'], ['triceps']],
  declinem: [['chest'], ['triceps', 'delt_front']], pecdeck: [['chest'], ['delt_front']], cablefly: [['chest'], ['delt_front']], inclinedb: [['chest', 'delt_front'], ['triceps']],
  dips: [['chest', 'triceps'], ['delt_front']], assistpull: [['lats'], ['biceps', 'delt_rear', 'traps', 'forearms']], tbar: [['lats', 'traps'], ['delt_rear', 'biceps', 'erector']],
  pulloverm: [['lats'], ['chest', 'triceps']], hack: [['quads'], ['glutes', 'adductors']], legext: [['quads'], []], hipthrust: [['glutes'], ['hams', 'quads']],
  legcurls: [['hams'], ['calves']], legcurll: [['hams'], ['calves']], lateralm: [['delt_side'], ['traps', 'delt_front']], reardelt: [['delt_rear'], ['traps']],
  dblateral: [['delt_side'], ['traps', 'delt_front']], bicepm: [['biceps'], ['forearms']], dbcurl: [['biceps'], ['forearms']], tricepm: [['triceps'], []],
  pushdown: [['triceps'], ['forearms']], abductor: [['glutes'], []], adductor: [['adductors'], []], calfm: [['calves'], []], crunchm: [['abs'], []], legraise: [['abs'], ['quads']],
  bbdl: [['glutes', 'hams', 'erector', 'quads'], ['adductors', 'traps', 'forearms', 'lats']], bbohp: [['delt_front', 'delt_side'], ['triceps', 'traps', 'abs']]
};
for (const M of [MOVES, MOVES11]) for (const id of Object.keys(M)) { const mm = MUSCLE_MAP[id]; if (mm) { M[id].primaryMuscles = mm[0]; M[id].secondaryMuscles = mm[1]; } }
/* RepDB Standard(2026-11-18 빌드) 그림: webp = 투명 애니메이션, mp4 = 카드색 합성 영상, still = 시작/끝 정지컷 — Data: RepDB
   (apps/gym/REPDB.md · REPDB_APPLY_GUIDE.md, 2026-12-01 대표님 1안 확정: 투명 WebP + 정지컷. mp4는 번들에 없어서 빈 칸) */
const ART_IDS = ('legpress chest shoulder lat row backext goblet dbrdl dbbench dbrow ohp bbsquat bbbench bwsquat bridge pushup bbrdl '
  + 'inclinem declinem pecdeck cablefly inclinedb dips assistpull tbar pulloverm hack legext hipthrust legcurls legcurll lateralm reardelt '
  + 'dblateral bicepm dbcurl tricepm pushdown abductor adductor calfm crunchm legraise bbdl bbohp').split(' ');
const ART = { webp: new Set(ART_IDS), mp4: new Set(), still: new Set(ART_IDS) };   // 번들에 실제로 넣은 형식만
const RM_LIFTS = ['squat', 'bench', 'dl', 'ohp'];
const RM_MAP = {
  bbsquat: ['squat', 1, 'rec'], bbbench: ['bench', 1, 'rec'], bbdl: ['dl', 1, 'rec'], bbohp: ['ohp', 1, 'rec'],
  legpress: ['squat', 1.5, 'ref'], hack: ['squat', 0.8, 'ref'], goblet: ['squat', 0.3, 'ref'],
  chest: ['bench', 0.8, 'ref'], inclinem: ['bench', 0.7, 'ref'], declinem: ['bench', 0.85, 'ref'], dbbench: ['bench', 0.4, 'ref'], inclinedb: ['bench', 0.35, 'ref'],
  bbrdl: ['dl', 0.7, 'ref'], dbrdl: ['dl', 0.3, 'ref'], hipthrust: ['dl', 0.8, 'ref'],
  ohp: ['ohp', 0.4, 'ref'], shoulder: ['ohp', 0.8, 'ref']
};

const CAP = { bbdl: 55, bbohp: 22, legpress: 70, chest: 34, shoulder: 26, lat: 40, row: 40, goblet: 15, dbrdl: 13, dbbench: 13, dbrow: 15, ohp: 8, bbsquat: 38, bbbench: 32, bbrdl: 40 };
const GROW = { squat: 0.035, hinge: 0.03, push: 0.022, pull: 0.025 };

const G = { MOVES, MOVE_ORDER, FAMS, PARTS, ADJ, GOALS, PER_WEEK, STYLES, MIX_FREE, GOAL_ORDER, GOAL_RULE, GOAL_BADGE, SPORTS, WOD_TYPES, RACE, EXPS, EQUIP, EQUIP_PARTS, EQUIP_RARE, EQUIP_GROUPS, AUX, EVIDENCE, EV_GROUPS, EV_GOAL, EV_CITE, EV_SCREEN, PRINCIPLES, POSE, LADDER, UP, SETS, COURSE_DAYS, PRICE, DIET, FOODS, FOOD_SRC, CHAL, SRC, RULES, CAP, GROW, RM_LIFTS, RM_MAP, MOVES11, MUSCLE_MAP, ART };
if (typeof module === 'object' && module.exports) module.exports = G; else window.GYM = G;
})();
