#!/usr/bin/env node
// Structural validation for the skills in this repo.
// Checks:
//   1. Every skills/<dir> has SKILL.md and README.md.
//   2. SKILL.md has valid frontmatter: name matches dir, description present
//      and within spec length limits, name matches spec pattern.
//   3. Relative links in SKILL.md and README.md resolve.
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { dirname, resolve, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const skillsDir = resolve(root, "skills");
const errors = [];

function fail(msg) {
  errors.push(msg);
}

function parseFrontmatter(text, label) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) {
    fail(`${label}: missing YAML frontmatter`);
    return null;
  }
  const fields = {};
  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!kv) {
      fail(`${label}: cannot parse frontmatter line: ${line}`);
      continue;
    }
    let value = kv[2].trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    fields[kv[1]] = value;
  }
  return fields;
}

function checkLinks(file) {
  const text = readFileSync(file, "utf8");
  const dir = dirname(file);
  const label = relative(root, file);
  // Markdown links/images: [text](target) or ![alt](target)
  const re = /!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  let m;
  while ((m = re.exec(text))) {
    const target = m[1];
    if (/^(https?:|mailto:|#|data:)/i.test(target)) continue;
    const clean = target.split("#")[0].split("?")[0];
    if (!clean) continue;
    const resolved = resolve(dir, decodeURIComponent(clean));
    if (!existsSync(resolved)) {
      fail(`${label}: broken relative link "${target}"`);
    }
  }
}

if (!existsSync(skillsDir) || !statSync(skillsDir).isDirectory()) {
  fail("skills/ directory is missing");
} else {
  const dirs = readdirSync(skillsDir).filter((entry) =>
    statSync(resolve(skillsDir, entry)).isDirectory(),
  );

  if (dirs.length === 0) fail("skills/ contains no skills");

  for (const dir of dirs) {
    const skillDir = resolve(skillsDir, dir);
    const skillMd = resolve(skillDir, "SKILL.md");
    const readmeMd = resolve(skillDir, "README.md");
    const label = `skills/${dir}`;

    if (!existsSync(skillMd)) fail(`${label}: missing SKILL.md`);
    if (!existsSync(readmeMd)) fail(`${label}: missing README.md`);

    if (existsSync(skillMd)) {
      const text = readFileSync(skillMd, "utf8");
      const fm = parseFrontmatter(text, `${label}/SKILL.md`);
      if (fm) {
        if (!fm.name) {
          fail(`${label}/SKILL.md: frontmatter missing "name"`);
        } else {
          if (fm.name !== dir) {
            fail(`${label}/SKILL.md: name "${fm.name}" does not match directory "${dir}"`);
          }
          if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(fm.name) || fm.name.length > 64) {
            fail(`${label}/SKILL.md: name must be 1-64 chars of lowercase alphanumerics and hyphens`);
          }
        }
        if (!fm.description) {
          fail(`${label}/SKILL.md: frontmatter missing "description"`);
        } else if (fm.description.length > 1024) {
          fail(`${label}/SKILL.md: description is ${fm.description.length} chars (max 1024)`);
        }
      }
      checkLinks(skillMd);
    }

    if (existsSync(readmeMd)) checkLinks(readmeMd);
  }
}

if (errors.length > 0) {
  console.error(`Skill validation failed (${errors.length}):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(`Skill validation passed (${readdirSync(skillsDir).length} skill(s)).`);
