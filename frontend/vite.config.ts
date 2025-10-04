import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 8080, // cổng dev
    strictPort: true, // báo lỗi nếu 8080 bận, không tự nhảy cổng khác
    host: true, // lắng nghe 0.0.0.0 (hữu ích khi chạy trong Docker)
    // hmr: { clientPort: 8080 }, // CHỈ bật nếu truy cập qua Docker/Proxy và HMR không kết nối được
  },
  preview: {
    port: 8080,
    host: true,
  },
});
