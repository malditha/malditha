import {columns, addTask, moveTask, removeTask} from './model.mjs';
let tasks = [];
const board = document.querySelector('#board');
const status = document.querySelector('#status');
function render(focusId) {
  board.replaceChildren();
  for (const column of columns) {
    const section = document.createElement('section');
    const heading = document.createElement('h2');
    heading.textContent = column + ' (' + tasks.filter(t => t.column === column).length + ')';
    section.append(heading);
    const list = document.createElement('ul');
    for (const task of tasks.filter(t => t.column === column)) {
      const item = document.createElement('li');
      const title = document.createElement('p'); title.textContent = task.title;
      const label = document.createElement('label'); label.textContent = 'Move ' + task.title;
      const select = document.createElement('select'); select.id = 'move-' + task.id;
      label.htmlFor = select.id;
      for (const name of columns) { const option = document.createElement('option'); option.textContent = name; option.value = name; option.selected = name === column; select.append(option); }
      select.addEventListener('change', () => { tasks = moveTask(tasks, task.id, select.value); render(select.id); status.textContent = task.title + ' moved to ' + select.value + '.'; });
      const remove = document.createElement('button'); remove.textContent = 'Remove'; remove.setAttribute('aria-label', 'Remove ' + task.title);
      remove.addEventListener('click', () => { tasks = removeTask(tasks, task.id); render(); document.querySelector('#title').focus(); status.textContent = task.title + ' removed.'; });
      item.append(title, label, select, remove); list.append(item);
    }
    if (!list.children.length) { const empty = document.createElement('li'); empty.textContent = 'No tasks'; list.append(empty); }
    section.append(list); board.append(section);
  }
  if (focusId) document.getElementById(focusId)?.focus();
}
document.querySelector('#add').addEventListener('submit', event => {
  event.preventDefault();
  const input = document.querySelector('#title');
  try { tasks = addTask(tasks, input.value, crypto.randomUUID()); render(); input.value = ''; input.focus(); status.textContent = 'Task added to Todo.'; }
  catch (error) { status.textContent = error.message; input.focus(); }
});
render();
