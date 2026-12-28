# Discord Modular

A browser extension that gives Discord Web a fully customizable, modular interface.

## Current release: 0.4.0

This first milestone establishes the Manifest V3 extension foundation:

- Discord Web content-script integration
- Lightweight module registry
- Persistent settings using `chrome.storage`
- A toggleable Modular control dock
- Initial custom visual system
- Custom Modular navigation rail with guarded shortcuts to Discord's existing controls
- Responsive rail styling and reduced-motion support
- Chat workspace header with current channel title when available
- Subtle message-list and composer styling using semantic selectors
- Native Discord message controls and composer remain intact
- Server navigation polish with active-server highlighting when identifiable
- Member-list visibility toggle in the workspace header
- No access to Discord authentication tokens or message contents

## Install for development

1. Open `chrome://extensions` in a Chromium-based browser.
2. Enable Developer mode.
3. Choose **Load unpacked** and select this repository folder.
4. Open or refresh https://discord.com/app.

The extension currently targets Chromium browsers. Discord's own interface can change, so selectors and integration points may need maintenance.

## Project structure

- `core/` — extension runtime and module registry
- `interface/` — injected controls
- `themes/` — visual design tokens and styles
- `popup/` — extension popup and quick settings
- `modules/` — feature modules added in later milestones

## Safety and compatibility

Discord Modular does not replace Discord's backend, bypass permissions, automate account actions, or collect credentials. It only adds a local presentation layer. Use in accordance with Discord's terms and applicable rules.

## Development

See [CHANGELOG.md](CHANGELOG.md) for release notes.