// History API แบบน้อยที่สุด — URL จริงไม่มี # โดยไม่ต้องลง react-router
// (react-router เกินจำเป็น: มีแค่ 5 หน้า + /works/:id)

type Listener = () => void;
const listeners = new Set<Listener>();

window.addEventListener("popstate", () => listeners.forEach((fn) => fn()));

// GitHub Pages เสิร์ฟจาก /marisa-portfolio/ — ตัด base ออกก่อนอ่าน path จริง
// import.meta.env.BASE_URL = base ใน vite.config (dev = "/", prod = "/marisa-portfolio/")
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export const subscribe = (fn: Listener) => {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
};

export const path = () => {
  const { pathname, hash } = window.location;
  // ลิงก์เก่า /#/works/:id ยังใช้ได้ — อ่านจาก hash แล้วล้าง # ออกจาก URL
  if (/^#\//.test(hash)) {
    const legacy = hash.slice(1).replace(/\/$/, "") || "/";
    history.replaceState(null, "", `${BASE}${legacy}`);
    return legacy;
  }
  const rel = BASE && pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
  return rel.replace(/\/$/, "") || "/";
};

export const navigate = (to: string) => {
  if (to === path()) return;
  // pushState ไม่ใช่ replaceState — ปุ่ม back ต้องย้อนหน้าได้
  history.pushState(null, "", `${BASE}${to}`);
  listeners.forEach((fn) => fn());
};
