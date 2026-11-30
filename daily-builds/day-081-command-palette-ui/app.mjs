import { commands, filterCommands, nextIndex } from "./palette.mjs";

const openButton = document.querySelector("#open-palette");
const dialog = document.querySelector("#command-dialog");
const input = document.querySelector("#command-search");
const list = document.querySelector("#command-list");
const empty = document.querySelector("#empty-state");
const status = document.querySelector("#action-status");
const closeButton = document.querySelector("#close-palette");

let visibleCommands = [...commands];
let activeIndex = 0;

function optionId(command) {
  return `command-${command.id}`;
}

function setActive(index) {
  activeIndex = index;
  const options = [...list.querySelectorAll('[role="option"]')];
  options.forEach((option, optionIndex) => {
    const selected = optionIndex === activeIndex;
    option.setAttribute("aria-selected", String(selected));
    option.classList.toggle("is-active", selected);
  });
  const active = options[activeIndex];
  input.setAttribute("aria-activedescendant", active?.id ?? "");
  active?.scrollIntoView({ block: "nearest" });
}

function render() {
  list.replaceChildren();
  for (const command of visibleCommands) {
    const item = document.createElement("li");
    item.id = optionId(command);
    item.dataset.commandId = command.id;
    item.setAttribute("role", "option");
    item.setAttribute("aria-selected", "false");

    const text = document.createElement("span");
    const label = document.createElement("strong");
    const group = document.createElement("small");
    label.textContent = command.label;
    group.textContent = command.group;
    text.append(label, group);
    const shortcut = document.createElement("kbd");
    shortcut.textContent = command.shortcut;
    item.append(text, shortcut);
    list.append(item);
  }

  empty.hidden = visibleCommands.length > 0;
  setActive(visibleCommands.length ? Math.min(activeIndex, visibleCommands.length - 1) : -1);
}

function openPalette() {
  dialog.showModal();
  input.setAttribute("aria-expanded", "true");
  input.value = "";
  visibleCommands = [...commands];
  activeIndex = 0;
  render();
  input.focus();
}

function closePalette() {
  if (!dialog.open) return;
  dialog.close();
  input.setAttribute("aria-expanded", "false");
  openButton.focus();
}

function runCommand(command) {
  if (!command) return;
  status.textContent = `Selected: ${command.label}. This demo does not change any data.`;
  closePalette();
}

openButton.addEventListener("click", openPalette);
closeButton.addEventListener("click", closePalette);

input.addEventListener("input", () => {
  visibleCommands = filterCommands(commands, input.value);
  activeIndex = 0;
  render();
});

input.addEventListener("keydown", (event) => {
  const directions = { ArrowDown: 1, ArrowUp: -1, Home: "first", End: "last" };
  if (event.key in directions) {
    event.preventDefault();
    setActive(nextIndex(activeIndex, visibleCommands.length, directions[event.key]));
  } else if (event.key === "Enter" && activeIndex >= 0) {
    event.preventDefault();
    runCommand(visibleCommands[activeIndex]);
  } else if (event.key === "Escape") {
    event.preventDefault();
    closePalette();
  }
});

list.addEventListener("mousemove", (event) => {
  const option = event.target.closest('[role="option"]');
  if (!option) return;
  setActive([...list.children].indexOf(option));
});

list.addEventListener("click", (event) => {
  const option = event.target.closest('[role="option"]');
  if (!option) return;
  runCommand(visibleCommands[[...list.children].indexOf(option)]);
});

dialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closePalette();
});

document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLocaleLowerCase() === "k") {
    event.preventDefault();
    dialog.open ? closePalette() : openPalette();
  }
});

render();
