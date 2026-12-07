<template>
  <section class="projects work-page">
    <p class="section-kicker">Our work</p>
    <h1>Websites and Systems We've Built in Kenya</h1>
    <p class="lead">A selection of websites and business tools made for teams that need a clearer online presence or a simpler way to manage their work.</p>
    <div class="project-list work-grid case-study-grid">
      <article v-for="project in caseStudies" :key="project.slug" class="project case-study-card">
        <p class="project-meta">{{ project.category }}</p>
        <h2 class="project-title"><a :href="project.path">{{ project.client }}</a></h2>
        <p>{{ project.summary }}</p>
        <div class="case-study-links">
          <a class="partner-link" :href="project.path">Read the case study <span aria-hidden="true">↗</span></a>
          <a class="secondary-cta" :href="project.servicePath">{{ project.serviceTitle }}</a>
        </div>
      </article>
    </div>
    <div class="work-page-cta">
      <a class="submit" href="/contact/">Discuss a project <span aria-hidden="true">↗</span></a>
    </div>
  </section>
</template>

<script setup>
import { caseStudies } from "../content/projects.js";
</script>
