/* 오운완 공유 카드(6판, 2026-11-22 대표님 승인) — 캔버스로 1080×1920 PNG를 그린다.
   디자인은 확정 카드 'v10 ⑥ 종이 라벨 스티커' 그대로: apps/gym/share_cards/v10/cards.html 의 LAYOUT[6]과 .l6* 스타일, 비교판 v10/board_l6_final.png.
   - 사진은 꽉 채워 자르기(cover), 사진이 없으면 검정 고무(점박이) 바탕.
   - 위 250px·아래 300px(인스타 스토리 가림 영역)에는 글자를 두지 않는다. 라벨 묶음은 '아래'(기본)면 아래 300px 위에, '위'면 위 250px 아래에 붙고,
     로고(9.1판부터 빡핏 엠블럼 스티커, 그림자만)는 반대쪽 모서리로 간다. 글자가 기울어져 가림 영역에 걸리면 묶음을 그만큼 옮긴다.
   - 제목: 큰 숫자(빨강, 검은고딕 206px) + 'N번째 오운완'(먹색 104px). 넓이 940px를 넘으면 둘을 같이 1%씩 줄인다(cards.html fitK).
   - 운동 개수 규칙: 1~4개 이름 + 세트 딱지(46px), 5~6개 한 단계 작게(40px), 7개 이상 이름만 라벨을 옆으로 이어 붙이기(38px).
     칸(높이 560px)을 넘치면 뒤에서부터 빼고 '외 N종목'. 이름이 너무 길면 그 라벨만 글자를 36px까지 줄이고, 그래도 길면 끝을 '…'로.
   - 'N종목 · N세트' 요약, 날짜, 무게, '이번 주'는 없음(대표님).
   - 8판(2026-11-23): 오늘 PR을 낸 동작은 이름 바로 뒤에 작은 'PR' 딱지(먹색 바탕 + 종이색 글자 30px, 높이 40px). 세트 딱지(빨강)와 겹치지 않게
     라벨 넓이에 같이 넣어 재고, 넓으면 이름 글자를 먼저 줄인다(넘치지 않음). 일본어는 'PR'이 광고 표시로 읽혀 '自己新'.
   CSS 줄 높이 계산(글꼴의 ascent·descent, line-height)을 그대로 따라 해서 cards.html과 같은 자리에 글자가 오게 했다(tests/share.js가 cards.html과 비교).
   글꼴: 제목·숫자 GymTitle(검은고딕 줄인 판), 한국어·영어 운동 이름 GymSans 800(Pretendard ExtraBold와 같음),
         일본어·번체 중국어는 GymShareJA·GymShareTC(Noto Sans 800·900 줄인 판). 파일은 tools/build_share_fonts.py가 만든다.
   사진은 이 휴대폰(브라우저) 안에서만 그린다. 어디에도 보내지 않는다.
   11판(2026-11-23 대표님 "날짜, 운동 종류/총 볼륨(또는 WOD 기록), 운동 시간, 원판 불씨 마스코트, 스타일 2종"):
   - 사진 스티커(style 'sticker', 6판 카드): 묶음(제목·라벨)은 그대로 두고,
     로고 아래(묶음이 위면 로고 위)에 종이 띠 한 줄 '2026.11.23 · 운동 52:10'(model.strip). 묶음과 겹치면 띠를 뺀다.
   - 다크 매거진(style 'mag'): 검정 바탕(사진이 있으면 어둡게 덮음), 맨 위 BBAKFIT·날짜, 빨간 'N번째 오운완', 큰 숫자(라운드·기록),
     세 칸 숫자(운동 시간·동작·세트 등), 목록, 오른쪽 아래 원판 불씨. 글자는 모두 위 250px·아래 300px 가림 영역 밖.
   14.2판(2026-11-25 대표님): 사진 스티커의 원판 불씨 스티커를 빼고 BBAKFIT 글자가 든 엠블럼 하나만. 총 볼륨(kg)은 두 모양 모두 뺌.
   제목은 '11월 1번째 오운완'(그달 몇 번째). 다크 매거진 웨이트는 큰 숫자 자리에 그 제목(model.mag.hero, 번호만 빨갛고 크게),
   세 칸 숫자는 기록 없는 칸('—')을 앱에서 빼고 남은 칸 수로 폭을 나눔. 목록은 카드 폭 전체, 원판 불씨는 목록 아래로(줄이 많으면 작게). */
(() => {
'use strict';
const W = 1080, H = 1920, TOP = 250, BOT = 300;
const RED = '#C0262D', INK = '#151515', PAPER = '#F4EFE6', RUBBER = '#161616';
// 글꼴마다 ascent·descent(1em 기준, 글꼴 파일의 hhea 값). CSS가 줄 상자를 계산하는 값과 같다
const MET = {
  title: { a: 0.79, d: 0.21 },                     // GymTitle(Black Han Sans) 790/−210
  sans: { a: 1950 / 2048, d: 494 / 2048 },        // GymSans(Pretendard) 1950/−494, upm 2048
  cjk: { a: 1.16, d: 0.288 }                      // GymShareJA·TC(Noto Sans) 1160/−288
};
const FACES = { GymTitle: ['fonts/gymtitle.woff2', '400'], GymShareJA: ['fonts/gymshare-ja.woff2', '800 900'], GymShareTC: ['fonts/gymshare-tc.woff2', '800 900'] };
const LOGO_SRC = 'media/logo.png', LOGO_RATIO = 584 / 720;
const MASCOT_SRC = { lift: 'media/mascot-lift.webp', cheer: 'media/mascot-cheer.webp' };   // 11판: 원판 불씨(웨이트 = 바벨, 다른 종목 = 두 팔), 흰 스티커 테두리   // 9.1판(2026-11-23): 빡핏 엠블럼(앱 첫 화면과 같은 파일, 바깥 검정만 오려 낸 스티커 720×584, brand/bbakfit/final)

/* ───────── 언어별 글꼴 ───────── */
function fonts(lang) {
  const cjk = lang === 'ja' ? '"GymShareJA"' : lang === 'zh' ? '"GymShareTC"' : '';
  return {
    num: { fam: '"GymTitle"', w: 400, m: MET.title },
    title: cjk ? { fam: `${cjk},"GymTitle"`, w: 900, m: MET.cjk } : { fam: '"GymTitle"', w: 400, m: MET.title },
    name: cjk ? { fam: `${cjk},"GymSans"`, w: 800, m: MET.cjk } : { fam: '"GymSans"', w: 800, m: MET.sans },
    // 11판: 사용자가 직접 적은 글(WOD 동작·수업 이름·메모). 일본어·중국어 카드 글꼴은 앱 글자만 줄여 넣어서, 직접 적은 글은 폰 글꼴 하나로 통째로 그린다(글자마다 글꼴이 섞이지 않게)
    user: lang === 'ja' ? { fam: '"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans JP","Noto Sans CJK JP","Yu Gothic",sans-serif', w: 800, m: MET.cjk }
      : lang === 'zh' ? { fam: '"PingFang TC","Noto Sans TC","Noto Sans CJK TC","Microsoft JhengHei",sans-serif', w: 800, m: MET.cjk }
      : { fam: '"GymSans"', w: 800, m: MET.sans }
  };
}
const fstr = (f, px) => `${f.w} ${px}px ${f.fam},sans-serif`;

/* ───────── 준비: 글꼴·로고·점박이 무늬(한 번만) ───────── */
const loaded = {};
let logoImg = null, logoP = null, tiles = null;
const mascImg = {}, mascP = {};
function loadMascot(k) {
  if (!mascP[k]) mascP[k] = new Promise((res) => { const im = new Image(); im.onload = () => { mascImg[k] = im; res(im); }; im.onerror = () => res(null); im.src = MASCOT_SRC[k]; });
  return mascP[k];
}
function addFace(name) {
  if (loaded[name]) return loaded[name];
  const [url, weight] = FACES[name];
  loaded[name] = (async () => {
    try {
      if (typeof FontFace !== 'function' || !document.fonts) return;
      const f = new FontFace(name, `url(${url}) format("woff2")`, { weight, style: 'normal' });
      document.fonts.add(f);
      await f.load();
    } catch (e) { /* 글꼴을 못 받으면 폰 글꼴로 그린다 */ }
  })();
  return loaded[name];
}
function loadLogo() {
  if (logoP) return logoP;
  logoP = new Promise((res) => {
    const im = new Image();
    im.onload = () => { logoImg = im; res(im); };
    im.onerror = () => res(null);
    im.src = LOGO_SRC;
  });
  return logoP;
}
async function ready(lang) {
  const jobs = [addFace('GymTitle'), loadLogo(), loadMascot('lift'), loadMascot('cheer')];
  try { if (document.fonts && document.fonts.load) jobs.push(document.fonts.load('800 100px "GymNum"', '0123456789:,.KGMINROUNDSET')); } catch (e) { /* 옛 브라우저 */ }
  if (lang === 'ja') jobs.push(addFace('GymShareJA'));
  if (lang === 'zh') jobs.push(addFace('GymShareTC'));
  try { if (document.fonts && document.fonts.load) jobs.push(document.fonts.load('800 46px "GymSans"', '오운완 Workout')); } catch (e) { /* 옛 브라우저 */ }
  await Promise.all(jobs.map((p) => Promise.resolve(p).catch(() => null)));
}
/* 고무 원판·종이 점박이(cards.html speckle과 같은 씨앗 → 같은 무늬). 360px 판을 바둑판처럼 깐다 */
function speckle(seed, dark, light, count) {
  const c = document.createElement('canvas'); c.width = c.height = 360; const g = c.getContext('2d');
  let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < count; i++) {
    const x = r() * 360, y = r() * 360, d = r() < 0.85 ? 1 + r() * 1.6 : 2 + r() * 2.2;
    g.fillStyle = r() < 0.72 ? `rgba(0,0,0,${dark[0] + r() * dark[1]})` : `rgba(255,255,255,${light[0] + r() * light[1]})`;
    g.beginPath(); g.arc(x, y, d / 2, 0, 7); g.fill();
  }
  return c;
}
function getTiles() { if (!tiles) tiles = { rubber: speckle(7, [0.16, 0.24], [0.05, 0.08], 950), paper: speckle(11, [0.03, 0.05], [0, 0], 500) }; return tiles; }

/* ───────── 자리 잡기(그리기 전에 모든 상자와 글자 자리를 계산) ───────── */
const rad = (deg) => (deg * Math.PI) / 180;
function measure(ctx, f, px, text) { ctx.font = fstr(f, px); return ctx.measureText(text).width; }
/* CSS의 인라인 상자: line-height lh, 글꼴 ascent a·descent d → 상자 위에서 글자 기준선까지 */
const baseIn = (m, px, lh) => (lh - (m.a + m.d) * px) / 2 + m.a * px;
/* 넓이가 maxW를 넘으면 끝을 줄임표로 */
function clip(ctx, f, px, text, maxW) {
  if (measure(ctx, f, px, text) <= maxW) return text;
  const chars = Array.from(text);
  let lo = 0, hi = chars.length;
  while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (measure(ctx, f, px, chars.slice(0, mid).join('').trimEnd() + '…') <= maxW) lo = mid; else hi = mid - 1; }
  return chars.slice(0, Math.max(1, lo)).join('').trimEnd() + '…';
}
/* 기운 상자(가운데 기준 회전)의 바깥 상자 */
function rotBox(x, y, w, h, deg, ox, oy) {
  const c = Math.cos(rad(deg)), s = Math.sin(rad(deg));
  const cx = ox == null ? x + w / 2 : ox, cy = oy == null ? y + h / 2 : oy;
  const pts = [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].map(([px, py]) => [cx + (px - cx) * c - (py - cy) * s, cy + (px - cx) * s + (py - cy) * c]);
  return { l: Math.min(...pts.map((p) => p[0])), r: Math.max(...pts.map((p) => p[0])), t: Math.min(...pts.map((p) => p[1])), b: Math.max(...pts.map((p) => p[1])) };
}
const TIER = (n) => (n <= 4 ? 1 : n <= 6 ? 2 : 3);
// .l6-ex:nth-child(4n+1..4n): 기울기와 왼쪽 들여쓰기
const TILT = [[-1, 0], [0.8, 18], [-0.6, 6], [1, 26]];
const STY = {
  1: { fs: 46, pad: [10, 12, 10, 22], gap: 14 },
  2: { fs: 40, pad: [7, 10, 7, 18], gap: 10 },
  3: { fs: 38, pad: [6, 18, 6, 18], gap: 14, colGap: 12 }
};
const LIST_W = W - 112, LIST_MAXH = 560, RIGHT_MAX = W - 40;
const PRB = { fs: 30, h: 40, px: 10, gap: 12 };   // 8판 PR 딱지: 글자 크기, 높이, 좌우 여백, 이름과의 사이

/* 라벨 하나(이름 + PR 딱지 + 세트 딱지)의 크기. 너무 넓으면 이름 글자만 36px까지 줄이고, 그래도 넓으면 줄임표 */
function chipBox(ctx, F, tier, name, sets, ml, prTag, fnt) {
  fnt = fnt || F.name;
  const st = STY[tier], [pt, pr, pb, pl] = st.pad;
  const sw = sets ? 12 + measure(ctx, F.name, 36, sets) + 12 : 0;
  const pw = prTag ? PRB.px + measure(ctx, F.name, PRB.fs, prTag) + PRB.px : 0;
  const room = Math.min(LIST_W, RIGHT_MAX - 56) - ml - 4;   // 기울기로 늘어나는 몇 px 여유
  const tail = (prTag ? PRB.gap + pw : 0) + (sets ? 16 + sw : 0);
  let fs = st.fs, text = name;
  const width = () => pl + measure(ctx, fnt, fs, text) + tail + pr;
  while (width() > room && fs > 36) fs -= 1;
  if (width() > room) text = clip(ctx, fnt, fs, name, room - pl - pr - tail);
  const lh = fs * 1.15, inner = Math.max(lh, sets ? 49 : 0, prTag ? PRB.h : 0);
  return { name: text, full: name, sets, fs, lh, sw, pr: prTag || null, pw, w: width(), h: pt + inner + pb, pad: st.pad, inner, fnt };
}

function layout(ctx, model) {
  const F = fonts(model.lang);
  const items = model.items, n = items.length, tier = TIER(n), st = STY[tier];
  // 제목: [앞말][큰 숫자][뒷말], 넓이 940을 넘으면 같이 줄임(k)
  const hero = { pre: model.pre || '', post: model.post || '', num: String(model.num) };
  // 숫자와 말 사이: 붙여 쓰는 말(번째·回目·第·次)은 10px(cards.html .l6-tt margin-left), 띄어 쓰는 말(영어 Workout · done)은 18px
  const gap = (sp, k) => (sp ? 18 : 10) * k;
  const heroW = (k) => {
    const nw = measure(ctx, F.num, 206 * k, hero.num);
    const pw = hero.pre.trim() ? measure(ctx, F.title, 104 * k, hero.pre.trim()) + gap(/\s$/.test(hero.pre), k) : 0;
    const qw = hero.post.trim() ? measure(ctx, F.title, 104 * k, hero.post.trim()) + gap(/^\s/.test(hero.post), k) : 0;
    return { nw, pw, qw, w: 68 + pw + nw + qw };
  };
  let k = 1;
  while (heroW(k).w > 940 && k > 0.5) k = +(k - 0.01).toFixed(2);
  const hw = heroW(k);
  // 줄 상자: 숫자(206k)와 말(104k) 둘 다 line-height 1, 기준선을 맞춤
  const boxes = [[F.num.m, 206 * k], ...(hero.pre.trim() || hero.post.trim() ? [[F.title.m, 104 * k]] : [])];
  const up = Math.max(...boxes.map(([m, px]) => baseIn(m, px, px))), down = Math.max(...boxes.map(([m, px]) => px - baseIn(m, px, px)));
  const heroH = 22 + up + down + 14;
  const HERO = { x: 56, w: hw.w, h: heroH, k, base: 22 + up, nw: hw.nw, pw: hw.pw, qw: hw.qw, pre: hero.pre.trim(), post: hero.post.trim(), num: hero.num };

  // 운동 라벨: 뒤에서부터 빼며 칸(560px)에 맞춤, 남은 것은 '외 N종목'
  const build = (kk) => {
    const rows = items.slice(0, kk).map((it, i) => ({ ...it, i }));
    const rest = n - kk;
    if (rest) rows.push({ name: model.more(rest), sets: null, pr: null, more: rest, i: kk });
    const out = [];
    let x = 0, y = 0, rowH = 0;
    rows.forEach((r, j) => {
      const [tilt, ml0] = TILT[j % 4], ml = tier === 3 ? 0 : ml0;
      const b = chipBox(ctx, F, tier, r.name, tier < 3 ? r.sets : null, ml, r.pr || null, r.u ? F.user : F.name);
      if (tier < 3) { out.push({ ...b, x: ml, y, tilt, more: r.more || 0 }); y += b.h + st.gap; }
      else {
        if (x > 0 && x + b.w > LIST_W) { x = 0; y += rowH + st.gap; rowH = 0; }
        out.push({ ...b, x, y, tilt, more: r.more || 0 }); x += b.w + st.colGap; rowH = Math.max(rowH, b.h);
      }
    });
    const listW = Math.min(LIST_W, Math.max(...out.map((o) => o.x + o.w)));
    const listH = Math.max(...out.map((o) => o.y + o.h));
    // cards.html fitList와 같은 넘침 판정(기운 상자 기준)
    const over = out.some((o) => { const q = rotBox(o.x, o.y, o.w, o.h, o.tilt); return q.b > LIST_MAXH + 3 || q.r > listW + 14 || q.l < -14 || 56 + q.r > RIGHT_MAX + 0.5; });
    return { out, listW, listH: Math.min(listH, LIST_MAXH), over, rest };
  };
  let L = null;
  for (let kk = n; kk >= 1; kk--) { L = build(kk); if (!L.over) break; }

  // 묶음 자리: 아래(기본) = 아래 300px 위에 붙임, 위 = 위 250px 아래 36px
  const blockH = heroH + 10 + 16 + L.listH;
  let top = model.pos === 'up' ? TOP + 36 : H - BOT - blockH;
  const place = (t) => {
    const texts = [];
    const hy = t, ly = t + heroH + 26;
    // 제목 글자(기운 상자): 원점은 왼쪽 가운데
    texts.push(rotBox(56 + 34, hy + 22, hw.w - 68, up + down, -2, 56, hy + heroH / 2));
    for (const o of L.out) {
      const ox = 56 + o.x, oy = ly + o.y, cx = ox + o.w / 2, cy = oy + o.h / 2;
      texts.push(rotBox(ox + o.pad[3], oy + o.pad[0] + (o.inner - o.lh) / 2, o.w - o.pad[3] - o.pad[1], o.lh, o.tilt, cx, cy));
    }
    return { hy, ly, texts };
  };
  let P = place(top);
  // 기울어진 글자가 가림 영역에 걸리면 걸린 만큼 옮김(글자 상자는 글꼴 줄 상자 기준이라 실제 글자보다 넉넉함)
  const minT = Math.min(...P.texts.map((q) => q.t)), maxB = Math.max(...P.texts.map((q) => q.b));
  if (maxB > H - BOT - 2) top -= maxB - (H - BOT - 2);
  if (minT < TOP + 2) top += TOP + 2 - minT;
  P = place(top);
  const logoW = 280, logoH = Math.round(280 * LOGO_RATIO);   // 엠블럼 폭 280(높이 227)
  const logo = { x: 56, y: model.pos === 'up' ? H - BOT - 36 - logoH : TOP + 36, w: logoW, h: logoH };
  // 11판: 로고 아래(위) 종이 띠. 묶음과 16px 안으로 가까우면 뺀다. 14.2판: 로고 오른쪽 원판 불씨 스티커는 뺌(엠블럼 하나만)
  const blockT = top, blockB = top + blockH, far = (y0, y1) => (model.pos === 'up' ? y0 >= blockB + 16 : y1 <= blockT - 16);
  const mascot = null;
  let strip = null;
  if (model.strip) {
    const fs = 38, sh = 66, txt = clip(ctx, F.name, fs, model.strip, W - 112 - 48), sw = measure(ctx, F.name, fs, txt) + 48;
    const sy = model.pos === 'up' ? logo.y - 24 - sh : logo.y + logo.h + 24;
    if (far(sy, sy + sh)) {
      strip = { x: 56, y: sy, w: sw, h: sh, fs, text: txt, tilt: 1.5 };
      P.texts.push(rotBox(56 + 24, sy + (sh - fs * 1.15) / 2, sw - 48, fs * 1.15, 1.5, 56 + sw / 2, sy + sh / 2));
    }
  }
  return { F, tier, k, hero: HERO, heroY: P.hy, listY: P.ly, list: L, shown: n - L.rest, rest: L.rest, logo, mascot, strip, texts: P.texts, top, bottom: top + blockH };
}

/* ───────── 그리기 ───────── */
function paperRect(ctx, w, h, shadow) {
  ctx.save();
  ctx.shadowColor = shadow[0]; ctx.shadowBlur = shadow[1]; ctx.shadowOffsetY = shadow[2];
  ctx.fillStyle = PAPER; ctx.fillRect(0, 0, w, h);
  ctx.restore();
  ctx.fillStyle = ctx.createPattern(getTiles().paper, 'repeat'); ctx.fillRect(0, 0, w, h);
}
function text(ctx, f, px, color, s, x, y) { ctx.font = fstr(f, px); ctx.fillStyle = color; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left'; ctx.fillText(s, x, y); }

/* model: { lang, num, pre, post, items: [{ name, sets }], more(n), pos: 'down'|'up', photo }
   opts.textOnly: 글자만 검게(가림 영역 시험용) */
function draw(canvas, model, opts = {}) {
  if (model.style === 'mag') return drawMag(canvas, model, opts);
  if (model.style === 'ovl') return drawOvl(canvas, model, opts);   // 1.1 카드 A
  if (model.style === 'rcpt') return drawRcpt(canvas, model, opts);   // 1.1 카드 B
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');
  const Lo = layout(ctx, model), F = Lo.F, only = !!opts.textOnly;
  ctx.clearRect(0, 0, W, H);
  if (!only) {
    // 바탕: 사진(꽉 채워 자르기) 또는 검정 고무
    const ph = model.photo;
    const iw = ph && (ph.naturalWidth || ph.width), ih = ph && (ph.naturalHeight || ph.height);
    if (ph && iw && ih) {
      const s = Math.max(W / iw, H / ih), dw = iw * s, dh = ih * s;
      ctx.fillStyle = '#111'; ctx.fillRect(0, 0, W, H);
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(ph, (W - dw) / 2, (H - dh) / 2, dw, dh);
    } else {
      ctx.fillStyle = RUBBER; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = ctx.createPattern(getTiles().rubber, 'repeat'); ctx.fillRect(0, 0, W, H);
    }
    // 라벨 쪽만 살짝 어둡게(검정 → 투명, 색 그라데이션 아님)
    const g = model.pos === 'up' ? ctx.createLinearGradient(0, 0, 0, 820) : ctx.createLinearGradient(0, 1100, 0, H);
    g.addColorStop(0, model.pos === 'up' ? 'rgba(0,0,0,.35)' : 'rgba(0,0,0,0)');
    g.addColorStop(1, model.pos === 'up' ? 'rgba(0,0,0,0)' : 'rgba(0,0,0,.35)');
    ctx.fillStyle = g; ctx.fillRect(0, model.pos === 'up' ? 0 : 1100, W, 820);
    // 로고: 빡핏 엠블럼 스티커(−2도). 흰 테두리가 둘려 있어 종이 라벨 없이 그림자만(제목·운동 라벨과 같은 그림자)
    const lg = Lo.logo;
    if (logoImg) {
      ctx.save(); ctx.translate(lg.x + lg.w / 2, lg.y + lg.h / 2); ctx.rotate(rad(-2)); ctx.translate(-lg.w / 2, -lg.h / 2);
      ctx.shadowColor = 'rgba(0,0,0,.38)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(logoImg, 0, 0, lg.w, lg.h);
      ctx.restore();
    }
  }
  // 11판: 날짜·운동 시간 종이 띠(+1.5도)
  const sp = Lo.strip;
  if (sp) {
    ctx.save(); ctx.translate(sp.x + sp.w / 2, sp.y + sp.h / 2); ctx.rotate(rad(sp.tilt)); ctx.translate(-sp.w / 2, -sp.h / 2);
    if (!only) paperRect(ctx, sp.w, sp.h, ['rgba(0,0,0,.35)', 12, 6]);
    const lh = sp.fs * 1.15;
    text(ctx, F.name, sp.fs, only ? '#000' : INK, sp.text, 24, (sp.h - lh) / 2 + baseIn(F.name.m, sp.fs, lh));
    ctx.restore();
  }
  // 제목 종이(−2도, 왼쪽 가운데 기준)
  const hr = Lo.hero, hy = Lo.heroY;
  ctx.save(); ctx.translate(56, hy + hr.h / 2); ctx.rotate(rad(-2)); ctx.translate(0, -hr.h / 2);
  if (!only) paperRect(ctx, hr.w, hr.h, ['rgba(0,0,0,.40)', 18, 8]);
  let x = 34;
  const k = hr.k;
  if (hr.pre) { text(ctx, F.title, 104 * k, only ? '#000' : INK, hr.pre, x, hr.base); x += hr.pw; }
  text(ctx, F.num, 206 * k, only ? '#000' : RED, hr.num, x, hr.base); x += hr.nw;
  if (hr.post) text(ctx, F.title, 104 * k, only ? '#000' : INK, hr.post, x + (hr.qw - measure(ctx, F.title, 104 * k, hr.post)), hr.base);
  ctx.restore();
  // 운동 라벨
  for (const o of Lo.list.out) {
    const ox = 56 + o.x, oy = Lo.listY + o.y;
    ctx.save(); ctx.translate(ox + o.w / 2, oy + o.h / 2); ctx.rotate(rad(o.tilt)); ctx.translate(-o.w / 2, -o.h / 2);
    if (!only) paperRect(ctx, o.w, o.h, ['rgba(0,0,0,.35)', 12, 6]);
    const [pt, , , pl] = o.pad;
    const ny = pt + (o.inner - o.lh) / 2;
    text(ctx, o.fnt || F.name, o.fs, only ? '#000' : INK, o.name, pl, ny + baseIn((o.fnt || F.name).m, o.fs, o.lh));
    if (o.pr) {   // 8판: 이름 바로 뒤 PR 딱지
      const bx = pl + measure(ctx, o.fnt || F.name, o.fs, o.name) + PRB.gap, by = pt + (o.inner - PRB.h) / 2;
      if (!only) { ctx.fillStyle = INK; ctx.fillRect(bx, by, o.pw, PRB.h); }
      text(ctx, F.name, PRB.fs, only ? '#000' : PAPER, o.pr, bx + PRB.px, by + (PRB.h - PRB.fs) / 2 + baseIn(F.name.m, PRB.fs, PRB.fs));
      o.prBox = { x: bx, y: by, w: o.pw, h: PRB.h };
    }
    if (o.sets) {
      const bx = o.w - o.pad[1] - o.sw, by = pt + (o.inner - 49) / 2;
      if (!only) { ctx.fillStyle = RED; ctx.fillRect(bx, by, o.sw, 49); }
      text(ctx, F.name, 36, only ? '#000' : '#FFFFFF', o.sets, bx + 12, by + 7 + baseIn(F.name.m, 36, 36));
    }
    ctx.restore();
  }
  return {
    tier: Lo.tier, k: Lo.k, shown: Lo.shown, rest: Lo.rest, top: Lo.top, bottom: Lo.bottom,
    sizes: Lo.list.out.map((o) => o.fs), names: Lo.list.out.map((o) => o.name), texts: Lo.texts, logo: Lo.logo,
    // 8판 시험용: 라벨마다 자리(기울기 전, 묶음 왼쪽 위 기준)와 PR 딱지·세트 딱지 자리(라벨 안 기준)
    labels: Lo.list.out.map((o) => ({ x: 56 + o.x, y: Lo.listY + o.y, w: o.w, h: o.h, tilt: o.tilt, pad: o.pad, name: o.name, pr: o.prBox || null, sets: o.sets ? { x: o.w - o.pad[1] - o.sw, w: o.sw } : null })),
    hero: { w: hr.w, h: hr.h, y: hy }, style: 'sticker', mascot: Lo.mascot, strip: Lo.strip
  };
}

/* ───────── 11판 다크 매거진 ─────────
   검정(#0E0E0E) + 고무 점박이. 사진이 있으면 꽉 채운 뒤 검게 덮어(58%) 글자가 읽히게, 아래로 갈수록 더 어둡게(검정 → 투명, 색 그라데이션 아님).
   왼쪽 72px부터: 310 BBAKFIT·날짜 / 336 줄 / 412 빨간 'N번째 오운완' / 726 큰 숫자 + 단위 / 840 설명(큰 숫자의 쉼표가 덮지 않게) / 884 줄 / 세 칸 숫자 / 1074 줄 / 1144부터 목록(오른쪽 270px은 원판 불씨 자리).
   큰 숫자·세 칸 숫자는 GymNum(Archivo 좁은 판), 한글·가나·한자는 그 언어 카드 글꼴로 이어진다 */
const MAG = { L: 72, R: W - 72, ACC: '#E5483D', INK2: '#F4F2EE', GREY: '#A9A7A1', BG: '#0E0E0E' };
function drawMag(canvas, model, opts = {}) {
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d'), F = fonts(model.lang), only = !!opts.textOnly, M = model.mag || {};
  const NUM = { fam: `"GymNum",${F.name.fam}`, w: 800 }, { L, R } = MAG, CW = R - L, texts = [];
  const C = (c) => (only ? '#000' : c);
  ctx.clearRect(0, 0, W, H);
  if (!only) {
    ctx.fillStyle = MAG.BG; ctx.fillRect(0, 0, W, H);
    const ph = model.photo, iw = ph && (ph.naturalWidth || ph.width), ih = ph && (ph.naturalHeight || ph.height);
    if (ph && iw && ih) {
      const sc = Math.max(W / iw, H / ih), dw = iw * sc, dh = ih * sc;
      ctx.imageSmoothingQuality = 'high'; ctx.drawImage(ph, (W - dw) / 2, (H - dh) / 2, dw, dh);
      ctx.fillStyle = 'rgba(0,0,0,.66)'; ctx.fillRect(0, 0, W, H);
      const g = ctx.createLinearGradient(0, 860, 0, H); g.addColorStop(0, 'rgba(14,14,14,0)'); g.addColorStop(1, 'rgba(14,14,14,.9)');
      ctx.fillStyle = g; ctx.fillRect(0, 860, W, H - 860);
    } else {
      ctx.save(); ctx.globalAlpha = 0.55; ctx.fillStyle = ctx.createPattern(getTiles().rubber, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
    }
  }
  const put = (f, px, color, str, x, y, align = 'left') => {
    ctx.font = fstr(f, px); ctx.fillStyle = C(color); ctx.textAlign = align; ctx.textBaseline = 'alphabetic'; ctx.fillText(str, x, y);
    const m = ctx.measureText(str), w = m.width, x0 = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x;
    texts.push({ l: x0, r: x0 + w, t: y - (m.actualBoundingBoxAscent || px * 0.8), b: y + (m.actualBoundingBoxDescent || px * 0.2) });
    return w;
  };
  const fit = (f, px, str, maxW, min) => { let p = px; while (p > min && measure(ctx, f, p, str) > maxW) p -= 2; return p; };
  const rule = (y, x0 = L, x1 = R) => { if (!only) { ctx.fillStyle = 'rgba(244,242,238,.32)'; ctx.fillRect(x0, y, x1 - x0, 3); } };
  // 맨 위: 이름·날짜
  put(NUM, 54, MAG.INK2, M.brand || 'BBAKFIT', L, 310);
  put(NUM, 40, '#D6D4CE', M.date || '', R, 308, 'right');
  rule(336);
  let np = 0, nw = 0, hero = null;
  if (M.hero) {
    // 14.2판 웨이트: 큰 숫자(총 볼륨) 자리에 큰 제목 '11월 1번째 오운완'. 말은 흰 제목 글꼴, 번호만 빨갛고 크게(사진 스티커 제목과 같은 짜임).
    // 넓이(936px)를 넘으면 같이 줄인다. 한 줄로는 0.62배보다 작아지는 긴 제목(영어·스페인어)은 띄어 쓴 자리에서 두 줄로 나눠 크게
    // ('November Workout / #2', 'Entreno #2 / de noviembre', 일본어 '11月 / 12回目の…'). 두 줄(336·884) 사이 가운데에 놓는다
    const h = M.hero, parts = [{ s: h.pre, f: F.title, big: 0, c: MAG.INK2 }, { s: h.num, f: F.num, big: 1, c: MAG.ACC }, { s: h.post, f: F.title, big: 0, c: MAG.INK2 }];
    const px = (p, k) => (p.big ? 250 : 120) * k;
    const gapOf = (a, b, k) => ((/\s$/.test(a.s) || /^\s/.test(b.s)) ? 24 : 12) * k;
    const lineW = (ln, k) => ln.reduce((w, p, i) => w + measure(ctx, p.f, px(p, k), p.s.trim()) + (i ? gapOf(ln[i - 1], p, k) : 0), 0);
    const fitK = (lines) => { let k = 1; while (lines.some((ln) => lineW(ln, k) > CW) && k > 0.4) k = +(k - 0.01).toFixed(2); return k; };
    const keep = (ln) => ln.filter((p) => p.s.trim());
    let lines = [keep(parts)], k = fitK(lines);
    // 나눌 자리: 뒷말이 띄어 쓰면 번호 뒤, 앞말이 띄어 쓰거나 달 이름(…월·…月)으로 끝나면 번호 앞. 중국어 '11月第|2次'처럼 번호와 붙은 말은 안 나눔
    const cut = parts[2].s.trim() && /^\s/.test(parts[2].s) ? 2 : parts[0].s.trim() && (/\s$/.test(parts[0].s) || /[月월]$/.test(parts[0].s.trim())) ? 1 : 0;
    if (k < 0.62 && cut) {
      const two = [keep(parts.slice(0, cut)), keep(parts.slice(cut))].filter((ln) => ln.length), k2 = two.length === 2 ? fitK(two) : 0;
      if (k2 > k) { lines = two; k = k2; }
    }
    const capH = (ln) => Math.max(...ln.map((p) => px(p, k) * (p.big ? 0.72 : 0.76))), lg = 40 * k;
    let y = 610 - (lines.reduce((a, ln) => a + capH(ln), 0) + lg * (lines.length - 1)) / 2;
    const bases = [];
    for (const ln of lines) {
      const base = Math.round(y + capH(ln)); let x = L;
      ln.forEach((p, i) => { if (i) x += gapOf(ln[i - 1], p, k); x += put(p.f, px(p, k), p.c, p.s.trim(), x, base); });
      bases.push(base); y = base + lg;
    }
    np = 250 * k; nw = Math.max(...lines.map((ln) => lineW(ln, k)));
    hero = { k, w: nw, lines: lines.length, base: bases[bases.length - 1], num: np, word: 120 * k };
  } else {
    // 'N번째 오운완'
    const kp = fit(F.title, 52, M.kicker || '', CW, 30);
    put(F.title, kp, MAG.ACC, M.kicker || '', L, 412);
    // 큰 숫자 + 단위
    const unit = M.unit || '', uw = unit ? measure(ctx, NUM, 84, unit) + 18 : 0;
    np = fit(NUM, 300, M.num || '', CW - uw, 120);
    nw = put(NUM, np, MAG.INK2, M.num || '', L, 726);
    if (unit) put(NUM, 84, MAG.INK2, unit, L + nw + 18, 726);
    const CF = M.capU ? F.user : F.name, cp = fit(CF, 44, M.cap || '', CW, 30);
    put(CF, cp, MAG.GREY, clip(ctx, CF, cp, M.cap || '', CW), L, 840);
  }
  rule(884);
  // 세 칸(14.2판: 기록 없는 칸은 앱에서 빼고 오므로 남은 칸 수로 나눔)
  const st = (M.stats || []).slice(0, 3), cw = CW / Math.max(1, st.length);
  st.forEach(([lab, val], i) => {
    const x = L + i * cw + (i ? 28 : 0), mw = cw - (i ? 28 : 0) - 12;
    put(F.name, fit(F.name, 30, lab, mw, 22), MAG.GREY, clip(ctx, F.name, 22, lab, mw), x, 944);
    const vp = fit(NUM, 72, val, mw, 36);
    put(NUM, vp, MAG.INK2, clip(ctx, NUM, vp, val, mw), x, 1024);
    if (i && !only) { ctx.fillStyle = 'rgba(244,242,238,.32)'; ctx.fillRect(L + i * cw, 914, 3, 126); }
  });
  rule(1074);
  // 목록: 6줄까지, 넘치면 '외 N'(7줄도). 14.2판: 카드 폭 전체(예전엔 오른쪽 270px을 원판 불씨 자리로 비워 스페인어·일본어 긴 이름이 '…'로 잘렸음)
  const rows = M.list || [], RW = CW, show = rows.length > 6 ? 6 : rows.length;   // 14.2판 독립 점검: 7줄이면 원판 불씨가 112px로 너무 작아져 8줄 이상처럼 6줄 + '외 1'
  let cut = 0;   // '…'로 줄인 이름 수(시험용)
  for (let i = 0; i < show; i++) {
    const [nm, val, u] = rows[i], y = 1144 + i * 66, RF = u ? F.user : F.name;
    const vw = val ? measure(ctx, NUM, 36, val) + 20 : 0, nmc = clip(ctx, RF, 40, nm, RW - vw);
    if (nmc !== nm) cut++;
    put(RF, 40, MAG.INK2, nmc, L, y);
    if (val) put(NUM, 36, MAG.GREY, val, L + RW, y, 'right');
    if (!only && i < show - 1) { ctx.fillStyle = 'rgba(244,242,238,.14)'; ctx.fillRect(L, y + 24, RW, 2); }
  }
  if (rows.length > show) put(F.name, 36, MAG.GREY, M.more ? M.more(rows.length - show) : `+${rows.length - show}`, L, 1144 + show * 66);
  // 원판 불씨(오른쪽 아래, 아래 가림 영역에 60px까지 걸쳐도 됨 — 글자가 아님). 14.2판: 목록 마지막 줄보다 아래로(줄이 많으면 그만큼 작게).
  // '외 N' 줄은 왼쪽 짧은 글자라 오른쪽 원판 불씨와 안 겹침
  let mascot = null;
  const mi = model.mascot && mascImg[model.mascot];
  if (mi) {
    const ratio = (mi.naturalHeight || mi.height) / (mi.naturalWidth || mi.width), floor = show ? 1144 + (show - 1) * 66 + 34 : 1100;
    let mw = 250, mh = Math.round(mw * ratio), my = H - BOT - mh + 30;
    if (my < floor) { my = floor; mh = Math.min(mh, H - BOT + 60 - my); mw = Math.round(mh / ratio); }
    mascot = { x: R - mw + 16, y: my, w: mw, h: mh, k: model.mascot };
    if (!only) {
      ctx.save(); ctx.translate(mascot.x + mw / 2, mascot.y + mh / 2); ctx.rotate(rad(-4)); ctx.translate(-mw / 2, -mh / 2);
      ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 10; ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(mi, 0, 0, mw, mh); ctx.restore();
    }
  }
  ctx.textAlign = 'left';
  return { style: 'mag', texts, mascot, num: { px: np, w: nw }, hero, stats: st.length, rows: show, rest: rows.length - show, cut, listBottom: show ? 1144 + (show - 1) * 66 + 14 : 1074 };
}

/* ───────── 1.1 카드 2종(2026-11-30 대표님 "기울어진 종이 스티커·빨간 숫자·빨간 박스·흰 테두리 캐릭터는 촌스러움, 인스타 스토리에 어울리게") ─────────
   A 'ovl' 투명 미니멀 오버레이(Strava·NRC 류): 사진(없으면 짙은 바탕) 위에 상자·스티커 없이 위에 작은 단색 BBAKFIT + 날짜,
     아래에 얇은 줄 + 세 칸(운동 시간 / 총 볼륨 / 세트) + 주요 종목 3~5줄. 밝은 사진에서도 읽히게 아래(와 위)에 얇은 그라데이션 막.
   B 'rcpt' 영수증·트레이닝 로그: 짙은 차콜 바탕 가운데 감열지 영수증(BBAKFIT // WORKOUT LOG, 날짜·#01, 점선, 종목별 세트×횟수 고정폭 글꼴,
     굵은 TOTAL VOLUME, 아래 바코드).
   두 카드 모두 글자는 인스타 스토리 가림 영역(위 250px·아래 300px) 밖, 넓이를 넘는 글은 글자를 줄이고 그래도 길면 끝을 '…'.
   줄이 많으면 'N종목 더'로 줄이고, 영수증이 칸보다 길면 전체를 같은 비율로 줄인다. model.ov(A)·model.rc(B)는 app.js shareModel이 만든다 */
const OV = { L: 72, R: W - 72, INK: '#FFFFFF', SUB: 'rgba(255,255,255,.74)', RULE: 'rgba(255,255,255,.5)', BG0: '#1A1B1F', BG1: '#0C0C0E' };
const RC = { BG: '#232427', PAPER: '#F3EFE5', INK: '#1C1B19', SUB: '#6E695F', W: 780 };
const MONO = { fam: '"SFMono-Regular",Menlo,Consolas,"Roboto Mono","Liberation Mono","Courier New",monospace', w: 700 };
const BOTTOM = H - BOT - 28, TOPY = TOP + 28;
function cover(ctx, ph) {
  const iw = ph && (ph.naturalWidth || ph.width), ih = ph && (ph.naturalHeight || ph.height);
  if (!iw || !ih) return false;
  const s = Math.max(W / iw, H / ih), dw = iw * s, dh = ih * s;
  ctx.imageSmoothingQuality = 'high'; ctx.drawImage(ph, (W - dw) / 2, (H - dh) / 2, dw, dh);
  return true;
}
/* 글자를 그리고 자리(시험용)를 남기는 도구 — drawMag의 put과 같은 모양 */
function putter(ctx, only, texts) {
  return (f, px, color, str, x, y, align = 'left', track = 0) => {
    ctx.font = fstr(f, px); ctx.fillStyle = only ? '#000' : color; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    const chars = Array.from(str), sp = track * px;
    const w = chars.reduce((a, ch) => a + ctx.measureText(ch).width, 0) + (track ? sp * (chars.length - 1) : 0);
    const x0 = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x;
    if (track) { let cx = x0; for (const ch of chars) { ctx.fillText(ch, cx, y); cx += ctx.measureText(ch).width + sp; } } else ctx.fillText(str, x0, y);
    const m = ctx.measureText(str);
    texts.push({ l: x0, r: x0 + w, t: y - (m.actualBoundingBoxAscent || px * 0.8), b: y + (m.actualBoundingBoxDescent || px * 0.2) });
    return w;
  };
}
const shrink = (ctx, f, px, str, maxW, min) => { let p = px; while (p > min && measure(ctx, f, p, str) > maxW) p -= 1; return p; };

function drawOvl(canvas, model, opts = {}) {
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d'), F = fonts(model.lang), only = !!opts.textOnly, O = model.ov || {}, texts = [], put = putter(ctx, only, texts);
  const NUM = { fam: `"GymNum",${F.name.fam}`, w: 800 }, NUM6 = { fam: `"GymNum",${F.name.fam}`, w: 600 }, { L, R } = OV, CW = R - L;
  ctx.clearRect(0, 0, W, H);
  if (!only) {
    if (!cover(ctx, model.photo)) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, OV.BG0); g.addColorStop(1, OV.BG1); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
    // 얇은 막: 위(로고·날짜)와 아래(숫자·목록). 사진이 밝아도 흰 글자가 읽히는 만큼만
    let g = ctx.createLinearGradient(0, 0, 0, 520); g.addColorStop(0, 'rgba(0,0,0,.42)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 520);
    g = ctx.createLinearGradient(0, 940, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.45, 'rgba(0,0,0,.5)'); g.addColorStop(1, 'rgba(0,0,0,.78)'); ctx.fillStyle = g; ctx.fillRect(0, 940, W, H - 940);
  }
  // 위: 작은 단색 BBAKFIT(글자 사이를 조금 벌림) + 날짜
  const topBase = TOPY + 44;
  put(NUM, 46, OV.INK, O.brand || 'BBAKFIT', L, topBase, 'left', 0.14);
  put(NUM6, 38, OV.SUB, O.date || '', R, topBase, 'right');
  // 아래 묶음: 아래부터 쌓는다(목록 → 세 칸 → 줄)
  const rows0 = O.rows || [], maxRows = 5, show = rows0.length > maxRows ? maxRows - 1 : rows0.length, rest = rows0.length - show;
  const RH = 64, rowsH = (show + (rest ? 1 : 0)) * RH;
  const statsH = 150, gap = 40;
  let y = BOTTOM - rowsH;
  const statTop = y - gap - statsH, ruleY = statTop - 34;
  if (!only) { ctx.fillStyle = OV.RULE; ctx.fillRect(L, ruleY, CW, 2); }
  // 세 칸: 이름(작게) 위, 숫자(크게) 아래. 칸 사이 얇은 세로줄
  const st = (O.stats || []).slice(0, 3), cw = CW / Math.max(1, st.length);
  st.forEach(([lab, val, unit], i) => {
    const x = L + i * cw + (i ? 28 : 0), mw = cw - (i ? 28 : 0) - 10;
    const lp = shrink(ctx, F.name, 30, lab, mw, 22);
    put(F.name, lp, OV.SUB, clip(ctx, F.name, lp, lab, mw), x, statTop + 34);
    const uw = unit ? measure(ctx, NUM6, 34, unit) + 8 : 0, vp = shrink(ctx, NUM, 84, val, mw - uw, 40);
    const vw = put(NUM, vp, OV.INK, clip(ctx, NUM, vp, val, mw - uw), x, statTop + 128);
    if (unit) put(NUM6, 34, OV.SUB, unit, x + vw + 8, statTop + 128);
    if (i && !only) { ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.fillRect(L + i * cw, statTop + 6, 2, statsH - 18); }
  });
  // 목록: 이름(왼쪽) · 세트×횟수(오른쪽). 줄 사이 아주 옅은 선
  let cut = 0;
  for (let i = 0; i < show; i++) {
    const [nm, val, u] = rows0[i], RF = u ? F.user : F.name, base = y + i * RH + 46;
    const vw = val ? measure(ctx, NUM6, 38, val) + 24 : 0, nmc = clip(ctx, RF, 42, nm, CW - vw);
    if (nmc !== nm) cut++;
    put(RF, 42, OV.INK, nmc, L, base);
    if (val) put(NUM6, 38, OV.SUB, val, R, base, 'right');
  }
  if (rest) put(F.name, 36, OV.SUB, O.more ? O.more(rest) : `+${rest}`, L, y + show * RH + 46);
  ctx.textAlign = 'left';
  return { style: 'ovl', texts, rows: show, rest, cut, stats: st.length, top: ruleY, bottom: y + rowsH };
}

/* 바코드: 날짜·번호로 늘 같은 무늬(씨앗) */
function barcode(ctx, x, y, w, h, seed, color) {
  let s = 0; for (const ch of String(seed)) s = (s * 31 + ch.charCodeAt(0)) % 2147483647; s = s || 7;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  ctx.fillStyle = color; let cx = x;
  ctx.fillRect(cx, y, 4, h); cx += 8; ctx.fillRect(cx, y, 4, h); cx += 10;   // 앞 지킴 막대
  while (cx < x + w - 22) { const bw = 2 + Math.floor(r() * 4) * 2, gp = 3 + Math.floor(r() * 3) * 2; ctx.fillRect(cx, y, Math.min(bw, x + w - 22 - cx), h - (r() < 0.08 ? 10 : 0)); cx += bw + gp; }
  cx = x + w - 12; ctx.fillRect(cx, y, 4, h); ctx.fillRect(cx - 10, y, 4, h);   // 뒤 지킴 막대
}
function zigzag(ctx, x, y, w, h, tooth) {
  ctx.beginPath(); ctx.moveTo(x, y + tooth);
  for (let i = 0, n = Math.round(w / (tooth * 2)), d = w / n; i < n; i++) { ctx.lineTo(x + i * d + d / 2, y); ctx.lineTo(x + (i + 1) * d, y + tooth); }
  ctx.lineTo(x + w, y + h - tooth);
  for (let i = 0, n = Math.round(w / (tooth * 2)), d = w / n; i < n; i++) { ctx.lineTo(x + w - i * d - d / 2, y + h); ctx.lineTo(x + w - (i + 1) * d, y + h - tooth); }
  ctx.closePath();
}
function drawRcpt(canvas, model, opts = {}) {
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d'), F = fonts(model.lang), only = !!opts.textOnly, Rc = model.rc || {}, texts = [], put = putter(ctx, only, texts);
  ctx.clearRect(0, 0, W, H);
  if (!only) {
    ctx.fillStyle = RC.BG; ctx.fillRect(0, 0, W, H);
    if (cover(ctx, model.photo)) { ctx.fillStyle = 'rgba(30,31,34,.84)'; ctx.fillRect(0, 0, W, H); }
  }
  // 줄 목록: 8줄까지, 넘치면 7줄 + 'N종목 더'
  const rows0 = Rc.rows || [], maxRows = 8, show = rows0.length > maxRows ? maxRows - 1 : rows0.length, rest = rows0.length - show;
  const extra = (Rc.extra || []).slice(0, 3);
  // 1배 크기로 높이를 재고, 칸(위 250·아래 300 사이)을 넘으면 k배로 줄인다
  const PAD = 56, TOOTH = 14;
  const hOf = (k) => {
    let h = TOOTH + (60 + 56 + 48) * k;   // 톱니 · 제목 · 날짜 줄 · 점선
    for (let i = 0; i < show; i++) h += (rows0[i][2] ? 92 : 58) * k;   // 종목 줄(무게 줄이 있으면 더)
    if (rest) h += 52 * k;
    h += (44 + 76) * k + extra.length * 46 * k + 40 * k + (10 + 120 + 46) * k + 44 * k + TOOTH;   // 점선 · TOTAL · 시간·세트 · 점선 · 바코드 · 아랫줄 · 톱니
    return h;
  };
  const room = BOTTOM - TOPY;
  let k = 1; while (hOf(k) > room && k > 0.6) k = +(k - 0.02).toFixed(2);
  const CH = hOf(k), CWd = RC.W, x0 = (W - CWd) / 2, y0 = Math.round(TOPY + (room - CH) / 2), L = x0 + PAD, R = x0 + CWd - PAD, IW = R - L;
  if (!only) {
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18;
    zigzag(ctx, x0, y0, CWd, CH, TOOTH); ctx.fillStyle = RC.PAPER; ctx.fill(); ctx.restore();
    ctx.save(); zigzag(ctx, x0, y0, CWd, CH, TOOTH); ctx.clip(); ctx.globalAlpha = 0.5; ctx.fillStyle = ctx.createPattern(getTiles().paper, 'repeat'); ctx.fillRect(x0, y0, CWd, CH); ctx.restore();
  }
  const dash = (y) => { if (only) return; ctx.save(); ctx.strokeStyle = RC.SUB; ctx.lineWidth = 2; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(L, y); ctx.lineTo(R, y); ctx.stroke(); ctx.restore(); };
  let y = y0 + TOOTH;
  // 제목
  y += 60 * k; const hp = shrink(ctx, MONO, Math.round(40 * k), Rc.head || 'BBAKFIT // WORKOUT LOG', IW, 22);
  put(MONO, hp, RC.INK, Rc.head || 'BBAKFIT // WORKOUT LOG', x0 + CWd / 2, y, 'center');
  // 날짜 · #01
  y += 56 * k; put(MONO, Math.round(32 * k), RC.SUB, Rc.date || '', L, y); put(MONO, Math.round(32 * k), RC.INK, Rc.no || '', R, y, 'right');
  y += 28 * k; dash(y); y += 20 * k;
  // 종목: 이름(왼쪽) · 세트×횟수(오른쪽, 고정폭), 아래 작은 줄(무게)
  let cut = 0;
  const NP = Math.round(36 * k), VP = Math.round(34 * k), SP = Math.round(28 * k);
  for (let i = 0; i < show; i++) {
    const [nm, val, sub, u] = rows0[i], RF = u ? F.user : F.name;
    y += 48 * k;
    const vw = val ? measure(ctx, MONO, VP, val) + 20 : 0, nmc = clip(ctx, RF, NP, nm, IW - vw);
    if (nmc !== nm) cut++;
    put(RF, NP, RC.INK, nmc, L, y);
    if (val) put(MONO, VP, RC.INK, val, R, y, 'right');
    if (sub) { y += 34 * k; put(MONO, SP, RC.SUB, clip(ctx, MONO, SP, sub, IW), L, y); }
    y += 10 * k;
  }
  if (rest) { y += 44 * k; put(F.name, Math.round(30 * k), RC.SUB, Rc.more ? Rc.more(rest) : `+${rest}`, L, y); y += 8 * k; }
  y += 24 * k; dash(y); y += 20 * k;
  // TOTAL VOLUME(굵게, 크게)
  const [tl, tv] = Rc.total || ['TOTAL VOLUME', '—'];
  y += 62 * k;
  const tlp = Math.round(34 * k), tlw = put(MONO, tlp, RC.INK, tl, L, y), MONO8 = { fam: MONO.fam, w: 800 }, tvp = shrink(ctx, MONO8, Math.round(60 * k), tv, IW - tlw - 24, 26);
  put(MONO8, tvp, RC.INK, clip(ctx, MONO8, tvp, tv, IW - tlw - 24), R, y, 'right');   // 2차 독립 점검: 직접 적은 긴 WOD 결과가 머리글 위로 넘치지 않게
  y += 14 * k;
  for (const [a, b] of extra) { y += 46 * k; put(MONO, Math.round(30 * k), RC.SUB, a, L, y); put(MONO, Math.round(30 * k), RC.INK, b, R, y, 'right'); }
  y += 26 * k; dash(y); y += 14 * k;
  // 바코드 + 아래 한 줄(그달 몇 번째 오운완)
  const bh = Math.round(120 * k), bw = Math.min(IW, 560);
  if (!only) barcode(ctx, x0 + (CWd - bw) / 2, y + 10 * k, bw, bh, `${Rc.date}${Rc.no}`, RC.INK);
  y += 10 * k + bh + 46 * k;
  // 맨 아래 줄은 제목 글꼴(검은고딕)이 작게 뭉쳐 보여서(11/30 대표님) 산세리프 굵게(운동 이름과 같은 글꼴)
  const fp = shrink(ctx, F.name, Math.round(32 * k), Rc.foot || '', IW, 20);
  if (Rc.foot) put(F.name, fp, RC.INK, clip(ctx, F.name, fp, Rc.foot, IW), x0 + CWd / 2, y, 'center');
  ctx.textAlign = 'left';
  return { style: 'rcpt', texts, rows: show, rest, cut, k, card: { x: x0, y: y0, w: CWd, h: CH } };
}

/* 고른 사진을 카드 크기(1080×1920)로 한 번만 꽉 채워 잘라 둔다. 폰 사진(1,200만 화소)을 라벨을 누를 때마다 다시 줄이지 않게.
   사진의 회전 정보(EXIF)는 브라우저가 그릴 때 따른다 */
function fitPhoto(img) {
  const iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
  if (!iw || !ih) return null;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'), s = Math.max(W / iw, H / ih), dw = iw * s, dh = ih * s;
  g.imageSmoothingQuality = 'high';
  g.drawImage(img, (W - dw) / 2, (H - dh) / 2, dw, dh);
  return c;
}

window.GymShare = { W, H, TOP, BOT, ready, draw, fitPhoto, tier: TIER };
})();
