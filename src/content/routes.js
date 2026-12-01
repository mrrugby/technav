import { serviceByPath } from "./services.js";
import { articleBySlug } from "./articles.js";
import { siteUrl } from "./site.js";

const home = {
  type: "home",
  title: "Taifa Devs | Technology That Moves Your Business Forward",
  description: "Taifa Devs helps businesses in Kenya and internationally build professional websites, useful software and practical AI-powered automation.",
  canonical: "/",
};

export function normalisePath(path) {
  if (!path || path === "/") return "/";
  return `/${path.replace(/^\/+|\/+$/g, "")}/`;
}

export function getRoute(path) {
  const pathname = normalisePath(path);
  if (pathname === "/") return home;
  if (pathname === "/services/") {
    return { type: "service-index", title: "Technology Services for Businesses | Taifa Devs", description: "Explore website development, custom software, AI automation, e-commerce, SEO, and website support from Taifa Devs.", canonical: pathname };
  }
  if (serviceByPath[pathname]) {
    const service = serviceByPath[pathname];
    return { type: "service", service, title: service.metaTitle, description: service.metaDescription, canonical: pathname };
  }
  if (pathname === "/insights/") {
    return { type: "insights", title: "Insights | Taifa Devs", description: "Practical articles about business technology, automation, websites and digital growth from Taifa Devs.", canonical: pathname, noIndex: articlesAreEmpty() };
  }
  const articleMatch = pathname.match(/^\/insights\/([^/]+)\/$/);
  if (articleMatch && articleBySlug[articleMatch[1]]) {
    const article = articleBySlug[articleMatch[1]];
    return { type: "article", article, title: article.metaTitle || `${article.title} | Taifa Devs`, description: article.metaDescription || article.excerpt, canonical: pathname };
  }
  return { type: "not-found", title: "Page Not Found | Taifa Devs", description: "The page you are looking for could not be found.", canonical: pathname, noIndex: true };
}

function articlesAreEmpty() {
  return Object.keys(articleBySlug).length === 0;
}

export function getStructuredData(route) {
  const canonicalUrl = `${siteUrl}${route.canonical}`;
  if (route.type === "service") {
    return {
      "@context": "https://schema.org",
      "@type": "Service",
      name: route.service.title,
      description: route.description,
      url: canonicalUrl,
      provider: { "@type": "Organization", name: "Taifa Devs", url: siteUrl },
      areaServed: [{ "@type": "Country", name: "Kenya" }, "International"],
    };
  }
  if (route.type === "article") {
    return {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: route.article.title,
      description: route.description,
      datePublished: route.article.publishedAt,
      dateModified: route.article.updatedAt || route.article.publishedAt,
      author: { "@type": "Person", name: route.article.author },
      mainEntityOfPage: canonicalUrl,
      publisher: { "@type": "Organization", name: "Taifa Devs", url: siteUrl },
      ...(route.article.image ? { image: route.article.image } : {}),
    };
  }
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Taifa Devs",
    url: siteUrl,
    logo: `${siteUrl}/taifadevs-mark.png`,
    email: "taifa.devs@proton.me",
    telephone: "+254704210555",
    description: home.description,
    areaServed: [{ "@type": "Country", name: "Kenya" }, "International"],
  };
}
