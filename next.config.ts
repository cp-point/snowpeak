import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  sassOptions: {
    silenceDeprecations: ['legacy-js-api'],
  },

  // 정적배포 설정
  ...(process.env.DEPLOY_ENV === 'static' && {
    trailingSlash: true,
    output: 'export',
    images: {
      unoptimized: true,
    },
  }),
};

export default nextConfig;
