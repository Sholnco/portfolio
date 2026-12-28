import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  icons: {
    icon: "/profile-loading.png",
    shortcut: "/profile-loading.png",
    apple: "/profile-loading.png",
  },
  metadataBase: new URL("https://matthewolushola.vercel.app"),
  title: "Matthew Olushola Oke | Biomedical Technology & Research",
  description:
    "Biomedical Scientist and Engineer specializing in Biotechnology, Biomedical AI, Bioinformatics, Data Science, and Software Engineering. B.Sc. Microbiology, PGD Biomedical Engineering, B.Sc. Computer Science (in progress).",
  keywords: [
    "Biomedical Scientist",
    "Biomedical Engineer",
    "Biomedical AI",
    "Bioinformatics",
    "Computational Biology",
    "Machine Learning",
    "Computer Vision",
    "Python Developer",
    "Biotechnology",
    "Lagos Nigeria",
  ],
  authors: [{ name: "Matthew Olushola Oke" }],
  openGraph: {
    images: [{ url: "/images/profile-banner.png", width: 1200, height: 630, alt: "Matthew Olushola Oke - Biomedical Scientist & Engineer" }],
    title: "Matthew Olushola Oke | Biomedical Technology & Research",
    description:
      "Biomedical Technology & Research portfolio: wet-lab research, software & AI/ML engineering, bioinformatics & computational biology.",
    url: "https://matthewolushola.vercel.app",
    siteName: "Matthew Olushola Oke Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Matthew Olushola Oke | Biomedical Technology & Research",
    description:
      "Biomedical Technology & Research portfolio: wet-lab research, software & AI/ML engineering, bioinformatics & computational biology.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} overflow-x-hidden bg-[#080d18] text-slate-200 antialiased`}>
        <LoadingScreen />
        {children}
        <Footer />
      </body>
    </html>
  );
}