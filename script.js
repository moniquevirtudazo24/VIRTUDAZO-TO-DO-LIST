// Load tasks from localStorage on page load
let tasks = JSON.parse(localStorage.getItem('catTodoTasks')) || [];

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    renderTasks();
    updateCounter();
    
    // Allow Enter key to add task
    document.getElementById('taskInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTask();
        }
    });
});

// Add a new task
function addTask() {
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();
    
    if (taskText === '') {
        // Shake animation for empty input
        taskInput.style.animation = 'shake 0.5s';
        setTimeout(() => {
            taskInput.style.animation = '';
        }, 500);
        return;
    }
    
    // Create new task object
    const task = {
        id: Date.now(),
        text: taskText,
        completed: false,
        createdAt: new Date().toISOString()
    };
    
    tasks.push(task);
    saveTasks();
    renderTasks();
    updateCounter();
    
    // Clear input and focus
    taskInput.value = '';
    taskInput.focus();
    
    // Make the cat happy (subtle animation)
    animateCat();
}

// Toggle task completion
function toggleTask(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        renderTasks();
        updateCounter();
        
        if (task.completed) {
            celebrateCompletion();
        }
    }
}

// Delete a task
function deleteTask(taskId) {
    tasks = tasks.filter(t => t.id !== taskId);
    saveTasks();
    renderTasks();
    updateCounter();
}

// Render all tasks to the DOM
function renderTasks() {
    const taskList = document.getElementById('taskList');
    
    if (tasks.length === 0) {
        taskList.innerHTML = '<li class="empty-state">No tasks yet! Add one to get started 🐱</li>';
        return;
    }
    
    taskList.innerHTML = tasks.map(task => `
        <li class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
            <input 
                type="checkbox" 
                class="checkbox" 
                ${task.completed ? 'checked' : ''} 
                onchange="toggleTask(${task.id})"
            >
            <span class="task-text">${escapeHtml(task.text)}</span>
            <button class="delete-btn" onclick="deleteTask(${task.id})">🗑️</button>
        </li>
    `).join('');
}

// Update task counter
function updateCounter() {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.completed).length;
    
    document.getElementById('totalTasks').textContent = totalTasks;
    document.getElementById('completedTasks').textContent = completedTasks;
}

// Save tasks to localStorage
function saveTasks() {
    localStorage.setItem('catTodoTasks', JSON.stringify(tasks));
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Animate cat when task is added
function animateCat() {
    const cat = document.querySelector('.cat');
    cat.style.animation = 'none';
    setTimeout(() => {
        cat.style.animation = 'bounce 2s infinite ease-in-out';
    }, 10);
}

// Celebrate task completion
function celebrateCompletion() {
    // Create temporary celebration element
    const celebration = document.createElement('div');
    celebration.textContent = '🎉';
    celebration.style.position = 'fixed';
    celebration.style.top = '50%';
    celebration.style.left = '50%';
    celebration.style.transform = 'translate(-50%, -50%)';
    celebration.style.fontSize = '5em';
    celebration.style.opacity = '0';
    celebration.style.transition = 'all 0.5s ease';
    celebration.style.pointerEvents = 'none';
    celebration.style.zIndex = '1000';
    
    document.body.appendChild(celebration);
    
    setTimeout(() => {
        celebration.style.opacity = '1';
        celebration.style.transform = 'translate(-50%, -50%) scale(1.5)';
    }, 10);
    
    setTimeout(() => {
        celebration.style.opacity = '0';
        celebration.style.transform = 'translate(-50%, -50%) scale(2)';
    }, 500);
    
    setTimeout(() => {
        document.body.removeChild(celebration);
    }, 1000);
}

// Add shake animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);
