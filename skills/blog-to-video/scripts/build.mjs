#!/usr/bin/env node
// Builds the video from script.json after checking it against the post.
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { dirname, extname, join, resolve } from "node:path";
import { checkFacts } from "./facts.mjs";
import { brandOf, cli, esc, finish, hyperframes, r, sizeOf, writeProject } from "./project.mjs";

const TYPES = ["title", "point", "quote", "stat", "list", "image", "end"];
const { args, flags } = cli("Usage: node build.mjs <script.json> [--check] [--render]");
const file = resolve(args[0]);
const dir = dirname(file);
const script = JSON.parse(readFileSync(file, "utf8"));
const source = JSON.parse(readFileSync(join(dir, "source.json"), "utf8"));
for (const [i, s] of script.scenes.entries()) if (!TYPES.includes(s.type)) throw new Error(`scene ${i + 1}: type must be one of ${TYPES.join(", ")}`);

const problems = checkFacts(script, source);
if (problems.length) {
  console.error(`The script says things the post doesn't:\n- ${problems.join("\n- ")}`);
  process.exit(1);
}

const brand = brandOf(script.brand);
const format = script.format ?? "16:9";
const [W, H] = sizeOf(format);
const tall = H >= W;
const out = join(dir, "video");
const assets = join(out, "assets");
mkdirSync(assets, { recursive: true });

const seconds = (path) => {
  const p = spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path], { encoding: "utf8" });
  const n = Number(p.stdout);
  if (!(n > 0)) throw new Error(`Could not read the length of ${path}`);
  return n;
};

// One voice file per line, named after its text: an unchanged line is never spoken twice.
function voice(scene) {
  if (!script.voice || !scene.say) return null;
  const hash = createHash("sha1").update(`${script.voice}|${scene.say}`).digest("hex").slice(0, 10);
  const name = `voice-${hash}.wav`;
  if (!existsSync(join(assets, name))) {
    writeFileSync(join(assets, `voice-${hash}.txt`), scene.say);
    hyperframes(out, ["tts", "--text-file", `assets/voice-${hash}.txt`, "--voice", script.voice, "--output", `assets/${name}`]);
  }
  return { name, length: seconds(join(assets, name)) };
}

async function picture(scene, i) {
  const ext = (extname(new URL(scene.src, "file:///").pathname) || ".jpg").toLowerCase();
  const name = `image-${i + 1}${ext}`;
  if (/^https?:/.test(scene.src)) {
    const res = await fetch(scene.src, { signal: AbortSignal.timeout(20000) });
    if (!res.ok) throw new Error(`scene ${i + 1}: the image answered ${res.status}`);
    writeFileSync(join(assets, name), Buffer.from(await res.arrayBuffer()));
  } else cpSync(scene.src.startsWith("file:") ? new URL(scene.src) : resolve(dir, scene.src), join(assets, name));
  return name;
}

// Japanese and Chinese have no spaces: two characters count as one word.
const words = (s) => {
  const text = [s.text, s.value, s.label, ...(s.items ?? [])].filter(Boolean).join(" ");
  const cjk = text.match(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/gu)?.length ?? 0;
  return text.split(/\s+/).length + cjk / 2;
};
// A big number never runs past the margins.
const fit = (v) => Math.round(Math.min(tall ? 230 : 260, (W - (tall ? 180 : 340)) / (String(v).length * 0.6)));
const body = [];
const js = [];
let t = 0;
for (const [i, s] of script.scenes.entries()) {
  const id = `s${i + 1}`;
  const v = voice(s);
  const d = v ? v.length + 0.7 : Math.max(2.8, words(s) / 3.2 + 1.2);
  const html = {
    title: () => `<h1>${esc(s.text)}</h1>${s.label ? `<p class="sub">${esc(s.label)}</p>` : ""}`,
    point: () => `<h2>${esc(s.text)}</h2>${s.label ? `<p class="sub">${esc(s.label)}</p>` : ""}`,
    quote: () => `<blockquote>${esc(s.text)}</blockquote>${s.label ? `<p class="sub">${esc(s.label)}</p>` : ""}`,
    stat: () => `<div class="value" style="font-size:${fit(s.value)}px">${esc(s.value)}</div><p class="sub">${esc(s.label)}</p>`,
    list: () => `${s.text ? `<h2>${esc(s.text)}</h2>` : ""}<ol>${s.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>`,
    end: () => `<h1>${esc(s.text)}</h1>${s.label ? `<p class="sub">${esc(s.label)}</p>` : ""}`,
    image: () => "",
  }[s.type]();
  const inner = s.type === "image" ? `<figure><img src="assets/${await picture(s, i)}" alt="${esc(s.label)}">${s.label ? `<figcaption>${esc(s.label)}</figcaption>` : ""}</figure>` : html;
  body.push(`<section id="${id}" class="clip scene ${s.type}" data-start="${r(t)}" data-duration="${r(d)}" data-track-index="1"><div class="in">${inner}</div></section>`);
  if (v) body.push(`<audio id="${id}-voice" class="clip" src="assets/${v.name}" data-start="${r(t + 0.25)}" data-duration="${r(v.length)}" data-track-index="2" data-volume="1"></audio>`);
  const parts = s.type === "list" ? `#${id} h2, #${id} li` : `#${id} .in > *`;
  js.push(`tl.fromTo("${parts}", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", stagger: ${s.type === "list" ? r(Math.min(0.9, (d - 1.6) / s.items.length)) : 0.14} }, ${r(t + 0.1)});`);
  t += d;
}

const px = (wide, narrow) => `${tall ? narrow : wide}px`;
const css = `
.scene { display: flex; align-items: center; padding: 0 ${px(170, 90)}; }
.in { width: 100%; }
h1 { font-size: ${px(108, 92)}; line-height: 1.06; letter-spacing: -0.035em; font-weight: 700; text-wrap: balance; }
h2 { font-size: ${px(80, 74)}; line-height: 1.12; letter-spacing: -0.025em; font-weight: 700; text-wrap: balance; }
.sub { margin-top: 34px; font-size: ${px(42, 44)}; line-height: 1.35; color: ${brand.muted}; max-width: 30em; }
blockquote { font-size: ${px(70, 64)}; line-height: 1.25; font-weight: 700; color: ${brand.accent}; text-wrap: balance; }
.value { line-height: 1; font-weight: 900; letter-spacing: -0.05em; color: ${brand.accent}; font-variant-numeric: tabular-nums; }
ol { margin-top: 44px; padding-left: 1.3em; font-size: ${px(50, 50)}; line-height: 1.3; }
li { margin-bottom: 24px; padding-left: .3em; }
li::marker { color: ${brand.accent}; font-weight: 700; }
figure { text-align: center; }
figure img { max-width: 100%; max-height: ${Math.round(H * 0.72)}px; border-radius: 16px; }
figcaption { margin-top: 26px; font-size: ${px(36, 40)}; color: ${brand.muted}; }`;

writeProject(out, { title: source.title || "Blog post video", width: W, height: H, duration: t, brand, css, body: body.join("\n"), script: js.join("\n") });
console.log(`${script.scenes.length} scenes, ${r(t)} s, ${format}. Quotes and numbers match the post.`);
finish(out, flags, "post");
