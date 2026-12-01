<template>
  <section id="services" class="projects" aria-label="Services">
<<<<<<< HEAD
    <h2 style="font-size: 25px;">Services</h2>

    <div class="project-list">
      <div class="project" role="article" aria-label="Websites">
        <div class="project-title">Websites</div>
        <div class="project-meta">
          Simple, clean, mobile-friendly sites that help customers trust you and find you quickly.
        </div>
      </div>

      <div class="project" role="article" aria-label="Business tools">
        <div class="project-title">Business Tools & Simple Systems</div>
        <div class="project-meta">
          We build tools like Debtly — systems that help you track credit, customers, records, and daily operations.
        </div>
      </div>

      <div class="project" role="article" aria-label="Support">
        <div class="project-title">Support & Improvements</div>
        <div class="project-meta">
          Fix slow or outdated websites, update content, improve usability, and keep your site working properly.
        </div>
      </div>
    </div>
  </section>
</template>
=======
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
>>>>>>> dev
