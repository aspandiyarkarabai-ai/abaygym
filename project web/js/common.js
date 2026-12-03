// R1: Open and close the mobile navigation on every page.
const burger = document.querySelector("#nav-toggle");
const menu = document.querySelector("#site-nav");

function setMenuOpen(isOpen) {
    menu.classList.toggle("hidden", !isOpen);
    menu.classList.toggle("flex", isOpen);
    burger.setAttribute("aria-expanded", String(isOpen));
}

burger.addEventListener("click", () => {
    setMenuOpen(burger.getAttribute("aria-expanded") === "false");
});

menu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && burger.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        burger.focus();
    }
});

// R2: Apply the selected theme and remember it across pages.
const themeButton = document.querySelector("#theme-toggle");

function applyTheme(theme) {
    const isLight = theme === "light";
    document.body.classList.toggle("light-theme", isLight);
    themeButton.textContent = isLight ? "Dark" : "Light";
    themeButton.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
    themeButton.setAttribute("aria-pressed", String(isLight));
}

applyTheme(localStorage.getItem("pulse-theme") || "dark");

themeButton.addEventListener("click", () => {
    const theme = document.body.classList.contains("light-theme") ? "dark" : "light";
    applyTheme(theme);
    localStorage.setItem("pulse-theme", theme);
});

