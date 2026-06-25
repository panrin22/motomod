import type { Metadata } from "next";
import Link from "next/link";
import { Bike, Target, Shield, Star } from "lucide-react";

export const metadata: Metadata = {
  title: "เกี่ยวกับเรา — MotoMod",
  description: "MotoMod คือเว็บไซต์รวมของแต่งมอเตอร์ไซค์และเปรียบเทียบราคาจากทุกแพลตฟอร์มในประเทศไทย",
};

const values = [
  { icon: Target, title: "ข้อมูลที่เที่ยงตรง", desc: "เราคัดเลือกและรีวิวสินค้าด้วยความซื่อสัตย์ ไม่มีการรับเงินเพื่อรีวิวสินค้า" },
  { icon: Shield, title: "โปร่งใสเรื่อง Affiliate", desc: "เราเปิดเผยชัดเจนว่าเว็บนี้ใช้โปรแกรม Affiliate คุณไม่ต้องจ่ายแพงขึ้น" },
  { icon: Star, title: "ประหยัดเวลา", desc: "เปรียบเทียบราคาจากทุกแพลตฟอร์มในหน้าเดียว ไม่ต้องเปิดหลายแท็บ" },
];

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Hero */}
      <div className="text-center mb-16">
        <div className="flex justify-center mb-4">
          <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-5">
            <Bike className="text-red-500" size={48} />
          </div>
        </div>
        <h1 className="text-4xl font-black mb-4">เกี่ยวกับ MotoMod</h1>
        <p className="text-zinc-400 text-lg leading-relaxed max-w-2xl mx-auto">
          MotoMod คือแหล่งรวมข้อมูลของแต่งมอเตอร์ไซค์ที่ใหญ่ที่สุดในไทย
          เราช่วยให้คุณค้นหา เปรียบเทียบราคา และเลือกซื้อของแต่งได้ง่ายขึ้น
          จากทุกแพลตฟอร์มในที่เดียว
        </p>
      </div>

      {/* Mission */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 mb-12">
        <h2 className="text-2xl font-bold mb-4">พันธกิจของเรา</h2>
        <p className="text-zinc-400 leading-relaxed">
          เราเชื่อว่าทุกคนควรมีข้อมูลที่เพียงพอก่อนตัดสินใจซื้อของแต่งมอเตอร์ไซค์
          ไม่ว่าจะเป็นมือใหม่ที่เพิ่งซื้อรถหรือสายแต่งตัวยง MotoMod ทำให้การเลือกซื้อ
          เป็นเรื่องง่าย โปร่งใส และได้ราคาที่คุ้มค่าที่สุด
        </p>
      </div>

      {/* Values */}
      <h2 className="text-2xl font-bold mb-6">หลักการของเรา</h2>
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {values.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
            <Icon className="text-red-500 mb-4" size={28} />
            <h3 className="font-bold text-white mb-2">{title}</h3>
            <p className="text-zinc-500 text-sm leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>

      {/* Affiliate Disclosure */}
      <div className="bg-zinc-900 border border-yellow-500/20 rounded-3xl p-8 mb-10">
        <h2 className="text-xl font-bold mb-3 text-yellow-400">⚠️ การเปิดเผย Affiliate</h2>
        <p className="text-zinc-400 text-sm leading-relaxed">
          MotoMod ใช้โปรแกรม Affiliate Marketing กับ Lazada, Shopee, AliExpress และร้านค้าอื่นๆ
          ซึ่งหมายความว่าเราอาจได้รับค่าคอมมิชชั่นเล็กน้อยเมื่อคุณซื้อสินค้าผ่านลิงก์บนเว็บไซต์นี้
          <strong className="text-zinc-200"> โดยไม่มีค่าใช้จ่ายเพิ่มเติมสำหรับคุณแต่อย่างใด</strong><br /><br />
          ค่าคอมมิชชั่นที่ได้รับช่วยสนับสนุนการดำเนินงานของเว็บไซต์ ทำให้เราสามารถสร้างเนื้อหา
          ที่เป็นประโยชน์ต่อชุมชนสายแต่งรถได้ต่อเนื่อง
        </p>
      </div>

      {/* CTA */}
      <div className="text-center">
        <p className="text-zinc-500 mb-4">มีคำถามหรือต้องการติดต่อ?</p>
        <Link
          href="/contact"
          className="inline-block bg-red-500 hover:bg-red-600 text-white font-semibold px-8 py-3 rounded-xl transition-colors"
        >
          ติดต่อเรา
        </Link>
      </div>
    </div>
  );
}
