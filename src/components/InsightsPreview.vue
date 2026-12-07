<template>
  <section id="insights" class="projects insights-preview">
    <p class="section-kicker">From the blog</p>
    <h2>Ideas, answers and updates for doing business online.</h2>
    <a class="insight-feature-card" href="/insights/shopify-store-success/">
      <img :src="article.image" :alt="article.imageAlt" width="1920" height="1080" loading="lazy" />
      <div><p class="project-meta">{{ article.category }} · {{ formatDate(article.publishedAt) }}</p><h3>{{ article.title }}</h3><span class="partner-link">Read the guide <span aria-hidden="true">↗</span></span></div>
    </a>
  </section>
</template>

<script setup>
import { articles } from "../content/articles.js";

const article = articles[0];
function formatDate(value) { return new Intl.DateTimeFormat("en-KE", { dateStyle: "long" }).format(new Date(value)); }
</script>
