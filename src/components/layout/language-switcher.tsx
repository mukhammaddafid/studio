
'use client';

import Link from 'next/link';
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,

} from "@/components/ui/dropdown-menu"
import { useLanguage } from "@/context/language-context"
import { Globe } from "lucide-react"

export function LanguageSwitcher() {
  const { setLanguage, language } = useLanguage()

  const t = {
    changeLanguage: language === 'id' ? 'Ganti Bahasa' : 'Change Language',
    privacyPolicy: language === 'id' ? 'Kebijakan Privasi' : 'Privacy Policy',
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <Globe className="h-6 w-6" />
          <span className="sr-only">Change language</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>{t.changeLanguage}</DropdownMenuLabel>
        <DropdownMenuItem onClick={() => setLanguage('id')}>
          Indonesia
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setLanguage('en')}>
          English
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
            <Link href="/about#privacy-policy">{t.privacyPolicy}</Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
