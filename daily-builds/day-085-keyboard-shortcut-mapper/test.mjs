import test from "node:test";import assert from "node:assert/strict";import {normalizeShortcut as n,validateMappings as v} from "./shortcuts.mjs";
test("normalizes modifier order and key",()=>assert.equal(n("shift + control + k"),"Ctrl+Shift+K"));
test("command alias",()=>assert.equal(n("Cmd+K"),"Meta+K"));
test("named keys",()=>assert.equal(n("Alt+ArrowDown"),"Alt+ArrowDown"));
test("single key",()=>assert.equal(n("k"),"K"));
test("invalid combinations",()=>{for(const x of ["Ctrl++K","Ctrl+Ctrl+K","Hyper+K","Ctrl+F99",""])assert.throws(()=>n(x));});
test("duplicates reference first row",()=>assert.deepEqual(v([{action:"A",shortcut:"Ctrl+k"},{action:"B",shortcut:"control+K"},{action:"C",shortcut:"Ctrl+K"}]).map(x=>x.conflictWith),[null,1,1]));
test("different modifiers remain distinct",()=>assert.equal(v([{action:"A",shortcut:"Ctrl+K"},{action:"B",shortcut:"Meta+K"}])[1].conflictWith,null));
test("limits and labels",()=>{assert.throws(()=>v(Array(51).fill({action:"A",shortcut:"K"})));assert.throws(()=>v([{action:" ",shortcut:"K"}]));});
