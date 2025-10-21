import { loadProjects } from './projects.js';

let currentLang = 'en';

export function getCurrentLanguage() {
  return currentLang;
}

export function initLanguageToggle() {
  const langToggle = document.getElementById('langToggle');
  const currentLangSpan = document.getElementById('currentLang');

  if (!langToggle || !currentLangSpan) return;

  langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'es' : 'en';
    currentLangSpan.textContent = currentLang === 'en' ? 'ES' : 'EN';
    
    document.querySelectorAll('[data-lang]').forEach(el => {
      if (el.getAttribute('data-lang') === currentLang) {
        el.classList.remove('hidden');
      } else {
        el.classList.add('hidden');
      }
    });
    
    loadProjects();
  });
}