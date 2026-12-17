import assert from "node:assert/strict";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from "node:fs";
import { basename, dirname, join, relative, resolve, sep } from "node:path";

const skill = resolve("skills/react-coder");
const refs = join(skill, "references");
const read = (path) => readFileSync(path, "utf8");
const entryPath = join(skill, "SKILL.md");
const entry = read(entryPath);
assert.match(
  entry,
  /^---\r?\nname: react-coder\r?\ndescription: >-\r?\n  \S[\s\S]*?(?:\r?\nlicense: MIT OR Apache-2\.0)?\r?\n---\r?\n/,
);

function localLinks(path) {
  const targets = [];
  let inCode = false;
  for (const line of read(path).split(/\r?\n/)) {
    if (/^\s*(?:`{3,}|~{3,})/.test(line)) {
      inCode = !inCode;
      continue;
    }
    if (inCode) continue;
    for (const [, target] of line.matchAll(/\]\(([^)]+)\)/g)) {
      if (target.startsWith("https://")) continue;
      const [filePart, anchor] = target.split("#");
      const dest = filePart ? resolve(dirname(path), filePart) : path;
      const root = path.startsWith(skill + sep) ? skill : process.cwd();
      assert.ok(
        !relative(root, dest).startsWith("..") && existsSync(dest),
        `Broken local link in ${relative(process.cwd(), path)}: ${target}`,
      );
      if (anchor) {
        const headings = [...read(dest).matchAll(/^#+ +(.+)$/gm)].map((m) =>
          m[1].toLowerCase().replace(/[^\w\s-]/g, "").replace(/ /g, "-"),
        );
        assert.ok(
          headings.includes(anchor),
          `Broken anchor in ${relative(process.cwd(), path)}: ${target}`,
        );
      }
      targets.push(dest);
    }
  }
  return targets;
}

const pages = readdirSync(refs).filter((name) => name.endsWith(".md"));
assert.ok(pages.length > 0, "No references found");
const examples = new Map();
for (const page of pages) {
  const text = read(join(refs, page));
  let index = 0;
  for (const [, lang, code] of text.matchAll(
    /^```(tsx?)\r?\n([\s\S]*?)^```\s*$/gm,
  )) {
    index++;
    const stem = basename(page, ".md") + (index > 1 ? "-" + index : "");
    const name =
      stem + (page === "interaction-tests.md" ? ".test." : ".") + lang;
    assert.ok(!examples.has(name), "Duplicate example: " + name);
    examples.set(name, code);
  }
  assert.equal(
    index,
    [...text.matchAll(/^```tsx?\s*$/gm)].length,
    "Unclosed example in " + page,
  );
}

const graph = new Map();
for (const path of [
  entryPath,
  ...pages.map((name) => join(refs, name)),
  resolve("README.md"),
  resolve("docs/engineering-notes.md"),
  resolve("docs/evaluation.md"),
]) {
  graph.set(path, localLinks(path));
}

const reachable = new Set();
const queue = [entryPath];
while (queue.length > 0) {
  const current = queue.pop();
  if (reachable.has(current) || !current.startsWith(skill + sep)) continue;
  reachable.add(current);
  for (const next of graph.get(current) ?? []) queue.push(next);
}
for (const page of pages) {
  assert.ok(
    reachable.has(join(refs, page)),
    "Unreachable reference from SKILL.md: " + page,
  );
}

assert.ok(
  examples.has("interaction-tests.test.tsx"),
  "Missing interaction test",
);
const output = "tests/generated";
mkdirSync(output, { recursive: true });
for (const name of readdirSync(output)) {
  assert.ok(examples.has(name), "Remove stale generated file: " + name);
}
for (const [name, code] of examples) writeFileSync(join(output, name), code);
console.log(
  "Checked %d references and extracted %d examples.",
  pages.length,
  examples.size,
);
