import { readFile, mkdir, stat } from "node:fs/promises";
import { dirname, join } from "node:path";
import sharp from "sharp";
const source = await readFile("src/content/images.ts", "utf8");
const photos = [...new Set([...source.matchAll(/optimizedPhoto\("(\/images\/pages\/[^"]+)"\)/g)].map(m=>m[1]))];
if (photos.length < 30) throw new Error("Missing photo manifest");
let originalBytes = 0, optimizedBytes = 0;
for (const photo of photos) {
  const input = join("public",photo);
  const output = join("public",photo.replace("/images/pages/","/images/optimized/").replace(/\.(png|jpe?g)$/i,".webp"));
  const before = (await stat(input)).size;
  await mkdir(dirname(output),{recursive:true});
  const maxWidth = /\/hero\/|Entrance|groups-hero|christmas-hero/.test(photo) ? 1920 : 1400;
  await sharp(input).rotate().resize({width:maxWidth,withoutEnlargement:true}).webp({quality:84,effort:5}).toFile(output);
  const after = (await stat(output)).size;
  originalBytes += before; optimizedBytes += after;
  console.log("Photo", photo, before, "->", after);
}
console.log("PHOTO TOTAL",photos.length,originalBytes,optimizedBytes,"saved",Math.round((1-optimizedBytes/originalBytes)*100)+"%");
