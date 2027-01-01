import { getDeckByID, fetchedDecks } from "./decks.js";
import { hexToString, removeColorClasses } from "./colors.js";
import { renderCarouselView } from "./carousel.js";
import { renderDeckView } from "./deck-view.js";
import { disableSubmitBtn, showError } from "./new-deck-view.js";
import { getDecks, deleteDeck } from "./api.js";

const deckTemplate = document.querySelector("#deck-template");
const deckList = document.querySelector("#home .gallery__list");
const deckView = document.querySelector("#deck-view");
const sections = document.querySelectorAll(".page__main-content > *");
const newDeck = document.querySelector("#home .gallery__new-card-btn");
const deckCountElements = new Map();
const page = document.body;

/**
 * Displays the page section that matches the current URL hash.
 */
function updateVisibleSection() {
  const id = window.location.hash.slice(1) || "home";
  const [route, deckId] = id.split("/");
  let sectionToShow = document.getElementById(id);

  if (route === "deck" || route === "carousel") {
    const deck = getDeckByID(deckId);
    sectionToShow = document.getElementById("not-found");

    if (deck) {
      if (route === "deck") {
        renderDeckView(deck, updateDeckCount);
        sectionToShow = deckView;
      } else {
        renderCarouselView(deck);
        sectionToShow = document.getElementById("carousel");
      }
    }
  }
  if (route === "new-deck-view") {
    disableSubmitBtn();
  } else if (![...sections].includes(sectionToShow)) {
    sectionToShow = document.getElementById("not-found");
  }

  page.classList.toggle(
    "page_no-mobile-bar",
    sectionToShow === document.getElementById("carousel") ||
      sectionToShow === document.getElementById("not-found"),
  );

  sections.forEach((section) => {
    section.hidden = section !== sectionToShow;
  });
}

/**
 * Removes a deck from the locally cached deck list.
 *
 * @param {string} deckId - The ID of the deck to remove.
 */
function removeDeckByID(deckId) {
  const index = fetchedDecks.findIndex((deck) => deck._id === deckId);
  if (index !== -1) {
    fetchedDecks.splice(index, 1);
  }
}

/**
 * Updates the displayed card count for a deck.
 *
 * @param {{_id: string, cards: Array<*>}} deck - The deck whose card count should be updated.
 */
function updateDeckCount(deck) {
  const deckCount = deckCountElements.get(deck._id);
  if (deckCount) {
    deckCount.textContent = `${deck.cards.length} cards`;
  }
}

/**
 * Creates a deck card element from a deck record.
 *
 * @param {{_id: string, color: string, cards: Array<*>, name: string}} item - The deck data used to populate the card.
 * @returns {DocumentFragment} A cloned deck card template populated with the deck data.
 */
function createDeckEl(item) {
  const copy = deckTemplate.content.cloneNode(true);
  const deckTitle = copy.querySelector(".card__title");
  const deckEl = copy.querySelector(".card");
  const colorName = hexToString(item.color);
  const deckCount = copy.querySelector(".card__count");
  const deckLink = copy.querySelector(".card__link");
  deckLink.href = `#deck/${item._id}`;
  deckCount.textContent = `${item.cards.length} cards`;
  deckCountElements.set(item._id, deckCount);
  removeColorClasses(deckEl);
  if (colorName) {
    deckEl.classList.add(`card_color_${colorName}`);
  }
  deckTitle.textContent = item.name;

  const deleteBtn = copy.querySelector(".card__delete-btn");
  deleteBtn.addEventListener("click", function (event) {
    event.stopPropagation();
    deleteDeck(item._id)
      .then(() => {
        deckEl.remove();
        removeDeckByID(item._id);
      })
      .catch(() => {
        showError("Can't delete deck");
      });
  });

  return copy;
}

/**
 * Creates and prepends a deck card to the deck list.
 *
 * @param {{_id: string, color: string, cards: Array<*>, name: string}} item - The deck data used to create the card.
 */
function renderDeckEl(item) {
  const deckEl = createDeckEl(item);
  deckList.prepend(deckEl);
}

document.addEventListener("DOMContentLoaded", () => {
  getDecks()
    .then((decks) => {
      decks.forEach(renderDeckEl);
      fetchedDecks.push(...decks);
    })
    .catch(() => {
      showError("Can't fetch decks");
    })
    .finally(() => {
      updateVisibleSection();
    });
});

window.addEventListener("hashchange", updateVisibleSection);

newDeck.addEventListener("click", () => {
  window.location.hash = "new-deck-view";
});
