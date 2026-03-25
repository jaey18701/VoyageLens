'use server';
/**
 * @fileOverview An AI agent that suggests tourist locations based on user mood and activities.
 *
 * - aiLocationRecommendation - A function that handles the recommendation process.
 * - AiLocationInput - The input type for the function.
 * - AiLocationOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiLocationInputSchema = z.object({
  mood: z.string().describe('The user\'s current mood (e.g., adventurous, relaxed, curious).'),
  activityType: z.string().describe('The type of activity the user is looking for (e.g., hiking, dining, history, nightlife).'),
});
export type AiLocationInput = z.infer<typeof AiLocationInputSchema>;

const AttractionSchema = z.object({
  name: z.string(),
  city: z.string(),
  country: z.string(),
  reason: z.string().describe('Why this location fits the user\'s mood and activity.'),
});

const AiLocationOutputSchema = z.object({
  recommendations: z.array(AttractionSchema).describe('A list of suggested tourist attractions.'),
});
export type AiLocationOutput = z.infer<typeof AiLocationOutputSchema>;

export async function aiLocationRecommendation(input: AiLocationInput): Promise<AiLocationOutput> {
  return aiLocationRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiLocationRecommendationPrompt',
  input: { schema: AiLocationInputSchema },
  output: { schema: AiLocationOutputSchema },
  prompt: `You are a travel expert. Based on the user's mood and desired activity, suggest 3-5 specific tourist attractions worldwide.
  
  User Mood: {{{mood}}}
  Activity Interest: {{{activityType}}}
  
  For each recommendation, provide the name, city, country, and a brief explanation of why it fits their current state.`,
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
