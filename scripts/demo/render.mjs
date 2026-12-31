// For maintainers: rebuilds the four board pictures and the demo video in assets/ from the real board and demo.html.
// This is not part of the plugin. Needs Chrome, ffmpeg and playwright-core:
//   npm install --no-save playwright-core && node scripts/demo/render.mjs
// Only the pictures, without the video:
//   node scripts/demo/render.mjs --pictures
// Only check some moments, as PNG files in a folder:
//   node scripts/demo/render.mjs --stills /tmp/stills 4 20 41
import { chromium } from 'playwright-core';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url)), root = join(here, '../..'), assets = join(root, 'assets');
const template = readFileSync(join(root, 'plugins/new-year-resolution/skills/new-year-resolution/assets/board-template.html'), 'utf8');
const pictures = readFileSync(join(root, 'plugins/new-year-resolution/skills/new-year-resolution/assets/collage-pictures.html'), 'utf8');
const sample = JSON.parse(readFileSync(join(here, '../board-sample.json'), 'utf8'));
delete sample.preview;

// The sample board as it looked after a given number of monthly check-ins.
function board(through, updated, theme) {
  const goals = sample.goals.map(g => ({ ...g,
    ...(g.months && { months: Object.fromEntries(Object.entries(g.months).filter(([m]) => +m <= through)) }),
    ...(g.milestones && { milestones: g.milestones.map(m => ({ ...m, done: m.done && m.due < updated })) }) }));
  const block = JSON.stringify({ ...sample, goals, theme, throughMonth: through, updated }).replace(/</g, '\\u003c');
  return template.replace(/(id="data">\n)[\s\S]*?(\n<\/script>)/, (_, a, b) => a + block + b) + (theme === 'collage' ? pictures : '');
}
const pages = { startTiles: board(0, ''), start: board(0, '', 'collage'), january: board(1, '2027-02-01', 'collage'), march: board(3, '2027-04-01', 'collage') };

const browser = await chromium.launch({ channel: 'chrome' });
async function film() {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, reducedMotion: 'reduce' });
  page.on('pageerror', e => { throw e; });
  await page.goto(pathToFileURL(join(here, 'demo.html')).href);
  await page.evaluate(p => setup(p), pages);
  return page;
}
const args = process.argv.slice(2);
if (args[0] === '--stills') {
  const page = await film();
  mkdirSync(args[1], { recursive: true });
  for (const t of args.slice(2)) { await page.evaluate(t => draw(t), +t); await page.screenshot({ path: join(args[1], t + '.png') }); }
} else {
  const size = { viewport: { width: 1440, height: 790 }, deviceScaleFactor: 1.5, reducedMotion: 'reduce' };
  for (const [theme, end] of [[undefined, ''], ['collage', '-collage']]) {
    const still = await browser.newPage(size);
    await still.setContent(board(3, '2027-04-01', theme));
    for (const [view, name] of [['vision', 'vision-board'], ['scorecard', 'scorecard']]) {
      await still.click('#tab-' + view);
      await still.evaluate(() => { document.activeElement.blur(); return document.fonts.ready.then(() => new Promise(r => setTimeout(r, 300))); });
      await still.screenshot({ path: join(assets, `new-year-resolution-${name}${end}.png`) });
    }
  }
}
if (!args.length) {
  const dir = mkdtempSync(join(tmpdir(), 'demo-')), fps = 30;
  const workers = await Promise.all([1, 2, 3, 4].map(film)), total = Math.round(await workers[0].evaluate(() => END) * fps);
  let next = 0;
  await Promise.all(workers.map(async page => {
    for (let i; (i = next++) < total;) {
      await page.evaluate(t => draw(t), i / fps);
      await page.screenshot({ path: join(dir, String(i).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 95 });
    }
  }));
  const ff = (...a) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...a]), mp4 = join(assets, 'new-year-resolution-demo.mp4');
  ff('-framerate', String(fps), '-i', join(dir, '%05d.jpg'), '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-crf', '24', '-preset', 'slow', '-tune', 'animation', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', mp4);
  // From the frames, not the video: video noise makes flat colours flicker and the GIF much bigger.
  ff('-framerate', String(fps), '-i', join(dir, '%05d.jpg'), '-vf', 'fps=10,scale=900:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[p];[b][p]paletteuse=dither=none:diff_mode=rectangle', join(assets, 'new-year-resolution-demo.gif'));
  rmSync(dir, { recursive: true });
  console.log(`Wrote ${total} frames, ${total / fps} seconds`);
}
await browser.close();
