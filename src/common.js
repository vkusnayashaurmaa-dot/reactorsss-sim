// Общая доводка для всех симуляторов, подключается при сборке (build.py)
(() => {
  const s = document.createElement('style');
  s.textContent = `@media (max-width:720px){
    header{padding:5px 8px!important;gap:5px!important}
    header h1{font-size:.8rem!important}
    header .annunciators,header .actions,header>.row:last-child{display:flex!important;flex-wrap:nowrap!important;justify-content:flex-start!important;overflow-x:auto;width:100%;max-width:100%;scrollbar-width:none}
    header .annunciators>*,header .actions>*,header>.row:last-child>*{flex:0 0 auto}
  }`;
  document.head.appendChild(s);
})();
