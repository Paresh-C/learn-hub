export type ReadingEntry = {
  readonly ownerId: string;
  readonly articleId: string;
  readonly finished: boolean;
};

type SaveResult =
  | { status: 204 }
  | { status: 400 }
  | { status: 401 }
  | { status: 404 };

export function saveReadingProgress(
  entries: ReadingEntry[],
  sessionUserId: string | null,
  articleId: string,
  body: unknown,
): SaveResult {
  if (sessionUserId === null) {
    return { status: 401 };
  }

  if (
    typeof body !== 'object' ||
    body === null ||
    !('finished' in body) ||
    typeof body.finished !== 'boolean'
  ) {
    return { status: 400 };
  }

  const index = entries.findIndex(
    (entry) => entry.ownerId === sessionUserId && entry.articleId === articleId,
  );

  if (index === -1) {
    return { status: 404 };
  }

  entries[index] = { ...entries[index], finished: body.finished };
  return { status: 204 };
}
