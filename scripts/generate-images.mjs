import { readdir, stat, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const imagesDir = path.join(root, 'public', 'images');
const outFile = path.join(root, 'src', 'data', 'imageManifest.json');

const FOLDERS = [
  'everyday/red-top-blue-jeans',
  'everyday/white-grey-tshirt-blue-outfit',
  'everyday/yellow-white-brown-chunni',
  'navratri/blue-white-wave-pattern',
  'navratri/saurashtra-bharat-kaam',
  'navratri/red-chaniya-white-chunni',
  'navratri/purple-chaniya-yellow-chunni',
  'navratri/black-rajasthani-inspired',
  'special-outfits/blue-saree',
  'special-outfits/white-full-length-dress',
  'special-outfits/light-pink-outfit',
  'portraits/smiling',
  'portraits/expressions',
  'portraits/candid',
  'details/closeups',
  'details/memories',
];

const SUPPORTED_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif']);
const collator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

async function scanFolder(folder) {
  const absolute = path.join(imagesDir, folder);
  const info = await stat(absolute).catch(() => null);
  if (!info || !info.isDirectory()) {
    return { folder, exists: false, images: [], invalid: [] };
  }

  const entries = await readdir(absolute, { withFileTypes: true });
  const images = [];
  const invalid = [];

  for (const entry of entries) {
    if (!entry.isFile() || entry.name.startsWith('.')) continue;
    const extension = path.extname(entry.name).toLowerCase();
    if (SUPPORTED_EXTENSIONS.has(extension)) {
      images.push(entry.name);
    } else {
      invalid.push(entry.name);
    }
  }

  images.sort(collator.compare);
  invalid.sort(collator.compare);

  return {
    folder,
    exists: true,
    images: images.map((file) => ({ file, src: `${folder}/${file}` })),
    invalid,
  };
}

const folders = [];
for (const folder of FOLDERS) {
  folders.push(await scanFolder(folder));
}

const manifest = {
  generatedAt: new Date().toISOString(),
  totalPhotographs: folders.reduce((sum, f) => sum + f.images.length, 0),
  missingFolders: folders.filter((f) => !f.exists).map((f) => f.folder),
  folders,
};

await mkdir(path.dirname(outFile), { recursive: true });
await writeFile(outFile, `${JSON.stringify(manifest, null, 2)}\n`);

console.log(`Image manifest written to src/data/imageManifest.json`);
console.log(`Photographs discovered: ${manifest.totalPhotographs}`);
for (const f of folders) {
  const status = f.exists ? `${f.images.length} photo(s)` : 'folder missing';
  console.log(`  ${f.folder}: ${status}`);
  if (f.invalid.length) console.log(`    invalid files skipped: ${f.invalid.join(', ')}`);
}
