const addTaskBtn = document.getElementById('addTaskBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

window.addEventListener('load', loadTasks);
addTaskBtn.addEventListener('click', addTask);

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === '') return;

  const task = { text: taskText, completed: false };
  const li = createTaskElement(task);
  taskList.appendChild(li);
  saveTask(task);

  taskInput.value = '';
}

function createTaskElement(task) {
  const li = document.createElement('li');
  const taskSpan = document.createElement('span');
  taskSpan.textContent = task.text;

  if (task.completed) {
    taskSpan.classList.add('completed');
  }

  // ✅ Mark Done Button
  const doneBtn = document.createElement('button');
  doneBtn.textContent = '✅ Done';
  doneBtn.classList.add('done-btn');
  doneBtn.addEventListener('click', () => {
    taskSpan.classList.toggle('completed');
    updateTaskStatus(task.text);
  });

  // ❌ Delete Button
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '❌';
  deleteBtn.classList.add('delete-btn');
  deleteBtn.addEventListener('click', () => {
    li.remove();
    deleteTask(task.text);
  });

  li.appendChild(taskSpan);
  li.appendChild(doneBtn);
  li.appendChild(deleteBtn);
  return li;
}

function saveTask(task) {
  const tasks = getTasks();
  tasks.push(task);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function getTasks() {
  return JSON.parse(localStorage.getItem('tasks')) || [];
}

function loadTasks() {
  const tasks = getTasks();
  tasks.forEach(task => {
    const li = createTaskElement(task);
    taskList.appendChild(li);
  });
}

function updateTaskStatus(taskText) {
  const tasks = getTasks();
  const updatedTasks = tasks.map(t => {
    if (t.text === taskText) t.completed = !t.completed;
    return t;
  });
  localStorage.setItem('tasks', JSON.stringify(updatedTasks));
}

function deleteTask(taskText) {
  const tasks = getTasks().filter(t => t.text !== taskText);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}
