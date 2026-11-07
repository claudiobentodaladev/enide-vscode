import { analyze } from "./src/utils/syntax/analyze";
import assert from "node:assert/strict";
const T = ["number", "string", "bool", "object"];
const k = (src: string) => analyze(src, T).map((i) => `${i.kind}@${i.line}:${src.slice(i.start, i.end)}`);

assert.deepEqual(k('number a = 1;\nstring s = "x";'), []);
assert.deepEqual(k('if (a) {\n  print("a");\n'), ["unclosedBlock@1:{"]);
assert.deepEqual(k('number l = [1, 2;'), ["unclosedBracket@1:["]);
assert.deepEqual(k('print("abc);\nnumber a = 1;'), ["unclosedString@1:\""]);
assert.deepEqual(k('number a = 1; /* never closed\nnumber b = 2;'), ["unclosedComment@1:/*"]);
assert.deepEqual(k('number a = 1;\n}\nnumber b = 2;'), ["strayBrace@2:}"]);
assert.deepEqual(k('number a = 1; ]'), ["strayBracket@1:]"]);
assert.deepEqual(k('string s = "{ [ ; /* }";'), []);
assert.deepEqual(k('number a = 1 number b = 2;'), ["missingSemicolon@1:number"]);
assert.deepEqual(k('string s = "number x = 1"; number y = 2;'), []);
assert.deepEqual(k('object o = {\n number a = 1;\n number b = 2;\n};\nnumber c = 3;'), []);
assert.deepEqual(k('number a = 1;\nnumber b = 2\nnumber c = 3;'), ["missingSemicolon@3:number"]);
// after a stray brace, later statements still split correctly (CLI would not)
assert.deepEqual(k('}\nnumber a = 1 number b = 2;'), ["strayBrace@1:}", "missingSemicolon@2:number"]);
// nested blocks closed correctly
assert.deepEqual(k('function f() {\n if (a) {\n  x;\n }\n}\n'), []);
// unclosed inner reports the innermost opener
assert.deepEqual(k('function f() {\n if (a) {\n  x;\n}\n'), ["unclosedBlock@1:{"]);
console.log("ok");
