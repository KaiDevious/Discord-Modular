const defaults = { enabled: true, dockEnabled: true, accent: "#a78bfa", background: "violet", density: "comfortable" };
const controls = {
  enabled: document.getElementById("enabled"),
  dockEnabled: document.getElementById("dockEnabled"),
  accent: document.getElementById("accent"),
  background: document.getElementById("background"),
  density: document.getElementById("density")
};
const saved = document.getElementById("saved");

chrome.storage.local.get("discordModularSettings").then(({ discordModularSettings }) => {
  const settings = { ...defaults, ...(discordModularSettings || {}) };
  for (const [key, control] of Object.entries(controls)) {
    if (control.type === "checkbox") control.checked = Boolean(settings[key]);
    else control.value = settings[key];
  }
}).catch(() => { saved.textContent = "Could not load saved settings."; });

async function save(patch) {
  const { discordModularSettings } = await chrome.storage.local.get("discordModularSettings");
  await chrome.storage.local.set({
    discordModularSettings: { ...defaults, ...(discordModularSettings || {}), ...patch }
  });
  saved.textContent = "Saved locally";
}
for (const [key, control] of Object.entries(controls)) {
  control.addEventListener("change", () => {
    const value = control.type === "checkbox" ? control.checked : control.value;
    save({ [key]: value }).catch(() => { saved.textContent = "Save failed"; });
  });
  if (control.type === "color") control.addEventListener("input", () => {
    save({ [key]: control.value }).catch(() => { saved.textContent = "Save failed"; });
  });
}
document.getElementById("openDiscord").addEventListener("click", () => {
  chrome.tabs.create({ url: "https://discord.com/app" });
});