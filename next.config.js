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
    // BASE_URL: "http://localhost",
    BASE_URL: "http://imd.helpdesk",
  },
  reactStrictMode: false,
  output: "standalone",
};
module.exports = nextConfig;
