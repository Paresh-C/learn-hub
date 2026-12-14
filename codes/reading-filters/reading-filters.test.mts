import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseFilter, updateReadingView, visibleArticles } from './reading-filters.mts';

const articles = [
  { id: 'types', title: 'Working with TypeScript', finished: true },
  { id: 'review', title: 'Giving a useful review', finished: false },
  { id: 'keyboard', title: 'Testing with a keyboard', finished: false },
];

test('accepts a known filter from a shared URL', () => {
  const params = new URLSearchParams('filter=finished');
  assert.equal(parseFilter(params.get('filter')), 'finished');
});

test('opens the full list if the URL has a missing or outdated filter', () => {
  assert.equal(parseFilter(null), 'all');
  assert.equal(parseFilter('archived'), 'all');
});

test('keeps source order when displaying unread articles', () => {
  assert.deepEqual(visibleArticles(articles, 'unread').map((article) => article.id), ['review', 'keyboard']);
  assert.equal(articles.length, 3);
});

test('returns an empty result if every article is finished', () => {
  assert.deepEqual(visibleArticles([articles[0]], 'unread'), []);
});

test('can change the filter and reset it without mutating earlier state', () => {
  const initial = { filter: 'all' } as const;
  const changed = updateReadingView(initial, { type: 'filter/changed', filter: 'finished' });
  assert.equal(changed.filter, 'finished');
  assert.equal(initial.filter, 'all');
  assert.deepEqual(updateReadingView(changed, { type: 'filter/reset' }), initial);
});
