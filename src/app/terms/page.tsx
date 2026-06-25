import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ข้อกำหนดการใช้งาน — MotoMod",
  description: "ข้อกำหนดและเงื่อนไขการใช้งานเว็บไซต์ MotoMod",
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-black mb-2">ข้อกำหนดการใช้งาน</h1>
      <p className="text-zinc-500 text-sm mb-10">อัปเดตล่าสุด: 1 มกราคม 2568</p>

      <div className="space-y-8 text-zinc-300 text-sm leading-relaxed">

        <section>
          <h2 className="text-xl font-bold text-white mb-3">1. การยอมรับข้อกำหนด</h2>
          <p className="text-zinc-400">
            การใช้งานเว็บไซต์ MotoMod ถือว่าคุณยอมรับข้อกำหนดและเงื่อนไขฉบับนี้ทั้งหมด หากคุณไม่ยอมรับ กรุณาหยุดใช้งานเว็บไซต์
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">2. ลักษณะของเว็บไซต์</h2>
          <p className="text-zinc-400">
            MotoMod เป็นเว็บไซต์รวบรวมและเปรียบเทียบสินค้าของแต่งมอเตอร์ไซค์ เราทำหน้าที่เป็นสื่อกลางในการแสดงข้อมูลสินค้าและลิงก์ไปยังร้านค้าออนไลน์ต่างๆ เราไม่ใช่ผู้ขายสินค้าโดยตรง
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">3. ข้อมูลสินค้าและราคา</h2>
          <p className="text-zinc-400">
            ข้อมูลสินค้า ราคา และความพร้อมจำหน่ายที่แสดงบนเว็บไซต์นี้อาจมีความคลาดเคลื่อน เราพยายามอัปเดตข้อมูลให้ถูกต้องที่สุด แต่ราคาจริงอาจเปลี่ยนแปลงตามโปรโมชั่นของแต่ละร้านค้า กรุณาตรวจสอบราคาสุดท้ายก่อนการสั่งซื้อ
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">4. Affiliate Links</h2>
          <p className="text-zinc-400">
            ลิงก์สินค้าบางส่วนบนเว็บไซต์เป็น Affiliate Links ซึ่งเราอาจได้รับค่าคอมมิชชั่นเมื่อคุณซื้อสินค้าผ่านลิงก์เหล่านั้น โดยไม่มีค่าใช้จ่ายเพิ่มเติมสำหรับคุณ การที่เราได้รับค่าคอมมิชชั่นไม่มีผลต่อการรีวิวหรือแนะนำสินค้าของเรา
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">5. ทรัพย์สินทางปัญญา</h2>
          <p className="text-zinc-400">
            เนื้อหา บทความ รูปภาพ และองค์ประกอบอื่นๆ บนเว็บไซต์นี้ได้รับการคุ้มครองโดยกฎหมายทรัพย์สินทางปัญญา ห้ามนำไปใช้โดยไม่ได้รับอนุญาตจาก MotoMod
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">6. ข้อจำกัดความรับผิด</h2>
          <p className="text-zinc-400">
            MotoMod ไม่รับผิดชอบต่อความเสียหายใดๆ ที่เกิดจากการใช้งานเว็บไซต์ การซื้อสินค้าผ่านลิงก์บนเว็บไซต์ หรือการพึ่งพาข้อมูลบนเว็บไซต์ ความสัมพันธ์ระหว่างคุณกับร้านค้าเป็นเรื่องระหว่างคุณกับร้านค้าโดยตรง
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">7. การเปลี่ยนแปลงข้อกำหนด</h2>
          <p className="text-zinc-400">
            เราขอสงวนสิทธิ์ในการแก้ไขข้อกำหนดนี้ได้ตลอดเวลา โดยจะแจ้งให้ทราบผ่านเว็บไซต์ การใช้งานต่อเนื่องหลังจากการเปลี่ยนแปลงถือว่าคุณยอมรับข้อกำหนดใหม่
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">8. กฎหมายที่ใช้บังคับ</h2>
          <p className="text-zinc-400">
            ข้อกำหนดนี้อยู่ภายใต้กฎหมายไทย ข้อพิพาทใดๆ ให้อยู่ในเขตอำนาจของศาลไทย
          </p>
        </section>

      </div>
    </div>
  );
}
