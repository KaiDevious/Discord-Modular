const defaults = { enabled: true, dockEnabled: true };
const enabled = document.getElementById("enabled");
const dockEnabled = document.getElementById("dockEnabled");

chrome.storage.local.get("discordModularSettings").then(({ discordModularSettings }) => {
  const settings = { ...defaults, ...(discordModularSettings || {}) };
  enabled.checked = settings.enabled;
  dockEnabled.checked = settings.dockEnabled;
});

async function save(patch) {
  const { discordModularSettings } = await chrome.storage.local.get("discordModularSettings");
  await chrome.storage.local.set({
    discordModularSettings: { ...defaults, ...(discordModularSettings || {}), ...patch }
  });
}

enabled.addEventListener("change", () => save({ enabled: enabled.checked }));
dockEnabled.addEventListener("change", () => save({ dockEnabled: dockEnabled.checked }));
document.getElementById("openDiscord").addEventListener("click", () => {
  chrome.tabs.create({ url: "https://discord.com/app" });
});