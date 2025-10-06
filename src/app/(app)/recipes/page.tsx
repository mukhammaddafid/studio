
'use client';

import { useState } from 'react';
import Image from 'next/image';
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
import { Loader2, Clock, BarChart3, BookHeart, BookCopy, Globe, PencilRuler, ChevronsUpDown } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { recommendedBooks, Book } from '@/lib/data';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useLanguage } from '@/context/language-context';


const formSchema = z.object({
  dietaryPreferences: z.string().min(2, {
    message: 'Please mention your dietary preferences.',
  }),
  availableIngredients: z.string().min(2, {
    message: 'Please list some ingredients you have.',
  }),
  cuisineType: z.string().optional(),
});

function BookCard({ book }: { book: Book }) {
  const { language } = useLanguage();
  const getCategoryIcon = (category: Book['category']) => {
        switch (category) {
            case 'Resep':
                return <BookCopy className="h-4 w-4" />;
            case 'Travel':
                return <Globe className="h-4 w-4" />;
            case 'Novel':
                return <PencilRuler className="h-4 w-4" />;
            default:
                return null;
        }
    };
    
    const authorLabel = language === 'id' ? 'oleh' : 'by';
    const summary = language === 'id' ? book.summary.id : book.summary.en;
    const authorCountry = language === 'id' ? book.authorCountry.id : book.authorCountry.en;


    return (
        <Dialog>
            <DialogTrigger asChild>
                <Card className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 animate-fade-in group cursor-pointer">
                    <CardContent className="p-0">
                        <div className="relative aspect-[3/4] w-full flex items-center justify-center bg-secondary p-4">
                             <div className="absolute top-2 right-2">
                                <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm flex items-center gap-1">
                                    {getCategoryIcon(book.category)}
                                    <span>{language === 'id' ? book.category : book.category === 'Resep' ? 'Recipe' : book.category}</span>
                                </Badge>
                            </div>
                            <h3 className="font-headline text-lg text-center font-semibold text-secondary-foreground">{book.title}</h3>
                        </div>
                        <div className="p-3 space-y-1">
                            <p className="text-sm text-muted-foreground truncate">{book.author}</p>
                        </div>
                    </CardContent>
                </Card>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle className="font-headline">{book.title}</DialogTitle>
                    <DialogDescription>
                        {authorLabel} {book.author} ({authorCountry})
                    </DialogDescription>
                </DialogHeader>
                <div className="prose prose-sm dark:prose-invert">
                   <p>{summary}</p>
                </div>
            </DialogContent>
        </Dialog>
    )
}

export default function RecipesPage() {
  const [recipe, setRecipe] = useState<GenerateHalalRecipeOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isBooksExpanded, setIsBooksExpanded] = useState(true);
  const { language } = useLanguage();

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
      const errorMessage = language === 'id' ? 'Gagal membuat resep. Silakan coba lagi.' : 'Failed to create recipe. Please try again.';
      setError(errorMessage);
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  const t = {
    generateTitle: language === 'id' ? 'Hasilkan Resep' : 'Generate Recipe',
    generateDescription: language === 'id' ? 'Beri tahu kami apa yang Anda miliki dan apa yang Anda suka, dan kami akan menyarankan resep halal untuk Anda.' : 'Tell us what you have and what you like, and we\'ll suggest a halal recipe for you.',
    dietaryLabel: language === 'id' ? 'Preferensi Diet' : 'Dietary Preferences',
    dietaryPlaceholder: language === 'id' ? 'cth: vegetarian, rendah karbohidrat' : 'e.g., vegetarian, low-carb',
    ingredientsLabel: language === 'id' ? 'Bahan yang Tersedia' : 'Available Ingredients',
    ingredientsPlaceholder: language === 'id' ? 'cth: dada ayam, tomat, nasi, bawang' : 'e.g., chicken breast, tomatoes, rice, onion',
    cuisineLabel: language === 'id' ? 'Jenis Masakan (Opsional)' : 'Cuisine Type (Optional)',
    cuisinePlaceholder: language === 'id' ? 'cth: Melayu, India, Italia' : 'e.g., Malay, Indian, Italian',
    buttonText: language === 'id' ? 'Dapatkan Rekomendasi Resep' : 'Get Recipe Recommendation',
    loadingText: language === 'id' ? 'Menghasilkan resep lezat Anda...' : 'Generating your delicious recipe...',
    ingredientsTitle: language === 'id' ? 'Bahan-bahan' : 'Ingredients',
    instructionsTitle: language === 'id' ? 'Instruksi' : 'Instructions',
    readingZoneTitle: language === 'id' ? 'Zona Bacaan' : 'Reading Zone',
    readingZoneDescription: language === 'id' ? 'Temukan inspirasi baru dari koleksi buku pilihan yang akan memperkaya petualangan kuliner dan perjalanan Anda.' : 'Find new inspiration from a curated collection of books to enrich your culinary and travel adventures.',
  };
  
  return (
    <div className="space-y-8">
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <Card>
            <CardHeader>
            <CardTitle className="font-headline">{t.generateTitle}</CardTitle>
            <CardDescription>{t.generateDescription}</CardDescription>
            </CardHeader>
            <CardContent>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                    control={form.control}
                    name="dietaryPreferences"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>{t.dietaryLabel}</FormLabel>
                        <FormControl>
                        <Input placeholder={t.dietaryPlaceholder} {...field} />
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
                        <FormLabel>{t.ingredientsLabel}</FormLabel>
                        <FormControl>
                        <Textarea placeholder={t.ingredientsPlaceholder} {...field} />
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
                        <FormLabel>{t.cuisineLabel}</FormLabel>
                        <FormControl>
                        <Input placeholder={t.cuisinePlaceholder} {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <Button type="submit" disabled={isLoading} className="w-full">
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {t.buttonText}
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
                    <p className="mt-4 text-muted-foreground">{t.loadingText}</p>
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
                    <h4 className="font-semibold mb-2">{t.ingredientsTitle}</h4>
                    <p className="whitespace-pre-wrap text-sm">{recipe.ingredients}</p>
                </div>
                <div>
                    <h4 className="font-semibold mb-2">{t.instructionsTitle}</h4>
                    <p className="whitespace-pre-wrap text-sm leading-relaxed">{recipe.instructions}</p>
                </div>
                </CardContent>
            </Card>
            )}
        </div>
        </div>

        <Separator className="my-12" />

        <Collapsible
            open={isBooksExpanded}
            onOpenChange={setIsBooksExpanded}
            className="space-y-6"
            >
            <div className="text-center">
                <BookHeart className="h-10 w-10 mx-auto text-primary" />
                <div className="flex justify-center items-center gap-4 mt-4">
                    <h2 className="text-3xl font-headline font-bold">{t.readingZoneTitle}</h2>
                     <CollapsibleTrigger asChild>
                        <Button variant="ghost" size="sm" className="w-9 p-0">
                            <ChevronsUpDown className="h-4 w-4" />
                            <span className="sr-only">Toggle</span>
                        </Button>
                    </CollapsibleTrigger>
                </div>
                <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">{t.readingZoneDescription}</p>
            </div>
            <CollapsibleContent>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {recommendedBooks.map((book) => (
                        <BookCard key={book.id} book={book} />
                    ))}
                </div>
            </CollapsibleContent>
        </Collapsible>
    </div>
  );
}
