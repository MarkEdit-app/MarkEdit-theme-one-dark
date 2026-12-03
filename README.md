# MarkEdit-theme-one-dark

[One Dark](https://github.com/one-dark) for [MarkEdit](https://github.com/MarkEdit-app/MarkEdit).

- [CSS theme](dist/markedit-theme-one-dark.css) for **MarkEdit v1.38.0+**, selectable alongside built-in themes and preserving font family, size, and spacing settings.
- [Legacy JavaScript theme](dist/markedit-theme-one-dark.js), retained for compatibility with older builds and using [MarkEdit-theming](https://github.com/MarkEdit-app/MarkEdit-theming).

<img width="344" title="One Dark" src="https://github.com/user-attachments/assets/52603145-d096-4bbb-b46f-d6b7826e7982" /><br>

For CSS customization, see MarkEdit's [Theming guide](https://github.com/MarkEdit-app/MarkEdit/wiki/Theming). Keep personal overrides in `editor.css` instead of modifying the installed theme.

## Installation

Install from the [MarkEdit Extension Registry](https://markedit-app.github.io/extensions/#markedit-theme-one-dark).

Fresh CSS installations select One Dark as your Dark Theme without restarting. When updating an enabled JavaScript installation to CSS, relaunch once to select its replacement automatically. Legacy theme-specific customizations are not transferred.

## Settings

The CSS theme works like a built-in theme: choose it in **Settings**. One Dark provides one dark palette, which you can select for either appearance. Switching CSS themes does not require restarting.

The legacy JavaScript build applies only in dark mode. For its color overrides, see the [MarkEdit-theming customization guide](https://github.com/MarkEdit-app/MarkEdit-theming/wiki#customization); those settings do not apply to CSS.

## Development

The [CSS stylesheet](dist/markedit-theme-one-dark.css) is authored directly and needs no build step.

`yarn install && yarn build` rebuilds the **legacy JavaScript** locally in `dist`, preserving the CSS file. It does not install or copy either build into MarkEdit.

## Credits

The palette and syntax colors are adapted from [@codemirror/theme-one-dark](https://github.com/codemirror/theme-one-dark) v6.1.3, including its brighter comment color. Editor controls use the palette adapted to MarkEdit. Attribution and the MIT license are included in the stylesheet.
