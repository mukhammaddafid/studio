'use client';

import { useState } from 'react';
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

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        toast({
            title: language === 'id' ? "Profil Disimpan" : "Profile Saved",
            description: language === 'id' ? "Preferensi Anda telah diperbarui." : "Your preferences have been updated.",
        });
    }

    const t = {
        title: language === 'id' ? 'Profil Anda' : 'Your Profile',
        description: language === 'id' ? 'Kustomisasi profil Anda untuk mendapatkan rekomendasi yang disesuaikan. Ini adalah demo dan preferensi tidak disimpan.' : 'Customize your profile to get tailored recommendations. This is a demo and preferences are not saved.',
        bio: 'Bio',
        emailLabel: 'Email',
        countryLabel: language === 'id' ? 'Negara' : 'Country',
        countryPlaceholder: language === 'id' ? 'cth: Malaysia' : 'e.g., Malaysia',
        subscribe: language === 'id' ? 'Berlangganan' : 'Subscribe',
        restrictionsTitle: language === 'id' ? 'Batasan & Preferensi' : 'Restrictions & Preferences',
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
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
                <h4 className="font-medium">{t.bio}</h4>
                <div className="space-y-2">
                    <Label htmlFor="email">{t.emailLabel}</Label>
                    <Input id="email" type="email" placeholder="anda@contoh.com" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="country">{t.countryLabel}</Label>
                    <div className="flex items-center gap-2">
                      <Input id="country" placeholder={t.countryPlaceholder} className="flex-1" />
                      <Button variant="outline" type="button">{t.subscribe}</Button>
                    </div>
                </div>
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
        </CardContent>
      </Card>
    </div>
  );
}
