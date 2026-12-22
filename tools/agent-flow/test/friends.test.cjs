'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ejs = require('ejs');
const cheerio = require('cheerio');

function render(friends) {
  const template = fs.readFileSync('themes/hingle/layout/friends.ejs', 'utf8');
  return cheerio.load(ejs.render(template, {
    site: { data: { friends } },
    page: { title: '朋友们', content: '<p>友链申请</p>' },
    theme: {}, config: {}, url_for: path => path
  }));
}

test('only the front links to the full blog URL, independently of the flip buttons', () => {
  const friends = [
    { name: 'A & B', avatar: '/a.png', link: 'https://example.org/a?q=1&b=2', desc: 'A<br>朋友', art: 'pixel' },
    { name: '乙', link: 'https://example.org/b' }
  ];
  const $ = render(friends);
  assert.equal($('.friend-card').length, 2);
  $('.friend-card').each((i, el) => {
    const card = $(el);
    assert.equal(card.find('.friend-name').text(), friends[i].name);
    assert.equal(card.find('.friend-front button, .friend-back button').length, 2);
    assert.equal(card.find('button a, a button').length, 0);
    const link = card.find('.friend-front a.friend-host');
    assert.equal(link.length, 1);
    assert.equal(card.find('.friend-back a').length, 0);
    assert.equal(link.attr('href'), friends[i].link);
    assert.equal(link.attr('target'), '_blank');
    assert.match(link.attr('rel'), /noopener/);
    assert.equal(link.attr('draggable'), 'false');
  });
  assert.equal($('.friend-card').first().find('.friend-meta br').length, 1);
  assert.equal($('.friend-card').last().attr('data-art'), 'portrait');
  assert.equal($('.friend-card').last().find('img').first().attr('src'), '/static/img/icon.png');
});

test('the front shows the artwork and host while the back holds the personal introduction', () => {
  const $ = render([
    { name: 'A', link: 'https://www.example.org/blog?tag=test', art: 'pixel', nickname: 'A & B', desc: '本科战友' },
    { name: 'B', link: '/local/' }
  ]);
  assert.deepEqual($('.friend-edition span').map((i, el) => $(el).text()).get(), ['001/002', '002/002']);
  assert.equal($('.friend-host span').first().text(), 'example.org');
  assert.equal($('.friend-host span').last().text(), '访问博客');
  assert.equal($('.friend-artwork strong').first().text(), '像素之城');
  assert.doesNotMatch($('.friend-front').text(), /本科战友|A & B/);
  assert.equal($('.friend-meta strong').first().text(), 'A & B');
  assert.equal($('.friend-meta p').first().text(), '本科战友');
  assert.equal($('.friend-meta strong').last().text(), 'B');
});

test('each portrait selects its foil and supplies the matching reflection layers', () => {
  const $ = render(['pixel', 'orbit', 'tide', undefined].map(art => ({ name: 'A', art })));
  const prints = $('.friend-front .friend-print.card.masked');
  assert.deepEqual(prints.map((i, element) => $(element).attr('data-rarity')).get(),
    ['rare rainbow', 'rare ultra', 'rare holo vmax', 'rare ultra']);
  assert.equal(prints.filter('[data-rarity="rare ultra"][data-subtypes~="supporter"]').length, 2);
  prints.each((i, element) => {
    for (const layer of ['.friend-landscape', '.friend-portrait', '.card__shine', '.card__glare']) {
      assert.equal($(element).children(layer).length, 1);
    }
  });
});

test('shared foil textures resolve relative to every stylesheet that uses them', () => {
  const root = 'themes/hingle/source';
  const head = fs.readFileSync('themes/hingle/layout/_partial/head.ejs', 'utf8');
  const sheets = head.match(/static\/(?:poke-holo|friends)[\w/-]*\.css/g);
  assert.equal(sheets.length, 2);
  const styles = sheets.map(sheet => ({
    dir: path.dirname(path.join(root, sheet)),
    css: fs.readFileSync(path.join(root, sheet), 'utf8')
  }));
  for (const variable of ['--foil', '--glitter']) {
    const pattern = new RegExp(variable + String.raw`:\s*url\(([^)]+)\)`);
    const texture = styles.map(style => style.css.match(pattern)).find(Boolean);
    assert.ok(texture, variable);
    for (const style of styles) {
      if (style.css.includes(`var(${variable})`)) {
        const file = path.join(style.dir, texture[1]);
        assert.ok(fs.existsSync(file), file);
      }
    }
  }
});

test('an empty friends list keeps the application section and skips the interaction script', () => {
  const $ = render([]);
  assert.equal($('.friend-card, script[src$="friends.js"]').length, 0);
  assert.match($('.friends-list').text(), /交换链接/);
  assert.match($('.page-content').text(), /友链申请/);
});
