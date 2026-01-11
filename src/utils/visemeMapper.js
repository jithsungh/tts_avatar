/**
 * Maps text characters to viseme morph target names
 * Uses simple heuristic-based detection
 */

// Map phoneme categories to viseme names (matching ReadyPlayerMe avatar)
export const visemeMap = {
  rest: "viseme_PP", // Closed/neutral
  aa: "viseme_AA", // Open mouth (a, ah)
  oh: "viseme_O", // Round mouth (o, oh)
  oo: "viseme_U", // Small round (u, oo)
  ee: "viseme_I", // Wide smile (e, ee, i)
  pp: "viseme_PP", // Lips together (p, b, m)
  ff: "viseme_FF", // Teeth on lip (f, v)
  th: "viseme_TH", // Tongue between teeth (th)
  kk: "viseme_kk", // Back of throat (k, g, ng)
};

/**
 * Analyzes a word and returns the most appropriate viseme
 * @param {string} word - The word being spoken
 * @returns {string} - The viseme name to apply
 */
export function getVisemeFromWord(word) {
  if (!word) return visemeMap.rest;

  const lowerWord = word.toLowerCase();

  // Check for 2-letter patterns first (more specific)

  // Two-letter vowel combinations
  if (/oo|ew|ue/i.test(lowerWord)) {
    return visemeMap.oo; // "food", "new", "blue"
  }
  if (/ee|ea|ie/i.test(lowerWord)) {
    return visemeMap.ee; // "see", "eat", "believe"
  }
  if (/ou|ow/i.test(lowerWord)) {
    return visemeMap.oh; // "out", "how", "now"
  }
  if (/uh|ug|un/i.test(lowerWord)) {
    return visemeMap.oo; // "uh", "hug", "fun"
  }
  if (/ah|aw/i.test(lowerWord)) {
    return visemeMap.aa; // "father", "saw"
  }

  // Two-letter consonant combinations
  if (/th/i.test(lowerWord)) {
    return visemeMap.th; // "think", "that"
  }
  if (/ng/i.test(lowerWord)) {
    return visemeMap.kk; // "sing", "long"
  }
  if (/sh|ch/i.test(lowerWord)) {
    return visemeMap.ee; // "ship", "chip" (lips wide)
  }
  if (/wh/i.test(lowerWord)) {
    return visemeMap.oo; // "what", "when" (rounded)
  }
  // Vowels (check for dominant vowel sound) – prioritize vowel mouth shape
  const vowelCounts = {
    aa: (lowerWord.match(/[a]/g) || []).length,
    oh: (lowerWord.match(/[o]/g) || []).length,
    oo: (lowerWord.match(/[u]/g) || []).length,
    ee: (lowerWord.match(/[ei]/g) || []).length,
  };

  // Find most common vowel
  const dominantVowel = Object.entries(vowelCounts).sort(
    (a, b) => b[1] - a[1]
  )[0];

  if (dominantVowel && dominantVowel[1] > 0) {
    return visemeMap[dominantVowel[0]];
  }

  // Single consonants (lips together) – only if word clearly built around them
  if (/^[bpm]/i.test(lowerWord) || /[bpm]$/i.test(lowerWord)) {
    return visemeMap.pp;
  }

  // Labiodental sounds (teeth on lip)
  if (/[fv]/i.test(lowerWord)) {
    return visemeMap.ff;
  }

  // Velar sounds (back of throat)
  if (/[kgq]/i.test(lowerWord)) {
    return visemeMap.kk;
  }

  // Light fallback for liquids and glides
  if (/[lr]/i.test(lowerWord)) {
    return visemeMap.aa; // "love", "really"
  }
  if (/[w]/i.test(lowerWord)) {
    return visemeMap.oo; // "we", "will"
  }

  // Default to slightly open mouth
  return visemeMap.aa;
}

/**
 * Gets viseme from a single character (for more granular control)
 * @param {string} char - Single character
 * @returns {string} - The viseme name
 */
export function getVisemeFromChar(char) {
  const lower = char.toLowerCase();

  // Consonants
  if (/[bpm]/.test(lower)) return visemeMap.pp;
  if (/[fv]/.test(lower)) return visemeMap.ff;
  if (/[td]/.test(lower)) return visemeMap.th;
  if (/[kgq]/.test(lower)) return visemeMap.kk;

  // Vowels
  if (/[a]/.test(lower)) return visemeMap.aa;
  if (/[o]/.test(lower)) return visemeMap.oh;
  if (/[u]/.test(lower)) return visemeMap.oo;
  if (/[ei]/.test(lower)) return visemeMap.ee;

  return visemeMap.aa;
}

/**
 * List of all available viseme names
 */
export const allVisemes = Object.values(visemeMap);

/**
 * Get list of all viseme morph targets that should be reset to 0
 */
export function getAllVisemeTargets() {
  return [
    "viseme_PP",
    "viseme_kk",
    "viseme_I",
    "viseme_AA",
    "viseme_O",
    "viseme_U",
    "viseme_FF",
    "viseme_TH",
  ];
}
