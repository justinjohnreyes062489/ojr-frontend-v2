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
  },
  reactStrictMode: false,
  output: "standalone",
};
module.exports = nextConfig;
