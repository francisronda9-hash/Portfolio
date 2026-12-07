(() => {
  const picker = document.querySelector('#wallpaper-options');
  const desktop = document.querySelector('#main');
  const art = desktop.querySelector('.wallpaper-art');
  const storageKey = 'francis-os-wallpaper';
  const themes = [
    {id:'classic', name:'Classic PC', src:'assets/desktop-wallpaper.svg'},
    {id:'forest-cabin', name:'Forest Cabin', src:'assets/wallpapers/forest-cabin.png'},
    {id:'sunset-coast', name:'Sunset Coast', src:'assets/wallpapers/sunset-coast.png'},
    {id:'night-train', name:'Night Train', src:'assets/wallpapers/night-train.png'}
  ];
  let saved;
  try { saved = localStorage.getItem(storageKey); } catch { /* Optional storage. */ }
  const initial = themes.find(theme => theme.id === saved) || themes[0];
  function applyTheme(theme) {
    desktop.dataset.wallpaper = theme.id;
    art.src = theme.src;
  }
  for (const theme of themes) {
    const label = document.createElement('label');
    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'wallpaper';
    radio.value = theme.id;
    radio.checked = theme === initial;
    const img = document.createElement('img');
    img.src = theme.src;
    img.alt = '';
    label.append(radio, img, document.createTextNode(theme.name));
    picker.append(label);
    radio.addEventListener('change', () => {
      applyTheme(theme);
      desktopSound.play('select');
      try { localStorage.setItem(storageKey, theme.id); } catch { /* This visit still uses the theme. */ }
    });
  }
  applyTheme(initial);

})();
