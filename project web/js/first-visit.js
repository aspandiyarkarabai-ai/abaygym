const topButton = document.querySelector("#scroll-top");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
function scrollToPosition(top) {
    window.scrollTo({ top, behavior: reducedMotion.matches ? "instant" : "smooth" });
}

// показываем кнопку после 400 пикселей и заполняем кольцо по мере прокрутки
function updateButtons() {
    const height = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(100, Math.max(0, Math.round(100 * window.scrollY / height)));
    topButton.style.setProperty("--scroll-progress", progress + "%");
    topButton.classList.toggle("hidden", window.scrollY < 400);
}

// возвращаем фокус к заголовку страницы
topButton.addEventListener("click", () => {
    document.querySelector("#visit-title").focus({ preventScroll: true });
    scrollToPosition(0);
});
window.addEventListener("scroll", updateButtons, { passive: true });
window.addEventListener("resize", updateButtons);
window.addEventListener("pageshow", updateButtons);
