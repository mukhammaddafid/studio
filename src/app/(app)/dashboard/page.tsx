
'use client';

import { restaurants } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Utensils, BookOpen, ScanLine, Mail } from 'lucide-react';

export default function DashboardPage() {
  const restaurantCount = restaurants.length;

  const stats = [
    {
      title: 'Restoran Terdaftar',
      count: restaurantCount,
      description: 'Restoran halal yang bisa Anda jelajahi.',
      icon: <Utensils className="h-8 w-8 text-primary" />,
    },
    {
      title: 'Generator Resep',
      count: 'Dinamis',
      description: 'Buat resep halal tak terbatas.',
      icon: <BookOpen className="h-8 w-8 text-primary" />,
    },
    {
      title: 'Pemeriksa Bahan',
      count: 'Interaktif',
      description: 'Periksa status halal bahan apa pun.',
      icon: <ScanLine className="h-8 w-8 text-primary" />,
    },
    {
      title: 'Berlangganan',
      count: 'Segera',
      description: 'Dapatkan info terbaru langsung ke email Anda.',
      icon: <Mail className="h-8 w-8 text-primary" />,
    },
  ];

  return (
    <div className="space-y-8">
        <header>
            <h1 className="text-3xl font-bold font-headline">Selamat Datang di KawanMakan!</h1>
            <p className="text-muted-foreground mt-2">Panduan Anda untuk menemukan makanan dan resep halal.</p>
        </header>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-lg font-medium">{stat.title}</CardTitle>
              {stat.icon}
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold font-headline">{stat.count}</div>
              <p className="text-base text-muted-foreground mt-1">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
