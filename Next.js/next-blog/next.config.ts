import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler : true,
  cacheComponents : true, // To cache components. By default it is false
  experimental:{
    turbopackFileSystemCacheForDev : true,

  }
};

export default nextConfig;
