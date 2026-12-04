const topButton = document.querySelector("#scroll-top");
const resumeButton = document.querySelector("#resume-reading");
const header = document.querySelector("header");
const sections = Array.from(document.querySelectorAll("main section, footer"));
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let bookmark = null;
function scrollToPosition(top) {
    window.scrollTo({ top, behavior: reducedMotion.matches ? "instant" : "smooth" });
}

// показываем кнопку после 400 пикселей и заполняем кольцо по мере прокрутки
function updateButtons() {
    const height = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(100, Math.max(0, Math.round(100 * window.scrollY / height)));
    topButton.style.setProperty("--scroll-progress", progress + "%");
    topButton.classList.toggle("hidden", window.scrollY < 400);
    resumeButton.classList.toggle("hidden", !bookmark || window.scrollY > 1);
}

// запоминаем раздел и положение под шапкой перед подъёмом
topButton.addEventListener("click", () => {
    const section = sections.findLast(item => item.getBoundingClientRect().top <= header.offsetHeight) ?? sections[0];
    bookmark = { section, offset: header.offsetHeight - section.getBoundingClientRect().top };
    document.querySelector("#visit-title").focus({ preventScroll: true });
    scrollToPosition(0);
});
// возвращаем прокрутку и фокус к сохранённому месту
resumeButton.addEventListener("click", () => {
    if (!bookmark) return;
    const { section, offset } = bookmark;
    bookmark = null;
    section.tabIndex = -1;
    section.focus({ preventScroll: true });
    const sectionTop = window.scrollY + section.getBoundingClientRect().top;
    scrollToPosition(sectionTop + Math.min(offset, section.offsetHeight) - header.offsetHeight);
    updateButtons();
});
window.addEventListener("scroll", updateButtons, { passive: true });
window.addEventListener("resize", updateButtons);
window.addEventListener("pageshow", updateButtons);
