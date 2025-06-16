import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/contexts/ThemeProvider";
import { Suspense } from "react";
import { ThemeButton } from "@/components/ui/theme-button";
import TopBanner from "@/components/TopBanner";
import Navbar from "@/components/Navbar";
import SubNavbar from "@/components/SubNavbar";
import Footer from "@/components/Footer";
import QueryClientProvider from "@/contexts/QueryClientProvider";
import { Toaster } from "@/components/ui/sonner";
import UserProvider from "@/contexts/UserProvider";
import CatLoader from "@/components/loaders/CatLoader";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Revision Point",
  description: "Revision Point",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <QueryClientProvider>
          <UserProvider>
            <ThemeProvider
              attribute="class"
              defaultTheme="system"
              enableSystem
              disableTransitionOnChange
            >
              <div className="grid grid-rows-[auto_1fr_auto] min-h-screen relative">
                <ThemeButton className="absolute bottom-4 right-4" />
                <div className="row-span-1">
                  <TopBanner />
                  <Navbar />
                  <SubNavbar />
                </div>
                <Suspense fallback={<div className="flex justify-center items-center flex-1 w-full h-full"><CatLoader /></div>}>{children}</Suspense>
                <div className="row-span-1">
                  <Footer />
                </div>
              </div>
            </ThemeProvider>
          </UserProvider>
        </QueryClientProvider>
        <Toaster richColors />
      </body>
    </html>
  );
}
