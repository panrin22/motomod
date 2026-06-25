import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "นโยบายความเป็นส่วนตัว — MotoMod",
  description: "นโยบายความเป็นส่วนตัวของ MotoMod",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-black mb-2">นโยบายความเป็นส่วนตัว</h1>
      <p className="text-zinc-500 text-sm mb-10">อัปเดตล่าสุด: 1 มกราคม 2568</p>

      <div className="space-y-8 text-zinc-300 text-sm leading-relaxed">

        <section>
          <h2 className="text-xl font-bold text-white mb-3">1. ข้อมูลที่เราเก็บรวบรวม</h2>
          <p>MotoMod (&ldquo;เรา&rdquo;) เก็บรวบรวมข้อมูลดังต่อไปนี้เมื่อคุณใช้งานเว็บไซต์ของเรา:</p>
          <ul className="mt-3 space-y-2 list-disc list-inside text-zinc-400">
            <li>ข้อมูลการใช้งาน เช่น หน้าที่เข้าชม เวลาที่ใช้บนเว็บ และลิงก์ที่คลิก</li>
            <li>ข้อมูลอุปกรณ์ เช่น ประเภทเบราว์เซอร์ ระบบปฏิบัติการ และ IP address</li>
            <li>ข้อมูลที่คุณกรอกในแบบฟอร์มติดต่อ เช่น ชื่อและอีเมล</li>
            <li>ข้อมูล Cookies และเทคโนโลยีที่คล้ายคลึงกัน</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">2. วัตถุประสงค์การใช้ข้อมูล</h2>
          <p>เราใช้ข้อมูลที่เก็บรวบรวมเพื่อ:</p>
          <ul className="mt-3 space-y-2 list-disc list-inside text-zinc-400">
            <li>ปรับปรุงและพัฒนาเนื้อหาและบริการของเว็บไซต์</li>
            <li>วิเคราะห์พฤติกรรมการใช้งานเพื่อเพิ่มประสบการณ์ผู้ใช้</li>
            <li>แสดงโฆษณาที่เกี่ยวข้องกับความสนใจของคุณผ่าน Google Ads</li>
            <li>ตอบคำถามและให้บริการสนับสนุนผู้ใช้</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">3. Cookies</h2>
          <p>เว็บไซต์นี้ใช้ Cookies เพื่อเก็บข้อมูลการใช้งานและปรับปรุงประสบการณ์ผู้ใช้ ประเภท Cookies ที่ใช้:</p>
          <ul className="mt-3 space-y-2 list-disc list-inside text-zinc-400">
            <li><strong className="text-zinc-200">Cookies ที่จำเป็น:</strong> ใช้สำหรับการทำงานพื้นฐานของเว็บไซต์</li>
            <li><strong className="text-zinc-200">Cookies วิเคราะห์:</strong> ใช้ Google Analytics เพื่อวิเคราะห์การใช้งาน</li>
            <li><strong className="text-zinc-200">Cookies โฆษณา:</strong> ใช้ Google Ads เพื่อแสดงโฆษณาที่เกี่ยวข้อง</li>
          </ul>
          <p className="mt-3">คุณสามารถปิดการใช้งาน Cookies ได้จากการตั้งค่าเบราว์เซอร์ของคุณ</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">4. การเปิดเผยข้อมูลต่อบุคคลที่สาม</h2>
          <p>เราไม่ขายหรือให้เช่าข้อมูลส่วนบุคคลของคุณกับบุคคลภายนอก อย่างไรก็ตาม เราอาจแบ่งปันข้อมูลกับ:</p>
          <ul className="mt-3 space-y-2 list-disc list-inside text-zinc-400">
            <li><strong className="text-zinc-200">Google Analytics:</strong> เพื่อวิเคราะห์สถิติการใช้งาน</li>
            <li><strong className="text-zinc-200">Google Ads:</strong> เพื่อแสดงและวัดผลโฆษณา</li>
            <li><strong className="text-zinc-200">พันธมิตร Affiliate:</strong> Lazada, Shopee และแพลตฟอร์มอื่นๆ เมื่อคุณคลิกลิงก์สินค้า</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">5. การเปิดเผยความสัมพันธ์ Affiliate</h2>
          <p className="text-zinc-400">
            MotoMod เป็นเว็บไซต์ที่ใช้โปรแกรม Affiliate Marketing ซึ่งหมายความว่าเราอาจได้รับค่าคอมมิชชั่นเมื่อคุณซื้อสินค้าผ่านลิงก์บนเว็บไซต์นี้ โดยไม่มีค่าใช้จ่ายเพิ่มเติมสำหรับคุณ ข้อมูลและบทความรีวิวบนเว็บไซต์นี้เป็นความเห็นที่เป็นกลางและซื่อสัตย์
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">6. ความปลอดภัยของข้อมูล</h2>
          <p className="text-zinc-400">
            เราใช้มาตรการรักษาความปลอดภัยที่เหมาะสมเพื่อปกป้องข้อมูลของคุณจากการเข้าถึงโดยไม่ได้รับอนุญาต อย่างไรก็ตาม ไม่มีระบบใดที่ปลอดภัย 100% เราจึงไม่สามารถรับประกันความปลอดภัยของข้อมูลได้อย่างสมบูรณ์
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">7. สิทธิ์ของคุณ</h2>
          <p>คุณมีสิทธิ์ดังต่อไปนี้เกี่ยวกับข้อมูลส่วนบุคคลของคุณ:</p>
          <ul className="mt-3 space-y-2 list-disc list-inside text-zinc-400">
            <li>สิทธิ์ในการเข้าถึงข้อมูลส่วนบุคคลของตนเอง</li>
            <li>สิทธิ์ในการแก้ไขข้อมูลที่ไม่ถูกต้อง</li>
            <li>สิทธิ์ในการลบข้อมูลส่วนบุคคล</li>
            <li>สิทธิ์ในการคัดค้านการประมวลผลข้อมูล</li>
          </ul>
          <p className="mt-3">หากต้องการใช้สิทธิ์เหล่านี้ กรุณาติดต่อเราที่ <a href="mailto:contact@motomod.th" className="text-red-400 hover:text-red-300">contact@motomod.th</a></p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">8. การเปลี่ยนแปลงนโยบาย</h2>
          <p className="text-zinc-400">
            เราอาจปรับปรุงนโยบายความเป็นส่วนตัวนี้เป็นครั้งคราว การเปลี่ยนแปลงจะมีผลทันทีเมื่อประกาศบนเว็บไซต์ เราแนะนำให้คุณตรวจสอบหน้านี้เป็นระยะ
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">9. ติดต่อเรา</h2>
          <p className="text-zinc-400">
            หากมีคำถามเกี่ยวกับนโยบายความเป็นส่วนตัวนี้ กรุณาติดต่อ:<br />
            อีเมล: <a href="mailto:contact@motomod.th" className="text-red-400 hover:text-red-300">contact@motomod.th</a><br />
            เว็บไซต์: <a href="https://motomod.th" className="text-red-400 hover:text-red-300">motomod.th</a>
          </p>
        </section>

      </div>
    </div>
  );
}
