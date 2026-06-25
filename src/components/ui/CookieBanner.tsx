"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("cookie-consent");
    if (!accepted) setVisible(true);
  }, []);

  function accept() {
    localStorage.setItem("cookie-consent", "accepted");
    setVisible(false);
  }

  function decline() {
    localStorage.setItem("cookie-consent", "declined");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4">
      <div className="max-w-4xl mx-auto bg-zinc-900 border border-zinc-700 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-2xl">
        <div className="flex-1 text-sm text-zinc-400 leading-relaxed">
          🍪 เว็บไซต์นี้ใช้ Cookies เพื่อปรับปรุงประสบการณ์ใช้งานและแสดงโฆษณาที่เกี่ยวข้อง{" "}
          <Link href="/privacy-policy" className="text-red-400 hover:text-red-300 underline">
            อ่านนโยบายความเป็นส่วนตัว
          </Link>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={decline}
            className="text-xs px-4 py-2 rounded-lg border border-zinc-600 text-zinc-400 hover:text-white hover:border-zinc-400 transition-colors"
          >
            ปฏิเสธ
          </button>
          <button
            onClick={accept}
            className="text-xs px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white font-semibold transition-colors"
          >
            ยอมรับทั้งหมด
          </button>
        </div>
      </div>
    </div>
  );
}
