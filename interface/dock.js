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