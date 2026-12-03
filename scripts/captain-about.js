/* global hexo */
'use strict';

const { readFile } = require('node:fs/promises');
const path = require('node:path');

// Both URLs serve the same scene. The base also works when Hexo is hosted in a subdirectory.
hexo.extend.generator.register('captain-about', async function (locals) {
  const entry = await readFile(path.join(this.source_dir, 'labs/zero-port/index.html'), 'utf8');
  const head = '<head>\n    <base href="../labs/zero-port/">\n' +
    '    <noscript><meta http-equiv="refresh" content="0; url=../../about/profile/"></noscript>';
  // Keep one timestamp per published post, including posts omitted from the homepage.
  const postDates = locals.posts.filter(post => post.published).map(post => post.date.valueOf());
  postDates.sort((a, b) => a - b);
  return [
    { path: 'about/index.html', data: entry.replace('<head>', head) },
    { path: 'labs/zero-port/post-dates.json', data: JSON.stringify(postDates) + '\n' },
  ];
});
