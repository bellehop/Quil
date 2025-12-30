import type { NextConfig } from "next"; 
 
const nextConfig: NextConfig = { 
  images: { 
    remotePatterns: [ 
      { 
        protocol: "https", 
        hostname: "i.ibb.co", 
        pathname: "/**", 
      }, 
      { 
        protocol: "https", 
        hostname: "assets.appsmith.com", 
        pathname: "/**", 
      }, 
      { 
        protocol: "https", 
        hostname: "via.placeholder.com", 
        pathname: "/**", 
      }, 
    ], 
  }, 
}; 
 
export default nextConfig; 
