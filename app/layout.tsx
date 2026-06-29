import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Pixel Studio — Creative Design Agency",
    template: "%s | Pixel Studio",
  },
  description:
    "We build beautiful digital products — UI/UX design, web development, branding, and digital marketing for forward-thinking businesses.",
  keywords: [
    "design agency",
    "UI/UX design",
    "web development",
    "branding",
    "digital marketing",
    "Next.js",
    "React",
  ],
  authors: [{ name: "Pixel Studio" }],
  metadataBase: new URL("https://pixel-studio.vercel.app"),
  openGraph: {
    title: "Pixel Studio — Creative Design Agency",
    description:
      "We build beautiful digital products — UI/UX design, web development, and branding.",
    type: "website",
    locale: "en_US",
    siteName: "Pixel Studio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pixel Studio — Creative Design Agency",
    description: "We build beautiful digital products.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable}`}
    >
      <body className="font-sans bg-[#0a0a0f] text-white dark:bg-[#0a0a0f] dark:text-white transition-colors duration-300">
        <ThemeProvider>
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
