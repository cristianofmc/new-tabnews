/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ["node-pg-migrate"],
  reactStrictMode: false,
  async redirects() {
    return [
      { source: "/", destination: "/pt", permanent: false },
      {
        source: "/activate/:token",
        destination: "/en/sign-up/activate/:token",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
