import type { Article } from '../reading-filters/reading-filters.mts';

type LegacyArticle = {
  article_id: string;
  label: string;
  complete: 0 | 1;
};

// Remove under READ-52 when the last supported client stops using the v1 response.
export function fromLegacyArticle(article: LegacyArticle): Article {
  return {
    id: article.article_id,
    title: article.label,
    finished: article.complete === 1,
  };
}
