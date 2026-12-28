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
  const state = { version: "0.5.0", modules: new Map(), settings: { ...defaults } };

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