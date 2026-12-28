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