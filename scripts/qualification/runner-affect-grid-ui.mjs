import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";
import { build } from "esbuild";
import { readRunnerRecipe } from "../../experiment-runner/src/recipe.js";

const root = resolve(import.meta.dirname, "../..");
const [chrome, destination, recipePath = join(root, "test/fixtures/planner-recipe-locations-current-v1.canonical.json")] = process.argv.slice(2);
assert.ok(chrome && destination, "Usage: node scripts/qualification/runner-affect-grid-ui.mjs <chrome> <new-output-dir> [recipe]");
const output = resolve(destination);
await mkdir(output);
const receipt = await readRunnerRecipe(await readFile(recipePath), []);
const feedback = receipt.recipe.segments.P5;
assert.equal(feedback.presentation.renderer, "grid");
assert.equal(feedback.visual.hideFeedback, false);

const bundle = await build({ stdin: { resolveDir: root, contents: `
  import { runnerMasterFeedbackState } from './experiment-runner/src/recipe.js';
  import { createResearchPreview } from './experiment-planner/web/src/research/preview.js';
  import { previewOverlayMarkup } from './experiment-planner/web/src/research/feedback-surface.js';

  const stage = document.querySelector('.research-preview-stage');
  stage.innerHTML = previewOverlayMarkup({ includeFace: true });
  const preview = createResearchPreview(stage);
  const query = selector => stage.querySelector(selector);
  const shown = node => node?.checkVisibility() === true;
  const check = (condition, message) => { if (!condition) throw Error(message); };
  const result = document.querySelector('output');
  const feedback = ${JSON.stringify(feedback)};

  try {
    for (const mode of ['continuous', 'stepwise']) {
      const state = runnerMasterFeedbackState({ ...feedback, response: { ...feedback.response, mode } });
      preview.update(state);
      const grid = query('[data-preview-grid]');
      const lines = query('[data-preview-quadrant-lines]');
      const cursor = query('[data-preview-grid-cursor]');
      const outline = query('[data-preview-quadrant-outline]');
      check(shown(lines) && lines.getTotalLength() === 600, mode + ' shows the perimeter and center axes');
      check(lines.getAttribute('stroke') === (feedback.gridColor ?? '#ffffff'), mode + ' uses the saved or default line color');
      check(Number(lines.getAttribute('stroke-width')) === feedback.visual.grid.lineThickness, mode + ' uses the saved line thickness');
      check(!shown(query('[data-preview-grid-canvas]')), mode + ' has no gradient');
      check(!shown(grid.querySelector('[data-preview-tile-lines]')), mode + ' has no tiles');
      for (const surface of [stage, stage.parentElement]) {
        check(getComputedStyle(surface).backgroundColor === 'rgba(0, 0, 0, 0)', mode + ' has transparent surfaces');
      }
      check(shown(cursor) && cursor.getAttribute('cx') === '50' && cursor.getAttribute('cy') === '50', mode + ' shows the neutral cursor');
      check(Number(cursor.getAttribute('r')) === feedback.visual.grid.cursorSize, mode + ' uses the saved cursor radius');
      const x = 4 / (feedback.response.grid.columns - 1);
      const y = 4 / (feedback.response.grid.rows - 1);
      preview.update({ x, y, grid: { ...state.grid, showOutline: false } });
      check(Math.abs(Number(cursor.getAttribute('cx')) - (50 + x * 50)) < 0.001 &&
        Math.abs(Number(cursor.getAttribute('cy')) - (50 - y * 50)) < 0.001, mode + ' cursor follows the response');
      check(shown(lines) && !shown(outline) && getComputedStyle(cursor).strokeWidth === '0px', mode + ' keeps the axes when outline is off');
      preview.update({ grid: state.grid });
      const width = state.grid.showOutline ? state.grid.outlineThickness * 2 : 0;
      check(shown(outline) === (width > 0) && getComputedStyle(cursor).strokeWidth === width + 'px', mode + ' restores the optional outline');
    }
    result.textContent = 'Grid checks passed';
  } catch (error) {
    result.textContent = error.message;
  }
` }, bundle: true, write: false });
const stylesheet = pathToFileURL(join(root, "experiment-runner/runner.css"));
const page = join(output, "grid.html");
await writeFile(page, `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="${stylesheet}">
  <div class="runner-shell runner-presentation" style="background:#4b6c66">
    <div class="run-stage runner-master-layout">
      <aside class="run-feedback-stage" style="width:340px;height:340px;top:24px;left:48px">
        <div class="research-preview-stage" data-preview-variant="studio"></div>
      </aside>
    </div>
  </div>
  <output hidden></output><script>${bundle.outputFiles[0].text}</script>`);
const { stdout } = await promisify(execFile)(chrome, ["--headless=new", "--disable-gpu", "--no-first-run",
  `--user-data-dir=${join(output, "profile")}`, "--window-size=520,540", "--force-device-scale-factor=1",
  "--virtual-time-budget=1000", `--screenshot=${join(output, "grid.png")}`, "--dump-dom", pathToFileURL(page).href],
{ windowsHide: true, timeout: 45000, maxBuffer: 8_000_000 });
const result = stdout.match(/<output hidden="">([^<]*)<\/output>/u)?.[1];
assert.equal(result, "Grid checks passed");
console.log(`Continuous and stepwise grid checks passed for recipe ${receipt.canonicalSourceByteSha256}.`);
