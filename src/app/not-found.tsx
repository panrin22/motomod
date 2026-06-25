import Link from "next/link";
import { Home, Search, ChevronRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="text-8xl font-black text-zinc-800 mb-2 select-none">404</div>
      <div className="text-6xl mb-6">🏍️</div>
      <h1 className="text-2xl font-black mb-3 text-white">ไม่พบหน้านี้</h1>
      <p className="text-zinc-500 mb-10 max-w-sm leading-relaxed">
        หน้าที่คุณหาอาจถูกย้าย ลบ หรือ URL ไม่ถูกต้อง
      </p>

      <div className="flex flex-wrap gap-3 justify-center">
        <Link
          href="/"
          className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
        >
          <Home size={16} />
          กลับหน้าแรก
        </Link>
        <Link
          href="/search"
          className="flex items-center gap-2 bg-zinc-900 border border-zinc-700 hover:border-zinc-500 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
        >
          <Search size={16} />
          ค้นหาสินค้า
        </Link>
      </div>

      <div className="mt-12 flex flex-wrap justify-center gap-4 text-sm text-zinc-600">
        {[
          { label: "ของแต่ง", href: "/categories" },
          { label: "รุ่นรถ", href: "/models" },
          { label: "บทความ", href: "/articles" },
        ].map((l) => (
          <Link key={l.href} href={l.href} className="flex items-center gap-1 hover:text-red-400 transition-colors">
            {l.label} <ChevronRight size={14} />
          </Link>
        ))}
      </div>
    </div>
  );
}
