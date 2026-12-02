<template>
  <div class="page" id="top">
<<<<<<< HEAD
    <div class="bg-texture" aria-hidden="true"></div>

    <header class="topbar">
      <a class="brand" href="#top">
        <img src="/logo-white.webp" alt="taifadevs logo" width="120" height="40" decoding="async"
          fetchpriority="high" />
      </a>

      <nav class="nav">
        <a href="#services" class="nav-link">
          <svg class="nav-ico" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 4h7v7H4V4zm9 0h7v7h-7V4zM4 13h7v7H4v-7zm9 0h7v7h-7v-7z"></path>
          </svg>
          <span>Services</span>
        </a>

        <a href="#pricing" class="nav-link">
          <svg class="nav-ico" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 10V4H14L4 14l6 6 10-10zm-5.5 1.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"></path>
          </svg>
          <span>Pricing</span>
        </a>

        <a href="#projects" class="nav-link">
          <svg class="nav-ico" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M10 4h4l1 2h5v14H4V6h5l1-2zm2 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"></path>
          </svg>
          <span>Projects</span>
        </a>

        <a href="#contact" class="nav-link">
          <svg class="nav-ico" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 4H4v14h4v3l4-3h8V4zm-2 6H6V8h12v2zm0 4H6v-2h12v2z"></path>
          </svg>
          <span>Contacts</span>
        </a>
      </nav>

      <button class="icon-btn" type="button" @click="toggleTheme" aria-label="Toggle theme" :title="themeLabel">
        <span class="dot"></span>
      </button>


=======
    <header class="topbar">
      <a class="brand" href="/#top" aria-label="Taifa Devs home">
        <img class="brand-mark" src="/taifadevs-mark.png" alt="TaifaDevs logo" width="38" height="38" />
        <span class="brand-name">TaifaDevs</span>
      </a>

      <button class="menu-toggle" type="button" :aria-expanded="mobileMenuOpen" aria-controls="primary-navigation"
        :aria-label="mobileMenuOpen ? 'Close menu' : 'Open menu'" @click="mobileMenuOpen = !mobileMenuOpen">
        <span></span><span></span>
      </button>

      <nav id="primary-navigation" class="nav" :class="{ 'is-open': mobileMenuOpen }" aria-label="Main navigation">
        <a href="/#top" class="nav-link"
          :class="{ active: route.type === 'home' && (!activeSection || activeSection === 'hero') }"
          @click="closeNavigation">Home</a>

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

        <a href="/#projects" class="nav-link"
          :class="{ active: route.type === 'home' && ['projects', 'partners'].includes(activeSection) }"
          @click="closeNavigation">Our Work</a>
        <a href="/#about" class="nav-link" :class="{ active: route.type === 'home' && activeSection === 'about' }"
          @click="closeNavigation">About</a>
        <a href="/insights/" class="nav-link" :class="{ active: route.type === 'insights' || route.type === 'article' }"
          @click="closeNavigation">Insights</a>
        <a href="/#contact" class="nav-link" :class="{ active: route.type === 'home' && activeSection === 'contact' }"
          @click="closeNavigation">Contact</a>
      </nav>

      <div class="header-actions">
        <a class="header-whatsapp" :href="whatsappLink" target="_blank" rel="noopener">WhatsApp</a>
      </div>
>>>>>>> dev
    </header>

    <main class="main">
      <div class="container">
<<<<<<< HEAD
        <!-- HERO -->
        <section id="hero">
          <Hero @go-contact="goToContact" />
        </section>

        <!-- SERVICES -->
        <section id="services">
          <Services />
        </section>

        <!-- PRICING -->
        <section id="pricing">
          <Pricing />
        </section>

        <!-- WORK -->
        <section id="projects">
          <Suspense>
            <Work />
          </Suspense>
        </section>

        <!-- CONTACT -->
        <section id="contact">
          <Suspense>
            <Contact />
          </Suspense>
        </section>

      </div>
    </main>
=======
        <HomePage v-if="route.type === 'home'" @go-contact="goToContact" />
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
      <a class="footer-brand" href="/#top" aria-label="Taifa Devs home">
        <img src="/taifadevs-mark.png" alt="" width="34" height="34" />
        <span>TaifaDevs</span>
      </a>
      <span>© {{ currentYear }} TaifaDevs</span>
    </footer>
>>>>>>> dev
  </div>
</template>

<script setup>
<<<<<<< HEAD
import { defineAsyncComponent, ref, computed, onMounted } from "vue";

const Work = defineAsyncComponent(() =>
  import("./components/Work.vue")
);

const Contact = defineAsyncComponent(() =>
  import("./components/Contact.vue")
);

import Hero from "./components/Hero.vue";
import Services from "./components/Services.vue";
import Pricing from "./components/Pricing.vue";

const email = ref("");
const emailEl = ref(null);
const theme = ref(localStorage.getItem("taifa_theme") || "dark");

function goToContact() {
  document.getElementById("contact")?.scrollIntoView({
    behavior: "auto",
    block: "start"
  });
}

function setTheme(t) {
  theme.value = t;
  document.documentElement.setAttribute("data-theme", t);
  localStorage.setItem("taifa_theme", t);
}

function toggleTheme() {
  setTheme(theme.value === "dark" ? "light" : "dark");
}
onMounted(() => {
  setTheme(theme.value);
});

const themeLabel = computed(() => {
  return theme.value === "dark"
    ? "Switch to light"
    : "Switch to dark";
});


function submit() {
  const v = email.value.trim();
  if (!v) return;

  window.location.href =
    `mailto:hello@taifadevs.com?subject=TaifaDevs%20Inquiry&body=` +
    encodeURIComponent(
      `My email is: ${v}\n\nWhat I need:\n- (Starter / Business / System / E-commerce)\n\nBusiness name:\n\nShort description:\n`
    );

  email.value = "";
}


=======
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import HomePage from "./components/HomePage.vue";
import ServicesIndex from "./components/ServicesIndex.vue";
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
const whatsappLink = "https://wa.me/254704210555";
let revealObserver;
let scrollFrame = 0;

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
  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.setAttribute("content", `${siteUrl}${page.canonical}`);
  const twitterTitle = document.querySelector('meta[name="twitter:title"]');
  if (twitterTitle) twitterTitle.setAttribute("content", page.title);
  const twitterDescription = document.querySelector('meta[name="twitter:description"]');
  if (twitterDescription) twitterDescription.setAttribute("content", page.description);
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
  window.removeEventListener("scroll", scheduleActiveSectionUpdate);
  window.removeEventListener("resize", scheduleActiveSectionUpdate);
  if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
  revealObserver?.disconnect();
});
>>>>>>> dev
</script>
