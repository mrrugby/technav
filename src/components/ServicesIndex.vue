<template>
  <section class="projects services-index">
    <p class="section-kicker">Services</p>
    <h1>Technology solutions built around your business.</h1>
    <p class="lead">From building your online presence to automating repetitive business processes, we help you put technology to work.</p>
    <div class="service-card-grid">
      <a v-for="(service, index) in services" :key="service.slug" class="project service-info-card" :href="service.path">
        <span class="service-number">{{ String(index + 1).padStart(2, '0') }}</span>
        <h2>{{ service.shortTitle }}</h2>
        <p>{{ service.summary }}</p>
        <span class="partner-link">Explore service <span aria-hidden="true">↗</span></span>
      </a>
    </div>
  </section>
</template>

<script setup>
import { services } from "../content/services.js";
</script>
