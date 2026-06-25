import Link from "next/link";
import { articles } from "@/lib/mock-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "บทความและรีวิวของแต่งมอเตอร์ไซค์ — MotoMod",
  description: "รีวิวของแต่ง คู่มือติดตั้ง และไกด์เลือกซื้อของแต่งมอเตอร์ไซค์ทุกรุ่น",
};

const allTags = Array.from(new Set(articles.flatMap((a) => a.tags ?? [])));

export default function ArticlesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-10">
        <h1 className="text-4xl font-black mb-3">บทความและรีวิว</h1>
        <p className="text-zinc-400">คู่มือเลือกซื้อ รีวิวของแต่ง และเทคนิคดูแลรถ</p>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-10">
        <span className="text-sm bg-red-500 text-white px-4 py-2 rounded-full font-medium">ทั้งหมด</span>
        {allTags.map((tag) => (
          <span
            key={tag}
            className="text-sm bg-zinc-900 border border-zinc-700 text-zinc-400 px-4 py-2 rounded-full cursor-pointer hover:border-red-500/50 hover:text-white transition-all"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Featured article */}
      {articles[0] && (
        <Link
          href={`/articles/${articles[0].slug}`}
          className="block bg-zinc-900 border border-zinc-800 hover:border-red-500/50 rounded-3xl overflow-hidden mb-8 transition-all group"
        >
          <div className="grid md:grid-cols-2">
            <div className="aspect-video md:aspect-auto bg-zinc-800 min-h-48 flex items-center justify-center text-6xl">
              🏍️
            </div>
            <div className="p-8 flex flex-col justify-center">
              <div className="flex gap-2 mb-4">
                <span className="text-xs bg-red-500/20 text-red-400 border border-red-500/30 px-3 py-1 rounded-full font-semibold">
                  บทความแนะนำ
                </span>
              </div>
              <h2 className="text-2xl font-black mb-3 group-hover:text-red-400 transition-colors leading-tight">
                {articles[0].title}
              </h2>
              <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                {articles[0].excerpt}
              </p>
              <div className="flex items-center gap-3 text-xs text-zinc-500">
                <span>✍️ {articles[0].author}</span>
                <span>·</span>
                <span>📅 {articles[0].publishedAt}</span>
              </div>
            </div>
          </div>
        </Link>
      )}

      {/* Article grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.slice(1).map((article) => (
          <Link
            key={article.id}
            href={`/articles/${article.slug}`}
            className="bg-zinc-900 border border-zinc-800 hover:border-red-500/50 rounded-2xl overflow-hidden transition-all group flex flex-col"
          >
            <div className="aspect-video bg-zinc-800 flex items-center justify-center text-5xl">
              📝
            </div>
            <div className="p-5 flex flex-col flex-1">
              <div className="flex flex-wrap gap-1 mb-3">
                {(article.tags ?? []).slice(0, 2).map((tag) => (
                  <span key={tag} className="text-xs text-zinc-500 bg-zinc-800 px-2 py-0.5 rounded-full">
                    #{tag}
                  </span>
                ))}
              </div>
              <h3 className="font-bold text-base mb-2 group-hover:text-red-400 transition-colors leading-snug line-clamp-2 flex-1">
                {article.title}
              </h3>
              <p className="text-zinc-500 text-xs leading-relaxed line-clamp-2 mb-4">
                {article.excerpt}
              </p>
              <div className="flex items-center gap-2 text-xs text-zinc-600 pt-3 border-t border-zinc-800">
                <span>{article.author}</span>
                <span>·</span>
                <span>{article.publishedAt}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {articles.length === 0 && (
        <div className="text-center py-24 text-zinc-600">
          <div className="text-5xl mb-4">📝</div>
          <p className="text-lg font-semibold">กำลังเตรียมบทความ</p>
        </div>
      )}
    </div>
  );
}
