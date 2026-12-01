<template>
  <article v-if="article" class="projects article-page">
    <p class="section-kicker"><a href="/insights/">Insights</a> / {{ article.category }}</p>
    <h1>{{ article.title }}</h1>
    <p class="article-meta">By {{ article.author }}<span v-if="article.publishedAt"> · {{ formatDate(article.publishedAt) }}</span></p>
    <img v-if="article.image" class="article-image" :src="article.image" :alt="article.imageAlt || ''" />
    <p class="lead">{{ article.excerpt }}</p>
    <div class="article-body"><p v-for="(paragraph, index) in article.content" :key="index">{{ paragraph }}</p></div>
    <a class="secondary-cta" href="/insights/">← Back to Insights</a>
  </article>
  <section v-else class="projects not-found-page">
    <p class="section-kicker">Insights</p>
    <h1>That article is not available.</h1>
    <p class="lead">We haven't published an article at this address.</p>
    <a class="submit" href="/insights/">Browse Insights</a>
  </section>
</template>

<script setup>
defineProps({ article: { type: Object, default: null } });

function formatDate(value) {
  return new Intl.DateTimeFormat("en-KE", { dateStyle: "long" }).format(new Date(value));
}
</script>
