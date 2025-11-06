import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KELOMPOK_3",
  description: "SKINCARE WEEKLY.",
  keywords: ["Z.ai", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "AI development", "React"],
  authors: [{ name: "Z.ai Team" }],
  icons: {
    icon: "https://fiverr-res.cloudinary.com/images/q_auto,f_auto/gigs/125396872/original/abc3df2c178a6ee9e5b0cad41a69b49c4831a61f/make-a-meme-create-logo-or-do-some-simple-photoshop.png",
  },
  openGraph: {
    title: "KELOMPOK_3",
    description: "SKINCARES",
    url: "https://chat.z.ai",
    siteName: "KEL3",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
