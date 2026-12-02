import test from "node:test";import assert from "node:assert/strict";import {initialState,transition} from "./model.mjs";
test("starts idle",()=>assert.deepEqual(initialState(),{phase:"idle",requestId:0}));
test("start creates pending request",()=>assert.deepEqual(transition(initialState(),{type:"start"}),{phase:"loading",requestId:1}));
for(const [type,phase]of [["success","success"],["failure","error"],["cancel","cancelled"]])test(type,()=>assert.equal(transition({phase:"loading",requestId:1},{type,requestId:1}).phase,phase));
test("stale completion is ignored",()=>{const s={phase:"loading",requestId:2};assert.equal(transition(s,{type:"success",requestId:1}),s);});
test("completion after cancellation is ignored",()=>{const s={phase:"cancelled",requestId:1};assert.equal(transition(s,{type:"success",requestId:1}),s);});
test("retry increments request id",()=>assert.equal(transition({phase:"error",requestId:1},{type:"start"}).requestId,2));
test("unknown events rejected",()=>assert.throws(()=>transition(initialState(),{type:"other"}),/Unknown/));
