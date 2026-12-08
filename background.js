/* Nitrox background worker — right-click "Save to Nitrox" on any page or link.

   The bookmark database lives in the new-tab page's IndexedDB, and a new-tab
   page that is already open holds its own in-memory copy. Writing to that DB
   from here would be silently overwritten the next time the open tab saves,
   so instead saves go into a small queue in chrome.storage.local
   ("nitroxQueue"). Any open Nitrox tab merges the queue live; otherwise it is
   merged the next time a Nitrox tab opens. Nothing is ever lost either way.

   The page also publishes a light index of the user's groups ("nitroxMenu")
   so the right-click submenu can list them. */

const QUEUE_KEY = 'nitroxQueue';
const MENU_KEY = 'nitroxMenu';
const ROOT_ID = 'nx-root';
const QUICK_ID = 'nx-quick';
const GROUP_PREFIX = 'nx-b:';
const CONTEXTS = ['page', 'selection', 'link'];
const MAX_GROUP_ITEMS = 24;

function uid(){
  return (crypto.randomUUID ? crypto.randomUUID() : 'id-' + Date.now() + '-' + Math.random().toString(16).slice(2));
}
function clip(s, n){ s = String(s || ''); return s.length > n ? s.slice(0, n - 1) + '\u2026' : s; }

let menuBuild = Promise.resolve();
function rebuildMenus(){
  menuBuild = menuBuild.then(doRebuild).catch(()=>{});
  return menuBuild;
}

async function doRebuild(){
  const data = await chrome.storage.local.get(MENU_KEY);
  const idx = data[MENU_KEY] || { groups: [], last: null, pages: 0 };
  const groups = Array.isArray(idx.groups) ? idx.groups.slice(0, MAX_GROUP_ITEMS) : [];
  await new Promise(res => chrome.contextMenus.removeAll(res));

  const make = (props) => new Promise(res => {
    chrome.contextMenus.create(props, () => { void chrome.runtime.lastError; res(); });
  });

  if(!groups.length){
    await make({ id: QUICK_ID, title: 'Save to Nitrox', contexts: CONTEXTS });
    return;
  }

  const last = groups.find(g => g.id === idx.last) || groups.find(g => g.active) || groups[0];
  await make({ id: ROOT_ID, title: 'Save to Nitrox', contexts: CONTEXTS });
  await make({ id: QUICK_ID, parentId: ROOT_ID, title: 'Quick save to \u201c' + clip(last.title, 28) + '\u201d', contexts: CONTEXTS });
  await make({ id: 'nx-sep', parentId: ROOT_ID, type: 'separator', contexts: CONTEXTS });

  const multiPage = (idx.pages || 0) > 1;
  let lastPage = null;
  for(const g of groups){
    if(multiPage && g.wsName !== lastPage){
      lastPage = g.wsName;
      await make({ id: 'nx-h:' + (g.wsId || g.wsName), parentId: ROOT_ID, title: clip(g.wsName || 'Page', 30), enabled: false, contexts: CONTEXTS });
    }
    await make({ id: GROUP_PREFIX + g.id, parentId: ROOT_ID, title: clip(g.title || 'Untitled group', 40), contexts: CONTEXTS });
  }
}

let queueChain = Promise.resolve();
function enqueue(item){
  queueChain = queueChain.then(async () => {
    const data = await chrome.storage.local.get(QUEUE_KEY);
    const q = Array.isArray(data[QUEUE_KEY]) ? data[QUEUE_KEY] : [];
    q.push(item);
    await chrome.storage.local.set({ [QUEUE_KEY]: q });
  }).catch(()=>{});
  return queueChain;
}

function flash(tabId, ok){
  const opts = tabId ? { tabId } : {};
  try{
    chrome.action.setBadgeBackgroundColor({ color: ok ? '#3DBE8B' : '#E5566B', ...opts });
    chrome.action.setBadgeText({ text: ok ? '\u2713' : '!', ...opts });
    setTimeout(() => { try{ chrome.action.setBadgeText({ text: '', ...opts }); }catch(e){} }, 1800);
  }catch(e){}
}

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  const id = String(info.menuItemId || '');
  if(id !== QUICK_ID && !id.startsWith(GROUP_PREFIX)) return;

  let url = '', title = '';
  if(info.linkUrl){
    url = info.linkUrl;
    title = (info.selectionText || '').trim();
  }else if(tab){
    url = info.pageUrl || tab.url || '';
    title = tab.title || '';
  }
  if(!/^(https?|ftp|file):/i.test(url)){ flash(tab && tab.id, false); return; }

  const data = await chrome.storage.local.get(MENU_KEY);
  const idx = data[MENU_KEY] || {};
  let boardId = null;
  if(id.startsWith(GROUP_PREFIX)) boardId = id.slice(GROUP_PREFIX.length);
  else boardId = idx.last || null;

  await enqueue({ id: uid(), url, title: clip(title, 200), boardId, ts: Date.now() });
  if(boardId && idx){
    idx.last = boardId;
    chrome.storage.local.set({ [MENU_KEY]: idx });
  }
  flash(tab && tab.id, true);
});

chrome.storage.onChanged.addListener((changes, area) => {
  if(area === 'local' && changes[MENU_KEY]) rebuildMenus();
});
chrome.runtime.onInstalled.addListener(rebuildMenus);
chrome.runtime.onStartup.addListener(rebuildMenus);
