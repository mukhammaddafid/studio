'use client';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';
import { ChatAssistant } from '@/components/chat/chat-assistant';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/language-context';
import { LanguageSwitcher } from './language-switcher';

const pageTitles: { [key: string]: { id: string, en: string } } = {
  '/dashboard': { id: 'Dasbor', en: 'Dashboard' },
  '/restaurants': { id: 'Cari Restoran', en: 'Find Restaurants' },
  '/recipes': { id: 'Saran Resep', en: 'Recipe Suggestions' },
  '/checker': { id: 'Pemeriksa Bahan', en: 'Ingredient Checker' },
  '/profile': { id: 'Profil Anda', en: 'Your Profile' },
  '/about': { id: 'Tentang', en: 'About' },
};

export function AppHeader() {
  const [chatOpen, setChatOpen] = useState(false);
  const pathname = usePathname();
  const { language } = useLanguage();
  const title = pageTitles[pathname]?.[language] || 'KawanMakanHalal';

  return (
    <>
      <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <SidebarTrigger />
          <h1 className="text-xl font-headline font-semibold">{title}</h1>
        </div>
        <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <Button variant="ghost" size="icon" onClick={() => setChatOpen(true)}>
                <MessageCircle className="h-6 w-6" />
                <span className="sr-only">Open Chat Assistant</span>
            </Button>
        </div>
      </header>
      <ChatAssistant open={chatOpen} onOpenChange={setChatOpen} />
    </>
  );
}
