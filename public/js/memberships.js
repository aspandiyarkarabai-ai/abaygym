const trainingCards = document.querySelector("#training-cards");
const programStatus = document.querySelector("#program-status");
const programSearch = document.querySelector("#program-search");
const programCategory = document.querySelector("#program-category");
let programs = [];
let programsLoaded = false;

function createProgramCard(program) {
    const card = document.createElement("article");
    card.className = "w-full min-w-0 bg-[#1D2023] rounded-xl overflow-hidden";

    const image = document.createElement("img");
    image.src = program.image;
    image.alt = program.alt;
    image.className = "w-full h-52 object-cover";

    const content = document.createElement("div");
    content.className = "p-6";

    const title = document.createElement("h3");
    title.className = "text-white text-xl font-bold mb-3";
    title.textContent = program.name;

    const description = document.createElement("p");
    description.className = "text-[#A1A1AA] text-sm leading-relaxed mb-5";
    description.textContent = program.description;

    const details = document.createElement("p");
    details.className = "text-[#D7FF45] text-sm font-semibold";
    details.textContent = program.details;

    content.append(title, description, details);
    card.append(image, content);
    return card;
}

function renderCards(list) {
    trainingCards.replaceChildren();
    list.forEach(program => {
        trainingCards.append(createProgramCard(program));
    });
    programStatus.textContent = list.length === 0 ? "No training programs found." : list.length + " programs found.";
}



programSearch.addEventListener("input", filterPrograms);  
programCategory.addEventListener("change", filterPrograms);
loadPrograms();

// Extra: Calculate membership cost whenever the plan or duration changes.
const plan = document.querySelector("#plan");
const months = document.querySelector("#months");
const monthsValue = document.querySelector("#months-value");
const totalPrice = document.querySelector("#total-price");

function calculatePrice() {
    const price = Number(plan.value);
    const duration = Number(months.value);
    monthsValue.textContent = duration;
    totalPrice.textContent = (price * duration).toLocaleString("en-US") + " ₸";
}

plan.addEventListener("input", calculatePrice);
months.addEventListener("input", calculatePrice);
calculatePrice();

