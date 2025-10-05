'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChefHat, Heart, Smile } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
      <Card>
        <CardHeader className="text-center">
          <ChefHat className="h-12 w-12 mx-auto text-primary" />
          <CardTitle className="font-headline text-3xl mt-4">Tentang KawanMakan</CardTitle>
          <CardDescription className="text-lg mt-2">
            Sahabat Terpercaya Anda untuk Petualangan Kuliner Halal
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 text-foreground/90 leading-relaxed">
          <p>
            <strong>KawanMakan</strong> (yang berarti "Teman Makan") lahir dari sebuah ide sederhana: membuat pencarian makanan halal menjadi lebih mudah dan menyenangkan bagi semua orang. Kami percaya bahwa setiap orang berhak menikmati makanan lezat tanpa rasa khawatir.
          </p>
          <div className="grid md:grid-cols-2 gap-6 text-center">
            <div className="border rounded-lg p-4 bg-background">
                <Heart className="h-8 w-8 mx-auto text-primary mb-2"/>
                <h4 className="font-semibold font-headline">Misi Kami</h4>
                <p className="text-sm text-muted-foreground">Menyediakan platform yang komprehensif, andal, dan ramah pengguna untuk menemukan restoran, resep, dan informasi bahan makanan halal.</p>
            </div>
             <div className="border rounded-lg p-4 bg-background">
                <Smile className="h-8 w-8 mx-auto text-primary mb-2"/>
                <h4 className="font-semibold font-headline">Visi Kami</h4>
                <p className="text-sm text-muted-foreground">Menjadi aplikasi gaya hidup halal nomor satu yang memberdayakan komunitas untuk membuat pilihan bersantap yang tepat dan percaya diri.</p>
            </div>
          </div>
          <p>
            Dengan kekuatan teknologi AI, kami menghadirkan asisten cerdas untuk menjawab pertanyaan Anda, generator resep untuk menginspirasi masakan Anda di rumah, dan pemeriksa bahan untuk ketenangan pikiran. Selamat menikmati perjalanan kuliner Anda bersama KawanMakan!
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
