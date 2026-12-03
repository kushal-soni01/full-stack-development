let tasks = [];
let currentFilter = 'all';

const themeToggle = document.querySelector('#theme-toggle');
const taskForm = document.querySelector('#task-form');
const taskInput = document.querySelector('#task-input');
const prioritySelect = document.querySelector('#priority-select');
const taskList = document.querySelector('#task-list');
const filterBtns = document.querySelectorAll('.filter-btn');
const taskCounter = document.querySelector('#task-counter');
const clearBtn = document.querySelector('#clear-completed');

const renderTasks = () => {
    let filtered = tasks;

    if (currentFilter == 'active') {
        filtered = tasks.filter(t => !t.completed);
    }
    else if (currentFilter == 'completed') {
        filtered = tasks.filter(t => t.completed);
    }

    taskList.innerHTML = '';

    filtered.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item priority-${task.priority}`;
        if (task.completed) li.classList.add('completed');

        const checkbox = document.createElement('input')
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.addEventListener('click', () => toggleComplete(task.id));

        const span = document.createElement('span');
        span.className = 'task-text';
        span.textContent = task.text;

        const pill = document.createElement('span');
        pill.className = `priority-pill pill-${task.priority}`
        pill.textContent = task.priority;

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'X';
        deleteBtn.addEventListener('click', () => deleteTask(task.id));

        li.append(checkbox, span, pill, deleteBtn);
        taskList.appendChild(li);
    });

    updateCounter();
}

function updateCounter() {
    const left = tasks.filter(t => !t.completed).length;
    taskCounter.textContent = `${left} ${left == 1 ? 'task' : 'tasks'} remaining`;
}

function saveTasks() {
    localStorage.setItem('focusboard-tasks', JSON.stringify(tasks));
}

function getTasks() {
    const saved = localStorage.getItem('focusboard-tasks');
    tasks = saved ? JSON.parse(saved) : [];
}

const addTask = (text, priority) => {
    const newTask = {
        id: Date.now(),
        text: text,
        priority: priority,
        completed: false
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();
}

function toggleComplete(id) {
    tasks = tasks.map(t => {
        return t.id == id ? { ...t, completed: !t.completed } : t;
    })
    saveTasks();
    renderTasks();
}

const deleteTask = (id) => {
    tasks = tasks.filter(t => t.id != id);
    saveTasks();
    renderTasks();
}

taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = taskInput.value.trim();
    if (!text) return;
    addTask(text, prioritySelect.value);
    taskForm.reset();
});

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        currentFilter = btn.dataset.filter;

        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        renderTasks();
    });
})

clearBtn.addEventListener('click', () => {
    tasks = tasks.filter(t => !t.completed);
    saveTasks();
    renderTasks();
});

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    const isDark = document.body.classList.contains('dark-theme');
    themeToggle.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
    localStorage.setItem('focusboard_theme', isDark ? 'dark' : 'light');
});

function init() {
    getTasks();

    const savedTheme = localStorage.getItem('focusboard_theme');
    if (savedTheme == 'dark') {
        document.body.classList.add('dark-theme');
        themeToggle.textContent = '☀️ Light Mode';
    }

    renderTasks();
}

init();