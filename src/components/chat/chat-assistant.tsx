'use client';

import { useState, useRef, useEffect } from 'react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { intelligentChatAssistant } from '@/ai/flows/intelligent-chat-assistant';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Send, Loader2, ChefHat, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import ReactMarkdown from 'react-markdown';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

type Message = {
  id: number;
  role: 'user' | 'assistant';
  content: string;
};

type Language = 'id' | 'en';

export function ChatAssistant({ open, onOpenChange }: { open: boolean, onOpenChange: (open: boolean) => void }) {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, role: 'assistant', content: "Salam! Saya KawanMakan AI. Ada yang bisa saya bantu? Tanyakan tentang restoran, resep, atau bahan makanan." }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [language, setLanguage] = useState<Language>('id');
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
          viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { id: Date.now(), role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await intelligentChatAssistant({ query: input, language });
      const assistantMessage: Message = { id: Date.now() + 1, role: 'assistant', content: response.response };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = { id: Date.now() + 1, role: 'assistant', content: 'Maaf, terjadi kesalahan. Silakan coba lagi.' };
      setMessages(prev => [...prev, errorMessage]);
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex flex-col w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="font-headline">Asisten Cerdas</SheetTitle>
          <SheetDescription>Panduan AI Anda untuk semua hal tentang makanan halal.</SheetDescription>
        </SheetHeader>
        <div className="flex items-center space-x-4 px-1 py-2">
            <Label className="text-sm font-medium">Bahasa:</Label>
            <RadioGroup
                value={language}
                onValueChange={(value: string) => setLanguage(value as Language)}
                className="flex items-center"
                disabled={isLoading}
            >
                <div className="flex items-center space-x-2">
                <RadioGroupItem value="id" id="id" />
                <Label htmlFor="id" className="text-sm font-normal">Indonesia</Label>
                </div>
                <div className="flex items-center space-x-2">
                <RadioGroupItem value="en" id="en" />
                <Label htmlFor="en" className="text-sm font-normal">English</Label>
                </div>
            </RadioGroup>
        </div>
        <ScrollArea className="flex-1 my-2 -mr-4" ref={scrollAreaRef}>
          <div className="space-y-6 pr-4">
            {messages.map((message) => (
              <div key={message.id} className={cn('flex items-start gap-3', message.role === 'user' && 'justify-end')}>
                {message.role === 'assistant' && (
                  <Avatar className="h-8 w-8 bg-primary text-primary-foreground flex-shrink-0">
                    <AvatarFallback><ChefHat className="h-5 w-5" /></AvatarFallback>
                  </Avatar>
                )}
                <div className={cn('prose prose-sm max-w-[80%] rounded-lg p-3 shadow-sm', message.role === 'assistant' ? 'bg-card' : 'bg-primary text-primary-foreground prose-invert')}>
                  <ReactMarkdown>{message.content}</ReactMarkdown>
                </div>
                {message.role === 'user' && (
                  <Avatar className="h-8 w-8 flex-shrink-0">
                    <AvatarFallback><User className="h-5 w-5" /></AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex items-start gap-3">
                 <Avatar className="h-8 w-8 bg-primary text-primary-foreground flex-shrink-0">
                    <AvatarFallback><ChefHat className="h-5 w-5" /></AvatarFallback>
                  </Avatar>
                  <div className="bg-muted rounded-lg p-3 flex items-center">
                    <Loader2 className="h-4 w-4 animate-spin"/>
                  </div>
              </div>
            )}
          </div>
        </ScrollArea>
        <SheetFooter>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex w-full gap-2"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tanya tentang makanan halal..."
              disabled={isLoading}
            />
            <Button type="submit" size="icon" disabled={isLoading}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
