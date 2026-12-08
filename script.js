(function(){
"use strict";

/* ================================================================
   ICONS — plain line icons, no emoji anywhere
================================================================= */
const ICONS = {
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 2.5l2.9 6.6 7.1.7-5.4 4.8 1.6 7-6.2-3.7-6.2 3.7 1.6-7-5.4-4.8 7.1-.7z"/></svg>',
  starFilled: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1"><path d="M12 2.5l2.9 6.6 7.1.7-5.4 4.8 1.6 7-6.2-3.7-6.2 3.7 1.6-7-5.4-4.8 7.1-.7z"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.07 0l2.83-2.83a5 5 0 0 0-7.07-7.07L11.5 4.5"/><path d="M14 11a5 5 0 0 0-7.07 0L4.1 13.83a5 5 0 0 0 7.07 7.07l1.36-1.36"/></svg>',
  dots: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>',
  restore: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
  upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7 8 5-5 5 5"/><path d="M5 21h14"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21V9"/><path d="m7 16 5 5 5-5"/><path d="M5 3h14"/></svg>',
  handle: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="9" cy="6" r="1.5"/><circle cx="15" cy="6" r="1.5"/><circle cx="9" cy="12" r="1.5"/><circle cx="15" cy="12" r="1.5"/><circle cx="9" cy="18" r="1.5"/><circle cx="15" cy="18" r="1.5"/></svg>',
  layout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>',
  video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="15" height="14" rx="2"/><path d="m17 10 5-3v10l-5-3Z"/></svg>',
  palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="8" r="1" fill="currentColor" stroke="none"/><circle cx="16" cy="10" r="1" fill="currentColor" stroke="none"/><circle cx="9" cy="15" r="1" fill="currentColor" stroke="none"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.7-10-9.2C.5 8.4 2 4.8 5.6 4.1 8 3.6 10.2 5 12 7.3 13.8 5 16 3.6 18.4 4.1 22 4.8 23.5 8.4 22 11.8 19.5 16.3 12 21 12 21Z"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5v14l12-7Z"/></svg>',
  duplicate: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  openAll: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/></svg>',
  theme: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
  image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.6"/><path d="m4 17 5-5 4 4 3-2 4 4"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82.33l.06.06a1.65 1.65 0 0 0 1-1.51V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
};

/* group / page icon library (functional line icons, no emoji) */
const ICON_LIB = {
  folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/></svg>',
  bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v18l-6-4-6 4Z"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.8 2.8 2.8 15.2 0 18M12 3c-2.8 2.8-2.8 15.2 0 18"/></svg>',
  code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m8 6-6 6 6 6"/><path d="m16 6 6 6-6 6"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h9v18H6a2 2 0 0 1-2-2Z"/><path d="M15 3h3a2 2 0 0 1 2 2v16h-5"/></svg>',
  briefcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M2 13h20"/></svg>',
  camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2Z"/><circle cx="12" cy="14" r="3.5"/></svg>',
  music: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
  film: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="18" rx="2"/><path d="M7 3v18M17 3v18M2 8h5M17 8h5M2 16h5M17 16h5"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-4.6-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.4-9.5 9-9.5 9Z"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg>',
  layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 2 7l10 5 10-5Z"/><path d="M2 12l10 5 10-5"/><path d="M2 17l10 5 10-5"/></svg>',
  terminal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m6 9 4 3-4 3"/><path d="M13 15h5"/></svg>',
  cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a5 5 0 1 1 1.3-9.8A6 6 0 1 1 17.5 19Z"/></svg>',
  tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12l-8 8-9-9V4h7l10 8Z"/><circle cx="7.5" cy="7.5" r="1" fill="currentColor" stroke="none"/></svg>',
  compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 6-6 2 2-6Z"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></svg>',
  rocket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c3 2 5 6 5 10 0 2-1 4-2 5l-3 3-3-3c-1-1-2-3-2-5 0-4 2-8 5-10Z"/><path d="M9 15l-3 3 1 3 3-1"/><path d="M15 15l3 3-1 3-3-1"/><circle cx="12" cy="10" r="1.6"/></svg>',
  flask: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 2v6L4 20a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2L15 8V2"/><path d="M8 2h8"/><path d="M7 15h10"/></svg>',
  coffee: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h14v7a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><path d="M17 8h2a3 3 0 0 1 0 6h-2"/><path d="M6 2v2M10 2v2"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10"/><path d="M11 20V4"/><path d="M18 20v-7"/></svg>',
  inbox: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 4h13l3.5 8v8H2v-8Z"/></svg>',
};
const ICON_KEYS = Object.keys(ICON_LIB);
function iconSvg(key){ return ICON_LIB[key] || ICON_LIB.folder; }

/* ================================================================
   PERSISTENCE  (IndexedDB primary, localStorage fallback/mirror)
================================================================= */
const APP_VERSION = '1.2.0';

const DB_NAME = 'nitrox-db';
const STORE = 'kv';
let idb = null;

function openDB(){
  return new Promise((resolve)=>{
    if(!('indexedDB' in window)){ resolve(null); return; }
    try{
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => { req.result.createObjectStore(STORE, {keyPath:'key'}); };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    }catch(e){ resolve(null); }
  });
}
function idbGet(key){
  return new Promise((resolve)=>{
    if(!idb) return resolve(undefined);
    try{
      const tx = idb.transaction(STORE,'readonly');
      const r = tx.objectStore(STORE).get(key);
      r.onsuccess = () => resolve(r.result ? r.result.value : undefined);
      r.onerror = () => resolve(undefined);
    }catch(e){ resolve(undefined); }
  });
}
function idbSet(key, value){
  return new Promise((resolve)=>{
    if(!idb) return resolve(false);
    try{
      const tx = idb.transaction(STORE,'readwrite');
      tx.objectStore(STORE).put({key, value});
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    }catch(e){ resolve(false); }
  });
}
const LS_KEY = 'nitrox-state-v1';
function lsGet(){ try{ const raw = localStorage.getItem(LS_KEY); return raw ? JSON.parse(raw) : undefined; }catch(e){ return undefined; } }
function lsSet(value){ try{ localStorage.setItem(LS_KEY, JSON.stringify(value)); return true; }catch(e){ return false; } }

/* ================================================================
   UTIL
================================================================= */
function uid(){ return (crypto.randomUUID ? crypto.randomUUID() : 'id-'+Date.now()+'-'+Math.random().toString(16).slice(2)); }
function now(){ return Date.now(); }
function escapeHtml(s){ return String(s==null?'':s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
let enterAnimTimer = null;
function debounce(fn, ms){ let t; return (...a)=>{ clearTimeout(t); t=setTimeout(()=>fn(...a), ms); }; }
function clamp(n, lo, hi){ return Math.max(lo, Math.min(hi, n)); }
function domainOf(url){
  try{ const u = new URL(url); return u.hostname.replace(/^www\./,''); }catch(e){ return String(url||'').replace(/^https?:\/\//,'').replace(/^www\./,'').split('/')[0]; }
}
function normalizeUrl(raw){
  let s = (raw||'').trim();
  if(!s) return '';
  if(!/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(s)) s = 'https://' + s;
  return s;
}
function bookmarkIconUrl(bm){
  if(bm && typeof bm.icon === 'string' && bm.icon.trim()) return bm.icon.trim();
  return faviconUrl(bm ? bm.url : '');
}
/* Downscale an uploaded icon to at most 128px so custom icons never bloat
   storage the way a full-resolution upload would. */
function fileToIconDataUrl(file){
  return new Promise((resolve, reject)=>{
    const reader = new FileReader();
    reader.onerror = ()=> reject(new Error('read'));
    reader.onload = ()=>{
      const src = String(reader.result||'');
      if(file.type === 'image/svg+xml'){ resolve(src); return; }
      const img = new Image();
      img.onload = ()=>{
        try{
          const max = 128;
          const scale = Math.min(1, max/Math.max(img.width||max, img.height||max));
          const c = document.createElement('canvas');
          c.width = Math.max(1, Math.round((img.width||max)*scale));
          c.height = Math.max(1, Math.round((img.height||max)*scale));
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
          resolve(c.toDataURL('image/png'));
        }catch(err){ resolve(src); }
      };
      img.onerror = ()=> resolve(src);
      img.src = src;
    };
    reader.readAsDataURL(file);
  });
}
function faviconUrl(url){
  const d = domainOf(url);
  return `https://www.google.com/s2/favicons?sz=64&domain=${encodeURIComponent(d)}`;
}
function titleFromDomain(url){
  const d = domainOf(url).split('.')[0] || 'Link';
  return d.charAt(0).toUpperCase() + d.slice(1);
}
function timeAgo(ts){
  const s = Math.floor((now()-ts)/1000);
  if(s<60) return 'just now';
  const m = Math.floor(s/60); if(m<60) return m+'m ago';
  const h = Math.floor(m/60); if(h<24) return h+'h ago';
  const d = Math.floor(h/24); if(d<30) return d+'d ago';
  const mo = Math.floor(d/30); if(mo<12) return mo+'mo ago';
  return Math.floor(mo/12)+'y ago';
}
function highlight(text, q){
  const esc = escapeHtml(text);
  if(!q) return esc;
  const escQ = escapeHtml(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  try{ return esc.replace(new RegExp('('+escQ+')','ig'), '<mark>$1</mark>'); }catch(e){ return esc; }
}

const TINTS = ['#F2F2F5','#C7C9D1','#9AA0AC','#6B7280','#3A3D46','#17181C'];
const ACCENT_PRESETS = ['#F2F2F5','#C7C9D1','#9AA0AC','#6B7280','#3A3D46','#17181C'];
const WARM_PRESETS   = ['#C7C9D1','#9AA0AC','#767B87','#545863','#26272C','#050506'];

/* ---- font catalogue ----
   BASE_FONTS ship in the <link> in index.html. Everything else is fetched on
   demand (only when selected, or when Settings is opened for the previews). */
const BASE_FONTS = new Set(['Fraunces','Inter','JetBrains Mono','Space Grotesk','IBM Plex Serif','IBM Plex Sans','Sora','Playfair Display','Manrope']);
const GFONT_SPEC = {
  'Poppins':'Poppins:wght@400;500;600;700',
  'DM Sans':'DM+Sans:wght@400;500;600;700',
  'DM Serif Display':'DM+Serif+Display',
  'Outfit':'Outfit:wght@400;500;600;700',
  'Plus Jakarta Sans':'Plus+Jakarta+Sans:wght@400;500;600;700;800',
  'Lexend':'Lexend:wght@400;500;600;700',
  'Nunito':'Nunito:wght@400;500;600;700;800',
  'Montserrat':'Montserrat:wght@400;500;600;700;800',
  'Rubik':'Rubik:wght@400;500;600;700',
  'Work Sans':'Work+Sans:wght@400;500;600;700',
  'Lora':'Lora:wght@400;500;600;700',
  'Merriweather':'Merriweather:wght@400;700',
  'Cormorant Garamond':'Cormorant+Garamond:wght@500;600;700',
  'Syne':'Syne:wght@500;600;700;800',
  'Space Mono':'Space+Mono:wght@400;700',
  'Orbitron':'Orbitron:wght@500;600;700;800',
  'Bebas Neue':'Bebas+Neue',
  'Audiowide':'Audiowide',
  'Righteous':'Righteous',
  'Pacifico':'Pacifico',
};
const loadedFonts = new Set(BASE_FONTS);
function ensureFonts(names){
  const need = [...new Set(names)].filter(n=> n && !loadedFonts.has(n) && GFONT_SPEC[n]);
  if(!need.length) return;
  need.forEach(n=> loadedFonts.add(n));
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?' + need.map(n=>'family='+GFONT_SPEC[n]).join('&') + '&display=swap';
  document.head.appendChild(link);
}
function ensureAllFonts(){ ensureFonts(Object.keys(GFONT_SPEC)); }

function fam(name, kind){ return name==='system' ? 'system-ui,sans-serif' : `'${name}',${kind||'sans-serif'}`; }
function mkPair(id, label, group, d, dk, b, bk){
  const display = fam(d,dk), body = fam(b,bk||'sans-serif');
  const bits = label.split(' / ');
  const parts = [];
  bits.forEach((t,i)=>{ if(i) parts.push({t:' / ', f:''}); parts.push({ t, f: i===0 ? display : body }); });
  return { id, label, group, display, body, parts, fams:[d,b].filter(x=>x!=='system') };
}
const FONT_PAIRS = [
  mkPair('fraunces-inter','Fraunces / Inter','Serif headings','Fraunces','serif','Inter'),
  mkPair('plex-plex','IBM Plex Serif / Sans','Serif headings','IBM Plex Serif','serif','IBM Plex Sans'),
  mkPair('playfair-manrope','Playfair / Manrope','Serif headings','Playfair Display','serif','Manrope'),
  mkPair('dmserif-dmsans','DM Serif Display / DM Sans','Serif headings','DM Serif Display','serif','DM Sans'),
  mkPair('cormorant-inter','Cormorant Garamond / Inter','Serif headings','Cormorant Garamond','serif','Inter'),
  mkPair('lora-nunito','Lora / Nunito','Serif headings','Lora','serif','Nunito'),
  mkPair('merri-work','Merriweather / Work Sans','Serif headings','Merriweather','serif','Work Sans'),
  mkPair('sora-sora','Sora','Clean sans','Sora','sans-serif','Sora'),
  mkPair('manrope-solo','Manrope','Clean sans','Manrope','sans-serif','Manrope'),
  mkPair('grotesk-inter','Space Grotesk / Inter','Clean sans','Space Grotesk','sans-serif','Inter'),
  mkPair('poppins-solo','Poppins','Clean sans','Poppins','sans-serif','Poppins'),
  mkPair('outfit-solo','Outfit','Clean sans','Outfit','sans-serif','Outfit'),
  mkPair('jakarta-solo','Plus Jakarta Sans','Clean sans','Plus Jakarta Sans','sans-serif','Plus Jakarta Sans'),
  mkPair('dmsans-solo','DM Sans','Clean sans','DM Sans','sans-serif','DM Sans'),
  mkPair('lexend-solo','Lexend','Clean sans','Lexend','sans-serif','Lexend'),
  mkPair('montserrat-solo','Montserrat','Clean sans','Montserrat','sans-serif','Montserrat'),
  mkPair('nunito-solo','Nunito','Clean sans','Nunito','sans-serif','Nunito'),
  mkPair('rubik-solo','Rubik','Clean sans','Rubik','sans-serif','Rubik'),
  mkPair('syne-inter','Syne / Inter','Bold & techy','Syne','sans-serif','Inter'),
  mkPair('orbitron-grotesk','Orbitron / Space Grotesk','Bold & techy','Orbitron','sans-serif','Space Grotesk'),
  mkPair('bebas-inter','Bebas Neue / Inter','Bold & techy','Bebas Neue','sans-serif','Inter'),
  mkPair('mono-mono','JetBrains Mono','Bold & techy','JetBrains Mono','monospace','JetBrains Mono','monospace'),
  mkPair('spacemono-solo','Space Mono','Bold & techy','Space Mono','monospace','Space Mono','monospace'),
  mkPair('system','System UI','System','system','sans-serif','system'),
];

/* clock typefaces: a bigger, showier list than the UI pairings */
const CLOCK_FONTS = [
  ['Fraunces','serif'],['Playfair Display','serif'],['DM Serif Display','serif'],['Cormorant Garamond','serif'],['Lora','serif'],
  ['Inter','sans-serif'],['Sora','sans-serif'],['Manrope','sans-serif'],['Poppins','sans-serif'],['Outfit','sans-serif'],['Montserrat','sans-serif'],['Lexend','sans-serif'],
  ['Space Grotesk','sans-serif'],['Syne','sans-serif'],['Rubik','sans-serif'],
  ['Orbitron','sans-serif'],['Audiowide','sans-serif'],['Righteous','sans-serif'],['Bebas Neue','sans-serif'],['Pacifico','cursive'],
  ['JetBrains Mono','monospace'],['Space Mono','monospace'],
].map(([name,kind])=>({ id:name, label:name, css:`'${name}',${kind}` }));
/* every typeface Nitrox ships, for the per-element font pickers */
const FONT_KIND = { 'Fraunces':'serif','Playfair Display':'serif','IBM Plex Serif':'serif','DM Serif Display':'serif','Cormorant Garamond':'serif','Lora':'serif','Merriweather':'serif','JetBrains Mono':'monospace','Space Mono':'monospace','Pacifico':'cursive' };
const TEXT_FONTS = [...new Set(['Inter','Sora','Manrope','Space Grotesk','IBM Plex Sans','JetBrains Mono','Fraunces','Playfair Display','IBM Plex Serif', ...Object.keys(GFONT_SPEC)])]
  .sort((a,b)=>a.localeCompare(b)).map(n=>({ id:n, label:n, css:`'${n}',${FONT_KIND[n]||'sans-serif'}` }));
function textFontCss(id){
  const f = TEXT_FONTS.find(x=>x.id===id);
  return f ? f.css : null;
}
function clockFontCss(id){
  const f = CLOCK_FONTS.find(x=>x.id===id);
  return f ? f.css : null;
}

const DATE_FORMATS = [
  { id:'short',   label:'Short',   sub:'Fri, Dec 4',        opts:{weekday:'short', month:'short', day:'numeric'} },
  { id:'long',    label:'Long',    sub:'Friday, December 4',opts:{weekday:'long', month:'long', day:'numeric'} },
  { id:'full',    label:'Full',    sub:'Fri, Dec 4, 2026',  opts:{weekday:'short', month:'short', day:'numeric', year:'numeric'} },
  { id:'numeric', label:'Numeric', sub:'12/04/2026',        opts:{day:'2-digit', month:'2-digit', year:'numeric'} },
  { id:'none',    label:'Hidden',  sub:'No date',           opts:null },
];

/* wallpapers that ship with the extension (files live in /wallpapers) */
const BUILTIN_WALLPAPERS = [
  { id:'liquid',  label:'Liquid Onyx',    file:'wallpapers/liquid.jpg',  thumb:'wallpapers/liquid-thumb.jpg' },
  { id:'crown',   label:'The Dark Crown', file:'wallpapers/crown.jpg',   thumb:'wallpapers/crown-thumb.jpg' },
  { id:'redcar',  label:'Orbit Red',      file:'wallpapers/redcar.jpg',  thumb:'wallpapers/redcar-thumb.jpg' },
  { id:'tealcar', label:'Teal Drift',     file:'wallpapers/tealcar.jpg', thumb:'wallpapers/tealcar-thumb.jpg' },
];
const DEFAULT_WALLPAPER = { type:'builtin', value:'liquid' };

const WALLPAPER_PRESETS = [
  { id:'aurora', label:'Aurora', css:'radial-gradient(circle at 20% 20%, #274a7a 0%, transparent 45%), radial-gradient(circle at 80% 80%, #6b3f8f 0%, transparent 50%), linear-gradient(160deg,#0a0c14,#0a0c12)' },
  { id:'ember', label:'Ember', css:'radial-gradient(circle at 15% 85%, #7a3a1f 0%, transparent 50%), radial-gradient(circle at 85% 15%, #3a1f2f 0%, transparent 50%), linear-gradient(160deg,#100a0a,#0c0a0e)' },
  { id:'mint', label:'Mint', css:'radial-gradient(circle at 25% 20%, #1f5a4a 0%, transparent 50%), radial-gradient(circle at 80% 80%, #2f4a6a 0%, transparent 50%), linear-gradient(160deg,#0a1210,#0a0c12)' },
  { id:'blush', label:'Blush', css:'radial-gradient(circle at 20% 30%, #6a3a54 0%, transparent 50%), radial-gradient(circle at 80% 75%, #3a4a7a 0%, transparent 50%), linear-gradient(160deg,#120a10,#0a0c12)' },
  { id:'slate', label:'Slate', css:'radial-gradient(circle at 30% 25%, #2c3648 0%, transparent 50%), radial-gradient(circle at 75% 80%, #1e2530 0%, transparent 55%), linear-gradient(160deg,#12151c,#0d0f14)' },
];

/* Animated backgrounds are built from blobs (see applyWallpaper). x/y are
   percentages, s is a size in vmax, dx/dy the drift in vw/vh, d the depth for
   the pointer parallax. The same data builds the swatch preview. */
const ANIMATED_WALLPAPER_PRESETS = [
  { id:'nebula', label:'Nebula', base:'#080a13', blobs:[
    {c:'#2f45a8',x:14,y:20,s:70,dur:38,dx:9,dy:7,d:18}, {c:'#7a34a6',x:86,y:28,s:66,dur:44,dx:-8,dy:9,d:30},
    {c:'#1f6a7e',x:52,y:88,s:72,dur:52,dx:7,dy:-8,d:12}, {c:'#4a2f9a',x:36,y:56,s:44,dur:30,dx:-6,dy:6,d:42} ] },
  { id:'lava', label:'Lava Flow', base:'#0f0808', blobs:[
    {c:'#b2392b',x:80,y:18,s:66,dur:36,dx:-8,dy:8,d:20}, {c:'#8a2f1c',x:18,y:82,s:72,dur:46,dx:9,dy:-7,d:14},
    {c:'#d0702e',x:62,y:88,s:40,dur:28,dx:-7,dy:-6,d:40}, {c:'#4a1620',x:46,y:46,s:62,dur:50,dx:6,dy:8,d:26} ] },
  { id:'aurora-drift', label:'Aurora Drift', base:'#08100f', blobs:[
    {c:'#1f8a70',x:24,y:24,s:68,dur:40,dx:9,dy:6,d:22}, {c:'#3558b8',x:76,y:30,s:64,dur:46,dx:-9,dy:8,d:16},
    {c:'#5a34a8',x:50,y:84,s:70,dur:54,dx:6,dy:-8,d:12}, {c:'#36c2a0',x:64,y:52,s:34,dur:26,dx:-5,dy:7,d:46} ] },
  { id:'tide', label:'Tide', base:'#080f14', blobs:[
    {c:'#1f5a82',x:28,y:30,s:70,dur:42,dx:8,dy:7,d:18}, {c:'#2f9aac',x:72,y:72,s:66,dur:48,dx:-8,dy:-7,d:26},
    {c:'#14304a',x:50,y:50,s:80,dur:56,dx:5,dy:6,d:10}, {c:'#46c4d0',x:84,y:22,s:32,dur:28,dx:-6,dy:8,d:44} ] },
  { id:'orchid', label:'Orchid', base:'#0d0813', blobs:[
    {c:'#7a34a6',x:22,y:26,s:66,dur:40,dx:8,dy:8,d:20}, {c:'#b03a86',x:78,y:70,s:64,dur:46,dx:-9,dy:-6,d:28},
    {c:'#3238a0',x:70,y:20,s:58,dur:52,dx:-6,dy:9,d:14}, {c:'#d45aae',x:34,y:80,s:34,dur:27,dx:7,dy:-6,d:46} ] },
  { id:'deepspace', label:'Deep Space', base:'#05060c', blobs:[
    {c:'#1c2f6a',x:20,y:30,s:72,dur:44,dx:8,dy:6,d:16}, {c:'#0e5578',x:80,y:64,s:68,dur:50,dx:-8,dy:-7,d:24},
    {c:'#40206e',x:58,y:16,s:56,dur:38,dx:-6,dy:8,d:30}, {c:'#2f7ab8',x:44,y:78,s:30,dur:26,dx:6,dy:-5,d:48} ] },
];
ANIMATED_WALLPAPER_PRESETS.forEach(p=>{
  p.css = p.blobs.map(b=>`radial-gradient(circle at ${b.x}% ${b.y}%, ${b.c} 0%, transparent 46%)`).join(', ') + `, linear-gradient(160deg, ${p.base}, ${p.base})`;
});

const TINT_PRESETS = [
  { id:null,      label:'None',   hex:null },
  { id:'#14161E', label:'Smoke',  hex:'#14161E' },
  { id:'#BFE3FF', label:'Ice',    hex:'#BFE3FF' },
  { id:'#FFC1D6', label:'Rose',   hex:'#FFC1D6' },
  { id:'#B6F2D5', label:'Mint',   hex:'#B6F2D5' },
  { id:'#FFD9A0', label:'Amber',  hex:'#FFD9A0' },
  { id:'#CBB6FF', label:'Violet', hex:'#CBB6FF' },
  { id:'accent',  label:'Accent', hex:null },
];
const GLASS_STYLES = [
  { id:'frost',   label:'Frost',   sub:'Soft frosted glass \u2014 the classic Nitrox look', v:{glassBlur:22, glassAlphaMult:1, glassSat:1,   glassBorder:1,  glassSheen:1} },
  { id:'crystal', label:'Crystal', sub:'Clear and sharp, with bright prismatic edges',    v:{glassBlur:20, glassAlphaMult:1, glassSat:1,   glassBorder:1,  glassSheen:1.2} },
  { id:'liquid',  label:'Liquid',  sub:'Clear, with lens-like bending at the edges \u2014 like Apple\u2019s Liquid Glass', v:{glassBlur:22, glassAlphaMult:1, glassSat:1.3, glassBorder:1,  glassSheen:1} },
  { id:'smoke',   label:'Smoke',   sub:'Dark, heavy and moody',                           v:{glassBlur:26, glassAlphaMult:1, glassSat:.9,  glassBorder:.8, glassSheen:.6} },
  { id:'matte',   label:'Matte',   sub:'Solid and flat, no blur at all',                  v:{glassBlur:0,  glassAlphaMult:1, glassSat:1,   glassBorder:.7, glassSheen:0} },
];

const THEME_PRESETS = [
  { id:'monochrome', label:'Monochrome', accent:'#E7E9EE', accentWarm:'#84899A' },
  { id:'ocean',    label:'Ocean',     accent:'#6FD6E0', accentWarm:'#3E7CB1' },
  { id:'sunset',   label:'Sunset',    accent:'#FFB37B', accentWarm:'#E5566B' },
  { id:'forest',   label:'Forest',    accent:'#8FD19E', accentWarm:'#2F8F5B' },
  { id:'berry',    label:'Berry',     accent:'#E29CF0', accentWarm:'#8B4FD1' },
  { id:'amber',    label:'Amber',     accent:'#FFD27A', accentWarm:'#D98A2B' },
  { id:'rosegold', label:'Rose Gold', accent:'#F3B9C5', accentWarm:'#C77B8B' },
  { id:'lagoon',   label:'Lagoon',    accent:'#7FE7C4', accentWarm:'#2F9E9E' },
];

const SEARCH_ENGINES = [
  { id:'google',     label:'Google',     url:'https://www.google.com/search?q=' },
  { id:'bing',       label:'Bing',       url:'https://www.bing.com/search?q=' },
  { id:'duckduckgo', label:'DuckDuckGo', url:'https://duckduckgo.com/?q=' },
  { id:'brave',      label:'Brave',      url:'https://search.brave.com/search?q=' },
  { id:'ecosia',     label:'Ecosia',     url:'https://www.ecosia.org/search?q=' },
  { id:'startpage',  label:'Startpage',  url:'https://www.startpage.com/sp/search?query=' },
  { id:'yahoo',      label:'Yahoo',      url:'https://search.yahoo.com/search?p=' },
];

/* ================================================================
   STATE — no seed content. A truly blank slate.
================================================================= */
function seedState(){
  return {
    version: 6,
    settings: {
      theme: 'dark',
      privacy: false,
      brandName: 'Nitrox',
      hideBrandName: false,
      accent: '#E7E9EE',
      accentWarm: '#84899A',
      themeId: 'monochrome',
      glassBlur: 22,
      glassAlphaMult: 1,
      radiusLg: 22,
      shadowMult: 1,
      fontPair: 'fraunces-inter',
      fontScale: 1,
      reduceMotion: false,
      compactMode: false,
      wallpaper: { ...DEFAULT_WALLPAPER },
      recentWallpapers: [],
      wallpaperDimMult: 0.05,
      onboarded: false,
      wallpaperBlur: 0,
      searchEngine: 'google',
      /* layout */
      columns: '4',
      contentMax: 1360,
      pageGutter: 64,
      gridGap: 20,
      animSpeed: 1,
      /* behaviour + visibility */
      alwaysShowControls: false,
      openInNewTab: false,
      showFavicons: true,
      showUrls: false,
      showGroupIcons: true,
      showCounts: false,
      showSearch: true,
      showChips: true,
      showWebSearch: true,
      showClock: true,
      clock24h: false,
      greetingName: '',
      /* glass */
      glassStyle: 'frost',
      autoContrast: 'ask',
      pageInk: null,
      contrastDismissed: null,
      liquidShader: true,
      liquidLowPower: false,
      liquidEdge: 0.4,
      topSearchMode: 'web',
      liquidBevel: 1,
      liquidBend: 1,
      liquidFringe: 1,
      glassTintTargets: { groups:true, bar:true, menus:true },
      glassTint: null,
      glassTintStrength: 0.5,
      glassSat: 1,
      glassBorder: 1,
      glassSheen: 1,
      /* text */
      tileTextColor: null,
      groupTextColor: null,
      tileFont: 'auto',
      groupFont: 'auto',
      tileTextSize: 1,
      tileTextWeight: 600,
      textShadow: 1,
      /* clock */
      clockPos: 'bar',
      clockAlign: 'center',
      clockFont: 'auto',
      clockSize: 1,
      clockWeight: 600,
      clockColor: null,
      clockSeconds: false,
      clockDate: 'short',
      clockGreeting: true,
      /* wallpaper → theme prompt: ask | auto | off */
      wallpaperTheming: 'ask',
    },
    workspaces: [],
    activeWorkspaceId: null,
    boards: [],
    bookmarks: [],
  };
}

let state = null;
const saveDebounced = debounce(persist, 300);

/* A video/image wallpaper is stored as a data: URL and can be tens of
   megabytes. JSON.stringify-ing that into the localStorage mirror blocks the
   main thread on every save — long enough to stall the compositor and drop
   wallpaper frames. IndexedDB keeps the real value (structured clone, no
   stringify); the mirror keeps everything except the media payload. */
function stateForMirror(s){
  const w = s && s.settings && s.settings.wallpaper;
  if(!w || typeof w.value !== 'string' || !w.value.startsWith('data:')) return s;
  return { ...s, settings: { ...s.settings, wallpaper: { ...w, value:'', pendingHeavy:true } } };
}

async function persist(){
  /* never serialise in the middle of a drag — it competes with the drag loop */
  if(activeDrag){ saveDebounced(); return; }
  const ok = await idbSet('app-state', state);
  const mirror = stateForMirror(state);
  /* if IndexedDB is unavailable the mirror is the only copy, so it has to
     carry the media too (and may legitimately fail on quota) */
  lsSet(ok ? mirror : state);
  publishMenuIndex();
}

async function loadState(){
  idb = await openDB();
  await loadWpLibrary();
  let loaded = await idbGet('app-state');
  if(!loaded) loaded = lsGet();
  state = normalizeState(loaded);
}

/* Takes any partially-shaped state (fresh load, or a restored backup) and
   returns a complete, self-consistent state object. */
function normalizeState(input){
  /* an existing install (it already has pages) should never be sent through first-launch setup */
  const hadOnboardedKey = !!(input && input.settings && input.settings.onboarded != null);
  const hadData = !!(input && Array.isArray(input.workspaces) && input.workspaces.length);
  let loaded = input;
  if(!loaded || typeof loaded !== 'object') loaded = seedState();
  const seed = seedState();
  for(const k of Object.keys(seed)){ if(!(k in loaded) || loaded[k]==null) loaded[k] = seed[k]; }
  if(!loaded.settings || typeof loaded.settings !== 'object') loaded.settings = seed.settings;
  for(const k of Object.keys(seed.settings)){ if(!(k in loaded.settings) || loaded.settings[k]==null) loaded.settings[k] = seed.settings[k]; }
  if(!Array.isArray(loaded.workspaces)) loaded.workspaces = [];
  if(!Array.isArray(loaded.boards)) loaded.boards = [];
  if(!Array.isArray(loaded.bookmarks)) loaded.bookmarks = [];
  /* prune orphans that would otherwise crash renders */
  const wsIds = new Set(loaded.workspaces.map(w=>w.id));
  loaded.boards = loaded.boards.filter(b=> b && b.id && wsIds.has(b.workspaceId));
  const boardIds = new Set(loaded.boards.map(b=>b.id));
  loaded.bookmarks = loaded.bookmarks.filter(bm=> bm && bm.id && boardIds.has(bm.boardId));
  if((loaded.version||0) < 4){
    if(loaded.settings.columns === 'auto') loaded.settings.columns = '4';
    loaded.settings.showUrls = false;
    loaded.settings.showCounts = false;
    loaded.settings.openInNewTab = false;
    loaded.version = 4;
  }
  if((loaded.version||0) < 5){
    loaded.version = 5;
  }
  if((loaded.version||0) < 6){
    /* 1.2: new installs start on the Liquid Onyx wallpaper; carry existing
       "no wallpaper" setups over to it once */
    const w = loaded.settings.wallpaper;
    if(!w || w.type === 'none') loaded.settings.wallpaper = { ...DEFAULT_WALLPAPER };
    loaded.version = 6;
  }
  if(!hadOnboardedKey && hadData) loaded.settings.onboarded = true;
  if(!Array.isArray(loaded.settings.recentWallpapers)) loaded.settings.recentWallpapers = [];
  if(loaded.activeWorkspaceId && !wsIds.has(loaded.activeWorkspaceId)) loaded.activeWorkspaceId = null;
  if(!loaded.activeWorkspaceId && loaded.workspaces.length) loaded.activeWorkspaceId = loaded.workspaces[0].id;
  return loaded;
}
function mutate(fn){ fn(state); saveDebounced(); }

/* ================================================================
   TOASTS
================================================================= */
function toast(msg, type='info'){
  const root = document.getElementById('toastRoot');
  const el = document.createElement('div');
  el.className = 'toast glass ' + type;
  el.innerHTML = `${ICONS[type==='success'?'check':type==='error'?'close':'info']}<span></span>`;
  el.querySelector('span').textContent = msg;
  root.appendChild(el);
  setTimeout(()=>{ el.classList.add('leaving'); setTimeout(()=>el.remove(), 260); }, 3200);
}

/* ================================================================
   DERIVED HELPERS
================================================================= */
function activeWorkspace(){ return state.workspaces.find(w=>w.id===state.activeWorkspaceId) || null; }
function boardsForActiveWs(){
  if(!state.activeWorkspaceId) return [];
  return state.boards
    .filter(b=>b.workspaceId===state.activeWorkspaceId && !b.deletedAt)
    .sort((a,b)=> (a.col??0)-(b.col??0) || (a.order??0)-(b.order??0));
}
function bookmarksForBoard(boardId){
  return state.bookmarks.filter(bm=>bm.boardId===boardId && !bm.deletedAt).sort((a,b)=>(a.order??0)-(b.order??0));
}
function nextOrder(list){ return list.length ? Math.max(...list.map(i=>i.order||0))+1 : 0; }

/* ================================================================
   UI STATE (ephemeral)
================================================================= */
const ui = { search:'', filter:'all', settingsTab:'appearance' };
/* true only for renders that should replay the entry animation (first paint,
   workspace switch). Replaying it on every edit/drag re-render forced every
   glass pane to be re-rasterised and made columns flicker. */
let boardRenderIsMount = true;

/* ================================================================
   COLUMN LAYOUT
================================================================= */
function columnCount(){
  const c = state.settings.columns;
  if(c && c !== 'auto') return clamp(Number(c)||1, 1, 6);
  const area = document.getElementById('boardArea');
  const w = (area && area.clientWidth) || window.innerWidth;
  return clamp(Math.floor(w / 340) || 1, 1, 5);
}
/* Narrow windows get fewer columns than the user chose — folded for display
   only, so widening the window again brings their arrangement straight back. */
let lastRenderedCols = 0;
function fitColumns(n){
  const area = document.getElementById('boardArea');
  const w = (area && area.clientWidth) || window.innerWidth;
  return clamp(Math.min(n, Math.floor(w / 250) || 1), 1, n);
}
function foldColumns(buckets, cols){
  const out = Array.from({length:cols}, ()=>[]);
  const rows = Math.max(0, ...buckets.map(b=>b.length));
  let k = 0;
  for(let r=0; r<rows; r++) buckets.forEach(b=>{ if(b[r]) out[k++ % cols].push(b[r]); });
  return out;
}
/* Guarantees every group has a valid col + contiguous order inside it. */
function normalizeLayout(cols){
  const boards = boardsForActiveWs();
  let changed = false;
  const buckets = Array.from({length:cols}, ()=>[]);
  boards.forEach((b, i)=>{
    let col = Number.isInteger(b.col) ? b.col : (i % cols);
    if(col < 0 || col >= cols) col = i % cols;
    buckets[col].push(b);
  });
  buckets.forEach((list, col)=>{
    list.forEach((b, i)=>{
      if(b.col !== col || b.order !== i){ b.col = col; b.order = i; changed = true; }
    });
  });
  if(changed) saveDebounced();
  return buckets;
}

/* ================================================================
   RENDER: PAGES (workspaces)
================================================================= */
function renderWorkspaceTabs(){
  const wrap = document.getElementById('workspaceTabs');
  const tabs = state.workspaces.slice().sort((a,b)=>(a.order??0)-(b.order??0)).map(ws=>{
    const active = ws.id===state.activeWorkspaceId;
    return `<button class="ws-tab ${active?'active':''}" data-ws="${ws.id}" style="--tab-color:${ws.color||'var(--accent)'}" title="${escapeHtml(ws.name)} — double-click to edit">
      <span class="dot"></span>${iconSvg(ws.icon)}<span>${escapeHtml(ws.name)}</span>
    </button>`;
  }).join('');
  wrap.innerHTML = tabs + `<button class="ws-add" id="wsAddBtn" title="New page" aria-label="New page">${ICONS.plus}</button>`;

  wrap.querySelectorAll('.ws-tab').forEach(el=>{
    el.addEventListener('click', ()=>{
      if(el.dataset.suppressClick==='1'){ delete el.dataset.suppressClick; return; }
      if(el.dataset.ws === state.activeWorkspaceId) return;
      mutate(s=>{ s.activeWorkspaceId = el.dataset.ws; });
      boardRenderIsMount = true; /* switching page is a real mount */
      renderAll();
    });
    el.addEventListener('dblclick', ()=> openWorkspaceEditModal(el.dataset.ws));
  });
  document.getElementById('wsAddBtn').addEventListener('click', ()=> openWorkspaceEditModal(null));

  setupWorkspaceDrag(wrap);
}


/* ================================================================
   RENDER: BOARD (groups in columns)
================================================================= */
function matchesFilter(bm){
  if(ui.filter==='starred' && !bm.starred) return false;
  if(ui.filter==='recent' && (now()-(bm.createdAt||0)) > 1000*60*60*24*7) return false;
  return true;
}
function matchesSearch(bm){
  if(!ui.search) return true;
  const q = ui.search.toLowerCase();
  return (bm.title||'').toLowerCase().includes(q) || (bm.url||'').toLowerCase().includes(q) || (bm.note||'').toLowerCase().includes(q);
}
function boardMatchesSearch(board){
  if(!ui.search) return true;
  return (board.title||'').toLowerCase().includes(ui.search.toLowerCase());
}

function insertSlotHtml(col, index, last){
  return `<button class="insert-slot ${last?'last':''}" data-ins-col="${col}" data-ins-index="${index}" title="New group here" aria-label="New group here">${ICONS.plus}<span>New group</span></button>`;
}

function renderBoardGrid(){
  const area = document.getElementById('boardArea');
  const countEl = document.getElementById('resultCount');
  countEl.textContent = '';

  if(!state.activeWorkspaceId || state.workspaces.length===0){
    area.innerHTML = `<div class="empty-state">
      <div class="glyph">${ICONS.layout}</div>
      <h3>No pages yet</h3>
      <p>A page holds its own groups and bookmarks — like separate desks for work, personal, or anything else.</p>
      <button class="btn" id="emptyAddWs">${ICONS.plus} New page</button>
    </div>`;
    area.querySelector('#emptyAddWs').addEventListener('click', ()=> openWorkspaceEditModal(null));
    return;
  }

  const storedCols = columnCount();
  const cols = fitColumns(storedCols);
  lastRenderedCols = cols;
  let buckets = normalizeLayout(storedCols);
  if(cols < storedCols) buckets = foldColumns(buckets, cols);
  const allBoards = boardsForActiveWs();

  const emptyHint = allBoards.length===0 ? `<div class="empty-state">
      <div class="glyph">${ICONS.layout}</div>
      <h3>This page is empty</h3>
      <p>Create your first group to start collecting links behind glass. Afterwards, hover anywhere between or beside groups to slot new ones in.</p>
      <button class="btn" id="emptyAddBoard">${ICONS.plus} New group</button>
    </div>` : '';


  const isFiltering = !!ui.search || ui.filter!=='all';
  let visibleCount = 0, totalBookmarks = 0, paneIndex = 0;

  const colsHtml = buckets.map((list, col)=>{
    /* Collect the panes that survive the current filter first, then join them
       with insert slots. Building it this way means a filtered-out group can
       never leave an orphan slot behind (two stacked slots looked like a
       blank ghost gap in the column). */
    const shown = [];
    list.forEach((board, idx)=>{
      const all = bookmarksForBoard(board.id);
      totalBookmarks += all.length;
      const bms = all.filter(matchesFilter).filter(matchesSearch);
      const titleHit = boardMatchesSearch(board);
      const hidden = isFiltering && bms.length===0 && !(ui.search && titleHit && ui.filter==='all');
      visibleCount += bms.length;
      if(hidden) return;
      shown.push({ html: paneHtml(board, all, bms, isFiltering, paneIndex++), index: idx+1 });
    });
    /* no slot above the first group — only between groups and at the end */
    let inner = '';
    shown.forEach((entry, i)=>{
      inner += entry.html;
      if(i < shown.length-1) inner += insertSlotHtml(col, entry.index, false);
    });
    inner += insertSlotHtml(col, list.length, true);
    return `<div class="board-col" data-col="${col}">${inner}</div>`;
  }).join('');

  /* the entry animation is for real mounts only, not for every re-render */
  const animate = boardRenderIsMount;
  boardRenderIsMount = false;
  const scrollY = window.scrollY;
  area.innerHTML = emptyHint + `<div class="board-cols${animate?' enter-anim':''}" id="boardCols">${colsHtml}</div>`;
  if(animate){
    /* drop the entry-animation class once the stagger is done, so the panes
       stop carrying animation state (and get their real glass blur back) */
    const cols = area.querySelector('.board-cols');
    clearTimeout(enterAnimTimer);
    enterAnimTimer = setTimeout(()=>{ cols && cols.classList.remove('enter-anim'); }, 900);
  }
  if(window.scrollY !== scrollY) window.scrollTo(0, scrollY);

  if(isFiltering){
    countEl.textContent = `${visibleCount} of ${totalBookmarks} link${totalBookmarks===1?'':'s'}`;
  }
  const emptyBtn = area.querySelector('#emptyAddBoard');
  if(emptyBtn) emptyBtn.addEventListener('click', ()=> openBoardEditModal(null, {col:0, index:0}));

  const grid = document.getElementById('boardCols');

  grid.querySelectorAll('[data-ins-col]').forEach(el=>{
    el.addEventListener('click', ()=> openBoardEditModal(null, { col:Number(el.dataset.insCol), index:Number(el.dataset.insIndex) }));
  });
  grid.querySelectorAll('[data-add-bookmark]').forEach(el=>{
    el.addEventListener('click', ()=> openBookmarkEditModal(null, el.dataset.addBookmark));
  });
  grid.querySelectorAll('[data-board-menu]').forEach(el=>{
    el.addEventListener('click', (e)=>{ e.stopPropagation(); openBoardMenu(el, el.dataset.boardMenu); });
  });
  grid.querySelectorAll('.pane-head').forEach(el=>{
    el.addEventListener('dblclick', ()=> openBoardEditModal(el.dataset.dragBoard));
  });
  grid.querySelectorAll('.tile').forEach(el=> wireTileEvents(el));
  grid.querySelectorAll('.tile-favicon img').forEach(img=>{
    img.addEventListener('error', ()=>{
      const holder = img.parentElement;
      if(holder){ holder.textContent = holder.dataset.initial || '?'; }
    });
  });

  setupBoardDrag(grid);
  setupBookmarkDrag(grid);
}

function paneHtml(board, allBms, bms, isFiltering, i){
  const count = allBms.length;
  const tilesHtml = bms.length ? bms.map((bm,j)=>tileHtml(bm,j)).join('') :
    (isFiltering ? `<div class="pane-empty">No matches in this group.</div>` : `<div class="pane-empty">No bookmarks yet — hover the row below to add one.</div>`);
  return `
  <section class="pane glass${board.blurred?' is-blurred':''}" data-board="${board.id}" style="--tint:${board.tint||'var(--accent)'};--i:${i};${paneTintStyle(board)}">
    <div class="pane-head" data-drag-board="${board.id}" title="Drag to move this group">
      <div class="pane-icon">${iconSvg(board.icon)}</div>
      <div class="pane-title-wrap">
        <div class="pane-title">${highlight(board.title, ui.search)}</div>
        <div class="pane-count">${count} link${count===1?'':'s'}</div>
      </div>
      <button class="pane-menu-btn glass-btn" data-board-menu="${board.id}" aria-label="Group options">${ICONS.dots}</button>
    </div>
    <div class="pane-body" data-board-body="${board.id}">
      ${tilesHtml}
      <button class="tile-add" data-add-bookmark="${board.id}">${ICONS.plus} Add bookmark</button>
    </div>
  </section>`;
}

function tileHtml(bm, j){
  const domain = domainOf(bm.url);
  const initial = escapeHtml((bm.title||domain||'?').charAt(0).toUpperCase());
  const target = state.settings.openInNewTab ? ' target="_blank"' : '';
  const noteTitle = bm.note ? ` title="${escapeHtml(bm.note)}"` : '';
  return `<div class="tile${bm.starred?' is-starred':''}${bm.blurred?' is-blurred':''}" data-bm="${bm.id}" data-board="${bm.boardId}" style="--j:${j}">
    <span class="tile-handle" title="Drag to reorder or move">${ICONS.handle}</span>
    <a class="tile-favicon" data-initial="${initial}" href="${escapeHtml(bm.url)}"${target} rel="noopener noreferrer" title="Open ${escapeHtml(domain)}">
      <img src="${escapeHtml(bookmarkIconUrl(bm))}" alt="" loading="lazy">
    </a>
    <a class="tile-info" href="${escapeHtml(bm.url)}"${target} rel="noopener noreferrer"${noteTitle}>
      <div class="tile-title">${highlight(bm.title, ui.search)}</div>
      <div class="tile-url">${highlight(domain, ui.search)}</div>
    </a>
    <span class="tile-star" title="Starred" aria-hidden="true">${ICONS.starFilled}</span>
    <div class="tile-actions">
      <button class="glass-btn ${bm.starred?'starred':''}" data-star="${bm.id}" title="${bm.starred?'Unstar':'Star'}" aria-label="Toggle star">${bm.starred?ICONS.starFilled:ICONS.star}</button>
      <button class="glass-btn" data-edit-bm="${bm.id}" title="Edit" aria-label="Edit bookmark">${ICONS.edit}</button>
      <button class="glass-btn" data-del-bm="${bm.id}" title="Move to trash" aria-label="Delete bookmark">${ICONS.trash}</button>
    </div>
  </div>`;
}

function wireTileEvents(el){
  const id = el.dataset.bm;
  el.addEventListener('pointerleave', ()=>{
    const active = document.activeElement;
    if(active && el.contains(active) && typeof active.blur === 'function') active.blur();
  });
  el.querySelector('[data-star]')?.addEventListener('click', (e)=>{
    e.preventDefault(); e.stopPropagation();
    let nowStarred = false;
    mutate(s=>{ const b = s.bookmarks.find(x=>x.id===id); if(b){ b.starred = !b.starred; nowStarred = b.starred; } });
    const btn = e.currentTarget;
    btn.classList.toggle('starred', nowStarred);
    btn.innerHTML = nowStarred ? ICONS.starFilled : ICONS.star;
    btn.title = nowStarred ? 'Unstar' : 'Star';
    el.classList.toggle('is-starred', nowStarred);
    /* the click leaves the button focused, and .tile:focus-within keeps the
       whole action row pinned open — drop focus so hover rules take over */
    btn.blur();
    /* update in place — a full re-render here made the hovered column jump/stick */
    if(ui.filter==='starred' && !nowStarred){
      el.style.opacity = '0';
      setTimeout(()=>{ el.remove(); }, 160);
    }
  });
  el.querySelector('[data-edit-bm]')?.addEventListener('click', (e)=>{ e.preventDefault(); e.stopPropagation(); openBookmarkEditModal(id, el.dataset.board); });
  el.querySelector('[data-del-bm]')?.addEventListener('click', (e)=>{
    e.preventDefault(); e.stopPropagation();
    trashBookmark(id);
  });
}

/* ================================================================
   GROUP MENU
================================================================= */
let openMenuEl = null;
function closeOpenMenu(){ if(openMenuEl){ openMenuEl.remove(); openMenuEl=null; } document.removeEventListener('click', closeOpenMenu); }
function openBoardMenu(anchor, boardId){
  closeOpenMenu();
  const board = state.boards.find(b=>b.id===boardId);
  if(!board) return;
  const menu = document.createElement('div');
  menu.className = 'glass menu-pop';
  const rect = anchor.getBoundingClientRect();
  menu.style.top = Math.min(rect.bottom+6, window.innerHeight-275)+'px';
  menu.style.left = Math.min(rect.left, window.innerWidth-200)+'px';
  menu.innerHTML = `
    <button data-act="add">${ICONS.plus} Add bookmark</button>
    <button data-act="edit">${ICONS.edit} Edit group</button>
    <button data-act="blur">${ICONS.eye} ${board.blurred ? 'Unblur group' : 'Blur group'}</button>
    <button data-act="dupe">${ICONS.duplicate} Duplicate group</button>
    <button data-act="open">${ICONS.openAll} Open all links</button>
    <button data-act="del" class="danger-item">${ICONS.trash} Move to trash</button>
  `;
  document.body.appendChild(menu);
  openMenuEl = menu;
  setTimeout(()=> document.addEventListener('click', closeOpenMenu), 0);
  menu.addEventListener('click', (e)=> e.stopPropagation());
  menu.querySelector('[data-act="edit"]').addEventListener('click', ()=>{ closeOpenMenu(); openBoardEditModal(boardId); });
  menu.querySelector('[data-act="add"]').addEventListener('click', ()=>{ closeOpenMenu(); openBookmarkEditModal(null, boardId); });
  menu.querySelector('[data-act="blur"]').addEventListener('click', ()=>{ closeOpenMenu(); toggleBlurBoard(boardId); });
  menu.querySelector('[data-act="dupe"]').addEventListener('click', ()=>{ closeOpenMenu(); duplicateBoard(boardId); });
  menu.querySelector('[data-act="open"]').addEventListener('click', ()=>{ closeOpenMenu(); openAllLinks(boardId); });
  menu.querySelector('[data-act="del"]').addEventListener('click', ()=>{ closeOpenMenu(); trashBoard(boardId); });
}

/* ================================================================
   MODALS: generic shell
================================================================= */
function openModal(innerHtml, wide=false){
  closeCtx();
  closeOpenMenu();
  const root = document.getElementById('modalRoot');
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `<div class="modal glass ${wide?'wide':''}"></div>`;
  const modalEl = backdrop.querySelector('.modal');
  modalEl.innerHTML = innerHtml;
  root.innerHTML = '';
  root.appendChild(backdrop);
  NX.enhanceSelects(modalEl);
  modalEl.querySelectorAll('.slider').forEach(setSliderFill);
  modalEl.addEventListener('input', (e)=>{ if(e.target.classList && e.target.classList.contains('slider')) setSliderFill(e.target); });
  /* flattens the glass stack underneath (see CSS) and freezes the wallpaper
     while it can't be seen — this is the settings-modal GPU fix */
  document.body.classList.add('modal-open');
  syncBackgroundMotion();
  modalGuard = null;
  backdrop.addEventListener('mousedown', (e)=>{ if(e.target===backdrop) requestCloseModal(); });
  modalEl.querySelectorAll('[data-close]').forEach(b=> b.addEventListener('click', requestCloseModal));
  document.removeEventListener('keydown', escClose);
  document.addEventListener('keydown', escClose);
  return modalEl;
}
function setSliderFill(el){ el.style.setProperty('--pct', pctOf(el.min, el.max, el.value).toFixed(1)+'%'); }
function escClose(e){
  if(e.key !== 'Escape') return;
  if(document.querySelector('.discard-backdrop')){ hideDiscard(); return; }
  requestCloseModal();
}
function closeModal(){
  modalGuard = null; hideDiscard();
  NX.closeSelect(); NX.closeColorPicker();
  document.getElementById('modalRoot').innerHTML='';
  document.removeEventListener('keydown', escClose);
  document.body.classList.remove('modal-open');
  syncBackgroundMotion();
}

/* ================================================================
   MODAL: Group edit/create
================================================================= */

/* ================================================================
   MODAL: Bookmark edit/create
================================================================= */
function openBookmarkEditModal(bmId, presetBoardId){
  const editing = bmId ? state.bookmarks.find(b=>b.id===bmId) : null;
  const boards = boardsForActiveWs();
  if(boards.length===0){ toast('Create a group first.', 'error'); openBoardEditModal(null, {col:0,index:0}); return; }
  const targetBoardId = editing ? editing.boardId : (presetBoardId || boards[0].id);
  const boardPicks = boards.map(b=>`<button class="board-pick ${b.id===targetBoardId?'sel':''}" data-board-pick="${b.id}"><span class="dot" style="background:${b.tint||'var(--accent)'}"></span>${iconSvg(b.icon)} ${escapeHtml(b.title)}</button>`).join('');

  const body = `
    <div class="modal-head"><h2>${editing?'Edit bookmark':'Add bookmark'}</h2><button class="modal-close" data-close>${ICONS.close}</button></div>
    <div class="field"><label>URL</label><input type="url" id="bmUrl" value="${editing?escapeHtml(editing.url):''}" placeholder="https://example.com"></div>
    <div class="field" id="bmPreviewWrap" style="display:none;"></div>
    <div class="field"><label>Title</label><input type="text" id="bmTitle" value="${editing?escapeHtml(editing.title):''}" placeholder="Auto-detected from URL" maxlength="80"></div>
    <div class="field"><label>Icon <span style="text-transform:none;font-weight:400;">(optional — image URL or upload)</span></label>
      <input type="url" id="bmIcon" value="${editing&&editing.icon?escapeHtml(editing.icon):''}" placeholder="https://…/icon.png">
      <div class="board-select-row" style="margin-top:8px;">
        <label class="btn ghost">${ICONS.upload} Upload image<input type="file" accept="image/*" class="file-hidden" id="bmIconUpload"></label>
        <button type="button" class="btn ghost" id="bmIconClear">Use site favicon</button>
      </div>
    </div>
    <div class="field"><label>Note <span style="text-transform:none;font-weight:400;">(optional)</span></label><textarea id="bmNote" placeholder="A short note…">${editing?escapeHtml(editing.note||''):''}</textarea></div>
    <div class="field"><label>Group</label><div class="board-select-row" id="bmBoardRow">${boardPicks}</div></div>
    ${toggleRow('bmBlur','Blur this bookmark','Hides its name and icon until you hover over it', !!(editing && editing.blurred))}
    <div class="modal-actions">
      <button class="btn ghost" data-close>Cancel</button>
      <button class="btn" id="bmSaveBtn">${editing?'Save changes':'Add bookmark'}</button>
    </div>
  `;
  const modal = openModal(body);
  let selBoard = targetBoardId;
  const bmBlur = modal.querySelector('#bmBlur');
  bmBlur.addEventListener('click', ()=>{ bmBlur.classList.toggle('on'); bmBlur.setAttribute('aria-checked', bmBlur.classList.contains('on')); });
  const urlInput = modal.querySelector('#bmUrl');
  const titleInput = modal.querySelector('#bmTitle');
  const previewWrap = modal.querySelector('#bmPreviewWrap');
  const iconInput = modal.querySelector('#bmIcon');

  function updatePreview(){
    const raw = urlInput.value.trim();
    if(!raw){ previewWrap.style.display='none'; return; }
    const url = normalizeUrl(raw);
    previewWrap.style.display='block';
    previewWrap.innerHTML = `<div class="url-preview"><img alt=""><span></span></div>`;
    const img = previewWrap.querySelector('img');
    const custom = iconInput.value.trim();
    img.src = custom || faviconUrl(url);
    img.addEventListener('error', ()=>{ img.style.visibility='hidden'; });
    previewWrap.querySelector('span').textContent = domainOf(url);
    if(!titleInput.value.trim() && !editing){ titleInput.value = titleFromDomain(url); }
  }
  urlInput.addEventListener('input', debounce(updatePreview, 250));
  iconInput.addEventListener('input', debounce(updatePreview, 250));
  modal.querySelector('#bmIconClear').addEventListener('click', ()=>{ iconInput.value=''; updatePreview(); });
  modal.querySelector('#bmIconUpload').addEventListener('change', async (e)=>{
    const file = e.target.files[0]; if(!file) return;
    try{
      iconInput.value = await fileToIconDataUrl(file);
      updatePreview();
      toast('Custom icon ready.', 'success');
    }catch(err){ toast('Could not read that image.', 'error'); }
  });
  updatePreview();
  const noteEl = modal.querySelector('#bmNote');
  const bmSnap = ()=> JSON.stringify([urlInput.value.trim(), titleInput.value.trim(), iconInput.value.trim(), noteEl ? noteEl.value.trim() : '', selBoard, bmBlur.classList.contains('on')]);
  let bmInitial = bmSnap();
  setModalGuard(()=> bmSnap() !== bmInitial);
  urlInput.focus();
  [urlInput, titleInput].forEach(inp=> inp.addEventListener('keydown', e=>{ if(e.key==='Enter'){ e.preventDefault(); modal.querySelector('#bmSaveBtn').click(); } }));

  modal.querySelectorAll('[data-board-pick]').forEach(el=>{
    el.addEventListener('click', ()=>{
      modal.querySelectorAll('[data-board-pick]').forEach(x=>x.classList.remove('sel'));
      el.classList.add('sel');
      selBoard = el.dataset.boardPick;
    });
  });

  modal.querySelector('#bmSaveBtn').addEventListener('click', ()=>{
    const rawUrl = urlInput.value.trim();
    if(!rawUrl){ toast('Paste a URL first.', 'error'); return; }
    const url = normalizeUrl(rawUrl);
    const title = titleInput.value.trim() || titleFromDomain(url);
    const note = modal.querySelector('#bmNote').value.trim();
    const icon = iconInput.value.trim() || null;
    const blurred = bmBlur.classList.contains('on');
    if(editing){
      mutate(s=>{ const b = s.bookmarks.find(x=>x.id===editing.id); b.title=title; b.url=url; b.note=note; b.boardId=selBoard; b.icon=icon; b.blurred=blurred; });
      toast('Bookmark updated.', 'success');
    }else{
      mutate(s=>{
        s.bookmarks.push({ id:uid(), boardId:selBoard, title, url, note, icon, blurred, starred:false, order:nextOrder(bookmarksForBoard(selBoard)), createdAt:now(), deletedAt:null });
      });
      toast('Bookmark added.', 'success');
    }
    closeModal();
    renderBoardGrid();
  });
}

/* ================================================================
   DRAG & DROP — pointer based, column aware

   One shared requestAnimationFrame loop, and it only runs while something
   actually needs a frame. Pointer moves are coalesced into that frame, so a
   burst of pointermove events costs one hit-test pass instead of a dozen —
   that constant measure/mutate churn was what made a column "stick" mid-drag.
================================================================= */
let dragRaf = null, autoScrollDir = 0, activeDrag = null;

function scheduleDragFrame(){
  if(dragRaf === null && activeDrag) dragRaf = requestAnimationFrame(dragFrame);
}
function dragFrame(){
  dragRaf = null;
  const d = activeDrag;
  if(!d) return;
  if(autoScrollDir !== 0){ window.scrollBy(0, autoScrollDir*14); d.dirty = true; }
  if(d.dirty){ d.dirty = false; d.handlers.onMove(d.x, d.y); }
  if(LG.active && LG.ready) lgRender(false);      /* same frame as the dragged card — no trailing glass */
  if(autoScrollDir !== 0) scheduleDragFrame();
}
function stopDragLoop(){
  if(dragRaf !== null){ cancelAnimationFrame(dragRaf); dragRaf = null; }
  autoScrollDir = 0;
  activeDrag = null;
}
function edgeScroll(y){
  const margin = 90;
  if(y < margin) autoScrollDir = -1;
  else if(y > window.innerHeight - margin) autoScrollDir = 1;
  else autoScrollDir = 0;
  if(autoScrollDir !== 0) scheduleDragFrame();
}

/* Belt-and-braces cleanup. Any interrupted drag (lost pointer, blur, a
   re-render mid-drag) used to leave placeholders and display:none elements
   behind — those were the blank "ghost" gaps in a column. */
function cleanupDragArtifacts(){
  document.querySelectorAll('.drag-ghost').forEach(el=> el.remove());
  document.querySelectorAll('.pane-placeholder,.tile-placeholder,.ws-placeholder').forEach(el=> el.remove());
  document.querySelectorAll('.pane.drop-hover').forEach(el=> el.classList.remove('drop-hover'));
  document.querySelectorAll('.dragging-source').forEach(el=> el.classList.remove('dragging-source'));
  document.querySelectorAll('.pane,.tile,.ws-tab').forEach(el=>{ if(el.style.display === 'none') el.style.display = ''; });
  document.body.classList.remove('is-dragging');
}

function startPointerDrag(e, handlers){
  if(e.button !== undefined && e.button !== 0) return;
  if(e.isPrimary === false) return;
  if(activeDrag) return; /* never two drags at once */
  e.preventDefault();
  const startX = e.clientX, startY = e.clientY;
  const pointerId = e.pointerId;
  const captureTarget = e.currentTarget;
  let started = false, finished = false;
  const THRESH = 5;
  let lastX = startX, lastY = startY;

  function onMove(ev){
    if(pointerId !== undefined && ev.pointerId !== pointerId) return;
    lastX = ev.clientX; lastY = ev.clientY;
    if(!started){
      if(Math.abs(lastX-startX)<THRESH && Math.abs(lastY-startY)<THRESH) return;
      started = true;
      document.body.classList.add('is-dragging');
      activeDrag = { handlers, x:lastX, y:lastY, dirty:false };
      handlers.onStart();
    }
    if(!activeDrag) return;
    activeDrag.x = lastX; activeDrag.y = lastY; activeDrag.dirty = true;
    edgeScroll(lastY);
    scheduleDragFrame();
  }
  function finish(cancelled){
    if(finished) return;
    finished = true;
    document.removeEventListener('pointermove', onMove);
    document.removeEventListener('pointerup', onUp);
    document.removeEventListener('pointercancel', onCancel);
    document.removeEventListener('keydown', onKey);
    window.removeEventListener('blur', onCancel);
    window.removeEventListener('scroll', onScroll);
    try{ if(captureTarget && pointerId !== undefined && captureTarget.hasPointerCapture && captureTarget.hasPointerCapture(pointerId)) captureTarget.releasePointerCapture(pointerId); }catch(err){}
    stopDragLoop();
    document.body.classList.remove('is-dragging');
    if(started){
      try{ handlers.onEnd(cancelled); }
      finally{ cleanupDragArtifacts(); }
    }
  }
  function onUp(ev){ if(pointerId !== undefined && ev && ev.pointerId !== undefined && ev.pointerId !== pointerId) return; finish(false); }
  function onCancel(){ finish(true); }
  function onKey(ev){ if(ev.key==='Escape') finish(true); }
  function onScroll(){ if(started && activeDrag){ activeDrag.dirty = true; scheduleDragFrame(); } }

  document.addEventListener('pointermove', onMove);
  document.addEventListener('pointerup', onUp);
  document.addEventListener('pointercancel', onCancel);
  document.addEventListener('keydown', onKey);
  window.addEventListener('blur', onCancel);
  window.addEventListener('scroll', onScroll, {passive:true});
}

/* rect0 is measured on pointerdown, BEFORE the drag collapses the add-rows and
   insert slots. Measuring afterwards (the old behaviour) caught the card
   mid-reflow, so the ghost started offset from the cursor and then stayed
   that far off — the "card drifts below the cursor" bug. */
function makeGhost(el, x, y, rect0){
  const rect = rect0 || el.getBoundingClientRect();
  const ghost = el.cloneNode(true);
  ghost.classList.add('drag-ghost');
  ghost.style.width = rect.width+'px';
  ghost.style.height = Math.min(rect.height, 420)+'px';
  ghost.style.overflow = 'hidden';
  ghost.dataset.offx = String(x - rect.left);
  ghost.dataset.offy = String(y - rect.top);
  ghost.style.transform = `translate(${rect.left}px, ${rect.top}px) rotate(1.2deg)`;
  document.body.appendChild(ghost);
  return ghost;
}
function moveGhost(ghost, x, y){
  if(!ghost) return;
  const ox = Number(ghost.dataset.offx)||24, oy = Number(ghost.dataset.offy)||18;
  ghost.style.transform = `translate(${x-ox}px, ${y-oy}px) rotate(1.2deg)`;
}

/* ---------- groups ---------- */
function setupBoardDrag(grid){
  grid.querySelectorAll('[data-drag-board]').forEach(handle=>{
    handle.addEventListener('pointerdown', (e)=>{
      if(e.target.closest('button')) return;
      const pane = handle.closest('.pane');
      const rect0 = pane.getBoundingClientRect();
      const home = { parent: pane.parentNode, next: pane.nextSibling };
      let ghost = null, placeholder = null;
      startPointerDrag(e, {
        onStart(){
          placeholder = document.createElement('div');
          placeholder.className = 'pane-placeholder';
          placeholder.style.height = pane.offsetHeight+'px';
          pane.parentNode.insertBefore(placeholder, pane);
          ghost = makeGhost(pane, e.clientX, e.clientY, rect0);
          pane.style.display = 'none';
        },
        onMove(x,y){
          moveGhost(ghost, x, y);
          const cols = Array.from(grid.querySelectorAll('.board-col'));
          if(!cols.length) return;
          /* nearest column by horizontal centre — works even between columns */
          let targetCol = cols[0], best = Infinity;
          cols.forEach(c=>{
            const r = c.getBoundingClientRect();
            const cx = (r.left + r.right)/2;
            const d = Math.abs(x - cx);
            if(d < best){ best = d; targetCol = c; }
          });
          /* insertion index inside that column by vertical midpoints */
          const panes = Array.from(targetCol.querySelectorAll('.pane')).filter(p=>p!==pane && p.style.display!=='none');
          let ref = null;
          for(const p of panes){
            const r = p.getBoundingClientRect();
            if(y < r.top + r.height/2){ ref = p; break; }
          }
          if(ref){
            if(placeholder.nextSibling !== ref) targetCol.insertBefore(placeholder, ref);
          }else{
            const lastSlot = targetCol.querySelector('.insert-slot.last');
            if(lastSlot) targetCol.insertBefore(placeholder, lastSlot);
            else targetCol.appendChild(placeholder);
          }
        },
        onEnd(cancelled){
          pane.style.display = '';
          if(cancelled){
            home.parent.insertBefore(pane, home.next);
          }else if(placeholder && placeholder.parentNode){
            placeholder.parentNode.insertBefore(pane, placeholder);
          }
          if(placeholder) placeholder.remove();
          if(ghost) ghost.remove();
          if(cancelled){ renderBoardGrid(); return; }
          mutate(s=>{
            grid.querySelectorAll('.board-col').forEach((colEl)=>{
              const col = Number(colEl.dataset.col);
              colEl.querySelectorAll('.pane[data-board]').forEach((p,i)=>{
                const b = s.boards.find(x=>x.id===p.dataset.board);
                if(b){ b.col = col; b.order = i; }
              });
            });
          });
          renderBoardGrid();
        }
      });
    });
  });
}

/* ---------- pages (tabs) ---------- */
function setupWorkspaceDrag(wrap){
  wrap.querySelectorAll('.ws-tab').forEach(tab=>{
    tab.addEventListener('pointerdown', (e)=>{
      const rect0 = tab.getBoundingClientRect();
      const home = { parent: tab.parentNode, next: tab.nextSibling };
      let ghost = null, placeholder = null;
      startPointerDrag(e, {
        onStart(){
          tab.classList.add('dragging-source');
          tab.dataset.suppressClick='1';
          placeholder = document.createElement('div');
          placeholder.className = 'ws-placeholder';
          placeholder.style.width = tab.offsetWidth+'px';
          tab.parentNode.insertBefore(placeholder, tab.nextSibling);
          ghost = makeGhost(tab, e.clientX, e.clientY, rect0);
          tab.style.display = 'none';
        },
        onMove(x,y){
          moveGhost(ghost, x, y);
          const tabs = Array.from(wrap.querySelectorAll('.ws-tab')).filter(t=>t!==tab);
          let ref = null;
          for(const t of tabs){
            const r = t.getBoundingClientRect();
            if(x < r.left + r.width/2){ ref = t; break; }
          }
          const addBtn = wrap.querySelector('#wsAddBtn');
          wrap.insertBefore(placeholder, ref || addBtn);
        },
        onEnd(cancelled){
          tab.style.display = '';
          tab.classList.remove('dragging-source');
          if(cancelled) home.parent.insertBefore(tab, home.next);
          else if(placeholder && placeholder.parentNode) placeholder.parentNode.insertBefore(tab, placeholder);
          if(placeholder) placeholder.remove();
          if(ghost) ghost.remove();
          setTimeout(()=>{ delete tab.dataset.suppressClick; }, 60);
          if(cancelled) return;
          const order = Array.from(wrap.querySelectorAll('.ws-tab')).map(t=>t.dataset.ws);
          mutate(s=>{ order.forEach((id,i)=>{ const w = s.workspaces.find(x=>x.id===id); if(w) w.order = i; }); });
        }
      });
    });
  });
}

/* ---------- bookmarks ---------- */
function setupBookmarkDrag(grid){
  grid.querySelectorAll('.tile-handle').forEach(handle=>{
    handle.addEventListener('pointerdown', (e)=>{
      const tile = handle.closest('.tile');
      const rect0 = tile.getBoundingClientRect();
      const home = { parent: tile.parentNode, next: tile.nextSibling };
      let ghost = null, placeholder = null;
      startPointerDrag(e, {
        onStart(){
          placeholder = document.createElement('div');
          placeholder.className='tile-placeholder';
          placeholder.style.height = tile.offsetHeight+'px';
          tile.parentNode.insertBefore(placeholder, tile);
          ghost = makeGhost(tile, e.clientX, e.clientY, rect0);
          tile.style.display = 'none';
        },
        onMove(x,y){
          moveGhost(ghost, x, y);
          grid.querySelectorAll('.pane').forEach(p=>p.classList.remove('drop-hover'));
          const under = document.elementFromPoint(x,y);
          const overPane = under && under.closest('.pane');
          if(!overPane) return;
          overPane.classList.add('drop-hover');
          const body = overPane.querySelector('.pane-body');
          if(!body) return;
          const tiles = Array.from(body.querySelectorAll('.tile')).filter(t=>t!==tile && t.style.display!=='none');
          let ref = null;
          for(const t of tiles){
            const r = t.getBoundingClientRect();
            if(y < r.top + r.height/2){ ref = t; break; }
          }
          body.insertBefore(placeholder, ref || body.querySelector('.tile-add'));
        },
        onEnd(cancelled){
          tile.style.display = '';
          grid.querySelectorAll('.pane').forEach(p=>p.classList.remove('drop-hover'));
          const destBody = placeholder ? placeholder.closest('.pane-body') : null;
          if(cancelled || !destBody){
            home.parent.insertBefore(tile, home.next);
          }else{
            destBody.insertBefore(tile, placeholder);
          }
          if(placeholder) placeholder.remove();
          if(ghost) ghost.remove();
          if(cancelled || !destBody){ renderBoardGrid(); return; }
          const destBoardId = destBody.dataset.boardBody;
          const srcBoardId = tile.dataset.board;
          mutate(s=>{
            const bm = s.bookmarks.find(x=>x.id===tile.dataset.bm);
            if(bm) bm.boardId = destBoardId;
            [destBoardId, srcBoardId].forEach(bid=>{
              const bodyEl = grid.querySelector(`.pane-body[data-board-body="${bid}"]`);
              if(!bodyEl) return;
              bodyEl.querySelectorAll('.tile').forEach((t,i)=>{
                const b = s.bookmarks.find(x=>x.id===t.dataset.bm); if(b) b.order = i;
              });
            });
          });
          renderBoardGrid();
        }
      });
    });
  });
}

/* ================================================================
   QUICK MENU (brand / N logo)
================================================================= */
function openQuickMenu(anchor){
  closeOpenMenu();
  const menu = document.createElement('div');
  menu.className = 'glass menu-pop';
  menu.setAttribute('role','menu');
  const rect = anchor.getBoundingClientRect();
  menu.style.top = Math.min(rect.bottom+8, window.innerHeight-300)+'px';
  menu.style.left = Math.max(8, Math.min(rect.left, window.innerWidth-220))+'px';
  const themeLabel = state.settings.theme==='dark' ? 'Switch to light theme' : 'Switch to dark theme';
  menu.innerHTML = `
    <button data-act="add-bm">${ICONS.plus} Add bookmark</button>
    <button data-act="add-group">${ICONS.plus} New group</button>
    <button data-act="wallpaper">${ICONS.image} Change wallpaper</button>
    <button data-act="theme">${ICONS.theme} ${themeLabel}</button>
    <button data-act="privacy">${ICONS.eye} ${state.settings.privacy?'Disable':'Enable'} blur mode</button>
    <button data-act="settings">${ICONS.gear} Settings</button>
  `;
  document.body.appendChild(menu);
  openMenuEl = menu;
  setTimeout(()=> document.addEventListener('click', closeOpenMenu), 0);
  menu.addEventListener('click', (e)=> e.stopPropagation());
  menu.querySelector('[data-act="add-bm"]').addEventListener('click', ()=>{ closeOpenMenu(); openQuickAdd(); });
  menu.querySelector('[data-act="add-group"]').addEventListener('click', ()=>{ closeOpenMenu(); openBoardEditModal(null, {col:0, index:0}); });
  menu.querySelector('[data-act="wallpaper"]').addEventListener('click', ()=>{ closeOpenMenu(); openWallpaperModal(); });
  menu.querySelector('[data-act="theme"]').addEventListener('click', ()=>{
    closeOpenMenu();
    mutate(s=>{ s.settings.theme = s.settings.theme==='dark'?'light':'dark'; });
    applyTheme(); themeSwitched();
  });
  menu.querySelector('[data-act="privacy"]').addEventListener('click', ()=>{
    closeOpenMenu();
    mutate(s=>{ s.settings.privacy = !s.settings.privacy; });
    applyPrivacy();
    toast(state.settings.privacy ? 'Blur mode on.' : 'Blur mode off.', 'success');
  });
  menu.querySelector('[data-act="settings"]').addEventListener('click', ()=>{ closeOpenMenu(); openSettingsModal(); });
}

/* ================================================================
   APPLY SETTINGS
================================================================= */
function applyBrandName(){
  const el = document.getElementById('brandNameEl');
  if(el) el.textContent = 'Nitrox';
}
let wallpaperVideoEl = null;
let wallpaperBlobUrl = null;
let wallpaperWatchdog = null;

function dataUrlToBlobUrl(dataUrl){
  try{
    const [meta, b64] = String(dataUrl).split(',');
    const mime = (meta.match(/data:([^;]+)/)||[])[1] || 'video/mp4';
    const bin = atob(b64);
    const len = bin.length;
    const bytes = new Uint8Array(len);
    for(let i=0;i<len;i++) bytes[i] = bin.charCodeAt(i);
    return URL.createObjectURL(new Blob([bytes], {type:mime}));
  }catch(e){ return dataUrl; }
}

/* One place that decides whether the background is allowed to move at all.
   Only two things count: the tab is actually hidden, or the user asked for
   reduced motion.

   This used to also gate on document.hasFocus() and on "a modal is open".
   Both were wrong in practice and were the source of the GPU sawtooth: on a
   new-tab override page the caret lives in the omnibox, so hasFocus() flips
   false/true constantly (and the 2s watchdog re-evaluated it on a timer).
   Every flip tore down and re-primed the video decoder — a pause/play cycle
   is a hard spike, not a saving — so the usage graph kept jumping. A visible
   tab, focused or not, is a tab the user is looking at; keep decoding. */
function backgroundVisible(){
  return !document.hidden
    && !document.body.classList.contains('reduce-motion');
}


function syncBackgroundMotion(){
  document.body.classList.toggle('bg-frozen', !backgroundVisible());
  syncWallpaperPlayback();
}

function syncWallpaperPlayback(){
  const v = wallpaperVideoEl;
  if(!v) return;
  /* Decode only when the frames can actually be seen: a hidden tab or an
     unfocused window still decodes + composites video otherwise, which is
     pure wasted GPU time. */
  const visible = backgroundVisible();
  if(!visible){
    if(!v.paused) v.pause();
  }else if(v.paused){
    const pr = v.play();
    if(pr && pr.catch) pr.catch(()=>{});
  }
}

/* Belt-and-braces: visibilitychange/focus/blur normally catch every case,
   but a missed event (e.g. focus moving via an OS-level switch that some
   browser builds don't reliably report) would otherwise leave the video
   decoding forever in the background. This just re-checks the same
   condition on a slow timer — cheap when correct, since pause()/play() on an
   already-paused/playing element is a no-op. Only runs while a video
   wallpaper actually exists. */
function startWallpaperWatchdog(){
  stopWallpaperWatchdog();
  wallpaperWatchdog = setInterval(syncBackgroundMotion, 5000);
}
function stopWallpaperWatchdog(){
  if(wallpaperWatchdog !== null){ clearInterval(wallpaperWatchdog); wallpaperWatchdog = null; }
}

/* Full teardown: pausing alone keeps the decoder, the demuxed buffers and the
   compositor layer alive. Detaching the source and calling load() is what
   actually makes the browser release them. */
function releaseWallpaperVideo(){
  const v = wallpaperVideoEl;
  wallpaperVideoEl = null;
  if(v){
    try{
      v.pause();
      v.removeAttribute('autoplay');
      v.removeAttribute('src');
      v.srcObject = null;
      while(v.firstChild) v.removeChild(v.firstChild);
      v.load();
    }catch(e){}
    if(v.parentNode) v.parentNode.removeChild(v);
  }
  if(wallpaperBlobUrl){ URL.revokeObjectURL(wallpaperBlobUrl); wallpaperBlobUrl = null; }
  document.body.classList.remove('video-wallpaper');
  stopWallpaperWatchdog();
}

/* Remembered wallpapers. Only lightweight values are kept — a data: URL from
   an upload can be tens of megabytes, so those are never added to history. */
function updateWallpaperBlurClass(){
  const layer = document.getElementById('wallpaperLayer');
  if(!layer) return;
  layer.classList.toggle('blurred', (state.settings.wallpaperBlur ?? 0) > 0);
}

/* ================================================================
   MY WALLPAPERS — uploaded or dropped files, kept on this device.
   Blobs live in IndexedDB under their own keys (so saving settings never
   rewrites megabytes of media); the small index with thumbnails is what the
   UI renders from.
================================================================= */
const LIB_INDEX_KEY = 'wp-lib-index';
const libBlobKey = id => 'wp-lib-blob:' + id;
const LIB_MAX = 40;
const VIDEO_MAX_BYTES = 3 * 1024 * 1024 * 1024;   /* streamed from disk, never decoded into memory */
const BACKUP_TOTAL_MAX = 450 * 1024 * 1024;
const BACKUP_MEDIA_MAX = 150 * 1024 * 1024;       /* bigger files stay out of backups (they would have to be base64'd in RAM) */
let wpLibrary = [];

function idbDelete(key){
  return new Promise((resolve)=>{
    if(!idb) return resolve(false);
    try{
      const tx = idb.transaction(STORE,'readwrite');
      tx.objectStore(STORE).delete(key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    }catch(e){ resolve(false); }
  });
}
async function loadWpLibrary(){
  const idx = await idbGet(LIB_INDEX_KEY);
  wpLibrary = Array.isArray(idx) ? idx.filter(x=>x && x.id) : [];
}
function saveWpLibraryIndex(){ return idbSet(LIB_INDEX_KEY, wpLibrary); }
function libBlob(id){ return idbGet(libBlobKey(id)); }

async function downscaleImage(file){
  if(/gif|svg/i.test(file.type)) return file;
  let bmp;
  try{ bmp = await createImageBitmap(file); }catch(e){ return file; }
  const MAXW = 2880;
  if(file.size < 3.5*1024*1024 && bmp.width <= MAXW){ bmp.close && bmp.close(); return file; }
  const scale = Math.min(1, MAXW / bmp.width);
  const cv = document.createElement('canvas');
  cv.width = Math.round(bmp.width*scale); cv.height = Math.round(bmp.height*scale);
  cv.getContext('2d').drawImage(bmp, 0, 0, cv.width, cv.height);
  bmp.close && bmp.close();
  const blob = await new Promise(r=> cv.toBlob(r, 'image/jpeg', 0.9));
  return blob && blob.size < file.size ? blob : file;
}
async function imageThumb(blob){
  const bmp = await createImageBitmap(blob);
  const scale = Math.min(1, 360 / bmp.width);
  const cv = document.createElement('canvas');
  cv.width = Math.max(1, Math.round(bmp.width*scale)); cv.height = Math.max(1, Math.round(bmp.height*scale));
  cv.getContext('2d').drawImage(bmp, 0, 0, cv.width, cv.height);
  bmp.close && bmp.close();
  return cv.toDataURL('image/jpeg', 0.74);
}
function videoThumb(blob){
  return new Promise((resolve)=>{
    const url = URL.createObjectURL(blob);
    const v = document.createElement('video');
    let done = false;
    const finish = (val)=>{ if(done) return; done = true; URL.revokeObjectURL(url); v.removeAttribute('src'); v.load(); resolve(val); };
    v.muted = true; v.preload = 'metadata'; v.playsInline = true;
    v.onloadedmetadata = ()=>{ try{ v.currentTime = Math.min(0.6, (v.duration||1)/3); }catch(e){ finish(''); } };
    v.onseeked = ()=>{
      try{
        const scale = Math.min(1, 360 / (v.videoWidth||360));
        const cv = document.createElement('canvas');
        cv.width = Math.max(1, Math.round((v.videoWidth||360)*scale)); cv.height = Math.max(1, Math.round((v.videoHeight||200)*scale));
        cv.getContext('2d').drawImage(v, 0, 0, cv.width, cv.height);
        finish(cv.toDataURL('image/jpeg', 0.74));
      }catch(e){ finish(''); }
    };
    v.onerror = ()=> finish('');
    setTimeout(()=> finish(''), 12000);
    v.src = url;
  });
}

/* Adds files to the library and returns the first new item (or null). */
async function hasRoomFor(bytes){
  try{
    if(navigator.storage && navigator.storage.estimate){
      const { quota, usage } = await navigator.storage.estimate();
      if(quota && usage != null && quota - usage < bytes * 1.15) return false;
    }
  }catch(e){}
  return true;
}
async function addWallpaperFiles(fileList){
  const all = Array.from(fileList || []);
  const files = all.filter(f=> /^image\//.test(f.type) || /^video\//.test(f.type));
  if(!files.length){ toast(all.length ? 'Only images and videos can be wallpapers.' : 'Nothing to add.', 'error'); return null; }
  if(!idb){ toast('Storage is unavailable, so wallpapers can\u2019t be saved here.', 'error'); return null; }
  let first = null, added = 0;
  for(const f of files){
    if(wpLibrary.length >= LIB_MAX){ toast(`My wallpapers is full (${LIB_MAX}). Remove one first.`, 'error'); break; }
    const isVideo = /^video\//.test(f.type);
    if(isVideo && f.size > VIDEO_MAX_BYTES){ toast(`${f.name||'That video'} is over 3 GB.`, 'error'); continue; }
    if(!(await hasRoomFor(f.size))){ toast(`Not enough free space to store ${f.name||'that file'}.`, 'error'); continue; }
    const big = f.size > 40*1024*1024;
    if(big){ toast(`Adding ${f.name||'video'} \u2026 large files can take a moment.`, 'info'); try{ navigator.storage && navigator.storage.persist && navigator.storage.persist(); }catch(e){} }
    try{
      const blob = isVideo ? f : await downscaleImage(f);
      const thumb = isVideo ? await videoThumb(blob) : await imageThumb(blob);
      const item = { id:uid(), kind:isVideo?'video':'image', name:String(f.name||'Wallpaper').replace(/\.[^.]+$/,'').slice(0,40), thumb, added:now() };
      const ok = await idbSet(libBlobKey(item.id), blob);
      if(!ok) throw new Error('store');
      wpLibrary.unshift(item);
      added++; if(!first) first = item;
    }catch(e){ toast(`Couldn\u2019t add ${f.name||'that file'}.`, 'error'); }
  }
  if(added) await saveWpLibraryIndex();
  return first;
}
/* Older versions kept an uploaded wallpaper as a base64 string inside the
   settings object — megabytes serialised on every save, and a video had to be
   fully decoded into memory to play. Move it into the blob library once. */
async function migrateInlineWallpaper(){
  const w = state.settings.wallpaper;
  if(!w || !/^(image|video)$/.test(w.type) || !String(w.value||'').startsWith('data:')) return false;
  try{
    const blob = await (await fetch(w.value)).blob();
    const isVideo = w.type === 'video';
    const thumb = isVideo ? await videoThumb(blob) : await imageThumb(blob);
    const item = { id:uid(), kind:isVideo?'video':'image', name:'My wallpaper', thumb, added:now() };
    if(!(await idbSet(libBlobKey(item.id), blob))) return false;
    wpLibrary.unshift(item);
    await saveWpLibraryIndex();
    mutate(st=>{ st.settings.wallpaper = { type:'library', value:item.id }; });
    return true;
  }catch(e){ return false; }
}
async function removeLibraryItem(id){
  wpLibrary = wpLibrary.filter(x=>x.id!==id);
  await idbDelete(libBlobKey(id));
  await saveWpLibraryIndex();
  const cur = state.settings.wallpaper;
  if(cur && cur.type==='library' && cur.value===id){
    mutate(st=>{ st.settings.wallpaper = {type:'none', value:null}; });
    applyWallpaper();
  }
}
function blobToDataUrl(blob){
  return new Promise((res, rej)=>{ const r = new FileReader(); r.onload = ()=>res(r.result); r.onerror = ()=>rej(r.error); r.readAsDataURL(blob); });
}
async function exportLibrary(){
  const out = []; let skipped = 0, total = 0;
  for(const it of wpLibrary){
    const blob = await libBlob(it.id);
    if(!blob) continue;
    if(blob.size > BACKUP_MEDIA_MAX || total + blob.size > BACKUP_TOTAL_MAX){ skipped++; continue; }
    total += blob.size;
    out.push({ ...it, data: await blobToDataUrl(blob) });
  }
  return { list: out, skipped };
}
async function importLibrary(list){
  for(const it of wpLibrary) await idbDelete(libBlobKey(it.id));
  wpLibrary = [];
  for(const it of (Array.isArray(list) ? list : [])){
    if(!it || !it.id || typeof it.data !== 'string') continue;
    try{
      const blob = await (await fetch(it.data)).blob();
      await idbSet(libBlobKey(it.id), blob);
      wpLibrary.push({ id:it.id, kind:it.kind, name:it.name, thumb:it.thumb, added:it.added });
    }catch(e){}
  }
  await saveWpLibraryIndex();
}

/* ================================================================
   WALLPAPER: apply / change
================================================================= */
let wpApplyToken = 0;
let wallpaperImgBlobUrl = null;

function mountVideoWallpaper(layer, src){
  const vid = document.createElement('video');
  vid.muted = true; vid.defaultMuted = true; vid.loop = true; vid.playsInline = true;
  vid.preload = 'auto'; vid.controls = false;
  vid.disablePictureInPicture = true;
  vid.setAttribute('disableremoteplayback','');
  vid.setAttribute('aria-hidden','true');
  vid.disableRemotePlayback = true;
  let reported = false;
  vid.addEventListener('error', ()=>{
    if(reported || wallpaperVideoEl !== vid) return;
    reported = true;
    toast('Chrome can\u2019t play this video (unsupported format or codec). Try an MP4 (H.264) or WebM file.', 'error');
  });
  vid.src = src;
  layer.appendChild(vid);
  wallpaperVideoEl = vid;
  document.body.classList.add('video-wallpaper');
  syncWallpaperPlayback();
  startWallpaperWatchdog();
}

function buildAnimatedLayer(layer, preset){
  layer.style.backgroundImage = `linear-gradient(160deg, ${preset.base}, ${preset.base})`;
  const wrap = document.createElement('div');
  wrap.className = 'wp-blobs';
  preset.blobs.forEach(b=>{
    const el = document.createElement('i');
    el.className = 'wp-blob';
    el.style.cssText = `--c:${b.c};--x:${b.x}%;--y:${b.y}%;--s:${b.s}vmax;--dur:${b.dur}s;--dx:${b.dx}vw;--dy:${b.dy}vh;--d:${b.d||20};--delay:${(-b.dur*Math.random()).toFixed(1)}s`;
    wrap.appendChild(el);
  });
  const glow = document.createElement('div'); glow.className = 'wp-glow';
  const grain = document.createElement('div'); grain.className = 'wp-grain';
  layer.appendChild(wrap); layer.appendChild(glow); layer.appendChild(grain);
}

/* pointer parallax for animated wallpapers — one rAF-throttled listener,
   only does work while an animated wallpaper is actually on screen */
let parallaxWired = false, parallaxRaf = 0, pxX = 0, pxY = 0;
function wireParallax(){
  if(parallaxWired) return;
  parallaxWired = true;
  window.addEventListener('pointermove', (e)=>{
    if(!document.body.classList.contains('wallpaper-animated')) return;
    if(document.body.classList.contains('reduce-motion') || document.body.classList.contains('bg-frozen')) return;
    pxX = e.clientX; pxY = e.clientY;
    if(parallaxRaf) return;
    parallaxRaf = requestAnimationFrame(()=>{
      parallaxRaf = 0;
      const layer = document.getElementById('wallpaperLayer'); if(!layer) return;
      const nx = (pxX / window.innerWidth - .5) * 2, ny = (pxY / window.innerHeight - .5) * 2;
      layer.style.setProperty('--px', (nx * -1).toFixed(3) + 'px');
      layer.style.setProperty('--py', (ny * -1).toFixed(3) + 'px');
      layer.style.setProperty('--gx', pxX + 'px');
      layer.style.setProperty('--gy', pxY + 'px');
    });
  }, {passive:true});
}

function applyWallpaper(){
  const layer = document.getElementById('wallpaperLayer');
  if(!layer) return;
  const w = state.settings.wallpaper || {type:'none'};
  const token = ++wpApplyToken;
  /* release the previous video so its decoder + memory go away */
  releaseWallpaperVideo();
  if(wallpaperImgBlobUrl){ URL.revokeObjectURL(wallpaperImgBlobUrl); wallpaperImgBlobUrl = null; }
  layer.innerHTML = '';
  layer.classList.remove('animated');
  document.body.classList.remove('video-wallpaper');
  /* the drifting blobs sit behind the glass and move continuously, so the
     glass uses the cheaper tinted-blur path while one is active (see CSS) */
  document.body.classList.remove('wallpaper-animated');
  layer.style.backgroundImage = 'none';
  layer.style.backgroundColor = 'transparent';
  if(w.type==='gradient'){
    const preset = WALLPAPER_PRESETS.find(p=>p.id===w.value);
    layer.style.backgroundImage = preset ? preset.css : 'none';
  }else if(w.type==='animated'){
    const preset = ANIMATED_WALLPAPER_PRESETS.find(p=>p.id===w.value);
    if(preset){
      buildAnimatedLayer(layer, preset);
      layer.classList.add('animated');
      document.body.classList.add('wallpaper-animated');
      wireParallax();
    }
  }else if(w.type==='color'){
    layer.style.backgroundColor = w.value || 'transparent';
  }else if(w.type==='builtin'){
    const b = BUILTIN_WALLPAPERS.find(x=>x.id===w.value);
    layer.style.backgroundImage = b ? `url(${b.file})` : 'none';
  }else if(w.type==='image'){
    layer.style.backgroundImage = `url(${w.value})`;
  }else if(w.type==='library'){
    libBlob(w.value).then(blob=>{
      if(token !== wpApplyToken || !blob) return;
      const item = wpLibrary.find(x=>x.id===w.value);
      if(item && item.kind==='video'){
        if(item.thumb) layer.style.backgroundImage = `url('${item.thumb}')`;   /* instant first frame while it buffers */
        wallpaperBlobUrl = URL.createObjectURL(blob);
        mountVideoWallpaper(layer, wallpaperBlobUrl);
      }else{
        wallpaperImgBlobUrl = URL.createObjectURL(blob);
        layer.style.backgroundImage = `url(${wallpaperImgBlobUrl})`;
      }
    });
  }else if(w.type==='video'){
    /* a blob URL streams — a data: URL keeps the whole file decoded in memory */
    const src = String(w.value||'').startsWith('data:') ? (wallpaperBlobUrl = dataUrlToBlobUrl(w.value)) : w.value;
    mountVideoWallpaper(layer, src);
  }
  updateWallpaperBlurClass();
  liquidSync();
  lgSourceChanged();
  scheduleChromeInk();
}

const MAX_RECENT_WALLPAPERS = 12;
function wallpaperKey(w){ return (w.type||'') + '|' + (w.value||''); }
function rememberWallpaper(w){
  if(!w || w.type==='none' || w.type==='library' || w.type==='builtin') return; /* those already have a permanent home */
  if(typeof w.value === 'string' && w.value.startsWith('data:')) return;
  mutate(st=>{
    const list = Array.isArray(st.settings.recentWallpapers) ? st.settings.recentWallpapers : [];
    const key = wallpaperKey(w);
    st.settings.recentWallpapers = [{type:w.type, value:w.value}, ...list.filter(x=>wallpaperKey(x)!==key)].slice(0, MAX_RECENT_WALLPAPERS);
  });
}
/* every user-initiated wallpaper change goes through here */
function setWallpaper(w, opts){
  opts = opts || {};
  mutate(st=>{ st.settings.wallpaper = {type:w.type, value:w.value}; });
  rememberWallpaper(w);
  applyWallpaper();
  document.dispatchEvent(new CustomEvent('nx:wallpaper-changed'));
  if(w.type !== 'none' && !opts.silent) offerWallpaperTheme(w);
  if(contrastArmed) scheduleContrastCheck();
}
function recentWallpaperLabel(w){
  if(w.type==='gradient'){ const p = WALLPAPER_PRESETS.find(x=>x.id===w.value); return p?p.label:'Gradient'; }
  if(w.type==='animated'){ const p = ANIMATED_WALLPAPER_PRESETS.find(x=>x.id===w.value); return (p?p.label:'Animated')+' (animated)'; }
  if(w.type==='color') return 'Color '+(w.value||'');
  if(w.type==='video') return 'Video — '+String(w.value||'').slice(0,60);
  return 'Image — '+String(w.value||'').slice(0,60);
}
function recentWallpaperStyle(w){
  if(w.type==='gradient'){ const p = WALLPAPER_PRESETS.find(x=>x.id===w.value); return 'background-image:'+(p?p.css:'none'); }
  if(w.type==='animated'){ const p = ANIMATED_WALLPAPER_PRESETS.find(x=>x.id===w.value); return 'background-image:'+(p?p.css:'none'); }
  if(w.type==='color') return 'background:'+(w.value||'transparent');
  if(w.type==='video') return 'background:var(--input-bg)';
  return 'background-image:url('+String(w.value||'').replace(/[()"\']/g,'')+');background-size:cover;background-position:center';
}
function renderRecentWallpapers(modal){
  const wrap = modal && modal.querySelector('#wpRecentGrid');
  if(!wrap) return;
  const list = state.settings.recentWallpapers || [];
  const cur = state.settings.wallpaper || {type:'none'};
  if(!list.length){ wrap.innerHTML = '<p class="hint" style="grid-column:1/-1;margin:0;">Nothing yet — gradients, colors and URL wallpapers you pick get saved here.</p>'; return; }
  wrap.innerHTML = list.map((w,i)=>`<button class="wp-opt ${wallpaperKey(w)===wallpaperKey(cur)?'sel':''}" data-wp-recent="${i}" title="${escapeHtml(recentWallpaperLabel(w))}" style="${recentWallpaperStyle(w)}">${w.type==='video'?ICONS.video:''}</button>`).join('');
  wrap.querySelectorAll('[data-wp-recent]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const w = (state.settings.recentWallpapers||[])[Number(btn.dataset.wpRecent)];
      if(!w) return;
      setWallpaper(w);
      markWpSel(modal);
    });
  });
}

/* ================================================================
   WALLPAPER SECTION (shared by Settings and the Wallpaper modal)
================================================================= */
function wpSelAttr(type, value){ return `data-wp-type="${type}" data-wp-value="${escapeHtml(value)}"`; }
function markWpSel(modal){
  if(!modal) return;
  const cur = state.settings.wallpaper || {type:'none'};
  modal.querySelectorAll('[data-wp-type]').forEach(el=>{
    el.classList.toggle('sel', cur.type===el.dataset.wpType && String(cur.value)===el.dataset.wpValue);
  });
  const none = modal.querySelector('#wpNone'); if(none) none.classList.toggle('sel', cur.type==='none');
  renderRecentWallpapers(modal);
}
function libraryGridHtml(){
  const cur = state.settings.wallpaper || {type:'none'};
  if(!wpLibrary.length) return '<p class="hint" style="grid-column:1/-1;margin:0;">Nothing here yet. Drop a picture or video anywhere on this page, or use the box above.</p>';
  return wpLibrary.map(it=>`
    <div class="wp-opt ${cur.type==='library'&&cur.value===it.id?'sel':''}" ${wpSelAttr('library', it.id)} role="button" tabindex="0" title="${escapeHtml(it.name)}" style="background-image:url('${it.thumb||''}')">
      <button class="wp-del" data-wp-del="${it.id}" title="Remove from My wallpapers" aria-label="Remove">${ICONS.close}</button>
      ${it.kind==='video'?`<span class="wp-kind">${ICONS.video}</span>`:''}
    </div>`).join('');
}
function wallpaperSectionHtml(){
  const s = state.settings;
  const cur = s.wallpaper || {type:'none'};
  const noneSel = cur.type==='none';
  const builtin = BUILTIN_WALLPAPERS.map(b=>`
    <button class="wp-opt wide ${cur.type==='builtin'&&cur.value===b.id?'sel':''}" ${wpSelAttr('builtin', b.id)} style="background-image:url(${b.thumb})" title="${b.label}">
      <span class="wp-name">${b.label}</span>
    </button>`).join('');
  const gradients = WALLPAPER_PRESETS.map(w=>{
    const sel = cur.type==='gradient' && cur.value===w.id;
    return `<button class="wp-opt ${sel?'sel':''}" ${wpSelAttr('gradient', w.id)} style="background-image:${w.css}" title="${w.label}"></button>`;
  }).join('');
  const animatedOpts = ANIMATED_WALLPAPER_PRESETS.map(w=>{
    const sel = cur.type==='animated' && cur.value===w.id;
    return `<button class="wp-opt animated-opt ${sel?'sel':''}" ${wpSelAttr('animated', w.id)} style="--wp-bg:${w.css}" title="${w.label} (animated)"><span class="wp-anim-badge">${ICONS.play}</span></button>`;
  }).join('');
  const themingOpts = [
    ['ask','Ask me each time','Shows quick color choices after you change wallpaper'],
    ['auto','Match automatically','Applies the best match, with an Undo'],
    ['off','Never','Leave my colors alone'],
  ].map(([v,l,sub])=>`<option value="${v}" data-sub="" ${ (s.wallpaperTheming||'ask')===v ? 'selected':''}>${l}</option>`).join('');
  return `
    <div class="section-title">Default wallpapers</div>
    <div class="settings-row block">
      <div class="wp-big-grid">${builtin}</div>
      <p class="wp-credit">These default wallpapers are not created or owned by me (the developer of Nitrox). All rights belong to their original creators. They are included only as sample backgrounds.</p>
    </div>

    <div class="section-title">My wallpapers</div>
    <div class="settings-row block">
      <label class="wp-drop" id="wpDrop">
        ${ICONS.upload}
        <strong>Drop images or videos here</strong>
        <small>or click to browse — you can also drop onto any part of the page</small>
        <input type="file" accept="image/*,video/*" multiple class="file-hidden" id="wpFiles">
      </label>
      <div class="wp-lib-grid" id="wpLibGrid">${libraryGridHtml()}</div>
    </div>

    <div class="section-title">Gradients &amp; colors</div>
    <div class="settings-row block">
      <div class="wallpaper-grid">
        <button class="wp-opt ${noneSel?'sel':''}" id="wpNone" title="None">${ICONS.close}</button>
        ${gradients}
        <button class="wp-opt wp-color-tile" id="wpColorTile" title="Solid color">${ICONS.palette}</button>
      </div>
    </div>

    <div class="section-title">Animated backgrounds</div>
    <div class="settings-row block">
      <div class="label-block" style="margin-bottom:10px;"><strong>Living gradients</strong><span>Soft light that drifts slowly and leans toward your cursor</span></div>
      <div class="wallpaper-grid">${animatedOpts}</div>
    </div>

    <div class="section-title">From the web</div>
    <div class="settings-row block">
      <div class="label-block" style="margin-bottom:8px;"><strong>Wallpaper from URL</strong><span>Paste a direct link to an image or video</span></div>
      <div class="slider-row">
        <input type="url" id="wpUrlInput" placeholder="https://…/photo.jpg" style="flex:1;padding:10px 13px;border-radius:11px;background:var(--input-bg);border:1px solid var(--glass-border);color:var(--text-primary);font-size:14px;outline:none;">
        <button class="btn" id="wpUrlBtn">Apply</button>
      </div>
    </div>
    <div class="settings-row block">
      <div class="label-block" style="margin-bottom:8px;"><strong>Recently used</strong><span>Gradients, colors and links — click to re-apply</span></div>
      <div class="wallpaper-grid" id="wpRecentGrid"></div>
      <p class="hint"><button class="btn ghost" id="wpRecentClear" style="margin-top:8px;">Clear history</button></p>
    </div>

    <div class="section-title">Readability</div>
    ${sliderRow('dimSlider','Wallpaper dimming','Keeps groups readable over busy backgrounds',0,2,0.05,s.wallpaperDimMult,Math.round(s.wallpaperDimMult*100)+'%')}
    ${sliderRow('wpBlurSlider','Wallpaper blur','Soften the background image',0,40,1,s.wallpaperBlur,s.wallpaperBlur+'px')}
    <div class="settings-row block">
      <div class="label-block" style="margin-bottom:8px;"><strong>Match theme to new wallpapers</strong><span>Suggests accent colors pulled from the picture whenever you change it</span></div>
      <select id="wpThemingSelect">${themingOpts}</select>
    </div>
  `;
}

function bindWallpaperSection(modal){
  const wpSlider = (id, key, fmt)=>{
    const el = modal.querySelector('#'+id);
    if(!el) return;
    el.addEventListener('input', (e)=>{
      const v = Number(e.target.value);
      mutate(st=>{ st.settings[key] = v; });
      applyCustomization();
      updateWallpaperBlurClass();
      const out = modal.querySelector('#'+id+'Val');
      if(out) out.textContent = fmt ? fmt(v) : v;
    });
  };
  wpSlider('dimSlider','wallpaperDimMult', v=>Math.round(v*100)+'%');
  wpSlider('wpBlurSlider','wallpaperBlur', v=>v+'px');

  modal.querySelector('#wpNone').addEventListener('click', ()=>{
    setWallpaper({type:'none', value:null});
    markWpSel(modal);
  });
  /* one delegated handler for builtin / gradient / animated / library tiles */
  modal.addEventListener('click', (e)=>{
    const del = e.target.closest('[data-wp-del]');
    if(del){
      e.stopPropagation();
      removeLibraryItem(del.dataset.wpDel).then(()=>{
        const g = modal.querySelector('#wpLibGrid'); if(g) g.innerHTML = libraryGridHtml();
        markWpSel(modal);
        toast('Removed from My wallpapers.', 'success');
      });
      return;
    }
    const tile = e.target.closest('[data-wp-type]');
    if(!tile || !modal.contains(tile)) return;
    setWallpaper({type:tile.dataset.wpType, value:tile.dataset.wpValue});
    markWpSel(modal);
  });
  modal.addEventListener('keydown', (e)=>{
    if(e.key !== 'Enter' && e.key !== ' ') return;
    const tile = e.target.closest('[data-wp-type][role="button"]');
    if(tile){ e.preventDefault(); tile.click(); }
  });

  /* files: pick or drop on the zone */
  const handleFiles = async (files)=>{
    const first = await addWallpaperFiles(files);
    const g = modal.querySelector('#wpLibGrid'); if(g) g.innerHTML = libraryGridHtml();
    if(first){
      setWallpaper({type:'library', value:first.id});
      markWpSel(modal);
      toast('Wallpaper added to My wallpapers.', 'success');
    }
  };
  const drop = modal.querySelector('#wpDrop');
  modal.querySelector('#wpFiles').addEventListener('change', (e)=>{ const f = Array.from(e.target.files); e.target.value=''; handleFiles(f); });
  drop.addEventListener('dragenter', ()=> drop.classList.add('over'));
  drop.addEventListener('dragleave', ()=> drop.classList.remove('over'));
  drop.addEventListener('drop', ()=> drop.classList.remove('over'));
  /* The whole Wallpaper panel is the drop target (Settings tab or the quick
     Wallpaper dialog) — nowhere else on the page accepts files. */
  const host = modal.querySelector('[data-panel="wallpaper"]') || modal;
  host.setAttribute('data-wp-drop','');
  const dtHas = (e, t)=> e.dataTransfer && Array.from(e.dataTransfer.types||[]).includes(t);
  let overDepth = 0;
  host.addEventListener('dragenter', (e)=>{ if(!dtHas(e,'Files') && !dtHas(e,'text/uri-list')) return; overDepth++; host.classList.add('wp-over'); });
  host.addEventListener('dragover', (e)=>{
    if(!dtHas(e,'Files') && !dtHas(e,'text/uri-list')) return;
    e.preventDefault(); e.dataTransfer.dropEffect = 'copy';
  });
  host.addEventListener('dragleave', ()=>{ overDepth = Math.max(0, overDepth-1); if(!overDepth) host.classList.remove('wp-over'); });
  host.addEventListener('drop', async (e)=>{
    overDepth = 0; host.classList.remove('wp-over'); drop.classList.remove('over');
    const files = Array.from(e.dataTransfer.files || []);
    if(files.length){ e.preventDefault(); e.stopPropagation(); handleFiles(files); return; }
    const u = ((e.dataTransfer.getData('text/uri-list')||'').split('\n').find(l=>l && !l.startsWith('#')) || '').trim();
    if(/^https?:\/\/\S+\.(png|jpe?g|webp|gif|avif|mp4|webm)(\?\S*)?$/i.test(u)){
      e.preventDefault(); e.stopPropagation();
      const isVideo = /\.(mp4|webm)(\?|$)/i.test(u);
      setWallpaper({type:isVideo?'video':'image', value:u});
      markWpSel(modal);
      toast(isVideo?'Video wallpaper set.':'Wallpaper updated.', 'success');
    }
  });

  /* solid color */
  const tile = modal.querySelector('#wpColorTile');
  const startColor = (state.settings.wallpaper && state.settings.wallpaper.type==='color') ? state.settings.wallpaper.value : '#12141C';
  tile.addEventListener('click', ()=>{
    NX.pickColor(tile, {
      value: startColor, title:'Wallpaper color',
      onChange: hex=>{ mutate(st=>{ st.settings.wallpaper = {type:'color', value:hex}; }); applyWallpaper(); markWpSelQuiet(modal); },
      onClose: hex=>{ if(hex){ setWallpaper({type:'color', value:hex}); markWpSel(modal); } },
    });
  });

  const wpUrlInput = modal.querySelector('#wpUrlInput');
  function applyWallpaperUrl(){
    const raw = wpUrlInput.value.trim();
    if(!raw){ toast('Paste an image or video URL first.', 'error'); return; }
    if(!/^https?:\/\//i.test(raw)){ toast('Use a full http(s) link.', 'error'); return; }
    const isVideo = /\.(mp4|webm|ogv|mov)(\?|#|$)/i.test(raw);
    setWallpaper({type: isVideo?'video':'image', value: raw});
    markWpSel(modal);
    wpUrlInput.value = '';
    toast(isVideo?'Video wallpaper set.':'Wallpaper updated.', 'success');
  }
  modal.querySelector('#wpUrlBtn').addEventListener('click', applyWallpaperUrl);
  wpUrlInput.addEventListener('keydown', e=>{ if(e.key==='Enter'){ e.preventDefault(); applyWallpaperUrl(); } });
  modal.querySelector('#wpRecentClear').addEventListener('click', ()=>{
    mutate(st=>{ st.settings.recentWallpapers = []; });
    renderRecentWallpapers(modal);
    toast('Wallpaper history cleared.', 'success');
  });
  modal.querySelector('#wpThemingSelect').addEventListener('change', (e)=>{
    mutate(st=>{ st.settings.wallpaperTheming = e.target.value; });
  });
  markWpSel(modal);
}
function markWpSelQuiet(modal){
  const none = modal.querySelector('#wpNone'); if(none) none.classList.remove('sel');
  modal.querySelectorAll('[data-wp-type]').forEach(el=> el.classList.remove('sel'));
}

/* ================================================================
   MODAL: Wallpaper (quick menu shortcut)
================================================================= */
function openWallpaperModal(){
  const body = `
    <div class="modal-head"><h2>Wallpaper</h2><button class="modal-close" data-close>${ICONS.close}</button></div>
    ${wallpaperSectionHtml()}
    <div class="modal-actions">
      <button class="btn ghost" id="wpOpenSettings">${ICONS.gear} All settings</button>
      <button class="btn" data-close>Done</button>
    </div>
  `;
  const modal = openModal(body, true);
  bindWallpaperSection(modal);
  modal.querySelector('#wpOpenSettings').addEventListener('click', ()=>{ closeModal(); openSettingsModal('wallpaper'); });
}

/* ================================================================
   WALLPAPER → THEME  (palette extraction + the "match theme?" prompt)
================================================================= */
function rgbToHsl(r,g,b){
  r/=255; g/=255; b/=255;
  const mx = Math.max(r,g,b), mn = Math.min(r,g,b), l = (mx+mn)/2, d = mx-mn;
  let h = 0, s = 0;
  if(d){
    s = d / (1 - Math.abs(2*l - 1));
    if(mx===r) h = ((g-b)/d) % 6; else if(mx===g) h = (b-r)/d + 2; else h = (r-g)/d + 4;
    h *= 60; if(h < 0) h += 360;
  }
  return [h, s, l];
}
function hslToHex(h,s,l){
  h = ((h%360)+360)%360; s = clamp(s,0,1); l = clamp(l,0,1);
  const c = (1 - Math.abs(2*l - 1)) * s, x = c * (1 - Math.abs((h/60)%2 - 1)), m = l - c/2;
  let r=0,g=0,b=0;
  if(h<60){r=c;g=x;} else if(h<120){r=x;g=c;} else if(h<180){g=c;b=x;} else if(h<240){g=x;b=c;} else if(h<300){r=x;b=c;} else {r=c;b=x;}
  return NX.color.rgbToHex((r+m)*255,(g+m)*255,(b+m)*255);
}
function loadImageEl(src, cors){
  return new Promise((res, rej)=>{
    const im = new Image();
    if(cors) im.crossOrigin = 'anonymous';
    im.onload = ()=>res(im);
    im.onerror = ()=>rej(new Error('img'));
    im.src = src;
  });
}
function waitVideoFrame(v){
  return new Promise((res)=>{
    if(v && v.readyState >= 2) return res(v);
    const t = setTimeout(()=>res(null), 3500);
    v.addEventListener('loadeddata', ()=>{ clearTimeout(t); res(v); }, {once:true});
  });
}
async function wallpaperSource(w){
  try{
    if(w.type==='builtin'){ const b = BUILTIN_WALLPAPERS.find(x=>x.id===w.value); return b ? await loadImageEl(b.thumb) : null; }
    if(w.type==='library'){ const it = wpLibrary.find(x=>x.id===w.value); return it && it.thumb ? await loadImageEl(it.thumb) : null; }
    if(w.type==='image'){ return await loadImageEl(w.value, !String(w.value).startsWith('data:')); }
    if(w.type==='video'){ return wallpaperVideoEl ? await waitVideoFrame(wallpaperVideoEl) : null; }
  }catch(e){}
  return null;
}
function analyzePixels(img){
  const d = img.data;
  const buckets = Array.from({length:18}, ()=>({w:0,r:0,g:0,b:0}));
  let n = 0, lum = 0, colorW = 0, linSum = 0;
  for(let i=0;i<d.length;i+=4){
    const r=d[i], g=d[i+1], b=d[i+2];
    lum += (0.2126*r + 0.7152*g + 0.0722*b) / 255; n++;
    linSum += relLum(r, g, b);
    const [h,s,l] = rgbToHsl(r,g,b);
    const chroma = s * (1 - Math.abs(2*l - 1));
    if(l < .07 || l > .96 || chroma < .12) continue;
    const bi = Math.floor(h/20) % 18, wgt = chroma*chroma;
    const bk = buckets[bi]; bk.w += wgt; bk.r += r*wgt; bk.g += g*wgt; bk.b += b*wgt; colorW += wgt;
  }
  const order = buckets.map((b,i)=>({...b,i})).filter(b=>b.w>0).sort((a,b)=>b.w-a.w);
  const picks = [];
  const hueDist = (a,b)=>{ const d = Math.abs(a-b); return Math.min(d, 18-d); };
  for(const b of order){
    if(picks.every(p=>hueDist(p.i,b.i) >= 2)) picks.push(b);
    if(picks.length >= 4) break;
  }
  return { luma: lum/Math.max(1,n), lin: linSum/Math.max(1,n), neutral: (colorW/Math.max(1,n)) < 0.012, colors: picks.map(p=>[p.r/p.w, p.g/p.w, p.b/p.w]) };
}
function hexesToAnalysis(hexes, lumaHint){
  const colors = hexes.map(h=> NX.color.hexToRgb(h));
  const tints = colors.filter(c=>{ const [,s,l] = rgbToHsl(...c); return s*(1-Math.abs(2*l-1)) > .1 && l > .12; });
  return { luma: lumaHint, lin: Math.pow(clamp(lumaHint,0,1), 2.2), neutral: !tints.length, colors: tints };
}
async function analyzeWallpaper(w){
  if(w.type==='gradient'){
    const p = WALLPAPER_PRESETS.find(x=>x.id===w.value); if(!p) return null;
    return hexesToAnalysis((p.css.match(/#[0-9a-f]{6}/gi)||[]).slice(0,4), .08);
  }
  if(w.type==='animated'){
    const p = ANIMATED_WALLPAPER_PRESETS.find(x=>x.id===w.value); if(!p) return null;
    return hexesToAnalysis(p.blobs.map(b=>b.c), .1);
  }
  if(w.type==='color'){
    const rgb = NX.color.hexToRgb(w.value);
    const lum = (0.2126*rgb[0] + 0.7152*rgb[1] + 0.0722*rgb[2]) / 255;
    return hexesToAnalysis([NX.color.normHex(w.value)||'#000000'], lum);
  }
  const src = await wallpaperSource(w);
  if(!src) return null;
  try{
    const cv = document.createElement('canvas'); cv.width = 64; cv.height = 36;
    const ctx = cv.getContext('2d', {willReadFrequently:true});
    ctx.drawImage(src, 0, 0, 64, 36);
    return analyzePixels(ctx.getImageData(0,0,64,36));
  }catch(e){ return null; }   /* cross-origin images can't be read — no prompt then */
}
function buildThemeSuggestions(a, theme){
  const dark = theme !== 'light';
  const mono = THEME_PRESETS[0];
  const out = [];
  const fromRgb = (rgb, role)=>{
    const [h,s] = rgbToHsl(...rgb);
    if(role==='accent') return hslToHex(h, clamp(s, .5, .88), dark ? .74 : .4);
    return hslToHex(h, clamp(s+.05, .45, .85), dark ? .5 : .3);
  };
  if(!a.neutral && a.colors.length){
    const c = a.colors, h0 = rgbToHsl(...c[0])[0];
    out.push({ label:'Best match', accent:fromRgb(c[0],'accent'), accentWarm: c[1] ? fromRgb(c[1],'warm') : hslToHex(h0-26, .62, dark?.5:.3) });
    if(c[1]) out.push({ label:'Alternate', accent:fromRgb(c[1],'accent'), accentWarm:fromRgb(c[0],'warm') });
    out.push({ label:'Soft', accent:hslToHex(h0, .38, dark?.8:.46), accentWarm:hslToHex(h0+14, .28, dark?.55:.34) });
    out.push({ label:'Contrast', accent:fromRgb(c[0],'accent'), accentWarm:hslToHex(h0+150, .5, dark?.5:.34) });
  }
  out.push({ label:'Monochrome', accent:mono.accent, accentWarm:mono.accentWarm, themeId:mono.id });
  return out;
}

let wpPromptEl = null, wpPromptTimer = 0, wpPromptToken = 0;
function closeWpPrompt(immediate){
  clearTimeout(wpPromptTimer);
  const el = wpPromptEl; wpPromptEl = null;
  if(!el) return;
  if(immediate){ el.remove(); return; }
  el.classList.add('leaving');
  setTimeout(()=> el.remove(), 240);
}
function applyThemeSuggestion(sg){
  mutate(st=>{
    st.settings.accent = sg.accent;
    st.settings.accentWarm = sg.accentWarm;
    st.settings.themeId = sg.themeId || null;
  });
  applyCustomization();
  document.dispatchEvent(new CustomEvent('nx:settings-changed'));
}
async function offerWallpaperTheme(w){
  const mode = state.settings.wallpaperTheming || 'ask';
  if(mode === 'off') return;
  const token = ++wpPromptToken;
  const a = await analyzeWallpaper(w);
  if(token !== wpPromptToken || !a) return;
  const sugg = buildThemeSuggestions(a, state.settings.theme);
  const before = { accent:state.settings.accent, accentWarm:state.settings.accentWarm, themeId:state.settings.themeId, dim:state.settings.wallpaperDimMult, shadow:state.settings.textShadow, theme:state.settings.theme };
  const auto = mode === 'auto';
  let chosen = -1;
  if(auto){ applyThemeSuggestion(sugg[0]); chosen = 0; }
  showWpPrompt({ a, sugg, before, auto, chosen });
}
function showWpPrompt({ a, sugg, before, auto, chosen }){
  closeWpPrompt(true);
  const el = document.createElement('div');
  el.className = 'wp-prompt glass';
  el.setAttribute('role','dialog');
  const bright = a.luma > .6 && state.settings.theme !== 'light';
  const darkImg = a.luma < .3 && state.settings.theme === 'light';
  const sub = a.neutral ? 'This one is neutral, so Monochrome fits best.' : 'Colors picked from the picture. Tap one to preview it.';
  el.innerHTML = `
    <div class="wpp-head">
      <div><strong>${auto ? 'Theme matched to your wallpaper' : 'Match theme to this wallpaper?'}</strong><span>${sub}</span></div>
      <button class="wpp-x" data-act="close" aria-label="Dismiss">${ICONS.close}</button>
    </div>
    <div class="wpp-opts">${sugg.map((sg,i)=>`
      <button class="wpp-opt ${i===chosen?'sel':''}" data-i="${i}"><span class="wpp-dot" style="background:linear-gradient(135deg,${sg.accent},${sg.accentWarm})"></span>${sg.label}</button>`).join('')}
    </div>
    ${(bright || darkImg) ? `<div class="wpp-hints">
      ${bright ? '<button class="mini-btn" data-act="readable">This wallpaper is bright — boost readability</button>' : ''}
      ${darkImg ? '<button class="mini-btn" data-act="darktheme">Dark wallpaper — switch to the dark theme</button>' : ''}
    </div>` : ''}
    <div class="wpp-foot">
      <button class="wpp-link strong" data-act="${auto?'undo':'keep'}">${auto ? 'Undo' : 'Keep my colors'}</button>
      <span class="spacer"></span>
      ${auto ? '<button class="wpp-link" data-act="ask">Ask instead</button>' : '<button class="wpp-link" data-act="auto">Always match</button>'}
      <button class="wpp-link" data-act="never">Don\u2019t ask again</button>
    </div>`;
  document.body.appendChild(el);
  wpPromptEl = el;

  const restore = ()=>{
    mutate(st=>{ st.settings.accent = before.accent; st.settings.accentWarm = before.accentWarm; st.settings.themeId = before.themeId; });
    applyCustomization();
    document.dispatchEvent(new CustomEvent('nx:settings-changed'));
  };
  let hovered = false;
  const arm = ()=>{ clearTimeout(wpPromptTimer); wpPromptTimer = setTimeout(()=>{ if(hovered) arm(); else closeWpPrompt(); }, auto ? 9000 : 16000); };
  el.addEventListener('pointerenter', ()=>{ hovered = true; });
  el.addEventListener('pointerleave', ()=>{ hovered = false; arm(); });
  arm();
  el.addEventListener('click', (e)=>{
    const opt = e.target.closest('[data-i]');
    if(opt){
      const i = Number(opt.dataset.i);
      applyThemeSuggestion(sugg[i]);
      el.querySelectorAll('.wpp-opt').forEach(x=>x.classList.toggle('sel', x===opt));
      arm();
      return;
    }
    const act = e.target.closest('[data-act]'); if(!act) return;
    const k = act.dataset.act;
    if(k==='close') closeWpPrompt();
    else if(k==='keep' || k==='undo'){ restore(); closeWpPrompt(); if(k==='undo') toast('Colors restored.', 'info'); }
    else if(k==='never'){ mutate(st=>{ st.settings.wallpaperTheming = 'off'; }); closeWpPrompt(); toast('Okay — you can turn this back on in Settings › Wallpaper.', 'info'); }
    else if(k==='auto'){ mutate(st=>{ st.settings.wallpaperTheming = 'auto'; }); closeWpPrompt(); toast('Themes will match your wallpaper automatically.', 'success'); }
    else if(k==='ask'){ mutate(st=>{ st.settings.wallpaperTheming = 'ask'; }); closeWpPrompt(); toast('Okay — I\u2019ll ask next time.', 'info'); }
    else if(k==='readable'){
      mutate(st=>{ st.settings.wallpaperDimMult = Math.max(st.settings.wallpaperDimMult||1, 1.35); st.settings.textShadow = Math.max(st.settings.textShadow||1, 1.7); });
      applyCustomization();
      act.remove(); toast('Added dimming and a stronger text shadow.', 'success');
    }else if(k==='darktheme'){
      mutate(st=>{ st.settings.theme = 'dark'; });
      applyTheme(); applyCustomization(); act.remove();
    }
  });
}

/* ================================================================
   DROP A FILE ANYWHERE → WALLPAPER
================================================================= */
/* Files are only accepted inside Wallpaper settings (the [data-wp-drop] area).
   Everywhere else a dropped file does nothing — and the browser is stopped from
   navigating away to open it, which is what a stray drop would otherwise do. */
function wireWallpaperDrop(){
  const carriesFiles = (e)=> e.dataTransfer && Array.from(e.dataTransfer.types||[]).includes('Files');
  const inZone = (e)=> !!(e.target && e.target.closest && e.target.closest('[data-wp-drop]'));
  window.addEventListener('dragover', (e)=>{
    if(!carriesFiles(e)) return;
    e.preventDefault();
    if(!inZone(e)) e.dataTransfer.dropEffect = 'none';
  });
  window.addEventListener('drop', (e)=>{
    if(!carriesFiles(e) || inZone(e)) return;
    e.preventDefault();
  });
}

/* ================================================================
   SAVED FROM OUTSIDE (toolbar popup + right-click menu)
   Both drop items into chrome.storage.local ("nitroxQueue"); this merges them
   into the live state so a tab that is already open never overwrites them.
================================================================= */
const HAS_CHROME_STORAGE = typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local;
let queueChain = Promise.resolve();

function ingestQueued(s, it){
  if(s.bookmarks.some(b=>b.qid===it.id)) return null;
  if(!s.workspaces.length){
    const id = uid();
    s.workspaces.push({ id, name:'Home', icon:'home', color:null, order:0, createdAt:now() });
    s.activeWorkspaceId = id;
  }
  const liveBoards = ()=> s.boards.filter(b=>!b.deletedAt);
  let board = it.boardId ? liveBoards().find(b=>b.id===it.boardId) : null;
  const wsId = (it.workspaceId && s.workspaces.some(w=>w.id===it.workspaceId)) ? it.workspaceId : (s.activeWorkspaceId || s.workspaces[0].id);
  if(!board && it.newBoardTitle){
    const t = String(it.newBoardTitle).trim() || 'Bookmarks';
    board = liveBoards().find(b=>b.workspaceId===wsId && b.title===t);
    if(!board){
      board = { id:uid(), workspaceId:wsId, title:t, icon:'bookmark', tint:null, col:0, order:nextOrder(liveBoards().filter(b=>b.workspaceId===wsId)), createdAt:now(), deletedAt:null };
      s.boards.push(board);
    }
  }
  if(!board){
    board = liveBoards().filter(b=>b.workspaceId===wsId).sort((a,b)=>(a.col??0)-(b.col??0)||(a.order??0)-(b.order??0))[0];
    if(!board){
      board = { id:uid(), workspaceId:wsId, title:'Bookmarks', icon:'bookmark', tint:null, col:0, order:0, createdAt:now(), deletedAt:null };
      s.boards.push(board);
    }
  }
  const url = normalizeUrl(it.url);
  const bm = { id:uid(), qid:it.id, boardId:board.id, title:(it.title||'').trim() || titleFromDomain(url), url, note:'', icon:null, starred:false,
    order:nextOrder(s.bookmarks.filter(b=>b.boardId===board.id && !b.deletedAt)), createdAt:now(), deletedAt:null };
  s.bookmarks.push(bm);
  return bm;
}
function drainQueue(){
  queueChain = queueChain.then(async ()=>{
    if(!HAS_CHROME_STORAGE) return null;
    let got;
    try{ got = await chrome.storage.local.get('nitroxQueue'); }catch(e){ return null; }
    const q = Array.isArray(got.nitroxQueue) ? got.nitroxQueue : [];
    if(!q.length) return null;
    const ids = new Set(); let added = 0, last = null;
    mutate(s=>{
      q.forEach(it=>{
        if(!it || !it.url || !it.id || ids.has(it.id)) return;
        ids.add(it.id);
        const bm = ingestQueued(s, it);
        if(bm){ added++; last = bm; }
      });
    });
    try{
      const again = await chrome.storage.local.get('nitroxQueue');
      const rest = (Array.isArray(again.nitroxQueue) ? again.nitroxQueue : []).filter(x=>!ids.has(x.id));
      await chrome.storage.local.set({ nitroxQueue: rest });
    }catch(e){}
    return { added, last };
  }).catch(()=>null);
  return queueChain;
}
function wireExternalSaves(){
  if(!HAS_CHROME_STORAGE || !chrome.storage.onChanged) return;
  chrome.storage.onChanged.addListener((changes, area)=>{
    if(area !== 'local' || !changes.nitroxQueue) return;
    const nv = changes.nitroxQueue.newValue;
    if(!Array.isArray(nv) || !nv.length) return;
    drainQueue().then(res=>{
      if(!res || !res.added) return;
      renderAll();
      toast(res.added===1 ? `Saved \u201c${(res.last.title||'bookmark').slice(0,42)}\u201d to Nitrox.` : `Saved ${res.added} bookmarks to Nitrox.`, 'success');
    });
  });
}

/* Publishes a light index of the groups so the background worker can list
   them in the right-click menu. */
const publishMenuIndex = debounce(async ()=>{
  if(!HAS_CHROME_STORAGE || !state) return;
  try{
    const got = await chrome.storage.local.get('nitroxMenu');
    const prev = got.nitroxMenu || {};
    const pages = state.workspaces.slice().sort((a,b)=>(a.order??0)-(b.order??0));
    const groups = [];
    pages.forEach(ws=>{
      state.boards.filter(b=>b.workspaceId===ws.id && !b.deletedAt)
        .sort((a,b)=>(a.col??0)-(b.col??0)||(a.order??0)-(b.order??0))
        .forEach(b=> groups.push({ id:b.id, title:b.title, wsId:ws.id, wsName:ws.name, active: ws.id===state.activeWorkspaceId }));
    });
    groups.sort((a,b)=>(b.active?1:0)-(a.active?1:0));
    const next = { groups, pages:pages.length, last: (prev.last && groups.some(g=>g.id===prev.last)) ? prev.last : null };
    if(JSON.stringify(next) !== JSON.stringify(prev)) await chrome.storage.local.set({ nitroxMenu: next });
  }catch(e){}
}, 700);

/* ================================================================
   SHARED: color field (group / page color)
================================================================= */
function colorFieldHtml(current){
  const isTheme = !current;
  const presetOpts = TINTS.map(c=>`<button type="button" class="color-opt ${current===c?'sel':''}" data-color="${c}" style="background:${c};--swatch:${c}"></button>`).join('');
  return `<div class="color-grid">
    <button type="button" class="color-opt theme-opt ${isTheme?'sel':''}" data-color="" title="Match theme accent"><span class="theme-opt-mark"></span></button>
    ${presetOpts}
  </div>
  <div class="color-custom-wrap"><button type="button" class="color-custom-btn"></button><span>Any color</span></div>`;
}
function wireColorField(modal, initial){
  let sel = initial || null;
  const grid = modal.querySelector('.color-grid');
  const btn = modal.querySelector('.color-custom-btn');
  const ctl = NX.colorButton(btn, {
    value: initial || '#9AA0AC', title:'Group color',
    onChange: hex=>{ sel = hex; grid.querySelectorAll('.color-opt').forEach(x=>x.classList.remove('sel')); },
  });
  grid.querySelectorAll('.color-opt').forEach(b=>{
    b.addEventListener('click', ()=>{
      grid.querySelectorAll('.color-opt').forEach(x=>x.classList.remove('sel'));
      b.classList.add('sel');
      sel = b.dataset.color || null;
      if(sel) ctl.set(sel);
    });
  });
  return { get:()=>sel };
}

/* ================================================================
   GLASS (tint, saturation, border, sheen)
================================================================= */

/* ================================================================
   LIQUID GLASS — WebGL engine
   Adapted from the "Liquid Glass Card" shader: one full-screen canvas paints the
   wallpaper and, under every glass card, a flat soft core with a bevelled rim
   that bends the picture (with a hint of colour fringing). It is the best-looking
   version of the Liquid style and also the most demanding, so:
     - it only draws while something is moving (scroll, animation, drag, video)
       instead of running 60 times a second all the time;
     - "Low-power" mode lowers the resolution, uses a cheaper blur, drops the
       colour fringe and caps the frame rate;
     - wallpapers it can't read (animated gradients, cross-origin images) use the
       lighter SVG-filter version of Liquid automatically.
================================================================= */
const LG_MAXC = 16;
const LG_SEL = '.pane,.topbar,.web-search-box,.search-box';
const LG_VS = 'attribute vec2 position; void main(){ gl_Position = vec4(position,0.0,1.0); }';
function lgFragment(low){
  return [
    '#ifdef GL_FRAGMENT_PRECISION_HIGH','precision highp float;','#else','precision mediump float;','#endif',
    low ? '#define LOW 1' : '',
    '#define MAXC ' + LG_MAXC,
    'uniform vec2 uRes; uniform vec4 uRects[MAXC]; uniform float uRadii[MAXC]; uniform vec2 uShapes[MAXC]; uniform vec4 uTints[MAXC];',
    'uniform int uCount; uniform float uBlur; uniform float uFringe; uniform vec4 uDim; uniform sampler2D uTex;',
    'float sdBox(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q,0.0)) + min(max(q.x,q.y),0.0) - r; }',
    'void main(){',
    '  vec2 frag = gl_FragCoord.xy; vec2 uv = frag / uRes;',
    '  vec3 base = mix(texture2D(uTex, uv).rgb, uDim.rgb, uDim.a);',
    '  float best = 100000.0; vec4 R = vec4(0.0); float rad = 0.0; vec2 shape = vec2(30.0, 46.0); vec4 tint = vec4(1.0, 1.0, 1.0, 0.05);',
    '  for (int i = 0; i < MAXC; i++) {',
    '    if (i >= uCount) break;',
    '    float di = sdBox(frag - uRects[i].xy, uRects[i].zw, uRadii[i]);',
    '    if (di < best) { best = di; R = uRects[i]; rad = uRadii[i]; shape = uShapes[i]; tint = uTints[i]; }',
    '  }',
    '  if (best > 1.0) { gl_FragColor = vec4(base, 1.0); return; }',
    '  vec2 p = frag - R.xy; vec2 hb = R.zw; float d = best;',
    '  float rad2 = min(max(rad, 0.9 * shape.x), min(hb.x, hb.y));',
    '  float d2 = sdBox(p, hb, rad2);',
    '  float eps = max(4.0, 0.25 * rad2);',
    '  vec2 e = vec2(eps, 0.0);',
    '  vec2 n = vec2(sdBox(p+e.xy,hb,rad2) - sdBox(p-e.xy,hb,rad2), sdBox(p+e.yx,hb,rad2) - sdBox(p-e.yx,hb,rad2));',
    '  n /= max(length(n), 1e-4);',
    '  float t = clamp(-d2 / shape.x, 0.0, 1.0);',
    '  float rimMask = pow(1.0 - t, 2.2);',
    '  vec2 off = n * rimMask * shape.y / uRes;',
    '  vec3 col = vec3(0.0);',
    '#ifdef LOW',
    '  for (int i = -1; i <= 1; i++) { for (int j = -1; j <= 1; j++) {',
    '    vec2 s = vec2(float(i), float(j)) * uBlur * 1.7 / uRes;',
    '    col += texture2D(uTex, uv + off + s).rgb;',
    '  } }',
    '  col /= 9.0;',
    '#else',
    '  for (int i = -2; i <= 2; i++) { for (int j = -2; j <= 2; j++) {',
    '    vec2 s = vec2(float(i), float(j)) * uBlur / uRes;',
    '    col.r += texture2D(uTex, uv + off * (1.0 + 0.1 * uFringe) + s).r;',
    '    col.g += texture2D(uTex, uv + off + s).g;',
    '    col.b += texture2D(uTex, uv + off * (1.0 - 0.1 * uFringe) + s).b;',
    '  } }',
    '  col /= 25.0;',
    '#endif',
    '  col = mix(col, uDim.rgb, uDim.a);',
    '  col = mix(col, tint.rgb, tint.a);',
    '  float a = clamp(0.5 - d, 0.0, 1.0);',
    '  gl_FragColor = vec4(mix(base, col, a), 1.0);',
    '}',
  ].join('\n');
}

const LG = {
  active:false, ready:false, failed:false, low:false,
  canvas:null, gl:null, prog:null, U:null, tex:null, buf:null, bctx:null,
  kind:null, img:null, video:null, srcToken:0, dpr:1,
  raf:0, dirtyUntil:0, lastSig:'', lastDraw:0, radii:new WeakMap(), cfg:null, mo:null, listeners:[],
};

function lgKind(w){
  if(!w) return null;
  if(w.type==='builtin' || w.type==='image') return 'image';
  if(w.type==='library'){ const it = wpLibrary.find(x=>x.id===w.value); return it ? (it.kind==='video' ? 'video' : 'image') : null; }
  if(w.type==='video') return 'video';
  if(w.type==='gradient') return WALLPAPER_PRESETS.some(p=>p.id===w.value) ? 'gradient' : null;
  if(w.type==='color') return 'color';
  return null;   /* animated / none: the SVG-filter version handles these */
}

/* what the CSS would do, worked out in JS so the shader matches the page */
function lgReadStyle(){
  const s = state.settings;
  const cs = getComputedStyle(document.body);
  const light = s.theme === 'light';
  const rgb = (cs.getPropertyValue('--wallpaper-dim-rgb') || (light ? '240,242,248' : '6,7,11')).split(',').map(x=>Number(x)/255);
  const dimA = clamp((parseFloat(cs.getPropertyValue('--wallpaper-dim-base')) || .5) * (s.wallpaperDimMult ?? 1), 0, 1);
  const baseA = parseFloat(cs.getPropertyValue('--glass-alpha-base')) || .05;
  const mult = s.glassAlphaMult ?? 1;
  LG.cfg = {
    dim: [rgb[0], rgb[1], rgb[2], dimA],
    baseA, op: mult * mult,
    blur: Math.max(0, (s.glassBlur ?? 22) * 0.055),
    bevel: s.liquidBevel ?? 1, bend: s.liquidBend ?? 1,
    fringe: s.liquidLowPower ? 0 : (s.liquidFringe ?? 1),
  };
  LG.radii = new WeakMap();
}

function lgSetBodyOn(on){
  document.body.classList.toggle('lg-on', on);
  if(!on) document.querySelectorAll('[data-lg]').forEach(el=> el.removeAttribute('data-lg'));
}

function lgCompile(gl, low){
  const mk = (type, src)=>{
    const sh = gl.createShader(type); gl.shaderSource(sh, src); gl.compileShader(sh);
    if(!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh) || 'shader');
    return sh;
  };
  const prog = gl.createProgram();
  gl.attachShader(prog, mk(gl.VERTEX_SHADER, LG_VS));
  gl.attachShader(prog, mk(gl.FRAGMENT_SHADER, lgFragment(low)));
  gl.linkProgram(prog);
  if(!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link');
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
  const pos = gl.getAttribLocation(prog, 'position');
  gl.enableVertexAttribArray(pos);
  gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
  const loc = n => gl.getUniformLocation(prog, n + '[0]') || gl.getUniformLocation(prog, n);
  return { prog, U:{
    res:gl.getUniformLocation(prog,'uRes'), rects:loc('uRects'), radii:loc('uRadii'), shapes:loc('uShapes'), tints:loc('uTints'),
    count:gl.getUniformLocation(prog,'uCount'), blur:gl.getUniformLocation(prog,'uBlur'), fringe:gl.getUniformLocation(prog,'uFringe'),
    dim:gl.getUniformLocation(prog,'uDim'), tex:gl.getUniformLocation(prog,'uTex'),
  } };
}

function lgFail(why){
  LG.failed = true;
  lgStop();
  liquidSync();
  if(!LG.toldFail){ LG.toldFail = true; toast('Shader glass isn\u2019t available here, so Liquid uses the lighter version.', 'info'); }
}

function lgSize(){
  const low = !!state.settings.liquidLowPower;
  /* A fixed element spans the viewport MINUS the page scrollbar; innerWidth includes it.
     Sizing the canvas by innerWidth stretched it sideways and pushed the glass further
     off its card the closer it was to the right edge. */
  LG.cssW = document.documentElement.clientWidth || window.innerWidth;
  LG.cssH = document.documentElement.clientHeight || window.innerHeight;
  LG.dpr = low ? Math.min(window.devicePixelRatio || 1, 1) * 0.75 : Math.min(window.devicePixelRatio || 1, 2);
  LG.canvas.width = Math.max(2, Math.round(LG.cssW * LG.dpr));
  LG.canvas.height = Math.max(2, Math.round(LG.cssH * LG.dpr));
  LG.canvas.style.width = LG.cssW + 'px'; LG.canvas.style.height = LG.cssH + 'px';
}

function lgDrawCover(src, sw, sh){
  const b = LG.buf, c = LG.bctx;
  if(b.width !== LG.canvas.width || b.height !== LG.canvas.height){ b.width = LG.canvas.width; b.height = LG.canvas.height; }
  const k = Math.max(b.width / sw, b.height / sh);
  const w = sw * k, h = sh * k;
  const blurPx = (state.settings.wallpaperBlur || 0) * LG.dpr;
  c.save();
  if(blurPx > 0 && LG.kind !== 'video'){
    c.filter = `blur(${blurPx}px)`;
    const grow = 1.06;   /* hide the soft edge, like the CSS version does */
    c.drawImage(src, (b.width - w*grow)/2, (b.height - h*grow)/2, w*grow, h*grow);
  }else{
    c.drawImage(src, (b.width - w)/2, (b.height - h)/2, w, h);
  }
  c.restore();
}
function lgDrawGradient(preset){
  const b = LG.buf, c = LG.bctx;
  if(b.width !== LG.canvas.width || b.height !== LG.canvas.height){ b.width = LG.canvas.width; b.height = LG.canvas.height; }
  const W = b.width, H = b.height;
  const css = preset.css;
  const lin = css.match(/linear-gradient\((\d+)deg,\s*(#[0-9a-f]{6}),\s*(#[0-9a-f]{6})\)/i);
  if(lin){
    const ang = (Number(lin[1]) % 360) * Math.PI / 180, dx = Math.sin(ang), dy = -Math.cos(ang);
    const half = (Math.abs(W*dx) + Math.abs(H*dy)) / 2;
    const g = c.createLinearGradient(W/2 - dx*half, H/2 - dy*half, W/2 + dx*half, H/2 + dy*half);
    g.addColorStop(0, lin[2]); g.addColorStop(1, lin[3]);
    c.fillStyle = g; c.fillRect(0, 0, W, H);
  }else{ c.fillStyle = '#0a0c12'; c.fillRect(0, 0, W, H); }
  const rads = [...css.matchAll(/radial-gradient\(circle at (\d+)% (\d+)%,\s*(#[0-9a-f]{6}) 0%,\s*transparent (\d+)%\)/gi)].reverse();
  rads.forEach(m=>{
    const x = W * Number(m[1]) / 100, y = H * Number(m[2]) / 100;
    const far = Math.hypot(Math.max(x, W-x), Math.max(y, H-y)) * Number(m[4]) / 100;
    const g = c.createRadialGradient(x, y, 0, x, y, far);
    const n = NX.color.hexToRgb(m[3]);
    g.addColorStop(0, m[3]); g.addColorStop(1, `rgba(${n[0]},${n[1]},${n[2]},0)`);
    c.fillStyle = g; c.fillRect(0, 0, W, H);
  });
}
function lgUpload(){
  const gl = LG.gl; if(!gl) return;
  gl.bindTexture(gl.TEXTURE_2D, LG.tex);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, LG.buf);
}
function lgBuildTexture(){
  if(!LG.gl) return false;
  try{
    const w = state.settings.wallpaper || {};
    if(LG.kind === 'image' && LG.img){ lgDrawCover(LG.img, LG.img.naturalWidth, LG.img.naturalHeight); }
    else if(LG.kind === 'video' && LG.video && LG.video.videoWidth){ lgDrawCover(LG.video, LG.video.videoWidth, LG.video.videoHeight); }
    else if(LG.kind === 'gradient'){ lgDrawGradient(WALLPAPER_PRESETS.find(p=>p.id===w.value)); }
    else if(LG.kind === 'color'){ const c = LG.bctx; LG.buf.width = LG.canvas.width; LG.buf.height = LG.canvas.height; c.fillStyle = w.value || '#12141c'; c.fillRect(0,0,LG.buf.width,LG.buf.height); }
    else return false;
    lgUpload();
    return true;
  }catch(e){ return false; }     /* tainted (cross-origin) source */
}

/* load whatever the current wallpaper is into the texture */
async function lgLoadSource(){
  const token = ++LG.srcToken;
  const w = state.settings.wallpaper || {};
  const kind = lgKind(w);
  LG.ready = false; LG.kind = kind; LG.img = null; LG.video = null;
  if(!kind || !LG.active){ liquidSync(); return; }
  try{
    if(kind === 'image'){
      let url = null, revoke = null;
      if(w.type === 'builtin'){ url = (BUILTIN_WALLPAPERS.find(b=>b.id===w.value) || {}).file; }
      else if(w.type === 'library'){ const blob = await libBlob(w.value); if(blob){ url = revoke = URL.createObjectURL(blob); } }
      else url = w.value;
      if(!url) throw new Error('nosrc');
      const img = await loadImageEl(url, w.type === 'image' && !String(url).startsWith('data:'));
      if(revoke) URL.revokeObjectURL(revoke);
      if(token !== LG.srcToken) return;
      LG.img = img;
    }else if(kind === 'video'){
      const t0 = performance.now();
      while(!(wallpaperVideoEl && wallpaperVideoEl.readyState >= 2 && wallpaperVideoEl.videoWidth)){
        if(token !== LG.srcToken) return;
        if(performance.now() - t0 > 12000) throw new Error('video');
        await new Promise(r=>setTimeout(r, 120));
      }
      LG.video = wallpaperVideoEl;
    }
    if(token !== LG.srcToken) return;
    lgSize();
    LG.ready = lgBuildTexture();
    if(!LG.ready) throw new Error('tex');
    lgReadStyle();
    lgRender(false);       /* paint once before the cards go transparent — no flash */
    liquidSync();
    lgKick(900);
  }catch(e){
    if(token !== LG.srcToken) return;
    LG.ready = false;
    liquidSync();      /* falls back to the SVG-filter version for this wallpaper */
  }
}

function lgKick(ms){
  LG.dirtyUntil = Math.max(LG.dirtyUntil, performance.now() + (ms || 400));
  if(LG.active && LG.ready && !LG.raf) LG.raf = requestAnimationFrame(lgLoop);
}

function lgLoop(now){
  LG.raf = 0;
  if(!LG.active || !LG.ready) return;
  const playing = !!(LG.video && !LG.video.paused && !LG.video.ended && !document.hidden);
  const busy = now < LG.dirtyUntil || playing;
  if(!busy) return;
  lgRender(playing);
  LG.raf = requestAnimationFrame(lgLoop);
}

function lgRender(playing){
  const gl = LG.gl, cfg = LG.cfg; if(!gl || !cfg) return;
  const n0 = LG_MAXC, rects = new Float32Array(n0*4), radii = new Float32Array(n0), shapes = new Float32Array(n0*2), tints = new Float32Array(n0*4);
  const modal = document.body.classList.contains('modal-open') || !!document.querySelector('.modal-backdrop');
  const vw = LG.cssW, vh = LG.cssH;
  let n = 0, sig = '';
  const els = modal ? [] : document.querySelectorAll(LG_SEL);
  const all = document.querySelectorAll(LG_SEL);
  all.forEach(el=>{ if(modal && el.dataset.lg !== 'css') el.dataset.lg = 'css'; });
  els.forEach(el=>{
    /* A card being dragged moves every frame and tilts — it uses plain frosted glass until it is
       dropped, then returns to Liquid. (Everything that stays put keeps the shader.) */
    if(el.classList.contains('drag-ghost')){ if(el.dataset.lg !== 'css') el.dataset.lg = 'css'; return; }
    const r = el.getBoundingClientRect();
    const vis = r.width >= 8 && r.height >= 8 && r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw;
    if(!vis){ if(el.dataset.lg !== 'css') el.dataset.lg = 'css'; return; }
    if(n >= LG_MAXC){ if(el.dataset.lg !== 'css') el.dataset.lg = 'css'; return; }
    if(el.dataset.lg !== 'gl') el.dataset.lg = 'gl';
    let rad = LG.radii.get(el);
    if(rad == null){ rad = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0; LG.radii.set(el, rad); }
    const d = LG.dpr;
    rects[n*4]   = (r.left + r.width / 2) * d;
    rects[n*4+1] = (vh - (r.top + r.height / 2)) * d;
    rects[n*4+2] = r.width / 2 * d;
    rects[n*4+3] = r.height / 2 * d;
    radii[n] = Math.min(rad, r.width / 2, r.height / 2) * d;
    const minSide = Math.min(r.width, r.height);
    let bev = Math.max(36, Math.min(110, 0.22 * minSide)) * cfg.bevel;
    bev = Math.min(bev, minSide * 0.3);                    /* always keep a flat core */
    const str = bev * 0.75 * cfg.bend * (state.settings.liquidLowPower ? .8 : 1);
    shapes[n*2] = bev * d; shapes[n*2+1] = str * d;
    const cs = getComputedStyle(el);
    const tr = (cs.getPropertyValue('--glass-tint-rgb') || '').trim();
    const boost = parseFloat(cs.getPropertyValue('--glass-tint-boost')) || 1;
    const rgb = tr ? tr.split(',').map(x=>Number(x)/255) : [1,1,1];
    tints[n*4] = rgb[0]; tints[n*4+1] = rgb[1]; tints[n*4+2] = rgb[2];
    tints[n*4+3] = Math.min(.97, cfg.baseA * cfg.op * boost);
    sig += `${rects[n*4]|0},${rects[n*4+1]|0},${rects[n*4+2]|0},${rects[n*4+3]|0},${tints[n*4+3].toFixed(3)};`;
    n++;
  });
  sig += `|${LG.canvas.width}|${cfg.blur}|${cfg.bevel}|${cfg.bend}|${cfg.fringe}`;
  if(!playing && sig === LG.lastSig) return;
  LG.lastSig = sig;
  if(playing && LG.kind === 'video'){
    try{ lgDrawCover(LG.video, LG.video.videoWidth, LG.video.videoHeight); lgUpload(); }catch(e){ lgFail('video'); return; }
  }
  const U = LG.U;
  gl.viewport(0, 0, LG.canvas.width, LG.canvas.height);
  gl.uniform2f(U.res, LG.canvas.width, LG.canvas.height);
  gl.uniform4fv(U.rects, rects); gl.uniform1fv(U.radii, radii);
  gl.uniform2fv(U.shapes, shapes); gl.uniform4fv(U.tints, tints);
  gl.uniform1i(U.count, n);
  gl.uniform1f(U.blur, cfg.blur * LG.dpr); gl.uniform1f(U.fringe, cfg.fringe);
  gl.uniform4f(U.dim, cfg.dim[0], cfg.dim[1], cfg.dim[2], cfg.dim[3]);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, LG.tex); gl.uniform1i(U.tex, 0);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}

function lgStart(){
  const low = !!state.settings.liquidLowPower;
  if(LG.active && LG.low === low) return;
  if(LG.active) lgStop(true);
  const canvas = document.getElementById('lgCanvas');
  if(!canvas || LG.failed) return;
  let gl = null;
  /* no powerPreference: asking for the low-power GPU on a machine with a discrete card put the
     glass on the integrated GPU and made every frame cross between the two — very laggy */
  try{ gl = canvas.getContext('webgl', { antialias:false, alpha:false }); }catch(e){}
  if(!gl){ LG.failed = true; LG.active = false; return; }
  try{
    const c = lgCompile(gl, low);
    LG.prog = c.prog; LG.U = c.U;
  }catch(e){ LG.failed = true; return; }
  LG.canvas = canvas; LG.gl = gl; LG.low = low; LG.active = true; LG.ready = false;
  LG.tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, LG.tex);
  [[gl.TEXTURE_MIN_FILTER, gl.LINEAR],[gl.TEXTURE_MAG_FILTER, gl.LINEAR],[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([k,v])=> gl.texParameteri(gl.TEXTURE_2D, k, v));
  LG.buf = document.createElement('canvas'); LG.bctx = LG.buf.getContext('2d');
  lgSize(); lgReadStyle();
  const on = (t, fn, opts, tgt)=>{ (tgt || window).addEventListener(t, fn, opts); LG.listeners.push([tgt || window, t, fn, opts]); };
  on('scroll', ()=> lgKick(260), { capture:true, passive:true }, document);
  on('resize', ()=>{ lgSize(); lgBuildTexture(); LG.lastSig = ''; lgKick(500); });
  /* the scrollbar appearing/disappearing changes the width without a window resize */
  LG.ro = new ResizeObserver(()=>{
    const w = document.documentElement.clientWidth;
    if(w !== LG.cssW){ lgSize(); lgBuildTexture(); LG.lastSig = ''; lgKick(500); }
  });
  LG.ro.observe(document.documentElement);
  on('wheel', lgWheel, { passive:false });
  ['animationstart','animationend','transitionrun','transitionend'].forEach(t=> on(t, ()=> lgKick(700), true, document));
  on('pointermove', ()=>{ if(document.body.classList.contains('is-dragging')) lgKick(120); }, { passive:true });
  on('visibilitychange', ()=>{ if(!document.hidden) lgKick(500); }, undefined, document);
  on('webglcontextlost', (e)=>{ e.preventDefault(); lgFail('lost'); }, false, canvas);
  LG.mo = new MutationObserver(()=> lgKick(350));
  LG.mo.observe(document.getElementById('app') || document.body, { childList:true, subtree:true, attributes:true, attributeFilter:['class','style','hidden'] });
  lgLoadSource();
}
function lgStop(keepFlag){
  if(!LG.active && !LG.gl) { lgSetBodyOn(false); return; }
  LG.active = false; LG.ready = false; LG.srcToken++;
  if(LG.raf){ cancelAnimationFrame(LG.raf); LG.raf = 0; }
  LG.listeners.forEach(([t, ty, fn, o])=> t.removeEventListener(ty, fn, o));
  LG.listeners = [];
  if(LG.mo){ LG.mo.disconnect(); LG.mo = null; }
  if(LG.ro){ LG.ro.disconnect(); LG.ro = null; }
  lgWheelStop();
  try{ const ext = LG.gl && LG.gl.getExtension('WEBGL_lose_context'); if(ext) ext.loseContext(); }catch(e){}
  LG.gl = null; LG.tex = null; LG.img = null; LG.video = null; LG.lastSig = '';
  if(LG.canvas){ LG.canvas.width = 1; LG.canvas.height = 1; }
  lgSetBodyOn(false);
  if(LG.canvas){
    /* a lost context can't be re-used — swap in a fresh canvas for next time */
    const fresh = LG.canvas.cloneNode(false);
    LG.canvas.replaceWith(fresh); LG.canvas = fresh;
  }
}
/* While the shader is on, mouse-wheel scrolling is driven from the main thread so the page and
   the canvas change in the very same frame. (Compositor scrolling moves the cards first and the
   canvas catches up a frame later, which looks like the glass sliding off its card.) Anything
   scrollable inside the page — dialogs, lists, menus — still scrolls natively. */
const LGW = { raf:0, cur:0, target:0, last:0 };
function lgWheel(e){
  if(!LG.active || !LG.ready || e.ctrlKey || e.shiftKey || e.defaultPrevented || !e.deltaY) return;
  if(document.querySelector('.modal-backdrop,.nx-pop,.ctx-menu,.menu-pop')) return;
  for(let el = e.target; el && el !== document.body && el !== document.documentElement; el = el.parentElement){
    const cs = getComputedStyle(el);
    if(/(auto|scroll)/.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 1){
      const up = e.deltaY < 0;
      if((up && el.scrollTop > 0) || (!up && el.scrollTop + el.clientHeight < el.scrollHeight - 1)) return;
    }
  }
  const sc = document.scrollingElement || document.documentElement;
  const max = sc.scrollHeight - window.innerHeight;
  if(max <= 0) return;
  e.preventDefault();
  if(!LGW.raf){ LGW.cur = sc.scrollTop; LGW.target = LGW.cur; LGW.last = performance.now(); }
  const dy = e.deltaMode === 1 ? e.deltaY * 40 : (e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY);
  LGW.target = clamp(LGW.target + dy, 0, max);
  if(!LGW.raf) LGW.raf = requestAnimationFrame(lgWheelStep);
}
function lgWheelStep(now){
  const sc = document.scrollingElement || document.documentElement;
  const dt = Math.min(48, now - LGW.last); LGW.last = now;
  const k = 1 - Math.pow(1 - 0.22, dt / 16.67);
  LGW.cur += (LGW.target - LGW.cur) * k;
  if(Math.abs(LGW.target - LGW.cur) < .5) LGW.cur = LGW.target;
  sc.scrollTo({ top:LGW.cur, behavior:'instant' });
  if(LG.active && LG.ready) lgRender(false);
  LGW.raf = (LGW.cur !== LGW.target) ? requestAnimationFrame(lgWheelStep) : 0;
}
function lgWheelStop(){ if(LGW.raf){ cancelAnimationFrame(LGW.raf); LGW.raf = 0; } }
function lgSourceChanged(){ if(LG.active) lgLoadSource(); }
function lgStyleChanged(){ if(!LG.active) return; lgReadStyle(); LG.lastSig = ''; if(LG.ready){ lgBuildTexture(); lgKick(500); } }

/* One place decides which Liquid engine is showing. */
function liquidSync(){
  const s = state.settings;
  const liquid = s.glassStyle === 'liquid';
  const wantShader = liquid && s.liquidShader !== false && !LG.failed && lgKind(s.wallpaper) !== null;
  if(wantShader){
    lgStart();
    if(LG.active && LG.ready){ lgSetBodyOn(true); lgKick(500); }
    else lgSetBodyOn(false);                 /* until the texture is ready, plain glass shows */
  }else{
    if(LG.active || LG.gl) lgStop();
    lgSetBodyOn(false);                      /* Liquid without the shader = the simple, GPU-cheap glass */
  }
}

function applyGlass(){
  const s = state.settings;
    const b = document.body;
  const style = GLASS_STYLES.some(g=>g.id===s.glassStyle) ? s.glassStyle : 'frost';
  if(b.dataset.glass !== style) b.dataset.glass = style;
  liquidSync();
  lgStyleChanged();
  setVar('--glass-sat', Math.round((s.glassSat ?? 1) * 100) + '%');
  setVar('--glass-border-mult', s.glassBorder ?? 1);
  setVar('--glass-sheen', s.glassSheen ?? 1);
  const tg = s.glassTintTargets || {};
  b.classList.toggle('tint-off-groups', tg.groups === false);
  b.classList.toggle('tint-off-bar', tg.bar === false);
  b.classList.toggle('tint-off-menus', tg.menus === false);
  let tint = s.glassTint;
  if(tint === 'accent') tint = s.accent;
  const hex = NX.color.normHex(tint);
  refreshPaneTints();
  if(!hex){
    b.classList.remove('has-tint');
    ['--glass-tint-rgb','--glass-tint-boost','--glass-video-t','--glass-video-strong-t','--glass-solid-t','--glass-solid-strong-t'].forEach(clearVar);
    return;
  }
  const vars = glassTintVars(hex, clamp(s.glassTintStrength ?? .5, 0, 1), s.theme === 'light', false);
  Object.entries(vars).forEach(([k, v])=> setVar(k, v));
  b.classList.add('has-tint');
}

/* ================================================================
   APPLY SETTINGS
================================================================= */
function applyTheme(){
  document.body.setAttribute('data-theme', state.settings.theme);
  applyCustomization();
  const btn = document.getElementById('btnTheme');
  if(btn) btn.classList.toggle('active', state.settings.theme==='light');
  applyGlass();
}
function applyPrivacy(){
  document.body.classList.toggle('privacy-mode', !!state.settings.privacy);
}
/* Style writes are cached (an identical value is never re-written, which would
   still invalidate styles) and settings changes are coalesced to one pass per
   frame — dragging a slider used to run the whole routine for every input event. */
const varCache = new Map();
function setVar(name, val){
  const v = String(val);
  if(varCache.get(name) === v) return;
  varCache.set(name, v);
  document.documentElement.style.setProperty(name, v);
}
function clearVar(name){
  if(!varCache.has(name)) return;
  varCache.delete(name);
  document.documentElement.style.removeProperty(name);
}
let contrastArmed = false;
let applyRaf = 0, lastClockSig = '', lastBrandName = null;
function applyCustomization(){
  if(applyRaf) return;
  applyRaf = requestAnimationFrame(()=>{ applyRaf = 0; applyCustomizationNow(); });
}
function applyCustomizationNow(){
  if(applyRaf){ cancelAnimationFrame(applyRaf); applyRaf = 0; }
  const s = state.settings;
  const setOrClear = (name, val)=>{ if(val) setVar(name, val); else clearVar(name); };
  setVar('--accent', s.accent || '#E7E9EE');
  setVar('--accent-warm', s.accentWarm || '#84899A');
  setVar('--glass-blur', (s.glassBlur ?? 22)+'px');
  setVar('--glass-alpha-mult', s.glassAlphaMult ?? 1);
  setVar('--radius-lg', (s.radiusLg ?? 22)+'px');
  setVar('--shadow-mult', s.shadowMult ?? 1);
  setVar('--wallpaper-dim-mult', s.wallpaperDimMult ?? 1);
  setVar('--wallpaper-blur', (s.wallpaperBlur ?? 0)+'px');
  setVar('--ui-scale', s.fontScale ?? 1);
  setVar('--content-max', (s.contentMax ?? 1360)+'px');
  setVar('--page-gutter', (s.pageGutter ?? 64)+'px');
  setVar('--page-gutter-user', (s.pageGutter ?? 64)+'px');
  setVar('--grid-gap', (s.gridGap ?? 20)+'px');
  setVar('--dur', (0.42 / clamp(s.animSpeed ?? 1, 0.25, 3)).toFixed(3)+'s');
  const pair = FONT_PAIRS.find(p=>p.id===s.fontPair) || FONT_PAIRS[0];
  ensureFonts(pair.fams);
  setVar('--font-display', pair.display);
  setVar('--font-body', pair.body);
  /* bookmark / group text */
  setOrClear('--tile-text', NX.color.normHex(s.tileTextColor));
  setOrClear('--group-text', NX.color.normHex(s.groupTextColor));
  const tf = textFontCss(s.tileFont);
  if(tf){ ensureFonts([s.tileFont]); setVar('--tile-font', tf); } else clearVar('--tile-font');
  const gf = textFontCss(s.groupFont);
  if(gf){ ensureFonts([s.groupFont]); setVar('--group-font', gf); } else clearVar('--group-font');
  setVar('--lq-edge', s.liquidEdge ?? .4);
  setVar('--tile-size', s.tileTextSize ?? 1);
  setVar('--tile-weight', s.tileTextWeight ?? 600);
  setVar('--tts', ((s.textShadow ?? 1) * (s.theme === 'light' ? .3 : 1)).toFixed(3));   /* a white halo behind dark text just smudges it */
  const ink = s.pageInk || '';
  if((document.body.dataset.ink || '') !== ink){ if(ink) document.body.dataset.ink = ink; else delete document.body.dataset.ink; }
  /* clock */
  const cf = clockFontCss(s.clockFont);
  if(cf){ ensureFonts([s.clockFont]); setVar('--clock-font', cf); } else clearVar('--clock-font');
  setVar('--clock-size', s.clockSize ?? 1);
  setVar('--clock-weight', s.clockWeight ?? 600);
  setOrClear('--clock-color', NX.color.normHex(s.clockColor));
  const b = document.body;
  const flag = (cls, on)=>{ if(b.classList.contains(cls) !== on) b.classList.toggle(cls, on); };
  flag('reduce-motion', !!s.reduceMotion);
  flag('compact', !!s.compactMode);
  flag('always-controls', !!s.alwaysShowControls);
  flag('hide-favicons', !s.showFavicons);
  flag('hide-urls', !s.showUrls);
  flag('hide-group-icons', !s.showGroupIcons);
  flag('hide-counts', !s.showCounts);
  flag('hide-search', !s.showSearch);
  flag('hide-chips', !s.showChips);
  flag('hide-web-search', !s.showWebSearch);
  flag('hide-clock', !s.showClock);
  flag('hide-brand-name', !!s.hideBrandName);
  flag('top-search-bm', s.topSearchMode === 'bookmarks');
  applyTopSearchMode(false);
  flag('clock-above', s.clockPos === 'above');
  const hero = document.getElementById('heroClock');
  if(hero) hero.classList.toggle('left', s.clockAlign === 'left');
  applyGlass();
  updateWallpaperBlurClass();
  syncWallpaperPlayback();
  scheduleChromeInk();
  if(contrastArmed) scheduleContrastCheck();
  if(s.brandName !== lastBrandName){ lastBrandName = s.brandName; applyBrandName(); }
  const clockSig = [s.showClock, s.clockPos, s.clockSeconds, s.clock24h, s.clockDate, s.clockGreeting, s.greetingName].join('|');
  if(clockSig !== lastClockSig){ lastClockSig = clockSig; renderClock(); restartClockTick(); }
}

/* ================================================================
   CLOCK
================================================================= */
function greetingFor(h){
  if(h < 5) return 'Good night';
  if(h < 12) return 'Good morning';
  if(h < 18) return 'Good afternoon';
  return 'Good evening';
}
function renderClock(){
  const s = state.settings;
  if(!s.showClock) return;
  const d = new Date();
  const h24 = d.getHours();
  const use24 = !!s.clock24h;
  const h = use24 ? String(h24).padStart(2,'0') : (h24 % 12 || 12);
  const m = String(d.getMinutes()).padStart(2,'0');
  const sec = s.clockSeconds ? ':' + String(d.getSeconds()).padStart(2,'0') : '';
  const suffix = use24 ? '' : (h24 < 12 ? ' AM' : ' PM');
  const time = `${h}:${m}${sec}${suffix}`;
  const fmt = DATE_FORMATS.find(f=>f.id===s.clockDate) || DATE_FORMATS[0];
  const date = fmt.opts ? d.toLocaleDateString(undefined, fmt.opts) : '';
  const name = (s.greetingName||'').trim();
  const set = (id, txt)=>{ const el = document.getElementById(id); if(el && el.textContent !== txt) el.textContent = txt; };
  /* top bar clock (default) */
  set('clockTime', time);
  const sub = [name, date].filter(Boolean).join(' \u00b7 ');
  set('clockSub', sub);
  /* big clock above the board */
  set('heroTime', time);
  set('heroGreet', s.clockGreeting === false ? '' : greetingFor(h24) + (name ? ', ' + name : ''));
  set('heroDate', date);
}
let clockTimer = 0;
function restartClockTick(){
  clearTimeout(clockTimer);
  const every = state.settings.clockSeconds ? 1000 : 60000;
  const ms = every - (Date.now() % every) + 30;
  clockTimer = setTimeout(()=>{ renderClock(); restartClockTick(); }, ms);
}
function scheduleClockTick(){ restartClockTick(); }

/* ================================================================
   SETTINGS MODAL
================================================================= */
function toggleRow(id, label, desc, on){
  return `<div class="settings-row">
    <div class="label-block"><strong>${label}</strong><span>${desc}</span></div>
    <button class="toggle ${on?'on':''}" id="${id}" aria-label="${label}" role="switch" aria-checked="${on?'true':'false'}"></button>
  </div>`;
}
function pctOf(min, max, v){ return clamp((Number(v)-Number(min))/(Number(max)-Number(min)),0,1)*100; }
function sliderRow(id, label, desc, min, max, step, value, valText){
  return `<div class="settings-row block">
    <div class="label-block" style="margin-bottom:8px;"><strong>${label}</strong><span>${desc}</span></div>
    <div class="slider-row"><input type="range" class="slider" id="${id}" min="${min}" max="${max}" step="${step}" value="${value}" style="--pct:${pctOf(min,max,value).toFixed(1)}%"><span class="slider-val" id="${id}Val">${valText}</span></div>
  </div>`;
}
function selectRow(id, label, desc, optionsHtml){
  return `<div class="settings-row block">
    <div class="label-block" style="margin-bottom:8px;"><strong>${label}</strong><span>${desc}</span></div>
    <select id="${id}">${optionsHtml}</select>
  </div>`;
}
function colorRow(id, label, desc){
  return `<div class="settings-row">
    <div class="label-block"><strong>${label}</strong><span>${desc}</span></div>
    <div class="row-controls"><button type="button" id="${id}"></button></div>
  </div>`;
}
function fontChoiceOpts(cur){
  return `<option value="auto" ${(!cur||cur==='auto')?'selected':''}>Same as interface</option>` +
    TEXT_FONTS.map(f=>`<option value="${f.id}" data-font="${escapeHtml(f.css)}" ${cur===f.id?'selected':''}>${f.label}</option>`).join('');
}
function optHtml(list, cur, withFont){
  const groups = [];
  list.forEach(o=>{
    const g = o.group || '';
    let bucket = groups.find(x=>x.g===g);
    if(!bucket){ bucket = {g, items:[]}; groups.push(bucket); }
    bucket.items.push(o);
  });
  const one = o=>`<option value="${o.id}" ${o.id===cur?'selected':''}${withFont?` data-font="${escapeHtml(o.display||o.css||'')}"`:''}${withFont&&o.parts?` data-parts="${escapeHtml(JSON.stringify(o.parts))}"`:''}${o.sub?` data-sub="${escapeHtml(o.sub)}"`:''}>${escapeHtml(o.label)}</option>`;
  return groups.length===1 && !groups[0].g ? groups[0].items.map(one).join('') : groups.map(g=>g.g ? `<optgroup label="${escapeHtml(g.g)}">${g.items.map(one).join('')}</optgroup>` : g.items.map(one).join('')).join('');
}

const SET_ICONS = {
  look:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor" stroke="none" opacity=".55"/></svg>',
  glass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="14" height="14" rx="3.5"/><path d="M8 3h10a3 3 0 0 1 3 3v10" opacity=".6"/><path d="M7 15l3-4" opacity=".7"/></svg>',
  text:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7V5h14v2"/><path d="M12 5v14"/><path d="M9 19h6"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
};

function openSettingsModal(tab){
  const s = state.settings;
  if(typeof tab === 'string') ui.settingsTab = tab;
  const active = ui.settingsTab || 'appearance';

  const accentSwatches = ACCENT_PRESETS.map(c=>`<button class="color-opt ${s.accent===c?'sel':''}" data-accent="${c}" style="background:${c};--swatch:${c}"></button>`).join('');
  const warmSwatches = WARM_PRESETS.map(c=>`<button class="color-opt ${s.accentWarm===c?'sel':''}" data-accent-warm="${c}" style="background:${c};--swatch:${c}"></button>`).join('');
  const themePresetOpts = THEME_PRESETS.map(t=>`<button type="button" class="theme-preset-opt ${s.themeId===t.id?'sel':''}" data-theme-preset="${t.id}"><span class="theme-preset-swatch" style="background:linear-gradient(135deg,${t.accent},${t.accentWarm})"></span><span>${t.label}</span></button>`).join('');
  const glassStyleCards = GLASS_STYLES.map(p=>`<button type="button" class="opt-card ${(s.glassStyle||'frost')===p.id?'sel':''}" data-glass-style="${p.id}"><span class="gs-prev" data-gs="${p.id}"><i class="gs-bg"></i><i class="gs-chip"></i></span><strong>${p.label}</strong>${p.id==='liquid'?'<span class="oc-badge">Heavy</span>':''}<span class="oc-sub">${p.sub}</span></button>`).join('');
  const lqOnly = (html)=> html.replace('class="settings-row', 'class="settings-row lq-only');
  const tgt = s.glassTintTargets || {};
  const tintSel = s.glassTint || null;
  const tintOpts = TINT_PRESETS.map(t=>{
    const sel = (t.id||null) === tintSel;
    const swClass = t.id===null ? 'none' : (t.id==='accent' ? 'acc' : '');
    return `<button type="button" class="tint-opt ${sel?'sel':''}" data-tint="${t.id||''}"><span class="tint-sw ${swClass}" style="--tc:${t.hex||'transparent'}"></span><span>${t.label}</span></button>`;
  }).join('');
  const colOpts = ['auto','1','2','3','4','5'].map(c=>`<option value="${c}" ${String(s.columns)===c?'selected':''}>${c==='auto'?'Auto (fit width)':c+' column'+(c==='1'?'':'s')}</option>`).join('');
  const searchEngineOpts = SEARCH_ENGINES.map(e=>`<option value="${e.id}" ${s.searchEngine===e.id?'selected':''}>${e.label}</option>`).join('');
  const weightOpts = [[500,'Medium'],[600,'Semibold'],[700,'Bold'],[800,'Extra bold']].map(([v,l])=>`<option value="${v}" ${Number(s.tileTextWeight)===v?'selected':''}>${l}</option>`).join('');
  const clockWeightOpts = [[400,'Regular'],[500,'Medium'],[600,'Semibold'],[700,'Bold']].map(([v,l])=>`<option value="${v}" ${Number(s.clockWeight)===v?'selected':''}>${l}</option>`).join('');
  const clockFontOpts = `<option value="auto" ${s.clockFont==='auto'?'selected':''}>Match headings</option>` + CLOCK_FONTS.map(f=>`<option value="${f.id}" data-font="${escapeHtml(f.css)}" ${s.clockFont===f.id?'selected':''}>${f.label}</option>`).join('');
  const dateOpts = DATE_FORMATS.map(f=>`<option value="${f.id}" data-sub="${f.sub}" ${s.clockDate===f.id?'selected':''}>${f.label}</option>`).join('');
  const clockPosOpts = [['bar','In the top bar'],['above','Big, above the board']].map(([v,l])=>`<option value="${v}" ${s.clockPos===v?'selected':''}>${l}</option>`).join('');
  const clockAlignOpts = [['center','Centered'],['left','Left']].map(([v,l])=>`<option value="${v}" ${s.clockAlign===v?'selected':''}>${l}</option>`).join('');

  const navItem = (id, icon, label)=>`<button class="snav ${active===id?'active':''}" data-tab="${id}" role="tab" aria-selected="${active===id}">${icon}<span>${label}</span></button>`;
  const panel = (id, title, sub, inner)=>`<section class="settings-panel ${active===id?'active':''}" data-panel="${id}" role="tabpanel"><h3 class="panel-title">${title}</h3><p class="panel-sub">${sub}</p>${inner}</section>`;

  const body = `
    <div class="modal-head">
      <h2>Settings</h2>
      <div class="settings-search" id="settingsSearchWrap">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <input type="search" id="settingsSearch" placeholder="Search settings\u2026" autocomplete="off" spellcheck="false" aria-label="Search settings">
        <button type="button" class="ss-clear" id="settingsSearchClear" aria-label="Clear search">${ICONS.close}</button>
      </div>
      <button class="modal-close" data-close>${ICONS.close}</button>
    </div>
    <div class="settings-shell" id="settingsShell">
      <nav class="settings-nav" role="tablist" aria-label="Settings categories">
        ${navItem('appearance', SET_ICONS.look, 'Appearance')}
        ${navItem('glass', SET_ICONS.glass, 'Glass')}
        ${navItem('text', SET_ICONS.text, 'Text &amp; fonts')}
        ${navItem('clock', SET_ICONS.clock, 'Clock &amp; header')}
        ${navItem('layout', ICONS.layout, 'Layout &amp; links')}
        ${navItem('wallpaper', ICONS.image, 'Wallpaper')}
        <div class="snav-sep"></div>
        ${navItem('data', ICONS.download, 'Data &amp; privacy')}
        <div class="snav-credit">
          <span class="sc-by">Made by <a href="https://opnaif.vercel.app" target="_blank" rel="noopener noreferrer">NAiF</a></span>
          <hr>
          <span class="sc-ver">Nitrox \u00b7 v${APP_VERSION}
            <a class="sc-visit" href="https://nitroxext.lovable.app" target="_blank" rel="noopener noreferrer" title="Visit website" aria-label="Visit the Nitrox website"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg></a>
          </span>
        </div>
      </nav>
      <div class="settings-panels">
        <div class="s-empty" id="settingsEmpty">No settings match your search.</div>

        ${panel('appearance','Appearance','Theme, colors and overall feel.',`
          ${toggleRow('themeToggle','Dark theme','Light or dark glass', s.theme==='dark')}
          ${selectRow('inkSelectA','Text color','Dark or light text across your groups, header and clock \u2014 or follow the theme', [['','Theme default'],['dark','Dark text'],['light','Light text']].map(([v,l])=>`<option value="${v}" ${(s.pageInk||'')===v?'selected':''}>${l}</option>`).join(''))}
          ${toggleRow('hideBrandToggle','Hide app name','Hides the \u201cNITROX\u201d text in the top-left corner. The N logo always stays.', !!s.hideBrandName)}
          <div class="section-title">Colors</div>
          <div class="settings-row block">
            <div class="label-block" style="margin-bottom:10px;"><strong>Color theme</strong><span>Monochrome, or a curated pairing — one tap sets both colors below</span></div>
            <div class="theme-preset-grid">${themePresetOpts}</div>
          </div>
          <div class="settings-row block">
            <div class="label-block" style="margin-bottom:10px;"><strong>Accent color</strong><span>Buttons, highlights, tab dots</span></div>
            <div class="color-grid">${accentSwatches}</div>
            <div class="color-custom-wrap"><button type="button" id="accentBtn"></button><span>Any color</span></div>
          </div>
          <div class="settings-row block">
            <div class="label-block" style="margin-bottom:10px;"><strong>Secondary color</strong><span>Gradient partner for the accent</span></div>
            <div class="color-grid">${warmSwatches}</div>
            <div class="color-custom-wrap"><button type="button" id="warmBtn"></button><span>Any color</span></div>
          </div>
          <div class="section-title">Shape &amp; motion</div>
          ${sliderRow('radiusSlider','Corner roundness','Sharp to soft',6,34,1,s.radiusLg,s.radiusLg+'px')}
          ${sliderRow('scaleSlider','Interface size','Scale the whole UI up or down',0.8,1.3,0.01,s.fontScale,Math.round(s.fontScale*100)+'%')}
          ${sliderRow('animSlider','Animation speed','Faster or slower motion everywhere',0.4,2.5,0.1,s.animSpeed,s.animSpeed.toFixed(1)+'x')}
          ${toggleRow('motionToggle','Reduce motion','Turn off transitions &amp; animation', s.reduceMotion)}
        `)}

        ${panel('glass','Glass','Everything about how the frosted panels look.',`
          <div class="section-title">Style</div>
          <div class="settings-row block"><div class="opt-grid">${glassStyleCards}</div></div>
          <div class="settings-row block lq-only"><div class="lq-warn" style="margin:0;"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/></svg><span>Liquid glass is demanding and can slow down older or low-end devices. If things feel choppy, turn on Low-power mode.</span></div></div>
          ${lqOnly(toggleRow('liquidShaderToggle','Shader engine (WebGL)','Real lens bending at the edges. Needs an image, video, gradient or colour wallpaper. Off (or any other wallpaper) gives simple, fast glass.', s.liquidShader !== false))}
          ${lqOnly(toggleRow('liquidLowToggle','Low-power mode','Lower resolution, a cheaper blur and no colour fringe. Off by default.', !!s.liquidLowPower))}
          ${lqOnly(sliderRow('liquidBevelSlider','Edge width','How far the bent rim reaches in from the edge',0.4,2,0.05,s.liquidBevel ?? 1,Math.round((s.liquidBevel ?? 1)*100)+'%'))}
          ${lqOnly(sliderRow('liquidEdgeSlider','Rim highlight','How bright the thin light along the glass edge is',0,2,0.05,s.liquidEdge ?? .4,Math.round((s.liquidEdge ?? .4)*100)+'%'))}
          ${lqOnly(sliderRow('liquidBendSlider','Bend strength','How strongly the rim bends what is behind it',0,2,0.05,s.liquidBend ?? 1,Math.round((s.liquidBend ?? 1)*100)+'%'))}
          ${lqOnly(sliderRow('liquidFringeSlider','Colour fringe','A soft rainbow split along the edge',0,1.5,0.05,s.liquidFringe ?? 1,Math.round((s.liquidFringe ?? 1)*100)+'%'))}
          <div class="section-title">Tint</div>
          <div class="settings-row block">
            <div class="label-block" style="margin-bottom:12px;"><strong>Glass tint</strong><span>Colors the glass itself — try Smoke over bright wallpapers</span></div>
            <div class="tint-grid">${tintOpts}
              <div class="tint-opt" style="width:auto;"><button type="button" id="tintBtn"></button><span style="margin-top:2px;">Any color</span></div>
            </div>
          </div>
          ${sliderRow('tintStrengthSlider','Tint strength','How strongly the tint colors the glass',0,1,0.05,s.glassTintStrength ?? .5,Math.round((s.glassTintStrength ?? .5)*100)+'%')}
          <div class="section-title">Apply tint to</div>
          ${toggleRow('tintGroupsToggle','Groups','The glass cards that hold your bookmarks', tgt.groups !== false)}
          ${toggleRow('tintBarToggle','Top bar &amp; search','The header, search boxes and clock', tgt.bar !== false)}
          ${toggleRow('tintMenusToggle','Menus &amp; popups','Settings, right-click menus, dialogs and notifications', tgt.menus !== false)}
          <div class="section-title">Fine tuning</div>
          ${sliderRow('blurSlider','Blur','Backdrop frosting strength',0,40,1,s.glassBlur,s.glassBlur+'px')}
          ${sliderRow('alphaSlider','Opacity','How solid groups feel',0.3,2.2,0.05,s.glassAlphaMult,Math.round(s.glassAlphaMult*100)+'%')}
          ${sliderRow('satSlider','Color richness','Boosts the colors seen through the glass',0.5,2,0.05,s.glassSat ?? 1,Math.round((s.glassSat ?? 1)*100)+'%')}
          ${sliderRow('borderSlider','Edge brightness','The thin outline around each panel',0,1,0.05,s.glassBorder ?? 1,Math.round((s.glassBorder ?? 1)*100)+'%')}
          ${sliderRow('sheenSlider','Surface shine','The soft highlight across the top corner',0,2,0.05,s.glassSheen ?? 1,Math.round((s.glassSheen ?? 1)*100)+'%')}
          ${sliderRow('shadowSlider','Shadow depth','How much the glass lifts off the page',0,2,0.05,s.shadowMult,Math.round(s.shadowMult*100)+'%')}
        `)}

        ${panel('text','Text &amp; fonts','Typefaces, and how bookmark names look.',`
          ${selectRow('fontSelect','Typeface pairing','Headings &amp; body text', optHtml(FONT_PAIRS, s.fontPair, true))}
          <div class="font-sample"><b>Your groups look like this</b><span>Bookmark names, search and buttons use the body font.</span></div>
          <div class="section-title">Bookmark names</div>
          ${selectRow('tileFontSelect','Name typeface','A face just for bookmark names — or follow the pairing above', fontChoiceOpts(s.tileFont))}
          ${selectRow('groupFontSelect','Group title typeface','A face just for group titles — or follow the pairing above', fontChoiceOpts(s.groupFont))}
          ${colorRow('tileColorBtn','Name color','Pick any color, or follow the theme')}
          ${colorRow('groupColorBtn','Group title color','Titles at the top of each group')}
          ${sliderRow('tileSizeSlider','Name size','Make bookmark names smaller or larger',0.8,1.35,0.01,s.tileTextSize ?? 1,Math.round((s.tileTextSize ?? 1)*100)+'%')}
          ${selectRow('tileWeightSelect','Name weight','How bold the names are', weightOpts)}
          ${sliderRow('shadowTextSlider','Text shadow','A soft shadow that keeps names readable on bright wallpapers',0,2.5,0.05,s.textShadow ?? 1,Math.round((s.textShadow ?? 1)*100)+'%')}
          <div class="sample-tile"><span class="tile-favicon">N</span><span class="tile-title">Sample bookmark name</span></div>
          <div class="section-title">Readability</div>
          ${selectRow('inkSelect','Page text color','Follow the theme, or use dark or light text across your groups, header and clock', [['','Theme default'],['dark','Dark text'],['light','Light text']].map(([v,l])=>`<option value="${v}" ${(s.pageInk||'')===v?'selected':''}>${l}</option>`).join(''))}
          ${selectRow('autoContrastSelect','Readability check','Nitrox can tell you when text is hard to read on your background. It always asks before changing your page text.', [['ask','Ask me first'],['auto','Adjust automatically'],['off','Off']].map(([v,l])=>`<option value="${v}" ${(s.autoContrast||'ask')===v?'selected':''}>${l}</option>`).join(''))}
          <div class="settings-row"><div class="label-block"><strong>Check now</strong><span>See how readable your text is on the current background. Settings and menus adjust themselves automatically.</span></div><button class="btn ghost" id="checkContrastBtn">Check readability</button></div>
        `)}

        ${panel('clock','Clock &amp; header','The clock, greeting and what sits at the top of the page.',`
          ${toggleRow('clockToggle','Show clock','Time and date',s.showClock)}
          ${selectRow('clockPosSelect','Clock position','Keep it small in the top bar, or show it large above your groups', clockPosOpts)}
          ${selectRow('clockAlignSelect','Large clock alignment','Only used when the clock is above the board', clockAlignOpts)}
          <div class="section-title">Look</div>
          ${selectRow('clockFontSelect','Clock font','Pick a face just for the clock', clockFontOpts)}
          ${sliderRow('clockSizeSlider','Clock size','Scales the clock in either position',0.7,1.8,0.05,s.clockSize ?? 1,Math.round((s.clockSize ?? 1)*100)+'%')}
          ${selectRow('clockWeightSelect','Clock weight','Thin to bold', clockWeightOpts)}
          ${colorRow('clockColorBtn','Clock color','Or follow the theme')}
          <div class="section-title">Time &amp; date</div>
          ${toggleRow('clock24Toggle','24-hour clock','Use 24-hour time instead of AM/PM', s.clock24h)}
          ${toggleRow('clockSecondsToggle','Show seconds','Ticks every second',s.clockSeconds)}
          ${selectRow('clockDateSelect','Date format','Or hide the date', dateOpts)}
          ${toggleRow('clockGreetToggle','Greeting','\u201cGood evening\u201d above the big clock', s.clockGreeting !== false)}
          <div class="settings-row block">
            <div class="label-block" style="margin-bottom:8px;"><strong>Your name</strong><span>Optional — used in the greeting and next to the date</span></div>
            <input type="text" id="greetInput" placeholder="Your name" maxlength="24" value="${escapeHtml(s.greetingName||'')}" style="width:100%;padding:10px 13px;border-radius:11px;background:var(--input-bg);border:1px solid var(--glass-border);color:var(--text-primary);font-size:14px;outline:none;">
          </div>
          <div class="section-title">Top of the page</div>
          ${toggleRow('searchToggle','Bookmark search bar','Filter your saved links', s.showSearch)}
          ${toggleRow('chipsToggle','Filter chips','All / Starred / Recent', s.showChips)}
          ${toggleRow('webSearchToggle','Top search box','Show the search box in the top bar', s.showWebSearch)}
          ${toggleRow('topSearchToggle','Search bookmarks instead of the web','The top search box filters your bookmarks and groups (and replaces the separate bookmark search bar)', s.topSearchMode === 'bookmarks')}
          ${selectRow('searchEngineSelect','Search engine','Used by the web search box', searchEngineOpts)}
        `)}

        ${panel('layout','Layout &amp; links','How groups are arranged, and how links behave.',`
          ${selectRow('columnsSelect','Columns','How many group columns the page uses', colOpts)}
          ${sliderRow('widthSlider','Content width','Maximum width of the board before the side space begins',900,1920,20,s.contentMax,s.contentMax+'px')}
          ${sliderRow('gutterSlider','Side space','Empty breathing room on the left and right',8,220,4,s.pageGutter,s.pageGutter+'px')}
          ${sliderRow('gapSlider','Group spacing','Gap between groups',8,40,1,s.gridGap,s.gridGap+'px')}
          ${toggleRow('compactToggle','Compact mode','Tighter spacing, smaller tiles', s.compactMode)}
          <div class="section-title">Groups &amp; links</div>
          ${toggleRow('alwaysCtrlToggle','Always show controls','Keep every add button and action visible instead of only the one under your cursor', s.alwaysShowControls)}
          ${toggleRow('newTabToggle','Open links in a new tab','Otherwise links replace this tab', s.openInNewTab)}
          ${toggleRow('faviconToggle','Show favicons','Site icons next to each link', s.showFavicons)}
          ${toggleRow('urlToggle','Show link details','Show each bookmark\u2019s domain under its title', s.showUrls)}
          ${toggleRow('groupIconToggle','Show group icons','The tinted icon in each group header', s.showGroupIcons)}
          ${toggleRow('countToggle','Show link counts','\u201c12 links\u201d under the group title', s.showCounts)}
        `)}

        ${panel('wallpaper','Wallpaper','Pictures, videos and living backgrounds.', wallpaperSectionHtml())}

        ${panel('data','Data &amp; privacy','Backups, trash and privacy tools.',`
          ${toggleRow('privacyToggle','Blur mode','Hide titles &amp; icons until hovered (shortcut: P)', s.privacy)}
          <div class="settings-row" data-kw="blur hide private group bookmark individual unblur">
            <div class="label-block"><strong>Individually blurred</strong><span id="blurCountLabel"></span></div>
            <button class="btn ghost" id="clearBlursBtn">Unblur all</button>
          </div>
          <div class="section-title">Data</div>
          <div class="settings-row">
            <div class="label-block"><strong>Backup / export</strong><span>Everything — pages, groups, links, trash, every setting, wallpapers and wallpaper history. Optionally password-encrypted.</span></div>
            <button class="btn ghost" id="exportBtn">${ICONS.download} Export</button>
          </div>
          <div class="settings-row">
            <div class="label-block"><strong>Restore backup</strong><span>Open a .nxbackup or .json export — encrypted files ask for the password</span></div>
            <label class="btn ghost">${ICONS.upload} Import<input type="file" accept=".nxbackup,application/json,.json,text/plain" class="file-hidden" id="importJsonInput"></label>
          </div>
          <div class="settings-row">
            <div class="label-block"><strong>Import bookmarks HTML</strong><span>From Chrome, Firefox, Safari, etc.</span></div>
            <label class="btn ghost">${ICONS.upload} Import<input type="file" accept="text/html,.html" class="file-hidden" id="importHtmlInput"></label>
          </div>
          <div class="settings-row" data-kw="welcome tutorial tour guide help intro onboarding">
            <div class="label-block"><strong>Welcome tour</strong><span>A quick walk through pages, groups, right-click menus and settings</span></div>
            <button class="btn ghost" id="replayTourBtn">Show tour</button>
          </div>
          <div class="settings-row">
            <div class="label-block"><strong>Trash</strong><span id="trashCountLabel"></span></div>
            <button class="btn ghost" id="openTrashBtn">Open trash</button>
          </div>
          <div class="danger-zone" style="margin-top:18px;">
            <h4>Reset all data</h4>
            <p class="hint">Permanently erases every page, group and bookmark on this device, and restores default appearance.</p>
            <button class="btn danger" id="resetAllBtn" style="margin-top:8px;">${ICONS.trash} Reset NITROX</button>
          </div>
        `)}
      </div>
    </div>
  `;
  const modal = openModal(body, true);
  modal.classList.add('settings-modal');
  updateTrashCountLabel(modal);

  /* ---- tabs ---- */
  const panelsEl = modal.querySelector('.settings-panels');
  const showTab = (id)=>{
    ui.settingsTab = id;
    modal.querySelectorAll('.snav').forEach(b=>{ const on = b.dataset.tab===id; b.classList.toggle('active', on); b.setAttribute('aria-selected', on); });
    modal.querySelectorAll('.settings-panel').forEach(p=> p.classList.toggle('active', p.dataset.panel===id));
    panelsEl.scrollTo({ top:0, behavior:'instant' });   /* the panel is scroll-behavior:smooth; an animated reset would fire scroll events that close a dropdown opened right after */
    NX.closeSelect(); NX.closeColorPicker();
    if(id==='text' || id==='clock') ensureAllFonts();
  };
  if(active==='text' || active==='clock') ensureAllFonts();
  modal.querySelector('.settings-nav').addEventListener('click', (e)=>{ const b = e.target.closest('.snav'); if(b) showTab(b.dataset.tab); });
  modal.querySelector('.settings-nav').addEventListener('keydown', (e)=>{
    if(e.key!=='ArrowDown' && e.key!=='ArrowUp' && e.key!=='ArrowRight' && e.key!=='ArrowLeft') return;
    const tabs = Array.from(modal.querySelectorAll('.snav'));
    const i = tabs.findIndex(t=>t.classList.contains('active'));
    const n = tabs[(i + (e.key==='ArrowDown'||e.key==='ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
    e.preventDefault(); n.focus(); showTab(n.dataset.tab);
  });

  /* ---- search across every category ---- */
  const SEARCH_KW = {
    themeToggle:'light dark mode night day', hideBrandToggle:'name title logo brand hide nitrox text wordmark', accentBtn:'accent colour highlight', warmBtn:'secondary gradient colour',
    radiusSlider:'rounded corners radius shape', scaleSlider:'zoom size scale bigger smaller', animSlider:'speed motion', motionToggle:'animation accessibility',
    blurSlider:'frost frosted backdrop', alphaSlider:'transparency transparent opacity', satSlider:'saturation vivid colour', borderSlider:'outline edge stroke',
    sheenSlider:'highlight shine gloss reflection', liquidShaderToggle:'webgl gpu refraction liquid glass engine', liquidLowToggle:'performance low end slow optimize battery lag', liquidBevelSlider:'liquid bevel rim width', liquidEdgeSlider:'edge brightness bright highlight rim glow shine border', topSearchToggle:'search web bookmarks top bar find', liquidBendSlider:'liquid refraction strength', liquidFringeSlider:'chromatic aberration rainbow', shadowSlider:'depth elevation', tintBtn:'colour glass tint', tintStrengthSlider:'tint intensity',
    fontSelect:'typeface typography font family text style', tileFontSelect:'bookmark names font typeface family', groupFontSelect:'group title heading font typeface family', tileColorBtn:'bookmark names colour text', groupColorBtn:'title heading colour', tileSizeSlider:'text size font size',
    tileWeightSelect:'bold weight thickness', shadowTextSlider:'readability contrast outline',
    clockToggle:'time hour', clockPosSelect:'time big large hero position top', clockFontSelect:'time typeface', clockSizeSlider:'time size', clockColorBtn:'time colour',
    clock24Toggle:'12 hour am pm military', clockSecondsToggle:'time', clockDateSelect:'day month year calendar', clockGreetToggle:'hello welcome good morning', greetInput:'name welcome',
    searchToggle:'find filter', webSearchToggle:'google bing duckduckgo', searchEngineSelect:'google bing duckduckgo brave',
    columnsSelect:'grid layout columns', widthSlider:'wide narrow max width', gutterSlider:'margin padding side space', gapSlider:'spacing gap', compactToggle:'dense small tight',
    newTabToggle:'open links tab window', faviconToggle:'icons site', privacyToggle:'hide blur incognito', exportBtn:'backup save download', importJsonInput:'restore backup load', openTrashBtn:'deleted restore bin recycle',
    resetAllBtn:'erase wipe factory delete everything', inkSelect:'dark light text colour contrast readable', inkSelectA:'dark light text colour contrast readable mode', autoContrastSelect:'contrast readable accessibility legible', checkContrastBtn:'contrast readable legible',
  };
  Object.entries(SEARCH_KW).forEach(([id, kw])=>{
    const el = modal.querySelector('#'+id); const row = el && el.closest('.settings-row'); if(row) row.dataset.kw = kw;
  });
  const sGroups = [];
  modal.querySelectorAll('.settings-panel').forEach(panel=>{
    const title = (panel.querySelector('.panel-title')||{}).textContent || '';
    const g = { panel, title:title.toLowerCase(), items:[] };
    let section = null, lastRow = null;
    Array.from(panel.children).forEach(el=>{
      if(el.matches('.panel-title,.panel-sub')) return;
      if(el.classList.contains('section-title')){ section = { el, text:el.textContent.toLowerCase(), rows:[] }; g.items.push({ kind:'section', el, section }); lastRow = null; return; }
      if(el.classList.contains('settings-row')){
        lastRow = { kind:'row', el, extras:[], section };
        g.items.push(lastRow); if(section) section.rows.push(lastRow);
      }else if(lastRow){ lastRow.extras.push(el); }
      else { lastRow = { kind:'row', el, extras:[], section }; g.items.push(lastRow); if(section) section.rows.push(lastRow); }
    });
    sGroups.push(g);
  });
  const shell = modal.querySelector('#settingsShell');
  const sInput = modal.querySelector('#settingsSearch');
  const sWrap = modal.querySelector('#settingsSearchWrap');
  const sEmpty = modal.querySelector('#settingsEmpty');
  const hide = (el, on)=>{ if(on) el.setAttribute('data-s-hide',''); else el.removeAttribute('data-s-hide'); };
  const runSearch = ()=>{
    const q = sInput.value.trim().toLowerCase();
    const tokens = q.split(/\s+/).filter(Boolean);
    sWrap.classList.toggle('has-q', !!q);
    shell.classList.toggle('searching', !!q);
    NX.closeSelect(); NX.closeColorPicker();
    if(!q){
      modal.querySelectorAll('[data-s-hide]').forEach(el=>el.removeAttribute('data-s-hide'));
      modal.querySelectorAll('.settings-panel.no-hit').forEach(p=>p.classList.remove('no-hit'));
      shell.classList.remove('none');
      return;
    }
    ensureAllFonts();
    let total = 0;
    sGroups.forEach(g=>{
      let hits = 0;
      g.items.forEach(it=>{
        if(it.kind !== 'row') return;
        const hay = (g.title+' '+(it.section ? it.section.text : '')+' '+(it.el.dataset.kw||'')+' '+it.el.textContent).toLowerCase().replace(/\s+/g,' ');
        const ok = tokens.every(t=>hay.includes(t));
        hide(it.el, !ok); it.extras.forEach(x=>hide(x, !ok));
        if(ok) hits++;
      });
      g.items.forEach(it=>{
        if(it.kind !== 'section') return;
        hide(it.el, !it.section.rows.some(r=>!r.el.hasAttribute('data-s-hide')));
      });
      g.panel.classList.toggle('no-hit', hits === 0);
      total += hits;
    });
    shell.classList.toggle('none', total === 0);
    panelsEl.scrollTo({ top:0, behavior:'instant' });
  };
  sInput.addEventListener('input', runSearch);
  sInput.addEventListener('keydown', (e)=>{
    if(e.key === 'Escape' && sInput.value){ e.preventDefault(); e.stopPropagation(); sInput.value=''; runSearch(); }
  });
  modal.querySelector('#settingsSearchClear').addEventListener('click', ()=>{ sInput.value=''; runSearch(); sInput.focus(); });
  modal.addEventListener('keydown', (e)=>{
    if(e.key==='/' && !/^(input|textarea|select)$/i.test(e.target.tagName||'')){ e.preventDefault(); sInput.focus(); }
  });

  /* ---- generic binders ---- */
  const sliders = {};
  const bindToggle = (id, key, after)=>{
    const el = modal.querySelector('#'+id);
    if(!el) return;
    el.addEventListener('click', ()=>{
      mutate(st=>{ st.settings[key] = !st.settings[key]; });
      el.classList.toggle('on');
      el.setAttribute('aria-checked', el.classList.contains('on'));
      applyCustomization();
      if(after) after();
    });
  };
  const bindSlider = (id, key, fmt, after)=>{
    const el = modal.querySelector('#'+id);
    if(!el) return;
    sliders[key] = { el, fmt, out: modal.querySelector('#'+id+'Val') };
    el.addEventListener('input', (e)=>{
      const v = Number(e.target.value);
      mutate(st=>{ st.settings[key] = v; });
      applyCustomization();
      if(sliders[key].out) sliders[key].out.textContent = fmt(v);
      if(after) after();
    });
  };
  const syncSlider = (key)=>{
    const sl = sliders[key]; if(!sl) return;
    const v = state.settings[key];
    sl.el.value = v;
    sl.el.style.setProperty('--pct', pctOf(sl.el.min, sl.el.max, v).toFixed(1)+'%');
    if(sl.out) sl.out.textContent = sl.fmt(v);
  };
  const bindSelect = (id, key, after, num)=>{
    const el = modal.querySelector('#'+id);
    if(!el) return;
    el.addEventListener('change', ()=>{
      mutate(st=>{ st.settings[key] = num ? Number(el.value) : el.value; });
      applyCustomization();
      if(after) after();
    });
  };
  const pct = v=>Math.round(v*100)+'%', px = v=>v+'px';

  /* ---- layout ---- */
  modal.querySelector('#columnsSelect').addEventListener('change', (e)=>{ mutate(st=>{ st.settings.columns = e.target.value; }); renderBoardGrid(); });
  bindSlider('widthSlider','contentMax', px, renderBoardGridDebounced);
  bindSlider('gutterSlider','pageGutter', px, renderBoardGridDebounced);
  bindSlider('gapSlider','gridGap', px);
  bindToggle('compactToggle','compactMode');
  bindToggle('alwaysCtrlToggle','alwaysShowControls');
  bindToggle('newTabToggle','openInNewTab', renderBoardGrid);
  bindToggle('faviconToggle','showFavicons');
  bindToggle('urlToggle','showUrls');
  bindToggle('groupIconToggle','showGroupIcons');
  bindToggle('countToggle','showCounts');

  /* ---- appearance ---- */
  modal.querySelector('#themeToggle').addEventListener('click', (e)=>{
    mutate(st=>{ st.settings.theme = st.settings.theme==='dark' ? 'light' : 'dark'; });
    applyTheme(); themeSwitched();
    e.currentTarget.classList.toggle('on');
  });
  bindSlider('radiusSlider','radiusLg', px);
  bindSlider('scaleSlider','fontScale', pct);
  bindSlider('animSlider','animSpeed', v=>v.toFixed(1)+'x');
  bindToggle('motionToggle','reduceMotion');
  bindToggle('hideBrandToggle','hideBrandName');

  const clearThemePresetSel = ()=>{ mutate(st=>{ st.settings.themeId = null; }); modal.querySelectorAll('[data-theme-preset]').forEach(x=>x.classList.remove('sel')); };
  const accentCtl = NX.colorButton(modal.querySelector('#accentBtn'), { value:s.accent, title:'Accent color',
    onChange: hex=>{ mutate(st=>{ st.settings.accent = hex; }); applyCustomization(); modal.querySelectorAll('[data-accent]').forEach(x=>x.classList.toggle('sel', x.dataset.accent.toUpperCase()===hex)); clearThemePresetSel(); } });
  const warmCtl = NX.colorButton(modal.querySelector('#warmBtn'), { value:s.accentWarm, title:'Secondary color',
    onChange: hex=>{ mutate(st=>{ st.settings.accentWarm = hex; }); applyCustomization(); modal.querySelectorAll('[data-accent-warm]').forEach(x=>x.classList.toggle('sel', x.dataset.accentWarm.toUpperCase()===hex)); clearThemePresetSel(); } });
  modal.querySelectorAll('[data-accent]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      mutate(st=>{ st.settings.accent = btn.dataset.accent; });
      applyCustomization();
      modal.querySelectorAll('[data-accent]').forEach(x=>x.classList.remove('sel'));
      btn.classList.add('sel'); accentCtl.set(btn.dataset.accent); clearThemePresetSel();
    });
  });
  modal.querySelectorAll('[data-accent-warm]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      mutate(st=>{ st.settings.accentWarm = btn.dataset.accentWarm; });
      applyCustomization();
      modal.querySelectorAll('[data-accent-warm]').forEach(x=>x.classList.remove('sel'));
      btn.classList.add('sel'); warmCtl.set(btn.dataset.accentWarm); clearThemePresetSel();
    });
  });
  const refreshColorUI = ()=>{
    const st = state.settings;
    accentCtl.set(st.accent); warmCtl.set(st.accentWarm);
    modal.querySelectorAll('[data-accent]').forEach(x=>x.classList.toggle('sel', x.dataset.accent.toUpperCase()===String(st.accent).toUpperCase()));
    modal.querySelectorAll('[data-accent-warm]').forEach(x=>x.classList.toggle('sel', x.dataset.accentWarm.toUpperCase()===String(st.accentWarm).toUpperCase()));
    modal.querySelectorAll('[data-theme-preset]').forEach(x=>x.classList.toggle('sel', x.dataset.themePreset===st.themeId));
    const dim = modal.querySelector('#dimSlider');
    if(dim){ dim.value = st.wallpaperDimMult; dim.style.setProperty('--pct', pctOf(dim.min, dim.max, st.wallpaperDimMult)+'%'); const o = modal.querySelector('#dimSliderVal'); if(o) o.textContent = Math.round(st.wallpaperDimMult*100)+'%'; }
    syncSlider('textShadow');
    const tg = modal.querySelector('#themeToggle'); if(tg){ tg.classList.toggle('on', st.theme==='dark'); }
  };
  const onExternal = ()=>{ if(!modal.isConnected){ document.removeEventListener('nx:settings-changed', onExternal); return; } refreshColorUI(); };
  document.addEventListener('nx:settings-changed', onExternal);
  modal.querySelectorAll('[data-theme-preset]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const preset = THEME_PRESETS.find(t=>t.id===btn.dataset.themePreset);
      if(!preset) return;
      mutate(st=>{ st.settings.themeId = preset.id; st.settings.accent = preset.accent; st.settings.accentWarm = preset.accentWarm; });
      applyCustomization();
      refreshColorUI();
    });
  });

  /* ---- glass ---- */
  const syncGlassUI = ()=>{
    const st = state.settings;
    ['glassBlur','glassAlphaMult','glassSat','glassBorder','glassSheen','glassTintStrength','liquidEdge','liquidBevel','liquidBend','liquidFringe'].forEach(syncSlider);
    modal.querySelectorAll('[data-tint]').forEach(x=> x.classList.toggle('sel', (x.dataset.tint||null) === (st.glassTint||null)));
    const tc = NX.color.normHex(st.glassTint); if(tc) tintCtl.set(tc);
    modal.querySelectorAll('[data-glass-style]').forEach(x=> x.classList.toggle('sel', x.dataset.glassStyle===(st.glassStyle||'frost')));
  };
  bindSlider('blurSlider','glassBlur', px);
  bindSlider('alphaSlider','glassAlphaMult', pct);
  bindSlider('satSlider','glassSat', pct);
  bindSlider('borderSlider','glassBorder', pct);
  bindSlider('sheenSlider','glassSheen', pct);
  bindSlider('shadowSlider','shadowMult', pct);
  bindSlider('tintStrengthSlider','glassTintStrength', pct);
  bindSlider('liquidBevelSlider','liquidBevel', pct);
  bindSlider('liquidEdgeSlider','liquidEdge', pct);
  bindSlider('liquidBendSlider','liquidBend', pct);
  bindSlider('liquidFringeSlider','liquidFringe', pct);
  bindToggle('liquidShaderToggle','liquidShader', ()=>{ liquidSync(); });
  bindToggle('liquidLowToggle','liquidLowPower', ()=>{ liquidSync(); });
  const tintCtl = NX.colorButton(modal.querySelector('#tintBtn'), { value:NX.color.normHex(s.glassTint) || '#BFE3FF', title:'Glass tint',
    onChange: hex=>{ mutate(st=>{ st.settings.glassTint = hex; }); applyCustomization(); syncGlassUI(); } });
  modal.querySelectorAll('[data-tint]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const v = btn.dataset.tint || null;
      mutate(st=>{ st.settings.glassTint = v; });
      applyCustomization(); syncGlassUI();
    });
  });
  /* A glass style changes how the glass is built plus its sliders. It never
     touches the tint (colour, strength or targets) — that is yours to keep. */
  modal.querySelectorAll('[data-glass-style]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const g = GLASS_STYLES.find(x=>x.id===btn.dataset.glassStyle); if(!g) return;
      mutate(st=>{ Object.assign(st.settings, g.v, { glassStyle:g.id }); });
      applyCustomization(); syncGlassUI();
    });
  });
  const bindTarget = (id, key)=>{
    const el = modal.querySelector('#'+id);
    el.addEventListener('click', ()=>{
      mutate(st=>{ st.settings.glassTintTargets = { groups:true, bar:true, menus:true, ...(st.settings.glassTintTargets||{}) }; st.settings.glassTintTargets[key] = !st.settings.glassTintTargets[key]; });
      el.classList.toggle('on'); el.setAttribute('aria-checked', el.classList.contains('on'));
      applyCustomization();
    });
  };
  bindTarget('tintGroupsToggle','groups'); bindTarget('tintBarToggle','bar'); bindTarget('tintMenusToggle','menus');

  /* ---- text & fonts ---- */
  bindSelect('fontSelect','fontPair');
  bindSelect('tileFontSelect','tileFont');
  bindSelect('groupFontSelect','groupFont');
  const tileCtl = NX.colorButton(modal.querySelector('#tileColorBtn'), { value:s.tileTextColor, allowNone:true, noneLabel:'Theme default', title:'Bookmark name color',
    onChange: hex=>{ mutate(st=>{ st.settings.tileTextColor = hex; }); applyCustomization(); } });
  const groupCtl = NX.colorButton(modal.querySelector('#groupColorBtn'), { value:s.groupTextColor, allowNone:true, noneLabel:'Theme default', title:'Group title color',
    onChange: hex=>{ mutate(st=>{ st.settings.groupTextColor = hex; }); applyCustomization(); } });
  bindSlider('tileSizeSlider','tileTextSize', pct);
  bindSelect('tileWeightSelect','tileTextWeight', null, true);
  bindSlider('shadowTextSlider','textShadow', pct);
  const syncInk = ()=>{ ['inkSelect','inkSelectA'].forEach(id=>{ const el = modal.querySelector('#'+id); if(el){ el.value = state.settings.pageInk || ''; NX.syncSelect(el); } }); };
  ['inkSelect','inkSelectA'].forEach(id=> modal.querySelector('#'+id).addEventListener('change', (e)=>{ mutate(st=>{ st.settings.pageInk = e.target.value || null; }); applyCustomization(); syncInk(); }));
  document.addEventListener('nx:settings-changed', function inkSync(){ if(!modal.isConnected){ document.removeEventListener('nx:settings-changed', inkSync); return; } syncInk(); });
  modal.querySelector('#autoContrastSelect').addEventListener('change', (e)=>{ mutate(st=>{ st.settings.autoContrast = e.target.value; st.settings.contrastDismissed = null; }); });
  modal.querySelector('#checkContrastBtn').addEventListener('click', ()=>{ runContrastCheck(true); });
  sliders.textShadow = sliders.textShadow || sliders['textShadow'];

  /* ---- clock & header ---- */
  bindToggle('clockToggle','showClock');
  bindSelect('clockPosSelect','clockPos');
  bindSelect('clockAlignSelect','clockAlign');
  bindSelect('clockFontSelect','clockFont');
  bindSlider('clockSizeSlider','clockSize', pct);
  bindSelect('clockWeightSelect','clockWeight', null, true);
  const clockCtl = NX.colorButton(modal.querySelector('#clockColorBtn'), { value:s.clockColor, allowNone:true, noneLabel:'Theme default', title:'Clock color',
    onChange: hex=>{ mutate(st=>{ st.settings.clockColor = hex; }); applyCustomization(); } });
  bindToggle('clock24Toggle','clock24h', renderClock);
  bindToggle('clockSecondsToggle','clockSeconds', ()=>{ renderClock(); restartClockTick(); });
  bindSelect('clockDateSelect','clockDate', renderClock);
  bindToggle('clockGreetToggle','clockGreeting', renderClock);
  modal.querySelector('#greetInput').addEventListener('input', (e)=>{ mutate(st=>{ st.settings.greetingName = e.target.value; }); renderClock(); });
  bindToggle('searchToggle','showSearch');
  bindToggle('chipsToggle','showChips');
  bindToggle('webSearchToggle','showWebSearch');
  modal.querySelector('#topSearchToggle').addEventListener('click', (e)=>{
    const on = !e.currentTarget.classList.contains('on');
    e.currentTarget.classList.toggle('on', on); e.currentTarget.setAttribute('aria-checked', on);
    mutate(st=>{ st.settings.topSearchMode = on ? 'bookmarks' : 'web'; });
    applyTopSearchMode(true);
  });
  modal.querySelector('#searchEngineSelect').addEventListener('change', (e)=>{ mutate(st=>{ st.settings.searchEngine = e.target.value; }); });

  /* ---- wallpaper ---- */
  bindWallpaperSection(modal);
  document.addEventListener('nx:wallpaper-changed', function onWp(){
    if(!modal.isConnected){ document.removeEventListener('nx:wallpaper-changed', onWp); return; }
    const g = modal.querySelector('#wpLibGrid'); if(g) g.innerHTML = libraryGridHtml();
    markWpSel(modal);
  });

  /* ---- privacy & data ---- */
  bindToggle('privacyToggle','privacy', applyPrivacy);
  const blurCounts = ()=>({ g: state.boards.filter(b=>b.blurred && !b.deletedAt).length, b: state.bookmarks.filter(b=>b.blurred && !b.deletedAt).length });
  const paintBlurCount = ()=>{ const c = blurCounts(); modal.querySelector('#blurCountLabel').textContent = (c.g || c.b) ? `${c.g} group${c.g===1?'':'s'} and ${c.b} bookmark${c.b===1?'':'s'} blurred. Right-click any group or bookmark to blur it.` : 'None. Right-click any group or bookmark and choose Blur.'; modal.querySelector('#clearBlursBtn').disabled = !(c.g || c.b); };
  paintBlurCount();
  modal.querySelector('#clearBlursBtn').addEventListener('click', ()=>{
    mutate(st=>{ st.boards.forEach(b=>{ b.blurred = false; }); st.bookmarks.forEach(b=>{ b.blurred = false; }); });
    renderBoardGrid(); paintBlurCount(); toast('Everything unblurred.', 'success');
  });
  modal.querySelector('#exportBtn').addEventListener('click', openExportModal);
  modal.querySelector('#importJsonInput').addEventListener('change', (e)=>{ const f = e.target.files[0]; e.target.value=''; importBackupFile(f); });
  modal.querySelector('#importHtmlInput').addEventListener('change', (e)=> importHtmlBookmarks(e.target.files[0]));
  modal.querySelector('#openTrashBtn').addEventListener('click', ()=>{ closeModal(); openTrashModal(); });
  modal.querySelector('#replayTourBtn').addEventListener('click', ()=>{ closeModal(); setTimeout(startTour, 260); });
  modal.querySelector('#resetAllBtn').addEventListener('click', async ()=>{
    if(!confirm('This will permanently erase all NITROX data and appearance settings on this device. Continue?')) return;
    for(const it of wpLibrary) await idbDelete(libBlobKey(it.id));
    wpLibrary = []; await saveWpLibraryIndex();
    state = seedState();
    persist();
    applyTheme(); applyPrivacy(); applyCustomizationNow(); applyWallpaper();
    closeModal();
    renderAll();
    toast('NITROX has been reset.', 'success');
  });
}

const renderBoardGridDebounced = debounce(()=>renderBoardGrid(), 220);

/* ================================================================
   SHARED ACTIONS (used by the buttons, the group menu and right-click)
================================================================= */
function copyText(text){
  const done = ()=> toast('Copied to clipboard.', 'success');
  const fallback = ()=>{
    try{
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none;';
      document.body.appendChild(ta); ta.select();
      const ok = document.execCommand('copy'); ta.remove();
      ok ? done() : toast('Couldn\u2019t copy.', 'error');
    }catch(e){ toast('Couldn\u2019t copy.', 'error'); }
  };
  if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback);
  else fallback();
}
function openLink(url, mode){
  if(mode === 'window' && typeof chrome !== 'undefined' && chrome.windows && chrome.windows.create){
    chrome.windows.create({ url }); return;
  }
  if(mode === 'window'){ window.open(url, '_blank', 'noopener,width=1280,height=860'); return; }
  const sameTab = mode === 'same' || (mode === 'default' && !state.settings.openInNewTab);
  window.open(url, sameTab ? '_self' : '_blank', sameTab ? undefined : 'noopener');
}
function trashBookmark(id){
  mutate(s=>{ const b = s.bookmarks.find(x=>x.id===id); if(b) b.deletedAt = now(); });
  toast('Bookmark moved to Trash.', 'success');
  renderBoardGrid();
}
function duplicateBookmark(id){
  mutate(s=>{
    const b = s.bookmarks.find(x=>x.id===id); if(!b) return;
    s.bookmarks.push({ ...b, id:uid(), qid:undefined, order:(b.order ?? 0) + 0.5, createdAt:now() });
    /* order .5 slots the copy right after the original; a later drag re-normalises */
  });
  toast('Bookmark duplicated.', 'success');
  renderBoardGrid();
}
function moveBookmarkTo(id, boardId){
  const board = state.boards.find(b=>b.id===boardId); if(!board) return;
  mutate(s=>{
    const b = s.bookmarks.find(x=>x.id===id); if(!b) return;
    b.boardId = boardId;
    b.order = nextOrder(s.bookmarks.filter(x=>x.boardId===boardId && !x.deletedAt));
  });
  toast(`Moved to \u201c${board.title}\u201d.`, 'success');
  renderBoardGrid();
}
function toggleStarById(id){
  let now_ = false;
  mutate(s=>{ const b = s.bookmarks.find(x=>x.id===id); if(b){ b.starred = !b.starred; now_ = b.starred; } });
  const el = document.querySelector(`.tile[data-bm="${CSS.escape(id)}"]`);
  if(el){
    el.classList.toggle('is-starred', now_);
    const btn = el.querySelector('[data-star]');
    if(btn){ btn.classList.toggle('starred', now_); btn.innerHTML = now_ ? ICONS.starFilled : ICONS.star; btn.title = now_ ? 'Unstar' : 'Star'; }
    if(ui.filter==='starred' && !now_){ el.style.opacity = '0'; setTimeout(()=>el.remove(), 160); }
  }
  toast(now_ ? 'Starred.' : 'Star removed.', 'success');
}
function toggleBlurBoard(id){
  let on = false;
  mutate(s=>{ const b = s.boards.find(x=>x.id===id); if(b){ b.blurred = !b.blurred; on = b.blurred; } });
  const el = document.querySelector(`.pane[data-board="${CSS.escape(id)}"]`);
  if(el) el.classList.toggle('is-blurred', on);
  toast(on ? 'Group blurred \u2014 hover to reveal.' : 'Group unblurred.', 'success');
}
function toggleBlurBookmark(id){
  let on = false;
  mutate(s=>{ const b = s.bookmarks.find(x=>x.id===id); if(b){ b.blurred = !b.blurred; on = b.blurred; } });
  const el = document.querySelector(`.tile[data-bm="${CSS.escape(id)}"]`);
  if(el) el.classList.toggle('is-blurred', on);
  toast(on ? 'Bookmark blurred \u2014 hover to reveal.' : 'Bookmark unblurred.', 'success');
}
function duplicateBoard(boardId){
  const board = state.boards.find(b=>b.id===boardId); if(!board) return;
  mutate(s=>{
    const newId = uid();
    s.boards.push({ ...board, id:newId, title: board.title+' copy', order:(board.order??0)+0.5, createdAt:now(), deletedAt:null });
    bookmarksForBoard(board.id).forEach((bm,i)=>{
      s.bookmarks.push({ ...bm, id:uid(), qid:undefined, boardId:newId, order:i, createdAt:now() });
    });
  });
  toast('Group duplicated.', 'success');
  renderBoardGrid();
}
function openAllLinks(boardId){
  const links = bookmarksForBoard(boardId);
  if(!links.length){ toast('This group has no links yet.', 'error'); return; }
  if(links.length > 8 && !confirm(`Open all ${links.length} links in new tabs?`)) return;
  links.forEach(bm=> window.open(bm.url, '_blank', 'noopener'));
}
function trashBoard(boardId){
  const board = state.boards.find(b=>b.id===boardId); if(!board) return;
  mutate(s=>{
    const t = now();
    const b = s.boards.find(x=>x.id===boardId); if(b) b.deletedAt = t;
    s.bookmarks.forEach(bm=>{ if(bm.boardId===boardId && !bm.deletedAt) bm.deletedAt = t; });
  });
  toast(`\u201c${board.title}\u201d moved to Trash.`, 'success');
  renderBoardGrid();
}
function moveWorkspace(id, dir){
  const list = state.workspaces.slice().sort((a,b)=>(a.order??0)-(b.order??0));
  const i = list.findIndex(w=>w.id===id), j = i + dir;
  if(i < 0 || j < 0 || j >= list.length) return;
  mutate(()=>{ list.forEach((w,k)=>{ w.order = k; }); const t = list[i].order; list[i].order = list[j].order; list[j].order = t; });
  renderWorkspaceTabs();
}
function deleteWorkspaceById(id){
  const ws = state.workspaces.find(w=>w.id===id); if(!ws) return;
  if(!confirm(`Delete \u201c${ws.name}\u201d? Its groups move to Trash.`)) return;
  mutate(s=>{
    const t = now();
    s.boards.forEach(b=>{ if(b.workspaceId===id && !b.deletedAt) b.deletedAt = t; });
    s.workspaces = s.workspaces.filter(w=>w.id!==id);
    if(s.activeWorkspaceId===id) s.activeWorkspaceId = s.workspaces[0] ? s.workspaces[0].id : null;
  });
  toast('Page deleted. Groups moved to Trash.', 'success');
  renderAll();
}
function switchWorkspace(id){
  if(id === state.activeWorkspaceId) return;
  mutate(s=>{ s.activeWorkspaceId = id; });
  boardRenderIsMount = true;
  renderAll();
}
function toggleThemeNow(){ mutate(s=>{ s.settings.theme = s.settings.theme==='dark'?'light':'dark'; }); applyTheme(); themeSwitched(); }
function togglePrivacyNow(){ mutate(s=>{ s.settings.privacy = !s.settings.privacy; }); applyPrivacy(); toast(state.settings.privacy ? 'Blur mode on.' : 'Blur mode off.', 'success'); }

/* ================================================================
   RIGHT-CLICK MENU — the browser's own menu never shows on this page.
   What appears depends on what was clicked.
================================================================= */
let ctx = null;
function closeCtx(){
  if(!ctx) return;
  const c = ctx; ctx = null;
  c.el.remove();
  document.removeEventListener('pointerdown', c.onDown, true);
  document.removeEventListener('keydown', c.onKey, true);
  window.removeEventListener('blur', closeCtx);
  window.removeEventListener('resize', closeCtx);
  window.removeEventListener('wheel', closeCtx);
}
/* items: { label, icon, kbd, danger, disabled, dot, onClick, submenu:()=>items } | {sep:true} | {header:'text'} */
function showCtx(x, y, items, title, opts){
  opts = opts || {};
  closeCtx(); closeOpenMenu(); NX.closeSelect(); NX.closeColorPicker();
  const menu = document.createElement('div');
  menu.className = 'glass ctx-menu';
  menu.setAttribute('role','menu');
  menu.addEventListener('contextmenu', e=> e.preventDefault());
  if(opts.keepFocus) menu.addEventListener('mousedown', e=> e.preventDefault());

  let hostEl = null;
  const build = (list, heading, back)=>{
    menu.innerHTML = '';
    if(heading){ const h = document.createElement('div'); h.className = 'ctx-title'; h.textContent = heading; menu.appendChild(h); }
    const host = document.createElement('div');
    hostEl = host;
    menu.appendChild(host);
    if(back){
      host.appendChild(makeBtn({ label:'Back', icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>', onClick:back, keep:true }));
      const sp = document.createElement('div'); sp.className = 'ctx-sep'; host.appendChild(sp);
    }
    list.forEach(it=>{
      if(it.sep){ const sp = document.createElement('div'); sp.className = 'ctx-sep'; host.appendChild(sp); return; }
      if(it.header){ const h = document.createElement('div'); h.className = 'ctx-title'; h.textContent = it.header; host.appendChild(h); return; }
      host.appendChild(makeBtn(it));
    });
    position();
  };
  const makeBtn = (it)=>{
    const b = document.createElement('button');
    b.type = 'button'; b.setAttribute('role','menuitem');
    if(it.danger) b.className = 'danger-item';
    if(it.disabled) b.disabled = true;
    b.innerHTML = (it.dot ? `<i class="ctx-dot" style="--c:${escapeHtml(it.dot)}"></i>` : (it.icon || '')) +
      `<span class="ctx-label">${escapeHtml(it.label)}</span>` +
      (it.kbd ? `<span class="ctx-kbd">${escapeHtml(it.kbd)}</span>` : '') +
      (it.submenu ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="margin-left:auto;opacity:.6"><path d="m9 18 6-6-6-6"/></svg>' : '');
    b.addEventListener('click', (e)=>{
      e.stopPropagation();
      if(it.submenu){ const sub = it.submenu(); build(sub, it.label, ()=> build(items, title)); return; }
      if(it.keep){ it.onClick && it.onClick(); return; }
      closeCtx();
      if(it.onClick) it.onClick();
    });
    return b;
  };
  const position = ()=>{
    const vw = window.innerWidth, vh = window.innerHeight, m = 8;
    menu.style.left = '0px'; menu.style.top = '0px';
    if(hostEl){ hostEl.classList.remove('ctx-scroll'); hostEl.style.maxHeight = ''; }
    let w = menu.offsetWidth, h = menu.offsetHeight;
    if(hostEl && h > vh - 2*m){ const over = h - (vh - 2*m); hostEl.classList.add('ctx-scroll'); hostEl.style.maxHeight = Math.max(120, hostEl.offsetHeight - over) + 'px'; h = menu.offsetHeight; }
    const left = x + w + m > vw ? Math.max(m, x - w) : x;
    let top = y + h + m > vh ? Math.max(m, y - h) : y;
    if(top + h + m > vh) top = Math.max(m, vh - h - m);
    menu.style.left = Math.max(m, left) + 'px';
    menu.style.top = top + 'px';
    menu.style.setProperty('--origin', `${x + w + m > vw ? 'right' : 'left'} ${y + h + m > vh ? 'bottom' : 'top'}`);
  };
  document.body.appendChild(menu);
  build(items, title);

  const onDown = (e)=>{ if(!menu.contains(e.target)) closeCtx(); };
  const onKey = (e)=>{
    if(e.key === 'Escape'){ e.preventDefault(); e.stopPropagation(); closeCtx(); return; }
    if(e.key === 'ArrowDown' || e.key === 'ArrowUp'){
      const btns = Array.from(menu.querySelectorAll('button:not(:disabled)'));
      if(!btns.length) return;
      e.preventDefault();
      const i = btns.indexOf(document.activeElement);
      btns[(i + (e.key==='ArrowDown' ? 1 : -1) + btns.length) % btns.length].focus();
    }
  };
  document.addEventListener('pointerdown', onDown, true);
  document.addEventListener('keydown', onKey, true);
  window.addEventListener('blur', closeCtx);
  window.addEventListener('resize', closeCtx);
  window.addEventListener('wheel', closeCtx, {passive:true});
  ctx = { el:menu, onDown, onKey };
}

function generalMenuItems(extra){
  const dark = state.settings.theme === 'dark';
  return [
    ...(extra || []),
    { label:'New bookmark', icon:ICONS.plus, kbd:'A', onClick:()=> openQuickAdd() },
    { label:'New group', icon:ICONS.layout, kbd:'G', onClick:()=> openBoardEditModal(null, {col:0, index:0}) },
    { label:'New page', icon:ICONS.plus, onClick:()=> openWorkspaceEditModal(null) },
    { sep:true },
    { label:'Search bookmarks', icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>', kbd:'/', onClick:()=>{ const i = document.getElementById('searchInput'); if(i) i.focus(); } },
    { label:'Change wallpaper\u2026', icon:ICONS.image, onClick:()=> openWallpaperModal() },
    { label: dark ? 'Switch to light theme' : 'Switch to dark theme', icon:ICONS.theme, onClick:toggleThemeNow },
    { label: state.settings.privacy ? 'Turn off blur mode' : 'Turn on blur mode', icon:ICONS.eye, kbd:'P', onClick:togglePrivacyNow },
    { sep:true },
    { label:'Settings\u2026', icon:ICONS.gear, onClick:()=> openSettingsModal() },
  ];
}
function showBookmarkMenu(e, id){
  const bm = state.bookmarks.find(b=>b.id===id); if(!bm) return;
  const otherBoards = ()=>{
    const out = [];
    const multi = state.workspaces.length > 1;
    state.workspaces.slice().sort((a,b)=>(a.order??0)-(b.order??0)).forEach(ws=>{
      const bs = state.boards.filter(b=>b.workspaceId===ws.id && !b.deletedAt && b.id!==bm.boardId)
        .sort((a,b)=>(a.col??0)-(b.col??0)||(a.order??0)-(b.order??0));
      if(!bs.length) return;
      if(multi) out.push({ header: ws.name });
      bs.forEach(b=> out.push({ label:b.title, dot:b.tint || 'var(--accent)', onClick:()=> moveBookmarkTo(id, b.id) }));
    });
    if(!out.length) out.push({ label:'No other groups yet', disabled:true });
    return out;
  };
  showCtx(e.clientX, e.clientY, [
    { label:'Open', icon:ICONS.link, onClick:()=> openLink(bm.url, 'default') },
    { label:'Open in new tab', icon:ICONS.openAll, onClick:()=> openLink(bm.url, 'tab') },
    { label:'Open in new window', icon:ICONS.layout, onClick:()=> openLink(bm.url, 'window') },
    { sep:true },
    { label:'Copy link', icon:ICONS.duplicate, onClick:()=> copyText(bm.url) },
    { label: bm.starred ? 'Remove star' : 'Add star', icon: bm.starred ? ICONS.starFilled : ICONS.star, onClick:()=> toggleStarById(id) },
    { label: bm.blurred ? 'Unblur bookmark' : 'Blur bookmark', icon:ICONS.eye, onClick:()=> toggleBlurBookmark(id) },
    { label:'Edit\u2026', icon:ICONS.edit, onClick:()=> openBookmarkEditModal(id, bm.boardId) },
    { label:'Move to', icon:ICONS.handle, submenu:otherBoards },
    { label:'Duplicate', icon:ICONS.duplicate, onClick:()=> duplicateBookmark(id) },
    { sep:true },
    { label:'Move to trash', icon:ICONS.trash, danger:true, onClick:()=> trashBookmark(id) },
  ], bm.title);
}
function showGroupMenu(e, paneEl){
  const id = paneEl.dataset.board;
  const board = state.boards.find(b=>b.id===id); if(!board) return;
  const colEl = paneEl.closest('.board-col');
  let placement = { col:0, index:0 };
  if(colEl){
    const panes = Array.from(colEl.querySelectorAll(':scope > .pane'));
    placement = { col:Number(colEl.dataset.col) || 0, index: panes.indexOf(paneEl) + 1 };
  }
  showCtx(e.clientX, e.clientY, [
    { label:'Add bookmark', icon:ICONS.plus, onClick:()=> openBookmarkEditModal(null, id) },
    { label: board.blurred ? 'Unblur group' : 'Blur group', icon:ICONS.eye, onClick:()=> toggleBlurBoard(id) },
    { label:'Edit group\u2026', icon:ICONS.edit, onClick:()=> openBoardEditModal(id) },
    { label:'Duplicate group', icon:ICONS.duplicate, onClick:()=> duplicateBoard(id) },
    { label:'Open all links', icon:ICONS.openAll, onClick:()=> openAllLinks(id) },
    { sep:true },
    { label:'New group below', icon:ICONS.layout, onClick:()=> openBoardEditModal(null, placement) },
    { sep:true },
    { label:'Move to trash', icon:ICONS.trash, danger:true, onClick:()=> trashBoard(id) },
  ], board.title);
}
function showPageMenu(e, wsId){
  const ws = state.workspaces.find(w=>w.id===wsId); if(!ws) return;
  const list = state.workspaces.slice().sort((a,b)=>(a.order??0)-(b.order??0));
  const i = list.findIndex(w=>w.id===wsId);
  showCtx(e.clientX, e.clientY, [
    { label:'Open page', icon:ICONS.layout, disabled: wsId === state.activeWorkspaceId, onClick:()=> switchWorkspace(wsId) },
    { label:'Edit page\u2026', icon:ICONS.edit, onClick:()=> openWorkspaceEditModal(wsId) },
    { label:'New page', icon:ICONS.plus, onClick:()=> openWorkspaceEditModal(null) },
    { sep:true },
    { label:'Move left', icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>', disabled: i <= 0, onClick:()=> moveWorkspace(wsId, -1) },
    { label:'Move right', icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>', disabled: i >= list.length-1, onClick:()=> moveWorkspace(wsId, 1) },
    { sep:true },
    { label:'Delete page\u2026', icon:ICONS.trash, danger:true, onClick:()=> deleteWorkspaceById(wsId) },
  ], ws.name);
}
function showTextMenu(e, field){
  let hasSel = false;
  try{ hasSel = field.selectionStart !== field.selectionEnd; }catch(_){ hasSel = String(window.getSelection()).length > 0; }
  const ro = field.readOnly || field.disabled;
  const run = (cmd)=>{ field.focus(); try{ document.execCommand(cmd); }catch(_){} };
  showCtx(e.clientX, e.clientY, [
    { label:'Cut', kbd:'Ctrl+X', icon:ICONS.close, disabled: !hasSel || ro, onClick:()=> run('cut') },
    { label:'Copy', kbd:'Ctrl+C', icon:ICONS.duplicate, disabled: !hasSel, onClick:()=> run('copy') },
    { label:'Paste', kbd:'Ctrl+V', icon:ICONS.download, disabled: ro, onClick:()=>{
        field.focus();
        if(navigator.clipboard && navigator.clipboard.readText){
          navigator.clipboard.readText().then(t=>{ field.focus(); document.execCommand('insertText', false, t); }).catch(()=> toast('Press Ctrl+V to paste.', 'info'));
        }else toast('Press Ctrl+V to paste.', 'info');
      } },
    { sep:true },
    { label:'Select all', kbd:'Ctrl+A', icon:ICONS.check, onClick:()=>{ field.focus(); try{ field.select(); }catch(_){ document.execCommand('selectAll'); } } },
  ], null, { keepFocus:true });
}
function onContextMenu(e){
  const t = e.target;
  e.preventDefault();                                    /* never the browser's menu */
  if(!(t instanceof Element) || activeDrag) return;
  if(t.closest('.ctx-menu,.nx-pop,.menu-pop,.wp-prompt,.toast')) return;
  const field = t.closest('input,textarea,[contenteditable="true"]');
  if(field && !/^(range|checkbox|radio|button|color|file|submit)$/i.test(field.type || '')){ showTextMenu(e, field); return; }
  if(document.querySelector('.modal-backdrop')){
    const sel = String(window.getSelection() || '').trim();
    if(sel) showCtx(e.clientX, e.clientY, [{ label:'Copy', kbd:'Ctrl+C', icon:ICONS.duplicate, onClick:()=> copyText(sel) }]);
    else closeCtx();
    return;
  }
  const tile = t.closest('.tile');   if(tile){ showBookmarkMenu(e, tile.dataset.bm); return; }
  const pane = t.closest('.pane');   if(pane){ showGroupMenu(e, pane); return; }
  const tab = t.closest('.ws-tab');  if(tab){ showPageMenu(e, tab.dataset.ws); return; }
  if(t.closest('.topbar-clock,.hero-clock')){
    showCtx(e.clientX, e.clientY, generalMenuItems([
      { label:'Clock settings\u2026', icon:ICONS.gear, onClick:()=> openSettingsModal('clock') }, { sep:true },
    ]));
    return;
  }
  showCtx(e.clientX, e.clientY, generalMenuItems());
}
function wireContextMenu(){
  document.addEventListener('contextmenu', onContextMenu);
}

/* ================================================================
   GLASS TINT PER GROUP / PAGE
   A group's own tint wins, then its page's tint, then the global tint.
================================================================= */
function glassTintVars(hex, k, light, dense){
  const rgb = NX.color.hexToRgb(hex);
  const base = light ? [244,246,251] : [15,17,24];
  const mix = light ? .38 : .3;
  const solid = base.map((v,i)=>Math.round(v*(1-mix) + rgb[i]*mix)).join(',');
  const a = light ? .4 + k*.25 : .26 + k*.3;
  const boost = dense ? (light ? 1 + k*.3 : 1 + k*.8) : (light ? 1 + k*.9 : 1 + k*5);
  return {
    '--glass-tint-rgb': rgb.join(','),
    '--glass-tint-boost': boost.toFixed(2),
    '--glass-video-t': `rgba(${solid},${a.toFixed(2)})`,
    '--glass-video-strong-t': `rgba(${solid},${(a+.2).toFixed(2)})`,
    '--glass-solid-t': `rgba(${solid},.62)`,
    '--glass-solid-strong-t': `rgba(${solid},.8)`,
  };
}
function resolvedPaneTint(board){
  const ws = state.workspaces.find(w=>w.id===board.workspaceId);
  const dflt = state.settings.glassTintStrength ?? .5;
  if(NX.color.normHex(board.glassTint)) return { hex:NX.color.normHex(board.glassTint), k: board.glassTintStrength ?? dflt };
  if(ws && NX.color.normHex(ws.glassTint)) return { hex:NX.color.normHex(ws.glassTint), k: ws.glassTintStrength ?? dflt };
  return null;
}
function paneTintVars(board){
  const t = resolvedPaneTint(board);
  if(!t) return null;
  const st = state.settings.glassStyle;
  return glassTintVars(t.hex, clamp(t.k, 0, 1), state.settings.theme === 'light', st === 'smoke' || st === 'matte');
}
function paneTintStyle(board){
  const v = paneTintVars(board);
  return v ? Object.entries(v).map(([k,x])=>`${k}:${x};`).join('') : '';
}
const PANE_TINT_PROPS = ['--glass-tint-rgb','--glass-tint-boost','--glass-video-t','--glass-video-strong-t','--glass-solid-t','--glass-solid-strong-t'];
function refreshPaneTints(){
  const anyTint = state.boards.some(b=>b.glassTint) || state.workspaces.some(w=>w.glassTint);
  if(!anyTint && !refreshPaneTints.had) return;
  refreshPaneTints.had = anyTint;
  document.querySelectorAll('.pane[data-board]').forEach(el=>{
    const b = state.boards.find(x=>x.id===el.dataset.board); if(!b) return;
    const v = paneTintVars(b);
    PANE_TINT_PROPS.forEach(p=>{ if(v && v[p]) el.style.setProperty(p, v[p]); else el.style.removeProperty(p); });
  });
}

/* tint picker used by the group and page dialogs */
function tintSectionHtml(prefix, cur, k, scopeLabel){
  const sw = TINT_PRESETS.filter(t=>t.hex).map(t=>`<button type="button" class="tint-opt ${cur===t.hex?'sel':''}" data-tint-pick="${t.hex}"><span class="tint-sw" style="--tc:${t.hex}"></span><span>${t.label}</span></button>`).join('');
  return `
    <div class="tint-grid" id="${prefix}TintGrid">
      <button type="button" class="tint-opt ${!cur?'sel':''}" data-tint-pick=""><span class="tint-sw none"></span><span>Inherit</span></button>
      ${sw}
      <div class="tint-opt" style="width:auto;"><button type="button" id="${prefix}TintBtn"></button><span style="margin-top:2px;">Any color</span></div>
    </div>
    <div class="slider-row" style="margin-top:12px;"><input type="range" class="slider" id="${prefix}TintK" min="0" max="1" step="0.05" value="${k}" style="--pct:${pctOf(0,1,k).toFixed(1)}%"><span class="slider-val" id="${prefix}TintKVal">${Math.round(k*100)}%</span></div>
    <p class="hint" style="margin-top:6px;">${scopeLabel} Inherit uses the next level up (page, then your global tint).</p>`;
}
function wireTintSection(modal, prefix, cur, k, onChange){
  let hex = NX.color.normHex(cur), str = k;
  const grid = modal.querySelector('#'+prefix+'TintGrid');
  const kEl = modal.querySelector('#'+prefix+'TintK'), kOut = modal.querySelector('#'+prefix+'TintKVal');
  const ctl = NX.colorButton(modal.querySelector('#'+prefix+'TintBtn'), { value: hex || '#BFE3FF', title:'Glass tint',
    onChange: v=>{ hex = v; mark(); onChange(); } });
  const mark = ()=>{
    grid.querySelectorAll('[data-tint-pick]').forEach(b=> b.classList.toggle('sel', (NX.color.normHex(b.dataset.tintPick) || null) === (hex || null)));
    kEl.disabled = !hex; kEl.style.opacity = hex ? 1 : .4;
  };
  grid.addEventListener('click', (e)=>{
    const b = e.target.closest('[data-tint-pick]'); if(!b) return;
    hex = NX.color.normHex(b.dataset.tintPick) || null;
    if(hex) ctl.set(hex);
    mark(); onChange();
  });
  kEl.addEventListener('input', ()=>{ str = Number(kEl.value); kOut.textContent = Math.round(str*100)+'%'; onChange(); });
  mark();
  return { get:()=>({ hex, k:str }) };
}
function previewCardStyle(hex, k){
  if(!NX.color.normHex(hex)) return '';
  const rgb = NX.color.hexToRgb(hex);
  return `background:rgba(${rgb.join(',')},${(.12 + k*.34).toFixed(2)});border-color:rgba(${rgb.join(',')},${(.35 + k*.4).toFixed(2)});`;
}

/* ================================================================
   UNSAVED-CHANGES GUARD for edit dialogs
================================================================= */
let modalGuard = null;
function setModalGuard(fn){ modalGuard = fn; }
function hideDiscard(){ const el = document.querySelector('.discard-backdrop'); if(el) el.remove(); }
function requestCloseModal(){
  if(document.querySelector('.discard-backdrop')) return;
  if(modalGuard && modalGuard()){ showDiscard(); return; }
  closeModal();
}
function showDiscard(){
  hideDiscard();
  const el = document.createElement('div');
  el.className = 'discard-backdrop';
  el.innerHTML = `
    <div class="glass discard-card" role="alertdialog" aria-labelledby="dcTitle">
      <div class="dc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/></svg></div>
      <h3 id="dcTitle">Discard your changes?</h3>
      <p>You made changes that haven\u2019t been saved. If you leave now, they\u2019ll be lost.</p>
      <div class="dc-actions">
        <button class="btn ghost" data-act="keep">Keep editing</button>
        <button class="btn danger" data-act="discard">Discard</button>
      </div>
    </div>`;
  document.body.appendChild(el);
  el.querySelector('[data-act="keep"]').focus();
  el.addEventListener('mousedown', (e)=>{ if(e.target === el) hideDiscard(); });
  el.querySelector('[data-act="keep"]').addEventListener('click', hideDiscard);
  el.querySelector('[data-act="discard"]').addEventListener('click', ()=>{ hideDiscard(); closeModal(); });
}

/* ================================================================
   GROUP + PAGE DIALOGS
================================================================= */
function dialogPreviewHtml(kind, iconKey, title, sub, color, tintHex, k){
  return `<div class="eg-preview"><div class="eg-card" id="egCard" style="${previewCardStyle(tintHex, k)}">
      <span class="eg-ico" id="egIco" style="--c:${color || 'var(--accent)'}">${iconSvg(iconKey)}</span>
      <div class="eg-meta"><b id="egTitle">${escapeHtml(title || (kind==='group' ? 'Untitled group' : 'Untitled page'))}</b><small>${escapeHtml(sub)}</small></div>
    </div></div>`;
}
function wireDialogPreview(modal, getState){
  const card = modal.querySelector('#egCard'), ico = modal.querySelector('#egIco'), ttl = modal.querySelector('#egTitle');
  return ()=>{
    const st = getState();
    ttl.textContent = st.title || ttl.dataset.empty || 'Untitled';
    ico.innerHTML = iconSvg(st.icon);
    ico.style.setProperty('--c', st.color || 'var(--accent)');
    card.style.cssText = previewCardStyle(st.tint, st.k);
  };
}
function dirtyBar(){ return `<span class="dirty-pill" id="dirtyPill" hidden><i></i>Unsaved changes</span>`; }

function openBoardEditModal(boardId, placement){
  if(!state.activeWorkspaceId){ toast('Create a page first.', 'error'); openWorkspaceEditModal(null); return; }
  const editing = boardId ? state.boards.find(b=>b.id===boardId) : null;
  const ws = state.workspaces.find(w=>w.id===state.activeWorkspaceId);
  const iconOpts = ICON_KEYS.map(k=>`<button class="icon-opt ${editing&&editing.icon===k?'sel':''}" data-icon="${k}" title="${k}">${iconSvg(k)}</button>`).join('');
  const startIcon = editing ? editing.icon : ICON_KEYS[boardsForActiveWs().length % ICON_KEYS.length];
  const startTint = editing ? (NX.color.normHex(editing.glassTint) || null) : null;
  const startK = editing && editing.glassTintStrength != null ? editing.glassTintStrength : (state.settings.glassTintStrength ?? .5);
  const linkCount = editing ? bookmarksForBoard(editing.id).length : 0;
  const body = `
    <div class="modal-head"><h2>${editing?'Edit group':'New group'}</h2><button class="modal-close" data-close>${ICONS.close}</button></div>
    ${dialogPreviewHtml('group', startIcon, editing?editing.title:'', `${editing ? linkCount+' link'+(linkCount===1?'':'s') : 'New group'} \u00b7 ${ws ? ws.name : 'Page'}`, editing?editing.tint:null, startTint, startK)}
    <div class="eg-section">Basics</div>
    <div class="field"><label>Title</label><input type="text" id="bTitle" value="${editing?escapeHtml(editing.title):''}" placeholder="e.g. Reading List" maxlength="40"></div>
    <div class="field"><label>Icon</label><div class="icon-grid">${iconOpts}</div></div>
    <div class="eg-section">Look</div>
    <div class="field"><label>Accent color</label>${colorFieldHtml(editing?editing.tint:null)}</div>
    <div class="field"><label>Glass tint for this group</label>${tintSectionHtml('b', startTint, startK, 'Colors just this group\\u2019s glass.')}</div>
    <div class="eg-section">Privacy</div>
    ${toggleRow('bBlur','Blur this group','Hides its title and links until you hover over them', !!(editing && editing.blurred))}
    ${editing ? `<div class="danger-zone"><h4>Delete group</h4><p class="hint">This group and its bookmarks move to Trash, recoverable any time.</p><button class="btn danger" id="bDeleteBtn" style="margin-top:8px;">${ICONS.trash} Delete group</button></div>` : ''}
    <div class="modal-actions">
      ${dirtyBar()}
      <button class="btn ghost" data-close>Cancel</button>
      <button class="btn" id="bSaveBtn">${editing?'Save changes':'Create group'}</button>
    </div>
  `;
  const modal = openModal(body);
  let selIcon = startIcon;
  modal.querySelectorAll('.icon-opt').forEach(b=>{ if(b.dataset.icon===selIcon) b.classList.add('sel'); });
  const colorField = wireColorField(modal, editing ? editing.tint : null);
  const bBlur = modal.querySelector('#bBlur');
  const titleInput = modal.querySelector('#bTitle');
  let tintSec = null;
  const getState = ()=>({ title:titleInput.value.trim(), icon:selIcon, color:colorField.get(), tint: tintSec ? tintSec.get().hex : startTint, k: tintSec ? tintSec.get().k : startK, blur: bBlur.classList.contains('on') });
  let paint = ()=>{}, initial = '';
  const onChange = ()=>{ paint(); modal.querySelector('#dirtyPill').hidden = JSON.stringify(getState()) === initial; };
  tintSec = wireTintSection(modal, 'b', startTint, startK, onChange);
  paint = wireDialogPreview(modal, getState);
  modal.querySelector('#egTitle').dataset.empty = 'Untitled group';
  initial = JSON.stringify(getState());
  setModalGuard(()=> JSON.stringify(getState()) !== initial);
  modal.querySelectorAll('.icon-opt').forEach(b=> b.addEventListener('click', ()=>{ modal.querySelectorAll('.icon-opt').forEach(x=>x.classList.remove('sel')); b.classList.add('sel'); selIcon = b.dataset.icon; onChange(); }));
  modal.querySelector('.color-grid').addEventListener('click', ()=> setTimeout(onChange, 0));
  modal.querySelector('.color-custom-btn').addEventListener('click', ()=> setTimeout(onChange, 0));
  document.addEventListener('pointerup', function once(){ if(!modal.isConnected){ document.removeEventListener('pointerup', once); return; } onChange(); });
  bBlur.addEventListener('click', ()=>{ bBlur.classList.toggle('on'); bBlur.setAttribute('aria-checked', bBlur.classList.contains('on')); onChange(); });
  titleInput.addEventListener('input', onChange);
  titleInput.focus();
  titleInput.addEventListener('keydown', e=>{ if(e.key==='Enter'){ e.preventDefault(); modal.querySelector('#bSaveBtn').click(); } });

  modal.querySelector('#bSaveBtn').addEventListener('click', ()=>{
    const st = getState();
    if(!st.title){ toast('Give the group a title first.', 'error'); return; }
    const tintHex = st.tint || null;
    if(editing){
      mutate(s=>{ const b = s.boards.find(x=>x.id===editing.id); b.title=st.title; b.icon=st.icon; b.tint=st.color; b.blurred=st.blur; b.glassTint=tintHex; b.glassTintStrength = tintHex ? st.k : null; });
      toast('Group updated.', 'success');
    }else{
      const col = placement ? placement.col : 0;
      const index = placement ? placement.index : 0;
      mutate(s=>{
        s.boards.forEach(b=>{
          if(b.workspaceId===s.activeWorkspaceId && !b.deletedAt && (b.col??0)===col && (b.order??0)>=index) b.order = (b.order??0)+1;
        });
        s.boards.push({ id:uid(), workspaceId:s.activeWorkspaceId, title:st.title, icon:st.icon, tint:st.color, blurred:st.blur, glassTint:tintHex, glassTintStrength: tintHex ? st.k : null, col, order:index, createdAt:now(), deletedAt:null });
      });
      toast('Group created.', 'success');
    }
    closeModal();
    renderBoardGrid();
  });
  if(editing){
    modal.querySelector('#bDeleteBtn').addEventListener('click', ()=>{
      mutate(s=>{
        const t = now();
        const b = s.boards.find(x=>x.id===editing.id); b.deletedAt = t;
        s.bookmarks.forEach(bm=>{ if(bm.boardId===editing.id && !bm.deletedAt) bm.deletedAt = t; });
      });
      toast(`\u201c${editing.title}\u201d moved to Trash.`, 'success');
      closeModal();
      renderBoardGrid();
    });
  }
}

function openWorkspaceEditModal(wsId){
  const editing = wsId ? state.workspaces.find(w=>w.id===wsId) : null;
  const iconOpts = ICON_KEYS.map(k=>`<button class="icon-opt ${editing&&editing.icon===k?'sel':''}" data-icon="${k}" title="${k}">${iconSvg(k)}</button>`).join('');
  const startIcon = editing ? editing.icon : ICON_KEYS[state.workspaces.length % ICON_KEYS.length];
  const startTint = editing ? (NX.color.normHex(editing.glassTint) || null) : null;
  const startK = editing && editing.glassTintStrength != null ? editing.glassTintStrength : (state.settings.glassTintStrength ?? .5);
  const groupCount = editing ? state.boards.filter(b=>b.workspaceId===editing.id && !b.deletedAt).length : 0;
  const body = `
    <div class="modal-head"><h2>${editing?'Edit page':'New page'}</h2><button class="modal-close" data-close>${ICONS.close}</button></div>
    ${dialogPreviewHtml('page', startIcon, editing?editing.name:'', editing ? `${groupCount} group${groupCount===1?'':'s'}` : 'New page', editing?editing.color:null, startTint, startK)}
    <div class="eg-section">Basics</div>
    <div class="field"><label>Name</label><input type="text" id="wsName" value="${editing?escapeHtml(editing.name):''}" placeholder="e.g. Work" maxlength="40"></div>
    <div class="field"><label>Icon</label><div class="icon-grid">${iconOpts}</div></div>
    <div class="eg-section">Look</div>
    <div class="field"><label>Accent color</label>${colorFieldHtml(editing?editing.color:null)}</div>
    <div class="field"><label>Glass tint for this page</label>${tintSectionHtml('w', startTint, startK, 'Colors every group on this page (a group can still have its own).')}</div>
    ${editing ? `<div class="danger-zone"><h4>Delete page</h4><p class="hint">Its groups and bookmarks move to Trash, recoverable any time.</p><button class="btn danger" id="wsDeleteBtn" style="margin-top:8px;">${ICONS.trash} Delete page</button></div>` : ''}
    <div class="modal-actions">
      ${dirtyBar()}
      <button class="btn ghost" data-close>Cancel</button>
      <button class="btn" id="wsSaveBtn">${editing?'Save changes':'Create page'}</button>
    </div>
  `;
  const modal = openModal(body);
  let selIcon = startIcon;
  modal.querySelectorAll('.icon-opt').forEach(b=>{ if(b.dataset.icon===selIcon) b.classList.add('sel'); });
  const colorField = wireColorField(modal, editing ? editing.color : null);
  const nameInput = modal.querySelector('#wsName');
  let tintSec = null;
  const getState = ()=>({ title:nameInput.value.trim(), icon:selIcon, color:colorField.get(), tint: tintSec ? tintSec.get().hex : startTint, k: tintSec ? tintSec.get().k : startK });
  let paint = ()=>{}, initial = '';
  const onChange = ()=>{ paint(); modal.querySelector('#dirtyPill').hidden = JSON.stringify(getState()) === initial; };
  tintSec = wireTintSection(modal, 'w', startTint, startK, onChange);
  paint = wireDialogPreview(modal, getState);
  modal.querySelector('#egTitle').dataset.empty = 'Untitled page';
  initial = JSON.stringify(getState());
  setModalGuard(()=> JSON.stringify(getState()) !== initial);
  modal.querySelectorAll('.icon-opt').forEach(b=> b.addEventListener('click', ()=>{ modal.querySelectorAll('.icon-opt').forEach(x=>x.classList.remove('sel')); b.classList.add('sel'); selIcon = b.dataset.icon; onChange(); }));
  modal.querySelector('.color-grid').addEventListener('click', ()=> setTimeout(onChange, 0));
  modal.querySelector('.color-custom-btn').addEventListener('click', ()=> setTimeout(onChange, 0));
  document.addEventListener('pointerup', function once(){ if(!modal.isConnected){ document.removeEventListener('pointerup', once); return; } onChange(); });
  nameInput.addEventListener('input', onChange);
  nameInput.focus();
  nameInput.addEventListener('keydown', e=>{ if(e.key==='Enter'){ e.preventDefault(); modal.querySelector('#wsSaveBtn').click(); } });

  modal.querySelector('#wsSaveBtn').addEventListener('click', ()=>{
    const st = getState();
    if(!st.title){ toast('Give the page a name first.', 'error'); return; }
    const tintHex = st.tint || null;
    if(editing){
      mutate(s=>{ const w = s.workspaces.find(x=>x.id===editing.id); w.name=st.title; w.icon=st.icon; w.color=st.color; w.glassTint=tintHex; w.glassTintStrength = tintHex ? st.k : null; });
      toast('Page updated.', 'success');
    }else{
      mutate(s=>{
        const id = uid();
        s.workspaces.push({ id, name:st.title, icon:st.icon, color:st.color, glassTint:tintHex, glassTintStrength: tintHex ? st.k : null, order: nextOrder(s.workspaces), createdAt: now() });
        s.activeWorkspaceId = id;
      });
      toast('Page created.', 'success');
    }
    closeModal();
    renderAll();
  });
  if(editing){
    modal.querySelector('#wsDeleteBtn').addEventListener('click', ()=>{
      if(!confirm(`Delete \u201c${editing.name}\u201d? Its groups move to Trash.`)) return;
      mutate(s=>{
        const t = now();
        s.boards.forEach(b=>{ if(b.workspaceId===editing.id && !b.deletedAt) b.deletedAt = t; });
        s.workspaces = s.workspaces.filter(w=>w.id!==editing.id);
        if(s.activeWorkspaceId===editing.id) s.activeWorkspaceId = s.workspaces[0] ? s.workspaces[0].id : null;
      });
      toast('Page deleted. Groups moved to Trash.', 'success');
      closeModal();
      renderAll();
    });
  }
}

/* ================================================================
   READABILITY
   1) Settings, menus and dialogs quietly pick dark or light text based on the
      surface they actually sit on (wallpaper + dimming + glass fill + tint).
   2) The page itself — bookmark names, group titles, the clock — is YOUR
      content, so there Nitrox only asks before it changes anything.
================================================================= */
const _lin = (c)=>{ c /= 255; return c <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4); };
function relLum(r, g, b){ return .2126*_lin(r) + .7152*_lin(g) + .0722*_lin(b); }
function contrastRatio(a, b){ const hi = Math.max(a, b), lo = Math.min(a, b); return (hi + .05) / (lo + .05); }
function parseCssColor(str){
  str = String(str || '').trim();
  const m = str.match(/rgba?\(([^)]+)\)/i);
  if(m){ const p = m[1].split(/[\s,\/]+/).filter(Boolean).map(Number); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1]; }
  const h = NX.color.normHex(str);
  if(h){ const c = NX.color.hexToRgb(h); return [c[0], c[1], c[2], 1]; }
  return null;
}
const INK = {
  dark:  { primary:'#07080C', text:'#07080C', label:'Dark text' },
  light: { primary:'#F5F7FC', text:'#F5F7FC', label:'Light text' },
};

/* average relative luminance of the current wallpaper (cached per wallpaper) */
const wallLumCache = new Map();
async function wallpaperLinLum(w){
  const key = (w && w.type !== 'none') ? wallpaperKey(w) : 'none';
  if(wallLumCache.has(key)) return wallLumCache.get(key);
  let lum = null;
  if(w && w.type !== 'none'){
    const a = await analyzeWallpaper(w);
    if(a) lum = a.lin != null ? a.lin : Math.pow(clamp(a.luma, 0, 1), 2.2);
  }
  if(lum == null){
    const bg = parseCssColor(getComputedStyle(document.body).getPropertyValue('--bg-base')) || (state.settings.theme === 'light' ? [231,235,243,1] : [10,12,18,1]);
    lum = relLum(bg[0], bg[1], bg[2]);
  }
  if(wallLumCache.size > 24) wallLumCache.clear();
  wallLumCache.set(key, lum);
  return lum;
}
function dimmedBackgroundLum(Lw){
  const cs = getComputedStyle(document.body);
  const rgb = (cs.getPropertyValue('--wallpaper-dim-rgb') || '6,7,11').split(',').map(Number);
  const a = clamp((parseFloat(cs.getPropertyValue('--wallpaper-dim-base')) || .5) * (state.settings.wallpaperDimMult ?? 1), 0, 1);
  return Lw * (1 - a) + relLum(rgb[0], rgb[1], rgb[2]) * a;
}
/* luminance under the text of a group card */
async function paneSurfaceLum(){
  const Lbg = dimmedBackgroundLum(await wallpaperLinLum(state.settings.wallpaper));
  const pane = document.querySelector('.pane') || document.querySelector('.topbar');
  if(!pane) return Lbg;
  let [r, g, b, a] = parseCssColor(getComputedStyle(pane).backgroundColor) || [255,255,255,0];
  if(a < .02 && document.body.classList.contains('lg-on') && LG.cfg){        /* shader draws the fill */
    const tr = (getComputedStyle(pane).getPropertyValue('--glass-tint-rgb') || '').trim();
    const rgb = tr ? tr.split(',').map(Number) : [255,255,255];
    const boost = parseFloat(getComputedStyle(pane).getPropertyValue('--glass-tint-boost')) || 1;
    [r, g, b] = rgb; a = Math.min(.97, LG.cfg.baseA * LG.cfg.op * boost);
  }
  return Lbg * (1 - a) + relLum(r, g, b) * a;
}
/* luminance under the text of a dialog / settings panel */
async function modalSurfaceLum(){
  const cs = getComputedStyle(document.body);
  const Lbg0 = dimmedBackgroundLum(await wallpaperLinLum(state.settings.wallpaper));
  const scrim = parseCssColor(cs.getPropertyValue('--scrim')) || [0,0,0,.5];
  const Lbg = Lbg0 * (1 - scrim[3]) + relLum(scrim[0], scrim[1], scrim[2]) * scrim[3];
  const raw = (cs.getPropertyValue('--glass-video-strong-t') || cs.getPropertyValue('--glass-video-strong') || '').trim();
  const f = parseCssColor(raw) || [15,17,24,.5];
  return Lbg * (1 - f[3]) + relLum(f[0], f[1], f[2]) * f[3];
}
function defaultInkLum(){
  const t = parseCssColor(getComputedStyle(document.body).getPropertyValue('--text-primary')) || (state.settings.theme === 'light' ? [27,32,48,1] : [237,239,246,1]);
  return relLum(t[0], t[1], t[2]);
}

/* 1) settings & menus: silent */
let chromeInkToken = 0;
async function applyChromeInk(){
  const token = ++chromeInkToken;
  const L = await modalSurfaceLum();
  if(token !== chromeInkToken) return;
  const def = defaultInkLum();
  const darkL = relLum(18,23,42), lightL = relLum(245,247,252);
  let want = '';
  if(contrastRatio(def, L) < 4.4){
    want = contrastRatio(darkL, L) > contrastRatio(lightL, L) ? 'dark' : 'light';
    /* only override when it actually differs from the theme's own ink */
    const themeIsDark = state.settings.theme !== 'light';
    if((want === 'light' && themeIsDark) || (want === 'dark' && !themeIsDark)) want = '';
  }
  if((document.body.dataset.inkModal || '') !== want){ if(want) document.body.dataset.inkModal = want; else delete document.body.dataset.inkModal; }
}
const scheduleChromeInk = debounce(()=>{ applyChromeInk(); }, 300);

/* 2) the page's own text: ask first */
function colorWithContrast(hex, surfaceL, target){
  const rgb = NX.color.hexToRgb(hex);
  let [h, s, l] = rgbToHsl(...rgb);
  const wantLight = surfaceL < .3;
  for(let i = 0; i < 40; i++){
    const c = NX.color.hexToRgb(hslToHex(h, s, l));
    if(contrastRatio(relLum(c[0], c[1], c[2]), surfaceL) >= target) break;
    l = clamp(l + (wantLight ? .02 : -.02), 0, 1);
  }
  return hslToHex(h, s, l);
}
let contrastPromptEl = null;
function closeContrastPrompt(immediate){
  const el = contrastPromptEl; contrastPromptEl = null;
  clearTimeout(closeContrastPrompt.t);
  if(!el) return;
  if(immediate){ el.remove(); return; }
  el.classList.add('leaving'); setTimeout(()=> el.remove(), 240);
}
function applyPageInk(ink, surfaceL){
  const before = { pageInk:state.settings.pageInk, tile:state.settings.tileTextColor, group:state.settings.groupTextColor, clock:state.settings.clockColor };
  mutate(st=>{
    st.settings.pageInk = ink || null;
    ['tileTextColor','groupTextColor','clockColor'].forEach(k=>{
      const c = NX.color.normHex(st.settings[k]);
      if(c && surfaceL != null) st.settings[k] = colorWithContrast(c, surfaceL, 4.5);
    });
  });
  applyCustomization();
  return before;
}
function restorePageInk(before){
  mutate(st=>{ st.settings.pageInk = before.pageInk || null; st.settings.tileTextColor = before.tile; st.settings.groupTextColor = before.group; st.settings.clockColor = before.clock; });
  applyCustomization();
  document.dispatchEvent(new CustomEvent('nx:settings-changed'));
}
async function runContrastCheck(force){
  const manual = force === true, themeCase = force === 'theme';
  const s = state.settings;
  const mode = s.autoContrast || 'ask';
  if(mode === 'off' && !manual) return;                       /* "Don't check" is respected */
  if(document.querySelector('.modal-backdrop') && !manual && !themeCase) return;
  if(wpPromptEl && !manual && !themeCase){ setTimeout(()=> scheduleContrastCheck(), 4000); return; }
  if(tourEl || obEl) return;
  const L = await paneSurfaceLum();
  /* what colour is the text really? */
  const sample = document.querySelector('.tile-title') || document.querySelector('.pane-title') || document.querySelector('.tc-time');
  const tc = parseCssColor(sample ? getComputedStyle(sample).color : '') || [237,239,246,1];
  const textL = relLum(tc[0], tc[1], tc[2]);
  const ratio = contrastRatio(textL, L);
  const low = ratio < 3.6;
  if(!low && !themeCase){ if(manual) toast('Text already reads well on this background.', 'success'); return; }
  const darkL = relLum(18,23,42), lightL = relLum(245,247,252);
  const ink = contrastRatio(darkL, L) > contrastRatio(lightL, L) ? 'dark' : 'light';
  const sig = [s.theme, wallpaperKey(s.wallpaper || {type:'none'}), s.glassStyle, s.glassTint, (s.glassAlphaMult ?? 1).toFixed(2), s.wallpaperDimMult ?? 1, ink].join('|');
  if(!manual && !themeCase && s.contrastDismissed === sig) return;
  if(mode === 'auto' && !manual){
    if(!low) return;
    const before = applyPageInk(ink, L);
    toast(`Text switched to ${ink} for readability.`, 'info');
    showContrastPrompt({ ink, L, ratio, sig, before, auto:true, low });
    return;
  }
  showContrastPrompt({ ink, L, ratio, sig, before:null, auto:false, low, themeCase });
}
const scheduleContrastCheck = debounce(()=>{ runContrastCheck(false); }, 1800);

function showContrastPrompt({ ink, L, ratio, sig, before, auto, low, themeCase }){
  closeContrastPrompt(true);
  const el = document.createElement('div');
  el.className = 'wp-prompt glass contrast-prompt';
  el.setAttribute('role','dialog');
  const sampleBg = `rgb(${Math.round(255*Math.pow(L, 1/2.2))},${Math.round(255*Math.pow(L, 1/2.2))},${Math.round(255*Math.pow(L, 1/2.2))})`;
  el.innerHTML = `
    <div class="wpp-head">
      <div><strong>${auto ? 'Text adjusted for readability' : 'Text may be hard to read here'}</strong>
      <span>${auto ? `Bookmark names were about ${ratio.toFixed(1)}:1 against this background, so Nitrox switched them to ${INK[ink].label.toLowerCase()}.` : (low ? `Bookmark names are only about ${ratio.toFixed(1)}:1 against this background. ${INK[ink].label} is recommended.` : `You switched modes, so text may sit differently on your background. ${INK[ink].label} is recommended \u2014 pick what looks best.`)}</span></div>
      <button class="wpp-x" data-act="close" aria-label="Dismiss">${ICONS.close}</button>
    </div>
    <div class="wpp-opts">
      <button class="wpp-opt ${auto?'sel':''}" data-act="apply"><span class="ink-chip" style="background:${sampleBg};color:${INK[ink].text}">Aa</span>${INK[ink].label}</button>
      <button class="wpp-opt" data-act="other"><span class="ink-chip" style="background:${sampleBg};color:${INK[ink==='dark'?'light':'dark'].text}">Aa</span>${INK[ink==='dark'?'light':'dark'].label}</button>
      <button class="wpp-opt" data-act="default"><span class="ink-chip" style="background:${sampleBg};color:var(--text-primary)">Aa</span>Theme default</button>
    </div>
    <div class="wpp-foot">
      <button class="wpp-link strong" data-act="${auto?'undo':'keep'}">${auto ? 'Undo' : 'Keep as is'}</button>
      <span class="spacer"></span>
      ${auto ? '<button class="wpp-link" data-act="askmode">Ask first instead</button>' : '<button class="wpp-link" data-act="always">Always adjust</button>'}
      <button class="wpp-link" data-act="never">Don\u2019t check</button>
    </div>`;
  document.body.appendChild(el);
  contrastPromptEl = el;
  let snapshot = before;
  const arm = ()=>{ clearTimeout(closeContrastPrompt.t); closeContrastPrompt.t = setTimeout(()=> closeContrastPrompt(), 18000); };
  arm();
  el.addEventListener('pointerenter', ()=> clearTimeout(closeContrastPrompt.t));
  el.addEventListener('pointerleave', arm);
  el.addEventListener('click', (e)=>{
    const a = e.target.closest('[data-act]'); if(!a) return;
    const k = a.dataset.act;
    if(k === 'apply' || k === 'other' || k === 'default'){
      const pick = k === 'apply' ? ink : (k === 'other' ? (ink === 'dark' ? 'light' : 'dark') : null);
      if(!snapshot) snapshot = applyPageInk(pick, pick ? L : null); else { restorePageInk(snapshot); snapshot = applyPageInk(pick, pick ? L : null); }
      document.dispatchEvent(new CustomEvent('nx:settings-changed'));
      el.querySelectorAll('.wpp-opt').forEach(x=>x.classList.toggle('sel', x === a));
      el.querySelector('[data-act="keep"]')?.setAttribute('data-act','undo');
      const kb = el.querySelector('[data-act="undo"]'); if(kb) kb.textContent = 'Undo';
      arm();
    }else if(k === 'keep'){
      mutate(st=>{ st.settings.contrastDismissed = sig; }); closeContrastPrompt();
    }else if(k === 'undo'){
      if(snapshot) restorePageInk(snapshot);
      mutate(st=>{ st.settings.contrastDismissed = sig; });
      closeContrastPrompt(); toast('Text colors restored.', 'info');
    }else if(k === 'always'){
      if(!snapshot) snapshot = applyPageInk(ink, L);
      mutate(st=>{ st.settings.autoContrast = 'auto'; }); closeContrastPrompt(); toast('Nitrox will adjust text automatically.', 'success');
    }else if(k === 'askmode'){
      mutate(st=>{ st.settings.autoContrast = 'ask'; }); closeContrastPrompt();
    }else if(k === 'never'){
      mutate(st=>{ st.settings.autoContrast = 'off'; }); closeContrastPrompt(); toast('Readability checks are off \u2014 you can turn them back on in Settings \u203a Text & fonts.', 'info');
    }else if(k === 'close'){ closeContrastPrompt(); }
  });
}

/* ================================================================
   FIRST LAUNCH — welcome, start options, and a short guided tour
================================================================= */
let obEl = null, tourEl = null;
function closeOnboarding(){ if(obEl){ obEl.remove(); obEl = null; } }
function finishOnboarding(){
  mutate(s=>{ s.settings.onboarded = true; });
  closeOnboarding();
}
function maybeStartOnboarding(){
  if(state.settings.onboarded) return;
  showWelcome();
}
function obShell(inner, cls){
  closeOnboarding();
  const el = document.createElement('div');
  el.className = 'ob-backdrop';
  el.innerHTML = `<div class="glass ob-card ${cls||''}" role="dialog" aria-modal="true">${inner}</div>`;
  document.body.appendChild(el);
  obEl = el;
  return el.querySelector('.ob-card');
}
function showWelcome(){
  const h = new Date().getHours();
  const card = obShell(`
    <div class="ob-logo"><img src="icons/icon128.png" alt=""></div>
    <p class="ob-kicker">${greetingFor(h)}</p>
    <h1>Welcome to Nitrox</h1>
    <p class="ob-sub">A calmer new tab for everything you save \u2014 pages, groups and bookmarks behind glass. Let\u2019s get you set up; it takes under a minute.</p>
    <div class="field ob-field"><label for="obName">What should we call you? <em>(optional)</em></label>
      <input type="text" id="obName" placeholder="Your name" maxlength="24" autocomplete="off" value="${escapeHtml(state.settings.greetingName||'')}"></div>
    <div class="ob-actions">
      <button class="btn ghost" id="obSkip">Skip setup</button>
      <button class="btn" id="obNext">Get started</button>
    </div>`, 'ob-welcome');
  const name = card.querySelector('#obName');
  const go = ()=>{
    const v = name.value.trim();
    if(v) mutate(s=>{ s.settings.greetingName = v; });
    renderClock();
    showStartOptions();
  };
  card.querySelector('#obNext').addEventListener('click', go);
  name.addEventListener('keydown', e=>{ if(e.key==='Enter'){ e.preventDefault(); go(); } });
  card.querySelector('#obSkip').addEventListener('click', finishOnboarding);
  setTimeout(()=> name.focus(), 120);
}
function showStartOptions(){
  const card = obShell(`
    <p class="ob-kicker">Step 1 of 2</p>
    <h1>How would you like to begin?</h1>
    <div class="ob-options">
      <label class="ob-opt">
        ${ICONS.upload}<strong>Restore a backup</strong><span>Bring everything back from a Nitrox export (.nxbackup).</span>
        <input type="file" accept=".nxbackup,application/json,.json,text/plain" class="file-hidden" id="obBackup">
      </label>
      <label class="ob-opt">
        ${ICONS.download}<strong>Import bookmarks</strong><span>From Chrome, Edge, Firefox or Safari (an exported .html file).</span>
        <input type="file" accept="text/html,.html" class="file-hidden" id="obHtml">
      </label>
      <button class="ob-opt" id="obFresh" type="button">
        ${ICONS.plus}<strong>Start fresh</strong><span>Create your first page and add links as you go.</span>
      </button>
    </div>
    <p class="hint ob-hint">In Chrome: Bookmarks manager \u2192 \u22EE \u2192 <em>Export bookmarks</em>. You can do this any time from Settings \u203a Data &amp; privacy.</p>
    <div class="ob-actions">
      <button class="btn ghost" id="obBack">Back</button>
      <button class="btn ghost" id="obSkip2">Skip for now</button>
    </div>`, 'ob-wide');
  card.querySelector('#obBack').addEventListener('click', showWelcome);
  card.querySelector('#obSkip2').addEventListener('click', finishOnboarding);
  card.querySelector('#obFresh').addEventListener('click', showFreshPage);
  card.querySelector('#obBackup').addEventListener('change', (e)=>{
    const f = e.target.files[0]; if(!f) return;
    finishOnboarding(); importBackupFile(f);
  });
  card.querySelector('#obHtml').addEventListener('change', (e)=>{
    const f = e.target.files[0]; if(!f) return;
    finishOnboarding(); importHtmlBookmarks(f);
  });
}
function showFreshPage(){
  const icons = ['home','briefcase','heart','folder'].filter(k=>ICON_KEYS.includes(k));
  let icon = icons[0] || ICON_KEYS[0];
  const card = obShell(`
    <p class="ob-kicker">Step 2 of 2</p>
    <h1>Name your first page</h1>
    <p class="ob-sub">A page is its own desk \u2014 like Home, Work or School. You can add more any time.</p>
    <div class="field ob-field"><label for="obPage">Page name</label><input type="text" id="obPage" value="Home" maxlength="40" autocomplete="off"></div>
    <div class="field ob-field"><label>Icon</label><div class="icon-grid ob-icons">${icons.map(k=>`<button class="icon-opt ${k===icon?'sel':''}" data-icon="${k}" type="button">${iconSvg(k)}</button>`).join('')}</div></div>
    <div class="settings-row ob-row"><div class="label-block"><strong>Add a starter group</strong><span>An empty \u201cFavorites\u201d card so you can see how it works</span></div><button class="toggle on" id="obStarter" aria-label="Add a starter group"></button></div>
    <div class="ob-actions">
      <button class="btn ghost" id="obBack2">Back</button>
      <button class="btn" id="obCreate">Create page</button>
    </div>`);
  card.querySelectorAll('.icon-opt').forEach(b=> b.addEventListener('click', ()=>{ card.querySelectorAll('.icon-opt').forEach(x=>x.classList.remove('sel')); b.classList.add('sel'); icon = b.dataset.icon; }));
  const starter = card.querySelector('#obStarter');
  starter.addEventListener('click', ()=> starter.classList.toggle('on'));
  card.querySelector('#obBack2').addEventListener('click', showStartOptions);
  const create = ()=>{
    const name = card.querySelector('#obPage').value.trim() || 'Home';
    mutate(s=>{
      const id = uid();
      s.workspaces.push({ id, name, icon, color:null, order:nextOrder(s.workspaces), createdAt:now() });
      s.activeWorkspaceId = id;
      if(starter.classList.contains('on')){
        s.boards.push({ id:uid(), workspaceId:id, title:'Favorites', icon:'heart', tint:null, col:0, order:0, createdAt:now(), deletedAt:null });
      }
    });
    renderAll();
    showTourOffer();
  };
  card.querySelector('#obCreate').addEventListener('click', create);
  card.querySelector('#obPage').addEventListener('keydown', e=>{ if(e.key==='Enter'){ e.preventDefault(); create(); } });
  setTimeout(()=>{ const i = card.querySelector('#obPage'); i.focus(); i.select(); }, 100);
}
function showTourOffer(){
  const card = obShell(`
    <div class="ob-logo ok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></div>
    <h1>You\u2019re all set</h1>
    <p class="ob-sub">Want a 30-second tour of where everything is? You can replay it any time from Settings \u203a Data &amp; privacy.</p>
    <div class="ob-actions">
      <button class="btn ghost" id="obNoTour">No thanks</button>
      <button class="btn" id="obTour">Show me around</button>
    </div>`);
  card.querySelector('#obNoTour').addEventListener('click', finishOnboarding);
  card.querySelector('#obTour').addEventListener('click', ()=>{ finishOnboarding(); startTour(); });
}

/* ---- the tour ---- */
const TOUR_STEPS = [
  { sel:'#workspaceTabs', title:'Pages', body:'Pages are separate desks \u2014 Home, Work, School. Click + to add one, and right-click a tab to edit, reorder or delete it.' },
  { sel:'#boardArea', title:'Groups & bookmarks', body:'Groups hold your links. Hover between cards to slot a new group in. Press A to add a bookmark and G for a new group \u2014 or drag cards to rearrange.' },
  { sel:null, title:'Right-click anything', body:'Right-click a bookmark, a group, a page tab or empty space for quick actions: star, move, blur, duplicate, change wallpaper and more.' },
  { sel:'.web-search-box', alt:'#searchInput', title:'Search', body:'Press / to search. In Settings you can choose whether the top box searches the web or your bookmarks.' },
  { sel:'#btnSettings', title:'Make it yours', body:'Glass styles (try Liquid), wallpapers, fonts, the clock, text colors and more \u2014 all in Settings, which has its own search bar.' },
  { sel:null, title:'Save from any page', body:'Click the Nitrox icon in your toolbar, or right-click any page or link and choose \u201cSave to Nitrox\u201d. Tip: pin the extension so it is always one click away.' },
];
function closeTour(){
  if(!tourEl) return;
  document.removeEventListener('keydown', tourEl._key, true);
  window.removeEventListener('resize', tourEl._resize);
  tourEl.remove(); tourEl = null;
  mutate(s=>{ s.settings.onboarded = true; });
}
function startTour(){
  closeTour(); closeOnboarding(); closeModal();
  const steps = TOUR_STEPS;
  let i = 0;
  const el = document.createElement('div');
  el.className = 'tour';
  el.innerHTML = `<div class="tour-spot" id="tourSpot"></div>
    <div class="glass tour-tip" id="tourTip" role="dialog" aria-live="polite">
      <p class="tour-step" id="tourStep"></p>
      <h3 id="tourTitle"></h3><p id="tourBody"></p>
      <div class="tour-dots" id="tourDots"></div>
      <div class="tour-actions">
        <button class="wpp-link" id="tourSkip">Skip tour</button><span class="spacer"></span>
        <button class="btn ghost" id="tourPrev">Back</button><button class="btn" id="tourNext">Next</button>
      </div></div>`;
  document.body.appendChild(el);
  tourEl = el;
  const spot = el.querySelector('#tourSpot'), tip = el.querySelector('#tourTip');
  const target = (st)=>{
    for(const q of [st.sel, st.alt]){
      if(!q) continue;
      const t = document.querySelector(q);
      if(t && t.getClientRects().length){ const r = t.getBoundingClientRect(); if(r.width > 4 && r.height > 4) return t; }
    }
    return null;
  };
  const render = ()=>{
    const st = steps[i];
    el.querySelector('#tourStep').textContent = `Step ${i+1} of ${steps.length}`;
    el.querySelector('#tourTitle').textContent = st.title;
    el.querySelector('#tourBody').textContent = st.body;
    el.querySelector('#tourDots').innerHTML = steps.map((_,k)=>`<i class="${k===i?'on':''}"></i>`).join('');
    el.querySelector('#tourPrev').style.visibility = i === 0 ? 'hidden' : 'visible';
    el.querySelector('#tourNext').textContent = i === steps.length - 1 ? 'Finish' : 'Next';
    const t = target(st);
    const vw = window.innerWidth, vh = window.innerHeight;
    if(t){
      t.scrollIntoView({ block:'nearest', behavior:'instant' });
      const r = t.getBoundingClientRect(), pad = 8;
      const top = Math.max(4, r.top - pad), left = Math.max(4, r.left - pad);
      const w = Math.min(vw - left - 4, r.width + pad*2), h2 = Math.min(vh - top - 4, r.height + pad*2, vh * .6);
      Object.assign(spot.style, { display:'block', top:top+'px', left:left+'px', width:w+'px', height:h2+'px' });
      const tw = Math.min(340, vw - 24), th = tip.offsetHeight || 190;
      let ty = top + h2 + 14;
      if(ty + th > vh - 12) ty = Math.max(12, top - th - 14);
      if(ty < 12 || ty + th > vh - 12) ty = Math.max(12, vh - th - 16);     /* big target: tuck the card at the bottom */
      let tx = clamp(left + w/2 - tw/2, 12, vw - tw - 12);
      Object.assign(tip.style, { width:tw+'px', left:tx+'px', top:ty+'px', transform:'none' });
    }else{
      spot.style.display = 'none';
      Object.assign(tip.style, { width:Math.min(380, vw - 24)+'px', left:'50%', top:'50%', transform:'translate(-50%,-50%)' });
    }
  };
  const next = ()=>{ if(i >= steps.length - 1){ closeTour(); toast('Enjoy Nitrox!', 'success'); } else { i++; render(); } };
  const prev = ()=>{ if(i > 0){ i--; render(); } };
  el.querySelector('#tourNext').addEventListener('click', next);
  el.querySelector('#tourPrev').addEventListener('click', prev);
  el.querySelector('#tourSkip').addEventListener('click', closeTour);
  el._key = (e)=>{
    if(e.key === 'Escape'){ e.preventDefault(); e.stopPropagation(); closeTour(); }
    else if(e.key === 'ArrowRight' || e.key === 'Enter'){ e.preventDefault(); e.stopPropagation(); next(); }
    else if(e.key === 'ArrowLeft'){ e.preventDefault(); e.stopPropagation(); prev(); }
  };
  document.addEventListener('keydown', el._key, true);
  el._resize = ()=> render();
  window.addEventListener('resize', el._resize);
  render();
  requestAnimationFrame(()=>{ render(); el.querySelector('#tourNext').focus(); });
}
function themeSwitched(){ setTimeout(()=>{ runContrastCheck('theme'); }, 450); }

function updateTrashCountLabel(modal){
  const n = state.boards.filter(b=>b.deletedAt).length + state.bookmarks.filter(b=>b.deletedAt).length;
  const el = modal.querySelector('#trashCountLabel');
  if(el) el.textContent = n===0 ? 'Empty' : `${n} item${n===1?'':'s'} deleted`;
}

/* ================================================================
   TRASH MODAL
================================================================= */
function openTrashModal(){
  const trashedBoards = state.boards.filter(b=>b.deletedAt);
  const trashedBms = state.bookmarks.filter(b=>b.deletedAt);
  const total = trashedBoards.length + trashedBms.length;

  const items = [
    ...trashedBoards.map(b=>({type:'board', item:b})),
    ...trashedBms.map(b=>({type:'bookmark', item:b})),
  ].sort((a,b)=>b.item.deletedAt-a.item.deletedAt);

  const listHtml = total===0 ? `<div class="trash-empty">Trash is empty.</div>` : items.map(({type,item})=>{
    const iconHtml = type==='board' ? iconSvg(item.icon) : ICONS.link;
    const meta = (type==='board'?'Group · ':'Bookmark · ') + timeAgo(item.deletedAt);
    return `<div class="trash-item" data-type="${type}" data-id="${item.id}">
      <div class="ti-icon">${iconHtml}</div>
      <div class="ti-info"><div class="ti-title">${escapeHtml(item.title)}</div><div class="ti-meta">${meta}</div></div>
      <div class="ti-actions">
        <button data-restore title="Restore">${ICONS.restore}</button>
        <button data-purge title="Delete forever">${ICONS.close}</button>
      </div>
    </div>`;
  }).join('');

  const body = `
    <div class="modal-head"><h2>Trash</h2><button class="modal-close" data-close>${ICONS.close}</button></div>
    <div class="trash-list">${listHtml}</div>
    ${total>0 ? `<div class="modal-actions"><button class="btn danger" id="emptyTrashBtn">${ICONS.trash} Empty trash</button></div>` : ''}
  `;
  const modal = openModal(body, true);

  modal.querySelectorAll('[data-restore]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const row = btn.closest('.trash-item');
      const {type, id} = row.dataset;
      mutate(s=>{
        if(type==='board'){
          const b = s.boards.find(x=>x.id===id);
          if(b){ b.deletedAt=null; if(!s.workspaces.some(w=>w.id===b.workspaceId)) b.workspaceId = s.activeWorkspaceId; }
        } else {
          const bm = s.bookmarks.find(x=>x.id===id);
          if(bm){
            bm.deletedAt=null;
            const parent = s.boards.find(x=>x.id===bm.boardId);
            if(parent && parent.deletedAt) parent.deletedAt = null;
          }
        }
      });
      toast('Restored.', 'success');
      openTrashModal();
      renderAll();
    });
  });
  modal.querySelectorAll('[data-purge]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const row = btn.closest('.trash-item');
      const {type, id} = row.dataset;
      if(!confirm('Delete forever? This cannot be undone.')) return;
      mutate(s=>{
        if(type==='board'){ s.boards = s.boards.filter(x=>x.id!==id); s.bookmarks = s.bookmarks.filter(x=>x.boardId!==id); }
        else { s.bookmarks = s.bookmarks.filter(x=>x.id!==id); }
      });
      toast('Deleted permanently.', 'success');
      openTrashModal();
    });
  });
  const emptyBtn = modal.querySelector('#emptyTrashBtn');
  if(emptyBtn){
    emptyBtn.addEventListener('click', ()=>{
      if(!confirm('Empty trash? All items in it will be permanently deleted.')) return;
      mutate(s=>{
        const trashedBoardIds = s.boards.filter(b=>b.deletedAt).map(b=>b.id);
        s.boards = s.boards.filter(b=>!b.deletedAt);
        s.bookmarks = s.bookmarks.filter(bm=> !bm.deletedAt && !trashedBoardIds.includes(bm.boardId));
      });
      toast('Trash emptied.', 'success');
      openTrashModal();
    });
  }
}

/* ================================================================
   IMPORT / EXPORT
================================================================= */
/* ----------------------------------------------------------------
   BACKUP FORMAT

   A backup is a single JSON envelope. It always carries the FULL app
   state: pages, groups, bookmarks, trashed items, every setting, the
   current wallpaper (including uploaded image/video data) and the
   wallpaper history.

   {
     "app": "nitrox",
     "format": "nitrox-backup",
     "formatVersion": 2,
     "appVersion": "1.1.2",
     "createdAt": "<ISO date>",
     "encrypted": true | false,
     "stats": { pages, groups, bookmarks, trashed, hasWallpaperMedia },
     -- when encrypted:false --
     "payload": { ...full state... }
     -- when encrypted:true --
     "cipher": "AES-GCM",
     "kdf": { "name":"PBKDF2", "hash":"SHA-256", "iterations":n, "salt":b64 },
     "iv": b64,
     "data": b64            // AES-GCM ciphertext of the JSON payload
   }
------------------------------------------------------------------- */
const BACKUP_FORMAT = 'nitrox-backup';
const BACKUP_FORMAT_VERSION = 2;
const BACKUP_KDF_ITERATIONS = 250000;

function bytesToB64(bytes){
  let bin = '';
  const chunk = 0x8000;
  for(let i=0;i<bytes.length;i+=chunk){ bin += String.fromCharCode.apply(null, bytes.subarray(i, i+chunk)); }
  return btoa(bin);
}
function b64ToBytes(b64){
  const bin = atob(String(b64||''));
  const out = new Uint8Array(bin.length);
  for(let i=0;i<bin.length;i++) out[i] = bin.charCodeAt(i);
  return out;
}
function hasSubtleCrypto(){
  return !!(window.crypto && window.crypto.subtle && window.crypto.subtle.importKey);
}
async function deriveBackupKey(password, salt, iterations){
  const enc = new TextEncoder();
  const base = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name:'PBKDF2', salt, iterations, hash:'SHA-256' },
    base,
    { name:'AES-GCM', length:256 },
    false,
    ['encrypt','decrypt']
  );
}

function isHeavyWallpaper(w){
  return !!(w && typeof w.value === 'string' && w.value.startsWith('data:'));
}

/* A complete, self-contained snapshot of everything Nitrox keeps. */
function buildBackupPayload(includeMedia){
  const snapshot = JSON.parse(JSON.stringify(state));
  if(!includeMedia && (isHeavyWallpaper(snapshot.settings && snapshot.settings.wallpaper) || (snapshot.settings && snapshot.settings.wallpaper && snapshot.settings.wallpaper.type==='library'))){
    snapshot.settings.wallpaper = { type:'none', value:null };
  }
  if(snapshot.settings) delete snapshot.settings.pendingHeavy;
  return snapshot;
}

function backupStats(payload){
  return {
    pages: (payload.workspaces||[]).length,
    groups: (payload.boards||[]).filter(b=>!b.deletedAt).length,
    bookmarks: (payload.bookmarks||[]).filter(b=>!b.deletedAt).length,
    trashed: (payload.boards||[]).filter(b=>b.deletedAt).length + (payload.bookmarks||[]).filter(b=>b.deletedAt).length,
    wallpaperHistory: ((payload.settings||{}).recentWallpapers||[]).length,
    libraryItems: (payload.wallpaperLibrary||[]).length,
    hasWallpaperMedia: isHeavyWallpaper((payload.settings||{}).wallpaper),
  };
}

/* ---------------------------------------------------------------------------
   NXB2 backup container. Every export is encrypted — the file is opaque binary
   (magic "NXB2" + header + AES-256-GCM ciphertext), so it can't be read or
   edited by hand and only Nitrox can restore it.

     header: magic(4) mode(1) flags(1) kdfIterations(4, big-endian) salt(16) iv(12)
       mode 1 = sealed with Nitrox's built-in key (opens without a password)
       mode 2 = locked with the user's password (PBKDF2-SHA256 -> AES-GCM)
       flags bit 0 = payload is gzip-compressed before encryption
     The header (minus salt/iv) is bound to the ciphertext as AAD, so tampering
     with the mode, flags or iteration count makes decryption fail.

   Older, unencrypted (.json) exports and 1.1-era password envelopes are still
   readable by the importer below.
--------------------------------------------------------------------------- */
const NXB_MAGIC = [0x4e, 0x58, 0x42, 0x32];   /* "NXB2" */
const NXB_SEAL_SECRET = 'nitrox.backup.seal.v2';
const NXB_SEAL_ITERATIONS = 120000;
const NXB_HEADER_LEN = 4 + 1 + 1 + 4 + 16 + 12;

async function gzipBytes(bytes){
  if(typeof CompressionStream === 'undefined') return null;
  try{
    const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip'));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }catch(e){ return null; }
}
async function gunzipBytes(bytes){
  if(typeof DecompressionStream === 'undefined') throw new Error('no-gzip');
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

/* the complete document that gets encrypted */
async function makeBackupDocument(includeMedia){
  const payload = buildBackupPayload(includeMedia);
  if(includeMedia && wpLibrary.length){
    const res = await exportLibrary();
    payload.wallpaperLibrary = res.list;
    if(res.skipped) toast(`${res.skipped} wallpaper${res.skipped>1?'s are':' is'} too large for a backup and left out \u2014 re-add ${res.skipped>1?'them':'it'} after restoring.`, 'info');
  }
  return {
    app: 'nitrox',
    format: BACKUP_FORMAT,
    formatVersion: BACKUP_FORMAT_VERSION,
    appVersion: APP_VERSION,
    stateVersion: payload.version || null,
    createdAt: new Date().toISOString(),
    stats: backupStats(payload),
    payload,
  };
}

async function sealBackup(doc, password){
  if(!hasSubtleCrypto()) throw new Error('no-crypto');
  const raw = new TextEncoder().encode(JSON.stringify(doc));
  let body = raw, flags = 0;
  const gz = await gzipBytes(raw);
  if(gz && gz.length < raw.length){ body = gz; flags |= 1; }
  const mode = password ? 2 : 1;
  const iterations = password ? BACKUP_KDF_ITERATIONS : NXB_SEAL_ITERATIONS;
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const header = new Uint8Array(NXB_HEADER_LEN);
  header.set(NXB_MAGIC, 0);
  header[4] = mode; header[5] = flags;
  new DataView(header.buffer).setUint32(6, iterations, false);
  header.set(salt, 10); header.set(iv, 26);
  const key = await deriveBackupKey(password || NXB_SEAL_SECRET, salt, iterations);
  const cipher = new Uint8Array(await crypto.subtle.encrypt({ name:'AES-GCM', iv, additionalData: header.subarray(0, 10) }, key, body));
  return new Blob([header, cipher], { type:'application/octet-stream' });
}

function isNxb(buf){
  return buf.length > NXB_HEADER_LEN + 16 && NXB_MAGIC.every((b,i)=>buf[i] === b);
}
function parseNxb(buf){
  if(!isNxb(buf)) return null;
  const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  const mode = buf[4], flags = buf[5], iterations = dv.getUint32(6, false);
  if((mode !== 1 && mode !== 2) || iterations < 1000 || iterations > 3000000) return null;
  return { nxb:true, mode, flags, iterations, header: buf.slice(0, 10), salt: buf.slice(10, 26), iv: buf.slice(26, 38), cipher: buf.slice(NXB_HEADER_LEN) };
}
async function openNxb(info, password){
  if(!hasSubtleCrypto()) throw new Error('no-crypto');
  const key = await deriveBackupKey(info.mode === 1 ? NXB_SEAL_SECRET : password, info.salt, info.iterations);
  let plain = new Uint8Array(await crypto.subtle.decrypt({ name:'AES-GCM', iv:info.iv, additionalData:info.header }, key, info.cipher));
  if(info.flags & 1) plain = await gunzipBytes(plain);
  const doc = JSON.parse(new TextDecoder().decode(plain));
  if(!doc || doc.app !== 'nitrox' || !looksLikeLegacyState(doc.payload)) throw new Error('bad-shape');
  return doc;
}

async function decryptBackupEnvelope(envelope, password){
  if(!hasSubtleCrypto()) throw new Error('no-crypto');
  const kdf = envelope.kdf || {};
  const salt = b64ToBytes(kdf.salt);
  const iv = b64ToBytes(envelope.iv);
  const iterations = Number(kdf.iterations) || BACKUP_KDF_ITERATIONS;
  const key = await deriveBackupKey(password, salt, iterations);
  const plainBuf = await crypto.subtle.decrypt({ name:'AES-GCM', iv }, key, b64ToBytes(envelope.data));
  return JSON.parse(new TextDecoder().decode(plainBuf));
}

function downloadTextFile(text, filename, mime){
  const blob = new Blob([text], {type: mime || 'application/json'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url), 1500);
}

/* ---------------------------------------------------------------- export */
function openExportModal(){
  const stats = backupStats(state);
  const hasMedia = wpLibrary.length > 0 || isHeavyWallpaper(state.settings.wallpaper);
  const body = `
    <div class="modal-head"><h2>Export backup</h2><button class="modal-close" data-close>${ICONS.close}</button></div>
    <p class="hint">Saves <strong>everything</strong> on this device: ${stats.pages} page${stats.pages===1?'':'s'}, ${stats.groups} group${stats.groups===1?'':'s'}, ${stats.bookmarks} bookmark${stats.bookmarks===1?'':'s'}${stats.trashed?`, ${stats.trashed} trashed item${stats.trashed===1?'':'s'}`:''}, every appearance and behaviour setting, and your wallpapers.</p>
    <p class="hint" style="margin-top:10px;">Backups are always encrypted.</p>
    <div class="field" style="margin-top:14px;">
      <label>Password (optional)</label>
      <input type="password" id="expPass" placeholder="Leave empty for no password" autocomplete="new-password">
    </div>
    <div class="field">
      <label>Confirm password</label>
      <input type="password" id="expPass2" placeholder="Repeat the password" autocomplete="new-password">
    </div>
    <p class="hint">A password adds extra protection (AES-256-GCM, key stretched with PBKDF2-SHA256, ${BACKUP_KDF_ITERATIONS.toLocaleString()} iterations). If you forget it, there is <strong>no recovery</strong>.</p>
    ${hasMedia ? `<div class="settings-row" style="margin-top:10px;">
      <div class="label-block"><strong>Include my wallpapers</strong><span>Uploaded pictures and videos. Files over 150 MB are left out to keep backups manageable.</span></div>
      <button class="toggle on" id="expMediaToggle" aria-label="Include my wallpapers"></button>
    </div>` : ''}
    <div class="modal-actions">
      <button class="btn ghost" data-close>Cancel</button>
      <button class="btn" id="expGo">${ICONS.download} Export</button>
    </div>
  `;
  const modal = openModal(body);
  const mediaToggle = modal.querySelector('#expMediaToggle');
  if(mediaToggle) mediaToggle.addEventListener('click', ()=> mediaToggle.classList.toggle('on'));
  const go = modal.querySelector('#expGo');
  go.addEventListener('click', async ()=>{
    const p1 = modal.querySelector('#expPass').value;
    const p2 = modal.querySelector('#expPass2').value;
    if(p1 && p1.length < 6){ toast('Use at least 6 characters, or leave the password empty.', 'error'); return; }
    if(p1 !== p2){ toast('The two passwords do not match.', 'error'); return; }
    const includeMedia = mediaToggle ? mediaToggle.classList.contains('on') : true;
    go.disabled = true;
    try{
      const doc = await makeBackupDocument(includeMedia);
      const blob = await sealBackup(doc, p1);
      const stamp = new Date().toISOString().slice(0,10);
      downloadBlobFile(blob, `nitrox-backup-${stamp}${p1?'-locked':''}.nxbackup`);
      closeModal();
      toast(p1 ? 'Password-locked backup exported.' : 'Encrypted backup exported.', 'success');
    }catch(err){
      go.disabled = false;
      toast(err && err.message==='no-crypto' ? 'Encryption is not available in this browser.' : 'Export failed.', 'error');
    }
  });
}
function downloadBlobFile(blob, filename){
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url), 4000);
}

/* ---------------------------------------------------------------- import */
function looksLikeLegacyState(o){
  return o && typeof o==='object' && Array.isArray(o.workspaces) && Array.isArray(o.boards) && Array.isArray(o.bookmarks);
}

function importBackupFile(file){
  if(!file) return;
  const reader = new FileReader();
  reader.onerror = ()=> toast('Could not read that file.', 'error');
  reader.onload = async ()=>{
    const buf = new Uint8Array(reader.result);
    /* 1.2+ backups: opaque, always encrypted */
    if(isNxb(buf)){
      const info = parseNxb(buf);
      if(!info){ toast('This backup file is damaged.', 'error'); return; }
      if(info.mode === 1){
        try{ const doc = await openNxb(info, null); openRestoreModal(doc.payload, doc); }
        catch(err){ toast(err && err.message==='no-crypto' ? 'Decryption is not available in this browser.' : 'This backup is damaged or comes from an incompatible version.', 'error'); }
        return;
      }
      openPasswordPrompt(info);
      return;
    }
    /* older exports: plain JSON, or the 1.1 password envelope */
    let envelope;
    try{ envelope = JSON.parse(new TextDecoder().decode(buf)); }
    catch(e){ toast("That doesn't look like a Nitrox backup.", 'error'); return; }
    if(envelope && envelope.encrypted){
      if(!envelope.data || !envelope.iv || !envelope.kdf){ toast('This encrypted backup is incomplete.', 'error'); return; }
      openPasswordPrompt(envelope);
      return;
    }
    const payload = envelope && envelope.payload ? envelope.payload : envelope;
    if(!looksLikeLegacyState(payload)){ toast("That file doesn't look like a Nitrox backup.", 'error'); return; }
    openRestoreModal(payload, envelope && envelope.format===BACKUP_FORMAT ? envelope : null);
  };
  reader.readAsArrayBuffer(file);
}

function openPasswordPrompt(envelope){
  const when = envelope.createdAt ? new Date(envelope.createdAt).toLocaleString() : null;
  const body = `
    <div class="modal-head"><h2>Encrypted backup</h2><button class="modal-close" data-close>${ICONS.close}</button></div>
    <p class="hint">${when?`Created ${escapeHtml(when)}${envelope.appVersion?` \u00b7 Nitrox v${escapeHtml(envelope.appVersion)}`:''}. `:''}This backup is locked with a password \u2014 enter the one you chose when exporting it.</p>
    <div class="field" style="margin-top:14px;">
      <label>Password</label>
      <input type="password" id="impPass" placeholder="Backup password" autocomplete="current-password">
    </div>
    <div class="modal-actions">
      <button class="btn ghost" data-close>Cancel</button>
      <button class="btn" id="impUnlock">${ICONS.lock} Unlock</button>
    </div>
  `;
  const modal = openModal(body);
  const input = modal.querySelector('#impPass');
  const btn = modal.querySelector('#impUnlock');
  setTimeout(()=>input.focus(), 50);
  const unlock = async ()=>{
    const pass = input.value;
    if(!pass){ toast('Enter the backup password.', 'error'); return; }
    btn.disabled = true;
    try{
      if(envelope.nxb){
        const doc = await openNxb(envelope, pass);
        openRestoreModal(doc.payload, doc);
      }else{
        const payload = await decryptBackupEnvelope(envelope, pass);
        if(!looksLikeLegacyState(payload)) throw new Error('bad-shape');
        openRestoreModal(payload, envelope);
      }
    }catch(err){
      btn.disabled = false;
      toast(err && err.message==='no-crypto' ? 'Decryption is not available in this browser.' : 'Wrong password, or the file is damaged.', 'error');
    }
  };
  btn.addEventListener('click', unlock);
  input.addEventListener('keydown', e=>{ if(e.key==='Enter'){ e.preventDefault(); unlock(); } });
}

function openRestoreModal(payload, envelope){
  const stats = backupStats(payload);
  const when = envelope && envelope.createdAt ? new Date(envelope.createdAt).toLocaleString() : null;
  const body = `
    <div class="modal-head"><h2>Restore backup</h2><button class="modal-close" data-close>${ICONS.close}</button></div>
    <p class="hint">${when?`Created ${escapeHtml(when)} \u00b7 `:''}${stats.pages} page${stats.pages===1?'':'s'}, ${stats.groups} group${stats.groups===1?'':'s'}, ${stats.bookmarks} bookmark${stats.bookmarks===1?'':'s'}${stats.trashed?`, ${stats.trashed} in trash`:''}${stats.hasWallpaperMedia?' \u00b7 includes an uploaded wallpaper':''}.</p>
    <div class="settings-row block" style="margin-top:14px;">
      <div class="label-block" style="margin-bottom:8px;"><strong>Full restore</strong><span>Replace everything on this device with the backup \u2014 pages, groups, links, trash, all settings, wallpaper and wallpaper history</span></div>
      <button class="btn" id="restoreFull" style="width:100%;">${ICONS.restore} Replace everything</button>
    </div>
    <div class="settings-row block">
      <div class="label-block" style="margin-bottom:8px;"><strong>Merge</strong><span>Keep what you have and add the backup's pages, groups and links alongside it. Settings and wallpaper stay as they are.</span></div>
      <button class="btn ghost" id="restoreMerge" style="width:100%;">${ICONS.plus} Merge into library</button>
    </div>
    <div class="modal-actions"><button class="btn ghost" data-close>Cancel</button></div>
  `;
  const modal = openModal(body);
  modal.querySelector('#restoreFull').addEventListener('click', ()=>{
    if(!confirm('Full restore replaces every page, group, bookmark and setting currently on this device. Continue?')) return;
    restoreFullBackup(payload);
  });
  modal.querySelector('#restoreMerge').addEventListener('click', ()=> mergeBackup(payload));
}

async function restoreFullBackup(payload){
  const copy = JSON.parse(JSON.stringify(payload));
  const lib = copy.wallpaperLibrary; delete copy.wallpaperLibrary;
  state = normalizeState(copy);
  if(Array.isArray(lib)) await importLibrary(lib);
  else if(state.settings.wallpaper && state.settings.wallpaper.type==='library') state.settings.wallpaper = { ...DEFAULT_WALLPAPER };
  await persist();
  applyTheme(); applyPrivacy(); applyCustomizationNow(); applyWallpaper();
  closeModal();
  renderAll();
  publishMenuIndex();
  migrateInlineWallpaper().then(ok=>{ if(ok) applyWallpaper(); });
  toast('Backup restored \u2014 everything is back.', 'success');
}

async function mergeLibrary(list){
  let added = 0;
  for(const it of (Array.isArray(list) ? list : [])){
    if(!it || !it.id || typeof it.data !== 'string' || wpLibrary.some(x=>x.id===it.id) || wpLibrary.length >= LIB_MAX) continue;
    try{
      const blob = await (await fetch(it.data)).blob();
      if(await idbSet(libBlobKey(it.id), blob)){ wpLibrary.push({ id:it.id, kind:it.kind, name:it.name, thumb:it.thumb, added:it.added }); added++; }
    }catch(e){}
  }
  if(added) await saveWpLibraryIndex();
  return added;
}
function mergeBackup(data){
  mergeLibrary(data.wallpaperLibrary);
  mutate(s=>{
    const wsMap = {};
    (data.workspaces||[]).forEach(w=>{
      const id = uid(); wsMap[w.id]=id;
      s.workspaces.push({...w, id, icon: ICON_LIB[w.icon] ? w.icon : 'folder', order: nextOrder(s.workspaces)});
    });
    const boardMap = {};
    (data.boards||[]).forEach(b=>{
      const id = uid(); boardMap[b.id]=id;
      const workspaceId = wsMap[b.workspaceId] || s.activeWorkspaceId || (s.workspaces[0] && s.workspaces[0].id);
      if(!workspaceId) return;
      s.boards.push({...b, id, icon: ICON_LIB[b.icon] ? b.icon : 'folder', workspaceId, col: Number.isInteger(b.col)?b.col:0, order: nextOrder(s.boards.filter(x=>x.workspaceId===workspaceId))});
    });
    (data.bookmarks||[]).forEach(bm=>{
      if(!boardMap[bm.boardId]) return;
      s.bookmarks.push({...bm, id:uid(), boardId: boardMap[bm.boardId], order: nextOrder(s.bookmarks.filter(x=>x.boardId===boardMap[bm.boardId]))});
    });
    /* wallpaper history is additive and cheap to keep */
    const incoming = ((data.settings||{}).recentWallpapers)||[];
    if(incoming.length){
      const seen = new Set((s.settings.recentWallpapers||[]).map(wallpaperKey));
      const merged = (s.settings.recentWallpapers||[]).slice();
      incoming.forEach(w=>{ if(w && !seen.has(wallpaperKey(w))){ seen.add(wallpaperKey(w)); merged.push({type:w.type, value:w.value}); } });
      s.settings.recentWallpapers = merged.slice(0, MAX_RECENT_WALLPAPERS);
    }
    if(!s.activeWorkspaceId && s.workspaces.length) s.activeWorkspaceId = s.workspaces[0].id;
  });
  closeModal();
  renderAll();
  toast('Merge complete.', 'success');
}

function importHtmlBookmarks(file){
  if(!file) return;
  if(!state.activeWorkspaceId){ toast('Create a page first.', 'error'); return; }
  const reader = new FileReader();
  reader.onload = ()=>{
    try{
      const doc = new DOMParser().parseFromString(reader.result, 'text/html');
      const created = { boards:0, bookmarks:0 };
      const targetWs = state.activeWorkspaceId;
      let importBoardId = null;

      function ensureImportBoard(){
        if(importBoardId) return importBoardId;
        importBoardId = uid();
        mutate(s=>{
          s.boards.push({ id:importBoardId, workspaceId:targetWs, title:'Imported Bookmarks', icon:'inbox', tint:null, col:0, order:nextOrder(boardsForActiveWs()), createdAt:now(), deletedAt:null });
        });
        created.boards++;
        return importBoardId;
      }

      function walk(node, currentBoardId){
        let child = node.firstElementChild;
        while(child){
          const tag = child.tagName;
          if(tag==='DT'){
            const h3 = child.querySelector(':scope > H3');
            const a = child.querySelector(':scope > A');
            if(h3){
              const newId = uid();
              mutate(s=>{
                s.boards.push({ id:newId, workspaceId:targetWs, title:h3.textContent.trim()||'Imported', icon:'folder', tint:null, col:created.boards % 3, order:nextOrder(boardsForActiveWs()), createdAt:now(), deletedAt:null });
              });
              created.boards++;
              const nextDl = child.querySelector(':scope > DL');
              if(nextDl) walk(nextDl, newId);
            } else if(a){
              const href = a.getAttribute('href');
              if(href && /^https?:/i.test(href)){
                const boardId = currentBoardId || ensureImportBoard();
                mutate(s=>{
                  s.bookmarks.push({ id:uid(), boardId, title:a.textContent.trim()||titleFromDomain(href), url:href, note:'', starred:false, order:nextOrder(bookmarksForBoard(boardId)), createdAt:now(), deletedAt:null });
                });
                created.bookmarks++;
              }
            }
          } else if(tag==='DL'){
            walk(child, currentBoardId);
          }
          child = child.nextElementSibling;
        }
      }
      walk(doc.body, null);
      if(created.bookmarks===0 && created.boards===0){
        toast('No bookmarks found in that file.', 'error');
      }else{
        toast(`Imported ${created.bookmarks} bookmark${created.bookmarks===1?'':'s'} into ${created.boards} group${created.boards===1?'':'s'}.`, 'success');
      }
      closeModal();
      renderAll();
    }catch(err){
      toast('Could not parse that bookmarks file.', 'error');
    }
  };
  reader.readAsText(file);
}

/* ================================================================
   QUICK ADD (keyboard only — no floating button)
================================================================= */
function openQuickAdd(){
  if(!state.activeWorkspaceId || state.workspaces.length===0){
    toast('Create a page first.', 'error');
    openWorkspaceEditModal(null);
    return;
  }
  const boards = boardsForActiveWs();
  if(boards.length===0){
    toast('Create a group first.', 'error');
    openBoardEditModal(null, {col:0, index:0});
    return;
  }
  openBookmarkEditModal(null, boards[0].id);
}

/* ================================================================
   SEARCH / FILTER WIRING
================================================================= */
/* The top-bar box either searches the web or filters bookmarks */
function applyTopSearchMode(reset){
  const web = document.getElementById('webSearchInput'), bm = document.getElementById('searchInput');
  if(!web || !bm) return;
  const mode = state.settings.topSearchMode === 'bookmarks';
  web.placeholder = mode ? 'Search bookmarks…' : 'Search the web…';
  web.setAttribute('aria-label', mode ? 'Search bookmarks' : 'Search the web');
  if(reset){
    web.value = ''; bm.value = '';
    if(ui.search){ ui.search = ''; renderBoardGrid(); }
  }
}
function wireSearchAndFilters(){
  const input = document.getElementById('searchInput');
  input.addEventListener('input', debounce(()=>{ ui.search = input.value.trim(); renderBoardGrid(); }, 180));
  input.addEventListener('keydown', (e)=>{ if(e.key==='Escape'){ input.value=''; ui.search=''; input.blur(); renderBoardGrid(); } });
  document.getElementById('chipRow').addEventListener('click', (e)=>{
    const chip = e.target.closest('.chip');
    if(!chip) return;
    document.querySelectorAll('.chip').forEach(c=>c.classList.remove('active'));
    chip.classList.add('active');
    ui.filter = chip.dataset.filter;
    renderBoardGrid();
  });
}

/* ================================================================
   GLOBAL WIRING
================================================================= */
function wireGlobal(){
  document.getElementById('brandBtn').addEventListener('click', (e)=>{
    e.stopPropagation();
    if(openMenuEl){ closeOpenMenu(); return; }
    openQuickMenu(e.currentTarget);
  });
  document.getElementById('btnSettings').addEventListener('click', ()=> openSettingsModal());
  document.getElementById('btnTheme').addEventListener('click', ()=>{
    mutate(s=>{ s.settings.theme = s.settings.theme==='dark'?'light':'dark'; });
    applyTheme(); themeSwitched();
  });
  const topBm = ()=> state.settings.topSearchMode === 'bookmarks';
  document.getElementById('webSearchInput').addEventListener('input', debounce((e)=>{
    if(!topBm()) return;
    ui.search = e.target.value.trim(); renderBoardGrid();
  }, 160));
  document.getElementById('webSearchInput').addEventListener('keydown', (e)=>{
    if(topBm()){
      if(e.key === 'Escape'){ e.target.value = ''; ui.search = ''; e.target.blur(); renderBoardGrid(); }
      else if(e.key === 'Enter'){ const a = document.querySelector('.tile a, .tile[data-url]'); const t = document.querySelector('.tile'); if(t){ const bm = state.bookmarks.find(b=>b.id===t.dataset.bm); if(bm) openLink(bm.url, 'default'); } }
      return;
    }
    if(e.key!=='Enter') return;
    const q = e.target.value.trim();
    if(!q) return;
    const engine = SEARCH_ENGINES.find(x=>x.id===state.settings.searchEngine) || SEARCH_ENGINES[0];
    window.open(engine.url + encodeURIComponent(q), state.settings.openInNewTab ? '_blank' : '_self');
    e.target.value = '';
    e.target.blur();
  });
  document.addEventListener('keydown', (e)=>{
    const tag = (e.target.tagName||'').toLowerCase();
    if(tag==='input' || tag==='textarea' || e.metaKey || e.ctrlKey || e.altKey) return;
    if(document.querySelector('.modal-backdrop')) return;
    if(e.key==='a' || e.key==='A'){ openQuickAdd(); }
    if(e.key==='g' || e.key==='G'){ openBoardEditModal(null, {col:0, index:0}); }
    if(e.key==='p' || e.key==='P'){ mutate(s=>{ s.settings.privacy = !s.settings.privacy; }); applyPrivacy(); }
    if(e.key==='/'){ e.preventDefault(); (topBm() && !document.body.classList.contains('hide-web-search') ? document.getElementById('webSearchInput') : document.getElementById('searchInput')).focus(); }
  });
  wireTileActivation();
  document.addEventListener('visibilitychange', syncBackgroundMotion);
  window.addEventListener('pageshow', syncBackgroundMotion);
  /* hard release on unload so the decoder and blob URL never leak */
  window.addEventListener('pagehide', releaseWallpaperVideo);

  window.addEventListener('resize', debounce(()=>{
    if(activeDrag || document.querySelector('.modal-backdrop')) return;
    if(fitColumns(columnCount()) !== lastRenderedCols) renderBoardGrid();
  }, 200));
  scheduleClockTick();
}

/* ================================================================
   TILE ACTIVATION

   Why this exists: on a new-tab override page Chrome starts with the caret in
   the omnibox, not in the document. The first press inside the page is spent
   handing focus to the document, and the resulting native anchor activation
   is frequently dropped — which is exactly the "I have to click a bookmark
   twice" symptom. Driving navigation from pointerup instead of relying on the
   synthesised click makes the very first press count.

   Delegated on document, so it survives every board re-render. Guards:
   - left button only, and never while a drag is in flight
   - the pointer must go down and come up on the same link, within a few px,
     so a drag or a slip still cancels
   - modifier / middle clicks fall through to the browser's own handling
     (open in new tab, new window, download, ...)
   - the native click that follows is swallowed for a moment so a link can
     never be opened twice.
================================================================= */
function wireTileActivation(){
  let down = null;
  let openedAt = 0;

  const linkFrom = (t)=>{
    if(!t || !t.closest) return null;
    const direct = t.closest('.tile a[href]');
    if(direct) return direct;
    /* clicking the tile body (padding, gaps, star badge, ...) should open too —
       only the drag handle and the action buttons stay non-navigating */
    const tile = t.closest('.tile');
    if(!tile) return null;
    if(t.closest('.tile-handle') || t.closest('.tile-actions') || t.closest('button')) return null;
    return tile.querySelector('.tile-info[href]') || tile.querySelector('.tile-favicon[href]');
  };

  document.addEventListener('pointerdown', (e)=>{
    down = null;
    if(e.button !== 0 || e.isPrimary === false) return;
    const a = linkFrom(e.target);
    if(!a) return;
    down = { a, x:e.clientX, y:e.clientY, id:e.pointerId };
  }, true);

  document.addEventListener('pointerup', (e)=>{
    const d = down; down = null;
    if(!d || e.button !== 0) return;
    if(d.id !== undefined && e.pointerId !== d.id) return;
    if(document.body.classList.contains('is-dragging')) return;
    if(Math.abs(e.clientX - d.x) > 5 || Math.abs(e.clientY - d.y) > 5) return;
    if(linkFrom(e.target) !== d.a) return;
    /* let the browser handle its own shortcuts */
    if(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const href = d.a.getAttribute('href');
    if(!href || /^\s*javascript:/i.test(href)) return;
    e.preventDefault();
    openedAt = Date.now();
    if(d.a.target === '_blank') window.open(d.a.href, '_blank', 'noopener');
    else window.location.href = d.a.href;
  }, true);

  /* swallow the native click that Chrome may still synthesise for the same
     press, so the bookmark is never opened twice */
  document.addEventListener('click', (e)=>{
    if(!linkFrom(e.target)) return;
    if(Date.now() - openedAt < 800){ e.preventDefault(); e.stopPropagation(); }
  }, true);
}



/* ================================================================
   MAIN
================================================================= */
function renderAll(){
  renderWorkspaceTabs();
  renderBoardGrid();
}

async function boot(){
  try{
    await loadState();
    applyTheme();
    applyPrivacy();
    applyCustomizationNow();
    applyWallpaper();
    syncBackgroundMotion();
    await drainQueue();
    wireGlobal();
    wireWallpaperDrop();
    wireContextMenu();
    wireExternalSaves();
    publishMenuIndex();
    wireSearchAndFilters();
    renderAll();
    setTimeout(maybeStartOnboarding, 450);
    setTimeout(()=>{ contrastArmed = true; scheduleChromeInk(); }, 2500);
    /* off the critical path: tidy up an old inline wallpaper in the background */
    setTimeout(()=>{ migrateInlineWallpaper().then(ok=>{ if(ok) applyWallpaper(); }); }, 1200);
  }catch(err){
    console.error('NITROX failed to start', err);
    const area = document.getElementById('boardArea');
    if(area) area.innerHTML = `<div class="empty-state"><h3>Something went wrong</h3><p>Reload the tab. If it keeps happening, reset NITROX from Settings.</p></div>`;
  }
}
boot();

})();
