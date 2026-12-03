// Extra: Show a return-to-top button after scrolling down.
const scrollTopButton = document.querySelector("#scroll-top");

function updateScrollButton() {
    scrollTopButton.classList.toggle("hidden", window.scrollY < 400);
}

window.addEventListener("scroll", updateScrollButton);
scrollTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});
updateScrollButton();
