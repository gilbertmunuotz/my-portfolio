import type { Metadata, Viewport } from "next";
import "@/app/globals.css";
import { ThemeProvider } from "@/components/theme-provider"
import { MotionProvider } from "@/components/motion-provider"
import { GeistMono } from "geist/font/mono"
import { GeistSans } from "geist/font/sans"
import { Instrument_Serif } from "next/font/google"
import Script from "next/script"

// Display serif: used selectively (name, major section headings).
// Instrument Serif ships a single weight (400) plus an italic.
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Gilbert Munuo | Full-Stack Developer",
  description: "Full-stack developer specializing in scalable web and mobile applications.",
  keywords: [
    "Gilbert Munuo",
    "Full Stack Developer Tanzania",
    "Next.js Developer",
    "React Native Developer",
    "Software Engineer Tanzania",
  ],
  authors: [{ name: "Gilbert Munuo" }],
  creator: "Gilbert Munuo",
  metadataBase: new URL("https://gilbertmunuotz.com"),
  openGraph: {
    title: "Gilbert Munuo | Full-Stack Developer",
    description: "Full-stack developer specializing in scalable web and mobile applications.",
    url: "https://gilbertmunuotz.com",
    siteName: "Gilbert Munuo's Portfolio",
    type: "website",
    images: [
      {
        url: "/me-1200.jpg",
        width: 1200,
        height: 630,
        alt: "Gilbert Munuo - Full Stack Developer"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Gilbert Munuo | Full-Stack Developer",
    description: "Full-stack developer specializing in scalable web and mobile applications.",
    images: ["/me-1200.jpg"]
  },
};

// Colors the mobile browser UI (address bar) to match the page background.
// Note: this follows the OS color scheme, not the in-page theme toggle.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF9F5" },
    { media: "(prefers-color-scheme: dark)", color: "#1F1E1D" },
  ],
};

export default function RootLayout({ children, }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <MotionProvider>{children}</MotionProvider>
        </ThemeProvider>

        <Script
          id="person-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Gilbert Munuo",
              jobTitle: "Full Stack Developer",
              url: "https://gilbertmunuotz.com",
              sameAs: [
                "https://github.com/gilbertmunuotz",
                "https://x.com/gilbertmunuotz",
                "https://instagram.com/gilbertmunuotz"
              ],
            }),
          }}
        />

      </body>
    </html>
  );
}