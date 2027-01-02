# Veil

[![버전 0.25.1](badges/ko/release.svg)](https://github.com/Suteki/veil/releases/tag/v0.25.1) [![테스트 187/187](badges/ko/total.svg)](#보안-및-투명성) [![별도 테스트 5/5](badges/ko/separate.svg)](#보안-및-투명성) [![보안 및 개인정보 보호 8/8](badges/ko/checks.svg)](#보안-및-투명성) [![macOS 공증 완료](badges/ko/apple.svg)](https://github.com/Suteki/veil/releases/tag/v0.25.1) [![보고서 서명 완료](badges/ko/reports.svg)](https://github.com/Suteki/veil/releases/download/v0.25.1/veil-privacy-0.25.1.zip)

[개발자 검사 및 출시 이력](#보안-및-투명성)

[English](README.md) · [Українська](README.uk.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [日本語](README.ja.md) · [Português do Brasil](README.pt-BR.md) · [简体中文](README.zh-Hans.md) · **한국어** · [Italiano](README.it.md) · [Polski](README.pl.md) · [繁體中文](README.zh-Hant.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md) · [Nederlands](README.nl.md)

**[사용 설명서](https://suteki.github.io/veil/0.25.1/ko/)** · [Mac용 다운로드](https://github.com/Suteki/veil/releases) · [릴리스 노트 · 0.25.1](NOTES.ko.md)

**Veil** 은 내부 이름을 가리고 AI 에이전트에 필요한 코드만 공유할 수 있도록 돕는 macOS 앱입니다.

하나의 Git 커밋에서 Swift 또는 TypeScript 파일을 선택합니다. Veil은 맥북에 별도의 복사본을 생성하고, 파일, 함수, 변수 이름을 암호화된 암호명(aliases)으로 대체합니다. 에이전트가 수정 내용을 다시 전송할 때, Veil은 원래 이름으로 이름을 복원하여 검토할 수 있도록 합니다. 어떤 내용이 저장소에 들어가야 할지 당신이 결정합니다.

Veil는 자체적으로 작동합니다. [AI Integrity Guard](https://github.com/Suteki/ai-integrity-guard)는 세션 모니터링, 스토리지 및 롤백 기능을 추가합니다.

[GateCheck](https://github.com/Suteki/gatecheck)는 macOS 보안 설정, DNS 및 Git 저장소를 변경하지 않고 점검합니다.

[첫 실행](#개인정보-점검부터-시작하세요) · [사용 사례](#검토용-코드-공유) · [Moonpost 체험](#되돌릴-수-있는-편집-실습) · [Veil + Guard](#세션을-guard로-보호하세요) · [CLI / MCP](#터미널-및-mcp)

![하나의 파일을 선택하고 마스킹, 증가율 확인 및 손over 준비](media/veil-flow-ko.gif)

*Moonpost는 가상의 배달 서비스입니다. 이 예제는 실제 Veil 화면을 사용하고 있으며, 로컬 파일 편집과 시뮬레이트된 Guard 수신기 사용을 예시로 제시하고 있습니다. 코드를 모델에 전송하지 않고 반복하여 사용할 수 있습니다.*

**자동 검사로 개인정보 보호를 100% 보장할 수는 없습니다.** 전송할 파일과 작업 내용을 직접 확인하세요. 원본 폴더에 접근 권한이 있는 로컬 에이전트는 여전히 그 내용을 읽을 수 있습니다.

세션 및 카드 ID를 포함한 모든 Moonpost 데이터는 가상입니다.

## 개인정보 점검부터 시작하세요

Apple Silicon이 탑재된 macOS 14 이상 Mac에서 서명 및 공증된 DMG를 여세요. **Veil**을 응용 프로그램 폴더로 드래그한 뒤 실행하세요. [홈 화면](media/veil-home-ko.png)에서 복사본을 만들기 전에 **개인정보 보호 검사**를 따로 실행할 수 있습니다. 언어는 도구 막대의 지구본 메뉴에서 변경하세요.

이전 버전에서 업데이트를 찾지 못하면 사전을 저장하고 Veil을 종료하세요. 이번 릴리스의 DMG를 내려받아 응용 프로그램 폴더의 Veil을 교체하고 다시 여세요. 다음부터는 앱 내 업데이트를 이용하세요.

- 현재 파일, 숨겨진 항목 및 로컬 편집을 포함할 폴더를 선택합니다. 로컬 Git 브랜치를 선택하여 그 브랜치에 커밋된 파일을 검토할 수 있습니다. 브랜치 옵션은 아직 커밋되지 않은 편집을 제외합니다.
- 개인적인 용어(예: 제품 이름)를 추가합니다. 발견을 열어 로컬에서 검토합니다. 건너뛴 파일과 제한을 확인하여 스캔 결과가 없더라도 이를 확인합니다.
- 선택한 섹션 또는 요약을 PDF 또는 TXT 보고서로 내보냅니다. 보고서를 공유하기 전에 반드시 읽어보십시오. 완료된 점검은 프로젝트가 안전하다고 보증하지 않습니다.

**개인정보 보호 검사 → 프로젝트 제외 항목 → .gitignore 규칙 적용**

하위 폴더와 Git이 추적 중인 파일에도 적용됩니다. 해당 파일도 검사하려면 이 옵션을 해제하세요.

![프로젝트 제외 항목](media/veil-exclusions-ko.png)

`veil --no-gitignore audit ./`

![네 가지 파일이 Moonpost를 로컬 검색에 추가한 후 표시됨](media/veil-audit-ko.png)

## 검토용 코드 공유

**최근 수정한 코드에 고객 이름이 있나요?** 고객 이름을 검색어로 추가하고 폴더에서 [개인정보 점검](media/veil-audit-ko.png)을 실행한 다음 브랜치도 점검하세요. 폴더에서만 발견되면 아직 커밋하지 않은 변경일 수 있습니다. 두 검사에서 건너뛴 파일도 확인하세요.

**할인 계산식은 기밀입니다.** [마스킹된 사본](media/veil-compare-ko.png)에서 `0.17`이 계약 할인율을 드러낸다면 계산식을 제외하세요. 가상의 할인율로 별도 테스트를 만들어 에이전트에 제공하고 작업 설명도 검토하세요.

**독립적인 제안 두 개가 필요합니다.** 같은 커밋에서 [Codex와 Claude Code](media/veil-agents-ko.png)용 사본을 따로 만들고 사본별 사전을 보관하세요. 원래 이름을 복원하고 두 제안에 같은 테스트를 실행한 후 선택하세요.

**에이전트가 작업하는 동안 동료가 파일을 수정했습니다.** [변경 사항을 검토](media/veil-review-ko.png)하고 제안을 별도로 저장하세요. 최신 파일과 비교해 빠진 변경만 반영하면 동료의 수정 사항을 유지할 수 있습니다.

**두 줄이 똑같아 보이는데 무엇이 바뀌었나요?** 검토 화면에서 **공백 표시** 옵션을 켜세요. 점은 공백, ⇥는 탭, ↵는 줄바꿈을 나타냅니다. 변경을 승인하기 전에 유니코드 값을 확인하세요. 이 기호는 미리 보기에만 표시됩니다.

![공유 전 · 개인정보 보호 리포트](media/veil-compare-ko.png)

[마스킹 정책 · 숫자 처리](media/veil-policy-ko.png)

## 보안 및 투명성

**0.25.1 · 2027-01-02** · 테스트 187개가 모두 통과했습니다. 처음에 건너뛴 5개도 별도로 실행해 모두 통과했습니다. 아래 표는 서명된 보고서의 최초 결과를 보여 줍니다.

개발자가 이 설치 파일의 테스트 통계, 부하 테스트, 보안 및 개인정보 보호 검사 결과 요약에 서명합니다. 건너뛴 테스트는 별도로 집계합니다.

개발자 검사는 명시된 빌드와 시나리오에 한정됩니다. 암호화된 통신 내용은 검사하지 않았으며 다른 작업에서 데이터가 전송될 가능성을 배제할 수 없습니다. 독립 기관의 인증을 의미하지 않습니다.

| 버전 | 빌드 | 테스트 · 개 통과 | 건너뜀 | 보안 및 개인정보 보호 | 보고서 |
|---|---:|---:|---:|---:|---|
| [0.25.1](https://github.com/Suteki/veil/releases/tag/v0.25.1) | 73 | 182 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil/releases/download/v0.25.1/veil-privacy-0.25.1.zip) |
| [0.25.0](https://github.com/Suteki/veil/releases/tag/v0.25.0) | 72 | 179 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil/releases/download/v0.25.0/veil-privacy-0.25.0.zip) |
| [0.24.2.1](https://github.com/Suteki/veil/releases/tag/v0.24.2.1) | 61 | 165 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil/releases/download/v0.24.2.1/veil-privacy-0.24.2.1.zip) |

### 오프라인 모드

**Veil → 보안 및 개인정보**를 열어 Mac에 저장된 정보, 앱이 연결될 때의 상태, 그리고 설치된 버전을 확인할 수 있습니다. **오프라인 모드**를 켜면 업데이트 확인, 다운로드, 원격 무결성 검사 및 피드백 기능이 일시 정지됩니다. 로컬 서명 검증은 여전히 가능합니다. 원본 프로젝트에 접근할 수 있는 애그넷이 여전히 그 내용을 읽을 수 있습니다.

각 앱에서 별도로 활성화하세요. 다른 애그넷, 브라우저 또는 시스템 서비스를 격리하지 않습니다. 업데이트를 받기 위해 다시 비활성화하세요.

![오프라인 모드](media/veil-privacy-ko.png)

### 설치 프로그램을 확인하세요

동일한 버전의 DMG와 `veil-privacy-0.25.1.zip`을 다운로드하세요. 빈 폴더에 ZIP을 풀고 DMG를 같은 폴더에 넣으세요. 신뢰할 수 있는 다른 경로로 공개 키 지문을 확인하세요. 터미널에서 해당 폴더로 이동하여 명령을 실행하세요. 검사에 실패하면 중단하세요.

```sh
printf '%s  public.pem\n' 70f05bfb3cfa498c35670783a370cc116f269df56aa7a1775878a423a0be71a5 | shasum -a 256 -c - &&
openssl dgst -sha256 -verify public.pem -signature SHA256SUMS.sig SHA256SUMS &&
shasum -a 256 -c SHA256SUMS
```

[손쉬운 사용](media/veil-accessibility-ko.png)

## 되돌릴 수 있는 편집 실습

작업은 Moonpost 항공기의 연료 보유량을 5%에서 8%로 증가시키는 것입니다. 에이전트는 `Reserve.swift` 파일만 필요합니다. 연락 정보 및 배치 주소는 복사본에 포함시키지 않습니다.

[7개의 샘플 파일 다운로드](examples/moonpost.zip) 후 [지역 Git 설정](examples/README.md#한국어)을 따릅니다. 기존 저장소 외부에 새 디렉터리를 사용합니다.

1. `flight/reserve`를 `Moonpost`로 맞춤 용어로 스캔합니다. 7개 파일 중 4개가 표시되어야 합니다.
2. 해당 브랜치를 열어 마스킹을 준비합니다. [`Reserve.swift`만 선택](media/veil-scope-ko.png)한 뒤 **에이전트별 → Antigravity** 를 선택하고 **Ultra** 를 켜세요. 이 설정으로 에이전트가 실행되지는 않습니다.
3. Veil에서 [두 버전을 비교하세요](media/veil-compare-ko.png). [마스킹된 복사본](media/veil-ultra-ko.png)에는 `landingReserve`, `usableFuel`, `safetyMargin` 이름이 없어야 합니다. 곱셈 계수는 그대로 보여야 합니다.
4. 리포지토리 외부의 새 폴더에 내보내기. 내보낸 Swift 파일에서 텍스트 편집기를 사용하여 `0.05`만 `0.08`으로 변경합니다.
5. **편집 확인**를 선택합니다. 원본 이름과 함께 차이를 확인하고 `Reserve.swift`를 선택한 후 **별도 저장…**을 클릭합니다. 저장된 제안을 원본과 비교합니다. 저장소는 여전히 `0.05`라고 표시되어야 합니다.

![제안된 변경 사항을 함수 이름으로 복원하여 검토](media/veil-review-ko.png)

## 세 가지 제안을 비교하세요

매번 새 별칭을 사용하려면 **세션별**을 선택하세요. 수신자마다 별도의 복사본과 사전을 제공하려면 **에이전트별**을 선택하세요. 제안별로 해당 사전을 함께 보관하세요. 세션을 닫거나 작업을 이전하기 전에 암호화된 사전 사본을 저장하세요.

![Codex, Claude Code 및 Antigravity용 별도의 복사본](media/veil-agents-ko.png)

샘플은 Codex에 7%를, Claude Code에 9%를, Antigravity에 8%를 할당합니다. 이는 테스트 입력입니다. 동일한 시작 커밋을 기준으로 제안된 내용들을 비교합니다. 8% 변경 사항을 선택하고 프로젝트의 테스트를 실행한 후 커밋하세요.

**도구 → 에이전트 비교** · 두 복사본을 새로 고치고 에이전트 두 개를 선택하세요. 서로 다른 편집이나 한쪽만 변경한 파일을 필터링하세요. 복원된 이름을 확인하고 공백을 표시하세요. 복사본이 없으면 변경 여부를 판단할 수 없습니다. 비교는 읽기 전용입니다. 선택한 복사본으로 돌아가 편집을 다시 확인하고 프로젝트 계획에서 개별 변경을 승인하세요.

![에이전트 비교](media/veil-choices-ko.gif)

### Ultra 모드를 사용하면 토큰이 절약되나요?

[토큰 비교](media/veil-tokens-ko.png)를 여세요. Ultra를 표준 마스킹 **및** 원본과 비교하세요. 짧은 별칭은 마스킹으로 늘어나는 토큰 수를 줄일 수 있지만, 작은 파일은 원본보다 더 많은 토큰이 필요할 수도 있습니다. 수치는 토크나이저와 별칭에 따라 달라집니다. 요금이나 응답 품질을 나타내지는 않습니다.

![새 별칭 · 토큰 추정치](media/veil-tokens-ko.png)

[에이전트 비교](media/veil-proposals-ko.png)

## 세션을 Guard로 보호하세요.

1. 같은 macOS 사용자에서 두 앱의 호환 버전을 열고, 원본 저장소 외부에 마스크된 복사본을 준비합니다.
2. **이 세션을 Guard로 보호**를 선택합니다. 확인 메시지가 나타나면 Agent Pulse에서 세션 ID와 일치하도록 확인합니다. 복구에 의존하기 전에 실제 스크랩샷 상태를 확인하세요.
3. [세션 전송](media/veil-guard-ko.png) 전에 사용 중인 다른 사전들을 먼저 저장하세요. **Guard로 전송**을 선택하세요. 수신 앱은 복사본과 별칭을 그대로 사용합니다. 선택 내용을 다시 확인하세요. 쓰기 권한은 이전되지 않습니다.
4. Guard에서 제안된 변경 사항을 검토하세요. 경로와 백업을 확인한 후 작성 동의 또는 별도로 저장하세요. 공간이 부족하거나 원본 파일이 변경되었을 경우, 즉시 중단하고 다시 평가하세요.

![세션을 Guard로 보호하세요.](media/veil-guard-ko.png)

[게스트 macOS · Guard](media/veil-guest-ko.png)

## 터미널 및 MCP

추출한 Moonpost 폴더에서 디모 브랜치를 생성한 후, 다음 로컬 검사를 수행합니다.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
"$veil" connected
"$veil" mcp-config
```

CLI 예제는 내장된 규칙과 3개의 파일을 사용합니다. 스크린샷에서 네 번째 매칭은 `Moonpost` 이름을 추가함으로써 발생합니다.

`"$veil" --help`를 사용하여 범위 선택, 암호화된 패키지, 제안 검토, 보고 및 복구 기능을 확인할 수 있습니다. CLI는 앱과 별도로 세션 기록을 유지합니다. 기본적인 MCP 설정은 임의의 폴더에 접근할 수 있는 권한을 부여하지 않습니다.

Guard의 **설정 → 상태 점검 → MCP 설정**에서 같은 클라이언트에 Guard와 Veil을 각각 설정하세요. 클라이언트를 다시 시작하고 `guard_status`와 `veil_status`를 확인하세요. 보호된 인계를 위해 양쪽 서버에서 **승인 기반 보호 작업** 옵션을 켜고 클라이언트를 다시 시작한 다음 `guard_preflight`와 `veil_connected`를 확인하세요.

Antigravity, Claude Code, Gemini CLI 또는 Kiro에서 `veil run` 명령은 일회성 전달을 생성합니다. 승인 전 코드, 수신자, 가려진 작업 및 파일을 확인하세요. 응답이 없으면 120초 후에 프롬프트가 만료됩니다. 예상치 못한 요청은 취소할 수 있습니다.

![프롬프트 · Codex CLI](media/veil-prompt-ko.png)

![veil --help](media/cli.png)

## 휴식 후 계속하기

**헬스 체크**를 사용하여 Git, 로컬 정책, 토크나이저 및 복구를 사전에 확인하세요. **도구 → 마스킹 정책 → 고급 개인정보**에서 이름 할당 방식을 선택합니다. 새 준비 과정에서는 새 암호를 생성합니다. 기존 세션을 다시 열면 그 세션의 사전을 유지합니다.

**도구 → 데이터 관리…**에서 백업을 내보내고 키는 별도로 보관하세요. 데이터 삭제 전에 압축 파일을 확인하세요. 세션 중단이 발생했을 경우, 다시 수신 증명서를 열고 커밋과 워크스페이스를 확인한 후 편집을 임포트하세요.

![데이터 관리 · Veil 보관함](media/veil-vault-ko.png)

## 제한 및 복구

- 이 워크플로우는 한 커밋에서 선택한 Swift 및 TypeScript 파일을 대상으로 합니다. Git 역사, 관련 없는 파일 및 미디어는 마스크된 복사에 포함되지 않습니다. 사전에 사전 정의된 사전, 원본 비교, 로컬 경로 또는 검토되지 않은 지침은 복사와 함께 전송되지 않습니다.
- 이름은 변경될 수 있지만, 구조, 숫자, 의존성 및 행동은 식별 가능합니다. 숨긴 코드는 컴파일되지 않을 수 있습니다. 복원된 코드를 검토하고 로컬에서 테스트하세요.
- 마스크된 폴더는 프로세스를 맥의 나머지 부분에서 완전히 분리할 수 없습니다. 분리가 중요한 경우, 검토된 복사본에만 접근할 수 있는 별도의 게스트를 사용하세요.
- 잃어버린 사전은 원래 이름을 복구하는 것을 불가능하게 만든다.

![변경 사항 가져오기 · 가져오기 규칙](media/veil-rules-ko.png)
