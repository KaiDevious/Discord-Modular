# Changelog

## 0.1.0 — Foundation

- Created the Manifest V3 extension structure.
- Added a guarded runtime bootstrap and module registry.
- Added persistent local settings.
- Added a toggleable custom control dock on Discord Web.
- Added the initial custom design tokens and popup settings.

## 0.2.0 — Interface overhaul, first pass

- Added a custom floating navigation rail.
- Added shortcut buttons for Messages, Friends, Nitro, Shop, and Settings.
- Shortcuts locate and activate matching visible Discord controls; they do not call private APIs.
- Added responsive styling, visual feedback, and reduced-motion support.
- Kept Discord's native interface available as a fallback.

## 0.3.0 — Chat workspace

- Added a contextual workspace header to the main Discord content area.
- Added subtle message-list hover and scroll styling.
- Added responsive header behavior for narrow screens.
- Kept the native message list, composer, and controls intact.
- Uses semantic DOM landmarks and observes route/layout changes.

## 0.4.0 — Server experience

- Added visual polish to Discord's existing server navigation.
- Added active-server highlighting when Discord exposes a recognizable selected state.
- Added a workspace-header toggle for the native member list.
- Kept native server navigation and member controls; no private API access.
