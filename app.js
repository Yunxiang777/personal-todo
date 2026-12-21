const STORAGE_KEY = "personal-todo-items";
const form = document.querySelector("#todo-form");
const input = document.querySelector("#todo-input");
const dateInput = document.querySelector("#todo-date");
const list = document.querySelector("#todo-list");
const emptyState = document.querySelector("#empty-state");
const taskSummary = document.querySelector("#task-summary");
const clearCompletedButton = document.querySelector("#clear-completed");
const importFile = document.querySelector("#import-file");
const filterButtons = [...document.querySelectorAll(".filter-button")];
let currentFilter = "all";

function createId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function normalizeTodo(todo) {
  if (!todo || typeof todo.text !== "string") return null;
  return {
    id: typeof todo.id === "string" ? todo.id : createId(),
    text: todo.text.trim().slice(0, 120),
    done: Boolean(todo.done),
    dueDate: typeof todo.dueDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(todo.dueDate) ? todo.dueDate : ""
  };
}

function loadTodos() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(saved) ? saved.map(normalizeTodo).filter((todo) => todo && todo.text) : [];
  } catch {
    return [];
  }
}

let todos = loadTodos();

function saveTodos() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    return true;
  } catch {
    window.alert("無法儲存清單，請確認瀏覽器允許本機儲存空間。");
    return false;
  }
}

function formatDate(dateString) {
  if (!dateString) return "";
  const [year, month, day] = dateString.split("-");
  return `${year}/${month}/${day}`;
}

function getVisibleTodos() {
  if (currentFilter === "active") return todos.filter((todo) => !todo.done);
  if (currentFilter === "completed") return todos.filter((todo) => todo.done);
  return todos;
}

function makeActionButton(label, className, text, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.textContent = text;
  button.setAttribute("aria-label", label);
  button.addEventListener("click", onClick);
  return button;
}

function beginEdit(todo, item) {
  item.replaceChildren();
  item.classList.add("is-editing");
  const editForm = document.createElement("form");
  editForm.className = "edit-form";

  const editInput = document.createElement("input");
  editInput.type = "text";
  editInput.maxLength = 120;
  editInput.value = todo.text;
  editInput.setAttribute("aria-label", "編輯待辦事項");
  editInput.required = true;

  const editDate = document.createElement("input");
  editDate.type = "date";
  editDate.value = todo.dueDate;
  editDate.setAttribute("aria-label", "編輯到期日");

  const actions = document.createElement("div");
  actions.className = "edit-actions";
  const saveButton = document.createElement("button");
  saveButton.type = "submit";
  saveButton.className = "small-button primary-small";
  saveButton.textContent = "儲存";
  const cancelButton = makeActionButton("取消編輯", "small-button", "取消", renderTodos);
  actions.append(saveButton, cancelButton);
  editForm.append(editInput, editDate, actions);
  editForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = editInput.value.trim();
    if (!text) return;
    todo.text = text;
    todo.dueDate = editDate.value;
    saveTodos();
    renderTodos();
  });
  item.append(editForm);
  editInput.focus();
  editInput.select();
}

function createTodoElement(todo) {
  const item = document.createElement("li");
  item.className = `todo-item${todo.done ? " is-done" : ""}`;

  const checkButton = makeActionButton(
    todo.done ? `標記「${todo.text}」為未完成` : `完成「${todo.text}」`,
    "todo-check",
    "",
    () => {
      todo.done = !todo.done;
      saveTodos();
      renderTodos();
    }
  );
  checkButton.setAttribute("aria-pressed", String(todo.done));

  const content = document.createElement("div");
  content.className = "todo-content";
  const text = document.createElement("span");
  text.className = "todo-text";
  text.textContent = todo.text;
  content.append(text);
  if (todo.dueDate) {
    const due = document.createElement("span");
    const today = new Date();
    const todayString = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
    due.className = `due-date${!todo.done && todo.dueDate < todayString ? " is-overdue" : ""}`;
    due.textContent = `到期 ${formatDate(todo.dueDate)}${!todo.done && todo.dueDate < todayString ? "・已逾期" : ""}`;
    content.append(due);
  }

  const actions = document.createElement("div");
  actions.className = "item-actions";
  const editButton = makeActionButton(`編輯「${todo.text}」`, "icon-button", "編輯", () => beginEdit(todo, item));
  const deleteButton = makeActionButton(`刪除「${todo.text}」`, "icon-button delete-button", "刪除", () => {
    todos = todos.filter((itemTodo) => itemTodo.id !== todo.id);
    saveTodos();
    renderTodos();
  });
  actions.append(editButton, deleteButton);
  item.append(checkButton, content, actions);
  return item;
}

function renderTodos() {
  list.replaceChildren();
  const visibleTodos = getVisibleTodos();
  const remaining = todos.filter((todo) => !todo.done).length;
  const completed = todos.length - remaining;
  taskSummary.textContent = todos.length ? `${remaining} 件待辦・${completed} 件已完成` : "目前沒有任務";
  clearCompletedButton.hidden = completed === 0;
  filterButtons.forEach((button) => {
    const selected = button.dataset.filter === currentFilter;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });

  for (const todo of visibleTodos) list.append(createTodoElement(todo));
  emptyState.hidden = visibleTodos.length > 0;
  if (visibleTodos.length === 0 && todos.length > 0) {
    emptyState.textContent = currentFilter === "active" ? "太好了，目前沒有待辦事項。" : "還沒有已完成的事項。";
  } else {
    emptyState.textContent = "目前沒有待辦，新增一件開始吧。";
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  todos.unshift({ id: createId(), text, done: false, dueDate: dateInput.value });
  saveTodos();
  renderTodos();
  form.reset();
  input.focus();
});

filterButtons.forEach((button) => button.addEventListener("click", () => {
  currentFilter = button.dataset.filter;
  renderTodos();
}));

clearCompletedButton.addEventListener("click", () => {
  const completedCount = todos.filter((todo) => todo.done).length;
  if (!completedCount || !window.confirm(`要清除 ${completedCount} 件已完成事項嗎？`)) return;
  todos = todos.filter((todo) => !todo.done);
  saveTodos();
  renderTodos();
});

document.querySelector("#export-button").addEventListener("click", () => {
  const backup = new Blob([JSON.stringify(todos, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(backup);
  const link = document.createElement("a");
  link.href = url;
  link.download = `personal-todo-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  URL.revokeObjectURL(url);
});

document.querySelector("#import-button").addEventListener("click", () => importFile.click());
importFile.addEventListener("change", async () => {
  const file = importFile.files?.[0];
  if (!file) return;
  try {
    const imported = JSON.parse(await file.text());
    if (!Array.isArray(imported)) throw new Error("invalid format");
    const cleaned = imported.map(normalizeTodo).filter((todo) => todo && todo.text);
    if (!window.confirm(`匯入 ${cleaned.length} 件事項並取代目前清單？建議先匯出目前清單備份。`)) return;
    todos = cleaned;
    saveTodos();
    renderTodos();
  } catch {
    window.alert("無法讀取這個備份檔，請選擇由本待辦清單匯出的 JSON 檔。");
  } finally {
    importFile.value = "";
  }
});

renderTodos();
