export type Article = {
  readonly id: string;
  readonly title: string;
  readonly finished: boolean;
};

export type Filter = 'all' | 'unread' | 'finished';

export const FILTER_LABELS = {
  all: 'All articles',
  unread: 'Unread',
  finished: 'Finished',
} as const satisfies Record<Filter, string>;

export function parseFilter(value: string | null): Filter {
  if (value === 'unread' || value === 'finished') {
    return value;
  }
  return 'all';
}

export function visibleArticles(articles: readonly Article[], filter: Filter): readonly Article[] {
  switch (filter) {
    case 'all':
      return articles;
    case 'unread':
      return articles.filter((article) => !article.finished);
    case 'finished':
      return articles.filter((article) => article.finished);
  }
}

type State = { readonly filter: Filter };
type Action =
  | { type: 'filter/changed'; filter: Filter }
  | { type: 'filter/reset' };

export function updateReadingView(state: State, action: Action): State {
  switch (action.type) {
    case 'filter/changed':
      return state.filter === action.filter ? state : { filter: action.filter };
    case 'filter/reset':
      return state.filter === 'all' ? state : { filter: 'all' };
  }
}
