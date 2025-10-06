
'use client';

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuLabel,

} from "@/components/ui/dropdown-menu"
import { useLanguage, useView, ViewMode } from "@/context/language-context"
import { Globe, Monitor, Smartphone } from "lucide-react"

export function LanguageSwitcher() {
  const { setLanguage, language } = useLanguage()
  const { viewMode, setViewMode } = useView();

  const t = {
    changeLanguage: language === 'id' ? 'Ganti Bahasa' : 'Change Language',
    viewMode: language === 'id' ? 'Mode Tampilan' : 'View Mode',
    auto: language === 'id' ? 'Otomatis' : 'Auto',
    desktop: language === 'id' ? 'Desktop' : 'Desktop',
    mobile: language === 'id' ? 'Mobile' : 'Mobile'
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <Globe className="h-6 w-6" />
          <span className="sr-only">Change language or view mode</span>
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
        <DropdownMenuLabel>{t.viewMode}</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={viewMode} onValueChange={(value) => setViewMode(value as ViewMode)}>
          <DropdownMenuRadioItem value="auto">{t.auto}</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="desktop">
            <div className="flex items-center gap-2">
                <Monitor className="h-4 w-4" />
                <span>{t.desktop}</span>
            </div>
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="mobile">
             <div className="flex items-center gap-2">
                <Smartphone className="h-4 w-4" />
                <span>{t.mobile}</span>
            </div>
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
