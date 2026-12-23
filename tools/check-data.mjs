import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = file => JSON.parse(readFileSync(new URL(file, root), 'utf8'));
const index = read('index.json');
const origin = 'https://data.destinydynasty.site/';
assert.equal(index.news, origin + 'news.json');
assert.equal(index.server, origin + 'launcher/server.json');
const server = read('launcher/server.json');
assert.equal(server.schemaVersion, 1);
assert.match(server.address, /^[a-z0-9.-]+$/i);
assert(Number.isInteger(server.port) && server.port > 0 && server.port <= 65535);
for (const key of ['autoJoinEnabled', 'maintenance']) assert.equal(typeof server[key], 'boolean');

const feed = read('news.json');
assert.equal(feed.schemaVersion, 1);
assert(statSync(new URL('news.json', root)).size <= 128 * 1024);
assert(Array.isArray(feed.items) && feed.items.length <= 32);
const ids = new Set();
for (const item of feed.items) {
  const { id, caption, imageUrl, linkUrl, enabled, title, content, webImageUrl } = item;
  assert(id?.trim() && id.length <= 64 && !ids.has(id), id);
  ids.add(id);
  assert(caption?.trim() && caption.length <= 90 && !/\p{Cc}/u.test(caption), id);
  assert(title?.trim() && content?.trim(), id);
  assert.equal(typeof enabled, 'boolean');
  assert.match(linkUrl, /^https:\/\/destinydynasty\.site\/novedades\/[a-z0-9-]+\/$/);
  for (const image of new Set([imageUrl, webImageUrl ?? imageUrl])) {
    assert.match(image, /^images\/[\w.-]+\.(jpg|png|webp)$/i);
    assert(statSync(new URL(image, root)).size > 0, image);
  }
}
console.log('OK', ids.size, 'noticias, imágenes, índice y servidor');
