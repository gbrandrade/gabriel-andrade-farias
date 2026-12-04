import type { Metadata } from "next";
import { Source_Serif_4 } from "next/font/google";
import "./globals.css";

const serif = Source_Serif_4({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Gabriel Andrade Farias",
  description: "Developer based in Lages, Santa Catarina, Brazil.",
};

export default function RootLayout({
                                     children,
                                   }: {
  children: React.ReactNode;
}) {
  return (
      <html lang="en">
      <body className={serif.className}>{children}</body>
      </html>
  );
}