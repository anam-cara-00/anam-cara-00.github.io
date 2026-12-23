import { readdir } from 'node:fs/promises';
import { resolve } from 'node:path';

export async function load() {
  const directory = resolve('static/images/rewind-2026');
  const files = await readdir(directory);
  const thumbnails = files
    .filter((file) => /\.(avif|gif|jpe?g|png|webp)$/i.test(file))
    .sort((a, b) => a.localeCompare(b))
    .map((file) => `/images/rewind-2026/${encodeURIComponent(file)}`);

  return { thumbnails };
}
