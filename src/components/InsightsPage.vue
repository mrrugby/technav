<template>
  <section class="projects insights-page">
    <p class="section-kicker">Insights</p>
    <h1>Guides for websites, software and online stores.</h1>
    <p class="lead">Our first guide covers the decisions behind a Shopify store that customers can understand and use, from product details to payment and delivery.</p>
    <div class="project-list work-grid">
      <article v-for="article in articles" :key="article.slug" class="project insight-card">
        <p class="project-meta">{{ article.category }} · {{ formatDate(article.publishedAt) }}</p>
        <h2 class="project-title"><a :href="`/insights/${article.slug}/`">{{ article.title }}</a></h2>
        <p>{{ article.excerpt }}</p>
        <a class="partner-link" :href="`/insights/${article.slug}/`">Read the guide <span aria-hidden="true">↗</span></a>
      </article>
    </div>
  </section>
</template>

<script setup>
import { articles } from "../content/articles.js";

function formatDate(value) {
  return new Intl.DateTimeFormat("en-KE", { dateStyle: "long" }).format(new Date(value));
}
</script>
