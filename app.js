// Minimal JS to wire basic interactions and demo data
document.addEventListener('DOMContentLoaded', () => {
  // demo values (zeros by default) — can be replaced with real data later
  const totals = { projects: 0, activeTasks: 0, team: 0, deadlines: 0 };

  const LS_PROJECTS = 'projecthub.projects.v1';

  // elements
  const totalProjectsEl = document.getElementById('total-projects');
  const activeTasksEl = document.getElementById('active-tasks');
  const teamCountEl = document.getElementById('team-count');
  const deadlineWeekEl = document.getElementById('deadline-week');
  const projectsListEl = document.getElementById('projects-list');

  // modal elements
  const newProjectBtn = document.getElementById('new-project-btn');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const projectForm = document.getElementById('project-form');
  const projectName = document.getElementById('project-name');
  const projectDesc = document.getElementById('project-desc');
  const cancelProjectBtn = document.getElementById('cancel-project');

  // load projects
  let projects = loadProjects();

  // render initial
  renderCounts();
  renderProjects();

  // search (non-functional placeholder with simple focus)
  const search = document.getElementById('search');
  search.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      alert('Fungsi pencarian belum diimplementasikan.');
    }
  });

  // modal handlers
  newProjectBtn.addEventListener('click', () => openModal());
  cancelProjectBtn.addEventListener('click', () => closeModal());
  modalBackdrop.addEventListener('click', (e) => { if (e.target === modalBackdrop) closeModal(); });

  projectForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = projectName.value.trim();
    const desc = projectDesc.value.trim();
    if (!name) return;
    const p = { id: Date.now().toString(36), name, desc, createdAt: new Date().toISOString() };
    projects.unshift(p);
    saveProjects();
    renderProjects();
    renderCounts();
    closeModal();
    projectForm.reset();
  });

  function openModal(){ modalBackdrop.classList.add('visible'); modalBackdrop.setAttribute('aria-hidden','false'); projectName.focus(); }
  function closeModal(){ modalBackdrop.classList.remove('visible'); modalBackdrop.setAttribute('aria-hidden','true'); }

  function loadProjects(){ try{ const raw = localStorage.getItem(LS_PROJECTS); return raw?JSON.parse(raw):[] }catch(e){console.error(e);return[]} }
  function saveProjects(){ localStorage.setItem(LS_PROJECTS, JSON.stringify(projects)); }

  function renderCounts(){ totalProjectsEl.textContent = projects.length; activeTasksEl.textContent = totals.activeTasks; teamCountEl.textContent = totals.team; deadlineWeekEl.textContent = totals.deadlines; }

  function renderProjects(){
    projectsListEl.innerHTML = '';
    if (projects.length === 0){ projectsListEl.innerHTML = '<div class="empty">Belum ada proyek. Mulai dengan membuat proyek baru!</div>'; return; }
    const container = document.createElement('div'); container.className = 'projects-list';
    for(const p of projects){
      const item = document.createElement('div'); item.className = 'project-item';
      const meta = document.createElement('div'); meta.className = 'project-meta';
      const title = document.createElement('div'); title.className = 'project-title'; title.textContent = p.name;
      const when = document.createElement('div'); when.className = 'muted'; when.textContent = new Date(p.createdAt).toLocaleString();
      meta.appendChild(title); meta.appendChild(when);
      const desc = document.createElement('div'); desc.className = 'project-desc'; desc.textContent = p.desc || '';
      item.appendChild(meta); item.appendChild(desc);
      container.appendChild(item);
    }
    projectsListEl.appendChild(container);
  }
});
