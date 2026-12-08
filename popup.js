(function(){
"use strict";

/* The toolbar popup only READS the Nitrox database (to list groups and spot
   duplicates, and to borrow the user's theme). Saving goes through the
   chrome.storage.local queue ("nitroxQueue") that any open Nitrox tab merges
   live — writing the database from here could be overwritten by a new-tab
   page that still holds its own older copy. */
const DB_NAME = 'nitrox-db';
const STORE = 'kv';
const LS_KEY = 'nitrox-state-v1';

const $ = id => document.getElementById(id);
const uid = ()=> (crypto.randomUUID ? crypto.randomUUID() : 'id-' + Date.now() + '-' + Math.random().toString(16).slice(2));

function openDB(){
  return new Promise(resolve=>{
    if(!('indexedDB' in window)){ resolve(null); return; }
    try{
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = ()=>{ req.result.createObjectStore(STORE, {keyPath:'key'}); };
      req.onsuccess = ()=> resolve(req.result);
      req.onerror = ()=> resolve(null);
    }catch(e){ resolve(null); }
  });
}
function idbGet(db, key){
  return new Promise(resolve=>{
    if(!db) return resolve(undefined);
    try{
      const r = db.transaction(STORE, 'readonly').objectStore(STORE).get(key);
      r.onsuccess = ()=> resolve(r.result ? r.result.value : undefined);
      r.onerror = ()=> resolve(undefined);
    }catch(e){ resolve(undefined); }
  });
}
function lsGet(){
  try{ const raw = localStorage.getItem(LS_KEY); return raw ? JSON.parse(raw) : undefined; }catch(e){ return undefined; }
}
async function loadState(){
  const db = await openDB();
  let st = await idbGet(db, 'app-state');
  if(!st) st = lsGet();
  if(!st || typeof st !== 'object') st = {};
  st.settings = st.settings || {};
  st.workspaces = Array.isArray(st.workspaces) ? st.workspaces : [];
  st.boards = Array.isArray(st.boards) ? st.boards : [];
  st.bookmarks = Array.isArray(st.bookmarks) ? st.bookmarks : [];
  return st;
}

function applyLook(settings){
  document.body.setAttribute('data-theme', settings.theme === 'light' ? 'light' : 'dark');
  const ok = c => /^#[0-9a-f]{6}$/i.test(c || '');
  if(ok(settings.accent)){
    document.documentElement.style.setProperty('--accent', settings.accent);
    /* readable text on whatever accent the user picked */
    const n = parseInt(settings.accent.slice(1), 16), r = n>>16, g = (n>>8)&255, b = n&255;
    const lum = (0.2126*r + 0.7152*g + 0.0722*b) / 255;
    document.documentElement.style.setProperty('--accent-ink', lum > .6 ? '#0b0d14' : '#ffffff');
  }
  if(ok(settings.accentWarm)) document.documentElement.style.setProperty('--accent-warm', settings.accentWarm);
}

function hostOf(url){ try{ return new URL(url).host.replace(/^www\./,''); }catch(e){ return url; } }
function sameUrl(a, b){
  const n = u => { try{ const x = new URL(u); x.hash = ''; return x.href.replace(/\/$/,''); }catch(e){ return String(u).replace(/\/$/,''); } };
  return n(a) === n(b);
}

let state = null, tab = null, existing = null;

function fillSelect(){
  const sel = $('boardSelect');
  sel.innerHTML = '';
  const spaces = state.workspaces.slice().sort((a,b)=>(a.order??0)-(b.order??0));
  const multi = spaces.length > 1;
  let preferred = null;
  spaces.forEach(ws=>{
    const boards = state.boards.filter(b=>b.workspaceId===ws.id && !b.deletedAt).sort((a,b)=>(a.col??0)-(b.col??0)||(a.order??0)-(b.order??0));
    const host = multi ? Object.assign(document.createElement('optgroup'), { label: ws.name }) : sel;
    boards.forEach(b=>{
      const o = document.createElement('option'); o.value = b.id; o.textContent = b.title; host.appendChild(o);
      if(!preferred && ws.id === state.activeWorkspaceId) preferred = b.id;
    });
    const nw = document.createElement('option'); nw.value = '__new__:' + ws.id; nw.textContent = '+ New group' + (multi ? ' in ' + ws.name : '…'); host.appendChild(nw);
    if(multi) sel.appendChild(host);
  });
  if(!spaces.length){
    const o = document.createElement('option'); o.value = '__new__:'; o.textContent = 'Bookmarks (new group)'; sel.appendChild(o);
  }
  /* remember where the last one went */
  const want = (state.__lastBoard && Array.from(sel.options).some(o=>o.value===state.__lastBoard)) ? state.__lastBoard : (existing ? existing.boardId : preferred);
  if(want && Array.from(sel.options).some(o=>o.value===want)) sel.value = want;
  NX.enhanceSelects(document);
  NX.syncSelect(sel);
  syncNewRow();
}
function syncNewRow(){
  const isNew = $('boardSelect').value.startsWith('__new__');
  $('newBoardRow').classList.toggle('show', isNew);
  if(isNew) setTimeout(()=> $('newBoardInput').focus(), 30);
}

async function init(){
  state = await loadState();
  applyLook(state.settings);
  try{ const got = await chrome.storage.local.get('nitroxMenu'); state.__lastBoard = got.nitroxMenu && got.nitroxMenu.last; }catch(e){}

  let tabs = [];
  try{ tabs = await chrome.tabs.query({ active:true, currentWindow:true }); }catch(e){}
  tab = tabs[0] || null;
  $('openBtn').addEventListener('click', openNitrox);
  $('openBtn2').addEventListener('click', openNitrox);

  if(!tab || !/^(https?|ftp|file):/i.test(tab.url || '')){ document.body.classList.add('unsupported'); $('subtitle').textContent = 'Nothing to save here'; return; }

  $('titleInput').value = tab.title || hostOf(tab.url);
  $('hostLine').textContent = hostOf(tab.url);
  const fav = $('fav');
  const icon = tab.favIconUrl || ('https://www.google.com/s2/favicons?domain=' + encodeURIComponent(hostOf(tab.url)) + '&sz=64');
  const img = new Image();
  img.onload = ()=>{ fav.textContent = ''; fav.appendChild(img); };
  img.onerror = ()=>{ fav.textContent = (hostOf(tab.url)[0] || 'N').toUpperCase(); };
  img.src = icon;
  fav.textContent = (hostOf(tab.url)[0] || 'N').toUpperCase();

  existing = state.bookmarks.find(b=>!b.deletedAt && sameUrl(b.url, tab.url)) || null;
  if(existing){
    const board = state.boards.find(b=>b.id===existing.boardId);
    $('dupeText').textContent = 'Already saved' + (board ? ' in \u201c' + board.title + '\u201d' : '') + '. You can save another copy.';
    $('dupeNote').classList.add('show');
    $('saveLabel').textContent = 'Save another copy';
  }
  fillSelect();
  $('boardSelect').addEventListener('change', syncNewRow);
  $('saveBtn').disabled = false;
  $('titleInput').addEventListener('focus', e=> e.target.select());
  document.addEventListener('keydown', e=>{
    if(e.key === 'Enter' && !e.shiftKey && !document.querySelector('.nx-pop')){ e.preventDefault(); save(); }
  });
  $('saveBtn').addEventListener('click', save);
}

function openNitrox(){
  try{ chrome.tabs.create({}); }catch(e){}
  window.close();
}

function setStatus(text, kind){
  const el = $('status'); el.textContent = text || ''; el.className = 'status' + (kind ? ' ' + kind : '');
}

async function save(){
  const btn = $('saveBtn');
  if(btn.disabled || !tab) return;
  const title = ($('titleInput').value || '').trim() || tab.title || tab.url;
  const sel = $('boardSelect').value;
  const defaultWs = state.activeWorkspaceId || (state.workspaces[0] && state.workspaces[0].id) || null;
  const item = { id: uid(), url: tab.url, title, ts: Date.now() };
  if(sel.startsWith('__new__')){
    const name = ($('newBoardInput').value || '').trim();
    if(!name){ setStatus('Name the new group first.', 'error'); $('newBoardInput').focus(); return; }
    item.newBoardTitle = name;
    item.workspaceId = sel.split(':')[1] || defaultWs;
  }else if(sel){
    item.boardId = sel;
  }else{
    item.newBoardTitle = 'Bookmarks'; item.workspaceId = defaultWs;
  }
  btn.disabled = true; setStatus('');
  try{
    const got = await chrome.storage.local.get(['nitroxQueue', 'nitroxMenu']);
    const q = Array.isArray(got.nitroxQueue) ? got.nitroxQueue : [];
    q.push(item);
    const toSet = { nitroxQueue: q };
    if(item.boardId){ const idx = got.nitroxMenu || {}; idx.last = item.boardId; toSet.nitroxMenu = idx; }
    await chrome.storage.local.set(toSet);
    btn.classList.add('done');
    $('saveLabel').textContent = 'Saved';
    $('saveIcon').innerHTML = '<path d="M20 6 9 17l-5-5"/>';
    setTimeout(()=> window.close(), 650);
  }catch(e){
    setStatus('Could not save — try again.', 'error');
    btn.disabled = false;
  }
}

init();
})();
