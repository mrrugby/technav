<template>
  <section id="projects" class="projects showcase-section" aria-labelledby="work-title">
    <p class="section-kicker">Our work</p>
    <h2 id="work-title">Websites and systems built around real business needs.</h2>
    <div class="home-work-grid">
      <article v-for="project in featuredProjects" :key="project.slug" class="home-work-card">
        <img v-if="project.image" :src="project.image" :alt="project.imageAlt || `${project.client} website screenshot`" width="1200" height="750" loading="lazy" />
        <div v-else class="home-work-visual" aria-hidden="true"><span>{{ project.category }}</span><strong>{{ project.client }}</strong></div>
        <div class="home-work-copy">
          <p class="project-meta">{{ project.ownership }}</p>
          <h3>{{ project.client }}</h3>
          <p>{{ project.outcome }}</p>
          <a class="partner-link" :href="project.path">Read the case study <span aria-hidden="true">↗</span></a>
        </div>
      </article>
    </div>
    <a class="submit" href="/work/">See all our work <span aria-hidden="true">→</span></a>
  </section>
</template>

<script setup>
import { caseStudies } from "../content/projects.js";

const featuredProjects = caseStudies.filter((project) => ["auriva-bookkeeping", "big-spender-events", "debtly"].includes(project.slug));
</script>
