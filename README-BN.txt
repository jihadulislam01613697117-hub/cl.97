Jihadul Islam Portfolio — app/ folder version
==============================================

এই ZIP-টি সেই Next.js প্রজেক্টের জন্য যেখানে src/ নেই, সরাসরি app/ আছে।

কপি করার ফাইল:
- app/page.tsx
- app/globals.css
- components/portfolio/Portfolio.tsx
- public/images/logo.webp
- public/images/profile.webp

প্রয়োজনীয় প্যাকেজ:
pnpm add lucide-react

গুরুত্বপূর্ণ:
1) app/layout.tsx ফাইলে import "./globals.css" আগে থেকেই থাকা উচিত।
2) app/page.tsx-এ @/components/portfolio/Portfolio alias ব্যবহার করা হয়েছে।
   তোমার tsconfig.json-এ alias না থাকলে import-টি এভাবে বদলাও:
   import Portfolio from "../components/portfolio/Portfolio";
3) Tailwind CSS v4 হলে globals.css-এর @import "tailwindcss"; ঠিক আছে।
   Tailwind v3 হলে ওই লাইনটি সরিয়ে তোমার আগের Tailwind directives রাখবে।
4) ফোন, ইমেইল ও GitHub তথ্য components/portfolio/Portfolio.tsx-এর একদম উপরে constants-এ আছে।
5) চালাও: pnpm dev
   তারপর: http://localhost:3000
