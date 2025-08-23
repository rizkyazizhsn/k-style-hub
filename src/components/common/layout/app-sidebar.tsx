"use client"

import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { SIDEBAR_MENU_LIST } from '@/constants/sidebar-constant';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';
import React from 'react'

/**
 * AppSidebar component for main navigation
 * @description Renders collapsible sidebar with navigation menu
 * @example
 * <AppSidebar />
 */

const AppSidebar = () => {
  const pathname = usePathname()
  return (
    <Sidebar>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size={"lg"} asChild>
              <div className="font-bold text-xl">K-Style Hub</div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent className="flex flex-col gap-2">
            <SidebarMenu>
              {SIDEBAR_MENU_LIST.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild tooltip={item.title}>
                    <a href={item.url} className={cn("px-4 py-3 h-auto", {
                      'bg-teal-500 text-white hover:bg-teal-500 hover:text-white': item.url === pathname,
                    })}>
                      {item.icon && <item.icon />}
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

export default AppSidebar