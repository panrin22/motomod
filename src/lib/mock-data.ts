import type { Product, Category, Brand, BikeModel, Article } from "@/types";

export const categories: Category[] = [
  { id: "1", name: "ท่อไอเสีย", slug: "exhaust", image: "/images/cat-exhaust.jpg", description: "ท่อแต่งทุกรุ่น" },
  { id: "2", name: "ไฟท้าย/ไฟหน้า", slug: "lights", image: "/images/cat-lights.jpg", description: "ชุดไฟ LED แต่ง" },
  { id: "3", name: "กระจกแฮนด์", slug: "mirrors", image: "/images/cat-mirrors.jpg", description: "กระจกมองข้าง" },
  { id: "4", name: "ล้อ/ยาง", slug: "wheels", image: "/images/cat-wheels.jpg", description: "ล้อ CNC และยางสมรรถนะสูง" },
  { id: "5", name: "ชุดสี/ครอบ", slug: "bodykit", image: "/images/cat-bodykit.jpg", description: "ชุดแต่งครอบรอบคัน" },
  { id: "6", name: "ที่นั่ง/เบาะ", slug: "seat", image: "/images/cat-seat.jpg", description: "เบาะแต่งพรีเมียม" },
];

export const brands: Brand[] = [
  { id: "1", name: "Yoshimura", slug: "yoshimura", logo: "/images/brand-yoshimura.png" },
  { id: "2", name: "Akrapovic", slug: "akrapovic", logo: "/images/brand-akrapovic.png" },
  { id: "3", name: "GPX", slug: "gpx", logo: "/images/brand-gpx.png" },
  { id: "4", name: "Rizoma", slug: "rizoma", logo: "/images/brand-rizoma.png" },
  { id: "5", name: "Racingboy", slug: "racingboy", logo: "/images/brand-racingboy.png" },
];

export const bikeModels: BikeModel[] = [
  { id: "1", brand: "Honda", model: "PCX 160", slug: "honda-pcx-160" },
  { id: "2", brand: "Yamaha", model: "NMAX 155", slug: "yamaha-nmax-155" },
  { id: "3", brand: "Honda", model: "ADV 160", slug: "honda-adv-160" },
  { id: "4", brand: "Yamaha", model: "Aerox 155", slug: "yamaha-aerox-155" },
  { id: "5", brand: "Honda", model: "Click 160", slug: "honda-click-160" },
];

export const products: Product[] = [
  {
    id: "1",
    name: "ท่อ Yoshimura R-77 PCX 160",
    slug: "yoshimura-r77-pcx-160",
    description: "ท่อ Slip-on คุณภาพสูงจาก Yoshimura เพิ่มแรงม้าและเสียงดังกังวาน",
    images: ["/images/product-1.jpg"],
    price: 8500,
    category: categories[0],
    brand: brands[0],
    compatibleModels: [bikeModels[0]],
    affiliateLinks: [
      { platform: "lazada", url: "https://lazada.co.th", price: 8500, label: "Lazada" },
      { platform: "shopee", url: "https://shopee.co.th", price: 8200, label: "Shopee" },
    ],
    rating: 4.8,
    reviewCount: 124,
    isTrending: true,
    isFeatured: true,
  },
  {
    id: "2",
    name: "ชุดไฟ LED NMAX 155 Full Set",
    slug: "led-nmax-155-fullset",
    description: "ชุดไฟ LED แต่งครบเซ็ต ไฟหน้า ไฟท้าย ไฟเลี้ยว แสงขาวสว่างกว่าเดิม 3 เท่า",
    images: ["/images/product-2.jpg"],
    price: 2900,
    category: categories[1],
    brand: brands[2],
    compatibleModels: [bikeModels[1]],
    affiliateLinks: [
      { platform: "shopee", url: "https://shopee.co.th", price: 2900, label: "Shopee" },
      { platform: "lazada", url: "https://lazada.co.th", price: 3100, label: "Lazada" },
    ],
    rating: 4.5,
    reviewCount: 89,
    isTrending: true,
  },
  {
    id: "3",
    name: "กระจก Rizoma ADV 160",
    slug: "rizoma-mirror-adv-160",
    description: "กระจกแฮนด์ Rizoma สไตล์ Sport ทำจากอลูมิเนียม CNC ขัดเงา",
    images: ["/images/product-3.jpg"],
    price: 4200,
    category: categories[2],
    brand: brands[3],
    compatibleModels: [bikeModels[2]],
    affiliateLinks: [
      { platform: "shopee", url: "https://shopee.co.th", price: 4200, label: "Shopee" },
    ],
    rating: 4.7,
    reviewCount: 56,
    isFeatured: true,
  },
];

export const articles: Article[] = [
  {
    id: "1",
    title: "5 ท่อแต่ง PCX 160 ที่ดีที่สุดในปี 2025",
    slug: "top-5-exhaust-pcx-160-2025",
    excerpt: "รวม 5 ท่อแต่งสำหรับ Honda PCX 160 ที่คุ้มค่าที่สุด ทั้งด้านเสียงและสมรรถนะ",
    content: `## ทำไมต้องเปลี่ยนท่อ?

ท่อมาตรฐานของ PCX 160 นั้นออกแบบมาเพื่อความเงียบและความประหยัดน้ำมันก่อน แต่สำหรับคนที่อยากได้เสียงดัง สปอร์ต หรืออยากเพิ่มแรงม้า ท่อแต่งคือคำตอบ

## 5 อันดับท่อแต่ง PCX 160 แนะนำ

### 1. Yoshimura R-77 (แนะนำ)
ท่อ Slip-on สไตล์ญี่ปุ่น เสียงดีมาก ไม่ดังเกินไป เพิ่มแรงม้าได้จริงประมาณ 1-2 แรงม้า ราคาอยู่ที่ราว **8,200-8,500 บาท**

### 2. Akrapovic Slip-On
แบรนด์ระดับโลกจากสโลวีเนีย น้ำหนักเบามาก ทำจาก Titanium เสียงเป็นเอกลักษณ์ ราคาสูงกว่าแต่คุ้มค่า

### 3. Two Brothers Racing
ท่อ Full System ราคาคุ้มค่า เพิ่มแรงม้าได้มากสุดในลิสต์นี้ แต่ต้องรีแมพ ECU ด้วย

### 4. Leo Vince LV-10
สไตล์ยุโรป ดีไซน์สวย เสียงพอดี ไม่ดังจนเพื่อนบ้านร้องเรียน ราคาประมาณ 6,000-7,000 บาท

### 5. Racingboy Exhaust (ตัวเลือกประหยัด)
สำหรับคนงบไม่มาก คุณภาพดีสำหรับราคา เสียงใช้ได้ ราคาแค่ 2,500-3,500 บาท

## สรุป

ถ้างบไม่จำกัด **Yoshimura R-77** คือตัวเลือกที่คุ้มค่าที่สุด แต่ถ้าอยากประหยัด **Racingboy** ก็ไม่แย่เลย`,
    image: "/images/article-1.jpg",
    publishedAt: "2025-01-15",
    author: "ทีมงาน MotoMod",
    products: [products[0]],
    tags: ["pcx160", "ท่อแต่ง", "honda"],
  },
  {
    id: "2",
    title: "รีวิว ชุดไฟ LED NMAX 155 ติดตั้งเองได้ไหม?",
    slug: "review-led-nmax-155",
    excerpt: "รีวิวชุดไฟ LED แต่ง NMAX 155 ฉบับละเอียด ติดตั้งง่ายไหม คุ้มไหม มาดูกัน",
    content: `## ทำไมต้องเปลี่ยนไฟ LED?

ไฟมาตรฐาน NMAX 155 เป็นหลอด Halogen ที่แสงค่อนข้างเหลืองและไม่สว่างมาก การเปลี่ยนเป็น LED ช่วยให้มองเห็นได้ดีขึ้นมากในเวลากลางคืน

## สิ่งที่ได้รับในชุด

- ไฟหน้า LED Hi/Lo
- ไฟท้าย LED + เบรก
- ไฟเลี้ยว LED ทั้ง 4 ดวง
- สายไฟ Plug & Play พร้อมคู่มือ

## ติดตั้งยากไหม?

**ระดับความยาก: ง่าย (3/5)**

ถ้าเคยถอดฝาครอบรถเป็น ทำเองได้แน่นอน ใช้เวลาประมาณ 1-2 ชั่วโมง ไม่ต้องตัดต่อสายไฟเพราะเป็นแบบ Plug & Play

## ผลลัพธ์หลังติดตั้ง

- แสงสว่างขึ้น **ประมาณ 3 เท่า**
- อุณหภูมิสีขาวกว่า สวยกว่าเดิมมาก
- กินไฟน้อยกว่าหลอดเดิม ไม่มีผลต่อแบตเตอรี่

## สรุป

**คุ้มมากครับ** ราคา 2,900 บาท ได้ทั้งชุด เปลี่ยนได้เองที่บ้าน ผลลัพธ์เห็นชัดทันทีที่เปิดไฟ`,
    image: "/images/article-2.jpg",
    publishedAt: "2025-01-10",
    author: "ทีมงาน MotoMod",
    products: [products[1]],
    tags: ["nmax155", "ไฟ LED", "yamaha"],
  },
];
