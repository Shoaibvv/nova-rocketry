// NEXT.JS SETTINGS
// we keep this very small on purpose.

const nextConfig = {
  // if you run:  STATIC_EXPORT=1 npm run build
  // next.js make plain html files in /out folder.
  // you can put those on any simple hosting (github pages etc).
  // (but then the website only use the data from build time)
  output: process.env.STATIC_EXPORT ? "export" : undefined,
  trailingSlash: process.env.STATIC_EXPORT ? true : false,

  // on GitHub Pages the website live in a sub folder (like /nova-rocketry).
  // the GitHub workflow set NEXT_PUBLIC_BASE_PATH. on your computer it is empty.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
};

export default nextConfig;
