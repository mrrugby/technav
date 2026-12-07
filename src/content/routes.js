import { serviceByPath } from "./services.js";
import { articleBySlug } from "./articles.js";
import { siteUrl } from "./site.js";
import { caseStudyBySlug } from "./projects.js";
import { pricingFaqs } from "./pricing.js";

const home = {
  type: "home",
  title: "Web Design, Software & AI Automation in Nairobi | Taifa Devs",
  description: "Taifa Devs builds websites, business systems and AI automation for small businesses in Nairobi. Websites from KES 25,000. Get a clear quote on WhatsApp.",
  canonical: "/",
};

export function normalisePath(path) {
  if (!path || path === "/") return "/";
  return `/${path.replace(/^\/+|\/+$/g, "")}/`;
}

export function getRoute(path) {
  const pathname = normalisePath(path);
  if (pathname === "/") return home;
  if (pathname === "/pricing/") return { type: "pricing", title: "Website & Software Pricing in Kenya | Taifa Devs", description: "See website, software and e-commerce pricing from Taifa Devs. Websites start at KES 25,000, with clear project scopes and FAQs.", canonical: pathname };
  if (pathname === "/work/") return { type: "work", title: "Websites and Systems We've Built in Kenya | Taifa Devs", description: "Explore websites and business systems built by Taifa Devs for bookkeeping, events and small business operations.", canonical: pathname };
  if (pathname === "/about/") return { type: "about", title: "About Taifa Devs | Web Design & Software in Nairobi", description: "Meet Taifa Devs, a Nairobi based web and software practice helping small businesses get online and reduce admin.", canonical: pathname };
  if (pathname === "/contact/") return { type: "contact", title: "Contact Taifa Devs | Get a Clear Project Quote", description: "Contact Taifa Devs in Nairobi about a website, business system or automation project. Get a clear quote on WhatsApp or email.", canonical: pathname };
  if (pathname === "/services/") {
    return { type: "service-index", title: "Technology Services for Businesses | Taifa Devs", description: "Explore website development, custom software, AI automation, e-commerce, SEO, and website support from Taifa Devs.", canonical: pathname };
  }
  if (serviceByPath[pathname]) {
    const service = serviceByPath[pathname];
    return { type: "service", service, title: service.metaTitle, description: service.metaDescription, canonical: pathname };
  }
  const caseMatch = pathname.match(/^\/work\/([^/]+)\/$/);
  if (caseMatch && caseStudyBySlug[caseMatch[1]]) {
    const caseStudy = caseStudyBySlug[caseMatch[1]];
    return { type: "case-study", caseStudy, title: `${caseStudy.client} Case Study | Taifa Devs`, description: caseStudy.metaDescription, canonical: pathname };
  }
  if (pathname === "/insights/") {
    return { type: "insights", title: "Insights | Taifa Devs", description: "Guides to Shopify, websites, software and automation for small businesses in Kenya.", canonical: pathname, noIndex: Object.keys(articleBySlug).length < 3 };
  }
  const articleMatch = pathname.match(/^\/insights\/([^/]+)\/$/);
  if (articleMatch && articleBySlug[articleMatch[1]]) {
    const article = articleBySlug[articleMatch[1]];
    return { type: "article", article, title: article.metaTitle || `${article.title} | Taifa Devs`, description: article.metaDescription || article.excerpt, canonical: pathname, image: article.shareImage || `${siteUrl}${article.image}` };
  }
  return { type: "not-found", title: "Page Not Found | Taifa Devs", description: "The page you are looking for could not be found.", canonical: pathname, noIndex: true };
}

export function getStructuredData(route) {
  const canonicalUrl = `${siteUrl}${route.canonical}`;
  if (route.type === "service") {
    const service = {
      "@context": "https://schema.org",
      "@type": "Service",
      name: route.service.title,
      description: route.description,
      url: canonicalUrl,
      provider: { "@type": "Organization", name: "Taifa Devs", url: siteUrl },
      areaServed: [{ "@type": "City", name: "Nairobi" }, { "@type": "Country", name: "Kenya" }],
    };
    if (!route.service.faqs?.length) return service;
    return {
      "@context": "https://schema.org",
      "@graph": [
        { ...service, "@context": undefined },
        { "@type": "FAQPage", mainEntity: route.service.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
      ],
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
      author: { "@type": "Person", name: route.article.author, url: `${siteUrl}/about/`, image: `${siteUrl}/founder-shaka-senaji-taifa-devs.webp`, worksFor: { "@type": "Organization", name: "Taifa Devs", url: siteUrl } },
      mainEntityOfPage: canonicalUrl,
      publisher: { "@type": "Organization", name: "Taifa Devs", url: siteUrl },
      ...(route.image ? { image: route.image } : {}),
    };
  }
  if (route.type === "home") return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Taifa Devs",
    url: siteUrl,
    logo: `${siteUrl}/taifadevs-mark.png`,
    telephone: "+254 704 210 555",
    areaServed: { "@type": "City", name: "Nairobi" },
    serviceType: ["Web design and development", "Business software", "AI automation", "Shopify and e-commerce", "SEO and digital marketing", "Website maintenance"],
  };
  if (route.type === "about") return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Taifa Devs",
    url: canonicalUrl,
    mainEntity: {
      "@type": "Person",
      name: "Shaka Senaji",
      jobTitle: "Founder, Taifa Devs",
      image: `${siteUrl}/founder-shaka-senaji-taifa-devs.webp`,
      worksFor: { "@type": "Organization", name: "Taifa Devs", url: siteUrl },
    },
  };
  if (route.type === "pricing") return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: pricingFaqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
  };
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Taifa Devs",
    url: siteUrl,
    logo: `${siteUrl}/taifadevs-mark.png`,
    email: "taifa.devs@proton.me",
    telephone: "+254704210555",
    description: home.description,
    areaServed: [{ "@type": "City", name: "Nairobi" }, { "@type": "Country", name: "Kenya" }],
  };
}
