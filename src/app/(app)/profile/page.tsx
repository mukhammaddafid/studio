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
    const [isDietaryExpanded, setIsDietaryExpanded] = useState(true);

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        toast({
            title: "Profile Saved",
            description: "Your preferences have been updated.",
        });
    }

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Your Profile</CardTitle>
          <CardDescription>
            Customize your profile to get tailored recommendations. This is a demo and preferences are not saved.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
                <h4 className="font-medium">Bio</h4>
                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="you@example.com" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="country">Country</Label>
                    <div className="flex items-center gap-2">
                      <Input id="country" placeholder="e.g., Malaysia" className="flex-1" />
                      <Button variant="outline" type="button">Subscribe</Button>
                    </div>
                </div>
            </div>

            <Separator />

            <Collapsible open={isDietaryExpanded} onOpenChange={setIsDietaryExpanded}>
                <CollapsibleTrigger className="flex justify-between items-center w-full">
                    <h4 className="font-medium">Restrictions & Preferences</h4>
                    <Button variant="ghost" size="sm" className="w-9 p-0">
                        <ChevronsUpDown className="h-4 w-4" />
                        <span className="sr-only">Toggle</span>
                    </Button>
                </CollapsibleTrigger>
              <CollapsibleContent className="space-y-4 pt-4">
                {dietaryOptions.map((option) => (
                  <div key={option} className="flex items-center justify-between rounded-lg border p-3 shadow-sm">
                    <Label htmlFor={option.toLowerCase()} className="font-normal">
                      {option}
                    </Label>
                    <Switch id={option.toLowerCase()} />
                  </div>
                ))}
              </CollapsibleContent>
            </Collapsible>
            
            <Button type="submit" className="w-full">Save Preferences</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
