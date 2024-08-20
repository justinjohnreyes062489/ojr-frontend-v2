/** @type {import('next').NextConfig} */
const nextConfig = {
    env: {
      BASE_URL: "http://localhost",
    },
    reactStrictMode: false,
    output: "standalone",
  };
module.exports = nextConfig;
  