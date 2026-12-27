import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('homepage does not publish placeholder partner names and only renders verified partners', () => {
  const home = read('src/pages/index.astro');
  const partners = read('src/data/partners.ts');

  assert.doesNotMatch(home, /頂尖大學合作|科技公司協作|專業研究單位|全球網絡連結/);
  assert.match(home, /confirmedPartners\.length > 0/);
  assert.match(partners, /confirmedPartners:\s*ConfirmedPartner\[\]\s*=\s*\[\]/);
});

test('homepage presents the published news archive without claiming stale items are recent', () => {
  const home = read('src/pages/index.astro');

  assert.match(home, /協會消息/);
  assert.match(home, /瀏覽協會已發布的消息與資訊/);
  assert.match(home, /目前公開 \{allNews\.length\} 則消息/);
  assert.match(home, /最近發布/);
  assert.match(home, /<time datetime=\{article\.data\.pubDate\.toISOString\(\)\.slice\(0, 10\)\}/);
  assert.doesNotMatch(home, /<h2[^>]*>最新消息<\/h2>/);
});

test('membership fees follow the published charter instead of the old annual-only labels', () => {
  const membership = read('src/data/membership.ts');

  assert.match(membership, /name: '個人會員'[\s\S]*?admissionFee: 'NT\$ 1,000'[\s\S]*?annualFee: 'NT\$ 1,000／年'/);
  assert.match(membership, /name: '團體會員'[\s\S]*?admissionFee: 'NT\$ 2,000'[\s\S]*?annualFee: 'NT\$ 2,000／年'/);
  assert.match(membership, /name: '學生會員'[\s\S]*?admissionFee: '免入會費'[\s\S]*?annualFee: 'NT\$ 500／年'/);
  assert.match(membership, /name: '永久會員'[\s\S]*?admissionFee: 'NT\$ 10,000'[\s\S]*?annualFee: '免常年會費'/);
  assert.match(membership, /admissionFeeLabel: '一次繳清'/);
  assert.match(membership, /7 月 1 日後入會者，入會費折半/);
  assert.match(membership, /贊助會員/);
  assert.match(membership, /學生會員免入會費，贊助會員請洽協會/);
  assert.doesNotMatch(membership, /企業會員/);
});

test('join page places membership fees, payment process and official social links together', () => {
  const join = read('src/pages/join-us.astro');
  const links = read('src/data/siteLinks.ts');

  const sectionStart = join.indexOf('id="membership"');
  const sectionEnd = join.indexOf('<!-- Membership Benefits -->');
  assert.ok(sectionStart > -1 && sectionEnd > sectionStart);
  const combined = join.slice(sectionStart, sectionEnd);

  assert.match(combined, /會員費用/);
  assert.match(combined, /繳費與入會流程/);
  assert.match(combined, /追蹤協會社群/);
  assert.match(combined, /membershipPlans\.map/);
  assert.match(combined, /membershipSteps\.map/);
  assert.match(combined, /officialLinks\.social\.map/);
  assert.match(combined, /officialLinks\.membershipApplication/);
  assert.match(combined, /繳費方式及期限請來信/);

  assert.match(links, /https:\/\/www\.instagram\.com\/hpctw\.education\//);
  assert.match(links, /https:\/\/www\.threads\.com\/@hpctw\.education/);
  assert.match(links, /https:\/\/forms\.gle\/aJ1E8Gx3uGuBDFpaA/);
  assert.match(links, /contact@twhpcedu\.org/);
});
