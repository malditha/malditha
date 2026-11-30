export const commands = Object.freeze([
  { id: "new-note", label: "Create a new note", group: "Create", shortcut: "N" },
  { id: "new-task", label: "Create a task", group: "Create", shortcut: "T" },
  { id: "open-projects", label: "Open projects", group: "Navigate", shortcut: "P" },
  { id: "open-insights", label: "Open insights", group: "Navigate", shortcut: "I" },
  { id: "toggle-theme", label: "Toggle color theme", group: "Preferences", shortcut: "D" },
  { id: "show-shortcuts", label: "Show keyboard shortcuts", group: "Help", shortcut: "?" },
]);

export function normalize(value) {
  return value.trim().toLocaleLowerCase();
}

export function filterCommands(items, query) {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  if (!terms.length) return [...items];

  return items.filter((item) => {
    const searchable = normalize(`${item.label} ${item.group}`);
    return terms.every((term) => searchable.includes(term));
  });
}

export function nextIndex(current, length, direction) {
  if (!Number.isInteger(length) || length < 0) {
    throw new TypeError("length must be a non-negative integer");
  }
  if (length === 0) return -1;
  if (direction === "first") return 0;
  if (direction === "last") return length - 1;
  if (direction !== 1 && direction !== -1) {
    throw new TypeError("direction must be 1, -1, first or last");
  }
  const safeCurrent = Number.isInteger(current) && current >= 0 && current < length
    ? current
    : direction === 1 ? -1 : 0;
  return (safeCurrent + direction + length) % length;
}

export function commandById(items, id) {
  return items.find((item) => item.id === id) ?? null;
}
