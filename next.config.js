/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ["node-pg-migrate"],
  reactStrictMode: false,
  async redirects() {
    return [{ source: "/", destination: "/pt", permanent: false }];
  },
};

export default nextConfig;
