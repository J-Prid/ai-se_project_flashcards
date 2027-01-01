const fetchedDecks = [];

/**
 * Finds a deck in the cached deck list by its unique identifier.
 *
 * @param {string} deckId - The unique identifier of the deck to find.
 * @returns {{_id: string, name: string, color: string, cards: Array<{question: string, answer: string}>}|undefined} The matching deck, or undefined if no deck is found.
 */
function getDeckByID(deckId) {
  return fetchedDecks.find((deck) => deck._id === deckId);
}

export { getDeckByID, fetchedDecks };
