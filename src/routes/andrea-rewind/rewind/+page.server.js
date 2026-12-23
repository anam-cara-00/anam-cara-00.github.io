import { readdir } from 'node:fs/promises';
import { resolve } from 'node:path';

export async function load() {
  const directory = resolve('static/videos/rewind-2026');
  const files = await readdir(directory);
  const videos = files
    .filter((file) => /\.(mp4|webm|mov|ogv)$/i.test(file))
    .sort((a, b) => a.localeCompare(b))
    .map((file) => {
      const baseName = file.replace(/\.[^.]+$/, '');
      const match = baseName.match(/^(\d{1,2})[-_](.+)$/);
      const title = (match?.[2] ?? baseName)
        .replace(/[-_]+/g, ' ')
        .replace(/\b\w/g, (letter) => letter.toUpperCase());

      return {
        src: `/videos/rewind-2026/${encodeURIComponent(file)}`,
        title,
        month: match ? Number(match[1]) : null,
        description:
          'Añade aquí una pequeña descripción de este meme o recuerdo.'
      };
    });

  return { videos };
}
