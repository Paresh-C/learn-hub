import assert from 'node:assert/strict';
import { test } from 'node:test';
import { saveReadingProgress } from './reading-progress.mts';

const readerEntry = { ownerId: 'reader-a', articleId: 'types', finished: false };

test('saving the same requested state twice keeps the same result', () => {
  const entries = [{ ...readerEntry }];
  const body = { finished: true };

  assert.deepEqual(saveReadingProgress(entries, 'reader-a', 'types', body), { status: 204 });
  assert.deepEqual(saveReadingProgress(entries, 'reader-a', 'types', body), { status: 204 });
  assert.deepEqual(entries, [{ ...readerEntry, finished: true }]);
});

test('changing one personal list leaves the other reader’s entry alone', () => {
  const otherEntry = { ...readerEntry, ownerId: 'reader-b' };
  const entries = [{ ...readerEntry }, otherEntry];

  saveReadingProgress(entries, 'reader-a', 'types', { finished: true });

  assert.deepEqual(entries, [{ ...readerEntry, finished: true }, otherEntry]);
});

test('requires a signed-in reader', () => {
  const entries = [{ ...readerEntry }];
  assert.deepEqual(saveReadingProgress(entries, null, 'types', { finished: true }), { status: 401 });
  assert.deepEqual(entries, [readerEntry]);
});

test('returns the same response for absent entries and entries outside the personal list', () => {
  const entries = [{ ...readerEntry }];
  const body = { finished: true };

  assert.deepEqual(saveReadingProgress(entries, 'reader-b', 'types', body), { status: 404 });
  assert.deepEqual(saveReadingProgress(entries, 'reader-b', 'missing', body), { status: 404 });
  assert.deepEqual(entries, [readerEntry]);
});

test('rejects a malformed progress value without changing the saved entry', () => {
  const entries = [{ ...readerEntry }];

  assert.deepEqual(saveReadingProgress(entries, 'reader-a', 'types', { finished: 'false' }), { status: 400 });
  assert.deepEqual(entries, [readerEntry]);
});
