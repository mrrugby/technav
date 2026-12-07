import { serviceByPath } from "./services.js";
import { articleBySlug } from "./articles.js";
import { siteUrl } from "./site.js";
import { caseStudyBySlug } from "./projects.js";
import { pricingFaqs } from "./pricing.js";

const home = {
  type: "home",
  title: "Web Design, Software & AI Automation in Nairobi | TaifaDevs",
  description:
    "TaifaDevs builds websites, business systems and AI automation for businesses in Nairobi. Websites from KES 25,000. Get a clear quote on WhatsApp.",
  canonical: "/",
};

const homeFaqs = [
  {
    question: "How much does a website cost?",
    answer:
      "Websites start at KES 25,000. The final quote depends on the pages, content and features you need.",
  },
  {
    question: "How long does a website take?",
    answer:
      "A starter website usually takes 3–7 days after the content and required access are ready. Larger sites and systems take longer.",
  },
  {
    question: "Can you add M-Pesa payments?",
    answer:
      "Where the platform and payment gateway support it, we can scope M-Pesa STK Push or till and paybill instructions. Gateway charges and approvals are separate.",
  },
  {
    question: "What support is included after launch?",
    answer:
      "Website packages include 30 days of free fixes for issues in the delivered scope.",
  },
];

export function normalisePath(path) {
  if (!path || path === "/") return "/";
  return `/${path.replace(/^\/+|\/+$/g, "")}/`;
}

export function getRoute(path) {
  const pathname = normalisePath(path);
  if (pathname === "/") return home;
  if (pathname === "/pricing/")
    return {
      type: "pricing",
      title: "Website & Software Pricing in Kenya | TaifaDevs",
      description:
        "See website, software and e-commerce pricing from TaifaDevs. Websites start at KES 25,000, with clear project scopes and FAQs.",
      canonical: pathname,
    };
  if (pathname === "/work/")
    return {
      type: "work",
      title: "Websites and Systems We've Built in Kenya | TaifaDevs",
      description:
        "Explore websites and business systems built by TaifaDevs for bookkeeping, events and small business operations.",
      canonical: pathname,
    };
  if (pathname === "/about/")
    return {
      type: "about",
      title: "About TaifaDevs | Web Design & Software in Nairobi",
      description:
        "Meet TaifaDevs, a Nairobi based web and software practice helping businesses get online and reduce admin.",
      canonical: pathname,
    };
  if (pathname === "/contact/")
    return {
      type: "contact",
      title: "Contact TaifaDevs in Nairobi | Get a Project Quote",
      description:
        "Contact Shaka Senaji at TaifaDevs in Nairobi about a website, business system or automation project. Get a clear quote by WhatsApp, email or phone.",
      canonical: pathname,
    };
  if (pathname === "/services/") {
    return {
      type: "service-index",
      title: "Technology Services for Businesses | TaifaDevs",
      description:
        "Explore website development, custom software, AI automation, e-commerce, SEO, and website support from TaifaDevs.",
      canonical: pathname,
    };
  }
  if (serviceByPath[pathname]) {
    const service = serviceByPath[pathname];
    return {
      type: "service",
      service,
      title: service.metaTitle,
      description: service.metaDescription,
      canonical: pathname,
    };
  }
  const caseMatch = pathname.match(/^\/work\/([^/]+)\/$/);
  if (caseMatch && caseStudyBySlug[caseMatch[1]]) {
    const caseStudy = caseStudyBySlug[caseMatch[1]];
    const title =
      caseStudy.slug === "auriva-bookkeeping"
        ? "Bookkeeping Website Design in Kenya: Auriva Case Study | TaifaDevs"
        : caseStudy.slug === "big-spender-events"
          ? "Event Website Design: Big Spender Events Case Study | TaifaDevs"
          : caseStudy.slug === "debtly"
            ? "Customer Balance Tracking Software: Debtly Case Study | TaifaDevs"
            : "Developer Portfolio Website: Shaka Senaji Case Study | TaifaDevs";
    return {
      type: "case-study",
      caseStudy,
      title,
      description: caseStudy.metaDescription,
      canonical: pathname,
    };
  }
  if (pathname === "/insights/") {
    return {
      type: "insights",
      title: "Insights | TaifaDevs",
      description:
        "Guides to Shopify, websites, software and automation for businesses in Kenya.",
      canonical: pathname,
    };
  }
  const articleMatch = pathname.match(/^\/insights\/([^/]+)\/$/);
  if (articleMatch && articleBySlug[articleMatch[1]]) {
    const article = articleBySlug[articleMatch[1]];
    return {
      type: "article",
      article,
      title: article.metaTitle || `${article.title} | TaifaDevs`,
      description: article.metaDescription || article.excerpt,
      canonical: pathname,
      image: article.shareImage || `${siteUrl}${article.image}`,
      ogType: "article",
    };
  }
  return {
    type: "not-found",
    title: "Page Not Found | TaifaDevs",
    description: "The page you are looking for could not be found.",
    canonical: pathname,
    noIndex: true,
  };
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
      provider: { "@type": "Organization", name: "TaifaDevs", url: siteUrl },
      areaServed: [
        { "@type": "City", name: "Nairobi" },
        { "@type": "Country", name: "Kenya" },
      ],
    };
    if (!route.service.faqs?.length) return service;
    return {
      "@context": "https://schema.org",
      "@graph": [
        { ...service, "@context": undefined },
        {
          "@type": "FAQPage",
          mainEntity: route.service.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        },
      ],
    };
  }
  if (route.type === "article") {
    return {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: route.article.title,
      description: route.description,
      datePublished: route.article.publishedAt,
      dateModified: route.article.updatedAt || route.article.publishedAt,
      author: {
        "@type": "Person",
        name: route.article.author,
        url: `${siteUrl}/about/`,
        image: `${siteUrl}/founder-shaka-senaji-taifa-devs.webp`,
        worksFor: { "@type": "Organization", name: "TaifaDevs", url: siteUrl },
      },
      mainEntityOfPage: canonicalUrl,
      publisher: { "@type": "Organization", name: "TaifaDevs", url: siteUrl },
      ...(route.image ? { image: route.image } : {}),
    };
  }
  if (route.type === "home")
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "ProfessionalService",
          name: "TaifaDevs",
          url: siteUrl,
          logo: `${siteUrl}/taifadevs-mark.png`,
          telephone: "+254 704 210 555",
          areaServed: { "@type": "City", name: "Nairobi" },
          serviceType: [
            "Web design and development",
            "Business software",
            "AI automation",
            "Shopify and e-commerce",
            "SEO and digital marketing",
            "Website maintenance",
          ],
        },
        {
          "@type": "FAQPage",
          mainEntity: homeFaqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        },
      ],
    };
  if (route.type === "about")
    return {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: "About TaifaDevs",
      url: canonicalUrl,
      mainEntity: {
        "@type": "Person",
        name: "Shaka Senaji",
        jobTitle: "Founder, TaifaDevs",
        image: `${siteUrl}/founder-shaka-senaji-taifa-devs.webp`,
        worksFor: { "@type": "Organization", name: "TaifaDevs", url: siteUrl },
      },
    };
  if (route.type === "pricing")
    return {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: pricingFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    };
  if (route.type === "contact")
    return {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      name: "Contact TaifaDevs in Nairobi",
      url: canonicalUrl,
      mainEntity: {
        "@type": "LocalBusiness",
        name: "TaifaDevs",
        url: siteUrl,
        email: "taifa.devs@proton.me",
        telephone: "+254 704 210 555",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Nairobi",
          addressCountry: "KE",
        },
        areaServed: { "@type": "City", name: "Nairobi" },
      },
    };
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "TaifaDevs",
    url: siteUrl,
    logo: `${siteUrl}/taifadevs-mark.png`,
    email: "taifa.devs@proton.me",
    telephone: "+254704210555",
    description: home.description,
    areaServed: [
      { "@type": "City", name: "Nairobi" },
      { "@type": "Country", name: "Kenya" },
    ],
  };
}
