type SavedArticle = {
  title: string;
  finished: boolean;
};

type ReadingListResult =
  | { status: 'ready'; articles: SavedArticle[] }
  | { status: 'invalid' };

function isSavedArticle(value: unknown): value is SavedArticle {
  return (
    typeof value === 'object' &&
    value !== null &&
    'title' in value &&
    typeof value.title === 'string' &&
    value.title.trim().length > 0 &&
    'finished' in value &&
    typeof value.finished === 'boolean'
  );
}

export function readSavedArticles(savedText: string | null): ReadingListResult {
  // A missing storage key is normal when someone first opens the app.
  if (savedText === null) {
    return { status: 'ready', articles: [] };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(savedText);
  } catch {
    return { status: 'invalid' };
  }

  if (!Array.isArray(parsed) || !parsed.every(isSavedArticle)) {
    return { status: 'invalid' };
  }

  return { status: 'ready', articles: parsed };
}
