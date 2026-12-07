export const caseStudies = [
  {
    slug: "auriva-bookkeeping",
    path: "/work/auriva-bookkeeping/",
    client: "Auriva Bookkeeping",
    ownership: "Client project",
    category: "Bookkeeping & accounting",
    summary:
      "A website for a bookkeeping business offering payroll, VAT support and financial analysis.",
    problem:
      "Potential clients needed one clear place to understand Auriva's bookkeeping, payroll, VAT support and financial analysis services.",
    build:
      "TaifaDevs built a business website that groups the firm's bookkeeping, payroll, VAT support and financial analysis information, with a direct enquiry path.",
    result:
      "Prospective clients can review Auriva's services and contact the firm from one shareable website.",
    outcome:
      "Puts Auriva’s service information and enquiry path in one shareable website.",
    liveUrl: "https://aurivabookkeeping.com/",
    servicePath: "/services/web-development/",
    serviceTitle: "Web Design & Development",
    metaDescription:
      "See how TaifaDevs built Auriva Bookkeeping a website to explain its bookkeeping, payroll, VAT support and financial analysis services.",
  },
  {
    slug: "big-spender-events",
    path: "/work/big-spender-events/",
    client: "Big Spender Events",
    ownership: "Client project",
    category: "Events",
    summary:
      "An events website that gives the brand a place to present its work and connect with clients.",
    problem:
      "The events brand needed a clear online presence where potential clients could learn about the business and enquire about its services.",
    build:
      "TaifaDevs built a website to introduce the brand, present its event work and give visitors a direct path to contact the business.",
    result:
      "Prospective event clients can view the brand's work and reach out through its dedicated website.",
    outcome:
      "Gives event clients one place to explore the brand’s work and enquire.",
    liveUrl: "https://bigspender.site/",
    servicePath: "/services/web-development/",
    serviceTitle: "Web Design & Development",
    metaDescription:
      "See how TaifaDevs built Big Spender Events a website to present its brand and help potential clients get in touch.",
  },
  {
    slug: "debtly",
    path: "/work/debtly/",
    client: "Debtly",
    ownership: "Own project",
    category: "Business software",
    summary:
      "A customer balance tracking tool for businesses managing money owed to them.",
    problem:
      "businesses can lose track of customer balances when amounts and follow-ups live in separate notes or spreadsheets.",
    build:
      "TaifaDevs built Debtly as a focused tool for recording customer balances and keeping debt follow-ups organised.",
    result:
      "A business can review customer balances and identify which follow-ups need attention in one tool.",
    outcome: "Brings customer balances and follow-up tracking into one tool.",
    liveUrl: "",
    servicePath: "/services/app-development/",
    serviceTitle: "App & Software Development",
    metaDescription:
      "Learn about Debtly, a customer balance tracking tool built by TaifaDevs for businesses.",
  },
  {
    slug: "shaka-senaji-portfolio",
    path: "/work/shaka-senaji-portfolio/",
    client: "Shaka Senaji Portfolio",
    ownership: "Own project",
    category: "Developer portfolio",
    summary:
      "A conversational CV and portfolio experience for presenting Shaka Senaji's work.",
    problem:
      "A standard CV can make it hard for visitors to explore a developer's experience and selected projects in one place.",
    build:
      "TaifaDevs built a portfolio site that brings profile information and selected work into a conversational experience.",
    result:
      "Visitors can explore the developer's profile and projects in a dedicated online portfolio.",
    outcome:
      "Brings profile information and selected projects into one online portfolio.",
    liveUrl: "https://portfolio.technav.store/",
    servicePath: "/services/web-development/",
    serviceTitle: "Web Design & Development",
    metaDescription:
      "Explore the conversational CV and portfolio website for developer Shaka Senaji, built by TaifaDevs.",
  },
];

export const caseStudyBySlug = Object.fromEntries(
  caseStudies.map((project) => [project.slug, project]),
);
