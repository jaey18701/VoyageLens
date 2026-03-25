'use server';
/**
 * @fileOverview An AI assistant that generates initial captions for user posts.
 *
 * - aiCaptionDrafting - A function that handles the caption generation process.
 * - AiCaptionDraftingInput - The input type for the aiCaptionDrafting function.
 * - AiCaptionDraftingOutput - The return type for the aiCaptionDrafting function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiCaptionDraftingInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a tourist attraction, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'"
    ),
  location: z.string().describe('The geographical location or name of the tourist attraction.'),
});
export type AiCaptionDraftingInput = z.infer<typeof AiCaptionDraftingInputSchema>;

const AiCaptionDraftingOutputSchema = z.object({
  caption: z.string().describe('A suggested caption for the social media post.'),
});
export type AiCaptionDraftingOutput = z.infer<typeof AiCaptionDraftingOutputSchema>;

export async function aiCaptionDrafting(input: AiCaptionDraftingInput): Promise<AiCaptionDraftingOutput> {
  return aiCaptionDraftingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiCaptionDraftingPrompt',
  input: {schema: AiCaptionDraftingInputSchema},
  output: {schema: AiCaptionDraftingOutputSchema},
  prompt: `You are an enthusiastic social media travel content creator specializing in crafting engaging captions for tourist posts. You will be given an image and a location.

Your task is to generate a short, creative, and engaging caption suitable for a travel social media post. The caption should highlight the beauty or interesting aspects of the location, encourage interaction, and be suitable for a global audience.

Location: {{{location}}}
Photo: {{media url=photoDataUri}}`,
});

const aiCaptionDraftingFlow = ai.defineFlow(
  {
    name: 'aiCaptionDraftingFlow',
    inputSchema: AiCaptionDraftingInputSchema,
    outputSchema: AiCaptionDraftingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
