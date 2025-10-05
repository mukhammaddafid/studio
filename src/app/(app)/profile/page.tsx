'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const dietaryOptions = [
  'Vegetarian',
  'Vegan',
  'Gluten-Free',
  'Dairy-Free',
  'Low-Carb',
  'Nut-Free',
];

export default function ProfilePage() {
    const { toast } = useToast();

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        toast({
            title: "Profile Saved",
            description: "Your dietary preferences have been updated.",
        });
    }

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Dietary Profile</CardTitle>
          <CardDescription>
            Customize your profile to get tailored recommendations. This is a demo and preferences are not saved.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <h4 className="font-medium">Restrictions & Preferences</h4>
              {dietaryOptions.map((option) => (
                <div key={option} className="flex items-center justify-between rounded-lg border p-3 shadow-sm">
                  <Label htmlFor={option.toLowerCase()} className="font-normal">
                    {option}
                  </Label>
                  <Switch id={option.toLowerCase()} />
                </div>
              ))}
            </div>
            <Button type="submit" className="w-full">Save Preferences</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
