// берём галочки и кнопку сброса из блока с вещами
const bag = document.querySelector("#gym-bag");
const items = [...bag.querySelectorAll("input")];
const reset = bag.querySelector("button");
const key = "pulse-gym-bag";
// если уже что-то отмечали, возвращаем галочки после перезагрузки
try {
    const saved = (localStorage.getItem(key) || "").split(",");
    items.forEach(item => item.checked = saved.includes(item.value));
} catch { /* если браузер не даёт читать данные, начинаем с пустого списка */ }

function updateBag() {
    // считаем, сколько вещей уже собрали, и переводим в проценты
    const packed = items.filter(item => item.checked).map(item => item.value);
    const percent = Math.round(100 * packed.length / items.length);
    bag.querySelector("output").textContent = percent === 100 ? "All packed!" : `${packed.length} of ${items.length} packed`;
    const ring = bag.querySelector("#bag-progress");
    ring.textContent = percent + "%";
    // передаём процент в стили, чтобы закрасить нужную часть круга
    bag.style.setProperty("--packed", percent + "%");
    reset.disabled = !packed.length;
    // сохраняем через запятую только то, что отметили
    try { localStorage.setItem(key, packed.join(",")); } catch {}
}
bag.addEventListener("change", updateBag);
reset.addEventListener("click", () => {
    // снимаем все галочки и сразу обновляем счётчик
    items.forEach(item => item.checked = false);
    updateBag();
    items[0].focus({ preventScroll: true });
});
updateBag();

// тут кнопки наверх и обратно
const topButton = document.querySelector("#scroll-top");
const resume = document.querySelector("#resume-reading");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const header = document.querySelector("header");
const sections = [...document.querySelectorAll("main section, footer")];
let bookmark;

function updateButtons() {
    // вычитаем высоту экрана, чтобы в самом низу кольцо заполнилось на 100%
    const height = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    topButton.style.setProperty("--scroll-progress", Math.min(100, 100 * scrollY / height) + "%");
    topButton.hidden = scrollY < 400;
    // кнопку обратно показываем только наверху, если есть куда вернуться
    resume.hidden = !bookmark || scrollY > 1;
}
function jump(top, target) {
    // фокус ставим отдельно, чтобы браузер сам не дёргал страницу
    target.focus({ preventScroll: true });
    window.scrollTo({ top, behavior: reducedMotion.matches ? "instant" : "smooth" });
}
topButton.onclick = () => {
    // перед прыжком наверх запоминаем раздел и сколько в нём уже пролистали
    const section = sections.findLast(el => el.getBoundingClientRect().top <= header.offsetHeight) || sections[0];
    bookmark = { section, offset: header.offsetHeight - section.getBoundingClientRect().top };
    jump(0, document.querySelector("#visit-title"));
};
resume.onclick = () => {
    const { section, offset } = bookmark;
    // заново ищем начало раздела на случай, если поменялся размер окна
    const top = scrollY + section.getBoundingClientRect().top - header.offsetHeight;
    section.tabIndex = -1;
    jump(top + Math.min(offset, section.offsetHeight), section);
    bookmark = null;
    updateButtons();
};
window.addEventListener("scroll", updateButtons, { passive: true });
window.addEventListener("resize", updateButtons);
window.addEventListener("pageshow", updateButtons);
