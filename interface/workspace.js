(() => {
  "use strict";
  // No synthetic workspace header: Discord's native channel header stays in place.
  function sync() {
    if (!window.__DISCORD_MODULAR__?.settings.enabled) return;
    const main=document.querySelector("main");
    if(main) main.dataset.dmWorkspace="true";
  }
  let queued=false;
  function start(){
    if(!window.__DISCORD_MODULAR__?.settings.enabled)return;
    sync();
    const observer=new MutationObserver(()=>{
      if(queued)return; queued=true;
      requestAnimationFrame(()=>{queued=false;sync();});
    });
    observer.observe(document.body,{childList:true,subtree:true});
    window.addEventListener("discord-modular:settings",e=>{
      if(e.detail?.enabled)sync();
      else document.querySelectorAll("[data-dm-workspace]").forEach(n=>delete n.dataset.dmWorkspace);
    });
  }
  window.addEventListener("discord-modular:ready",start,{once:true});
})();