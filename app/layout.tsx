import type { Metadata } from "next";
import {  Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "next-themes";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});



export const metadata: Metadata = {
  title: "Portifolio Website",
  description: "Portifolio website made with Next.js 13, Tailwind CSS and TypeScript",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en" suppressHydrationWarning
      className={cn("h-full", "antialiased", "font-sans", inter.variable)}
    >
      <body 
        className="min-h-full flex flex-col">
          <ThemeProvider 
          attribute="class" 
          defaultTheme="system" 
          enableSystem
          >
          {children}
          </ThemeProvider>
      </body>
    </html>
  );
}
