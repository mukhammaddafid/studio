
'use client';

import { restaurants } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Utensils, BookOpen, ScanLine, Mail } from 'lucide-react';
import { useLanguage } from '@/context/language-context';
import Link from 'next/link';

export default function DashboardPage() {
  const restaurantCount = restaurants.length;
  const { language } = useLanguage();

  const stats = [
    {
      title: language === 'id' ? 'Restoran Terdaftar' : 'Registered Restaurants',
      count: restaurantCount,
      description: language === 'id' ? 'Restoran halal yang bisa Anda jelajahi.' : 'Halal restaurants you can explore.',
      icon: <Utensils className="h-8 w-8 text-primary" />,
      href: '/restaurants',
    },
    {
      title: language === 'id' ? 'Generator Resep' : 'Recipe Generator',
      count: language === 'id' ? 'Dinamis' : 'Dynamic',
      description: language === 'id' ? 'Buat resep halal tak terbatas.' : 'Create unlimited halal recipes.',
      icon: <BookOpen className="h-8 w-8 text-primary" />,
      href: '/recipes',
    },
    {
      title: language === 'id' ? 'Pemeriksa Bahan' : 'Ingredient Checker',
      count: language === 'id' ? 'Interaktif' : 'Interactive',
      description: language === 'id' ? 'Periksa status halal bahan apa pun.' : 'Check the halal status of any ingredient.',
      icon: <ScanLine className="h-8 w-8 text-primary" />,
      href: '/checker',
    },
    {
      title: language === 'id' ? 'Berlangganan' : 'Subscribe',
      count: language === 'id' ? 'Segera' : 'Soon',
      description: language === 'id' ? 'Dapatkan info terbaru langsung ke email Anda.' : 'Get the latest info straight to your email.',
      icon: <Mail className="h-8 w-8 text-primary" />,
      href: '/profile',
    },
  ];

  const headerTitle = language === 'id' ? 'Selamat Datang di KawanMakan!' : 'Welcome to KawanMakan!';
  const headerDescription = language === 'id' ? 'Panduan Anda untuk menemukan makanan dan resep halal.' : 'Your guide to finding halal food and recipes.';

  return (
    <div className="space-y-8">
        <header>
            <h1 className="text-3xl font-bold font-headline">{headerTitle}</h1>
            <p className="text-muted-foreground mt-2">{headerDescription}</p>
        </header>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link href={stat.href} key={stat.title} className="flex">
            <Card className="w-full flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-lg font-medium">{stat.title}</CardTitle>
                {stat.icon}
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold font-headline">{stat.count}</div>
                <p className="text-base text-muted-foreground mt-1">{stat.description}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
