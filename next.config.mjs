/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
          {
            protocol: "https",
            hostname: "images.pexels.com", // Change to your image source
          },
          {
            protocol: "https",
            hostname: "revision-point.s3.us-east-1.amazonaws.com", // Change to your image source
          },
        ],
      },
};

export default nextConfig;
