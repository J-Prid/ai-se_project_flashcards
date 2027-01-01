import { addDeck } from "./api.js";
import { fetchedDecks } from "./decks.js";

const HEX_DIGITS = /^[0-9a-fA-F]{6}$/;

/**
 * Normalizes a six-digit hexadecimal color value to lowercase with a leading "#".
 * Returns "#64d583" when the value is missing or invalid.
 *
 * @param {string|undefined} color - The hexadecimal color value, with or without a leading "#".
 * @returns {string} The normalized color value or the fallback color.
 */
function normalizeColor(color) {
  if (!color) return "#64d583";
  const hex = color.startsWith("#") ? color.slice(1) : color;
  if (!HEX_DIGITS.test(hex)) return "#64d583";
  return "#" + hex.toLowerCase();
}

const newDeckForm = document.querySelector("#new-deck-form");
const submitBtn = document.querySelector(".new-deck-view__submit-btn");
const textArea = document.querySelector("textarea");
const errorModal = document.querySelector("#error-modal");
const closeBtn = document.querySelector(".modal__close");
const errorMessage = document.querySelector(".modal__error");

/**
 * Displays the error modal.
 *
 * @param {HTMLElement} errorModal - The modal element to display.
 */
function openModal(errorModal) {
  errorModal.classList.add("modal_visible");
}

/**
 * Hides the error modal.
 *
 * @param {HTMLElement} errorModal - The modal element to hide.
 */
function closeModal(errorModal) {
  errorModal.classList.remove("modal_visible");
}

closeBtn.addEventListener("click", () => {
  closeModal(errorModal);
});

/**
 * Displays an error message in the error modal.
 *
 * @param {string} message - The error message to display.
 */
function showError(message) {
  errorMessage.textContent = message;
  openModal(errorModal);
}

/**
 * Checks whether a deck name is a string between 2 and 80 characters long.
 *
 * @param {*} name - The value to validate as a deck name.
 * @returns {string|null} The name if valid, or null if it is invalid.
 */
function validateName(name) {
  if (typeof name != "string" || name.length < 2 || name.length > 80) {
    return null;
  }
  return name;
}

/**
 * Parses a JSON string, returning null if parsing fails.
 *
 * @param {string} jsonString - The JSON text to parse.
 * @returns {*|null} The parsed value, or null if the text is invalid JSON.
 */
function parseJSON(jsonString) {
  try {
    return JSON.parse(jsonString);
  } catch (error) {
    return null;
  }
}

/**
 * Enables the new-deck submit button.
 */
function disableSubmitBtn() {
  submitBtn.disabled = false;
}

newDeckForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const formData = new FormData(e.target);
  const values = Object.fromEntries(formData);
  const jsonData = parseJSON(textArea.value);
  const color = normalizeColor(values.color);

  if (jsonData === null) {
    showError("JSON parsing failed");
    return;
  }

  if (validateName(jsonData.name) === null) {
    showError("name invalid");
    return;
  }

  if (!Array.isArray(jsonData.cards)) {
    showError("cards are invalid");
    return;
  }

  if (typeof jsonData.color === "string") {
    if (jsonData.color.toLowerCase() != color) {
      showError(
        "Invalid card color use one of: #64D583, #91A8F9, #EE92D7, #AA8EF0, #EE955E, #F5D770",
      );
      return;
    }
  }

  addDeck({
    name: jsonData.name,
    cards: jsonData.cards,
    color,
  })
    .then((newDeck) => {
      console.log(newDeck);

      fetchedDecks.push(newDeck);

      window.location.hash = "deck/" + newDeck._id;
    })
    .catch(showError);
});

export { disableSubmitBtn, showError };
