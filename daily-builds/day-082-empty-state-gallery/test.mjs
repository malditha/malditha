import test from "node:test";import assert from "node:assert/strict";import {chooseState,filterItems} from "./states.mjs";
test("first use",()=>assert.equal(chooseState({failed:false,items:[],query:""}),"first-use"));
test("no results",()=>assert.equal(chooseState({failed:false,items:["One"],query:"two"}),"no-results"));
test("content",()=>assert.equal(chooseState({failed:false,items:["One"],query:" one "}),"content"));
test("error takes precedence",()=>assert.equal(chooseState({failed:true,items:[],query:""}),"error"));
test("filter preserves source",()=>{const a=["One","Two"];assert.deepEqual(filterItems(a,"TWO"),["Two"]);assert.equal(a.length,2);});
