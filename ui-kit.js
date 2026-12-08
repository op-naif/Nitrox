/* Nitrox UI kit — custom dropdowns and a real color picker.
   Plain script (no modules) so both index.html and popup.html can load it. */
(function(){
'use strict';
const NX = window.NX = window.NX || {};

const CHEV  = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
const CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
const EYE   = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m2 22 1-1h3l9-9"/><path d="M3 21v-3l9-9"/><path d="m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3z"/></svg>';

function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function place(pop, anchorRect, opts){
  opts = opts || {};
  const vw = window.innerWidth, vh = window.innerHeight, m = 8;
  const w = opts.width || pop.offsetWidth;
  pop.style.minWidth = (opts.matchWidth ? anchorRect.width : 0) + 'px';
  const h = pop.offsetHeight;
  let left = Math.min(Math.max(m, anchorRect.left), vw - Math.max(w, pop.offsetWidth) - m);
  const below = vh - anchorRect.bottom - m;
  const above = anchorRect.top - m;
  let top, flip = false;
  if(h <= below || below >= above){ top = anchorRect.bottom + 6; }
  else{ top = anchorRect.top - h - 6; flip = true; }
  if(top + h > vh - m){ top = Math.max(m, vh - h - m); }
  if(top < m) top = m;
  pop.style.left = left + 'px';
  pop.style.top = top + 'px';
  pop.classList.toggle('flip', flip);
}

/* =========================================================
   SELECT
========================================================= */
let openSel = null;

function closeSelect(){
  if(!openSel) return;
  const o = openSel; openSel = null;
  o.pop.remove();
  o.wrap.classList.remove('open');
  o.btn.setAttribute('aria-expanded','false');
  document.removeEventListener('pointerdown', o.onDoc, true);
  document.removeEventListener('keydown', o.onKey, true);
  window.removeEventListener('resize', closeSelect);
  window.removeEventListener('blur', closeSelect);
  o.scrollHost && o.scrollHost.removeEventListener('scroll', o.onScroll, true);
}

function collect(select){
  const out = [];
  const one = o => {
    let parts = null;
    if(o.dataset.parts){ try{ parts = JSON.parse(o.dataset.parts); }catch(e){} }
    return { value:o.value, label:o.textContent, font:o.dataset.font||'', parts, sub:o.dataset.sub||'', swatch:o.dataset.swatch||'', disabled:o.disabled };
  };
  Array.from(select.children).forEach(ch=>{
    if(ch.tagName === 'OPTGROUP'){
      out.push({ group: ch.label });
      Array.from(ch.children).forEach(o=> out.push(one(o)));
    }else if(ch.tagName === 'OPTION'){
      out.push(one(ch));
    }
  });
  return out;
}

/* a label that may be several runs, each in its own typeface (font pickers) */
function labelHtml(it){
  if(it.parts && it.parts.length) return it.parts.map(p=>`<span${p.f?` style="font-family:${esc(p.f)}"`:''}>${esc(p.t)}</span>`).join('');
  return esc(it.label);
}
function syncSelect(select){
  const wrap = select.parentNode;
  if(!wrap || !wrap.classList || !wrap.classList.contains('nx-select')) return;
  const btn = wrap.querySelector('.nx-select-btn');
  const items = collect(select).filter(i=>!i.group);
  const cur = items.find(i=>i.value === select.value) || items[0];
  const label = btn.querySelector('.nx-select-label');
  const sw = btn.querySelector('.nx-select-sw');
  if(cur && cur.parts){ label.innerHTML = labelHtml(cur); label.style.fontFamily = ''; }
  else{ label.textContent = cur ? cur.label : ''; label.style.fontFamily = (cur && cur.font) || ''; }
  if(sw){
    if(cur && cur.swatch){ sw.style.display = ''; sw.style.background = cur.swatch; }
    else sw.style.display = 'none';
  }
}

function openSelect(select, wrap, btn){
  if(openSel && openSel.select === select){ closeSelect(); return; }
  closeSelect();
  closeColorPicker();
  const items = collect(select);
  const pop = document.createElement('div');
  pop.className = 'nx-pop';
  pop.setAttribute('role','listbox');
  const list = document.createElement('div');
  list.className = 'nx-list';
  items.forEach((it, i)=>{
    if(it.group){
      const g = document.createElement('div'); g.className = 'nx-group'; g.textContent = it.group; list.appendChild(g); return;
    }
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'nx-opt' + (it.value === select.value ? ' sel' : '');
    b.dataset.value = it.value; b.setAttribute('role','option'); b.disabled = !!it.disabled;
    b.innerHTML =
      (it.swatch ? `<span class="nx-select-sw" style="background:${esc(it.swatch)}"></span>` : '') +
      `<span class="nx-opt-label"${(it.font && !it.parts)?` style="font-family:${esc(it.font)}"`:''}>${labelHtml(it)}</span>` +
      (it.sub ? `<span class="nx-opt-sub">${esc(it.sub)}</span>` : '') +
      `<span class="nx-opt-check">${CHECK}</span>`;
    list.appendChild(b);
  });
  pop.appendChild(list);
  document.body.appendChild(pop);
  wrap.classList.add('open');
  btn.setAttribute('aria-expanded','true');
  place(pop, btn.getBoundingClientRect(), { matchWidth:true });

  const opts = Array.from(list.querySelectorAll('.nx-opt:not(:disabled)'));
  let hl = Math.max(0, opts.findIndex(o=>o.classList.contains('sel')));
  const setHl = (i, scroll)=>{
    opts.forEach(o=>o.classList.remove('hl'));
    if(!opts.length) return;
    hl = (i + opts.length) % opts.length;
    opts[hl].classList.add('hl');
    if(scroll) opts[hl].scrollIntoView({block:'nearest'});
  };
  setHl(hl, true);

  const choose = (el)=>{
    if(!el) return;
    select.value = el.dataset.value;
    select.dispatchEvent(new Event('change', {bubbles:true}));
    syncSelect(select);
    closeSelect();
    btn.focus({preventScroll:true});
  };
  list.addEventListener('click', e=>{ const o = e.target.closest('.nx-opt'); if(o && !o.disabled) choose(o); });
  list.addEventListener('pointermove', e=>{ const o = e.target.closest('.nx-opt'); if(o){ const i = opts.indexOf(o); if(i>-1 && i!==hl) setHl(i,false); } });

  let typed = '', typedT = 0;
  const onKey = (e)=>{
    if(e.key === 'Escape'){ e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); closeSelect(); btn.focus({preventScroll:true}); return; }
    if(e.key === 'ArrowDown'){ e.preventDefault(); setHl(hl+1, true); }
    else if(e.key === 'ArrowUp'){ e.preventDefault(); setHl(hl-1, true); }
    else if(e.key === 'Home'){ e.preventDefault(); setHl(0, true); }
    else if(e.key === 'End'){ e.preventDefault(); setHl(opts.length-1, true); }
    else if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); e.stopPropagation(); choose(opts[hl]); }
    else if(e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey){
      const t = Date.now(); typed = (t - typedT > 700 ? '' : typed) + e.key.toLowerCase(); typedT = t;
      const i = opts.findIndex(o => (o.textContent||'').trim().toLowerCase().startsWith(typed));
      if(i > -1) setHl(i, true);
    }else return;
    e.stopPropagation();
  };
  const onDoc = (e)=>{ if(pop.contains(e.target) || wrap.contains(e.target)) return; closeSelect(); };
  const scrollHost = btn.closest('.settings-panels, .modal, .modal-backdrop') || null;
  let sraf = 0;
  const onScroll = (e)=>{
    if(pop.contains(e.target) || sraf) return;
    sraf = requestAnimationFrame(()=>{
      sraf = 0;
      if(!openSel || openSel.pop !== pop) return;
      const r = btn.getBoundingClientRect();
      const hr = scrollHost ? scrollHost.getBoundingClientRect() : { top:0, bottom:window.innerHeight };
      if(r.bottom < hr.top || r.top > hr.bottom) closeSelect(); else place(pop, r, { matchWidth:true });
    });
  };
  document.addEventListener('keydown', onKey, true);
  document.addEventListener('pointerdown', onDoc, true);
  window.addEventListener('resize', closeSelect);
  window.addEventListener('blur', closeSelect);
  if(scrollHost) scrollHost.addEventListener('scroll', onScroll, true);
  openSel = { select, wrap, btn, pop, onDoc, onKey, onScroll, scrollHost };
}

function enhanceOne(select){
  if(select.dataset.nxReady) return;
  select.dataset.nxReady = '1';
  const wrap = document.createElement('div');
  wrap.className = 'nx-select';
  select.parentNode.insertBefore(wrap, select);
  wrap.appendChild(select);
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'nx-select-btn';
  btn.setAttribute('aria-haspopup','listbox');
  btn.setAttribute('aria-expanded','false');
  if(select.id) btn.setAttribute('aria-labelledby', select.id);
  btn.innerHTML = `<span class="nx-select-sw" style="display:none"></span><span class="nx-select-label"></span><span class="nx-select-chev">${CHEV}</span>`;
  wrap.appendChild(btn);
  btn.addEventListener('click', ()=> openSelect(select, wrap, btn));
  btn.addEventListener('keydown', e=>{
    if(e.key === 'ArrowDown' || e.key === 'ArrowUp'){ e.preventDefault(); openSelect(select, wrap, btn); }
  });
  select.addEventListener('change', ()=> syncSelect(select));
  syncSelect(select);
}
NX.enhanceSelects = function(root){
  (root || document).querySelectorAll('select:not([data-nx-ready])').forEach(enhanceOne);
};
NX.syncSelect = syncSelect;
NX.closeSelect = closeSelect;

/* =========================================================
   COLOR PICKER
========================================================= */
function clamp01(n){ return Math.max(0, Math.min(1, n)); }
function normHex(s){
  s = String(s||'').trim().replace(/^#/, '');
  if(/^[0-9a-f]{3}$/i.test(s)) s = s.split('').map(c=>c+c).join('');
  if(!/^[0-9a-f]{6}$/i.test(s)) return null;
  return '#' + s.toUpperCase();
}
function hexToRgb(h){ h = normHex(h) || '#000000'; return [parseInt(h.slice(1,3),16), parseInt(h.slice(3,5),16), parseInt(h.slice(5,7),16)]; }
function rgbToHex(r,g,b){ return '#' + [r,g,b].map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join('').toUpperCase(); }
function rgbToHsv(r,g,b){
  r/=255; g/=255; b/=255;
  const mx = Math.max(r,g,b), mn = Math.min(r,g,b), d = mx - mn;
  let h = 0;
  if(d){
    if(mx === r) h = ((g-b)/d) % 6; else if(mx === g) h = (b-r)/d + 2; else h = (r-g)/d + 4;
    h *= 60; if(h < 0) h += 360;
  }
  return [h, mx ? d/mx : 0, mx];
}
function hsvToRgb(h,s,v){
  const c = v*s, x = c*(1 - Math.abs((h/60)%2 - 1)), m = v - c;
  let r=0,g=0,b=0;
  if(h<60){r=c;g=x;} else if(h<120){r=x;g=c;} else if(h<180){g=c;b=x;} else if(h<240){g=x;b=c;} else if(h<300){r=x;b=c;} else {r=c;b=x;}
  return [(r+m)*255, (g+m)*255, (b+m)*255];
}
NX.color = { normHex, hexToRgb, rgbToHex, rgbToHsv, hsvToRgb };

const RECENT_KEY = 'nx-recent-colors';
function getRecent(){ try{ return JSON.parse(localStorage.getItem(RECENT_KEY)||'[]').filter(normHex).slice(0,10); }catch(e){ return []; } }
function pushRecent(hex){
  hex = normHex(hex); if(!hex) return;
  try{ localStorage.setItem(RECENT_KEY, JSON.stringify([hex, ...getRecent().filter(x=>x!==hex)].slice(0,10))); }catch(e){}
}

const DEFAULT_PRESETS = ['#FFFFFF','#E7E9EE','#9AA0AC','#17181C','#FF6B6B','#FFB37B','#FFD27A','#8FD19E','#7FE7C4','#6FD6E0','#7AA2FF','#B592FF','#E29CF0','#F3B9C5'];
let openCP = null;

function closeColorPicker(){
  if(!openCP) return;
  const o = openCP; openCP = null;
  o.pop.remove();
  if(o.anchor) o.anchor.classList.remove('open');
  document.removeEventListener('pointerdown', o.onDoc, true);
  document.removeEventListener('keydown', o.onKey, true);
  window.removeEventListener('resize', closeColorPicker);
  window.removeEventListener('blur', closeColorPicker);
  o.scrollHost && o.scrollHost.removeEventListener('scroll', o.onScroll, true);
  if(o.changed && o.last) pushRecent(o.last);
  if(o.opts.onClose) o.opts.onClose(o.last);
}

/* opts: { value, onChange(hex|null), onClose, allowNone, noneLabel, presets } */
NX.pickColor = function(anchor, opts){
  if(openCP && openCP.anchor === anchor){ closeColorPicker(); return; }
  closeColorPicker(); closeSelect();
  opts = opts || {};
  const presets = (opts.presets && opts.presets.length ? opts.presets : DEFAULT_PRESETS).map(normHex).filter(Boolean);
  const start = normHex(opts.value);
  let [h,s,v] = rgbToHsv(...hexToRgb(start || '#9AA0AC'));
  let isNone = !start && !!opts.allowNone;

  const pop = document.createElement('div');
  pop.className = 'nx-pop nx-cp';
  pop.setAttribute('role','dialog');
  pop.setAttribute('aria-label', opts.title || 'Pick a color');
  const recent = getRecent();
  pop.innerHTML = `
    <div class="nx-cp-sv"><div class="nx-cp-thumb"></div></div>
    <div class="nx-cp-hue"><div class="nx-cp-thumb"></div></div>
    <div class="nx-cp-row">
      <span class="nx-cp-prev"></span>
      <input class="nx-cp-hex" type="text" maxlength="7" spellcheck="false" autocomplete="off" aria-label="Hex color">
      ${window.EyeDropper ? `<button type="button" class="nx-cp-eye" title="Pick a color from the screen" aria-label="Pick from screen">${EYE}</button>` : ''}
    </div>
    <div class="nx-cp-sec">Presets</div>
    <div class="nx-cp-swatches" data-presets>${presets.map(c=>`<button type="button" class="nx-cp-swatch" data-c="${c}" style="--nx-c:${c}" aria-label="${c}"></button>`).join('')}</div>
    ${recent.length ? `<div class="nx-cp-sec">Recent</div><div class="nx-cp-swatches" data-recent>${recent.map(c=>`<button type="button" class="nx-cp-swatch" data-c="${c}" style="--nx-c:${c}" aria-label="${c}"></button>`).join('')}</div>` : ''}
    ${opts.allowNone ? `<button type="button" class="nx-cp-none">${esc(opts.noneLabel || 'Use theme default')}</button>` : ''}
  `;
  document.body.appendChild(pop);
  if(anchor) anchor.classList.add('open');

  const sv = pop.querySelector('.nx-cp-sv'), svT = sv.querySelector('.nx-cp-thumb');
  const hue = pop.querySelector('.nx-cp-hue'), hueT = hue.querySelector('.nx-cp-thumb');
  const hexIn = pop.querySelector('.nx-cp-hex');
  const state = { pop, anchor, opts, changed:false, last:start };

  function curHex(){ return rgbToHex(...hsvToRgb(h,s,v)); }
  function paint(skipInput){
    const hex = curHex();
    pop.style.setProperty('--nx-c', hex);
    sv.style.setProperty('--h', h);
    svT.style.left = (s*100) + '%'; svT.style.top = ((1-v)*100) + '%';
    svT.style.setProperty('--nx-c', hex);
    hueT.style.left = (h/360*100) + '%';
    hueT.style.setProperty('--nx-c', 'hsl('+h+',100%,50%)');
    if(!skipInput){ hexIn.value = isNone ? '' : hex; hexIn.placeholder = isNone ? (opts.noneLabel || 'Theme') : '#RRGGBB'; hexIn.classList.remove('bad'); }
    pop.querySelectorAll('.nx-cp-swatch').forEach(b=> b.classList.toggle('sel', !isNone && b.dataset.c === hex));
  }
  let raf = 0;
  function emit(){
    if(raf) return;
    raf = requestAnimationFrame(()=>{
      raf = 0;
      const hex = isNone ? null : curHex();
      state.last = hex; state.changed = true;
      if(opts.onChange) opts.onChange(hex);
    });
  }
  function setHex(hex, fromInput){
    const n = normHex(hex); if(!n) return false;
    [h,s,v] = rgbToHsv(...hexToRgb(n)); isNone = false; paint(fromInput); emit(); return true;
  }
  function dragArea(el, onMove){
    el.addEventListener('pointerdown', e=>{
      if(e.button !== 0) return;
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      const move = ev=>{ const r = el.getBoundingClientRect(); onMove(clamp01((ev.clientX - r.left)/r.width), clamp01((ev.clientY - r.top)/r.height)); isNone = false; paint(); emit(); };
      move(e);
      const up = ()=>{ el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); };
      el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    });
  }
  dragArea(sv, (x,y)=>{ s = x; v = 1 - y; });
  dragArea(hue, (x)=>{ h = x*360; });
  hexIn.addEventListener('input', ()=>{
    const raw = hexIn.value.trim();
    if(!raw){ hexIn.classList.remove('bad'); return; }
    if(normHex(raw)){ hexIn.classList.remove('bad'); setHex(raw, true); }
    else hexIn.classList.toggle('bad', raw.replace('#','').length >= 6);
  });
  hexIn.addEventListener('keydown', e=>{ if(e.key === 'Enter'){ e.preventDefault(); closeColorPicker(); } });
  pop.addEventListener('click', e=>{
    const sw = e.target.closest('.nx-cp-swatch'); if(sw){ setHex(sw.dataset.c); return; }
    if(e.target.closest('.nx-cp-none')){
      isNone = true; paint(); state.last = null; state.changed = false;
      if(opts.onChange) opts.onChange(null);
      closeColorPicker();
      return;
    }
    const eye = e.target.closest('.nx-cp-eye');
    if(eye && window.EyeDropper){
      new window.EyeDropper().open().then(r=>{ if(openCP === state) setHex(r.sRGBHex); }).catch(()=>{});
    }
  });

  paint();
  place(pop, (anchor || document.body).getBoundingClientRect(), { width:252 });

  const onDoc = e=>{ if(pop.contains(e.target) || (anchor && anchor.contains(e.target))) return; closeColorPicker(); };
  const onKey = e=>{ if(e.key === 'Escape'){ e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); closeColorPicker(); } };
  const scrollHost = anchor && anchor.closest('.settings-panels, .modal, .modal-backdrop') || null;
  let craf = 0;
  const onScroll = e=>{
    if(pop.contains(e.target) || craf || !anchor) return;
    craf = requestAnimationFrame(()=>{
      craf = 0;
      if(openCP !== state) return;
      const r = anchor.getBoundingClientRect();
      const hr = scrollHost ? scrollHost.getBoundingClientRect() : { top:0, bottom:window.innerHeight };
      if(r.bottom < hr.top || r.top > hr.bottom) closeColorPicker(); else place(pop, r, { width:252 });
    });
  };
  document.addEventListener('pointerdown', onDoc, true);
  document.addEventListener('keydown', onKey, true);
  window.addEventListener('resize', closeColorPicker);
  window.addEventListener('blur', closeColorPicker);
  if(scrollHost) scrollHost.addEventListener('scroll', onScroll, true);
  Object.assign(state, { onDoc, onKey, onScroll, scrollHost });
  openCP = state;
};
NX.closeColorPicker = closeColorPicker;

/* A button that shows the current color and opens the picker.
   btn: <button type="button" class="nx-color-btn"></button> (contents are generated) */
NX.colorButton = function(btn, cfg){
  cfg = cfg || {};
  let value = normHex(cfg.value);
  btn.classList.add('nx-color-btn');
  btn.type = 'button';
  btn.innerHTML = '<span class="nx-color-sw"></span><span class="nx-color-txt"></span>';
  const sw = btn.querySelector('.nx-color-sw'), txt = btn.querySelector('.nx-color-txt');
  function render(){
    if(value){ sw.classList.remove('none'); sw.style.setProperty('--nx-c', value); txt.textContent = value; txt.classList.remove('plain'); }
    else{ sw.classList.add('none'); sw.style.removeProperty('--nx-c'); txt.textContent = cfg.noneLabel || 'Theme default'; txt.classList.add('plain'); }
  }
  render();
  btn.addEventListener('click', ()=>{
    NX.pickColor(btn, {
      value, allowNone: !!cfg.allowNone, noneLabel: cfg.noneLabel, presets: cfg.presets, title: cfg.title,
      onChange: hex=>{ value = hex; render(); if(cfg.onChange) cfg.onChange(hex); },
    });
  });
  return {
    set(v){ value = normHex(v); render(); },
    get(){ return value; },
  };
};

})();
