// The initial theme is set by the inline script in <head> (saved choice, else system).
function syncThemeColor(theme) {
    // browser bar / Android task switcher colour follows the in-app theme
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => {
        m.setAttribute("content", theme === "light" ? "#fafafa" : "#0a0a0a");
    });
}
syncThemeColor(document.documentElement.getAttribute("data-theme"));

function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    syncThemeColor(theme);
    try {
        (window.SudokuStorage || localStorage).setItem("theme", theme);
    } catch (e) {}
}

function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(current === "dark" ? "light" : "dark");
}

document.getElementById("theme-toggle").addEventListener("click", toggleTheme);
