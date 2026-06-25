import Link from "next/link";
import { ChevronRight, Shield, Star, Truck, Wallet } from "lucide-react";
import ProductCard from "@/components/product/ProductCard";
import { products, categories, brands, bikeModels, articles } from "@/lib/mock-data";

const trustBadges = [
  { icon: Shield, label: "Verified Links", desc: "ลิงก์ตรวจสอบแล้ว" },
  { icon: Star, label: "Rating 4.9+", desc: "รีวิวจากผู้ใช้จริง" },
  { icon: Truck, label: "เปรียบเทียบราคา", desc: "จากทุกแพลตฟอร์ม" },
  { icon: Wallet, label: "ประหยัดสูงสุด", desc: "ราคาดีที่สุดในไทย" },
];

export default function HomePage() {
  const trending = products.filter((p) => p.isTrending);
  const featured = products.filter((p) => p.isFeatured);

  return (
    <>
      {/* Hero */}
      <section className="relative bg-zinc-950 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/30 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-4 py-20 md:py-32 grid md:grid-cols-2 gap-12 items-center relative">
          <div>
            <div className="inline-block bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold px-3 py-1 rounded-full mb-6">
              🏍️ รวมของแต่งครบจบในที่เดียว
            </div>
            <h1 className="text-5xl md:text-6xl font-black leading-tight mb-6">
              แต่งให้<span className="text-red-500">ยับ</span>
              <br />
              <span className="text-zinc-400 text-4xl md:text-5xl font-bold">ขับมันส์ ไม่เหมือนใคร</span>
            </h1>
            <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
              เปรียบเทียบราคาของแต่งมอเตอร์ไซค์จาก Shopee, Lazada และร้านค้าออนไลน์ทุกเจ้า
              ค้นหาตามรุ่นรถ ครบจบในที่เดียว
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/categories"
                className="bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                ช้อปเลยตอนนี้
              </Link>
              <Link
                href="/models"
                className="bg-zinc-800 hover:bg-zinc-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors border border-zinc-700"
              >
                ค้นหาตามรุ่นรถ
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {trustBadges.map(({ icon: Icon, label, desc }) => (
              <div key={label} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 hover:border-red-500/40 transition-colors">
                <Icon className="text-red-500 mb-3" size={24} />
                <div className="font-semibold text-sm text-white">{label}</div>
                <div className="text-zinc-500 text-xs mt-0.5">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bike Model Filter */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">ค้นหาตามรุ่นรถ</h2>
          <Link href="/models" className="text-red-400 text-sm flex items-center gap-1 hover:text-red-300">
            ดูทั้งหมด <ChevronRight size={16} />
          </Link>
        </div>
        <div className="flex flex-wrap gap-3">
          {bikeModels.map((m) => (
            <Link
              key={m.id}
              href={`/models/${m.slug}`}
              className="bg-zinc-900 border border-zinc-800 hover:border-red-500 text-sm px-4 py-2 rounded-full transition-all hover:text-red-400"
            >
              {m.brand} {m.model}
            </Link>
          ))}
        </div>
      </section>

      {/* Brands */}
      <section className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">แบรนด์ยอดนิยม</h2>
          <Link href="/brands" className="text-red-400 text-sm flex items-center gap-1 hover:text-red-300">
            ดูทั้งหมด <ChevronRight size={16} />
          </Link>
        </div>
        <div className="flex flex-wrap gap-4">
          {brands.map((b) => (
            <Link
              key={b.id}
              href={`/brands/${b.slug}`}
              className="bg-zinc-900 border border-zinc-800 hover:border-red-500/50 rounded-xl px-6 py-3 font-semibold text-zinc-300 hover:text-white transition-all"
            >
              {b.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">หมวดสินค้า</h2>
          <Link href="/categories" className="text-red-400 text-sm flex items-center gap-1 hover:text-red-300">
            ดูทั้งหมด <ChevronRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}`}
              className="bg-zinc-900 border border-zinc-800 hover:border-red-500/50 rounded-2xl p-4 text-center transition-all group"
            >
              <div className="w-12 h-12 bg-zinc-800 rounded-xl mx-auto mb-3 group-hover:bg-red-500/10 transition-colors flex items-center justify-center text-2xl">
                🔧
              </div>
              <div className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">
                {cat.name}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending Products */}
      <section className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">🔥 Trending ขายดี</h2>
          <Link href="/categories" className="text-red-400 text-sm flex items-center gap-1 hover:text-red-300">
            ดูทั้งหมด <ChevronRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {trending.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">⭐ สินค้าแนะนำ</h2>
          <Link href="/categories" className="text-red-400 text-sm flex items-center gap-1 hover:text-red-300">
            ดูทั้งหมด <ChevronRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Articles */}
      <section className="max-w-7xl mx-auto px-4 py-4 mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">📝 บทความล่าสุด</h2>
          <Link href="/articles" className="text-red-400 text-sm flex items-center gap-1 hover:text-red-300">
            ดูทั้งหมด <ChevronRight size={16} />
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {articles.map((a) => (
            <Link
              key={a.id}
              href={`/articles/${a.slug}`}
              className="bg-zinc-900 border border-zinc-800 hover:border-red-500/50 rounded-2xl overflow-hidden flex gap-4 p-4 transition-all group"
            >
              <div className="w-24 h-24 bg-zinc-800 rounded-xl flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="text-xs text-zinc-500 mb-1">{a.publishedAt}</div>
                <h3 className="font-semibold text-sm text-white group-hover:text-red-400 transition-colors line-clamp-2 mb-1">
                  {a.title}
                </h3>
                <p className="text-zinc-500 text-xs line-clamp-2">{a.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
