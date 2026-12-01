/* 빡핏 저장 부품(14판, 2026-11-24). 계획: docs/PLAN.md '저장 설계 실행 계획', 자료 설명서: apps/gym/DATA.md
   - 앱(Capacitor, @capacitor/filesystem 있음): 앱 전용 폴더(Directory DATA, 다른 앱이 못 봄)에 파일로 저장한다.
     profile.json 1개(설정·단계·무게 기록 등) + 달마다 log-2026-11.json(그달 운동 기록). 웹 저장 칸(localStorage)은 빨리 여는 사본으로 같이 둔다.
   - 미리보기(폰 링크·웹): 파일 기능이 없어서 지금처럼 웹 저장 칸만 쓴다. 그래서 미리보기에도 '기록 내보내기'가 있다.
   - 파일이 깨지지 않게: ① 새 내용을 .tmp에 다 쓰고 ② 지금 파일을 .bak으로 남기고 ③ .tmp를 지금 파일 이름으로 바꾼다.
     읽을 때는 지금 파일 → .tmp(다 쓴 것만) → .bak 순서로 처음 읽히는 것을 쓴다.
   - 바뀐 파일만 다시 쓴다(지난번에 쓴 글자와 같으면 건너뜀). 세트를 체크할 때마다 저장해도 그달 파일 1개 + profile만 바뀐다.
   - 옛 자료(웹 저장 칸)는 복사만 하고 지우지 않는다. 처음 옮긴 뒤 개수를 다시 읽어 맞는지 보고, 틀리면 파일 저장을 끄고 옛 방식으로 계속한다.
   - 지우기(11/26 독립 점검 — 개인정보처리방침의 '모두 지우기'·'몸 정보 지우기' 문장과 맞춤, apps/gym/DATA.md 7번):
     ① 달 목록에서 빠진 달 파일은 .bak·.tmp까지 지운다(profile을 다 쓴 뒤. 이번 실행 첫 저장 때는 폴더를 한 번 훑어 남은 것도)
     ② wipe(): bbakfit/ 폴더를 통째로 비운 뒤 새 상태만 쓴다
     ③ profile의 erasedAt(앱이 개인 정보를 지운 시각)이 지금 파일과 다르면 옛 판을 .bak으로 남기지 않고 .bak도 새 판으로 쓴다
   시험: tests/store.js(저장 도중 멈춤, 10년치, 같은 파일 두 번 가져오기, kg↔lb 왕복, 지우기 뒤 남은 파일) */
(function (root) {
  'use strict';
  const DIR = 'DATA', BASE = 'bbakfit/';
  const monthOf = (day) => { const d = new Date(day * 864e5); return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`; };

  /* 상태 하나 → 파일 여러 개. sessions·acts는 달마다, 나머지는 profile */
  function split(state) {
    const logs = {};
    const put = (k, x) => { const m = monthOf(x.day), f = `log-${m}.json`; (logs[f] = logs[f] || { v: 1, month: m, sessions: [], acts: [] })[k].push(x); };
    for (const x of state.sessions || []) put('sessions', x);
    for (const a of state.acts || []) put('acts', a);
    const profile = Object.assign({}, state, { sessions: undefined, acts: undefined, months: Object.values(logs).map((L) => L.month).sort(), count: (state.sessions || []).length + (state.acts || []).length });
    delete profile.sessions; delete profile.acts;
    return Object.assign({ 'profile.json': profile }, logs);
  }
  /* 파일 여러 개 → 상태 하나. 같은 달 안 순서는 쓴 순서 그대로, 달은 이름순 */
  function join(profile, logs) {
    const s = Object.assign({}, profile, { sessions: [], acts: [] });
    for (const m of (profile.months || []).slice().sort()) { const L = logs[m]; if (!L) continue; s.sessions.push(...(L.sessions || [])); s.acts.push(...(L.acts || [])); }
    delete s.months; delete s.count;
    return s;
  }

  /* fs: { read(path) → 글자 | null, write(path, 글자), rename(from, to), remove(path) } (모두 Promise). 앱은 capFs(), 시험은 메모리 가짜
     있으면 씀: list(폴더) → 그 안 파일 이름들, rmdir(폴더) → 폴더째 지움 */
  const DIRNAME = BASE.slice(0, -1);
  const LOG_RE = /^log-(\d{4}-\d{2})\.json(?:\.tmp|\.bak)?$/;
  /* 파일 글자 속 erasedAt(지운 시각). 없으면 0, 읽을 수 없으면 -1(어느 쪽과도 다르게) */
  function eraseOf(t) { if (t.indexOf('"erasedAt"') < 0) return 0; try { const o = JSON.parse(t); return (o && o.erasedAt) || 0; } catch (e) { return -1; } }
  function makeStore(fs) {
    const last = {};   // 지난번에 쓴 글자(바뀐 파일만 다시 쓰기)
    let queue = Promise.resolve(), timer = 0, pending = null, swept = false;
    async function tryRead(p) { try { const t = await fs.read(BASE + p); if (t == null || t === '') return null; return JSON.parse(t); } catch (e) { return null; } }
    async function readJSON(p) { for (const q of [p, p + '.tmp', p + '.bak']) { const v = await tryRead(q); if (v) return v; } return null; }
    /* keep(옛 글자) → true면 옛 판을 .bak으로, false면 .bak도 새 판으로(옛 판에 지운 정보가 있을 때) */
    async function safeWrite(p, text, keep) {
      const f = BASE + p;
      await fs.write(f + '.tmp', text);                         // ① 새 내용을 임시 파일에 다 씀
      let old = null; try { old = await fs.read(f); } catch (e) { old = null; }
      if (keep && !keep(old)) await fs.write(f + '.bak', text);   // ② 지운 뒤 처음 쓰는 profile: .bak도 새 판(옛 판을 남기지 않음)
      else if (old != null && old !== '') await fs.write(f + '.bak', old);   // ② 바로 전 판을 .bak으로
      try { await fs.remove(f); } catch (e) { /* 처음 쓰는 파일 */ }
      await fs.rename(f + '.tmp', f);                            // ③ 이름 바꿔 덮기
    }
    /* bbakfit/ 안 파일 이름. 목록 기능이 없거나 실패하면 null */
    async function list() {
      if (!fs.list) return null;
      try { const r = await fs.list(DIRNAME); return Array.isArray(r) ? r.filter((n) => typeof n === 'string' && n && !n.includes('/')) : null; } catch (e) { return null; }
    }
    async function drop(n) { try { await fs.remove(BASE + n); } catch (e) { /* 없는 파일 */ } }
    /* ① 달 목록(months)에 없는 달 파일과 그 .bak·.tmp 지우기. 목록 기능이 없으면 아는 이름(gone)만 */
    async function prune(months, gone) {
      const names = (await list()) || gone.flatMap((p) => [p, p + '.tmp', p + '.bak']);
      for (const n of names) {
        const m = LOG_RE.exec(n);
        if (!m || months.has(m[1])) continue;
        await drop(n); delete last[`log-${m[1]}.json`];   // 그달이 다시 생기면 새로 쓰게
      }
    }
    async function writeAll(state) {
      const files = split(state), names = Object.keys(files).filter((p) => p !== 'profile.json');
      const erased = files['profile.json'].erasedAt || 0;
      for (const p of names.concat(['profile.json'])) {   // 달 파일 먼저, profile(달 목록·개수)은 마지막
        const text = JSON.stringify(files[p]);
        if (last[p] === text) continue;
        await safeWrite(p, text, p === 'profile.json' ? (old) => old != null && old !== '' && eraseOf(old) === erased : null); last[p] = text;
      }
      // 빠진 달 정리: profile(새 달 목록)을 다 쓴 뒤라 도중에 멈춰도 읽는 쪽은 안 깨짐. 이번 실행 첫 저장 때는 폴더를 한 번 훑음(지난번에 멈춰 남은 것)
      const gone = Object.keys(last).filter((p) => /^log-/.test(p) && !(p in files));
      if (!swept || gone.length) { swept = true; await prune(new Set(files['profile.json'].months), gone); }
      return files['profile.json'].count;
    }
    /* ② 모두 지우기: 폴더째(rmdir) → 남은 것이 보이면 하나씩 → 목록 기능도 없으면 아는 이름(지난번 쓴 것 + profile 세 판의 달 목록)을 하나씩 */
    async function wipeFiles() {
      let gone = false;
      if (fs.rmdir) { try { await fs.rmdir(DIRNAME); gone = true; } catch (e) { gone = false; } }
      let names = await list();
      if (!names && !gone) {
        const base = new Set(['profile.json'].concat(Object.keys(last)));
        for (const q of ['profile.json', 'profile.json.tmp', 'profile.json.bak']) { const p = await tryRead(q); if (p && Array.isArray(p.months)) for (const m of p.months) base.add(`log-${m}.json`); }
        names = [...base].flatMap((p) => [p, p + '.tmp', p + '.bak']);
      }
      for (const n of names || []) await drop(n);
      for (const k of Object.keys(last)) delete last[k];
    }
    /* state를 주면 비운 뒤 그것만 씀. null이면 비우기만(파일 저장을 끈 실행). 기다리던 저장(saveSoon)은 버림 */
    function wipe(state) {
      clearTimeout(timer); pending = null;
      queue = queue.then(async () => { await wipeFiles(); swept = true; if (state) await writeAll(state); }).catch((e) => { if (root.console) console.warn('파일 지우기 실패', e); });
      return queue;
    }
    async function load() {
      const profile = await readJSON('profile.json'); if (!profile || typeof profile !== 'object') return null;
      const logs = {};
      for (const m of profile.months || []) { const L = await readJSON(`log-${m}.json`); if (L) logs[m] = L; }
      const s = join(profile, logs);
      for (const [p, v] of Object.entries(split(s))) last[p] = JSON.stringify(v);
      s._fileCount = profile.count; s._loadedCount = s.sessions.length + s.acts.length;   // 개수 확인용(app.js가 읽고 지움)
      return s;
    }
    /* 저장은 차례대로(겹쳐 쓰지 않게). soon은 0.3초 모아서 한 번 */
    function save(state) { queue = queue.then(() => writeAll(state)).catch((e) => { if (root.console) console.warn('파일 저장 실패', e); }); return queue; }
    function saveSoon(state) { pending = state; clearTimeout(timer); timer = setTimeout(() => { const s = pending; pending = null; if (s) save(s); }, 300); }
    function flush() { clearTimeout(timer); if (pending) { const s = pending; pending = null; return save(s); } return queue; }
    /* 처음 옮기기: 쓰고 → 다시 읽어 개수 확인. 틀리면 false(앱은 옛 방식으로 계속, 옛 자료는 그대로) */
    async function migrate(state) {
      await save(state);
      const back = await load(), want = (state.sessions || []).length + (state.acts || []).length;
      return !!back && back._loadedCount === want;
    }
    return { load, save, saveSoon, flush, migrate, wipe, split, join };
  }

  /* 앱 틀의 파일 기능(@capacitor/filesystem). 없으면 null(미리보기) */
  function capFs() {
    const C = root.Capacitor, F = C && C.Plugins && C.Plugins.Filesystem;
    if (!F || !(C.isNativePlatform ? C.isNativePlatform() : true)) return null;
    return {
      read: (path) => F.readFile({ path, directory: DIR, encoding: 'utf8' }).then((r) => (r && typeof r.data === 'string' ? r.data : null)).catch(() => null),
      write: (path, data) => F.writeFile({ path, data, directory: DIR, encoding: 'utf8', recursive: true }),
      rename: (from, to) => F.rename({ from, to, directory: DIR, toDirectory: DIR }),
      remove: (path) => F.deleteFile({ path, directory: DIR }),
      list: (path) => F.readdir({ path, directory: DIR }).then((r) => ((r && r.files) || []).map((f) => (typeof f === 'string' ? f : f && f.type !== 'directory' ? f.name : null)).filter(Boolean)),
      rmdir: (path) => F.rmdir({ path, directory: DIR, recursive: true })
    };
  }
  const forApp = () => { const fs = capFs(); return fs ? makeStore(fs) : null; };

  /* 내보내기·가져오기(구조 1판). 파일 = { app, format, exportedAt, state }. 가져오기는 합치기: 같은 id는 건너뜀 */
  function exportObj(state, now) { return { app: 'bbakfit', format: 1, exportedAt: new Date(now || Date.now()).toISOString(), state }; }
  function exportName(now) { const d = new Date(now || Date.now()), p = (x) => String(x).padStart(2, '0'); return `bbakfit_backup_${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}.json`; }
  function readExport(text) {
    let o = null; try { o = JSON.parse(String(text || '').replace(/^﻿/, '')); } catch (e) { return null; }
    if (!o || o.app !== 'bbakfit' || !o.state || typeof o.state !== 'object' || o.state.v !== 1) return null;
    return o.state;
  }
  /* cur·inc: 같은 단위로 맞춘 정리된 상태. 돌려주는 값: { added, skipped } (cur을 바꿈)
     - 기록(sessions·acts): id가 없던 것만 더하고 날짜 순으로 다시 줄 세움
     - 동작별 무게(moves): 없던 동작은 더하고, 있으면 마지막 기록 날이 더 늦은 쪽 */
  function merge(cur, inc) {
    let added = 0, skipped = 0;
    for (const k of ['sessions', 'acts']) {
      const have = new Set((cur[k] || []).map((x) => x.id));
      for (const x of inc[k] || []) { if (x.id && have.has(x.id)) { skipped++; continue; } cur[k].push(x); have.add(x.id); added++; }
      cur[k].sort((a, b) => a.day - b.day || (a.at || 0) - (b.at || 0));
    }
    const lastDay = (m) => (m && m.log && m.log.length ? m.log[m.log.length - 1].day : -1);
    for (const [id, m] of Object.entries(inc.moves || {})) if (!cur.moves[id] || lastDay(m) > lastDay(cur.moves[id])) cur.moves[id] = m;
    return { added, skipped };
  }
  function uuid() {
    try { if (root.crypto && root.crypto.randomUUID) return root.crypto.randomUUID(); } catch (e) { /* 아래로 */ }
    const b = new Uint8Array(16);
    try { root.crypto.getRandomValues(b); } catch (e) { for (let i = 0; i < 16; i++) b[i] = Math.floor(Math.random() * 256); }
    b[6] = (b[6] & 15) | 64; b[8] = (b[8] & 63) | 128;
    const h = [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
    return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
  }

  const API = { makeStore, forApp, split, join, monthOf, exportObj, exportName, readExport, merge, uuid };
  if (typeof module === 'object' && module.exports) module.exports = API; else root.GymStore = API;
})(typeof window !== 'undefined' ? window : globalThis);
