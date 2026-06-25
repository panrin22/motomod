import type { Metadata } from "next";
import { Noto_Sans_Thai } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CookieBanner from "@/components/ui/CookieBanner";

const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-thai",
});

export const metadata: Metadata = {
  title: "MotoMod — รวมของแต่งมอเตอร์ไซค์ เช็คราคาจากทุกแพลตฟอร์ม",
  description: "รวมของแต่งมอเตอร์ไซค์คุณภาพสูง ค้นหา เช็คราคา เปรียบเทียบจาก Shopee, Lazada และร้านค้าออนไลน์ทุกเจ้า ครบจบในที่เดียว",
  keywords: ["ของแต่งมอเตอร์ไซค์", "แต่งรถ", "อะไหล่แต่ง", "ท่อแต่ง", "PCX", "NMAX"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <body className={`${notoSansThai.variable} font-sans bg-zinc-950 text-white antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
