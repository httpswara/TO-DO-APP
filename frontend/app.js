const API = 'http://localhost:3000/todos';

// Load all todos when page opens
async function loadTodos() {
  const response = await fetch(API);
  const todos = await response.json();
  
  const list = document.getElementById('todoList');
  list.innerHTML = '';

  todos.forEach(todo => {
    const li = document.createElement('li');
    if (todo.completed) li.classList.add('completed');

    li.innerHTML = `
      <span>${todo.text}</span>
      <div class="actions">
        <button class="btn-complete" onclick="toggleTodo(${todo.id})">
          ${todo.completed ? 'Undo' : 'Done'}
        </button>
        <button class="btn-delete" onclick="deleteTodo(${todo.id})">Delete</button>
      </div>
    `;
    list.appendChild(li);
  });
}

// Add a new todo
async function addTodo() {
  const input = document.getElementById('todoInput');
  const text = input.value.trim();
  
  if (!text) {
    alert('Please enter a task!');
    return;
  }

  await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text })
  });

  input.value = '';
  loadTodos();
}

// Toggle complete/incomplete
async function toggleTodo(id) {
  await fetch(`${API}/${id}`, { method: 'PUT' });
  loadTodos();
}

// Delete a todo
async function deleteTodo(id) {
  await fetch(`${API}/${id}`, { method: 'DELETE' });
  loadTodos();
}

// Load on startup
loadTodos();