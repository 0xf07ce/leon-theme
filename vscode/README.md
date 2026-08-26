# Leonic

VS Code용 Light/Dark 컬러 테마 확장입니다. Light는 전통 서재에서 한지에 작성하는 따뜻한 톤을, Dark는 90년대 말 텔넷의 마지막 부흥기 분위기를 기준으로 잡았습니다.

포함된 테마:

- **Leonic Light** — 한지색 배경과 따뜻한 GUI 톤의 라이트 테마
- **Leonic Dark** — 텔넷 터미널 분위기의 다크 테마

## 설치

### 방법 1 — `.vsix` 설치 (권장)

[Releases](https://github.com/0xf07ce/leon-theme/releases)에서 최신 `.vsix`를 받아:

```bash
code --install-extension leonic-color-theme-<version>.vsix
```

또는 VS Code에서 `Cmd+Shift+P` → **Extensions: Install from VSIX...** 로 선택.

### 방법 2 — 저장소 clone

```bash
git clone https://github.com/0xf07ce/leon-theme.git
cp -r leon-theme/vscode ~/.vscode/extensions/leonic-color-theme
```

설치 후 VS Code를 재시작(또는 `Cmd+Shift+P` → **Developer: Reload Window**)합니다.

## 사용

`Cmd+K Cmd+T` (Windows/Linux: `Ctrl+K Ctrl+T`) → **Leonic Light** 또는 **Leonic Dark** 선택.

### OS 다크모드 자동 전환

OS 테마에 따라 라이트/다크를 자동 전환하려면 `settings.json`에 추가:

```jsonc
"window.autoDetectColorScheme": true,
"workbench.preferredLightColorTheme": "Leonic Light",
"workbench.preferredDarkColorTheme": "Leonic Dark"
```

## 색상 개요

| 요소 | Light | Dark |
|------|-------|------|
| 에디터 배경 | `#f7f3e9` | `#000000` |
| 전경 | `#4e4e4e` | `#c0c0c0` |
| 키워드 | `#15701f` | `#77b767` |
| 함수/메서드 | `#b8146f` | `#cc3333` |
| 클래스·타입 | `#1542c1` | `#0080ff` |
| 문자열 | `#83570a` | `#6897bb` |
| 숫자 | `#c45a00` | `#e1e100` |
| 변수 | `#262626` | `#cc7832` |
| 주석 | `#8c919a` | `#606060` |

> VS Code의 TextMate/시맨틱 토큰 분류는 JetBrains의 PSI 기반 분류와 완전히 같지 않아 언어별로 미세한 차이가 있을 수 있습니다.

## 라이선스

[MIT](./LICENSE)
