import test from "node:test";import assert from "node:assert/strict";import {fluidType,sizeAt} from "./scale.mjs";
test("endpoints",()=>{const s=fluidType(24,56);assert.equal(sizeAt(s,320),24);assert.equal(sizeAt(s,1280),56);});
test("midpoint",()=>assert.equal(sizeAt(fluidType(24,56),800),40));
test("clamped outside range",()=>{const s=fluidType(24,56);assert.equal(sizeAt(s,100),24);assert.equal(sizeAt(s,2000),56);});
test("constant size",()=>assert.equal(sizeAt(fluidType(24,24),900),24));
test("rem and viewport expression",()=>assert.equal(fluidType(16,32,400,1200).css,"clamp(1rem, calc(0.5rem + 2vw), 2rem)"));
test("bad ranges rejected",()=>{for(const args of [[30,20],[10,20],[12,100],[12,24,800,400],[12,24,320,4000]])assert.throws(()=>fluidType(...args),RangeError);});
test("nonfinite values rejected",()=>assert.throws(()=>fluidType(NaN,24),TypeError));
test("invalid modeled width rejected",()=>assert.throws(()=>sizeAt(fluidType(16,32),-1),RangeError));
