// Templates are plain .html: no translatable text here, the words live in the patterns.
const { b, space, section, row } = require('./blocks');
const { band } = require('./patterns');

const pattern = slug => b('core/pattern', { slug: `perla/${slug}` });
const part = (slug, tagName) => b('core/template-part', { slug, tagName });

const page = inner => [
  part('header', 'header'),
  b('core/group', { tagName: 'main', style: { spacing: { margin: { top: '0' }, blockGap: '0' } }, layout: { type: 'default' } }, inner),
  part('footer', 'footer'),
];

const content = (className = 'perla-content') => b('core/post-content', { align: 'full', className, layout: { type: 'constrained' } });

const TEMPLATES = {
  'front-page': page([pattern('front-page')]),

  page: page([
    band([b('core/post-title', { level: 1, textAlign: 'center', className: 'perla-split' })]),
    content(),
    pattern('comments'),
  ]),

  'page-no-title': page([content(), pattern('comments')]),

  single: page([
    band([
      row({ name: 'Details', justify: 'center', gap: '10px' }, [b('core/post-terms', { term: 'category' }), b('core/post-date')]),
      b('core/post-title', { level: 1, textAlign: 'center', className: 'perla-split', style: { typography: { fontSize: 'clamp(32px, 4vw, 52px)' } } }),
    ]),
    section({ name: 'Article', tagName: 'article', bg: 'white', small: true, gap: space('70') }, [
      b('core/post-featured-image', { align: 'wide', aspectRatio: '16/9', className: 'perla-image', style: { border: { radius: 'var(--wp--custom--radius--large)' } } }),
      content('perla-post'),
      b('core/post-terms', { term: 'post_tag', className: 'perla-tags' }),
    ]),
    pattern('comments'),
    pattern('post-footer'),
  ]),

  // the blog, and the fallback for everything else
  index: page([pattern('blog-header'), pattern('posts-loop')]),

  archive: page([
    band([b('core/query-title', { type: 'archive', level: 1, textAlign: 'center', className: 'perla-split' }), b('core/term-description', { textAlign: 'center' })]),
    pattern('posts-loop'),
  ]),

  search: page([pattern('search-header'), pattern('posts-loop')]),

  404: page([pattern('not-found')]),
};

const PARTS = {
  header: [pattern('header')],
  footer: [pattern('footer')],
};

module.exports = { TEMPLATES, PARTS };
