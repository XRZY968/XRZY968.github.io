import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",      // 核心：告诉框架执行静态导出，生成纯 HTML/CSS/JS
  images: {
    unoptimized: true,   // 核心：GitHub Pages 没办法运行 Next.js 默认的图片优化服务器
  },
};

export default nextConfig;
