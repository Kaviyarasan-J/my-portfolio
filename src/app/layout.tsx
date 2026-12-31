import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { PORTFOLIO } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(PORTFOLIO.siteUrl),
  title: {
    default: `${PORTFOLIO.name} — ${PORTFOLIO.role}`,
    template: `%s · ${PORTFOLIO.name}`,
  },
  description: PORTFOLIO.intro,
  keywords: [
    PORTFOLIO.name,
    "Software Engineer",
    "Web Developer",
    "Portfolio",
    PORTFOLIO.domain,
  ],
  authors: [{ name: PORTFOLIO.name, url: PORTFOLIO.siteUrl }],
  creator: PORTFOLIO.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PORTFOLIO.siteUrl,
    siteName: PORTFOLIO.name,
    title: `${PORTFOLIO.name} — ${PORTFOLIO.role}`,
    description: PORTFOLIO.intro,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PORTFOLIO.name} — ${PORTFOLIO.role}`,
    description: PORTFOLIO.intro,
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf9f6" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0e0d" },
  ],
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
      className={`${inter.variable} ${newsreader.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
