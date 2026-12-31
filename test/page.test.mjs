import test from 'node:test';
import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));

test('landing page contains every section in the approved design', async () => {
  const html = await readFile(resolve(root, 'index.html'), 'utf8');
  for (const marker of [
    'AI Solutions For',
    'id="services"',
    'id="learn"',
    'id="hire"',
    'AI Solutions For <em>Every Business</em>',
    'id="results"',
    'id="quote"',
    '500+',
    '10,000+'
  ]) assert.match(html, new RegExp(marker.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
});

test('all local images referenced by the page exist', async () => {
  const html = await readFile(resolve(root, 'index.html'), 'utf8');
  const paths = [...html.matchAll(/(?:src|href)="(assets\/[^"?#]+)"/g)].map(match => match[1]);
  assert.ok(paths.length >= 15);
  await Promise.all(paths.map(path => access(resolve(root, path))));
});

test('page has a working quote form and responsive navigation hooks', async () => {
  const [html, script, styles] = await Promise.all([
    readFile(resolve(root, 'index.html'), 'utf8'),
    readFile(resolve(root, 'script.js'), 'utf8'),
    readFile(resolve(root, 'styles.css'), 'utf8')
  ]);
  assert.match(html, /id="quote-form"/);
  assert.match(script, /quoteForm\.checkValidity/);
  assert.match(script, /menuButton.*addEventListener/s);
  assert.match(styles, /@media \(max-width: 560px\)/);
});
