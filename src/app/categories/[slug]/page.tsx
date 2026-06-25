import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { categories, products } from "@/lib/mock-data";
import ProductCard from "@/components/product/ProductCard";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) return {};
  return {
    title: `${cat.name} — MotoMod`,
    description: cat.description,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) notFound();

  const catProducts = products.filter((p) => p.category.slug === slug);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-zinc-500 mb-8">
        <Link href="/" className="hover:text-white transition-colors">หน้าแรก</Link>
        <ChevronRight size={14} />
        <Link href="/categories" className="hover:text-white transition-colors">ของแต่ง</Link>
        <ChevronRight size={14} />
        <span className="text-zinc-300">{cat.name}</span>
      </nav>

      <div className="mb-10">
        <h1 className="text-4xl font-black mb-3">{cat.name}</h1>
        <p className="text-zinc-400">{cat.description} · {catProducts.length} สินค้า</p>
      </div>

      {/* Other Categories */}
      <div className="flex flex-wrap gap-2 mb-10">
        {categories.map((c) => (
          <Link
            key={c.id}
            href={`/categories/${c.slug}`}
            className={`text-sm px-4 py-2 rounded-full border transition-all ${
              c.slug === slug
                ? "bg-red-500 border-red-500 text-white"
                : "bg-zinc-900 border-zinc-700 text-zinc-400 hover:border-red-500/50 hover:text-white"
            }`}
          >
            {c.name}
          </Link>
        ))}
      </div>

      {catProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {catProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24 text-zinc-600">
          <div className="text-5xl mb-4">🔧</div>
          <p className="text-lg font-semibold mb-2">กำลังเพิ่มสินค้าหมวดนี้</p>
          <p className="text-sm">กลับมาใหม่เร็วๆ นี้ครับ</p>
        </div>
      )}
    </div>
  );
}
