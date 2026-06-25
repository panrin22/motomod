import { Suspense } from "react";
import SearchClient from "./SearchClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ค้นหา — MotoMod",
};

type Props = { searchParams: Promise<{ q?: string }> };

export default async function SearchPage({ searchParams }: Props) {
  const { q = "" } = await searchParams;
  return (
    <Suspense>
      <SearchClient initialQuery={q} />
    </Suspense>
  );
}
