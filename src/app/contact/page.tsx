import type { Metadata } from "next";
import { Mail, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "ติดต่อเรา — MotoMod",
  description: "ติดต่อทีมงาน MotoMod สำหรับคำถาม ข้อเสนอแนะ หรือการร่วมงาน",
};

export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-black mb-3">ติดต่อเรา</h1>
      <p className="text-zinc-400 mb-10">มีคำถาม ข้อเสนอแนะ หรืออยากร่วมงาน? เราพร้อมรับฟังเสมอ</p>

      <div className="grid sm:grid-cols-2 gap-4 mb-10">
        <a
          href="mailto:contact@motomod.th"
          className="bg-zinc-900 border border-zinc-800 hover:border-red-500/50 rounded-2xl p-6 flex items-center gap-4 transition-all group"
        >
          <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
            <Mail className="text-red-400" size={22} />
          </div>
          <div>
            <div className="font-semibold text-white group-hover:text-red-400 transition-colors">อีเมล</div>
            <div className="text-zinc-500 text-sm">contact@motomod.th</div>
          </div>
        </a>

        <a
          href="https://line.me/ti/p/your-line-id"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-zinc-900 border border-zinc-800 hover:border-green-500/50 rounded-2xl p-6 flex items-center gap-4 transition-all group"
        >
          <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
            <MessageCircle className="text-green-400" size={22} />
          </div>
          <div>
            <div className="font-semibold text-white group-hover:text-green-400 transition-colors">Line</div>
            <div className="text-zinc-500 text-sm">@motomod</div>
          </div>
        </a>
      </div>

      {/* Form */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
        <h2 className="text-xl font-bold mb-6">ส่งข้อความหาเรา</h2>
        <form className="space-y-4" action="mailto:contact@motomod.th" method="get" encType="text/plain">
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">ชื่อ</label>
            <input
              type="text"
              name="name"
              placeholder="ชื่อของคุณ"
              className="w-full bg-zinc-800 border border-zinc-700 focus:border-red-500 rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors placeholder:text-zinc-600"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">อีเมล</label>
            <input
              type="email"
              name="email"
              placeholder="email@example.com"
              className="w-full bg-zinc-800 border border-zinc-700 focus:border-red-500 rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors placeholder:text-zinc-600"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">ข้อความ</label>
            <textarea
              name="body"
              rows={5}
              placeholder="พิมพ์ข้อความของคุณที่นี่..."
              className="w-full bg-zinc-800 border border-zinc-700 focus:border-red-500 rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors placeholder:text-zinc-600 resize-none"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-xl transition-colors"
          >
            ส่งข้อความ
          </button>
        </form>
      </div>
    </div>
  );
}
