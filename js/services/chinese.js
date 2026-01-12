// js/services/chinese.js

/**
 * Returns Chinese Zodiac animal based on birth year
 * @param {number} year
 * @returns {string}
 */
export function getChineseZodiac(year) {
  const animals = [
    "Rat",
    "Ox",
    "Tiger",
    "Rabbit",
    "Dragon",
    "Snake",
    "Horse",
    "Goat",
    "Monkey",
    "Rooster",
    "Dog",
    "Pig"
  ];

  return animals[(year - 4) % 12];
}
