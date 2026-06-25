import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import AppShell from "../src/components/ui/AppShell";
import ClerkProviderWrapper from "./ClerkProviderWrapper";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Student Quiz App",
  description: "Mobile-first student quiz practice for Physics, Chemistry, Mathematics & Computer Science.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col text-zinc-900 dark:text-zinc-50 bg-zinc-50 dark:bg-black">
        <ClerkProviderWrapper>
          <AppShell>{children}</AppShell>
        </ClerkProviderWrapper>
      </body>

    </html>
  );
}



