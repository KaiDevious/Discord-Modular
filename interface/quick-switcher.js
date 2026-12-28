(() => {
  "use strict";
  const ID="dm-quick-switcher";
  let selected=0, entries=[];
  const labelOf=node=>(
    node.getAttribute("aria-label")||node.getAttribute("data-dnd-name")||
    node.getAttribute("title")||node.querySelector("[class*='name']")?.textContent||
    node.textContent||""
  ).replace(/\\s+/g," ").trim();
  function collect(){
    const selectors=[
      '[data-list-id="guildsnav"] [role="button"]','[data-list-id="guildsnav"] a',
      '[class*="sidebar_"] [role="button"]','[class*="sidebar_"] a',
      '[aria-label*="Channels"] [role="button"]','[aria-label*="Channels"] a'
    ];
    const seen=new Set();
    return selectors.flatMap(s=>[...document.querySelectorAll(s)]).filter(n=>{
      if(n.closest("#"+ID)||!n.getClientRects().length)return false;
      const label=labelOf(n);
      if(!label||label.length>100||seen.has(n))return false;
      seen.add(n);return true;
    }).map(node=>({node,label:labelOf(node)})).slice(0,180);
  }
  function close(){document.getElementById(ID)?.remove();document.removeEventListener("keydown",onKey,true);}
  function render(query=""){
    const root=document.getElementById(ID); if(!root)return;
    const q=query.toLowerCase();
    const filtered=entries.filter(e=>e.label.toLowerCase().includes(q)).slice(0,30);
    selected=Math.min(selected,Math.max(0,filtered.length-1));
    const list=root.querySelector(".dmqs-results");
    list.replaceChildren();
    filtered.forEach((entry,index)=>{
      const button=document.createElement("button");
      button.type="button";button.className="dmqs-result";
      button.dataset.selected=String(index===selected);
      button.textContent=entry.label;
      button.addEventListener("click",()=>{entry.node.click();close();});
      list.append(button);
    });
    root.querySelector(".dmqs-empty").hidden=filtered.length>0;
    root.querySelector(".dmqs-count").textContent=filtered.length+" results";
  }
  function open(){
    if(!window.__DISCORD_MODULAR__?.settings.enabled||document.getElementById(ID))return;
    entries=collect();selected=0;
    const root=document.createElement("div");root.id=ID;
    root.innerHTML='<div class="dmqs-backdrop"></div><section class="dmqs-dialog" role="dialog" aria-modal="true" aria-label="Quick switcher"><div class="dmqs-top"><span>QUICK SWITCHER</span><kbd>ESC</kbd></div><input class="dmqs-input" type="text" autocomplete="off" placeholder="Jump to a server or channel…"><div class="dmqs-count"></div><div class="dmqs-results"></div><div class="dmqs-empty" hidden>No matching visible destinations</div><footer>↑ ↓ to navigate <span>ENTER to open</span></footer></section>';
    document.body.append(root);
    root.querySelector(".dmqs-backdrop").addEventListener("click",close);
    const input=root.querySelector("input");
    input.addEventListener("input",()=>{selected=0;render(input.value);});
    input.addEventListener("keydown",e=>{
      const q=input.value.toLowerCase(), filtered=entries.filter(x=>x.label.toLowerCase().includes(q)).slice(0,30);
      if(e.key==="ArrowDown"){e.preventDefault();selected=Math.min(selected+1,filtered.length-1);render(input.value);}
      if(e.key==="ArrowUp"){e.preventDefault();selected=Math.max(0,selected-1);render(input.value);}
      if(e.key==="Enter"){e.preventDefault();filtered[selected]?.node.click();close();}
      if(e.key==="Escape"){e.preventDefault();close();}
    });
    document.addEventListener("keydown",onKey,true);
    render();input.focus();
  }
  function onKey(e){
    if(e.key==="Escape"){close();return;}
    if((e.ctrlKey||e.metaKey)&&e.shiftKey&&e.key.toLowerCase()==="k"){
      e.preventDefault();e.stopPropagation();close();return;
    }
  }
  function start(){
    window.addEventListener("keydown",e=>{
      if((e.ctrlKey||e.metaKey)&&e.shiftKey&&e.key.toLowerCase()==="k"){
        e.preventDefault();open();
      }
    });
    window.addEventListener("discord-modular:settings",e=>{if(!e.detail?.enabled)close();});
  }
  window.addEventListener("discord-modular:ready",start,{once:true});
})();