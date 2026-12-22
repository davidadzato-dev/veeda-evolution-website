/** Static export: `npm run build` writes a plain website to /out that any host can serve. */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: false,
};
export default nextConfig;
