'use server';
/**
 * @fileOverview A tool to verify if a particular food item is halal.
 *
 * - halalIngredientCheckerTool - A function that checks if an ingredient is halal.
 * - HalalIngredientCheckerToolInput - The input type for the halalIngredientCheckerTool function.
 * - HalalIngredientCheckerToolOutput - The return type for the halalIngredientCheckerTool function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HalalIngredientCheckerToolInputSchema = z.object({
  ingredientName: z.string().describe('The name of the ingredient to check.'),
});
export type HalalIngredientCheckerToolInput = z.infer<typeof HalalIngredientCheckerToolInputSchema>;

const HalalIngredientCheckerToolOutputSchema = z.object({
  isHalal: z.boolean().describe('Whether the ingredient is halal or not.'),
  explanation: z.string().describe('Explanation of why the ingredient is halal or not halal.'),
});
export type HalalIngredientCheckerToolOutput = z.infer<typeof HalalIngredientCheckerToolOutputSchema>;

export const halalIngredientCheckerTool = ai.defineTool(
    {
        name: 'halalIngredientChecker',
        description: 'Checks if a given food ingredient is halal, haram, or mashbooh (doubtful).',
        inputSchema: HalalIngredientCheckerToolInputSchema,
        outputSchema: HalalIngredientCheckerToolOutputSchema
    },
    async (input) => {
        return halalIngredientCheckerToolFlow(input);
    }
)

const prompt = ai.definePrompt({
  name: 'halalIngredientCheckerToolPrompt',
  input: {schema: HalalIngredientCheckerToolInputSchema},
  output: {schema: HalalIngredientCheckerToolOutputSchema},
  prompt: `You are a halal food expert. Determine if the ingredient "{{{ingredientName}}}" is halal.

    Respond with a JSON object that contains:
    - isHalal (boolean): true if the ingredient is halal, false otherwise.
    - explanation (string): A brief explanation of why the ingredient is or is not halal.
    `,
});

const halalIngredientCheckerToolFlow = ai.defineFlow(
  {
    name: 'halalIngredientCheckerToolFlow',
    inputSchema: HalalIngredientCheckerToolInputSchema,
    outputSchema: HalalIngredientCheckerToolOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
