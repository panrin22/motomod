import Link from "next/link";
import { categories, products } from "@/lib/mock-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "หมวดสินค้าทั้งหมด — MotoMod",
  description: "เลือกดูของแต่งมอเตอร์ไซค์ตามหมวดหมู่ ท่อไอเสีย ชุดไฟ กระจก ล้อ และอื่นๆ",
};

const categoryEmoji: Record<string, string> = {
  exhaust: "💨",
  lights: "💡",
  mirrors: "🔲",
  wheels: "⚙️",
  bodykit: "🎨",
  seat: "🪑",
};

export default function CategoriesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-10">
        <h1 className="text-4xl font-black mb-3">หมวดสินค้าทั้งหมด</h1>
        <p className="text-zinc-400">เลือกหมวดที่ต้องการเพื่อดูของแต่งที่ใช่สำหรับคุณ</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-6">
        {categories.map((cat) => {
          const count = products.filter((p) => p.category.id === cat.id).length;
          return (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}`}
              className="bg-zinc-900 border border-zinc-800 hover:border-red-500/50 rounded-2xl p-8 transition-all group"
            >
              <div className="text-5xl mb-5">{categoryEmoji[cat.slug] ?? "🔧"}</div>
              <h2 className="text-xl font-bold mb-2 group-hover:text-red-400 transition-colors">
                {cat.name}
              </h2>
              <p className="text-zinc-500 text-sm mb-4">{cat.description}</p>
              <div className="text-xs text-zinc-600 font-medium">
                {count > 0 ? `${count} สินค้า` : "เร็วๆ นี้"}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
