import test from "node:test";import assert from "node:assert/strict";import {validateTitle as v,closeOutcome as c} from "./model.mjs";
test("valid title normalized",()=>assert.deepEqual(v("  Sample  "),{ok:true,title:"Sample"}));
test("blank rejected",()=>assert.equal(v("  ").ok,false));
test("nonstring rejected",()=>assert.equal(v(null).ok,false));
test("80-character boundary accepted",()=>assert.equal(v("a".repeat(80)).ok,true));
test("81-character boundary rejected",()=>assert.equal(v("a".repeat(81)).ok,false));
test("save outcome",()=>assert.equal(c("save"),"saved"));
test("cancel and escape discard",()=>{assert.equal(c("cancel"),"dismissed");assert.equal(c("escape"),"dismissed");});
test("unknown reason rejected",()=>assert.throws(()=>c("other"),/Unknown/));
