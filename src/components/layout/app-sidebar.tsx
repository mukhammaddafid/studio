'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarRail,
  useSidebar,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Utensils, BookOpen, ScanLine, UserCircle, ChefHat, LayoutDashboard, Info, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const mainNavItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/restaurants', label: 'Restaurants', icon: Utensils },
  { href: '/recipes', label: 'Recipes', icon: BookOpen },
  { href: '/checker', label: 'Checker', icon: ScanLine },
];

const secondaryNavItems = [
    { href: '/profile', label: 'Profile', icon: UserCircle },
    { href: '/about', label: 'About', icon: Info },
]

function SidebarToggle(){
    const { state, toggleSidebar } = useSidebar();
    
    return (
        <div className={cn("p-3 -mx-3 group-data-[collapsible=icon]:-mx-0.5", state === 'collapsed' && 'flex justify-center')}>
            <Button variant="ghost" className={cn("h-10 w-full justify-start", state === 'collapsed' && 'w-10 justify-center p-0')} onClick={toggleSidebar}>
               {state === 'expanded' ? <ChevronsLeft /> : <ChevronsRight />}
               <span className={cn("ml-3", state === 'collapsed' && 'hidden')}>Collapse</span>
            </Button>
        </div>
    )
}

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar variant="inset">
      <SidebarRail />
      <SidebarHeader>
        <Link href="/restaurants" className="flex items-center gap-2">
          <ChefHat className="h-8 w-8 text-primary" />
          <h2 className="text-xl font-headline font-bold">KawanMakan</h2>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {mainNavItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href)}
                tooltip={{ children: item.label }}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>

        <div className="mt-auto flex flex-col">
            <SidebarToggle />
            <Separator className="my-1" />
             <SidebarMenu className="py-2">
                {secondaryNavItems.map((item) => (
                    <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                        asChild
                        isActive={pathname.startsWith(item.href)}
                        tooltip={{ children: item.label }}
                    >
                        <Link href={item.href}>
                        <item.icon />
                        <span>{item.label}</span>
                        </Link>
                    </SidebarMenuButton>
                    </SidebarMenuItem>
                ))}
            </SidebarMenu>
        </div>

      </SidebarContent>
    </Sidebar>
  );
}
