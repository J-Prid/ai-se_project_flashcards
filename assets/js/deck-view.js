import { hexToString } from "./colors.js";

const flashcardTemplate = document.querySelector("#flashcard-template");
const deckView = document.querySelector("#deck-view");
const deckViewTitle = deckView.querySelector(".gallery__title");
const flashcardList = document.querySelector("#deck-card-list");
const practiceButton = deckView.querySelector(".gallery__practice-btn");

/**
 * Renders a deck's flashcards and configures its practice navigation.
 *
 * @param {{_id: string, name: string, color: string, cards: Array<{question: string, answer: string}>}} deck - The deck to render.
 * @param {function(Object): void} onCardsChanged - Callback invoked with the deck when its cards change.
 */
function renderDeckView(deck, onCardsChanged) {
  deckViewTitle.textContent = deck.name;
  practiceButton.onclick = () => {
    window.location.hash = `carousel/${deck._id}`;
  };
  flashcardList.querySelectorAll(".card").forEach((cardEl) => cardEl.remove());
  deck.cards.forEach((item) => {
    flashcardList.append(createFlashcardEl(item, deck, onCardsChanged));
  });
}

/**
 * Creates a flashcard element with flip and delete controls.
 *
 * @param {{question: string, answer: string}} item - The flashcard data.
 * @param {{color: string, cards: Array<{question: string, answer: string}>}} deck - The deck containing the flashcard.
 * @param {function(Object): void} onCardsChanged - Callback invoked with the deck after a flashcard is deleted.
 * @returns {DocumentFragment} A cloned flashcard template populated with the flashcard data.
 */
function createFlashcardEl(item, deck, onCardsChanged) {
  const copy = flashcardTemplate.content.cloneNode(true);
  const cardEl = copy.querySelector(".card");
  const cardTitle = copy.querySelector(".card__title");
  const flipButton = copy.querySelector(".card__flip-btn");
  const deleteButton = copy.querySelector(".card__delete-btn");
  const colorName = hexToString(deck.color);

  cardTitle.textContent = item.question;
  if (colorName) {
    cardEl.classList.add(`card_color_${colorName}`);
  }

  flipButton.addEventListener("click", () => {
    const showingAnswer = flipButton.getAttribute("aria-pressed") !== "true";
    cardTitle.textContent = showingAnswer ? item.answer : item.question;
    cardEl.classList.toggle("card_color_white", showingAnswer);
    flipButton.setAttribute("aria-pressed", String(showingAnswer));
    flipButton.setAttribute(
      "aria-label",
      showingAnswer ? "Show question" : "Show answer",
    );
  });

  deleteButton.addEventListener("click", () => {
    const cardIndex = deck.cards.indexOf(item);
    if (cardIndex !== -1) {
      deck.cards.splice(cardIndex, 1);
      onCardsChanged(deck);
    }
    cardEl.remove();
  });

  return copy;
}

export { renderDeckView };
