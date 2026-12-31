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

test('sitewide interface accents use the vibrant orange palette', async () => {
  const [styles, legalStyles, serviceStyles] = await Promise.all([
    readFile(resolve(root, 'styles.css'), 'utf8'),
    readFile(resolve(root, 'legal.css'), 'utf8'),
    readFile(resolve(root, 'service-pages.css'), 'utf8')
  ]);
  assert.match(styles, /--gold: #ff6a00/);
  assert.match(legalStyles, /#ff7a1a/);
  assert.match(serviceStyles, /--accent: #ff6a00; --accent-rgb: 255, 106, 0/);
  for (const legacyColor of ['#ffc83d', '#f2a91d', '#fbb622', '#ffe100', '#ffc900']) {
    assert.doesNotMatch(`${styles}\n${legalStyles}\n${serviceStyles}`, new RegExp(legacyColor, 'i'));
  }
});

test('footer exposes contact details and all standard legal pages', async () => {
  const html = await readFile(resolve(root, 'index.html'), 'utf8');
  assert.match(html, /href="tel:\+15125038921">512-503-8921/);
  assert.match(html, /href="mailto:support@theaielite\.com">support@theaielite\.com/);
  for (const page of [
    'privacy.html',
    'terms.html',
    'refund-policy.html',
    'earnings-disclaimer.html',
    'cookie-policy.html',
    'accessibility.html',
    'contact.html'
  ]) {
    assert.match(html, new RegExp(`href="${page.replace('.', '\\.')}["#]`));
    await access(resolve(root, page));
  }
});

test('service dropdown links to four complete detailed service pages', async () => {
  const home = await readFile(resolve(root, 'index.html'), 'utf8');
  const services = [
    ['ai-development.html', 'AI Development'],
    ['ai-media-voice.html', 'AI Media'],
    ['ai-agents-automation.html', 'AI Agents'],
    ['done-for-you.html', 'Done-For-You']
  ];
  for (const [page, title] of services) {
    assert.match(home, new RegExp(`href="${page.replace('.', '\\.')}"`));
    const html = await readFile(resolve(root, page), 'utf8');
    assert.match(html, new RegExp(title));
    for (const marker of ['service-hero', 'capability-grid', 'process-grid', 'faq-grid', 'service-cta', 'legal-footer']) {
      assert.match(html, new RegExp(marker));
    }
    assert.match(html, /512-503-8921/);
    assert.match(html, /support@theaielite\.com/);
  }
});

test('every local page link resolves and legal pages contain no template placeholders', async () => {
  const pages = [
    'index.html',
    'ai-development.html',
    'ai-media-voice.html',
    'ai-agents-automation.html',
    'done-for-you.html',
    'privacy.html',
    'terms.html',
    'refund-policy.html',
    'earnings-disclaimer.html',
    'cookie-policy.html',
    'accessibility.html',
    'contact.html'
  ];
  for (const page of pages) {
    const html = await readFile(resolve(root, page), 'utf8');
    assert.doesNotMatch(html, /\[(?:company|address|insert|state|date)[^\]]*\]/i);
    const localLinks = [...html.matchAll(/href="([^"#]+)(?:#[^"]*)?"/g)]
      .map(match => match[1])
      .filter(link => !/^(?:https?:|mailto:|tel:)/.test(link));
    await Promise.all(localLinks.map(link => access(resolve(root, link))));
  }
});
