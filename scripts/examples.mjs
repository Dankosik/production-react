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
const entry = read(join(skill, "SKILL.md"));
assert.match(entry, /^---\r?\nname: react-coder\r?\ndescription: >-\r?\n  \S/);

const pages = readdirSync(refs).filter((name) => name.endsWith(".md"));
assert.ok(pages.length > 0, "No references found");
const examples = new Map();
for (const page of pages) {
  assert.ok(
    entry.includes("(references/" + page + ")"),
    "Unlinked reference: " + page,
  );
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

for (const path of [
  join(skill, "SKILL.md"),
  ...pages.map((name) => join(refs, name)),
  resolve("README.md"),
  resolve("docs/engineering-notes.md"),
  resolve("docs/evaluation.md"),
]) {
  for (const [, target] of read(path).matchAll(/\]\(([^)]+)\)/g)) {
    if (target.startsWith("https://") || target.startsWith("#")) continue;
    const dest = resolve(dirname(path), target.split("#")[0]);
    const root = path.startsWith(skill + sep) ? skill : process.cwd();
    assert.ok(
      !relative(root, dest).startsWith("..") && existsSync(dest),
      "Broken local link: " + target,
    );
  }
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
