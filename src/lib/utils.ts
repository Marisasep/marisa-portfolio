import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// GitHub Pages เสิร์ฟจาก subpath (/marisa-portfolio/) — path รูป/asset ที่เขียนเป็น
// "/images/..." ตรงๆ จะ 404 ต้องเติม base ก่อน ใช้กับ asset ที่อ้างเป็น string runtime
// (Vite ไม่ rewrite string literal ในโค้ดให้เหมือนที่ทำกับ index.html)
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export function asset(path: string) {
  if (/^(https?:)?\/\//.test(path) || path.startsWith("data:")) return path;
  return `${BASE}${path.startsWith("/") ? path : `/${path}`}`;
}
