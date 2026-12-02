import type { Metadata } from "next";
import ClickSound from "@/components/ClickSound";
import { Inter, Amarante, IBM_Plex_Mono, VT323 } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const amarante = Amarante({
  variable: "--font-amarante",
  weight: "400",
  subsets: ["latin"],
});

/* Terminal type for the Projects section. Two faces, because one cannot
   do both jobs: VT323 is a genuine CRT bitmap face and is unreadable
   below ~18px, so it takes the display sizes only, and IBM Plex Mono —
   readable down to 9px — carries the body copy and every micro-label. */
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const vt323 = VT323({
  variable: "--font-vt323",
  weight: "400",
  subsets: ["latin"],
});

const TITLE = "Anika Jain | Full-stack AI Engineer";
const DESCRIPTION =
  "Anika Jain, full-stack AI engineer building AI agents, evals, RAG systems and full-stack products. Open to freelance projects and full-time roles.";

/* The link preview (WhatsApp, LinkedIn, X, Slack…). The picture itself
   is app/opengraph-image.jpg, and app/freelance/ has its own; Next adds
   the og:image tags. metadataBase makes those image URLs absolute,
   which every preview crawler requires. */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  /* One address per page, so ?ref= links and other variants count as
     the same page. /freelance sets its own. */
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Anika Jain",
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    /* suppressHydrationWarning: the freelance page sets data-cur on
       <html> before React loads, to pick ₹ or $ without a flash. */
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${amarante.variable} ${plexMono.variable} ${vt323.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {/* Renders nothing. Attaches the one delegated listener that
            gives every button and link on the site its click. */}
        <ClickSound />
        {children}
      </body>
    </html>
  );
}
