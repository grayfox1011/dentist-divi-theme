// Templates are plain .html: no translatable text here, the words live in the patterns.
const { b, space, section, row } = require('./blocks');
const { pageHead } = require('./patterns');

const pattern = slug => b('core/pattern', { slug: `dimora/${slug}` });
const part = (slug, tagName) => b('core/template-part', { slug, tagName });

const page = inner => [
  part('header', 'header'),
  b('core/group', { tagName: 'main', style: { spacing: { margin: { top: '0' }, blockGap: '0' } }, layout: { type: 'default' } }, inner),
  part('footer', 'footer'),
];

const content = (className = 'dimora-content') => b('core/post-content', { align: 'full', className, layout: { type: 'constrained' } });

const TEMPLATES = {
  'front-page': page([pattern('front-page')]),

  page: page([
    pageHead([b('core/post-title', { level: 1, className: 'dimora-split' })]),
    content(),
    pattern('comments'),
  ]),

  'page-no-title': page([content(), pattern('comments')]),

  single: page([
    pageHead([
      row({ name: 'Details', gap: '14px' }, [b('core/post-terms', { term: 'category', className: 'is-style-dimora-label' }), b('core/post-date', { className: 'is-style-dimora-label' })]),
      b('core/post-title', { level: 1, className: 'dimora-split', style: { typography: { fontSize: 'clamp(38px, 5.6vw, 88px)' } } }),
    ]),
    section({ name: 'Article', tagName: 'article', bg: 'base', top: '0px', bottom: space('80'), gap: space('70') }, [
      b('core/post-featured-image', { align: 'wide', aspectRatio: '16/9', className: 'dimora-image dimora-parallax' }),
      content('dimora-article'),
      b('core/post-terms', { term: 'post_tag', className: 'dimora-tags' }),
    ]),
    pattern('comments'),
    pattern('post-footer'),
  ]),

  // the blog, and the fallback for everything else
  index: page([pattern('blog-header'), pattern('posts-loop')]),

  archive: page([
    pageHead([b('core/query-title', { type: 'archive', level: 1, className: 'dimora-split' }), b('core/term-description')]),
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
