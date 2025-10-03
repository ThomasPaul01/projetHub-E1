import { getUsersWithTodos } from "./api.js";
import { 
  showLoading, 
  showNoResults, 
  debounce, 
  filterUsers, 
  sortUsers,
  renderUserCards,
  renderUserProfile,
  renderUserTodos,
  setupTaskForm,
  showErrorOnMultipleContainers
} from "./utils.js";

// stocker tous les utilisateurs
let allUsersWithTodos = [];
let currentSort = '';

async function initApp() {
  const container = document.getElementById('collaborators-list');
  
  try {
    showLoading(container, 'Récupération des collaborateurs...');
    
    allUsersWithTodos = await getUsersWithTodos();
    
    displayUsers(allUsersWithTodos);
    setupSearch();
    setupFilter();
    
  } catch (error) {
    showNoResults(container);
  }
}

function displayUsers(users) {
  const container = document.getElementById('collaborators-list');
  if (!container) return;
  
  if (users.length === 0) {
    showNoResults(container);
    return;
  }
  
  container.innerHTML = renderUserCards(users);
}

// Configuration de la recherche
function setupSearch() {
  const searchInput = document.getElementById('search');
  if (!searchInput) return;

  const debouncedSearch = debounce((query) => {
    performSearch(query);
  }, 300);

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.trim();
    debouncedSearch(query);
  });

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      searchInput.value = '';
      performSearch('');
    }
  });
}

//
function performSearch(query) {
  const container = document.getElementById('collaborators-list');
  
  if (query && query.length > 0) {
    showLoading(container, 'Recherche en cours...');
    let filteredUsers = filterUsers(allUsersWithTodos, query);
    filteredUsers = sortUsers(filteredUsers, currentSort);
    displayUsers(filteredUsers);
    
  } else {
    let users = sortUsers(allUsersWithTodos, currentSort);
    displayUsers(users);
  }
}

function setupFilter() {
  const sortSelect = document.getElementById('sort-filter');
  if (!sortSelect) return;

  sortSelect.addEventListener('change', (e) => {
    currentSort = e.target.value;
    const searchInput = document.getElementById('search');
    const currentQuery = searchInput ? searchInput.value.trim() : '';
    performSearch(currentQuery);
  });
}

let currentUser = null; // Variable globale pour stocker l'utilisateur courant

async function loadUserDetails() {
  const urlParams = new URLSearchParams(window.location.search);
  const userId = parseInt(urlParams.get('id'));
  
  if (!userId) {
    showErrorOnMultipleContainers('Aucun utilisateur sélectionné', ['user-info', 'user-todos']);
    return;
  }

  const userInfoContainer = document.getElementById('user-info');
  const userTodosContainer = document.getElementById('user-todos');
  
  try {
    showLoading(userInfoContainer, 'Chargement des détails...');
    showLoading(userTodosContainer, 'Chargement des todos...');
    
    const users = await getUsersWithTodos();
    const user = users.find(u => u.id === userId);
    
    if (!user) {
      showErrorOnMultipleContainers('Utilisateur non trouvé', ['user-info', 'user-todos']);
      return;
    }
    
    // Stocker l'utilisateur courant globalement
    currentUser = user;
    
    displayUserInfo(user);
    displayUserTodos(user);
    
  } catch (error) {
    showErrorOnMultipleContainers('Erreur lors du chargement des données', ['user-info', 'user-todos']);
  }
}

function displayUserInfo(user) {
  const container = document.getElementById('user-info');
  if (!container) return;
  
  container.innerHTML = renderUserProfile(user);
}

function displayUserTodos(user) {
  const container = document.getElementById('user-todos');
  if (!container) return;
  
  container.innerHTML = renderUserTodos(user);
  setupTaskForm();
}

// Gestionnaire global pour l'ajout de nouvelles tâches
window.addEventListener('todoCreated', (event) => {
  const { userId, todo } = event.detail;
  if (currentUser && userId === currentUser.id) {
    // Ajouter la nouvelle tâche à la liste locale
    currentUser.todos.unshift(todo); // Ajouter au début de la liste
    
    // Re-rendre la liste avec la nouvelle tâche
    setTimeout(() => {
      displayUserTodos(currentUser);
    }, 500); // Petit délai pour laisser le temps au toast de s'afficher
  }
});

// Menu hamburger
function setupMobileMenu() {
  const menuToggle = document.querySelector('.menu-toggle');
  const siteNav = document.querySelector('.site-nav');
  
  if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', () => {
      const isActive = menuToggle.classList.toggle('active');
      siteNav.classList.toggle('active');
      
      // Mettre à jour aria-expanded et aria-label
      menuToggle.setAttribute('aria-expanded', isActive.toString());
      menuToggle.setAttribute('aria-label', isActive ? 'Fermer le menu de navigation' : 'Ouvrir le menu de navigation');
    });
    
    // Fermer le menu quand on clique sur un lien
    const navLinks = document.querySelectorAll('.site-nav a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        siteNav.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Ouvrir le menu de navigation');
      });
    });
    
    // Fermer le menu quand on clique en dehors
    document.addEventListener('click', (e) => {
      if (!menuToggle.contains(e.target) && !siteNav.contains(e.target)) {
        menuToggle.classList.remove('active');
        siteNav.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Ouvrir le menu de navigation');
      }
    });
  }
}

// Initialisation
setupMobileMenu();

if (window.location.pathname.includes('user.html')) {
  loadUserDetails();
} else {
  initApp();
}