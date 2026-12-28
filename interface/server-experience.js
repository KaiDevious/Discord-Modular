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
        observer.disconnect();
      }
    }, { once: true });
  }

  window.addEventListener("discord-modular:ready", start, { once: true });
})();