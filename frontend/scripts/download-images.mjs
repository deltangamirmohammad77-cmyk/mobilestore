import { mkdir, writeFile, access, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const dir = fileURLToPath(
  new URL("../public/images/products/", import.meta.url),
);
const base = "https://fdn2.gsmarena.com/vv/";

const urls = (name) => {
  const brand = name.split("-")[0];
  return [
    `pics/${brand}/${name}-01.jpg`,
    `pics/${brand}/${name}-1.jpg`,
    `bigpic/${name}.jpg`,
  ].map((path) => base + path);
};

const phones = {
  "iphone-13": ["apple-iphone-13"],
  "iphone-14": ["apple-iphone-14"],
  "iphone-15": ["apple-iphone-15"],
  "iphone-15-pro": ["apple-iphone-15-pro"],
  "iphone-16": ["apple-iphone-16"],
  "iphone-16-pro-max": ["apple-iphone-16-pro-max"],
  "galaxy-a15": ["samsung-galaxy-a15", "samsung-galaxy-a15-5g"],
  "galaxy-a35": ["samsung-galaxy-a35"],
  "galaxy-a55": ["samsung-galaxy-a55"],
  "galaxy-s23": ["samsung-galaxy-s23-5g", "samsung-galaxy-s23"],
  "galaxy-s24-ultra": [
    "samsung-galaxy-s24-ultra-5g-sm-s928-stylus",
    "samsung-galaxy-s24-ultra-5g-sm-s928",
    "samsung-galaxy-s24-ultra",
  ],
  "galaxy-s25": ["samsung-galaxy-s25-sm-s931", "samsung-galaxy-s25"],
  "galaxy-z-flip6": ["samsung-galaxy-z-flip6"],
  "redmi-note-13": ["xiaomi-redmi-note-13", "xiaomi-redmi-note-13-4g"],
  "redmi-note-13-pro": [
    "xiaomi-redmi-note-13-pro-4g",
    "xiaomi-redmi-note-13-pro",
  ],
  "poco-x6-pro": ["xiaomi-poco-x6-pro", "xiaomi-poco-x6-pro-5g"],
  "xiaomi-13t": ["xiaomi-13t"],
  "xiaomi-14": ["xiaomi-14"],
  "xiaomi-15-ultra": ["xiaomi-15-ultra", "xiaomi-15-ultra-"],
};

async function download([id, names]) {
  const file = `${dir}${id}.jpg`;
  try {
    if ((await stat(file)).size > 25000) return null;
  } catch {}
  for (const url of names.flatMap(urls)) {
    try {
      const res = await fetch(url, {
        headers: {
          "User-Agent": "Mozilla/5.0",
          Referer: "https://www.gsmarena.com/",
        },
        signal: AbortSignal.timeout(10000),
      });
      if (res.ok && res.headers.get("content-type")?.startsWith("image/")) {
        await writeFile(file, Buffer.from(await res.arrayBuffer()));
        return null;
      }
    } catch {}
  }
  try {
    await access(file);
    return null;
  } catch {}
  return id;
}

await mkdir(dir, { recursive: true });
const failed = (await Promise.all(Object.entries(phones).map(download))).filter(
  Boolean,
);
if (failed.length)
  console.warn(
    `Photos not downloaded (${failed.length}): ${failed.join(", ")}`,
  );
else console.log("All phone photos are ready.");
