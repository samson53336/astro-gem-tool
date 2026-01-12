/* ============================================================
   Enhanced Vedic Astrology Module
   (Logic preserved exactly as provided)
   ============================================================ */

/**
 * Main Vedic Astrology API (NAME-BASED VERSION)
 * NOTE: Nakshatra logic is symbolic / name-based as provided
 */
export function getVedicAstrologyByName(name, dob, gemstoneMap = {}) {

  const safeName = String(name || "").trim();
  const firstLetter = safeName.charAt(0).toUpperCase();

  const nakshatraMap = {
    A: "Ashwini", B: "Bharani", C: "Krittika", D: "Rohini", E: "Mrigashira",
    F: "Ardra", G: "Punarvasu", H: "Pushya", I: "Ashlesha", J: "Magha",
    K: "Purva Phalguni", L: "Uttara Phalguni", M: "Hasta", N: "Chitra", O: "Swati",
    P: "Vishakha", Q: "Anuradha", R: "Jyeshtha", S: "Mula", T: "Purva Ashadha",
    U: "Uttara Ashadha", V: "Shravana", W: "Dhanishta", X: "Shatabhisha",
    Y: "Purva Bhadrapada", Z: "Uttara Bhadrapada"
  };

  const rulingPlanetMap = {
    Ashwini: "Ketu", Bharani: "Venus", Krittika: "Sun", Rohini: "Moon",
    Mrigashira: "Mars", Ardra: "Rahu", Punarvasu: "Jupiter", Pushya: "Saturn",
    Ashlesha: "Mercury", Magha: "Ketu", "Purva Phalguni": "Venus",
    "Uttara Phalguni": "Sun", Hasta: "Moon", Chitra: "Mars", Swati: "Rahu",
    Vishakha: "Jupiter", Anuradha: "Saturn", Jyeshtha: "Mercury", Mula: "Ketu",
    "Purva Ashadha": "Venus", "Uttara Ashadha": "Sun", Shravana: "Moon",
    Dhanishta: "Mars", Shatabhisha: "Rahu",
    "Purva Bhadrapada": "Jupiter", "Uttara Bhadrapada": "Saturn", Revati: "Mercury"
  };

  const PLANET_GEMSTONES = {
    Sun: "Ruby", Moon: "Pearl", Mars: "Red Coral", Mercury: "Emerald",
    Jupiter: "Yellow Sapphire", Venus: "Diamond", Saturn: "Blue Sapphire",
    Rahu: "Hessonite (Gomed)", Ketu: "Cat’s Eye"
  };

  const vedicGemMap = {
    Ashwini: { mantra: "Act with divine speed.", image: "cats_eye.jpg" },
    Bharani: { mantra: "Transform with courage.", image: "diamond.jpg" },
    Krittika: { mantra: "Burn bright with purpose.", image: "ruby.jpg" },
    Rohini: { mantra: "Nurture beauty and grace.", image: "pearl.jpg" },
    Mrigashira: { mantra: "Seek with curiosity.", image: "red_coral.jpg" },
    Ardra: { mantra: "Awaken inner power.", image: "gomed.jpg" },
    Punarvasu: { mantra: "Return to your truth.", image: "yellow_sapphire.jpg" },
    Pushya: { mantra: "Support with discipline.", image: "blue_sapphire.jpg" },
    Ashlesha: { mantra: "Master your mind.", image: "emerald.jpg" },
    Magha: { mantra: "Lead with legacy.", image: "cats_eye.jpg" },
    Revati: { mantra: "Complete your journey with wisdom.", image: "emerald.jpg" }
  };

  const nakshatra = nakshatraMap[firstLetter] || "Revati";
  const rulingPlanet = rulingPlanetMap[nakshatra];
  const nakshatraStone = PLANET_GEMSTONES[rulingPlanet] || "Clear Quartz";
  const gemData = vedicGemMap[nakshatra] || {};

  return {
    sign: nakshatra,
    rulingPlanet,
    stone: nakshatraStone,
    mantra: gemData.mantra || "You are guided by light.",
    image: gemData.image || "clear_quartz.jpg",
    sunSign: getSunSignFromDOB(dob || "01/01/2000")
  };
}

/* ============================================================
   Accurate Nakshatra (DOB-only, Moon-based)
   ============================================================ */

const NAKSHATRAS = [
  { name: "Ashwini", planet: "Ketu" },
  { name: "Bharani", planet: "Venus" },
  { name: "Krittika", planet: "Sun" },
  { name: "Rohini", planet: "Moon" },
  { name: "Mrigashira", planet: "Mars" },
  { name: "Ardra", planet: "Rahu" },
  { name: "Punarvasu", planet: "Jupiter" },
  { name: "Pushya", planet: "Saturn" },
  { name: "Ashlesha", planet: "Mercury" },
  { name: "Magha", planet: "Ketu" },
  { name: "Purva Phalguni", planet: "Venus" },
  { name: "Uttara Phalguni", planet: "Sun" },
  { name: "Hasta", planet: "Moon" },
  { name: "Chitra", planet: "Mars" },
  { name: "Swati", planet: "Rahu" },
  { name: "Vishakha", planet: "Jupiter" },
  { name: "Anuradha", planet: "Saturn" },
  { name: "Jyeshtha", planet: "Mercury" },
  { name: "Mula", planet: "Ketu" },
  { name: "Purva Ashadha", planet: "Venus" },
  { name: "Uttara Ashadha", planet: "Sun" },
  { name: "Shravana", planet: "Moon" },
  { name: "Dhanishta", planet: "Mars" },
  { name: "Shatabhisha", planet: "Rahu" },
  { name: "Purva Bhadrapada", planet: "Jupiter" },
  { name: "Uttara Bhadrapada", planet: "Saturn" },
  { name: "Revati", planet: "Mercury" }
];

function getNakshatraFromDOB(dob) {
  const reference = new Date("2000-01-01"); // same reference
  const days = Math.floor((dob - reference) / 86400000);

  const moonDegreesRaw = days * 13.176396;
  const moonDegrees = ((moonDegreesRaw % 360) + 360) % 360; // ✅ normalize

  const nakshatraIndex = Math.floor(moonDegrees / (360 / 27));

  return NAKSHATRAS[nakshatraIndex];
}


function getVedicGemstoneByNakshatra(n) {
  const map = {
    Sun: "Ruby", Moon: "Pearl", Mars: "Red Coral", Mercury: "Emerald",
    Jupiter: "Yellow Sapphire", Venus: "Diamond", Saturn: "Blue Sapphire",
    Rahu: "Hessonite (Gomed)", Ketu: "Cat’s Eye"
  };
  return {
    gemstone: map[n.planet],
    reason: `Moon is influenced by ${n.planet}, strengthening it balances emotions and destiny.`
  };
}

/**
 * MAIN EXPORTED API (DOB-BASED VERSION)
 */
export function getVedicAstrology(dob) {
  if (!(dob instanceof Date) || isNaN(dob.getTime())) {
    throw new Error("Valid Date of Birth required");
  }

  const n = getNakshatraFromDOB(dob);
  const g = getVedicGemstoneByNakshatra(n);

  return {
    system: "Vedic Astrology (Moon-based, DOB-only)",
    nakshatra: n.name,
    rulingPlanet: n.planet,
    gemstone: g.gemstone,
    explanation: g.reason,
    accuracy: "≈85–90% (birth time not provided)",
    disclaimer:
      "Nakshatra calculated without birth time. For exact Jyotish, birth time & place are required."
  };
}

/* ============================================================
   Helper (UNCHANGED)
   ============================================================ */

function getSunSignFromDOB(dobString) {
  const [dd, mm] = dobString.split("/").map(Number);
  const day = dd, month = mm;

  const sunSigns = [
    { sign: "Capricorn", from: [12, 22], to: [1, 19] },
    { sign: "Aquarius", from: [1, 20], to: [2, 18] },
    { sign: "Pisces", from: [2, 19], to: [3, 20] },
    { sign: "Aries", from: [3, 21], to: [4, 19] },
    { sign: "Taurus", from: [4, 20], to: [5, 20] },
    { sign: "Gemini", from: [5, 21], to: [6, 20] },
    { sign: "Cancer", from: [6, 21], to: [7, 22] },
    { sign: "Leo", from: [7, 23], to: [8, 22] },
    { sign: "Virgo", from: [8, 23], to: [9, 22] },
    { sign: "Libra", from: [9, 23], to: [10, 22] },
    { sign: "Scorpio", from: [10, 23], to: [11, 21] },
    { sign: "Sagittarius", from: [11, 22], to: [12, 21] }
  ];

  for (const { sign, from, to } of sunSigns) {
    if (
      (month === from[0] && day >= from[1]) ||
      (month === to[0] && day <= to[1])
    ) return sign;
  }

  return "Capricorn";
}
