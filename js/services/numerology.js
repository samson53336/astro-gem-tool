// js/services/numerology.js

/**
 * Calculates numerology name number (1–9)
 * @param {string} name
 * @returns {number}
 */
export function getNameNumber(name) {
  let sum = 0;

  for (const char of name.toUpperCase()) {
    if (char >= "A" && char <= "Z") {
      sum += char.charCodeAt(0) - 64;
    }
  }

  return (sum % 9) || 9;
}
