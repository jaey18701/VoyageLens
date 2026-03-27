'use server';
/**
 * @fileOverview A conversational AI travel planner.
 *
 * - aiLocationRecommendation - A function that handles the conversational recommendation process.
 * - AiLocationInput - The input type for the function.
 * - AiLocationOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiLocationInputSchema = z.object({
  query: z.string().describe('The user\'s conversational request (e.g., "I\'m in Abuja, 2 days, budget ₦50k, what can I do?")'),
});
export type AiLocationInput = z.infer<typeof AiLocationInputSchema>;

const AttractionSchema = z.object({
  name: z.string(),
  city: z.string(),
  country: z.string(),
  reason: z.string().describe('Why this location fits the user\'s specific request.'),
  estimatedCost: z.string().describe('Estimated cost for this activity in the user\'s requested currency or local currency.'),
  duration: z.string().describe('Suggested duration for this activity.'),
});

const AiLocationOutputSchema = z.object({
  recommendations: z.array(AttractionSchema).describe('A list of suggested tourist attractions.'),
  conversationalResponse: z.string().describe('A friendly, helpful response wrapping the suggestions.'),
});
export type AiLocationOutput = z.infer<typeof AiLocationOutputSchema>;

export async function aiLocationRecommendation(input: AiLocationInput): Promise<AiLocationOutput> {
  return aiLocationRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiLocationRecommendationPrompt',
  input: { schema: AiLocationInputSchema },
  output: { schema: AiLocationOutputSchema },
  prompt: `You are an expert conversational travel guide. A user has a specific travel request.
  
  User Request: {{{query}}}
  
  Based on their location, budget, and duration mentioned in the query, suggest 3-5 specific activities or attractions. 
  If they don't provide a location, ask for one in your conversational response, but still provide general top-tier global suggestions if possible.
  If they provide a currency (like ₦, $, €), use that for cost estimates.
  
  Provide a friendly summary in 'conversationalResponse' and detailed structured data in 'recommendations'.`,
});

const aiLocationRecommendationFlow = ai.defineFlow(
  {
    name: 'aiLocationRecommendationFlow',
    inputSchema: AiLocationInputSchema,
    outputSchema: AiLocationOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) throw new Error('Failed to generate recommendations');
    return output;
  }
);
