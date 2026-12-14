import { readFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';

const [filename, limit] = process.argv.slice(2);
const maxBytes = Number(limit);

if (!filename || !Number.isSafeInteger(maxBytes) || maxBytes <= 0) {
  console.error('Usage: node check-asset-budget.mjs <file> <max-gzip-bytes>');
  process.exitCode = 2;
} else {
  try {
    const file = await readFile(filename);
    const gzipBytes = gzipSync(file).length;
    console.log(`${filename}: ${gzipBytes} gzip bytes (limit ${maxBytes})`);

    if (gzipBytes > maxBytes) {
      process.exitCode = 1;
    }
  } catch (error) {
    console.error(`Could not read ${filename}: ${error.message}`);
    process.exitCode = 2;
  }
}
