import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  // 禁用 Next.js 热重载，由 nodemon 处理重编译
  reactStrictMode: false,
  webpack: (config, { dev, isServer }) => {
    if (dev) {
      // 禁用 webpack 的热模块替换
      config.watchOptions = {
        ignored: ['**/*'], // 忽略所有文件变化
      };
    }
    
    // 排除 Node.js 特定模块，避免在客户端打包
    if (!isServer) {
      config.externals = config.externals || [];
      config.externals.push({
        'imap': 'imap',
        'nodemailer': 'nodemailer',
        'mailparser': 'mailparser',
        'smtp-server': 'smtp-server'
      });
    }
    
    return config;
  },
  eslint: {
    // 构建时忽略ESLint错误
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
