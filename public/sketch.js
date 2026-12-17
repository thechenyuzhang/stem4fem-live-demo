let classifier;
let canvas;
let label;
let confidence;
let revision = 0;
const backgroundColor = 150;

function preload() {
  classifier = ml5.imageClassifier("DoodleNet");
}

function setup() {
  canvas = createCanvas(300, 300);
  background(backgroundColor);
  canvas.mouseReleased(classifyCanvas);
  const button = createButton("Clear Canvas");
  button.mousePressed(clearCanvas);
  label = createDiv("Label: ...");
  label.attribute("aria-live", "polite");
  confidence = createDiv("Confidence: ...");
}

function draw() {
  if (!mouseIsPressed || mouseX < 0 || mouseX >= width || mouseY < 0 || mouseY >= height) return;
  revision++;
  strokeWeight(15);
  stroke(0);
  line(pmouseX, pmouseY, mouseX, mouseY);
}

function classifyCanvas() {
  const request = ++revision;
  label.elt.textContent = "Label: checking...";
  confidence.elt.textContent = "Confidence: ...";
  classifier.classify(canvas, (error, results) => {
    // A new stroke or a clear action makes the earlier prediction obsolete.
    if (request !== revision) return;
    const best = results && results[0];
    if (error || !best || !best.label || !Number.isFinite(best.confidence)) {
      label.elt.textContent = "Label: unavailable";
      return;
    }
    label.elt.textContent = "Label: " + best.label;
    confidence.elt.textContent = "Confidence: " + best.confidence.toFixed(2);
  });
}

function clearCanvas() {
  revision++;
  background(backgroundColor);
  label.elt.textContent = "Label: ...";
  confidence.elt.textContent = "Confidence: ...";
}
