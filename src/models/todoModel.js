let todos = [];

export const todoModel = {
  getAll: () => todos,
  add: (text) => {
    const todo = {
      id: Date.now().toString(),
      text,
      completed: false,
      createdAt: new Date().toISOString()
    };
    todos.push(todo);
    return todo;
  },
  update: (id, completed) => {
    const todo = todos.find(t => t.id === id);
    if (todo) todo.completed = completed;
    return todo;
  },
  delete: (id) => {
    const index = todos.findIndex(t => t.id === id);
    if (index !== -1) {
      todos.splice(index, 1);
      return true;
    }
    return false;
  }
};