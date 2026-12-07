<template>
  <div class="page" id="top">
    <header class="topbar">
      <a class="brand" href="/" aria-label="TaifaDevs home">
        <img class="brand-mark" src="/taifadevs-mark.png" alt="TaifaDevs logo" width="38" height="38" />
        <span class="brand-name">Taifa<span>Devs</span></span>
      </a>

      <button class="menu-toggle" type="button" :aria-expanded="mobileMenuOpen" aria-controls="primary-navigation"
        :aria-label="mobileMenuOpen ? 'Close menu' : 'Open menu'" @click="mobileMenuOpen = !mobileMenuOpen">
        <span></span><span></span>
      </button>

      <nav id="primary-navigation" class="nav" :class="{ 'is-open': mobileMenuOpen }" aria-label="Main navigation">
        <details class="nav-services" :open="servicesMenuOpen">
          <summary class="nav-link"
            :class="{ active: (route.type === 'home' && ['services', 'automation'].includes(activeSection)) || route.type === 'service-index' }"
            @click.prevent="servicesMenuOpen = !servicesMenuOpen">Services</summary>
          <div class="services-dropdown">
            <a href="/services/" @click="closeNavigation">All services</a>
            <a v-for="service in services" :key="service.slug" :href="service.path" @click="closeNavigation">{{
              service.shortTitle }}</a>
          </div>
        </details>

        <a href="/work/" class="nav-link" :class="{ active: ['work', 'case-study'].includes(route.type) }"
          @click="closeNavigation">Work</a>
        <a href="/pricing/" class="nav-link" :class="{ active: route.type === 'pricing' }"
          @click="closeNavigation">Pricing</a>
        <a href="/about/" class="nav-link" :class="{ active: route.type === 'about' }"
          @click="closeNavigation">About</a>
        <a href="/insights/" class="nav-link" :class="{ active: route.type === 'insights' || route.type === 'article' }"
          @click="closeNavigation">Insights</a>
        <a href="/contact/" class="nav-link" :class="{ active: route.type === 'contact' }"
          @click="closeNavigation">Contact</a>
      </nav>

      <div class="header-actions">
        <a class="header-whatsapp" :href="whatsappLink" target="_blank" rel="noopener">WhatsApp</a>
      </div>
    </header>

    <main class="main">
      <div class="container">
        <HomePage v-if="route.type === 'home'" @go-contact="goToContact" />
        <PricingPage v-else-if="route.type === 'pricing'" />
        <WorkPage v-else-if="route.type === 'work'" />
        <CaseStudyPage v-else-if="route.type === 'case-study'" :case-study="route.caseStudy" />
        <AboutPage v-else-if="route.type === 'about'" />
        <Contact v-else-if="route.type === 'contact'" />
        <ServicesIndex v-else-if="route.type === 'service-index'" />
        <ServicePage v-else-if="route.type === 'service'" :service="route.service" />
        <InsightsPage v-else-if="route.type === 'insights'" />
        <ArticlePage v-else-if="route.type === 'article'" :article="route.article" />
        <section v-else class="projects not-found-page">
          <p class="section-kicker">404</p>
          <h1>We couldn't find that page.</h1>
          <p class="lead">The page may have moved, or the address may be incorrect.</p>
          <a class="submit" href="/">Return home</a>
        </section>
      </div>
    </main>

    <footer class="site-footer">
      <div class="footer-business">
        <a class="footer-brand" href="/" aria-label="TaifaDevs home">
          <img src="/taifadevs-mark.png" alt="" width="34" height="34" />
          <span>Taifa<span>Devs</span></span>
        </a>
        <span>Nairobi, Kenya</span>
        <a href="tel:+254704210555">+254 704 210 555</a>
        <a href="mailto:taifa.devs@proton.me">taifa.devs@proton.me</a>
      </div>
      <nav class="footer-nav" aria-label="Footer quick links">
        <a href="/services/">Services</a><a href="/work/">Work</a><a href="/pricing/">Pricing</a>
        <a href="/about/">About</a><a href="/insights/">Insights</a><a href="/contact/">Contact</a>
      </nav>
      <div class="footer-actions">
        <a class="footer-whatsapp" :href="whatsappLink" target="_blank" rel="noopener">WhatsApp <span
            aria-hidden="true">↗</span></a>
        <span>© {{ currentYear }} TaifaDevs</span>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import HomePage from "./components/HomePage.vue";
import ServicesIndex from "./components/ServicesIndex.vue";
import PricingPage from "./components/PricingPage.vue";
import WorkPage from "./components/WorkPage.vue";
import CaseStudyPage from "./components/CaseStudyPage.vue";
import AboutPage from "./components/AboutPage.vue";
import Contact from "./components/Contact.vue";
import ServicePage from "./components/ServicePage.vue";
import InsightsPage from "./components/InsightsPage.vue";
import ArticlePage from "./components/ArticlePage.vue";
import { services } from "./content/services.js";
import { getRoute, getStructuredData, normalisePath } from "./content/routes.js";
import { siteUrl } from "./content/site.js";

const initialPath = typeof window === "undefined" ? globalThis.__PRERENDER_PATH || "/" : window.location.pathname;
const currentPath = ref(normalisePath(initialPath));
const route = computed(() => getRoute(currentPath.value));
const mobileMenuOpen = ref(false);
const servicesMenuOpen = ref(false);
const activeSection = ref("");
const currentYear = new Date().getFullYear();
const whatsappLink = "https://wa.me/254704210555?text=Hi%20TaifaDevs%2C%20I%27d%20like%20help%20with%3A%20";
let revealObserver;
let scrollFrame = 0;

function trackAnalyticsEvent(eventName, data = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: eventName, ...data });
}

function trackOutboundContact(event) {
  const link = event.target.closest("a[href]");
  if (!link) return;
  const href = link.getAttribute("href") || "";
  if (href.includes("wa.me")) trackAnalyticsEvent("whatsapp_click", { link_url: href });
  if (href.startsWith("mailto:")) trackAnalyticsEvent("email_click", { link_url: href });
}

function closeNavigation() {
  mobileMenuOpen.value = false;
  servicesMenuOpen.value = false;
}

function applyPageMetadata(page) {
  if (typeof document === "undefined") return;
  document.title = page.title;
  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute("content", page.description);
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.setAttribute("href", `${siteUrl}${page.canonical}`);
  const robots = document.querySelector('meta[name="robots"]');
  if (robots) robots.setAttribute("content", page.noIndex ? "noindex, follow" : "index, follow");
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute("content", page.title);
  const ogDescription = document.querySelector('meta[property="og:description"]');
  if (ogDescription) ogDescription.setAttribute("content", page.description);
  const ogType = document.querySelector('meta[property="og:type"]');
  if (ogType) ogType.setAttribute("content", page.ogType || "website");
  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.setAttribute("content", `${siteUrl}${page.canonical}`);
  const twitterTitle = document.querySelector('meta[name="twitter:title"]');
  if (twitterTitle) twitterTitle.setAttribute("content", page.title);
  const twitterDescription = document.querySelector('meta[name="twitter:description"]');
  if (twitterDescription) twitterDescription.setAttribute("content", page.description);
  const shareImage = page.image || `${siteUrl}/share-default.png`;
  const ogImage = document.querySelector('meta[property="og:image"]');
  if (ogImage) ogImage.setAttribute("content", shareImage);
  const twitterImage = document.querySelector('meta[name="twitter:image"]');
  if (twitterImage) twitterImage.setAttribute("content", shareImage);
  const jsonLd = document.querySelector("#route-structured-data");
  if (jsonLd) jsonLd.textContent = JSON.stringify(page.type === "not-found" ? {} : getStructuredData(page));
}

function updatePath() {
  currentPath.value = normalisePath(window.location.pathname);
  closeNavigation();
}

function updateActiveSection() {
  const sections = [...document.querySelectorAll(".main section[id]")];
  const threshold = (document.querySelector(".topbar")?.getBoundingClientRect().bottom || 0) + 24;
  let current = sections[0]?.id || "";
  for (const section of sections) {
    if (section.getBoundingClientRect().top > threshold) break;
    current = section.id;
  }
  activeSection.value = current;
}

function scheduleActiveSectionUpdate() {
  if (scrollFrame) return;
  scrollFrame = window.requestAnimationFrame(() => {
    scrollFrame = 0;
    updateActiveSection();
  });
}

function goToContact() {
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

onMounted(() => {
  applyPageMetadata(route.value);
  window.addEventListener("popstate", updatePath);
  document.addEventListener("click", trackOutboundContact);

  if (route.value.type === "home") {
    updateActiveSection();
    window.addEventListener("scroll", scheduleActiveSectionUpdate, { passive: true });
    window.addEventListener("resize", scheduleActiveSectionUpdate);
  }

  if ("IntersectionObserver" in window) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    document.querySelectorAll("[data-reveal]").forEach((target) => {
      target.classList.add("will-reveal");
      revealObserver.observe(target);
    });
  }
});

watch(route, (page) => applyPageMetadata(page));

onUnmounted(() => {
  window.removeEventListener("popstate", updatePath);
  document.removeEventListener("click", trackOutboundContact);
  window.removeEventListener("scroll", scheduleActiveSectionUpdate);
  window.removeEventListener("resize", scheduleActiveSectionUpdate);
  if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
  revealObserver?.disconnect();
});
</script>
