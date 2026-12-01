/* 자세 그림: 옆모습 3~4컷을 1.1초 간격으로 되풀이하는 SVG 그림(Höffler·Leutner 2007: 순서가 있는 몸동작은 움직임이 보일 때 더 잘 배움).
   최종본에서 막대 인형을 '두께가 있는 단순한 사람'으로 올렸다.
   - 뼈 길이(L)는 모든 동작·모든 컷에서 같다. 자세는 엉덩이·발목·손 자리만 정하고 무릎·팔꿈치는 두 마디 길이로 계산한다(ik).
   - 몸통은 엉덩이에서 어깨까지의 등뼈 곡선 둘레에 두께(가슴, 허리, 엉덩이)를 붙인 모양. 팔다리는 끝이 가늘어지는 캡슐.
   - 옷: 윗옷(소매), 반바지, 신발, 머리카락을 색으로 나눠 관절과 방향이 보이게 한다. 먼 쪽 팔다리는 옅은 색.
   - 기구는 회색(틀), 중간 회색(패드), 어두운 금속(원판·손잡이·덤벨). 색은 모두 CSS 변수라 어두운 화면에서 같이 바뀐다.
   - 그림마다 그린 자리를 재서 viewBox를 꼭 맞게 정한다(빈 곳 줄이기). 그림 안에는 글자를 넣지 않는다(네 언어는 app.js가 붙임).
   - 5판: 4판에서 더한 동작 26개를 그렸다. 팔·다리를 옆으로 벌리는 7개는 같은 몸을 3차원 뼈대로 세워 앞·뒤·위에서 비춘다(아래 '앞모습·뒷모습·위에서 본 모습').
     흔한 실수 그림은 실수가 잘 보이는 쪽을 따로 고를 수 있다(MISTAKES[키].view, props). */
(() => {
'use strict';
const L = { torso: 52, neck: 7, headR: 10.5, thigh: 42, shin: 40, upper: 28, fore: 27, foot: 17 };
const R = { hip: 8.4, knee: 5.9, ankle: 3.9, sh: 5.6, elbow: 4.4, wrist: 3.4, hand: 4.7, neck: 4.1 };
/* 몸통 두께: [등뼈 위치 t(0 엉덩이 관절, 1 어깨 관절), 앞쪽, 뒤쪽] */
const TORSO = [[-0.16, 6.5, 8.5], [-0.04, 9.5, 12.2], [0.16, 9.6, 10.6], [0.36, 9.4, 8.6], [0.56, 11.2, 8.8], [0.74, 12.6, 9.6], [0.9, 10.6, 9.6], [1.04, 7.2, 8.4], [1.1, 3, 5]];
const SHORTS_T = 0.24;     // 반바지 허리선
const FLOOR = 188;
const RAD = Math.PI / 180;
const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const mul = (a, k) => [a[0] * k, a[1] * k];
const len = (a) => Math.hypot(a[0], a[1]);
const norm = (a) => { const l = len(a) || 1; return [a[0] / l, a[1] / l]; };
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const dirDeg = (d) => [Math.sin(d * RAD), -Math.cos(d * RAD)];      // 0 = 위, 90 = 오른쪽, 180 = 아래
const perp = (v) => [-v[1], v[0]];                                     // 화면에서 시계 방향 90도
const f1 = (n) => Math.round(n * 10) / 10;
const P = (p) => `${f1(p[0])} ${f1(p[1])}`;

/* 그린 자리 재기(viewBox용) */
let BB = null;
function track(p, r = 0) { if (!BB) return; BB[0] = Math.min(BB[0], p[0] - r); BB[1] = Math.min(BB[1], p[1] - r); BB[2] = Math.max(BB[2], p[0] + r); BB[3] = Math.max(BB[3], p[1] + r); }

/* 두 마디 IK: 뿌리에서 목표까지, 관절이 prefer 쪽으로 굽게 */
function ik(root, target, l1, l2, prefer) {
  const d0 = sub(target, root);
  const a = Math.atan2(d0[1], d0[0]);
  const d = Math.max(Math.abs(l1 - l2) + 0.5, Math.min(l1 + l2 - 0.01, len(d0)));
  const b = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
  const c1 = add(root, [l1 * Math.cos(a + b), l1 * Math.sin(a + b)]);
  const c2 = add(root, [l1 * Math.cos(a - b), l1 * Math.sin(a - b)]);
  const end = add(root, [d * Math.cos(a), d * Math.sin(a)]);
  const mid = mul(add(root, end), 0.5);
  const s = (c) => (c[0] - mid[0]) * prefer[0] + (c[1] - mid[1]) * prefer[1];
  return { joint: s(c1) >= s(c2) ? c1 : c2, end };
}

/* 자세 하나 → 관절 자리.
   p: hip, torso(도) 또는 shoulder, ankle, knee(굽는 쪽), wrist/wristT(어깨 기준 [앞, 아래])/wristD(어깨 기준 화면 좌표), elbow/elbowT,
      supine(바로 누움), curve(등 굽음, +는 둥글게), head(고개 각도), footDeg, far{ankle, knee, footDeg, wrist, elbow} */
function solve(p) {
  const hip = p.hip;
  let sh, td;
  if (p.shoulder) { td = norm(sub(p.shoulder, hip)); sh = add(hip, mul(td, L.torso)); } else { td = dirDeg(p.torso || 0); sh = add(hip, mul(td, L.torso)); }
  let front = perp(td);
  if (p.supine) front = mul(front, -1);
  const back = mul(front, -1);
  const tf = (v) => add(mul(front, v[0]), mul(td, -v[1]));            // [앞으로, 아래로] → 화면
  const leg = ik(hip, p.ankle, L.thigh, L.shin, p.knee || [1, 0]);
  let wrist = p.wrist;
  if (p.wristT) wrist = add(sh, tf(p.wristT));
  if (p.wristD) wrist = add(sh, p.wristD);
  const elbowPref = p.elbowT ? tf(p.elbowT) : (p.elbow || [0, 1]);
  const arm = wrist ? ik(sh, wrist, L.upper, L.fore, elbowPref) : null;
  // 고개: 등뼈 끝 방향에서 head도만큼 돌림(앞으로 숙임이 +)
  const ctl = add(mul(add(hip, sh), 0.5), mul(back, (p.curve || 0) * 2));
  const endTan = norm(sub(sh, ctl));
  const ha = Math.atan2(endTan[1], endTan[0]) + (p.supine ? -1 : 1) * (p.head || 0) * RAD;
  const hd = [Math.cos(ha), Math.sin(ha)];
  const neckTop = add(sh, mul(hd, L.neck + 4));
  const head = add(sh, mul(hd, L.neck + L.headR));
  const J = { hip, sh, td, front, back, ctl, hd, neckTop, head, supine: !!p.supine, knee: leg.joint, ankle: leg.end, footDeg: p.footDeg == null ? 90 : p.footDeg, footFlip: !!p.footFlip, curve: p.curve || 0 };
  if (arm) { J.elbow = arm.joint; J.wrist = arm.end; }
  if (p.far) {
    const F = p.far;
    if (F.ankle) { const fl = ik(hip, F.ankle, L.thigh, L.shin, F.knee || [1, 0]); J.fknee = fl.joint; J.fankle = fl.end; J.ffootDeg = F.footDeg == null ? 90 : F.footDeg; J.ffootFlip = !!F.footFlip; }
    if (F.wrist) { const fa = ik(sh, F.wrist, L.upper, L.fore, F.elbow || [0, 1]); J.felbow = fa.joint; J.fwrist = fa.end; }
  }
  return J;
}

/* ───── 모양 도구 ───── */
const C = {
  top: 'var(--fig-top)', bottom: 'var(--fig-bottom)', skin: 'var(--fig-skin)', far: 'var(--fig-far)', line: 'var(--fig-line)',
  eq: 'var(--eq)', pad: 'var(--eq-pad)', metal: 'var(--metal)', floor: 'var(--eq-floor)', warn: 'var(--warn)', ink: 'var(--ink)', bg: 'var(--bg)'
};
const OUT = 1.7;   // 겹친 부분을 나누는 바탕색 테두리
const pathEl = (d, fill, stroke = true) => `<path d="${d}" fill="${fill}"${stroke ? ` stroke="${C.line}" stroke-width="${OUT}" stroke-linejoin="round"` : ''}/>`;
/* 끝이 가늘어지는 캡슐 */
function capsuleD(a, b, ra, rb) {
  const d = norm(sub(b, a)), n = perp(d);
  track(a, ra); track(b, rb);
  const a1 = add(a, mul(n, ra)), b1 = add(b, mul(n, rb)), b2 = add(b, mul(n, -rb)), a2 = add(a, mul(n, -ra));
  return `M${P(a1)}L${P(b1)}A${f1(rb)} ${f1(rb)} 0 0 0 ${P(b2)}L${P(a2)}A${f1(ra)} ${f1(ra)} 0 0 0 ${P(a1)}Z`;
}
const capsule = (a, b, ra, rb, fill, stroke = true) => pathEl(capsuleD(a, b, ra, rb), fill, stroke);
const circle = (p, r, fill, stroke) => { track(p, r); return `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${f1(r)}" fill="${fill}"${stroke ? ` stroke="${stroke === true ? C.line : stroke}" stroke-width="${OUT}"` : ''}/>`; };
const ring = (p, r, w, color) => { track(p, r + w / 2); return `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${f1(r)}" fill="none" stroke="${color}" stroke-width="${w}"/>`; };
const line = (a, b, w, color, cap = 'round') => { track(a, w / 2); track(b, w / 2); return `<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" stroke="${color}" stroke-width="${w}" stroke-linecap="${cap}"/>`; };
const rect = (x, y, w, h, fill, rx = 0) => { track([x, y]); track([x + w, y + h]); return `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}"${rx ? ` rx="${rx}"` : ''} fill="${fill}"/>`; };
const poly = (pts, fill, stroke) => { pts.forEach((p) => track(p)); return `<path d="M${pts.map(P).join('L')}Z" fill="${fill}"${stroke ? ` stroke="${C.line}" stroke-width="${OUT}" stroke-linejoin="round"` : ''}/>`; };
/* 점들을 지나는 부드러운 닫힌 곡선(Catmull-Rom → 3차 곡선) */
function smoothClosed(pts) {
  const n = pts.length;
  let d = `M${P(pts[0])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const c1 = add(p1, mul(sub(p2, p0), 1 / 6)), c2 = sub(p2, mul(sub(p3, p1), 1 / 6));
    d += `C${P(c1)} ${P(c2)} ${P(p2)}`;
  }
  pts.forEach((p) => track(p));
  return d + 'Z';
}

/* 등뼈 곡선(엉덩이 → 어깨, curve가 있으면 휨). t가 0~1 밖이면 끝 방향으로 늘림 */
function spine(J, t) {
  const q = (u) => { const a = lerp(J.hip, J.ctl, u), b = lerp(J.ctl, J.sh, u); return lerp(a, b, u); };
  if (t < 0) { const tan = norm(sub(J.ctl, J.hip)); return add(J.hip, mul(tan, t * L.torso)); }
  if (t > 1) { const tan = norm(sub(J.sh, J.ctl)); return add(J.sh, mul(tan, (t - 1) * L.torso)); }
  return q(t);
}
function spineTan(J, t) { const a = spine(J, Math.max(-0.2, t - 0.02)), b = spine(J, Math.min(1.2, t + 0.02)); return norm(sub(b, a)); }
function torsoPts(J, t0, t1) {
  const rows = TORSO.filter(([t]) => t >= t0 - 1e-6 && t <= t1 + 1e-6);
  if (t0 > TORSO[0][0]) rows.unshift(interpRow(t0));
  if (t1 < TORSO[TORSO.length - 1][0]) rows.push(interpRow(t1));
  const fr = [], bk = [];
  for (const [t, f, b] of rows) {
    const p = spine(J, t), tan = spineTan(J, t);
    let fn = perp(tan); if (J.supine) fn = mul(fn, -1);
    fr.push(add(p, mul(fn, f))); bk.push(add(p, mul(fn, -b)));
  }
  return fr.concat(bk.reverse());
}
function interpRow(t) {
  for (let i = 0; i < TORSO.length - 1; i++) {
    const a = TORSO[i], b = TORSO[i + 1];
    if (t >= a[0] && t <= b[0]) { const k = (t - a[0]) / (b[0] - a[0]); return [t, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]; }
  }
  return TORSO[0];
}

/* 신발: 발목에서 발끝 방향(footDeg)으로. flip이면 발바닥이 반대쪽(누워서 발끝이 머리 반대쪽을 볼 때, 5판) */
function shoe(ankle, deg, fill, flip) {
  const fd = dirDeg(deg), sn = flip ? mul(perp(fd), -1) : perp(fd);
  const pts = [add(add(ankle, mul(fd, -3.6)), mul(sn, -2.6)), add(add(ankle, mul(fd, -5.4)), mul(sn, 3.2)), add(add(ankle, mul(fd, -4.4)), mul(sn, 7)),
    add(add(ankle, mul(fd, 14.6)), mul(sn, 7)), add(add(ankle, mul(fd, 15.6)), mul(sn, 4.4)), add(add(ankle, mul(fd, 9)), mul(sn, 1.4)), add(add(ankle, mul(fd, 3.4)), mul(sn, -2.8))];
  return pathEl(smoothClosed(pts), fill);
}
/* 머리: 얼굴은 몸 앞쪽. 코 한 점, 머리카락은 뒤통수와 정수리 */
function headShape(J) {
  const h = J.head, up = J.hd;
  let fw = perp(up); if (J.supine) fw = mul(fw, -1);
  let s = circle(h, L.headR, C.skin, true);
  const nose = [add(add(h, mul(fw, L.headR - 1.2)), mul(up, 1.2)), add(add(h, mul(fw, L.headR + 1.7)), mul(up, -1.6)), add(add(h, mul(fw, L.headR - 0.8)), mul(up, -2.8))];
  s += poly(nose, C.skin);
  // 머리카락: 이마 위에서 정수리를 지나 뒤통수까지
  const hair = [], rr = L.headR + 0.9;
  for (let a = -38; a <= 122; a += 10) { const k = a * RAD; hair.push(add(h, add(mul(up, Math.cos(k) * rr), mul(fw, -Math.sin(k) * rr)))); }
  hair.push(add(h, add(mul(up, -2.5), mul(fw, -3.5))), add(h, add(mul(up, 3.5), mul(fw, -1))), add(h, add(mul(up, 6.5), mul(fw, 4.5))));
  s += poly(hair, C.top);
  s += circle(add(add(h, mul(fw, 3.6)), mul(up, 2.2)), 1.25, C.top);   // 눈
  return s;
}

/* 사람 한 명(먼 쪽 팔다리 → 몸통 → 가까운 다리 → 머리 → [앞 기구] → 가까운 팔) */
function person(J, frontProps) {
  let s = '';
  // 먼 쪽
  if (J.fknee) s += capsule(J.hip, J.fknee, R.hip - 0.6, R.knee - 0.4, C.far) + capsule(J.fknee, J.fankle, R.knee - 0.4, R.ankle, C.far) + shoe(J.fankle, J.ffootDeg, C.far, J.ffootFlip);
  if (J.felbow) s += capsule(J.sh, J.felbow, R.sh - 0.6, R.elbow - 0.4, C.far) + capsule(J.felbow, J.fwrist, R.elbow - 0.4, R.wrist, C.far) + circle(J.fwrist, R.hand - 0.4, C.far, true);
  // 목(몸통과 머리 뒤)
  s += capsule(spine(J, 0.9), J.neckTop, R.neck + 0.6, R.neck, C.skin, false);
  // 몸통(윗옷)
  s += pathEl(smoothClosed(torsoPts(J, TORSO[0][0], TORSO[TORSO.length - 1][0])), C.top);
  // 가까운 다리(맨살) + 신발
  s += capsule(J.hip, J.knee, R.hip, R.knee, C.skin) + capsule(J.knee, J.ankle, R.knee, R.ankle, C.skin) + shoe(J.ankle, J.footDeg, C.top, J.footFlip);
  // 반바지: 허벅지 위쪽과 골반
  s += capsule(J.hip, lerp(J.hip, J.knee, 0.5), R.hip + 0.6, R.hip - 1.2, C.bottom);
  s += pathEl(smoothClosed(torsoPts(J, TORSO[0][0], SHORTS_T)), C.bottom, false);
  s += headShape(J);
  s += frontProps || '';
  // 가까운 팔: 위팔(맨살) → 소매 → 아래팔 → 주먹
  if (J.elbow) {
    s += capsule(J.sh, J.elbow, R.sh, R.elbow, C.skin) + capsule(J.elbow, J.wrist, R.elbow, R.wrist, C.skin) + circle(J.wrist, R.hand, C.skin, true);
    s += capsule(J.sh, lerp(J.sh, J.elbow, 0.42), R.sh + 1.2, R.sh - 0.2, C.top);
  }
  return s;
}

/* ───── 기구 ───── */
const EQ = {
  floor: () => `<line x1="-200" y1="${FLOOR + 1}" x2="440" y2="${FLOOR + 1}" stroke="${C.floor}" stroke-width="2"/>`,
  /* 덤벨 끝 모양(손에 들면 몸 옆으로 뻗어서 옆모습에서는 육각 머리가 보임) */
  dbEnd: (p, r = 7.5) => {
    const pts = []; for (let i = 0; i < 6; i++) { const a = (i * 60 + 30) * RAD; pts.push(add(p, [Math.cos(a) * r, Math.sin(a) * r])); }
    return poly(pts, C.metal) + circle(p, r * 0.36, C.bg);
  },
  /* 5판 그림용: 바탕색 테두리를 두른 덤벨 끝(어두운 반바지·윗옷 앞에서도 보이게) */
  dbEndO: (p, r = 7.5) => {
    const pts = []; for (let i = 0; i < 6; i++) { const a = (i * 60 + 30) * RAD; pts.push(add(p, [Math.cos(a) * r, Math.sin(a) * r])); }
    return poly(pts, C.metal, true) + circle(p, r * 0.36, C.bg);
  },
  /* 덤벨 옆모습: 손잡이와 머리 둘. dir은 손잡이 방향 */
  dbSide: (c, dir, size = 1) => {
    const d = norm(dir), n = perp(d), h = 8 * size, hw = 4.6 * size, hh = 7.4 * size;
    let s = line(add(c, mul(d, -h)), add(c, mul(d, h)), 3.4, C.metal, 'butt');
    for (const k of [-1, 1]) {
      const m = add(c, mul(d, k * (h + hw)));
      s += poly([add(add(m, mul(d, -hw)), mul(n, -hh)), add(add(m, mul(d, hw)), mul(n, -hh)), add(add(m, mul(d, hw)), mul(n, hh)), add(add(m, mul(d, -hw)), mul(n, hh))], C.metal);
    }
    return s;
  },
  /* 바벨 끝 모양: 원판(고리로 그려 몸이 가리지 않게) + 봉 끝 */
  barEnd: (p, r = 15) => ring(p, r - 2.2, 4.4, C.metal) + ring(p, r * 0.48, 1.6, C.metal) + circle(p, 3.6, C.metal),
  bench: (x1, x2, top) => line([x1 + 14, top + 8], [x1 + 14, FLOOR], 4.5, C.eq, 'butt') + line([x2 - 14, top + 8], [x2 - 14, FLOOR], 4.5, C.eq, 'butt')
    + line([x1 + 4, FLOOR - 1.5], [x1 + 24, FLOOR - 1.5], 4, C.eq) + line([x2 - 24, FLOOR - 1.5], [x2 - 4, FLOOR - 1.5], 4, C.eq)
    + line([x1 + 14, top + 11], [x2 - 14, top + 11], 3.5, C.eq) + rect(x1, top, x2 - x1, 9, C.pad, 3),
  seat: (x, y, w, h = 9) => rect(x, y, w, h, C.pad, 3) + line([x + w / 2, y + h], [x + w / 2, FLOOR], 5, C.eq, 'butt') + line([x + w / 2 - 16, FLOOR - 1.5], [x + w / 2 + 16, FLOOR - 1.5], 4, C.eq),
  pad: (a, b, r = 4.6) => capsule(a, b, r, r, C.pad, false),
  /* 무게 판 묶음(머신): 틀, 판, 핀 */
  stack: (x, y, w, h) => {
    let s = line([x, y], [x, y + h], 3, C.eq, 'butt') + line([x + w, y], [x + w, y + h], 3, C.eq, 'butt') + line([x - 2, y], [x + w + 2, y], 4, C.eq) + line([x - 4, y + h], [x + w + 4, y + h], 4, C.eq);
    const top = y + h * 0.42;
    for (let yy = y + h - 9; yy > top; yy -= 7) s += rect(x + 4, yy, w - 8, 5.2, C.pad, 1);
    s += line([x + w / 2, y + 4], [x + w / 2, top + 2], 1.6, C.eq);
    s += circle([x + w + 3, y + h - 30], 2.2, C.metal);      // 핀
    return s;
  },
  post: (a, b, w = 5) => line(a, b, w, C.eq, 'butt'),
  pulley: (p, r = 4.5) => circle(p, r, C.eq) + circle(p, 1.6, C.bg),
  cable: (a, b) => line(a, b, 1.4, C.metal),
  grip: (p, dir = [0, 1], l = 6) => line(add(p, mul(norm(dir), -l)), add(p, mul(norm(dir), l)), 4.2, C.metal),
  safety: (x1, x2, y) => line([x1, y], [x2, y], 5.5, C.metal),
  mark: (p, r) => { track(p, r + 2); return `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}" fill="none" stroke="${C.warn}" stroke-width="2.6" stroke-dasharray="5 4"/>`; },
  mat: (x1, x2) => rect(x1, FLOOR - 3, x2 - x1, 3, C.pad, 1.5)
};

/* ───── 자세 모음. frames: 컷, props(J, i): [사람 뒤, 사람 앞(가까운 팔 뒤)] ───── */
const STAND = { hip: [117, 100], ankle: [121, 181] };
const squatFrames = (extra) => [
  Object.assign({ hip: [117, 100], torso: 3, ankle: [121, 181] }, extra),
  Object.assign({ hip: [101, 128], torso: 23, ankle: [121, 181] }, extra),
  Object.assign({ hip: [93, 147], torso: 35, ankle: [121, 181] }, extra),
  Object.assign({ hip: [101, 128], torso: 23, ankle: [121, 181] }, extra)
];
const barOnBack = (J) => add(add(J.sh, mul(J.back, 9.5)), mul(J.td, -3));
const rdlFrames = (o) => [
  Object.assign({ hip: [110, 102], torso: 3, ankle: [115, 181], wrist: [120, 125], elbow: [1, 0], head: 0 }, o),
  Object.assign({ hip: [100, 104], torso: 40, ankle: [115, 181], wrist: [133, 136], elbow: [1, 0], head: -12 }, o),
  Object.assign({ hip: [89, 107], torso: 74, ankle: [115, 181], wrist: [138, 158], elbow: [1, 0], head: -28 }, o),
  Object.assign({ hip: [100, 104], torso: 40, ankle: [115, 181], wrist: [133, 136], elbow: [1, 0], head: -12 }, o)
];
const BENCH_TOP = 150;
const benchBase = { hip: [78, 140], torso: 90, supine: true, ankle: [44, 181], knee: [0.3, -1], footDeg: 90, elbow: [-0.4, 1] };
const benchFrames = [[124, 82], [124, 102], [121, 124], [124, 102]].map((w) => Object.assign({}, benchBase, { wrist: w }));
const LP = { hip: [86, 140], u: [Math.cos(-38 * RAD), Math.sin(-38 * RAD)] };
const lpFrame = (d) => ({ hip: LP.hip, torso: -56, ankle: add(LP.hip, mul(LP.u, d)), knee: [-0.4, -1], footDeg: -38, wrist: [104, 146], elbow: [0, 1], head: 22 });
const seated = (o) => Object.assign({ hip: [90, 131], torso: -7, ankle: [127, 181], knee: [1, -1], head: 4 }, o);

/* 머신들 */
function chestMachine(J) {
  const pivot = [104, -2];
  const back = [EQ.post([40, 186], [40, -10], 6), EQ.stack(8, 22, 26, 164), EQ.post([40, -8], [112, -8], 6), EQ.post([18, 188], [150, 188], 5),
    EQ.seat(70, 141, 46), EQ.pad([72, 137], [64, 74], 5.2), circle(pivot, 5, C.eq) + circle(pivot, 2, C.bg)].join('');
  const arm = line(pivot, add(J.wrist, [-2, -5]), 5.5, C.metal) + EQ.grip(J.wrist, [0, 1], 6);
  return [back, arm];
}
const POSES = {
  squat_goblet: {
    frames: squatFrames({ wristT: [15, 22], elbowT: [0.4, 1], head: 4 }),
    props: (J) => [EQ.floor(), EQ.dbSide(add(J.wrist, mul(J.front, 3.5)), J.td, 0.9)]
  },
  squat_body: {
    frames: squatFrames({ wristD: [54, 4], elbow: [0, 1], head: 4 }),
    props: () => [EQ.floor(), '']
  },
  squat_bar: {
    frames: squatFrames({ barArms: true, head: 8 }),
    props: (J) => [EQ.floor(), EQ.barEnd(barOnBack(J), 17)]
  },
  squat_smith: {
    frames: squatFrames({ barArms: true, head: 8 }),
    props: (J) => [EQ.floor() + EQ.post([106, -16], [106, FLOOR], 4.5) + EQ.post([90, FLOOR - 1.5], [122, FLOOR - 1.5], 4) + EQ.post([96, -16], [116, -16], 4),
      EQ.barEnd(barOnBack(J), 13) + line(add(barOnBack(J), [-6, 0]), add(barOnBack(J), [6, 0]), 3, C.eq)]
  },
  legpress: {
    frames: [78, 62, 47, 62].map(lpFrame),
    props: (J) => {
      const u = LP.u, n = perp(u);                                     // u: 발판이 움직이는 방향, n: 발판과 나란한 방향(아래 오른쪽)
      const sole = add(J.ankle, mul(u, 7.4));
      const at = (k, m) => add(add(LP.hip, mul(u, k)), mul(n, m));
      const railA = at(34, 24), railB = at(124, 24);
      const back = EQ.floor() + EQ.post([40, 187], [railB[0] + 6, 187], 5) + line(railA, railB, 6.5, C.eq)
        + EQ.post(railB, [railB[0], 187], 5) + EQ.post(lerp(railA, railB, 0.25), [lerp(railA, railB, 0.25)[0], 187], 5)
        + EQ.pad([64, 149], [112, 149], 5.6) + EQ.post([88, 154], [88, 187], 5) + EQ.pad(add(J.hip, mul(J.back, 13)), add(J.sh, mul(J.back, 13)), 5.6);
      const sled = line(add(sole, mul(n, -24)), add(sole, mul(n, 18)), 5.5, C.metal) + line(add(add(sole, mul(u, 3)), mul(n, 12)), add(add(sole, mul(u, 3)), mul(n, 21)), 9, C.metal, 'butt')
        + line(add(sole, mul(u, 3)), add(add(sole, mul(u, 18)), mul(n, -4)), 5, C.metal, 'butt') + EQ.barEnd(add(add(sole, mul(u, 21)), mul(n, -4)), 12);
      return [back + sled, EQ.grip(J.wrist, [1, 0], 5)];
    }
  },
  chestpress: {
    frames: [[112, 94], [125, 93], [138, 92], [125, 93]].map((w) => seated({ wrist: w, elbow: [-0.7, 1] })),
    props: chestMachine
  },
  shoulderpress: {
    frames: [[99, 82], [97, 56], [94, 32], [97, 56]].map((w) => seated({ torso: 0, wrist: w, elbow: [0.4, 1], hip: [88, 131] })),
    props: (J) => {
      const pivot = [44, 70];
      const back = EQ.post([30, 186], [30, 20], 6) + EQ.stack(4, 26, 20, 160) + EQ.post([14, 188], [140, 188], 5) + EQ.seat(68, 141, 46) + EQ.pad([76, 137], [76, 58], 5.2) + circle(pivot, 5, C.eq) + circle(pivot, 2, C.bg);
      return [back, line(pivot, add(J.wrist, [-4, 0]), 5.5, C.metal) + EQ.grip(J.wrist, [0, 1], 6)];
    }
  },
  pulldown: {
    frames: [[91, 26], [96, 50], [100, 76], [96, 50]].map((w) => ({ hip: [92, 131], torso: -10, ankle: [136, 181], knee: [1, -1], wrist: w, elbow: [-0.6, 1], head: -4 })),
    props: (J) => {
      const top = -18, px = 98;
      const back = EQ.floor() + EQ.post([200, FLOOR], [200, top], 6) + EQ.post([px - 8, top], [206, top], 5) + EQ.stack(178, 40, 20, 146) + EQ.pulley([px, top + 4]) + EQ.pulley([196, top + 4])
        + EQ.cable([196, top + 8], [188, 44]) + EQ.seat(70, 140, 42);
      const kp = add(J.knee, [-6, -12]);
      return [back + EQ.post(add(kp, [4, 2]), [92, 148], 4) + EQ.cable([px, top + 8], J.wrist), EQ.pad(add(kp, [-8, 0]), add(kp, [7, 0]), 5) + line(add(J.wrist, [-9, -2]), add(J.wrist, [9, -2]), 4, C.metal)];
    }
  },
  row_cable: {
    frames: [[140, 108], [121, 109], [103, 110], [121, 109]].map((w) => ({ hip: [84, 141], torso: 0, ankle: [152, 160], knee: [0, -1], footDeg: 10, wrist: w, elbow: [-1, 0.2], head: 2 })),
    props: (J) => {
      const back = EQ.floor() + EQ.post([30, 151], [174, 151], 5) + rect(56, 147, 52, 9, C.pad, 3) + EQ.post([82, 156], [82, FLOOR], 5) + EQ.post([60, FLOOR - 1.5], [104, FLOOR - 1.5], 4)
        + EQ.post([184, FLOOR], [184, 60], 6) + EQ.pulley([176, 136]) + line([158, 142], [166, 178], 5, C.pad) + EQ.post([150, 186], [196, 186], 5);
      return [back + EQ.cable(J.wrist, [176, 136]), poly([add(J.wrist, [-3, -8]), add(J.wrist, [5, 0]), add(J.wrist, [-3, 8])], C.metal)];
    }
  },
  row_db: {
    frames: [[132, 150], [125, 132], [114, 113], [125, 132]].map((w) => ({ hip: [78, 100], torso: 82, ankle: [92, 181], knee: [1, 0], wrist: w, elbow: [-0.4, -1], head: -6,
      far: { ankle: [36, 140], knee: [0, 1], footDeg: 180, wrist: [134, 140], elbow: [1, 0] } })),
    props: (J) => [EQ.floor() + EQ.bench(22, 156, 147), EQ.dbSide(J.wrist, [1, 0.12], 0.85)]
  },
  backext: {
    frames: [45, 94, 152, 94].map((t) => ({ hip: [104, 118], torso: t, ankle: [46, 175], knee: [-1, -1], footDeg: 135, wristT: [12, 13], elbowT: [1, 0.3], head: t > 60 ? -10 : 0 })),
    props: () => {
      const d = norm(sub([104, 118], [46, 175])), n = perp(d);       // n: 몸 앞(아래 오른쪽)
      const padC = add(add([104, 118], mul(d, -9)), mul(n, 14.5));
      const back = EQ.floor() + EQ.post([30, 186], [150, 186], 5) + line(add(padC, [-3, 9]), [124, 186], 5.5, C.eq) + line([46, 186], add(padC, [-6, 10]), 4.5, C.eq)
        + line(add([46, 175], mul(n, 9)), add(add([46, 175], mul(n, 9)), [-14, 10]), 5.5, C.pad);
      return [back + EQ.pad(add(padC, mul(d, -11)), add(padC, mul(d, 11)), 6.2), circle(add(add([46, 175], mul(n, -8)), mul(d, 9)), 5.2, C.pad)];
    }
  },
  rdl_db: { frames: rdlFrames({}), props: (J) => [EQ.floor(), EQ.dbEnd(add(J.wrist, [0, 4]), 7.5)] },
  rdl_bar: { frames: rdlFrames({}), props: (J) => [EQ.floor(), EQ.barEnd(add(J.wrist, [0, 3]), 17)] },
  bench_db: { frames: benchFrames, props: (J) => [EQ.floor() + EQ.bench(30, 168, BENCH_TOP), EQ.dbEnd(add(J.wrist, [0, -2]), 8)] },
  /* 1.1(2026-11-30): 바벨 데드리프트 — 바닥(원판이 바닥에 닿음) → 무릎 높이 → 다 섬 → 무릎 높이. 바는 정강이·허벅지 가까이 */
  dl_bar: {
    frames: [
      { hip: [90, 127], torso: 68, ankle: [119, 181], wrist: [131, 164], elbow: [1, 0], head: -20 },   // 엉덩이는 무릎보다 높게, 어깨는 바 위
      { hip: [99, 115], torso: 40, ankle: [119, 181], wrist: [129, 132], elbow: [1, 0], head: -10 },
      { hip: [112, 102], torso: 3, ankle: [119, 181], wrist: [121, 125], elbow: [1, 0], head: 0 },
      { hip: [98, 118], torso: 38, ankle: [115, 181], wrist: [128, 131], elbow: [1, 0], head: -10 }
    ],
    props: (J) => [EQ.floor(), EQ.barEnd(add(J.wrist, [0, 3]), 17)]
  },
  bench_bar: {
    frames: benchFrames,
    props: (J) => [EQ.floor() + EQ.post([150, FLOOR], [150, 40], 5) + EQ.post([144, 62], [156, 62], 4) + EQ.bench(30, 168, BENCH_TOP), EQ.barEnd(add(J.wrist, [0, -2]), 15)]
  },
  bench_smith: {
    frames: benchFrames,
    props: (J) => [EQ.floor() + EQ.post([126, -10], [126, FLOOR], 4.5) + EQ.bench(30, 168, BENCH_TOP), EQ.barEnd(add(J.wrist, [0, -2]), 12) + line(add(J.wrist, [-6, -2]), add(J.wrist, [6, -2]), 3, C.eq)]
  },
  ohp_db: {
    frames: [[128, 46], [126, 18], [123, -6], [126, 18]].map((w) => ({ hip: [117, 100], torso: 2, ankle: [119, 181], wrist: w, elbow: [0.4, 1], head: 0 })),
    props: (J) => [EQ.floor(), EQ.dbEnd(add(J.wrist, [0, -3]), 7.5)]
  },
  /* 1.1: 바벨 밀리터리프레스 — 덤벨과 같은 몸, 손에 바(옆에서 보면 원판) */
  ohp_bar: {
    frames: [[128, 46], [126, 18], [123, -6], [126, 18]].map((w) => ({ hip: [117, 100], torso: 2, ankle: [119, 181], wrist: w, elbow: [0.4, 1], head: 0 })),
    props: (J) => [EQ.floor(), EQ.barEnd(add(J.wrist, [0, -3]), 15)]
  },
  pushup: {
    frames: [
      { ankle: [50, 179], hip: [124, 145], shoulder: [176, 126], wrist: [174, 181], elbow: [-1, -1], footDeg: 160, knee: [0, -1], head: 20 },
      { ankle: [50, 179], hip: [129, 157], shoulder: [182, 145], wrist: [174, 181], elbow: [-1, -1], footDeg: 160, knee: [0, -1], head: 20 },
      { ankle: [50, 179], hip: [132, 167], shoulder: [186, 161], wrist: [174, 181], elbow: [-1, -1], footDeg: 160, knee: [0, -1], head: 20 },
      { ankle: [50, 179], hip: [129, 157], shoulder: [182, 145], wrist: [174, 181], elbow: [-1, -1], footDeg: 160, knee: [0, -1], head: 20 }
    ],
    props: () => [EQ.floor() + EQ.mat(30, 210), '']
  },
  bridge: {
    frames: [[104, 172], [107, 160], [110, 147], [107, 160]].map((h) => ({ hip: h, shoulder: [160, 176], supine: true, ankle: [68, 179], knee: [0, -1], wrist: [116, 181], elbow: [0, 1], head: 6 })),
    props: () => [EQ.floor() + EQ.mat(36, 214), '']
  },
  putdown_stand: {
    frames: [
      { hip: [117, 100], torso: 2, ankle: [121, 181], wristD: [3, 54], elbow: [1, 0] },
      { hip: [100, 133], torso: 24, ankle: [121, 181], wristD: [6, 52], elbow: [1, 0], head: -6 },
      { hip: [94, 152], torso: 38, ankle: [121, 181], wrist: [132, 172], elbow: [1, 0], head: -14 },
      { hip: [117, 100], torso: 2, ankle: [121, 181], wristD: [3, 54], elbow: [1, 0] }
    ],
    props: (J, i) => [EQ.floor(), i < 2 ? EQ.dbEnd(add(J.wrist, [0, 4]), 7.5) : EQ.dbEnd([136, 180.5], 7.5)]
  },
  putdown_bench: {
    frames: [
      Object.assign({}, benchBase, { wrist: [124, 82] }),
      Object.assign({}, benchBase, { wrist: [118, 120] }),
      { hip: [86, 140], torso: -4, ankle: [122, 181], knee: [1, -1], wrist: [112, 124], elbow: [0, 1], head: 4 },
      { hip: [86, 140], torso: 34, ankle: [122, 181], knee: [1, -1], wrist: [136, 172], elbow: [1, 0], head: -10 }
    ],
    props: (J, i) => [EQ.floor() + EQ.bench(30, 168, BENCH_TOP), i < 3 ? EQ.dbEnd(add(J.wrist, [0, i === 2 ? 5 : -2]), 8) : EQ.dbEnd([140, 180], 8)]
  }
};

/* 흔한 실수 한 장(옆모습) + 빨간 점선 동그라미 */
const MISTAKES = {
  squat_goblet: { pose: { hip: [95, 152], torso: 42, ankle: [121, 181], curve: 9, head: 14, wristT: [15, 22], elbowT: [0.4, 1] }, base: 'squat_goblet', mark: (J) => [spine(J, 0.5), 23] },
  squat_bar: { pose: { hip: [95, 152], torso: 42, ankle: [121, 181], curve: 9, head: 16, barArms: true }, base: 'squat_bar', mark: (J) => [spine(J, 0.5), 23] },
  rdl_db: { pose: { hip: [93, 112], torso: 86, ankle: [115, 181], curve: 11, head: 30, wrist: [144, 166], elbow: [1, 0] }, base: 'rdl_db', mark: (J) => [spine(J, 0.5), 24] },
  bench_db: { pose: Object.assign({}, benchBase, { hip: [80, 124], shoulder: [128, 140], wrist: [121, 124] }), base: 'bench_db', mark: (J) => [J.hip, 19] },
  bench_bar: { pose: Object.assign({}, benchBase, { hip: [80, 124], shoulder: [128, 140], wrist: [121, 124] }), base: 'bench_bar', mark: (J) => [J.hip, 19] },
  ohp_db: { pose: { hip: [123, 100], torso: -14, ankle: [119, 181], wrist: [108, -2], elbow: [0.4, 1], head: -10 }, base: 'ohp_db', mark: (J) => [spine(J, 0.15), 20] },
  row_db: { pose: { hip: [78, 100], torso: 84, ankle: [92, 181], knee: [1, 0], curve: 10, head: 32, wrist: [114, 113], elbow: [-0.4, -1], far: { ankle: [36, 140], knee: [0, 1], footDeg: 180, wrist: [134, 140], elbow: [1, 0] } }, base: 'row_db', mark: (J) => [spine(J, 0.5), 22] },
  row_cable: { pose: { hip: [84, 141], torso: -26, ankle: [152, 160], knee: [0, -1], footDeg: 10, wrist: [101, 112], elbow: [-1, 0.2], head: -8 }, base: 'row_cable', mark: (J) => [J.sh, 19] },
  pulldown: { pose: { hip: [92, 131], torso: -32, ankle: [136, 181], knee: [1, -1], wrist: [96, 82], elbow: [-0.6, 1], head: -8 }, base: 'pulldown', mark: (J) => [J.sh, 19] },
  legpress: { pose: Object.assign(lpFrame(38), { hip: [93, 132], torso: -66, curve: -7 }), base: 'legpress', mark: (J) => [J.hip, 19] },
  chestpress: { pose: seated({ torso: 16, hip: [94, 131], wrist: [140, 92], elbow: [-0.7, 1] }), base: 'chestpress', mark: (J) => [spine(J, 0.6), 21] },
  shoulderpress: { pose: seated({ torso: -18, hip: [92, 131], wrist: [88, 32], elbow: [0.4, 1], head: -8 }), base: 'shoulderpress', mark: (J) => [spine(J, 0.15), 19] },
  backext: { pose: { hip: [104, 118], torso: 16, ankle: [46, 175], knee: [-1, -1], footDeg: 135, head: -24, curve: -6, wristT: [12, 13], elbowT: [1, 0.3] }, base: 'backext', mark: (J) => [spine(J, 0.2), 19] },
  pushup: { pose: { ankle: [50, 179], hip: [124, 170], shoulder: [176, 134], wrist: [174, 181], elbow: [-1, -1], footDeg: 160, knee: [0, -1], head: 20 }, base: 'pushup', mark: (J) => [J.hip, 19] },
  bridge: { pose: { hip: [112, 142], shoulder: [160, 176], supine: true, ankle: [68, 179], knee: [0, -1], wrist: [116, 181], elbow: [0, 1], curve: -8, head: 6 }, base: 'bridge', mark: (J) => [spine(J, 0.2), 19] }
};
MISTAKES.squat_body = { pose: { hip: [95, 152], torso: 42, ankle: [121, 181], curve: 9, head: 14, wristD: [54, 4], elbow: [0, 1] }, base: 'squat_body', mark: MISTAKES.squat_goblet.mark };
MISTAKES.squat_smith = { pose: MISTAKES.squat_bar.pose, base: 'squat_smith', mark: MISTAKES.squat_bar.mark };
MISTAKES.rdl_bar = { pose: Object.assign({}, MISTAKES.rdl_db.pose), base: 'rdl_bar', mark: MISTAKES.rdl_db.mark };
MISTAKES.bench_smith = { pose: MISTAKES.bench_bar.pose, base: 'bench_smith', mark: MISTAKES.bench_bar.mark };
/* 1.1: 데드리프트 = 등이 둥글게 말린 채 바닥에서 뗌 · 밀리터리프레스 = 허리를 젖혀 밂(덤벨과 같은 자세) */
MISTAKES.dl_bar = { pose: { hip: [92, 126], torso: 74, ankle: [119, 181], curve: 12, head: 30, wrist: [136, 166], elbow: [1, 0] }, base: 'dl_bar', mark: (J) => [spine(J, 0.5), 24] };
MISTAKES.ohp_bar = { pose: MISTAKES.ohp_db.pose, base: 'ohp_bar', mark: MISTAKES.ohp_db.mark };

/* ═════ 5판(2026-11-18): 4판에서 더한 동작 26개의 그림 ═════
   옆모습으로 움직임이 보이는 19개는 위와 같은 옆모습. 팔·다리를 옆으로 벌리거나 모으는 7개는 같은 몸(뼈 길이·두께·옷 색)을
   3차원 뼈대로 세워 앞모습(view 'front')이나 위에서 본 모습(view 'top')으로 비춘다(아래 '앞모습·위에서 본 모습'). */
const shOf = (hip, deg) => add(hip, mul(dirDeg(deg), L.torso));
// 각도로 정하는 팔·다리(정운동학): 위팔(넓적다리)·아래팔(정강이) 방향(도) → 손목(발목) 자리와 팔꿈치(무릎)가 굽는 쪽
function armFK(sh, ua, fa) { const el = add(sh, mul(dirDeg(ua), L.upper)), w = add(el, mul(dirDeg(fa), L.fore)); return { wrist: w, elbow: sub(el, lerp(sh, w, 0.5)) }; }
function legFK(hip, ta, sa) { const k = add(hip, mul(dirDeg(ta), L.thigh)), a = add(k, mul(dirDeg(sa), L.shin)); return { ankle: a, knee: sub(k, lerp(hip, a, 0.5)) }; }
const hub = (p, r = 5) => circle(p, r, C.eq) + circle(p, 2, C.bg);
const lever = (a, b, w = 5) => line(a, b, w, C.metal);
// 몸 앞에 오는 기구(손잡이·롤러·패드)는 바탕색 테두리를 둘러 옷·살색과 붙어 보이지 않게(밝은·어두운 화면 모두, 5판 점검에서 더함)
const lineO = (a, b, w, color, cap = 'round') => line(a, b, w + OUT * 2, C.line, cap) + line(a, b, w, color, cap);
const gripO = (p, dir = [0, 1], l = 6) => lineO(add(p, mul(norm(dir), -l)), add(p, mul(norm(dir), l)), 4.2, C.metal);
const padO = (a, b, r = 4.6) => capsule(a, b, r, r, C.pad, true);
const roller = (p, r = 5.4) => circle(p, r, C.pad, true);

/* 앉는 머신 공통: 의자, 등판(엉덩이 hip, 몸통 각도 deg 기준으로 고정), 무게 판 묶음 */
const backPad = (hip, deg, from = 0.08, to = 1.06, off = 14.5) => {
  const td = dirDeg(deg), bk = mul(perp(td), -1);
  return EQ.pad(add(add(hip, mul(td, from * L.torso)), mul(bk, off)), add(add(hip, mul(td, to * L.torso)), mul(bk, off)), 5.2);
};

/* 옆모습 19개 */
const IM = { hip: [92, 133], deg: -32 };            // 인클라인 프레스 머신: 등판 32도 뒤로
const DM = { hip: [90, 132], deg: -12 };            // 디클라인 프레스 머신
const ID = { hip: [76, 142], deg: 60 };             // 인클라인 덤벨: 벤치 30도
const DIP_W = [121, 84];                            // 딥스: 손 자리(봉 위)
const dipFrame = (sh, deg, o) => Object.assign({ hip: sub(sh, mul(dirDeg(deg), L.torso)), torso: deg, wrist: DIP_W, elbow: [-1, 0.05], head: 2, footDeg: 215,
  far: { footDeg: 215 } }, o);
const AP_W = [124, 4];                              // 어시스티드 풀업: 손잡이
const apFrame = (sh, deg, o) => { const hip = sub(sh, mul(dirDeg(deg), L.torso)); const lg = legFK(hip, 178, 270); return Object.assign({ hip, torso: deg, wrist: AP_W, elbow: [-0.3, 1], head: -4, ankle: lg.ankle, knee: lg.knee, footDeg: 270 }, o); };
const TB = { P: [22, 183], r: 118 };                // 티바 로우: 바닥 축, 손까지 거리
const tbW = (dx) => add(TB.P, [dx, -Math.sqrt(TB.r * TB.r - dx * dx)]);
const PO = { hip: [92, 131], deg: -6 };             // 풀오버 머신
const HK = { h0: [72, 98], deg: -40, A: [116, 168] }; // 핵 스쿼트: 맨 위 엉덩이, 등판 각도, 발목
const hkHip = (s) => add(HK.h0, mul(dirDeg(HK.deg + 180), s));
const LE = { hip: [78, 128], deg: -10 };            // 레그 익스텐션: 무릎 = 축
const LE_K = add(LE.hip, [L.thigh, 0]);
const HT = { S: [158, 138] };                       // 힙 스러스트: 어깨가 걸치는 자리
const htHip = (a) => add(HT.S, [L.torso * Math.cos(a * RAD), L.torso * Math.sin(a * RAD)]);
const LCS = { hip: [80, 124], deg: -14 };           // 시티드 레그 컬
const LCS_K = add(LCS.hip, [L.thigh, 0]);
const LCL = { hip: [104, 140] };                    // 라잉 레그 컬(엎드림, 머리가 오른쪽)
const LCL_K = add(LCL.hip, [-L.thigh, 0]);
const BC = { hip: [86, 131], deg: 10, ua: 128 };    // 바이셉 컬 머신
const BC_SH = shOf(BC.hip, BC.deg), BC_EL = add(BC_SH, mul(dirDeg(BC.ua), L.upper));
const CF = { B: [130, 176] };                       // 카프 레이즈: 발 앞꿈치가 걸치는 블록 끝
const calfAnkle = (deg) => { const fd = dirDeg(deg), sn = perp(fd); return sub(sub(CF.B, mul(fd, 10)), mul(sn, 7)); };
const calfFrame = (deg, o) => { const a = calfAnkle(deg); return Object.assign({ hip: add(a, [-3, -81]), torso: 2, ankle: a, footDeg: deg, wristT: [11, -3], elbowT: [0.5, 1], head: 2 }, o); };
const LR = { hip: [104, 88] };                      // 레그 레이즈(캡틴스 체어)

Object.assign(POSES, {
  inclinem: {
    frames: [[16, 14], [32, 5], [47, -6], [32, 5]].map((w) => ({ hip: IM.hip, torso: IM.deg, wristT: w, elbowT: [-0.25, 1], ankle: [130, 181], knee: [1, -1], head: 8 })),
    props: (J) => {
      const pivot = [22, 28];
      const back = EQ.floor() + EQ.post([-14, FLOOR], [-14, 2], 6) + EQ.stack(-36, 30, 16, 156) + EQ.post([-14, 6], [pivot[0], pivot[1]], 6) + EQ.post([-30, FLOOR], [150, FLOOR], 5)
        + EQ.seat(70, 142, 46) + backPad(IM.hip, IM.deg, 0.04, 1.2) + line(add(IM.hip, [-22, 4]), [52, FLOOR], 4.5, C.eq) + hub(pivot);
      return [back + lever(pivot, add(J.wrist, mul(J.td, 3))), gripO(J.wrist, J.td, 6)];
    }
  },
  declinem: {
    frames: [[15, 21], [28, 26], [40, 29], [28, 26]].map((w) => ({ hip: DM.hip, torso: DM.deg, wristD: w, elbow: [-0.7, 1], ankle: [128, 181], knee: [1, -1], head: 4 })),
    props: (J) => {
      const pivot = [100, -4];
      const back = EQ.floor() + EQ.post([36, FLOOR], [36, -12], 6) + EQ.stack(4, 22, 24, 164) + EQ.post([36, -10], [pivot[0] + 6, -10], 6) + EQ.post([14, FLOOR], [150, FLOOR], 5)
        + EQ.seat(68, 141, 46) + backPad(DM.hip, DM.deg) + hub(pivot);
      return [back, lever(pivot, add(J.wrist, [-1, -5])) + gripO(J.wrist, [0.4, 1], 6)];
    }
  },
  inclinedb: {
    frames: [[122, 64], [119, 85], [114, 104], [119, 85]].map((w) => ({ hip: ID.hip, torso: ID.deg, supine: true, wrist: w, elbow: [-0.4, 1], ankle: [44, 181], knee: [0.3, -1], footFlip: true, footDeg: 270, head: 8 })),
    props: (J) => {
      const td = dirDeg(ID.deg), bk = [0.5, 0.866];           // bk: 등 쪽(아래 오른쪽)
      const a = add(add(ID.hip, mul(td, 0.02 * L.torso)), mul(bk, 15)), b = add(add(ID.hip, mul(td, 1.3 * L.torso)), mul(bk, 15));
      const back = EQ.floor() + rect(50, 151, 50, 9, C.pad, 3) + line([66, 160], [66, FLOOR], 4.5, C.eq, 'butt') + line([56, FLOOR - 1.5], [78, FLOOR - 1.5], 4, C.eq)
        + line(add(b, mul(bk, 6)), [146, FLOOR], 4.5, C.eq, 'butt') + line([136, FLOOR - 1.5], [158, FLOOR - 1.5], 4, C.eq) + line([86, 162], add(lerp(a, b, 0.55), mul(bk, 5)), 4, C.eq)
        + EQ.pad(a, b, 5.4);
      return [back, EQ.dbEndO(add(J.wrist, [0, -2]), 8)];
    }
  },
  dips: {
    frames: [dipFrame([120, 32], 6, { ankle: null }), dipFrame([132, 43], 14, {}), dipFrame([144, 53], 24, {}), dipFrame([132, 43], 14, {})].map((f) => {
      const lg = legFK(f.hip, 172, 258), fl = legFK(f.hip, 168, 250);
      return Object.assign(f, { ankle: lg.ankle, knee: lg.knee, far: { ankle: fl.ankle, knee: fl.knee, footDeg: 205 } });
    }),
    props: (J) => {
      const y = DIP_W[1] + 4.5;
      const back = EQ.floor() + EQ.post([94, y], [94, FLOOR], 5) + EQ.post([160, y], [160, FLOOR], 5) + EQ.post([80, FLOOR - 1.5], [174, FLOOR - 1.5], 4.5) + line([94, 150], [160, 150], 4, C.eq);
      return [back, line([86, y], [168, y], 5.5, C.eq) + line([108, y], [134, y], 6, C.metal)];
    }
  },
  assistpull: {
    frames: [apFrame([118, 57], -4), apFrame([116, 38], -8), apFrame([114, 20], -11), apFrame([116, 38], -8)],
    props: (J) => {
      const padC = [J.knee[0] - 16, J.knee[1] + 11], pivot = [40, 140];
      const back = EQ.floor() + EQ.post([30, FLOOR], [30, -14], 6) + EQ.stack(4, 30, 20, 156) + EQ.post([28, -12], [140, -12], 6) + EQ.post([12, FLOOR], [160, FLOOR], 5)
        + EQ.post([AP_W[0], -12], [AP_W[0], AP_W[1] - 4], 4) + line([150, -12], [150, FLOOR], 5, C.eq, 'butt') + line([112, 150], [150, 150], 4.5, C.eq)
        + lever(pivot, add(padC, [-14, 4]), 5) + hub(pivot) + EQ.pad(add(padC, [-24, 0]), add(padC, [18, 0]), 5.6);
      return [back, gripO(J.wrist, [1, 0], 6)];
    }
  },
  tbar: {
    frames: [tbW(107), tbW(102), tbW(96), tbW(102)].map((w) => ({ hip: [84, 106], torso: 62, ankle: [110, 181], knee: [1, 0], wrist: w, elbow: [-1, -0.6], head: -22 })),
    props: (J) => {
      const d = norm(sub(J.wrist, TB.P)), end = add(TB.P, mul(d, TB.r + 22)), n = perp(d);
      const back = EQ.floor() + rect(80, FLOOR - 4, 52, 4, C.pad, 1.5) + hub(TB.P, 5.5) + line(TB.P, end, 4.5, C.metal) + EQ.barEnd(end, 14)
        + line(add(J.wrist, mul(n, -5)), add(J.wrist, mul(d, -2)), 3.4, C.metal);
      return [back, ''];
    }
  },
  pulloverm: {
    frames: [-26, 62, 150, 62].map((ua) => Object.assign(armFK(shOf(PO.hip, PO.deg), ua, ua - 20), { hip: PO.hip, torso: PO.deg, ankle: [130, 181], knee: [1, -1], head: 4 })),
    props: (J) => {
      const sh = shOf(PO.hip, PO.deg), u = norm(sub(J.elbow, J.sh)), n = perp(u);
      const back = EQ.floor() + EQ.post([30, FLOOR], [30, -6], 6) + EQ.stack(2, 26, 20, 160) + EQ.post([28, -4], [60, -4], 6) + line([60, -4], add(sh, [-12, -8]), 6, C.eq) + EQ.post([12, FLOOR], [150, FLOOR], 5)
        + EQ.seat(70, 141, 46) + backPad(PO.hip, PO.deg) + hub(sh, 7.5);
      return [back, lineO(add(sh, mul(n, 6)), add(add(J.elbow, mul(n, 7)), mul(u, -6)), 4.5, C.metal) + padO(add(add(J.elbow, mul(n, 9.5)), mul(u, -11)), add(add(J.elbow, mul(n, 9.5)), mul(u, 4)), 5.2) + gripO(J.wrist, u, 7)];
    }
  },
  hack: {
    frames: [0, 19, 37, 19].map((s) => ({ hip: hkHip(s), torso: HK.deg, ankle: HK.A, knee: [1, -0.3], footDeg: 70, wristT: [9, -5], elbowT: [0.6, 1], head: 6 })),
    props: (J, i) => {
      const td = dirDeg(HK.deg), bk = mul(perp(td), -1), d = dirDeg(HK.deg + 180), sb = hkHip([0, 19, 37, 19][i]), fr = perp(td);
      const r0 = add(add(HK.h0, mul(bk, 25)), mul(d, -40)), r1 = add(add(HK.h0, mul(bk, 25)), mul(d, 74));
      const fd = dirDeg(70), sn = perp(fd), sole = add(HK.A, mul(sn, 11));
      const back = EQ.floor() + line(r0, r1, 6, C.eq) + EQ.post([r0[0], r0[1]], [r0[0], FLOOR], 5) + EQ.post([r1[0] - 4, r1[1]], [r1[0] - 4, FLOOR], 5) + EQ.post([r0[0] - 10, FLOOR - 1.5], [160, FLOOR - 1.5], 4.5)
        + line(add(sole, mul(fd, -14)), add(sole, mul(fd, 26)), 6, C.eq) + EQ.post(add(sole, mul(fd, 14)), [add(sole, mul(fd, 14))[0], FLOOR], 4.5)
        + EQ.pad(add(add(sb, mul(bk, 14)), mul(td, -4)), add(add(sb, mul(bk, 14)), mul(td, 1.06 * L.torso)), 5.4);
      const sp = add(add(sb, mul(td, L.torso + 9)), mul(bk, 1));
      return [back, padO(add(sp, mul(fr, -4)), add(sp, mul(fr, 6)), 5.4) + gripO(J.wrist, J.td, 5)];
    }
  },
  legext: {
    frames: [0, 45, 86, 45].map((ph) => Object.assign(legFK(LE.hip, 90, 180 - ph), { hip: LE.hip, torso: LE.deg, footDeg: 90 - ph, wrist: [86, 126], elbow: [-1, 0.2], head: 4 })),
    props: (J) => {
      const dir = norm(sub(J.ankle, J.knee)), fr = [dir[1], -dir[0]], rc = add(add(J.knee, mul(dir, 33)), mul(fr, 8.2));
      const back = EQ.floor() + EQ.post([36, FLOOR], [36, 30], 6) + EQ.stack(6, 40, 22, 146) + EQ.post([14, FLOOR], [146, FLOOR], 5)
        + rect(58, 137, 64, 9, C.pad, 3) + line([90, 146], [90, FLOOR], 5, C.eq, 'butt') + line([116, 146], [128, FLOOR], 4.5, C.eq, 'butt') + backPad(LE.hip, LE.deg, 0.12, 1.04)
        + line([36, 120], add(LE.hip, [-18, 4]), 4.5, C.eq) + gripO([86, 126], [0, 1], 5) + hub(LE_K, 7) + lever(LE_K, rc, 5);
      return [back, roller(rc, 6)];
    }
  },
  hipthrust: {
    frames: [146, 163, 180, 163].map((a) => ({ hip: htHip(a), shoulder: HT.S, supine: true, ankle: [64, 181], knee: [0, -1], footFlip: true, footDeg: 270, wrist: add(htHip(a), [10, -12]), elbow: [0.3, -1], head: 14 })),
    props: (J) => {
      const pad = add(J.hip, mul(J.front, 13)), pv = [150, 156];
      const back = EQ.floor() + rect(140, 146, 50, 10, C.pad, 3) + line([170, 156], [170, FLOOR], 5, C.eq, 'butt') + line([150, FLOOR - 1.5], [190, FLOOR - 1.5], 4.5, C.eq)
        + rect(50, FLOOR - 4, 40, 4, C.pad, 1.5) + hub(pv, 5.5) + lever(pv, pad, 5);
      return [back, padO(add(pad, [-10, 0]), add(pad, [10, 0]), 5.6)];
    }
  },
  legcurls: {
    frames: [0, 50, 100, 50].map((ph) => Object.assign(legFK(LCS.hip, 90, 90 + ph), { hip: LCS.hip, torso: LCS.deg, footDeg: ph, wrist: [100, 106], elbow: [0, 1], head: 6 })),
    props: (J) => lcsProps(J, 110.5)
  },
  legcurll: {
    frames: [4, 55, 108, 55].map((ph) => Object.assign(legFK(LCL.hip, 270, 270 + ph), { hip: LCL.hip, torso: 90, footDeg: 180 + ph, wrist: [174, 164], elbow: [0.4, 1], head: -14 })),
    props: (J) => {
      const dir = norm(sub(J.ankle, J.knee)), rc = add(add(J.knee, mul(dir, 33)), mul(perp(dir), 8.4));
      const back = EQ.floor() + rect(64, 150, 120, 9, C.pad, 3) + line([84, 159], [84, FLOOR], 4.5, C.eq, 'butt') + line([170, 159], [170, FLOOR], 4.5, C.eq, 'butt')
        + line([70, FLOOR - 1.5], [184, FLOOR - 1.5], 4.5, C.eq) + hub(LCL_K, 7) + lever(LCL_K, rc, 5);
      return [back, roller(rc, 6) + gripO([174, 164], [0, 1], 6) + line([174, 168], [174, 159], 4, C.eq)];
    }
  },
  bicepm: {
    frames: [118, 62, 6, 62].map((fa) => Object.assign(armFK(BC_SH, BC.ua, fa), { hip: BC.hip, torso: BC.deg, ankle: [126, 181], knee: [1, -1], head: 2 })),
    props: (J) => {
      const u = dirDeg(BC.ua), n = perp(u), pa = add(add(BC_SH, mul(u, 10)), mul(n, 9.5)), pb = add(add(BC_EL, mul(u, 3)), mul(n, 9.5));
      const back = EQ.floor() + EQ.post([150, FLOOR], [150, 40], 6) + EQ.stack(160, 50, 20, 136) + EQ.post([60, FLOOR], [184, FLOOR], 5)
        + EQ.seat(64, 141, 46) + line(lerp(pa, pb, 0.6), [140, 150], 5, C.eq) + line([140, 150], [140, FLOOR], 5, C.eq, 'butt') + line(BC_EL, [150, 84], 4.5, C.eq);
      return [back + EQ.pad(pa, pb, 5.6) + hub(BC_EL, 6.5) + lever(BC_EL, J.wrist, 4.5), gripO(J.wrist, n, 6)];
    }
  },
  dbcurl: {
    frames: [174, 105, 22, 105].map((fa) => Object.assign(armFK(shOf([117, 100], 1), 177, fa), { hip: [117, 100], torso: 1, ankle: [120, 181], head: 0 })),
    props: (J) => [EQ.floor(), EQ.dbEndO(J.wrist, 7.5)]
  },
  tricepm: {
    frames: [[106, 102], [102, 119], [97, 133], [102, 119]].map((w) => ({ hip: [90, 131], torso: 4, wrist: w, elbow: [-1, 0.1], ankle: [128, 181], knee: [1, -1], head: 4 })),
    props: (J) => {
      const pv = [52, 104];
      const back = EQ.floor() + EQ.post([26, FLOOR], [26, 20], 6) + EQ.stack(-2, 30, 20, 156) + EQ.post([8, FLOOR], [150, FLOOR], 5) + EQ.post([26, 24], [64, 24], 5)
        + EQ.seat(68, 141, 46) + backPad([90, 131], 4) + line([26, 104], pv, 5, C.eq) + hub(pv, 5.5) + lever(pv, J.wrist, 5)
        + line([140, 120], [140, FLOOR], 4.5, C.eq, 'butt');
      return [back + EQ.pad([112, 116.5], [136, 116.5], 5), gripO(J.wrist, [0.3, 1], 6)];
    }
  },
  pushdown: {
    frames: [72, 118, 170, 118].map((fa) => Object.assign(armFK(shOf([96, 100], 8), 176, fa), { hip: [96, 100], torso: 8, ankle: [101, 181], knee: [1, 0], head: 4 })),
    props: (J) => {
      const pul = [131, -6];
      const back = EQ.floor() + EQ.post([176, FLOOR], [176, -16], 6) + EQ.stack(150, 30, 20, 156) + EQ.post([pul[0] - 6, -14], [178, -14], 6) + EQ.post([140, FLOOR], [196, FLOOR], 5) + EQ.pulley(pul);
      return [back + EQ.cable(add(pul, [0, 4.5]), J.wrist), circle(J.wrist, 4.2, C.metal, true)];
    }
  },
  calfm: {
    frames: [72, 95, 122, 95].map((d) => calfFrame(d)),
    props: (J) => {
      const pc = add(add(J.sh, mul(J.td, 9)), mul(J.back, 2)), car = [64, pc[1]];
      const back = EQ.floor() + rect(104, 176, 30, 12, C.eq, 2) + EQ.post([60, FLOOR], [60, 4], 6) + EQ.post([40, FLOOR], [150, FLOOR], 5) + EQ.post([56, 6], [86, 6], 5)
        + rect(car[0] - 6, car[1] - 10, 12, 20, C.eq, 2) + line(car, pc, 5, C.metal);
      return [back, padO(add(pc, mul(J.front, -6)), add(pc, mul(J.front, 7)), 5.6) + gripO(J.wrist, J.td, 5)];
    }
  },
  crunchm: {
    frames: [[-4, 0], [12, 4], [30, 10], [12, 4]].map(([t, c]) => ({ hip: [86, 131], torso: t, curve: c, wristT: [3, -13], elbowT: [1, 0.15], ankle: [126, 176], knee: [1, -1], footDeg: 100, head: 6 + c })),
    props: (J) => {
      const back = EQ.floor() + EQ.post([30, FLOOR], [30, 20], 6) + EQ.stack(2, 30, 20, 156) + EQ.post([10, FLOOR], [150, FLOOR], 5)
        + EQ.seat(64, 141, 46) + backPad([86, 131], -4, 0.12, 0.8) + line([30, 110], [66, 116], 4.5, C.eq) + line([126, 186], [132, 166], 4.5, C.eq) + hub([86, 131], 7) + lever([86, 131], J.wrist, 5);
      return [back + roller([133, 165], 5.2), gripO(J.wrist, J.front, 5)];
    }
  },
  legraise: {
    frames: [legFK(LR.hip, 178, 182), legFK(LR.hip, 136, 182), legFK(LR.hip, 82, 172), legFK(LR.hip, 136, 182)].map((lg, i) => Object.assign(lg, { hip: LR.hip, torso: 0, wrist: [131, 64], elbow: [-0.3, 1], footDeg: [150, 140, 130, 140][i], head: 4 })),
    props: () => {
      const back = EQ.floor() + EQ.post([78, FLOOR], [78, 26], 6) + EQ.post([60, FLOOR - 1.5], [140, FLOOR - 1.5], 4.5) + EQ.pad([87, 40], [87, 104], 5.6)
        + line([78, 92], [130, 78], 4.5, C.eq) + line([130, 78], [134, FLOOR], 4.5, C.eq, 'butt');
      return [back + EQ.pad([98, 74], [130, 74], 5.2), gripO([131, 64], [0, 1], 6)];
    }
  }
});

/* 시티드 레그 컬 머신: py = 허벅지 패드 높이(실수 그림은 패드가 떠 있어 엉덩이가 들림) */
function lcsProps(J, py) {
  const dir = norm(sub(J.ankle, J.knee)), rc = add(add(J.knee, mul(dir, 33)), mul(perp(dir), 8.4));
  const back = EQ.floor() + EQ.post([30, FLOOR], [30, 30], 6) + EQ.stack(2, 40, 20, 146) + EQ.post([10, FLOOR], [150, FLOOR], 5)
    + rect(60, 133, 64, 9, C.pad, 3) + line([90, 142], [90, FLOOR], 5, C.eq, 'butt') + backPad(LCS.hip, LCS.deg, 0.12, 1.04) + line([30, 118], add(LCS.hip, [-18, 4]), 4.5, C.eq)
    + line([108, py - 3.5], [86, 70], 4.5, C.eq) + line([86, 70], [30, 70], 4.5, C.eq) + hub(LCS_K, 7) + lever(LCS_K, rc, 5);
  return [back + EQ.pad([98, py], [117, py], 5.4), roller(rc, 6) + gripO([100, py - 4.5], [1, 0], 5)];
}

Object.assign(MISTAKES, {
  inclinem: { pose: { hip: IM.hip, torso: -14, curve: 7, wristT: [49, -4], elbowT: [-0.25, 1], ankle: [130, 181], knee: [1, -1], head: 14 }, base: 'inclinem', mark: (J) => [J.sh, 18] },
  declinem: { pose: { hip: DM.hip, torso: DM.deg, wristD: [44, 34], elbow: [-0.7, 1], ankle: [128, 181], knee: [1, -1], head: 4 }, base: 'declinem', mark: (J) => [J.elbow, 14] },
  inclinedb: { pose: { hip: [72, 124], shoulder: [121, 116], supine: true, wrist: [114, 104], elbow: [-0.4, 1], ankle: [44, 181], knee: [0.3, -1], footFlip: true, footDeg: 270, head: 8 }, base: 'inclinedb', mark: (J) => [J.hip, 19] },
  dips: { pose: (() => { const f = dipFrame([150, 66], 30, {}); const lg = legFK(f.hip, 172, 258); return Object.assign(f, { ankle: lg.ankle, knee: lg.knee }); })(), base: 'dips', mark: (J) => [J.sh, 18] },
  assistpull: { pose: apFrame([118, 40], -24, { curve: -8, head: -18 }), base: 'assistpull', mark: (J) => [spine(J, 0.2), 20] },
  tbar: { pose: { hip: [86, 108], torso: 72, curve: 11, ankle: [110, 181], knee: [1, 0], wrist: tbW(107), elbow: [-1, -0.6], head: 26 }, base: 'tbar', mark: (J) => [spine(J, 0.5), 23] },
  pulloverm: { pose: Object.assign(armFK(shOf([97, 131], -18), 70, 50), { hip: [97, 131], torso: -18, curve: -8, ankle: [130, 181], knee: [1, -1], head: -6 }), base: 'pulloverm', mark: (J) => [spine(J, 0.22), 19] },
  hack: { pose: { hip: add(hkHip(37), [8, -7]), shoulder: shOf(hkHip(37), HK.deg), ankle: HK.A, knee: [1, -0.3], footDeg: 70, wristT: [9, -5], elbowT: [0.6, 1], head: 6 }, base: 'hack', mark: (J) => [J.hip, 18] },
  legext: { pose: Object.assign(legFK([80, 120], 99, 98), { hip: [80, 120], torso: -20, footDeg: 8, wrist: [86, 126], elbow: [-1, 0.2], head: 2 }), base: 'legext', mark: (J) => [J.hip, 18] },
  hipthrust: { pose: { hip: [108, 128], shoulder: HT.S, supine: true, curve: -8, ankle: [64, 181], knee: [0, -1], footFlip: true, footDeg: 270, wrist: [118, 116], elbow: [0.3, -1], head: 24 }, base: 'hipthrust', mark: (J) => [spine(J, 0.2), 19] },
  legcurls: { pose: Object.assign(legFK([84, 117], 100, 175), { hip: [84, 117], torso: 2, footDeg: 85, wrist: [100, 99], elbow: [0, 1], head: 4 }), props: (J) => lcsProps(J, 103.5), base: 'legcurls', mark: (J) => [J.hip, 18] },
  legcurll: { pose: Object.assign(legFK([100, 126], 251, 345), { hip: [100, 126], shoulder: [156, 140], footDeg: 255, wrist: [174, 164], elbow: [0.4, 1], head: -14 }), base: 'legcurll', mark: (J) => [J.hip, 19] },
  bicepm: { pose: Object.assign(armFK(shOf([94, 120], 26), 112, 10), { hip: [94, 120], torso: 26, ankle: [126, 181], knee: [1, -1], head: 0 }), base: 'bicepm', mark: (J) => [J.hip, 18] },
  dbcurl: { pose: Object.assign(armFK(shOf([124, 102], -16), 158, 40), { hip: [124, 102], torso: -16, curve: -4, ankle: [120, 181], knee: [1, 0], head: -6 }), base: 'dbcurl', mark: (J) => [spine(J, 0.3), 20] },
  tricepm: { pose: { hip: [90, 131], torso: 18, curve: 8, wrist: [104, 122], elbow: [-1, 0.1], ankle: [128, 181], knee: [1, -1], head: 16 }, base: 'tricepm', mark: (J) => [J.sh, 17] },
  pushdown: { pose: Object.assign(armFK(shOf([96, 100], 8), 146, 140), { hip: [96, 100], torso: 8, ankle: [101, 181], knee: [1, 0], head: 4 }), base: 'pushdown', mark: (J) => [J.elbow, 15] },
  calfm: { pose: (() => { const a = calfAnkle(62); return Object.assign(calfFrame(62), { hip: add(a, [-12, -74]), knee: [1, 0] }); })(), base: 'calfm', mark: (J) => [J.knee, 16] },
  crunchm: { pose: { hip: [86, 131], torso: -2, wristT: [17, 17], elbowT: [0.7, 1], ankle: [126, 176], knee: [1, -1], footDeg: 100, head: 10 }, base: 'crunchm', mark: (J) => [J.elbow, 16] },
  legraise: { pose: Object.assign(legFK([114, 88], 102, 104), { hip: [114, 88], shoulder: [104, 36], wrist: [131, 64], elbow: [-0.3, 1], footDeg: 120, head: 6 }), base: 'legraise', mark: (J) => [J.hip, 20] }
});

/* ───── 앞모습·뒷모습·위에서 본 모습(5판) ─────
   옆에서는 팔·다리를 옆으로 벌리는 움직임이 안 보여서, 같은 사람을 3차원 뼈대로 세워 한쪽에서 비춘다.
   - 좌표: x 오른쪽, y 아래(바닥 188), z 보는 사람 쪽. 앞모습(view 'front')은 (x, y)로 비추고 z가 큰 것을 나중에 그린다.
     뒷모습은 같은 비춤에 사람만 뒤로 돌려 세운다(f.back). 위에서 본 모습(view 'top')은 (x, z)로 비추고 높은 것을 나중에 그린다.
   - 뼈 길이(L)는 옆모습과 같다(3차원 길이). 팔다리는 끝 자리 + 굽는 쪽(pole)으로 계산(ik3)하거나 팔꿈치·무릎 자리를 직접 준다.
   - 몸통은 옆모습의 앞뒤 두께(TORSO)에 너비(TORSO_W)를 더한 타원 단면을 쌓은 모양. 옷 색(윗옷·반바지·신발·머리카락)은 옆모습과 같다.
   - 앞·뒤·위에서 보면 '먼 쪽'이 없어 양쪽 팔다리를 같은 색으로 그리고, 겹치는 곳은 바탕색 테두리로 나눈다. */
const a3 = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const s3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const m3 = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const d3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const l3 = (a) => Math.hypot(a[0], a[1], a[2]);
const n3 = (a) => { const l = l3(a) || 1; return m3(a, 1 / l); };
const x3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const lp3 = (a, b, t) => a3(a, m3(s3(b, a), t));
const mir = (p, cx) => [2 * cx - p[0], p[1], p[2]];
const TORSO_W = [12, 14.6, 13.8, 12.6, 13.8, 15.6, 17.2, 13.4, 5.6];   // TORSO 줄마다 반폭(옆모습 두께와 같은 줄)
const HIPW = 8.2, SHW = 15.6;                                            // 엉덩이·어깨 관절의 반폭
function ik3(root, target, l1, l2, pole) {
  const v = s3(target, root), u = n3(v);
  const d = Math.max(Math.abs(l1 - l2) + 0.5, Math.min(l1 + l2 - 0.01, l3(v)));
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  let w = s3(pole, m3(u, d3(pole, u))); if (l3(w) < 1e-6) w = x3(u, [1, 0, 0]);
  return { joint: a3(a3(root, m3(u, a)), m3(n3(w), h)), end: a3(root, m3(u, d)) };
}
/* 자세 하나(3차원) → 관절. f: pc(골반 가운데), pitch(몸통을 얼굴 쪽으로 숙임 +), back(뒤로 돌아 섬: 얼굴이 -z), shrug(어깨 으쓱), head(고개 숙임 +),
   arm/leg: 화면 오른쪽(s = 1) 팔다리 {w 손목 | a 발목, pole 굽는 쪽 | el 팔꿈치 | kn 무릎}. armL/legL이 없으면 골반 가운데를 기준으로 거울 */
function solve3(f, view) {
  const pt = (f.pitch || 0) * RAD, fz = f.back ? -1 : 1;
  const Ut = [0, -Math.cos(pt), fz * Math.sin(pt)], Ft = [0, Math.sin(pt), fz * Math.cos(pt)], Lt = [1, 0, 0];
  const pc = f.pc, sc = a3(pc, m3(Ut, L.torso)), cx = pc[0];
  const J = { view, back: !!f.back, pc, sc, Ut, Ft, Lt, hip: {}, sh: {}, el: {}, wr: {}, kn: {}, an: {} };
  const mp = (p) => p && [-p[0], p[1], p[2]];
  for (const s of [1, -1]) {
    J.hip[s] = a3(pc, m3(Lt, s * HIPW));
    J.sh[s] = a3(a3(sc, m3(Lt, s * SHW)), m3(Ut, f.shrug || 0));
    const A = s === 1 ? f.arm : (f.armL || { w: mir(f.arm.w, cx), pole: mp(f.arm.pole), el: f.arm.el && mir(f.arm.el, cx) });
    if (A.el) { J.el[s] = A.el; J.wr[s] = A.w; } else { const r = ik3(J.sh[s], A.w, L.upper, L.fore, A.pole || [0, 1, 0]); J.el[s] = r.joint; J.wr[s] = r.end; }
    const G = s === 1 ? f.leg : (f.legL || { a: mir(f.leg.a, cx), pole: mp(f.leg.pole), kn: f.leg.kn && mir(f.leg.kn, cx) });
    if (G.kn) { J.kn[s] = G.kn; J.an[s] = G.a; } else { const r = ik3(J.hip[s], G.a, L.thigh, L.shin, G.pole || [0, 0, fz]); J.kn[s] = r.joint; J.an[s] = r.end; }
  }
  const hp = pt + (f.head || 0) * RAD, hd = [0, -Math.cos(hp), fz * Math.sin(hp)];
  J.neckTop = a3(sc, m3(hd, L.neck + 4)); J.head = a3(sc, m3(hd, L.neck + L.headR));
  J.footFwd = [0, 0, fz];
  J.P = view === 'top' ? (p) => [p[0], p[2]] : (p) => [p[0], p[1]];
  J.D = view === 'top' ? (p) => -p[1] : (p) => p[2];
  return J;
}
/* 몸통 단면: 등뼈 t 자리의 타원(너비 반폭 w, 앞 f·뒤 b) */
function torsoRing3(J, t, f, b, w) {
  const c = a3(a3(J.pc, m3(J.Ut, t * L.torso)), m3(J.Ft, (f - b) / 2)), dpt = (f + b) / 2, out = [];
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; out.push(J.P(a3(a3(c, m3(J.Lt, w * Math.cos(a))), m3(J.Ft, dpt * Math.sin(a))))); }
  return out;
}
function hull(pts) {
  const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}
const ROWS3 = TORSO.map((r, i) => [r[0], r[1], r[2], TORSO_W[i]]);
function rowAt3(t) {
  for (let i = 0; i < ROWS3.length - 1; i++) { const a = ROWS3[i], b = ROWS3[i + 1]; if (t >= a[0] && t <= b[0]) { const k = (t - a[0]) / (b[0] - a[0]); return a.map((v, j) => v + (b[j] - v) * k); } }
  return ROWS3[0];
}
/* 몸통 조각(이웃한 두 단면의 볼록 껍질)을 한 path에 모아 합친 모양(조각 사이에 금이 안 보이게). outline이면 바탕색 테두리를 먼저 깐다 */
function torsoUnion3(J, t0, t1, fill, outline) {
  const rows = ROWS3.filter((r) => r[0] > t0 + 1e-6 && r[0] < t1 - 1e-6);
  rows.unshift(rowAt3(t0)); rows.push(rowAt3(t1));
  const rings = rows.map((r) => torsoRing3(J, r[0], r[1], r[2], r[3]));
  let d = '';
  for (let i = 0; i < rings.length - 1; i++) { const h = hull(rings[i].concat(rings[i + 1])); h.forEach((p) => track(p)); d += `M${h.map(P).join('L')}Z`; }
  return (outline ? `<path d="${d}" fill="${C.line}" stroke="${C.line}" stroke-width="${OUT}" stroke-linejoin="round"/>` : '') + `<path d="${d}" fill="${fill}"/>`;
}
/* 비춘 캡슐: 보는 쪽을 곧장 향해 짧아지면 동그라미 */
function cap3(J, a, b, ra, rb, fill, stroke = true) {
  const pa = J.P(a), pb = J.P(b);
  if (len(sub(pb, pa)) < 0.6) return circle(lerp(pa, pb, 0.5), Math.max(ra, rb), fill, stroke);
  return capsule(pa, pb, ra, rb, fill, stroke);
}
const ellipse = (c, rx, ry, fill) => { track(c, Math.max(rx, ry)); return `<ellipse cx="${f1(c[0])}" cy="${f1(c[1])}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${C.line}" stroke-width="${OUT}"/>`; };
/* 머리: 앞모습(얼굴·눈·귀), 뒷모습(머리카락이 거의 다), 위에서(정수리 머리카락 + 코끝·귀) */
function headFront3(J) {
  const h = J.P(J.head), r = L.headR, rr = r + 0.9;
  let s = circle(add(h, [-r + 0.4, 1.6]), 2.6, C.skin, true) + circle(add(h, [r - 0.4, 1.6]), 2.6, C.skin, true) + circle(h, r, C.skin, true);
  const hair = [];
  if (J.back) {
    for (let a = -40; a <= 220; a += 12) hair.push(add(h, [Math.cos(a * RAD) * rr, -Math.sin(a * RAD) * rr]));
    hair.push(add(h, [-6, 8.2]), add(h, [0, 7.4]), add(h, [6, 8.2]));
    return s + poly(hair, C.top);
  }
  for (let a = -16; a <= 196; a += 12) hair.push(add(h, [Math.cos(a * RAD) * rr, -Math.sin(a * RAD) * rr]));
  hair.push(add(h, [-8.6, 0.4]), add(h, [-5, -3.6]), add(h, [0, -4.6]), add(h, [5, -3.6]), add(h, [8.6, 0.4]));
  s += poly(hair, C.top);
  return s + circle(add(h, [-3.6, 1.6]), 1.25, C.top) + circle(add(h, [3.6, 1.6]), 1.25, C.top);
}
function headTop3(J) {
  const h = J.P(J.head), r = L.headR, f = norm(sub(J.P(a3(J.head, J.Ft)), h)), n = perp(f);
  let s = circle(add(h, mul(n, r - 0.6)), 2.6, C.skin, true) + circle(add(h, mul(n, -r + 0.6)), 2.6, C.skin, true);
  s += poly([add(add(h, mul(f, r - 2)), mul(n, 2.4)), add(h, mul(f, r + 2.8)), add(add(h, mul(f, r - 2)), mul(n, -2.4))], C.skin);
  return s + circle(h, r, C.top, true);
}
/* 사람 한 명(3차원): 몸 조각마다 깊이를 매겨 먼 것부터. front: 기구 [[깊이, svg], …] 또는 svg(몸통 바로 앞), over: 맨 위 */
function person3(J, front, over) {
  const top = J.view === 'top', D = J.D, E = [];
  const tD = top ? D(J.sc) : D(lp3(J.pc, J.sc, 0.5));
  const lim = 0.3;   // 팔다리가 몸통과 같은 깊이면 몸통 위에 그림
  E.push([tD - 0.2, cap3(J, a3(J.sc, m3(J.Ut, 1)), J.neckTop, R.neck + 0.6, R.neck, C.skin, false)]);
  const shirt = torsoUnion3(J, TORSO[0][0], TORSO[TORSO.length - 1][0], C.top, true), shorts = torsoUnion3(J, TORSO[0][0], SHORTS_T, C.bottom, false);
  E.push([tD, top ? shorts + shirt : shirt + shorts]);
  E.push([top ? D(J.head) + 0.1 : J.back ? tD + 0.05 : D(J.head) + 0.6, top ? headTop3(J) : headFront3(J)]);
  for (const s of [1, -1]) {
    const sh = J.sh[s], el = J.el[s], wr = J.wr[s], hip = J.hip[s], kn = J.kn[s], an = J.an[s];
    const ua = D(lp3(sh, el, 0.5)) + lim, fa = D(lp3(el, wr, 0.5)) + lim;
    E.push([ua, cap3(J, sh, el, R.sh - 0.4, R.elbow, C.skin) + cap3(J, sh, lp3(sh, el, 0.4), R.sh + 0.6, R.sh - 0.6, C.top)]);
    E.push([fa, cap3(J, el, wr, R.elbow, R.wrist, C.skin)]);
    E.push([Math.max(fa, D(wr) + lim) + 0.01, circle(J.P(wr), R.hand, C.skin, true)]);
    const th = D(lp3(hip, kn, 0.5)) + lim, sn = D(lp3(kn, an, 0.5)) + lim;
    E.push([th, cap3(J, hip, kn, R.hip - 0.8, R.knee - 0.3, C.skin) + cap3(J, hip, lp3(hip, kn, 0.45), R.hip - 0.2, R.hip - 1.6, C.bottom)]);
    E.push([sn, cap3(J, kn, an, R.knee - 0.3, R.ankle, C.skin)]);
    // 신발: 앞·뒤에서는 납작한 타원, 위에서는 발뒤꿈치 → 발끝
    const toe = a3(a3(an, m3(J.footFwd, 12)), [s * 1.5, 4.6, 0]), heel = a3(a3(an, m3(J.footFwd, -3.5)), [0, 4.2, 0]);
    E.push([Math.max(sn, D(lp3(heel, toe, 0.5))) + 0.02, top ? cap3(J, heel, toe, 4.4, 4.1, C.top) : ellipse(add(J.P(an), [s * 1.2, 5.2]), 5.6, 3.8, C.top)]);
  }
  if (Array.isArray(front)) front.forEach((x) => E.push(x)); else if (front) E.push([tD + 0.15, front]);
  E.sort((a, b) => a[0] - b[0]);
  return E.map((x) => x[1]).join('') + (over || '');
}

/* 앞모습 기구: 앉는 머신의 의자, 등판 */
const seatFront = (cx, y, w = 54) => rect(cx - w / 2, y, w, 9, C.pad, 3) + line([cx, y + 9], [cx, FLOOR], 5, C.eq, 'butt') + line([cx - 22, FLOOR - 1.5], [cx + 22, FLOOR - 1.5], 4, C.eq);
const SH_Y = (pcY) => pcY - L.torso;
/* 사이드 레터럴 머신(앞모습): 위팔을 옆으로 al도, 팔꿈치는 90도로 굽혀 아래팔이 앞(보는 쪽)을 향함 */
const LAT = { pc: [120, 131, 0] };
const latFrame = (al, o) => {
  const sh = [120 + SHW, SH_Y(LAT.pc[1]), 0], u = [Math.sin(al * RAD), Math.cos(al * RAD), 0];
  const el = a3(sh, m3(u, L.upper)), w = a3(el, m3(n3([0.14, -0.3, 0.94]), L.fore));
  return Object.assign({ pc: LAT.pc, arm: { el, w }, leg: { a: [120 + HIPW + 4, 181, 44], pole: [0.1, -1, 0.4] } }, o);
};
/* 덤벨 레터럴(앞모습): 팔꿈치를 살짝 굽힌 채 몸 앞 20도 면으로 al도 */
const DBL = { pc: [120, 100, 0] };
const dblFrame = (al, o) => {
  const sh = [120 + SHW, SH_Y(DBL.pc[1]), 0], c = Math.cos(20 * RAD), z = Math.sin(20 * RAD);
  const u = n3([Math.sin(al * RAD) * c, Math.cos(al * RAD), Math.sin(al * RAD) * z]), fu = n3([Math.sin((al + 16) * RAD) * c, Math.cos((al + 16) * RAD), Math.sin((al + 16) * RAD) * z + 0.08]);
  const el = a3(sh, m3(u, L.upper));
  return Object.assign({ pc: DBL.pc, arm: { el, w: a3(el, m3(fu, L.fore)) }, leg: { a: [120 + 10.5, 181, 2], pole: [0, 0, 1] } }, o);
};
/* 어브덕터·어덕터(앞모습): 넓적다리를 앞으로 두고 옆으로 be도 */
const ABD = { pc: [120, 129, 0], pitch: -8 };
const abdFrame = (be, o) => {
  const hip = [120 + HIPW, ABD.pc[1], 0];
  const kn = a3(hip, m3(n3([Math.sin(be * RAD), 0.22, Math.cos(be * RAD)]), L.thigh));
  return Object.assign({ pc: ABD.pc, pitch: ABD.pitch, arm: { w: [120 + 24, 127, 8], pole: [0.6, 0.2, -1] }, leg: { kn, a: a3(kn, m3(n3([0.06, 0.92, 0.36]), L.shin)) } }, o);
};
/* 케이블 크로스오버(앞모습): 높고 넓은 곳에서 배꼽 앞까지, 팔꿈치는 조금 굽힌 채 */
const CFL = { pc: [120, 100, 0], pitch: 6, x: 76 };
const cflArm = (k) => {
  const sh = a3(a3(CFL.pc, m3([0, -Math.cos(CFL.pitch * RAD), Math.sin(CFL.pitch * RAD)], L.torso)), [SHW, 0, 0]);
  const d0 = n3([0.9, -0.38, -0.16]), d1 = n3([-0.22, 0.77, 0.6]);
  const om = Math.acos(d3(d0, d1)), d = a3(m3(d0, Math.sin((1 - k) * om) / Math.sin(om)), m3(d1, Math.sin(k * om) / Math.sin(om)));
  return { w: a3(sh, m3(d, 50)), pole: [0.45, 0.6, -0.65] };
};
/* 펙덱(앞모습)·리어 델트(뒷모습): 어깨 높이에서 팔을 수평으로 th도(0 = 옆, 90 = 얼굴 쪽 앞) */
const PEC = { pc: [120, 131, 0] };
const pecArm = (th, back, r = 50, pole, dy = 8) => {
  const fz = back ? -1 : 1;
  return { w: a3([120 + SHW, SH_Y(PEC.pc[1]), 0], [r * Math.cos(th * RAD), dy, fz * r * Math.sin(th * RAD)]), pole: pole || [0.25, 0.5, -fz] };
};
const pecLeg = (back) => ({ kn: [120 + HIPW + 3, 141, (back ? -1 : 1) * 40.7], a: [120 + HIPW + 3, 181, (back ? -1 : 1) * 43] });
/* 펙덱 머신(앞·뒤에서): 위쪽 틀, 어깨 바깥 위 축에서 내려오는 팔과 세운 손잡이 */
function pecMachine(J, chestPad) {
  let back = EQ.floor() + EQ.post([74, FLOOR], [74, 36], 6) + EQ.post([166, FLOOR], [166, 36], 6) + EQ.post([68, 36], [172, 36], 6) + EQ.post([58, FLOOR - 1.5], [182, FLOOR - 1.5], 4.5)
    + rect(98, 64, 44, 72, C.pad, 4) + seatFront(120, 139);
  let hand = '';
  for (const s of [1, -1]) {
    const pv = [120 + s * 40, 46], w = J.P(J.wr[s]);
    back += lever(pv, add(w, [0, -8]), 5) + hub(pv, 5);
    hand += lineO(add(w, [0, -9]), add(w, [0, 8]), 4.2, C.metal);
  }
  const items = [[J.D(J.wr[1]) + 0.2, hand]];
  if (chestPad) items.push([J.D(J.sc) - 12, rect(100, 70, 40, 60, C.pad, 4)]);
  return [back, items];
}
/* 위에서 본 펙덱(흔한 실수 2장): 뒤 판(등판 또는 가슴 패드), 의자, 축과 팔 */
function pecTop(J, rear) {
  const zp = rear ? 18 : -19, zt = rear ? 64 : -42;
  let back = rect(96, zt, 48, 16, C.eq, 3) + rect(97, -14, 46, 52, C.pad, 4) + line([106, rear ? zp + 4 : zt + 16], [106, rear ? zt : zp - 4], 4, C.eq) + line([134, rear ? zp + 4 : zt + 16], [134, rear ? zt : zp - 4], 4, C.eq);
  for (const s of [1, -1]) { const pv = [120 + s * 22, rear ? 26 : -16]; back += lever(pv, J.P(J.wr[s]), 4.5) + hub(pv, 5); }
  const items = [[J.D(J.wr[1]) + 0.2, circle(J.P(J.wr[1]), 3.4, C.metal, true) + circle(J.P(J.wr[-1]), 3.4, C.metal, true)]];
  if (rear) items.push([-96, rect(98, 13, 44, 11, C.eq, 3) + rect(101, 15, 38, 7, C.pad, 2)]); else back += rect(100, zp - 5, 40, 9, C.pad, 3);
  return [back, items];
}

Object.assign(POSES, {
  lateralm: {
    view: 'front',
    frames: [12, 48, 86, 48].map((a) => latFrame(a)),
    props: (J) => {
      let back = EQ.floor() + EQ.post([84, FLOOR], [84, 50], 6) + EQ.post([156, FLOOR], [156, 50], 6) + EQ.post([78, 50], [162, 50], 6) + EQ.post([68, FLOOR - 1.5], [172, FLOOR - 1.5], 4.5)
        + rect(98, 64, 44, 74, C.pad, 4) + seatFront(120, 140);
      let front = '';
      for (const s of [1, -1]) {
        const sh = J.P(J.sh[s]), el = J.P(J.el[s]), u = norm(sub(el, sh)), o = [s * Math.abs(u[1]), -Math.abs(u[0])], pv = add(sh, [s * 1, -2]);
        back += lever(pv, add(add(el, mul(u, 4)), mul(o, 8)), 4.5);
        front += padO(add(add(el, mul(u, -10)), mul(o, 9.6)), add(add(el, mul(u, 3)), mul(o, 9.6)), 4.8) + circle(J.P(J.wr[s]), 3.4, C.metal, true);
      }
      return [back, [[J.D(J.el[1]) + 0.32, front]]];
    }
  },
  dblateral: {
    view: 'front',
    frames: [8, 46, 84, 46].map((a) => dblFrame(a)),
    props: (J) => [EQ.floor(), [[J.D(J.wr[1]) + 0.25, EQ.dbEndO(J.P(J.wr[1]), 7) + EQ.dbEndO(J.P(J.wr[-1]), 7)]]]
  },
  abductor: { view: 'front', frames: [4, 20, 36, 20].map((b) => abdFrame(b)), props: (J) => abdProps(J, 1) },
  adductor: { view: 'front', frames: [36, 20, 5, 20].map((b) => abdFrame(b)), props: (J) => abdProps(J, -1) },
  cablefly: {
    view: 'front',
    frames: [0, 0.5, 1, 0.5].map((k) => ({ pc: CFL.pc, pitch: CFL.pitch, arm: cflArm(k), leg: { a: [120 + 12, 181, 2], pole: [0, 0, 1] } })),
    props: (J) => {
      let back = EQ.floor(), front = '';
      for (const s of [1, -1]) {
        const x = 120 + s * CFL.x, px = 120 + s * (CFL.x - 7);
        back += EQ.post([x, FLOOR], [x, -18], 6) + EQ.post([x - s * 12, -16], [x + s * 3, -16], 5) + EQ.post([x - s * 16, FLOOR - 1.5], [x + s * 26, FLOOR - 1.5], 4.5)
          + EQ.stack(x + (s > 0 ? 5 : -23), 40, 18, 146) + EQ.pulley([px, -8]) + EQ.cable(add([px, -8], [-s * 3.5, 2]), J.P(J.wr[s]));
        front += circle(J.P(J.wr[s]), 3.6, C.metal, true);
      }
      return [back, [[J.D(J.wr[1]) + 0.25, front]]];
    }
  },
  pecdeck: {
    view: 'front',
    frames: [2, 54, 104, 54].map((t) => ({ pc: PEC.pc, arm: pecArm(t), leg: pecLeg() })),
    props: (J) => pecMachine(J, false)
  },
  reardelt: {
    view: 'front',
    frames: [98, 50, -4, 50].map((t) => ({ pc: PEC.pc, back: true, pitch: 4, arm: pecArm(t, true, 51, [1, 0.3, 0.1]), leg: pecLeg(true) })),
    props: (J) => pecMachine(J, true)
  }
});
/* 어브덕터(side 1: 패드가 무릎 바깥) · 어덕터(-1: 무릎 안쪽) */
function abdProps(J, side) {
  let back = EQ.floor() + rect(97, 64, 46, 74, C.pad, 4) + seatFront(120, 138) + line([84, 172], [156, 172], 4.5, C.eq);
  let front = '';
  for (const s of [1, -1]) {
    const k = J.P(J.kn[s]), a = J.P(J.an[s]), pc = add(k, [s * side * 10, 4]);
    back += lever([120, 172], add(pc, [0, 14]), 4.5) + line(add(a, [-7, 10]), add(a, [7, 10]), 4, C.metal);
    front += padO(add(pc, [0, -6]), add(pc, [0, 14]), 4.8);
  }
  return [back + hub([120, 172], 5), [[J.D(J.kn[1]) + 0.35, front]]];
}

Object.assign(MISTAKES, {
  lateralm: { pose: latFrame(86, { shrug: 9 }), base: 'lateralm', mark: (J) => [lerp(J.P(J.sh[1]), J.P(J.neckTop), 0.4), 15] },
  dblateral: { pose: dblFrame(104, { pc: [120, 110, -6], pitch: -10, shrug: 4, leg: { a: [120 + 13, 181, 2], pole: [0.25, 0, 1] } }), base: 'dblateral', mark: (J) => [lerp(J.P(J.kn[1]), J.P(J.kn[-1]), 0.5), 24] },
  abductor: { pose: abdFrame(42, { pc: [120, 117, 6], pitch: 12 }), base: 'abductor', mark: (J) => [add(J.P(J.pc), [0, 14]), 22] },
  adductor: { pose: abdFrame(60), base: 'adductor', mark: (J) => [add(J.P(J.pc), [0, 10]), 20] },
  // 케이블 크로스오버의 '숙이며 당기기'는 앞에서는 안 보여 옆모습으로(기둥 하나와 높은 도르래)
  cablefly: {
    view: null,
    pose: { hip: [100, 104], torso: 42, ankle: [114, 181], knee: [1, 0], far: { ankle: [80, 181], knee: [1, 0] }, wrist: [152, 120], elbow: [-0.6, 1], head: 16 },
    props: (J) => [EQ.floor() + EQ.post([58, FLOOR], [58, -16], 6) + EQ.stack(26, 40, 18, 146) + EQ.post([56, -14], [80, -14], 5) + EQ.post([20, FLOOR - 1.5], [74, FLOOR - 1.5], 4.5) + EQ.pulley([76, -6])
      + EQ.cable([78, -2], J.wrist), circle(J.wrist, 3.6, C.metal, true)],
    base: 'cablefly', mark: (J) => [spine(J, 0.55), 22]
  },
  // 펙덱의 '팔이 너무 뒤로'와 리어 델트의 '몸 젖히기'는 앞뒤 방향이라 위에서 본 모습으로
  pecdeck: { view: 'top', pose: { pc: PEC.pc, arm: pecArm(-28), leg: pecLeg() }, props: (J) => pecTop(J, false), base: 'pecdeck', mark: (J) => [J.P(J.sh[1]), 15] },
  reardelt: { view: 'top', pose: { pc: PEC.pc, pitch: -24, arm: pecArm(-4, false, 51, [1, 0.3, 0.1]), leg: pecLeg() }, props: (J) => pecTop(J, true), base: 'reardelt', mark: (J) => [[120, 3], 15] }
});

function prep(pose) {
  const p = Object.assign({}, pose);
  if (p.barArms) {
    // 바벨을 등에 얹은 손: 몸을 먼저 풀고 봉 자리에 손을 둔다
    const J0 = solve(Object.assign({}, p, { wrist: null }));
    p.wrist = add(barOnBack(J0), mul(J0.front, 2));
    p.elbow = [-1, 1.2];
  }
  return p;
}
/* view: 없으면 옆모습, 'front' 앞모습, 'top' 위에서 본 모습(5판) */
const solveAny = (pose, view) => (view ? solve3(pose, view) : solve(prep(pose)));
function draw(pose, propsFn, i, view) {
  const J = solveAny(pose, view);
  const [back, front, over] = propsFn ? propsFn(J, i) : ['', ''];
  return back + (view ? person3(J, front, over) : person(J, front));
}

/* 그림 틀: 모든 컷을 그려 보고 그린 자리 + 여백으로 정한다(동작마다 한 번) */
const VB = {};
function vbOf(key, extra) {
  if (VB[key]) return VB[key];
  const m = POSES[key];
  BB = [1e9, 1e9, -1e9, -1e9];
  m.frames.forEach((f, i) => draw(f, m.props, i, m.view));
  if (extra) extra();
  const b = BB; BB = null;
  const pad = 6, y1 = (m.view === 'top' ? b[3] : Math.max(b[3], FLOOR + 2)) + 4;
  VB[key] = `${f1(b[0] - pad)} ${f1(b[1] - pad)} ${f1(b[2] - b[0] + pad * 2)} ${f1(y1 - b[1] + pad)}`;
  return VB[key];
}

/* 움직이는 그림: 컷을 <g>로 겹쳐 두고 하나만 보인다(app.js가 1.1초마다 넘김) */
function anim(key, label) {
  const m = POSES[key];
  if (!m) return '';
  const vb = vbOf(key);
  const gs = m.frames.map((f, i) => `<g class="fr${i === 0 ? ' on' : ''}">${draw(f, m.props, i, m.view)}</g>`).join('');
  return `<svg class="fig" data-n="${m.frames.length}" data-f="0" data-view="${m.view || 'side'}" viewBox="${vb}" role="img" aria-label="${label || ''}">${gs}</svg>`;
}
function still(key, i, label) {
  const m = POSES[key];
  if (!m) return '';
  return `<svg class="fig still" data-view="${m.view || 'side'}" viewBox="${vbOf(key)}" role="img" aria-label="${label || ''}">${draw(m.frames[i || 0], m.props, i || 0, m.view)}</svg>`;
}
function mistake(key, label) {
  const mk = MISTAKES[key];
  if (!mk) return '';
  const base = POSES[mk.base], view = mk.view === undefined ? base.view : mk.view, props = mk.props || base.props;
  const J = solveAny(mk.pose, view);
  const [c, r] = mk.mark(J);
  // 실수 그림 틀은 실수 자세와 기구만으로 정한다(빈 곳 줄이기)
  if (!VB['mk_' + key]) {
    BB = [1e9, 1e9, -1e9, -1e9];
    draw(mk.pose, props, 2, view); EQ.mark(c, r);
    const b = BB; BB = null;
    VB['mk_' + key] = `${f1(b[0] - 6)} ${f1(b[1] - 6)} ${f1(b[2] - b[0] + 12)} ${f1((view === 'top' ? b[3] : Math.max(b[3], FLOOR + 2)) + 10 - b[1])}`;
  }
  return `<svg class="fig still" data-view="${view || 'side'}" viewBox="${VB['mk_' + key]}" role="img" aria-label="${label || ''}">${draw(mk.pose, props, 2, view)}${EQ.mark(c, r)}</svg>`;
}
const nFrames = (key) => (POSES[key] ? POSES[key].frames.length : 0);

/* 안전바 높이 그림: 가장 낮은 자세 + 랙 기둥 + 안전바 + 간격 표시 */
function safety(kind, label) {
  let s = '';
  BB = [1e9, 1e9, -1e9, -1e9];
  if (kind === 'bench') {
    const pose = Object.assign({}, benchBase, { wrist: [121, 124] });
    const J = solve(pose), bar = add(J.wrist, [0, -2]);
    s += EQ.floor() + EQ.post([92, FLOOR], [92, -6], 6) + EQ.post([182, FLOOR], [182, -6], 6) + EQ.post([86, 34], [100, 34], 5) + EQ.post([176, 34], [190, 34], 5) + EQ.bench(30, 168, BENCH_TOP);
    s += person(J, EQ.barEnd(bar, 15));
    const sy = Math.round(bar[1] + 13);
    s += EQ.safety(84, 192, sy);
    s += gapMark(204, bar[1], sy);
  } else {
    const pose = prep({ hip: [93, 147], torso: 35, ankle: [121, 181], barArms: true, head: 8 });
    const J = solve(pose), bar = barOnBack(J);
    s += EQ.floor() + EQ.post([54, FLOOR], [54, -8], 6) + EQ.post([184, FLOOR], [184, -8], 6) + EQ.post([48, 34], [62, 34], 5) + EQ.post([178, 34], [192, 34], 5);
    s += person(J, EQ.barEnd(bar, 17));
    const sy = Math.round(bar[1] + 12);
    s += EQ.safety(46, 194, sy);
    s += gapMark(206, bar[1], sy);
  }
  const b = BB; BB = null;
  const vb = `${f1(b[0] - 6)} ${f1(b[1] - 6)} ${f1(b[2] - b[0] + 12)} ${f1(FLOOR + 8 - b[1])}`;
  return `<svg class="fig still safe" viewBox="${vb}" role="img" aria-label="${label || ''}">${s}</svg>`;
}
function gapMark(x, y1, y2) {
  return line([x, y1], [x, y2], 2, C.ink, 'butt') + line([x - 6, y1], [x + 6, y1], 2, C.ink, 'butt') + line([x - 6, y2], [x + 6, y2], 2, C.ink, 'butt') + line([x - 14, y1], [x - 6, y1], 1.2, C.ink, 'butt');
}

/* 원판 그림: 바 한쪽 끝(옆에서 본 모양). list: 안쪽부터 원판 무게. unit 'kg' 또는 'lb' */
const PLATE_H = { kg: { 25: 132, 20: 124, 15: 108, 10: 92, 5: 66, 2.5: 50, 1.25: 40 }, lb: { 45: 124, 35: 110, 25: 94, 10: 70, 5: 56, 2.5: 44, 1.25: 36 } };
const PLATE_W = { kg: { 25: 24, 20: 22, 15: 21, 10: 20, 5: 19, 2.5: 18, 1.25: 17 }, lb: { 45: 22, 35: 21, 25: 20, 10: 19, 5: 18, 2.5: 17, 1.25: 16 } };
function plates(list, label, unit = 'kg') {
  const H = 160, cy = 70;
  let x = 44, s = '';
  s += `<rect x="0" y="${cy - 4}" width="36" height="8" fill="${C.eq}"/><rect x="34" y="${cy - 12}" width="8" height="24" fill="${C.pad}"/>`;
  for (const kg of list) {
    const h = PLATE_H[unit][kg] || 40, w = PLATE_W[unit][kg] || 16;
    s += `<rect x="${f1(x)}" y="${f1(cy - h / 2)}" width="${w}" height="${h}" rx="2" fill="${C.metal}"/>`;
    s += `<text x="${f1(x + w / 2)}" y="${f1(cy + h / 2 + 15)}" text-anchor="middle" class="plate-kg">${kg}</text>`;
    x += w + 3;
  }
  s += `<rect x="${f1(x)}" y="${cy - 6}" width="${f1(Math.max(30, 220 - x))}" height="12" fill="${C.eq}"/>`;
  return `<svg class="plates" viewBox="0 0 240 ${H}" role="img" aria-label="${label || ''}">${s}</svg>`;
}

/* 시험용: 컷마다 뼈 길이를 잰다 */
function bones(key, i) {
  const m = POSES[key];
  if (m.view) {   // 앞모습·위에서 본 모습: 3차원 길이(양쪽 중 긴 쪽과 짧은 쪽을 모두 재서 더 많이 어긋난 쪽을 돌려줌)
    const J = solve3(m.frames[i], m.view), d = (a, b) => l3(s3(a, b));
    const worst = (f, want) => [f(1), f(-1)].sort((x, y) => Math.abs(y - want) - Math.abs(x - want))[0];
    return { torso: d(J.pc, J.sc), thigh: worst((s) => d(J.hip[s], J.kn[s]), L.thigh), shin: worst((s) => d(J.kn[s], J.an[s]), L.shin), upper: worst((s) => d(J.sh[s], J.el[s]), L.upper), fore: worst((s) => d(J.el[s], J.wr[s]), L.fore) };
  }
  const J = solve(prep(m.frames[i]));
  const d = (a, b) => (a && b ? len(sub(a, b)) : null);
  return { torso: d(J.hip, J.sh), thigh: d(J.hip, J.knee), shin: d(J.knee, J.ankle), upper: d(J.sh, J.elbow), fore: d(J.elbow, J.wrist) };
}
/* 그림이 기구를 뚫지 않는지, 손이 손잡이에 닿는지 볼 때 쓰는 관절 자리(시험용) */
function joints(key, i, mk) {
  const m = mk ? POSES[MISTAKES[key].base] : POSES[key], pose = mk ? MISTAKES[key].pose : m.frames[i];
  const view = mk && MISTAKES[key].view !== undefined ? MISTAKES[key].view : m.view;
  return solveAny(pose, view);
}
/* 1.1(2026-12-01 대표님 '2D 근육 색칠'): 시작-끝 자세 가이드. 움직이는 그림(컷 넘김) 대신 한 장에
   흐린 시작 자세 + 진한 끝 자세 + 가장 많이 움직이는 점(손·발·엉덩이·머리)의 길을 점선 화살표로. 컷 중 시작에서 가장 먼 컷 = 끝 자세 */
function guidePts(J, view) {
  if (!view) return { wrist: J.wrist, ankle: J.ankle, hip: J.hip, head: J.head };
  const p = J.P; return { wrist: p(J.wr[1]), ankle: p(J.an[1]), hip: p(J.hip[1]), head: p(J.head) };
}
function guideOf(key) {
  const m = POSES[key]; if (!m) return null;
  const pts = m.frames.map((f) => guidePts(solveAny(f, m.view), m.view));
  // 무게를 드는 손 → 발 → 엉덩이 → 머리 순으로, 가장 많이 움직인 점의 절반 넘게 움직이는 첫 점(힌지에서 머리가 아니라 덤벨 길이 보이게)
  const far = (k) => pts.reduce((r, q, i) => { const d = q[k] && pts[0][k] ? len(sub(q[k], pts[0][k])) : 0; return d > r.d ? { d, i } : r; }, { d: 0, i: 0 });
  const ks = ['wrist', 'ankle', 'hip', 'head'], fs = ks.map(far), mx = Math.max(...fs.map((x) => x.d));
  const bi = fs.findIndex((x) => x.d >= mx * 0.5 && x.d > 2), best = bi < 0 ? null : ks[bi], end = bi < 0 ? 0 : fs[bi].i;
  return { m, end, k: best, path: best ? pts.slice(0, end + 1).map((q) => q[best]) : [] };
}
function guide(key, label) {
  const g = guideOf(key); if (!g) return '';
  const { m, end } = g, vb = vbOf(key);
  let tr = '';
  const ps = g.path.filter((p, i) => i === 0 || len(sub(p, g.path[i - 1])) > 1.5);
  if (ps.length >= 2) {
    // 손·발 자리에서 몸 밖으로 조금 띄움(겹쳐도 보이게), 부드러운 곡선 + 끝 화살촉 + 시작 점
    let d = `M${P(ps[0])}`;
    for (let i = 1; i < ps.length; i++) { const a = ps[i - 1], b = ps[i]; d += i < ps.length - 1 ? `Q${P(b)} ${P(lerp(b, ps[i + 1], 0.5))}` : `L${P(b)}`; }
    const e = ps[ps.length - 1], dir = norm(sub(e, ps[ps.length - 2])), nrm = perp(dir), hl = 7;
    const h1 = add(sub(e, mul(dir, hl)), mul(nrm, hl * 0.6)), h2 = sub(sub(e, mul(dir, hl)), mul(nrm, hl * 0.6));
    tr = `<g class="gpath"><path d="${d}" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="1 5.5"/><path d="M${P(h1)}L${P(e)}L${P(h2)}" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${f1(ps[0][0])}" cy="${f1(ps[0][1])}" r="3.6" fill="var(--accent)"/></g>`;
  }
  return `<svg class="fig guide" data-view="${m.view || 'side'}" data-end="${end}" viewBox="${vb}" role="img" aria-label="${label || ''}"><g class="g0" opacity=".3">${draw(m.frames[0], m.props, 0, m.view)}</g><g class="g1">${draw(m.frames[end], m.props, end, m.view)}</g>${tr}</svg>`;
}

/* 1.1 근육 해부도(MuscleAnatomySvg): 앞·뒤 2장 플랫 벡터. 근육마다 data-m(같은 그림이 한 화면에 여러 번 나와서 id 대신)
   바탕 #0E1014 · 몸 #2D323E · 선 #454C5C · 주동근 #FF4D4D · 보조근 #FF9F43(대표님 지정 색, 밝은·어두운 화면 같음) */
const MUSCLE = (() => {
    // 닫힌 곡선(Catmull-Rom → 베지어). k = 곡선 세기(0이면 꺾은선)
  function smooth(pts, k = 1) {
    const n = pts.length, P = (i) => pts[(i + n) % n];
    let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`;
    for (let i = 0; i < n; i++) {
      const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6 * k, p1[1] + (p2[1] - p0[1]) / 6 * k];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6 * k, p2[1] - (p3[1] - p1[1]) / 6 * k];
      d += `C${f1(c1[0])} ${f1(c1[1])} ${f1(c2[0])} ${f1(c2[1])} ${f1(p2[0])} ${f1(p2[1])}`;
    }
    return d + 'Z';
  }
  const mir = (pts) => pts.map(([x, y]) => [100 - x, y]).reverse();
  // 바탕 몸(앞뒤 같음)
  const BASE = {
    arm: [[33, 38], [27, 39.5], [23.5, 45], [21.5, 56], [20.5, 70], [19.5, 81], [16.5, 92], [13.6, 106], [12.6, 117], [13.4, 120], [16.8, 120.5], [18.4, 117], [21.5, 103], [25.2, 90], [27.6, 81], [30.4, 68], [32.2, 56]],
    hand: [[12.6, 120], [10.6, 126], [11.4, 132.5], [14.2, 134.5], [17, 132], [18, 125.5], [16.9, 120.2]],
    leg: [[35.5, 112], [32.6, 124], [31.6, 140], [32.6, 156], [34.6, 168], [34, 180], [34.6, 194], [36.8, 207], [37.4, 214], [44.2, 214], [44.6, 207], [45.6, 194], [46.6, 180], [46.6, 168], [48, 154], [49, 138], [49.6, 128], [50, 124]],
    foot: [[36.6, 212], [33.6, 218.5], [35.4, 221], [44.4, 221], [45.6, 216.5], [44.6, 212]]
  };
  const TORSO = [[50, 30], [44.6, 31.2], [37.5, 34.4], [30.5, 37.4], [29.6, 44], [31.4, 54], [33.4, 66], [35.2, 80], [35.6, 92], [34.4, 104], [33.6, 114], [38, 122], [44.5, 125], [50, 126]];
  // 근육 판(왼쪽 반). 앞(f)·뒤(b)
  const F = {
    traps: [[[45.4, 31.4], [37.6, 34.6], [41.6, 37.2], [46.2, 36.4]]],
    delt_front: [[[37.6, 36.2], [32.2, 38.2], [30, 43.6], [30.4, 51.6], [33, 51.4], [35.4, 45], [38.6, 40.4]]],
    delt_side: [[[31.4, 37.8], [27.2, 40.2], [24.8, 46], [25.2, 53.6], [28.4, 52.8], [29.2, 44]]],
    chest: [[[48.9, 38.8], [40.2, 38.6], [35.6, 44.2], [34.2, 51.6], [36.6, 57.6], [42.4, 60.2], [48.9, 58.4]]],
    biceps: [[[30.4, 55], [26, 56.6], [22.8, 63], [21.8, 72], [23.2, 79], [26.2, 80.4], [28.6, 74], [30.6, 64]]],
    forearms: [[[26, 84.4], [21.6, 85.6], [18, 92], [15.2, 102], [13.8, 112], [16.6, 115], [19.6, 108], [22.6, 98], [25.4, 90]]],
    abs: [[[48.9, 61.6], [43.6, 62.4], [42.4, 72], [42.4, 88], [43.2, 102], [46, 111], [48.9, 112.4]],
      [[41.4, 62.6], [37.2, 64.4], [36.2, 76], [37, 92], [39.8, 104.6], [41.8, 104.2], [41, 90], [40.8, 74]]],
    quads: [[[37, 121], [33.6, 128], [32.8, 142], [33.6, 155], [36.6, 164], [41.2, 166.4], [43.6, 162], [43.8, 150], [43.6, 136], [43, 127], [40.8, 123]]],
    adductors: [[[45, 125.4], [44.6, 136], [45, 148], [46.8, 157.4], [49.2, 147], [49.7, 132], [48.6, 125.4]]],
    calves: [[[35.6, 172], [34.4, 181], [35.4, 194], [38, 198], [38.8, 186], [38, 175]]]
  };
  const B = {
    traps: [[[50, 27.6], [45.2, 30.4], [37, 35], [39.6, 38.6], [45, 43.4], [47.6, 54.6], [50, 63.4]]],
    delt_rear: [[[36.4, 37.6], [31.6, 39], [29.6, 44.4], [30.2, 52], [32.8, 51], [35.4, 45], [38.4, 40.8]]],
    delt_side: F.delt_side,
    lats: [[[44.6, 45.8], [37.6, 42.4], [34.2, 49], [34.4, 60], [36.6, 72], [41.2, 83.4], [44, 84.6], [44.8, 72], [45, 56]]],
    erector: [[[49.5, 58], [46.6, 61], [45.4, 74], [45.4, 90], [46.4, 102], [49.5, 107.6]]],
    triceps: [[[30.4, 54], [26, 55.6], [22.8, 62], [21.8, 71], [23.2, 79], [26.2, 80.4], [28.6, 74], [30.6, 64]]],
    forearms: F.forearms,
    glutes: [[[49.4, 110.6], [43.2, 108.4], [37.6, 111.8], [35.2, 120], [37.2, 129.6], [43.8, 133], [49.4, 130.4]]],
    hams: [[[37, 135], [33.8, 142], [33.6, 154], [36, 164], [41.4, 166.6], [45.8, 163], [47.6, 152], [48.4, 140], [46.6, 135.2], [42, 134]]],
    calves: [[[37, 170.4], [34.6, 178], [34.8, 189], [38.2, 198.6], [42.6, 198], [45.6, 188], [46.2, 177], [43.6, 170]]]
  };
  const ABS_LINES = [[42.6, 72, 48.9, 71.4], [42.6, 81.4, 48.9, 81], [42.8, 91, 48.9, 90.8]];
  const COL = { bg: '#0E1014', body: '#2D323E', line: '#454C5C', p: '#FF4D4D', s: '#FF9F43' };
  const both = (pts) => smooth(pts) + smooth(mir(pts));
  function view(side, P, S, o = {}) {
    const M = side === 'f' ? F : B, lw = o.lw || 0.8;
    const st = `stroke="${COL.line}" stroke-width="${lw}" stroke-linejoin="round"`;
    let s = `<path d="${smooth(TORSO.concat(mir(TORSO).slice(1, -1)).concat([]), 0.9)}" fill="${COL.body}" ${st}/>`;
    s += `<path d="${both(BASE.arm)}${both(BASE.leg)}" fill="${COL.body}" ${st}/>`;
    s += `<path d="${both(BASE.hand)}${both(BASE.foot)}" fill="${COL.body}" ${st}/>`;
    s += `<path d="M44.6 24.6L44 33.6Q50 36 56 33.6L55.4 24.6Z" fill="${COL.body}" ${st}/>`;
    s += `<ellipse cx="50" cy="15.6" rx="8.6" ry="10.8" fill="${COL.body}" ${st}/>`;
    for (const k of Object.keys(M)) {
      const c = P.includes(k) ? COL.p : S.includes(k) ? COL.s : COL.body;
      s += `<path data-m="${k}" d="${M[k].map(both).join('')}" fill="${c}" ${st}/>`;
    }
    if (side === 'f') { const on = P.includes('abs') || S.includes('abs'); s += `<path d="${ABS_LINES.map(([a, b, c, d]) => `M${a} ${b}L${c} ${d}M${100 - a} ${b}L${100 - c} ${d}`).join('')}M50 62V111" stroke="${on ? 'rgba(14,16,20,.55)' : COL.line}" stroke-width="${lw}" fill="none"/>`; }
    return s;
  }
  function svg(side, P, S, o = {}) {
    return `<svg class="mus-v" viewBox="${o.vb || '6 2 88 222'}" ${o.size || ''}${o.label ? ` role="img" aria-label="${o.label}"` : ' aria-hidden="true"'}>${view(side, P, S, o)}</svg>`;
  }
  const FRONT = new Set(Object.keys(F)), BACK = new Set(Object.keys(B));
  // 작은 썸네일: 주동근이 더 많이 보이는 쪽 하나
  function best(P, S) {
    const sc = (set) => P.filter((m) => set.has(m) && !(FRONT.has(m) && BACK.has(m))).length * 3 + S.filter((m) => set.has(m) && !(FRONT.has(m) && BACK.has(m))).length;
    return sc(BACK) > sc(FRONT) ? 'b' : 'f';
  }
  return { svg, view, best, F, B, COL, FRONT, BACK, KEYS: [...new Set(Object.keys(F).concat(Object.keys(B)))] };
})();
const LOWER = ['quads', 'hams', 'glutes', 'calves', 'adductors'], MINI_VB = { up: '10 2 80 124', lo: '16 104 68 120', all: '6 2 88 222' };
/* 근육 그림 묶음: mode 'full' = 앞·뒤 두 장, 'mini' = 주동근이 더 많이 보이는 쪽 한 장 */
function muscle(P, S, o = {}) {
  P = P || []; S = (S || []).filter((x) => !P.includes(x));
  if (o.mode === 'mini') {   // 작은 칸: 색칠한 근육이 모두 윗몸이면 윗몸만, 모두 아랫몸이면 아랫몸만 크게(한눈에 보이게)
    const v = o.side || MUSCLE.best(P, S), all = P.concat(S), lo = all.filter((k) => LOWER.includes(k)).length, cut = !lo ? 'up' : lo === all.length ? 'lo' : 'all';
    return `<span class="mus mini" data-side="${v}" data-cut="${cut}">${MUSCLE.svg(v, P, S, { label: o.label, lw: 1.1, vb: MINI_VB[cut] })}</span>`;
  }
  return `<span class="mus full" role="img" aria-label="${o.label || ''}">${MUSCLE.svg('f', P, S, {})}${MUSCLE.svg('b', P, S, {})}</span>`;
}
window.FIG = { anim, still, mistake, safety, plates, nFrames, bones, joints, L, POSES, MISTAKES, guide, guideOf, muscle, MUSCLE };
})();
