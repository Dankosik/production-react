import assert from "node:assert/strict";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { basename, dirname, join, relative, resolve, sep } from "node:path";

const read = (path) => readFileSync(path, "utf8");
const skillsRoot = resolve("skills");
const MAX_MODEL_DESCRIPTION_CHARS = 300;

function walkMarkdown(dir) {
  if (!existsSync(dir)) return [];
  const results = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walkMarkdown(full));
    else if (entry.name.endsWith(".md")) results.push(full);
  }
  return results.sort();
}

function parseSimpleYamlMap(yamlText, where) {
  const data = {};
  const lines = yamlText.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    if (raw.trim() === "" || raw.trim().startsWith("#")) continue;
    const match = raw.match(/^([a-zA-Z0-9_-]+):(.*)$/);
    assert.ok(match, `${where}: invalid frontmatter line: ${raw}`);
    const [, key, rest] = match;
    assert.ok(!(key in data), `${where}: duplicate frontmatter key \`${key}\``);
    const trimmed = rest.trim();
    if (trimmed === ">-" || trimmed === ">" || trimmed === "|-" || trimmed === "|") {
      const folded = trimmed.startsWith(">");
      const blockLines = [];
      while (i + 1 < lines.length && (/^ {2,}/.test(lines[i + 1]) || lines[i + 1].trim() === "")) {
        i++;
        blockLines.push(lines[i].replace(/^ {2}/, ""));
      }
      data[key] = folded
        ? blockLines.map((line) => line.trim()).filter(Boolean).join(" ")
        : blockLines.join("\n").trimEnd();
    } else if (
      (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
      (trimmed.startsWith("'") && trimmed.endsWith("'"))
    ) {
      data[key] = trimmed.slice(1, -1);
    } else {
      assert.ok(
        !trimmed.includes(": "),
        `${where}: unquoted ": " in \`${key}\` value — quote it or use a block scalar`,
      );
      if (trimmed === "true") data[key] = true;
      else if (trimmed === "false") data[key] = false;
      else data[key] = trimmed;
    }
  }
  return data;
}

function validateSkillMetadata(skillDir) {
  const dirName = basename(skillDir);
  const entryPath = join(skillDir, "SKILL.md");
  const where = relative(process.cwd(), entryPath);
  assert.ok(existsSync(entryPath), `Missing ${where}`);
  const text = read(entryPath);
  const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  assert.ok(fm, `${where}: missing YAML frontmatter block`);
  const data = parseSimpleYamlMap(fm[1], where);

  assert.equal(data.name, dirName, `${where}: \`name\` must match directory \`${dirName}\``);
  assert.match(
    data.name,
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    `${where}: \`name\` must be lowercase kebab-case`,
  );
  assert.ok(
    typeof data.description === "string" && data.description.trim().length > 0,
    `${where}: missing non-empty \`description\``,
  );

  const userInvoked = data["disable-model-invocation"] === true;
  if (!userInvoked) {
    assert.ok(
      data.description.length <= MAX_MODEL_DESCRIPTION_CHARS,
      `${where}: model-invoked description is ${data.description.length} chars (max ${MAX_MODEL_DESCRIPTION_CHARS})`,
    );
  }

  const openaiYamlPath = join(skillDir, "agents", "openai.yaml");
  const openaiWhere = relative(process.cwd(), openaiYamlPath);
  assert.ok(existsSync(openaiYamlPath), `Missing ${openaiWhere}`);
  const openaiText = read(openaiYamlPath);
  assert.match(openaiText, /display_name:\s*"[^"]+"/, `${openaiWhere}: missing interface.display_name`);
  assert.match(
    openaiText,
    /short_description:\s*"[^"]+"/,
    `${openaiWhere}: missing interface.short_description`,
  );
  const hasDisallowImplicit = /allow_implicit_invocation:\s*false\b/.test(openaiText);
  assert.equal(
    hasDisallowImplicit,
    userInvoked,
    `${openaiWhere}: policy.allow_implicit_invocation: false must match disable-model-invocation: true in ${where}`,
  );
}

function localLinks(path, { allowExternal }) {
  const targets = [];
  let inCode = false;
  for (const line of read(path).split(/\r?\n/)) {
    if (/^\s*(?:`{3,}|~{3,})/.test(line)) {
      inCode = !inCode;
      continue;
    }
    if (inCode) continue;
    for (const [, target] of line.matchAll(/\]\(([^)]+)\)/g)) {
      if (target.startsWith("https://") || target.startsWith("http://")) {
        assert.ok(
          allowExternal,
          `External URL inside agent skill ${relative(process.cwd(), path)}: ${target} (move provenance to docs/engineering-notes.md)`,
        );
        continue;
      }
      const [filePart, anchor] = target.split("#");
      const dest = filePart ? resolve(dirname(path), filePart) : path;
      const skillDir = path.startsWith(skillsRoot + sep)
        ? join(skillsRoot, relative(skillsRoot, path).split(sep)[0])
        : null;
      const root = skillDir ?? process.cwd();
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

const skillDirs = readdirSync(skillsRoot, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => join(skillsRoot, entry.name))
  .sort();
assert.ok(skillDirs.length > 0, "No skills found under skills/");

let totalReferences = 0;
for (const skillDir of skillDirs) {
  validateSkillMetadata(skillDir);
  const entryPath = join(skillDir, "SKILL.md");
  const pages = walkMarkdown(join(skillDir, "references"));
  totalReferences += pages.length;

  const graph = new Map();
  for (const file of [entryPath, ...pages]) {
    graph.set(file, localLinks(file, { allowExternal: false }));
  }

  const reachable = new Set();
  const queue = [entryPath];
  while (queue.length > 0) {
    const current = queue.pop();
    if (reachable.has(current) || !current.startsWith(skillDir + sep)) continue;
    reachable.add(current);
    for (const next of graph.get(current) ?? []) queue.push(next);
  }
  for (const page of pages) {
    assert.ok(
      reachable.has(page),
      `Unreachable reference from ${relative(process.cwd(), entryPath)}: ${relative(skillDir, page)}`,
    );
  }
}

for (const docPath of [
  resolve("README.md"),
  resolve("docs/engineering-notes.md"),
  resolve("docs/evaluation.md"),
]) {
  localLinks(docPath, { allowExternal: true });
}

const examplesDir = join(skillsRoot, "react-coder", "references", "examples");
const examplePages = walkMarkdown(examplesDir);
assert.ok(examplePages.length > 0, "No worked examples found");

const examples = new Map();
for (const pagePath of examplePages) {
  const page = basename(pagePath);
  const text = read(pagePath);
  let index = 0;
  for (const [, lang, code] of text.matchAll(
    /^```(tsx?)\r?\n([\s\S]*?)^```\s*$/gm,
  )) {
    index++;
    const stem = basename(page, ".md") + (index > 1 ? "-" + index : "");
    const name =
      stem + (page === "verification.md" ? ".test." : ".") + lang;
    assert.ok(!examples.has(name), "Duplicate example: " + name);
    examples.set(name, code);
  }
  assert.equal(
    index,
    [...text.matchAll(/^```tsx?\s*$/gm)].length,
    "Unclosed example in " + page,
  );
}

assert.ok(
  examples.has("verification.test.tsx"),
  "Missing interaction test example",
);

const output = resolve("tests/generated");
rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });
for (const [name, code] of examples) writeFileSync(join(output, name), code);
console.log(
  "Checked %d skills, %d references, and extracted %d examples.",
  skillDirs.length,
  totalReferences,
  examples.size,
);
