import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rafat-ai-literacy-club1.onrender.com"),

  title: {
    default: "Rafat AI Literacy Club | Learn AI. Build Responsibly.",
    template: "%s | Rafat AI Literacy Club",
  },

  description:
    "Rafat AI Literacy Club is a student-led initiative making artificial intelligence education accessible, understandable and responsible.",

  applicationName: "Rafat AI Literacy Club",

  openGraph: {
    title: "Rafat AI Literacy Club",
    description:
      "Making Artificial Intelligence easier to understand, explore and use responsibly.",
    siteName: "Rafat AI Literacy Club",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
