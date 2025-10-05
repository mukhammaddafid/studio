'use server';

/**
 * @fileOverview An AI chat assistant for halal food recommendations and restaurant details.
 *
 * - intelligentChatAssistant - A function that handles the chat assistant process.
 * - IntelligentChatAssistantInput - The input type for the intelligentChatAssistant function.
 * - IntelligentChatAssistantOutput - The return type for the intelligentChatAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IntelligentChatAssistantInputSchema = z.object({
  query: z.string().describe('The user query for halal food recommendations or restaurant details.'),
});
export type IntelligentChatAssistantInput = z.infer<typeof IntelligentChatAssistantInputSchema>;

const IntelligentChatAssistantOutputSchema = z.object({
  response: z.string().describe('The AI chat assistant response to the user query.'),
});
export type IntelligentChatAssistantOutput = z.infer<typeof IntelligentChatAssistantOutputSchema>;

export async function intelligentChatAssistant(input: IntelligentChatAssistantInput): Promise<IntelligentChatAssistantOutput> {
  return intelligentChatAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'intelligentChatAssistantPrompt',
  input: {schema: IntelligentChatAssistantInputSchema},
  output: {schema: IntelligentChatAssistantOutputSchema},
  prompt: `You are a helpful AI chat assistant specialized in providing halal food recommendations and restaurant details.

  Respond to the user query based on your knowledge of halal cuisine and restaurants.

  Query: {{{query}}}`,
});

const intelligentChatAssistantFlow = ai.defineFlow(
  {
    name: 'intelligentChatAssistantFlow',
    inputSchema: IntelligentChatAssistantInputSchema,
    outputSchema: IntelligentChatAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
