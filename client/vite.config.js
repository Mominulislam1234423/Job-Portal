import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: [
      "jkv5dn-5173.csb.app", // আপনার এরর মেসেজে থাকা হোস্টটি এখানে দিন
      "all", // অথবা সরাসরি 'all' লিখে দিতে পারেন সব হোস্ট অ্যালাউ করতে
    ],
  },
});
