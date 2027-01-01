/* =========================================================
   SHARED WORLD OF DARKNESS CREATOR ENGINE (5E & 20TH/CLASSIC)
   ========================================================= */
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
const sum = o => Object.values(o||{}).reduce((a,b)=>a+(+b||0),0);
const rollDie = n => 1 + Math.floor(Math.random()*n);
const clamp = (v,a,b) => Math.max(a, Math.min(b, v));
const SHOW_SLOTS = new URLSearchParams(window.location.search).get('slots') === '1';

let S = null, CFG = null;

const Creator = {
  init(cfg){
    CFG = cfg;
    S = cfg.fresh();
    try{ const raw = localStorage.getItem(cfg.storeKey); if(raw) S = deepMerge(cfg.fresh(), JSON.parse(raw)); }catch(e){}
    bindEvents();
    window.addEventListener('resize', scaleSheet);
    window.addEventListener('beforeprint', preparePrint);
    render();
  }
};

function deepMerge(base, inc){
  if(!inc || typeof inc !== 'object') return base;
  for(const k of Object.keys(base)){
    if(!(k in inc)) continue;
    const bv = base[k], iv = inc[k];
    if(bv && typeof bv === 'object' && !Array.isArray(bv) && iv && typeof iv === 'object' && !Array.isArray(iv)) base[k] = deepMerge(Object.assign({}, bv), iv);
    else base[k] = iv;
  }
  return base;
}
function save(){ try{ localStorage.setItem(CFG.storeKey, JSON.stringify(S)); }catch(e){} }
function setPath(path, val){ const p = path.split('.'); let o = S; for(let i=0;i<p.length-1;i++){ if(o[p[i]]==null) o[p[i]]={}; o = o[p[i]]; } o[p[p.length-1]] = val; }
function getPath(path){ return path.split('.').reduce((o,k)=>o?.[k], S); }

/* ---------- Image Slot Fallbacks (Local -> Web -> Custom Theme SVG) ---------- */
function slotSvg(label, accentHex, fig){
  const a = accentHex || '#00e5ff';
  const safe = String(label || 'ARCHIVE').replace(/[<>&"']/g, '');
  if(fig === 'f' || fig === 'm'){
    const bust = fig === 'f'
      ? `<path d="M160 56 C118 56 96 90 98 136 C100 164 90 186 82 204 L238 204 C230 186 220 164 222 136 C224 90 202 56 160 56 Z" fill="${a}" fill-opacity="0.2"/>
         <ellipse cx="160" cy="124" rx="34" ry="42" fill="#0d0b14" stroke="${a}" stroke-opacity="0.6" stroke-width="2"/>
         <path d="M60 365 C68 260 110 230 160 230 C210 230 252 260 260 365 Z" fill="#0d0b14" stroke="${a}" stroke-opacity="0.5" stroke-width="2"/>`
      : `<rect x="124" y="82" width="72" height="86" rx="34" fill="#0d0b14" stroke="${a}" stroke-opacity="0.6" stroke-width="2"/>
         <path d="M44 365 C52 250 98 222 160 222 C222 222 268 250 276 365 Z" fill="#0d0b14" stroke="${a}" stroke-opacity="0.5" stroke-width="2"/>`;
    const s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 400">
      <defs><radialGradient id="g" cx="50%" cy="28%" r="65%"><stop offset="0%" stop-color="${a}" stop-opacity="0.3"/><stop offset="100%" stop-color="#07060c"/></radialGradient></defs>
      <rect width="320" height="400" fill="#07060c"/><rect width="320" height="400" fill="url(#g)"/>${bust}
      <text x="160" y="382" text-anchor="middle" fill="${a}" font-family="monospace" font-size="12" letter-spacing="2">${safe}</text></svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s).replace(/'/g,'%27');
  }
  const s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 380">
    <defs><radialGradient id="g" cx="72%" cy="24%" r="65%"><stop offset="0%" stop-color="${a}" stop-opacity="0.32"/><stop offset="100%" stop-color="#07060c"/></radialGradient></defs>
    <rect width="640" height="380" fill="#07060c"/><rect width="640" height="380" fill="url(#g)"/>
    <circle cx="480" cy="105" r="44" fill="none" stroke="${a}" stroke-opacity="0.38" stroke-dasharray="6 4" stroke-width="1.5"/>
    <text x="28" y="346" fill="${a}" font-family="monospace" font-size="15" letter-spacing="3">${safe}</text></svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s).replace(/'/g,'%27');
}

window.handleSlotImgErr = function(img){
  const st = img.dataset.fbStage || '0';
  if(st === '0' && img.dataset.web){ img.dataset.fbStage = '1'; img.src = img.dataset.web; }
  else if(st !== '2'){ img.dataset.fbStage = '2'; img.onerror = null; img.src = slotSvg(img.dataset.label, CFG?.themeColor, img.dataset.fig); }
};

function slotImg(s, defPos){
  const src = s.local || s.web, web = s.local ? (s.web||'') : '';
  const tag = SHOW_SLOTS && s.local ? `<span class="slot-path-tag">${esc(s.local)}</span>` : '';
  return `<img src="${esc(src)}" data-web="${esc(web)}" data-label="${esc(s.label||'')}" data-fig="${esc(s.fig||'')}" alt="${esc(s.label||'')}" loading="lazy" style="object-position:${esc(s.pos||defPos||'center 20%')}" onerror="handleSlotImgErr(this)">${tag}`;
}

// Shared fallback portrait pairs so every dual slot renders cleanly out of the box
const WEB_PAIRS = [
  ['https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80','https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80'],
  ['https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=80','https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80'],
  ['https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80','https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80'],
  ['https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=600&q=80','https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80'],
  ['https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80','https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80'],
  ['https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80','https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=600&q=80'],
  ['https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80','https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80'],
  ['https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=600&q=80','https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80'],
  ['https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80','https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=80']
];
const WEB_SCENES = [
  'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1501426026826-31c667bdf23d?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=80'
];
function dualSlot(folder, slug, label, pairIdx){
  const p = WEB_PAIRS[pairIdx % WEB_PAIRS.length];
  return [
    {local:`images/${folder}/${slug}-1.jpg`, web:p[0], label:`${label} // A`, fig:'f', pos:'center 18%'},
    {local:`images/${folder}/${slug}-2.jpg`, web:p[1], label:`${label} // B`, fig:'m', pos:'center 18%'}
  ];
}
function singleSlot(folder, slug, label, sceneIdx, pos){
  return {local:`images/${folder}/${slug}.jpg`, web:WEB_SCENES[sceneIdx % WEB_SCENES.length], label, pos:pos||'center 35%'};
}

/* ---------- UI Builders ---------- */
const UI = {
  media(slotCfg){
    if(!slotCfg) return '';
    if(Array.isArray(slotCfg)){
      const v = slotCfg.filter(x=>x&&(x.local||x.web));
      if(!v.length) return '';
      if(v.length===1) return `<span class="choice-media">${slotImg(v[0],'center 20%')}</span>`;
      return `<span class="choice-media dual">${v.slice(0,2).map(s=>`<span class="choice-media-pane">${slotImg(s,'center 18%')}</span>`).join('')}</span>`;
    }
    return (slotCfg.local||slotCfg.web) ? `<span class="choice-media">${slotImg(slotCfg,'center 30%')}</span>` : '';
  },
  banner(stepId){
    const b = CFG.banners && CFG.banners[stepId];
    if(!b || (!b.local && !b.web)) return '';
    return `<div class="step-banner">${slotImg(b,'center 45%')}${b.label?`<span class="step-banner-cap">${esc(b.label)}</span>`:''}</div>`;
  },
  head(title, lead){
    const curId = CFG.steps[S.step]?.id;
    return `<p class="eyebrow">STEP ${String(S.step+1).padStart(2,'0')} / ${CFG.steps.length}</p><h2>${title}</h2>${lead?`<p class="lead">${lead}</p>`:''}${UI.banner(curId)}`;
  },
  choice(o){
    const m = UI.media(o.slot);
    const chips = (o.chips&&o.chips.length) ? `<span class="chips">${o.chips.map(([cls,txt])=>`<span class="chip ${cls}">${esc(txt)}</span>`).join('')}</span>` : '';
    const ul = (o.bullets&&o.bullets.length) ? `<ul>${o.bullets.map(b=>`<li>${esc(b)}</li>`).join('')}</ul>` : '';
    return `<button type="button" class="choice ${o.big?'big':''} ${m?'has-img':''} ${o.sel?'sel':''}" data-act="${esc(o.act)}" data-arg="${esc(o.arg)}">
      ${m}<span class="choice-content"><span class="ttl">${esc(o.title)}</span>${o.sub?`<span class="sub">${esc(o.sub)}</span>`:''}<span class="body">${o.body||''}</span>${chips}${ul}</span></button>`;
  },
  msgs(list){ return list&&list.length ? `<div class="msgs">${list.map(x=>`<div class="msg ${x.t}">${x.m}</div>`).join('')}</div>` : ''; },
  needs(text, stepId){
    const i = CFG.steps.findIndex(s=>s.id===stepId);
    return `<div class="msgs"><div class="msg info">${text} ${i>=0?`<button type="button" class="btn small" data-act="goto" data-arg="${i}">Go to ${CFG.steps[i].label}</button>`:''}</div></div>`;
  },
  pool(left, total, label, extra){ return `<div class="pool"><span class="big ${left<0?'over':''}">${left}</span><span class="of">of ${total} ${label} left</span>${extra||''}</div>`; },
  dotPicker(act, id, val, max, allowZero, lockMin){
    const lk = lockMin || 0;
    let h = `<span class="dotpick" role="group" aria-label="${esc(id)}">`;
    if(allowZero && lk===0) h += `<button type="button" class="zero" data-act="${act}" data-arg="${esc(id)}:0" title="0 dots">0</button>`;
    for(let i=1;i<=max;i++){
      const isLock = i <= lk;
      h += `<button type="button" class="${isLock?'lock':(i<=val?'on':'')}" ${isLock?'disabled':''} data-act="${act}" data-arg="${esc(id)}:${i}" aria-label="${i} dots"></button>`;
    }
    return h + '</span>';
  },
  slot(path, label, table){
    const v = getPath(path), it = (v!=null && v!=='') ? table[v] : null;
    return `<div class="slot ${it?'filled':''}">
      <div class="slot-head"><span>${esc(label)}</span><span class="dt">d${table.length}</span></div>
      <div class="slot-main"><div class="die-face" id="face-${path.replace(/\./g,'-')}">${it?v+1:'–'}</div><div class="slot-text">${it?esc(cap(it.t)):'<span style="color:var(--muted)">Roll or choose…</span>'}</div></div>
      <div class="slot-ctrl">
        <button type="button" class="btn small" data-act="rollTable" data-arg="${path}">Roll d${table.length}</button>
        <select data-pick="${path}" aria-label="${esc(label)}"><option value="">Choose…</option>${table.map((o,i)=>`<option value="${i}" ${v===i?'selected':''}>${i+1}. ${esc(cap(o.t))}</option>`).join('')}</select>
      </div></div>`;
  },
  text(path, label, opts){
    opts = opts || {};
    const v = getPath(path) ?? '', id = 'f-' + path.replace(/\./g,'-');
    return `<div><label class="fl" for="${id}">${label}</label>${opts.area
      ? `<textarea id="${id}" data-field="${path}" maxlength="${opts.max||420}" placeholder="${esc(opts.ph||'')}">${esc(v)}</textarea><div class="counter" data-count="${path}">${String(v).length} / ${opts.max||420}</div>`
      : `<input type="text" id="${id}" data-field="${path}" maxlength="${opts.max||80}" value="${esc(v)}" placeholder="${esc(opts.ph||'')}">`}</div>`;
  },
  listRows(key, listId, maxDots){
    return `<div class="list-edit">${(S[key]||[]).map((a,i)=>`<div class="li">
      <input type="text" ${listId?`list="${listId}"`:''} data-field="${key}.${i}.name" maxlength="42" value="${esc(a.name)}" placeholder="Name">
      <input type="text" data-field="${key}.${i}.note" maxlength="55" value="${esc(a.note)}" placeholder="Detail (optional)">
      <input type="number" min="0" max="${maxDots||5}" data-num="${key}.${i}.dots" value="${a.dots||''}" placeholder="dots">
      <button type="button" class="btn small ghost" data-act="delRow" data-arg="${key}:${i}">✕</button></div>`).join('')}</div>
      <div class="inline-actions"><button type="button" class="btn small" data-act="addRow" data-arg="${key}">+ Add entry</button></div>`;
  }
};

/* ---------- 5th Edition Helpers (Hunter 5e & Werewolf 5e) ---------- */
const W5 = {
  ATTRS:[
    {g:'Physical', items:[['strength','Strength','Raw power & melee force.'],['dexterity','Dexterity','Agility, speed & coordination.'],['stamina','Stamina','Endurance & physical resilience.']]},
    {g:'Social', items:[['charisma','Charisma','Presence, warmth & magnetism.'],['manipulation','Manipulation','Persuasion, guile & leverage.'],['composure','Composure','Poise & calm under pressure.']]},
    {g:'Mental', items:[['intelligence','Intelligence','Memory, analysis & knowledge.'],['wits','Wits','Instincts & split-second reaction.'],['resolve','Resolve','Focus & mental determination.']]}
  ],
  SKILLS:[
    {g:'Physical', items:['Athletics','Brawl','Craft','Driving','Firearms','Larceny','Melee','Stealth','Survival']},
    {g:'Social', items:['Animal Ken','Etiquette','Insight','Intimidation','Leadership','Performance','Persuasion','Streetwise','Subterfuge']},
    {g:'Mental', items:['Academics','Awareness','Finance','Investigation','Medicine','Occult','Politics','Science','Technology']}
  ],
  SPEC_REQ:['Academics','Craft','Performance','Science'],
  ATTR_NEED:{4:1, 3:3, 2:4, 1:1},
  DISTS:[
    {id:'jack', n:'Jack of All Trades', d:'Broad competence across many situations.', need:{3:1, 2:8, 1:10}},
    {id:'balanced', n:'Balanced', d:'Strong core skills with solid backup training.', need:{3:3, 2:5, 1:7}},
    {id:'specialist', n:'Specialist', d:'Peak mastery in one signature skill.', need:{4:1, 3:3, 2:3, 1:3}}
  ],
  counts(obj){ const c={}; Object.values(obj).forEach(v=>{ if(v>0) c[v]=(c[v]||0)+1; }); return c; },
  needMet(have, need){ return Object.keys(need).every(k=>(have[k]||0)===need[k]) && Object.keys(have).every(k=>need[k]!=null); },
  needChips(have, need, unit){
    return `<div class="need">${Object.keys(need).sort((a,b)=>b-a).map(k=>{ const h=have[k]||0; return `<span class="chip ${h===need[k]?'ok':(h>need[k]?'p':'a')}">${'●'.repeat(+k)} ${unit}: ${h}/${need[k]}</span>`; }).join('')}
      ${Object.keys(have).filter(k=>need[k]==null).map(k=>`<span class="chip p">${'●'.repeat(+k)}: ${have[k]} not allowed</span>`).join('')}</div>`;
  }
};
W5.ATTR_IDS = W5.ATTRS.flatMap(g=>g.items.map(i=>i[0]));
W5.SKILL_IDS = W5.SKILLS.flatMap(g=>g.items);

/* ---------- Classic 20th / Revised WoD Helpers (Mage, Demon, Changeling) ---------- */
const C20 = {
  ATTRS:[
    {g:'Physical', items:[['strength','Strength','Muscle & physical force.'],['dexterity','Dexterity','Grace, aim & reflexes.'],['stamina','Stamina','Toughness & endurance.']]},
    {g:'Social', items:[['charisma','Charisma','Inspiring & drawing others in.'],['manipulation','Manipulation','Persuasion, subtlety & sway.'],['appearance','Appearance','First impression & bearing.']]},
    {g:'Mental', items:[['perception','Perception','Noticing details & hidden truths.'],['intelligence','Intelligence','Memory, logic & study.'],['wits','Wits','Thinking fast when things go sideways.']]}
  ],
  swapPri(priObj, group, val){
    const old = priObj[group];
    const other = Object.keys(priObj).find(k=>priObj[k]===val);
    if(other) priObj[other] = old;
    priObj[group] = val;
  },
  attrStatus(){
    const ok = C20.ATTRS.every(g => g.items.reduce((a,[id])=>a+(S.attrs[id]||0),0) === S.attrPri[g.g]);
    const any = sum(S.attrs) > 0;
    return ok ? 'done' : (any ? 'warn' : 'todo');
  },
  abilStatus(groups){
    const ok = groups.every(g => g.items.reduce((a,s)=>a+(S.abils[s]||0),0) === S.abilPri[g.g]);
    const any = sum(S.abils) > 0;
    return ok ? 'done' : (any ? 'warn' : 'todo');
  },
  renderAttrs(){
    return `<div class="hgrid">${C20.ATTRS.map(g=>{
      const b = S.attrPri[g.g], sp = g.items.reduce((a,[id])=>a+(S.attrs[id]||0),0), left = b - sp;
      return `<div class="hcol"><h5><span>${g.g}</span><span class="chip ${left===0?'ok':(left<0?'p':'a')}">${left} left</span></h5>
        <div class="pri-bar">${[7,5,3].map(v=>`<button type="button" class="${b===v?'on':''}" data-act="attrPri" data-arg="${g.g}:${v}">${v===7?'Primary (7)':(v===5?'Secondary (5)':'Tertiary (3)')}</button>`).join('')}</div>
        ${g.items.map(([id,n,d])=>`<div class="hrow"><span>${n}<small>${d}</small></span>${UI.dotPicker('cAttr', id, 1+(S.attrs[id]||0), 5, false, 1)}</div>`).join('')}</div>`;
    }).join('')}</div>`;
  },
  renderAbils(groups){
    return `<div class="hgrid">${groups.map(g=>{
      const b = S.abilPri[g.g], sp = g.items.reduce((a,s)=>a+(S.abils[s]||0),0), left = b - sp;
      return `<div class="hcol"><h5><span>${g.g}</span><span class="chip ${left===0?'ok':(left<0?'p':'a')}">${left} left</span></h5>
        <div class="pri-bar">${[13,9,5].map(v=>`<button type="button" class="${b===v?'on':''}" data-act="abilPri" data-arg="${g.g}:${v}">${v===13?'Primary (13)':(v===9?'Secondary (9)':'Tertiary (5)')}</button>`).join('')}</div>
        ${g.items.map(s=>`<div class="hrow"><span>${s}</span>${UI.dotPicker('cAbil', s, S.abils[s]||0, 3, true)}</div>`).join('')}</div>`;
    }).join('')}</div><p class="note" style="margin-top:.6rem">Abilities cap at 3 dots during this step; you can raise any Ability to 4 or 5 in the Freebie Points step.</p>`;
  }
};
C20.ATTR_IDS = C20.ATTRS.flatMap(g=>g.items.map(i=>i[0]));

/* ---------- Printable Sheet Helpers ---------- */
const Sheet = {
  dots(n, max){ let h='<span class="d">'; for(let i=0;i<(max||5);i++) h+=`<i class="${i<n?'on':''}"></i>`; return h+'</span>'; },
  boxes(filled, total, offAfter){
    let h='';
    for(let i=0;i<total;i++){
      const cls = (offAfter!=null && i>=offAfter) ? 'off' : (i<filled ? 'on' : '');
      h += `<i class="${cls}">${i<filled && offAfter==null ? '×' : ''}</i>`;
    }
    return h;
  },
  healthClassic(){
    return [['Bruised','0'],['Hurt','-1'],['Injured','-1'],['Wounded','-2'],['Mauled','-2'],['Crippled','-5'],['Incapacitated','']].map(([l,p])=>
      `<div class="tr"><span>${l}</span><span class="sp">${p}</span><span class="box"><i></i></span></div>`).join('');
  }
};

/* ---------- Core Rendering & Export ---------- */
function renderRail(){
  $('#rail').innerHTML = CFG.steps.map((st,i)=>{
    const s = st.id==='review' ? '' : (st.status ? st.status() : 'todo');
    const mark = s==='done' ? '✓' : (s==='warn' ? '!' : '');
    return `<li><button type="button" data-act="goto" data-arg="${i}" class="${i===S.step?'cur':''}" ${i===S.step?'aria-current="step"':''}>
      <span class="n">${String(i+1).padStart(2,'0')}</span><span class="lbl">${st.label}</span>
      ${st.id==='review'?'':`<span class="st ${s}">${mark}</span>`}</button></li>`;
  }).join('');
}
function renderNav(){
  const last = S.step === CFG.steps.length - 1;
  $('#stepnav').innerHTML = `<button type="button" class="btn ghost" data-act="back" ${S.step===0?'disabled':''}>← Back</button>
    ${last?'':`<button type="button" class="btn primary" data-act="next">${S.step===CFG.steps.length-2?'Review sheet →':'Next →'}</button>`}`;
}
function renderReview(){
  const missing = CFG.steps.slice(0,-1).map((st,i)=>({st,i,s:st.status?st.status():'done'})).filter(x=>x.s!=='done' && x.s!=='skip');
  const pages = Array.isArray(CFG.sheet()) ? CFG.sheet() : [CFG.sheet()];
  return UI.head(CFG.reviewTitle||'Your character sheet', 'Download your completed sheet as a PDF or PNG, print directly, or save an editable JSON file to resume later.') +
    (missing.length ? `<div class="msgs"><div class="msg warn"><b>Still incomplete:</b> ${missing.map(x=>`<button type="button" class="btn small" data-act="goto" data-arg="${x.i}" style="margin:.15rem .2rem">${x.st.label}</button>`).join('')}</div></div>`
                    : `<div class="msgs"><div class="msg ok">${CFG.doneText||'Every step is complete.'}</div></div>`) +
    `<div class="export-bar">
      <button type="button" class="btn primary" data-act="pdf">⬇ Download PDF</button>
      <button type="button" class="btn" data-act="png">⬇ Download image (PNG)</button>
      <button type="button" class="btn" data-act="print">Print</button>
      <button type="button" class="btn ghost" data-act="saveJson">Save editable file</button>
    </div>
    <div id="sheetWraps">${pages.map(p=>`<div class="sheet-wrap" style="margin-bottom:18px">${p}</div>`).join('')}</div>`;
}
function render(focusTop){
  S.step = clamp(S.step|0, 0, CFG.steps.length-1);
  const st = CFG.steps[S.step];
  $('#panel').innerHTML = st.id==='review' ? renderReview() : st.render();
  renderRail(); $('#dossier').innerHTML = CFG.dossier(); renderNav();
  if(st.id==='review'){
    const go = ()=>{ $$('#sheetWraps .sheet').forEach(fitSheet); scaleSheet(); };
    go(); if(document.fonts?.ready) document.fonts.ready.then(()=>{ if($('#sheetWraps')) go(); });
  }
  if(focusTop){ window.scrollTo({top:0, behavior:'smooth'}); $('#panel h2')?.setAttribute('tabindex','-1'); $('#panel h2')?.focus({preventScroll:true}); }
  save();
}
function refreshLight(){ renderRail(); $('#dossier').innerHTML = CFG.dossier(); save(); }

function fitSheet(root){
  root.querySelectorAll('.one').forEach(el=>{
    let fs = parseFloat(getComputedStyle(el).fontSize), g = 0;
    while(el.scrollWidth > el.clientWidth + 1 && fs > 7 && g++ < 25){ fs -= .5; el.style.fontSize = fs + 'px'; }
  });
  root.querySelectorAll('.fit').forEach(el=>{
    let fs = parseFloat(el.dataset.fs || getComputedStyle(el).fontSize || 10), lh = Math.round(fs * 1.38), g = 0;
    el.style.fontSize = fs + 'px'; el.style.lineHeight = lh + 'px';
    while(el.scrollHeight > el.clientHeight + 1 && fs > 6.5 && g++ < 40){ fs = +(fs-.5).toFixed(1); lh = Math.max(7, Math.round(fs*1.32)); el.style.fontSize = fs+'px'; el.style.lineHeight = lh+'px'; }
  });
}