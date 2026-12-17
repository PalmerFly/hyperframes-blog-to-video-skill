// Compares the video's script with the post: quotes must be word for word, and every number must be in the post.
const norm = (s) => String(s).normalize("NFKC").toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/[\u2013\u2014]/g, "-").replace(/\s+/g, " ").trim();
const numbers = (s) => (norm(s).match(/\d+(?:[.,]\d+)*/g) ?? []).map((n) => n.replace(/,(?=\d{3}(?:\D|$))/g, ""));

export function checkFacts(script, source) {
  const text = norm([source.title, ...source.blocks.map((b) => b.text)].join(" \n "));
  const known = new Set(numbers(text));
  const problems = [];
  script.scenes.forEach((scene, i) => {
    const where = `scene ${i + 1} (${scene.type})`;
    if (scene.type === "quote" && !text.includes(norm(scene.text))) problems.push(`${where}: the quote is not in the post word for word`);
    const shown = [scene.text, scene.value, scene.label, scene.say, ...(scene.items ?? [])].filter(Boolean).join(" ");
    for (const n of numbers(shown)) if (!known.has(n)) problems.push(`${where}: the number ${n} is not in the post`);
  });
  return problems;
}
