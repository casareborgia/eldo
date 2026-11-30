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

test("registry has 6 browser-powered + 7 studio public open-source AI employees, OPCT standalone redirect, and valid teams", () => {
  assert.equal(REG.employees.length, 13);
  assert.equal(REG.companions.length, 2);
  assert.equal(REG.website, "https://eldobrowser.com");
  assert.equal(REG.employees.filter((e) => e.usesBrowser).length, 6);
  assert.equal(REG.employees.filter((e) => !e.usesBrowser).length, 7);
  assert.ok(!REG.employees.some((e) => /connect-ai-autonomous-company/.test(e.url || "")), "private repo must not be in public install catalog");

  const ids = new Set();
  for (const e of REG.employees) {
    assert.ok(e.id && !ids.has(e.id), `duplicate or missing id: ${e.id}`);
    ids.add(e.id);
    assert.match(e.url, /^https:\/\/github\.com\/wonseokjung\//);
    assert.ok(Array.isArray(e.install) && e.install[0] === "npx", `invalid install cmd for ${e.id}`);
    assert.ok(e.summary && e.summaryKo && e.name && e.nameKo);
    assert.ok(e.promptKo && e.promptEn, `missing verified prompts for ${e.id}`);
    assert.ok(Array.isArray(e.skillAliases) && e.skillAliases.includes(e.skillName));
  }
  for (const t of REG.teams) {
    assert.ok(t.members.length > 0);
    for (const m of t.members) {
      assert.ok(ids.has(m), `team ${t.id} references unknown member ${m}`);
    }
  }
});

test("CLI list --json, info, prompts, and hq -> opct.ai standalone redirect work cleanly", () => {
  const r = runCli(["list", "--json"]);
  assert.equal(r.status, 0, r.stderr);
  const out = JSON.parse(r.stdout);
  assert.equal(out.employees.length, 13);
  assert.equal(out.teams.length, 6);
  assert.equal(out.website, "https://eldobrowser.com");

  // Asking about legacy `hq` gracefully directs users to https://opct.ai instead of 404
  const hqInfo = runCli(["info", "hq", "--json"]);
  assert.equal(hqInfo.status, 0, hqInfo.stderr);
  const parsedHq = JSON.parse(hqInfo.stdout);
  assert.equal(parsedHq.standaloneApp, true);
  assert.equal(parsedHq.url, "https://opct.ai");

  const hqHire = runCli(["hire", "hq", "--dry-run"]);
  assert.equal(hqHire.status, 0, hqHire.stderr);
  assert.match(hqHire.stdout, /https:\/\/opct\.ai/);

  const prompts = runCli(["prompts", "--browser", "--json"]);
  assert.equal(prompts.status, 0, prompts.stderr);
  assert.equal(JSON.parse(prompts.stdout).length, 6);
});

test("CLI hire --team browser-crew --dry-run previews all 6 browser employees without executing", () => {
  const r = runCli(["hire", "--team", "browser-crew", "--dry-run"]);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /HIRE PLAN \(DRY RUN\)/);
  assert.match(r.stdout, /6 selected/);
  assert.match(r.stdout, /accountant/);
  assert.match(r.stdout, /image/);
});

test("CLI doctor --json and download succeed cleanly", () => {
  const d = runCli(["doctor", "--json"]);
  assert.equal(d.status, 0, d.stderr);
  const parsed = JSON.parse(d.stdout);
  assert.equal(parsed.totalCatalogEmployees, 13);
  assert.equal(parsed.downloadUrl, "https://eldobrowser.com");

  const dl = runCli(["download"]);
  assert.equal(dl.status, 0, dl.stderr);
  assert.match(dl.stdout, /ELDO-macOS-arm64\.dmg/);
  assert.match(dl.stdout, /ELDO-Windows-x64-Setup\.exe/);
});

test("SDK discoverEldo and createEldoClient expose crew() cleanly", () => {
  const missing = "/tmp/eldo-nonexistent-test-dir-999999";
  assert.equal(resolveEldoHome(missing), missing);
  const info = discoverEldo({ home: missing });
  assert.equal(info.running, false);
  assert.equal(info.downloadUrl, "https://eldobrowser.com");

  const client = createEldoClient({ home: missing });
  assert.equal(client.discover().running, false);
  assert.equal(typeof client.crew, "function");
});
