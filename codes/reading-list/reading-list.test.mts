import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readSavedArticles } from './reading-list.mts';

test('starts with an empty list when nothing has been saved', () => {
  assert.deepEqual(readSavedArticles(null), { status: 'ready', articles: [] });
});

test('accepts a saved empty list', () => {
  assert.deepEqual(readSavedArticles('[]'), { status: 'ready', articles: [] });
});

test('loads articles and preserves their reading progress', () => {
  const articles = [
    { title: 'Getting started with TypeScript', finished: true },
    { title: 'Testing the cases that matter', finished: false },
  ];

  assert.deepEqual(readSavedArticles(JSON.stringify(articles)), {
    status: 'ready',
    articles,
  });
});

test('reports an invalid list when the saved text is broken JSON', () => {
  assert.deepEqual(readSavedArticles('[{"title":'), { status: 'invalid' });
});

test('rejects valid JSON that is not a list', () => {
  assert.deepEqual(readSavedArticles('null'), { status: 'invalid' });
});

test('rejects a list if even one article has the wrong field type', () => {
  const savedText = JSON.stringify([
    { title: 'TypeScript basics', finished: true },
    { title: 'Testing', finished: 'false' },
  ]);

  assert.deepEqual(readSavedArticles(savedText), { status: 'invalid' });
});

test('rejects an article with a blank title', () => {
  assert.deepEqual(readSavedArticles('[{"title":"  ","finished":false}]'), {
    status: 'invalid',
  });
});
