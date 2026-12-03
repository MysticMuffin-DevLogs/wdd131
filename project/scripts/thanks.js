const params = new URLSearchParams(window.location.search);
const firstName = params.get("firstName");
const format = params.get("format");

const SIGNUPS_KEY = "fb-signups";

const message = document.querySelector("#thanks-message");
const countDisplay = document.querySelector("#signup-count");

function showMessage() {
  if (firstName && format) {
    message.textContent = `Thanks, ${firstName}! You're signed up for the free monthly budget template in ${format} format.`;
  } else {
    message.textContent = `Thanks for your interest! Visit the Tips page to request your free monthly budget template.`;
  }
}

function updateSignupCount() {
  let count = Number(localStorage.getItem(SIGNUPS_KEY)) || 0;

  if (firstName) {
    count += 1;
    localStorage.setItem(SIGNUPS_KEY, `${count}`);
  }

  countDisplay.textContent = `Templates requested from this browser: ${count}`;
}

showMessage();
updateSignupCount();
