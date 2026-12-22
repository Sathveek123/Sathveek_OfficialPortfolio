import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { BlockField } from "@/components/blocks/BlockField";
import { Navbar } from "@/components/Navbar";
import { ThemeProvider } from "@/components/ThemeProvider";
import { seoConfig } from "@/lib/seo";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: seoConfig.defaultTitle, template: seoConfig.titleTemplate },
  description: seoConfig.description,
  openGraph: { ...seoConfig.openGraph, title: seoConfig.defaultTitle, description: seoConfig.description },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#12242d" },
    { media: "(prefers-color-scheme: light)", color: "#dde7eb" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={archivo.variable}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <a href="#main" className="skip">
            Skip to content
          </a>
          <BlockField />
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
