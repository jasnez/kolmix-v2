import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
const dmSerif = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "KolMix – Začini, supe, dresing",
  description: "KolMix – 27 godina tradicije. Začinite svoj život.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bs" className={`${dmSans.variable} ${dmSerif.variable}`}>
      <body className="min-h-screen bg-body-gradient bg-kolmix-light font-sans">
        {children}
      </body>
    </html>
  );
}
