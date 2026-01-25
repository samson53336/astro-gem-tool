/* =====================================================
   Private Astro Gem Tool – app.js
   Safe, clean, single-file logic
   ===================================================== */

import { getVedicAstrology } from "./services/vedicAstrology.js";

(() => {
  "use strict";

  /* =========================
     BRAND
     ========================= */
  const BRAND_WATERMARK =
    "Zoya Gems & Jewells  ✦ Trusted Astrology & Gemstones Ph 91 7619575214";

  /* =========================
     DOM Helpers
     ========================= */
  const $ = id => document.getElementById(id);

  const nameInput = () => $("name");
  const dobInput = () => $("dob");
  const systemInput = () => $("system");
  const intentionInput = () => $("intention");
  const astroModeInput = () => $("astroMode");
  const resultBox = () => $("result");
  const actionsBox = () => $("actions");

  let lastResult = "";

  // Declare zodiac in the outer scope
  let zodiac;

  /* =========================
     Date Helpers (UNCHANGED)
     ========================= */
  function parseDDMMYYYY(value) {
    const [dd, mm, yyyy] = value.split("/").map(Number);
    if (!dd || !mm || !yyyy) return null;

    const date = new Date(yyyy, mm - 1, dd);
    return isNaN(date.getTime()) ? null : date;
  }

  function enableDOBAutoFormat(input) {
    if (!input) return;

    input.addEventListener("input", () => {
      let value = input.value.replace(/\D/g, "");
      if (value.length > 8) value = value.slice(0, 8);

      let formatted = "";
      if (value.length >= 1) formatted += value.slice(0, 2);
      if (value.length >= 3) formatted += "/" + value.slice(2, 4);
      if (value.length >= 5) formatted += "/" + value.slice(4, 8);

      input.value = formatted;
    });

    input.addEventListener("keydown", e => {
      const allowed = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab"];
      if (allowed.includes(e.key)) return;
      if (!/^\d$/.test(e.key)) e.preventDefault();
    });
  }

  /* =========================
     Astrology Logic (UNCHANGED)
     ========================= */
  function getZodiac(dob) {
    const m = dob.getMonth() + 1;
    const d = dob.getDate();

    if ((m === 3 && d >= 21) || (m === 4 && d <= 19)) return "Aries";
    if ((m === 4 && d >= 20) || (m === 5 && d <= 20)) return "Taurus";
    if ((m === 5 && d >= 21) || (m === 6 && d <= 20)) return "Gemini";
    if ((m === 6 && d >= 21) || (m === 7 && d <= 22)) return "Cancer";
    if ((m === 7 && d >= 23) || (m === 8 && d <= 22)) return "Leo";
    if ((m === 8 && d >= 23) || (m === 9 && d <= 22)) return "Virgo";
    if ((m === 9 && d >= 23) || (m === 10 && d <= 22)) return "Libra";
    if ((m === 10 && d >= 23) || (m === 11 && d <= 21)) return "Scorpio";
    if ((m === 11 && d >= 22) || (m === 12 && d <= 21)) return "Sagittarius";
    if ((m === 12 && d >= 22) || (m === 1 && d <= 19)) return "Capricorn";
    if ((m === 1 && d >= 20) || (m === 2 && d <= 18)) return "Aquarius";
    return "Pisces";
  }

  function getElement(zodiac) {
    if (["Aries", "Leo", "Sagittarius"].includes(zodiac)) return "Fire";
    if (["Taurus", "Virgo", "Capricorn"].includes(zodiac)) return "Earth";
    if (["Gemini", "Libra", "Aquarius"].includes(zodiac)) return "Air";
    return "Water";
  }

  function getNameNumber(name) {
    let sum = 0;
    for (const c of name.toUpperCase()) {
      if (c >= "A" && c <= "Z") sum += c.charCodeAt(0) - 64;
    }
    return (sum % 9) || 9;
  }

  function getChineseZodiac(year) {
    const animals = [
      "Rat","Ox","Tiger","Rabbit","Dragon","Snake",
      "Horse","Goat","Monkey","Rooster","Dog","Pig"
    ];
    const index = ((year - 4) % 12 + 12) % 12;
    return animals[index];
  }

  function getGemstone({ system, zodiac, number, intention }) {
    const zodiacMap = {
      Aries:"Red Coral", Taurus:"Diamond", Gemini:"Emerald",
      Cancer:"Pearl", Leo:"Ruby", Virgo:"Emerald",
      Libra:"Diamond", Scorpio:"Red Coral",
      Sagittarius:"Yellow Sapphire", Capricorn:"Blue Sapphire",
      Aquarius:"Amethyst", Pisces:"Yellow Sapphire"
    };

    const numerologyMap = [
      "Ruby","Pearl","Yellow Sapphire","Emerald",
      "Diamond","Blue Sapphire","Cat’s Eye",
      "Red Coral","Amethyst"
    ];

    if (system === "Numerology") return numerologyMap[number - 1];
    if (intention === "Peace") return "Pearl";
    if (intention === "Protection") return "Cat’s Eye";
    if (intention === "Prosperity") return "Yellow Sapphire";

    return zodiacMap[zodiac];
  }

  /* =========================
     Gemstone Explanations
     ========================= */
  const GEMSTONE_EXPLANATIONS = {
    "Ruby": "Ruby strengthens the Sun, enhancing confidence, leadership, and vitality.",
    "Pearl": "Pearl calms the Moon, supporting emotional balance and peace.",
    "Red Coral": "Red Coral empowers Mars, improving courage and decisive action.",
    "Emerald": "Emerald strengthens Mercury, aiding communication and intellect.",
    "Yellow Sapphire": "Yellow Sapphire strengthens Jupiter, promoting wisdom and prosperity.",
    "Diamond": "Diamond strengthens Venus, enhancing love and luxury.",
    "Blue Sapphire": "Blue Sapphire strengthens Saturn, bringing discipline and stability.",
    "Hessonite (Gomed)": "Hessonite balances Rahu, reducing confusion and obstacles.",
    "Cat’s Eye": "Cat’s Eye strengthens Ketu, aiding protection and intuition.",
    "Amethyst": "Amethyst promotes calmness and spiritual clarity."
  };
const gemstone = getGemstone({ system, zodiac, number, intention });
const gemstoneExplanation =
  GEMSTONE_EXPLANATIONS[gemstone] ||
  "This gemstone is traditionally recommended to balance planetary energies.";

  /* =========================
     Utilities
     ========================= */
  function audit(message) {
    console.info(`[AUDIT] ${new Date().toISOString()} :: ${message}`);
  }

  function showResult(text) {
    resultBox().textContent = text;
    resultBox().hidden = false;
    actionsBox().hidden = false;
  }

  function resetForm() {
    $("astroForm").reset();
    resultBox().hidden = true;
    actionsBox().hidden = true;
    lastResult = "";
    nameInput().focus();
  }

  function formatForWhatsApp(text) {
    return `
✨ *Astro Gem Recommendation* ✨

${text}

—————————————
_${BRAND_WATERMARK}_
`;
  }

  /* =========================
     INIT
     ========================= */
  enableDOBAutoFormat(dobInput());

  /* =========================
     Form Submission
     ========================= */
  $("astroForm").addEventListener("submit", e => {
    e.preventDefault();

    const name = nameInput().value.trim();
    const dobValue = dobInput().value;
    const system = systemInput().value;
    const intention = intentionInput().value;
    const astroMode = astroModeInput()?.value || "western";

    if (!name) return alert("Name is required");
    if (!dobValue) return alert("Date of birth is required");

    const dob = parseDDMMYYYY(dobValue);
    if (!dob) return alert("Invalid date format. Use DD/MM/YYYY");

    const year = dob.getFullYear();
    // Assign zodiac in outer scope
    zodiac = getZodiac(dob);
    const element = getElement(zodiac);
    const number = getNameNumber(name);
    const chinese = getChineseZodiac(year);
    const gemstone = getGemstone({ system, zodiac, number, intention });

    const explanation =
      GEMSTONE_EXPLANATIONS[gemstone] ||
      "This gemstone is traditionally recommended to balance planetary influences.";

    const westernResult =
`[Western Astrology]
Zodiac: ${zodiac} (${element})
Chinese Zodiac: ${chinese}
Numerology Number: ${number}
Gemstone: ${gemstone}
Why this stone: ${explanation}`;

    let vedicResult = "";
    if (astroMode !== "western") {
      const vedic = getVedicAstrology(dob);
      vedicResult =
`
[Vedic Astrology]
Nakshatra: ${vedic.nakshatra}
Ruling Planet: ${vedic.rulingPlanet}
Gemstone: ${vedic.gemstone}
Note: ${vedic.explanation}`;
    }

    lastResult =
`Name: ${name}
Date of Birth: ${dobValue}

${astroMode !== "vedic" ? westernResult : ""}
${astroMode !== "western" ? vedicResult : ""}

—————————————
${BRAND_WATERMARK}`;

    audit(`Gemstone recommended: ${gemstone} for ${name}`);
    showResult(lastResult);
  });

  /* =========================
     Actions & Shortcuts
     ========================= */
  $("printBtn").addEventListener("click", () => window.print());

  $("whatsappBtn").addEventListener("click", () => {
    if (!lastResult) return;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(formatForWhatsApp(lastResult))}`,
      "_blank"
    );
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      event.preventDefault();
      resetForm();
    }
    if (event.ctrlKey && event.key.toLowerCase() === "p") {
      if (!lastResult) return;
      event.preventDefault();
      window.print();
    }
    if (event.ctrlKey && event.key.toLowerCase() === "w") {
      if (!lastResult) return;
      event.preventDefault();
      window.open(
        `https://wa.me/?text=${encodeURIComponent(formatForWhatsApp(lastResult))}`,
        "_blank"
      );
    }
  });

})();
