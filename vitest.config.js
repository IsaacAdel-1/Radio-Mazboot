import { defineConfig } from "vitest/config";
import { config } from "dotenv";

// تحميل متغيرات Supabase من .env.local عشان اختبارات سلامة البيانات
config({ path: ".env.local" });

export default defineConfig({
  test: {
    environment: "node",
  },
});
