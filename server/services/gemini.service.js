/**
 * Thin wrapper around the Google Gemini API.
 * All AI feature controllers import from here so the model/config
 * is changed in one place.
 *
 * Install the SDK in a later milestone:
 *   npm install @google/generative-ai
 */

// const { GoogleGenerativeAI } = require('@google/generative-ai');
// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
// const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

// Placeholder — will be implemented in the AI milestone
async function generateText(prompt) {
  throw new Error('Gemini service not yet initialized');
}

module.exports = { generateText };
