import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { discoverEldo, createEldoClient, resolveEldoHome } from "../sdk/eldo-client.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const BIN = join(ROOT, "bin", "eldo.mjs");
const REG = JSON.parse(readFileSync(join(ROOT, "registry", "employees.json"), "utf8"));

function runCli(args, env = {}) {
  return spawnSync(process.execPath, [BIN, ...args], {
    encoding: "utf8",
    env: { ...process.env, ...env },
  });
}

test("registry has all 14 verified AI employees, 2 companions, and valid teams", () => {
  assert.equal(REG.employees.length, 14);
  assert.equal(REG.companions.length, 2);
  assert.equal(REG.website, "https://eldobrowser.com");

  const ids = new Set();
  for (const e of REG.employees) {
    assert.ok(e.id && !ids.has(e.id), `duplicate or missing id: ${e.id}`);
    ids.add(e.id);
    assert.match(e.url, /^https:\/\/github\.com\/wonseokjung\//);
    assert.ok(Array.isArray(e.install) && e.install[0] === "npx", `invalid install cmd for ${e.id}`);
    assert.ok(e.summary && e.summaryKo && e.name && e.nameKo);
  }
  for (const t of REG.teams) {
    assert.ok(t.members.length > 0);
    for (const m of t.members) {
      assert.ok(ids.has(m), `team ${t.id} references unknown member ${m}`);
    }
  }
});

test("CLI list --json returns all 14 employees and teams cleanly", () => {
  const r = runCli(["list", "--json"]);
  assert.equal(r.status, 0, r.stderr);
  const out = JSON.parse(r.stdout);
  assert.equal(out.employees.length, 14);
  assert.equal(out.teams.length, 5);
  assert.equal(out.website, "https://eldobrowser.com");
});

test("CLI hire --team solo-founder --dry-run previews without executing", () => {
  const r = runCli(["hire", "--team", "solo-founder", "--dry-run"]);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /HIRE PLAN \(DRY RUN\)/);
  assert.match(r.stdout, /accountant/);
  assert.match(r.stdout, /marketer/);
});

test("CLI doctor --json and download succeed cleanly", () => {
  const d = runCli(["doctor", "--json"]);
  assert.equal(d.status, 0, d.stderr);
  const parsed = JSON.parse(d.stdout);
  assert.equal(parsed.totalCatalogEmployees, 14);
  assert.equal(parsed.downloadUrl, "https://eldobrowser.com");

  const dl = runCli(["download"]);
  assert.equal(dl.status, 0, dl.stderr);
  assert.match(dl.stdout, /ELDO-macOS-arm64\.dmg/);
  assert.match(dl.stdout, /ELDO-Windows-x64-Setup\.exe/);
});

test("SDK discoverEldo gracefully handles missing runtime directory", () => {
  const missing = "/tmp/eldo-nonexistent-test-dir-999999";
  assert.equal(resolveEldoHome(missing), missing);
  const info = discoverEldo({ home: missing });
  assert.equal(info.running, false);
  assert.equal(info.downloadUrl, "https://eldobrowser.com");

  const client = createEldoClient({ home: missing });
  assert.equal(client.discover().running, false);
});
