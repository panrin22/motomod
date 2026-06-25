import Link from "next/link";
import { Star, ShoppingBag } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types";

const platformColors: Record<string, string> = {
  shopee: "bg-orange-500 hover:bg-orange-600",
  lazada: "bg-blue-600 hover:bg-blue-700",
  aliexpress: "bg-red-600 hover:bg-red-700",
  direct: "bg-green-600 hover:bg-green-700",
};

export default function ProductCard({ product }: { product: Product }) {
  const cheapest = product.affiliateLinks.sort((a, b) => a.price - b.price)[0];

  return (
    <div className="bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 hover:border-red-500/50 transition-all group">
      <Link href={`/products/${product.slug}`}>
        <div className="aspect-square bg-zinc-800 relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center text-zinc-600">
            <ShoppingBag size={48} />
          </div>
          {product.isTrending && (
            <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
              🔥 Trending
            </span>
          )}
        </div>
      </Link>
      <div className="p-4">
        <Link href={`/products/${product.slug}`}>
          <h3 className="text-white font-semibold text-sm leading-tight mb-1 group-hover:text-red-400 transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-1 mb-3">
          <Star size={12} className="fill-yellow-400 text-yellow-400" />
          <span className="text-yellow-400 text-xs font-medium">{product.rating}</span>
          <span className="text-zinc-600 text-xs">({product.reviewCount})</span>
        </div>
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-xs text-zinc-500">ราคาเริ่มต้น</div>
            <div className="text-red-400 font-bold text-lg">{formatPrice(cheapest.price)}</div>
          </div>
          <div className="text-xs text-zinc-500">{product.affiliateLinks.length} แพลตฟอร์ม</div>
        </div>
        <div className="flex gap-2">
          {product.affiliateLinks.slice(0, 2).map((link) => (
            <a
              key={link.platform}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className={`flex-1 text-center text-white text-xs font-medium py-2 rounded-lg transition-colors ${platformColors[link.platform] ?? "bg-zinc-700 hover:bg-zinc-600"}`}
            >
              {link.label ?? link.platform}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
