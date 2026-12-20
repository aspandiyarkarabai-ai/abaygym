
const photos = [
    { src: "images/site/about-interior.jpg", alt: "Inside PULSE Gym" },
    { src: "images/peso-libre.jpg", alt: "Free weights zone with dumbbells and benches" }
];
const slideImg = document.querySelector("#slide-img");
const slideCounter = document.querySelector("#slide-counter");
let current = 0;

function showSlide(step) {
    current = (current + step + photos.length) % photos.length;
    slideImg.src = photos[current].src;
    slideImg.alt = photos[current].alt;
    slideCounter.textContent = (current + 1) + " / " + photos.length;
}

document.querySelector("#slide-prev").addEventListener("click", () => showSlide(-1));
document.querySelector("#slide-next").addEventListener("click", () => showSlide(1));

document.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") showSlide(-1);
    if (event.key === "ArrowRight") showSlide(1);
});