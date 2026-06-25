"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Search, X, Star, FileText, Bike, Tag, ShoppingBag } from "lucide-react";
import { search, getTotalCount } from "@/lib/search";
import { formatPrice } from "@/lib/utils";

const TABS = [
  { key: "all", label: "ทั้งหมด" },
  { key: "products", label: "สินค้า" },
  { key: "articles", label: "บทความ" },
  { key: "models", label: "รุ่นรถ" },
  { key: "categories", label: "หมวด" },
] as const;

type Tab = (typeof TABS)[number]["key"];

export default function SearchClient({ initialQuery }: { initialQuery: string }) {
  const [query, setQuery] = useState(initialQuery);
  const results = search(query.trim());
  const [tab, setTab] = useState<Tab>("all");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    const url = trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search";
    router.replace(url, { scroll: false });
  }, [query, router]);

  const total = getTotalCount(results);
  const hasQuery = query.trim().length > 0;

  const tabCounts: Record<Tab, number> = {
    all: total,
    products: results.products.length,
    articles: results.articles.length,
    models: results.models.length,
    categories: results.categories.length,
  };

  const showProducts = tab === "all" || tab === "products";
  const showArticles = tab === "all" || tab === "articles";
  const showModels = tab === "all" || tab === "models";
  const showCategories = tab === "all" || tab === "categories";

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      {/* Search Input */}
      <div className="relative mb-8">
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-500" size={22} />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ค้นหาสินค้า, รุ่นรถ, บทความ..."
          className="w-full bg-zinc-900 border border-zinc-700 focus:border-red-500 rounded-2xl pl-14 pr-12 py-5 text-white text-lg outline-none transition-colors placeholder:text-zinc-600"
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            className="absolute right-5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        )}
      </div>

      {/* Status */}
      {hasQuery && (
        <div className="text-zinc-500 text-sm mb-6">
          {total > 0 ? (
            <>พบ <span className="text-white font-semibold">{total} ผลลัพธ์</span> สำหรับ &ldquo;<span className="text-red-400">{query}</span>&rdquo;</>
          ) : (
            <>ไม่พบผลลัพธ์สำหรับ &ldquo;<span className="text-red-400">{query}</span>&rdquo;</>
          )}
        </div>
      )}

      {/* Tabs */}
      {hasQuery && total > 0 && (
        <div className="flex gap-2 mb-8 overflow-x-auto pb-1">
          {TABS.map(({ key, label }) => (
            tabCounts[key] > 0 || key === "all" ? (
              <button
                key={key}
                onClick={() => setTab(key)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  tab === key
                    ? "bg-red-500 text-white"
                    : "bg-zinc-900 border border-zinc-700 text-zinc-400 hover:text-white hover:border-zinc-500"
                }`}
              >
                {label}
                {tabCounts[key] > 0 && (
                  <span className={`ml-2 text-xs px-1.5 py-0.5 rounded-full ${tab === key ? "bg-red-600" : "bg-zinc-800 text-zinc-500"}`}>
                    {tabCounts[key]}
                  </span>
                )}
              </button>
            ) : null
          ))}
        </div>
      )}

      {/* Results */}
      {hasQuery && total > 0 && (
        <div className="space-y-8">
          {/* Products */}
          {showProducts && results.products.length > 0 && (
            <section>
              <h2 className="flex items-center gap-2 text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-4">
                <ShoppingBag size={14} className="text-red-400" /> สินค้า
              </h2>
              <div className="space-y-3">
                {results.products.map((p) => {
                  const cheapest = [...p.affiliateLinks].sort((a, b) => a.price - b.price)[0];
                  return (
                    <Link
                      key={p.id}
                      href={`/products/${p.slug}`}
                      className="flex items-center gap-4 bg-zinc-900 border border-zinc-800 hover:border-red-500/50 rounded-2xl p-4 transition-all group"
                    >
                      <div className="w-16 h-16 bg-zinc-800 rounded-xl flex-shrink-0 flex items-center justify-center text-2xl">🛒</div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-sm group-hover:text-red-400 transition-colors line-clamp-1 mb-1">
                          {p.name}
                        </div>
                        <div className="flex items-center gap-3 text-xs text-zinc-500">
                          <span className="flex items-center gap-1">
                            <Star size={10} className="fill-yellow-400 text-yellow-400" />
                            {p.rating}
                          </span>
                          <span>{p.brand.name}</span>
                          <span>{p.category.name}</span>
                        </div>
                      </div>
                      <div className="text-red-400 font-black text-lg flex-shrink-0">
                        {formatPrice(cheapest.price)}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}

          {/* Articles */}
          {showArticles && results.articles.length > 0 && (
            <section>
              <h2 className="flex items-center gap-2 text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-4">
                <FileText size={14} className="text-red-400" /> บทความ
              </h2>
              <div className="space-y-3">
                {results.articles.map((a) => (
                  <Link
                    key={a.id}
                    href={`/articles/${a.slug}`}
                    className="flex items-center gap-4 bg-zinc-900 border border-zinc-800 hover:border-red-500/50 rounded-2xl p-4 transition-all group"
                  >
                    <div className="w-16 h-16 bg-zinc-800 rounded-xl flex-shrink-0 flex items-center justify-center text-2xl">📝</div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm group-hover:text-red-400 transition-colors line-clamp-1 mb-1">
                        {a.title}
                      </div>
                      <div className="text-xs text-zinc-500 line-clamp-1">{a.excerpt}</div>
                    </div>
                    <div className="text-xs text-zinc-600 flex-shrink-0">{a.publishedAt}</div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Models */}
          {showModels && results.models.length > 0 && (
            <section>
              <h2 className="flex items-center gap-2 text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-4">
                <Bike size={14} className="text-red-400" /> รุ่นรถ
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {results.models.map((m) => (
                  <Link
                    key={m.id}
                    href={`/models/${m.slug}`}
                    className="bg-zinc-900 border border-zinc-800 hover:border-red-500/50 rounded-2xl p-4 text-center transition-all group"
                  >
                    <div className="text-3xl mb-2">🏍️</div>
                    <div className="text-sm font-semibold group-hover:text-red-400 transition-colors">{m.brand}</div>
                    <div className="text-xs text-zinc-400">{m.model}</div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Categories */}
          {showCategories && results.categories.length > 0 && (
            <section>
              <h2 className="flex items-center gap-2 text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-4">
                <Tag size={14} className="text-red-400" /> หมวดสินค้า
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {results.categories.map((c) => (
                  <Link
                    key={c.id}
                    href={`/categories/${c.slug}`}
                    className="bg-zinc-900 border border-zinc-800 hover:border-red-500/50 rounded-2xl p-4 flex items-center gap-3 transition-all group"
                  >
                    <span className="text-2xl">🔧</span>
                    <div>
                      <div className="text-sm font-semibold group-hover:text-red-400 transition-colors">{c.name}</div>
                      <div className="text-xs text-zinc-500">{c.description}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* Empty state */}
      {hasQuery && total === 0 && (
        <div className="text-center py-20">
          <div className="text-6xl mb-5">🔍</div>
          <p className="text-xl font-bold mb-2 text-zinc-300">ไม่พบสิ่งที่ค้นหา</p>
          <p className="text-zinc-600 text-sm mb-8">ลองค้นหาด้วยคำอื่น เช่น &ldquo;PCX&rdquo;, &ldquo;ท่อ&rdquo;, &ldquo;LED&rdquo;</p>
          <div className="flex flex-wrap justify-center gap-2">
            {["PCX 160", "NMAX 155", "ท่อ Yoshimura", "ไฟ LED"].map((s) => (
              <button
                key={s}
                onClick={() => setQuery(s)}
                className="bg-zinc-900 border border-zinc-700 hover:border-red-500/50 text-sm px-4 py-2 rounded-full transition-all hover:text-red-400"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Initial state */}
      {!hasQuery && (
        <div className="text-center py-12">
          <p className="text-zinc-600 text-sm mb-6">ลองค้นหา</p>
          <div className="flex flex-wrap justify-center gap-2">
            {["PCX 160", "NMAX 155", "ท่อ Yoshimura", "ไฟ LED", "กระจก Rizoma", "Honda ADV"].map((s) => (
              <button
                key={s}
                onClick={() => setQuery(s)}
                className="bg-zinc-900 border border-zinc-700 hover:border-red-500/50 text-sm px-4 py-2 rounded-full transition-all hover:text-red-400"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
