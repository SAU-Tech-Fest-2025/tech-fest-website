import "../styles/globals.css";
import "../styles/noise.css";

import Scene from "../components/three/Scene";
import Cursor from "../components/animations/Cursor";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="relative z-10">
        <Scene />
        <Navbar />
        <Cursor />
        {children}
        <Footer />
      </body>
    </html>
  );
}