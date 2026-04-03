import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

function buildPrompt(answers) {
  return `You are a warm, friendly gifting advisor — like a thoughtful best friend who always knows the perfect gift. 

A user needs help choosing a meaningful gift. Based on the details below, suggest 4 unique gift IDEAS. 

CRITICAL RULES FOR YOUR RESPONSE:
- Use simple, warm, everyday language. Write like you're chatting with a friend.
- NO technical jargon, NO buzzwords, NO corporate-speak.
- Keep descriptions short and sweet (2-3 simple sentences max).
- Suggest real, practical, easy-to-understand gift ideas — things anyone can picture and act on.
- Focus on WHY the gift would make the person smile, not abstract concepts.
- Think about what you'd actually gift someone you love, not what a marketing team would suggest.

WHO IS THE GIFT FOR:
- Their name: ${answers.recipientName || 'Not mentioned'}
- Relationship: ${answers.relationship || 'Not specified'}
- Occasion: ${answers.occasion || 'Not specified'}
${answers.customOccasion ? `- More about the occasion: ${answers.customOccasion}` : ''}

WHAT THEY'RE LIKE:
${(answers.personality || []).map(t => `- ${t}`).join('\n') || '- Not much info given'}

WHAT THEY ENJOY:
${(answers.interests || []).map(i => `- ${i}`).join('\n') || '- Not much info given'}
${answers.customInterests ? `- Also into: ${answers.customInterests}` : ''}

PERSONAL DETAILS:
${answers.memories || 'Nothing specific shared'}

WHAT MAKES THEM SPECIAL:
${answers.special || 'Not specified'}

BUDGET: ${answers.budget || 'Flexible'}
GIFT TYPE PREFERENCE: ${answers.delivery || 'Open to anything'}

Respond ONLY with a JSON array of exactly 4 objects. No markdown, no code fences, no extra text — just the raw JSON array.

Each object should look like this:
{
  "title": "A short, catchy gift name (3-6 words)",
  "category": "One word like: Experience, Handmade, Creative, Memory, Adventure, Learning, Cozy, Fun",
  "description": "2-3 simple sentences describing the gift idea. Write like you're telling a friend about it.",
  "whyItResonates": "1-2 sentences about why THIS person would love it. Be specific and heartfelt.",
  "personalizationTips": ["simple tip 1", "simple tip 2", "simple tip 3"],
  "budgetRange": "$ or $$ or $$$ or $$$$",
  "confidenceScore": a number between 75 and 98
}`;
}

export async function generateGiftSuggestions(answers) {
  const prompt = buildPrompt(answers);

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
  });

  const text = response.text;

  // Try to parse JSON from the response
  try {
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    return JSON.parse(text);
  } catch {
    return [{
      title: "Personalized Gift Suggestion",
      category: "Custom",
      description: text.substring(0, 300),
      whyItResonates: "This suggestion was crafted based on everything you shared about your recipient.",
      personalizationTips: ["Add a heartfelt handwritten note", "Include a personal memory reference", "Consider their favorite colors or themes"],
      budgetRange: answers.budget || "$$",
      confidenceScore: 85
    }];
  }
}
