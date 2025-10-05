'use server';
/**
 * @fileOverview A halal recipe suggestion AI agent.
 *
 * - generateHalalRecipe - A function that handles the halal recipe suggestion process.
 * - GenerateHalalRecipeInput - The input type for the generateHalalRecipe function.
 * - GenerateHalalRecipeOutput - The return type for the generateHalalRecipe function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateHalalRecipeInputSchema = z.object({
  dietaryPreferences: z
    .string()
    .describe('The dietary preferences of the user (e.g., vegetarian, vegan, gluten-free).'),
  availableIngredients: z
    .string()
    .describe('The available ingredients the user has (e.g., chicken, rice, vegetables).'),
  cuisineType: z
    .string()
    .describe('The type of cuisine the user is interested in (e.g., Indian, Italian, Middle Eastern).')
    .optional(),
});
export type GenerateHalalRecipeInput = z.infer<typeof GenerateHalalRecipeInputSchema>;

const GenerateHalalRecipeOutputSchema = z.object({
  recipeName: z.string().describe('The name of the suggested halal recipe.'),
  ingredients: z.string().describe('The list of ingredients required for the recipe.'),
  instructions: z.string().describe('The step-by-step instructions for preparing the recipe.'),
  cookingTime: z.string().describe('Estimated cooking time.'),
  difficulty: z.string().describe('Difficulty level (e.g., Easy, Medium, Hard).'),
});
export type GenerateHalalRecipeOutput = z.infer<typeof GenerateHalalRecipeOutputSchema>;

export async function generateHalalRecipe(input: GenerateHalalRecipeInput): Promise<GenerateHalalRecipeOutput> {
  return generateHalalRecipeFlow(input);
}

export const generateHalalRecipeTool = ai.defineTool(
  {
    name: 'generateHalalRecipe',
    description: 'Generate a halal recipe based on dietary preferences, available ingredients, and cuisine type.',
    inputSchema: GenerateHalalRecipeInputSchema,
    outputSchema: GenerateHalalRecipeOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
)

const prompt = ai.definePrompt({
  name: 'generateHalalRecipePrompt',
  input: {schema: GenerateHalalRecipeInputSchema},
  output: {schema: GenerateHalalRecipeOutputSchema},
  prompt: `You are a halal recipe expert. Generate a halal recipe based on the user's dietary preferences, available ingredients, and cuisine type.

Dietary Preferences: {{{dietaryPreferences}}}
Available Ingredients: {{{availableIngredients}}}
Cuisine Type: {{#if cuisineType}}{{{cuisineType}}}{{else}}Any{{/if}}

Provide the recipe details including name, ingredients, instructions, estimated cooking time, and difficulty level.`,
});

const generateHalalRecipeFlow = ai.defineFlow(
  {
    name: 'generateHalalRecipeFlow',
    inputSchema: GenerateHalalRecipeInputSchema,
    outputSchema: GenerateHalalRecipeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
