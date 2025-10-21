import { getCurrentLanguage } from './language-toggle.js';
import { getProjects } from '../../data/projects.js';

export function loadProjects() {
  const container = document.getElementById('projectsContainer');
  if (!container) return;
  
  const currentLang = getCurrentLanguage();
  const projects = getProjects(currentLang);
  
  container.innerHTML = projects.map(project => `
    <div class="project-card bg-white rounded-xl p-6 shadow-lg">
      <div class="w-full h-48 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mb-4 flex items-center justify-center text-white text-4xl">
        🚀
      </div>
      <h3 class="text-xl font-bold mb-2">${project.title}</h3>
      <p class="text-gray-600 mb-4">${project.description}</p>
      <div class="flex flex-wrap gap-2">
        ${project.tech.map(tech => `
          <span class="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">${tech}</span>
        `).join('')}
      </div>
    </div>
  `).join('');
}