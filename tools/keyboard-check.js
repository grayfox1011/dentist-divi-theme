#!/usr/bin/env node
// Uses the site with the keyboard only, the way the accessibility requirements of WordPress.org ask:
// skip link, a visible focus mark on every link and control, menu and submenus, the phone menu,
// forms, the questions and the drawing and room slider. It also listens for JavaScript errors.
//   WP_URL=http://localhost:8090 node tools/keyboard-check.js
// The site needs the pages, the menu and the posts of the Dimora Starter plugin.
const { chromium } = require('playwright');

const BASE = process.env.WP_URL || 'http://localhost:8090';
const results = [];
const ok = (name, pass, detail = '') => { results.push(pass); console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + detail : ''}`); };

// runs inside the page: what holds the focus, whether it can be seen and whether it carries a focus mark
function focused() {
  const el = document.activeElement;
  if (!el || el === document.body || el === document.documentElement) return null;
  window.kbdCount = (window.kbdCount || 0) + 1;
  const again = !!el.kbdSeen;
  el.kbdSeen = el.kbdSeen || window.kbdCount;
  // the slider is driven by a range input that is not drawn: its handle shows where it is
  const slider = el.matches('.dimora-compare-range');
  const shown = slider ? el.nextElementSibling : el;
  const outlined = style => style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) >= 1;
  let hiddenBy = '';
  for (let p = shown; p && p !== document.documentElement; p = p.parentElement) {
    const style = getComputedStyle(p);
    if (style.visibility === 'hidden' || style.display === 'none' || parseFloat(style.opacity) < 0.6) { hiddenBy = `${p.tagName.toLowerCase()}.${String(p.className).split(' ')[0]}`; break; }
  }
  const box = shown.getBoundingClientRect();
  // the knob of the slider sits in the middle of its handle: that is the part that has to be in the window
  const middle = box.top + box.height / 2;
  const inWindow = slider ? middle > 20 && middle < innerHeight - 20 : box.width > 1 && box.height > 1 && box.bottom > 1 && box.top < innerHeight - 1 && box.right > 1 && box.left < innerWidth - 1;
  const area = el.closest('header, main, footer');
  return {
    again,
    name: `${el.tagName.toLowerCase()} "${(el.getAttribute('aria-label') || el.textContent || el.placeholder || el.name || el.id || '').trim().replace(/\s+/g, ' ').slice(0, 36)}"`,
    selector: el.id ? `#${el.id}` : String(el.className).split(' ')[0],
    area: area ? area.tagName.toLowerCase() : '',
    submenu: !!el.closest('.wp-block-navigation__submenu-container'),
    closed: el.matches('.wp-block-navigation-submenu__toggle:not([aria-expanded="true"])'),
    mark: outlined(getComputedStyle(el)) || (slider && outlined(getComputedStyle(shown, '::before'))),
    visible: inWindow && !hiddenBy,
    why: hiddenBy ? `hidden by ${hiddenBy}` : inWindow ? '' : `outside the window (${Math.round(box.left)}, ${Math.round(box.top)}, ${Math.round(box.width)}×${Math.round(box.height)})`,
  };
}

// runs inside the page: links and controls that are drawn but never received the focus
function unreached() {
  return [...document.querySelectorAll('a[href], button, input:not([type=hidden]), select, textarea, summary, [tabindex]')]
    .filter(el => el.tabIndex >= 0 && !el.disabled && el.getClientRects().length && !el.kbdSeen)
    .map(el => `${el.tagName.toLowerCase()} "${(el.getAttribute('aria-label') || el.textContent || el.name || '').trim().replace(/\s+/g, ' ').slice(0, 36)}"`);
}

// presses Tab from the top of the page to its end and reports every stop
async function walk(page, limit = 600) {
  const stops = [];
  for (let i = 0; i < limit; i++) {
    await page.keyboard.press('Tab');
    let stop = await page.evaluate(focused);
    if (!stop || stop.again) break;
    // sections fade in when they reach the window: give them the time to arrive
    if (!stop.visible || !stop.mark) { await page.waitForTimeout(1100); stop = { ...(await page.evaluate(focused)), again: false }; }
    stops.push(stop);
    // a submenu opens with Enter on its arrow, then Tab goes through its links
    if (stop.closed) { await page.keyboard.press('Enter'); await page.waitForTimeout(250); }
  }
  return stops;
}

// the menu answers the keyboard a moment after the page has loaded: nobody presses Tab sooner than that
async function visit(page, path) {
  await page.goto(BASE + path, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => [...document.querySelectorAll('.wp-block-navigation-submenu__toggle')].every(button => button.hasAttribute('aria-expanded')), null, { timeout: 5000 }).catch(() => {});
}

const list = items => items.slice(0, 8).join(', ') + (items.length > 8 ? ` and ${items.length - 8} more` : '');

(async () => {
  const browser = await chromium.launch();
  const noise = [];
  const listen = page => {
    // the page that is not there answers 404 on purpose: that one line is not an error of the theme
    page.on('console', message => { if (['error', 'warning'].includes(message.type()) && !/nothing-here/.test(message.location().url)) noise.push(`${message.type()}: ${message.text().slice(0, 160)} ${message.location().url}`); });
    page.on('pageerror', error => noise.push(`error: ${String(error).slice(0, 160)}`));
  };
  const open = async (width, height) => {
    const context = await browser.newContext({ viewport: { width, height } });
    const page = await context.newPage();
    listen(page);
    return { context, page };
  };

  let { context, page } = await open(1280, 800);
  const posts = await (await page.request.get(`${BASE}/?rest_route=/wp/v2/posts&per_page=20&_fields=link,comment_status`)).json();
  const post = (posts.find(item => item.comment_status === 'open') || posts[0] || {}).link;
  if (!post) { console.error(`There are no posts on ${BASE}. Run the Dimora Starter plugin first.`); process.exit(1); }

  // 1. Skip link, on every kind of page.
  const kinds = { 'front page': '/', page: '/studio/', post: post.replace(BASE, ''), journal: '/journal/', search: '/?s=oak', 'page not found': '/nothing-here/' };
  for (const [kind, path] of Object.entries(kinds)) {
    await visit(page, path);
    await page.keyboard.press('Tab');
    const first = await page.evaluate(() => {
      const el = document.activeElement;
      const box = el.getBoundingClientRect();
      const top = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
      return { skip: el.classList.contains('skip-link'), text: el.textContent.trim(), target: el.getAttribute('href'), seen: box.width > 20 && box.height > 10 && box.top >= 0 && box.left >= 0 && (top === el || el.contains(top)) };
    });
    await page.keyboard.press('Enter');
    await page.waitForTimeout(900);
    await page.keyboard.press('Tab');
    const next = await page.evaluate(() => ({ inMain: !!document.activeElement.closest('main'), what: `${document.activeElement.tagName.toLowerCase()} "${document.activeElement.textContent.trim().slice(0, 30)}"`, mainTop: Math.round(document.querySelector('main').getBoundingClientRect().top) }));
    ok(`skip link on the ${kind}: first stop, visible, and it takes the keyboard into the content`, first.skip && first.seen && next.inMain, `"${first.text}" → ${first.target}, next Tab: ${next.what}${next.inMain ? '' : ' (not in <main>)'}`);
  }

  // 2. Every link and control with the Tab key, on a wide screen.
  const pages = { 'front page': '/', 'projects page': '/projects/', 'services page': '/services/', 'contact page': '/contact/', post: post.replace(BASE, ''), 'search results': '/?s=oak' };
  const seen = {};
  for (const [name, path] of Object.entries(pages)) {
    await visit(page, path);
    const stops = await walk(page);
    seen[name] = stops;
    const missed = await page.evaluate(unreached);
    const unmarked = stops.filter(stop => !stop.mark).map(stop => stop.name);
    const unseen = stops.filter(stop => !stop.visible).map(stop => `${stop.name} ${stop.why}`);
    ok(`${name}: the Tab key reaches every link and control (${stops.length} stops)`, stops.length > 10 && missed.length === 0, missed.length ? `never reached: ${list(missed)}` : '');
    ok(`${name}: every stop can be seen and carries a focus mark`, unmarked.length === 0 && unseen.length === 0, [unmarked.length ? `no mark: ${list(unmarked)}` : '', unseen.length ? `not visible: ${list(unseen)}` : ''].filter(Boolean).join('; '));
  }

  // the menu of the starter has no submenus; when the owner adds some they open with Enter on their arrow
  const submenu = seen['front page'].filter(stop => stop.submenu);
  if (submenu.length) ok('menu: the links inside the submenus open and take the focus', submenu.every(stop => stop.visible && stop.mark), `${submenu.length} submenu links`);
  const form = seen.post.filter(stop => ['#comment', '#author', '#email', '#url', '#submit'].includes(stop.selector));
  ok('comment form: every field and the button take the focus with a mark', form.length === 5 && form.every(stop => stop.visible && stop.mark), form.map(stop => stop.selector).join(' '));
  const search = seen['search results'].filter(stop => /wp-block-search__(input|button)/.test(stop.selector));
  ok('search form: the field and the button take the focus with a mark', search.length === 2 && search.every(stop => stop.visible && stop.mark), search.map(stop => stop.selector).join(' '));

  // 3. Questions and the drawing and room slider, by keyboard.
  await visit(page, '/services/');
  const question = await page.locator('details.wp-block-details:not([open]) > summary').first().elementHandle();
  await question.focus();
  await page.keyboard.press('Enter');
  ok('questions: Enter opens an answer', await question.evaluate(el => el.parentElement.open));
  const range = page.locator('.dimora-compare-range').first();
  await range.focus();
  const from = await range.evaluate(el => parseFloat(el.closest('.dimora-compare').style.getPropertyValue('--dimora-pos')));
  for (let i = 0; i < 5; i++) await page.keyboard.press('ArrowRight');
  const to = await range.evaluate(el => parseFloat(el.closest('.dimora-compare').style.getPropertyValue('--dimora-pos')));
  ok('drawing and room slider: the arrow keys move the handle', to > from, `from ${from}% to ${to}%, read to screen readers as "${await range.getAttribute('aria-label')}"`);

  // 4. Focus that arrives without scrolling: a hidden section has to show up at once.
  await visit(page, '/');
  const late = await page.evaluate(async () => {
    const hidden = [...document.querySelectorAll('.dimora-reveal, .dimora-stagger')].filter(el => !el.classList.contains('is-in') && el.querySelector('a[href]'));
    const box = hidden[hidden.length - 1];
    if (!box) return null;
    const link = box.querySelector('a[href]');
    // put the link in the last strip of the window, where the animation has not started yet
    window.scrollTo(0, link.getBoundingClientRect().top + window.scrollY - innerHeight + link.offsetHeight + 4);
    link.focus({ preventScroll: true });
    await new Promise(done => setTimeout(done, 1200));
    let opacity = 1;
    for (let p = link; p && p !== document.body; p = p.parentElement) opacity = Math.min(opacity, parseFloat(getComputedStyle(p).opacity));
    return { text: link.textContent.trim().slice(0, 30), opacity, revealed: box.classList.contains('is-in') };
  });
  ok('a link that takes the focus at the very edge of the window shows up', !!late && late.opacity > 0.6, late ? `"${late.text}" opacity ${late.opacity}` : 'no hidden section with a link was found');
  await context.close();

  // 5. Phone width: the whole page, then the menu.
  ({ context, page } = await open(390, 844));
  await visit(page, '/');
  const small = await walk(page);
  const smallMissed = await page.evaluate(unreached);
  const smallBad = small.filter(stop => !stop.mark || !stop.visible).map(stop => `${stop.name} ${stop.why || 'no mark'}`);
  ok(`phone width: the Tab key reaches every link and control (${small.length} stops), each visible and marked`, small.length > 10 && smallMissed.length === 0 && smallBad.length === 0, [smallMissed.length ? `never reached: ${list(smallMissed)}` : '', smallBad.length ? list(smallBad) : ''].filter(Boolean).join('; '));

  await visit(page, '/');
  const opener = '.wp-block-navigation__responsive-container-open';
  for (let i = 0; i < 12 && !(await page.evaluate(selector => document.activeElement.matches(selector), opener)); i++) await page.keyboard.press('Tab');
  const button = await page.evaluate(focused);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(500);
  const opened = await page.evaluate(() => { const menu = document.querySelector('.wp-block-navigation__responsive-container.is-menu-open'); return { open: !!menu, inside: !!menu && menu.contains(document.activeElement), links: menu ? menu.querySelectorAll('a[href]').length : 0 }; });
  ok('phone menu: the button takes the focus and Enter opens the menu', !!button && button.mark && button.visible && opened.open && opened.inside, `${button ? button.name : 'button not reached'}, ${opened.links} links inside`);
  const inMenu = [];
  for (let i = 0; i < 80; i++) {
    await page.keyboard.press('Tab');
    const stop = await page.evaluate(focused);
    if (!stop || stop.again) break;
    inMenu.push({ ...stop, inside: await page.evaluate(() => !!document.activeElement.closest('.wp-block-navigation__responsive-container')) });
  }
  const menuLinks = inMenu.filter(stop => stop.name.startsWith('a '));
  const menuBad = inMenu.filter(stop => !stop.mark || !stop.visible || !stop.inside).map(stop => `${stop.name} ${stop.inside ? stop.why || 'no mark' : 'outside the menu'}`);
  ok('phone menu: every link takes the focus, visible and marked, and the focus stays inside', menuLinks.length === opened.links && menuBad.length === 0, `${menuLinks.length} of ${opened.links} links${menuBad.length ? '; ' + list(menuBad) : ''}`);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  const closed = await page.evaluate(selector => ({ open: !!document.querySelector('.wp-block-navigation__responsive-container.is-menu-open'), back: document.activeElement.matches(selector) }), opener);
  ok('phone menu: Escape closes it and the focus goes back to the button', !closed.open && closed.back);
  await context.close();

  ok('no JavaScript errors or warnings along the way', noise.length === 0, [...new Set(noise)].slice(0, 5).join(' | '));

  await browser.close();
  console.log(`\n${results.filter(Boolean).length} / ${results.length} passed`);
  process.exit(results.every(Boolean) ? 0 : 1);
})().catch(error => { console.error(`Check failed: ${String(error).slice(0, 400)}`); process.exit(1); });
