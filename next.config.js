/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/",
        destination: "/login",
        permanent: true,
      },
    ];
  },
  env: {
    BASE_URL: "http://localhost",
    // BASE_URL: "http://172.16.200.209",
  },
  reactStrictMode: false,
  output: "standalone",
};
module.exports = nextConfig;
