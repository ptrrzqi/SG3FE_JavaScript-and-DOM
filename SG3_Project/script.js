const body = document.body;
const switchBtn = document.getElementById("switch-mode");
const todoInput = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");

let todos = [
    {id: 1, text: "Aku Belajar JavaScript"},
    {id: 2, text: "Aku sudah sarapan pagi"}
];

function generateId() {
    return todos.length > 0 ? Math.max(...todos.map(todo => todo.id)) + 1 : 1;
}

function renderTodoList() {
    todoList.innerHTML = "";

    if (todos.length === 0) {
        const emptyMessage = document.createElement("div");
        emptyMessage.className = "empty-message";
        emptyMessage.textContent = "Belum ada tugas. Tambahkan tugas baru!";
        todoList.appendChild(emptyMessage);
        return;
    }

    todos.forEach((todo, index) => {
        const li = document.createElement("li");
        
        const textSpan = document.createElement("span");
        textSpan.className = "todo-text";
        textSpan.textContent = `${index + 1}. ${todo.text}`;
        
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "btn-delete";
        
        if (index === 0) {
            deleteBtn.dataset.action = "first";
        } else if (index === todos.length - 1) {
            deleteBtn.dataset.action = "last";
        } else {
            deleteBtn.dataset.action = "after";
        }
        
        deleteBtn.addEventListener("click", () => deleteTodo(todo.id));
        
        li.appendChild(textSpan);
        li.appendChild(deleteBtn);
        todoList.appendChild(li);
    });
}

function addTodo() {
    const text = todoInput.value.trim();
    if (text) {
        const newTodo = {
            id: generateId(),
            text: text
        };
        todos.push(newTodo);
        todoInput.value = "";
        renderTodoList();
    }
}

function deleteTodo(id) {
    const index = todos.findIndex(todo => todo.id === id);
    
    todos = todos.filter(todo => todo.id !== id);
    renderTodoList();
}

switchBtn.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
    const isDarkMode = body.classList.contains("dark-mode");
    switchBtn.textContent = isDarkMode ? "Light Mode" : "Switch Mode";
});

addBtn.addEventListener("click", addTodo);

todoInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        addTodo();
    }
});

renderTodoList();

window.addEventListener('load', function() {
    const avatar = document.querySelector('.avatar');
    if (!avatar.src || avatar.src.includes('profile.webp')) {
        const name = document.getElementById('name-display').textContent;
        const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();
        avatar.textContent = initials.substring(0, 2);
    }
});