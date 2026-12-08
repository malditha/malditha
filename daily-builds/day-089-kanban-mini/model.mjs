export const columns = ['Todo', 'Doing', 'Done'];
export function addTask(tasks, title, id) {
  const clean = title.trim();
  if (!clean || clean.length > 120) throw new Error('Use a title from 1 to 120 characters.');
  if (!id || tasks.some(t => t.id === id)) throw new Error('Task ID must be unique.');
  return [...tasks, {id, title: clean, column: 'Todo'}];
}
export function moveTask(tasks, id, column) {
  if (!columns.includes(column)) throw new Error('Unknown column.');
  if (!tasks.some(t => t.id === id)) throw new Error('Task not found.');
  return tasks.map(t => t.id === id ? {...t, column} : t);
}
export function removeTask(tasks, id) {
  if (!tasks.some(t => t.id === id)) throw new Error('Task not found.');
  return tasks.filter(t => t.id !== id);
}
