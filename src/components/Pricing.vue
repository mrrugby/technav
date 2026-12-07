<template>
  <section class="projects pricing-teaser" aria-labelledby="pricing-teaser-title">
    <p class="section-kicker">Pricing</p>
    <h2 id="pricing-teaser-title">Clear starting prices for your next step.</h2>
    <div class="home-pricing-grid">
      <a v-for="tier in tiers" :key="tier.name" class="home-pricing-card" href="/pricing/">
        <span>{{ tier.name }}</span><strong>{{ tier.price }}</strong><span class="partner-link">View package →</span>
      </a>
    </div>
    <a class="submit" href="/pricing/">See full pricing <span aria-hidden="true">→</span></a>
  </section>
</template>

<script setup>
const tiers = [
  { name: "Starter Website", price: "KES 25,000" },
  { name: "Business Website", price: "KES 40,000–70,000" },
  { name: "Business System", price: "From KES 80,000" },
  { name: "E-commerce & Payments", price: "From KES 120,000" },
];
</script>
