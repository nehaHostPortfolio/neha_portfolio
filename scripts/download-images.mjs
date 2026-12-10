// Downloads Neha's photos from her Base44 site into public/images/.
// Run once from the project folder:  node scripts/download-images.mjs
import { mkdir, writeFile } from "node:fs/promises";

const BASE = "https://media.base44.com/images/public/6aaff817ba6a6cc6ac7b5c2a/";
const size = (file, w, h) =>
  `${BASE}${file}/v1/fill/w_${w},h_${h},al_c,q_85,enc_jpg/${file.replace(/\.(jpe?g|JPG)$/, ".jpg")}`;

const images = {
  "hero.jpg": size("0dff52d23_hero-host-stage.jpg", 2000, 1400),
  "stage.jpg": size("8dfd24ca6_IMG_7831.JPG", 1200, 1500),
  "retirement.jpg": size("e8fce2950_IMG_7838.JPG", 1200, 1500),
  "mehendi.jpg": size("1efaef966b204168459b9e222a727b4b_IMG_0505.JPG", 1200, 1500),
  "haldi.jpg": size("90d093e7c3221f59bc8475e4bf80a696_IMG_0597.JPG", 1200, 1500),
  "birthday.jpg": size("229d067ad_IMG_8162.JPG", 1200, 1500),
  "picnic.jpg":
    "https://base44.app/api/apps/6aaff817ba6a6cc6ac7b5c2a/files/mp/public/6aaff817ba6a6cc6ac7b5c2a/8f3729ef6_picnic-cover.jpg",
};

await mkdir("public/images", { recursive: true });
for (const [name, url] of Object.entries(images)) {
  let res = await fetch(url);
  // Fall back to the original file if the resize URL is refused.
  if (!res.ok && url.includes("/v1/fill/")) res = await fetch(url.split("/v1/fill/")[0]);
  if (!res.ok) {
    console.error(`✗ ${name}: HTTP ${res.status}`);
    continue;
  }
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(`public/images/${name}`, buf);
  console.log(`✓ ${name} (${Math.round(buf.length / 1024)} KB)`);
}
