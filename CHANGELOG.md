# Changelog

## 0.6.0 — Native interface update

- Removed the duplicate floating navigation rail and synthetic workspace header.
- Kept Discord's real server list, channel sidebar, channel header, message list, composer, and member panel as the primary interface.
- Added a keyboard quick switcher with search and keyboard navigation (Ctrl+Shift+K).
- Refined native navigation, chat, composer, and member panel styling.
- Kept the userscript version at 0.6.0.

## 0.6.0 — Tampermonkey edition

- Replaced the Chromium extension entrypoint with a single installable Tampermonkey userscript.
- Removed the extension manifest, popup, and ZIP packaging workflow.
- Moved settings persistence to browser localStorage.
- Kept the modular source files and theme styles organized in the repository.
- Added userscript update and download URLs.

## 0.5.0 — Modular Theme Studio

- Added live accent-color customization.
- Added Violet Glass, Midnight, and Deep Plum background presets.
- Added Compact and Comfortable layout density settings.
- Theme settings persist locally and restore on page load.

## 0.4.0 — Server experience

- Added visual polish to Discord's existing server navigation.
- Added active-server highlighting when Discord exposes a recognizable selected state.
- Added a workspace-header toggle for the native member list.
- Kept native server navigation and member controls; no private API access.

## 0.3.0 — Chat workspace

- Added a contextual workspace header to the main Discord content area.
- Added subtle message-list hover and scroll styling.
- Added responsive header behavior.
- Kept native message controls and composer intact.

## 0.2.0 — Interface overhaul

- Added a custom floating navigation rail and guarded shortcuts to existing Discord controls.
- Added responsive styling and reduced-motion support.

## 0.1.0 — Foundation

- Created the runtime, module registry, persistent settings, and control dock.
