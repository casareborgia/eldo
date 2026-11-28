<div align="center">

<a href="https://eldobrowser.com">
  <img src="docs/hero-banner.png" alt="ELDO — The Browser for AI Agents & 14 Open-Source AI Employees" width="100%" />
</a>

<br />
<br />

<p>
  <a href="https://eldobrowser.com"><img src="https://img.shields.io/badge/DOWNLOAD-ELDO_BROWSER-D6892A?style=for-the-badge&labelColor=0B0A09" alt="ELDO 다운로드" /></a>
  <a href="https://eldobrowser.com/downloads/ELDO-macOS-arm64.dmg"><img src="https://img.shields.io/badge/macOS-Apple_공증완료-1C1917?style=for-the-badge&logo=apple&logoColor=F4CE86" alt="macOS Apple 공증 완료" /></a>
  <a href="https://eldobrowser.com/downloads/ELDO-Windows-x64-Setup.exe"><img src="https://img.shields.io/badge/Windows-64--bit_.exe-1C1917?style=for-the-badge&logo=windows&logoColor=F4CE86" alt="Windows 64-bit" /></a>
</p>

<p>
  <a href="README.md">English</a> &nbsp;·&nbsp;
  <strong>한국어</strong> &nbsp;·&nbsp;
  <a href="https://eldobrowser.com">공식 웹사이트</a> &nbsp;·&nbsp;
  <a href="#-14명의-오픈소스-ai-직원">14명 AI 직원</a> &nbsp;·&nbsp;
  <a href="#-1분-시작하기">1분 시작하기</a> &nbsp;·&nbsp;
  <a href="CONTRIBUTING.md">기여하기</a>
</p>

<br />

<h3>The Browser for AI Agents — AI-Native &amp; 자율 회사를 위한 브라우저.</h3>

<p>
  대표님은 평소처럼 한 번만 로그인하세요. <b>14명의 오픈소스 AI 직원</b>이 황금 테두리 전용 작업실에서 일하고,<br />
  인증 · 보안코드 · 결제 순간에만 대표님께 차례를 넘깁니다.
</p>

</div>

---

## 아키텍처

<p align="center">
  <img src="docs/ecosystem-diagram.svg" alt="ELDO 자율 회사 아키텍처" width="100%" />
</p>

- **ELDO 데스크톱 브라우저 ([eldobrowser.com](https://eldobrowser.com))** — macOS(Apple 공식 공증 `.dmg`) · Windows(`.exe`) 무료 다운로드. 옵시디언 블랙 × 샴페인 골드 플래그십 UI, 황금 테두리 격리 에이전트 공간, 원클릭 핸드오프.
- **이 저장소 (`wonseokjung/eldo`, MIT)** — **14명의 오픈소스 AI 직원** 통합 레지스트리, 외부 의존성 0개 원클릭 채용 CLI(`npx github:wonseokjung/eldo`), 공개 에이전트 스킬 및 로컬 Control Plane SDK.

---

## 1분 시작하기

Node.js 20 이상이면 별도 설치 없이 터미널 한 줄로 바로 시작합니다.

```bash
# 1. ELDO 브라우저 다운로드 (macOS Apple Silicon / Intel · Windows)
#    → https://eldobrowser.com

# 2. 14명 오픈소스 AI 직원 전체 목록 & 내 환경 점검
npx github:wonseokjung/eldo

# 3. 1인 자율 기업 필수 팀 채용 미리보기 (기본 dry-run)
npx github:wonseokjung/eldo hire --team solo-founder --dry-run

# 4. Claude Code · Antigravity · Cursor · Codex에 한 번에 채용
npx github:wonseokjung/eldo hire --team solo-founder --yes

# 5. 내 컴퓨터에 출근한 AI 직원의 검증된 실전 명령어 보기
npx github:wonseokjung/eldo prompts --ready
npx github:wonseokjung/eldo info marketer
```

ELDO 데스크톱 브라우저는 내 PC에 설치된 스킬을 **읽기 전용(Read-Only)** 으로 자동 감지해 새 탭과 사이드 패널에 `● Ready` 배지로 보여 줍니다.

---

## 14명의 오픈소스 AI 직원

### 브라우저 연동 실무 직원 & 자율 회사 본사 (7명) — Works with ELDO

| ID | AI 직원 | 버전 | 하는 일 | 개별 설치 명령 |
| :--- | :--- | :---: | :--- | :--- |
| `hq` | [**AI 자율 회사 본사**](https://github.com/wonseokjung/connect-ai-autonomous-company) | `2.0.0` | 삶 · AI 직원 · 오토메이션 · 브라우저를 잇는 로컬 자율 회사 OS | `npx github:wonseokjung/connect-ai-autonomous-company` |
| `developer` | [**AI 개발 직원**](https://github.com/wonseokjung/connect-ai-developer) | `0.3.0` | 결제(토스·스트라이프 등) · DB · GitHub · 배포 · 주간 점검 | `npx github:wonseokjung/connect-ai-developer install-skill` |
| `accountant` | [**AI 세무 직원**](https://github.com/wonseokjung/connect-ai-accountant) | `0.4.0` | 홈택스 · 카드 · 이메일 영수증을 로그인된 브라우저에서 자동 수집 | `npx github:wonseokjung/connect-ai-accountant install-skill` |
| `marketer` | [**AI 마케터 직원**](https://github.com/wonseokjung/connect-ai-marketer) | `0.1.0` | 유튜브 스튜디오 · X · 쓰레드 · 인스타 24시간 8인 마케팅 팀 | `npx github:wonseokjung/connect-ai-marketer setup` |
| `writer` | [**AI 글쓰기 직원**](https://github.com/wonseokjung/connect-ai-writer) | `0.3.1` | 트렌드 · 팩트체크 · 내 말투 그대로 블로그/쓰레드/뉴스레터 초안 | `npx github:wonseokjung/connect-ai-writer install-skill` |
| `analyst` | [**AI 사업 분석 직원**](https://github.com/wonseokjung/reversebusiness) | `0.6.0` | 사업 URL 하나로 수익 구조 해부 및 내 제품 버전 기획 | `npx github:wonseokjung/reversebusiness` |
| `image` | [**AI 이미지 직원**](https://github.com/wonseokjung/connect-ai-image) | `0.1.0` | 로컬 ComfyUI + FLUX 무료 우선 · 브라우저 Gemini/ChatGPT 이미지 일괄 제작 | `npx github:wonseokjung/connect-ai-image install-skill` |

### 크리에이티브 · 영상 · 3D · 글로벌 스튜디오 (7명)

| ID | AI 직원 | 버전 | 하는 일 | 개별 설치 명령 |
| :--- | :--- | :---: | :--- | :--- |
| `slides` | [**AI 발표 자료 직원 (5강)**](https://github.com/wonseokjung/connect-ai-slides-web) | `0.6.0` | 메모·기존 PPT를 3D 모션 웹 슬라이드와 실제 파워포인트(`.pptx`)로 제작 | `npx github:wonseokjung/connect-ai-slides-web install-skill` |
| `three` | [**AI 3D 웹 직원 (4강)**](https://github.com/wonseokjung/connect-ai-three) | `0.5.0` | 말 한마디로 Three.js 3D 웹과 프레임 정확 영상까지 동시 생성 (MIT 예제 13종) | `npx github:wonseokjung/connect-ai-three` |
| `motion` | [**AI 모션그래픽 직원 (3강)**](https://github.com/wonseokjung/connect-ai-motion) | `0.3.1` | 촬영 없이 83종 씬 카탈로그로 16:9 · 9:16 모션그래픽 영상 | `npx github:wonseokjung/connect-ai-motion install-skill` |
| `video-motion` | [**AI 영상 편집 직원 (2강)**](https://github.com/wonseokjung/connect-ai-video-motion) | `0.3.1` | 얼굴·손을 피해 빈 공간에만 80종 모션그래픽을 자동 배치 | `npx github:wonseokjung/connect-ai-video-motion install-skill` |
| `xr` | [**AI XR 직원**](https://github.com/wonseokjung/connect-ai-xr) | `0.1.0` | Meta Quest 3 패스스루 AR · VR · 웹 3D 쇼룸 제작 | `npx github:wonseokjung/connect-ai-xr install-skill` |
| `product-photo` | [**AI 상품 사진 직원**](https://github.com/wonseokjung/connect-ai-product-photo) | `0.1.0` | 폰 사진 → 원본 라벨은 그대로 유지한 스튜디오 상품컷 완성 | `npx github:wonseokjung/connect-ai-product-photo install-skill` |
| `localizer` | [**AI 번역 직원**](https://github.com/wonseokjung/connect-ai-localizer) | `0.1.0` | 단순 번역이 아닌 영어·일본어·스페인어 네이티브 현지화 | `npx github:wonseokjung/connect-ai-localizer install-skill` |

### 함께 공개된 오픈소스 도구

- [**connect-ai**](https://github.com/wonseokjung/connect-ai) — Ollama 기반 100% 로컬 오프라인 AI 코딩 에이전트 (VS Code · Cursor · Antigravity)
- [**blender-mcp-vibecoding**](https://github.com/wonseokjung/blender-mcp-vibecoding) — 블렌더 MCP 3D 바이브코딩 튜토리얼 및 실습 모델

---

## CONNECT AI LAB

- **ELDO 공식 사이트**: [https://eldobrowser.com](https://eldobrowser.com)
- **YouTube**: [@CONNECT-AI-LAB](https://www.youtube.com/@CONNECT-AI-LAB)
- **강의 & 커뮤니티**: [AI City Builders](https://www.aicitybuilders.com)
