# Leon Theme

**Leonic** is a collection of platform-specific Light and Dark color themes for JetBrains IDEs, Visual Studio Code, iTerm2, and the Herdr desktop app. Each platform variant is maintained for its own editor UI and may differ in color details.

## Contents

| Folder | Platform | Description |
|--------|----------|-------------|
| [`vscode/`](./vscode) | Visual Studio Code | Leonic Light / Dark theme extension |
| [`jetbrains/`](./jetbrains) | JetBrains IDEs (CLion, etc.) | `Leon_Light.icls`, `Leon_Dark.icls` |
| [`iterm/`](./iterm) | iTerm2 | `Leon_Light.itermcolors` |
| [`herdr-app/`](./herdr-app) | Herdr desktop app | `leon-light.json`, `leon-dark.json` |

## Installation

### VS Code

Install the `.vsix` file from [Releases](https://github.com/0xf07ce/leon-theme/releases), or run:

```bash
code --install-extension leonic-color-theme-1.2.0.vsix
```

See [`vscode/README.md`](./vscode/README.md) for usage details, including theme selection and automatic switching with the OS color scheme.

### JetBrains

Open Settings -> Editor -> Color Scheme -> gear icon -> **Import Scheme...**, then select one of the `.icls` files in [`jetbrains/`](./jetbrains).

### iTerm2

Open Settings -> Profiles -> Colors -> **Color Presets... -> Import**, then select [`iterm/Leon_Light.itermcolors`](./iterm/Leon_Light.itermcolors).

## License

[MIT](./LICENSE)
