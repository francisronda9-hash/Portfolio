(() => {
  const desktop = document.querySelector('#main');
  const menu = document.querySelector('#desktop-menu');
  const openItem = menu.querySelector('[data-command="open"]');
  const status = document.querySelector('#desktop-status');
  let launcher = desktop;
  let press;
  let holdTimer;
  let ignoreTouchClick = false;

  function hide(restoreFocus = true) {
    if (menu.hidden) return;
    menu.hidden = true;
    if (restoreFocus) launcher.focus({preventScroll:true});
  }
  function show(target, x, y) {
    launcher = target.closest('.shortcut') || desktop;
    openItem.hidden = launcher === desktop;
    if (!openItem.hidden) openItem.lastElementChild.textContent = 'Open ' + launcher.textContent.trim();
    menu.querySelector('[data-command="sound"]').setAttribute('aria-checked', String(!desktopSound.muted));
    menu.hidden = false;
    resetPointer();
    const left = Math.min(x,document.documentElement.clientWidth-menu.offsetWidth-5);
    const top = Math.min(y,innerHeight-menu.offsetHeight-5);
    menu.style.left = Math.max(5,left) + 'px';
    menu.style.top = Math.max(5,top) + 'px';
    menu.querySelector('button:not([hidden])').focus({preventScroll:true});
  }
  desktop.addEventListener('contextmenu',event => {
    event.preventDefault();
    clearTimeout(holdTimer);
    ignoreTouchClick = Boolean(press) || event.pointerType === 'touch';
    show(event.target,event.clientX,event.clientY);
  });
  desktop.addEventListener('keydown',event => {
    if (event.key !== 'ContextMenu' && !(event.shiftKey && event.key === 'F10')) return;
    event.preventDefault();
    const bounds = event.target.getBoundingClientRect();
    show(event.target,bounds.left + 12,bounds.top + 26);
  });

  // A stationary touch summons the same menu on browsers without a contextmenu gesture.
  desktop.addEventListener('pointerdown',event => {
    clearTimeout(holdTimer);
    if (event.pointerType !== 'touch' || !event.isPrimary) return;
    press = {x:event.clientX, y:event.clientY};
    holdTimer = setTimeout(() => {
      ignoreTouchClick = true;
      show(event.target,event.clientX,event.clientY);
    },550);
  });
  desktop.addEventListener('pointermove',event => {
    if (press && Math.hypot(event.clientX-press.x,event.clientY-press.y)>10) clearTimeout(holdTimer);
  },{passive:true});
  function cancelHold() { clearTimeout(holdTimer); press = null; }
  for (const type of ['pointerup','pointercancel']) document.addEventListener(type,cancelHold);
  // Touch release may dispatch its click to the newly opened menu under the finger.
  document.addEventListener('click',event => {
    if (!ignoreTouchClick || !event.detail) return;
    ignoreTouchClick = false;
    event.preventDefault();
    event.stopImmediatePropagation();
  },true);

  document.addEventListener('pointerdown',event => {
    ignoreTouchClick = false;
    if (!menu.contains(event.target)) hide(false);
  },true);
  window.addEventListener('resize',() => hide());
  window.addEventListener('blur',() => { cancelHold(); hide(false); });
  menu.addEventListener('keydown',event => {
    const buttons = [...menu.querySelectorAll('button:not([hidden])')];
    const current = buttons.indexOf(document.activeElement);
    let next;
    switch (event.key) {
      case 'Escape':
      case 'Tab':
        hide(); event.stopPropagation(); return;
      case 'Home': next = 0; break;
      case 'End': next = buttons.length - 1; break;
      case 'ArrowUp': next = (current + buttons.length - 1) % buttons.length; break;
      case 'ArrowDown': next = (current + 1) % buttons.length; break;
      default: return;
    }
    event.preventDefault();
    buttons[next].focus();
  });
  menu.addEventListener('click',event => {
    const item = event.target.closest('button');
    if (!item) return;
    hide();
    switch (item.dataset.command) {
      case 'open': launcher.click(); break;
      case 'wallpaper': document.querySelector('#wallpaper-picker').showModal(); break;
      case 'power': document.querySelector('#shutdown').click(); break;
      case 'sound': desktopSound.toggle(); break;
      case 'refresh':
        refreshDesktop();
        desktopSound.play('select');
        if (!reduce.matches) desktop.querySelector('.shortcuts').animate(
          [{opacity:.25},{opacity:1}],{duration:180}
        );
        status.textContent = 'Desktop refreshed.';
        break;
    }
  });
})();
