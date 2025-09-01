document.addEventListener('DOMContentLoaded', () => {
  const views = document.querySelectorAll('.view');
  const navButtons = document.querySelectorAll('nav button');
  const addTaskBtn = document.getElementById('addTaskBtn');
  const taskModal = document.getElementById('taskModal');
  const closeModal = document.getElementById('closeModal');
  const taskForm = document.getElementById('taskForm');
  const taskList = document.getElementById('taskList');

  let tasks = [];
  let currentEditIndex = null;

  // View Switching
  function showView(viewId) {
    views.forEach(view => view.classList.remove('active'));
    document.getElementById(viewId).classList.add('active');
    navButtons.forEach(button => {
        button.classList.toggle('active', button.getAttribute('onclick').includes(viewId));
    });
  }

  navButtons.forEach(button => {
    button.addEventListener('click', () => {
      const viewId = button.getAttribute('onclick').match(/'([^']+)'/)[1];
      showView(viewId);
    });
  });

  // Modal Handling
  addTaskBtn.addEventListener('click', () => {
    taskModal.style.display = 'block';
    document.getElementById('modalTitle').textContent = 'Add Task';
    taskForm.reset();
    currentEditIndex = null;
  });

  closeModal.addEventListener('click', () => {
    taskModal.style.display = 'none';
  });

  window.addEventListener('click', (event) => {
    if (event.target == taskModal) {
      taskModal.style.display = 'none';
    }
  });

  // Task Management
  taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const task = {
      title: document.getElementById('taskTitle').value,
      dueDate: document.getElementById('taskDueDate').value,
      priority: document.getElementById('taskPriority').value,
      status: document.getElementById('taskStatus').value
    };

    if (currentEditIndex !== null) {
        tasks[currentEditIndex] = task;
    } else {
        tasks.push(task);
    }
    
    renderTasks();
    taskModal.style.display = 'none';
  });

  function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
      const taskElement = document.createElement('div');
      taskElement.className = `task ${task.status.toLowerCase()}`;
      if (new Date(task.dueDate) < new Date() && task.status !== 'Completed') {
        taskElement.classList.add('overdue');
      }

      taskElement.innerHTML = `
        <h3>${task.title}</h3>
        <p>Due: ${task.dueDate}</p>
        <p>Priority: ${task.priority}</p>
        <p>Status: ${task.status}</p>
        <button onclick="editTask(${index})">Edit</button>
        <button onclick="deleteTask(${index})">Delete</button>
      `;
      taskList.appendChild(taskElement);
    });
  }

  window.editTask = (index) => {
    currentEditIndex = index;
    const task = tasks[index];
    document.getElementById('modalTitle').textContent = 'Edit Task';
    document.getElementById('taskTitle').value = task.title;
    document.getElementById('taskDueDate').value = task.dueDate;
    document.getElementById('taskPriority').value = task.priority;
    document.getElementById('taskStatus').value = task.status;
    taskModal.style.display = 'block';
  }

  window.deleteTask = (index) => {
    tasks.splice(index, 1);
    renderTasks();
  }
  
  // Search
  document.getElementById('search').addEventListener('input', (e) => {
      const searchTerm = e.target.value.toLowerCase();
      const filteredTasks = tasks.filter(task => task.title.toLowerCase().includes(searchTerm));
      // This is a simplified search. For a full implementation, you'd re-render a filtered list.
      // For now, we'll just log to console to show it works.
      console.log(filteredTasks);
  });

  // Initial Load
  showView('tasks');
  renderTasks();
});
