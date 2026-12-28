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
        <header class="dm-panel-head">
          <div><span class="dm-eyebrow">CONTROL CENTER</span><strong>Discord Modular</strong></div>
          <button class="dm-close" type="button" aria-label="Close panel">×</button>
        </header>
        <p class="dm-version">Foundation <span>v${api.version}</span></p>
        <label class="dm-setting"><span>Modular interface</span><input id="dm-enabled" type="checkbox"></label>
        <label class="dm-setting"><span>Floating control</span><input id="dm-dock-enabled" type="checkbox"></label>
        <div class="dm-foot">Your Discord. Reassembled.</div>
      </div>`;

    document.body.append(dock);
    const orb = dock.querySelector(".dm-orb");
    const panel = dock.querySelector(".dm-panel");
    const close = dock.querySelector(".dm-close");
    const enabled = dock.querySelector("#dm-enabled");
    const dockEnabled = dock.querySelector("#dm-dock-enabled");

    const sync = () => {
      const settings = api.settings;
      enabled.checked = settings.enabled;
      dockEnabled.checked = settings.dockEnabled;
      document.documentElement.dataset.discordModular = settings.enabled ? "on" : "off";
      dock.hidden = !settings.dockEnabled;
    };

    const toggle = (open) => {
      panel.hidden = !open;
      orb.setAttribute("aria-expanded", String(open));
    };

    orb.addEventListener("click", () => toggle(panel.hidden));
    close.addEventListener("click", () => toggle(false));
    enabled.addEventListener("change", () => api.updateSettings({ enabled: enabled.checked }));
    dockEnabled.addEventListener("change", () => api.updateSettings({ dockEnabled: dockEnabled.checked }));
    window.addEventListener("discord-modular:settings", sync);
    window.addEventListener("discord-modular:ready", sync);
    sync();
  };

  if (document.body) start();
  else new MutationObserver((_, observer) => {
    if (document.body) { observer.disconnect(); start(); }
  }).observe(document.documentElement, { childList: true, subtree: true });
})();