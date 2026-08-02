import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
// KaTeX styles + fonts, pinned to the installed katex version (never a CDN, so
// the CSS can never fall out of sync with the JS engine). Powers <MathText>.
import "katex/dist/katex.min.css";
import { ThemeProvider } from "@/contexts/ThemeProvider";
import { Suspense } from "react";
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
  // Required for Open Graph / Twitter images to resolve to ABSOLUTE urls.
  // Without it Next falls back to localhost, and every share link pasted into
  // WhatsApp or Slack unfurls with a broken image. Override per environment
  // with NEXT_PUBLIC_SITE_URL (e.g. a Vercel preview domain).
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://revisionpoint.com"),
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
        <script id="tawk-script" strategy="afterInteractive">
          {`
          var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
          (function(){
            var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
            s1.async=true;
            s1.src='https://embed.tawk.to/6851a5b8b426fa191953e170/1itveumdm';
            s1.charset='UTF-8';
            s1.setAttribute('crossorigin','*');
            s0.parentNode.insertBefore(s1,s0);
          })();
        `}
        </script>
      </body>
    </html>
  );
}
