import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  webpack: (config) => {
    config.module.rules.push({
      test: /\.txt$/,
      use: 'raw-loader',
    });
    return config;
  },
  images: {
    remotePatterns: [new URL('https://openweathermap.org/img/wn/**.png')],
  },
};

export default nextConfig;
