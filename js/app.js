// app.js - comportamentos: tema, menu móvel, ano
(function(){
  'use strict';

  const root = document.documentElement;
  const menuBtn = () => document.getElementById('menu-toggle');
  const nav = () => document.getElementById('nav-links');
  const themeBtn = () => document.getElementById('theme-toggle');

  function applyTheme(theme){
  // Use data-theme as the single source of truth for CSS theming
  root.setAttribute('data-theme', theme);
  const btn = themeBtn();
  if(btn) btn.setAttribute('aria-pressed', String(theme === 'dark'));
  }

  function readSavedTheme(){
    try{
      return localStorage.getItem('theme');
    }catch(e){ return null; }
  }

  function saveTheme(theme){
    try{ localStorage.setItem('theme', theme); }catch(e){/* ignore */}
  }

  function initTheme(){
    const saved = readSavedTheme();
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = saved || (prefersDark ? 'dark' : 'light');
    applyTheme(theme);
  }

  function toggleTheme(){
    const isDark = root.classList.contains('dark');
    const next = isDark ? 'light' : 'dark';
    applyTheme(next);
    saveTheme(next);
  }

  function openNav(open = true){
    const n = nav();
    const btn = menuBtn();
    if(!n || !btn) return;
  n.classList.toggle('open', open);
  // keep a 'hidden' class for simple toggles (used on mobile)
  n.classList.toggle('hidden', !open);
  n.setAttribute('data-open', String(open));
  btn.setAttribute('aria-expanded', String(open));
    if(open){
      const firstLink = n.querySelector('a');
      if(firstLink) firstLink.focus();
    }
  }

  function initMenu(){
    const btn = menuBtn();
    const n = nav();
    if(!btn || !n) return;

    // Ensure initial mobile state: hidden unless explicitly open
    const initiallyOpen = n.classList.contains('open') || n.getAttribute('data-open') === 'true';
    if(!initiallyOpen){
      n.classList.add('hidden');
      btn.setAttribute('aria-expanded','false');
    } else {
      n.classList.remove('hidden');
      btn.setAttribute('aria-expanded','true');
    }

    // Toggle on click
    btn.addEventListener('click', (e)=>{
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      openNav(!expanded);
    });

    // Close on Escape
    document.addEventListener('keydown', (e)=>{
      if(e.key === 'Escape') openNav(false);
      // Shortcut: '/' to focus search (not implemented) -- placeholder
      if(e.key === '/'){
        // prevent focusing input by default in some browsers
        // future: focus search field
      }
    });

    // Click outside to close
    document.addEventListener('click', (e)=>{
      const isOpen = n.classList.contains('open');
      if(!isOpen) return;
      const target = e.target;
      if(target === n || n.contains(target) || target === btn) return;
      openNav(false);
    });

    // Clean state on resize (desktop)
    window.addEventListener('resize', ()=>{
      if(window.innerWidth >= 700){
  n.classList.remove('open');
  n.removeAttribute('data-open');
  n.classList.remove('hidden');
  btn.setAttribute('aria-expanded','false');
      }
    });
  }

  function initYear(){
    const el = document.getElementById('year');
    if(el) el.textContent = String(new Date().getFullYear());
  }

  document.addEventListener('DOMContentLoaded', ()=>{
    initTheme();
    initMenu();
    initYear();
    const tbtn = themeBtn();
    if(tbtn) tbtn.addEventListener('click', toggleTheme);
  // (compat listener removed) menu is handled by initMenu/openNav
  });

})();
