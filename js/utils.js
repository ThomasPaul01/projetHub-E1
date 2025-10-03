import { postUserTodo } from './api.js';

export function filterUsers(users, query) {
  if (!query) return users;
  
  const searchTerm = query.toLowerCase();
  
  return users.filter(user => {
    return user.name.toLowerCase().includes(searchTerm) ||
           user.email.toLowerCase().includes(searchTerm) ||
           (user.company?.name || '').toLowerCase().includes(searchTerm);
  });
}

export function showLoading(container, message = 'Chargement...') {
  if (!container) return;
  
  container.innerHTML = `
    <div class="loading-container">
      <div class="loading-spinner"></div>
      <p class="loading-text">${message}</p>
    </div>
  `;
}

export function showNoResults(container, query = '') {
  if (!container) return;
  
  const message = query 
    ? `Aucun collaborateur trouvé pour "${query}"` 
    : 'Aucun collaborateur trouvé';
    
  container.innerHTML = `
    <div class="no-results">
      <p>${message}</p>
      ${query ? '<p class="no-results-hint">Essayez un autre terme de recherche</p>' : ''}
    </div>
  `;
}

export function debounce(func, delay) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
}

export function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

export function sortUsers(users, sortType) {
  if (!sortType) return users;
  
  const usersCopy = [...users];
  
  switch (sortType) {
    case 'name-asc':
      return usersCopy.sort((a, b) => a.name.localeCompare(b.name));
    case 'name-desc':
      return usersCopy.sort((a, b) => b.name.localeCompare(a.name));
    case 'todos-completed-asc':
      return usersCopy.sort((a, b) => {
        const aCompleted = a.todos?.filter(todo => todo.completed).length || 0;
        const bCompleted = b.todos?.filter(todo => todo.completed).length || 0;
        return aCompleted - bCompleted;
      });
    case 'todos-completed-desc':
      return usersCopy.sort((a, b) => {
        const aCompleted = a.todos?.filter(todo => todo.completed).length || 0;
        const bCompleted = b.todos?.filter(todo => todo.completed).length || 0;
        return bCompleted - aCompleted;
      });
    default:
      return usersCopy;
  }
}

export function renderUserCards(users) {
  return users.map(user => {
    const completedTodos = user.todos?.filter(todo => todo.completed).length || 0;
    const totalTodos = user.todos?.length || 0;
    const percentage = totalTodos > 0 ? Math.round((completedTodos / totalTodos) * 100) : 0;
    const initials = user.name.split(' ').map(n => n[0]).join('').toUpperCase();
  
    return `
      <div class="user-card" role="article" aria-label="Profil de ${escapeHtml(user.name)}">
        <div class="user-avatar" aria-label="Avatar de ${escapeHtml(user.name)}">
          ${initials}
        </div>
        <h3>${escapeHtml(user.name)}</h3>
        <p><strong>📧 Email:</strong> ${escapeHtml(user.email)}</p>
        <p><strong>📞 Téléphone:</strong> ${escapeHtml(user.phone)}</p>
        <p><strong>🏢 Entreprise:</strong> ${escapeHtml(user.company?.name || 'N/A')}</p>
        <div class="todos-progress" role="region" aria-label="Progression des tâches de ${escapeHtml(user.name)}">
          <p><strong>📊 Todos complétées:</strong> ${completedTodos}/${totalTodos}</p>
          <div class="progress-bar" role="progressbar" aria-valuenow="${percentage}" aria-valuemin="0" aria-valuemax="100" aria-label="Progression: ${percentage}% de tâches complétées">
            <div class="progress-fill" style="width: ${percentage}%"></div>
          </div>
          <span class="progress-percentage" aria-hidden="true">${percentage}%</span>
        </div>
        <a href="user.html?id=${user.id}" class="user-details-btn" aria-label="Voir les détails de ${escapeHtml(user.name)}">
          Voir →
        </a>
      </div>
    `;
  }).join('');
}

export function renderUserProfile(user) {
  const completedTodos = user.todos?.filter(todo => todo.completed).length || 0;
  const totalTodos = user.todos?.length || 0;
  const completionRate = totalTodos > 0 ? Math.round((completedTodos / totalTodos) * 100) : 0;
  
  const initials = user.name.split(' ').map(n => n[0]).join('').toUpperCase();
  
  return `
    <div class="user-profile-card" role="main" aria-label="Profil détaillé de ${escapeHtml(user.name)}">
      <div class="user-profile-header">
        <div class="user-avatar" aria-label="Avatar de ${escapeHtml(user.name)}">
          ${initials}
        </div>
        <div class="user-main-info">
          <h1 class="user-name">${escapeHtml(user.name)}</h1>
          <p class="user-username">@${escapeHtml(user.username)}</p>
        </div>
      </div>
      
      <div class="user-info-grid" role="region" aria-label="Informations de contact et détails">
        <div class="info-card" role="group" aria-label="Adresse email">
          <div class="info-icon" aria-hidden="true">📧</div>
          <div class="info-content">
            <span class="info-label">EMAIL</span>
            <span class="info-value">${escapeHtml(user.email)}</span>
          </div>
        </div>
        
        <div class="info-card" role="group" aria-label="Numéro de téléphone">
          <div class="info-icon" aria-hidden="true">📞</div>
          <div class="info-content">
            <span class="info-label">TÉLÉPHONE</span>
            <span class="info-value">${escapeHtml(user.phone)}</span>
          </div>
        </div>
        
        <div class="info-card" role="group" aria-label="Entreprise">
          <div class="info-icon" aria-hidden="true">🏢</div>
          <div class="info-content">
            <span class="info-label">ENTREPRISE</span>
            <span class="info-value">${escapeHtml(user.company?.name || 'N/A')}</span>
          </div>
        </div>
        
        <div class="info-card" role="group" aria-label="Site web">
          <div class="info-icon" aria-hidden="true">🌐</div>
          <div class="info-content">
            <span class="info-label">SITE WEB</span>
            <span class="info-value">${escapeHtml(user.website)}</span>
          </div>
        </div>
        
        <div class="info-card" role="group" aria-label="Progression des tâches">
          <div class="info-icon" aria-hidden="true">📊</div>
          <div class="info-content">
            <span class="info-label">PROGRESSION</span>
            <span class="info-value">${completedTodos}/${totalTodos} tâches (${completionRate}%)</span>
          </div>
        </div>
        
        <div class="info-card" role="group" aria-label="Localisation géographique">
          <div class="info-icon" aria-hidden="true">📍</div>
          <div class="info-content">
            <span class="info-label">LOCALISATION</span>
            <span class="info-value">${escapeHtml(user.address?.city || 'N/A')}, ${escapeHtml(user.company?.name || '')}</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function renderUserTodos(user) {
  if (!user.todos || user.todos.length === 0) {
    return '<p class="no-todos">Aucune tâche pour cet utilisateur</p>';
  }
  
  const completedTodos = user.todos.filter(todo => todo.completed);
  const pendingTodos = user.todos.filter(todo => !todo.completed);
  
  return `
    <div class="todos-header">
      <h2>Tâches et Projets</h2>
      <button class="add-task-btn" aria-label="Ajouter une nouvelle tâche">+ Nouvelle tâche</button>
    </div>
    
    <div class="todos-list" role="list" aria-label="Liste des tâches">
      ${pendingTodos.map(todo => `
        <div class="todo-card pending" role="listitem" aria-label="Tâche en cours: ${escapeHtml(todo.title)}">
          <div class="todo-checkbox">
            <input type="checkbox" id="todo-${todo.id}" aria-label="Marquer la tâche ${escapeHtml(todo.title)} comme terminée">
          </div>
          <div class="todo-content">
            <span class="todo-title">${escapeHtml(todo.title)}</span>
            <div class="todo-meta">
              <span class="todo-status-badge pending" aria-label="Statut: En cours">En cours</span>
              <span class="todo-id" aria-label="Identifiant de la tâche">ID: ${todo.id}</span>
            </div>
          </div>
        </div>
      `).join('')}
      
      ${completedTodos.map(todo => `
        <div class="todo-card completed" role="listitem" aria-label="Tâche terminée: ${escapeHtml(todo.title)}">
          <div class="todo-checkbox">
            <input type="checkbox" id="todo-${todo.id}" checked aria-label="Tâche ${escapeHtml(todo.title)} terminée">
          </div>
          <div class="todo-content">
            <span class="todo-title">${escapeHtml(todo.title)}</span>
            <div class="todo-meta">
              <span class="todo-status-badge completed" aria-label="Statut: Terminé">Terminé</span>
              <span class="todo-id" aria-label="Identifiant de la tâche">ID: ${todo.id}</span>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

export function showErrorOnMultipleContainers(message, containerIds) {
  containerIds.forEach(id => {
    const container = document.getElementById(id);
    if (container) {
      container.innerHTML = `<p class="error-message">${message}</p>`;
    }
  });
}

export function setupTaskForm() {
  const addTaskBtn = document.querySelector('.add-task-btn');
  const overlay = document.getElementById('task-form-overlay');
  const form = document.getElementById('task-form');
  
  if (!addTaskBtn || !overlay || !form) return;

  addTaskBtn.addEventListener('click', showTaskForm);
  
  document.getElementById('close-form-btn')?.addEventListener('click', hideTaskForm);
  document.getElementById('cancel-task-btn')?.addEventListener('click', hideTaskForm);
  
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) hideTaskForm();
  });
  
  form.addEventListener('submit', handleTaskSubmit);
}

export function showTaskForm() {
  const overlay = document.getElementById('task-form-overlay');
  const form = document.getElementById('task-form');
  
  if (overlay && form) {
    // Réinitialiser le formulaire
    form.reset();
    overlay.style.display = 'flex';
    document.getElementById('task-title').focus();
  }
}

export function hideTaskForm() {
  const overlay = document.getElementById('task-form-overlay');
  if (overlay) {
    overlay.style.display = 'none';
  }
}

async function handleTaskSubmit(e) {
  e.preventDefault();
  
  const urlParams = new URLSearchParams(window.location.search);
  const userId = urlParams.get('id');
  
  if (!userId) {
    console.error('Utilisateur non identifié');
    return;
  }
  
  const formData = new FormData(e.target);
  const taskData = {
    title: formData.get('title'),
    completed: formData.get('completed') === 'true'
  };
  
  const submitBtn = e.target.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.textContent = 'Création...';
  
  try {
    const newTodo = await postUserTodo(parseInt(userId), taskData);
    
    hideTaskForm();
    showTaskSuccess(newTodo);
    
    // ajouter la tâche localement
    window.dispatchEvent(new CustomEvent('todoCreated', { 
      detail: { 
        userId: parseInt(userId), 
        todo: {
          ...newTodo,
          id: newTodo.id || Date.now(),
          userId: parseInt(userId)
        }
      }
    }));
    
  } catch (error) {
    alert('Erreur lors de la création de la tâche. Veuillez réessayer.');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;
  }
}

function showTaskSuccess(taskData) {
  const toast = document.createElement('div');
  toast.className = 'task-success-toast';
  toast.innerHTML = `
    <div class="toast-content">
      <span class="toast-icon">✅</span>
      <span class="toast-message">Tâche "${taskData.title}" créée!</span>
    </div>
  `;
  
  document.body.appendChild(toast);
  
  setTimeout(() => toast.classList.add('show'), 100);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

