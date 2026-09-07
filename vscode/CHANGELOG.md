# Changelog

## 1.4.3

- Leonic Light 색상 조정.
  - 라인·블록·문서화 주석 `#8c919a` → `#B7B3A9`
  - 데코레이터·인터페이스 `#246e72` → `#44b2d2`

## 1.4.1

- Leonic Light: 주요 5색의 채도를 소폭 상향해 선명도 개선 (JetBrains `Leon_Light.icls` 동기화).
  - 클래스·타입 파란색 `#1e46b8` → `#1542c1`
  - 메서드·함수 붉은색 `#b01c6e` → `#b8146f`
  - 키워드·지시문 녹색 `#1a6b23` → `#15701f`
  - 숫자 갈색 `#b25200` → `#c45a00` (채도가 이미 100%라 명도만 상향)
  - 문자열 황토색 `#7d5510` → `#83570a`
- UI 액센트(activity bar 배지·보더, 활성 탭 상단선, 패널 타이틀 보더)를 새 황토색(`#83570a`)에 맞춰 조정.

## 1.4.0

- Leonic Light: JetBrains `Leon_Light.icls` 최신 팔레트에 맞춰 전면 동기화.
  - 구문: 키워드(`#1a6b23`), 함수(`#b01c6e`), 클래스·타입(`#1e46b8`), 인터페이스(`#246e72`), 문자열(`#7d5510`), 숫자(`#b25200`), 상수·매크로·static(`#7a1fae`), 주석(`#8c919a`), 속성명(`#8a3a0c`), 데코레이터(`#246e72`), 식별자·변수·프로퍼티·파라미터(`#262626`).
  - 에디터: 선택 영역(`#ded8c8`), 인덴트 가이드(`#d5cfbf`), 활성 가이드·줄번호(`#a09884`), 우측 여백선(`#e0dac9`), 거터(`#f3efe5`), 접힌 영역(`#d8cfae`), 터미널·패널 배경(`#efece2`), 기본 텍스트(`#4e4e4e`).
  - 스코프 추가: doc comment 태그(`#6e867e`), 전처리기 지시문(`#1a6b23`), semantic `variable`.
  - C++ 네임스페이스를 타입 색상(`#1e46b8`)으로 통일.
- UI 액센트(activity bar 배지·보더, 활성 탭 상단선, 패널 타이틀 보더)를 새 골드(`#7d5510`)로 조정.

## 1.3.0

- TypeScript/TSX 데코레이터를 전용 색상으로 표시하는 확장 로직(`extension.js`) 추가 — TextMate 스코프만으로는 데코레이터 전체가 착색되지 않는 문제 보완.

## 1.2.0

- VS Code 확장 이름을 **Leonic**으로 변경.
- Leonic Light: 에디터 배경(`#f7f3e9`)과 어울리도록 VS Code GUI 전체 색상을 따뜻한 밝은 톤으로 조정.

## 1.1.5

- Leonic Light: 문자열과 변수 계열 색상을 서로 교체 — 문자열은 브라운(`#9d7124`), 변수·파라미터·프로퍼티·`this`/`self`는 검정(`#000000`).
- Leonic Light: C++ 네임스페이스를 일반 텍스트 색상(`#2e2e2e`)으로 변경.

## 1.1.4

- Leonic Light: 배경을 아이보리(`#f7f3e9`)로 복원.
- Leonic Light: 구문 색상 개편 — 키워드 선명한 녹색(`#009610`), 클래스·타입(`#0036e0`), 문자열 검정(`#000000`), 숫자 앰버 오렌지(`#e06600`), 변수 계열 브라운(`#9d7124`), C++ 네임스페이스(`#357b88`) 분리.
- README: 테마 소개·색상표를 현재 값으로 정정.

## 1.1.3

- Leonic Light: editor, terminal, sidebar, tab, and status bar backgrounds darkened for better contrast.
- README: installation instructions updated in English and iTerm2 preset filename aligned with `Leon_Light.itermcolors`.

## 1.1.2

- Leonic Light: YAML 값(문자열)을 기본 검정(`#2e2e2e`)으로 표시하는 규칙 추가.
- Leonic Light: 배경을 약간 어둡게 조정 (`#f6f6f6` → `#ededed`).
- Leonic Light: 줄번호·파일 탐색기·탭 등 UI 배경에 남아 있던 옅은 초록빛을 제거하고 무채색으로 통일.

## 1.1.1

- Leonic Light: 배경의 옅은 초록빛을 제거하고 중립 회색(`#f6f6f6`)으로 조정.

## 1.1.0

- **Leonic Dark** 테마 추가 (`Leon_Dark.icls` 기반).
- OS 다크모드 자동 전환 지원 안내 추가.
- Leonic Light: C++ 멤버 변수를 원본대로 기본색으로 보정 (멤버 함수는 핑크 유지).
- Leonic Light: 거터 배경을 에디터 배경에 가깝게 조정.
- Leonic Light: 시력 보호용으로 배경에 아주 옅은 초록빛(`#f6fcf7`) 적용.

## 1.0.0

- 최초 릴리스. JetBrains `Leon_Light.icls`를 이식한 **Leonic Light** 테마.
