const STORAGE_KEY = "personal-todo-items";
const form = document.querySelector("#todo-form");
const input = document.querySelector("#todo-input");
const list = document.querySelector("#todo-list");
const emptyState = document.querySelector("#empty-state");
const taskCount = document.querySelector("#task-count");

function loadTodos() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(saved)
      ? saved.filter((todo) => todo && typeof todo.id === "string" && typeof todo.text === "string")
      : [];
  } catch {
    return [];
  }
}

let todos = loadTodos();

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function renderTodos() {
  list.replaceChildren();
  emptyState.hidden = todos.length > 0;
  const remaining = todos.filter((todo) => !todo.done).length;
  taskCount.textContent = `${remaining} 件待辦`;

  for (const todo of todos) {
    const item = document.createElement("li");
    item.className = `todo-item${todo.done ? " is-done" : ""}`;

    const checkButton = document.createElement("button");
    checkButton.className = "todo-check";
    checkButton.type = "button";
    checkButton.setAttribute("aria-label", todo.done ? `標記「${todo.text}」為未完成` : `完成「${todo.text}」`);
    checkButton.setAttribute("aria-pressed", String(todo.done));
    checkButton.addEventListener("click", () => {
      todo.done = !todo.done;
      saveTodos();
      renderTodos();
    });

    const text = document.createElement("span");
    text.className = "todo-text";
    text.textContent = todo.text;

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.type = "button";
    deleteButton.textContent = "×";
    deleteButton.setAttribute("aria-label", `刪除「${todo.text}」`);
    deleteButton.addEventListener("click", () => {
      todos = todos.filter((itemTodo) => itemTodo.id !== todo.id);
      saveTodos();
      renderTodos();
    });

    item.append(checkButton, text, deleteButton);
    list.append(item);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  todos.unshift({ id: crypto.randomUUID(), text, done: false });
  saveTodos();
  renderTodos();
  form.reset();
  input.focus();
});

renderTodos();
