# Can one more stroke change a prediction?

**STEM for FEM · January 23, 2021** · [Drawing exercise](https://github.com/thechenyuzhang/ml5-exploration) · [Reference solution](https://github.com/thechenyuzhang/stem4fem-answer)

Ask the room to predict what a classifier will call a circle. Release the pointer, wait for the first label, then ask which single mark would most change the answer.

| Moment | Prompt for the class | What to capture |
| --- | --- | --- |
| Circle alone | What could this be? | Several plausible names |
| Add rays | Which possibilities just disappeared? | The new top label and score |
| Start over | What if we draw the rays first? | A second sequence of predictions |

The order of the strokes is the teaching variable. Drawing the same object twice does not guarantee identical pixels, so treat any difference as a reason to inspect both images. A single changed label cannot tell us what feature the model used.

<details>
<summary>Run the original workshop and rehearse the interaction offline</summary>

## Demonstration sequence

1. Install the locked dependencies with Yarn Classic using `yarn install --frozen-lockfile`. In a compatible React Scripts 4 environment, start the page with `yarn start`.
2. Draw a circle and release the pointer. Note the top guess and its score. Add a few rays, release again and compare.
3. Press **Clear Canvas** immediately after a stroke. A delayed answer from the previous drawing should never reappear on the cleared canvas.

[React](src/App.js) supplies the workshop heading. The [p5 sketch](public/sketch.js) owns the canvas, model callback and clear button. [The HTML entry](public/index.html) loads external scripts. A visible heading alone does not establish that the classifier loaded.

## Offline rehearsal

Run `node check-sketch.cjs` to check the interaction logic with simulated callbacks, including a result that arrives late. No model is loaded in this test. For the visual demonstration, check CDN and model access in advance. The displayed score describes this prediction only, and the model may choose a different category than the artist intended.

The [reference solution](https://github.com/thechenyuzhang/stem4fem-answer) walks through the sketch lifecycle.

</details>
