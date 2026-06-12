import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { visualizer } from "rollup-plugin-visualizer";

export default defineConfig({
  plugins: [
    react(),
    // 构建产物分析（仅构建时生成报告）
    visualizer({
      open: true,
      filename: "dist/stats.html",
      gzipSize: true,
    }),
  ],
  build: {
    // 输出目录
    outDir: "dist",
    // 小于此阈值的资源内联为 base64 Data URL
    assetsInlineLimit: 4096,
    // 代码分割策略
    rolldownOptions: {
      output: {
        // 手动配置 chunk 分割
        manualChunks: {
          // React 核心库单独打包，利用浏览器缓存
          "vendor-react": ["react", "react-dom"],
          // 路由库单独打包
          "vendor-router": ["react-router"],
        },
      },
    },
    // 生产包移除 console（默认使用 oxc 压缩器，这里切换为 terser 以支持 drop_console）
    minify: "terser",
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
  },
});