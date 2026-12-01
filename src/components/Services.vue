<template>
  <section id="services" class="projects" aria-label="Services">
    <p class="section-kicker">Services</p>
    <h2>Technology solutions built around your business.</h2>
    <p class="section-intro">From building your online presence to automating repetitive business processes, we help you put technology to work.</p>

    <div class="service-card-grid">
      <a v-for="(service, index) in services" :key="service.slug" class="project service-info-card" :href="service.path">
        <span class="service-number">{{ String(index + 1).padStart(2, '0') }}</span>
        <h3>{{ service.shortTitle }}</h3>
        <p>{{ service.summary }}</p>
        <span class="partner-link">Learn more <span aria-hidden="true">↗</span></span>
      </a>
    </div>
  </section>
</template>

<script setup>
import { services } from "../content/services.js";
</script>
