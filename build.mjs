// PostHTML 빌드: src/*.html + inc/*.html -> 루트 *.html
// 사용법: npm ci 후 npm run build
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import posthtml from 'posthtml';
import include from 'posthtml-include';
import expressions from 'posthtml-expressions';

const root = fileURLToPath(new URL('.', import.meta.url));

const pages = [
  'index.html',
  'uiux.html',
  'maintenance.html',
  'skills.html',
  'edit.html',
  'etc.html',
  'outfit.html',
];

for (const page of pages) {
  const html = await readFile(new URL(`./src/${page}`, import.meta.url), 'utf8');
  const result = await posthtml([
    include({ root }),
    expressions(),
  ]).process(html);
  await writeFile(new URL(`./${page}`, import.meta.url), result.html);
  console.log(`built ${page}`);
}
