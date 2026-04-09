const themes = [
  { accent: "#ff6b57", accent2: "#ffb84d" },
  { accent: "#0f9d8f", accent2: "#6ddccf" },
  { accent: "#2563eb", accent2: "#7dd3fc" }
];

const button = document.querySelector("#theme-toggle");
let activeTheme = 0;

button.addEventListener("click", () => {
  activeTheme = (activeTheme + 1) % themes.length;
  const theme = themes[activeTheme];

  document.documentElement.style.setProperty("--accent", theme.accent);
  document.documentElement.style.setProperty("--accent-2", theme.accent2);
  button.textContent = `Accent ${activeTheme + 1} Active`;
});
