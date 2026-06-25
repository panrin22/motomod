import { notFound } from "next/navigation";
import Link from "next/link";
import { Star, ShoppingBag, ExternalLink, ChevronRight, Tag, Bike } from "lucide-react";
import { products } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";
import ProductCard from "@/components/product/ProductCard";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return {};
  return {
    title: `${product.name} — MotoMod`,
    description: product.description,
  };
}

const platformLabel: Record<string, string> = {
  shopee: "Shopee",
  lazada: "Lazada",
  aliexpress: "AliExpress",
  direct: "ร้านโดยตรง",
};

const platformStyle: Record<string, string> = {
  shopee: "bg-orange-500 hover:bg-orange-600 border-orange-500",
  lazada: "bg-blue-600 hover:bg-blue-700 border-blue-600",
  aliexpress: "bg-red-600 hover:bg-red-700 border-red-600",
  direct: "bg-green-600 hover:bg-green-700 border-green-600",
};

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  const cheapest = [...product.affiliateLinks].sort((a, b) => a.price - b.price)[0];
  const related = products.filter((p) => p.id !== product.id && p.category.id === product.category.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-zinc-500 mb-8">
        <Link href="/" className="hover:text-white transition-colors">หน้าแรก</Link>
        <ChevronRight size={14} />
        <Link href="/categories" className="hover:text-white transition-colors">ของแต่ง</Link>
        <ChevronRight size={14} />
        <Link href={`/categories/${product.category.slug}`} className="hover:text-white transition-colors">
          {product.category.name}
        </Link>
        <ChevronRight size={14} />
        <span className="text-zinc-300 line-clamp-1">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-12 mb-16">
        {/* Image */}
        <div className="aspect-square bg-zinc-900 rounded-3xl border border-zinc-800 flex items-center justify-center">
          <ShoppingBag size={96} className="text-zinc-700" />
        </div>

        {/* Info */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs bg-zinc-800 text-zinc-400 px-3 py-1 rounded-full">
              {product.category.name}
            </span>
            <span className="text-xs bg-zinc-800 text-zinc-400 px-3 py-1 rounded-full">
              {product.brand.name}
            </span>
            {product.isTrending && (
              <span className="text-xs bg-red-500/20 text-red-400 border border-red-500/30 px-3 py-1 rounded-full font-semibold">
                🔥 Trending
              </span>
            )}
          </div>

          <h1 className="text-3xl font-black mb-4 leading-tight">{product.name}</h1>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center gap-1">
              {[1,2,3,4,5].map((i) => (
                <Star
                  key={i}
                  size={16}
                  className={i <= Math.round(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-zinc-700"}
                />
              ))}
            </div>
            <span className="font-semibold text-yellow-400">{product.rating}</span>
            <span className="text-zinc-500 text-sm">({product.reviewCount} รีวิว)</span>
          </div>

          <p className="text-zinc-400 leading-relaxed mb-8">{product.description}</p>

          {/* Compatible Models */}
          {product.compatibleModels.length > 0 && (
            <div className="mb-8">
              <div className="flex items-center gap-2 text-sm font-semibold text-zinc-300 mb-3">
                <Bike size={16} className="text-red-400" />
                รุ่นรถที่ใส่ได้
              </div>
              <div className="flex flex-wrap gap-2">
                {product.compatibleModels.map((m) => (
                  <Link
                    key={m.id}
                    href={`/models/${m.slug}`}
                    className="text-xs bg-zinc-900 border border-zinc-700 hover:border-red-500/50 px-3 py-1.5 rounded-full transition-colors"
                  >
                    {m.brand} {m.model}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Price + Buy */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-zinc-500 text-sm">ราคาเริ่มต้น</span>
            </div>
            <div className="text-4xl font-black text-red-400 mb-6">
              {formatPrice(cheapest.price)}
            </div>

            <div className="space-y-3">
              <div className="text-xs text-zinc-500 font-semibold uppercase tracking-wider mb-2">
                เลือกซื้อจาก {product.affiliateLinks.length} แพลตฟอร์ม
              </div>
              {[...product.affiliateLinks]
                .sort((a, b) => a.price - b.price)
                .map((link) => (
                  <a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className={`flex items-center justify-between w-full px-5 py-4 rounded-xl text-white font-semibold border transition-colors ${platformStyle[link.platform] ?? "bg-zinc-700 hover:bg-zinc-600 border-zinc-700"}`}
                  >
                    <div className="flex items-center gap-3">
                      <Tag size={16} />
                      <span>{platformLabel[link.platform] ?? link.platform}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-black">{formatPrice(link.price)}</span>
                      <ExternalLink size={14} className="opacity-70" />
                    </div>
                  </a>
                ))}
            </div>

            <p className="text-xs text-zinc-600 mt-4 text-center">
              * ราคาอาจเปลี่ยนแปลงตามโปรโมชั่นของแต่ละร้าน
            </p>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold mb-6">สินค้าที่เกี่ยวข้อง</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
