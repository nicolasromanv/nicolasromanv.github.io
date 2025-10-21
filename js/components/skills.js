import { getSkills } from '../../data/skills.js';

export function loadSkills() {
  const container = document.getElementById('skillsContainer');
  if (!container) return;
  
  const skills = getSkills();
  
  container.innerHTML = skills.map(skill => `
    <div class="skill-badge bg-gradient-to-br from-blue-500 to-purple-600 text-white p-6 rounded-xl text-center font-semibold shadow-lg">
      ${skill}
    </div>
  `).join('');
}