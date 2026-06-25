import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight, ExternalLink, Tag } from "lucide-react";
import { articles } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return {};
  return {
    title: `${article.title} — MotoMod`,
    description: article.excerpt,
  };
}

const platformStyle: Record<string, string> = {
  shopee: "bg-orange-500 hover:bg-orange-600",
  lazada: "bg-blue-600 hover:bg-blue-700",
  aliexpress: "bg-red-600 hover:bg-red-700",
  direct: "bg-green-600 hover:bg-green-700",
};

function renderContent(content: string) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let key = 0;

  for (const line of lines) {
    if (line.startsWith("## ")) {
      elements.push(<h2 key={key++} className="text-2xl font-black mt-10 mb-4 text-white">{line.slice(3)}</h2>);
    } else if (line.startsWith("### ")) {
      elements.push(<h3 key={key++} className="text-lg font-bold mt-6 mb-2 text-red-400">{line.slice(4)}</h3>);
    } else if (line.startsWith("- ")) {
      elements.push(
        <li key={key++} className="flex gap-2 text-zinc-300 text-sm leading-relaxed mb-1">
          <span className="text-red-500 mt-1">•</span>
          <span dangerouslySetInnerHTML={{ __html: line.slice(2).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>") }} />
        </li>
      );
    } else if (line.trim() === "") {
      elements.push(<div key={key++} className="h-2" />);
    } else if (line.trim()) {
      elements.push(
        <p key={key++} className="text-zinc-300 text-sm leading-relaxed mb-3"
          dangerouslySetInnerHTML={{ __html: line.replace(/\*\*(.+?)\*\*/g, "<strong class='text-white'>$1</strong>") }}
        />
      );
    }
  }
  return elements;
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  const related = articles.filter((a) => a.id !== article.id).slice(0, 2);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-zinc-500 mb-8">
        <Link href="/" className="hover:text-white transition-colors">หน้าแรก</Link>
        <ChevronRight size={14} />
        <Link href="/articles" className="hover:text-white transition-colors">บทความ</Link>
        <ChevronRight size={14} />
        <span className="text-zinc-300 line-clamp-1">{article.title}</span>
      </nav>

      <div className="grid lg:grid-cols-3 gap-10">
        {/* Main Content */}
        <article className="lg:col-span-2">
          {/* Header */}
          <div className="mb-8">
            <div className="flex flex-wrap gap-2 mb-4">
              {(article.tags ?? []).map((tag) => (
                <span key={tag} className="text-xs bg-zinc-800 text-zinc-400 px-3 py-1 rounded-full">
                  #{tag}
                </span>
              ))}
            </div>
            <h1 className="text-3xl md:text-4xl font-black leading-tight mb-4">{article.title}</h1>
            <p className="text-zinc-400 text-lg leading-relaxed mb-6">{article.excerpt}</p>
            <div className="flex items-center gap-3 text-sm text-zinc-500 pb-6 border-b border-zinc-800">
              <span>✍️ {article.author}</span>
              <span>·</span>
              <span>📅 {article.publishedAt}</span>
            </div>
          </div>

          {/* Cover */}
          <div className="aspect-video bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center text-7xl mb-10">
            🏍️
          </div>

          {/* Body */}
          <div className="prose-custom">
            {renderContent(article.content)}
          </div>
        </article>

        {/* Sidebar */}
        <aside className="space-y-6">
          {/* Products in this article */}
          {(article.products ?? []).length > 0 && (
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
              <h3 className="font-bold text-sm text-zinc-300 mb-4 flex items-center gap-2">
                <Tag size={14} className="text-red-400" />
                สินค้าที่กล่าวถึงในบทความ
              </h3>
              <div className="space-y-4">
                {(article.products ?? []).map((product) => {
                  const cheapest = [...product.affiliateLinks].sort((a, b) => a.price - b.price)[0];
                  return (
                    <div key={product.id} className="border border-zinc-800 rounded-xl overflow-hidden">
                      <div className="bg-zinc-800 h-32 flex items-center justify-center text-4xl">🛒</div>
                      <div className="p-4">
                        <Link
                          href={`/products/${product.slug}`}
                          className="font-semibold text-sm hover:text-red-400 transition-colors line-clamp-2 block mb-2"
                        >
                          {product.name}
                        </Link>
                        <div className="text-red-400 font-black text-lg mb-3">
                          {formatPrice(cheapest.price)}
                        </div>
                        <div className="space-y-2">
                          {[...product.affiliateLinks]
                            .sort((a, b) => a.price - b.price)
                            .map((link) => (
                              <a
                                key={link.platform}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer sponsored"
                                className={`flex items-center justify-between w-full px-3 py-2 rounded-lg text-white text-xs font-semibold transition-colors ${platformStyle[link.platform] ?? "bg-zinc-700 hover:bg-zinc-600"}`}
                              >
                                <span>{link.label ?? link.platform}</span>
                                <div className="flex items-center gap-1">
                                  <span>{formatPrice(link.price)}</span>
                                  <ExternalLink size={10} />
                                </div>
                              </a>
                            ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Related articles */}
          {related.length > 0 && (
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
              <h3 className="font-bold text-sm text-zinc-300 mb-4">บทความที่เกี่ยวข้อง</h3>
              <div className="space-y-4">
                {related.map((a) => (
                  <Link
                    key={a.id}
                    href={`/articles/${a.slug}`}
                    className="flex gap-3 group"
                  >
                    <div className="w-16 h-16 bg-zinc-800 rounded-lg flex-shrink-0 flex items-center justify-center text-xl">📝</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium group-hover:text-red-400 transition-colors line-clamp-2 leading-snug">
                        {a.title}
                      </p>
                      <p className="text-xs text-zinc-600 mt-1">{a.publishedAt}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
