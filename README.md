# Discord Modular

A Tampermonkey userscript that gives Discord Web a customizable, modular interface.

## Current release: 0.6.0 — Tampermonkey edition

- Tampermonkey userscript for Discord Web
- Native Discord server, channel, chat, composer, and member layout enhancements
- Quick Switcher: press Ctrl+Shift+K to search visible servers and channels
- Floating control center with enable and dock toggles
- Theme Studio with live accent color, three background presets, and compact/comfortable density
- Settings saved locally in your browser using localStorage
- No access to Discord authentication tokens or message contents

## Install

1. Install Tampermonkey in a supported desktop browser.
2. Open the [Discord Modular userscript](https://raw.githubusercontent.com/KaiDevious/Discord-Modular/main/Discord-Modular.user.js).
3. Tampermonkey should display the installation page. Choose **Install**.
4. Open or refresh https://discord.com/app.

Updates are provided through the userscript's update URL. The source modules and styles remain organized in this repository.

## Project structure

- `Discord-Modular.user.js` — bundled Tampermonkey entrypoint
- `core/` — runtime, module registry, and settings
- `interface/` — injected controls and interface modules
- `themes/` — visual tokens and styles

## Compatibility

This targets Discord Web in browsers where Tampermonkey is supported. Xbox Edge compatibility and userscript-manager availability are not confirmed.

## Safety

Discord Modular is a local presentation layer. It does not replace Discord's backend, bypass permissions, automate account actions, or collect credentials. Discord may change its interface, which can require selector maintenance.

See [CHANGELOG.md](CHANGELOG.md) for release notes.
