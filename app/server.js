import express from 'express';
import cors from 'cors';
import { GoogleGenerativeAI } from '@google/generative-ai';

const app = express();
app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI('AIzaSyC4OmKN4amNU8QQUxa1bu1LBFkB2NNF52Q');

app.post('/api/generate', async (req, res) => {
  try {
    const { answers } = req.body;

    const prompt = buildPrompt(answers);

    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();

    // Try to parse JSON from the response
    let gifts;
    try {
      const jsonMatch = text.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        gifts = JSON.parse(jsonMatch[0]);
      } else {
        gifts = JSON.parse(text);
      }
    } catch {
      // If JSON parsing fails, create a structured response from text
      gifts = [{
        title: "Personalized Gift Suggestion",
        category: "Custom",
        description: text,
        whyItResonates: "This suggestion was crafted based on everything you shared about your recipient.",
        personalizationTips: ["Add a heartfelt handwritten note", "Include a personal memory reference"],
        budgetRange: answers.budget || "$$",
        confidenceScore: 85
      }];
    }

    res.json({ gifts });
  } catch (error) {
    console.error('Gemini API Error:', error);
    res.status(500).json({ error: 'Failed to generate gift suggestions. Please try again.' });
  }
});

function buildPrompt(answers) {
  return `You are GiftWhisperer, an empathetic AI gifting consultant. Your role is to help people find deeply meaningful and thoughtful gift concepts (NOT specific products to buy).

Based on the following information about the gift recipient and context, suggest 4 unique and creative gift CONCEPTS. Focus on thoughtfulness, emotional resonance, and personalization.

RECIPIENT INFORMATION:
- Relationship: ${answers.relationship || 'Not specified'}
- Recipient's Name: ${answers.recipientName || 'Not specified'}
- Occasion: ${answers.occasion || 'Not specified'}
- Custom Occasion Details: ${answers.customOccasion || 'N/A'}

PERSONALITY TRAITS:
${(answers.personality || []).map(t => `- ${t}`).join('\n') || '- Not specified'}

INTERESTS & HOBBIES:
${(answers.interests || []).map(i => `- ${i}`).join('\n') || '- Not specified'}
${answers.customInterests ? `- Additional: ${answers.customInterests}` : ''}

SHARED MEMORIES & CONTEXT:
${answers.memories || 'No specific memories shared'}

WHAT MAKES THEM SPECIAL:
${answers.special || 'Not specified'}

BUDGET RANGE: ${answers.budget || 'Not specified'}
DELIVERY PREFERENCE: ${answers.delivery || 'Not specified'}

IMPORTANT GUIDELINES:
1. Suggest gift CONCEPTS and EXPERIENCES, not specific products
2. Each suggestion should feel deeply personal and thoughtful
3. Explain WHY each gift would emotionally resonate with this specific person
4. Include creative personalization tips
5. Consider the relationship dynamics and occasion context
6. Range from heartfelt and intimate to creative and surprising

Respond ONLY with a JSON array of exactly 4 objects. No markdown, no code fences, just the raw JSON array. Each object must have:
{
  "title": "Short gift concept title",
  "category": "Category (e.g., Experience, Handmade, Creative, Memory, Adventure, Learning)",
  "description": "2-3 sentence description of the gift concept",
  "whyItResonates": "1-2 sentences explaining why this gift would be meaningful for THIS specific person",
  "personalizationTips": ["tip1", "tip2", "tip3"],
  "budgetRange": "$ / $$ / $$$ / $$$$",
  "confidenceScore": 75-98
}`;
}

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`🎁 GiftWhisperer API running on http://localhost:${PORT}`);
});
