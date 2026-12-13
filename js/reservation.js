const reservationForm = document.querySelector("#reservation-form");
const reservationMessage = document.querySelector("#reservation-message");

if (!(reservationForm instanceof HTMLFormElement) || !(reservationMessage instanceof HTMLElement)) {
    throw new Error("Reservation form elements are missing.");
}

reservationForm.addEventListener("submit", (event) => {
    event.preventDefault();
    reservationMessage.hidden = false;
    reservationMessage.focus();
});
