const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
const pending = [];
const output = [];
const sketch = vm.createContext({
  ml5: {imageClassifier: () => ({classify: (_, done) => pending.push(done)})},
  createCanvas: () => ({mouseReleased() {}}),
  createButton: () => ({mousePressed() {}}),
  background() {},
  createDiv(textContent) {
    const elt = {textContent};
    output.push(elt);
    return {elt, attribute() {}};
  }
});
vm.runInContext(fs.readFileSync(__dirname + "/public/sketch.js", "utf8"), sketch);
sketch.preload();
sketch.setup();
const result = [{label: "sun", confidence: 0.854}];
sketch.classifyCanvas();
sketch.clearCanvas();
pending.shift()(null, result);
assert.equal(output[0].textContent, "Label: ...");
sketch.classifyCanvas();
pending.shift()(null, []);
assert.equal(output[0].textContent, "Label: unavailable");
sketch.classifyCanvas();
sketch.classifyCanvas();
pending.pop()(null, result);
pending.shift()(new Error("stale"));
assert.equal(output[0].textContent, "Label: sun");
assert.equal(output[1].textContent, "Confidence: 0.85");
console.log("Clear, empty results, callback order and rounding passed.");
