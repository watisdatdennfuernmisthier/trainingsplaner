{
const D = window.TP_DATA, SL = D.SLOTS, TY = D.TYPES;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const col = g => `var(--${g})`;
const LKEY = 'tp2-state';

// ---------- Piktogramme ----------
const S = 'fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"';
const IC = {
 plus:`<svg viewBox="0 0 40 40" ${S}><path d="M20 8v24M8 20h24"/></svg>`,
 db:`<svg viewBox="0 0 40 40" ${S}><path d="M10 13v14M15 10v20M25 10v20M30 13v14M15 20h10M6 17v6M34 17v6"/></svg>`,
 bar:`<svg viewBox="0 0 40 40" ${S}><path d="M4 6h32M14 6v6M26 6v6"/><circle cx="20" cy="14" r="3"/><path d="M14 12l6 6 6-6M20 18v9M20 27l-4 8M20 27l4 8"/></svg>`,
 book:`<svg viewBox="0 0 40 40" ${S}><path d="M7 9h10a3 3 0 0 1 3 3v21a3 3 0 0 0-3-3H7zM33 9H23a3 3 0 0 0-3 3v21a3 3 0 0 1 3-3h10z"/></svg>`,
 save:`<svg viewBox="0 0 40 40" ${S}><path d="M12 7h16v27l-8-6-8 6z"/></svg>`,
 grip:`<svg width="16" height="16" viewBox="0 0 14 14" fill="currentColor"><circle cx="4" cy="3" r="1.4"/><circle cx="10" cy="3" r="1.4"/><circle cx="4" cy="7" r="1.4"/><circle cx="10" cy="7" r="1.4"/><circle cx="4" cy="11" r="1.4"/><circle cx="10" cy="11" r="1.4"/></svg>`,
 ok:`<svg viewBox="0 0 14 14" fill="none" stroke="#7ee0b5" stroke-width="2" stroke-linecap="round"><path d="M2.5 7.5l3 3 6-7"/></svg>`,
 no:`<svg viewBox="0 0 14 14" stroke="#ff6b5a" stroke-width="2" stroke-linecap="round"><path d="M3 3l8 8M11 3l-8 8"/></svg>`,
 beine:`<svg viewBox="0 0 40 40" ${S}><circle cx="18" cy="7" r="3"/><path d="M18 10l2 10M10 14h16M20 20l-7 4 3 10M20 20l8 3-2 11"/></svg>`,
 huefte:`<svg viewBox="0 0 40 40" ${S}><circle cx="7" cy="27" r="3"/><path d="M10 28l10-5 8 3M28 26l2 8M4 34h32M20 23l-1-4h10"/></svg>`,
 brust:`<svg viewBox="0 0 40 40" ${S}><path d="M6 28h28M10 28v6M30 28v6M8 16h24M12 13v6M28 13v6"/><path d="M16 16v6M24 16v6"/></svg>`,
 oben:`<svg viewBox="0 0 40 40" ${S}><path d="M4 6h32M13 6l3 9M27 6l-3 9"/><circle cx="20" cy="12" r="3"/><path d="M15 16h10l-1 10h-8zM17 26l-1 9M23 26l1 9"/></svg>`,
 rudern:`<svg viewBox="0 0 40 40" ${S}><circle cx="12" cy="10" r="3"/><path d="M12 13l4 10h10M16 23l-4 11M16 18l8-2h10M4 34h32"/></svg>`,
 schulter:`<svg viewBox="0 0 40 40" ${S}><circle cx="20" cy="8" r="3"/><path d="M20 11v14M6 14h28M20 25l-4 10M20 25l4 10M5 11v6M35 11v6"/></svg>`,
 sdruck:`<svg viewBox="0 0 40 40" ${S}><circle cx="20" cy="15" r="3"/><path d="M20 18v10M12 6v6l5 4M28 6v6l-5 4M8 6h8M24 6h8M20 28l-4 7M20 28l4 7"/></svg>`,
 core:`<svg viewBox="0 0 40 40" ${S}><path d="M13 7h14v26H13zM13 16h14M13 24h14M20 7v26"/></svg>`,
 bizeps:`<svg viewBox="0 0 40 40" ${S}><path d="M8 32l9-6 4-11M17 26c5 0 9-3 11-8M21 15c-2-3-1-7 3-8"/></svg>`,
 trizeps:`<svg viewBox="0 0 40 40" ${S}><path d="M14 6v14l10 12M14 20c4 1 7 3 9 6M10 6h8"/></svg>`,
 waden:`<svg viewBox="0 0 40 40" ${S}><path d="M18 5v12c4 4 4 10 1 14l5 3M6 34h28"/></svg>`
};
// Körperfigur aus Teilen; F(teil) liefert die Füllung
const fig = (back, F, cls = '') => `<svg viewBox="0 0 60 120" aria-hidden="true" class="${cls}"><circle cx="30" cy="9" r="7" ${F('head')}/>
<circle cx="16" cy="25" r="5.5" ${F('sh')}/><circle cx="44" cy="25" r="5.5" ${F('sh')}/>
${back ? `<rect x="20" y="20" width="20" height="32" rx="3" ${F('back')}/>` : `<rect x="20" y="20" width="20" height="13" rx="3" ${F('chest')}/><rect x="22" y="35" width="16" height="17" rx="3" ${F('core')}/>`}
<rect x="9" y="30" width="6" height="18" rx="3" ${F('arms')}/><rect x="45" y="30" width="6" height="18" rx="3" ${F('arms')}/>
<rect x="8" y="49" width="5" height="15" rx="2.5" ${F('fore')}/><rect x="47" y="49" width="5" height="15" rx="2.5" ${F('fore')}/>
<rect x="21" y="53" width="18" height="9" rx="3" ${F(back ? 'glute' : 'hip')}/>
<rect x="21" y="63" width="8" height="32" rx="4" ${F('thigh')}/><rect x="31" y="63" width="8" height="32" rx="4" ${F('thigh')}/>
<rect x="22" y="97" width="6" height="18" rx="3" ${F('calf')}/><rect x="32" y="97" width="6" height="18" rx="3" ${F('calf')}/></svg>`;
const PART_G = {sh:'Schultern', back:'Rücken', chest:'Brust', core:'Core', arms:'Arme', glute:'Beine', thigh:'Beine', calf:'Beine'};
// Menü-Symbole: ein Set, 48er Raster, gleiche Linienstärke, runde Enden
const MF = 'fill="#fff"', MK = 'fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"';
const MI = {
 gym:`<svg viewBox="0 0 48 48"><rect x="14" y="21.5" width="20" height="5" rx="2" ${MF}/><rect x="9" y="12" width="7" height="24" rx="2" ${MF}/><rect x="32" y="12" width="7" height="24" rx="2" ${MF}/><rect x="3" y="17" width="6" height="14" rx="2" ${MF}/><rect x="39" y="17" width="6" height="14" rx="2" ${MF}/></svg>`,
 cali:`<svg viewBox="0 0 48 48"><rect x="4" y="4.5" width="40" height="4" rx="2" ${MF}/><path d="M16.5 7l2.5 13M31.5 7L29 20M24 24v8M24 32l-4 9M24 32l4 9" ${MK}/><rect x="17" y="19" width="14" height="13" rx="4" ${MF}/><circle cx="24" cy="14.5" r="4.5" ${MF}/></svg>`,
 plan:`<svg viewBox="0 0 48 48"><rect x="10" y="8" width="28" height="34" rx="4" ${MF}/><rect x="18" y="4" width="12" height="8" rx="2.5" ${MF}/><path d="M16.5 23l3.5 3.5 6-7M16.5 33h15" fill="none" stroke="#000" stroke-opacity=".45" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
 ohne:`<svg viewBox="0 0 48 48"><rect x="3" y="39" width="42" height="4" rx="2" ${MF}/><circle cx="9" cy="20" r="4.5" ${MF}/><path d="M15 24l27 10M16 25v13" ${MK}/></svg>`,
 know:`<svg viewBox="0 0 48 48"><path d="M24 5a12 12 0 0 0-7.2 21.6c1.7 1.3 2.7 3 2.7 5V34h9v-2.4c0-2 1-3.7 2.7-5A12 12 0 0 0 24 5z" ${MF}/><rect x="19.5" y="36.5" width="9" height="3.5" rx="1.75" ${MF}/><rect x="21" y="41.5" width="6" height="3" rx="1.5" ${MF}/></svg>`
};
const body = (back, c) => fig(back, part => { const g = PART_G[part]; return g && c[g] ? `fill="${col(g)}" opacity="${Math.min(1, .35 + c[g] / 6 * .65)}"` : 'fill="#3a3a3a"'; });
// Welche Körperteile eine Übung trifft, und ob man die Figur von hinten zeigt
const SLOT_FIG = {beine:[0,['thigh']], huefte:[1,['glute','thigh']], brust:[0,['chest']], oben:[1,['back']], rudern:[1,['back']], schulter:[0,['sh']], sdruck:[0,['sh']], core:[0,['core']], bizeps:[0,['arms']], trizeps:[1,['arms']], waden:[1,['calf']]};
const mini = slot => { const [back, parts] = SLOT_FIG[slot]; return fig(back, part => parts.includes(part) ? 'fill="#fff"' : 'fill="#000" opacity=".28"', 'mini'); };

// ---------- Bildreihen-Player ----------
// Richtung der Bewegung: bei "up" ist Phase 3 oben (Ziehen, Heben), bei "down" unten (Beugen, Drücken)
const SEQ = {airsquat:'down', revlunge:'down', kneepush:'down', normliege:'down', decline:'down', archer:'down', pikeerh:'down', wallhs:'down', benchdip:'down', bridge2:'up', sofahip:'up', ytw:'up', tuerrud:'up', tischrud:'up', sphinx:'up', deadbug:'up', hollow:'up', bauchm:'up', beinstrecker:'up', bizm:'up', butterfly:'up', drehm:'up', glutem:'up', kniestation:'up', revfly:'up', scott:'up', tbar:'up', trim:'up', trioverkabel:'up', dipm:'down', klimmzug:'up', chin:'up', aussie:'up', knieheb:'up', bridge:'up', wadc:'up', beinbeuger:'up', hipm:'up', hip:'up', latzug:'up', assist:'up', kabelrud:'up', rudm:'up', khrud:'up', seitkabel:'up', seitm:'up', seit:'up', kabelcrunch:'up', curlkabel:'up', curl:'up', hammer:'up', trikabel:'up', wadm:'up', wadkh:'up', brustpresse:'up', schraegm:'up', sdm:'up', sdkh:'up', liege:'down', dips:'down', diamond:'down', pike:'down', bulgar:'down', pistol:'down', nordic:'down', wheel:'down', presse:'down', hack:'down', goblet:'down', kniebeuge:'down', rdl:'down', khbank:'down', bank:'down', schraeg:'down', triover:'down'};
const STILL = {plank:1};
const PH = {up:['Start','Kraftvoll','Kurz halten','Langsam zurück'], down:['Start','Langsam runter','Unten stabil','Kräftig zurück']};
const DUR = {up:[0.9, 0.8, 0.7, 1.6], down:[0.9, 1.6, 0.7, 0.8]}; // Sekunden je Phase
let pl = null;
function stopPlayer() { if (pl) { clearTimeout(pl.t); pl = null; } }
function startPlayer(dir) {
  const box = $('player'); if (!box) return;
  const imgs = box.querySelectorAll('img'), btns = document.querySelectorAll('[data-ph]');
  pl = {i: 0, run: !matchMedia('(prefers-reduced-motion: reduce)').matches, slow: false, t: 0};
  const show = i => { pl.i = i; imgs.forEach((im, n) => im.style.opacity = n === i ? 1 : 0); btns.forEach((b, n) => b.classList.toggle('on', n === i)); };
  const step = () => { if (!pl || !pl.run) return; show((pl.i + 1) % 4); pl.t = setTimeout(step, DUR[dir][pl.i] * 1000 * (pl.slow ? 2 : 1)); };
  const sync = () => { $('pp').textContent = pl.run ? 'Pause' : 'Abspielen'; $('pp').setAttribute('aria-label', pl.run ? 'Pause' : 'Abspielen'); };
  $('pp').onclick = () => { pl.run = !pl.run; clearTimeout(pl.t); sync(); if (pl.run) pl.t = setTimeout(step, 400); };
  $('slow').onclick = () => { pl.slow = !pl.slow; $('slow').setAttribute('aria-pressed', pl.slow); box.classList.toggle('slow', pl.slow); };
  btns.forEach((b, n) => b.onclick = () => { pl.run = false; clearTimeout(pl.t); sync(); show(n); });
  show(0); sync();
  if (pl.run) pl.t = setTimeout(step, DUR[dir][0] * 1000);
}

// ---------- Zustand ----------
let st = {view:'start', cur:null, sel:null, plans:[], prefs:{}, tr:null, logs:[]};
let n = Date.now() % 100000;
const uid = () => (n++).toString(36) + Math.random().toString(36).slice(2, 6);
const findV = (slot, id) => { for (const t in SL[slot].v) { const v = SL[slot].v[t].find(x => x.id === id); if (v) return {t, v}; } return null; };
const typesOf = slot => Object.keys(TY).filter(t => SL[slot].v[t].length);

const lvl = it => { const l = D.LADDER[it.s], i = l ? l.indexOf(it.v) : -1; return i < 0 ? '' : `Stufe ${i + 1} von ${l.length}`; };
const isO = k => k === 'ohne' || k === 'ohnek';
const prefKind = k => isO(k) ? 'ohne' : k;
function pick(slot, kind) {
  if (isO(kind)) {
    // Ohne Geräte: deine zuletzt gewählte Stufe, sonst die Startstufe
    const lad = D.LADDER[slot], p = st.prefs[slot + '|ohne'];
    const v = p && lad.includes(p.v) ? p.v : D.LSTART[slot];
    return {k: uid(), s: slot, t: 'C', v, sets: kind === 'ohnek' ? 2 : 3};
  }
  const s = SL[slot], key = slot + '|' + kind, p = st.prefs[key];
  let t = kind === 'cali' ? 'C' : (p && p.t) || D.GYMDEF[slot] || 'M';
  if (!s.v[t].length) t = typesOf(slot)[0];
  const list = s.v[t];
  let v = list[0];
  if (p && p.t === t) {
    const i = list.findIndex(x => x.id === p.v);
    if (i >= 0) v = s.rot ? list[(i + 1) % list.length] : list[i];
  }
  return {k: uid(), s: slot, t, v: v.id, sets: 3};
}
const remember = (kind, it) => { st.prefs[it.s + '|' + prefKind(kind)] = {t: it.t, v: it.v}; syncPrefs(); };

// Supersatz: zwei Partner direkt untereinander werden abwechselnd trainiert
function ssWith(items, i) {
  const a = items[i], pre = items[i - 1], nx = items[i + 1];
  const pair = (x, y) => x && y && (D.SUPERSET[x.s] === y.s || D.SUPERSET[y.s] === x.s);
  const o = pair(a, nx) ? nx : pair(pre, a) ? pre : null;
  return o ? ` · <span class="ss">Supersatz mit ${esc(SL[o.s].n)}</span>` : '';
}
function newPlan(kind) {
  // Ein Beinplatz, der von Training zu Training wechselt: Hüfte strecken, dann Beine beugen
  const leg = st.prefs.lastLeg === 'huefte' ? 'beine' : 'huefte';
  st.prefs.lastLeg = leg;
  const slots = (kind === 'cali' ? D.CALI : kind === 'ohne' ? D.OHNE : kind === 'ohnek' ? D.OHNE_KURZ : D.GYM).map(s => s === 'LEG' ? leg : s);
  st.cur = {id: null, kind, items: slots.map(s => pick(s, kind)), dirty: true};
  st.cur.items.forEach(it => remember(kind, it));
  go('plan');
}

// ---------- Speicher ----------
let db = null, ucol = null;
function saveLocal() { try { localStorage.setItem(LKEY, JSON.stringify(snapState())); } catch (e) {} }
const snapState = () => ({plans: st.plans, prefs: st.prefs, cur: st.cur, view: st.view, sel: st.sel, tr: st.tr, logs: st.logs});
function loadLocal() { try { return JSON.parse(localStorage.getItem(LKEY)) || {}; } catch (e) { return {}; } }
const clean = p => JSON.parse(JSON.stringify(p));
function syncPlan(p) { if (ucol) ucol.doc('p_' + p.id).set(clean(p)).catch(() => {}); }
function syncLog(l) { if (ucol) ucol.doc('l_' + l.id).set(clean(l)).catch(() => {}); }
function syncDel(id) { if (ucol) ucol.doc('p_' + id).delete().catch(() => {}); }
let prefT;
function syncPrefs() { clearTimeout(prefT); prefT = setTimeout(() => { if (ucol) ucol.doc('prefs').set(clean(st.prefs)).catch(() => {}); }, 800); }
async function initDb() {
  try {
    if (!window.claude || !claude.use) return;
    const [d, u] = await Promise.all([claude.use('db'), claude.use('user')]);
    if (!d || !u) return;
    const id = await u.id();
    if (!id) return;
    db = d; ucol = db.collection('data/users/' + id);
    const snap = await Promise.race([ucol.get(), new Promise((_, r) => setTimeout(() => r('timeout'), 10000))]);
    if (snap.metadata && snap.metadata.fromCache && !snap.docs.length) return;
    const plans = [], ids = new Set(), logs = [], lids = new Set();
    let prefs = null;
    snap.docs.forEach(x => { const v = x.data(); if (x.id === 'prefs') prefs = v; else if (x.id.startsWith('l_')) { if (v && v.id) { logs.push(clean(v)); lids.add(v.id); } } else if (v && v.id) { plans.push(clean(v)); ids.add(v.id); } });
    st.logs.forEach(l => { if (!lids.has(l.id)) { logs.push(l); syncLog(l); } });
    st.logs = logs.sort((a, b) => (b.ts || 0) - (a.ts || 0));
    // lokal gespeicherte Pläne, die online noch fehlen, hochladen
    st.plans.forEach(p => { if (!ids.has(p.id)) { plans.push(p); syncPlan(p); } });
    plans.sort((a, b) => (b.ts || 0) - (a.ts || 0));
    st.plans = plans;
    if (prefs) st.prefs = Object.assign({}, st.prefs, clean(prefs)); else if (Object.keys(st.prefs).length) syncPrefs();
    saveLocal(); if (st.view === 'start') render();
  } catch (e) { /* ohne Online-Speicher weiter mit lokalem Speicher */ }
}

// ---------- Toast & Rückgängig ----------
let undoFn = null, tT;
function toast(msg, undo) {
  undoFn = undo || null; $('tmsg').textContent = msg; $('undo').style.display = undo ? '' : 'none';
  $('toast').classList.add('on'); clearTimeout(tT); tT = setTimeout(() => $('toast').classList.remove('on'), 4500);
}
$('undo').onclick = () => { if (undoFn) undoFn(); undoFn = null; $('toast').classList.remove('on'); };

// ---------- Ansichten ----------
const fmtDate = ts => new Date(ts).toLocaleDateString('de-DE', {weekday: 'short', day: 'numeric', month: 'short'});
const kindName = k => k === 'cali' ? 'Calisthenics' : k === 'ohne' ? 'Ohne Geräte' : k === 'ohnek' ? 'Ohne Geräte kurz' : 'Gym';
function go(v, sel) { st.view = v; if (sel !== undefined) st.sel = sel; render(); window.scrollTo(0, 0); }

function vStart() {
  const SC = ['Schultern','Brust','Arme','Core','Rücken','Beine'];
  const saved = st.plans.map((p, i) => `<button class="t sm" data-open="${esc(p.id)}" style="background:var(--${SC[i % SC.length]})">${MI.plan}<span>${kindName(p.kind)}<small>${fmtDate(p.ts || Date.now())}</small></span></button>`).join('');
  const t = st.tr;
  return `<h1>Training</h1>
  ${t ? `<div class="tiles"><button class="t ln" data-go="train" style="background:var(--Core)">${MI.gym}<span>Training läuft<small>Seit ${fmtTime(t.ts)} · ${trDone(t)} von ${trSets(t)} Übungen · weiter</small></span></button></div>` : ''}
  <div class="tiles">
    <button class="t ln" data-new="gym" style="background:var(--Rücken)">${MI.gym}<span>Gym<small>Neuer Plan</small></span></button>
    <button class="t ln" data-new="cali" style="background:var(--Beine)">${MI.cali}<span>Calisthenics<small>Neuer Plan</small></span></button>
    <button class="t ln" data-go="ohnepick" style="background:var(--Schultern)">${MI.ohne}<span>Ohne Geräte<small>Zuhause mit Stuhl, Tür und Sofa</small></span></button>
  </div>
  <div class="lbl">Gespeichert</div>
  ${saved ? `<div class="tiles">${saved}</div>` : `<div class="empty">Noch keine Pläne gespeichert. Erstell einen neuen Plan und tippe auf Speichern.</div>`}
  <div class="lbl">Mehr</div>
  <div class="tiles"><button class="t sm" data-go="know" style="background:var(--t2)">${MI.know}<span>Wissen</span></button><button class="t sm" data-go="backup" style="background:var(--t2)">${IC.save}<span>Sichern<small>${plur(st.logs.length, 'Training', 'Trainings')}</small></span></button></div>`;
}

function coverage(items) {
  const c = {}; D.GROUPS.forEach(g => c[g] = 0);
  // Hilfsmuskeln zählen halb: Arme arbeiten bei Drücken und Ziehen mit
  const SEC = {brust:'Arme', oben:'Arme', rudern:'Arme', sdruck:'Arme'};
  items.forEach(it => { c[SL[it.s].g] += it.sets; if (SEC[it.s]) c[SEC[it.s]] += it.sets / 2; });
  D.GROUPS.forEach(g => c[g] = Math.round(c[g] * 2) / 2);
  return c;
}
function vPlan() {
  const p = st.cur; if (!p) return vStart();
  const c = coverage(p.items), sets = p.items.reduce((a, i) => a + i.sets, 0);
  const rows = p.items.map((it, i) => {
    const s = SL[it.s], f = findV(it.s, it.v);
    return `<li class="row" data-k="${it.k}"><button class="ic" data-ex="${it.k}" style="background:${col(s.g)}" aria-label="${esc(f.v.n)} öffnen">${mini(it.s)}<b>${s.g}</b></button><button class="tx" data-ex="${it.k}">${esc(f.v.n)}<small>${isO(p.kind) && lvl(it) ? lvl(it) : TY[f.t]} · <span class="nw">${it.sets} × ${esc(f.v.r)}</span>${ssWith(p.items, i)}</small></button><span class="gr" aria-label="Zum Verschieben ziehen">${IC.grip}</span></li>`;
  }).join('');
  return `<div class="top"><button class="back" data-go="start">‹ Start</button><span class="sp"></span>${p.id ? `<button class="lnk" data-delplan="1">Plan löschen</button>` : ''}</div>
  <h1>${p.id ? esc(p.name.split(' · ')[0]) : 'Dein Plan'}</h1>
  <p class="sub">${kindName(p.kind)} · ${p.items.length} Übungen · ${sets} Sätze</p>
  <div class="cov">${body(0, c)}${body(1, c)}<ul>${D.GROUPS.map(g => `<li><i style="background:${col(g)}"></i>${g}<em>${String(c[g]).replace('.', ',')} Sätze</em></li>`).join('')}</ul></div>
  ${p.items.length ? `<ul id="rows">${rows}</ul>` : `<div class="empty">Keine Übungen mehr im Plan. Tippe auf „+ Übung“.</div>`}
  <p class="note">Übung antippen für Erklärung, Variante und Austauschen. Am Griff rechts ziehen zum Umsortieren.</p>
  <div class="bar"><div><button data-go="add">+ Übung</button><button data-save="1">${p.id && !p.dirty ? 'Gespeichert' : 'Speichern'}</button>${p.items.length ? `<button class="pri" data-train="1">Training starten</button>` : ''}</div></div>`;
}

// ---------- Training ----------
const lastW = v => (st.prefs['w|' + v] || '');
const trDone = t => t.items.filter(i => i.ok).length;
const trSets = t => t.items.length;
const plur = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const fmtTime = ts => new Date(ts).toLocaleTimeString('de-DE', {hour: '2-digit', minute: '2-digit'});
function startTraining() {
  const p = st.cur; if (!p || !p.items.length) return;
  const old = st.tr;
  st.tr = {id: uid(), ts: Date.now(), kind: p.kind, plan: p.id || null,
    items: p.items.map(i => ({k: uid(), s: i.s, t: i.t, v: i.v, sets: i.sets, ok: false, w: lastW(i.v)}))};
  go('train');
  if (old && trDone(old)) toast('Altes Training verworfen', () => { st.tr = old; render(); });
}
function finishTraining() {
  const t = st.tr; if (!t) return;
  const n = trDone(t);
  if (!n) { st.tr = null; go('start'); toast('Keine Übung abgehakt, nichts gespeichert'); return; }
  const log = {id: t.id, ts: t.ts, end: Date.now(), kind: t.kind, plan: t.plan,
    items: t.items.map(i => ({s: i.s, t: i.t, v: i.v, sets: i.sets, done: i.ok ? i.sets : 0, w: i.w === '' ? null : +String(i.w).replace(',', '.') || null}))};
  log.items.forEach(i => { if (i.w != null && i.done) st.prefs['w|' + i.v] = String(i.w).replace('.', ','); });
  st.logs.unshift(log); syncLog(log); syncPrefs();
  st.tr = null; go('start'); toast(`Training gespeichert · ${plur(n, 'Übung', 'Übungen')}`);
}
function vTrain() {
  const t = st.tr; if (!t) return vStart();
  const done = trDone(t), all = trSets(t);
  const rows = t.items.map((it, i) => {
    const s = SL[it.s], v = findV(it.s, it.v).v, fin = it.ok;
    return `<li class="row trow${fin ? ' fin' : ''}"><button class="ic" data-tex="${it.k}" style="background:${col(s.g)}" aria-label="${esc(v.n)} öffnen">${mini(it.s)}<b>${s.g}</b></button>
    <div class="tc"><button class="tx" data-tex="${it.k}">${esc(v.n)}<small>${isO(t.kind) && lvl(it) ? `${lvl(it)} · ` : ''}<span class="nw">${it.sets} × ${esc(v.r)}</span>${ssWith(t.items, i)}</small></button>
    <div class="tl">${isO(t.kind) ? '' : `<label class="kg"><input data-w="${it.k}" type="text" inputmode="decimal" autocomplete="off" value="${esc(it.w)}" placeholder="–" aria-label="Gewicht für ${esc(v.n)} in Kilogramm"><span>kg</span></label>`}
    <button class="ck" data-tick="${it.k}" aria-pressed="${fin}">${fin ? IC.ok + 'Erledigt' : 'Abhaken'}</button></div></div></li>`;
  }).join('');
  return `<div class="top"><button class="back" data-go="start">‹ Start</button></div>
  <h1>Training</h1>
  <p class="sub">${kindName(t.kind)} · seit ${fmtTime(t.ts)} · ${done} von ${all} Übungen</p>
  <div class="prog"><i style="width:${all ? Math.round(done / all * 100) : 0}%"></i></div>
  <ul id="trows">${rows}</ul>
  <p class="note">${isO(t.kind) ? 'Nach der Übung abhaken. Übung antippen für Bild, Tipps und eine leichtere oder schwerere Stufe.' : 'Gewicht direkt eintragen, nach der Übung abhaken. Übung antippen für Bild, Tipps und Tauschen, falls ein Gerät besetzt ist.'}</p>
  <div class="bar"><div><button data-cancel="1">Abbrechen</button><button class="pri" data-finish="1">Training beenden</button></div></div>`;
}

function vEx() {
  const tm = st.view === 'tex', p = tm ? st.tr : st.cur, it = p && p.items.find(x => x.k === st.sel);
  if (!it) { if (tm) { st.view = st.tr ? 'train' : 'start'; return st.tr ? vTrain() : vStart(); } st.view = 'plan'; return vPlan(); }
  const s = SL[it.s], f = findV(it.s, it.v), v = f.v;
  const media = SEQ[v.id]
    ? `<div class="media seq" id="player">${[1,2,3,4].map(n => `<img src="img/seq/${v.id}_${n}.webp" alt="${esc(v.n)}, Phase ${n}"${n > 1 ? ' style="opacity:0"' : ''}>`).join('')}</div>
       <div class="pctl"><button id="pp" aria-label="Pause">Pause</button><button id="slow" aria-pressed="false">Zeitlupe</button></div>
       <div class="phases">${PH[SEQ[v.id]].map((t, n) => `<button data-ph="${n}"><img src="img/seq/${v.id}_${n + 1}.webp" alt=""><span>${t}</span></button>`).join('')}</div>`
    : STILL[v.id] ? `<div class="media"><img src="img/${v.id}.webp" alt="${esc(v.n)}"></div>`
    : v.img
    ? `<div class="media"><img src="img/${v.img}_start.webp" alt="${esc(v.n)}, Startposition"><img class="rep" src="img/${v.img}_ende.webp" alt="${esc(v.n)}, Endposition"></div>`
    : `<div class="media ph" style="background:${col(s.g)}">${IC[it.s]}<span>Bild folgt</span></div>`;
  const vars = s.v[it.t];
  return `<div class="top"><button class="back" data-go="${tm ? 'train' : 'plan'}">‹ ${tm ? 'Training' : 'Plan'}</button></div>
  <h2>${esc(v.n)}</h2>
  <div class="chips"><span class="chip" style="background:${col(s.g)}">${s.g}</span><span class="chip">${esc(s.n)}</span></div>
  <div class="why">${esc(s.why)}</div>
  ${isO(p.kind) ? `<div class="lbl">Stufe · oben leicht, unten schwer</div>
  <div class="lad">${D.LADDER[it.s].map((id, n) => { const x = findV(it.s, id).v; return `<button data-var="${id}" aria-pressed="${id === it.v}"><b>${n + 1}</b><span>${esc(x.n)}<small>${esc(x.r)}</small></span></button>`; }).join('')}</div>` : `<div class="lbl">Art</div>
  <div class="seg">${Object.keys(TY).map(t => `<button data-type="${t}" aria-pressed="${t === it.t}" ${s.v[t].length && !(p.kind === 'cali' && t !== 'C') ? '' : 'disabled'}>${TY[t]}</button>`).join('')}</div>
  ${vars.length > 1 ? `<div class="lbl">Austauschen</div><div class="vars">${vars.map(x => `<button data-var="${x.id}" aria-pressed="${x.id === it.v}">${esc(x.n)}<small>${esc(x.r)}</small></button>`).join('')}</div>` : ''}`}
  <div class="lbl">So sieht es aus</div>
  ${media}
  ${tm ? `${isO(p.kind) ? '' : `<div class="lbl">Gewicht</div>
  <div class="wt"><input id="wt" data-w="${it.k}" type="text" inputmode="decimal" autocomplete="off" value="${esc(it.w)}" placeholder="–" aria-label="Gewicht in Kilogramm"><span>kg</span><small>${lastW(it.v) ? `Letztes Mal ${esc(lastW(it.v))} kg` : 'Noch kein Gewicht eingetragen'}</small></div>`}
  <div class="lbl">Sätze × Wiederholungen</div>
  <p class="reps">${it.sets} × ${esc(v.r)}</p>` : `<div class="lbl">Sätze × Wiederholungen</div>
  <div class="step"><button data-sets="-1" aria-label="Weniger Sätze">–</button><output>${it.sets}</output><button data-sets="1" aria-label="Mehr Sätze">+</button><span>× ${esc(v.r)}</span></div>`}
  <div class="lbl">So geht's richtig</div><ul class="dd">${v.d.map(x => `<li>${IC.ok}<span>${esc(x)}</span></li>`).join('')}</ul>
  <div class="lbl">Bitte nicht</div><ul class="dd">${v.x.map(x => `<li>${IC.no}<span>${esc(x)}</span></li>`).join('')}</ul>
  <p class="note">${isO(p.kind) ? 'Zu schwer oder unsauber? Eine Stufe höher in der Liste nehmen. Obere Wiederholungszahl in allen Sätzen geschafft? Nächstes Mal eine Stufe tiefer.' : 'Unsicher bei der Technik? Nimm die Maschine oder die erste Variante, die sind am leichtesten zu lernen.'}</p>
  ${tm ? `<div class="bar"><div><button data-go="train">Zur Liste</button><button class="pri" data-next="${it.k}">${it.ok ? 'Abgehakt · zurück' : 'Übung abhaken'}</button></div></div>`
  : `<div class="bar"><div><button data-del="${it.k}">Entfernen</button><button class="pri" data-go="plan">Fertig</button></div></div>`}`;
}

function vOhnePick() {
  return `<div class="top"><button class="back" data-go="start">‹ Start</button></div><h1>Ohne Geräte</h1>
  <p class="sub">Ganzkörper mit Stuhl, Tür und Sofa</p>
  <div class="tiles"><button class="t ln" data-new="ohne" style="background:var(--Schultern)">${MI.ohne}<span>Lang<small>6 Übungen · 3 Sätze · ca. 40 Min.</small></span></button>
  <button class="t ln" data-new="ohnek" style="background:var(--Arme)">${MI.ohne}<span>Kurz<small>4 Übungen · 2 Sätze · ca. 15 Min.</small></span></button></div>
  <p class="note">Jede Übung hat Stufen von leicht bis schwer. Die App merkt sich deine Stufe. Schaffst du die obere Wiederholungszahl in allen Sätzen sauber, nimm nächstes Mal die nächste Stufe.</p>`;
}

function vAdd() {
  const p = st.cur; if (!p) return vStart();
  const used = new Set(p.items.map(i => i.s));
  const free = Object.keys(SL).filter(s => !used.has(s) && (isO(p.kind) ? D.LADDER[s] : (p.kind !== 'cali' || SL[s].v.C.length)));
  return `<div class="top"><button class="back" data-go="plan">‹ Plan</button></div><h1>Übung dazu</h1>
  ${free.length ? `<div class="tiles">${free.map(s => `<button class="t ln" data-addslot="${s}" style="background:${col(SL[s].g)}">${mini(s)}<span>${esc(SL[s].n)}<small>${SL[s].g}</small></span></button>`).join('')}</div>`
  : `<div class="empty">Alle Bewegungen sind schon im Plan. Andere Varianten findest du, wenn du eine Übung antippst.</div>`}`;
}

function vKnow() {
  return `<div class="top"><button class="back" data-go="start">‹ Start</button></div><h1>Wissen</h1>
  ${D.KNOW.map(([h, p, s]) => `<details><summary>${esc(h)}</summary><p>${esc(p)}</p><small>Quelle: ${esc(s)}</small></details>`).join('')}
  <p class="note">Die Tipps ersetzen keine ärztliche Beratung. Bei Schmerzen (nicht Muskelbrennen) die Übung abbrechen.</p>`;
}

let sortable = null;
function render() {
  const V = {ohnepick: vOhnePick, start: vStart, plan: vPlan, ex: vEx, add: vAdd, know: vKnow, train: vTrain, tex: vEx, backup: vBackup};
  $('app').innerHTML = (V[st.view] || vStart)();
  if (sortable) { sortable.destroy(); sortable = null; }
  stopPlayer();
  if (st.view === 'ex' || st.view === 'tex') { const L = st.view === 'tex' ? st.tr : st.cur, it = L && L.items.find(x => x.k === st.sel); if (it && SEQ[it.v]) startPlayer(SEQ[it.v]); }
  const rows = $('rows');
  if (rows && window.Sortable) sortable = Sortable.create(rows, {handle: '.gr', animation: 150, ghostClass: 'ghost',
    onEnd(e) { if (e.oldIndex === e.newIndex) return; const l = st.cur.items; const [m] = l.splice(e.oldIndex, 1); l.splice(e.newIndex, 0, m); touch(); render(); }});
  saveLocal();
}
const touch = () => { if (st.cur) st.cur.dirty = true; };

function savePlan() {
  const p = st.cur; if (!p) return;
  const now = Date.now();
  if (!p.id) { p.id = uid(); p.name = `${kindName(p.kind)} · ${fmtDate(now)}`; }
  p.dirty = false; p.ts = now;
  const rec = clean({id: p.id, name: p.name, kind: p.kind, ts: now, items: p.items});
  const i = st.plans.findIndex(x => x.id === p.id);
  if (i >= 0) st.plans.splice(i, 1);
  st.plans.unshift(rec);
  syncPlan(rec); render(); toast('Plan gespeichert');
}

// ---------- Bedienung ----------
document.addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b || b.id === 'undo') return;
  const d = b.dataset, p = st.cur;
  if (d.new) return newPlan(d.new);
  if (d.open) { const s = st.plans.find(x => x.id === d.open); if (s) { st.cur = Object.assign(clean(s), {dirty: false}); go('plan'); } return; }
  if (d.go) return go(d.go);
  if (d.save) return savePlan();
  if (d.ex) return go('ex', d.ex);
  if (d.delplan && p && p.id) {
    const old = clean(st.plans.find(x => x.id === p.id) || p), idx = st.plans.findIndex(x => x.id === p.id);
    st.plans = st.plans.filter(x => x.id !== p.id); syncDel(p.id); st.cur = null; go('start');
    toast('Plan gelöscht', () => { st.plans.splice(Math.max(idx, 0), 0, old); syncPlan(old); render(); });
    return;
  }
  if (d.train) return startTraining();
  if (d.finish) return finishTraining();
  if (d.cancel && st.tr) { const old = st.tr; st.tr = null; go('start'); toast('Training abgebrochen', () => { st.tr = old; go('train'); }); return; }
  if (d.tex) return go('tex', d.tex);
  if (d.tick && st.tr) { const ti = st.tr.items.find(x => x.k === d.tick); if (ti) { ti.ok = !ti.ok; render(); } return; }
  if (d.next && st.tr) {
    const ti = st.tr.items.find(x => x.k === d.next); if (!ti) return;
    ti.ok = true; return go('train');
  }
  if (d.export) return exportData();
  if (d.import) return $('imp').click();
  if (d.addslot && p) { const it = pick(d.addslot, p.kind); p.items.push(it); remember(p.kind, it); touch(); go('plan'); toast(`${findV(it.s, it.v).v.n} hinzugefügt`); return; }
  const tm = st.view === 'tex', L = tm ? st.tr : p;
  const it = L && L.items.find(x => x.k === st.sel);
  if (!it) return;
  // Tausch im Training gilt nur für heute: kein Merken, Gewicht der neuen Übung vorschlagen
  if (tm && (d.type || d.var)) {
    if (d.type && d.type !== it.t) { it.t = d.type; it.v = SL[it.s].v[d.type][0].id; }
    else if (d.var) it.v = d.var;
    it.w = lastW(it.v); if (isO(L.kind)) remember(L.kind, it); render(); return;
  }
  if (d.type) { if (d.type !== it.t) { it.t = d.type; it.v = SL[it.s].v[d.type][0].id; remember(p.kind, it); touch(); render(); } return; }
  if (d.var) { it.v = d.var; remember(p.kind, it); touch(); render(); return; }
  if (d.sets) { it.sets = Math.max(1, Math.min(6, it.sets + +d.sets)); touch(); render(); return; }
  if (d.del) {
    const i = p.items.indexOf(it), name = findV(it.s, it.v).v.n;
    p.items.splice(i, 1); touch(); go('plan');
    toast(`${name} entfernt`, () => { p.items.splice(i, 0, it); touch(); render(); });
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (st.view === 'ex' || st.view === 'add') go('plan'); else if (st.view === 'tex') go('train'); } });
document.addEventListener('input', e => {
  const k = e.target.dataset && e.target.dataset.w; if (!k || !st.tr) return;
  const it = st.tr.items.find(x => x.k === k); if (!it) return;
  it.w = e.target.value.replace(/[^0-9.,]/g, '').slice(0, 6);
  if (e.target.value !== it.w) e.target.value = it.w;
  saveLocal();
});
document.addEventListener('change', e => { if (e.target.id === 'imp' && e.target.files[0]) importData(e.target.files[0]); });

// ---------- Sichern ----------
function vBackup() {
  return `<div class="top"><button class="back" data-go="start">‹ Start</button></div><h1>Sichern</h1>
  <p class="sub">${plur(st.plans.length, 'Plan', 'Pläne')} · ${plur(st.logs.length, 'Training', 'Trainings')}</p>
  <p class="note">${ucol ? 'Deine Daten liegen in deinem Claude-Konto und auf diesem Gerät.' : 'Deine Daten liegen nur auf diesem Handy.'} Lade ab und zu eine Sicherung herunter, dann kannst du sie bei einem neuen Handy oder nach dem Löschen des Browsers wieder einspielen.</p>
  <div class="tiles"><button class="t ln" data-export="1" style="background:var(--Rücken)">${IC.save}<span>Sicherung herunterladen<small>Eine Datei mit Plänen, Trainings und Gewichten</small></span></button>
  <button class="t ln" data-import="1" style="background:var(--t2)">${IC.plus}<span>Sicherung einspielen<small>Wird zu deinen Daten dazugenommen</small></span></button></div>
  <input type="file" id="imp" accept="application/json,.json" hidden>`;
}
function exportData() {
  const data = JSON.stringify({app: 'trainingsplaner', v: 1, at: new Date().toISOString(), plans: st.plans, logs: st.logs, prefs: st.prefs}, null, 1);
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([data], {type: 'application/json'}));
  a.download = `trainingsplaner-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  toast('Sicherung heruntergeladen');
}
function importData(file) {
  const r = new FileReader();
  r.onload = () => {
    try {
      const j = JSON.parse(r.result);
      if (!j || j.app !== 'trainingsplaner') throw 0;
      const merge = (mine, theirs) => { const ids = new Set(mine.map(x => x.id)); (theirs || []).forEach(x => { if (x && x.id && !ids.has(x.id)) mine.push(x); }); return mine.sort((a, b) => (b.ts || 0) - (a.ts || 0)); };
      const okItem = i => SL[i.s] && findV(i.s, i.v);
      const plans = (j.plans || []).filter(p => Array.isArray(p.items)).map(p => (p.items = p.items.filter(okItem), p));
      const logs = (j.logs || []).filter(l => Array.isArray(l.items));
      const np = st.plans.length, nl = st.logs.length;
      st.plans = merge(st.plans, plans); st.logs = merge(st.logs, logs);
      st.prefs = Object.assign({}, j.prefs || {}, st.prefs);
      st.plans.slice(0).forEach(syncPlan); st.logs.forEach(syncLog); syncPrefs();
      render(); toast(`Eingespielt: ${plur(st.plans.length - np, 'Plan', 'Pläne')}, ${plur(st.logs.length - nl, 'Training', 'Trainings')}`);
    } catch (e) { toast('Das ist keine Sicherung aus dieser App'); }
  };
  r.readAsText(file);
}

// ---------- Start ----------
function start(hot) {
  const L = (hot && hot.view) ? hot : loadLocal();
  st.plans = Array.isArray(L.plans) ? L.plans : [];
  st.prefs = L.prefs && typeof L.prefs === 'object' ? L.prefs : {};
  st.cur = L.cur && Array.isArray(L.cur.items) ? L.cur : null;
  if (st.cur) st.cur.items = st.cur.items.filter(i => SL[i.s] && findV(i.s, i.v));
  st.plans.forEach(pl => pl.items = (pl.items || []).filter(i => SL[i.s] && findV(i.s, i.v)));
  st.tr = L.tr && Array.isArray(L.tr.items) ? L.tr : null;
  if (st.tr) st.tr.items = st.tr.items.filter(i => SL[i.s] && findV(i.s, i.v)).map(i => (i.ok === undefined && (i.ok = Array.isArray(i.done) && i.done.every(Boolean)), i));
  st.logs = Array.isArray(L.logs) ? L.logs : [];
  const v0 = L.view || 'start';
  st.view = (v0 === 'train' || v0 === 'tex') ? (st.tr ? v0 : 'start') : (v0 === 'backup' || v0 === 'know') ? v0 : st.cur ? v0 : 'start';
  st.sel = L.sel || null;
  render();
  initDb();
  const h = window.claude && window.claude.hot;
  if (h && h.snapshot) h.snapshot(() => clean(snapState()));
}
const H = window.claude && window.claude.hot;
if (H && H.ready) H.ready(start); else start(H && H.data);
}
