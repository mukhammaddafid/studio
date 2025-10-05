'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { generateHalalRecipe, GenerateHalalRecipeOutput } from '@/ai/flows/halal-recipe-suggestions';
import { Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const formSchema = z.object({
  dietaryPreferences: z.string().min(2, {
    message: 'Please mention your dietary preferences.',
  }),
  availableIngredients: z.string().min(2, {
    message: 'Please list some ingredients you have.',
  }),
  cuisineType: z.string().optional(),
});

export default function RecipesPage() {
  const [recipe, setRecipe] = useState<GenerateHalalRecipeOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      dietaryPreferences: '',
      availableIngredients: '',
      cuisineType: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setRecipe(null);
    setError(null);
    try {
      const result = await generateHalalRecipe(values);
      setRecipe(result);
    } catch (e) {
      setError('Failed to generate recipe. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Generate a Recipe</CardTitle>
          <CardDescription>Tell us what you have and what you like, and we'll suggest a halal recipe for you.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="dietaryPreferences"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Dietary Preferences</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., vegetarian, low-carb" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="availableIngredients"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Available Ingredients</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., chicken breast, tomatoes, rice, onions" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="cuisineType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Cuisine Type (Optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Malay, Indian, Italian" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Get Recipe Suggestion
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {isLoading && (
          <Card className="flex items-center justify-center p-10 h-full">
            <div className='text-center'>
                <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto" />
                <p className="mt-4 text-muted-foreground">Generating your delicious recipe...</p>
            </div>
          </Card>
        )}
        {error && 
            <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        }
        {recipe && (
          <Card className="animate-fade-in">
            <CardHeader>
              <CardTitle className="font-headline">{recipe.recipeName}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Ingredients</h4>
                <p className="whitespace-pre-wrap text-sm">{recipe.ingredients}</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Instructions</h4>
                <p className="whitespace-pre-wrap text-sm leading-relaxed">{recipe.instructions}</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
