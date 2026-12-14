// Makes clean, web-sized copies of everything in pictures/ for the site.
// Location, camera and all other metadata is left behind. Originals are not touched.
// Run with: npm run photos
import { execFile } from 'node:child_process';
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, parse } from 'node:path';
import { promisify } from 'node:util';
import sharp from 'sharp';

const run = promisify(execFile);
const from = process.argv[2] ?? 'pictures';
const to = 'src/assets/photos';
const LONGEST_SIDE = 2048;

const list = await readFile('src/data/photos.ts', 'utf8');
const temp = await mkdtemp(join(tmpdir(), 'photos-'));

try {
  for (const name of (await readdir(from)).sort()) {
    if (!/\.(jpe?g|png|webp|tiff?|heic|heif)$/i.test(name)) continue;

    let source = join(from, name);
    if (/\.hei[cf]$/i.test(name)) {
      // iPhone photos: macOS converts these, sharp can't.
      const converted = join(temp, `${name}.jpg`);
      await run('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '95', source, '--out', converted]);
      source = converted;
    }

    const file = `${parse(name).name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}.jpg`;
    const target = join(to, file);
    await sharp(source)
      .rotate() // apply the camera's orientation before it is stripped
      .resize({ width: LONGEST_SIDE, height: LONGEST_SIDE, fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 86, mozjpeg: true })
      .toFile(target);

    const { exif, xmp, iptc } = await sharp(target).metadata();
    if (exif || xmp || iptc) {
      await rm(target);
      throw new Error(`${file} still had metadata in it, so it was removed.`);
    }
    console.log(`${file}${list.includes(`'${file}'`) ? '' : '  <- add this one to src/data/photos.ts'}`);
  }
} finally {
  await rm(temp, { recursive: true, force: true });
}
