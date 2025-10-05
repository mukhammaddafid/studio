'use client';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';
import { ChatAssistant } from '@/components/chat/chat-assistant';
import { useState } from 'react';
import { usePathname } from 'next/navigation';

const pageTitles: { [key: string]: string } = {
  '/dashboard': 'Dashboard',
  '/restaurants': 'Find Restaurants',
  '/recipes': 'Recipe Suggestions',
  '/checker': 'Ingredient Checker',
  '/profile': 'Your Profile',
  '/about': 'About KawanMakan',
};

export function AppHeader() {
  const [chatOpen, setChatOpen] = useState(false);
  const pathname = usePathname();
  const title = pageTitles[pathname] || 'KawanMakanHalal';

  return (
    <>
      <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <SidebarTrigger className="md:hidden" />
          <h1 className="text-xl font-headline font-semibold">{title}</h1>
        </div>
        <Button variant="ghost" size="icon" onClick={() => setChatOpen(true)}>
          <MessageCircle className="h-6 w-6" />
          <span className="sr-only">Open Chat Assistant</span>
        </Button>
      </header>
      <ChatAssistant open={chatOpen} onOpenChange={setChatOpen} />
    </>
  );
}
