<div align="center">

<a href="https://eldobrowser.com">
  <img src="docs/hero-banner.png" alt="ELDO — The Browser for AI Agents & 14 Open-Source AI Employees" width="100%" />
</a>

<br />
<br />

<p>
  <a href="https://eldobrowser.com"><img src="https://img.shields.io/badge/DOWNLOAD-ELDO_BROWSER-D6892A?style=for-the-badge&labelColor=0B0A09" alt="Download ELDO Browser" /></a>
  <a href="https://eldobrowser.com/downloads/ELDO-macOS-arm64.dmg"><img src="https://img.shields.io/badge/macOS-Apple_Notarized-1C1917?style=for-the-badge&logo=apple&logoColor=F4CE86" alt="macOS Apple Notarized" /></a>
  <a href="https://eldobrowser.com/downloads/ELDO-Windows-x64-Setup.exe"><img src="https://img.shields.io/badge/Windows-64--bit_.exe-1C1917?style=for-the-badge&logo=windows&logoColor=F4CE86" alt="Windows 64-bit" /></a>
</p>

<p>
  <img src="https://img.shields.io/badge/EMPLOYEES-14_OPEN_SOURCE-D6892A?style=flat-square&labelColor=0B0A09" alt="14 Open-Source AI Employees" />
  <img src="https://img.shields.io/badge/NODE-%3E%3D20-18181B?style=flat-square&labelColor=0B0A09" alt="Node 20+" />
  <img src="https://img.shields.io/badge/NPM_DEPS-0-18181B?style=flat-square&labelColor=0B0A09" alt="Zero npm deps" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/LICENSE-MIT-10B981?style=flat-square&labelColor=0B0A09" alt="MIT License" /></a>
  <a href="https://www.youtube.com/@CONNECT-AI-LAB"><img src="https://img.shields.io/badge/YOUTUBE-%40CONNECT--AI--LAB-D6892A?style=flat-square&labelColor=0B0A09" alt="CONNECT AI LAB YouTube" /></a>
</p>

<p>
  <strong>English</strong> &nbsp;·&nbsp;
  <a href="README.ko.md">한국어</a> &nbsp;·&nbsp;
  <a href="https://eldobrowser.com">Official Website</a> &nbsp;·&nbsp;
  <a href="#-14-open-source-ai-employees">14 AI Employees</a> &nbsp;·&nbsp;
  <a href="#-quick-start-one-command">Quick Start</a> &nbsp;·&nbsp;
  <a href="#-local-control-plane-sdk">SDK</a> &nbsp;·&nbsp;
  <a href="CONTRIBUTING.md">Contribute a Skill</a>
</p>

<br />

<h3>The Browser for AI Agents — Built for AI-Native &amp; Autonomous Companies.</h3>

<p>
  Sign in once in your clean desktop browser. Let <b>14 open-source AI employees</b> work inside isolated gold-framed agent spaces —<br />
  while keeping every password, 2FA code, and checkout strictly in your hands.
</p>

</div>

---

## Architecture

<p align="center">
  <img src="docs/ecosystem-diagram.svg" alt="ELDO Autonomous Company Architecture" width="100%" />
</p>

- **ELDO Desktop Browser ([eldobrowser.com](https://eldobrowser.com))** — Free macOS (Apple Notarized `.dmg`) & Windows (`.exe`) browser designed for AI agents. Obsidian Black × Champagne Gold flagship interface, isolated gold-framed agent windows, and one-click human hand-off.
- **This Repository (`wonseokjung/eldo`, MIT)** — The open-source viral hub: unified registry of all **14 AI Employees**, zero-dependency CLI installer (`npx github:wonseokjung/eldo`), public `SKILL.md`, and local HTTP/SSE Control Plane SDK.

---

## Quick Start (One Command)

Zero external npm dependencies. Requires **Node.js 20+**.

```bash
# 1. Download ELDO Browser (macOS Apple Silicon / Intel · Windows 64-bit)
#    → https://eldobrowser.com

# 2. Browse all 14 open-source AI Employees & check your environment
npx github:wonseokjung/eldo

# 3. Preview hiring the Solo Founder Core team (dry-run by default)
npx github:wonseokjung/eldo hire --team solo-founder --dry-run

# 4. Hire your team into Claude Code, Antigravity, Cursor, or Codex
npx github:wonseokjung/eldo hire --team solo-founder --yes

# 5. Print verified ready-to-paste prompts for your installed crew
npx github:wonseokjung/eldo prompts --ready
npx github:wonseokjung/eldo info marketer
```

Works with **Claude Code**, **Antigravity**, **Cursor**, **Codex**, and **CONNECT AI HQ**.
ELDO Desktop Browser automatically detects your installed skills **read-only** and lights them up (`● Ready`) on your New Tab and Side Panel — zero duplicate setup, zero clutter.

---

## 14 Open-Source AI Employees

### Browser-Powered Operations & HQ (7) — Works with ELDO

| ID | AI Employee | Version | What It Does | Direct Command |
| :--- | :--- | :---: | :--- | :--- |
| `hq` | [**Autonomous Company HQ**](https://github.com/wonseokjung/connect-ai-autonomous-company) | `2.0.0` | Local OS uniting your life, AI workforce, automations & ELDO | `npx github:wonseokjung/connect-ai-autonomous-company` |
| `developer` | [**AI Full-Stack Developer**](https://github.com/wonseokjung/connect-ai-developer) | `0.3.0` | Wires Toss/Stripe/Paddle payments, DB, GitHub & live deploy | `npx github:wonseokjung/connect-ai-developer install-skill` |
| `accountant` | [**AI Tax & Bookkeeper**](https://github.com/wonseokjung/connect-ai-accountant) | `0.4.0` | Collects receipts, cards & Hometax in your logged-in browser | `npx github:wonseokjung/connect-ai-accountant install-skill` |
| `marketer` | [**AI Marketing Team (8)**](https://github.com/wonseokjung/connect-ai-marketer) | `0.1.0` | 8 marketing agents on duty 24/7 across YouTube, X, Threads & IG | `npx github:wonseokjung/connect-ai-marketer setup` |
| `writer` | [**AI Writer & Researcher**](https://github.com/wonseokjung/connect-ai-writer) | `0.3.1` | Trends, fact-checked research, posts in your voice & browser drafts | `npx github:wonseokjung/connect-ai-writer install-skill` |
| `analyst` | [**Business Reverse-Engineer**](https://github.com/wonseokjung/reversebusiness) | `0.6.0` | Drop any URL to dissect its business model & design your version | `npx github:wonseokjung/reversebusiness` |
| `image` | [**AI Image Director**](https://github.com/wonseokjung/connect-ai-image) | `0.1.0` | Free-first local ComfyUI + FLUX or logged-in browser Gemini/ChatGPT studio | `npx github:wonseokjung/connect-ai-image install-skill` |

### Creative, Media & Global Studio (7)

| ID | AI Employee | Version | What It Does | Direct Command |
| :--- | :--- | :---: | :--- | :--- |
| `slides` | [**AI Presentation Slides**](https://github.com/wonseokjung/connect-ai-slides-web) | `0.6.0` | Notes or old PPT → motion-first 3D web deck & real PowerPoint (`.pptx`) | `npx github:wonseokjung/connect-ai-slides-web install-skill` |
| `three` | [**AI 3D Web Studio**](https://github.com/wonseokjung/connect-ai-three) | `0.5.0` | One spec → interactive Three.js web scene & frame-exact film (13 MIT examples) | `npx github:wonseokjung/connect-ai-three` |
| `motion` | [**AI Motion Graphics**](https://github.com/wonseokjung/connect-ai-motion) | `0.3.1` | Script to 16:9 & 9:16 motion graphics video (83 scenes, zero footage) | `npx github:wonseokjung/connect-ai-motion install-skill` |
| `video-motion` | [**AI Video Motion Editor**](https://github.com/wonseokjung/connect-ai-video-motion) | `0.3.1` | 80 body-aware motion graphics around talking-head video (never covers face) | `npx github:wonseokjung/connect-ai-video-motion install-skill` |
| `xr` | [**AI WebXR Builder**](https://github.com/wonseokjung/connect-ai-xr) | `0.1.0` | Passthrough AR & VR WebXR apps for Meta Quest 3/3S, Quest 2 & desktop | `npx github:wonseokjung/connect-ai-xr install-skill` |
| `product-photo` | [**AI Product Photographer**](https://github.com/wonseokjung/connect-ai-product-photo) | `0.1.0` | Phone product shots → studio commerce photos with real sharp label pixels | `npx github:wonseokjung/connect-ai-product-photo install-skill` |
| `localizer` | [**AI Global Localizer**](https://github.com/wonseokjung/connect-ai-localizer) | `0.1.0` | Native rewriting (not translation) in English, Japanese & Spanish | `npx github:wonseokjung/connect-ai-localizer install-skill` |

### Curated Starter Teams

```bash
npx github:wonseokjung/eldo teams
npx github:wonseokjung/eldo hire --team solo-founder --yes   # HQ + Dev + Accountant + Marketer + Writer + Analyst
npx github:wonseokjung/eldo hire --team browser-crew --yes   # All 7 Browser-Powered Employees
npx github:wonseokjung/eldo hire --team growth --yes         # Marketer + Writer + Image + Product Photo + Localizer + Analyst
npx github:wonseokjung/eldo hire --team studio --yes         # Slides + 3D Web + Motion + Video Motion + WebXR + Product Photo + Localizer
npx github:wonseokjung/eldo hire --all --yes                 # All 14 AI Employees
```

### Companion Open-Source Repositories

- [**connect-ai**](https://github.com/wonseokjung/connect-ai) — 100% local offline AI coding agent powered by Ollama (VS Code · Cursor · Antigravity).
- [**blender-mcp-vibecoding**](https://github.com/wonseokjung/blender-mcp-vibecoding) — Blender MCP 3D vibe-coding tutorials, autopilot scripts, and practice scenes.

---

## Local Control Plane SDK

Connect your own agent framework or dashboard directly to a running local **ELDO** desktop browser (`127.0.0.1`, token-authenticated, zero dependencies):

```js
import { discoverEldo, createEldoClient } from "./sdk/eldo-client.mjs";

const status = discoverEldo();
if (!status.running) {
  console.log("Download ELDO:", status.downloadUrl);
  process.exit(0);
}

const eldo = createEldoClient();
const { spaces } = await eldo.spaces();
const { readyCount, total } = await eldo.crew();
console.log(`Crew Ready: ${readyCount}/${total}`, "Working:", spaces);

// Stream real-time space, routine, and approval updates over SSE
const stream = await eldo.subscribe(({ event, data }) => {
  console.log(event, data);
});
```

---

## Safety & Human-in-the-Loop Design

- **Local-only Control Plane**: Binds strictly to `127.0.0.1` with a `0600` per-machine bearer token.
- **Zero credential handling by agents**: Password, OTP, and card fields are hard-blocked; agents pause and hand off to the human window for logins, 2FA, CAPTCHAs, and payments.
- **Human tabs stay untouched**: Every agent operates in its own gold-framed space and closes only tabs it created.

---

## Built by CONNECT AI LAB

Created by **Wonseok Jung (AI Mentor Jay)** & **CONNECT AI LAB**.

- **ELDO Official Site**: [https://eldobrowser.com](https://eldobrowser.com)
- **YouTube**: [@CONNECT-AI-LAB](https://www.youtube.com/@CONNECT-AI-LAB)
- **Education Platform**: [AI City Builders](https://www.aicitybuilders.com)

Built an AI Employee skill? See [CONTRIBUTING.md](CONTRIBUTING.md) and open a PR to join the registry.
