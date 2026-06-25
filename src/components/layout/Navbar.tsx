"use client";

import Link from "next/link";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, Menu, X, Bike } from "lucide-react";

const navLinks = [
  { label: "หน้าแรก", href: "/" },
  { label: "ของแต่ง", href: "/categories" },
  { label: "แบรนด์", href: "/brands" },
  { label: "รุ่นรถ", href: "/models" },
  { label: "บทความ", href: "/articles" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  function openSearch() {
    setSearchOpen(true);
    setTimeout(() => inputRef.current?.focus(), 50);
  }

  function closeSearch() {
    setSearchOpen(false);
    setSearchQuery("");
  }

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q) {
      router.push(`/search?q=${encodeURIComponent(q)}`);
      closeSearch();
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") closeSearch();
  }

  return (
    <>
      <header className="sticky top-0 z-50 bg-black border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-black text-xl tracking-tight flex-shrink-0">
            <Bike className="text-red-500" size={28} />
            <span className="text-white">MOTO<span className="text-red-500">MOD</span></span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm text-zinc-400 hover:text-white transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Search + Mobile Menu */}
          <div className="flex items-center gap-3">
            <button
              onClick={openSearch}
              className="text-zinc-400 hover:text-white transition-colors"
              aria-label="ค้นหา"
            >
              <Search size={20} />
            </button>
            <button
              className="md:hidden text-zinc-400 hover:text-white"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-zinc-950 border-t border-zinc-800 px-4 py-4 flex flex-col gap-3">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="text-zinc-300 hover:text-white py-1"
              >
                {l.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* Search overlay */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start justify-center pt-24 px-4"
          onClick={(e) => { if (e.target === e.currentTarget) closeSearch(); }}
        >
          <div className="w-full max-w-2xl">
            <form onSubmit={handleSearchSubmit}>
              <div className="relative">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-500" size={22} />
                <input
                  ref={inputRef}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="ค้นหาสินค้า, รุ่นรถ, บทความ..."
                  className="w-full bg-zinc-900 border border-zinc-700 focus:border-red-500 rounded-2xl pl-14 pr-14 py-5 text-white text-lg outline-none transition-colors placeholder:text-zinc-600 shadow-2xl"
                />
                <button
                  type="button"
                  onClick={closeSearch}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            </form>

            <div className="mt-4 flex flex-wrap gap-2 px-1">
              <span className="text-xs text-zinc-600">แนะนำ:</span>
              {["PCX 160", "NMAX 155", "ท่อ Yoshimura", "ไฟ LED"].map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    router.push(`/search?q=${encodeURIComponent(s)}`);
                    closeSearch();
                  }}
                  className="text-xs bg-zinc-800 border border-zinc-700 hover:border-red-500/50 text-zinc-400 hover:text-red-400 px-3 py-1 rounded-full transition-all"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
