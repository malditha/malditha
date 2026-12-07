import test from "node:test";import assert from "node:assert/strict";import {rows,filterRows as f} from "./filters.mjs";
test("all records by default",()=>assert.deepEqual(f(rows),rows));
test("trimmed case-insensitive query",()=>assert.deepEqual(f(rows,{query:" QUEUE "}).map(x=>x.id),[4]));
test("all terms required",()=>assert.deepEqual(f(rows,{query:"release notes"}).map(x=>x.id),[2]));
test("category and status intersect",()=>assert.deepEqual(f(rows,{category:"Design",status:"Draft"}).map(x=>x.id),[3]));
test("search and facets intersect",()=>assert.equal(f(rows,{query:"queue",category:"Design"}).length,0));
test("no match",()=>assert.equal(f(rows,{query:"absent"}).length,0));
test("stable input order and no mutation",()=>{const copy=JSON.stringify(rows);assert.deepEqual(f(rows,{status:"Active"}).map(x=>x.id),[1,4,6]);assert.equal(JSON.stringify(rows),copy);});
test("invalid facets rejected",()=>assert.throws(()=>f(rows,{status:"Unknown"}),/Invalid/));
