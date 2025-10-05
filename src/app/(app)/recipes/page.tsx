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
import { Loader2, Clock, BarChart3 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';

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
      setError('Gagal membuat resep. Silakan coba lagi.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Hasilkan Resep</CardTitle>
          <CardDescription>Beri tahu kami apa yang Anda miliki dan apa yang Anda suka, dan kami akan menyarankan resep halal untuk Anda.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="dietaryPreferences"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Preferensi Diet</FormLabel>
                    <FormControl>
                      <Input placeholder="cth: vegetarian, rendah karbohidrat" {...field} />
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
                    <FormLabel>Bahan yang Tersedia</FormLabel>
                    <FormControl>
                      <Textarea placeholder="cth: dada ayam, tomat, nasi, bawang" {...field} />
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
                    <FormLabel>Jenis Masakan (Opsional)</FormLabel>
                    <FormControl>
                      <Input placeholder="cth: Melayu, India, Italia" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Dapatkan Rekomendasi Resep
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
                <p className="mt-4 text-muted-foreground">Menghasilkan resep lezat Anda...</p>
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
              <div className="flex items-center gap-4 text-muted-foreground pt-2 text-sm">
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4" />
                    <span>{recipe.cookingTime}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <BarChart3 className="h-4 w-4" />
                    <span>{recipe.difficulty}</span>
                  </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Bahan-bahan</h4>
                <p className="whitespace-pre-wrap text-sm">{recipe.ingredients}</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Instruksi</h4>
                <p className="whitespace-pre-wrap text-sm leading-relaxed">{recipe.instructions}</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
