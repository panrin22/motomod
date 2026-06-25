import Link from "next/link";
import { bikeModels } from "@/lib/mock-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ค้นหาของแต่งตามรุ่นรถ — MotoMod",
  description: "เลือกรุ่นมอเตอร์ไซค์ของคุณ แล้วดูของแต่งที่ใส่ได้ทั้งหมด",
};

export default function ModelsPage() {
  const byBrand = bikeModels.reduce<Record<string, typeof bikeModels>>((acc, m) => {
    if (!acc[m.brand]) acc[m.brand] = [];
    acc[m.brand].push(m);
    return acc;
  }, {});

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-10">
        <h1 className="text-4xl font-black mb-3">ค้นหาตามรุ่นรถ</h1>
        <p className="text-zinc-400">เลือกรุ่นมอเตอร์ไซค์เพื่อดูของแต่งที่เข้ากันได้</p>
      </div>

      <div className="space-y-10">
        {Object.entries(byBrand).map(([brand, models]) => (
          <div key={brand}>
            <h2 className="text-2xl font-bold mb-5 flex items-center gap-3">
              <span className="text-red-500">🏍️</span> {brand}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {models.map((m) => (
                <Link
                  key={m.id}
                  href={`/models/${m.slug}`}
                  className="bg-zinc-900 border border-zinc-800 hover:border-red-500/50 rounded-2xl p-6 transition-all group text-center"
                >
                  <div className="text-4xl mb-4">🏍️</div>
                  <div className="font-bold text-lg group-hover:text-red-400 transition-colors">
                    {m.model}
                  </div>
                  {m.year && (
                    <div className="text-zinc-500 text-sm mt-1">ปี {m.year}</div>
                  )}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
