'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ChevronsUpDown } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useLanguage } from '@/context/language-context';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';

const dietaryOptions = [
  { id: 'vegetarian', labelId: 'Vegetarian', labelEn: 'Vegetarian' },
  { id: 'vegan', labelId: 'Vegan', labelEn: 'Vegan' },
  { id: 'gluten-free', labelId: 'Bebas Gluten', labelEn: 'Gluten-Free' },
  { id: 'dairy-free', labelId: 'Bebas Susu', labelEn: 'Dairy-Free' },
  { id: 'low-carb', labelId: 'Rendah Karbo', labelEn: 'Low-Carb' },
  { id: 'nut-free', labelId: 'Bebas Kacang', labelEn: 'Nut-Free' },
];

export default function ProfilePage() {
    const { toast } = useToast();
    const { language } = useLanguage();
    const [isDietaryExpanded, setIsDietaryExpanded] = useState(true);

    const formSchema = z.object({
        email: z.string().email({ message: language === 'id' ? "Format email tidak valid." : "Invalid email format." }),
        country: z.string().min(2, { message: language === 'id' ? "Negara harus diisi." : "Country is required." }),
    });

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
            country: "",
        },
    });

    const handleSubmit = (values: z.infer<typeof formSchema>) => {
        console.log(values);
        toast({
            title: language === 'id' ? "Terima Kasih Telah Berlangganan!" : "Thank You for Subscribing!",
            description: language === 'id' ? "Kami akan menginformasikan pembaruan melalui email Anda." : "We will inform you of updates via your email.",
        });
    }

    const t = {
        title: language === 'id' ? 'Profil Anda' : 'Your Profile',
        description: language === 'id' ? 'Kustomisasi profil Anda untuk mendapatkan rekomendasi yang disesuaikan.' : 'Customize your profile to get tailored recommendations.',
        bio: 'Bio',
        emailLabel: 'Email',
        countryLabel: language === 'id' ? 'Negara' : 'Country',
        countryPlaceholder: language === 'id' ? 'cth: Malaysia' : 'e.g., Malaysia',
        subscribe: language === 'id' ? 'Berlangganan' : 'Subscribe',
        restrictionsTitle: language === 'id' ? 'Batasan & Preferensi Diet' : 'Dietary Restrictions & Preferences',
        saveButton: language === 'id' ? 'Simpan Preferensi' : 'Save Preferences',
    };

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">{t.title}</CardTitle>
          <CardDescription>
            {t.description}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
              <div className="space-y-4">
                  <h4 className="font-medium">{t.bio}</h4>
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <Label htmlFor="email">{t.emailLabel}</Label>
                        <FormControl>
                          <Input id="email" type="email" placeholder="anda@contoh.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="country"
                    render={({ field }) => (
                      <FormItem>
                        <Label htmlFor="country">{t.countryLabel}</Label>
                        <div className="flex items-start gap-2">
                           <div className="flex-1">
                            <FormControl>
                                <Input id="country" placeholder={t.countryPlaceholder} {...field} />
                            </FormControl>
                            <FormMessage className="mt-2" />
                           </div>
                          <Button variant="outline" type="submit">{t.subscribe}</Button>
                        </div>
                      </FormItem>
                    )}
                  />
              </div>

              <Separator />

              <Collapsible open={isDietaryExpanded} onOpenChange={setIsDietaryExpanded}>
                  <CollapsibleTrigger className="flex justify-between items-center w-full">
                      <h4 className="font-medium">{t.restrictionsTitle}</h4>
                      <Button variant="ghost" size="sm" className="w-9 p-0">
                          <ChevronsUpDown className="h-4 w-4" />
                          <span className="sr-only">Toggle</span>
                      </Button>
                  </CollapsibleTrigger>
                <CollapsibleContent className="space-y-4 pt-4">
                  {dietaryOptions.map((option) => (
                    <div key={option.id} className="flex items-center justify-between rounded-lg border p-3 shadow-sm">
                      <Label htmlFor={option.id} className="font-normal">
                        {language === 'id' ? option.labelId : option.labelEn}
                      </Label>
                      <Switch id={option.id} />
                    </div>
                  ))}
                </CollapsibleContent>
              </Collapsible>
              
              <Button type="submit" className="w-full">{t.saveButton}</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
