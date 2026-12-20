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
    const nameError = nameInput.value.trim() === "" || nameInput.value.trim().length > 100 ? "Please enter your name." : "";
    const emailError = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim()) ? "" : "Enter an email like name@mail.kz.";
    const dateError = !dateInput.value || selectedDate < today ? "Choose a date from today on." : "";
    const messageError = messageInput.value.trim() === "" || messageInput.value.trim().length > 300 ? "Please enter a message." : "";

    showFieldError(nameInput, nameError);
    showFieldError(emailInput, emailError);
    showFieldError(dateInput, dateError);
    showFieldError(messageInput, messageError);

    return !nameError && !emailError && !dateError && !messageError;
}

const formError = document.querySelector("#form-error");
const submitButton = bookingForm.querySelector('button[type="submit"]');

bookingForm.addEventListener("submit", async event => {
    event.preventDefault();
    formSuccess.classList.add("hidden");
    formError.classList.add("hidden");
    if (!validateForm()) return;
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";
    try {
        const response = await fetch("/api/requests", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: nameInput.value.trim(),
                email: emailInput.value.trim(),
                preferred_date: dateInput.value,
                message: messageInput.value.trim()
            })
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Could not save your request.");
        bookingForm.reset();
        updateCharacterCounter();
        formSuccess.textContent = data.message;
        formSuccess.classList.remove("hidden");
    } catch (error) {
        formError.textContent = error instanceof TypeError ? "Server unavailable. Please try again." : error.message;
        formError.classList.remove("hidden");
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Send Message";
    }
});

const messageCounter = document.querySelector("#message-counter");

function updateCharacterCounter() {
    const count = messageInput.value.length;
    messageCounter.textContent = count + " / 300" + (count >= 270 ? " — approaching the limit" : "");
    messageCounter.classList.toggle("counter-warning", count >= 270);
}

messageInput.addEventListener("input", updateCharacterCounter);
updateCharacterCounter();
