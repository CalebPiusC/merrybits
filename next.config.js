/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  typescript: {
    // This sets up the path alias "@/*" to resolve to the src directory
    ignoreBuildErrors: ["parser"],
  },
  images: {
    domains: ["github.githubassets.com", "github.com"],
  },
}

module.exports = nextConfig