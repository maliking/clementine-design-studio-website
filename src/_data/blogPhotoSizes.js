// Which smaller copies of each blog photo exist (made by scripts/blog-photo-sizes.py, added 12/26).
// post-card.njk and blog/index.njk only offer a copy when it's really there, so a new photo without copies still shows.
import fs from "node:fs";

const URL = "/assets/img/blog/photos/";
const ROOT = "src" + URL;

export default function () {
  const out = {};
  if (!fs.existsSync(ROOT)) return out;
  const files = new Set(fs.readdirSync(ROOT));
  for (const f of files) {
    if (!f.endsWith(".jpg")) continue;
    out[URL + f] = [480, 800, 1080].filter((w) => files.has(f.replace(".jpg", "-" + w + ".webp")));
  }
  return out;
}
