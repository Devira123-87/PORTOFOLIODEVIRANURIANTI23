const menuToggle = document.querySelector('.mobile-menu-toggle');
const mobileNavLinks = document.querySelectorAll('.mobile-nav a');
const revealElements = document.querySelectorAll('.animate-up');

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    const isOpen = document.body.classList.toggle('nav-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

mobileNavLinks.forEach((link) => {
  link.addEventListener('click', () => {
    document.body.classList.remove('nav-open');
    if (menuToggle) {
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });
});

function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;

  revealElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    if (elementTop < triggerBottom) {
      element.classList.add('active');
    }
  });
}

window.addEventListener('load', revealOnScroll);
window.addEventListener('scroll', revealOnScroll);

document.addEventListener('DOMContentLoaded', function(){
  const overlay = document.getElementById('introOverlay');
  const enter = document.getElementById('introEnter');
  const openLogin = document.getElementById('openLogin');
  const modal = document.getElementById('modalBackdrop');
  const closeLogin = document.getElementById('closeLogin');
  const cancelLogin = document.getElementById('cancelLogin');
  const loginForm = document.getElementById('loginForm');
  const PORTFOLIO_ID = 'portfolio';
  const LOGIN_KEY = 'devira.loggedIn';

  function isLoggedIn(){ return localStorage.getItem(LOGIN_KEY) === '1'; }
  function setLoggedIn(v = true){ localStorage.setItem(LOGIN_KEY, v ? '1' : '0'); updateLoginLink(); }

  function updateLoginLink(){
    if(!openLogin) return;
    if(isLoggedIn()){
      openLogin.textContent = 'Portofolio';
      openLogin.classList.add('logged-in');
      openLogin.href = '#'+PORTFOLIO_ID;
    } else {
      openLogin.textContent = 'Masuk';
      openLogin.classList.remove('logged-in');
      openLogin.href = '#';
    }
  }

  // show intro only if it has content; otherwise remove and allow scroll
  try {
    const hasContent = overlay && overlay.querySelector && overlay.querySelector('.intro-inner') && overlay.querySelector('.intro-inner').textContent.trim().length > 0;
    const hasEnterBtn = overlay && overlay.querySelector && overlay.querySelector('#introEnter');
    if (overlay && hasContent && hasEnterBtn) {
      document.body.classList.add('intro-open');
    } else if (overlay) {
      overlay.remove();
      document.body.classList.remove('intro-open','intro-hidden');
      document.body.style.overflow = 'auto';
    }
  } catch (err) {
    if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
    document.body.classList.remove('intro-open','intro-hidden');
    document.body.style.overflow = 'auto';
  }

  if(enter){
    enter.addEventListener('click', function(){
      document.body.classList.remove('intro-open');
      document.body.classList.add('intro-hidden');
      setTimeout(()=> { if(overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay); document.body.style.overflow='auto'; }, 600);
    });
  }

  if(openLogin && modal){
    openLogin.addEventListener('click', function(e){
      if(isLoggedIn()){
        e.preventDefault();
        const el = document.getElementById(PORTFOLIO_ID);
        if(el) el.scrollIntoView({behavior:'smooth'}); else location.hash = '#'+PORTFOLIO_ID;
        return;
      }
      e.preventDefault();
      modal.classList.add('open');
      modal.setAttribute('aria-hidden','false');
      document.body.classList.add('intro-open');
      const firstInput = modal.querySelector('input');
      if(firstInput) firstInput.focus();
    });
  }

  function closeModal(){
    if(modal){
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden','true');
      document.body.classList.remove('intro-open');
      document.body.style.overflow = 'auto';
    }
  }

  if(closeLogin) closeLogin.addEventListener('click', closeModal);
  if(cancelLogin) cancelLogin.addEventListener('click', closeModal);
  if(modal) modal.addEventListener('click', function(e){ if(e.target === modal) closeModal(); });

  if(loginForm){
    loginForm.addEventListener('submit', function(e){
      e.preventDefault();
      setLoggedIn(true);
      closeModal();
      setTimeout(()=> { const el = document.getElementById(PORTFOLIO_ID); if(el) el.scrollIntoView({behavior:'smooth'}); else location.hash = '#'+PORTFOLIO_ID; }, 220);
    });
  }

  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape') closeModal();
    if(e.key === 'Enter' && overlay && document.body.classList.contains('intro-open') && enter) enter.click();
  });

  updateLoginLink();

  // safety fallback: if page still locked after 1s, unlock and remove overlay
  setTimeout(() => {
    try {
      const stillLocked = document.body.classList.contains('intro-open') || getComputedStyle(document.body).overflow === 'hidden';
      if (stillLocked) {
        document.body.classList.remove('intro-open','intro-hidden');
        document.body.style.overflow = 'auto';
        const overlayEl = document.getElementById('introOverlay'); if (overlayEl && overlayEl.parentNode) overlayEl.parentNode.removeChild(overlayEl);
        const modalEl = document.getElementById('modalBackdrop'); if (modalEl) modalEl.classList.remove('open');
        console.info('Fallback: unlocked scroll');
      }
    } catch(e){}
  }, 1000);

});

function isInternalLink(href) {
  if (!href) return false;
  if (href.startsWith('http://') || href.startsWith('https://')) return false;
  if (href.startsWith('mailto:') || href.startsWith('tel:')) return false;
  if (href === 'login.html') return false;
  return true;
}

function getRedirectTarget(href) {
  if (!href) return 'index.html';
  return href;
}

document.querySelectorAll('a').forEach(link => {
  const href = link.getAttribute('href');
  if (!isInternalLink(href)) return;

  link.addEventListener('click', function(event) {
    if (localStorage.getItem(LOGIN_KEY) !== '1') {
      event.preventDefault();
      const redirect = encodeURIComponent(getRedirectTarget(href));
      window.location.href = `login.html?redirect=${redirect}`;
    }
  });
});
