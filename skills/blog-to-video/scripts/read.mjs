#!/usr/bin/env node
// Reads a blog post (URL, .html or .md) into source.json: title, paragraphs and images, with nothing added.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, extname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { cli } from "./project.mjs";

const { args } = cli("Usage: node read.mjs <url | post.html | post.md> <folder>");
const [from, folder] = args;
if (!folder) throw new Error("Missing the folder to write to");
const dir = resolve(folder);
const isUrl = /^https?:\/\//.test(from);
const clean = (s) => s.replace(/\s+/g, " ").trim();
const base = isUrl ? from : pathToFileURL(resolve(from)).href;

let raw;
if (isUrl) {
  const res = await fetch(from, { headers: { "user-agent": "Mozilla/5.0 (compatible; blog-to-video)" }, signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`${from} answered ${res.status}. Save the page or paste the text into a .md file instead.`);
  raw = await res.text();
} else raw = readFileSync(resolve(from), "utf8");

function fromMarkdown(md) {
  let title = "";
  const front = md.match(/^---\n([\s\S]*?)\n---\n/);
  if (front) {
    title = front[1].match(/^title:\s*["']?(.+?)["']?\s*$/m)?.[1] ?? "";
    md = md.slice(front[0].length);
  }
  const images = [...md.matchAll(/!\[([^\]]*)\]\(([^)\s]+)[^)]*\)/g)].map((m) => ({ alt: clean(m[1]), src: new URL(m[2], base).href }));
  const blocks = md
    .replace(/```[\s\S]*?```/g, "")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .split(/\n\s*\n|\n(?=\s*(?:[-*+]|\d+\.|#{1,6})\s)/)
    .map((b) => {
      const heading = b.match(/^\s*#{1,6}\s+(.*)/);
      return { type: heading ? "heading" : "text", text: clean((heading ? heading[1] : b.replace(/^\s*(?:[-*+>]|\d+\.)\s+/gm, "")).replace(/[*_`]{1,3}/g, "")) };
    })
    .filter((b) => b.text);
  if (!title && blocks[0]?.type === "heading") title = blocks.shift().text;
  return { title, blocks, images };
}

async function fromHtml(html) {
  let deps;
  try {
    deps = [await import("linkedom"), await import("@mozilla/readability")];
  } catch {
    console.error(`Run once: (cd "${resolve(import.meta.dirname, "..")}" && npm install)`);
    process.exit(1);
  }
  const [{ parseHTML }, { Readability }] = deps;
  const article = new Readability(parseHTML(html).document).parse();
  if (!article?.content) throw new Error("No article found on that page. Paste its text into a .md file instead.");
  const { document } = parseHTML(`<html><body>${article.content}</body></html>`);
  const images = [...document.querySelectorAll("img[src]")].map((i) => ({ alt: clean(i.getAttribute("alt") ?? ""), src: new URL(i.getAttribute("src"), base).href }));
  const blocks = [...document.querySelectorAll("h1,h2,h3,h4,p,li,blockquote")]
    .filter((el) => !el.querySelector("p,li,blockquote"))
    .map((el) => ({ type: /^H\d$/i.test(el.tagName) ? "heading" : "text", text: clean(el.textContent) }))
    .filter((b) => b.text);
  return { title: clean(article.title ?? ""), blocks, images };
}

const post = isUrl || [".html", ".htm"].includes(extname(from)) ? await fromHtml(raw) : fromMarkdown(raw);
if (!post.blocks.length) throw new Error("The post has no readable text");
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "source.json"), JSON.stringify({ from, ...post }, null, 2) + "\n");
const words = post.blocks.reduce((n, b) => n + b.text.split(" ").length, 0);
console.log(`"${post.title}": ${post.blocks.length} blocks, ${words} words, ${post.images.length} images -> ${join(dir, "source.json")}`);
