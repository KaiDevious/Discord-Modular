(() => {
  "use strict";
  // Keep Discord's own navigation as the navigation. This module only marks
  // native regions so the stylesheet can lay them out consistently.
  const selectors = {
    servers: '[data-list-id="guildsnav"], nav[aria-label*="Servers"]',
    channels: '[class*="sidebar_"], [aria-label*="Channels"]',
    chat: 'main [class*="chatContent_"], main',
    members: '[class*="membersWrap_"], [aria-label="Member list"]'
  };
  function sync() {
    if (!window.__DISCORD_MODULAR__?.settings.enabled) return;
    for (const [name, selector] of Object.entries(selectors)) {
      const node = document.querySelector(selector);
      if (node) node.dataset.dmRegion = name;
    }
  }
  let queued=false;
  function start() {
    if (!window.__DISCORD_MODULAR__?.settings.enabled) return;
    sync();
    const observer=new MutationObserver(()=>{
      if(queued)return; queued=true;
      requestAnimationFrame(()=>{queued=false;sync();});
    });
    observer.observe(document.body,{childList:true,subtree:true});
    window.addEventListener("discord-modular:settings",e=>{
      if(e.detail?.enabled) sync();
      else document.querySelectorAll("[data-dm-region]").forEach(n=>delete n.dataset.dmRegion);
    });
  }
  window.addEventListener("discord-modular:ready",start,{once:true});
})();