<template>
  <section class="projects insights-page">
    <p class="section-kicker">Insights</p>
    <h1>Practical ideas for using technology in business.</h1>
    <p class="lead">We are preparing useful articles for businesses in Kenya and beyond. No articles have been published yet.</p>
    <h2>Topics we plan to cover</h2>
    <div class="service-card-grid insight-category-grid">
      <article v-for="category in categories" :key="category.title" class="project service-info-card">
        <h3>{{ category.title }}</h3>
        <p>{{ category.description }}</p>
      </article>
    </div>
    <div class="insights-empty-state">
      <h2>New articles are in preparation.</h2>
      <p>In the meantime, tell us what you would like to improve in your business.</p>
      <a class="submit" href="/#contact">Talk to Taifa Devs</a>
    </div>
  </section>
</template>

<script setup>
const categories = [
  { title: "AI & Automation", description: "Practical ways to reduce repetitive work and connect business tools." },
  { title: "Business Technology", description: "Choosing and using technology to support everyday operations." },
  { title: "Web Development", description: "Websites and applications that help businesses serve customers." },
  { title: "Digital Marketing & SEO", description: "Clear guidance on search visibility and useful online content." },
  { title: "Business Growth", description: "Technology considerations for small and growing businesses." },
];
</script>
