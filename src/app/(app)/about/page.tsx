
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChefHat, Heart, Smile, Cpu, Code, Brush, Wand2, ShieldCheck } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useLanguage } from '@/context/language-context';

export default function AboutPage() {
  const { language } = useLanguage();
  
  const t = {
    title: language === 'id' ? 'Tentang' : 'About',
    subtitle: language === 'id' ? 'Sahabat Terpercaya Anda untuk Petualangan Kuliner Halal' : 'Your Trusted Companion for Halal Culinary Adventures',
    intro: language === 'id' 
      ? '<strong>KawanMakan</strong> (yang berarti "Teman Makan") lahir dari sebuah ide sederhana: membuat pencarian makanan halal menjadi lebih mudah dan menyenangkan bagi semua orang. Kami percaya bahwa setiap orang berhak menikmati makanan lezat tanpa rasa khawatir.'
      : '<strong>KawanMakan</strong> (which means "Eating Buddy") was born from a simple idea: to make the search for halal food easier and more enjoyable for everyone. We believe everyone deserves to enjoy delicious food without worry.',
    missionTitle: language === 'id' ? 'Prioritas' : 'Priority',
    missionDescription: language === 'id' ? 'Menyediakan platform yang komprehensif, andal, dan ramah pengguna untuk menemukan restoran, resep, dan informasi bahan makanan halal.' : 'To provide a comprehensive, reliable, and user-friendly platform for discovering halal restaurants, recipes, and ingredient information.',
    visionTitle: language === 'id' ? 'Visi' : 'Vision',
    visionDescription: language === 'id' ? 'Menjadi aplikasi gaya hidup halal nomor satu yang memberdayakan komunitas untuk membuat pilihan bersantap yang tepat dan percaya diri.' : 'To become the number one halal lifestyle app that empowers the community to make informed and confident dining choices.',
    outro: language === 'id' 
      ? 'Dengan kekuatan teknologi AI, kami menghadirkan asisten cerdas untuk menjawab pertanyaan Anda, generator resep untuk menginspirasi masakan Anda di rumah, dan pemeriksa bahan untuk ketenangan pikiran. Selamat menikmati perjalanan kuliner Anda bersama KawanMakan!'
      : 'With the power of AI technology, we bring you a smart assistant to answer your questions, a recipe generator to inspire your home cooking, and an ingredient checker for peace of mind. Enjoy your culinary journey with KawanMakan!',
    techTitle: language === 'id' ? 'Teknologi yang Digunakan' : 'Technology Used',
    techDescription: language === 'id' ? 'Dibangun dengan tumpukan teknologi modern untuk pengalaman yang cepat dan cerdas.' : 'Built with a modern tech stack for a fast and intelligent experience.',
    framework: 'Framework',
    styling: language === 'id' ? 'Gaya & UI' : 'Styling & UI',
    genAI: 'Generative AI',
    privacyTitle: language === 'id' ? 'Kebijakan Privasi' : 'Privacy Policy',
    privacyContent1: language === 'id' ? 'Privasi Anda penting bagi kami. Kami berkomitmen untuk melindungi informasi pribadi Anda. Kebijakan ini menjelaskan jenis informasi yang kami kumpulkan, bagaimana kami menggunakannya, dan langkah-langkah yang kami ambil untuk melindunginya.' : 'Your privacy is important to us. We are committed to protecting your personal information. This policy explains what information we collect, how we use it, and the steps we take to protect it.',
    privacyContent2: language === 'id' ? 'Informasi yang kami kumpulkan meliputi preferensi bahasa dan preferensi diet yang Anda berikan secara sukarela. Kami tidak membagikan informasi pribadi Anda dengan pihak ketiga tanpa persetujuan Anda.' : 'The information we collect includes your language preferences and any dietary preferences you voluntarily provide. We do not share your personal information with third parties without your consent.',
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
      <Card>
        <CardHeader className="text-center">
          <ChefHat className="h-12 w-12 mx-auto text-primary" />
          <CardTitle className="font-headline text-3xl mt-4">{t.title}</CardTitle>
          <CardDescription className="text-lg mt-2">
            {t.subtitle}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 text-foreground/90 leading-relaxed">
          <p dangerouslySetInnerHTML={{ __html: t.intro }} />
          <div className="grid md:grid-cols-2 gap-6 text-center">
            <div className="border rounded-lg p-4 bg-background">
                <Heart className="h-8 w-8 mx-auto text-primary mb-2"/>
                <h4 className="font-semibold font-headline">{t.missionTitle}</h4>
                <p className="text-sm text-muted-foreground">{t.missionDescription}</p>
            </div>
             <div className="border rounded-lg p-4 bg-background">
                <Smile className="h-8 w-8 mx-auto text-primary mb-2"/>
                <h4 className="font-semibold font-headline">{t.visionTitle}</h4>
                <p className="text-sm text-muted-foreground">{t.visionDescription}</p>
            </div>
          </div>
          <p>
            {t.outro}
          </p>
          
          <Separator className="my-6" />

          <div className="space-y-4">
             <ShieldCheck className="h-8 w-8 mx-auto text-primary"/>
            <h3 className="text-xl font-headline font-semibold text-center">{t.privacyTitle}</h3>
            <p className="text-sm text-muted-foreground">
              {t.privacyContent1}
            </p>
            <p className="text-sm text-muted-foreground">
              {t.privacyContent2}
            </p>
          </div>

          <Separator className="my-6" />

          <div className="space-y-4 text-center">
             <Cpu className="h-8 w-8 mx-auto text-primary"/>
            <h3 className="text-xl font-headline font-semibold">{t.techTitle}</h3>
            <p className="text-muted-foreground">
              {t.techDescription}
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
                <div className="border rounded-lg p-3 bg-background flex-1 min-w-[150px] text-center">
                    <div className="flex items-center justify-center gap-2">
                        <h4 className="font-semibold">{t.framework}</h4>
                        <Code className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <p className="text-sm text-muted-foreground">Next.js & React</p>
                </div>
                <div className="border rounded-lg p-3 bg-background flex-1 min-w-[150px] text-center">
                    <div className="flex items-center justify-center gap-2">
                        <h4 className="font-semibold">{t.styling}</h4>
                        <Brush className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <p className="text-sm text-muted-foreground">Tailwind CSS & ShadCN</p>
                </div>
                <div className="border rounded-lg p-3 bg-background flex-1 min-w-[150px] text-center">
                    <div className="flex items-center justify-center gap-2">
                        <h4 className="font-semibold">{t.genAI}</h4>
                        <Wand2 className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <p className="text-sm text-muted-foreground">Google Gemini & Genkit</p>
                </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
