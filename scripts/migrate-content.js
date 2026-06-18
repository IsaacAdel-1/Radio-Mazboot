/**
 * مشغّل ترحيل بيانات content.js إلى Supabase (لمرة واحدة).
 * المنطق نفسه في الـ Data Access Layer (lib/data/seed.js).
 *
 * التشغيل:  npm run migrate
 */
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

import { seedFromContent } from "../lib/data/seed.js";

console.log("⏳ بدء ترحيل المحتوى إلى Supabase...\n");

seedFromContent({ log: console.log })
  .then((counts) => {
    console.log(
      `\n✅ تم الترحيل — برامج: ${counts.programs}, أغاني: ${counts.songs}`
    );
  })
  .catch((err) => {
    console.error("\n❌ فشل الترحيل:", err.message || err);
    process.exit(1);
  });
