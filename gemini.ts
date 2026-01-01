import { GoogleGenAI } from "@google/genai";

// Initialize Gemini AI with your API key
const ai = new GoogleGenAI({
  apiKey: "AIzaSyC7thV66vtez52oYTSW4xz-EBsMQgibEyc"
});

/**
 * Generate a dynamic accountability prompt for the given date
 */
export async function generateDailyPrompt(date: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-exp",
      contents: `Generate a single, motivating accountability prompt for someone tracking their daily accomplishments on ${date}.

      The prompt should:
      - Be personal and encouraging
      - Make them think about their day
      - Be different each time
      - Be one sentence, max 15 words
      - Not use generic phrases like "What did you accomplish"

      Examples:
      - "What small win made today worth remembering?"
      - "Which action today brought you closer to your goals?"
      - "What's one thing you're proud of from today?"

      Return ONLY the prompt, no quotes, no extra text.`
    });

    return response.text?.trim().replace(/['"]/g, '') || "What made today meaningful for you?";
  } catch (error) {
    console.error('Error generating prompt:', error);
    return "What made today meaningful for you?";
  }
}

/**
 * Generate a daily motivational quote about accountability
 */
export async function generateDailyQuote(): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-exp",
      contents: `Generate a short, BRUTAL and harsh motivational quote about accountability, consistency, or daily progress.

      Requirements:
      - Original quote (not from famous people)
      - Max 20 words
      - BRUTAL, direct, and unforgiving tone
      - Call out laziness, excuses, and lack of action
      - Make the reader feel accountable for their choices
      - No soft encouragement - be harsh and confrontational

      Examples:
      - "You're either tracking your progress or lying to yourself. Which one is it today?"
      - "Excuses won't build your future. Action will. Stop talking, start doing."
      - "Every day you skip is permanent proof you weren't serious."

      Return ONLY the quote, no quotes marks, no author attribution.`
    });

    return response.text?.trim().replace(/['"]/g, '') || "Track your progress daily. Small steps lead to big transformations.";
  } catch (error) {
    console.error('Error generating quote:', error);
    return "Track your progress daily. Small steps lead to big transformations.";
  }
}

/**
 * Get or generate cached prompt for the day
 * This prevents generating new prompts every time the modal opens
 */
export function getDailyPrompt(date: string): Promise<string> {
  const cacheKey = `prompt-${date}`;
  const cached = localStorage.getItem(cacheKey);
  
  if (cached) {
    return Promise.resolve(cached);
  }
  
  return generateDailyPrompt(date).then(prompt => {
    localStorage.setItem(cacheKey, prompt);
    return prompt;
  });
}

/**
 * Get or generate cached quote for the day
 */
export function getDailyQuoteForDate(date: string): Promise<string> {
  const cacheKey = `quote-${date}`;
  const cached = localStorage.getItem(cacheKey);
  
  if (cached) {
    return Promise.resolve(cached);
  }
  
  return generateDailyQuote().then(quote => {
    localStorage.setItem(cacheKey, quote);
    return quote;
  });
}