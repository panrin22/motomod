import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { bikeModels, products } from "@/lib/mock-data";
import ProductCard from "@/components/product/ProductCard";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const model = bikeModels.find((m) => m.slug === slug);
  if (!model) return {};
  return {
    title: `ของแต่ง ${model.brand} ${model.model} — MotoMod`,
    description: `รวมของแต่งสำหรับ ${model.brand} ${model.model} ทั้งหมด ท่อ ไฟ กระจก ล้อ ชุดสี เปรียบเทียบราคาจากทุกแพลตฟอร์ม`,
  };
}

export default async function ModelPage({ params }: Props) {
  const { slug } = await params;
  const model = bikeModels.find((m) => m.slug === slug);
  if (!model) notFound();

  const modelProducts = products.filter((p) =>
    p.compatibleModels.some((m) => m.slug === slug)
  );

  const otherModels = bikeModels.filter((m) => m.brand === model.brand && m.slug !== slug);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-zinc-500 mb-8">
        <Link href="/" className="hover:text-white transition-colors">หน้าแรก</Link>
        <ChevronRight size={14} />
        <Link href="/models" className="hover:text-white transition-colors">รุ่นรถ</Link>
        <ChevronRight size={14} />
        <span className="text-zinc-300">{model.brand} {model.model}</span>
      </nav>

      {/* Header */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 mb-10 flex items-center gap-8">
        <div className="text-7xl">🏍️</div>
        <div>
          <div className="text-zinc-500 text-sm font-medium mb-1">{model.brand}</div>
          <h1 className="text-4xl font-black mb-2">{model.model}</h1>
          <div className="text-zinc-400 text-sm">
            พบ <span className="text-red-400 font-bold">{modelProducts.length} สินค้า</span> ที่ใส่ได้
          </div>
        </div>
      </div>

      {/* Other models of same brand */}
      {otherModels.length > 0 && (
        <div className="mb-8">
          <div className="text-sm text-zinc-500 mb-3">รุ่นอื่นของ {model.brand}</div>
          <div className="flex flex-wrap gap-2">
            {otherModels.map((m) => (
              <Link
                key={m.id}
                href={`/models/${m.slug}`}
                className="text-sm bg-zinc-900 border border-zinc-700 hover:border-red-500/50 px-4 py-2 rounded-full transition-all hover:text-red-400"
              >
                {m.model}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Products */}
      {modelProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {modelProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24 text-zinc-600">
          <div className="text-5xl mb-4">🏍️</div>
          <p className="text-lg font-semibold mb-2">กำลังรวบรวมสินค้าสำหรับรุ่นนี้</p>
          <p className="text-sm">กลับมาใหม่เร็วๆ นี้ครับ</p>
          <Link href="/categories" className="inline-block mt-6 bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm">
            ดูสินค้าทั้งหมด
          </Link>
        </div>
      )}
    </div>
  );
}
