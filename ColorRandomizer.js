// =============================================================
// Helper Functions
// =============================================================

function randomColor() {
    return "#" + Math.floor(Math.random() * 16777215)
        .toString(16)
        .padStart(6, "0");
}

function getReadableTextColor(hex) {
    hex = hex.replace("#", "");
    const r = parseInt(hex.substr(0,2), 16);
    const g = parseInt(hex.substr(2,2), 16);
    const b = parseInt(hex.substr(4,2), 16);

    const brightness = (r*299 + g*587 + b*114) / 1000;
    return brightness > 140 ? "#000" : "#fff";
}

function lighten(hex, amount = 0.7) {
    hex = hex.replace("#", "");
    let r = parseInt(hex.substr(0, 2), 16);
    let g = parseInt(hex.substr(2, 2), 16);
    let b = parseInt(hex.substr(4, 2), 16);

    r = Math.min(255, r + 255 * amount);
    g = Math.min(255, g + 255 * amount);
    b = Math.min(255, b + 255 * amount);

    return "#" +
        Math.round(r).toString(16).padStart(2,"0") +
        Math.round(g).toString(16).padStart(2,"0") +
        Math.round(b).toString(16).padStart(2,"0");
}

function updateTextColors() {
    const styles = getComputedStyle(document.documentElement);

    const primary = styles.getPropertyValue("--color-primary").trim();
    const secondary = styles.getPropertyValue("--color-secondary").trim();
    const accent = styles.getPropertyValue("--color-accent").trim();

    document.documentElement.style.setProperty("--text-primary", getReadableTextColor(primary));
    document.documentElement.style.setProperty("--text-secondary", getReadableTextColor(secondary));
    document.documentElement.style.setProperty("--text-accent", getReadableTextColor(accent));
}

function saveSettings() {
    const s = {
        theme: document.body.classList.contains("dark") ? "dark" : "light",
        primary: getComputedStyle(document.documentElement).getPropertyValue("--color-primary").trim(),
        secondary: getComputedStyle(document.documentElement).getPropertyValue("--color-secondary").trim(),
        accent: getComputedStyle(document.documentElement).getPropertyValue("--color-accent").trim()
    };
    localStorage.setItem("colorSettings", JSON.stringify(s));
}

function loadSettings() {
    const data = localStorage.getItem("colorSettings");
    if (!data) return;

    const s = JSON.parse(data);

    if (s.theme === "dark") document.body.classList.add("dark");

    document.documentElement.style.setProperty("--color-primary", s.primary);
    document.documentElement.style.setProperty("--color-secondary", s.secondary);
    document.documentElement.style.setProperty("--color-accent", s.accent);

    updateTextColors();
}

function updateThemeIcon() {
    const icon = document.getElementById("themeIcon");
    icon.className = document.body.classList.contains("dark") ? "bx bx-sun" : "bx bx-moon";
}


// =============================================================
// Randomizers
// =============================================================

function randomizePrimary() {
    const c = randomColor();
    document.documentElement.style.setProperty("--color-primary", c);
    updateTextColors();
    saveSettings();
}

function randomizeSecondary() {
    const base = randomColor();
    const c = lighten(base, 0.40);
    document.documentElement.style.setProperty("--color-secondary", c);
    updateTextColors();
    saveSettings();
}

function randomizeAccent() {
    const base = randomColor();
    const c = lighten(base, 0.25);
    document.documentElement.style.setProperty("--color-accent", c);
    updateTextColors();
    saveSettings();
}

function randomizeAll() {
    randomizePrimary();
    randomizeSecondary();
    randomizeAccent();
}


// =============================================================
// Copy Color Function
// =============================================================

function handleCopyColor(type) {
    const hex = getComputedStyle(document.documentElement)
        .getPropertyValue(`--color-${type}`)
        .trim();

    navigator.clipboard.writeText(hex).catch(() => {});
    showCopyToast(`${hex} copied`);
}


// =============================================================
// Toast Message
// =============================================================

function showCopyToast(message) {
    const toast = document.getElementById("copy-toast");
    toast.textContent = message;

    toast.classList.add("show");
    clearTimeout(window._toastTimer);

    window._toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 1800);
}


// =============================================================
// Toolbar Bounce
// =============================================================

document.querySelector(".primary-cta").addEventListener("click", () => {
    const bar = document.querySelector(".toolbar");
    bar.classList.remove("bounce");
    void bar.offsetWidth; // restart animation
    bar.classList.add("bounce");
});


// =============================================================
// Event Listeners
// =============================================================

// RANDOMIZE ALL
document.getElementById("randomAll").onclick = randomizeAll;

// COPY COLOR buttons
document.getElementById("randomPrimary").onclick   = () => handleCopyColor("primary");
document.getElementById("randomSecondary").onclick = () => handleCopyColor("secondary");
document.getElementById("randomAccent").onclick    = () => handleCopyColor("accent");

// THEME TOGGLE
document.getElementById("toggleTheme").onclick = () => {
    document.body.classList.toggle("dark");
    updateThemeIcon();
    saveSettings();
};

// Spacebar randomize all
document.addEventListener("keydown", e => {
    if (e.code === "Space") {
        e.preventDefault();
        randomizeAll();
    }
});


// =============================================================
// Init
// =============================================================
loadSettings();
updateThemeIcon();
updateTextColors();
