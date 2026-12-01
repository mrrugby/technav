// Add only supplied, reviewed articles here. Each article should provide:
// slug, title, author, publishedAt, updatedAt, category, excerpt, image, metaTitle, metaDescription, content.
export const articles = [];

export const articleBySlug = Object.fromEntries(articles.map((article) => [article.slug, article]));
