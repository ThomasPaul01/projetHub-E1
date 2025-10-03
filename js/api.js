// Configuration pour JSONPlaceholder API
const JSONPLACEHOLDER_CONFIG = {
  BASE_URL: "https://jsonplaceholder.typicode.com"
};

// Fonction pour récupérer tous les utilisateurs
async function getUsers() {
  try {
    const response = await fetch(`${JSONPLACEHOLDER_CONFIG.BASE_URL}/users`);
    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }
    const users = await response.json();
    return users;
  } catch (error) {
    console.error('Erreur lors de la récupération des utilisateurs:', error);
    throw error;
  }
}

// Fonction pour récupérer les todos d'un utilisateur spécifique
async function getUserTodos(userId) {
  try {
    const response = await fetch(`${JSONPLACEHOLDER_CONFIG.BASE_URL}/todos?userId=${userId}`);
    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }
    const todos = await response.json();
    return todos;
  } catch (error) {
    console.error(`Erreur lors de la récupération des todos pour l'utilisateur ${userId}:`, error);
    throw error;
  }
}

// Fonction pour récupérer tous les utilisateurs avec leurs todos
async function getUsersWithTodos() {
  try {
    const users = await getUsers();
    
    const usersWithTodos = await Promise.all(
      users.map(async (user) => {
        const todos = await getUserTodos(user.id);
        return {
          ...user,
          todos: todos
        };
      })
    );
    
    return usersWithTodos;
  } catch (error) {
    console.error('Erreur lors de la récupération des utilisateurs avec leurs todos:', error);
    throw error;
  }
}

async function postUserTodo(userId, todoData) {
    try {
        const response = await fetch(`${JSONPLACEHOLDER_CONFIG.BASE_URL}/todos`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                userId: userId,
                ...todoData
            })
        });

        if (!response.ok) {
            throw new Error(`Erreur HTTP: ${response.status}`);
        }

        const newTodo = await response.json();
        return newTodo;
    } catch (error) {
        console.error('Erreur lors de la création d\'un todo:', error);
        throw error;
    }
}

export { 
  getUsers,
  getUserTodos,
  getUsersWithTodos,
  postUserTodo
};
