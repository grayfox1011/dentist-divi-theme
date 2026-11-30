#!/usr/bin/env node
// Opens every post and page of the WordPress Theme Unit Test data at four screen widths and reports
// the ones that scroll sideways, then looks at comments on pages. This is what theme reviewers do by hand.
//   WP_URL=http://localhost:8068 node tools/unit-check.js
// The site needs the test data first: see "Dati di prova dei revisori" in README.md.
const { chromium } = require('playwright');

const BASE = process.env.WP_URL || 'http://localhost:8080';
const WIDTHS = [1440, 782, 390, 320];

// runs inside the page: null when nothing sticks out, otherwise the page width and what causes it
function measure() {
  const screen = document.documentElement.clientWidth;
  const page = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth);
  if (page <= screen + 1) return null;
  const name = el => el.tagName.toLowerCase() + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/)[0] : '');
  const found = new Set();
  // text can stick out of a box that itself fits, so every piece of text is measured too
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode() && found.size < 4) {
    const node = walker.currentNode;
    if (!node.nodeValue.trim()) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    if (range.getBoundingClientRect().right > screen + 1) found.add(`text in <${name(node.parentElement)}>`);
  }
  for (const el of document.querySelectorAll('body *')) {
    if (found.size >= 4) break;
    const box = el.getBoundingClientRect();
    if (box.width > 0 && box.right > screen + 1) found.add(`<${name(el)}>`);
  }
  return { page, causes: [...found] };
}

(async () => {
  const browser = await chromium.launch();
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })).newPage();

  const list = [];
  for (const type of ['posts', 'pages']) {
    for (let n = 1; n < 10; n++) {
      const response = await page.request.get(`${BASE}/?rest_route=/wp/v2/${type}&per_page=100&page=${n}&_fields=link,title,comment_status`);
      if (!response.ok()) break;
      const items = await response.json();
      if (!items.length) break;
      list.push(...items.map(item => ({ type, link: item.link, title: item.title.rendered, comments: item.comment_status })));
    }
  }
  if (!list.some(item => /Markup: HTML Tags and Formatting/.test(item.title))) {
    console.error(`The Theme Unit Test data is not on ${BASE}. Import it first: see README.md.`);
    process.exit(1);
  }
  const views = [...list, ...['/', '/?s=markup', '/category/markup/', '/nothing-here/'].map(path => ({ link: BASE + path, title: path }))];

  const wide = [];
  for (const view of views) {
    const lines = [];
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(view.link, { waitUntil: 'load', timeout: 60000 });
      await page.waitForTimeout(150);
      const result = await page.evaluate(measure);
      if (result) lines.push(`${width}px screen: the page is ${result.page}px wide (${result.causes.join(', ')})`);
    }
    if (lines.length) wide.push(`${view.title}  ${view.link.replace(BASE, '')}\n    ${lines.join('\n    ')}`);
  }

  const results = [];
  const ok = (name, pass, detail = '') => { results.push(pass); console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + detail : ''}`); };
  ok(`no post or page scrolls sideways (${views.length} views at ${WIDTHS.join(', ')} px)`, wide.length === 0, wide.length ? `${wide.length} do:\n  ${wide.join('\n  ')}` : '');

  await page.setViewportSize({ width: 1440, height: 900 });
  for (const item of list.filter(entry => entry.type === 'pages' && /comment/i.test(entry.title))) {
    await page.goto(item.link, { waitUntil: 'load' });
    const seen = await page.evaluate(() => ({ comments: document.querySelectorAll('.wp-block-comment-template > li').length, form: !!document.querySelector('#commentform') }));
    if (item.comments === 'open') ok(`page "${item.title}" (comments on) shows its comments and the form`, seen.comments > 0 && seen.form, `${seen.comments} comments, form ${seen.form ? 'yes' : 'no'}`);
    else ok(`page "${item.title}" (comments off) shows no form`, !seen.form, `${seen.comments} comments, form ${seen.form ? 'yes' : 'no'}`);
  }

  await browser.close();
  console.log(`\n${results.filter(Boolean).length} / ${results.length} passed`);
  process.exit(results.every(Boolean) ? 0 : 1);
})().catch(error => { console.error(`Check failed: ${String(error).slice(0, 400)}`); process.exit(1); });
