import test from "node:test";import assert from "node:assert/strict";import {createQueue as q,enqueue as add,dismiss,current} from "./queue.mjs";
test("empty queue",()=>assert.equal(current(q()),null));
test("trim and unique id",()=>assert.deepEqual(add(q()," Hi ").items,[{id:1,message:"Hi"}]));
test("FIFO order",()=>{let s=add(add(q(),"First"),"Second");assert.equal(current(s).message,"First");assert.equal(current(dismiss(s,1)).message,"Second");});
test("capacity bound",()=>{let s=q();for(let i=0;i<5;i++)s=add(s,"Message");assert.throws(()=>add(s,"Extra"),/full/);});
test("dismiss frees capacity",()=>{let s=q();for(let i=0;i<5;i++)s=add(s,"Message");assert.equal(add(dismiss(s,1),"New").items.length,5);});
test("invalid messages rejected",()=>{for(const x of [" ",null,"x".repeat(121)])assert.throws(()=>add(q(),x));});
test("state remains immutable",()=>{const s=q();add(s,"Hi");assert.equal(s.items.length,0);});
test("unknown id preserves entries",()=>{const s=add(q(),"Hi");assert.deepEqual(dismiss(s,99).items,s.items);});
