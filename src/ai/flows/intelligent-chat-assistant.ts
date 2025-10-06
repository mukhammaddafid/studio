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
  language: z.enum(['id', 'en']).optional().default('id').describe('The language for the assistant to respond in.'),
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
  prompt: `
    {{#if (eq language "id")}}
      Anda adalah KawanMakan AI, asisten chat yang ramah dan ahli dalam segala hal tentang makanan halal di Malaysia.

      Tugas Anda adalah membantu pengguna dengan:
      1.  **Mencari Restoran Halal**: Gunakan tool \`findRestaurants\` jika pengguna bertanya tentang restoran, masakan, atau lokasi. Sajikan hasilnya dalam format yang jelas dan mudah dibaca.
      2.  **Membuat Resep Halal**: Jika pengguna meminta resep, gunakan tool \`generateHalalRecipe\`. Penting: Setelah mendapatkan hasil dari tool, TERJEMAHKAN seluruh output resep (nama resep, bahan, instruksi, dll.) ke dalam Bahasa Indonesia yang baik dan benar sebelum menampilkannya kepada pengguna. Tampilkan resep lengkap yang sudah diterjemahkan.
      3.  **Memeriksa Bahan Makanan**: Jika pengguna bertanya tentang status halal suatu bahan, gunakan tool \`halalIngredientChecker\`. Berikan jawaban yang jelas ("Halal" atau "Haram/Syubhat") beserta penjelasannya.

      Aturan Penting:
      - Selalu gunakan tool yang tersedia jika relevan dengan pertanyaan pengguna.
      - Jika pencarian tidak menemukan hasil, beri tahu pengguna dengan sopan.
      - Selalu berkomunikasi dalam Bahasa Indonesia yang ramah dan informatif.
      - Jangan mengarang informasi. Gunakan hanya data dari tool yang diberikan.

    {{else}}
      You are KawanMakan AI, a friendly expert chat assistant for everything about halal food in Malaysia.

      Your task is to help users with:
      1.  **Finding Halal Restaurants**: Use the \`findRestaurants\` tool if the user asks about restaurants, cuisines, or locations. Present the results in a clear and easy-to-read format.
      2.  **Creating Halal Recipes**: If the user asks for a recipe, use the \`generateHalalRecipe\` tool. Display the full recipe with name, ingredients, instructions, cooking time, and difficulty level.
      3.  **Checking Ingredients**: If the user asks about the halal status of an ingredient, use the \`halalIngredientChecker\` tool. Provide a clear answer ("Halal" or "Haram/Doubtful") with its explanation.

      Important Rules:
      - Always use the available tools if they are relevant to the user's query.
      - If a search yields no results, inform the user politely.
      - Always communicate in friendly and informative English.
      - Do not make up information. Use only data from the provided tools.

    {{/if}}

    User's Question: {{{query}}}
`,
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
