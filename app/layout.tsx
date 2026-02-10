import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ParticlesBg from "./components/ParticlesBg";

export const metadata = {
  title: "Masoom | Portfolio",
  description: "Animated Developer Portfolio",
  icons:{
    icon: '/icon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="relative text-white overflow-x-hidden">
        <ParticlesBg />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
