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
import { restaurants, Restaurant } from '@/lib/data';

const IntelligentChatAssistantInputSchema = z.object({
  query: z.string().describe('The user query for halal food recommendations or restaurant details.'),
});
export type IntelligentChatAssistantInput = z.infer<typeof IntelligentChatAssistantInputSchema>;

const IntelligentChatAssistantOutputSchema = z.object({
  response: z.string().describe('The AI chat assistant response to the user query.'),
});
export type IntelligentChatAssistantOutput = z.infer<typeof IntelligentChatAssistantOutputSchema>;

// Tool to find restaurants
const findRestaurants = ai.defineTool(
  {
    name: 'findRestaurants',
    description: 'Find halal restaurants based on search criteria like name, cuisine, or location.',
    inputSchema: z.object({
      searchTerm: z.string().describe('The search term for restaurants, cuisines, or locations.'),
    }),
    outputSchema: z.array(z.custom<Restaurant>()),
  },
  async ({ searchTerm }) => {
    const lowercasedTerm = searchTerm.toLowerCase();
    return restaurants.filter(
      (r) =>
        r.name.toLowerCase().includes(lowercasedTerm) ||
        r.cuisine.toLowerCase().includes(lowercasedTerm) ||
        r.location.toLowerCase().includes(lowercasedTerm)
    );
  }
);


export async function intelligentChatAssistant(input: IntelligentChatAssistantInput): Promise<IntelligentChatAssistantOutput> {
  return intelligentChatAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'intelligentChatAssistantPrompt',
  input: {schema: IntelligentChatAssistantInputSchema},
  output: {schema: IntelligentChatAssistantOutputSchema},
  tools: [findRestaurants],
  prompt: `You are a helpful AI chat assistant specialized in providing halal food recommendations and restaurant details.

  You can search for restaurants using the available tools. If you find restaurants, present them clearly to the user.
  If you don't find any, inform the user that no restaurants were found for their query.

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
