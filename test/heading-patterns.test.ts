import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { inlineCss } from '../src/css-inliner';
import { getHeadingPatternCss, HEADING_PATTERNS, isHeadingPatternId } from '../src/theme-system/heading-patterns';
import { buildCss, DEFAULT_SETTINGS } from '../src/themes';

assert.deepEqual(
  HEADING_PATTERNS.map((pattern) => pattern.id),
  ['flags', 'track', 'medal'],
);
assert.equal(isHeadingPatternId('none'), true);
assert.equal(isHeadingPatternId('medal'), true);
assert.equal(isHeadingPatternId('unknown'), false);
assert.equal(getHeadingPatternCss('none'), '');
assert.equal(getHeadingPatternCss('unknown'), '');

const borders = new Set<string>();
for (const pattern of HEADING_PATTERNS) {
  assert.ok(getHeadingPatternCss(pattern.id).includes(pattern.css));
  const dom = new JSDOM(
    '<section id="mdstudio"><h2><span class="mdstudio-heading-prefix"></span><span class="mdstudio-heading-content">一</span></h2><h2><span class="mdstudio-heading-prefix"></span><span class="mdstudio-heading-content">二</span></h2><p>正文</p></section>',
  );
  const root = dom.window.document.querySelector('section')!;
  inlineCss(root, `#mdstudio h2 .mdstudio-heading-prefix::before { content: "01"; }\n${pattern.css}`, {
    allowExternalCssResources: false,
  });
  const headings = root.querySelectorAll<HTMLElement>('h2');
  assert.equal(headings.length, 2);
  assert.equal(headings[0].style.borderLeft, headings[1].style.borderLeft);
  assert.ok(headings[0].style.borderLeft);
  assert.match(headings[0].textContent || '', /01.*一/);
  assert.match(headings[1].textContent || '', /01.*二/);
  assert.equal(root.querySelector<HTMLElement>('p')?.getAttribute('style'), null);
  assert.doesNotMatch(root.outerHTML, /::before|::after|@media|@import|url\(/i);
  borders.add(headings[0].style.borderLeft);
}
assert.equal(borders.size, 3);
for (const theme of ['classic', 'ink', 'warm', 'ruby']) {
  for (const pattern of HEADING_PATTERNS) {
    const dom = new JSDOM(
      '<section id="mdstudio" class="mdstudio-content"><h2><span class="mdstudio-heading-prefix"></span><span class="mdstudio-heading-content">第一</span><span class="mdstudio-heading-suffix"></span></h2><h2><span class="mdstudio-heading-prefix"></span><span class="mdstudio-heading-content">第二</span><span class="mdstudio-heading-suffix"></span></h2></section>',
    );
    const root = dom.window.document.querySelector('section')!;
    inlineCss(root, buildCss({ ...DEFAULT_SETTINGS, theme, headingPattern: pattern.id }), {
      allowExternalCssResources: false,
    });
    const headings = root.querySelectorAll('h2');
    assert.match(headings[0].textContent || '', /01.*第一/);
    assert.match(headings[1].textContent || '', /02.*第二/);
    assert.doesNotMatch(root.textContent || '', /「|」/);
  }
}
console.log('heading pattern tests passed');
