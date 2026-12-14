// Renders every icon file from the one master, src/app/icon.svg (the navbar's
// brand mark). Run after changing the SVG:  node scripts/build-icons.mjs
//
//   src/app/favicon.ico      16/32/48 px, for browsers and crawlers that ask
//                            for /favicon.ico. Google's result favicon needs
//                            a multiple of 48 px.
//   src/app/apple-icon.png   180 px, full bleed: iOS rounds the corners itself.
//   public/logo.png          512 px, the Organization schema logo.

import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const svg = await readFile(join(root, "src/app/icon.svg"), "utf8");
const square = svg.replace(/ rx="\d+"/, "");

const png = (source, size) =>
  sharp(Buffer.from(source), { density: 384 }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

/** An ICO is a directory of embedded PNGs, which every current browser reads. */
function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);
  let offset = 6 + 16 * images.length;
  const entries = images.map(({ size, data }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt16LE(1, 4); // colour planes
    e.writeUInt16LE(32, 6); // bits per pixel
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += data.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}

const sizes = [16, 32, 48];
const icoImages = await Promise.all(sizes.map(async (size) => ({ size, data: await png(svg, size) })));
await writeFile(join(root, "src/app/favicon.ico"), ico(icoImages));
await writeFile(join(root, "src/app/apple-icon.png"), await png(square, 180));
await writeFile(join(root, "public/logo.png"), await png(svg, 512));
console.log("wrote favicon.ico, apple-icon.png, public/logo.png");
