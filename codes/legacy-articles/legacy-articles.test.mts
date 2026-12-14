import assert from 'node:assert/strict';
import { test } from 'node:test';
import { visibleArticles } from '../reading-filters/reading-filters.mts';
import { fromLegacyArticle } from './legacy-articles.mts';

test('a v1 article with a zero progress flag stays unread in the current view', () => {
  const article = fromLegacyArticle({ article_id: 'accessibility', label: 'Keyboard basics', complete: 0 });

  assert.deepEqual(visibleArticles([article], 'unread'), [
    { id: 'accessibility', title: 'Keyboard basics', finished: false },
  ]);
});

test('a v1 article with a one progress flag appears under Finished', () => {
  const article = fromLegacyArticle({ article_id: 'testing', label: 'Testing basics', complete: 1 });

  assert.deepEqual(visibleArticles([article], 'finished'), [
    { id: 'testing', title: 'Testing basics', finished: true },
  ]);
});
