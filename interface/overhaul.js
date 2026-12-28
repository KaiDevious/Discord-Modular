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

  if (window.__DISCORD_MODULAR__) start();
  else window.addEventListener("discord-modular:ready", start, { once: true });
})();