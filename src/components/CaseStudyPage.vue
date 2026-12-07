<template>
  <article v-if="caseStudy" class="projects case-study-page" :class="{ 'case-study-page--events': caseStudy.slug === 'big-spender-events' }">
    <p class="section-kicker"><a href="/work/">Our work</a> / {{ caseStudy.category }}</p>
    <header class="case-study-hero">
      <div class="case-study-intro">
        <p class="case-study-label">{{ caseStudy.category }} · Case study</p>
        <h1>{{ caseStudy.client }}</h1>
        <p class="lead">{{ caseStudy.summary }}</p>
        <div class="case-study-hero-links">
          <a v-if="caseStudy.liveUrl" class="submit" :href="caseStudy.liveUrl" target="_blank" rel="noopener">Visit the live website <span aria-hidden="true">↗</span></a>
          <a class="secondary-cta" :href="caseStudy.servicePath">Related service: {{ caseStudy.serviceTitle }} <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <div class="case-study-monogram" aria-hidden="true">{{ monogram }}</div>
    </header>
    <section class="case-study-details">
      <section class="case-study-section"><h2>Client</h2><p>{{ caseStudy.client }} works in {{ caseStudy.category.toLowerCase() }}.</p></section>
      <section class="case-study-section"><h2>The problem</h2><p>{{ caseStudy.problem }}</p></section>
      <section class="case-study-section"><h2>What we built</h2><p>{{ caseStudy.build }}</p></section>
      <section class="case-study-section"><h2>Result</h2><p>{{ caseStudy.result }}</p></section>
    </section>
    <figure v-if="caseStudy.image" class="case-study-screenshot">
      <img :src="caseStudy.image" :alt="caseStudy.imageAlt" width="1200" height="750" loading="lazy" />
      <figcaption>{{ caseStudy.imageAlt }}</figcaption>
    </figure>
    <section class="case-study-section case-study-links case-study-related">
      <h2>Explore</h2>
      <a class="secondary-cta" :href="caseStudy.servicePath">Related service: {{ caseStudy.serviceTitle }} <span aria-hidden="true">→</span></a>
    </section>
    <a class="submit" href="/work/">See all our work <span aria-hidden="true">→</span></a>
  </article>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({ caseStudy: { type: Object, required: true } });
const monogram = computed(() => props.caseStudy.client.split(/\s+/).filter(Boolean).slice(0, 2).map((word) => word[0]).join(""));
</script>
