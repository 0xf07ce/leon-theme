# Leonic for Herdr (desktop app)

Light and Dark terminal themes for the [Herdr](https://herdr.dev) desktop app (herdr-app).

| File | Appearance |
|------|------------|
| [`themes/leon-light.json`](./themes/leon-light.json) | Light |
| [`themes/leon-dark.json`](./themes/leon-dark.json) | Dark |

Herdr derives its panel colors (sidebar, bars, popovers) from these terminal colors.

## Installation

1. Copy the theme files into Herdr's config folder:

   ```bash
   cp themes/leon-*.json ~/.config/herdr-app/themes/
   ```

2. Select them in `~/.config/herdr-app/settings.json`. Herdr follows the system's light or dark appearance:

   ```json
   {
     "theme": { "light": "leon-light", "dark": "leon-dark" }
   }
   ```

   To use only one, set `"theme": "leon-light"`.

Herdr reloads the settings on save. A theme picked from the in-app theme menu takes precedence over `settings.json`.

## Color sources

| | Light | Dark |
|---|---|---|
| background | `#fbfbf9` | `#0c0d0e` |
| foreground | `#1a1a1a` | `#c0c0c0` |
| selection | `#bad6fb` | `#214283` |
| cursor | `#303030` | `#c0c0c0` |
| ansi 0–15 | iTerm `Leon_Light` | Herdr's bundled `atom-one-dark` |

- **Light** is copied from [`iterm/Leon_Light.itermcolors`](../iterm/Leon_Light.itermcolors).
- **Dark** has no iTerm source. Its colors come from these files:
  - background: JetBrains `Leon_Dark.icls` (console background).
  - foreground: JetBrains `Leon_Dark.icls` (text color).
  - selection: VS Code `Leonic-Dark` (selection background).
  - cursor: set equal to the foreground, because no source defines it.
  - ansi 0–15: Herdr's bundled `atom-one-dark` theme, because no Leonic dark palette exists yet.

## Theme file format

```json
{
  "background": "#rrggbb",
  "foreground": "#rrggbb",
  "selection": "#rrggbb",
  "cursor": "#rrggbb",
  "ansi": ["#rrggbb", "... 16 colors"],
  "colors": { "accent": "#rrggbb" }
}
```

`colors` is optional. It overrides individual derived theme colors such as `accent`, `chrome`, `canvas` and `border`.
