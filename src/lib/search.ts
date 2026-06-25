import { products, articles, bikeModels, categories } from "./mock-data";
import type { Product, Article, BikeModel, Category } from "@/types";

export type SearchResults = {
  products: Product[];
  articles: Article[];
  models: BikeModel[];
  categories: Category[];
};

function normalize(text: string) {
  return text.toLowerCase().trim();
}

function matches(query: string, ...fields: (string | undefined)[]) {
  const q = normalize(query);
  return fields.some((f) => f && normalize(f).includes(q));
}

export function search(query: string): SearchResults {
  if (!query.trim()) {
    return { products: [], articles: [], models: [], categories: [] };
  }

  return {
    products: products.filter((p) =>
      matches(
        query,
        p.name,
        p.description,
        p.brand.name,
        p.category.name,
        ...(p.tags ?? []),
        ...p.compatibleModels.map((m) => `${m.brand} ${m.model}`)
      )
    ),

    articles: articles.filter((a) =>
      matches(query, a.title, a.excerpt, ...(a.tags ?? []))
    ),

    models: bikeModels.filter((m) =>
      matches(query, m.brand, m.model, `${m.brand} ${m.model}`)
    ),

    categories: categories.filter((c) =>
      matches(query, c.name, c.description)
    ),
  };
}

export function getTotalCount(results: SearchResults) {
  return (
    results.products.length +
    results.articles.length +
    results.models.length +
    results.categories.length
  );
}
