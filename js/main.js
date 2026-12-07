'use strict';

// The project and skill records come directly from the original portfolio.
const records = window.PORTFOLIO_DATA.projects;
const detail = document.querySelector('#detail');
const library = document.querySelector('#all-projects');

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
function artwork(project) {
  const img = document.createElement('img');
  img.src = project.image;
  img.alt = project.title === 'LenteFlix'
    ? 'Illustration of the LenteFlix film catalogue and trending titles'
    : 'Illustration of the SkillExchange mobile interface';
  return img;
}
library.replaceChildren(...records.map(project => {
  const link = element('a','project-item');
  link.href = '#project/' + project.slug;
  link.append(artwork(project), element('span','project-type',project.type),
    element('h3','',project.title), element('p','',project.description));
  return link;
}));

function showProject(project) {
  const back = element('a','backlink','← Project folder');
  back.href = '#projects';
  const top = element('div','case-top');
  const facts = element('div','facts');
  for (const [label, value] of [['Type', project.type], ['Role', project.role], ['Tech stack', project.tags.join(' · ')]]) {
    const fact = element('div');
    fact.append(element('span','fact-label',label), element('strong','',value));
    facts.append(fact);
  }
  top.append(projectGallery(project), facts);
  const overview = element('div','case-body');
  const features = element('ul');
  features.append(...project.features.map(text => element('li','',text)));
  overview.append(element('h3','','About the project'), element('p','',project.fullDescription),
    element('h3','','Key features'), features);
  detail.replaceChildren(back, element('h2','',project.title), element('p','',project.description), top, overview);
}

// Each app has a single persistent window. Minimized apps retain their scroll position and inputs.
const windows = [...document.querySelectorAll('.app-window')];
const apps = new Map(windows.map(panel => [panel.dataset.app, {
  panel, task: document.querySelector('.task[data-app="' + panel.dataset.app + '"]'),
  open: false, route: panel.dataset.app
}]));
const stack = [];
const compact = matchMedia('(max-width: 680px)');
let foreground = null;
function setAddress(value, method = 'pushState') {
  if (location.hash !== '#' + value) history[method](null, '', '#' + value);
}
function refreshDesktop() {
  foreground = stack.at(-1) || null;
  for (const [id, app] of apps) {
    const visible = stack.includes(id);
    app.panel.hidden = !visible;
    app.panel.inert = compact.matches && visible && id !== foreground;
    app.panel.classList.toggle('front',id === foreground);
    app.panel.style.zIndex = String(12 + stack.indexOf(id));
    app.task.classList.toggle('running',app.open);
    app.task.classList.toggle('current',id === foreground);
    app.task.setAttribute('aria-expanded',String(visible));
    app.task.setAttribute('aria-controls',app.panel.id);
  }
  document.title = foreground ? apps.get(foreground).panel.querySelector('.app-title span').textContent + ' · Francis V. Ronda' : 'Francis V. Ronda · Portfolio';
}
function bringForward(id, focus = true) {
  const app = apps.get(id);
  const index = stack.indexOf(id);
  if (index >= 0) stack.splice(index,1);
  stack.push(id);
  app.open = true;
  refreshDesktop();
  if (focus) app.panel.focus({preventScroll:true});
}
function syncWork(target) {
  const record = records.find(item => target === 'project/' + item.slug);
  const list = document.querySelector('#view-projects');
  list.hidden = Boolean(record);
  detail.hidden = !record;
  if (record) showProject(record);
  document.querySelector('#title-projects').textContent = record ? 'Work / ' + record.title : 'Work / Project folder';
}
function showRoute(target, focus = true) {
  const isWork = target === 'library' || records.some(project => target === 'project/' + project.slug);
  const id = isWork ? 'projects' : target;
  const app = apps.get(id);
  if (!app) {
    stack.length = 0;
    refreshDesktop();
    if (focus) document.querySelector('.desktop-task').focus({preventScroll:true});
    return;
  }
  if (id === 'projects' && (target !== app.route || !app.open)) syncWork(target);
  const changed = app.route !== target;
  if (!app.open) desktopSound.play('open');
  else if (!stack.includes(id) || foreground !== id) desktopSound.play('restore');
  else if (changed) desktopSound.play('select');
  app.route = target;
  bringForward(id,focus);
  if (changed) app.panel.querySelector('.scroller').scrollTop = 0;
}
function dismiss(id, close) {
  desktopSound.play(close ? 'close' : 'minimize');
  const app = apps.get(id);
  const index = stack.indexOf(id);
  if (index >= 0) stack.splice(index,1);
  if (close) {
    app.open = false;
    app.route = id;
    app.panel.querySelector('.scroller').scrollTop = 0;
  }
  refreshDesktop();
  const next = apps.get(foreground);
  setAddress(next?.route || 'home','replaceState');
  if (next) next.panel.focus({preventScroll:true});
  else app.task.focus({preventScroll:true});
}
function maximize(app) {
  desktopSound.play('restore');
  const enabled = app.panel.classList.toggle('maximized');
  const button = app.panel.querySelector('.maximize');
  button.setAttribute('aria-pressed',String(enabled));
  button.setAttribute('aria-label',(enabled ? 'Restore ' : 'Maximize ') + app.task.textContent.trim());
  button.textContent = enabled ? '❐' : '□';
}
// Intercept only portfolio routes; downloads, email and external links retain native behavior.
document.addEventListener('click',event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  let target = link.hash.slice(1);
  if (target === 'main') return;
  event.preventDefault();
  if (link.matches('.task')) {
    const app = apps.get(link.dataset.app);
    if (foreground === link.dataset.app) { dismiss(foreground,false); return; }
    if (app.open) target = app.route;
  }
  setAddress(target);
  showRoute(target);
});
window.addEventListener('hashchange',() => showRoute(location.hash.slice(1)));
function bounds(panel) {
  const top = 6;
  const bottom = document.querySelector('footer').getBoundingClientRect().height + 6;
  return {
    minY:top, maxY:Math.max(top, innerHeight-bottom-panel.offsetHeight),
    maxX:Math.max(0, innerWidth-panel.offsetWidth)
  };
}
function moveWindow(panel, x, y, limits) {
  panel.style.left = Math.max(0,Math.min(x,limits.maxX)) + 'px';
  panel.style.top = Math.max(limits.minY,Math.min(y,limits.maxY)) + 'px';
}
for (const [id,app] of apps) {
  const panel = app.panel;
  const title = panel.querySelector('.app-title');
  panel.addEventListener('pointerdown',() => {
    if (id !== foreground) { bringForward(id,false); setAddress(app.route,'replaceState'); }
  });
  panel.addEventListener('focusin',() => {
    if (id !== foreground && !panel.hidden) { bringForward(id,false); setAddress(app.route,'replaceState'); }
  });
  const scroller = panel.querySelector('.scroller');
  scroller.addEventListener('scroll',() => {
    const range = scroller.scrollHeight-scroller.clientHeight;
    panel.querySelector('.reading-meter').style.transform = 'scaleX(' + (range ? scroller.scrollTop/range : 0) + ')';
  },{passive:true});
  title.addEventListener('click',event => {
    const action = event.target.closest('button')?.dataset.action;
    if (action === 'maximize') maximize(app);
    if (action === 'minimize' || action === 'close') dismiss(id,action === 'close');
  });
  let drag;
  title.addEventListener('pointerdown',event => {
    if (compact.matches || event.button !== 0 || event.target.closest('button') || panel.classList.contains('maximized')) return;
    const box = panel.getBoundingClientRect();
    drag = {dx:event.clientX-box.left,dy:event.clientY-box.top,limits:bounds(panel)};
    title.setPointerCapture(event.pointerId);
  });
  title.addEventListener('pointermove',event => {
    if (drag) moveWindow(panel,event.clientX-drag.dx,event.clientY-drag.dy,drag.limits);
  });
  title.addEventListener('lostpointercapture',() => { drag = null; });
}
window.addEventListener('resize',() => {
  refreshDesktop();
  for (const id of stack) {
    const panel = apps.get(id).panel;
    if (!compact.matches && !panel.classList.contains('maximized')) {
      const box = panel.getBoundingClientRect();
      moveWindow(panel,box.left,box.top,bounds(panel));
    }
  }
});
document.addEventListener('keydown',event => {
  if (event.key === 'Escape' && foreground && !document.querySelector('dialog[open]')) dismiss(foreground,true);
});

const boot = document.querySelector('#boot');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
function finishBoot() {
  if (boot.open) boot.close();
  setAddress('home','replaceState');
  showRoute('home',false);
}
let bootTimer;
function beginBoot() {
  boot.querySelector('.boot-controls').hidden = true;
  boot.querySelector('.boot-track').hidden = false;
  document.querySelector('#boot-status').textContent = 'Starting desktop…';
  desktopSound.play('startup');
  document.querySelector('#skip-boot').focus();
  bootTimer = setTimeout(finishBoot, reduce.matches ? 1400 : 1750);
}
function skipBoot() {
  clearTimeout(bootTimer);
  desktopSound.stop();
  finishBoot();
}
document.querySelector('#start-boot').addEventListener('click', beginBoot);
document.querySelector('#skip-boot').addEventListener('click', skipBoot);
boot.addEventListener('cancel',event => { event.preventDefault(); skipBoot(); });

// Fine-pointer effects are opt-in; touch, dialogs, keyboard use and reduced motion use the system pointer.
const motionPointer = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
const ring = document.querySelector('.cursor-ring');
const wallpaper = document.querySelector('.wallpaper-art');
let x = 0, y = 0, lagX = 0, lagY = 0, frame = 0;
function follow() {
  lagX += (x - lagX) * .23;
  lagY += (y - lagY) * .23;
  ring.style.transform = 'translate3d(' + lagX + 'px,' + lagY + 'px,0)';
  frame = Math.abs(x-lagX) + Math.abs(y-lagY) > .25 ? requestAnimationFrame(follow) : 0;
}
function resetPointer() {
  cancelAnimationFrame(frame);
  frame = 0;
  document.body.classList.remove('tracking');
  wallpaper.style.removeProperty('--dx');
  wallpaper.style.removeProperty('--dy');
}
window.addEventListener('pointermove', event => {
  if (!motionPointer.matches || document.querySelector('dialog[open]') || event.target.closest('.app-window, footer, #desktop-menu') || event.pointerType === 'touch') {
    if (document.body.classList.contains('tracking')) resetPointer();
    return;
  }
  x = event.clientX;
  y = event.clientY;
  if (!document.body.classList.contains('tracking')) {
    lagX = x; lagY = y;
    document.body.classList.add('tracking');
  }
  const target = event.target.closest('a,button');
  ring.classList.toggle('active',Boolean(target));
  const label = target ? (target.closest('.shortcut') ? 'Open' : 'Click') : '';
  if (ring.textContent !== label) ring.textContent = label;
  if (!frame) frame = requestAnimationFrame(follow);
  wallpaper.style.setProperty('--dx', (x / innerWidth - .5) * 7 + 'px');
  wallpaper.style.setProperty('--dy', (y / innerHeight - .5) * 5 + 'px');
},{passive:true});
window.addEventListener('pointerdown',() => {
  if (document.body.classList.contains('tracking')) ring.animate([{opacity:.25},{opacity:1}],{duration:230});
});
motionPointer.addEventListener('change',resetPointer);
document.documentElement.addEventListener('pointerleave',resetPointer);
window.addEventListener('blur',resetPointer);
window.addEventListener('keydown',event => { if (event.key === 'Tab') resetPointer(); });
boot.showModal();

// A moving shelf previews the four skill groups. The full, selectable list stays below.
const skillShelf = element('div','skill-shelf');
const strip = element('div','skill-strip');
const sample = Object.values(window.PORTFOLIO_DATA.skills).map(group => group[0].name).join('   ◆   ') + '   ◆   ';
strip.setAttribute('aria-hidden','true');
for (let i = 0; i < 4; i++) strip.append(element('span','',sample));
const pause = element('button','pause','Pause');
pause.type = 'button';
pause.setAttribute('aria-label','Pause skill ticker');
pause.setAttribute('aria-pressed','false');
pause.addEventListener('click',() => {
  const stopped = skillShelf.classList.toggle('paused');
  pause.textContent = stopped ? 'Play' : 'Pause';
  pause.setAttribute('aria-label',(stopped ? 'Play' : 'Pause') + ' skill ticker');
  pause.setAttribute('aria-pressed',String(stopped));
});
skillShelf.append(strip,pause);
document.querySelector('.skills-rows').before(skillShelf);

// Apply a small magnetic offset while the pointer is over an app shortcut.
document.querySelectorAll('.shortcut').forEach(button => {
  let bounds;
  button.addEventListener('pointerenter',() => { bounds = button.getBoundingClientRect(); });
  button.addEventListener('pointermove',event => {
    if (!motionPointer.matches || event.pointerType === 'touch' || !bounds) return;
    const dx = (event.clientX - bounds.left - bounds.width / 2) * .13;
    const dy = (event.clientY - bounds.top - bounds.height / 2) * .13;
    button.style.translate = dx + 'px ' + dy + 'px';
  });
  button.addEventListener('pointerleave',() => { button.style.translate = ''; });
});

// Browsers decide whether a page can close its own tab. The powered-off screen
// is already in place if close() is declined.
const powerConfirm = document.querySelector('#power-confirm');
const powerOff = document.querySelector('#power-off');
document.querySelector('#shutdown').addEventListener('click',() => {
  resetPointer();
  powerConfirm.showModal();
  document.querySelector('#keep-working').focus();
});
document.querySelector('#keep-working').addEventListener('click',() => powerConfirm.close());
let closeTimer;
document.querySelector('#confirm-shutdown').addEventListener('click',() => {
  powerConfirm.close();
  stack.length = 0;
  for (const app of apps.values()) app.open = false;
  refreshDesktop();
  setAddress('home','replaceState');
  powerOff.showModal();
  document.title = 'Powered off · Francis V. Ronda';
  desktopSound.play('shutdown');
  // Give the closing cadence time to sound before the browser disposes of the tab.
  if (desktopSound.muted) window.close();
  else closeTimer = setTimeout(() => window.close(), 500);
});
powerOff.addEventListener('cancel',event => event.preventDefault());
document.querySelector('#restart').addEventListener('click',() => {
  clearTimeout(closeTimer);
  powerOff.close();
  document.querySelector('#contact-form').reset();
  for (const [id,app] of apps) {
    app.route = id;
    app.panel.style.removeProperty('left');
    app.panel.style.removeProperty('top');
    if (app.panel.classList.contains('maximized')) maximize(app);
    app.panel.querySelector('.scroller').scrollTop = 0;
  }
  boot.showModal();
  beginBoot();
});
