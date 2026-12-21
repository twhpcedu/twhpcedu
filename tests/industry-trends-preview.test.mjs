import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('Industry Trends is available in the desktop and mobile navigation', () => {
  const header = read('src/components/Header.astro');
  assert.match(header, /href="\/industry-trends\/"[\s\S]*?產業趨勢/);
  assert.match(header, /href="\/industry-trends\/" class="block[^\n]*產業趨勢/);
  assert.match(header, /currentPath = Astro\.url\.pathname\.replace/);
});

test('Industry Trends content uses the existing news collection and a responsive three-column layout', () => {
  const schema = read('src/content.config.ts');
  const page = read('src/pages/industry-trends.astro');
  assert.match(schema, /'產業趨勢'/);
  assert.match(page, /getCollection\('news'[\s\S]*?data\.category === '產業趨勢'/);
  assert.match(page, /grid-cols-1[^\n]*md:grid-cols-2[^\n]*lg:grid-cols-3/);
  assert.match(page, /topicCards = \[/);
  assert.doesNotMatch(page, /測試頁｜示意內容|下方卡片只用來確認版型|版型示意|待編輯內容/);
});

test('the footer shows the supplied official Instagram and Threads links', () => {
  const footer = read('src/components/Footer.astro');
  assert.match(footer, /關注我們/);
  assert.match(footer, /href="https:\/\/www\.instagram\.com\/hpctw\.education\/"[\s\S]*?Instagram/);
  assert.match(footer, /href="https:\/\/www\.threads\.com\/@hpctw\.education"[\s\S]*?Threads/);
  assert.match(footer, /noopener noreferrer/);
});
