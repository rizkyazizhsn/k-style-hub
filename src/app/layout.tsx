import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "@/components/layout/app-sidebar";
import { Separator } from "@/components/ui/separator";
import ReactQueryProvider from "@/providers/react-query-provider";
import AppBreadcrumb from "@/components/layout/app-breadcrumb";
import { Menu } from "lucide-react";


const outfit = Outfit({
  variable: "--font-outfit",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "K-Style Hub",
  description: "K-Style Hub",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${outfit.className} antialiased`}
      >
        <ReactQueryProvider>
          <SidebarProvider>
            <AppSidebar />
            <SidebarInset className="overflow-x-hidden bg-neutral-50">
              <header className="sticky top-0 z-50 bg-white border-b flex justify-between h-16 shrink-0 items-center gap-2 transition-[width, height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
                <div className="flex items-center gap-2 px-4">
                  <SidebarTrigger className="cursor-pointer">
                    <Menu className="size-5" />
                  </SidebarTrigger>
                  <Separator
                    orientation="vertical"
                    className="mr-2 data-[orientation=vertical]:h-4"
                  />
                  <AppBreadcrumb />
                </div>
              </header>
              <main className="flex flex-1 flex-col items-start gap-4 p-4 pt-4 container mx-auto">
                {children}
              </main>
            </SidebarInset>
          </SidebarProvider>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
