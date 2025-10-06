'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { halalIngredientCheckerTool, HalalIngredientCheckerToolOutput } from '@/ai/flows/halal-ingredient-checker-tool';
import { Loader2, CheckCircle, AlertTriangle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { useLanguage } from '@/context/language-context';

const formSchema = z.object({
  ingredientName: z.string().min(2, {
    message: 'Ingredient name must be at least 2 characters.',
  }),
});

export default function CheckerPage() {
  const [result, setResult] = useState<HalalIngredientCheckerToolOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { language } = useLanguage();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ingredientName: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    setError(null);
    try {
      const checkResult = await halalIngredientCheckerTool(values);
      setResult(checkResult);
    } catch (e) {
      setError(language === 'id' ? 'Gagal memeriksa bahan. Silakan coba lagi.' : 'Failed to check ingredient. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  const t = {
    title: language === 'id' ? 'Pemeriksa Bahan Halal' : 'Halal Ingredient Checker',
    description: language === 'id' ? 'Masukkan nama bahan untuk memeriksa apakah bahan tersebut halal.' : 'Enter an ingredient name to check if it\'s halal.',
    placeholder: language === 'id' ? 'cth: Gelatin, Carmine, Whey' : 'e.g., Gelatin, Carmine, Whey',
    buttonText: language === 'id' ? 'Periksa' : 'Check',
    loadingText: language === 'id' ? 'Memverifikasi bahan...' : 'Verifying ingredient...',
    halalTitle: 'Halal',
    notHalalTitle: language === 'id' ? 'Berpotensi Haram atau Syubhat (Ragu-ragu)' : 'Potentially Haram or Mashbooh (Doubtful)',
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">{t.title}</CardTitle>
          <CardDescription>{t.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex gap-4">
              <FormField
                control={form.control}
                name="ingredientName"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormControl>
                      <Input placeholder={t.placeholder} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="h-10">
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : t.buttonText}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="flex items-center justify-center p-6">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
          <p className="ml-3">{t.loadingText}</p>
        </div>
      )}

      {error && <p className="text-destructive text-center">{error}</p>}

      {result && (
        <div className="animate-fade-in">
          {result.isHalal ? (
             <Alert className="border-primary/50 bg-primary/10">
              <CheckCircle className="h-5 w-5 text-primary" />
              <AlertTitle className="font-headline text-primary">{t.halalTitle}</AlertTitle>
              <AlertDescription className="text-foreground">{result.explanation}</AlertDescription>
            </Alert>
          ) : (
            <Alert variant="destructive">
              <AlertTriangle className="h-5 w-5" />
              <AlertTitle className="font-headline">{t.notHalalTitle}</AlertTitle>
              <AlertDescription>{result.explanation}</AlertDescription>
            </Alert>
          )}
        </div>
      )}
    </div>
  );
}
