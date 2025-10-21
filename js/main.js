import { initLanguageToggle } from './components/language-toggle.js';
import { loadProjects } from './components/projects.js';
import { loadSkills } from './components/skills.js';
import { initScrollAnimations } from './components/scroll-effects.js';

document.addEventListener('DOMContentLoaded', () => {
  initLanguageToggle();
  loadProjects();
  loadSkills();
  initScrollAnimations();
});