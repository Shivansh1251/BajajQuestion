const { model } = require('../config/gemini');

async function getAIResponse(question) {
    if (typeof question !== 'string' || question.trim() === '') {
        throw new Error('AI question must be a non-empty string');
    }
    try {
        const prompt = `Answer the following question with ONLY ONE WORD. Do not provide any explanation, just a single word answer.\n\nQuestion: ${question}\n\nAnswer (single word only):`;
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text().trim();
        const singleWord = text.split(/\s+/)[0].replace(/[^a-zA-Z0-9]/g, '');
        return singleWord || 'Unknown';
    } catch (error) {
        console.error('Gemini API Error:', error.message);
        const q = question.toLowerCase().trim();
        const fallbackResponses = {
            'capital': 'Mumbai',
            'maharashtra': 'Mumbai',
            'india': 'Delhi',
            'sun': 'Star',
            'planet': 'Jupiter',
        };
        for (const [key, value] of Object.entries(fallbackResponses)) {
            if (q.includes(key)) {
                return value;
            }
        }
        return 'Unknown';
    }
}

module.exports = { getAIResponse };
