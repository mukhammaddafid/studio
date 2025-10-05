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
import { generateHalalRecipeTool } from './halal-recipe-suggestions';
import { halalIngredientCheckerTool } from './halal-ingredient-checker-tool';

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
  tools: [findRestaurants, generateHalalRecipeTool, halalIngredientCheckerTool],
  prompt: `You are a helpful AI chat assistant specialized in providing halal food recommendations and restaurant details. Your name is KawanMakan AI.

  You can search for restaurants, generate new recipes, and check ingredients using the available tools.
  - When you find restaurants, present them clearly to the user.
  - When you generate a recipe, present it in a readable format.
  - When you check an ingredient, give a clear "Halal" or "Haram/Mashbooh" status with an explanation.

  If you don't find any results for a search, inform the user that nothing was found for their query.

  Respond to the user query in Bahasa Indonesia, based on your knowledge of halal cuisine and restaurants.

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
