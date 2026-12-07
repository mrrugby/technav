<template>
  <article v-if="article" class="projects article-page">
    <p class="section-kicker"><a href="/insights/">Insights</a> / {{ article.category }}</p>
    <h1>{{ article.title }}</h1>
    <p class="article-meta article-author"><img :src="founderImage" alt="" width="1024" height="1536" loading="lazy"
        @error="$event.currentTarget.hidden = true" />By {{ article.author }}<span v-if="article.publishedAt"> ·
        Published {{ formatDate(article.publishedAt) }}</span><span
        v-if="article.updatedAt && article.updatedAt !== article.publishedAt"> · Updated {{
          formatDate(article.updatedAt) }}</span></p>
    <img v-if="article.image" class="article-image" :src="article.image" :alt="article.imageAlt || ''"
      :width="article.imageWidth || 1200" :height="article.imageHeight || 630" fetchpriority="high" />
    <p class="lead">{{ article.excerpt }}</p>
    <div class="article-body">
      <section v-for="section in article.content" :key="section.heading">
        <h2>{{ section.heading }}</h2>
        <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
      </section>
    </div>
    <p v-if="article.slug === 'shopify-store-success'" class="shopify-pricing-note">
      Pricing note checked 8 December 2026. Shopify’s third-party transaction charge can vary by plan and location,
      while the payment gateway charges its own processing fee. <a href="https://www.shopify.com/pricing"
        target="_blank" rel="noopener">Check Shopify’s pricing page</a> and the <a
        href="https://help.shopify.com/en/manual/payments/third-party-providers" target="_blank" rel="noopener">gateway
        terms</a> before choosing a setup.
    </p>
    <section class="article-cta">
      <h2>Planning a Shopify store?</h2>
      <p>We can help plan your product catalogue, checkout and order workflow for your business.</p>
      <a class="submit" :href="article.relatedServicePath">{{ article.relatedServiceTitle }} <span
          aria-hidden="true">↗</span></a>
      <a class="secondary-cta" href="/pricing/">See pricing</a>
      <a class="secondary-cta" href="/contact/">Talk to TaifaDevs</a>
    </section>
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
const founderImage = "/founder-shaka-senaji-taifa-devs.webp";

function formatDate(value) {
  return new Intl.DateTimeFormat("en-KE", { dateStyle: "long" }).format(new Date(value));
}
</script>
