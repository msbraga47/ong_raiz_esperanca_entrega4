// spa.js - router with focus management and progressive enhancement
(function(window, document){
  const app = document.getElementById('app');
  function parsePath(){
    const hash = location.hash || '#/';
    const justHash = hash.replace('#','');
    const [path, queryString] = justHash.split('?');
    const query = {};
    if(queryString){ queryString.split('&').forEach(pair=>{ const [k,v]=pair.split('='); query[k]=decodeURIComponent(v||''); }); }
    return { path, query };
  }
  function render(){
    const { path } = parsePath();
    const template = window.PAGES[path] || `<h2>404 — Página não encontrada</h2>`;
    app.innerHTML = `<div class="grid">${template}</div>`;
    // move focus to main content for screen readers and keyboard users
    app.setAttribute('tabindex','-1');
    app.focus();
    if(window.initUI) window.initUI();
    if(window.attachDonationValidation) window.attachDonationValidation();
  }
  window.addEventListener('hashchange', render);
  window.addEventListener('load', render);
  document.body.addEventListener('click', function(e){
    const a = e.target.closest('a[href^="#"]');
    if(!a) return;
  });
  // burger toggle
  document.addEventListener('DOMContentLoaded', function(){
    const burger = document.querySelector('.burger');
    const menu = document.getElementById('menu-list');
    if(burger && menu){ burger.addEventListener('click', function(){ const expanded = this.getAttribute('aria-expanded')==='true'; this.setAttribute('aria-expanded', String(!expanded)); if(menu.style.display==='flex'||menu.style.display==='block') menu.style.display='none'; else menu.style.display='flex'; }); }
  });
})(window, document);
