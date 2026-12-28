// ==UserScript==
// @name         Discord Modular
// @namespace    https://github.com/KaiDevious/Discord-Modular
// @version      0.6.0
// @description  A modular, customizable interface overhaul for Discord Web.
// @author       KaiDevious
// @match        https://discord.com/*
// @run-at       document-idle
// @grant        none
// @homepageURL  https://github.com/KaiDevious/Discord-Modular
// @supportURL   https://github.com/KaiDevious/Discord-Modular/issues
// @updateURL    https://raw.githubusercontent.com/KaiDevious/Discord-Modular/main/Discord-Modular.user.js
// @downloadURL  https://raw.githubusercontent.com/KaiDevious/Discord-Modular/main/Discord-Modular.user.js
// ==/UserScript==

(() => {
  "use strict";
  if (window.__DISCORD_MODULAR__) return;

  const style = document.createElement("style");
  style.id = "discord-modular-styles";
  style.textContent = ":root {\n  --dm-accent: #a78bfa;\n  --dm-accent-strong: #a78bfa;\n  --dm-ink: #f5f2ff;\n  --dm-muted: #aaa3bd;\n  --dm-surface: rgba(24, 21, 35, .96);\n  --dm-border: rgba(202, 184, 255, .18);\n  --dm-shadow: 0 24px 80px rgba(0, 0, 0, .48);\n}\nhtml[data-dm-background=\"midnight\"] { --dm-surface: rgba(12, 17, 30, .97); --dm-border: rgba(135, 165, 220, .2); }\nhtml[data-dm-background=\"plum\"] { --dm-surface: rgba(35, 15, 38, .97); --dm-border: rgba(220, 150, 235, .22); }\nhtml[data-dm-density=\"compact\"] #dm-dock .dm-panel { padding: 14px; }\nhtml[data-dm-density=\"compact\"] #dm-dock .dm-setting { padding: 8px 0; }\n#dm-dock, #dm-dock * { box-sizing: border-box; }\n#dm-dock { position: fixed; z-index: 999999; right: 22px; bottom: 22px; color: var(--dm-ink); font: 14px/1.4 Inter, ui-sans-serif, system-ui, sans-serif; }\n#dm-dock[hidden] { display: none !important; }\n#dm-dock button, #dm-dock input, #dm-dock select { font: inherit; }\n#dm-dock button, #dm-dock select { cursor: pointer; }\n#dm-dock .dm-orb { width: 54px; height: 54px; border: 1px solid rgba(255,255,255,.28); border-radius: 19px; color: #fff; font-size: 21px; font-weight: 850; background: linear-gradient(145deg, color-mix(in srgb, var(--dm-accent), white 25%), var(--dm-accent-strong) 72%); box-shadow: 0 10px 35px color-mix(in srgb, var(--dm-accent), transparent 55%); transition: transform .18s ease, border-radius .18s ease; }\n#dm-dock .dm-orb:hover { transform: translateY(-3px) rotate(-4deg); border-radius: 50%; }\n#dm-dock .dm-panel { position: absolute; right: 0; bottom: 68px; width: 310px; max-height: min(78vh, 620px); overflow-y: auto; padding: 19px; border: 1px solid var(--dm-border); border-radius: 22px; background: var(--dm-surface); backdrop-filter: blur(24px); box-shadow: var(--dm-shadow); }\n#dm-dock .dm-panel[hidden] { display: none !important; }\n#dm-dock .dm-panel-head { display:flex; align-items:center; justify-content:space-between; gap:12px; }\n#dm-dock .dm-panel-head div { display:grid; gap:3px; }\n#dm-dock .dm-eyebrow, #dm-dock .dm-section-title { color:var(--dm-accent); font-size:9px; font-weight:800; letter-spacing:.18em; }\n#dm-dock .dm-panel-head strong { font-size:17px; letter-spacing:-.04em; }\n#dm-dock .dm-close { width:30px; height:30px; border:0; border-radius:10px; color:var(--dm-muted); background:rgba(255,255,255,.07); font-size:21px; }\n#dm-dock .dm-version { margin:16px 0; color:var(--dm-muted); font-size:12px; }\n#dm-dock .dm-version span { float:right; color:var(--dm-ink); }\n#dm-dock .dm-setting, #dm-dock .dm-control { display:flex; align-items:center; justify-content:space-between; gap:12px; padding:11px 0; border-top:1px solid rgba(255,255,255,.08); color:#e8e2f5; font-size:13px; }\n#dm-dock input { accent-color:var(--dm-accent-strong); width:17px; height:17px; }\n#dm-dock input[type=\"color\"] { width:38px; height:27px; padding:2px; border:1px solid var(--dm-border); border-radius:8px; background:transparent; }\n#dm-dock select { max-width:145px; padding:7px 9px; border:1px solid var(--dm-border); border-radius:9px; color:var(--dm-ink); background:#211b30; font-size:12px; }\n#dm-dock .dm-studio { margin-top:15px; padding-top:13px; border-top:1px solid var(--dm-border); }\n#dm-dock .dm-section-title { margin-bottom:5px; }\n#dm-dock .dm-saved { margin:8px 0 0; color:var(--dm-muted); font-size:10px; }\n#dm-dock .dm-foot { margin-top:12px; color:var(--dm-muted); font-size:10px; letter-spacing:.08em; text-transform:uppercase; }\nhtml[data-discord-modular=\"off\"] #dm-dock .dm-orb { filter:grayscale(.65); opacity:.72; }\n@media (prefers-reduced-motion: reduce) { #dm-dock * { transition:none !important; } }\n\n#dm-interface, #dm-interface * { box-sizing: border-box; }\n#dm-interface {\n  position: fixed; z-index: 999990; left: 12px; top: 50%;\n  transform: translateY(-50%); width: 68px; padding: 12px 8px;\n  display: flex; flex-direction: column; align-items: center; gap: 10px;\n  color: #f4efff; font: 11px/1.2 Inter, ui-sans-serif, system-ui, sans-serif;\n  background: linear-gradient(160deg, rgba(35,27,54,.97), rgba(17,15,27,.97));\n  border: 1px solid rgba(195,169,255,.2); border-radius: 23px;\n  box-shadow: 0 18px 55px rgba(0,0,0,.38), inset 0 1px rgba(255,255,255,.06);\n  backdrop-filter: blur(22px);\n}\n#dm-interface .dm-rail-brand {\n  width: 43px; height: 43px; display:flex; flex-direction:column;\n  align-items:center; justify-content:center; gap:1px; border-radius:15px;\n  color:#fff; font-size:23px; line-height:20px; font-weight:900;\n  background:linear-gradient(145deg,#bda4ff,#7045d2);\n  box-shadow:0 7px 22px rgba(122,81,210,.35);\n}\n#dm-interface .dm-rail-brand span { font-size:6px; letter-spacing:.16em; }\n#dm-interface .dm-rail-rule { width:27px; height:1px; background:rgba(221,207,255,.17); }\n#dm-interface .dm-rail-nav { width:100%; display:flex; flex-direction:column; gap:6px; }\n#dm-interface .dm-rail-link {\n  width:100%; min-height:51px; padding:7px 2px; display:flex;\n  flex-direction:column; align-items:center; justify-content:center; gap:4px;\n  border:1px solid transparent; border-radius:14px; color:#bcb2d1;\n  background:transparent; cursor:pointer; transition:background .16s ease,color .16s ease,transform .16s ease;\n}\n#dm-interface .dm-rail-link:hover, #dm-interface .dm-rail-link[data-status=\"ready\"] {\n  color:#fff; background:rgba(169,139,255,.16); border-color:rgba(190,164,255,.17);\n  transform:translateY(-1px);\n}\n#dm-interface .dm-rail-link[data-status=\"missing\"] { color:#f0a6b7; }\n#dm-interface .dm-rail-glyph { font-size:19px; line-height:20px; }\n#dm-interface .dm-rail-label { font-size:9px; letter-spacing:.01em; }\n#dm-interface .dm-rail-bottom {\n  display:flex; flex-direction:column; align-items:center; gap:6px;\n  padding-top:5px; color:#8e84a6; font-size:6px; letter-spacing:.1em;\n  writing-mode:horizontal-tb;\n}\n#dm-interface .dm-live-dot { width:6px; height:6px; border-radius:50%; background:#9d83ff; box-shadow:0 0 10px #9d83ff; }\n@media (max-width: 700px) {\n  #dm-interface { left:6px; width:54px; padding:8px 5px; border-radius:18px; }\n  #dm-interface .dm-rail-brand { width:36px; height:36px; }\n  #dm-interface .dm-rail-link { min-height:45px; }\n  #dm-interface .dm-rail-label { font-size:8px; }\n}\n@media (prefers-reduced-motion: reduce) { #dm-interface * { transition:none !important; } }\n\n/* Workspace frame: semantic selectors only; Discord's original controls remain intact. */\nhtml[data-discord-modular=\"on\"] main {\n  background: radial-gradient(ellipse at 50% -18%, rgba(115,82,177,.13), transparent 58%) !important;\n}\n#dm-workspace-header {\n  min-height: 66px; margin: 12px 16px 8px; padding: 12px 18px;\n  display:flex; align-items:center; gap:14px;\n  border:1px solid rgba(190,166,255,.15); border-radius:17px;\n  background:linear-gradient(110deg,rgba(43,34,64,.88),rgba(25,22,37,.72));\n  box-shadow:0 9px 28px rgba(0,0,0,.13),inset 0 1px rgba(255,255,255,.035);\n  color:#f4efff; font-family:Inter,ui-sans-serif,system-ui,sans-serif;\n  pointer-events:none;\n}\n#dm-workspace-header .dm-workspace-kicker {\n  color:#a992e9; font-size:9px; font-weight:800; letter-spacing:.15em;\n}\n#dm-workspace-header .dm-workspace-title {\n  min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;\n  font-size:14px; font-weight:700; letter-spacing:-.025em;\n}\n#dm-workspace-header .dm-workspace-status {\n  margin-left:auto; color:#9389a9; font-size:8px; letter-spacing:.11em;\n  white-space:nowrap;\n}\nhtml[data-discord-modular=\"on\"] [data-list-id=\"chat-messages\"] {\n  scroll-behavior:smooth;\n}\nhtml[data-discord-modular=\"on\"] [data-list-item-id^=\"chat-messages\"] {\n  border-radius:10px; transition:background .14s ease;\n}\nhtml[data-discord-modular=\"on\"] [data-list-item-id^=\"chat-messages\"]:hover {\n  background:rgba(166,139,226,.045);\n}\nhtml[data-discord-modular=\"on\"] [role=\"textbox\"] {\n  border-radius:13px;\n}\n@media(max-width:700px) {\n  #dm-workspace-header { margin:8px 8px 6px; min-height:56px; padding:9px 12px; gap:8px; }\n  #dm-workspace-header .dm-workspace-status { display:none; }\n}\n@media(prefers-reduced-motion:reduce) {\n  html[data-discord-modular=\"on\"] [data-list-item-id^=\"chat-messages\"] { transition:none; }\n}\n\n/* Server navigation polish */\nhtml[data-discord-modular=\"on\"] [data-list-id=\"guildsnav\"] {\n  padding-top: 9px;\n}\nhtml[data-discord-modular=\"on\"] [data-list-id=\"guildsnav\"] [role=\"button\"],\nhtml[data-discord-modular=\"on\"] [data-list-id=\"guildsnav\"] a {\n  border-radius: 17px !important;\n  transition: border-radius .18s ease, filter .18s ease, transform .18s ease;\n}\nhtml[data-discord-modular=\"on\"] [data-list-id=\"guildsnav\"] [role=\"button\"]:hover,\nhtml[data-discord-modular=\"on\"] [data-list-id=\"guildsnav\"] a:hover {\n  border-radius: 13px !important;\n  filter: brightness(1.12);\n  transform: translateX(2px);\n}\nhtml[data-discord-modular=\"on\"] [data-list-id=\"guildsnav\"] .dm-server-active {\n  outline: 2px solid rgba(184,157,255,.78);\n  outline-offset: 2px;\n  box-shadow: 0 0 18px rgba(150,112,235,.22);\n}\n#dm-workspace-header { pointer-events:auto; }\n#dm-workspace-header .dm-members-toggle {\n  margin-left: 10px; padding: 8px 12px; border: 1px solid rgba(191,167,255,.2);\n  border-radius: 10px; color: #e9e0ff; background: rgba(160,128,232,.12);\n  font: 10px/1.2 Inter,ui-sans-serif,system-ui,sans-serif; font-weight:700;\n  cursor:pointer; white-space:nowrap; transition:background .16s ease,border-color .16s ease;\n}\n#dm-workspace-header .dm-members-toggle:hover,\n#dm-workspace-header .dm-members-toggle[aria-pressed=\"true\"] {\n  background:rgba(160,128,232,.25); border-color:rgba(191,167,255,.48);\n}\nhtml.dm-members-collapsed [class*=\"membersWrap\"],\nhtml.dm-members-collapsed aside[aria-label*=\"Members\"],\nhtml.dm-members-collapsed [aria-label=\"Member list\"] {\n  display:none !important;\n}\n@media(max-width:700px) {\n  #dm-workspace-header .dm-members-toggle { margin-left:auto; padding:7px 9px; }\n}\n@media(prefers-reduced-motion:reduce) {\n  html[data-discord-modular=\"on\"] [data-list-id=\"guildsnav\"] * { transition:none !important; }\n}";
  (document.head || document.documentElement).append(style);
})();

(() => {
  "use strict";
  if (window.__DISCORD_MODULAR__) return;

  const defaults = {
    enabled: true,
    dockEnabled: true,
    accent: "#a78bfa",
    background: "violet",
    density: "comfortable"
  };
  const state = { version: "0.6.0", modules: new Map(), settings: { ...defaults } };

  const applyTheme = () => {
    const root = document.documentElement;
    const accent = /^#[0-9a-f]{6}$/i.test(state.settings.accent) ? state.settings.accent : defaults.accent;
    root.style.setProperty("--dm-accent", accent);
    root.style.setProperty("--dm-accent-strong", accent);
    root.dataset.dmBackground = ["violet", "midnight", "plum"].includes(state.settings.background) ? state.settings.background : "violet";
    root.dataset.dmDensity = state.settings.density === "compact" ? "compact" : "comfortable";
  };

  const storage = {
    async get() {
      try {
        const saved = localStorage.getItem("discordModularSettings");
        return saved ? { discordModularSettings: JSON.parse(saved) } : {};
      } catch (_) { return {}; }
    },
    async set(patch) {
      state.settings = { ...state.settings, ...patch };
      try { localStorage.setItem("discordModularSettings", JSON.stringify(state.settings)); }
      catch (error) { console.warn("[Discord Modular] Could not save settings:", error); }
      applyTheme();
      window.dispatchEvent(new CustomEvent("discord-modular:settings", { detail: { ...state.settings } }));
      return state.settings;
    }
  };

  const api = {
    version: state.version,
    get settings() { return { ...state.settings }; },
    register(id, module) {
      if (!id || !module || state.modules.has(id)) return false;
      state.modules.set(id, module);
      if (typeof module.init === "function" && state.settings.enabled) {
        try { module.init(api); } catch (error) { console.error("[Discord Modular] Module init failed:", id, error); }
      }
      return true;
    },
    getModule(id) { return state.modules.get(id) || null; },
    listModules() { return [...state.modules.keys()]; },
    updateSettings: storage.set
  };

  Object.defineProperty(window, "__DISCORD_MODULAR__", { value: api, configurable: false, writable: false });
  storage.get().then(({ discordModularSettings }) => {
    if (discordModularSettings && typeof discordModularSettings === "object") {
      state.settings = { ...defaults, ...discordModularSettings };
    }
    applyTheme();
    document.documentElement.dataset.discordModular = state.settings.enabled ? "on" : "off";
    window.dispatchEvent(new CustomEvent("discord-modular:ready"));
  }).catch(error => console.warn("[Discord Modular] Settings unavailable:", error));
})();

(() => {
  "use strict";
  const start = () => {
    const api = window.__DISCORD_MODULAR__;
    if (!api || document.getElementById("dm-dock")) return;
    const dock = document.createElement("section");
    dock.id = "dm-dock";
    dock.setAttribute("aria-label", "Discord Modular controls");
    dock.innerHTML = `
      <button class="dm-orb" type="button" aria-expanded="false" aria-controls="dm-panel" title="Discord Modular">M</button>
      <div class="dm-panel" id="dm-panel" hidden>
        <header class="dm-panel-head"><div><span class="dm-eyebrow">CONTROL CENTER</span><strong>Discord Modular</strong></div><button class="dm-close" type="button" aria-label="Close panel">×</button></header>
        <p class="dm-version">Theme Studio <span>v${api.version}</span></p>
        <label class="dm-setting"><span>Modular interface</span><input id="dm-enabled" type="checkbox"></label>
        <label class="dm-setting"><span>Floating control</span><input id="dm-dock-enabled" type="checkbox"></label>
        <div class="dm-studio">
          <div class="dm-section-title">APPEARANCE</div>
          <label class="dm-control"><span>Accent color</span><input id="dm-accent" type="color" aria-label="Accent color"></label>
          <label class="dm-control"><span>Background</span><select id="dm-background"><option value="violet">Violet glass</option><option value="midnight">Midnight</option><option value="plum">Deep plum</option></select></label>
          <label class="dm-control"><span>Layout density</span><select id="dm-density"><option value="comfortable">Comfortable</option><option value="compact">Compact</option></select></label>
          <p class="dm-saved" role="status">Changes save automatically</p>
        </div>
        <div class="dm-foot">Your Discord. Reassembled.</div>
      </div>`;
    document.body.append(dock);
    const $ = selector => dock.querySelector(selector);
    const orb = $(".dm-orb"), panel = $(".dm-panel");
    const enabled = $("#dm-enabled"), dockEnabled = $("#dm-dock-enabled");
    const accent = $("#dm-accent"), background = $("#dm-background"), density = $("#dm-density");
    const sync = () => {
      const s = api.settings;
      enabled.checked = s.enabled;
      dockEnabled.checked = s.dockEnabled;
      accent.value = /^#[0-9a-f]{6}$/i.test(s.accent) ? s.accent : "#a78bfa";
      background.value = ["violet", "midnight", "plum"].includes(s.background) ? s.background : "violet";
      density.value = s.density === "compact" ? "compact" : "comfortable";
      document.documentElement.dataset.discordModular = s.enabled ? "on" : "off";
      dock.hidden = !s.dockEnabled;
    };
    const toggle = open => {
      panel.hidden = !open;
      orb.setAttribute("aria-expanded", String(open));
    };
    orb.addEventListener("click", () => toggle(panel.hidden));
    $(".dm-close").addEventListener("click", () => toggle(false));
    enabled.addEventListener("change", () => api.updateSettings({ enabled: enabled.checked }));
    dockEnabled.addEventListener("change", () => api.updateSettings({ dockEnabled: dockEnabled.checked }));
    accent.addEventListener("input", () => api.updateSettings({ accent: accent.value }));
    background.addEventListener("change", () => api.updateSettings({ background: background.value }));
    density.addEventListener("change", () => api.updateSettings({ density: density.value }));
    window.addEventListener("discord-modular:settings", sync);
    window.addEventListener("discord-modular:ready", sync);
    sync();
  };
  if (document.body) start();
  else new MutationObserver((_, observer) => {
    if (document.body) { observer.disconnect(); start(); }
  }).observe(document.documentElement, { childList: true, subtree: true });
})();

(() => {
  "use strict";

  const ROOT_ID = "dm-interface";
  const shortcuts = [
    { label: "Messages", hint: "Direct messages", terms: ["messages", "direct messages"] },
    { label: "Friends", hint: "Friends", terms: ["friends"] },
    { label: "Nitro", hint: "Nitro", terms: ["nitro"] },
    { label: "Shop", hint: "Shop", terms: ["shop"] },
    { label: "Settings", hint: "User settings", terms: ["user settings", "settings"] }
  ];

  function findDiscordControl(terms) {
    const candidates = [...document.querySelectorAll("button, a, [role='button']")];
    return candidates.find((node) => {
      if (node.closest("#" + ROOT_ID)) return false;
      const label = [
        node.getAttribute("aria-label"),
        node.getAttribute("data-tooltip-content"),
        node.getAttribute("title"),
        node.textContent
      ].filter(Boolean).join(" ").toLowerCase();
      return terms.some((term) => label.includes(term));
    });
  }

  function mount() {
    if (!document.body || document.getElementById(ROOT_ID)) return;
    const root = document.createElement("aside");
    root.id = ROOT_ID;
    root.setAttribute("aria-label", "Discord Modular navigation");
    root.innerHTML = `
      <div class="dm-rail-brand" aria-label="Discord Modular">M<span>ODULAR</span></div>
      <div class="dm-rail-rule"></div>
      <nav class="dm-rail-nav" aria-label="Quick navigation">
        ${shortcuts.map((item, index) => `
          <button class="dm-rail-link" type="button" data-shortcut="${index}" title="${item.hint}">
            <span class="dm-rail-glyph">${["✉", "◎", "✦", "▦", "⚙"][index]}</span>
            <span class="dm-rail-label">${item.label}</span>
          </button>`).join("")}
      </nav>
      <div class="dm-rail-bottom"><span class="dm-live-dot"></span><span>MODULAR ACTIVE</span></div>`;
    document.body.append(root);

    root.addEventListener("click", (event) => {
      const button = event.target.closest("[data-shortcut]");
      if (!button) return;
      const item = shortcuts[Number(button.dataset.shortcut)];
      const target = item && findDiscordControl(item.terms);
      if (target) {
        target.click();
        button.dataset.status = "ready";
        window.setTimeout(() => delete button.dataset.status, 650);
      } else {
        button.dataset.status = "missing";
        button.title = item.hint + " control not found in this Discord layout";
        window.setTimeout(() => {
          delete button.dataset.status;
          button.title = item.hint;
        }, 1400);
      }
    });
  }

  function start() {
    const api = window.__DISCORD_MODULAR__;
    if (!api || !api.settings.enabled) return;
    mount();
    window.addEventListener("discord-modular:settings", (event) => {
      const enabled = event.detail?.enabled;
      const root = document.getElementById(ROOT_ID);
      if (enabled) mount();
      else root?.remove();
    });
  }

  window.addEventListener("discord-modular:ready", start, { once: true });
})();

(() => {
  "use strict";
  const HEADER_ID = "dm-workspace-header";
  let observer;
  let scheduled = false;

  function channelTitle(main) {
    const heading = main.querySelector("h1, h2");
    const value = heading?.textContent?.trim();
    return value || "Your workspace";
  }

  function decorate() {
    const api = window.__DISCORD_MODULAR__;
    if (!api?.settings.enabled) return;
    const main = document.querySelector("main");
    if (!main) return;
    let header = main.querySelector("#" + HEADER_ID);
    if (!header) {
      header = document.createElement("div");
      header.id = HEADER_ID;
      header.innerHTML = '<span class="dm-workspace-kicker">MODULAR / WORKSPACE</span><strong class="dm-workspace-title"></strong><span class="dm-workspace-status">CONNECTED TO DISCORD</span>';
      main.prepend(header);
    }
    const title = header.querySelector(".dm-workspace-title");
    const nextTitle = channelTitle(main);
    if (title.textContent !== nextTitle) title.textContent = nextTitle;
  }

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      decorate();
    });
  }

  function start() {
    if (!window.__DISCORD_MODULAR__?.settings.enabled) return;
    decorate();
    observer = new MutationObserver(schedule);
    observer.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("discord-modular:settings", (event) => {
      if (event.detail?.enabled) schedule();
      else document.getElementById(HEADER_ID)?.remove();
    });
  }

  window.addEventListener("discord-modular:ready", start, { once: true });
})();

(() => {
  "use strict";
  const STYLE_CLASS = "dm-members-collapsed";
  const HEADER_ID = "dm-workspace-header";
  const MEMBER_SELECTORS = [
    '[class*="membersWrap"]',
    'aside[aria-label*="Members"]',
    '[aria-label="Member list"]'
  ];

  function serverItems() {
    return [...document.querySelectorAll(
      'nav[aria-label*="Servers"] a, nav[aria-label*="Servers"] [role="button"], [data-list-id="guildsnav"] a, [data-list-id="guildsnav"] [role="button"]'
    )];
  }

  function decorateServers() {
    serverItems().forEach((item) => {
      const label = item.getAttribute("aria-label") || item.getAttribute("data-dnd-name") || item.getAttribute("title");
      if (label && !item.getAttribute("title")) item.setAttribute("title", label);
      const active = item.getAttribute("aria-current") === "page" ||
        item.getAttribute("aria-selected") === "true" ||
        item.getAttribute("data-list-item-id")?.includes("selected");
      item.classList.toggle("dm-server-active", Boolean(active));
    });
  }

  function memberContainers() {
    return MEMBER_SELECTORS.flatMap(selector => [...document.querySelectorAll(selector)]);
  }

  function addMemberToggle() {
    const header = document.getElementById(HEADER_ID);
    if (!header || header.querySelector("[data-dm-members-toggle]")) return;
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.dmMembersToggle = "true";
    button.className = "dm-members-toggle";
    button.textContent = "Members";
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => {
      const collapsed = document.documentElement.classList.toggle(STYLE_CLASS);
      button.setAttribute("aria-pressed", String(collapsed));
      button.textContent = collapsed ? "Show members" : "Members";
    });
    header.append(button);
  }

  function sync() {
    if (!window.__DISCORD_MODULAR__?.settings.enabled) return;
    decorateServers();
    addMemberToggle();
  }

  function start() {
    if (!window.__DISCORD_MODULAR__?.settings.enabled) return;
    sync();
    const observer = new MutationObserver(() => {
      if (start.queued) return;
      start.queued = true;
      requestAnimationFrame(() => {
        start.queued = false;
        sync();
      });
    });
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["aria-current", "aria-selected", "aria-label", "data-list-item-id"] });
    window.addEventListener("discord-modular:settings", (event) => {
      if (!event.detail?.enabled) {
        document.documentElement.classList.remove(STYLE_CLASS);
        document.querySelectorAll(".dm-server-active").forEach(node => node.classList.remove("dm-server-active"));
        document.querySelectorAll("[data-dm-members-toggle]").forEach(node => node.remove());
      }
    });
  }

  window.addEventListener("discord-modular:ready", start, { once: true });
})();
