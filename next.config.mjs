/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/pt",
        destination: "/pt/blog",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
