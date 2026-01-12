// js/services/gemstone.js

/**
 * Business rule engine for gemstone recommendation
 * @param {Object} params
 * @returns {string}
 */
export function getGemstone({ system, zodiac, number, intention }) {

  const zodiacMap = {
    Aries: "Red Coral",
    Taurus: "Diamond",
    Gemini: "Emerald",
    Cancer: "Pearl",
    Leo: "Ruby",
    Virgo: "Emerald",
    Libra: "Diamond",
    Scorpio: "Red Coral",
    Sagittarius: "Yellow Sapphire",
    Capricorn: "Blue Sapphire",
    Aquarius: "Amethyst",
    Pisces: "Yellow Sapphire"
  };

  const numerologyMap = [
    "Ruby",
    "Pearl",
    "Yellow Sapphire",
    "Emerald",
    "Diamond",
    "Blue Sapphire",
    "Cat’s Eye",
    "Red Coral",
    "Amethyst"
  ];

  if (system === "Numerology") return numerologyMap[number - 1];
  if (intention === "Peace") return "Pearl";
  if (intention === "Protection") return "Cat’s Eye";
  if (intention === "Prosperity") return "Yellow Sapphire";

  return zodiacMap[zodiac];
  const gemstoneExplanation =
  GEMSTONE_EXPLANATIONS[gemstone] ||
  "This gemstone is traditionally recommended to balance planetary influences.";

}
