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

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar variant="inset">
      <SidebarRail />
      <SidebarHeader>
        <Link href="/restaurants" className="flex items-center gap-2">
          <ChefHat className="h-8 w-8 text-primary shrink-0" />
          <h2 className="text-xl font-headline font-bold group-data-[collapsible=icon]:hidden">KawanMakan</h2>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {mainNavItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                size="lg"
                isActive={pathname.startsWith(item.href)}
                tooltip={{ children: item.label }}
              >
                <Link href={item.href}>
                  <item.icon className="h-6 w-6" />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>

        <div className="mt-auto flex flex-col">
            <Separator className="my-1" />
             <SidebarMenu className="py-2">
                {secondaryNavItems.map((item) => (
                    <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                        asChild
                        size="lg"
                        isActive={pathname.startsWith(item.href)}
                        tooltip={{ children: item.label }}
                    >
                        <Link href={item.href}>
                        <item.icon className="h-6 w-6" />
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
