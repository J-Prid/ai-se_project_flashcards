const baseUrl = "https://se-flashcards-api.en.tripleten-services.com/v1";

const headers = {
  "Content-Type": "application/json",
  Authorization: "01a2c04e-3aa2-7459-95c6-ba3214c2cf9a",
};

/**
 * Retrieves all decks from the API.
 *
 * @returns {Promise<Array<*>>} A promise that resolves to the deck list.
 */
function getDecks() {
  return fetch(`${baseUrl}/decks`, { headers }).then(processResponse);
}

/**
 * Parses a successful API response or rejects with its HTTP status.
 *
 * @param {Response} res - The fetch response to process.
 * @returns {Promise<*>} A promise that resolves to the parsed response body.
 */
function processResponse(res) {
  if (res.ok) {
    return res.json();
  }
  return Promise.reject(`Error: ${res.status}`);
}

/**
 * Deletes a deck from the API.
 *
 * @param {string} deckId - The ID of the deck to delete.
 * @returns {Promise<*>} A promise that resolves to the parsed API response.
 */
function deleteDeck(deckId) {
  return fetch(`${baseUrl}/decks/${deckId}`, {
    method: "DELETE",
    headers: headers,
  }).then((res) => {
    if (res.ok) {
      return res.json();
    }
    return Promise.reject(`Error: ${res.status}`);
  });
}

/**
 * Creates a deck through the API.
 *
 * @param {{name: string, color: string, cards: Array<*>}} deckData - The name, color, and cards for the new deck.
 * @returns {Promise<{_id: string, name: string, color: string, cards: Array<*>}>} A promise that resolves to the created deck.
 */
function addDeck({ name, color, cards }) {
  return fetch(`${baseUrl}/decks`, {
    headers,
    method: "POST",
    body: JSON.stringify({ name, color, cards }),
  }).then(processResponse);
}

export { getDecks, deleteDeck, addDeck };
