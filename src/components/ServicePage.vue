<template>
  <article class="service-page">
    <section class="projects service-hero">
      <p class="section-kicker"><a href="/services/">Services</a> / {{ service.shortTitle }}</p>
      <h1>{{ service.title }}</h1>
      <p class="lead">{{ service.intro }}</p>
      <div class="cta-row">
        <a class="submit" href="/contact/">Discuss this service <span aria-hidden="true">↗</span></a>
        <a class="secondary-cta" href="/pricing/">See pricing</a>
      </div>
      <p v-if="service.startingPrice" class="service-starting-price">Starting from KES {{ service.startingPrice.toLocaleString("en-KE") }}</p>
    </section>

    <section class="projects service-content-section">
      <h2>{{ service.slug === 'ai-automation' ? 'Start with the task you want to improve.' : 'Built around the way your business works.' }}</h2>
      <p class="service-copy">{{ service.problem }}</p>
    </section>

    <section v-if="serviceExample" class="projects service-example" aria-label="Project example">
      <p class="section-kicker">{{ serviceExample.label }}</p>
      <h2>{{ serviceExample.title }}</h2>
      <div class="service-example-grid">
        <div><strong>Problem</strong><p>{{ serviceExample.problem }}</p></div>
        <div><strong>Build</strong><p>{{ serviceExample.build }}</p></div>
        <div><strong>Outcome</strong><p>{{ serviceExample.outcome }}</p></div>
      </div>
    </section>

    <section v-if="service.automationGroups" class="projects service-content-section">
      <h2>Automation that fits the job</h2>
      <p class="section-intro">Some tasks call for a simple workflow. Others benefit from AI-assisted processing or a custom integration. We recommend an approach based on your requirements.</p>
      <div class="service-card-grid">
        <article v-for="group in service.automationGroups" :key="group.title" class="project service-info-card">
          <h3>{{ group.title }}</h3>
          <ul class="service-list"><li v-for="item in group.items" :key="item">{{ item }}</li></ul>
        </article>
      </div>
    </section>

    <section v-if="service.useCases" class="projects service-content-section">
      <h2>Business challenges we can explore</h2>
      <div class="use-case-grid">
        <article v-for="useCase in service.useCases" :key="useCase.challenge" class="project use-case-card">
          <h3>{{ useCase.challenge }}</h3>
          <p>{{ useCase.approach }}</p>
        </article>
      </div>
      <p class="tiny-note">These are examples of possible solutions, not claims that every workflow is already deployed for a client.</p>
    </section>

    <section class="projects service-content-section">
      <h2>What we can build</h2>
      <p class="section-intro">We agree the scope with you before work begins. Depending on your project, it may include:</p>
      <div class="service-card-grid">
        <article v-for="item in service.deliverables" :key="item" class="project service-info-card">
          <span class="service-check" aria-hidden="true">✓</span>
          <h3>{{ item }}</h3>
        </article>
      </div>
    </section>

    <section class="projects service-content-section">
      <h2>Who this is for</h2>
      <ul class="audience-list"><li v-for="item in service.suitableFor" :key="item">{{ item }}</li></ul>
    </section>

    <section class="projects service-content-section">
      <h2>A clear process from first conversation to handover</h2>
      <ol class="process-list"><li v-for="(step, index) in service.process" :key="step"><span>{{ String(index + 1).padStart(2, '0') }}</span>{{ step }}</li></ol>
    </section>

    <section class="projects service-content-section faq" aria-label="Frequently asked questions">
      <h2>Frequently asked questions</h2>
      <details v-for="faq in service.faqs" :key="faq.question"><summary>{{ faq.question }}</summary><p>{{ faq.answer }}</p></details>
    </section>

    <section class="projects service-content-section">
      <h2>Related services</h2>
      <div class="project-list work-grid">
        <a v-for="related in relatedServices" :key="related.slug" class="project" :href="related.path">
          <div class="project-title">{{ related.shortTitle }}</div>
          <div class="project-meta">{{ related.summary }}</div>
        </a>
      </div>
    </section>

    <section v-if="relatedCaseStudy" class="projects service-content-section">
      <h2>Related work</h2>
      <a class="project related-case-study" :href="relatedCaseStudy.path">
        <div class="project-title">{{ relatedCaseStudy.client }}</div>
        <div class="project-meta">{{ relatedCaseStudy.summary }}</div>
        <span class="partner-link">Read the case study <span aria-hidden="true">↗</span></span>
      </a>
    </section>

    <section class="projects service-cta">
      <h2>Let's discuss what your business needs.</h2>
      <p class="section-intro">Tell us what you would like to improve. We'll help you choose a clear scope and provide a proposal.</p>
      <a class="submit" href="/contact/">Start an enquiry <span aria-hidden="true">↗</span></a>
    </section>
  </article>
</template>

<script setup>
import { computed } from "vue";
import { relatedCaseStudyByService, serviceBySlug, serviceExamples } from "../content/services.js";
import { caseStudies } from "../content/projects.js";

const props = defineProps({ service: { type: Object, required: true } });
const relatedServices = computed(() => (props.service.related || []).map((slug) => serviceBySlug[slug]).filter(Boolean));
const serviceExample = computed(() => serviceExamples[props.service.slug]);
const relatedCaseStudy = computed(() => {
  const slug = relatedCaseStudyByService[props.service.slug];
  return slug ? caseStudies.find((project) => project.slug === slug) : null;
});
</script>
