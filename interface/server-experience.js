(() => {
  "use strict";
  function decorate() {
    if (!window.__DISCORD_MODULAR__?.settings.enabled) return;
    const items=document.querySelectorAll('[data-list-id="guildsnav"] [role="button"], [data-list-id="guildsnav"] a, nav[aria-label*="Servers"] [role="button"]');
    items.forEach(item=>{
      const active=item.getAttribute("aria-current")==="page" ||
        item.getAttribute("aria-selected")==="true" ||
        item.getAttribute("data-list-item-id")?.includes("selected");
      item.classList.toggle("dm-server-active",active);
    });
  }
  let queued=false;
  function start(){
    if(!window.__DISCORD_MODULAR__?.settings.enabled)return;
    decorate();
    const observer=new MutationObserver(()=>{
      if(queued)return;queued=true;
      requestAnimationFrame(()=>{queued=false;decorate();});
    });
    observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["aria-current","aria-selected","data-list-item-id"]});
    window.addEventListener("discord-modular:settings",e=>{
      if(e.detail?.enabled)decorate();
      else document.querySelectorAll(".dm-server-active").forEach(n=>n.classList.remove("dm-server-active"));
    });
  }
  window.addEventListener("discord-modular:ready",start,{once:true});
})();