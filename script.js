// Task Manager App - Accessible, Responsive

document.addEventListener('DOMContentLoaded', () => {
  // Dark mode toggle logic
  const darkModeBtn = document.getElementById('dark-mode-toggle');
  const body = document.body;
  // Load dark mode preference
  let darkMode = localStorage.getItem('darkMode') === 'true';
  setDarkMode(darkMode);

  darkModeBtn.addEventListener('click', () => {
    darkMode = !darkMode;
    setDarkMode(darkMode);
    localStorage.setItem('darkMode', darkMode);
  });

  function setDarkMode(enabled) {
    if (enabled) {
      body.classList.add('dark-mode');
      darkModeBtn.textContent = '☀️ Light Mode';
      darkModeBtn.setAttribute('aria-label', 'Switch to light mode');
    } else {
      body.classList.remove('dark-mode');
      darkModeBtn.textContent = '🌙 Dark Mode';
      darkModeBtn.setAttribute('aria-label', 'Switch to dark mode');
    }
  }

  const form = document.getElementById('task-form');
  const input = document.getElementById('task-input');
  const list = document.getElementById('task-list');
  const filterBtns = document.querySelectorAll('.filter-btn');

  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  // Add demo tasks if none exist
  if (tasks.length === 0) {
    tasks = [
      { text: 'Try adding a new task!', completed: false },
      { text: 'Mark a task as completed!', completed: false }
    ];
    saveTasks();
  }
  let filter = 'all';

  renderTasks();
form.addEventListener('submit', e => {
    e.preventDefault();
    const text = input.value.trim();
    if (text.length === 0) {
        input.value = '';
        input.focus();
        return;
    }
    tasks.push({ text, completed: false });
    input.value = '';
    saveTasks();
    renderTasks();
});

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.setAttribute('aria-pressed', 'false'));
      btn.setAttribute('aria-pressed', 'true');
      filter = btn.getAttribute('data-filter');
      renderTasks();
    });
  });

  function renderTasks() {
    list.innerHTML = '';
    let filteredTasks = tasks;
    if (filter === 'completed') {
      filteredTasks = tasks.filter(t => t.completed);
    } else if (filter === 'pending') {
      filteredTasks = tasks.filter(t => !t.completed);
    }
    filteredTasks.forEach((task, idx) => {
      // Find the correct index in the original array for actions
      const originalIdx = tasks.indexOf(task);
      const li = document.createElement('li');
      li.className = task.completed ? 'completed' : '';
      li.setAttribute('role', 'listitem');
      li.setAttribute('aria-label', task.text + (task.completed ? ' (completed)' : ''));

      const span = document.createElement('span');
      span.textContent = task.text;
      span.tabIndex = 0;
      span.setAttribute('aria-checked', task.completed);
      span.setAttribute('role', 'checkbox');

      const completeBtn = document.createElement('button');
      completeBtn.className = 'complete';
      completeBtn.textContent = task.completed ? 'Undo' : 'Complete';
      completeBtn.setAttribute('aria-label', task.completed ? 'Mark as incomplete' : 'Mark as complete');
      completeBtn.onclick = () => {
        tasks[originalIdx].completed = !tasks[originalIdx].completed;
        saveTasks();
        renderTasks();
      };

      const deleteBtn = document.createElement('button');
      deleteBtn.className = 'delete';
      deleteBtn.textContent = 'Delete';
      deleteBtn.setAttribute('aria-label', 'Delete task');
      deleteBtn.onclick = () => {
        tasks.splice(originalIdx, 1);
        saveTasks();
        renderTasks();
      };

      li.appendChild(span);
      li.appendChild(completeBtn);
      li.appendChild(deleteBtn);
      list.appendChild(li);
    });
  }

  function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }
});
