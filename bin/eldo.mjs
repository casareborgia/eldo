#!/usr/bin/env node
/**
 * ELDO CLI — Open-Source Hub for The Browser for AI Agents & 14 AI Employees.
 * Zero external npm dependencies · Node.js 20+
 *
 * Usage:
 *   npx github:wonseokjung/eldo                     Show ELDO status & all 14 AI Employees
 *   npx github:wonseokjung/eldo list [--json]       List every employee & companion tool
 *   npx github:wonseokjung/eldo info <id> [--json]  Show verified prompts, repo & install cmd
 *   npx github:wonseokjung/eldo prompts [--ready]   Print ready-to-paste trigger prompts
 *   npx github:wonseokjung/eldo teams               List curated Autonomous Company teams
 *   npx github:wonseokjung/eldo hire <ids|team>     Hire AI employees (--dry-run | --yes)
 *   npx github:wonseokjung/eldo doctor [--json]     Inspect ELDO browser, agents & skills
 *   npx github:wonseokjung/eldo download [--open]   Get macOS / Windows ELDO installers
 */
import { readFileSync, existsSync, mkdirSync, copyFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { homedir } from "node:os";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { discoverEldo, resolveEldoHome } from "../sdk/eldo-client.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PKG = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));
const REG = JSON.parse(readFileSync(join(ROOT, "registry", "employees.json"), "utf8"));

const tty = Boolean(process.stdout.isTTY);
const gold = (s) => (tty ? `\x1b[38;2;231;183;102m${s}\x1b[0m` : s);
const amber = (s) => (tty ? `\x1b[38;2;214;137;42m${s}\x1b[0m` : s);
const bold = (s) => (tty ? `\x1b[1m${s}\x1b[0m` : s);
const dim = (s) => (tty ? `\x1b[2m${s}\x1b[0m` : s);
const ok = (s) => (tty ? `\x1b[38;2;52;211;153m${s}\x1b[0m` : s);

const args = process.argv.slice(2);
const cmd = (args[0] && !args[0].startsWith("-")) ? args[0] : (args.includes("--list") ? "list" : args.includes("--version") || args.includes("-v") ? "version" : args.includes("--help") || args.includes("-h") ? "help" : "list");
const rest = (args[0] && !args[0].startsWith("-")) ? args.slice(1) : args;

const hasFlag = (name) => rest.includes(name) || args.includes(name);
const flagVal = (name) => {
  const i = rest.indexOf(name);
  return i >= 0 && rest[i + 1] && !rest[i + 1].startsWith("-") ? rest[i + 1] : null;
};

function detectAgentDirs(env = process.env, home = homedir()) {
  const claude = env.CLAUDE_CONFIG_DIR || join(home, ".claude");
  const codex = env.CODEX_HOME || join(home, ".codex");
  return [
    { id: "claude", label: "Claude Code", detect: [claude], skills: join(claude, "skills") },
    { id: "antigravity", label: "Antigravity", detect: [join(home, ".gemini", "config"), join(home, ".gemini", "antigravity")], skills: join(home, ".gemini", "config", "skills") },
    { id: "codex", label: "Codex", detect: [codex], skills: join(codex, "skills") },
    { id: "cursor", label: "Cursor", detect: [join(home, ".cursor")], skills: join(home, ".cursor", "skills") },
    { id: "agents", label: "Shared .agents", detect: [join(home, ".agents")], skills: join(home, ".agents", "skills") },
  ].filter((a) => a.detect.some((d) => existsSync(d)));
}

function installedInAgents(empOrName, dirs) {
  const names = typeof empOrName === "string"
    ? [empOrName]
    : [...new Set([empOrName.skillName, ...(empOrName.skillAliases || [])].filter(Boolean))];
  return dirs
    .filter((d) => names.some((n) => existsSync(join(d.skills, n, "SKILL.md"))))
    .map((d) => d.label);
}

function isSkillInstalled(empOrName, dirs) {
  return installedInAgents(empOrName, dirs).length > 0;
}

function header() {
  console.log("");
  console.log(`  ${gold("◆")} ${bold("ELDO")} ${dim(`v${PKG.version} — The Browser for AI Agents & 14 Open-Source AI Employees`)}`);
  console.log(`  ${dim("For AI-Native & Autonomous Companies · by CONNECT AI LAB · https://eldobrowser.com")}`);
  console.log("");
}

function cmdList() {
  const dirs = detectAgentDirs();
  const browser = discoverEldo();
  const installed = new Set(REG.employees.filter((e) => isSkillInstalled(e, dirs)).map((e) => e.id));

  if (hasFlag("--json")) {
    console.log(JSON.stringify({
      version: PKG.version,
      website: REG.website,
      browser,
      agentsDetected: dirs.map((d) => d.label),
      installedEmployees: [...installed],
      teams: REG.teams,
      employees: REG.employees.map((e) => ({ ...e, installedIn: installedInAgents(e, dirs), ready: installed.has(e.id) })),
      companions: REG.companions,
    }, null, 2));
    return;
  }

  header();
  const bState = browser.running
    ? ok(`RUNNING (127.0.0.1:${browser.port}, ${browser.mode} mode)`)
    : existsSync(resolveEldoHome())
      ? amber("INSTALLED (stopped — launch ELDO.app)")
      : dim("Not installed yet → Download free at https://eldobrowser.com");
  console.log(`  ${bold("ELDO Browser")}   ${bState}`);
  console.log(`  ${bold("AI Agents")}      ${dirs.length ? dirs.map((d) => d.label).join(" · ") : dim("None detected yet")}`);
  console.log(`  ${bold("Crew Ready")}     ${ok(`${installed.size} / ${REG.employees.length}`)} ${dim("installed locally")}`);
  console.log("");

  const groups = [
    ["browser-native", "BROWSER-POWERED AI EMPLOYEES & HQ (7) — Works with ELDO"],
    ["studio", "CREATIVE, MEDIA & GLOBAL STUDIO EMPLOYEES (7)"],
  ];
  for (const [cat, title] of groups) {
    console.log(`  ${gold("◆")} ${bold(title)}`);
    for (const e of REG.employees.filter((x) => x.category === cat)) {
      const mark = installed.has(e.id) ? ok("✓") : dim("·");
      const idCol = amber(e.id.padEnd(14));
      const nameCol = e.name.padEnd(26);
      const verCol = dim(`v${e.version}`.padEnd(8));
      console.log(`    ${mark} ${idCol} ${nameCol} ${verCol} ${dim(e.summary)}`);
    }
    console.log("");
  }

  console.log(`  ${gold("◆")} ${bold("COMPANION OPEN-SOURCE TOOLS (2)")}`);
  for (const c of REG.companions) {
    console.log(`    ${dim("·")} ${amber(c.id.padEnd(14))} ${c.name.padEnd(32)} ${dim(c.url)}`);
  }
  console.log("");
  console.log(`  ${bold("Quick Commands:")}`);
  console.log(`    ${gold("npx github:wonseokjung/eldo hire --team solo-founder --dry-run")}   ${dim("Preview team install")}`);
  console.log(`    ${gold("npx github:wonseokjung/eldo info marketer")}                        ${dim("Inspect repo & real prompts")}`);
  console.log(`    ${gold("npx github:wonseokjung/eldo prompts --ready")}                      ${dim("Prompts for installed crew")}`);
  console.log(`    ${gold("npx github:wonseokjung/eldo download")}                             ${dim("Download ELDO macOS/Win")}`);
  console.log("");
}

function cmdInfo() {
  const id = rest.find((a) => !a.startsWith("-"));
  if (!id) {
    console.error("Usage: npx github:wonseokjung/eldo info <employee-id> [--json]");
    console.error(`Valid IDs: ${REG.employees.map((e) => e.id).join(", ")}`);
    process.exit(1);
  }
  const emp = REG.employees.find((e) => e.id === id || e.skillName === id || (e.skillAliases || []).includes(id));
  if (!emp) {
    console.error(`Unknown employee "${id}". Valid IDs: ${REG.employees.map((e) => e.id).join(", ")}`);
    process.exit(1);
  }
  const dirs = detectAgentDirs();
  const agents = installedInAgents(emp, dirs);
  const payload = { ...emp, ready: agents.length > 0, installedIn: agents };
  if (hasFlag("--json")) {
    console.log(JSON.stringify(payload, null, 2));
    return;
  }
  header();
  console.log(`  ${gold("◆")} ${bold(emp.name)} ${dim(`(${emp.nameKo})`)}`);
  console.log(`    ${bold("ID")}          ${amber(emp.id)}   ${dim(`v${emp.version} · ${emp.usesBrowser ? "Browser-Powered (ELDO)" : "Studio"}`)}`);
  console.log(`    ${bold("Status")}      ${agents.length ? ok(`Ready (${agents.join(" · ")})`) : dim("Not installed yet")}`);
  console.log(`    ${bold("Skill Dir")}   ${emp.skillName}`);
  console.log(`    ${bold("GitHub")}      ${emp.url}`);
  console.log(`    ${bold("Summary")}     ${emp.summary}`);
  console.log(`    ${bold("설명")}        ${emp.summaryKo}`);
  console.log("");
  console.log(`  ${bold("Verified Trigger Prompts (paste into Claude Code / Antigravity / Cursor):")}`);
  console.log(`    ${gold("KO")}  “${emp.promptKo}”`);
  console.log(`    ${gold("EN")}  “${emp.promptEn}”`);
  console.log("");
  console.log(`  ${bold("Hire Command:")}`);
  console.log(`    ${gold(`npx github:wonseokjung/eldo hire ${emp.id} --yes`)}`);
  console.log(`    ${dim(`or directly: ${emp.runCommand}`)}`);
  console.log("");
}

function cmdPrompts() {
  const dirs = detectAgentDirs();
  let items = REG.employees.map((e) => ({
    ...e,
    ready: isSkillInstalled(e, dirs),
    installedIn: installedInAgents(e, dirs),
  }));
  if (hasFlag("--browser")) items = items.filter((e) => e.usesBrowser);
  if (hasFlag("--studio")) items = items.filter((e) => !e.usesBrowser);
  if (hasFlag("--ready")) items = items.filter((e) => e.ready);

  if (hasFlag("--json")) {
    console.log(JSON.stringify(items.map((e) => ({
      id: e.id, name: e.name, nameKo: e.nameKo, ready: e.ready, usesBrowser: e.usesBrowser,
      promptKo: e.promptKo, promptEn: e.promptEn, url: e.url,
    })), null, 2));
    return;
  }

  header();
  console.log(`  ${gold("◆")} ${bold(`VERIFIED AI EMPLOYEE PROMPTS (${items.length})`)}`);
  console.log("");
  if (!items.length) {
    console.log(`    ${dim("No matching installed employees yet. Run: npx github:wonseokjung/eldo hire --team solo-founder --yes")}`);
    console.log("");
    return;
  }
  for (const e of items) {
    const mark = e.ready ? ok("● Ready") : dim("○ +Hire");
    console.log(`    ${amber(e.id.padEnd(14))} ${bold(e.name.padEnd(26))} ${mark}`);
    console.log(`    ${" ".repeat(14)} ${gold("KO")}  “${e.promptKo}”`);
    console.log(`    ${" ".repeat(14)} ${dim("EN")}  “${e.promptEn}”`);
    console.log("");
  }
}

function cmdTeams() {
  if (hasFlag("--json")) {
    console.log(JSON.stringify(REG.teams, null, 2));
    return;
  }
  header();
  console.log(`  ${gold("◆")} ${bold("CURATED AUTONOMOUS COMPANY TEAMS")}`);
  console.log("");
  for (const t of REG.teams) {
    console.log(`    ${amber(t.id.padEnd(14))} ${bold(t.name)} ${dim(`(${t.members.length} employees)`)}`);
    console.log(`    ${" ".repeat(14)} ${dim(t.description)}`);
    console.log(`    ${" ".repeat(14)} ${dim("Members:")} ${t.members.join(", ")}`);
    console.log(`    ${" ".repeat(14)} ${gold(`npx github:wonseokjung/eldo hire --team ${t.id} --yes`)}`);
    console.log("");
  }
}

function resolveSelection() {
  const teamId = flagVal("--team");
  const wantAll = hasFlag("--all");
  const pos = rest.filter((a, i) => !a.startsWith("-") && rest[i - 1] !== "--team");

  let ids = [];
  if (wantAll) {
    ids = REG.employees.map((e) => e.id);
  } else if (teamId) {
    const team = REG.teams.find((t) => t.id === teamId);
    if (!team) {
      console.error(`Unknown team "${teamId}". Available: ${REG.teams.map((t) => t.id).join(", ")}`);
      process.exit(1);
    }
    ids = [...team.members];
  } else if (pos.length) {
    for (const token of pos) {
      for (const part of token.split(",").map((s) => s.trim()).filter(Boolean)) {
        const team = REG.teams.find((t) => t.id === part);
        if (team) ids.push(...team.members);
        else ids.push(part);
      }
    }
  } else {
    console.error("Specify employee IDs or a team, e.g.:");
    console.error("  npx github:wonseokjung/eldo hire --team solo-founder --dry-run");
    console.error("  npx github:wonseokjung/eldo hire accountant,marketer,writer --yes");
    process.exit(1);
  }

  const unique = [...new Set(ids)];
  const map = new Map(REG.employees.map((e) => [e.id, e]));
  const unknown = unique.filter((id) => !map.has(id));
  if (unknown.length) {
    console.error(`Unknown employee ID(s): ${unknown.join(", ")}`);
    console.error(`Valid IDs: ${REG.employees.map((e) => e.id).join(", ")}`);
    process.exit(1);
  }
  return unique.map((id) => map.get(id));
}

function cmdHire() {
  const selected = resolveSelection();
  const dryRun = hasFlag("--dry-run") || !hasFlag("--yes");
  header();
  console.log(`  ${gold("◆")} ${bold(dryRun ? "HIRE PLAN (DRY RUN)" : "HIRING AI EMPLOYEES")} — ${selected.length} selected`);
  console.log("");
  for (const e of selected) {
    console.log(`    ${amber(e.id.padEnd(14))} ${bold(e.name.padEnd(26))} ${dim(e.install.join(" "))}`);
  }
  console.log("");

  if (dryRun) {
    console.log(`  ${dim("Dry run only — nothing was executed.")}`);
    console.log(`  ${bold("Run with --yes to install:")}`);
    console.log(`    ${gold(`npx github:wonseokjung/eldo hire ${selected.map((e) => e.id).join(",")} --yes`)}`);
    console.log("");
    return;
  }

  const npxBin = process.platform === "win32" ? "npx.cmd" : "npx";
  let passed = 0;
  let failed = 0;
  for (const e of selected) {
    console.log(`  ${gold("→")} Hiring ${bold(e.name)} ${dim(`(${e.repo})`)}…`);
    const [, ...npxArgs] = e.install;
    const r = spawnSync(npxBin, ["--yes", ...npxArgs], {
      stdio: "inherit",
      shell: process.platform === "win32",
    });
    if (r.status === 0) {
      console.log(`    ${ok("✓")} ${e.name} ready — try: “${e.promptKo}”\n`);
      passed++;
    } else {
      console.error(`    ! ${e.name} exited with status ${r.status ?? 1} (run manually: ${e.runCommand})\n`);
      failed++;
    }
  }
  console.log(`  ${bold("Summary:")} ${ok(`${passed} installed`)}${failed ? `, ${amber(`${failed} need manual check`)}` : ""}.`);
  if (!discoverEldo().running && selected.some((e) => e.usesBrowser)) {
    console.log(`  ${gold("◆")} Some hired employees use a browser — download ELDO at ${bold("https://eldobrowser.com")}`);
  }
  console.log("");
  if (failed > 0) process.exitCode = 1;
}

function cmdDoctor() {
  const nodeMajor = Number(process.versions.node.split(".")[0]);
  const dirs = detectAgentDirs();
  const browser = discoverEldo();
  const installed = REG.employees.filter((e) => isSkillInstalled(e, dirs)).map((e) => e.id);
  const eldoSkillInstalled = isSkillInstalled("eldo-browser", dirs) || isSkillInstalled("connect-ai-browser", dirs);

  const report = {
    ok: nodeMajor >= 20,
    node: process.versions.node,
    platform: `${process.platform}/${process.arch}`,
    eldoBrowser: browser,
    eldoSkillInstalled,
    agentsDetected: dirs.map((d) => ({ id: d.id, label: d.label, skills: d.skills })),
    installedEmployees: installed,
    totalCatalogEmployees: REG.employees.length,
    downloadUrl: REG.website,
  };

  if (hasFlag("--json")) {
    console.log(JSON.stringify(report, null, 2));
    return;
  }

  header();
  console.log(`  ${nodeMajor >= 20 ? ok("ok  ") : amber("warn")} Node.js ${process.versions.node} (${process.platform}/${process.arch})`);
  console.log(`  ${browser.running ? ok("ok  ") : amber("info")} ELDO Browser: ${browser.running ? `running at ${browser.baseUrl} (${browser.mode})` : `not running — download at ${REG.website}`}`);
  console.log(`  ${eldoSkillInstalled ? ok("ok  ") : amber("info")} ELDO Agent Skill: ${eldoSkillInstalled ? "installed" : "not installed (run: npx github:wonseokjung/eldo skill --install)"}`);
  console.log(`  ${dirs.length ? ok("ok  ") : amber("info")} AI Coding Agents: ${dirs.length ? dirs.map((d) => d.label).join(", ") : "none detected"}`);
  console.log(`  ${installed.length ? ok("ok  ") : amber("info")} Hired AI Employees: ${installed.length}/${REG.employees.length}${installed.length ? ` (${installed.join(", ")})` : ""}`);
  console.log("");
}

function cmdDownload() {
  header();
  console.log(`  ${gold("◆")} ${bold("DOWNLOAD ELDO — THE BROWSER FOR AI AGENTS")}`);
  console.log("");
  console.log(`    ${bold("Website")}                 ${REG.website}`);
  console.log(`    ${bold("macOS (Apple Silicon)")}   ${REG.downloads.macosArm64}  ${dim("(Apple Notarized)")}`);
  console.log(`    ${bold("macOS (Intel)")}           ${REG.downloads.macosX64}  ${dim("(Apple Notarized)")}`);
  console.log(`    ${bold("Windows (64-bit)")}        ${REG.downloads.windowsX64}`);
  console.log("");
  if (hasFlag("--open")) {
    const opener = process.platform === "darwin" ? "open" : process.platform === "win32" ? "cmd" : "xdg-open";
    const oArgs = process.platform === "win32" ? ["/c", "start", "", REG.website] : [REG.website];
    spawnSync(opener, oArgs, { stdio: "ignore" });
  }
}

function cmdSkill() {
  const src = join(ROOT, "skills", "eldo-browser", "SKILL.md");
  if (!hasFlag("--install")) {
    console.log(readFileSync(src, "utf8"));
    return;
  }
  const customDir = flagVal("--dir");
  const targets = customDir ? [{ label: "custom", skills: customDir }] : detectAgentDirs();
  if (!targets.length) {
    console.log("No AI coding agent folder detected. Pass --dir <skills folder>.");
    return;
  }
  for (const t of targets) {
    const destDir = join(t.skills, "eldo-browser");
    mkdirSync(destDir, { recursive: true });
    copyFileSync(src, join(destDir, "SKILL.md"));
    console.log(`${ok("✓")} Installed eldo-browser skill for ${t.label} -> ${join(destDir, "SKILL.md")}`);
  }
}

function cmdHelp() {
  header();
  console.log(`  ${bold("USAGE")}`);
  console.log(`    npx github:wonseokjung/eldo <command> [options]\n`);
  console.log(`  ${bold("COMMANDS")}`);
  console.log(`    ${amber("list [--json]")}                       Browse all 14 open-source AI Employees & tools`);
  console.log(`    ${amber("info <id> [--json]")}                  Inspect one employee's repo, status & verified prompts`);
  console.log(`    ${amber("prompts [--browser|--studio|--ready]")} Print copy-paste trigger prompts from SKILL.md`);
  console.log(`    ${amber("teams [--json]")}                      View curated Autonomous Company starter teams`);
  console.log(`    ${amber("hire <ids|--team name|--all>")}        Hire AI employees (--dry-run default, --yes to run)`);
  console.log(`    ${amber("doctor [--json]")}                     Check ELDO browser, coding agents & installed skills`);
  console.log(`    ${amber("download [--open]")}                   Show direct macOS & Windows installer URLs`);
  console.log(`    ${amber("skill [--install] [--dir path]")}      Print or install the public ELDO agent SKILL.md`);
  console.log(`    ${amber("version")}                             Print CLI version\n`);
}

switch (cmd) {
  case "list": cmdList(); break;
  case "info": cmdInfo(); break;
  case "prompts": cmdPrompts(); break;
  case "teams": cmdTeams(); break;
  case "hire": case "install": cmdHire(); break;
  case "doctor": cmdDoctor(); break;
  case "download": cmdDownload(); break;
  case "skill": cmdSkill(); break;
  case "version": console.log(`eldo ${PKG.version}`); break;
  case "help": default: cmdHelp(); break;
}
