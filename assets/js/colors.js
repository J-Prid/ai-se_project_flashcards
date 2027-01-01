const colorMap = {
  green: "#64d583",
  blue: "#91a8f9",
  orange: "#ee955e",
  pink: "#ee92d7",
  purple: "#aa8ef0",
  yellow: "#f5d770",
  default: "#64d583",
};

/**
 * Returns the hexadecimal value associated with a color name, or the default
 * hexadecimal value when the name is not recognized.
 *
 * @param {string} colorName - The name of the color to look up.
 * @returns {string} The matching hexadecimal color value or the default value.
 */
function stringToHex(colorName) {
  const color = colorMap[colorName];

  return color || colorMap.default;
}

/**
 * Finds the color name associated with a hexadecimal value.
 *
 * @param {string} hexValue - The hexadecimal color value to look up.
 * @returns {string|null} The matching color name, or null if no match exists.
 */
function hexToString(hexValue) {
  const colorString = Object.keys(colorMap).find((key) => {
    return colorMap[key] === hexValue;
  });

  return colorString || null;
}

/**
 * Removes all BEM color modifier classes from an HTML element.
 *
 * @param {HTMLElement} element - The element whose color modifier classes should be removed.
 */
function removeColorClasses(element) {
  [...element.classList].forEach((cls) => {
    if (cls.includes("_color_")) {
      element.classList.remove(cls);
    }
  });
}

/**
 * Formats a deck name and card position as a carousel title.
 *
 * @param {{name: string, cards: Array<*>}} deck - The deck being displayed.
 * @param {number} currentIndex - The zero-based index of the currently displayed card.
 * @returns {string} The formatted carousel title.
 */
function getCarouselTitleString(deck, currentIndex) {
  return `${deck.name} / ${currentIndex + 1} /  ${deck.cards.length}`;
}

export { stringToHex, hexToString, removeColorClasses, getCarouselTitleString };
