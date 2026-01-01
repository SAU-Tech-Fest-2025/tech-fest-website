import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google"; // Import Fonts
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
const orbitron = Orbitron({ subsets: ["latin"], variable: "--font-orbitron" });

export const metadata: Metadata = {
  title: "SAU Tech Fest 2025",
  description: "The biggest innovation fest at South Asian University",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${orbitron.variable} bg-black text-white`}>
        {children}
      </body>
    </html>
  );
}