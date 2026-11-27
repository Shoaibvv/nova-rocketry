// ASSET = the address of a file in the /public folder (pictures, logo...).
// ------------------------------------------------------------
// on GitHub Pages the website live in a sub folder, like  https://yourname.github.io/nova-rocketry/
// so every picture need that folder name in front:  "/logo.png"  ->  "/nova-rocketry/logo.png"
//
// NEXT_PUBLIC_BASE_PATH is set by the GitHub workflow (.github/workflows/deploy-pages.yml).
// on your own computer it is empty, so nothing change.
// (links made with <Link> get the folder name by themself, only pictures need this)
// ------------------------------------------------------------

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function asset(path) {
  // only our own files (they start with one "/"). full links like "https://..." stay the same
  if (!path || !path.startsWith("/") || path.startsWith("//")) return path;
  return BASE_PATH + path;
}
