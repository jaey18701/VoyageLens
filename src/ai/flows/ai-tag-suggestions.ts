'use server';
/**
 * @fileOverview An AI agent that suggests relevant tags for a social media post based on an image and location.
 *
 * - aiTagSuggestions - A function that handles the tag suggestion process.
 * - AiTagSuggestionsInput - The input type for the aiTagSuggestions function.
 * - AiTagSuggestionsOutput - The return type for the aiTagSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiTagSuggestionsInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo related to the post, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  location: z.string().describe('The geographical location associated with the post.'),
  caption: z.string().optional().describe('An optional caption provided by the user for the post.'),
});
export type AiTagSuggestionsInput = z.infer<typeof AiTagSuggestionsInputSchema>;

const AiTagSuggestionsOutputSchema = z.object({
  suggestedTags: z.array(z.string()).describe('An array of relevant tags suggested for the post.'),
});
export type AiTagSuggestionsOutput = z.infer<typeof AiTagSuggestionsOutputSchema>;

export async function aiTagSuggestions(input: AiTagSuggestionsInput): Promise<AiTagSuggestionsOutput> {
  return aiTagSuggestionsFlow(input);
}

const aiTagSuggestionsPrompt = ai.definePrompt({
  name: 'aiTagSuggestionsPrompt',
  input: {schema: AiTagSuggestionsInputSchema},
  output: {schema: AiTagSuggestionsOutputSchema},
  prompt: `You are an expert social media content analyzer and tag recommender. Your task is to analyze the provided image, location, and optional caption to suggest highly relevant and popular tags for a social media post.

Consider the following information:
Location: {{{location}}}
Caption: {{{caption}}}
Photo: {{media url=photoDataUri}}

Generate a list of 5 to 10 relevant tags. Each tag should be a short, descriptive keyword or phrase. Ensure the tags are appropriate for a travel/tourism social media app.

Output your response as a JSON array of strings for the 'suggestedTags' field. Do not include any other text in your response besides the JSON object.`,
});

const aiTagSuggestionsFlow = ai.defineFlow(
  {
    name: 'aiTagSuggestionsFlow',
    inputSchema: AiTagSuggestionsInputSchema,
    outputSchema: AiTagSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await aiTagSuggestionsPrompt({
      ...input,
      // Use googleai/gemini-2.5-flash-image for multimodal input
      model: 'googleai/gemini-2.5-flash-image',
      config: {responseModalities: ['TEXT']},
    });
    if (!output) {
      throw new Error('No output received from the tag suggestion model.');
    }
    return output;
  }
);
