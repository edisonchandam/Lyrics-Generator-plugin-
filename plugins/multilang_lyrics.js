/**
 * Multi-Language Lyrics Generator Plugin
 * Uses the Gemini API to fetch/translate song lyrics into multiple languages.
 */

const GEMINI_API_KEY = "AQ.Ab8RN6JFJqozJUdkxuRVkHBrYFDM0cZDsqA4Ph_9L5qFo-abdQ";
const GEMINI_ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;

/**
 * Generates or translates lyrics for a given song and target language.
 * @param {string} songTitle - The name of the song (and artist if known).
 * @param {string} targetLanguage - Desired language (e.g., "English", "Hindi", "Manipuri").
 * @returns {Promise<string>} Formatted lyrics text.
 */
async function getMultilangLyrics(songTitle, targetLanguage = "English") {
  if (!GEMINI_API_KEY || GEMINI_API_KEY === "YOUR_GEMINI_API_KEY") {
    throw new Error("Please replace YOUR_GEMINI_API_KEY with your actual Gemini API key.");
  }

  const prompt = `Provide accurate, well-formatted lyrics for "${songTitle}" in ${targetLanguage}. 
If the original song is in another language, provide the original lines followed by the ${targetLanguage} translation. 
Do not include any extra commentary.`;

  const response = await fetch(GEMINI_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [
        {
          parts: [{ text: prompt }]
        }
      ]
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`API Error (${response.status}): ${errorText}`);
  }

  const data = await response.json();
  const lyrics = data?.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!lyrics) {
    throw new Error("No lyrics returned from the API.");
  }

  return lyrics.trim();
}

// Export for Node.js / CommonJS environments
if (typeof module !== "undefined" && module.exports) {
  module.exports = { getMultilangLyrics };
}
