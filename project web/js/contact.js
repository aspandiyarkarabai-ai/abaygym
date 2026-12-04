// R4: Validate each field, prevent reload and clear a valid form.
const bookingForm = document.querySelector("#booking-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const dateInput = document.querySelector("#training-date");
const messageInput = document.querySelector("#message");
const formSuccess = document.querySelector("#form-success");

function showFieldError(field, message) {
    const error = document.querySelector("#" + field.id + "-error");
    error.textContent = message;
    error.classList.toggle("hidden", message === "");
    field.classList.toggle("invalid-field", message !== "");
    field.setAttribute("aria-invalid", String(message !== ""));
}

function validateForm() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const selectedDate = new Date(dateInput.value + "T00:00:00");
    const nameError = nameInput.value.trim() === "" ? "Please enter your name." : "";
    const emailError = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim()) ? "" : "Enter an email like name@mail.kz.";
    const dateError = !dateInput.value || selectedDate < today ? "Choose a date from today on." : "";
    const messageError = messageInput.value.trim() === "" ? "Please enter a message." : "";

    showFieldError(nameInput, nameError);
    showFieldError(emailInput, emailError);
    showFieldError(dateInput, dateError);
    showFieldError(messageInput, messageError);

    return !nameError && !emailError && !dateError && !messageError;
}

bookingForm.addEventListener("submit", event => {
    event.preventDefault();
    formSuccess.classList.add("hidden");
    if (validateForm()) {
        bookingForm.reset();
        updateCharacterCounter();
        formSuccess.textContent = "Thank you! Your form is complete. No message was sent (demo).";
        formSuccess.classList.remove("hidden");
    }
});

// Extra: Count message characters and warn close to the limit.
const messageCounter = document.querySelector("#message-counter");

function updateCharacterCounter() {
    const count = messageInput.value.length;
    messageCounter.textContent = count + " / 300" + (count >= 270 ? " — approaching the limit" : "");
    messageCounter.classList.toggle("counter-warning", count >= 270);
}

messageInput.addEventListener("input", updateCharacterCounter);
updateCharacterCounter();
