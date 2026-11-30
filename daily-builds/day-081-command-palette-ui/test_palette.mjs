import assert from "node:assert/strict";
import test from "node:test";
import { commandById, commands, filterCommands, nextIndex, normalize } from "./palette.mjs";

test("normalize trims and folds case", () => {
  assert.equal(normalize("  OPEN Projects  "), "open projects");
});

test("an empty query returns a new complete list", () => {
  const result = filterCommands(commands, "   ");
  assert.deepEqual(result, commands);
  assert.notEqual(result, commands);
});

test("filtering matches labels and groups case-insensitively", () => {
  assert.deepEqual(filterCommands(commands, "PROJECT").map((item) => item.id), ["open-projects"]);
  assert.deepEqual(filterCommands(commands, "create").map((item) => item.id), ["new-note", "new-task"]);
});

test("every search term must match the same command", () => {
  assert.deepEqual(filterCommands(commands, "open navigate").map((item) => item.id), ["open-projects", "open-insights"]);
  assert.deepEqual(filterCommands(commands, "create help"), []);
});

test("forward and backward movement wrap", () => {
  assert.equal(nextIndex(2, 3, 1), 0);
  assert.equal(nextIndex(0, 3, -1), 2);
});

test("home, end, empty and invalid current states are deterministic", () => {
  assert.equal(nextIndex(1, 4, "first"), 0);
  assert.equal(nextIndex(1, 4, "last"), 3);
  assert.equal(nextIndex(0, 0, 1), -1);
  assert.equal(nextIndex(-1, 4, 1), 0);
});

test("invalid navigation inputs are rejected", () => {
  assert.throws(() => nextIndex(0, -1, 1), /non-negative integer/);
  assert.throws(() => nextIndex(0, 3, 2), /direction/);
});

test("command lookup returns a command or null", () => {
  assert.equal(commandById(commands, "toggle-theme")?.label, "Toggle color theme");
  assert.equal(commandById(commands, "missing"), null);
});
